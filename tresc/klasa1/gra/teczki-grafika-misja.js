/* Uzupełnienie teczek rozdziału 2 (grafika) o teorię, o którą pytają zadania misji, oraz znaczniki „to będzie w misji”.
   Ładowane PO teczki-grafika.js. Karta może mieć:
     m   – numery punktów u[], które pojawią się w zadaniach misji (w teczce ucznia dostają dyskretną ikonę 🎯);
   Dopisujemy tu tylko brakujące punkty (u) i akapity do czytania na głos (n) – oryginalny plik zostaje bez zmian. */
(function () {
  const T = window.TECZKI; if (!T) return;
  // dop(teczka, nrKarty, {u:[…], n:[…], sl:"…", bez:[nr punktów BEZ ikony – ciekawostki]})
  const dop = (id, nr, o) => {
    const k = (T[id] || [])[nr]; if (!k) return;
    if (o.u) k.u = k.u.concat(o.u);
    if (o.n) k.n = k.n.concat(o.n);
    if (o.sl) k.sl += "|" + o.sl;
    const bez = o.bez || [];
    k.m = k.u.map((_, j) => j).filter((j) => !bez.includes(j));
  };
  const nowa = (id, poz, k) => { const t = T[id]; if (!t) return; k.m = k.u.map((_, j) => j); t.splice(poz, 0, k); };

  /* ---------- Lekcja 1: piksele, formaty, GIMP ---------- */
  dop("graf-r1", 0, { bez: [4] });
  dop("graf-r1", 1, {});
  dop("graf-r1", 2, {
    u: ["Przezroczystość mają <b>PNG</b>, <b>GIF</b> i <b>TIFF</b>. JPEG i BMP jej nie mają.",
      "Do tekstu, zrzutów ekranu i rysunków – <b>PNG</b>; do zdjęć – <b>JPEG</b>; do prostych animacji – <b>GIF</b>."],
    n: ["Przezroczystość obsługują PNG, GIF i TIFF, a JPEG i BMP nie. Do dokumentów, tekstu i zrzutów ekranu wybieramy bezstratny PNG, do zdjęć JPEG, a do prostych animacji GIF."]
  });
  dop("graf-r1", 3, {
    u: ["Nazwa: <b>GNU Image Manipulation Program</b> – edytor na licencji GNU GPL.",
      "Wymiary obrazu zobaczysz w <b>pasku stanu</b> albo w oknie <b>Obraz → Skaluj obraz</b>; zbliżysz go narzędziem <b>Powiększenie</b>.",
      "Przebieg pracy: <b>otwórz plik → zmień → Plik → Eksportuj jako</b> (tu wybierasz format)."],
    n: ["GIMP to skrót od GNU Image Manipulation Program i działa na licencji GNU GPL. Wymiary otwartego obrazu odczytamy w pasku stanu, a szczegóły zobaczymy narzędziem Powiększenie. Typowa praca wygląda tak: otwieramy plik, zmieniamy go, a na końcu eksportujemy w wybranym formacie."],
    sl: "licencj|gnu|pasku stanu|eksport|powiększeni"
  });

  /* ---------- Lekcja 2: skalowanie, kadrowanie, warstwy, maska ---------- */
  dop("graf-r2", 0, {
    u: ["Nowy wymiar liczysz proporcją. Przykład: 1500 × 1002 px, nowa szerokość 750 px (to połowa) → wysokość też połowa, czyli <b>501 px</b>.",
      "Kolejność w GIMP-ie: polecenie → <b>blokada proporcji</b> → nowy wymiar → <b>Skaluj</b>. Powiększony raster jest rozmyty, bo program tylko „zgaduje” nowe piksele."],
    n: ["Nowy wymiar łatwo policzyć proporcją: skoro szerokość 1500 zmniejszamy do połowy, czyli 750, to wysokość 1002 też maleje do połowy i wychodzi 501 pikseli. Zapięty łańcuch robi to za nas. Przy powiększaniu program nie ma skąd wziąć nowych szczegółów – tylko zgaduje nowe piksele, dlatego obraz robi się rozmyty."]
  });
  dop("graf-r2", 1, {
    u: ["Narzędzie Kadrowanie: zaznacz obszar i zatwierdź <b>Enterem</b>.",
      "W opcjach narzędzia włączysz <b>linie pomocnicze</b>: <b>trójpodział</b> albo złoty podział. Ważny obiekt ustaw na liniach.",
      "Opcja <b>„Tylko bieżąca warstwa”</b> kadruje tylko zaznaczoną warstwę."],
    n: ["W opcjach kadrowania można włączyć linie pomocnicze, na przykład trójpodział. Dzielą kadr na trzy części w poziomie i w pionie. Ważny obiekt ustawiamy na tych liniach, a nie na środku – zdjęcie wygląda wtedy ciekawiej. Zatwierdzamy Enterem. Opcja Tylko bieżąca warstwa sprawia, że kadrowana jest jedna warstwa, a nie cały obraz."],
    sl: "trójpodz|złot|linie pomocnicze|enter|bieżąca"
  });
  dop("graf-r2", 2, {
    u: ["Warstwy można też <b>powielać</b> i zmieniać ich <b>krycie</b> (przezroczystość).",
      "Warstwa „oderwana” (np. po wklejeniu) staje się zwykłą warstwą po kliknięciu przycisku <b>nowej warstwy</b>.",
      "Cofanie bez utraty pikseli: <b>praca na kopii warstwy</b>, <b>ukrywanie</b> i <b>maska</b>. Gumka na jedynej warstwie kasuje piksele na stałe."],
    n: ["Warstwę można powielić, więc pracujemy na kopii, a oryginał zostaje nietknięty. Można też zmienić krycie, czyli przezroczystość warstwy. Wklejony fragment jest najpierw warstwą oderwaną – żeby stał się zwykłą warstwą, klikamy przycisk nowej warstwy. Zapamiętajcie: kopia, ukrywanie i maska pozwalają cofnąć zmiany, ale Gumka na jedynej warstwie kasuje piksele na stałe."],
    sl: "krycie|powiel|oderwan|kopi|gumk"
  });
  dop("graf-r2", 3, {
    u: ["Nowa maska: <b>Warstwa → Maska → Dodaj maskę warstwy</b> (do wyboru: biała, czarna…).",
      "<b>Szary</b> na masce daje <b>półprzezroczystość</b>."],
    n: ["Maskę dodajemy poleceniem Warstwa, Maska, Dodaj maskę warstwy. Biel pokazuje zawartość warstwy, czerń ją ukrywa, a szarość daje półprzezroczystość."],
    sl: "szar|półprzezroczyst|dodaj maskę"
  });

  /* ---------- Lekcja 3: fotomontaż i retusz ---------- */
  dop("graf-r3", 0, {
    u: ["Każde otwarte zdjęcie to <b>osobna warstwa</b> (dwa pliki = dwie warstwy).",
      "Realistyczny montaż: <b>zmiękczone krawędzie</b>, cień i <b>dopasowana ostrość</b> do tła.",
      "<b>Szara kratka</b> w oknie Warstwy = przezroczysty obszar. Zachowa go <b>PNG</b> (JPEG i BMP nie)."],
    n: ["Pamiętajcie, że każdy otwarty plik to osobna warstwa. Żeby montaż wyglądał prawdziwie, zmiękczamy krawędzie, dodajemy cień i dopasowujemy ostrość wstawionego obiektu do tła. Szara kratka w oknie Warstwy oznacza przezroczysty obszar – taką przezroczystość zachowa tylko format, który ją obsługuje, na przykład PNG."],
    sl: "kratk|przezroczyst|zmiękcz|krawędzi|osobna warstwa"
  });
  dop("graf-r3", 1, {
    u: ["<b>Uzdrawianie</b> naprawia i wtapia wadę w otoczenie, a <b>Klonowanie</b> tylko kopiuje próbkę."],
    n: ["Klonowanie po prostu kopiuje wybraną próbkę. Uzdrawianie robi więcej: dopasowuje próbkę do otoczenia i wtapia w nie naprawiane miejsce."],
    sl: "uzdrawian|czerwon"
  });
  nowa("graf-r3", 2, {
    t: "Jak rozpoznać fałszerstwo", kr: "Fałszerstwo", min: 2,
    sl: "fałsz|źródł|autentycz|cień|cienie|powtórz|ślad|wiarygod|weryfik|rozpozn|oryginał|raport",
    n: ["Dobrze zrobiony fotomontaż bywa bardzo trudny do rozpoznania, dlatego nie wystarczy patrzeć na zdjęcie. Trzeba je sprawdzić jak detektyw.",
      "Typowe ślady montażu to: <b>niespójne cienie</b> (jeden pada w lewo, drugi w prawo), <b>różna ostrość i ziarno</b> w różnych częściach, <b>ostre obwódki</b> wokół wstawionego obiektu i <b>powtarzające się fragmenty</b>, czyli ślady klonowania.",
      "Wiarygodność ocenia się po <b>źródle</b> i po tym, czy da się znaleźć oryginał. Popularność zdjęcia i ładny wygląd niczego nie dowodzą, podobnie jak format pliku.",
      "Kolejność pracy: najpierw <b>kopia dowodu</b>, potem źródło, potem szczegóły obrazu (światło, cienie), a na końcu raport z wnioskami."],
    pyt: "Na zdjęciu cień drzewa pada w lewo, a cień człowieka w prawo. Co to sugeruje?",
    odp: "Że człowiek mógł zostać wstawiony z innego zdjęcia – światło i cienie na jednym zdjęciu muszą być spójne.",
    u: ["Ślady montażu: <b>niespójne cienie</b>, różna <b>ostrość i ziarno</b>, <b>ostre obwódki</b> wokół obiektu, <b>powtórzone fragmenty</b> po klonowaniu.",
      "Wiarygodność sprawdzasz po <b>źródle</b> i <b>oryginale</b>. Popularność, wygląd i format pliku niczego nie dowodzą.",
      "Raport: <b>kopia dowodu → źródło → szczegóły obrazu → wnioski</b>."]
  });

  /* ---------- Lekcja 4: wektor, Inkscape ---------- */
  dop("graf-w1", 0, {
    u: ["Zamknięta ścieżka z 4 węzłami ma <b>4 segmenty</b> (jak boki czworokąta).",
      "Ścieżkę rysujesz kolejnymi kliknięciami, zamykasz klikając <b>pierwszy węzeł</b>, a koloruj dopiero potem. Obiekt ma <b>wypełnienie</b> (środek) i <b>kontur</b> (obrys)."],
    n: ["Zamknięta ścieżka ma tyle segmentów, ile węzłów – czworokąt ma cztery węzły i cztery boki. Ścieżkę rysujemy kolejnymi kliknięciami, a zamykamy klikając pierwszy węzeł. Każdy obiekt ma wypełnienie, czyli środek, i kontur, czyli obrys."],
    sl: "segment|zamkn|wypełnieni|kontur"
  });
  dop("graf-w1", 1, {
    u: ["Zapisy wektorowe: <b>SVG, EPS, PDF</b>. JPEG, PNG i BMP są rastrowe.",
      "Wektor jest też w druku wielkoformatowym, animacji i clipartach – ale <b>nie do zdjęć</b>."],
    n: ["Formaty wektorowe to między innymi SVG, EPS i PDF. Wektor sprawdza się w druku wielkoformatowym, w animacjach i w clipartach, bo skaluje się bez strat. Do zdjęć się nie nadaje."]
  });
  dop("graf-w1", 2, {
    u: ["Okno: <b>przybornik</b> (narzędzia), <b>pasek opcji</b> narzędzia (kontrolki), <b>menu poleceń</b>, <b>paleta</b> kolorów, <b>pasek stanu</b> (tu klikniesz nazwę warstwy).",
      "Oryginał zapisz jako <b>SVG</b>. PNG to tylko wyeksportowana <b>kopia</b> – po eksporcie ścieżki zamieniają się w piksele."],
    n: ["W oknie Inkscape'a wyróżniamy przybornik z narzędziami, pasek opcji wybranego narzędzia, menu poleceń, paletę kolorów i pasek stanu. Oryginał zawsze zapisujemy jako SVG. Eksport do PNG daje tylko kopię złożoną z pikseli, więc oryginału wektorowego nie wolno wyrzucać."],
    sl: "przybornik|pasek|paleta|oryginał|eksport|png"
  });

  /* ---------- Lekcja 5: wektoryzacja, ikona ---------- */
  dop("graf-w2", 0, {
    u: ["Automatycznie: <b>Ścieżka → Wektoryzuj bitmapę</b> – zwykle wymaga poprawek. Dobra wektoryzacja ma <b>gładkie kontury</b> i rozsądną liczbę węzłów.",
      "Zaimportowana bitmapa to tylko <b>wzór</b> – po obrysowaniu ją usuwasz.",
      "Skróty: <b>Ctrl + D</b> duplikuj, <b>Ctrl + G</b> grupuj, <b>Ctrl + Z</b> cofnij, <b>Ctrl + C / V / X</b> kopiuj, wklej, wytnij."],
    n: ["Inkscape potrafi wektoryzować automatycznie – poleceniem Ścieżka, Wektoryzuj bitmapę – ale wynik prawie zawsze trzeba poprawić. Dobra wektoryzacja daje gładkie kontury i nie ma zbyt wielu węzłów. Zaimportowany obrazek służy tylko jako wzór i po obrysowaniu go usuwamy. Przydadzą się skróty: Ctrl D duplikuje, Ctrl G grupuje, Ctrl Z cofa."],
    sl: "automat|wektoryzuj|skrót|ctrl|grupuj|wzór"
  });
  dop("graf-w2", 1, {
    u: ["<b>Edycja → Klonuj → Utwórz układ klonów</b> – wiele kopii naraz. Pamiętaj: oryginał + kopie = wszystkie obiekty.",
      "Węzeł <b>symetryczny</b> daje gładki łuk, <b>narożny</b> – ostre załamanie. <b>Shift</b> zaznacza wiele węzłów, a ikona <b>Wstaw nowe węzły</b> dodaje węzeł pośrodku segmentu.",
      "<b>Grupowanie</b> porządkuje rysunek i pozwala działać na kilku obiektach naraz."],
    n: ["Wiele kopii tego samego obiektu zrobimy poleceniem Edycja, Klonuj, Utwórz układ klonów. Uwaga na liczenie: jeśli narysowaliśmy jeden promień i chcemy dwanaście, potrzeba jedenastu duplikatów, bo oryginał też się liczy. Węzeł symetryczny zaokrągla segmenty, a narożny tworzy ostre załamanie. Shift pozwala zaznaczyć kilka węzłów naraz."],
    sl: "klon|układ|symetryczn|narożn|shift|wstaw|grup|duplikat"
  });
  nowa("graf-w2", 2, {
    t: "Operacje na ścieżkach", kr: "Operacje", min: 2,
    sl: "suma|różnic|przecię|wykluczen|operacj|łączy|wycina|część wspólna|otwór",
    n: ["Z prostych kształtów można zbudować prawie każdą ikonę, jeśli łączymy je czterema operacjami z menu Ścieżka.",
      "<b>Suma</b> łączy kształty w jeden. <b>Różnica</b> odejmuje jeden kształt od drugiego, więc wycina otwór. <b>Przecięcie</b> zostawia tylko część wspólną. <b>Wykluczenie</b> działa odwrotnie: usuwa część wspólną, a resztę zostawia.",
      "Przykład: z dużego koła odejmujemy mniejsze i powstaje pierścień."],
    pyt: "Chcesz zrobić pierścień z dwóch kół. Którą operację wybierzesz?",
    odp: "Różnicę – od dużego koła odejmujesz mniejsze, a na środku powstaje otwór.",
    u: ["<b>Suma</b> – łączy kształty w jeden.", "<b>Różnica</b> – wycina jeden kształt z drugiego (otwór).",
      "<b>Przecięcie</b> – zostawia tylko część wspólną.", "<b>Wykluczenie</b> – usuwa część wspólną, resztę zostawia.",
      "Menu: <b>Ścieżka → Suma / Różnica / Przecięcie / Wykluczenie</b>."]
  });

  /* ---------- Lekcja 6: wizytówka ---------- */
  dop("graf-w3", 0, {
    u: ["Wizytówka netto: <b>90 × 55 mm</b>. Brutto ze spadem 3 mm z każdej strony: <b>96 × 61 mm</b> (netto + 2 × spad).",
      "<b>Pole bezpieczne</b> – margines od krawędzi: tu trzymasz teksty i logo. Tło wyprowadź <b>aż do spadu</b>, inaczej po cięciu zostanie biały pasek.",
      "Do druku ok. <b>300 dpi</b>, do ekranu wystarczy 72–96 ppi. Raster mocno powiększony (ponad 10 razy) jest rozmyty.",
      "Przeliczanie: <b>mm : 25,4 = cale</b>, cale × 300 = piksele (90 mm ≈ 3,54 cala ≈ 1063 px).",
      "Prowadnicę ustawisz dokładnie, klikając ją <b>dwukrotnie</b> i wpisując położenie."],
    n: ["Typowa wizytówka ma 90 na 55 milimetrów – to wymiar netto. Spad to 3 milimetry z każdej strony, więc brutto liczymy dodając dwa spady: 90 plus 6 daje 96, a 55 plus 6 daje 61 milimetrów. Teksty trzymamy w polu bezpiecznym, a tło sięga do spadu, żeby po cięciu nie został biały pasek. Do druku potrzeba około 300 dpi, a do ekranu wystarczy 72 do 96. Żeby przeliczyć milimetry na piksele, dzielimy przez 25,4, żeby dostać cale, i mnożymy przez 300."],
    sl: "90|55|brutto|netto|pole bezpieczne|margines|dpi|ppi|cal|prowadnic|biały pasek"
  });
  dop("graf-w3", 1, {
    u: ["Kolejność pracy: <b>wymiary i spady → prowadnice → układ → teksty w polu bezpiecznym → eksport do PDF</b>.",
      "Gradient <b>liniowy</b> biegnie wzdłuż prostej, <b>kołowy</b> – od środka.",
      "<b>Plik → Importuj obraz z sieci</b> daje dostęp do rysunków społeczności Inkscape."],
    n: ["Pracę zawsze zaczynamy od wymiarów i spadów, potem prowadnice, układ, teksty w polu bezpiecznym, a na końcu eksport do PDF. Gradient liniowy prowadzi kolor wzdłuż prostej, a kołowy rozchodzi się od środka."],
    sl: "kolejność|liniow|kołow|importuj obraz"
  });

  /* ---------- Lekcja 7: grafiki informacyjne (1) ---------- */
  dop("graf-i1", 0, {
    u: ["Rodzaj danych decyduje o formie: <b>liniowy</b> – zmiany w czasie, <b>słupkowy</b> – porównania, <b>kołowy</b> – udział w całości, <b>mapa</b> – położenie.",
      "Uczciwy wykres: <b>opisane osie</b>, <b>źródło</b>, nieskrzywiona skala. <b>Ucięta oś</b> i efekty 3D to manipulacje – podnoszą współczynnik kłamstwa.",
      "Diagram biegunowy <b>Florence Nightingale</b> pokazał, że więcej żołnierzy umierało z niedożywienia i chorób niż od ran."],
    n: ["Rodzaj danych decyduje o wyborze wykresu. Zmiany w czasie pokazuje wykres liniowy, porównania – słupkowy, udział w całości – kołowy, a położenie – mapa. Uczciwy wykres ma opisane osie, podane źródło i nieuciętą skalę. Ucięta oś sprawia, że mała różnica wygląda na ogromną. Słynny diagram biegunowy Florence Nightingale pokazał, że więcej żołnierzy umierało z niedożywienia i chorób niż z powodu ran."],
    sl: "wykres liniowy|słupkow|kołow|ucięt|oś|3d|źródło|nightingale|biegunow"
  });
  dop("graf-i1", 1, {
    u: ["Infografika to inaczej <b>grafika informacyjna</b>. Może łączyć liczby, tekst i grafikę – zdjęcia nie są obowiązkowe.",
      "Przykłady: lata → <b>czas</b>; dzielnice → <b>przestrzeń</b>; rodzaje spraw → <b>kategorie</b>; struktura firmy → <b>hierarchia</b>.",
      "Dobra infografika: <b>jeden temat</b>, hierarchia informacji, spójna szata. Pracę zaczynasz od danych, potem wybierasz porządek i układ, a na końcu sprawdzasz czytelność."],
    n: ["Infografika to inaczej grafika informacyjna. Nie musi zawierać zdjęć – łączy liczby, tekst i grafikę. Lata uporządkujemy według czasu, dzielnice według przestrzeni, rodzaje spraw według kategorii, a strukturę firmy według hierarchii. Dobra infografika ma jeden temat i spójną szatę graficzną."],
    sl: "grafika informacyjna|zdjęci|przykład|lata|dzielnic|jeden temat|spójn"
  });
  dop("graf-i1", 2, {
    u: ["<b>Isotype</b>: jeden znak = ustalona liczba osób. Np. 90 osób, znak = 10 osób → <b>90 : 10 = 9 znaków</b>.",
      "Znaki ostrzegawcze: <b>żółty</b> widać z daleka, <b>czarny</b> daje kontrast, <b>czerwona ramka</b> podkreśla ważność."],
    n: ["W Isotype liczbę pokazujemy powtórzeniem znaku, więc żeby policzyć, ile znaków narysować, dzielimy liczbę osób przez wartość jednego znaku. Dziewięćdziesiąt osób, jeden ludzik to dziesięć osób – rysujemy dziewięć ludzików. Znaki ostrzegawcze są żółte, bo ten kolor widać z daleka, czarne elementy dają kontrast, a czerwona ramka podkreśla ważność."],
    sl: "isotype|ludzik|żółt|czarn|czerwon|ostrzegaw"
  });
  dop("graf-i1", 3, {
    u: ["<b>Wizualizacje danych</b>: wykresy, diagramy, kartogramy (mapy z danymi). <b>Grafiki narracyjne</b>: procesy, osie czasu, harmonogramy, schematy organizacyjne, mapy myśli."],
    n: ["Warto rozróżniać dwie grupy. Wizualizacje danych to wykresy, diagramy i kartogramy, czyli mapy z danymi. Grafiki narracyjne to procesy, osie czasu, harmonogramy, schematy organizacyjne i mapy myśli."],
    sl: "kartogram|harmonogram|mapy myśli|narracyjn"
  });

  /* ---------- Lekcja 8: grafiki informacyjne (2) ---------- */
  dop("graf-i2", 0, {
    u: ["Hierarchię pokazujesz <b>rozmiarem i kolorem</b> – widać, co jest najważniejsze.",
      "Wzorowa infografika: <b>tytuł i wstęp</b>, <b>legenda</b>, stonowane tło z akcentami, kolory rozróżniające kategorie.",
      "Przeładowanie leczymy <b>usuwaniem</b> zbędnych elementów.",
      "Rzetelność sprawdzasz w <b>źródłach</b>, nie po popularności. Przykład z podręcznika: Fernando Baptista tworzy infografiki dla National Geographic."],
    n: ["Hierarchię informacji pokazujemy rozmiarem i kolorem – od razu widać, co jest ważne. Wzorowa infografika ma tytuł i krótki wstęp, legendę, stonowane tło z kilkoma akcentami i kolory, które rozróżniają kategorie. Jeśli infografika jest przeładowana, nie dodajemy nic nowego, tylko usuwamy to, co zbędne. Rzetelność sprawdzamy w źródłach, a nie po tym, jak bardzo coś jest popularne."],
    sl: "tytuł|wstęp|legend|hierarchi|przeładowan|źródł|baptista"
  });
  dop("graf-i2", 1, {
    u: ["Symbolika koloru zależy od kultury. W Europie <b>czerń</b> – żałoba i śmierć, <b>czerwień</b> – dynamika, temperatura, krew."],
    n: ["Kolory mają znaczenie, ale zależy ono od kultury. W Europie czerń kojarzy się z żałobą i śmiercią, a czerwień z dynamiką, temperaturą albo krwią. Dlatego kolory trzeba wybierać świadomie."],
    sl: "czerń|żałob|kultur|symbolik"
  });
  dop("graf-i2", 2, {
    u: ["<b>Opinia odbiorcy</b> (test z kimś z grupy docelowej) pokazuje, czy infografika spełnia swój cel.",
      "Przykład z podręcznika: makulaturę można przerobić na papier od <b>5 do 7 razy</b>."],
    n: ["Na końcu pokazujemy projekt komuś z grupy odbiorców. Jego opinia mówi nam, czy infografika naprawdę spełnia swój cel."],
    sl: "opini|odbiorc|test|makulatur"
  });
  nowa("graf-i2", 3, {
    t: "Dobór metody do zadania", kr: "Powtórka", min: 2,
    sl: "logo|wymiar|stare zdjęcie|dane|wektoryz|retusz|skalow|infografik|dobór|który program",
    n: ["Na koniec rozdziału łączymy wszystko, czego się nauczyliście. Każde zadanie wymaga innej metody.",
      "<b>Logo</b>, które ma się skalować bez strat – to <b>wektoryzacja</b> w Inkscape. <b>Zdjęcie o złych wymiarach</b> – <b>skalowanie i kadrowanie</b> w GIMP-ie. <b>Stare, zniszczone zdjęcie</b> – <b>retusz</b>. <b>Dane i liczby</b> – <b>infografika</b>."],
    pyt: "Dostajesz zeskanowane, porysowane zdjęcie dziadka. Co z nim zrobisz?",
    odp: "Retusz w GIMP-ie – klonowanie lub uzdrawianie na kopii warstwy.",
    u: ["<b>Logo</b> do skalowania bez strat → <b>wektoryzacja</b> (Inkscape).",
      "<b>Zdjęcie o złych wymiarach</b> → <b>skalowanie i kadrowanie</b> (GIMP).",
      "<b>Stare, uszkodzone zdjęcie</b> → <b>retusz</b>.",
      "<b>Dane i liczby</b> → <b>infografika</b>."]
  });
})();
