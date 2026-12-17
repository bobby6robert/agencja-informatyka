/* Uzupełnienie teczek rozdziału 1 (systemy, sieci) i prologu grafiki o teorię, o którą pytają zadania misji,
   oraz znaczniki 🎯 („to pojawi się w zadaniach misji”). Ładowane PO teczki.js i teczki-grafika.js.
   dop(teczka, nrKarty, {u, n, sl, bez}) dopisuje punkty u[] i akapity n[]; pole m = punkty z ikoną 🎯. */
(function () {
  const T = window.TECZKI; if (!T) return;
  const dop = (id, nr, o) => {
    const k = (T[id] || [])[nr]; if (!k) return;
    if (o.u) k.u = k.u.concat(o.u);
    if (o.n) k.n = k.n.concat(o.n);
    if (o.sl) k.sl += "|" + o.sl;
    const bez = o.bez || [];
    k.m = k.u.map((_, j) => j).filter((j) => !bez.includes(j));
  };
  const nowa = (id, poz, k) => { const t = T[id]; if (!t) return; k.m = k.u.map((_, j) => j); t.splice(poz, 0, k); };

  /* ---------- Prolog grafiki ---------- */
  dop("graf-wstep", 0, {
    u: ["<b>1999</b> – GeForce 256: pierwsza karta graficzna z procesorem GPU (nie myl z formatem czy programem)."],
    n: ["W 1999 roku firma Nvidia wypuściła kartę GeForce 256 – pierwszą kartę graficzną z własnym procesorem GPU. To sprzęt, a nie format pliku ani program."],
    sl: "geforce|karta graficzna|gpu"
  });

  /* ---------- Systemy komputerowe ---------- */
  dop("systemy", 0, {
    u: ["Programy użytkowe to np. edytor tekstu, retusz zdjęć, projektowanie stron. Zarządzanie procesami, pamięcią i plikami to zadanie <b>systemu</b>."],
    n: ["Programy użytkowe to na przykład edytor tekstu, program do retuszu zdjęć czy do projektowania stron. One korzystają z systemu. Zarządzanie procesami, pamięcią, plikami i dostępem to zadania systemu operacyjnego."],
    sl: "użytkow|retusz|projektowan"
  });
  dop("systemy", 1, {
    u: ["Ścieżka <b>bezwzględna</b> zaczyna się od dysku (C:\\Akta\\raport.txt). <b>Względna</b> opisuje drogę od bieżącego folderu; „<b>..</b>” oznacza krok w górę.",
      "Zmienna <b>%OS%</b> w Windows ma wartość <b>Windows_NT</b> – wszystkie współczesne Windowsy mają jądro NT.",
      "W Wierszu polecenia: <b>hostname</b> – nazwa komputera; <b>systeminfo</b> – m.in. całkowita pamięć RAM."],
    n: ["Ścieżka bezwzględna zaczyna się od litery dysku, a względna opisuje drogę od folderu, w którym jesteśmy. Dwie kropki oznaczają krok o folder wyżej. W Windows zmienna OS ma wartość Windows_NT, bo wszystkie współczesne wersje korzystają z jądra NT. W wierszu polecenia polecenie hostname pokazuje nazwę komputera, a systeminfo między innymi ilość pamięci RAM."],
    sl: "względn|bezwzględn|ścieżk|%os%|windows_nt|hostname|systeminfo"
  });
  dop("systemy", 2, {
    u: ["Silne hasło: <b>małe i wielkie litery, cyfry, znaki specjalne</b>; bez dat, imion i ciągów typu qwerty, 123456.",
      "Przeglądarki uruchamiają <b>osobny proces</b> dla każdej karty – dlatego w Menedżerze zadań jest ich tak dużo."],
    n: ["Silne hasło łączy małe i wielkie litery, cyfry i znaki specjalne. Nie używamy w nim dat, imion ani popularnych ciągów, takich jak qwerty czy 123456 – te odgadnie każdy. Nowoczesne przeglądarki uruchamiają osobny proces dla każdej karty i rozszerzenia, dlatego w Menedżerze zadań widać ich bardzo dużo."],
    sl: "silne|hasł|qwerty|przeglądark|proces"
  });
  dop("systemy", 3, {
    u: ["Kopia zapisana na <b>tym samym dysku</b> przepadnie razem z nim przy awarii – dlatego kopia musi być na innym nośniku."],
    n: ["Jeśli kopię zapiszemy na tym samym dysku, to przy jego awarii przepadnie razem z oryginałem. Dlatego kopia musi być na innym nośniku."]
  });
  dop("systemy", 4, {
    u: ["Kolejność napraw: od <b>najprostszych</b> do najbardziej ingerujących – ustawienia → narzędzie → sterownik → przywracanie systemu.",
      "<b>Tryb awaryjny</b> pozwala odinstalować wadliwy sterownik bez utraty danych.",
      "<b>Defragmentacja</b> układa części plików obok siebie i przyspiesza dyski <b>HDD</b>. Na <b>SSD</b> nie jest zalecana."],
    n: ["Naprawy zaczynamy od najprostszych: najpierw ustawienia, potem narzędzie systemowe, potem sterownik, a dopiero na końcu przywracanie systemu. W trybie awaryjnym możemy odinstalować wadliwy sterownik bez utraty danych. Defragmentacja układa części plików obok siebie i przyspiesza dyski HDD, ale na dyskach SSD nie daje zauważalnego zysku, więc jej tam nie zalecamy."],
    sl: "defragment|hdd|ssd|najprostsz|sterownik"
  });

  /* ---------- Budowa sieci ---------- */
  dop("siec-budowa", 0, {
    u: ["<b>Protokół</b> – zbiór zasad komunikacji, np. Ethernet (sieć lokalna), TCP/IP (Internet).",
      "Skrętka i koncentryk – <b>kable miedziane</b>; światłowód przesyła <b>światło</b>; Wi-Fi i Bluetooth – fale radiowe."],
    n: ["Urządzenia w sieci muszą się porozumieć według wspólnych zasad. Taki zbiór zasad to protokół – w sieci lokalnej jest to na przykład Ethernet, a w Internecie TCP/IP. Skrętka i koncentryk to kable miedziane, światłowód przesyła światło, a Wi-Fi i Bluetooth – fale radiowe."],
    sl: "protokół|ethernet|skrętk|koncentryk|światłowód"
  });
  dop("siec-budowa", 1, {
    u: ["Przełącznik kieruje dane według adresów <b>MAC</b> (zapamiętuje, który MAC jest pod którym portem), a router – według adresów <b>IP</b>.",
      "Kartę sieciową mają urządzenia, które same łączą się z siecią: komputer, smartfon, drukarka sieciowa, router.",
      "Kolejność: <b>karta sieciowa → punkt dostępowy → router → sieć dostawcy</b>."],
    n: ["Przełącznik buduje tablicę adresów MAC: zapamiętuje, pod którym portem jest dany adres, i według niej kieruje ramki. Router kieruje dane według adresów IP. Kartę sieciową mają urządzenia, które same łączą się z siecią, na przykład komputer, smartfon, drukarka sieciowa i router. Dane z komputera bezprzewodowo idą od karty sieciowej do punktu dostępowego, potem do routera i dalej do sieci dostawcy."],
    sl: "tablic|kieruje|karta sieciowa|kolejność|drukark"
  });
  dop("siec-budowa", 2, {
    u: ["Smartfon z <b>hotspotem</b> działa jak punkt dostępowy i router, a dla podłączonych urządzeń także jak serwer DHCP i DNS."],
    n: ["Smartfon z włączonym hotspotem jest jednocześnie punktem dostępowym i routerem, a dla podłączonych urządzeń pełni też rolę serwera DHCP i DNS."],
    sl: "hotspot|smartfon"
  });
  dop("siec-budowa", 3, {
    u: ["Zasięg: PAN – kilka metrów (Bluetooth), LAN – budynek, MAN – miasto, WAN – kraje i kontynenty. Rosnąco: <b>PAN &lt; LAN &lt; MAN &lt; WAN</b>."],
    n: ["PAN obejmuje kilka metrów, na przykład Bluetooth. LAN to budynek, MAN – miasto, a WAN – kraje i kontynenty. Po kolei od najmniejszej: PAN, LAN, MAN, WAN."],
    sl: "zasięg|kolejn|rosnąc"
  });
  dop("siec-budowa", 4, {});   // topologie – zadania pytają o gwiazdę, magistralę i pierścień
  dop("siec-budowa", 5, {
    u: ["Cyfry szesnastkowe to <b>0–9 i A–F</b>. G nie jest cyfrą szesnastkową. Pary oddzielamy <b>-</b> lub <b>:</b>; wielkość liter nie ma znaczenia.",
      "Dwucyfrowa liczba szesnastkowa = <b>pierwsza cyfra × 16 + druga</b>. <b>FF₁₆ = 15 × 16 + 15 = 255</b>. W drugą stronę: liczba ÷ 16 = pierwsza cyfra, reszta = druga; 10–15 to A–F.",
      "48 bitów = <b>6 bajtów × 8 bitów</b>.",
      "<b>arp -a</b> – tablica ARP: adresy IP i odpowiadające im adresy MAC urządzeń w sieci lokalnej.",
      "MAC jest <b>stały</b> (zapisany w karcie), a adres IP zależy od sieci. Dwa urządzenia z tym samym MAC mylą przełącznik."],
    n: ["Adres MAC zapisujemy cyframi szesnastkowymi, czyli 0 do 9 oraz A do F. Litera G nie jest cyfrą szesnastkową, więc adres z G jest błędny. Dwucyfrową liczbę szesnastkową zamieniamy na dziesiętną tak: pierwsza cyfra razy 16 plus druga. Na przykład FF to 15 razy 16 plus 15, czyli 255. Adres ma 6 bajtów po 8 bitów, razem 48 bitów. Adres MAC jest zapisany w karcie na stałe, a adres IP zależy od sieci. Polecenie arp -a pokazuje tablicę ARP, czyli parę: adres IP i odpowiadający mu MAC."],
    sl: "szesnastk|ff|arp|bajt|48|g nie|stały|kolejność par"
  });
  nowa("siec-budowa", 6, {
    t: "Adres IP, maska i brama – w skrócie", kr: "IP w skrócie", min: 2,
    sl: "ip|maska|prefiks|hostów|169|apipa|brama|dhcp|odnow|podsieć|host",
    n: ["Zanim zajmiemy się Internetem, poznajmy cztery rzeczy o adresie IP.",
      "Adres IPv4 to cztery liczby od 0 do 255. <b>Maska podsieci</b> mówi, która część adresu wskazuje sieć, a która urządzenie – najczęściej 255.255.255.0.",
      "Liczbę urządzeń w sieci liczymy ze wzoru <b>2 do potęgi (32 minus prefiks) minus 2</b>, bo pierwszy adres to adres sieci, a ostatni – rozgłoszeniowy.",
      "Adres <b>169.254.x.x</b> komputer nadaje sobie sam, gdy nie dostanie adresu od serwera DHCP – to znak, że trzeba sprawdzić połączenie i router. Dane poza sieć lokalną idą do <b>bramy domyślnej</b>, a w sieci lokalnej urządzenia rozpoznajemy po MAC."],
    pyt: "Komputer ma adres 169.254.20.5. Co to znaczy?",
    odp: "Że nie dostał adresu od serwera DHCP i nadał go sobie sam – trzeba sprawdzić kabel, Wi-Fi i router.",
    u: ["<b>Maska podsieci</b> – która część adresu IP wskazuje sieć, a która urządzenie (najczęściej 255.255.255.0).",
      "Liczba urządzeń w sieci: <b>2<sup>(32 − prefiks)</sup> − 2</b> (odejmujemy adres sieci i rozgłoszeniowy).",
      "Adres <b>169.254.x.x</b> (APIPA) komputer nadaje sobie sam, gdy nie dostanie adresu z DHCP – sprawdź połączenie i router.",
      "Dane poza sieć lokalną idą do <b>bramy domyślnej</b>; w sieci lokalnej urządzenia rozpoznajemy po <b>MAC</b>.",
      "Naprawa połączenia – od najprostszych kroków: <b>sprawdź połączenie → sprawdź adres → odnów adres → zgłoś awarię</b>."]
  });

  /* ---------- Internet i usługi ---------- */
  dop("siec-internet", 1, {
    u: ["IPv4 to <b>4 bajty po 8 bitów</b>. Wartość bajtu = suma wag bitów-jedynek. Liczba większa niż <b>255</b> się nie mieści – 192.168.1.256 jest niepoprawny.",
      "IPv4: ok. <b>4,3 mld</b> adresów i zaczyna ich brakować; IPv6: 128 bitów."],
    n: ["Każda z czterech liczb adresu IPv4 to jeden bajt, czyli osiem bitów, więc może mieć wartość od 0 do 255. Dlatego adres 192.168.1.256 jest niepoprawny – 256 nie mieści się w bajcie. Wartość bajtu liczymy jako sumę wag tych bitów, które są jedynkami. Adresów IPv4 jest około 4,3 miliarda i zaczyna ich brakować, dlatego powstał IPv6 ze 128 bitami."],
    sl: "bajt|255|256|poprawn|waga|wag|4,3"
  });
  dop("siec-internet", 3, {
    u: ["<b>nslookup</b> najpierw pokazuje serwer DNS, który odpowiada (u nas <b>dns1.edu.lublin.eu</b>, 10.8.2.22), a potem adresy IP szukanej domeny."],
    n: ["Polecenie nslookup najpierw wypisuje serwer DNS, który odpowiada – w naszej szkole to dns1.edu.lublin.eu – a dopiero potem adresy IP szukanej domeny. Dokładnie to robi komputer, gdy wpisujemy adres strony."],
    sl: "nslookup|dns1|lublin"
  });
  dop("siec-internet", 4, {
    u: ["DHCP w czterech krokach (<b>DORA</b>): <b>D</b>iscover, <b>O</b>ffer, <b>R</b>equest, <b>A</b>cknowledge.",
      "Brama musi leżeć w tej samej podsieci co komputer – przy masce 255.255.255.0 <b>trzy pierwsze liczby</b> adresu są identyczne.",
      "<b>ipconfig /all</b> pokazuje też adres serwera DNS."],
    n: ["DHCP działa w czterech krokach, które pamiętamy jako DORA: komputer wysyła Discover, serwer odpowiada Offer, komputer prosi Request, a serwer potwierdza Acknowledge. Brama domyślna musi leżeć w tej samej podsieci co komputer. Przy masce 255.255.255.0 oznacza to, że trzy pierwsze liczby adresu są takie same."],
    sl: "dora|discover|offer|podsieć|trzy pierwsze"
  });
  dop("siec-internet", 5, {
    u: ["<b>HTTP</b> nie szyfruje, <b>HTTPS</b> szyfruje. <b>Kłódka</b> oznacza tylko szyfrowanie połączenia, a nie uczciwość strony.",
      "Kto za co odpowiada: <b>DNS</b> – nazwy → adresy; <b>DHCP</b> – rozdaje adresy; <b>HTTP</b> – strony; <b>FTP</b> – pliki; <b>SMTP</b> – poczta.",
      "URL składa się z <b>protokołu</b>, nazwy <b>domeny</b> i <b>ścieżki</b> do zasobu."],
    n: ["HTTP nie szyfruje danych, a HTTPS szyfruje. Kłódka w przeglądarce oznacza wyłącznie, że połączenie jest szyfrowane – nie gwarantuje, że strona jest uczciwa. Zapamiętajcie, kto za co odpowiada: DNS zamienia nazwy na adresy, DHCP rozdaje adresy, HTTP przenosi strony, FTP pliki, a SMTP wysyła pocztę."],
    sl: "kłódk|https|http|smtp|ftp|dhcp|dns"
  });
  dop("siec-internet", 6, {
    u: ["Diagnozę zaczynasz od siebie: <b>komputer → router → Internet (IP) → DNS (nazwa)</b>. Zawężasz do tego, co <b>nie zostało potwierdzone</b>.",
      "Brama jest blisko, więc odpowiada w kilka ms; im dalej serwer, tym dłuższy czas."],
    n: ["Diagnozę zaczynamy od własnego komputera i idziemy dalej: router, Internet po adresie IP, a na końcu nazwa, czyli DNS. Każdy udany ping zawęża podejrzenia. Czas odpowiedzi zależy od odległości – brama jest blisko, więc odpowiada w kilka milisekund, a dalekie serwery potrzebują więcej czasu."],
    sl: "diagnoz|zawęż|czas|ms|odległość"
  });
  dop("siec-internet", 7, {
    u: ["Skok bez odpowiedzi (<b>*</b>) nie znaczy awarii – pakiety przez niego przeszły. Ostatni skok to <b>serwer docelowy</b>; trasy mogą się różnić o ±1.",
      "Narzędzia: <b>ping</b> – odpowiedź i czas, <b>tracert</b> – trasa, <b>nslookup</b> – DNS, <b>ipconfig</b> – konfiguracja karty, <b>getmac</b> – adres MAC.",
      "Droga danych: komputer → przełącznik → router (brama) → kolejne routery → serwer; odpowiedź wraca podobną trasą."],
    n: ["W wyniku tracert skok z gwiazdkami nie oznacza awarii – ten router po prostu nie odpowiedział, ale pakiety przez niego przeszły. Ostatni skok to serwer docelowy. Trasy bywają nieco różne, więc liczy się wynik z dokładnością do jednego skoku. Przypomnijmy narzędzia: ping sprawdza odpowiedź i czas, tracert pokazuje trasę, nslookup odpytuje DNS, ipconfig pokazuje konfigurację karty, a getmac – adres MAC."],
    sl: "gwiazdk|skok|trasa|getmac|narzędzi"
  });
})();
