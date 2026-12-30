// Prüft die Wortliste und die Texte. "node werkzeug/pruefen.js" vor jeder Veröffentlichung, bei Fehlern Exit-Code 1.
// "node werkzeug/pruefen.js --nummern" gibt neuen Zeilen (die mit "|" beginnen) vorher ihre feste Nummer.
// "node werkzeug/pruefen.js --themen" zeigt, wie viele Wörter jedes Thema hat, "--doppelt" gleiche Übersetzungen.
const pfad = require("path").join(__dirname, "..");
const fs = require("fs"), LISTE = `${pfad}/woerter.js`;
if (process.argv.includes("--nummern")) {
  let s = fs.readFileSync(LISTE, "utf8"), n = +s.match(/window\.NAECHSTE = (\d+);/)[1]; const vorher = n;
  s = s.replace(/^\|/gm, () => `${n++}|`).replace(/window\.NAECHSTE = \d+;/, `window.NAECHSTE = ${n};`); fs.writeFileSync(LISTE, s); console.log(`${n - vorher} neue Nummern`);
}
global.window = {}; for (const f of ["stand", "woerter", "kontexte", "texte", "bilder", "konto"]) require(`${pfad}/${f}.js`);
const FELD = ["de", "en", "es", "ru", "fr", "it"], fehler = [], hinweise = [], alle = [], themen = new Map(), nummern = new Map();
const schluessel = (o, vor = "") => Object.entries(o).flatMap(([k, v]) => v && typeof v === "object" && !Array.isArray(v) ? schluessel(v, `${vor}${k}.`) : [vor + k]).sort().join();
for (const [n, t] of [["texte.js", window.TEXTE], ["konto.js", window.KONTO.pruefen.TEXT]]) for (const l of FELD) { const da = schluessel(t[l]).split(","), fehlt = schluessel(t.de).split(",").filter(k => !da.includes(k)); if (fehlt.length) fehler.push(`${n}: in ${l} fehlt ${fehlt.join(", ")}`); }
window.WOERTER.trim().split("\n").forEach((z, i) => {
  const w = z.split("|"), wo = `Zeile ${i + 1} der Liste: ${z}`, nr = w.shift(); alle.push(w);
  if (!/^[1-9]\d*$/.test(nr)) return fehler.push(`Nummer fehlt (--nummern vergibt sie), ${wo}`);
  if (nummern.has(nr)) fehler.push(`Nummer doppelt, ${wo}`); if (+nr >= window.NAECHSTE) fehler.push(`Nummer ist nicht unter NAECHSTE, ${wo}`); nummern.set(nr, w);
  if (w.length !== 7 || w.some(x => !x || x !== x.trim() || x.length > 90)) return fehler.push(`Spalten falsch, ${wo}`);
  if (/[а-яё]/i.test(w[0] + w[1] + w[2] + w[4] + w[5]) || /[a-z]/i.test(w[3].replace(/DVD|USB|push/, ""))) fehler.push(`Schrift falsch, ${wo}`);
  if (/[\/<>\\]/.test(z)) fehler.push(`Schrägstrich oder spitze Klammer, ${wo}`);
  for (const t of w[6].split(" ")) themen.set(t, (themen.get(t) || 0) + 1);
});
// Themen aus Wünschen: Die Nummern dort machen ein Wort zum Teil des Themas
const jeThema = new Map(); for (const [nr, w] of nummern) for (const t of (w[6] || "").split(" ")) jeThema.set(t, (jeThema.get(t) || new Set()).add(nr));
for (const [t, l] of Object.entries(window.FOLGE)) {
  const alleNr = l.trim().split(/\s+/), da = jeThema.get(t) || new Set();
  for (const nr of alleNr) { if (!nummern.has(nr) && !Object.hasOwn(window.FRUEHER, nr)) fehler.push(`kontexte.js, ${t}: Nummer ${nr} gibt es nicht`); da.add(nr); }
  if (new Set(alleNr).size !== alleNr.length) fehler.push(`kontexte.js, ${t}: eine Nummer steht doppelt`);
  themen.set(t, da.size); if (da.size < 60) hinweise.push(`kontexte.js, ${t}: nur ${da.size} Wörter`);
}
for (const [k, l] of Object.entries(window.ERFUELLT)) {
  if (!/^[a-z2-9]{12}$/.test(k)) fehler.push(`kontexte.js: "${k}" ist keine Kennung`);
  for (const t of l.split(" ").filter(Boolean)) if (!themen.has(t)) fehler.push(`kontexte.js: Thema ${t} gibt es nicht`);
}
for (const [t, n] of themen) {
  if (!/^[a-z]{2,40}$/.test(t)) fehler.push(`Thema "${t}": Kennung nur aus Kleinbuchstaben`);
  for (const l of FELD) { const x = window.TEXTE[l].themen[t]; if (!x || x.length > 28) fehler.push(`Thema ${t}: Name in ${l} fehlt oder ist länger als 28 Zeichen`); }
  if (!window.BILDER[t]) hinweise.push(`Thema ${t}: noch ohne eigenes Bild in bilder.js`);
  if (n < 12) hinweise.push(`Thema ${t}: nur ${n} Wörter`);
}
const mal = (i, art) => { const m = new Map(); for (const w of alle) { const k = w[i]?.toLowerCase(); m.set(k, [...(m.get(k) || []), w[0]]); } for (const [k, v] of m) if (v.length > 1) art.push(`doppelt ${FELD[i]} "${k}": ${v.join(" / ")}`); };
const deutsch = new Set(); for (const w of alle) { if (deutsch.has(w[0])) fehler.push(`doppelt: ${w[0]}`); deutsch.add(w[0]); }
for (const [alt, neu] of Object.entries(window.FRUEHER)) if (deutsch.has(alt) || nummern.has(alt) || !nummern.has(neu)) fehler.push(`FRUEHER: ${alt} → ${neu} stimmt nicht`);
// Vergleich mit der letzten gespeicherten Fassung: Keine Nummer darf verschwinden, neu vergeben werden oder plötzlich ein anderes Wort meinen
try {
  const vorher = require("child_process").execFileSync("git", ["-C", pfad, "show", "HEAD:woerter.js"], { encoding: "utf8", maxBuffer: 1e8, stdio: ["ignore", "pipe", "ignore"] });
  for (const z of vorher.split("\n").filter(z => /^\d+\|/.test(z))) {
    const [nr, ...a] = z.split("|"), n = nummern.get(nr);
    if (!n) { if (!Object.hasOwn(window.FRUEHER, nr)) fehler.push(`Nummer ${nr} (${a[0]}) ist verschwunden. Zusammengelegte Wörter gehören in FRUEHER`); }
    else if (a.slice(0, 6).filter((x, i) => x !== n[i]).length >= 4) hinweise.push(`Nummer ${nr} hieß ${a[0]} und heißt jetzt ${n[0]}: Ist es wirklich dasselbe Wort?`);
  }
  if (window.NAECHSTE < +vorher.match(/window\.NAECHSTE = (\d+);/)?.[1]) fehler.push("NAECHSTE darf nie kleiner werden");
} catch { hinweise.push("kein Vergleich mit der letzten Fassung möglich (git)"); }
if (process.argv.includes("--doppelt")) for (const i of [1, 2, 3, 4, 5]) mal(i, hinweise);
// "--thema pflege" zeigt die Wörter eines Themas in seiner Reihenfolge, "--suche wort wort" die Zeilen, in denen eins davon vorkommt
const nach = a => { const i = process.argv.indexOf(a); return i < 0 ? null : process.argv.slice(i + 1); }, zeile = nr => `${nr}|${nummern.get(nr)?.join("|")}`;
if (nach("--thema")) for (const t of nach("--thema")) { const v = (window.FOLGE[t] || "").split(/\s+/).filter(Boolean); console.log([...v, ...[...(jeThema.get(t) || [])].filter(nr => !v.includes(nr))].map(zeile).join("\n")); }
if (nach("--suche")) for (const s of nach("--suche")) console.log(`${s}:\n` + [...nummern.keys()].filter(nr => nummern.get(nr).slice(0, 6).some(x => x.toLowerCase().includes(s.toLowerCase()))).slice(0, 12).map(z => "  " + zeile(z)).join("\n"));
if (process.argv.includes("--themen")) console.log(Object.fromEntries([...themen].sort((a, b) => b[1] - a[1])));
console.log(`${alle.length} Wörter in ${themen.size} Themen`); for (const h of hinweise) console.log("Hinweis:", h); for (const f of fehler) console.error("FEHLER:", f);
process.exitCode = fehler.length ? 1 : 0;
