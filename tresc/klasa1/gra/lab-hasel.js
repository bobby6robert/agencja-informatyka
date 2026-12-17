/* AGENCJA – laboratorium haseł (typ zadania "labhaslo").
   Uczeń dostaje dwa słowa i krok po kroku zmienia hasło (wielkie litery, podmiany a→@ / o→0, cyfry, znak, trzecie słowo).
   Po każdym kroku widzi, jak zmienia się szacowany czas złamania w dwóch scenariuszach:
   – zgadywanie wszystkich kombinacji (brute force) – tu każdy rodzaj znaku bardzo „puchnie”,
   – atak słownikowy (haker zna popularne słowa i typowe sztuczki) – tu podmiany prawie nic nie dają, a trzecie słowo bardzo dużo.
   Liczby to uproszczone szacunki dydaktyczne (10 mld prób na sekundę). Hasło nigdzie nie jest zapisywane ani wysyłane. */
(function () {
  "use strict";
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const PR = 1e10, SLOWNIK = 20000, SPEC = "!@#$%^&*?.-_+=";
  const wielka = (w) => w.charAt(0).toUpperCase() + w.slice(1);
  const podmien = (t) => t.replace(/a/g, "@").replace(/o/g, "0");

  const czas = (s) => {
    if (s < 1) return "ułamek sekundy";
    if (s < 60) return `${Math.round(s)} s`;
    if (s < 3600) return `${Math.round(s / 60)} min`;
    if (s < 86400) return `${Math.round(s / 3600)} godz.`;
    if (s < 86400 * 365) return `${Math.round(s / 86400)} dni`;
    const l = s / (86400 * 365);
    if (l < 1000) { const n = Math.round(l), u = n % 10, d = n % 100; return n === 1 ? "1 rok" : `${n} ${u >= 2 && u <= 4 && !(d >= 12 && d <= 14) ? "lata" : "lat"}`; }
    if (l < 1e6) return "tysiące lat";
    if (l < 1e9) return "miliony lat";
    return "miliardy lat";
  };
  const kolor = (s) => s < 3600 ? "lh-zle" : s < 86400 * 365 ? "lh-sr" : "lh-ok";

  /* model hasła: co wiemy o jego budowie (liczone z kroków, nie z parsowania tekstu) */
  function szacuj(m) {
    let pula = 26; if (m.wielkie) pula += 26; if (m.cyfry) pula += 10; if (m.spec) pula += 14 + 18;   // znaki specjalne i podmiany: do puli dodajemy wszystkie
    if (!m.wielkie && !m.cyfry && !m.spec && m.pod) pula += 10 + 32;   // podmiany wprowadzają cyfry i symbole
    if (m.pod && !m.spec && !m.cyfry) pula = Math.max(pula, 26 + (m.wielkie ? 26 : 0) + 10 + 32);
    const brute = (Math.pow(pula, m.dl) / 2) / PR;
    const slownik = (Math.pow(SLOWNIK, m.slow) * Math.pow(2, m.wielkie ? m.slow : 0) * Math.pow(2, m.pod) * Math.pow(10, m.cyfry) * (m.spec ? 10 : 1)) / 2 / PR;
    return { brute, slownik };
  }

  function krokiDla(z) {
    const [a, b] = z.slowa;
    return [
      { zad: `Zacznij <b>każde słowo wielką literą</b>.`, ok: (h, t) => t === wielka(a) + wielka(b), wzor: wielka(a) + wielka(b), pod: "Tylko pierwsze litery obu słów mają być wielkie, nic nie dodawaj.", m: (m) => (m.wielkie = true) },
      { zad: `Zamień <b>a na @</b> oraz <b>o na 0</b> (zero) w całym haśle.`, ok: (h, t) => t === podmien(h), wzor: null, pod: "Przepisz hasło i w każdym miejscu, gdzie była mała litera a, wpisz @, a w miejscu małej litery o – cyfrę 0.", m: (m, h) => { m.pod = (h.match(/[ao]/g) || []).length; } },
      { zad: `Dopisz na końcu <b>dwie dowolne cyfry</b> (nie datę urodzenia!).`, ok: (h, t) => t.indexOf(h) === 0 && /^\d{2}$/.test(t.slice(h.length)), pod: "Zostaw hasło bez zmian i dopisz na końcu dokładnie dwie cyfry.", m: (m) => { m.cyfry = 2; } },
      { zad: `Dopisz na końcu <b>jeden znak specjalny</b>, np. ! albo #.`, ok: (h, t) => t.indexOf(h) === 0 && t.length === h.length + 1 && SPEC.indexOf(t.slice(-1)) >= 0, pod: "Dopisz jeden z znaków: " + SPEC.split("").join(" "), m: (m) => { m.spec = true; } },
      { zad: `Dopisz na końcu <b>trzecie słowo</b> (co najmniej 4 litery, dowolne).`, ok: (h, t) => t.indexOf(h) === 0 && /^[A-Za-ząćęłńóśźżĄĆĘŁŃÓŚŹŻ]{4,}$/.test(t.slice(h.length)), pod: "Dopisz słowo z samych liter, minimum 4 znaki.", m: (m) => { m.slow += 1; } }
    ];
  }

  function stanPocz(z) {
    const t = z.slowa[0] + z.slowa[1];
    return { lh: { hist: [{ t, opis: "Dwa proste słowa", m: { dl: t.length, slow: 2, wielkie: false, pod: 0, cyfry: 0, spec: false } }], odp: null } };
  }

  function wiersze(hist) {
    return hist.map((h, i) => {
      const s = szacuj(h.m);
      return `<tr><td>${i + 1}</td><td class="lh-t">${esc(h.t)}</td><td><small>${esc(h.opis)}</small></td>
        <td class="${kolor(s.brute)}">${czas(s.brute)}</td><td class="${kolor(s.slownik)}">${czas(s.slownik)}</td></tr>`;
    }).join("");
  }

  function html(z, stan) {
    if (!stan.lh) Object.assign(stan, stanPocz(z));
    return `<div class="lh"></div>`;
  }

  function zdarzenia(w, z, stan, czyKoniec) {
    const kroki = krokiDla(z), box = w.querySelector(".lh"); if (!box) return;
    const rys = () => {
      const L = stan.lh, k = L.hist.length - 1, ost = L.hist[L.hist.length - 1], koniec = k >= kroki.length;
      box.innerHTML = `<p class="mala">Słowa: <b>${esc(z.slowa[0])}</b> i <b>${esc(z.slowa[1])}</b>. Zmieniaj hasło krok po kroku i patrz, ile czasu potrzebuje komputer, żeby je złamać.
        <br>⚠ Nie wpisuj tu swojego prawdziwego hasła – to tylko ćwiczenie, nic nie jest zapisywane.</p>
        <table class="lh-tab"><tr><th>#</th><th>hasło</th><th>co zrobiłeś</th><th>zgadywanie wszystkich kombinacji</th><th>atak słownikowy</th></tr>${wiersze(L.hist)}</table>
        ${!koniec ? `<div class="lh-krok"><p><b>Krok ${k + 1}/${kroki.length}:</b> ${kroki[k].zad}</p>
          <p class="mala">Poprzednie hasło: <code>${esc(ost.t)}</code></p>
          <input class="wpis lh-in" autocomplete="off" spellcheck="false" placeholder="wpisz nowe hasło"> <button class="drugi" data-lhok>Zastosuj ▸</button>
          <div class="lh-kom mala" aria-live="polite"></div></div>`
          : `<div class="lh-pyt"><p class="mala"><b>Zgadywanie wszystkich kombinacji</b> sprawdza po kolei każdy możliwy ciąg znaków. <b>Atak słownikowy</b> działa sprytniej: haker zna popularne słowa i wszystkie typowe sztuczki (wielka litera na początku, a→@, o→0, cyfry i wykrzyknik na końcu), więc sprawdza je w pierwszej kolejności.</p>
          <p><b>Który krok najbardziej wydłużył czas złamania w ataku słownikowym?</b></p>
          ${["Wielkie litery na początku słów", "Zamiana a→@ i o→0", "Dwie cyfry na końcu", "Trzecie słowo"].map((t, i) => `<button class="opcja${L.odp === i ? " wybrana" : ""}" data-lq="${i}" aria-pressed="${L.odp === i}">${esc(t)}</button>`).join("")}</div>`}`;
      const wp = box.querySelector(".lh-in"), ok = box.querySelector("[data-lhok]"), kom = box.querySelector(".lh-kom");
      if (ok) {
        const zast = () => {
          if (czyKoniec()) return; const t = wp.value;
          if (!t) { kom.textContent = "Wpisz hasło."; return; }
          if (!kroki[k].ok(ost.t, t)) { kom.innerHTML = `✖ To nie to. ${esc(kroki[k].pod)}`; return; }
          const m = Object.assign({}, ost.m); kroki[k].m(m, ost.t); m.dl = t.length;
          L.hist.push({ t, opis: kroki[k].zad.replace(/<[^>]+>/g, "").replace(/\s*\(.*$/, "").replace(/^(.{40}).*$/, "$1…"), m }); rys();
          const nowy = box.querySelector(".lh-in"); if (nowy) nowy.focus();
        };
        ok.onclick = zast; wp.onkeydown = (ev) => { if (ev.key === "Enter") { ev.preventDefault(); zast(); } };
        wp.focus();
      }
      box.querySelectorAll("[data-lq]").forEach((b) => (b.onclick = () => { if (czyKoniec()) return; L.odp = +b.dataset.lq; rys(); }));
    };
    rys();
  }

  /* ocena: 1 = dobra odpowiedź na pytanie końcowe (trzecie słowo); wcześniej trzeba przejść wszystkie kroki */
  function ocena(z, stan) {
    const L = stan.lh, n = krokiDla(z).length;
    if (!L || L.hist.length - 1 < n) return { blad: "Najpierw wykonaj wszystkie kroki hasła." };
    if (L.odp == null) return { blad: "Odpowiedz na pytanie końcowe." };
    return { ok: L.odp === 3 };
  }
  function pokaz(w, stan) {
    const L = stan.lh; w.querySelectorAll("[data-lq]").forEach((b) => { b.disabled = true; b.classList.remove("wybrana"); if (+b.dataset.lq === 3) b.classList.add("dobra"); else if (+b.dataset.lq === L.odp) b.classList.add("zla"); });
  }

  window.LABHASLO = { html, zdarzenia, ocena, pokaz, szacuj, czas };
})();
