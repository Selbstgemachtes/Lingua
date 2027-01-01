{
  const PICTURES = window.PICTURES,
    FLAGS = window.FLAGS;
  const TEXTS = window.TEXTS,
    LANGUAGES = ["de", "en", "es", "ru", "fr", "it"]; // the order of the columns in words.js
  const INTERVALS = [0, 1, 3, 7, 16, 35, 90, 180, 365]; // days until the next repetition, per level: what is known well comes back ever less often
  const BARS = 5; // a word that is known well (level 5 and up) has this many bars
  const LEARNED = 3; // from this level on a word counts as learned
  const SET_SIZES = [5, 10, 20]; // so many words are learned at a time, people choose. A new one only comes once another one is known
  const CHALLENGE_TIMES = [30, 60, 120]; // seconds

  const $ = s => document.querySelector(s),
    app = $("#app");
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const two = n => String(n).padStart(2, "0");
  const dayNumber = (d = new Date()) => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  const shuffle = a => {
    a = [...a];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const { FORMAT, partId, copy } = window.STORAGE; // the storage format is described in storage.js

  const ICONS = {
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.700 5.700 6.300.800-4.600 4.300 1.200 6.200L12 17l-5.600 3 1.200-6.200L3 9.500l6.300-.8z"/></svg>',
    yes: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13l5 5L20 6"/></svg>',
    no: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/></svg>',
    eyeOff:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/><path d="M4 20L20 4"/></svg>',
    swap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h15l-4-4M20 15H5l4 4"/></svg>',
    light:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M18.700 5.300l-1.400 1.400M6.700 17.300l-1.400 1.400"/></svg>',
    dark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.500A8.500 8.500 0 019.500 4a8.500 8.500 0 1010.500 10.500z"/></svg>',
    statistics:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4v13a3 3 0 003 3h13M8 15l4-4.500 3 2.500 5-7"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.800"/><path d="M12 11v5.200M12 7.700h.01"/></svg>',
    clock:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="13.500" r="7.500"/><path d="M12 9.500v4l2.500 1.500M9.500 2.500h5"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    sliders:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h9M18 7h2M4 17h2M11 17h9"/><circle cx="15.500" cy="7" r="2.500"/><circle cx="8.500" cy="17" r="2.500"/></svg>',
    wordbook:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6.500C10 5 7 4.500 3.500 5v13.500c3.500-.5 6.500 0 8.500 1.500 2-1.500 5-2 8.500-1.500V5C17 4.500 14 5 12 6.500zM12 6.500V20"/></svg>',
    flag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 21V4h12l-2.500 4.500L18 13H6"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11M4.500 6h.01M4.500 12h.01M4.500 18h.01"/></svg>',
    dice: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><rect x="3.500" y="3.500" width="17" height="17" rx="4.500"/><g fill="currentColor" stroke="none"><circle cx="8.300" cy="8.300" r="1.600"/><circle cx="15.700" cy="8.300" r="1.600"/><circle cx="12" cy="12" r="1.600"/><circle cx="8.300" cy="15.700" r="1.600"/><circle cx="15.700" cy="15.700" r="1.600"/></g></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    shuffle:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h3.500c2 0 3.200 1 4.200 2.600l2.600 4.800c1 1.600 2.200 2.600 4.200 2.600H21M3 17h3.500c1.500 0 2.600-.6 3.500-1.600M14 8.600C14.900 7.600 16 7 17.500 7H21M18 4l3 3-3 3M18 14l3 3-3 3"/></svg>',
    undo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 4L4 8l4 4M4.500 8H14a6 6 0 010 12H8"/></svg>',
    house:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11.500L12 4.500l8 7M6.500 10v9.500h11V10"/></svg>',
    hand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12V5.200a1.700 1.700 0 013.400 0V11l5 1c1.500.300 2.400 1.600 2.100 3l-.8 4c-.3 1.400-1.300 2.500-2.800 2.500h-4.200c-1 0-1.900-.5-2.500-1.300L5.500 15.500c-1-1.500.9-3 2.200-1.900L9 14.800"/></svg>',
    trophy:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.500 4h9v6a4.500 4.500 0 01-9 0zM7.500 6H4.500c0 3 1 4.500 3.300 5M16.500 6h3c0 3-1 4.500-3.300 5M12 14.500V18M8.500 20h7"/></svg>',
    flame:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c1 4 5.500 6 5.500 11a5.500 5.500 0 01-11 0c0-2.500 1.500-4 2.500-5 .3 1.500 1 2.300 2 2.500C11.500 9 11 6 12 3z"/></svg>',
    cards:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="7" width="11" height="14" rx="2.500"/><path d="M9 3.500h8.500A2.500 2.500 0 0120 6v11"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.600c0-1.200 1.300-1.900 2.300-1.300l11 7.400c.9.600.9 2 0 2.600l-11 7.400c-1 .6-2.300-.1-2.300-1.300z"/></svg>',
    level1:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21v-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M12 16.500C7.800 16.800 5.800 14.300 5.800 11c3.800 0 6.200 2 6.200 5.500zM12 15c0-3.500 2.400-5.500 6.200-5.500 0 3.300-2 5.800-6.200 5.500z" fill="currentColor"/><path d="M5 21h14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
    level2:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21V9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M12 19c-4 .3-6.200-1.800-6.500-5 3.900 0 6.500 1.700 6.500 5zM12 15.500c0-3.300 2.600-5 6.500-5-.3 3.200-2.500 5.300-6.500 5zM12 11.500C8.600 11.500 7 9.400 7 6.500c3.200 0 5 1.800 5 5zM12 9.500c0-3.300 1.700-5.500 5-6 .2 3.400-1.500 6-5 6z" fill="currentColor"/><path d="M5 21h14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
    level3:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21v-8" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/><path d="M12 17l3-2.500M12 16l-2.500-2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><g fill="currentColor"><circle cx="12" cy="6.300" r="4.700"/><circle cx="7.300" cy="10" r="4"/><circle cx="16.700" cy="10" r="4"/><rect x="7" y="8" width="10" height="6" rx="2"/></g><path d="M5 21h14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
    sound:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 010 6M18 6.500a8 8 0 010 11"/></svg>',
    logo: '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="9" y="3" width="18" height="23" rx="4" fill="#f4a07a" transform="rotate(10 18 14)"/><rect x="5" y="5" width="18" height="23" rx="4" fill="#0f5560"/><path d="M14 21c-4-3-5.500-4.600-5.500-7a2.900 2.900 0 015.500-1.300A2.900 2.900 0 0119.500 14c0 2.400-1.500 4-5.500 7z" fill="#fff"/></svg>',
  };

  /* ---------- Storage: this device first, the account (account.js) follows ---------- */
  const S = { docs: {}, outdated: false };
  const STORE_KEY = "lingua";

  const SETTINGS = new Set(["levels", "position", "cards", "direction", "siteLanguage", "themeMode", "scope", "topic", "priority", "setSize"]); // carry the time of the last change, the newer one wins across devices
  function store(id, data) {
    const before = S.docs[id];
    if (readStore()) data = joinLate(id, data, before); // another tab has saved something since "data" was put together
    if (id !== "siteLanguage" && !S.docs.siteLanguage) store("siteLanguage", { code: siteLanguage() }); // otherwise the language would change on the next visit
    if (S.docs.format?.version !== FORMAT && !S.outdated && id !== "format" && id !== "siteLanguage") store("format", { ...S.docs.format, version: FORMAT });
    S.docs[id] = SETTINGS.has(id) ? { ...data, changed: Math.max(Date.now(), (S.docs[id]?.changed || 0) + 1) } : data; // the latest choice wins even if the clock was ahead once
    save(id);
  }
  function joinLate(id, data, before) {
    const stored = S.docs[id];
    if (!stored) return data;
    if (id === "cards") return window.STORAGE.combineCards(data, stored, before?.topics);
    return window.STORAGE.combine(id, SETTINGS.has(id) ? { ...data, changed: Infinity } : data, stored, true);
  }
  function erase(id) {
    readStore();
    if (id in S.docs) {
      delete S.docs[id];
      save(id);
    }
  }
  function save(id) {
    if (S.outdated) return;
    writeStore();
    ACCOUNT?.changed(id);
  }
  // The current key of a word that was merged into another one
  const currentKey = k => (Object.hasOwn(MERGED, k) ? MERGED[k] : k);
  // The stored progress comes from a newer version of the site: overwrite nothing, ask for a reload
  function outdated() {
    notify(T().outdated, T().reload, () => location.reload());
  }
  // The id of this device for the daily counts
  const DEVICE_KEY = "lingua-device";
  let deviceCache = null;
  function deviceId(fresh) {
    if (deviceCache && !fresh) return deviceCache;
    try {
      deviceCache = (!fresh && localStorage.getItem(DEVICE_KEY)) || Array.from(crypto.getRandomValues(new Uint8Array(6)), b => (b % 36).toString(36)).join("");
      localStorage.setItem(DEVICE_KEY, deviceCache);
    } catch {
      deviceCache = "0";
    }
    return deviceCache;
  }
  function resetProgress(p) {
    readStore();
    store("cards", { topics: cards() }); // the chosen topics stay
    const fresh = window.STORAGE.withoutProgress(S.docs, p);
    for (const id of Object.keys(S.docs))
      if (!(id in fresh)) erase(id);
      else if (fresh[id] !== S.docs[id] && JSON.stringify(fresh[id]) !== JSON.stringify(S.docs[id])) store(id, fresh[id]);
    // The time comes last: it tells the account's other devices that their old progress no longer counts
    const g = p && `grammar-${targetLanguage()}`,
      now = Date.now();
    if (g in S.docs) erase(g);
    if (ACCOUNT) store("reset", { at: { ...S.docs.reset?.at, [p || "all"]: now, ...(p ? { [g]: now } : {}) } });
    forgetMet();
    round = null;
    lastAnswer = null;
    run = null;
  }
  let ACCOUNT = null; // see account.js
  let INSTALL = null; // see install.js
  let storedText = null,
    storageFull = 0, // when saving failed last
    retry = 0;
  // Says whether it worked
  function writeStore() {
    if (S.outdated) return false;
    const t = JSON.stringify({ docs: S.docs });
    try {
      localStorage.setItem(STORE_KEY, t);
      storedText = t;
    } catch {
      storageFull = Date.now();
      notify(T().notSaved);
      clearTimeout(retry);
      retry = setTimeout(() => localStorage.getItem(STORE_KEY) === storedText && writeStore(), 1e4); // there may be space again
      return false;
    }
    if (S.docs.levels) ACCOUNT?.keep();
    return true;
  }
  // The site can be open twice. What was saved last counts, otherwise an old tab would overwrite the new progress.
  function readStore() {
    let t = null,
      l = null;
    try {
      t = localStorage.getItem(STORE_KEY);
      if (!t || t === storedText) return false;
      l = JSON.parse(t);
    } catch {
      // Damaged: put aside instead of writing over it
      try {
        if (t) localStorage.setItem(`${STORE_KEY}-damaged`, t);
      } catch {}
    }
    if (!l) return false;
    storedText = t;
    S.docs = window.STORAGE.repair(l.docs);
    S.outdated = window.STORAGE.isNewer(S.docs);
    lastAnswer = null;
    ACCOUNT?.takenOver();
    return true;
  }
  const lookAgain = () => {
    if (ready && readStore()) {
      if (S.outdated) outdated();
      redraw();
    }
  };
  addEventListener("storage", e => {
    if (e.key === STORE_KEY) lookAgain();
  });
  document.addEventListener("visibilitychange", lookAgain);
  addEventListener("pageshow", lookAgain);
  /* ---------- Site language ---------- */
  let device = "de"; // until something is chosen: the browser's language
  const siteLanguage = () => (TEXTS[S.docs.siteLanguage?.code] ? S.docs.siteLanguage.code : device);
  const T = () => TEXTS[siteLanguage()];
  // Light or dark: without a choice of one's own the device decides
  const SYSTEM_DARK = matchMedia("(prefers-color-scheme: dark)"),
    ROOT = document.documentElement;
  const systemTheme = () => ROOT.dataset.theme || (SYSTEM_DARK.matches ? "dark" : "light");
  const themeMode = () => ["light", "dark"].find(m => m === S.docs.themeMode?.mode) || systemTheme();
  const languageName = l => T().languageNames[l];

  /* ---------- Level: per language pair, whatever the direction ---------- */
  const pair = () => {
    const w = direction();
    return [w.from, w.to].sort().join("-");
  };
  const targetLanguage = () => {
    const w = direction();
    return w.to === siteLanguage() ? w.from : w.to;
  };
  const withRussian = () => {
    const w = direction();
    return siteLanguage() !== "ru" && (w.from === "ru" || w.to === "ru");
  };
  const latin = () => withRussian() && !!S.docs.levels?.latin;
  // Transliteration by fixed rules, depending on the spelling people are used to
  const LATIN_LETTERS = {
    de: "а a б b в w г g д d е e ж sch з s и i й i к k л l м m н n о o п p р r с s т t у u ф f х ch ц z ч tsch ш sch щ schtsch ъ - ы y ь - э e ю ju я ja j j",
    en: "а a б b в v г g д d е e ж zh з z и i й y к k л l м m н n о o п p р r с s т t у u ф f х kh ц ts ч ch ш sh щ shch ъ - ы y ь - э e ю yu я ya j y",
    es: "а a б b в v г g д d е e ж zh з z и i й i к k л l м m н n о o п p р r с s т t у u ф f х j ц ts ч ch ш sh щ shch ъ - ы y ь - э e ю yu я ya j y",
    it: "а a б b в v г g д d е e ж ž з z и i й j к k л l м m н n о o п p р r с s т t у u ф f х kh ц ts ч č ш š щ šč ъ - ы y ь - э e ю ju я ja j j",
    fr: "а a б b в v г g д d е e ж j з z и i й ï к k л l м m н n о o п p р r с s т t у ou ф f х kh ц ts ч tch ш ch щ chtch ъ - ы y ь - э e ю iou я ia j i",
  };
  for (const l in LATIN_LETTERS) {
    const a = LATIN_LETTERS[l].split(" ");
    LATIN_LETTERS[l] = {};
    for (let i = 0; i < a.length; i += 2) LATIN_LETTERS[l][a[i]] = a[i + 1] === "-" ? "" : a[i + 1];
  }
  function transliterate(s) {
    const m = LATIN_LETTERS[siteLanguage()];
    if (!m) return "";
    let t = s
      .toLowerCase()
      .replace(/сегодня/g, "севодня")
      .replace(/его(?![а-яё])/g, "ево")
      .replace(/сч/g, "щ")
      .replace(/([иы])й(?![а-яё])/g, "$1")
      .replace(/([жчшщ])ё/g, "$1о")
      .replace(/ё/g, "jо")
      .replace(/(^|[^а-яё]|[аеиоуыэюяъь])е/g, "$1jе");
    if (siteLanguage() === "fr") t = t.replace(/г(?=[еиыэ])/g, "gu");
    if (siteLanguage() === "it") t = t.replace(/г(?=[еиэ])/g, "gh");
    if (["de", "fr", "it"].includes(siteLanguage())) t = t.replace(/([аеиоуыэюя])с(?=[аеиоуыэюяj])/g, "$1сс");
    t = t.replace(/[а-яj]/g, c => m[c] ?? c);
    return /^[А-ЯЁ]/.test(s) ? t[0].toUpperCase() + t.slice(1) : t;
  }
  const readingAid = (s, language) => (language === "ru" && latin() ? `<small class="latin" lang="ru-Latn">${esc(transliterate(withoutHint(s)))}</small>` : "");
  const SAMPLE_WORDS = ["das Wasser", "das Haus", "danke", "überraschen", "der Geschmack", "die Bedingung", "vergelten", "unvermeidlich", "die Schätzung"];
  const samples = s =>
    SAMPLE_WORDS.slice(s * 3 - 3, s * 3)
      .map(k => text(WORD_BY_GERMAN.get(k), targetLanguage()))
      .join(", ");
  /* ---------- Words, sorted by usefulness ---------- */
  // A word is the list of its translations (in the order of LANGUAGES) with k = key, r = rank (0 is the most useful), t = topics
  const word = (translations, r, t) => Object.assign(translations, { k: translations[0], r, t });
  const ALL_WORDS = window.WORDS.trim()
    .split("\n")
    .map((z, i) => {
      const s = z.split("|"),
        w = word(s.slice(1, 7), i, s.at(-1).split(" "));
      w.k = s[0];
      return w;
    }); // the key is the permanent number
  const MERGED = window.MERGED || {},
    WORD_BY_KEY = new Map(ALL_WORDS.map(w => [w.k, w])),
    WORD_BY_GERMAN = new Map(ALL_WORDS.map(w => [w[0], w])),
    WORDS_BY_TOPIC = new Map();
  for (const w of ALL_WORDS) for (const t of w.t) WORDS_BY_TOPIC.has(t) ? WORDS_BY_TOPIC.get(t).push(w) : WORDS_BY_TOPIC.set(t, [w]);
  // Requested topics have their own order, the most urgent words first, see topics.js
  const TOPIC_ORDER = new Map();
  for (const [t, l] of Object.entries(window.TOPIC_ORDER || {})) {
    const w = [
        ...new Set(
          l
            .trim()
            .split(/\s+/)
            .map(k => WORD_BY_KEY.get(currentKey(k)))
            .filter(Boolean),
        ),
      ],
      members = new Set(w);
    for (const x of w) if (!x.t.includes(t)) x.t.push(t);
    WORDS_BY_TOPIC.set(t, [...w, ...(WORDS_BY_TOPIC.get(t) || []).filter(x => !members.has(x))]);
    TOPIC_ORDER.set(t, members);
  }
  const BAND_LIMITS = [1650, 6500]; // from this rank on intermediate, from this one advanced
  const band = r => (r < BAND_LIMITS[0] ? 1 : r < BAND_LIMITS[1] ? 2 : 3);
  const text = (w, language) => w[LANGUAGES.indexOf(language)];
  const withoutHint = s => s.replace(/\s*\([^)]*\)/g, "") || s; // without the hint in brackets
  const showHint = s => esc(s).replace(/\(([^)]*)\)/g, '<span class="hint">($1)</span>');
  // Topics: a word can be in many, its progress counts in all of them
  const COLLECTION = { byKey: WORD_BY_KEY, topics: new Map([...WORDS_BY_TOPIC].map(([id, l]) => [id, { id, words: l }])) },
    collection = () => COLLECTION;
  const topic = id => (id === MINE ? myWords() : collection().topics.get(id));
  const topicName = id => (id === MINE ? T().myTopics : T().topics[id] || "");
  const keySet = t => (t.keySet?.n === t.words.length ? t.keySet.s : (t.keySet = { n: t.words.length, s: new Set(t.words.map(w => w.k)) }).s);

  const hasDirection = () => !!S.docs.direction?.from;
  const direction = () => {
    const w = S.docs.direction || {};
    return TEXTS[w.from] && TEXTS[w.to] && w.from !== w.to ? w : { from: siteLanguage(), to: siteLanguage() === "en" ? "es" : "en" };
  };
  // Progress per word and direction, see storage.js
  const progressCache = new Map();
  function progressFor(directionId) {
    const prefix = `words-${directionId}-`,
      parts = Object.keys(S.docs)
        .filter(id => id.startsWith(prefix) && S.docs[id]?.words)
        .sort()
        .map(id => S.docs[id]),
      previous = progressCache.get(prefix);
    if (previous?.day === dayNumber() && previous.parts.length === parts.length && parts.every((t, i) => t === previous.parts[i])) return previous;
    const byKey = new Map(),
      n = s => (s[2] || 0) + (s[3] || 0);
    for (const t of parts)
      for (const previous in t.words) {
        const k = currentKey(previous),
          s = t.words[previous],
          present = byKey.get(k);
        if (Array.isArray(s) && (!present || n(s) >= n(present))) byKey.set(k, s);
      }
    const fresh = { day: dayNumber(), parts, byKey, countsCache: new Map() };
    progressCache.set(prefix, fresh);
    return fresh;
  }
  const directionId = () => {
    const w = direction();
    return `${w.from}-${w.to}`;
  };
  const currentProgress = () => progressFor(directionId()).byKey;
  const progressOf = k => currentProgress().get(k);
  // The five bars: how well a word is known. Only a wrong answer takes bars away, never time
  const barsOf = s => Math.min(BARS, s?.[0] || 0);
  // Part of the set that is being learned: missed, and since then not yet known twice in a row. After the first time it stays due on the day of that answer
  const inSet = s => !s[0] || s[1] <= (s[6] || 0);
  // Due from earlier days
  const isDue = (s, today = dayNumber()) => s && (inSet(s) ? s[1] < today : s[1] <= today);
  // Counts for a topic (or for everything): only what has been seen, because the list itself keeps growing
  function counts(id) {
    const progressText = progressFor(directionId()),
      st = progressText.byKey,
      b = collection(),
      t = id ? topic(id) : null,
      already = progressText.countsCache.get(id || "");
    if (already?.b === b && already.t === t) return already;
    const today = dayNumber(),
      l = { b, t, learn: 0, learned: 0, due: 0 },
      members = id ? keySet(topic(id)) : b.byKey;
    for (const [k, s] of st) {
      if (!members.has(k)) continue;
      barsOf(s) >= LEARNED ? l.learned++ : l.learn++;
      if (isDue(s, today)) l.due++;
    }
    progressText.countsCache.set(id || "", l);
    return l;
  }

  /* ---------- What someone knows: the position on the ranked list, and the level that follows from it ---------- */
  // The position moves with every first answer to a new word: known moves it on, missed moves it back.
  const START_POSITION = [0, 1850, 6900]; // beginner, intermediate, advanced
  const CEFR = ["A1", "A2", "B1", "B2", "C1", "C2"],
    CEFR_FROM = [0, 600, 1500, 3000, 5500, 8500];
  const position = () => {
    const l = S.docs.position?.pairs?.[pair()];
    return l ? Math.round((l[0] * ALL_WORDS.length) / l[1]) : START_POSITION[(S.docs.levels?.start?.[pair()] || 1) - 1];
  }; // grows with the list
  const savePosition = (p, r) =>
    store("position", {
      ...S.docs.position,
      pairs: { ...S.docs.position?.pairs, [pair()]: [p, ALL_WORDS.length] },
      directions: { ...S.docs.position?.directions, ...r },
    });
  const spread = p => 24 + p * 0.22; // how gradually "knows it" turns into "doesn't know it" around the position
  const probablyKnown = (w, p = position()) => WORD_BY_KEY.has(w.k) && p > 0 && knowledgeNew(w.r, p) > 0.9; // never asked, but much easier than what is being learned now
  const knowledgeNew = (r, p = position()) => 1 / (1 + Math.exp((r - p) / spread(p)));
  // How surely a word that was seen is still known: falls with the days, more slowly on higher levels
  function knowledge(s, today = dayNumber()) {
    const ratio = (s[2] + 0.5) / (s[2] + s[3] + 1);
    const interval = Math.max(1, s[1] - (s[6] || s[1] - INTERVALS[s[0]]));
    return s[0] ? (1 - 0.08 / 2 ** s[0]) * 0.8 ** (Math.max(0, today - s[1] + interval) / interval) * (0.75 + 0.25 * ratio) : 0.4 * ratio;
  }
  // Understanding and saying are two things, so each direction has its own position for the vocabulary estimate
  const reversed = r => r.split("-").reverse().join("-");
  const step = (p, r, known, strength = 1, expected = p) =>
    Math.min(ALL_WORDS.length, Math.max(0, p + (15 + p * STEP_GROWTH) * strength * (known - knowledgeNew(r, expected)))); // expected: the position from which the answer was expected
  const STEP_GROWTH = 0.03;
  // How often "knew it right away" is confirmed later: people who tick generously move on more slowly
  const reliabilityCache = new WeakMap();
  function reliability(st) {
    let t = reliabilityCache.get(st);
    if (t) return t;
    let yes = 6,
      all = 6;
    for (const s of st.values())
      if (s[4] === 1 && s[2] + s[3] > 1) {
        all++;
        if (!s[3]) yes++;
      }
    reliabilityCache.set(st, (t = yes / all));
    return t;
  }
  // In a small topic an answer says little about the whole language: a cook knows rare kitchen words and still not the most common ones
  const BROAD = 2300,
    strengthOf = id => {
      const n = id ? (topic(id)?.words.length ?? BROAD) : BROAD;
      return Math.min(1, (n / BROAD) ** 2);
    };
  // So each small topic has its own position: the general one, shifted by the latest answers to new words in that topic
  let topicPositionCache = null;
  function topicPosition(id) {
    const p = position();
    if (!id || strengthOf(id) === 1) return p;
    const st = currentProgress(),
      t = topic(id),
      a = topicPositionCache;
    if (a && a.id === id && a.p === p && a.st === st && a.t === t) return a.n;
    const e = [];
    for (const w of t.words) {
      const s = st.get(w.k);
      if (s && WORD_BY_KEY.has(w.k) && (s[3] || s[4] < 2)) e.push([s, w.r]);
    }
    let n = p,
      i = 0;
    for (const [s, r] of e.sort((x, y) => x[0][5] - y[0][5]).slice(-60)) n = step(n, r, s[4] === 1 && !s[3], 1 + 3 * Math.exp(-i++ / 8));
    topicPositionCache = { id, p, st, t, n };
    return n;
  }
  function positionIn(r) {
    const e = S.docs.position?.directions?.[r];
    if (e) return (e[0] * ALL_WORDS.length) / e[1];
    const local = progressFor(r).byKey,
      there = progressFor(reversed(r)).byKey;
    if (!local.size || (!there.size && !S.docs.position?.directions?.[reversed(r)]) || local.size > there.size || (local.size === there.size && r < reversed(r)))
      return position();
    // from a time without separate positions: go through the answers of this direction once more
    let p = 0;
    for (const [w, s] of [...local]
      .map(([k, s]) => [WORD_BY_KEY.get(k), s])
      .filter(z => z[0])
      .sort((a, b) => a[1][5] - b[1][5] || a[0].r - b[0].r))
      p = step(p, w.r, s[4] === 1 || (!s[4] && s[2] > 0 && !s[3]));
    return Math.min(p, position());
  }
  const KNOWN_SHARE = [0, 0.6, 0.8, 1, 1, 1],
    vocabularyCache = new Map();
  function vocabulary(r = directionId()) {
    // estimated number of words someone knows in this direction
    const st = progressFor(r).byKey,
      p = Math.round(positionIn(r)),
      b = collection(),
      previous = vocabularyCache.get(r);
    if (previous?.st === st && previous.p === p && previous.b === b) return previous.n;
    // The sum of knowledgeNew over the whole list as a formula, then the seen words one by one
    const w = spread(p),
      f = x => (x > 30 ? x : Math.log1p(Math.exp(x)));
    let n = p ? w * (f((p + 0.5) / w) - f((p + 0.5 - ALL_WORDS.length) / w)) : 0;
    for (const [k, s] of st) {
      const x = WORD_BY_KEY.get(k);
      if (x) n += KNOWN_SHARE[barsOf(s)] - (p ? knowledgeNew(x.r, p) : 0);
      else if (s[0] && b.byKey.has(k)) n++;
    }
    n = Math.max(0, Math.round(n));
    vocabularyCache.set(r, { st, p, b, n });
    return n;
  }
  // The estimate, the larger of the two directions. It is shown only after enough answers
  const ENOUGH = 20;
  function ability() {
    const r = directionId(),
      u = reversed(r),
      present = x => progressFor(x).byKey.size,
      b = present(u) >= ENOUGH && (present(r) < ENOUGH || vocabulary(u) > vocabulary(r)) ? u : r;
    return { n: vocabulary(b), enough: present(b) >= ENOUGH };
  }
  // History: per day with answers the words learned after it and before it
  const learnedIn = r => {
    let n = 0;
    for (const [k, s] of progressFor(r).byKey) if (barsOf(s) >= LEARNED && collection().byKey.has(k)) n++;
    return n;
  };
  const historyOf = r =>
    Object.entries(S.docs[`history-${r}`]?.days || {})
      .map(([t, e]) => [+t, e[0], e[1]])
      .sort((a, b) => a[0] - b[0]);
  function saveHistory(r, before) {
    const id = `history-${r}`,
      d = S.docs[id]?.days || {},
      today = dayNumber(),
      previous = d[today],
      fresh = [learnedIn(r), previous ? previous[1] : before, vocabulary(r), ...(previous?.slice(3) || [])];
    if (JSON.stringify(previous) !== JSON.stringify(fresh)) store(id, { ...S.docs[id], days: { ...d, [today]: fresh } });
  }
  const roundNicely = n => (n < 100 ? n : n < 1000 ? Math.round(n / 10) * 10 : Math.round(n / 50) * 50);
  const formatNumber = n => n.toLocaleString(T().place, { useGrouping: "always" });
  const cefrIndex = () => {
    const n = ability().n;
    return CEFR_FROM.findLastIndex(a => n >= a);
  };
  const level = () => (!S.docs.levels?.start?.[pair()] ? 0 : [1, 1, 2, 2, 3, 3][cefrIndex()]); // 0: not chosen yet

  /* ---------- The topic cards on the start page ---------- */
  const FIRST_TOPICS = ["basics", "phrases", "restaurant", "travel", "feelings", "home"];
  function cards() {
    const b = collection(),
      l = Array.isArray(S.docs.cards?.topics) ? S.docs.cards.topics : FIRST_TOPICS;
    return [...new Set(l)].filter(id => b.topics.has(id));
  }
  // The first card: all words, or only those of one's own topics. A word in several topics counts once.
  const MINE = "*";
  let mineCache = null;
  function myWords() {
    const b = collection(),
      l = cards(),
      k = l.join("|");
    if (mineCache?.b === b && mineCache.k === k) return mineCache.t;
    const t = { id: MINE, words: [] },
      present = new Set();
    for (const x of l.map(id => b.topics.get(id))) {
      for (const w of x.words)
        if (!present.has(w.k)) {
          present.add(w.k);
          t.words.push(w);
        }
    }
    mineCache = { b, k, t };
    return t;
  }
  const mineOnly = () => !!(S.docs.scope?.mine ?? 1); // my own topics, until someone chooses all words
  const firstCard = () => (mineOnly() && cards().length ? MINE : "");
  // The dice adds a random topic as an extra card. It stays once someone keeps it or learns in it.
  let randomTopic = null,
    rolled = [];
  const randomCard = () => (randomTopic && topic(randomTopic) && !cards().includes(randomTopic) ? randomTopic : null);
  function rollDice() {
    const present = new Set(cards()),
      free = [...collection().topics.values()].filter(t => !present.has(t.id)).map(t => t.id);
    if (!free.length) return null;
    let fresh = free.filter(id => !rolled.includes(id));
    if (!fresh.length) {
      rolled = [];
      fresh = free.filter(id => id !== randomTopic);
      if (!fresh.length) fresh = free;
    }
    rolled.push((randomTopic = fresh[Math.floor(Math.random() * fresh.length)]));
    return randomTopic;
  }
  const addCard = id => {
    if (!cards().includes(id)) store("cards", { topics: [...cards(), id] });
  };

  /* ---------- Learning without an end ---------- */
  let round = null,
    trail = [], // the cards of this round in the order they were shown: { card, deed: the answer given }
    place = 0, // where in it
    lastAnswer = null, // for the Undo button
    flipped = false,
    turned = false, // the answer of this card has been visible
    flippedAt = 0,
    shownAt = 0,
    answeredAt = 0;
  const chosenTopic = () => {
    const id = S.docs.topic?.id;
    return id && topic(id) ? id : null;
  };
  // All words to choose from: a topic or everything
  function candidates(id) {
    const st = currentProgress(),
      b = collection(),
      p = topicPosition(id),
      falloff = spread(p) * 3.3,
      order = TOPIC_ORDER.get(id),
      today = dayNumber(),
      out = [];
    const list = id ? topic(id)?.words || [] : ALL_WORDS;
    let j = 0,
      top = -Infinity;
    for (const w of list) {
      const s = st.get(w.k);
      const k = { w, s };
      // Chosen by (1 - probably knows it) x usefulness. For new words as a logarithm, the values would get too small otherwise
      if (s) k.g = (1 - knowledge(s, today)) / (1 + w.r / 2000);
      else if (order?.has(w)) {
        k.request = j;
        if (p && knowledgeNew(w.r, p) > 0.9) k.rarely = 0.02;
        else j++;
      } // what is probably known already doesn't hold up the queue
      else {
        k.l = 3 * (Math.log(1 - knowledgeNew(w.r, p) + 1e-300) - w.r / falloff);
        if (k.l > top) top = k.l;
      }
      out.push(k);
    }
    // Requested topics keep their own order
    for (const k of out) if (!k.s) k.g = k.request !== undefined ? 20 * Math.exp(-k.request / 8) * (k.rarely ?? 1) : Math.exp(k.l - top);
    if (!id || id === MINE) applyPriority(out);
    return out;
  }
  // Up to three topics can have priority: their new words then come first under "All words" and "My topics" too, four times out of five, until none is new.
  // The oldest star comes first in the list
  const MAX_STARS = 3;
  const priorities = () => {
    const { topic: last, topics } = S.docs.priority || {},
      list = Array.isArray(topics) && topics.includes(last) ? topics : [last]; // an older version of the site only knows "topic"
    return [...new Set(list)].filter(id => collection().topics.has(id)).slice(-MAX_STARS);
  };
  // k.v: how well the word fits each of the starred topics it belongs to
  function applyPriority(out) {
    const fresh = new Map(out.filter(k => !k.s).map(k => [k.w.k, k]));
    for (const id of priorities())
      for (const { w, s, g } of candidates(id)) {
        const k = !s && fresh.get(w.k);
        if (k) (k.v ??= {})[id] = g;
      }
    for (const k of fresh.values()) if (k.v) k.g = Math.max(...Object.values(k.v));
  }
  /* ---------- The set: the few words being learned right now ---------- */
  const setSize = () => (SET_SIZES.includes(S.docs.setSize?.size) ? S.docs.setSize.size : 10);
  // New words that were shown but not answered yet hold a place in the set too. Per direction: { word number: 1 = its answer has been seen, otherwise 0 }.
  // Kept on this device only. It is no progress, and without it the set simply starts with other words
  const SET_KEY = "lingua-set";
  let met = {};
  try {
    const stored = JSON.parse(localStorage.getItem(SET_KEY));
    if (stored && typeof stored === "object") met = stored;
  } catch {}
  function keepMet() {
    try {
      localStorage.setItem(SET_KEY, JSON.stringify(met));
    } catch {}
  }
  function forgetMet() {
    met = {};
    keepMet();
  }
  const metHere = () => met[directionId()] || {};
  function meet(k, answerSeen) {
    if (progressOf(k) || metHere()[k] >= +answerSeen) return;
    met[directionId()] = { ...Object.fromEntries(Object.entries(metHere()).filter(([m]) => !progressOf(m))), [k]: +answerSeen };
    keepMet();
  }
  // On to another card without an answer
  function leaveCard() {
    if (turned && round) meet(round.card, true);
    turned = false;
  }

  const newOnes = all => all.filter(k => !k.s).sort((a, b) => !!b.v - !!a.v || b.g - a.g);
  function draw(cards, weight = k => k.g) {
    let z = Math.random() * cards.reduce((n, k) => n + weight(k), 0);
    return cards.find(k => (z -= weight(k)) <= 0) || cards.at(-1);
  }
  // One new word. Those of the topics with priority come first, four times out of five, and each of these topics gets the same share
  function drawNew(fresh) {
    const urgent = fresh.filter(k => k.v),
      others = fresh.filter(k => !k.v);
    if (!urgent.length || (others.length && Math.random() >= 0.8)) return draw(others);
    const starred = [...new Set(urgent.flatMap(k => Object.keys(k.v)))],
      id = starred[Math.floor(Math.random() * starred.length)];
    return draw(
      urgent.filter(k => id in k.v),
      k => k.v[id],
    );
  }
  const PAUSE = 7; // so many other cards come before a word of the set returns
  // The next card, after an answer and after a swipe: first what is due from earlier days, in between the words of the set, and a new word only while the set has a free place.
  // What is known already only fills the gaps when nothing else is left.
  function nextCard() {
    const today = dayNumber(),
      size = setSize(),
      all = candidates(round.topic),
      gap = Math.min(3, all.length - 1),
      recent = gap > 0 ? round.latest.slice(-gap) : [],
      waiting = metHere();
    const due = [],
      fresh = [],
      familiar = [],
      open = new Map(); // the words of the set, apart from those that are due
    let taken = 0;
    round.finished = true;
    for (const k of all) {
      if (!k.s || k.s[1] <= today) round.finished = false; // something new or due is left
      const member = isMember(k, waiting);
      if (member) taken++;
      if (isDue(k.s, today)) due.push(k);
      else if (member) open.set(k.w.k, k);
      else (k.s ? familiar : fresh).push(k);
    }
    const seen = new Set(round.seen),
      notRecent = list => list.filter(k => !recent.includes(k.w.k)),
      unseenFirst = list => {
        const unseen = list.filter(k => !seen.has(k.w.k));
        return unseen.length ? unseen : notRecent(list);
      };
    // More words are open than fit in the set, for example after many misses: the others wait for a place, the oldest first
    const since = k => (seen.has(k) ? round.seen.length - round.seen.lastIndexOf(k) : round.seen.length + PAUSE + 1);
    round.set = [...round.set.filter(k => open.has(k)), ...[...open.keys()].filter(k => !round.set.includes(k)).sort((a, b) => since(b) - since(a))].slice(0, size);
    const free = taken < size && fresh.length > 0,
      pause = free || due.length ? PAUSE : Math.min(PAUSE, round.set.length - 2),
      calm = notRecent(round.set.map(k => open.get(k)).filter(k => since(k.w.k) > pause));
    const pots = (
      due.length
        ? [
            [unseenFirst(due), 75],
            [calm, 20 + 4 * round.set.length],
            [fresh, free ? 8 : 0],
          ]
        : [
            [calm, 62],
            [fresh, free ? 28 : 0],
            [unseenFirst(familiar), !free && round.set.length < 4 ? 10 : 0],
          ]
    ).filter(([a, g]) => a.length && g);
    const pot = pots.length ? draw(pots, x => x[1])[0] : [unseenFirst(familiar), notRecent(all)].find(a => a.length) || [],
      k = pot === fresh ? drawNew(fresh) : pot === calm ? draw(calm, k => since(k.w.k)) : draw(pot);
    if (!k) return false;
    if (!k.s) meet(k.w.k, false);
    round.card = k.w.k;
    round.latest = [...round.latest, k.w.k].slice(-3);
    round.seen = [...round.seen, k.w.k].slice(-500);
    return true;
  }
  const isMember = (k, waiting = metHere()) => (k.s ? inSet(k.s) : k.w.k in waiting);
  // All words of the set, to look at before the cards. Free places are filled right away
  function fillSet(id) {
    const all = candidates(id),
      waiting = metHere(),
      members = all.filter(k => isMember(k, waiting)),
      fresh = all.filter(k => !k.s && !(k.w.k in waiting));
    while (members.length < setSize() && fresh.length) members.push(...fresh.splice(fresh.indexOf(drawNew(fresh)), 1));
    const inRound = k => round?.set.includes(k.w.k),
      list = [...members.filter(inRound), ...members.filter(k => !inRound(k))].slice(0, setSize());
    for (const k of list) meet(k.w.k, true); // the list shows the answers
    return list.sort((a, b) => a.w.r - b.w.r).map(k => k.w);
  }
  const wordOf = k => collection().byKey.get(k);
  function newRound(id) {
    round = { topic: id || null, card: null, latest: [], seen: [], set: [], correct: 0, wrong: 0, time: 0, missedWords: [] };
    lastAnswer = null;
    flipped = turned = false;
    shownAt = Date.now();
    const present = nextCard();
    trail = [{ card: round.card }];
    place = 0;
    round.free = round.finished;
    return present;
  }
  function saveTopic(id) {
    if ((S.docs.topic?.id || null) !== (id || null)) store("topic", { id: id || null });
  }
  function startLearning(id) {
    if (id && id === randomCard()) {
      addCard(id);
      randomTopic = null;
    }
    saveTopic(id);
    if (newRound(id || firstCard())) show({ name: "learn" });
  }
  function answers(known) {
    if (!flipped || Date.now() - flippedAt < 280) return;
    readStore();
    const k = round.card,
      entry = trail[place],
      before = takeBack(k, entry);
    const
      dirId = directionId(),
      id = partId(dirId, k),
      today = dayNumber(),
      d = new Date();
    const month = `days-${d.getFullYear()}-${two(d.getMonth() + 1)}`,
      day = String(d.getDate()),
      previous = progressOf(k),
      s = Array.from({ length: Math.max(7, previous?.length || 0) }, (_, i) => previous?.[i] || 0);
    // The answer was already seen while swiping or in the list: then a tick doesn't mean "known at first sight" and says nothing about the place on the word list
    const seenBefore = !previous && metHere()[k] === 1,
      isNewWord = !previous && !seenBefore && WORD_BY_KEY.has(k),
      learnedAs = ((!round.topic || round.topic === MINE) && priorities().find(id => keySet(topic(id)).has(k))) || round.topic,
      expectedKnown = isNewWord && probablyKnown(WORD_BY_KEY.get(k), topicPosition(learnedAs)),
      overrated = !known && WORD_BY_KEY.has(k) && previous?.[4] === 1 && !previous[3],
      learnedBefore = learnedIn(dirId),
      dueBefore = counts(round.topic).due;
    if (!previous) {
      s[1] = today;
      s[5] = today;
    }
    s[6] = today;
    const deed = { id, k, previous: S.docs[id]?.words?.[k], month, day, directionId: dirId, known, pair: pair(), position: S.docs.position };
    if (known) {
      // known the first time: a good two weeks' break, and five weeks for easy words that people at this position know anyway
      if (!previous && !seenBefore) {
        s[0] = expectedKnown ? BARS : 2;
        s[1] = today + (expectedKnown ? INTERVALS[BARS] : k % (currentProgress().size < 60 ? 2 : 4) !== 0 ? 16 : 1);
      } // every fourth word, every second one at the beginning, is checked again tomorrow
      else if (!s[0]) {
        s[0] = 1; // the first time after a miss: it stays in the set, due today
        s[1] = today;
      } else if (s[1] <= today && previous[6] === today)
        s[1] = today + INTERVALS[1]; // twice in a row: the place is free, the word comes back tomorrow
      else if (s[1] <= today) {
        const cameFrom = today - (previous[6] || previous[1] - INTERVALS[s[0]]);
        s[0] = Math.min(INTERVALS.length - 1, 1 + Math.max(s[0], s[0] ? INTERVALS.findLastIndex(t => t <= cameFrom) : 0));
        s[1] = today + INTERVALS[s[0]];
      } // still known after a long break: move on accordingly
      if (!s[2]) s[4] = s[3] + (seenBefore ? 2 : 1);
      s[2]++;
      round.correct++;
    } else {
      s[0] = 0;
      s[1] = today;
      s[3]++;
      round.wrong++;
      if (!round.missedWords.includes(k)) round.missedWords.push(k);
    }
    if (isNewWord || overrated) {
      // overrated: ticked as known the first time, missed now. This takes back the step made then
      const n = currentProgress().size,
        present = strengthOf(learnedAs),
        placePosition = topicPosition(learnedAs),
        strength = present * (isNewWord ? 1 + 2 * present * Math.exp(-n / 10) : 1),
        expected = p => (present === 1 ? p : placePosition),
        g = overrated ? knowledgeNew(WORD_BY_KEY.get(k).r, placePosition) - 1 : known ? reliability(currentProgress()) : 0;
      const rank = WORD_BY_KEY.get(k).r,
        swapped = reversed(dirId),
        r = { [dirId]: [Math.round(step(positionIn(dirId), rank, g, strength, expected(positionIn(dirId))) * 10) / 10, ALL_WORDS.length] };
      if (!S.docs.position?.directions?.[swapped] && progressFor(swapped).byKey.size) r[swapped] = [Math.round(positionIn(swapped)), ALL_WORDS.length];
      savePosition(Math.round(step(position(), rank, g, strength, expected(position()))), r);
    }
    setProgress(id, k, s);
    Object.assign(deed, { result: s, positionAfter: S.docs.position });
    entry.deed = deed;
    lastAnswer = { entry, deed, before };
    const seconds = Math.min(300, Math.round((round.time - (round.booked || 0)) / 1000));
    round.booked = round.time;
    countDay(month, day, dirId, known, 1, seconds);
    saveHistory(dirId, learnedBefore);
    flipped = turned = false;
    shownAt = Date.now();
    goOn();
    answeredAt = Date.now();
    show({ name: round.finished && !round.free && place === trail.length - 1 ? "end" : "learn" });
    if (view.name === "learn" && dueBefore && !counts(round.topic).due) notify(T().reviewed);
  }
  function setProgress(id, k, s) {
    const doc = copy(S.docs[id] || { words: {} });
    if (s) doc.words[k] = s;
    else delete doc.words[k];
    store(id, doc);
  }
  function countDay(month, day, directionId, known, times, seconds) {
    const doc = copy(S.docs[month] || { days: {} }),
      z = (((doc.days[day] ??= {})[deviceId()] ??= {})[directionId] ??= [0, 0, 0]),
      i = known ? 0 : 1;
    z[i] = Math.max(0, z[i] + times);
    z[2] += seconds;
    store(month, doc);
  }
  // Daily counts over all devices and languages: [known, missed]
  const daySum = g => {
    const n = [0, 0];
    for (const x of Object.values(g || {}))
      for (const z of Object.values(x)) {
        n[0] += z[0] || 0;
        n[1] += z[1] || 0;
      }
    return n;
  };
  // On to the card that was shown after this one, or to a new one
  function goOn() {
    if (place < trail.length - 1) {
      round.card = trail[++place].card;
      return;
    }
    nextCard();
    trail = [...trail, { card: round.card }].slice(-50);
    place = trail.length - 1;
  }
  // An answered card is answered once more: the earlier answer goes, so that word, counters, day and place on the list count one answer.
  // Returns what "Undo" needs to bring it back
  function takeBack(k, entry) {
    const before = { word: null, deed: null, docs: { position: S.docs.position }, counters: { correct: round.correct, wrong: round.wrong, missedWords: [...round.missedWords] } };
    const dirId = directionId(),
      id = partId(dirId, k);
    before.id = id;
    before.word = S.docs[id]?.words?.[k];
    before.history = [`history-${dirId}`, S.docs[`history-${dirId}`]];
    if (!entry.deed) return before;
    const latest = trail.findLast(e => e.deed?.k === k && e.deed.id === id), // the same card may have come twice
      t = latest?.deed;
    if (!t || !window.STORAGE.equal(before.word, t.result)) return before; // answered on another device since: that stays
    before.deed = [latest, t];
    latest.deed = null;
    setProgress(id, k, t.previous);
    countDay(t.month, t.day, t.directionId, t.known, -1, 0);
    undoMove(t);
    t.known ? round.correct-- : round.wrong--;
    if (!t.known && !trail.some(e => e.deed?.k === k && !e.deed.known)) round.missedWords = round.missedWords.filter(m => m !== k);
    return before;
  }
  // Takes one answer's step on the word list back and leaves the steps of later answers
  function undoMove({ position: from, positionAfter: to }) {
    if (from === to) return;
    const now = S.docs.position;
    if (now === to) return from ? store("position", from) : erase("position");
    const doc = copy(now);
    for (const part of ["pairs", "directions"])
      for (const [key, [n, length]] of Object.entries(to[part] || {})) {
        const start = from?.[part]?.[key]?.[0] ?? (part === "pairs" ? START_POSITION[(S.docs.levels?.start?.[key] || 1) - 1] : from?.pairs?.[pair()]?.[0] ?? n);
        if (n !== start && doc[part]?.[key]) doc[part][key] = [Math.min(length, Math.max(0, Math.round((doc[part][key][0] - n + start) * 10) / 10)), doc[part][key][1]];
      }
    store("position", doc);
  }
  // Swiping never judges and never changes an answer. On to the next card, or back to the previous one
  let swipeHintShown = false;
  // Shortly after an answer the card shows "Undo", which disappears by itself
  const UNDO_TIME = 4000;
  let undoTimer = 0;
  function hideUndoSoon() {
    clearTimeout(undoTimer);
    const b = $(".justNow");
    if (b) undoTimer = setTimeout(() => b.remove(), Math.max(0, UNDO_TIME - (Date.now() - answeredAt)));
  }
  function browseOn() {
    const remind = flipped && !swipeHintShown;
    answeredAt = 0;
    leaveCard();
    flipped = false;
    shownAt = Date.now();
    goOn();
    show({ name: "learn" });
    $(".swipe").classList.add("fromright");
    if (remind) {
      swipeHintShown = true;
      notify(T().swipeNotCounted);
    }
  }
  function stepBack() {
    if (!place) return;
    answeredAt = 0;
    leaveCard();
    round.card = trail[--place].card;
    flipped = false;
    shownAt = Date.now();
    show({ name: "learn" });
    $(".swipe").classList.add("fromleft");
  }
  // The Undo button after an answer: only this one answer, not what was added elsewhere
  function undoAnswer() {
    readStore();
    if (!lastAnswer) return;
    const { entry, deed, before } = lastAnswer;
    lastAnswer = null;
    answeredAt = 0;
    setProgress(before.id, deed.k, before.word);
    countDay(deed.month, deed.day, deed.directionId, deed.known, -1, 0);
    if (S.docs.position !== before.docs.position) before.docs.position ? store("position", before.docs.position) : erase("position");
    const [id, history] = before.history;
    if (S.docs[id] !== history) history ? store(id, history) : erase(id);
    entry.deed = null;
    if (before.deed) {
      const [latest, t] = before.deed;
      latest.deed = t;
      countDay(t.month, t.day, t.directionId, t.known, 1, 0);
    }
    Object.assign(round, before.counters);
    place = trail.indexOf(entry);
    round.card = deed.k;
    flipped = turned = true;
    flippedAt = 0;
    shownAt = Date.now();
    show({ name: "learn" });
    $(".swipe").classList.add("fromleft");
  }
  // Learning time: counts only while the card is visible
  const duration = ms => `${Math.floor(ms / 6e4)}:${two(Math.floor(ms / 1e3) % 60)}`;
  setInterval(() => {
    if (view.name !== "learn" || document.hidden || !round) return;
    round.time += 1000;
    const z = $(".time");
    if (z) z.textContent = duration(round.time);
  }, 1000);
  function flip() {
    flipped = !flipped;
    $(".justNow")?.remove();
    if (flipped) {
      turned = true;
      flippedAt = Date.now();
    }
    $(".card").classList.toggle("swapped", flipped);
    updateAnswerButtons();
    if (flipped) announce();
  }
  // For screen readers: the flipped card is named like the answer, and the answer is announced
  const announcer = Object.assign(document.createElement("div"), { className: "visuallyHidden" });
  announcer.setAttribute("aria-live", "polite");
  document.body.append(announcer);
  function announce() {
    const w = direction();
    announcer.lang = w.to;
    announcer.textContent = text(wordOf(round.card), w.to);
  }
  function labelCard() {
    const w = direction(),
      k = $(".card"),
      t = text(wordOf(round.card), flipped ? w.to : w.from);
    k.setAttribute("aria-label", flipped ? t : `${t}. ${T().flipCard}`);
    if (flipped) k.lang = w.to;
    else k.removeAttribute("lang");
  }
  // Not flipped yet: the hand on the card shows where to tap
  function wave() {
    if (Date.now() - shownAt > 700)
      $(".frontside .hand").animate([{ transform: "none" }, { transform: "scale(1.35)" }, { transform: "none" }], { duration: 420, easing: "ease-in-out" });
  }
  // Words are read aloud only by a voice of their language. If the device has none, a hint appears instead of a wrong pronunciation.
  const VOICE_CODES = { de: "deu|ger", en: "eng", es: "spa", ru: "rus", fr: "fra|fre", it: "ita" },
    voices = () => window.speechSynthesis?.getVoices() || [];
  voices(); // the list often loads only after it was asked for once
  function voiceFor(language) {
    const fits = new RegExp(`^(${language}|${VOICE_CODES[language]})([-_]|$)`, "i"),
      place = TEXTS[language].place.toLowerCase();
    const score = v =>
      (v.lang.replace("_", "-").toLowerCase() === place ? 2 : 0) + (navigator.onLine === false && v.localService ? 4 : 0) + (v.default ? 1 : 0);
    return voices()
      .filter(v => fits.test(v.lang))
      .sort((a, b) => score(b) - score(a))[0];
  }
  // The device speaks only while the tapped word is still the current one: voices sometimes load late
  async function speak(word, language, stillValid, missing) {
    let v = voiceFor(language);
    for (let i = 0; !v && i < (voices().length ? 4 : 12); i++) {
      await new Promise(r => setTimeout(r, 150));
      v = voiceFor(language);
    }
    if (!stillValid()) return;
    if (!v) return missing();
    const u = new SpeechSynthesisUtterance(withoutHint(word));
    u.voice = v;
    u.lang = v.lang.replace("_", "-");
    u.rate = 0.9;
    u.onerror = e => {
      if (/unavailable|network/.test(e.error)) missing();
    };
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  }
  function readAloud() {
    const w = direction(),
      language = flipped ? w.to : w.from,
      k = round.card,
      since = shownAt;
    speak(
      text(wordOf(k), language),
      language,
      () => view.name === "learn" && round?.card === k && shownAt === since,
      () => notify(T().noVoice(languageName(language))),
    );
  }
  // In a list, a tap on a row reads the word of the target language. A missing voice is mentioned once, not at every tap
  let activeRow = null;
  const told = new Set();
  function readRow(li) {
    if (!window.speechSynthesis) return;
    const l = targetLanguage(),
      w = wordOf(li.dataset.k);
    activeRow = li;
    if (!w) return;
    speak(
      text(w, l),
      l,
      () => activeRow === li && li.isConnected,
      () => {
        if (!told.has(l)) {
          told.add(l);
          notify(T().noVoice(languageName(l)));
        }
      },
    );
  }

  /* ---------- Challenge: as many correct answers as possible in a fixed time ---------- */
  // Doesn't count for the levels, because one of four answers can be guessed.
  let run = null,
    timer = 0;
  const bestKey = seconds => `${direction().from}-${direction().to}-${seconds}`;
  const best = seconds => S.docs.challenge?.best?.[bestKey(seconds)] || 0;
  const wordKind = w => (/^(der|die|das) /.test(w[0]) ? "n" : /[.?!]$/.test(w[0]) ? "s" : /^to /.test(w[1] || "") ? "v" : "a");
  function question() {
    const { to, from } = direction(),
      unseen = run.pool.filter(k => !run.asked.includes(k));
    if (!unseen.length) run.asked = [];
    const w = wordOf(shuffle(unseen.length ? unseen : run.pool)[0]),
      correct = text(w, to);
    // Wrong answers: about as useful, the same kind of word, preferably the same topic, but nothing that could also be right
    const nearby = ALL_WORDS.slice(Math.max(0, w.r - 250), w.r + 250),
      pots = [...shuffle(nearby), ...shuffle(w.t.flatMap(t => topic(t)?.words || [])).slice(0, 60)];
    const others = pots
      .filter(x => x !== w && !x.some((y, i) => y && w[i] && withoutHint(y) === withoutHint(w[i])))
      .map(x => ({ x, n: x.t.includes(w.t[0]) + 2 * (wordKind(x) === wordKind(w)) }))
      .sort((a, b) => b.n - a.n);
    const answers = [w];
    for (const { x } of others) if (answers.length < 4 && !answers.some(a => text(a, to) === text(x, to) || text(a, from) === text(x, from))) answers.push(x);
    run.asked.push(w.k);
    run.question = w;
    run.answers = shuffle(answers);
    run.picked = null;
    run.since = Date.now();
  }
  // Mostly words that were seen before, otherwise it would be guessing. At the beginning those that come next
  function runPool(id) {
    const all = candidates(id),
      seen = all.filter(k => k.s);
    // Also words that are probably known without having been seen here: otherwise the challenge would always ask the same ones
    const p = position(),
      easy = shuffle(all.filter(k => !k.s && knowledgeNew(k.w.r, p) > 0.5)).slice(0, 200);
    return [...seen, ...(seen.length + easy.length >= 12 ? easy : newOnes(all).slice(0, 40))].map(k => k.w.k);
  }
  function startRun(seconds) {
    if (!hasDirection()) store("direction", direction());
    run = { pool: runPool(chosenTopic() || firstCard()), seconds, correct: 0, wrong: 0, missedWords: [], asked: [], end: Date.now() + seconds * 1000 };
    question();
    show({ name: "challenge" });
    clearInterval(timer);
    timer = setInterval(tick, 200);
  }
  function tick() {
    if (view.name !== "challenge" || !run) return clearInterval(timer);
    const remaining = run.end - Date.now();
    if (remaining <= 0) return endRun();
    $("#time").textContent = Math.ceil(remaining / 1000);
    $("#timebar").style.width = `${remaining / run.seconds / 10}%`;
  }
  function endRun() {
    clearInterval(timer);
    readStore();
    run.bestBefore = best(run.seconds);
    if (run.correct > run.bestBefore) store("challenge", { best: { ...S.docs.challenge?.best, [bestKey(run.seconds)]: run.correct } });
    show({ name: "result" });
  }
  function pick(i) {
    if (run.picked !== null || Date.now() - run.since < 300) return;
    if (Date.now() >= run.end) return endRun();
    const current = run,
      good = run.answers[i] === run.question;
    run.picked = i;
    if (good) run.correct++;
    else {
      run.wrong++;
      if (!run.missedWords.includes(run.question.k)) run.missedWords.push(run.question.k);
    }
    show();
    tick();
    setTimeout(
      () => {
        if (run === current && view.name === "challenge") {
          question();
          show();
          tick();
        }
      },
      good ? 220 : 1100,
    );
  }

  /* ---------- Word requests ---------- */
  const request = { text: "", level: 0, topic: null, running: false, error: "", formatNumber: 0 };

  /* ---------- Views ---------- */
  let view = { name: "start" };
  // A row with the word, its translation and five bars
  function wordRow(x, s, swapped, covered) {
    const g = direction(),
      w = swapped ? { from: g.to, to: g.from } : g,
      y = T(),
      n = barsOf(s);
    const second = `${showHint(text(x, w.to))}${readingAid(text(x, w.to), w.to)}`;
    return `<li data-k="${esc(x.k)}"${covered ? ' data-action="uncover" class="covered"' : window.speechSynthesis ? ' data-action="row"' : ""}><b lang="${w.from}">${showHint(text(x, w.from))}${readingAid(text(x, w.from), w.from)}</b>${covered ? `<button aria-expanded="false" aria-label="${y.reveal}"><span lang="${w.to}" aria-hidden="true">${second}</span></button>` : window.speechSynthesis ? `<button title="${y.listen}"><span lang="${w.to}">${second}</span></button>` : `<span lang="${w.to}">${second}</span>`}
    <small>${!s && probablyKnown(x) ? `<span class="familiar" role="img" aria-label="${y.familiar}" title="${y.familiar}">${ICONS.yes}</span>` : `<span class="ability${n >= LEARNED ? " sure" : ""}" role="img" aria-label="${y.ability(n)}">${"<i></i>".repeat(n)}${"<u></u>".repeat(BARS - n)}</span>`}</small></li>`;
  }
  // Long lists are shown in pieces, otherwise phones get stuck
  const LIST_LENGTH = 60;
  function wordList(list, swapped, covered) {
    const shown = view.shown || LIST_LENGTH;
    if (view.mix && !view.query) list = shuffledList(list);
    return `<ul class="words">${list
      .slice(0, shown)
      .map(({ w, s, note }) => (note ? `<li class="note quiet">${esc(note)}</li>` : "") + wordRow(w, s, swapped, covered))
      .join("")}</ul>${list.length > shown ? `<button class="wide" data-action="showMore">${T().showMore}</button>` : ""}`;
  }
  // Shuffles what is visible, and each further piece on its own: otherwise beginners would see mostly rare words at the top
  function shuffledList(list) {
    const actions = k => {
        let h = view.mix;
        for (const c of k) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
        h ^= h >>> 15;
        h = Math.imul(h, 0x2c1b3c6d);
        return (h ^ (h >>> 12)) >>> 0;
      },
      out = [];
    for (let i = 0; i < list.length; i = i ? i + 200 : LIST_LENGTH)
      out.push(
        ...list
          .slice(i, i ? i + 200 : LIST_LENGTH)
          .map(k => [actions(k.w.k), k])
          .sort((a, b) => a[0] - b[0])
          .map(x => x[1]),
      );
    return out;
  }
  // How the wordbook looks right now: columns swapped, second column covered. Neither changes any progress
  const wordbookView = { swapped: false, covered: false };
  // The wordbook belongs to the card people come from. For the first card it shows everything or one's own topics
  const wordbookTopic = () => (view.topic && topic(view.topic) ? view.topic : firstCard());
  const listhead = (search = true) => {
    const x = T();
    return `<div class="listhead">${search ? `<input id="wordsearch" type="search" placeholder="${x.searchLabel}" aria-label="${x.searchLabel}" autocomplete="off" enterkeyhint="search" value="${esc(view.query || "")}">` : ""}${iconButton("shuffle", "shuffle", x.shuffle, ` aria-pressed="${!!view.mix}"`)}${iconButton("swapColumns", "swap", x.swapColumnsLabel, ` aria-pressed="${wordbookView.swapped}"`)}${iconButton("coverColumn", wordbookView.covered ? "eyeOff" : "eye", x.coverLabel, ` aria-pressed="${wordbookView.covered}"`)}</div>`;
  };
  // The same list in the wordbook and on a topic's page (there all words, started ones first)
  function wordbooklist() {
    const query = simplify((view.query || "").trim()),
      w = direction(),
      y = T(),
      whole = view.name === "topic",
      all = candidates(whole ? view.id : wordbookTopic());
    let list,
      elsewhere = false;
    if (query) {
      const fits = k => {
        let n = 9;
        for (const f of [w.from, w.to])
          for (const t of searchForms(k.w, f)) {
            const i = t.indexOf(query);
            if (i >= 0) n = Math.min(n, t === query || withoutHint(t).split(" ").includes(query) ? 0 : i === 0 || t[i - 1] === " " ? 1 : 2);
          }
        return n;
      };
      const forms = [w.from, w.to].map(f => formsMatching(query, f)),
        isLong = (k, f) => withoutHint(text(k.w, f)).split(" ").length > 2;
      const hits = l =>
        l
          .map(k => {
            // Its basic form first, then declined and conjugated forms, then words that only contain the text
            const n = fits(k),
              i = n ? [w.from, w.to].findIndex((f, i) => forms[i].has(k.w.k)) : -1;
            return { ...k, n: i < 0 ? n : isLong(k, [w.from, w.to][i]) ? 0.6 : 0.5 };
          })
          .filter(k => k.n < 9)
          .sort((a, b) => a.n - b.n || a.w.r - b.w.r);
      list = hits(all);
      if (!list.length && (whole || wordbookTopic())) {
        list = hits(candidates());
        elsewhere = list.length > 0;
      }
      // The word was typed in full but is not among them, only longer ones: "Hund" must not end at "hundert" or "mit dem Hund rausgehen"
      const small = f => new RegExp(`^(${SMALL_WORDS[f].split(" ").join("|")})[ ']`),
        isWord = k => [w.from, w.to].some(f => searchForms(k.w, f).some(t => withoutHint(t).trim().replace(small(f), "") === query.replace(small(f), "")));
      if (list.length && !elsewhere && !list.some(isWord) && (whole || wordbookTopic())) {
        const exact = hits(candidates()).filter(isWord);
        if (exact.length && list.length) list[0].note = y.contains(view.query.trim());
        if (exact.length) exact[0].note = `${y.allWords}${y.colon}`;
        list = [...exact, ...list];
      }
      // The word itself is shown even if it belongs to another topic, and before sentences in which the form occurs
      const there = new Set(list.map(k => k.w.k)),
        single = forms.some(z => z.size) ? hits(candidates()).filter(k => k.n === 0.5) : [];
      if (single.length) {
        elsewhere = false;
        list = [...list, ...single.filter(k => !there.has(k.w.k))]
          .map(({ note, ...k }) => k)
          .map(k => (k.n === 0 && (isLong(k, w.from) || isLong(k, w.to) || /[.!?]/.test(text(k.w, w.from))) ? { ...k, n: 0.8 } : k))
          .sort((a, b) => a.n - b.n || a.w.r - b.w.r);
      }
      const first = list.findIndex(k => k.n === 0.5 || k.n === 0.6),
        rest = list.findIndex(k => k.n >= 0.8),
        typed = view.query.trim();
      if (first >= 0) {
        list[first].note = y.formOf(typed);
        if (rest >= 0) list[rest].note = y.contains(typed);
      }
    } else if (whole) list = all.sort((a, b) => !!b.s - !!a.s || (a.s ? barsOf(a.s) - barsOf(b.s) : b.g - a.g));
    else if (view.id === "fresh") list = newOnes(all);
    else
      list = all
        .filter(k => k.s && barsOf(k.s) >= LEARNED === (view.id === "learned"))
        .sort((a, b) => (view.id === "learned" ? barsOf(b.s) - barsOf(a.s) || b.s[1] - a.s[1] : barsOf(a.s) - barsOf(b.s) || a.s[1] - b.s[1]));
    return list.length
      ? (elsewhere ? `<p class="quiet elsewhere">${y.allWords}:</p>` : "") + wordList(list, wordbookView.swapped, wordbookView.covered)
      : `<p class="quiet empty">${query ? y.notFound : y.wordbookEmpty[view.id]}</p>`;
  }
  // Topics that are not on the start page yet. While typing, the name counts, otherwise a word that belongs to the topic
  // Search without regard to accents: ё like е, ß like ss, ä like a or ae
  const simplify = s => {
    s = s.toLowerCase();
    return /[^\x00-\x7fа-я]/.test(s)
      ? s
          .replace(/й/g, "\u0001")
          .replace(/ß/g, "ss")
          .replace(/œ/g, "oe")
          .normalize("NFD")
          .replace(/\p{M}/gu, "")
          .replace(/\u0001/g, "й")
      : s;
  };
  const searchForms = (w, f) =>
    ((w.s ??= {})[f] ??= [simplify(text(w, f)), ...(/[äöü]/i.test(text(w, f)) && f === "de" ? [simplify(text(w, f).replace(/[äöü]/gi, "$&e"))] : [])]);
  // Declined and conjugated forms: the files in forms/ are loaded when someone starts to search. {language: Map(beginning: [number, endings, ...])}
  const formIndex = {};
  const loadForms = f =>
    loadScript(`forms/${f}`).then(() => {
      if (formIndex[f]) return;
      const { endings, words } = window.FORMS[f],
        shared = endings.split("\n").map(e => `,${e},`),
        index = new Map();
      for (const line of words.trim().split("\n")) {
        const [number, ...groups] = line.split("|");
        for (const group of groups) {
          const [, start, sign, rest] = group.match(/^([^:=]*)([:=])(.*)$/);
          if (!index.has(start)) index.set(start, []);
          index.get(start).push(number, sign === "=" ? shared[rest] : `,${rest},`);
        }
      }
      formIndex[f] = index;
      delete window.FORMS[f];
    });
  // For searching offline: the service worker keeps the forms of one's own two languages once they have been fetched
  setTimeout(async () => {
    if (!navigator.serviceWorker?.controller || navigator.connection?.saveData || !hasDirection()) return;
    const { from, to } = direction();
    for (const f of [from, to]) if (!(await caches.match(`forms/${f}.js`))) await fetch(`forms/${f}.js`).catch(() => {});
  }, 15000);
  // Small words that people type along: "die Häuser", "ich ging", "he went"
  const SMALL_WORDS = {
    de: "der die das den dem des ein eine einen einem einer eines ich du er sie es wir ihr zu",
    en: "the a an to i you he she it we they",
    es: "el la los las un una unos unas yo tu ella nosotros vosotros ellos ellas usted ustedes me te se nos os",
    ru: "я ты он она оно мы вы они",
    fr: "le la les un une des je tu il elle on nous vous ils elles me te se l d j m t s n",
    it: "il lo la i gli le un uno una io tu lui lei noi voi loro mi ti si ci vi l",
  };
  // Numbers of the words that have the typed text as one of their forms
  function formsMatching(query, f) {
    const index = formIndex[f];
    if (!index || query.length < 2) return new Set();
    const lookUp = t => {
      const found = new Set();
      for (let i = 0; i <= t.length; i++) {
        const list = index.get(t.slice(0, i)) || [];
        for (let j = 0; j < list.length; j += 2) if (list[j + 1].includes(`,${t.slice(i)},`)) found.add(list[j]);
      }
      return found;
    };
    const small = SMALL_WORDS[f].split(" "),
      search = q => {
        q = q.replace(/’/g, "'").replace(/\s+/g, " ");
        const words = q.split(f === "fr" || f === "it" ? /[ ']/ : " ");
        let found = lookUp(q);
        while (!found.size && words.length > 1 && small.includes(words[0])) {
          words.shift();
          found = lookUp(words.join(" "));
        }
        if (found.size || words.length < 2) return found;
        // Several words, "красную книгу": each one is a form or stands there itself
        const each = words.map(lookUp);
        for (const number of new Set(each.flatMap(z => [...z]))) {
          const w = collection().byKey.get(number),
            own = w ? simplify(text(w, f)).split(/[^\p{L}]+/u) : [];
          if (words.every((t, i) => each[i].has(number) || own.includes(t))) found.add(number);
        }
        return found;
      };
    const found = search(query);
    return found.size || f !== "de" || !/[aou]e/.test(query) ? found : search(query.replace(/([aou])e/g, "$1")); // "Haeuser"
  }
  const SYNONYMS = {
    shopping: "shopping laden kaufen shop store achats magasin compras tienda acquisti negozio покупки магазин",
    travel: "reise urlaub ferien verkehr travel trip holiday vacation voyage vacances viaje vacaciones viaggio vacanze путешествие отпуск",
    restaurant: "restaurant cafe ресторан ristorante restaurante",
    health: "krankenhaus arzt hospital doctor hopital medecin medico ospedale salud больница врач",
    work: "beruf buro job office work bureau travail oficina trabajo ufficio lavoro офис работа",
    technology: "handy telefon phone telephone telefono телефон",
    home: "wohnung haushalt mobel furniture flat maison meubles casa muebles mobili квартира мебель",
    feelings: "emotionen emotions emociones emozioni эмоции",
    school: "uni studium university universite universidad universita университет",
    vehicles: "auto car voiture coche macchina машина",
    children: "baby bebe bambini ninos ребенок",
    family: "verwandte relatives parents parientes parenti родственники",
    phrases: "satze phrases sentences frases frasi фразы small talk smalltalk",
    produce: "vegetables fruit legumes verduras verdura овощи",
    sea: "ozean urlaub ocean seaside oceano океан",
    garden: "blumen flowers gardening jardinage giardinaggio цветы огород",
    pets: "hund katze dog cat chien chat perro gato cane gatto собака кошка",
    cinema: "film filme movies serien series peliculas films фильмы tv",
    books: "literatur roman literature literatura letteratura литература",
    celebrations: "geburtstag weihnachten party birthday christmas anniversaire noel cumpleanos navidad compleanno natale день рождения вечеринка",
    crafts: "nahen stricken sewing knitting couture tricot costura cucito вязание шитье",
    camping: "zelt trekking tent tente tienda tenda палатка",
    train: "zug bahnhof railway station gare estacion stazione вокзал железная",
    hotel: "ubernachten unterkunft accommodation alojamiento hebergement alloggio отель",
    car: "werkstatt fahren führerschein garage driving taller officina машина",
    renting: "umzug vermieter moving landlord demenagement mudanza trasloco квартира переезд",
    housework: "reinigung cleaning limpieza pulizie nettoyage чистка",
    building: "handwerk heimwerken baustelle construction diy bricolage construccion cantiere строительство",
    application: "lebenslauf job interview cv curriculum entretien entrevista colloquio собеседование резюме",
    authorities: "behorde formular visum authorities forms administration administracion burocrazia visto виза анкета",
    doctor: "praxis krank zahnarzt doctor dentist dentiste dentista medico стоматолог врач",
    emergency: "unfall polizei feuerwehr accident police urgencias incidente авария полиция",
    care: "krankenhaus altenheim krankenschwester nurse hospital infirmiere enfermera infermiera медсестра больница",
    baby: "geburt schwanger birth pregnant enceinte embarazada incinta ребенок роды",
    character: "eigenschaften personlichkeit traits qualites cualidades qualita качества",
    smalltalk: "kennenlernen gesprach chat conversation conversacion conversazione знакомство разговор",
    idioms: "sprichworter proverbs refranes proverbes proverbi пословицы поговорки",
    baking: "kuchen cake gateau pastel torta пирог торт",
    fitness: "gym training sport gimnasio palestra musculation тренировка",
    internet: "online web social media soziale reseaux redes сеть",
    shapes: "grosse gewicht mass size weight taille tamano peso вес",
  };
  function topiclist() {
    const x = T(),
      query = simplify((view.query || "").trim()),
      present = new Set(cards()),
      all = [...collection().topics.values()].map(t => ({ t, name: topicName(t.id) }));
    let list;
    if (!query) list = all.filter(({ t }) => !present.has(t.id)).sort((a, b) => a.name.localeCompare(b.name, siteLanguage()));
    else {
      const score = ({ t, name }) => {
        const n = simplify(name),
          i = n.indexOf(query);
        return i === 0
          ? 0
          : i > 0 && /[^\p{L}]/u.test(n[i - 1])
            ? 1
            : i > 0
              ? 2
              : query.length > 2 && SYNONYMS[t.id]?.split(" ").some(z => simplify(z).startsWith(query))
                ? 3
                : 9;
      };
      list = all.map(z => ({ ...z, n: score(z) })).filter(z => z.n < 9);
      if (query.length > 2) {
        const f = LANGUAGES.indexOf(siteLanguage()),
          already = new Set(list.map(z => z.t.id)),
          votes = new Map();
        const w = collection().byKey.values(),
          hits = [...w]
            .filter(
              w =>
                w[f] &&
                simplify(withoutHint(w[f]))
                  .split(/[^\p{L}]+/u)
                  .some(z => z === query || (query.length > 4 && z.startsWith(query))),
            )
            .slice(0, 12);
        for (const w of hits)
          for (const [i, t] of w.t.entries())
            if (!already.has(t) && !["verbs", "adjectives", "basics"].includes(t))
              votes.set(t, (votes.get(t) || 0) + (i ? 1.5 : 1) * (simplify(withoutHint(w[f])).split(" ").at(-1) === query ? 5 : 1));
        list.push(
          ...all
            .filter(z => votes.has(z.t.id))
            .map(z => ({ ...z, n: 5 - votes.get(z.t.id) / 100 }))
            .sort((a, b) => a.n - b.n)
            .slice(0, 4),
        );
      }
      list.sort((a, b) => a.n - b.n || a.name.localeCompare(b.name, siteLanguage()));
    }
    const exact = list.some(z => simplify(z.name) === query),
      ownTopic = query && !exact && (!ACCOUNT || ACCOUNT.canRequest());
    return `${!query && ACCOUNT?.canRequest() ? `<button class="wide requestbutton" data-action="request">${ICONS.plus}${x.somethingSpecific}</button>` : ""}${list.length ? `<ul class="topics">${list.map(({ t, name }) => `<li><button data-action="putCard" data-id="${esc(t.id)}">${picture(t.id)}<span${name.split(/[ -]/).some(z => z.length > 9) ? ' class="narrow"' : ""}>${esc(name)}</span>${present.has(t.id) ? ICONS.yes : ICONS.plus}</button></li>`).join("")}</ul>` : query ? `<p class="quiet empty">${x.noTopic}</p>` : ""}
  ${ownTopic ? `<button class="${list.length ? "" : "full "}wide" data-action="newTopic">${esc(x.requestTopic((view.query || "").trim()))}</button>` : ""}`;
  }
  const longClass = (s, only) => {
    const n = (s = withoutHint(s)).length,
      k = n > 34 ? "long sentence" : n > 16 || s.split(" ").some(x => x.length > 9) ? "long" : "";
    return only ? ` ${k}` : k && ` class="${k}"`;
  };
  const flag = l => `<svg class="flag" viewBox="0 0 42 42" aria-hidden="true">${FLAGS[l]}</svg>`;
  const picture = id => `<svg class="picture" viewBox="0 0 100 100" aria-hidden="true">${PICTURES[id] || PICTURES.custom}</svg>`;
  const iconButton = (action, icon, name, extra = "") =>
    `<button class="round" data-action="${action}" aria-label="${name}" title="${name}"${extra}>${ICONS[icon]}</button>`;
  const arc = (part, offset, kind) =>
    part > 0
      ? `<circle class="${kind}" cx="50" cy="50" r="45" pathLength="100" stroke-dasharray="${part * 100} 200" stroke-dashoffset="${-offset * 100}"/>`
      : "";
  const ring = (part, inner) =>
    `<span class="ring"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="45"/>${arc(part, 0, "active")}</svg>${inner}</span>`;
  const progressText = l => T().progressText(l.learned, l.learn);
  const header = (title, target = "start", right = "") =>
    `<header class="header">${iconButton(target, "back", T().back)}<h1>${title}</h1>${right || "<i></i>"}</header>`;
  const counter = (a, target, middle) =>
    `<div class="counter">${iconButton(target, "house", T().finish)}<b class="miss" aria-label="${T().missed}${T().colon}${a.wrong}">${ICONS.no}${a.wrong}</b><div>${middle}</div><b class="hit" aria-label="${T().known}${T().colon}${a.correct}">${a.correct}${ICONS.yes}</b></div>`;
  const missedList = (a, title = T().practiseMore) =>
    a.length
      ? `<section class="sheet loose"><h2>${title}</h2><ul class="words">${a
          .map(wordOf)
          .filter(Boolean)
          .map(w => wordRow(w, progressOf(w.k) || [])) // missed: never shown as "probably known"
          .join("")}</ul></section>`
      : "";
  const choices = (action, active, list) =>
    `<div class="choices">${list.map(([id, content, name]) => `<button data-action="${action}" data-id="${id}" aria-pressed="${id === active}"${name ? ` aria-label="${name}" title="${name}"` : ""}>${content}</button>`).join("")}</div>`;
  // Front and back of a card
  function card() {
    const k = wordOf(round.card),
      w = direction(),
      a = text(k, w.from),
      b = text(k, w.to),
      x = T(),
      t = round.topic && round.topic !== MINE ? round.topic : k.t[0],
      custom = PICTURES[t] ? "" : `<small class="upper">${esc(topicName(t))}</small>`;
    const disc = `<span class="disc">${picture(t)}</span>`,
      also = sameFront(k, w.from)
        .map(z => showHint(text(z, w.to)))
        .join(", ");
    // The question is in the same place on both sides, the answer opens below it on the back
    const question = `<span class="questionblock">${custom}${disc}<strong lang="${w.from}"${longClass(a)}>${showHint(a)}</strong>${readingAid(a, w.from)}</span>`;
    return `<div class="swipe"><button class="card" data-action="flip" aria-label="${esc(a)}. ${x.flipCard}">
    <span class="frontside">${question}<span class="lower"><i class="hand">${ICONS.hand}</i></span></span>
    <span class="backside">${question}<span class="lower"><strong class="answerword${longClass(b, 1)}" lang="${w.to}">${showHint(b)}</strong>${readingAid(b, w.to)}${also ? `<small class="also">${x.also} <span lang="${w.to}">${also}</span></small>` : ""}</span></span></button></div>`;
  }
  // Words with the same front: they would be right answers too
  let sameCache = null;
  function sameFront(k, from) {
    const b = collection();
    if (sameCache?.b !== b || sameCache.from !== from) {
      const m = new Map();
      for (const w of b.byKey.values()) {
        const t = text(w, from)?.toLowerCase();
        m.has(t) ? m.get(t).push(w) : m.set(t, [w]);
      }
      sameCache = { b, from, m };
    }
    const to = direction().to,
      core = t => t && withoutHint(t).replace(/^the /, ""),
      present = new Set([core(text(k, to))]);
    return (sameCache.m.get(text(k, from).toLowerCase()) || []).filter(w => !present.has(core(text(w, to))) && present.add(core(text(w, to)))).slice(0, 2);
  }
  function welcome() {
    const x = T(),
      languageNames = choices(
        "setSiteLanguage",
        siteLanguage(),
        LANGUAGES.map(f => [f, f.toUpperCase(), TEXTS[f].name]),
      );
    if (!hasDirection())
      return `<div class="welcome">${picture("all")}<h1>${x.learnWhat}</h1>
    <div class="flags">${LANGUAGES.filter(f => f !== siteLanguage())
      .map(f => `<button data-action="targetLanguage" data-id="${f}">${flag(f)}${languageName(f)}</button>`)
      .join("")}</div>${languageNames}${ACCOUNT?.logIn() || ""}${INSTALL?.link() || ""}</div>`;
    return `<div class="welcome">${flag(targetLanguage())}<h1>${x.levelQuestion(languageName(targetLanguage()))}</h1>
    ${[1, 2, 3].map(s => `<button class="level" data-action="chooseLevel" data-id="${s}">${ICONS["level" + s]}<span><strong>${x.levelTexts[s - 1]}</strong><small lang="${targetLanguage()}">${esc(samples(s))}</small></span></button>`).join("")}
    <button class="text" data-action="otherLanguage">${x.otherLanguage}</button>${ACCOUNT?.logIn() || ""}</div>`;
  }

  /* ---------- Grammar: an area of its own. Engine and contents live in grammar/ and are loaded only when it is opened ---------- */
  const GRAMMAR_IN = { ru: ["de", "en"], en: ["de"], es: ["de", "en"], fr: ["de", "en"], it: ["de", "en"], de: ["en"] }; // per language: the languages it is explained in
  function explainedIn() {
    const languages = GRAMMAR_IN[targetLanguage()] || [];
    return languages.includes(siteLanguage()) ? siteLanguage() : languages.includes("en") ? "en" : null;
  }
  // The same on both main pages, so that nothing jumps when switching between them
  function mainHeader(nameTag = "span") {
    const x = T();
    return `<header class="header">${ICONS.logo}<${nameTag} class="siteName">${x.title}</${nameTag}>${INSTALL?.top() || ""}<div>${iconButton("statistics", "statistics", x.progress)}<button class="pair" data-action="swap" aria-label="${languageName(direction().from)} → ${languageName(direction().to)}. ${x.reverse}" title="${x.reverse}">${direction().from.toUpperCase()}<i>→</i>${direction().to.toUpperCase()}</button>${iconButton("settings", "sliders", x.settings)}</div></header>`;
  }
  function areaTabs(active) {
    if (!explainedIn()) return "";
    const tabs = [
      ["start", "words"],
      ["grammar", "grammar"],
    ].map(([action, id]) => `<button data-action="${action}"${id === active ? ' aria-current="page"' : ""}>${T().areas[id]}</button>`);
    const note = active === "grammar" && explainedIn() !== siteLanguage() ? `<p class="quiet middle">${T().explainedIn}</p>` : "";
    return `<nav class="areaTabs">${tabs.join("")}</nav>${note}`;
  }
  const scripts = {};
  const loadGrammar = file => loadScript(`grammar/${file}`);
  const loadScript = file =>
    (scripts[file] ??= new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = `${file}.js`;
      script.onload = resolve;
      script.onerror = () => {
        delete scripts[file];
        script.remove();
        reject();
      };
      document.head.append(script);
    }));
  let grammar = null,
    grammarShown = ""; // the open grammar and the progress it shows
  const grammarProgress = target => ({ done: Object.keys(S.docs[`grammar-${target}`]?.done || {}), latin: S.docs.levels?.latin ?? true });
  async function openGrammar() {
    const target = targetLanguage(),
      explain = explainedIn(),
      box = $("#grammar"),
      id = `grammar-${target}`;
    try {
      await loadGrammar("engine"); // the contents need it while loading
      await Promise.all([loadGrammar(target), ...(explain === "de" ? [] : [loadGrammar(`engine-${explain}`)])]);
      if (window.GRAMMAR[target].source !== explain) await loadGrammar(`${target}-${explain}`);
    } catch {
      if (box.isConnected) box.innerHTML = `<p class="error">${T().grammarMissing}</p>`;
      return;
    }
    if (!box.isConnected) return;
    box.innerHTML = "";
    closeGrammar();
    grammarShown = JSON.stringify(grammarProgress(target));
    grammar = window.GRAMMAR_ENGINE(box, {
      target,
      explain,
      ...grammarProgress(target),
      place: view.place || "path",
      css: "grammar/grammar.css",
      title: false,
      go: goInGrammar,
      save({ done, latin }) {
        const before = S.docs[id]?.done || {},
          added = done.filter(station => !(station in before));
        if (added.length) store(id, { ...S.docs[id], done: { ...before, ...Object.fromEntries(added.map(station => [station, dayNumber()])) } });
        if (target === "ru" && latin !== (S.docs.levels?.latin ?? true)) store("levels", { ...S.docs.levels, latin });
        grammarShown = JSON.stringify(grammarProgress(target));
      },
    });
    frameGrammar();
  }
  // The switch between the areas is only shown on the two main pages of the grammar
  function frameGrammar() {
    for (const part of app.children) if (part.id !== "grammar") part.hidden = !["path", "overview"].includes(grammar?.place() || "path");
  }
  function goInGrammar(place) {
    view.place = place;
    grammar.show(place);
    frameGrammar();
    syncHistory();
  }
  function grammarBack() {
    const above = grammar?.parent(grammar.place());
    if (above) goInGrammar(above);
    return !!above;
  }
  function closeGrammar() {
    grammar?.close();
    grammar = null;
  }
  // New progress from another device
  function refreshGrammar() {
    if (!grammar) return false;
    const progress = grammarProgress(targetLanguage()),
      text = JSON.stringify(progress);
    if (text !== grammarShown) {
      grammarShown = text;
      grammar.update(progress);
    }
    return true;
  }
  const REPORT_FORM = window.CONFIG?.reportForm;
  addEventListener("message", e => {
    if (e.origin !== "https://tally.so" || view.name !== "report" || !/Tally\.FormSubmitted/.test(typeof e.data === "string" ? e.data : e.data?.event || "")) return;
    ACTIONS.reportBack();
    notify(T().reportThanks);
  });
  const VIEWS = {
    start() {
      if (!hasDirection() || !level()) return welcome();
      const x = T();
      // Number with its word below, like the tabs of the notebook: no colour to decode
      const amount = (n, word) => `<span class="amount"><b>${formatNumber(n)}</b>${word}</span>`;
      const numbers = (l, v) =>
        l.learned + l.learn || v
          ? `<span class="amounts">${v ? `<span class="first" title="${x.priority}">${ICONS.star}</span>` : ""}${l.learned ? amount(l.learned, x.learned) : ""}${l.learn ? amount(l.learn, x.learningNow) : ""}</span>`
          : "";
      const topicCard = (id, name, l, inner, add) =>
        `<li data-id="${esc(id)}"><button class="topiccard" data-action="choose" data-id="${esc(id)}" aria-label="${esc(name)}${add ? `, ${progressText(l)}` : l ? `, ${progressText(l)}` : ""}"><span class="disc">${inner}</span>${add && cards().length ? "" : `<strong${longClass(name)}>${esc(name)}</strong>`}<span class="lower">${add || (l ? numbers(l, priorities().includes(id)) : "")}</span></button>${id && l ? `<button class="corner" data-action="topic" data-id="${esc(id)}" aria-label="${esc(name)}${x.colon}${x.viewWords}" title="${x.viewWords}">${ICONS.list}</button><button class="corner removecard" data-action="dropCard" data-id="${esc(id)}" aria-label="${esc(name)}${x.colon}${x.dropCard}" title="${x.dropCard}">${ICONS.no}</button>` : ""}${id && id === randomCard() ? `<button class="keepCard" data-action="keepCard" data-id="${esc(id)}" aria-label="${x.keep}${x.colon}${esc(name)}">${ICONS.plus}${x.keep}</button>` : ""}${
          add && cards().length
            ? `<div class="scopeSwitch" role="group">${[
                [1, x.myTopics],
                [0, x.allWords],
              ]
                .map(([m, n]) => `<button data-action="scopeSwitch" data-id="${m}" aria-pressed="${!!m === !!firstCard()}">${n}</button>`)
                .join("")}</div>`
            : ""
        }</li>`;
      const z = randomCard(),
        carousel = [
          [
            "",
            firstCard() ? x.myTopics : x.allWords,
            counts(firstCard()),
            picture("all"),
            `<span class="amounts">${ability().enough ? `<b class="cefr">${CEFR[cefrIndex()]}</b>` : ""}${numbers(counts(firstCard()))}</span>`,
          ],
          ...cards().map(id => [id, topicName(id), counts(id), picture(id)]),
          ...(z ? [[z, topicName(z), counts(z), `${picture(z)}<i class="diceMark">${ICONS.dice}</i>`]] : []),
          [REQUEST_CARD, x.add, null, ICONS.plus],
        ];
      return `${mainHeader("h1")}
    ${areaTabs("words")}
    <ul class="carousel">${carousel.map(z => topicCard(...z)).join("")}</ul>
    <div class="score">${carousel.map(([id]) => `${id === REQUEST_CARD ? "" : "<i></i>"}`).join("")}<button data-action="add" aria-label="${x.add}" title="${x.add}"></button><button class="dice" data-action="rollDice" aria-label="${x.dice}" title="${x.dice}">${ICONS.dice}</button></div>
    <nav class="actions"><button data-action="challengeMenu"><span>${ICONS.clock}</span>${x.challenge}</button><button class="play" data-action="play"><span></span><b></b></button><button data-action="wordbook"><span>${ICONS.wordbook}</span>${x.wordbookShort}</button></nav>`;
    },
    grammar() {
      return `${mainHeader()}${areaTabs("grammar")}<div id="grammar"><p class="load" role="status">…</p></div>`;
    },
    learn() {
      const x = T(),
        w = direction();
      return `${counter(round, "finish", `<span class="time" title="${x.time}">${duration(round.time)}</span>`)}
    <div class="stage${w.from === "ru" ? " russianfront" : ""}">${card()}
      ${withRussian() ? `<button class="corner abc" data-action="latin" aria-pressed="${latin()}" aria-label="${x.latin}" title="${x.latin}">abc</button>` : ""}
      ${"speechSynthesis" in window ? `<button class="corner listen" data-action="listen" aria-label="${x.listen}">${ICONS.sound}</button>` : ""}
      ${Date.now() - answeredAt < UNDO_TIME ? `<button class="justNow" data-action="undoLast">${ICONS.undo}${x.undoLast}</button>` : ""}
      ${round.finished ? "" : trail.length === 1 && !flipped ? `<button class="lookFirst" data-action="openSet" aria-label="${x.lookFirst}">${ICONS.wordbook}<span>${x.lookFirst}</span></button>` : `<button class="corner lookAgain" data-action="openSet" aria-label="${x.setTitle}" title="${x.setTitle}">${ICONS.wordbook}</button>`}
      ${REPORT_FORM ? `<button class="corner report" data-action="report" aria-label="${x.report}" title="${x.report}">${ICONS.flag}</button>` : ""}</div>
    <div class="answer"><button class="miss" data-action="no" aria-label="${x.no}" title="${x.no}">${ICONS.no}</button><button class="hit" data-action="yes" aria-label="${x.yes}" title="${x.yes}">${ICONS.yes}</button></div>`;
    },
    // Something is wrong with a translation: a form that already knows the word. Counts nothing, the card waits
    report() {
      const x = T(),
        w = direction(),
        k = wordOf(round.card),
        a = text(k, w.from),
        b = text(k, w.to),
        q = new URLSearchParams({
          hideTitle: 1,
          transparentBackground: 1,
          alignLeft: 1,
          question: x.reportQuestion,
          number: k.k,
          word: a,
          translation: b,
          pair: `${w.from}-${w.to}`,
          language: siteLanguage(),
          thanks: x.reportThanks, // shown by the form itself, in case this page doesn't hear that it was sent
        });
      return `${header(x.report, "reportBack")}<section class="sheet"><h2 class="reported"><span lang="${w.from}">${showHint(a)}</span> → <span lang="${w.to}">${showHint(b)}</span></h2>
    ${navigator.onLine === false ? `<p role="status">${x.reportOffline}</p>` : `<iframe class="form" title="${esc(x.reportQuestion)}" src="${esc(`${REPORT_FORM}?${q}`)}"></iframe>`}</section>`;
    },
    // The words of the set side by side: read, cover, then on to the cards. Counts nothing
    set() {
      const x = T();
      return `${header(x.setTitle, "toCards")}<section class="sheet setpage">${listhead(false)}${wordList(view.keys.map(k => ({ w: wordOf(k), s: progressOf(k) })).filter(k => k.w), wordbookView.swapped, wordbookView.covered)}
    <div class="next"><button class="full" data-action="toCards">${ICONS.play}${x.toCards}</button></div></section>`;
    },
    end() {
      const x = T(),
        all = round.correct + round.wrong;
      return `<div class="big">${ring(round.correct / all, `<b>${round.correct}</b>`)}<h1>${round.finished && !round.free ? x.finished : round.correct * 2 >= all ? x.wellDone : x.keepGoing}</h1><p>${x.ofCards(all, round.correct)} · ${duration(round.time)}</p></div>
    <div class="next"><button class="full" data-action="next">${ICONS.play}${x.learnOn}</button>${iconButton("start", "house", x.done)}</div>${ACCOUNT?.hint() || ""}${missedList(round.missedWords)}`;
    },
    topic() {
      const t = topic(view.id);
      if (!t) return VIEWS.start();
      const y = T(),
        isMine = cards().includes(t.id);
      return `${header("", view.cameFrom || "start", ACCOUNT && !ACCOUNT.canRequest() ? "" : iconButton("more", "plus", y.more, ` data-id="${esc(t.id)}"`))}
    <div class="big">${ring(0, picture(t.id))}<h1>${esc(topicName(t.id))}</h1><p>${view.fresh ? esc(view.fresh) : progressText(counts(t.id))}</p></div>
    <div class="next"><button class="full" data-action="learn" data-id="${esc(t.id)}">${ICONS.play}${y.learn}</button></div>
    <button class="text priority" data-action="priority" data-id="${esc(t.id)}" aria-pressed="${priorities().includes(t.id)}">${ICONS.star}${y.priority}</button>
    <section class="sheet">${listhead()}<div id="wordbooklist">${wordbooklist()}</div>
    <div class="away">${isMine ? `<button class="text" data-action="dropCard">${y.dropCard}</button>` : `<button class="text" data-action="putCard" data-id="${esc(t.id)}">${y.putCard}</button>`}
</div></section>`;
    },
    // A field that completes existing topics. If none fits, the topic can be requested
    add() {
      const x = T();
      return `${header(x.add)}<section class="sheet"><div class="listhead"><input id="topicsearch" type="search" placeholder="${x.addField}" aria-label="${x.addField}" autocomplete="off" enterkeyhint="done" maxlength="60" value="${esc(view.query || "")}"></div><div id="topiclist">${topiclist()}</div></section>`;
    },
    challengeMenu() {
      const x = T(),
        selected = chosenTopic() || firstCard();
      return `${header(x.challenge)}<div class="big clock">${ICONS.clock}<h2>${x.challengeText}</h2>${selected ? `<p>${esc(topicName(selected))}</p>` : ""}</div>
    <div class="timebuttons">${CHALLENGE_TIMES.map(z => `<button data-action="startRun" data-id="${z}" aria-label="${x.secondsText(z)}, ${best(z) ? x.bestScore(best(z)) : x.noBestScore}"><strong>${z}</strong><small>${x.seconds}</small></button><span>${best(z) ? `${ICONS.trophy}${best(z)}` : ""}</span>`).join("")}</div>`;
    },
    challenge() {
      const x = T(),
        w = direction(),
        a = text(run.question, w.from),
        remaining = Math.max(0, run.end - Date.now());
      return `${counter(run, "challengeMenu", `<b id="time" role="timer">${Math.ceil(remaining / 1000)}</b>`)}
    <span class="bars"><i id="timebar" style="width:${remaining / run.seconds / 10}%"></i></span>
    <div class="question"><strong lang="${w.from}"${longClass(a)}>${showHint(a)}</strong>${readingAid(a, w.from)}</div>
    <div class="options">${run.answers
      .map((o, i) => {
        const good = o === run.question,
          b = text(o, w.to);
        return `<button data-action="pick" data-id="${i}" lang="${w.to}" class="${run.picked === null ? "" : good ? "good" : i === run.picked ? "bad" : "out"}">${run.picked === null ? "" : good ? ICONS.yes : i === run.picked ? ICONS.no : ""}${showHint(b)}${readingAid(b, w.to)}</button>`;
      })
      .join("")}</div>`;
    },
    result() {
      const x = T(),
        fresh = run.correct > run.bestBefore && run.bestBefore > 0;
      return `<div class="big">${ring(fresh ? 1 : run.correct / (run.bestBefore || run.correct + run.wrong) || 0, `<b>${run.correct}</b>`)}<h1>${fresh ? x.newBestScore : x.timeUp}</h1><p>${fresh || !run.bestBefore ? x.correctIn(run.correct, run.seconds) : x.bestScore(run.bestBefore)}</p></div>
    <div class="next"><button class="full" data-action="startRun" data-id="${run.seconds}">${ICONS.undo}${x.onceMore}</button>${iconButton("challengeMenu", "clock", x.otherTime)}${iconButton("start", "house", x.done)}</div>${missedList(run.missedWords, x.no)}`;
    },
    wordbook() {
      const x = T(),
        l = counts(wordbookTopic()),
        selected = wordbookTopic();
      return `${header(selected ? esc(topicName(selected)) : x.wordbook)}<div class="tabs" role="group" aria-label="${x.wordbook}">${[
        ["fresh", x.fresh, ICONS.plus],
        ["learn", x.learningNow, l.learn],
        ["learned", x.learned, l.learned],
      ]
        .map(
          ([id, title, z]) =>
            `<button data-action="tabs" data-id="${id}" aria-pressed="${id === view.id}"><b>${typeof z === "number" ? formatNumber(z) : z}</b>${title}</button>`,
        )
        .join("")}</div>
    <section class="sheet">${listhead()}
    <div id="wordbooklist">${wordbooklist()}</div></section>`;
    },
    settings() {
      const x = T(),
        w = direction(),
        flags = LANGUAGES.map(f => [f, flag(f), languageName(f)]);
      return `${header(x.settings)}<section class="sheet settingslist">
    <h2>${x.cardShows}${x.colon}${languageName(w.from)}</h2>${choices("from", w.from, flags)}
    <h2>${x.youAnswer}${x.colon}${languageName(w.to)}</h2>${choices("to", w.to, flags)}
    <h2>${x.levelShort}${x.colon}${CEFR[cefrIndex()]}</h2>${choices(
      "setLevel",
      String(level()),
      x.levels.map((n, i) => [String(i + 1), `${ICONS["level" + (i + 1)]}<span>${n}</span>`]),
    )}<p class="quiet small">${x.levelMoves}</p>
    ${
      withRussian()
        ? `<h2>${x.latin}</h2>${choices("setLatin", latin() ? "1" : "", [
            ["", "привет"],
            ["1", `привет <small>${transliterate("привет")}</small>`],
          ])}`
        : ""
    }
    <h2>${x.setSize}</h2>${choices(
      "setSize",
      String(setSize()),
      SET_SIZES.map(n => [String(n), String(n)]),
    )}
    <h2>${x.siteLanguage}</h2>${choices(
      "setSiteLanguage",
      siteLanguage(),
      LANGUAGES.map(f => [f, f.toUpperCase(), TEXTS[f].name]),
    )}
    <h2>${x.view}</h2>${choices("setTheme", themeMode(), [
      ["light", ICONS.light, x.light],
      ["dark", ICONS.dark, x.dark],
    ])}
    ${INSTALL?.row() || ""}
    ${ACCOUNT.settings()}
    <div class="away">${view.askReset ? `<p>${x.resetText}</p><button class="wide warning" data-action="reset" data-id="${pair()}">${x.resetPair(languageName(w.from), languageName(w.to))}</button><button class="wide warning" data-action="reset" data-id="">${x.resetAll}</button><button class="wide" data-action="askReset">${x.keep}</button>` : `<button class="text" data-action="askReset">${x.reset}</button>`}</div></section>`;
    },
    // How much do I know, am I getting on: there is nothing else here
    statistics() {
      const y = T(),
        k = ability(),
        w = direction(),
        l = targetLanguage(),
        custom = l === w.from ? w.to : w.from,
        understand = `${l}-${custom}`,
        say = `${custom}-${l}`,
        v = learnedIn(understand),
        g = learnedIn(say);
      const more = v > g || (v === g && progressFor(understand).byKey.size > progressFor(say).byKey.size) ? understand : say,
        today = dayNumber(),
        learns = [...progressFor(more).byKey].filter(([k, s]) => barsOf(s) < LEARNED && collection().byKey.has(k)).length;
      const syncHistory = historyOf(more),
        previous = syncHistory.findLast(e => e[0] <= today - 7),
        add = syncHistory.length ? Math.max(v, g) - (previous ? previous[1] : syncHistory[0][2]) : 0;
      const answered = back => {
        const d = new Date();
        d.setDate(d.getDate() - back);
        const z = daySum(S.docs[`days-${d.getFullYear()}-${two(d.getMonth() + 1)}`]?.days?.[d.getDate()]);
        return z[0] + z[1];
      };
      let order = 0;
      for (let i = answered(0) ? 0 : 1; answered(i); i++) order++;
      return `${header(y.progress)}
    <div class="big total"><b>${formatNumber(Math.max(v, g))}</b><h2>${y.wordsLearned(Math.max(v, g))}</h2><p>${[
      add ? y.in7((add > 0 ? "+" : "−") + formatNumber(Math.abs(add))) : "",
      learns ? `${formatNumber(learns)} ${y.learningNow}` : "",
    ]
      .filter(Boolean)
      .map(z => `<span>${z}</span>`)
      .join("")}</p></div>
    ${v && g ? `<dl class="both"><div><dt>${y.youUnderstand}</dt><dd>${formatNumber(v)}</dd></div><div><dt>${y.youSay}</dt><dd>${formatNumber(g)}</dd></div></dl>` : ""}
    ${curve([understand, say])}
    ${k.enough ? `<p class="estimate"><b>${CEFR[cefrIndex()]}</b>${y.estimated(formatNumber(roundNicely(k.n)))}${iconButton("info", "info", y.info, ` aria-expanded="${!!view.info}"`)}</p>${view.info ? `<p class="explained" role="status">${y.infoText}</p>` : ""}` : ""}
    ${order ? `<p class="order">${ICONS.flame}<b>${order}</b> ${y.order(order)}</p>` : ""}`;
    },
  };
  // One line: words learned over the days. Between two learning days it stays level
  function curve(directions) {
    const merge = directions.map(historyOf).filter(l => l.length),
      today = dayNumber();
    if (!merge.length) return "";
    const offset = Math.max(today - 364, Math.min(...merge.map(l => l[0][0])) - 1),
      score = [];
    for (let t = offset; t <= today; t++) score.push([t, Math.max(...merge.map(l => l.findLast(e => e[0] <= t)?.[1] ?? l[0][2]))]);
    const y = T(),
      w = score.map(p => p[1]),
      lower = Math.min(...w),
      upper = Math.max(...w);
    if (upper === lower) return "";
    const X = t => 8 + ((t - offset) / (today - offset)) * 324,
      Y = n => 118 - ((n - lower) / (upper - lower)) * 88,
      line = score.map(([t, n], i) => `${i ? "L" : "M"}${X(t).toFixed(1)} ${Y(n).toFixed(1)}`).join("");
    const [t1, n1] = score.at(-1),
      date = t => new Date(t * 864e5).toLocaleDateString(y.place, { day: "numeric", month: "short", timeZone: "UTC" }),
      from = formatNumber(score[0][1]),
      shown = formatNumber(n1);
    return `<section class="sheet curve"><h2>${y.curve}</h2><svg viewBox="0 0 340 150" role="img" aria-label="${y.curve}${y.colon}${date(offset)} ${from}, ${y.todayLabel} ${shown}">
    <path class="area" d="${line}L${X(today)} 124L${X(offset)} 124Z"/><path class="line" d="${line}"/><circle cx="${X(t1)}" cy="${Y(n1)}" r="5"/>
    <text x="332" y="${Y(n1) > 34 ? Y(n1) - 13 : Y(n1) - 12}" text-anchor="end" class="value">${shown}</text>${Math.abs(score[0][1] - n1) > (upper - lower) * 0.2 ? `<text x="8" y="${Y(score[0][1]) - 10}">${from}</text>` : ""}
    <text x="8" y="145">${date(offset)}</text><text x="332" y="145" text-anchor="end">${y.todayLabel}</text></svg></section>`;
  }
  function updateAnswerButtons() {
    labelCard();
    $(".answer").classList.toggle("covered", !flipped);
    for (const b of $(".answer").children) b.setAttribute("aria-disabled", !flipped);
    $(".stage").classList.toggle("flipped", flipped);
  }
  /* ---------- The row of cards on the start page ---------- */
  const REQUEST_CARD = "+";
  let frontCard = "",
    scrolledAt = 0;
  const middle = () => frontCard;
  function scrollToCard(id, behavior = "smooth") {
    const r = $(".carousel"),
      li = [...r.children].find(l => l.dataset.id === id) || r.children[0];
    scrolledAt = Date.now(); // don't redraw in the middle of the movement
    r.scrollTo({
      left: li.offsetLeft - (r.clientWidth - li.offsetWidth) / 2,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : behavior,
    });
  }
  function highlight() {
    const r = $(".carousel");
    if (!r || moving) return;
    const m = r.scrollLeft + r.clientWidth / 2,
      a = [...r.children];
    const n = a.reduce((b, l, i) => (Math.abs(l.offsetLeft + l.offsetWidth / 2 - m) < Math.abs(a[b].offsetLeft + a[b].offsetWidth / 2 - m) ? i : b), 0);
    frontCard = a[n].dataset.id;
    a.forEach((l, i) => {
      l.className = i === n ? "active" : i < n ? "left" : "right";
    });
    [...$(".score").children].forEach((l, i) => l.classList.toggle("active", i === n));
    a.forEach((l, i) =>
      l.querySelectorAll("button").forEach(b => {
        b.tabIndex = i === n ? 0 : -1;
      }),
    );
    const plus = frontCard === REQUEST_CARD,
      unsaved = plus ? 0 : counts(frontCard || firstCard()).due,
      x = T(),
      content = plus ? ICONS.plus : ICONS.play;
    const play = $(".play"),
      fresh = `${frontCard}|${unsaved}`;
    if (play.dataset.state !== fresh) {
      play.dataset.state = fresh;
      play.innerHTML = `<span>${content}${unsaved ? `<em aria-hidden="true">${unsaved}</em>` : ""}</span>${plus ? x.addShort : x.learn}`;
      if (unsaved) play.setAttribute("aria-label", `${x.learn}, ${x.asked(unsaved)}`);
      else play.removeAttribute("aria-label");
    }
  }
  // Hold a card (with the mouse: just drag it) and the row shrinks, so that the card can be moved to another place. The first card and the plus stay where they are
  let held = null, // the finger is on a card: { id, x, timer }
    moving = null, // the card is being moved: { row, li, items, step, from, to, x, frame }
    droppedAt = 0;
  app.addEventListener("pointerdown", e => {
    const li = view.name === "start" && e.isPrimary && !e.button && !e.target.closest(".corner") && e.target.closest(".carousel li");
    if (!li || !cards().includes(li.dataset.id) || cards().length < 2) return;
    held = { id: li.dataset.id, x: e.clientX, y: e.clientY, mouse: e.pointerType === "mouse", timer: setTimeout(liftCard, 400) };
  });
  addEventListener("pointermove", e => {
    if (!held) return;
    if (moving) moving.x = e.clientX;
    else if (Math.hypot(e.clientX - held.x, e.clientY - held.y) > 8) {
      if (!held.mouse) return dropCard();
      liftCard();
      if (moving) moving.x = e.clientX;
    }
  });
  addEventListener("pointerup", () => dropCard(true));
  addEventListener("pointercancel", () => dropCard());
  app.addEventListener("contextmenu", e => held && e.preventDefault());
  function liftCard() {
    const row = $(".carousel"),
      li = row && [...row.children].find(l => l.dataset.id === held.id);
    clearTimeout(held.timer);
    if (!li) return (held = null);
    const items = [...row.children].filter(l => cards().includes(l.dataset.id));
    row.classList.add("sorting");
    li.classList.add("lifted");
    const from = items.indexOf(li);
    moving = { row, li, items, from, to: from, step: items[1].offsetLeft - items[0].offsetLeft, x: held.x };
    row.scrollLeft = li.offsetLeft + li.offsetWidth / 2 - (held.x - row.getBoundingClientRect().left);
    followFinger();
  }
  // Runs with every frame: near the edges the row scrolls on by itself
  function followFinger() {
    const { row, li, items, from, step, x } = moving;
    if (!li.isConnected) return dropCard();
    const box = row.getBoundingClientRect(),
      edge = Math.min(70, box.width / 5),
      beyond = Math.max(0, x - box.right + edge) - Math.max(0, box.left + edge - x);
    if (beyond) row.scrollLeft += (Math.max(-edge, Math.min(edge, beyond)) / edge) * 9;
    const shift = x - box.left + row.scrollLeft - li.offsetLeft - li.offsetWidth / 2,
      to = Math.max(0, Math.min(items.length - 1, from + Math.round(shift / step)));
    moving.to = to;
    items.forEach((l, i) => {
      l.style.transform = l === li ? `translateX(${shift}px) scale(1.08)` : `translateX(${i > from && i <= to ? -step : i < from && i >= to ? step : 0}px)`;
    });
    moving.frame = requestAnimationFrame(followFinger);
  }
  function dropCard(keep) {
    if (!held) return;
    clearTimeout(held.timer);
    const m = moving,
      { id } = held;
    held = moving = null;
    if (!m) return;
    cancelAnimationFrame(m.frame);
    droppedAt = Date.now();
    if (!m.li.isConnected) return;
    if (keep && m.to !== m.from) placeCard(id, m.to);
    frontCard = id;
    show();
  }
  function placeCard(id, to) {
    const l = cards().filter(t => t !== id);
    l.splice(to, 0, id);
    store("cards", { topics: l });
  }
  let ready = false,
    openedAt = 0; // when the current screen appeared
  // The phone's back button: one screen back, only from the start page does it leave the site
  let skipPop = false;
  function syncHistory() {
    try {
      const deep = history.state?.lingua,
        start = view.name === "start";
      if (!start && !deep) history.pushState({ lingua: 1 }, "");
      if (start && deep && !skipPop) {
        skipPop = true;
        history.back();
      }
    } catch {}
  }
  function goBack() {
    if (view.name === "start") return;
    if (view.name === "learn") ACTIONS.finish();
    else if (view.name === "set") ACTIONS.toCards();
    else if (view.name === "report") ACTIONS.reportBack();
    else if (["challenge", "result"].includes(view.name)) ACTIONS.challengeMenu();
    else if (view.name === "request") ACTIONS.requestBack();
    else if (view.name === "grammar" && grammarBack()) return;
    else if (view.name === "install") ACTIONS.installBack();
    else if (["account", "legal"].includes(view.name) && hasDirection() && level()) ACTIONS.settings();
    else show({ name: "start" });
  }
  addEventListener("popstate", () => {
    if (skipPop) {
      skipPop = false;
      syncHistory();
    } else if (ready) goBack();
  });
  function show(fresh) {
    if (fresh) {
      // Whoever comes back finds the card in front that they left
      if (ready && view.name === "start" && fresh.name !== "start" && $(".carousel") && !["learn", "topic", "requestResult"].includes(fresh.name)) saveTopic(middle() === REQUEST_CARD ? "" : middle());
      view = fresh;
      openedAt = Date.now();
      if (Date.now() - storageFull > 4000) $("#notice").hidden = true; // the warning that nothing is saved stays
    }
    if (!ready) return;
    syncHistory();
    ROOT.lang = siteLanguage();
    document.title = T().title;
    if (S.docs.themeMode?.mode) ROOT.dataset.themeMode = themeMode();
    else delete ROOT.dataset.themeMode;
    closeGrammar();
    app.innerHTML = VIEWS[view.name]();
    app.className = $(".stage, .question, .carousel") ? "full" : view.name === "grammar" ? "grammar" : "";
    if (view.name === "grammar") openGrammar();
    if (view.name === "learn") {
      updateAnswerButtons();
      if (flipped) $(".card").classList.add("swapped");
      hideUndoSoon();
      if (fresh) {
        announcer.textContent = "";
        $(".card").focus({ preventScroll: true });
      }
    }
    if (view.name === "start" && $(".carousel")) {
      if (fresh) frontCard = chosenTopic() || "";
      scrollToCard(frontCard, "instant");
      highlight();
      $(".carousel").addEventListener(
        "scroll",
        () => {
          scrolledAt = Date.now();
          highlight();
        },
        { passive: true },
      );
      // While a card is being moved the row must not scroll along with the finger
      $(".carousel").addEventListener("touchmove", e => moving && e.preventDefault(), { passive: false });
    }
    if (fresh) scrollTo(0, 0);
  }
  // New data from the account: refresh overviews, but never replace a card or an input field under someone's fingers
  let redrawLater = 0;
  function redraw() {
    if (refreshGrammar()) return;
    clearTimeout(redrawLater);
    const wait = held ? 700 : 700 - (Date.now() - scrolledAt);
    if (wait > 0) redrawLater = setTimeout(redraw, wait);
    else if (
      ready &&
      ["start", "topic", "statistics", "wordbook"].includes(view.name) &&
      !view.shown &&
      !["SELECT", "INPUT"].includes(document.activeElement?.tagName)
    )
      show();
  }
  let clock,
    undoUntil = 0;
  // After the phone was asleep: an "Undo" whose time is over is gone, the account may have heard of the change by now
  document.addEventListener("visibilitychange", () => {
    if (undoUntil && Date.now() > undoUntil) $("#notice").hidden = true;
  });
  function notify(t, name, deed) {
    const m = $("#notice");
    m.textContent = t;
    m.hidden = false;
    undoUntil = deed ? Date.now() + 8000 : 0;
    clearTimeout(clock);
    clock = setTimeout(
      () => {
        m.hidden = true;
      },
      deed ? 8000 : 4500,
    );
    if (deed) {
      const b = document.createElement("button");
      b.textContent = name;
      b.onclick = () => {
        m.hidden = true;
        deed();
      };
      m.append(" ", b);
    }
  }
  $("#notice").addEventListener("click", e => {
    if (e.target.id === "notice") e.target.hidden = true;
  });

  const returnView = () => (["add", "topic"].includes(view.name) ? view : null);
  const ACTIONS = {
    start: () => show({ name: "start" }),
    grammar: () => {
      if (view.name !== "grammar") show({ name: "grammar" });
    },
    statistics: () => show({ name: "statistics" }),
    request: () => {
      if (!request.running) Object.assign(request, { level: 0, topic: null });
      show({ name: "request", from: returnView() });
    },
    requestBack: () => show(view.from || { name: "start" }),
    settings: () => show({ name: "settings" }),
    // If the choice matches the device again, the site keeps following the device
    setTheme(b) {
      const m = b.dataset.id;
      store("themeMode", { mode: m === systemTheme() ? null : m });
      again(b);
    },
    setSiteLanguage(b) {
      store("siteLanguage", { code: b.dataset.id });
      again(b);
    },
    targetLanguage(b) {
      store("direction", { from: siteLanguage(), to: b.dataset.id });
      round = null;
      show({ name: "start" });
    },
    otherLanguage() {
      store("direction", { from: null });
      show({ name: "start" });
    },
    from: b => language("from", b),
    to: b => language("to", b),
    setLevel(b) {
      if (+b.dataset.id === level()) return;
      const previous = Object.fromEntries(["levels", "position"].map(id => [id, S.docs[id]]));
      saveLevel(+b.dataset.id);
      again(b);
      notify(`${T().levelShort}${T().colon}${CEFR[cefrIndex()]}`, T().undoLast, () => {
        for (const id in previous) previous[id] ? store(id, previous[id]) : erase(id);
        round = null;
        show();
      });
    },
    setSize(b) {
      store("setSize", { size: +b.dataset.id });
      again(b);
    },
    setLatin(b) {
      store("levels", { ...S.docs.levels, latin: !!b.dataset.id });
      again(b);
    },
    choose(b) {
      if (b.dataset.id !== middle()) return scrollToCard(b.dataset.id);
      ACTIONS.play();
    },
    play() {
      const id = middle();
      if (id === REQUEST_CARD) return ACTIONS.add();
      startLearning(id);
    },
    learnOn: () => startLearning(chosenTopic() || ""),
    challengeMenu: () => show({ name: "challengeMenu" }),
    startRun: b => startRun(+b.dataset.id),
    pick: b => pick(+b.dataset.id),
    wordbook() {
      const id = middle() === REQUEST_CARD ? "" : middle();
      show({ name: "wordbook", topic: id, id: counts(id || firstCard()).learn ? "learn" : "fresh" });
    },
    shuffle() {
      if (view.mix) view.mix = 0;
      else {
        view.mix = 1 + Math.floor(Math.random() * 1e9);
        view.query = "";
      }
      show();
      $("[data-action=shuffle]").focus();
    },
    row: readRow,
    swapColumns() {
      wordbookView.swapped = !wordbookView.swapped;
      show();
      $("[data-action=swapColumns]").focus();
    },
    coverColumn() {
      wordbookView.covered = !wordbookView.covered;
      show();
      $("[data-action=coverColumn]").focus();
    },
    uncover(li) {
      const expanded = li.classList.toggle("unsaved"),
        k = li.querySelector("button"),
        s = k.firstChild;
      k.setAttribute("aria-expanded", expanded);
      if (expanded) {
        k.removeAttribute("aria-label");
        s.removeAttribute("aria-hidden");
      } else {
        k.setAttribute("aria-label", T().reveal);
        s.setAttribute("aria-hidden", "true");
      }
      if (expanded) readRow(li);
      else {
        activeRow = null;
        window.speechSynthesis?.cancel();
      }
    },
    askReset() {
      view.askReset = view.askReset ? 0 : Date.now();
      show();
      $(view.askReset ? ".away .wide:last-child" : ".away button").scrollIntoView({ block: "nearest" });
    },
    reset(b) {
      // a second tap on the same spot must not delete anything
      if (Date.now() - view.askReset < 1000) return;
      readStore();
      const previous = { ...S.docs };
      ACCOUNT?.hold(9000); // the account hears of it only once "Undo" is gone
      resetProgress(b.dataset.id);
      show({ name: "start" });
      notify(T().resetDone, T().undoLast, () => {
        // Gives back what was reset, together with what has been added since
        previous.reset ? store("reset", previous.reset) : erase("reset");
        for (const id in previous)
          if (id !== "reset" && S.docs[id] !== previous[id]) store(id, SETTINGS.has(id) || !S.docs[id] ? previous[id] : window.STORAGE.combine(id, previous[id], S.docs[id], true));
        ACCOUNT?.release();
        round = null;
        show({ name: "start" });
      });
    },
    showMore() {
      view.shown = (view.shown || LIST_LENGTH) + 200;
      const n = document.querySelectorAll(".words li").length;
      show();
      document.querySelectorAll(".words li")[n]?.scrollIntoView({ block: "center" });
    },
    add() {
      show({ name: "add" });
    },
    putCard(b) {
      const id = b.dataset.id;
      addCard(id);
      saveTopic(id);
      show({ name: "start" });
    },
    dropCard(b) {
      const id = b.dataset.id || view.id,
        l = cards(),
        i = l.indexOf(id),
        remaining = l.filter(k => k !== id);
      if (i < 0) {
        randomTopic = null;
        frontCard = l.at(-1) || "";
        show({ name: "start" });
        return notify(T().cardRemoved, T().undoLast, () => {
          randomTopic = id;
          show({ name: "start" });
          frontCard = id;
          show();
        });
      } // only the dice's card
      store("cards", { topics: remaining });
      saveTopic(remaining[i] || remaining.at(-1) || "");
      frontCard = chosenTopic() || "";
      show({ name: "start" });
      notify(T().cardRemoved, T().undoLast, () => {
        const j = cards().filter(k => k !== id);
        j.splice(i, 0, id);
        store("cards", { topics: j });
        saveTopic(id);
        frontCard = id;
        show({ name: "start" });
      });
    },
    scopeSwitch(b) {
      const m = +b.dataset.id;
      if (!!m !== mineOnly()) store("scope", { mine: m });
      frontCard = "";
      show();
      $(`.scopeSwitch [data-id="${m}"]`).focus({ preventScroll: true });
    },
    // A random card becomes one of the person's own, so the next roll no longer replaces it
    keepCard(b) {
      addCard(b.dataset.id);
      randomTopic = null;
      frontCard = b.dataset.id;
      show();
      $(".carousel .active .topiccard")?.focus({ preventScroll: true });
    },
    rollDice() {
      const id = rollDice();
      if (!id) return notify(T().haveAll);
      frontCard = id;
      show();
      notify(`${T().dice}${T().colon}${topicName(id)}`);
    },
    newTopic() {
      const t = (view.query || "").trim();
      ACTIONS.request();
      if (!request.running) {
        request.text = t;
        show();
      }
    },
    tabs: b => {
      view.id = b.dataset.id;
      view.shown = 0;
      show();
      $(`.tabs [data-id="${view.id}"]`).focus();
    },
    latin() {
      store("levels", { ...S.docs.levels, latin: !latin() });
      show();
      $(".abc").focus();
    },
    chooseLevel(b) {
      saveLevel(+b.dataset.id);
      if (b.dataset.id === "1" && withRussian() && siteLanguage() !== "ru" && S.docs.levels?.latin === undefined)
        store("levels", { ...S.docs.levels, latin: true });
      show({ name: "start" });
    },
    priority(b) {
      setPriority(b.dataset.id, !priorities().includes(b.dataset.id));
      show();
      $(".priority").focus();
    },
    topic(b) {
      if (view.name === "start") saveTopic(b.dataset.id);
      show({ name: "topic", id: b.dataset.id, cameFrom: view.name });
    },
    learn: b => startLearning(b.dataset.id),
    swap() {
      const w = direction();
      store("direction", { from: w.to, to: w.from });
      show(view.name === "grammar" ? { name: explainedIn() ? "grammar" : "start" } : undefined);
      $('[data-action="swap"]').focus();
      notify(`${languageName(w.to)} → ${languageName(w.from)}. ${T().perDirection}`);
    },
    // Only a tap of its own flips the card: a second tap or a swipe from just before must not uncover the next one
    flip: () => {
      if (Date.now() - swipedAt > 400 && Date.now() - (flipped ? flippedAt : shownAt) > 350) flip();
    },
    yes: () => (flipped ? answers(true) : wave()),
    no: () => (flipped ? answers(false) : wave()),
    listen: readAloud,
    undoLast: undoAnswer,
    // Not right after the flip: a double tap on the card must not open the form
    report: () => {
      if (flipped && Date.now() - flippedAt > 600) show({ name: "report" });
    },
    reportBack: () => show({ name: "learn" }), // the same card, still flipped
    openSet() {
      leaveCard();
      wordbookView.covered = false; // first read, then cover
      show({ name: "set", keys: fillSet(round.topic).map(w => w.k) });
    },
    toCards() {
      if (!round) return show({ name: "start" });
      flipped = false;
      shownAt = Date.now();
      show({ name: "learn" });
    },
    finish() {
      leaveCard();
      show(round.correct + round.wrong ? { name: "end" } : { name: "start" });
    },
    next: () => {
      flipped = false;
      round.free = true;
      show({ name: "learn" });
    },
    more: b => {
      Object.assign(request, { text: T().moreAbout(topicName(b.dataset.id)), topic: b.dataset.id, level: level(), error: "" });
      show({ name: "request", from: returnView() });
    },
    requestLevel(b) {
      request.level = +b.dataset.id;
      again(b);
    },

    info() {
      view.info = !view.info;
      show();
      $("[data-action=info]").focus();
    },
  };
  if (window.ACCOUNT?.format === FORMAT)
    ACCOUNT = window.ACCOUNT({
      deviceId,
      hasDirection,
      listLength: ALL_WORDS.length,
      wordNumber: k => (WORD_BY_KEY.has(currentKey(k)) ? currentKey(k) : WORD_BY_GERMAN.get(k)?.k),
      outdated,
      S,
      T,
      siteLanguage,
      esc,
      header,
      choices,
      iconButton,
      ICONS,
      VIEWS,
      ACTIONS,
      request,
      level,
      direction,
      topicName,
      picture,
      LANGUAGES,
      store,
      writeStore,
      readStore,
      show,
      notify,
      redraw,
      returnView,
      requestFulfilled,
      setPriority,
      hasProgress: d => Object.entries(d).some(([id, doc]) => /^(words|days|grammar)-|^challenge$/.test(id) && Object.keys(doc?.words || doc?.days || doc?.done || doc?.best || {}).length),
      view: () => view.name,
      currentView: () => view,
    });
  INSTALL = window.INSTALL?.({ siteLanguage, header, VIEWS, ACTIONS, show, view: () => view.name, signedIn: () => !!ACCOUNT?.signedIn() });
  // One star more than allowed: the oldest one goes
  function setPriority(id, on = true) {
    readStore();
    const x = T(),
      before = priorities(),
      others = before.filter(t => t !== id),
      topics = on ? [...others, id].slice(-MAX_STARS) : others,
      gone = on && before.find(t => !topics.includes(t));
    store("priority", { topic: topics.at(-1) || null, topics });
    notify(on ? x.priorityOn(topicName(id)) + (gone ? ` ${x.starGone(topicName(gone))}` : "") : topics.length ? x.starGone(topicName(id)) : x.priorityOff);
  }
  // The topics from one's own request have arrived: put them in front as cards
  function requestFulfilled(ids) {
    ids = ids.filter(id => collection().topics.has(id));
    if (!ids.length) return false;
    store("cards", { topics: [...new Set([...ids, ...cards()])] });
    saveTopic(ids[0]);
    return ids;
  }
  const again = b => {
    const { action: action, id } = b.dataset;
    show();
    $(`[data-action="${action}"][data-id="${id}"]`)?.focus();
  };
  function saveLevel(n) {
    store("levels", { ...S.docs.levels, start: { ...S.docs.levels?.start, [pair()]: n } });
    const both = [directionId(), reversed(directionId())];
    const p = [START_POSITION[n - 1], ALL_WORDS.length];
    forgetMet();
    savePosition(p[0], Object.fromEntries(both.filter(r => progressFor(r).byKey.size || S.docs.position?.directions?.[r]).map(r => [r, p])));
    round = null;
  }
  function language(id, b) {
    const w = { ...direction() },
      others = id === "from" ? "to" : "from";
    if (b.dataset.id === w[others]) w[others] = w[id];
    w[id] = b.dataset.id;
    store("direction", w);
    round = null;
    again(b);
  }
  // Swiping only browses, like turning pages: a finger to the left brings the next card, to the right the previous one. Only the two buttons judge
  let drag = null,
    swipedAt = 0;
  app.addEventListener("pointerdown", e => {
    if (view.name === "learn" && e.isPrimary && e.target.closest(".card")) drag = { x: e.clientX, d: 0 };
  });
  addEventListener("pointermove", e => {
    if (!drag) return;
    const w = $(".swipe");
    if (!w) {
      drag = null;
      return;
    }
    drag.d = (e.clientX - drag.x) * (e.clientX > drag.x && !place ? 0.25 : 1);
    w.classList.add("dragging");
    w.style.transform = `translateX(${drag.d}px) rotate(${drag.d / 22}deg)`;
  });
  for (const kind of ["pointerup", "pointercancel"])
    addEventListener(kind, () => {
      if (!drag) return;
      const d = drag.d,
        w = $(".swipe");
      drag = null;
      if (Math.abs(d) > 8) swipedAt = Date.now();
      if (kind === "pointerup" && d < -70) browseOn();
      else if (kind === "pointerup" && d > 70) stepBack();
      if (w?.isConnected) {
        w.classList.remove("dragging");
        w.style.transform = "";
      }
    });
  let tapped = { x: 0, y: 0, at: 0 };
  app.addEventListener("click", e => {
    // The second tap of a double tap must not press what has just appeared under the finger
    const now = Date.now(),
      again = e.detail && tapped.at <= openedAt && now - tapped.at < 400 && Math.hypot(e.clientX - tapped.x, e.clientY - tapped.y) < 40;
    if (e.detail) tapped = { x: e.clientX, y: e.clientY, at: now };
    if (again || (e.detail && now - droppedAt < 400)) return; // letting go of a moved card is no tap
    const b = e.target.closest("[data-action]");
    if (b && !b.disabled) ACTIONS[b.dataset.action](b);
  });
  app.addEventListener("input", e => {
    if (e.target.id === "topicsearch") {
      view.query = e.target.value;
      $("#topiclist").innerHTML = topiclist();
    }
    if (e.target.id === "wordsearch") {
      view.query = e.target.value;
      view.shown = 0;
      $("#wordbooklist").innerHTML = wordbooklist();
    }
  });
  app.addEventListener("focusin", e => {
    if (e.target.id !== "wordsearch") return;
    const w = direction();
    for (const f of [w.from, w.to])
      if (!formIndex[f])
        loadForms(f).then(
          () => view.query?.trim() && $("#wordbooklist") && ($("#wordbooklist").innerHTML = wordbooklist()),
          () => {}, // offline: the search works as before, with the basic forms
        );
  });
  addEventListener("keydown", e => {
    if (e.key === "Escape") return held ? dropCard() : goBack();
    if (e.key === "Enter" && e.target.id === "topicsearch") {
      e.preventDefault();
      return $("#topiclist button")?.click();
    }
    if (view.name === "challenge" && /^[1-4]$/.test(e.key) && !e.repeat && run.answers[e.key - 1]) return pick(e.key - 1);
    if (view.name === "start" && $(".carousel") && /^Arrow(Left|Right)$/.test(e.key)) {
      e.preventDefault();
      if (held) return;
      const id = middle(),
        to = cards().indexOf(id) + (e.key === "ArrowRight" ? 1 : -1);
      // With Shift the card itself moves
      if (e.shiftKey) {
        if (!cards().includes(id) || to < 0 || to >= cards().length) return;
        placeCard(id, to);
        show();
        return $(".carousel .active .topiccard").focus({ preventScroll: true });
      }
      const li = $(".carousel .active"),
        z = e.key === "ArrowRight" ? li.nextElementSibling : li.previousElementSibling;
      return z && scrollToCard(z.dataset.id);
    }
    if (view.name !== "learn" || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "ArrowRight") browseOn();
    else if (e.key === "ArrowLeft") stepBack();
    else if (/^Arrow(Up|Down)$/.test(e.key)) {
      e.preventDefault();
      if (flipped) answers(e.key === "ArrowUp");
    } else if (e.key === " " && !e.target.closest?.("button")) {
      e.preventDefault();
      flip();
    }
  });

  SYSTEM_DARK.addEventListener("change", () => redraw());
  function actions() {
    readStore();
    // People who learned here before keep their language
    const browser = (navigator.languages || [navigator.language]).map(l => String(l).slice(0, 2)).find(l => TEXTS[l]);
    device = Object.keys(S.docs).length ? "de" : browser || "en";

    ready = true;
    show(view);
    if (S.outdated) outdated();
    ACCOUNT?.begin();
  }
  actions();
}
