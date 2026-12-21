/* AGENCJA – silnik gry fabularnej (misje, poziomy, podpowiedzi, nagrody, chmura). */
(function () {
  "use strict";
  const F = window.FABULA;
  const KLUCZ = "agencja-gra-k" + F.klasa;
  const API_DOMYSLNE = "https://script.google.com/macros/s/AKfycbzGvnKlock74eu0ptTr8Dy7O7BKdnQBL2V8B9vFoSWcl80k3ZLd06R1tBz8m82dQPKySw/exec";
  let API = API_DOMYSLNE;
  try {   // do testów: ?api=http://127.0.0.1:port/ (tylko adres lokalny)
    const q = new URLSearchParams(location.search).get("api");
    if (q && /^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?\//.test(q)) API = q;
  } catch (e) {}

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const app = $("#app");

  /* ---------- Stan ---------- */
  const NOWY = () => ({ v: 1, motyw: null, gracz: null, lokalny: false, xp: 0, misje: {}, testy: {}, karty: [], zagadki: {}, wyzwania: {}, rev: 0,
    awatar: { skora: 0, wlosy: 0, glowa: "czapka", stroj: "bluza", dodatek: "brak", tlo: "granat" }, dzwiek: false, zm: 0 });
  let S;
  try { S = Object.assign(NOWY(), JSON.parse(localStorage.getItem(KLUCZ) || "{}")); } catch (e) { S = NOWY(); }
  function zapisz() {
    S.zm = Date.now();
    try { localStorage.setItem(KLUCZ, JSON.stringify(S)); } catch (e) {}
    chmuraPozniej();
  }

  const M = () => F.motywy[S.motyw || "det"];
  const tok = (t) => String(t).replace(/\{(\w+)\}/g, (w, k) => (M()[k] != null ? M()[k] : w));
  const tytul = (e) => (e.tytul && (e.tytul[S.motyw] || e.tytul.det)) || e.id;
  const stopien = (xp = S.xp) => { let i = 0; F.progi.forEach((p, j) => { if (xp >= p) i = j; }); return i; };
  const nazwaStopnia = (i) => M().stopnie[i];
  const etapGotowy = (e) => (e.typ === "test" ? !!S.testy[e.id] : !!S.misje[e.id]);
  const POZ = ["rekrut", "agent", "elita"];
  const czyProlog = (e) => /(^|-)prolog$/.test(e.id);
  const rozdzialEtapu = (e) => e.r || 1;
  const R = (nr) => F.rozdzialy.find((r) => r.nr === nr) || F.rozdzialy[0];
  const etapyRozdzialu = (nr) => F.etapy.filter((e) => rozdzialEtapu(e) === nr);
  function rozdzialAkt() {   // rozdział, w którym uczeń teraz gra: pierwszy z dostępnym, nieukończonym etapem
    if (S.klasa && S.klasa.od && !(S.nauczyciel && S.nauczyciel.wszystko)) { const o = odblokowaneDo(); if (o >= 0 && F.etapy[o]) return R(rozdzialEtapu(F.etapy[o])); }   // lekcje odblokowuje nauczyciel – aktywny jest rozdział ostatnio odblokowanej lekcji
    const i = F.etapy.findIndex((e, j) => !etapGotowy(e) && dostepny(j));
    if (i >= 0) return R(rozdzialEtapu(F.etapy[i]));
    const ost = [...F.etapy].reverse().find(etapGotowy);
    return R(ost ? rozdzialEtapu(ost) : 1);
  }
  function oczysc() {   // usuwa wyniki etapów, których nie ma już w rozdziale
    const ids = new Set(F.etapy.map((e) => e.id));
    let zm = false;
    Object.keys(S.misje || {}).forEach((k) => { if (!ids.has(k)) { delete S.misje[k]; zm = true; } });
    Object.keys(S.testy || {}).forEach((k) => { if (!ids.has(k)) { delete S.testy[k]; zm = true; } });
    return zm;
  }
  /* XP liczone zawsze od nowa z wyników (te same zasady w skrypcie Google). */
  function liczXP(st = S) {
    let x = 0;
    Object.values(st.misje || {}).forEach((m) => { x += +(m.xpMax != null ? m.xpMax : m.pkt) || 0; });
    x += 15 * Object.keys(st.zagadki || {}).length;
    Object.entries(st.testy || {}).forEach(([id, t]) => { x += Math.round((+t.s || 0) / (+t.m || 1) * (/(^|-)boss$/.test(id) ? 200 : 80)); });
    Object.values(st.wyzwania || {}).forEach((w) => { x += Math.round(+w.pkt || 0); });
    return x;
  }
  function ocenaTestu(s, m) {
    const p = Math.round((+s || 0) / (+m || 1) * 100);
    for (const [prog, o] of F.skalaTestow) if (p >= prog - 1e-9) return o;
    return "1";
  }
  const odblokowaneDo = () => {   // indeks ostatniego etapu odblokowanego przez nauczyciela
    const od = S.klasa && S.klasa.od; if (!od) return F.etapy.length - 1;
    const i = F.etapy.findIndex((e) => e.id === od); return i < 0 ? F.etapy.length - 1 : i;
  };
  const zamknietyPrzezSzefa = (i) => i > odblokowaneDo();
  function dostepny(i) {
    if (S.nauczyciel && S.nauczyciel.wszystko) return true;   // nauczyciel testuje dowolny etap
    if (zamknietyPrzezSzefa(i)) return false;
    if (S.klasa && S.klasa.od) return true;   // lekcje odblokowuje nauczyciel – zaległe misje nie blokują kolejnych
    for (let j = i - 1; j >= 0; j--) if (F.etapy[j].typ === "misja" && !F.etapy[j].opcja) return etapGotowy(F.etapy[j]);   // etapy „dla chętnych” (opcja) nie blokują kolejnych
    return true;
  }
  function tydzien(d = new Date()) {   // numer tygodnia ISO, np. 2026-W45
    const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    const dz = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - dz);
    const r0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
    const n = Math.ceil(((t - r0) / 86400000 + 1) / 7);
    return { id: t.getUTCFullYear() + "-W" + String(n).padStart(2, "0"), n };
  }
  function ocena(poziom, proc) {
    const sk = F.poziomy[poziom].skala;
    for (const [p, o] of sk) if (proc >= p) return o;
    return 1;
  }
  const norm = (s) => String(s).toLowerCase().trim().replace(/\s+/g, " ").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ł/g, "l");
  const tasuj = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------- Dźwięki (domyślnie wyłączone) ---------- */
  let AC = null;
  function dzwiek(rodzaj) {
    if (!S.dzwiek) return;
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      const nuty = { klik: [[660, 0.05]], ok: [[523, 0.09], [659, 0.09], [784, 0.16]], zle: [[220, 0.18], [180, 0.22]],
        awans: [[523, 0.12], [659, 0.12], [784, 0.12], [1047, 0.32]], karta: [[784, 0.08], [988, 0.08], [1319, 0.2]], tekst: [[880, 0.015]] }[rodzaj] || [];
      let t = AC.currentTime;
      nuty.forEach(([f, d]) => {
        const o = AC.createOscillator(), g = AC.createGain();
        o.type = rodzaj === "zle" ? "sawtooth" : "triangle"; o.frequency.value = f;
        g.gain.setValueAtTime(rodzaj === "tekst" ? 0.03 : 0.12, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d + 0.02); t += d * 0.9;
      });
    } catch (e) {}
  }

  /* ---------- Konfetti ---------- */
  function konfetti() {
    const c = document.createElement("canvas"); c.className = "konfetti"; document.body.appendChild(c);
    const x = c.getContext("2d"); c.width = innerWidth; c.height = innerHeight;
    const kol = ["#fca311", "#e63946", "#2ec4b6", "#7bdcb5", "#c77dff", "#ffd166"];
    const P = Array.from({ length: 140 }, () => ({ x: Math.random() * c.width, y: -20 - Math.random() * c.height * 0.5, v: 2 + Math.random() * 4, r: Math.random() * 6.28, s: 4 + Math.random() * 6, k: kol[Math.floor(Math.random() * kol.length)] }));
    const t0 = performance.now();
    (function klatka(t) {
      x.clearRect(0, 0, c.width, c.height);
      P.forEach((p) => { p.y += p.v; p.x += Math.sin(p.r += 0.05) * 1.5; x.fillStyle = p.k; x.fillRect(p.x, p.y, p.s, p.s * 0.6); });
      if (t - t0 < 2600) requestAnimationFrame(klatka); else c.remove();
    })(t0);
  }

  /* ---------- Chmura ---------- */
  let chmuraT = null, chmuraStan = "";
  async function api(a, d) {
    const c = new AbortController(), t = setTimeout(() => c.abort(), 15000);
    try {
      const r = await fetch(API, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(Object.assign({}, d, { a })), signal: c.signal });
      const tx = await r.text();
      try { return JSON.parse(tx); } catch (e) { const er = new Error("stary"); er.stary = true; throw er; }
    } finally { clearTimeout(t); }
  }
  async function sha(s) {
    const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
    return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
  }
  function ukonczone() { return F.etapy.filter(etapGotowy).length; }
  /* Pełne imię i nazwisko – trafia tylko do arkusza (kolumna J karty Gracze) i do Panelu nauczyciela.
     Nie zapisujemy go w S (stan idzie do Postęp (JSON)). Konta sprzed tej zmiany dostają jednorazowe pytanie. */
  const nazwisko = { nz: "" };   // okienko wraca przy każdym zapisie, dopóki skrypt nie potwierdzi nazwiska
  function zapytajNazwisko(zle) {
    if (nazwisko.nz || $(".nak-nz") || !S.gracz || S.lokalny || S.nauczyciel) return;
    const o = okno(`<form><h2>Jedno pytanie od nauczyciela</h2><p>Podaj imię i nazwisko <b>dokładnie jak w dzienniku</b>. Widzi je tylko nauczyciel.
      Twoja dotychczasowa nazwa <b>${esc(S.gracz.n)}</b> zostaje Twoim pseudonimem w rankingu. Następnym razem logujesz się imieniem i nazwiskiem.
      <b>Bez tego nie można grać dalej.</b></p>${zle ? `<p class="blad">Tego imienia i nazwiska nie ma na liście Twojej klasy (albo ma je już inne konto). Sprawdź pisownię.</p>` : ""}
      <p><input name="nz" maxlength="60" placeholder="np. Aleksandra Kowalska" required style="width:100%"></p><p class="blad" aria-live="polite"></p>
      <p><button class="glowny" type="submit">Zapisz ▸</button></p></form>`, "nak-nz");
    const f = $("form", o); setTimeout(() => f.nz.focus(), 50);
    f.onsubmit = (e) => {
      e.preventDefault();
      const nz = f.nz.value.replace(/[<>&"]/g, "").replace(/\s+/g, " ").trim().slice(0, 60);
      if (nz.length < 3 || !nz.includes(" ")) return ($(".blad", f).textContent = "Wpisz imię i nazwisko.");
      nazwisko.nz = nz; o.remove(); chmuraTeraz();
    };
  }
  function chmuraPozniej() {
    if (!S.gracz || S.lokalny) return;
    clearTimeout(chmuraT); chmuraT = setTimeout(chmuraTeraz, 1200); ustawChmure("…");
  }
  async function chmuraTeraz() {
    if (!S.gracz || S.lokalny) return;
    try {
      const r = await api("zapisz", Object.assign({ n: S.gracz.n, k: S.gracz.k, h: S.gracz.h, rev: S.rev || 0, xp: S.xp, ile: ukonczone(), stan: JSON.stringify(S) }, nazwisko.nz ? { nz: nazwisko.nz } : {}));
      if (r && r.ok) { nazwisko.nz = ""; if (r.bezNz) zapytajNazwisko(r.zle); return ustawChmure("ok"); }
      if (r && r.e === "rev" && r.stan) {   // nauczyciel zmienił coś w panelu – przyjmij wersję z chmury
        const g = S.gracz, prefs = { motyw: S.motyw, dzwiek: S.dzwiek, klasa: S.klasa, wybralMotyw: S.wybralMotyw, komWidziany: S.komWidziany, widzialStart: S.widzialStart };
        try { S = Object.assign(NOWY(), JSON.parse(r.stan), prefs, { gracz: g, rev: r.rev }); } catch (e) {}
        oczysc(); S.xp = liczXP();
        try { localStorage.setItem(KLUCZ, JSON.stringify(S)); } catch (e) {}
        ustawChmure("ok");
        if ($("#widok") && !($(".zadanie") || $(".akta") || $(".nak-ramka") || $(".nakladka .poziomy"))) mapa();
        return;
      }
      if (r && (r.e === "pin" || r.e === "brak")) {
        const m = S.motyw, brak = r.e === "brak";
        if (brak) { S = NOWY(); S.motyw = m; } else S.gracz = null;
        try { localStorage.setItem(KLUCZ, JSON.stringify(S)); } catch (e) {}
        start();
        const bl = $(".blad"); if (bl) bl.textContent = brak ? "Twoje konto zostało usunięte przez nauczyciela. Załóż je ponownie." : "Nauczyciel zresetował Twój PIN. Zaloguj się i ustaw nowy PIN.";
        return;
      }
      ustawChmure("blad");
    } catch (e) { ustawChmure("blad"); }
  }
  function ustawChmure(s) {
    chmuraStan = s;
    const e = $("#chmura"); if (!e) return;
    e.textContent = s === "ok" ? "☁ zapisano" : s === "…" ? "☁ zapisuję…" : s === "blad" ? "⚠ zapis lokalny" : "";
    e.title = s === "blad" ? "Nie udało się zapisać w chmurze. Postęp jest bezpieczny na tym urządzeniu – spróbujemy ponownie." : "";
  }

  /* ---------- Okna nakładkowe ---------- */
  function okno(html, klasa = "") {
    const o = document.createElement("div"); o.className = "nakladka " + klasa;
    o.innerHTML = `<div class="okno" role="dialog" aria-modal="true">${html}</div>`;
    document.body.appendChild(o);
    return o;
  }

  /* Dialog jak w komiksie: dymki pojawiają się po kolei. */
  function scena(linie) {
    return new Promise((gotowe) => {
      if (!linie || !linie.length) return gotowe();
      const o = okno(`<div class="scena"><div class="dymki" aria-live="polite"></div><div class="scena-p"><button class="drugi" data-pomin>Pomiń scenę</button><button class="glowny" data-dalej>Dalej ▸</button></div></div>`, "nak-scena");
      const box = $(".dymki", o); let i = 0, pisanie = null;
      const imie = (kto) => kto === "s" ? M().szef : kto === "p" ? M().pomocnik : kto === "w" ? M().wrog : "";
      function pokaz() {
        if (i >= linie.length) { o.remove(); return gotowe(); }
        const [kto, txt] = linie[i]; const t = tok(txt);
        const d = document.createElement("div"); d.className = "dymek kto-" + kto;
        d.innerHTML = kto === "n" ? `<div class="narrator"><span></span></div>` :
          `<div class="portret">${portret(kto, S.motyw)}</div><div class="chmurka"><b>${esc(imie(kto))}</b><span></span></div>`;
        box.appendChild(d); d.scrollIntoView({ block: "end", behavior: "smooth" });
        const sp = $("span", d); let n = 0;
        clearInterval(pisanie);
        pisanie = setInterval(() => { n += 2; sp.textContent = t.slice(0, n); if (n % 6 === 0) dzwiek("tekst"); if (n >= t.length) { clearInterval(pisanie); pisanie = null; } }, 18);
        d._pelny = () => { clearInterval(pisanie); pisanie = null; sp.textContent = t; };
        i++;
      }
      function dalej() { const ost = box.lastElementChild; if (pisanie && ost) { ost._pelny(); return; } dzwiek("klik"); pokaz(); }
      $("[data-dalej]", o).onclick = dalej;
      $("[data-pomin]", o).onclick = () => { clearInterval(pisanie); o.remove(); document.removeEventListener("keydown", kl); gotowe(); };
      const kl = (e) => { if (!document.body.contains(o)) return document.removeEventListener("keydown", kl); if (e.key === "Enter" || e.key === " ") { e.preventDefault(); dalej(); } };
      document.addEventListener("keydown", kl);
      o.addEventListener("click", (e) => { if (!e.target.closest("button")) dalej(); });
      pokaz(); $("[data-dalej]", o).focus();
    });
  }

  function lekcja(id, nazwa) {
    const url = `${F.lekcje}#${id}`;
    const o = okno(`<div class="ramka-g"><button class="glowny" data-x>← Wróć do misji</button><b>${esc(nazwa)}</b><a href="${url}" target="_blank" rel="noopener">Otwórz w nowym oknie ↗</a></div><iframe src="${url}" title="${esc(nazwa)}"></iframe>`, "nak-ramka");
    $("[data-x]", o).onclick = () => o.remove();
    // Ta sama domena: podręcznik dostaje kolory motywu gry, znikają menu, nagłówek i zakładki z quizami.
    const ifr = $("iframe", o);
    ifr.onload = () => { try{const W=ifr.contentWindow;if(W.LESSONS&&!W._bezTz){W._bezTz=1;W.LESSONS.forEach(function(l){l.slides=l.slides.filter(function(s){return!/Teczka sprawy|Jak korzystać z podręcznika/.test(s.h)})});W.render()}}catch(er){} try {
      const d = ifr.contentDocument, cs = getComputedStyle(document.body), v = (n) => cs.getPropertyValue(n).trim();
      if (!d || d.getElementById("zGry")) return;
      d.documentElement.dataset.theme = "dark";
      const st = d.createElement("style"); st.id = "zGry";
      st.textContent = `:root{--bg:${v("--tlo")}!important;--panel:${v("--panel")}!important;--line:${v("--panel2")}!important;--ink:${v("--tekst")}!important;--mute:${v("--mute")}!important;--acc:${v("--akc")}!important;--acc-ink:#111!important;--c1:${v("--akc")}!important;--c2:${v("--akc2")}!important}
        header,nav,#hud,#misnick,#misrank,.chips span+span,.tabs [data-t=quiz],.tabs [data-t=test],.tabs [data-t=mis],.tabs [data-t=wyz]{display:none!important}
        .layout{grid-template-columns:1fr!important;min-height:100vh!important}main{max-width:60em!important;margin:0 auto!important}`;
      d.head.appendChild(st);
    } catch (er) {} };
  }

  /* ---------- Szkielet strony ---------- */
  function szkielet(widok) {
    document.body.dataset.m = S.motyw || "det";
    const st = stopien(), nast = F.progi[st + 1];
    const pas = nast ? Math.round((S.xp - F.progi[st]) / (nast - F.progi[st]) * 100) : 100;
    app.innerHTML = `
      <header class="gora">
        <div class="logo"><b>${esc(M().agencja)}</b><span>${esc(M().sprawa)} · ${esc(rozdzialAkt().nazwa)}</span></div>
        <div class="gracz" role="button" tabindex="0" data-profil title="Mój profil – kliknij, żeby zmienić wygląd awatara · ${S.xp} XP">
          <div class="mini">${awatar(S.awatar, 44)}</div>
          <div><b>${esc(S.gracz ? S.gracz.n : "Gość")}</b>${S.gracz && S.gracz.k ? ` <small>${esc(S.gracz.k)}${S.gracz.g ? " gr " + esc(S.gracz.g) : ""}</small>` : ""}<br>
          ${S.nauczyciel ? `<span class="stopien">👩‍🏫 nauczyciel</span>` : `<span class="stopien">${esc(nazwaStopnia(st))}</span>`} <span class="xp">${S.xp} XP</span>
          <span class="pasek"><i style="width:${pas}%"></i></span></div>
        </div>
        <div class="przyciski">
          <span id="chmura" class="chmura"></span>
          ${dozwolone().length > 1 ? `<button class="ikona" data-motyw title="Zmień klimat fabuły" aria-label="Zmień klimat fabuły">🎭</button>` : ""}
          <button class="ikona" data-dzwiek title="Dźwięk" aria-label="Dźwięk">${S.dzwiek ? "🔊" : "🔇"}</button>
        </div>
      </header>
      <nav class="dol">
        <button data-w="mapa" aria-current="${widok === "mapa"}">🗺️ Sprawa</button>
        <button data-w="ranking" aria-current="${widok === "ranking"}">🏆 Ranking</button>
      </nav>
      <main id="widok"></main>`;
    $$("nav.dol button").forEach((b) => (b.onclick = () => { dzwiek("klik"); ({ mapa, agent, ranking })[b.dataset.w](); }));
    const gr = $("[data-profil]"); if (gr) { gr.onclick = () => { dzwiek("klik"); agent(); }; gr.onkeydown = (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); agent(); } }; }
    if ($("[data-motyw]")) $("[data-motyw]").onclick = wyborMotywu;
    $("[data-dzwiek]").onclick = () => { S.dzwiek = !S.dzwiek; zapisz(); $("[data-dzwiek]").textContent = S.dzwiek ? "🔊" : "🔇"; dzwiek("ok"); };
    ustawChmure(chmuraStan);
    return $("#widok");
  }

  /* ---------- Start: wybór klimatu i logowanie ---------- */
  function dozwolone() {
    const d = S.klasa && Array.isArray(S.klasa.dm) ? S.klasa.dm.filter((k) => F.motywy[k]) : [];
    return d.length ? d : Object.keys(F.motywy);
  }
  function ustawKlase(m, dm, od, kom) {   // ustawienia klasy z arkusza nauczyciela
    S.klasa = { m: F.motywy[m] ? m : "", dm: Array.isArray(dm) ? dm : [], od: S.nauczyciel && S.nauczyciel.wszystko ? "" : od || "", kom: kom || "" };
    const dz = dozwolone();
    if (!S.motyw || !dz.includes(S.motyw)) { S.motyw = dz.includes(S.klasa.m) ? S.klasa.m : dz[0]; return true; }
    return false;
  }
  function kartyMotywow(wybrany) {
    return dozwolone().map((k) => [k, F.motywy[k]]).map(([k, m]) => `
      <button class="motyw m-${k}" data-k="${k}" aria-pressed="${wybrany === k}">
        <div class="trio">${portret("s", k, 64)}${portret("p", k, 64)}${portret("w", k, 64)}</div>
        <b>${esc(m.nazwa)}</b><span>${esc(m.sprawa)}</span><small>${esc(m.opis)}</small>
      </button>`).join("");
  }
  function start() {
    document.body.dataset.m = S.motyw || "det";
    if (!S.gracz && !S.lokalny) {
      app.innerHTML = `<div class="start"><h1>Informatyka · klasa ${F.klasa}</h1>
        <p class="lead">Gra fabularna: ${esc(rozdzialAkt().nazwa)}. Zaloguj się kodem klasy, który poda nauczyciel.</p><div id="logowanie"></div></div>`;
      return logowanie();
    }
    if (!S.motyw) { const k = S.klasa || {}; ustawKlase(k.m, k.dm, k.od, k.kom); }
    const dom = S.klasa && S.klasa.m && F.motywy[S.klasa.m];
    app.innerHTML = `<div class="start">
      <h1>Wybierz klimat przygody</h1>
      <p class="lead">Zadania są te same, zmienia się historia, postacie i stopnie.${dom ? ` Dla Twojej klasy nauczyciel ustawił: <b>${esc(dom.nazwa)}</b>.` : ""} Klimat możesz później zmienić.</p>
      <div class="motywy">${kartyMotywow(S.motyw)}</div>
      <p style="text-align:center;margin-top:20px"><button class="glowny" data-zaczynamy>Zaczynamy ▸</button></p></div>`;
    $$(".motyw", app).forEach((b) => (b.onclick = () => { S.motyw = b.dataset.k; zapisz(); dzwiek("klik"); start(); }));
    $("[data-zaczynamy]", app).onclick = () => { S.wybralMotyw = 1; zapisz(); dzwiek("ok"); mapa(); };
  }
  function logowanie() {
    const box = $("#logowanie");
    box.innerHTML = `<form class="karta login" autocomplete="off">
      <h2>Logowanie</h2>
      <div class="lekcja-teraz"></div>
      <label>Imię i nazwisko <small>(jak w dzienniku – widzi tylko nauczyciel)</small><input name="nz" maxlength="60" placeholder="np. Aleksandra Kowalska" required></label>
      <label>Pseudonim <small>(widzą go inni w rankingu; masz już konto – możesz zostawić puste)</small><input name="n" maxlength="16" placeholder="np. Ola K."></label>
      <label class="pole-kod">Kod klasy (poda nauczyciel)<input name="kod" maxlength="12" placeholder="np. 1A-XXXX" required style="text-transform:uppercase"></label>
      <label>PIN – 4 cyfry. Zapamiętaj go!<input name="pin" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" placeholder="••••" required type="password"></label>
      <p class="mala">Ten sam formularz służy do logowania na innym komputerze lub telefonie. Postęp zapisuje się w chmurze nauczyciela.</p>
      <p><button class="glowny" type="submit">Wchodzę do gry ▸</button></p>
      <p class="blad" aria-live="polite"></p>
      <p${PRACOWNIA ? " hidden" : ""}><button type="button" class="link" data-lok>Graj bez konta (postęp tylko na tym urządzeniu)</button></p>
      <p><button type="button" class="link" data-naucz>👩‍🏫 Jestem nauczycielem</button></p>
    </form>`;
    const f = $("form", box), bl = $(".blad", box);
    let teraz = null;   // grupa, która według planu ma teraz lekcję – wtedy kod klasy nie jest potrzebny
    api("teraz", {}).then((r) => {
      if (!r || !r.k || String(r.k).charAt(0) !== String(F.klasa) || !document.body.contains(f)) return;
      teraz = r;
      $(".lekcja-teraz", box).innerHTML = `<p class="info">📚 Trwa lekcja: <b>${esc(r.k)}${r.g ? " gr " + esc(r.g) : ""}</b>. Kodu klasy nie trzeba wpisywać.
        <br><small>Jeśli nie jesteś z tej grupy, wpisz kod od nauczyciela.</small></p>`;
      f.kod.required = false; f.kod.placeholder = "nie trzeba – trwa lekcja";
    }).catch(() => {});
    $("[data-naucz]", box).onclick = () => logowanieNauczyciela(box);
    $("[data-lok]", box).onclick = () => {
      const n = f.n.value.trim();
      if (S.nauczyciel) S = NOWY();
      S.lokalny = true; S.gracz = n ? { n: n.slice(0, 16) } : null; S.klasa = null; zapisz(); start();
    };
    f.onsubmit = async (e) => {
      e.preventDefault();
      let n = f.n.value.trim().replace(/[<>&"]/g, "").slice(0, 16);
      const kod = f.kod.value.trim().toUpperCase(), pin = f.pin.value.trim();
      const nz = f.nz.value.replace(/[<>&"]/g, "").replace(/\s+/g, " ").trim().slice(0, 60);
      const nieMaNaLiscie = (podp) => {   // imię i nazwisko spoza listy z dziennika: zaproponuj najbliższe z listy
        bl.innerHTML = `Nie ma Cię na liście klasy z dziennika. Sprawdź pisownię imienia i nazwiska${podp && podp.length ? ` – <b>czy chodziło o:</b> ${podp.map((x, i) => `<button type="button" class="drugi" data-sug="${i}">${esc(x)}</button>`).join(" ")}` : ""}.
          <br><small>Jeśli to nie literówka i nadal Cię nie ma – powiedz nauczycielowi, poprawi listę.</small>`;
        $$("[data-sug]", bl).forEach((b) => (b.onclick = () => { f.nz.value = podp[+b.dataset.sug]; bl.textContent = ""; f.nz.focus(); }));
      };
      if (nz.length < 3 || !nz.includes(" ")) return (bl.textContent = "Wpisz imię i nazwisko jak w dzienniku (widzi je tylko nauczyciel).");
      if (!/^\d{4}$/.test(pin)) return (bl.textContent = "PIN to dokładnie 4 cyfry.");
      bl.textContent = "Łączę z centralą…";
      try {
        const kt = await api("ktoTo", !kod && teraz ? { nz, teraz: 1, kl: F.klasa } : { nz, kod });
        if (kt && kt.ok && kt.n) { n = kt.n; f.n.value = kt.n; }   // konto już ma to imię i nazwisko – pseudonim z arkusza
        else if (kt && !kt.ok && kt.e === "dziennik") return nieMaNaLiscie(kt.podp);
        else if (kt && !kt.ok && kt.e === "kod") return (bl.textContent = "Nieznany kod klasy. Sprawdź go u nauczyciela.");
        if (n.length < 2) return (bl.textContent = "Pierwsze logowanie: wymyśl pseudonim do rankingu. Masz już konto? Wpisz nazwę, której używałeś dotąd.");
        const h = await sha("agencja|" + n.toLowerCase() + "|" + pin);
        const r = await api("login", !kod && teraz ? { n, h, nz, teraz: 1, kl: F.klasa } : { n, kod, h, nz });
        if (!r.ok && r.e === "podobne") {   // w klasie jest już konto z tym imieniem zapisanym inaczej (np. „Bartek Z” i „BartekZ”)
          f.n.value = r.jest; f.pin.value = "";
          bl.innerHTML = `W tej klasie jest już konto <b>${esc(r.jest)}</b>. Jeśli to Twoje konto – imię jest już poprawione, wpisz jeszcze raz PIN.
            <br><small>Jeśli to nie Ty – dopisz drugą literę nazwiska, np. „${esc(String(r.jest).replace(/\.$/, ""))}a.”.</small>`;
          f.pin.focus(); return;
        }
        if (!r.ok) {
          if (r.e === "dziennik") return nieMaNaLiscie(r.podp);
          bl.textContent = { dziennik: "Nie ma Cię na liście klasy z dziennika. Wpisz imię i nazwisko dokładnie jak w dzienniku.", zajete: "To imię i nazwisko ma już konto w tej klasie. Wpisz jego pseudonim albo zapytaj nauczyciela.", kod: "Nieznany kod klasy. Sprawdź go u nauczyciela.", pin: "Zły PIN dla tej osoby w tej klasie.", blokada: "Za dużo prób. Odczekaj 10 minut.", nick: "Nieprawidłowe imię.", grupa: "To kod całej klasy. Wpisz kod swojej grupy – poda go nauczyciel.", brakLekcji: "Lekcja już się skończyła. Wpisz kod klasy od nauczyciela.", zajety: "Centrala jest zajęta. Spróbuj ponownie za chwilę." }[r.e] || "Nie udało się zalogować.";
          return;
        }
        if (S.nauczyciel) S = NOWY();   // po trybie nauczyciela uczeń zaczyna od czystego stanu
        if (r.stan) {
          try { const zs = JSON.parse(r.stan); if ((zs.xp || 0) >= (S.xp || 0)) S = Object.assign(NOWY(), zs); } catch (er) {}
        } else { S.motyw = null; S.wybralMotyw = 0; }
        S.lokalny = false; S.gracz = { n: r.n || n, k: r.k, g: r.g || "", h };
        oczysc(); S.xp = liczXP();
        ustawKlase(r.m, r.dm, r.od, r.kom);
        zapisz(); chmuraTeraz(); S.wybralMotyw ? mapa() : start();
        lekcjaGracza.t = 0; srodowisko();
      } catch (er) {
        bl.innerHTML = er.stary
          ? "Zapis w chmurze nie jest jeszcze włączony (nauczyciel musi zaktualizować skrypt). Możesz grać bez konta – postęp zostanie na tym urządzeniu."
          : "Brak połączenia z centralą. Sprawdź Internet albo graj bez konta.";
      }
    };
  }

  /* Tryb nauczyciela: hasło do panelu → wybór klasy lub grupy. Gra wygląda jak u uczniów tej grupy,
     a postęp zostaje tylko na tym urządzeniu (nie trafia do rankingu ani do arkusza). */
  function logowanieNauczyciela(box) {
    box.innerHTML = `<form class="karta login" autocomplete="off">
      <h2>👩‍🏫 Tryb nauczyciela</h2>
      ${window.AGENCJA_GOOGLE && AGENCJA_GOOGLE.dostepne() ? `<div id="gg" style="min-height:44px;margin:8px 0"></div><p class="mala">lub hasłem zapasowym:</p>` : ""}
      <label>Hasło do panelu nauczyciela<input name="haslo" type="password" autocomplete="current-password"></label>
      <p><button class="glowny" type="submit">Dalej ▸</button> <button type="button" class="link" data-wroc>Wróć</button></p>
      <p class="blad" aria-live="polite"></p></form>`;
    const f = $("form", box), bl = $(".blad", box);
    $("[data-wroc]", box).onclick = () => logowanie();
    f.haslo.focus();
    const wejdz = async (haslo) => {
      bl.textContent = "Łączę z centralą…";
      try {
        const r = await api("nauczyciel", { haslo });
        if (!r.ok) { if (r.e === "sesja" && window.AGENCJA_GOOGLE) AGENCJA_GOOGLE.wyczysc(); bl.textContent = { sesja: "Sesja wygasła – zaloguj się ponownie.", haslo: "Złe hasło.", blokada: "Za dużo prób. Odczekaj 10 minut.", brakHasla: "Najpierw ustaw hasło w arkuszu (Ustawienia, B1)." }[r.e] || "Nie udało się zalogować."; return; }
        const klasy = r.klasy.filter((k) => String(k.k).charAt(0) === String(F.klasa))
          .sort((a, b) => a.k.localeCompare(b.k) || String(a.g).localeCompare(String(b.g)));
        if (!klasy.length) { bl.textContent = `W arkuszu nie ma klas ${F.klasa}.`; return; }
        box.innerHTML = `<form class="karta login"><h2>👩‍🏫 Wybierz klasę</h2>
          <label>Klasa lub grupa<select name="k">${klasy.map((k, i) => `<option value="${i}">${esc(k.k)}${k.g ? " · grupa " + esc(k.g) : " · cała klasa"}</option>`).join("")}</select></label>
          <label style="display:flex;gap:8px;align-items:center"><input type="checkbox" name="wsz" style="width:auto"> Wszystkie etapy odblokowane (do testowania)</label>
          <p class="mala">Zobaczysz grę tak jak uczniowie tej grupy. Twój postęp zostaje tylko na tym urządzeniu – nie trafia do rankingu ani do arkusza.</p>
          <p><button class="glowny" type="submit">Wchodzę ▸</button></p></form>`;
        const f2 = $("form", box);
        f2.onsubmit = (e2) => {
          e2.preventDefault();
          const k = klasy[+f2.k.value];
          if (!S.nauczyciel) S = NOWY();   // nie mieszaj postępu ucznia z tego urządzenia
          S.nauczyciel = { wszystko: f2.wsz.checked }; S.lokalny = true;
          S.gracz = { n: "Nauczyciel", k: k.k, g: k.g || "" };
          S.motyw = null; ustawKlase(k.m, k.dm, k.od, k.kom);
          oczysc(); S.xp = liczXP(); zapisz(); start();
        };
      } catch (er) { bl.textContent = er.stary ? "Zaktualizuj skrypt w arkuszu (nowa wersja ranking.gs)." : "Brak połączenia z centralą."; }
    };
    f.onsubmit = (e) => { e.preventDefault(); if (f.haslo.value) wejdz(f.haslo.value); };
    if ($("#gg")) AGENCJA_GOOGLE.przycisk($("#gg"), api, (t) => wejdz(t), (m) => { bl.textContent = m; });
    const tk = window.AGENCJA_GOOGLE && AGENCJA_GOOGLE.tok();
    if (tk) wejdz(tk);   // jesteś już zalogowany (Panel / Prowadzenie / wcześniejsze logowanie)
  }

  function wyborMotywu() {
    const o = okno(`<h2>Wybierz klimat fabuły</h2><p class="mala">Punkty, odznaki i karty zostają. Zmienia się historia, postacie i wygląd.</p><div class="motywy">${kartyMotywow(S.motyw)}</div><p><button class="drugi" data-x>Zamknij</button></p>`, "nak-szeroka");
    $$(".motyw", o).forEach((b) => (b.onclick = () => { S.motyw = b.dataset.k; zapisz(); o.remove(); dzwiek("ok"); mapa(); }));
    $("[data-x]", o).onclick = () => o.remove();
  }

  /* ---------- Mapa sprawy ---------- */
  function mapa() {
    if (!S.motyw || (!S.gracz && !S.lokalny) || !S.wybralMotyw) return start();
    const w = szkielet("mapa");
    const ost = [...F.etapy].reverse().find(etapGotowy);
    w.innerHTML = `
      <section class="karta naglowek-sprawy">
        <div class="trio">${portret("s", S.motyw, 56)}${portret("p", S.motyw, 56)}${portret("w", S.motyw, 56)}</div>
        <div><h1>${esc(M().sprawa)}</h1><p>${esc(rozdzialAkt().nazwa)}</p>
        ${ost ? `<button class="drugi" data-przypomnij>📜 Przypomnij, co się wydarzyło</button>` : ""}</div>
      </section>
      ${S.klasa && S.klasa.kom ? `<section class="karta rozkaz"><div>${portret("s", S.motyw, 52)}</div><div><b>📨 Wiadomość od: ${esc(M().szef)}</b><p>${esc(S.klasa.kom)}</p></div></section>` : ""}
      ${dzisHTML()}
      <section id="cel-klasy"></section>
      ${wyzwanieHTML()}
      ${F.rozdzialy.map((r) => {
        const idx = F.etapy.map((e, i) => i).filter((i) => rozdzialEtapu(F.etapy[i]) === r.nr);
        if (!idx.length) return "";
        const gotowy = idx.every((i) => etapGotowy(F.etapy[i]));
        return `<details class="rozdz" ${r.nr === rozdzialAkt().nr ? "open" : ""}><summary>${esc(r.nazwa)}${gotowy ? " · ✔ ukończony" : ""}</summary>
          <ol class="sciezka">${idx.map((i) => etapLi(F.etapy[i], i)).join("")}</ol></details>`;
      }).join("")}`;
    $$("[data-zadp]", w).forEach((b) => (b.onclick = () => { dzwiek("klik"); zadaniaP(F.etapy[+b.dataset.zadp]); }));
    $$(".sciezka button[data-i], [data-otworz]", w).forEach((b) => (b.onclick = () => { dzwiek("klik"); otworzEtap(F.etapy[+(b.dataset.i || b.dataset.otworz)]); }));
    const pz = $("[data-przypomnij]", w); if (pz) pz.onclick = () => scena(ost.koniec[S.motyw]);
    const wz = $("[data-wyzwanie]", w); if (wz) wz.onclick = grajWyzwanie;
    celKlasy();
    if (!S.misje.prolog && !S.widzialStart) { S.widzialStart = 1; zapisz(); otworzEtap(F.etapy[0]); }
    else if (S.klasa && S.klasa.kom && S.komWidziany !== S.klasa.kom) { S.komWidziany = S.klasa.kom; zapisz(); scena([["s", S.klasa.kom]]); }
  }

  const postep = (e) => {   // „3/6” dla niedokończonej misji
    const T = S.niedok && S.niedok[e.id]; if (!T) return "";
    return `${Object.keys(T.odp).length}/${zadaniaUcznia(e, T.poziom, T.dom).length}`;
  };
  function dzisHTML() {   // gdy lekcje odblokowuje nauczyciel: ostatnio odblokowana misja i zaległe
    if (!S.klasa || !S.klasa.od || S.nauczyciel) return "";
    const ost = odblokowaneDo(), e = F.etapy[ost];
    const zal = F.etapy.map((x, j) => j).filter((j) => j < ost && F.etapy[j].typ === "misja" && !F.etapy[j].opcja && !etapGotowy(F.etapy[j]));
    const dzis = e && e.typ === "misja" && !etapGotowy(e);
    if (!dzis && !zal.length) return "";
    return `<section class="karta dzis">${dzis ? `<div><b>🎯 Dzisiejsza misja</b><button class="glowny" data-otworz="${ost}">${esc(tytul(e))}${postep(e) ? ` · ▶ dokończ (${postep(e)})` : ""}</button></div>` : ""}
      ${zal.length ? `<div><b>⏳ Do dokończenia</b>${zal.map((j) => `<button class="drugi" data-otworz="${j}">${esc(tytul(F.etapy[j]))}${postep(F.etapy[j]) ? ` · ${postep(F.etapy[j])}` : ""}</button>`).join("")}</div>` : ""}</section>`;
  }
  function etapLi(e, i) {
    if (e.niespodzianka && !S.testy[e.id] && !(S.nauczyciel && S.nauczyciel.wszystko)) return "";   // kartkówka-niespodzianka: niewidoczna przed napisaniem
    const ok = etapGotowy(e), dost = dostepny(i), wyn = e.typ === "test" ? S.testy[e.id] : S.misje[e.id];
    const ikona = e.boss ? "💀" : e.opcja ? "⭐" : e.cwiczenia ? "🛠️" : e.typ === "test" ? "🎙️" : czyProlog(e) ? "📞" : "📁";
    let info = "";
    if (wyn && e.typ === "misja") info = e.bezPoziomu ? `${wyn.proc}%${e.cwiczenia ? (wyn.doOceny ? " · czeka na ocenę nauczyciela" : ` · ocena: <b>${wyn.ocena || ocenaTestu(wyn.proc, 100)}</b>`) : ""}` : `${F.poziomy[wyn.poziom].n} · ${wyn.proc}% · proponowana ocena: <b>${wyn.ocena}</b>${moznaPoprawic(e) ? " · można poprawić" : ""}`;
    if (wyn && e.typ === "test") info = `${wyn.s}/${wyn.m} pkt (${wyn.proc}%) · proponowana ocena: <b>${ocenaTestu(wyn.s, wyn.m)}</b>${wyn.doOceny ? " · otwarte czekają na sprawdzenie" : ""}`;
    if (!wyn && e.gra && !zamknietyPrzezSzefa(i)) info = TS.run && TS.run.etap === e.id ? "<b>▶ uruchomiony – kliknij</b>" : `uruchomi ${esc(M().szef)} na lekcji`;
    if (!ok && zamknietyPrzezSzefa(i)) info = `odblokuje ${esc(M().szef)}`;
    const zaleg = !ok && !e.opcja && S.klasa && S.klasa.od && i < odblokowaneDo();
    if (zaleg) info = `<b class="zaleg-t">⚠ zaległa – do zaliczenia</b>`;
    if (postep(e)) info = `<b class="zaleg-t">▶ dokończ: ${postep(e)} zadań</b>`;
    return `<li class="etap ${ok ? "zrob" : dost ? "dost" : "zamk"} ${e.boss ? "boss" : ""} ${zaleg ? "zaleg" : ""}">
      <button data-i="${i}" ${dost || ok ? "" : "disabled"}>
        <span class="ik">${ok ? "✔" : dost ? ikona : "🔒"}</span>
        <span class="tx"><b>${esc(tytul(e))}</b><small>${e.opcja ? "⭐ nieobowiązkowe – do oceny celującej · " : ""}${esc(e.lekcja || (e.typ === "test" ? (e.boss ? "Finał rozdziału – sprawdzian" : "Kartkówka") : czyProlog(e) ? "Prolog" : "Misja"))}${info ? " · " + info : ""}</small></span>
      </button>${(() => { const [zs, zm] = dost || ok ? zadIle(e) : [0, 0]; return zm ? `<button class="zadp" data-zadp="${i}">📝 Zadania z podręcznika · ${zs}/${zm}</button>` : ""; })()}</li>`;
  }

  async function celKlasy() {
    const box = $("#cel-klasy"); if (!box || !S.gracz || (S.lokalny && !S.nauczyciel) || !S.gracz.k) return;
    try {
      const r = await api("klasy", { n: S.gracz.n, k: S.gracz.k });
      if (!r.ok) return;
      const moja = r.klasy.find((k) => k.k === S.gracz.k); if (!moja) return;
      if (r.ja != null && r.ja !== (S.gracz.g || "")) { S.gracz.g = r.ja; S.klasa = null; }   // nauczyciel przypisał grupę w panelu
      const przed = JSON.stringify(S.klasa);
      const ust = (r.grupy || []).find((x) => x.k === S.gracz.k && x.g === (S.gracz.g || "")) || moja;   // ustawienia grupy ucznia
      const zmiana = ustawKlase(ust.m, ust.dm, ust.od, ust.kom);
      if (przed !== JSON.stringify(S.klasa)) {
        const nowy = F.etapy[odblokowaneDo()];
        const pokaz = ust.od && S.odWidziany !== ust.od && !etapGotowy(nowy);
        if (ust.od) S.odWidziany = ust.od;
        zapisz(); mapa();
        if (pokaz) { dzwiek("awans"); scena([["s", `${nowy.typ === "test" ? "Czas na" : "Misja odblokowana:"} „${tytul(nowy)}”. ${nowy.typ === "test" ? "Hasło poda nauczyciel." : "Do dzieła!"}`]]); }
        return;
      }
      if (zmiana) return mapa();
      if (!F.cel) {   // klasa 2 i stare konfiguracje: stały cel z Panelu
        const cel = moja.cel || 3000, pr = Math.min(100, Math.round(moja.suma / cel * 100));
        box.innerHTML = `<div class="karta cel"><b>Wspólny cel klasy ${esc(moja.k)}</b>
          <div class="duzy-pasek"><i style="width:${pr}%"></i><span>${moja.suma} / ${cel} XP</span></div>
          <small>Każdy Twój punkt przybliża całą klasę do celu. Gdy klasa go osiągnie, ${esc(M().szef)} przygotuje nagrodę.</small></div>`;
        return;
      }
      /* cel automatyczny: uczniowie × normy odblokowanych etapów (albo ręczny z Panelu, gdy inny niż domyślne 3000) */
      const grupyK = (r.grupy || []).filter((x) => x.k === S.gracz.k && x.od), wszystkie = !(r.grupy || []).some((x) => x.k === S.gracz.k && x.od) && !moja.od;
      const idx = (id) => F.etapy.findIndex((e) => e.id === id);
      const odIdx = wszystkie ? F.etapy.length - 1 : Math.max(...grupyK.map((x) => idx(x.od)), idx(moja.od), -1);
      let norma = 0; F.etapy.forEach((e, i) => { if (i <= odIdx) norma += e.typ === "test" ? (e.boss ? F.cel.normy.boss : F.cel.normy.kartkowka) : czyProlog(e) ? F.cel.normy.prolog : F.cel.normy.misja; });
      const reczny = moja.cel && moja.cel !== 3000, graczy = Math.max(moja.graczy || 0, 1);
      const cel = Math.max(1, reczny ? moja.cel : graczy * norma), pr = Math.min(100, Math.round(moja.suma / cel * 100));
      const etap = F.cel.progi.filter((p) => pr >= p).length;
      if (etap > (S.celEtap || 0)) {   // nowy próg: przedmiot awatara dla każdego ucznia klasy, od razu założony
        const stary = S.celEtap || 0; S.celEtap = etap;
        for (let k = stary + 1; k <= etap; k++) { const n = F.cel.nagrody[k - 1]; if (n) S.awatar[n.slot] = n.id; }
        zapisz(); dzwiek("awans");
        scena([["s", `Klasa ${moja.k} osiągnęła ${F.cel.progi[etap - 1]}% wspólnego celu! ${etap === 3 ? "Cel zdobyty! " : ""}Nagroda: ${F.cel.nagrody[etap - 1].opis}. Nowy przedmiot awatara już na Tobie – sprawdź w profilu.`]]);
      }
      const znaczniki = F.cel.progi.map((p, i) => `<b class="cel-znak ${pr >= p ? "ok" : ""}" style="left:${p}%" title="${p}%: ${esc(F.cel.nagrody[i].opis)}">${p}%</b>`).join("");
      const nast = F.cel.nagrody[etap];
      box.innerHTML = `<div class="karta cel"><b>Wspólny cel klasy ${esc(moja.k)}</b>
        <div class="duzy-pasek"><i style="width:${pr}%"></i><span>${moja.suma} / ${cel} XP</span></div><div class="cel-skala">${znaczniki}</div>
        <small>${nast ? `Następna nagroda (${F.cel.progi[etap]}%): <b>${esc(nast.opis)}</b>.` : `Cel zdobyty – gratulacje!`} Każdy Twój punkt przybliża całą klasę.</small></div>`;
    } catch (e) {}
  }

  /* Zadania z podręcznika (zadania.js – plik generowany z podręcznika, treść poleceń 1:1).
     Uczeń wykonuje je w programie na komputerze i odhacza; odhaczenia (S.zadP) zapisują się razem ze stanem gry.
     Nie dają XP – to praca praktyczna, którą ocenia nauczyciel. */
  const ZP = () => (window.ZADANIA && String(F.lekcje).includes(window.ZADANIA.zrodlo) ? window.ZADANIA : null);
  function zadaniaE(e) {
    const Z = ZP(), w = []; if (!Z || !e || !e.lekcje || (e.cwiczenia && !e.zPodrecznika) || e.opcja) return w;   // etapy ćwiczeń mają własne zadania
    const kryte = window.CWICZENIA_POKRYTE || new Set();   // polecenia z własnym ćwiczeniem (cwiczenia-grafika.js) – bez dubli
    e.lekcje.forEach(([id, n]) => (Z.lekcje[id] || []).forEach((g, gi) => {
      const items = g.items.map((z, j) => Object.assign({}, z, { _j: j })).filter((z) => !kryte.has(`${id}:${gi}:${z._j}`));
      if (items.length) w.push({ id, n, g: Object.assign({}, g, { items }), gi });
    }));
    return w;
  }
  function zadIle(e) {
    let s = 0, m = 0;
    zadaniaE(e).forEach((x) => x.g.items.forEach((z) => { m++; if (S.zadP && S.zadP[`${x.id}:${x.gi}:${z._j}`]) s++; }));
    return [s, m];
  }
  function zadaniaP(e) {
    const Z = ZP(), L = zadaniaE(e); if (!L.length) return;
    const baza = String(F.lekcje).replace(/[^/]*$/, "") + "pliki-do-cwiczen/";
    const gw = (n) => (n ? `<span class="zp-g" title="${["", "łatwe", "średnie", "trudniejsze"][n] || ""}">${"★".repeat(n)}</span> ` : "");
    let ost = "";
    const o = okno(`<div class="tk-g"><b>📝 Zadania z podręcznika</b><button class="glowny" data-x>← Wróć</button></div>
      <h2>${esc(tytul(e))}</h2>
      <p class="info">Polecenia są dokładnie takie jak w podręczniku. Wykonaj je w programie na komputerze i odhacz zrobione. Nie dają XP – ocenia je ${esc(M().szef)}.</p>
      ${L.map((x) => {
        const nagl = x.id !== ost; ost = x.id; const pl = (nagl && Z.pliki[x.id]) || [];
        return `${nagl ? `<h3 class="zp-l">${esc(x.n)}</h3>` : ""}
          ${pl.length ? `<p class="zp-p">📎 Pliki do pobrania: ${pl.map((f) => `<a href="${baza}${encodeURI(f)}" download>${esc(f.split("/").pop())}</a>`).join(" ")}</p>` : ""}
          <h4 class="zp-h">${esc(x.g.h)}</h4>${x.g.note ? `<p class="zp-n">${esc(x.g.note)}</p>` : ""}
          <ul class="zp-u">${x.g.items.map((z) => { const k = `${x.id}:${x.gi}:${z._j}`;
            return `<li><label><input type="checkbox" data-zk="${k}" ${S.zadP && S.zadP[k] ? "checked" : ""}><span>${gw(z.lvl)}${esc(z.t)}</span></label></li>`; }).join("")}</ul>`;
      }).join("")}
      <p><button class="drugi" data-x>← Wróć</button></p>`, "nak-teczka");
    $$("[data-zk]", o).forEach((c) => (c.onchange = () => {
      S.zadP = S.zadP || {}; if (c.checked) S.zadP[c.dataset.zk] = 1; else delete S.zadP[c.dataset.zk]; zapisz();
    }));
    $$("[data-x]", o).forEach((b) => (b.onclick = () => { o.remove(); if ($(".sciezka")) mapa(); }));
  }

  function otworzEtap(e) { return e.typ === "test" ? (e.gra ? klikTestGra(e) : grajTest(e)) : grajMisje(e); }

  /* ---------- Misja ---------- */
  const maxPoziom = (m) => (m && (m.maxPoziom || m.poziom)) || null;
  const moznaPoprawic = (e) => { const m = S.misje[e.id]; return !!m && !e.bezPoziomu && POZ.indexOf(maxPoziom(m)) < POZ.length - 1; };
  function wyborPoziomu(e) {
    return new Promise((ok) => {
      const poprz = S.misje[e.id], mp = POZ.indexOf(maxPoziom(poprz));
      const o = okno(`<h2>${esc(tytul(e))}</h2>
        ${poprz ? `<p class="info">Twoja ocena: <b>${poprz.ocena}</b> (${esc(F.poziomy[poprz.poziom].n)}, ${poprz.proc}%).
          ${mp < POZ.length - 1 ? "Możesz ją poprawić na <b>wyższym poziomie</b> – zostanie najwyższa ocena, a XP wzrośnie o różnicę." : "Grałeś już na najwyższym poziomie."}
          Podejście na tym samym lub niższym poziomie to trening: nie zmienia oceny ani XP.</p>` : `<p>Wybierz poziom. Zmienić go można tylko przed misją, nie w trakcie.</p>`}
        <div class="poziomy">${Object.entries(F.poziomy).map(([k, p], i) => `
          <button class="poziom p-${k}" data-k="${k}"><b>${esc(p.n)}${poprz ? (i > mp ? " · poprawa" : " · trening") : ""}</b><span>${esc(p.opis)}</span><small>${p.pkt} pkt za zadanie</small></button>`).join("")}</div>
        <p><button class="drugi" data-x>Wróć</button></p>`, "nak-szeroka");
      $$(".poziom", o).forEach((b) => (b.onclick = () => { o.remove(); dzwiek("klik"); ok(b.dataset.k); }));
      $("[data-x]", o).onclick = () => { o.remove(); ok(null); };
    });
  }

  /* Teczka (teczki.js): krótka teoria misji w kolorach gry. Przed misją – za darmo (ekran akt);
     w czasie misji przycisk przy zadaniu kosztuje 25% punktów za to zadanie (T.tk, jak kalkulator).
     Otwiera się na karcie pasującej do zadania (słowa kluczowe `sl`). Cała teoria z podręcznika – dla chętnych. */
  const teczkaE = (e) => (window.TECZKI && e && e.teczka && window.TECZKI[e.teczka]) || null;
  function teczka(e, z, przed, kon) {
    const T = teczkaE(e); if (!T) return;
    let i = 0;
    if (z) {
      const txt = [z.q, z.fab, z.why].join(" "); let naj = 0;
      T.forEach((k, j) => { const n = (txt.match(new RegExp(k.sl, "gi")) || []).length; if (n > naj) { naj = n; i = j; } });
    }
    const o = okno("", "nak-teczka");
    const rys = () => {
      const k = T[i], b = $(".okno", o);
      b.innerHTML = `<div class="tk-g"><b>📂 Teczka: najważniejsze</b>${kon ? `<span class="tk-lic" aria-live="off"></span>` : ""}<button class="glowny" data-x>${przed ? "✔ Zamknij teczkę" : "← Wróć do zadania"}</button></div>
        <div class="tk-z">${T.map((x, j) => `<button data-k="${j}" aria-pressed="${j === i}">${j + 1}. ${esc(x.kr || x.t)}</button>`).join("")}</div>
        <h2>${esc(k.t)}</h2>${k.ob && window.OBR_GRAF && window.OBR_GRAF[k.ob] ? `<div class="tk-ob">${window.OBR_GRAF[k.ob]}</div>` : ""}<ul class="tk-u">${k.u.map((x) => `<li>${x}</li>`).join("")}</ul>
        <div class="zad-p">${k.anim && window.ANIMACJE ? `<button class="drugi" data-anim>🎬 Animacja: ${esc(window.ANIMACJE.nazwy[k.anim])}</button>` : ""}
          ${i < T.length - 1 ? `<button class="drugi" data-nast>Następna karta ▸</button>` : ""}</div>
        <details class="tk-c"><summary>📚 Cała teoria z podręcznika (dla chętnych)</summary>
          <div class="lista-akt">${(e.lekcje || []).map(([id, n]) => `<button class="drugi" data-l="${id}" data-n="${esc(n)}">📄 ${esc(n)}</button>`).join("")}</div></details>`;
      b.scrollTop = 0;
      $("[data-x]", b).onclick = () => o.remove();
      $$("[data-k]", b).forEach((x) => (x.onclick = () => { i = +x.dataset.k; rys(); }));
      const n = $("[data-nast]", b); if (n) n.onclick = () => { i++; rys(); };
      const a = $("[data-anim]", b); if (a) a.onclick = () => window.ANIMACJE.otworz([k.anim]);
      $$("[data-l]", b).forEach((x) => (x.onclick = () => lekcja(x.dataset.l, x.dataset.n)));
    };
    rys();
  }

  /* Poczekalnia + wspólna teczka (ranking.gs → lob_): na lekcji dzisiejsza misja startuje dla klasy/grupy naraz.
     Najpierw czekamy, aż dołączą wszyscy zalogowani (albo nauczyciel da „Start teraz”), potem 60 s wspólnej teczki, potem zadania.
     Zwraca true (start), false (wyjście) albo null (brak poczekalni: poza lekcją, stary serwer). */
  const LOB_T = 60000;
  const lobMin = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
  async function poczekalnia(e) {
    if (!uczen() || !S.klasa || !S.klasa.od || etapGotowy(e)) return null;
    const dz = F.etapy[odblokowaneDo()]; if (!dz || dz.id !== e.id) return null;
    if (!(await naLekcji())) return null;
    const q = () => api("lob", { k: S.gracz.k, g: S.gracz.g || "", n: S.gracz.n, e: e.id });
    let r; try { r = await q(); } catch (er) { return null; }
    if (!r || !r.ok) return null;
    const w = szkielet("mapa");
    return new Promise((ok) => {
      let stop = false, tm = 0, tik = 0, kon = 0, bledy = 0;
      const koniec = (v) => { stop = true; clearTimeout(tm); clearInterval(tik); $$(".nak-teczka, .nak-anim").forEach((x) => x.remove()); ok(v); };
      const czekaj = (x) => {
        w.innerHTML = `<section class="karta akta"><h2>🚪 Poczekalnia: ${esc(tytul(e))}</h2>
          <p class="lob-k"><b>Dołączyło ${x.x} z ${x.y}</b> osób z klasy. Misja zacznie się dla wszystkich naraz.</p>
          <p class="mala">Potem macie <b>${LOB_T / 1000} sekund</b> na przejrzenie teczki. Pracujcie każdy u siebie – bez dyktowania odpowiedzi.</p>
          ${x.cz.length ? `<p class="mala">Czekamy na: ${x.cz.map(esc).join(", ")}</p>` : ""}
          <p><button class="link" data-x>Wróć do mapy</button></p></section>`;
        $("[data-x]", w).onclick = () => koniec(false);
      };
      const odlicz = (x) => {
        const off = x.teraz - Date.now(); kon = x.s + LOB_T - off;
        if (kon <= Date.now()) return koniec(true);   // spóźniony: teczka już minęła
        w.innerHTML = `<section class="karta akta"><h2>📂 Teczka: ${esc(tytul(e))}</h2>
          <p class="lob-lic">Misja startuje za <b class="lob-t"></b></p>
          <p>Przejrzyj teczkę <b>teraz</b> – w czasie misji będziesz mieć już tylko podpowiedzi.</p>
          <p><button class="glowny" data-teczka>📂 Otwórz teczkę</button></p></section>`;
        $("[data-teczka]", w).onclick = () => teczka(e, null, true, true);
        const tick = () => {
          const zost = kon - Date.now();
          if (zost <= 0) return koniec(true);
          const t = lobMin(zost); $$(".lob-t, .tk-lic").forEach((n) => { n.textContent = t; n.classList.toggle("pilne", zost < 10000); });
        };
        tik = setInterval(tick, 250); tick(); teczka(e, null, true, true);
      };
      const pytaj = async () => {
        if (stop) return;
        try { const x = await q(); bledy = 0; if (x && x.ok) { if (x.s) return odlicz(x); czekaj(x); } } catch (er) { if (++bledy > 5) return koniec(null); }
        tm = setTimeout(pytaj, 3000);
      };
      if (r.s) odlicz(r); else { czekaj(r); tm = setTimeout(pytaj, 3000); }
    });
  }

  async function zgoda(e) {   // zaległa misja na lekcji: dopiero po skończeniu dzisiejszej i za zgodą nauczyciela (Prowadzenie → „Zatwierdź”)
    if (!uczen() || !S.klasa || !S.klasa.od || e.typ !== "misja" || etapGotowy(e)) return null;
    const ost = odblokowaneDo(), dz = F.etapy[ost];
    if (F.etapy.indexOf(e) >= ost || !(await naLekcji())) return null;
    const w = szkielet("mapa");
    if (dz && dz.typ === "misja" && !etapGotowy(dz)) {
      w.innerHTML = `<section class="karta akta"><h2>⏳ Zaległa misja: ${esc(tytul(e))}</h2>
        <p>Klasa pracuje teraz nad misją <b>${esc(tytul(dz))}</b>. Najpierw skończ ją – potem poproś nauczyciela o zgodę na zaległą.</p>
        <p><button class="glowny" data-x>Wróć do mapy</button></p></section>`;
      return new Promise((ok) => { $("[data-x]", w).onclick = () => ok(false); });
    }
    const q = () => api("lob", { k: S.gracz.k, g: S.gracz.g || "", n: S.gracz.n, e: e.id, z: 1 });
    let r; try { r = await q(); } catch (er) { return null; }
    if (!r || !r.ok) return null;
    return new Promise((ok) => {
      let stop = false, tm = 0, bledy = 0;
      w.innerHTML = `<section class="karta akta"><h2>⏳ Zaległa misja: ${esc(tytul(e))}</h2>
        <p>Poprosiłeś o zgodę – nauczyciel zobaczy to w Prowadzeniu i Cię uruchomi. Poczekaj chwilę.</p>
        <p><button class="link" data-x>Wróć do mapy</button></p></section>`;
      $("[data-x]", w).onclick = () => { stop = true; clearTimeout(tm); ok(false); };
      const pytaj = async () => {
        if (stop) return;
        try { const x = await q(); bledy = 0; if (x && x.ok && x.zg) { stop = true; return ok(true); } } catch (er) { if (++bledy > 5) { stop = true; return ok(false); } }
        tm = setTimeout(pytaj, 3000);
      };
      if (r.zg) { stop = true; return ok(true); }
      tm = setTimeout(pytaj, 3000);
    });
  }
  async function akta(e) {
    { const z = await zgoda(e); if (z !== null) return z; }
    if (e.opcja) return true;   // etap „dla chętnych”: bez teczki i akt – od razu zadania (pliki są przy zadaniach)
    if (teczkaE(e)) { const p = await poczekalnia(e); if (p !== null) return p; }
    return aktaStare(e);
  }
  function aktaStare(e) {
    if (teczkaE(e)) return new Promise((ok) => {   // misja z teczką: przegląd przed misją (za darmo), potem zadania
      const w = szkielet("mapa");
      w.innerHTML = `<section class="karta akta"><h2>📂 Teczka: ${esc(tytul(e))}</h2>${e.lekcja ? `<p class="mala">${esc(e.lekcja)}</p>` : ""}
        <p>Przejrzyj teczkę <b>teraz</b> – jest w niej wszystko, czego potrzebujesz do zadań.</p>
        <p class="tk-ost">⚠ W czasie misji teczki już nie będzie – tylko podpowiedzi (każda kosztuje punkty).</p>
        <p><button class="glowny" data-teczka>📂 Otwórz teczkę</button> <button class="drugi" data-start>Rozpocznij zadania ▸</button> <button class="link" data-x>Wróć do mapy</button></p></section>`;
      $("[data-teczka]", w).onclick = () => teczka(e, null, true);
      $("[data-start]", w).onclick = () => ok(true);
      $("[data-x]", w).onclick = () => ok(false);
    });
    return new Promise((ok) => {
      const w = szkielet("mapa");
      w.innerHTML = `<section class="karta akta"><h2>📂 ${esc(M().akta)}: ${esc(tytul(e))}</h2>${e.lekcja ? `<p class="mala">${esc(e.lekcja)}</p>` : ""}
        <p>Zanim zaczniesz, przejrzyj materiały z lekcji. Wszystko, czego potrzebujesz, jest w aktach.</p>
        <div class="lista-akt">${e.lekcje.map(([id, n]) => `<button class="drugi" data-l="${id}" data-n="${esc(n)}">📄 ${esc(n)}</button>`).join("")}</div>
        ${e.animacje && window.ANIMACJE ? `<div class="lista-akt">${e.animacje.map((a) => `<button class="drugi" data-anim="${a}">🎬 ${esc(window.ANIMACJE.nazwy[a])}</button>`).join("")}</div>` : ""}
        <p><button class="glowny" data-start>Rozpocznij zadania ▸</button> <button class="link" data-x>Wróć do mapy</button></p></section>`;
      $$("[data-l]", w).forEach((b) => (b.onclick = () => lekcja(b.dataset.l, b.dataset.n)));
      $$("[data-anim]", w).forEach((b) => (b.onclick = () => window.ANIMACJE.otworz([b.dataset.anim].concat(e.animacje.filter((x) => x !== b.dataset.anim)))));
      $("[data-start]", w).onclick = () => ok(true);
      $("[data-x]", w).onclick = () => ok(false);
    });
  }

  // Niedokończona misja (S.niedok[id]: poziom, odp {nr: [dobrze, podpowiedzi, pkt]}, h {nr: podpowiedzi}) zapisuje się
  // po każdym zadaniu – uczeń wraca do niej na tym samym poziomie (bez zaczynania od nowa) i może pomijać zadania.
  function rngZ(ziarno) {   // generator z ziarnem: to samo ziarno = te same „losowe” liczby
    let h = 2166136261; for (const c of ziarno) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
    return () => { h += 0x6D2B79F5; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  /* Warianty zadania (każdy uczeń dostaje inne dane, te same przy każdym otwarciu): `wz` = lista nadpisań (q, o, a, ok, el…),
     `gen(r)` = funkcja zwracająca nadpisania z liczbami losowanymi przez r() (0–1) albo r.int(a, b). */
  function wariantZadania(z, ziarno) {
    if (!z.wz && !z.gen) return z;
    const r = rngZ(ziarno); r.int = (a, b) => a + Math.floor(r() * (b - a + 1));
    const nad = z.wz ? z.wz[Math.floor(r() * z.wz.length)] : z.gen(r);
    return Object.assign({}, z, nad, { wz: null, gen: null });
  }
  // Zestaw zadań ucznia: z puli misji (e.zadania) losowane są w stałej, własnej kolejności e.losuj zadań (bez pola – wszystkie).
  function zadaniaUcznia(e, poziom, dom) {   // dom = praca w domu: pula poszerzona o zadania z wyższego poziomu (trudniejsze)
    let pula = e.bezPoziomu ? e.zadania.wszystkie : e.zadania[poziom];
    if (dom && !e.bezPoziomu) { const nast = POZ[POZ.indexOf(poziom) + 1]; if (nast && e.zadania[nast]) pula = e.zadania[nast].concat(pula); }
    const zalNizej = !e.bezPoziomu && S.misje[e.id] && POZ.indexOf(maxPoziom(S.misje[e.id])) >= 0 && POZ.indexOf(maxPoziom(S.misje[e.id])) < POZ.indexOf(poziom);
    if (zalNizej) pula = pula.filter((z) => !z.pomnizej);   // np. laboratorium haseł zrobione na niższym poziomie – nie powtarzamy
    const stale = pula.filter((z) => z.zawsze), reszta = pula.filter((z) => !z.zawsze);
    const lista = e.cwiczenia ? pula.slice() : stale.concat(kolejnoscUcznia(reszta, [S.gracz && S.gracz.n, e.id, poziom, dom ? "dom" : ""].join("|")));   // ćwiczenia – stała kolejność z podręcznika
    return e.losuj ? lista.slice(0, e.losuj) : lista;
  }
  function kolejnoscUcznia(lista, ziarno) {   // tasowanie z ziarnem: ten sam uczeń/misja/poziom = zawsze ta sama kolejność
    const los = rngZ(ziarno);
    const a = lista.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(los() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a;
  }
  // Opcja: misje poza lekcją (w domu) tylko w aplikacji Agencji na Windows (true = włączone). Wtedy w przeglądarce / na telefonie
  // uczeń dostaje ekran z linkiem do pobrania aplikacji. Domyślnie wyłączone.
  const DOM_TYLKO_APLIKACJA = false;
  async function grajMisje(e) {
    S.niedok = S.niedok || {};
    let T = S.niedok[e.id];
    if (DOM_TYLKO_APLIKACJA && uczen() && !(window.KONSOLA && window.KONSOLA.dostepna()) && !(await naLekcji())) {
      const w = szkielet("mapa");
      w.innerHTML = `<section class="karta akta"><h2>🏠 Misje w domu – tylko w aplikacji</h2>
        <p>Poza lekcją misje robimy w <b>aplikacji Agencji</b>. <b>Działa tylko na komputerze z Windows</b> – nie uruchomisz jej na telefonie, tablecie, Macu ani Linuksie. Pobierz ją, uruchom i zaloguj się tak samo jak tutaj – postęp jest ten sam.</p>
        <p class="mala">Nie masz komputera z Windows? Zrób misję w szkole na lekcji albo zapytaj nauczyciela o inny termin.</p>
        <p><a class="glowny przycisk" href="../../../aplikacja/Agencja%20Cyfrowych%20Detektywów.exe" download>⬇ Pobierz aplikację</a> <button class="link" data-x>Wróć do mapy</button></p></section>`;
      $("[data-x]", w).onclick = () => mapa();
      return;
    }
    if (!T) {
      let poziom = "rekrut";
      if (!e.bezPoziomu) { poziom = await wyborPoziomu(e); if (!poziom) return mapa(); }
      await scena(e.wstep[S.motyw]);
      if (!(await akta(e))) return mapa();
      T = S.niedok[e.id] = { poziom, odp: {}, h: {}, t: Date.now(), dom: uczen() && !(await naLekcji()) ? 1 : 0 };
    }
    const poziom = T.poziom;
    S.trwa = { id: e.id, poziom, t: Date.now() }; zapisz();
    const zad = zadaniaUcznia(e, poziom, T.dom);
    const pkt = e.bezPoziomu ? 10 : F.poziomy[poziom].pkt;
    const wolne = () => zad.map((_, i) => i).filter((i) => !T.odp[i]);
    let i = wolne()[0];
    while (i != null) {
      const w = wolne(), nr = i;
      const r = await zadanie(e, zad[nr], nr, zad.length, pkt, Object.values(T.odp).reduce((a, x) => a + x[2], 0), false, {
        odp: T.odp, h: T.h[nr] || 0, pomin: w.length > 1, ostatnie: w.length === 1, poziom, kalk0: !!(T.k && T.k[nr]), tk0: !!(T.tk && T.tk[nr]),
        podp: (n) => { T.h[nr] = n; zapisz(); }, kalkuj: () => { (T.k = T.k || {})[nr] = 1; zapisz(); }, teczkuj: () => { (T.tk = T.tk || {})[nr] = 1; zapisz(); },
        szkic: (T.sz || {})[nr], zapiszSzkic: (x) => { (T.sz = T.sz || {})[nr] = x; zapisz(); },
        wynik: (x) => { T.odp[nr] = x; if (T.sz) delete T.sz[nr]; T.t = S.trwa.t = Date.now(); zapisz(); } });
      if (r === null) { delete S.trwa; zapisz(); return mapa(); }   // wyjście – odpowiedzi zostają w S.niedok
      const w2 = wolne();
      i = r.idz != null && w2.includes(r.idz) ? r.idz : w2.find((j) => j > nr) ?? w2[0];
    }
    const wyniki = zad.map((_, j) => [T.odp[j][0], T.odp[j][1]]);
    const suma = zad.reduce((a, _, j) => a + T.odp[j][2], 0), podp = zad.reduce((a, _, j) => a + T.odp[j][1], 0);
    delete S.niedok[e.id]; delete S.trwa;
    const max = zad.reduce((a, z) => a + pkt * (z.waga != null ? z.waga : 1), 0), proc = Math.round(suma / max * 100);
    const pierwszy = !S.misje[e.id];
    const xpPrzed = liczXP();
    let zagadkaXP = 0;
    if (e.zagadka && !S.zagadki[e.id]) {
      const chce = await pytanie(`🧩 ${esc(M().pomocnik)}: „Mam dla Ciebie jeszcze jedną zagadkę. Chcesz spróbować? (+15 XP, nie wpływa na ocenę)”`, "Spróbuję", "Nie teraz");
      if (chce) {
        const r = await zadanie(e, e.zagadka, 0, 1, 15, 0, true);
        if (r && r.pkt > 0) { S.zagadki[e.id] = true; zagadkaXP = 15; }
      }
    }
    await scena(e.koniec[S.motyw]);
    const przed = stopien();
    const otw = {}; zad.forEach((_, j) => { if (T.odp[j][3]) otw["z" + j] = T.odp[j][3]; });
    const rec = { poziom, pkt: Math.round(suma), max, proc, ocena: e.bezPoziomu ? (e.cwiczenia && !Object.keys(otw).length ? ocenaTestu(proc, 100) : null) : ocena(poziom, proc), podp, zad: wyniki, zi: zad.map(zadId), data: new Date().toISOString(), dom: T.dom ? 1 : 0 };
    if (Object.keys(otw).length) { rec.otw = otw; rec.sAuto = suma; rec.doOceny = Object.keys(otw).length; }
    let rodzaj = "pierwszy", stara = null;
    if (pierwszy) {
      S.misje[e.id] = Object.assign({}, rec, { maxPoziom: poziom, xpMax: rec.pkt, proby: [rec] });
    } else {
      const m = S.misje[e.id];
      if (!m.proby) m.proby = [{ poziom: m.poziom, pkt: m.pkt, max: m.max, proc: m.proc, ocena: m.ocena, podp: m.podp, data: m.data }];
      if (!e.bezPoziomu && POZ.indexOf(poziom) > POZ.indexOf(maxPoziom(m))) {
        rodzaj = "poprawa"; stara = m.ocena;
        m.proby.push(rec); m.maxPoziom = poziom; m.xpMax = Math.max(+(m.xpMax != null ? m.xpMax : m.pkt) || 0, rec.pkt);
        if (rec.ocena > m.ocena || (rec.ocena === m.ocena && rec.proc > m.proc)) Object.assign(m, rec);
      } else { rodzaj = "trening"; m.trening = (m.trening || 0) + 1; }
    }
    S.xp = liczXP();
    const xp = S.xp - xpPrzed;
    const nowe = [];
    if (pierwszy) [].concat(e.karta || []).forEach((k) => { if (!S.karty.includes(k)) { S.karty.push(k); nowe.push(k); } });
    F.rozdzialy.forEach((r) => {   // tajna karta rozdziału za wszystkie jego zagadki
      const z = etapyRozdzialu(r.nr).filter((x) => x.zagadka);
      if (r.tajna && z.length && z.every((x) => S.zagadki[x.id]) && !S.karty.includes(r.tajna)) { S.karty.push(r.tajna); nowe.push(r.tajna); }
    });
    zapisz();
    await podsumowanie({ e, poziom, suma: Math.round(suma), max, proc, podp, pierwszy, rodzaj, stara, xp, nowe, przed, doOceny: rec.doOceny });
    mapa();
  }

  function pytanie(html, tak, nie) {
    return new Promise((ok) => {
      const o = okno(`<p>${html}</p><p><button class="glowny" data-t>${esc(tak)}</button> <button class="drugi" data-n>${esc(nie)}</button></p>`);
      $("[data-t]", o).onclick = () => { o.remove(); ok(true); };
      $("[data-n]", o).onclick = () => { o.remove(); ok(false); };
    });
  }

  /* ---------- Ćwiczenie praktyczne (praktyka.js) ----------
     Zadanie: plik (do pobrania; albo pliki: [..]), kroki, czesci [{etyk, spec}] (albo spec), pyt {q, licz(info1, src, wszystkieInfo), tol / tolW} lub tablica takich pytań.
     Ocena częściowa: punkty = pkt × (średnia z ocen części i pytań); ocena części = odsetek spełnionych punktów listy kontrolnej. */
  const praktykaCzesci = (z) => z.czesci || [{ etyk: "", spec: z.spec }];
  const praktykaPyt = (z) => [].concat(z.pyt || []);
  const PRAKT_ACCEPT = { jpeg: ".jpg,.jpeg", png: ".png", bmp: ".bmp", svg: ".svg", pdf: ".pdf", txt: ".txt", docx: ".docx", xlsx: ".xlsx", pptx: ".pptx,.ppsx", csv: ".csv", html: ".html,.htm" };
  function praktykaHTML(z) {
    const P = window.PRAKTYKA, baza = String(F.lekcje).replace(/[^/]*$/, "") + "pliki-do-cwiczen/", cz = praktykaCzesci(z), pyt = praktykaPyt(z);
    const pliki = [].concat(z.pliki || z.plik || []);
    const cele = (sp) => [sp.fmt ? `Format <b>${sp.fmt.map((x) => P.NAZ_FMT[x]).join(" / ")}</b>` : "", sp.w ? `Szerokość <b>${sp.w} px</b>` : "", sp.h ? `Wysokość <b>${sp.h} px</b>` : "",
      sp.proporcje ? "Bez rozciągania" : "", sp.obiekt && sp.cel ? `${esc(sp.obiekt.nazwa)} <b>${P.NAZWA_POZ[sp.cel]}</b>` : "", sp.maska ? "Maska: <b>PNG z przezroczystością</b>" : "", sp.maxKB ? `Plik do <b>${sp.maxKB} KB</b>` : "",
      sp.pdf && sp.pdf.wmm ? `Strona <b>${sp.pdf.wmm} × ${[].concat(sp.pdf.hmm).join("/")} mm</b> (ze spadem)` : "", sp.slowa ? `<b>${sp.slowa[0]}–${sp.slowa[1]}</b> słów` : "", ...(P.opisOffice ? P.opisOffice(sp) : []), sp.svg && sp.svg.minKolory ? `<b>${sp.svg.minKolory}</b> kolorów` : "",
      sp.rel && sp.rel.w != null ? (sp.rel.etW || `Szerokość ${sp.rel.w === 1 ? "jak w oryginale" : "ok. " + Math.round(sp.rel.w * 100) + "% oryginału"}`) : "", sp.rel && sp.rel.h != null ? (sp.rel.etH || `Wysokość ok. ${Math.round(sp.rel.h * 100)}% oryginału`) : "",
      sp.ratio ? (sp.ratioEt || `Proporcje szerokość : wysokość od ${sp.ratio[0]} do ${sp.ratio[1]}`) : "", sp.szarosci ? `Tylko odcienie szarości, co najmniej <b>${sp.szarosci.min}</b> różne` : ""].filter(Boolean);
    return `<div class="prakt">
      <div class="prakt-gora">
        ${pliki.length ? `<div class="prakt-pliki">${pliki.map((f) => { const src = (window.PRAKTYKA_ZRODLA || {})[f];
          return `<figure class="prakt-plik">${/\.(jpe?g|png)$/i.test(f) ? `<img src="${baza}${encodeURI(f)}" alt="Plik do ćwiczenia: ${esc(f)}" loading="lazy">` : `<div class="prakt-ik-plik">📄</div>`}
          <figcaption><b>${esc(String(f).split("/").pop())}</b>${src ? `<span>${src.w} × ${src.h} px · ${src.kb >= 1024 ? (src.kb / 1024).toFixed(1) + " MB" : src.kb + " KB"}</span>` : ""}</figcaption>
          <a class="drugi prakt-pobierz" href="${baza}${encodeURI(f)}" download>⬇ Pobierz plik</a></figure>`; }).join("")}</div>` : ""}
        <div class="prakt-cel"><h3>🎯 Co ma zawierać Twój wynik</h3>
          ${cz.map((c) => `<p class="prakt-cz-et">${c.etyk ? `<b>${esc(c.etyk)}</b>` : ""}</p><ul>${cele(c.spec).map((x) => `<li>${x}</li>`).join("")}</ul>`).join("")}
          ${z.ilu ? `<div class="prakt-ilu">${typeof z.ilu === "function" ? z.ilu(P.SVG) : ""}</div>` : ""}</div>
      </div>
      ${(z.kroki || []).length ? `<p class="prakt-poz">Krok po kroku – kliknij krok, gdy go zrobisz:</p><ol class="prakt-kroki">${z.kroki.map((k) => `<li tabindex="0" role="checkbox" aria-checked="false"><span>${k}</span></li>`).join("")}</ol>` : ""}
      ${cz.map((c, i) => `<div class="prakt-cz" data-c="${i}">${c.etyk ? `<h4>${esc(c.etyk)}</h4>` : ""}
        <label class="prakt-drop" tabindex="0"><input type="file" accept="${(c.spec.fmt || []).map((f) => PRAKT_ACCEPT[f]).filter(Boolean).join(",") || "image/*,.svg,.pdf"}" hidden>
          <span class="prakt-drop-ik">📤</span><b>Wgraj ${cz.length > 1 ? "plik: " + esc(c.etyk) : "wynik swojej pracy"}</b><span>Przeciągnij plik tutaj albo kliknij i wybierz. Gra sprawdza plik na tym komputerze. Kopia pracy może trafić do nauczyciela.</span></label>
        <div class="prakt-wynik" hidden></div></div>`).join("")}
      ${pyt.length ? `<div class="prakt-pyt" hidden>${pyt.map((p, k) => `<p><b>${pyt.length > 1 ? `Pytanie ${k + 1}` : "Pytanie o Twój plik"}:</b> ${esc(tok(p.q))}</p><input class="prakt-in" data-i="${k}" inputmode="decimal" placeholder="${esc(p.ph || "liczba")}" autocomplete="off">`).join("")}</div>` : ""}
      ${podgladNaucz() ? `<p class="prakt-podgl"><button class="drugi" data-podgl>👁 Podgląd nauczyciela: sprawdź bez wgrywania</button> <small>(wczytuje plik wyjściowy zamiast pracy ucznia – widać, co jest sprawdzane, i pytania dodatkowe; uczniowie tego przycisku nie mają)</small></p>` : ""}
      <p class="prakt-ocena" hidden></p>
    </div>`;
  }
  // podgląd dla nauczyciela: tryb nauczyciela w grze albo test lokalny (localhost); uczniowie (GitHub Pages, aplikacja file://) go nie widzą
  function podgladNaucz() { return !!S.nauczyciel || /^(localhost|127\.0\.0\.1)$/.test(location.hostname); }
  // ocena 0–1: średnia z ocen części i pytań (pytOk – tablica true/false)
  function praktykaOcena(z, stan, pytOk) {
    const P = window.PRAKTYKA, cz = praktykaCzesci(z), o = cz.map((_, i) => (stan.pl[i] ? P.ocenaCzesci(stan.pl[i].lista) : 0));
    praktykaPyt(z).forEach((_, k) => o.push(pytOk && pytOk[k] ? 1 : 0));
    return o.reduce((a, b) => a + b, 0) / o.length;
  }
  /* Wysyłanie prac nauczycielowi: gra wysyła plik do skryptu (akcja „wyslij”), a ten zapisuje go na szkolnym OneDrive nauczyciela
     w folderze klasa / imię i nazwisko ucznia. Uczeń nie widzi żadnego linku ani nie loguje się do Microsoftu. Plik do 25 MB (większe tnie na paczki). */
  const slug = (t) => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ł/g, "l").replace(/Ł/g, "L").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const NA_B64 = (plik) => new Promise((ok, err) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(",")[1] || ""); r.onerror = err; r.readAsDataURL(plik); });
  const zTrescia = (spec, z) => Object.assign({ zadanie: [z.q, z.fab, ...(z.kroki || [])].join(" ").replace(/<[^>]+>/g, " ") }, spec || {});
  const wolnoWyslac = (meta) => window.WYSYLKA_PRAC !== false && meta && S.gracz && !S.lokalny && !S.nauczyciel;
  const nazwaPracy = (meta, p, i, wiele) => `${slug(meta.e.id)}-zad${meta.nr + 1}${wiele ? "-" + "abcdef"[i] : ""}${(String(p.info.nazwa).match(/\.[A-Za-z0-9]+$/) || [""])[0].toLowerCase()}`;
  async function wyslijPlik(plik, nazwa, postep) {   // paczki po ok. 2,8 MB; zwraca ostatnią odpowiedź skryptu
    const PACZKA = 9 * 327680, id = Math.random().toString(36).slice(2, 12); let o = null;
    for (let od = 0; od < plik.size || od === 0; od += PACZKA) {
      if (postep && plik.size > PACZKA) postep(Math.min(100, Math.round(od / plik.size * 100)));
      const c = new AbortController(), t = setTimeout(() => c.abort(), 90000);
      const r = await fetch(API, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, signal: c.signal, body: JSON.stringify({ a: "wyslij", n: S.gracz.n, k: S.gracz.k, h: S.gracz.h, nazwa, id, r: plik.size, i: od, dane: await NA_B64(plik.slice(od, od + PACZKA)) }) });
      clearTimeout(t); o = JSON.parse(await r.text());
      if (!o.ok) break;
    }
    return o;
  }
  /* Notatki i zrzuty ekranu gra zalicza sama, więc po zatwierdzeniu wysyła kopię na OneDrive nauczyciela (wyrywkowa kontrola). */
  const doKontroli = (spec) => !!spec && !spec.docx && !spec.pptx && !spec.xlsx && (!!spec.slowa || (spec.fmt || []).every((f) => /png|jpeg|bmp/.test(f)) && Object.keys(spec).every((k) => ["fmt", "minW", "minH"].includes(k)));
  function kopiaDlaNauczyciela(stan, z, meta) {
    if (!wolnoWyslac(meta)) return;
    const cz = praktykaCzesci(z);
    cz.forEach((c, i) => { const p = stan.pl[i]; if (p && p.plik && p.plik.size < 8000000 && doKontroli(c.spec)) wyslijPlik(p.plik, nazwaPracy(meta, p, i, cz.length > 1)).catch(() => {}); });
  }
  function chmuraPrzycisk(w, stan, z, meta) {
    if (!wolnoWyslac(meta)) return;
    const czesci = (stan.pl || []).map((p, i) => (p && p.plik && !/\.html?$/i.test(p.plik.name) ? { p, i } : null)).filter(Boolean);
    let box = $(".prakt-chmura", w);
    if (!box) { box = document.createElement("div"); box.className = "prakt-chmura"; $(".prakt-ocena", w).before(box); }
    if (!czesci.length) { box.hidden = true; return; }
    box.hidden = false;
    const wiele = (stan.pl || []).length > 1 || (z.czesci || []).length > 1;
    const nazwy = czesci.map(({ p, i }) => nazwaPracy(meta, p, i, wiele));
    box.innerHTML = `<p><button class="drugi" data-chm>☁ Wyślij pracę nauczycielowi</button> <small>Plik trafia do nauczyciela (do 25 MB). Możesz wysłać ponownie – nowa wersja zastąpi starą.</small></p><p class="mala" data-chm-st aria-live="polite"></p>`;
    const st = $("[data-chm-st]", box), bt = $("[data-chm]", box);
    bt.onclick = async () => {
      bt.disabled = true; let ok = 0;
      for (let j = 0; j < czesci.length; j++) {
        const plik = czesci[j].p.plik; st.textContent = `⏳ Wysyłam ${j + 1} z ${czesci.length}…`;
        if (plik.size > 25000000) { st.textContent = `✘ Plik „${plik.name}” jest za duży (${(plik.size / 1048576).toFixed(1)} MB, limit 25 MB). Zapisz go z mniejszą jakością i wgraj jeszcze raz.`; bt.disabled = false; return; }
        try {
          const o = await wyslijPlik(plik, nazwy[j], (pr) => { st.textContent = `⏳ Wysyłam ${j + 1} z ${czesci.length}… ${pr}%`; });
          if (!o.ok) { st.textContent = o.e === "typ" ? "✘ Ten typ pliku nie może zostać wysłany." : o.e === "rozmiar" ? "✘ Plik jest za duży (limit 25 MB)." : "✘ Nie udało się wysłać. Spróbuj za chwilę albo pokaż pracę nauczycielowi."; bt.disabled = false; return; }
          ok++;
        } catch (er) { st.textContent = "✘ Brak połączenia. Spróbuj jeszcze raz."; bt.disabled = false; return; }
      }
      st.textContent = `✔ Wysłano (${ok}). Nauczyciel zobaczy Twoją pracę.`; bt.disabled = false;
    };
  }
  function praktykaZdarzenia(w, z, stan, czyKoniec, wynik, meta) {
    const P = window.PRAKTYKA, cz = praktykaCzesci(z), pyt = $(".prakt-pyt", w), ocena = $(".prakt-ocena", w); stan.pl = stan.pl || [];
    const odswiez = () => {
      const n = stan.pl.filter(Boolean).length; if (pyt) pyt.hidden = !stan.pl[0];
      if (!n) { ocena.hidden = true; return; }
      const pl = cz.map((_, k) => (stan.pl[k] ? P.ocenaCzesci(stan.pl[k].lista) : 0)), pf = Math.round(pl.reduce((x, y) => x + y, 0) / cz.length * 100);
      ocena.hidden = false; ocena.innerHTML = n < cz.length ? `Wgrano ${n} z ${cz.length} plików. Brakujące części liczą się jako 0 (razem z wgranymi: ${pf}% za pliki).`
        : (pf >= 100 ? `✔ Pliki są w porządku.${pyt ? " Odpowiedz na pytanie i kliknij Sprawdź." : " Kliknij Sprawdź."}` : `Za pliki masz ${pf}%. Możesz je poprawić i wgrać ponownie albo kliknąć Sprawdź, żeby zatwierdzić wynik.`);
      stan.potw = false;
      chmuraPrzycisk(w, stan, z, meta);
    };
    const pokaz = (i) => {   // lista kontrolna i podgląd części i
      const p = stan.pl[i], box = $(`.prakt-cz[data-c="${i}"] .prakt-wynik`, w), info = p.info, lista = p.lista;
      const ok = lista.length > 0 && lista.every((x) => x.ok), proc = Math.round(P.ocenaCzesci(lista) * 100); p.ok = ok;
      let prev = "";
      if (info.bmp) { const cv = document.createElement("canvas"), k = Math.min(1, 220 / info.w); cv.width = Math.max(1, Math.round(info.w * k)); cv.height = Math.max(1, Math.round(info.h * k)); cv.getContext("2d").drawImage(info.bmp, 0, 0, cv.width, cv.height); prev = `<img class="prakt-mini" src="${cv.toDataURL("image/png")}" alt="Podgląd Twojego pliku">`; }
      else if (info.podglad) prev = `<img class="prakt-mini" src="${info.podglad}" alt="Podgląd Twojego pliku">`;
      else prev = `<div class="prakt-mini prakt-ik-plik">📄</div>`;
      box.hidden = false; box.className = "prakt-wynik " + (ok ? "ok" : "bl");
      box.innerHTML = `${prev}<div><p class="prakt-nazwa"><b>${esc(info.nazwa)}</b>${info.w ? ` · ${info.w} × ${info.h} px` : ""} · ${info.kb} KB · ${esc((P.NAZ_FMT[info.fmt] || info.fmt).split(" ")[0])}</p>
        <ul class="prakt-lista">${lista.map((x, k) => `<li class="${x.ok ? "t" : "n"}" style="animation-delay:${k * 120}ms"><span>${x.ok ? "✔" : "✘"}</span><span>${x.t}${x.ok || !x.sz ? "" : `<small>${esc(x.sz)}</small>`}</span></li>`).join("")}</ul>
        <p class="prakt-pod"><b>${proc}%</b> ${ok ? "– wszystkie warunki spełnione." : "– popraw plik i wgraj go jeszcze raz (bez limitu prób) albo zatwierdź ten wynik."}</p></div>`;
    };
    const refs = () => stan.pl.map((p) => p && p.info), wczyt = [];
    cz.forEach((c, i) => {
      const bl = $(`.prakt-cz[data-c="${i}"]`, w), drop = $(".prakt-drop", bl), inp = $("input[type=file]", drop);
      async function wczytaj(plik) {
        if (!plik || czyKoniec()) return;
        const box = $(".prakt-wynik", bl); box.hidden = false; box.className = "prakt-wynik"; box.innerHTML = `<p class="prakt-ladowanie">⏳ Sprawdzam <b>${esc(plik.name)}</b>…</p>`;
        const info = await P.analiza(plik);
        stan.pl[i] = { plik, info, lista: P.kontrola(zTrescia(c.spec, z), info, refs()), src: (window.PRAKTYKA_ZRODLA || {})[(c.spec && (c.spec.zrodlo || (c.spec.zmiana && c.spec.zmiana.zrodlo) || (c.spec.montaz && c.spec.montaz.tlo))) || ""] };
        pokaz(i);
        cz.forEach((c2, j) => { if (j !== i && stan.pl[j] && (c2.spec.takSamo != null || c2.spec.html)) { stan.pl[j].lista = P.kontrola(zTrescia(c2.spec, z), stan.pl[j].info, refs()); pokaz(j); } });   // porównania między plikami
        odswiez();
        if (pyt && i === 0 && stan.pl[0].ok) $(".prakt-in", pyt).focus();
      }
      wczyt[i] = wczytaj;
      inp.onchange = () => wczytaj(inp.files[0]);
      ["dragenter", "dragover"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add("nad"); }));
      ["dragleave", "drop"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove("nad"); }));
      drop.addEventListener("drop", (e) => wczytaj(e.dataTransfer.files[0]));
      drop.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); inp.click(); } });
    });
    const pg = $("[data-podgl]", w);
    if (pg) pg.onclick = async () => {
      const baza = String(F.lekcje).replace(/[^/]*$/, "") + "pliki-do-cwiczen/", pliki = [].concat(z.pliki || z.plik || []);
      pg.disabled = true;
      if (!pliki.length) { if (pyt) pyt.hidden = false; ocena.hidden = false; ocena.innerHTML = "Podgląd: to zadanie nie ma pliku wyjściowego – uczeń tworzy plik od zera. Warunki są w ramce „Co ma zawierać Twój wynik”."; return; }
      try {
        const f = pliki[0], b = await (await fetch(baza + encodeURI(f))).blob(), plik = new File([b], f, { type: b.type });
        for (let i = 0; i < cz.length; i++) await wczyt[i](plik);
        if (pyt) pyt.hidden = false;
      } catch (er) { ocena.hidden = false; ocena.textContent = "Podgląd: nie udało się wczytać pliku wyjściowego (" + er.message + ")."; }
    };
  }

  /* Jedno zadanie. Zwraca {pkt, podp}, {idz: nr} / {pomin: true} (przejście do innego zadania misji) albo null (wyjście).
     nav (tylko w misji): odp – odpowiedziane zadania, h – zużyte podpowiedzi, podp(n) / wynik([dobrze, podp, pkt]) – zapis. */
  const zadId = (z) => { let x = 5381; for (const c of JSON.stringify([z.q, z.o || null, z.kroki || null, z.wz ? z.wz[0] : null, z.el || null, z.l || null])) x = (Math.imul(x, 33) ^ c.charCodeAt(0)) >>> 0; return x.toString(36); };   // znacznik zadania dla zestawienia „Trudne zadania” w panelu (ta sama funkcja w panel/index.html)
  function zadanie(e, z, nr, ile, pkt, suma, bonus, nav) {
    const zRaw = z;
    if (z && z.waga != null) pkt = pkt * z.waga;   // waga zadania w misji (np. pytania z teorii w lekcjach grafiki liczą się mniej niż ćwiczenia)
    z = wariantZadania(z, [(S.gracz && S.gracz.n) || "", e ? e.id : "wyzwanie", z.id || z.q, nr].join("|"));
    if (z.cele && window.KONSOLA) {   // zadanie z konsolą: każdy uczeń dostaje swój cel (np. inną domenę), ten sam przy każdym otwarciu
      const cel = window.KONSOLA.wybierz(z.cele, ((S.gracz && S.gracz.n) || "") + "|" + (e ? e.id : "wyzwanie") + "|" + nr), pod = (t) => String(t).split("{cel}").join(cel);
      const real = z.real && typeof z.real === "object" ? Object.fromEntries(Object.entries(z.real).map(([k, v]) => [k, pod(v)])) : z.real;
      z = Object.assign({}, z, { q: pod(z.q), fab: pod(z.fab || ""), why: pod(z.why || ""), h: (z.h || []).map(pod), real });
    }
    return new Promise((gotowe) => {
      const w = szkielet("mapa");
      let uzyte = nav ? nav.h : 0, sprawdzone = false, kalk = !!(nav && nav.kalk0), tk = !!(nav && nav.tk0);
      const przel = window.PRZELICZNIK && window.PRZELICZNIK.dotyczy(z), kalkOk = !(nav && nav.poziom === "elita");
      const kary = F.kary;
      const koszt = (n) => Math.round((1 - kary[n]) * 100);
      const sz = (nav && nav.szkic) || {};   // po „Pomiń” / wyjściu: ten sam układ i te same zaznaczenia
      const uklad = (k, el) => (sz[k] && sz[k].length === el.length ? sz[k] : null);
      const stan = { ed: sz.ed ? Object.assign({}, sz.ed) : null, wyb: sz.wyb ?? null, wiele: new Set(sz.wiele || []), kol: null, para: Object.assign({}, sz.para) };
      if (z.typ === "kolej") { let k = uklad("kol", z.el); if (!k) do { k = tasuj(z.el.map((_, i) => i)); } while (k.every((v, i) => v === i) && z.el.length > 1); stan.kol = k.slice(); }
      const kolO = z.o ? uklad("kolO", z.o) || tasuj(z.o.map((_, i) => i)) : null;
      const kolR = z.r ? uklad("kolR", z.r) || tasuj(z.r.map((_, i) => i)) : null;

      w.innerHTML = `<section class="karta zadanie">
        <div class="zad-gora"><span class="kropki">${bonus ? (typeof bonus === "string" ? bonus : "🧩 Zagadka dodatkowa") : nav ? Array.from({ length: ile }, (_, i) => {
          const o = nav.odp[i];
          return `<button class="${o ? (o[0] ? "b" : "b zle") : i === nr ? "a" : ""}" ${o || i === nr ? "disabled" : `data-idz="${i}"`} title="Zadanie ${i + 1}${o ? (o[0] ? " – dobrze" : " – źle") : i === nr ? " (teraz)" : " – przejdź"}">${i + 1}</button>`;
        }).join("") : Array.from({ length: ile }, (_, i) => `<i class="${i < nr ? "b" : i === nr ? "a" : ""}"></i>`).join("")}</span>
        <span class="pkt">${bonus ? "" : `${Math.round(suma)} pkt`}</span></div>
        <p class="fab">${portret("s", S.motyw, 40)}<span>${esc(tok(z.fab))}</span></p>
        ${z.typ === "klucz" ? `<p class="praktyczne">🖥️ Zadanie praktyczne – wykonaj je na komputerze</p>` : z.typ === "praktyka" ? `<p class="praktyczne">🖥️ Ćwiczenie praktyczne · ${esc(z.prog || "GIMP")}</p>` : z.typ === "kod" ? `<p class="praktyczne">⌨️ Piszesz kod – sam(a), bez wklejania</p>` : ""}
        <h2>${esc(tok(z.q))}</h2>
        ${z.wynik ? `<pre class="wynik-cmd">${esc(z.wynik)}</pre>` : ""}
        <div class="odp">${widget()}</div>
        <div class="podp-box"></div>
        <div class="wynik" aria-live="polite"></div>
        <div class="zad-p">
          
          <button class="drugi" data-podp>💡 Podpowiedź (−${koszt(1)}% pkt)</button>
          ${S.gracz && !S.lokalny ? `<button class="link" data-zglos title="Coś nie działa albo jest niejasne? Napisz nauczycielowi">⚠ Zgłoś problem</button>` : ""}
          ${przel ? `<button class="drugi" data-przel title="Przelicz krok po kroku – bez utraty punktów">🧮 Przelicznik</button>` : ""}
          ${(z.konsola || z.real) && window.KONSOLA ? (window.KONSOLA.dostepna() ? `<button class="drugi" data-konsola title="Wiersz polecenia z prawdziwymi danymi tego komputera">🖥️ Konsola</button>`
            : `<button class="drugi" data-cmd title="Przez 2 minuty wyjście z gry do Wiersza polecenia nie jest liczone jako ucieczka">🖥 Idę do Wiersza polecenia (2 min)</button>`) : ""}
          <button class="glowny" data-spr>Sprawdź</button>
          ${nav && nav.pomin ? `<button class="drugi" data-pomin title="Wrócisz do niego, gdy rozwiążesz pozostałe">Pomiń na później ⏭</button>` : ""}
          ${bonus === "🏅 Wyzwanie tygodnia" ? "" : `<button class="link" data-x>${nav ? "Wyjdź – dokończę później" : "Przerwij misję"}</button>`}
        </div></section>`;

      function widget() {
        if (z.typ === "praktyka") return praktykaHTML(z);
        if (z.typ === "labhaslo") return window.LABHASLO.html(z, stan);
        if (z.typ === "phish") return window.PHISH.html(z, stan);
        if (z.typ === "kod") return window.EDYTOR.html(z, stan, z.dalej && S.kod && S.kod[z.dalej] && S.kod[z.dalej].tx);
        if (z.typ === "sym") return window.SYMSIECI.html(z, stan);
        if (z.typ === "projekt") return `<div class="projekt"><p class="mala">Wybierz jedno zadanie z listy, wykonaj je i pokaż nauczycielowi. Ocenę wystawia nauczyciel.</p>
          <select class="proj-wyb"><option value="">— wybierz zadanie —</option>${z.lista.map((t, i) => `<option value="${i}">${"★".repeat(t.g || 1)} ${esc(t.t)}</option>`).join("")}</select>
          <textarea class="proj-txt" rows="4" maxlength="600" placeholder="Opisz krótko, co zrobiłeś(-aś), w jakim programie i gdzie zapisałeś(-aś) plik."></textarea></div>`;
        if (z.typ === "klik") return `<p class="mala">Kliknij właściwe miejsce na schemacie.</p><div class="schemat">${z.svg}</div>`;
        if (z.typ === "wybor" && z.ob) return `<div class="opcje-ob">${kolO.map((i, n) => `<button class="opcja opcja-ob" data-o="${i}" aria-label="obrazek ${n + 1}"><span class="ob">${z.ob[i]}</span></button>`).join("")}</div>`;
        if (z.typ === "wybor") return kolO.map((i) => `<button class="opcja" data-o="${i}">${esc(z.o[i])}</button>`).join("");
        if (z.typ === "wiele") return `<p class="mala">Zaznacz wszystkie poprawne.</p>` + kolO.map((i) => `<button class="opcja" data-w="${i}" aria-pressed="false">☐ ${esc(z.o[i])}</button>`).join("");
        if (z.typ === "blad") return z.el.map((t, i) => `<button class="opcja kod" data-o="${i}">${esc(t)}</button>`).join("");
        if (z.typ === "kolej") return `<ol class="kolej"></ol>`;
        if (z.typ === "kat") return `<p class="mala">Przypisz każdy element do właściwej kolumny.</p><div class="pary">${z.el.map((t, i) => `<label class="para"><span>${esc(t)}</span><select data-p="${i}"><option value="">— wybierz kolumnę —</option>${z.kat.map((k, j) => `<option value="${j}">${esc(k)}</option>`).join("")}</select></label>`).join("")}</div>`;
        if (z.typ === "luka") return `<p class="luka">${esc(z.tx).replace(/\{(\d+)\}/g, (m, n) => `<select data-p="${n}"><option value="">…</option>${z.luki[+n].map((o, j) => `<option value="${j}">${esc(o)}</option>`).join("")}</select>`)}</p>`;
        if (z.typ === "para") return `<div class="pary">${z.l.map((t, i) => `<label class="para">${z.obr ? `<span class="para-ob" role="img" aria-label="obrazek ${i + 1}">${z.obr[i] || ""}</span>` : `<span>${esc(t)}</span>`}<select data-p="${i}"><option value="">— wybierz —</option>${kolR.map((j) => `<option value="${j}">${esc(z.r[j])}</option>`).join("")}</select></label>`).join("")}</div>`;
        return `<input class="wpis" placeholder="${esc(z.ph || "")}" autocomplete="off" spellcheck="false">`;
      }
      function rysujKolej() {
        const ol = $(".kolej", w); if (!ol) return;
        // przeciąganie myszą lub palcem; z klawiatury: strzałki ↑/↓ przesuwają zaznaczony element
        ol.innerHTML = stan.kol.map((ix, p) => `<li tabindex="0" data-p="${p}" aria-label="${esc(z.el[ix])}, miejsce ${p + 1}. Przeciągnij albo przesuń strzałkami."><span>${esc(z.el[ix])}</span><span class="uchwyt" aria-hidden="true">⠿</span></li>`).join("");
        $$("li", ol).forEach((li) => {
          li.onkeydown = (ev) => {
            if (sprawdzone) return;
            const p = +li.dataset.p, q = ev.key === "ArrowUp" ? p - 1 : ev.key === "ArrowDown" ? p + 1 : -1;
            if (q < 0 || q >= stan.kol.length) return;
            ev.preventDefault(); [stan.kol[p], stan.kol[q]] = [stan.kol[q], stan.kol[p]]; rysujKolej(); $(`li[data-p="${q}"]`, ol).focus();
          };
          li.onpointerdown = (ev) => {
            if (sprawdzone || ev.button > 0) return;
            ev.preventDefault(); li.classList.add("ciagnie");
            const ruch = (m) => {
              const za = $$("li", ol).filter((x) => x !== li).find((x) => { const r = x.getBoundingClientRect(); return m.clientY < r.top + r.height / 2; });
              if (za !== li.nextElementSibling) ol.insertBefore(li, za || null);
            };
            const koniec = () => {
              removeEventListener("pointermove", ruch); removeEventListener("pointerup", koniec); removeEventListener("pointercancel", koniec);
              const stary = stan.kol.slice(); stan.kol = $$("li", ol).map((x) => stary[+x.dataset.p]); rysujKolej();
            };
            addEventListener("pointermove", ruch); addEventListener("pointerup", koniec); addEventListener("pointercancel", koniec);
          };
        });
      }
      rysujKolej();
      $$("[data-o]", w).forEach((b) => (b.onclick = () => { if (sprawdzone) return; stan.wyb = +b.dataset.o; $$("[data-o]", w).forEach((x) => x.setAttribute("aria-pressed", x === b)); }));
      $$("[data-w]", w).forEach((b) => (b.onclick = () => {
        if (sprawdzone) return; const i = +b.dataset.w;
        stan.wiele.has(i) ? stan.wiele.delete(i) : stan.wiele.add(i);
        b.setAttribute("aria-pressed", stan.wiele.has(i)); b.textContent = (stan.wiele.has(i) ? "☑ " : "☐ ") + z.o[i];
      }));
      $$("[data-p]", w).forEach((s) => (s.onchange = () => { stan.para[s.dataset.p] = s.value; }));
      if (z.typ === "praktyka") praktykaZdarzenia(w, z, stan, () => sprawdzone, wynik, { e, nr });
      if (z.typ === "labhaslo") window.LABHASLO.zdarzenia(w, z, stan, () => sprawdzone);
      if (z.typ === "phish") window.PHISH.zdarzenia(w, z, stan, () => sprawdzone);
      if (z.typ === "kod") window.EDYTOR.zdarzenia(w, z, stan, () => sprawdzone, () => zapiszSzkic());
      if (z.typ === "sym") window.SYMSIECI.zdarzenia(w, z, stan, () => sprawdzone);
      const wp = $(".wpis", w); if (wp) { wp.focus(); wp.onkeydown = (ev) => { if (ev.key === "Enter") $("[data-spr]", w).click(); }; }
      if (stan.wyb != null) $$("[data-o]", w).forEach((x) => x.setAttribute("aria-pressed", +x.dataset.o === stan.wyb));
      $$("[data-w]", w).forEach((b) => { const i = +b.dataset.w; if (stan.wiele.has(i)) { b.setAttribute("aria-pressed", true); b.textContent = "☑ " + z.o[i]; } });
      $$("select[data-p]", w).forEach((s) => { if (stan.para[s.dataset.p] != null) s.value = stan.para[s.dataset.p]; });
      if (wp && sz.wpis) wp.value = sz.wpis;
      const zapiszSzkic = () => { if (nav && nav.zapiszSzkic && !sprawdzone) nav.zapiszSzkic({ ed: stan.ed, kolO, kolR, kol: stan.kol, wyb: stan.wyb, wiele: [...stan.wiele], para: stan.para, wpis: wp ? wp.value : "", odh: [...odh] }); };
      const odh = new Set(sz.odh || []), kroki = $$(".prakt-kroki li", w);   // odhaczanie kroków ćwiczenia; pierwszy niezrobiony jest wyróżniony
      const rysujKroki = () => { const teraz = kroki.findIndex((_, i) => !odh.has(i)); kroki.forEach((li, i) => { li.classList.toggle("zrob", odh.has(i)); li.classList.toggle("teraz", i === teraz); li.setAttribute("aria-checked", odh.has(i)); }); };
      kroki.forEach((li, i) => {
        const przelacz = () => { odh.has(i) ? odh.delete(i) : odh.add(i); rysujKroki(); zapiszSzkic(); };
        li.onclick = (ev) => { if (!ev.target.closest("a") && !String(getSelection())) przelacz(); };
        li.onkeydown = (ev) => { if (ev.key === " " || ev.key === "Enter") { ev.preventDefault(); przelacz(); } };
      });
      rysujKroki();
      zapiszSzkic();

      const bt = $("[data-teczka]", w); if (bt) bt.onclick = () => {   // po sprawdzeniu odpowiedzi – już bez kary
        if (!tk && !sprawdzone) { tk = true; bt.textContent = "📂 Teczka (kara naliczona)"; if (nav && nav.teczkuj) nav.teczkuj(); }
        teczka(e, z); };
      const zg = $("[data-zglos]", w);
      if (zg) zg.onclick = () => {   // bez okienek przeglądarki – nie mogą liczyć się jako wyjście z gry
        let box = $(".zglos", w); if (box) return box.remove();
        box = document.createElement("div"); box.className = "zglos";
        box.innerHTML = `<p><b>Co jest nie tak z tym zadaniem?</b></p><textarea rows="3" maxlength="300" style="width:100%" placeholder="np. nie przyjmuje mojego pliku, nie rozumiem polecenia…"></textarea><p><button class="drugi" data-zg-ok>Wyślij</button> <small data-zg-st aria-live="polite"></small></p>`;
        zg.closest(".zad-p").after(box); $("textarea", box).focus();
        $("[data-zg-ok]", box).onclick = async (ev) => {
          const t = $("textarea", box).value.trim(), st = $("[data-zg-st]", box); if (t.length < 5) return (st.textContent = "Napisz jednym zdaniem, co się dzieje.");
          ev.target.disabled = true; st.textContent = "Wysyłam…";
          try {
            const r = await api("zglos", { n: S.gracz.n, k: S.gracz.k, h: S.gracz.h, e: e ? e.id : "wyzwanie", et: e ? tytul(e) : "Wyzwanie tygodnia", z: zadId(zRaw), q: String(z.q || "").replace(/<[^>]+>/g, " ").slice(0, 200), t });
            st.textContent = r && r.ok ? "✔ Wysłane. Dziękujemy!" : r && r.e === "limit" ? "Wysłano już dużo zgłoszeń – powiedz nauczycielowi na lekcji." : "✘ Nie udało się – powiedz nauczycielowi.";
          } catch (er) { st.textContent = "✘ Brak połączenia."; ev.target.disabled = false; }
        };
      };
      const bp = $("[data-podp]", w);
      const pokazPodp = (n) => {
        $(".podp-box", w).insertAdjacentHTML("beforeend", `<div class="podp">${portret("p", S.motyw, 36)}<span><b>${esc(M().pomocnik)}:</b> ${esc(tok(z.h[n - 1]))}</span></div>`);
        if (n >= z.h.length || n >= kary.length - 1) { bp.disabled = true; bp.textContent = "💡 Brak kolejnych podpowiedzi"; }
        else bp.textContent = `💡 Kolejna podpowiedź (łącznie −${koszt(n + 1)}% pkt)`;
      };
      for (let n = 1; n <= uzyte; n++) pokazPodp(n);   // podpowiedzi wzięte przed pominięciem zadania
      bp.onclick = () => {
        if (sprawdzone || uzyte >= z.h.length) return;
        uzyte++; dzwiek("klik"); pokazPodp(uzyte);
        if (nav) nav.podp(uzyte);
      };
      $$("[data-idz]", w).forEach((b) => (b.onclick = () => { zapiszSzkic(); gotowe({ idz: +b.dataset.idz }); }));
      const ks = $("[data-konsola]", w); if (ks) ks.onclick = () => window.KONSOLA.otworz({ podpowiedz: tok(z.q) });
      const kc = $("[data-cmd]", w); if (kc) kc.onclick = () => { window.AGENCJA_CMD(2);
        dymek("🖥 Masz 2 minuty: <b>Win + R</b> → wpisz <b>cmd</b> → Enter. Wykonaj polecenie, wróć do gry i wpisz wynik."); };
      const pr = $("[data-przel]", w);   // kreator bez kary; kalkulator (wynik od razu) −25% za zadanie, na poziomie Elita niedostępny
      if (pr) pr.onclick = () => window.PRZELICZNIK.otworz({ kalkulator: kalkOk && !sprawdzone, kara: kalk ? "już użyty – kara naliczona" : "−25% pkt w tym zadaniu",
        kalk: () => { if (kalk) return; kalk = true; if (nav && nav.kalkuj) nav.kalkuj(); } });
      const pm = $("[data-pomin]", w); if (pm) pm.onclick = () => { zapiszSzkic(); gotowe({ pomin: true }); };
      if ($("[data-x]", w)) $("[data-x]", w).onclick = async () => {
        if (nav) { zapiszSzkic(); return gotowe(null); }
        if (await pytanie("Przerwać misję? Postęp w tej misji nie zostanie zapisany.", "Przerwij", "Graj dalej")) gotowe(null);
      };

      let czeka = false, tylkoFormat = false, dodatek = "", frakcja = null, projekt = null;
      $("[data-spr]", w).onclick = async () => {
        if (sprawdzone || czeka) return;
        let dobrze;
        if (z.typ === "wybor" || z.typ === "blad" || z.typ === "klik") { if (stan.wyb == null) return wynik(z.typ === "klik" ? "Najpierw kliknij miejsce na schemacie." : "Najpierw wybierz odpowiedź.", "uwaga"); dobrze = stan.wyb === z.a; }
        else if (z.typ === "wiele") { if (!stan.wiele.size) return wynik("Zaznacz co najmniej jedną odpowiedź.", "uwaga"); dobrze = stan.wiele.size === z.a.length && z.a.every((i) => stan.wiele.has(i)); }
        else if (z.typ === "kolej") dobrze = stan.kol.every((v, i) => v === i);
        else if (z.typ === "kat" || z.typ === "luka") { if (z.a.some((_, i) => stan.para[i] === "" || stan.para[i] == null)) return wynik("Uzupełnij wszystkie pola.", "uwaga"); dobrze = z.a.every((v, i) => +stan.para[i] === v); }
        else if (z.typ === "para") { if (z.l.some((_, i) => stan.para[i] === "" || stan.para[i] == null)) return wynik("Dopasuj wszystkie elementy.", "uwaga"); dobrze = z.l.every((_, i) => +stan.para[i] === i); }
        else if (z.typ === "sym") { const r = window.SYMSIECI.ocena(z, stan); if (r.blad) return wynik(r.blad, "uwaga"); dobrze = r.ok; window.SYMSIECI.pokaz(w, stan, z); }
        else if (z.typ === "projekt") {
          const wb = $(".proj-wyb", w).value, tx = $(".proj-txt", w).value.trim();
          if (wb === "") return wynik("Wybierz zadanie z listy.", "uwaga");
          if (tx.length < 15) return wynik("Opisz krótko, co zrobiłeś(-aś) (min. 15 znaków).", "uwaga");
          projekt = { q: z.q + " – wybrane: " + z.lista[+wb].t, odp: tx, m: pkt, kryt: z.kryt || "" }; frakcja = 0; dobrze = true;
          $(".proj-wyb", w).disabled = true; $(".proj-txt", w).disabled = true;
        }
        else if (z.typ === "phish") { const r = window.PHISH.ocena(z, stan); if (r.blad) return wynik(r.blad, "uwaga"); dobrze = r.ok; window.PHISH.pokaz(w, z, stan); }
        else if (z.typ === "kod") {
          const r = window.EDYTOR.ocena(z, stan); if (r.blad) return wynik(r.blad, "uwaga");
          if (r.f < 0.999 && !stan.potw) { stan.potw = true; return wynik(`Spełnione wymagania: <b>${Math.round(r.f * 100)}%</b>. Popraw kod (lista pod edytorem) albo kliknij <b>Sprawdź</b> jeszcze raz, żeby zatwierdzić ten wynik.`, "uwaga"); }
          frakcja = r.f; dobrze = r.f >= 0.999; window.EDYTOR.pokaz(w);
          S.kod = S.kod || {}; S.kod[e.id + ":" + nr] = window.EDYTOR.zapis(stan, z);
        }
        else if (z.typ === "labhaslo") { const r = window.LABHASLO.ocena(z, stan); if (r.blad) return wynik(r.blad, "uwaga"); dobrze = r.ok; window.LABHASLO.pokaz(w, stan); $$(".lh-in,[data-lhok]", w).forEach((x) => (x.disabled = true)); }
        else if (z.typ === "praktyka") {
          if (!stan.pl || !stan.pl.some(Boolean)) return wynik("Najpierw wgraj plik z wynikiem swojej pracy.", "uwaga");
          const pyty = praktykaPyt(z), pytOk = [], wsz = stan.pl.filter(Boolean).map((p) => p.info);
          if (pyty.length && stan.pl[0]) {
            const wp = $$(".prakt-in", w).map((x) => parseFloat(String(x.value).replace(",", ".").replace(/\s/g, "")));
            if (wp.some(isNaN) && !stan.puste) { stan.puste = true; return wynik("Odpowiedz na pytania o swoje pliki (albo kliknij Sprawdź jeszcze raz, żeby zatwierdzić bez nich).", "uwaga"); }
            pyty.forEach((p, k) => {
              let wz = NaN; try { wz = p.licz(stan.pl[0].info, stan.pl[0].src, wsz); } catch (e) { }
              const ok = !isNaN(wp[k]) && !isNaN(wz) && Math.abs(wp[k] - wz) <= Math.max(p.tol || 0, (p.tolW || 0) * Math.abs(wz)); pytOk.push(ok);
              if (!ok && !isNaN(wz)) dodatek += `<br><small>Pytanie ${k + 1}: poprawna odpowiedź dla Twojego pliku to <b>${String(Math.round(wz * 100) / 100).replace(".", ",")}</b>.</small>`;
            });
          }
          const f = praktykaOcena(z, stan, pytOk);
          if (f < 0.999 && !stan.potw) { stan.potw = true; return wynik(`Twój wynik to <b>${Math.round(f * 100)}%</b>. Możesz jeszcze poprawić pliki i wgrać je ponownie. Jeśli chcesz zatwierdzić ten wynik, kliknij <b>Sprawdź</b> jeszcze raz.`, "uwaga"); }
          frakcja = f; dobrze = f >= 0.999;
          kopiaDlaNauczyciela(stan, z, { e, nr });
          if (wolnoWyslac({ e, nr }) && praktykaCzesci(z).some((c) => doKontroli(c.spec))) dodatek += "<br><small>Kopia Twojej pracy trafia do nauczyciela.</small>";
          $$(".prakt input", w).forEach((x) => (x.disabled = true));
        }
        else if (z.real) {   // odpowiedź z prawdziwych danych komputera (konsola.js); bez aplikacji – tylko format odpowiedzi
          const v = wp.value.trim(); if (!v) return wynik("Wpisz odpowiedź.", "uwaga");
          czeka = true; wynik("⏳ Sprawdzam z danymi Twojego komputera…", "uwaga");
          const r = await window.KONSOLA.sprawdz(z.real, v); czeka = false;
          if (r === null) { tylkoFormat = true; dobrze = (!z.wzor || new RegExp(z.wzor, "i").test(v)) && window.KONSOLA.wiarygodne(z.real, v, S.dane || {}); } else dobrze = r;
          if (dobrze && typeof z.real === "string") { S.dane = S.dane || {}; S.dane[z.real] = v; }
        }
        else { const v = norm(wp.value); if (!v) return wynik("Wpisz odpowiedź.", "uwaga"); dobrze = z.zakres ? (/^\d+([.,]\d+)?$/.test(v) && +v.replace(",", ".") >= z.zakres[0] && +v.replace(",", ".") <= z.zakres[1]) : z.ok.some((x) => norm(x) === v); }
        sprawdzone = true;
        const zdobyte = (frakcja != null ? frakcja : dobrze ? 1 : 0) * pkt * kary[Math.min(uzyte, kary.length - 1)] * (kalk ? 0.75 : 1) * (tk ? 0.75 : 1);
        if (nav) { nav.wynik(projekt ? [1, uzyte, 0, projekt] : [dobrze ? 1 : 0, uzyte, zdobyte]); if (pm) pm.remove(); }
        dzwiek(dobrze ? "ok" : "zle");
        // pokaż poprawne
        if (z.typ === "wybor" || z.typ === "blad" || z.typ === "klik") $$("[data-o]", w).forEach((b) => { const i = +b.dataset.o; if (i === z.a) b.classList.add("dobra"); else if (i === stan.wyb) b.classList.add("zla"); });
        if (z.typ === "wiele") $$("[data-w]", w).forEach((b) => { const i = +b.dataset.w; if (z.a.includes(i)) b.classList.add("dobra"); else if (stan.wiele.has(i)) b.classList.add("zla"); });
        if (z.typ === "kat" || z.typ === "luka") $$("[data-p]", w).forEach((s) => { s.disabled = true; s.classList.add(+s.value === z.a[+s.dataset.p] ? "dobra" : "zla"); });
        if (z.typ === "para") $$("[data-p]", w).forEach((s) => { s.disabled = true; s.classList.add(+s.value === +s.dataset.p ? "dobra" : "zla"); });
        if (wp) wp.disabled = true;
        bp.disabled = true;
        wynik(`${dobrze ? `✔ Dobrze! +${Math.round(zdobyte * 10) / 10} pkt${uzyte ? ` (podpowiedzi: ${uzyte})` : ""}${kalk ? " (kalkulator −25%)" : ""}${tk ? " (teczka −25%)" : ""}` : frakcja != null && frakcja > 0 ? `◐ Zaliczone częściowo: ${Math.round(frakcja * 100)}% → +${Math.round(zdobyte * 10) / 10} pkt` : "✘ Niestety, to nie to."}<br><small>${esc(tok(z.why))}</small>${dodatek}${tylkoFormat ? `<br><small>ℹ Sprawdzono, czy odpowiedź ma sens. Każdy komputer ma inne dane – nauczyciel widzi, gdy dwie osoby wpiszą to samo.</small>` : ""}`, dobrze ? "dobrze" : "zle");
        if (projekt) wynik("📨 Zapisane. To zadanie oceni nauczyciel – punkty i ocena pojawią się po sprawdzeniu.", "ok");
        const b = $("[data-spr]", w); b.textContent = (nav ? !nav.ostatnie : nr + 1 < ile) ? "Dalej ▸" : "Zakończ ▸";
        b.onclick = () => gotowe({ pkt: zdobyte, podp: uzyte });
        b.focus();
        if (dobrze) w.querySelector(".zadanie").classList.add("blysk");
      };
      function wynik(html, kl) { const e2 = $(".wynik", w); e2.className = "wynik " + kl; e2.innerHTML = html; }
    });
  }

  /* ---------- Kartkówka / sprawdzian ---------- */
  async function grajTest(e) {
    const poprz = S.testy[e.id];
    if (poprz) {
      const t = await pytanie(`<b>${esc(tytul(e))}</b><br>Twój wynik: ${poprz.s}/${poprz.m} (${poprz.proc}%), proponowana ocena: <b>${ocenaTestu(poprz.s, poprz.m)}</b>. Test można napisać tylko raz.`, "Obejrzyj scenę końcową", "Wróć");
      if (t) await scena(e.koniec[S.motyw]);
      return mapa();
    }
    await scena(e.wstep[S.motyw]);
    let id = e.test;
    if (Array.isArray(e.test)) {
      id = await new Promise((ok) => {
        const o = okno(`<h2>Którą grupę piszesz?</h2><p>Nauczyciel powie Ci, czy masz grupę A, czy B.</p><p class="poziomy">${e.test.map((t, i) => `<button class="glowny" data-t="${t}">Grupa ${"AB"[i]}</button>`).join(" ")}</p><p><button class="link" data-x>Wróć</button></p>`);
        $$("[data-t]", o).forEach((b) => (b.onclick = () => { o.remove(); ok(b.dataset.t); }));
        $("[data-x]", o).onclick = () => { o.remove(); ok(null); };
      });
      if (!id) return mapa();
    }
    otwartyTest = e.id;
    const wyn = await new Promise((ok) => {
      const url = `${F.testy}#${id}`;
      const o = okno(`<div class="ramka-g"><button class="drugi" data-x>✕ Zamknij</button><b>${esc(tytul(e))}</b><span class="mala">Hasło poda nauczyciel</span></div><iframe src="${url}" title="${esc(tytul(e))}"></iframe>`, "nak-ramka");
      const ifr = $("iframe", o);
      const sl = (m) => {
        if (m.source !== ifr.contentWindow || !m.data || m.data.agencja !== "wynik") return;
        if (S.testy[e.id]) return;
        S.testy[e.id] = { test: m.data.id || id, s: +m.data.s || 0, m: +m.data.m || 1, data: new Date().toISOString() };
        S.testy[e.id].proc = Math.round(S.testy[e.id].s / S.testy[e.id].m * 100);
        zapisz();
        const zam = $("[data-x]", o); zam.textContent = "Dalej ▸"; zam.className = "glowny";
      };
      addEventListener("message", sl);
      $("[data-x]", o).onclick = () => { removeEventListener("message", sl); o.remove(); otwartyTest = ""; ok(S.testy[e.id] || null); };
    });
    if (!wyn) return mapa();
    await scena(e.koniec[S.motyw]);
    const przed = stopien(), xpPrzed = S.xp; S.xp = liczXP(); const xp = S.xp - xpPrzed;
    const nowe = [];
    [].concat(e.karta || []).forEach((k) => { if (!S.karty.includes(k)) { S.karty.push(k); nowe.push(k); } });
    zapisz();
    if (e.boss) konfetti();
    await podsumowanie({ e, test: true, suma: wyn.s, max: wyn.m, proc: wyn.proc, pierwszy: true, xp, nowe, przed });
    mapa();
  }

  /* ---------- Podsumowanie i nagrody ---------- */
  function kartaHTML(id, odkryta = true, nowa = false) {
    const k = F.karty[id];
    if (!odkryta) return `<div class="kartaD zakryta"><span>?</span><small>${k.tajna ? "Tajna karta" : "Nieodkryta"}</small></div>`;
    return `<div class="kartaD ${nowa ? "nowa" : ""}"><small>${esc(M().dowod)} #${id.slice(1)}</small><b>${esc(k.t[S.motyw] || k.t.det)}</b><p>${esc(tok(k.f))}</p></div>`;
  }
  function odblokowane(st0, st1) {
    const r = [];
    Object.values(F.awatar.sloty).forEach((lista) => lista.forEach((p) => { if (p.wym && p.wym.stopien != null && p.wym.stopien > st0 && p.wym.stopien <= st1) r.push(p.n); }));
    return r;
  }
  function podsumowanie(d) {
    return new Promise((ok) => {
      const po = stopien(), awans = po > d.przed;
      const oc = d.test || d.e.cwiczenia ? ocenaTestu(d.suma, d.max) : !d.e.bezPoziomu ? ocena(d.poziom, d.proc) : null;
      const zost = !d.test && S.misje[d.e.id] ? S.misje[d.e.id].ocena : oc;
      const o = okno(`<h2>${d.test ? "Wynik" : d.e.id === "wyzwanie" ? "Wyzwanie zakończone" : "Misja zakończona"}: ${esc(tytul(d.e))}</h2>
        <div class="podsum">
          <div class="duza-liczba">${d.proc}%</div>
          <div>${d.test ? `${d.suma} / ${d.max} pkt` : `${d.suma} / ${d.max} pkt${d.e.bezPoziomu ? "" : ` · poziom ${esc(F.poziomy[d.poziom].n)}`}${d.podp ? ` · podpowiedzi: ${d.podp}` : ""}`}
          ${d.doOceny ? `<br>⏳ <b>Czeka na ocenę nauczyciela</b> <small>(${d.doOceny} zadanie do sprawdzenia – punkty dojdą po ocenie)</small>` : oc == null ? "" : d.test || d.rodzaj === "pierwszy" ? `<br>Proponowana ocena: <b class="ocena">${oc}</b> <small>(ostatecznie decyduje nauczyciel)</small>`
            : d.rodzaj === "poprawa" ? `<br>Poprawa: ${oc} (wcześniej ${d.stara}). Zostaje wyższa: <b class="ocena">${zost}</b>`
            : `<br><small>Trening – ocena się nie zmienia (zostaje ${zost}). Poprawa jest możliwa tylko na wyższym poziomie.</small>`}
          <br><b>+${d.xp} XP</b></div>
        </div>
        ${awans ? `<div class="awans">⭐ Awans! Nowy stopień: <b>${esc(nazwaStopnia(po))}</b>${odblokowane(d.przed, po).length ? `<br><small>Odblokowano: ${esc(odblokowane(d.przed, po).join(", "))}</small>` : ""}</div>` : ""}
        ${d.nowe.length ? `<h3>Nowe w kolekcji „${esc(M().kolekcja)}”</h3><div class="karty">${d.nowe.map((k) => kartaHTML(k, true, true)).join("")}</div>` : ""}
        <p><button class="glowny" data-x>Wróć do sprawy ▸</button></p>`, "nak-szeroka");
      if (awans) { konfetti(); dzwiek("awans"); } else if (d.nowe.length) dzwiek("karta");
      $("[data-x]", o).onclick = () => { o.remove(); ok(); };
    });
  }

  /* ---------- Profil: awatar, kolekcja, wyniki ---------- */
  function wymOk(p) {
    if (!p.wym) return true;
    if (p.wym.stopien != null) return stopien() >= p.wym.stopien;
    if (p.wym.karta) return S.karty.includes(p.wym.karta);
    if (p.wym.cel != null) return (S.celEtap || 0) >= p.wym.cel;
    return true;
  }
  function wymTxt(p) {
    if (p.wym.stopien != null) return "Stopień: " + nazwaStopnia(p.wym.stopien);
    if (p.wym.karta) return "Karta: " + (F.karty[p.wym.karta].t[S.motyw] || "");
    if (p.wym.cel != null) return "Cel klasy: " + F.cel.progi[p.wym.cel - 1] + "%";
    return "";
  }
  function agent() {
    const w = szkielet("agent");
    const A = F.awatar, st = stopien(), nast = F.progi[st + 1];
    const SL = { glowa: "Nakrycie głowy", stroj: "Strój", dodatek: "Dodatek", tlo: "Tło" };
    w.innerHTML = `
      <section class="karta profil">
        <div class="duzy-awatar">${awatar(S.awatar, 160)}</div>
        <div><h2>${esc(S.gracz ? S.gracz.n : "Gość")}</h2>
          <p><span class="stopien">${esc(nazwaStopnia(st))}</span> · ${S.xp} XP${nast ? ` · do awansu: ${nast - S.xp} XP` : " · najwyższy stopień!"}</p>
          <p class="mala">${S.nauczyciel ? `👩‍🏫 Tryb nauczyciela · klasa ${esc(S.gracz.k)}${S.gracz.g ? ", grupa " + esc(S.gracz.g) : ""}${S.nauczyciel.wszystko ? " · wszystkie etapy odblokowane" : ""}. Postęp tylko na tym urządzeniu.` : S.lokalny ? "Postęp zapisany tylko na tym urządzeniu." : S.gracz && S.gracz.k ? `Klasa ${esc(S.gracz.k)}${S.gracz.g ? ", grupa " + esc(S.gracz.g) : ""} · postęp zapisany w chmurze.` : ""}</p>
          <p>${S.nauczyciel ? `<button class="drugi" data-zmienk>Zmień klasę</button> <a href="https://bobby6robert.github.io/agencja-informatyka/panel/" target="_blank" rel="noopener">Panel ↗</a> · <a href="https://bobby6robert.github.io/agencja-informatyka/prowadzenie/" target="_blank" rel="noopener">Prowadzenie lekcji ↗</a>`
            : S.lokalny ? `<button class="drugi" data-polacz>☁ Połącz z kontem klasy</button>` : ""} <button class="link" data-wyloguj>Wyloguj</button></p>
        </div>
      </section>
      <section class="karta"><h2>Wygląd</h2>
        <div class="slot"><b>Skóra</b><div class="kolory">${A.skora.map((c, i) => `<button class="kolor" style="background:${c}" data-s="skora" data-v="${i}" aria-pressed="${(S.awatar.skora || 0) === i}" aria-label="Kolor skóry ${i + 1}"></button>`).join("")}</div></div>
        <div class="slot"><b>Włosy</b><div class="kolory">${A.wlosy.map((c, i) => `<button class="kolor" style="background:${c}" data-s="wlosy" data-v="${i}" aria-pressed="${(S.awatar.wlosy || 0) === i}" aria-label="Kolor włosów ${i + 1}"></button>`).join("")}</div></div>
        ${Object.entries(A.sloty).map(([s, lista]) => `<div class="slot"><b>${SL[s]}</b><div class="przedmioty">${lista.map((p) => {
          const ok = wymOk(p);
          return `<button class="przedmiot" data-s="${s}" data-v="${p.id}" ${ok ? "" : "disabled"} aria-pressed="${S.awatar[s] === p.id}" title="${ok ? "" : esc(wymTxt(p))}">${ok ? "" : "🔒 "}${esc(p.n)}${ok ? "" : `<small>${esc(wymTxt(p))}</small>`}</button>`;
        }).join("")}</div></div>`).join("")}
      </section>
      <section class="karta"><h2>${esc(M().kolekcja)} (${S.karty.length}/${Object.keys(F.karty).length})</h2>
        <div class="karty">${Object.keys(F.karty).map((k) => kartaHTML(k, S.karty.includes(k))).join("")}</div>
        <p class="mala">Tajną kartę rozdziału zdobędziesz, rozwiązując wszystkie jego zagadki dodatkowe.</p>
      </section>
      <section class="karta"><h2>Moje wyniki</h2><table class="tabela"><tr><th>Etap</th><th>Poziom</th><th>Wynik</th><th>Proponowana ocena</th></tr>
        ${F.etapy.map((e, i) => { const m = e.typ === "test" ? S.testy[e.id] : S.misje[e.id];
          const nag = F.rozdzialy.length > 1 && (i === 0 || rozdzialEtapu(F.etapy[i - 1]) !== rozdzialEtapu(e)) ? `<tr><th colspan="4">${esc(R(rozdzialEtapu(e)).nazwa)}</th></tr>` : "";
          if (!m && rozdzialEtapu(e) > rozdzialAkt().nr) return "";
          return nag + `<tr><td>${esc(tytul(e))}</td><td>${m && m.poziom && !e.bezPoziomu ? esc(F.poziomy[m.poziom].n) : e.typ === "test" ? (e.boss ? "Sprawdzian" : "Kartkówka") : "–"}</td><td>${m ? (e.typ === "test" ? `${m.s}/${m.m} (${m.proc}%)` : `${m.proc}%`) : "–"}</td><td>${m && (m.ocena || (e.cwiczenia && !m.doOceny)) ? `<b>${m.ocena || ocenaTestu(m.proc, 100)}</b>${m.proby && m.proby.length > 1 ? " <small>(po poprawie)</small>" : ""}` : m && e.typ === "test" ? `<b>${ocenaTestu(m.s, m.m)}</b>${m.proby && m.proby.length > 1 ? " <small>(po poprawie)</small>" : ""}` : "–"}</td></tr>`; }).join("")}
      </table></section>
      <section class="karta"><h2>🎓 Dyplomy</h2>${F.rozdzialy.filter((r) => r.nr <= rozdzialAkt().nr).map((r) => {
        const et = etapyRozdzialu(r.nr), ile = et.filter(etapGotowy).length;
        return ile === et.length
          ? `<p><b>${esc(r.nazwa)}</b> – ukończony! <button class="glowny" data-dyplom="${r.nr}">Pobierz dyplom (PNG)</button></p>`
          : `<p class="mala"><b>${esc(r.nazwa)}</b> – dyplom po ukończeniu wszystkich etapów (${ile}/${et.length}).</p>`;
      }).join("")}</section>`;
    $$("[data-s]", w).forEach((b) => (b.onclick = () => {
      const s = b.dataset.s; S.awatar[s] = s === "skora" || s === "wlosy" ? +b.dataset.v : b.dataset.v; zapisz(); dzwiek("klik"); agent();
    }));
    $$("[data-dyplom]", w).forEach((b) => (b.onclick = () => dyplom(+b.dataset.dyplom)));
    const pl = $("[data-polacz]", w); if (pl) pl.onclick = () => { S.lokalny = false; S.gracz = null; zapisz(); start(); };
    const zk = $("[data-zmienk]", w); if (zk) zk.onclick = () => { S.gracz = null; S.lokalny = false; zapisz(); start(); setTimeout(() => { const b = $("[data-naucz]"); if (b) b.click(); }, 0); };
    $("[data-wyloguj]", w).onclick = async () => {
      if (!(await pytanie(S.lokalny ? "Wylogować? Postęp gry bez konta zostanie usunięty z tego urządzenia." : "Wylogować z tego urządzenia? Postęp zostaje w chmurze.", "Wyloguj", "Anuluj"))) return;
      await chmuraTeraz().catch(() => {});
      const m = S.motyw; S = NOWY(); S.motyw = m; zapisz(); start();
    };
  }

  /* ---------- Wyzwanie tygodnia ---------- */
  function wyzwanieDzis() { const t = tydzien(); return { t, z: F.wyzwania[t.n % F.wyzwania.length] }; }
  function wyzwanieHTML() {
    if (!F.wyzwania || !F.wyzwania.length) return "";
    const { t } = wyzwanieDzis(), w = (S.wyzwania || {})[t.id];
    return `<section class="karta wyzwanie"><div><b>🏅 Wyzwanie tygodnia</b><br><small>${w ? `Wykonane: ${Math.round(w.pkt)} / 30 pkt. Nowe wyzwanie w poniedziałek.` : "Jedno podejście, do 30 XP. Osobny ranking tygodnia."}</small></div>
      ${w ? "" : `<button class="glowny" data-wyzwanie>Podejmij ▸</button>`}</section>`;
  }
  async function grajWyzwanie() {
    const { t, z } = wyzwanieDzis();
    if ((S.wyzwania || {})[t.id]) return;
    if (!(await pytanie("🏅 Wyzwanie tygodnia: masz <b>jedno podejście</b>. Podpowiedzi obniżają punkty. Zaczynamy?", "Zaczynam", "Później"))) return;
    const przed = stopien(), xpPrzed = liczXP();
    S.wyzwania = S.wyzwania || {};
    S.wyzwania[t.id] = { pkt: 0, t: Date.now() };   // zapis przed startem: odświeżenie strony nie da drugiej szansy
    zapisz();
    const r = await zadanie(null, z, 0, 1, 30, 0, "🏅 Wyzwanie tygodnia");
    S.wyzwania[t.id] = { pkt: r ? Math.round(r.pkt) : 0, t: Date.now() };
    S.xp = liczXP(); zapisz();
    await podsumowanie({ e: { id: "wyzwanie", tytul: { det: "Wyzwanie tygodnia" }, bezPoziomu: true }, suma: S.wyzwania[t.id].pkt, max: 30,
      proc: Math.round(S.wyzwania[t.id].pkt / 30 * 100), pierwszy: true, rodzaj: "pierwszy", xp: S.xp - xpPrzed, nowe: [], przed });
    mapa();
  }

  /* ---------- Dyplom (PNG) ---------- */
  async function dyplom(nr) {
    const W = 1600, H = 1130, c = document.createElement("canvas"); c.width = W; c.height = H;
    const x = c.getContext("2d"), st = getComputedStyle(document.body);
    const akc = st.getPropertyValue("--akc").trim() || "#fca311", tlo = st.getPropertyValue("--panel").trim() || "#16213e";
    x.fillStyle = tlo; x.fillRect(0, 0, W, H);
    x.strokeStyle = akc; x.lineWidth = 14; x.strokeRect(30, 30, W - 60, H - 60); x.lineWidth = 3; x.strokeRect(58, 58, W - 116, H - 116);
    const img = await new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null);
      i.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(awatar(S.awatar, 320).replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ')); });
    if (img) x.drawImage(img, 110, 250, 320, 320);
    const sr = W / 2 + 120;
    x.textAlign = "center";
    x.font = "bold 92px Georgia, serif"; x.fillStyle = akc; x.fillText("DYPLOM", sr, 190);
    x.fillStyle = "#e8edf5"; x.font = "34px Segoe UI, sans-serif"; x.fillText(M().agencja + " · " + M().sprawa, sr, 250);
    x.font = "30px Segoe UI, sans-serif"; x.fillText("przyznaje", sr, 320);
    x.font = "bold 72px Segoe UI, sans-serif"; x.fillStyle = "#fff"; x.fillText((S.gracz && S.gracz.n) || "Agent", sr, 405);
    x.font = "34px Segoe UI, sans-serif"; x.fillStyle = "#e8edf5";
    x.fillText(`klasa ${(S.gracz && S.gracz.k) || "–"} · stopień: ${nazwaStopnia(stopien())} · ${S.xp} XP`, sr, 465);
    x.fillText(`za ukończenie: ${R(nr).nazwa}`, sr, 520);
    x.textAlign = "left"; x.font = "28px Segoe UI, sans-serif"; let y = 640;
    etapyRozdzialu(nr).forEach((e) => {
      const m = e.typ === "test" ? S.testy[e.id] : S.misje[e.id]; if (!m) return;
      const oc = e.typ === "test" ? ocenaTestu(m.s, m.m) : m.ocena;
      x.fillStyle = "#e8edf5"; x.fillText(tytul(e), 520, y);
      x.fillStyle = akc; x.fillText(`${m.proc}%${oc ? " · ocena " + oc : ""}${m.poziom && !e.bezPoziomu ? " · " + F.poziomy[m.poziom].n : ""}`, 1080, y); y += 46;
    });
    x.fillStyle = "#e8edf5"; x.fillText(`${M().kolekcja}: ${S.karty.length}/${Object.keys(F.karty).length}`, 520, y + 10);
    x.textAlign = "center"; x.font = "26px Segoe UI, sans-serif";
    x.fillText(new Date().toLocaleDateString("pl-PL"), 270, 1010);
    x.beginPath(); x.moveTo(1120, 990); x.lineTo(1460, 990); x.strokeStyle = "#e8edf5"; x.lineWidth = 2; x.stroke();
    x.fillText(M().szef, 1290, 1030);
    const a = document.createElement("a"); a.download = "dyplom-" + ((S.gracz && S.gracz.n) || "agent").replace(/[^a-z0-9ąćęłńóśźż]+/gi, "-") + ".png";
    a.href = c.toDataURL("image/png"); document.body.appendChild(a); a.click(); a.remove();
  }

  /* ---------- Ranking ---------- */
  async function ranking(zakladka = "klasa") {
    const w = szkielet("ranking");
    w.innerHTML = `<section class="karta"><div class="zakladki">
      <button data-z="klasa" aria-pressed="${zakladka === "klasa"}">Moja klasa</button>
      <button data-z="klasy" aria-pressed="${zakladka === "klasy"}">Rywalizacja klas</button>
      <button data-z="wyzwanie" aria-pressed="${zakladka === "wyzwanie"}">Wyzwanie tygodnia</button></div><div id="rk"><p>Wczytuję…</p></div></section>`;
    $$("[data-z]", w).forEach((b) => (b.onclick = () => ranking(b.dataset.z)));
    const box = $("#rk", w);
    if ((S.lokalny && !S.nauczyciel) || !S.gracz || !S.gracz.k) { box.innerHTML = `<p>Ranking działa po zalogowaniu kodem klasy (zapis w chmurze).</p>`; return; }
    try {
      if (zakladka === "klasa") {
        const r = await api("ranking", { k: S.gracz.k });
        if (!r.ok) throw 0;
        box.innerHTML = `<table class="tabela"><tr><th>#</th><th>Agent</th><th>Stopień</th><th>XP</th></tr>${r.gracze.map((g, i) =>
          `<tr class="${g.n === S.gracz.n ? "ja" : ""}"><td>${i < 3 ? ["🥇", "🥈", "🥉"][i] : i + 1}</td><td>${esc(g.n)}</td><td>${esc(nazwaStopnia(stopien(g.xp)))}</td><td>${g.xp}</td></tr>`).join("")}</table>`;
      } else if (zakladka === "wyzwanie") {
        const t = tydzien(), r = await api("wyzwanie", { k: S.gracz.k, t: t.id });
        if (!r.ok) throw 0;
        box.innerHTML = `<p class="mala">Tydzień ${esc(t.id)}. Liczą się punkty, przy remisie – kto pierwszy.</p>${r.lista.length ? `<table class="tabela"><tr><th>#</th><th>Agent</th><th>Punkty</th></tr>${r.lista.map((g, i) =>
          `<tr class="${g.n === S.gracz.n ? "ja" : ""}"><td>${i < 3 ? ["🥇", "🥈", "🥉"][i] : i + 1}</td><td>${esc(g.n)}</td><td>${g.pkt}</td></tr>`).join("")}</table>` : "<p>Nikt jeszcze nie podjął wyzwania w tym tygodniu. Bądź pierwszy!</p>"}`;
      } else {
        const r = await api("klasy", {});
        if (!r.ok) throw 0;
        const k = r.klasy.filter((x) => x.graczy > 0).sort((a, b) => b.srednia - a.srednia);
        box.innerHTML = `<p class="mala">Liczy się średnia XP na agenta, więc mała klasa ma równe szanse.</p><table class="tabela"><tr><th>#</th><th>Klasa</th><th>Agentów</th><th>Średnio XP</th><th>Razem XP</th></tr>${k.map((x, i) =>
          `<tr class="${x.k === S.gracz.k ? "ja" : ""}"><td>${i + 1}</td><td>${esc(x.k)}</td><td>${x.graczy}</td><td>${x.srednia}</td><td>${x.suma}</td></tr>`).join("")}</table>`;
      }
    } catch (e) { box.innerHTML = `<p>Nie udało się pobrać rankingu. Sprawdź połączenie z Internetem.</p>`; }
  }

  /* ---------- Pracownia: tryb pełnego ekranu z aplikacji i wyjścia z okna ---------- */
  // Aplikacja .exe otwiera grę z ?tryb=pracownia (Edge w trybie kiosku, klawisze zablokowane).
  // W czasie lekcji gracza każde wyjście z okna gry (dłuższe niż ~2 s) trafia do S.alarmy,
  // a S.srod mówi, czy uczeń gra w aplikacji czy w zwykłej przeglądarce – nauczyciel widzi to w Prowadzeniu lekcji.
  const PRACOWNIA = new URLSearchParams(location.search).get("tryb") === "pracownia";
  if (PRACOWNIA) document.body.classList.add("pracownia");
  let lekcjaGracza = { t: 0, jest: false }, wyjscie = null, pozaTyk = 0, otwartyTest = "";
  const uczen = () => S.gracz && !S.lokalny && !S.nauczyciel;
  function naLekcji() {   // czy klasa/grupa gracza ma teraz lekcję wg planu (sprawdzane najwyżej co 5 min)
    if (!uczen()) return Promise.resolve(false);
    if (Date.now() - lekcjaGracza.t < 300000) return Promise.resolve(lekcjaGracza.jest);
    return api("teraz", {}).then((r) => {
      lekcjaGracza = { t: Date.now(), jest: !!(r && r.k === S.gracz.k && (!r.g || !S.gracz.g || r.g === S.gracz.g)) };
      return lekcjaGracza.jest;
    }).catch(() => PRACOWNIA);
  }
  function srodowisko() {
    naLekcji().then((tak) => { if (tak && uczen()) { S.srod = { t: Date.now(), p: PRACOWNIA ? 1 : 0 }; zapisz(); } });
  }
  // Obecność dla Prowadzenia (wysyłana z zapytaniem naLekcji): gra / poza (inny program) / cmd (Wiersz polecenia w zadaniu).
  const OB = { st: "gra", od: Date.now() };
  let cmdDo = 0;   // do kiedy wyjście z gry to praca w Wierszu polecenia (przycisk w zadaniu z konsolą)
  window.AGENCJA_CMD = (min = 2) => { cmdDo = Date.now() + min * 60000; };
  window.AGENCJA_CMD_TERAZ = () => Date.now() < cmdDo;
  function stanOkna(st) { if (OB.st === st) return; OB.st = st; OB.od = Date.now(); if (uczen() && typeof burzaTyk === "function") burzaTyk(); }
  function dymek(html) {   // krótki komunikat na górze ekranu
    const d = document.createElement("div"); d.className = "dymek-info"; d.innerHTML = html; document.body.appendChild(d);
    setTimeout(() => d.remove(), 6000);
  }
  function poza(t) {
    const w = wyjscie = { t, id: (S.trwa && S.trwa.id) || otwartyTest, cmd: Date.now() < cmdDo };
    stanOkna(w.cmd ? "cmd" : "poza");
    const veyon = window.KONSOLA ? window.KONSOLA.veyon() : Promise.resolve(false);   // demonstracja Veyon (w aplikacji) to nie ucieczka z gry
    Promise.all([naLekcji(), veyon]).then(([tak, v]) => {
      const dom = !tak;   // poza lekcją (praca w domu) zapisujemy wyjścia tylko w trakcie misji
      if (!uczen() || v || (dom && !S.trwa)) return;
      const a = { t: w.t, id: w.id };
      if (dom) a.d = 1;
      if (w.cmd) a.c = 1;   // praca w Wierszu polecenia – w Prowadzeniu 🖥, nie ⚠
      if (w.k) a.s = Math.round((w.k - w.t) / 1000);
      S.alarmy = (S.alarmy || []).concat([a]).slice(-40); w.a = a; zapisz();
    });
  }
  // Praca w domu (misja z T.dom): wklejanie, kopiowanie, wycinanie, menu prawego przycisku i upuszczanie tekstu są zablokowane;
  // próba wklejenia trafia do zapisu dla nauczyciela. Na lekcji wklejenie w polu odpowiedzi tylko się zapisuje.
  const domMisja = () => !!(uczen() && S.trwa && S.niedok && S.niedok[S.trwa.id] && S.niedok[S.trwa.id].dom);
  ["paste", "copy", "cut", "contextmenu", "drop"].forEach((typ) => document.addEventListener(typ, (ev) => {
    if (!uczen() || !S.trwa) return;
    const dom = domMisja();
    if (typ === "paste" && ev.target.closest && ev.target.closest(".wpis")) {
      S.alarmy = (S.alarmy || []).concat([{ t: Date.now(), id: S.trwa.id, w: 1, d: dom ? 1 : 0 }]).slice(-40); zapisz();
    }
    if (dom) { ev.preventDefault(); if (typ !== "contextmenu") dymek("🚫 W misji w domu nie można wklejać ani kopiować – wpisz odpowiedź sam(a)."); }
  }, true));
  function powrot() {
    const w = wyjscie; wyjscie = null; w.k = Date.now();
    stanOkna("gra");
    if (w.a) { w.a.s = Math.round((w.k - w.t) / 1000); zapisz(); }
    if (w.a && !w.cmd && !otwartyTest) dymek("⚠ Wyjście z gry zapisane – nauczyciel to widzi.");   // w testach własne ostrzeżenia (testy.js)
  }
  setInterval(() => {   // hasFocus() jest też prawdą, gdy uczeń klika w lekcję lub test w ramce
    if (!uczen()) return;
    const out = document.hidden || !document.hasFocus();
    if (!out) { pozaTyk = 0; if (wyjscie) powrot(); return; }
    if (++pozaTyk === 5 && !wyjscie) poza(Date.now() - 4000);   // krótsze niż ~3 s (np. przypadkowy klawisz) się nie liczy
  }, 1000);
  setInterval(() => { if (!document.hidden) srodowisko(); }, 600000);

  /* ---------- Burza mózgów (ćwiczenie zespołowe uruchamiane przez nauczyciela w Prowadzeniu lekcji) ---------- */
  // Gra pyta co 10 s (poza lekcją co minutę), czy w klasie/grupie gracza trwa burza mózgów. Jeśli tak, uczeń dołącza
  // (imię + PIN) i dostaje okno drużyny; lider widzi pomysły całej drużyny, powtórzenia łączą się same (burza.js).
  const BZ = { tok: "", id: 0, r: null, wid: "", zazn: null, t: null, wysylam: false, usOtw: false };
  const DR = (d) => (window.BURZA && window.BURZA.DRUZYNY[d]) || { n: "?", k: "#888" };
  function burzaPytaj(op, d) { return api("burza", Object.assign({ op, k: S.gracz.k, g: S.gracz.g || "", tok: BZ.tok }, d)); }
  async function burzaTyk() {
    clearTimeout(BZ.t);
    let za = 60000;
    try {
      if (uczen() && window.BURZA) {   // także gdy okno jest ukryte – nauczyciel ma widzieć, że uczeń wyszedł z gry
        const lek = await naLekcji();
        za = lek ? 10000 : 60000;
        let r = await api("naLekcji", Object.assign({ k: S.gracz.k, g: S.gracz.g || "", n: S.gracz.n, tok: BZ.tok, etok: window.ESCAPE ? window.ESCAPE.etok(S.gracz.n) : "" }, lek ? { st: OB.st, od: OB.od } : {}));   // burza mózgów + test + obecność
        if (r && r.ok) testSprawdz(r.test);
        if (r && r.ok && window.ESCAPE) window.ESCAPE.tyk(r.esc, { api, gracz: S.gracz, skala: F.skalaTestow });   // escape room drużynowy (escape.js)
        if (r && r.ok && r.jest && r.id !== BZ.id) { BZ.id = r.id; BZ.tok = ""; }
        if (r && r.ok && r.jest && !r.ja) r = await burzaPytaj("dolacz", { n: S.gracz.n, h: S.gracz.h });
        if (r && r.ok) {
          if (r.tok) BZ.tok = r.tok;
          burzaPokaz(r.jest ? r : null);
          if (r.jest) za = r.jaLider ? 3000 : 5000;
        }
      } else if (!uczen()) burzaPokaz(null);
    } catch (e) {}
    BZ.t = setTimeout(burzaTyk, za);
  }
  function burzaGlowa(r) {
    const tem = `<div class="bz-temat">Burza mózgów: <b>${esc(r.temat)}</b></div>`;
    if (r.faza === "wyniki") return tem + `<p>Patrzcie na tablicę – omawiamy pomysły wszystkich drużyn.</p>`;
    if (r.faza === "zapisy" || r.d < 0) return tem + `<p>Zaraz losowanie drużyn – poczekaj chwilę…</p>`;
    const dr = DR(r.d);
    return tem + `<div class="bz-dr" style="--dr:${dr.k}">Drużyna <b>${dr.n}</b> · zbieracie: <b>${esc(r.kat[r.d])}</b></div>
      <p class="mala">${r.jaLider ? "Jesteś liderem drużyny: widzisz pomysły wszystkich. Usuń te, które nie pasują, połącz te, które znaczą to samo, a pasujące do innej kategorii przekaż innej drużynie."
        : `Lider drużyny: <b>${esc(r.lider || "–")}</b>. Wpisuj swoje skojarzenia – lider zbiera je wszystkie.`}</p>
      <form class="bz-form"><input name="t" maxlength="40" autocomplete="off" placeholder="Wpisz skojarzenie i naciśnij Enter"><button class="glowny">Dodaj</button></form><p class="blad bz-blad"></p>`;
  }
  function burzaTresc(r) {
    if (r.faza === "wyniki") return window.BURZA.tablica(r.wszystkie || [], r.kat);
    if (r.faza !== "zbieranie" || r.d < 0) return "";
    if (!r.jaLider) {
      const m = r.moje || [];
      return `<h3>Twoje pomysły (${m.length})</h3>${m.length ? `<ul class="bz-moje">${m.map((w) => `<li>${esc(w.t)}${w.x ? ` <small>– lider usunął</small>` : w.d !== w.z ? ` <small>– przekazane drużynie ${DR(w.d).n}</small>` : ""}</li>`).join("")}</ul>`
        : `<p class="mala">Jeszcze nic. Co kojarzy Ci się z tematem w kategorii „${esc(r.kat[r.d])}”?</p>`}`;
    }
    const wp = r.wpisy || [], gr = window.BURZA.grupuj(wp), us = wp.filter((w) => w.x);
    return `<div class="bz-pasek"><b>Pomysły drużyny: ${gr.length}</b><span class="mala">(${wp.length - us.length} wpisów)</span><span style="flex:1"></span>
      <button class="${r.gotowe ? "drugi" : "glowny"}" data-gotowe>${r.gotowe ? "✔ Oddane – cofnij" : "Gotowe – oddaj nauczycielowi"}</button></div>
      ${BZ.zazn != null ? `<p class="bz-info">🔗 Kliknij pomysł, z którym połączyć zaznaczony (albo kliknij zaznaczony jeszcze raz, żeby anulować).</p>` : ""}
      <div class="bz-lista">${gr.map((g) => `<div class="bz-g${BZ.zazn === g.i ? " zazn" : ""}" data-g="${g.i}" title="${esc("Wpisali: " + g.autorzy.join(", "))}">
        <span class="bz-t">${esc(g.t)}${g.ile > 1 ? ` <b class="bz-ile">×${g.ile}</b>` : ""}${g.warianty.length ? ` <small>(${esc(g.warianty.join(", "))})</small>` : ""}${g.z.some((z) => z !== r.d) ? ` <small>↪ od innej drużyny</small>` : ""}</span>
        <span class="bz-akc"><button data-polacz title="Połącz z innym pomysłem (to samo inaczej)">🔗</button>${[0, 1, 2].filter((d) => d !== r.d).map((d) =>
          `<button data-przenies="${d}" title="Pasuje do „${esc(r.kat[d])}” – przekaż drużynie ${DR(d).n}" style="color:${DR(d).k}">➜●</button>`).join("")}<button data-usun title="Usuń – nie pasuje">✖</button></span></div>`).join("")
        || `<p class="mala">Czekamy na pierwsze pomysły drużyny…</p>`}</div>
      ${us.length ? `<details class="bz-usuniete"${BZ.usOtw ? " open" : ""}><summary>Usunięte (${us.length})</summary>${us.map((w) => `<button class="link" data-przywroc="${w.i}" title="Przywróć">↺ ${esc(w.t)} <small>(${esc(w.a)})</small></button>`).join(" ")}</details>` : ""}`;
  }
  function burzaPokaz(r) {
    let o = $(".nak-burza");
    if (!r) { if (o) o.remove(); BZ.r = null; BZ.wid = ""; return; }
    BZ.r = r;
    const wid = [r.id, r.faza, r.d, r.jaLider ? 1 : 0].join("|");
    if (!o || BZ.wid !== wid) {
      if (o) o.remove();
      o = document.createElement("div"); o.className = "nakladka nak-burza"; BZ.wid = wid; BZ.zazn = null;
      o.innerHTML = `<div class="okno" role="dialog" aria-modal="true" aria-label="Burza mózgów">${burzaGlowa(r)}<div class="bz-tresc" aria-live="polite"></div></div>`;
      document.body.appendChild(o);
      o.addEventListener("click", burzaKlik);
      o.addEventListener("toggle", (ev) => { if (ev.target.matches(".bz-usuniete")) BZ.usOtw = ev.target.open; }, true);
      const f = $("form", o); if (f) { f.onsubmit = burzaDodaj; f.t.focus(); }
    }
    $(".bz-tresc", o).innerHTML = burzaTresc(r);
  }
  async function burzaDodaj(ev) {
    ev.preventDefault();
    const f = ev.target, t = f.t.value.trim(), bl = $(".bz-blad"), bt = $("button", f);
    if (t.length < 2 || BZ.wysylam) return;
    BZ.wysylam = true; bt.disabled = true;
    try {
      const r = await burzaPytaj("dodaj", { t });
      if (r && r.ok) { f.t.value = ""; bl.textContent = ""; burzaPokaz(r); }
      else bl.textContent = ({ slowo: "Tego nie da się dodać.", limit: "Masz już 40 pomysłów – wystarczy!", krotki: "Za krótkie.", zajety: "Serwer zajęty – spróbuj jeszcze raz." })[r && r.e] || "Nie udało się dodać – spróbuj jeszcze raz.";
    } catch (e) { bl.textContent = "Brak połączenia – spróbuj jeszcze raz."; }
    BZ.wysylam = false; bt.disabled = false; f.t.focus();
  }
  async function burzaKlik(ev) {
    const r = BZ.r; if (!r || !r.jaLider || r.faza !== "zbieranie") return;
    const b = ev.target.closest("button"), ge = ev.target.closest("[data-g]");
    const grupy = window.BURZA.grupuj(r.wpisy || []), g = ge && grupy.find((x) => x.i === +ge.dataset.g);
    let op = null, d = {};
    if (b && b.dataset.gotowe != null) { op = "gotowe"; d = { ok: !r.gotowe }; }
    else if (b && b.dataset.przywroc) { op = "usun"; d = { ids: [+b.dataset.przywroc], x: 0 }; }
    else if (g && b && b.dataset.usun != null) { op = "usun"; d = { ids: g.ids, x: 1 }; }
    else if (g && b && b.dataset.przenies) { op = "przenies"; d = { ids: g.ids, d: +b.dataset.przenies }; }
    else if (g && (b && b.dataset.polacz != null || BZ.zazn === g.i)) { BZ.zazn = BZ.zazn === g.i ? null : g.i; return burzaPokaz(r); }
    else if (g && BZ.zazn != null) {
      const a = grupy.find((x) => x.i === BZ.zazn); BZ.zazn = null;
      if (a) { op = "polacz"; d = { ids: a.ids, p: g.i }; }
    }
    if (!op) return;
    try { const x = await burzaPytaj(op, d); if (x && x.ok) burzaPokaz(x.jest ? x : null); } catch (e) {}
  }
  /* ---------- Kartkówki i sprawdziany uruchamiane przez nauczyciela (testy.js, bez hasła) ---------- */
  // Zapytanie naLekcji (co 10 s na lekcji) mówi, czy nauczyciel uruchomił test dla klasy/grupy albo dla tego ucznia.
  // Kartkówka-niespodzianka nie jest widoczna na mapie, dopóki uczeń jej nie napisze.
  const TS = { run: null, trwa: false };
  const etapTestu = (id) => F.etapy.find((x) => x.id === id && x.gra);
  const czekaPoprawa = (e, run) => !!(run && run.poprawa && run.etap === e.id && S.testy[e.id] && S.testy[e.id].popr !== run.id);   // nauczyciel uruchomił poprawę, jeszcze nie napisana
  function testNajlepszy(p, popr) {   // to samo co testNajlepszy_ w ranking.gs: liczy się lepsze podejście (niesprawdzone otwarte – na wierzchu)
    /* lepsze podejście wg wyniku już sprawdzonego; przy remisie – to z zadaniami otwartymi do sprawdzenia (może jeszcze wzrosnąć) */
    const u = (x) => (+x.s || 0) / (+x.m || 1);
    const i = p.reduce((b, x, j) => (u(x) > u(p[b]) + 1e-9 || (Math.abs(u(x) - u(p[b])) <= 1e-9 && x.doOceny && !p[b].doOceny) ? j : b), 0);
    return Object.assign(JSON.parse(JSON.stringify(p[i])), { proby: p, pi: i }, popr ? { popr } : {});
  }
  function testSprawdz(run) {
    TS.run = run || null;
    if (!run || TS.trwa || !uczen()) return;
    const e = etapTestu(run.etap); if (!e || (S.testy[e.id] && !czekaPoprawa(e, run)) || $(".nak-alarm")) return;
    if (S.testTrwa && S.testTrwa.id === run.id) return grajTestGra(e, run);   // test zaczęty wcześniej (np. po odświeżeniu) – od razu wracamy
    const al = run.poprawa ? `${M().szef}: czas na poprawę!` : (e.alarm && (e.alarm[S.motyw] || e.alarm.det)) || `${M().szef}: niezapowiedziana kontrola!`;
    const o = okno(`<div class="alarm-test"><div class="syrena" aria-hidden="true">🚨</div>${portret("s", S.motyw, 64)}<h2>${esc(tok(al))}</h2>
      <p><b>${run.poprawa ? "Poprawa: " : ""}${esc(tytul(e))}</b> · ${run.czas} min. Czas liczy się od kliknięcia „Zaczynam”.${run.poprawa ? "<br>Liczy się lepszy z dwóch wyników." : ""}</p><p><button class="glowny" data-start>Zaczynam ▸</button></p></div>`, "nak-alarm");
    dzwiek("zle");
    $("[data-start]", o).onclick = () => { o.remove(); grajTestGra(e, run); };
  }
  async function grajTestGra(e, run) {
    if (TS.trwa) return; TS.trwa = true;
    try {
      let gr = "";   // grupa A/B: skrypt bierze numer z dziennika (nieparzysty A, parzysty B); bez numeru – nr komputera albo losowo
      const stary = run.poprawa ? S.testy[e.id] : null;
      if (stary && stary.gr) gr = stary.gr === "A" ? "B" : "A";   // poprawa: druga grupa
      else try { if (window.KONSOLA && window.KONSOLA.dostepna()) { const inf = await window.KONSOLA.info(), m = /(\d+)\D*$/.exec((inf && inf.nazwa) || ""); if (m) gr = +m[1] % 2 ? "A" : "B"; } } catch (er) {}
      const r = await api("test", Object.assign({ k: S.gracz.k, g: S.gracz.g || "", n: S.gracz.n, h: S.gracz.h, id: run.id, gr }, stary && stary.gr ? { pop: 1 } : {})).catch(() => null);
      if (!r || !r.ok) { await pytanie(r && r.e === "brak" ? "Nauczyciel zakończył już ten test." : "Nie udało się pobrać testu. Sprawdź połączenie i spróbuj ponownie.", "OK", "Zamknij"); return; }
      const zasz = (window.TESTY_ZASZ || {})[r.test];
      if (!zasz) { await pytanie("Brak treści testu na tym urządzeniu – zaktualizuj aplikację („Sprawdź aktualizacje”).", "OK", "Zamknij"); return; }
      const def = await window.TESTY_GRA.odszyfruj(zasz, r.klucz);
      const koniec = r.t0 + r.czas * 60000 + (Date.now() - r.teraz);   // czas ucznia od jego startu (poprawka na zegar komputera)
      const sz = S.testTrwa && S.testTrwa.id === run.id ? S.testTrwa : null;
      let wyj = sz ? (sz.wyj || 0) + 1 : 0;   // powrót do zaczętego testu = gra była zamknięta (np. Alt+F4) – to też wyjście
      S.testTrwa = Object.assign({ id: run.id, etap: e.id, test: r.test }, sz || {}, { wyj }); if (sz) zapisz();
      otwartyTest = e.id;
      let tz = null;
      const wyn = await window.TESTY_GRA.uruchom({ def, ul: sz && sz.ul, odp: sz && sz.odp, koniec, tytul: def.tytul || tytul(e), wyj,
        naWyjscie: (n) => { wyj = n; S.testTrwa.wyj = n; zapisz(); },
        szkic: (ul, odp) => { S.testTrwa = { id: run.id, etap: e.id, test: r.test, ul, odp, wyj }; clearTimeout(tz); tz = setTimeout(zapisz, 1500); } });
      clearTimeout(tz); otwartyTest = "";
      const t = { test: r.test, gr: r.gr, s: wyn.s, sAuto: wyn.sAuto, m: wyn.m, proc: Math.round(wyn.s / (wyn.m || 1) * 100), data: new Date().toISOString(), bledne: wyn.bledne };
      if (wyn.doOceny) { t.otw = wyn.otw; t.doOceny = wyn.doOceny; }
      if (wyn.wyj) t.wyj = wyn.wyj;
      if (wyn.kara) { t.kara = wyn.kara; t.sPrzedKara = t.s; t.s = 0; t.proc = 0; }   // 3 wyjścia z gry = ocena 1 (nauczyciel może cofnąć w Panelu)
      if (stary) {   // poprawa: zostają oba podejścia, liczy się lepsze
        const p = (stary.proby || [Object.assign({}, stary)]).map((x) => { const y = Object.assign({}, x); delete y.proby; delete y.pi; delete y.popr; return y; });
        p.push(t); S.testy[e.id] = testNajlepszy(p, run.id);
      } else S.testy[e.id] = t;
      delete S.testTrwa;
      const przed = stopien(), xpPrzed = S.xp; S.xp = liczXP(); const xp = S.xp - xpPrzed;
      const nowe = [];
      [].concat(e.karta || []).forEach((k) => { if (!S.karty.includes(k)) { S.karty.push(k); nowe.push(k); } });
      zapisz();
      api(undefined, { t: "test", n: S.gracz.n, k: S.gracz.k, x: (def.tytul || tytul(e)) + (r.gr && def.grupy !== false && e.gra.testy.length > 1 ? " · gr. " + r.gr : "") + (t.doOceny ? " (otwarte do sprawdzenia)" : ""),
        s: t.s, m: t.m, w: (stary ? "POPRAWA · " : "") + t.bledne.join(", ") + (t.kara ? " · KARA: " + t.kara : ""), g: ocenaTestu(t.s, t.m) }).catch(() => {});   // karta „Wyniki” w arkuszu
      if (!t.kara) await scena(e.koniec[S.motyw]);
      if (e.boss) konfetti();
      await podsumowanie({ e, test: true, suma: t.s, max: t.m, proc: t.proc, pierwszy: true, xp, nowe, przed });
      if (stary && !t.kara) await pytanie(`Poprawa: ${ocenaTestu(t.s, t.m)} (wcześniej ${ocenaTestu(stary.s, stary.m)}). Liczy się lepsza: <b>${ocenaTestu(S.testy[e.id].s, S.testy[e.id].m)}</b>.`, "OK", "Zamknij");
      if (t.kara) await pytanie(`⛔ Test oddany automatycznie: trzy razy wyszedłeś z gry. Ocena niedostateczna – jeśli to była awaria komputera, powiedz nauczycielowi.`, "OK", "Zamknij");
      else if (t.doOceny) await pytanie(`Zadania otwarte (${t.doOceny}) sprawdzi nauczyciel – wynik może jeszcze wzrosnąć.`, "OK", "Zamknij");
      mapa();
    } finally { TS.trwa = false; otwartyTest = ""; }
  }
  async function klikTestGra(e) {
    const w = S.testy[e.id];
    if (w && czekaPoprawa(e, TS.run)) return grajTestGra(e, TS.run);
    if (w) {
      const t = await pytanie(`<b>${esc(tytul(e))}</b><br>Twój wynik: ${w.s}/${w.m} (${w.proc}%), proponowana ocena: <b>${ocenaTestu(w.s, w.m)}</b>.${w.doOceny ? ` Zadania otwarte (${w.doOceny}) czekają na sprawdzenie przez nauczyciela.` : ""}`, "Obejrzyj scenę końcową", "Wróć");
      if (t) await scena(e.koniec[S.motyw]);
      return mapa();
    }
    if (TS.run && TS.run.etap === e.id) return grajTestGra(e, TS.run);
    await pytanie(`${esc(tytul(e))} uruchomi ${esc(M().szef)} (nauczyciel) na lekcji – wtedy pojawi się tu sam.`, "OK", "Wróć");
  }

  /* ---------- Start ---------- */
  setInterval(() => {
    if (!document.hidden && $("#cel-klasy") && !$(".nakladka") && !$(".zadanie") && !$(".akta")) celKlasy();
  }, 20000);
  if (oczysc()) { S.xp = liczXP(); zapisz(); }
  Object.keys(S.testy || {}).forEach((id) => { const t = S.testy[id]; if (t && t.proby && t.proby.length > 1) { const n = testNajlepszy(t.proby, t.popr); if (n.pi !== t.pi) { S.testy[id] = n; S.xp = liczXP(); zapisz(); } } });   // poprawki zapisane starą regułą: przelicz na lepsze podejście
  S.xp = liczXP();
  if (!S.motyw || (!S.gracz && !S.lokalny) || !S.wybralMotyw) start(); else { mapa(); chmuraTeraz(); srodowisko(); }
  BZ.t = setTimeout(burzaTyk, 2000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden && BZ.r) burzaTyk(); });
})();
