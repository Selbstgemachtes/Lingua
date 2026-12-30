// German grammar, explained in English. The source texts are English, so there is no dictionary file for English. All texts and examples are our own. Notation and building blocks: see engine.js. {m:..} {f:..} {n:..} = gender, {A:..} {D:..} {G:..} = case, {V:..} = verb ending or the word that matters
{
const { table, styledTable, change, sentence, timeline, station, six, persons: personsOf } = window.GRAMMAR_ENGINE.blocks;
const PERSONS = [["ich", "I"], ["du", "you"], ["er, sie, es", "he, she, it"], ["wir", "we"], ["ihr", "you (all)"], ["sie, Sie", "they, you (formal)"]], persons = personsOf(PERSONS);
(window.GRAMMAR ??= {}).de = {
  id: "de", source: "en", title: "German grammar", voice: "de", persons: PERSONS,
  start: { verb: 0, tense: 0, tenseVerb: 0 },
  overview: {
    facts: [["Nouns have", [[3, "genders: der, die, das"], [2, "numbers"], [4, "cases"]]], ["Verbs have", [[6, "persons"], [2, "helper verbs in the past"], [3, "places in the sentence"]]]],
    groups: [
      ["All about sentences", [["wordOrder", "Heute {V:lese} ich"], ["questions", "Wer? Wo?"], ["linking", "weil, dass, der"]]],
      ["All about verbs", [["verbs", "ich wohn{V:e}"], ["tenses", "habe, war, werde"], ["strong", "gehen, ging"], ["modal", "kann, will, muss"], ["subjunctive", "hätte, würde"]]],
      ["All about nouns", [["nouns", "{m:der}, {f:die}, {n:das}"], ["cases", "der, d{A:en}, d{D:em}"], ["adjectives", "ein rot{m:er} Ball"], ["pronouns", "ich, mich, mir"], ["prepositions", "in, auf, mit"]]],
      ["Basics", [["pronunciation", "ä, ch, ei"], ["numbers", "halb drei"], ["traps", "bekommen, Gift"]]],
    ],
    contrast: ["Different from English", ["You lose", ["“do” in questions and negatives", "a special form for “-ing”", "most silent letters", "“-ly”: langsam is slow and slowly"]], ["You gain", ["three words for “the”", "endings that show who does what", "a verb in second place, another at the end", "capital letters for every noun"]]],
  },
  parts: ["First sentences", "Verbs in everyday life", "Who does what to whom?", "Yesterday and tomorrow", "Longer sentences"],
  // id = fixed mark for what is done, never change or reuse one
  // extra = added later, see engine.js. review = a mix of the exercises of these stations
  stations: [
    { id: "laut", t: 0, reading: true, name: "How it sounds", short: "Read it as it’s written", sheet: "pronunciation", rule: "Almost every letter is spoken, and nearly always the same way. Learn a few pairs and you can read German aloud.",
      table: table("", "[[ei]]|eye ; [[ie]]|ee", "[[eu, äu]]|oy in boy ; [[au]]|ow in cow", "[[w]]|v ; [[v]]|mostly f", "[[z]]|ts in cats ; [[j]]|y in yes", "[[sch]]|sh ; [[st-, sp-]]|sht, shp", "[[s]]|z before a vowel ; [[ß, ss]]|s"),
      examples: `der Wein = the wine
        die Zeit = the time
        das Spiel = the game`,
      note: "[[ä]] is like e in “bed”. For [[ü]] say “ee” and round your lips, for [[ö]] say the e of “bed” with round lips. [[ch]] after a, o and u is a rough sound at the back, as in Scottish “loch”; everywhere else it is a soft hiss, like the h in “huge”. At the end of a word b, d and g sound like p, t and k: [[Hund]] ends in t. The stress is mostly on the first syllable.",
      practice: `my | mein | mine / meen / main, as in “rain” | [[ei]] sounds like “eye”.
        love | Liebe | lee-beh / lie-beh / leeb | [[ie]] is “ee”, and the e at the end is spoken.
        water | Wasser | vasser / wasser, w as in “water” / fasser | [[w]] sounds like v.
        father | Vater | fah-ter / vah-ter / wah-ter | [[v]] mostly sounds like f.
        train | Zug | tsook / zoog / sug | [[z]] is ts, and g at the end is k.
        year | Jahr | yahr / jahr, j as in “jam” / char | [[j]] sounds like y.
        street | Straße | shtrah-seh / strah-beh / strah-zeh | [[St-]] is sht, [[ß]] is a sharp s.
        school | Schule | shoo-leh / skoo-leh / shool | [[sch]] is sh, and the e at the end is spoken.
        friends | Freunde | froyn-deh / frown-deh / froon-deh | [[eu]] sounds like oy in “boy”.` },
    { id: "sein", t: 0, name: "I’m Anna", short: "The verb [[sein]]", sheet: "verbs", purpose: "Say who you are and where you are from.", rule: "Learn [[ich bin, er ist, wir sind]] by heart. The others follow.",
      table: persons(["{V:bin}", "{V:bist}", "{V:ist}", "{V:sind}", "{V:seid}", "{V:sind}"]),
      examples: `Ich {V:bin} Anna. = I’m Anna.
        {V:Bist} du müde? = Are you tired?
        Wir {V:sind} aus Berlin. = We’re from Berlin.`,
      note: "German has three words for “you”: [[du]] to a friend or a child, [[ihr]] to several of them, and [[Sie]], with a capital letter, to people you don’t know well.",
      more: ["In the exercises “you” means [[du]] unless it says “all” or “formal”.", "[[sie]] with a small letter is “she” or “they”, the verb shows which: [[sie ist, sie sind]]."],
      words: "müde = tired; aus = from; hier = here; zu Hause = at home; der Lehrer = teacher; und = and; Freunde = friends; wer = who",
      practice: `I’m tired. | Ich ___ müde. | bin / ist / bist | [[bin]] goes with [[ich]].
        We’re here. | Wir ___ hier. | sind / seid / ist | [[sind]] goes with [[wir]].
        Are you at home? | ___ du zu Hause? | Bist / Bin / Seid | [[bist]] goes with [[du]].
        She is from Berlin. | Sie ___ aus Berlin. | ist / sind / seid | “she” takes [[ist]].
        They are from Berlin. | Sie ___ aus Berlin. | sind / ist / seid | “they” takes [[sind]].
        You (all) are friends. | Ihr ___ Freunde. | seid / sind / bist | [[seid]] goes with [[ihr]].
        Are you a teacher? (formal) | Sind ___ Lehrer? | Sie / du / ihr | [[Sie]] with a capital letter is formal.
        Tom is tired. | Tom ___ müde. | ist / bist / sind | Tom is “he”: [[ist]].
        What does this mean? | Wer ist sie? | Who is she? / Who are they? / Who are you? | [[ist]] shows that it is only one person.` },
    { id: "artikel", t: 0, name: "Three words for “the”", short: "[[der, die, das]]", sheet: "nouns", purpose: "Every noun has a gender, even a table.", rule: "Learn every noun with its article: masculine [[der]], feminine [[die]], neuter [[das]].",
      table: table("m:masculine ; f:feminine ; n:neuter", "[[{m:der} Mann]]|the man ; [[{f:die} Frau]]|the woman ; [[{n:das} Kind]]|the child", "[[{m:der} Tisch]]|the table ; [[{f:die} Tür]]|the door ; [[{n:das} Buch]]|the book"),
      examples: `{m:Der} Tisch ist neu. = The table is new.
        {f:Die} Zeitung ist hier. = The newspaper is here.
        {n:Das} Mädchen ist müde. = The girl is tired.`,
      note: "Some endings tell you the gender. When you replace a noun, the gender counts: [[Der Tisch? Er ist neu.]] (The table? It’s new.)",
      forms: table("", "[[die]]|always ; [[-ung, -heit, -keit, -schaft]]", "[[das]]|always ; [[-chen]]|[[das Mädchen]] (girl)", "[[die]]|mostly ; [[-e]]|[[die Lampe]] (lamp)", "[[der]]|mostly ; [[-er]]|people and jobs"),
      more: ["All nouns have a capital letter."],
      words: "der Tisch = table; die Tür = door; das Buch = book; die Zeitung = newspaper; das Mädchen = girl; die Lampe = lamp; die Freiheit = freedom; neu = new; alt = old",
      practice: `the man | ___ Mann | der / die / das | A man is masculine: [[der]].
        the woman | ___ Frau | die / der / das | A woman is feminine: [[die]].
        the child | ___ Kind | das / der / die | Learn it together: [[das Kind]].
        the newspaper | ___ Zeitung | die / das / der | Words in [[-ung]] are always [[die]].
        the girl | ___ Mädchen | das / die / der | Words in [[-chen]] are always [[das]].
        the lamp | ___ Lampe | die / der / das | Words in [[-e]] are mostly [[die]].
        the freedom | ___ Freiheit | die / das / der | Words in [[-heit]] are always [[die]].
        The table? It’s new. | Der Tisch? ___ ist neu. | Er / Es / Sie | [[der Tisch]] is masculine, so “it” is [[er]].
        The door? It’s old. | Die Tür? ___ ist alt. | Sie / Es / Er | [[die Tür]] is feminine, so “it” is [[sie]].` },
    { id: "ein", t: 0, name: "A dog, not a dog", short: "[[ein, eine, kein]]", sheet: "cases", purpose: "Say what something is, and what it isn’t.", rule: "“A” is [[ein]], for feminine words [[eine]]. “Not a” is one word: [[kein, keine]].",
      table: table(" ; m:masc. ; f:fem. ; n:neuter", "a ; [[ein Hund]] ; [[ein{f:e} Katze]] ; [[ein Haus]]", "not a ; [[kein Hund]] ; [[kein{f:e} Katze]] ; [[kein Haus]]"),
      examples: `Das ist {V:ein} Hund. = That’s a dog.
        Das ist {V:keine} Katze. = That isn’t a cat.
        Hier sind {V:keine} Bücher. = There are no books here.`,
      note: "There is no plural of [[ein]]: “books” is just [[Bücher]]. But “no books” is [[keine Bücher]]. For jobs you leave out “a”: [[Ich bin Lehrer]].",
      more: ["[[das ist]] is “this is” or “that is”, whatever the gender of the thing."],
      words: "der Hund = dog; die Katze = cat; das Haus = house; Bücher = books; das Problem = problem; das ist = this is, that is; der Bahnhof = station; die Stadt = city",
      practice: `That’s a dog. | Das ist ___ Hund. | ein / eine / der | [[der Hund]]: masculine, so [[ein]].
        That’s a cat. | Das ist ___ Katze. | eine / ein / die | [[die Katze]]: feminine, so [[eine]].
        That’s a house. | Das ist ___ Haus. | ein / eine / das | [[das Haus]]: neuter, so [[ein]].
        That isn’t a problem. | Das ist ___ Problem. | kein / keine / nicht | “not a” is one word: [[kein]].
        That isn’t a door. | Das ist ___ Tür. | keine / kein / nicht | [[die Tür]]: feminine, so [[keine]].
        There are no books here. | Hier sind ___ Bücher. | keine / kein / nicht | Plural: [[keine]].
        That’s a city. | Das ist ___ Stadt. | eine / ein / der | [[die Stadt]]: feminine, so [[eine]].
        That isn’t a station. | Das ist ___ Bahnhof. | kein / keine / nicht | [[der Bahnhof]]: masculine, so [[kein]].
        Anna is a teacher. | Anna ist ___. | Lehrerin / eine Lehrerinnen / die Lehrerin | For jobs you leave out “a”. [[-in]] makes a woman of it.` },
    { id: "wohnen", t: 0, name: "I live in Berlin", short: "The endings of the verb", sheet: "verbs", purpose: "Most verbs work like this.", rule: "Take off [[-en]] and add the ending for the person: [[-e, -st, -t, -en, -t, -en]].",
      table: persons(["wohn{V:e}", "wohn{V:st}", "wohn{V:t}", "wohn{V:en}", "wohn{V:t}", "wohn{V:en}"]),
      examples: `Ich wohn{V:e} in Berlin. = I live in Berlin.
        Was mach{V:st} du? = What are you doing?
        Sie lern{V:t} Deutsch. = She’s learning German.`,
      note: "After t and d an e slips in, so you can say it: [[du arbeitest, er arbeitet]]. After s, ß and z [[du]] only adds [[-t]]: [[du heißt]] (your name is).",
      more: ["There is no “-ing” form: [[ich lerne]] is “I learn” and “I’m learning”. If you want to stress “right now”, add [[gerade]]: [[Ich lerne gerade]]."],
      words: "wohnen = to live (somewhere); machen = to do, to make; lernen = to learn; arbeiten = to work; kaufen = to buy; trinken = to drink; heißen = to be called; Deutsch = German; Kaffee = coffee; was = what; wo = where",
      practice: `I’m learning German. | Ich ___ Deutsch. | lerne / lernst / lernen | “I” ends in [[-e]].
        You live in Berlin. | Du ___ in Berlin. | wohnst / wohnt / wohne | [[du]] ends in [[-st]].
        Tom is buying a book. | Tom ___ ein Buch. | kauft / kaufst / kaufen | Tom is “he”: [[-t]].
        We drink coffee. | Wir ___ Kaffee. | trinken / trinkt / trinke | “we” ends in [[-en]].
        She works here. | Sie ___ hier. | arbeitet / arbeitt / arbeiten | After t an e slips in: [[arbeitet]].
        They work here. | Sie ___ hier. | arbeiten / arbeitet / arbeite | “they” ends in [[-en]].
        What are you (all) doing? | Was ___ ihr? | macht / machen / machst | [[ihr]] ends in [[-t]].
        My name is Tom. | Ich ___ Tom. | heiße / heiß / heißt | “I” ends in [[-e]].
        What does this mean? | Ich arbeite. | I’m working. / I worked. / You’re working. | One form for “I work” and “I’m working”.` },
    { id: "haben", t: 0, name: "I’m hungry", short: "The verb [[haben]]", sheet: "verbs", purpose: "To have, also with hunger and thirst.", rule: "[[haben]] loses its b with [[du]] and [[er, sie, es]]: [[du hast, er hat]].",
      table: persons(["hab{V:e}", "ha{V:st}", "ha{V:t}", "hab{V:en}", "hab{V:t}", "hab{V:en}"]),
      examples: `Ich {V:habe} Hunger. = I’m hungry.
        {V:Hast} du Zeit? = Do you have time?
        Sie {V:hat} zwei Kinder. = She has two children.`,
      note: "In German you “have” hunger, thirst and fear: [[Ich habe Hunger, Durst, Angst]]. But your age you “are”: [[Ich bin zwanzig]] (I’m twenty).",
      more: ["You also “have” right: [[Du hast recht]] (you’re right).", "[[haben]] also helps to build the past."],
      words: "der Hunger = hunger; der Durst = thirst; die Zeit = time; Kinder = children; zwei = two; das Auto = car; die Angst = fear; recht haben = to be right; zwanzig = twenty",
      practice: `I’m hungry. | Ich ___ Hunger. | habe / bin / hat | You “have” hunger.
        Do you have time? | ___ du Zeit? | Hast / Habst / Hat | [[du]] loses the b: [[hast]].
        Anna has a car. | Anna ___ ein Auto. | hat / habt / haben | “she” loses the b: [[hat]].
        We have two children. | Wir ___ zwei Kinder. | haben / habt / hat | “we” is like the basic form: [[haben]].
        Do you (all) have a car? | ___ ihr ein Auto? | Habt / Haben / Hat | [[ihr]] keeps the b: [[habt]].
        He’s thirsty. | Er ___ Durst. | hat / ist / habt | You “have” thirst.
        You’re right. | Du ___ recht. | hast / bist / hat | You “have” right.
        I’m twenty. | Ich ___ zwanzig. | bin / habe / hat | Your age you “are”: [[bin]].
        They have no time. | Sie ___ keine Zeit. | haben / hat / habt | “they”: [[haben]].` },
    { id: "numbers", t: 0, extra: true, name: "One, two, three", short: "Counting to a hundred", sheet: "numbers", purpose: "Easy up to twenty, then the order turns round.", rule: "From 21 on, the ones come first: 42 is [[zweiundvierzig]], “two-and-forty”, all in one word.",
      table: table("", "[[eins]]|1 ; [[zwei]]|2 ; [[drei]]|3 ; [[vier]]|4", "[[fünf]]|5 ; [[sechs]]|6 ; [[sieben]]|7 ; [[acht]]|8", "[[neun]]|9 ; [[zehn]]|10 ; [[elf]]|11 ; [[zwölf]]|12", "[[zwanzig]]|20 ; [[dreißig]]|30 ; [[vierzig]]|40 ; [[fünfzig]]|50", "[[sechzig]]|60 ; [[siebzig]]|70 ; [[achtzig]]|80 ; [[neunzig]]|90"),
      examples: `{V:ein}undzwanzig = twenty-one
        {V:fünf}unddreißig = thirty-five
        Ich bin zwanzig Jahre alt. = I’m twenty years old.`,
      note: "13 to 19 end in [[-zehn]]: [[dreizehn, vierzehn]]. 16 and 17 are shortened: [[sechzehn, siebzehn]]. Before [[und]], [[eins]] loses its s: [[einundzwanzig]]. 100 is [[hundert]], 1000 is [[tausend]].",
      practice: `42 | ___ | zweiundvierzig / vierundzwanzig / vierzigundzwei | The ones first: two-and-forty.
        24 | ___ | vierundzwanzig / zweiundvierzig / zwanzigvier | The ones first: four-and-twenty.
        13 | ___ | dreizehn / dreißig / drei | 13 to 19 end in [[-zehn]].
        30 | ___ | dreißig / dreizehn / drei | [[dreißig]] is 30, [[dreizehn]] is 13.
        17 | ___ | siebzehn / siebenzehn / siebzig | Shortened: [[siebzehn]].
        21 | ___ | einundzwanzig / einsundzwanzig / zwanzigundeins | [[eins]] loses its s.
        60 | ___ | sechzig / sechzehn / sechs | [[sechzig]] is 60, [[sechzehn]] is 16.
        12 | ___ | zwölf / zwanzig / zwei | [[zwölf]] is 12, [[zwanzig]] is 20.
        What does this mean? | fünfundachtzig | 85 / 58 / 50 | Five-and-eighty.` },
    { id: "zwei", t: 0, name: "The verb comes second", short: "The most important rule", sheet: "wordOrder", purpose: "Put what matters first, the verb stays put.", rule: "In a statement the verb is always the second building block. If something else comes first, the person follows the verb.",
      table: sentence("Ich|who ; V:arbeite|verb ; heute|when ; hier|where", "Heute|when ; V:arbeite|verb ; ich|who ; hier|where"),
      examples: `Heute {V:arbeite} ich. = Today I’m working.
        Jetzt {V:trinken} wir Kaffee. = Now we’re having coffee.
        In Berlin {V:wohnt} Tom. = Tom lives in Berlin.`,
      note: "“Second” means the second building block, not the second word: [[Am Montag | {V:arbeite} | ich]] (on Monday I work). [[und, aber, oder]] (and, but, or) don’t count as a block.",
      more: ["English keeps the person in front of the verb, German doesn’t: never [[Heute ich arbeite]].", "When comes before where: [[Ich arbeite heute hier]]."],
      words: "heute = today; jetzt = now; morgen = tomorrow; am Montag = on Monday; aber = but; immer = always; oft = often; gehen = to go; dann = then",
      practice: `Today I’m working. | Heute ___. | arbeite ich / ich arbeite / arbeiten ich | First the day, then the verb.
        Now we’re learning German. | Jetzt ___ Deutsch. | lernen wir / wir lernen / lernt wir | The verb comes second.
        On Monday Tom is working. | Am Montag ___ Tom. | arbeitet / arbeiten / Arbeit | [[am Montag]] is one block, the verb is next.
        Tomorrow she’s buying a car. | Morgen ___ ein Auto. | kauft sie / sie kauft / kaufen sie | After [[morgen]] comes the verb.
        We often drink coffee. | Wir ___ Kaffee. | trinken oft / oft trinken / oft trinkt | Nothing slips in between person and verb.
        I’m working here today. | Ich arbeite ___. | heute hier / hier heute / heute ich hier | When comes before where.
        I’m tired, but I’m working. | Ich bin müde, aber ___. | ich arbeite / arbeite ich / arbeite | [[aber]] doesn’t count as a block.
        Then we go. | Dann ___. | gehen wir / wir gehen / geht wir | [[dann]] is the first block, then the verb.
        What does this mean? | Heute hat Anna Zeit. | Anna has time today. / Does Anna have time today? / Anna has time now. | The verb is second, so it is a statement.` },
    { id: "frage", t: 0, name: "Do you live here?", short: "Questions without “do”", sheet: "questions", purpose: "Asking is easy: just move the verb.", rule: "Yes/no question: the verb comes first. With a question word: the question word, then the verb.",
      table: sentence("V:Wohnst|verb ; du|who ; hier?", "Wo|question word ; V:wohnst|verb ; du?|who"),
      examples: `{V:Trinkst} du Kaffee? = Do you drink coffee?
        Wo {V:arbeitet} sie? = Where does she work?
        Warum {V:lernen} Sie Deutsch? = Why are you learning German? (formal)`,
      note: "There is no “do” and no “does”.",
      more: ["Careful, the words look alike: [[wer]] is “who”, [[wo]] is “where”.", "If someone asks you with a “not” and you want to say yes, say [[doch]]: [[Hast du keine Zeit? – Doch!]] (Don’t you have time? Yes, I do!)"],
      words: "wer = who; wo = where; was = what; wann = when; warum = why; wie = how; woher = where from; kommen = to come; ja = yes; nein = no; nicht = not; doch = yes, I do (after a “not”)",
      practice: `Do you live here? | ___ hier? | Wohnst du / Du wohnst / Tust du wohnen | The verb comes first, without “do”.
        Where does she live? | ___ wohnt sie? | Wo / Wer / Wie | “where” is [[wo]].
        Who is that? | ___ ist das? | Wer / Wo / Was | “who” is [[wer]].
        What are you doing? | Was ___? | machst du / du machst / machen du | Question word, verb, person.
        When are they coming? | ___ kommen sie? | Wann / Wenn / Warum | “when” in a question is [[wann]].
        Why isn’t Tom learning? | ___ lernt Tom nicht? | Warum / Wann / Wer | “why” is [[warum]].
        Does he have a car? | ___ ein Auto? | Hat er / Er hat / Tut er haben | The verb comes first, without “do”.
        Where are you from? | ___ kommst du? | Woher / Wo / Wer | “where from” is [[woher]].
        Don’t you have time? Yes, I do! | Hast du keine Zeit? ___! | Doch / Ja / Nein | Yes to a “not” question: [[doch]].` },
    { id: "mix1", t: 0, review: ["sein", "artikel", "ein", "wohnen", "haben", "numbers", "frage"] },
    { id: "nicht", t: 1, name: "Not today", short: "[[nicht]] or [[kein]]", sheet: "questions", purpose: "Say no in two ways.", rule: "[[kein]] denies a noun with “a” or without an article. [[nicht]] denies everything else.",
      table: table("yes ; no", "[[Ich habe Zeit.]]|noun without an article ; [[Ich habe {V:keine} Zeit.]]|I don’t have time.", "[[Ich arbeite.]]|verb ; [[Ich arbeite {V:nicht}.]]|I’m not working.", "[[Das ist mein Auto.]]|noun with “my” ; [[Das ist {V:nicht} mein Auto.]]|That’s not my car."),
      examples: `Ich trinke {V:kein} Wasser. = I don’t drink water.
        Tom kommt heute {V:nicht}. = Tom isn’t coming today.
        Das ist {V:nicht} gut. = That’s not good.`,
      note: "Where does [[nicht]] go? To the end if it denies the whole sentence: [[Ich kenne Tom nicht]] (I don’t know Tom). But before a quality or a place: [[nicht müde, nicht hier, nicht in Berlin]].",
      more: ["Never use a “do” word: “I don’t know” is [[Ich weiß nicht]]."],
      words: "nicht = not; gut = good; mein = my; kennen = to know (someone); ich weiß = I know (a fact); das Geld = money; das Wasser = water; nie = never; nichts = nothing",
      practice: `I’m not working. | Ich arbeite ___. | nicht / kein / keine | It denies the verb: [[nicht]].
        I don’t have time. | Ich habe ___ Zeit. | keine / nicht / kein | A noun without an article: [[keine]].
        I’m not tired. | Ich bin ___ müde. | nicht / kein / keine | It denies a quality: [[nicht]].
        We have no money. | Wir haben ___ Geld. | kein / nicht / keine | [[das Geld]]: neuter, so [[kein]].
        I don’t know Tom. | Ich kenne ___. | Tom nicht / nicht Tom / kein Tom | [[nicht]] goes to the end.
        She doesn’t live in Berlin. | Sie wohnt ___. | nicht in Berlin / in Berlin kein / kein Berlin | [[nicht]] stands before the place.
        That’s not my dog. | Das ist ___ mein Hund. | nicht / kein / keine | Before “my”: [[nicht]].
        I don’t know. | Ich ___. | weiß nicht / tue nicht wissen / nicht weiß | Without “do”, and the verb comes second.
        He never works. | Er arbeitet ___. | nie / nicht nie / kein | [[nie]] is already “never”, one “no” is enough.` },
    { id: "plural", t: 1, name: "One and many", short: "Five ways to the plural", sheet: "nouns", purpose: "There is no single plural ending, but there are patterns.", rule: "In the plural “the” is always [[die]]. Learn the plural together with the noun.",
      table: change("die Frau ; die Frau{V:en} ; woman", "der Tisch ; die Tisch{V:e} ; table", "das Buch ; die B{V:ü}ch{V:er} ; book", "das Auto ; die Auto{V:s} ; car", "der Lehrer ; die Lehrer ; teacher"),
      examples: `Die Kinder sind müde. = The children are tired.
        Ich habe zwei Katze{V:n}. = I have two cats.
        Die Z{V:ü}g{V:e} sind neu. = The trains are new.`,
      note: "Learn the plural with the word. The table shows what is most likely.",
      forms: table("", "feminine ; [[-n, -en]]|[[Lampen, Frauen]]", "masculine ; [[-e]]|[[Bahnhöfe]]", "short neuter ; [[-er]]|[[Kinder]]", "foreign ; [[-s]]|[[Autos, Hotels]]", "[[-er, -en, -el, -chen]] ; mostly nothing|[[Lehrer, Äpfel]]"),
      words: "der Zug = train; die Züge = trains; das Hotel = hotel; der Tag = day; drei = three; viele = many; die Blume = flower; der Apfel = apple; die Äpfel = apples",
      practice: `two women | zwei ___ | Frauen / Fraus / Frauer | Feminine words mostly take [[-en]] or [[-n]].
        three flowers | drei ___ | Blumen / Blumes / Blumer | Feminine in [[-e]]: add [[-n]].
        two tables | zwei ___ | Tische / Tischs / Tischen | Masculine words mostly take [[-e]].
        many books | viele ___ | Bücher / Buchs / Bucher | Short neuter: two dots and [[-er]].
        three cars | drei ___ | Autos / Autoen / Autoer | Words like [[Auto]] take [[-s]].
        two teachers | zwei ___ | Lehrer / Lehrers / Lehreren | Words in [[-er]] stay the same.
        The dogs are here. | ___ Hunde sind hier. | Die / Der / Das | In the plural it is always [[die]].
        three days | drei ___ | Tage / Tags / Tager | Masculine words mostly take [[-e]].
        two girls | zwei ___ | Mädchen / Mädchens / Mädchene | Words in [[-chen]] stay the same.` },
    { id: "wechsel", t: 1, name: "He eats, he sleeps", short: "Verbs that change their vowel", sheet: "verbs", purpose: "Only two forms are different.", rule: "With [[du]] and [[er, sie, es]] some verbs change their vowel: e becomes [[i]] or [[ie]], a becomes [[ä]].",
      table: styledTable("tight", " ; [[essen]]|to eat ; [[lesen]]|to read ; [[schlafen]]|to sleep", "[[ich]] ; [[esse]] ; [[lese]] ; [[schlafe]]", "[[du]] ; [[{V:i}sst]] ; [[l{V:ie}st]] ; [[schl{V:ä}fst]]", "[[er, sie]] ; [[{V:i}sst]] ; [[l{V:ie}st]] ; [[schl{V:ä}ft]]", "[[wir]] ; [[essen]] ; [[lesen]] ; [[schlafen]]"),
      examples: `Tom {V:isst} Brot. = Tom is eating bread.
        {V:Liest} du viel? = Do you read a lot?
        Das Kind {V:schläft}. = The child is sleeping.`,
      note: "All other forms are regular: [[ihr esst, sie lesen]].",
      forms: table("", "[[du sprichst]]|[[sprechen]] to speak ; [[du siehst]]|[[sehen]] to see", "[[du gibst]]|[[geben]] to give ; [[du nimmst]]|[[nehmen]] to take", "[[du fährst]]|[[fahren]] to go by car ; [[du isst]]|[[essen]] to eat"),
      more: ["Not every verb joins in: [[gehen, du gehst]] stays regular."],
      words: "essen = to eat; lesen = to read; schlafen = to sleep; sprechen = to speak; sehen = to see; nehmen = to take; fahren = to go (by car, train); viel = a lot; das Brot = bread; nach = to (a city)",
      practice: `Anna is eating bread. | Anna ___ Brot. | isst / esst / essen | With “she” e becomes [[i]].
        Do you read a lot? | ___ du viel? | Liest / Lest / Lese | With [[du]] e becomes [[ie]].
        He sleeps a lot. | Er ___ viel. | schläft / schlaft / schlafe | With “he” a becomes [[ä]].
        I speak German. | Ich ___ Deutsch. | spreche / spriche / sprichst | [[ich]] never changes the vowel here.
        Do you speak German? | ___ du Deutsch? | Sprichst / Sprechst / Sprecht | With [[du]] e becomes [[i]].
        We’re going to Berlin. | Wir ___ nach Berlin. | fahren / fähren / fährt | “we” keeps the a.
        Tom is taking the book. | Tom ___ das Buch. | nimmt / nehmt / nehme | [[nehmen]]: [[er nimmt]].
        Do you (all) see the cat? | ___ ihr die Katze? | Seht / Sieht / Siehst | [[ihr]] keeps the vowel.
        She’s going home. | Sie ___ nach Hause. | geht / gieht / gäht | [[gehen]] is regular.` },
    { id: "prices", t: 1, extra: true, name: "How much is it?", short: "Prices and shopping", sheet: "numbers", purpose: "Ask, pay, done.", rule: "One thing [[kostet]], several [[kosten]]. After a number, [[Euro]] stays as it is.",
      table: table("", "[[Was kost{V:et} das Buch?]] ; How much is the book?", "[[Was kost{V:en} die Bücher?]] ; How much are the books?", "[[zwei Euro fünfzig]] ; 2,50 €", "[[Das ist zu teuer.]] ; That’s too expensive."),
      examples: `Der Kaffee kost{V:et} zwei Euro. = The coffee costs two euros.
        Was macht das? = How much is that altogether?
        Die Rechnung, bitte. = The bill, please.`,
      note: "You can also ask [[Wie viel kostet das?]] Prices are written with a comma: 2,50 €. 100 and 1000 mostly go without “a”: [[hundert Euro, tausend Euro]].",
      more: ["In shops people often ask [[Mit Karte oder bar?]] (By card or in cash?)"],
      words: "teuer = expensive; billig = cheap; zu = too; die Rechnung = bill; das Geld = money; die Fahrkarte = ticket; bezahlen = to pay",
      practice: `How much is the book? | Was ___ das Buch? | kostet / kosten / kostest | One thing: [[kostet]].
        How much are the books? | Was ___ die Bücher? | kosten / kostet / koste | Several: [[kosten]].
        ten euros | zehn ___ | Euro / Euros / Euroen | After a number: [[Euro]].
        That’s too expensive. | Das ist zu ___. | teuer / billig / bezahlen | [[teuer]] is expensive, [[billig]] is cheap.
        2,50 € | zwei Euro ___ | fünfzig / fünfzehn / fünf | 50 is [[fünfzig]].
        How much does it cost? | Wie ___ kostet das? | viel / teuer / Geld | “how much” is [[wie viel]].
        The bill, please. | Die ___, bitte. | Rechnung / Fahrkarte / Geld | [[die Rechnung]] is the bill.
        What does this mean? | Die Fahrkarte ist billig. | The ticket is cheap. / The ticket is expensive. / The bill is wrong. | [[billig]] is cheap.` },
    { id: "modal", t: 1, name: "I can, want, must", short: "Five verbs, second verb at the end", sheet: "modal", purpose: "Abilities, wishes and duties.", rule: "The second verb goes to the very end, in its basic form and without “to”.",
      table: sentence("Ich ; V:kann|can ; heute ; nicht ; V:kommen|come") + styledTable("tight", " ; [[können]]|can ; [[wollen]]|want ; [[müssen]]|must", "[[ich, er, sie]] ; [[kann]] ; [[will]] ; [[muss]]", "[[du]] ; [[kannst]] ; [[willst]] ; [[musst]]", "[[wir, sie, Sie]] ; [[können]] ; [[wollen]] ; [[müssen]]", "[[ihr]] ; [[könnt]] ; [[wollt]] ; [[müsst]]"),
      examples: `Ich {V:kann} gut {V:schwimmen}. = I can swim well.
        {V:Willst} du Kaffee {V:trinken}? = Do you want to drink coffee?
        Wir {V:müssen} jetzt {V:gehen}. = We have to go now.`,
      note: "Two traps: [[ich will]] is “I want”, not “I will”. And [[ich muss nicht]] is “I don’t have to”. “Must not” is [[nicht dürfen]]: [[Du darfst hier nicht parken]] (you must not park here).",
      more: ["[[ich]] and [[er]] share one form, without an ending: [[ich kann, er kann]].", "[[dürfen]] is “to be allowed to”, [[sollen]] is “to be supposed to”."],
      words: "können = can; wollen = to want; müssen = must, to have to; dürfen, ich darf = to be allowed to, I may; sollen, ich soll = to be supposed to; schwimmen = to swim; parken = to park; bezahlen = to pay",
      practice: `I can swim. | Ich kann ___. | schwimmen / zu schwimmen / schwimme | The basic form, without “to”.
        He has to work. | Er ___ arbeiten. | muss / musst / müssen | “he” has no ending: [[muss]].
        We want to eat now. | Wir ___. | wollen jetzt essen / wollen essen jetzt / jetzt wollen essen | The second verb goes to the very end.
        Do you want to come? | ___ du kommen? | Willst / Wirst / Wollst | [[wollen]]: [[du willst]].
        I don’t have to pay. | Ich ___ bezahlen. | muss nicht / darf nicht / will nicht | [[nicht müssen]] is “not have to”.
        You must not park here. | Du ___ hier nicht parken. | darfst / musst / kannst | “must not” is [[nicht dürfen]].
        Can you (all) read? | ___ ihr lesen? | Könnt / Kannt / Können | [[ihr]] has ö and [[-t]]: [[könnt]].
        May I sleep here? | ___ ich hier schlafen? | Darf / Muss / Will | “may” is [[dürfen]]: [[ich darf]].
        What does this mean? | Er will gehen. | He wants to go. / He will go. / He has to go. | [[will]] is “wants”.` },
    { id: "trennbar", t: 1, name: "I get up at seven", short: "Verbs that split in two", sheet: "wordOrder", purpose: "Like “get up” and “call up” in English.", rule: "The small word splits off and goes to the end: [[aufstehen, ich stehe auf]].",
      table: sentence("Ich ; V:stehe|get ; um sieben ; V:auf|up") + table("", "[[{V:auf}stehen]]|to get up ; [[{V:an}rufen]]|to call", "[[{V:ein}kaufen]]|to go shopping ; [[{V:mit}kommen]]|to come along"),
      examples: `Ich {V:rufe} dich morgen {V:an}. = I’ll call you tomorrow.
        {V:Kommst} du {V:mit}? = Are you coming along?
        Der Zug {V:kommt} um acht {V:an}. = The train arrives at eight.`,
      note: "Small beginnings like [[be-, ver-, er-, ent-, ge-]] never split off: [[Ich verstehe das nicht]] (I don’t understand that).",
      more: ["With a second verb it stays in one piece: [[Ich muss früh aufstehen]] (I have to get up early).", "You hear the difference: verbs that split are stressed on the small word, [[AUFstehen]]."],
      words: "aufstehen = to get up; anrufen = to call; einkaufen = to go shopping; mitkommen = to come along; ankommen = to arrive; verstehen = to understand; um sieben = at seven; früh = early; dich = you (object)",
      practice: `I get up at seven. | Ich stehe um sieben ___. | auf / an / – | [[aufstehen]]: [[auf]] goes to the end.
        Are you coming along? | Kommst du ___? | mit / an / auf | [[mitkommen]]: [[mit]] goes to the end.
        She’s calling today. | Sie ___. | ruft heute an / anruft heute / ruft an heute | The small word goes to the very end.
        We’re going shopping now. | Wir ___ jetzt ein. | kaufen / einkaufen / kauft | [[ein]] is already at the end, [[kaufen]] remains.
        I have to get up early. | Ich muss früh ___. | aufstehen / stehen auf / stehe auf | With a second verb it stays in one piece.
        When does the train arrive? | Wann kommt der Zug ___? | an / mit / auf | [[ankommen]]: [[an]] goes to the end.
        I don’t understand that. | Ich ___ nicht. | verstehe das / stehe das ver / das verstehe | [[ver-]] never splits off.
        Can you call tomorrow? | Kannst du morgen ___? | anrufen / rufen an / rufst an | At the end it stays in one piece.
        What does this mean? | Er ruft Anna an. | He’s calling Anna. / He’s shouting at Anna. / Anna is calling him. | [[anrufen]] is “to call (by phone)”.` },
    { id: "gern", t: 1, name: "I like it", short: "[[gern, mag, möchte]]", sheet: "modal", purpose: "Three ways to say what you like and would like.", rule: "Like doing something: verb and [[gern]]. Like a thing or a person: [[ich mag]]. Would like: [[ich möchte]].",
      table: table("", "[[Ich lese {V:gern}.]] ; I like reading.", "[[Ich {V:mag} Hunde.]] ; I like dogs.", "[[Ich {V:möchte} Tee.]] ; I would like tea.", "[[Ich {V:möchte} gehen.]] ; I would like to go."),
      examples: `Tom schwimmt {V:gern}. = Tom likes swimming.
        {V:Magst} du Kaffee? = Do you like coffee?
        Wir {V:möchten} bezahlen. = We would like to pay.`,
      note: "[[gern]] is a small word, roughly “gladly”: [[Ich koche gern]] is “I cook gladly”. “Don’t like doing” is [[nicht gern]].",
      forms: table("", "[[ich mag]] ; [[ich möchte]]", "[[du magst]] ; [[du möchtest]]", "[[er mag]] ; [[er möchte]]", "[[wir mögen]] ; [[wir möchten]]"),
      more: ["“Prefer” is [[lieber]]: [[Ich trinke lieber Tee]] (I prefer tea)."],
      words: "gern = gladly; mögen = to like; ich möchte = I would like; lieber = rather; der Tee = tea; kochen = to cook; tanzen = to dance; die Musik = music",
      practice: `I like reading. | Ich lese ___. | gern / mag / gut | Like doing something: verb and [[gern]].
        I like dogs. | Ich ___ Hunde. | mag / gern / möge | Like a thing or an animal: [[ich mag]].
        I would like tea. | Ich ___ Tee. | möchte / mag / will | “would like” is [[möchte]].
        Do you like Tom? | ___ du Tom? | Magst / Möchtest / Mögst | “like” a person: [[du magst]].
        We like dancing. | Wir ___. | tanzen gern / mögen gern / gern tanzen | Verb and [[gern]], and the verb comes second.
        Would you like to come? | ___ du kommen? | Möchtest / Möchte / Möchtet | “would like” with [[du]]: [[möchtest]].
        I don’t like cooking. | Ich koche ___. | nicht gern / gern kein / kein gern | “don’t like doing” is [[nicht gern]].
        I prefer coffee. | Ich trinke ___ Kaffee. | lieber / gern / mehr | “prefer” is [[lieber]].
        She would like to sleep. | Sie ___ schlafen. | möchte / möchten / möchtet | “she” takes the same form as [[ich]].` },
    { id: "mix2", t: 1, review: ["zwei", "nicht", "plural", "wechsel", "prices", "modal", "trennbar"] },
    { id: "akk", t: 2, name: "I see the dog", short: "[[der]] becomes [[den]]", sheet: "cases", purpose: "The accusative: what the action is aimed at.", rule: "Only masculine words change: [[der]] becomes [[den]], [[ein]] becomes [[einen]]. Everything else stays the same.",
      table: table(" ; who does it? ; whom, what?", "m:masc. ; [[der, ein Hund]] ; [[d{A:en}, ein{A:en} Hund]]", "f:fem. ; [[die, eine Katze]] ; [[die, eine Katze]]", "n:neuter ; [[das, ein Auto]] ; [[das, ein Auto]]", "plural ; [[die Kinder]] ; [[die Kinder]]"),
      examples: `Ich sehe d{A:en} Hund. = I see the dog.
        Sie kauft ein{A:en} Tisch. = She’s buying a table.
        Ich habe kein{A:en} Bruder. = I don’t have a brother.`,
      note: "Because the ending shows who is who, German can turn things round: [[Den Hund sieht die Katze]] means the cat sees the dog. [[es gibt]] (there is, there are) also takes the accusative: [[Es gibt einen Park]].",
      more: ["[[mein]] and [[kein]] go like [[ein]]: [[meinen, keinen]].", "After [[sein]] nothing changes: [[Das ist der Hund]]."],
      words: "der Bruder = brother; der Park = park; suchen = to look for; brauchen = to need; finden = to find; der Schlüssel = key; es gibt = there is, there are; der Kuchen = cake",
      practice: `I see the dog. | Ich sehe ___ Hund. | den / der / dem | [[der]] becomes [[den]].
        She has a brother. | Sie hat ___ Bruder. | einen / ein / eine | [[ein]] becomes [[einen]].
        I’m buying the car. | Ich kaufe ___ Auto. | das / den / der | Neuter doesn’t change.
        We’re looking for the cat. | Wir suchen ___ Katze. | die / den / der | Feminine doesn’t change.
        The dog is here. | ___ Hund ist hier. | Der / Den / Das | The dog is the one who “does” it: [[der]].
        I need the key. | Ich brauche ___ Schlüssel. | den / der / das | [[der Schlüssel]] becomes [[den]].
        There is a park here. | Hier gibt es ___ Park. | einen / ein / der | After [[es gibt]]: accusative.
        That’s a cake. | Das ist ___ Kuchen. | ein / einen / eine | After [[sein]] nothing changes.
        What does this mean? | Den Mann sieht die Frau. | The woman sees the man. / The man sees the woman. / The man and the woman see. | [[den]] shows that he is the one who is seen.` },
    { id: "mich", t: 2, name: "I see him", short: "[[mich, dich, ihn]]", sheet: "pronouns", purpose: "Don’t say every name twice.", rule: "“Me, you, him” are [[mich, dich, ihn]]. “Her” and “it” look the same as “she” and “it”.",
      table: table("", "[[ich]] ; [[m{A:ich}]]|me ; [[wir]] ; [[uns]]|us", "[[du]] ; [[d{A:ich}]]|you ; [[ihr]] ; [[euch]]|you (all)", "[[er]] ; [[ih{A:n}]]|him ; [[sie]] ; [[sie]]|them", "[[sie, es]] ; [[sie, es]]|her, it ; [[Sie]] ; [[Sie]]|you (formal)"),
      examples: `Ich sehe {A:ihn}. = I see him.
        Kennst du {A:mich}? = Do you know me?
        Der Tisch? Ich kaufe {A:ihn}. = The table? I’ll buy it.`,
      note: "For things the gender counts again: [[der Schlüssel, ich suche {A:ihn}; die Tasche, ich suche {A:sie}; das Buch, ich suche {A:es}]]. After [[für]] (for), [[ohne]] (without), [[durch]] (through), [[gegen]] (against) and [[um]] (around) you always use these forms: [[für mich, ohne dich]].",
      more: ["In English all three are “it”."],
      words: "für = for; ohne = without; lieben = to love; die Tasche = bag; besuchen = to visit; hören = to hear; der Brief = letter",
      practice: `I love you. | Ich liebe ___. | dich / du / dir | “you” as the goal is [[dich]].
        Do you see me? | Siehst du ___? | mich / ich / mir | “me” is [[mich]].
        We know him. | Wir kennen ___. | ihn / er / ihm | “him” is [[ihn]].
        The bag? I’m looking for it. | Die Tasche? Ich suche ___. | sie / es / ihn | [[die Tasche]] is feminine: [[sie]].
        The letter? I’m reading it. | Der Brief? Ich lese ___. | ihn / es / er | [[der Brief]] is masculine: [[ihn]].
        The car? I’ll buy it. | Das Auto? Ich kaufe ___. | es / ihn / sie | [[das Auto]] is neuter: [[es]].
        They’re visiting us. | Sie besuchen ___. | uns / wir / euch | “us” is [[uns]].
        That’s for you. | Das ist für ___. | dich / du / dir | After [[für]]: accusative.
        He’s going without me. | Er geht ohne ___. | mich / ich / mir | After [[ohne]]: accusative.` },
    { id: "time", t: 2, extra: true, name: "What time is it?", short: "Telling the time", sheet: "numbers", purpose: "Tell the time and arrange to meet.", rule: "[[halb drei]] looks ahead: halfway to three, so it’s half past two.",
      table: table("", "[[Es ist zwei Uhr.]] ; 2:00", "[[zehn {V:nach} zwei]] ; 2:10", "[[Viertel {V:nach} zwei]] ; 2:15", "[[{V:halb} drei]] ; 2:30", "[[Viertel {V:vor} drei]] ; 2:45"),
      examples: `Wie spät ist es? = What time is it?
        Es ist {V:halb} sechs. = It’s half past five.
        Ich komme {V:um} acht Uhr. = I’m coming at eight o’clock.`,
      note: "“At” with a time is [[um]]. One o’clock is [[ein Uhr]], but without [[Uhr]] it’s [[eins]]: [[um eins]].",
      more: ["For trains and appointments people count to 24: 14:30 is [[vierzehn Uhr dreißig]]. In everyday talk they count to twelve and add [[morgens]] (in the morning) or [[abends]] (in the evening)."],
      words: "die Uhr = clock, o’clock; das Viertel = quarter; halb = half; nach = after, past; vor = before, to; der Mittag = noon",
      practice: `It’s two o’clock. | Es ist zwei ___. | Uhr / Uhren / halb | “o’clock” is [[Uhr]], never [[Uhren]].
        It’s half past two. | Es ist halb ___. | drei / zwei / vier | Halfway to three: [[halb drei]].
        It’s half past six. | Es ist halb ___. | sieben / sechs / acht | Halfway to seven: [[halb sieben]].
        It’s a quarter past four. | Es ist Viertel ___ vier. | nach / vor / um | “past” is [[nach]].
        It’s a quarter to five. | Es ist Viertel ___ fünf. | vor / nach / um | “to” is [[vor]].
        at eight o’clock | ___ acht Uhr | um / vor / halb | “at” with a time is [[um]].
        What time is it? | Wie ___ ist es? | spät / Uhr / viel | Literally: how late is it?
        It’s one o’clock. | Es ist ___ Uhr. | ein / eins / eine | Before [[Uhr]]: [[ein]].
        What does this mean? | Es ist zehn vor neun. | 8:50 / 9:10 / 10:09 | Ten minutes before nine.` },
    { id: "dativ", t: 2, name: "I help the man", short: "[[dem, der, den]]", sheet: "cases", purpose: "The dative: who gets something.", rule: "In the dative [[der]] and [[das]] become [[dem]], [[die]] becomes [[der]], and the plural [[die]] becomes [[den]].",
      table: table(" ; the ; to the ; to a", "m:masc. ; [[der Mann]] ; [[d{D:em} Mann]] ; [[ein{D:em} Mann]]", "f:fem. ; [[die Frau]] ; [[d{D:er} Frau]] ; [[ein{D:er} Frau]]", "n:neuter ; [[das Kind]] ; [[d{D:em} Kind]] ; [[ein{D:em} Kind]]", "plural ; [[die Kinder]] ; [[d{D:en} Kinder{D:n}]] ; –"),
      examples: `Ich gebe d{D:em} Kind einen Apfel. = I give the child an apple.
        Er hilft ein{D:er} Frau. = He’s helping a woman.
        Sie antwortet d{D:en} Kinder{D:n}. = She answers the children.`,
      note: "In the plural the noun also gets an [[-n]], unless it already ends in -n or -s: [[den Freunden, den Autos]].",
      more: ["Think of “to”: I give an apple to the child. The person mostly comes first, then the thing.", "Some verbs always take the dative, although English has no “to”: [[helfen]] (to help), [[danken]] (to thank), [[antworten]] (to answer). [[gehören]] (to belong to) takes it too."],
      words: "geben, er gibt = to give, he gives; helfen, er hilft = to help, he helps; danken = to thank; antworten = to answer; gehören = to belong to; zeigen = to show; die Schwester = sister; der Freund = friend",
      practice: `I’m helping the man. | Ich helfe ___ Mann. | dem / den / der | [[helfen]] takes the dative: [[dem]].
        He’s helping the woman. | Er hilft ___ Frau. | der / die / dem | Feminine in the dative: [[der]].
        I give the child an apple. | Ich gebe ___ Kind einen Apfel. | dem / das / den | To whom? Neuter: [[dem]].
        She’s thanking a friend (man). | Sie dankt ___ Freund. | einem / einen / einer | [[danken]] takes the dative: [[einem]].
        We answer the children. | Wir antworten ___ Kindern. | den / die / dem | Plural in the dative: [[den]].
        I show the woman the key. | Ich zeige der Frau ___ Schlüssel. | den / dem / der | The key is the thing you show: accusative.
        The dog belongs to a woman. | Der Hund gehört ___ Frau. | einer / eine / einem | Feminine in the dative: [[einer]].
        I’m helping the friends. | Ich helfe den ___. | Freunden / Freunde / Freund | In the dative plural the noun gets [[-n]].
        What does this mean? | Dem Mann hilft Anna. | Anna is helping the man. / The man is helping Anna. / The man needs Anna. | [[dem]] shows who gets the help.` },
    { id: "mix3", t: 2, review: ["gern", "akk", "mich", "time", "dativ"] },
    { id: "mir", t: 2, name: "It hurts me, it pleases me", short: "[[mir, dir, ihm]]", sheet: "pronouns", purpose: "Many everyday phrases need “to me”.", rule: "“To me, to you, to him, to her” are [[mir, dir, ihm, ihr]].",
      table: table("", "[[ich]] ; [[m{D:ir}]]|to me ; [[wir]] ; [[uns]]|to us", "[[du]] ; [[d{D:ir}]]|to you ; [[ihr]] ; [[euch]]|to you (all)", "[[er, es]] ; [[ih{D:m}]]|to him, it ; [[sie]] ; [[ih{D:nen}]]|to them", "[[sie]] ; [[ih{D:r}]]|to her ; [[Sie]] ; [[Ih{D:nen}]]|to you (formal)"),
      examples: `Wie geht es {D:dir}? = How are you?
        Das gefällt {D:mir}. = I like that.
        Kannst du {D:mir} helfen? = Can you help me?`,
      note: "[[Es geht mir gut]] is word for word “it goes well to me”.",
      more: ["For “I’m cold” say [[Mir ist kalt]], because [[Ich bin kalt]] is about your character or your skin.", "Also useful: [[Das tut mir leid]] (I’m sorry), [[Es schmeckt mir]] (it tastes good to me).", "When you like something you have just seen, say [[gefallen]]: [[Die Stadt gefällt mir]]."],
      words: "Wie geht es dir? = How are you?; gefallen, es gefällt mir = to please, I like it; schmecken = to taste (good); kalt = cold; warm = warm; es tut mir weh = it hurts (me); schreiben = to write; das Bild = picture",
      practice: `Can you help me? | Kannst du ___ helfen? | mir / mich / ich | [[helfen]] takes the dative: [[mir]].
        How are you? | Wie geht es ___? | dir / dich / du | It “goes to you”: [[dir]].
        I’m cold. | ___ ist kalt. | Mir / Ich / Mich | You say “to me is cold”.
        I’m helping her. | Ich helfe ___. | ihr / sie / ihm | “to her” is [[ihr]].
        She’s writing to him. | Sie schreibt ___. | ihm / ihn / ihr | “to him” is [[ihm]].
        We like the picture. | Das Bild gefällt ___. | uns / wir / euch | The picture “pleases us”.
        Do you like the car? | ___ dir das Auto? | Gefällt / Gefällst / Mag | The car does the pleasing: [[gefällt]].
        I give them the key. | Ich gebe ___ den Schlüssel. | ihnen / sie / ihr | “to them” is [[ihnen]].
        How are you? (formal) | Wie geht es ___? | Ihnen / Sie / Ihr | Formal “to you” is [[Ihnen]].` },
    { id: "praep", t: 2, name: "With, from, to", short: "Prepositions decide the case", sheet: "prepositions", purpose: "Eight small words that always take the dative.", rule: "After [[aus, bei, mit, nach, seit, von, zu]] and [[gegenüber]] always use the dative.",
      table: table("", "[[aus]]|out of, from ; [[mit]]|with, by ; [[von]]|from, of", "[[bei]]|at, near ; [[nach]]|to, after ; [[zu]]|to", "[[seit]]|for, since ; [[gegenüber]]|opposite ; "),
      examples: `Ich fahre mit d{D:em} Bus. = I go by bus.
        Wir gehen zu ein{D:er} Freundin. = We’re going to a friend’s.
        Sie wohnt bei ih{D:ren} Eltern. = She lives with her parents.
        Ich wohne {D:seit} zwei Jahren hier. = I have lived here for two years.`,
      note: "“To” has two faces: [[nach]] for cities and countries ([[nach Berlin]]), [[zu]] for people and most places ([[zum Arzt, zur Schule]]). But [[nach Hause]] is “home”.",
      forms: table("", "[[zum]]|[[zu dem]] ; [[zur]]|[[zu der]] ; [[beim]]|[[bei dem]] ; [[vom]]|[[von dem]]"),
      more: ["For something that still goes on, take [[seit]] and the present: [[Ich wohne seit zwei Jahren hier]] (I have lived here for two years)."],
      words: "der Bus = bus; die Freundin = friend (woman); die Eltern = parents; der Arzt = doctor; die Schule = school; das Jahr = year; nach Hause = (to) home; Italien = Italy",
      practice: `I go by bus. | Ich fahre mit ___ Bus. | dem / den / der | After [[mit]]: dative.
        She’s coming from the school. | Sie kommt aus ___ Schule. | der / die / dem | After [[aus]]: dative, feminine.
        We’re going to Italy. | Wir fahren ___ Italien. | nach / zu / bei | Countries: [[nach]].
        I’m going to the doctor. | Ich gehe ___ Arzt. | zum / nach / zur | People: [[zu]], and [[zu dem]] becomes [[zum]].
        He’s going to school. | Er geht ___ Schule. | zur / zum / nach | [[zu der]] becomes [[zur]].
        I have lived here for two years. | Ich wohne ___ zwei Jahren hier. | seit / für / von | It still goes on: [[seit]].
        She’s coming with me. | Sie kommt mit ___. | mir / mich / ich | After [[mit]]: dative.
        I’m going home. | Ich gehe ___ Hause. | nach / zu / zum | “home” with movement is [[nach Hause]].
        We live with a friend (woman). | Wir wohnen bei ___ Freundin. | einer / eine / einem | After [[bei]]: dative, feminine.` },
    { id: "wohin", t: 2, name: "Into the school, in the school", short: "One word, two cases", sheet: "prepositions", purpose: "In German you can hear whether you are going there or already are there.", rule: "Where to? Accusative. Where? Dative. This goes for [[in, an, auf, unter, über, vor, hinter, neben, zwischen]].",
      table: table("A:where to? ; D:where?", "[[in d{A:ie} Schule]]|to school ; [[in d{D:er} Schule]]|at school", "[[in{A:s} Kino]]|to the cinema ; [[i{D:m} Kino]]|at the cinema", "[[auf d{A:en} Tisch]]|onto the table ; [[auf d{D:em} Tisch]]|on the table"),
      examples: `Ich gehe in{A:s} Kino. = I’m going to the cinema.
        Ich bin i{D:m} Kino. = I’m at the cinema.
        Das Buch liegt auf d{D:em} Tisch. = The book is on the table.`,
      note: "It is not about moving, but about getting somewhere new: [[Wir tanzen im Park]] (we dance in the park, and stay in it).",
      forms: table("", "[[ins]]|[[in das]] ; [[im]]|[[in dem]] ; [[ans]]|[[an das]] ; [[am]]|[[an dem]]"),
      more: ["Two pairs of verbs go with it: [[legen]] (to lay, where to) and [[liegen]] (to lie, where), [[stellen]] (to put) and [[stehen]] (to stand)."],
      words: "das Kino = cinema; der Garten = garden; auf = on; unter = under; an = at, on (a wall, the sea); liegen = to lie, to be (lying); legen = to lay, to put; das Bett = bed; das Meer = sea",
      practice: `I’m going to the cinema. | Ich gehe ___ Kino. | ins / im / in | Where to? [[in das]] becomes [[ins]].
        I’m at the cinema. | Ich bin ___ Kino. | im / ins / in | Where? [[in dem]] becomes [[im]].
        She’s at school. | Sie ist in ___ Schule. | der / die / dem | Where? Dative, feminine: [[der]].
        The children are going to school. | Die Kinder gehen in ___ Schule. | die / der / den | Where to? Accusative: [[die]].
        The key is on the table. | Der Schlüssel liegt auf ___ Tisch. | dem / den / der | Where? Dative: [[dem]].
        I put the key on the table. | Ich lege den Schlüssel auf ___ Tisch. | den / dem / der | Where to? Accusative: [[den]].
        The cat is sleeping under the bed. | Die Katze schläft unter ___ Bett. | dem / das / den | Where? Dative, neuter.
        We’re going into the garden. | Wir gehen in ___ Garten. | den / dem / der | Where to? Accusative: [[den]].
        They’re dancing in the park. | Sie tanzen ___ Park. | im / in den / ins | They stay in it. Where? [[im]].` },
    { id: "meins", t: 2, name: "My and your", short: "[[mein, dein, sein, ihr]]", sheet: "pronouns", purpose: "Say whose it is.", rule: "[[mein]] and the others take the same endings as [[ein]].",
      table: table("", "[[ich]] ; [[{V:mein}]]|my ; [[wir]] ; [[{V:unser}]]|our", "[[du]] ; [[{V:dein}]]|your ; [[ihr]] ; [[{V:euer}]]|your (all)", "[[er, es]] ; [[{V:sein}]]|his, its ; [[sie]] ; [[{V:ihr}]]|their", "[[sie]] ; [[{V:ihr}]]|her ; [[Sie]] ; [[{V:Ihr}]]|your (formal)"),
      examples: `Mein{f:e} Schwester wohnt hier. = My sister lives here.
        Ich suche mein{A:en} Schlüssel. = I’m looking for my key.
        Das ist Annas Auto. = That’s Anna’s car.`,
      note: "Two things to look at: who owns it gives you the word, what is owned gives you the ending: [[sein Bruder, sein{f:e} Schwester]].",
      more: ["In the plural it is [[-e]]: [[meine Bücher]], but [[-en]] in the dative: [[mit meinen Eltern]].", "With names you add an -s, without an apostrophe: [[Annas Bruder]].", "For everything else “of” is [[von]] with the dative, or the genitive in good writing: [[das Auto meines Bruders]] (my brother’s car)."],
      words: "die Mutter = mother; der Vater = father; die Familie = family; das Zimmer = room; der Name = name; das Handy = mobile phone",
      practice: `my brother | ___ Bruder | mein / meine / meinen | [[der Bruder]]: like [[ein]].
        my sister | ___ Schwester | meine / mein / meiner | [[die Schwester]]: like [[eine]].
        his mother | ___ Mutter | seine / ihre / sein | It’s his, and [[Mutter]] is feminine: [[seine]].
        her father | ___ Vater | ihr / sein / ihre | It’s hers, and [[Vater]] is masculine: [[ihr]].
        our books | ___ Bücher | unsere / unser / ihre | Plural: [[-e]].
        I’m looking for your key. | Ich suche ___ Schlüssel. | deinen / dein / deine | Accusative, masculine: like [[einen]].
        Tom’s room | ___ Zimmer | Toms / Tom’s / Toms’ | An -s, without an apostrophe.
        Is that your phone? (formal) | Ist das ___ Handy? | Ihr / Sie / dein | Formal “your” is [[Ihr]] with a capital letter.
        with my family | mit ___ Familie | meiner / meine / meinem | After [[mit]]: dative, feminine, like [[einer]].` },
    { id: "mix4", t: 2, review: ["mir", "praep", "wohin", "meins"] },
    { id: "perfekt", t: 3, name: "What I did yesterday", short: "[[haben]] and [[ge-…-t]]", sheet: "tenses", purpose: "The past tense you need for talking.", rule: "[[haben]] in second place, the past participle at the very end: [[Ich habe gestern gearbeitet]].",
      table: sentence("Ich ; V:habe|have ; gestern|yesterday ; V:gearbeitet|worked") + change("machen ; {V:ge}mach{V:t} ; to do", "kaufen ; {V:ge}kauf{V:t} ; to buy", "essen ; {V:ge}gess{V:en} ; to eat", "lesen ; {V:ge}les{V:en} ; to read"),
      examples: `Ich {V:habe} ein Buch {V:gekauft}. = I bought a book.
        Was {V:hast} du gestern {V:gemacht}? = What did you do yesterday?
        Wir {V:haben} schon {V:gegessen}. = We have already eaten.`,
      note: "Regular verbs take [[ge-…-t]], irregular ones mostly [[ge-…-en]], often with a new vowel: [[trinken, getrunken; finden, gefunden]].",
      formsHint: "Where does [[ge]] go?",
      forms: table("", "[[kaufen, ge{V:kauft}]] ; at the front", "[[einkaufen, ein{V:ge}kauft]]|[[anrufen, angerufen]] ; in the middle", "[[bezahlen, bezahlt]]|[[be-, ver-, er-]] ; no [[ge]]", "[[telefonieren, telefoniert]]|[[-ieren]] ; no [[ge]]"),
      more: ["It looks like “I have bought”, but it is the normal past in speech: [[Gestern habe ich ein Buch gekauft]] (I bought a book yesterday)."],
      words: "gestern = yesterday; schon = already; gesehen = seen; geschrieben = written; getrunken = drunk; gesprochen = spoken; geschlafen = slept; telefonieren = to phone; spielen = to play",
      practice: `I bought a book. | Ich habe ein Buch ___. | gekauft / gekaufen / kaufte | Regular: [[ge-…-t]].
        She worked yesterday. | Sie ___ gestern gearbeitet. | hat / ist / habt | [[haben]] with “she”: [[hat]].
        What did you do? | Was hast du ___? | gemacht / machen / gemachen | Regular: [[gemacht]].
        We have already eaten. | Wir haben schon ___. | gegessen / geesst / essen | Irregular: [[gegessen]].
        I saw Tom. | Ich ___. | habe Tom gesehen / habe gesehen Tom / gesehen habe Tom | The past participle goes to the very end.
        The children played. | Die Kinder haben ___. | gespielt / gespielen / spielt | Regular: [[ge-…-t]].
        I paid. | Ich habe ___. | bezahlt / gebezahlt / bezahlen | No [[ge]] after [[be-]].
        She called. | Sie hat ___. | angerufen / geanrufen / anruft | [[ge]] goes in the middle: [[an-ge-rufen]].
        What does this mean? | Ich habe viel geschlafen. | I slept a lot. / I have to sleep a lot. / I sleep a lot. | [[haben]] and [[ge-]]: past.` },
    { id: "perfektsein", t: 3, name: "I went, I stayed", short: "The past with [[sein]]", sheet: "tenses", purpose: "A small group uses “to be” instead of “to have”.", rule: "If you get from A to B, or something changes, use [[sein]]: [[Ich bin gegangen]].",
      table: table("", "[[Ich {V:bin} gegangen.]]|I went. ; [[Ich {V:bin} gefahren.]]|I went (by car, train).", "[[Ich {V:bin} gekommen.]]|I came. ; [[Ich {V:bin} geflogen.]]|I flew.", "[[Ich {V:bin} aufgestanden.]]|I got up. ; [[Ich {V:bin} eingeschlafen.]]|I fell asleep.", "[[Ich {V:bin} geblieben.]]|I stayed. ; [[Ich {V:bin} gewesen.]]|I was."),
      examples: `Anna {V:ist} nach Berlin {V:gefahren}. = Anna went to Berlin.
        Wann {V:bist} du {V:gekommen}? = When did you come?
        Wir {V:sind} zu Hause {V:geblieben}. = We stayed at home.`,
      note: "Verbs of going take [[sein]]: [[gehen, fahren, laufen, fliegen, schwimmen]]. Two verbs belong to the group although nothing moves: [[bleiben]] (to stay) and [[sein]] (to be).",
      more: ["But [[tanzen]] takes [[haben]]: [[Ich habe getanzt]] (I danced).", "Also with [[sein]]: [[passieren]] (to happen) and [[werden]] (to become): [[Was ist passiert?]] (What happened?)"],
      words: "gegangen = gone; gefahren = gone (by car, train); gekommen = come; geblieben = stayed; angekommen = arrived; fliegen, geflogen = to fly, flown; aufgestanden = got up; laufen, gelaufen = to walk, to run; passieren = to happen; bleiben = to stay",
      practice: `Tom went home. | Tom ___ nach Hause gegangen. | ist / hat / sind | From A to B: [[sein]].
        I stayed here. | Ich ___ hier geblieben. | bin / habe / ist | [[bleiben]] takes [[sein]].
        We went to Berlin by car. | Wir ___ nach Berlin gefahren. | sind / haben / seid | From A to B: [[sein]].
        She bought bread. | Sie ___ Brot gekauft. | hat / ist / sind | Nothing moves from A to B: [[haben]].
        When did you get up? | Wann ___ du aufgestanden? | bist / hast / ist | Something changes: [[sein]].
        What happened? | Was ___ passiert? | ist / hat / wird | [[passieren]] takes [[sein]].
        The train has arrived. | Der Zug ist ___. | angekommen / geankommen / ankommen | [[ge]] goes in the middle: [[an-ge-kommen]].
        They danced. | Sie ___ getanzt. | haben / sind / hat | [[tanzen]] takes [[haben]].
        Did you fly? | Bist du ___? | geflogen / gefliegt / fliegen | Irregular: [[geflogen]].` },
    { id: "war", t: 3, name: "I was, I had", short: "[[war, hatte, konnte]]", sheet: "tenses", purpose: "For a few verbs there is a shorter past.", rule: "With [[sein, haben]] and the verbs like [[können]] people mostly use the short past, in speech too.",
      table: styledTable("tight", " ; [[sein]] ; [[haben]] ; [[können]]", "[[ich, er, sie]] ; [[war]] ; [[hatte]] ; [[konnte]]", "[[du]] ; [[war{V:st}]] ; [[hatte{V:st}]] ; [[konnte{V:st}]]", "[[wir, sie, Sie]] ; [[war{V:en}]] ; [[hatte{V:n}]] ; [[konnte{V:n}]]", "[[ihr]] ; [[war{V:t}]] ; [[hatte{V:t}]] ; [[konnte{V:t}]]"),
      examples: `Ich {V:war} müde. = I was tired.
        Wir {V:hatten} keine Zeit. = We had no time.
        Er {V:konnte} nicht kommen. = He couldn’t come.`,
      note: "The others of that group: [[ich musste, wollte, durfte, sollte]].",
      more: ["All verbs have this form, but for most of them you meet it in books and news: [[machte]] (did), [[ging]] (went), [[kam]] (came), [[sagte]] (said).", "Speaking or writing, the meaning is the same: [[ich ging]] and [[ich bin gegangen]] are both “I went”."],
      words: "ich war = I was; ich hatte = I had; ich konnte = I could; ich musste = I had to; ich wollte = I wanted; krank = ill; klein = small; es gab = there was, there were",
      practice: `I was at home. | Ich ___ zu Hause. | war / bin / hatte | The past of [[ich bin]]: [[ich war]].
        We were tired. | Wir ___ müde. | waren / war / wart | “we”: [[waren]].
        She had a dog. | Sie ___ einen Hund. | hatte / hat / hatten | The past of [[sie hat]]: [[sie hatte]].
        Were you ill? | ___ du krank? | Warst / Bist / Wart | [[du]] ends in [[-st]]: [[warst]].
        I couldn’t sleep. | Ich ___ nicht schlafen. | konnte / kann / könne | The past of [[ich kann]]: [[ich konnte]].
        They had no money. | Sie ___ kein Geld. | hatten / haben / hattet | “they”: [[hatten]].
        He had to work. | Er ___ arbeiten. | musste / muss / müsste | The past of [[er muss]]: [[er musste]].
        You (all) were small. | Ihr ___ klein. | wart / waren / warst | [[ihr]] ends in [[-t]]: [[wart]].
        What does this mean? | Er wollte gehen. | He wanted to go. / He would go. / He wants to go. | [[wollte]] is the past of [[will]].` },
    { id: "werden", t: 3, name: "Tomorrow", short: "The present, or [[werden]]", sheet: "tenses", purpose: "Plans, promises and guesses.", rule: "If it is clear that you mean the future, the present is enough: [[Ich komme morgen]]. For promises and predictions take [[werden]], with the second verb at the end.",
      table: persons(["werde", "w{V:i}rst", "w{V:i}rd", "werden", "werdet", "werden"]) + sentence("Ich ; V:werde|will ; dich ; V:anrufen|call"),
      examples: `Morgen {V:fahre} ich nach Berlin. = Tomorrow I’m going to Berlin.
        Ich {V:werde} das nie {V:verstehen}. = I will never understand that.
        Es {V:wird} regnen. = It will rain.`,
      note: "[[ich will]] is never the future, it is “I want”. On its own, [[werden]] is “to become, to get”: [[Es wird kalt]] (it’s getting cold), [[Sie wird Ärztin]] (she’s going to be a doctor).",
      more: ["With [[wohl]] it is a guess: [[Er wird wohl zu Hause sein]] (he’s probably at home)."],
      words: "ich werde = I will; regnen = to rain; bald = soon; nächste Woche = next week; später = later; warten = to wait; das Wetter = weather",
      practice: `Tomorrow I’m going to Berlin. | Morgen ___ ich nach Berlin. | fahre / will / werde | With a time word the present is enough.
        It will rain. | Es ___ regnen. | wird / will / werdet | [[werden]] with “it”: [[wird]].
        I will never understand that. | Ich ___ das nie verstehen. | werde / will / wird | “I will” is [[ich werde]].
        You will see. | Du ___ sehen. | wirst / willst / werdest | [[werden]] with [[du]]: [[wirst]].
        We will wait. | Wir ___. | werden warten / wollen warten / werden zu warten | [[werden]] and the basic form, without “to”.
        It’s getting cold. | Es ___ kalt. | wird / ist / will | On its own [[werden]] is “to get”.
        She’s coming later. | Sie ___ später. | kommt / will kommen / kam | With a time word the present is enough.
        You (all) will be tired. | Ihr werdet müde ___. | sein / seid / zu sein | At the end the basic form: [[sein]].
        What does this mean? | Ich will warten. | I want to wait. / I will wait. / I’m waiting. | [[ich will]] is “I want”.` },
    { id: "mix5", t: 3, review: ["perfekt", "perfektsein", "war", "werden"] },
    { id: "weil", t: 4, name: "Because I’m tired", short: "The verb goes to the end", sheet: "linking", purpose: "Give reasons and join two thoughts.", rule: "After [[weil, dass, wenn, ob]] the verb goes to the very end of its part.",
      table: sentence("Ich schlafe, ; weil|because ; ich ; müde ; V:bin|am") + sentence("Wenn|if, when ; es ; V:regnet,|rains ; V:bleibe|stay ; ich ; hier"),
      examples: `Ich lerne Deutsch, weil ich in Berlin {V:wohne}. = I’m learning German because I live in Berlin.
        Ich weiß, dass er krank {V:ist}. = I know that he’s ill.
        Wenn du Zeit {V:hast}, komm mit! = If you have time, come along!`,
      note: "If this part comes first, it counts as block one, and the main verb follows directly after the comma: [[Wenn es regnet, {V:bleibe} ich hier]]. With two verbs, the one with the ending goes last: [[weil ich arbeiten {V:muss}]].",
      more: ["After [[denn]], another “because”, nothing moves: [[denn ich bin müde]].", "There is always a comma.", "[[ob]] is “if” in the sense of “whether”."],
      words: "weil = because; dass = that; wenn = if, when; ob = whether; glauben = to believe, to think; hoffen = to hope; obwohl = although; draußen = outside",
      practice: `because I’m tired | weil ich ___ | müde bin / bin müde / müde ist | After [[weil]] the verb goes to the end.
        I know that she’s here. | Ich weiß, dass sie ___. | hier ist / ist hier / hier sein | After [[dass]] the verb goes to the end.
        If it rains, I’ll stay here. | Wenn es regnet, ___ hier. | bleibe ich / ich bleibe / bleiben ich | The first part is block one, then the verb.
        because he has to work | weil er ___ | arbeiten muss / muss arbeiten / arbeitet muss | The verb with the ending goes last.
        I don’t know whether he’s coming. | Ich weiß nicht, ___ er kommt. | ob / wenn / dass | “whether” is [[ob]].
        I hope that you have time. | Ich hoffe, ___ du Zeit hast. | dass / das / weil | “that” joining two parts is [[dass]], with double s.
        because it’s cold | ___ es kalt ist | weil / dass / warum | “because” with the verb at the end is [[weil]].
        Although it’s cold, he’s outside. | Obwohl es kalt ist, ___ draußen. | ist er / er ist / er sein | The first part is block one, then the verb.
        because she went home | weil sie nach Hause gegangen ___ | ist / hat / sein | [[gehen]] takes [[sein]], and [[ist]] goes last.` },
    { id: "adjektiv", t: 4, name: "A red ball, the red ball", short: "Endings on the adjective", sheet: "adjectives", purpose: "Someone has to show the gender: the article or the adjective.", rule: "After [[der, die, das]] add [[-e]]. After [[ein]] the adjective shows the gender itself: [[-er, -e, -es]].",
      table: table("m:masculine ; f:feminine ; n:neuter", "[[der rot{V:e} Ball]] ; [[die rot{V:e} Lampe]] ; [[das rot{V:e} Auto]]", "[[ein rot{m:er} Ball]] ; [[eine rot{f:e} Lampe]] ; [[ein rot{n:es} Auto]]") + table("", "[[Ich sehe den rot{A:en} Ball, einen rot{A:en} Ball.]]", "[[mit dem rot{D:en} Ball, mit einem rot{D:en} Ball]]"),
      examples: `Das ist ein gut{m:er} Film. = That’s a good film.
        Die klein{V:e} Katze schläft. = The little cat is sleeping.
        Ich kaufe einen neu{A:en} Tisch. = I’m buying a new table.`,
      note: "After [[sein]] there is no ending at all: [[Der Ball ist rot]]. As soon as the article has changed ([[den, dem, der]] in the dative, all plurals with [[die]]), the adjective simply takes [[-en]]: [[die roten Bälle, mit der roten Lampe]].",
      more: ["Without an article it shows the ending of the article: [[kalt{n:es} Wasser, gut{m:er} Wein]].", "If you get an ending wrong, people still understand you."],
      words: "rot = red; der Ball = ball; der Film = film; groß = big, tall; schön = beautiful; der Wein = wine; das Kleid = dress; das Wort = word",
      practice: `the red ball | der ___ Ball | rote / roter / rot | After [[der]]: [[-e]].
        a red ball | ein ___ Ball | roter / rote / rotes | [[ein]] doesn’t show the gender, so: [[-er]].
        a new car | ein ___ Auto | neues / neuer / neue | Neuter after [[ein]]: [[-es]].
        a beautiful city | eine ___ Stadt | schöne / schöner / schönes | Feminine after [[eine]]: [[-e]].
        The house is small. | Das Haus ist ___. | klein / kleines / kleine | After [[sein]]: no ending.
        I’m looking for a new table. | Ich suche einen ___ Tisch. | neuen / neuer / neue | After [[einen]]: [[-en]].
        the new books | die ___ Bücher | neuen / neue / neuer | Plural after [[die]]: [[-en]].
        the little child | das ___ Kind | kleine / kleines / kleiner | After [[das]]: [[-e]].
        with the old car | mit dem ___ Auto | alten / alte / altes | After [[dem]]: [[-en]].` },
    { id: "komparativ", t: 4, name: "Bigger than", short: "[[-er als, am …-sten]]", sheet: "adjectives", purpose: "Compare things and people.", rule: "Add [[-er]], also to long words. “Than” is [[als]]. “The most” is [[am …-sten]].",
      table: table(" ; -er ; most", "[[klein]]|small ; [[klein{V:er}]] ; [[am klein{V:sten}]]", "[[alt]]|old ; [[{V:ä}lt{V:er}]] ; [[am {V:ä}lt{V:esten}]]", "[[teuer]]|expensive ; [[teur{V:er}]] ; [[am teuer{V:sten}]]", "[[gut]]|good ; [[besser]] ; [[am besten]]", "[[viel]]|a lot ; [[mehr]] ; [[am meisten]]"),
      examples: `Berlin ist gr{V:ö}ß{V:er} als Bonn. = Berlin is bigger than Bonn.
        Tom ist so alt {V:wie} ich. = Tom is as old as me.
        Das ist der best{V:e} Film. = That’s the best film.`,
      note: "Also learn [[gern, lieber, am liebsten]]: [[Am liebsten trinke ich Tee]] (I like tea best).",
      formsHint: "Short words often get two dots:",
      forms: table("", "[[älter]]|[[alt]] ; [[größer]]|[[groß]] ; [[jünger]]|[[jung]] ; [[wärmer]]|[[warm]]"),
      more: ["“As … as” is [[so … wie]]. “Older than me” is [[älter als ich]], not [[mich]], because “I am old” too.", "Before a noun “the most” is [[der, die, das …-ste]]: [[der beste Film]].", "There is no “more expensive” with two words: never [[mehr teuer]]."],
      words: "teuer = expensive; billig = cheap; jung = young; schnell = fast; als = than; so … wie = as … as; besser = better; mehr = more; der Winter = winter",
      practice: `Tom is smaller than Anna. | Tom ist ___ als Anna. | kleiner / mehr klein / kleinste | Just add [[-er]].
        The car is more expensive. | Das Auto ist ___. | teurer / mehr teuer / teuerste | [[-er]] also with long words.
        older than me | älter ___ ich | als / wie / dann | “than” is [[als]].
        as old as me | so alt ___ ich | wie / als / so | “as … as” is [[so … wie]].
        She speaks better. | Sie spricht ___. | besser / guter / mehr gut | [[gut, besser, am besten]].
        Anna is the youngest. | Anna ist am ___. | jüngsten / jünger / jungste | [[am …-sten]], and [[jung]] gets two dots.
        He eats more than me. | Er isst mehr als ___. | ich / mich / mir | After [[als]]: [[ich]], because “I eat”.
        Today is warmer. | Heute ist es ___. | wärmer / warmer / mehr warm | [[warm]] gets two dots: [[wärmer]].
        I like tea best. | Ich trinke ___ Tee. | am liebsten / am besten / lieber | [[gern, lieber, am liebsten]].` },
    { id: "befehl", t: 4, name: "Come! Wait!", short: "Telling people what to do", sheet: "verbs", purpose: "Requests, tips and directions.", rule: "To a friend, use the [[du]] form without [[-st]]. To more people, the [[ihr]] form. Formally, the verb and [[Sie]].",
      table: table("to a friend ; to friends ; formal", "[[Komm!]] ; [[Komm{V:t}!]] ; [[Komm{V:en Sie}!]]", "[[Warte!]] ; [[Wart{V:et}!]] ; [[Wart{V:en Sie}!]]", "[[Nimm!]] ; [[Nehm{V:t}!]] ; [[Nehm{V:en Sie}!]]"),
      examples: `{V:Komm} bitte her! = Come here, please! (to a friend)
        {V:Warten} Sie hier. = Wait here. (formal)
        {V:Ruf} mich an! = Call me! (to a friend)`,
      note: "A changed e stays changed: [[du nimmst, nimm! du liest, lies!]] “Don’t” is just [[nicht]] or [[kein]]: [[Warte nicht!]]",
      formsHint: "[[sein]] is special. “Be quiet!” is:",
      forms: table("", "[[Sei leise!]]|to a friend ; [[Seid leise!]]|to friends ; [[Seien Sie leise!]]|formal"),
      more: ["But the two dots go: [[du fährst, fahr!]]", "“Let’s go” is [[Gehen wir!]]", "With [[bitte]] it sounds friendlier, and [[mal]] makes it softer: [[Komm mal her!]]"],
      words: "bitte = please; her = here (towards me); leise = quiet; langsam = slow, slowly; das Fenster = window; öffnen = to open; schließen = to close; links = left; rechts = right",
      practice: `Come! (to a friend) | ___! | Komm / Kommst / Kommen | The [[du]] form without [[-st]].
        Wait! (to friends) | ___! | Wartet / Warte / Warten | To more people: the [[ihr]] form.
        Take the bus! (to a friend) | ___ den Bus! | Nimm / Nehm / Nimmst | [[du nimmst]] without [[-st]].
        Please wait. (formal) | Bitte warten ___. | Sie / du / ihr | Formally [[Sie]] stays.
        Be quiet! (to a friend) | ___ leise! | Sei / Bist / Seid | [[sein]] is special: [[sei]].
        Don’t go! (to a friend) | Geh ___! | nicht / kein / nie nicht | “don’t” is just [[nicht]].
        Open the window! (to friends) | ___ das Fenster! | Öffnet / Öffne / Öffnest | To more people: the [[ihr]] form.
        Call me! (to a friend) | Ruf mich ___! | an / auf / – | [[anrufen]] splits: [[an]] goes to the end.
        Read the book! (to a friend) | ___ das Buch! | Lies / Les / Liest | [[du liest]]: the ie stays, the -t goes.` },
    { id: "mix6", t: 4, review: ["numbers", "weil", "adjektiv", "komparativ", "befehl"] },
    { id: "sich", t: 4, name: "I’m looking forward to it", short: "Verbs with [[sich]]", sheet: "pronouns", purpose: "Many everyday verbs need a “myself”.", rule: "The small word fits the person: [[ich freue mich, du freust dich, er freut sich]].",
      table: persons(["freue {V:mich}", "freust {V:dich}", "freut {V:sich}", "freuen {V:uns}", "freut {V:euch}", "freuen {V:sich}"]),
      examples: `Ich freue {V:mich}. = I’m glad.
        Er zieht {V:sich} an. = He’s getting dressed.
        Setzen Sie {V:sich}, bitte. = Please sit down. (formal)`,
      note: "English mostly drops “myself”, German keeps it: [[sich waschen]] (to wash), [[sich treffen]] (to meet), [[sich erinnern]] (to remember). If there is also a thing, the person stands in the dative: [[Ich wasche {D:mir} die Hände]] (I wash my hands).",
      more: ["Many come with a fixed preposition: [[sich freuen auf]] (to look forward to), [[sich interessieren für]] (to be interested in)."],
      words: "sich freuen = to be glad; sich freuen auf = to look forward to; sich waschen, er wäscht sich = to wash; sich setzen = to sit down; sich anziehen = to get dressed; sich treffen = to meet; sich erinnern = to remember; die Hand, die Hände = hand, hands; das Wochenende = weekend",
      practice: `I’m glad. | Ich freue ___. | mich / mir / sich | [[ich]] goes with [[mich]].
        She’s washing herself. | Sie wäscht ___. | sich / sie / ihr | “she” goes with [[sich]].
        We’re meeting tomorrow. | Wir treffen ___ morgen. | uns / sich / wir | [[wir]] goes with [[uns]].
        Do you remember? | Erinnerst du ___? | dich / dir / sich | [[du]] goes with [[dich]].
        Please sit down. (formal) | Setzen Sie ___, bitte. | sich / Sie / Ihnen | [[Sie]] goes with [[sich]].
        They’re getting dressed. | Sie ziehen ___ an. | sich / sie / ihnen | “they” goes with [[sich]].
        I wash my hands. | Ich wasche ___ die Hände. | mir / mich / mein | There is also a thing: dative, [[mir]].
        I’m looking forward to the weekend. | Ich freue mich ___ das Wochenende. | auf / für / zu | A fixed pair: [[sich freuen auf]].
        Are you (all) glad? | Freut ihr ___? | euch / sich / ihr | [[ihr]] goes with [[euch]].` },
    { id: "relativ", t: 4, name: "The man who …", short: "[[der, die, das]] as “who”", sheet: "linking", purpose: "Turn two sentences into one.", rule: "“Who, which, that” is mostly just [[der, die, das]]. The verb goes to the end.",
      table: sentence("der Mann, ; V:der|who ; hier ; V:arbeitet|works") + sentence("das Buch, ; V:das|that ; ich ; V:lese|am reading"),
      examples: `die Frau, {V:die} hier wohnt = the woman who lives here
        der Film, {V:den} ich mag = the film (that) I like
        die Freundin, mit {V:der} ich spreche = the friend I’m talking to`,
      note: "Gender comes from the word before, the case from the job in the new part: [[der Mann, {A:den} ich sehe]] (I see him), [[der Mann, {D:dem} ich helfe]] (I help him).",
      more: ["English can drop the word, German never does. A preposition goes in front, never to the end: [[der Mann, auf den ich warte]] (the man I’m waiting for).", "Here only the dative plural differs from the article: [[die Kinder, {D:denen} ich helfe]]."],
      words: "warten auf = to wait for; der Nachbar = neighbour; das Restaurant = restaurant; die Leute = people",
      practice: `the woman who lives here | die Frau, ___ hier wohnt | die / der / wer | [[die Frau]]: feminine, so [[die]].
        the man who works here | der Mann, ___ hier arbeitet | der / den / wer | He does the working: [[der]].
        the man I see | der Mann, ___ ich sehe | den / der / dem | I see him: accusative, [[den]].
        the child who’s sleeping | das Kind, das ___ | schläft / schlafen / es schläft | The verb goes to the end.
        the book I’m reading | das Buch, ___ ich lese | das / was / dass | [[das Buch]]: neuter, so [[das]] with one s.
        the woman I’m helping | die Frau, ___ ich helfe | der / die / dem | [[helfen]] takes the dative: [[der]].
        the friend (man) I’m talking to | der Freund, mit ___ ich spreche | dem / der / den | After [[mit]]: dative.
        the people who live here | die Leute, die hier ___ | wohnen / wohnt / sie wohnen | The verb goes to the end, plural.
        the film I like | der Film, ___ ich mag | den / der / das | I like it: accusative, [[den]].` },
    { id: "wuerde", t: 4, name: "If I had time", short: "[[hätte, wäre, würde]]", sheet: "subjunctive", purpose: "Wishes, dreams and polite requests.", rule: "“Had” is [[hätte]], “were” is [[wäre]]. [[können]] and [[sollen]] have [[könnte]] and [[sollte]]. For most other verbs take [[würde]] and the basic form at the end.",
      table: styledTable("tight", " ; [[haben]] ; [[sein]] ; [[würde]]", "[[ich, er, sie]] ; [[hätte]] ; [[wäre]] ; [[würde]]", "[[du]] ; [[hätte{V:st}]] ; [[wär{V:st}]] ; [[würde{V:st}]]", "[[wir, sie, Sie]] ; [[hätte{V:n}]] ; [[wäre{V:n}]] ; [[würde{V:n}]]", "[[ihr]] ; [[hätte{V:t}]] ; [[wär{V:t}]] ; [[würde{V:t}]]"),
      examples: `Wenn ich Zeit {V:hätte}, {V:würde} ich kommen. = If I had time, I would come.
        Ich {V:hätte} gern einen Kaffee. = I would like a coffee.
        {V:Könnten} Sie mir helfen? = Could you help me? (formal)`,
      note: "Both halves take the dream form: [[Wenn ich reich wäre, würde ich nicht arbeiten]].",
      more: ["Two dots make the dream: [[hatte]] (had, really) and [[hätte]] (would have, had only in thought), [[war]] and [[wäre]], [[konnte]] and [[könnte]].", "[[ich hätte gern]] is the polite way to order, [[könnten Sie]] the polite way to ask.", "“Should” is [[solltest]]: [[Du solltest schlafen]]."],
      words: "ich hätte gern = I would like (to have); ich wäre = I would be; ich würde = I would; könnten Sie = could you (formal); du solltest = you should; reich = rich; die Rechnung = bill; an deiner Stelle = in your place",
      practice: `If I had time … | Wenn ich Zeit ___ … | hätte / hatte / habe | Only in thought: two dots, [[hätte]].
        If I were rich … | Wenn ich reich ___ … | wäre / war / würde | Only in thought: [[wäre]].
        I would come. | Ich ___ kommen. | würde / werde / wurde | “would” is [[würde]].
        I would like a coffee. | Ich ___ gern einen Kaffee. | hätte / hatte / habe | The polite way to order: [[hätte gern]].
        Could you help me? (formal) | ___ Sie mir helfen? | Könnten / Konnten / Können | “could” as a polite request: two dots.
        You should sleep. | Du ___ schlafen. | solltest / musst / sollst | Advice: [[solltest]].
        We would buy a house. | Wir würden ein Haus ___. | kaufen / gekauft / zu kaufen | [[würden]] and the basic form.
        That would be good. | Das ___ gut. | wäre / hätte / wird | “would be” is [[wäre]].
        What does this mean? | Ich hatte Zeit. | I had time. / I would have time. / If I had time. | No dots, so it really was like that.` },
    { id: "mix7", t: 4, review: ["time", "komparativ", "sich", "relativ", "wuerde"] },
  ].map(station),
  // verb, stem (empty = highlight nothing), then six forms: present, short past; helper verb, past participle; forms of würde, hätte ... where they are usual
  forms: [
    ["wohnen", "wohn", "wohne wohnst wohnt wohnen wohnt wohnen", "wohnte wohntest wohnte wohnten wohntet wohnten", "haben", "gewohnt"],
    ["arbeiten", "arbeit", "arbeite arbeitest arbeitet arbeiten arbeitet arbeiten", "arbeitete arbeitetest arbeitete arbeiteten arbeitetet arbeiteten", "haben", "gearbeitet"],
    ["sein", "", "bin bist ist sind seid sind", "war warst war waren wart waren", "sein", "gewesen", "wäre wärst wäre wären wärt wären"],
    ["haben", "", "habe hast hat haben habt haben", "hatte hattest hatte hatten hattet hatten", "haben", "gehabt", "hätte hättest hätte hätten hättet hätten"],
    ["werden", "", "werde wirst wird werden werdet werden", "wurde wurdest wurde wurden wurdet wurden", "sein", "geworden", "würde würdest würde würden würdet würden"],
    ["gehen", "", "gehe gehst geht gehen geht gehen", "ging gingst ging gingen gingt gingen", "sein", "gegangen"],
    ["fahren", "", "fahre fährst fährt fahren fahrt fahren", "fuhr fuhrst fuhr fuhren fuhrt fuhren", "sein", "gefahren"],
    ["kommen", "", "komme kommst kommt kommen kommt kommen", "kam kamst kam kamen kamt kamen", "sein", "gekommen"],
    ["sprechen", "", "spreche sprichst spricht sprechen sprecht sprechen", "sprach sprachst sprach sprachen spracht sprachen", "haben", "gesprochen"],
    ["sehen", "", "sehe siehst sieht sehen seht sehen", "sah sahst sah sahen saht sahen", "haben", "gesehen"],
    ["geben", "", "gebe gibst gibt geben gebt geben", "gab gabst gab gaben gabt gaben", "haben", "gegeben"],
    ["wissen", "", "weiß weißt weiß wissen wisst wissen", "wusste wusstest wusste wussten wusstet wussten", "haben", "gewusst", "wüsste wüsstest wüsste wüssten wüsstet wüssten"],
  ],
  falseFriends: ["[[bekommen]] ; to get ; to become", "[[das Gift]] ; poison ; gift", "[[also]] ; so, therefore ; also", "[[aktuell]] ; current ; actual", "[[eventuell]] ; possibly ; eventually", "[[der Chef]] ; boss ; chef", "[[das Gymnasium]] ; grammar school ; gym", "[[das Handy]] ; mobile phone ; handy", "[[wer]] ; who ; where", "[[der Rat]] ; advice ; rat", "[[bald]] ; soon ; bald", "[[sensibel]] ; sensitive ; sensible"],
  literal: ["[[Heute ich arbeite.]] ; [[Heute {V:arbeite ich}.]]", "[[Tust du wohnen hier?]] ; [[{V:Wohnst du} hier?]]", "[[Ich bin hungrig für Kuchen.]] ; [[Ich habe {V:Hunger auf} Kuchen.]]", "[[Ich bin kalt.]] ; [[{V:Mir} ist kalt.]]", "[[Ich mag lesen Bücher.]] ; [[Ich {V:lese gern} Bücher.]]", "[[Ich muss zu gehen.]] ; [[Ich muss {V:gehen}.]]", "[[Ich habe gegangen.]] ; [[Ich {V:bin} gegangen.]]", "[[Ich helfe dich.]] ; [[Ich helfe {V:dir}.]]", "[[weil ich bin müde]] ; [[weil ich müde {V:bin}]]", "[[mehr teuer]] ; [[teur{V:er}]]", "[[auf Montag]] ; [[{V:am} Montag]]", "[[Anna’s Auto]] ; [[Anna{V:s} Auto]]"],
  // forms for the tenses sheet: German with “ich”, then English
  tenseVerbs: [
    ["machen", "mache", "habe gemacht", "machte", "hatte gemacht", "werde machen", "würde machen", "to do", "I do, I’m doing", "I did, I have done", "I did", "I had done", "I will do", "I would do"],
    ["gehen", "gehe", "bin gegangen", "ging", "war gegangen", "werde gehen", "würde gehen", "to go", "I go, I’m going", "I went, I have gone", "I went", "I had gone", "I will go", "I would go"],
    ["anrufen", "rufe an", "habe angerufen", "rief an", "hatte angerufen", "werde anrufen", "würde anrufen", "to call", "I call, I’m calling", "I called, I have called", "I called", "I had called", "I will call", "I would call"],
  ],
  sheets: ({ G, A, sheet, chips, hint, sentences, list, grid, byPerson, text, foreign, timeline, table, styledTable, sentence, change, lines, pair, verbs, listen }) => {
    const h = t => `<h2>${t}</h2>`, wordList = s => list(...lines(s).map(pair)), sentenceList = s => sentences(...lines(s).map(pair)), t = (...x) => text(x.join(""));
    const tense = (name, when, drawing, sentence, en) => `<div class="case"><i class="A"></i><div><h3>${name}</h3><p>${when}</p>${text(timeline(drawing))}<p class="sample">${foreign(sentence)}</p><p class="quiet">${en}</p></div></div>`;
    const fall = (c, name, purpose, sentence, en) => `<div class="case"><i class="${c}"></i><div><h3>${name}</h3><p>${purpose}</p><p class="sample">${foreign(sentence)}</p><p class="quiet">${en}</p></div></div>`;
    const soundTable = s => `<table class="words">${verbs(s).map(([w, l, d]) => `<tr><td>${foreign(w)}<small>${d}</small></td><td><b>${l}</b></td><td>${listen(w)}</td></tr>`).join("")}</table>`;
    const finish = s => s.split("\n").map(z => z.split(" ; ").map(x => x.trim() ? `[[${x.trim()}]]` : " ").join(" ; "));
    const three = s => t(styledTable("tight", "to … ; ; past ; perfect", ...verbs(s).map(([a, b, c, d]) => `${d} ; [[${a}]] ; [[${b}]] ; [[${c}]]`)));
    const HELPERS = { haben: ["habe", "hast", "hat", "haben", "habt", "haben"], sein: ["bin", "bist", "ist", "sind", "seid", "sind"] }, WERDE = ["werde", "wirst", "wird", "werden", "werdet", "werden"], WUERDE = ["würde", "würdest", "würde", "würden", "würdet", "würden"];
    return {
      wordOrder: ["Word order", () => sheet(h("The verb comes second"), t(sentence("Ich|who ; V:lese|verb ; heute|when ; ein Buch|what"), sentence("Heute|when ; V:lese|verb ; ich|who ; ein Buch|what"), sentence("Das Buch|what ; V:lese|verb ; ich|who ; heute|when")), hint("One block may stand in front of the verb, any one. The person then moves behind the verb. What comes first gets the attention."))
        + sheet(h("Two verbs hold the sentence like a bracket"), t(sentence("Ich ; V:muss ; heute ; lange ; V:arbeiten"), sentence("Ich ; V:habe ; gestern ; viel ; V:gelesen"), sentence("Ich ; V:rufe ; dich ; morgen ; V:an"), sentence("Ich ; V:werde ; dir ; bald ; V:schreiben")), hint("The verb with the ending is in second place, the other part at the very end. Everything else goes in between. Listen to the end: the meaning often only comes there."))
        + sheet(h("Three places for the verb"), t(styledTable("row-heads", "", "second ; [[Du {V:kommst} heute.]]|statement", "first ; [[{V:Kommst} du heute?]]|yes/no question, request", "last ; [[…, weil du heute {V:kommst}.]]|after [[weil, dass, wenn]] …")))
        + sheet(h("What goes in the middle?"), t(sentence("Ich ; V:fahre ; morgen|when ; mit dem Bus|how ; nach Bonn|where")), hint("When, how, where is a good order to start with.", "Short words like [[mich, dir, es]] come right after the verb: [[Ich gebe dir morgen das Buch]].", "With two nouns, first to whom, then what: [[Ich gebe dem Kind das Buch]]. With two short words, first what, then to whom: [[Ich gebe es ihm]]."))
        + sheet(h("Verbs that split"), wordList(`{V:auf}stehen, ich stehe {V:auf} = to get up
          {V:an}fangen, ich fange {V:an} = to begin
          {V:auf}hören, ich höre {V:auf} = to stop
          {V:mit}nehmen, ich nehme {V:mit} = to take along
          {V:aus}sehen, ich sehe {V:aus} = to look (tired, good)
          {V:ein}steigen, ich steige {V:ein} = to get on
          {V:aus}steigen, ich steige {V:aus} = to get off
          {V:zurück}kommen, ich komme {V:zurück} = to come back
          {V:statt}finden, es findet {V:statt} = to take place`), hint("Never split: [[be-, ver-, er-, ent-, ge-, zer-]], as in [[bekommen, verstehen, erklären]] (to explain)."))],
      questions: ["Questions and no", () => sheet(h("Question words"), wordList(`wer, wen, wem = who, whom, to whom
          was = what
          wo, wohin, woher = where, where to, where from
          wann = when
          warum = why
          wie = how
          wie viel, wie viele = how much, how many
          wie lange, wie oft = how long, how often
          welcher, welche, welches = which`), sentenceList(`{V:Wie} heißt du? = What’s your name?
          {V:Was für} ein Auto hast du? = What kind of car do you have?
          {V:Mit wem} sprichst du? = Who are you talking to?`), hint("For things, [[wo]] joins up with the preposition: [[womit]] (with what), [[worauf wartest du?]] (what are you waiting for?)"))
        + sheet(h("nicht or kein?"), t(table("kein ; nicht", "[[Ich habe {V:kein} Auto.]]|“a” or no article ; [[Das ist {V:nicht} mein Auto.]]|with “my” or “the”", "[[Ich habe {V:keine} Zeit.]] ; [[Ich komme {V:nicht}.]]|verb", " ; [[Das ist {V:nicht} gut.]]|quality")), hint("[[nicht]] goes before a quality, a place or the part it denies, otherwise towards the end. The second verb still comes after it: [[Ich kann heute nicht kommen]]."))
        + sheet(h("Other ways to say no"), wordList(`nichts = nothing
          niemand = nobody
          nie = never
          nirgends = nowhere
          nicht mehr = no longer, not any more
          noch nicht = not yet
          weder … noch = neither … nor
          nur = only`))
        + sheet(h("Yes, no, doch"), sentenceList(`Hast du Zeit? {V:Ja.} = Do you have time? Yes.
          Hast du keine Zeit? {V:Doch!} = Don’t you have time? Yes, I do!
          Hast du keine Zeit? {V:Nein.} = Don’t you have time? No.
          Ich {V:auch}. = Me too.
          Ich {V:auch nicht}. = Me neither.`)) + sheet(h("Isn’t it?"), sentenceList(`Das ist schön, {V:oder}? = That’s nice, isn’t it?
          Du kommst, {V:nicht wahr}? = You’re coming, aren’t you?`), hint("One little word fits every sentence, whatever the verb."))],
      linking: ["Joining sentences", () => sheet(h("Nothing moves"), wordList(`und, oder, aber = and, or, but
          denn = because
          sondern = but (after a “not”)`), sentenceList(`Ich bleibe hier, {V:denn} ich bin müde. = I’m staying here because I’m tired.
          Nicht heute, {V:sondern} morgen. = Not today but tomorrow.`))
        + sheet(h("The verb goes to the end"), wordList(`weil, da = because, since
          dass = that
          wenn = if, when, whenever
          als = when (once, in the past)
          ob = whether, if
          obwohl = although
          damit = so that
          während = while
          bevor, nachdem = before, after
          bis, seit = until, since`), sentenceList(`Ich warte, {V:bis} du {V:kommst}. = I’ll wait until you come.
          {V:Als} ich klein {V:war}, wohnte ich in Bonn. = When I was little, I lived in Bonn.`), hint("[[als]] for one time in the past, [[wenn]] for everything else: now, later, again and again. [[wann]] only asks for the time."))
        + sheet(h("The verb comes right after"), wordList(`deshalb = that’s why
          trotzdem = still, all the same
          dann = then
          sonst = otherwise`), sentenceList(`Ich bin krank, {V:deshalb bleibe} ich hier. = I’m ill, that’s why I’m staying here.`), hint("These words are a block of their own, so the verb follows at once."))
        + sheet(h("Who, which, that"), t(styledTable("row-heads", " ; m:masc. ; f:fem. ; n:neuter ; plural", "who does it ; [[der]] ; [[die]] ; [[das]] ; [[die]]", "whom, what ; [[d{A:en}]] ; [[die]] ; [[das]] ; [[die]]", "to whom ; [[d{D:em}]] ; [[d{D:er}]] ; [[d{D:em}]] ; [[d{D:enen}]]", "whose ; [[d{G:essen}]] ; [[d{G:eren}]] ; [[d{G:essen}]] ; [[d{G:eren}]]")), sentenceList(`der Mann, {V:dessen} Auto hier steht = the man whose car is here
          alles, {V:was} ich weiß = everything (that) I know
          die Stadt, {V:wo} ich wohne = the city where I live`))
        + sheet(h("To do, in order to"), sentenceList(`Ich versuche, dich {V:zu verstehen}. = I’m trying to understand you.
          Ich lerne, {V:um} die Prüfung {V:zu} bestehen. = I’m studying in order to pass the exam.
          Er geht, {V:ohne} etwas {V:zu} sagen. = He leaves without saying anything.`), hint("[[zu]] stands right before the verb at the end. With verbs that split it goes in the middle: [[anzurufen]]. After [[können, müssen, wollen]] there is no [[zu]]."))
        + sheet(h("The passive"), t(styledTable("row-heads", "", "now ; [[Das Haus {V:wird} gebaut.]]|The house is being built.", "past ; [[Das Haus {V:wurde} gebaut.]]|The house was built.", "perfect ; [[Das Haus {V:ist} gebaut {V:worden}.]]|The house has been built.", "with can ; [[Das Haus {V:kann} gebaut {V:werden}.]]|The house can be built.", "finished ; [[Das Haus {V:ist} gebaut.]]|The house is built.")), hint("The passive uses [[werden]], not “to be”. “By” is [[von]]: [[von meinem Vater gebaut]]. People often say [[man]] instead: [[Man spricht hier Deutsch]] (German is spoken here)."))],
      verbs: ["Verb tables", () => { const v = G.forms[A.verb], [inf, stem, pr, pt, helper, p, tr] = v, form = s => stem ? six(stem, s) : s.split(" ");
        const f = [() => form(pr), () => HELPERS[helper].map(x => `${x} {V:${p}}`), () => form(pt), () => WERDE.map(x => `${x} {V:${inf}}`), () => tr ? tr.split(" ") : WUERDE.map(x => `${x} {V:${inf}}`)][A.tense]();
        return sheet(h("Pick a verb and a tense"), chips("verb", G.forms.map(x => `[[${x[0]}]]`)), chips("tense", ["Present", "Perfect", "Short past", "Future", "Would"]), byPerson(f))
        + sheet(h("The endings"), t(styledTable("tight", " ; present ; short past, regular ; short past, irregular", ...finish("ich ; -e ; -te ; –\ndu ; -st ; -test ; -st\ner, sie, es ; -t ; -te ; –\nwir ; -en ; -ten ; -en\nihr ; -t ; -tet ; -t\nsie, Sie ; -en ; -ten ; -en"))), hint("After t and d an e slips in: [[du arbeitest, ihr findet]], also in [[er öffnet, es regnet]]. After s, ß, z the [[du]] form only takes [[-t]]: [[du heißt, du tanzt]]. Verbs in [[-eln]] and [[-ern]] only take [[-n]]: [[wir sammeln]] (we collect)."))
        + sheet(h("New vowel with du and er"), wordList(`essen, du isst, er isst = to eat
          geben, du gibst, er gibt = to give
          helfen, du hilfst, er hilft = to help
          nehmen, du nimmst, er nimmt = to take
          treffen, du triffst, er trifft = to meet
          vergessen, du vergisst, er vergisst = to forget
          lesen, du liest, er liest = to read
          sehen, du siehst, er sieht = to see
          fahren, du fährst, er fährt = to go (by car, train)
          schlafen, du schläfst, er schläft = to sleep
          tragen, du trägst, er trägt = to carry, to wear
          laufen, du läufst, er läuft = to walk, to run`))
        + sheet(h("Telling people what to do"), t(table("to a friend ; to friends ; formal", "[[Komm!]] ; [[Kommt!]] ; [[Kommen Sie!]]", "[[Lies!]] ; [[Lest!]] ; [[Lesen Sie!]]", "[[Fahr!]] ; [[Fahrt!]] ; [[Fahren Sie!]]", "[[Sei leise!]] ; [[Seid leise!]] ; [[Seien Sie leise!]]")), hint("After t and d the form to a friend has an [[-e]]: [[Warte! Arbeite!]] “Let’s go” is [[Gehen wir!]]"))
        + sheet(h("Verbs with sich"), wordList(`sich freuen über = to be glad about
          sich freuen auf = to look forward to
          sich erinnern an = to remember
          sich interessieren für = to be interested in
          sich ärgern über = to be annoyed about
          sich fühlen = to feel
          sich beeilen = to hurry
          sich verabschieden = to say goodbye`)); }],
      tenses: ["The tenses", () => { const [, pr, pf, pt, pq, fu, wu, , e1, e2, e3, e4, e5, e6] = G.tenseVerbs[A.tenseVerb], hv = x => `ich {V:${x}}`; return sheet(h("All tenses of one verb"), chips("tenseVerb", G.tenseVerbs.map(v => v[7])),
        tense("Present", "Now, always, or for some time already. With a time word also the future", "d20-180", hv(pr), e1),
        tense("Perfect", "The past in conversation, letters and messages", "p60", hv(pf), e2),
        tense("Short past", "The past in books and news", "p60", hv(pt), e3),
        tense("Past perfect", "Already over before something else", "p30 p75", hv(pq), e4),
        tense("Future", "Promises, predictions, guesses", "p160", hv(fu), e5),
        tense("“Would” form", "Imagined, polite, wished for", "p160", hv(wu), e6))
        + sheet(h("Perfect or short past?"), hint("Both mean the same: [[ich habe gemacht]] and [[ich machte]] are “I did”. When you talk, take the perfect. Only with [[sein, haben, werden]], the verbs like [[können]] and a few more ([[es gab, ich wusste, ich fand]]) is the short past usual in speech too.", "In the north people use the short past more, in the south, Austria and Switzerland they hardly do."))
        + sheet(h("No “-ing” form"), sentenceList(`Ich {V:lese}. = I read. I’m reading.
          Ich lese {V:gerade}. = I’m reading right now.
          Ich bin {V:beim Lesen}. = I’m busy reading.
          {V:Lesen} macht Spaß. = Reading is fun.`), hint("To turn a verb into a thing, write it with a capital letter: [[das Lesen, das Essen]]."))
        + sheet(h("For, since, ago"), sentenceList(`Ich wohne {V:seit} zwei Jahren hier. = I have lived here for two years.
          Ich habe zwei Jahre dort gewohnt. = I lived there for two years.
          Ich kam {V:vor} zwei Jahren. = I came two years ago.
          Ich komme {V:in} zwei Tagen. = I’m coming in two days.`), hint("If it is still going on, German uses the present where English says “I have lived”."))
        + sheet(h("haben or sein?"), t(table("sein ; haben", "[[gehen, fahren, kommen]]|from A to B ; [[machen, essen, sehen]]|most verbs", "[[aufstehen, einschlafen]]|a change ; [[schlafen, arbeiten, tanzen]]|no change of place or state", "[[sein, bleiben, werden]] ; [[sich waschen, sich freuen]]|all with [[sich]]")), hint("In the south, Austria and Switzerland people also say [[ich bin gestanden, ich bin gelegen]].")); }],
      strong: ["Irregular verbs", () => sheet(hint("Basic form, short past, past participle. Sorted by sound, that makes them easier to remember. ° means: perfect with [[sein]]."), h("i, a, u"), three(`finden ; fand ; gefunden ; find
          trinken ; trank ; getrunken ; drink
          singen ; sang ; gesungen ; sing
          springen ; sprang ; gesprungen° ; jump`), hint("Just like English: sing, sang, sung."))
        + sheet(h("e, a, o"), three(`sprechen ; sprach ; gesprochen ; speak
          helfen ; half ; geholfen ; help
          nehmen ; nahm ; genommen ; take
          treffen ; traf ; getroffen ; meet
          sterben ; starb ; gestorben° ; die
          werfen ; warf ; geworfen ; throw`))
        + sheet(h("e, a, e"), three(`geben ; gab ; gegeben ; give
          sehen ; sah ; gesehen ; see
          lesen ; las ; gelesen ; read
          essen ; aß ; gegessen ; eat
          vergessen ; vergaß ; vergessen ; forget`))
        + sheet(h("ei, ie, ie"), three(`schreiben ; schrieb ; geschrieben ; write
          bleiben ; blieb ; geblieben° ; stay
          steigen ; stieg ; gestiegen° ; climb
          leihen ; lieh ; geliehen ; lend`))
        + sheet(h("ie, o, o"), three(`fliegen ; flog ; geflogen° ; fly
          verlieren ; verlor ; verloren ; lose
          schließen ; schloss ; geschlossen ; close
          ziehen ; zog ; gezogen ; pull`))
        + sheet(h("a, u or ie, a"), three(`fahren ; fuhr ; gefahren° ; drive, go
          tragen ; trug ; getragen ; carry
          schlafen ; schlief ; geschlafen ; sleep
          fallen ; fiel ; gefallen° ; fall
          laufen ; lief ; gelaufen° ; run`))
        + sheet(h("New vowel, ending -t"), three(`bringen ; brachte ; gebracht ; bring
          denken ; dachte ; gedacht ; think
          kennen ; kannte ; gekannt ; know
          wissen ; wusste ; gewusst ; know`), hint("Like bring, brought and think, thought. [[kennen]] is to know a person or a place, [[wissen]] to know a fact."))
        + sheet(h("Their own way"), three(`sein ; war ; gewesen° ; be
          haben ; hatte ; gehabt ; have
          werden ; wurde ; geworden° ; become
          gehen ; ging ; gegangen° ; go
          kommen ; kam ; gekommen° ; come
          stehen ; stand ; gestanden ; stand
          sitzen ; saß ; gesessen ; sit
          liegen ; lag ; gelegen ; lie
          tun ; tat ; getan ; do
          beginnen ; begann ; begonnen ; begin`))],
      modal: ["Can, must, want", () => sheet(h("All forms"), t(styledTable("tight", " ; [[können]] ; [[müssen]] ; [[wollen]]", ...finish("ich, er ; kann ; muss ; will\ndu ; kannst ; musst ; willst\nwir, sie, Sie ; können ; müssen ; wollen\nihr ; könnt ; müsst ; wollt")), styledTable("tight", " ; [[dürfen]] ; [[sollen]] ; [[mögen]]", ...finish("ich, er ; darf ; soll ; mag\ndu ; darfst ; sollst ; magst\nwir, sie, Sie ; dürfen ; sollen ; mögen\nihr ; dürft ; sollt ; mögt"))), hint("[[ich]] and [[er]] have no ending. The short past: [[konnte, musste, wollte, durfte, sollte, mochte]]."))
        + sheet(h("What they mean"), wordList(`Ich kann schwimmen. = I can swim. (able to)
          Ich kann heute kommen. = I can come today. (possible)
          Ich muss arbeiten. = I have to work.
          Ich will schlafen. = I want to sleep.
          Ich darf hier parken. = I’m allowed to park here.
          Ich soll ihn anrufen. = I’m supposed to call him.
          Ich mag Tee. = I like tea.`))
        + sheet(h("With a “not”"), t(table("", "[[Du {V:musst nicht} kommen.]] ; You don’t have to come.", "[[Du {V:darfst nicht} kommen.]] ; You must not come.", "[[Du {V:solltest nicht} kommen.]] ; You shouldn’t come.")), hint("The trap: [[musst nicht]] is not “must not”."))
        + sheet(h("Without a second verb"), sentenceList(`Ich {V:kann} Deutsch. = I know German.
          Ich {V:muss} nach Hause. = I have to go home.
          Ich {V:will} ein Eis. = I want an ice cream.`), hint("If the meaning is clear, the second verb can go."))
        + sheet(h("Liking"), sentenceList(`Ich lese {V:gern}. = I like reading.
          Ich lese {V:lieber}. = I prefer reading.
          {V:Am liebsten} lese ich. = I like reading best.
          Ich {V:mag} dich. = I like you.
          Das {V:gefällt} mir. = I like that. (how it looks or is)
          Das {V:schmeckt} mir. = I like that. (food)`))],
      subjunctive: ["Would, could, if", () => sheet(h("The dream forms"), t(styledTable("tight", " ; [[hätte]] ; [[wäre]] ; [[könnte]]", ...finish("ich, er ; hätte ; wäre ; könnte\ndu ; hättest ; wärst ; könntest\nwir, sie, Sie ; hätten ; wären ; könnten\nihr ; hättet ; wärt ; könntet"))), hint("Two dots on the short past: [[hatte, hätte; war, wäre; konnte, könnte; musste, müsste; durfte, dürfte; wusste, wüsste; wurde, würde]]. No dots: [[sollte, wollte]]. All other verbs use [[würde]] in everyday German."))
        + sheet(h("If and then"), t(table(" ; if … ; then …", "possible ; [[Wenn ich Zeit habe,]] ; [[komme ich.]]", "only imagined ; [[Wenn ich Zeit {V:hätte},]] ; [[{V:würde} ich kommen.]]", "missed ; [[Wenn ich Zeit {V:gehabt hätte},]] ; [[{V:wäre} ich gekommen.]]")), hint("“Would have done” is [[hätte]] or [[wäre]] with the past participle: [[ich hätte gemacht, ich wäre gegangen]]."))
        + sheet(h("Polite"), sentenceList(`Ich {V:hätte} gern die Rechnung. = I would like the bill.
          {V:Könnten} Sie das wiederholen? = Could you repeat that? (formal)
          {V:Würdest} du mir helfen? = Would you help me? (to a friend)
          {V:Dürfte} ich hier sitzen? = Would it be all right if I sat here?`)) + sheet(h("Advice and wishes"), sentenceList(`Du {V:solltest} schlafen. = You should sleep.
          An deiner Stelle {V:würde} ich warten. = If I were you, I would wait.
          Wenn ich nur Zeit {V:hätte}! = If only I had time!
          Er tut, als ob er schlafen {V:würde}. = He acts as if he were asleep.`))
        + sheet(h("In the news"), hint("When newspapers report what someone said, you meet another form: [[Er sagt, er {V:sei} krank]] (he says he is ill), [[sie {V:habe} keine Zeit]] (she has no time, she says). You only need to recognise it."))],
      nouns: ["Nouns and articles", () => sheet(h("Which gender?"), t(table("m:der ; f:die ; n:das", "[[-er]]|people: [[Lehrer]] ; [[-ung, -heit, -keit]]|[[Zeitung]] ; [[-chen, -lein]]|[[Mädchen]]", "[[-ling, -ismus]]|[[Frühling]] ; [[-schaft, -tion, -tät]]|[[Station]] ; [[-um]]|[[Zentrum]]", "days, months, seasons|[[Montag, Mai]] ; mostly [[-e]]|[[Lampe]] ; verbs as nouns|[[das Essen]]")), hint("Exceptions for [[-e]]: [[der Name, der Junge, das Ende, das Auge]]. In a word made of several, the last part decides: [[{m:der} Haustürschlüssel]] is a key ([[{m:der} Schlüssel]]), the front door key."))
        + sheet(h("The plural"), t(change("der Tag ; die Tag{V:e} ; day", "die Hand ; die H{V:ä}nd{V:e} ; hand", "das Kind ; die Kind{V:er} ; child", "der Mann ; die M{V:ä}nn{V:er} ; man", "die Frau ; die Frau{V:en} ; woman", "die Blume ; die Blume{V:n} ; flower", "das Auto ; die Auto{V:s} ; car", "das Fenster ; die Fenster ; window", "der Vater ; die V{V:ä}ter ; father")), hint("Feminine: mostly [[-n]] or [[-en]]. Masculine: mostly [[-e]]. Neuter: mostly [[-e]] or [[-er]]. In [[-er, -en, -el, -chen]]: mostly no ending. Women in [[-in]] take [[-nen]]: [[die Freundinnen]]."))
        + sheet(h("With or without an article"), sentenceList(`Ich bin Lehrer. = I’m a teacher.
          Ich habe Fieber. = I have a temperature.
          Das Leben ist schön. = Life is beautiful.
          im Winter = in winter
          mit dem Bus = by bus
          die Schweiz, die USA = Switzerland, the USA`), hint("No “a” for jobs and nationalities. [[der, die, das]] for big ideas like life, for seasons, days and a few countries. But [[Ich mag Hunde]] (I like dogs)."))
        + sheet(h("Nouns with an extra -n"), sentenceList(`Ich kenne den Herr{A:n}. = I know the gentleman.
          Ich helfe dem Student{D:en}. = I’m helping the student.
          Ich frage den Junge{A:n}. = I’m asking the boy.`), hint("A small group of masculine words, mostly people and animals, takes [[-n]] or [[-en]] everywhere except when they do the action: [[Herr, Junge, Kollege, Student, Mensch, Name]]."))],
      cases: ["The four cases", () => sheet(h("What they are for"), '<p class="quiet">Every case has the same colour everywhere.</p>',
          fall("N", "Nominative", "Who does it, who is it", "{N:Der} Hund schläft.", "The dog is sleeping."),
          fall("A", "Accusative", "Whom or what, the goal of the action. Where to", "Ich sehe {A:den} Hund.", "I see the dog."),
          fall("D", "Dative", "To whom. Where, and after mit, von, zu …", "Ich helfe {D:dem} Hund.", "I’m helping the dog."),
          fall("G", "Genitive", "Whose, mostly in writing", "der Name {G:des} Hund{G:es}", "the dog’s name"))
        + sheet(h("The word for “the”"), t(styledTable("tight", " ; m:masc. ; f:fem. ; n:neuter ; plural", "N:Nom. ; [[der]] ; [[die]] ; [[das]] ; [[die]]", "A:Acc. ; [[d{A:en}]] ; [[die]] ; [[das]] ; [[die]]", "D:Dat. ; [[d{D:em}]] ; [[d{D:er}]] ; [[d{D:em}]] ; [[d{D:en}]]", "G:Gen. ; [[d{G:es}]] ; [[d{G:er}]] ; [[d{G:es}]] ; [[d{G:er}]]")), hint("Like this go [[dieser]] (this), [[jeder]] (every) and [[welcher]] (which): [[dies{A:en}, dies{D:em}]]."))
        + sheet(h("The word for “a”"), t(styledTable("tight", " ; m:masc. ; f:fem. ; n:neuter ; plural", "N:Nom. ; [[ein]] ; [[eine]] ; [[ein]] ; [[keine]]", "A:Acc. ; [[ein{A:en}]] ; [[eine]] ; [[ein]] ; [[keine]]", "D:Dat. ; [[ein{D:em}]] ; [[ein{D:er}]] ; [[ein{D:em}]] ; [[kein{D:en}]]", "G:Gen. ; [[ein{G:es}]] ; [[ein{G:er}]] ; [[ein{G:es}]] ; [[kein{G:er}]]")), hint("Like this go [[kein]] and all of [[mein, dein, sein, ihr, unser, euer]]."))
        + sheet(h("What happens to the noun"), hint("Dative plural: add [[-n]], unless it ends in -n or -s: [[mit den Kinder{D:n}]].", "Genitive masculine and neuter: add [[-s]], short words [[-es]]: [[das Auto meines Vater{G:s}, der Name des Kind{G:es}]]."))
        + sheet(h("Verbs with the dative"), wordList(`helfen = to help
          danken = to thank
          antworten = to answer
          gehören = to belong to
          gefallen, schmecken = to please, to taste good
          fehlen = to be missing
          glauben = to believe (someone)
          folgen = to follow
          passen = to fit, to suit
          wehtun = to hurt`), sentenceList(`Du fehlst {D:mir}. = I miss you.
          Passt {D:dir} das? = Does that suit you?`))
        + sheet(h("Of, whose"), sentenceList(`Annas Auto = Anna’s car
          das Auto {V:von} meinem Bruder = my brother’s car (in speech)
          das Auto mein{G:es} Bruder{G:s} = my brother’s car (in writing)
          {V:wegen} d{G:es} Wetter{G:s} = because of the weather`), hint("The genitive also follows [[wegen, während, trotz]] (because of, during, despite). In speech you often hear the dative there."))],
      adjectives: ["Adjectives", () => sheet(h("After der, die, das"), t(styledTable("tight", " ; m:masc. ; f:fem. ; n:neuter ; plural", "N:Nom. ; [[rote]] ; [[rote]] ; [[rote]] ; [[rot{V:en}]]", "A:Acc. ; [[rot{V:en}]] ; [[rote]] ; [[rote]] ; [[rot{V:en}]]", "D:Dat. ; [[rot{V:en}]] ; [[rot{V:en}]] ; [[rot{V:en}]] ; [[rot{V:en}]]", "G:Gen. ; [[rot{V:en}]] ; [[rot{V:en}]] ; [[rot{V:en}]] ; [[rot{V:en}]]")), hint("Only two endings: five times [[-e]], everywhere else [[-en]]."))
        + sheet(h("After ein, kein, mein"), t(styledTable("tight", " ; m:masc. ; f:fem. ; n:neuter ; plural", "N:Nom. ; [[rot{m:er}]] ; [[rot{f:e}]] ; [[rot{n:es}]] ; [[rot{V:en}]]", "A:Acc. ; [[rot{V:en}]] ; [[rot{f:e}]] ; [[rot{n:es}]] ; [[rot{V:en}]]", "D:Dat. ; [[rot{V:en}]] ; [[rot{V:en}]] ; [[rot{V:en}]] ; [[rot{V:en}]]", "G:Gen. ; [[rot{V:en}]] ; [[rot{V:en}]] ; [[rot{V:en}]] ; [[rot{V:en}]]")), hint("Only where [[ein]] has no ending of its own does the adjective have to show the gender. The plural is after [[keine, meine]]."))
        + sheet(h("Without an article"), t(styledTable("tight", " ; m:masc. ; f:fem. ; n:neuter ; plural", "N:Nom. ; [[rot{m:er}]] ; [[rot{f:e}]] ; [[rot{n:es}]] ; [[rot{V:e}]]", "A:Acc. ; [[rot{A:en}]] ; [[rot{f:e}]] ; [[rot{n:es}]] ; [[rot{V:e}]]", "D:Dat. ; [[rot{D:em}]] ; [[rot{D:er}]] ; [[rot{D:em}]] ; [[rot{D:en}]]")), hint("The adjective takes over the ending of [[der, die, das]]: [[mit kalt{D:em} Wasser]]. The same after numbers and [[viele]]: [[zwei neue Bücher, viele gute Freunde]]."))
        + sheet(h("Comparing"), t(table(" ; -er ; most", "[[klein]]|small ; [[kleiner]] ; [[am kleinsten]]", "[[groß]]|big ; [[größer]] ; [[am größten]]", "[[jung]]|young ; [[jünger]] ; [[am jüngsten]]", "[[kalt]]|cold ; [[kälter]] ; [[am kältesten]]", "[[gut]]|good ; [[besser]] ; [[am besten]]", "[[gern]]|gladly ; [[lieber]] ; [[am liebsten]]", "[[viel]]|a lot ; [[mehr]] ; [[am meisten]]", "[[hoch]]|high ; [[höher]] ; [[am höchsten]]", "[[nah]]|near ; [[näher]] ; [[am nächsten]]")), sentenceList(`größer {V:als} ich = bigger than me
          {V:so} groß {V:wie} ich = as big as me
          die größt{V:e} Stadt = the biggest city
          {V:immer} kälter = colder and colder
          {V:je} früher, {V:desto} besser = the earlier, the better`))
        + sheet(h("How is it done?"), sentenceList(`Er ist langsam. = He is slow.
          Er spricht langsam. = He speaks slowly.
          Sie kocht gut. = She cooks well.`), hint("There is no “-ly”: the plain adjective does both jobs."))
        + sheet(h("Very, too, enough"), wordList(`sehr teuer = very expensive
          zu teuer = too expensive
          groß genug = big enough
          ziemlich gut = quite good
          viel Zeit, viele Bücher = much time, many books
          wenig Zeit, wenige Bücher = little time, few books
          ein bisschen, ein paar = a bit, a few`))],
      pronouns: ["Pronouns", () => sheet(h("I, me, to me"), t(styledTable("tight", "N:who? ; A:whom? ; D:to whom? ; self", ...finish("ich ; mich ; mir ; mich\ndu ; dich ; dir ; dich\ner ; ihn ; ihm ; sich\nsie ; sie ; ihr ; sich\nes ; es ; ihm ; sich\nwir ; uns ; uns ; uns\nihr ; euch ; euch ; euch\nsie ; sie ; ihnen ; sich\nSie ; Sie ; Ihnen ; sich"))), hint("[[sie]] with a small letter is “she” or “they”, [[Sie]] with a capital is the formal “you”, for one person or more."))
        + sheet(h("My, your, his"), t(table("", "[[ich]] ; [[mein]] ; [[wir]] ; [[unser]]", "[[du]] ; [[dein]] ; [[ihr]] ; [[euer]]", "[[er, es]] ; [[sein]] ; [[sie]]|they ; [[ihr]]", "[[sie]]|she ; [[ihr]] ; [[Sie]] ; [[Ihr]]")), hint("Endings like [[ein]]: [[mein Bruder, meine Schwester, meinen Bruder]]. [[euer]] loses an e: [[eure Kinder]]."))
        + sheet(h("Mine, yours"), sentenceList(`Das ist mein{m:er}. = That’s mine. (der Schlüssel)
          Das ist mein{f:e}. = That’s mine. (die Tasche)
          Das ist mein{n:s}. = That’s mine. (das Buch)
          Das gehört mir. = That belongs to me.`))
        + sheet(h("With it, about it"), sentenceList(`Ich warte {V:darauf}. = I’m waiting for it.
          Ich denke {V:daran}. = I’m thinking of it.
          Bist du {V:dafür}? = Are you for it?`), hint("For things, [[da]] joins the preposition: [[damit, davon, dafür]]. Before a vowel an r slips in: [[darauf, daran]]. For people you say [[auf ihn, mit ihr]]."))
        + sheet(h("Someone, everyone, one"), wordList(`man = one, you, people
          jemand, niemand = someone, nobody
          etwas, nichts = something, nothing
          alles, alle = everything, everyone
          jeder, jede, jedes = every, each
          einige, ein paar = some, a few
          beide = both
          derselbe, dieselbe, dasselbe = the same`), sentenceList(`{V:Man} darf hier nicht rauchen. = You can’t smoke here.`))
        + sheet(h("This and that"), t(styledTable("tight", " ; m:masc. ; f:fem. ; n:neuter ; plural", "this ; [[dieser]] ; [[diese]] ; [[dieses]] ; [[diese]]", "that ; [[der da]] ; [[die da]] ; [[das da]] ; [[die da]]", "which? ; [[welcher]] ; [[welche]] ; [[welches]] ; [[welche]]")))],
      prepositions: ["Prepositions", () => sheet(h("Which case?"), t(styledTable("row-heads", "", "D:always dative ; [[aus, bei, mit, nach, seit, von, zu, gegenüber]]", "A:always accusative ; [[durch, für, gegen, ohne, um, bis]]", "both ; [[in, an, auf, unter, über, vor, hinter, neben, zwischen]]", "G:genitive ; [[wegen, während, trotz, statt]]")), hint("With the ones that take both: where to? accusative. Where? dative."))
        + sheet(h("Merging"), t(table("", "[[zu dem, zu der]] ; [[zum, zur]]", "[[in dem, in das]] ; [[im, ins]]", "[[an dem, an das]] ; [[am, ans]]", "[[bei dem, von dem]] ; [[beim, vom]]")))
        + sheet(h("How do I say “to”?"), t(styledTable("row-heads", "", "[[nach]] ; [[nach Berlin, nach Italien, nach Hause]]|cities, countries, home", "[[in]] ; [[in die Schweiz, ins Kino, in die Schule]]|into something", "[[zu]] ; [[zum Arzt, zu Anna, zum Bahnhof]]|people, a destination", "[[an]] ; [[ans Meer, an den See]]|up to the edge, water", "[[auf]] ; [[auf den Markt, auf eine Party]]|open places, events")))
        + sheet(h("Where exactly?"), wordList(`in der Tasche = in the bag
          auf dem Tisch = on the table
          an der Wand = on the wall
          unter dem Bett = under the bed
          über dem Tisch = above the table
          vor dem Haus = in front of the house
          hinter dem Haus = behind the house
          neben der Tür = next to the door
          zwischen den Häusern = between the houses
          bei Anna = at Anna’s
          links, rechts, geradeaus = left, right, straight on`))
        + sheet(h("Put, lie, stand"), t(table("A:where to? ; D:where?", "[[legen]]|to lay ; [[liegen]]|to lie", "[[stellen]]|to put upright ; [[stehen]]|to stand", "[[setzen]]|to set, to seat ; [[sitzen]]|to sit", "[[hängen, hängte]]|to hang up ; [[hängen, hing]]|to hang")), hint("English often just says “is”: [[Die Flasche steht auf dem Tisch, das Buch liegt daneben]] (the bottle is on the table, the book is next to it)."))
        + sheet(h("Time"), wordList(`um drei Uhr = at three o’clock
          am Montag, am 5. Mai = on Monday, on 5 May
          am Morgen, am Abend = in the morning, in the evening
          in der Nacht = at night
          im Mai, im Sommer = in May, in summer
          2020, im Jahr 2020 = in 2020
          vor dem Essen, nach dem Essen = before the meal, after the meal
          bis morgen = until tomorrow, by tomorrow
          von Montag bis Freitag = from Monday to Friday`))
        + sheet(h("Fixed pairs"), wordList(`warten auf = to wait for
          denken an = to think of
          sprechen mit, über = to talk to, about
          fragen nach = to ask about
          bitten um = to ask for
          Angst haben vor = to be afraid of
          stolz auf = proud of
          zufrieden mit = happy with
          teilnehmen an = to take part in
          abhängen von = to depend on`))],
      pronunciation: ["Reading and speaking", () => sheet(h("Letters and their sounds"), soundTable(`Wein ; ei is eye, w is v ; wine
          Liebe ; ie is ee ; love
          heute ; eu is oy ; today
          Häuser ; äu is oy too ; houses
          Haus ; au is ow ; house
          Vater ; v is mostly f ; father
          Zeit ; z is ts ; time
          ja ; j is y ; yes
          Sonne ; s before a vowel is z ; sun
          Straße ; st- is sht, ß is s ; street
          Spiel ; sp- is shp ; game
          Schule ; sch is sh ; school
          Pfeffer ; pf, both quickly ; pepper
          Quelle ; qu is kv ; spring, source`))
        + sheet(h("Two dots change the sound"), t(table("without ; with", "[[schon]]|already ; [[schön]]|beautiful", "[[Mutter]]|mother ; [[Mütter]]|mothers", "[[fahren]]|to drive ; [[er fährt]]|he drives")), hint("[[ä]]: e as in “bed”. [[ö]]: say the e of “bed” and round your lips. [[ü]]: say “ee” and round your lips. If you can’t type them, write [[ae, oe, ue]]."))
        + sheet(h("Two kinds of ch"), soundTable(`ich ; soft, like the h in “huge” ; I
          Mädchen ; soft ; girl
          Buch ; rough, as in “loch” ; book
          acht ; rough ; eight
          sechs ; chs is ks ; six
          richtig ; -ig sounds like -ich ; right`), hint("Rough after a, o, u and au, soft everywhere else. [[chs]] is ks in [[sechs, wechseln]], but soft ch and s in [[nächste, höchste]]. In the south [[-ig]] is mostly spoken as ik."))
        + sheet(h("The r and the end of the word"), hint("[[r]] is made at the back of the throat. At the end, [[-er]] is almost a short “uh”: [[Lehrer, Wasser]].", "At the end of a word b, d, g sound like p, t, k: [[halb, Hund, Tag]]. In the plural you hear them again: [[Hunde, Tage]].", "A final [[-e]] is always spoken: [[Lampe]] has two syllables."))
        + sheet(h("Long or short?"), t(table("long ; short", "[[Ofen]]|oven ; [[offen]]|open", "[[Miete]]|rent ; [[Mitte]]|middle", "[[Staat]]|state ; [[Stadt]]|city", "[[Höhle]]|cave ; [[Hölle]]|hell")), hint("A double consonant makes the vowel before it short. An h after the vowel, a double vowel or [[ie]] makes it long, and that h is silent: [[Jahr]]. In [[Familie]] and [[Italien]] you hear i and e separately."))
        + sheet(h("Where is the stress?"), hint("Mostly on the first syllable: [[ARbeiten, URlaub]] (holiday). Not on [[be-, ge-, er-, ver-]]: [[verSTEHen]]. Foreign words are often stressed at the end: [[StuDENT, MuSIK, telefoNIEren]]. The capitals here only show the stress."))
        + sheet(h("Capital letters"), hint("Every noun has a capital letter, also in the middle of a sentence: [[Ich lese ein Buch]]. [[ich]] is written small, the formal [[Sie, Ihnen, Ihr]] with a capital. Languages and nationalities as adjectives are small: [[ein deutsches Buch]]."))],
      numbers: ["Numbers, time, date", () => sheet(h("Zero to a hundred"), grid([[0, "null"], [1, "eins"], [2, "zwei"], [3, "drei"], [4, "vier"], [5, "fünf"], [6, "sechs"], [7, "sieben"], [8, "acht"], [9, "neun"], [10, "zehn"], [11, "elf"], [12, "zwölf"], [13, "dreizehn"], [16, "sechzehn"], [17, "siebzehn"], [20, "zwanzig"], [21, "einundzwanzig"], [30, "dreißig"], [40, "vierzig"], [50, "fünfzig"], [60, "sechzig"], [70, "siebzig"], [80, "achtzig"], [90, "neunzig"], [100, "hundert"]]), hint("The ones come before the tens: 21 is “one-and-twenty”, 45 is [[fünfundvierzig]]. All in one word.", "On the phone people say [[zwo]] for 2, so it isn’t taken for [[drei]]."))
        + sheet(h("Big numbers"), wordList(`zweihundertfünf = 205
          tausend = 1000 (without “a”)
          zweitausend = 2000
          eine Million = a million
          eine Milliarde = a billion!`), hint("Point and comma are swapped: 1.000 is a thousand, 1,5 is one and a half ([[eins Komma fünf]])."))
        + sheet(h("First, second"), wordList(`der erste = 1st
          der zweite = 2nd
          der dritte = 3rd
          der vierte = 4th
          der siebte = 7th
          der achte = 8th
          der zwanzigste = 20th`), hint("Up to 19 add [[-te]], from 20 [[-ste]]. In figures just a full stop: 3. is [[der dritte]]."))
        + sheet(h("The time"), sentenceList(`Wie spät ist es? = What time is it?
          Es ist ein Uhr. = It’s one o’clock.
          Es ist {V:halb drei}. = It’s half past two!
          Viertel nach zwei = quarter past two
          Viertel vor drei = quarter to three
          zehn nach zwei = ten past two
          um 14 Uhr = at 2 pm`), hint("The trap: [[halb drei]] is half way to three, so half past two.", "Timetables and appointments use the 24-hour clock: 19:30 is [[neunzehn Uhr dreißig]]."))
        + sheet(h("Days and months"), grid([["Mon", "Montag"], ["Tue", "Dienstag"], ["Wed", "Mittwoch"], ["Thu", "Donnerstag"], ["Fri", "Freitag"], ["Sat", "Samstag"], ["Sun", "Sonntag"]]), "<p>&nbsp;</p>", grid([["Jan", "Januar"], ["Feb", "Februar"], ["Mar", "März"], ["Apr", "April"], ["May", "Mai"], ["June", "Juni"], ["July", "Juli"], ["Aug", "August"], ["Sep", "September"], ["Oct", "Oktober"], ["Nov", "November"], ["Dec", "Dezember"]]), hint("All are masculine. “On Monday” is [[am Montag]], “on Mondays” is [[montags]], with a small letter."))
        + sheet(h("Date"), sentenceList(`Heute ist der dritte Mai. = Today is the third of May.
          am 5. Mai 2024 = on 5 May 2024
          Ich bin 1990 geboren. = I was born in 1990.`), hint("Read it as [[am fünften Mai]]. The day always comes first: 5.12. is the fifth of December."))],
      traps: ["Common traps", () => sheet(h("False friends"), t(table("German ; means ; and not", ...G.falseFriends)))
        + sheet(h("Thinking in English"), t(table("Not this ; But this", ...G.literal)))
        + sheet(h("Easily confused"), wordList(`wissen, kennen = to know (facts), to know (people, places)
          wer, wo = who, where
          will, werde = want, will
          wenn, wann, als = if and whenever, when?, when (once, in the past)
          das, dass = the, that (joining two parts)
          seit, vor = for or since (still going on), ago
          gehen, fahren = to go on foot, to go by car or train
          leben, wohnen = to live (be alive, live a life), to live (at an address)
          lernen, studieren = to learn, to study at university
          noch, schon = still, already
          nur, erst = only, only (not more so far)
          spielen, abspielen = to play, to play (a recording)`))
        + sheet(h("Which “you”?"), t(styledTable("row-heads", "", "[[du]] ; family, friends, children, young people", "[[ihr]] ; several of them", "[[Sie]] ; strangers, shops, offices, for one person or more")), sentenceList(`Wollen wir {V:du} sagen? = Shall we say du?`), hint("Use [[Sie]] together with [[Herr]] or [[Frau]] and the surname, [[du]] with the first name. If in doubt, use [[Sie]] and wait until the other person offers [[du]]."))
        + sheet(h("Small words that colour a sentence"), sentenceList(`Komm {V:doch} mit! = Do come along!
          Warte {V:mal}! = Wait a second!
          Was machst du {V:denn}? = What are you up to?
          Das ist {V:ja} schön! = Oh, that’s nice!`), hint("[[doch, mal, denn, ja]] have no translation of their own here. They make a sentence friendlier, more curious or surprised."))
        + sheet(h("For every day"), sentenceList(`Guten Tag. Guten Abend. = Hello. Good evening.
          Hallo! Tschüss! = Hi! Bye!
          Danke. Bitte. = Thank you. You’re welcome.
          Entschuldigung. = Excuse me. Sorry.
          Ich verstehe nicht. = I don’t understand.
          Wie bitte? = Pardon?
          Auf Wiedersehen. Bis bald. = Goodbye. See you soon.`), hint("[[Bitte]] has three jobs: “please”, “you’re welcome” and “here you are”."))],
    };
  },
};
}
