/* Wspólne logowanie nauczyciela przez Google (Panel, Prowadzenie, tryb nauczyciela w grze).
   Przycisk Google daje token → skrypt (akcja „google”) sprawdza konto i wydaje żeton sesji na 6 h.
   Żeton leży w localStorage (jedno logowanie dla wszystkich stron na tym samym adresie) i jest wysyłany w polu „haslo”.
   Działa tylko na stronach http/https (nie w aplikacji z plików lokalnych – tam zostaje hasło). */
(function () {
  "use strict";
  const ID = "249416805074-t8qke81c7490ib9j3a2tf3u62ajk9kl6.apps.googleusercontent.com", KEY = "agencja-sesja";
  const AG = window.AGENCJA_GOOGLE = {
    tok() { try { const z = JSON.parse(localStorage.getItem(KEY) || "{}"); return z.t && z.do > Date.now() ? z.t : ""; } catch (e) { return ""; } },
    zapisz(t, ttl) { try { localStorage.setItem(KEY, JSON.stringify({ t, do: Date.now() + ((ttl || 21600) - 120) * 1000 })); } catch (e) {} },
    wyczysc() { try { localStorage.removeItem(KEY); } catch (e) {} },
    dostepne() { return /^https?:$/.test(location.protocol) && ID.indexOf(".apps.googleusercontent.com") > 5 && ID.indexOf("WPISZ") < 0; },
    komunikat(e) { return ({ konto: "To konto Google nie ma dostępu nauczyciela.", token: "Google nie potwierdziło logowania – spróbuj jeszcze raz.", blokada: "Za dużo prób. Odczekaj 10 minut.", siec: "Brak połączenia z Google.", gsi: "Nie udało się wczytać logowania Google." })[e] || "Nie udało się zalogować przez Google."; },
    /* Wstawia przycisk „Zaloguj przez Google” do elementu el. api(a, d) – funkcja strony; naTok(żeton) – po udanym logowaniu; blad(tekst). */
    przycisk(el, api, naTok, blad) {
      if (!AG.dostepne()) { el.hidden = true; return; }
      const start = () => {
        window.google.accounts.id.initialize({ client_id: ID, auto_select: false, callback: async (x) => {
          try { const r = await api("google", { idt: x.credential }); if (r && r.ok) { AG.zapisz(r.tok, r.ttl); naTok(r.tok); } else blad(AG.komunikat(r && r.e)); }
          catch (e) { blad(e && e.stary ? "Zaktualizuj skrypt w arkuszu (nowa wersja ranking.gs)." : AG.komunikat("siec")); }
        } });
        window.google.accounts.id.renderButton(el, { theme: "outline", size: "large", text: "signin_with", locale: "pl", width: 280 });
      };
      if (window.google && window.google.accounts) return start();
      const s = document.createElement("script"); s.src = "https://accounts.google.com/gsi/client"; s.async = true;
      s.onload = start; s.onerror = () => blad(AG.komunikat("gsi")); document.head.appendChild(s);
    }
  };
})();
