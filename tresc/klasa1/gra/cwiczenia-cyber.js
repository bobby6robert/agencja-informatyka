/* AGENCJA – ćwiczenie „Phishing czy nie?” (typ zadania "phish").
   Uczeń dostaje kilka wiadomości (SMS, e-mail, rozmowa, adres, kod QR). Przy każdej decyduje: prawdziwa czy oszustwo,
   a przy oszustwie wskazuje, co je zdradza. Pomysł z platformy „Kompetencje Cyfrowe”. Wszystkie nazwy i adresy są zmyślone.
   z = { typ:"phish", cechy:[...], wiad:[{k:"sms|mail|tel|url|qr", od, temat, tresc, link, oszustwo:bool, cecha:indeks, why}] } */
(function () {
  "use strict";
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const IK = { sms: "💬 SMS", mail: "✉️ E-mail", tel: "📞 Rozmowa", url: "🌐 Adres strony", qr: "▦ Kod QR" };

  function karta(m, i) {
    const nad = m.od ? `<div class="ph-hd"><b>${esc(IK[m.k] || "")}</b> · od: <span class="ph-od">${esc(m.od)}</span>${m.temat ? `<br>Temat: <b>${esc(m.temat)}</b>` : ""}</div>` : `<div class="ph-hd"><b>${esc(IK[m.k] || "")}</b></div>`;
    const tr = m.k === "url" ? `<div class="ph-url">${esc(m.tresc)}</div>` : `<div class="ph-tx">${esc(m.tresc)}${m.link ? `<br><span class="ph-link">${esc(m.link)}</span>` : ""}</div>`;
    return `<div class="ph-kart" data-i="${i}">${nad}${tr}
      <div class="ph-wyb"><button class="opcja ph-b" data-v="0" aria-pressed="false">✅ Prawdziwa</button><button class="opcja ph-b" data-v="1" aria-pressed="false">🎣 Oszustwo</button></div>
      <div class="ph-cecha" hidden></div><div class="ph-why mala" hidden></div></div>`;
  }

  function html(z, stan) {
    if (!stan.ph) stan.ph = { v: {}, c: {} };
    return `<div class="ph"><p class="mala">Oceń każdą pozycję. Jeśli to oszustwo, wskaż, co je zdradza.${z.wiad.length >= 6 ? " Wolno się pomylić raz." : ""} ⚠ Wszystkie nazwy i adresy są zmyślone.</p>${z.wiad.map(karta).join("")}</div>
      <style>.ph-kart{border:1px solid rgba(255,255,255,.2);border-radius:12px;margin:10px 0;overflow:hidden;background:rgba(255,255,255,.04)}
      .ph-hd{padding:7px 12px;background:rgba(255,255,255,.08);font-size:.85rem}.ph-od{font-family:monospace}
      .ph-tx{padding:10px 12px;white-space:pre-line}.ph-url{padding:12px;font-family:monospace;font-size:1.05rem;word-break:break-all}.ph-link{color:var(--akc2,#4cc9f0);text-decoration:underline;word-break:break-all;font-family:monospace;font-size:.9rem}
      .ph-wyb{display:flex;gap:8px;padding:0 12px 10px;flex-wrap:wrap}.ph-wyb .opcja{flex:1;min-width:130px}.ph-b.wybrana{outline:2px solid var(--akc,#fca311)}
      .ph-cecha{padding:0 12px 10px}.ph-cecha select{width:100%;padding:8px;border-radius:8px;background:rgba(0,0,0,.25);color:inherit;border:1px solid rgba(255,255,255,.3)}
      .ph-why{padding:0 12px 10px}.ph-kart.dobra{border-color:#4caf50}.ph-kart.zla{border-color:#f44336}</style>`;
  }

  function zdarzenia(w, z, stan, czyKoniec) {
    const S = stan.ph;
    w.querySelectorAll(".ph-kart").forEach((k) => {
      const i = +k.dataset.i, cw = k.querySelector(".ph-cecha");
      const rys = () => {
        k.querySelectorAll(".ph-b").forEach((b) => { const on = S.v[i] === +b.dataset.v; b.classList.toggle("wybrana", on); b.setAttribute("aria-pressed", on ? "true" : "false"); });
        if (S.v[i] === 1) {
          cw.hidden = false;
          cw.innerHTML = `<select aria-label="Co zdradza oszustwo?"><option value="">Co to zdradza?</option>${z.cechy.map((c, n) => `<option value="${n}"${S.c[i] === n ? " selected" : ""}>${esc(c)}</option>`).join("")}</select>`;
          cw.querySelector("select").onchange = (e) => { if (czyKoniec()) return; S.c[i] = e.target.value === "" ? null : +e.target.value; };
        } else { cw.hidden = true; cw.innerHTML = ""; }
      };
      k.querySelectorAll(".ph-b").forEach((b) => (b.onclick = () => { if (czyKoniec()) return; S.v[i] = +b.dataset.v; rys(); }));
      rys();
    });
  }

  function ocena(z, stan) {
    const S = stan.ph || { v: {}, c: {} };
    if (z.wiad.some((_, i) => S.v[i] == null)) return { blad: "Oceń wszystkie wiadomości: prawdziwa czy oszustwo." };
    if (z.wiad.some((m, i) => S.v[i] === 1 && S.c[i] == null)) return { blad: "Przy każdym oszustwie wskaż, co je zdradza." };
    const bl = z.wiad.filter((m, i) => !(S.v[i] === (m.oszustwo ? 1 : 0) && (!m.oszustwo || S.c[i] === m.cecha))).length;
    return { ok: bl <= (z.wiad.length >= 6 ? 1 : 0) };   // przy 6 i więcej wiadomościach wolno się pomylić raz
  }

  function pokaz(w, z, stan) {
    const S = stan.ph;
    w.querySelectorAll(".ph-kart").forEach((k) => {
      const i = +k.dataset.i, m = z.wiad[i], dobrze = S.v[i] === (m.oszustwo ? 1 : 0) && (!m.oszustwo || S.c[i] === m.cecha);
      k.classList.add(dobrze ? "dobra" : "zla");
      k.querySelectorAll(".ph-b,select").forEach((x) => (x.disabled = true));
      const wy = k.querySelector(".ph-why"); wy.hidden = false;
      wy.innerHTML = (dobrze ? "✔ " : "✖ ") + (m.oszustwo ? `<b>Oszustwo.</b> Zdradza: ${esc(z.cechy[m.cecha])}. ` : `<b>Prawdziwa.</b> `) + esc(m.why || "");
    });
  }

  window.PHISH = { html, zdarzenia, ocena, pokaz };
})();
