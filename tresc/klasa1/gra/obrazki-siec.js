/* Obrazki SVG do zadań z sieci: ikony urządzeń, topologie i schematy do klikania.
   OBS("switch") = tekst SVG (pusty, gdy nie ma). Schematy "s-…" mają elementy data-o="N" (klik w zadaniu typu "klik"). */
(function () {
  const S = "#9fc5ff", F = "#1b3558", A = "#ffd54f";
  const svg = (w, h, w2) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" role="img">${w2}</svg>`;
  // ikony w polu 60 x 48
  const IK = {
    komputer: `<rect x="10" y="2" width="40" height="28" rx="3" fill="${F}"/><path d="M30 30v8M18 40h24"/>`,
    smartfon: `<rect x="21" y="2" width="18" height="42" rx="4" fill="${F}"/><path d="M28 38h4"/>`,
    drukarka: `<rect x="15" y="2" width="30" height="12" fill="${F}"/><rect x="6" y="14" width="48" height="20" rx="3" fill="${F}"/><rect x="15" y="28" width="30" height="15" fill="${F}"/><circle cx="46" cy="21" r="1.5" fill="${A}" stroke="none"/>`,
    switch: `<rect x="3" y="14" width="54" height="22" rx="3" fill="${F}"/>` + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect x="${7 + i * 6}" y="22" width="4" height="7" fill="${S}" stroke="none"/>`).join(""),
    router: `<rect x="4" y="24" width="52" height="16" rx="3" fill="${F}"/><path d="M14 24L8 6M46 24l6-18"/><circle cx="12" cy="32" r="1.8" fill="${A}" stroke="none"/>` + [0, 1, 2].map((i) => `<rect x="${30 + i * 8}" y="29" width="5" height="6" fill="${S}" stroke="none"/>`).join(""),
    ap: `<ellipse cx="30" cy="36" rx="21" ry="7" fill="${F}"/><path d="M14 26Q30 6 46 26M21 25Q30 14 39 25"/>`,
    serwer: [0, 1, 2].map((i) => `<rect x="14" y="${2 + i * 15}" width="32" height="12" rx="2" fill="${F}"/><circle cx="21" cy="${8 + i * 15}" r="1.8" fill="${A}" stroke="none"/>`).join(""),
    chmura: `<path d="M14 38a10 10 0 0 1 3-19 14 14 0 0 1 27 2 9 9 0 0 1-1 17z" fill="${F}"/>`
  };
  const ik = (n, x, y, sk) => `<g transform="translate(${x},${y})${sk ? ` scale(${sk})` : ""}">${IK[n]}</g>`;
  // pole klikalne
  const hs = (i, x, y, w, h, tresc) => `<g data-o="${i}" role="button" tabindex="0" aria-label="element ${i + 1}">${tresc || ""}<rect class="hl" x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="transparent" stroke="transparent"/></g>`;
  const kab = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
  const kabHs = (i, x1, y1, x2, y2) => `<g data-o="${i}" role="button" tabindex="0" aria-label="element ${i + 1}"><line class="hl" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="transparent" stroke-width="22" stroke-linecap="butt"/></g>`;
  const tekst = (x, y, t) => `<text x="${x}" y="${y}" fill="${S}" stroke="none" font-size="13" font-family="sans-serif" text-anchor="middle">${t}</text>`;

  const O = {};
  ["komputer", "smartfon", "drukarka", "switch", "router", "ap", "serwer", "chmura"].forEach((n) => (O[n] = svg(60, 48, IK[n])));

  // topologie (120 x 90)
  const w = (x, y, c) => `<circle cx="${x}" cy="${y}" r="${c ? 8 : 5.5}" fill="${F}" ${c ? `stroke="${A}"` : ""}/>`;
  const pkt = (n, cx, cy, r, off) => Array.from({ length: n }, (_, i) => { const a = (off || 0) + (i * 2 * Math.PI) / n; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
  {
    const p = pkt(6, 60, 45, 34, -Math.PI / 2);
    O["t-gwiazda"] = svg(120, 90, p.map(([x, y]) => kab(60, 45, x, y)).join("") + p.map(([x, y]) => w(x, y)).join("") + w(60, 45, 1));
    O["t-magistrala"] = svg(120, 90, kab(8, 45, 112, 45) + [22, 48, 74, 100].map((x, i) => kab(x, 45, x, i % 2 ? 66 : 24)).join("") + [22, 48, 74, 100].map((x, i) => w(x, i % 2 ? 66 : 24)).join(""));
    const r = pkt(6, 60, 45, 32, -Math.PI / 2);
    O["t-pierscien"] = svg(120, 90, `<circle cx="60" cy="45" r="32"/>` + r.map(([x, y]) => w(x, y)).join(""));
    const m = pkt(5, 60, 46, 36, -Math.PI / 2);
    let l = ""; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) l += kab(m[i][0], m[i][1], m[j][0], m[j][1]);
    O["t-siatka"] = svg(120, 90, l + m.map(([x, y]) => w(x, y)).join(""));
    const sub = [[22, 24], [98, 24], [60, 74]], liscie = [[8, 10], [34, 8], [86, 8], [112, 10], [44, 84], [76, 84]];
    O["t-gwiazda-rozszerzona"] = svg(120, 90, sub.map(([x, y]) => kab(60, 40, x, y)).join("") + liscie.map(([x, y], i) => kab(x, y, sub[Math.floor(i / 2)][0], sub[Math.floor(i / 2)][1])).join("") + sub.map(([x, y]) => w(x, y, 1)).join("") + liscie.map(([x, y]) => w(x, y)).join("") + w(60, 40, 1));
  }

  // schemat biura: 0 komputer 1, 1 komputer 2, 2 drukarka, 3 przełącznik, 4 router, 5 Internet, 6 kabel router–Internet, 7 kabel przełącznik–router
  const biuro = (kable) => svg(560, 300,
    kab(80, 56, 232, 146) + kab(80, 146, 232, 150) + kab(80, 236, 232, 154) + kab(280, 150, 340, 150) + kab(405, 150, 470, 150) +
    ik("komputer", 20, 20, 1.5) + ik("komputer", 20, 110, 1.5) + ik("drukarka", 20, 200, 1.5) + ik("switch", 190, 114, 1.5) + ik("router", 330, 114, 1.5) + ik("chmura", 450, 100, 1.7) + tekst(500, 200, "Internet") +
    (kable ? "" : hs(0, 12, 12, 100, 84) + hs(1, 12, 102, 100, 84) + hs(2, 12, 192, 100, 84) + hs(3, 184, 110, 104, 90) + hs(4, 324, 100, 100, 100) + hs(5, 444, 84, 104, 110)) +
    (kable ? hs(3, 184, 110, 104, 90) + hs(4, 324, 100, 100, 100) + kabHs(6, 400, 150, 475, 150) + kabHs(7, 280, 150, 340, 150) + hs(0, 12, 12, 100, 84) + hs(1, 12, 102, 100, 84) + hs(2, 12, 192, 100, 84) + hs(5, 444, 84, 104, 110) : ""));
  O["s-biuro"] = biuro(false);
  O["s-biuro-kable"] = biuro(true);
  // schemat wi-fi: 0 smartfon, 1 komputer przewodowy, 2 punkt dostępowy, 3 przełącznik, 4 router
  O["s-wifi"] = svg(560, 300,
    kab(295, 92, 285, 150) + kab(110, 226, 232, 162) + kab(328, 162, 410, 162) +
    `<path d="M150 160q40-60 100-80M150 140q30-40 75-56" stroke-dasharray="6 5"/>` +
    ik("ap", 250, 20, 1.5) + ik("smartfon", 60, 150, 1.5) + ik("komputer", 20, 215, 1.5) + ik("switch", 240, 140, 1.5) + ik("router", 400, 128, 1.5) +
    hs(0, 54, 144, 100, 80) + hs(1, 14, 210, 100, 84) + hs(2, 244, 14, 100, 90) + hs(3, 234, 134, 100, 90) + hs(4, 394, 114, 100, 100));

  window.OBR_SIEC = O;
  window.OBS = (n) => O[n] || "";
})();
