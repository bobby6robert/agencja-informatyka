/* ESCAPE ROOM „Czarny Kruk” – pokoje i silnik (escape.js ładuje escape/pokojN.html?s=<ziarno>).
   Każda drużyna dostaje inne dane (ziarno = gra + drużyna). Żadna rola sama nie zna odpowiedzi: Technik widzi system,
   a Analityk, Zwiadowca i Łącznościowiec mają po jednym brakującym kawałku. Kolejne błędy w kroku kosztują coraz więcej. */
(function () {
  "use strict";
  function rng(seed) {
    let a = seed >>> 0;
    const f = () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const r = {
      int: (x, y) => x + Math.floor(f() * (y - x + 1)),
      mix: (l) => { const o = l.slice(); for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; },
      pick: (l) => l[Math.floor(f() * l.length)],
    };
    return r;
  }
  /* kody pokoi 1–4 (po 3 cyfry) – te same liczy escape.js do paska „Kody” */
  window.ESC_KODY = (seed) => { const r = rng((seed >>> 0) + 99); return [0, 1, 2, 3].map(() => [r.int(1, 9), r.int(0, 9), r.int(1, 9)].join(" ")); };
  if (!document.getElementById("esc-pokoj")) return;

  const NR = +document.getElementById("esc-pokoj").dataset.nr;
  const q = new URLSearchParams(location.search), SEED = q.get("s") != null ? (+q.get("s") >>> 0) : (Math.random() * 4294967296) >>> 0;
  const KODY = window.ESC_KODY(SEED);
  const note = (tytul, punkty) => `<div class="note">${tytul}:<br>${punkty.map((p) => "• " + p).join("<br>")}</div>`;
  const okno = (tytul, tresc) => `<div class="win"><div class="wt"><span>${tytul}</span><span>— □ ✕</span></div><div class="wb">${tresc}</div></div>`;
  const tabela = (naglowki, wiersze) => `<table><tr>${naglowki.map((n) => `<th>${n}</th>`).join("")}</tr>${wiersze.map((w) => `<tr>${w.map((k) => `<td>${k}</td>`).join("")}</tr>`).join("")}</table>`;
  const opcje = (l) => l.map((o) => `<button class="opt" data-w="${o[0]}">${o[1]}</button>`).join("");
  const lista = (wiersze, wybory) => tabela(["Pozycja", "Wybór"], wiersze.map((w, i) => [w, `<select data-s="${i}"><option value="">—</option>${wybory.map((o) => `<option value="${o[0]}">${o[1]}</option>`).join("")}</select>`])) + `<p><button data-zatw>Zatwierdź</button></p>`;

  /* ---------- pokoje: każdy krok to funkcja (r) → { t: ekran Technika, ok, A, Z, L, hint, brawo } ---------- */
  const POKOJE = [
    { nazwa: "Systemy operacyjne", odprawa: "Wróg wgrał na serwer jednostki program-szpiega i zaciera ślady. <b>Technik ma dostęp do systemu, ale sam nic nie rozstrzygnie</b> – każdy z pozostałych ma inny kawałek informacji. Piszcie na czacie 💬.", kroki: [
      { n: "Znajdź dziennik", f: (r) => {
        const d = r.int(9, 18), [fol, inny] = r.mix(["Łączność", "Dowództwo", "Zwiad", "Archiwum"]);
        const P = [["ok", fol, `log_${d}.txt`, d, "3 KB"], ["a", fol, `log_${d - 1}.txt`, d - 1, "2 KB"], ["b", fol, `log_${d}.exe`, d, "84 KB"], ["c", inny, `log_${d}.txt`, d, "3 KB"], ["e", fol, `kopia_log_${d}.txt`, d, "3 KB"], ["g", inny, `log_${d + 1}.txt`, d + 1, "1 KB"]];
        return { t: okno("📂 Eksplorator plików – który to dziennik?", tabela(["Folder", "Plik", "Data", "Rozmiar"], r.mix(P).map((p) => [p[1], `<button data-w="${p[0]}">${p[2]}</button>`, p[3] + ".12", p[4]]))), ok: "ok",
          A: note("AKTA SPRAWY", ["Dziennik to zwykły <b>plik tekstowy</b>, mały.", "Nazwa zaczyna się od „log” – pliki „kopia” to podróbki.", "Nie znam ani daty, ani folderu."]),
          Z: note("RAPORT Z TERENU", [`Wróg pracował przy komputerze działu <b>${fol}</b>.`, "Pliki z innych folderów to przynęta.", "Nie wiem, z którego dnia jest dziennik."]),
          L: note("📻 NASŁUCH", [`„Spotkanie, o którym mowa w dzienniku, było <b>${d} grudnia</b>. Szukamy zapisu z tego dnia.”`]),
          hint: "Potrzebne są trzy informacje naraz: folder (Zwiadowca), dzień (Łącznościowiec) i rodzaj pliku (Analityk).", brawo: "Dziennik otwarty." };
      } },
      { n: "Konto włamywacza", f: (r) => {
        const swoje = r.mix(["admin", "sierzant", "kapral", "dyzurny", "serwis"]).slice(0, 3), obce = r.mix(["kruk_tmp", "test01", "gosc2", "backup_x", "temp_adm"]).slice(0, 3);
        const prawa = { [obce[0]]: [1, 1, 1], [obce[1]]: [1, 1, 0], [obce[2]]: [1, 0, 1] };
        swoje.forEach((s, i) => { prawa[s] = i === 0 ? [1, 1, 1] : [1, r.int(0, 1), 0]; });
        const t = (x) => (x ? "✔" : "✘");
        return { t: okno("🔐 Uprawnienia do serwera – wskaż konto włamywacza", tabela(["Konto", "Odczyt", "Zapis", "Wykonywanie"], r.mix(swoje.concat(obce)).map((k) => [`<button data-w="${k}">${k}</button>`, ...prawa[k].map(t)]))), ok: obce[0],
          A: note("KARTA KADR – konta jednostki", swoje.map((s) => `<b>${s}</b>`).concat(["Każde inne konto jest obce. Nie wiem, co zrobił włamywacz."])),
          Z: note("OBSERWACJA ZWIADOWCY", ["Na serwerze pojawił się <b>nowy plik</b> – ktoś go tam zapisał."]),
          L: note("📻 RADIO · CERT", ["„Ten nowy plik został też <b>uruchomiony</b> z tego samego konta.”"]),
          hint: "Konto musi być obce (Analityk) i mieć dwa konkretne uprawnienia (Zwiadowca + Łącznościowiec).", brawo: "Konto włamywacza zablokowane." };
      } },
      { n: "Zatrzymaj proces", f: (r) => {
        const [cel, inny] = r.mix([["svch0st.exe", "usługi systemowe (svchost)"], ["expl0rer.exe", "pulpit i pliki (explorer)"], ["chr0me.exe", "przeglądarkę (chrome)"]]);
        const prog = r.pick([30, 40]);
        const P = [[cel[0], prog + r.int(5, 20), "ok"], [inny[0], prog + r.int(3, 15), "a"], [cel[0].replace("0", "o"), prog + r.int(2, 9), "b"], [cel[0].replace(".exe", "_.exe"), r.int(1, 6), "c"], ["notepad.exe", r.int(0, 2), "d"]];
        return { t: okno("📊 Menedżer zadań", tabela(["Proces", "PID", "CPU", ""], r.mix(P).map((p) => [p[0], r.int(1100, 9800), p[1] + "%", `<button data-w="${p[2]}">Zakończ</button>`]))), ok: "ok",
          A: note("PORADNIK ANALITYKA", ["Podróbka udaje znany program, ale w nazwie ma <b>cyfrę zamiast litery</b>.", "Prawdziwe procesy mogą chwilowo zużywać dużo procesora."]),
          Z: note("OBSERWACJA ZWIADOWCY", [`Wentylator ryczy: szpieg zużywa <b>ponad ${prog}%</b> procesora.`]),
          L: note("📻 RADIO · CERT", [`„Szpieg podszywa się pod <b>${cel[1]}</b>.”`]),
          hint: "Cyfra w nazwie, duże zużycie procesora i właściwy udawany program – każdą z tych rzeczy wie ktoś inny.", brawo: "Proces wroga zatrzymany." };
      } },
    ] },
    { nazwa: "Bezpieczeństwo", odprawa: "Wróg zna nasze słabe punkty: hasło, otwarte porty i pocztę. <b>Technik klika</b>, ale zasady są rozdzielone między pozostałych. Piszcie krótko – czat to Morse.", kroki: [
      { n: "Nowe hasło", f: (r) => {
        const dl = r.pick([12, 14]), slowo = r.pick(["Kruk", "Orzel", "Bastion", "Alfa"]), rok = r.int(2003, 2012);
        const a = r.pick(["Zebra", "Komin", "Wulkan", "Parasol"]), b = r.pick(["Mgla", "Lampa", "Tygrys", "Narty"]), c = r.pick(["!", "@", "#", "%"]);
        const dobre = `${a}${c}${b}-${r.int(31, 98)}-ryz`;
        const P = [["ok", dobre.length >= dl ? dobre : dobre + "owy"], ["a", `${slowo}${c}${a}-${b}-57x`], ["b", `${a}${c}${b}-${rok}-kot`], ["c", `${a}${c}${r.int(11, 99)}`], ["d", `${a}${b}szafa${r.int(100, 999)}okno`]];
        return { t: okno("🔑 Zmiana hasła konta admin", opcje(r.mix(P))), ok: "ok",
          A: note("REGULAMIN HASEŁ (część 1)", [`co najmniej <b>${dl} znaków</b>`, "nie wiem nic o znakach ani o zakazanych słowach – zapytajcie innych"]),
          Z: note("OBSERWACJA ZWIADOWCY", [`Wróg wie o nas: słowo <b>${slowo}</b> i rok <b>${rok}</b>. Hasło nie może ich zawierać.`]),
          L: note("📻 RADIO · CERT", ["„Muszą być: wielka i mała litera, cyfra oraz <b>znak specjalny inny niż sam myślnik</b>.”"]),
          hint: "Sprawdźcie każde hasło trzema zasadami: długość, zakazane słowa i rodzaje znaków.", brawo: "Hasło spełnia wszystkie zasady." };
      } },
      { n: "Zapora sieciowa", f: (r) => {
        const usl = { 22: "SSH", 25: "poczta SMTP", 80: "HTTP", 443: "HTTPS", 445: "pliki SMB", 3389: "pulpit zdalny", 4444: "nieznana", 8081: "nieznana" };
        const potrz = r.mix([22, 25, 80, 443]).slice(0, 2), zle = r.mix([3389, 4444, 8081, 445]), atak = [zle[0], zle[1]];
        const porty = potrz.concat(zle.slice(0, 3)).sort((x, y) => x - y);
        return { t: okno("🧱 Zapora – które porty zablokować z zewnątrz?", tabela(["Port", "Usługa", "Zablokuj"], porty.map((p) => [p, usl[p], `<input type="checkbox" data-c="${p}">`])) + "<p><button data-zatw>Zastosuj reguły</button></p>"), ok: atak.slice().sort((x, y) => x - y).join(),
          A: note("USŁUGI JEDNOSTKI", potrz.map((p) => `port <b>${p}</b> – potrzebny, nie wolno blokować`).concat(["reszta jest nieużywana"])),
          Z: note("DZIENNIK ZAPORY", [`próby z obcych adresów na porty: <b>${r.mix(atak.concat(potrz[0])).join(", ")}</b>`]),
          L: note("📻 RADIO · Dowództwo", ["„Dziś blokujemy tylko to, co jest <b>atakowane i nam niepotrzebne</b>. Nic więcej.”"]),
          hint: "Z listy atakowanych (Zwiadowca) usuńcie potrzebne (Analityk).", brawo: "Zapora ustawiona." };
      } },
      { n: "Fałszywy e-mail", f: (r) => {
        const dom = r.pick(["jednostka.mil.pl", "baza.mil.pl", "sztab.mil.pl"]), [naz, kon] = dom.split(".mil.");
        const f1 = `${naz}-mil.${kon}`, f2 = `${naz}.mi1.${kon}`, rzecz = r.pick(["hasło", "kod z SMS-a", "numer PESEL"]);
        const M = [["ok", `pomoc@${f1}`, "PILNE: konto zostanie zablokowane", `Prześlij dziś ${rzecz}, inaczej stracisz dostęp.`], ["a", `biuro@${f2}`, "Nowy katalog mundurów", "Zapraszamy do oglądania naszej oferty."],
          ["b", `sierzant@${dom}`, "PILNE: zbiórka o 7:00", "Stawić się punktualnie. Nie odpisujcie."], ["c", `informatyk@${dom}`, "Zmiana haseł w piątek", `Hasło zmienicie samodzielnie. Nigdy nie wysyłajcie go mailem.`]];
        return { t: okno("✉ Skrzynka – który mail zgłosić do CERT jako atak?", r.mix(M).map((m) => `<div class="mail"><b>${m[2]}</b><span class="small">Od: ${m[1]}</span><br>${m[3]}<br><button data-w="${m[0]}">Zgłoś jako atak</button></div>`).join("")), ok: "ok",
          A: note("JAK WYGLĄDA ATAK", ["prosi o coś tajnego (hasło, kod, dane)", "sam pośpiech to za mało – nasi też piszą „pilne”"]),
          Z: note("ROZPOZNANIE", [`prawdziwa domena to dokładnie <b>${dom}</b>`, "wróg zmienia jeden znak albo dodaje myślnik"]),
          L: note("📻 RADIO · Sztab", ["„Zwykłych reklam nie zgłaszamy, choćby nadawca był dziwny. Interesuje nas tylko ten, kto chce nas <b>okraść z danych</b>.”"]),
          hint: "Potrzebne oba warunki: obca domena i prośba o tajne dane.", brawo: "Atak zgłoszony." };
      } },
    ] },
    { nazwa: "Budowa sieci", odprawa: "Sabotaż uszkodził sieć w bazie. Znajdźcie zepsute urządzenie, dobierzcie kable i układ sieci. <b>Technik klika</b>, fakty mają inni.", kroki: [
      { n: "Które urządzenie padło?", f: (r) => {
        const S = r.pick([
          { ok: "switch", z: "Komputery na kablach <b>nie widzą się nawzajem</b> ani drukarki.", l: "Telefony po Wi-Fi mają Internet bez przeszkód." },
          { ok: "router", z: "Komputery w sali <b>widzą się i drukują</b>.", l: "Nikt nie ma Internetu, a u operatora linia do naszego modemu działa." },
          { ok: "ap", z: "Komputery na kablach <b>mają Internet i drukują</b>.", l: "Telefony w ogóle nie widzą naszej sieci bezprzewodowej." },
          { ok: "modem", z: "Komputery w sali <b>widzą się i drukują</b>, ale bez Internetu.", l: "Operator: urządzenie na końcu jego linii nie odpowiada." }]);
        return { t: okno("🗺 Schemat bazy – które urządzenie wymienić?", "<p>operator ⇄ modem ⇄ router ⇄ przełącznik ⇄ komputery i drukarka<br>router ⇄ punkt dostępowy ⇄ telefony</p>" + opcje(r.mix([["modem", "Modem"], ["router", "Router"], ["switch", "Przełącznik"], ["ap", "Punkt dostępowy"]]))), ok: S.ok,
          A: note("KARTOTEKA", ["<b>Modem</b> – łączy z linią operatora.", "<b>Router</b> – łączy naszą sieć z Internetem.", "<b>Przełącznik</b> – łączy kablami urządzenia w sali.", "<b>Punkt dostępowy</b> – daje Wi-Fi."]),
          Z: note("OBSERWACJA ZWIADOWCY", [S.z]), L: note("📻 RADIO · Dyżurny", [`„${S.l}”`]),
          hint: "Połączcie to, co działa, z tym, co nie działa – dwa różne meldunki.", brawo: "Urządzenie wymienione." };
      } },
      { n: "Dobierz medium", f: (r) => {
        const d1 = r.int(15, 80), d2 = r.int(220, 600), miejsce = r.pick(["Magazyn", "Hangar", "Garaż"]);
        const W = r.mix([[`Serwerownia ↔ sala łączności`, "utp"], [`Budynek A ↔ budynek B`, "fib"], [`${miejsce} (skanery w ruchu)`, "wifi"]]);
        return { t: okno("🔌 Plan okablowania", lista(W.map((w) => w[0]), [["utp", "Skrętka UTP"], ["fib", "Światłowód"], ["wifi", "Wi-Fi"]])), ok: W.map((w) => w[1]).join(),
          A: note("PARAMETRY MEDIÓW", ["<b>Skrętka</b>: do 100 m, tania, czuła na zakłócenia.", "<b>Światłowód</b>: kilometry, odporny na zakłócenia, droższy.", "<b>Wi-Fi</b>: bez kabla, kilkadziesiąt metrów."]),
          Z: note("POMIARY ZWIADOWCY", [`Serwerownia ↔ sala łączności: <b>${d1} m</b>, w budynku.`, `Budynek A ↔ budynek B: <b>${d2} m</b>, obok generatorów.`]),
          L: note("📻 RADIO · Dowództwo", [`„${miejsce}: ludzie chodzą ze skanerami, kabla ciągnąć nie wolno. Gdzie wystarczy tańsze rozwiązanie, bierzemy tańsze.”`]),
          hint: "Odległości ma Zwiadowca, parametry Analityk, zasady Łącznościowiec.", brawo: "Plan zatwierdzony." };
      } },
      { n: "Topologia", f: (r) => {
        const S = r.pick([
          { ok: "gwi", l: "Sieć ma działać, gdy padnie dowolny jeden komputer albo jego kabel.", z: "Dostaliśmy nowy przełącznik i dużo krótkich kabli." },
          { ok: "mag", l: "Sieć jest tymczasowa – ma być najtańsza, przerwy przeżyjemy.", z: "Mamy tylko jeden długi przewód i żadnego urządzenia centralnego." },
          { ok: "pie", l: "Dane mają krążyć po kolei od komputera do komputera, zawsze w jedną stronę.", z: "Nie ma przełącznika, ale każdy komputer ma dwie karty i kabel do sąsiada." }]);
        return { t: okno("🕸 Wybór topologii", opcje(r.mix([["mag", "Układ 1: PC1──PC2──PC3──PC4 na jednym wspólnym przewodzie"], ["pie", "Układ 2: zamknięta pętla PC1 → PC2 → PC3 → PC4 → PC1"], ["gwi", "Układ 3: każdy PC osobnym kablem do urządzenia w środku"]]))), ok: S.ok,
          A: note("NAZWY I CECHY", ["<b>Magistrala</b> – wspólny przewód; najmniej kabla.", "<b>Pierścień</b> – pętla, dane idą od sąsiada do sąsiada.", "<b>Gwiazda</b> – osobne łącze do środka; słaby punkt to środek."]),
          Z: note("SPRZĘT (Zwiadowca)", [S.z]), L: note("📻 RADIO · Sztab", [`„${S.l}”`]),
          hint: "Wymagania (Łącznościowiec) i sprzęt (Zwiadowca) muszą pasować do tego samego układu.", brawo: "Sieć zbudowana." };
      } },
    ] },
    { nazwa: "IP i DNS", odprawa: "Nowa sala potrzebuje adresów i nazw. <b>Technik klika</b>, numery sieci i zasady mają inni.", kroki: [
      { n: "Adres IP", f: (r) => {
        const n = r.int(2, 60), inna = n + r.int(1, 9), srv = r.int(5, 20), wolny = r.int(31, 90);
        const P = [["ok", `192.168.${n}.${wolny}`], ["a", `192.168.${inna}.${wolny}`], ["b", `192.168.${n}.${r.int(256, 299)}`], ["c", `192.168.${n}.1`], ["d", `192.168.${n}.${srv}`]];
        return { t: okno("💻 Nowy komputer – wybierz adres IP", opcje(r.mix(P))), ok: "ok",
          A: note("ZASADY ADRESÓW", ["maska 255.255.255.0: trzy pierwsze liczby to sieć", "ostatnia liczba: od 1 do 254", "adres nie może być zajęty"]),
          Z: note("ZAJĘTE ADRESY", [`router kończy się na <b>.1</b>`, `serwer plików kończy się na <b>.${srv}</b>`]),
          L: note("📻 RADIO · Dyżurny", [`„Sala jest w sieci <b>192.168.${n}</b>.”`]),
          hint: "Numer sieci zna Łącznościowiec, zajęte adresy Zwiadowca, zakres Analityk.", brawo: "Komputer jest w sieci." };
      } },
      { n: "Serwer DNS", f: (r) => {
        const n = r.int(2, 60), k = r.int(2, 9), pub = r.pick(["8.8.8.8", "1.1.1.1"]);
        const P = [["ok", `192.168.${n}.${k}`], ["a", `192.168.${n}.${k + 10}`], ["b", pub], ["c", `192.168.${n + 1}.${k}`], ["d", "0.0.0.0"]];
        return { t: okno("🌐 Nie otwiera się intranet jednostki – wpisz DNS", opcje(r.mix(P))), ok: "ok",
          A: note("DNS", ["zamienia nazwę na adres IP", "nazwy wewnętrzne zna tylko DNS jednostki, nie publiczny"]),
          Z: note("NAKLEJKA W SERWEROWNI", [`DNS jednostki: ostatnia liczba <b>${k}</b>`]),
          L: note("📻 RADIO · CERT", [`„Serwerownia stoi w sieci <b>192.168.${n}</b>.”`]),
          hint: "Złóżcie adres z dwóch części: sieć od Łącznościowca, końcówka od Zwiadowcy.", brawo: "Intranet działa." };
      } },
      { n: "Stały czy DHCP?", f: (r) => {
        const st = r.mix(["Serwer plików", "Drukarka sieciowa", "Kamera monitoringu", "Router"]).slice(0, 2), dh = r.mix(["Laptopy gości", "Telefony rekrutów", "Tablety na szkolenie", "Laptop wykładowcy z zewnątrz"]).slice(0, 2);
        const W = r.mix(st.map((x) => [x, "st"]).concat(dh.map((x) => [x, "dhcp"])));
        return { t: okno("⚙ Przydział adresów", lista(W.map((w) => w[0]), [["dhcp", "DHCP (automatycznie)"], ["st", "Adres stały"]])), ok: W.map((w) => w[1]).join(),
          A: note("DHCP I ADRES STAŁY", ["<b>DHCP</b> rozdaje adresy automatycznie – adres może się zmienić.", "<b>Stały</b> wpisuje się ręcznie – zawsze ten sam."]),
          Z: note("OBSERWACJA ZWIADOWCY", [`Inni muszą zawsze trafiać pod ten sam adres do: <b>${st.join("</b> i <b>")}</b>.`]),
          L: note("📻 RADIO · Sztab", [`„Urządzenia, które przychodzą i wychodzą (${dh.join(", ").toLowerCase()}), nie dostają adresów na stałe.”`]),
          hint: "Co musi mieć zawsze ten sam adres (Zwiadowca), a co się zmienia (Łącznościowiec)?", brawo: "Adresy przydzielone." };
      } },
    ] },
    { nazwa: "Diagnostyka i finał", odprawa: "Ostatni pokój: zdiagnozujcie awarię i otwórzcie sejf. <b>Technik klika</b>, reszta wie, jak czytać wyniki.", kroki: [
      { n: "Znajdź awarię", f: (r) => {
        const U = [["kabel", "karta nie ma żadnego połączenia („Nośnik odłączony”)"], ["dhcp", "adres komputera zaczyna się od 169.254"], ["brama", "brama domyślna ma inne trzy pierwsze liczby niż komputer"], ["dns", "ping po adresie IP działa, po nazwie nie"], ["lacze", "ping do bramy działa, ale do 8.8.8.8 już nie"]];
        const u = r.pick(U)[0], kody = r.mix(["K-17", "K-24", "K-38", "K-52", "K-69"]), N = { kabel: "brak połączenia fizycznego", dhcp: "brak adresu z DHCP", brama: "zła brama domyślna", dns: "nie działa DNS", lacze: "router bez Internetu" };
        return { sym: { typ: "sym", usterka: u, net: [r.int(2, 200), r.int(20, 220)] }, t: okno("🔍 Badanie sieci – potem wyślij kod usterki", '<div data-sym></div><p>Kod zgłoszenia:</p>' + kody.slice().sort().map((k) => `<button data-w="${k}">${k}</button>`).join(" ")), ok: kody[U.findIndex((x) => x[0] === u)],
          A: note("JAK CZYTAĆ WYNIKI", U.map((x) => `${x[1]} → <b>${N[x[0]]}</b>`)),
          Z: note("RADA ZWIADOWCY", ["każ Technikowi sprawdzić po kolei: ipconfig, ping do bramy, ping 8.8.8.8, ping nazwa-strony", "niech Ci opisze, co zobaczył"]),
          L: note("📻 KODY ZGŁOSZEŃ", r.mix(U.map((x, i) => `${N[x[0]]} → <b>${kody[i]}</b>`))),
          hint: "Technik bada, Analityk mówi, co znaczy wynik, Łącznościowiec podaje kod.", brawo: "Diagnoza trafna." };
      } },
      { n: "Polecenia", f: (r) => {
        const C = { ping: "Sprawdź, czy serwer odpowiada", ipconfig: "Zobacz własny adres IP i bramę", tracert: "Zobacz, przez które routery idą dane", nslookup: "Sprawdź, jaki adres IP ma nazwa strony" };
        const W = r.mix(Object.keys(C));
        return { t: okno("⌨ Dopasuj polecenie do zadania", lista(W.map((k) => C[k]), r.mix(Object.keys(C)).map((k) => [k, k]))), ok: W.join(),
          A: note("POLECENIA (część A)", ["<b>ping</b> – wysyła pytanie „jesteś tam?” i mierzy czas", "<b>ipconfig</b> – ustawienia karty tego komputera"]),
          Z: note("POLECENIA (część Z)", ["<b>tracert</b> – wypisuje kolejne przystanki po drodze", "<b>nslookup</b> – pyta serwer nazw"]),
          L: note("📻 RADIO · Sztab", ["„Każde polecenie pasuje do dokładnie jednego zadania.”"]),
          hint: "Analityk i Zwiadowca znają po dwa polecenia.", brawo: "Polecenia dopasowane." };
      } },
      { n: "Sejf (finał)", f: (r) => {
        const poz = r.pick([[0, "pierwsza"], [1, "środkowa"], [2, "ostatnia"]]), wstecz = r.pick([true, false]), plus = r.pick([0, 1, 2]);
        const c = KODY.map((k) => +k.split(" ")[poz[0]]); if (wstecz) c.reverse();
        return { kod: c.map((x) => (x + plus) % 10).join(""), t: okno("🔐 Sejf z aktami", '<p>Wpisz 4-cyfrowy kod.</p><input data-kod maxlength="4" size="6" inputmode="numeric" placeholder="????"> <button data-zatw>Otwórz sejf</button>'),
          A: note("NOTATKA SZYFRANTA", [`z każdego kodu pokoju bierze się cyfrę: <b>${poz[1]}</b>`, "kody pokoi są na górze ekranu (🔑 Kody)"]),
          Z: note("OBSERWACJA ZWIADOWCY", [`cyfry wpisuje się od pokoju <b>${wstecz ? "4 do 1" : "1 do 4"}</b>`]),
          L: note("📻 RADIO · Sztab", [plus ? `„Do każdej cyfry dodajcie <b>${plus}</b> (po 9 jest 0).”` : "„Cyfr niczym nie zmieniajcie.”"]),
          hint: "Która cyfra (Analityk), w jakiej kolejności (Zwiadowca) i czy coś dodać (Łącznościowiec).", brawo: "SEJF OTWARTY! Operacja „Czarny Kruk” zakończona." };
      } },
    ] },
  ];

  /* ---------- silnik pokoju ---------- */
  const P = POKOJE[NR - 1], $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
  const ROLES = ["T", "A", "Z", "L"], ETYK = ["💻 Technik", "📁 Analityk", "🔭 Zwiadowca", "📻 Łącznościowiec"];
  let OK = ROLES.slice(), ACT = "T", krok = 1, gotowe = false, aktor = true, blokadaDo = 0, zmiana = 0;
  const bledy = [0, 0, 0], kroki = P.kroki.map((k, i) => k.f(rng(SEED + NR * 1000 + i * 37)));
  const wyslij = (o) => { try { parent.postMessage(Object.assign({ esc: 1 }, o), "*"); } catch (e) {} };
  document.body.innerHTML = `<main><div class="card"><h2>Odprawa · Pułkownik Braniewski</h2><p>${P.odprawa}</p></div>
    <div class="steps">${P.kroki.map((k, i) => `<span data-st="${i + 1}">${"①②③"[i]} ${k.n}</span>`).join("")}</div>
    <div class="tabs">${ETYK.map((e, i) => `<button data-r="${ROLES[i]}">${e}</button>`).join("")}</div>
    <div id="scena"></div><div class="msg" id="msg"></div><div class="code">${P.kroki.map(() => "<span>?</span>").join("")}</div>
    <button id="hint">💡 Podpowiedź (−20 pkt)</button></main>`;
  const msg = (kl, t) => { $("#msg").innerHTML = `<span class="${kl}">${t}</span>`; };

  function rola(r) {
    if (!OK.includes(r)) r = OK.includes(ACT) ? ACT : OK[0];
    ACT = r;
    $$(".tabs button").forEach((b) => b.classList.toggle("on", b.dataset.r === r));
    $$(".role").forEach((e) => e.classList.toggle("show", e.dataset.rola === r));
  }
  function pokaz(n) {
    krok = n; gotowe = false; clearTimeout(zmiana);
    $$("[data-st]").forEach((s) => { s.className = +s.dataset.st < n ? "done" : +s.dataset.st === n ? "cur" : ""; });
    const K = kroki[n - 1]; if (!K) return;
    $("#scena").innerHTML = `<div class="role" data-rola="T">${K.t}</div><div class="role" data-rola="A">${K.A}</div><div class="role" data-rola="Z">${K.Z}</div><div class="role" data-rola="L">${K.L}</div>`;
    const sym = $("[data-sym]");
    if (sym && window.SYMSIECI) { const stan = {}; sym.innerHTML = window.SYMSIECI.html(K.sym, stan); window.SYMSIECI.zdarzenia(sym, K.sym, stan, () => false); }
    $("#msg").innerHTML = ""; rola(ACT);
  }
  function dobrze() {
    gotowe = true;
    const n = krok, cyfra = NR < 5 ? KODY[NR - 1].split(" ")[n - 1] : "★";
    $$(".code span")[n - 1].textContent = cyfra;
    msg("ok", `✔ ${kroki[n - 1].brawo}${NR < 5 ? ` Cyfra kodu: ${cyfra}` : ""}`);
    wyslij({ t: "krok", n });
    if (n < 3) zmiana = setTimeout(() => pokaz(n + 1), 1500);
    else $$("[data-st]").forEach((s) => { s.className = "done"; });
  }
  function zle() {
    const w = ++bledy[krok - 1], p = 10 * w, s = w > 1 ? Math.min(45, 15 * (w - 1)) : 0;
    blokadaDo = Date.now() + s * 1000;
    msg("bad", `✘ To nie to. −${p} pkt (każdy kolejny błąd kosztuje więcej).${s ? ` Zabezpieczenie: następna próba za ${s} s – naradźcie się.` : ""}`);
    wyslij({ t: "blad", p, ile: w });
  }
  function sprawdz(odp) {
    if (!aktor || gotowe) return;
    if (Date.now() < blokadaDo) return msg("bad", `⏳ Jeszcze ${Math.ceil((blokadaDo - Date.now()) / 1000)} s. Naradźcie się na czacie.`);
    const K = kroki[krok - 1];
    if (odp === (K.kod != null ? K.kod : K.ok)) dobrze(); else zle();
  }
  document.addEventListener("click", (e) => {
    const r = e.target.closest("[data-r]"); if (r) return rola(r.dataset.r);
    const w = e.target.closest("[data-w]"); if (w && w.closest('[data-rola="T"]')) return sprawdz(w.dataset.w);
    if (e.target.closest("[data-zatw]")) {
      const kod = $("[data-kod]"), sel = $$("[data-s]"), ch = $$("[data-c]");
      if (kod) return sprawdz(kod.value.trim());
      if (sel.length) return sel.some((s) => !s.value) ? msg("bad", "Uzupełnij wszystkie pozycje.") : sprawdz(sel.map((s) => s.value).join());
      return sprawdz(ch.filter((c) => c.checked).map((c) => +c.dataset.c).sort((a, b) => a - b).join());
    }
    if (e.target.closest("#hint") && aktor && !gotowe) { msg("ok", "💡 " + kroki[krok - 1].hint); wyslij({ t: "podp", p: 20 }); }
  });
  addEventListener("message", (ev) => {
    const m = ev.data; if (!m || !m.esc) return;
    if (m.t === "ustaw") {
      OK = m.role && m.role.length ? m.role : ROLES.slice(); aktor = !!m.aktor;
      $$(".tabs button").forEach((b) => { b.style.display = OK.includes(b.dataset.r) ? "" : "none"; });
      document.body.classList.toggle("obs", !aktor); $("#hint").style.display = aktor ? "" : "none";
      if (m.krok && m.krok !== krok) { ACT = OK[0]; pokaz(m.krok); } else rola(OK[0]);
    } else if (m.t === "idz" && m.krok !== krok) pokaz(m.krok);
  });
  pokaz(1);
  wyslij({ t: "gotowy" });
})();
