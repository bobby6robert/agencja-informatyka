/* Teczki rozdziału 3 „Człowiek a technologia” – ten sam format co teczki-grafika.js (t, kr, min, sl, n, pyt, odp, u, ob).
   Treść na podstawie lekcji k34–k50 podręcznika. Obrazki: window.OBR_GRAF (dopisywane tutaj), powiązanie z kartą przez MAPA na końcu. */
(function () {
  "use strict";
  const A = "var(--akc,#fca311)", B = "var(--akc2,#4cc9f0)", L = "rgba(255,255,255,.4)", P = "rgba(255,255,255,.08)";
  const svg = (h, w = 360, wys = 170) => `<svg viewBox="0 0 ${w} ${wys}" role="img" aria-hidden="true" style="width:100%;max-width:520px;height:auto;display:block;margin:8px auto" font-family="inherit" font-size="13" fill="currentColor">${h}</svg>`;
  const r = (x, y, w, h, o = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${P}" stroke="${L}" ${o}/>`;
  const tl = (x, y, t, o = "") => `<text x="${x}" y="${y}" ${o}>${t}</text>`;
  const O = (window.OBR_GRAF = window.OBR_GRAF || {});

  O.r3_vrar = svg(
    r(15, 25, 150, 100) + `<ellipse cx="90" cy="75" rx="52" ry="22" fill="none" stroke="${A}" stroke-width="3"/><circle cx="72" cy="75" r="9" fill="${A}"/><circle cx="108" cy="75" r="9" fill="${A}"/>` +
    tl(90, 18, "VR – cały świat z komputera", 'text-anchor="middle" font-weight="700" font-size="12"') + tl(90, 145, "gogle, nic z pokoju", 'text-anchor="middle" font-size="11"') +
    r(195, 25, 150, 100) + `<rect x="235" y="40" width="70" height="70" rx="8" fill="none" stroke="${B}" stroke-width="3"/><path d="M245 100l15-28 12 18 10-12 18 22z" fill="${B}" opacity=".5"/><circle cx="288" cy="58" r="6" fill="${A}"/><text x="262" y="92" fill="${A}" font-size="12" font-weight="700">+ opis</text>` +
    tl(270, 18, "AR – obraz z kamery + grafika", 'text-anchor="middle" font-weight="700" font-size="12"') + tl(270, 145, "telefon, okulary, widać pokój", 'text-anchor="middle" font-size="11"'));

  O.r3_chmura = svg(
    [[20, "laptop"], [20 + 0, ""]].slice(0, 1).map(() => r(15, 20, 70, 45) + tl(50, 48, "laptop", 'text-anchor="middle" font-size="12"')).join("") +
    r(15, 100, 70, 45) + tl(50, 128, "telefon", 'text-anchor="middle" font-size="12"') +
    `<path d="M175 75a28 28 0 0 1 8-54 36 36 0 0 1 68 8 26 26 0 0 1-4 46z" fill="${P}" stroke="${B}" stroke-width="3" transform="translate(0 28)"/>` +
    tl(212, 82, "CHMURA", 'text-anchor="middle" font-weight="700" fill="' + B + '"') + tl(212, 98, "przez Internet", 'text-anchor="middle" font-size="11"') +
    `<path d="M88 42L170 72M88 122L170 95" stroke="${A}" stroke-width="2" stroke-dasharray="5 4"/>` +
    [0, 1, 2].map((i) => r(290, 25 + i * 42, 55, 34) + `<circle cx="302" cy="${42 + i * 42}" r="3" fill="${A}"/>`).join("") + tl(318, 160, "serwery", 'text-anchor="middle" font-size="11"') + `<path d="M255 85L288 70" stroke="${A}" stroke-width="2" stroke-dasharray="5 4"/>`);

  O.r3_ai = svg(
    r(10, 50, 85, 70) + tl(52, 80, "DANE", 'text-anchor="middle" font-weight="700"') + tl(52, 100, "big data", 'text-anchor="middle" font-size="11"') +
    `<path d="M98 85h38" stroke="${A}" stroke-width="3"/><path d="M136 85l-8-6v12z" fill="${A}"/>` +
    r(140, 35, 100, 100, `stroke="${B}"`) + [0, 1, 2].map((i) => `<circle cx="165" cy="${60 + i * 28}" r="7" fill="${B}"/><circle cx="215" cy="${74 + i * 22 - 10}" r="7" fill="${B}"/>`).join("") + `<path d="M172 60L208 64M172 88L208 86M172 116L208 108" stroke="${L}"/>` +
    tl(190, 28, "uczenie maszynowe", 'text-anchor="middle" font-size="11" font-weight="700"') +
    `<path d="M243 85h38" stroke="${A}" stroke-width="3"/><path d="M281 85l-8-6v12z" fill="${A}"/>` +
    r(285, 50, 70, 70) + tl(320, 80, "WYNIK", 'text-anchor="middle" font-weight="700"') + tl(320, 100, "rozpoznaje, pisze", 'text-anchor="middle" font-size="10"'));

  O.r3_auto = svg(
    tl(180, 18, "Poziomy autonomii samochodu (0–5)", 'text-anchor="middle" font-weight="700" font-size="12"') +
    [0, 1, 2, 3, 4, 5].map((i) => `<rect x="${20 + i * 55}" y="${115 - i * 18}" width="45" height="${i * 18 + 10}" rx="4" fill="${i === 3 ? A : P}" stroke="${L}"/>` + tl(42 + i * 55, 140, String(i), 'text-anchor="middle" font-weight="700"')).join("") +
    tl(185, 62, "3 = jedzie sam na wyznaczonych drogach,", 'font-size="11"') + tl(185, 77, "ale kierowca musi być gotowy przejąć", 'font-size="11"'));

  O.r3_druk3d = svg(
    `<rect x="70" y="20" width="80" height="12" rx="3" fill="${B}"/><path d="M110 32v14" stroke="${B}" stroke-width="3"/>` +
    [0, 1, 2, 3, 4, 5].map((i) => `<rect x="${72 + i * 2}" y="${48 + (5 - i) * 12 + 18}" width="${76 - i * 4}" height="10" rx="2" fill="${A}" opacity="${0.5 + i * 0.1}"/>`).join("") +
    tl(110, 160, "warstwa po warstwie", 'text-anchor="middle" font-size="11"') +
    `<path d="M170 100h40" stroke="${L}" stroke-width="3"/><path d="M210 100l-8-6v12z" fill="${L}"/>` +
    r(225, 55, 110, 90) + tl(280, 85, "model 3D", 'text-anchor="middle" font-weight="700"') + tl(280, 104, "→ wydruk:", 'text-anchor="middle" font-size="11"') + tl(280, 122, "prototyp, część,", 'text-anchor="middle" font-size="11"') + tl(280, 136, "proteza, zabawka", 'text-anchor="middle" font-size="11"'));

  O.r3_zagrozenia = svg(
    [["Prywatność", "aplikacja zna za dużo", 15, 15], ["Fałszywe informacje", "nie sprawdzasz źródła", 190, 15], ["Wykluczenie cyfrowe", "ktoś zostaje z tyłu", 15, 95], ["Zdrowie", "ekran, choroba symulatorowa", 190, 95]].map(([a, b, x, y]) =>
      r(x, y, 155, 65) + tl(x + 10, y + 27, a, `font-weight="700" fill="${A}" font-size="12"`) + tl(x + 10, y + 47, b, 'font-size="11"')).join(""));

  /* teczki */
  Object.assign(window.TECZKI = window.TECZKI || {}, {
    "nowe-tech": [
      { t: "VR i AR: dwa światy", kr: "Rzeczywistość", min: 2, sl: "vr|ar\\b|wirtual|rozszerzon|gogl|choroba symulator|nawigac|fobi",
        n: ["Przez ostatnie lata świat wirtualny i prawdziwy coraz mocniej się przenikają. Widać to w grach, w medycynie, w sklepach i w telefonie, który pokazuje drogę.",
          "<b>Wirtualna rzeczywistość (VR)</b> to cały obraz stworzony przez komputer: przedmioty, przestrzeń i zdarzenia. Zakładasz gogle i nie widzisz pokoju.",
          "<b>Rozszerzona rzeczywistość (AR)</b> łączy prawdziwy świat z grafiką komputera. Zwykle bierze obraz z kamery i nakłada na niego opis albo model 3D.",
          "Zastosowania: leczenie fobii (stopniowe oswajanie lęku), medycyna (model 3D ciała przed operacją), turystyka (opisy zabytków na ekranie), edukacja (bezpieczne laboratoria).",
          "Uwaga na zdrowie: nudności i zawroty głowy po goglach to <b>choroba symulatorowa</b>. Wtedy ogranicz czas korzystania."],
        pyt: "Aplikacja pokazuje na ekranie telefonu, z kamery, opis zabytku. Czy to VR, czy AR?",
        odp: "AR: obraz z prawdziwej kamery plus grafika dodana przez komputer. W VR cały obraz jest wygenerowany.",
        u: ["<b>VR</b> – cały świat stworzony przez komputer.", "<b>AR</b> – świat prawdziwy z nałożoną grafiką.", "Za długo w goglach? Możliwa <b>choroba symulatorowa</b>."] },
      { t: "Chmura obliczeniowa i Internet rzeczy", kr: "Chmura", min: 2, sl: "chmur|serwer|centrum|iot|internet rzeczy|google workspace|microsoft 365|przechowyw|wsp\\w*tworz",
        n: ["Gromadzimy coraz więcej danych i musimy je gdzieś trzymać. Coraz częściej robimy to w <b>chmurze obliczeniowej</b>.",
          "Chmura to usługa: dostajesz przez Internet miejsce na dane i moc obliczeniową cudzych komputerów. Stoją one w wielkich centrach danych, w których pracują tysiące serwerów.",
          "Wiele usług jest za darmo. Gdy potrzebujesz więcej miejsca albo funkcji, płacisz. Firmy chętnie wynajmują chmurę zamiast budować własną infrastrukturę.",
          "Przykłady: Microsoft 365 i Google Workspace, w których kilka osób pracuje nad jednym dokumentem naraz.",
          "<b>Internet rzeczy (IoT)</b> to sieć połączonych urządzeń, które zbierają dane i wymieniają je między sobą, np. inteligentny dom albo czujniki na polu."],
        pyt: "Dwie osoby edytują ten sam dokument jednocześnie z różnych domów. Co to umożliwia?",
        odp: "Chmura: dokument leży na serwerach w Internecie, a nie na dysku jednego komputera.",
        u: ["<b>Chmura</b> – dane i moc obliczeniowa dostępne przez Internet.", "Stoi na <b>serwerach</b> w wielkich centrach danych.", "<b>IoT</b> – połączone urządzenia wymieniające dane."] },
      { t: "Sztuczna inteligencja", kr: "AI", min: 2, sl: "sztuczn|inteligencj|\\bai\\b|uczenie maszyn|big data|dane|rozpoznaw|asystent",
        n: ["<b>Sztuczna inteligencja (AI)</b> to programy, które wykonują trudne zadania wymagające inteligencji, gdyby robił to człowiek.",
          "Jej cecha charakterystyczna: <b>uczy się</b>. Ten proces nazywa się <b>uczeniem maszynowym</b>. Program dostaje przykłady i sam znajduje w nich prawidłowości.",
          "Żeby działała dobrze, potrzebuje trzech rzeczy: bardzo dużo danych (<b>big data</b>), mocy obliczeniowej do ich analizy oraz sprzętu i oprogramowania. Moc i miejsce na dane często daje chmura.",
          "Zastosowania: rozpoznawanie obrazu i mowy, wirtualni asystenci, tłumaczenia, rekomendacje filmów, pomoc w diagnozie lekarza.",
          "AI może się mylić. To, co pokaże, trzeba sprawdzić, zanim uznasz to za prawdę."],
        pyt: "Dlaczego sztuczna inteligencja bez ogromnej ilości danych działa słabo?",
        odp: "Uczy się na przykładach. Im mniej danych, tym mniej prawidłowości znajdzie i tym częściej się pomyli.",
        u: ["<b>AI</b> – programy wykonujące zadania wymagające inteligencji.", "Zdolność uczenia się = <b>uczenie maszynowe</b>.", "Potrzebuje <b>danych (big data)</b> i dużej mocy obliczeniowej.", "Jej odpowiedzi trzeba sprawdzać."] },
      { t: "Automatyzacja i roboty", kr: "Roboty", min: 2, sl: "automatyz|robot|autonomi|samochód|stanowisk|zawód|fabryk",
        n: ["Maszyny od dawna pomagają człowiekowi przy ciężkiej i nudnej pracy oraz obniżają koszty. Od początku ludzie pytali: czy przez to stracimy pracę?",
          "Dotąd automatyzacja zwykle nie odbierała pracy, tylko <b>zamieniała stanowiska</b>: jedne znikały, a pojawiały się inne, np. serwis i produkcja maszyn.",
          "Roboty spotkasz w nauce (kosmos, dno oceanu), wojsku (rozbrajanie bomb), przemyśle, ochronie zdrowia, rolnictwie i edukacji. Kupisz u nich bilet, a w restauracji złożysz zamówienie.",
          "Samochody mają <b>pięć poziomów autonomii</b>. Na trzecim kierowca może na wyznaczonych drogach nie prowadzić, ale musi być gotowy przejąć kierownicę.",
          "Zwykłe podanie kubka wody to dla robota wyzwanie: trzeba ustalić, z jaką siłą go chwycić i podnieść."],
        pyt: "Czy automatyzacja musi oznaczać, że ludzie zostaną bez pracy? Podaj argument.",
        odp: "Nie musi. Dotąd jedne stanowiska zastępowano innymi (np. serwisanci i producenci maszyn), ale trzeba się uczyć nowych umiejętności.",
        u: ["Automatyzacja <b>zmienia stanowiska</b>, nie tylko je odbiera.", "Roboty działają w nauce, przemyśle, medycynie, rolnictwie.", "Samochód ma <b>5 poziomów autonomii</b>; na 3. kierowca musi być gotowy przejąć."] },
      { t: "Druk 3D", kr: "Druk 3D", min: 1.5, sl: "druk 3d|drukark|prototyp|warstw|proteza|model",
        n: ["<b>Drukarki 3D</b> tanieją i coraz częściej stoją w szkołach i domach. Drukują modele i prototypy, czasem nawet z materiałów jadalnych.",
          "Przedmiot powstaje <b>warstwa po warstwie</b> według modelu 3D przygotowanego w komputerze.",
          "Najbardziej przydają się inżynierom i projektantom, którzy tanio i szybko testują swoje pomysły. W medycynie drukuje się np. protezy i modele narządów do planowania operacji."],
        pyt: "Dlaczego inżynier drukuje prototyp zamiast od razu robić drogie narzędzia do produkcji?",
        odp: "Tańszy i szybszy test: błędy poprawia w modelu, zanim wyda pieniądze na produkcję.",
        u: ["Druk 3D = budowanie przedmiotu <b>warstwa po warstwie</b>.", "Wzorem jest <b>model 3D</b> z komputera.", "Używa się go do prototypów, protez, modeli."] },
      { t: "Zagrożenia rozwoju technologii", kr: "Zagrożenia", min: 2, sl: "zagroż|prywatn|uprawnieni|wiarygodn|wykluczen|zdrow|uzależni|źródł|dane osobowe",
        n: ["Technologia pomaga, ale można jej użyć też źle, a czasem zmienia nas samych i nasze przyzwyczajenia. Gdy znasz zagrożenia, łatwiej się bronisz.",
          "<b>Prywatność.</b> Aplikacja z zbyt szerokimi uprawnieniami pozna twoje zwyczaje, znajomych i miejsca, w których bywasz. Dawaj tylko te uprawnienia, które są potrzebne.",
          "<b>Niesprawdzone informacje.</b> Sprawdzaj dane w kilku miejscach i oceniaj wiarygodność źródła, inaczej łatwo paść ofiarą oszustwa lub manipulacji.",
          "<b>Wykluczenie cyfrowe.</b> Dotyczy starszych osób i słabiej rozwiniętych krajów. Automatyzacja i AI zmieniają też rynek pracy.",
          "<b>Zdrowie.</b> Zbyt dużo czasu przed ekranem, uzależnienie od telefonu i choroba symulatorowa po goglach."],
        pyt: "Gra na telefonie prosi o dostęp do twoich zdjęć i kontaktów. Co robisz i dlaczego?",
        odp: "Nie zgadzam się, bo gra nie potrzebuje tych danych. Zbyt szerokie uprawnienia pozwalają poznać prywatne życie.",
        u: ["Dawaj aplikacjom <b>tylko potrzebne uprawnienia</b>.", "Informacje <b>sprawdzaj w kilku źródłach</b>.", "<b>Wykluczenie cyfrowe</b> to zagrożenie społeczne.", "Dbaj o <b>zdrowie</b>: przerwy od ekranu."] }
    ]
  });

  const MAPA = { "nowe-tech|VR i AR: dwa światy": "r3_vrar", "nowe-tech|Chmura obliczeniowa i Internet rzeczy": "r3_chmura", "nowe-tech|Sztuczna inteligencja": "r3_ai",
    "nowe-tech|Automatyzacja i roboty": "r3_auto", "nowe-tech|Druk 3D": "r3_druk3d", "nowe-tech|Zagrożenia rozwoju technologii": "r3_zagrozenia" };
  Object.keys(MAPA).forEach((k) => { const [id, tyt] = k.split("|"), c = ((window.TECZKI || {})[id] || []).find((x) => x.t === tyt); if (c) c.ob = MAPA[k]; });
})();
