// German grammar, explained in English. The source texts are English, so there is no dictionary file for English. All texts and examples are our own. Notation and building blocks: see motor.js. {m:..} {f:..} {n:..} = gender, {A:..} {D:..} {G:..} = case, {V:..} = verb ending or the word that matters
{
const { tab, tabArt, wandel, satz, strahl, station, sechs, pers: persVon } = window.GRAMMATIK_MOTOR.bau;
const PERSONEN = [["ich", "I"], ["du", "you"], ["er, sie, es", "he, she, it"], ["wir", "we"], ["ihr", "you (all)"], ["sie, Sie", "they, you (formal)"]], pers = persVon(PERSONEN);
(window.GRAMMATIK ??= {}).de = {
  id: "de", quelle: "en", titel: "German grammar", stimme: "de", pers: PERSONEN,
  start: { verb: 0, zeit: 0, zeitverb: 0 },
  ueber: {
    bau: [["Nouns have", [[3, "genders: der, die, das"], [2, "numbers"], [4, "cases"]]], ["Verbs have", [[6, "persons"], [2, "helper verbs in the past"], [3, "places in the sentence"]]]],
    gruppen: [
      ["All about sentences", [["satzbau", "Heute {V:lese} ich"], ["fragen", "Wer? Wo?"], ["verbinden", "weil, dass, der"]]],
      ["All about verbs", [["verben", "ich wohn{V:e}"], ["zeiten", "habe, war, werde"], ["stark", "gehen, ging"], ["modal", "kann, will, muss"], ["konjunktiv", "hätte, würde"]]],
      ["All about nouns", [["nomen", "{m:der}, {f:die}, {n:das}"], ["faelle", "der, d{A:en}, d{D:em}"], ["adjektive", "ein rot{m:er} Ball"], ["pronomen", "ich, mich, mir"], ["praep", "in, auf, mit"]]],
      ["Basics", [["aussprache", "ä, ch, ei"], ["zahlen", "halb drei"], ["fallen", "bekommen, Gift"]]],
    ],
    gegen: ["Different from English", ["You lose", ["“do” in questions and negatives", "a special form for “-ing”", "most silent letters", "“-ly”: langsam is slow and slowly"]], ["You gain", ["three words for “the”", "endings that show who does what", "a verb in second place, another at the end", "capital letters for every noun"]]],
  },
  teile: ["First sentences", "Verbs in everyday life", "Who does what to whom?", "Yesterday and tomorrow", "Longer sentences"],
  // id = fixed mark for what is done, never change or reuse one
  stationen: [
    { id: "laut", t: 0, lesen: true, name: "How it sounds", kurz: "Read it as it’s written", zu: "aussprache", regel: "Almost every letter is spoken, and nearly always the same way. Learn a few pairs and you can read German aloud.",
      tafel: tab("", "[[ei]]|eye ; [[ie]]|ee", "[[eu, äu]]|oy in boy ; [[au]]|ow in cow", "[[w]]|v ; [[v]]|mostly f", "[[z]]|ts in cats ; [[j]]|y in yes", "[[sch]]|sh ; [[st-, sp-]]|sht, shp", "[[s]]|z before a vowel ; [[ß, ss]]|s"),
      bsp: `der Wein = the wine
        die Zeit = the time
        das Spiel = the game`,
      deutsch: "[[ä]] is like e in “bed”. For [[ü]] say “ee” and round your lips, for [[ö]] say the e of “bed” with round lips. [[ch]] after a, o and u is a rough sound at the back, as in Scottish “loch”; everywhere else it is a soft hiss, like the h in “huge”. At the end of a word b, d and g sound like p, t and k: [[Hund]] ends in t. The stress is mostly on the first syllable.",
      ueben: `my | mein | mine / meen / main, as in “rain” | [[ei]] sounds like “eye”.
        love | Liebe | lee-beh / lie-beh / leeb | [[ie]] is “ee”, and the e at the end is spoken.
        water | Wasser | vasser / wasser, w as in “water” / fasser | [[w]] sounds like v.
        father | Vater | fah-ter / vah-ter / wah-ter | [[v]] mostly sounds like f.
        train | Zug | tsook / zoog / sug | [[z]] is ts, and g at the end is k.
        year | Jahr | yahr / jahr, j as in “jam” / char | [[j]] sounds like y.
        street | Straße | shtrah-seh / strah-beh / strah-zeh | [[St-]] is sht, [[ß]] is a sharp s.
        school | Schule | shoo-leh / skoo-leh / shool | [[sch]] is sh, and the e at the end is spoken.
        friends | Freunde | froyn-deh / frown-deh / froon-deh | [[eu]] sounds like oy in “boy”.` },
    { id: "sein", t: 0, name: "I’m Anna", kurz: "The verb [[sein]]", zu: "verben", wozu: "Say who you are and where you are from.", regel: "Learn [[ich bin, er ist, wir sind]] by heart. The others follow.",
      tafel: pers(["{V:bin}", "{V:bist}", "{V:ist}", "{V:sind}", "{V:seid}", "{V:sind}"]),
      bsp: `Ich {V:bin} Anna. = I’m Anna.
        {V:Bist} du müde? = Are you tired?
        Wir {V:sind} aus Berlin. = We’re from Berlin.`,
      deutsch: "German has three words for “you”: [[du]] to a friend or a child, [[ihr]] to several of them, and [[Sie]], with a capital letter, to people you don’t know well. In the exercises “you” means [[du]] unless it says “all” or “formal”. [[sie]] with a small letter is “she” or “they”, the verb shows which: [[sie ist, sie sind]].",
      woerter: "müde = tired; aus = from; hier = here; zu Hause = at home; der Lehrer = teacher; und = and; Freunde = friends; wer = who",
      ueben: `I’m tired. | Ich ___ müde. | bin / ist / bist | [[bin]] goes with [[ich]].
        We’re here. | Wir ___ hier. | sind / seid / ist | [[sind]] goes with [[wir]].
        Are you at home? | ___ du zu Hause? | Bist / Bin / Seid | [[bist]] goes with [[du]].
        She is from Berlin. | Sie ___ aus Berlin. | ist / sind / seid | “she” takes [[ist]].
        They are from Berlin. | Sie ___ aus Berlin. | sind / ist / seid | “they” takes [[sind]].
        You (all) are friends. | Ihr ___ Freunde. | seid / sind / bist | [[seid]] goes with [[ihr]].
        Are you a teacher? (formal) | Sind ___ Lehrer? | Sie / du / ihr | [[Sie]] with a capital letter is formal.
        Tom is tired. | Tom ___ müde. | ist / bist / sind | Tom is “he”: [[ist]].
        What does this mean? | Wer ist sie? | Who is she? / Who are they? / Who are you? | [[ist]] shows that it is only one person.` },
    { id: "artikel", t: 0, name: "Three words for “the”", kurz: "[[der, die, das]]", zu: "nomen", wozu: "Every noun has a gender, even a table.", regel: "Learn every noun with its article: masculine [[der]], feminine [[die]], neuter [[das]].",
      tafel: tab("m:masculine ; f:feminine ; n:neuter", "[[{m:der} Mann]]|the man ; [[{f:die} Frau]]|the woman ; [[{n:das} Kind]]|the child", "[[{m:der} Tisch]]|the table ; [[{f:die} Tür]]|the door ; [[{n:das} Buch]]|the book"),
      bsp: `{m:Der} Tisch ist neu. = The table is new.
        {f:Die} Zeitung ist hier. = The newspaper is here.
        {n:Das} Mädchen ist müde. = The girl is tired.`,
      deutsch: "Some endings tell you the gender. Always [[die]]: words in [[-ung, -heit, -keit, -schaft]]. Always [[das]]: words in [[-chen]], even [[das Mädchen]] (girl). Mostly [[die]]: words in [[-e]], like [[die Lampe]]. Mostly [[der]]: words in [[-er]] for people and jobs. All nouns have a capital letter. When you replace a noun, the gender counts: [[Der Tisch? Er ist neu.]] (The table? It’s new.)",
      woerter: "der Tisch = table; die Tür = door; das Buch = book; die Zeitung = newspaper; das Mädchen = girl; die Lampe = lamp; die Freiheit = freedom; neu = new; alt = old",
      ueben: `the man | ___ Mann | der / die / das | A man is masculine: [[der]].
        the woman | ___ Frau | die / der / das | A woman is feminine: [[die]].
        the child | ___ Kind | das / der / die | Learn it together: [[das Kind]].
        the newspaper | ___ Zeitung | die / das / der | Words in [[-ung]] are always [[die]].
        the girl | ___ Mädchen | das / die / der | Words in [[-chen]] are always [[das]].
        the lamp | ___ Lampe | die / der / das | Words in [[-e]] are mostly [[die]].
        the freedom | ___ Freiheit | die / das / der | Words in [[-heit]] are always [[die]].
        The table? It’s new. | Der Tisch? ___ ist neu. | Er / Es / Sie | [[der Tisch]] is masculine, so “it” is [[er]].
        The door? It’s old. | Die Tür? ___ ist alt. | Sie / Es / Er | [[die Tür]] is feminine, so “it” is [[sie]].` },
    { id: "ein", t: 0, name: "A dog, not a dog", kurz: "[[ein, eine, kein]]", zu: "faelle", wozu: "Say what something is, and what it isn’t.", regel: "“A” is [[ein]], for feminine words [[eine]]. “Not a” is one word: [[kein, keine]].",
      tafel: tab(" ; m:masc. ; f:fem. ; n:neuter", "a ; [[ein Hund]] ; [[ein{f:e} Katze]] ; [[ein Haus]]", "not a ; [[kein Hund]] ; [[kein{f:e} Katze]] ; [[kein Haus]]"),
      bsp: `Das ist {V:ein} Hund. = That’s a dog.
        Das ist {V:keine} Katze. = That isn’t a cat.
        Hier sind {V:keine} Bücher. = There are no books here.`,
      deutsch: "There is no plural of [[ein]]: “books” is just [[Bücher]]. But “no books” is [[keine Bücher]]. For jobs you leave out “a”: [[Ich bin Lehrer]]. [[das ist]] is “this is” or “that is”, whatever the gender of the thing.",
      woerter: "der Hund = dog; die Katze = cat; das Haus = house; Bücher = books; das Problem = problem; das ist = this is, that is; der Bahnhof = station; die Stadt = city",
      ueben: `That’s a dog. | Das ist ___ Hund. | ein / eine / der | [[der Hund]]: masculine, so [[ein]].
        That’s a cat. | Das ist ___ Katze. | eine / ein / die | [[die Katze]]: feminine, so [[eine]].
        That’s a house. | Das ist ___ Haus. | ein / eine / das | [[das Haus]]: neuter, so [[ein]].
        That isn’t a problem. | Das ist ___ Problem. | kein / keine / nicht | “not a” is one word: [[kein]].
        That isn’t a door. | Das ist ___ Tür. | keine / kein / nicht | [[die Tür]]: feminine, so [[keine]].
        There are no books here. | Hier sind ___ Bücher. | keine / kein / nicht | Plural: [[keine]].
        That’s a city. | Das ist ___ Stadt. | eine / ein / der | [[die Stadt]]: feminine, so [[eine]].
        That isn’t a station. | Das ist ___ Bahnhof. | kein / keine / nicht | [[der Bahnhof]]: masculine, so [[kein]].
        Anna is a teacher. | Anna ist ___. | Lehrerin / eine Lehrerinnen / die Lehrerin | For jobs you leave out “a”. [[-in]] makes a woman of it.` },
    { id: "wohnen", t: 0, name: "I live in Berlin", kurz: "The endings of the verb", zu: "verben", wozu: "Most verbs work like this.", regel: "Take off [[-en]] and add the ending for the person: [[-e, -st, -t, -en, -t, -en]].",
      tafel: pers(["wohn{V:e}", "wohn{V:st}", "wohn{V:t}", "wohn{V:en}", "wohn{V:t}", "wohn{V:en}"]),
      bsp: `Ich wohn{V:e} in Berlin. = I live in Berlin.
        Was mach{V:st} du? = What are you doing?
        Sie lern{V:t} Deutsch. = She’s learning German.`,
      deutsch: "There is no “-ing” form: [[ich lerne]] is “I learn” and “I’m learning”. If you want to stress “right now”, add [[gerade]]: [[Ich lerne gerade]]. After t and d an e slips in, so you can say it: [[du arbeitest, er arbeitet]]. After s, ß and z [[du]] only adds [[-t]]: [[du heißt]] (your name is).",
      woerter: "wohnen = to live (somewhere); machen = to do, to make; lernen = to learn; arbeiten = to work; kaufen = to buy; trinken = to drink; heißen = to be called; Deutsch = German; Kaffee = coffee; was = what; wo = where",
      ueben: `I’m learning German. | Ich ___ Deutsch. | lerne / lernst / lernen | “I” ends in [[-e]].
        You live in Berlin. | Du ___ in Berlin. | wohnst / wohnt / wohne | [[du]] ends in [[-st]].
        Tom is buying a book. | Tom ___ ein Buch. | kauft / kaufst / kaufen | Tom is “he”: [[-t]].
        We drink coffee. | Wir ___ Kaffee. | trinken / trinkt / trinke | “we” ends in [[-en]].
        She works here. | Sie ___ hier. | arbeitet / arbeitt / arbeiten | After t an e slips in: [[arbeitet]].
        They work here. | Sie ___ hier. | arbeiten / arbeitet / arbeite | “they” ends in [[-en]].
        What are you (all) doing? | Was ___ ihr? | macht / machen / machst | [[ihr]] ends in [[-t]].
        My name is Tom. | Ich ___ Tom. | heiße / heiß / heißt | “I” ends in [[-e]].
        What does this mean? | Ich arbeite. | I’m working. / I worked. / You’re working. | One form for “I work” and “I’m working”.` },
    { id: "haben", t: 0, name: "I’m hungry", kurz: "The verb [[haben]]", zu: "verben", wozu: "To have, also with hunger and thirst.", regel: "[[haben]] loses its b with [[du]] and [[er, sie, es]]: [[du hast, er hat]].",
      tafel: pers(["hab{V:e}", "ha{V:st}", "ha{V:t}", "hab{V:en}", "hab{V:t}", "hab{V:en}"]),
      bsp: `Ich {V:habe} Hunger. = I’m hungry.
        {V:Hast} du Zeit? = Do you have time?
        Sie {V:hat} zwei Kinder. = She has two children.`,
      deutsch: "In German you “have” hunger, thirst and fear: [[Ich habe Hunger, Durst, Angst]]. You also “have” right: [[Du hast recht]] (you’re right). But your age you “are”: [[Ich bin zwanzig]] (I’m twenty). [[haben]] also helps to build the past.",
      woerter: "der Hunger = hunger; der Durst = thirst; die Zeit = time; Kinder = children; zwei = two; das Auto = car; die Angst = fear; recht haben = to be right; zwanzig = twenty",
      ueben: `I’m hungry. | Ich ___ Hunger. | habe / bin / hat | You “have” hunger.
        Do you have time? | ___ du Zeit? | Hast / Habst / Hat | [[du]] loses the b: [[hast]].
        Anna has a car. | Anna ___ ein Auto. | hat / habt / haben | “she” loses the b: [[hat]].
        We have two children. | Wir ___ zwei Kinder. | haben / habt / hat | “we” is like the basic form: [[haben]].
        Do you (all) have a car? | ___ ihr ein Auto? | Habt / Haben / Hat | [[ihr]] keeps the b: [[habt]].
        He’s thirsty. | Er ___ Durst. | hat / ist / habt | You “have” thirst.
        You’re right. | Du ___ recht. | hast / bist / hat | You “have” right.
        I’m twenty. | Ich ___ zwanzig. | bin / habe / hat | Your age you “are”: [[bin]].
        They have no time. | Sie ___ keine Zeit. | haben / hat / habt | “they”: [[haben]].` },
    { id: "zwei", t: 0, name: "The verb comes second", kurz: "The most important rule", zu: "satzbau", wozu: "Put what matters first, the verb stays put.", regel: "In a statement the verb is always the second building block. If something else comes first, the person follows the verb.",
      tafel: satz("Ich|who ; V:arbeite|verb ; heute|when ; hier|where", "Heute|when ; V:arbeite|verb ; ich|who ; hier|where"),
      bsp: `Heute {V:arbeite} ich. = Today I’m working.
        Jetzt {V:trinken} wir Kaffee. = Now we’re having coffee.
        In Berlin {V:wohnt} Tom. = Tom lives in Berlin.`,
      deutsch: "“Second” means the second building block, not the second word: [[Am Montag | {V:arbeite} | ich]] (on Monday I work). English keeps the person in front of the verb, German doesn’t: never [[Heute ich arbeite]]. [[und, aber, oder]] (and, but, or) don’t count as a block. When comes before where: [[Ich arbeite heute hier]].",
      woerter: "heute = today; jetzt = now; morgen = tomorrow; am Montag = on Monday; aber = but; immer = always; oft = often; gehen = to go; dann = then",
      ueben: `Today I’m working. | Heute ___. | arbeite ich / ich arbeite / arbeiten ich | First the day, then the verb.
        Now we’re learning German. | Jetzt ___ Deutsch. | lernen wir / wir lernen / lernt wir | The verb comes second.
        On Monday Tom is working. | Am Montag ___ Tom. | arbeitet / arbeiten / Arbeit | [[am Montag]] is one block, the verb is next.
        Tomorrow she’s buying a car. | Morgen ___ ein Auto. | kauft sie / sie kauft / kaufen sie | After [[morgen]] comes the verb.
        We often drink coffee. | Wir ___ Kaffee. | trinken oft / oft trinken / oft trinkt | Nothing slips in between person and verb.
        I’m working here today. | Ich arbeite ___. | heute hier / hier heute / heute ich hier | When comes before where.
        I’m tired, but I’m working. | Ich bin müde, aber ___. | ich arbeite / arbeite ich / arbeite | [[aber]] doesn’t count as a block.
        Then we go. | Dann ___. | gehen wir / wir gehen / geht wir | [[dann]] is the first block, then the verb.
        What does this mean? | Heute hat Anna Zeit. | Anna has time today. / Does Anna have time today? / Anna has time now. | The verb is second, so it is a statement.` },
    { id: "frage", t: 0, name: "Do you live here?", kurz: "Questions without “do”", zu: "fragen", wozu: "Asking is easy: just move the verb.", regel: "Yes/no question: the verb comes first. With a question word: the question word, then the verb.",
      tafel: satz("V:Wohnst|verb ; du|who ; hier?", "Wo|question word ; V:wohnst|verb ; du?|who"),
      bsp: `{V:Trinkst} du Kaffee? = Do you drink coffee?
        Wo {V:arbeitet} sie? = Where does she work?
        Warum {V:lernen} Sie Deutsch? = Why are you learning German? (formal)`,
      deutsch: "There is no “do” and no “does”. Careful, the words look alike: [[wer]] is “who”, [[wo]] is “where”. If someone asks you with a “not” and you want to say yes, say [[doch]]: [[Hast du keine Zeit? – Doch!]] (Don’t you have time? Yes, I do!)",
      woerter: "wer = who; wo = where; was = what; wann = when; warum = why; wie = how; woher = where from; kommen = to come; ja = yes; nein = no; nicht = not; doch = yes, I do (after a “not”)",
      ueben: `Do you live here? | ___ hier? | Wohnst du / Du wohnst / Tust du wohnen | The verb comes first, without “do”.
        Where does she live? | ___ wohnt sie? | Wo / Wer / Wie | “where” is [[wo]].
        Who is that? | ___ ist das? | Wer / Wo / Was | “who” is [[wer]].
        What are you doing? | Was ___? | machst du / du machst / machen du | Question word, verb, person.
        When are they coming? | ___ kommen sie? | Wann / Wenn / Warum | “when” in a question is [[wann]].
        Why isn’t Tom learning? | ___ lernt Tom nicht? | Warum / Wann / Wer | “why” is [[warum]].
        Does he have a car? | ___ ein Auto? | Hat er / Er hat / Tut er haben | The verb comes first, without “do”.
        Where are you from? | ___ kommst du? | Woher / Wo / Wer | “where from” is [[woher]].
        Don’t you have time? Yes, I do! | Hast du keine Zeit? ___! | Doch / Ja / Nein | Yes to a “not” question: [[doch]].` },

    { id: "nicht", t: 1, name: "Not today", kurz: "[[nicht]] or [[kein]]", zu: "fragen", wozu: "Say no in two ways.", regel: "[[kein]] denies a noun with “a” or without an article. [[nicht]] denies everything else.",
      tafel: tab("yes ; no", "[[Ich habe Zeit.]]|noun without an article ; [[Ich habe {V:keine} Zeit.]]|I don’t have time.", "[[Ich arbeite.]]|verb ; [[Ich arbeite {V:nicht}.]]|I’m not working.", "[[Das ist mein Auto.]]|noun with “my” ; [[Das ist {V:nicht} mein Auto.]]|That’s not my car."),
      bsp: `Ich trinke {V:kein} Wasser. = I don’t drink water.
        Tom kommt heute {V:nicht}. = Tom isn’t coming today.
        Das ist {V:nicht} gut. = That’s not good.`,
      deutsch: "Where does [[nicht]] go? To the end if it denies the whole sentence: [[Ich kenne Tom nicht]] (I don’t know Tom). But before a quality or a place: [[nicht müde, nicht hier, nicht in Berlin]]. Never use a “do” word: “I don’t know” is [[Ich weiß nicht]].",
      woerter: "nicht = not; gut = good; mein = my; kennen = to know (someone); ich weiß = I know (a fact); das Geld = money; das Wasser = water; nie = never; nichts = nothing",
      ueben: `I’m not working. | Ich arbeite ___. | nicht / kein / keine | It denies the verb: [[nicht]].
        I don’t have time. | Ich habe ___ Zeit. | keine / nicht / kein | A noun without an article: [[keine]].
        I’m not tired. | Ich bin ___ müde. | nicht / kein / keine | It denies a quality: [[nicht]].
        We have no money. | Wir haben ___ Geld. | kein / nicht / keine | [[das Geld]]: neuter, so [[kein]].
        I don’t know Tom. | Ich kenne ___. | Tom nicht / nicht Tom / kein Tom | [[nicht]] goes to the end.
        She doesn’t live in Berlin. | Sie wohnt ___. | nicht in Berlin / in Berlin kein / kein Berlin | [[nicht]] stands before the place.
        That’s not my dog. | Das ist ___ mein Hund. | nicht / kein / keine | Before “my”: [[nicht]].
        I don’t know. | Ich ___. | weiß nicht / tue nicht wissen / nicht weiß | Without “do”, and the verb comes second.
        He never works. | Er arbeitet ___. | nie / nicht nie / kein | [[nie]] is already “never”, one “no” is enough.` },
    { id: "plural", t: 1, name: "One and many", kurz: "Five ways to the plural", zu: "nomen", wozu: "There is no single plural ending, but there are patterns.", regel: "In the plural “the” is always [[die]]. Learn the plural together with the noun.",
      tafel: wandel("die Frau ; die Frau{V:en} ; woman", "der Tisch ; die Tisch{V:e} ; table", "das Buch ; die B{V:ü}ch{V:er} ; book", "das Auto ; die Auto{V:s} ; car", "der Lehrer ; die Lehrer ; teacher"),
      bsp: `Die Kinder sind müde. = The children are tired.
        Ich habe zwei Katze{V:n}. = I have two cats.
        Die Z{V:ü}g{V:e} sind neu. = The trains are new.`,
      deutsch: "Good to rely on: feminine words mostly take [[-n]] or [[-en]]. Masculine words mostly take [[-e]], often with two dots: [[der Bahnhof, die Bahnhöfe]]. Short neuter words often take [[-er]]: [[das Kind, die Kinder]]. Foreign words like [[Auto, Hotel, Café]] take [[-s]]. Words in [[-er, -en, -el, -chen]] mostly add nothing, some get two dots: [[der Apfel, die Äpfel]].",
      woerter: "der Zug = train; die Züge = trains; das Hotel = hotel; der Tag = day; drei = three; viele = many; die Blume = flower; der Apfel = apple; die Äpfel = apples",
      ueben: `two women | zwei ___ | Frauen / Fraus / Frauer | Feminine words mostly take [[-en]] or [[-n]].
        three flowers | drei ___ | Blumen / Blumes / Blumer | Feminine in [[-e]]: add [[-n]].
        two tables | zwei ___ | Tische / Tischs / Tischen | Masculine words mostly take [[-e]].
        many books | viele ___ | Bücher / Buchs / Bucher | Short neuter: two dots and [[-er]].
        three cars | drei ___ | Autos / Autoen / Autoer | Words like [[Auto]] take [[-s]].
        two teachers | zwei ___ | Lehrer / Lehrers / Lehreren | Words in [[-er]] stay the same.
        The dogs are here. | ___ Hunde sind hier. | Die / Der / Das | In the plural it is always [[die]].
        three days | drei ___ | Tage / Tags / Tager | Masculine words mostly take [[-e]].
        two girls | zwei ___ | Mädchen / Mädchens / Mädchene | Words in [[-chen]] stay the same.` },
    { id: "wechsel", t: 1, name: "He eats, he sleeps", kurz: "Verbs that change their vowel", zu: "verben", wozu: "Only two forms are different.", regel: "With [[du]] and [[er, sie, es]] some verbs change their vowel: e becomes [[i]] or [[ie]], a becomes [[ä]].",
      tafel: tabArt("eng", " ; [[essen]]|to eat ; [[lesen]]|to read ; [[schlafen]]|to sleep", "[[ich]] ; [[esse]] ; [[lese]] ; [[schlafe]]", "[[du]] ; [[{V:i}sst]] ; [[l{V:ie}st]] ; [[schl{V:ä}fst]]", "[[er, sie]] ; [[{V:i}sst]] ; [[l{V:ie}st]] ; [[schl{V:ä}ft]]", "[[wir]] ; [[essen]] ; [[lesen]] ; [[schlafen]]"),
      bsp: `Tom {V:isst} Brot. = Tom is eating bread.
        {V:Liest} du viel? = Do you read a lot?
        Das Kind {V:schläft}. = The child is sleeping.`,
      deutsch: "All other forms are regular: [[ihr esst, sie lesen]]. The most useful ones: [[sprechen, du sprichst]] (to speak), [[sehen, du siehst]] (to see), [[geben, du gibst]] (to give), [[nehmen, du nimmst]] (to take), [[fahren, du fährst]] (to go by car or train). Not every verb joins in: [[gehen, du gehst]] stays regular.",
      woerter: "essen = to eat; lesen = to read; schlafen = to sleep; sprechen = to speak; sehen = to see; nehmen = to take; fahren = to go (by car, train); viel = a lot; das Brot = bread; nach = to (a city)",
      ueben: `Anna is eating bread. | Anna ___ Brot. | isst / esst / essen | With “she” e becomes [[i]].
        Do you read a lot? | ___ du viel? | Liest / Lest / Lese | With [[du]] e becomes [[ie]].
        He sleeps a lot. | Er ___ viel. | schläft / schlaft / schlafe | With “he” a becomes [[ä]].
        I speak German. | Ich ___ Deutsch. | spreche / spriche / sprichst | [[ich]] never changes the vowel here.
        Do you speak German? | ___ du Deutsch? | Sprichst / Sprechst / Sprecht | With [[du]] e becomes [[i]].
        We’re going to Berlin. | Wir ___ nach Berlin. | fahren / fähren / fährt | “we” keeps the a.
        Tom is taking the book. | Tom ___ das Buch. | nimmt / nehmt / nehme | [[nehmen]]: [[er nimmt]].
        Do you (all) see the cat? | ___ ihr die Katze? | Seht / Sieht / Siehst | [[ihr]] keeps the vowel.
        She’s going home. | Sie ___ nach Hause. | geht / gieht / gäht | [[gehen]] is regular.` },
    { id: "modal", t: 1, name: "I can, want, must", kurz: "Five verbs, second verb at the end", zu: "modal", wozu: "Abilities, wishes and duties.", regel: "The second verb goes to the very end, in its basic form and without “to”.",
      tafel: satz("Ich ; V:kann|can ; heute ; nicht ; V:kommen|come") + tabArt("eng", " ; [[können]]|can ; [[wollen]]|want ; [[müssen]]|must", "[[ich, er, sie]] ; [[kann]] ; [[will]] ; [[muss]]", "[[du]] ; [[kannst]] ; [[willst]] ; [[musst]]", "[[wir, sie]] ; [[können]] ; [[wollen]] ; [[müssen]]", "[[ihr]] ; [[könnt]] ; [[wollt]] ; [[müsst]]"),
      bsp: `Ich {V:kann} gut {V:schwimmen}. = I can swim well.
        {V:Willst} du Kaffee {V:trinken}? = Do you want to drink coffee?
        Wir {V:müssen} jetzt {V:gehen}. = We have to go now.`,
      deutsch: "[[ich]] and [[er]] share one form, without an ending: [[ich kann, er kann]]. Two traps: [[ich will]] is “I want”, not “I will”. And [[ich muss nicht]] is “I don’t have to”. “Must not” is [[nicht dürfen]]: [[Du darfst hier nicht parken]] (you must not park here). [[dürfen]] is “to be allowed to”, [[sollen]] is “to be supposed to”.",
      woerter: "können = can; wollen = to want; müssen = must, to have to; dürfen, ich darf = to be allowed to, I may; sollen, ich soll = to be supposed to; schwimmen = to swim; parken = to park; bezahlen = to pay",
      ueben: `I can swim. | Ich kann ___. | schwimmen / zu schwimmen / schwimme | The basic form, without “to”.
        He has to work. | Er ___ arbeiten. | muss / musst / müssen | “he” has no ending: [[muss]].
        We want to eat now. | Wir ___. | wollen jetzt essen / wollen essen jetzt / jetzt wollen essen | The second verb goes to the very end.
        Do you want to come? | ___ du kommen? | Willst / Wirst / Wollst | [[wollen]]: [[du willst]].
        I don’t have to pay. | Ich ___ bezahlen. | muss nicht / darf nicht / will nicht | [[nicht müssen]] is “not have to”.
        You must not park here. | Du ___ hier nicht parken. | darfst / musst / kannst | “must not” is [[nicht dürfen]].
        Can you (all) read? | ___ ihr lesen? | Könnt / Kannt / Können | [[ihr]] has ö and [[-t]]: [[könnt]].
        May I sleep here? | ___ ich hier schlafen? | Darf / Muss / Will | “may” is [[dürfen]]: [[ich darf]].
        What does this mean? | Er will gehen. | He wants to go. / He will go. / He has to go. | [[will]] is “wants”.` },
    { id: "trennbar", t: 1, name: "I get up at seven", kurz: "Verbs that split in two", zu: "satzbau", wozu: "Like “get up” and “call up” in English.", regel: "The small word splits off and goes to the end: [[aufstehen, ich stehe auf]].",
      tafel: satz("Ich ; V:stehe|get ; um sieben ; V:auf|up") + tab("", "[[{V:auf}stehen]]|to get up ; [[{V:an}rufen]]|to call", "[[{V:ein}kaufen]]|to go shopping ; [[{V:mit}kommen]]|to come along"),
      bsp: `Ich {V:rufe} dich morgen {V:an}. = I’ll call you tomorrow.
        {V:Kommst} du {V:mit}? = Are you coming along?
        Der Zug {V:kommt} um acht {V:an}. = The train arrives at eight.`,
      deutsch: "With a second verb it stays in one piece: [[Ich muss früh aufstehen]] (I have to get up early). You hear the difference: verbs that split are stressed on the small word, [[AUFstehen]]. Small beginnings like [[be-, ver-, er-, ent-, ge-]] never split off: [[Ich verstehe das nicht]] (I don’t understand that).",
      woerter: "aufstehen = to get up; anrufen = to call; einkaufen = to go shopping; mitkommen = to come along; ankommen = to arrive; verstehen = to understand; um sieben = at seven; früh = early; dich = you (object)",
      ueben: `I get up at seven. | Ich stehe um sieben ___. | auf / an / – | [[aufstehen]]: [[auf]] goes to the end.
        Are you coming along? | Kommst du ___? | mit / an / auf | [[mitkommen]]: [[mit]] goes to the end.
        She’s calling today. | Sie ___. | ruft heute an / anruft heute / ruft an heute | The small word goes to the very end.
        We’re going shopping now. | Wir ___ jetzt ein. | kaufen / einkaufen / kauft | [[ein]] is already at the end, [[kaufen]] remains.
        I have to get up early. | Ich muss früh ___. | aufstehen / stehen auf / stehe auf | With a second verb it stays in one piece.
        When does the train arrive? | Wann kommt der Zug ___? | an / mit / auf | [[ankommen]]: [[an]] goes to the end.
        I don’t understand that. | Ich ___ nicht. | verstehe das / stehe das ver / das verstehe | [[ver-]] never splits off.
        Can you call tomorrow? | Kannst du morgen ___? | anrufen / rufen an / rufst an | At the end it stays in one piece.
        What does this mean? | Er ruft Anna an. | He’s calling Anna. / He’s shouting at Anna. / Anna is calling him. | [[anrufen]] is “to call (by phone)”.` },
    { id: "gern", t: 1, name: "I like it", kurz: "[[gern, mag, möchte]]", zu: "modal", wozu: "Three ways to say what you like and would like.", regel: "Like doing something: verb and [[gern]]. Like a thing or a person: [[ich mag]]. Would like: [[ich möchte]].",
      tafel: tab("", "[[Ich lese {V:gern}.]] ; I like reading.", "[[Ich {V:mag} Hunde.]] ; I like dogs.", "[[Ich {V:möchte} Tee.]] ; I would like tea.", "[[Ich {V:möchte} gehen.]] ; I would like to go."),
      bsp: `Tom schwimmt {V:gern}. = Tom likes swimming.
        {V:Magst} du Kaffee? = Do you like coffee?
        Wir {V:möchten} bezahlen. = We would like to pay.`,
      deutsch: "[[gern]] is a small word, roughly “gladly”: [[Ich koche gern]] is “I cook gladly”. “Don’t like doing” is [[nicht gern]]. “Prefer” is [[lieber]]: [[Ich trinke lieber Tee]] (I prefer tea). The forms: [[ich mag, du magst, er mag, wir mögen]] and [[ich möchte, du möchtest, er möchte, wir möchten]].",
      woerter: "gern = gladly; mögen = to like; ich möchte = I would like; lieber = rather; der Tee = tea; kochen = to cook; tanzen = to dance; die Musik = music",
      ueben: `I like reading. | Ich lese ___. | gern / mag / gut | Like doing something: verb and [[gern]].
        I like dogs. | Ich ___ Hunde. | mag / gern / möge | Like a thing or an animal: [[ich mag]].
        I would like tea. | Ich ___ Tee. | möchte / mag / will | “would like” is [[möchte]].
        Do you like Tom? | ___ du Tom? | Magst / Möchtest / Mögst | “like” a person: [[du magst]].
        We like dancing. | Wir ___. | tanzen gern / mögen gern / gern tanzen | Verb and [[gern]], and the verb comes second.
        Would you like to come? | ___ du kommen? | Möchtest / Magst / Möchtet | “would like” with [[du]]: [[möchtest]].
        I don’t like cooking. | Ich koche ___. | nicht gern / gern kein / kein gern | “don’t like doing” is [[nicht gern]].
        I prefer coffee. | Ich trinke ___ Kaffee. | lieber / gern / mehr | “prefer” is [[lieber]].
        She would like to sleep. | Sie ___ schlafen. | möchte / möchten / möchtet | “she” takes the same form as [[ich]].` },

    { id: "akk", t: 2, name: "I see the dog", kurz: "[[der]] becomes [[den]]", zu: "faelle", wozu: "The accusative: what the action is aimed at.", regel: "Only masculine words change: [[der]] becomes [[den]], [[ein]] becomes [[einen]]. Everything else stays the same.",
      tafel: tab(" ; who does it? ; whom, what?", "m:masc. ; [[der, ein Hund]] ; [[d{A:en}, ein{A:en} Hund]]", "f:fem. ; [[die, eine Katze]] ; [[die, eine Katze]]", "n:neuter ; [[das, ein Auto]] ; [[das, ein Auto]]", "plural ; [[die Kinder]] ; [[die Kinder]]"),
      bsp: `Ich sehe d{A:en} Hund. = I see the dog.
        Sie kauft ein{A:en} Tisch. = She’s buying a table.
        Ich habe kein{A:en} Bruder. = I don’t have a brother.`,
      deutsch: "Because the ending shows who is who, German can turn things round: [[Den Hund sieht die Katze]] means the cat sees the dog. After [[sein]] nothing changes: [[Das ist der Hund]]. [[es gibt]] (there is, there are) also takes the accusative: [[Es gibt einen Park]]. [[mein]] and [[kein]] go like [[ein]]: [[meinen, keinen]].",
      woerter: "der Bruder = brother; der Park = park; suchen = to look for; brauchen = to need; finden = to find; der Schlüssel = key; es gibt = there is, there are; der Kuchen = cake",
      ueben: `I see the dog. | Ich sehe ___ Hund. | den / der / dem | [[der]] becomes [[den]].
        She has a brother. | Sie hat ___ Bruder. | einen / ein / eine | [[ein]] becomes [[einen]].
        I’m buying the car. | Ich kaufe ___ Auto. | das / den / der | Neuter doesn’t change.
        We’re looking for the cat. | Wir suchen ___ Katze. | die / den / der | Feminine doesn’t change.
        The dog is here. | ___ Hund ist hier. | Der / Den / Das | The dog is the one who “does” it: [[der]].
        I need the key. | Ich brauche ___ Schlüssel. | den / der / das | [[der Schlüssel]] becomes [[den]].
        There is a park here. | Hier gibt es ___ Park. | einen / ein / der | After [[es gibt]]: accusative.
        That’s a cake. | Das ist ___ Kuchen. | ein / einen / eine | After [[sein]] nothing changes.
        What does this mean? | Den Mann sieht die Frau. | The woman sees the man. / The man sees the woman. / The man and the woman see. | [[den]] shows that he is the one who is seen.` },
    { id: "mich", t: 2, name: "I see him", kurz: "[[mich, dich, ihn]]", zu: "pronomen", wozu: "Don’t say every name twice.", regel: "“Me, you, him” are [[mich, dich, ihn]]. “Her” and “it” look the same as “she” and “it”.",
      tafel: tab("", "[[ich]] ; [[m{A:ich}]]|me ; [[wir]] ; [[uns]]|us", "[[du]] ; [[d{A:ich}]]|you ; [[ihr]] ; [[euch]]|you (all)", "[[er]] ; [[ih{A:n}]]|him ; [[sie]] ; [[sie]]|them", "[[sie, es]] ; [[sie, es]]|her, it ; [[Sie]] ; [[Sie]]|you (formal)"),
      bsp: `Ich sehe {A:ihn}. = I see him.
        Kennst du {A:mich}? = Do you know me?
        Der Tisch? Ich kaufe {A:ihn}. = The table? I’ll buy it.`,
      deutsch: "For things the gender counts again: [[der Schlüssel, ich suche {A:ihn}; die Tasche, ich suche {A:sie}; das Buch, ich suche {A:es}]]. In English all three are “it”. After [[für]] (for), [[ohne]] (without), [[durch]] (through), [[gegen]] (against) and [[um]] (around) you always use these forms: [[für mich, ohne dich]].",
      woerter: "für = for; ohne = without; lieben = to love; die Tasche = bag; besuchen = to visit; hören = to hear; der Brief = letter",
      ueben: `I love you. | Ich liebe ___. | dich / du / dir | “you” as the goal is [[dich]].
        Do you see me? | Siehst du ___? | mich / ich / mir | “me” is [[mich]].
        We know him. | Wir kennen ___. | ihn / er / ihm | “him” is [[ihn]].
        The bag? I’m looking for it. | Die Tasche? Ich suche ___. | sie / es / ihn | [[die Tasche]] is feminine: [[sie]].
        The letter? I’m reading it. | Der Brief? Ich lese ___. | ihn / es / er | [[der Brief]] is masculine: [[ihn]].
        The car? I’ll buy it. | Das Auto? Ich kaufe ___. | es / ihn / sie | [[das Auto]] is neuter: [[es]].
        They’re visiting us. | Sie besuchen ___. | uns / wir / euch | “us” is [[uns]].
        That’s for you. | Das ist für ___. | dich / du / dir | After [[für]]: accusative.
        He’s going without me. | Er geht ohne ___. | mich / ich / mir | After [[ohne]]: accusative.` },
    { id: "dativ", t: 2, name: "I help the man", kurz: "[[dem, der, den]]", zu: "faelle", wozu: "The dative: who gets something.", regel: "In the dative [[der]] and [[das]] become [[dem]], [[die]] becomes [[der]], and the plural [[die]] becomes [[den]].",
      tafel: tab(" ; the ; to the ; to a", "m:masc. ; [[der Mann]] ; [[d{D:em} Mann]] ; [[ein{D:em} Mann]]", "f:fem. ; [[die Frau]] ; [[d{D:er} Frau]] ; [[ein{D:er} Frau]]", "n:neuter ; [[das Kind]] ; [[d{D:em} Kind]] ; [[ein{D:em} Kind]]", "plural ; [[die Kinder]] ; [[d{D:en} Kinder{D:n}]] ; –"),
      bsp: `Ich gebe d{D:em} Kind einen Apfel. = I give the child an apple.
        Er hilft ein{D:er} Frau. = He’s helping a woman.
        Sie antwortet d{D:en} Kinder{D:n}. = She answers the children.`,
      deutsch: "Think of “to”: I give an apple to the child. The person mostly comes first, then the thing. Some verbs always take the dative, although English has no “to”: [[helfen]] (to help), [[danken]] (to thank), [[antworten]] (to answer). [[gehören]] (to belong to) takes it too. In the plural the noun also gets an [[-n]], unless it already ends in -n or -s: [[den Freunden, den Autos]].",
      woerter: "geben, er gibt = to give, he gives; helfen, er hilft = to help, he helps; danken = to thank; antworten = to answer; gehören = to belong to; zeigen = to show; die Schwester = sister; der Freund = friend",
      ueben: `I’m helping the man. | Ich helfe ___ Mann. | dem / den / der | [[helfen]] takes the dative: [[dem]].
        He’s helping the woman. | Er hilft ___ Frau. | der / die / dem | Feminine in the dative: [[der]].
        I give the child an apple. | Ich gebe ___ Kind einen Apfel. | dem / das / den | To whom? Neuter: [[dem]].
        She’s thanking a friend (man). | Sie dankt ___ Freund. | einem / einen / einer | [[danken]] takes the dative: [[einem]].
        We answer the children. | Wir antworten ___ Kindern. | den / die / dem | Plural in the dative: [[den]].
        I show the woman the key. | Ich zeige der Frau ___ Schlüssel. | den / dem / der | The key is the thing you show: accusative.
        The dog belongs to a woman. | Der Hund gehört ___ Frau. | einer / eine / einem | Feminine in the dative: [[einer]].
        I’m helping the friends. | Ich helfe den ___. | Freunden / Freunde / Freund | In the dative plural the noun gets [[-n]].
        What does this mean? | Dem Mann hilft Anna. | Anna is helping the man. / The man is helping Anna. / The man needs Anna. | [[dem]] shows who gets the help.` },
    { id: "mir", t: 2, name: "It hurts me, it pleases me", kurz: "[[mir, dir, ihm]]", zu: "pronomen", wozu: "Many everyday phrases need “to me”.", regel: "“To me, to you, to him, to her” are [[mir, dir, ihm, ihr]].",
      tafel: tab("", "[[ich]] ; [[m{D:ir}]]|to me ; [[wir]] ; [[uns]]|to us", "[[du]] ; [[d{D:ir}]]|to you ; [[ihr]] ; [[euch]]|to you (all)", "[[er, es]] ; [[ih{D:m}]]|to him, it ; [[sie]] ; [[ih{D:nen}]]|to them", "[[sie]] ; [[ih{D:r}]]|to her ; [[Sie]] ; [[Ih{D:nen}]]|to you (formal)"),
      bsp: `Wie geht es {D:dir}? = How are you?
        Das gefällt {D:mir}. = I like that.
        Kannst du {D:mir} helfen? = Can you help me?`,
      deutsch: "[[Es geht mir gut]] is word for word “it goes well to me”. For “I’m cold” say [[Mir ist kalt]], because [[Ich bin kalt]] is about your character or your skin. Also useful: [[Das tut mir leid]] (I’m sorry), [[Es schmeckt mir]] (it tastes good to me). When you like something you have just seen, say [[gefallen]]: [[Die Stadt gefällt mir]].",
      woerter: "Wie geht es dir? = How are you?; gefallen, es gefällt mir = to please, I like it; schmecken = to taste (good); kalt = cold; warm = warm; es tut mir weh = it hurts (me); schreiben = to write; das Bild = picture",
      ueben: `Can you help me? | Kannst du ___ helfen? | mir / mich / ich | [[helfen]] takes the dative: [[mir]].
        How are you? | Wie geht es ___? | dir / dich / du | It “goes to you”: [[dir]].
        I’m cold. | ___ ist kalt. | Mir / Ich / Mich | You say “to me is cold”.
        I’m helping her. | Ich helfe ___. | ihr / sie / ihm | “to her” is [[ihr]].
        She’s writing to him. | Sie schreibt ___. | ihm / ihn / ihr | “to him” is [[ihm]].
        We like the picture. | Das Bild gefällt ___. | uns / wir / euch | The picture “pleases us”.
        Do you like the car? | ___ dir das Auto? | Gefällt / Gefällst / Mag | The car does the pleasing: [[gefällt]].
        I give them the key. | Ich gebe ___ den Schlüssel. | ihnen / sie / ihr | “to them” is [[ihnen]].
        How are you? (formal) | Wie geht es ___? | Ihnen / Sie / Ihr | Formal “to you” is [[Ihnen]].` },
    { id: "praep", t: 2, name: "With, from, to", kurz: "Prepositions decide the case", zu: "praep", wozu: "Eight small words that always take the dative.", regel: "After [[aus, bei, mit, nach, seit, von, zu]] and [[gegenüber]] always use the dative.",
      tafel: tab("", "[[aus]]|out of, from ; [[mit]]|with, by ; [[von]]|from, of", "[[bei]]|at, near ; [[nach]]|to, after ; [[zu]]|to", "[[seit]]|for, since ; [[gegenüber]]|opposite ; "),
      bsp: `Ich fahre mit d{D:em} Bus. = I go by bus.
        Wir gehen zu ein{D:er} Freundin. = We’re going to a friend’s.
        Sie wohnt bei ih{D:ren} Eltern. = She lives with her parents.`,
      deutsch: "Some merge with the article: [[zu dem]] becomes [[zum]], [[zu der]] becomes [[zur]], [[bei dem]] becomes [[beim]], [[von dem]] becomes [[vom]]. “To” has two faces: [[nach]] for cities and countries ([[nach Berlin]]), [[zu]] for people and most places ([[zum Arzt, zur Schule]]). But [[nach Hause]] is “home”. For something that still goes on, take [[seit]] and the present: [[Ich wohne seit zwei Jahren hier]] (I have lived here for two years).",
      woerter: "der Bus = bus; die Freundin = friend (woman); die Eltern = parents; der Arzt = doctor; die Schule = school; das Jahr = year; nach Hause = (to) home; Italien = Italy",
      ueben: `I go by bus. | Ich fahre mit ___ Bus. | dem / den / der | After [[mit]]: dative.
        She’s coming from the school. | Sie kommt aus ___ Schule. | der / die / dem | After [[aus]]: dative, feminine.
        We’re going to Italy. | Wir fahren ___ Italien. | nach / zu / bei | Countries: [[nach]].
        I’m going to the doctor. | Ich gehe ___ Arzt. | zum / nach / zur | People: [[zu]], and [[zu dem]] becomes [[zum]].
        He’s going to school. | Er geht ___ Schule. | zur / zum / nach | [[zu der]] becomes [[zur]].
        I have lived here for two years. | Ich wohne ___ zwei Jahren hier. | seit / für / von | It still goes on: [[seit]].
        She’s coming with me. | Sie kommt mit ___. | mir / mich / ich | After [[mit]]: dative.
        I’m going home. | Ich gehe ___ Hause. | nach / zu / zum | “home” with movement is [[nach Hause]].
        We live with a friend (woman). | Wir wohnen bei ___ Freundin. | einer / eine / einem | After [[bei]]: dative, feminine.` },
    { id: "wohin", t: 2, name: "Into the school, in the school", kurz: "One word, two cases", zu: "praep", wozu: "In German you can hear whether you are going there or already are there.", regel: "Where to? Accusative. Where? Dative. This goes for [[in, an, auf, unter, über, vor, hinter, neben, zwischen]].",
      tafel: tab("A:where to? ; D:where?", "[[in d{A:ie} Schule]]|to school ; [[in d{D:er} Schule]]|at school", "[[in{A:s} Kino]]|to the cinema ; [[i{D:m} Kino]]|at the cinema", "[[auf d{A:en} Tisch]]|onto the table ; [[auf d{D:em} Tisch]]|on the table"),
      bsp: `Ich gehe in{A:s} Kino. = I’m going to the cinema.
        Ich bin i{D:m} Kino. = I’m at the cinema.
        Das Buch liegt auf d{D:em} Tisch. = The book is on the table.`,
      deutsch: "[[in das]] becomes [[ins]], [[in dem]] becomes [[im]], [[an das]] becomes [[ans]], [[an dem]] becomes [[am]]. It is not about moving, but about getting somewhere new: [[Wir tanzen im Park]] (we dance in the park, and stay in it). Two pairs of verbs go with it: [[legen]] (to lay, where to) and [[liegen]] (to lie, where), [[stellen]] (to put) and [[stehen]] (to stand).",
      woerter: "das Kino = cinema; der Garten = garden; auf = on; unter = under; an = at, on (a wall, the sea); liegen = to lie, to be (lying); legen = to lay, to put; das Bett = bed; das Meer = sea",
      ueben: `I’m going to the cinema. | Ich gehe ___ Kino. | ins / im / in | Where to? [[in das]] becomes [[ins]].
        I’m at the cinema. | Ich bin ___ Kino. | im / ins / in | Where? [[in dem]] becomes [[im]].
        She’s at school. | Sie ist in ___ Schule. | der / die / dem | Where? Dative, feminine: [[der]].
        The children are going to school. | Die Kinder gehen in ___ Schule. | die / der / den | Where to? Accusative: [[die]].
        The key is on the table. | Der Schlüssel liegt auf ___ Tisch. | dem / den / der | Where? Dative: [[dem]].
        I put the key on the table. | Ich lege den Schlüssel auf ___ Tisch. | den / dem / der | Where to? Accusative: [[den]].
        The cat is sleeping under the bed. | Die Katze schläft unter ___ Bett. | dem / das / den | Where? Dative, neuter.
        We’re going into the garden. | Wir gehen in ___ Garten. | den / dem / der | Where to? Accusative: [[den]].
        They’re dancing in the park. | Sie tanzen ___ Park. | im / in den / ins | They stay in it. Where? [[im]].` },
    { id: "meins", t: 2, name: "My and your", kurz: "[[mein, dein, sein, ihr]]", zu: "pronomen", wozu: "Say whose it is.", regel: "[[mein]] and the others take the same endings as [[ein]].",
      tafel: tab("", "[[ich]] ; [[{V:mein}]]|my ; [[wir]] ; [[{V:unser}]]|our", "[[du]] ; [[{V:dein}]]|your ; [[ihr]] ; [[{V:euer}]]|your (all)", "[[er, es]] ; [[{V:sein}]]|his, its ; [[sie]] ; [[{V:ihr}]]|their", "[[sie]] ; [[{V:ihr}]]|her ; [[Sie]] ; [[{V:Ihr}]]|your (formal)"),
      bsp: `Mein{f:e} Schwester wohnt hier. = My sister lives here.
        Ich suche mein{A:en} Schlüssel. = I’m looking for my key.
        Das ist Annas Auto. = That’s Anna’s car.`,
      deutsch: "Two things to look at: who owns it gives you the word, what is owned gives you the ending: [[sein Bruder, sein{f:e} Schwester]]. In the plural it is [[-e]]: [[meine Bücher]], but [[-en]] in the dative: [[mit meinen Eltern]]. With names you add an -s, without an apostrophe: [[Annas Bruder]]. For everything else “of” is [[von]] with the dative, or the genitive in good writing: [[das Auto meines Bruders]] (my brother’s car).",
      woerter: "die Mutter = mother; der Vater = father; die Familie = family; das Zimmer = room; der Name = name; das Handy = mobile phone",
      ueben: `my brother | ___ Bruder | mein / meine / meinen | [[der Bruder]]: like [[ein]].
        my sister | ___ Schwester | meine / mein / meiner | [[die Schwester]]: like [[eine]].
        his mother | ___ Mutter | seine / ihre / sein | It’s his, and [[Mutter]] is feminine: [[seine]].
        her father | ___ Vater | ihr / sein / ihre | It’s hers, and [[Vater]] is masculine: [[ihr]].
        our books | ___ Bücher | unsere / unser / ihre | Plural: [[-e]].
        I’m looking for your key. | Ich suche ___ Schlüssel. | deinen / dein / deine | Accusative, masculine: like [[einen]].
        Tom’s room | ___ Zimmer | Toms / Tom’s / Toms’ | An -s, without an apostrophe.
        Is that your phone? (formal) | Ist das ___ Handy? | Ihr / Sie / dein | Formal “your” is [[Ihr]] with a capital letter.
        with my family | mit ___ Familie | meiner / meine / meinem | After [[mit]]: dative, feminine, like [[einer]].` },

    { id: "perfekt", t: 3, name: "What I did yesterday", kurz: "[[haben]] and [[ge-…-t]]", zu: "zeiten", wozu: "The past tense you need for talking.", regel: "[[haben]] in second place, the past participle at the very end: [[Ich habe gestern gearbeitet]].",
      tafel: satz("Ich ; V:habe|have ; gestern|yesterday ; V:gearbeitet|worked") + wandel("machen ; {V:ge}mach{V:t} ; to do", "kaufen ; {V:ge}kauf{V:t} ; to buy", "essen ; {V:ge}gess{V:en} ; to eat", "lesen ; {V:ge}les{V:en} ; to read"),
      bsp: `Ich {V:habe} ein Buch {V:gekauft}. = I bought a book.
        Was {V:hast} du gestern {V:gemacht}? = What did you do yesterday?
        Wir {V:haben} schon {V:gegessen}. = We have already eaten.`,
      deutsch: "It looks like “I have bought”, but it is the normal past in speech: [[Gestern habe ich ein Buch gekauft]] (I bought a book yesterday). Regular verbs take [[ge-…-t]], irregular ones mostly [[ge-…-en]], often with a new vowel: [[trinken, getrunken; finden, gefunden]]. Verbs that split put [[ge]] in the middle: [[eingekauft, angerufen]]. No [[ge]] after [[be-, ver-, er-]] and in verbs in [[-ieren]]: [[verstanden, bezahlt, telefoniert]].",
      woerter: "gestern = yesterday; schon = already; gesehen = seen; geschrieben = written; getrunken = drunk; gesprochen = spoken; geschlafen = slept; telefonieren = to phone; spielen = to play",
      ueben: `I bought a book. | Ich habe ein Buch ___. | gekauft / gekaufen / kaufte | Regular: [[ge-…-t]].
        She worked yesterday. | Sie ___ gestern gearbeitet. | hat / ist / habt | [[haben]] with “she”: [[hat]].
        What did you do? | Was hast du ___? | gemacht / machen / gemachen | Regular: [[gemacht]].
        We have already eaten. | Wir haben schon ___. | gegessen / geesst / essen | Irregular: [[gegessen]].
        I saw Tom. | Ich ___. | habe Tom gesehen / habe gesehen Tom / gesehen habe Tom | The past participle goes to the very end.
        The children played. | Die Kinder haben ___. | gespielt / gespielen / spielt | Regular: [[ge-…-t]].
        I paid. | Ich habe ___. | bezahlt / gebezahlt / bezahlen | No [[ge]] after [[be-]].
        She called. | Sie hat ___. | angerufen / geanrufen / anruft | [[ge]] goes in the middle: [[an-ge-rufen]].
        What does this mean? | Ich habe viel geschlafen. | I slept a lot. / I have to sleep a lot. / I sleep a lot. | [[haben]] and [[ge-]]: past.` },
    { id: "perfektsein", t: 3, name: "I went, I stayed", kurz: "The past with [[sein]]", zu: "zeiten", wozu: "A small group uses “to be” instead of “to have”.", regel: "If you get from A to B, or something changes, use [[sein]]: [[Ich bin gegangen]].",
      tafel: tab("", "[[Ich {V:bin} gegangen.]]|I went. ; [[Ich {V:bin} gefahren.]]|I went (by car, train).", "[[Ich {V:bin} gekommen.]]|I came. ; [[Ich {V:bin} geflogen.]]|I flew.", "[[Ich {V:bin} aufgestanden.]]|I got up. ; [[Ich {V:bin} eingeschlafen.]]|I fell asleep.", "[[Ich {V:bin} geblieben.]]|I stayed. ; [[Ich {V:bin} gewesen.]]|I was."),
      bsp: `Anna {V:ist} nach Berlin {V:gefahren}. = Anna went to Berlin.
        Wann {V:bist} du {V:gekommen}? = When did you come?
        Wir {V:sind} zu Hause {V:geblieben}. = We stayed at home.`,
      deutsch: "Moving alone is not enough, you have to get somewhere: [[Ich bin nach Hause gelaufen]] (I walked home), but [[Ich habe getanzt]] (I danced). Two verbs belong to the group although nothing moves: [[bleiben]] (to stay) and [[sein]] (to be). Also with [[sein]]: [[passieren]] (to happen) and [[werden]] (to become): [[Was ist passiert?]] (What happened?)",
      woerter: "gegangen = gone; gefahren = gone (by car, train); gekommen = come; geblieben = stayed; angekommen = arrived; fliegen, geflogen = to fly, flown; aufgestanden = got up; laufen, gelaufen = to walk, to run; passieren = to happen; bleiben = to stay",
      ueben: `Tom went home. | Tom ___ nach Hause gegangen. | ist / hat / sind | From A to B: [[sein]].
        I stayed here. | Ich ___ hier geblieben. | bin / habe / ist | [[bleiben]] takes [[sein]].
        We went to Berlin by car. | Wir ___ nach Berlin gefahren. | sind / haben / seid | From A to B: [[sein]].
        She bought bread. | Sie ___ Brot gekauft. | hat / ist / sind | Nothing moves from A to B: [[haben]].
        When did you get up? | Wann ___ du aufgestanden? | bist / hast / ist | Something changes: [[sein]].
        What happened? | Was ___ passiert? | ist / hat / wird | [[passieren]] takes [[sein]].
        The train has arrived. | Der Zug ist ___. | angekommen / geankommen / ankommen | [[ge]] goes in the middle: [[an-ge-kommen]].
        They danced. | Sie ___ getanzt. | haben / sind / hat | They get nowhere new: [[haben]].
        Did you fly? | Bist du ___? | geflogen / gefliegt / fliegen | Irregular: [[geflogen]].` },
    { id: "war", t: 3, name: "I was, I had", kurz: "[[war, hatte, konnte]]", zu: "zeiten", wozu: "For a few verbs there is a shorter past.", regel: "With [[sein, haben]] and the verbs like [[können]] people mostly use the short past, in speech too.",
      tafel: tabArt("eng", " ; [[sein]] ; [[haben]] ; [[können]]", "[[ich, er, sie]] ; [[war]] ; [[hatte]] ; [[konnte]]", "[[du]] ; [[war{V:st}]] ; [[hatte{V:st}]] ; [[konnte{V:st}]]", "[[wir, sie]] ; [[war{V:en}]] ; [[hatte{V:n}]] ; [[konnte{V:n}]]", "[[ihr]] ; [[war{V:t}]] ; [[hatte{V:t}]] ; [[konnte{V:t}]]"),
      bsp: `Ich {V:war} müde. = I was tired.
        Wir {V:hatten} keine Zeit. = We had no time.
        Er {V:konnte} nicht kommen. = He couldn’t come.`,
      deutsch: "The others of that group: [[ich musste, wollte, durfte, sollte]]. All verbs have this form, but for most of them you meet it in books and news: [[machte]] (did), [[ging]] (went), [[kam]] (came), [[sagte]] (said). Speaking or writing, the meaning is the same: [[ich ging]] and [[ich bin gegangen]] are both “I went”.",
      woerter: "ich war = I was; ich hatte = I had; ich konnte = I could; ich musste = I had to; ich wollte = I wanted; krank = ill; klein = small; es gab = there was, there were",
      ueben: `I was at home. | Ich ___ zu Hause. | war / bin / hatte | The past of [[ich bin]]: [[ich war]].
        We were tired. | Wir ___ müde. | waren / war / wart | “we”: [[waren]].
        She had a dog. | Sie ___ einen Hund. | hatte / hat / hatten | The past of [[sie hat]]: [[sie hatte]].
        Were you ill? | ___ du krank? | Warst / Bist / Wart | [[du]] ends in [[-st]]: [[warst]].
        I couldn’t sleep. | Ich ___ nicht schlafen. | konnte / kann / könne | The past of [[ich kann]]: [[ich konnte]].
        They had no money. | Sie ___ kein Geld. | hatten / haben / hattet | “they”: [[hatten]].
        He had to work. | Er ___ arbeiten. | musste / muss / müsste | The past of [[er muss]]: [[er musste]].
        You (all) were small. | Ihr ___ klein. | wart / waren / warst | [[ihr]] ends in [[-t]]: [[wart]].
        What does this mean? | Er wollte gehen. | He wanted to go. / He would go. / He wants to go. | [[wollte]] is the past of [[will]].` },
    { id: "werden", t: 3, name: "Tomorrow", kurz: "The present, or [[werden]]", zu: "zeiten", wozu: "Plans, promises and guesses.", regel: "If it is clear that you mean the future, the present is enough: [[Ich komme morgen]]. For promises and predictions take [[werden]], with the second verb at the end.",
      tafel: pers(["werde", "w{V:i}rst", "w{V:i}rd", "werden", "werdet", "werden"]) + satz("Ich ; V:werde|will ; dich ; V:anrufen|call"),
      bsp: `Morgen {V:fahre} ich nach Berlin. = Tomorrow I’m going to Berlin.
        Ich {V:werde} das nie {V:verstehen}. = I will never understand that.
        Es {V:wird} regnen. = It will rain.`,
      deutsch: "[[ich will]] is never the future, it is “I want”. On its own, [[werden]] is “to become, to get”: [[Es wird kalt]] (it’s getting cold), [[Sie wird Ärztin]] (she’s going to be a doctor). With [[wohl]] it is a guess: [[Er wird wohl zu Hause sein]] (he’s probably at home).",
      woerter: "ich werde = I will; regnen = to rain; bald = soon; nächste Woche = next week; später = later; warten = to wait; das Wetter = weather",
      ueben: `Tomorrow I’m going to Berlin. | Morgen ___ ich nach Berlin. | fahre / will / werde | With a time word the present is enough.
        It will rain. | Es ___ regnen. | wird / will / werdet | [[werden]] with “it”: [[wird]].
        I will never understand that. | Ich ___ das nie verstehen. | werde / will / wird | “I will” is [[ich werde]].
        You will see. | Du ___ sehen. | wirst / willst / werdest | [[werden]] with [[du]]: [[wirst]].
        We will wait. | Wir ___. | werden warten / wollen warten / werden zu warten | [[werden]] and the basic form, without “to”.
        It’s getting cold. | Es ___ kalt. | wird / ist / will | On its own [[werden]] is “to get”.
        She’s coming later. | Sie ___ später. | kommt / will kommen / kam | With a time word the present is enough.
        You (all) will be tired. | Ihr werdet müde ___. | sein / seid / zu sein | At the end the basic form: [[sein]].
        What does this mean? | Ich will warten. | I want to wait. / I will wait. / I’m waiting. | [[ich will]] is “I want”.` },
    { id: "weil", t: 4, name: "Because I’m tired", kurz: "The verb goes to the end", zu: "verbinden", wozu: "Give reasons and join two thoughts.", regel: "After [[weil, dass, wenn, ob]] the verb goes to the very end of its part.",
      tafel: satz("Ich schlafe, ; weil|because ; ich ; müde ; V:bin|am") + satz("Wenn|if, when ; es ; V:regnet,|rains ; V:bleibe|stay ; ich ; hier"),
      bsp: `Ich lerne Deutsch, weil ich in Berlin {V:wohne}. = I’m learning German because I live in Berlin.
        Ich weiß, dass er krank {V:ist}. = I know that he’s ill.
        Wenn du Zeit {V:hast}, komm mit! = If you have time, come along!`,
      deutsch: "If this part comes first, it counts as block one, and the main verb follows directly after the comma: [[Wenn es regnet, {V:bleibe} ich hier]]. With two verbs, the one with the ending goes last: [[weil ich arbeiten {V:muss}]] (because I have to work), [[dass sie gegangen {V:ist}]] (that she has gone). There is always a comma. [[ob]] is “if” in the sense of “whether”. After [[denn]], another “because”, nothing moves: [[denn ich bin müde]].",
      woerter: "weil = because; dass = that; wenn = if, when; ob = whether; glauben = to believe, to think; hoffen = to hope; obwohl = although; draußen = outside",
      ueben: `because I’m tired | weil ich ___ | müde bin / bin müde / müde ist | After [[weil]] the verb goes to the end.
        I know that she’s here. | Ich weiß, dass sie ___. | hier ist / ist hier / hier sein | After [[dass]] the verb goes to the end.
        If it rains, I’ll stay here. | Wenn es regnet, ___ hier. | bleibe ich / ich bleibe / bleiben ich | The first part is block one, then the verb.
        because he has to work | weil er ___ | arbeiten muss / muss arbeiten / arbeitet muss | The verb with the ending goes last.
        I don’t know whether he’s coming. | Ich weiß nicht, ___ er kommt. | ob / wenn / dass | “whether” is [[ob]].
        I hope that you have time. | Ich hoffe, ___ du Zeit hast. | dass / das / weil | “that” joining two parts is [[dass]], with double s.
        because it’s cold | ___ es kalt ist | weil / denn / warum | The verb is at the end, so it is [[weil]].
        I’m staying here because I’m ill. | Ich bleibe hier, denn ich ___. | bin krank / krank bin / krank sein | After [[denn]] nothing moves.
        because she went home | weil sie nach Hause gegangen ___ | ist / hat / sein | [[gehen]] takes [[sein]], and [[ist]] goes last.` },
    { id: "adjektiv", t: 4, name: "A red ball, the red ball", kurz: "Endings on the adjective", zu: "adjektive", wozu: "Someone has to show the gender: the article or the adjective.", regel: "After [[der, die, das]] add [[-e]]. After [[ein]] the adjective shows the gender itself: [[-er, -e, -es]].",
      tafel: tab("m:masculine ; f:feminine ; n:neuter", "[[der rot{V:e} Ball]] ; [[die rot{V:e} Lampe]] ; [[das rot{V:e} Auto]]", "[[ein rot{m:er} Ball]] ; [[eine rot{f:e} Lampe]] ; [[ein rot{n:es} Auto]]") + tab("", "[[Ich sehe den rot{A:en} Ball, einen rot{A:en} Ball.]]", "[[mit dem rot{D:en} Ball, mit einem rot{D:en} Ball]]"),
      bsp: `Das ist ein gut{m:er} Film. = That’s a good film.
        Die klein{V:e} Katze schläft. = The little cat is sleeping.
        Ich kaufe einen neu{A:en} Tisch. = I’m buying a new table.`,
      deutsch: "After [[sein]] there is no ending at all: [[Der Ball ist rot]]. As soon as the article has changed ([[den, dem, der]] in the dative, all plurals with [[die]]), the adjective simply takes [[-en]]: [[die roten Bälle, mit der roten Lampe]]. Without an article it shows the ending of the article: [[kalt{n:es} Wasser, gut{m:er} Wein]]. If you get an ending wrong, people still understand you.",
      woerter: "rot = red; der Ball = ball; der Film = film; groß = big, tall; schön = beautiful; der Wein = wine; das Kleid = dress; das Wort = word",
      ueben: `the red ball | der ___ Ball | rote / roter / rot | After [[der]]: [[-e]].
        a red ball | ein ___ Ball | roter / rote / rotes | [[ein]] doesn’t show the gender, so: [[-er]].
        a new car | ein ___ Auto | neues / neuer / neue | Neuter after [[ein]]: [[-es]].
        a beautiful city | eine ___ Stadt | schöne / schöner / schönes | Feminine after [[eine]]: [[-e]].
        The house is small. | Das Haus ist ___. | klein / kleines / kleine | After [[sein]]: no ending.
        I’m looking for a new table. | Ich suche einen ___ Tisch. | neuen / neuer / neue | After [[einen]]: [[-en]].
        the new books | die ___ Bücher | neuen / neue / neuer | Plural after [[die]]: [[-en]].
        the little child | das ___ Kind | kleine / kleines / kleiner | After [[das]]: [[-e]].
        with the old car | mit dem ___ Auto | alten / alte / altes | After [[dem]]: [[-en]].` },
    { id: "komparativ", t: 4, name: "Bigger than", kurz: "[[-er als, am …-sten]]", zu: "adjektive", wozu: "Compare things and people.", regel: "Add [[-er]], also to long words. “Than” is [[als]]. “The most” is [[am …-sten]].",
      tafel: tab(" ; -er ; most", "[[klein]]|small ; [[klein{V:er}]] ; [[am klein{V:sten}]]", "[[alt]]|old ; [[{V:ä}lt{V:er}]] ; [[am {V:ä}lt{V:esten}]]", "[[teuer]]|expensive ; [[teur{V:er}]] ; [[am teuer{V:sten}]]", "[[gut]]|good ; [[besser]] ; [[am besten]]", "[[viel]]|a lot ; [[mehr]] ; [[am meisten]]"),
      bsp: `Berlin ist gr{V:ö}ß{V:er} als Bonn. = Berlin is bigger than Bonn.
        Tom ist so alt {V:wie} ich. = Tom is as old as me.
        Das ist der best{V:e} Film. = That’s the best film.`,
      deutsch: "Before a noun “the most” is [[der, die, das …-ste]]: [[der beste Film]]. There is no “more expensive” with two words: never [[mehr teuer]]. Short words often get two dots: [[alt, älter; groß, größer; jung, jünger; warm, wärmer]]. “As … as” is [[so … wie]]. “Older than me” is [[älter als ich]], not [[mich]], because “I am old” too. Also learn [[gern, lieber, am liebsten]]: [[Am liebsten trinke ich Tee]] (I like tea best).",
      woerter: "teuer = expensive; billig = cheap; jung = young; schnell = fast; als = than; so … wie = as … as; besser = better; mehr = more; der Winter = winter",
      ueben: `Tom is smaller than Anna. | Tom ist ___ als Anna. | kleiner / mehr klein / kleinste | Just add [[-er]].
        The car is more expensive. | Das Auto ist ___. | teurer / mehr teuer / teuerste | [[-er]] also with long words.
        older than me | älter ___ ich | als / wie / dann | “than” is [[als]].
        as old as me | so alt ___ ich | wie / als / so | “as … as” is [[so … wie]].
        She speaks better. | Sie spricht ___. | besser / guter / mehr gut | [[gut, besser, am besten]].
        Anna is the youngest. | Anna ist am ___. | jüngsten / jünger / jungste | [[am …-sten]], and [[jung]] gets two dots.
        He eats more than me. | Er isst mehr als ___. | ich / mich / mir | After [[als]]: [[ich]], because “I eat”.
        Today is warmer. | Heute ist es ___. | wärmer / warmer / mehr warm | [[warm]] gets two dots: [[wärmer]].
        I like tea best. | Ich trinke ___ Tee. | am liebsten / am besten / lieber | [[gern, lieber, am liebsten]].` },
    { id: "befehl", t: 4, name: "Come! Wait!", kurz: "Telling people what to do", zu: "verben", wozu: "Requests, tips and directions.", regel: "To a friend, use the [[du]] form without [[-st]]. To more people, the [[ihr]] form. Formally, the verb and [[Sie]].",
      tafel: tab("to a friend ; to friends ; formal", "[[Komm!]] ; [[Komm{V:t}!]] ; [[Komm{V:en Sie}!]]", "[[Warte!]] ; [[Wart{V:et}!]] ; [[Wart{V:en Sie}!]]", "[[Nimm!]] ; [[Nehm{V:t}!]] ; [[Nehm{V:en Sie}!]]"),
      bsp: `{V:Komm} bitte her! = Come here, please! (to a friend)
        {V:Warten} Sie hier. = Wait here. (formal)
        {V:Ruf} mich an! = Call me! (to a friend)`,
      deutsch: "A changed e stays changed: [[du nimmst, nimm! du liest, lies!]] But the two dots go: [[du fährst, fahr!]] [[sein]] is special: [[Sei leise! Seid leise! Seien Sie leise!]] (Be quiet!) “Don’t” is just [[nicht]] or [[kein]]: [[Warte nicht!]] “Let’s go” is [[Gehen wir!]] With [[bitte]] it sounds friendlier, and [[mal]] makes it softer: [[Komm mal her!]]",
      woerter: "bitte = please; her = here (towards me); leise = quiet; langsam = slow, slowly; das Fenster = window; öffnen = to open; schließen = to close; links = left; rechts = right",
      ueben: `Come! (to a friend) | ___! | Komm / Kommst / Kommen | The [[du]] form without [[-st]].
        Wait! (to friends) | ___! | Wartet / Warte / Warten | To more people: the [[ihr]] form.
        Take the bus! (to a friend) | ___ den Bus! | Nimm / Nehm / Nimmst | [[du nimmst]] without [[-st]].
        Please wait. (formal) | Bitte warten ___. | Sie / du / ihr | Formally [[Sie]] stays.
        Be quiet! (to a friend) | ___ leise! | Sei / Bist / Seid | [[sein]] is special: [[sei]].
        Don’t go! (to a friend) | Geh ___! | nicht / kein / nie nicht | “don’t” is just [[nicht]].
        Open the window! (to friends) | ___ das Fenster! | Öffnet / Öffne / Öffnest | To more people: the [[ihr]] form.
        Call me! (to a friend) | Ruf mich ___! | an / auf / – | [[anrufen]] splits: [[an]] goes to the end.
        Read the book! (to a friend) | ___ das Buch! | Lies / Les / Liest | [[du liest]]: the ie stays, the -t goes.` },
    { id: "sich", t: 4, name: "I’m looking forward to it", kurz: "Verbs with [[sich]]", zu: "pronomen", wozu: "Many everyday verbs need a “myself”.", regel: "The small word fits the person: [[ich freue mich, du freust dich, er freut sich]].",
      tafel: pers(["freue {V:mich}", "freust {V:dich}", "freut {V:sich}", "freuen {V:uns}", "freut {V:euch}", "freuen {V:sich}"]),
      bsp: `Ich freue {V:mich}. = I’m glad.
        Er zieht {V:sich} an. = He’s getting dressed.
        Setzen Sie {V:sich}, bitte. = Please sit down. (formal)`,
      deutsch: "English mostly drops “myself”, German keeps it: [[sich waschen]] (to wash), [[sich treffen]] (to meet), [[sich erinnern]] (to remember). If there is also a thing, the person stands in the dative: [[Ich wasche {D:mir} die Hände]] (I wash my hands). Many come with a fixed preposition: [[sich freuen auf]] (to look forward to), [[sich interessieren für]] (to be interested in).",
      woerter: "sich freuen = to be glad; sich freuen auf = to look forward to; sich waschen, er wäscht sich = to wash; sich setzen = to sit down; sich anziehen = to get dressed; sich treffen = to meet; sich erinnern = to remember; die Hand, die Hände = hand, hands; das Wochenende = weekend",
      ueben: `I’m glad. | Ich freue ___. | mich / mir / sich | [[ich]] goes with [[mich]].
        She’s washing herself. | Sie wäscht ___. | sich / sie / ihr | “she” goes with [[sich]].
        We’re meeting tomorrow. | Wir treffen ___ morgen. | uns / sich / wir | [[wir]] goes with [[uns]].
        Do you remember? | Erinnerst du ___? | dich / dir / sich | [[du]] goes with [[dich]].
        Please sit down. (formal) | Setzen Sie ___, bitte. | sich / Sie / Ihnen | [[Sie]] goes with [[sich]].
        They’re getting dressed. | Sie ziehen ___ an. | sich / sie / ihnen | “they” goes with [[sich]].
        I wash my hands. | Ich wasche ___ die Hände. | mir / mich / mein | There is also a thing: dative, [[mir]].
        I’m looking forward to the weekend. | Ich freue mich ___ das Wochenende. | auf / für / zu | A fixed pair: [[sich freuen auf]].
        Are you (all) glad? | Freut ihr ___? | euch / sich / ihr | [[ihr]] goes with [[euch]].` },
    { id: "relativ", t: 4, name: "The man who …", kurz: "[[der, die, das]] as “who”", zu: "verbinden", wozu: "Turn two sentences into one.", regel: "“Who, which, that” is mostly just [[der, die, das]]. The verb goes to the end.",
      tafel: satz("der Mann, ; V:der|who ; hier ; V:arbeitet|works") + satz("das Buch, ; V:das|that ; ich ; V:lese|am reading"),
      bsp: `die Frau, {V:die} hier wohnt = the woman who lives here
        der Film, {V:den} ich mag = the film (that) I like
        die Freundin, mit {V:der} ich spreche = the friend I’m talking to`,
      deutsch: "Gender comes from the word before, the case from the job in the new part: [[der Mann, {A:den} ich sehe]] (I see him), [[der Mann, {D:dem} ich helfe]] (I help him). English can drop the word, German never does. A preposition goes in front, never to the end: [[der Mann, auf den ich warte]] (the man I’m waiting for). Here only the dative plural differs from the article: [[die Kinder, {D:denen} ich helfe]].",
      woerter: "warten auf = to wait for; der Nachbar = neighbour; das Restaurant = restaurant; die Leute = people",
      ueben: `the woman who lives here | die Frau, ___ hier wohnt | die / der / wer | [[die Frau]]: feminine, so [[die]].
        the man who works here | der Mann, ___ hier arbeitet | der / den / wer | He does the working: [[der]].
        the man I see | der Mann, ___ ich sehe | den / der / dem | I see him: accusative, [[den]].
        the child who’s sleeping | das Kind, das ___ | schläft / schlafen / es schläft | The verb goes to the end.
        the book I’m reading | das Buch, ___ ich lese | das / was / dass | [[das Buch]]: neuter, so [[das]] with one s.
        the woman I’m helping | die Frau, ___ ich helfe | der / die / dem | [[helfen]] takes the dative: [[der]].
        the friend (man) I’m talking to | der Freund, mit ___ ich spreche | dem / der / den | After [[mit]]: dative.
        the people who live here | die Leute, die hier ___ | wohnen / wohnt / sie wohnen | The verb goes to the end, plural.
        the film I like | der Film, ___ ich mag | den / der / das | I like it: accusative, [[den]].` },
    { id: "wuerde", t: 4, name: "If I had time", kurz: "[[hätte, wäre, würde]]", zu: "konjunktiv", wozu: "Wishes, dreams and polite requests.", regel: "“Had” is [[hätte]], “were” is [[wäre]]. [[können]] and [[sollen]] have [[könnte]] and [[sollte]]. For most other verbs take [[würde]] and the basic form at the end.",
      tafel: tabArt("eng", " ; [[haben]] ; [[sein]] ; [[würde]]", "[[ich, er, sie]] ; [[hätte]] ; [[wäre]] ; [[würde]]", "[[du]] ; [[hätte{V:st}]] ; [[wär{V:st}]] ; [[würde{V:st}]]", "[[wir, sie]] ; [[hätte{V:n}]] ; [[wäre{V:n}]] ; [[würde{V:n}]]", "[[ihr]] ; [[hätte{V:t}]] ; [[wär{V:t}]] ; [[würde{V:t}]]"),
      bsp: `Wenn ich Zeit {V:hätte}, {V:würde} ich kommen. = If I had time, I would come.
        Ich {V:hätte} gern einen Kaffee. = I would like a coffee.
        {V:Könnten} Sie mir helfen? = Could you help me? (formal)`,
      deutsch: "Two dots make the dream: [[hatte]] (had, really) and [[hätte]] (would have, had only in thought), [[war]] and [[wäre]], [[konnte]] and [[könnte]]. Both halves take the dream form: [[Wenn ich reich wäre, würde ich nicht arbeiten]]. [[ich hätte gern]] is the polite way to order, [[könnten Sie]] the polite way to ask. “Should” is [[solltest]]: [[Du solltest schlafen]].",
      woerter: "ich hätte gern = I would like (to have); ich wäre = I would be; ich würde = I would; könnten Sie = could you (formal); du solltest = you should; reich = rich; die Rechnung = bill; an deiner Stelle = in your place",
      ueben: `If I had time … | Wenn ich Zeit ___ … | hätte / hatte / habe | Only in thought: two dots, [[hätte]].
        If I were rich … | Wenn ich reich ___ … | wäre / war / würde | Only in thought: [[wäre]].
        I would come. | Ich ___ kommen. | würde / werde / wurde | “would” is [[würde]].
        I would like a coffee. | Ich ___ gern einen Kaffee. | hätte / hatte / habe | The polite way to order: [[hätte gern]].
        Could you help me? (formal) | ___ Sie mir helfen? | Könnten / Konnten / Können | “could” as a polite request: two dots.
        You should sleep. | Du ___ schlafen. | solltest / musst / sollst | Advice: [[solltest]].
        We would buy a house. | Wir würden ein Haus ___. | kaufen / gekauft / zu kaufen | [[würden]] and the basic form.
        That would be good. | Das ___ gut. | wäre / hätte / wird | “would be” is [[wäre]].
        What does this mean? | Ich hatte Zeit. | I had time. / I would have time. / If I had time. | No dots, so it really was like that.` },
  ].map(station),
  // verb, stem (empty = highlight nothing), then six forms: present, short past; helper verb, past participle; forms of würde, hätte ... where they are usual
  formen: [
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
  freunde: ["[[bekommen]] ; to get ; to become", "[[das Gift]] ; poison ; gift", "[[also]] ; so, therefore ; also", "[[aktuell]] ; current ; actual", "[[eventuell]] ; possibly ; eventually", "[[der Chef]] ; boss ; chef", "[[das Gymnasium]] ; grammar school ; gym", "[[das Handy]] ; mobile phone ; handy", "[[wer]] ; who ; where", "[[der Rat]] ; advice ; rat", "[[bald]] ; soon ; bald", "[[sensibel]] ; sensitive ; sensible"],
  mitgedacht: ["[[Heute ich arbeite.]] ; [[Heute {V:arbeite ich}.]]", "[[Tust du wohnen hier?]] ; [[{V:Wohnst du} hier?]]", "[[Ich bin hungrig für Kuchen.]] ; [[Ich habe {V:Hunger auf} Kuchen.]]", "[[Ich bin kalt.]] ; [[{V:Mir} ist kalt.]]", "[[Ich mag lesen Bücher.]] ; [[Ich {V:lese gern} Bücher.]]", "[[Ich muss zu gehen.]] ; [[Ich muss {V:gehen}.]]", "[[Ich habe gegangen.]] ; [[Ich {V:bin} gegangen.]]", "[[Ich helfe dich.]] ; [[Ich helfe {V:dir}.]]", "[[weil ich bin müde]] ; [[weil ich müde {V:bin}]]", "[[mehr teuer]] ; [[teur{V:er}]]", "[[auf Montag]] ; [[{V:am} Montag]]", "[[Anna’s Auto]] ; [[Anna{V:s} Auto]]"],
  // forms for the tenses sheet: German with “ich”, then English
  zeitverben: [
    ["machen", "mache", "habe gemacht", "machte", "hatte gemacht", "werde machen", "würde machen", "to do", "I do, I’m doing", "I did, I have done", "I did", "I had done", "I will do", "I would do"],
    ["gehen", "gehe", "bin gegangen", "ging", "war gegangen", "werde gehen", "würde gehen", "to go", "I go, I’m going", "I went, I have gone", "I went", "I had gone", "I will go", "I would go"],
    ["anrufen", "rufe an", "habe angerufen", "rief an", "hatte angerufen", "werde anrufen", "würde anrufen", "to call", "I call, I’m calling", "I called, I have called", "I called", "I had called", "I will call", "I would call"],
  ],
  blaetter: ({ G, A, blatt, chips, hin, saetze, liste, raster, personen, txt, ru, strahl, tab, tabArt, satz, wandel, zeilen, paar, verben, hoeren }) => {
    const h = t => `<h2>${t}</h2>`, wl = s => liste(...zeilen(s).map(paar)), sz = s => saetze(...zeilen(s).map(paar)), t = (...x) => txt(x.join(""));
    const zeit = (name, wann, bild, satz, en) => `<div class="fall"><i class="A"></i><div><h3>${name}</h3><p>${wann}</p>${txt(strahl(bild))}<p class="ru">${ru(satz)}</p><p class="leise">${en}</p></div></div>`;
    const fall = (c, name, wozu, satz, en) => `<div class="fall"><i class="${c}"></i><div><h3>${name}</h3><p>${wozu}</p><p class="ru">${ru(satz)}</p><p class="leise">${en}</p></div></div>`;
    const spricht = s => `<table class="wort">${verben(s).map(([w, l, d]) => `<tr><td>${ru(w)}<small>${d}</small></td><td><b>${l}</b></td><td>${hoeren(w)}</td></tr>`).join("")}</table>`;
    const alles = s => s.split("\n").map(z => z.split(" ; ").map(x => x.trim() ? `[[${x.trim()}]]` : " ").join(" ; "));
    const drei = s => t(tabArt("eng", "to … ; ; past ; perfect", ...verben(s).map(([a, b, c, d]) => `${d} ; [[${a}]] ; [[${b}]] ; [[${c}]]`)));
    const HILFE = { haben: ["habe", "hast", "hat", "haben", "habt", "haben"], sein: ["bin", "bist", "ist", "sind", "seid", "sind"] }, WERDE = ["werde", "wirst", "wird", "werden", "werdet", "werden"], WUERDE = ["würde", "würdest", "würde", "würden", "würdet", "würden"];
    return {
      satzbau: ["Word order", () => blatt(h("The verb comes second"), t(satz("Ich|who ; V:lese|verb ; heute|when ; ein Buch|what"), satz("Heute|when ; V:lese|verb ; ich|who ; ein Buch|what"), satz("Das Buch|what ; V:lese|verb ; ich|who ; heute|when")), hin("One block may stand in front of the verb, any one. The person then moves behind the verb. What comes first gets the attention."))
        + blatt(h("Two verbs hold the sentence like a bracket"), t(satz("Ich ; V:muss ; heute ; lange ; V:arbeiten"), satz("Ich ; V:habe ; gestern ; viel ; V:gelesen"), satz("Ich ; V:rufe ; dich ; morgen ; V:an"), satz("Ich ; V:werde ; dir ; bald ; V:schreiben")), hin("The verb with the ending is in second place, the other part at the very end. Everything else goes in between. Listen to the end: the meaning often only comes there."))
        + blatt(h("Three places for the verb"), t(tabArt("erste", "", "second ; [[Du {V:kommst} heute.]]|statement", "first ; [[{V:Kommst} du heute?]]|yes/no question, request", "last ; [[…, weil du heute {V:kommst}.]]|after [[weil, dass, wenn]] …")))
        + blatt(h("What goes in the middle?"), t(satz("Ich ; V:fahre ; morgen|when ; mit dem Bus|how ; nach Bonn|where")), hin("When, how, where is a good order to start with.", "Short words like [[mich, dir, es]] come right after the verb: [[Ich gebe dir morgen das Buch]].", "With two nouns, first to whom, then what: [[Ich gebe dem Kind das Buch]]. With two short words, first what, then to whom: [[Ich gebe es ihm]]."))
        + blatt(h("Verbs that split"), wl(`{V:auf}stehen, ich stehe {V:auf} = to get up
          {V:an}fangen, ich fange {V:an} = to begin
          {V:auf}hören, ich höre {V:auf} = to stop
          {V:mit}nehmen, ich nehme {V:mit} = to take along
          {V:aus}sehen, ich sehe {V:aus} = to look (tired, good)
          {V:ein}steigen, ich steige {V:ein} = to get on
          {V:aus}steigen, ich steige {V:aus} = to get off
          {V:zurück}kommen, ich komme {V:zurück} = to come back
          {V:statt}finden, es findet {V:statt} = to take place`), hin("Never split: [[be-, ver-, er-, ent-, ge-, zer-]], as in [[bekommen, verstehen, erklären]] (to explain)."))],
      fragen: ["Questions and no", () => blatt(h("Question words"), wl(`wer, wen, wem = who, whom, to whom
          was = what
          wo, wohin, woher = where, where to, where from
          wann = when
          warum = why
          wie = how
          wie viel, wie viele = how much, how many
          wie lange, wie oft = how long, how often
          welcher, welche, welches = which`), sz(`{V:Wie} heißt du? = What’s your name?
          {V:Was für} ein Auto hast du? = What kind of car do you have?
          {V:Mit wem} sprichst du? = Who are you talking to?`), hin("For things, [[wo]] joins up with the preposition: [[womit]] (with what), [[worauf wartest du?]] (what are you waiting for?)"))
        + blatt(h("nicht or kein?"), t(tab("kein ; nicht", "[[Ich habe {V:kein} Auto.]]|“a” or no article ; [[Das ist {V:nicht} mein Auto.]]|with “my” or “the”", "[[Ich habe {V:keine} Zeit.]] ; [[Ich komme {V:nicht}.]]|verb", " ; [[Das ist {V:nicht} gut.]]|quality")), hin("[[nicht]] goes before a quality, a place or the part it denies, otherwise towards the end. The second verb still comes after it: [[Ich kann heute nicht kommen]]."))
        + blatt(h("Other ways to say no"), wl(`nichts = nothing
          niemand = nobody
          nie = never
          nirgends = nowhere
          nicht mehr = no longer, not any more
          noch nicht = not yet
          weder … noch = neither … nor
          nur = only`))
        + blatt(h("Yes, no, doch"), sz(`Hast du Zeit? {V:Ja.} = Do you have time? Yes.
          Hast du keine Zeit? {V:Doch!} = Don’t you have time? Yes, I do!
          Hast du keine Zeit? {V:Nein.} = Don’t you have time? No.
          Ich {V:auch}. = Me too.
          Ich {V:auch nicht}. = Me neither.`)) + blatt(h("Isn’t it?"), sz(`Das ist schön, {V:oder}? = That’s nice, isn’t it?
          Du kommst, {V:nicht wahr}? = You’re coming, aren’t you?`), hin("One little word fits every sentence, whatever the verb."))],
      verbinden: ["Joining sentences", () => blatt(h("Nothing moves"), wl(`und, oder, aber = and, or, but
          denn = because
          sondern = but (after a “not”)`), sz(`Ich bleibe hier, {V:denn} ich bin müde. = I’m staying here because I’m tired.
          Nicht heute, {V:sondern} morgen. = Not today but tomorrow.`))
        + blatt(h("The verb goes to the end"), wl(`weil, da = because, since
          dass = that
          wenn = if, when, whenever
          als = when (once, in the past)
          ob = whether, if
          obwohl = although
          damit = so that
          während = while
          bevor, nachdem = before, after
          bis, seit = until, since`), sz(`Ich warte, {V:bis} du {V:kommst}. = I’ll wait until you come.
          {V:Als} ich klein {V:war}, wohnte ich in Bonn. = When I was little, I lived in Bonn.`), hin("[[als]] for one time in the past, [[wenn]] for everything else: now, later, again and again. [[wann]] only asks for the time."))
        + blatt(h("The verb comes right after"), wl(`deshalb = that’s why
          trotzdem = still, all the same
          dann = then
          sonst = otherwise`), sz(`Ich bin krank, {V:deshalb bleibe} ich hier. = I’m ill, that’s why I’m staying here.`), hin("These words are a block of their own, so the verb follows at once."))
        + blatt(h("Who, which, that"), t(tabArt("erste", " ; m:masc. ; f:fem. ; n:neuter ; plural", "who does it ; [[der]] ; [[die]] ; [[das]] ; [[die]]", "whom, what ; [[d{A:en}]] ; [[die]] ; [[das]] ; [[die]]", "to whom ; [[d{D:em}]] ; [[d{D:er}]] ; [[d{D:em}]] ; [[d{D:enen}]]", "whose ; [[d{G:essen}]] ; [[d{G:eren}]] ; [[d{G:essen}]] ; [[d{G:eren}]]")), sz(`der Mann, {V:dessen} Auto hier steht = the man whose car is here
          alles, {V:was} ich weiß = everything (that) I know
          die Stadt, {V:wo} ich wohne = the city where I live`))
        + blatt(h("To do, in order to"), sz(`Ich versuche, dich {V:zu verstehen}. = I’m trying to understand you.
          Ich lerne, {V:um} die Prüfung {V:zu} bestehen. = I’m studying in order to pass the exam.
          Er geht, {V:ohne} etwas {V:zu} sagen. = He leaves without saying anything.`), hin("[[zu]] stands right before the verb at the end. With verbs that split it goes in the middle: [[anzurufen]]. After [[können, müssen, wollen]] there is no [[zu]]."))
        + blatt(h("The passive"), t(tabArt("erste", "", "now ; [[Das Haus {V:wird} gebaut.]]|The house is being built.", "past ; [[Das Haus {V:wurde} gebaut.]]|The house was built.", "perfect ; [[Das Haus {V:ist} gebaut {V:worden}.]]|The house has been built.", "with can ; [[Das Haus {V:kann} gebaut {V:werden}.]]|The house can be built.", "finished ; [[Das Haus {V:ist} gebaut.]]|The house is built.")), hin("The passive uses [[werden]], not “to be”. “By” is [[von]]: [[von meinem Vater gebaut]]. People often say [[man]] instead: [[Man spricht hier Deutsch]] (German is spoken here)."))],
      verben: ["Verb tables", () => { const v = G.formen[A.verb], [inf, stamm, pr, pt, hilf, p, tr] = v, form = s => stamm ? sechs(stamm, s) : s.split(" ");
        const f = [() => form(pr), () => HILFE[hilf].map(x => `${x} {V:${p}}`), () => form(pt), () => WERDE.map(x => `${x} {V:${inf}}`), () => tr ? tr.split(" ") : WUERDE.map(x => `${x} {V:${inf}}`)][A.zeit]();
        return blatt(h("Pick a verb and a tense"), chips("verb", G.formen.map(x => `[[${x[0]}]]`)), chips("zeit", ["Present", "Perfect", "Short past", "Future", "Would"]), personen(f))
        + blatt(h("The endings"), t(tabArt("eng", " ; present ; short past, regular ; short past, irregular", ...alles("ich ; -e ; -te ; –\ndu ; -st ; -test ; -st\ner, sie, es ; -t ; -te ; –\nwir ; -en ; -ten ; -en\nihr ; -t ; -tet ; -t\nsie, Sie ; -en ; -ten ; -en"))), hin("After t and d an e slips in: [[du arbeitest, ihr findet]], also in [[er öffnet, es regnet]]. After s, ß, z the [[du]] form only takes [[-t]]: [[du heißt, du tanzt]]. Verbs in [[-eln]] and [[-ern]] only take [[-n]]: [[wir sammeln]] (we collect)."))
        + blatt(h("New vowel with du and er"), wl(`essen, du isst, er isst = to eat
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
        + blatt(h("Telling people what to do"), t(tab("to a friend ; to friends ; formal", "[[Komm!]] ; [[Kommt!]] ; [[Kommen Sie!]]", "[[Lies!]] ; [[Lest!]] ; [[Lesen Sie!]]", "[[Fahr!]] ; [[Fahrt!]] ; [[Fahren Sie!]]", "[[Sei leise!]] ; [[Seid leise!]] ; [[Seien Sie leise!]]")), hin("After t and d the form to a friend has an [[-e]]: [[Warte! Arbeite!]] “Let’s go” is [[Gehen wir!]]"))
        + blatt(h("Verbs with sich"), wl(`sich freuen über = to be glad about
          sich freuen auf = to look forward to
          sich erinnern an = to remember
          sich interessieren für = to be interested in
          sich ärgern über = to be annoyed about
          sich fühlen = to feel
          sich beeilen = to hurry
          sich verabschieden = to say goodbye`)); }],
      zeiten: ["The tenses", () => { const [, pr, pf, pt, pq, fu, wu, , e1, e2, e3, e4, e5, e6] = G.zeitverben[A.zeitverb], hv = x => `ich {V:${x}}`; return blatt(h("All tenses of one verb"), chips("zeitverb", G.zeitverben.map(v => v[7])),
        zeit("Present", "Now, always, or for some time already. With a time word also the future", "d20-180", hv(pr), e1),
        zeit("Perfect", "The past in conversation, letters and messages", "p60", hv(pf), e2),
        zeit("Short past", "The past in books and news", "p60", hv(pt), e3),
        zeit("Past perfect", "Already over before something else", "p30 p75", hv(pq), e4),
        zeit("Future", "Promises, predictions, guesses", "p160", hv(fu), e5),
        zeit("“Would” form", "Imagined, polite, wished for", "p160", hv(wu), e6))
        + blatt(h("Perfect or short past?"), hin("Both mean the same: [[ich habe gemacht]] and [[ich machte]] are “I did”. When you talk, take the perfect. Only with [[sein, haben, werden]], the verbs like [[können]] and a few more ([[es gab, ich wusste, ich fand]]) is the short past usual in speech too.", "In the north people use the short past more, in the south, Austria and Switzerland they hardly do."))
        + blatt(h("No “-ing” form"), sz(`Ich {V:lese}. = I read. I’m reading.
          Ich lese {V:gerade}. = I’m reading right now.
          Ich bin {V:beim Lesen}. = I’m busy reading.
          {V:Lesen} macht Spaß. = Reading is fun.`), hin("To turn a verb into a thing, write it with a capital letter: [[das Lesen, das Essen]]."))
        + blatt(h("For, since, ago"), sz(`Ich wohne {V:seit} zwei Jahren hier. = I have lived here for two years.
          Ich habe zwei Jahre dort gewohnt. = I lived there for two years.
          Ich kam {V:vor} zwei Jahren. = I came two years ago.
          Ich komme {V:in} zwei Tagen. = I’m coming in two days.`), hin("If it is still going on, German uses the present where English says “I have lived”."))
        + blatt(h("haben or sein?"), t(tab("sein ; haben", "[[gehen, fahren, kommen]]|from A to B ; [[machen, essen, sehen]]|most verbs", "[[aufstehen, einschlafen]]|a change ; [[schlafen, arbeiten, tanzen]]|no change of place or state", "[[sein, bleiben, werden]] ; [[sich waschen, sich freuen]]|all with [[sich]]")), hin("In the south, Austria and Switzerland people also say [[ich bin gestanden, ich bin gelegen]].")); }],
      stark: ["Irregular verbs", () => blatt(hin("Basic form, short past, past participle. Sorted by sound, that makes them easier to remember. ° means: perfect with [[sein]]."), h("i, a, u"), drei(`finden ; fand ; gefunden ; find
          trinken ; trank ; getrunken ; drink
          singen ; sang ; gesungen ; sing
          springen ; sprang ; gesprungen° ; jump`), hin("Just like English: sing, sang, sung."))
        + blatt(h("e, a, o"), drei(`sprechen ; sprach ; gesprochen ; speak
          helfen ; half ; geholfen ; help
          nehmen ; nahm ; genommen ; take
          treffen ; traf ; getroffen ; meet
          sterben ; starb ; gestorben° ; die
          werfen ; warf ; geworfen ; throw`))
        + blatt(h("e, a, e"), drei(`geben ; gab ; gegeben ; give
          sehen ; sah ; gesehen ; see
          lesen ; las ; gelesen ; read
          essen ; aß ; gegessen ; eat
          vergessen ; vergaß ; vergessen ; forget`))
        + blatt(h("ei, ie, ie"), drei(`schreiben ; schrieb ; geschrieben ; write
          bleiben ; blieb ; geblieben° ; stay
          steigen ; stieg ; gestiegen° ; climb
          leihen ; lieh ; geliehen ; lend`))
        + blatt(h("ie, o, o"), drei(`fliegen ; flog ; geflogen° ; fly
          verlieren ; verlor ; verloren ; lose
          schließen ; schloss ; geschlossen ; close
          ziehen ; zog ; gezogen ; pull`))
        + blatt(h("a, u or ie, a"), drei(`fahren ; fuhr ; gefahren° ; drive, go
          tragen ; trug ; getragen ; carry
          schlafen ; schlief ; geschlafen ; sleep
          fallen ; fiel ; gefallen° ; fall
          laufen ; lief ; gelaufen° ; run`))
        + blatt(h("New vowel, ending -t"), drei(`bringen ; brachte ; gebracht ; bring
          denken ; dachte ; gedacht ; think
          kennen ; kannte ; gekannt ; know
          wissen ; wusste ; gewusst ; know`), hin("Like bring, brought and think, thought. [[kennen]] is to know a person or a place, [[wissen]] to know a fact."))
        + blatt(h("Their own way"), drei(`sein ; war ; gewesen° ; be
          haben ; hatte ; gehabt ; have
          werden ; wurde ; geworden° ; become
          gehen ; ging ; gegangen° ; go
          kommen ; kam ; gekommen° ; come
          stehen ; stand ; gestanden ; stand
          sitzen ; saß ; gesessen ; sit
          liegen ; lag ; gelegen ; lie
          tun ; tat ; getan ; do
          beginnen ; begann ; begonnen ; begin`))],
      modal: ["Can, must, want", () => blatt(h("All forms"), t(tabArt("eng", " ; [[können]] ; [[müssen]] ; [[wollen]]", ...alles("ich, er ; kann ; muss ; will\ndu ; kannst ; musst ; willst\nwir, sie ; können ; müssen ; wollen\nihr ; könnt ; müsst ; wollt")), tabArt("eng", " ; [[dürfen]] ; [[sollen]] ; [[mögen]]", ...alles("ich, er ; darf ; soll ; mag\ndu ; darfst ; sollst ; magst\nwir, sie ; dürfen ; sollen ; mögen\nihr ; dürft ; sollt ; mögt"))), hin("[[ich]] and [[er]] have no ending. The short past: [[konnte, musste, wollte, durfte, sollte, mochte]]."))
        + blatt(h("What they mean"), wl(`Ich kann schwimmen. = I can swim. (able to)
          Ich kann heute kommen. = I can come today. (possible)
          Ich muss arbeiten. = I have to work.
          Ich will schlafen. = I want to sleep.
          Ich darf hier parken. = I’m allowed to park here.
          Ich soll ihn anrufen. = I’m supposed to call him.
          Ich mag Tee. = I like tea.`))
        + blatt(h("With a “not”"), t(tab("", "[[Du {V:musst nicht} kommen.]] ; You don’t have to come.", "[[Du {V:darfst nicht} kommen.]] ; You must not come.", "[[Du {V:solltest nicht} kommen.]] ; You shouldn’t come.")), hin("The trap: [[musst nicht]] is not “must not”."))
        + blatt(h("Without a second verb"), sz(`Ich {V:kann} Deutsch. = I know German.
          Ich {V:muss} nach Hause. = I have to go home.
          Ich {V:will} ein Eis. = I want an ice cream.`), hin("If the meaning is clear, the second verb can go."))
        + blatt(h("Liking"), sz(`Ich lese {V:gern}. = I like reading.
          Ich lese {V:lieber}. = I prefer reading.
          {V:Am liebsten} lese ich. = I like reading best.
          Ich {V:mag} dich. = I like you.
          Das {V:gefällt} mir. = I like that. (how it looks or is)
          Das {V:schmeckt} mir. = I like that. (food)`))],
      konjunktiv: ["Would, could, if", () => blatt(h("The dream forms"), t(tabArt("eng", " ; [[hätte]] ; [[wäre]] ; [[könnte]]", ...alles("ich, er ; hätte ; wäre ; könnte\ndu ; hättest ; wärst ; könntest\nwir, sie ; hätten ; wären ; könnten\nihr ; hättet ; wärt ; könntet"))), hin("Two dots on the short past: [[hatte, hätte; war, wäre; konnte, könnte; musste, müsste; durfte, dürfte; wusste, wüsste; wurde, würde]]. No dots: [[sollte, wollte]]. All other verbs use [[würde]] in everyday German."))
        + blatt(h("If and then"), t(tab(" ; if … ; then …", "possible ; [[Wenn ich Zeit habe,]] ; [[komme ich.]]", "only imagined ; [[Wenn ich Zeit {V:hätte},]] ; [[{V:würde} ich kommen.]]", "missed ; [[Wenn ich Zeit {V:gehabt hätte},]] ; [[{V:wäre} ich gekommen.]]")), hin("“Would have done” is [[hätte]] or [[wäre]] with the past participle: [[ich hätte gemacht, ich wäre gegangen]]."))
        + blatt(h("Polite"), sz(`Ich {V:hätte} gern die Rechnung. = I would like the bill.
          {V:Könnten} Sie das wiederholen? = Could you repeat that? (formal)
          {V:Würdest} du mir helfen? = Would you help me? (to a friend)
          {V:Dürfte} ich hier sitzen? = Would it be all right if I sat here?`)) + blatt(h("Advice and wishes"), sz(`Du {V:solltest} schlafen. = You should sleep.
          An deiner Stelle {V:würde} ich warten. = If I were you, I would wait.
          Wenn ich nur Zeit {V:hätte}! = If only I had time!
          Er tut, als ob er schlafen {V:würde}. = He acts as if he were asleep.`))
        + blatt(h("In the news"), hin("When newspapers report what someone said, you meet another form: [[Er sagt, er {V:sei} krank]] (he says he is ill), [[sie {V:habe} keine Zeit]] (she has no time, she says). You only need to recognise it."))],
      nomen: ["Nouns and articles", () => blatt(h("Which gender?"), t(tab("m:der ; f:die ; n:das", "[[-er]]|people: [[Lehrer]] ; [[-ung, -heit, -keit]]|[[Zeitung]] ; [[-chen, -lein]]|[[Mädchen]]", "[[-ling, -ismus]]|[[Frühling]] ; [[-schaft, -tion, -tät]]|[[Station]] ; [[-um]]|[[Zentrum]]", "days, months, seasons|[[Montag, Mai]] ; mostly [[-e]]|[[Lampe]] ; verbs as nouns|[[das Essen]]")), hin("Exceptions for [[-e]]: [[der Name, der Junge, das Ende, das Auge]]. In a word made of several, the last part decides: [[{m:der} Haustürschlüssel]] is a key ([[{m:der} Schlüssel]]), the front door key."))
        + blatt(h("The plural"), t(wandel("der Tag ; die Tag{V:e} ; day", "die Hand ; die H{V:ä}nd{V:e} ; hand", "das Kind ; die Kind{V:er} ; child", "der Mann ; die M{V:ä}nn{V:er} ; man", "die Frau ; die Frau{V:en} ; woman", "die Blume ; die Blume{V:n} ; flower", "das Auto ; die Auto{V:s} ; car", "das Fenster ; die Fenster ; window", "der Vater ; die V{V:ä}ter ; father")), hin("Feminine: mostly [[-n]] or [[-en]]. Masculine: mostly [[-e]]. Neuter: mostly [[-e]] or [[-er]]. In [[-er, -en, -el, -chen]]: mostly no ending. Women in [[-in]] take [[-nen]]: [[die Freundinnen]]."))
        + blatt(h("With or without an article"), sz(`Ich bin Lehrer. = I’m a teacher.
          Ich habe Fieber. = I have a temperature.
          Das Leben ist schön. = Life is beautiful.
          im Winter = in winter
          mit dem Bus = by bus
          die Schweiz, die USA = Switzerland, the USA`), hin("No “a” for jobs and nationalities. [[der, die, das]] for big ideas like life, for seasons, days and a few countries. But [[Ich mag Hunde]] (I like dogs)."))
        + blatt(h("Nouns with an extra -n"), sz(`Ich kenne den Herr{A:n}. = I know the gentleman.
          Ich helfe dem Student{D:en}. = I’m helping the student.
          Ich frage den Junge{A:n}. = I’m asking the boy.`), hin("A small group of masculine words, mostly people and animals, takes [[-n]] or [[-en]] everywhere except when they do the action: [[Herr, Junge, Kollege, Student, Mensch, Name]]."))],
      faelle: ["The four cases", () => blatt(h("What they are for"), '<p class="leise">Every case has the same colour everywhere.</p>',
          fall("N", "Nominative", "Who does it, who is it", "{N:Der} Hund schläft.", "The dog is sleeping."),
          fall("A", "Accusative", "Whom or what, the goal of the action. Where to", "Ich sehe {A:den} Hund.", "I see the dog."),
          fall("D", "Dative", "To whom. Where, and after mit, von, zu …", "Ich helfe {D:dem} Hund.", "I’m helping the dog."),
          fall("G", "Genitive", "Whose, mostly in writing", "der Name {G:des} Hund{G:es}", "the dog’s name"))
        + blatt(h("The word for “the”"), t(tabArt("eng", " ; m:masc. ; f:fem. ; n:neuter ; plural", "N:Nom. ; [[der]] ; [[die]] ; [[das]] ; [[die]]", "A:Acc. ; [[d{A:en}]] ; [[die]] ; [[das]] ; [[die]]", "D:Dat. ; [[d{D:em}]] ; [[d{D:er}]] ; [[d{D:em}]] ; [[d{D:en}]]", "G:Gen. ; [[d{G:es}]] ; [[d{G:er}]] ; [[d{G:es}]] ; [[d{G:er}]]")), hin("Like this go [[dieser]] (this), [[jeder]] (every) and [[welcher]] (which): [[dies{A:en}, dies{D:em}]]."))
        + blatt(h("The word for “a”"), t(tabArt("eng", " ; m:masc. ; f:fem. ; n:neuter ; plural", "N:Nom. ; [[ein]] ; [[eine]] ; [[ein]] ; [[keine]]", "A:Acc. ; [[ein{A:en}]] ; [[eine]] ; [[ein]] ; [[keine]]", "D:Dat. ; [[ein{D:em}]] ; [[ein{D:er}]] ; [[ein{D:em}]] ; [[kein{D:en}]]", "G:Gen. ; [[ein{G:es}]] ; [[ein{G:er}]] ; [[ein{G:es}]] ; [[kein{G:er}]]")), hin("Like this go [[kein]] and all of [[mein, dein, sein, ihr, unser, euer]]."))
        + blatt(h("What happens to the noun"), hin("Dative plural: add [[-n]], unless it ends in -n or -s: [[mit den Kinder{D:n}]].", "Genitive masculine and neuter: add [[-s]], short words [[-es]]: [[das Auto meines Vater{G:s}, der Name des Kind{G:es}]]."))
        + blatt(h("Verbs with the dative"), wl(`helfen = to help
          danken = to thank
          antworten = to answer
          gehören = to belong to
          gefallen, schmecken = to please, to taste good
          fehlen = to be missing
          glauben = to believe (someone)
          folgen = to follow
          passen = to fit, to suit
          wehtun = to hurt`), sz(`Du fehlst {D:mir}. = I miss you.
          Passt {D:dir} das? = Does that suit you?`))
        + blatt(h("Of, whose"), sz(`Annas Auto = Anna’s car
          das Auto {V:von} meinem Bruder = my brother’s car (in speech)
          das Auto mein{G:es} Bruder{G:s} = my brother’s car (in writing)
          {V:wegen} d{G:es} Wetter{G:s} = because of the weather`), hin("The genitive also follows [[wegen, während, trotz]] (because of, during, despite). In speech you often hear the dative there."))],
      adjektive: ["Adjectives", () => blatt(h("After der, die, das"), t(tabArt("eng", " ; m:masc. ; f:fem. ; n:neuter ; plural", "N:Nom. ; [[rote]] ; [[rote]] ; [[rote]] ; [[rot{V:en}]]", "A:Acc. ; [[rot{V:en}]] ; [[rote]] ; [[rote]] ; [[rot{V:en}]]", "D:Dat. ; [[rot{V:en}]] ; [[rot{V:en}]] ; [[rot{V:en}]] ; [[rot{V:en}]]", "G:Gen. ; [[rot{V:en}]] ; [[rot{V:en}]] ; [[rot{V:en}]] ; [[rot{V:en}]]")), hin("Only two endings: five times [[-e]], everywhere else [[-en]]."))
        + blatt(h("After ein, kein, mein"), t(tabArt("eng", " ; m:masc. ; f:fem. ; n:neuter ; plural", "N:Nom. ; [[rot{m:er}]] ; [[rot{f:e}]] ; [[rot{n:es}]] ; [[rot{V:en}]]", "A:Acc. ; [[rot{V:en}]] ; [[rot{f:e}]] ; [[rot{n:es}]] ; [[rot{V:en}]]", "D:Dat. ; [[rot{V:en}]] ; [[rot{V:en}]] ; [[rot{V:en}]] ; [[rot{V:en}]]", "G:Gen. ; [[rot{V:en}]] ; [[rot{V:en}]] ; [[rot{V:en}]] ; [[rot{V:en}]]")), hin("Only where [[ein]] has no ending of its own does the adjective have to show the gender. The plural is after [[keine, meine]]."))
        + blatt(h("Without an article"), t(tabArt("eng", " ; m:masc. ; f:fem. ; n:neuter ; plural", "N:Nom. ; [[rot{m:er}]] ; [[rot{f:e}]] ; [[rot{n:es}]] ; [[rot{V:e}]]", "A:Acc. ; [[rot{A:en}]] ; [[rot{f:e}]] ; [[rot{n:es}]] ; [[rot{V:e}]]", "D:Dat. ; [[rot{D:em}]] ; [[rot{D:er}]] ; [[rot{D:em}]] ; [[rot{D:en}]]")), hin("The adjective takes over the ending of [[der, die, das]]: [[mit kalt{D:em} Wasser]]. The same after numbers and [[viele]]: [[zwei neue Bücher, viele gute Freunde]]."))
        + blatt(h("Comparing"), t(tab(" ; -er ; most", "[[klein]]|small ; [[kleiner]] ; [[am kleinsten]]", "[[groß]]|big ; [[größer]] ; [[am größten]]", "[[jung]]|young ; [[jünger]] ; [[am jüngsten]]", "[[kalt]]|cold ; [[kälter]] ; [[am kältesten]]", "[[gut]]|good ; [[besser]] ; [[am besten]]", "[[gern]]|gladly ; [[lieber]] ; [[am liebsten]]", "[[viel]]|a lot ; [[mehr]] ; [[am meisten]]", "[[hoch]]|high ; [[höher]] ; [[am höchsten]]", "[[nah]]|near ; [[näher]] ; [[am nächsten]]")), sz(`größer {V:als} ich = bigger than me
          {V:so} groß {V:wie} ich = as big as me
          die größt{V:e} Stadt = the biggest city
          {V:immer} kälter = colder and colder
          {V:je} früher, {V:desto} besser = the earlier, the better`))
        + blatt(h("How is it done?"), sz(`Er ist langsam. = He is slow.
          Er spricht langsam. = He speaks slowly.
          Sie kocht gut. = She cooks well.`), hin("There is no “-ly”: the plain adjective does both jobs."))
        + blatt(h("Very, too, enough"), wl(`sehr teuer = very expensive
          zu teuer = too expensive
          groß genug = big enough
          ziemlich gut = quite good
          viel Zeit, viele Bücher = much time, many books
          wenig Zeit, wenige Bücher = little time, few books
          ein bisschen, ein paar = a bit, a few`))],
      pronomen: ["Pronouns", () => blatt(h("I, me, to me"), t(tabArt("eng", "N:who? ; A:whom? ; D:to whom? ; self", ...alles("ich ; mich ; mir ; mich\ndu ; dich ; dir ; dich\ner ; ihn ; ihm ; sich\nsie ; sie ; ihr ; sich\nes ; es ; ihm ; sich\nwir ; uns ; uns ; uns\nihr ; euch ; euch ; euch\nsie ; sie ; ihnen ; sich\nSie ; Sie ; Ihnen ; sich"))), hin("[[sie]] with a small letter is “she” or “they”, [[Sie]] with a capital is the formal “you”, for one person or more."))
        + blatt(h("My, your, his"), t(tab("", "[[ich]] ; [[mein]] ; [[wir]] ; [[unser]]", "[[du]] ; [[dein]] ; [[ihr]] ; [[euer]]", "[[er, es]] ; [[sein]] ; [[sie]]|they ; [[ihr]]", "[[sie]]|she ; [[ihr]] ; [[Sie]] ; [[Ihr]]")), hin("Endings like [[ein]]: [[mein Bruder, meine Schwester, meinen Bruder]]. [[euer]] loses an e: [[eure Kinder]]."))
        + blatt(h("Mine, yours"), sz(`Das ist mein{m:er}. = That’s mine. (der Schlüssel)
          Das ist mein{f:e}. = That’s mine. (die Tasche)
          Das ist mein{n:s}. = That’s mine. (das Buch)
          Das gehört mir. = That belongs to me.`))
        + blatt(h("With it, about it"), sz(`Ich warte {V:darauf}. = I’m waiting for it.
          Ich denke {V:daran}. = I’m thinking of it.
          Bist du {V:dafür}? = Are you for it?`), hin("For things, [[da]] joins the preposition: [[damit, davon, dafür]]. Before a vowel an r slips in: [[darauf, daran]]. For people you say [[auf ihn, mit ihr]]."))
        + blatt(h("Someone, everyone, one"), wl(`man = one, you, people
          jemand, niemand = someone, nobody
          etwas, nichts = something, nothing
          alles, alle = everything, everyone
          jeder, jede, jedes = every, each
          einige, ein paar = some, a few
          beide = both
          derselbe, dieselbe, dasselbe = the same`), sz(`{V:Man} darf hier nicht rauchen. = You can’t smoke here.`))
        + blatt(h("This and that"), t(tabArt("eng", " ; m:masc. ; f:fem. ; n:neuter ; plural", "this ; [[dieser]] ; [[diese]] ; [[dieses]] ; [[diese]]", "that ; [[der da]] ; [[die da]] ; [[das da]] ; [[die da]]", "which? ; [[welcher]] ; [[welche]] ; [[welches]] ; [[welche]]")))],
      praep: ["Prepositions", () => blatt(h("Which case?"), t(tabArt("erste", "", "D:always dative ; [[aus, bei, mit, nach, seit, von, zu, gegenüber]]", "A:always accusative ; [[durch, für, gegen, ohne, um, bis]]", "both ; [[in, an, auf, unter, über, vor, hinter, neben, zwischen]]", "G:genitive ; [[wegen, während, trotz, statt]]")), hin("With the ones that take both: where to? accusative. Where? dative."))
        + blatt(h("Merging"), t(tab("", "[[zu dem, zu der]] ; [[zum, zur]]", "[[in dem, in das]] ; [[im, ins]]", "[[an dem, an das]] ; [[am, ans]]", "[[bei dem, von dem]] ; [[beim, vom]]")))
        + blatt(h("How do I say “to”?"), t(tabArt("erste", "", "[[nach]] ; [[nach Berlin, nach Italien, nach Hause]]|cities, countries, home", "[[in]] ; [[in die Schweiz, ins Kino, in die Schule]]|into something", "[[zu]] ; [[zum Arzt, zu Anna, zum Bahnhof]]|people, a destination", "[[an]] ; [[ans Meer, an den See]]|up to the edge, water", "[[auf]] ; [[auf den Markt, auf eine Party]]|open places, events")))
        + blatt(h("Where exactly?"), wl(`in der Tasche = in the bag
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
        + blatt(h("Put, lie, stand"), t(tab("A:where to? ; D:where?", "[[legen]]|to lay ; [[liegen]]|to lie", "[[stellen]]|to put upright ; [[stehen]]|to stand", "[[setzen]]|to set, to seat ; [[sitzen]]|to sit", "[[hängen, hängte]]|to hang up ; [[hängen, hing]]|to hang")), hin("English often just says “is”: [[Die Flasche steht auf dem Tisch, das Buch liegt daneben]] (the bottle is on the table, the book is next to it)."))
        + blatt(h("Time"), wl(`um drei Uhr = at three o’clock
          am Montag, am 5. Mai = on Monday, on 5 May
          am Morgen, am Abend = in the morning, in the evening
          in der Nacht = at night
          im Mai, im Sommer = in May, in summer
          2020, im Jahr 2020 = in 2020
          vor dem Essen, nach dem Essen = before the meal, after the meal
          bis morgen = until tomorrow, by tomorrow
          von Montag bis Freitag = from Monday to Friday`))
        + blatt(h("Fixed pairs"), wl(`warten auf = to wait for
          denken an = to think of
          sprechen mit, über = to talk to, about
          fragen nach = to ask about
          bitten um = to ask for
          Angst haben vor = to be afraid of
          stolz auf = proud of
          zufrieden mit = happy with
          teilnehmen an = to take part in
          abhängen von = to depend on`))],
      aussprache: ["Reading and speaking", () => blatt(h("Letters and their sounds"), spricht(`Wein ; ei is eye, w is v ; wine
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
        + blatt(h("Two dots change the sound"), t(tab("without ; with", "[[schon]]|already ; [[schön]]|beautiful", "[[Mutter]]|mother ; [[Mütter]]|mothers", "[[fahren]]|to drive ; [[er fährt]]|he drives")), hin("[[ä]]: e as in “bed”. [[ö]]: say the e of “bed” and round your lips. [[ü]]: say “ee” and round your lips. If you can’t type them, write [[ae, oe, ue]]."))
        + blatt(h("Two kinds of ch"), spricht(`ich ; soft, like the h in “huge” ; I
          Mädchen ; soft ; girl
          Buch ; rough, as in “loch” ; book
          acht ; rough ; eight
          sechs ; chs is ks ; six
          richtig ; -ig sounds like -ich ; right`), hin("Rough after a, o, u and au, soft everywhere else. [[chs]] is ks in [[sechs, wechseln]], but soft ch and s in [[nächste, höchste]]. In the south [[-ig]] is mostly spoken as ik."))
        + blatt(h("The r and the end of the word"), hin("[[r]] is made at the back of the throat. At the end, [[-er]] is almost a short “uh”: [[Lehrer, Wasser]].", "At the end of a word b, d, g sound like p, t, k: [[halb, Hund, Tag]]. In the plural you hear them again: [[Hunde, Tage]].", "A final [[-e]] is always spoken: [[Lampe]] has two syllables."))
        + blatt(h("Long or short?"), t(tab("long ; short", "[[Ofen]]|oven ; [[offen]]|open", "[[Miete]]|rent ; [[Mitte]]|middle", "[[Staat]]|state ; [[Stadt]]|city", "[[Höhle]]|cave ; [[Hölle]]|hell")), hin("A double consonant makes the vowel before it short. An h after the vowel, a double vowel or [[ie]] makes it long, and that h is silent: [[Jahr]]. In [[Familie]] and [[Italien]] you hear i and e separately."))
        + blatt(h("Where is the stress?"), hin("Mostly on the first syllable: [[ARbeiten, URlaub]] (holiday). Not on [[be-, ge-, er-, ver-]]: [[verSTEHen]]. Foreign words are often stressed at the end: [[StuDENT, MuSIK, telefoNIEren]]. The capitals here only show the stress."))
        + blatt(h("Capital letters"), hin("Every noun has a capital letter, also in the middle of a sentence: [[Ich lese ein Buch]]. [[ich]] is written small, the formal [[Sie, Ihnen, Ihr]] with a capital. Languages and nationalities as adjectives are small: [[ein deutsches Buch]]."))],
      zahlen: ["Numbers, time, date", () => blatt(h("Zero to a hundred"), raster([[0, "null"], [1, "eins"], [2, "zwei"], [3, "drei"], [4, "vier"], [5, "fünf"], [6, "sechs"], [7, "sieben"], [8, "acht"], [9, "neun"], [10, "zehn"], [11, "elf"], [12, "zwölf"], [13, "dreizehn"], [16, "sechzehn"], [17, "siebzehn"], [20, "zwanzig"], [21, "einundzwanzig"], [30, "dreißig"], [40, "vierzig"], [50, "fünfzig"], [60, "sechzig"], [70, "siebzig"], [80, "achtzig"], [90, "neunzig"], [100, "hundert"]]), hin("The ones come before the tens: 21 is “one-and-twenty”, 45 is [[fünfundvierzig]]. All in one word.", "On the phone people say [[zwo]] for 2, so it isn’t taken for [[drei]]."))
        + blatt(h("Big numbers"), wl(`zweihundertfünf = 205
          tausend = 1000 (without “a”)
          zweitausend = 2000
          eine Million = a million
          eine Milliarde = a billion!`), hin("Point and comma are swapped: 1.000 is a thousand, 1,5 is one and a half ([[eins Komma fünf]])."))
        + blatt(h("First, second"), wl(`der erste = 1st
          der zweite = 2nd
          der dritte = 3rd
          der vierte = 4th
          der siebte = 7th
          der achte = 8th
          der zwanzigste = 20th`), hin("Up to 19 add [[-te]], from 20 [[-ste]]. In figures just a full stop: 3. is [[der dritte]]."))
        + blatt(h("The time"), sz(`Wie spät ist es? = What time is it?
          Es ist ein Uhr. = It’s one o’clock.
          Es ist {V:halb drei}. = It’s half past two!
          Viertel nach zwei = quarter past two
          Viertel vor drei = quarter to three
          zehn nach zwei = ten past two
          um 14 Uhr = at 2 pm`), hin("The trap: [[halb drei]] is half way to three, so half past two.", "Timetables and appointments use the 24-hour clock: 19:30 is [[neunzehn Uhr dreißig]]."))
        + blatt(h("Days and months"), raster([["Mon", "Montag"], ["Tue", "Dienstag"], ["Wed", "Mittwoch"], ["Thu", "Donnerstag"], ["Fri", "Freitag"], ["Sat", "Samstag"], ["Sun", "Sonntag"]]), "<p>&nbsp;</p>", raster([["Jan", "Januar"], ["Feb", "Februar"], ["Mar", "März"], ["Apr", "April"], ["May", "Mai"], ["June", "Juni"], ["July", "Juli"], ["Aug", "August"], ["Sep", "September"], ["Oct", "Oktober"], ["Nov", "November"], ["Dec", "Dezember"]]), hin("All are masculine. “On Monday” is [[am Montag]], “on Mondays” is [[montags]], with a small letter."))
        + blatt(h("Date"), sz(`Heute ist der dritte Mai. = Today is the third of May.
          am 5. Mai 2024 = on 5 May 2024
          Ich bin 1990 geboren. = I was born in 1990.`), hin("Read it as [[am fünften Mai]]. The day always comes first: 5.12. is the fifth of December."))],
      fallen: ["Common traps", () => blatt(h("False friends"), t(tab("German ; means ; and not", ...G.freunde)))
        + blatt(h("Thinking in English"), t(tab("Not this ; But this", ...G.mitgedacht)))
        + blatt(h("Easily confused"), wl(`wissen, kennen = to know (facts), to know (people, places)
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
        + blatt(h("Which “you”?"), t(tabArt("erste", "", "[[du]] ; family, friends, children, young people", "[[ihr]] ; several of them", "[[Sie]] ; strangers, shops, offices, for one person or more")), sz(`Wollen wir {V:du} sagen? = Shall we say du?`), hin("Use [[Sie]] together with [[Herr]] or [[Frau]] and the surname, [[du]] with the first name. If in doubt, use [[Sie]] and wait until the other person offers [[du]]."))
        + blatt(h("Small words that colour a sentence"), sz(`Komm {V:doch} mit! = Do come along!
          Warte {V:mal}! = Wait a second!
          Was machst du {V:denn}? = What are you up to?
          Das ist {V:ja} schön! = Oh, that’s nice!`), hin("[[doch, mal, denn, ja]] have no translation of their own here. They make a sentence friendlier, more curious or surprised."))
        + blatt(h("For every day"), sz(`Guten Tag. Guten Abend. = Hello. Good evening.
          Hallo! Tschüss! = Hi! Bye!
          Danke. Bitte. = Thank you. You’re welcome.
          Entschuldigung. = Excuse me. Sorry.
          Ich verstehe nicht. = I don’t understand.
          Wie bitte? = Pardon?
          Auf Wiedersehen. Bis bald. = Goodbye. See you soon.`), hin("[[Bitte]] has three jobs: “please”, “you’re welcome” and “here you are”."))],
    };
  },
};
}
