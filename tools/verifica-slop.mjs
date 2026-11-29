#!/usr/bin/env node
// verifica-slop: numără semnele de AI slop care se pot număra în sursele unui proiect.
// Regulile vin din canon/anti-slop.md, canon/copy.md și canon/interaction.md (reguli ale owner-ului, cu date).
// Fără dependențe. Folosire:
//   node tools/verifica-slop.mjs <folder|fișier> [...] [--toate] [--json]
// Ieșire: 0 = nimic de raportat, 1 = s-au găsit semne, 2 = eroare de folosire.
//
// Excepțiile aprobate de owner nu se scriu în cod. Se trec:
//   - pe rând, cu un comentariu care conține „verifica-slop: permis <motiv>” (pe același rând sau pe cel de deasupra);
//   - sau în fișierul .verifica-slop-permis din folderul verificat: un rând = „<regulă> <bucată-din-cale> <motiv>”.
//     Exemplu: „linii src/pages/Board tabelul board-ului, aprobat de owner 11 oct 2026”.

import fs from "node:fs";
import path from "node:path";

const EXT = new Set([
  ".html", ".htm", ".css", ".scss", ".sass", ".less", ".js", ".mjs", ".cjs", ".jsx", ".ts", ".tsx",
  ".vue", ".svelte", ".astro", ".md", ".mdx", ".liquid", ".njk", ".hbs", ".php", ".twig",
]);
const SKIP_DIR = new Set([
  "node_modules", ".git", "dist", "build", "out", ".next", ".nuxt", ".svelte-kit", ".astro",
  "coverage", "vendor", ".cache", ".turbo", ".vercel", ".output", "public/build",
]);
const STYLE = new Set([".css", ".scss", ".sass", ".less"]);
// Fișiere care pot avea blocuri <style> sau CSS: aici se citesc și blocurile CSS întregi.
const BLOCURI = new Set([...STYLE, ".html", ".htm", ".vue", ".svelte", ".astro", ".liquid", ".njk", ".hbs", ".php", ".twig"]);
const PROSE = new Set([".md", ".mdx"]);

const FONTURI = [
  "Inter", "Roboto", "Open Sans", "Lato", "Poppins", "Montserrat", "DM Sans", "Manrope",
  "Plus Jakarta", "Geist", "Space Grotesk", "Instrument Serif", "Fraunces", "Satoshi", "General Sans",
];
const reFont = new RegExp(`(^|[^\\p{L}])(${FONTURI.map((f) => f.replace(/ /g, "[ +_-]?")).join("|")})(?![\\p{L}])`, "iu");
const reFontContext = /(font-family|fontFamily|family=|@fontsource|next\/font|googleapis|fontshare|font-face|--font)/i;

// Câmpurile de formular își păstrează conturul (WCAG 1.4.11): rândurile și blocurile lor nu se numără la „linii”.
// Culorile de sistem (CanvasText, ButtonText…) apar doar în modul de contrast forțat: acolo conturul e accesibilitate.
const CAMP = /<(input|select|textarea)\b|\b(Input|Select|Textarea|TextField|Checkbox|Radio)\b|type=["'](text|email|tel|number|password|search|checkbox|radio)|\b(input|select|textarea|label|fieldset|option|checkbox|radio)\b|:focus|focus-visible|forced-colors|\b(CanvasText|ButtonText|ButtonBorder|Highlight|GrayText)\b/;

// Fiecare regulă: id, ce înseamnă, unde se aplică, cum se găsește pe un rând.
const REGULI = [
  {
    id: "liniuta-lunga",
    desc: "liniuța lungă (—): ținta e zero (canon/copy.md)",
    test: (l) => l.includes("—"),
  },
  {
    id: "linii",
    desc: "linii subțiri ca structură: chenare, border-t/b, divide-x/y, <hr>, ring, border-top/bottom (owner, 11 oct 2026)",
    test: (l, ext) =>
      /(^|[\s"'`{])(border-[tbyxlr](-\d+|-\[[^\]]+\])?|divide-[xy](-\d+)?|ring-1)(?=[\s"'`}]|$)/.test(l) ||
      (/(^|[\s"'`{])border(-\d+|-\[[^\]]+\])?(?=[\s"'`}]|$)/.test(l) && !CAMP.test(l)) ||
      /<hr[\s/>]/i.test(l) ||
      ((STYLE.has(ext) || /style=|styled|css`/.test(l)) &&
        /border-(top|bottom|left|right|block|inline)(-width|-style|-color)?\s*:\s*(?!none|0\b)/i.test(l) &&
        !CAMP.test(l)),
  },
  {
    id: "majuscule-rarite",
    desc: "majuscule rărite (uppercase + tracking): benzi de titlu și etichete (owner, 11 oct 2026)",
    test: (l) =>
      (/\buppercase\b/.test(l) && /\btracking-(wide|wider|widest|\[)/.test(l)) ||
      (/text-transform\s*:\s*uppercase/i.test(l) && /letter-spacing\s*:\s*(?!0|normal|-)/i.test(l)) ||
      (/textTransform\s*:\s*["']uppercase/.test(l) && /letterSpacing\s*:\s*(?!["']?(0|normal|-))/.test(l)),
    bloc: (b) => /text-transform\s*:\s*uppercase/i.test(b) && /letter-spacing\s*:\s*(?!0[;\s]|normal|-)/i.test(b),
  },
  {
    id: "punct-median",
    desc: "punct median ca separator sau kicker („Faza 1 · Descoperă”) (owner, 11 oct 2026)",
    test: (l, ext) => / · /.test(l) && !/^\s*(\/\/|\*|#)/.test(l),
  },
  {
    id: "font-interzis",
    desc: "font de pe lista interzisă (canon/anti-slop.md, owner 8 nov 2026)",
    test: (l) => reFontContext.test(l) && reFont.test(l),
  },
  {
    id: "font-cdn",
    desc: "font încărcat de pe CDN; fonturile se încorporează (canon/typography.md)",
    test: (l) => /(fonts\.googleapis\.com|fonts\.gstatic\.com|use\.typekit\.net|api\.fontshare\.com|fonts\.bunny\.net)/.test(l),
  },
  {
    id: "degrade",
    desc: "degrade (gradient) decorativ (canon/anti-slop.md); un voal peste fotografie pentru lizibilitate nu e decor: marchează-l „verifica-slop: permis voal”",
    test: (l) => /(linear|radial|conic)-gradient\(|\bbg-(gradient|linear)-to-|\bbg-(radial|conic)(?=[\s"'`\[-])/.test(l),
  },
  {
    id: "text-in-degrade",
    desc: "titlu cu text în degrade (background-clip: text) (canon/anti-slop.md)",
    test: (l) => /background-clip\s*:\s*text|\bbg-clip-text\b/.test(l),
  },
  {
    id: "umbra-lata",
    desc: "umbră lată în loc de structură (shadow-xl/2xl sau blur de cel puțin 24px) (canon/anti-slop.md)",
    test: (l) => /\bshadow-(xl|2xl)\b/.test(l) || /box-shadow\s*:[^;]*\s(2[4-9]|[3-9]\d|\d{3,})px/.test(l),
  },
  {
    id: "date-inventate",
    desc: "date sau poze de umplutură (picsum, pravatar, placeholder, lorem, John Doe, Acme) (owner, 22–23 nov 2026)",
    test: (l) =>
      /(picsum\.photos|i\.pravatar\.cc|placehold\.co|via\.placeholder\.com|placeholder\.com|randomuser\.me|source\.unsplash\.com|unsplash\.it|dummyimage\.com)/i.test(l) ||
      /\blorem ipsum\b/i.test(l) ||
      /\b(John|Jane) Doe\b|\bAcme( Corp| Inc)?\b/.test(l),
  },
  {
    id: "emoji",
    desc: "emoji în interfață sau text (canon/anti-slop.md)",
    test: (l) => /\p{Extended_Pictographic}/u.test(l.replace(/[©®™←-⇿™ℹⓂ〰〽]/g, "")),
  },
  {
    id: "cursiv-in-titlu",
    desc: "cuvânt cursiv într-un titlu drept (<h1–h3> cu <em>/<i>) (canon/anti-slop.md)",
    test: (l) => /<h[1-3][\s>][^]*?<(em|i)[\s>]/i.test(l) || /<h[1-3][^>]*className="[^"]*\bitalic\b/.test(l),
  },
  {
    id: "transition-all",
    desc: "transition: all (canon/motion.md)",
    test: (l) => /transition\s*:\s*all\b|\btransition-all\b/.test(l),
  },
  {
    id: "formule-ai",
    desc: "formule respinse: „Iată”, „Știați că”, „Unleash”, „Seamless”… (canon/copy.md)",
    test: (l) =>
      /(^|[^\p{L}])(Iată|Iata|Știați că|Stiati ca|Unleash|Seamless|Supercharge|Empower your|Reimagine the way|Built for the modern|Next-generation|In today's digital landscape|Where .{2,30} meets)(?![\p{L}])/u.test(l),
  },
];

// ---------- argumente ----------
const args = process.argv.slice(2);
const toate = args.includes("--toate");
const json = args.includes("--json");
const ținte = args.filter((a) => !a.startsWith("--"));
if (!ținte.length) {
  console.error("Folosire: node tools/verifica-slop.mjs <folder|fișier> [...] [--toate] [--json]");
  process.exit(2);
}

// ---------- excepții ----------
function citestePermis(root) {
  const f = path.join(root, ".verifica-slop-permis");
  if (!fs.existsSync(f)) return [];
  return fs
    .readFileSync(f, "utf8")
    .split(/\r?\n/)
    .map((r) => r.trim())
    .filter((r) => r && !r.startsWith("#"))
    .map((r) => {
      const [regula, cale, ...motiv] = r.split(/\s+/);
      return { regula, cale, motiv: motiv.join(" ") };
    });
}

function* fisiere(p) {
  const st = fs.statSync(p);
  if (st.isFile()) {
    yield p;
    return;
  }
  for (const e of fs.readdirSync(p, { withFileTypes: true })) {
    if (e.name.startsWith(".") && e.name !== ".") continue;
    const full = path.join(p, e.name);
    if (e.isDirectory()) {
      if (SKIP_DIR.has(e.name)) continue;
      yield* fisiere(full);
    } else if (EXT.has(path.extname(e.name).toLowerCase()) && !/\.min\.|\.map$|lock/.test(e.name)) {
      yield full;
    }
  }
}

// ---------- verificare ----------
const găsite = []; // {regula, fisier, rand, text}
let scanate = 0;
for (const t of ținte) {
  if (!fs.existsSync(t)) {
    console.error(`Nu există: ${t}`);
    process.exit(2);
  }
  const root = fs.statSync(t).isDirectory() ? t : path.dirname(t);
  const permis = citestePermis(root);
  for (const f of fisiere(t)) {
    const ext = path.extname(f).toLowerCase();
    let text;
    try {
      text = fs.readFileSync(f, "utf8");
    } catch {
      continue;
    }
    if (text.length > 2_000_000) continue;
    scanate++;
    const rel = path.relative(root, f) || path.basename(f);
    const randuri = text.split(/\r?\n/);
    const permisFisier = (id) => permis.some((p) => (p.regula === id || p.regula === "*") && rel.includes(p.cale));
    const permisRand = (i) => /verifica-slop:\s*permis/i.test(randuri[i]) || (i > 0 && /verifica-slop:\s*permis/i.test(randuri[i - 1]));
    for (let i = 0; i < randuri.length; i++) {
      const l = randuri[i];
      if (l.length > 4000) continue; // rânduri minificate
      for (const r of REGULI) {
        if (PROSE.has(ext) && ["linii", "degrade", "umbra-lata", "transition-all", "text-in-degrade", "majuscule-rarite"].includes(r.id) && !/[{}<>]/.test(l)) continue;
        if (r.test(l, ext) && !permisRand(i) && !permisFisier(r.id)) {
          găsite.push({ regula: r.id, fisier: rel, rand: i + 1, text: l.trim().slice(0, 140) });
        }
      }
    }
    // Blocuri CSS: majuscule rărite (proprietățile pe rânduri diferite) și chenare „border: 1px solid” în afara câmpurilor.
    if (BLOCURI.has(ext)) {
      const re = /([^{}<>]+)\{([^{}<>]*)\}/g;
      const maj = REGULI.find((x) => x.id === "majuscule-rarite");
      let m;
      while ((m = re.exec(text))) {
        if (/verifica-slop:\s*permis/i.test(m[0])) continue;
        const sel = m[1].replace(/\/\*[^]*?\*\//g, "").trim();
        const rand = text.slice(0, m.index + m[0].indexOf(m[1].trim())).split(/\r?\n/).length;
        const aproape = (id) => găsite.some((g) => g.regula === id && g.fisier === rel && g.rand >= rand && g.rand <= rand + m[0].split(/\n/).length);
        if (maj.bloc(m[2]) && !permisFisier("majuscule-rarite") && !aproape("majuscule-rarite"))
          găsite.push({ regula: "majuscule-rarite", fisier: rel, rand, text: sel.slice(0, 140) });
        if (/(^|[;\s])border\s*:\s*(0?\.\d+|\d+)px\s+(solid|dashed|dotted)/i.test(m[2]) && !CAMP.test(sel) && !CAMP.test(m[2]) && !permisFisier("linii") && !aproape("linii"))
          găsite.push({ regula: "linii", fisier: rel, rand, text: `${sel.slice(0, 100)} { border: … }` });
      }
    }
  }
}

// ---------- raport ----------
if (json) {
  console.log(JSON.stringify({ scanate, total: găsite.length, găsite }, null, 2));
  process.exit(găsite.length ? 1 : 0);
}
console.log(`verifica-slop: ${scanate} fișiere verificate.`);
if (!găsite.length) {
  console.log("0 semne găsite. Ce nu se poate număra (structura, poza, ierarhia) se judecă pe captură.");
  process.exit(0);
}
const pe = {};
for (const g of găsite) (pe[g.regula] ||= []).push(g);
console.log(`${găsite.length} semne, pe ${Object.keys(pe).length} reguli. Grupează și verifică fiecare caz: numărul nu e o listă de sarcini.\n`);
for (const r of REGULI) {
  const lista = pe[r.id];
  if (!lista) continue;
  const fis = new Set(lista.map((g) => g.fisier)).size;
  console.log(`■ ${r.id}: ${lista.length} (în ${fis} fișiere). ${r.desc}`);
  for (const g of toate ? lista : lista.slice(0, 5)) console.log(`   ${g.fisier}:${g.rand}  ${g.text}`);
  if (!toate && lista.length > 5) console.log(`   … încă ${lista.length - 5} (--toate le arată pe toate)`);
}
console.log("\nO excepție aprobată de owner se trece în .verifica-slop-permis, cu motivul și data.");
process.exit(1);
