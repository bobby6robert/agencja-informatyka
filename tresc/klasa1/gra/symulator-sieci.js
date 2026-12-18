/* Symulator diagnostyki sieci (podręcznik: diagnostyka dostępu do sieci).
   Zadanie typu "sym": uczeń bada komputer „bez Internetu” symulowanymi poleceniami (ipconfig, ping, nslookup, tracert)
   i oględzinami sprzętu, a potem zgłasza przyczynę i naprawę. Usterka jest ukryta (z.usterka), numery sieci losowe (z.net).
   Użycie w fabule:  { typ: "sym", gen: (r) => window.SYMSIECI.gen(r, ["dhcp", "dns"]), ... } */
(function () {
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const NAZWY = { "onet.pl": "213.180.141.140", "wp.pl": "212.77.98.9", "interia.pl": "217.74.65.23", "google.com": "142.250.186.46", "gov.pl": "91.213.88.20" };

  // przyczyna (jak w zgłoszeniu), naprawa, uzasadnienie, 3 podpowiedzi
  const U = {
    kabel: { p: "Kabel sieciowy jest odłączony", n: "Wpiąć kabel do gniazda komputera", sym: "Komputer nie ma żadnego połączenia: ipconfig mówi „Nośnik odłączony”, a ping kończy się błędem transmisji. Diody przy gnieździe nie świecą.",
      h: ["Zacznij od tego, co fizyczne: sprawdź kabel / wi-fi.", "ipconfig pokaże, czy karta w ogóle ma połączenie.", "„Nośnik odłączony” to brak kabla."] },
    dhcp: { p: "Serwer DHCP nie przydzielił komputerowi adresu", n: "Włączyć usługę DHCP w routerze", sym: "Komputer ma adres 169.254.x.x, bo nie dostał go od DHCP, nie ma bramy, a router ma wyłączoną usługę DHCP.",
      h: ["Uruchom ipconfig i spójrz na adres IP.", "Adres zaczynający się od 169.254 komputer nadaje sobie sam.", "Spróbuj ipconfig /renew i obejrzyj router."] },
    brama: { p: "Komputer ma błędną bramę domyślną", n: "Ustawić poprawną bramę domyślną (adres routera)", sym: "Brama domyślna jest z innej sieci niż adres komputera, więc dane nie mają jak wyjść z sieci lokalnej.",
      h: ["Porównaj adres komputera z adresem bramy w ipconfig.", "Brama musi być w tej samej sieci co komputer (te same trzy pierwsze liczby).", "Ping do bramy z ipconfig nie przechodzi."] },
    dns: { p: "Nie działa serwer DNS", n: "Wpisać poprawny serwer DNS (np. 8.8.8.8)", sym: "Ping po adresie IP działa, a po nazwie nie. Komputer nie potrafi zamienić nazwy strony na adres, bo ma wpisany niedziałający serwer DNS.",
      h: ["Spróbuj ping 8.8.8.8, a potem ping nazwa-strony.", "Gdy działa tylko adres IP, zawodzi tłumaczenie nazw.", "nslookup pokaże, który serwer DNS nie odpowiada."] },
    lacze: { p: "Router nie ma łączności z Internetem", n: "Sprawdzić łącze routera z dostawcą i zgłosić awarię", sym: "Komputer i router się widzą (ping do bramy działa), ale dalej już nic: tracert urywa się za routerem, a dioda WAN jest pomarańczowa.",
      h: ["Ping do bramy działa? A do 8.8.8.8?", "tracert pokaże, gdzie trasa się urywa.", "Spójrz na diody routera, szczególnie WAN."] },
    wifi: { p: "Słaby sygnał wi-fi", n: "Zbliżyć się do punktu dostępowego lub zmienić kanał wi-fi", sym: "Wszystko jest skonfigurowane dobrze, ale pakiety giną, a czasy odpowiedzi są bardzo duże. Przyczyną jest odległość i ściany.",
      h: ["Ping do bramy – spójrz na straty i czasy.", "Czasy powyżej 150–200 ms to zakłócenia.", "Sprawdź siłę sygnału wi-fi."] }
  };
  const WSZYSTKIE = Object.keys(U);

  /* gen(r, lista) – losuje usterkę i numery sieci; zwraca nadpisania pól zadania */
  function gen(r, lista) {
    const l = lista && lista.length ? lista : WSZYSTKIE, u = l[r.int(0, l.length - 1)], net = [r.int(2, 200), r.int(20, 220)];
    return { usterka: u, net, h: U[u].h, why: `Usterka: ${U[u].p.toLowerCase()}. ${U[u].sym}`,
      q: "Komputer w biurze nie ma Internetu. Zbadaj sieć poleceniami i oględzinami, a potem zgłoś przyczynę i sposób naprawy." };
  }

  function cfg(z) {
    if (z._c) return z._c;
    const R = z.net ? z.net[0] : 10, H = z.net ? z.net[1] : 23, u = z.usterka || "dns", lan = "192.168." + R;
    const c = { u, lan, gw: lan + ".1", ip: lan + "." + H, mask: "255.255.255.0", dns: lan + ".1", wifi: u === "wifi", mac: "3C-52-82-" + [1, 2, 3].map(() => rnd(16, 255).toString(16).toUpperCase()).join("-") };
    if (u === "dhcp") Object.assign(c, { ip: "169.254." + rnd(2, 250) + "." + rnd(2, 250), mask: "255.255.0.0", gw: "", dns: "" });
    if (u === "brama") c.gw = "192.168." + (R + 1) + ".1";
    if (u === "dns") c.dns = lan + ".250";
    return (z._c = c);
  }

  const ipv4 = (t) => /^\d{1,3}(\.\d{1,3}){3}$/.test(t);
  const czas = (a, b) => rnd(a, b);

  function ipconfig(c, wszystko) {
    const karta = c.wifi ? "Karta sieci bezprzewodowej Wi-Fi" : "Karta Ethernet Ethernet";
    const w = [`Konfiguracja IP systemu Windows`, ``, `${karta}:`, ``];
    if (c.u === "kabel") {
      w.push(`   Stan nośnika. . . . . . . . . . . : Nośnik odłączony`, `   Sufiks DNS konkretnego połączenia :`);
      if (wszystko) w.push(`   Adres fizyczny. . . . . . . . . . : ${c.mac}`, `   DHCP włączone . . . . . . . . . . : Tak`);
      return w.join("\n");
    }
    w.push(`   Sufiks DNS konkretnego połączenia :`);
    if (wszystko) w.push(`   Adres fizyczny. . . . . . . . . . : ${c.mac}`, `   DHCP włączone . . . . . . . . . . : Tak`);
    w.push(`   Adres IPv4. . . . . . . . . . . . : ${c.ip}${c.u === "dhcp" ? " (Preferowany)" : ""}`, `   Maska podsieci. . . . . . . . . . : ${c.mask}`, `   Brama domyślna. . . . . . . . . . : ${c.gw}`);
    if (wszystko) w.push(`   Serwery DNS . . . . . . . . . . . : ${c.dns}`);
    return w.join("\n");
  }

  function wynikPing(nazwa, adres, kolejnosc, c) {   // kolejnosc: tablica 4 wpisów: liczba (ms) | "t" (limit) | "n" (nieosiągalny) | "e" (błąd ogólny)
    const l = [`Badanie ${nazwa}${nazwa !== adres ? ` [${adres}]` : ""} z 32 bajtami danych:`];
    let ok = [], ttl = adres === "127.0.0.1" || adres === c.ip ? 128 : adres === c.gw ? 64 : 117;
    kolejnosc.forEach((x) => {
      if (typeof x === "number") { ok.push(x); l.push(`Odpowiedź z ${adres}: bajtów=32 czas${x < 1 ? "<1" : "="}${x < 1 ? "" : x}ms TTL=${ttl}`); }
      else if (x === "t") l.push("Upłynął limit czasu żądania.");
      else if (x === "n") l.push(`Odpowiedź z ${c.ip}: Host docelowy jest nieosiągalny.`);
      else l.push("Ogólny błąd transmisji.");
    });
    l.push(``, `Statystyka badania ping dla ${adres}:`, `    Pakiety: Wysłane = 4, Odebrane = ${ok.length}, Utracone = ${4 - ok.length} (${(4 - ok.length) * 25}% straty),`);
    if (ok.length) l.push(`Przybliżony czas błądzenia pakietów w milisekundach:`, `    Minimum = ${Math.min(...ok)} ms, Maksimum = ${Math.max(...ok)} ms, Czas średni = ${Math.round(ok.reduce((a, b) => a + b, 0) / ok.length)} ms`);
    return l.join("\n");
  }

  function rozwiaz(c, cel) {   // → {adres} albo {blad}
    if (ipv4(cel)) return { adres: cel };
    if (!NAZWY[cel]) return { blad: 1 };
    if (["dns", "lacze", "kabel", "dhcp", "brama"].includes(c.u)) return { blad: 1 };
    return { adres: NAZWY[cel] };
  }

  function ping(c, cel) {
    const r = rozwiaz(c, cel);
    if (r.blad) return `Nie można odnaleźć hosta ${cel}. Sprawdź nazwę i spróbuj ponownie.`;
    const a = r.adres, lok = a === "127.0.0.1" || a === c.ip, gw = a === c.gw, wew = a.startsWith(c.lan + ".");
    const n4 = (f) => [0, 1, 2, 3].map(f);
    if (lok) return wynikPing(cel, a, n4(() => 0), c);
    switch (c.u) {
      case "kabel": return wynikPing(cel, a, n4(() => "e"), c);
      case "dhcp": return wynikPing(cel, a, n4(() => "n"), c);
      case "brama": return wynikPing(cel, a, n4(() => "t"), c);
      case "lacze": return (gw || wew) && a !== "8.8.8.8" ? wynikPing(cel, a, n4(() => czas(1, 3)), c) : wynikPing(cel, a, n4(() => "t"), c);
      case "wifi": {
        const strata = rnd(1, 2), poz = [0, 1, 2, 3].sort(() => Math.random() - 0.5).slice(0, strata);
        return wynikPing(cel, a, n4((i) => (poz.includes(i) ? "t" : gw ? czas(140, 420) : czas(180, 520))), c);
      }
      default: return wynikPing(cel, a, n4(() => (gw ? czas(1, 3) : czas(9, 16))), c);
    }
  }

  function nslookup(c, cel) {
    const brak = `DNS request timed out.\n    timeout was 2 seconds.\nSerwer:  UnKnown\nAddress:  ${c.dns || "::1"}\n\n*** Przekroczono limit czasu żądania do UnKnown`;
    if (["kabel", "dhcp", "brama", "dns"].includes(c.u)) return brak;
    const g = `Serwer:  router.local\nAddress:  ${c.dns}\n\n`;
    if (c.u === "lacze") return g + `*** router.local nie może odnaleźć ${cel}: Server failed`;
    if (!NAZWY[cel]) return g + `*** router.local nie może odnaleźć ${cel}: Non-existent domain`;
    return g + `Nieautorytatywna odpowiedź:\nNazwa:  ${cel}\nAddress:  ${NAZWY[cel]}`;
  }

  function tracert(c, cel) {
    const r = rozwiaz(c, cel);
    if (r.blad) return `Nie można rozpoznać nazwy systemu docelowego ${cel}.`;
    const a = r.adres, naz = a === cel ? a : `${cel} [${a}]`, head = `Śledzenie trasy do ${naz}\nz maksymalną liczbą przeskoków 30:\n`;
    const w = (n, t, ad) => `  ${String(n).padEnd(3)}${t.map((x) => (x == null ? "    *  " : `${String(x).padStart(4)} ms`)).join(" ")}  ${ad}`;
    if (c.u === "kabel") return head + "\nOgólny błąd transmisji.";
    if (["dhcp", "brama"].includes(c.u)) return head + `\n  1  ${c.ip}  zgłasza: Host docelowy jest nieosiągalny.\n\nTrasa śledzenia zakończona.`;
    const trasa = [[c.gw, 1, 3], ["10.20.0." + rnd(1, 9), 5, 9], ["62.233." + rnd(100, 200) + ".1", 6, 11], ["72.14.232." + rnd(1, 90), 8, 14]];
    if (c.u === "lacze") return head + "\n" + w(1, [czas(1, 3), czas(1, 3), czas(1, 3)], c.gw) + "\n" + [2, 3, 4].map((n) => w(n, [null, null, null], "Upłynął limit czasu żądania.")).join("\n") + "\n(Przerwano – symulacja pokazuje pierwsze skoki.)";
    if (c.u === "wifi") return head + "\n" + w(1, [czas(150, 420), null, czas(120, 380)], c.gw) + "\n" + w(2, [czas(200, 500), czas(210, 480), null], trasa[1][0]) + "\n" + w(3, [czas(210, 520), czas(220, 400), czas(190, 450)], a) + "\n\nTrasa śledzenia zakończona.";
    return head + "\n" + trasa.map((t, i) => w(i + 1, [czas(t[1], t[2]), czas(t[1], t[2]), czas(t[1], t[2])], t[0])).join("\n") + "\n" + w(5, [czas(9, 16), czas(9, 16), czas(9, 16)], a) + "\n\nTrasa śledzenia zakończona.";
  }

  function renew(c) {
    if (c.u === "kabel") return "Operacja nie powiodła się: karta jest odłączona od sieci (nośnik odłączony).";
    if (c.u === "dhcp") return "Wystąpił błąd podczas odnawiania interfejsu Ethernet:\nNie można skontaktować się z serwerem DHCP. Upłynął limit czasu żądania.";
    return "Wszystkie karty sieciowe zostały odnowione (adres IP nie zmienił się, bo komputer już go ma).";
  }

  function polecenie(z, t) {
    const c = cfg(z), s = t.trim().replace(/\s+/g, " "), m = s.toLowerCase().split(" ");
    if (!s) return "";
    if (m[0] === "ipconfig") { if (m[1] === "/renew") return renew(c); return ipconfig(c, m[1] === "/all"); }
    if (m[0] === "ping") { if (!m[1]) return "Użycie: ping adres"; return ping(c, m[1] === "@brama" ? c.gw || "0.0.0.0" : s.split(" ")[1]); }
    if (m[0] === "nslookup") return m[1] ? nslookup(c, s.split(" ")[1]) : "Użycie: nslookup nazwa-domeny";
    if (m[0] === "tracert") return m[1] ? tracert(c, s.split(" ")[1]) : "Użycie: tracert adres";
    if (m[0] === "help" || m[0] === "pomoc") return "Dostępne polecenia: ipconfig, ipconfig /all, ipconfig /renew, ping adres, nslookup nazwa, tracert adres";
    return `'${s.split(" ")[0]}' nie jest rozpoznawane jako polecenie. (Wpisz help, żeby zobaczyć dostępne.)`;
  }

  function ogledziny(z, co) {
    const c = cfg(z);
    if (co === "kabel") {
      if (c.u === "kabel") return "👁 Gniazdo komputera: diody nie świecą. Kabel jest wypięty z gniazda.";
      if (c.u === "wifi") return "👁 Wi-fi: połączono z siecią „Agencja”, siła sygnału: 1 kreska z 4. Komputer jest daleko od punktu dostępowego, za dwiema ścianami.";
      return "👁 Połączenie: kabel wpięty, diody przy gnieździe świecą.";
    }
    return `👁 Router: zasilanie – zielona, LAN – zielona, WAN (Internet) – ${c.u === "lacze" ? "POMARAŃCZOWA (brak łącza)" : "zielona"}. Usługa DHCP: ${c.u === "dhcp" ? "WYŁĄCZONA" : "włączona"}.`;
  }

  const CHIPY = ["ipconfig", "ipconfig /all", "ipconfig /renew", "ping @brama", "ping 8.8.8.8", "ping onet.pl", "nslookup onet.pl", "tracert 8.8.8.8"];

  function html(z, stan) {
    if (!stan.sym) stan.sym = { out: [], n: 0, p: "", f: "" };
    return `<div class="sym"></div>`;
  }

  function zdarzenia(w, z, stan, czyKoniec, naZmiane) {
    const box = w.querySelector(".sym"); if (!box) return;
    const S = stan.sym, ic = (n) => (window.OBS ? window.OBS(n) : "");
    const opcje = (k) => `<option value="">— wybierz —</option>` + WSZYSTKIE.slice().sort((a, b) => (a < b ? -1 : 1)).map((u) => `<option value="${u}" ${S[k] === u ? "selected" : ""}>${esc(k === "p" ? U[u].p : U[u].n)}</option>`).join("");
    box.innerHTML = `<div class="sym-sprzet"><span class="sym-ik">${ic("komputer")}</span><span class="sym-ik">${ic("switch")}</span><span class="sym-ik">${ic("router")}</span><span class="sym-ik">${ic("chmura")}</span></div>
      <div class="sym-prz"><button class="drugi" data-og="kabel">🔌 Sprawdź kabel / wi-fi komputera</button> <button class="drugi" data-og="router">📶 Obejrzyj router</button></div>
      <pre class="sym-out" aria-live="polite" tabindex="0"></pre>
      ${z.chipy === false ? "" : `<div class="sym-chipy">${CHIPY.map((x) => `<button class="sym-chip" data-ch="${esc(x)}">${esc(x === "ping @brama" ? "ping (brama z ipconfig)" : x)}</button>`).join("")}</div>`}
      <div class="sym-cmd"><span>C:\\&gt;</span><input class="sym-in" autocomplete="off" spellcheck="false" placeholder="wpisz polecenie, np. ipconfig"> <button class="drugi" data-wyk>Wykonaj</button></div>
      <div class="sym-diag"><p><b>Zgłoszenie diagnozy</b> <span class="mala">(najpierw wykonaj co najmniej dwa polecenia lub oględziny)</span></p>
        <label class="para"><span>Przyczyna</span><select data-sp>${opcje("p")}</select></label>
        <label class="para"><span>Naprawa</span><select data-sf>${opcje("f")}</select></label></div>`;
    const out = box.querySelector(".sym-out");
    const rys = () => { out.textContent = S.out.length ? S.out.join("\n\n") : "Tu pojawią się wyniki poleceń i oględzin."; out.scrollTop = out.scrollHeight; };
    const zm = () => { if (naZmiane) naZmiane(); };
    const dodaj = (cmd, wynik) => { S.out.push(cmd ? `C:\\> ${cmd}\n${wynik}` : wynik); if (S.out.length > 12) S.out.shift(); S.n++; rys(); zm(); };
    const wyk = (t) => { if (czyKoniec() || !t.trim()) return; dodaj(t.trim(), polecenie(z, t)); };
    box.querySelectorAll("[data-og]").forEach((b) => (b.onclick = () => { if (!czyKoniec()) dodaj("", ogledziny(z, b.dataset.og)); }));
    box.querySelectorAll("[data-ch]").forEach((b) => (b.onclick = () => wyk(b.dataset.ch)));
    const inp = box.querySelector(".sym-in");
    box.querySelector("[data-wyk]").onclick = () => { wyk(inp.value); inp.value = ""; inp.focus(); };
    inp.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); wyk(inp.value); inp.value = ""; } };
    box.querySelector("[data-sp]").onchange = (e) => { if (!czyKoniec()) S.p = e.target.value; zm(); };
    box.querySelector("[data-sf]").onchange = (e) => { if (!czyKoniec()) S.f = e.target.value; zm(); };
    rys();
  }

  function ocena(z, stan) {
    const S = stan.sym || {};
    if ((S.n || 0) < 2) return { blad: "Najpierw zbadaj sieć: wykonaj co najmniej dwa polecenia lub oględziny." };
    if (!S.p || !S.f) return { blad: "Wybierz przyczynę i sposób naprawy." };
    return { ok: S.p === z.usterka && S.f === z.usterka };
  }
  function pokaz(w, stan, z) {
    const S = stan.sym || {};
    w.querySelectorAll("[data-sp],[data-sf],.sym-in,[data-wyk],[data-ch],[data-og]").forEach((x) => (x.disabled = true));
    const sp = w.querySelector("[data-sp]"), sf = w.querySelector("[data-sf]");
    if (sp) sp.classList.add(S.p === z.usterka ? "dobra" : "zla");
    if (sf) sf.classList.add(S.f === z.usterka ? "dobra" : "zla");
  }

  window.SYMSIECI = { gen, html, zdarzenia, ocena, pokaz, polecenie, ogledziny, U };
})();
