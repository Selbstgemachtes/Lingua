/* Die Grammatik zum Einbauen: Weg mit Stationen, Übersicht, Übungen. Der Inhalt je Sprache liegt in <ziel>.js, die Übersetzung der Erklärungen in <ziel>-<erkl>.js.

   const g = GRAMMATIK_MOTOR(element, { ziel: "ru", erkl: "en", fertig: ["1"], latein: true, ort: "weg", css: "grammatik.css",
     merken({ fertig, latein }) {},      // etwas hat sich geändert, bitte sichern
     gehe(ort) {},                       // jemand tippt auf einen Verweis; danach g.zeigen(ort) aufrufen
     heim() {},                          // wenn angegeben, steht auf den zwei Hauptseiten oben links ein Knopf dafür
     fehlt(text) {} });                  // nur für Prüfungen: Text ohne Übersetzung
   g.zeigen(ort)     ort: weg, uebersicht, station-3, ueben-3 oder der Name eines Blatts
   g.ueber(ort)      die Seite eine Ebene höher (für die Zurück-Taste), null auf den Hauptseiten
   g.stand({ fertig, latein })          Stand von außen übernehmen, zum Beispiel aus dem Konto
   Alles steht in einem Schattenbaum, die Klassennamen der Seite und der Grammatik kommen sich nicht in die Quere.

   Texte: [[...]] ist die gelernte Sprache, {X:...} darin hebt eine Endung hervor. Alles andere ist Erklärung und wird übersetzt, Textstück für Textstück zwischen zwei Tags. */
window.GRAMMATIK_MOTOR = (wirt, o) => {
const G = window.GRAMMATIK[o.ziel], W = window.GRAMMATIK_TEXTE?.[`${o.ziel}-${o.erkl}`] || {}, OBER = o.erkl === "de" ? null : window.GRAMMATIK_TEXTE?.["motor-" + o.erkl] || {};
const S = { fertig: (o.fertig || []).map(String), latein: o.latein ?? true };
const merken = () => o.merken?.({ fertig: [...S.fertig], latein: S.latein });
const A = { ...G.start };                                                // was in der Übersicht gewählt ist
let U = null;                                                            // laufende Übung
const wurzel = wirt.shadowRoot || wirt.attachShadow({ mode: "open" });
wurzel.innerHTML = `<link rel="stylesheet" href="${o.css || "grammatik.css"}"><main id="app" lang="${o.erkl}" data-schrift="${G.umschrift ? "fremd" : "gleich"}"></main>`;
const app = wurzel.querySelector("main"), stil = wurzel.querySelector("link");
// erst zeigen und springen, wenn die Gestaltung da ist, sonst stimmen die Höhen nicht
if (!stil.sheet) { app.style.opacity = 0; stil.onload = stil.onerror = () => { app.style.opacity = ""; springen(); }; }

const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const ZURUECK = svg("M15 5l-7 7 7 7"), HAKEN = svg("M5 12.500l4.500 4.500L19 7.500"), HEIM = svg("M4 11.500L12 5l8 6.500M6.500 10v9h11v-9");

/* ---------- Übersetzen ---------- */
// Was eine Erklärsprache ganz selbst schreibt (stationen, ersatz), ist schon fertig
const EIGEN = new Set(), sammeln = x => typeof x === "string" ? x.split(/<[^>]*>/).forEach(t => EIGEN.add(t.trim())) : x && typeof x === "object" && Object.values(x).forEach(sammeln);
sammeln(W.stationen); sammeln(W.ersatz);
const T = s => {
  const [, a, k, z] = /^(\s*)([^]*?)(\s*)$/.exec(s); if (!/\p{Script=Latin}{2}/u.test(k.replace(/\[\[.*?\]\]/g, ""))) return s;
  const t = W[k] ?? OBER?.[k]; if (t === undefined && !EIGEN.has(k) && (OBER || o.erkl !== G.quelle)) o.fehlt?.(k);
  return a + (t ?? k.replace(/@\w+$/, "")) + z;                            // "Weg@reiter": derselbe Text mit anderer Bedeutung
};
const ui = (s, ...x) => T(s).replace(/\{\}/g, () => x.shift());
// Fertiges steht zwischen \x02 und \x03 und wird nicht noch einmal übersetzt
const fest = s => "\x02" + s.replace(/[\x02\x03]/g, "") + "\x03";
const jeStueck = (html, f) => html.split(/(\x02[^\x03]*\x03|<[^>]*>)/).map((t, i) => i % 2 ? t[0] === "<" ? t.replace(/ aria-label="([^"\x02]+)"/, (_, x) => ` aria-label="${T(x)}"`) : t : f(t)).join("");
const alles = html => jeStueck(html, T).replace(/[\x02\x03]/g, "");

/* ---------- Die gelernte Sprache anzeigen ---------- */
const mitLatein = () => !!G.umschrift && S.latein, umschrift = s => G.umschrift(s, o.erkl);
const blank = s => s.replace(/\{\w:([^}]*)\}/g, "$1");
const nurRu = s => fest(`<span class="z${blank(s).length < 14 ? " k" : ""}" lang="${G.id}">${s.replace(/\{(\w):([^}]*)\}/g, '<b class="$1">$2</b>')}</span>`);
const ru = s => nurRu(s) + (mitLatein() && /[а-яё]/i.test(s) ? " " + fest(`<span class="latein" lang="${G.id}-Latn">${umschrift(s)}</span>`) : "");
const txt = (s, ganz = ru) => jeStueck(s, t => t.trim() ? fest(T(t).replace(/\[\[(.*?)\]\]/g, (_, x) => ganz(x))) : t);

/* ---------- Bausteine ---------- */
const rund = zu => zu ? `<a class="rund" href="#${zu}" aria-label="Zurück">${ZURUECK}</a>` : o.heim ? `<button class="rund" data-tu="heim" aria-label="Startseite">${HEIM}</button>` : "<i></i>";
const kopf = (titel, zu, ohneAbc) => `<header class="kopf">${rund(zu)}<h1 tabindex="-1">${titel}</h1>${ohneAbc || !G.umschrift ? "<i></i>" : `<button class="abc" data-tu="latein" aria-pressed="${S.latein}" aria-label="Lateinische Buchstaben">abc<small>${S.latein ? "an@abc" : "aus@abc"}</small></button>`}</header>`;
const ZEICHEN = { r: svg("M5 12.500l4.500 4.500L19 7.500"), x: svg("M7 7l10 10M17 7L7 17") };
const reiter = an => `<nav class="reiter">${[["weg", "Weg@reiter"], ["uebersicht", "Übersicht"]].map(([id, n]) => `<a href="#${id}"${id === an ? ' aria-current="page"' : ""}>${n}</a>`).join("")}</nav>`;
const chips = (feld, namen, art = "chips") => `<div class="${art}">${namen.map((n, i) => `<button data-tu="${feld}" data-i="${i}" aria-pressed="${A[feld] === i}">${txt(n, nurRu)}</button>`).join("")}</div>`;
const blatt = (...x) => `<section class="blatt">${x.join("")}</section>`;
const hin = (...x) => `<div class="hin">${x.map(z => `<p>${txt(z)}</p>`).join("")}</div>`;
const FN = G.faelle || [], PERS = G.pers.map(p => p[0]), PDE = G.pers.map(p => p[1]);
const saetze = (...l) => `<ul class="bsp">${l.map(([r, d]) => `<li>${ru(r)}<small>${d}</small>${hoeren(r)}</li>`).join("")}</ul>`;
const liste = (...l) => `<table class="wort">${l.map(([r, d]) => `<tr><td>${ru(r)}</td><td>${d}</td></tr>`).join("")}</table>`;
const raster = l => `<ul class="raster">${l.map(([a, b]) => `<li><b>${a}</b>${ru(b)}</li>`).join("")}</ul>`;
const personen = f => `<table class="person">${[0, 1, 2].map(i => `<tr>${[i, i + 3].map(k => `<td>${ru(PERS[k])}<small>${PDE[k]}</small></td><td>${ru(f[k])}</td>`).join("")}</tr>`).join("")}</table>`;
const personen0 = f => `<table class="person">${[0, 1, 2].map(i => `<tr>${[i, i + 3].map(k => `<td><small>${PDE[k]}</small></td><td>${ru(f[k])}</td>`).join("")}</tr>`).join("")}</table>`;
const vier = (zeilen, koepfe = ["er", "es", "sie", "viele"]) => `<table class="fragen"><tr>${koepfe.map(k => `<th>${k}</th>`).join("")}</tr>${zeilen.map(z => `<tr>${z.map(x => `<td>${ru(x)}</td>`).join("")}</tr>`).join("")}</table>`;
const formen = f => `<ul class="formen">${FN.map((c, i) => `<li><span class="${c.id}">${c.name}<small>${c.de.split("?")[0]}?</small></span><span>${ru(f[i])}</span></li>`).join("")}</ul>`;
// Tabelle der Endungen: Zeilen sind die Fälle. "=" heißt wie Nominativ oder Genitiv
const enden = (spalten, zeilen) => `<table class="end"><tr><th></th>${spalten.map(s => `<th>${s}</th>`).join("")}</tr>${zeilen.map((z, i) => `<tr><th class="${FN[i].id}">${FN[i].name}</th>${z.split(" ").map(e => `<td>${e === "=" ? "<small>wie N / G</small>" : e === "0" ? "<small>–</small>" : ru(e)}</td>`).join("")}</tr>`).join("")}</table>`;

// Vorlesen nur mit einer Stimme der gelernten Sprache auf dem Gerät, sonst gibt es keinen Knopf
let stimme = null;
const stimmeSuchen = () => { const alt = stimme; stimme = window.speechSynthesis?.getVoices().find(v => v.lang.slice(0, 2).toLowerCase() === G.stimme) || null; return alt !== stimme; };
const TON = svg("M4 9.5v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 010 6M18 6.500a8 8 0 010 11");
const hoeren = s => stimme ? fest(`<button class="ton" data-tu="hoeren" data-s="${blank(s)}" aria-label="${ui("Anhören: {}", blank(s).replace(/\u0301/g, ""))}">${TON}</button>`) : "";

const LINIE = '<svg viewBox="0 0 60 20" aria-hidden="true"><path d="M4 10h52" stroke="var(--marke)" stroke-width="9" stroke-linecap="round" stroke-dasharray=".1 13"/></svg>', PUNKT = '<svg viewBox="0 0 60 20" aria-hidden="true"><path d="M4 10h38" stroke="var(--marke)" stroke-width="5" stroke-linecap="round"/><circle cx="48" cy="10" r="8" fill="var(--play)"/></svg>';
const B = window.GRAMMATIK_MOTOR.bau;
const BLATT = G.blaetter({ ...B, T, G: { ...G, ...W.ersatz }, FN, A, PERS, PDE, LINIE, PUNKT, blatt, chips, hin, saetze, liste, raster, personen, personen0, vier, formen, enden, hoeren, ru, nurRu, txt });
Object.assign(BLATT, W.blaetter?.(BLATT));
const ST = G.stationen.map(s => ({ ...s, ...W.stationen?.[s.id] })), nummer = id => ST.findIndex(s => s.id === id) + 1;

/* ---------- Ansichten ---------- */
const naechste = () => ST.findIndex(s => !S.fertig.includes(s.id)) + 1;
function weg() {
  const dran = naechste(), X = [12, 42, 60, 44, 16, 40, 60];
  return `${kopf(G.titel, "", true)}${reiter("weg")}<div class="weg">${G.teile.map((t, k) => { const l = ST.map((s, i) => ({ ...s, n: i + 1 })).filter(s => s.t === k), p = l.map((s, i) => [X[i % 7] + 32, i * 88 + 44]);
    const zu = l.every(s => S.fertig.includes(s.id)); return `<details${zu ? "" : " open"}><summary><h2>${t}</h2>${zu ? `<span class="ok">${HAKEN}geschafft</span>` : ""}</summary><div class="pfad"><svg viewBox="0 0 160 ${l.length * 88}" preserveAspectRatio="none" style="width:160px;height:${l.length * 88}px" aria-hidden="true"><path d="M${p[0]}${p.slice(1).map(([x, y], i) => `C${p[i][0]} ${p[i][1] + 44} ${x} ${y - 44} ${x} ${y}`).join("")}"/></svg><ol>${l.map((s, i) => { const f = S.fertig.includes(s.id); return `<li style="--x:${X[i % 7]}px" class="${f ? "fertig" : s.n === dran ? "dran" : ""}"><a href="#station-${s.n}"><i>${f ? HAKEN : s.n}</i><span><strong>${s.name}${f ? '<span class="unsichtbar">, geschafft</span>' : ""}</strong><small>${txt(s.kurz)}</small></span></a></li>`; }).join("")}</ol></div></details>`; }).join("")}</div>`;
}
function uebersicht() {
  const { bau, gruppen, gegen } = G.ueber, k = ([id, probe, name = BLATT[id][0]]) => probe ? `<li><a href="#${id}"><strong>${name}</strong>${nurRu(probe)}</a></li>`
    : `<li class="haupt"><a href="#${id}"><strong>${name}</strong><span>${FN.map(c => `<b class="${c.id}">${T(c.name)[0]}</b>`).join("")}</span></a></li>`;
  return `${kopf(G.titel, "", true)}${reiter("uebersicht")}
  <section class="bau">${bau.map(([t, l]) => `<p>${t}</p><ul>${l.map(([n, x]) => `<li><b>${n}</b>${x}</li>`).join("")}</ul>`).join("")}</section>
  ${gruppen.map(([t, l]) => `<section><h2>${t}</h2><ul class="kacheln">${l.map(k).join("")}</ul></section>`).join("")}
  <section><h2>${gegen[0]}</h2>${blatt(`<div class="gegen">${gegen.slice(1).map(([t, l]) => `<div><h3>${t}</h3><ul>${l.map(x => `<li>${txt(x, nurRu)}</li>`).join("")}</ul></div>`).join("")}</div>`)}</section>`;
}
function station(n) {
  const s = ST[n - 1], mehr = s.zu ? `<a class="breit zweit" href="#${s.zu}">${fest(ui("Zum Nachschlagen: {}", T(BLATT[s.zu][0])))}</a>` : "";
  return `${kopf(s.name, "weg")}${blatt(`${s.wozu ? `<p class="wozu">${txt(s.wozu)}</p>` : ""}<p class="regel">${txt(s.regel)}</p><div class="tafel">${txt(s.tafel)}</div>${saetze(...s.bsp)}${hin(s.deutsch)}${s.woerter ? `<h2 class="klein">Wörter dazu</h2><ul class="neu">${s.woerter.map(([r, d]) => `<li>${ru(r)}<small>${d}</small></li>`).join("")}</ul>` : ""}`)}<a class="breit" href="#ueben-${n}">${U?.n === n && U.i ? "Weiter üben" : "Ausprobieren"}</a>${mehr}`;
}
const mischen = l => l.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const ZIEHEN = 5;
// Fünf Karten aus dem Vorrat. Falsches kommt am Ende wieder, bis alles einmal richtig war. erg: 1 auf Anhieb, 2 später richtig, 0 noch falsch
function neueRunde(n) {
  const alle = ST[n - 1].ueben, alt = U?.n === n ? U.karten : [], k = mischen(alle.map((_, i) => i)).sort((a, b) => alt.includes(a) - alt.includes(b)).slice(0, ZIEHEN);
  U = { n, i: 0, wahl: null, karten: k, reihe: k.map((_, i) => i), erg: Array(k.length).fill(null), folge: k.map(i => mischen(alle[i][2])) };
}
function ueben(n) {
  const s = ST[n - 1];
  if (U?.n !== n) neueRunde(n);
  if (U.i >= U.reihe.length) {
    const r = U.erg.filter(x => x === 1).length, w = ST[n];
    return `${kopf(s.name, "weg", true)}<div class="ende"><b>${HAKEN}</b><p>Station geschafft</p><p class="klein">${r === ZIEHEN ? "Alles auf Anhieb richtig!" : fest(ui("{} von {} auf Anhieb richtig, der Rest im zweiten Anlauf", r, ZIEHEN))}</p></div><a class="breit" href="#${w ? `station-${n + 1}` : "weg"}">${w ? fest(ui("Weiter: {}", T(w.name))) : "Zum Weg"}</a><button class="breit zweit" data-tu="nochmal">Noch einmal üben</button>`;
  }
  // mit ___ im Satz stehen Wörter der gelernten Sprache zur Wahl, ohne ___ Bedeutungen, bei Lesestationen Lautungen
  const p = U.reihe[U.i], [frage, satz, [gut], tipp] = s.ueben[U.karten[p]], w = U.wahl, da = w !== null, lesen = s.lesen, luecke = satz.includes("___"), ganz = satz.replace("___", () => gut), de = txt(frage, nurRu);
  const feld = da ? `<u class="r">${gut}</u>` : `<u><span class="unsichtbar">${T("Lücke")}</span>&nbsp;</u>`, opt = U.folge[p], zeigOpt = x => lesen ? fest(x) : luecke ? ru(x) : fest(T(x)), lang = opt.some(x => (luecke || lesen ? x : T(x)).length > 13);
  const zeig = lesen ? txt(tipp, x => `<b>${nurRu(x)}</b>`) : txt(tipp);
  return `${kopf("", `station-${n}`, lesen).replace(/<h1.*<\/h1>/, () => `<h1 class="schritte" tabindex="-1" aria-label="${fest(U.i < ZIEHEN ? ui("Aufgabe {} von {}", U.i + 1, ZIEHEN) : T("Wiederholung"))}">${U.erg.map((e, i) => `<i class="${e ? "r" : e === 0 ? "x" : ""}${i === p && !da ? " an" : ""}">${e ? ZEICHEN.r : e === 0 ? ZEICHEN.x : ""}</i>`).join("")}</h1>`)}
  <div class="luecke"><p>${lesen ? (da ? de : "Wie liest man das?") : U.i >= ZIEHEN ? fest(ui("Noch einmal: {}", de)) : de}</p><strong lang="${G.id}">${fest(satz.replace("___", () => feld))}</strong>${lesen ? (da ? `<span class="latein">${fest(gut)}</span>` : "") : mitLatein() ? `<span class="latein">${fest(umschrift(da ? ganz : satz))}</span>` : ""}${da ? hoeren(ganz) : ""}</div>
  <div class="tipp" role="status">${da ? `<p><b>${w === gut ? "Richtig." : "Nicht ganz."}</b> ${zeig}</p>` : ""}</div>
  <div class="antworten${lang ? " lang" : ""}">${opt.map(x => { const art = da ? (x === gut ? "r" : x === w ? "x" : "") : ""; return `<button data-tu="antwort" data-w="${x.replace(/"/g, "&quot;")}"${da ? ` disabled class="${art}"` : ""}>${art ? ZEICHEN[art] : ""}<span>${zeigOpt(x)}</span></button>`; }).join("")}</div><button class="breit" data-tu="weiter"${da ? "" : " hidden"}>Weiter</button>`;
}

/* ---------- Steuerung ---------- */
let zuletzt = "", merk = {}, herkunft = "weg", h = "weg";
const HAUPT = /^(weg|uebersicht)$/, istBlatt = x => Object.hasOwn(BLATT, x);
const hoch = x => HAUPT.test(x) ? null : x.startsWith("ueben-") ? (U && U.i >= U.reihe.length ? "weg" : x.replace("ueben", "station")) : istBlatt(x) ? herkunft === "weg" ? "uebersicht" : herkunft : "weg";
function zeigen(neu) {
  const [, art, n] = /^(station|ueben)-(\d+)$/.exec(h) || [], ok = n && ST[n - 1];
  if (neu && zuletzt) merk[zuletzt] = scrollY;
  if (neu && /^(weg|uebersicht|station-\d+)$/.test(h)) herkunft = h;
  if (neu && U && (U.i >= U.reihe.length || (art === "ueben" && +n !== U.n))) U = null;
  const uebt = ok && art === "ueben", b = !ok && istBlatt(h);
  app.className = uebt ? "voll" : h === "uebersicht" ? "breitseite uebersicht" : b ? "breitseite" : "";
  const html = uebt ? ueben(+n) : ok ? station(+n) : b ? kopf(BLATT[h][0], hoch(h)) + BLATT[h][1]() : h === "uebersicht" ? uebersicht() : weg();
  // die Betonung im sichtbaren Text mit einem eigenen Strich zeichnen, Attribute bleiben unberührt
  app.innerHTML = alles(html).replace(/>[^<]+</g, t => t.replace(/([а-яА-Я])\u0301/g, (_, v) => `<u class="b${v < "а" ? " gr" : ""}">${v}</u>`));
  // lange Blätter: Sprungleiste aus den Überschriften
  const h2 = [...app.querySelectorAll(".blatt > h2")];
  if (b && h2.length > 3) { const nav = document.createElement("nav"); nav.className = "sprung"; nav.setAttribute("aria-label", T("Auf dieser Seite")); h2.forEach(x => { const b = document.createElement("button"); b.textContent = x.textContent; b.onclick = () => x.closest(".blatt").querySelector("h2") === x ? x.closest(".blatt").scrollIntoView({ behavior: "smooth" }) : x.scrollIntoView({ behavior: "smooth" }); nav.append(b); }); app.querySelector(".blatt").before(nav); }
  app.querySelectorAll("table").forEach(t => { const d = document.createElement("div"); d.className = "breiter"; t.replaceWith(d); d.append(t); });
  if (neu) { scrollTo(0, HAUPT.test(h) ? merk[h] || 0 : 0); if (zuletzt) app.querySelector("h1")?.focus({ preventScroll: true }); zuletzt = h; springen(); }
}
// auf dem Weg gleich zur nächsten Station
function springen() { if (!stil.sheet) return; const d = app.querySelector(".dran"); if (h === "weg" && !merk.weg && d && d.getBoundingClientRect().bottom > innerHeight * .8) d.scrollIntoView({ block: "center" }); }
const TU = {
  heim() { o.heim(); return true; },
  latein() { S.latein = !S.latein; merken(); },
  n(d) { A.n = Math.min(30, Math.max(1, A.n + +d.i)); },
  antwort(d) { const p = U.reihe[U.i], gut = d.w === ST[U.n - 1].ueben[U.karten[p]][2][0]; U.wahl = d.w; U.erg[p] = gut ? (U.erg[p] === 0 ? 2 : 1) : 0; if (!gut) { U.reihe.push(p); U.neu = p; } },
  weiter() { if (U.neu !== undefined) { U.folge[U.neu] = mischen(U.folge[U.neu]); delete U.neu; } U.i++; U.wahl = null; const id = ST[U.n - 1].id; if (U.i >= U.reihe.length && !S.fertig.includes(id)) { S.fertig.push(id); merken(); } },
  nochmal() { neueRunde(U.n); },
  hoeren(d) { const u = new SpeechSynthesisUtterance(d.s.replace(/\u0301/g, "")); u.voice = stimme; u.lang = stimme.lang; u.rate = .85; speechSynthesis.cancel(); speechSynthesis.speak(u); return true; },
};
let zeit = 0;                                                            // ein doppelter Tipp soll nicht gleich die nächste Seite treffen
app.onclick = e => {
  if (e.target.closest(".breit, .antworten button")) { if (e.timeStamp - zeit < 300) { e.preventDefault(); return; } zeit = e.timeStamp; }
  const a = e.target.closest("a[href^='#']"); if (a) { if (e.ctrlKey || e.metaKey) return; e.preventDefault(); return o.gehe ? o.gehe(a.getAttribute("href").slice(1)) : api.zeigen(a.getAttribute("href").slice(1)); }
  const b = e.target.closest("[data-tu]"); if (!b) return;
  const { tu, i } = b.dataset; if (TU[tu] ? TU[tu](b.dataset) === true : void (A[tu] = +i)) return;
  zeigen(false);
  (app.querySelector(tu === "antwort" ? '[data-tu="weiter"]' : tu === "weiter" || tu === "nochmal" ? "h1" : `[data-tu="${tu}"]${i ? `[data-i="${i}"]` : ""}`))?.focus({ preventScroll: true });
};
const neueStimme = () => { if (stimmeSuchen()) zeigen(false); };
stimmeSuchen(); window.speechSynthesis?.addEventListener?.("voiceschanged", neueStimme);
const api = {
  zeigen(ort) { h = ort || "weg"; zeigen(true); },
  ueber: hoch, ort: () => h, nummer,
  stand(s) { if (s.fertig) S.fertig = s.fertig.map(String); if (s.latein !== undefined) S.latein = s.latein; zeigen(false); },
  // nur für Prüfungen: schickt jede Karte einmal durch die Übersetzung
  pruefen() { ST.forEach(s => s.ueben.forEach(([f, satz, opt, tipp]) => { txt(f); txt(tipp); if (!satz.includes("___") && !s.lesen) opt.forEach(T); })); },
  zu() { window.speechSynthesis?.removeEventListener?.("voiceschanged", neueStimme); app.onclick = null; app.innerHTML = ""; },
};
api.zeigen(o.ort);
return api;
};

/* Bausteine für die Inhaltsdateien (<ziel>.js). Sie geben Text mit [[...]] zurück, der erst beim Anzeigen übersetzt und gefüllt wird. Deshalb motor.js vor den Inhalten laden. */
window.GRAMMATIK_MOTOR.bau = (() => {
  const zelle = (x, t = "td") => { const [, k, r] = /^(?:(\w):)?([^]*)$/.exec(x), [a, ...b] = r.split("|"); return `<${t}${k ? ` class="${k}"` : ""}>${a}${b.map(y => `<small>${y}</small>`).join("")}</${t}>`; };
  // tab("Kopf ; Kopf", "Zelle|klein ; Zelle", ...): eine Zeile je Text, "m:er" gibt der Zelle die Farbe m. Leerer Kopf: keine Kopfzeile. art "erste": die erste Spalte ist fett
  const reihe = (z, t, art) => `<tr>${z.split(/ ?; ?/).map((x, i) => zelle(x, art && i === 0 ? "th" : t)).join("")}</tr>`;
  const tabArt = (art, k, ...z) => `<table class="fragen ${art}">${k ? reihe(k, "th") : ""}${z.map(x => reihe(x, "td", art.includes("erste"))).join("")}</table>`, tab = (...x) => tabArt("", ...x);
  const wandel = (...l) => `<table class="wandel">${l.map(x => x.split(/ ?; ?/)).map(([a, b, d]) => `<tr><td>[[${a}]]${d ? `<small>${d}</small>` : ""}</td><td class="pfeil"></td><td>[[${b}]]</td></tr>`).join("")}</table>`;
  // satz("Do|Hilfswort ; you ; like|Grundform"): Wörter als Kästchen in ihrer Reihenfolge, "V:" hebt eins hervor
  const satz = (...l) => l.map(s => `<p class="satzbau">${s.split(/ ?; ?/).map(x => { const [, k, w, , n] = /^(?:(\w):)?([^|]*)(\|(.*))?$/.exec(x); return `<span${k ? ` class="${k}"` : ""}>[[${w}]]${n ? `<small>${n}</small>` : ""}</span>`; }).join("")}</p>`).join("");
  // Zeitstrahl, jetzt liegt bei 120 von 200: p40 Punkt, s40-120 Strecke, w20-100 Welle, d20-180 viele Punkte
  const strahl = (was, unter = "") => `<figure class="strahl"><svg viewBox="0 0 200 40" aria-hidden="true"><path class="achse" d="M4 22h188M186 16l7 6-7 6M120 13v18"/>${was.split(" ").map(x => { const a = x[0], [v, b] = x.slice(1).split("-").map(Number);
    return a === "p" ? `<circle cx="${v}" cy="22" r="7"/>` : a === "s" ? `<path class="dick" d="M${v} 22H${b}"/>` : a === "w" ? `<path class="welle" d="M${v} 22q4 -13 8 0${"t8 0".repeat(Math.round((b - v) / 8) - 1)}"/>` : `<path class="viele" d="M${v} 22H${b}"/>`; }).join("")}<text x="120" y="10" text-anchor="middle">jetzt</text></svg>${unter ? `<figcaption>${unter}</figcaption>` : ""}</figure>`;
  const zeilen = s => s.trim().split(/\n\s*/), paar = x => x.split(/ = /);
  // Stationen kurz schreiben: bsp "fremd = eigen" je Zeile, woerter "fremd = eigen; ...", ueben "Frage | Satz ___ | richtig / falsch / falsch | Tipp" je Zeile
  const station = s => ({ ...s, bsp: zeilen(s.bsp).map(paar), ...(s.woerter ? { woerter: s.woerter.trim().split(/;\s*/).map(paar) } : {}), ueben: zeilen(s.ueben).map(z => { const [f, t, o, tipp] = z.split(/ \| /); return [f, t, o.split(" / "), tipp]; }) });
  const verben = s => zeilen(s).map(z => z.split(/ ?; ?/));
  // sechs("habl", "hablo hablas ..."): sechs Formen, was nach dem Stamm kommt, wird hervorgehoben; _ steht für ein Leerzeichen
  const sechs = (stamm, s) => s.trim().split(/\s+/).map(x => x.replace(/_/g, " ")).map(x => { const [, v, w] = /^(.* |[^ ]*’)?(.*)$/.exec(x); return (v || "") + (stamm && w.startsWith(stamm) && w !== stamm ? `${stamm}{V:${w.slice(stamm.length)}}` : stamm && w === stamm ? w : `{V:${w}}`); });
  const pers = P => f => `<table class="person">${[0, 1, 2].map(i => `<tr>${[i, i + 3].map(k => `<td>[[${P[k][0]}]]<small>${P[k][1]}</small></td><td>[[${f[k]}]]</td>`).join("")}</tr>`).join("")}</table>`;
  return { sechs, pers, tab, tabArt, wandel, satz, strahl, station, zeilen, paar, verben };
})();

/* The names the site uses for this engine */
Object.defineProperty(window, "GRAMMAR", { get: () => Object.fromEntries(Object.entries(window.GRAMMATIK || {}).map(([id, g]) => [id, { source: g.quelle }])) });
window.GRAMMAR_ENGINE = (box, o) => {
  const inside = place => ({ path: "weg", overview: "uebersicht" })[place] || place.replace(/^practice-/, "ueben-");
  const outside = place => place && (({ weg: "path", uebersicht: "overview" })[place] || place.replace(/^ueben-/, "practice-"));
  const engine = window.GRAMMATIK_MOTOR(box, {
    ziel: o.target, erkl: o.explain, fertig: o.done, latein: o.latin, ort: inside(o.place), css: o.css,
    heim: o.home, gehe: place => o.go(outside(place)), merken: ({ fertig, latein }) => o.save({ done: fertig, latin: latein }), fehlt: o.missing,
  });
  return {
    show: place => engine.zeigen(inside(place)), parent: place => outside(engine.ueber(inside(place))), place: () => outside(engine.ort()),
    update: ({ done, latin }) => engine.stand({ fertig: done, latein: latin }), close: engine.zu,
  };
};
