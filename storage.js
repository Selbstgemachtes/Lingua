/* The storage format of the learning progress. Everything that is kept is described here.

   Documents (the same in the account, on the device and in a backup file):
   words-<from>-<to>-<n>   Progress per word and direction: { words: { "<word number>": [level 0 to 8, due on day, times known, times missed, tries until known for the first time, first on day, last on day] } }
                           n = word number / 1000, rounded down
   days-<year>-<month>     Daily counts: { days: { "<day>": { "<device>": { "<from>-<to>": [known, missed, seconds] } } } }. Each device counts for itself, so nothing is lost when merging.
   history-<from>-<to>     For the curve: { days: { "<day>": [words learned after the last answer of the day, before the first one, estimated vocabulary] } }
   grammar-<language>      { done: { "<station>": day it was finished for the first time } }. The id of a station never changes.
   position                Place on the word list: { pairs: { "de-ru": [place, length of the list at that time] }, directions: { "ru-de": the same } }. pairs steers the choice of new words, directions the estimated vocabulary.
   levels                  { start: { "de-ru": 1 to 3, chosen at the beginning }, latin: show Russian in Latin letters too }
   cards                   { topics: [topic ids on the start page] }
   direction               { from, to }
   siteLanguage            { code }
   themeMode               { mode: "light" or "dark", null follows the device }
   scope                   { mine: 1 = the first card means "my topics" (also without this document), 0 = all words }
   topic                   { id: the topic chosen last }
   priority                { topic }, whose new words come first everywhere
   challenge               { best: { "<from>-<to>-<seconds>": best score } }
   reset                   { at: { "<pair>", "grammar-<language>" or "all": ms } }, when progress was reset
   requests                { list: { "<random code>": { sent: ms, topics: "<topics>" once fulfilled, opened: 1 = form opened, not known to be sent } } }, see topics.js
   format                  { version }
   Days are counted since 1970. Settings also carry "changed" (ms), the newer one wins.

   Rules, so that nobody ever loses progress:
   1. Things may always be added: new documents, new fields, more numbers at the end of a list. Unknown things survive saving and merging.
   2. The meaning of something that exists never changes. What has to differ gets a new name, and the old one is still read.
   3. FORMAT only goes up if an older version of the site would do damage to the new data. Older versions then stop saving and ask for a reload.

   Backup files of the trial version (formats 1 and 2) are translated by legacy.js. */
window.STORAGE = (() => {
  const FORMAT = 3;
  const copy = value => JSON.parse(JSON.stringify(value));
  const equal = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const answers = entry => (entry?.[2] || 0) + (entry?.[3] || 0);
  const partId = (direction, key) => `words-${direction}-${Math.floor(key / 1000)}`;
  const isNewer = docs => (docs?.format?.version || 0) > FORMAT;

  // Everything without the progress of a language pair ("de-ru", both directions), of one grammar ("grammar-ru") or, without a key, without any progress
  function withoutProgress(docs, key) {
    if (/^grammar-/.test(key)) { const { [key]: _, ...others } = docs; return others; }
    const gone = direction => !key || direction.slice(0, 5).split("-").sort().join("-") === key;
    const keep = (object, isGone = gone) => Object.fromEntries(Object.entries(object || {}).filter(([k]) => !isGone(k)));
    const isEmpty = object => !Object.keys(object).length;
    const result = {};
    for (const [id, doc] of Object.entries(docs)) {
      const direction = /^(?:words|history)-(\w\w-\w\w)(?:-|$)/.exec(id)?.[1];
      if (direction && gone(direction)) continue;
      if (!key && /^(days-\d|grammar-)/.test(id)) continue;
      if (/^days-\d/.test(id)) {
        const days = {};
        for (const [day, devices] of Object.entries(doc?.days || {})) {
          const left = {};
          for (const [device, counts] of Object.entries(devices)) {
            const kept = keep(counts, k => k !== "-" && gone(k)); // "-": counts from a time without languages
            if (!isEmpty(kept)) left[device] = kept;
          }
          if (!isEmpty(left)) days[day] = left;
        }
        if (!isEmpty(days)) result[id] = { ...doc, days };
      } else if (id === "challenge") {
        const best = keep(doc?.best);
        if (!isEmpty(best)) result[id] = { ...doc, best };
      } else if (id === "position") {
        const pairs = keep(doc?.pairs), directions = keep(doc?.directions);
        if (!isEmpty(pairs) || !isEmpty(directions)) result[id] = { ...doc, pairs, directions };
      } else if (id === "levels" && doc) result[id] = { ...doc, start: keep(doc.start) };
      else result[id] = doc;
    }
    return result;
  }

  /* Merges two versions of the same document. Per word the one with more answers counts, per setting the newer one.
     localWins: there are unsaved changes here. device: this device's own id in the daily counts, without it (backup file) the larger number counts everywhere. */
  function combine(id, local, remote, localWins, device) {
    if (!local) return remote;
    if (!remote) return local;
    const both = { ...remote, ...local };
    const merge = (a = {}, b = {}, choose) => {
      const result = { ...b };
      for (const k in a) result[k] = k in result ? choose(a[k], result[k], k) : a[k];
      return result;
    };
    const max = (a, b) => Array.from({ length: Math.max(a.length, b.length) }, (_, i) => Math.max(a[i] || 0, b[i] || 0));
    if (/^words-/.test(id)) {
      return { ...both, words: merge(local.words, remote.words, (a, b) => {
        const lead = answers(a) - answers(b) || (a[6] || 0) - (b[6] || 0);
        return lead > 0 || (!lead && localWins) ? a : b;
      }) };
    }
    if (/^days-\d/.test(id)) return { ...both, days: merge(local.days, remote.days, (a, b) => merge(a, b, (x, y, name) => name === device ? x : merge(x, y, max))) };
    if (/^history-/.test(id)) return { ...both, days: merge(local.days, remote.days, (a, b) => max(a, b).map((x, i) => i === 1 ? Math.min(a[1], b[1]) : x)) };
    if (/^grammar-/.test(id)) return { ...both, done: merge(local.done, remote.done, Math.min) };
    if (id === "reset") return { ...both, at: merge(local.at, remote.at, Math.max) };
    if (id === "requests") return { ...both, list: merge(local.list, remote.list, (a, b) => ({ ...a, ...b })) };
    if (id === "challenge") return { ...both, best: merge(local.best, remote.best, Math.max) };
    if (id === "format") return { ...both, version: Math.max(local.version || 0, remote.version || 0) };
    const lead = (local.changed || 0) - (remote.changed || 0);
    const [older, newer] = lead > 0 || (!lead && localWins) ? [remote, local] : [local, remote];
    if (id === "levels") return { ...older, ...newer, start: { ...older.start, ...newer.start } };
    if (id === "position") return { ...older, ...newer, pairs: { ...older.pairs, ...newer.pairs }, directions: { ...older.directions, ...newer.directions } };
    return newer;
  }

  // Only what has changed, so that one device does not overwrite what another one has learned in the meantime
  function difference(fresh, before, REMOVED) {
    if (!before) return fresh;
    const isObject = value => value && typeof value === "object" && !Array.isArray(value);
    const result = {};
    for (const k of new Set([...Object.keys(fresh), ...Object.keys(before)])) {
      const a = fresh[k], b = before[k];
      if (equal(a, b)) continue;
      result[k] = a === undefined ? REMOVED : isObject(a) && isObject(b) ? difference(a, b, REMOVED) : a;
    }
    return result;
  }

  // Takes from a file only what has the shape this site works with. Unknown documents stay if they look harmless: they may come from a newer version.
  function sanitize(docs, languages) {
    const isObject = value => value && typeof value === "object" && !Array.isArray(value);
    const isNumber = value => Number.isFinite(value) && value >= 0;
    const isRow = (value, min, max) => Array.isArray(value) && value.length >= min && value.length <= max && value.every(x => x === null || isNumber(x));
    const only = (object, test) => Object.fromEntries(Object.entries(isObject(object) ? object : {}).filter(([k, v]) => k && k !== "__proto__" && k.length < 120 && test(v)));
    const each = (object, change) => Object.fromEntries(Object.entries(only(object, isObject)).map(([k, v]) => [k, change(v)]));
    const isTopic = value => typeof value === "string" && /^\w{1,40}$/.test(value);
    const isPlace = value => isRow(value, 2, 20) && value[1] > 0;
    const harmless = (value, depth = 0) => value === null || typeof value === "boolean" || Number.isFinite(value) || (typeof value === "string" && value.length < 200)
      || (typeof value === "object" && depth < 6 && Object.entries(value).every(([k, v]) => k !== "__proto__" && k.length < 120 && harmless(v, depth + 1)));
    const CHECKS = [
      [/^words-\w\w-\w\w-\d{1,3}$/, doc => ({ words: only(doc.words, e => isRow(e, 4, 20) && Number.isInteger(e[0]) && e[0] <= 8 && isNumber(e[1])) })],
      [/^days-\d{4}-\d\d$/, doc => ({ days: each(doc.days, devices => each(devices, counts => only(counts, e => isRow(e, 2, 20)))) })],
      [/^history-\w\w-\w\w$/, doc => ({ days: only(doc.days, e => isRow(e, 2, 20)) })],
      [/^grammar-\w\w$/, doc => ({ done: only(doc.done, isNumber) })],
      [/^challenge$/, doc => ({ best: only(doc.best, isNumber) })],
      [/^levels$/, doc => ({ start: only(doc.start, level => [1, 2, 3].includes(level)), ...(doc.latin === undefined ? {} : { latin: !!doc.latin }) })],
      [/^position$/, doc => ({ pairs: only(doc.pairs, isPlace), directions: only(doc.directions, isPlace) })],
      [/^cards$/, doc => Array.isArray(doc.topics) && { topics: doc.topics.filter(isTopic).slice(0, 200) }],
      [/^direction$/, doc => languages.includes(doc.from) && languages.includes(doc.to) && doc.from !== doc.to && { from: doc.from, to: doc.to }],
      [/^siteLanguage$/, doc => languages.includes(doc.code) && { code: doc.code }],
      [/^themeMode$/, doc => ["light", "dark"].includes(doc.mode) && { mode: doc.mode }],
      [/^scope$/, doc => ({ mine: doc.mine ? 1 : 0 })],
      [/^topic$/, doc => isTopic(doc.id) && { id: doc.id }],
      [/^priority$/, doc => isTopic(doc.topic) && { topic: doc.topic }],
      [/^(format|reset)$/, () => null], // only valid where they were made
      [/^(words|days|history|grammar)-/, () => null], // wrong shape
    ];
    const result = {};
    for (const [id, doc] of Object.entries(docs || {})) {
      if (!isObject(doc) || !/^[\w-]{1,79}$/.test(id) || /^__/.test(id)) continue;
      const check = CHECKS.find(([pattern]) => pattern.test(id));
      const clean = check ? check[1](doc) : harmless(doc) && doc;
      if (clean) result[id] = isNumber(doc.changed) ? { ...clean, changed: doc.changed } : clean;
    }
    return result;
  }

  return { FORMAT, partId, isNewer, withoutProgress, combine, difference, sanitize, copy, equal };
})();
