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
  const poziomy = ["rekrut", "agent", "elita"];
  /* etap(...): składa misję; z(i) zwraca 6 zadań dla poziomu i */
  const etap = (o) => {
    const zad = {}; poziomy.forEach((l, i) => { zad[l] = o.z(i).map((x) => (typeof x === "function" ? x(i) : x)); });
    return { id: o.id, r: o.r, typ: "misja", losuj: 6, teczka: o.teczka, lekcja: o.lekcja, tytul: { det: o.tytul }, lekcje: o.lekcje, karta: o.karta, wstep: W(o.wstep), koniec: W(o.koniec), zadania: zad };
  };
  const prolog = (o) => ({ id: o.id, r: o.r, typ: "misja", lekcja: o.lekcja, tytul: { det: o.tytul }, bezPoziomu: true, lekcje: o.lekcje, wstep: W(o.wstep), koniec: W(o.koniec), zadania: { wszystkie: o.z } });
  window.BIURO = { Pr, N, K, Q, W, etap, prolog, SAVE, NOTE };
})();
