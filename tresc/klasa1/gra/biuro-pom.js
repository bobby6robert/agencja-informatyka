/* Pomocnik do budowy misji rozdziałów 4 i 5 (dokumenty, prezentacje, dane). Skraca zapis zadań:
   - kroki, podpowiedzi i spec mogą zależeć od poziomu (i = 0 rekrut, 1 agent, 2 elita):
     tekst zaczynający się od "@1 " dotyczy agenta i elity, "@2 " tylko elity; spec może być tablicą trzech obiektów.
   - Pr = zadanie z plikiem (praktyka), N = notatka (DOCX/TXT), K = sortowanie, Q = pytanie/para/kolejność. */
(function () {
  "use strict";
  const SAVE = "Zapisz plik na dysku i wgraj go tutaj.";
  const NOTE = "Zapisz notatkę jako <b>DOCX</b> lub <b>TXT</b> i wgraj plik. ⚠ Nie wpisuj w niej haseł ani prywatnych danych.";
  const W = (linie) => ({ det: linie, szp: linie, fan: linie, woj: linie, kas: linie, mun: linie });
  const filtr = (t, i) => { const m = /^@([12]) /.exec(t); if (!m) return t; return i >= +m[1] ? t.slice(3) : null; };
  const lista = (a, i) => (a || []).map((t) => filtr(t, i)).filter((t) => t != null);
  const tekst = (t, i) => (Array.isArray(t) ? t[i] : t);
  const Pr = (i, fab, q, kroki, spec, h, why, o = {}) => {
    const z = { typ: "praktyka", zawsze: true, pliki: o.plik ? [o.plik] : [], prog: o.prog || "program biurowy", fab, q, kroki: lista(kroki, i), spec: Array.isArray(spec) ? spec[i] : spec, h: lista(h, i), why };
    if (!o.plik) delete z.pliki, z.pliki = [];
    return z;
  };
  const N = (i, fab, q, kroki, slowa, h, why) => Pr(i, fab, q, lista(kroki, i).concat([NOTE]), { fmt: ["txt", "docx"], slowa: Array.isArray(slowa[0]) ? slowa[i] : slowa }, h, why, { prog: "edytor tekstu" });
  const K = (fab, q, el, kat, a, h, why) => ({ typ: "kat", zawsze: true, fab, q, el, kat, a, h, why });
  const Q = (z) => Object.assign({ zawsze: true }, z);
  /* etap(...): składa misję bez poziomów (jak grafika): z(1) to wersja dla wszystkich, ocena wg skali testów.
     Dodatkowe kroki z z(2) trafiają do etapu „dla chętnych” (opcja), który uczeń robi na swoim pliku z misji. */
  const etap = (o) => {
    const zrob = (i) => o.z(i).map((x) => (typeof x === "function" ? x(i) : x));
    const baza = zrob(1), wyzej = zrob(2), zapis = (k) => k === SAVE || k === NOTE;
    const dodatki = [];
    baza.forEach((z, n) => {
      const w = wyzej[n];
      if (z.typ !== "praktyka" || (z.kroki || []).includes(NOTE)) return;
      const nowe = w.kroki.filter((k) => !zapis(k) && !z.kroki.includes(k));
      if (!nowe.length) return;
      dodatki.push(Object.assign({}, w, { q: "Rozbuduj: " + w.q, kroki: ["Otwórz swój plik z zadania „" + z.q + "” z tej misji."].concat(nowe, [SAVE]) }));
    });
    const m = { id: o.id, r: o.r, typ: "misja", bezPoziomu: true, cwiczenia: true, zPodrecznika: true, teczka: o.teczka, lekcja: o.lekcja, tytul: { det: o.tytul }, lekcje: o.lekcje, karta: o.karta, wstep: W(o.wstep), koniec: W(o.koniec), zadania: { wszystkie: baza } };
    if (!dodatki.length) return [m];
    return [m, { id: o.id + "e", r: o.r, typ: "misja", opcja: true, bezPoziomu: true, cwiczenia: true, zPodrecznika: true, rodzic: o.id, lekcja: "Dla chętnych · " + o.tytul, tytul: { det: "Dla chętnych – " + o.tytul }, lekcje: o.lekcje,
      wstep: W([["s", "To zadania nieobowiązkowe, do oceny celującej. Rozbudujcie swoje pliki z misji."]]), koniec: W([["s", "Świetna robota ponad plan."]]), zadania: { wszystkie: dodatki } }];
  };
  const prolog = (o) => ({ id: o.id, r: o.r, typ: "misja", lekcja: o.lekcja, tytul: { det: o.tytul }, bezPoziomu: true, lekcje: o.lekcje, wstep: W(o.wstep), koniec: W(o.koniec), zadania: { wszystkie: o.z } });
  window.BIURO = { Pr, N, K, Q, W, etap, prolog, SAVE, NOTE };
})();
