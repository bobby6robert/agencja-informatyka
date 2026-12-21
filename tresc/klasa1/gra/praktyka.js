/* Ćwiczenia praktyczne (typ zadania "praktyka"): uczeń pobiera plik, pracuje w GIMP-ie / Inkscape, wgrywa wynik.
   Plik NIE jest nigdzie wysyłany – analiza odbywa się lokalnie w przeglądarce. Wynik to lista punktów kontrolnych (ocena częściowa).
   spec (kontrola jednego pliku):
     fmt ["jpeg","png","bmp","svg","pdf","txt","docx"], w, h (dokładne px), minW, minH, proporcje (jak w źródle), maxKB,
     zrodlo (plik z pliki-do-cwiczen: wynik ma być jego przeskalowaną / wykadrowaną wersją), obiekt {x,y,nazwa} + cel (srodek|rog|lewy-dol|…),
     takSamo (nr części – te same wymiary), niepusty, tloRysunek (obraz z tłem w kolorze i rysunkiem),
     rel {zrodlo, w, h, tol} (wymiary jako ułamek źródła), ratio [min, max] (szerokość : wysokość), szarosci {min} (pixel art w odcieniach szarości),
     zmiana {zrodlo, min, max} (retusz: ułamek zmienionych pikseli), montaz {tlo} (fotomontaż na tle z pliku),
     maska (PNG z przezroczystością), svg {minPath, minNodes, minText, noText, minKolory, minElem, bezKsztaltow}, pdf {wmm, hmm: [..], strony}, slowa [min, max]. */
(function () {
  const Z = () => window.PRAKTYKA_ZRODLA || {};
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const tekst = (b, od, dl) => String.fromCharCode.apply(null, Array.from(b.slice(od, od + dl)));
  const NAZ_FMT = { jpeg: "JPEG", png: "PNG", svg: "SVG", pdf: "PDF", gif: "GIF", bmp: "BMP", webp: "WebP", txt: "TXT", docx: "DOCX", xlsx: "XLSX (Excel)", pptx: "PPTX (PowerPoint)", csv: "CSV", html: "HTML", docxh: "DOCX zabezpieczony hasłem", xcf: "XCF (plik GIMP-a – wyeksportuj do JPEG/PNG)", inny: "nieznany format" };

  /* ---------- odczyt plików ---------- */
  function svgStat(t) {
    const d = new DOMParser().parseFromString(t, "image/svg+xml");
    if (d.querySelector("parsererror")) return { blad: "To nie jest poprawny plik SVG." };
    const n = (sel) => d.querySelectorAll(sel).length, kolory = new Set();
    d.querySelectorAll("*").forEach((e) => {
      const f = (e.getAttribute("fill") || "") + ";" + ((e.getAttribute("style") || "").match(/(?:^|;)\s*fill\s*:\s*([^;]+)/) || [, ""])[1];
      f.split(";").map((x) => x.trim().toLowerCase()).filter((x) => x && x !== "none" && !x.startsWith("url(") && x !== "inherit").forEach((x) => kolory.add(x));
    });
    let wezly = 0; d.querySelectorAll("path").forEach((p) => { wezly += ((p.getAttribute("d") || "").match(/[MmLlHhVvCcSsQqTtAaZz]/g) || []).length; });
    const ksz = n("rect") + n("circle") + n("ellipse");
    return { path: n("path"), text: n("text"), ksztalty: ksz, kolory: kolory.size, wezly, obiekty: n("path") + n("rect") + n("circle") + n("ellipse") + n("line") + n("polygon") + n("polyline") + n("text") + n("image"), viewBox: !!d.documentElement.getAttribute("viewBox") };
  }
  async function pdfStat(file) {
    const s = new TextDecoder("latin1").decode(new Uint8Array(await file.arrayBuffer()));
    const strony = (s.match(/\/Type\s*\/Page(?![s\w])/g) || []).length, m = s.match(/\/MediaBox\s*\[\s*([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s*\]/);
    const mm = (pt) => Math.round(pt * 25.4 / 72 * 10) / 10;
    return { strony, wmm: m ? mm(+m[3] - +m[1]) : null, hmm: m ? mm(+m[4] - +m[2]) : null };
  }
  const liczSlowa = (t) => (t.match(/\S+/g) || []).length;
  async function docxSlowa(file) {   // DOCX = ZIP; czytamy word/document.xml (metoda 0 lub deflate)
    const buf = await file.arrayBuffer(), v = new DataView(buf), u = new Uint8Array(buf);
    let e = -1; for (let i = buf.byteLength - 22; i >= Math.max(0, buf.byteLength - 70000); i--) if (v.getUint32(i, true) === 0x06054b50) { e = i; break; }
    if (e < 0) throw new Error("zip");
    let p = v.getUint32(e + 16, true); const ile = v.getUint16(e + 10, true);
    for (let k = 0; k < ile; k++) {
      const met = v.getUint16(p + 10, true), cs = v.getUint32(p + 20, true), nl = v.getUint16(p + 28, true), el = v.getUint16(p + 30, true), cl = v.getUint16(p + 32, true), lo = v.getUint32(p + 42, true);
      const nazwa = tekst(u, p + 46, nl);
      if (nazwa === "word/document.xml") {
        const ds = lo + 30 + v.getUint16(lo + 26, true) + v.getUint16(lo + 28, true), dane = u.slice(ds, ds + cs);
        let xml;
        if (met === 0) xml = new TextDecoder().decode(dane);
        else { const st = new Blob([dane]).stream().pipeThrough(new DecompressionStream("deflate-raw")); xml = await new Response(st).text(); }
        const t = xml.replace(/<\/w:p>/g, " ").replace(/<w:tab\/>/g, " ").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
        return liczSlowa(t);
      }
      p += 46 + nl + el + cl;
    }
    throw new Error("brak document.xml");
  }


  /* ---------- pliki pakietu Office (DOCX/XLSX/PPTX = ZIP z plikami XML) ---------- */
  async function zipWpisy(file) {
    const buf = await file.arrayBuffer(), v = new DataView(buf), u = new Uint8Array(buf);
    let e = -1; for (let i = buf.byteLength - 22; i >= Math.max(0, buf.byteLength - 70000); i--) if (v.getUint32(i, true) === 0x06054b50) { e = i; break; }
    if (e < 0) throw new Error("zip");
    let p = v.getUint32(e + 16, true); const ile = v.getUint16(e + 10, true), lista = [];
    for (let k = 0; k < ile; k++) {
      const met = v.getUint16(p + 10, true), cs = v.getUint32(p + 20, true), nl = v.getUint16(p + 28, true), el = v.getUint16(p + 30, true), cl = v.getUint16(p + 32, true), lo = v.getUint32(p + 42, true);
      lista.push({ nazwa: tekst(u, p + 46, nl), met, cs, lo }); p += 46 + nl + el + cl;
    }
    const czytaj = async (w) => {
      if (w.cs > 4e7) return "";
      const ds = w.lo + 30 + v.getUint16(w.lo + 26, true) + v.getUint16(w.lo + 28, true), dane = u.slice(ds, ds + w.cs);
      if (w.met === 0) return new TextDecoder().decode(dane);
      const st = new Blob([dane]).stream().pipeThrough(new DecompressionStream("deflate-raw")); return await new Response(st).text();
    };
    return { lista, czytaj, ma: (re) => z_ma(lista, re), ile: (re) => lista.filter((w) => re.test(w.nazwa)).length };
  }
  const z_ma = (lista, re) => lista.some((w) => re.test(w.nazwa));
  const xmlTekst = (x) => x.replace(/<\/(w|a):p>/g, " ").replace(/<(w|a):tab\/>/g, " ").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
  async function docxStat(file) {
    const z = await zipWpisy(file), wez = (nazwa) => z.lista.find((w) => w.nazwa === nazwa), czyt = async (nazwa) => { const w = wez(nazwa); return w ? await z.czytaj(w) : ""; };
    const doc = await czyt("word/document.xml"); if (!doc) throw new Error("brak document.xml");
    const stl = await czyt("word/styles.xml"), kom = await czyt("word/comments.xml");
    const uzyte = new Set([...doc.matchAll(/<w:pStyle w:val="([^"]+)"/g)].map((m) => m[1]));
    const poziomy = new Set([...uzyte].map((x) => (x.match(/^(?:heading|nag\w*?)\s*([1-9])$/i) || [])[1]).filter(Boolean));
    const wlasne = [...stl.matchAll(/<w:style [^>]*w:customStyle="1"[^>]*w:styleId="([^"]+)"/g)].map((m) => m[1]).filter((id) => uzyte.has(id)).length;
    let nagl = 0, stopka = 0, nrStr = false;
    for (const w of z.lista) {
      const hf = /^word\/(header|footer)\d*\.xml$/.exec(w.nazwa); if (!hf) continue;
      const x = await z.czytaj(w), ma = xmlTekst(x).trim().length > 0 || /PAGE/.test(x);
      if (ma) { if (hf[1] === "header") nagl++; else stopka++; } if (/instrText[^>]*>\s*PAGE|fldSimple[^>]*PAGE|w:fldChar/.test(x) && /PAGE/.test(x)) nrStr = true;
    }
    const m = doc.match(/<w:pgMar [^>]*>/), cm = (n) => { const t = m && m[0].match(new RegExp("w:" + n + '="(-?\\d+)"')); return t ? Math.round(+t[1] / 566.93 * 10) / 10 : null; };
    return {
      slowa: liczSlowa(xmlTekst(doc)), tekst: xmlTekst(doc), naglowki: poziomy.size, wlasneStyle: wlasne, stylow: uzyte.size,
      spis: /instrText[^>]*>[^<]*TOC\s*\\|fldSimple[^>]*TOC\s*\\|docPartGallery w:val="(Table of Contents|Spisy treści)/i.test(doc), naglowek: nagl, stopka, nrStr,
      lista: /<w:numPr>/.test(doc), wzor: /<m:oMath/.test(doc), komentarze: (kom.match(/<w:comment /g) || []).length, zmiany: /<w:(ins|del) /.test(doc),
      sekcje: (doc.match(/<w:sectPr/g) || []).length, tabele: (doc.match(/<w:tbl>/g) || []).length, obrazy: z.ile(/^word\/media\//), przypisy: /<w:footnoteReference/.test(doc),
      poziomo: /w:orient="landscape"/.test(doc), margL: cm("left"), margP: cm("right"), margG: cm("top"), margD: cm("bottom"), tytul: uzyte.has("Title") || uzyte.has("Tytu"),
      okladka: /docPartGallery w:val="(Cover Pages|Strony tytułowe)"/i.test(doc), zakladki: (doc.match(/<w:bookmarkStart /g) || []).length, odnosniki: /<w:hyperlink /.test(doc) || /HYPERLINK/.test(doc), podzialStr: /<w:br w:type="page"/.test(doc) || /<w:pageBreakBefore/.test(doc)
    };
  }
  async function pptxStat(file) {
    const z = await zipWpisy(file), sl = z.lista.filter((w) => /^ppt\/slides\/slide\d+\.xml$/.test(w.nazwa));
    const r = { slajdy: sl.length, przejscia: 0, animacje: 0, notatki: 0, maxSlow: 0, wideo: z.lista.filter((w) => /^ppt\/media\/.*\.(mp4|wmv|avi|mov|mpg|m4v)$/i.test(w.nazwa)).length, dzwiek: z.lista.filter((w) => /^ppt\/media\/.*\.(mp3|wav|m4a|wma)$/i.test(w.nazwa)).length, obrazy: z.lista.filter((w) => /^ppt\/media\/.*\.(png|jpe?g|gif|svg|emf|bmp|wmf)$/i.test(w.nazwa)).length, wykresy: z.ile(/^ppt\/charts\/chart\d+\.xml$/), diagramy: z.ile(/^ppt\/diagrams\/data\d+\.xml$/), tytuly: 0, motywy: z.ile(/^ppt\/theme\/theme\d+\.xml$/), tabele: 0, hiper: 0, wszystkichSlow: 0 };
    for (const w of sl) {
      const x = await z.czytaj(w), slow = (xmlTekst(x).match(/\S+/g) || []).length;
      if (/<p:transition/.test(x)) r.przejscia++; if (/<p:timing/.test(x) && /presetClass=/.test(x)) r.animacje++; if (/type="(title|ctrTitle)"/.test(x)) r.tytuly++;
      if (/<a:videoFile|<p:video/.test(x)) r.wideo++; if (/<a:tbl>/.test(x)) r.tabele++; if (/<a:hlinkClick/.test(x)) r.hiper++;
      r.maxSlow = Math.max(r.maxSlow, slow); r.wszystkichSlow += slow;
    }
    for (const w of z.lista) if (/^ppt\/notesSlides\/notesSlide\d+\.xml$/.test(w.nazwa)) { const t = xmlTekst(await z.czytaj(w)).replace(/\d+/g, "").trim(); if (t.length > 8) r.notatki++; }
    return r;
  }
  async function xlsxStat(file) {
    const z = await zipWpisy(file), arkusze = z.lista.filter((w) => /^xl\/worksheets\/sheet\d+\.xml$/.test(w.nazwa));
    const r = { arkusze: arkusze.length, formuly: 0, funkcje: [], wiersze: 0, filtr: false, sort: false, warunkowe: false, walidacja: false, scalone: false, zamrozone: false, tabele: z.ile(/^xl\/tables\/table\d+\.xml$/), wykresy: z.ile(/^xl\/charts\/chart\d+\.xml$/), przestawne: z.ile(/^xl\/pivotTables\/pivotTable\d+\.xml$/), fragmentatory: z.ile(/^xl\/slicers\/slicer\d+\.xml$/), wykresPrzest: false, pq: z.ile(/^xl\/queryTables\//) > 0, wiersze1: 0 };
    const fn = new Set();
    for (const w of arkusze) {
      const x = await z.czytaj(w); r.formuly += (x.match(/<f[ >\/]/g) || []).length; r.wiersze = Math.max(r.wiersze, (x.match(/<row /g) || []).length);
      for (const m of x.matchAll(/<f[^>]*>([^<]*)<\/f>/g)) for (const f of m[1].matchAll(/([A-Z_][A-Z0-9_.]*)\(/g)) fn.add(f[1].replace(/^_xlfn\./, "").replace(/^_xlws\./, ""));
      if (/<autoFilter/.test(x)) r.filtr = true; if (/<sortState/.test(x)) r.sort = true; if (/<conditionalFormatting/.test(x)) r.warunkowe = true; if (/<dataValidation /.test(x)) r.walidacja = true; if (/<mergeCell /.test(x)) r.scalone = true; if (/<pane [^>]*state="frozen"/.test(x)) r.zamrozone = true;
    }
    for (const w of z.lista) {
      if (/^xl\/tables\/table\d+\.xml$/.test(w.nazwa) && /autoFilter/.test(await z.czytaj(w))) r.filtr = true;
      if (/^xl\/charts\/chart\d+\.xml$/.test(w.nazwa) && /<c:pivotSource/.test(await z.czytaj(w))) r.wykresPrzest = true;
      if (/^xl\/connections\.xml$/.test(w.nazwa) && /Mashup|Query|Zapytanie/i.test(await z.czytaj(w))) r.pq = true;
      if (/^customXml\/item\d+\.xml$/.test(w.nazwa) && w.cs < 3e6 && /DataMashup/.test(await z.czytaj(w))) r.pq = true;
    }
    r.funkcje = [...fn]; return r;
  }
  async function csvStat(file) {
    const t = await file.text(), w = t.split(/\r?\n/).filter((x) => x.trim()), sep = (w[0] || "").split(";").length > (w[0] || "").split(",").length ? ";" : ",";
    return { wiersze: w.length, kolumny: (w[0] || "").split(sep).length };
  }

  async function analiza(file) {
    const b = new Uint8Array(await file.slice(0, 64).arrayBuffer()), info = { nazwa: file.name, kb: Math.round(file.size / 1024), rozmiar: file.size };
    if (b[0] === 0xff && b[1] === 0xd8) info.fmt = "jpeg";
    else if (b[0] === 0x89 && tekst(b, 1, 3) === "PNG") info.fmt = "png";
    else if (tekst(b, 0, 3) === "GIF") info.fmt = "gif";
    else if (tekst(b, 0, 2) === "BM") info.fmt = "bmp";
    else if (tekst(b, 0, 4) === "RIFF" && tekst(b, 8, 4) === "WEBP") info.fmt = "webp";
    else if (tekst(b, 0, 4) === "%PDF") info.fmt = "pdf";
    else if (tekst(b, 0, 9) === "gimp xcf ") info.fmt = "xcf";
    else if (b[0] === 0x50 && b[1] === 0x4b && /\.docx$/i.test(file.name)) info.fmt = "docx";
    else if (b[0] === 0x50 && b[1] === 0x4b && /\.xlsx$/i.test(file.name)) info.fmt = "xlsx";
    else if (b[0] === 0x50 && b[1] === 0x4b && /\.(pptx|ppsx)$/i.test(file.name)) info.fmt = "pptx";
    else if (/\.csv$/i.test(file.name)) info.fmt = "csv";
    else if (b[0] === 0xd0 && b[1] === 0xcf && b[2] === 0x11 && b[3] === 0xe0 && /\.(docx|doc)$/i.test(file.name)) info.fmt = "docxh";   // dokument Worda zabezpieczony hasłem (kontener OLE)
    else if (/\.html?$/i.test(file.name)) info.fmt = "html";
    else if (/\.txt$/i.test(file.name)) info.fmt = "txt";
    else if (/\.svg$/i.test(file.name) || /^\s*(<\?xml|<svg)/i.test(await file.slice(0, 300).text())) info.fmt = "svg";
    else info.fmt = "inny";
    if (info.fmt === "png") info.alfa = b[25] === 4 || b[25] === 6;
    if (info.fmt === "png") {   // rozdzielczość z fragmentu pHYs (piksele na metr)
      const u = new Uint8Array(await file.slice(0, 4000).arrayBuffer());
      for (let i = 8; i < u.length - 21; i++) if (u[i] === 0x70 && u[i + 1] === 0x48 && u[i + 2] === 0x59 && u[i + 3] === 0x73) { const v = new DataView(u.buffer); if (u[i + 12] === 1) info.dpi = Math.round(v.getUint32(i + 4) * 0.0254); break; }
    }
    if (info.fmt === "jpeg") { const a = new Uint8Array(await file.slice(0, 40).arrayBuffer()); if (tekst(a, 6, 4) === "JFIF" && a[13] === 1) info.dpi = (a[14] << 8) | a[15]; }
    if (["jpeg", "png", "gif", "bmp", "webp"].includes(info.fmt)) {
      try { const bmp = await createImageBitmap(file); info.w = bmp.width; info.h = bmp.height; info.bmp = bmp; } catch (e) { info.blad = "Nie mogę otworzyć tego obrazu."; }
    }
    try {
      if (info.fmt === "svg") { const t = await file.text(); info.svg = svgStat(t); if (info.svg.blad) info.blad = info.svg.blad; info.podglad = URL.createObjectURL(file); }
      if (info.fmt === "pdf") info.pdf = await pdfStat(file);
      if (info.fmt === "html") info.tekst = await czytajTxt(file);
      if (info.fmt === "txt") { info.tekst = await czytajTxt(file); info.slowa = liczSlowa(info.tekst); }
      if (info.fmt === "docx") { info.docx = await docxStat(file); info.slowa = info.docx.slowa; info.tekst = info.docx.tekst; }
      if (info.fmt === "xlsx") info.xlsx = await xlsxStat(file);
      if (info.fmt === "pptx") info.pptx = await pptxStat(file);
      if (info.fmt === "csv") info.csv = await csvStat(file);
    } catch (e) { info.blad = info.blad || "Nie mogę odczytać zawartości pliku."; }
    return info;
  }

  /* ---------- obrazy: miniatury i porównania ---------- */
  function plotno(bmp, w, h) {   // zmniejszanie stopniowo (co najwyżej 2 razy naraz) – wynik zbliżony do Lanczosa, bez aliasingu
    let src = bmp, sw = bmp.width, sh = bmp.height, c;
    while (sw / 2 > w || sh / 2 > h) {
      const nw = Math.max(w, Math.ceil(sw / 2)), nh = Math.max(h, Math.ceil(sh / 2));
      c = document.createElement("canvas"); c.width = nw; c.height = nh; const x = c.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(src, 0, 0, nw, nh);
      src = c; sw = nw; sh = nh;
    }
    c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d", { willReadFrequently: true }); x.imageSmoothingQuality = "high"; x.drawImage(src, 0, 0, w, h);
    return x;
  }
  function szare(bmp, w, h) {
    const x = plotno(bmp, w, h), d = x.getImageData(0, 0, w, h).data, g = new Float32Array(w * h);
    for (let i = 0; i < g.length; i++) g[i] = 0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2];
    return g;
  }
  const dekoduj = (t) => { const bin = atob(t), g = new Float32Array(bin.length); for (let i = 0; i < bin.length; i++) g[i] = bin.charCodeAt(i); return g; };
  function zrodloMini(nazwa) {
    const s = Z()[nazwa]; if (!s) return null;
    if (!s.g) s.g = dekoduj(s.t);
    if (s.t2 && !s.g2) s.g2 = dekoduj(s.t2);
    return s;
  }
  /* Szuka wyniku wewnątrz zdjęcia źródłowego: cały obraz (także rozciągnięty), skala 1 (samo kadrowanie) i skala „cała szerokość”.
     Zwraca { blad (średnia różnica jasności 0–255), x, y, rw, rh (fragment źródła w px), s } albo null. */
  function dopasuj(info, nazwa) {
    const src = zrodloMini(nazwa); if (!src || !info.bmp) return null;
    const f = src.tw / src.w, kand = [1, info.w / src.w].filter((s, i, a) => a.indexOf(s) === i), tw0 = src.tw, th0 = src.th;
    let best = null;
    { const g = szare(info.bmp, tw0, th0); let sum = 0; for (let i = 0; i < g.length; i++) sum += Math.abs(src.g[i] - g[i]); best = { blad: sum / g.length, x: 0, y: 0, rw: src.w, rh: src.h, s: info.w / src.w }; }
    kand.forEach((s) => {
      const rw = info.w / s, rh = info.h / s;
      if (rw > src.w + 2 || rh > src.h + 2) return;
      const tw = Math.max(6, Math.min(tw0, Math.round(rw * f))), th = Math.max(6, Math.min(th0, Math.round(rh * f))), g = szare(info.bmp, tw, th);
      for (let dy = 0; dy <= th0 - th; dy++) for (let dx = 0; dx <= tw0 - tw; dx++) {
        let sum = 0; for (let y = 0; y < th; y++) { const a = (dy + y) * tw0 + dx, b = y * tw; for (let x = 0; x < tw; x++) sum += Math.abs(src.g[a + x] - g[b + x]); }
        const e = sum / (tw * th);
        if (!best || e < best.blad) best = { blad: e, x: dx / f, y: dy / f, rw, rh, s };
      }
    });
    return best;
  }
  function maskaStat(bmp, src) {
    const tw = src.tw, th = src.th, x = plotno(bmp, tw, th), d = x.getImageData(0, 0, tw, th).data; let wid = 0, sum = 0;
    for (let i = 0; i < tw * th; i++) if (d[i * 4 + 3] > 200) { wid++; sum += Math.abs(src.g[i] - (0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2])); }
    return { widoczne: wid / (tw * th), ukryte: 1 - wid / (tw * th), blad: wid ? sum / wid : 999 };
  }
  /* Statystyka kolorów (rysunek / tło): udział dominującego koloru i liczba istotnych kolorów (16 poziomów na kanał) */
  function kolorStat(bmp) {
    const x = plotno(bmp, 64, 64), d = x.getImageData(0, 0, 64, 64).data, h = new Map();
    for (let i = 0; i < 4096; i++) { const k = (d[i * 4] >> 4) * 256 + (d[i * 4 + 1] >> 4) * 16 + (d[i * 4 + 2] >> 4); h.set(k, (h.get(k) || 0) + 1); }
    let best = 0, bk = 0, ist = 0; h.forEach((v, k) => { if (v > best) { best = v; bk = k; } if (v >= 41) ist++; });
    return { tlo: best / 4096, r: (bk >> 8) * 16 + 8, g: ((bk >> 4) & 15) * 16 + 8, b: (bk & 15) * 16 + 8, istotne: ist };
  }
  /* porównanie z miniaturą źródła po przeskalowaniu na jej wymiary: udział pikseli „takich samych” i średnia różnica */
  function zgodnosc(bmp, nazwa, prog) {
    const src = zrodloMini(nazwa), g = szare(bmp, src.tw, src.th); let ten = 0, sum = 0, z25 = 0, z40 = 0, z60 = 0;
    for (let i = 0; i < g.length; i++) { const dd = Math.abs(src.g[i] - g[i]); sum += dd; if (dd < prog) ten++; if (dd > 25) z25++; if (dd > 40) z40++; if (dd > 60) z60++; }
    return { ten: ten / g.length, blad: sum / g.length, z25: z25 / g.length, z40: z40 / g.length, z60: z60 / g.length };
  }

  const POZ = { "srodek": [[.3, .7], [.3, .7]], "lewy-dol": [[0, .4], [.55, 1]], "prawy-dol": [[.6, 1], [.55, 1]], "lewy-gora": [[0, .4], [0, .45]], "prawy-gora": [[.6, 1], [0, .45]] };
  const NAZWA_POZ = { "rog": "w jednym z rogów kadru", "srodek": "na środku kadru", "lewy-dol": "w lewym dolnym rogu kadru", "prawy-dol": "w prawym dolnym rogu kadru", "lewy-gora": "w lewym górnym rogu kadru", "prawy-gora": "w prawym górnym rogu kadru" };

  /* Opis wymagań dla plików Office (do ramki „Co ma zawierać Twój wynik”) */
  function opisOffice(sp) {
    const o = [], d = sp.docx, p = sp.pptx, x = sp.xlsx, c = sp.csv;
    if (d) {
      if (d.okladka) o.push("Strona tytułowa z galerii (<b>Wstawianie → Strona tytułowa</b>)"); if (d.naglowki) o.push(`Style nagłówków: co najmniej <b>${d.naglowki}</b> ${d.naglowki === 1 ? "poziom" : "poziomy"}`);
      if (d.tytul) o.push("Tytuł w stylu <b>Tytuł</b>"); if (d.wlasneStyle) o.push("<b>Własny styl</b> użyty w dokumencie"); if (d.spis) o.push("Automatyczny <b>spis treści</b>");
      if (d.naglowek) o.push("<b>Nagłówek</b> strony z tekstem"); if (d.stopka) o.push("<b>Stopka</b> strony"); if (d.nrStr) o.push("Automatyczny <b>numer strony</b>");
      if (d.lista) o.push("Lista <b>numerowana</b> (automatyczna)"); if (d.wzor) o.push("Wzór wstawiony narzędziem <b>Równanie</b>"); if (d.komentarze) o.push(`Co najmniej <b>${d.komentarze}</b> komentarze`);
      if (d.zmiany) o.push("<b>Śledzone zmiany</b>"); if (d.sekcje) o.push(`Co najmniej <b>${d.sekcje}</b> sekcje`); if (d.tabela) o.push("<b>Tabela</b>"); if (d.obraz) o.push("<b>Obraz</b>");
      if (d.przypis) o.push("<b>Przypis</b> dolny"); if (d.poziomo) o.push("Strona w układzie <b>poziomym</b>"); if (d.margines) o.push(`Marginesy lewy i prawy ok. <b>${d.margines} cm</b>`); if (d.podzial) o.push("<b>Podział strony</b>"); if (d.hiper) o.push("<b>Hiperłącze</b>");
    }
    if (p) {
      if (p.slajdy) o.push(`<b>${p.slajdy[0]}–${p.slajdy[1]}</b> slajdów`); if (p.tytuly) o.push("Tytuł na każdym slajdzie (układ z polem tytułu)"); if (p.maxSlow) o.push(`Najwyżej <b>${p.maxSlow}</b> słów na slajdzie`);
      if (p.przejscia) o.push(`<b>Przejścia</b> na co najmniej ${p.przejscia} slajdach`); if (p.animacje) o.push(`<b>Animacje</b> na co najmniej ${p.animacje} slajdach`); if (p.notatki) o.push(`<b>Notatki prelegenta</b> na co najmniej ${p.notatki} slajdach`);
      if (p.wideo) o.push("<b>Film</b> na slajdzie"); if (p.obrazy) o.push(`Co najmniej <b>${p.obrazy}</b> ${p.obrazy === 1 ? "obraz" : "obrazy"}`); if (p.wykres) o.push("<b>Wykres</b>"); if (p.diagram) o.push("<b>Diagram</b> (SmartArt)"); if (p.tabela) o.push("<b>Tabela</b> na slajdzie");
    }
    if (x) {
      if (x.formuly) o.push(`Co najmniej <b>${x.formuly}</b> formuł (nie wpisane wyniki)`); (x.funkcje || []).forEach((f) => o.push(`Funkcja <b>${f[0]}</b>`)); if (x.arkusze) o.push(`Co najmniej <b>${x.arkusze}</b> arkusze`);
      if (x.wiersze) o.push(`Dane: co najmniej <b>${x.wiersze}</b> wierszy`); if (x.wykres) o.push(`Co najmniej <b>${x.wykres}</b> ${x.wykres === 1 ? "wykres" : "wykresy"}`); if (x.przestawna) o.push(`<b>Tabela przestawna</b> (${x.przestawna})`);
      if (x.wykresPrzest) o.push("<b>Wykres przestawny</b>"); if (x.fragmentator) o.push("<b>Fragmentator</b>"); if (x.tabela) o.push("Dane jako <b>tabela</b> (Ctrl + T)"); if (x.filtr) o.push("Włączony <b>filtr</b>");
      if (x.sort) o.push("Dane <b>posortowane</b>"); if (x.warunkowe) o.push("<b>Formatowanie warunkowe</b>"); if (x.pq) o.push("Dane wczytane przez <b>Power Query</b>");
    }
    if (c) { if (c.wiersze) o.push(`Co najmniej <b>${c.wiersze}</b> wierszy`); if (c.kolumny) o.push(`Co najmniej <b>${c.kolumny}</b> kolumny`); }
    return o;
  }
  /* ---------- treść notatki: bełkot, przepisane polecenie, temat (same słowa można było zaliczyć dowolnymi wyrazami) ---------- */
  async function czytajTxt(file) {   // Notatnik zapisuje UTF-8 albo (starsze) Windows-1250
    const b = new Uint8Array(await file.arrayBuffer());
    if (b[0] === 0xff && b[1] === 0xfe) return new TextDecoder("utf-16le").decode(b);
    const t = new TextDecoder("utf-8").decode(b);
    return t.includes("\ufffd") ? new TextDecoder("windows-1250").decode(b) : t;
  }
  const bezOgonkow = (t) => String(t || "").toLowerCase().replace(/ł/g, "l").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const wyrazy = (t) => bezOgonkow(t).match(/[a-z]+/g) || [];
  const SPOJNIKI = new Set("i w we z ze na do o u a to sie nie ze jest sa dla po od za przez przy lub albo oraz jak co czy ktory ktora ktore ale bo gdy kiedy aby zeby by moze mozna tez takze np m in jej jego ich ten ta te tym tego tej bardzo tylko juz jeszcze pod nad bez moj moja swoj swoja".split(" "));
  const OGOLNE = new Set("notat zapis wgraj plik pliku docx napis opisz podaj kazdy przyk ktore ktory nastep haslo hasel prywa danyc zrob twoje swoje wpisz wymie krotk zdani punkt slowa zadan cwicz stron inter strona nauczy odpow wynik wlasn dlacz".split(" ").map((x) => x.slice(0, 5)));
  const rdzenie = (t) => new Set(wyrazy(t).filter((w) => w.length >= 5).map((w) => w.slice(0, 5)).filter((r) => !OGOLNE.has(r)));
  function sprawdzTresc(tekst, zadanie) {
    const w = wyrazy(tekst), n = w.length || 1;
    const rozne = new Set(w).size / n, zSamogloska = w.filter((x) => x.length <= 22 && (x.length < 2 || /[aeiouy]/.test(x))).length / n, spoj = w.filter((x) => SPOJNIKI.has(x)).length / n;
    const sensowna = w.length > 0 && rozne >= 0.35 && zSamogloska >= 0.85 && spoj >= 0.05 && !/(.)\1{4,}/.test(bezOgonkow(tekst));
    const piatki = (x) => { const o = []; for (let i = 0; i + 5 <= x.length; i++) o.push(x.slice(i, i + 5).join(" ")); return o; };
    const zZadania = new Set(piatki(wyrazy(zadanie))), moje = piatki(w);
    const wlasna = moje.length < 4 || moje.filter((x) => zZadania.has(x)).length / moje.length < 0.5;
    const temat = rdzenie(zadanie), trafione = [...rdzenie(tekst)].filter((r) => temat.has(r)).length;
    return { sensowna, wlasna, naTemat: !temat.size || trafione >= Math.min(temat.size < 5 ? 1 : 2, temat.size) };
  }

  /* ---------- kontrola: lista punktów [{ok, t, sz, klucz}] ---------- */
  function kontrola(spec, info, refs) {
    const L = [], dod = (ok, t, sz, klucz, tryw) => L.push({ ok: !!ok, t, sz: sz || "", klucz: !!klucz, tryw: !!tryw });   // tryw: warunek oczywisty (format, „coś narysowano”) – sam nie daje punktów
    if (info.blad) { dod(false, "Otwarcie pliku", info.blad); return L; }
    if (spec.fmt) dod(spec.fmt.includes(info.fmt), `Format: ${spec.fmt.map((x) => NAZ_FMT[x]).join(" lub ")}`, spec.fmt.includes(info.fmt) ? "" : `Wgrany plik to ${NAZ_FMT[info.fmt] || info.fmt}.`, spec.fmt.length === 1, spec.fmt.length > 1);   // jeden wymagany format = klucz (zły format to 0%); format do wyboru – warunek oczywisty
    if (info.w) {
      const src = spec.zrodlo ? zrodloMini(spec.zrodlo) : null;
      if (spec.w) dod(info.w === spec.w, `Szerokość ${spec.w} px`, `Masz ${info.w} px.`);
      if (spec.h) dod(info.h === spec.h, `Wysokość ${spec.h} px`, `Masz ${info.h} px.`);
      if (spec.minW) dod(info.w >= spec.minW && info.h >= (spec.minH || 0), `Wymiary co najmniej ${spec.minW} × ${spec.minH || 1} px`, `Masz ${info.w} × ${info.h} px.`);
      if (spec.takSamo != null) {
        const r = refs && refs[spec.takSamo];
        if (!r || !r.w) dod(false, "Te same wymiary co w pierwszym pliku (to ten sam obraz)", "Najpierw wgraj pierwszy plik.");
        else dod(r.w === info.w && r.h === info.h, "Te same wymiary co w pierwszym pliku (to ten sam obraz)", `Pierwszy plik: ${r.w} × ${r.h} px, ten: ${info.w} × ${info.h} px.`);
      }
      if (spec.proporcje && src) {
        const p = info.w / info.h, p0 = src.w / src.h, ok = Math.abs(p / p0 - 1) < 0.01;
        dod(ok, "Proporcje zachowane (obraz nie jest rozciągnięty)", ok ? "" : `Oryginał: ${p0.toFixed(2)} : 1, Twój: ${p.toFixed(2)} : 1. Zapnij łańcuch przy wymiarach.`);
      }
      if (spec.rel) {   // wymiary względem pliku z ćwiczeń: szerokość i wysokość jako ułamek źródła (np. h: 0.5 = połowa wysokości)
        const s0 = zrodloMini(spec.rel.zrodlo), tol = spec.rel.tol || 0.1;
        if (spec.rel.w != null) { const ok = Math.abs(info.w / s0.w - spec.rel.w) <= tol * spec.rel.w; dod(ok, spec.rel.etW || `Szerokość ${spec.rel.w === 1 ? "jak w oryginale" : "ok. " + Math.round(spec.rel.w * 100) + "% oryginału"} (${s0.w} px)`, ok ? "" : `Masz ${info.w} px, oryginał ma ${s0.w} px.`); }
        if (spec.rel.h != null) { const ok = Math.abs(info.h / s0.h - spec.rel.h) <= tol * spec.rel.h; dod(ok, spec.rel.etH || `Wysokość ok. ${Math.round(spec.rel.h * 100)}% oryginału (${Math.round(s0.h * spec.rel.h)} px)`, ok ? "" : `Masz ${info.h} px, oryginał ma ${s0.h} px.`, true); }
      }
      if (spec.ratio) {   // proporcje obrazu szerokość : wysokość w przedziale [min, max]
        const p = info.w / info.h, ok = p >= spec.ratio[0] && p <= spec.ratio[1];
        dod(ok, spec.ratioEt || `Proporcje obrazu mieszczą się w przedziale ${spec.ratio[0]}–${spec.ratio[1]} (szerokość : wysokość)`, ok ? "" : `Masz ${p.toFixed(2)} : 1.`, true);
      }
      if (spec.zrodlo && src && !spec.maska && !spec.zmiana && !spec.montaz) {
        const m = info.dopasowanie = dopasuj(info, spec.zrodlo), ok = !!m && m.blad < 16 && !(info.w === src.w && info.h === src.h);
        dod(ok, `To zdjęcie ${spec.zrodlo} po Twojej obróbce`, ok ? "" : (info.w === src.w && info.h === src.h ? "Rozmiar jest taki sam jak oryginału – nic nie zmieniłeś." : "Nie widzę tu zdjęcia z pliku do ćwiczeń. Pracuj na pobranym pliku."), true);
        if (ok && spec.obiekt && spec.cel) {
          const rx = (spec.obiekt.x * src.w - m.x) / m.rw, ry = (spec.obiekt.y * src.h - m.y) / m.rh, kt = (c) => { const [px, py] = POZ[c]; return rx >= px[0] && rx <= px[1] && ry >= py[0] && ry <= py[1]; };
          const w = spec.cel === "rog" ? ["lewy-dol", "prawy-dol", "lewy-gora", "prawy-gora"].some(kt) : kt(spec.cel);
          dod(w, `${spec.obiekt.nazwa || "Obiekt"} ${NAZWA_POZ[spec.cel]}`, w ? "" : (rx < 0 || rx > 1 || ry < 0 || ry > 1 ? `${spec.obiekt.nazwa || "Obiekt"} wypadł poza kadr.` : "Przesuń ramkę kadrowania, żeby obiekt był w innym miejscu."));
        }
      }
      if (spec.maska && src) {
        dod(info.fmt === "png" && info.alfa, "PNG z przezroczystością (ukryte części są przezroczyste)", info.fmt !== "png" ? "Eksportuj jako PNG – JPEG nie przechowuje przezroczystości." : "Plik PNG nie ma kanału alfa. Dodaj kanał alfa (Warstwa › Przezroczystość › Dodaj kanał alfa) przed nałożeniem maski.", true);
        dod(Math.abs(info.w / info.h / (src.w / src.h) - 1) < 0.01, "Proporcje jak w oryginale", `Oryginał: ${src.w} × ${src.h} px.`);
        const m = info.maska = maskaStat(info.bmp, src);
        dod(m.ukryte >= 0.1 && m.ukryte <= 0.9, "Maska ukrywa część obrazu, a część odkrywa", m.ukryte < 0.1 ? "Prawie nic nie jest ukryte – maska powinna zasłaniać większość obrazu." : "Prawie wszystko jest ukryte – odkryj jakiś fragment.", true);
        dod(m.blad < 16 && m.widoczne > 0, `To zdjęcie ${spec.zrodlo} (odkryty fragment pasuje do oryginału)`, "Odkryty fragment nie pasuje do pobranego pliku.", true);
      }
      if (spec.zmiana) {   // retusz: te same wymiary co źródło, obraz nadal ten sam, ale w niewielkiej części zmieniony
        const zr = spec.zmiana.zrodlo, s2 = zrodloMini(zr);
        dod(info.w === s2.w && info.h === s2.h, `Te same wymiary co oryginał (${s2.w} × ${s2.h} px)`, `Masz ${info.w} × ${info.h} px. Retusz nie powinien zmieniać rozmiaru.`);
        if (s2.g2) {
          const g = szare(info.bmp, s2.tw2, s2.th2); let zm = 0, sum = 0;
          for (let i = 0; i < g.length; i++) { const dd = Math.abs(s2.g2[i] - g[i]); sum += dd; if (dd > 28) zm++; }
          const u = zm / g.length, mn = spec.zmiana.min, mx = spec.zmiana.max;
          info.zmiana = u;
          dod(sum / g.length < 14, `To zdjęcie ${zr} po Twojej obróbce`, "Nie widzę tu zdjęcia z pliku do ćwiczeń.", true);
          dod(u >= mn, "Retusz wprowadził widoczne zmiany", "Zdjęcie jest prawie identyczne z oryginałem – nic nie poprawiłeś (bez retuszu ta część to 0%).", true);
          dod(u <= mx, "Poza poprawianym miejscem zdjęcie jest nietknięte", "Zmieniłeś zbyt duży obszar zdjęcia.", true);
        }
      }
      if (spec.montaz) {   // fotomontaż: tło z jednego pliku, na nim coś dodanego
        const tl = spec.montaz.tlo, s2 = zrodloMini(tl), asp = Math.abs(info.w / info.h / (s2.w / s2.h) - 1) < 0.04;
        dod(asp, `Proporcje obrazu jak w tle (${tl})`, `Oczekiwane ok. ${(s2.w / s2.h).toFixed(2)} : 1, masz ${(info.w / info.h).toFixed(2)} : 1.`);
        const z = zgodnosc(info.bmp, tl, 14); info.montaz = z;
        dod(z.ten >= 0.35, `To zdjęcie ${tl} jest tłem Twojego fotomontażu`, "Nie rozpoznaję tła z pliku do ćwiczeń.", true);
        dod(z.ten <= 0.95 || z.z25 >= 0.008, "Na tle coś zostało dodane", "Obraz jest nie do odróżnienia od tła – dodaj drugie zdjęcie jako warstwę (bez montażu ta część to 0%).", true);
      }
      if (spec.szarosci && info.bmp) {   // pixel art: tylko odcienie szarości, co najmniej N różnych
        const x = plotno(info.bmp, 64, 64), d = x.getImageData(0, 0, 64, 64).data, lv = new Map(); let neutr = 0;
        for (let i = 0; i < 4096; i++) { const r = d[i * 4], g = d[i * 4 + 1], bb = d[i * 4 + 2]; if (Math.abs(r - g) <= 14 && Math.abs(g - bb) <= 14) neutr++; lv.set(r >> 4, (lv.get(r >> 4) || 0) + 1); }
        let ile = 0; lv.forEach((v) => { if (v >= 41) ile++; });
        info.szarosci = { neutr: neutr / 4096, ile };
        dod(neutr / 4096 >= 0.97, "Obraz jest czarno-biały (tylko odcienie szarości)", "Są kolory – użyj tylko szarości od białej do czarnej.", true);
        dod(ile >= spec.szarosci.min, `Co najmniej ${spec.szarosci.min} różne odcienie szarości`, `Widzę ${ile}.`);
      }
      if (spec.niepusty || spec.tloRysunek) {
        const k = info.kolory = kolorStat(info.bmp);
        if (spec.niepusty) dod(k.istotne >= 2, "Na obrazie jest rysunek (co najmniej dwa kolory)", "Obraz wygląda na pusty.", false, true);
        if (spec.tloRysunek) {
          const biale = k.r > 235 && k.g > 235 && k.b > 235;
          dod(!biale && k.tlo >= 0.25, "Tło wypełnione kolorem (nie białe)", biale ? "Tło jest białe – wypełnij je innym kolorem." : "Nie widzę jednolitego tła.");
          dod(k.tlo <= 0.985 && k.istotne >= 2, "Na tle narysowano coś pędzlem", "Nie widzę rysunku na tle.");
        }
      }
    }
    if (spec.svg && info.svg && !info.svg.blad) {
      const q = spec.svg, s = info.svg;
      if (q.minPath) dod(s.path >= q.minPath, `Co najmniej ${q.minPath} ścieżek (narzędzie Pióro)`, `Masz ${s.path}.`);
      if (q.minNodes) dod(s.wezly >= q.minNodes, `Ścieżki mają co najmniej ${q.minNodes} węzłów/segmentów`, `Masz ${s.wezly}.`);
      if (q.noText) dod(s.text === 0, "Bez tekstu (bez narzędzia Tekst)", `W pliku są elementy tekstowe: ${s.text}.`);
      if (q.minText) dod(s.text >= q.minText, `Co najmniej ${q.minText} ${q.minText === 1 ? "napis" : "napisy"} (narzędzie Tekst)`, `Masz ${s.text}.`);
      if (q.bezKsztaltow) dod(s.ksztalty === 0, "Bez gotowych kształtów (prostokąt, koło) – tylko Pióro", `W pliku są gotowe kształty: ${s.ksztalty}.`);
      if (q.minKolory) dod(s.kolory >= q.minKolory, `Co najmniej ${q.minKolory} różnych kolorów wypełnienia`, `Masz ${s.kolory}.`);
      if (q.minElem) dod(s.obiekty >= q.minElem, `Co najmniej ${q.minElem} obiektów w rysunku`, `Masz ${s.obiekty}.`);
    }
    if (spec.pdf && info.pdf) {
      const q = spec.pdf, p = info.pdf;
      if (q.wmm && p.wmm != null) {
        const okw = Math.abs(p.wmm - q.wmm) <= 1.5, hs = [].concat(q.hmm);
        dod(okw && hs.some((h) => Math.abs(p.hmm - h) <= 1.5), `Wymiary strony ok. ${q.wmm} × ${hs.join(" lub ")} mm (z 3 mm spadu)`, `Masz ${p.wmm} × ${p.hmm} mm.`);
      }
      if (q.strony) dod(p.strony >= q.strony, `Co najmniej ${q.strony} ${q.strony === 1 ? "strona" : "strony"} w PDF`, `Masz ${p.strony}.`);
    }

    if (spec.docx && info.docx) {
      const q = spec.docx, d = info.docx;
      if (q.naglowki) dod(d.naglowki >= q.naglowki, `Style nagłówków: co najmniej ${q.naglowki} ${q.naglowki === 1 ? "poziom" : "poziomy"} (Nagłówek 1, 2…)`, `Masz ${d.naglowki}. Nadaj tytułom części styl „Nagłówek 1”, a podrozdziałom „Nagłówek 2” z galerii stylów.`);
      if (q.wlasneStyle) dod(d.wlasneStyle >= q.wlasneStyle, `Własny styl (np. „Tekst główny”) użyty w dokumencie`, "Utwórz własny styl (Style → Utwórz styl) i nadaj go akapitom.");
      if (q.spis) dod(d.spis, "Automatyczny spis treści", "Nie widzę spisu treści. Wstaw go: Odwołania → Spis treści (muszą być style nagłówków).");
      if (q.naglowek) dod(d.naglowek > 0, "Nagłówek strony z tekstem", "Dodaj nagłówek strony (Wstawianie → Nagłówek) i wpisz tekst.");
      if (q.stopka) dod(d.stopka > 0, "Stopka strony", "Dodaj stopkę (Wstawianie → Stopka).");
      if (q.nrStr) dod(d.nrStr, "Automatyczna numeracja stron", "Wstaw numer strony: Wstawianie → Numer strony (pole PAGE, nie wpisany ręcznie).");
      if (q.lista) dod(d.lista, "Lista numerowana lub wielopoziomowa", "Użyj automatycznej numeracji (Narzędzia główne → Numerowanie), nie wpisuj numerów ręcznie.");
      if (q.wzor) dod(d.wzor, "Wyrażenie matematyczne (Wstawianie → Równanie)", "Wstaw wzór narzędziem Równanie, nie zwykłym tekstem.");
      if (q.komentarze) dod(d.komentarze >= q.komentarze, `Co najmniej ${q.komentarze} komentarze (Recenzja → Nowy komentarz)`, `Masz ${d.komentarze}.`);
      if (q.zmiany) dod(d.zmiany, "Zmiany śledzone (Recenzja → Śledź zmiany)", "Włącz śledzenie zmian przed edycją.");
      if (q.sekcje) dod(d.sekcje >= q.sekcje, `Co najmniej ${q.sekcje} sekcje (podział sekcji)`, `Masz ${d.sekcje}. Wstaw podział sekcji: Układ → Podziały → Następna strona.`);
      if (q.tabela) dod(d.tabele > 0, "Tabela w dokumencie", "Wstaw tabelę (Wstawianie → Tabela).");
      if (q.obraz) dod(d.obrazy > 0, "Obraz w dokumencie", "Wstaw obraz (Wstawianie → Obrazy).");
      if (q.przypis) dod(d.przypisy, "Przypis dolny", "Dodaj przypis (Odwołania → Wstaw przypis dolny).");
      if (q.poziomo) dod(d.poziomo, "Orientacja pozioma strony", "Zmień orientację: Układ → Orientacja → Pozioma.");
      if (q.margines && d.margL != null) dod(Math.abs(d.margL - q.margines) <= 0.3 && Math.abs(d.margP - q.margines) <= 0.3, `Marginesy lewy i prawy ok. ${q.margines} cm`, `Masz ${d.margL} i ${d.margP} cm.`);
      if (q.tytul) dod(d.tytul || d.naglowki > 0, "Tytuł dokumentu w stylu „Tytuł”", "Nadaj tytułowi styl „Tytuł”.");
      if (q.okladka) dod(d.okladka, "Strona tytułowa wstawiona z galerii (Wstawianie → Strona tytułowa)", "Wstaw gotową stronę tytułową: Wstawianie → Strona tytułowa.");
      if (q.podzial) dod(d.podzialStr || d.sekcje > 1, "Podział strony (np. strona tytułowa osobno)", "Wstaw podział strony: Ctrl + Enter.");
      if (q.hiper) dod(d.odnosniki, "Hiperłącze w dokumencie", "Wstaw łącze (Ctrl + K).");
    }
    if (spec.pptx && info.pptx) {
      const q = spec.pptx, d = info.pptx;
      if (q.slajdy) dod(d.slajdy >= q.slajdy[0] && d.slajdy <= q.slajdy[1], `Liczba slajdów ${q.slajdy[0]}–${q.slajdy[1]}`, `Masz ${d.slajdy}.`);
      if (q.tytuly) dod(d.tytuly >= Math.max(1, d.slajdy - 1), "Każdy slajd ma tytuł (układ z polem tytułu)", `Tytuł ma ${d.tytuly} z ${d.slajdy} slajdów. Użyj układów z polem tytułu, nie zwykłych pól tekstowych.`);
      if (q.maxSlow) dod(d.maxSlow <= q.maxSlow, `Na slajdzie najwyżej ${q.maxSlow} słów`, `Najwięcej słów na jednym slajdzie: ${d.maxSlow}. Skróć do haseł.`);
      if (q.przejscia) dod(d.przejscia >= q.przejscia, `Przejścia między slajdami (co najmniej ${q.przejscia})`, `Masz ${d.przejscia}. Przejścia → wybierz efekt.`);
      if (q.animacje) dod(d.animacje >= q.animacje, `Animacje obiektów na co najmniej ${q.animacje} slajdach`, `Masz ${d.animacje}. Animacje → Dodaj animację.`);
      if (q.notatki) dod(d.notatki >= q.notatki, `Notatki prelegenta na co najmniej ${q.notatki} slajdach`, `Masz ${d.notatki}. Widok → Notatki.`);
      if (q.wideo) dod(d.wideo > 0, "Film lub nagranie na slajdzie", "Wstaw wideo: Wstawianie → Wideo.");
      if (q.obrazy) dod(d.obrazy >= q.obrazy, `Co najmniej ${q.obrazy} ${q.obrazy === 1 ? "obraz" : "obrazy"} w prezentacji`, `Masz ${d.obrazy}.`);
      if (q.wykres) dod(d.wykresy > 0, "Wykres w prezentacji", "Wstaw wykres: Wstawianie → Wykres.");
      if (q.diagram) dod(d.diagramy > 0, "Diagram SmartArt", "Wstaw diagram: Wstawianie → SmartArt.");
      if (q.tabela) dod(d.tabele > 0, "Tabela na slajdzie", "Wstaw tabelę: Wstawianie → Tabela.");
    }
    if (spec.xlsx && info.xlsx) {
      const q = spec.xlsx, d = info.xlsx, f = d.funkcje.map((x) => x.toUpperCase());
      if (q.formuly) dod(d.formuly >= q.formuly, `Co najmniej ${q.formuly} ${q.formuly === 1 ? "formuła" : "formuły"} (nie wpisane wyniki)`, `Masz ${d.formuly}. Wpisuj znak = i funkcję, nie wynik.`);
      if (q.funkcje) for (const [etyk, ang] of q.funkcje) dod([].concat(ang).some((a) => f.includes(a)), `Użyta funkcja ${etyk}`, `Nie widzę funkcji ${etyk} w żadnej formule.`);
      if (q.arkusze) dod(d.arkusze >= q.arkusze, `Co najmniej ${q.arkusze} arkusze`, `Masz ${d.arkusze}.`);
      if (q.wiersze) dod(d.wiersze >= q.wiersze, `Dane: co najmniej ${q.wiersze} wierszy`, `Masz ${d.wiersze}.`);
      if (q.wykres) dod(d.wykresy >= q.wykres, `Co najmniej ${q.wykres} ${q.wykres === 1 ? "wykres" : "wykresy"}`, `Masz ${d.wykresy}. Wstawianie → Wykres.`);
      if (q.przestawna) dod(d.przestawne >= q.przestawna, `Tabela przestawna (${q.przestawna})`, `Masz ${d.przestawne}. Wstawianie → Tabela przestawna.`);
      if (q.wykresPrzest) dod(d.wykresPrzest, "Wykres przestawny", "Zaznacz tabelę przestawną i wstaw wykres: Analiza tabeli przestawnej → Wykres przestawny.");
      if (q.fragmentator) dod(d.fragmentatory > 0, "Fragmentator", "Wstawianie → Fragmentator.");
      if (q.tabela) dod(d.tabele > 0, "Dane sformatowane jako tabela (Ctrl + T)", "Zaznacz dane i naciśnij Ctrl + T.");
      if (q.filtr) dod(d.filtr, "Włączony filtr", "Włącz filtrowanie: Dane → Filtr.");
      if (q.sort) dod(d.sort || d.tabele > 0, "Dane posortowane (Dane → Sortuj)", "Użyj polecenia Sortuj, nie przepisuj ręcznie.");
      if (q.warunkowe) dod(d.warunkowe, "Formatowanie warunkowe", "Narzędzia główne → Formatowanie warunkowe.");
      if (q.pq) dod(d.pq, "Dane wczytane przez Power Query (Dane → Pobierz dane)", "Wczytaj dane przez Dane → Pobierz dane, nie kopiuj ich.");
    }
    if (spec.csv && info.csv) {
      const q = spec.csv;
      if (q.wiersze) dod(info.csv.wiersze >= q.wiersze, `Co najmniej ${q.wiersze} wierszy danych`, `Masz ${info.csv.wiersze}.`);
      if (q.kolumny) dod(info.csv.kolumny >= q.kolumny, `Co najmniej ${q.kolumny} kolumny`, `Masz ${info.csv.kolumny}.`);
    }
    if (spec.slowa && info.slowa != null) dod(info.slowa >= spec.slowa[0] && info.slowa <= spec.slowa[1], `Liczba słów ${spec.slowa[0]}–${spec.slowa[1]}`, `Masz ${info.slowa} słów.`);
    if (spec.slowa && !spec.docx && spec.zadanie && info.tekst != null) {   // zwykła notatka (nie ćwiczenie z formatowania dokumentu)
      const s = sprawdzTresc(info.tekst, spec.zadanie);
      L.push({ ok: s.sensowna, klucz: true, tryw: true, t: "Tekst napisany zdaniami lub punktami (nie przypadkowe wyrazy)", sz: s.sensowna ? "" : "Napisz notatkę normalnymi zdaniami po polsku." });
      L.push({ ok: s.wlasna, klucz: true, tryw: true, t: "Własne słowa (nie przepisane polecenie)", sz: s.wlasna ? "" : "Większość tekstu to treść zadania. Napisz odpowiedź własnymi słowami." });
      dod(s.naTemat, "Notatka dotyczy tematu zadania", "Nie widzę w tekście niczego z tematu. Odnieś się do tego, o co pyta polecenie.");
    }
    if (spec.html && info.fmt === "html") {   // strona z Notatnika++: czy pokazuje obrazek z tego samego folderu (nazwa = nazwa pliku z części spec.html.obraz)
      const d = new DOMParser().parseFromString(info.tekst || "", "text/html"), img = refs && refs[spec.html.obraz], imgs = [...d.querySelectorAll("img")];
      const nazwaZ = (s) => { try { return decodeURIComponent(s); } catch (e) { return s; } }, src = imgs.map((e) => e.getAttribute("src") || "");
      dod(/<meta[^>]+charset\s*=\s*["']?utf-8/i.test(info.tekst), "W head jest <code>&lt;meta charset=\"UTF-8\"&gt;</code> (polskie znaki)", "");
      dod(d.title.trim().length >= 3, "Strona ma tytuł <code>&lt;title&gt;</code>", "");
      dod(!!d.querySelector("h1") && d.querySelector("h1").textContent.trim().length >= 3, "Jest nagłówek <code>&lt;h1&gt;</code> z tekstem", "");
      if (!img) dod(false, "Obrazek w src to Twój plik ze zdjęciem", "Najpierw wgraj zdjęcie (pierwsze pole).");
      else {
        const ok = src.some((s) => nazwaZ(s) === img.nazwa), sciezka = src.some((s) => /^[a-z]:|^file:|[\\\/]/i.test(s));
        dod(ok, "W <code>src</code> jest sama nazwa Twojego pliku ze zdjęciem", ok ? "" : !src.length ? "Nie ma znacznika &lt;img&gt;." : sciezka ? "W src jest ścieżka do folderu – zostaw samą nazwę pliku (zdjęcie ma leżeć obok strony)." : `W src masz „${esc(src[0])}”, a plik nazywa się „${esc(img.nazwa)}” (wielkość liter i końcówka też się liczą).`);
      }
      dod(imgs.some((e) => (e.getAttribute("alt") || "").trim().length >= 3), "Obrazek ma opis <code>alt</code>", "");
    }
    if (spec.maxKB) dod(info.kb <= spec.maxKB, `Rozmiar pliku do ${spec.maxKB} KB`, `Plik waży ${info.kb} KB. Zmniejsz jakość eksportu.`);
    if (spec.dpi && info.dpi) dod(Math.abs(info.dpi - spec.dpi) <= 1, `Rozdzielczość ${spec.dpi} DPI`, `Masz ${info.dpi} DPI.`);
    return L;
  }
  /* Ocena częściowa 0–1 (bramka: gdy zdjęcie nie pasuje do źródła, część = 0) */
  function ocenaCzesci(lista) {
    if (!lista || !lista.length) return 0; if (lista.some((x) => x.klucz && !x.ok)) return 0;
    const wlasc = lista.filter((x) => !x.tryw);   // punkty dają tylko warunki, które trzeba było zrobić; oczywiste (format, niepusty) tylko je potwierdzają
    const baza = wlasc.length ? wlasc : lista, w = baza.filter((x) => x.ok).length / baza.length;
    return lista.some((x) => x.tryw && !x.ok) ? w * 0.5 : w;
  }

  /* Ilustracje (SVG): okno „Skaluj obraz” i ramka kadrowania */
  const SVG = {
    skala: (w) => `<svg viewBox="0 0 300 170" role="img" aria-label="Okno Skaluj obraz w GIMP-ie"><rect x="4" y="4" width="292" height="162" rx="8" fill="#2b2b2b" stroke="#555"/><rect x="4" y="4" width="292" height="24" rx="8" fill="#3c3c3c"/><text x="14" y="21" fill="#ddd" font-size="12" font-family="Segoe UI,sans-serif">Skaluj obraz</text>
      <text x="20" y="58" fill="#bbb" font-size="12" font-family="Segoe UI,sans-serif">Szerokość:</text><rect x="92" y="43" width="100" height="22" rx="3" fill="#1d1d1d" stroke="#4cc9f0" stroke-width="2"/><text x="100" y="59" fill="#fff" font-size="13" font-family="Consolas,monospace">${w || "800"}</text><text x="200" y="58" fill="#bbb" font-size="12" font-family="Segoe UI,sans-serif">px</text>
      <text x="20" y="96" fill="#bbb" font-size="12" font-family="Segoe UI,sans-serif">Wysokość:</text><rect x="92" y="81" width="100" height="22" rx="3" fill="#1d1d1d" stroke="#666"/><text x="100" y="97" fill="#999" font-size="11" font-family="Segoe UI,sans-serif">policzy się sama</text><text x="200" y="96" fill="#bbb" font-size="12" font-family="Segoe UI,sans-serif">px</text>
      <path d="M236 54 v8 M236 90 v-8" stroke="#fca311" stroke-width="2.5"/><rect x="227" y="62" width="18" height="20" rx="4" fill="none" stroke="#fca311" stroke-width="2.5"/><text x="205" y="122" fill="#fca311" font-size="11" font-family="Segoe UI,sans-serif">łańcuch zapięty</text>
      <rect x="40" y="128" width="70" height="26" rx="5" fill="#3a6ea5"/><text x="58" y="146" fill="#fff" font-size="12" font-family="Segoe UI,sans-serif">Skaluj</text></svg>`,
    kadr: (cel) => {
      const pt = { "srodek": [150, 82], "lewy-dol": [96, 112], "prawy-dol": [204, 112], "lewy-gora": [96, 52], "prawy-gora": [204, 52] }[cel] || [150, 82];
      return `<svg viewBox="0 0 300 170" role="img" aria-label="Ramka kadrowania"><rect x="20" y="8" width="260" height="154" rx="4" fill="#1b2a41" stroke="#555"/><rect x="20" y="8" width="260" height="154" fill="#000" opacity=".5"/>
        <rect x="70" y="30" width="160" height="104" fill="#2a4a6e" stroke="#fca311" stroke-width="2.5" stroke-dasharray="7 4"/>
        <path d="M110 64h80M110 98h80M123 30v104M177 30v104" stroke="#fff" opacity=".22"/><circle cx="${pt[0]}" cy="${pt[1]}" r="13" fill="#4cc9f0" stroke="#fff" stroke-width="2"/><text x="${pt[0] - 4}" y="${pt[1] + 5}" fill="#06122a" font-size="13" font-weight="700" font-family="Segoe UI,sans-serif">★</text>
        <text x="74" y="26" fill="#fca311" font-size="11" font-family="Segoe UI,sans-serif">ramka kadrowania (Shift + C)</text></svg>`;
    }
  };

  window.PRAKTYKA = { opisOffice, analiza, kontrola, dopasuj, ocenaCzesci, SVG, NAZ_FMT, NAZWA_POZ, esc };
})();
