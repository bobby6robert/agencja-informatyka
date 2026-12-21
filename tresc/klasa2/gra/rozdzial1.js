/* FABUŁA I ZADANIA – klasa 2, rozdział 1. Tworzenie treści internetowych.
   Godziny: temat 1 (HTML i CSS) – 3, temat 2 (Mobirise) – 2, temat 3 (publikowanie treści) – 2; potem kartkówka i sprawdzian.
   Dialogi są wspólne dla wszystkich klimatów – nazwy podstawia się z tokenów {szef} {pomocnik} {wrog} {agencja} {dowod}. */
(function () {
  const F = window.FABULA;
  const W = (linie) => ({ det: linie, szp: linie, fan: linie, woj: linie, kas: linie, mun: linie });

  F.rozdzialy.push({ nr: 1, nazwa: F.rozdzial, tajna: "c6" });

  /* Karty c1–c6 – te same numery co w klasie 1, więc działają odblokowania przedmiotów awatara. */
  Object.assign(F.karty, {
    c1: { t: { det: "Kod źródłowy podróbki" }, f: "Strona to zwykły plik tekstowy w języku HTML. W kodzie podróbki, w znaczniku <meta name=\"author\">, ktoś wpisał: B0." },
    c2: { t: { det: "Tabela z ofiarami" }, f: "Tabela HTML: <table>, wiersze <tr>, komórki <td> i nagłówki <th>. Na podrobionej stronie jest tabela „nagród”, która zbiera dane ludzi." },
    c3: { t: { det: "Arkusz stylów" }, f: "Plik style.css decyduje o wyglądzie wszystkich podstron. {wrog} skopiował kolory i czcionki {agencja} – stąd podróbka wygląda jak oryginał." },
    c4: { t: { det: "Adres publikacji" }, f: "Strona opublikowana w Mobirise dostaje adres w domenie mobirisesite.com. Podróbka ma adres różniący się od naszego jedną literą." },
    c5: { t: { det: "Nagranie z podcastu" }, f: "W podcaście „{agencja} – kulisy” głos szefa był nagrany z mocnym szumem tła i echem. To nie jest nasz podcast." },
    c6: { t: { det: "Ukryty komentarz" }, tajna: true,
      f: "W kodzie podróbki jest komentarz <!-- ... -->, którego nie widać na stronie: „Następny cel: baza danych {agencja}”." }
  });

  /* Zadania z pisaniem kodu (edytor.js). Każdy uczeń dostaje inne dane (gen), więc kod kolegi nie przejdzie testów. */
  const SKLEPY = ["Bursztyn", "Kometa", "Wiewiórka", "Latarnik", "Pingwin", "Jarzębina", "Orbita", "Kaktus", "Bocian", "Malina", "Sowa", "Żagiel", "Rakieta", "Paproć", "Borsuk", "Meteor", "Konwalia", "Ryś", "Fregata", "Dynamit"];
  const TOWARY = ["rowery", "słuchawki", "plecaki", "gry planszowe", "deskorolki", "zegarki", "namioty", "aparaty", "gitary", "lampki"];
  const MIASTA = ["Lublinie", "Gdańsku", "Toruniu", "Opolu", "Rzeszowie", "Kielcach", "Olsztynie", "Szczecinie", "Zamościu", "Płocku"];
  const dane = (r) => ({ s: "Sklep " + SKLEPY[r.int(0, SKLEPY.length - 1)], t: TOWARY[r.int(0, TOWARY.length - 1)], m: MIASTA[r.int(0, MIASTA.length - 1)], n: r.int(11, 98) });
  const czysty = (x) => String(x || "").replace(/\s+/g, " ").trim().toLowerCase().replace(/[.!]+$/, "");
  const jest = (re) => (d, k) => re.test(k);
  const tytulTo = (x) => (d, k) => /<title>[\s\S]*<\/title>/i.test(k) && czysty(d.title) === czysty(x);
  const akapit = (x) => (d, k) => /<\/p>/i.test(k) && [...d.querySelectorAll("p")].some((p) => czysty(p.textContent) === czysty(x));
  const meta = (nazwa, ok) => (d) => { const m = d.querySelector(`meta[name="${nazwa}" i]`); return !!m && ok(czysty(m.content)); };
  const SZKIELET = [
    ["Na początku jest <!DOCTYPE html>", jest(/^\s*<!doctype html>/i)],
    ["Całość obejmuje <html lang=\"pl\"> … </html>", jest(/<html[^>]*\blang\s*=\s*["']pl["'][\s\S]*<\/html>/i)],
    ["Jest część <head> … </head>", jest(/<head[\s>][\s\S]*<\/head>/i)],
    ["Po niej część <body> … </body>", jest(/<\/head>[\s\S]*<body[\s>][\s\S]*<\/body>/i)],
    ["W head jest <meta charset=\"UTF-8\">", jest(/<head[\s\S]*<meta\s+charset\s*=\s*["']?utf-8[\s\S]*<\/head>/i)]
  ];
  const strona = (tytul, tresc, wHead) => `<!DOCTYPE html>\n<html lang="pl">\n<head>\n  <meta charset="UTF-8">\n  <title>${tytul}</title>\n${wHead || ""}</head>\n<body>\n${tresc}\n</body>\n</html>`;
  const SCIAGA = [
    ["<p>tekst</p>", "Znacznik: otwarcie, treść, zamknięcie z ukośnikiem /. <p> to akapit."],
    ["<!DOCTYPE html>", "Pierwsza linia: to jest strona w HTML5."],
    ["<html lang=\"pl\"> … </html>", "Cała strona. lang=\"pl\" to atrybut: język polski."],
    ["<head> … </head>", "Informacje o stronie – nie widać ich w oknie."],
    ["<body> … </body>", "To, co widać na stronie. Idzie po head."],
    ["<meta charset=\"UTF-8\">", "Kodowanie – dzięki temu działają polskie znaki. W head, bez zamykania."],
    ["<title>Nazwa</title>", "Tytuł na karcie przeglądarki. W head."],
    ["<meta name=\"author\" content=\"Kto\">", "Autor strony. W head."],
    ["<meta name=\"description\" content=\"Opis\">", "Krótki opis dla wyszukiwarek. W head."],
    ["<b>tekst</b>", "Pogrubienie."],
    ["<!-- notatka -->", "Komentarz – nie widać go na stronie."]
  ];
  const K = (o) => Object.assign({ typ: "kod", zawsze: true, x: "", gen: null, sciaga: SCIAGA }, o);

  const ZADANIA_KODU = [
    K({ id: "kod-przepisz", nowe: {"t": "Znacznik i szkielet strony", "p": ["Strona to zwykły tekst. Znacznik mówi przeglądarce, czym jest dany kawałek: <p> otwiera akapit, </p> (z ukośnikiem) go zamyka.", "Każda strona ma dwie części: <head> – informacje, których nie widać (np. tytuł karty), i <body> – to, co widać."], "kod": "<html>\n<head>\n  <title>Mój klub</title>\n</head>\n<body>\n  <p>Cześć!</p>\n</body>\n</html>"}, sciagaOtwarta: true, q: "Przepisz szkielet strony", gen: (r) => { const x = dane(r), a = `Witamy! Sprzedajemy ${x.t} w ${x.m}.`; return {
        fab: `{pomocnik}: „Zacznij od szkieletu. Tak wygląda prawdziwa strona, którą podrobiono: ${x.s}.”`, wzor: strona(x.s, `  <p>${a}</p>`),
        testy: SZKIELET.concat([[`Tytuł karty to: ${x.s}`, tytulTo(x.s)], ["W body jest akapit <p> z tekstem ze wzoru", akapit(a)]]) }; },
      h: ["Przepisuj linia po linii. Tab robi wcięcie.", "Każdy znacznik zamykający ma ukośnik: </title>.", "Sprawdzaj listę pod edytorem – pokazuje, czego brakuje."],
      why: "DOCTYPE, html, head (informacje o stronie) i body (to, co widać) – ten szkielet ma każda strona." }),
    K({ id: "kod-uzupelnij", nowe: {"t": "Pierwsze linie strony", "p": ["<!DOCTYPE html> mówi: to jest nowoczesna strona. <html lang=\"pl\"> – strona jest po polsku. lang=\"pl\" to atrybut, czyli dodatkowa informacja w znaczniku.", "<meta charset=\"UTF-8\"> włącza polskie znaki. Ten znacznik nie ma zamknięcia."], "kod": "<!DOCTYPE html>\n<html lang=\"pl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Żółw</title>\n</head>\n<body>\n  <p>Zażółć gęślą jaźń.</p>\n</body>\n</html>"}, q: "Uzupełnij luki ___ w kodzie", gen: (r) => { const x = dane(r), a = `Nowa dostawa: ${x.t}, liczba sztuk: ${x.n}.`; return {
        fab: `W odzyskanej stronie (${x.s}) brakuje fragmentów. Tytuł ma brzmieć „${x.s}”, strona jest po polsku, a tekst akapitu to: „${a}”`,
        start: `<!DOCTYPE ___>\n<html lang="___">\n<head>\n  <meta charset="___">\n  <___>___</title>\n</head>\n<___>\n  <p>___</___>\n</body>\n</html>`,
        testy: SZKIELET.concat([[`Tytuł karty to: ${x.s}`, tytulTo(x.s)], [`Akapit: ${a}`, akapit(a)], ["Nie została żadna luka ___", (d, k) => !k.includes("___")]]) }; },
      h: ["Polski język to skrót pl.", "Polskie znaki zapewnia kodowanie UTF-8.", "To, co widać na stronie, jest w body."],
      why: "Znaczniki chodzą parami: otwierający <p> i zamykający </p>." }),
    K({ id: "kod-napraw", nowe: {"t": "Typowe błędy", "p": ["Zamknięcie bez ukośnika nie zamyka: <title>Sklep<title> to błąd, poprawnie <title>Sklep</title>.", "Przeglądarka nie zgłasza błędów – zgaduje. Dlatego każdy otwarty znacznik zamknij sam(a), także </p> i </body>."], "kod": "<body>\n  <p>Pierwszy akapit.</p>\n  <p>Drugi akapit.</p>\n</body>"}, q: "Podróbka się sypie – napraw błędy", gen: (r) => { const x = dane(r), a = `Promocja tylko dziś: ${x.t} -${x.n}%.`, b = `Odwiedź nas w ${x.m}.`; return {
        fab: `{wrog} spieszył się i zepsuł kod. Tytuł karty ma brzmieć „${x.s}”, a autorem strony ma być „${x.s}”, nie B0. Na stronie mają być dwa osobne akapity.`,
        start: `<!DOCTYPE htm>\n<html lang="pl">\n<head>\n  <meta charset="UTF-8">\n  <meta name="author" content="B0">\n  <title>${x.s}<title>\n</head>\n<body>\n  <p>${a}\n  <p>${b}<p>\n</html>`,
        testy: SZKIELET.concat([[`Tytuł karty to: ${x.s}`, tytulTo(x.s)], [`Autor (meta author) to: ${x.s}`, meta("author", (v) => v === czysty(x.s))],
          ["Dwa akapity, każdy zamknięty </p>", (d, k) => (k.match(/<p[\s>]/gi) || []).length === 2 && (k.match(/<\/p>/gi) || []).length === 2 && akapit(a)(d, k) && akapit(b)(d, k)]]) }; },
      h: ["Porównaj pierwszą linię ze wzorem z zadania 1.", "Znacznik zamykający bez ukośnika otwiera nowy element.", "Brakuje też całego znacznika zamykającego pod koniec."],
      why: "Jeden brakujący ukośnik potrafi zepsuć całą stronę – przeglądarka nie zgłasza błędu, tylko zgaduje." }),
    K({ id: "kod-opis", nowe: {"t": "Metadane – informacje o stronie", "p": ["Metadane piszemy w <head>. Nie widać ich na stronie, ale czytają je przeglądarki i wyszukiwarki.", "Autor strony: <meta name=\"author\" content=\"…\">. name mówi, co to za informacja, content – jej treść."], "kod": "<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"author\" content=\"Ola\">\n  <title>Koło szachowe</title>\n</head>\n<body>\n  <p>Autora nie widać.</p>\n</body>"}, q: "Napisz stronę od zera według opisu", gen: (r) => { const x = dane(r), a = `To jest prawdziwa strona. Działamy w ${x.m}.`, b = `Uwaga na podróbki! Zgłoś je pod numerem ${x.n}.`; return {
        fab: `{szef}: „${x.s} potrzebuje strony ostrzegawczej. Tytuł: „${x.s} – ostrzeżenie”. Autor: ${x.s}. Dwa akapity: „${a}” oraz „${b}””`,
        testy: SZKIELET.concat([[`Tytuł: ${x.s} – ostrzeżenie`, (d, k) => tytulTo(x.s + " – ostrzeżenie")(d, k) || tytulTo(x.s + " - ostrzeżenie")(d, k)],
          [`meta name="author" o treści ${x.s}`, meta("author", (v) => v === czysty(x.s))], [`Akapit: ${a}`, akapit(a)], [`Akapit: ${b}`, akapit(b)]]) }; },
      h: ["Najpierw sam szkielet, potem treść.", "Autor: <meta name=\"author\" content=\"…\"> w head.", "Każdy akapit to osobna para <p> … </p>."],
      why: "Metadane (meta) nie są widoczne na stronie, ale czytają je przeglądarki i wyszukiwarki." }),
    K({ id: "kod-zrzut", nowe: {"t": "Pogrubienie i znacznik w znaczniku", "p": ["<b> … </b> pogrubia tekst. Znaczniki można wkładać jeden w drugi.", "Zamykaj w odwrotnej kolejności: <p><b>tekst</b></p>."], "kod": "<p><b>Uwaga!</b></p>\n<p>Trening w <b>piątek</b>.</p>"}, q: "Odtwórz stronę, którą widzisz", gen: (r) => { const x = dane(r), a = `Godziny otwarcia: od 9 do ${10 + (x.n % 9)}.`, b = `Specjalność: ${x.t}.`; return {
        fab: "Świadek zrobił zdjęcie oryginalnej strony. Kodu nie ma – odtwórz go. Liczy się tytuł karty i tekst.",
        cel: strona(x.s + " w " + x.m, `<p><b>${a}</b></p>\n<p>${b}</p>`),
        testy: SZKIELET.concat([["Tytuł karty taki jak na obrazku", tytulTo(x.s + " w " + x.m)], ["Pierwszy akapit taki jak na obrazku", akapit(a)], ["Drugi akapit taki jak na obrazku", akapit(b)],
          ["Pogrubienie tam, gdzie na obrazku (<b> albo <strong>)", (d) => [...d.querySelectorAll("b,strong")].some((e) => czysty(e.textContent) === czysty(a))]]) }; },
      h: ["Tytuł karty widać na szarym pasku nad stroną.", "Pogrubienie to <b> … </b>.", "Znacznik pogrubienia wstaw do środka akapitu."],
      why: "Po wyglądzie strony da się odgadnąć, jakich znaczników użyto." }),
    K({ id: "kod-moja", maks: 4000, nowe: {"t": "Opis strony i komentarz", "p": ["<meta name=\"description\" content=\"…\"> to krótki opis strony – wyszukiwarka pokazuje go pod linkiem.", "Komentarz <!-- … --> to notatka dla Ciebie. Na stronie jej nie widać, ale każdy może ją przeczytać w kodzie."], "kod": "<head>\n  <meta name=\"description\" content=\"Strona o rowerowych wycieczkach\">\n</head>\n<body>\n  <!-- tu dodam zdjęcie -->\n  <p>Jeżdżę co sobotę.</p>\n</body>"}, q: "Zacznij własną stronę", fab: "{szef}: „Teraz Twoja strona – o czym chcesz: hobby, zespół, gra, sport. Będziemy ją rozbudowywać na kolejnych lekcjach.”",
      testy: SZKIELET.concat([["Własny tytuł (co najmniej 3 znaki)", (d, k) => /<\/title>/i.test(k) && d.title.trim().length >= 3],
        ["meta author z Twoim imieniem", meta("author", (v) => v.length >= 3 && v !== "b0")],
        ["meta description – opis strony (co najmniej 20 znaków)", meta("description", (v) => v.length >= 20)],
        ["Co najmniej dwa akapity po 30 znaków", (d, k) => (k.match(/<\/p>/gi) || []).length >= 2 && [...d.querySelectorAll("p")].filter((p) => czysty(p.textContent).length >= 30).length >= 2],
        ["Komentarz <!-- … --> z notatką dla siebie", (d, k, pelny) => /<!--[\s\S]{3,}?-->/.test(pelny)]]),
      h: ["Opis strony: <meta name=\"description\" content=\"…\">.", "Komentarza nie widać na stronie: <!-- notatka -->.", "Pisz własnymi słowami – to Twoja strona."],
      why: "To początek Twojej strony. Na kolejnych lekcjach dodasz nagłówki, obrazki, linki i style." })
  ];

  /* Lekcja 2: nagłówki, grafika, odnośniki, listy, tabele. Uczeń dokłada do własnej strony z lekcji 1. */
  const svg = (x) => "data:image/svg+xml;charset=utf-8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" ' + x + "</svg>");
  const PLIKI = {
    "logo.png": svg('width="200" height="200"><circle cx="100" cy="100" r="96" fill="#1d4ed8"/><path d="M100 40l52 22v36c0 33-22 52-52 64-30-12-52-31-52-64V62z" fill="#fbbf24"/><path d="M76 100l18 18 32-36" fill="none" stroke="#1d4ed8" stroke-width="12"/>'),
    "foto.jpg": svg('width="320" height="200"><rect width="320" height="200" fill="#7dd3fc"/><circle cx="250" cy="55" r="28" fill="#fde047"/><path d="M0 200L90 80l60 75 55-55 115 100z" fill="#166534"/>')
  };
  const txt = (sel, x) => (d) => [...d.querySelectorAll(sel)].some((e) => czysty(e.textContent) === czysty(x));
  const para = (tag, ile) => (d, k) => { const o = (k.match(new RegExp(`<${tag}[\\s>]`, "gi")) || []).length, z = (k.match(new RegExp(`</${tag}>`, "gi")) || []).length; return o >= (ile || 1) && o === z; };
  const i = (...f) => (d, k, p) => f.every((t) => t(d, k, p));
  const ile = (sel, n) => (d) => d.querySelectorAll(sel).length >= n;
  const obraz = (plik) => (d) => [...d.querySelectorAll("img")].some((e) => e.getAttribute("src") === plik && czysty(e.getAttribute("alt")).length >= 3);
  const link = (href, x) => (d, k) => /<\/a>/i.test(k) && [...d.querySelectorAll("a[href]")].some((e) => e.getAttribute("href").replace(/\/$/, "") === href && (!x || czysty(e.textContent) === czysty(x)));
  const SCIAGA2 = [
    ["<h1> … <h6>", "Nagłówki. h1 – największy i najważniejszy, h6 – najmniejszy."],
    ["<br>", "Nowa linia. Bez zamykania."],
    ["<hr>", "Pozioma linia. Bez zamykania."],
    ["<img src=\"logo.png\" alt=\"opis\" width=\"120\">", "Obrazek: src – plik, alt – opis zamiast obrazka, width – szerokość. Bez zamykania."],
    ["<a href=\"https://adres\">napis</a>", "Odnośnik (link). href – dokąd prowadzi."],
    ["target=\"_blank\"", "Atrybut linku: otwórz w nowej karcie."],
    ["<a href=\"mailto:ktos@example.com\">", "Link, który otwiera pocztę."],
    ["<h2 id=\"cennik\">  +  <a href=\"#cennik\">", "Link do miejsca na tej samej stronie."],
    ["<ul> <li>…</li> </ul>", "Lista z kropkami."],
    ["<ol> <li>…</li> </ol>", "Lista numerowana."],
    ["<table border=\"1\"> … </table>", "Tabela z ramką."],
    ["<tr> … </tr>", "Wiersz tabeli."],
    ["<th> … </th>", "Komórka nagłówka (pogrubiona)."],
    ["<td> … </td>", "Zwykła komórka."],
    ["colspan=\"2\"", "Komórka na szerokość dwóch kolumn."]
  ].concat(SCIAGA);
  const K2 = (o) => K(Object.assign({ sciaga: SCIAGA2, pliki: PLIKI }, o));

  const ZADANIA_KODU2 = [
    K2({ id: "kod2-przepisz", nowe: {"t": "Nagłówki, akapity i linie", "p": ["<h1> to główny nagłówek strony – jeden na stronę. <h2> to nagłówek rozdziału, i tak dalej aż do <h6>.", "Enter w kodzie nie robi nowej linii na stronie. Od tego jest <br>. A <hr> rysuje poziomą kreskę. Oba nie mają zamknięcia."], "kod": "<h1>Koło szachowe</h1>\n<h2>Spotkania</h2>\n<p>Wtorek<br>Czwartek</p>\n<hr>\n<p>Zapraszamy!</p>"}, sciagaOtwarta: true, q: "Przepisz stronę z nagłówkami", gen: (r) => { const x = dane(r), h = `${x.s} w ${x.m}`, a = `Sprzedajemy ${x.t}.`; return {
        fab: `{pomocnik}: „Podróbka krzyczy wielkimi napisami. Zobacz, jak się je robi.”`, wzor: strona(x.s, `  <h1>${h}</h1>\n  <h2>Godziny otwarcia</h2>\n  <p>Od poniedziałku do piątku<br>od 9 do 17</p>\n  <hr>\n  <p>${a}</p>`),
        testy: SZKIELET.concat([[`Tytuł karty to: ${x.s}`, tytulTo(x.s)], [`Nagłówek h1: ${h}`, i(txt("h1", h), para("h1"))], ["Nagłówek h2: Godziny otwarcia", i(txt("h2", "Godziny otwarcia"), para("h2"))],
          ["Przejście do nowej linii <br> w akapicie", (d) => !!d.querySelector("p br")], ["Pozioma linia <hr>", ile("hr", 1)], [`Akapit: ${a}`, akapit(a)]]) }; },
      h: ["Nagłówek otwierasz <h1> i zamykasz </h1>.", "<br> wstaw w środku akapitu, między dniami a godzinami.", "Lista pod edytorem pokazuje, czego brakuje."],
      why: "Nagłówki h1–h6 porządkują stronę; <br> łamie linię, <hr> oddziela części." }),
    K2({ id: "kod2-obraz", nowe: {"t": "Obrazek na stronie", "p": ["<img> wstawia obrazek. Atrybut src mówi, który plik pokazać. Plik leży w tym samym folderze co strona, więc wystarczy sama nazwa.", "alt to opis obrazka: widać go, gdy plik się nie wczyta, i czyta go program dla osób niewidomych. width ustawia szerokość w pikselach. <img> nie ma zamknięcia.", "🎮 W grze pliki logo.png i foto.jpg są już wgrane – niczego nie pobierasz.", "💻 Na swoim komputerze: 1) zrób folder i zapisz w nim index.html, 2) do tego samego folderu zapisz obrazek (własne zdjęcie albo z Internetu na wolnej licencji: prawy przycisk → Zapisz obraz jako…), 3) w src wpisz dokładnie jego nazwę z końcówką, np. foto.jpg."], "kod": "<h2>Nasze logo</h2>\n<img src=\"logo.png\" alt=\"Logo klubu\" width=\"100\">"}, q: "Uzupełnij luki ___ w kodzie", gen: (r) => { const x = dane(r), w = 100 + (x.n % 6) * 20, h = `Poznaj ${x.s}`, al = `Logo firmy ${x.s}`; return {
        fab: `Na odzyskanej stronie brakuje logo. Plik nazywa się logo.png, opis: „${al}”, szerokość: ${w}. Nagłówek największego stopnia: „${h}”. Pod spodem pozioma linia.`,
        start: strona(x.s, `  <___>${h}</___>\n  <img ___="logo.png" ___="___" ___="${w}">\n  <___>\n  <p>Prawdziwa strona ma swoje logo.</p>`),
        testy: [[`Nagłówek h1: ${h}`, i(txt("h1", h), para("h1"))], ["Obrazek pokazuje plik logo.png", (d) => !!d.querySelector('img[src="logo.png"]')], [`Opis obrazka (alt): ${al}`, (d) => [...d.querySelectorAll("img")].some((e) => czysty(e.getAttribute("alt")) === czysty(al))],
          [`Szerokość (width): ${w}`, (d) => !!d.querySelector(`img[width="${w}"]`)], ["Pozioma linia pod logo", ile("img ~ hr", 1)], ["Nie została żadna luka ___", (d, k) => !k.includes("___")]] }; },
      h: ["Największy nagłówek to h1.", "Plik to src, opis to alt, szerokość to width.", "Pozioma linia to <hr>."],
      why: "src wskazuje plik, alt opisuje obrazek, width ustala szerokość." }),
    K2({ id: "kod2-napraw", nowe: {"t": "Odnośniki (linki)", "p": ["Link to <a href=\"adres\">napis</a>. Napis widać, a adres z href jest ukryty – dlatego przed kliknięciem warto go sprawdzić!", "target=\"_blank\" otwiera link w nowej karcie. href=\"mailto:adres\" otwiera pocztę."], "kod": "<p><a href=\"https://www.wikipedia.org\" target=\"_blank\">Encyklopedia</a></p>\n<p><a href=\"mailto:klub@example.com\">Napisz do nas</a></p>"}, q: "Podróbka się sypie – napraw błędy", gen: (r) => { const x = dane(r), h = `Uwaga, ${x.t}!`, adr = "https://www.gov.pl/web/baza-wiedzy"; return {
        fab: `Popraw: nagłówek h1 „${h}”, obrazek foto.jpg z opisem, link „Poradnik bezpieczeństwa” do ${adr} i listę z dwoma punktami.`,
        start: strona(x.s, `  <h1>${h}</h2>\n  <img scr="foto.jpg">\n  <p><a herf="${adr}">Poradnik bezpieczeństwa</p>\n  <ul>\n    <li>Sprawdź adres\n    <li>Nie podawaj haseł\n  </ol>`),
        testy: [[`Nagłówek h1 poprawnie zamknięty`, i(txt("h1", h), para("h1"), (d, k) => !/<\/h2>/i.test(k))], ["Obrazek foto.jpg się wyświetla i ma opis (alt)", obraz("foto.jpg")], ["Link prowadzi pod właściwy adres i jest zamknięty", link(adr, "Poradnik bezpieczeństwa")],
          ["Lista: dwa punkty, każdy zamknięty </li>", i(para("li", 2), ile("ul > li", 2))], ["Lista kończy się takim znacznikiem, jakim się zaczęła", (d, k) => para("ul")(d, k) && !/<\/ol>/i.test(k)]] }; },
      h: ["Porównaj znaczniki otwierające z zamykającymi.", "Literówki w atrybutach: src i href.", "Obrazek potrzebuje jeszcze alt=\"…\"."],
      why: "Literówka w nazwie atrybutu nie daje błędu – przeglądarka po prostu go ignoruje." }),
    K2({ id: "kod2-listy", nowe: {"t": "Listy", "p": ["<ul> to lista z kropkami, <ol> – numerowana (gdy liczy się kolejność). Każdy punkt to <li> … </li>.", "Najpierw otwierasz listę, w środku punkty, na końcu zamykasz listę."], "kod": "<h2>Plecak</h2>\n<ul>\n  <li>zeszyt</li>\n  <li>piórnik</li>\n</ul>\n<h2>Plan</h2>\n<ol>\n  <li>Wstań</li>\n  <li>Zjedz śniadanie</li>\n</ol>"}, q: "Napisz treść strony według opisu", gen: (r) => { const x = dane(r), tel = `Zadzwoń pod numer ${x.n}`, mail = "mailto:pomoc@example.com"; return {
        fab: `{szef}: „Ostrzeżmy klientów (${x.s}). Nagłówek h1 „Uwaga na podróbki”. Lista numerowana: „Sprawdź adres strony”, „Nie podawaj haseł”, „${tel}”. Lista z kropkami: „${x.t}” i „gwarancja”. Na dole link „Napisz do nas” na adres pomoc@example.com.”`,
        start: strona(x.s, "  "),
        testy: [["Nagłówek h1: Uwaga na podróbki", i(txt("h1", "Uwaga na podróbki"), para("h1"))], ["Lista numerowana z trzema punktami", i(ile("ol > li", 3), para("ol"))],
          ["Punkty: adres strony i hasła", i(txt("ol li", "Sprawdź adres strony"), txt("ol li", "Nie podawaj haseł"))], [`Punkt: ${tel}`, txt("ol li", tel)],
          [`Lista z kropkami: ${x.t} i gwarancja`, i(txt("ul li", x.t), txt("ul li", "gwarancja"), para("ul"))], ["Wszystkie punkty zamknięte </li>", para("li", 5)], ["Link „Napisz do nas” otwiera pocztę", link(mail, "Napisz do nas")]] }; },
      h: ["Numerowana to <ol>, z kropkami <ul>.", "Każdy punkt: <li>tekst</li>.", "Adres poczty zaczyna się od mailto:"],
      why: "ol – gdy ważna kolejność, ul – gdy nie; punkty to li." }),
    K2({ id: "kod2-tabela", wysCel: 260, nowe: {"t": "Tabele", "p": ["<table> to tabela. W niej wiersze <tr>, a w wierszu komórki: <th> (nagłówek, pogrubiony) albo <td> (zwykła). border=\"1\" rysuje ramkę.", "colspan=\"2\" rozciąga komórkę na dwie kolumny – wtedy w tym wierszu jest o jedną komórkę mniej."], "kod": "<table border=\"1\">\n  <tr><th colspan=\"2\">Turniej</th></tr>\n  <tr><th>Gracz</th><th>Punkty</th></tr>\n  <tr><td>Ola</td><td>5</td></tr>\n</table>"}, q: "Odtwórz stronę, którą widzisz", gen: (r) => { const x = dane(r), a = `${x.n} zł`, t = x.t, pr = `Promocja w ${x.m}`; return {
        fab: "Świadek zrobił zdjęcie prawdziwego cennika. Odtwórz go: nagłówek h2 i tabelę z ramką.",
        start: strona("Cennik", "  "),
        cel: strona("Cennik", `<h2>Cennik firmy ${x.s}</h2>\n<table border="1">\n<tr><th colspan="2">${pr}</th></tr>\n<tr><th>Towar</th><th>Cena</th></tr>\n<tr><td>${t}</td><td>${a}</td></tr>\n<tr><td>dostawa</td><td>9 zł</td></tr>\n</table>`),
        testy: [["Nagłówek h2 taki jak na obrazku", i(txt("h2", `Cennik firmy ${x.s}`), para("h2"))], ["Tabela z ramką (border=\"1\")", i((d) => !!d.querySelector('table[border="1"]'), para("table"))], ["Cztery wiersze <tr>", i(ile("tr", 4), para("tr", 4))],
          [`Pierwszy wiersz: „${pr}” na dwie kolumny`, (d) => [...d.querySelectorAll('th[colspan="2"]')].some((e) => czysty(e.textContent) === czysty(pr))], ["Nagłówki Towar i Cena w komórkach <th>", i(txt("th", "Towar"), txt("th", "Cena"))],
          ["Dwa wiersze z danymi w komórkach <td>", i(txt("td", t), txt("td", a), txt("td", "dostawa"), txt("td", "9 zł"), para("td", 4))]] }; },
      h: ["Zacznij od <table border=\"1\"> i jednego wiersza <tr>.", "Szeroka komórka: <th colspan=\"2\">.", "Każdy wiersz: <tr> komórki </tr>."],
      why: "tr to wiersz, th i td to komórki, colspan łączy je w poziomie." }),
    K2({ id: "kod2-moja", dalej: "m1:5", maks: 4000, nowe: {"t": "Spis treści na stronie", "p": ["Nagłówkowi można nadać nazwę: <h2 id=\"zdjecia\">. Nazwa id nie może się powtarzać.", "Link <a href=\"#zdjecia\">Zdjęcia</a> przewija stronę do tego miejsca. Tak powstaje spis treści. (W podglądzie linki są wyłączone.)"], "kod": "<a href=\"#mecze\">Mecze</a>\n<h2 id=\"mecze\">Mecze</h2>\n<p>Gramy w soboty.</p>"}, q: "Rozbuduj własną stronę", fab: "{szef}: „Wracamy do Twojej strony. Dodaj nagłówki, obrazek, listę, tabelę i linki.” Gotowe obrazki: logo.png i foto.jpg.", start: strona("Moja strona", "  "),
      testy: SZKIELET.concat([["Własny tytuł (co najmniej 3 znaki)", (d, k) => /<\/title>/i.test(k) && d.title.trim().length >= 3 && d.title.trim() !== "Moja strona"],
        ["Główny nagłówek h1 (jeden)", i((d) => d.querySelectorAll("h1").length === 1, para("h1"))], ["Co najmniej dwa nagłówki h2", i(ile("h2", 2), para("h2", 2))],
        ["Obrazek logo.png albo foto.jpg z Twoim opisem (alt)", (d) => obraz("logo.png")(d) || obraz("foto.jpg")(d)], ["Lista z co najmniej trzema punktami", i(ile("ul > li, ol > li", 3), para("li", 3))],
        ["Tabela: nagłówki <th> i co najmniej dwa wiersze", i(ile("table th", 1), ile("table tr", 2), ile("table td", 1), para("table"))],
        ["Link do innej strony (https://…)", (d, k) => /<\/a>/i.test(k) && [...d.querySelectorAll('a[href^="https://"]')].some((e) => e.textContent.trim().length >= 3)],
        ["Spis treści: link #nazwa prowadzący do nagłówka z id", (d) => [...d.querySelectorAll('a[href^="#"]')].some((e) => { const n = e.getAttribute("href").slice(1); return !!n && !!d.getElementById(n); })]]),
      h: ["Dopisuj po kawałku i patrz na podgląd.", "Link w spisie: href=\"#nazwa\", a nagłówek: id=\"nazwa\" (bez #).", "Tabela: <table border=\"1\">, wiersze <tr>, komórki <th> i <td>."],
      why: "Masz stronę z nagłówkami, grafiką, listą, tabelą i linkami. Na następnej lekcji nadasz jej wygląd w CSS." })
  ];

  /* Lekcja 3: CSS, kolory, SEO, telefon. Testy czytają style ucznia przez CSSOM (bez wyświetlania strony). */
  const reguly = (d) => { const s = new CSSStyleSheet(); s.replaceSync([...d.querySelectorAll("style")].map((e) => e.textContent).join("\n")); return [...s.cssRules]; };
  const waga = (x) => (x.match(/#/g) || []).length * 100 + (x.match(/[.:\[]/g) || []).length * 10 + (/^[a-z]/i.test(x) ? 1 : 0);
  const styl = (d, sel, co, lista) => {
    const el = d.querySelector(sel); if (!el) return "";
    const p = (lista || reguly(d)).filter((r) => r.selectorText).map((r) => { const m = r.selectorText.split(",").map((x) => x.trim()).filter((x) => { try { return el.matches(x); } catch (e) { return false; } }); return m.length ? { w: Math.max(...m.map(waga)), v: r.style.getPropertyValue(co) } : null; })
      .filter((x) => x && x.v).sort((a, b) => a.w - b.w);
    return (!lista && el.style.getPropertyValue(co)) || (p.length ? p[p.length - 1].v : "");
  };
  const barwa = (v) => { const c = document.createElement("canvas").getContext("2d"); c.fillStyle = "#010203"; c.fillStyle = v || "#010203"; return c.fillStyle; };
  const goly = (v) => String(v).replace(/["'\s]/g, "").toLowerCase();
  const kolorTo = (sel, co, v) => (d) => barwa(styl(d, sel, co)) === barwa(v);
  const cssTo = (sel, co, v) => (d) => goly(styl(d, sel, co)).split(",")[0] === goly(v);
  const telefon = (d) => reguly(d).filter((r) => r.media && /max-width:\s*600px/.test(r.media.mediaText)).flatMap((r) => [...r.cssRules]);
  const viewport = meta("viewport", (v) => v.includes("width=device-width"));
  const maLink = (d, k, pelny, html) => /<head[\s\S]*<link\b(?=[^>]*\brel\s*=\s*["']stylesheet["'])(?=[^>]*\bhref\s*=\s*["']style\.css["'])[^>]*>[\s\S]*<\/head>/i.test(html);
  const LINKCSS = '  <link rel="stylesheet" type="text/css" href="style.css">\n';
  const TLA = ["#fff8e1", "#e8f5e9", "#e3f2fd", "#fce4ec", "#f3e5f5"], NAPISY = ["#99680a", "#1b5e20", "#0d47a1", "#880e4f", "#4a148c"];
  const SCIAGA3 = [
    ["<link rel=\"stylesheet\" type=\"text/css\" href=\"style.css\">", "W head index.html – dołącza plik ze stylami."],
    ["selektor { właściwość: wartość; }", "Reguła CSS. Dwukropek między, średnik na końcu."],
    ["color: #0d47a1;", "Kolor tekstu."],
    ["background-color: #e3f2fd;", "Kolor tła."],
    ["#RRGGBB", "Kolor szesnastkowo: czerwony, zielony, niebieski (00 – brak, ff – najwięcej)."],
    ["font-family: Verdana;", "Czcionka."],
    ["font-size: 20px;", "Wielkość liter."],
    ["text-align: center;", "Wyśrodkowanie tekstu."],
    [".uwaga { }  +  class=\"uwaga\"", "Klasa – może być na wielu elementach."],
    ["#stopka { }  +  id=\"stopka\"", "Identyfikator – tylko jeden element."],
    ["max-width: 100%; height: auto;", "Obrazek nie wystaje poza ekran."],
    ["<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">", "Telefon pokazuje stronę w swojej szerokości."],
    ["@media (max-width: 600px) { … }", "Style tylko dla wąskich ekranów."]
  ].concat(SCIAGA2);
  const K3 = (o) => K(Object.assign({ sciaga: SCIAGA3, pliki: PLIKI }, o));

  const ZADANIA_KODU3 = [
    K3({ id: "kod3-przepisz", nowe: {"t": "Style CSS – wygląd strony", "p": ["HTML mówi, co jest na stronie, a CSS – jak to wygląda. Style piszemy w osobnym pliku style.css, a w head pliku index.html dołączamy go znacznikiem <link>.", "Reguła: selektor { właściwość: wartość; }. Selektor wskazuje, kogo malujemy, np. h1. Między plikami przełączasz się zakładkami nad kodem."], "kod": "<head>\n  <link rel=\"stylesheet\" type=\"text/css\" href=\"style.css\">\n</head>\n<body>\n  <h1>Koło szachowe</h1>\n  <p>Gramy w piątki.</p>\n</body>", "css": "body { background-color: lightyellow; }\nh1 { color: darkgreen; }"}, sciagaOtwarta: true, q: "Przepisz stronę i jej arkusz stylów", css: "", gen: (r) => { const x = dane(r), t = TLA[x.n % 5], c = NAPISY[x.n % 5]; return {
        fab: "{pomocnik}: „Style to przebranie strony. Podróbka przebrała się za nas.”",
        wzor: strona(x.s, `  <h1>${x.s}</h1>\n  <p>Sprzedajemy ${x.t}.</p>`, LINKCSS), wzorCss: `body {\n  background-color: ${t};\n  font-family: Arial;\n}\nh1 {\n  color: ${c};\n}`,
        testy: SZKIELET.concat([["index.html dołącza style.css (<link> w head)", maLink], [`Tło strony: ${t}`, kolorTo("body", "background-color", t)], ["Czcionka Arial", cssTo("body", "font-family", "Arial")], [`Kolor nagłówka h1: ${c}`, kolorTo("h1", "color", c)]]) }; },
      h: ["Klamra { otwiera regułę, } ją zamyka.", "Po każdej wartości średnik.", "<link> wpisz w index.html przed </head>, reguły w style.css."],
      why: "selektor { właściwość: wartość; } – tak zbudowana jest każda reguła CSS." }),
    K3({ id: "kod3-kolory", nowe: {"t": "Kolory i czcionki", "p": ["Kolor podasz nazwą (red, navy) albo szesnastkowo #RRGGBB: #ff0000 to czerwony, #000000 czarny, #ffffff biały.", "color – kolor liter, background-color – tło, font-family – czcionka, font-size – wielkość, text-align – wyrównanie."], "kod": "<link rel=\"stylesheet\" href=\"style.css\">\n<h2>Ogłoszenie</h2>\n<p>Trening odwołany.</p>", "css": "h2 { color: #0000ff; text-align: center; }\np { font-family: Georgia; font-size: 22px; }"}, q: "Uzupełnij luki ___ w obu plikach", gen: (r) => { const x = dane(r), t = TLA[x.n % 5], px = 18 + (x.n % 4) * 2; return {
        fab: `Oryginał: tło ${t}, czcionka Tahoma, nagłówek h1 w kolorze #99680a i wyśrodkowany, litery w akapicie ${px}px.`,
        start: strona(x.s, `  <h1>${x.s}</h1>\n  <p>Sprzedajemy ${x.t} w ${x.m}.</p>`, `  <link rel="___" type="text/css" href="___">\n`), css: `body { ___: ${t}; ___: Tahoma; }\nh1 { ___: #99680a; text-align: ___; }\np { font-___: ${px}px; }`,
        testy: [["index.html dołącza style.css", maLink], [`Tło strony: ${t}`, kolorTo("body", "background-color", t)], ["Czcionka Tahoma", cssTo("body", "font-family", "Tahoma")], ["Kolor nagłówka #99680a", kolorTo("h1", "color", "#99680a")],
          ["Nagłówek wyśrodkowany", cssTo("h1", "text-align", "center")], [`Akapit: litery ${px}px`, cssTo("p", "font-size", px + "px")], ["Nie została żadna luka ___", (d, k) => !k.includes("___")]] }; },
      h: ["Tło to background-color, czcionka to font-family.", "Kolor liter to color, środek to center.", "Wielkość liter: font-size."],
      why: "color maluje litery, background-color – tło; rozmiar to font-size." }),
    K3({ id: "kod3-klasy", nowe: {"t": "Klasy i identyfikatory", "p": ["Gdy chcesz pomalować tylko wybrane elementy, nadaj im klasę: class=\"wazne\", a w CSS napisz .wazne (z kropką).", "id=\"stopka\" to nazwa jednego elementu; w CSS #stopka (z krzyżykiem). Uwaga: brak średnika psuje dwie linie naraz."], "kod": "<link rel=\"stylesheet\" href=\"style.css\">\n<p class=\"wazne\">Zapisy do piątku!</p>\n<p id=\"stopka\">Autor: Ola</p>", "css": ".wazne { color: red; }\n#stopka { font-size: 12px; }"}, q: "Style nie działają – napraw oba pliki", gen: (r) => { const x = dane(r), t = TLA[x.n % 5], c = NAPISY[x.n % 5]; return {
        fab: `Ma być: tło ${t}, czcionka Verdana, nagłówek w kolorze ${c}, ramka „uwaga” na żółtym tle (yellow), stopka 12px.`,
        start: strona(x.s, `  <h1>${x.s}</h1>\n  <p class="uwaga">Uwaga na podróbki!</p>\n  <p id="stopka">${x.s}, ${x.n}</p>`, `  <link rel="stylesheet" type="text/css" href="styl.css">\n`),
        css: `body {\n  background-color: ${t}\n  font-family: Verdana;\n}\nh1 {\n  colour: ${c};\n}\nuwaga {\n  background-color: yellow;\n}\n#stopka {\n  font-size = 12px;\n}`,
        testy: [["index.html dołącza style.css (sprawdź nazwę pliku)", maLink], [`Tło ${t} i czcionka Verdana`, (d) => kolorTo("body", "background-color", t)(d) && cssTo("body", "font-family", "Verdana")(d)], [`Nagłówek w kolorze ${c}`, kolorTo("h1", "color", c)],
          ["Akapit z klasą uwaga ma żółte tło", kolorTo(".uwaga", "background-color", "yellow")], ["Stopka ma litery 12px", cssTo("#stopka", "font-size", "12px")]] }; },
      h: ["Każda linia w regule kończy się średnikiem.", "Po angielsku „kolor” w CSS to color.", "Klasa ma w CSS kropkę, a po właściwości stoi dwukropek."],
      why: "Przeglądarka po cichu pomija błędne linie – dlatego style „nie działają” bez komunikatu." }),
    K3({ id: "kod3-seo", nowe: {"t": "SEO – żeby wyszukiwarka znalazła", "p": ["SEO to pozycjonowanie. Wyszukiwarka czyta: tytuł karty <title>, opis <meta name=\"description\">, nagłówek h1 i opisy obrazków alt.", "Pisz w nich słowa, których ludzie naprawdę szukają. Jeden h1 na stronie. Dobry alt pomaga też osobom niewidomym."], "kod": "<head>\n  <title>Rowery w Lublinie – sklep Kometa</title>\n  <meta name=\"description\" content=\"Sklep Kometa: rowery miejskie i górskie w Lublinie, serwis i porady.\">\n</head>\n<body>\n  <h1>Rowery w Lublinie</h1>\n  <img src=\"logo.png\" alt=\"Logo sklepu rowerowego Kometa\" width=\"120\">\n</body>"}, q: "Napisz stronę przyjazną wyszukiwarce", gen: (r) => { const x = dane(r), ma = (v) => czysty(v).includes(czysty(x.t)); return {
        fab: `{szef}: „Podróbka jest w wyszukiwarce wyżej niż ${x.s}. Napisz: tytuł (20–60 znaków) z nazwą „${x.s}” i słowem „${x.t}”, opis (50–160 znaków) ze słowem „${x.t}”, jeden h1 z tym słowem i obrazek logo.png z opisem alt (co najmniej 10 znaków).”`,
        start: strona("", "  "),
        testy: [[`Tytuł 20–60 znaków z „${x.s}” i „${x.t}”`, (d, k) => { const v = d.title.trim(); return /<\/title>/i.test(k) && v.length >= 20 && v.length <= 60 && ma(v) && czysty(v).includes(czysty(x.s)); }],
          [`Opis (description) 50–160 znaków ze słowem „${x.t}”`, meta("description", (v) => v.length >= 50 && v.length <= 160 && ma(v))], [`Jeden nagłówek h1 ze słowem „${x.t}”`, (d, k) => para("h1")(d, k) && d.querySelectorAll("h1").length === 1 && ma(d.querySelector("h1").textContent)],
          ["Obrazek logo.png z opisem alt (co najmniej 10 znaków)", (d) => [...d.querySelectorAll('img[src="logo.png"]')].some((e) => czysty(e.getAttribute("alt")).length >= 10)]] }; },
      h: ["Tytuł np.: towar, miasto, nazwa sklepu.", "Opis: <meta name=\"description\" content=\"…\"> w head.", "alt opisuje, co jest na obrazku."],
      why: "Tytuł, opis, h1 i alt to miejsca, w których wyszukiwarka szuka słów." }),
    K3({ id: "kod3-telefon", telefon: true, nowe: {"t": "Strona na telefonie", "p": ["Dodaj <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">, a obrazkom max-width: 100%, żeby nie wystawały.", "@media (max-width: 600px) { … } to style tylko dla wąskich ekranów. W środku piszesz zwykłe reguły – uważaj na dwie klamry zamykające."], "kod": "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<link rel=\"stylesheet\" href=\"style.css\">\n<h1>Wąsko? Czerwono!</h1>\n<img src=\"foto.jpg\" alt=\"Widok na góry\" width=\"600\">", "css": "h1 { color: navy; }\nimg { max-width: 100%; height: auto; }\n@media (max-width: 600px) {\n  h1 { color: red; }\n}"}, q: "Dopasuj stronę do telefonu", gen: (r) => { const x = dane(r), t = TLA[x.n % 5]; return {
        fab: "Na telefonie zdjęcie wystaje, a napis jest za duży. Dodaj: meta viewport, obrazkom max-width: 100% i height: auto, a dla ekranów do 600px: h1 ma mieć 24px, a tło strony ma być białe (white). Sprawdź przyciskiem „Telefon”.",
        start: strona(x.s, `  <h1>Nowość: ${x.t}</h1>\n  <img src="foto.jpg" alt="Widok na góry" width="700">\n  <p>${x.s} zaprasza.</p>`, LINKCSS), css: `body { background-color: ${t}; }\nh1 { font-size: 48px; }`,
        testy: [["meta viewport z width=device-width", viewport], ["Obrazki mają max-width: 100%", cssTo("img", "max-width", "100%")], ["W @media (max-width: 600px) nagłówek h1 ma 24px", (d) => goly(styl(d, "h1", "font-size", telefon(d))) === "24px"],
          ["W @media (max-width: 600px) tło jest białe", (d) => barwa(styl(d, "body", "background-color", telefon(d))) === barwa("white")], ["Na dużym ekranie h1 nadal ma 48px", (d) => goly(styl(d, "h1", "font-size")) === "48px" && telefon(d).length > 0]] }; },
      h: ["viewport dopisz w head.", "Reguła dla obrazków: img { max-width: 100%; height: auto; }", "@media (max-width: 600px) { h1 { … } body { … } }"],
      why: "Jedna strona, dwa wyglądy: @media zmienia style zależnie od szerokości ekranu." }),
    K3({ id: "kod3-moja", dalej: "m2:5", maks: 6000, telefon: true, nowe: {"t": "Czytelność i dostępność", "p": ["Ciemny tekst na jasnym tle (albo odwrotnie) – słaby kontrast męczy, a niektórzy nic nie przeczytają. Jedna, dwie czcionki wystarczą.", "Każdy obrazek ma alt, strona ma lang=\"pl\" i nagłówki po kolei. To jest dostępność cyfrowa."], "kod": "<link rel=\"stylesheet\" href=\"style.css\">\n<p class=\"wazne\">Czytelne!</p>\n<p>Też czytelne.</p>", "css": "body { background-color: #111111; color: #ffffff; }\n.wazne { color: #ffd54f; }"}, q: "Ubierz własną stronę", fab: "{szef}: „Twoja strona ma treść. Teraz nadaj jej własny wygląd – czytelny też na telefonie.”", start: strona("Moja strona", "  "), css: "",
      testy: SZKIELET.concat([["Własny tytuł (co najmniej 3 znaki)", (d, k) => /<\/title>/i.test(k) && d.title.trim().length >= 3 && d.title.trim() !== "Moja strona"], ["meta description (co najmniej 20 znaków)", meta("description", (v) => v.length >= 20)], ["index.html dołącza style.css (<link> w head)", maLink],
        ["Własny kolor tła i tekstu (body), różne od siebie", (d) => { const t = styl(d, "body", "background-color"), c = styl(d, "body", "color"); return !!t && !!c && barwa(t) !== barwa(c); }], ["Kolor nagłówka h1", (d) => !!styl(d, "h1", "color")],
        ["Klasa w CSS (.nazwa) użyta na stronie", (d) => reguly(d).some((r) => (r.selectorText || "").split(",").some((s) => { s = s.trim(); if (s[0] !== ".") return false; try { return !!d.querySelector(s); } catch (e) { return false; } }))],
        ["meta viewport", viewport], ["Styl dla telefonu: @media (max-width: 600px)", (d) => telefon(d).some((r) => r.style && r.style.length)],
        ["Każdy obrazek ma alt i mieści się na ekranie (max-width: 100%)", (d) => [...d.querySelectorAll("img")].every((e) => czysty(e.getAttribute("alt")).length >= 3) && (!d.querySelector("img") || goly(styl(d, "img", "max-width")) === "100%")]]),
      h: ["Najpierw <link> w index.html, potem w style.css: body { background-color: …; color: …; }", "Klasa: .wazne { … } w style.css i class=\"wazne\" w znaczniku.", "Na końcu arkusza: @media (max-width: 600px) { … }"],
      why: "Masz własną stronę z treścią i wyglądem – taką opublikujesz w kolejnym temacie." })
  ];

  F.etapy.push(
    {
      id: "prolog", typ: "misja", lekcja: "Wprowadzenie do rozdziału 1", tytul: { det: "Lustrzana strona" },
      bezPoziomu: true, lekcje: [["l1", "1.1 Jak stworzyć stronę WWW?"]],
      wstep: W([
        ["n", "Poniedziałek rano. Telefony w {agencja} dzwonią bez przerwy."],
        ["s", "Witaj w zespole. Mamy kłopot: ktoś postawił w sieci kopię naszej strony. Wygląda identycznie, ale zbiera dane ludzi."],
        ["p", "Podróbka ma adres różniący się od naszego jedną literą. Na górze strony widnieje podpis: {wrog}."],
        ["s", "Żeby ją zdemaskować, trzeba rozumieć, z czego zbudowana jest strona internetowa. Zacznijmy od podstaw."]
      ]),
      koniec: W([
        ["s", "Dobrze. Wiesz już, że strona to tylko tekst ze znacznikami. Każdą da się przejrzeć."],
        ["p", "Podgląd kodu podróbki otwarty klawiszem F12. Jest tam mnóstwo znaczników – i coś w części HEAD."],
        ["s", "Czas zajrzeć do środka."]
      ]),
      zadania: { wszystkie: [
        { typ: "wybor", fab: "{pomocnik} pyta, czym właściwie jest podrobiona strona.",
          q: "Czym jest strona internetowa?",
          o: ["Plikiem tekstowym opisanym specjalnym językiem", "Programem uruchamianym na komputerze", "Plikiem graficznym", "Systemem operacyjnym"], a: 0,
          h: ["Można ją otworzyć w Notatniku.", "Opisuje ją język znaczników.", "To zwykły dokument tekstowy."],
          why: "Strona to plik tekstowy, w którym językiem HTML opisano jej elementy i wygląd." },
        { typ: "wybor", fab: "W kodzie podróbki widać język, w którym ją napisano.",
          q: "Co oznacza skrót HTML?",
          o: ["HyperText Markup Language", "High Tech Modern Language", "HyperTransfer Machine Link", "Home Tool Markup Level"], a: 0,
          h: ["Markup = znaczniki.", "Hyper… jak hiperłącze.", "HyperText…"],
          why: "HTML to HyperText Markup Language – język znaczników." },
        { typ: "para", fab: "Zanim zaczniemy, przygotuj narzędzia śledczego.",
          q: "Połącz pojęcie z wyjaśnieniem.",
          l: ["Znacznik (tag)", "Składnia", "Edytor tekstu", "Klawisz F12 w Chrome"],
          r: ["Podstawowy element HTML, np. <h1>", "Zasady łączenia elementów języka", "Narzędzie do zapisania kodu strony", "Narzędzia deweloperskie do badania kodu"],
          h: ["Składnia to „gramatyka” języka.", "Kod piszemy np. w Notepad++.", "F12 otwiera narzędzia przeglądarki."],
          why: "Znacznik to element HTML, składnia to zasady, edytor służy do pisania, a F12 otwiera narzędzia deweloperskie." }
      ] },
      zagadka: null
    },

    {
      id: "m1", typ: "misja", bezPoziomu: true, cwiczenia: true, zPodrecznika: true, lekcja: "Strony WWW (1/3) · HTML, struktura strony", tytul: { det: "Kod podróbki" },
      lekcje: [["l1", "1.1 Jak stworzyć stronę WWW?"], ["l2", "1.2 Poznajemy język HTML"]],
      karta: "c1",
      wstep: W([
        ["n", "Poprzednio: {wrog} postawił w sieci kopię strony {agencja}."],
        ["p", "Mam kod źródłowy podróbki. Są tam znaczniki, atrybuty i dwie wielkie części: HEAD i BODY."],
        ["s", "Czytać to za mało. Żeby złapać {wrog}, musisz sam(a) pisać taki kod."],
        ["s", "Po lewej piszesz, po prawej od razu widzisz stronę. Niczego nie wkleisz z zewnątrz."]
      ]),
      koniec: W([
        ["p", "W części HEAD podróbki, w metadanych, jest pole autora…"],
        ["n", "<meta name=\"author\" content=\"B0\">"],
        ["s", "B0. Znowu ten podpis. A Ty masz już pierwszą własną stronę."],
        ["s", "Sprawdźmy, co pokazuje część BODY."]
      ]),
      zadania: { wszystkie: ZADANIA_KODU },
      zagadka: { typ: "wpisz", fab: "Zagadka dodatkowa: pierwsza dokumentacja HTML powstała dokładnie 35 lat przed rokiem 2026.",
                 q: "W którym to było roku?", ok: ["1991"], ph: "rok",
                 h: ["2026 − 35."], why: "Pierwsza dokumentacja HTML powstała w 1991 r." }
    },

    {
      id: "m2", typ: "misja", bezPoziomu: true, cwiczenia: true, zPodrecznika: true, lekcja: "Strony WWW (2/3) · nagłówki, grafika, linki, tabele, listy", tytul: { det: "Formularz nagród" },
      lekcje: [["l3", "1.3a Nagłówki, akapity, linie, grafika"], ["l4", "1.3b Hiperłącza, tabele, listy"]],
      karta: "c2",
      wstep: W([
        ["n", "Poprzednio: w metadanych podróbki znaleziono autora B0."],
        ["p", "Część BODY podróbki ma nagłówki, zdjęcia, tabelę „nagród” i listę linków. Każdy link prowadzi gdzie indziej niż nasze."],
        ["s", "Napisz to samodzielnie: nagłówki, grafikę, linki, listy i tabele."],
        ["s", "Na koniec rozbudujesz własną stronę z poprzedniej lekcji."]
      ]),
      koniec: W([
        ["p", "Tabela „nagród” ma kolumnę „Twój PIN”. Link „Odbierz” wysyła dane na obcy serwer!"],
        ["s", "Klasyczne wyłudzenie. Ostrzegamy ludzi. A teraz – dlaczego podróbka wygląda dokładnie jak nasza strona?"],
        ["p", "Bo skopiował nasze style."]
      ]),
      zadania: { wszystkie: ZADANIA_KODU2 },
      zagadka: { typ: "wpisz", fab: "Zagadka dodatkowa: tabela ma 4 wiersze i 3 kolumny, bez scalania.",
                 q: "Ile znaczników otwierających <td> lub <th> jest w kodzie?", ok: ["12"], ph: "liczba",
                 h: ["Każda komórka to jeden znacznik."], why: "4 × 3 = 12 komórek." }
    },

    {
      id: "m2e", typ: "misja", bezPoziomu: true, cwiczenia: true, rodzic: "m2", lekcja: "Strony WWW · prawdziwa strona w Notepad++", tytul: { det: "Strona na dysku" },
      wstep: W([
        ["s", "W grze strona działa od razu. Teraz zrób ją naprawdę: w Notepad++, na dysku komputera, ze zdjęciem w folderze."]
      ]),
      koniec: W([
        ["p", "Strona z własnego pliku otwiera się w przeglądarce. Tak zaczyna każdy twórca stron."]
      ]),
      zadania: { wszystkie: [
        { typ: "praktyka", prog: "Notepad++", fab: "{pomocnik}: „Zdjęcie i strona muszą leżeć w jednym folderze. Inaczej zamiast obrazka zobaczysz pustą ramkę.”",
          q: "Zrób w Notepad++ stronę ze zdjęciem i otwórz ją w przeglądarce.",
          kroki: ["Na pulpicie utwórz folder <b>strona</b>.",
            "Zapisz do niego zdjęcie JPG lub PNG (własne albo na wolnej licencji: prawy przycisk → <b>Zapisz obraz jako…</b>). Nadaj krótką nazwę bez spacji i polskich liter, np. <b>pies.jpg</b>.",
            "Otwórz <b>Notepad++</b>, nowy plik i od razu zapisz go w folderze <b>strona</b>: <b>Plik → Zapisz jako…</b>, typ <b>Hyper Text Markup Language</b>, nazwa <b>index.html</b>.",
            "Wpisz szkielet strony: <code>&lt;!DOCTYPE html&gt;</code>, <code>html</code>, <code>head</code> z <code>&lt;meta charset=\"UTF-8\"&gt;</code> i <code>title</code>, potem <code>body</code>. Sprawdź w menu <b>Kodowanie</b>, że zaznaczone jest UTF-8.",
            "W <code>body</code> dodaj nagłówek <code>h1</code> i obrazek: <code>&lt;img src=\"nazwa-pliku.jpg\" alt=\"opis\" width=\"300\"&gt;</code>.",
            "Zapisz (<b>Ctrl+S</b>) i kliknij dwukrotnie <b>index.html</b> w folderze. Po każdej zmianie: Ctrl+S, potem <b>F5</b> w przeglądarce.",
            "Gdy zdjęcie się wyświetla, wgraj poniżej najpierw zdjęcie, potem <b>index.html</b>."],
          czesci: [{ etyk: "Zdjęcie", spec: { fmt: ["jpeg", "png"] } }, { etyk: "index.html", spec: { fmt: ["html"], html: { obraz: 0 } } }],
          h: ["Nie widać zdjęcia? Sprawdź, czy leży w tym samym folderze co index.html.", "Nazwa w src musi być identyczna z nazwą pliku, razem z .jpg lub .png.", "Krzaczki zamiast polskich liter: meta charset i kodowanie UTF-8."],
          why: "Przeglądarka szuka pliku z src obok strony. Dlatego przy publikowaniu strony wysyła się i plik HTML, i zdjęcia." }
      ] },
      zagadka: null
    },

    {
      id: "m3", typ: "misja", bezPoziomu: true, cwiczenia: true, zPodrecznika: true, lekcja: "Strony WWW (3/3) · SEO, kolory, CSS, responsywność", tytul: { det: "Skradzione style" },
      lekcje: [["l5", "1.4–1.5 Pozycjonowanie i kolory"], ["l6", "1.6–1.7 CSS, responsywność i dostępność"], ["l7", "Zadania z końca rozdziału 1"]],
      karta: "c3",
      wstep: W([
        ["n", "Poprzednio: tabela „nagród” na podróbce wyłudzała dane."],
        ["p", "Podróbka ma te same kolory i czcionki co nasza strona. {wrog} skopiował cały arkusz stylów!"],
        ["s", "I jeszcze jedno: w wyszukiwarce podróbka jest wyżej niż my. Musisz zrozumieć kolory, CSS, responsywność i pozycjonowanie."],
        ["s", "Napisz style sam(a) – a potem ubierz własną stronę."]
      ]),
      koniec: W([
        ["p", "Mamy to: kolor nagłówków #99680A, czcionka Tahoma – co do znaku jak u nas. Ale podróbka nie ma tekstów alt i nie jest dostępna cyfrowo."],
        ["s", "Poprawiamy naszą stronę: opisy, alt, dostępność. Wyszukiwarki to docenią."],
        ["n", "Następnego dnia podróbka znika z sieci. Godzinę później pojawia się nowa – zbudowana z gotowych bloków."]
      ]),
      zadania: { wszystkie: ZADANIA_KODU3 },
      zagadka: { typ: "wpisz", fab: "Zagadka dodatkowa: ile różnych kolorów można zapisać w modelu RGB (256 × 256 × 256)?",
                 q: "Podaj wynik bez spacji.", ok: ["16777216"], ph: "liczba",
                 h: ["256³."], why: "256 × 256 × 256 = 16 777 216 kolorów." }
    },

    {
      id: "m4", typ: "misja", losuj: 6, lekcja: "Wizualne tworzenie stron (1/2) · CMS i Mobirise", tytul: { det: "Strona z klocków" },
      lekcje: [["l8", "2.1 Wizualne tworzenie treści i CMS"], ["l9", "2.2 Program Mobirise: okno i start"]],
      wstep: W([
        ["n", "Poprzednio: pierwsza podróbka zniknęła. Pojawiła się nowa – zbudowana z gotowych bloków."],
        ["p", "Tym razem {wrog} nie pisał kodu. Złożył stronę w narzędziu do wizualnego tworzenia treści, w kilka minut!"],
        ["s", "Żeby z nim wygrać, musimy umieć to samo – i szybciej. Poznaj systemy CMS i program Mobirise."],
        ["s", "Wybierz poziom."]
      ]),
      koniec: W([
        ["p", "W kodzie nowej podróbki jest znak rozpoznawczy Mobirise. Treść wygenerował chyba generator AI – są w niej błędy!"],
        ["s", "Ludzie nie sprawdzają treści z AI. My sprawdzimy. Zbudujemy własną, poprawną stronę ostrzegawczą."],
        ["s", "Do roboty – segment po segmencie."]
      ]),
      zadania: {
        rekrut: [
          { typ: "wybor", fab: "{pomocnik} mówi, że w tym edytorze „widzisz to, co dostajesz”.",
            q: "Co oznacza skrót WYSIWYG?",
            o: ["What you see is what you get – to, co widzisz, jest tym, co dostajesz", "Wspaniały system do edycji grafiki", "Wizualny system zarządzania grafiką", "Wersja strony dla każdego użytkownika"], a: 0,
            h: ["Po angielsku.", "Strona w edytorze wygląda jak w przeglądarce.", "What you see…"],
            why: "WYSIWYG – strona w edytorze wygląda tak samo jak w przeglądarce." },
          { typ: "wybor", fab: "{szef} pyta, co to jest CMS.",
            q: "Co oznacza skrót CMS?",
            o: ["System zarządzania treścią", "Kaskadowe arkusze stylów", "Język znaczników", "Serwer pocztowy"], a: 0,
            h: ["Content Management System.", "Content = treść.", "Zarządzanie treścią."],
            why: "CMS (content management system) to system zarządzania treścią." },
          { typ: "wybor", fab: "W CMS treść i wygląd są rozdzielone.",
            q: "Gdzie CMS przechowuje treść strony?",
            o: ["W bazie danych", "W szablonie", "W pliku CSS", "W przeglądarce"], a: 0,
            h: ["Wygląd zależy od szablonu.", "Treść jest gdzie indziej.", "Baza danych."],
            why: "Treść jest w bazie danych, a wygląd określa szablon." },
          { typ: "wiele", fab: "Które systemy to popularne CMS?",
            q: "Zaznacz WSZYSTKIE systemy CMS.",
            o: ["WordPress", "Joomla", "Drupal", "Notepad++", "Chrome"], a: [0, 1, 2],
            h: ["Notepad++ to edytor tekstu.", "Chrome to przeglądarka.", "Trzy odpowiedzi są poprawne."],
            why: "Popularne CMS to WordPress, Joomla i Drupal." },
          { typ: "wybor", fab: "{wrog} użył programu Mobirise.",
            q: "Co w Mobirise oznacza pojedyncza „strona”?",
            o: ["Jeden plik HTML", "Całą witrynę", "Jeden segment", "Plik graficzny"], a: 0,
            h: ["Kilka stron tworzy witrynę.", "Strona = jeden dokument.", "Plik HTML."],
            why: "W Mobirise strona to jeden plik HTML, a kilka stron tworzy witrynę." },
          { typ: "wybor", fab: "Generator AI w Mobirise zrobił stronę w minutę.",
            q: "Dlaczego treść wygenerowaną przez SI trzeba sprawdzać?",
            o: ["Bo może zawierać błędy", "Bo zawsze jest po angielsku", "Bo nie da się jej edytować", "Bo jest zbyt krótka"], a: 0,
            h: ["SI nie zawsze ma rację.", "Właśnie dlatego podróbka ma błędy.", "Błędy."],
            why: "Treść z SI może zawierać różne błędy – zawsze ją sprawdzamy." },
          { typ: "kat", fab: "{szef} sprawdza, które narzędzia to systemy CMS.",
            q: "Czy to system CMS?",
            wz: [
              { el: ["WordPress", "Notatnik", "Joomla", "Paint"], kat: ["System CMS", "Nie jest CMS"], a: [0, 1, 0, 1] },
              { el: ["Drupal", "Kalkulator", "WordPress", "Odtwarzacz muzyki"], kat: ["System CMS", "Nie jest CMS"], a: [0, 1, 0, 1] }
            ],
            el: ["a"], kat: ["a"], a: [0],
            h: ["CMS służy do zarządzania treścią strony.", "WordPress, Joomla, Drupal to popularne CMS-y.", "Notatnik i Paint to zwykłe programy."],
            why: "WordPress, Joomla i Drupal to systemy CMS – służą do zarządzania treścią stron." },
          { typ: "wybor", fab: "{pomocnik} sprawdza pojęcia związane z tworzeniem stron.",
            q: "x",
            wz: [
              { q: "Co oznacza WYSIWYG?", o: ["To, co widzisz, otrzymasz (edycja jak w wydruku)", "Szybka instalacja programu", "Szyfrowanie danych", "Wyszukiwanie w sieci"], a: 0 },
              { q: "Co to jest CMS?", o: ["System do zarządzania treścią strony", "Program do retuszu zdjęć", "Przeglądarka internetowa", "Edytor tekstu"], a: 0 },
              { q: "Dlaczego treść wygenerowaną przez SI trzeba sprawdzać?", o: ["Może zawierać błędy lub nieprawdziwe informacje", "Zawsze jest idealna", "Nie można jej edytować", "Jest zawsze za krótka"], a: 0 }
            ],
            o: ["a", "b"], a: 0,
            h: ["WYSIWYG – What You See Is What You Get.", "CMS = Content Management System.", "Sztuczna inteligencja się myli."],
            why: "WYSIWYG pokazuje efekt podczas edycji, CMS zarządza treścią, a treść z SI zawsze sprawdzamy." },
          { typ: "luka", fab: "{szef} dyktuje opis systemu CMS.",
            q: "Uzupełnij zdanie.",
            wz: [
              { tx: "W CMS treść strony jest przechowywana w {0}, a wygląd określa {1}.", luki: [["bazie danych", "kalkulatorze", "notatniku"], ["szablon", "klawiatura", "drukarka"]], a: [0, 0] }
            ],
            tx: "{0}", luki: [["a"]], a: [0],
            h: ["Treść siedzi w bazie.", "Szablon odpowiada za wygląd.", "Dzięki temu treść i wygląd są niezależne."],
            why: "CMS przechowuje treść w bazie danych, a wygląd zapewnia szablon." },
          { typ: "para", fab: "{pomocnik} układa ściągę pojęć.",
            q: "Połącz pojęcie z opisem.",
            wz: [
              { l: ["CMS", "WYSIWYG", "Szablon", "Hosting"], r: ["System zarządzania treścią", "Edycja, w której widać efekt na bieżąco", "Gotowy wygląd strony", "Miejsce na serwerze, gdzie jest strona"] },
              { l: ["Domena", "Edytor wizualny", "Wtyczka", "Panel administracyjny"], r: ["Adres strony w Internecie", "Tworzenie strony bez pisania kodu", "Dodatek rozszerzający możliwości systemu", "Miejsce zarządzania stroną"] }
            ],
            l: ["a"], r: ["a"],
            h: ["Zacznij od pewnych par.", "Domena to adres.", "Hosting to „wynajęte miejsce”."],
            why: "CMS zarządza treścią, szablon daje wygląd, hosting to miejsce na serwerze, a domena – adres." }
        ],
        agent: [
          { typ: "wybor", fab: "Mobirise wygląda jak CMS, ale nim nie jest.",
            q: "Dlaczego Mobirise nie jest CMS w ścisłym znaczeniu?",
            o: ["Nie przechowuje treści i ustawień w bazie danych", "Jest płatny", "Działa tylko w Windows", "Nie ma szablonów"], a: 0,
            h: ["Co jest główną cechą CMS?", "Baza danych.", "Mobirise jej nie używa."],
            why: "Główna cecha CMS to treść w bazie danych – Mobirise jej nie używa." },
          { typ: "para", fab: "{pomocnik} opisuje menu główne Mobirise.",
            q: "Połącz pozycję menu z jej zadaniem.",
            l: ["Strony", "Witryny", "Konto", "Dodatki"],
            r: ["Tworzenie nowych stron i zarządzanie nimi", "Tworzenie witryn, import, generator AI", "Ustawienia konta i programu", "Rozszerzanie funkcjonalności witryny"],
            h: ["Dodatki rozszerzają możliwości.", "Witryna składa się ze stron.", "Konto – ustawienia."],
            why: "Strony – strony; Witryny – witryny; Konto – ustawienia; Dodatki – rozszerzenia." },
          { typ: "kolej", fab: "Zbuduj w Mobirise stronę ostrzegawczą.",
            q: "Ułóż kroki tworzenia nowej strony w Mobirise.",
            el: ["Otwórz menu główne i wybierz Strony", "Wybierz Utwórz nową stronę", "Wybierz Dodaj pustą stronę i nadaj nazwę", "Dodaj segmenty do strony"],
            h: ["Najpierw menu.", "Pusta strona przed segmentami.", "Segmenty na końcu."],
            why: "Menu → Strony → Utwórz nową → pusta strona z nazwą → segmenty." },
          { typ: "wybor", fab: "WordPress jest wszędzie.",
            q: "Jaką część WSZYSTKICH stron internetowych, według szacunków, obsługuje WordPress?",
            o: ["Ponad 40%", "Około 1%", "Około 10%", "100%"], a: 0,
            h: ["Wśród stron na CMS to ponad 60%.", "Wśród wszystkich stron – mniej, ale nadal dużo.", "Ponad 40%."],
            why: "WordPress obsługuje ponad 40% wszystkich stron i ponad 60% stron na CMS." },
          { typ: "wybor", fab: "Formularz generatora AI jest po angielsku.",
            q: "W jakim języku można wpisać opis witryny w generatorze AI Mobirise?",
            o: ["Także po polsku", "Tylko po angielsku", "Tylko w HTML", "Tylko kodem CSS"], a: 0,
            h: ["Podręcznik podaje polski przykład.", "„Przygotuj stronę o egipskich piramidach”.", "Po polsku też."],
            why: "Formularz jest po angielsku, ale opis można wpisać po polsku." },
          { typ: "blad", fab: "{wrog} rozpuścił plotki o CMS.",
            q: "Kliknij zdanie, które jest NIEPRAWDZIWE.",
            el: ["W CMS o wyglądzie decyduje szablon.", "Do korzystania z narzędzi wizualnych trzeba znać HTML i CSS.", "Mobirise działa w systemach Windows i macOS.", "Treścią w CMS zarządzamy przez interfejs graficzny."], a: 1,
            h: ["Po co są narzędzia wizualne?", "Stronę buduje się z gotowych bloków.", "Znajomość kodu nie jest konieczna."],
            why: "Narzędzia do wizualnego tworzenia treści nie wymagają znajomości HTML i CSS." },
          { typ: "kat", fab: "{szef} porównuje ręczne pisanie kodu z użyciem CMS lub edytora wizualnego.",
            q: "Gdzie zwykle ta cecha jest prawdziwa?",
            wz: [
              { el: ["Pełna kontrola nad każdym szczegółem", "Szybkie tworzenie strony bez znajomości kodu", "Wymaga znajomości HTML i CSS", "Gotowe szablony i wtyczki"], kat: ["Ręczne pisanie kodu", "CMS lub edytor wizualny"], a: [0, 1, 0, 1] },
              { el: ["Strona może być lżejsza i dokładnie dopasowana", "Łatwa zmiana treści przez osoby bez wiedzy technicznej", "Każdy element trzeba napisać samodzielnie", "Treść można edytować w panelu administracyjnym"], kat: ["Ręczne pisanie kodu", "CMS lub edytor wizualny"], a: [0, 1, 0, 1] }
            ],
            el: ["a"], kat: ["a"], a: [0],
            h: ["Kod daje kontrolę, ale wymaga wiedzy.", "CMS i edytory ułatwiają pracę.", "Szablony przyspieszają tworzenie."],
            why: "Ręczny kod daje pełną kontrolę kosztem wiedzy i czasu, a CMS/edytor wizualny przyspiesza pracę." },
          { typ: "kolej", fab: "{pomocnik} sprawdza, czy znasz procedurę publikowania treści.",
            q: "Ułóż kroki w prawidłowej kolejności.",
            wz: [
              { el: ["Zaloguj się do panelu administracyjnego", "Utwórz nowy wpis lub stronę", "Wpisz treść i dodaj zdjęcia", "Opublikuj i sprawdź efekt na stronie"] },
              { el: ["Wybierz szablon witryny", "Dodaj nową stronę", "Uzupełnij treść i obrazy", "Zapisz lub opublikuj witrynę"] }
            ],
            el: ["a", "b"],
            h: ["Najpierw dostęp lub szablon.", "Treść dodajesz po utworzeniu strony.", "Publikacja na końcu."],
            why: "Najpierw logowanie lub szablon, potem nowa strona, treść i publikacja." },
          { typ: "wiele", fab: "{szef} zbiera wiedzę o CMS.",
            q: "x",
            wz: [
              { q: "Zaznacz WSZYSTKIE prawdziwe zdania o CMS.", o: ["Treść można zmieniać bez znajomości kodu", "Wygląd zapewnia szablon", "Można rozszerzać możliwości wtyczkami", "Strona zawsze działa bez serwera", "Zmiana treści wymaga ręcznej edycji plików HTML"], a: [0, 1, 2] },
              { q: "Zaznacz WSZYSTKIE rzeczy, które można zwykle zmienić w edytorze wizualnym.", o: ["Kolory i czcionki", "Teksty i obrazy", "Kolejność sekcji na stronie", "Rodzaj procesora serwera", "Rozdzielczość monitora odbiorcy"], a: [0, 1, 2] }
            ],
            o: ["a", "b"], a: [0],
            h: ["CMS ułatwia zarządzanie treścią.", "Edytor wizualny zmienia wygląd i treść.", "Sprzętu serwera nie zmieniasz w edytorze."],
            why: "CMS i edytory wizualne umożliwiają zmianę treści i wyglądu bez pisania kodu." },
          { typ: "blad", fab: "{wrog} podrzucił nieprawdziwe zdania o tworzeniu stron.",
            q: "Kliknij zdanie, które jest NIEPRAWDZIWE.", el: ["a", "b"], a: 0,
            wz: [
              { el: ["CMS służy do zarządzania treścią strony.", "Strony z CMS nie mogą mieć własnego wyglądu.", "WYSIWYG pokazuje efekt podczas edycji.", "Treść z SI trzeba sprawdzić przed publikacją."], a: 1 },
              { el: ["Szablon określa wygląd strony.", "Edytory wizualne pozwalają tworzyć strony bez kodu.", "Gotowy szablon można dostosować.", "Treść z SI zawsze jest bezbłędna i nie wymaga sprawdzenia."], a: 3 }
            ],
            h: ["Trzy zdania są prawdziwe.", "Szablony można zmieniać.", "SI bywa nieprecyzyjna."],
            why: "Wygląd strony z CMS można zmieniać, a treść z SI trzeba sprawdzać." }
        ],
        elita: [
          { typ: "wiele", fab: "{szef} chce porównać sposoby tworzenia stron.",
            q: "Zaznacz WSZYSTKIE prawdziwe zdania o CMS.",
            o: ["Oddziela treść od wyglądu", "Treść przechowuje w bazie danych", "Wygląd można zmienić, wybierając szablon", "Wymaga pisania każdej strony od zera w Notatniku", "Działa bez żadnego interfejsu"], a: [0, 1, 2],
            h: ["CMS ma interfejs graficzny.", "Nie trzeba pisać kodu od zera.", "Trzy odpowiedzi są poprawne."],
            why: "CMS oddziela treść (baza danych) od wyglądu (szablon) i zarządza nimi przez interfejs." },
          { typ: "para", fab: "Porównaj CMS z czystym HTML i CSS.",
            q: "Połącz element CMS z jego odpowiednikiem przy ręcznym tworzeniu strony.",
            l: ["Szablon", "Treść w bazie danych"],
            r: ["Arkusz stylów CSS", "Treść zapisana w HTML"],
            h: ["Szablon decyduje o wyglądzie.", "CSS też decyduje o wyglądzie."],
            why: "Szablon odpowiada za wygląd jak CSS, a treść odpowiada zawartości HTML." },
          { typ: "wybor", fab: "Witryna {wrog} ma kilka podstron.",
            q: "Jak w Mobirise nazywa się zestaw kilku stron?",
            o: ["Witryna", "Segment", "Blok", "Szablon"], a: 0,
            h: ["Strona to jeden plik HTML.", "Kilka stron razem…", "Witryna."],
            why: "Kilka stron (plików HTML) tworzy witrynę WWW." },
          { typ: "wybor", fab: "Przy pierwszym uruchomieniu Mobirise prosi o coś.",
            q: "Co trzeba zrobić, aby korzystać z Mobirise?",
            o: ["Założyć konto lub zalogować się (np. kontem Google)", "Kupić serwer", "Znać PHP", "Zainstalować WordPress"], a: 0,
            h: ["Wystarczy adres e-mail.", "Można też użyć Google lub Facebook.", "Konto."],
            why: "Do Mobirise logujemy się kontem e-mail, Google lub Facebook." },
          { typ: "wybor", fab: "Podróbka miała zły opis faktów. {pomocnik} poprawia stronę z AI.",
            q: "Co można zmienić na stronie wygenerowanej przez AI w Mobirise?",
            o: ["Wygląd, układ i zawartość wszystkich bloków", "Tylko kolor tła", "Nic – jest zablokowana", "Tylko tytuł"], a: 0,
            h: ["Strona otwiera się w zwykłym edytorze.", "Bloki są edytowalne.", "Wszystko."],
            why: "Stronę z generatora można dowolnie zmienić: wygląd, układ i zawartość bloków." },
          { typ: "klucz", fab: "Sprawdź na komputerze okno Mobirise.",
            q: "Zadanie praktyczne. Uruchom Mobirise i dodaj do pustej strony jeden segment z kategorii Menu i jeden dowolny inny. Ile segmentów ma teraz strona? Wpisz liczbę.",
            ok: ["2", "dwa"], ph: "liczba",
            h: ["Segment dodasz przyciskiem w prawym dolnym rogu.", "Policz bloki na podglądzie.", "1 + 1."],
            why: "Strona ma dwa segmenty: menu i jeden dodatkowy." },
          { typ: "wybor", fab: "{pomocnik} podpowiada, jakie narzędzie wybrać w danej sytuacji.",
            q: "x",
            wz: [
              { q: "Szkoła chce prowadzić stronę z aktualnościami, które pisze wielu nauczycieli. Co wybierzesz?", o: ["System CMS z panelem i kontami użytkowników", "Jeden plik HTML edytowany w Notatniku", "Edytor graficzny", "Arkusz kalkulacyjny"], a: 0 },
              { q: "Potrzebna jest bardzo prosta strona-wizytówka bez wiedzy technicznej. Co wybierzesz?", o: ["Edytor wizualny (np. generator stron)", "Pisanie własnego frameworka", "Instalację serwera od zera", "Edytor dźwięku"], a: 0 },
              { q: "Tekst na stronie wygenerowała sztuczna inteligencja. Co zrobisz przed publikacją?", o: ["Sprawdzisz fakty i poprawisz błędy", "Opublikujesz bez czytania", "Usuniesz wszystkie nagłówki", "Zamienisz tekst na obraz"], a: 0 }
            ],
            o: ["a", "b"], a: 0,
            h: ["Wiele autorów – CMS.", "Brak wiedzy technicznej – edytor wizualny.", "SI trzeba weryfikować."],
            why: "CMS sprawdza się przy wielu autorach, edytor wizualny – przy prostych stronach, a treść z SI zawsze weryfikujemy." },
          { typ: "wiele", fab: "{szef} układa wnioski do raportu.",
            q: "x",
            wz: [
              { q: "Zaznacz WSZYSTKIE zalety edytorów wizualnych.", o: ["Szybkie tworzenie stron", "Gotowe bloki i szablony", "Brak konieczności pisania kodu", "Pełna kontrola nad każdym znacznikiem HTML w każdej sytuacji", "Gwarantują idealnie zoptymalizowany kod"], a: [0, 1, 2] },
              { q: "Zaznacz WSZYSTKIE zagrożenia przy używaniu treści wygenerowanej przez SI.", o: ["Błędy merytoryczne", "Niezamierzone powtórzenia cudzych treści", "Brak dopasowania do odbiorców", "Zawsze dłuższy czas publikacji", "Niemożność edycji tekstu"], a: [0, 1, 2] }
            ],
            o: ["a", "b"], a: [0],
            h: ["Edytory przyspieszają, ale ograniczają szczegółowość.", "SI może się mylić.", "Treść trzeba dopasować do odbiorców."],
            why: "Edytory wizualne przyspieszają pracę, a treść z SI wymaga weryfikacji i dopasowania." },
          { typ: "para", fab: "{pomocnik} łączy rozwiązania z potrzebami.",
            q: "Połącz element CMS z odpowiednikiem w ręcznym tworzeniu strony.",
            wz: [
              { l: ["Szablon", "Wpis lub strona w panelu", "Baza danych", "Wtyczka"], r: ["Plik CSS z wyglądem strony", "Plik HTML z treścią", "Zapisane na stałe teksty w plikach HTML", "Dodatkowy skrypt lub kod napisany samodzielnie"] }
            ],
            l: ["a"], r: ["a"],
            h: ["Szablon odpowiada za wygląd – czyli CSS.", "Treść to HTML.", "Wtyczka to dodatek do funkcji."],
            why: "Szablon CMS odpowiada plikowi CSS, wpis – plikowi HTML, a wtyczka – dodatkowemu skryptowi." },
          { typ: "blad", fab: "{wrog} podrzucił fałszywe informacje o CMS.",
            q: "Kliknij zdanie, które jest NIEPRAWDZIWE.", el: ["a", "b"], a: 0,
            wz: [
              { el: ["WordPress to przykład CMS.", "Do używania CMS zawsze trzeba znać cały język HTML.", "Hosting to miejsce na serwerze, gdzie działa strona.", "Domena to adres strony w Internecie."], a: 1 },
              { el: ["W CMS można dodawać użytkowników z różnymi uprawnieniami.", "Wtyczki rozszerzają możliwości systemu.", "Szablon pozwala zmienić wygląd strony.", "CMS nie przechowuje żadnych danych, wszystko jest w przeglądarce."], a: 3 }
            ],
            h: ["Trzy zdania są prawdziwe.", "CMS ułatwia pracę bez znajomości kodu.", "Dane są na serwerze."],
            why: "CMS można obsługiwać bez znajomości HTML, a jego dane przechowywane są na serwerze." },
          { typ: "luka", fab: "{szef} kończy podsumowanie.",
            q: "Uzupełnij wnioski.",
            wz: [
              { tx: "Aby strona była dostępna w Internecie, potrzebuje {0} (miejsca na serwerze) i {1} (adresu).", luki: [["hostingu", "kalkulatora", "klawiatury"], ["domeny", "szablonu", "wtyczki"]], a: [0, 0] }
            ],
            tx: "{0}", luki: [["a"]], a: [0],
            h: ["Strona musi gdzieś leżeć.", "Użytkownicy wpisują adres.", "Hosting i domena."],
            why: "Strona potrzebuje hostingu (miejsca na serwerze) i domeny (adresu)." }
        ]
      },
      zagadka: { typ: "wpisz", fab: "Zagadka dodatkowa: WordPress podaje, że użytkownicy tworzą ok. 70 milionów postów miesięcznie.",
                 q: "Ile to milionów postów w ciągu roku?", ok: ["840"], ph: "liczba",
                 h: ["70 × 12."], why: "70 × 12 = 840 milionów." }
    },

    {
      id: "m5", typ: "misja", losuj: 6, lekcja: "Wizualne tworzenie stron (2/2) · segmenty, linki, publikowanie", tytul: { det: "Wyścig publikacji" },
      lekcje: [["l10", "2.3 Segmenty, edycja i hiperłącza"], ["l11", "2.4 Publikowanie witryny"]],
      karta: "c4",
      wstep: W([
        ["n", "Poprzednio: druga podróbka {wrog} powstała w Mobirise z pomocą generatora AI."],
        ["s", "Budujemy stronę ostrzegawczą i publikujemy ją, zanim podróbka zbierze kolejne dane."],
        ["p", "Potrzebne są segmenty, menu, linki i publikacja pod adresem, który ludzie zapamiętają."],
        ["s", "Wybierz poziom."]
      ]),
      koniec: W([
        ["p", "Opublikowane! Nasz adres w domenie mobirisesite.com działa. Podróbka miała adres różniący się jedną literą – już go zgłosiliśmy."],
        ["s", "Ludzie widzą ostrzeżenie. Ale {wrog} zmienia front: zalewa sieć tytułami w stylu „Nie uwierzysz, co zrobiła {agencja}!”."],
        ["s", "Teraz walka o uwagę odbiorców."]
      ]),
      zadania: {
        rekrut: [
          { typ: "wybor", fab: "{pomocnik} szuka przycisku dodawania bloków.",
            q: "Jak nazywa się element, z którego w Mobirise buduje się stronę?",
            o: ["Segment (blok)", "Piksel", "Warstwa", "Komórka"], a: 0,
            h: ["Przeciągasz go do podglądu.", "Są pogrupowane w kategorie.", "Segment."],
            why: "Stronę w Mobirise buduje się z segmentów (bloków)." },
          { typ: "wybor", fab: "Menu nie chce zjechać w dół strony.",
            q: "Dlaczego segmentu Menu nie da się przesunąć w dół?",
            o: ["Bo menu witryny zawsze jest u góry", "Bo jest płatny", "Bo jest obrazkiem", "Bo ma błąd"], a: 0,
            h: ["Gdzie zwykle jest menu?", "Na górze każdej strony.", "Zawsze u góry."],
            why: "Menu zawsze jest u góry strony, dlatego nie ma przycisku przesuwania." },
          { typ: "wybor", fab: "Strona ma działać od razu po wpisaniu adresu.",
            q: "Co znaczy „opublikować stronę”?",
            o: ["Umieścić ją na serwerze dostępnym w Internecie", "Wydrukować ją", "Zapisać jako PDF", "Skopiować do edytora"], a: 0,
            h: ["Strona musi być na serwerze.", "Odbiorcy wpisują adres URL.", "Serwer."],
            why: "Publikowanie to umieszczenie strony na serwerze, zwykle firmy oferującej taką usługę." },
          { typ: "wybor", fab: "Do strony trzeba dodać link do numeru alarmowego agencji.",
            q: "Którą kartę wybierzesz w oknie linku, aby link dzwonił pod numer?",
            o: ["Phone/chat", "Strona", "E-mail", "Plik"], a: 0,
            h: ["Telefon po angielsku.", "phone.", "Phone/chat."],
            why: "Karta Phone/chat tworzy link do numeru telefonu." },
          { typ: "wybor", fab: "Wybrany adres strony jest zajęty.",
            q: "Co zrobi Mobirise, gdy nazwa witryny jest już zajęta?",
            o: ["Poprosi o wybranie innej nazwy", "Nadpisze cudzą witrynę", "Usunie naszą stronę", "Zamknie program"], a: 0,
            h: ["Nie można nadpisać cudzej strony.", "Trzeba wymyślić inną.", "Poprosi o inną."],
            why: "Gdy nazwa jest zajęta, program poprosi o wybranie innej." },
          { typ: "wybor", fab: "{szef} chce zobaczyć, jak strona wygląda na telefonie.",
            q: "Gdzie w Mobirise przełączysz podgląd na smartfon lub tablet?",
            o: ["Na górnym pasku, w środkowej części", "W menu Konto", "W ustawieniach segmentu", "Nie da się"], a: 0,
            h: ["Pasek u góry okna.", "Smartfon, tablet, monitor.", "Środek górnego paska."],
            why: "Na środku górnego paska przełączasz podgląd: smartfon, tablet, monitor." },
          { typ: "kat", fab: "{szef} sprawdza, jakie linki można umieścić na stronie.",
            q: "Dokąd prowadzi link?",
            wz: [
              { el: ["https://agencja.pl", "mailto:biuro@agencja.pl", "tel:+48123456789", "https://szkola.edu.pl"], kat: ["Do strony w Internecie", "Do wysłania e-maila", "Do wykonania połączenia telefonicznego"], a: [0, 1, 2, 0] },
              { el: ["mailto:kontakt@firma.pl", "tel:+48987654321", "http://example.com", "mailto:jan@poczta.pl"], kat: ["Do strony w Internecie", "Do wysłania e-maila", "Do wykonania połączenia telefonicznego"], a: [1, 2, 0, 1] }
            ],
            el: ["a"], kat: ["a"], a: [0],
            h: ["https – strona w sieci.", "mailto – wiadomość e-mail.", "tel – telefon."],
            why: "Link https prowadzi do strony, mailto – do wiadomości e-mail, a tel – do połączenia telefonicznego." },
          { typ: "wybor", fab: "{pomocnik} sprawdza, co znaczy publikowanie.",
            q: "x",
            wz: [
              { q: "Co znaczy „opublikować stronę”?", o: ["Udostępnić ją w Internecie innym osobom", "Wydrukować ją na papierze", "Zapisać ją na pulpicie", "Skopiować ją do notatnika"], a: 0 },
              { q: "Do czego służy podgląd na smartfonie lub tablecie?", o: ["Do sprawdzenia, jak strona wygląda na małych ekranach", "Do wydrukowania strony", "Do zmiany adresu strony", "Do wysyłania poczty"], a: 0 },
              { q: "Po co sprawdzamy stronę po publikacji?", o: ["Żeby upewnić się, że działa poprawnie i linki prowadzą we właściwe miejsca", "Żeby ją usunąć", "Żeby zmienić język", "Żeby wyłączyć serwer"], a: 0 }
            ],
            o: ["a", "b"], a: 0,
            h: ["Publikacja = dostępność w sieci.", "Strony oglądamy na różnych ekranach.", "Testy zawsze po publikacji."],
            why: "Opublikować stronę znaczy udostępnić ją w Internecie; warto sprawdzić ją na różnych ekranach i po publikacji." },
          { typ: "luka", fab: "{pomocnik} dyktuje podstawy publikowania.",
            q: "Uzupełnij zdanie.",
            wz: [
              { tx: "Stronę udostępniamy w Internecie na {0}, a odwiedzający wpisują jej {1}.", luki: [["serwerze (hostingu)", "pendrivie", "pulpicie"], ["adres (domenę)", "rozmiar pliku", "kolor tła"]], a: [0, 0] }
            ],
            tx: "{0}", luki: [["a"]], a: [0],
            h: ["Strona musi być na serwerze.", "Adres pozwala ją znaleźć.", "Hosting + domena."],
            why: "Strona musi być na serwerze (hostingu), a odwiedzający trafiają do niej przez adres (domenę)." },
          { typ: "para", fab: "{szef} układa ściągę z elementów stron.",
            q: "Połącz pojęcie z opisem.",
            wz: [
              { l: ["Segment", "Menu", "Stopka", "Nagłówek strony"], r: ["Gotowy blok strony (np. menu, galeria)", "Lista odnośników do podstron", "Dolna część strony, np. z danymi kontaktowymi", "Górna część strony z tytułem lub logo"] },
              { l: ["Link wewnętrzny", "Link zewnętrzny", "Kotwica", "Podgląd"], r: ["Prowadzi do innej strony w tej samej witrynie", "Prowadzi do strony w innej witrynie", "Link do miejsca na tej samej stronie", "Sprawdzenie wyglądu przed publikacją"] }
            ],
            l: ["a"], r: ["a"],
            h: ["Menu prowadzi do podstron.", "Stopka jest na dole.", "Kotwica prowadzi w obrębie strony."],
            why: "Segment to blok strony, menu – odnośniki, stopka – dolna część, a kotwica – link w obrębie strony." }
        ],
        agent: [
          { typ: "kolej", fab: "Dodaj link do tekstu ostrzeżenia.",
            q: "Ułóż kroki tworzenia linku w Mobirise.",
            el: ["Zaznacz tekst, który ma być linkiem", "Kliknij ikonę łącza na pasku narzędzi", "Wybierz kartę, np. Adres WWW, i wpisz adres", "Zatwierdź wybór"],
            h: ["Najpierw zaznaczenie.", "Pasek pojawi się po zaznaczeniu.", "Zatwierdzenie na końcu."],
            why: "Zaznacz tekst → ikona łącza → karta i adres → zatwierdź." },
          { typ: "para", fab: "Opcje publikowania w Mobirise.",
            q: "Połącz opcję publikowania z opisem.",
            l: ["*.mobirisesite.com", "Folder na lokalnym dysku", "FTP", "Publikuj tylko zmienione"],
            r: ["Darmowy serwer z adresem w domenie Mobirise", "Zapis plików strony na komputerze", "Wysłanie na własny serwer", "Wysyła tylko to, co się zmieniło"],
            h: ["FTP to protokół przesyłania plików.", "Lokalny dysk to Twój komputer.", "Tylko zmienione = szybciej."],
            why: "mobirisesite.com – serwer Mobirise; folder – dysk; FTP – własny serwer; tylko zmienione – szybsza publikacja." },
          { typ: "wiele", fab: "{pomocnik} ustawia wygląd segmentu z ostrzeżeniem.",
            q: "Zaznacz WSZYSTKIE właściwości, które można zmienić w segmencie.",
            o: ["Rozmiar i marginesy", "Wyrównanie zawartości", "Tło: zdjęcie, kolor, nakładka", "Efekt paralaksy", "Rozszerzenie pliku na .exe"], a: [0, 1, 2, 3],
            h: ["Rozszerzenie pliku nie ma tu sensu.", "Paralaksa to wolniej przewijane tło.", "Cztery odpowiedzi są poprawne."],
            why: "W segmencie zmienisz m.in. rozmiar, marginesy, wyrównanie, tło i paralaksę." },
          { typ: "wybor", fab: "Ten sam blok z ostrzeżeniem trafi na kilka stron.",
            q: "Co zrobić, aby wielokrotnie używać tego samego segmentu?",
            o: ["Dodać go do Segmentów Użytkownika", "Za każdym razem budować od nowa", "Opublikować go osobno", "Zapisać jako JPEG"], a: 0,
            h: ["Ikona strzałki w dół na pasku segmentu.", "Segment zapisany do ponownego użycia.", "Segmenty Użytkownika."],
            why: "Segmenty Użytkownika przechowują Twoje bloki do ponownego użycia." },
          { typ: "wybor", fab: "Menu dodane na pierwszej stronie…",
            q: "Co dzieje się z segmentem z kategorii Menu na kolejnych stronach witryny?",
            o: ["Pojawia się na nich automatycznie", "Znika", "Trzeba go zbudować od nowa", "Zamienia się w stopkę"], a: 0,
            h: ["Menu ma być wszędzie takie samo.", "Powtarza się na każdej stronie.", "Pojawia się samo."],
            why: "Segmenty z kategorii Menu powtarzają się na każdej stronie witryny." },
          { typ: "blad", fab: "{wrog} pisze, że publikowanie jest „natychmiastowe i nieodwracalne”.",
            q: "Kliknij zdanie, które jest NIEPRAWDZIWE.",
            el: ["Po publikacji dostajesz adres URL do przekazania innym.", "Publikowanie trwa zawsze dokładnie sekundę, niezależnie od witryny.", "Strona może być linkiem do pliku do pobrania.", "Obrazek może być linkiem."], a: 1,
            h: ["Od czego zależy czas wysyłania?", "Wielkość witryny i prędkość łącza.", "Fałszywe jest zdanie o sekundzie."],
            why: "Czas publikacji zależy od wielkości witryny i prędkości łącza." },
          { typ: "kolej", fab: "{szef} sprawdza, czy znasz procedurę publikowania.",
            q: "Ułóż kroki w prawidłowej kolejności.",
            wz: [
              { el: ["Sprawdź stronę w podglądzie na komputerze i telefonie", "Wybierz miejsce publikacji", "Opublikuj stronę", "Sprawdź adres i działanie linków w Internecie"] },
              { el: ["Utwórz stronę i dodaj segmenty", "Dodaj linki w menu", "Sprawdź podgląd", "Opublikuj witrynę"] }
            ],
            el: ["a", "b"],
            h: ["Sprawdzenie przed publikacją.", "Wybór miejsca poprzedza publikację.", "Po publikacji testujesz adres."],
            why: "Najpierw tworzymy i sprawdzamy, potem wybieramy miejsce i publikujemy, a na końcu testujemy w sieci." },
          { typ: "wiele", fab: "{pomocnik} sprawdza, co można zmienić w segmentach.",
            q: "x",
            wz: [
              { q: "Zaznacz WSZYSTKIE właściwości, które zwykle można zmienić w segmencie strony.", o: ["Tekst", "Kolor tła", "Zdjęcie", "Rodzaj procesora serwera", "Dźwięk systemowy komputera"], a: [0, 1, 2] },
              { q: "Zaznacz WSZYSTKIE elementy, do których można dodać link.", o: ["Tekst", "Obraz", "Przycisk", "Dźwięk systemowy", "Pasek zadań Windows"], a: [0, 1, 2] }
            ],
            o: ["a", "b"], a: [0],
            h: ["Segment ma tekst, tło i obrazy.", "Link można dodać do elementów klikanych.", "Systemu komputera nie zmienisz w segmencie."],
            why: "W segmencie zmieniamy treść i wygląd, a link można dodać do tekstu, obrazu i przycisku." },
          { typ: "kat", fab: "{szef} sprawdza, jaki link zastosować.",
            q: "Który link wybierzesz?",
            wz: [
              { el: ["Przejście z Strony głównej do Kontaktu w tej samej witrynie", "Odsyłacz do Wikipedii", "Przycisk „Napisz do nas”", "Powrót do strony głównej witryny"], kat: ["Link wewnętrzny", "Link zewnętrzny", "Link do e-maila"], a: [0, 1, 2, 0] },
              { el: ["Przejście do galerii na tej samej witrynie", "Odnośnik do serwisu zewnętrznej instytucji", "Przycisk wysyłający wiadomość do administratora", "Przejście do podstrony „O nas”"], kat: ["Link wewnętrzny", "Link zewnętrzny", "Link do e-maila"], a: [0, 1, 2, 0] }
            ],
            el: ["a"], kat: ["a"], a: [0],
            h: ["Wewnętrzny – ta sama witryna.", "Zewnętrzny – inny serwis.", "Do e-maila – mailto."],
            why: "Link wewnętrzny prowadzi w obrębie witryny, zewnętrzny – do innej strony, a mailto – do wiadomości e-mail." },
          { typ: "blad", fab: "{wrog} podrzucił fałszywe wskazówki o publikowaniu.",
            q: "Kliknij zdanie, które jest NIEPRAWDZIWE.", el: ["a", "b"], a: 0,
            wz: [
              { el: ["Przed publikacją warto sprawdzić podgląd strony.", "Po publikacji strony nie można już jej zmienić.", "Linki trzeba sprawdzić po publikacji.", "Strona powinna dobrze wyglądać także na telefonie."], a: 1 },
              { el: ["Menu pomaga poruszać się po witrynie.", "Stopka często zawiera dane kontaktowe.", "Adres strony powinien być łatwy do zapamiętania.", "Linki nie wymagają sprawdzenia po publikacji."], a: 3 }
            ],
            h: ["Trzy zdania są prawdziwe.", "Stronę można poprawiać i publikować ponownie.", "Linki zawsze testujemy."],
            why: "Opublikowaną stronę można zmieniać, a działanie linków zawsze sprawdzamy." }
        ],
        elita: [
          { typ: "kolej", fab: "Opublikuj stronę ostrzegawczą.",
            q: "Ułóż kroki publikowania w Mobirise.",
            el: ["Kliknij Publikuj w prawym górnym rogu", "Zaznacz opcję *.mobirisesite.com", "Wpisz nazwę, która będzie częścią adresu", "Kliknij Publikuj i przekaż otrzymany adres"],
            h: ["Najpierw przycisk Publikuj.", "Nazwa przed potwierdzeniem.", "Adres dostajesz na końcu."],
            why: "Publikuj → opcja mobirisesite.com → nazwa → Publikuj → adres URL." },
          { typ: "wybor", fab: "Długi artykuł o oszustwie trzeba uporządkować.",
            q: "Co pomoże czytelnikom poruszać się po długim artykule?",
            o: ["Spis treści, którego elementy są linkami do fragmentów strony", "Jeden ogromny akapit", "Usunięcie nagłówków", "Brak menu"], a: 0,
            h: ["Linki mogą prowadzić do fragmentów strony.", "Na początku artykułu.", "Spis treści."],
            why: "Spis treści z linkami do fragmentów ułatwia nawigację po długim tekście." },
          { typ: "wybor", fab: "Gdzie znajdziesz projekt, by go wyeksportować?",
            q: "Gdzie w Mobirise wyeksportujesz projekt witryny?",
            o: ["Witryny → Ustawienia witryny", "Konto → Dodatki", "Strony → Usuń", "Pomoc"], a: 0,
            h: ["Dotyczy całej witryny.", "Menu Witryny.", "Ustawienia witryny."],
            why: "Projekt eksportujemy w Witryny → Ustawienia witryny." },
          { typ: "wpisz", fab: "Witryna ma nazwę agencja-ostrzega i opublikowano ją na darmowym serwerze Mobirise.",
            q: "Jaki będzie jej adres? Wpisz bez https://.",
            ok: ["agencja-ostrzega.mobirisesite.com"], ph: "nazwa.domena",
            h: ["Nazwa jest częścią adresu.", "Domena: mobirisesite.com.", "nazwa.mobirisesite.com"],
            why: "Adres to nazwa + .mobirisesite.com." },
          { typ: "wiele", fab: "{szef} prosi o listę rzeczy, które mogą być linkiem w Mobirise.",
            q: "Zaznacz WSZYSTKIE elementy, do których można dodać link.",
            o: ["Tekst", "Zdjęcie", "Przycisk", "Kolor tła segmentu"], a: [0, 1, 2],
            h: ["Kolor tła nie jest klikalnym elementem.", "Zdjęcie ma pole Łącze obrazka.", "Trzy odpowiedzi są poprawne."],
            why: "W Mobirise link można dodać do tekstu, zdjęcia i przycisku." },
          { typ: "wybor", fab: "Strona ma działać na komputerach w pracowni bez Internetu.",
            q: "Którą opcję publikacji wybierzesz?",
            o: ["Folder na lokalnym dysku", "*.mobirisesite.com", "FTP", "Publikuj tylko zmienione"], a: 0,
            h: ["Nie ma Internetu.", "Pliki muszą być na komputerze.", "Lokalny dysk."],
            why: "Bez Internetu publikujemy do folderu na lokalnym dysku." },
          { typ: "wybor", fab: "{pomocnik} diagnozuje problemy z publikacją.",
            q: "x",
            wz: [
              { q: "Po opublikowaniu strony link w menu prowadzi do pustej strony. Co sprawdzisz?", o: ["Adres docelowy linku i nazwę podstrony", "Czcionkę nagłówka", "Rozmiar pliku zdjęcia", "Kolor tła"], a: 0 },
              { q: "Na telefonie tekst nachodzi na zdjęcie. Co warto zrobić?", o: ["Sprawdzić i poprawić widok mobilny w podglądzie", "Usunąć menu", "Zmniejszyć rozdzielczość monitora", "Zmienić nazwę witryny"], a: 0 },
              { q: "Chcesz, aby osoby odwiedzające strony mogły szybko do Ciebie zadzwonić z telefonu. Co dodasz?", o: ["Link z numerem telefonu (tel:)", "Link do e-maila", "Zdjęcie telefonu", "Tabelę z numerami"], a: 0 }
            ],
            o: ["a", "b"], a: 0,
            h: ["Błąd w linku to zwykle zły adres.", "Widok mobilny sprawdzasz w podglądzie.", "tel: otwiera połączenie."],
            why: "Błędy linków poprawiamy w adresie docelowym, układ na telefonie – w widoku mobilnym, a numer telefonu – linkiem tel:." },
          { typ: "wiele", fab: "{szef} układa listę kontrolną publikacji.",
            q: "x",
            wz: [
              { q: "Zaznacz WSZYSTKIE rzeczy, które sprawdzisz przed publikacją strony.", o: ["Poprawność tekstu i literówki", "Działanie linków", "Wygląd na komputerze i telefonie", "Rodzaj procesora serwera", "Kolor kabla sieciowego"], a: [0, 1, 2] },
              { q: "Zaznacz WSZYSTKIE elementy, które poprawiają wygodę poruszania się po długim artykule.", o: ["Spis treści z odnośnikami do sekcji", "Wyraźne nagłówki", "Przycisk powrotu na górę strony", "Ukryty tekst", "Brak nagłówków"], a: [0, 1, 2] }
            ],
            o: ["a", "b"], a: [0],
            h: ["Kontrola obejmuje treść i wygląd.", "Nawigacja to menu, spis treści i nagłówki.", "Sprzętu serwera nie sprawdzasz."],
            why: "Przed publikacją sprawdzamy treść, linki i wygląd na różnych ekranach; nawigację ułatwiają spis treści i nagłówki." },
          { typ: "luka", fab: "{pomocnik} kończy opis procesu.",
            q: "Uzupełnij zdania.",
            wz: [
              { tx: "Link do miejsca na tej samej stronie nazywamy {0}, a link do innej witryny – {1}.", luki: [["kotwicą", "stopką", "segmentem"], ["zewnętrznym", "wewnętrznym", "pustym"]], a: [0, 0] }
            ],
            tx: "{0}", luki: [["a"]], a: [0],
            h: ["Kotwica prowadzi na tej samej stronie.", "Zewnętrzny – poza witrynę.", "Wewnętrzny – w obrębie witryny."],
            why: "Kotwica prowadzi do miejsca na tej samej stronie, a link zewnętrzny – poza witrynę." },
          { typ: "kolej", fab: "{szef} chce zobaczyć pełną procedurę.",
            q: "Ułóż kroki tworzenia i udostępniania witryny.",
            wz: [
              { el: ["Zaplanuj podstrony i menu", "Zbuduj strony z segmentów", "Dodaj linki i sprawdź podgląd", "Opublikuj witrynę i przetestuj ją"] }
            ],
            el: ["a", "b"],
            h: ["Najpierw plan.", "Potem budowa.", "Publikacja i testy na końcu."],
            why: "Zaczynamy od planu, potem budujemy strony, dodajemy linki i sprawdzamy podgląd, a na końcu publikujemy i testujemy." }
        ]
      },
      zagadka: { typ: "wpisz", fab: "Zagadka dodatkowa: adres podróbki różni się od naszego jedną literą: agencja-0strzega zamiast agencja-ostrzega.",
                 q: "Jaki znak podstawił {wrog} zamiast litery „o”?", ok: ["0", "zero"], ph: "znak",
                 h: ["To cyfra, a nie litera."], why: "W adresie podróbki zamiast litery „o” jest cyfra zero." }
    },

    {
      id: "m6", typ: "misja", losuj: 6, lekcja: "Publikowanie w sieci (1/3) · odbiorcy i teksty", tytul: { det: "Wojna o kliknięcia" },
      lekcje: [["l12", "3.1 Jak zainteresować odbiorców"], ["l13", "3.2 Teksty informacyjne"]],
      wstep: W([
        ["n", "Poprzednio: nasza strona ostrzegawcza działa, ale {wrog} zalewa sieć sensacyjnymi tytułami."],
        ["p", "„Nie uwierzysz, co ukrywa {agencja}!” – klikają tysiące. A w środku nic prawdziwego."],
        ["s", "Musimy pisać lepiej niż on, ale uczciwie. Poznaj zasady publikowania treści dla odbiorców."],
        ["s", "Wybierz poziom."]
      ]),
      koniec: W([
        ["p", "Nasz tekst zgodny z zasadą 5W ma więcej udostępnień niż clickbaity {wrog}!"],
        ["s", "Ludzie wracają tam, gdzie dostają prawdziwe informacje. Ale {wrog} odpowiada… grafikami."],
        ["n", "W sieci pojawiają się banery i plakaty z logo {agencja} – w trochę innych kolorach i z inną czcionką."]
      ]),
      zadania: {
        rekrut: [
          { typ: "wybor", fab: "Tytuł {wrog}: „Nie uwierzysz, co się stało!”.",
            q: "Jak nazywa się tytuł kuszący do kliknięcia, ale mylący co do zawartości?",
            o: ["Clickbait", "Lid", "Hashtag", "Konspekt"], a: 0,
            h: ["click + bait (przynęta).", "Jest bardzo negatywnie odbierany.", "Click…"],
            why: "Clickbait to tytuł-przynęta, który obiecuje więcej, niż zawiera materiał." },
          { typ: "wybor", fab: "Pod tytułem jest krótka zapowiedź treści.",
            q: "Jak nazywa się krótka zapowiedź treści?",
            o: ["Lid", "Clickbait", "Dżingiel", "Sygnet"], a: 0,
            h: ["Po angielsku lead.", "Stoi zaraz pod tytułem.", "Lid."],
            why: "Lid (ang. lead) to krótka zapowiedź treści." },
          { typ: "wybor", fab: "Od czego zaczynamy przygotowanie tekstu ostrzegawczego?",
            q: "Co jest pierwszym krokiem przygotowania publikacji?",
            o: ["Zrobienie planu", "Wymyślenie tytułu", "Publikacja", "Wybór reklamy"], a: 0,
            h: ["Tytuł przychodzi później.", "Najpierw zarys.", "Plan."],
            why: "Najpierw robimy plan, potem go analizujemy, ustalamy objętość i tytuł." },
          { typ: "wybor", fab: "Tekst {wrog} ciągnie się bez końca.",
            q: "Co dzieje się z uwagą odbiorców, gdy materiał jest coraz dłuższy?",
            o: ["Spada", "Rośnie", "Nie zmienia się", "Zależy od koloru"], a: 0,
            h: ["Długi tekst męczy.", "Im dłużej, tym…", "…mniejsza uwaga."],
            why: "Wraz ze wzrostem objętości uwaga odbiorców spada." },
          { typ: "para", fab: "Zasada 5W pomoże napisać dobre ostrzeżenie.",
            q: "Połącz angielskie pytanie z polskim.",
            l: ["Who?", "What?", "Where?", "When?", "Why?"],
            r: ["Kto?", "Co?", "Gdzie?", "Kiedy?", "Dlaczego?"],
            h: ["Where – gdzie.", "When – kiedy.", "Why – dlaczego."],
            why: "5W: Who – kto, What – co, Where – gdzie, When – kiedy, Why – dlaczego." },
          { typ: "wybor", fab: "Konspekt ostrzeżenia ma kilka punktów.",
            q: "Czym jest konspekt?",
            o: ["Zarysem tekstu w punktach", "Gotowym artykułem", "Rodzajem filmu", "Nazwą serwisu"], a: 0,
            h: ["Przygotowujesz go przed pisaniem.", "Składa się z punktów.", "Zarys."],
            why: "Konspekt to zarys tekstu w punktach." },
          { typ: "kat", fab: "{szef} ocenia tytuły materiałów.",
            q: "Czy tytuł jest rzetelny, czy to clickbait?",
            wz: [
              { el: ["Jak zabezpieczyć konto – 5 prostych kroków", "Nie uwierzysz, co zrobił ten informatyk!", "Wyniki testu wydajności laptopów", "Ten trik zmieni Twoje życie na zawsze!"], kat: ["Rzetelny", "Clickbait"], a: [0, 1, 0, 1] },
              { el: ["Jak zrobić kopię zapasową plików", "Szok! Lekarze go nienawidzą!", "Instrukcja zakładania konta e-mail", "Zobacz, co się stało później!"], kat: ["Rzetelny", "Clickbait"], a: [0, 1, 0, 1] }
            ],
            el: ["a"], kat: ["a"], a: [0],
            h: ["Rzetelny tytuł mówi, o czym jest tekst.", "Clickbait kusi emocjami i niedomówieniem.", "Szukaj przesady i tajemnicy."],
            why: "Rzetelny tytuł informuje o treści, a clickbait kusi emocjami i nie mówi, o czym jest tekst." },
          { typ: "wybor", fab: "{pomocnik} sprawdza podstawy przygotowania publikacji.",
            q: "x",
            wz: [
              { q: "Co jest pierwszym krokiem przygotowania publikacji?", o: ["Ustalenie odbiorców i celu", "Wybór koloru czcionki", "Zrobienie zdjęć", "Wydrukowanie tekstu"], a: 0 },
              { q: "Co to jest konspekt?", o: ["Plan z najważniejszymi punktami publikacji", "Gotowy artykuł", "Zdjęcie do publikacji", "Tytuł materiału"], a: 0 },
              { q: "Co to jest lead?", o: ["Krótka zapowiedź treści na początku tekstu", "Ostatni akapit", "Podpis zdjęcia", "Przypis"], a: 0 }
            ],
            o: ["a", "b"], a: 0,
            h: ["Najpierw – dla kogo i po co.", "Konspekt to plan.", "Lead zachęca do czytania."],
            why: "Publikację zaczynamy od ustalenia odbiorców i celu, a konspekt to plan treści." },
          { typ: "wpisz", ph: "liczba minut", q: "x", why: "x", fab: "{pomocnik} szacuje czas czytania artykułów.",
            gen: (r) => { const m = r.int(2, 10), s = m * 200; return { q: `Artykuł ma ${s} słów. Czytasz średnio 200 słów na minutę. Ile minut zajmie przeczytanie artykułu?`, ok: [String(m)], why: `${s} : 200 = ${m} minut.` }; },
            h: ["Podziel liczbę słów przez tempo czytania.", "Tempo to 200 słów na minutę.", "Wynik to liczba minut."] },
          { typ: "luka", fab: "{szef} dyktuje podstawy dobrego tekstu.",
            q: "Uzupełnij zdanie.",
            wz: [
              { tx: "Tytuł powinien być {0}, a materiał dopasowany do {1}.", luki: [["zgodny z treścią", "jak najdłuższy", "pełen wykrzykników"], ["odbiorców", "koloru tła", "marki procesora"]], a: [0, 0] }
            ],
            tx: "{0}", luki: [["a"]], a: [0],
            h: ["Tytuł nie może oszukiwać.", "Piszemy dla czytelników.", "Zgodność z treścią."],
            why: "Tytuł ma być zgodny z treścią, a materiał dopasowany do odbiorców." }
        ],
        agent: [
          { typ: "wybor", fab: "Nasz tekst trzeba będzie może skrócić.",
            q: "Jak układamy punkty w formie odwróconej piramidy?",
            o: ["Od najważniejszych do najmniej ważnych", "Od najmniej ważnych", "Alfabetycznie", "Losowo"], a: 0,
            h: ["Przy skracaniu usuwamy koniec.", "Najważniejsze musi zostać.", "Najważniejsze na początku."],
            why: "Najważniejsze informacje są na początku, więc przy skracaniu można usunąć końcówkę." },
          { typ: "wiele", fab: "Co zrobić, aby ludzie wracali do naszej strony?",
            q: "Zaznacz WSZYSTKIE sposoby na utrzymanie uwagi odbiorców.",
            o: ["Publikować systematycznie", "Aktualizować treści", "Odpowiadać na pytania odbiorców", "Publikować tylko sprawdzone informacje", "Używać clickbaitów", "Nie czytać komentarzy"], a: [0, 1, 2, 3],
            h: ["Clickbait zniechęca.", "Komunikacja z odbiorcami pomaga.", "Cztery odpowiedzi są poprawne."],
            why: "Uwagę utrzymują systematyczność, aktualność, kontakt z odbiorcami i sprawdzone informacje." },
          { typ: "kolej", fab: "Przygotuj artykuł ostrzegawczy krok po kroku.",
            q: "Ułóż kroki przygotowania treści publikacji.",
            el: ["Zrób plan (konspekt)", "Poddaj plan krytycznej analizie", "Ustal objętość", "Wymyśl tytuł", "Wykonaj plan i opublikuj"],
            h: ["Plan jest pierwszy.", "Tytuł przed realizacją.", "Publikacja na końcu."],
            why: "Plan → analiza → objętość → tytuł → realizacja i publikacja." },
          { typ: "wybor", fab: "{pomocnik} chce, by artykuł był w organicznych wynikach wyszukiwania.",
            q: "Co oznaczają „organiczne” wyniki wyszukiwania?",
            o: ["Wyniki nieopłacane", "Wyniki o przyrodzie", "Reklamy", "Wyniki tylko z Polski"], a: 0,
            h: ["Przeciwieństwo reklam.", "Nikt za nie nie płaci.", "Nieopłacane."],
            why: "Organiczne wyniki to te, za które nikt nie zapłacił." },
          { typ: "wybor", fab: "W tekście chcemy napisać, kiedy pojawiła się podróbka.",
            q: "Dlaczego nie pisze się w publikacji „dziś” ani „w zeszłym tygodniu”?",
            o: ["Bo nie wiadomo, kiedy odbiorca przeczyta tekst", "Bo to błędy ortograficzne", "Bo wyszukiwarki tego nie lubią", "Bo zajmuje to za dużo miejsca"], a: 0,
            h: ["Tekst czytają też po miesiącu.", "„Dziś” zmienia znaczenie.", "Podaj datę."],
            why: "Odbiorca może przeczytać tekst w innym czasie – lepiej podać konkretną datę." },
          { typ: "blad", fab: "{wrog} rozsyła „poradnik dla twórców”.",
            q: "Kliknij zdanie, które jest NIEPRAWDZIWE.",
            el: ["Tytuł musi odpowiadać tematowi.", "Hashtagi porządkują publikacje.", "Materiał z SI można publikować bez sprawdzania.", "Reklamy nie mogą być nachalne ani oszukiwać."], a: 2,
            h: ["SI może się mylić.", "Treści z SI trzeba weryfikować.", "Fałszywe jest zdanie o SI."],
            why: "Materiały przygotowane z użyciem SI trzeba sprawdzić w rzetelnych źródłach przed publikacją." },
          { typ: "kolej", fab: "{szef} układa plan tworzenia publikacji.",
            q: "Ułóż kroki w prawidłowej kolejności.",
            wz: [
              { el: ["Ustal odbiorców i cel", "Zbierz i sprawdź informacje", "Napisz konspekt i tekst", "Opublikuj i sprawdź reakcję odbiorców"] },
              { el: ["Wybierz temat i grupę odbiorców", "Przygotuj konspekt", "Napisz treść i dodaj tytuł z leadem", "Sprawdź tekst i opublikuj"] }
            ],
            el: ["a", "b"],
            h: ["Najpierw odbiorcy i cel.", "Informacje przed pisaniem.", "Publikacja na końcu."],
            why: "Publikację planujemy: odbiorcy i cel, informacje, konspekt i tekst, a na końcu publikacja." },
          { typ: "kat", fab: "{pomocnik} układa tekst w odwróconą piramidę.",
            q: "Na którym miejscu powinna znaleźć się informacja?",
            wz: [
              { el: ["Najważniejsza wiadomość: co się stało", "Szczegóły techniczne", "Kto, gdzie i kiedy", "Dodatkowe ciekawostki"], kat: ["Na początku tekstu", "Dalej w tekście"], a: [0, 1, 0, 1] },
              { el: ["Główny wniosek", "Opis tła historycznego", "Najważniejsze fakty", "Cytaty i przykłady"], kat: ["Na początku tekstu", "Dalej w tekście"], a: [0, 1, 0, 1] }
            ],
            el: ["a"], kat: ["a"], a: [0],
            h: ["Odwrócona piramida: ważne na górze.", "Szczegóły i ciekawostki później.", "Czytelnik może przestać czytać w każdej chwili."],
            why: "W odwróconej piramidzie najważniejsze informacje umieszczamy na początku, a szczegóły dalej." },
          { typ: "wiele", fab: "{szef} zbiera sposoby na utrzymanie uwagi odbiorców.",
            q: "x",
            wz: [
              { q: "Zaznacz WSZYSTKIE sposoby na utrzymanie uwagi odbiorców.", o: ["Krótkie akapity", "Tytuły śródtekstowe", "Obrazy lub grafiki", "Jak najdłuższe zdania", "Wielki blok tekstu bez przerw"], a: [0, 1, 2] },
              { q: "Zaznacz WSZYSTKIE cechy dobrego tytułu.", o: ["Informuje o treści", "Jest zwięzły", "Zawiera słowa, których szukają odbiorcy", "Zawiera wyłącznie emocje bez informacji", "Ma kilkadziesiąt wyrazów"], a: [0, 1, 2] }
            ],
            o: ["a", "b"], a: [0],
            h: ["Ułatw czytanie.", "Tytuł ma informować.", "Unikaj ściany tekstu."],
            why: "Uwagę utrzymują krótkie akapity, nagłówki i obrazy, a dobry tytuł jest zwięzły i informuje o treści." },
          { typ: "blad", fab: "{wrog} podrzucił fałszywe porady dla autorów.",
            q: "Kliknij zdanie, które jest NIEPRAWDZIWE.", el: ["a", "b"], a: 0,
            wz: [
              { el: ["Odbiorców dobiera się przed napisaniem tekstu.", "Im dłuższy tekst, tym więcej osób przeczyta go do końca.", "Konspekt pomaga uporządkować treść.", "Lead zapowiada treść artykułu."], a: 1 },
              { el: ["Treść trzeba sprawdzić przed publikacją.", "Tytuł powinien odpowiadać treści.", "Dobór języka zależy od odbiorców.", "Do publikacji w sieci wystarczy jeden akapit bez żadnych nagłówków."], a: 3 }
            ],
            h: ["Trzy zdania są prawdziwe.", "Długie teksty męczą odbiorców.", "Struktura ułatwia czytanie."],
            why: "Zbyt długie teksty zniechęcają, a strukturę (nagłówki, akapity) warto stosować." }
        ],
        elita: [
          { typ: "para", fab: "Zaproszenie na webinarium ostrzegawcze według 5W.",
            q: "Połącz pytanie z fragmentem zaproszenia.",
            l: ["Kto?", "Co?", "Gdzie?", "Kiedy?", "Dlaczego?"],
            r: ["Ekspert od bezpieczeństwa z {agencja}", "Webinarium o fałszywych stronach", "Online, link na naszej stronie", "15 listopada, godz. 18:00", "Aby nie dać się oszukać podróbkom"],
            h: ["Kiedy = data.", "Gdzie = miejsce (także w sieci).", "Dlaczego = cel."],
            why: "5W: osoba, temat, miejsce, termin i cel wydarzenia." },
          { typ: "wybor", fab: "Microsoft opublikował ten sam artykuł z dwoma tytułami.",
            q: "Czego uczy przykład z tytułami „10 smart tips…” i „10 key tips…”?",
            o: ["Że drobna zmiana tytułu mocno zmienia liczbę czytelników", "Że tytuł nie ma znaczenia", "Że krótsze teksty są gorsze", "Że należy pisać po angielsku"], a: 0,
            h: ["Drugi tytuł przyciągnął kilka razy więcej osób.", "Różniły się jednym słowem.", "Siła tytułu."],
            why: "Jedno słowo w tytule zwiększyło liczbę czytelników kilka razy." },
          { typ: "wybor", fab: "Budujemy markę {agencja} w sieci.",
            q: "Gdzie umieścić własne nazwisko lub pseudonim, budując markę?",
            o: ["Dalej, po interesującym tytule", "Na samym początku, przed tytułem", "Nigdzie", "Tylko w stopce"], a: 0,
            h: ["Najpierw trzeba przyciągnąć uwagę.", "Tytuł jest pierwszy.", "Nazwisko dalej."],
            why: "Na początku interesujący tytuł, a nazwisko lub pseudonim dalej." },
          { typ: "wpisz", fab: "Uzupełnij zasadę: teksty dla osób z niższym wykształceniem testuje się na osobach, które zaznaczają fragmenty…",
            q: "…jakie? (jedno słowo)",
            ok: ["niezrozumiałe", "niezrozumiale"], ph: "jedno słowo",
            h: ["Chodzi o przystępność.", "Fragmenty trudne do zrozumienia.", "nie…"],
            why: "Testerzy zaznaczają niezrozumiałe fragmenty, dzięki czemu redaktorzy piszą przystępniej." },
          { typ: "wiele", fab: "{szef} sprawdza artykuł przed publikacją.",
            q: "Zaznacz WSZYSTKIE rzeczy, które sprawdzamy przed publikacją.",
            o: ["Imiona i nazwiska", "Adresy i dane teleadresowe", "Daty", "Nazwy", "Kolor kursora myszy"], a: [0, 1, 2, 3],
            h: ["Błąd w danych podważa wiarygodność.", "Kursor nie ma znaczenia.", "Cztery odpowiedzi są poprawne."],
            why: "Sprawdzamy imiona, nazwiska, nazwy, adresy, daty i dane teleadresowe." },
          { typ: "wybor", fab: "{pomocnik} chce, by SI pomogła napisać tekst.",
            q: "Co warto zawrzeć w zapytaniu do SI o tekst?",
            o: ["Dla kogo jest tekst i jaką ma mieć długość", "Tylko jedno słowo", "Hasło do konta", "Nic – SI sama wie"], a: 0,
            h: ["Odbiorca: wiek, wykształcenie, zainteresowania.", "I objętość.", "Odbiorca i długość."],
            why: "W zapytaniu określamy odbiorcę (wiek, wykształcenie, zainteresowania) i długość tekstu." },
          { typ: "wpisz", ph: "liczba", q: "x", why: "x", fab: "{szef} liczy zasięg publikacji.",
            gen: (r) => { const w = r.int(2, 9) * 1000, p = [2, 5, 10, 20][r.int(0, 3)]; return { q: `Post obejrzało ${w} osób, a ${p}% z nich kliknęło link. Ile osób kliknęło?`, ok: [String(w * p / 100)], why: `${p}% z ${w} to ${w * p / 100} osób.` }; },
            h: ["Policz procent z liczby osób.", "p% = p/100.", "Wynik to liczba osób."] },
          { typ: "wybor", fab: "{pomocnik} podpowiada, jak poprawić publikacje.",
            q: "x",
            wz: [
              { q: "Gdzie umieścić własne nazwisko lub pseudonim, budując markę autora?", o: ["W podpisie pod każdą publikacją", "Tylko w prywatnych wiadomościach", "W ukrytym akapicie", "Nigdzie"], a: 0 },
              { q: "Co warto zawrzeć w poleceniu dla SI, aby otrzymać dobry tekst?", o: ["Odbiorców, cel, styl i długość tekstu", "Tylko słowo „napisz”", "Hasło do konta", "Własne dane osobowe"], a: 0 },
              { q: "Tytuł „10 trików, które musisz znać” uczy, że…", o: ["Liczby i konkret przyciągają, ale tytuł nadal powinien odpowiadać treści", "Tytuły zawsze muszą kłamać", "Liczby w tytułach są zakazane", "Treść nie ma znaczenia"], a: 0 }
            ],
            o: ["a", "b"], a: 0,
            h: ["Marka = rozpoznawalność autora.", "SI potrzebuje kontekstu.", "Tytuł nie może oszukiwać."],
            why: "Podpisujemy swoje publikacje, SI dajemy jasne wskazówki, a tytuł ma odpowiadać treści." },
          { typ: "wiele", fab: "{szef} układa listę kontrolną przed publikacją.",
            q: "x",
            wz: [
              { q: "Zaznacz WSZYSTKIE rzeczy, które sprawdzamy przed publikacją.", o: ["Poprawność merytoryczną", "Błędy językowe i literówki", "Czy materiał pasuje do odbiorców", "Rodzaj klawiatury autora", "Kolor tapety komputera"], a: [0, 1, 2] },
              { q: "Zaznacz WSZYSTKIE sposoby zadbania o wiarygodność publikacji.", o: ["Podanie źródeł", "Sprawdzenie faktów", "Oznaczenie treści generowanych przez SI", "Usunięcie autora z tekstu", "Ukrycie daty publikacji"], a: [0, 1, 2] }
            ],
            o: ["a", "b"], a: [0],
            h: ["Kontrola dotyczy treści i języka.", "Wiarygodność = źródła i fakty.", "Ukrywanie nie buduje zaufania."],
            why: "Przed publikacją sprawdzamy treść, język i dopasowanie do odbiorców; wiarygodność budują źródła i weryfikacja faktów." },
          { typ: "luka", fab: "{pomocnik} kończy opis procesu.",
            q: "Uzupełnij wnioski.",
            wz: [
              { tx: "Przy publikowaniu w sieci pierwszym krokiem jest ustalenie {0}, a na końcu warto zbierać {1} od odbiorców.", luki: [["odbiorców i celu", "koloru tła", "rozmiaru czcionki"], ["opinie", "hasła", "adresy IP"]], a: [0, 0] }
            ],
            tx: "{0}", luki: [["a"]], a: [0],
            h: ["Zaczynamy od odbiorców.", "Reakcje pozwalają poprawiać treści.", "Opinie."],
            why: "Publikację zaczynamy od odbiorców i celu, a opinie odbiorców pomagają ją ulepszać." },
          { typ: "blad", fab: "{wrog} wprowadza w błąd w notatce o publikacjach.",
            q: "Kliknij zdanie, które jest NIEPRAWDZIWE.", el: ["a", "b"], a: 0,
            wz: [
              { el: ["Clickbait kusi emocjami, ale często nie odpowiada treści.", "Rzetelny autor zawsze ukrywa źródła informacji.", "Lead zachęca do przeczytania tekstu.", "Konspekt pomaga uporządkować treść."], a: 1 },
              { el: ["Treść z SI trzeba sprawdzić.", "Piramida odwrócona stawia ważne informacje na początku.", "Tytuł powinien odpowiadać treści.", "Odbiorcy nigdy nie zwracają uwagi na tytuły."], a: 3 }
            ],
            h: ["Trzy zdania są prawdziwe.", "Źródła zwiększają wiarygodność.", "Tytuł jest wizytówką tekstu."],
            why: "Rzetelni autorzy podają źródła, a tytuł ma ogromne znaczenie dla odbiorców." }
        ]
      },
      zagadka: { typ: "wpisz", fab: "Zagadka dodatkowa: ile pytań obejmuje zasada 5W?",
                 q: "Wpisz liczbę.", ok: ["5", "pięć"], ph: "liczba",
                 h: ["Patrz na nazwę."], why: "Zasada 5W to pięć pytań." }
    },

    {
      id: "m7", typ: "misja", losuj: 6, lekcja: "Publikowanie w sieci (2/3) · grafika i identyfikacja wizualna", tytul: { det: "Podrobione banery" },
      lekcje: [["l14", "3.3 Grafika i identyfikacja wizualna"]],
      wstep: W([
        ["n", "Poprzednio: {wrog} zalał sieć banerami z logo {agencja} – w trochę innych kolorach i z inną czcionką."],
        ["p", "Ludzie nie odróżniają naszych grafik od podróbek. Każdy nasz materiał wygląda trochę inaczej."],
        ["s", "Bo nie mamy spójnej identyfikacji wizualnej. Ustalmy logo, kolory, czcionki i szablon – i trzymajmy się ich."],
        ["s", "Wybierz poziom."]
      ]),
      koniec: W([
        ["p", "Gotowe: jedno logo, dwa kolory, jedna czcionka i szablon w Canva. Każdy nasz materiał wygląda tak samo."],
        ["s", "Teraz podróbki od razu rzucają się w oczy. Ludzie sami je zgłaszają."],
        ["n", "Kilka godzin później w sieci pojawia się podcast „{agencja} – kulisy”. Głos brzmi jak głos szefa."]
      ]),
      zadania: {
        rekrut: [
          { typ: "wiele", fab: "Nasze wideo musi być rozpoznawalne.",
            q: "Zaznacz WSZYSTKIE elementy identyfikacji wizualnej.",
            o: ["Czcionki", "Tła", "Kolorystyka", "Układ treści", "Liczba odwiedzin", "Hasło do konta"], a: [0, 1, 2, 3],
            h: ["Chodzi o stałe elementy wyglądu.", "Statystyki i hasła to nie wygląd.", "Cztery odpowiedzi są poprawne."],
            why: "Identyfikację wizualną tworzą stałe elementy: czcionki, tła, kolorystyka, zdjęcia, układ treści." },
          { typ: "para", fab: "{pomocnik} rozkłada logo na części.",
            q: "Połącz pojęcie z opisem.",
            l: ["Sygnet", "Logotyp"],
            r: ["Symbol graficzny w logo", "Nazwa zapisana w logo"],
            h: ["Logotyp ma w sobie „logo” i „typ” (czcionka).", "Sygnet to znak."],
            why: "Sygnet to symbol, logotyp to nazwa. Logo może mieć jedno lub oba." },
          { typ: "wybor", fab: "Zaproszenie na webinarium zrobimy z szablonu.",
            q: "Jak nazywa się serwis z szablonami, grafikami i narzędziami AI z lekcji 3.3?",
            o: ["Canva", "Audacity", "Mobirise", "Google Trends"], a: 0,
            h: ["Służy do projektów graficznych.", "Działa w przeglądarce.", "Can…"],
            why: "Canva to serwis z szablonami, grafikami, zdjęciami i narzędziami AI." },
          { typ: "wybor", fab: "Na banerze {wrog} jest zbędny napis. Usuwamy go z naszego projektu w Canva.",
            q: "Którym klawiszem usuniesz zaznaczony element w Canva?",
            o: ["Delete", "Tab", "Esc", "F5"], a: 0,
            h: ["Można też kliknąć ikonę kosza.", "Klawisz „usuń”.", "Delete."],
            why: "Zaznaczony element usuwasz klawiszem Delete albo ikoną kosza." },
          { typ: "wybor", fab: "{pomocnik} chce zmienić tekst na zaproszeniu.",
            q: "Jak edytować tekst w projekcie Canva?",
            o: ["Kliknąć go dwukrotnie", "Usunąć cały projekt", "Wcisnąć F12", "Zmienić format pliku"], a: 0,
            h: ["Jedno kliknięcie zaznacza.", "Drugie pozwala pisać.", "Dwuklik."],
            why: "Tekst w Canva edytujesz po dwukrotnym kliknięciu." },
          { typ: "wybor", fab: "Projekt jest gotowy. Trzeba go zapisać na komputerze.",
            q: "Jak pobrać gotowy projekt z Canva?",
            o: ["Udostępnij → Pobierz", "Plik → Drukuj", "Ctrl + D", "Nie da się go pobrać"], a: 0,
            h: ["Przycisk jest w prawym górnym rogu.", "Najpierw „Udostępnij”.", "Potem „Pobierz”."],
            why: "Gotowy projekt pobierasz przyciskiem Udostępnij → Pobierz, wybierając format." },
          { typ: "kat", fab: "{szef} sprawdza, co należy do identyfikacji wizualnej.",
            q: "Czy to element identyfikacji wizualnej?",
            wz: [
              { el: ["Logo", "Hasło dostępu do konta", "Kolorystyka marki", "Rozmiar dysku twardego"], kat: ["Element identyfikacji wizualnej", "Nie jest elementem"], a: [0, 1, 0, 1] },
              { el: ["Krój pisma używany w materiałach", "Numer telefonu pracownika", "Znak graficzny firmy", "Wersja systemu operacyjnego"], kat: ["Element identyfikacji wizualnej", "Nie jest elementem"], a: [0, 1, 0, 1] }
            ],
            el: ["a"], kat: ["a"], a: [0],
            h: ["Identyfikacja wizualna to spójny wygląd marki.", "Logo, kolory i krój pisma tworzą tożsamość.", "Hasła i sprzęt nie są częścią wizerunku."],
            why: "Identyfikację wizualną tworzą m.in. logo, kolorystyka i krój pisma." },
          { typ: "wpisz", ph: "liczba px", q: "x", why: "x", fab: "{pomocnik} liczy wymiary grafiki do publikacji.",
            gen: (r) => { const s = r.int(4, 12) * 160; return { q: `Film ma proporcje 16:9 i szerokość ${s} px. Ile pikseli ma jego wysokość?`, ok: [String(s * 9 / 16)], why: `${s} : 16 × 9 = ${s * 9 / 16} px.` }; },
            h: ["Podziel szerokość przez 16.", "Pomnóż wynik przez 9.", "Wynik to liczba całkowita."] },
          { typ: "wybor", fab: "{pomocnik} sprawdza, jak pracować w narzędziu graficznym.",
            q: "x",
            wz: [
              { q: "Którym klawiszem usuniesz zaznaczony element w programie graficznym online?", o: ["Delete", "Tab", "Caps Lock", "Insert"], a: 0 },
              { q: "Jak edytować tekst w gotowym projekcie graficznym?", o: ["Kliknąć dwukrotnie w tekst i wpisać zmiany", "Wydrukować projekt", "Zmienić rozszerzenie pliku", "Zrestartować komputer"], a: 0 },
              { q: "Jak zapisać gotowy projekt jako plik na komputerze?", o: ["Skorzystać z opcji pobierania lub eksportu", "Zrobić zdjęcie ekranu telefonem", "Wysłać plik do kosza", "Skopiować nazwę projektu"], a: 0 }
            ],
            o: ["a", "b"], a: 0,
            h: ["Delete usuwa zaznaczenie.", "Tekst edytuje się dwoma kliknięciami.", "Pobieranie = eksport pliku."],
            why: "Zaznaczony element usuwamy klawiszem Delete, tekst edytujemy dwuklikiem, a projekt pobieramy lub eksportujemy." },
          { typ: "luka", fab: "{szef} dyktuje opis logo.",
            q: "Uzupełnij zdanie.",
            wz: [
              { tx: "Logo składa się zwykle ze znaku graficznego (symbolu) i {0}. Powinno być {1}, żeby było czytelne w różnych rozmiarach.", luki: [["napisu (logotypu)", "zdjęcia krajobrazu", "melodii"], ["proste", "bardzo skomplikowane", "jak największe"]], a: [0, 0] }
            ],
            tx: "{0}", luki: [["a"]], a: [0],
            h: ["Logo często ma symbol i napis.", "Prosty znak łatwo zapamiętać.", "Musi być czytelne po zmniejszeniu."],
            why: "Logo składa się ze znaku i napisu, a prostota ułatwia zapamiętanie i czytelność." }
        ],
        agent: [
          { typ: "wiele", fab: "{szef} chce listę grafik, których potrzebuje nasza kampania.",
            q: "Zaznacz WSZYSTKIE elementy graficzne publikacji wymienione w podręczniku.",
            o: ["Ilustracje w tekście (zdjęcia, infografiki, wykresy)", "Plansze tytułowe i końcowe w filmach", "Podpisy osób", "Logotypy, plakaty i banery", "Hasło do sieci Wi-Fi", "Liczba komentarzy"], a: [0, 1, 2, 3],
            h: ["Hasło i liczba komentarzy to nie grafika.", "Plansze i podpisy pojawiają się w filmach.", "Cztery odpowiedzi są poprawne."],
            why: "Elementy graficzne to ilustracje, plansze, podpisy osób, plakaty, banery, logotypy i animacje." },
          { typ: "para", fab: "Projektujemy nowe logo {agencja}. Jakie są warianty?",
            q: "Połącz opis z nazwą części logo.",
            l: ["Sam symbol graficzny", "Sama nazwa zapisana czcionką", "Krótkie hasło przy logo"],
            r: ["Sygnet", "Logotyp", "Slogan"],
            h: ["Logotyp ma w nazwie „typ” – czcionkę.", "Sygnet to znak.", "Slogan to hasło."],
            why: "Sygnet – symbol, logotyp – nazwa, slogan – hasło towarzyszące logo." },
          { typ: "wybor", fab: "{pomocnik} chce usunąć z szablonu trzy zbędne zdjęcia naraz.",
            q: "Jak zaznaczyć kilka elementów jednocześnie w Canva?",
            o: ["Klikać je, trzymając klawisz Shift", "Klikać je, trzymając Alt + F4", "Kliknąć tło dwa razy", "Nie da się"], a: 0,
            h: ["Ten sam klawisz co przy zaznaczaniu wielu plików.", "Klawisz ze strzałką do góry.", "Shift."],
            why: "Z wciśniętym klawiszem Shift zaznaczysz kilka elementów i usuniesz je naraz." },
          { typ: "wybor", fab: "W szablonie jest obce zdjęcie. Wstawiamy nasze.",
            q: "Jak w Canva wymienić zdjęcie na własne?",
            o: ["Przez Przesyłanie → Prześlij pliki", "Przez Plik → Zamknij", "Wpisując adres w pole tekstu", "Nie da się"], a: 0,
            h: ["Zdjęcie musi trafić do Canva z komputera.", "Szukaj na pasku bocznym.", "Przesyłanie."],
            why: "Własne zdjęcie dodajesz przez Przesyłanie → Prześlij pliki." },
          { typ: "wybor", fab: "Do filmu potrzebujemy muzyki, do której mamy prawa.",
            q: "Który serwis z lekcji generuje własną muzykę z użyciem SI?",
            o: ["Udio", "Free Music Archive", "Bensound", "Canva"], a: 0,
            h: ["Free Music Archive i Bensound to gotowe zasoby.", "Chodzi o generator SI.", "U…"],
            why: "Udio generuje muzykę z użyciem SI, a Free Music Archive i Bensound udostępniają gotowe utwory." },
          { typ: "blad", fab: "{wrog} rozsyła „porady dla grafików”.",
            q: "Kliknij zdanie, które jest NIEPRAWDZIWE.",
            el: ["Język wizualny przyciąga uwagę odbiorców.", "Elementy identyfikacji warto zmieniać w każdej publikacji, żeby było ciekawiej.", "Logo może składać się z sygnetu i logotypu.", "Canva oferuje narzędzia do generowania grafik z SI."], a: 1,
            h: ["Identyfikacja ma zapewnić rozpoznawalność.", "Elementy mają być stałe i powtarzalne.", "Fałszywe jest zdanie o zmienianiu."],
            why: "Identyfikację wizualną tworzą stałe, powtarzane elementy – dzięki nim materiały są rozpoznawalne." },
          { typ: "wpisz", ph: "liczba px", q: "x", why: "x", fab: "{szef} przelicza rozmiary grafik.",
            gen: (r) => { const a = r.int(4, 10) * 160, p = [16, 25][r.int(0, 1)]; const w = a, h = p === 16 ? a * 9 / 16 : a * 4 / 5; return { q: `Grafika ma szerokość ${w} px i proporcje ${p === 16 ? '16:9' : '5:4'} (szerokość : wysokość). Jaka jest jej wysokość w pikselach?`, ok: [String(h)], why: `Wysokość = ${w} × ${p === 16 ? '9 : 16' : '4 : 5'} = ${h} px.` }; },
            h: ["Zapisz proporcję jako ułamek.", "Pomnóż szerokość przez drugą liczbę i podziel przez pierwszą.", "Wynik jest liczbą całkowitą."] },
          { typ: "kat", fab: "{pomocnik} porządkuje części logo.",
            q: "Jak nazywa się ta część logo?",
            wz: [
              { el: ["Lupa w logo wyszukiwarki", "Nazwa firmy zapisana charakterystycznym pismem", "Kółko z gwiazdką", "Napis „AGENCJA”"], kat: ["Znak graficzny (symbol)", "Logotyp (napis)"], a: [0, 1, 0, 1] },
              { el: ["Rysunek ołówka", "Nazwa marki w stylizowanej czcionce", "Tarcza z piorunem", "Skrót nazwy w logo"], kat: ["Znak graficzny (symbol)", "Logotyp (napis)"], a: [0, 1, 0, 1] }
            ],
            el: ["a"], kat: ["a"], a: [0],
            h: ["Symbol to obraz.", "Logotyp to napis.", "Logo często ma oba elementy."],
            why: "Znak graficzny to symbol (obraz), a logotyp – nazwa zapisana charakterystyczną czcionką." },
          { typ: "wiele", fab: "{szef} zbiera cechy dobrego logo i spójnej publikacji.",
            q: "x",
            wz: [
              { q: "Zaznacz WSZYSTKIE cechy dobrego logo.", o: ["Prostota", "Czytelność po zmniejszeniu", "Oryginalność", "Bardzo wiele szczegółów", "Zależność od jednego koloru tła"], a: [0, 1, 2] },
              { q: "Zaznacz WSZYSTKIE elementy, które mogą tworzyć spójną identyfikację wizualną.", o: ["Stałe kolory", "Stały krój pisma", "Logo w tych samych proporcjach", "Każda publikacja w innym stylu", "Losowo dobierane czcionki"], a: [0, 1, 2] }
            ],
            o: ["a", "b"], a: [0],
            h: ["Dobre logo jest proste.", "Identyfikacja to spójność.", "Nie zmieniaj stylu bez powodu."],
            why: "Dobre logo jest proste i oryginalne, a spójna identyfikacja ma stałe kolory, kroje pisma i logo." },
          { typ: "kolej", fab: "{pomocnik} układa procedurę tworzenia materiału graficznego.",
            q: "Ułóż kroki w prawidłowej kolejności.",
            wz: [
              { el: ["Wybierz szablon lub rozmiar projektu", "Dodaj teksty i grafiki", "Dopasuj kolory i czcionki do identyfikacji", "Pobierz gotowy projekt"] },
              { el: ["Ustal cel i odbiorców", "Wybierz szablon", "Uzupełnij treść i zdjęcia", "Sprawdź i zapisz plik"] }
            ],
            el: ["a", "b"],
            h: ["Najpierw format i cel.", "Treść przed szlifowaniem.", "Pobranie na końcu."],
            why: "Tworzymy: format lub cel, treść, dopasowanie wyglądu i na końcu zapis pliku." }
        ],
        elita: [
          { typ: "kolej", fab: "Zrób zaproszenie na webinarium w Canva.",
            q: "Ułóż kroki tworzenia zaproszenia w Canva.",
            el: ["Zaloguj się do Canva", "Wyszukaj i wybierz szablon", "Wymień zdjęcia i teksty na własne", "Usuń zbędne elementy, dodaj potrzebne", "Pobierz projekt (Udostępnij → Pobierz)"],
            h: ["Logowanie pierwsze.", "Szablon przed edycją.", "Pobieranie na końcu."],
            why: "Logowanie → szablon → własne treści → porządki → pobranie." },
          { typ: "wiele", fab: "Nasze wideo ma krótkie elementy rozpoznawcze.",
            q: "Zaznacz WSZYSTKIE stałe elementy publikacji multimedialnych.",
            o: ["Intro", "Dżingiel", "Logo", "Kolorystyka", "Losowa muzyka w każdym odcinku"], a: [0, 1, 2, 3],
            h: ["Elementy stałe się powtarzają.", "Losowa muzyka nie jest stała.", "Cztery odpowiedzi są poprawne."],
            why: "W multimediach stałe są m.in. intro, dżingle, logo i kolorystyka." },
          { typ: "wybor", fab: "Firma zmieniła logo na zbyt oryginalne.",
            q: "Czego uczy przykład firmy, której odbiorcy nie potrafili korzystać z nowego logo?",
            o: ["Że oryginalności nie można przesadzić – logo ma być proste", "Że logo jest zbędne", "Że logo musi być kolorowe", "Że trzeba je zmieniać co miesiąc"], a: 0,
            h: ["Logo ma być oryginalne, ale proste.", "Łatwe w użyciu.", "Bez przesady."],
            why: "Logo powinno być oryginalne, a zarazem proste i łatwe w użyciu." },
          { typ: "wpisz", fab: "W logo {agencja} jest lupa, a obok nazwa.",
            q: "Jak nazywa się symbol graficzny w logo (tu: lupa)?",
            ok: ["sygnet"], ph: "jedno słowo",
            h: ["Nazwa to logotyp.", "Symbol ma inną nazwę.", "syg…"],
            why: "Symbol graficzny w logo to sygnet, a nazwa – logotyp." },
          { typ: "wybor", fab: "Banery {wrog} różnią się od naszych tylko odcieniem i czcionką.",
            q: "Co najlepiej pomoże odbiorcom odróżnić prawdziwe materiały od podróbek?",
            o: ["Stała, powtarzalna identyfikacja wizualna (szablon, kolory, czcionki)", "Co tydzień nowe logo", "Losowe kolory w każdej grafice", "Brak logo"], a: 0,
            h: ["Rozpoznawalność wymaga powtarzalności.", "Odbiorca uczy się wyglądu.", "Stały szablon."],
            why: "Stałe elementy – czcionki, tła, kolorystyka, układ – sprawiają, że materiały są rozpoznawalne." },
          { typ: "wiele", fab: "{szef} ocenia projekty logo.",
            q: "Zaznacz WSZYSTKIE cechy dobrego logo.",
            o: ["Oryginalne", "Proste", "Łatwe do użycia w różnych miejscach", "Przeładowane drobnymi szczegółami", "Zmieniane co tydzień"], a: [0, 1, 2],
            h: ["Logo trafia na baner, gadżet i ikonę.", "Szczegóły znikają w małym rozmiarze.", "Trzy odpowiedzi są poprawne."],
            why: "Dobre logo jest oryginalne, a zarazem proste i łatwe do użycia." },
          { typ: "wpisz", ph: "liczba px", q: "x", why: "x", fab: "{szef} przygotowuje grafiki do wydruku i do sieci.",
            gen: (r) => { const cal = [4, 5, 6, 8][r.int(0, 3)], dpi = [150, 300][r.int(0, 1)]; return { q: `Plakat ma szerokość ${cal} cali i będzie drukowany w ${dpi} dpi. Ile pikseli szerokości powinna mieć grafika?`, ok: [String(cal * dpi)], why: `${cal} × ${dpi} = ${cal * dpi} px.` }; },
            h: ["Pomnóż cale przez dpi.", "dpi = punkty na cal.", "Wynik to liczba pikseli."] },
          { typ: "wybor", fab: "{pomocnik} ocenia publikacje.",
            q: "x",
            wz: [
              { q: "Firma zmieniła logo, ale klienci nie rozpoznają jej materiałów. Czego to uczy?", o: ["Spójna identyfikacja wizualna pomaga rozpoznawać markę", "Logo nie ma znaczenia", "Kolory można zmieniać codziennie", "Klienci nie zwracają uwagi na grafikę"], a: 0 },
              { q: "Co najlepiej pomoże odbiorcom odróżnić prawdziwe materiały firmy od podróbek?", o: ["Spójny, rozpoznawalny styl i oficjalne źródło publikacji", "Jak najbardziej jaskrawe kolory", "Brak logo", "Zmiana czcionki w każdej publikacji"], a: 0 },
              { q: "Grafika do internetu ma tylko 72 ppi, a chcesz ją wydrukować. Co się stanie?", o: ["Wydruk może być rozmazany lub pikselowy", "Wydruk będzie idealny", "Plik automatycznie zwiększy rozdzielczość", "Nic się nie zmieni"], a: 0 }
            ],
            o: ["a", "b"], a: 0,
            h: ["Spójność buduje rozpoznawalność.", "Oficjalne źródła chronią przed podróbkami.", "Do druku potrzeba większej rozdzielczości."],
            why: "Spójny styl pomaga rozpoznać markę i chroni przed podróbkami, a grafiki do druku potrzebują większej rozdzielczości." },
          { typ: "wiele", fab: "{szef} układa zasady tworzenia publikacji graficznych.",
            q: "x",
            wz: [
              { q: "Zaznacz WSZYSTKIE stałe elementy publikacji multimedialnych.", o: ["Tytuł", "Autor lub marka", "Data publikacji", "Przypadkowy kolor tła w każdej wersji", "Zmienne logo w każdej publikacji"], a: [0, 1, 2] },
              { q: "Zaznacz WSZYSTKIE korzyści ze stosowania szablonów.", o: ["Oszczędność czasu", "Spójny wygląd", "Łatwiejsze dopasowanie rozmiaru", "Brak możliwości zmiany tekstu", "Zawsze niższa jakość grafiki"], a: [0, 1, 2] }
            ],
            o: ["a", "b"], a: [0],
            h: ["Publikacje mają stałe elementy.", "Szablon przyspiesza pracę.", "Szablony można dostosować."],
            why: "Stałe elementy publikacji to tytuł, autor i data; szablony oszczędzają czas i dają spójny wygląd." },
          { typ: "luka", fab: "{pomocnik} kończy podsumowanie.",
            q: "Uzupełnij wnioski.",
            wz: [
              { tx: "Rozpoznawalną markę tworzy {0} identyfikacja wizualna. Zmiana logo w każdej publikacji jej {1}.", luki: [["spójna", "przypadkowa", "ukryta"], ["szkodzi", "pomaga", "nie dotyczy"]], a: [0, 0] }
            ],
            tx: "{0}", luki: [["a"]], a: [0],
            h: ["Spójność buduje markę.", "Zmienne logo dezorientuje.", "Konsekwencja się opłaca."],
            why: "Spójna identyfikacja wizualna buduje markę, a ciągłe zmiany logo szkodzą rozpoznawalności." },
          { typ: "blad", fab: "{wrog} wprowadza w błąd w notatce o logo.",
            q: "Kliknij zdanie, które jest NIEPRAWDZIWE.", el: ["a", "b"], a: 0,
            wz: [
              { el: ["Logo powinno być czytelne po zmniejszeniu.", "Im więcej szczegółów w logo, tym łatwiej je zapamiętać.", "Znak graficzny i logotyp mogą tworzyć logo razem.", "Identyfikacja wizualna obejmuje m.in. kolory i krój pisma."], a: 1 },
              { el: ["Szablony przyspieszają przygotowanie grafik.", "Spójny styl pomaga odróżnić oryginały od podróbek.", "Pobierane projekty można zapisać jako pliki.", "Logo nie powinno być prostym znakiem – skomplikowane są najlepsze."], a: 3 }
            ],
            h: ["Trzy zdania są prawdziwe.", "Prostota ułatwia zapamiętanie.", "Szczegóły giną po zmniejszeniu."],
            why: "Dobre logo jest proste – zbyt wiele szczegółów utrudnia zapamiętanie." }
        ]
      },
      zagadka: { typ: "wpisz", fab: "Zagadka dodatkowa: identyfikacja {agencja} używa 2 kolorów i 1 czcionki w 3 grubościach.",
                 q: "Ile różnych zestawień „kolor + grubość czcionki” można z tego zrobić?", ok: ["6"], ph: "liczba",
                 h: ["Pomnóż liczbę kolorów przez liczbę grubości."], why: "2 × 3 = 6 zestawień." }
    },

    {
      id: "m8", typ: "misja", losuj: 6, lekcja: "Publikowanie w sieci (3/3) · nagrania audio i wideo, analityka", tytul: { det: "Fałszywy podcast" },
      lekcje: [["l15", "3.4 Nagrania audio i wideo"], ["l16", "3.5 Odbiorca i zadania z rozdziału 3"]],
      karta: "c5",
      wstep: W([
        ["n", "Poprzednio: ludzie nauczyli się rozpoznawać nasze materiały. Wtedy w sieci pojawił się podcast „{agencja} – kulisy”, rzekomo z udziałem szefa."],
        ["s", "To nie ja. Nagramy prawdziwe wyjaśnienie, z naszym logo i w naszych kolorach, żeby nikt nie miał wątpliwości."],
        ["p", "Potrzebne jest dobre nagranie i narzędzia, które pokażą, kto nas ogląda."],
        ["s", "Wybierz poziom."]
      ]),
      koniec: W([
        ["p", "Nasze wideo ma spójne logo, czysty dźwięk i dociera do właściwych odbiorców – widać to w statystykach!"],
        ["s", "Podcast {wrog} miał szum tła i echo. Porównanie obu nagrań wystarczyło, żeby ludzie zrozumieli."],
        ["n", "W kodzie ostatniej podróbki zostaje jeszcze jeden ślad – komentarz, którego nie widać na stronie."],
        ["s", "Czas przesłuchać świadków i zakończyć tę sprawę."]
      ]),
      zadania: {
        rekrut: [
          { typ: "para", fab: "{wrog} nazywa swoje nagranie „podcastem”. Rozróżnij formy.",
            q: "Połącz rodzaj publikacji z opisem.",
            l: ["Podcast", "Webinarium", "Screencast", "Webcast"],
            r: ["Audycja w regularnych odcinkach", "Seminarium na żywo z interakcją", "Film z zapisem ekranu i komentarzem", "Audycja wideo transmitowana na żywo"],
            h: ["Screencast = ekran.", "Webinarium = seminarium.", "Podcast = seria odcinków."],
            why: "Podcast – seria audycji; webinarium – seminarium online; screencast – nagranie ekranu; webcast – transmisja wideo." },
          { typ: "wybor", fab: "W podcaście {wrog} słychać szum.",
            q: "Co to jest szum tła?",
            o: ["Dźwięki z otoczenia rejestrowane przez mikrofon", "Kolor tła filmu", "Rodzaj muzyki", "Ustawienie kamery"], a: 0,
            h: ["Ang. background noise.", "Słychać go, gdy okno jest otwarte.", "Dźwięki otoczenia."],
            why: "Szum tła to dźwięki z otoczenia – ograniczamy go, wyciszając pomieszczenie." },
          { typ: "wybor", fab: "{szef} nagrywa wyjaśnienie.",
            q: "Na jakiej wysokości ustawiasz kamerę przy ujęciach z bliska?",
            o: ["Na wysokości oczu", "Nad głową", "Przy podłodze", "Dowolnie"], a: 0,
            h: ["Patrzymy rozmówcy w oczy.", "Kamera jak twarz widza.", "Oczy."],
            why: "Kamerę ustawiamy na wysokości oczu." },
          { typ: "wybor", fab: "Nagrywamy, jak rozpoznać podróbkę, krok po kroku na ekranie.",
            q: "Jak inaczej nazywa się screencast pokazujący, jak coś zrobić?",
            o: ["Tutorial", "Webcast", "Dżingiel", "Lid"], a: 0,
            h: ["To samouczek.", "Po angielsku tutorial.", "Tut…"],
            why: "Screencast z instrukcją krok po kroku nazywamy tutorialem (samouczkiem)." },
          { typ: "wybor", fab: "{szef} nagrywa wyjaśnienie w biurze.",
            q: "Jakie światło jest najlepsze do nagrań?",
            o: ["Naturalne (rano lub późnym popołudniem) albo rozproszone", "Ostre światło lampy prosto w twarz", "Całkowita ciemność", "Migające światło"], a: 0,
            h: ["Ostre światło daje cienie.", "Najlepsze jest miękkie.", "Naturalne lub rozproszone."],
            why: "Najlepsze jest światło naturalne rano lub późnym popołudniem albo rozproszone sztuczne." },
          { typ: "wybor", fab: "{pomocnik} ustawia mikrofon.",
            q: "W jakiej odległości od ust trzymamy mikrofon?",
            o: ["Kilka centymetrów", "Metr", "Dotykając ust", "Dowolnie"], a: 0,
            h: ["Za daleko – cicho i z echem.", "Za blisko – trzaski.", "Kilka cm."],
            why: "Mikrofon trzymamy kilka centymetrów od ust." },
          { typ: "wpisz", ph: "liczba KB", q: "x", why: "x", fab: "{szef} liczy rozmiar nagrania dźwiękowego.",
            gen: (r) => { const t = r.int(2, 10) * 10; return { q: `Nagranie audio ma strumień 128 kb/s (kilobitów na sekundę) i trwa ${t} s. Ile to kilobajtów? (1 bajt = 8 bitów)`, ok: [String(128 * t / 8)], why: `128 × ${t} = ${128 * t} kilobitów, a po podzieleniu przez 8: ${128 * t / 8} KB.` }; },
            h: ["Pomnóż strumień przez czas.", "Wynik jest w kilobitach.", "Podziel przez 8, aby uzyskać kilobajty."] },
          { typ: "wybor", fab: "{pomocnik} sprawdza zasady nagrywania.",
            q: "x",
            wz: [
              { q: "Co to jest szum tła?", o: ["Niepożądane dźwięki w tle nagrania", "Głośny muzyczny efekt", "Dźwięk z mikrofonu", "Ciche mówienie"], a: 0 },
              { q: "Jakie światło jest najlepsze do nagrań wideo?", o: ["Równomierne światło padające na twarz z przodu", "Jedna lampa za plecami", "Całkowita ciemność", "Światło z dołu"], a: 0 },
              { q: "W jakiej odległości od ust trzymamy mikrofon?", o: ["Kilka–kilkanaście centymetrów", "Dwa metry", "W kieszeni", "Nie ma znaczenia"], a: 0 }
            ],
            o: ["a", "b"], a: 0,
            h: ["Dobry dźwięk to czysty dźwięk.", "Twarz ma być dobrze oświetlona.", "Mikrofon blisko, ale nie dotyka ust."],
            why: "Szum tła to niepożądane dźwięki, światło ma oświetlać twarz od przodu, a mikrofon trzymamy blisko ust." },
          { typ: "kat", fab: "{szef} sprawdza rodzaje publikacji.",
            q: "Jakiego rodzaju to publikacja?",
            wz: [
              { el: ["Podcast", "Vlog", "Instruktaż z nagraniem ekranu komputera", "Audycja radiowa"], kat: ["Audio", "Wideo", "Screencast"], a: [0, 1, 2, 0] },
              { el: ["Wywiad nagrany tylko głosowo", "Film na kanale wideo", "Nagranie ekranu z komentarzem lektora", "Czytany audiobook"], kat: ["Audio", "Wideo", "Screencast"], a: [0, 1, 2, 0] }
            ],
            el: ["a"], kat: ["a"], a: [0],
            h: ["Audio – sam dźwięk.", "Wideo – obraz i dźwięk.", "Screencast – nagranie ekranu."],
            why: "Audio to sam dźwięk, wideo – obraz z dźwiękiem, a screencast – nagranie ekranu komputera." },
          { typ: "luka", fab: "{pomocnik} dyktuje zasady nagrywania.",
            q: "Uzupełnij zdanie.",
            wz: [
              { tx: "Przed nagraniem warto przygotować {0} i sprawdzić {1}.", luki: [["scenariusz", "kolor ściany", "hasło do Wi-Fi"], ["dźwięk i obraz", "kolor kabla", "temperaturę"]], a: [0, 0] }
            ],
            tx: "{0}", luki: [["a"]], a: [0],
            h: ["Dobre przygotowanie to połowa sukcesu.", "Scenariusz pomaga mówić płynnie.", "Dźwięk i obraz sprawdzamy testowym nagraniem."],
            why: "Nagranie przygotowujemy, pisząc scenariusz i sprawdzając dźwięk oraz obraz." }
        ],
        agent: [
          { typ: "wiele", fab: "Przygotuj szefa do nagrania.",
            q: "Zaznacz WSZYSTKIE dobre rady dla osoby występującej przed kamerą.",
            o: ["Utrzymuj kontakt wzrokowy z kamerą", "Gestykuluj z umiarem", "Unikaj ubrań w drobne wzory i paski", "Przekazuj pozytywne emocje", "Załóż błyszczącą biżuterię", "Czytaj tekst słowo w słowo z kartki"], a: [0, 1, 2, 3],
            h: ["Biżuteria daje refleksy.", "Czytanie z kartki brzmi sztucznie.", "Cztery odpowiedzi są poprawne."],
            why: "Kontakt wzrokowy, umiarkowane gesty, odpowiedni strój i pozytywne emocje; bez błyszczącej biżuterii i czytania z kartki." },
          { typ: "wybor", fab: "Lektor pomylił się w połowie zdania.",
            q: "Jak reagujemy na pomyłkę podczas nagrania?",
            o: ["Robimy chwilę przerwy i wznawiamy nagranie", "Przerywamy i kasujemy całość", "Mówimy szybciej", "Udajemy, że nic się nie stało, bez pauzy"], a: 0,
            h: ["Pauza ułatwia montaż.", "Potem wycinamy błąd.", "Przerwa."],
            why: "Po pomyłce robimy przerwę i dopiero wtedy wznawiamy – łatwo to potem wyciąć." },
          { typ: "para", fab: "Dobierz narzędzie do zadania przy nagraniu.",
            q: "Połącz program z zastosowaniem.",
            l: ["Audacity", "Clipchamp", "DaVinci Resolve", "Windows + G"],
            r: ["Praca nad dźwiękiem", "Prosty montaż wideo w Windows", "Zaawansowany montaż", "Nagrywanie ekranu"],
            h: ["Audacity to dźwięk.", "Windows + G to skrót systemowy.", "DaVinci do trudniejszych projektów."],
            why: "Audacity – dźwięk; Clipchamp – prosty montaż; DaVinci Resolve – zaawansowany; Windows + G – nagrywanie ekranu." },
          { typ: "wybor", fab: "Chcemy wiedzieć, kto ogląda naszą stronę.",
            q: "Do czego służą serwisy analityczne, np. Google Analytics?",
            o: ["Do zbierania informacji o osobach odwiedzających stronę", "Do montażu", "Do tworzenia logo", "Do nagrywania ekranu"], a: 0,
            h: ["Pokazują wiek i miejsce odwiedzających.", "I skąd przyszli.", "Statystyki."],
            why: "Serwisy analityczne pokazują m.in. wiek, narodowość, miejsce i sposób dotarcia na stronę." },
          { typ: "wybor", fab: "Jakie słowa wpisują ludzie, szukając informacji o podróbce?",
            q: "Które narzędzie pokazuje popularność wyszukiwanych haseł?",
            o: ["Google Trends", "Canva", "Audacity", "Clipchamp"], a: 0,
            h: ["Trendy wyszukiwania.", "Narzędzie Google.", "Trends."],
            why: "Google Trends pokazuje, które hasła są wyszukiwane i jak zmienia się ich popularność." },
          { typ: "blad", fab: "{wrog} radzi „jak nagrywać”.",
            q: "Kliknij zdanie, które jest NIEPRAWDZIWE.",
            el: ["Mikrofon trzymaj kilka centymetrów od ust.", "Do nagrań warto używać zoomu cyfrowego.", "Stabilizuj kamerę statywem lub gimbalem.", "Najlepsze jest światło naturalne lub rozproszone."], a: 1,
            h: ["Zoom cyfrowy psuje jakość.", "Lepiej podejść bliżej.", "Fałszywe jest zdanie o zoomie."],
            why: "Należy unikać zoomu cyfrowego – obniża jakość obrazu." },
          { typ: "wpisz", ph: "liczba klatek", q: "x", why: "x", fab: "{szef} liczy klatki nagrania wideo.",
            gen: (r) => { const f = [24, 25, 30][r.int(0, 2)], s = r.int(2, 10) * 10; return { q: `Film nagrano z prędkością ${f} klatek na sekundę. Ile klatek zawiera fragment trwający ${s} sekund?`, ok: [String(f * s)], why: `${f} × ${s} = ${f * s} klatek.` }; },
            h: ["Pomnóż klatki na sekundę przez czas.", "Czas podaj w sekundach.", "Wynik to liczba klatek."] },
          { typ: "wpisz", ph: "liczba %", q: "x", why: "x", fab: "{pomocnik} analizuje skuteczność materiału.",
            gen: (r) => { const w = [200, 400, 500, 1000][r.int(0, 3)], p = [2, 5, 10, 20][r.int(0, 3)]; return { q: `Materiał wyświetlono ${w} razy, a kliknięto go ${w * p / 100} razy. Jaki to współczynnik klikalności CTR w procentach? (wpisz samą liczbę)`, ok: [String(p), p + '%'], why: `CTR = kliknięcia : wyświetlenia × 100% = ${w * p / 100} : ${w} × 100% = ${p}%.` }; },
            h: ["CTR – kliknięcia do wyświetleń.", "Podziel kliknięcia przez wyświetlenia.", "Pomnóż przez 100%."] },
          { typ: "wiele", fab: "{szef} zbiera dobre rady dla osoby występującej przed kamerą.",
            q: "x",
            wz: [
              { q: "Zaznacz WSZYSTKIE dobre rady dla osoby występującej przed kamerą.", o: ["Mów wyraźnie i spokojnie", "Patrz w obiektyw", "Przygotuj plan wypowiedzi", "Mów jak najszybciej", "Ciągle patrz na swoje dłonie"], a: [0, 1, 2] },
              { q: "Zaznacz WSZYSTKIE działania, które poprawią dźwięk nagrania.", o: ["Nagrywanie w cichym pomieszczeniu", "Użycie mikrofonu blisko ust", "Sprawdzenie nagrania testowego", "Nagrywanie obok głośnej ulicy", "Mówienie z daleka od mikrofonu"], a: [0, 1, 2] }
            ],
            o: ["a", "b"], a: [0],
            h: ["Wyraźna mowa i kontakt z kamerą.", "Cisza i mikrofon blisko.", "Test przed nagraniem."],
            why: "Dobre nagranie wymaga wyraźnej mowy, ciszy w tle i mikrofonu blisko ust." },
          { typ: "kat", fab: "{pomocnik} dobiera narzędzia analityczne.",
            q: "Do czego służy narzędzie?",
            wz: [
              { el: ["Google Analytics", "Google Trends", "Statystyki odwiedzin witryny", "Porównanie zainteresowania hasłami w czasie"], kat: ["Pokazuje liczbę odwiedzin strony", "Pokazuje popularność wyszukiwanych haseł"], a: [0, 1, 0, 1] },
              { el: ["Raport o liczbie użytkowników witryny", "Wykres popularności frazy w wyszukiwarce", "Dane o źródłach ruchu na stronie", "Porównanie dwóch haseł w Google Trends"], kat: ["Pokazuje liczbę odwiedzin strony", "Pokazuje popularność wyszukiwanych haseł"], a: [0, 1, 0, 1] }
            ],
            el: ["a"], kat: ["a"], a: [0],
            h: ["Analytics – o stronie.", "Trends – o popularności haseł.", "Jedno bada ruch na stronie, drugie – zainteresowanie tematem."],
            why: "Google Analytics analizuje ruch na stronie, a Google Trends – popularność wyszukiwanych haseł." }
        ],
        elita: [
          { typ: "kolej", fab: "Nagraj screencast „Jak rozpoznać podróbkę”.",
            q: "Ułóż etapy przygotowania nagrania ekranu.",
            el: ["Przygotuj ekran: usuń zbędne ikony i okna", "Zablokuj powiadomienia", "Nagraj materiał w krótszych fragmentach", "Wykonaj montaż: dźwięk, plansze, napisy", "Opublikuj"],
            h: ["Porządek na ekranie przed nagraniem.", "Montaż po nagraniu.", "Publikacja na końcu."],
            why: "Przygotowanie ekranu → wyłączenie powiadomień → nagranie fragmentami → montaż → publikacja." },
          { typ: "wybor", fab: "Prowadzący wiadomości mówi „z pamięci”.",
            q: "Jak nazywa się urządzenie wyświetlające tekst przed kamerą?",
            o: ["Teleprompter", "Gimbal", "Statyw", "Dżingiel"], a: 0,
            h: ["Tele… jak telewizja.", "Prompt – podpowiedź.", "Teleprompter."],
            why: "Teleprompter wyświetla tekst przed kamerą, więc widz ma wrażenie, że prowadzący mówi z pamięci." },
          { typ: "wybor", fab: "Front-end developer z „Z informatyką w przyszłość”.",
            q: "Co jest pierwszym krokiem na drodze do zawodu front-end developera według podręcznika?",
            o: ["Znajomość HTML, CSS i systemów CMS", "Znajomość montażu wideo", "Kupno kamery", "Założenie kanału"], a: 0,
            h: ["Front-end to wygląd i treść stron.", "Tematy 1 i 2 tego rozdziału.", "HTML, CSS, CMS."],
            why: "Znajomość HTML, CSS i systemów CMS to pierwszy krok front-end developera." },
          { typ: "wiele", fab: "Nasze nagranie ma być czystsze niż podcast {wrog}.",
            q: "Zaznacz WSZYSTKIE działania, które poprawią dźwięk nagrania.",
            o: ["Zamknąć okna i drzwi", "Unikać echa w pomieszczeniu", "Trzymać mikrofon kilka centymetrów od ust", "Mówić naturalnie i wyraźnie", "Nagrywać przy włączonym wentylatorze", "Krzyczeć do mikrofonu"], a: [0, 1, 2, 3],
            h: ["Wentylator to szum tła.", "Krzyk przesteruje dźwięk.", "Cztery odpowiedzi są poprawne."],
            why: "Czysty dźwięk: wyciszone pomieszczenie bez echa, mikrofon blisko, naturalna i wyraźna mowa." },
          { typ: "para", fab: "{szef} chce poznać odbiorców naszego wyjaśnienia.",
            q: "Połącz narzędzie z tym, co pokazuje.",
            l: ["Google Trends", "Google Analytics", "Mediapanel"],
            r: ["Popularność wyszukiwanych haseł", "Kto odwiedza naszą stronę i skąd przyszedł", "Raporty o trendach i przepływach odbiorców dla reklamodawców"],
            h: ["Trends – trendy wyszukiwania.", "Analytics – nasza strona.", "Mediapanel – badania całego Internetu."],
            why: "Google Trends – hasła; Google Analytics – odwiedzający naszą stronę; Mediapanel – raporty o całym rynku." },
          { typ: "wybor", fab: "Wyjaśnienie nadajemy na żywo.",
            q: "Co według podręcznika daje często lepszy obraz przy transmisji na żywo?",
            o: ["Smartfon (tylną kamerą) zamiast kamery w laptopie", "Kamera w laptopie z zoomem cyfrowym", "Przednia kamera z filtrem", "Zrzut ekranu"], a: 0,
            h: ["Telefon może być kamerą USB.", "Tylna kamera jest lepsza od przedniej.", "Smartfon."],
            why: "Smartfon, najlepiej tylną kamerą, daje zwykle lepszy obraz niż kamera laptopa." },
          { typ: "wpisz", ph: "liczba MB", q: "x", why: "x", fab: "{szef} planuje pamięć na nagrania.",
            gen: (r) => { const m = r.int(2, 8), br = [8, 16, 20][r.int(0, 2)]; return { q: `Film trwa ${m} minut, a jego strumień danych to ${br} megabitów na sekundę. Ile megabajtów zajmie plik? (1 bajt = 8 bitów)`, ok: [String(br * m * 60 / 8)], why: `${br} Mb/s × ${m * 60} s = ${br * m * 60} megabitów, a po podzieleniu przez 8: ${br * m * 60 / 8} MB.` }; },
            h: ["Przelicz minuty na sekundy.", "Pomnóż strumień przez czas.", "Podziel przez 8."] },
          { typ: "wybor", fab: "{pomocnik} podpowiada, jak poprawić nagranie.",
            q: "x",
            wz: [
              { q: "Jak nazywa się urządzenie wyświetlające tekst przed kamerą, z którego czyta prowadzący?", o: ["Teleprompter", "Skaner", "Projektor", "Drukarka"], a: 0 },
              { q: "Co zrobisz, gdy podczas nagrania popełnisz pomyłkę?", o: ["Zrobisz krótką przerwę i powtórzysz fragment, a błąd usuniesz w montażu", "Przerwiesz całą publikację", "Zmienisz mikrofon", "Wyłączysz kamerę na zawsze"], a: 0 },
              { q: "Co najlepiej poprawi jakość obrazu przy transmisji na żywo?", o: ["Dobre światło i stabilne łącze", "Mniejsze światło", "Zasłonięte okno bez źródła światła", "Ruchoma kamera bez statywu"], a: 0 }
            ],
            o: ["a", "b"], a: 0,
            h: ["Teleprompter pomaga czytać tekst.", "Pomyłki można wyciąć.", "Światło i łącze to podstawa."],
            why: "Teleprompter wspomaga czytanie, pomyłki usuwa się w montażu, a transmisja wymaga światła i stabilnego łącza." },
          { typ: "wiele", fab: "{szef} układa plan nagrania ekranu.",
            q: "x",
            wz: [
              { q: "Zaznacz WSZYSTKIE działania przygotowujące nagranie ekranu.", o: ["Zamknięcie zbędnych okien i powiadomień", "Przygotowanie scenariusza", "Sprawdzenie mikrofonu", "Otwarcie wielu losowych programów", "Wyłączenie mikrofonu"], a: [0, 1, 2] },
              { q: "Zaznacz WSZYSTKIE metryki, które mogą pokazać skuteczność publikacji.", o: ["Liczba wyświetleń", "Czas oglądania", "Liczba kliknięć w link", "Kolor kamery", "Wiek autora"], a: [0, 1, 2] }
            ],
            o: ["a", "b"], a: [0],
            h: ["Ekran ma być czysty.", "Scenariusz ułatwia nagranie.", "Metryki to liczby z analityki."],
            why: "Przy nagraniu ekranu porządkujemy pulpit, planujemy treść i testujemy mikrofon; skuteczność mierzą wyświetlenia, czas oglądania i kliknięcia." },
          { typ: "kolej", fab: "{pomocnik} układa etapy pracy.",
            q: "Ułóż etapy przygotowania nagrania ekranu.",
            wz: [
              { el: ["Zaplanuj scenariusz i zamknij zbędne okna", "Uruchom nagrywanie i omów kolejne czynności", "Zatrzymaj nagrywanie i obejrzyj efekt", "Zmontuj, zapisz i opublikuj film"] }
            ],
            el: ["a", "b"],
            h: ["Najpierw przygotowanie.", "Nagrywasz po przygotowaniu.", "Montaż i publikacja na końcu."],
            why: "Nagranie ekranu: plan, nagrywanie, kontrola, montaż i publikacja." },
          { typ: "blad", fab: "{wrog} podrzucił fałszywe wskazówki o nagrywaniu.",
            q: "Kliknij zdanie, które jest NIEPRAWDZIWE.", el: ["a", "b"], a: 0,
            wz: [
              { el: ["Szum tła pogarsza jakość nagrania.", "Mikrofon najlepiej trzymać jak najdalej od ust.", "Dobre światło poprawia obraz.", "Analityka pomaga ocenić skuteczność publikacji."], a: 1 },
              { el: ["Scenariusz pomaga w nagraniu.", "Nagranie testowe pozwala sprawdzić dźwięk.", "Pomyłki można usunąć w montażu.", "Analityka nigdy nie pokazuje, ile osób obejrzało materiał."], a: 3 }
            ],
            h: ["Trzy zdania są prawdziwe.", "Mikrofon blisko ust.", "Analityka mierzy zasięg."],
            why: "Mikrofon trzymamy blisko ust, a analityka pokazuje m.in. liczbę wyświetleń." }
        ]
      },
      zagadka: { typ: "wpisz", fab: "Zagadka dodatkowa: nagranie trwa 12 minut, a lektor mówi średnio 130 słów na minutę.",
                 q: "Ile słów powinien mieć skrypt?", ok: ["1560"], ph: "liczba",
                 h: ["12 × 130."], why: "12 × 130 = 1560 słów." }
    },

    {
      id: "kart", typ: "test", test: "k21k", karta: [], lekcja: "Początek kolejnej lekcji · kartkówka z rozdziału 1",
      tytul: { det: "Przesłuchanie świadków" },
      wstep: W([
        ["n", "Kartkówka. Do tej sceny potrzebujesz hasła od nauczyciela."],
        ["s", "Świadkowie widzieli podróbki {wrog}. Zadawaj dobre pytania – pokaż, że znasz cały rozdział."]
      ]),
      koniec: W([["s", "Zeznania się zgadzają. Wiemy, gdzie {wrog} trzyma swoje strony. Czas na konfrontację."]])
    },

    {
      id: "boss", typ: "test", test: ["r1a", "r1b"], karta: [], boss: true, lekcja: "Sprawdzian z rozdziału 1",
      tytul: { det: "Konfrontacja z twórcą podróbek" },
      wstep: W([
        ["n", "Finał rozdziału 1. Potrzebujesz hasła od nauczyciela i informacji, którą grupę piszesz: A czy B."],
        ["w", "Kod, bloki, tytuły, nagrania… Sprawdźmy, czy naprawdę to wszystko rozumiesz."],
        ["s", "Spokojnie. Pytanie po pytaniu. To Twój sprawdzian."]
      ]),
      koniec: W([
        ["w", "Dobrze. Moje strony zniknęły. Ale strony to tylko opakowanie."],
        ["w", "Prawdziwe skarby leżą w bazach danych. A wasza baza ma bardzo słabe relacje."],
        ["s", "Zabezpieczamy bazę danych {agencja}. Natychmiast."],
        ["n", "Ciąg dalszy w rozdziale 2."]
      ])
    }
  );

  /* Wyzwania tygodnia – klasa 2. */
  F.wyzwania.push(
    { typ: "wpisz", fab: "{wrog} zapisał kolor jako #00FF00.", q: "Jaki to kolor? (jedno słowo)", ok: ["zielony"], ph: "kolor",
      h: ["Zapis #RRGGBB.", "Maksymalna jest środkowa para.", "G – green."], why: "#00FF00 to maksimum zielonego – kolor zielony." },
    { typ: "para", fab: "{pomocnik} porządkuje znaczniki.", q: "Połącz znacznik z działaniem.",
      l: ["<ol>", "<ul>", "<li>", "<a>"], r: ["Lista numerowana", "Lista punktowana", "Element listy", "Hiperłącze"],
      h: ["o – ordered.", "u – unordered.", "a – anchor (link)."], why: "<ol> – numerowana, <ul> – punktowana, <li> – element, <a> – link." },
    { typ: "blad", fab: "{szef} sprawdza notatki.", q: "Kliknij zdanie NIEPRAWDZIWE.",
      el: ["CMS przechowuje treść w bazie danych.", "<title> może wystąpić wiele razy w HEAD.", "Clickbait to mylący tytuł-przynęta.", "vh to procent wysokości okna."], a: 1,
      h: ["Jeden znacznik występuje tylko raz.", "Strona ma jeden tytuł.", "<title> – tylko raz."], why: "<title> występuje w HEAD tylko raz." },
    { typ: "wpisz", fab: "Kolor tła to rgb(255, 255, 255).", q: "Jaki to kolor? (jedno słowo)", ok: ["biały", "bialy"], ph: "kolor",
      h: ["Wszystkie składowe są maksymalne.", "Suma wszystkich barw światła.", "Biały."], why: "Wszystkie trzy składowe na maksimum dają kolor biały." }
  );
})();
