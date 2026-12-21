/* FABUŁA I ZADANIA – klasa 1, rozdział 1 (pilot)
   Tokeny w tekstach: {szef} {pomocnik} {wrog} {agencja} {dowod} – podmieniane zależnie od klimatu.
   Typy zadań: wybor, wiele, kolej, para, wpisz, blad, klucz. */
/* Laboratorium haseł (lab-hasel.js): zawsze w misji (nie losowane); na wyższym poziomie pomijane, jeśli uczeń przeszedł niższy. */
const LAB_HASLO = { typ: "labhaslo", zawsze: true, pomnizej: true, id: "lab-haslo",
  fab: "{pomocnik} prosi: pokaż, jak zmiany w haśle wpływają na czas jego złamania.",
  q: "Laboratorium haseł: zmieniaj hasło krok po kroku i obserwuj czas złamania.",
  slowa: ["kot", "lato"],
  wz: [{ slowa: ["kot", "lato"] }, { slowa: ["dom", "zima"] }, { slowa: ["rower", "kawa"] }, { slowa: ["pies", "woda"] }, { slowa: ["mapa", "okno"] }],
  h: ["Wykonuj polecenie dokładnie tak, jak jest napisane w kroku.", "Patrz na kolumnę „atak słownikowy” – to realniejszy scenariusz.", "Zastanów się, który krok zwiększył czas najbardziej."],
  why: "Haker zna podmiany a→@ i o→0 oraz cyfry i wykrzykniki na końcu, więc dają niewiele. Najwięcej daje długość – każde kolejne losowe słowo mnoży liczbę możliwości przez tysiące." };

window.FABULA = {
  klasa: 1,
  rozdzial: "Rozdział 1. Urządzenia komputerowe w sieci",
  lekcje: "../klasa1-informatyka-efekty.html",
  testy: "../sprawdziany.html",

  motywy: {
    det: {
      nazwa: "Detektywistyczny", opis: "Agencja, śledztwo i tajemniczy włamywacz.",
      sprawa: "Sprawa Cienia", agencja: "Agencja Cyfrowych Detektywów",
      szef: "Komisarz Braniewski", pomocnik: "Bajt", pomocnikB: "Bajta", wrog: "Cień",
      dowod: "Dowód", kolekcja: "Teczka dowodów", akta: "Akta sprawy",
      stopnie: ["Kadet", "Detektyw", "Inspektor", "Nadinspektor", "Legenda Agencji"]
    },
    szp: {
      nazwa: "Szpiegowski", opis: "Tajne operacje, szyfry i nieuchwytny agent.",
      sprawa: "Operacja Fantom", agencja: "Biuro Szyfrów",
      szef: "Dowódca Braniewski", pomocnik: "ECHO", pomocnikB: "ECHO", wrog: "Fantom",
      dowod: "Depesza", kolekcja: "Archiwum depesz", akta: "Teczka operacji",
      stopnie: ["Kursant", "Agent terenowy", "Agent specjalny", "Oficer wywiadu", "Legenda wywiadu"]
    },
    fan: {
      nazwa: "Fantasy", opis: "Akademia magii, zaklęte maszyny i mroczny czarnoksiężnik.",
      sprawa: "Kronika Nulla", agencja: "Akademia Kodu",
      szef: "Arcymag Braniewski", pomocnik: "Pixel", pomocnikB: "Pixel", wrog: "Null",
      dowod: "Artefakt", kolekcja: "Księga artefaktów", akta: "Zwoje wiedzy",
      stopnie: ["Uczeń", "Adept", "Czarodziej", "Mistrz Kodu", "Arcymistrz"]
    }
  },

  /* Karty do kolekcji. Tytuł zależy od klimatu, fakt jest wspólny. */
  karty: {
    c1: { t: { det: "Odcisk w logach", szp: "Przechwycony log", fan: "Runa B0" },
          f: "Proces to uruchomiony program, któremu system przydziela pamięć i czas procesora. W logu tego procesu ktoś zostawił podpis: B0." },
    c2: { t: { det: "Adres MAC intruza", szp: "Sygnał nadajnika", fan: "Kryształ z wieży" },
          f: "Adres MAC ma 48 bitów i zapisuje się go szesnastkowo, np. 3C:22:FB:9A:01:7A. Producent nadaje go karcie sieciowej." },
    c3: { t: { det: "Zeznanie świadka", szp: "Raport informatora", fan: "Wizja wyroczni" },
          f: "Świadek potwierdza: {wrog} wynajął serwer gdzieś w Internecie i ukrywa się za adresem opisowym." },
    c4: { t: { det: "Adres kryjówki", szp: "Współrzędne serwera", fan: "Mapa do Wieży" },
          f: "DNS zamienia adres opisowy na adres IP. Polecenie tracert pokazuje drogę pakietów przez kolejne routery." },
    c5: { t: { det: "Ostatnia wiadomość Cienia", szp: "Ostatnia transmisja Fantoma", fan: "Ostatnie słowa Nulla" },
          f: "„To dopiero początek. Pozdrów ode mnie {pomocnikB}.” Skąd {wrog} zna naszego pomocnika?" },
    c6: { t: { det: "Zatarta sygnatura", szp: "Szyfr B0", fan: "Zapomniana runa" }, tajna: true,
          f: "Pod sygnaturą B0 widać zatarty napis: „…egzemplarz zerowy, projekt: {agencja}…”. Kto stworzył pierwszy egzemplarz?" }
  },

  /* Przedmioty awatara. wym: {stopien:n} albo {karta:"cX"}; brak wym = od początku. */
  awatar: {
    skora: ["#f2d0b1", "#d9a77c", "#a8714a", "#6e4630"],
    wlosy: ["#2b1d14", "#7a4a22", "#d9b45a", "#1c1c1c", "#b5562b"],
    sloty: {
      glowa: [
        { id: "brak", n: "Bez nakrycia" },
        { id: "czapka", n: "Czapka kadeta" },
        { id: "kapelusz", n: "Kapelusz detektywa", wym: { stopien: 1 } },
        { id: "beret", n: "Beret agenta", wym: { stopien: 1 } },
        { id: "spiczasty", n: "Kapelusz czarodzieja", wym: { stopien: 2 } },
        { id: "korona", n: "Korona legendy", wym: { stopien: 4 } },
        { id: "wawrzyn", n: "Wawrzyn zwycięzców", wym: { cel: 3 } }
      ],
      stroj: [
        { id: "bluza", n: "Bluza" },
        { id: "plaszcz", n: "Prochowiec", wym: { stopien: 1 } },
        { id: "garnitur", n: "Garnitur agenta", wym: { stopien: 2 } },
        { id: "szata", n: "Szata w gwiazdy", wym: { stopien: 3 } }
      ],
      dodatek: [
        { id: "brak", n: "Brak" },
        { id: "lupa", n: "Lupa", wym: { karta: "c1" } },
        { id: "sluchawka", n: "Słuchawka", wym: { karta: "c2" } },
        { id: "rozdzka", n: "Różdżka", wym: { karta: "c4" } },
        { id: "laptop", n: "Laptop śledczy", wym: { karta: "c5" } },
        { id: "odznaka", n: "Odznaka klasy", wym: { cel: 2 } }
      ],
      tlo: [
        { id: "granat", n: "Granat" },
        { id: "miasto", n: "Miasto nocą", wym: { stopien: 1 } },
        { id: "gwiazdy", n: "Gwiezdne niebo", wym: { stopien: 3 } },
        { id: "kod", n: "Zielony kod", wym: { karta: "c6" } },
        { id: "zloto", n: "Złoty blask", wym: { cel: 1 } }
      ]
    }
  },

  progi: [0, 120, 350, 700, 1200],   // XP potrzebne do kolejnych stopni

  /* Poziomy trudności: punkty za zadanie i skala proponowanej oceny (% → ocena). */
  poziomy: {
    rekrut: { n: "Rekrut", max: 4, pkt: 10, opis: "Prostsze zadania. Najwyższa ocena: 4.",
              skala: [[75, 4], [55, 3], [40, 2], [0, 1]] },
    agent:  { n: "Agent", max: 5, pkt: 15, opis: "Zadania średnie. Najwyższa ocena: 5.",
              skala: [[90, 5], [75, 4], [55, 3], [40, 2], [0, 1]] },
    elita:  { n: "Elita", max: 6, pkt: 20, opis: "Zadania trudne i praktyczne. Najwyższa ocena: 6.",
              skala: [[90, 6], [75, 5], [60, 4], [45, 3], [30, 2], [0, 1]] }
  },
  kary: [1, 0.9, 0.75, 0.5],   // mnożnik punktów po 0, 1, 2, 3 podpowiedziach

  /* Kolejne etapy rozdziału. typ: misja | test */
  etapy: [
    {
      id: "prolog", typ: "misja", losuj: 4, teczka: "prolog", lekcja: "Wprowadzenie do rozdziału", tytul: { det: "Wezwanie", szp: "Alarm w centrali", fan: "Pomieszana Kronika" },
      bezPoziomu: true, lekcje: [["k1", "Historia urządzeń komputerowych w sieci"]],
      wstep: {
        det: [
          ["n", "Noc. Deszcz bębni o szyby Agencji Cyfrowych Detektywów. Na biurku dzwoni telefon."],
          ["s", "Dobrze, że jesteś. Nazywam się Braniewski – komisarz Braniewski. Od dziś pracujesz w mojej agencji."],
          ["s", "Dziś w nocy ktoś włamał się do Cyfrowego Archiwum Miasta i pomieszał całą historię komputerów. Daty, nazwy, wynalazki – wszystko w rozsypce."],
          ["s", "Na miejscu zostawił tylko wizytówkę z jednym słowem: CIEŃ."],
          ["p", "Bip! Jestem Bajt, robot śledczy. Pomogę Ci w każdej sprawie. Uwaga: każda moja podpowiedź kosztuje część punktów za zadanie – komisarz wszystko liczy!"],
          ["s", "Na początek uporządkuj archiwum. Pokaż, co potrafisz, kadecie."]
        ],
        szp: [
          ["n", "Centrala Biura Szyfrów, 23:47. Ekrany migają na czerwono."],
          ["s", "Agencie, mówi Dowódca Braniewski. Witaj w Biurze Szyfrów. Nie ma czasu na szkolenie wstępne."],
          ["s", "Ktoś przeniknął do tajnego archiwum wywiadu i pomieszał historię techniki. Bez niej nie odczytamy starych szyfrów."],
          ["s", "W systemie został jeden podpis: FANTOM."],
          ["p", "Tu ECHO, sztuczna inteligencja w Twojej słuchawce. Mogę podpowiadać, ale każda podpowiedź obniża punkty za zadanie. Dowódca widzi wszystko."],
          ["s", "Zadanie pierwsze: odtwórz archiwum. Pokaż, ile jesteś wart."]
        ],
        fan: [
          ["n", "Wieża Akademii Kodu. Księżyc w pełni, a w bibliotece szumią zaklęte serwery."],
          ["s", "Witaj, uczniu. Jestem Arcymag Braniewski, opiekun Akademii Kodu."],
          ["s", "Tej nocy ktoś rzucił zaklęcie na Kronikę Maszyn – księgę z historią wszystkich komputerów. Karty pomieszały się jak liście na wietrze."],
          ["s", "Na okładce wypalono jedno słowo: NULL."],
          ["p", "Huu! Jestem Pixel, sowa Akademii. Podpowiem, gdy utkniesz, ale każda podpowiedź zabiera część punktów za zadanie. Arcymag liczy wszystko."],
          ["s", "Pierwsza próba: przywróć porządek w Kronice."]
        ]
      },
      koniec: {
        det: [
          ["s", "Archiwum znowu ma sens. Nieźle jak na pierwszy dzień."],
          ["p", "Komisarzu! W komputerach agencji wykryłem obcy proces. Cień jest już w naszych systemach!"],
          ["s", "Więc to nie było zwykłe włamanie. To dopiero początek. Do roboty."]
        ],
        szp: [
          ["s", "Archiwum odtworzone. Dobra robota, kursancie."],
          ["p", "Alarm! Fantom nie wyszedł z systemu. Siedzi w komputerach centrali!"],
          ["s", "Czyli to była dywersja. Prawdziwa operacja dopiero się zaczyna."]
        ],
        fan: [
          ["s", "Kronika znów mówi prawdę. Dobry początek, uczniu."],
          ["p", "Arcymagu! Czuję mroczną magię w Sercu Systemu. Null jest w naszych maszynach!"],
          ["s", "Więc to była tylko zasłona. Prawdziwa próba dopiero przed nami."]
        ]
      },
      zadania: { wszystkie: [
        { typ: "wybor", fab: "Na wizytówce {wrog} zostawił słowa „flag day”. Co się wtedy wydarzyło?",
          q: "Jaki protokół zaczęły stosować wszystkie komputery ARPANET w tzw. flag day (1983)?",
          o: ["TCP/IP", "WAP", "MS-DOS", "NTFS"], a: 0,
          wz: [
            { fab: "Na wizytówce {wrog} zostawił słowa „flag day”. Co się wtedy wydarzyło?", q: "Jaki protokół zaczęły stosować wszystkie komputery ARPANET w tzw. flag day (1983)?", o: ["TCP/IP", "WAP", "MS-DOS", "NTFS"], a: 0, why: "Przejście ARPANET na TCP/IP w 1983 r. uznaje się za początek Internetu." },
            { fab: "Archiwum pyta, od czego zaczęły się komputery osobiste.", q: "Który komputer uznaje się za pierwowzór komputerów osobistych?", o: ["IBM PC 5150", "ENIAC", "Macintosh", "D-Wave 2000Q"], a: 0, why: "IBM PC 5150 (1981) z systemem PC-DOS uznaje się za pierwowzór komputerów osobistych." },
            { fab: "{wrog} zostawił w archiwum zdjęcie starego telefonu.", q: "Co było nowością w telefonie Nokia 7110 z 1999 roku?", o: ["Przeglądarka internetowa", "Obliczenia kwantowe", "Graficzny interfejs i mysz", "Komputer zajmujący 167 m²"], a: 0, why: "Nokia 7110 (1999) była pierwszym telefonem komórkowym z przeglądarką internetową (standard WAP)." }
          ],
          h: ["To pytanie z kart historii, które przeglądałeś.", "Odrzuć odpowiedzi, które nie pasują do epoki albo do rodzaju urządzenia.", "Zwróć uwagę na rok podany w pytaniu."],
          why: "Odpowiedź wynika z kart historii z teorii." },
        { typ: "para", fab: "Archiwum odzyskane w połowie. Dopasuj wynalazek do tego, czym się wyróżniał.",
          q: "Połącz urządzenie z jego cechą.",
          wz: [
            { l: ["IBM PC 5150", "Macintosh (1984)", "Nokia 7110", "D-Wave 2000Q"], r: ["System PC-DOS, polecenia tekstowe", "Graficzny interfejs i mysz", "Przeglądarka internetowa w telefonie", "Komputer kwantowy w chmurze"], why: "IBM PC – PC-DOS; Macintosh – GUI i mysz; Nokia 7110 – WAP; D-Wave 2000Q – obliczenia kwantowe w chmurze." },
            { fab: "Zdjęcia z archiwum zostały bez podpisów. Rozpoznaj urządzenia.", q: "Dopasuj podpis do obrazka.", l: ["ENIAC", "IBM PC 5150", "Macintosh (1984)", "Nokia 7110"], r: ["ENIAC", "IBM PC 5150", "Macintosh (1984)", "Nokia 7110"],
              obr: [(window.OBR_HIST || {}).eniac, (window.OBR_HIST || {}).ibm, (window.OBR_HIST || {}).mac, (window.OBR_HIST || {}).nokia], why: "ENIAC – szafy z lampami; IBM PC 5150 – monitor z tekstem i klawiatura; Macintosh – kompaktowy komputer z ekranem i myszą; Nokia 7110 – telefon z małym ekranem." },
            { fab: "Zdjęcia z archiwum zostały bez podpisów. Rozpoznaj urządzenia.", q: "Dopasuj podpis do obrazka.", l: ["IBM PC 5150", "Macintosh (1984)", "Nokia 7110", "D-Wave 2000Q"], r: ["IBM PC 5150", "Macintosh (1984)", "Nokia 7110", "D-Wave 2000Q"],
              obr: [(window.OBR_HIST || {}).ibm, (window.OBR_HIST || {}).mac, (window.OBR_HIST || {}).nokia, (window.OBR_HIST || {}).dwave], why: "IBM PC 5150 – monitor z tekstem i klawiatura; Macintosh – kompaktowy komputer z myszą; Nokia 7110 – telefon; D-Wave 2000Q – czarna szafa chłodząca komputera kwantowego." },
            { l: ["ENIAC", "ARPANET", "Unix", "Windows 1.0"], r: ["Komputer zajmujący 167 m²", "Sieć czterech ośrodków badawczych", "System przepisany na język wysokiego poziomu", "Pierwsza wersja systemu Windows (1985)"], why: "ENIAC – 167 m²; ARPANET – sieć czterech ośrodków; Unix – przepisany na język wysokiego poziomu; Windows 1.0 – 1985 r." }
          ],
          l: ["a"], r: ["a"],
          h: ["Nokia to producent telefonów, D-Wave – komputerów kwantowych.", "Macintosh jako pierwszy miał mysz i okienka, IBM PC – polecenia tekstowe.", "Zacznij od tych par, których jesteś pewien."],
          why: "Dopasowania wynikają z kart historii z teorii." },
        { typ: "blad", fab: "{wrog} podrzucił do archiwum fałszywy „fakt”. Znajdź go.",
          q: "Kliknij zdanie, które jest NIEPRAWDZIWE.",
          wz: [
            { el: ["ENIAC powstał w 1945 roku.", "Pierwszy komputer osobisty IBM PC pojawił się w 1981 roku.", "Windows 1.0 zadebiutował w 1955 roku.", "Alan Turing opisał model maszyny liczącej w 1936 roku."], a: 2, why: "Windows 1.0 trafił do sprzedaży w 1985 r., nie w 1955." },
            { el: ["Macintosh (1984) miał graficzny interfejs i mysz.", "ENIAC mieścił się w kieszeni płaszcza.", "Nokia 7110 (1999) miała przeglądarkę internetową.", "TCP/IP stał się standardem ARPANET w 1983 roku."], a: 1, why: "ENIAC zajmował ok. 167 m² – nie zmieściłby się w kieszeni." },
            { el: ["ARPANET powstał w 1969 roku.", "Unix został przepisany na język wysokiego poziomu.", "D-Wave 2000Q to komputer kwantowy udostępniony w chmurze.", "Ekran Nokii 7110 miał rozdzielczość 4K."], a: 3, why: "Ekran Nokii 7110 miał tylko 96 × 65 pikseli." }
          ],
          el: ["a"], a: 0,
          h: ["Trzy zdania są prawdziwe, jedno ma wyraźnie błędny rok lub opis.", "Sprawdź daty i rozmiary – czy brzmią wiarygodnie?", "Porównaj z tym, co znasz z kart historii."],
          why: "Fałszywe zdanie zawiera błędny fakt – zawsze warto sprawdzić daty i szczegóły." },
        { typ: "wiele", fab: "{szef} sprawdza, co wiesz o dawnych maszynach.",
          q: "Zaznacz WSZYSTKIE prawdziwe zdania.",
          wz: [
            { q: "Zaznacz WSZYSTKIE prawdziwe zdania o ENIAC-u.", o: ["Powstał w 1945 roku.", "Zajmował 167 m².", "Obliczenie trajektorii pocisku trwało w nim ok. 30 sekund.", "Mieścił się w kieszeni.", "Był pierwszym telefonem z przeglądarką."], a: [0, 1, 2], why: "ENIAC (1945) zajmował 167 m², a obliczenie trajektorii pocisku, które człowiekowi zajmowało ok. 20 godzin, wykonywał w ok. 30 s." },
            { q: "Zaznacz WSZYSTKIE prawdziwe zdania o systemie Windows.", o: ["Windows 1.0 trafił do sprzedaży w 1985 roku.", "Funkcje sieciowe dodano w Windows 3.11.", "W Windows 95 po raz pierwszy pojawiła się przeglądarka Internet Explorer.", "Windows 1.0 powstał przed ENIAC-iem."], a: [0, 1, 2], why: "Windows 1.0 – 1985 r.; funkcje sieciowe – Windows 3.11; Internet Explorer – Windows 95. ENIAC (1945) jest znacznie starszy." }
          ],
          o: ["a"], a: [0],
          h: ["Prawdziwych zdań jest więcej niż jedno.", "Sprawdź liczby: lata i rozmiary.", "Odrzuć zdania, w których wynalazek nie pasuje do epoki."],
          why: "Odpowiedzi wynikają z kart historii z teorii." },
        { typ: "luka", fab: "{pomocnik} dyktuje fragment kroniki.",
          q: "Uzupełnij zdanie.",
          wz: [
            { tx: "Alan Turing opracował w {0} roku model {1}.", luki: [["1936", "1945", "1981"], ["maszyny liczącej", "telefonu komórkowego", "sieci międzynarodowej"]], a: [0, 0], why: "W 1936 r. Alan Turing opracował model maszyny liczącej (maszyna Turinga)." },
            { tx: "W {0} roku wszystkie komputery ARPANET zaczęły używać protokołu {1} – za początek Internetu uznaje się ten tzw. flag day.", luki: [["1983", "1969", "1999"], ["TCP/IP", "WAP", "PC-DOS"]], a: [0, 0], why: "W 1983 r. ARPANET przeszedł na TCP/IP (flag day) – to początek Internetu." },
            { tx: "IBM PC 5150 pracował pod systemem {0}, który obsługiwało się poleceniami {1}.", luki: [["PC-DOS", "Windows 95", "Unix"], ["tekstowymi", "głosowymi", "graficznymi"]], a: [0, 0], why: "IBM PC 5150 (1981) działał pod PC-DOS i obsługiwało się go poleceniami tekstowymi." }
          ],
          tx: "{0}", luki: [["a"]], a: [0],
          h: ["Pierwszy wybór dotyczy roku albo nazwy systemu.", "Skorzystaj z kart historii.", "Pasuje tylko jedna odpowiedź w każdej luce."],
          why: "Zdanie pochodzi z kart historii z teorii." },
        { typ: "kat", fab: "{wrog} wrzucił wydarzenia do złych szuflad. Przenieś je do właściwych epok.",
          q: "Przypisz wydarzenia do epok.",
          wz: [
            { el: ["ENIAC", "Macintosh", "Nokia 7110", "ARPANET", "IBM PC 5150"], kat: ["1936–1973", "1981–1985", "1996–2018"], a: [0, 1, 2, 0, 1], why: "ENIAC (1945) i ARPANET (1969) – pierwsza epoka; Macintosh (1984) i IBM PC (1981) – druga; Nokia 7110 (1999) – trzecia." },
            { el: ["Maszyna Turinga", "Flag day", "D-Wave 2000Q", "Windows 1.0", "Unix"], kat: ["1936–1973", "1981–1985", "1996–2018"], a: [0, 1, 2, 1, 0], why: "Maszyna Turinga (1936) i Unix (1972) – pierwsza epoka; flag day (1983) i Windows 1.0 (1985) – druga; D-Wave 2000Q (2018) – trzecia." }
          ],
          el: ["a"], kat: ["a", "b"], a: [0],
          h: ["Epoki odpowiadają trzem kartom historii z teorii.", "ENIAC i Turing to początki, Nokia i D-Wave – czasy nowsze.", "Lata 80. to IBM PC, flag day, Macintosh i Windows 1.0."],
          why: "Wydarzenia pochodzą z trzech kart historii z teorii." },
        { typ: "wpisz", fab: "{szef}: „Archiwum potrzebuje dokładnych liczb. Odczytaj je z kart historii.”",
          q: "Wpisz liczbę.", ph: "liczba",
          wz: [
            { q: "Ile metrów kwadratowych zajmował ENIAC?", ok: ["167"], ph: "m²", why: "ENIAC zajmował 167 m²." },
            { q: "W którym roku do sprzedaży trafiła pierwsza wersja systemu Windows (Windows 1.0)?", ok: ["1985"], ph: "rok", why: "Windows 1.0 trafił do sprzedaży w 1985 r." },
            { q: "Ile sekund trwało w ENIAC-u obliczenie trajektorii pocisku, które człowiekowi z kalkulatorem zajmowało ok. 20 godzin?", ok: ["30"], ph: "sekundy", why: "ENIAC wykonywał to obliczenie w zaledwie 30 s." },
            { q: "Z jaką maksymalną prędkością (w kb/s) łączył się z Internetem numer dostępowy 0 20 21 22 z 1996 roku?", ok: ["56"], ph: "kb/s", why: "Ogólnopolski numer dostępowy z 1996 r. umożliwiał połączenie z prędkością do 56 kb/s." }
          ],
          h: ["Liczba jest w kartach historii.", "Wpisz same cyfry.", "Przeczytaj jeszcze raz fragment o tym wynalazku."],
          why: "Liczby pochodzą z kart historii z teorii." }
      ] },
      zagadka: null
    },

    {
      id: "m1", typ: "misja", losuj: 6, teczka: "systemy", lekcja: "Lekcja 3 · Systemy operacyjne", tytul: { det: "Włamanie do systemu", szp: "Infiltracja centrali", fan: "Klątwa w Sercu Systemu" },
      lekcje: [["k2", "1.1 System komputerowy i system operacyjny"], ["k3", "1.1b Zadania systemu operacyjnego"], ["k4", "1.2 Bezpieczeństwo pracy w systemie"], ["k5", "1.3 Rozwiązywanie problemów z komputerem"], ["k6", "Zadania z rozdziału 1 (systemy operacyjne)"]],
      karta: "c1",
      wstep: {
        det: [
          ["n", "W poprzednim odcinku: Cień pomieszał Cyfrowe Archiwum Miasta, a potem wdarł się do komputerów agencji."],
          ["p", "Obcy proces zjada pamięć i czas procesora. Ktoś uruchomił go z konta administratora!"],
          ["s", "Żeby złapać włamywacza, musisz znać system od środka: warstwy, jądro, konta, kopie zapasowe."],
          ["s", "Przejrzyj akta, wybierz poziom i zabezpiecz system."]
        ],
        szp: [
          ["n", "Poprzednio: Fantom zatarł archiwum wywiadu i ukrył się w komputerach centrali."],
          ["p", "Wykrywam obcy proces z uprawnieniami administratora. Pożera pamięć operacyjną."],
          ["s", "Agent musi znać teren. Twój teren to system operacyjny: jądro, konta, kopie, narzędzia naprawcze."],
          ["s", "Zapoznaj się z teczką i wybierz poziom operacji."]
        ],
        fan: [
          ["n", "Wcześniej w Kronice: Null pomieszał Kronikę Maszyn i wniknął w maszyny Akademii."],
          ["p", "Mroczne zaklęcie działa z najwyższymi uprawnieniami. Pochłania pamięć i czas procesora!"],
          ["s", "Kto chce złamać klątwę, musi znać budowę systemu: warstwy, jądro, konta, kopie zapasowe."],
          ["s", "Przestudiuj zwoje i wybierz poziom próby."]
        ]
      },
      koniec: {
        det: [
          ["p", "Proces zatrzymany! Ale zanim zniknął, skopiował coś przez sieć."],
          ["s", "Zostawił ślad w logach systemu. Spójrz na podpis na końcu wpisu…"],
          ["n", "W logu widnieje dziwna sygnatura: B0."],
          ["s", "Cień uciekł do sieci. Idziemy za nim."]
        ],
        szp: [
          ["p", "Proces unieszkodliwiony. Ale zdążył wysłać pakiet danych na zewnątrz."],
          ["n", "W logu systemu zostaje podpis: B0."],
          ["s", "Fantom ucieka siecią. Ruszamy w pościg."]
        ],
        fan: [
          ["p", "Klątwa zdjęta! Ale coś uciekło Pajęczymi Ścieżkami sieci."],
          ["n", "W zapisach systemu jarzy się runa: B0."],
          ["s", "Null ucieka siecią. Ruszamy jego tropem."]
        ]
      },
      zadania: {
        rekrut: [
          LAB_HASLO,
          { typ: "wybor", fab: "{wrog} dostał się do komputera razem z „darmową” grą pobraną z przypadkowej strony.",
            q: "Skąd najbezpieczniej instalować programy i aplikacje?", o: ["Z oficjalnych sklepów i stron producentów", "Z linków w wiadomościach od nieznajomych", "Z dowolnej strony, jeśli program jest darmowy", "Z pendrive'a znalezionego na korytarzu"], a: 0,
            h: ["Niezaufane źródła to częsta droga wirusów.", "Komu ufasz bardziej: producentowi czy obcej stronie?", "Oficjalne sklepy i strony producentów."],
            why: "Programy z niezaufanych źródeł mogą zawierać złośliwe oprogramowanie – instalujemy je tylko z oficjalnych sklepów i stron producentów." },
          { typ: "para", fab: "{wrog} zablokował komputer. Dobierz narzędzie do problemu.",
            q: "Połącz narzędzie z tym, do czego służy.",
            l: ["Ctrl + Shift + Esc", "Tryb awaryjny", "Punkt przywracania", "Oczyszczanie dysku"],
            r: ["Otwiera Menedżera zadań", "Uruchamia system z minimum sterowników, do naprawy", "Cofa system do stanu z wcześniejszego momentu", "Usuwa pliki tymczasowe i zawartość Kosza"],
            h: ["Skrót klawiszowy otwiera okno z listą uruchomionych programów.", "„Przywracanie” = powrót do przeszłości.", "Oczyszczanie dysku zwalnia miejsce."],
            why: "Ctrl+Shift+Esc – Menedżer zadań; tryb awaryjny – naprawa; punkt przywracania – powrót do stanu systemu; Oczyszczanie dysku – zwalnianie miejsca." },
          { typ: "wybor", fab: "{wrog} wszedł przez konto, na którym ktoś pracował na co dzień.",
            q: "Z jakiego konta należy korzystać na co dzień?", o: ["Ze standardowego konta użytkownika", "Zawsze z konta administratora systemu", "Z konta gościa, które nie ma hasła", "Z konta kolegi, który zna system"], a: 0,
            h: ["Im mniej uprawnień ma konto, tym mniej szkody wyrządzi włamywacz.", "Konto administratora jest do prac administracyjnych.", "Odpowiedź zawiera słowo „standardowe”."],
            why: "Na co dzień pracujemy na koncie standardowym, a administratora używamy tylko do zmian w systemie." },
          { typ: "wybor", fab: "{szef} chce mieć pewność, że dane przetrwają kolejny atak.",
            q: "Gdzie najlepiej przechowywać kopię bezpieczeństwa?", o: ["Na odrębnym nośniku, np. dysku zewnętrznym", "Na tym samym dysku, w drugim folderze", "Na pulpicie, żeby była zawsze pod ręką", "W koszu, bo można ją stamtąd przywrócić"], a: 0,
            h: ["Co się stanie z kopią, jeśli zepsuje się dysk?", "Kopia musi być poza komputerem.", "Szukaj odpowiedzi z „odrębnym nośnikiem”."],
            why: "Przy awarii dysku kopia zapisana na tym samym nośniku też by przepadła." },
          { typ: "wybor", fab: "{wrog} wykorzystał lukę w starej wersji programu.",
            q: "Dlaczego aktualizujemy oprogramowanie?", o: ["Aby usuwać błędy i luki bezpieczeństwa", "Aby zwolnić miejsce zajęte na dysku", "Aby zmienić wygląd pulpitu i ikon", "Aby przyspieszyć łącze internetowe"], a: 0,
            h: ["Pomyśl, czym się włamał {wrog}.", "Luki wykorzystują cyberprzestępcy.", "Aktualizacja łata dziury."],
            why: "Aktualizacje usuwają błędy i luki, które mogą wykorzystać cyberprzestępcy." },
          { typ: "wybor", fab: "{pomocnik} pokazuje listę wszystkiego, co działa na zaatakowanym komputerze.",
            q: "Co to jest proces?", o: ["Egzemplarz wykonywanego programu, któremu system przydziela zasoby", "Plik z programem zapisany na dysku, który czeka na uruchomienie", "Sterownik, dzięki któremu system obsługuje podłączone urządzenie", "Konto użytkownika wraz z jego uprawnieniami i ustawieniami"], a: 0,
            h: ["Procesy widać w Menedżerze zadań.", "Proces dostaje pamięć i czas procesora.", "To program, który właśnie działa."],
            why: "Proces to wykonywany program, któremu system przydziela m.in. pamięć i czas procesora." },
          { typ: "wybor", fab: "{wrog} złamał hasło do konta w kilka sekund. Ustawiamy nowe.",
            q: "Które hasło jest najbezpieczniejsze?", o: ["Kot!Lata7Nad#Dachem", "agencja123456789", "qwertyuiop1234567", "Kowalski01012010"], a: 0,
            h: ["Słowa ze słownika i daty łatwo zgadnąć.", "Silne hasło jest długie i ma różne rodzaje znaków.", "Szukaj małych i wielkich liter, cyfr i symboli."],
            why: "Silne hasło jest długie i łączy małe i wielkie litery, cyfry oraz znaki specjalne. Nie używamy w nim dat ani prostych słów." },
          { typ: "wiele", fab: "{wrog} podsłuchał stare hasło. Układasz nowe z cegiełek – wybierz tylko dobre.",
            q: "Zaznacz WSZYSTKIE cegiełki, które możesz dodać do silnego hasła (długie, różne znaki, bez danych osobistych).",
            wz: [
              { o: ["Kot#3", "Lata7", "#Dachem", "Zm!ana9", "qwerty", "20102009", "imię psa"], a: [0, 1, 2, 3] },
              { o: ["Rower&5", "Mgła4", "$Ksiezyc", "Ba!nan8", "123456", "mojeimie", "12.03.2008"], a: [0, 1, 2, 3] },
              { o: ["Okno*8", "Szafa6", "&Zebra", "Kro!pla2", "password", "abcdef", "PESEL"], a: [0, 1, 2, 3] }
            ],
            h: ["Dobra cegiełka to słowo z cyfrą albo znakiem specjalnym.", "Dat, imion i słów typu qwerty nie używamy.", "Cztery cegiełki są dobre."],
            why: "Silne hasło składa się z losowych słów, cyfr i znaków specjalnych. Daty, imiona i popularne ciągi (qwerty, 123456) są łatwe do odgadnięcia." },
          { typ: "wpisz", real: "nazwa", konsola: true, wzor: "^[A-Za-z0-9_-]{1,15}$", fab: "{pomocnik} chce wiedzieć, na którym komputerze działa podejrzany proces.",
            q: "W Wierszu polecenia wpisz hostname. Jak nazywa się Twój komputer?", ph: "nazwa komputera",
            h: ["Kliknij „🖥 Idę do Wiersza polecenia”, potem Win + R → cmd → Enter.", "Wpisz dokładnie: hostname i naciśnij Enter.", "Przepisz nazwę, którą wyświetliła konsola."],
            why: "Polecenie hostname wyświetla nazwę komputera w sieci." }
        ],
        agent: [
          LAB_HASLO,
          { typ: "kolej", fab: "{pomocnik} odtwarza plan systemu. Ułóż warstwy od dołu do góry.",
            q: "Ułóż warstwy systemu komputerowego, zaczynając od najniższej.",
            el: ["Sprzęt", "System operacyjny", "Oprogramowanie użytkowe", "Użytkownicy"],
            h: ["Najniżej jest to, czego można dotknąć.", "System operacyjny pośredniczy między sprzętem a programami.", "Na samej górze jest człowiek."],
            why: "Sprzęt → system operacyjny → oprogramowanie użytkowe → użytkownicy." },
          { typ: "wybor", fab: "Proces, który uruchomił {wrog}, działa w trybie dającym pełną władzę nad sprzętem.",
            q: "Który tryb pracy daje systemowi pełny dostęp do całego sprzętu?", o: ["Tryb jądra", "Tryb użytkownika", "Tryb awaryjny", "Tryb uśpienia"], a: 0,
            h: ["Programy użytkownika mają ograniczony dostęp.", "To tryb, w którym działa „serce” systemu.", "Jądro = kernel."],
            why: "W trybie jądra system może wykonać dowolną instrukcję i ma dostęp do całego sprzętu." },
          { typ: "para", fab: "Rozpisz części systemu, żeby wiedzieć, którą zaatakował {wrog}.",
            q: "Połącz część systemu operacyjnego z jej rolą.",
            l: ["Jądro", "Powłoka", "System plików", "Sterownik"],
            r: ["Zarządza procesami, pamięcią i sprzętem", "Pośredniczy między użytkownikiem a systemem (np. PowerShell)", "Określa, jak przechowywane są pliki", "Obsługuje konkretne urządzenie"],
            h: ["PowerShell i Eksplorator plików to przykłady powłoki.", "Sterownik to „tłumacz” dla jednego urządzenia, np. drukarki.", "Jądro jest najważniejsze – zarządza zasobami."],
            why: "Jądro – zasoby; powłoka – kontakt z użytkownikiem; system plików – przechowywanie plików; sterownik – obsługa urządzenia." },
          { typ: "blad", fab: "Podejrzany pracownik złożył zeznania. Jedno zdanie jest fałszywe – wskaż je.",
            q: "Kliknij zdanie, które jest NIEPRAWDZIWE.",
            el: ["Kopię bezpieczeństwa trzymam na osobnym dysku.", "Na co dzień najbezpieczniej pracować na koncie administratora.", "Szyfrowanie zamienia dane na niejawne, odczytywalne po podaniu klucza.", "Aktualizacje usuwają luki bezpieczeństwa."], a: 1,
            h: ["Trzy zdania to dobre praktyki z lekcji 1.2.", "Zastanów się, które konto daje najwięcej władzy włamywaczowi.", "Fałszywe zdanie dotyczy kont użytkowników."],
            why: "Na co dzień korzystamy ze standardowego konta – konto administratora daje włamywaczowi pełną kontrolę." },
          { typ: "wpisz", fab: "{wrog} wpisywał polecenia w powłoce tekstowej. W poleceniu podał ścieżkę do pliku z danymi agencji.",
            q: "Plik raport.txt leży w folderze Akta na dysku C. Wpisz pełną ścieżkę dostępu do tego pliku w zapisie Windows.",
            ok: ["c:\\akta\\raport.txt", "c:/akta/raport.txt"], ph: "np. D:\\Folder\\plik.txt",
            h: ["Ścieżka zaczyna się od litery dysku i dwukropka.", "Foldery oddziela się ukośnikiem wstecznym \\.", "C:\\…\\raport.txt"],
            why: "Ścieżka dostępu to dysk, kolejne foldery i nazwa pliku: C:\\Akta\\raport.txt." },
          { typ: "para", fab: "{szef} kompletuje zestaw ochrony przed kolejnym atakiem.",
            q: "Połącz zabezpieczenie z tym, co robi.",
            l: ["Program antywirusowy", "Program antyszpiegowski", "BitLocker", "Nośnik odzyskiwania (awaryjny)"],
            r: ["Wykrywa i usuwa złośliwe programy", "Wykrywa programy, które potajemnie zbierają informacje o użytkowniku", "Szyfruje cały dysk w systemie Windows", "Pozwala uruchomić i naprawić system po awarii"],
            h: ["„Szpieg” zbiera informacje.", "BitLocker ma w nazwie „lock” – zamek.", "Nośnik awaryjny to np. pendrive z systemem naprawczym."],
            why: "Antywirus – złośliwe programy; antyszpieg – programy szpiegujące; BitLocker – szyfrowanie dysku; nośnik odzyskiwania – uruchomienie i naprawa systemu." },
          { typ: "wybor", fab: "Komputer jest tak zainfekowany, że {szef} rozważa przywrócenie ustawień fabrycznych.",
            q: "Co warto zrobić przed przywróceniem ustawień fabrycznych?", o: ["Zrobić aktualną kopię danych", "Nic", "Odłączyć monitor", "Zmienić nazwę komputera"], a: 0,
            h: ["Przywracanie może coś usunąć.", "Co jest najcenniejsze na komputerze?", "Kopia bezpieczeństwa."],
            why: "Przywracanie ustawień fabrycznych może usunąć dane, więc najpierw kopia." },
          { typ: "wpisz", real: "ram", konsola: true, wzor: "^\\d{1,3}([.,]\\d{1,2})?$", fab: "{szef}: „Ile pamięci operacyjnej ma komputer, który atakuje {wrog}?”",
            q: "W Wierszu polecenia wpisz systeminfo i znajdź wiersz „Całkowita pamięć fizyczna” (albo „Total Physical Memory”). Wpisz liczbę gigabajtów (zaokrągloną).", ph: "GB, np. 8",
            h: ["Polecenie systeminfo działa kilkanaście sekund.", "Szukaj wiersza z pamięcią fizyczną, np. 8 062 MB.", "Podziel megabajty przez 1024 (8 062 MB ≈ 8 GB)."],
            why: "Polecenie systeminfo pokazuje m.in. całkowitą pamięć fizyczną (RAM) komputera." },
          { typ: "wpisz", zakres: [0, 80], fab: "Podejrzany program ukrywa się wśród wielu procesów przeglądarki. Policz ich ślady.",
            q: "Otwórz Menedżera zadań (Ctrl + Shift + Esc), kartę „Szczegóły”. Ile procesów ma na liście Twoja przeglądarka (np. msedge.exe albo chrome.exe)? Wpisz liczbę.", ph: "liczba procesów",
            h: ["Karta „Szczegóły” pokazuje pojedyncze procesy, a nie grupy.", "Posortuj listę po nazwie i policz wiersze przeglądarki.", "Jedna przeglądarka uruchamia wiele procesów (karty, rozszerzenia)."],
            why: "Nowoczesne przeglądarki uruchamiają osobny proces dla każdej karty i rozszerzenia, dlatego procesów jest dużo. Odpowiedź sprawdzamy w zakresie 0–80, bo na każdym komputerze liczba jest inna." },
          { typ: "kolej", fab: "Po aktualizacji w naszym komputerze zniknął dźwięk. {pomocnik} podaje kroki.",
            q: "Ułóż rozsądną kolejność diagnozowania problemu z dźwiękiem po aktualizacji.",
            el: ["Sprawdź, czy dźwięk nie jest wyciszony i czy wybrano właściwe urządzenie", "Uruchom narzędzie do rozwiązywania problemów z dźwiękiem", "Zaktualizuj lub cofnij sterownik karty dźwiękowej w Menedżerze urządzeń", "Przywróć system do punktu sprzed aktualizacji"],
            h: ["Zacznij od najprostszych rzeczy – głośność i wybór urządzenia.", "Dopiero potem sterownik.", "Przywracanie systemu to ostateczność."],
            why: "Od najprostszych do najbardziej ingerujących: ustawienia → narzędzie → sterownik → przywracanie systemu." }
        ],
        elita: [
          LAB_HASLO,
          { typ: "wiele", fab: "{szef} chce wiedzieć, za co odpowiada system, który przejął {wrog}.",
            q: "Zaznacz WSZYSTKIE zadania systemu operacyjnego.",
            o: ["Zarządzanie procesami", "Zarządzanie pamięcią operacyjną", "Obsługa systemu plików", "Kontrola dostępu i uprawnień", "Retusz zdjęć", "Projektowanie stron WWW"], a: [0, 1, 2, 3],
            h: ["Dwie odpowiedzi to zadania programów użytkowych.", "System zarządza zasobami i bezpieczeństwem.", "Odrzuć zadania, które wykonuje konkretna aplikacja, np. edytor grafiki."],
            why: "System zarządza procesami, pamięcią, plikami i dostępem. Retusz zdjęć czy projektowanie stron to zadania programów użytkowych." },
          { typ: "kolej", fab: "Program zawiesił się w trakcie śledztwa. Ułóż rozsądną kolejność działań.",
            q: "Ułóż kroki postępowania z zawieszoną aplikacją.",
            el: ["Odczekaj chwilę – może aplikacja zacznie odpowiadać", "Otwórz Menedżera zadań (Ctrl + Shift + Esc)", "Zaznacz proces aplikacji i wybierz „Zakończ zadanie”", "Uruchom aplikację ponownie"],
            h: ["Najpierw nic nie psuj – daj programowi szansę.", "Żeby zakończyć proces, trzeba najpierw otworzyć okno, w którym go widać.", "Ponowne uruchomienie jest na końcu."],
            why: "Czekamy → Menedżer zadań → Zakończ zadanie → ponowne uruchomienie." },
          { typ: "wybor", fab: "Po ataku {wrog} laptop z dyskiem SSD działa wolniej. {pomocnik} chce go zdefragmentować.",
            q: "Co powiesz?",
            o: ["Nie trzeba – defragmentacja jest przydatna dla dysków HDD, a na SSD nie przyspiesza pracy", "Trzeba – defragmentacja zawsze przyspiesza każdy rodzaj dysku, zarówno HDD, jak i SSD", "Trzeba – podczas defragmentacji system usuwa wirusy i niepotrzebne pliki z dysku", "Nie trzeba – zamiast tego lepiej co miesiąc sformatować dysk i zainstalować system od nowa"], a: 0,
            h: ["Fragmentacja to plik zapisany w kawałkach w różnych miejscach dysku.", "Głowica dysku HDD musi przeskakiwać między kawałkami, a SSD nie ma głowicy.", "Na SSD fragmentacja nie spowalnia odczytu."],
            why: "Defragmentacja układa części plików obok siebie i przyspiesza dyski HDD. Na dyskach SSD nie jest zalecana – nie daje zauważalnego zysku." },
          { typ: "klucz", fab: "Sprawdź na komputerze, z jaką rodziną systemów walczy {wrog}.",
            q: "Zadanie praktyczne. Na komputerze z Windows otwórz Wiersz polecenia (Win + R, wpisz cmd, Enter) i wpisz: echo %OS%. Przepisz wynik.",
            ok: ["windows_nt", "windows nt"], ph: "wynik polecenia",
            h: ["Polecenie echo wypisuje wartość zmiennej systemowej OS.", "Wynik to dwa człony połączone podkreślnikiem.", "Na telefonie: rodzina Windows z jądrem NT, zapisana z podkreślnikiem."],
            why: "Zmienna %OS% w Windows ma wartość Windows_NT – wszystkie współczesne Windowsy korzystają z jądra NT." },
          { typ: "wybor", fab: "Po aktualizacji sterownika grafiki nasz komputer nie uruchamia się normalnie.",
            q: "Co zrobisz najpierw?",
            o: ["Uruchomię tryb awaryjny i wycofam lub odinstaluję sterownik", "Od razu przywrócę ustawienia fabryczne bez robienia kopii danych", "Sformatuję dysk i zainstaluję od nowa cały system operacyjny", "Oddam komputer do serwisu i poproszę o wymianę procesora"], a: 0,
            h: ["Zacznij od najmniej ryzykownego rozwiązania.", "Tryb awaryjny ładuje tylko niezbędne sterowniki.", "Ustawienia fabryczne mogą usunąć dane."],
            why: "Tryb awaryjny pozwala odinstalować wadliwy sterownik bez utraty danych." },
          { typ: "wybor", fab: "Trzeba zabezpieczyć 10-gigabajtowe nagranie z monitoringu, które zostawił {wrog}.",
            q: "Jaki system plików musi mieć dysk, żeby zapisać na nim plik o wielkości 10 GB?", o: ["NTFS", "FAT32", "Dowolny – rozmiar pliku nie ma znaczenia", "Żaden – takiego pliku nie da się zapisać"], a: 0,
            h: ["Jeden ze starszych systemów plików ma limit 4 GB na plik.", "FAT32 nie zapisze pliku większego niż 4 GB.", "Wybierz system plików używany przez Windows."],
            why: "FAT32 przyjmuje pliki do 4 GB, NTFS obsługuje znacznie większe pliki." },
          { typ: "wybor", fab: "{szef} rozdaje polecenia – musisz odczytać ścieżki do plików.",
            q: "Jesteś w folderze C:\\Akta\\Raporty. Która ścieżka WZGLĘDNA prowadzi stąd do pliku C:\\Akta\\Zdjecia\\ślad.jpg?",
            wz: [
              { q: "Jesteś w folderze C:\\Akta\\Raporty. Która ścieżka WZGLĘDNA prowadzi stąd do pliku C:\\Akta\\Zdjecia\\slad.jpg?", o: ["..\\Zdjecia\\slad.jpg", "Zdjecia\\slad.jpg", "C:\\Akta\\Zdjecia", "\\Akta\\Raporty\\slad.jpg"], a: 0 },
              { q: "Jesteś w folderze D:\\Projekt\\Kod. Która ścieżka WZGLĘDNA prowadzi stąd do pliku D:\\Projekt\\Opis\\readme.txt?", o: ["Opis\\readme.txt", "..\\Opis\\readme.txt", "D:\\Opis\\readme.txt", "..\\..\\readme.txt"], a: 1 },
              { q: "Jesteś w folderze C:\\Dane\\2026\\Maj. Która ścieżka WZGLĘDNA prowadzi stąd do pliku C:\\Dane\\2026\\Czerwiec\\lista.xlsx?", o: ["..\\..\\Czerwiec\\lista.xlsx", "Czerwiec\\lista.xlsx", "..\\Czerwiec\\lista.xlsx", "C:\\Czerwiec\\lista.xlsx"], a: 2 }
            ],
            o: ["..\\Zdjecia\\slad.jpg", "Zdjecia\\slad.jpg", "C:\\Akta\\Zdjecia", "\\Akta\\Raporty\\slad.jpg"], a: 0,
            h: ["Dwie kropki (..) oznaczają folder nadrzędny.", "Ścieżka względna nie zaczyna się od litery dysku.", "Najpierw wyjdź o poziom w górę, potem wejdź do właściwego folderu."],
            why: "Ścieżka względna opisuje drogę od bieżącego folderu; „..” oznacza krok w górę, a ścieżka bezwzględna zaczyna się od dysku." },
          { typ: "wiele", fab: "{pomocnik} prosi o krótką instrukcję dla nowego agenta: jak zakończyć zawieszony program. Sprawdzimy, czy zawiera kluczowe elementy.",
            q: "Zaznacz TRZY kroki, które powinny znaleźć się w poprawnej instrukcji „Jak zakończyć zawieszony program”.",
            o: ["Otwórz Menedżera zadań (Ctrl + Shift + Esc)", "Zaznacz zawieszony program na liście", "Kliknij „Zakończ zadanie”", "Wyłącz komputer przyciskiem zasilania", "Odinstaluj system Windows", "Usuń folder System32"], a: [0, 1, 2],
            h: ["Instrukcja ma trzy proste kroki w Menedżerze zadań.", "Pozostałe kroki są szkodliwe lub przesadzone.", "Najpierw otwórz okno z listą procesów."],
            why: "Zawieszony program kończymy w Menedżerze zadań: otwieramy go, zaznaczamy program i wybieramy „Zakończ zadanie”." }
        ]
      },
      zagadka: { typ: "wpisz", fab: "Zagadka dodatkowa: w logu {wrog} zostawił numer pokoju serwerowni zapisany dwójkowo: 1000.",
                 q: "Jaki to numer w systemie dziesiętnym?", ok: ["8"], ph: "liczba",
                 h: ["W systemie dwójkowym kolejne cyfry od prawej znaczą 1, 2, 4, 8…"], why: "1000₂ = 8." }
    },

    {
      id: "kart1", typ: "test", niespodzianka: true, gra: { testy: ["1r1-sys"], czas: 5 }, karta: "c3", lekcja: "Lekcja 4a · kartkówka-niespodzianka: systemy operacyjne",
      tytul: { det: "Nagłe przesłuchanie", szp: "Niezapowiedziany test lojalności", fan: "Nagła Próba Rady" },
      alarm: { det: "Stop! Zanim ruszysz dalej – nagłe przesłuchanie. Sprawdzam, co pamiętasz o systemach.", szp: "Alarm w centrali! Niezapowiedziany test lojalności – systemy operacyjne.",
               fan: "Rada Magów zwołuje nagłą próbę! Pokaż, co pamiętasz o Sercu Systemu.", woj: "Alarm! Niezapowiedziana kontrola wiedzy – systemy operacyjne.",
               kas: "Kontrola doraźna! Sprawdzamy wiedzę o systemach operacyjnych.", mun: "Wezwanie na przesłuchanie! Pytania o systemy operacyjne." },
      wstep: { det: [], szp: [], fan: [] },
      koniec: {
        det: [["s", "Pamiętasz, jak działa system. Dobrze – teraz wracamy do pościgu."]],
        szp: [["s", "Test zaliczony. Wracamy do operacji."]],
        fan: [["s", "Rada jest zadowolona. Wracaj na Pajęcze Ścieżki."]]
      }
    },

    {
      id: "m2", typ: "misja", losuj: 6, lekcja: "Lekcja 4a · Sieci komputerowe – budowa sieci",
      tytul: { det: "Namierzanie nadajnika", szp: "Podsłuch w centrali", fan: "Obcy kryształ w Akademii" },
      burza: { temat: "Sieć komputerowa", kat: ["Urządzenia", "Usługi", "Sposób dostępu"] },   // ćwiczenie 1 z podręcznika (Prowadzenie → Burza mózgów)
      lekcje: [["k7", "2.1 Sieć komputerowa i urządzenia sieciowe"], ["k8", "2.2 Rodzaje sieci komputerowych"], ["k9", "2.3 Sieć lokalna LAN i adres MAC"]],
      teczka: "siec-budowa",   // teczki.js – krótka teoria ucznia i wersja do czytania dla nauczyciela
      animacje: ["pakiet", "topologie", "macip"],   // animacje-sieci.js – w aktach misji i w Prowadzeniu (teoria)
      karta: "c2",
      wstep: {
        det: [
          ["n", "W poprzednim odcinku: system agencji uratowany, ale Cień uciekł przez sieć, zostawiając sygnaturę B0."],
          ["p", "W naszej sieci lokalnej pracuje urządzenie, którego nikt nie zna. Każda karta sieciowa ma adres MAC – to jak odcisk palca."],
          ["s", "Najpierw poznaj sieć: urządzenia, rodzaje sieci, adresy MAC. Potem sprawdzisz w konsoli swój komputer – prawdziwy, nie z ćwiczeń."]
        ],
        szp: [
          ["n", "Poprzednio: atak na centralę odparty, ale Fantom uciekł przez sieć, podpisując się B0."],
          ["p", "W sieci lokalnej nadaje nieznane urządzenie. Jego adres MAC to nasz pierwszy trop."],
          ["s", "Poznaj budowę sieci i sprawdź swój terminal w konsoli. Prawdziwe dane, agencie."]
        ],
        fan: [
          ["n", "Wcześniej w Kronice: klątwa zdjęta, ale Null uciekł siecią, zostawiając runę B0."],
          ["p", "W sieci Akademii świeci obcy kryształ. Jego adres MAC jest jak magiczny odcisk – niepowtarzalny."],
          ["s", "Poznaj Pajęcze Ścieżki: urządzenia, rodzaje sieci i adresy MAC. Potem zajrzyj w kryształ swojego komputera."]
        ]
      },
      koniec: {
        det: [
          ["p", "Mam go! Adres MAC zgadza się z kartą starego punktu dostępowego w piwnicy. Urządzenie jest puste…"],
          ["p", "…ale w jego pamięci została trasa do Internetu."],
          ["s", "Dobra robota. Na następnej lekcji idziemy tym tropem przez Internet."]
        ],
        szp: [
          ["p", "Namierzony! Podrzucony punkt dostępowy w szybie wentylacyjnym. Pusty…"],
          ["p", "…ale w jego pamięci jest trasa prowadząca do Internetu."],
          ["s", "Jutro idziemy za sygnałem dalej."]
        ],
        fan: [
          ["p", "Znalazłam! Zaklęty punkt dostępowy w starej wieży. Pusty…"],
          ["p", "…ale w jego krysztale odbija się droga prowadząca poza Akademię."],
          ["s", "Następnym razem podążymy tą drogą."]
        ]
      },
      zadania: {
        rekrut: [
          { typ: "wybor", fab: "{pomocnik} pokazuje zdjęcia sprzętu z szafy sieciowej.", q: "Które urządzenie to przełącznik (switch)?",
            ob: [(window.OBS || (() => ""))("switch"), (window.OBS || (() => ""))("router"), (window.OBS || (() => ""))("ap"), (window.OBS || (() => ""))("drukarka")], o: ["Przełącznik", "Router", "Punkt dostępowy", "Drukarka"], a: 0,
            h: ["Przełącznik ma w jednym rzędzie wiele gniazd na kable.", "Router ma anteny i tylko kilka gniazd.", "Punkt dostępowy nadaje wi-fi i prawie nie ma gniazd."],
            why: "Przełącznik to płaska skrzynka z rzędem gniazd – łączy kablem urządzenia w jednej sieci lokalnej." },
          { typ: "wybor", fab: "{szef} rozkłada na biurku szkice sieci podejrzanych.", q: "Który rysunek przedstawia topologię gwiazdy?",
            ob: [(window.OBS || (() => ""))("t-gwiazda"), (window.OBS || (() => ""))("t-magistrala"), (window.OBS || (() => ""))("t-pierscien"), (window.OBS || (() => ""))("t-siatka")], o: ["Gwiazda", "Magistrala", "Pierścień", "Siatka"], a: 0,
            h: ["W gwieździe jest jeden punkt centralny.", "Wszystkie pozostałe urządzenia łączą się tylko z nim."],
            why: "W topologii gwiazdy każde urządzenie ma własny kabel do jednego centralnego punktu, zwykle przełącznika." },
          { typ: "klik", fab: "{pomocnik} rysuje schemat biura, w którym ukrywa się {wrog}.", q: "Kliknij na schemacie urządzenie, które łączy sieć biura z Internetem.",
            svg: (window.OBS || (() => ""))("s-biuro"), a: 4,
            h: ["To nie przełącznik – on łączy tylko urządzenia w biurze.", "Łączy różne sieci: biuro i Internet."],
            why: "Router łączy sieć lokalną z innymi sieciami, w tym z Internetem." },
          { typ: "wpisz", ph: "liczba", fab: "{szef} planuje okablowanie nowej pracowni w topologii gwiazdy.",
            gen: (r) => { const n = r.int(6, 15); return { q: `W pracowni jest ${n} komputerów, każdy podłączony osobnym kablem do jednego przełącznika (gwiazda). Ile kabli od komputerów do przełącznika potrzeba?`, ok: [String(n)] }; },
            h: ["Każdy komputer ma własny kabel.", "Kabli jest tyle, ile komputerów."],
            why: "W gwieździe liczba kabli = liczba urządzeń (n)." },
          { typ: "para", fab: "{pomocnik} skanuje sprzęt w budynku. Dopasuj urządzenie do jego zadania.",
            q: "Połącz urządzenie sieciowe z jego rolą.",
            l: ["Router", "Przełącznik", "Punkt dostępowy", "Modem"],
            r: ["Łączy różne sieci", "Łączy urządzenia w sieci lokalnej", "Tworzy sieć wi-fi", "Zamienia sygnał cyfrowy na analogowy i odwrotnie"],
            h: ["Modem = MOdulator-DEModulator.", "Wi-fi wymaga punktu dostępowego.", "Router łączy sieci."],
            why: "Router – sieci; przełącznik – LAN; punkt dostępowy – wi-fi; modem – zamiana sygnałów." },
          { typ: "wiele", fab: "{wrog} mógł przesyłać dane różnymi drogami. Wskaż wszystkie możliwe.",
            q: "Zaznacz WSZYSTKIE media transmisyjne.",
            o: ["Skrętka", "Światłowód", "Fale radiowe", "Router", "Karta graficzna"], a: [0, 1, 2],
            h: ["Medium to „droga”, a nie urządzenie.", "Są media przewodowe i bezprzewodowe.", "Odrzuć urządzenia."],
            why: "Media: przewody (skrętka, światłowód) i fale radiowe. Router to urządzenie." },
          { typ: "wpisz", real: "nazwa", konsola: true, wzor: "^[A-Za-z0-9_-]{1,15}$", fab: "Zanim złapiemy intruza, sprawdź, jak w sieci przedstawia się Twój komputer.",
            q: "W Wierszu polecenia wpisz hostname. Jak nazywa się komputer, przy którym siedzisz?", ph: "nazwa komputera",
            h: ["Kliknij „🖥 Idę do Wiersza polecenia”, potem Win + R → cmd → Enter.", "Wpisz dokładnie: hostname i naciśnij Enter.", "Przepisz nazwę, którą wyświetliła konsola."],
            why: "Polecenie hostname wyświetla nazwę komputera w sieci." },
          { typ: "para", fab: "{szef} chce mapę zasięgu sieci, w których mógł działać {wrog}.",
            q: "Połącz rodzaj sieci z jej zasięgiem.",
            l: ["PAN", "LAN", "MAN", "WAN"],
            r: ["Kilka metrów wokół człowieka (np. Bluetooth)", "Budynek, np. szkoła", "Miasto", "Kraj lub kontynent"],
            h: ["P = Personal, osobista.", "M = Metropolitan, miejska.", "Od najmniejszej: PAN, LAN, MAN, WAN."],
            why: "PAN – osobista, LAN – lokalna, MAN – miejska, WAN – rozległa." },
          { typ: "wybor", fab: "Szukamy urządzenia intruza w sieci lokalnej.",
            q: "Co jednoznacznie rozpoznaje urządzenie w sieci lokalnej?", o: ["Adres MAC", "Kolor kabla", "Nazwa producenta monitora", "Moc procesora"], a: 0,
            h: ["To „odcisk palca” karty sieciowej.", "Nadaje go producent karty sieciowej.", "M…"],
            why: "Adres MAC jest przypisany karcie sieciowej przez producenta." },
          { typ: "wybor", fab: "{pomocnik} wskazuje urządzenia w biurze – które do czego?",
            q: "x",
            wz: [
              { q: "Które urządzenie łączy komputery w jednej sieci lokalnej biura?", o: ["Przełącznik (switch)", "Monitor", "Drukarka laserowa", "Klawiatura"], a: 0 },
              { q: "Które urządzenie łączy sieć lokalną z Internetem i kieruje pakiety?", o: ["Router", "Przełącznik", "Skaner", "Głośnik"], a: 0 },
              { q: "Które urządzenie zamienia sygnał z kabla operatora na sygnał dla sieci domowej?", o: ["Modem", "Mysz", "Kamera", "Pendrive"], a: 0 }
            ],
            o: ["a", "b"], a: 0,
            h: ["Przełącznik – wewnątrz sieci, router – między sieciami.", "Modem współpracuje z łączem operatora.", "Pozostałe odpowiedzi to urządzenia niezwiązane z siecią."],
            why: "Przełącznik łączy urządzenia w sieci lokalnej, router łączy sieci (np. z Internetem), a modem łączy z łączem operatora." },
          { typ: "para", fab: "{szef} sprawdza łącza, którymi mógł działać {wrog}.",
            q: "Połącz medium transmisyjne z jego cechą.",
            wz: [
              { l: ["Skrętka (kabel Ethernet)", "Światłowód", "Wi-Fi"], r: ["Miedziane żyły w parach, typowa w biurach i domach", "Światło w szklanym włóknie, bardzo duża prędkość", "Fale radiowe, bez kabla"] },
              { l: ["Kabel koncentryczny", "Światłowód", "Bluetooth"], r: ["Miedziany rdzeń otoczony ekranem, używany m.in. w telewizji kablowej", "Przesyła impulsy świetlne na duże odległości", "Fale radiowe na krótki dystans"] }
            ],
            l: ["a"], r: ["a"],
            h: ["Światłowód = światło.", "Wi-Fi i Bluetooth = fale radiowe.", "Skrętka i koncentryczny to kable miedziane."],
            why: "Skrętka i koncentryk to kable miedziane, światłowód przesyła światło, a Wi-Fi i Bluetooth – fale radiowe." },
          { typ: "wybor", fab: "{pomocnik} rysuje schemat sieci w agencji.",
            q: "x",
            wz: [
              { q: "Wszystkie komputery łączą się z jednym centralnym urządzeniem (przełącznikiem). Jaka to topologia?", o: ["Gwiazdy", "Magistrali", "Pierścienia", "Drzewa binarnego"], a: 0 },
              { q: "Komputery podłączone są do jednego wspólnego kabla, do którego „doczepia się” kolejne. Jaka to topologia?", o: ["Magistrali", "Gwiazdy", "Pierścienia", "Siatki"], a: 0 },
              { q: "Każdy komputer jest połączony z dwoma sąsiadami, tworząc zamknięte koło. Jaka to topologia?", o: ["Pierścienia", "Gwiazdy", "Magistrali", "Hierarchii"], a: 0 }
            ],
            o: ["a", "b"], a: 0,
            h: ["Topologia gwiazdy ma jedno urządzenie w środku.", "Magistrala – jeden wspólny kabel.", "Pierścień – zamknięte koło."],
            why: "Gwiazda – jedno centralne urządzenie, magistrala – wspólny kabel, pierścień – zamknięta pętla." },
          { typ: "kat", fab: "{szef} inwentaryzuje sprzęt w sieci agencji.",
            q: "Przypisz urządzenia do kolumn.",
            wz: [
              { el: ["Laptop", "Router", "Drukarka sieciowa", "Przełącznik", "Telefon"], kat: ["Urządzenie końcowe", "Urządzenie sieciowe"], a: [0, 1, 0, 1, 0] },
              { el: ["Komputer stacjonarny", "Punkt dostępowy Wi-Fi", "Tablet", "Router", "Smartfon"], kat: ["Urządzenie końcowe", "Urządzenie sieciowe"], a: [0, 1, 0, 1, 0] }
            ],
            el: ["a"], kat: ["a"], a: [0],
            h: ["Urządzenie końcowe – z niego korzysta człowiek.", "Urządzenie sieciowe – przekazuje dane między innymi.", "Router i przełącznik to urządzenia sieciowe."],
            why: "Urządzenia końcowe (komputer, telefon, drukarka) korzystają z sieci, a urządzenia sieciowe (router, przełącznik, punkt dostępowy) przekazują dane." },
          { typ: "luka", fab: "{pomocnik} dyktuje definicję sieci.",
            q: "Uzupełnij zdanie.",
            wz: [
              { tx: "Sieć komputerowa to zespół połączonych {0}, które wymieniają dane według wspólnych {1}.", luki: [["urządzeń", "kolorów", "marek"], ["protokołów", "haseł", "ikon"]], a: [0, 0] },
              { tx: "Zasady, według których urządzenia w sieci się porozumiewają, nazywamy {0}, a sieć o zasięgu budynku – siecią {1}.", luki: [["protokołami", "aplikacjami", "kablami"], ["lokalną (LAN)", "rozległą (WAN)", "osobistą (PAN)"]], a: [0, 0] }
            ],
            tx: "{0}", luki: [["a"]], a: [0],
            h: ["Urządzenia komunikują się według protokołów.", "Budynek to zasięg lokalny.", "LAN = Local Area Network."],
            why: "Sieć to połączone urządzenia wymieniające dane według wspólnych zasad – protokołów; sieć w budynku to LAN." },
          { typ: "wpisz", ph: "skrót",
            wz: [
              { q: "Wpisz skrót (3 litery) sieci lokalnej, np. w jednej pracowni.", ok: ["lan"], why: "LAN = Local Area Network, sieć lokalna." },
              { q: "Wpisz skrót (3 litery) sieci o rozległym zasięgu, np. łączącej kraje.", ok: ["wan"], why: "WAN = Wide Area Network, sieć rozległa." },
              { q: "Wpisz skrót (4 litery) bezprzewodowej sieci lokalnej Wi-Fi.", ok: ["wlan"], why: "WLAN = Wireless Local Area Network, bezprzewodowa sieć lokalna." }
            ],
            q: "x", why: "x", fab: "{pomocnik} zna skróty – a Ty?",
            h: ["Skrót tworzą pierwsze litery angielskiej nazwy.", "L – Local, W – Wide / Wireless.", "Pisz małymi lub wielkimi – bez znaczenia."] }
        ],
        agent: [
          { typ: "klik", fab: "{pomocnik} sprawdza, skąd {wrog} łączy się bezprzewodowo.", q: "Kliknij punkt dostępowy – urządzenie, które nadaje sygnał wi-fi.",
            svg: (window.OBS || (() => ""))("s-wifi"), a: 2,
            h: ["Szukaj urządzenia z falami radiowymi nad sobą.", "Smartfon go używa, ale sam nim nie jest."],
            why: "Punkt dostępowy (access point) nadaje wi-fi i zwykle jest podłączony kablem do przełącznika." },
          { typ: "wybor", fab: "{szef} porównuje szkice sieci, które mógł zbudować {wrog}.", q: "Który rysunek przedstawia topologię siatki – najbardziej odporną na awarie?",
            ob: [(window.OBS || (() => ""))("t-siatka"), (window.OBS || (() => ""))("t-gwiazda"), (window.OBS || (() => ""))("t-magistrala"), (window.OBS || (() => ""))("t-pierscien")], o: ["Siatka", "Gwiazda", "Magistrala", "Pierścień"], a: 0,
            h: ["Szukaj rysunku z największą liczbą połączeń.", "Tu każde urządzenie ma kilka dróg do innych."],
            why: "W siatce urządzenia mają wiele połączeń. Gdy jedno zawiedzie, dane popłyną inną drogą." },
          { typ: "klik", fab: "{szef}: „Nikt w biurze nie ma Internetu, ale komputery widzą się nawzajem i drukarkę.”", q: "Kliknij na schemacie miejsce, w którym najpewniej jest przerwa.",
            svg: (window.OBS || (() => ""))("s-biuro-kable"), a: 6,
            h: ["Sieć lokalna działa, więc kable do przełącznika są w porządku.", "Brakuje tylko wyjścia na zewnątrz."],
            why: "Skoro komputery widzą się w biurze, sieć lokalna działa. Przerwa jest na łączu routera z Internetem." },
          { typ: "wpisz", ph: "liczba (sekundy)", fab: "{pomocnik} liczy, ile potrwa wysłanie dowodów z komputera {wrog}.", przel: false,
            gen: (r) => { const p = [[50, 100], [100, 100], [200, 100], [100, 50], [250, 100], [500, 200], [120, 48], [75, 100]][r.int(0, 7)]; return { q: `Plik ma ${p[0]} MB, a łącze ${p[1]} Mb/s (megabitów na sekundę). Ile sekund trwa przesłanie pliku? (1 bajt = 8 bitów)`, ok: [String((p[0] * 8) / p[1])] }; },
            h: ["Zamień megabajty na megabity: pomnóż przez 8.", "Potem podziel przez szybkość łącza."],
            why: "Czas = rozmiar w megabitach ÷ szybkość w Mb/s. Rozmiar w megabitach to megabajty razy 8." },
          { typ: "wybor", fab: "{pomocnik} śledzi pakiety {wrog}: najpierw przez przełącznik w biurze, potem przez router.",
            q: "Na podstawie czego te urządzenia kierują dane?", o: ["Przełącznik – adresów MAC, router – adresów IP", "Przełącznik – adresów IP, router – adresów MAC", "Oba – nazw domen", "Oba – numerów portów"], a: 0,
            h: ["Przełącznik działa wewnątrz sieci lokalnej.", "Router łączy różne sieci.", "W sieci lokalnej liczy się adres karty sieciowej."],
            why: "Przełącznik kieruje dane w sieci lokalnej według adresów MAC, a router przekazuje je między sieciami według adresów IP." },
          { typ: "wpisz", real: "mac", konsola: true, wzor: "^[0-9A-Fa-f]{2}([-:]?[0-9A-Fa-f]{2}){5}$", fab: "Porównamy odcisk intruza z Twoim. Potrzebny prawdziwy adres MAC Twojego komputera.",
            q: "W Wierszu polecenia wpisz getmac albo ipconfig /all. Podaj adres fizyczny (MAC) karty, przez którą Twój komputer łączy się z siecią.", ph: "np. 3C-52-82-1A-B4-9F",
            h: ["W ipconfig /all szukaj „Adres fizyczny” przy karcie, która ma adres IP.", "Adres MAC to 6 par znaków oddzielonych myślnikami.", "Przepisz go dokładnie – wielkość liter nie ma znaczenia."],
            why: "Adres MAC (fizyczny) to 6 par cyfr szesnastkowych, np. 3C-52-82-1A-B4-9F. Każda karta sieciowa ma inny." },
          { typ: "wpisz", fab: "{pomocnik} liczy, ile informacji mieści adres MAC.",
            q: "Z ilu bitów składa się adres MAC?", ok: ["48"], ph: "liczba",
            h: ["Adres ma 6 par znaków.", "Każda para to 1 bajt.", "1 bajt = 8 bitów, więc 6 × 8."],
            why: "6 bajtów × 8 bitów = 48 bitów." },
          { typ: "wybor", fab: "Laptop {wrog} miał kartę sieciową. Bez niej nie połączyłby się z niczym.",
            q: "Do czego służy karta sieciowa?", o: ["Zamienia dane na sygnały (elektryczne, świetlne, radiowe) i odwrotnie", "Przetwarza dane na obraz i wysyła go kablem na ekran monitora", "Przechowuje pliki pobrane z sieci, także po wyłączeniu", "Zamienia nazwy stron internetowych na ich adresy IP"], a: 0,
            h: ["Łączy komputer z siecią.", "Dane muszą zamienić się w sygnał, żeby popłynąć kablem albo falą.", "Działa w obie strony."],
            why: "Karta sieciowa zamienia pakiety danych na sygnały elektryczne, impulsy świetlne lub fale radiowe – i odwrotnie." },
          { typ: "kolej", fab: "Odtwórz drogę, którą dane z laptopa intruza poszły do Internetu.",
            q: "Ułóż drogę danych z laptopa w sieci wi-fi do Internetu.",
            el: ["Karta sieciowa laptopa", "Punkt dostępowy wi-fi", "Router", "Sieć dostawcy Internetu (ISP)"],
            h: ["Zaczynamy w laptopie.", "Laptop bez kabla łączy się najpierw z urządzeniem od wi-fi.", "Router łączy sieć lokalną z siecią dostawcy."],
            why: "Karta sieciowa → punkt dostępowy → router → sieć dostawcy." },
          { typ: "luka", fab: "{pomocnik} uzupełnia kartę zasobu urządzenia.",
            q: "Uzupełnij opis adresu MAC.",
            tx: "Adres MAC ma {0} bitów, czyli {1} par cyfr szesnastkowych. Przydziela go {2}.", luki: [["48", "32", "64"], ["6", "4", "8"], ["producent karty sieciowej", "serwer DHCP", "dostawca Internetu"]], a: [0, 0, 0],
            h: ["MAC to 6 bajtów.", "Jeden bajt to dwie cyfry szesnastkowe (para).", "Adres zapisany jest w sprzęcie, więc nadaje go producent."],
            why: "Adres MAC ma 48 bitów (6 bajtów = 6 par cyfr szesnastkowych) i jest nadawany przez producenta karty sieciowej." },
          { typ: "kat", fab: "{szef} porządkuje cechy adresów, żeby się nie pomylić.",
            q: "Przypisz cechę do adresu MAC albo IP.",
            wz: [
              { el: ["Zapisany w karcie sieciowej fabrycznie", "Zmienia się po przejściu do innej sieci", "Zapis 6 par cyfr szesnastkowych", "Zapis 4 liczb 0–255 z kropkami"], kat: ["Adres MAC", "Adres IP"], a: [0, 1, 0, 1] },
              { el: ["Identyfikuje kartę sieciową", "Przydziela go serwer DHCP", "Przykład: 00-1A-2B-3C-4D-5E", "Przykład: 192.168.0.15"], kat: ["Adres MAC", "Adres IP"], a: [0, 1, 0, 1] }
            ],
            el: ["a"], kat: ["a"], a: [0],
            h: ["MAC – „fizyczny”, z fabryki.", "IP – „logiczny”, zależy od sieci.", "Hex z myślnikami = MAC, liczby z kropkami = IP."],
            why: "MAC jest stały i zapisany w karcie (szesnastkowo), a adres IP zależy od sieci i bywa przydzielany przez DHCP (cztery liczby 0–255)." },
          { typ: "wiele", fab: "{wrog} zostawił w logach kilka adresów. Które mogą być adresami MAC?",
            q: "Zaznacz WSZYSTKIE poprawne adresy MAC.",
            wz: [
              { o: ["00-1A-2B-3C-4D-5E", "A4:5E:60:C3:11:0F", "192.168.1.15", "00-1A-2B-3C-4D", "GG-12-34-56-78-90"], a: [0, 1] },
              { o: ["3C-52-82-0A-FF-10", "10:7B:44:9D:20:C8", "255.255.255.0", "12-34-56-78-9A", "ZZ:11:22:33:44:55"], a: [0, 1] }
            ],
            o: ["a", "b"], a: [0],
            h: ["Poprawny MAC ma 6 par cyfr 0–9 i liter A–F.", "Liczby z kropkami to adresy IP.", "Sprawdź liczbę par i czy nie ma liter spoza A–F."],
            why: "Adres MAC składa się z 6 par cyfr szesnastkowych (0–9, A–F) oddzielonych - lub :." },
          { typ: "wybor", fab: "Przełącznik w biurze odebrał ramkę dla urządzenia, którego jeszcze nie zna.",
            q: "x",
            wz: [
              { q: "Co zrobi przełącznik, gdy w tablicy nie ma adresu MAC odbiorcy?", o: ["Wyśle ramkę do wszystkich portów oprócz tego, z którego przyszła, i zapamięta nadawcę", "Odrzuci ramkę i odeśle nadawcy komunikat, że odbiorcy nie ma w sieci", "Zmieni adres IP odbiorcy na adres komputera podłączonego do pierwszego portu", "Wstrzyma pracę sieci do czasu, aż administrator dopisze adres do tablicy"], a: 0 },
              { q: "Skąd przełącznik wie, do którego portu wysłać ramkę?", o: ["Z tablicy adresów MAC, którą uzupełnia na podstawie odbieranych ramek", "Z listy nazw komputerów, którą użytkownicy wpisują podczas logowania", "Z koloru i kategorii kabla podłączonego do danego portu przełącznika", "Z numeru portu, który każdy komputer sam wybiera przy starcie systemu"], a: 0 }
            ],
            o: ["a", "b"], a: 0,
            h: ["Przełącznik pracuje na adresach MAC.", "Uczy się, kto jest na którym porcie.", "Gdy nie zna – rozsyła ramkę szeroko."],
            why: "Przełącznik buduje tablicę adresów MAC (adres → port) z odbieranych ramek; nieznanego odbiorcę szuka, rozsyłając ramkę do pozostałych portów." }
        ],
        elita: [
          { typ: "klik", fab: "{szef} sprawdza, co jest najsłabszym punktem sieci biura.", q: "Kliknij urządzenie, którego awaria odcięłaby od sieci lokalnej wszystkie komputery naraz.",
            svg: (window.OBS || (() => ""))("s-biuro"), a: 3,
            h: ["Wszystkie komputery mają kable do jednego urządzenia.", "Awaria routera zostawi sieć lokalną w całości (bez Internetu)."],
            why: "Przełącznik łączy wszystkie urządzenia w sieci lokalnej. Gdy padnie, żaden komputer nie dogada się z innymi." },
          { typ: "wybor", fab: "{pomocnik} szuka na szkicach sieci takiej, jaką ma nasza szkoła.", q: "Który rysunek przedstawia gwiazdę rozszerzoną (jak sieć szkolna)?",
            ob: [(window.OBS || (() => ""))("t-gwiazda-rozszerzona"), (window.OBS || (() => ""))("t-gwiazda"), (window.OBS || (() => ""))("t-magistrala"), (window.OBS || (() => ""))("t-pierscien")], o: ["Gwiazda rozszerzona", "Gwiazda", "Magistrala", "Pierścień"], a: 0,
            h: ["Szukaj punktu centralnego, do którego podłączone są kolejne punkty.", "Każdy z nich ma własne gałęzie."],
            why: "Gwiazda rozszerzona to centralny przełącznik i kolejne przełączniki, do których podłączone są urządzenia." },
          { typ: "wpisz", ph: "liczba kabli", fab: "{wrog} proponuje superodporną sieć, w której każdy komputer łączy się z każdym.",
            gen: (r) => { const n = r.int(4, 8); return { q: `Ile kabli potrzeba, żeby połączyć ${n} komputerów w pełną siatkę (każdy z każdym)?`, ok: [String((n * (n - 1)) / 2)] }; },
            h: ["Każdy komputer łączy się z n − 1 pozostałymi.", "Każdy kabel liczysz raz, więc wynik podziel przez 2."],
            why: "Pełna siatka: n·(n−1)÷2 kabli. Dlatego jest odporna, ale bardzo droga." },
          { typ: "wpisz", ph: "liczba (sekundy)", fab: "{pomocnik} kopiuje obraz dysku z komputera {wrog} szybkim łączem.",
            gen: (r) => { const gb = r.int(1, 6); return { q: `Łącze ma 1 Gb/s (1000 Mb/s). Ile sekund trwa przesłanie pliku ${gb} GB? (1 GB = 1000 MB, 1 bajt = 8 bitów)`, ok: [String(gb * 8)] }; },
            h: ["Zamień gigabajty na megabajty, potem na megabity.", "Podziel przez szybkość łącza w Mb/s."],
            why: "1 GB = 1000 MB = 8000 Mb. Przy 1000 Mb/s każdy gigabajt to 8 sekund." },
          { typ: "wpisz", przel: true, fab: "Ostatnia para adresu MAC intruza to FF. {pomocnik} potrzebuje tej liczby w systemie dziesiętnym.",
            q: "Ile to FF (szesnastkowo) w systemie dziesiętnym?", ok: ["255"], ph: "liczba",
            h: ["Użyj przycisku 🧮 Przelicznik – kreator jest bez kary.", "F = 15. Pierwsza cyfra ma wagę 16, druga 1.", "15 × 16 + 15."],
            why: "FF₁₆ = 15 × 16 + 15 = 255." },
          { typ: "blad", fab: "{wrog} podrzucił do logów fałszywy adres MAC. Jeden z nich nie może istnieć.",
            q: "Kliknij niepoprawny adres MAC.",
            el: ["3C-52-82-1A-B4-9F", "00-1A-2B-3C-4D-5G", "A4-5E-60-E1-0B-77", "F0-DE-F1-12-34-56"], a: 1,
            h: ["Adres MAC zapisuje się cyframi szesnastkowymi.", "Cyfry szesnastkowe to 0–9 i A–F.", "Szukaj litery spoza A–F."],
            why: "G nie jest cyfrą szesnastkową (0–9, A–F), więc 00-1A-2B-3C-4D-5G nie jest poprawnym adresem MAC." },
          { typ: "wybor", fab: "{wrog} sklonował adres MAC naszej drukarki. W sieci są teraz dwa urządzenia z tym samym adresem.",
            q: "Dlaczego to problem?", o: ["Przełącznik nie wie, do którego urządzenia wysłać dane", "Drukarka zacznie drukować każdy dokument dwa razy", "Router sam zamieni adres IP drukarki na adres MAC", "To nie problem, bo przełącznik i tak ich nie czyta"], a: 0,
            h: ["Przełącznik kieruje dane według adresów MAC.", "Adres ma być niepowtarzalny.", "Dwa takie same adresy = zamieszanie."],
            why: "Przełącznik zapamiętuje, pod którym portem jest dany MAC. Dwa urządzenia z tym samym adresem mylą go i dane trafiają nie tam, gdzie trzeba." },
          { typ: "wiele", fab: "{pomocnik} spisuje urządzenia, które mogą mieć adres MAC w naszej sieci.",
            q: "Zaznacz WSZYSTKIE urządzenia, które mają kartę sieciową (a więc adres MAC).",
            o: ["Komputer", "Smartfon", "Drukarka sieciowa", "Router", "Monitor podłączony kablem HDMI", "Klawiatura USB"], a: [0, 1, 2, 3],
            h: ["Adres MAC ma każde urządzenie, które samo łączy się z siecią.", "Monitor i klawiatura łączą się tylko z komputerem.", "Cztery odpowiedzi są poprawne."],
            why: "Kartę sieciową (i adres MAC) mają urządzenia, które same łączą się z siecią: komputer, smartfon, drukarka sieciowa, router." },
          { typ: "wpisz", konsola: true, fab: "Chcemy zobaczyć adresy MAC urządzeń, z którymi Twój komputer ostatnio rozmawiał w sieci lokalnej.",
            q: "Które polecenie Windows to pokaże? Sprawdź je w Wierszu polecenia.", ok: ["arp -a", "arp"], ph: "polecenie",
            h: ["To polecenie ma trzy litery i jeden przełącznik.", "ARP łączy adresy IP z adresami MAC.", "a r p  - a"],
            why: "arp -a wyświetla tablicę ARP: adresy IP i odpowiadające im adresy MAC urządzeń z sieci lokalnej." },
          { typ: "kolej", fab: "{szef} każe uporządkować mapę sieci, w których działał {wrog}.",
            q: "Ułóż rodzaje sieci od najmniejszego do największego zasięgu.",
            el: ["PAN", "LAN", "MAN", "WAN"],
            h: ["P = osobista.", "L = lokalna, M = miejska.", "W = rozległa."],
            why: "PAN (osobista) < LAN (lokalna) < MAN (miejska) < WAN (rozległa)." },
          { typ: "wpisz", przel: true, ph: "liczba",
            gen: (r) => { const v = r.int(16, 255); return { q: `Ostatnia para adresu MAC z logów to ${v.toString(16).toUpperCase()}. Ile to jest w systemie dziesiętnym?`, ok: [String(v)] }; },
            fab: "{pomocnik} porównuje końcówki adresów MAC z logów. Każdy dostał inną końcówkę.",
            h: ["Pierwsza cyfra szesnastkowa liczy szesnastki, druga – jedności.", "Litery A–F to liczby 10–15.", "Wynik = pierwsza cyfra × 16 + druga cyfra."],
            why: "Dwucyfrowa liczba szesnastkowa = (pierwsza cyfra × 16) + druga cyfra." },
          { typ: "wpisz", przel: true, ph: "dwie cyfry szesnastkowe",
            gen: (r) => { const v = r.int(32, 255), h = v.toString(16).toUpperCase(); return { q: `Urządzenie ma ostatni bajt adresu MAC równy ${v} (dziesiętnie). Zapisz go szesnastkowo (dwie cyfry).`, ok: [h, h.toLowerCase()] }; },
            fab: "{szef} prosi o zapis końcówki adresu w formie, w jakiej widać ją w logach.",
            h: ["Podziel liczbę przez 16 – wynik to pierwsza cyfra.", "Reszta z dzielenia to druga cyfra.", "10–15 zapisujemy jako A–F."],
            why: "Szesnastkowo: pierwsza cyfra = liczba ÷ 16 (część całkowita), druga = reszta; 10–15 to A–F." },
          { typ: "wiele", fab: "{wrog} zapisuje adresy MAC na różne sposoby, żeby zmylić {pomocnik}.",
            gen: (r) => {
              const b = Array.from({ length: 6 }, () => r.int(16, 255).toString(16).toUpperCase().padStart(2, "0")), zm = b.slice(); zm[r.int(0, 5)] = "ZZ";
              const dl = b.slice(0, 5).join("-");
              return { q: `Zaznacz WSZYSTKIE zapisy tego samego adresu MAC co ${b.join("-")}.`,
                o: [b.join(":"), b.join("").toLowerCase(), b.join("-").toLowerCase(), zm.join("-"), dl, b.slice().reverse().join("-")], a: [0, 1, 2] }; },
            q: "x", o: ["a", "b"], a: [0],
            h: ["Adres MAC to 6 bajtów – 12 cyfr szesnastkowych, bez względu na separator.", "Wielkość liter i znak oddzielający (- albo :) nie zmieniają adresu.", "Zapis z literami spoza A–F, z 5 parami albo odwróconą kolejnością to inny (lub błędny) adres."],
            why: "Ten sam adres można zapisać z myślnikami, dwukropkami albo bez separatorów, dużymi lub małymi literami. Zmiana kolejności par, brak pary lub znaki spoza 0–F tworzą inny albo niepoprawny adres." },
          { typ: "kat", fab: "{szef} układa mapę zasięgów: do jakiej sieci należą opisane połączenia?",
            q: "Przypisz każde połączenie do rodzaju sieci.",
            wz: [
              { el: ["Słuchawki Bluetooth z telefonem", "Komputery w jednej pracowni", "Sieć wodociągów w mieście", "Połączenie między krajami"], kat: ["PAN (osobista)", "LAN (lokalna)", "MAN/WAN (rozległa)"], a: [0, 1, 2, 2] },
              { el: ["Smartwatch z telefonem", "Wi-Fi w mieszkaniu", "Internet łączący kontynenty", "Sieć uczelni w kampusie"], kat: ["PAN (osobista)", "LAN (lokalna)", "MAN/WAN (rozległa)"], a: [0, 1, 2, 1] }
            ],
            el: ["a"], kat: ["a"], a: [0],
            h: ["PAN = kilka metrów wokół człowieka.", "LAN = jeden budynek lub teren.", "MAN/WAN = miasto, kraj, świat."],
            why: "PAN – kilka metrów (Bluetooth), LAN – budynek, MAN – miasto, WAN – kraje i kontynenty." },
          { typ: "luka", fab: "{pomocnik} dyktuje raport, a w nim brakuje słów.",
            q: "Uzupełnij raport wyborem właściwych słów.",
            wz: [
              { tx: "Gdy komputer chce wysłać dane poza sieć lokalną, kieruje je do {0}, a do rozpoznania urządzeń w tej samej sieci używa adresów {1}.", luki: [["bramy domyślnej (routera)", "drukarki", "przełącznika"], ["MAC", "DNS", "WWW"]], a: [0, 0] },
              { tx: "Każde urządzenie sieciowe ma unikatowy adres {0}, który jest zapisany w {1}.", luki: [["fizyczny MAC", "IP z DHCP", "e-mail"], ["karcie sieciowej", "Menedżerze zadań", "pliku hosts"]], a: [0, 0] }
            ],
            tx: "{0}", luki: [["a"]], a: [0],
            h: ["Poza sieć lokalną wychodzi się przez bramę.", "Adres fizyczny to MAC.", "MAC nadaje producent karty."],
            why: "Dane na zewnątrz sieci idą do bramy domyślnej, a w sieci lokalnej urządzenia rozpoznajemy po adresach MAC zapisanych w kartach sieciowych." }
        ]
      },
      zagadka: { typ: "wpisz", real: "mac_ost_dec", konsola: true, przel: true, wzor: "^\\d{1,3}$", fab: "Zagadka dodatkowa: czy {wrog} nie podszył się pod Twój komputer? Sprawdź jego odcisk.",
                 q: "Odczytaj w Wierszu polecenia adres MAC swojego komputera (getmac). Ostatnią parę znaków zamień na system dziesiętny.", ph: "liczba",
                 h: ["getmac albo ipconfig /all, a potem 🧮 Przelicznik (kreator bez kary)."], why: "Ostatnia para MAC to liczba szesnastkowa – np. 9F₁₆ = 9 × 16 + 15 = 159." }
    },

    {
      id: "m3", typ: "misja", losuj: 6, teczka: "siec-internet", lekcja: "Lekcja 4b · Sieci komputerowe – Internet i usługi",
      tytul: { det: "Pościg przez Internet", szp: "Pościg za sygnałem", fan: "Droga do Wieży Adresów" },
      lekcje: [["k10", "2.4 Internet, czyli sieć sieci"], ["k11", "2.4b Komunikacja w sieci (infografika)"], ["k12", "2.4c Adres opisowy, DNS i konfiguracja"], ["k13", "2.5 Usługi internetowe"], ["k14", "2.6 Diagnostyka dostępu do sieci"], ["k15", "Zadania z rozdziału 2 (sieci)"]],
      animacje: ["dns", "dhcp", "ping", "tracert"],
      karta: "c4",
      wstep: {
        det: [
          ["n", "Poprzednio: nadajnik Cienia znaleziony w piwnicy. W jego pamięci została trasa do Internetu."],
          ["p", "Trasa prowadzi przez wiele routerów. Pójdziemy za nią: adresy IP, DNS, porty, ping i tracert."],
          ["s", "Wszystko sprawdzisz na prawdziwym komputerze. Do końca lekcji chcę mieć adres kryjówki."]
        ],
        szp: [
          ["n", "Poprzednio: podrzucony punkt dostępowy namierzony. W pamięci została trasa."],
          ["p", "Idziemy za sygnałem przez Internet: IP, DNS, porty, tracert."],
          ["s", "Do końca dnia chcę mieć adres serwera Fantoma."]
        ],
        fan: [
          ["n", "Wcześniej w Kronice: obcy kryształ znaleziony. Odbija się w nim droga poza Akademię."],
          ["p", "Podążymy Pajęczymi Ścieżkami: adresy IP, DNS, bramy i tracert."],
          ["s", "Na końcu drogi czeka Wieża Adresów. Ruszaj."]
        ]
      },
      koniec: {
        det: [
          ["p", "Tracert doprowadził nas do serwera w Internecie. Port 443 otwarty – Cień tam jest!"],
          ["s", "Świetna robota. Zanim wejdziemy, jeszcze raz sprawdzimy całą wiedzę. Potem – konfrontacja."]
        ],
        szp: [
          ["p", "Trasa kończy się na serwerze w Internecie. Port 443 aktywny."],
          ["s", "Mamy współrzędne. Przed akcją: test. Potem starcie."]
        ],
        fan: [
          ["p", "Droga kończy się u bram Wieży Adresów. Brama 443 stoi otworem!"],
          ["s", "Przed pojedynkiem czeka Cię jeszcze Próba Rady Magów."]
        ]
      },
      zadania: {
        rekrut: [
          { typ: "sym", fab: "{szef}: „Komputer w sekretariacie nagle stracił Internet. Zbadaj, co się stało.”", gen: (r) => (window.SYMSIECI ? window.SYMSIECI.gen(r, ["kabel", "dhcp"]) : {}) },
          { typ: "wybor", fab: "Urządzenia {wrog} rozmawiają ze sobą w sieci. Żeby się porozumieć, muszą trzymać się tych samych reguł.",
            q: "Czym jest protokół komunikacyjny?", o: ["Zbiorem zasad, według których urządzenia wymieniają dane", "Specjalnym kablem, którym łączy się dwa komputery w sieci", "Programem, który chroni przesyłane dane przed wirusami", "Unikatowym adresem nadanym karcie sieciowej przez producenta"], a: 0,
            h: ["To nie jest sprzęt.", "Chodzi o wspólny „język” urządzeń.", "Przykłady: Ethernet, TCP/IP, HTTP."],
            why: "Protokół to zbiór zasad komunikacji, np. Ethernet w sieci lokalnej czy TCP/IP w Internecie." },
          { typ: "wybor", fab: "{pomocnik} wyświetla adres serwera, na którym ukrył się {wrog}.",
            q: "Jak wygląda adres IPv4?", o: ["Cztery liczby 0–255 oddzielone kropkami", "Sześć par znaków szesnastkowych z dwukropkami", "Nazwa komputera z końcówką domeny, np. .pl", "Osiem cyfr 0–1 zapisanych jedna po drugiej"], a: 0,
            h: ["Sześć par szesnastkowych to adres MAC.", "Przykład: 178.33.170.138.", "Liczby oddzielone kropkami."],
            why: "Adres IPv4 to cztery liczby 0–255, np. 178.33.170.138." },
          { typ: "wpisz", real: "ip", konsola: true, wzor: "^\\d{1,3}(\\.\\d{1,3}){3}$", fab: "Zanim ruszymy w Internet, sprawdź swój adres w sieci.",
            q: "W Wierszu polecenia wpisz ipconfig. Podaj adres IPv4 swojego komputera.", ph: "np. 192.168.1.20",
            h: ["Szukaj wiersza „Adres IPv4”.", "To cztery liczby oddzielone kropkami.", "Nie pomyl z maską (255.255…) ani z bramą."],
            why: "ipconfig pokazuje adres IPv4, maskę podsieci i bramę domyślną komputera." },
          { typ: "wybor", fab: "{wrog} ukrywa się pod nazwą strony, ale komputer potrzebuje liczb.",
            q: "Do czego służy system DNS?", o: ["Do zamiany adresów opisowych na adresy IP", "Do szyfrowania haseł przesyłanych przez sieć", "Do przydzielania komputerom adresów MAC", "Do wysyłania plików na drukarkę sieciową"], a: 0,
            h: ["To „książka telefoniczna” Internetu.", "Zamienia nazwę na numer.", "Adres opisowy → adres IP."],
            why: "DNS zamienia adresy opisowe (np. agencja.pl) na adresy IP." },
          { typ: "wybor", fab: "Laptop {wrog} po podłączeniu do naszej sieci sam dostał adres IP. Nikt go nie wpisywał.",
            q: "Która usługa automatycznie przydziela urządzeniom adres IP i resztę konfiguracji sieci?", o: ["DHCP", "DNS", "HTTP", "SMTP"], a: 0,
            h: ["DNS zamienia nazwy na adresy, a nie rozdaje ich.", "Usługę tę zwykle pełni router.", "D…"],
            why: "Serwer DHCP (najczęściej w routerze) przydziela adres IP, maskę, bramę i adres serwera DNS." },
          { typ: "para", fab: "{pomocnik} sprawdza, z jakich usług korzystał {wrog}.",
            q: "Połącz usługę internetową z tym, do czego służy.",
            l: ["WWW", "Poczta elektroniczna", "FTP", "Komunikator"],
            r: ["Przeglądanie stron internetowych", "Wysyłanie i odbieranie listów elektronicznych", "Przesyłanie plików na serwer", "Rozmowy na żywo (czat)"],
            h: ["FTP = File Transfer Protocol.", "WWW = strony.", "Czat to rozmowa na żywo."],
            why: "WWW – strony, poczta – listy elektroniczne, FTP – przesyłanie plików, komunikator – rozmowy na żywo." },
          { typ: "wybor", fab: "{pomocnik} wysyła ping do naszego routera i dostaje odpowiedź.",
            q: "Co potwierdza udane polecenie ping do routera?", o: ["Że komunikacja z bramą działa prawidłowo", "Że router jest zepsuty i trzeba go wymienić", "Że łącze z Internetem jest teraz przeciążone", "Że serwer DNS poprawnie tłumaczy nazwy stron"], a: 0,
            h: ["Router odesłał pakiety.", "Odpowiedź = połączenie działa.", "Router to brama do Internetu."],
            why: "Skoro router odpowiedział, komunikacja z bramą działa." },
          { typ: "wybor", fab: "{pomocnik} podsłuchuje, jakich protokołów używał {wrog}.",
            q: "x",
            wz: [
              { q: "Którego protokołu używa się do bezpiecznego (szyfrowanego) otwierania stron WWW?", o: ["HTTPS", "HTTP", "FTP", "DHCP"], a: 0 },
              { q: "Który protokół służy do wysyłania poczty elektronicznej?", o: ["SMTP", "DNS", "HTTPS", "DHCP"], a: 0 },
              { q: "Co oznacza kłódka obok adresu strony w przeglądarce?", o: ["Połączenie ze stroną jest szyfrowane (HTTPS)", "Strona na pewno jest prawdziwa i bezpieczna", "Strona jest zablokowana przez szkołę", "Strona wymaga hasła do komputera"], a: 0 },
              { q: "Który protokół służy do przesyłania plików na serwer?", o: ["FTP", "SMTP", "DNS", "HTTP"], a: 0 }
            ],
            o: ["a", "b"], a: 0,
            h: ["HTTPS to HTTP z szyfrowaniem.", "SMTP – „wysyłanie” listów.", "FTP = File Transfer Protocol."],
            why: "HTTPS – szyfrowane strony, SMTP – wysyłanie poczty, FTP – przesyłanie plików. Kłódka oznacza tylko szyfrowanie połączenia, a nie uczciwość właściciela strony." },
          { typ: "wpisz", ph: "skrót lub liczba", fab: "{szef} egzaminuje Cię z podstaw sieci.",
            wz: [
              { q: "Wpisz skrót (3 litery) systemu zamieniającego adresy opisowe na adresy IP.", ok: ["dns"], why: "DNS = Domain Name System." },
              { q: "Wpisz skrót (4 litery) usługi, która automatycznie przydziela adresy IP.", ok: ["dhcp"], why: "DHCP = Dynamic Host Configuration Protocol." },
              { q: "Wpisz numer portu, którego używa bezpieczny protokół HTTPS.", ok: ["443"], why: "HTTPS domyślnie używa portu 443." },
              { q: "Wpisz numer portu, którego używa zwykły protokół HTTP.", ok: ["80"], why: "HTTP domyślnie używa portu 80." }
            ],
            q: "x", why: "x",
            h: ["Skrót tworzą pierwsze litery angielskiej nazwy.", "HTTP – 80, HTTPS – 443, DNS – 53.", "Pisz małymi lub wielkimi – bez znaczenia."] },
          { typ: "blad", fab: "{wrog} wpisał w logach nieprawidłowy adres IP. Znajdź go.",
            q: "Kliknij adres, który NIE może być adresem IPv4.", el: ["a", "b"], a: 0,
            gen: (r) => {
              const ad = () => `${r.int(1, 223)}.${r.int(0, 255)}.${r.int(0, 255)}.${r.int(1, 254)}`;
              const el = [ad(), ad(), ad(), ad()], k = r.int(0, 3), p = el[k].split(".");
              p[r.int(1, 3)] = String(r.int(256, 999)); el[k] = p.join(".");
              return { el, a: k };
            },
            h: ["Każda z czterech liczb musi mieścić się w zakresie 0–255.", "Sprawdź liczby po kolei.", "Szukaj liczby większej niż 255."],
            why: "Adres IPv4 składa się z czterech liczb 0–255. Liczba większa niż 255 nie mieści się w jednym bajcie." },
          { typ: "kat", fab: "{pomocnik} sortuje adresy z historii przeglądarki.",
            q: "Przypisz każdy adres do rodzaju.",
            wz: [
              { el: ["wp.pl", "8.8.8.8", "onet.pl", "142.250.74.14"], kat: ["Adres opisowy (domena)", "Adres IP"], a: [0, 1, 0, 1] },
              { el: ["192.168.1.1", "gov.pl", "wikipedia.org", "10.0.0.5"], kat: ["Adres opisowy (domena)", "Adres IP"], a: [1, 0, 0, 1] }
            ],
            el: ["a"], kat: ["a"], a: [0],
            h: ["Adres IP to cztery liczby z kropkami.", "Domena to nazwa z literami, np. wp.pl.", "DNS zamienia pierwsze na drugie."],
            why: "Adres opisowy (domena) łatwo zapamiętać, a komputer i tak zamienia go przez DNS na adres IP." },
          { typ: "luka", fab: "{pomocnik} dyktuje, jak działa DNS.",
            q: "Uzupełnij zdanie.",
            wz: [
              { tx: "Gdy wpisujesz w przeglądarce nazwę strony, komputer pyta serwer {0}, który odpowiada adresem {1}.", luki: [["DNS", "DHCP", "SMTP"], ["IP", "MAC", "e-mail"]], a: [0, 0] },
              { tx: "Serwer {0} zamienia nazwę domeny na liczbowy adres {1}, dzięki czemu komputer wie, z kim się połączyć.", luki: [["DNS", "FTP", "SMTP"], ["IP", "MAC", "poczty"]], a: [0, 0] }
            ],
            tx: "{0}", luki: [["a"]], a: [0],
            h: ["Kto zamienia nazwy na numery?", "Komputery łączą się po adresach IP.", "DNS to „książka telefoniczna” Internetu."],
            why: "DNS to „książka telefoniczna” Internetu – zamienia nazwę domeny na adres IP." },
          { typ: "para", fab: "{szef} układa ściągę ze skrótów, które padły na odprawie.",
            q: "Połącz skrót z jego znaczeniem.",
            wz: [
              { l: ["DNS", "DHCP", "HTTP", "FTP"], r: ["Zamiana nazw na adresy IP", "Automatyczne przydzielanie adresów IP", "Przesyłanie stron WWW", "Przesyłanie plików"] },
              { l: ["SMTP", "IP", "WWW", "DNS"], r: ["Wysyłanie poczty", "Adres urządzenia w sieci", "Strony internetowe", "Książka telefoniczna Internetu"] }
            ],
            l: ["a"], r: ["a"],
            h: ["Zacznij od tych, które znasz.", "Reszta – metodą eliminacji.", "DNS i DHCP łatwo pomylić: pierwszy tłumaczy nazwy, drugi rozdaje adresy."],
            why: "DNS tłumaczy nazwy na adresy, DHCP rozdaje adresy, HTTP przenosi strony, FTP – pliki, SMTP – pocztę." }
        ],
        agent: [
          { typ: "sym", fab: "{pomocnik} prosi o pomoc: komputer w archiwum nie otwiera żadnej strony.", gen: (r) => (window.SYMSIECI ? window.SYMSIECI.gen(r, ["brama", "dns", "lacze"]) : {}) },
          { typ: "wiele", fab: "{wrog} połączył laptop z Internetem przez hotspot w swoim smartfonie.",
            q: "Zaznacz WSZYSTKIE role, które pełni smartfon udostępniający połączenie internetowe.",
            o: ["Punkt dostępowy wi-fi", "Router", "Serwer DHCP", "Serwer DNS", "Drukarka sieciowa", "Serwer poczty"], a: [0, 1, 2, 3],
            h: ["Laptop łączy się z telefonem przez wi-fi i dostaje adres IP automatycznie.", "Telefon łączy dwie sieci: wi-fi i sieć komórkową.", "Cztery odpowiedzi są poprawne."],
            why: "Smartfon z hotspotem to punkt dostępowy i router, a dla podłączonych urządzeń także serwer DHCP i DNS." },
          { typ: "wpisz", ph: "liczba",
            gen: (r) => { const p = [24, 25, 26, 27, 28][r.int(0, 4)], m = ["255.255.255.0", "255.255.255.128", "255.255.255.192", "255.255.255.224", "255.255.255.240"][p - 24]; return { q: `Sieć ma maskę ${m} (/${p}). Ile urządzeń (hostów) można w niej podłączyć? (Odejmij adres sieci i rozgłoszeniowy.)`, ok: [String(Math.pow(2, 32 - p) - 2)] }; },
            fab: "{szef} planuje liczbę komputerów w sieci. Każdy z Was dostał inną maskę.",
            h: ["Liczba bitów hosta = 32 − długość maski (np. /24 → 8 bitów).", "Wszystkich adresów jest 2 do potęgi liczby bitów hosta.", "Odejmij 2: adres sieci i adres rozgłoszeniowy."],
            why: "Liczba hostów = 2^(32 − prefiks) − 2, bo pierwszy adres to adres sieci, a ostatni – rozgłoszeniowy." },
          { typ: "kolej", fab: "{pomocnik}: „Komputer ma kabel, ale nie ma adresu IP.” Ułóż kroki diagnozy.",
            q: "Ułóż rozsądną kolejność diagnozowania.",
            wz: [
              { el: ["Sprawdź, czy kabel jest wpięty i świecą diody przy gnieździe", "Uruchom ipconfig i sprawdź, czy jest adres IP", "Wykonaj ipconfig /renew, żeby poprosić DHCP o nowy adres", "Zgłoś problem opiekunowi sieci, jeśli adres nadal nie pojawia się"] },
              { el: ["Sprawdź, czy Wi-Fi jest włączone i połączone z właściwą siecią", "Uruchom ipconfig i sprawdź adres IP oraz bramę", "Rozłącz i połącz ponownie z siecią", "Zgłoś awarię, jeśli adres nadal zaczyna się od 169.254"] }
            ],
            el: ["a", "b"],
            h: ["Najpierw sprawdź to, co proste i fizyczne.", "Potem sprawdź adres i spróbuj go odnowić.", "Zgłoszenie jest ostatnim krokiem."],
            why: "Od najprostszych kroków (połączenie), przez sprawdzenie adresu i jego odnowienie, aż do zgłoszenia awarii." },
          { typ: "wiele", fab: "W naszej sieci padł serwer DHCP. Komputer trzeba skonfigurować ręcznie, żeby iść dalej tropem {wrog}.",
            q: "Zaznacz WSZYSTKIE parametry, które trzeba wpisać, aby komputer miał dostęp do Internetu.",
            o: ["Adres IP", "Maska podsieci", "Brama domyślna", "Adres serwera DNS", "Adres MAC", "Rozdzielczość ekranu"], a: [0, 1, 2, 3],
            h: ["Adres MAC nadaje producent karty – nie wpisujemy go.", "Bez bramy komputer nie wyjdzie poza sieć lokalną.", "Cztery odpowiedzi są poprawne."],
            why: "Do pracy w Internecie potrzebne są: adres IP, maska podsieci, brama domyślna i adres serwera DNS." },
          { typ: "wpisz", real: "brama", konsola: true, wzor: "^\\d{1,3}(\\.\\d{1,3}){3}$", fab: "Każdy pakiet z naszej sieci wychodzi do Internetu przez jedną bramę.",
            q: "W Wierszu polecenia wpisz ipconfig. Podaj adres bramy domyślnej Twojego komputera.", ph: "adres IP",
            h: ["Szukaj wiersza „Brama domyślna”.", "To zwykle adres routera, np. kończący się na .1.", "Cztery liczby oddzielone kropkami."],
            why: "Brama domyślna to adres routera, przez który komputer wysyła dane poza sieć lokalną." },
          { typ: "wpisz", real: { nslookup: "{cel}" }, cele: ["onet.pl", "wp.pl", "interia.pl", "allegro.pl", "gov.pl", "nask.pl", "wikipedia.org", "pw.edu.pl"], konsola: true,
            wzor: "^\\d{1,3}(\\.\\d{1,3}){3}$", fab: "{wrog} korzysta z różnych serwerów. Sprawdź jeden z nich.",
            q: "W Wierszu polecenia wpisz: nslookup {cel}. Podaj jeden z adresów IP tej domeny.", ph: "adres IP",
            h: ["Pierwszy adres w wyniku to serwer DNS, który odpowiada – nie ten.", "Szukaj pod linią z nazwą {cel} („Nazwa” / „Name”).", "Wystarczy jeden adres IPv4 (cztery liczby)."],
            why: "nslookup pyta serwer DNS o adres IP dla nazwy domeny – dokładnie to robi komputer, gdy wpisujesz adres strony." },
          { typ: "para", fab: "{wrog} rejestruje fałszywe strony. Po końcówce adresu poznasz, kto powinien jej używać.",
            q: "Połącz domenę z jej przeznaczeniem.",
            l: [".gov.pl", ".edu.pl", ".org", ".com"],
            r: ["Instytucje rządowe w Polsce", "Szkoły i uczelnie", "Organizacje, np. fundacje", "Firmy komercyjne"],
            h: ["gov = government, rząd.", "edu = education, edukacja.", "com = commercial, handel."],
            why: ".gov.pl – administracja rządowa, .edu.pl – edukacja, .org – organizacje, .com – firmy." },
          { typ: "para", fab: "{pomocnik} skanuje porty serwera. Dopasuj port do usługi.",
            q: "Połącz numer portu z usługą.",
            l: ["80", "443", "53", "25"],
            r: ["HTTP – strony WWW", "HTTPS – bezpieczne strony WWW", "DNS – zamiana nazw na adresy IP", "SMTP – wysyłanie poczty"],
            h: ["443 to bezpieczna wersja portu 80.", "DNS ma port 53.", "Poczta – 25."],
            why: "80 HTTP, 443 HTTPS, 53 DNS, 25 SMTP." },
          { typ: "wpisz", wynik: `C:\\>tracert 8.8.8.8

Śledzenie trasy do dns.google [8.8.8.8]
przewyższającej maksymalną liczbę przeskoków 30:

  1    <1 ms    <1 ms    <1 ms  10.178.10.1
  2     *        *        *     Upłynął limit czasu żądania.
  3     2 ms     2 ms     2 ms  10.100.254.242
  4     2 ms     2 ms     2 ms  193.93.68.10
  5     2 ms     2 ms     2 ms  ip-46-21-220-193.nette.pl [46.21.220.193]
  6     *        *       23 ms  155.133.104.148
  7    10 ms    10 ms    10 ms  72.14.219.142
  8    12 ms    11 ms    10 ms  192.178.97.15
  9    11 ms    12 ms    11 ms  216.239.40.43
 10    10 ms    11 ms    10 ms  dns.google [8.8.8.8]

Śledzenie zakończone.`, fab: "{pomocnik} prześledził trasę z NASZEJ szkoły do serwera 8.8.8.8. To prawdziwy wynik ze szkolnej sieci.",
            q: "Przez ile skoków (routerów) przeszły pakiety ze szkoły do 8.8.8.8?", ok: ["10"], ph: "liczba",
            h: ["Policz wiersze zaczynające się od numeru.", "Wiersz z gwiazdkami też jest skokiem.", "Ostatni numer to odpowiedź."],
            why: "Trasa ma 10 skoków – ostatni (10) to sam serwer dns.google. Skok 2 nie odpowiedział, ale pakiety przez niego przeszły." },
          { typ: "blad", fab: "{wrog} podmienił konfigurację karty sieciowej. Jedno ustawienie jest niemożliwe.",
            q: "Kliknij błędne ustawienie.",
            el: ["Adres IP: 192.168.1.256", "Maska podsieci: 255.255.255.0", "Brama domyślna: 192.168.1.1", "Serwer DNS: 8.8.8.8"], a: 0,
            h: ["Każda liczba w adresie IPv4 mieści się w zakresie 0–255.", "Sprawdź każdą liczbę po kolei.", "Szukaj liczby większej niż 255."],
            why: "256 przekracza zakres 0–255, więc 192.168.1.256 nie jest poprawnym adresem." },
          { typ: "wpisz", przel: true, ph: "liczba",
            gen: (r) => { const v = r.int(1, 255), b = v.toString(2).padStart(8, "0"); return { q: `Jeden bajt adresu IP zapisano w systemie dwójkowym jako ${b}. Ile to jest w systemie dziesiętnym?`, ok: [String(v)] }; },
            q: "x", fab: "{pomocnik} odczytuje adres z pamięci routera – zapisano go binarnie. Każdy dostał inny bajt.",
            h: ["Wagi bitów od lewej: 128, 64, 32, 16, 8, 4, 2, 1.", "Dodaj wagi tych pozycji, na których stoi 1.", "Możesz użyć 🧮 Przelicznika (kreator bez kary)."],
            why: "Adres IPv4 to cztery bajty (po 8 bitów). Wartość bajtu = suma wag tych bitów, które są jedynkami." },
          { typ: "wiele", fab: "{wrog} zostawił w logach kilka adresów. Które są poprawnymi adresami IPv4?",
            q: "Zaznacz WSZYSTKIE poprawne adresy IPv4.",
            wz: [
              { o: ["192.168.0.15", "10.0.0.1", "172.16.254.3", "192.168.1", "300.10.10.10", "a.b.c.d"], a: [0, 1, 2] },
              { o: ["8.8.8.8", "127.0.0.1", "255.255.255.0", "1.2.3.4.5", "192.168.1.256", "10.10.10"], a: [0, 1, 2] }
            ],
            o: ["a", "b"], a: [0],
            h: ["Cztery liczby oddzielone trzema kropkami.", "Każda liczba w zakresie 0–255.", "Za mało lub za dużo liczb – to nie jest IPv4."],
            why: "Poprawny adres IPv4 ma dokładnie cztery liczby 0–255 oddzielone kropkami." },
          { typ: "kolej", fab: "{szef} sprawdza, czy znasz procedury konfiguracji sieci.",
            q: "Ułóż kroki w prawidłowej kolejności.",
            wz: [
              { el: ["Komputer rozgłasza prośbę o adres (DHCP Discover)", "Serwer DHCP proponuje adres (Offer)", "Komputer akceptuje propozycję (Request)", "Serwer potwierdza przydział adresu (Acknowledge)"] },
              { el: ["Otwierasz właściwości karty sieciowej", "Wybierasz protokół internetowy w wersji 4 (IPv4)", "Wpisujesz adres IP, maskę, bramę i serwer DNS", "Zatwierdzasz i sprawdzasz połączenie poleceniem ping"] }
            ],
            el: ["a", "b"],
            h: ["Najpierw prośba, potem oferta.", "Potwierdzenie jest na końcu.", "Przy ręcznej konfiguracji na końcu zawsze sprawdź, czy działa."],
            why: "DHCP działa w czterech krokach (DORA): Discover, Offer, Request, Acknowledge. Ręcznie wpisujemy IP, maskę, bramę i DNS, a na końcu sprawdzamy ping." },
          { typ: "kat", fab: "{pomocnik} porządkuje cechy protokołów w notatce.",
            q: "Przypisz cechę do właściwego protokołu.",
            wz: [
              { el: ["Dane są szyfrowane", "Domyślny port 80", "Kłódka w przeglądarce", "Domyślny port 443", "Dane można łatwo podsłuchać"], kat: ["HTTP", "HTTPS"], a: [1, 0, 1, 1, 0] },
              { el: ["Zamienia nazwę na adres IP", "Przydziela adres IP urządzeniu", "Podaje komputerowi bramę i maskę", "Odpowiada na zapytanie o domenę"], kat: ["DNS", "DHCP"], a: [0, 1, 1, 0] }
            ],
            el: ["a"], kat: ["a"], a: [0],
            h: ["HTTPS = HTTP + szyfrowanie.", "DNS tłumaczy, DHCP rozdaje.", "Port 80 i 443 – które do którego?"],
            why: "HTTPS szyfruje dane (port 443), a HTTP nie (port 80). DNS zamienia nazwy na adresy, DHCP przydziela konfigurację sieci." },
          { typ: "luka", fab: "{szef} dyktuje fragment raportu o adresie strony.",
            q: "Uzupełnij opis adresu.",
            wz: [
              { tx: "W adresie https://www.agencja.edu.pl/kontakt protokół to {0}, nazwa domeny to {1}, a końcówka .pl oznacza {2}.", luki: [["https", "www", "kontakt"], ["www.agencja.edu.pl", "kontakt", "https"], ["Polskę (domena krajowa)", "firmę", "port serwera"]], a: [0, 0, 0] },
              { tx: "W adresie http://sklep.example.com/oferta protokół to {0}, a końcówka .com oznacza zwykle {1}. Połączenie {2}.", luki: [["http", "sklep", "oferta"], ["domenę komercyjną", "Polskę", "szkołę"], ["nie jest szyfrowane", "jest szyfrowane", "jest zablokowane"]], a: [0, 0, 0] }
            ],
            tx: "{0}", luki: [["a"]], a: [0],
            h: ["Protokół stoi przed „://”.", "Końcówka domeny mówi o kraju lub rodzaju strony.", "HTTP bez „s” nie szyfruje."],
            why: "Adres składa się z protokołu, nazwy domeny i ścieżki do zasobu na serwerze." },
          { typ: "blad", fab: "{wrog} podmienił ściągę z usługami. Jedna linijka jest nieprawdziwa.",
            q: "Kliknij błędny opis.", el: ["a", "b"], a: 0,
            wz: [
              { el: ["HTTP – przesyłanie stron WWW", "SMTP – wysyłanie poczty", "DNS – szyfrowanie haseł", "FTP – przesyłanie plików"], a: 2 },
              { el: ["80 – HTTP", "443 – HTTPS", "53 – SMTP", "21 – FTP"], a: 2 },
              { el: ["Ping – sprawdza, czy urządzenie odpowiada", "Tracert – pokazuje trasę pakietów", "Ipconfig – pokazuje konfigurację karty", "Nslookup – wyłącza komputer"], a: 3 }
            ],
            h: ["Sprawdź każdą linijkę osobno.", "Którą usługę lub polecenie opisano niezgodnie z prawdą?", "DNS zamienia nazwy na adresy, a nie szyfruje."],
            why: "DNS zamienia nazwy na adresy (port 53), SMTP wysyła pocztę (port 25), a nslookup tylko odpytuje DNS – niczego nie wyłącza." },
          { typ: "wpisz", real: "dns", konsola: true, wzor: "^\\d{1,3}(\\.\\d{1,3}){3}$", fab: "{pomocnik} sprawdza, kto w naszej sieci tłumaczy nazwy na adresy.",
            q: "W Wierszu polecenia wpisz ipconfig /all. Podaj adres serwera DNS swojego komputera.", ph: "adres IP",
            h: ["Użyj ipconfig /all – samo ipconfig nie pokaże serwera DNS.", "Szukaj wiersza „Serwery DNS”.", "Cztery liczby oddzielone kropkami."],
            why: "ipconfig /all pokazuje m.in. adres serwera DNS, który komputer pyta o adresy stron." }
        ],
        elita: [
          { typ: "sym", fab: "Awaria u {szef} tuż przed odprawą! Znajdź przyczynę – tym razem bez gotowych poleceń.", chipy: false, gen: (r) => (window.SYMSIECI ? window.SYMSIECI.gen(r, ["wifi", "dns", "lacze", "brama"]) : {}) },
          { typ: "wybor", fab: "Laptop {wrog} dostał dziwny adres IP i nie ma Internetu.",
            q: "x",
            wz: [
              { q: "Komputer ma adres 169.254.12.7 i nie otwiera stron. Co to najpewniej oznacza?", o: ["Komputer nie dostał adresu z serwera DHCP i nadał sobie adres automatyczny", "Komputer dostał od operatora publiczny adres i ma najszybsze możliwe łącze", "Komputer został serwerem DNS i tłumaczy nazwy dla pozostałych w sieci", "To adres zarezerwowany dla routera, więc komputer działa jako brama sieci"], a: 0 },
              { q: "Po uruchomieniu komputera ipconfig pokazuje 169.254.201.33. Co sprawdzisz najpierw?", o: ["Czy kabel/Wi-Fi jest podłączony i czy działa serwer DHCP (router)", "Czy karta graficzna ma aktualny sterownik i dobrą rozdzielczość", "Czy dysk ma system plików NTFS i wystarczająco wolnego miejsca", "Czy drukarka sieciowa jest włączona i ma papier oraz toner"], a: 0 },
              { q: "Adres 169.254.x.x w ipconfig oznacza…", o: ["brak odpowiedzi od serwera DHCP", "połączenie z Internetem przez światłowód", "adres bramy domyślnej", "adres publiczny z naszej szkoły"], a: 0 }
            ],
            h: ["Zakres 169.254.0.0/16 to adresy automatyczne (APIPA).", "System nadaje sobie taki adres, gdy nikt mu nie przydzielił IP.", "Skąd komputer zwykle dostaje IP? Z serwera DHCP, najczęściej w routerze."],
            why: "Adres 169.254.x.x (APIPA) komputer nadaje sobie sam, gdy nie dostanie adresu od serwera DHCP – trzeba sprawdzić połączenie i router." },
          { typ: "wpisz", real: "maska", konsola: true, wzor: "^(255|254|252|248|240|224|192|128|0)(\\.(255|254|252|248|240|224|192|128|0)){3}$",
            fab: "{pomocnik} rozrysowuje zasięg naszej sieci. Brakuje maski podsieci Twojego komputera.",
            q: "W Wierszu polecenia wpisz ipconfig. Przepisz maskę podsieci swojego komputera (np. 255.255.255.0).", ph: "np. 255.255.255.0",
            h: ["Kliknij „🖥 Idę do Wiersza polecenia”, potem Win + R → cmd → Enter.", "Wpisz ipconfig i znajdź wiersz „Maska podsieci”.", "Przepisz cztery liczby oddzielone kropkami."],
            why: "Maska podsieci mówi, która część adresu IP wskazuje sieć, a która urządzenie (najczęściej 255.255.255.0)." },
          { typ: "wpisz", real: { tracert: "{cel}" }, cele: ["onet.pl", "wp.pl", "interia.pl", "allegro.pl", "gov.pl", "nask.pl", "wikipedia.org", "pw.edu.pl"], konsola: true,
            wzor: "^\\d{1,2}$", fab: "Idziemy śladem pakietów {wrog} przez kolejne routery.",
            q: "W Wierszu polecenia wpisz: tracert -d {cel}. Przez ile skoków (wierszy z numerem) przeszły pakiety?", ph: "liczba",
            h: ["tracert może potrwać do minuty – poczekaj na „Śledzenie zakończone”.", "Policz wiersze zaczynające się od numeru: 1, 2, 3…", "Wiersze z gwiazdkami (*) też się liczą."],
            why: "tracert pokazuje każdy router na trasie (skok). Trasy mogą się trochę różnić, więc liczy się wynik ±1." },
          { typ: "wybor", fab: "Na komputerze {szef} ping 8.8.8.8 działa, ale ping google.pl zwraca błąd „nie można odnaleźć hosta”.",
            q: "Co najpewniej nie działa?", o: ["Serwer DNS (zamiana nazw na adresy)", "Kabel sieciowy (połączenie fizyczne)", "Karta sieciowa (sterownik urządzenia)", "Łącze routera z dostawcą Internetu"], a: 0,
            h: ["Ping po adresie IP działa – czyli połączenie jest.", "Problem pojawia się dopiero przy nazwie.", "Kto zamienia nazwy na adresy IP?"],
            why: "Skoro działa ping na adres IP, łącze jest sprawne. Nie działa tylko zamiana nazwy na adres – czyli DNS." },
          { typ: "wpisz", real: { ping: "@brama" }, konsola: true, wzor: "^\\d{1,4}$", fab: "Sprawdźmy, jak szybko odpowiada nasza brama.",
            q: "Sprawdź w Wierszu polecenia adres bramy domyślnej (ipconfig), a potem wyślij do niej ping. Jaki był średni czas odpowiedzi w ms?", ph: "liczba (ms)",
            h: ["Najpierw ipconfig – odczytaj „Brama domyślna”.", "Potem: ping i ten adres.", "Na końcu wyniku: „Czas średni” / „Average”."],
            why: "ping mierzy czas odpowiedzi. Brama jest blisko, więc odpowiada zwykle w kilka milisekund." },
          { typ: "kolej", fab: "Wpisujesz adres kryjówki w przeglądarkę. Ułóż, co dzieje się dalej.",
            q: "Ułóż kroki otwierania strony po wpisaniu adresu opisowego.",
            el: ["Wpisujesz adres opisowy w przeglądarce", "Komputer pyta serwer DNS o adres IP", "Serwer DNS odsyła adres IP", "Przeglądarka łączy się z serwerem WWW pod tym adresem"],
            h: ["Komputer nie zna adresu IP od razu.", "Najpierw pytanie, potem odpowiedź.", "Połączenie z serwerem WWW jest na końcu."],
            why: "Adres opisowy → zapytanie DNS → odpowiedź z IP → połączenie z serwerem WWW." },
          { typ: "wybor", wynik: `C:\\>tracert 8.8.8.8

Śledzenie trasy do dns.google [8.8.8.8]
przewyższającej maksymalną liczbę przeskoków 30:

  1    <1 ms    <1 ms    <1 ms  10.178.10.1
  2     *        *        *     Upłynął limit czasu żądania.
  3     2 ms     2 ms     2 ms  10.100.254.242
  4     2 ms     2 ms     2 ms  193.93.68.10
  5     2 ms     2 ms     2 ms  ip-46-21-220-193.nette.pl [46.21.220.193]
  6     *        *       23 ms  155.133.104.148
  7    10 ms    10 ms    10 ms  72.14.219.142
  8    12 ms    11 ms    10 ms  192.178.97.15
  9    11 ms    12 ms    11 ms  216.239.40.43
 10    10 ms    11 ms    10 ms  dns.google [8.8.8.8]

Śledzenie zakończone.`, fab: "Prawdziwa trasa ze szkolnej sieci. {szef} pyta o pierwszy skok.",
            q: "Czym najpewniej jest urządzenie z pierwszego skoku (10.178.10.1)?", o: ["Bramą domyślną – routerem szkolnej sieci", "Serwerem Google, do którego idzie ping", "Serwerem DNS, który tłumaczy nazwy", "Komputerem ucznia z sąsiedniej ławki"], a: 0,
            h: ["Pierwszy skok jest najbliżej Ciebie.", "Czas odpowiedzi poniżej 1 ms – to bardzo blisko.", "Przez to urządzenie dane wychodzą z sieci szkoły."],
            why: "Pierwszy skok to zawsze brama domyślna – router, przez który komputer wysyła dane poza sieć lokalną." },
          { typ: "wpisz", wynik: `C:\\>nslookup onet.pl
Serwer:  dns1.edu.lublin.eu
Address:  10.8.2.22

Nieautorytatywna odpowiedź:
Nazwa:   onet.pl
Addresses:  13.227.146.66
          13.227.146.64
          13.227.146.25
          13.227.146.122`, fab: "Prawdziwa odpowiedź serwera DNS ze szkolnej sieci.",
            q: "Jak nazywa się serwer DNS, z którego korzysta szkolna sieć?", ok: ["dns1.edu.lublin.eu"], ph: "nazwa serwera",
            h: ["Patrz na górę wyniku.", "Wiersz „Serwer”.", "Kończy się na .edu.lublin.eu."],
            why: "nslookup najpierw pokazuje serwer DNS, który odpowiada (dns1.edu.lublin.eu, 10.8.2.22), a potem adresy IP szukanej domeny." },
          { typ: "wybor", fab: "Serwer {wrog} ma dziwny, bardzo długi adres z dwukropkami. To adres IPv6.",
            q: "Dlaczego wprowadza się adresy IPv6?", o: ["Bo kończą się wolne adresy IPv4", "Bo IPv4 nie działa w sieci wi-fi", "Żeby strony działały bez DNS", "Bo skończyły się adresy MAC"], a: 0,
            h: ["Adres IPv4 ma 32 bity – to ok. 4,3 mld adresów.", "Urządzeń w Internecie jest coraz więcej.", "IPv6 ma 128 bitów."],
            why: "32-bitowych adresów IPv4 jest ok. 4,3 mld i zaczyna ich brakować. IPv6 ma 128 bitów, więc adresów starczy na długo." },
          { typ: "kolej", fab: "Internet nie działa. {szef} chce wiedzieć, gdzie jest przerwa – sprawdzaj od najbliższego miejsca.",
            q: "Ułóż kroki diagnozy połączenia od najbliższego do najdalszego.",
            el: ["ping 127.0.0.1 – czy działa karta i system", "ping brama – czy działa sieć lokalna i router", "ping 8.8.8.8 – czy jest połączenie z Internetem", "ping google.pl – czy działa DNS"],
            h: ["127.0.0.1 to Twój własny komputer.", "Brama to router w Twojej sieci.", "Nazwa (google.pl) wymaga jeszcze DNS."],
            why: "Diagnozę zaczyna się od siebie: komputer → router → Internet (adres IP) → DNS (nazwa)." },
          { typ: "wpisz", real: { ping: "{cel}" }, cele: ["wp.pl", "onet.pl", "interia.pl", "gov.pl", "wikipedia.org", "8.8.8.8"], konsola: true,
            wzor: "^\\d{1,4}$", fab: "{wrog} ukrywa się na różnych serwerach. Zmierz, jak szybko odpowiadają.",
            q: "W Wierszu polecenia wpisz: ping {cel}. Jaki był średni czas odpowiedzi w ms?", ph: "liczba (ms)",
            h: ["Odpowiedzi ping to wiersze „Odpowiedź z …”.", "Na końcu wyniku: „Czas średni” / „Average”.", "Przepisz samą liczbę milisekund."],
            why: "ping mierzy czas odpowiedzi serwera. Im dalej serwer, tym zwykle dłuższy czas." },
          { typ: "wpisz", ph: "adres IP", q: "x", why: "x", fab: "{pomocnik} wyznacza zasięg sieci, w której ukrywał się {wrog}.",
            gen: (r) => {
              const x = r.int(1, 250), y = r.int(2, 250);
              return r.int(0, 1)
                ? { q: `Komputer ma adres 192.168.${x}.${y} i maskę 255.255.255.0. Jaki jest adres tej sieci (pierwszy w sieci, z końcówką .0)?`, ok: [`192.168.${x}.0`], why: `Maska 255.255.255.0 oznacza, że trzy pierwsze liczby wskazują sieć, a ostatnia – urządzenie. Adres sieci to 192.168.${x}.0.` }
                : { q: `Komputer ma adres 10.0.${x}.${y} i maskę 255.255.255.0. Jaki jest adres rozgłoszeniowy tej sieci (z końcówką .255)?`, ok: [`10.0.${x}.255`], why: `Adres rozgłoszeniowy to ostatni adres sieci – końcówka .255, czyli 10.0.${x}.255.` };
            },
            h: ["Maska 255.255.255.0 – trzy pierwsze liczby to sieć.", "Adres sieci kończy się na .0, rozgłoszeniowy na .255.", "Przepisz trzy pierwsze liczby i dopisz właściwą końcówkę."] },
          { typ: "wiele", fab: "{szef}: „Ping na 8.8.8.8 działa, a strony się nie otwierają. Co może być przyczyną?”",
            q: "x",
            wz: [
              { q: "Ping 8.8.8.8 działa, ale strony po nazwie się nie otwierają. Zaznacz WSZYSTKIE możliwe przyczyny.", o: ["Serwer DNS nie odpowiada", "Komputer ma błędny adres serwera DNS", "Przerwany kabel do routera", "Karta sieciowa jest wyłączona", "Router blokuje zapytania DNS"], a: [0, 1, 4] },
              { q: "Ping do bramy działa, ale ping do 8.8.8.8 nie. Zaznacz WSZYSTKIE możliwe przyczyny.", o: ["Router nie ma połączenia z Internetem", "Awaria u dostawcy Internetu", "Komputer ma wyłączoną kartę sieciową", "Zły adres serwera DNS", "Zapora blokuje ruch na zewnątrz"], a: [0, 1, 4] }
            ],
            o: ["a", "b"], a: [0],
            h: ["Zastanów się, co już działa, skoro ping przechodzi.", "Wyklucz te przyczyny, które przeczą działającemu pingowi.", "Trzy odpowiedzi są poprawne."],
            why: "Diagnozę zawężasz do tego, co NIE zostało potwierdzone: gdy działa ping po IP, a nie po nazwie – winne jest DNS; gdy działa brama, a Internet nie – problem leży za routerem." },
          { typ: "luka", fab: "{pomocnik} dyktuje wnioski z diagnozy.",
            q: "Uzupełnij wnioski.",
            tx: "Jeśli ping do bramy działa, a do 8.8.8.8 nie, problem leży {0}. Jeśli działa do 8.8.8.8, ale nie do nazwy strony, winny jest {1}.",
            luki: [["poza siecią lokalną (u operatora lub w routerze)", "w karcie sieciowej komputera", "w klawiaturze"], ["serwer DNS", "serwer DHCP", "kabel"]], a: [0, 0],
            h: ["Ping do bramy – sieć lokalna działa.", "Ping po IP działa, po nazwie nie – brak tłumaczenia nazwy.", "Kto tłumaczy nazwy na adresy?"],
            why: "Każdy udany ping zawęża podejrzenia: lokalna sieć działa, więc problem jest dalej; adres IP działa, nazwa nie – to DNS." },
          { typ: "para", fab: "{szef} układa zestaw narzędzi diagnostycznych.",
            q: "Połącz polecenie z tym, co robi.",
            wz: [
              { l: ["ping", "tracert", "nslookup", "ipconfig"], r: ["Sprawdza, czy urządzenie odpowiada, i mierzy czas", "Pokazuje kolejne routery na trasie do celu", "Pyta serwer DNS o adres IP nazwy", "Pokazuje adres IP, maskę i bramę komputera"] },
              { l: ["ipconfig /all", "getmac", "tracert", "ping"], r: ["Pokazuje pełną konfigurację kart, także DNS i MAC", "Wyświetla adres MAC karty sieciowej", "Śledzi trasę pakietów do celu", "Mierzy czas odpowiedzi urządzenia"] }
            ],
            l: ["a"], r: ["a"],
            h: ["Nazwa polecenia często zdradza jego zadanie.", "tracert = trace route (śledzenie trasy).", "nslookup = name server lookup."],
            why: "ping – odpowiedź i czas, tracert – trasa, nslookup – DNS, ipconfig – konfiguracja karty, getmac – adres MAC." },
          { typ: "blad", fab: "{wrog} wpisał bramy domyślne na kilku komputerach. Jedna nie pasuje do swojej sieci.",
            q: "Kliknij konfigurację z błędną bramą domyślną (maska 255.255.255.0).", el: ["a", "b"], a: 0,
            gen: (r) => {
              const x = r.int(1, 200), k = r.int(0, 3), nazwy = ["Komputer A", "Komputer B", "Komputer C", "Komputer D"];
              const el = nazwy.map((n, i) => { const y = r.int(10, 200), br = i === k ? x + r.int(1, 5) : x; return `${n}: IP 192.168.${x}.${y}, brama 192.168.${br}.1`; });
              return { el, a: k };
            },
            h: ["Maska 255.255.255.0 – trzy pierwsze liczby muszą być takie same.", "Porównaj trzecią liczbę IP i bramy w każdym wierszu.", "Szukaj wiersza, w którym trzecie liczby się różnią."],
            why: "Brama domyślna musi leżeć w tej samej podsieci co komputer – przy masce 255.255.255.0 trzy pierwsze liczby adresu muszą być identyczne." },
          { typ: "kolej", fab: "{pomocnik} rysuje drogę żądania strony od komputera do serwera {wrog}.",
            q: "Ułóż drogę żądania od Twojego komputera do serwera.",
            wz: [
              { el: ["Komputer w pracowni", "Przełącznik w sieci szkoły", "Router (brama domyślna)", "Routery operatora w Internecie", "Serwer WWW"] },
              { el: ["Przeglądarka tworzy żądanie", "Komputer wysyła je do bramy domyślnej", "Routery przekazują pakiety kolejnymi skokami", "Serwer WWW odbiera żądanie", "Serwer odsyła stronę tą samą drogą z powrotem"] }
            ],
            el: ["a", "b"],
            h: ["Zacznij od swojego komputera.", "Brama to pierwsze urządzenie za siecią lokalną.", "Serwer jest na końcu drogi, odpowiedź wraca."],
            why: "Dane z komputera trafiają przez przełącznik do routera (bramy), potem przez kolejne routery w Internecie do serwera, a odpowiedź wraca tą samą drogą." }
        ]
      },
      zagadka: { typ: "wpisz", fab: "Zagadka dodatkowa: adres IPv4 ma 32 bity.", q: "Ile bitów ma adres IPv6?", ok: ["128"], ph: "liczba",
                 h: ["To cztery razy więcej niż IPv4."], why: "IPv6 ma 128 bitów – 4 razy więcej niż IPv4." }
    },

    {
      id: "kart2", typ: "test", niespodzianka: true, gra: { testy: ["1r1-sie"], czas: 5 }, lekcja: "Kolejna lekcja · kartkówka-niespodzianka: sieci + escape room",
      tytul: { det: "Przesłuchanie świadka", szp: "Test lojalności", fan: "Próba Rady Magów" },
      alarm: { det: "Stop! Zanim zaczniesz nową sprawę – przesłuchanie świadka. Pytania o sieci.", szp: "Alarm w centrali! Test lojalności – sieci komputerowe.",
               fan: "Rada Magów zwołuje próbę! Pokaż, co wiesz o Pajęczych Ścieżkach.", woj: "Alarm! Niezapowiedziana kontrola wiedzy – sieci komputerowe.",
               kas: "Kontrola doraźna! Sprawdzamy wiedzę o sieciach.", mun: "Wezwanie na przesłuchanie! Pytania o sieci komputerowe." },
      wstep: { det: [], szp: [], fan: [] },
      koniec: {
        det: [["s", "Zeznania się zgadzają. Wracamy do nowej sprawy."]],
        szp: [["s", "Test zaliczony. Wracamy do operacji."]],
        fan: [["s", "Rada jest zadowolona. Ruszaj dalej."]]
      }
    },

    {
      id: "boss", typ: "test", gra: { testy: ["1r1-a", "1r1-b"], czas: 45 }, karta: "c5", boss: true, lekcja: "Sprawdzian z rozdziału 1",
      tytul: { det: "Konfrontacja z Cieniem", szp: "Starcie z Fantomem", fan: "Pojedynek z Nullem" },
      wstep: {
        det: [
          ["n", "Finał rozdziału. Sprawdzian uruchamia komisarz (nauczyciel). Grupę A albo B dobierze komputer."],
          ["w", "Więc to ty jesteś nowym detektywem Braniewskiego? Sprawdźmy, ile naprawdę wiesz."],
          ["s", "Nie daj się sprowokować. Odpowiadaj spokojnie, pytanie po pytaniu. To Twój sprawdzian."]
        ],
        szp: [
          ["n", "Finał rozdziału. Sprawdzian uruchamia Dowódca (nauczyciel)."],
          ["w", "Kursant Braniewskiego. Uroczo. Zobaczmy, czy wytrzymasz przesłuchanie."],
          ["s", "Zimna krew, agencie. Pytanie po pytaniu. To Twój sprawdzian."]
        ],
        fan: [
          ["n", "Finał rozdziału. Sprawdzian uruchamia Arcymag (nauczyciel)."],
          ["w", "Uczeń Braniewskiego? Zabawne. Zmierzmy się – pytanie za pytanie."],
          ["s", "Skup się. Każda dobra odpowiedź to tarcza. To Twój sprawdzian."]
        ]
      },
      koniec: {
        det: [
          ["w", "Hm. Tym razem się rozłączam."],
          ["w", "Ale to dopiero początek. Pozdrów ode mnie Bajta. On wie, dlaczego."],
          ["p", "…Ja? Komisarzu, nie znam tego głosu. Chyba."],
          ["s", "Rozdział zamknięty. Ale ta sygnatura B0… i ta wiadomość. Mamy nową zagadkę."],
          ["n", "Ciąg dalszy w rozdziale 2."]
        ],
        szp: [
          ["w", "Interesujące. Na razie się wycofuję."],
          ["w", "Przekaż pozdrowienia dla ECHO. Ona będzie wiedziała, od kogo."],
          ["p", "…Dowódco, nie rozpoznaję tego sygnału. Nie powinnam… prawda?"],
          ["s", "Operacja zakończona. Ale B0 i ta wiadomość nie dają mi spokoju."],
          ["n", "Ciąg dalszy w rozdziale 2."]
        ],
        fan: [
          ["w", "Hmm. Tym razem znikam."],
          ["w", "Pozdrów ode mnie Pixel. Zapytaj ją, skąd pochodzi."],
          ["p", "…Ja? Huu… Arcymagu, ja nie pamiętam, skąd pochodzę."],
          ["s", "Pojedynek wygrany. Ale runa B0 i te słowa… Kronika ma nową zagadkę."],
          ["n", "Ciąg dalszy w rozdziale 2."]
        ]
      }
    }
  ]
};

/* Rozdziały gry. Kolejne dopisują pliki rozdzialN.js (etapy z polem r: N i ich karty). */
window.FABULA.rozdzialy = [{ nr: 1, nazwa: window.FABULA.rozdzial, tajna: "c6" }];
window.FABULA.baza = "tresc/klasa1/gra/";   // folder gry (ścieżka od katalogu głównego)
window.FABULY = { 1: window.FABULA };   // fabuły wszystkich klas (panel i prowadzenie lekcji)

/* Skala ocen z kartkówek i sprawdzianów (procent → ocena), wg statutu szkoły. */
/* Wspólny cel klasy: liczony automatycznie = liczba uczniów × suma norm XP odblokowanych etapów (norma ≈ 70% możliwego XP z etapu).
   Cel wpisany ręcznie w Panelu (inny niż domyślne 3000) ma pierwszeństwo. Trzy progi (% celu) odblokowują przedmioty awatara
   każdemu uczniowi klasy – ustawiane automatycznie przy pierwszym wejściu po osiągnięciu progu. */
window.FABULA.cel = {
  normy: { prolog: 20, misja: 70, kartkowka: 56, boss: 140 },
  progi: [50, 75, 100],
  nagrody: [
    { slot: "tlo", id: "zloto", n: "Złote tło awatara", opis: "Złote tło awatara" },
    { slot: "dodatek", id: "odznaka", n: "Odznaka klasy", opis: "odznaka klasy dla awatara i 5 minut wolnego wyboru gry na koniec lekcji" },
    { slot: "glowa", id: "wawrzyn", n: "Wawrzyn zwycięzców", opis: "wawrzyn zwycięzców dla awatara i pierwszeństwo wyboru tematu w projekcie zespołowym" }
  ]
};

window.FABULA.skalaTestow = [[100, "6"], [99, "6-"], [97, "5+"], [94, "5"], [90, "5-"], [84, "4+"], [78, "4"], [72, "4-"],
  [67, "3+"], [61, "3"], [55, "3-"], [49, "2+"], [43, "2"], [36, "2-"], [30, "1+"], [0, "1"]];

/* Wyzwania tygodnia – co tydzień inne (kolejność wg numeru tygodnia). Jedno podejście, maks. 30 XP. */
window.FABULA.wyzwania = [
  { typ: "wpisz", fab: "{wrog} zostawił w logu liczbę zapisaną dwójkowo: 1010.", q: "Ile to w systemie dziesiętnym?", ok: ["10"], ph: "liczba",
    h: ["Kolejne cyfry od prawej znaczą 1, 2, 4, 8.", "Jedynki stoją na pozycjach 8 i 2.", "8 + 2 = ?"], why: "1010₂ = 8 + 2 = 10." },
  { typ: "blad", fab: "{pomocnik} sprawdza listę adresów IP. Jeden nie może istnieć.", q: "Kliknij niepoprawny adres IPv4.",
    el: ["10.0.0.1", "172.16.5.20", "10.0.300.1", "192.168.100.254"], a: 2,
    h: ["Każda liczba w adresie IPv4 ma zakres 0–255.", "Sprawdź trzecią liczbę w każdym adresie.", "Szukaj liczby większej niż 255."], why: "300 > 255, więc 10.0.300.1 jest niepoprawny." },
  { typ: "kolej", fab: "{szef} chce wiedzieć, co dzieje się po naciśnięciu przycisku zasilania.", q: "Ułóż etapy uruchamiania komputera.",
    el: ["Włączenie zasilania", "UEFI/BIOS sprawdza sprzęt", "Uruchomienie programu rozruchowego", "Wczytanie jądra systemu operacyjnego", "Ekran logowania"],
    h: ["Na początku działa oprogramowanie płyty głównej.", "Program rozruchowy wczytuje system.", "Logowanie jest na samym końcu."], why: "Zasilanie → UEFI/BIOS → program rozruchowy → jądro → logowanie." },
  { typ: "wpisz", fab: "Przechwycona wiadomość zaszyfrowana szyfrem Cezara (przesunięcie o 3: A→D).", q: "Odszyfruj: VLHF",
    ok: ["siec", "sieć"], ph: "słowo", h: ["Cofnij każdą literę o 3.", "V→S, L→I.", "To słowo z rozdziału o urządzeniach w …"], why: "VLHF → SIEC (sieć)." },
  { typ: "wiele", fab: "{pomocnik} inwentaryzuje sprzęt. Wskaż urządzenia sieciowe.", q: "Zaznacz WSZYSTKIE urządzenia sieciowe.",
    o: ["Router", "Przełącznik", "Punkt dostępowy", "Modem", "Zasilacz", "Karta graficzna"], a: [0, 1, 2, 3],
    h: ["Urządzenie sieciowe przesyła dane między komputerami.", "Dwa elementy to części komputera, a nie sieci.", "Odrzuć zasilacz i kartę graficzną."], why: "Router, przełącznik, punkt dostępowy i modem to urządzenia sieciowe." },
  { typ: "wpisz", fab: "W adresie MAC intruza pojawia się para 1F.", q: "Ile to w systemie dziesiętnym?", ok: ["31"], ph: "liczba",
    h: ["F to 15.", "1F = 1 × 16 + F.", "16 + 15 = ?"], why: "1F₁₆ = 16 + 15 = 31." },
  { typ: "para", fab: "{szef} rozpisuje usługi sieciowe użyte przez {wrog}.", q: "Połącz protokół z zastosowaniem.",
    l: ["HTTP", "SMTP", "DNS", "DHCP"], r: ["Przesyłanie stron WWW", "Wysyłanie poczty", "Zamiana nazw na adresy IP", "Automatyczna konfiguracja karty sieciowej"],
    h: ["DNS ma w nazwie „domain name”.", "DHCP przydziela adresy.", "SMTP = Simple Mail Transfer Protocol."], why: "HTTP – WWW, SMTP – poczta, DNS – nazwy, DHCP – konfiguracja." },
  { typ: "wpisz", fab: "{pomocnik} liczy możliwe wartości w adresie IPv4.", q: "Ile różnych wartości może przyjąć jedna liczba (oktet) w adresie IPv4?", ok: ["256"], ph: "liczba",
    h: ["Oktet ma 8 bitów.", "Zakres to 0–255.", "Policz razem z zerem."], why: "0–255 to 256 wartości (2⁸)." }
];
