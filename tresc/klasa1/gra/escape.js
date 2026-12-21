/* Escape room „Czarny Kruk” – drużynowa gra uruchamiana przez nauczyciela (Prowadzenie → Escape, akcje esc / escN w ranking.gs).
   Uczeń: poczekalnia (odprawa, drużyna, role, ćwiczenie NATO, gotowość) → 5 pokoi (escape/pokojN.html w ramce) → raport końcowy.
   Role (Technik, Analityk, Zwiadowca, Łącznościowiec): członek i ma role j z j%n==i (n = wielkość drużyny). Klika tylko Technik
   (pierwszy w drużynie = kapitan); reszta widzi swoje notatki i podąża za postępem z serwera (p.i = liczba ukończonych kroków z 15).
   Punkty drużyny liczy Technik; wynik indywidualny: 10 pkt za krok − 5 za błąd − 5 za podpowiedź (błędy i podpowiedzi liczone drużynowo).
   Wspólne funkcje (nazwy drużyn, punktacja) używa też Prowadzenie. */
(function () {
  "use strict";
  const ROLE = [
    { k: "T", n: "Technik", o: "Masz dostęp do systemu – klikasz i wykonujesz polecenia drużyny." },
    { k: "A", n: "Analityk", o: "Masz akta sprawy – wiesz, co jest czym." },
    { k: "Z", n: "Zwiadowca", o: "Widzisz otoczenie i obserwacje z terenu – potwierdzasz wnioski." },
    { k: "L", n: "Łącznościowiec", o: "Czytasz korespondencję z radia i przekazujesz hasła na czacie." }];
  const DRUZYNY = ["Sokół", "Kruk", "Jastrząb", "Orzeł", "Sęp", "Puchacz", "Kondor", "Myszołów", "Sowa", "Wróbel", "Krogulec", "Kania"];
  const POKOJE = ["Systemy operacyjne", "Bezpieczeństwo", "Budowa sieci", "IP i DNS", "Diagnostyka i finał"];
  const KROKOW = 15, PREMIA_CZAS = 100, MAXI = KROKOW * 10, MAXD = 1500;
  const NATO = { A: "Alfa", B: "Bravo", C: "Charlie", D: "Delta", E: "Echo", F: "Foxtrot", G: "Golf", H: "Hotel", I: "India", J: "Juliett", K: "Kilo", L: "Lima", M: "Mike", N: "November", O: "Oscar", P: "Papa", Q: "Quebec", R: "Romeo", S: "Sierra", T: "Tango", U: "Uniform", V: "Victor", W: "Whiskey", X: "X-ray", Y: "Yankee", Z: "Zulu" };
  const MORSE = { A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.", H: "....", I: "..", J: ".---", K: "-.-", L: ".-..", M: "--", N: "-.", O: "---", P: ".--.", Q: "--.-", R: ".-.", S: "...", T: "-", U: "..-", V: "...-", W: ".--", X: "-..-", Y: "-.--", Z: "--..",
    0: "-----", 1: ".----", 2: "..---", 3: "...--", 4: "....-", 5: ".....", 6: "-....", 7: "--...", 8: "---..", 9: "----." };
  const kropki = (k) => k.replace(/\./g, "•").replace(/-/g, "–");
  const sciagaHtml = () => `<div class="es-scg">${Object.keys(NATO).map((c) => `<div><b>${c}</b> ${NATO[c]}<span>${kropki(MORSE[c])}</span></div>`).join("")}</div>
<div class="es-scg" style="margin-top:8px">${"0123456789".split("").map((c) => `<div><b>${c}</b><span>${kropki(MORSE[c])}</span></div>`).join("")}</div>`;
  const PL = { Ą: "A", Ć: "C", Ę: "E", Ł: "L", Ń: "N", Ó: "O", Ś: "S", Ź: "Z", Ż: "Z" };
  function toMorse(t) {   // tekst → Morse: litery rozdzielone spacją, słowa „/”, bez polskich znaków, max 40 znaków
    const c = String(t || "").toUpperCase().replace(/[ĄĆĘŁŃÓŚŹŻ]/g, (x) => PL[x]).replace(/[._,:;\-]/g, " ").replace(/[^A-Z0-9 ]/g, "").replace(/\s+/g, " ").trim().slice(0, 40).trim();
    return c.split(" ").map((w) => w.split("").map((x) => MORSE[x]).join(" ")).join(" / ");
  }
  const h = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- wspólne (gra i Prowadzenie) ---------- */
  const nazwaDr = (d) => DRUZYNY[d % DRUZYNY.length] + (d >= DRUZYNY.length ? " " + (Math.floor(d / DRUZYNY.length) + 1) : "");
  function role(i, n) {   // numery ról (0–3) członka i w drużynie n-osobowej
    if (i < 0) return [];
    if (n > 4) return [i % 4];
    const w = []; for (let j = 0; j < 4; j++) if (j % Math.max(1, n) === i) w.push(j);
    return w;
  }
  const rolaTxt = (i, n) => role(i, n).map((j) => ROLE[j].n).join(" + ");
  const indyw = (m) => Math.max(0, (+m.k || 0) * 10 - (+m.b || 0) * 5 - (+m.pd || 0) * 5);
  const sumaDr = (p) => p ? (+p.pkt || 0) + (p.bon ? PREMIA_CZAS : 0) : 0;
  const procent = (m, suma) => Math.round(100 * (0.7 * indyw(m) / MAXI + 0.3 * Math.min(1, Math.max(0, suma) / MAXD)));
  function ranking(tab) {   // drużyny od najlepszej: punkty, przy remisie krótszy czas
    return (tab || []).map((p, d) => ({ d, n: nazwaDr(d), p })).filter((x) => x.p)
      .map((x) => Object.assign(x, { suma: sumaDr(x.p), i: x.p.i, end: x.p.i >= KROKOW ? x.p.end : 0 }))
      .sort((a, b) => b.suma - a.suma || (a.end || 1e9) - (b.end || 1e9));
  }
  const mmss = (s) => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };

  /* ---------- stan i narzędzia klienta ---------- */
  const ES = { id: 0, tok: "", ctx: null, r: null, ov: null, ifr: null, tz: 0, off: 0, t: null, tick: null, dol: false, psig: "", gotowy: false,
    i: 0, pkt: 0, b: 0, pd: 0, end: 0, bon: 0, pokoj: -1, krok: 1, zmiana: 0, rsig: "", aktor: false, role: [], wydT: null, extra: 0, awaria: 0,
    wt: null, dirty: false, msig: "", gotRamka: false, nato: 0, mi: 0, mseq: "", rapsig: "", gotZmiana: 0, chSeen: 0, chOpen: false, chSig: "", chMoje: {}, chWys: false };
  const q = (s) => ES.ov && ES.ov.querySelector(s);
  const teraz = () => Date.now() + ES.off;
  const LS = "agencja-esc";
  function etok(n) { try { const z = JSON.parse(localStorage.getItem(LS) || "{}"); return z.n === n ? z.tok || "" : ""; } catch (e) { return ""; } }
  const api = (d) => ES.ctx.api("esc", Object.assign({ k: ES.ctx.gracz.k, g: ES.ctx.gracz.g || "", tok: ES.tok }, d));

  function styl() {
    if (document.getElementById("es-styl")) return;
    const s = document.createElement("style"); s.id = "es-styl";
    s.textContent = `.es-nak{position:fixed;inset:0;z-index:99990;background:#0b120d;color:#d7e8dc;overflow:auto;font:15px/1.45 system-ui,Segoe UI,sans-serif;--g:#7CFC9A;--a:#ffb300;--r:#ff5252;--l:#2a4a38;--p:#13201a}
.es-nak *{box-sizing:border-box}.es-nak [hidden]{display:none!important}.es-nak b{color:inherit}
.es-nak header,.es-bar{display:flex;gap:10px;align-items:center;padding:10px 16px;background:var(--p);border-bottom:2px solid var(--l);flex-wrap:wrap}
.es-bar>b:first-child,.es-nak header b{letter-spacing:2px;color:var(--g)}.es-sp{flex:1}
.es-pill{border:1px solid var(--l);border-radius:20px;padding:3px 12px;white-space:nowrap}
.es-main{max-width:900px;margin:auto;padding:14px 16px}.es-card{background:var(--p);border:1px solid var(--l);border-radius:10px;padding:14px;margin-bottom:14px}
.es-card h2{margin:0 0 8px;font-size:14px;color:var(--a);letter-spacing:1px;text-transform:uppercase}.es-small{font-size:12px;opacity:.75}
.es-nak button{background:#1d3328;color:#d7e8dc;border:1px solid var(--l);border-radius:8px;padding:7px 12px;font:inherit;cursor:pointer}.es-nak button:hover{background:#27483a}.es-nak button.on{background:var(--g);color:#06200f;font-weight:700}
.es-nak input{background:#050a07;color:#d7e8dc;border:1px solid var(--l);border-radius:8px;padding:7px 10px;font:inherit}
.es-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}@media(max-width:700px){.es-grid{grid-template-columns:1fr}}
.es-mate{display:flex;gap:8px;align-items:center;padding:6px 8px;border-radius:6px;background:#0e1a13;margin-bottom:5px}.es-mate.me{border:1px solid var(--g)}.es-mate .rl{margin-left:auto;color:var(--a);font-size:13px}
.es-dot{width:9px;height:9px;border-radius:50%;background:#555}.es-dot.on{background:var(--g)}
.es-call{font:26px Consolas,monospace;letter-spacing:3px;color:var(--g);margin:6px 0}.es-natok{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.es-natok button{min-width:92px}
.es-bar2{height:8px;background:#0e1a13;border-radius:6px;overflow:hidden}.es-bar2 i{display:block;height:100%;background:var(--g);width:0}
.es-ok{color:var(--g)}.es-bad{color:var(--r)}.es-big{font:34px Consolas,monospace;color:var(--a)}
.es-gra{display:flex;flex-direction:column;height:100vh}.es-kont{position:relative;flex:1;min-height:0}.es-ifr{width:100%;height:100%;border:0;background:#0b120d}
.es-ban,.es-awa{position:absolute;inset:0;display:grid;place-items:center;background:rgba(11,18,13,.94);text-align:center;padding:20px;z-index:2}
.es-awa{background:rgba(60,8,8,.96);color:#ffb3b3;font-size:20px;z-index:3}.es-ban .es-big{display:block;margin:10px 0}
.es-tost{position:fixed;top:60px;left:50%;transform:translateX(-50%);background:#1d3328;border:1px solid var(--a);border-radius:10px;padding:10px 18px;z-index:99999;font-size:16px}
.es-pod{display:flex;align-items:flex-end;justify-content:center;gap:10px;height:210px;margin:10px 0}.es-pod div{width:28%;text-align:center;border-radius:8px 8px 0 0;background:#1d3328;border:1px solid var(--l);padding-top:8px}
.es-pod .p1{height:100%;background:#3a3210;border-color:var(--a)}.es-pod .p2{height:72%}.es-pod .p3{height:52%}.es-pod b{display:block;font-size:18px}.es-pod .m{font-size:30px}
.es-nak table{border-collapse:collapse;width:100%}.es-nak td,.es-nak th{padding:6px 8px;border-bottom:1px solid #243246;text-align:left}.es-nak th{opacity:.7;font-weight:600;font-size:13px}.es-nak td.n,.es-nak th.n{text-align:right}
.es-nak tr.me td{color:var(--g);font-weight:700}.es-gr{font-size:20px;font-weight:700;color:var(--a)}.es-tabs{display:flex;gap:6px;margin-bottom:8px}
.es-scg{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:4px 14px;font-size:14px}.es-scg div{display:flex;gap:6px;padding:2px 0;border-bottom:1px solid #1d3328}.es-scg b{color:var(--g);width:1.2em}.es-scg span{margin-left:auto;font-family:Consolas,monospace;color:var(--a);letter-spacing:2px}
.es-sc{position:absolute;inset:0;z-index:4;background:rgba(11,18,13,.97);overflow:auto;padding:16px}.es-mk{display:flex;gap:10px;margin:8px 0}.es-mk button{font-size:24px;min-width:70px}.es-chb{position:relative}.es-chb .nb{position:absolute;top:-7px;right:-7px;background:var(--r);color:#fff;border-radius:10px;font-size:11px;padding:1px 6px;font-weight:700}
.es-chp{position:absolute;right:10px;bottom:10px;width:min(360px,calc(100% - 20px));max-height:70%;z-index:3;background:rgba(19,32,26,.97);border:1px solid var(--g);border-radius:10px;display:flex;flex-direction:column;box-shadow:0 4px 18px #000a}
.es-chp header{padding:6px 10px;border-radius:10px 10px 0 0}.es-chl{overflow:auto;padding:8px 10px;display:flex;flex-direction:column;gap:6px;min-height:80px}
.es-chm{background:#0e1a13;border-radius:8px;padding:5px 8px}.es-chm.me{border:1px solid var(--l);margin-left:24px}.es-chm .w{font-size:12px;color:var(--a)}.es-chm .mo{font:17px Consolas,monospace;letter-spacing:2px;word-break:break-word;color:var(--g)}
.es-chm .pl{font-size:14px}.es-chf{padding:8px 10px;border-top:1px solid var(--l)}.es-chf input{width:100%}.es-chf .pv{font:15px Consolas,monospace;letter-spacing:2px;color:var(--a);min-height:20px;word-break:break-word;margin:4px 0}
.es-mseq{font:26px Consolas,monospace;color:var(--a);min-height:34px;letter-spacing:4px}`;
    document.head.appendChild(s);
  }

  function zbuduj() {
    styl();
    const o = document.createElement("div"); o.className = "es-nak"; o.setAttribute("role", "dialog"); o.setAttribute("aria-label", "Escape room");
    o.innerHTML = `<section class="es-poc"></section><section class="es-gra" hidden></section><section class="es-kon" hidden></section>`;
    document.body.appendChild(o); ES.ov = o;
    window.addEventListener("message", naWiad);
    ES.tick = setInterval(tyknij, 500);
  }
  function zamknij() {
    clearTimeout(ES.t); clearTimeout(ES.wt); clearTimeout(ES.zmiana); clearInterval(ES.tick);
    if (ES.ov) { ES.ov.remove(); window.removeEventListener("message", naWiad); }
    Object.assign(ES, { id: 0, tok: "", r: null, ov: null, ifr: null, tz: 0, psig: "", gotowy: false, i: 0, pkt: 0, b: 0, pd: 0, end: 0, bon: 0, pokoj: -1, krok: 1,
      zmiana: 0, rsig: "", aktor: false, role: [], wydT: null, extra: 0, awaria: 0, dirty: false, msig: "", gotRamka: false, nato: 0, mi: 0, mseq: "", rapsig: "", gotZmiana: 0, chSeen: 0, chOpen: false, chSig: "", chMoje: {}, chWys: false });
  }

  /* ---------- wejście z gry (co 10 s z naLekcji) i własna pętla ---------- */
  function tyk(r, ctx) {
    ES.ctx = ctx;
    if (!r || !r.jest) { if (ES.ov || ES.id) zamknij(); return; }
    if (r.id !== ES.id) { if (ES.ov) zamknij(); ES.id = r.id; ES.tok = etok(ctx.gracz.n); }
    if (!ES.ov) zbuduj();
    if (!r.ja) return dolacz();
    ES.tok = ES.tok || etok(ctx.gracz.n);
    aktualizuj(r);
    petla();
  }
  async function dolacz() {
    if (ES.dol) return; ES.dol = true;
    try {
      const r = await api({ op: "dolacz", n: ES.ctx.gracz.n, h: ES.ctx.gracz.h });
      if (r && r.ok && r.jest && r.tok) {
        ES.tok = r.tok;
        try { localStorage.setItem(LS, JSON.stringify({ n: ES.ctx.gracz.n, tok: r.tok, id: r.id })); } catch (e) {}
        aktualizuj(r); petla();
      }
    } catch (e) {} finally { ES.dol = false; }
  }
  function petla() {
    clearTimeout(ES.t);
    ES.t = setTimeout(async () => {
      if (!ES.ov) return;
      try {
        if (ES.dirty) wyslij(true);
        else {
          const r = await api({ op: "stan" });
          if (r && r.ok) { if (!r.jest) return zamknij(); if (!r.ja) await dolacz(); else aktualizuj(r); }
        }
      } catch (e) {}
      petla();
    }, ES.r && ES.r.faza === "gra" ? 2500 : 4000);
  }

  /* ---------- aktualizacja stanu z serwera ---------- */
  function aktualizuj(r) {
    if (!ES.ov || (r.teraz && r.teraz < ES.tz)) return;   // spóźniona odpowiedź
    ES.tz = r.teraz || 0; ES.off = r.teraz ? r.teraz - Date.now() : ES.off;
    ES.r = r;
    const n = r.dr ? r.dr.sklad.length : 0, rola = r.dr ? r.dr.rola : -1;
    if (r.t0 && r.t0 !== ES.t0) { if (ES.t0) { ES.i = ES.pkt = ES.b = ES.pd = ES.end = ES.bon = 0; ES.pokoj = -1; ES.doP = false; } ES.t0 = r.t0; }   // nowa gra
    const p = r.dr && r.dr.p, byl = ES.aktor;
    const pok = Math.min(4, Math.floor(Math.max(ES.i, p ? p.i : 0) / 3)), poz = rola < 0 || n < 1 ? rola : (((rola - pok) % n) + n) % n;
    ES.role = role(poz, n);
    ES.aktor = poz === 0 || (r.d >= 0 && n === 0);
    if (p && (p.i > ES.i || (p.i === ES.i && (!ES.aktor || !byl)))) { ES.i = p.i; ES.pkt = p.pkt; ES.b = p.b; ES.pd = p.pd; ES.end = p.end || 0; ES.bon = p.bon || 0; }
    if (r.wyd && ES.wydT == null) ES.wydT = r.wyd.t;
    else if (r.wyd && r.wyd.t > ES.wydT) { ES.wydT = r.wyd.t; zdarzenie(r.wyd.typ); }
    q(".es-poc").hidden = !(r.faza === "zapisy" || r.faza === "druzyny");
    q(".es-gra").hidden = r.faza !== "gra";
    q(".es-kon").hidden = r.faza !== "koniec";
    if (r.faza === "gra" && r.d < 0) { q(".es-poc").hidden = false; q(".es-gra").hidden = true; }
    if (!q(".es-poc").hidden) poczekalnia(r);
    if (r.faza === "gra" && r.d >= 0) { gra(r); if (!ES.aktor) wyslijM(); }
    if (r.faza === "koniec") raport(r);
  }
  function zdarzenie(typ) {
    if (typ === "awaria") ES.awaria = Date.now() + 20000;
    else if (typ === "czas") { ES.extra += 120; tost("⏱ Dowództwo daje wam 2 dodatkowe minuty."); }
    else if (typ === "premia") { tost("🎖 Premia dowództwa: +50 pkt dla drużyny!"); if (ES.aktor) { ES.pkt += 50; wyslij(); } }
  }
  function tost(t) {
    const d = document.createElement("div"); d.className = "es-tost"; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 6000);
  }

  /* ---------- poczekalnia ---------- */
  function slowo(sel) {
    const m = { Ą: "A", Ć: "C", Ę: "E", Ł: "L", Ń: "N", Ó: "O", Ś: "S", Ź: "Z", Ż: "Z" };
    return q(sel || "#es-in").value.toUpperCase().replace(/[ĄĆĘŁŃÓŚŹŻ]/g, (c) => m[c]).replace(/[^A-Z]/g, "").split("");
  }
  function natoRys() {
    const w = slowo(), i = ES.nato;
    q("#es-tgt").innerHTML = w.map((c, k) => `<span style="${k < i ? "color:var(--g)" : k === i ? "color:var(--a)" : "opacity:.5"}">${c}</span>`).join(" ") || "—";
    q("#es-keys").innerHTML = w.length && i < w.length ? [...new Set(w)].concat(["Q", "Z", "K"].filter((x) => !w.includes(x))).sort(() => .5 - Math.random())
      .map((c) => `<button data-c="${c}">${NATO[c]}</button>`).join("") : "";
    q("#es-nm2").innerHTML = i && i >= w.length && w.length ? `<span class="es-ok">✔ Znak wywoławczy: ${w.map((c) => NATO[c]).join(" – ")}. Łączność nawiązana!</span>` : `Teraz: litera <b>${w[i] || ""}</b>`;
  }
  function morseRys() {
    const w = slowo("#es-mn"), i = ES.mi;
    q("#es-mtgt").innerHTML = w.map((c, k) => `<span style="${k < i ? "color:var(--g)" : k === i ? "color:var(--a)" : "opacity:.5"}">${c}</span>`).join(" ") || "—";
    q("#es-mseq").textContent = kropki(ES.mseq) || (i && i >= w.length ? "" : "…");
    if (!(i && i >= w.length && w.length)) { if (!q("#es-mm").dataset.e) q("#es-mm").innerHTML = `Teraz: litera <b>${w[i] || ""}</b> – wystukaj ją kropkami i kreskami (ściąga powyżej).`; q("#es-mm").dataset.e = ""; }
    else q("#es-mm").innerHTML = `<span class="es-ok">✔ Nadano w Morsie: ${w.map((c) => kropki(MORSE[c])).join("  /  ")}. Odbiór potwierdzony!</span>`;
  }
  function poczekalnia(r) {
    const s = q(".es-poc");
    if (!s.dataset.b) {
      s.dataset.b = 1;
      s.innerHTML = `<header><b>OPERACJA „CZARNY KRUK”</b><span class="es-pill">Poczekalnia</span><span class="es-sp"></span><span class="es-pill">👤 ${h(ES.ctx.gracz.n)}</span></header>
<div class="es-main"><div class="es-card"><h2>Odprawa · Pułkownik Braniewski</h2>
<p><b>Agencie ${h(ES.ctx.gracz.n)}</b>, melduj się. W Operacji „Czarny Kruk” działa Wasza drużyna – <b>nikt nie rozwiąże pokoju sam</b>. Macie 5 pomieszczeń. W każdym trzy kroki: każdy z Was widzi inną część zagadki, więc <b>piszcie do siebie na czacie 💬</b> – wiadomości idą szyfrem Morse\'a (ściągę macie poniżej), żeby w sali nie było hałasu. Wysyłajcie tylko to, o co prosi zadanie. Błędy kosztują punkty, podpowiedzi też. Powodzenia.</p>
<div class="es-small" id="es-info"></div></div>
<div id="es-ekip"></div>
<div class="es-card"><details><summary><b>📻 Ściąga: alfabet NATO i Morse'a</b> <span class="es-small">(kliknij, żeby rozwinąć – nie musisz znać na pamięć)</span></summary><p></p>${sciagaHtml()}</details></div>
<div class="es-card"><h2>Ćwiczenie 1: znak wywoławczy (alfabet NATO)</h2><p class="es-small">Nie jest oceniane – rozgrzewka łączności. Przeliteruj swoje imię alfabetem NATO, klikając kolejne słowa.</p>
<div>Imię: <input id="es-in" maxlength="12" style="width:140px" value="${h(String(ES.ctx.gracz.n).split(/[\s(]/)[0])}"></div>
<div class="es-call" id="es-tgt"></div><div class="es-natok" id="es-keys"></div><div class="es-bar2"><i id="es-pb"></i></div><div id="es-nm2" class="es-small" style="margin-top:6px"></div></div>
<div class="es-card" id="es-morse"><h2>Ćwiczenie 2: nadajemy w Morsie</h2><p class="es-small">Też nieocenianie. Wystukaj swoje imię: dla każdej litery klikaj • (kropka) i – (kreska) według ściągi.</p>
<div>Imię: <input id="es-mn" maxlength="8" style="width:140px" value="${h(String(ES.ctx.gracz.n).split(/[\s(]/)[0].slice(0, 8))}"></div>
<div class="es-call" id="es-mtgt"></div><div class="es-mseq" id="es-mseq"></div><div class="es-mk"><button data-m=".">•</button><button data-m="-">–</button></div><div id="es-mm" class="es-small"></div></div>
<div class="es-card" style="text-align:center"><div class="es-big" id="es-rdy">Gotowość: ✘</div><button id="es-rb">Zgłaszam gotowość</button>
<div class="es-small" style="margin-top:6px">START po sygnale nauczyciela, gdy wszyscy zgłoszą gotowość.</div></div></div>`;
      q("#es-in").oninput = () => { ES.nato = 0; q("#es-pb").style.width = "0"; natoRys(); };
      q("#es-keys").onclick = (ev) => {
        const b = ev.target.closest("button"); if (!b) return;
        const w = slowo();
        if (b.dataset.c === w[ES.nato]) { ES.nato++; q("#es-pb").style.width = (100 * ES.nato / w.length) + "%"; natoRys(); }
        else q("#es-nm2").innerHTML = `<span class="es-bad">✘ To nie jest ${NATO[b.dataset.c]} dla litery ${w[ES.nato]}. Spróbuj jeszcze raz.</span>`;
      };
      q("#es-rb").onclick = () => { ES.gotowy = !ES.gotowy; ES.gotZmiana = Date.now() + 6000; gotRys(); api({ op: "gotowy", v: ES.gotowy ? 1 : 0 }).catch(() => {}); };
      q("#es-mn").oninput = () => { ES.mi = 0; ES.mseq = ""; morseRys(); };
      q("#es-morse").onclick = (ev) => {
        const b = ev.target.closest("button[data-m]"); if (!b) return;
        const w = slowo("#es-mn"); if (ES.mi >= w.length) return;
        const kod = MORSE[w[ES.mi]]; ES.mseq += b.dataset.m;
        if (ES.mseq === kod) { ES.mi++; ES.mseq = ""; q("#es-mm").dataset.e = ""; }
        else if (!kod.startsWith(ES.mseq)) { ES.mseq = ""; q("#es-mm").dataset.e = 1; q("#es-mm").innerHTML = `<span class="es-bad">✘ To nie jest ${w[ES.mi]}. Zacznij tę literę jeszcze raz.</span>`; }
        morseRys();
      };
      natoRys(); morseRys();
    }
    const n = r.dr ? r.dr.sklad.length : 0, got = (r.dr && r.dr.got) || [];
    if (r.dr && r.dr.rola >= 0 && got[r.dr.rola] != null && ES.gotowy !== !!got[r.dr.rola] && !(ES.gotZmiana > Date.now())) { ES.gotowy = !!got[r.dr.rola]; gotRys(); }
    const sig = [r.faza, r.d, n, r.dr && r.dr.rola, (r.dr ? r.dr.sklad.join("|") : ""), got.join(""), r.ile].join("~");
    if (sig === ES.psig) return; ES.psig = sig;
    q("#es-info").textContent = r.faza === "zapisy" ? `Zapisanych agentów: ${r.ile}. Czekaj na losowanie drużyn…` : "Start czeka na sygnał prowadzącego…";
    if (!r.dr) { q("#es-ekip").innerHTML = `<div class="es-card"><h2>Drużyna</h2><p>Zaraz losowanie drużyn – poczekaj chwilę…</p></div>`; return; }
    const moje = role(r.dr.rola, n);   // role na start (pokój 1); w kolejnych pokojach przesuwają się
    q("#es-ekip").innerHTML = `<div class="es-grid"><div class="es-card"><h2>Twoja drużyna: ${h(nazwaDr(r.d))}</h2>
      ${r.dr.sklad.map((x, i) => `<div class="es-mate${i === r.dr.rola ? " me" : ""}"><span class="es-dot${got[i] ? " on" : ""}"></span>${h(x)}${i === r.dr.rola ? " (Ty)" : ""}<span class="rl">${h(rolaTxt(i, n))}</span></div>`).join("")}
      <p class="es-small">${moje.length > 1 ? "Masz kilka ról – w pokoju przełączasz widoki zakładkami." : ""}${r.dr.rola === 0 ? " Zaczynasz jako Technik: tylko Ty klikasz w systemie, reszta podpowiada na czacie 💬." : " Na początku klika Technik – Ty piszesz mu, co widzisz."} W każdym pokoju role się zmieniają, więc każdy będzie Technikiem.</p></div>
      <div class="es-card"><h2>Twoje role – co widzisz</h2>${moje.map((j) => `<p><b>${ROLE[j].n}</b><br><span class="es-small">${ROLE[j].o}</span></p>`).join("")}</div></div>`;
  }
  function gotRys() {
    q("#es-rdy").textContent = "Gotowość: " + (ES.gotowy ? "✔" : "✘"); q("#es-rdy").style.color = ES.gotowy ? "var(--g)" : "var(--a)";
    q("#es-rb").textContent = ES.gotowy ? "Cofnij gotowość" : "Zgłaszam gotowość";
  }

  /* ---------- gra: ramka z pokojem ---------- */
  function gra(r) {
    const s = q(".es-gra");
    if (!s.dataset.b) {
      s.dataset.b = 1;
      s.innerHTML = `<div class="es-bar"><b>CZARNY KRUK</b><span class="es-pill" id="es-dr"></span><span class="es-pill" id="es-pok"></span><span class="es-pill" id="es-kody" title="Kody otwartych pokoi" hidden></span><span class="es-sp"></span>
        <button id="es-chb" class="es-chb" title="Czat drużyny (szyfrowany Morsem)">💬 Wiadomości<span class="nb" hidden></span></button><button id="es-scb" title="Alfabet NATO i Morse'a">📻 Ściąga</button><span class="es-pill" id="es-rl"></span><span class="es-pill" id="es-pkt"></span><span class="es-pill" id="es-cz"></span></div>
        <div class="es-kont"><iframe class="es-ifr" title="Pokój"></iframe><div class="es-ban" hidden></div><div class="es-chp" hidden><header><b>💬 Wiadomości drużyny</b><span class="es-sp"></span><button id="es-chx">✕</button></header>
<div class="es-small" style="padding:6px 10px 0">💡 Wysyłajcie <b>tylko to, o co prosi zadanie</b> (np. jedno słowo) – wiadomość idzie szyfrem Morse'a, a odczytanie go kosztuje czas. Użyj 📻 Ściągi. Kropki i myślniki zamieniają się w spację (np. 192 168 10 25).</div>
<div class="es-chl" id="es-chl"></div><div class="es-chf"><input id="es-chi" maxlength="40" placeholder="Wiadomość (max 40 znaków, bez polskich liter)" autocomplete="off"><div class="pv" id="es-chv"></div><button id="es-chs">Nadaj w Morsie</button></div></div><div class="es-awa" hidden></div><div class="es-sc" hidden><p><button id="es-scx">✕ Zamknij ściągę</button></p><h2 style="color:var(--a)">Alfabet NATO i Morse'a</h2>${sciagaHtml()}</div></div>`;
      ES.ifr = q(".es-ifr");
      q("#es-scb").onclick = () => { q(".es-sc").hidden = !q(".es-sc").hidden; };
      q("#es-scx").onclick = () => { q(".es-sc").hidden = true; };
      q("#es-chb").onclick = () => { ES.chOpen = !ES.chOpen; czatPokaz(); };
      q("#es-chx").onclick = () => { ES.chOpen = false; czatPokaz(); };
      q("#es-chi").oninput = () => { q("#es-chv").textContent = kropki(toMorse(q("#es-chi").value)); };
      q("#es-chi").onkeydown = (ev) => { ev.stopPropagation(); if (ev.key === "Enter") czatWyslij(); };
      q("#es-chs").onclick = czatWyslij;
    }
    q("#es-dr").textContent = "Drużyna " + nazwaDr(r.d);
    const nk = Math.min(4, Math.floor(ES.i / 3)), ke = q("#es-kody"); ke.hidden = !nk; ke.textContent = "🔑 Kody: " + kody().slice(0, nk).map((k, i) => (i + 1) + "→" + k.replace(/ /g, "")).join(" · ");
    q("#es-rl").textContent = ES.role.map((j) => ROLE[j].n).join(" + ") + (ES.aktor ? "" : " · klika Technik");
    q("#es-pkt").textContent = "★ " + ES.pkt;
    const rs = ES.role.join("") + ES.aktor;
    if (rs !== ES.rsig) { ES.rsig = rs; ramkaUstaw(false); }
    sync(); czatRys(r);
  }
  /* ---------- czat drużyny (Morse) ---------- */
  function czatPokaz() {
    q(".es-chp").hidden = !ES.chOpen;
    if (ES.chOpen) { ES.chSig = ""; czatRys(ES.r); setTimeout(() => { const i = q("#es-chi"); if (i) i.focus(); }, 50); }
  }
  function czatRys(r) {
    const l = q("#es-chl"); if (!l || !r || !r.dr) return;
    const ch = r.dr.ch || [], me = ES.ctx.gracz.n, mx = ch.reduce((a, m) => Math.max(a, m.i), 0), n = r.dr.sklad.length;
    if (ES.chOpen) ES.chSeen = mx;
    const nb = ch.filter((m) => m.i > ES.chSeen && m.a !== me).length, b = q("#es-chb .nb");
    b.hidden = !nb; b.textContent = nb;
    const sig = mx + "|" + ES.chOpen + "|" + ch.length; if (sig === ES.chSig) return; ES.chSig = sig;
    const dol = l.scrollTop + l.clientHeight >= l.scrollHeight - 30;
    l.innerHTML = ch.map((m) => { const moje = m.a === me;
      return `<div class="es-chm${moje ? " me" : ""}"><div class="w">${moje ? "Ty" : h(m.a)} · ${h(rolaTxt(m.r, n))}</div><div class="mo">${h(kropki(m.t))}</div>${moje && ES.chMoje[m.t] ? `<div class="pl">„${h(ES.chMoje[m.t])}”</div>` : ""}</div>`; }).join("") || `<div class="es-small">Brak wiadomości.</div>`;
    if (dol || ES.chOpen) l.scrollTop = l.scrollHeight;
  }
  async function czatWyslij() {
    const i = q("#es-chi"), t = i.value, m = toMorse(t);
    if (!m || ES.chWys) return;
    ES.chWys = true; ES.chMoje[m] = t.trim().slice(0, 40); i.value = ""; q("#es-chv").textContent = "";
    try { const r = await api({ op: "czat", t: m }); if (r && r.ok && r.jest) aktualizuj(r); } catch (e) { tost("Nie udało się nadać – spróbuj jeszcze raz."); i.value = t; }
    ES.chWys = false;
  }
  function ramkaUstaw(zKrokiem) {
    if (!ES.ifr || !ES.ifr.contentWindow || !ES.gotRamka) return;
    ES.ifr.contentWindow.postMessage({ esc: 1, t: "ustaw", role: ES.role.map((j) => ROLE[j].k), aktor: ES.aktor, krok: zKrokiem ? ES.krok : 0 }, "*");
  }
  const ziarno = () => { let x = 2166136261; for (const c of String((ES.r && ES.r.t0) || 0) + "|" + ((ES.r && ES.r.d) || 0)) x = Math.imul(x ^ c.charCodeAt(0), 16777619); return x >>> 0; };   // każda drużyna ma inne zadania
  const kody = () => (window.ESC_KODY ? window.ESC_KODY(ziarno()) : []);
  function laduj(idx, krok) {
    clearTimeout(ES.zmiana); ES.zmiana = 0;
    ES.pokoj = idx; ES.krok = krok; ES.gotRamka = false;
    q(".es-ban").hidden = true; ES.ifr.hidden = false;
    ES.ifr.src = "escape/pokoj" + (idx + 1) + ".html?s=" + ziarno();
    q("#es-pok").textContent = `Pokój ${idx + 1}/5 · ${POKOJE[idx]}`;
  }
  function sync() {
    if (!ES.r || ES.r.faza !== "gra" || !ES.ifr) return;
    const i = ES.i;
    if (i >= KROKOW) {
      if (ES.pokoj !== 99) { ES.pokoj = 99; clearTimeout(ES.zmiana); ES.zmiana = 0; ES.ifr.hidden = true; }
      const b = q(".es-ban"); b.hidden = false;
      b.innerHTML = `<div><div style="font-size:54px">🏆</div><h2 style="color:var(--g)">SEJF OTWARTY! Operacja zakończona</h2><span class="es-big">${ES.pkt + (ES.bon ? PREMIA_CZAS : 0)} pkt</span>
        <p>Czas drużyny: <b>${mmss(ES.end)}</b>${ES.bon ? " · premia za czas +" + PREMIA_CZAS : ""}</p><p class="es-small">Poczekaj na pozostałe drużyny – prowadzący zakończy grę i pokaże raport.</p></div>`;
      return;
    }
    const idx = Math.min(4, Math.floor(i / 3)), krok = (i % 3) + 1;
    if (ES.pokoj === idx) {
      if (!ES.aktor && ES.krok !== krok && ES.gotRamka) ES.ifr.contentWindow.postMessage({ esc: 1, t: "idz", krok }, "*");
      ES.krok = krok; return;
    }
    if (ES.zmiana) return;
    if (ES.pokoj < 0 || ES.pokoj === 99) return laduj(idx, krok);
    const b = q(".es-ban"); b.hidden = false;
    b.innerHTML = `<div><div style="font-size:44px">🔓</div><h2 style="color:var(--g)">Pokój ${ES.pokoj + 1} ukończony</h2><span class="es-big">${h(kody()[ES.pokoj] || "")}</span><p class="es-small">Wchodzimy do pokoju ${idx + 1}: ${POKOJE[idx]}…</p></div>`;
    ES.zmiana = setTimeout(() => { ES.zmiana = 0; const j = Math.min(4, Math.floor(ES.i / 3)); laduj(j, (ES.i % 3) + 1); }, 3500);
  }
  function naWiad(ev) {
    if (!ES.ifr || ev.source !== ES.ifr.contentWindow) return;
    const m = ev.data; if (!m || !m.esc) return;
    if (m.t === "gotowy") { ES.gotRamka = true; ramkaUstaw(true); return; }
    if (!ES.aktor || !ES.r || ES.r.faza !== "gra" || ES.i >= KROKOW) return;
    if (m.t === "krok") {
      ES.i++; ES.pkt += 100;
      if (ES.i >= KROKOW) { ES.end = Math.round((teraz() - ES.r.t0) / 1000); ES.bon = ES.end <= ES.r.czas + ES.extra ? 1 : 0; }
      else ES.krok = (ES.i % 3) + 1;
      ES.doP = true; wyslij(); sync();
    } else if (m.t === "blad") { ES.pkt -= Math.abs(+m.p || 0); ES.b += Math.max(1, Math.min(10, +m.ile || 1)); ES.doP = true; wyslij(); }
    else if (m.t === "podp") { ES.pkt -= Math.abs(+m.p || 0); ES.pd++; ES.doP = true; wyslij(); }
    const e = q("#es-pkt"); if (e) e.textContent = "★ " + ES.pkt;
  }
  function mMoje() { return { k: ES.i, b: ES.b, pd: ES.pd, pkt: indyw({ k: ES.i, b: ES.b, pd: ES.pd }) }; }
  function wyslijM() {   // nie-Technik wysyła tylko swój wynik indywidualny
    const sig = [ES.i, ES.b, ES.pd].join("|"); if (sig === ES.msig) return; ES.msig = sig;
    api({ op: "postep", m: mMoje() }).catch(() => { ES.msig = ""; });
  }
  function wyslij(od) {   // Technik wysyła stan drużyny (z krótką zwłoką, żeby zebrać kilka zdarzeń)
    clearTimeout(ES.wt);
    ES.dirty = true;
    ES.wt = setTimeout(async () => {
      const d = { op: "postep", m: mMoje() };
      const zP = ES.aktor || ES.doP;   // po kroku rola mogła już przejść dalej – stan drużyny i tak trzeba zapisać
      if (zP) d.p = { i: ES.i, n: KROKOW, pkt: ES.pkt, b: ES.b, pd: ES.pd, end: ES.end, bon: ES.bon };
      try { const r = await api(d); if (r && r.ok) { ES.dirty = false; if (zP) ES.doP = false; ES.msig = [ES.i, ES.b, ES.pd].join("|"); if (r.jest) aktualizuj(r); } } catch (e) {}
    }, od ? 0 : 300);
  }
  function tyknij() {   // co 0,5 s: czas do końca i awaria
    if (!ES.r || !ES.ov) return;
    const cz = q("#es-cz");
    if (ES.r.faza === "gra" && cz) {
      const z = (ES.r.t0 + (ES.r.czas + ES.extra) * 1000 - teraz()) / 1000;
      cz.textContent = z > 0 ? "⏱ " + mmss(z) : "⏱ czas minął";
      cz.style.color = z <= 0 ? "var(--r)" : z < 120 ? "var(--a)" : "";
    }
    const aw = q(".es-awa");
    if (aw) {
      const z = Math.ceil((ES.awaria - Date.now()) / 1000);
      aw.hidden = !(z > 0);
      if (z > 0) aw.innerHTML = `<div><div style="font-size:50px">⚡</div><b>AWARIA ZASILANIA</b><p>Systemy wracają za ${z} s. Zastanówcie się wspólnie, co zrobicie dalej.</p></div>`;
    }
  }

  /* ---------- raport końcowy ---------- */
  function ocena(p) { for (const [prog, o] of (ES.ctx.skala || [])) if (p >= prog - 1e-9) return o; return "1"; }
  function raport(r) {
    const s = q(".es-kon"), rk = ranking(r.tab), moja = rk.find((x) => x.d === r.d);
    const m = r.m || mMoje(), suma = moja ? moja.suma : 0, pct = procent(m, suma);
    const sig = JSON.stringify([r.tab, r.m, r.d]); if (sig === ES.rapsig && s.dataset.b) return; ES.rapsig = sig;
    const zw = rk[0], med = ["🥇", "🥈", "🥉"], kol = [1, 0, 2];
    const tab = (v) => { q(".es-kon .es-v1").hidden = v !== 1; q(".es-kon .es-v2").hidden = v !== 2; q("#es-t1").classList.toggle("on", v === 1); q("#es-t2").classList.toggle("on", v === 2); };
    const akt = s.dataset.v ? +s.dataset.v : 1;
    s.dataset.b = 1;
    s.innerHTML = `<header><b>OPERACJA „CZARNY KRUK”</b><span class="es-pill">Koniec gry</span><span class="es-sp"></span><span class="es-pill">👤 ${h(ES.ctx.gracz.n)}</span></header>
<div class="es-main"><div class="es-card"><h2>Raport · Pułkownik Braniewski</h2><p>${zw ? `Misja zakończona. Najlepiej zadziałała drużyna <b>${h(zw.n)}</b> – ${zw.suma} pkt${zw.end ? " w " + mmss(zw.end) : ""}. Wróg został zneutralizowany, a Wasze akta trafiają do archiwum. Dobra robota, agenci.` : "Misja zakończona."}</p></div>
<div class="es-card"><h2>Podium drużyn</h2><div class="es-pod">${kol.filter((i) => rk[i]).map((i) => `<div class="p${i + 1}"><span class="m">${med[i]}</span><b>${h(rk[i].n)}</b>${rk[i].suma} pkt<br><span class="es-small">${rk[i].end ? mmss(rk[i].end) : "nie ukończyli (" + rk[i].i + "/" + KROKOW + ")"}</span></div>`).join("")}</div></div>
<div class="es-tabs"><button id="es-t1" class="on">Moje punkty</button><button id="es-t2">Drużyny</button></div>
<div class="es-card es-v1"><h2>${h(ES.ctx.gracz.n)} · ${h(r.dr ? rolaTxt(r.dr.rola, r.dr.sklad.length) : "")} · drużyna ${h(nazwaDr(r.d))}</h2>
<table><tr><td>Poprawne kroki drużyny (${m.k}/${KROKOW} × 10)</td><td class="n">${m.k * 10}</td></tr><tr><td>Błędy (${m.b} × −5)</td><td class="n">−${m.b * 5}</td></tr><tr><td>Podpowiedzi (${m.pd} × −5)</td><td class="n">−${m.pd * 5}</td></tr>
<tr><th>Punkty indywidualne</th><th class="n">${indyw(m)} / ${MAXI}</th></tr><tr><td>Punkty drużyny (${h(nazwaDr(r.d))})</td><td class="n">${suma}</td></tr></table>
<p>Wynik końcowy: <b>${pct}%</b> → ocena <span class="es-gr">${ocena(pct)}</span> <span class="es-small">(wynik = 70% indywidualne + 30% drużyna)</span></p></div>
<div class="es-card es-v2" hidden><h2>Wyniki drużyn</h2><table><tr><th>#</th><th>Drużyna</th><th class="n">Kroki</th><th class="n">Premia</th><th class="n">Razem</th><th class="n">Czas</th></tr>
${rk.map((x, i) => `<tr${x.d === r.d ? ' class="me"' : ""}><td>${i + 1}</td><td>${h(x.n)}</td><td class="n">${x.i}/${KROKOW}</td><td class="n">+${x.p.bon ? PREMIA_CZAS : 0}</td><td class="n">${x.suma}</td><td class="n">${x.end ? mmss(x.end) : "–"}</td></tr>`).join("")}</table></div></div>`;
    q("#es-t1").onclick = () => { s.dataset.v = 1; tab(1); };
    q("#es-t2").onclick = () => { s.dataset.v = 2; tab(2); };
    tab(akt);
  }

  window.ESCAPE = { toMorse, tyk, etok, ROLE, DRUZYNY, POKOJE, KROKOW, PREMIA_CZAS, nazwaDr, role, rolaTxt, indyw, sumaDr, procent, ranking, mmss };
})();
