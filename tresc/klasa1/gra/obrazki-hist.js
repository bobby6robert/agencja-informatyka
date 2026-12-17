/* Proste ilustracje SVG urządzeń z historii komputerów (zadania „dopasuj obrazek”). Używane przez fabula.js (prolog). */
window.OBR_HIST = (function () {
  const sv = (t) => `<svg viewBox="0 0 160 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${t}</svg>`;
  const kropki = (x0, y0, kol, wie, d, kolor) => { let o = ""; for (let i = 0; i < kol; i++) for (let j = 0; j < wie; j++) o += `<circle cx="${x0 + i * d}" cy="${y0 + j * d}" r="2" fill="${kolor}"/>`; return o; };
  return {
    // ENIAC: rząd szaf z lampami i kablami
    eniac: sv(`<rect x="0" y="96" width="160" height="14" fill="#555b66"/>
      ${[8, 48, 88, 128].map((x) => `<rect x="${x}" y="14" width="26" height="84" rx="2" fill="#7c8590" stroke="#2b2f36" stroke-width="2"/>${kropki(x + 6, 24, 3, 5, 7, "#ffd35c")}<circle cx="${x + 13}" cy="80" r="6" fill="#2b2f36"/><rect x="${x + 11}" y="76" width="4" height="6" fill="#e0a030"/>`).join("")}
      <path d="M34 90 C 46 106 40 106 48 90 M74 90 C 86 106 80 106 88 90 M114 90 C 126 106 120 106 128 90" stroke="#c0392b" stroke-width="2.5" fill="none"/>
      <rect x="0" y="6" width="160" height="6" fill="#2b2f36"/>`),
    // IBM PC 5150: beżowa jednostka, monitor z zielonym tekstem, klawiatura
    ibm: sv(`<rect x="38" y="6" width="84" height="56" rx="6" fill="#d9d2bf" stroke="#2b2f36" stroke-width="2"/>
      <rect x="46" y="13" width="68" height="40" rx="3" fill="#10281c"/>
      <text x="51" y="30" font-family="monospace" font-size="9" fill="#5cff9c">C:\\&gt;</text><rect x="68" y="25" width="5" height="6" fill="#5cff9c"/>
      <rect x="20" y="66" width="120" height="22" rx="3" fill="#d9d2bf" stroke="#2b2f36" stroke-width="2"/>
      <rect x="26" y="72" width="38" height="4" fill="#2b2f36"/><rect x="26" y="80" width="38" height="4" fill="#2b2f36"/><circle cx="128" cy="78" r="3" fill="#c0392b"/>
      <rect x="30" y="94" width="100" height="12" rx="2" fill="#bdb5a0" stroke="#2b2f36" stroke-width="2"/>
      ${Array.from({ length: 14 }, (_, i) => `<rect x="${34 + i * 7}" y="98" width="5" height="4" fill="#2b2f36"/>`).join("")}`),
    // Macintosh (1984): kompaktowa obudowa z ekranem, uśmiechnięta ikona, mysz
    mac: sv(`<rect x="46" y="4" width="68" height="84" rx="8" fill="#e8e1cf" stroke="#2b2f36" stroke-width="2"/>
      <rect x="54" y="12" width="52" height="42" rx="4" fill="#cfe5d6" stroke="#2b2f36" stroke-width="2"/>
      <rect x="64" y="20" width="32" height="26" rx="3" fill="#fff" stroke="#2b2f36" stroke-width="1.5"/>
      <circle cx="73" cy="30" r="1.8" fill="#2b2f36"/><circle cx="87" cy="30" r="1.8" fill="#2b2f36"/><path d="M71 37 Q80 44 89 37" stroke="#2b2f36" stroke-width="1.8" fill="none"/>
      <rect x="62" y="66" width="36" height="4" rx="2" fill="#2b2f36"/>
      <rect x="40" y="88" width="80" height="8" rx="3" fill="#e8e1cf" stroke="#2b2f36" stroke-width="2"/>
      <rect x="128" y="74" width="18" height="26" rx="8" fill="#e8e1cf" stroke="#2b2f36" stroke-width="2"/><line x1="137" y1="74" x2="137" y2="86" stroke="#2b2f36" stroke-width="1.5"/>
      <path d="M128 86 C 118 80 122 70 120 66" stroke="#2b2f36" stroke-width="1.5" fill="none"/>`),
    // Nokia 7110: wąski telefon z małym ekranem i klawiaturą
    nokia: sv(`<rect x="60" y="2" width="40" height="106" rx="14" fill="#33414f" stroke="#1d242c" stroke-width="2"/>
      <rect x="66" y="14" width="28" height="26" rx="3" fill="#b6d3a0" stroke="#1d242c" stroke-width="1.5"/>
      <text x="69" y="29" font-family="monospace" font-size="5" fill="#2f4a2a">WAP</text><text x="69" y="36" font-family="monospace" font-size="5" fill="#2f4a2a">www</text>
      <rect x="72" y="46" width="16" height="5" rx="2.5" fill="#1d242c"/>
      ${Array.from({ length: 12 }, (_, i) => `<rect x="${66 + (i % 3) * 10}" y="${58 + Math.floor(i / 3) * 12}" width="8" height="8" rx="3" fill="#cfd6dc"/>`).join("")}`),
    // D-Wave 2000Q: czarna szafa chłodząca z złotym „żyrandolem”
    dwave: sv(`<rect x="40" y="4" width="80" height="100" rx="6" fill="#16181d" stroke="#000" stroke-width="2"/>
      <rect x="48" y="12" width="64" height="62" rx="4" fill="#0b0d11"/>
      ${[[80, 20, 30], [80, 31, 24], [80, 42, 18], [80, 53, 12], [80, 63, 7]].map(([cx, cy, w]) => `<ellipse cx="${cx}" cy="${cy}" rx="${w}" ry="4" fill="#d9a92a" stroke="#8a6a12"/>`).join("")}
      <line x1="80" y1="20" x2="80" y2="68" stroke="#8a6a12" stroke-width="2"/>
      <circle cx="80" cy="88" r="9" fill="#4aa3df"/><text x="80" y="91" text-anchor="middle" font-family="sans-serif" font-size="8" font-weight="700" fill="#fff">D</text>
      <text x="80" y="102" text-anchor="middle" font-family="sans-serif" font-size="6" fill="#7fb9e6">−273 °C</text>`)
  };
})();
