// Checks the word list and the texts: "node tools/check.js" before every push, exit code 1 if there are errors.
//   --number             first gives new lines (those starting with "|") their permanent number
//   --topics             shows how many words each topic has
//   --topic care         shows the words of a topic in its order
//   --search word word   shows the lines that contain one of the words
//   --duplicates         shows equal translations
const fs = require("fs");
const root = require("path").join(__dirname, "..");
const LIST = `${root}/words.js`;
const LANGUAGES = ["de", "en", "es", "ru", "fr", "it"];
const has = option => process.argv.includes(option);
const after = option => has(option) ? process.argv.slice(process.argv.indexOf(option) + 1) : [];

if (has("--number")) {
  let source = fs.readFileSync(LIST, "utf8");
  const first = +source.match(/window\.NEXT_NUMBER = (\d+);/)[1];
  let next = first;
  source = source.replace(/^\|/gm, () => `${next++}|`).replace(/window\.NEXT_NUMBER = \d+;/, `window.NEXT_NUMBER = ${next};`);
  fs.writeFileSync(LIST, source);
  console.log(`${next - first} new numbers`);
}

global.window = {};
global.document = { addEventListener() {} }; // install.js listens to the browser from the start
global.addEventListener = () => {};
global.matchMedia = () => ({});
for (const file of ["storage", "words", "topics", "texts", "pictures", "account", "install"]) require(`${root}/${file}.js`);
const errors = [], notes = [], words = [], topicSizes = new Map(), byNumber = new Map();

// Every text exists in all six languages
const keys = (object, prefix = "") => Object.entries(object).flatMap(([k, v]) => v && typeof v === "object" && !Array.isArray(v) ? keys(v, `${prefix}${k}.`) : [prefix + k]);
for (const [file, texts] of [["texts.js", window.TEXTS], ["account.js", window.ACCOUNT.checks.ACCOUNT_TEXTS], ["install.js", window.INSTALL.TEXTS]]) {
  for (const language of LANGUAGES) {
    const there = keys(texts[language]), missing = keys(texts.en).filter(k => !there.includes(k));
    if (missing.length) errors.push(`${file}: ${language} lacks ${missing.join(", ")}`);
  }
}

// The word list
window.WORDS.trim().split("\n").forEach((line, i) => {
  const [number, ...word] = line.split("|"), where = `line ${i + 1} of the list: ${line}`;
  words.push(word);
  if (!/^[1-9]\d*$/.test(number)) return errors.push(`number missing (--number adds it), ${where}`);
  if (byNumber.has(number)) errors.push(`number used twice, ${where}`);
  if (+number >= window.NEXT_NUMBER) errors.push(`number is not below NEXT_NUMBER, ${where}`);
  byNumber.set(number, word);
  if (word.length !== 7 || word.some(x => !x || x !== x.trim() || x.length > 90)) return errors.push(`wrong columns, ${where}`);
  if (/[а-яё]/i.test(word[0] + word[1] + word[2] + word[4] + word[5]) || /[a-z]/i.test(word[3].replace(/DVD|USB|push/, ""))) errors.push(`wrong alphabet, ${where}`);
  if (/[\/<>\\]/.test(line)) errors.push(`slash or angle bracket, ${where}`);
});
const german = new Set();
for (const word of words) {
  if (german.has(word[0])) errors.push(`duplicate: ${word[0]}`);
  german.add(word[0]);
}
for (const [old, now] of Object.entries(window.MERGED)) if (byNumber.has(old) || !byNumber.has(now)) errors.push(`MERGED: ${old} → ${now} is wrong`);

// Topics: from the words and from the orders in topics.js, whose numbers make a word part of the topic
const members = new Map();
for (const [number, word] of byNumber) for (const topic of (word[6] || "").split(" ")) members.set(topic, (members.get(topic) || new Set()).add(number));
for (const [topic, list] of Object.entries(window.TOPIC_ORDER)) {
  const numbers = list.trim().split(/\s+/), all = members.get(topic) || new Set();
  members.set(topic, all);
  for (const number of numbers) {
    if (!byNumber.has(number) && !Object.hasOwn(window.MERGED, number)) errors.push(`topics.js, ${topic}: there is no number ${number}`);
    all.add(number);
  }
  if (new Set(numbers).size !== numbers.length) errors.push(`topics.js, ${topic}: a number appears twice`);
  if (all.size < 60) notes.push(`topics.js, ${topic}: only ${all.size} words`);
}
for (const [code, topics] of Object.entries(window.FULFILLED)) {
  if (!/^[a-z2-9]{12}$/.test(code)) errors.push(`topics.js: "${code}" is not a request code`);
  for (const topic of topics.split(" ").filter(Boolean)) if (!members.has(topic)) errors.push(`topics.js: there is no topic ${topic}`);
}
for (const [topic, numbers] of members) {
  topicSizes.set(topic, numbers.size);
  if (!/^[a-z]{2,40}$/.test(topic)) errors.push(`topic "${topic}": the id may only have lowercase letters`);
  for (const language of LANGUAGES) {
    const name = window.TEXTS[language].topics[topic];
    if (!name || name.length > 28) errors.push(`topic ${topic}: the name in ${language} is missing or longer than 28 characters`);
  }
  if (!window.PICTURES[topic]) notes.push(`topic ${topic}: no picture in pictures.js yet`);
  if (numbers.size < 12) notes.push(`topic ${topic}: only ${numbers.size} words`);
}

for (const [code, result] of Object.entries(window.RESULTS)) {
  const [count, ...added] = result.split(" ");
  if (!window.FULFILLED[code]) errors.push(`topics.js: RESULTS has "${code}", FULFILLED has no topics for it`);
  else if (!/^\d+$/.test(count) || added.some(topic => !window.FULFILLED[code].split(" ").includes(topic))) errors.push(`topics.js: RESULTS "${code}" must be a number and then topics from its FULFILLED entry`);
}

// Compared with the last commit: no number may disappear, be used again or suddenly mean another word
try {
  const before = require("child_process").execFileSync("git", ["-C", root, "show", "HEAD:words.js"], { encoding: "utf8", maxBuffer: 1e8, stdio: ["ignore", "pipe", "ignore"] });
  for (const line of before.split("\n").filter(line => /^\d+\|/.test(line))) {
    const [number, ...old] = line.split("|"), now = byNumber.get(number);
    if (!now) {
      if (!Object.hasOwn(window.MERGED, number)) errors.push(`number ${number} (${old[0]}) has disappeared. Merged words belong in MERGED`);
    } else if (old.slice(0, 6).filter((x, i) => x !== now[i]).length >= 4) notes.push(`number ${number} was ${old[0]} and is now ${now[0]}: is it really the same word?`);
  }
  // A request that isn't committed yet: its result can be counted
  const inHead = file => require("child_process").execFileSync("git", ["-C", root, "show", `HEAD:${file}`], { encoding: "utf8", maxBuffer: 1e8, stdio: ["ignore", "pipe", "ignore"] });
  const topicsBefore = {};
  new Function("window", inHead("topics.js"))(topicsBefore);
  const oldLines = before.split("\n").filter(line => /^\d+\|/.test(line)).map(line => line.split("|"));
  const oldNumbers = new Set(oldLines.map(([number]) => number)), oldTopics = new Set([...Object.keys(topicsBefore.TOPIC_ORDER), ...oldLines.flatMap(line => (line[7] || "").split(" "))]);
  const fresh = Object.entries(window.FULFILLED).filter(([code, topics]) => topics && !Object.hasOwn(topicsBefore.FULFILLED, code));
  if (fresh.length > 1) notes.push("more than one new request: check their counts in RESULTS by hand");
  else for (const [code, topics] of fresh) {
    const expected = [[...byNumber.keys()].filter(number => !oldNumbers.has(number)).length, ...topics.split(" ").filter(topic => topic && !oldTopics.has(topic))].join(" ");
    if (window.RESULTS[code] !== expected) errors.push(`topics.js: RESULTS needs "${code}": "${expected}"`);
  }
  if (window.NEXT_NUMBER < +before.match(/window\.NEXT_NUMBER = (\d+);/)?.[1]) errors.push("NEXT_NUMBER may never get smaller");
} catch {
  notes.push("no comparison with the last commit possible (git)");
}

// The forms for the search (forms/, built by tools/forms/build.py)
for (const language of LANGUAGES) {
  require(`${root}/forms/${language}.js`);
  const { endings, words: lines } = window.FORMS[language], sets = endings.split("\n").length;
  let newest = 0, gone = 0;
  for (const line of lines.trim().split("\n")) {
    const [number, ...groups] = line.split("|");
    newest = Math.max(newest, number);
    if (!byNumber.has(number)) gone++;
    if (!groups.length || groups.some(group => !/^[^:=]*(:.*|=\d+)$/.test(group) || +(group.match(/=(\d+)$/)?.[1] ?? 0) >= sets)) errors.push(`forms/${language}.js: wrong line ${line}`);
  }
  const fresh = [...byNumber.keys()].filter(number => +number > newest + 20).length;
  if (gone || fresh) notes.push(`forms/${language}.js is older than words.js (${fresh} new words, ${gone} gone): run tools/forms/build.py`);
}

const show = number => `${number}|${byNumber.get(number)?.join("|")}`;
for (const topic of after("--topic")) {
  const first = (window.TOPIC_ORDER[topic] || "").split(/\s+/).filter(Boolean);
  console.log([...first, ...[...(members.get(topic) || [])].filter(number => !first.includes(number))].map(show).join("\n"));
}
for (const text of after("--search")) {
  const hits = [...byNumber.keys()].filter(number => byNumber.get(number).slice(0, 6).some(x => x.toLowerCase().includes(text.toLowerCase())));
  console.log(`${text}:\n${hits.slice(0, 12).map(number => `  ${show(number)}`).join("\n")}`);
}
if (has("--duplicates")) {
  for (let i = 1; i < 6; i++) {
    const same = new Map();
    for (const word of words) same.set(word[i]?.toLowerCase(), [...(same.get(word[i]?.toLowerCase()) || []), word[0]]);
    for (const [text, list] of same) if (list.length > 1) notes.push(`duplicate ${LANGUAGES[i]} "${text}": ${list.join(" / ")}`);
  }
}
if (has("--topics")) console.log(Object.fromEntries([...topicSizes].sort((a, b) => b[1] - a[1])));
console.log(`${words.length} words in ${topicSizes.size} topics`);
for (const note of notes) console.log("Note:", note);
for (const error of errors) console.error("ERROR:", error);
process.exitCode = errors.length ? 1 : 0;
