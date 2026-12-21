/* Teczki rozdziału 3, misje r3-m2…m6 (społeczeństwo w Internecie, tożsamość, cyberbezpieczeństwo).
   Format jak teczki-r3.js. Treść na podstawie lekcji k39–k50 podręcznika. Ładować PO obrazki-grafika.js i teczki-r3.js. */
(function () {
  "use strict";
  const A = "var(--akc,#fca311)", B = "var(--akc2,#4cc9f0)", L = "rgba(255,255,255,.4)", P = "rgba(255,255,255,.08)";
  const svg = (h, w = 360, wys = 170) => `<svg viewBox="0 0 ${w} ${wys}" role="img" aria-hidden="true" style="width:100%;max-width:520px;height:auto;display:block;margin:8px auto" font-family="inherit" font-size="13" fill="currentColor">${h}</svg>`;
  const r = (x, y, w, h, o = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${P}" stroke="${L}" ${o}/>`;
  const tl = (x, y, t, o = "") => `<text x="${x}" y="${y}" ${o}>${t}</text>`;
  const sr = (x, y, t, o = "") => tl(x, y, t, 'text-anchor="middle" ' + o);
  const ar = (x1, y, x2) => `<path d="M${x1} ${y}H${x2}" stroke="${A}" stroke-width="3"/><path d="M${x2} ${y}l-8-6v12z" fill="${A}"/>`;
  const O = (window.OBR_GRAF = window.OBR_GRAF || {});

  /* ---------- obrazki ---------- */
  O.r3b_zdalna = svg(
    [[15, "Ala"], [145, "Bartek"], [275, "Celina"]].map(([x, n]) => r(x, 20, 70, 50) + `<circle cx="${x + 35}" cy="38" r="9" fill="${B}"/><path d="M${x + 20} 62a15 12 0 0 1 30 0z" fill="${B}"/>` + sr(x + 35, 88, n, 'font-size="11"')).join("") +
    `<path d="M50 72L180 118M180 72V118M310 72L180 118" stroke="${A}" stroke-width="2" stroke-dasharray="5 4"/>` +
    r(110, 118, 140, 40, `stroke="${A}"`) + sr(180, 143, "wspólny dokument / spotkanie", 'font-weight="700" font-size="12"'));

  O.r3b_eusluga = svg(
    r(10, 40, 100, 90) + sr(60, 70, "usługobiorca", 'font-weight="700" font-size="12"') + sr(60, 92, "ja: konto,", 'font-size="11"') + sr(60, 108, "hasło + kod 2FA", 'font-size="11"') +
    ar(114, 70, 240) + sr(177, 62, "dane, pytanie", 'font-size="11"') + `<path d="M240 100H116" stroke="${B}" stroke-width="3"/><path d="M116 100l8-6v12z" fill="${B}"/>` + sr(177, 120, "odpowiedź komputera", 'font-size="11"') +
    r(244, 40, 106, 90, `stroke="${B}"`) + sr(297, 70, "usługodawca", 'font-weight="700" font-size="12"') + sr(297, 92, "sklep, bank,", 'font-size="11"') + sr(297, 108, "urząd, lekarz", 'font-size="11"'));

  O.r3b_szukanie = svg(
    r(10, 14, 340, 34) + `<circle cx="28" cy="31" r="7" fill="none" stroke="${A}" stroke-width="2"/><path d="M33 36l6 6" stroke="${A}" stroke-width="2"/>` + tl(46, 36, 'site:gov.pl "prawo jazdy" -plastyczny', 'font-size="12" font-family="monospace"') +
    [["\" \"", "dokładna fraza"], ["site:", "tylko ta strona"], ["-", "bez tego słowa"], ["filetype:", "typ pliku, np. pdf"]].map(([o, t], i) => tl(20, 76 + i * 24, o, `font-family="monospace" font-weight="700" fill="${A}"`) + tl(110, 76 + i * 24, t, 'font-size="12"')).join(""));

  O.r3b_zrodla = svg(
    r(10, 20, 160, 130, `stroke="#4caf50"`) + sr(90, 42, "Raczej wiarygodne", 'font-weight="700" font-size="12" fill="#4caf50"') + ["BIP i domena .gov", "strony szkół, uczelni", "bank, znana firma", "kilka niezależnych źródeł"].map((t, i) => tl(22, 70 + i * 24, "✓ " + t, 'font-size="11"')).join("") +
    r(190, 20, 160, 130, `stroke="#f44336"`) + sr(270, 42, "Uważaj", 'font-weight="700" font-size="12" fill="#f44336"') + ["brak autora i daty", "krzykliwy nagłówek", "samo „podobno”", "tylko jedno źródło"].map((t, i) => tl(202, 70 + i * 24, "✗ " + t, 'font-size="11"')).join(""));

  O.r3b_autorskie = svg(
    r(10, 14, 340, 34, `stroke="${A}"`) + sr(180, 36, "UTWÓR – chroniony od chwili ustalenia", 'font-weight="700" font-size="12"') +
    r(10, 62, 165, 52) + sr(92, 82, "prawa osobiste", 'font-weight="700" font-size="12"') + sr(92, 100, "podpis, nienaruszalność (nie do sprzedaży)", 'font-size="9"') +
    r(185, 62, 165, 52) + sr(267, 82, "prawa majątkowe", 'font-weight="700" font-size="12"') + sr(267, 100, "można sprzedać lub udzielić licencji", 'font-size="9"') +
    r(10, 126, 108, 34) + sr(64, 148, "licencja CC", 'font-size="12"') + r(126, 126, 108, 34) + sr(180, 148, "cytat + źródło", 'font-size="12"') + r(242, 126, 108, 34) + sr(296, 148, "domena publ. 70 lat", 'font-size="11"'));

  O.r3b_tozsamosc = svg(
    `<circle cx="80" cy="60" r="26" fill="${B}" opacity=".6"/><path d="M40 130a40 34 0 0 1 80 0z" fill="${B}" opacity=".6"/>` + sr(80, 152, "ja naprawdę", 'font-size="11"') +
    ar(130, 80, 190) +
    ["posty", "zdjęcia", "komentarze", "hasztagi", "lokalizacje"].map((t, i) => r(200, 12 + i * 31, 150, 26, `stroke="${A}"`) + sr(275, 30 + i * 31, t, 'font-size="12"')).join("") + sr(160, 70, "to widać", 'font-size="10"'));

  O.r3b_rodo = svg(
    r(10, 20, 150, 130) + sr(85, 42, "dane osobowe", 'font-weight="700" font-size="12" fill="' + A + '"') + ["imię i nazwisko", "PESEL, zdjęcie", "lokalizacja", "identyfikator online"].map((t, i) => tl(24, 70 + i * 24, "• " + t, 'font-size="11"')).join("") +
    r(190, 20, 160, 130, `stroke="${B}"`) + sr(270, 42, "RODO: twoje prawa", 'font-weight="700" font-size="12" fill="' + B + '"') + ["wiedzieć, kto je ma", "poprawić błędy", "żądać usunięcia", "cofnąć zgodę"].map((t, i) => tl(204, 70 + i * 24, "✓ " + t, 'font-size="11"')).join(""));

  O.r3b_netykieta = svg(
    r(10, 14, 165, 140, `stroke="#4caf50"`) + sr(92, 36, "Tak", 'font-weight="700" font-size="13" fill="#4caf50"') + ["pisz zrozumiale", "uprzejmie, bez wulgaryzmów", "szanuj cudze prawa", "oznacz treści z AI"].map((t, i) => tl(20, 64 + i * 26, "✓ " + t, 'font-size="11"')).join("") +
    r(185, 14, 165, 140, `stroke="#f44336"`) + sr(267, 36, "Nie", 'font-weight="700" font-size="13" fill="#f44336"') + ["hejt i groźby", "trolling – nie karm", "spam", "ośmieszanie innych"].map((t, i) => tl(195, 64 + i * 26, "✗ " + t, 'font-size="11"')).join(""));

  O.r3b_phishing = svg(
    r(10, 12, 340, 100) + tl(22, 32, "Od: bank-pomoc@bank-0nline.xyz", 'font-size="11" font-family="monospace"') + tl(22, 52, "Twoje konto zostanie zablokowane!", 'font-weight="700" font-size="12"') + tl(22, 70, "Kliknij w ciągu 10 minut:", 'font-size="11"') +
    `<rect x="22" y="78" width="150" height="22" rx="4" fill="${A}"/>` + sr(97, 93, "http://bank-logowanie.xyz", 'font-size="10" fill="#000"') +
    ["obcy adres", "pośpiech", "link do fałszywej strony", "błędy w tekście"].map((t, i) => tl(20 + (i % 2) * 175, 135 + Math.floor(i / 2) * 18, "⚠ " + t, `font-size="11" fill="${A}"`)).join(""));

  O.r3b_malware = svg(
    [["wirus", "dokleja się do plików"], ["robak", "sam się rozsyła"], ["koń trojański", "udaje dobry program"], ["ransomware", "szyfruje i żąda okupu"]].map(([n, t], i) => r(10 + (i % 2) * 175, 14 + Math.floor(i / 2) * 76, 165, 66) + sr(92 + (i % 2) * 175, 40 + Math.floor(i / 2) * 76, n, `font-weight="700" font-size="13" fill="${A}"`) + sr(92 + (i % 2) * 175, 62 + Math.floor(i / 2) * 76, t, 'font-size="10"')).join(""));

  O.r3b_dos = svg(
    [0, 1, 2, 3, 4].map((i) => `<circle cx="${30 + i * 22}" cy="${20 + (i % 2) * 30}" r="9" fill="${A}" opacity=".7"/>`).join("") + [0, 1, 2].map((i) => `<circle cx="${40 + i * 24}" cy="${100 + (i % 2) * 22}" r="9" fill="${A}" opacity=".7"/>`).join("") +
    sr(80, 160, "zainfekowane komputery (botnet)", 'font-size="10"') +
    `<path d="M150 40L240 80M150 120L240 90M150 80H240" stroke="${A}" stroke-width="2" stroke-dasharray="4 3"/>` +
    r(246, 40, 100, 80, `stroke="#f44336"`) + sr(296, 70, "serwer", 'font-weight="700"') + sr(296, 92, "tysiące zapytań", 'font-size="10"') + sr(296, 108, "naraz = awaria", 'font-size="10"'));

  O.r3b_haslo = svg(
    `<rect x="10" y="18" width="340" height="30" rx="6" fill="${P}" stroke="${L}"/>` + tl(22, 38, "krok123", 'font-family="monospace"') + `<rect x="140" y="26" width="30" height="14" rx="3" fill="#f44336"/>` + sr(155, 37, "słabe", 'font-size="9"') +
    `<rect x="10" y="58" width="340" height="30" rx="6" fill="${P}" stroke="${L}"/>` + tl(22, 78, "Moj-Pies+Bartek_lubi3Rybki!", 'font-family="monospace"') + `<rect x="260" y="66" width="36" height="14" rx="3" fill="#4caf50"/>` + sr(278, 77, "mocne", 'font-size="9"') +
    ["długie (im dłuższe, tym lepiej)", "inne hasło do każdego konta", "menedżer haseł + 2FA", "nie podawaj nikomu"].map((t, i) => tl(20 + (i % 2) * 175, 116 + Math.floor(i / 2) * 22, "✓ " + t, 'font-size="10"')).join(""));

  O.r3b_urzadzenia = svg(
    [["konto bez admina", "🔑"], ["firewall + antywirus", "🛡"], ["aktualizacje", "⟳"], ["blokada ekranu", "🔒"], ["aplikacje ze sklepu", "📦"], ["tylko potrzebne zgody", "✋"]].map(([t, e], i) => r(10 + (i % 3) * 115, 14 + Math.floor(i / 3) * 78, 105, 66) + sr(62 + (i % 3) * 115, 44 + Math.floor(i / 3) * 78, e, 'font-size="22"') + sr(62 + (i % 3) * 115, 68 + Math.floor(i / 3) * 78, t, 'font-size="10"')).join(""));

  O.r3b_szyfr = svg(
    r(10, 50, 100, 60) + sr(60, 76, "Spotkanie", 'font-weight="700"') + sr(60, 94, "o 15:00", 'font-size="11"') + sr(60, 130, "jawny tekst", 'font-size="10"') +
    ar(116, 80, 214) + `<rect x="150" y="62" width="30" height="24" rx="4" fill="${A}"/><path d="M156 62v-8a9 9 0 0 1 18 0v8" fill="none" stroke="${A}" stroke-width="3"/>` + sr(165, 108, "klucz (hasło)", 'font-size="10"') +
    r(220, 50, 130, 60, `stroke="${B}"`) + sr(285, 76, "q7#Zk2!vB9", 'font-family="monospace" font-weight="700" fill="' + B + '"') + sr(285, 94, "x41&Lw0pQ", 'font-family="monospace" fill="' + B + '"') + sr(285, 130, "zaszyfrowane", 'font-size="10"'));

  O.r3b_reakcja = svg(
    [["1", "Nie klikaj dalej"], ["2", "Zmień hasło, włącz 2FA"], ["3", "Zadzwoń do banku"], ["4", "Zgłoś: CERT, policja"]].map(([n, t], i) => `<circle cx="${30}" cy="${28 + i * 36}" r="13" fill="${A}"/>` + sr(30, 33 + i * 36, n, 'fill="#000" font-weight="700"') + tl(54, 33 + i * 36, t, 'font-size="13"')).join("") +
    r(240, 30, 110, 100, `stroke="${B}"`) + sr(295, 62, "incydent.", 'font-size="11"') + sr(295, 80, "cert.pl", 'font-weight="700" fill="' + B + '"') + sr(295, 104, "116 111", 'font-size="11"') + sr(295, 120, "telefon zaufania", 'font-size="9"'));

  /* ---------- teczki ---------- */
  window.TECZKI = window.TECZKI || {};
  Object.assign(window.TECZKI, {
    "spoleczenstwo-1": [
      { t: "Współpraca zdalna", kr: "Razem w sieci", min: 2, sl: "wsp\\w*pra|zdaln|e-learning|lms|blended|lifelong|spotkani|dokument|chmur|wideo",
        n: ["Dzięki szybkim łączom, oprogramowaniu i chmurze można pracować i uczyć się razem, choć ludzie siedzą w różnych miejscach.",
          "<b>E-learning</b> to nauka przez Internet. Kursy prowadzi się w <b>systemie zarządzania nauczaniem (LMS)</b>, który pilnuje treści, uczestników, komunikacji i sprawdzianów.",
          "<b>Kształcenie mieszane (blended learning)</b> łączy lekcje w klasie z nauką przez Internet. <b>Uczenie się przez całe życie</b> to korzystanie z kursów i studiów, żeby zdobyć nowe umiejętności albo zmienić zawód.",
          "Do pracy w zespole służą wspólne dokumenty w chmurze, komunikatory i spotkania wideo. Każdy widzi zmiany i pracuje w swoim czasie."],
        pyt: "Czwórka uczniów pisze razem referat, każdy z innego domu. Jakie narzędzie najlepiej do tego pasuje?",
        odp: "Wspólny dokument w chmurze (np. Microsoft 365 albo Google): wszyscy edytują ten sam plik i widzą zmiany od razu.",
        u: ["<b>E-learning</b> – nauka przez Internet.", "<b>LMS</b> – system, w którym działa kurs.", "<b>Blended learning</b> – klasa plus Internet."], ob: "r3b_zdalna" },
      { t: "E-usługi: jak działają", kr: "E-usługi", min: 2, sl: "e-us\\w*|usługodawc|usługobiorc|konto|uprawnien|2fa|dwuskładnik|uwierzytel|identyfikator|sklep|e-dziennik|e-wizyt|bank",
        n: ["<b>E-usługa</b> to usługa załatwiana przez Internet, w dużej mierze automatycznie: komputer sam odpowiada na dane, które mu podasz.",
          "Są w niej dwie strony: <b>usługobiorca</b> (ty: pytasz, rezerwujesz, kupujesz) i <b>usługodawca</b> (sklep, bank, przychodnia), który odpowiada.",
          "Zwykle zakładasz <b>konto</b> z identyfikatorem. Samo wpisanie identyfikatora to tylko deklaracja tożsamości. Trzeba ją <b>uwierzytelnić</b>, czyli potwierdzić hasłem.",
          "Przy płatnościach i w bankowości używa się <b>uwierzytelniania dwuskładnikowego (2FA)</b>: hasło plus potwierdzenie w aplikacji. Podszywanie się pod kogoś jest niezgodne z prawem."],
        pyt: "Do sklepu internetowego logujesz się hasłem, a płatność potwierdzasz w aplikacji banku. Dlaczego dwa kroki?",
        odp: "Płatność jest ważniejsza niż samo przeglądanie. Drugi składnik (2FA) chroni, gdy ktoś pozna twoje hasło.",
        u: ["<b>Usługobiorca</b> pyta, <b>usługodawca</b> odpowiada.", "Identyfikator + hasło = <b>uwierzytelnienie</b>.", "<b>2FA</b> – dwa potwierdzenia zamiast jednego."], ob: "r3b_eusluga" },
      { t: "E-zasoby", kr: "Zasoby w sieci", min: 1, sl: "e-zasob|zasob\\w* cyfrow|bibliotek|polona|wolne lektur|baza|platform|ocr|domena publiczn",
        n: ["<b>E-zasoby</b> to dane zapisane cyfrowo w sieci, które służą do zdobywania informacji: książki w bibliotekach cyfrowych, kursy, dokumenty urzędowe, filmy.",
          "Są uporządkowane (platformy, katalogi, kolekcje) i potrzebują narzędzi do odczytu, np. przeglądarki albo czytnika PDF.",
          "Przykłady, których użyjesz w misji: biblioteka cyfrowa Polona, serwis Wolne Lektury, serwisy w domenie gov.pl. Sprawdzaj zawsze, kto ma prawa do danego zasobu."],
        pyt: "Szukasz oficjalnej informacji o ważności paszportu. Gdzie najlepiej szukać?",
        odp: "W serwisie rządowym w domenie gov.pl. To źródło urzędowe, więc dane są sprawdzone.",
        u: ["<b>E-zasób</b> – dane cyfrowe w sieci.", "Szukaj w <b>bibliotekach cyfrowych</b> i serwisach <b>gov.pl</b>.", "Sprawdzaj <b>prawa autorskie</b> do zasobu."], ob: "r3b_eusluga" }
    ],
    "spoleczenstwo-2": [
      { t: "Wyszukiwanie z poleceniami", kr: "Szukanie", min: 2, sl: "wyszuk|site:|filetype|cudzysł|operator|znak|-\\w|plot|zapytan",
        n: ["Wyszukiwarka zrozumie cię lepiej, gdy dodasz do zapytania <b>znaki i słowa</b>, które zawężają wyniki.",
          "<code>\"fraza\"</code> – szuka dokładnie tej frazy. <code>site:gov.pl</code> – szuka tylko na wskazanej stronie. <code>-słowo</code> – wyrzuca z wyników słowo, którego nie chcesz. <code>filetype:pdf</code> – tylko pliki PDF. <code>100..200</code> – liczby z przedziału.",
          "Wyszukiwarka liczy, rysuje proste wykresy (<code>plot x^2</code>), pokazuje pogodę i przelicza waluty. Coraz częściej odpowiada też sama przez AI, ale nadal sprawdzaj odpowiedź."],
        pyt: "Szukasz plików PDF o sieciach neuronowych, tylko na stronach uczelni. Jak to zapisać?",
        odp: "<code>\"sieci neuronowe\" filetype:pdf site:edu.pl</code>. Fraza w cudzysłowie, typ pliku i strona.",
        u: ["<code>\" \"</code> dokładna fraza, <code>site:</code> jedna strona.", "<code>-</code> odrzuca słowo, <code>filetype:</code> typ pliku.", "Odpowiedź AI w wyszukiwarce też <b>sprawdzaj</b>."], ob: "r3b_szukanie" },
      { t: "Wiarygodne źródła", kr: "Źródła", min: 2, sl: "wiarygodn|źródł|fałsz|fake|dezinformac|autor|sprawdz|weryfik|bip|gov",
        n: ["Nie wszystko w sieci jest prawdą, a ocena źródła bywa trudna i trochę subiektywna. Dlatego warto znać sprawdzone miejsca i dobre nawyki.",
          "Bardziej wiarygodne są: <b>BIP i domena .gov</b> (urzędy), strony <b>szkół i uczelni</b>, strony <b>znanych firm</b> o ich produktach i <b>bankowość elektroniczna</b>.",
          "Zawsze sprawdzaj informację w <b>kilku niezależnych źródłach</b>. Podejrzane są teksty bez autora i daty, z krzykliwym nagłówkiem, zdjęcia bez podpisu i wiadomości tylko „od znajomego”."],
        pyt: "Znajomy wysłał ci szokującą wiadomość bez autora i źródła. Jak ją ocenisz?",
        odp: "Szukam tej informacji w kilku niezależnych źródłach (np. w serwisie gov.pl albo w kilku redakcjach). Bez potwierdzenia jej nie przekazuję dalej.",
        u: ["Sprawdzaj w <b>kilku źródłach</b>.", "Wyżej oceniaj <b>gov.pl, szkoły, uczelnie, banki</b>.", "Brak autora i daty to <b>sygnał ostrzegawczy</b>."], ob: "r3b_zrodla" },
      { t: "Prawo autorskie i licencje", kr: "Prawo", min: 3, sl: "praw\\w* autorsk|utwór|licencj|creative|cytat|plagiat|domena publiczn|dozwolony|zgoda|majątk|osobist",
        n: ["<b>Utwór</b> to każdy twórczy przejaw działalności o indywidualnym charakterze: tekst, zdjęcie, muzyka, obraz, program. Prawo autorskie chroni go <b>od chwili ustalenia</b>, bez żadnych zgłoszeń.",
          "<b>Autorskie prawa osobiste</b> (podpis, nienaruszalność) są niezbywalne. <b>Prawa majątkowe</b> można sprzedać albo udzielić na nie licencji.",
          "<b>Licencja</b> (np. Creative Commons) mówi, co wolno z utworem zrobić. Samo obejrzenie czy przeczytanie utworu to nie korzystanie w rozumieniu prawa, ale <b>kopiowanie i rozpowszechnianie</b> wymaga zgody.",
          "<b>Cytat</b> wolno wykorzystać, jeśli podasz autora i źródło, a fragment jest uzasadniony. Przywłaszczenie cudzej pracy to <b>plagiat</b>. Po 70 latach od śmierci autora utwór trafia do <b>domeny publicznej</b>. W szkole obowiązuje <b>dozwolony użytek</b> na lekcjach."],
        pyt: "Chcesz wstawić cudze zdjęcie z Internetu na stronę szkolną. Co sprawdzasz najpierw?",
        odp: "Czy zdjęcie ma licencję pozwalającą na użycie (np. Creative Commons) i jakie warunki podaje, np. podpisanie autora. Bez zgody go nie publikuję.",
        u: ["Utwór chroniony <b>od chwili ustalenia</b>.", "<b>Licencja</b> mówi, co wolno z utworem.", "<b>Cytat</b> = autor + źródło, <b>plagiat</b> = kradzież."], ob: "r3b_autorskie" }
    ],
    "tozsamosc": [
      { t: "Cyfrowa tożsamość", kr: "Ślad w sieci", min: 2, sl: "tożsamo|wizerunek|nick|profil|ślad|post|zdjęci|komentarz|hasztag|lokalizac|podszyw",
        n: ["Twoja <b>cyfrowa tożsamość</b> to wszystko, co można o tobie znaleźć w sieci: konta, ale też posty, komentarze, zdjęcia, filmy, hasztagi i miejsca, które oznaczasz.",
          "Zwykle sami ją tworzymy. Może się różnić od prawdziwej: czasem ktoś pokazuje w sieci to, jaki chciałby być, a nie jaki jest.",
          "<b>Pamiętaj:</b> to, co opublikujesz, może zostać w sieci na zawsze. Traktuj każdy post tak, jakby mógł go zobaczyć każdy, nawet jeśli udostępniasz go jednej osobie.",
          "Podszywanie się pod kogoś jest groźne dla obu stron: ofiara traci dobre imię, a oszust łamie prawo."],
        pyt: "Pracodawca wpisuje twoje imię i nazwisko w wyszukiwarkę. Co zobaczy i czy ci to pomoże?",
        odp: "Wszystko, co jest publiczne: posty, zdjęcia, komentarze. Dlatego publikuję tylko to, co nie zaszkodzi mi za kilka lat.",
        u: ["Tożsamość cyfrowa = <b>wszystko, co publikujesz</b>.", "Publikacje mogą zostać <b>na zawsze</b>.", "Nie <b>podszywaj się</b> pod nikogo."], ob: "r3b_tozsamosc" },
      { t: "Dane osobowe i RODO", kr: "Twoje dane", min: 2, sl: "dane osobow|rodo|zgod|marketing|pesel|profilowan|administrator|odwoł|prywatn",
        n: ["<b>Dane osobowe</b> pozwalają zidentyfikować konkretną osobę: imię, nazwisko, zdjęcie, PESEL, identyfikator internetowy, lokalizacja, a nawet opis, który jednoznacznie kogoś wskazuje.",
          "W Unii Europejskiej chroni je <b>RODO</b>. Obowiązuje każdego, kto dane zbiera: firmy, szkoły, urzędy.",
          "Masz prawo wiedzieć, kto ma twoje dane i po co, poprawić je, zażądać ich usunięcia i <b>cofnąć zgodę</b>, np. marketingową.",
          "Bezpłatne usługi często „płacą” twoimi danymi, bo na nich zarabiają. Czytaj zgody i wyłączaj te, które nie są potrzebne do działania usługi."],
        pyt: "Aplikacja z grą prosi o zgodę na wysyłanie ci reklam i udostępnienie danych partnerom. Co robisz?",
        odp: "Zgadzam się tylko na to, co potrzebne do gry. Zgody marketingowe są dobrowolne i mogę je później cofnąć.",
        u: ["<b>Dane osobowe</b> wskazują konkretną osobę.", "<b>RODO</b> daje prawo wglądu, poprawy i usunięcia.", "Zgodę marketingową możesz <b>cofnąć</b>."], ob: "r3b_rodo" },
      { t: "Netykieta, hejt i trolling", kr: "Kultura w sieci", min: 2, sl: "netykiet|hejt|troll|agresj|zgłos|116|wulgar|spam|wizerunek|influencer",
        n: ["<b>Netykieta</b> to zasady zachowania w sieci: pisz zrozumiale i grzecznie, nie wulgarnie, szanuj cudzą twórczość, oznaczaj treści z AI, nie ośmieszaj innych, nie spamuj i nie groź.",
          "<b>Hejt</b> to celowe atakowanie konkretnej osoby. Może skończyć się wykluczeniem, a nawet załamaniem ofiary, a za niektóre zachowania grożą kary. Nie odpowiadaj hejtem na hejt: zgłoś go administratorowi serwisu albo policji.",
          "<b>Trolling</b> to zaczepki, które mają wywołać kłótnię. Najlepsza obrona: <b>nie karm trolla</b>, czyli nie odpowiadaj.",
          "Ofiara przemocy może zadzwonić pod bezpłatny numer <b>116 111</b> (telefon zaufania dla dzieci i młodzieży)."],
        pyt: "Ktoś pod zdjęciem koleżanki pisze obraźliwy komentarz. Co robisz?",
        odp: "Nie odpowiadam agresją. Zgłaszam komentarz administratorowi, wspieram koleżankę i mówię dorosłemu. Jeśli trzeba, zgłaszam sprawę policji.",
        u: ["<b>Netykieta</b> – zasady kultury w sieci.", "Hejt <b>zgłaszaj</b>, nie odpowiadaj hejtem.", "<b>116 111</b> – bezpłatny telefon zaufania."], ob: "r3b_netykieta" }
    ],
    "cyber-zagrozenia": [
      { t: "Phishing i socjotechnika", kr: "Wyłudzanie", min: 3, sl: "phishing|smishing|spoofing|socjotechni|wyłudz|podszyw|sms|link|wiadomo|qr",
        n: ["<b>Phishing</b> to oszustwo, w którym ktoś podszywa się pod bank, sklep albo kuriera, żeby wyłudzić twoje dane. W Polsce to najczęstszy atak. Fałszywy SMS z linkiem to <b>smishing</b>.",
          "Typowe cechy: obcy lub „prawie dobry” adres, logo znanej marki, <b>pośpiech</b> („zrób to w 10 minut”), link do strony łudząco podobnej do prawdziwej, błędy w tekście albo brak polskich znaków. W adresie bywa cyfra 0 zamiast litery O.",
          "To atak <b>socjotechniczny</b>: gra na twoim strachu i pośpiechu, a nie na dziurze w komputerze. <b>Spoofing</b> to podszywanie się, np. numer telefonu wygląda jak bankowy.",
          "Dziś przestępcy używają AI, więc poprawnie napisana wiadomość nie jest gwarancją, że jest prawdziwa."],
        pyt: "SMS: „Dopłać 0,87 zł do przesyłki”, z linkiem. Jak go rozpoznasz jako oszustwo?",
        odp: "Nie znam takiej przesyłki, jest pośpiech i link do nieznanej strony. Nie klikam, sprawdzam sam w oficjalnej aplikacji firmy kurierskiej.",
        u: ["<b>Phishing</b> wyłudza dane, <b>smishing</b> robi to SMS-em.", "Uważaj na <b>pośpiech</b> i obcy adres.", "Nie klikaj, <b>sprawdź w oficjalnym serwisie</b>."], ob: "r3b_phishing" },
      { t: "Złośliwe oprogramowanie", kr: "Malware", min: 2, sl: "malware|złośliw|wirus|robak|trojan|koń trojań|ransomware|okup|spyware|antywirus",
        n: ["<b>Malware</b> to złośliwe oprogramowanie, które ma ci zaszkodzić albo coś ukraść.",
          "<b>Wirus</b> dokleja się do plików i rozprzestrzenia, gdy je uruchomisz. <b>Robak</b> sam przechodzi między komputerami przez sieć. <b>Koń trojański</b> udaje przydatny program, a w środku ma szkodnika.",
          "<b>Ransomware</b> szyfruje twoje pliki i żąda okupu. <b>Spyware</b> po cichu podgląda, co robisz.",
          "Najczęściej wpuszczasz je sam: otwierając załącznik, instalując program z nieznanego źródła albo klikając w link."],
        pyt: "Dostajesz „darmowy generator kodów do gry” z nieznanej strony. Dlaczego to ryzyko?",
        odp: "Może to być koń trojański: udaje przydatny program, a w środku ma malware. Pobieram tylko z zaufanych źródeł.",
        u: ["<b>Wirus</b> dokleja się, <b>robak</b> sam się rozsyła.", "<b>Koń trojański</b> udaje dobry program.", "<b>Ransomware</b> szyfruje pliki i żąda okupu."], ob: "r3b_malware" },
      { t: "Botnet i atak DoS", kr: "Atak na serwery", min: 2, sl: "botnet|dos\\b|ddos|serwer|przeciąż|zombie|awari|atak na",
        n: ["<b>Botnet</b> to sieć zainfekowanych komputerów, które właściciel malware może zdalnie sterować. Ich użytkownicy często o niczym nie wiedzą.",
          "Botnetu używa się do ataku <b>DoS/DDoS</b>: tysiące komputerów jednocześnie wysyła zapytania do jednego serwera, który się <b>przeciąża</b> i przestaje działać dla zwykłych użytkowników.",
          "Ochrona zwykłego użytkownika: aktualizacje, antywirus i ostrożność, żeby twój komputer nie stał się „zombie”. Ochrona serwisu: filtrowanie ruchu i duża moc serwerów."],
        pyt: "Sklep internetowy „leży” w czarny piątek, choć nikt nie włamał się do bazy. Co mogło się stać?",
        odp: "Atak DDoS: botnet wysłał tak wiele zapytań naraz, że serwer się przeciążył, a prawdziwi klienci nie mogli wejść.",
        u: ["<b>Botnet</b> – sieć przejętych komputerów.", "<b>DDoS</b> – przeciążenie serwera zapytaniami.", "Aktualizuj i skanuj, żeby nie zostać <b>„zombie”</b>."], ob: "r3b_dos" }
    ],
    "cyber-tarcza": [
      { t: "Silne hasła", kr: "Hasła", min: 2, sl: "hasł|2fa|dwuskładnik|menedżer|silne|słabe|login|pin|u2f|klucz",
        n: ["Hasło chroni konto, więc powinno być <b>długie</b> (im dłuższe, tym trudniej je odgadnąć), nie może być oczywiste (imię, data urodzin, „123”) i musi być <b>inne w każdym serwisie</b>.",
          "Dobre hasło to np. zdanie z wielkimi i małymi literami, cyfrą i znakiem, które łatwo zapamiętasz. Wiele haseł pomoże ogarnąć <b>menedżer haseł</b>.",
          "Tam, gdzie się da, włącz <b>uwierzytelnianie dwuskładnikowe (2FA)</b>. Wtedy samo hasło nie wystarczy włamywaczowi.",
          "Nigdy nie podawaj hasła przez telefon ani e-mail, nawet „pracownikowi banku”."],
        pyt: "Które hasło jest lepsze: <code>Kasia2008</code> czy <code>Moj-Pies+Burek_lubi3Rybki!</code> i dlaczego?",
        odp: "Drugie. Jest długie, ma różne znaki i nie zawiera danych osobowych. Pierwsze łatwo zgadnąć z imienia i roku urodzenia.",
        u: ["Hasło <b>długie</b> i <b>inne w każdym serwisie</b>.", "Włącz <b>2FA</b>.", "Hasła <b>nikomu nie podawaj</b>."], ob: "r3b_haslo" },
      { t: "Bezpieczne urządzenie i przeglądarka", kr: "Urządzenia", min: 2, sl: "urządzeni|komputer|smartfon|antywirus|firewall|zapor|aktualizac|admin|przeglądark|cookie|ciasteczk|incognito|uprawnien",
        n: ["Na co dzień pracuj na koncie <b>bez uprawnień administratora</b>. Wtedy szkodnik, który się dostanie, nie przejmie całego systemu.",
          "Włącz <b>zaporę (firewall)</b> i program <b>antywirusowy</b>, regularnie <b>aktualizuj</b> system i aplikacje, a programy instaluj tylko z zaufanych źródeł. Smartfon zabezpiecz blokadą ekranu.",
          "Aplikacje proszą o zgody. Daj tylko te, które są potrzebne: translator nie musi znać twojej lokalizacji ani kontaktów.",
          "Przeglądarka zapamiętuje historię, <b>ciasteczka</b>, dane formularzy i hasła. Na cudzym komputerze po pracy je usuń. Tryb prywatny (incognito) nie zapisuje historii, ale nie ukrywa cię przed siecią."],
        pyt: "Aplikacja latarki prosi o dostęp do kontaktów i zdjęć. Co robisz?",
        odp: "Odmawiam. Latarka nie potrzebuje takich zgód, a nadmierne uprawnienia mogą służyć do zbierania moich danych.",
        u: ["Konto <b>bez admina</b>, firewall, antywirus, <b>aktualizacje</b>.", "Aplikacje tylko z <b>zaufanych źródeł</b>.", "Na cudzym komputerze <b>czyść dane przeglądarki</b>."], ob: "r3b_urzadzenia" },
      { t: "Szyfrowanie danych", kr: "Szyfr", min: 2, sl: "szyfr|klucz|7-zip|archiwum|bitlocker|zaszyfr|deszyfr|signal|https",
        n: ["<b>Szyfrowanie</b> zamienia czytelne dane na ciąg znaków, który odczytasz tylko z właściwym <b>kluczem</b> (np. hasłem). Odwrotnie działa <b>deszyfrowanie</b>.",
          "W Windows możesz zaszyfrować plik we Właściwościach pliku. Archiwum z hasłem (np. 7-Zip) i dokumenty Office chronione hasłem pozwalają bezpiecznie wysłać plik.",
          "<b>Dobra rada:</b> hasło do archiwum wyślij <b>innym kanałem</b> niż samo archiwum, np. SMS-em.",
          "Komunikatory takie jak Signal szyfrują wiadomości, więc przechwycona rozmowa jest nieczytelna dla osób trzecich."],
        pyt: "Wysyłasz mailem zaszyfrowane archiwum z ważnym plikiem. Jak przekażesz hasło?",
        odp: "Innym kanałem, np. SMS-em lub osobiście. Gdybym wysłał je tym samym mailem, przechwycenie wiadomości odsłoniłoby wszystko.",
        u: ["<b>Szyfrowanie</b> – dane czytelne tylko z kluczem.", "Archiwum z hasłem: 7-Zip, Office.", "Hasło wysyłaj <b>innym kanałem</b>."], ob: "r3b_szyfr" },
      { t: "Co robić po ataku", kr: "Reakcja", min: 2, sl: "reakcj|zgłos|cert|incydent|policj|po ataku|podejrzan|kopia|odzysk|ofiar|nask",
        n: ["Gdy podejrzewasz atak, <b>reaguj od razu</b>. Przestań klikać, nie podawaj nic więcej i powiedz o tym rodzicom lub opiekunom.",
          "Skontaktuj się z <b>usługodawcą</b> (np. bankiem) oficjalnym kanałem: sprawdzi, czy to on pisał, i może zablokować konto albo ostrzec innych klientów. Zmień hasło, włącz 2FA.",
          "Zgłoś incydent do <b>CERT Polska</b> (incydent.cert.pl) albo na policję. CERT działa przy NASK i analizuje podejrzane wiadomości.",
          "Usunięte dane często da się odzyskać z kopii bezpieczeństwa, np. z kosza na dysku w chmurze w ciągu 30 dni. Pomaga też regularna <b>kopia własnych plików</b>."],
        pyt: "Kliknąłeś w podejrzany link i wpisałeś hasło. Jakie są twoje trzy pierwsze kroki?",
        odp: "Zmieniam hasło (i włączam 2FA), informuję rodziców i usługodawcę, zgłaszam incydent na incydent.cert.pl. Sprawdzam też, czy to samo hasło nie jest w innych serwisach.",
        u: ["Zmień <b>hasło</b>, włącz <b>2FA</b>.", "Powiedz <b>dorosłemu</b> i usługodawcy.", "Zgłoś: <b>incydent.cert.pl</b> lub policja."], ob: "r3b_reakcja" }
    ]
  });

  // dla pewności: karty z `ob` dostają obrazek także gdy teczki-grafika nadpisze OBR_GRAF
  window.OBR_GRAF = Object.assign(window.OBR_GRAF || {}, O);
})();
