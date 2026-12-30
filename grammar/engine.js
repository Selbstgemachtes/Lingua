/* The grammar as a component: a path of stations, an overview, exercises. The content of each language is in <target>.js, the translation of its explanations in <target>-<explain>.js.

   const g = GRAMMAR_ENGINE(element, { target: "ru", explain: "en", done: ["1"], latin: true, place: "path", css: "grammar.css",
     save({ done, latin }) {},           // something changed, please store it
     go(place) {},                       // someone tapped a link; call g.show(place) afterwards
     home() {},                          // if given, the two main pages have a button for it at the top left
     title: false,                       // the two main pages show no title of their own, because the page around has a header
     missing(text) {} });                // only for tests: a text without a translation
   g.show(place)     place: path, overview, station-3, practice-3 or the name of a sheet
   g.parent(place)   the page one level up (for the back button), null on the main pages
   g.place()         where we are
   g.update({ done, latin })             take over progress from outside, for example from the account
   g.close()         clean up
   Everything lives in a shadow tree, so class names of the page and of the grammar don't collide.

   A station says one thing at a time: note = its one main point, forms = a small table of irregular forms with formsHint above it, more = finer points, folded away.
   Texts: [[...]] is the language being learnt, {X:...} inside highlights an ending. Everything else is explanation and gets translated, piece by piece between two tags. */
window.GRAMMAR_ENGINE = (host, o) => {
const G = window.GRAMMAR[o.target], W = window.GRAMMAR_TEXTS?.[`${o.target}-${o.explain}`] || {}, COMMON = o.explain === "de" ? null : window.GRAMMAR_TEXTS?.["engine-" + o.explain] || {};
const S = { done: (o.done || []).map(String), latin: o.latin ?? true };
const save = () => o.save?.({ done: [...S.done], latin: S.latin });
const A = { ...G.start };                                                // what is selected in the overview
let U = null;                                                            // the running exercise
const root = host.shadowRoot || host.attachShadow({ mode: "open" });
root.innerHTML = `<link rel="stylesheet" href="${o.css || "grammar.css"}"><main id="app" lang="${o.explain}" data-script="${G.transliterate ? "other" : "same"}"></main>`;
const app = root.querySelector("main"), styles = root.querySelector("link");
// show and scroll only once the styles are there, otherwise the heights are wrong
if (!styles.sheet) { app.style.opacity = 0; styles.onload = styles.onerror = () => { app.style.opacity = ""; scrollToCurrent(); }; }

const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const BACK = svg("M15 5l-7 7 7 7"), CHECK = svg("M5 12.500l4.500 4.500L19 7.500"), HOME = svg("M4 11.500L12 5l8 6.500M6.500 10v9h11v-9"), MIX = svg("M4 7h3.500c4 0 5 10 9 10H20M4 17h3.500c1.500 0 2.600-1.400 3.500-3.100M13.500 9.500C14.300 8 15.200 7 16.500 7H20M17.500 4.500L20 7l-2.500 2.500M17.500 14.500L20 17l-2.500 2.500");

/* ---------- Translating ---------- */
// What an explaining language writes entirely itself (stations, replacements) is already finished
const OWN = new Set(), collect = x => typeof x === "string" ? x.split(/<[^>]*>/).forEach(t => OWN.add(t.trim())) : x && typeof x === "object" && Object.values(x).forEach(collect);
collect(W.stations); collect(W.replacements);
const joined = s => s.replace(/(^|[\s(:])-(?=[\p{L}{])/gu, "$1-\u2060").replace(/ (?=[?!:;»])/g, "\u00a0");                  // an ending never loses its hyphen at the end of a line, French marks stay with their word
const T = s => {
  const [, a, k, z] = /^(\s*)([^]*?)(\s*)$/.exec(s); if (!/\p{Script=Latin}{2}/u.test(k.replace(/\[\[.*?\]\]/g, ""))) return s;
  const t = W[k] ?? COMMON?.[k]; if (t === undefined && !OWN.has(k) && o.explain !== G.source) o.missing?.(k);
  return a + joined(t ?? k.replace(/@\w+$/, "")) + z;                            // "Weg@reiter": the same text with another meaning
};
const ui = (s, ...x) => T(s).replace(/\{\}/g, () => x.shift());
// Finished pieces stand between \x02 and \x03 and are not translated again
const fixed = s => "\x02" + s.replace(/[\x02\x03]/g, "") + "\x03";
const eachPiece = (html, f) => html.split(/(\x02[^\x03]*\x03|<[^>]*>)/).map((t, i) => i % 2 ? t[0] === "<" ? t.replace(/ aria-label="([^"\x02]+)"/, (_, x) => ` aria-label="${T(x)}"`) : t : f(t)).join("");
const finish = html => eachPiece(html, T).replace(/[\x02\x03]/g, "");

/* ---------- Showing the language being learnt ---------- */
const showsLatin = () => !!G.transliterate && S.latin, transliterate = s => G.transliterate(s, o.explain);
const plain = s => s.replace(/\{\w:([^}]*)\}/g, "$1");
const foreignOnly = s => fixed(`<span class="foreign${plain(s).length < 14 ? " nowrap" : ""}" lang="${G.id}">${joined(s).replace(/\{(\w):([^}]*)\}/g, '<b class="$1">$2</b>')}</span>`);
const foreign = s => foreignOnly(s) + (showsLatin() && /[а-яё]/i.test(s) ? " " + fixed(`<span class="latin" lang="${G.id}-Latn">${joined(transliterate(s))}</span>`) : "");
const text = (s, full = foreign, loose = x => x) => eachPiece(s, t => t.trim() ? fixed(T(t).split(/(\[\[.*?\]\])/).map((x, i) => i % 2 ? full(x.slice(2, -2)) : loose(x)).join("")) : t);
// Running explanations stay free of Latin letters: every word of the other script stands out, and with Latin letters on a tap shows how to read it
const inline = s => showsLatin() && /[а-яё]/i.test(s) && /\p{L}/u.test(transliterate(s)) ? foreignOnly(s).replace('<span class="foreign', () => `<span role="button" tabindex="0" data-action="peek" data-latin="${joined(transliterate(s))}" class="foreign peek`) : foreignOnly(s);
const loose = s => G.transliterate ? s.replace(/(?:-\u2060?)?[а-яё][а-яё\u0301\u2060-]*/gi, x => inline(x)) : s;
const running = s => text(s, inline, loose);

/* ---------- Building blocks ---------- */
const roundButton = back => back ? `<a class="round" href="#${back}" aria-label="Zurück">${BACK}</a>` : o.home ? `<button class="round" data-action="home" aria-label="Startseite">${HOME}</button>` : "<i></i>";
const header = (title, back, noLatin) => `<header class="top">${roundButton(back)}<h1 tabindex="-1">${title}</h1>${noLatin || !G.transliterate ? "<i></i>" : `<button class="abc" data-action="latin" aria-pressed="${S.latin}" aria-label="Lateinische Buchstaben">abc<small>${S.latin ? "an@abc" : "aus@abc"}</small></button>`}</header>`;
const MARKS = { right: svg("M5 12.500l4.500 4.500L19 7.500"), wrong: svg("M7 7l10 10M17 7L7 17") };
const tabs = active => `<nav class="tabs">${[["path", "Weg@reiter"], ["overview", "Übersicht"]].map(([id, n]) => `<a href="#${id}"${id === active ? ' aria-current="page"' : ""}>${n}</a>`).join("")}</nav>`;
const chips = (field, names, kind = "chips") => `<div class="${kind}">${names.map((n, i) => `<button data-action="${field}" data-i="${i}" aria-pressed="${A[field] === i}">${text(n, foreignOnly)}</button>`).join("")}</div>`;
const sheet = (...x) => `<section class="sheet">${x.join("")}</section>`;
const hint = (...x) => `<div class="hint">${x.map(z => `<p>${running(z)}</p>`).join("")}</div>`;
const CASES = G.cases || [], PERSON_WORDS = G.persons.map(p => p[0]), GLOSSES = G.persons.map(p => p[1]);
const sentences = (...l) => `<ul class="examples">${l.map(([r, d]) => `<li>${foreign(r)}<small>${d}</small>${listen(r)}</li>`).join("")}</ul>`;
const list = (...l) => `<table class="words">${l.map(([r, d]) => `<tr><td>${foreign(r)}</td><td>${d}</td></tr>`).join("")}</table>`;
const grid = l => `<ul class="grid">${l.map(([a, b]) => `<li><b>${a}</b>${foreign(b)}</li>`).join("")}</ul>`;
const byPerson = f => `<table class="persons">${[0, 1, 2].map(i => `<tr>${[i, i + 3].map(k => `<td>${foreign(PERSON_WORDS[k])}<small>${GLOSSES[k]}</small></td><td>${foreign(f[k])}</td>`).join("")}</tr>`).join("")}</table>`;
const byPersonGloss = f => `<table class="persons">${[0, 1, 2].map(i => `<tr>${[i, i + 3].map(k => `<td><small>${GLOSSES[k]}</small></td><td>${foreign(f[k])}</td>`).join("")}</tr>`).join("")}</table>`;
const fourForms = (lines, heads = ["er", "es", "sie", "viele"]) => `<table class="centered"><tr>${heads.map(k => `<th>${k}</th>`).join("")}</tr>${lines.map(z => `<tr>${z.map(x => `<td>${foreign(x)}</td>`).join("")}</tr>`).join("")}</table>`;
const forms = f => `<ul class="forms">${CASES.map((c, i) => `<li><span class="${c.id}">${c.name}<small>${c.de.split("?")[0]}?</small></span><span>${foreign(f[i])}</span></li>`).join("")}</ul>`;
// Table of endings: the rows are the cases. "=" means like nominative or genitive
const endings = (columns, lines) => `<table class="endings"><tr><th></th>${columns.map(s => `<th>${s}</th>`).join("")}</tr>${lines.map((z, i) => `<tr><th class="${CASES[i].id}">${CASES[i].name}</th>${z.split(" ").map(e => `<td>${e === "=" ? "<small>wie N / G</small>" : e === "0" ? "<small>–</small>" : foreign(e)}</td>`).join("")}</tr>`).join("")}</table>`;

// Reading aloud only with a voice of that language on the device, otherwise there is no button
let voice = null;
const findVoice = () => { const previous = voice; voice = window.speechSynthesis?.getVoices().find(v => v.lang.slice(0, 2).toLowerCase() === G.voice) || null; return previous !== voice; };
const SPEAKER = svg("M4 9.5v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 010 6M18 6.500a8 8 0 010 11");
const listen = s => voice ? fixed(`<button class="listen" data-action="listen" data-s="${plain(s)}" aria-label="${ui("Anhören: {}", plain(s).replace(/\u0301/g, ""))}">${SPEAKER}</button>`) : "";

const LINE = '<svg viewBox="0 0 60 20" aria-hidden="true"><path d="M4 10h52" stroke="var(--accent)" stroke-width="9" stroke-linecap="round" stroke-dasharray=".1 13"/></svg>', DOT = '<svg viewBox="0 0 60 20" aria-hidden="true"><path d="M4 10h38" stroke="var(--accent)" stroke-width="5" stroke-linecap="round"/><circle cx="48" cy="10" r="8" fill="var(--play)"/></svg>';
const B = window.GRAMMAR_ENGINE.blocks;
const SHEETS = G.sheets({ ...B, T, G: { ...G, ...W.replacements }, CASES, A, PERSON_WORDS, GLOSSES, LINE, DOT, sheet, chips, hint, sentences, list, grid, byPerson, byPersonGloss, fourForms, forms, endings, listen, foreign, foreignOnly, text });
Object.assign(SHEETS, W.sheets?.(SHEETS));
const ST = G.stations.map(s => ({ ...s, ...W.stations?.[s.id] })), numberOf = id => ST.findIndex(s => s.id === id) + 1;
// A review { id, t, review: [station ids] } has no cards of its own, it mixes those of its stations. pool[i] = the station card i comes from
ST.forEach(s => { if (!s.review) return; const l = s.review.map(id => ST[numberOf(id) - 1]); Object.assign(s, { extra: true, name: "Kurz gemischt", pool: l.flatMap(x => x.practice.map(() => x.id)), practice: l.flatMap(x => x.practice) }); });

/* ---------- Pages ---------- */
const mainTitle = () => o.title === false ? `<h1 tabindex="-1" style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)">${G.title}</h1>` : header(G.title, "", true);
// Stations marked extra (reviews, numbers, time, prices) were added later. Someone who is already past one is not sent back, and a part is done without them
const isDone = s => S.done.includes(s.id);
const nextStation = () => { const past = ST.findLastIndex(s => !s.extra && isDone(s)); return ST.findIndex((s, i) => !isDone(s) && !(s.extra && i < past)) + 1; };
const shownNumber = n => ST.slice(0, n).filter(s => !s.review).length;       // reviews have a sign instead of a number
const summary = s => s.review ? fixed(ui("{} Karten aus {} Stationen", REVIEW_DRAW, s.review.length)) : text(s.short, foreignOnly, loose);
function pathPage() {
  const current = nextStation(), X = [12, 42, 60, 44, 16, 40, 60];
  return `${mainTitle()}${tabs("path")}<div class="path">${G.parts.map((t, k) => { const l = ST.map((s, i) => ({ ...s, n: i + 1 })).filter(s => s.t === k), p = l.map((s, i) => [X[i % 7] + 32, i * 88 + 44]);
    const complete = l.every(s => s.extra || isDone(s)); return `<details${complete && !l.some(s => s.n === current) ? "" : " open"}><summary><h2>${t}</h2>${complete ? `<span class="ok">${CHECK}geschafft</span>` : ""}</summary><div class="trail"><svg viewBox="0 0 160 ${l.length * 88}" preserveAspectRatio="none" style="width:160px;height:${l.length * 88}px" aria-hidden="true"><path d="M${p[0]}${p.slice(1).map(([x, y], i) => `C${p[i][0]} ${p[i][1] + 44} ${x} ${y - 44} ${x} ${y}`).join("")}"/></svg><ol>${l.map((s, i) => { const f = isDone(s); return `<li style="--x:${X[i % 7]}px" class="${f ? "done" : s.n === current ? "current" : ""}${s.review ? " review" : ""}"><a href="#station-${s.n}"><i>${f ? CHECK : s.review ? MIX : shownNumber(s.n)}</i><span><strong>${s.name}${f ? '<span class="visually-hidden">, geschafft</span>' : ""}</strong><small>${summary(s)}</small></span></a></li>`; }).join("")}</ol></div></details>`; }).join("")}</div>`;
}
function overviewPage() {
  const { facts, groups, contrast } = G.overview, k = ([id, sample, name = SHEETS[id][0]]) => sample ? `<li><a href="#${id}"><strong>${name}</strong>${foreignOnly(sample)}</a></li>`
    : `<li class="main-tile"><a href="#${id}"><strong>${name}</strong><span>${CASES.map(c => `<b class="${c.id}">${T(c.name)[0]}</b>`).join("")}</span></a></li>`;
  return `${mainTitle()}${tabs("overview")}
  <section class="facts">${facts.map(([t, l]) => `<p>${t}</p><ul>${l.map(([n, x]) => `<li><b>${n}</b>${x}</li>`).join("")}</ul>`).join("")}</section>
  ${groups.map(([t, l]) => `<section><h2>${t}</h2><ul class="tiles">${l.map(k).join("")}</ul></section>`).join("")}
  <section><h2>${contrast[0]}</h2>${sheet(`<div class="contrast">${contrast.slice(1).map(([t, l]) => `<div><h3>${t}</h3><ul>${l.map(x => `<li>${text(x, foreignOnly)}</li>`).join("")}</ul></div>`).join("")}</div>`)}</section>`;
}
function station(n) {
  const s = ST[n - 1], start = `<a class="action" href="#practice-${n}">${U?.n === n && U.i ? "Weiter üben" : "Ausprobieren"}</a>`;
  if (s.review) return `${header(s.name, "path")}${sheet(`<p class="purpose">Das hast du zuletzt gelernt. Tippe auf eine Station, wenn du unsicher bist.</p><ul class="recap">${s.review.map(id => { const k = numberOf(id), x = ST[k - 1]; return `<li><a href="#station-${k}">${x.name}</a><p>${running(x.rule)}</p></li>`; }).join("")}</ul>`)}${start}`;
  const more = s.sheet ? `<a class="action secondary" href="#${s.sheet}">${fixed(ui("Zum Nachschlagen: {}", T(SHEETS[s.sheet][0])))}</a>` : "";
  return `${header(s.name, "path")}${sheet(`${s.purpose ? `<p class="purpose">${running(s.purpose)}</p>` : ""}<p class="rule">${running(s.rule)}</p><div class="board">${text(s.table)}</div>${sentences(...s.examples)}${hint(s.note)}${s.forms ? `<h2 class="small">Zum Merken</h2>${s.formsHint ? `<p class="purpose">${running(s.formsHint)}</p>` : ""}<div class="board">${text(s.forms)}</div>` : ""}${s.words ? `<h2 class="small">Wörter dazu</h2><ul class="new-words">${s.words.map(([r, d]) => `<li>${foreign(r)}<small>${d}</small></li>`).join("")}</ul>` : ""}${s.more ? `<details class="more"><summary>Noch genauer</summary><ul>${s.more.map(x => `<li>${running(x)}</li>`).join("")}</ul></details>` : ""}`)}${start}${more}`;
}
const shuffle = l => l.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const DRAW = 5, REVIEW_DRAW = 8;
// Five cards from the pool. Wrong ones return at the end until each was right once. results: 1 right at once, 2 right later, 0 still wrong
function newRound(n) {
  const { practice: all, pool } = ST[n - 1], previous = U?.n === n ? U.cards : [], mixed = shuffle(all.map((_, i) => i)).sort((a, b) => previous.includes(a) - previous.includes(b));
  // a review takes one card from every station before the second from any
  const turn = {}, k = pool ? shuffle(mixed.map(i => [turn[pool[i]] = (turn[pool[i]] || 0) + 1, i]).sort((a, b) => a[0] - b[0]).slice(0, REVIEW_DRAW).map(x => x[1])) : mixed.slice(0, DRAW);
  U = { n, i: 0, choice: null, cards: k, queue: k.map((_, i) => i), results: Array(k.length).fill(null), order: k.map(i => shuffle(all[i][2])) };
}
function practice(n) {
  const s = ST[n - 1];
  if (U?.n !== n) newRound(n);
  const size = U.cards.length;
  if (U.i >= U.queue.length) {
    const r = U.results.filter(x => x === 1).length, w = ST[n];
    return `${header(s.name, "path", true)}<div class="finish"><b>${CHECK}</b><p>${s.review ? "Wiederholung geschafft" : "Station geschafft"}</p><p class="small">${r === size ? "Alles auf Anhieb richtig!" : fixed(ui("{} von {} auf Anhieb richtig, der Rest im zweiten Anlauf", r, size))}</p></div><a class="action" href="#${w ? `station-${n + 1}` : "path"}">${w ? fixed(ui("Weiter: {}", T(w.name))) : "Zum Weg"}</a><button class="action secondary" data-action="again">Noch einmal üben</button>`;
  }
  // with ___ in the sentence the choices are words of the language, without ___ meanings, in reading stations sounds
  const p = U.queue[U.i], [question, sentence, [right], tip] = s.practice[U.cards[p]], w = U.choice, answered = w !== null, reading = s.reading, hasGap = sentence.includes("___"), full = sentence.replace("___", () => right), de = text(question, foreignOnly);
  const field = answered ? `<u class="right">${right}</u>` : `<u><span class="visually-hidden">${T("Lücke")}</span>&nbsp;</u>`, options = U.order[p], showOption = x => reading ? fixed(x) : hasGap ? foreign(x) : fixed(T(x)), long = options.some(x => (hasGap || reading ? x : T(x)).length > 13);
  const shownTip = reading ? text(tip, x => `<b>${foreignOnly(x)}</b>`, loose) : running(tip);
  return `${header("", `station-${n}`, reading).replace(/<h1.*<\/h1>/, () => `<h1 class="steps" tabindex="-1" aria-label="${fixed(U.i < size ? ui("Aufgabe {} von {}", U.i + 1, size) : T("Wiederholung"))}">${U.results.map((e, i) => `<i class="${e ? "right" : e === 0 ? "wrong" : ""}${i === p && !answered ? " active" : ""}">${e ? MARKS.right : e === 0 ? MARKS.wrong : ""}</i>`).join("")}</h1>`)}
  <div class="gap"><p>${reading ? (answered ? de : "Wie liest man das?") : U.i >= size ? fixed(ui("Noch einmal: {}", de)) : de}</p><strong lang="${G.id}">${fixed(sentence.replace("___", () => field))}</strong>${reading ? (answered ? `<span class="latin">${fixed(right)}</span>` : "") : showsLatin() ? `<span class="latin">${fixed(transliterate(answered ? full : sentence))}</span>` : ""}${answered ? listen(full) : ""}</div>
  <div class="feedback" role="status">${answered ? `<p><b>${w === right ? "Richtig." : "Nicht ganz."}</b> ${shownTip}</p>` : ""}</div>
  <div class="answers${long ? " long" : ""}">${options.map(x => { const kind = answered ? (x === right ? "right" : x === w ? "wrong" : "") : ""; return `<button data-action="answer" data-w="${x.replace(/"/g, "&quot;")}"${answered ? ` disabled class="${kind}"` : ""}>${kind ? MARKS[kind] : ""}<span>${showOption(x)}</span></button>`; }).join("")}</div><button class="action" data-action="next"${answered ? "" : " hidden"}>Weiter</button>`;
}

/* ---------- Control ---------- */
let last = "", scrolls = {}, origin = "path", h = "path";
const MAIN = /^(path|overview)$/, isSheet = x => Object.hasOwn(SHEETS, x);
const parentOf = x => MAIN.test(x) ? null : x.startsWith("practice-") ? (U && U.i >= U.queue.length ? "path" : x.replace("practice", "station")) : isSheet(x) ? origin === "path" ? "overview" : origin : "path";
function show(fresh) {
  const [, kind, n] = /^(station|practice)-(\d+)$/.exec(h) || [], ok = n && ST[n - 1];
  if (fresh && last) scrolls[last] = scrollY;
  if (fresh && /^(path|overview|station-\d+)$/.test(h)) origin = h;
  if (fresh && U && (U.i >= U.queue.length || (kind === "practice" && +n !== U.n))) U = null;
  const practising = ok && kind === "practice", b = !ok && isSheet(h);
  app.className = practising ? "full" : h === "overview" ? "columns overview" : b ? "columns" : "";
  const html = practising ? practice(+n) : ok ? station(+n) : b ? header(SHEETS[h][0], parentOf(h)) + SHEETS[h][1]() : h === "overview" ? overviewPage() : pathPage();
  // draw the stress in visible text with our own stroke, attributes stay untouched
  app.innerHTML = finish(html).replace(/>[^<]+</g, t => t.replace(/([а-яА-Я])\u0301/g, (_, v) => `<u class="stress${v < "а" ? " capital" : ""}">${v}</u>`));
  // answers that don't fit side by side go below each other, and stay so once answered
  const answers = app.querySelector(".answers"); if (answers) { if (U.choice === null) U.stacked = [...answers.children].some(x => x.scrollWidth > x.clientWidth); answers.classList.toggle("long", U.stacked || answers.classList.contains("long")); }
  // long sheets: a row of jump buttons made from the headings
  const h2 = [...app.querySelectorAll(".sheet > h2")];
  if (b && h2.length > 3) { const nav = document.createElement("nav"); nav.className = "jumps"; nav.setAttribute("aria-label", T("Auf dieser Seite")); h2.forEach(x => { const b = document.createElement("button"); b.textContent = x.textContent; b.onclick = () => x.closest(".sheet").querySelector("h2") === x ? x.closest(".sheet").scrollIntoView({ behavior: "smooth" }) : x.scrollIntoView({ behavior: "smooth" }); nav.append(b); }); app.querySelector(".sheet").before(nav); }
  app.querySelectorAll("table").forEach(t => { const d = document.createElement("div"); d.className = "scroll"; t.replaceWith(d); d.append(t); });
  if (fresh) { scrollTo(0, MAIN.test(h) ? scrolls[h] || 0 : 0); if (last) app.querySelector("h1")?.focus({ preventScroll: true }); last = h; scrollToCurrent(); }
}
// on the path go straight to the next station
function scrollToCurrent() { if (!styles.sheet) return; const d = app.querySelector(".current"); if (h === "path" && !scrolls.path && d && d.getBoundingClientRect().bottom > innerHeight * .8) d.scrollIntoView({ block: "center" }); }
let bubble = null;                                                       // the reading of one tapped word
const hideBubble = () => { bubble?.el.remove(); bubble = null; };
const ACTIONS = {
  home() { o.home(); return true; },
  peek(d, b) {
    const same = bubble?.word === b; hideBubble(); if (same) return true;
    const el = document.createElement("div"), at = b.getClientRects()[0], box = app.getBoundingClientRect(); el.className = "bubble"; el.setAttribute("role", "status"); el.lang = `${G.id}-Latn`; app.append(el); el.textContent = d.latin;
    el.style.left = `${Math.max(8, Math.min(at.left + at.width / 2 - el.offsetWidth / 2, document.documentElement.clientWidth - el.offsetWidth - 8)) - box.left}px`; el.style.top = `${at.top - box.top - el.offsetHeight - 6}px`;
    bubble = { el, word: b }; return true;
  },
  latin() { S.latin = !S.latin; save(); },
  n(d) { A.n = Math.min(30, Math.max(1, A.n + +d.i)); },
  answer(d) { const p = U.queue[U.i], right = d.w === ST[U.n - 1].practice[U.cards[p]][2][0]; U.choice = d.w; U.results[p] = right ? (U.results[p] === 0 ? 2 : 1) : 0; if (!right) { U.queue.push(p); U.repeated = p; } },
  next() { if (U.repeated !== undefined) { U.order[U.repeated] = shuffle(U.order[U.repeated]); delete U.repeated; } U.i++; U.choice = null; const id = ST[U.n - 1].id; if (U.i >= U.queue.length && !S.done.includes(id)) { S.done.push(id); save(); } },
  again() { newRound(U.n); },
  listen(d) { const u = new SpeechSynthesisUtterance(d.s.replace(/\u0301/g, "")); u.voice = voice; u.lang = voice.lang; u.rate = .85; speechSynthesis.cancel(); speechSynthesis.speak(u); return true; },
};
let lastTap = 0;                                                           // a double tap must not hit the next page as well
app.onclick = e => {
  if (e.target.closest(".action, .answers button")) { if (e.timeStamp - lastTap < 300) { e.preventDefault(); return; } lastTap = e.timeStamp; }
  const a = e.target.closest("a[href^='#']"); if (a) { if (e.ctrlKey || e.metaKey) return; e.preventDefault(); return o.go ? o.go(a.getAttribute("href").slice(1)) : api.show(a.getAttribute("href").slice(1)); }
  const b = e.target.closest("[data-action]"); if (b?.dataset.action !== "peek") hideBubble(); if (!b) return;
  const { action, i } = b.dataset; if (ACTIONS[action] ? ACTIONS[action](b.dataset, b) === true : void (A[action] = +i)) return;
  show(false);
  if ((action === "next" || action === "again") && app.querySelector("h1")?.getBoundingClientRect().top < 0) scrollTo(0, 0);  // the new question starts at its top
  (app.querySelector(action === "answer" ? '[data-action="next"]' : action === "next" || action === "again" ? "h1" : `[data-action="${action}"]${i ? `[data-i="${i}"]` : ""}`))?.focus({ preventScroll: true });
};
app.onkeydown = e => { if (e.key === "Escape" && bubble) { hideBubble(); e.stopPropagation(); } if ((e.key === "Enter" || e.key === " ") && e.target.matches("[role=button]")) { e.preventDefault(); e.target.click(); } };
const voicesChanged = () => { if (findVoice()) show(false); };
findVoice(); window.speechSynthesis?.addEventListener?.("voiceschanged", voicesChanged);
const api = {
  show(place) { h = place || "path"; show(true); },
  parent: parentOf, place: () => h, numberOf,
  update(s) { if (s.done) S.done = s.done.map(String); if (s.latin !== undefined) S.latin = s.latin; show(false); },
  // only for tests: sends every card through the translation once
  check() { ST.forEach(s => s.practice.forEach(([f, sentence, options, tip]) => { text(f); text(tip); if (!sentence.includes("___") && !s.reading) options.forEach(T); })); },
  close() { window.speechSynthesis?.removeEventListener?.("voiceschanged", voicesChanged); app.onclick = app.onkeydown = null; app.innerHTML = ""; },
};
api.show(o.place);
return api;
};

/* Building blocks for the content files (<target>.js). They return text with [[...]] that is translated and filled in only when shown. So load engine.js before the content. */
window.GRAMMAR_ENGINE.blocks = (() => {
  const cell = (x, t = "td") => { const [, k, r] = /^(?:([a-z]):)?([^]*)$/i.exec(x), [a, ...b] = r.split("|"); return `<${t}${k ? ` class="${k}"` : ""}>${a}${b.map(y => `<small>${y}</small>`).join("")}</${t}>`; };
  // table("Head ; Head", "Cell|small ; Cell", ...): one row per text, "m:er" gives the cell colour m. Empty head: no header row. kind "row-heads": the first column is bold
  const row = (z, t, kind) => `<tr>${z.split(/ ?; ?/).map((x, i) => cell(x, kind && i === 0 ? "th" : t)).join("")}</tr>`;
  const styledTable = (kind, k, ...z) => `<table class="centered ${kind}">${k ? row(k, "th") : ""}${z.map(x => row(x, "td", kind.includes("row-heads"))).join("")}</table>`, table = (...x) => styledTable("", ...x);
  const change = (...l) => `<table class="change">${l.map(x => x.split(/ ?; ?/)).map(([a, b, d]) => `<tr><td>[[${a}]]${d ? `<small>${d}</small>` : ""}</td><td class="arrow"></td><td>[[${b}]]</td></tr>`).join("")}</table>`;
  // sentence("Do|helper ; you ; like|infinitive"): words as boxes in their order, "V:" highlights one
  const sentence = (...l) => l.map(s => `<p class="word-order">${s.split(/ ?; ?/).map(x => { const [, k, w, , n] = /^(?:(\w):)?([^|]*)(\|(.*))?$/.exec(x); return `<span${k ? ` class="${k}"` : ""}>[[${w}]]${n ? `<small>${n}</small>` : ""}</span>`; }).join("")}</p>`).join("");
  // timeline, now is at 120 of 200: p40 dot, s40-120 stretch, w20-100 wave, d20-180 many dots
  const timeline = (marks, caption = "") => `<figure class="timeline"><svg viewBox="0 0 200 40" aria-hidden="true"><path class="axis" d="M4 22h188M186 16l7 6-7 6M120 13v18"/>${marks.split(" ").map(x => { const a = x[0], [v, b] = x.slice(1).split("-").map(Number);
    return a === "p" ? `<circle cx="${v}" cy="22" r="7"/>` : a === "s" ? `<path class="thick" d="M${v} 22H${b}"/>` : a === "w" ? `<path class="wave" d="M${v} 22q4 -13 8 0${"t8 0".repeat(Math.round((b - v) / 8) - 1)}"/>` : `<path class="dots" d="M${v} 22H${b}"/>`; }).join("")}<text x="120" y="10" text-anchor="middle">jetzt</text></svg>${caption ? `<figcaption>${caption}</figcaption>` : ""}</figure>`;
  const lines = s => s.trim().split(/\n\s*/), pair = x => x.split(/ = /);
  // Stations in short form: examples "foreign = own" per line, words "foreign = own; ...", practice "question | sentence ___ | right / wrong / wrong | tip" per line
  const station = s => s.review ? s : ({ ...s, examples: lines(s.examples).map(pair), ...(s.words ? { words: s.words.trim().split(/;\s*/).map(pair) } : {}), practice: lines(s.practice).map(z => { const [f, t, o, tip] = z.split(/ \| /); return [f, t, o.split(" / "), tip]; }) });
  const verbs = s => lines(s).map(z => z.split(/ ?; ?/));
  // six("habl", "hablo hablas ..."): six forms, what follows the stem is highlighted; _ stands for a space
  const six = (stem, s) => s.trim().split(/\s+/).map(x => x.replace(/_/g, " ")).map(x => { const [, v, w] = /^(.* |[^ ]*’)?(.*)$/.exec(x); return (v || "") + (stem && w.startsWith(stem) && w !== stem ? `${stem}{V:${w.slice(stem.length)}}` : stem && w === stem ? w : `{V:${w}}`); });
  const persons = P => f => `<table class="persons">${[0, 1, 2].map(i => `<tr>${[i, i + 3].map(k => `<td>[[${P[k][0]}]]<small>${P[k][1]}</small></td><td>[[${f[k]}]]</td>`).join("")}</tr>`).join("")}</table>`;
  return { six, persons, table, styledTable, change, sentence, timeline, station, lines, pair, verbs };
})();
