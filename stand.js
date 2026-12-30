/* Das Speicherformat des Lernstands. Alles, was dauerhaft gespeichert wird, ist hier beschrieben.

   Dokumente (im Konto, auf dem Gerät und in der Sicherungsdatei dieselben):
   s-<von>-<nach>-<n>  Lernstand je Wort und Richtung: { w: { "<Wortnummer>": [Stufe 0 bis 8, fällig am Tag, gewusst, nicht gewusst, Versuche bis zum ersten Mal gewusst, zuerst am Tag, zuletzt am Tag] } }
                       n = Wortnummer / 1000 abgerundet. Wörter ohne Nummer (Wünsche auf der privaten Seite) stehen unter ihrem deutschen Text in s-…-x.
   t-<Jahr>-<Monat>    Tageszahlen: { d: { "<Tag>": { "<Gerät>": { "<von>-<nach>": [gewusst, nicht gewusst, Sekunden] } } } }. Jedes Gerät zählt für sich, so geht beim Zusammenführen nichts verloren.
   k-<von>-<nach>      Verlauf für die Kurve: { d: { "<Tag>": [gelernte Wörter nach der letzten Antwort des Tages, vor der ersten, geschätzter Wortschatz] } }, Tag = Tage seit 1970
   platz               Platz auf der Wortliste: { l: { "de-ru": [Platz, Länge der Liste damals] }, r: { "ru-de": ebenso } }. l gilt für das Sprachpaar und lenkt die Auswahl neuer Wörter, r je Richtung für die Zahl der Wörter
   stufen, karten, wahl, seite, modus, umfang, thema   Einstellungen, z = geändert um (ms)
   challenge           { b: { "<von>-<nach>-<Sekunden>": Bestwert } }
   neustart            { z: { "<Paar>", "g-<Sprache>" oder "alles": ms } }, wann der Fortschritt zurückgesetzt wurde
   vorrang             { t: Thema oder null }, dessen neue Wörter überall zuerst kommen, z = geändert um (ms)
   bitten              { l: { "<zufällige Kennung>": { z: abgeschickt um (ms), t: "<Themen>" sobald erfüllt } } }, eigene Wortwünsche, siehe kontexte.js
   g-<Sprache>         Grammatik: { f: { "<Station>": Tag, an dem sie zum ersten Mal geschafft war } }. Die Kennung einer Station bleibt für immer dieselbe.
   format              { v: Format, alt: { "<altes Dokument>": Zahl der Antworten, die daraus schon übernommen sind } }

   Regeln, damit nie jemand Fortschritt verliert:
   1. Dazukommen darf immer etwas: neue Dokumente, neue Felder, weitere Zahlen am Ende einer Liste. Unbekanntes bleibt beim Speichern und Zusammenführen erhalten.
   2. Die Bedeutung von etwas Bestehendem ändert sich nie. Wer es anders braucht, nimmt einen neuen Namen und liest das Alte in umziehen() weiter ein. Alte Dokumente bleiben liegen.
   3. Nur wenn eine alte Fassung der Seite mit dem Neuen Schaden anrichten würde, steigt FORMAT. Ältere Fassungen speichern dann nicht mehr und bitten um Neuladen. */
window.STAND = (() => {
const FORMAT = 2;
const kopie = x => JSON.parse(JSON.stringify(x)), gleich = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const antworten = e => (e?.[2] || 0) + (e?.[3] || 0), summe = w => Object.values(w || {}).reduce((n, e) => n + antworten(e), 0);
const teilId = (richtung, k) => `s-${richtung}-${/^\d+$/.test(k) ? Math.floor(k / 1000) : "x"}`;
const zuNeu = docs => (docs?.format?.v || 0) > FORMAT;

// Bringt alles Alte ins heutige Format und gibt die geänderten Dokumente zurück. Darf beliebig oft laufen, auch wenn eine alte Fassung inzwischen weitergeschrieben hat.
// nummer(k) macht aus einem deutschen Wort (oder einer alten Nummer) den heutigen Schlüssel, laenge ist die Länge der Wortliste.
function umziehen(docs, nummer, laenge) {
  const neu = {}, alt = { ...docs.format?.alt }, hol = (id, leer) => neu[id] ??= kopie(docs[id] || leer);
  const p = Object.keys(docs).filter(id => /^p-\w\w-\w\w-/.test(id) && docs[id]?.w).sort((a, b) => /-w\d$/.test(b) - /-w\d$/.test(a));      // bis Ende 2026: je Teil oder Thema, Schlüssel war das deutsche Wort
  for (const id of p) {
    const n = summe(docs[id].w); if (alt[id] === n) continue;
    for (const [wort, e] of Object.entries(docs[id].w)) {
      if (!Array.isArray(e)) continue;
      const k = nummer(wort), w = hol(teilId(id.slice(2, 7), k), { w: {} }).w;
      if (!w[k] || antworten(e) > antworten(w[k])) w[k] = Array.from({ length: 7 }, (_, i) => e[i] || 0);
    }
    alt[id] = n;
  }
  for (const id of Object.keys(docs).filter(id => /^m-\d{4}-\d\d$/.test(id) && docs[id]?.d)) {                 // Tageszahlen ohne Sprache
    const n = Object.values(docs[id].d).reduce((n, [a, b]) => n + a + b, 0); if (alt[id] === n) continue;
    const d = hol("t" + id.slice(1), { d: {} }).d; for (const [tag, [a, b]] of Object.entries(docs[id].d)) d[tag] = { ...d[tag], alt: { "-": [a, b, 0] } };
    alt[id] = n;
  }
  for (const [paar, l] of Object.entries(docs.stufen?.l || {})) if (!docs.platz?.l?.[paar] && Number.isFinite(l)) hol("platz", { l: {} }).l[paar] = [l, laenge];
  if (docs.format?.v !== FORMAT || !gleich(alt, docs.format.alt || {})) neu.format = { ...docs.format, v: Math.max(FORMAT, docs.format?.v || 0), alt };      // zuletzt, damit ein Abbruch einfach wiederholt wird
  return neu;
}

// Alles ohne den Lernstand eines Sprachpaars ("de-ru", beide Richtungen), ohne die Grammatik einer Sprache ("g-ru") oder, ohne Angabe, ganz ohne Lernstand
function ohneStand(docs, p) {
  if (/^g-/.test(p)) { const { [p]: _, ...rest } = docs; return rest; }
  const r = {}, weg = k => !p || k.slice(0, 5).split("-").sort().join("-") === p, nur = (o, w = weg) => Object.fromEntries(Object.entries(o || {}).filter(([k]) => !w(k))), leer = o => !Object.keys(o).length;
  for (const [id, d] of Object.entries(docs)) {
    if (/^[psk]-\w\w-\w\w(-|$)/.test(id) ? weg(id.slice(2)) : /^([mt]-\d|g-)/.test(id) && !p) continue;
    if (/^t-\d/.test(id)) {
      const tage = {}; for (const [tag, g] of Object.entries(d?.d || {})) { const o = {}; for (const [geraet, x] of Object.entries(g)) { const y = nur(x, k => k !== "-" && weg(k)); if (!leer(y)) o[geraet] = y; } if (!leer(o)) tage[tag] = o; }
      if (!leer(tage)) r[id] = { ...d, d: tage };
    } else if (id === "challenge") { const b = nur(d?.b); if (!leer(b)) r[id] = { ...d, b }; }
    else if (id === "platz") { const l = nur(d?.l), x = nur(d?.r); if (!leer(l) || !leer(x)) r[id] = { ...d, l, ...(d.r ? { r: x } : {}) }; }
    else if (id === "stufen" && d) r[id] = { ...d, w: nur(d.w), l: nur(d.l) };
    else if (id === "format" && d) r[id] = { ...d, alt: nur(d.alt, k => k[0] === "p" ? weg(k.slice(2)) : !p) };
    else r[id] = d;
  }
  return r;
}

/* Zwei Stände desselben Dokuments zusammenführen. Je Wort zählt der mit mehr Antworten, je Einstellung die neuere.
   hierGilt: hier ist noch Ungesichertes. geraet: die eigene Kennung in den Tageszahlen, ohne sie (Datei) gilt überall das Größere. */
function zusammen(id, hier, dort, hierGilt, geraet) {
  if (!hier) return dort; if (!dort) return hier;
  const je = (a = {}, b = {}, w) => { const r = { ...b }; for (const k in a) r[k] = k in r ? w(a[k], r[k], k) : a[k]; return r; };
  const max = (a, b) => Array.from({ length: Math.max(a.length, b.length) }, (_, i) => Math.max(a[i] || 0, b[i] || 0));
  const beide = { ...dort, ...hier };
  if (/^[ps]-\w\w-\w\w-/.test(id)) return { ...beide, w: je(hier.w, dort.w, (a, b) => { const x = antworten(a) - antworten(b) || (a[6] || 0) - (b[6] || 0); return x > 0 || (!x && hierGilt) ? a : b; }) };
  if (/^m-\d/.test(id)) return { ...beide, d: je(hier.d, dort.d, max) };
  if (/^t-\d/.test(id)) return { ...beide, d: je(hier.d, dort.d, (a, b) => je(a, b, (x, y, g) => g === geraet ? x : je(x, y, max))) };
  if (/^k-/.test(id)) return { ...beide, d: je(hier.d, dort.d, (a, b) => max(a, b).map((x, i) => i === 1 ? Math.min(a[1], b[1]) : x)) };
  if (/^g-/.test(id)) return { ...beide, f: je(hier.f, dort.f, Math.min) };
  if (id === "neustart") return { ...beide, z: je(hier.z, dort.z, Math.max) };
  if (id === "bitten") return { ...beide, l: je(hier.l, dort.l, (a, b) => ({ ...a, ...b })) };
  if (id === "challenge") return { ...beide, b: je(hier.b, dort.b, Math.max) };
  if (id === "format") return { ...beide, v: Math.max(hier.v || 0, dort.v || 0), alt: je(hier.alt, dort.alt, Math.max) };
  const x = (hier.z || 0) - (dort.z || 0), [a, b] = x > 0 || (!x && hierGilt) ? [dort, hier] : [hier, dort];      // b ist neuer
  if (id === "stufen") return { ...a, ...b, w: { ...a.w, ...b.w }, l: { ...a.l, ...b.l } };
  if (id === "platz") return { ...a, ...b, l: { ...a.l, ...b.l }, ...(a.r || b.r ? { r: { ...a.r, ...b.r } } : {}) };
  return b;
}

// Was sich geändert hat, als Teilstück: So überschreibt ein Gerät nicht, was ein anderes inzwischen gelernt hat
function teil(neu, alt, LEER) {
  if (!alt) return neu;
  const r = {};
  for (const k of new Set([...Object.keys(neu), ...Object.keys(alt)])) {
    const a = neu[k], b = alt[k]; if (gleich(a, b)) continue;
    if (a === undefined) r[k] = LEER;
    else if (a && b && typeof a === "object" && typeof b === "object" && !Array.isArray(a) && !Array.isArray(b)) r[k] = teil(a, b, LEER);
    else r[k] = a;
  }
  return r;
}

// Aus einer Datei nur übernehmen, was die Form hat, mit der die Seite rechnet. Unbekannte Dokumente bleiben, wenn sie harmlos aussehen: Sie können von einer neueren Fassung sein.
function sauber(docs, sprachen) {
  const objekt = o => o && typeof o === "object" && !Array.isArray(o), zahl = x => Number.isFinite(x) && x >= 0, reihe = (e, von, bis) => Array.isArray(e) && e.length >= von && e.length <= bis && e.every(x => x === null || zahl(x));
  const nur = (o, gut) => Object.fromEntries(Object.entries(objekt(o) ? o : {}).filter(([k, v]) => k && k !== "__proto__" && k.length < 120 && gut(v))), je = (o, f) => Object.fromEntries(Object.entries(nur(o, objekt)).map(([k, v]) => [k, f(v)])), r = {};
  const harmlos = (x, tief = 0) => x === null || typeof x === "boolean" || Number.isFinite(x) || (typeof x === "string" && x.length < 200) || (typeof x === "object" && tief < 6 && Object.entries(x).every(([k, v]) => k !== "__proto__" && k.length < 120 && harmlos(v, tief + 1)));
  for (const [id, d] of Object.entries(docs || {})) {
    if (!objekt(d) || !/^[\w-]{1,79}$/.test(id) || /^__/.test(id)) continue;
    const z = zahl(d.z) ? { z: d.z } : {}, kennung = k => typeof k === "string" && /^\w{1,40}$/.test(k);
    if (/^[ps]-/.test(id)) { if (/^[ps]-\w\w-\w\w-\w{1,40}$/.test(id)) r[id] = { w: nur(d.w, e => reihe(e, 4, 20) && Number.isInteger(e[0]) && e[0] <= 8 && zahl(e[1])) }; }
    else if (/^m-/.test(id)) { if (/^m-\d{4}-\d\d$/.test(id)) r[id] = { d: nur(d.d, e => reihe(e, 2, 2)) }; }
    else if (/^k-/.test(id)) { if (/^k-\w\w-\w\w$/.test(id)) r[id] = { d: nur(d.d, e => reihe(e, 2, 20)) }; }
    else if (/^t-/.test(id)) { if (/^t-\d{4}-\d\d$/.test(id)) r[id] = { d: je(d.d, g => je(g, x => nur(x, e => reihe(e, 2, 20)))) }; }
    else if (/^g-/.test(id)) { if (/^g-\w\w$/.test(id)) r[id] = { f: nur(d.f, zahl) }; }
    else if (id === "challenge") r[id] = { b: nur(d.b, zahl) };
    else if (id === "stufen") r[id] = { ...z, w: nur(d.w, s => [1, 2, 3].includes(s)), l: nur(d.l, p => zahl(p) && p < 1e5), ...(d.latein === undefined ? {} : { latein: !!d.latein }) };
    else if (id === "platz") r[id] = { ...z, l: nur(d.l, e => reihe(e, 2, 20) && e[1] > 0), ...(d.r ? { r: nur(d.r, e => reihe(e, 2, 20) && e[1] > 0) } : {}) };
    else if (id === "karten") { if (Array.isArray(d.l)) r[id] = { ...z, l: d.l.filter(kennung).slice(0, 200) }; }
    else if (id === "wahl") { if (sprachen.includes(d.von) && sprachen.includes(d.nach)) r[id] = { ...z, von: d.von, nach: d.nach }; }
    else if (id === "seite") { if (sprachen.includes(d.s)) r[id] = { ...z, s: d.s }; }
    else if (id === "modus") { if (["light", "dark"].includes(d.m)) r[id] = { ...z, m: d.m }; }
    else if (id === "umfang") r[id] = { ...z, m: d.m ? 1 : 0 };
    else if (id === "thema") { if (kennung(d.id)) r[id] = { ...z, id: d.id }; }
    else if (id === "format" || id === "neustart") continue;      // gilt nur dort, wo es entstanden ist
    else if (harmlos(d)) r[id] = d;
  }
  return r;
}
return { FORMAT, teilId, zuNeu, umziehen, ohneStand, zusammen, teil, sauber, kopie, gleich };
})();
