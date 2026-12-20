/* ĆWICZENIA PRAKTYCZNE – rozdział 2 (grafika). Osobne etapy (nie misje): uczeń wykonuje polecenia z podręcznika w GIMP-ie / Inkscape,
   wgrywa wynik, a gra sprawdza plik automatycznie (praktyka.js) i daje ocenę częściową. Pełny opis kroków dla wszystkich – bez poziomów.
   Każdy etap jest wstawiany po odpowiedniej misji; `lekcje` bierzemy z misji-rodzica. Polecenia pochodzą z podręcznika (pole tasks w efekty.html). */
(function () {
  const F = window.FABULA;
  const W = (linie) => ({ det: linie, szp: linie, fan: linie, woj: linie, kas: linie, mun: linie });
  const k = (t) => `<kbd>${t}</kbd>`;
  const M = (...x) => x.map(k).join(" › ");   // ścieżka w menu: M("Plik","Otwórz…")

  const PRACOWNIA = (o) => ({
    typ: "misja", r: 2, bezPoziomu: true, cwiczenia: true,
    wstep: W([["n", o.n], ["s", o.s], ["p", "Każde ćwiczenie ma opis krok po kroku, tak jak w podręczniku. Im dokładniej wykonasz polecenie, tym wyższa ocena."]]),
    koniec: W([["s", o.k], ["p", "Pliki trafiły do akt sprawy."]])
  });

  const etapy = [
    /* ---------- 3.1 i 3.2: piksele, formaty, GIMP ---------- */
    Object.assign(PRACOWNIA({
      n: "Pracownia dowodów. Pachnie świeżym tonerem, a na stole leżą zdjęcia z akt.",
      s: "Dziś nie ma pytań z tablicy. Otwierasz program, wykonujesz polecenie i wgrywasz wynik. Sprawdzę go na miejscu.",
      k: "Dobra robota. Znasz już piksele, formaty i okno GIMP-a – to podstawa każdego śledztwa."
    }), {
      id: "r2-m1c", lekcja: "Ćwiczenia praktyczne · piksele, formaty, GIMP", tytul: { det: "Pracownia pikseli" }, rodzic: "r2-m1",
      zadania: {
        wszystkie: [
          { typ: "praktyka", plik: "pies.jpg", prog: "GIMP", fab: "Zanim cokolwiek udowodnimy, musimy zobaczyć, z czego składa się zdjęcie.",
            q: "Ćwiczenie 1. Otwórz dowolne zdjęcie w programie graficznym i powiększ je tak mocno, by zobaczyć pojedyncze piksele. Zapisz, ile pikseli ma szerokość i wysokość zdjęcia.",
            kroki: [`Pobierz <b>pies.jpg</b> (albo użyj dowolnego własnego zdjęcia JPEG lub PNG) i otwórz je w GIMP-ie: ${M("Plik", "Otwórz…")}.`,
              `<b>Powiększ obraz tak mocno, by zobaczyć piksele:</b> przytrzymaj ${k("Ctrl")} i przewijaj kółkiem myszy do przodu albo wybierz ${M("Widok", "Powiększenie", "16:1")}. Przy dużym powiększeniu widać siatkę kwadratowych pikseli.`,
              `<b>Sprawdź wymiary:</b> ${M("Obraz", "Skaluj obraz…")} – w oknie jest szerokość i wysokość w pikselach (te same dane widać w pasku stanu na dole). Zapisz sobie obie liczby, bo zapytamy o nie na końcu.`,
              `Okno ${k("Skaluj obraz")} zamknij przyciskiem ${k("Anuluj")}, żeby nic nie zmienić. Wgraj <b>to samo zdjęcie, które otworzyłeś</b> (oryginalny plik) poniżej i odpowiedz na pytania.`],
            spec: { fmt: ["jpeg", "png"], minW: 100, minH: 100 },
            pyt: [{ q: "Ile pikseli ma szerokość zdjęcia, które wgrałeś(-aś)?", licz: (i) => i.w, tol: 0, ph: "szerokość w px" }, { q: "Ile pikseli ma wysokość tego zdjęcia?", licz: (i) => i.h, tol: 0, ph: "wysokość w px" }],
            h: ["Wymiary zobaczysz w oknie Obraz › Skaluj obraz… albo w pasku stanu na dole okna GIMP-a.", "Szerokość to pierwsza liczba, wysokość – druga.", "Okno zamknij przyciskiem Anuluj, żeby nie zmienić zdjęcia."],
            why: "Obraz rastrowy składa się z pikseli. Jego wymiary to liczba pikseli w poziomie i w pionie." },
          { typ: "praktyka", plik: "tapeta.jpg", prog: "GIMP", fab: "{wrog} wysłał ten sam obraz w trzech formatach. Który plik jest najmniejszy, a który największy?",
            q: "Ćwiczenie 2. Porównaj rozmiary tego samego obrazu zapisanego w formatach JPEG, PNG i BMP. Który plik jest najmniejszy, a który największy? Dlaczego?",
            czesci: [{ etyk: "a) plik JPEG", spec: { fmt: ["jpeg"], minW: 100, minH: 100 } }, { etyk: "b) plik PNG", spec: { fmt: ["png"], takSamo: 0 } }, { etyk: "c) plik BMP", spec: { fmt: ["bmp"], takSamo: 0 } }],
            kroki: [`Pobierz <b>tapeta.jpg</b> (możesz użyć też dowolnego innego obrazu) i otwórz go w GIMP-ie: ${M("Plik", "Otwórz…")}.`,
              `Wyeksportuj obraz jako <b>JPEG</b>: ${M("Plik", "Eksportuj jako…")}, nazwa <b>obraz.jpg</b> › ${k("Eksportuj")} (jakość zostaw domyślną).`,
              `Wyeksportuj <b>ten sam obraz</b> jako <b>PNG</b> (nazwa <b>obraz.png</b>) i jako <b>BMP</b> (nazwa <b>obraz.bmp</b>): za każdym razem ${M("Plik", "Eksportuj jako…")} i zmiana rozszerzenia nazwy pliku. Nie zmieniaj niczego w obrazie między eksportami.`,
              `W Eksploratorze plików sprawdź rozmiary wszystkich trzech plików (prawy przycisk › Właściwości) i porównaj je. Wgraj wszystkie trzy pliki w pola poniżej, a potem odpowiedz na pytania.`],
            pyt: [{ q: "Ile razy plik BMP jest większy od pliku JPEG? (podziel rozmiar BMP przez rozmiar JPEG w KB, zaokrąglij do 1)", licz: (i, s, wsz) => { const b = wsz.find((x) => x.fmt === "bmp"), j = wsz.find((x) => x.fmt === "jpeg"); return b && j ? b.kb / j.kb : NaN; }, tolW: 0.1, ph: "np. 20" },
              { q: "Ile KB ma najmniejszy z trzech plików?", licz: (i, s, wsz) => Math.min(...wsz.map((x) => x.kb)), tol: 3, ph: "rozmiar w KB" }],
            h: ["Ten sam obraz zapisujesz trzy razy: Plik › Eksportuj jako… i zmieniasz rozszerzenie (.jpg, .png, .bmp).", "BMP nie ma kompresji, więc jest największy. JPEG kompresuje stratnie, więc zwykle jest najmniejszy.", "Rozmiary w KB zobaczysz we Właściwościach pliku w Eksploratorze."],
            why: "JPEG (kompresja stratna) daje najmniejszy plik, PNG (kompresja bezstratna) jest większy, a BMP (bez kompresji) największy – zapisuje każdy piksel." },
          { typ: "praktyka", pliki: [], prog: "GIMP", fab: "Czas przygotować własne płótno: pierwszy krok każdego projektu graficznego.",
            q: "Ćwiczenie 3. Uruchom GIMP i włącz tryb jednego okna. Utwórz nowy dokument 800 × 600 px, wypełnij go kolorem tła i narysuj coś pędzlem o dwóch różnych rozmiarach.",
            kroki: [`Uruchom GIMP i włącz tryb jednego okna: ${M("Okna", "Tryb jednego okna")}. Odszukaj: <b>przybornik</b> (po lewej), okno <b>Warstwy</b> (po prawej), <b>pasek stanu</b> (na dole) i <b>menu górne</b>.`,
              `Utwórz nowy dokument: ${M("Plik", "Nowy…")}, ustaw szerokość <b>800</b> px i wysokość <b>600</b> px › ${k("OK")}.`,
              `<b>Wypełnij tło kolorem:</b> kliknij prostokąt <b>koloru pierwszego planu</b> w przyborniku, wybierz kolor (nie biały!) › ${k("OK")}, potem ${M("Edycja", "Wypełnij kolorem pierwszego planu")}.`,
              `Wybierz narzędzie ${k("Pędzel")} (klawisz ${k("P")}), zmień kolor pierwszego planu na inny, ustaw w Opcjach narzędzia <b>Rozmiar 10</b> i narysuj coś. Potem ustaw <b>Rozmiar 60</b> i narysuj coś jeszcze.`,
              `${M("Plik", "Eksportuj jako…")} › nazwa <b>moje-plotno.png</b> › ${k("Eksportuj")}. Wgraj plik poniżej.`],
            spec: { fmt: ["png", "jpeg"], w: 800, h: 600, tloRysunek: true },
            h: ["Nowy dokument: Plik › Nowy… i wpisz 800 × 600.", "Tło wypełnisz poleceniem Edycja › Wypełnij kolorem pierwszego planu. Wcześniej wybierz kolor inny niż biały.", "Rozmiar pędzla zmieniasz w Opcjach narzędzia (panel po lewej, pod przybornikiem)."],
            why: "Nowy dokument ma wymiary, które podajemy w pikselach. Tło wypełniamy kolorem, a pędzlem rysujemy odręcznie – rozmiar pędzla zmieniamy w opcjach narzędzia." },
          { typ: "praktyka", pliki: [], prog: "GIMP", fab: "{wrog} zostawił ikonę z wielkich, kwadratowych pikseli. Narysuj własną w tym samym stylu.",
            q: "Ćwiczenie 4. Za pomocą wielokrotnie powielanego kształtu (kwadratu) i różnych odcieni szarości (między białą i czarną) utwórz grafikę w stylu pixel art.",
            kroki: [`Utwórz mały obraz: ${M("Plik", "Nowy…")}, szerokość i wysokość <b>32</b> px › ${k("OK")}. Przybliż go (${k("Ctrl")} + kółko myszy albo ${M("Widok", "Powiększenie", "8:1")}), żeby widzieć pojedyncze piksele.`,
              `Wybierz narzędzie ${k("Ołówek")} (klawisz ${k("N")}) – rysuje twardą krawędzią, bez wygładzania. W Opcjach narzędzia ustaw <b>Rozmiar 1</b>: jedno kliknięcie = jeden kwadratowy piksel.`,
              `Rysuj pikselami tylko <b>odcieniami szarości</b>: kliknij kolor pierwszego planu i wybierz szarość (jasną, średnią, ciemną, czarną). Użyj co najmniej <b>3 różnych odcieni</b>. Narysuj np. ikonę, twarz albo statek.`,
              `${M("Plik", "Eksportuj jako…")} › nazwa <b>pixel-art.png</b> › ${k("Eksportuj")}. Wgraj plik poniżej i odpowiedz na pytanie.`],
            spec: { fmt: ["png"], minW: 16, minH: 16, niepusty: true, szarosci: { min: 3 } },
            pyt: [{ q: "Ile pikseli ma szerokość Twojego obrazka?", licz: (i) => i.w, tol: 0, ph: "szerokość w px" }],
            h: ["Ołówek (N) rysuje ostre piksele, Pędzel – rozmyte.", "Szarość wybierzesz w oknie koloru: gdy składowe R, G i B mają tę samą wartość, kolor jest szary.", "Obraz ma być mały (np. 32 × 32 px) – wtedy każdy piksel jest widoczny."],
            why: "Obraz rastrowy to siatka pikseli. Przy dużym powiększeniu każdy piksel jest widocznym kwadratem – pixel art wykorzystuje to jako styl." },
          { typ: "praktyka", pliki: ["tabela.jpg"], prog: "GIMP", fab: "Dziennik z wynikami ma 12 wierszy. Do raportu potrzebny jest skrót: nagłówek i co drugi wiersz.",
            q: "Ćwiczenie 5. Na podstawie zrzutu tabeli (o co najmniej 10 wierszach) przygotuj nową tabelę, w której znajdzie się nagłówek i tylko co drugi wiersz: 1., 3., 5., 7., 9. i 11.",
            kroki: [`Pobierz <b>tabela.jpg</b> (zrzut tabeli: nagłówek i 12 wierszy, każdy ma 64 px wysokości) i otwórz go w GIMP-ie. Pracuj na tym pliku, nie na własnym zrzucie.`,
              `Włącz siatkę co 64 px: ${M("Obraz", "Konfiguruj siatkę…")} (odstęp 64) i ${M("Widok", "Przyciągaj do siatki")}. Wiersze będą się wtedy równo układać.`,
              `Wybierz ${k("Zaznaczanie prostokątne")} (klawisz ${k("R")}), zaznacz <b>nagłówek</b> (pierwsze 64 px od góry, na całą szerokość) i skopiuj: ${k("Ctrl")}+${k("C")}. Wklej do nowego obrazu: ${M("Edycja", "Wklej jako", "Nowy obraz")}.`,
              `W nowym obrazie ustaw wysokość <b>448</b> px (7 wierszy po 64 px): ${M("Obraz", "Rozmiar płótna…")}, rozepnij łańcuch, „Zmień rozmiar warstw: Wszystkie warstwy” › ${k("Zmień rozmiar")}.`,
              `Wróć do tabeli i dla wierszy <b>1., 3., 5., 7., 9. i 11.</b> zaznacz je, skopiuj i wklej do nowego obrazu: ${M("Edycja", "Wklej jako", "Nowa warstwa")}. Przesuń każdą warstwę (narzędzie ${k("Przesuwanie")}, klawisz ${k("M")}) pod poprzednią – bez przerw.`,
              `${M("Plik", "Eksportuj jako…")} › <b>tabela-skrot.jpg</b> (JPEG lub PNG) › ${k("Eksportuj")}. Wgraj plik.`],
            spec: { fmt: ["jpeg", "png"], niepusty: true, rel: { zrodlo: "tabela.jpg", w: 1, h: 7 / 13, tol: 0.08, etH: "Wysokość: nagłówek i 6 wierszy (ok. 448 px)" } },
            h: ["Nowa tabela ma mieć tę samą szerokość (1000 px) i 7 wierszy po 64 px = 448 px wysokości.", "Wiersze oznaczone numerami: 1., 3., 5., 7., 9., 11. Nagłówek to wiersz zerowy.", "Siatka co 64 px pomaga ułożyć wklejone wiersze pod sobą."],
            why: "Tabelę na zrzucie ekranu można przerobić jak każdy obraz rastrowy: zaznaczamy fragmenty, kopiujemy je i układamy w nowym obrazie." }
        ]
      }
    }),

    /* ---------- 3.5 i 3.6: fotomontaż i retusz ---------- */
    Object.assign(PRACOWNIA({
      n: "Pracownia dowodów, część druga. Na stole: samochód, krajobraz i dwa zniszczone zdjęcia.",
      s: "Tym razem pracujesz na warstwach: fotomontaż i retusz. Sprawdzę, czy poprawki są tam, gdzie powinny.",
      k: "Fotomontaż i retusz za Tobą. Teraz łatwiej rozpoznasz fałszerstwo."
    }), {
      id: "r2-m3c", lekcja: "Ćwiczenia praktyczne · fotomontaż i retusz", tytul: { det: "Pracownia dowodów II" }, rodzic: "r2-m3",
      zadania: {
        wszystkie: [
          { typ: "praktyka", pliki: ["samochod.jpg", "krajobraz.jpg", "montaz.pdf"], prog: "GIMP", fab: "Trzeba umieścić samochód na tle krajobrazu – tak jak na wzorze w pliku montaz.pdf.",
            q: "Ćwiczenie 4. Ze zdjęć samochod.jpg i krajobraz.jpg wykonaj fotomontaż pokazany w pliku montaz.pdf.",
            kroki: [`Pobierz oba zdjęcia i plik wzoru <b>montaz.pdf</b> (zobacz, jak ma wyglądać efekt). W GIMP-ie otwórz oba zdjęcia jako warstwy: ${M("Plik", "Otwórz jako warstwy…")}.`,
              `W oknie <b>Warstwy</b> zaznacz warstwę ze zdjęciem samochodu i dodaj <b>białą maskę warstwy</b>: ${M("Warstwa", "Maska", "Dodaj maskę warstwy…")} › Biała (pełna nieprzezroczystość).`,
              `Zaznacz <b>prostokąt maski</b> (nie samą warstwę!). Narzędziem ${k("Pędzel")} i kolorem <b>czarnym</b> zamaluj wszystko oprócz samochodu (do poprawek użyj koloru białego). Aby rysować dokładnie, powiększ widok.`,
              `Ustaw samochód na właściwym miejscu narzędziem ${k("Przesunięcie")} (klawisz ${k("M")}). Warstwa z krajobrazem ma być pod spodem. Jeśli chcesz, dodaj cień: nowa warstwa między warstwami, czarna pozioma linia i ${M("Filtry", "Rozmycie")}.`,
              `Wyeksportuj wynik: ${M("Plik", "Eksportuj jako…")} › JPEG lub PNG. Wgraj plik poniżej.`],
            spec: { fmt: ["jpeg", "png"], montaz: { tlo: "krajobraz.jpg" }, minW: 400, minH: 200 },
            h: ["Plik › Otwórz jako warstwy… wczyta oba zdjęcia od razu na osobne warstwy.", "Biała maska pokazuje wszystko; czarnym pędzlem ukrywasz to, co ma zniknąć (np. tło wokół samochodu).", "Warstwa z krajobrazem powinna być na dole, a samochód nad nią."],
            why: "Fotomontaż łączy fragmenty kilku zdjęć na osobnych warstwach. Maska warstwy pozwala ukryć niepotrzebne tło bez trwałego usuwania pikseli." },
          { typ: "praktyka", pliki: ["pekniecia.jpg", "koszula.jpg"], prog: "GIMP", fab: "Dwa zniszczone zdjęcia z archiwum: ściana z pęknięciami i koszula z plamą. Trzeba je naprawić.",
            q: "Ćwiczenie 5. Wyretuszuj fotografie: a) pęknięcia na zdjęciu ściany (np. w pliku pekniecia.jpg), b) plamę na zdjęciu koszuli (np. w pliku koszula.jpg).",
            czesci: [{ etyk: "a) ściana bez pęknięć", spec: { fmt: ["jpeg", "png"], zmiana: { zrodlo: "pekniecia.jpg", min: 0.0015, max: 0.35 } } }, { etyk: "b) koszula bez plamy", spec: { fmt: ["jpeg", "png"], zmiana: { zrodlo: "koszula.jpg", min: 0.0015, max: 0.35 } } }],
            kroki: [`Pobierz <b>pekniecia.jpg</b> i <b>koszula.jpg</b>. Pracuj na jednym zdjęciu naraz: ${M("Plik", "Otwórz…")}.`,
              `<b>Powiel warstwę</b> ze zdjęciem (${M("Warstwa", "Powiel warstwę")}), aby pracować na kopii – łatwiej porównasz zdjęcie przed zmianami i po nich.`,
              `<b>a)</b> Na ścianie użyj narzędzia ${k("Klonowanie")} (stempel, klawisz ${k("C")}): z ${k("Ctrl")} kliknij czysty fragment ściany (próbka), potem maluj nim po pęknięciu. Możesz też użyć ${k("Pędzla korygującego")} (klawisz ${k("H")}). Popraw wszystkie pęknięcia.`,
              `<b>b)</b> Na koszuli zrób to samo z plamą: pobierz próbkę czystej tkaniny obok plamy i zamaluj plamę. Zmieniaj rozmiar pędzla, żeby nie zostawić śladów.`,
              `Wyeksportuj każde poprawione zdjęcie osobno: ${M("Plik", "Eksportuj jako…")} (JPEG lub PNG), <b>bez zmiany rozmiaru zdjęcia</b>. Wgraj oba pliki w odpowiednie pola.`],
            h: ["Klonowanie: Ctrl + klik wybiera próbkę, potem malujesz tą próbką po uszkodzeniu.", "Pędzel korygujący działa podobnie, ale lepiej dopasowuje kolory.", "Nie zmieniaj rozmiaru zdjęcia – eksportuj w oryginalnych wymiarach."],
            why: "Retusz polega na zakryciu uszkodzeń fragmentami zdrowych części zdjęcia. Pracujemy na kopii warstwy, żeby można było porównać efekt z oryginałem." },
          { typ: "praktyka", pliki: ["monitor.jpg", "tapeta.jpg"], prog: "GIMP", fab: "Na pustym ekranie monitora ma się pojawić tapeta.",
            q: "Z plików monitor.jpg i tapeta.jpg przygotuj fotomontaż przedstawiający monitor z tapetą na pulpicie.",
            kroki: [`Pobierz oba pliki. ${M("Plik", "Otwórz jako warstwy…")} – tapeta ma być nad monitorem.`,
              `Dopasuj rozmiar tapety do ekranu: narzędzie ${k("Skalowanie")} (${k("Shift")}+${k("S")}), a potem ${k("Przesunięcie")} (${k("M")}) – ustaw tapetę na ekranie monitora. Jeśli tapeta wystaje, dodaj <b>maskę warstwy</b> i zamaluj nadmiar.`,
              `${M("Plik", "Eksportuj jako…")} › JPEG lub PNG. Wgraj plik poniżej.`],
            spec: { fmt: ["jpeg", "png"], montaz: { tlo: "monitor.jpg" }, minW: 400, minH: 200 },
            h: ["Otwórz jako warstwy – tapeta ma być na górze.", "Skalowanie warstwy: Shift + S; przesuwanie: M.", "Nadmiar tapety ukryj maską warstwy."],
            why: "Fotomontaż powstaje z warstw: tło (monitor) i wstawiony element (tapeta), dopasowany skalowaniem i maską." },
          { typ: "praktyka", plik: "plamy.jpg", prog: "GIMP", fab: "Na kubku z dowodów widać plamy.",
            q: "Usuń plamy z kubka w pliku plamy.jpg.",
            kroki: [`Pobierz <b>plamy.jpg</b>, otwórz je w GIMP-ie i powiel warstwę.`, `Narzędziem ${k("Klonowanie")} (${k("C")}) lub ${k("Pędzlem korygującym")} (${k("H")}) zakryj wszystkie plamy: z ${k("Ctrl")} wybierz czysty fragment kubka i maluj po plamie.`, `Wyeksportuj zdjęcie w oryginalnych wymiarach (JPEG lub PNG) i wgraj poniżej.`],
            spec: { fmt: ["jpeg", "png"], zmiana: { zrodlo: "plamy.jpg", min: 0.0015, max: 0.35 } },
            h: ["Klonowanie: Ctrl + klik = próbka.", "Maluj małymi pociągnięciami.", "Nie zmieniaj rozmiaru zdjęcia."],
            why: "Retusz plam to zakrywanie ich fragmentami czystej powierzchni." },
          { typ: "praktyka", plik: "wycieczka.jpg", prog: "GIMP", fab: "Na zdjęciu z wycieczki jest coś, czego nie powinno być.",
            q: "Otwórz zdjęcie wycieczka.jpg. Usuń wybrany obiekt ze zdjęcia i wypełnij puste miejsce tak, aby nie było widać, że coś tam było.",
            kroki: [`Pobierz <b>wycieczka.jpg</b> i otwórz je w GIMP-ie. Wybierz obiekt do usunięcia (np. osobę lub przedmiot w tle).`, `Powiel warstwę. Zaznacz obiekt narzędziem ${k("Lasso")} (${k("F")}) i usuń go – potem zamaluj puste miejsce ${k("Klonowaniem")} (${k("C")}) próbkami z otoczenia, żeby tło wyglądało naturalnie.`, `Wyeksportuj zdjęcie w oryginalnych wymiarach (JPEG lub PNG) i wgraj poniżej.`],
            spec: { fmt: ["jpeg", "png"], zmiana: { zrodlo: "wycieczka.jpg", min: 0.004, max: 0.4 } },
            h: ["Zaznacz obiekt Lassem (F).", "Puste miejsce wypełnij klonowaniem z sąsiedniego tła.", "Zmieniaj próbki, żeby nie było powtarzających się wzorów."],
            why: "Usuwanie obiektu to zaznaczenie i wypełnienie miejsca fragmentami otoczenia tak, by tło wyglądało naturalnie." }
        ]
      }
    }),

    /* ---------- dla chętnych: ocena celująca (po lekcji 3/3) ---------- */
    Object.assign(PRACOWNIA({
      n: "Dodatkowa pracownia – tylko dla tych, którzy chcą więcej. Na stole leżą kolejne dowody do obróbki.",
      s: "Te zadania są nieobowiązkowe. Kto zrobi kilka z nich dobrze, może dostać ocenę celującą. Pliki do pracy pobierz z zadania – nie używaj własnych zdjęć.",
      k: "Świetna robota. Ta wiedza przyda się przy każdym fałszerstwie, jakie spotkasz."
    }), {
      id: "r2-m3e", opcja: true, lekcja: "Dla chętnych · ocena celująca", tytul: { det: "Dla chętnych – celujący" }, rodzic: "r2-m3c",
      zadania: {
        wszystkie: [
          { typ: "praktyka", pliki: ["ogrody.jpg"], prog: "GIMP", fab: "Raport potrzebuje bogatszego ogrodu. Powiel wybrane rośliny tak, żeby nikt się nie domyślił.",
            q: "Dla chętnych 1. Narzędziem Klonowanie powiel wybrany fragment zdjęcia ogrody.jpg w innym miejscu (np. krzew albo drzewko), tak aby wyglądało naturalnie.",
            kroki: [`Pobierz <b>ogrody.jpg</b> i otwórz je w GIMP-ie. Powiel warstwę: ${k("Shift")}+${k("Ctrl")}+${k("D")}.`,
              `Wybierz ${k("Klonowanie")} (klawisz ${k("C")}), ${k("Ctrl")} + klik na wybranym fragmencie (to próbka), potem maluj w innym miejscu małymi pociągnięciami.`,
              `Zadbaj o naturalny wygląd: zmień rozmiar i twardość pędzla, nie powielaj tego samego kształtu dwa razy obok siebie.`,
              `Wymiary zostaw bez zmian. ${M("Plik", "Eksportuj jako…")} › JPEG lub PNG. Wgraj plik.`],
            spec: { fmt: ["jpeg", "png"], zmiana: { zrodlo: "ogrody.jpg", min: 0.01, max: 0.45 } },
            h: ["Klonowanie: Ctrl + klik wybiera próbkę.", "Maluj małymi pociągnięciami, zmieniaj próbkę.", "Nie zmieniaj rozmiaru zdjęcia."],
            why: "Klonowanie kopiuje piksele z jednego miejsca w drugie – tak samo działa retusz, ale też fałszowanie zdjęć." },
          { typ: "praktyka", pliki: ["panorama.jpg", "pies.jpg"], prog: "GIMP", fab: "Z dwóch zdjęć złóż jeden krajobraz, którego nigdy nie było.",
            q: "Dla chętnych 2. Wykonaj fotomontaż krajobrazu: tłem ma być panorama.jpg, a na niej umieść pies.jpg (lub jego fragment) tak, żeby wyglądało to wiarygodnie.",
            kroki: [`${M("Plik", "Otwórz jako warstwy…")} – wybierz oba pliki. Panorama ma być na dole (tło), pies na górze.`,
              `Dopasuj wielkość psa narzędziem ${k("Skalowanie")} (${k("Shift")}+${k("S")}) i ustaw go w ciekawym miejscu krajobrazu. Zbędne tło psa usuń gumką lub maską warstwy.`,
              `Rozmiar całego obrazu zostaw taki jak panoramy. ${M("Plik", "Eksportuj jako…")} › JPEG lub PNG. Wgraj plik.`],
            spec: { fmt: ["jpeg", "png"], montaz: { tlo: "panorama.jpg" }, minW: 800, minH: 400 },
            h: ["Otwórz jako warstwy – panorama na dole.", "Maska warstwy lub gumka usuwa tło psa.", "Rozmiaru obrazu nie zmieniaj."],
            why: "Fotomontaż łączy warstwy z różnych zdjęć. Wiarygodność daje dopasowanie rozmiaru i dokładne wycięcie elementu." },
          { typ: "praktyka", pliki: ["uszkodzone.jpg"], prog: "GIMP", fab: "Zdjęcie z archiwum jest podarte, porysowane i poplamione. Trzeba je odnowić.",
            q: "Dla chętnych 3. Napraw uszkodzone zdjęcie (uszkodzone.jpg), korzystając z różnych narzędzi programu GIMP.",
            kroki: [`Pobierz <b>uszkodzone.jpg</b> i otwórz je w GIMP-ie. Powiel warstwę, żeby nie pracować na oryginale.`,
              `<b>Rysy i plamy:</b> ${k("Pędzel korygujący")} (klawisz ${k("H")}) albo ${k("Klonowanie")} (${k("C")}): ${k("Ctrl")} + klik na czystym fragmencie, potem maluj po uszkodzeniu.`,
              `<b>Pyłki:</b> ${M("Filtry", "Wzmocnienie", "Usuń plamki…")}. <b>Naddarty róg:</b> zaznacz biały obszar i wypełnij go klonowaniem z sąsiedniego nieba.`,
              `Wymiary zostaw bez zmian. ${M("Plik", "Eksportuj jako…")} › JPEG lub PNG. Wgraj plik.`],
            spec: { fmt: ["jpeg", "png"], zmiana: { zrodlo: "uszkodzone.jpg", min: 0.004, max: 0.5 } },
            h: ["Do rys i plam użyj pędzla korygującego lub klonowania.", "Pyłki usuniesz filtrem Usuń plamki.", "Naddarty róg wypełnij klonowaniem nieba."],
            why: "Odnowienie zdjęcia to połączenie kilku narzędzi: klonowania, pędzla korygującego i filtrów." },
          { typ: "praktyka", pliki: ["t03-zad11.jpg", "krajobraz.jpg"], prog: "GIMP", fab: "Agencja chce zobaczyć, jak jej billboard wyglądałby przy ulicy.",
            q: "Dla chętnych 4. Wykonaj projekt billboardu reklamowego i umieść go w zdjęciu otoczenia (t03-zad11.jpg). Na billboardzie może być zdjęcie krajobraz.jpg i napis.",
            kroki: [`${M("Plik", "Otwórz jako warstwy…")} – wybierz t03-zad11.jpg (tło) i krajobraz.jpg (zdjęcie na billboard).`,
              `Zmniejsz krajobraz (${k("Shift")}+${k("S")}) do rozmiaru billboardu i ustaw go na zdjęciu – np. nad drzewami albo obok latarni.`,
              `Dodaj napis (${k("Tekst")}, klawisz ${k("T")}) i ramkę billboardu. Możesz użyć narzędzia ${k("Perspektywa")} (${k("Shift")}+${k("P")}), żeby billboard pasował do ujęcia.`,
              `Rozmiar całego obrazu zostaw taki jak t03-zad11.jpg. ${M("Plik", "Eksportuj jako…")} › JPEG lub PNG. Wgraj plik.`],
            spec: { fmt: ["jpeg", "png"], montaz: { tlo: "t03-zad11.jpg" }, minW: 600, minH: 800 },
            h: ["Tło to t03-zad11.jpg – jego rozmiaru nie zmieniaj.", "Napis dodasz narzędziem Tekst.", "Perspektywa (Shift+P) dopasuje billboard do ujęcia."],
            why: "Projekt reklamowy sprawdza się, wstawiając go w zdjęcie rzeczywistego otoczenia – tak powstaje wizualizacja billboardu." }
        ]
      }
    }),

    /* ---------- 4.2 Inkscape ---------- */
    Object.assign(PRACOWNIA({
      n: "Pracownia dowodów. Na ekranie pusta kartka Inkscape'a.",
      s: "Teraz grafika wektorowa. Narysujesz ścieżkę, zmienisz jej kształt, pokolorujesz znak i wyeksportujesz go do PNG.",
      k: "Ścieżki, węzły i eksport do PNG – to podstawa pracy w Inkscape."
    }), {
      id: "r2-m4c", lekcja: "Ćwiczenia praktyczne · Inkscape", tytul: { det: "Pracownia wektorów" }, rodzic: "r2-m4",
      zadania: {
        wszystkie: [
          { typ: "praktyka", pliki: [], prog: "Inkscape", fab: "Fałszywe logo zostało narysowane piórem. Sprawdźmy, czy potrafisz robić to samo.",
            q: "Ćwiczenie 1. Uruchom Inkscape, narysuj piórem dowolną ścieżkę (co najmniej 6 węzłów) i zapisz rysunek jako Inkscape SVG.",
            kroki: [`Uruchom Inkscape. Wybierz narzędzie ${k("Pióro")} (klawisz ${k("B")}).`,
              `Narysuj ścieżkę: <b>klikaj</b>, żeby wstawiać kolejne węzły (łączą je segmenty). Jeśli podczas kliknięcia przeciągniesz mysz, nadasz segmentowi łuk. Zakończ rysowanie klawiszem ${k("Enter")}. Zrób co najmniej 6 węzłów.`,
              `Zapisz rysunek: ${M("Plik", "Zapisz jako…")}, typ pliku <b>Inkscape SVG</b>, nazwa np. <b>sciezka.svg</b>. Wgraj ten plik poniżej.`],
            spec: { fmt: ["svg"], svg: { minPath: 1, minNodes: 6 } },
            h: ["Pióro to klawisz B. Klikasz węzły, Enter kończy ścieżkę.", "Zapis: Plik › Zapisz jako… › typ Inkscape SVG.", "Potrzebujesz co najmniej 6 kliknięć."],
            why: "Ścieżka składa się z węzłów połączonych segmentami. Inkscape zapisuje ją domyślnie jako SVG." },
          { typ: "praktyka", pliki: [], prog: "Inkscape", fab: "{wrog} zmienił kształt na fałszywym logo, przesuwając węzły. Zrób to samo na własnym kształcie.",
            q: "Ćwiczenie 2. Narysuj prostokąt, zamień go w ścieżkę i zmień jego kształt, przeciągając węzły.",
            kroki: [`Wybierz narzędzie ${k("Prostokąt")} (klawisz ${k("R")}) i narysuj prostokąt.`,
              `Zamień go w ścieżkę: zaznacz go i wybierz ${M("Ścieżka", "Obiekt w ścieżkę")} (${k("Shift")}+${k("Ctrl")}+${k("C")}). Dopiero wtedy ma węzły, które można edytować.`,
              `Wybierz ${k("Narzędzie węzłów")} (klawisz ${k("N")}) i <b>przeciągnij kilka węzłów</b> w inne miejsca – z prostokąta zrób np. latawiec albo strzałkę. Możesz dodać węzeł, klikając dwukrotnie na segment.`,
              `Zapisz jako Inkscape SVG (np. <b>ksztalt.svg</b>) i wgraj plik.`],
            spec: { fmt: ["svg"], svg: { minPath: 1, bezKsztaltow: true, minNodes: 4 } },
            h: ["Prostokąt to klawisz R, narzędzie węzłów – N.", "Bez zamiany w ścieżkę (Shift + Ctrl + C) węzłów nie da się przesuwać.", "W pliku nie może zostać gotowy prostokąt – tylko ścieżka."],
            why: "Gotowy kształt (prostokąt) zamieniamy w ścieżkę, żeby swobodnie edytować jego węzły." },
          { typ: "praktyka", pliki: [], prog: "Inkscape", fab: "Fałszywe logo ma kilka kolorów. Przygotuj własny znak w kolorach.",
            q: "Ćwiczenie 3. Narysuj prosty znak z co najmniej trzech obiektów w trzech różnych kolorach wypełnienia, każdy z konturem.",
            kroki: [`Narysuj trzy obiekty (np. kształt z ćwiczenia 2, koło i trójkąt Piórem) tak, aby się częściowo nakładały.`,
              `<b>Wypełnienie:</b> zaznacz obiekt i kliknij kolor w palecie na dole okna. <b>Kontur:</b> kliknij kolor z klawiszem ${k("Shift")}.`,
              `Użyj <b>trzech różnych</b> kolorów wypełnienia. Zapisz jako Inkscape SVG (np. <b>znak.svg</b>) i wgraj plik.`],
            spec: { fmt: ["svg"], svg: { minElem: 3, minKolory: 3 } },
            h: ["Zwykłe kliknięcie koloru = wypełnienie, Shift + kliknięcie = kontur.", "Kolory muszą być różne – sprawdzimy ich liczbę.", "Nie scalaj obiektów w jeden – ma być co najmniej 3."],
            why: "Każdy obiekt wektorowy ma własne wypełnienie i kontur, które można zmieniać niezależnie." },
          { typ: "praktyka", pliki: [], prog: "Inkscape", fab: "Fałszywe logo trzeba wysłać drukarni jako obrazek rastrowy. Wyeksportuj swój znak do PNG.",
            q: "Ćwiczenie 4. Wyeksportuj swój znak z ćwiczenia 3 do pliku PNG o szerokości dokładnie 800 px.",
            kroki: [`Otwórz plik <b>znak.svg</b> z ćwiczenia 3.`,
              `Otwórz okno eksportu: ${M("Plik", "Eksportuj…")} (${k("Shift")}+${k("Ctrl")}+${k("E")}). Wybierz zakres <b>Rysunek</b>.`,
              `W polu <b>Szerokość</b> wpisz <b>800</b> (piksele) i ${k("Enter")}, format <b>PNG</b>, nazwa np. <b>znak800.png</b> › ${k("Eksportuj")}. Wgraj plik.`],
            spec: { fmt: ["png"], w: 800 },
            h: ["Eksport to Shift + Ctrl + E.", "Wybierz zakres Rysunek i wpisz szerokość 800 px.", "Format musi być PNG."],
            why: "Z grafiki wektorowej możemy wyeksportować raster o dowolnym rozmiarze – tracimy wtedy informację o ścieżkach." },
          { typ: "praktyka", pliki: [], prog: "Inkscape", fab: "{pomocnik} chce zobaczyć, czemu logo wektorowe ma się nie rozmywać.",
            q: "Ćwiczenie 5. Wyeksportuj ten sam znak do dwóch plików PNG: małego (200 px) i dużego (2000 px szerokości). Porównaj je po powiększeniu.",
            czesci: [{ etyk: "a) mały PNG (200 px)", spec: { fmt: ["png"], w: 200 } }, { etyk: "b) duży PNG (2000 px)", spec: { fmt: ["png"], w: 2000 } }],
            kroki: [`Znów otwórz <b>znak.svg</b> i użyj ${M("Plik", "Eksportuj…")}, zakres <b>Rysunek</b>.`,
              `Pierwszy plik: szerokość <b>200</b> px, nazwa <b>maly.png</b>. Drugi: szerokość <b>2000</b> px, nazwa <b>duzy.png</b>. Wgraj oba w odpowiednie pola.`,
              `Porównaj oba pliki po powiększeniu na ekranie. Każdy powstał z tego samego SVG – ale <b>SVG</b> możesz powiększać w nieskończoność, a PNG tylko do swojego rozmiaru.`],
            pyt: [{ q: "Ile razy szerszy jest plik b) od pliku a)?", licz: (i, s, wsz) => (wsz.length > 1 ? Math.max(...wsz.map((x) => x.w)) / Math.min(...wsz.map((x) => x.w)) : NaN), tol: 0.1, ph: "liczba" }],
            h: ["Eksportuj dwa razy z różną szerokością.", "Małe: 200 px, duże: 2000 px.", "2000 : 200 = 10."],
            why: "Plik wektorowy skaluje się bez strat, a każdy wyeksportowany PNG ma już stały rozmiar w pikselach." }
        ]
      }
    }),

    /* ---------- 4.3–4.4 wektoryzacja ---------- */
    Object.assign(PRACOWNIA({
      n: "Pracownia dowodów. Tym razem rysujemy przybory kreślarskie.",
      s: "Obrysujesz zdjęcie, powielisz kształty, złożysz ikony z prostych figur i na koniec narysujesz zestaw 12 kredek. Wszystko w grafice wektorowej.",
      k: "Rysunki wektorowe gotowe. Można je powiększać bez utraty jakości."
    }), {
      id: "r2-m5c", lekcja: "Ćwiczenia praktyczne · wektoryzacja", tytul: { det: "Pracownia wektorów II" }, rodzic: "r2-m5",
      zadania: {
        wszystkie: [
          { typ: "praktyka", plik: "monitor.jpg", prog: "Inkscape", fab: "Fałszerz zostawił tylko zdjęcie monitora. Zamień je w czysty rysunek wektorowy.",
            q: "Ćwiczenie 1. Wczytaj zdjęcie monitora do Inkscape i obrysuj jego kontur oraz ekran Piórem (ręczna wektoryzacja).",
            kroki: [`Pobierz <b>monitor.jpg</b> i zaimportuj do Inkscape: ${M("Plik", "Importuj…")} (zostaw osadzenie obrazu).`,
              `Narzędziem ${k("Pióro")} (${k("B")}) obrysuj <b>obudowę monitora</b>, potem <b>ekran</b> i <b>podstawę</b> – klikaj kolejne węzły i zamykaj ścieżkę kliknięciem w pierwszy węzeł. Zrób co najmniej 3 ścieżki.`,
              `Każdą ścieżkę pokoloruj innym kolorem (okno <b>Wypełnienie i kontur</b>, ${k("Ctrl")}+${k("Shift")}+${k("F")}).`,
              `<b>Usuń zdjęcie-podkład:</b> zaznacz je kliknięciem i naciśnij ${k("Delete")}. Zapisz jako <b>Inkscape SVG</b> i wgraj plik.`],
            spec: { fmt: ["svg"], svg: { minPath: 3, minNodes: 10, minKolory: 2 } },
            h: ["Pióro to B; kliknij w pierwszy węzeł, żeby zamknąć ścieżkę.", "Zdjęcie w tle możesz zablokować w oknie Warstwy albo usunąć na końcu (Delete).", "Potrzebujesz co najmniej 3 ścieżek i 2 kolorów."],
            why: "Wektoryzacja ręczna to obrysowanie obrazu rastrowego ścieżkami. Po usunięciu zdjęcia zostaje czysty rysunek, który można dowolnie skalować." },
          { typ: "praktyka", pliki: [], prog: "Inkscape", fab: "Plansza do gry w agencji potrzebuje równych pól. Zrób je z jednego kwadratu.",
            q: "Ćwiczenie 2. Narysuj szachownicę 4 × 4 pola: jedno pole narysuj Piórem, pozostałe uzyskaj duplikowaniem (Ctrl + D) z przyciąganiem do siatki.",
            kroki: [`Włącz siatkę: ${M("Widok", "Siatka strony")} (klawisz ${k("#")}) oraz przyciąganie (klawisz ${k("%")}). Siatka pomoże ustawić pola dokładnie obok siebie.`,
              `Narysuj Piórem (${k("B")}) <b>jeden kwadrat</b>, klikając w cztery punkty siatki i zamykając ścieżkę.`,
              `Zaznacz kwadrat i naciśnij ${k("Ctrl")}+${k("D")} (duplikat), przesuń kopię o jedno pole (strzałki lub przeciągnięcie z przyciąganiem). Powiel cały rząd i cały zestaw tak, aby było <b>16 pól</b>.`,
              `Pola ułóż na przemian w <b>dwóch kolorach</b>. Zapisz jako <b>Inkscape SVG</b> i wgraj plik.`],
            spec: { fmt: ["svg"], svg: { minElem: 16, minKolory: 2 } },
            h: ["Ctrl + D duplikuje zaznaczony obiekt – możesz zaznaczyć cały rząd i zduplikować go naraz.", "Przyciąganie do siatki włączysz klawiszem %.", "Potrzebujesz 16 obiektów i dwóch kolorów wypełnienia."],
            why: "Powtarzające się elementy najłatwiej wykonać przez duplikowanie jednego obiektu, a siatka z przyciąganiem zapewnia dokładne ułożenie." },
          { typ: "praktyka", pliki: [], prog: "Inkscape", fab: "Ikony w aktach trzeba złożyć z prostych kształtów, tak jak w podręczniku.",
            q: "Ćwiczenie 3. Zrób dwie ikony z prostych kształtów za pomocą operacji na ścieżkach: a) księżyc (operacja Różnica), b) chmurkę (operacja Suma).",
            czesci: [{ etyk: "a) księżyc – operacja Różnica", spec: { fmt: ["svg"], svg: { minPath: 1, bezKsztaltow: true } } }, { etyk: "b) chmurka – operacja Suma", spec: { fmt: ["svg"], svg: { minPath: 1, bezKsztaltow: true } } }],
            kroki: [`<b>a) Księżyc:</b> narysuj duże koło (${k("E")}) i trochę mniejsze koło częściowo na nim. Zaznacz oba (${k("Shift")} + klik) i wybierz ${M("Ścieżka", "Różnica")} (${k("Ctrl")}+${k("–")}). Pokoloruj na żółto. Zapisz jako <b>ksiezyc.svg</b>.`,
              `<b>b) Chmurka:</b> narysuj 3–4 nakładające się koła i prostokąt na dole. Zaznacz wszystkie i wybierz ${M("Ścieżka", "Suma")} (${k("Ctrl")}+${k("+")}). Pokoloruj na niebiesko. Zapisz jako <b>chmurka.svg</b>.`,
              `Wgraj oba pliki w odpowiednie pola. W plikach nie mogą zostać osobne koła ani prostokąty – tylko ścieżki powstałe z operacji.`],
            h: ["Różnica odejmuje wyższy obiekt od niższego – kolejność ma znaczenie.", "Suma łączy wszystkie zaznaczone kształty w jeden.", "Po operacji kształt jest już ścieżką – sprawdź to Narzędziem węzłów (N)."],
            why: "Operacje na ścieżkach (suma, różnica, przecięcie, wykluczenie) pozwalają składać skomplikowane kształty z prostych figur." },
{ typ: "praktyka", pliki: [], prog: "Inkscape", fab: "Do sprawy potrzebny jest zestaw kredek w różnych kolorach.",
            q: "Ćwiczenie 4. Narysuj zestaw 12 kredek w różnych kolorach.",
            kroki: [`Narysuj jedną kredkę: kształt kredki z trójkąta (grot) i prostokąta (korpus). Użyj ${k("Pióra")} (${k("B")}) i narzędzi kształtów (${k("R")} – prostokąt). Zaokrąglij rogi ${k("Narzędziem węzłów")} (${k("N")}).`,
              `<b>Sklonuj kredkę 11 razy</b>: ${k("Ctrl")}+${k("D")} i przesuń kopię, albo ${M("Edycja", "Klonuj", "Utwórz układ klonów…")} (wiersze 1, kolumny 12). Jeśli używasz klonów, na końcu zaznacz je i rozłącz skrótem ${k("Shift")}+${k("Alt")}+${k("D")}, żeby każdą kredkę pokolorować osobno.`,
              `Każdą kredkę pokoloruj <b>innym kolorem</b> (okno <b>Wypełnienie i kontur</b>, ${k("Ctrl")}+${k("Shift")}+${k("F")}). Usuń kontur.`,
              `${M("Plik", "Zapisz jako…")} › <b>Inkscape SVG</b>. Wgraj plik .svg poniżej.`],
            spec: { fmt: ["svg"], svg: { minElem: 12, minKolory: 12 } },
            h: ["Narysuj jedną kredkę i skopiuj ją Ctrl + D.", "Klony odłączysz od oryginału skrótem Shift + Alt + D.", "Każda kredka potrzebuje innego koloru wypełnienia."],
            why: "Powtarzające się elementy najłatwiej przygotować przez klonowanie jednego obiektu i zmianę wypełnienia każdej kopii." }
        ]
      }
    }),

    /* ---------- dla chętnych: wektoryzacja ---------- */
    Object.assign(PRACOWNIA({
      n: "Dodatkowa pracownia – dla szybkich. Fałszerz używał precyzyjnych narzędzi. Odtwórz jedno z nich.",
      s: "To ćwiczenie jest nieobowiązkowe. Kto zrobi je dobrze, może dostać ocenę celującą.",
      k: "Narzędzie kreślarskie odtworzone. Mistrzowska robota."
    }), {
      id: "r2-m5e", opcja: true, lekcja: "Dla chętnych · narzędzie kreślarskie", tytul: { det: "Dla chętnych – przybory" }, rodzic: "r2-m5c",
      zadania: {
        wszystkie: [
          { typ: "praktyka", pliki: [], prog: "Inkscape", fab: "Fałszerz używał precyzyjnych narzędzi. Odtwórzmy jedno z nich.",
            q: "Ćwiczenie 1. Za pomocą poznanych narzędzi wykonaj grafikę wektorową dowolnego narzędzia kreślarskiego, np. linijki, ekierki, cyrkla.",
            kroki: [`Wybierz narzędzie kreślarskie (np. linijkę). Możesz znaleźć jego zdjęcie, zaimportować je do Inkscape (${M("Plik", "Importuj…")}) i obrysować jako podkład – tak jak w przykładzie linijki w podręczniku.`,
              `Narzędziem ${k("Pióro")} (${k("B")}) obrysuj zewnętrzny kontur przyboru. Dla linijki narysuj jeden odcinek podziałki i <b>sklonuj</b> go skrótem ${k("Ctrl")}+${k("D")} (lub ${M("Edycja", "Klonuj", "Utwórz układ klonów…")}).`,
              `Pokoloruj elementy (${k("Ctrl")}+${k("Shift")}+${k("F")} – okno <b>Wypełnienie i kontur</b>) – użyj co najmniej 2 kolorów. Usuń zdjęcie-podkład, gdy nie będzie już potrzebne.`,
              `${M("Plik", "Zapisz jako…")} › <b>Inkscape SVG</b>. Wgraj plik .svg poniżej.`],
            spec: { fmt: ["svg"], svg: { minPath: 4, minKolory: 2, minElem: 6 } },
            h: ["Pióro to B; Ctrl+D klonuje zaznaczony obiekt.", "Kolory ustawisz w oknie Wypełnienie i kontur (Ctrl + Shift + F).", "Do ćwiczenia wystarczy kilka ścieżek: kontur i podziałka."],
            why: "Wektoryzacja polega na obrysowaniu zdjęcia ścieżkami. Dzięki klonowaniu powtarzające się elementy (np. kreski podziałki) rysujemy tylko raz." }
        ]
      }
    }),

    /* ---------- 4.5 wizytówka ---------- */
    Object.assign(PRACOWNIA({
      n: "Pracownia dowodów. Drukarnia czeka na projekt wizytówki.",
      s: "Przygotujesz wizytówkę ze spadami drukarskimi i wyeksportujesz ją do PDF – dokładnie tak, jak wymaga drukarnia.",
      k: "Wizytówka gotowa do druku. Spady drukarskie ukrywają różne tajemnice…"
    }), {
      id: "r2-m6c", lekcja: "Ćwiczenia praktyczne · wizytówka do druku", tytul: { det: "Drukarnia dowodów" }, rodzic: "r2-m6",
      zadania: {
        wszystkie: [
          { typ: "praktyka", pliki: [], prog: "Inkscape", fab: "Najpierw logo, które trafi na wizytówkę.",
            q: "Ćwiczenie 1. Zaprojektuj logo szkoły (prosty znak) Piórem: co najmniej 4 ścieżki w co najmniej 3 kolorach.",
            kroki: [`Wymyśl prosty znak, np. otwarta książka, tarcza albo litera szkoły. Narysuj go Piórem (${k("B")}), każdą część jako osobną ścieżkę.`,
              `Pokoloruj części co najmniej <b>trzema różnymi kolorami</b> (okno <b>Wypełnienie i kontur</b>, ${k("Ctrl")}+${k("Shift")}+${k("F")}).`,
              `Zapisz jako <b>Inkscape SVG</b> (np. <b>logo.svg</b>) i wgraj plik. Logo wykorzystasz w wizytówce.`],
            spec: { fmt: ["svg"], svg: { minPath: 4, minKolory: 3 } },
            h: ["Każda część logo to osobna ścieżka.", "Kolory zmienisz w oknie Wypełnienie i kontur (Ctrl + Shift + F).", "Potrzebujesz co najmniej 4 ścieżek i 3 kolorów."],
            why: "Logo w grafice wektorowej można bez utraty jakości wydrukować i na wizytówce, i na billboardzie." },
          { typ: "praktyka", pliki: [], prog: "Inkscape", fab: "Drukarnia wymaga arkusza w dokładnym rozmiarze. Przygotuj pusty projekt ze spadem.",
            q: "Ćwiczenie 2. Ustaw dokument na 96 × 61 mm (wizytówka 90 × 55 mm ze spadem 3 mm), wypełnij całe tło kolorem i wyeksportuj do PDF.",
            kroki: [`${M("Plik", "Właściwości dokumentu")}: jednostki <b>mm</b>, szerokość <b>96</b>, wysokość <b>61</b>.`,
              `Narysuj prostokąt (${k("R")}) na <b>całej powierzchni</b> strony – to tło sięga aż do spadu. Wypełnij je wybranym kolorem.`,
              `Wyznacz <b>pole bezpieczne</b>: wyciągnij prowadnice z linijek i ustaw je 3 mm od krawędzi dokumentu (dwuklik na prowadnicy – wpisz położenie). Tekst będzie później tylko wewnątrz prowadnic.`,
              `${M("Plik", "Zapisz kopię…")} › typ <b>PDF</b> (albo ${M("Plik", "Eksportuj…")} › PDF). Wgraj plik PDF.`],
            spec: { fmt: ["pdf"], pdf: { wmm: 96, hmm: [61, 56], strony: 1 } },
            h: ["Właściwości dokumentu: Shift + Ctrl + D.", "Szerokość 96 mm, wysokość 61 mm.", "Prowadnicę wyciągniesz z linijki przy krawędzi okna."],
            why: "Spad to dodatkowe pola poza gotowym wymiarem, które drukarnia odcina. Tło musi sięgać do spadu, żeby po cięciu nie było białych krawędzi." },
{ typ: "praktyka", pliki: [], prog: "Inkscape", fab: "Zamówienie: wizytówki dla pracowników szkoły.",
            q: "Ćwiczenie 3. Wykonaj projekt wizytówki dla pracowników twojej szkoły (wymiary 90 × 55 mm, spad 3 mm, eksport do PDF, 300 DPI).",
            czesci: [{ etyk: "a) projekt wizytówki (SVG)", spec: { fmt: ["svg"], svg: { minText: 3, minElem: 6 } } }, { etyk: "b) wizytówka wyeksportowana do PDF", spec: { fmt: ["pdf"], pdf: { wmm: 96, hmm: [61, 56], strony: 1 } } }],
            kroki: [`Po uruchomieniu Inkscape utwórz pusty dokument i ustaw wymiary wizytówki: ${M("Plik", "Właściwości dokumentu")}. Wymiary netto to <b>90 × 55 mm</b>; dodaj <b>spad 3 mm z każdej strony</b>, czyli ustaw rozmiar <b>96 × 61 mm</b> (jednostki: mm).`,
              `Ustaw <b>prowadnice</b>, które wyznaczą obszar bez spadu i środek wizytówki: przeciągnij kursorem fragment linijki do środka obszaru roboczego, a potem kliknij prowadnicę dwukrotnie i wpisz jej położenie (X lub Y).`,
              `Z lewej strony umieść <b>logo</b> (np. prosty znak narysowany piórem) i nazwę szkoły, a z prawej <b>dane kontaktowe</b>. Teksty wpisz narzędziem ${k("Tekst")} (${k("T")}) – użyj co najmniej 3 napisów (nazwa szkoły, imię i nazwisko, kontakt). Tło wypełnij kolorem lub gradientem (narzędzie ${k("Gradient")}, ${k("G")}) na całym obszarze ze spadami.`,
              `Zapisz projekt jako <b>Inkscape SVG</b>: ${M("Plik", "Zapisz jako…")}.`,
              `<b>Eksport do PDF:</b> ${M("Plik", "Eksportuj…")}, DPI ustaw na <b>300</b>, typ pliku <b>PDF</b> › ${k("Eksportuj")} (albo ${M("Plik", "Zapisz kopię…")} › PDF). Wgraj oba pliki w odpowiednie pola.`],
            h: ["Plik › Właściwości dokumentu – tam wpisujesz wymiary strony.", "Spad 3 mm z każdej strony: 90 + 2·3 = 96 mm, 55 + 2·3 = 61 mm.", "PDF: Plik › Eksportuj… i wybierz PDF (DPI 300)."],
            why: "Projekty do druku przygotowujemy w grafice wektorowej. Rozmiar brutto to rozmiar netto powiększony o spady drukarskie, które drukarnia odcina." },
          { typ: "praktyka", pliki: [], prog: "Inkscape", fab: "Klient chce zobaczyć podgląd wizytówki na ekranie, zanim pójdzie do druku.",
            q: "Ćwiczenie 4. Wyeksportuj swoją wizytówkę do pliku PNG o rozdzielczości 300 DPI.",
            kroki: [`Otwórz projekt wizytówki z ćwiczenia 3 (plik SVG).`,
              `${M("Plik", "Eksportuj…")} (${k("Shift")}+${k("Ctrl")}+${k("E")}), zakres <b>Strona</b>, w polu <b>DPI</b> wpisz <b>300</b>, format PNG › ${k("Eksportuj")}. Wgraj plik.`],
            spec: { fmt: ["png"], dpi: 300, minW: 800 },
            h: ["DPI wpisujesz w oknie eksportu (Shift + Ctrl + E).", "Zakres: Strona.", "Format musi być PNG."],
            why: "300 DPI to rozdzielczość zalecana do druku. Ten sam projekt wektorowy możemy wyeksportować do PNG o dowolnej rozdzielczości." }
        ]
      }
    }),

    /* ---------- grafiki informacyjne ---------- */
    Object.assign(PRACOWNIA({
      n: "Pracownia dowodów. Dziś nie zdjęcia, tylko informacje.",
      s: "Ćwiczenia z podręcznika o infografikach: tekst, rysunek i schemat. Wgrywasz gotowe pliki, a ja sprawdzam wymagania z polecenia.",
      k: "Pasje, schematy i hierarchie opisane – tak działa dobra infografika."
    }), {
      id: "r2-m7c", lekcja: "Ćwiczenia praktyczne · grafiki informacyjne", tytul: { det: "Pracownia infografik" }, rodzic: "r2-m7",
      zadania: {
        wszystkie: [
          { typ: "praktyka", pliki: [], prog: "edytor tekstu", fab: "Sprawa zaczyna się od porządku w aktach. Uporządkuj przedmioty na dwa sposoby.",
            q: "Ćwiczenie 1. Pomyśl o 10 przedmiotach codziennego użytku, z których korzystasz. Uporządkuj je na dwa wybrane przez siebie sposoby.",
            czesci: [{ etyk: "a) pierwszy sposób porządkowania", spec: { fmt: ["txt", "docx"], slowa: [10, 120] } }, { etyk: "b) drugi sposób porządkowania", spec: { fmt: ["txt", "docx"], slowa: [10, 120] } }],
            kroki: [`Wypisz 10 przedmiotów, z których korzystasz na co dzień (np. telefon, plecak, klucze).`,
              `W pierwszym pliku ułóż je <b>jednym sposobem</b> (np. alfabetycznie albo według kategorii) i napisz na początku, jaki to sposób.`,
              `W drugim pliku ułóż te same przedmioty <b>innym sposobem</b> (np. według częstości używania albo według miejsca, w którym leżą) – znów napisz, jaki to sposób. Zapisz oba pliki jako DOCX lub TXT i wgraj.`],
            h: ["Sposoby porządkowania: alfabet, czas, hierarchia, kategorie, przestrzeń.", "W obu plikach muszą być te same przedmioty w innej kolejności.", "Napisz na początku nazwę sposobu."],
            why: "Te same informacje można porządkować na różne sposoby – wybór zależy od tego, co chcemy pokazać." },
          { typ: "praktyka", pliki: [], prog: "Inkscape", fab: "Znak, który zrozumie każdy, bez słów.",
            q: "Ćwiczenie 2. Zaprojektuj trzy piktogramy (np. bufet, szatnia, biblioteka) w jednej spójnej konwencji – prosty rysunek bez napisów.",
            kroki: [`Wybierz trzy miejsca w szkole i zaprojektuj dla każdego <b>prosty znak</b> zrozumiały bez opisu.`,
              `Narysuj je Piórem (${k("B")}) i kształtami, bez napisów (nie używaj narzędzia Tekst). Użyj jednego koloru i podobnego stylu (grubość linii, zaokrąglenia).`,
              `Ułóż trzy piktogramy obok siebie w jednym pliku. Zapisz jako <b>Inkscape SVG</b> i wgraj plik.`],
            spec: { fmt: ["svg"], svg: { minPath: 3, minElem: 6, noText: true } },
            h: ["Dobry piktogram jest prosty, uniwersalny i niezależny od kultury.", "Bez napisów – znak ma być zrozumiały sam.", "Trzy znaki obok siebie, w tym samym stylu."],
            why: "Piktogram to prosty znak graficzny zrozumiały bez opisu słownego. Kilka piktogramów w jednym zestawie powinno mieć wspólny styl." },
          { typ: "praktyka", pliki: [], prog: "Inkscape", fab: "Schemat, który porządkuje chaos w aktach.",
            q: "Ćwiczenie 3. Opracuj schemat przedstawiający: a) wycinek systematyki ssaków w Polsce, b) hierarchię w polskiej marynarce wojennej.",
            czesci: [{ etyk: "a) schemat: systematyka ssaków", spec: { fmt: ["svg", "png", "pdf"], svg: { minText: 4, minElem: 8 }, minW: 500, minH: 300 } }, { etyk: "b) schemat: hierarchia w marynarce wojennej", spec: { fmt: ["svg", "png", "pdf"], svg: { minText: 4, minElem: 8 }, minW: 500, minH: 300 } }],
            kroki: [`Znajdź w Internecie potrzebne informacje (np. rzędy ssaków występujące w Polsce; stopnie w marynarce wojennej od najwyższego).`,
              `W Inkscape narysuj <b>schemat drzewa</b>: prostokąty (${k("R")}) z <b>napisami</b> (${k("T")}) połączone liniami (${k("Pióro")}, ${k("B")}). Najwyższy poziom hierarchii u góry, niższe poziomy pod nim.`,
              `Zapisz schemat jako <b>Inkscape SVG</b> (albo wyeksportuj do PNG lub PDF). Zrób oba schematy i wgraj je w odpowiednie pola.`],
            h: ["Prostokąt: R, tekst: T, linie: Pióro (B).", "Hierarchia: najwyższy poziom u góry, niższe pod nim.", "Co najmniej 4 napisy i 8 obiektów na schemat."],
            why: "Schemat porządkuje informacje według hierarchii: elementy ułożone są na poziomach i połączone liniami." },
          { typ: "praktyka", pliki: [], prog: "Inkscape", fab: "{wrog} pokazał te dane na krzywym wykresie. Narysuj uczciwy.",
            q: "Ćwiczenie 4. Narysuj uczciwy wykres słupkowy (5 słupków) dla dowolnych danych: oś zaczyna się od zera, wykres ma tytuł i opisy słupków.",
            kroki: [`Wymyśl 5 liczb (np. liczba godzin spędzonych na pięciu zajęciach w tygodniu).`,
              `Narysuj osie Piórem (${k("B")}), a słupki prostokątami (${k("R")}). <b>Wysokość słupków musi być proporcjonalna</b> do liczb, a oś zaczyna się od zera (nie ucinaj jej).`,
              `Dodaj narzędziem ${k("Tekst")} (${k("T")}) tytuł wykresu i opisy słupków (co najmniej 3 napisy). Zapisz jako <b>Inkscape SVG</b> i wgraj plik.`],
            spec: { fmt: ["svg"], svg: { minElem: 7, minText: 3, minKolory: 1 } },
            h: ["Oś zaczyna się od zera – inaczej wykres kłamie.", "Słupki mają wysokości proporcjonalne do danych.", "Potrzebujesz tytułu i opisów (min. 3 napisy)."],
            why: "Uczciwy wykres ma opisane osie, nieuciętą skalę i proporcjonalne słupki. Ucięta oś zwiększa współczynnik kłamstwa." }
        ]
      }
    }),
    /* ---------- dla chętnych: infografiki 1 ---------- */
    Object.assign(PRACOWNIA({
      n: "Dodatkowa pracownia – dla szybkich. Dwa większe zlecenia z podręcznika.",
      s: "Te ćwiczenia są nieobowiązkowe. Kto zrobi je dobrze, może dostać ocenę celującą.",
      k: "Dodatkowe infografiki w aktach. Mistrzowska robota."
    }), {
      id: "r2-m7e", opcja: true, lekcja: "Dla chętnych · infografiki", tytul: { det: "Dla chętnych – infografiki" }, rodzic: "r2-m7c",
      zadania: {
        wszystkie: [
          { typ: "praktyka", pliki: [], prog: "edytor tekstu / Inkscape", fab: "Ta sama sprawa, trzy sposoby opowiedzenia o Twoich pasjach.",
            q: "Dla chętnych 1. Przedstaw swoje pasje i zainteresowania, używając wyłącznie: a) edytora tekstu i 150–200 słów, b) edytora grafiki i narzędzia Pióro, c) edytora grafiki i dwóch narzędzi: Pióro oraz Tekst.",
            czesci: [{ etyk: "a) tekst 150–200 słów", spec: { fmt: ["txt", "docx"], slowa: [150, 200] } },
              { etyk: "b) rysunek: tylko Pióro (SVG)", spec: { fmt: ["svg"], svg: { minPath: 4, noText: true, bezKsztaltow: true } } },
              { etyk: "c) rysunek: Pióro i Tekst (SVG)", spec: { fmt: ["svg"], svg: { minPath: 3, minText: 1, bezKsztaltow: true } } }],
            kroki: [`<b>a)</b> W edytorze tekstu (Word, Writer, Notatnik) napisz o swoich pasjach <b>150–200 słów</b>. Zapisz jako <b>DOCX</b> lub <b>TXT</b>. Sprawdź liczbę słów w programie.`,
              `<b>b)</b> W Inkscape użyj <b>wyłącznie narzędzia Pióro</b> (${k("B")}): narysuj ikony lub scenki przedstawiające Twoje pasje. <b>Nie używaj</b> narzędzia Tekst ani gotowych kształtów (prostokąta, koła). Zapisz jako <b>Inkscape SVG</b>.`,
              `<b>c)</b> W Inkscape użyj <b>tylko dwóch narzędzi: Pióra i Tekstu</b> (${k("T")}): ikony narysowane piórem i podpisy. Zapisz jako <b>Inkscape SVG</b>.`,
              `Wgraj trzy pliki w odpowiednie pola.`],
            h: ["Pióro to klawisz B, Tekst to T. Kształtów (R – prostokąt, E – elipsa) w ćwiczeniu b i c nie używaj.", "Tekst policzysz w programie (Word: pasek stanu).", "Zapisz rysunki jako Inkscape SVG."],
            why: "Tę samą treść można przedstawić tekstem, samym rysunkiem albo rysunkiem z podpisami – każda forma ma inne zalety." },
          { typ: "praktyka", pliki: [], prog: "Inkscape", fab: "Liczby o jabłkach trzeba pokazać tak, żeby było je widać na pierwszy rzut oka.",
            q: "Dla chętnych 2. Przedstaw na infografice liczbę ton jabłek zebranych przez sadowników w Polsce oraz w innych krajach świata (łącznie) w 2000 oraz w 2020 r.",
            kroki: [`Znajdź dane (np. na stronie FAO lub GUS): zbiory jabłek w Polsce i w pozostałych krajach świata w latach 2000 i 2020.`,
              `Wybierz sposób przedstawienia (słupki, piktogramy-jabłka, kółka o odpowiednich polach) tak, aby <b>proporcje były wierne</b>. Użyj co najmniej 3 napisów (tytuł, opisy, źródło).`,
              `Zapisz infografikę jako <b>Inkscape SVG</b> (albo PNG min. 600 × 400 px lub PDF) i wgraj plik.`],
            spec: { fmt: ["svg", "png", "pdf"], svg: { minText: 3, minElem: 6 }, minW: 600, minH: 400 },
            h: ["Pamiętaj o źródle danych na infografice.", "Proporcje muszą być wierne – bez ucinania osi.", "Co najmniej 3 napisy i 6 obiektów."],
            why: "Infografika zamienia dane w obraz, ale nie może zniekształcać proporcji." }
        ]
      }
    }),

    Object.assign(PRACOWNIA({
      n: "Pracownia dowodów. Ostatnia pracownia rozdziału: projekt infografiki.",
      s: "Opiszesz akcentowanie na cudzych infografikach, wyróżnisz kolorem jeden słupek, a na koniec przygotujesz szkic własnej infografiki. Sprawdzę, czy pliki spełniają wymagania.",
      k: "Szkice infografik gotowe – to dobry początek własnego projektu."
    }), {
      id: "r2-m8c", lekcja: "Ćwiczenia praktyczne · szkic infografiki", tytul: { det: "Pracownia infografik II" }, rodzic: "r2-m8",
      zadania: {
        wszystkie: [
          { typ: "praktyka", plik: "akcentowanie.pdf", prog: "edytor tekstu", fab: "Zanim sam zaprojektujesz infografikę, sprawdź, jak akcentują ją inni.",
            q: "Ćwiczenie 1. W pliku akcentowanie.pdf są odnośniki do kilku infografik. Wybierz dwie i opisz, jakie sposoby akcentowania informacji na nich zastosowano.",
            kroki: [`Pobierz <b>akcentowanie.pdf</b> i otwórz odnośniki do infografik.`,
              `Wybierz <b>dwie</b> infografiki. Dla każdej wypisz, jak akcentowano informacje (wielkość, kształt, orientacja, światło, kolor).`,
              `Zapisz opis (30–200 słów) jako <b>DOCX</b> lub <b>TXT</b> i wgraj plik.`],
            spec: { fmt: ["txt", "docx"], slowa: [30, 200] },
            h: ["Sposoby akcentowania: wielkość, kształt, orientacja, światło (odstęp), kolor.", "Opisz dwie infografiki, nie jedną.", "Napisz od 30 do 200 słów."],
            why: "Akcentowanie wyróżnia najważniejszą informację. Na infografikach robi się to m.in. wielkością, kształtem, orientacją, światłem i kolorem." },
          { typ: "praktyka", pliki: [], prog: "edytor tekstu", fab: "Kolory też coś znaczą – i każda kultura znaczy je inaczej.",
            q: "Ćwiczenie 2. Zastanów się, jakie skojarzenia kulturowe są związane z kolorami żółtym i zielonym. Zapisz je krótko.",
            kroki: [`Napisz, z czym kojarzy się kolor <b>żółty</b> i kolor <b>zielony</b> (np. w Polsce, w Europie, w znakach drogowych, w przyrodzie).`,
              `Dopisz, jak możesz wykorzystać taki kolor na infografice. Napisz 20–150 słów i zapisz jako <b>DOCX</b> lub <b>TXT</b>, a potem wgraj plik.`],
            spec: { fmt: ["txt", "docx"], slowa: [20, 150] },
            h: ["Pomyśl o znakach ostrzegawczych i o przyrodzie.", "Napisz osobno o żółtym i o zielonym.", "20–150 słów."],
            why: "Kolory mają znaczenie zależne od kultury, dlatego warto wybierać je świadomie." },
          { typ: "praktyka", pliki: [], prog: "Inkscape", fab: "Najważniejsza liczba musi rzucać się w oczy.",
            q: "Ćwiczenie 3. Narysuj wykres słupkowy z 5 słupków, w którym jeden słupek (najważniejszy) wyróżnisz kolorem, a pozostałe będą w stonowanym kolorze. Dodaj tytuł i opis wyróżnionego słupka.",
            kroki: [`Narysuj 5 słupków prostokątami (${k("R")}) o różnych wysokościach, ułożonych w jednej linii.`,
              `Cztery słupki pokoloruj <b>stonowanym</b> kolorem (np. szarym). Jeden – najważniejszy – <b>wyraźnym</b> (np. pomarańczowym). To jest akcent kolorem.`,
              `Narzędziem ${k("Tekst")} (${k("T")}) dodaj tytuł wykresu i krótki opis wyróżnionego słupka (co najmniej 2 napisy). Zapisz jako <b>Inkscape SVG</b> i wgraj plik.`],
            spec: { fmt: ["svg"], svg: { minElem: 7, minText: 2, minKolory: 2 } },
            h: ["Akcent kolorem: jeden wyraźny, reszta stonowana.", "Potrzebujesz co najmniej 2 różnych kolorów wypełnienia.", "Dodaj tytuł i opis wyróżnionego słupka."],
            why: "Akcent kolorem działa, gdy tylko jedna informacja różni się od reszty. Zbyt wiele mocnych kolorów niszczy hierarchię informacji." },
                    { typ: "praktyka", pliki: [], prog: "Inkscape / GIMP", fab: "Czas na własny projekt: infografika, która wyjaśnia zjawisko bez zbędnych słów.",
            q: "Ćwiczenie 4. Stwórz szkic infografiki, która omówi: a) zmiany oświetlenia Ziemi wynikające z ruchu obrotowego, b) obieg wody w przyrodzie, c) pojęcie łańcucha pokarmowego na dwóch różnych przykładach.",
            czesci: [{ etyk: "a) oświetlenie Ziemi", spec: { fmt: ["svg", "png", "pdf"], svg: { minText: 3, minElem: 8 }, minW: 600, minH: 400 } },
              { etyk: "b) obieg wody", spec: { fmt: ["svg", "png", "pdf"], svg: { minText: 3, minElem: 8 }, minW: 600, minH: 400 } },
              { etyk: "c) łańcuch pokarmowy", spec: { fmt: ["svg", "png", "pdf"], svg: { minText: 3, minElem: 8 }, minW: 600, minH: 400 } }],
            kroki: [`Zbierz potrzebne informacje (np. z podręcznika do geografii i biologii). Zastanów się, jak je uporządkować i jakich <b>piktogramów</b> użyć.`,
              `W Inkscape (lub innym edytorze) przygotuj <b>szkic</b> każdej infografiki: obrazki lub piktogramy, strzałki pokazujące kierunek (np. obieg wody, kolejne ogniwa łańcucha) i <b>podpisy</b> (${k("T")}). Użyj co najmniej 3 napisów i kilku obiektów.`,
              `Zapisz każdy szkic jako <b>Inkscape SVG</b> (albo wyeksportuj do PNG, minimum 600 × 400 px, lub PDF). Wgraj trzy pliki w odpowiednie pola.`],
            h: ["Zacznij od ołówkowego szkicu na kartce, potem narysuj go w programie.", "Strzałki pokazują kierunek: obieg wody, kolejne ogniwa łańcucha pokarmowego.", "Podpisz każdy element (narzędzie Tekst – T)."],
            why: "Dobra infografika porządkuje informacje i pokazuje zależności: używa piktogramów, strzałek i krótkich podpisów." }
        ]
      }
    })
    , Object.assign(PRACOWNIA({
      n: "Ostatnie dowody trzeba przygotować samodzielnie. Przed Tobą lista zleceń z agencji.", s: "Wybierz zadania, które potrafisz wykonać, i wykonaj je w Inkscape. Nauczyciel oceni Twoją pracę.", k: "Prace trafiły do akt. Wektorowa pracownia zamknięta."
    }), {
      id: "r2-m6d", lekcja: "Zadania z tematu 4 · grafika wektorowa", tytul: { det: "Zadania z tematu 4" }, rodzic: "r2-m6c", lekcje: [["k27", "grafika wektorowa"]],
      zadania: { wszystkie: [
          { typ: "projekt", pkt: 10, fab: "Pierwsze zlecenie. Wybierz jedno zadanie i wykonaj je w programie.",
            q: "Zadanie końcowe 1 z tematu: grafika wektorowa.",
            lista: [{"g": 1, "t": "W edytorze grafiki wektorowej wykonaj projekt prostego kalkulatora."}, {"g": 1, "t": "Wykonaj wektorowe odwzorowanie postaci z gry Pac-Man."}, {"g": 1, "t": "Na podstawie zdjęcia dowolnej rośliny narysuj w grafice wektorowej liść (kształt, kolor), który ją wyróżnia."}, {"g": 1, "t": "Na podstawie zdjęcia przedstawiającego starożytne pismo (np. egipskie hieroglify) odwzoruj fragment tekstu (kształty znaków)."}, {"g": 2, "t": "Zaprojektuj dwustronną wizytówkę według wzoru z podręcznika. Stwórz logo podobne do tego na rysunku."}, {"g": 2, "t": "Przygotuj wektorowy model sfotografowanego przez siebie obiektu."}, {"g": 2, "t": "Odwzoruj w grafice wektorowej logo szkoły."}, {"g": 2, "t": "Przygotuj projekt grafiki składającej się z 5 wybranych flag: a) Polski, Szwecji, Norwegii, Czech, Bułgarii; b) Rumunii, Litwy, Japonii, Chile, Bahamów; c) Burkina Faso, Jamajki, Kanady, Grecji, Korei Południowej."}, {"g": 2, "t": "Utwórz na 10 stronach A5 katalog wybranych roślin. Umieść na każdej stronie nazwę i opis jednej rośliny oraz wektorowy rysunek jej liścia. Zapisz plik w formacie PDF."}, {"g": 2, "t": "Zaprojektuj dowolną tarczę cyfrowego lub analogowego zegara."}, {"g": 3, "t": "W programie do grafiki wektorowej zaprojektuj logo wybranej firmy."}, {"g": 3, "t": "W grafice wektorowej zaprojektuj talię kart: rewers oraz poszczególne karty."}, {"g": 3, "t": "Wyszukaj w Internecie dowolny rysunek komiksowy. Wykorzystaj go jako tło i odtwórz w grafice wektorowej."}, {"g": 3, "t": "Odszukaj informacje na temat formatu DL. Zaprojektuj w tym rozmiarze dwustronną ulotkę dotyczącą dowolnej tematyki."}, {"g": 3, "t": "Odtwórz w grafice wektorowej wybraną postać z kreskówki."}, {"g": 3, "t": "Znajdź dobrej jakości zdjęcie dowolnego modelu samochodu, odwzoruj je w grafice wektorowej. Pamiętaj o światłach padających na samochód i cieniach, które w ten sposób powstają na jednokolorowym lakierze."}],
            kryt: "Oceń: zgodność z wybranym poleceniem, poprawność wykonania w programie (Inkscape), staranność i estetykę. Plik pokaż na ekranie ucznia (Veyon) lub poproś o otwarcie.",
            h: ["Wybierz zadanie, które potrafisz wykonać w czasie lekcji. Trudniejsze (więcej gwiazdek) pokazuje więcej umiejętności.", "Pracuj w programie Inkscape i zapisz plik w swoim folderze.", "W opisie napisz, co wykonałeś(-aś), i pokaż pracę nauczycielowi."],
            why: "Zadania końcowe sprawdzają, czy umiesz połączyć poznane narzędzia w jedną samodzielną pracę." },
          { typ: "projekt", pkt: 10, fab: "Drugie zlecenie. Wybierz inne zadanie niż poprzednio.",
            q: "Zadanie końcowe 2 z tematu: grafika wektorowa.",
            lista: [{"g": 1, "t": "W edytorze grafiki wektorowej wykonaj projekt prostego kalkulatora."}, {"g": 1, "t": "Wykonaj wektorowe odwzorowanie postaci z gry Pac-Man."}, {"g": 1, "t": "Na podstawie zdjęcia dowolnej rośliny narysuj w grafice wektorowej liść (kształt, kolor), który ją wyróżnia."}, {"g": 1, "t": "Na podstawie zdjęcia przedstawiającego starożytne pismo (np. egipskie hieroglify) odwzoruj fragment tekstu (kształty znaków)."}, {"g": 2, "t": "Zaprojektuj dwustronną wizytówkę według wzoru z podręcznika. Stwórz logo podobne do tego na rysunku."}, {"g": 2, "t": "Przygotuj wektorowy model sfotografowanego przez siebie obiektu."}, {"g": 2, "t": "Odwzoruj w grafice wektorowej logo szkoły."}, {"g": 2, "t": "Przygotuj projekt grafiki składającej się z 5 wybranych flag: a) Polski, Szwecji, Norwegii, Czech, Bułgarii; b) Rumunii, Litwy, Japonii, Chile, Bahamów; c) Burkina Faso, Jamajki, Kanady, Grecji, Korei Południowej."}, {"g": 2, "t": "Utwórz na 10 stronach A5 katalog wybranych roślin. Umieść na każdej stronie nazwę i opis jednej rośliny oraz wektorowy rysunek jej liścia. Zapisz plik w formacie PDF."}, {"g": 2, "t": "Zaprojektuj dowolną tarczę cyfrowego lub analogowego zegara."}, {"g": 3, "t": "W programie do grafiki wektorowej zaprojektuj logo wybranej firmy."}, {"g": 3, "t": "W grafice wektorowej zaprojektuj talię kart: rewers oraz poszczególne karty."}, {"g": 3, "t": "Wyszukaj w Internecie dowolny rysunek komiksowy. Wykorzystaj go jako tło i odtwórz w grafice wektorowej."}, {"g": 3, "t": "Odszukaj informacje na temat formatu DL. Zaprojektuj w tym rozmiarze dwustronną ulotkę dotyczącą dowolnej tematyki."}, {"g": 3, "t": "Odtwórz w grafice wektorowej wybraną postać z kreskówki."}, {"g": 3, "t": "Znajdź dobrej jakości zdjęcie dowolnego modelu samochodu, odwzoruj je w grafice wektorowej. Pamiętaj o światłach padających na samochód i cieniach, które w ten sposób powstają na jednokolorowym lakierze."}],
            kryt: "Oceń: zgodność z wybranym poleceniem, poprawność wykonania w programie (Inkscape), staranność i estetykę. Plik pokaż na ekranie ucznia (Veyon) lub poproś o otwarcie.",
            h: ["Wybierz zadanie, które potrafisz wykonać w czasie lekcji. Trudniejsze (więcej gwiazdek) pokazuje więcej umiejętności.", "Pracuj w programie Inkscape i zapisz plik w swoim folderze.", "W opisie napisz, co wykonałeś(-aś), i pokaż pracę nauczycielowi."],
            why: "Zadania końcowe sprawdzają, czy umiesz połączyć poznane narzędzia w jedną samodzielną pracę." }
      ] }
    })
    , Object.assign(PRACOWNIA({
      n: "Ostatnie zlecenia: zamień dane w czytelną grafikę.", s: "Wybierz zadania z listy i przygotuj infografikę (Inkscape, GIMP albo inny program). Nauczyciel oceni Twoją pracę.", k: "Infografiki trafiły do akt. Dobra robota."
    }), {
      id: "r2-m8d", lekcja: "Zadania z tematu 5 · grafiki informacyjne", tytul: { det: "Zadania z tematu 5" }, rodzic: "r2-m8c", lekcje: [["k32", "grafiki informacyjne"]],
      zadania: { wszystkie: [
          { typ: "projekt", pkt: 10, fab: "Pierwsze zlecenie. Wybierz jedno zadanie.",
            q: "Zadanie końcowe 1 z tematu: grafiki informacyjne.",
            lista: [{"g": 1, "t": "Pomyśl o 10 przedmiotach codziennego użytku, z których korzystasz. Uporządkuj je na dwa wybrane przez siebie sposoby."}, {"g": 1, "t": "Poszukaj reprodukcji infografiki z 1869 r. autorstwa Charles’a Minarda. Ukazuje ona marsz armii Napoleona na Moskwę z 1812 r. oraz jej dramatyczny odwrót podczas mroźnej zimy. Odczytaj z infografiki jak najwięcej informacji."}, {"g": 1, "t": "Przygotuj prostą grafikę porównawczą, na której wskażesz podobieństwa i różnice: a) dwóch wybranych dyscyplin sportu (np. tenisa ziemnego i stołowego), b) dwóch wybranych stylów w modzie (np. sportowego i boho)."}, {"g": 1, "t": "Omów techniki zastosowane na wybranej infografice. Możesz skorzystać z serwisu informationisbeautifulawards.com."}, {"g": 1, "t": "Przygotuj w postaci infografiki opis procesu smażenia naleśników."}, {"g": 1, "t": "Odszukaj piktogramy wykorzystywane w twojej szkole. Określ ich funkcje."}, {"g": 1, "t": "Przedstaw w postaci równoległych osi czasu sobotnie godziny pracy wybranych urzędów i instytucji (np. urząd pocztowy, muzea, zoo) w dowolnym mieście. Możesz dodać informacje o dziennej i nocnej komunikacji miejskiej."}, {"g": 2, "t": "Wyszukaj niezbędne informacje, a następnie opracuj infografikę, na której przedstawisz swoją ulubioną aktorkę oraz najważniejsze filmy, w których występowała. Użyj co najmniej dwóch sposobów porządkowania informacji."}, {"g": 2, "t": "Wykonaj infografikę przedstawiającą roczne wydatki gminy, w której mieszkasz. Uwzględnij m.in. przedszkola i szkoły, kulturę oraz sport."}, {"g": 2, "t": "Korzystając z danych Głównego Urzędu Statystycznego, zaprezentuj za pomocą metody kartogramu wybrane dane (np. o lesistości) w podziale na województwa. Użyj konturowej mapy administracyjnej Polski."}, {"g": 2, "t": "Przygotuj infografikę przedstawiającą dowolny instrument muzyczny albo dowolną sportową dyscyplinę olimpijską. Obowiązkowym elementem grafiki powinna być informacja o wybitnych postaciach związanych z wybranym tematem."}, {"g": 2, "t": "Wykres Gantta to rodzaj wykresu słupkowego używanego do zilustrowania harmonogramów. Przygotuj na kartce szablon grafiki, która będzie przedstawiać twoją aktywność w kolejnych dniach tygodnia (lekcje, inne zajęcia, czas wolny itd.). Codziennie uzupełniaj grafikę jako podsumowanie dnia."}, {"g": 3, "t": "Przygotuj infografikę przedstawiającą proces publikacji wywiadu w czasopiśmie (np. w tygodniku) – od przygotowań przed rozmową do ukazania się numeru."}, {"g": 3, "t": "Opracuj infografikę, która porówna fabułę przynajmniej 6 klasycznych baśni dla dzieci. Pokaż podobieństwa i różnice."}],
            kryt: "Oceń: zgodność z wybranym poleceniem, poprawność wykonania w programie (wybranym programie), staranność i estetykę. Plik pokaż na ekranie ucznia (Veyon) lub poproś o otwarcie.",
            h: ["Wybierz zadanie, które potrafisz wykonać w czasie lekcji. Trudniejsze (więcej gwiazdek) pokazuje więcej umiejętności.", "Pracuj w programie wybranym programie i zapisz plik w swoim folderze.", "W opisie napisz, co wykonałeś(-aś), i pokaż pracę nauczycielowi."],
            why: "Zadania końcowe sprawdzają, czy umiesz połączyć poznane narzędzia w jedną samodzielną pracę." },
          { typ: "projekt", pkt: 10, fab: "Drugie zlecenie. Wybierz inne zadanie niż poprzednio.",
            q: "Zadanie końcowe 2 z tematu: grafiki informacyjne.",
            lista: [{"g": 1, "t": "Pomyśl o 10 przedmiotach codziennego użytku, z których korzystasz. Uporządkuj je na dwa wybrane przez siebie sposoby."}, {"g": 1, "t": "Poszukaj reprodukcji infografiki z 1869 r. autorstwa Charles’a Minarda. Ukazuje ona marsz armii Napoleona na Moskwę z 1812 r. oraz jej dramatyczny odwrót podczas mroźnej zimy. Odczytaj z infografiki jak najwięcej informacji."}, {"g": 1, "t": "Przygotuj prostą grafikę porównawczą, na której wskażesz podobieństwa i różnice: a) dwóch wybranych dyscyplin sportu (np. tenisa ziemnego i stołowego), b) dwóch wybranych stylów w modzie (np. sportowego i boho)."}, {"g": 1, "t": "Omów techniki zastosowane na wybranej infografice. Możesz skorzystać z serwisu informationisbeautifulawards.com."}, {"g": 1, "t": "Przygotuj w postaci infografiki opis procesu smażenia naleśników."}, {"g": 1, "t": "Odszukaj piktogramy wykorzystywane w twojej szkole. Określ ich funkcje."}, {"g": 1, "t": "Przedstaw w postaci równoległych osi czasu sobotnie godziny pracy wybranych urzędów i instytucji (np. urząd pocztowy, muzea, zoo) w dowolnym mieście. Możesz dodać informacje o dziennej i nocnej komunikacji miejskiej."}, {"g": 2, "t": "Wyszukaj niezbędne informacje, a następnie opracuj infografikę, na której przedstawisz swoją ulubioną aktorkę oraz najważniejsze filmy, w których występowała. Użyj co najmniej dwóch sposobów porządkowania informacji."}, {"g": 2, "t": "Wykonaj infografikę przedstawiającą roczne wydatki gminy, w której mieszkasz. Uwzględnij m.in. przedszkola i szkoły, kulturę oraz sport."}, {"g": 2, "t": "Korzystając z danych Głównego Urzędu Statystycznego, zaprezentuj za pomocą metody kartogramu wybrane dane (np. o lesistości) w podziale na województwa. Użyj konturowej mapy administracyjnej Polski."}, {"g": 2, "t": "Przygotuj infografikę przedstawiającą dowolny instrument muzyczny albo dowolną sportową dyscyplinę olimpijską. Obowiązkowym elementem grafiki powinna być informacja o wybitnych postaciach związanych z wybranym tematem."}, {"g": 2, "t": "Wykres Gantta to rodzaj wykresu słupkowego używanego do zilustrowania harmonogramów. Przygotuj na kartce szablon grafiki, która będzie przedstawiać twoją aktywność w kolejnych dniach tygodnia (lekcje, inne zajęcia, czas wolny itd.). Codziennie uzupełniaj grafikę jako podsumowanie dnia."}, {"g": 3, "t": "Przygotuj infografikę przedstawiającą proces publikacji wywiadu w czasopiśmie (np. w tygodniku) – od przygotowań przed rozmową do ukazania się numeru."}, {"g": 3, "t": "Opracuj infografikę, która porówna fabułę przynajmniej 6 klasycznych baśni dla dzieci. Pokaż podobieństwa i różnice."}],
            kryt: "Oceń: zgodność z wybranym poleceniem, poprawność wykonania w programie (wybranym programie), staranność i estetykę. Plik pokaż na ekranie ucznia (Veyon) lub poproś o otwarcie.",
            h: ["Wybierz zadanie, które potrafisz wykonać w czasie lekcji. Trudniejsze (więcej gwiazdek) pokazuje więcej umiejętności.", "Pracuj w programie wybranym programie i zapisz plik w swoim folderze.", "W opisie napisz, co wykonałeś(-aś), i pokaż pracę nauczycielowi."],
            why: "Zadania końcowe sprawdzają, czy umiesz połączyć poznane narzędzia w jedną samodzielną pracę." }
      ] }
    })
  ];

  /* Polecenia z podręcznika (klucz „lekcja:grupa:nr”), które mają teraz własne ćwiczenie z automatyczną kontrolą –
     znikają ze starej listy „Zadania z podręcznika” (gra, Prowadzenie), żeby się nie dublowały. */
  window.CWICZENIA_POKRYTE = new Set(["k17:0:0", "k17:0:1", "k18:0:0", "k18:0:1", "k19:0:0", "k19:0:1", "k20:0:0", "k21:0:0", "k21:0:1",
    "k22:0:0", "k22:0:1", "k22:0:2", "k22:0:3", "k22:0:4", "k22:0:5", "k22:0:6", "k22:0:7", "k22:0:9", "k22:0:10", "k22:0:11", "k22:0:12", "k24:0:0", "k24:0:1", "k25:0:0", "k25:0:1", "k26:0:0", "k28:0:0", "k29:0:1", "k31:0:0", "k28:0:0", "k29:0:1", "k29:0:3", "k30:0:0", "k30:0:1"]);

  /* Jedna lekcja = jeden etap: misja-rodzic i jej ćwiczenia praktyczne łączą się w etap z id rodzica.
     teoria = kilka zadań z puli misji ([poziom, nr]) na początku, potem ćwiczenia z podręcznika (stała kolejność, bez poziomów). */
  const SCAL = { "r2-m1": [["rekrut", 0], ["rekrut", 2], ["agent", 4]], "r2-m2": [["rekrut", 0], ["rekrut", 5], ["agent", 0]], "r2-m3": [["rekrut", 0], ["rekrut", 3], ["agent", 0]],
    "r2-m4": [["rekrut", 0], ["rekrut", 2], ["agent", 8]], "r2-m5": [["rekrut", 0], ["rekrut", 2], ["agent", 0]], "r2-m6": [["rekrut", 0], ["rekrut", 2], ["rekrut", 3]],
    "r2-m7": [["rekrut", 0], ["rekrut", 1], ["agent", 2]], "r2-m8": [["rekrut", 0], ["rekrut", 2], ["agent", 0]] };
  const bezPoziomu = (w) => Object.fromEntries(Object.entries(w || {}).map(([kl, l]) => [kl, l.map(([kto, t]) => [kto, String(t).replace(/ i wybierz poziom\./, " i zabierz się do pracy.").replace(/\s*Wybierz poziom\.?/, "").trim()]).filter(([, t]) => t)]));
  const scalone = [];
  const m2c = F.etapy.find((x) => x.id === "r2-m2c");   // ćwiczenia lekcji 2 są zdefiniowane w rozdzial2.js
  if (m2c) { F.etapy.splice(F.etapy.indexOf(m2c), 1); m2c.rodzic = m2c.rodzic || "r2-m2"; etapy.push(m2c); }
  etapy.forEach((e) => {
    const sc = SCAL[e.rodzic], rod = sc && F.etapy.find((x) => x.id === e.rodzic);
    if (!rod || rod.cwiczenia) return;
    const teoria = [];   // teoria przeniesiona do sprawdzianu końcowego (1r2-a / 1r2-b); lekcja = same ćwiczenia
    const lek = (rod.lekcje || []).concat(e.id === "r2-m3c" ? [["k21", "3.5 Fotomontaż i 3.6 Retusz fotografii"]] : e.lekcje || []).filter((l, i, t) => t.findIndex((y) => y[0] === l[0]) === i);
    const m = Object.assign({}, rod, { bezPoziomu: true, cwiczenia: true, losuj: 0, lekcje: lek, wstep: bezPoziomu(rod.wstep), zadania: { wszystkie: teoria.concat(e.zadania.wszystkie) } });
    F.etapy[F.etapy.indexOf(rod)] = m; scalone.push(e.id);
    etapy.forEach((x) => { if (x.rodzic === e.id) x.rodzic = rod.id; });
  });
  for (let i = etapy.length - 1; i >= 0; i--) if (scalone.includes(etapy[i].id)) etapy.splice(i, 1);

  etapy.forEach((e) => {
    const rodzic = F.etapy.find((x) => x.id === e.rodzic);
    if (rodzic && rodzic.lekcje && !e.lekcje) e.lekcje = rodzic.lekcje;
    if (e.id === "r2-m3c") e.lekcje = [["k21", "3.5 Fotomontaż i 3.6 Retusz fotografii"]];
    const i = F.etapy.findIndex((x) => x.id === e.rodzic);
    if (i >= 0) F.etapy.splice(i + 1, 0, e); else F.etapy.push(e);
  });
})();
