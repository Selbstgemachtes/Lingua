// Reads backup files of the trial version, whose stored names were German (formats 1 and 2, until December 2026). Loaded only when such a file is opened.
window.LEGACY = (() => {
  const TOPICS = {
    grundlagen: "basics", saetze: "phrases", unterwegs: "travel", einkaufen: "shopping", zuhause: "home", arbeit: "work", gefuehle: "feelings",
    gesundheit: "health", denken: "thinking", gesellschaft: "society", bewegung: "movement", natur: "nature", freizeit: "leisure", schule: "school",
    technik: "technology", recht: "law", verben: "verbs", adjektive: "adjectives", berufe: "jobs", tiere: "animals", essen: "food",
    getraenke: "drinks", obst: "produce", kueche: "kitchen", zeit: "time", zahlen: "numbers", farben: "colours", politik: "politics",
    laender: "countries", geld: "money", pflanzen: "plants", militaer: "military", wissenschaft: "science", koerper: "body", verbrechen: "crime",
    fahrzeuge: "vehicles", krankheit: "illness", landschaft: "landscape", kleidung: "clothes", kinder: "children", wetter: "weather", liebe: "love",
    musik: "music", werkzeug: "tools", familie: "family", meer: "sea", garten: "garden", bauernhof: "farm", haustiere: "pets", umwelt: "environment",
    weltraum: "space", kino: "cinema", buecher: "books", kunst: "art", spiele: "games", feste: "celebrations", maerchen: "fairytales",
    handarbeit: "crafts", flughafen: "airport", bahn: "train", auto: "car", stadt: "city", miete: "renting", haushalt: "housework",
    moebel: "furniture", bauen: "building", buero: "office", bewerbung: "application", aemter: "authorities", arzt: "doctor", notfall: "emergency",
    pflege: "care", charakter: "character", aussehen: "looks", redewendungen: "idioms", backen: "baking", geschichte: "history", fussball: "football",
    formen: "shapes",
  };
  // German words from the time before the numbers, where they are no longer in the list like this
  const OLD_WORDS = {"das Rezept vom Arzt": "3710", "gewissermaßen": "1196", "das Bankkonto": "6108", "der Schuh (hoch)": "10680", "soviel": "1184", "nicht nur ... sondern auch": "3142", "die Süßigkeit": "3328", "die Zeichensprache": "4822", "zurechtmachen": "5183", "das Schnäppchen machen": "16734", "der Wahlschein": "17535", "gefangennehmen": "2882", "geisteskrank": "8086", "das Katzenstreu": "18486", "das Nickerchen machen": "16248", "Es ist soweit.": "15188", "das Geschlechtsorgan": "7840", "das Essstäbchen": "7074", "der Behinderte": "9114", "der Ablaufplan": "8941", "das Aids": "8637", "aufsitzen": "15658", "der Führer": "3067", "herfallen": "16207", "beschuldigen": "3415", "herumschlagen": "16228", "abregen": "16588", "Das kommt mir spanisch vor.": "16299", "der Alarm (Feuer)": "4559", "sich vorstellen können": "1076", "das Halloween": "6690", "entgegenbringen": "16192", "wegtreten": "4403", "der Fisch": "452", "die Geschichte": "727", "die Schicht": "2419", "die Probe": "3694", "der Absatz": "4133", "anzeigen": "5810", "die Berufung": "10389", "die Spange": "13431", "der Platz": "565", "blutig": "1363", "aufheben": "2464", "die Beule": "5536", "die Fraktur": "7018", "der Abzug": "7665", "entbunden": "11435", "die Hornhaut": "14339", "umsonst": "705", "der Krebs": "1882", "die Zelle": "2941", "die Führung": "4343", "die Anlage": "7283", "die Besatzung": "7355", "treiben": "8673", "der Absturz": "8909", "verzogen": "9020", "der Strudel": "11500", "der Abbau": "14887", "ausziehen": "753", "das Viertel": "3317", "kündigen": "4591", "das Werk": "4859", "die Lehre": "4976", "verschieben": "5880", "die Kabine": "7284", "handeln": "7835", "der Schalter": "9233", "veredeln": "18459", "tun": "1616", "nachgehen": "1991", "das Pfund": "2922", "das Motiv": "4592", "der Maler": "5725", "heulen": "7429", "die Keule": "13491", "als": "77", "sauer": "1344", "versichern": "2080", "das Blatt": "2899", "die Rakete": "4138", "die Messe": "4432", "der Ofen": "4907", "der Verteidiger": "8630", "die Binde": "9191", "der Rumpf": "9897", "die Weide": "10253", "ausreißen": "15694", "der Rummel": "12748", "das Aufgebot": "13707", "mehrjährig": "18461", "böse": "593", "sich anmelden": "4411", "anfahren": "5862", "stopfen": "7383", "abtauchen": "8814", "einlaufen": "10108", "die Krippe": "12220", "der Bulle": "16341", "hellhörig": "14939", "abdrehen": "1574", "durchbrennen": "5586", "der Beitrag": "6887", "klagen": "7216", "der Anbau": "12564", "der Zylinder": "13403", "das Tor": "2107", "die Mine": "3636", "das Lager": "3659", "die Mannschaft": "4025", "der Kater": "4958", "festsetzen": "5612", "der Schein": "5977", "der Würfel": "6284", "aufziehen": "6331", "die Tageskarte": "8984", "stürzen": "11189", "die Latte": "18897", "die Bank": "397", "ausbrechen": "4936", "der Kasten": "5545", "der Bau": "5589", "einnehmen": "6579", "spinnen": "7953", "bösartig": "9498", "das Objekt": "10055", "verleihen": "11190", "der Hefter": "12604", "der Nagel": "3910", "abziehen": "10993", "die Koteletten": "13146", "die Dicke": "16815", "das Paar": "1116", "der Schwindel": "5866", "der Strauß": "6001", "die Kaution": "7820", "angeben": "8751", "die Seite": "275", "scharf": "1069", "die Kugel": "6092", "die Klemme": "7294", "reflektieren": "7462", "umgehen": "8093", "brummen": "9731", "die Leiste": "10831", "das Geschoss": "11952", "ausliefern": "12952", "der Gepäckträger": "13795", "das Heim": "2477", "der Stock": "5308", "die Palette": "13686", "das Schloss": "1672", "leihen": "2682", "das Ziel": "2725", "der Anschluss": "2954", "der Anhänger": "5059", "der Reiseführer": "5353", "extra": "5396", "die Schale": "6734", "der Riegel": "6803", "die Schuppen": "9503", "die Transportbox": "17799", "leicht": "356", "die Quelle": "2320", "der Knopf": "2480", "das Rezept": "3002", "borgen": "4698", "befördern": "5849", "die Handlung": "6425", "umfahren": "8594", "die Blüte": "9462", "die Karre": "9933", "der Maßstab": "13275", "die Nelke": "13311", "reiben": "13983", "der Einsatz": "2028", "die Decke": "2229", "die Schlange": "2253", "raten": "3575", "herausgeben": "4127", "schätzen": "5553", "die Haltung": "6805", "der Gips": "6920", "der Ballon": "15419", "verstimmt": "10874", "der Kolben": "13821", "bebauen": "17469", "die Lage": "5289", "der Kern": "6293", "verdrehen": "13812", "der Zähler": "14775", "der Schatz": "723", "gerade": "1677", "der Raum": "1900", "die Einheit": "2687", "fassen": "3381", "die Abkürzung": "4829", "die Schrift": "5623", "das Becken": "6611", "die Überweisung": "7804", "synchronisieren": "13278", "bissig": "14345", "das Gericht": "1901", "der Geist": "1921", "hacken": "4992", "der Stiel": "8010", "der Stachel": "9355", "das Eis": "562", "die Karte": "654", "bestehen": "1611", "die Note": "2257", "der Empfang": "2916", "der Stamm": "3671", "lösen": "5316", "abnehmen": "5338", "wischen": "5557", "durchbringen": "6430", "abstechen": "7758", "die Beihilfe": "13280", "der Bienenstich": "17283", "der Schlepper": "14252", "faul": "3077", "löschen": "5626", "entladen": "8517", "das Watt": "12613", "der Lift": "13944", "Ich glaube schon.": "558", "irgendetwas": "926", "der Familienname": "1153", "die Ankunft (Eintreffen)": "1558", "in Form": "1081", "die Erwachsenen": "1527", "Es kommt darauf an.": "3509", "missglücken": "2202", "Geld abheben": "2877", "jemandem einleuchten": "6012", "das Darlehen": "3722", "die Tickets": "15046", "jemanden verschonen": "4543", "sich besaufen": "4353", "der Trauring": "3432", "das Besitztum": "4691", "der Vergnügungspark": "8505", "sich plagen": "8783", "urban": "4152", "heroisch": "10273", "unbarmherzig": "10581", "die Kusine": "2324", "die Mehrzahl": "12662", "das Château": "1672", "das Schulzeugnis": "8848", "zerschmettern": "12095", "sich bekleckern": "11887", "verschlagen": "12313", "die Gazette": "641", "der Aufschlag": "14527", "der Schäler": "14765", "Das habe ich vergessen.": "2096", "Was meinst du damit?": "2078", "Fotos machen": "2076", "Herzlich willkommen!": "510", "der Alptraum": "2822", "Biegen Sie links ab!": "6740", "die Violine": "6457", "die Krücken": "7302", "der Fahrstuhl": "2342", "das Notebook": "5425", "die Spam-Mail": "12061", "den Ofen vorheizen": "14787", "der Paragraph": "9534", "die Rinne": "13919", "die Ausbildung (Schule)": "5838", "der Schwarze": "1190", "hinweg": "2184", "taubstumm": "18424", "der Transvestit": "12685", "das Weibsbild": "13879", "die spontane Laune": "12811", "die Miesmuschel": "8020"};
  const topic = id => TOPICS[id] || id;
  const mapValues = (object, change) => Object.fromEntries(Object.entries(object || {}).map(([k, v]) => [k, change(v, k)]));
  const answers = entry => (entry[2] || 0) + (entry[3] || 0);

  // currentKey turns a word number or the German word (format 1) into today's word number, or undefined. listLength is the length of today's word list.
  return function translate(docs, currentKey, listLength) {
    const result = {};
    const time = doc => Number.isFinite(doc?.z) ? { changed: doc.z } : {};
    for (const [id, doc] of Object.entries(docs || {})) {
      if (!doc || typeof doc !== "object") continue;
      const direction = /^[psk]-(\w\w-\w\w)(?:-|$)/.exec(id)?.[1];
      if (/^[ps]-/.test(id) && direction) {
        for (const [oldKey, entry] of Object.entries(doc.w || {})) {
          const key = currentKey(Object.hasOwn(OLD_WORDS, oldKey) ? OLD_WORDS[oldKey] : oldKey);
          if (!key || !Array.isArray(entry)) continue;
          const words = (result[window.STORAGE.partId(direction, key)] ??= { words: {} }).words;
          if (!words[key] || answers(entry) > answers(words[key])) words[key] = Array.from({ length: Math.max(7, entry.length) }, (_, i) => entry[i] || 0);
        }
      } else if (/^t-/.test(id)) {
        const target = result["days" + id.slice(1)] ??= { days: {} };
        for (const [day, devices] of Object.entries(doc.d || {})) target.days[day] = { ...target.days[day], ...devices };
      } else if (/^m-/.test(id)) { // daily counts without languages
        if (docs["t" + id.slice(1)]) continue; // already contained there
        const target = result["days" + id.slice(1)] ??= { days: {} };
        for (const [day, [known, missed]] of Object.entries(doc.d || {})) target.days[day] = { ...target.days[day], old: { "-": [known, missed, 0] } };
      } else if (/^k-/.test(id) && direction) result["history-" + direction] = { days: doc.d };
      else if (/^g-/.test(id)) result["grammar-" + id.slice(2)] = { done: doc.f };
      else if (id === "platz") result.position = { pairs: doc.l || {}, directions: doc.r || {}, ...time(doc) };
      else if (id === "stufen") result.levels = { start: doc.w || {}, ...(doc.latein === undefined ? {} : { latin: !!doc.latein }), ...time(doc) };
      else if (id === "karten") result.cards = { topics: (doc.l || []).map(topic), ...time(doc) };
      else if (id === "wahl") result.direction = { from: doc.von, to: doc.nach, ...time(doc) };
      else if (id === "seite") result.siteLanguage = { code: doc.s, ...time(doc) };
      else if (id === "modus") result.themeMode = { mode: doc.m, ...time(doc) };
      else if (id === "umfang") result.scope = { mine: doc.m, ...time(doc) };
      else if (id === "thema") result.topic = { id: doc.id && topic(doc.id), ...time(doc) };
      else if (id === "vorrang") result.priority = { topic: doc.t && topic(doc.t), ...time(doc) };
      else if (id === "challenge") {
        const best = {}; // scores used to be kept per level: "de-ru-2-60"
        for (const [key, score] of Object.entries(doc.b || {})) { const name = key.replace(/^(\w\w-\w\w)-[123]-/, "$1-"); best[name] = Math.max(best[name] || 0, score); }
        result.challenge = { best };
      } else if (id === "bitten") {
        result.requests = { list: mapValues(doc.l, ({ z, t, o }) => ({ sent: z, ...(t === undefined ? {} : { topics: t.split(" ").map(topic).join(" ") }), ...(o ? { opened: 1 } : {}) })) };
      }
    }
    // Without a saved choice the start page showed the first topics and those already learned in
    if (!result.cards) {
      const learned = Object.keys(docs || {}).map(id => /^p-\w\w-\w\w-([a-z]+)$/.exec(id)?.[1]).filter(Boolean).map(topic);
      if (learned.length) result.cards = { topics: [...new Set(["basics", "phrases", "restaurant", "travel", "feelings", "home", ...learned])] };
    }
    // Format 1 kept the place of a pair without the length of the list
    for (const [pair, place] of Object.entries(docs?.stufen?.l || {})) {
      result.position ??= { pairs: {}, directions: {} };
      if (!result.position.pairs[pair] && Number.isFinite(place)) result.position.pairs[pair] = [place, listLength];
    }
    return result;
  };
})();
