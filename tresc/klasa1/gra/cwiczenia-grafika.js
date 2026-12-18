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
            why: "Nowy dokument ma wymiary, które podajemy w pikselach. Tło wypełniamy kolorem, a pędzlem rysujemy odręcznie – rozmiar pędzla zmieniamy w opcjach narzędzia." }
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
            why: "Retusz polega na zakryciu uszkodzeń fragmentami zdrowych części zdjęcia. Pracujemy na kopii warstwy, żeby można było porównać efekt z oryginałem." }
        ]
      }
    }),
    Object.assign(PRACOWNIA({
      n: "Pracownia dowodów, część trzecia: zadania z tematu 3.",
      s: "To zadania dodatkowe z podręcznika. Im więcej zrobisz, tym lepiej opanujesz grafikę rastrową.",
      k: "Komplet. Grafika rastrowa nie ma przed Tobą tajemnic."
    }), {
      id: "r2-m3d", lekcja: "Zadania z tematu 3 · grafika rastrowa", tytul: { det: "Zadania z tematu 3" }, rodzic: "r2-m3c",
      zadania: {
        wszystkie: [
          { typ: "praktyka", plik: "ogrody.jpg", prog: "GIMP", fab: "Zdjęcie do galerii jest za duże.",
            q: "Zdjęcie ogrody.jpg przeskaluj w edytorze grafiki rastrowej do szerokości 1000 px.",
            kroki: [`Pobierz <b>ogrody.jpg</b> i otwórz je w GIMP-ie.`, `${M("Obraz", "Skaluj obraz…")}, <b>ogniwo łańcucha zapięte</b>, szerokość <b>1000</b> px, ${k("Tab")}, ${k("Skaluj")}.`, `${M("Plik", "Eksportuj jako…")} › JPEG. Wgraj plik poniżej.`],
            spec: { fmt: ["jpeg"], w: 1000, proporcje: true, zrodlo: "ogrody.jpg" }, ilu: (S) => S.skala(1000),
            h: ["Obraz › Skaluj obraz…", "Zapięty łańcuch = zachowane proporcje.", "Eksport: Plik › Eksportuj jako…"],
            why: "Skalowanie z zachowaniem proporcji zmienia wymiary, nie deformując obrazu." },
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

    /* ---------- 4.2 Inkscape ---------- */
    Object.assign(PRACOWNIA({
      n: "Pracownia dowodów. Na ekranie pusta kartka Inkscape'a.",
      s: "Teraz grafika wektorowa. Narysujesz ścieżkę, zmienisz jej kształt i zapiszesz ją w dwóch formatach.",
      k: "Ścieżki, węzły i eksport do PNG – to podstawa pracy w Inkscape."
    }), {
      id: "r2-m4c", lekcja: "Ćwiczenia praktyczne · Inkscape", tytul: { det: "Pracownia wektorów" }, rodzic: "r2-m4",
      zadania: {
        wszystkie: [
          { typ: "praktyka", pliki: [], prog: "Inkscape", fab: "Fałszywe logo zostało narysowane piórem. Sprawdźmy, czy potrafisz robić to samo.",
            q: "Uruchom Inkscape, narysuj piórem dowolną ścieżkę i zmień jej kształt, przeciągając węzły. Zapisz rysunek jako Inkscape SVG, a potem wyeksportuj go do PNG.",
            czesci: [{ etyk: "a) rysunek zapisany jako SVG", spec: { fmt: ["svg"], svg: { minPath: 1, minNodes: 4 } } }, { etyk: "b) ten sam rysunek wyeksportowany do PNG", spec: { fmt: ["png"], minW: 50, minH: 50 } }],
            kroki: [`Uruchom Inkscape. Wybierz narzędzie ${k("Pióro")} (klawisz ${k("B")}).`,
              `Narysuj ścieżkę: <b>klikaj</b>, żeby wstawiać kolejne węzły (łączą je segmenty). Jeśli podczas kliknięcia przeciągniesz mysz, nadasz segmentowi łuk. Zakończ rysowanie klawiszem ${k("Enter")}. Zrób co najmniej 4 węzły.`,
              `Wybierz ${k("Narzędzie węzłów")} (klawisz ${k("N")}) i <b>przeciągaj węzły</b> oraz uchwyty, aby zmienić kształt ścieżki.`,
              `Zapisz rysunek: ${M("Plik", "Zapisz jako…")}, typ pliku <b>Inkscape SVG</b>, nazwa np. <b>sciezka.svg</b>.`,
              `Wyeksportuj do PNG: ${M("Plik", "Eksportuj…")} (${k("Shift")}+${k("Ctrl")}+${k("E")}), wybierz <b>Rysunek</b> lub <b>Strona</b>, format <b>PNG</b> › ${k("Eksportuj")}. Wgraj oba pliki w odpowiednie pola.`],
            h: ["Pióro to klawisz B. Klikasz węzły, Enter kończy ścieżkę.", "Narzędzie węzłów to N – przeciągasz węzły i uchwyty.", "Eksport: Plik › Eksportuj… (Shift + Ctrl + E)."],
            why: "Grafika wektorowa opisuje obraz węzłami i segmentami. Ten sam rysunek możemy zapisać jako SVG (wektor) albo wyeksportować do PNG (raster)." }
        ]
      }
    }),

    /* ---------- 4.3–4.4 wektoryzacja ---------- */
    Object.assign(PRACOWNIA({
      n: "Pracownia dowodów. Tym razem rysujemy przybory kreślarskie.",
      s: "Dwa ćwiczenia z podręcznika: narzędzie kreślarskie i zestaw kredek. Wszystko w grafice wektorowej.",
      k: "Rysunki wektorowe gotowe. Można je powiększać bez utraty jakości."
    }), {
      id: "r2-m5c", lekcja: "Ćwiczenia praktyczne · wektoryzacja", tytul: { det: "Pracownia wektorów II" }, rodzic: "r2-m5",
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
            why: "Wektoryzacja polega na obrysowaniu zdjęcia ścieżkami. Dzięki klonowaniu powtarzające się elementy (np. kreski podziałki) rysujemy tylko raz." },
          { typ: "praktyka", pliki: [], prog: "Inkscape", fab: "Do sprawy potrzebny jest zestaw kredek w różnych kolorach.",
            q: "Ćwiczenie 2. Narysuj zestaw 12 kredek w różnych kolorach.",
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

    /* ---------- 4.5 wizytówka ---------- */
    Object.assign(PRACOWNIA({
      n: "Pracownia dowodów. Drukarnia czeka na projekt wizytówki.",
      s: "Przygotujesz wizytówkę ze spadami drukarskimi i wyeksportujesz ją do PDF – dokładnie tak, jak wymaga drukarnia.",
      k: "Wizytówka gotowa do druku. Spady drukarskie ukrywają różne tajemnice…"
    }), {
      id: "r2-m6c", lekcja: "Ćwiczenia praktyczne · wizytówka do druku", tytul: { det: "Drukarnia dowodów" }, rodzic: "r2-m6",
      zadania: {
        wszystkie: [
          { typ: "praktyka", pliki: [], prog: "Inkscape", fab: "Zamówienie: wizytówki dla pracowników szkoły.",
            q: "Ćwiczenie 3. Wykonaj projekt wizytówki dla pracowników twojej szkoły (wymiary 90 × 55 mm, spad 3 mm, eksport do PDF, 300 DPI).",
            czesci: [{ etyk: "a) projekt wizytówki (SVG)", spec: { fmt: ["svg"], svg: { minText: 3, minElem: 6 } } }, { etyk: "b) wizytówka wyeksportowana do PDF", spec: { fmt: ["pdf"], pdf: { wmm: 96, hmm: [61, 56], strony: 1 } } }],
            kroki: [`Po uruchomieniu Inkscape utwórz pusty dokument i ustaw wymiary wizytówki: ${M("Plik", "Właściwości dokumentu")}. Wymiary netto to <b>90 × 55 mm</b>; dodaj <b>spad 3 mm z każdej strony</b>, czyli ustaw rozmiar <b>96 × 61 mm</b> (jednostki: mm).`,
              `Ustaw <b>prowadnice</b>, które wyznaczą obszar bez spadu i środek wizytówki: przeciągnij kursorem fragment linijki do środka obszaru roboczego, a potem kliknij prowadnicę dwukrotnie i wpisz jej położenie (X lub Y).`,
              `Z lewej strony umieść <b>logo</b> (np. prosty znak narysowany piórem) i nazwę szkoły, a z prawej <b>dane kontaktowe</b>. Teksty wpisz narzędziem ${k("Tekst")} (${k("T")}) – użyj co najmniej 3 napisów (nazwa szkoły, imię i nazwisko, kontakt). Tło wypełnij kolorem lub gradientem (narzędzie ${k("Gradient")}, ${k("G")}) na całym obszarze ze spadami.`,
              `Zapisz projekt jako <b>Inkscape SVG</b>: ${M("Plik", "Zapisz jako…")}.`,
              `<b>Eksport do PDF:</b> ${M("Plik", "Eksportuj…")}, DPI ustaw na <b>300</b>, typ pliku <b>PDF</b> › ${k("Eksportuj")} (albo ${M("Plik", "Zapisz kopię…")} › PDF). Wgraj oba pliki w odpowiednie pola.`],
            h: ["Plik › Właściwości dokumentu – tam wpisujesz wymiary strony.", "Spad 3 mm z każdej strony: 90 + 2·3 = 96 mm, 55 + 2·3 = 61 mm.", "PDF: Plik › Eksportuj… i wybierz PDF (DPI 300)."],
            why: "Projekty do druku przygotowujemy w grafice wektorowej. Rozmiar brutto to rozmiar netto powiększony o spady drukarskie, które drukarnia odcina." }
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
          { typ: "praktyka", pliki: [], prog: "edytor tekstu / Inkscape", fab: "Ta sama sprawa, trzy sposoby opowiedzenia o Twoich pasjach.",
            q: "Ćwiczenie 1. Przedstaw swoje pasje i zainteresowania, używając wyłącznie: a) edytora tekstu i 150–200 słów, b) edytora grafiki i narzędzia Pióro, c) edytora grafiki i dwóch narzędzi: Pióro oraz Tekst.",
            czesci: [{ etyk: "a) tekst 150–200 słów", spec: { fmt: ["txt", "docx"], slowa: [150, 200] } },
              { etyk: "b) rysunek: tylko Pióro (SVG)", spec: { fmt: ["svg"], svg: { minPath: 4, noText: true, bezKsztaltow: true } } },
              { etyk: "c) rysunek: Pióro i Tekst (SVG)", spec: { fmt: ["svg"], svg: { minPath: 3, minText: 1, bezKsztaltow: true } } }],
            kroki: [`<b>a)</b> W edytorze tekstu (Word, Writer, Notatnik) napisz o swoich pasjach <b>150–200 słów</b>. Zapisz jako <b>DOCX</b> lub <b>TXT</b>. Sprawdź liczbę słów w programie.`,
              `<b>b)</b> W Inkscape użyj <b>wyłącznie narzędzia Pióro</b> (${k("B")}): narysuj ikony lub scenki przedstawiające Twoje pasje. <b>Nie używaj</b> narzędzia Tekst ani gotowych kształtów (prostokąta, koła). Zapisz jako <b>Inkscape SVG</b>.`,
              `<b>c)</b> W Inkscape użyj <b>tylko dwóch narzędzi: Pióra i Tekstu</b> (${k("T")}): ikony narysowane piórem i podpisy. Zapisz jako <b>Inkscape SVG</b>.`,
              `Wgraj trzy pliki w odpowiednie pola.`],
            h: ["Pióro to klawisz B, Tekst to T. Kształtów (R – prostokąt, E – elipsa) w ćwiczeniu b i c nie używaj.", "Tekst policzysz w programie (Word: pasek stanu).", "Zapisz rysunki jako Inkscape SVG."],
            why: "Tę samą treść można przedstawić tekstem, samym rysunkiem albo rysunkiem z podpisami – każda forma ma inne zalety." },
          { typ: "praktyka", pliki: [], prog: "Inkscape", fab: "Schemat, który porządkuje chaos w aktach.",
            q: "Ćwiczenie 5. Opracuj schemat przedstawiający: a) wycinek systematyki ssaków w Polsce, b) hierarchię w polskiej marynarce wojennej.",
            czesci: [{ etyk: "a) schemat: systematyka ssaków", spec: { fmt: ["svg", "png", "pdf"], svg: { minText: 4, minElem: 8 }, minW: 500, minH: 300 } }, { etyk: "b) schemat: hierarchia w marynarce wojennej", spec: { fmt: ["svg", "png", "pdf"], svg: { minText: 4, minElem: 8 }, minW: 500, minH: 300 } }],
            kroki: [`Znajdź w Internecie potrzebne informacje (np. rzędy ssaków występujące w Polsce; stopnie w marynarce wojennej od najwyższego).`,
              `W Inkscape narysuj <b>schemat drzewa</b>: prostokąty (${k("R")}) z <b>napisami</b> (${k("T")}) połączone liniami (${k("Pióro")}, ${k("B")}). Najwyższy poziom hierarchii u góry, niższe poziomy pod nim.`,
              `Zapisz schemat jako <b>Inkscape SVG</b> (albo wyeksportuj do PNG lub PDF). Zrób oba schematy i wgraj je w odpowiednie pola.`],
            h: ["Prostokąt: R, tekst: T, linie: Pióro (B).", "Hierarchia: najwyższy poziom u góry, niższe pod nim.", "Co najmniej 4 napisy i 8 obiektów na schemat."],
            why: "Schemat porządkuje informacje według hierarchii: elementy ułożone są na poziomach i połączone liniami." }
        ]
      }
    }),
    Object.assign(PRACOWNIA({
      n: "Pracownia dowodów. Ostatnia pracownia rozdziału: projekt infografiki.",
      s: "Przygotujesz szkic infografiki według polecenia z podręcznika. Sprawdzę, czy plik spełnia wymagania, a resztę oceni nauczyciel.",
      k: "Szkice infografik gotowe – to dobry początek własnego projektu."
    }), {
      id: "r2-m8c", lekcja: "Ćwiczenia praktyczne · szkic infografiki", tytul: { det: "Pracownia infografik II" }, rodzic: "r2-m8",
      zadania: {
        wszystkie: [
          { typ: "praktyka", pliki: [], prog: "Inkscape / GIMP", fab: "Czas na własny projekt: infografika, która wyjaśnia zjawisko bez zbędnych słów.",
            q: "Ćwiczenie 10. Stwórz szkic infografiki, która omówi: a) zmiany oświetlenia Ziemi wynikające z ruchu obrotowego, b) obieg wody w przyrodzie, c) pojęcie łańcucha pokarmowego na dwóch różnych przykładach.",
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
    "k22:0:0", "k22:0:1", "k22:0:7", "k22:0:10", "k24:0:0", "k24:0:1", "k25:0:0", "k25:0:1", "k26:0:0", "k28:0:0", "k29:0:1", "k31:0:0"]);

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
    const teoria = sc.map(([p, n]) => rod.zadania[p][n]);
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
    if (e.id === "r2-m3d") e.lekcje = [["k22", "Zadania z tematu 3 (grafika rastrowa)"]];
    const i = F.etapy.findIndex((x) => x.id === e.rodzic);
    if (i >= 0) F.etapy.splice(i + 1, 0, e); else F.etapy.push(e);
  });
})();
