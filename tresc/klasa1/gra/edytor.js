/* AGENCJA – edytor HTML w grze (typ zadania "kod"): uczeń sam pisze kod, obok widzi stronę i listę wymagań.
   z = { typ:"kod", q, fab, start: kod początkowy, wzor: kod do przepisania (nie da się skopiować), cel: kod strony-celu (widać tylko wygląd),
         testy: [["opis wymagania", (doc, kodBezKomentarzy, kod, surowyHtml) => true/false]], h, why }
         z.css / z.wzorCss: drugi plik style.css (zakładka). Działa dopiero po dołączeniu <link … href="style.css">.
   Wklejanie z zewnątrz jest zablokowane i liczone (stan.ed.w). Podgląd działa w piaskownicy bez skryptów. */
(function () {
  "use strict";
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const MAKS_SKOK = 30, MAKS_WKLEJ = 12;   // tyle znaków naraz z zewnątrz jeszcze przepuszczamy

  // Dołączony style.css wstawiamy w miejsce znacznika <link> – bez linku arkusz nie działa, jak w prawdziwej przeglądarce.
  const LINK = /<link\b(?=[^>]*\brel\s*=\s*["']?stylesheet)(?=[^>]*\bhref\s*=\s*["']style\.css["'])[^>]*>/i;
  const zloz = (kod, css) => css == null ? kod : kod.replace(LINK, () => `<style>\n${css.replace(/<\/style/gi, "")}\n</style>`);
  function sprawdz(z, surowy, css) {
    const kod = zloz(surowy, z.css == null ? null : css || "");
    const d = new DOMParser().parseFromString(kod, "text/html"), bez = kod.replace(/<!--[\s\S]*?-->/g, "");
    return z.testy.map(([opis, ok]) => { let w = false; try { w = !!ok(d, bez, kod, surowy); } catch (e) { } return [opis, w]; });
  }
  const tytulStrony = (kod) => new DOMParser().parseFromString(kod, "text/html").title || "(bez tytułu)";
  // Podgląd: nazwy plików zamieniamy na gotowe obrazki, a linki są martwe (żeby nie wyjść z zadania).
  function doPodgladu(kod, pliki) {
    let k = kod;
    for (const n in pliki || {}) k = k.split(`src="${n}"`).join(`src="${pliki[n]}"`).split(`src='${n}'`).join(`src='${pliki[n]}'`);
    const b = '<base target="_blank">';
    return /<head[^>]*>/i.test(k) ? k.replace(/<head[^>]*>/i, (m) => m + b) : /^\s*<!doctype[^>]*>/i.test(k) ? k.replace(/<!doctype[^>]*>/i, (m) => m + b) : b + k;
  }
  const okno = (kl, kod, pliki, wys) => `<div class="ed-okno"><div class="ed-karta">🌐 <span class="${kl}-t">${esc(tytulStrony(kod))}</span></div><iframe class="${kl}" sandbox="" ${wys ? `style="height:${wys}px" ` : ""}title="${kl === "ed-pod" ? "Podgląd Twojej strony" : "Tak ma wyglądać strona"}" srcdoc="${esc(doPodgladu(kod, pliki))}"></iframe></div>`;

  function html(z, stan, poprzedni) {   // poprzedni = kod ucznia z wcześniejszego zadania (z.dalej)
    if (!stan.ed) { const tx = poprzedni || z.start || ""; stan.ed = { tx, tx0: tx, k: 0, w: 0, s: 0 }; }
    if (z.css != null && stan.ed.css == null) stan.ed.css = stan.ed.css0 = z.css;
    const dwa = z.css != null;
    // karta teorii (z.nowe = {t, p: [zdania], kod}) – pokazuje się przed zadaniem, edytor dopiero po „Rozumiem”
    const n = z.nowe && !stan.ed.n ? z.nowe : null;
    return `${n ? `<div class="ed-nowe"><h3>🎓 ${esc(n.t)}</h3>${n.p.map((x) => `<p>${esc(x)}</p>`).join("")}
      ${n.kod ? `<div class="ed-dwa"><div class="ed-cz"><b>${n.css ? "Przykład – index.html" : "Przykład – kod"}</b><pre class="ed-wzor">${esc(n.kod)}</pre></div><div class="ed-cz"><b>Tak to wygląda</b>${okno("ed-cel", zloz(n.kod, n.css), z.pliki)}</div></div>` : ""}
      ${n.css ? `<div class="ed-cz"><b>Przykład – style.css</b><pre class="ed-wzor" style="min-height:0">${esc(n.css)}</pre></div>` : ""}
      <button class="glowny" type="button" data-ed-ok>Rozumiem, piszę ▸</button></div>` : ""}<div class="ed"${n ? " hidden" : ""}>
      ${z.sciaga ? `<details class="ed-sc"${z.sciagaOtwarta ? " open" : ""}><summary>📖 Ściąga – co do czego służy (bez kary)</summary><table>${z.sciaga.map(([k, o]) => `<tr><td><code>${esc(k)}</code></td><td>${esc(o)}</td></tr>`).join("")}</table></details>` : ""}
      ${z.wzor ? `<div class="${z.wzorCss ? "ed-dwa" : ""}"><div class="ed-cz"><b>Wzór${z.wzorCss ? " index.html" : ""} – przepisz go sam(a) 👇</b><pre class="ed-wzor">${esc(z.wzor)}</pre></div>${z.wzorCss ? `<div class="ed-cz"><b>Wzór style.css 👇</b><pre class="ed-wzor">${esc(z.wzorCss)}</pre></div>` : ""}</div>` : ""}
      ${z.cel ? `<div class="ed-cz"><b>Tak ma wyglądać Twoja strona 👇</b>${okno("ed-cel", z.cel, z.pliki, z.wysCel)}</div>` : ""}
      <div class="ed-dwa">
        <div class="ed-cz">${dwa ? `<div class="ed-zakl"><button type="button" data-plik="0" aria-pressed="true">📄 index.html</button><button type="button" data-plik="1" aria-pressed="false">🎨 style.css</button></div>` : "<b>Twój kod (index.html)</b>"}<textarea class="ed-kod" data-pole="tx" spellcheck="false" autocomplete="off" autocapitalize="off" aria-label="Twój kod HTML" placeholder="Pisz tutaj…">${esc(stan.ed.tx)}</textarea>${dwa ? `<textarea class="ed-kod" data-pole="css" hidden spellcheck="false" autocomplete="off" autocapitalize="off" aria-label="Twój arkusz style.css" placeholder="Tu pisz style…">${esc(stan.ed.css)}</textarea>` : ""}</div>
        <div class="ed-cz"><b>Podgląd na żywo ${z.telefon ? `<button type="button" class="ed-tel" aria-pressed="false">📱 Telefon</button>` : ""}</b>${okno("ed-pod", zloz(stan.ed.tx, stan.ed.css), z.pliki)}</div>
      </div>
      <div class="ed-info mala" role="status"></div>
      <ul class="ed-testy"></ul></div>
      <style>.zadanie:has(.ed){max-width:1150px;width:100%}
      .ed-sc{margin-bottom:10px;border:1px solid rgba(255,255,255,.25);border-radius:10px;padding:8px 12px;text-align:left;user-select:none;-webkit-user-select:none}.ed-sc[open]{max-height:230px;overflow:auto}.ed-sc summary{cursor:pointer;font-weight:700}
      .ed-sc table{border-collapse:collapse;width:100%;margin-top:6px}.ed-sc td{padding:4px 8px 4px 0;vertical-align:top;border-top:1px solid rgba(255,255,255,.12);font-size:.9rem}.ed-sc code{white-space:pre-wrap;background:#0d1117;color:#e6edf3;border-radius:6px;padding:2px 6px;display:inline-block}
      .ed-nowe{text-align:left}.ed-nowe h3{margin:0 0 8px}.ed-nowe p{margin:6px 0;font-size:1.05rem}.ed-nowe .ed-wzor{min-height:200px;white-space:pre-wrap}.ed-nowe .ed-cel{height:250px}
      .zadanie:has(.ed-nowe) .odp~*,.zadanie:has(.ed-nowe) h2,.zadanie:has(.ed-nowe) .praktyczne{display:none}
      .ed-dwa{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:10px}.ed-cz{margin-bottom:10px;min-width:0}.ed-cz>b{display:block;font-size:.85rem;margin-bottom:4px}
      .ed-kod,.ed-wzor{width:100%;box-sizing:border-box;font:15px/1.5 Consolas,monospace;border-radius:10px;border:1px solid rgba(255,255,255,.3);background:#0d1117;color:#e6edf3;padding:10px;tab-size:2}
      .ed-kod{height:340px;resize:vertical;white-space:pre-wrap}.ed-wzor{margin:0;overflow:auto;white-space:pre-wrap;user-select:none;-webkit-user-select:none;text-align:left}
      .ed-okno{border-radius:10px;overflow:hidden;border:1px solid rgba(255,255,255,.3)}.ed-karta{background:#dee1e6;color:#111;padding:5px 12px;font-size:.85rem;text-align:left}
      .ed-pod,.ed-cel{display:block;width:100%;height:310px;border:0;background:#fff}.ed-cel{height:170px}
      .ed-testy{list-style:none;padding:0;text-align:left;margin:6px 0}.ed-testy li{padding:2px 0;opacity:.85}.ed-testy li.ok{color:#6fdc8c;opacity:1}
      .ed-info:not(:empty){color:#ffb4a9}.ed-tel{margin-left:8px;cursor:pointer;border-radius:8px;border:1px solid rgba(255,255,255,.4);background:transparent;color:inherit;padding:2px 8px}.ed-pod{background:#fff}.ed-zakl{display:flex;gap:4px;margin-bottom:4px}.ed-zakl button{cursor:pointer;border-radius:8px;border:1px solid rgba(255,255,255,.4);background:transparent;color:inherit;padding:4px 10px;font:14px Consolas,monospace}.ed-zakl button[aria-pressed="true"]{background:#0d1117;color:#fff;border-color:#6fdc8c}</style>`;
  }

  function zdarzenia(w, z, stan, czyKoniec, zapisSzkicu) {
    const S = stan.ed, pola = [...w.querySelectorAll("textarea.ed-kod")], pod = w.querySelector(".ed-pod"), info = w.querySelector(".ed-info");
    let schowek = null, tPod = 0, tZap = 0, ost = 0;
    const css = () => z.css == null ? null : S.css;
    const lista = () => { w.querySelector(".ed-testy").innerHTML = sprawdz(z, S.tx, S.css).map(([o, ok]) => `<li class="${ok ? "ok" : ""}">${ok ? "✔" : "◻"} ${esc(o)}</li>`).join(""); };
    const odswiez = () => { pod.srcdoc = doPodgladu(zloz(S.tx, css()), z.pliki); w.querySelector(".ed-pod-t").textContent = tytulStrony(S.tx); lista(); };
    const blokada = () => { S.w++; info.textContent = "⛔ Wklejanie z zewnątrz jest wyłączone – napisz to samodzielnie. Próba została zapisana."; zapisSzkicu(); };
    pola.forEach((t) => {   // ta sama obsługa dla index.html i style.css
      let poprz = t.value, zgoda = 0;
      const zmiana = () => {
        S[t.dataset.pole] = poprz = t.value;
        const teraz = Date.now(); if (teraz - ost < 15000) S.s += (teraz - ost) / 1000; ost = teraz;
        clearTimeout(tPod); tPod = setTimeout(odswiez, 300);
        if (!tZap) tZap = setTimeout(() => { tZap = 0; if (t.isConnected) zapisSzkicu(); }, 5000);
      };
      const wstaw = (x) => { t.setRangeText(x, t.selectionStart, t.selectionEnd, "end"); zmiana(); };
      t.readOnly = czyKoniec();
      t.addEventListener("input", () => {
        if (t.value.length - poprz.length > Math.max(MAKS_SKOK, zgoda)) { t.value = poprz; blokada(); return; }
        zgoda = 0; zmiana();
      });
      ["copy", "cut"].forEach((n) => t.addEventListener(n, () => { schowek = t.value.slice(t.selectionStart, t.selectionEnd); }));
      t.addEventListener("paste", (ev) => {
        const x = (ev.clipboardData.getData("text") || "").replace(/\r\n/g, "\n");
        if (x === schowek || x.length <= MAKS_WKLEJ) { zgoda = x.length; return; }   // przenoszenie własnego kodu wolno
        ev.preventDefault(); blokada();
      });
      t.addEventListener("drop", (ev) => { ev.preventDefault(); blokada(); });
      t.addEventListener("keydown", (ev) => {
        if (ev.key.length === 1 || ev.key === "Enter") S.k++;
        if (czyKoniec() || ev.ctrlKey || ev.altKey) return;
        if (ev.key === "Tab" && !ev.shiftKey) { ev.preventDefault(); wstaw("  "); }
        else if (ev.key === "Enter") { ev.preventDefault(); const l = t.value.slice(0, t.selectionStart).split("\n").pop(); wstaw("\n" + /^ */.exec(l)[0]); t.blur(); t.focus(); }
      });
    });
    const zakl = [...w.querySelectorAll("[data-plik]")];
    zakl.forEach((b) => (b.onclick = () => { zakl.forEach((x) => x.setAttribute("aria-pressed", x === b)); pola.forEach((t, i) => (t.hidden = i !== +b.dataset.plik)); pola[+b.dataset.plik].focus(); }));
    const tel = w.querySelector(".ed-tel");
    if (tel) tel.onclick = () => { const on = tel.getAttribute("aria-pressed") !== "true"; tel.setAttribute("aria-pressed", on); pod.style.width = on ? "320px" : "100%"; pod.style.margin = on ? "0 auto" : "0"; tel.textContent = on ? "💻 Komputer" : "📱 Telefon"; };
    lista();
    const dalej = w.querySelector("[data-ed-ok]");
    if (dalej) dalej.onclick = () => { S.n = 1; zapisSzkicu(); w.querySelector(".ed-nowe").remove(); w.querySelector(".ed").hidden = false; w.querySelector(".zadanie").scrollIntoView(); };
  }

  function ocena(z, stan) {
    const tx = stan.ed.tx.trim(), dwa = z.css != null;
    const tx0 = String(stan.ed.tx0 ?? z.start ?? "").trim();
    const bezZmian = tx === tx0 && (!dwa || String(stan.ed.css).trim() === String(stan.ed.css0).trim());
    if (!tx || bezZmian) return { blad: tx0 ? "Najpierw dopisz lub popraw kod w edytorze." : "Najpierw napisz kod w edytorze." };
    const r = sprawdz(z, stan.ed.tx, stan.ed.css);
    return { f: r.filter((x) => x[1]).length / r.length };
  }
  function pokaz(w) { w.querySelectorAll("textarea.ed-kod").forEach((t) => (t.readOnly = true)); }
  // Do zapisu w stanie gracza (limit arkusza – dlatego kod jest przycięty): k = klawisze, w = zablokowane wklejenia, s = sekundy pisania.
  const zapis = (stan, z) => ({ tx: stan.ed.tx.slice(0, (z && z.maks) || 1500), css: z && z.css != null ? String(stan.ed.css).slice(0, z.maks || 1500) : undefined, k: stan.ed.k, w: stan.ed.w, s: Math.round(stan.ed.s) });

  window.EDYTOR = { html, zdarzenia, ocena, pokaz, zapis, sprawdz };
})();
