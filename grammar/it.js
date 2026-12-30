// Italian grammar. The source texts are German, English is in it-en.js. All texts and examples are our own. Notation and building blocks: see engine.js. {m:..} {f:..} = gender. Text@context: the same German word, translated in two ways.
{
const { table, styledTable, change, sentence, timeline, station, six, persons: personsOf } = window.GRAMMAR_ENGINE.blocks;
const PERSONS = [["io", "ich"], ["tu", "du"], ["lui, lei", "er, sie"], ["noi", "wir"], ["voi", "ihr"], ["loro", "sie@viele"]], persons = personsOf(PERSONS);
(window.GRAMMAR ??= {}).it = {
  id: "it", source: "de", title: "Italienische Grammatik", voice: "it", persons: PERSONS,
  start: { verb: 0, tense: 0, tenseVerb: 0 },
  overview: {
    facts: [["Bei den Nomen gibt es", [[2, "Geschlechter"], [2, "Zahlen"], [0, "Fälle"]]], ["Bei den Verben gibt es", [[3, "Gruppen: -are, -ere, -ire"], [6, "Personen"], [2, "Hilfsverben im Perfekt"]]]],
    groups: [
      ["Rund ums Verb", [["verbs", "parl{V:o}, parl{V:i}"], ["tenses", "ho parlato"], ["everyday", "ho fame, sto bene"], ["past", "mangia{V:vo}"], ["subjunctive", "che veng{V:a}"], ["commands", "Vieni! Guarda!"]]],
      ["Rund ums Nomen", [["nouns", "{m:il}, {m:lo}, {f:la}"], ["adjectives", "ross{m:o}, ross{f:a}"], ["pronouns", "mi, lo, gli"], ["prepositions", "a, in, da"]]],
      ["Rund um den Satz", [["questions", "Chi? Dove?"], ["sentences", "che, cui, se"]]],
      ["Grundlagen", [["pronunciation", "ce, che, gli"], ["numbers", "uno, due, tre"], ["traps", "caldo, camera"]]],
    ],
    contrast: ["Anders als im Deutschen", ["Fällt weg", ["das dritte Geschlecht (das)", "alle Fälle bei Nomen", "„ich, du, er“ vor dem Verb", "Großschreibung von Nomen"]], ["Kommt dazu", ["mehrere Wörter für „der“: il, lo, l’", "Artikel vor „mein“: il mio libro", "Verschmolzenes: al, nella, dello", "Endungen bei Adjektiven auch nach „sein“"]]],
  },
  parts: ["Erste Sätze", "Im Alltag", "Kleine Wörter", "Gestern", "Morgen und Wünsche"],
  // id = fixed mark for what is done, never change or reuse one
  // extra = added later, see engine.js. review = a mix of the exercises of these stations
  stations: [
    { id: "laut", t: 0, reading: true, name: "So klingt es", short: "Fast wie es dasteht", sheet: "pronunciation", rule: "Man spricht fast jeden Buchstaben, ähnlich wie im Deutschen. Aufpassen musst du bei c, g und sc vor e und i.",
      table: table("", "[[ce, ci]]|tsche, tschi ; [[che, chi]]|ke, ki", "[[ge, gi]]|dsche, dschi ; [[ghe, ghi]]|ge, gi", "[[sce, sci]]|sche, schi ; [[sche, schi]]|ske, ski", "[[gn]]|nj ; [[gli]]|lji", "[[v]]|w ; [[z]]|ts oder ds", "[[h]]|immer stumm ; [[qu]]|ku"),
      examples: `la pizza = die Pizza
        gli spaghetti = die Spaghetti
        ciao = hallo, tschüs`,
      note: "Steht nach ci, gi oder sci noch ein Vokal, hört man das i meist nicht: [[ciao]] klingt „tschau“. Doppelte Konsonanten hältst du länger: [[nonno]] (Opa), [[nono]] (neunter). Betont wird meist die vorletzte Silbe. Ein Strich am Ende zeigt die Ausnahme: [[città]]. Manche Wörter lernst du mit ihrer Betonung: [[tavolo]] ist vorn betont.",
      practice: `Kirche | chiesa | kjesa / tschjesa / schjesa | [[chi]] ist ki, das h macht das c hart.
        Eis | gelato | dschelato / gelato / schelato | [[ge]] klingt wie dsche.
        Abendessen | cena | tschena / kena / zena | [[ce]] klingt wie tsche.
        Familie | famiglia | familja / famigla / famikja | [[gli]] klingt wie lj.
        Traum | sogno | sonjo / sogno / songo | [[gn]] klingt wie nj.
        Schlüssel | chiave | kjawe / tschjawe / schjawe | [[chi]] ist ki, [[v]] ist w.
        Guten Tag | buongiorno | buondschorno / buongjorno / buonschorno | [[gio]] klingt wie dscho.
        Zucker | zucchero | zukkero / zutschero / suschero | [[che]] ist ke, [[z]] ist hier ts.
        Schinken | prosciutto | proschutto / proskutto / prostschutto | [[sciu]] klingt wie schu.` },
    { id: "essere", t: 0, name: "Ich bin Anna", short: "Das Verb [[essere]]", sheet: "everyday", purpose: "Sag, wer du bist und woher du kommst.", rule: "Das „ich“ lässt du meist weg. [[sono]] heißt schon „ich bin“.",
      table: persons(["{V:sono}", "{V:sei}", "{V:è}", "{V:siamo}", "{V:siete}", "{V:sono}"]),
      examples: `{V:Sono} Anna. = Ich bin Anna.
        {V:Sei} di Roma? = Bist du aus Rom?
        {V:Siamo} amici. = Wir sind Freunde.`,
      note: "Für das höfliche „Sie“ nimmst du [[Lei]] mit der Form von „sie“ (eine Frau): [[Lei è di Roma?]] Zu mehreren sagst du [[voi]].",
      more: ["[[io, tu, lui]] sagst du nur zur Betonung: [[Io sono Anna, e tu?]]", "[[sono]] ist „ich bin“ und „sie sind“, der Zusammenhang hilft."],
      words: "di = aus, von; amici = Freunde; medico = Arzt, Ärztin; insegnante = Lehrer, Lehrerin; italiano = Italiener; e = und; qui = hier",
      practice: `Ich bin Anna. | ___ Anna. | Sono / Sei / È | [[sono]] reicht, „ich“ steckt schon drin.
        Wir sind aus Rom. | ___ di Roma. | Siamo / Siete / Sono | „wir sind“ ist [[siamo]].
        Sie ist Ärztin. | Lei ___ medico. | è / sei / sono | Zu [[lei]] gehört [[è]].
        Bist du Lehrerin? | ___ insegnante? | Sei / È / Sono | „du bist“ ist [[sei]].
        Sie (alle) sind Freunde. | Loro ___ amici. | sono / siamo / siete | Zu [[loro]] gehört [[sono]].
        Seid ihr aus Rom? | ___ di Roma? | Siete / Siamo / Sono | „ihr seid“ ist [[siete]].
        Sind Sie Arzt? (eine Person) | Lei ___ medico? | è / sei / siete | [[Lei]] steht mit der Form von „sie“ (eine Frau).
        Paolo ist hier. | Paolo ___ qui. | è / e / sei | [[è]] mit Strich ist „ist“, [[e]] ist „und“.
        Was heißt das? | Siamo qui. | Wir sind hier. / Ihr seid hier. / Sie (alle) sind hier. | [[siamo]] ist immer „wir“.` },
    { id: "genere", t: 0, name: "Er oder sie?", short: "[[il]] und [[la]]", sheet: "nouns", purpose: "Es gibt nur männlich und weiblich, kein „das“.", rule: "Wörter auf [[-o]] sind meist [[il]], Wörter auf [[-a]] meist [[la]]. Auf [[-e]] kann beides sein.",
      table: table("m:il, un|der, ein ; f:la, una|die, eine", "[[libr{m:o}]]|Buch ; [[cas{f:a}]]|Haus", "[[vin{m:o}]]|Wein ; [[port{f:a}]]|Tür", "[[ristorant{m:e}]]|Restaurant ; [[stazion{f:e}]]|Bahnhof"),
      examples: `{m:Il} libro è nuovo. = Das Buch ist neu.
        È {f:una} casa. = Es ist ein Haus.
        {f:La} stazione è qui. = Der Bahnhof ist hier.`,
      note: "Bei [[-e]] lernst du den Artikel mit. Fast alle auf [[-zione, -sione]] sind weiblich, die auf [[-ore]] meist männlich: [[il colore]] (Farbe).",
      forms: table("", "[[il problema]]|Problem ; [[il cinema]]|Kino", "[[la mano]]|Hand ; [[la foto]]|Foto"),
      words: "il libro = Buch; la casa = Haus; il vino = Wein; la porta = Tür; il ristorante = Restaurant; la stazione = Bahnhof; il problema = Problem; la mano = Hand; la macchina = Auto; il pane = Brot; nuovo = neu",
      practice: `das Buch | ___ libro | il / la / una | Auf [[-o]], also [[il]].
        das Haus | ___ casa | la / il / un | Auf [[-a]], also [[la]].
        eine Tür | ___ porta | una / un / il | Auf [[-a]], also [[una]].
        ein Wein | ___ vino | un / una / la | Auf [[-o]], also [[un]].
        der Bahnhof | ___ stazione | la / il / un | Wörter auf [[-zione]] sind weiblich.
        ein Restaurant | ___ ristorante | un / una / la | Auf [[-e]], hier männlich: [[il ristorante]].
        die Hand | ___ mano | la / il / un | Eine Ausnahme: [[la mano]].
        ein Problem | ___ problema | un / una / la | Eine Ausnahme: [[il problema]].
        ein Auto | ___ macchina | una / un / il | Auf [[-a]], also [[una]].` },
    { id: "articolo", t: 0, name: "Drei Wörter für „der“", short: "[[il, lo, l’]]", sheet: "nouns", purpose: "Der Anfang des nächsten Wortes entscheidet.", rule: "Vor Vokal: [[l’]], weiblich auch [[un’]]. Männlich vor [[z]] oder [[s]] mit Konsonant: [[lo, uno]]. Sonst [[il, un]] und [[la, una]].",
      table: table(" ; m:er ; f:sie", "normal ; [[il libro, un libro]] ; [[la casa, una casa]]", "vor Vokal ; [[l’amico, un amico]] ; [[l’amica, un’amica]]", "z, s mit Konsonant ; [[lo zio, uno studente]] ; [[la zia, una strada]]"),
      examples: `{m:Lo} studente è qui. = Der Student ist hier.
        {f:L’}acqua è fredda. = Das Wasser ist kalt.
        È {f:un’}amica di Anna. = Sie ist eine Freundin von Anna.`,
      note: "Der Strich bei „ein“ steht nur vor weiblichen Wörtern: [[un’amica]], aber [[un amico]].",
      more: ["[[lo]] steht auch vor gn, ps und y: [[lo yogurt]].", "Schiebt sich ein anderes Wort dazwischen, zählt dessen Anfang: [[lo zio, il vecchio zio]] (der alte Onkel)."],
      words: "l’amico = Freund; l’amica = Freundin; lo zio = Onkel; la zia = Tante; lo studente = Student; la strada = Straße; l’acqua = Wasser; l’hotel (m) = Hotel; lo zucchero = Zucker; l’isola = Insel",
      practice: `der Freund | ___ amico | l’ / il / lo | Vor Vokal: [[l’]].
        der Student | ___ studente | lo / il / l’ | [[s]] mit Konsonant: [[lo]].
        der Zucker | ___ zucchero | lo / il / la | Vor [[z]]: [[lo]].
        die Straße | ___ strada | la / lo / l’ | Weiblich bleibt es [[la]], auch vor [[str]].
        ein Student | ___ studente | uno / un / una | [[s]] mit Konsonant: [[uno]].
        eine Freundin | ___ amica | un’ / un / uno | Weiblich vor Vokal: [[un’]].
        ein Freund | ___ amico | un / un’ / uno | Männlich vor Vokal: [[un]] ohne Strich.
        das Wasser | ___ acqua | l’ / la / lo | Vor Vokal: [[l’]].
        das Hotel | ___ hotel | l’ / il / lo | Das h ist stumm, also [[l’]].` },
    { id: "plurale", t: 0, name: "Rote Häuser", short: "Mehrzahl und Adjektive", sheet: "nouns", purpose: "Alles, was zusammengehört, passt sich an.", rule: "Kein -s, der letzte Vokal wechselt: [[-o]] und [[-e]] werden [[-i]], weibliches [[-a]] wird [[-e]]. Das Adjektiv macht mit.",
      table: table(" ; eins ; viele", "er ; [[il libro ross{m:o}]] ; [[{m:i} libr{m:i} ross{m:i}]]", "er ; [[lo zio, l’amico]] ; [[{m:gli} zi{m:i}, {m:gli} amic{m:i}]]", "sie ; [[la casa ross{f:a}]] ; [[{f:le} cas{f:e} ross{f:e}]]", "auf -e ; [[la chiave]] ; [[{f:le} chiav{f:i}]]"),
      examples: `una casa bianc{f:a} = ein weißes Haus
        i libri sono car{m:i} = die Bücher sind teuer
        due stazion{f:i} grand{f:i} = zwei große Bahnhöfe`,
      note: "Adjektive stehen meist hinter dem Nomen, die auf [[-e]] haben nur zwei Formen: [[grande, grandi]]. Nie ändern sich Wörter mit Strich am Ende, Fremdwörter und Abkürzungen: [[due città, due bar, due foto]].",
      more: ["[[il]] wird [[i]], [[lo]] und männliches [[l’]] werden [[gli]], alles Weibliche bekommt [[le]].", "Männliche auf [[-a]] bekommen [[-i]]: [[i problemi]].", "Damit der Klang bleibt, kommt oft ein h dazu: [[bianca, bianche]]."],
      words: "rosso = rot; bianco = weiß; grande = groß; piccolo = klein; caro = teuer; la chiave = Schlüssel; la città = Stadt; due = zwei; tre = drei",
      practice: `ein weißes Haus | una casa ___ | bianca / bianco / bianche | [[casa]] ist weiblich, Einzahl.
        die roten Bücher | i libri ___ | rossi / rosso / rosse | [[i libri]]: männlich, Mehrzahl.
        die Häuser | le ___ | case / casi / casas | [[-a]] wird [[-e]].
        zwei Schlüssel | due ___ | chiavi / chiave / chiava | [[-e]] wird [[-i]].
        die Freunde | ___ amici | gli / i / le | Männlich: [[lo]] und [[l’]] werden [[gli]].
        Die Häuser sind klein. | Le case sono ___. | piccole / piccoli / piccola | Auch nach „sein“ passt sich das Adjektiv an.
        drei Städte | tre ___ | città / citte / cittài | Mit Strich am Ende ändert sich nichts.
        ein großes Haus | una casa ___ | grande / granda / grandi | [[grande]] hat in der Einzahl nur eine Form.
        Die Autos sind teuer. | Le macchine sono ___. | care / cari / cara | Weiblich, Mehrzahl: [[-e]].` },
    { id: "are", t: 0, name: "Ich spreche", short: "Verben auf [[-are]]", sheet: "verbs", purpose: "Die größte Gruppe der Verben.", rule: "Nimm [[-are]] weg und häng die Endung der Person an.",
      table: persons(six("parl", "parlo parli parla parliamo parlate parlano")),
      examples: `Parl{V:o} italiano. = Ich spreche Italienisch.
        Lavor{V:i} qui? = Arbeitest du hier?
        Anna compr{V:a} il pane. = Anna kauft das Brot.`,
      note: "Bei [[mangiare]] (essen) gibt es nur ein i: [[tu mangi, noi mangiamo]], bei [[cercare]] (suchen) ein h: [[tu cerchi]].",
      more: ["Die Endung sagt, wer es tut. Ein einzelnes [[-o]] wie in [[parlo]] ist in der Gegenwart „ich“, [[-i]] immer „du“, [[-iamo]] immer „wir“.", "Bei „sie“ (alle) liegt die Betonung weit vorn: [[pàrlano]]."],
      words: "parlare = sprechen; lavorare = arbeiten; comprare = kaufen; mangiare = essen; abitare = wohnen; italiano = Italienisch; molto = viel; che cosa = was; il caffè = Kaffee; a casa = zu Hause; a Roma = in Rom",
      practice: `Ich arbeite hier. | ___ qui. | Lavoro / Lavora / Lavori | „ich“ endet auf [[-o]].
        Du sprichst Italienisch. | ___ italiano. | Parli / Parla / Parlate | „du“ endet auf [[-i]].
        Anna kauft das Brot. | Anna ___ il pane. | compra / compro / comprano | Anna ist „sie“: [[-a]].
        Wir wohnen in Rom. | ___ a Roma. | Abitiamo / Abitate / Abitano | „wir“ endet auf [[-iamo]].
        Sie (alle) sprechen viel. | ___ molto. | Parlano / Parla / Parliamo | Mehrere enden auf [[-ano]].
        Kauft ihr das Haus? | ___ la casa? | Comprate / Comprano / Compri | „ihr“ endet auf [[-ate]].
        Was isst du? | Che cosa ___? | mangi / mangii / mangia | Nur ein i: [[mangi]].
        Sprechen Sie Italienisch? (eine Person) | Lei ___ italiano? | parla / parli / parlate | [[Lei]] wie „sie“: [[-a]].
        Was heißt das? | Lavoriamo a casa. | Wir arbeiten zu Hause. / Ihr arbeitet zu Hause. / Ich arbeite zu Hause. | [[-iamo]] ist immer „wir“.` },
    { id: "non", t: 0, name: "Nein und Fragen", short: "[[non, chi, dove]]", sheet: "questions", purpose: "Verneinen und fragen, ganz ohne Hilfswort.", rule: "[[non]] steht vor dem Verb. Bei Ja-Nein-Fragen hebt sich nur die Stimme.",
      table: sentence("V:Non ; parlo ; italiano") + sentence("Parli ; italiano?") + table("", "[[che cosa]]|was ; [[chi]]|wer ; [[dove]]|wo, wohin", "[[quando]]|wann ; [[come]]|wie ; [[perché]]|warum, weil"),
      examples: `{V:Non} mangio. = Ich esse nicht.
        {V:Dove} lavori? = Wo arbeitest du?
        {V:Non} compro {V:niente}. = Ich kaufe nichts.`,
      note: "Steht [[niente]] (nichts), [[mai]] (nie) oder [[nessuno]] (niemand) hinter dem Verb, kommt vorn trotzdem [[non]].",
      more: ["[[no]] ist nur das Wort „nein“: [[No, non parlo italiano.]]", "Vor [[è]] verkürzt man: [[dov’è]] (wo ist), [[com’è]] (wie ist).", "„Was“ ist auch nur [[che]] oder [[cosa]]."],
      words: "che cosa = was; chi = wer; dove = wo, wohin; quando = wann; come = wie; perché = warum, weil; niente = nichts; mai = nie; sì = ja; no = nein",
      practice: `Ich spreche kein Italienisch. | ___ italiano. | Non parlo / Parlo non / No parlo | [[non]] steht vor dem Verb.
        Wo wohnst du? | ___ abiti? | Dove / Come / Chi | „wo“ ist [[dove]].
        Was kaufst du? | ___ compri? | Che cosa / Chi / Quando | „was“ ist [[che cosa]].
        Wer ist es? | ___ è? | Chi / Che cosa / Come | „wer“ ist [[chi]].
        Ich kaufe nichts. | Non compro ___. | niente / mai / no | „nichts“ ist [[niente]], und vorn bleibt [[non]].
        Er arbeitet nie. | ___ lavora mai. | Non / No / Niente | Steht [[mai]] hinter dem Verb, braucht es vorn [[non]].
        Nein, ich bin nicht Anna. | ___, non sono Anna. | No / Non / Niente | „nein“ allein ist [[no]].
        Wann arbeitest du? | ___ lavori? | Quando / Dove / Perché | „wann“ ist [[quando]].
        Was heißt das? | Perché non mangi? | Warum isst du nicht? / Wann isst du nicht? / Was isst du nicht? | [[perché]] ist „warum“.` },
    { id: "numbers", t: 0, extra: true, name: "Eins, zwei, drei", short: "Zählen bis hundert", sheet: "numbers", purpose: "Fürs Telefon, fürs Alter, fürs Einkaufen.", rule: "Zehner und Einer werden ein Wort: [[trentadue]]. Vor [[uno]] und [[otto]] fällt der letzte Vokal weg: [[trentuno, trentotto]].",
      table: table("", "[[uno]]|1 ; [[due]]|2 ; [[tre]]|3", "[[quattro]]|4 ; [[cinque]]|5 ; [[sei]]|6", "[[sette]]|7 ; [[otto]]|8 ; [[nove]]|9", "[[dieci]]|10 ; [[undici]]|11 ; [[dodici]]|12", "[[tredici]]|13 ; [[quattordici]]|14 ; [[quindici]]|15", "[[sedici]]|16 ; [[diciassette]]|17 ; [[diciotto]]|18") + table("", "[[venti]]|20 ; [[trenta]]|30 ; [[quaranta]]|40", "[[cinquanta]]|50 ; [[sessanta]]|60 ; [[settanta]]|70", "[[ottanta]]|80 ; [[novanta]]|90 ; [[cento]]|100"),
      examples: `trentadue = zweiunddreißig
        ventotto = achtundzwanzig
        centocinque = hundertfünf`,
      note: "Ab 17 dreht sich die Reihenfolge um: [[diciassette, diciotto, diciannove]].",
      more: ["Am Ende bekommt [[tre]] einen Akzent: [[ventitré]].", "Vor einem Nomen wird [[uno]] zum Artikel: [[un libro, una casa]]."],
      practice: `45 | ___ | quarantacinque / cinquantaquattro / cinquequaranta | Erst 40, dann 5.
        28 | ___ | ventotto / ventiotto / ottoventi | Vor [[otto]] fällt das i weg.
        31 | ___ | trentuno / trentauno / unotrenta | Vor [[uno]] fällt das a weg.
        60 | ___ | sessanta / settanta / sedici | [[sessanta]] kommt von [[sei]].
        70 | ___ | settanta / sessanta / sette | [[settanta]] kommt von [[sette]].
        12 | ___ | dodici / due / dieci | [[dodici]] ist 12, [[dieci]] ist 10.
        16 | ___ | sedici / sei / sessanta | [[sedici]] ist 16, [[sessanta]] ist 60.
        100 | ___ | cento / cinquanta / cinque | [[cento]] ist 100, [[cinquanta]] ist 50.
        Was heißt das? | ottantadue | 82 / 28 / 72 | [[ottanta]] ist 80, [[due]] ist 2.` },
    { id: "mix1", t: 0, review: ["essere", "genere", "articolo", "plurale", "are", "non", "numbers"] },
    { id: "avere", t: 1, name: "Ich habe Hunger", short: "Das Verb [[avere]]", sheet: "everyday", purpose: "Haben, und vieles, was man auf Italienisch „hat“.", rule: "Lern [[avere]] auswendig. Das h ist stumm. Du brauchst es auch für die Vergangenheit.",
      table: persons(["{V:ho}", "{V:hai}", "{V:ha}", "{V:abbiamo}", "{V:avete}", "{V:hanno}"]),
      examples: `{V:Ho} fame. = Ich habe Hunger.
        {V:Hai} tempo? = Hast du Zeit?
        Anna {V:ha} vent’anni. = Anna ist zwanzig Jahre alt.`,
      note: "Das Alter „hat“ man: [[Ho trent’anni]] (ich bin dreißig).",
      forms: table("", "[[avere caldo]]|mir ist warm ; [[avere freddo]]|mir ist kalt", "[[avere sonno]]|müde sein ; [[avere paura]]|Angst haben", "[[avere ragione]]|recht haben ; [[avere fretta]]|es eilig haben"),
      words: "la fame = Hunger; la sete = Durst; il tempo = Zeit; anni = Jahre; venti = zwanzig; trenta = dreißig; il fratello = Bruder; il cane = Hund; sonno = Müdigkeit",
      practice: `Ich habe Durst. | ___ sete. | Ho / Ha / Sono | „ich habe“ ist [[ho]].
        Hast du Hunger? | ___ fame? | Hai / Ha / Sei | Hunger „hat“ man: [[avere]].
        Wir haben ein Problem. | ___ un problema. | Abbiamo / Avete / Siamo | „wir haben“ ist [[abbiamo]].
        Sie (alle) haben Zeit. | ___ tempo. | Hanno / Ha / Anno | [[hanno]] mit h ist „sie haben“, [[anno]] ist „Jahr“.
        Ich bin dreißig Jahre alt. | ___ trent’anni. | Ho / Sono / Hai | Das Alter „hat“ man.
        Habt ihr einen Hund? | ___ un cane? | Avete / Hanno / Abbiamo | „ihr habt“ ist [[avete]].
        Ich bin müde. (Schlaf) | ___ sonno. | Ho / Sono / È | Müdigkeit „hat“ man: [[ho sonno]].
        Haben Sie einen Bruder? (eine Person) | Lei ___ un fratello? | ha / hai / avete | [[Lei]] steht mit [[ha]].
        Was heißt das? | Non ha fame. | Er hat keinen Hunger. / Ich habe keinen Hunger. / Sie (alle) haben keinen Hunger. | [[ha]]: er, sie oder Sie.` },
    { id: "ce", t: 1, name: "Es gibt", short: "[[c’è]] und [[ci sono]]", sheet: "everyday", purpose: "Fragen, ob es etwas gibt, und sagen, wo es ist.", rule: "Eins: [[c’è]]. Mehrere: [[ci sono]]. Mit Nein: [[non c’è, non ci sono]].",
      table: table("eins ; viele", "[[C’è un hotel.]]|Es gibt ein Hotel. ; [[Ci sono due hotel.]]|Es gibt zwei Hotels.", "[[Non c’è latte.]]|Es gibt keine Milch. ; [[Non ci sono treni.]]|Es gibt keine Züge."),
      examples: `{V:C’è} un bar qui vicino? = Gibt es hier in der Nähe eine Bar?
        {V:Ci sono} molti libri. = Es gibt viele Bücher.
        {V:C’è} Anna? = Ist Anna da?`,
      note: "Fängt der Satz mit der Sache an, reicht [[è, sono]]: [[L’hotel è qui]] (das Hotel ist hier). [[Dov’è]] fragt, wo etwas Bestimmtes ist: [[Dov’è la stazione?]]",
      words: "il bar = Bar, Café; qui vicino = hier in der Nähe; il latte = Milch; il treno = Zug; molti, molte = viele@menge; il bagno = Toilette, Bad; dov’è = wo ist; il supermercato = Supermarkt",
      practice: `Gibt es ein Restaurant? | ___ un ristorante? | C’è / Ci sono / È | Eins: [[c’è]].
        Es gibt zwei Züge. | ___ due treni. | Ci sono / C’è / Sono | Mehrere: [[ci sono]].
        Es gibt keine Milch. | ___ latte. | Non c’è / C’è non / Non è | [[non]] steht vor [[c’è]].
        Das Hotel ist hier. | L’hotel ___ qui. | è / c’è / ci sono | Der Satz fängt mit der Sache an: [[è]].
        Wo ist die Toilette? | ___ il bagno? | Dov’è / Dove sono / C’è | Eine bestimmte Sache: [[dov’è]].
        Es gibt viele Häuser. | ___ molte case. | Ci sono / C’è / Hanno | Mehrere: [[ci sono]].
        Gibt es einen Supermarkt? | ___ un supermercato? | C’è / Ci sono / Ha | Eins: [[c’è]].
        Die Schlüssel sind hier. | Le chiavi ___ qui. | sono / ci sono / è | Der Satz fängt mit der Sache an, mehrere: [[sono]].
        Was heißt das? | Non ci sono treni. | Es gibt keine Züge. / Die Züge sind hier. / Er hat keine Züge. | [[ci sono]] ist „es gibt“.` },
    { id: "prices", t: 1, extra: true, name: "Was kostet das?", short: "Preise und Einkaufen", sheet: "numbers", purpose: "Fragen, zahlen, fertig.", rule: "Eine Sache [[costa]], mehrere [[costano]]. Das Wort [[euro]] ändert sich nie.",
      table: table("", "[[Quanto cost{V:a} il libro?]] ; Was kostet das Buch?", "[[Quanto cost{V:ano} i libri?]] ; Was kosten die Bücher?", "[[due euro e cinquanta]] ; 2,50 €", "[[È troppo caro.]] ; Das ist zu teuer."),
      examples: `Il caffè cost{V:a} due euro. = Der Kaffee kostet zwei Euro.
        Quant’è? = Was macht das zusammen?
        Il conto, per favore. = Die Rechnung, bitte.`,
      note: "100 ist [[cento]] und 1000 ist [[mille]], beide ohne „ein“ davor: [[cento euro, mille euro]]. Ab 2000 heißt es [[-mila]]: [[duemila, tremila]].",
      words: "caro = teuer; economico = billig; troppo = zu, zu viel; il conto = Rechnung; i soldi = Geld; il biglietto = Fahrkarte; pagare = zahlen",
      practice: `Was kostet das Buch? | Quanto ___ il libro? | costa / costano / costi | Eine Sache: [[costa]].
        Was kosten die Bücher? | Quanto ___ i libri? | costano / costa / costi | Mehrere: [[costano]].
        zehn Euro | dieci ___ | euro / euri / euros | [[euro]] bleibt immer gleich.
        2,50 € | due euro e ___ | cinquanta / cinque / quindici | 50 ist [[cinquanta]].
        Das ist zu teuer. | È ___ caro. | troppo / quanto / conto | [[troppo]] ist „zu“.
        Die Rechnung, bitte. | Il ___, per favore. | conto / biglietto / caffè | [[il conto]] ist die Rechnung.
        tausend Euro | ___ euro | mille / un mille / cento | Vor [[mille]] steht kein „ein“.
        Was heißt das? | Il biglietto è economico. | Die Fahrkarte ist billig. / Die Fahrkarte ist teuer. / Das Geld ist weg. | [[economico]] ist billig.` },
    { id: "andare", t: 1, name: "Ich gehe ins Kino", short: "[[andare]] und [[al, alla]]", sheet: "prepositions", purpose: "Wohin du gehst und fährst.", rule: "[[a]] verschmilzt mit dem Artikel: [[a]] und [[il]] wird [[al]], [[a]] und [[la]] wird [[alla]].",
      table: persons(["{V:vado}", "{V:vai}", "{V:va}", "{V:andiamo}", "{V:andate}", "{V:vanno}"]) + table("", "[[a + il]] ; [[{V:al} cinema]]|ins Kino", "[[a + la]] ; [[{V:alla} stazione]]|zum Bahnhof", "[[a + l’]] ; [[{V:all’}hotel]]|ins Hotel", "[[a + lo]] ; [[{V:allo} stadio]]|ins Stadion"),
      examples: `{V:Vado} al cinema. = Ich gehe ins Kino.
        Dove {V:andate}? = Wohin geht ihr?
        {V:Andiamo} a mangiare. = Wir gehen essen.`,
      note: "Vor einem zweiten Verb steht [[a]]: [[Vado a lavorare]].",
      more: ["[[andare]] ist gehen und fahren.", "Genauso verschmelzen [[di, da, in, su]]: [[del, dal, nel, sul]].", "Ohne Artikel lernst du [[a casa]] (nach Hause) und [[in ufficio]] (ins Büro)."],
      words: "il cinema = Kino; il mare = Meer; lo stadio = Stadion; in ufficio = im Büro, ins Büro; a casa = nach Hause, zu Hause; domani = morgen; la scuola = Schule",
      practice: `Ich gehe ins Kino. | Vado ___ cinema. | al / alla / a il | [[a]] und [[il]] werden zu [[al]].
        Wir gehen zum Bahnhof. | Andiamo ___ stazione. | alla / al / a la | [[a]] und [[la]] werden zu [[alla]].
        Gehst du ins Hotel? | Vai ___ hotel? | all’ / al / allo | Vor Vokal und stummem h: [[all’]].
        Wohin geht Anna? | Dove ___ Anna? | va / vai / vanno | „sie geht“ ist [[va]].
        Sie (alle) fahren ans Meer. | ___ al mare. | Vanno / Vado / Andano | „sie gehen“ ist [[vanno]].
        Ich gehe nach Hause. | ___ a casa. | Vado / Ando / Va | „ich gehe“ ist [[vado]].
        Wir gehen essen. | Andiamo ___ mangiare. | a / al / di | Vor dem zweiten Verb: [[a]].
        Fahrt ihr morgen ans Meer? | ___ al mare domani? | Andate / Andiamo / Vate | „ihr geht“ ist [[andate]].
        Was heißt das? | Non vado allo stadio. | Ich gehe nicht ins Stadion. / Er geht nicht ins Stadion. / Ich bin nicht im Stadion. | [[vado]] ist „ich gehe“.` },
    { id: "ereire", t: 1, name: "Ich nehme, ich schlafe", short: "Verben auf [[-ere]] und [[-ire]]", sheet: "verbs", purpose: "Die zwei kleineren Gruppen.", rule: "„ich, du, wir“ enden wie bei [[-are]]. „er, sie“ endet auf [[-e]], mehrere auf [[-ono]].",
      table: table(" ; [[prendere]]|nehmen ; [[dormire]]|schlafen ; [[finire]]|beenden", "[[io]] ; [[prend{V:o}]] ; [[dorm{V:o}]] ; [[fin{V:isco}]]", "[[tu]] ; [[prend{V:i}]] ; [[dorm{V:i}]] ; [[fin{V:isci}]]", "[[lui, lei]] ; [[prend{V:e}]] ; [[dorm{V:e}]] ; [[fin{V:isce}]]", "[[noi]] ; [[prend{V:iamo}]] ; [[dorm{V:iamo}]] ; [[fin{V:iamo}]]", "[[voi]] ; [[prend{V:ete}]] ; [[dorm{V:ite}]] ; [[fin{V:ite}]]", "[[loro]] ; [[prend{V:ono}]] ; [[dorm{V:ono}]] ; [[fin{V:iscono}]]"),
      examples: `Prend{V:o} un caffè. = Ich nehme einen Kaffee.
        Anna dorm{V:e}. = Anna schläft.
        Cap{V:isci}? = Verstehst du?`,
      note: "Viele auf [[-ire]] schieben [[-isc-]] ein, außer bei „wir“ und „ihr“: [[finire, capire]] (verstehen), [[preferire]] (lieber mögen). Ohne [[-isc-]] gehen [[dormire, partire]] (abfahren), [[aprire]] (öffnen) und [[sentire]] (hören).",
      forms: table("", "[[bevo]]|[[bere]] trinken ; [[vengo]]|[[venire]] kommen ; [[esco]]|[[uscire]] ausgehen"),
      words: "prendere = nehmen; leggere = lesen; scrivere = schreiben; vedere = sehen; dormire = schlafen; partire = abfahren, weggehen; aprire = öffnen; finire = beenden; capire = verstehen; bere, bevo = trinken",
      practice: `Ich lese ein Buch. | ___ un libro. | Leggo / Legge / Leggi | „ich“ endet auch hier auf [[-o]].
        Anna nimmt den Zug. | Anna ___ il treno. | prende / prenda / prendi | „sie“ endet hier auf [[-e]].
        Ich verstehe nicht. | Non ___. | capisco / capo / capisce | [[capire]] mit [[-isc-]]: [[-isco]].
        Sie (alle) schlafen viel. | ___ molto. | Dormono / Dormano / Dormiscono | [[dormire]] ohne [[-isc-]]: [[-ono]].
        Schreibt ihr? | ___? | Scrivete / Scrivite / Scrivono | [[-ere]]: „ihr“ endet auf [[-ete]].
        Wir verstehen. | ___. | Capiamo / Capisciamo / Capite | Bei „wir“ kein [[-isc-]].
        Der Zug fährt ab. | Il treno ___. | parte / parta / partisce | [[partire]] ohne [[-isc-]]: [[-e]].
        Öffnest du die Tür? | ___ la porta? | Apri / Apre / Aprisci | „du“ endet auf [[-i]].
        Was heißt das? | Finiscono domani. | Sie sind morgen fertig. / Er ist morgen fertig. / Wir sind morgen fertig. | [[-ono]]: mehrere.` },
    { id: "fare", t: 1, name: "Ich mache, mir geht es", short: "[[fare]] und [[stare]]", sheet: "everyday", purpose: "Zwei Verben, die du ständig brauchst.", rule: "[[fare]] ist machen. Mit [[stare]] sagst du, wie es dir geht und was du gerade tust.",
      table: table(" ; [[fare]]|machen ; [[stare]]|(wie es geht)", "[[io]] ; [[{V:faccio}]] ; [[{V:sto}]]", "[[tu]] ; [[{V:fai}]] ; [[{V:stai}]]", "[[lui, lei]] ; [[{V:fa}]] ; [[{V:sta}]]", "[[noi]] ; [[{V:facciamo}]] ; [[{V:stiamo}]]", "[[voi]] ; [[{V:fate}]] ; [[{V:state}]]", "[[loro]] ; [[{V:fanno}]] ; [[{V:stanno}]]"),
      examples: `Come {V:stai}? = Wie geht es dir?
        Che cosa {V:fai}? = Was machst du?
        {V:Sto} mangi{V:ando}. = Ich esse gerade.
        {V:Fa} freddo. = Es ist kalt.`,
      note: "„Gerade“: [[stare]] und [[-ando]] bei [[-are]], [[-endo]] bei den anderen: [[Sto leggendo]]. Eigen: [[facendo, dicendo, bevendo]].",
      more: ["Das Wetter „macht“: [[fa caldo, fa freddo]] (es ist warm, kalt).", "Auch das Frühstück „macht“ man: [[fare colazione]] (frühstücken)."],
      words: "bene = gut; male = schlecht@adverb; adesso = jetzt; la spesa = Einkauf; fare la spesa = einkaufen; caldo = warm; freddo = kalt; così = so",
      practice: `Wie geht es dir? | Come ___? | stai / sei / fai | Befinden: [[stare]].
        Mir geht es gut. | ___ bene. | Sto / Sono / Faccio | Befinden: [[stare]], „ich“.
        Was macht ihr? | Che cosa ___? | fate / fatte / fanno | „ihr macht“ ist [[fate]].
        Ich kaufe ein. | ___ la spesa. | Faccio / Facio / Fa | „ich mache“ ist [[faccio]].
        Ich spreche gerade. | Sto ___. | parlando / parlendo / parlo | Bei [[-are]]: [[-ando]].
        Anna schläft gerade. | Anna ___ dormendo. | sta / è / fa | „gerade“: [[stare]].
        Wir lesen gerade. | Stiamo ___. | leggendo / leggando / leggiamo | Bei [[-ere]]: [[-endo]].
        Es ist kalt. | ___ freddo. | Fa / Sta / Ha | Das Wetter „macht“: [[fa]].
        Was heißt das? | Stanno male. | Es geht ihnen schlecht. / Es geht mir schlecht. / Sie sind schlecht. | [[stanno]]: mehrere, Befinden.` },
    { id: "modali", t: 1, name: "Ich kann, will, muss", short: "[[potere, volere, dovere]]", sheet: "verbs", purpose: "Drei Verben, die ein zweites mitbringen.", rule: "Danach steht das zweite Verb in der Grundform.",
      table: table(" ; [[potere]]|können ; [[volere]]|wollen ; [[dovere]]|müssen", "[[io]] ; [[posso]] ; [[voglio]] ; [[devo]]", "[[tu]] ; [[puoi]] ; [[vuoi]] ; [[devi]]", "[[lui, lei]] ; [[può]] ; [[vuole]] ; [[deve]]", "[[noi]] ; [[possiamo]] ; [[vogliamo]] ; [[dobbiamo]]", "[[voi]] ; [[potete]] ; [[volete]] ; [[dovete]]", "[[loro]] ; [[possono]] ; [[vogliono]] ; [[devono]]"),
      examples: `{V:Posso} entrare? = Darf ich hereinkommen?
        Anna {V:vuole} partire. = Anna will abfahren.
        {V:Dobbiamo} lavorare. = Wir müssen arbeiten.`,
      note: "Höflicher ist [[vorrei]] (ich möchte): [[Vorrei un caffè]].",
      more: ["Etwas gelernt haben ist [[sapere]]: [[So nuotare]] (ich kann schwimmen).", "„Man muss“ ist oft [[bisogna]]: [[Bisogna pagare]].", "Vorsicht: [[Non devi partire]] heißt meist „du darfst nicht abfahren“."],
      words: "potere = können; volere = wollen; dovere = müssen; entrare = hereinkommen; pagare = zahlen; aspettare = warten; nuotare = schwimmen; so = ich weiß, ich kann; vorrei = ich möchte; bisogna = man muss",
      practice: `Ich will schlafen. | ___ dormire. | Voglio / Vuole / Volo | „ich will“ ist [[voglio]].
        Kannst du warten? | ___ aspettare? | Puoi / Può / Poti | „du kannst“ ist [[puoi]].
        Er muss zahlen. | Deve ___. | pagare / paga / pago | Das zweite Verb steht in der Grundform.
        Wir wollen lesen. | ___ leggere. | Vogliamo / Volete / Voliamo | „wir wollen“ ist [[vogliamo]].
        Sie (alle) können nicht schlafen. | Non ___ dormire. | possono / potono / può | „sie können“ ist [[possono]].
        Ich möchte einen Kaffee. (höflich) | ___ un caffè. | Vorrei / Vuole / Devo | Höflich: [[vorrei]].
        Ich kann schwimmen. (gelernt) | ___ nuotare. | So / Sono / Sa | Gelernt: [[sapere]].
        Müsst ihr arbeiten? | ___ lavorare? | Dovete / Devete / Dobbiamo | „ihr müsst“ ist [[dovete]].
        Was heißt das? | Bisogna aspettare. | Man muss warten. / Ich will warten. / Er kann warten. | [[bisogna]] ist „man muss“.` },
    { id: "mix2", t: 1, review: ["avere", "ce", "prices", "andare", "ereire", "fare", "modali"] },
    { id: "piace", t: 1, name: "Das gefällt mir", short: "[[mi piace]]", sheet: "everyday", purpose: "Sag, was du magst.", rule: "„Mir gefällt“: [[mi piace]] bei einer Sache oder Tätigkeit, [[mi piacciono]] bei mehreren Sachen.",
      table: table("", "[[mi]]|mir ; [[ti]]|dir ; [[gli, le]]|ihm, ihr", "[[ci]]|uns ; [[vi]]|euch ; [[gli]]|ihnen") + sentence("Mi ; V:piace ; il caffè", "Mi ; V:piacciono ; i libri"),
      examples: `Mi piac{V:e} leggere. = Ich lese gern.
        Ti piacc{V:iono} i cani? = Magst du Hunde?
        Ad Anna non piac{V:e} il vino. = Anna mag keinen Wein.`,
      note: "Vor der Sache steht der Artikel, auch wenn er im Deutschen fehlt: [[Mi piace {m:il} caffè]].",
      more: ["Die Sache bestimmt die Form, nicht die Person.", "Nennst du die Person, steht [[a]] davor, und das kleine Wort fällt weg: [[A Paolo piace il mare]].", "Höflich: [[Le piace?]] (Gefällt es Ihnen?)"],
      words: "piacere = gefallen; ballare = tanzen; i fiori = Blumen; il mare = Meer; anche = auch; a, ad = (zeigt die Person)",
      practice: `Ich mag Kaffee. | Mi ___ il caffè. | piace / piacciono / piaccio | Eine Sache: [[piace]].
        Ich mag Hunde. | Mi ___ i cani. | piacciono / piace / piaci | Mehrere: [[piacciono]].
        Magst du Wein? | ___ piace il vino? | Ti / Tu / Mi | „dir“ ist [[ti]].
        Wir tanzen gern. | Ci ___ ballare. | piace / piacciamo / piacciono | Eine Tätigkeit: [[piace]].
        Paolo mag das Meer. | ___ Paolo piace il mare. | A / Il / Di | Vor der Person steht [[a]].
        Ihr (Anna) gefällt das Hotel. | ___ piace l’hotel. | Le / Lei / La | „ihr“ ist [[le]].
        Ich mag Wein. | Mi piace ___. | il vino / vino / al vino | Der Artikel muss dabeistehen.
        Uns gefällt das Haus. | ___ piace la casa. | Ci / Noi / Vi | „uns“ ist [[ci]].
        Was heißt das? | Gli piace leggere. | Er liest gern. / Ich lese gern. / Er muss lesen. | [[gli]]: ihm oder ihnen.` },
    { id: "mio", t: 1, name: "Mein und dein", short: "[[il mio, la mia]]", sheet: "pronouns", purpose: "Sag, wem etwas gehört.", rule: "Vor „mein“ steht ein Artikel. Es zählt das Geschlecht der Sache: [[il mio libro, la mia casa]].",
      table: table(" ; m:il ; f:la ; m:i ; f:le", "mein ; [[mio]] ; [[mia]] ; [[miei]] ; [[mie]]", "dein ; [[tuo]] ; [[tua]] ; [[tuoi]] ; [[tue]]", "sein, ihr ; [[suo]] ; [[sua]] ; [[suoi]] ; [[sue]]", "unser ; [[nostro]] ; [[nostra]] ; [[nostri]] ; [[nostre]]", "euer ; [[vostro]] ; [[vostra]] ; [[vostri]] ; [[vostre]]", "ihr (von mehreren) ; [[loro]] ; [[loro]] ; [[loro]] ; [[loro]]"),
      examples: `{V:La mia} macchina è qui. = Mein Auto ist hier.
        Dove sono {V:le tue} chiavi? = Wo sind deine Schlüssel?
        {V:Mia} sorella abita a Milano. = Meine Schwester wohnt in Mailand.`,
      note: "Bei einem einzelnen Familienmitglied fällt der Artikel weg: [[mia sorella, tuo padre]]. In der Mehrzahl kommt er zurück: [[le mie sorelle]]. Nur [[loro]] behält ihn immer: [[la loro madre]].",
      more: ["[[suo]] ist „sein“, „ihr“ und höflich „Ihr“: [[È la Sua borsa?]] (Ist das Ihre Tasche?) Ein -s wie in „Annas“ gibt es nicht, dafür steht [[di]]."],
      words: "la sorella = Schwester; il fratello = Bruder; la madre = Mutter; il padre = Vater; i genitori = Eltern; di = von",
      practice: `mein Buch | ___ libro | il mio / mio / la mia | Mit Artikel, männlich: [[il mio]].
        mein Haus | ___ casa | la mia / il mio / mia | Mit Artikel, weiblich: [[la mia]].
        meine Schwester | ___ sorella | mia / la mia / mio | Ein Familienmitglied: ohne Artikel.
        deine Bücher | ___ libri | i tuoi / i tui / le tue | Männlich, Mehrzahl: [[i tuoi]].
        sein Auto | ___ macchina | la sua / il suo / sua | [[macchina]] ist weiblich: [[la sua]].
        unsere Eltern | ___ genitori | i nostri / nostri / le nostre | Mehrzahl: mit Artikel.
        eure Schlüssel | ___ chiavi | le vostre / i vostri / vostre | [[le chiavi]] ist weiblich.
        Annas Hund | il cane ___ | di Anna / Annas / a Anna | Besitz: [[di]].
        Was heißt das? | Suo padre è medico. | Sein Vater ist Arzt. / Mein Vater ist Arzt. / Unser Vater ist Arzt. | [[suo]]: sein, ihr oder Ihr.` },
    { id: "si", t: 1, name: "Ich stehe auf", short: "[[mi alzo]]", sheet: "pronouns", purpose: "Der Tagesablauf braucht oft ein „mich“.", rule: "[[mi, ti, si, ci, vi, si]] stehen vor dem Verb.",
      table: styledTable("tight", "", "[[{V:mi} alzo]]|ich stehe auf ; [[{V:ci} alziamo]]|wir stehen auf", "[[{V:ti} alzi]]|du stehst auf ; [[{V:vi} alzate]]|ihr steht auf", "[[{V:si} alza]]|er, sie steht auf ; [[{V:si} alzano]]|sie stehen auf"),
      examples: `{V:Mi} alzo alle sette. = Ich stehe um sieben auf.
        Come {V:ti} chiami? = Wie heißt du?
        Anna {V:si} riposa. = Anna ruht sich aus.`,
      note: "Nein steht davor: [[Non mi alzo]]. An die Grundform hängst du es an: [[Voglio riposarmi]] (ich will mich ausruhen).",
      more: ["Nicht jedes „sich“ gibt es in beiden Sprachen: [[alzarsi]] (aufstehen) und [[chiamarsi]] (heißen) haben im Deutschen keins.", "Mit [[si]] sagst du auch „man“: [[Qui si parla italiano]] (hier spricht man Italienisch)."],
      words: "alzarsi = aufstehen; chiamarsi = heißen; riposarsi = sich ausruhen; lavarsi = sich waschen; svegliarsi = aufwachen; presto = früh; tardi = spät; alle sette = um sieben",
      practice: `Ich heiße Anna. | ___ chiamo Anna. | Mi / Si / Io | Zu „ich“ gehört [[mi]].
        Du stehst früh auf. | ___ alzi presto. | Ti / Tu / Si | Zu „du“ gehört [[ti]].
        Paolo wacht spät auf. | Paolo ___ tardi. | si sveglia / sveglia si / ti sveglia | [[si]] steht vor dem Verb.
        Wir ruhen uns aus. | ___ riposiamo. | Ci / Si / Vi | Zu „wir“ gehört [[ci]].
        Wascht ihr euch? | ___ lavate? | Vi / Ci / Si | Zu „ihr“ gehört [[vi]].
        Ich stehe nicht auf. | ___ alzo. | Non mi / Mi non / Non | [[non]] steht ganz vorn.
        Sie (alle) stehen um sieben auf. | ___ alle sette. | Si alzano / Alzano / Si alza | [[si]] und [[-ano]].
        Ich will mich ausruhen. | Voglio ___. | riposarmi / riposaremi / mi riposare | An die Grundform ohne e: [[riposarmi]].
        Was heißt das? | Come si chiama? | Wie heißt er? / Wie heißen sie? / Wie heiße ich? | [[si]]: er, sie oder Sie.` },
    { id: "mix3", t: 1, review: ["piace", "mio", "si"] },
    { id: "lo", t: 2, name: "Ich sehe ihn", short: "[[lo, la, li, le]]", sheet: "pronouns", purpose: "Nicht alles zweimal nennen.", rule: "„ihn, sie, es“ sind [[lo, la]], in der Mehrzahl [[li, le]]. Sie stehen vor dem Verb.",
      table: table("", "[[mi]]|mich ; [[ci]]|uns", "[[ti]]|dich ; [[vi]]|euch", "[[{m:lo}]]|ihn, es ; [[{m:li}]]|sie@wen", "[[{f:la}]]|sie@ding ; [[{f:le}]]|sie@wen"),
      examples: `Il libro? {V:Lo} leggo. = Das Buch? Ich lese es.
        Non {V:la} conosco. = Ich kenne sie nicht.
        Voglio veder{V:lo}. = Ich will ihn sehen.`,
      note: "Vor Vokal werden [[lo]] und [[la]] meist zu [[l’]]: [[L’aspetto]] (ich warte auf ihn oder sie). [[li]] und [[le]] bleiben ganz.",
      more: ["Bei einem zweiten Verb geht beides: [[Voglio vederlo]] oder [[Lo voglio vedere]].", "Höflich nimmst du [[La]]: [[La chiamo domani]] (ich rufe Sie morgen an)."],
      words: "conoscere = kennen; vedere = sehen; chiamare = rufen, anrufen; invitare = einladen; aspettare = warten auf; il film = Film; la pizza = Pizza; le chiavi = Schlüssel (mehrere)",
      practice: `Das Buch? Ich lese es. | Il libro? ___ leggo. | Lo / La / Gli | [[il libro]]: [[lo]].
        Die Pizza? Ich nehme sie. | La pizza? ___ prendo. | La / Lo / Le | [[la pizza]]: [[la]].
        Die Schlüssel? Ich suche sie. | Le chiavi? ___ cerco. | Le / Li / La | Weiblich, Mehrzahl: [[le]].
        Die Bücher? Ich kaufe sie. | I libri? ___ compro. | Li / Le / Lo | Männlich, Mehrzahl: [[li]].
        Siehst du mich? | ___ vedi? | Mi / Me / Io | „mich“ ist [[mi]].
        Ich kenne ihn nicht. | ___ conosco. | Non lo / Lo non / Non gli | [[non]] steht vor dem kleinen Wort.
        Ich will sie sehen. (Anna) | Voglio ___. | vederla / vederela / vedere la | An die Grundform ohne e: [[vederla]].
        Er lädt uns ein. | ___ invita. | Ci / Noi / Vi | „uns“ ist [[ci]].
        Was heißt das? | Ti chiamo domani. | Ich rufe dich morgen an. / Du rufst mich morgen an. / Ich rufe ihn morgen an. | [[ti]] ist „dich“, [[-o]] ist „ich“.` },
    { id: "gli", t: 2, name: "Ich gebe ihm", short: "[[gli]] und [[le]]", sheet: "pronouns", purpose: "Wem? Auch das steht vor dem Verb.", rule: "„ihm“ ist [[gli]], „ihr“ ist [[le]], „ihnen“ ist im Alltag auch [[gli]].",
      table: sentence("V:Gli|ihm ; scrivo", "V:Le|ihr@wem ; scrivo") + table("wen? ; wem?", "[[lo]]|ihn, es ; [[{V:gli}]]|ihm", "[[la]]|sie@ding ; [[{V:le}]]|ihr@wem", "[[li, le]]|sie@wen ; [[{V:gli}]]|ihnen"),
      examples: `{V:Le} scrivo. = Ich schreibe ihr.
        {V:Gli} do il libro. = Ich gebe ihm das Buch.
        {V:Mi} dai la chiave? = Gibst du mir den Schlüssel?`,
      note: "Kommen zwei zusammen, wird [[mi]] zu [[me]]: [[Me lo dai?]] (Gibst du es mir?) [[gli]] und [[le]] werden zu [[glie-]]: [[Glielo do]] (ich gebe es ihm oder ihr).",
      more: ["Bei „mir, dir, uns, euch“ ändert sich nichts: [[mi, ti, ci, vi]].", "Folgt bei einem Namen [[a]], fragst du „wem“: [[telefonare {V:a} Paolo, {V:gli} telefono]]."],
      words: "dare, do = geben, ich gebe; dai = du gibst; scrivere a = schreiben; telefonare a = anrufen; rispondere a = antworten; dire, dico = sagen, ich sage; la lettera = Brief",
      practice: `Ich schreibe ihr. | ___ scrivo. | Le / La / Lei | Wem? Einer Frau: [[le]].
        Ich schreibe ihm. | ___ scrivo. | Gli / Lo / Lui | Wem? Einem Mann: [[gli]].
        Ich rufe Paolo an. Ich rufe ihn an. | ___ telefono. | Gli / Lo / Le | [[telefonare a]]: [[gli]].
        Gibst du mir das Buch? | ___ dai il libro? | Mi / Io / Ci | „mir“ ist [[mi]].
        Er antwortet uns. | ___ risponde. | Ci / Noi / Vi | „uns“ ist [[ci]].
        Ich sage dir nichts. | Non ___ dico niente. | ti / te / tu | „dir“ ist [[ti]].
        Gibst du es mir? | ___ dai? | Me lo / Mi lo / Lo mi | Vor [[lo]] wird [[mi]] zu [[me]].
        Ich gebe es ihm. (das Buch) | ___ do. | Glielo / Gli lo / Lo gli | [[gli]] und [[lo]] werden [[glielo]].
        Was heißt das? | Le do la chiave. | Ich gebe ihr den Schlüssel. / Ich gebe ihm den Schlüssel. / Sie gibt mir den Schlüssel. | [[le]] ist „ihr“ oder „Ihnen“.` },
    { id: "time", t: 2, extra: true, name: "Wie spät ist es?", short: "Die Uhrzeit", sheet: "numbers", purpose: "Uhrzeiten sagen und sich verabreden.", rule: "Ein Uhr ist [[è l’una]]. Fast alle anderen stehen in der Mehrzahl: [[sono le due]].",
      table: table("", "[[È l’una.]] ; 1:00", "[[le due e dieci]] ; 2:10", "[[le due e un quarto]] ; 2:15", "[[le due {V:e mezza}]] ; 2:30", "[[le tre {V:meno} un quarto]] ; 2:45"),
      examples: `Che ore sono? = Wie spät ist es?
        {V:Sono} le cinque e mezza. = Es ist halb sechs.
        Mangio {V:alle} otto. = Ich esse um acht Uhr.`,
      note: "Die Falle: [[le due e mezza]] ist zwei und eine halbe, also halb drei. „Um“ heißt [[alle]], nur bei eins [[all’una]].",
      forms: table("", "[[è mezzogiorno]]|es ist zwölf Uhr mittags ; [[a mezzogiorno]]|um zwölf Uhr mittags", "[[è mezzanotte]]|es ist Mitternacht ; [[a mezzanotte]]|um Mitternacht"),
      more: ["Tageszeiten hängst du an: [[di mattina]] (morgens), [[di sera]] (abends)."],
      words: "l’ora, le ore = Stunde, Stunden; il quarto = Viertel; meno = weniger, minus; mezzogiorno = Mittag; mezzanotte = Mitternacht",
      practice: `Es ist ein Uhr. | ___ l’una. | È / Sono / C’è | Nur bei eins steht die Einzahl.
        Es ist drei Uhr. | ___ le tre. | Sono / È / Ci sono | Ab zwei Uhr Mehrzahl: [[sono]].
        Es ist halb drei. | Sono le ___ e mezza. | due / tre / dodici | Zwei und eine halbe: [[le due e mezza]].
        Es ist Viertel nach fünf. | Sono le cinque e un ___. | quarto / quattro / mezza | [[quarto]] ist das Viertel, [[quattro]] ist vier.
        Es ist Viertel vor acht. | Sono le otto ___ un quarto. | meno / e / alle | Vor der vollen Stunde: [[meno]].
        um neun Uhr | ___ nove | alle / le / sono | „um“ ist [[alle]].
        Wie spät ist es? | Che ___ sono? | ore / ora / quarto | Mit [[sono]] steht die Mehrzahl: [[ore]].
        um zwölf Uhr mittags | ___ | a mezzogiorno / a mezzanotte / alle mezza | [[mezzogiorno]] ist mittags, [[mezzanotte]] nachts. Davor steht nur [[a]].
        Was heißt das? | Sono le dieci meno dieci. | 9:50 / 10:10 / 10:50 | Zehn weniger zehn Minuten.` },
    { id: "cine", t: 2, name: "Dorthin, davon", short: "[[ci]] und [[ne]]", sheet: "pronouns", purpose: "Zwei winzige Wörter, die ganze Satzteile ersetzen.", rule: "[[ci]] ersetzt einen Ort. [[ne]] ersetzt „davon“, auch bei Zahlen und Mengen.",
      table: table("ganz ; kurz", "[[Vado a Roma.]]|Ich fahre nach Rom. ; [[{V:Ci} vado.]]|Ich fahre dorthin.", "[[Ho due fratelli.]]|Ich habe zwei Brüder. ; [[{V:Ne} ho due.]]|Ich habe zwei.", "[[Parlo del film.]]|Ich spreche vom Film. ; [[{V:Ne} parlo.]]|Ich spreche davon."),
      examples: `{V:Ci} vado domani. = Ich fahre morgen hin.
        Quanti {V:ne} vuoi? = Wie viele willst du davon?
        Non {V:ci} penso. = Ich denke nicht daran.`,
      note: "Im Deutschen lässt man „davon“ oft weg, im Italienischen nicht: [[Ne ho due]]. Nur bei „alle“ bleibt [[li, le]]: [[Li prendo tutti]].",
      more: ["[[ci]] steht auch für [[a]] und eine Sache: [[pensare {V:a}, {V:ci} penso]].", "[[ci]] ist also „uns“ und „dorthin“, der Satz zeigt, was gemeint ist."],
      words: "quanti, quante = wie viele; quanto = wie viel; pensare a = denken an; parlare di = sprechen von; le uova = Eier; il pane = Brot; tanto = viel, so viel; spesso = oft",
      practice: `Nach Rom? Ich fahre morgen hin. | A Roma? ___ vado domani. | Ci / Ne / Lo | [[a Roma]]: [[ci]].
        Brüder? Ich habe zwei. | Fratelli? ___ ho due. | Ne / Ci / Li | Bei einer Zahl allein: [[ne]].
        Wir gehen oft hin. | ___ andiamo spesso. | Ci / Ne / Lo | Ein Ort: [[ci]].
        Eier? Ich nehme drei. | Uova? ___ prendo tre. | Ne / Le / Ci | Bei einer Zahl allein: [[ne]].
        Willst du viel davon? | ___ vuoi tanto? | Ne / Ci / Lo | „davon“ ist [[ne]].
        Der Film? Ich spreche davon. | Il film? ___ parlo. | Ne / Lo / Ci | [[parlare di]]: [[ne]].
        Ich denke nicht daran. | Non ___ penso. | ci / ne / lo | [[pensare a]]: [[ci]].
        Ich habe keins davon. | Non ___ ho. | ne / ci / li | Eine Menge, hier null: [[ne]].
        Was heißt das? | Non ci vado. | Ich gehe nicht hin. / Ich nehme nichts davon. / Er kommt nicht zu uns. | [[ci]] ist hier „dorthin“.` },
    { id: "prep", t: 2, name: "In, nach, bei", short: "[[a, in, da, di]]", sheet: "prepositions", purpose: "Wo du bist und wohin du fährst.", rule: "Städte: [[a]]. Länder: [[in]]. Menschen: [[da]]. Woher du kommst: [[da]] mit [[venire]], [[di]] mit [[essere]].",
      table: table("", "[[{V:a} Roma]]|in, nach Rom ; [[{V:in} Italia]]|in, nach Italien", "[[{V:da} Anna]]|bei, zu Anna ; [[{V:dal} medico]]|beim, zum Arzt", "[[Vengo {V:da} Roma.]]|Ich komme aus Rom. ; [[Sono {V:di} Roma.]]|Ich bin aus Rom.", "[[{V:nella} borsa]]|in der Tasche ; [[{V:sul} tavolo]]|auf dem Tisch"),
      examples: `Abito {V:a} Berlino, {V:in} Germania. = Ich wohne in Berlin, in Deutschland.
        Vado {V:da} Paolo. = Ich gehe zu Paolo.
        Abito qui {V:da} due anni. = Ich wohne seit zwei Jahren hier.`,
      note: "Nach diesen Wörtern heißt es [[me, te, lui, lei, noi, voi, loro]]: [[da me]] (bei mir).",
      more: ["Wo und wohin sind gleich: [[Sono a Roma, vado a Roma]].", "Länder in der Mehrzahl haben den Artikel: [[negli Stati Uniti]] (in den USA).", "[[da]] ist auch „seit“, und das Verb bleibt in der Gegenwart."],
      words: "la Germania = Deutschland; l’Italia = Italien; la Francia = Frankreich; vengo = ich komme; la borsa = Tasche; il tavolo = Tisch; con = mit; per = für; senza = ohne",
      practice: `Ich wohne in Rom. | Abito ___ Roma. | a / in / da | Stadt: [[a]].
        Wir fahren nach Italien. | Andiamo ___ Italia. | in / a / da | Land: [[in]].
        Ich bin bei Anna. | Sono ___ Anna. | da / a / in | Bei Menschen: [[da]].
        Sie geht zum Arzt. | Va ___ medico. | dal / al / nel | Zu Menschen: [[da]], mit [[il]] wird es [[dal]].
        Ich bin aus Berlin. | Sono ___ Berlino. | di / da / in | Mit [[essere]]: [[di]].
        Ich komme aus Berlin. | Vengo ___ Berlino. | da / di / a | Mit [[venire]]: [[da]].
        Ich arbeite seit zwei Jahren hier. | Lavoro qui ___ due anni. | da / per / di | „seit“ ist [[da]].
        Der Schlüssel ist in der Tasche. | La chiave è ___ borsa. | nella / alla / nel | [[in]] und [[la]] werden zu [[nella]].
        Er ist bei mir. | È da ___. | me / mi / io | Nach [[da]]: [[me]].` },
    { id: "mix4", t: 2, review: ["lo", "gli", "time", "cine", "prep"] },
    { id: "passato", t: 3, name: "Ich habe gegessen", short: "[[ho mangiato]]", sheet: "past", purpose: "Was passiert ist.", rule: "[[avere]] in der Gegenwart, dann die dritte Form: [[-are]] wird [[-ato]], [[-ere]] wird [[-uto]], [[-ire]] wird [[-ito]].",
      table: timeline("p50", "[[Ieri ho mangiato una pizza.]] Gestern habe ich eine Pizza gegessen.") + table("", "[[mangiare]] ; [[ho mangi{V:ato}]]|ich habe gegessen", "[[avere]] ; [[ho av{V:uto}]]|ich habe gehabt", "[[dormire]] ; [[ho dorm{V:ito}]]|ich habe geschlafen"),
      examples: `{V:Ho lavorato}. = Ich habe gearbeitet.
        Che cosa {V:hai fatto}? = Was hast du gemacht?
        Non {V:ho visto} Anna. = Ich habe Anna nicht gesehen.`,
      note: "Fast wie das deutsche Perfekt, nur steht die dritte Form gleich hinter [[avere]]: [[Ho mangiato {V:una pizza}]].",
      forms: table("", "[[fatto]]|[[fare]] ; [[visto]]|[[vedere]] ; [[preso]]|[[prendere]] ; [[letto]]|[[leggere]]", "[[scritto]]|[[scrivere]] ; [[messo]]|[[mettere]] legen ; [[detto]]|[[dire]] ; [[bevuto]]|[[bere]]"),
      more: ["Mit [[lo]] und [[la]]: [[L’ho visto, l’ho vist{f:a}]] (ich habe ihn, sie gesehen)."],
      words: "ieri = gestern; fare, fatto = machen, gemacht; vedere, visto = sehen, gesehen; prendere, preso = nehmen, genommen; leggere, letto = lesen, gelesen; bere, bevuto = trinken, getrunken; già = schon; vendere = verkaufen",
      practice: `Ich habe eine Pizza gegessen. | Ho ___ una pizza. | mangiato / mangiuto / mangiare | [[-are]] wird [[-ato]].
        Wir haben viel geschlafen. | ___ dormito molto. | Abbiamo / Siamo / Avete | Mit [[avere]]: [[abbiamo]].
        Er hat das Auto verkauft. | Ha ___ la macchina. | venduto / vendato / vendito | [[-ere]] wird [[-uto]].
        Was hast du gemacht? | Che cosa hai ___? | fatto / fato / faciuto | [[fare]] wird [[fatto]].
        Ich habe den Film nicht gesehen. | ___ visto il film. | Non ho / Ho non / No ho | [[non]] steht vor [[avere]].
        Sie (alle) haben den Zug genommen. | Hanno ___ il treno. | preso / prenduto / prendato | [[prendere]] wird [[preso]].
        Habt ihr Wein getrunken? | Avete ___ vino? | bevuto / beruto / bevato | [[bere]] wird [[bevuto]].
        Anna hat das Buch gelesen. | Anna ha ___ il libro. | letto / leggiuto / leggito | [[leggere]] wird [[letto]].
        Was heißt das? | Abbiamo già mangiato. | Wir haben schon gegessen. / Wir essen schon. / Wir müssen schon essen. | [[abbiamo mangiato]]: haben gegessen.` },
    { id: "esserepp", t: 3, name: "Ich bin gegangen", short: "[[sono andato, sono andata]]", sheet: "past", purpose: "Eine kleine Gruppe nimmt [[essere]].", rule: "Kommen, gehen, bleiben, sein und alle Verben mit „sich“ stehen mit [[essere]]. Dann passt sich die dritte Form an.",
      table: table("m:er ; f:sie", "[[è andat{m:o}]] ; [[è andat{f:a}]]", "[[sono andat{m:i}]] ; [[sono andat{f:e}]]") + table("", "[[andare]]|gehen ; [[venire, venuto]]|kommen, gekommen", "[[partire]]|weggehen ; [[arrivare]]|ankommen", "[[uscire]]|ausgehen ; [[restare]]|bleiben", "[[essere, stato]]|sein, gewesen ; [[nascere, nato]]|geboren werden"),
      examples: `Anna {V:è} arrivat{f:a}. = Anna ist angekommen.
        {V:Siamo} stat{m:i} a Roma. = Wir sind in Rom gewesen.
        Paolo si {V:è} alzat{m:o}. = Paolo ist aufgestanden.`,
      note: "Meist wie im Deutschen: haben bleibt [[avere]], sein bleibt [[essere]]. Aber alle mit [[si]] nehmen [[essere]]: [[Mi sono lavato]] (ich habe mich gewaschen), ebenso [[piacere]]: [[Mi è piaciuto]] (es hat mir gefallen).",
      more: ["Umgekehrt: „ich bin geschwommen“ ist [[ho nuotato]].", "Männer und Frauen zusammen: [[-i]]."],
      words: "arrivare = ankommen; restare = bleiben; uscire = ausgehen; venire, venuto = kommen, gekommen; essere, stato = sein, gewesen; a Milano = nach Mailand, in Mailand; il treno = Zug",
      practice: `Er ist angekommen. | ___ arrivato. | È / Ha / Sono | [[arrivare]] steht mit [[essere]].
        Anna ist gegangen. | Anna è ___. | andata / andato / andate | Weiblich, Einzahl: [[-a]].
        Wir sind hier geblieben. (Männer) | Siamo ___ qui. | restati / restato / restate | Männlich, Mehrzahl: [[-i]].
        Sie sind gekommen. (Anna und Maria) | Sono ___. | venute / venuti / venuta | Weiblich, Mehrzahl: [[-e]].
        Ich habe gearbeitet. | ___ lavorato. | Ho / Sono / È | [[lavorare]] steht mit [[avere]].
        Paolo ist aufgestanden. | Paolo si ___ alzato. | è / ha / sono | Mit [[si]]: [[essere]].
        Bist du in Mailand gewesen, Anna? | Sei ___ a Milano, Anna? | stata / stato / essuta | [[essere]] wird [[stato]], weiblich [[stata]].
        Paolo hat Brot gekauft. | Paolo ___ comprato il pane. | ha / è / sono | [[comprare]] steht mit [[avere]].
        Die Züge sind angekommen. | I treni sono ___. | arrivati / arrivato / arrivate | Männlich, Mehrzahl: [[-i]].` },
    { id: "imperf", t: 3, name: "Früher war es so", short: "[[parlavo, ero]]", sheet: "past", purpose: "Wie es war, was man immer tat.", rule: "Nimm nur [[-re]] weg und häng an: [[-vo, -vi, -va, -vamo, -vate, -vano]].",
      table: timeline("w20-90", "Hintergrund, Gewohnheit, Beschreibung") + table(" ; [[parlare]] ; [[essere]]", "[[io]] ; [[parla{V:vo}]] ; [[{V:ero}]]", "[[tu]] ; [[parla{V:vi}]] ; [[{V:eri}]]", "[[lui, lei]] ; [[parla{V:va}]] ; [[{V:era}]]", "[[noi]] ; [[parla{V:vamo}]] ; [[{V:eravamo}]]", "[[voi]] ; [[parla{V:vate}]] ; [[{V:eravate}]]", "[[loro]] ; [[parla{V:vano}]] ; [[{V:erano}]]"),
      examples: `Prima abita{V:vo} a Roma. = Früher wohnte ich in Rom.
        {V:Era} tardi. = Es war spät.
        Da bambino gioca{V:va} sempre. = Als Kind spielte er immer.`,
      note: "Ganz eigen ist nur [[essere]]. Drei haben einen längeren Stamm: [[fare, facevo; bere, bevevo; dire, dicevo]]. „Es gab“ ist [[c’era]], bei mehreren [[c’erano]].",
      words: "prima = früher, vorher; sempre = immer; da bambino = als Kind; ogni giorno = jeden Tag; giocare = spielen; c’era, c’erano = es gab; stanco = müde",
      practice: `Früher arbeitete ich hier. | Prima ___ qui. | lavoravo / lavorava / lavorevo | „ich“ endet auf [[-vo]].
        Er spielte jeden Tag. | ___ ogni giorno. | Giocava / Giocavi / Gioca | „er“ endet auf [[-va]].
        Früher schliefen wir viel. | Prima ___ molto. | dormivamo / dormiamo / dormavamo | [[dormire]] ohne [[-re]], dazu [[-vamo]].
        Das Haus war klein. | La casa ___ piccola. | era / ero / è | [[essere]]: [[era]].
        Ich hatte Hunger. | ___ fame. | Avevo / Ero / Avevi | [[avere]] ohne [[-re]], dazu [[-vo]].
        Sie (alle) sprachen immer. | ___ sempre. | Parlavano / Parlava / Parlano | Mehrere: [[-vano]].
        Es gab ein Kino. | ___ un cinema. | C’era / C’erano / C’è | „es gab“ ist [[c’era]].
        Wart ihr müde? | ___ stanchi? | Eravate / Siete / Avevate | „ihr wart“ ist [[eravate]].
        Was heißt das? | Leggeva sempre. | Er las immer. / Er las einmal. / Er liest immer. | [[-va]] zeigt hier eine Gewohnheit von früher.` },
    { id: "mix5", t: 3, review: ["passato", "esserepp", "imperf"] },
    { id: "zweiverg", t: 3, name: "Es regnete, da kam Anna", short: "Welche Vergangenheit?", sheet: "past", purpose: "Zwei Zeiten, die zusammen erzählen.", rule: "Der Hintergrund steht mit [[-va]]. Was dann passiert, mit [[ha]] oder [[è]] und der dritten Form.",
      table: timeline("w20-100 p60", "[[Pioveva quando è arrivata Anna.]] Es regnete, als Anna ankam.") + table("[[parlava]] ; [[ha parlato]]", "wie es war ; was geschah", "immer, oft, früher ; einmal, plötzlich", "kein Ende genannt ; abgeschlossen"),
      examples: `{V:Dormivo} quando {V:hai chiamato}. = Ich schlief, als du anriefst.
        {V:Era} tardi e {V:faceva} freddo. = Es war spät und kalt.
        All’improvviso {V:è entrato} un cane. = Plötzlich kam ein Hund herein.`,
      note: "Frag dich: Könnte man „und dann“ davorsetzen? Dann [[ha parlato]]. Ist es nur das Bild dahinter? Dann [[parlava]].",
      more: ["Hat die Zeit ein Ende, zählt sie als abgeschlossen: [[Ho abitato due anni a Roma]].", "Im Deutschen hört man den Unterschied nicht: „er sprach“ und „er hat gesprochen“ passen beide zu beidem."],
      words: "piovere, pioveva, ha piovuto = regnen, es regnete, es hat geregnet; quando = als, wenn; all’improvviso = plötzlich; poi = dann; entrare = hereinkommen; faceva freddo = es war kalt; ieri = gestern",
      practice: `Ich las, als plötzlich Anna ankam. | Leggevo quando all’improvviso ___ Anna. | è arrivata / arrivava / arriva | Das plötzliche Ereignis.
        Ich schlief gerade, als du anriefst. | ___ quando hai chiamato. | Dormivo / Ho dormito / Dormo | Der Hintergrund: [[-vo]].
        Als Kinder wohnten wir hier. | Da bambini ___ qui. | abitavamo / abitiamo / abitavate | [[da bambini]]: wie es war. „wir“ endet auf [[-vamo]].
        Gestern habe ich ein Buch gekauft. | Ieri ___ un libro. | ho comprato / compravo / compro | Einmal und fertig.
        Plötzlich kam Paolo herein. | All’improvviso ___ Paolo. | è entrato / entrava / entra | [[all’improvviso]]: Ereignis.
        Es war spät. | ___ tardi. | Era / È stato / È | Die Uhrzeit ist Hintergrund.
        Als Kind spielte er jeden Tag. | Da bambino ___ ogni giorno. | giocava / ha giocato / gioca | Gewohnheit: [[-va]].
        Es war kalt, und dann kam Anna. | Faceva freddo, e poi ___ Anna. | è arrivata / arrivava / arriva | „und dann“: Ereignis.
        Was heißt das? | Quando sono arrivato, mangiavano. | Als ich ankam, aßen sie gerade. / Als ich ankam, aßen sie alles auf. / Wenn ich ankomme, essen sie. | [[mangiavano]] war schon im Gange.` },
    { id: "futuro", t: 4, name: "Ich werde sprechen", short: "[[parlerò]]", sheet: "tenses", purpose: "Versprechen, vermuten, von später erzählen.", rule: "[[-are]] und [[-ere]] werden zu [[-er-]], [[-ire]] zu [[-ir-]]. Dann: [[-ò, -ai, -à, -emo, -ete, -anno]].",
      table: timeline("p160") + persons(six("parl", "parlerò parlerai parlerà parleremo parlerete parleranno")),
      examples: `Domani {V:lavorerò}. = Morgen werde ich arbeiten.
        Ti {V:chiamerò}. = Ich werde dich anrufen.
        {V:Vedremo}. = Wir werden sehen.`,
      note: "Für Pläne reicht im Alltag die Gegenwart: [[Domani lavoro]].",
      formsHint: "Diese haben einen kurzen Stamm:",
      forms: table("", "[[sarò]]|[[essere]] ; [[avrò]]|[[avere]] ; [[andrò]]|[[andare]]", "[[farò]]|[[fare]] ; [[starò]]|[[stare]] ; [[darò]]|[[dare]]", "[[vedrò]]|[[vedere]] ; [[potrò]]|[[potere]] ; [[dovrò]]|[[dovere]]", "[[verrò]]|[[venire]] ; [[vorrò]]|[[volere]] ; [[saprò]]|[[sapere]]"),
      more: ["Damit der Klang bleibt: [[cercherò, pagherò, mangerò]].", "Oft ist es eine Vermutung: [[Sarà a casa]] (er wird wohl zu Hause sein)."],
      words: "domani = morgen; più tardi = später; un giorno = eines Tages; ricco = reich; la settimana prossima = nächste Woche; piovere = regnen",
      practice: `Ich werde sprechen. | ___. | Parlerò / Parlarò / Parlerà | [[-are]] wird [[-er-]]: [[parlerò]].
        Wir werden warten. | ___. | Aspetteremo / Aspetterete / Aspetteranno | „wir“ endet auf [[-emo]].
        Er wird in Rom wohnen. | ___ a Roma. | Abiterà / Abiterò / Abitava | „er“ endet auf [[-à]].
        Eines Tages werde ich reich sein. | Un giorno ___ ricco. | sarò / esserò / sarà | [[essere]]: Stamm [[sar-]].
        Du wirst Zeit haben. | ___ tempo. | Avrai / Averai / Sarai | [[avere]]: Stamm [[avr-]].
        Sie (alle) werden später kommen. | ___ più tardi. | Verranno / Veniranno / Verremo | [[venire]]: Stamm [[verr-]].
        Was werdet ihr machen? | Che cosa ___? | farete / facerete / faranno | [[fare]]: Stamm [[far-]].
        Ich werde nach Rom fahren. | ___ a Roma. | Andrò / Anderò / Andrà | [[andare]]: Stamm [[andr-]].
        Was heißt das? | Partirà domani. | Sie wird morgen weggehen. / Sie ist gestern weggegangen. / Ich werde morgen weggehen. | [[-à]]: er oder sie wird.` },
    { id: "piu", t: 4, name: "Größer als", short: "[[più di, il più]]", sheet: "adjectives", purpose: "Vergleiche Dinge und Menschen.", rule: "[[più … di]] ist „mehr als“, [[meno … di]] „weniger als“, [[come]] „so … wie“.",
      table: sentence("più ; caro ; V:di|teurer als", "caro ; V:come|so teuer wie", "il più ; caro|der teuerste") + table("", "[[buono]]|gut@adjektiv ; [[{V:migliore}]]|besser", "[[bene]]|gut ; [[{V:meglio}]]|besser"),
      examples: `Anna è {V:più} alta {V:di} me. = Anna ist größer als ich.
        Questo vino è {V:migliore}. = Dieser Wein ist besser.
        È {V:la} casa {V:più} cara. = Es ist das teuerste Haus.`,
      note: "[[di]] verschmilzt mit dem Artikel: [[più caro {V:del} vino]]. Vergleichst du zwei Dinge, die derselbe tut oder hat, steht [[che]]: [[più vino che acqua]]. [[migliore]] beschreibt Dinge, [[meglio]], wie man etwas tut: [[Parla meglio]].",
      more: ["Beim Geschmack sagt man oft [[più buono]].", "[[molto]] ist „sehr“ und „viel“: [[molto caro, molti libri]]."],
      words: "più = mehr; meno = weniger; alto = groß@hoch; questo, questa = dieser, diese; bravo = gut, tüchtig; me, te = ich, du (nach di, come); molto = sehr, viel",
      practice: `Das Haus ist teurer als das Auto. | La casa è più cara ___ macchina. | della / che la / di | „als“ ist [[di]], mit [[la]] wird es [[della]].
        Anna ist größer als Paolo. | Anna è più alta ___ Paolo. | di / che / come | „als“ ist [[di]].
        Ich bin so groß wie du. | Sono alto ___ te. | come / di / che | „so … wie“: [[come]].
        ein besserer Wein | un vino ___ | migliore / meglio / più bene | Beim Nomen: [[migliore]].
        Er spricht besser. | Parla ___. | meglio / migliore / più buono | Wie man etwas tut: [[meglio]].
        Es ist weniger teuer. | È ___ caro. | meno / più / molto | „weniger“ ist [[meno]].
        das teuerste Hotel | l’hotel ___ caro | più / il più / molto | Der Artikel steht schon vor [[hotel]]: [[l’hotel più caro]].
        Er isst mehr als ich. | Mangia più di ___. | me / io / mi | Nach [[di]]: [[me]].
        sehr teuer | ___ caro | molto / più / tanti | „sehr“ ist [[molto]].` },
    { id: "imperativo", t: 4, name: "Komm! Warten Sie!", short: "Auffordern", sheet: "commands", purpose: "Bitten, Tipps und Wegbeschreibungen.", rule: "Zu „du“: [[-are]] endet auf [[-a]], die anderen auf [[-i]]. Mit Nein: [[non]] und die Grundform.",
      table: table(" ; [[guardare]] ; [[prendere]]", "du ; [[Guard{V:a}!]] ; [[Prend{V:i}!]]", "du, nicht ; [[Non guard{V:are}!]] ; [[Non prend{V:ere}!]]", "Sie ; [[Guard{V:i}!]] ; [[Prend{V:a}!]]", "ihr ; [[Guard{V:ate}!]] ; [[Prend{V:ete}!]]"),
      examples: `{V:Vieni} qui! = Komm her!
        {V:Aspetti} un momento. = Warten Sie einen Moment.
        {V:Dammi} la chiave. = Gib mir den Schlüssel.`,
      note: "[[mi, lo]] hängen hinten dran: [[Guardalo! Dimmi!]] Bei „Sie“ stehen sie davor: [[Mi dica]] (sagen Sie mir).",
      forms: table("", "[[fa’]]|mach ; [[di’]]|sag ; [[da’]]|gib", "[[va’]]|geh ; [[sta’]]|bleib ; [[vieni]]|komm"),
      more: ["Zu mehreren nimmst du die normale Form: [[Guardate!]] „Gehen wir!“ ist [[Andiamo!]]", "„Komm“ ist [[vieni]], „kommen Sie“ [[venga]]."],
      words: "guardare = ansehen, schauen; aspettare = warten; chiudere = schließen; la porta = Tür; dammi = gib mir; dimmi = sag mir; un momento = einen Moment; per favore = bitte",
      practice: `Schau! (zu einem Freund) | ___! | Guarda / Guardi / Guardare | [[-are]]: „du“ endet auf [[-a]].
        Nimm den Zug! (zu einem Freund) | ___ il treno! | Prendi / Prende / Prenda | [[-ere]]: wie [[tu prendi]].
        Komm! (zu einem Freund) | ___! | Vieni / Viene / Venga | Wie [[tu vieni]].
        Sprich nicht! (zu einem Freund) | ___! | Non parlare / Non parla / Non parli | Mit Nein: [[non]] und die Grundform.
        Warten Sie! (eine Person) | ___! | Aspetti / Aspetta / Aspettate | [[-are]]: „Sie“ endet auf [[-i]].
        Nehmen Sie den Zug! (eine Person) | ___ il treno! | Prenda / Prendi / Prendete | [[-ere]]: „Sie“ endet auf [[-a]].
        Gib mir das Buch! (zu einem Freund) | ___ il libro! | Dammi / Mi da / Da mi | [[da’]] und [[mi]] werden [[dammi]].
        Schließt die Tür! (zu Freunden) | ___ la porta! | Chiudete / Chiudi / Chiuda | Zu mehreren: [[-ete]].
        Was heißt das? | Non aprire! | Öffne nicht! / Er öffnet nicht. / Ich will nicht öffnen. | [[non]] und Grundform: Aufforderung an „du“.` },
    { id: "mix6", t: 4, review: ["numbers", "zweiverg", "futuro", "piu", "imperativo"] },
    { id: "che", t: 4, name: "Der Mann, der …", short: "[[che]] und [[cui]]", sheet: "sentences", purpose: "Zwei Sätze zu einem machen.", rule: "„der, die, das“ mitten im Satz ist [[che]], für alles gleich. Nach [[a, di, con, per, in]] heißt es [[cui]].",
      table: sentence("la donna|die Frau ; V:che|die ; lavora qui") + sentence("il film|der Film ; V:che|den ; guardo") + sentence("l’amico|der Freund ; V:con cui|mit dem ; parlo"),
      examples: `un amico {V:che} abita qui = ein Freund, der hier wohnt
        il libro {V:che} leggo = das Buch, das ich lese
        la città {V:in cui} abito = die Stadt, in der ich wohne`,
      note: "[[che]] darfst du nie weglassen.",
      more: ["Für einen Ort geht auch [[dove]]: [[la città dove abito]].", "Auch „dass“ ist [[che]]: [[So che Anna è qui]] (ich weiß, dass Anna hier ist).", "„Das, was“ ist [[quello che]]."],
      words: "la donna = Frau; l’uomo = Mann; la città = Stadt; so che = ich weiß, dass; quello che = das, was; cercare = suchen; con = mit",
      practice: `der Mann, der hier arbeitet | l’uomo ___ lavora qui | che / chi / cui | „der“ im Nebensatz: [[che]].
        das Buch, das ich lese | il libro ___ leggo | che / cui / chi | Für Dinge genauso: [[che]].
        die Freundin, mit der ich spreche | l’amica con ___ parlo | cui / che / chi | Nach [[con]]: [[cui]].
        die Stadt, in der ich wohne | la città in ___ abito | cui / che / dove | Nach [[in]]: [[cui]].
        der Film, von dem ich spreche | il film ___ parlo | di cui / che / di che | [[parlare di]]: [[di cui]].
        Ich weiß, dass Anna hier ist. | So ___ Anna è qui. | che / cui / chi | „dass“ ist [[che]].
        das, was ich will | ___ voglio | quello che / quello / quello cui | „das, was“ ist [[quello che]].
        Wer ist der Mann, den du suchst? | Chi è l’uomo ___ cerchi? | che / chi / cui | Nach einem Nomen steht [[che]], nie [[chi]].
        Was heißt das? | la donna che cerco | die Frau, die ich suche / die Frau, die mich sucht / die Frau und ich suchen | [[cerco]] ist „ich suche“.` },
    { id: "cong", t: 4, name: "Ich will, dass du kommst", short: "Der Konjunktiv", sheet: "subjunctive", purpose: "Nach Wünschen und Meinungen steht eine andere Form.", rule: "Nach [[voglio che, penso che]] tauscht das Verb den Vokal: [[-are]] bekommt [[-i]], [[-ere]] und [[-ire]] bekommen [[-a]].",
      table: table("er tut es ; ich will, dass er es tut", "[[parl{V:a}]] ; [[voglio che parl{V:i}]]", "[[prend{V:e}]] ; [[voglio che prend{V:a}]]", "[[viene]] ; [[voglio che veng{V:a}]]", "[[fa]] ; [[voglio che facci{V:a}]]"),
      examples: `Voglio che tu {V:venga}. = Ich will, dass du kommst.
        Penso che Anna {V:sia} a casa. = Ich denke, dass Anna zu Hause ist.
        Spero che {V:stiate} bene. = Ich hoffe, dass es euch gut geht.`,
      note: "Bei derselben Person nimmst du die Grundform: [[Voglio partire]], [[Penso di partire]]. Nach [[so che]] steht die normale Form.",
      formsHint: "Eigene Formen, gleich für „ich, du, er“:",
      forms: table("", "[[sia]]|[[essere]] ; [[abbia]]|[[avere]] ; [[vada]]|[[andare]] ; [[stia]]|[[stare]]"),
      more: ["„ich, du, er“ haben dieselbe Form, deshalb steht oft [[tu]] dabei.", "Der Stamm kommt meist von der Ich-Form: [[vengo, venga; faccio, faccia]]."],
      words: "pensare che = denken, dass; sperare che = hoffen, dass; credere che = glauben, dass; è importante che = es ist wichtig, dass; penso di = ich habe vor; venire, venga = kommen, (dass) du kommst",
      practice: `Ich will, dass du sprichst. | Voglio che tu ___. | parli / parla / parlare | [[-are]] bekommt [[-i]].
        Ich will, dass er den Zug nimmt. | Voglio che ___ il treno. | prenda / prende / prendere | [[-ere]] bekommt [[-a]].
        Ich will gehen. | Voglio ___. | partire / che io parta / parto | Dieselbe Person: Grundform.
        Ich hoffe, dass Anna kommt. | Spero che Anna ___. | venga / viene / vieni | Stamm von [[vengo]]: [[venga]].
        Ich denke, dass er zu Hause ist. | Penso che ___ a casa. | sia / è / essere | Nach [[penso che]]: [[sia]].
        Ich weiß, dass er zu Hause ist. | So che ___ a casa. | è / sia / essere | Nach [[so che]] die normale Form.
        Ich will, dass sie Zeit hat. | Voglio che lei ___ tempo. | abbia / ha / avere | [[avere]]: [[abbia]].
        Ich hoffe, dass du das machst. | Spero che tu lo ___. | faccia / fai / fare | Stamm von [[faccio]]: [[faccia]].
        Was heißt das? | Vuole che io parta. | Er will, dass ich gehe. / Er will gehen. / Ich will, dass er geht. | [[io parta]]: ich soll gehen.` },
    { id: "se", t: 4, name: "Wenn ich Zeit hätte", short: "[[se]] und [[-rei]]", sheet: "sentences", purpose: "Möglich oder nur gedacht?", rule: "Möglich: [[se]] und Gegenwart. Nur gedacht: [[se avessi]] und [[-rei]].",
      table: table("wenn … ; dann …", "[[Se ho tempo,]]|möglich ; [[vengo.]]|komme ich", "[[Se {V:avessi} tempo,]]|nur gedacht ; [[ver{V:rei}.]]|würde ich kommen") + persons(six("parle", "parlerei parleresti parlerebbe parleremmo parlereste parlerebbero")),
      examples: `Se piove, resto qui. = Wenn es regnet, bleibe ich hier.
        Mi {V:piacerebbe} partire. = Ich würde gern wegfahren.
        Se {V:fossi} ricco, non {V:lavorerei}. = Wenn ich reich wäre, würde ich nicht arbeiten.`,
      note: "[[-rei]] hängt am Stamm der Zukunft: [[sarò, sarei; avrò, avrei; potrò, potrei]].",
      more: ["Die gedachte Form hat [[-ss-]]: [[parlassi, avessi, dormissi]], und bei [[essere]]: [[fossi]].", "Nach diesem [[se]] steht nie [[-rei]].", "[[se]] heißt „falls“. Für „immer wenn“ und „sobald“ nimmst du [[quando]]."],
      words: "se = wenn, falls; restare = bleiben; ricco = reich; i soldi = Geld; potresti = könntest du; potrebbe = könnten Sie; mi piacerebbe = ich würde gern",
      practice: `Wenn ich Zeit habe, komme ich. | Se ___ tempo, vengo. | ho / avrei / avessi | Möglich: Gegenwart.
        Wenn ich Zeit hätte, würde ich kommen. | Se ___ tempo, verrei. | avessi / avrei / ho | Nur gedacht: [[avessi]].
        Wenn ich Geld hätte, würde ich ein Haus kaufen. | Se avessi soldi, ___ una casa. | comprerei / comprassi / compro | Im anderen Teil: [[-rei]].
        Ich würde gern nach Rom fahren. | Mi ___ andare a Roma. | piacerebbe / piace / piacerei | „würde gern“: [[mi piacerebbe]].
        Wenn es regnet, bleiben wir hier. | ___ piove, restiamo qui. | Se / Si / Che | „falls“ ist [[se]].
        Wenn ich reich wäre … | Se ___ ricco … | fossi / sarei / sono | Nur gedacht: [[fossi]].
        Ich würde nicht arbeiten. | Non ___. | lavorerei / lavorassi / lavorerò | „würde“: [[-rei]].
        Könntest du die Tür schließen? | ___ chiudere la porta? | Potresti / Puoi / Potrai | Höflich: [[potresti]].
        Was heißt das? | Lo farei. | Ich würde es machen. / Ich habe es gemacht. / Ich machte es immer. | [[-rei]]: würde.` },
    { id: "mix7", t: 4, review: ["time", "imperativo", "che", "cong", "se"] },
  ].map(station),
  // verb, stem (empty = highlight nothing), then six forms: present, imperfect, future, conditional, subjunctive; then helper verb and past participle. Compared with verbecc
  forms: [
    ["parlare", "parl", "parlo parli parla parliamo parlate parlano", "parlavo parlavi parlava parlavamo parlavate parlavano", "parlerò parlerai parlerà parleremo parlerete parleranno", "parlerei parleresti parlerebbe parleremmo parlereste parlerebbero", "parli parli parli parliamo parliate parlino", "avere", "parlato"],
    ["credere", "cred", "credo credi crede crediamo credete credono", "credevo credevi credeva credevamo credevate credevano", "crederò crederai crederà crederemo crederete crederanno", "crederei crederesti crederebbe crederemmo credereste crederebbero", "creda creda creda crediamo crediate credano", "avere", "creduto"],
    ["dormire", "dorm", "dormo dormi dorme dormiamo dormite dormono", "dormivo dormivi dormiva dormivamo dormivate dormivano", "dormirò dormirai dormirà dormiremo dormirete dormiranno", "dormirei dormiresti dormirebbe dormiremmo dormireste dormirebbero", "dorma dorma dorma dormiamo dormiate dormano", "avere", "dormito"],
    ["finire", "fin", "finisco finisci finisce finiamo finite finiscono", "finivo finivi finiva finivamo finivate finivano", "finirò finirai finirà finiremo finirete finiranno", "finirei finiresti finirebbe finiremmo finireste finirebbero", "finisca finisca finisca finiamo finiate finiscano", "avere", "finito"],
    ["essere", "", "sono sei è siamo siete sono", "ero eri era eravamo eravate erano", "sarò sarai sarà saremo sarete saranno", "sarei saresti sarebbe saremmo sareste sarebbero", "sia sia sia siamo siate siano", "essere", "stato"],
    ["avere", "", "ho hai ha abbiamo avete hanno", "avevo avevi aveva avevamo avevate avevano", "avrò avrai avrà avremo avrete avranno", "avrei avresti avrebbe avremmo avreste avrebbero", "abbia abbia abbia abbiamo abbiate abbiano", "avere", "avuto"],
    ["andare", "", "vado vai va andiamo andate vanno", "andavo andavi andava andavamo andavate andavano", "andrò andrai andrà andremo andrete andranno", "andrei andresti andrebbe andremmo andreste andrebbero", "vada vada vada andiamo andiate vadano", "essere", "andato"],
    ["fare", "", "faccio fai fa facciamo fate fanno", "facevo facevi faceva facevamo facevate facevano", "farò farai farà faremo farete faranno", "farei faresti farebbe faremmo fareste farebbero", "faccia faccia faccia facciamo facciate facciano", "avere", "fatto"],
    ["venire", "", "vengo vieni viene veniamo venite vengono", "venivo venivi veniva venivamo venivate venivano", "verrò verrai verrà verremo verrete verranno", "verrei verresti verrebbe verremmo verreste verrebbero", "venga venga venga veniamo veniate vengano", "essere", "venuto"],
    ["potere", "", "posso puoi può possiamo potete possono", "potevo potevi poteva potevamo potevate potevano", "potrò potrai potrà potremo potrete potranno", "potrei potresti potrebbe potremmo potreste potrebbero", "possa possa possa possiamo possiate possano", "avere", "potuto"],
    ["volere", "", "voglio vuoi vuole vogliamo volete vogliono", "volevo volevi voleva volevamo volevate volevano", "vorrò vorrai vorrà vorremo vorrete vorranno", "vorrei vorresti vorrebbe vorremmo vorreste vorrebbero", "voglia voglia voglia vogliamo vogliate vogliano", "avere", "voluto"],
    ["dovere", "", "devo devi deve dobbiamo dovete devono", "dovevo dovevi doveva dovevamo dovevate dovevano", "dovrò dovrai dovrà dovremo dovrete dovranno", "dovrei dovresti dovrebbe dovremmo dovreste dovrebbero", "debba debba debba dobbiamo dobbiate debbano", "avere", "dovuto"],
  ],
  falseFriends: ["[[caldo]] ; warm, heiß ; kalt", "[[burro]] ; Butter ; Esel", "[[la firma]] ; Unterschrift ; Firma", "[[la camera]] ; Zimmer ; Kamera", "[[il regalo]] ; Geschenk ; Regal", "[[la tasca]] ; Hosentasche ; Tasche", "[[la carta]] ; Papier, Karte ; Ticket", "[[alto]] ; hoch, groß ; alt", "[[la gara]] ; Wettkampf ; Garage", "[[la nonna]] ; Oma ; Nonne", "[[la cantina]] ; Keller ; Kantine"],
  literal: ["[[Sono venti anni.]] ; [[{V:Ho} vent’anni.]]", "[[Sono fame.]] ; [[{V:Ho} fame.]]", "[[Mi piace caffè.]] ; [[Mi piace {V:il} caffè.]]", "[[mio libro]] ; [[{V:il} mio libro]]", "[[la mia sorella]] ; [[{V:mia} sorella]]", "[[Ho andato.]] ; [[{V:Sono} andato.]]", "[[Sono nuotato.]] ; [[{V:Ho} nuotato.]]", "[[Aspetto su Anna.]] ; [[Aspetto {V:Anna}.]]", "[[Vado a Italia.]] ; [[Vado {V:in} Italia.]]", "[[se avrei]] ; [[se {V:avessi}]]", "[[Parla più bene.]] ; [[Parla {V:meglio}.]]", "[[per io]] ; [[per {V:me}]]"],
  // forms for the tenses sheet: Italian with io, then German
  tenseVerbs: [
    ["parlare", "parlo", "parlando", "ho parlato", "parlavo", "avevo parlato", "parlerò", "parlerei", "sprechen", "ich spreche", "ich habe gesprochen", "ich sprach (früher, immer)", "ich hatte gesprochen", "ich werde sprechen", "ich würde sprechen"],
    ["finire", "finisco", "finendo", "ho finito", "finivo", "avevo finito", "finirò", "finirei", "beenden", "ich beende", "ich habe beendet", "ich beendete (früher, immer)", "ich hatte beendet", "ich werde beenden", "ich würde beenden"],
    ["andare", "vado", "andando", "sono andato", "andavo", "ero andato", "andrò", "andrei", "gehen", "ich gehe", "ich bin gegangen", "ich ging (früher, immer)", "ich war gegangen", "ich werde gehen", "ich würde gehen"],
  ],
  sheets: ({ G, A, sheet, chips, hint, sentences, list, grid, byPerson, text, foreign, timeline, table, styledTable, sentence, change, lines, pair, verbs, listen }) => {
    const h = t => `<h2>${t}</h2>`, wordList = s => list(...lines(s).map(pair)), sentenceList = s => sentences(...lines(s).map(pair)), t = (...x) => text(x.join(""));
    const tense = (name, when, drawing, sentence, de) => `<div class="case"><i class="A"></i><div><h3>${name}</h3><p>${when}</p>${text(timeline(drawing))}<p class="sample">${foreign(sentence)}</p><p class="quiet">${de}</p></div></div>`;
    const soundTable = s => `<table class="words">${verbs(s).map(([w, l, d]) => `<tr><td>${foreign(w)}<small>${d}</small></td><td><b>${l}</b></td><td>${listen(w)}</td></tr>`).join("")}</table>`;
    const finish = s => s.split("\n").map(z => z.split(" ; ").map(x => x.trim() ? `[[${x}]]` : " ").join(" ; "));
    const HELPERS = { avere: ["ho", "hai", "ha", "abbiamo", "avete", "hanno"], essere: ["sono", "sei", "è", "siamo", "siete", "sono"] };
    return {
      verbs: ["Verbtabellen", () => { const v = G.forms[A.verb], [, stem] = v, helper = v[7], p = v[8], z = A.tense, f = z === 1 ? HELPERS[helper].map((x, i) => `${x} {V:${helper === "essere" ? p.slice(0, -1) + (i > 2 ? "i, -e" : "o, -a") : p}}`) : (s => stem ? six(stem, s) : s.split(" "))(v[[2, 0, 3, 4, 5, 6][z]]);
        return sheet(h("Such dir ein Verb und eine Zeit aus"), chips("verb", G.forms.map(x => `[[${x[0]}]]`)), chips("tense", ["Gegenwart", "Perfekt", "Imperfekt", "Zukunft", "würde", "Konjunktiv"]), byPerson(f))
        + sheet(h("Die Endungen der Gegenwart"), t(styledTable("tight", " ; [[-are]] ; [[-ere]] ; [[-ire]] ; [[-isc-]]", ...finish("io ; -o ; -o ; -o ; -isco\ntu ; -i ; -i ; -i ; -isci\nlui, lei ; -a ; -e ; -e ; -isce\nnoi ; -iamo ; -iamo ; -iamo ; -iamo\nvoi ; -ate ; -ete ; -ite ; -ite\nloro ; -ano ; -ono ; -ono ; -iscono"))), hint("Mit [[-isc-]] gehen zum Beispiel [[finire, capire, preferire, pulire]] (putzen) und [[spedire]] (schicken)."))
        + sheet(h("Die Betonung"), t(table("", "[[pàrlo]] ; [[parliàmo]]", "[[pàrli]] ; [[parlàte]]", "[[pàrla]] ; [[pàrlano]]")), hint("Nur bei [[noi]] und [[voi]] rückt sie nach hinten. Die Striche hier zeigen nur die Betonung, geschrieben werden sie nicht."))
        + sheet(h("Damit der Klang bleibt"), wordList(`cercare, cerchi, cerchiamo = suchen
          pagare, paghi, paghiamo = zahlen
          mangiare, mangi, mangiamo = essen
          cominciare, cominci, cominciamo = anfangen`), hint("Auf [[-care]] und [[-gare]] kommt vor i ein h dazu. Auf [[-ciare]] und [[-giare]] bleibt es bei einem i."))
        + sheet(h("Noch mehr häufige"), wordList(`sapere, so, sappiamo = wissen, können
          dare, do, diamo = geben
          dire, dico, diciamo = sagen
          bere, bevo, beviamo = trinken
          uscire, esco, usciamo = ausgehen
          rimanere, rimango, rimaniamo = bleiben
          tenere, tengo, teniamo = halten
          salire, salgo, saliamo = hinaufgehen, einsteigen
          scegliere, scelgo, scegliamo = wählen
          sedersi, mi siedo, ci sediamo = sich setzen`), hint("[[sapere]] ist wissen und etwas gelernt haben: [[So nuotare]]. [[conoscere]] ist Menschen und Orte kennen.")); }],
      tenses: ["Die Zeiten", () => { const [g, pr, ger, pp, imp, pqp, fut, cond, , d1, d2, d3, d4, d5, d6] = G.tenseVerbs[A.tenseVerb], hv = x => `{V:${x}}`; return sheet(h("Alle Zeiten an einem Verb"), chips("tenseVerb", G.tenseVerbs.map(v => v[8])),
        tense("Gegenwart", "Jetzt, immer oder schon länger. Auch für Pläne", "d20-180", hv(pr), d1),
        tense("Gerade dabei", "Wenn du „gerade“ betonen willst", "w90-150", hv(`sto ${ger}`), `${d1} gerade`),
        tense("Perfekt", "Was passiert ist: heute, gestern, schon", "p50", hv(pp), d2),
        tense("Imperfekt", "Wie es war, was man immer tat", "w20-90", hv(imp), d3),
        tense("Vorvergangenheit", "War schon vor etwas anderem vorbei", "p30 p75", hv(pqp), d4),
        tense("Zukunft", "Versprechen, Vorhersagen, Vermutungen", "p160", hv(fut), d5 + "@will"),
        tense("Würde-Form", "Gedacht, höflich, gewünscht", "p160", hv(cond), d6))
        + sheet(h("Welche Zeit? Die Signalwörter"), wordList(`adesso = jetzt: Gegenwart
          ieri, all’improvviso, già = gestern, plötzlich, schon: Perfekt
          prima, ogni giorno = früher, jeden Tag: Imperfekt
          più tardi, un giorno = später, eines Tages: Zukunft`), hint("Die Wörter helfen nur, es zählt der Sinn: [[Ieri faceva freddo]] (Hintergrund). [[Lavoro ogni giorno]] ist Gegenwart."))
        + sheet(h("Seit, gerade, gleich"), sentenceList(`Abito qui {V:da} due anni. = Ich wohne seit zwei Jahren hier.
          Ho {V:appena} mangiato. = Ich habe gerade gegessen.
          {V:Sto per} partire. = Ich gehe gleich.`), hint("Dauert etwas noch an, steht wie im Deutschen die Gegenwart."))
        + sheet(h("In Büchern und im Süden"), hint("In Romanen, und im Süden auch beim Sprechen, steht oft eine eigene Form statt des Perfekts: [[parlò, fu, ebbe, fece]]. Du musst sie nur erkennen: er sprach, er war, er hatte, er machte.")); }],
      everyday: ["Die wichtigsten Verben", () => sheet(h("Die fünf häufigsten"), t(styledTable("tight", " ; [[essere]] ; [[avere]]", ...finish("io ; sono ; ho\ntu ; sei ; hai\nlui, lei ; è ; ha\nnoi ; siamo ; abbiamo\nvoi ; siete ; avete\nloro ; sono ; hanno")), styledTable("tight", " ; [[andare]] ; [[fare]] ; [[stare]]", ...finish("io ; vado ; faccio ; sto\ntu ; vai ; fai ; stai\nlui, lei ; va ; fa ; sta\nnoi ; andiamo ; facciamo ; stiamo\nvoi ; andate ; fate ; state\nloro ; vanno ; fanno ; stanno"))))
        + sheet(h("Mit avere, wo wir oft „sein“ sagen"), wordList(`avere fame, sete = Hunger, Durst haben
          avere caldo, freddo = mir ist warm, kalt
          avere sonno = müde sein
          avere paura di = Angst haben vor
          avere ragione, torto = recht haben, unrecht haben
          avere bisogno di = brauchen
          avere voglia di = Lust haben auf
          avere mal di testa = Kopfschmerzen haben
          avere vent’anni = zwanzig sein`))
        + sheet(h("essere oder stare?"), t(table("[[essere]] ; [[stare]]", "[[Sono Anna.]]|Ich bin Anna. ; [[Sto bene.]]|Es geht mir gut.", "[[Sono a casa.]]|Ich bin zu Hause. ; [[Sto mangiando.]]|Ich esse gerade.", "[[Sono stanco.]]|Ich bin müde. ; [[Sto a casa.]]|Ich bleibe zu Hause.")), hint("Im Süden hört man [[stare]] auch für „sein“ an einem Ort."))
        + sheet(h("Mit fare"), wordList(`fare colazione = frühstücken
          fare la spesa = einkaufen
          fare una passeggiata = spazieren gehen
          fare una domanda = eine Frage stellen
          fa bello, fa freddo = es ist schön, es ist kalt (Wetter)
          fa lo stesso = das ist egal
          far riparare = reparieren lassen`))
        + sheet(h("Mögen"), sentenceList(`Mi {V:piace} il caffè. = Ich mag Kaffee.
          Mi {V:piacciono} i cani. = Ich mag Hunde.
          Mi {V:è piaciuto} il film. = Der Film hat mir gefallen.
          {V:Preferisco} il tè. = Ich mag lieber Tee.
          {V:Vorrei} un caffè. = Ich hätte gern einen Kaffee.`), hint("Zu Menschen: [[Ti amo]] sagt man in der Liebe, [[Ti voglio bene]] zu Familie und Freunden."))
        + sheet(h("Können, müssen, sollen"), sentenceList(`{V:Posso} venire. = Ich kann kommen.
          {V:So} nuotare. = Ich kann schwimmen. (gelernt)
          {V:Devo} partire. = Ich muss gehen.
          {V:Bisogna} pagare. = Man muss zahlen.
          {V:Dovresti} dormire. = Du solltest schlafen.
          {V:Si può} entrare? = Darf man hereinkommen?`))],
      past: ["Vergangenheit", () => sheet(h("Punkt oder Hintergrund?"), t(timeline("p50", "[[Ieri sono arrivato tardi.]] Gestern kam ich spät an."), timeline("w20-90", "[[Arrivavo sempre tardi.]] Ich kam immer spät."), timeline("w20-100 p60", "[[Dormivo quando sei arrivato.]] Ich schlief, als du kamst.")))
        + sheet(h("avere oder essere?"), t(table("[[avere]] ; [[essere]]", "die meisten Verben ; Kommen und Gehen, alle mit [[si]]", "[[ho mangiato]] ; [[sono venuto]]", "[[ho camminato]]|ich bin zu Fuß gegangen ; [[mi sono alzato]]|ich bin aufgestanden", "[[ho nuotato]]|ich bin geschwommen ; [[sono restato]]|ich bin geblieben")), wordList(`andare, venire = gehen, kommen
          arrivare, partire = ankommen, weggehen
          entrare, uscire = hineingehen, hinausgehen
          salire, scendere = hinaufgehen, hinuntergehen
          nascere, morire = geboren werden, sterben
          restare, cadere = bleiben, fallen
          tornare = zurückkehren
          diventare = werden
          essere, stare = sein, bleiben
          piacere, costare = gefallen, kosten`), hint("Bei [[cominciare]] und [[finire]] kommt es darauf an: [[Il film è finito]] (der Film ist zu Ende), aber [[Ho finito il libro]]. [[potere, volere, dovere]] richten sich nach dem zweiten Verb: [[ho dovuto lavorare, sono dovuto partire]]."))
        + sheet(h("Wann passt sich die dritte Form an?"), t(table("", "mit [[essere]] ; [[Anna è venut{f:a}]]", "mit [[avere]] ; [[Anna ha mangiato]]", "[[avere]] nach [[lo, la, li, le]] ; [[l’ho vist{f:a}]]|ich habe sie gesehen")))
        + sheet(h("Dritte Form: eigene Wege"), wordList(`essere, stato = gewesen
          fare, fatto = gemacht
          dire, detto = gesagt
          scrivere, scritto = geschrieben
          leggere, letto = gelesen
          mettere, messo = gelegt
          prendere, preso = genommen
          chiudere, chiuso = geschlossen
          aprire, aperto = geöffnet
          vedere, visto = gesehen
          bere, bevuto = getrunken
          chiedere, chiesto = gefragt
          rispondere, risposto = geantwortet
          scegliere, scelto = gewählt
          perdere, perso = verloren
          rimanere, rimasto = geblieben
          venire, venuto = gekommen
          nascere, nato = geboren`))
        + sheet(h("Das Imperfekt"), t(styledTable("tight", " ; [[parlare]] ; [[essere]]", ...finish("io ; parla{V:vo} ; {V:ero}\ntu ; parla{V:vi} ; {V:eri}\nlui, lei ; parla{V:va} ; {V:era}\nnoi ; parla{V:vamo} ; {V:eravamo}\nvoi ; parla{V:vate} ; {V:eravate}\nloro ; parla{V:vano} ; {V:erano}"))))
        + sheet(h("Das Verb ändert seinen Sinn"), t(table("Hintergrund ; Ereignis", "[[sapevo]]|ich wusste ; [[ho saputo]]|ich erfuhr", "[[conoscevo Anna]]|ich kannte Anna ; [[ho conosciuto Anna]]|ich lernte Anna kennen", "[[doveva venire]]|er sollte kommen ; [[è dovuto partire]]|er musste gehen")))],
      subjunctive: ["Der Konjunktiv", () => sheet(h("So entsteht er"), t(styledTable("tight", " ; [[parlare]] ; [[prendere]] ; [[finire]]", ...finish("io, tu, lui ; parl{V:i} ; prend{V:a} ; fin{V:isca}\nnoi ; parl{V:iamo} ; prend{V:iamo} ; fin{V:iamo}\nvoi ; parl{V:iate} ; prend{V:iate} ; fin{V:iate}\nloro ; parl{V:ino} ; prend{V:ano} ; fin{V:iscano}"))), hint("Bei [[noi]] sieht er aus wie die Gegenwart."))
        + sheet(h("Eigene Formen"), t(table("", ...finish("essere ; sia, siamo, siano\navere ; abbia, abbiamo, abbiano\nandare ; vada, andiamo, vadano\nfare ; faccia, facciamo, facciano\nstare ; stia, stiamo, stiano\nvenire ; venga, veniamo, vengano\npotere ; possa, possiamo, possano\ndovere ; debba, dobbiamo, debbano\nsapere ; sappia, sappiamo, sappiano"))))
        + sheet(h("Wann du ihn brauchst"), hint("Nicht was ist, sondern was jemand will, fühlt, meint oder bezweifelt. Meist zwei Personen und [[che]] dazwischen."), sentenceList(`Voglio che tu {V:venga}. = Ich will, dass du kommst. (Wunsch)
          Bisogna che lui {V:parta}. = Er muss gehen. (nötig)
          Sono contento che lei {V:sia} qui. = Ich freue mich, dass sie da ist. (Gefühl)
          Penso che {V:sia} tardi. = Ich glaube, es ist spät. (Meinung)`))
        + sheet(h("Immer nach diesen Wörtern"), wordList(`perché = damit (nicht: weil)
          prima che = bevor
          senza che = ohne dass
          sebbene = obwohl
          a meno che = es sei denn`), hint("[[perché]] mit normaler Form ist „weil“, mit Konjunktiv „damit“. Nach [[anche se]] (obwohl, auch wenn) steht die normale Form: [[anche se {V:è} tardi]]. Nur gedacht: [[anche se {V:avessi} tempo]]."))
        + sheet(h("Hier nicht"), t(table("normale Form ; Konjunktiv", "[[so che {V:è} qui]] ; [[penso che {V:sia} qui]]", "[[è vero che {V:viene}]] ; [[è possibile che {V:venga}]]", "[[dopo che {V:è} partito]] ; [[prima che {V:parta}]]")), hint("Bei derselben Person nimmst du die Grundform: [[Voglio partire. Prima di partire …]] Beim Sprechen hört man nach [[penso che]] auch die normale Form."))
        + sheet(h("Für nur Gedachtes"), t(styledTable("tight", " ; [[parlare]] ; [[avere]] ; [[essere]]", ...finish("io, tu ; parla{V:ssi} ; ave{V:ssi} ; {V:fossi}\nlui, lei ; parla{V:sse} ; ave{V:sse} ; {V:fosse}\nnoi ; parla{V:ssimo} ; ave{V:ssimo} ; {V:fossimo}\nvoi ; parla{V:ste} ; ave{V:ste} ; {V:foste}\nloro ; parla{V:ssero} ; ave{V:ssero} ; {V:fossero}"))), sentenceList(`Se {V:avessi} tempo, verrei. = Wenn ich Zeit hätte, würde ich kommen.
          Vorrei che tu {V:venissi}. = Ich hätte gern, dass du kommst.`))],
      commands: ["Auffordern", () => sheet(h("Ja und nein"), t(styledTable("row-heads tight", " ; [[parlare]] ; [[prendere]] ; [[finire]]", "du ; [[Parl{V:a}!]] ; [[Prend{V:i}!]] ; [[Fin{V:isci}!]]", "Sie ; [[Parl{V:i}!]] ; [[Prend{V:a}!]] ; [[Fin{V:isca}!]]", "ihr ; [[Parl{V:ate}!]] ; [[Prend{V:ete}!]] ; [[Fin{V:ite}!]]", "wir@auffordern ; [[Parl{V:iamo}!]] ; [[Prend{V:iamo}!]] ; [[Fin{V:iamo}!]]", "nicht (du) ; [[Non parlare!]] ; [[Non prendere!]] ; [[Non finire!]]")), hint("Bei „Sie, ihr, wir“ stellst du bei Nein nur [[non]] davor: [[Non parlate!]]"))
        + sheet(h("Eigene Formen"), t(table(" ; du ; Sie", ...finish("essere ; sii ; sia\navere ; abbi ; abbia\nandare ; va’ ; vada\nfare ; fa’ ; faccia\ndire ; di’ ; dica\ndare ; da’ ; dia\nstare ; sta’ ; stia"))), hint("Statt [[va’, fa’, da’, sta’]] sagt man auch [[vai, fai, dai, stai]]."))
        + sheet(h("Mit mir, es, ihm"), sentenceList(`Da{V:mmelo}! = Gib es mir!
          Non dar{V:melo}! = Gib es mir nicht!
          Siedi{V:ti}! = Setz dich!
          {V:Si} accomodi! = Setzen Sie sich!
          Guarda{V:lo}! = Schau ihn an!`), hint("Bei „du, ihr, wir“ hängen sie hinten dran, bei „Sie“ stehen sie davor. Nach den kurzen Formen verdoppelt sich der Anfang: [[dimmi, dammi, fallo]], nur bei [[gli]] nicht: [[digli]]."))
        + sheet(h("Höflicher bitten"), sentenceList(`{V:Potrebbe} ripetere? = Könnten Sie das wiederholen?
          {V:Puoi} aiutarmi? = Kannst du mir helfen?
          {V:Vorrei} un tavolo per due. = Ich hätte gern einen Tisch für zwei.
          Il conto, {V:per favore}. = Die Rechnung, bitte.`), hint("„Bitte“ beim Fragen ist [[per favore]], als Antwort auf „danke“ ist es [[prego]]."))],
      nouns: ["Nomen und Artikel", () => sheet(h("Die Artikel"), t(table(" ; eins ; viele", "er ; [[{m:il} libro]] ; [[{m:i} libri]]", "er, z oder s mit Konsonant ; [[{m:lo} zio]] ; [[{m:gli} zii]]", "er, vor Vokal ; [[{m:l’}amico]] ; [[{m:gli} amici]]", "sie ; [[{f:la} casa]] ; [[{f:le} case]]", "sie, vor Vokal ; [[{f:l’}amica]] ; [[{f:le} amiche]]")), hint("„Ein“ ist männlich [[un]], auch vor Vokal: [[un amico]]. Vor z oder s mit Konsonant [[uno]]. Weiblich [[una]], vor Vokal [[un’]]."))
        + sheet(h("Etwas, einige"), sentenceList(`Vorrei {V:del} pane. = Ich hätte gern etwas Brot.
          Ho {V:dei} libri. = Ich habe ein paar Bücher.
          Non ho pane. = Ich habe kein Brot.`), hint("[[del, della, dei]] kannst du auch weglassen: [[Compro pane]]. Mit Nein lässt du es weg."))
        + sheet(h("Verschmelzen"), t(styledTable("tight", " ; [[il]] ; [[lo]] ; [[la]] ; [[i]] ; [[gli]] ; [[le]]", ...finish("a ; al ; allo ; alla ; ai ; agli ; alle\ndi ; del ; dello ; della ; dei ; degli ; delle\nda ; dal ; dallo ; dalla ; dai ; dagli ; dalle\nin ; nel ; nello ; nella ; nei ; negli ; nelle\nsu ; sul ; sullo ; sulla ; sui ; sugli ; sulle"))), hint("Vor Vokal: [[all’, dell’, dall’, nell’, sull’]]. [[con]] und [[per]] bleiben meist getrennt: [[con il treno]]."))
        + sheet(h("Männlich oder weiblich?"), t(table("m:meist männlich ; f:meist weiblich", "[[-o]]: [[il libro]] ; [[-a]]: [[la casa]]", "[[-ore]]: [[il colore]] ; [[-zione, -sione]]: [[la stazione]]", "[[-ema, -amma]]: [[il problema, il programma]] ; [[-tà]]: [[la città]]", "[[-ale]]: [[il giornale]] ; [[-tudine]]: [[l’abitudine]]")), hint("Lern als Ausnahmen: [[la mano, la foto, la moto, l’auto (f)]]."))
        + sheet(h("Mehrzahl"), t(change("il libro ; i libr{V:i} ; Buch", "la casa ; le cas{V:e} ; Haus", "la chiave ; le chiav{V:i} ; Schlüssel", "il problema ; i problem{V:i} ; Problem", "l’amica ; le amic{V:he} ; Freundin", "l’amico ; gli amic{V:i} ; Freund", "l’uovo ; le uov{V:a} ; Ei", "l’uomo ; gli uom{V:ini} ; Mann", "la città ; le città ; Stadt", "il film ; i film ; Film")), hint("Weibliche auf [[-ca, -ga]] bekommen immer [[-che, -ghe]]. Bei [[-co]] gibt es beides: [[amici]], aber [[tedeschi]] (Deutsche)."))
        + sheet(h("Mit Artikel, anders als im Deutschen"), sentenceList(`Mi piace {V:il} caffè. = Ich mag Kaffee.
          {V:La} vita è bella. = Das Leben ist schön.
          {V:L’}Italia è bella. = Italien ist schön.
          {V:Il} lunedì lavoro. = Montags arbeite ich.
          Ha {V:gli} occhi blu. = Er hat blaue Augen.`), hint("Ohne [[il]] ist es ein einzelner Tag: [[Lunedì lavoro]] (am Montag)."))
        + sheet(h("Von, aus, wessen"), sentenceList(`la macchina {V:di} Anna = Annas Auto
          un bicchiere {V:d’}acqua = ein Glas Wasser
          un tavolo {V:di} legno = ein Holztisch
          gli occhiali {V:da} sole = die Sonnenbrille`), hint("Zusammengesetzte Wörter löst man auf, von hinten nach vorn."))],
      adjectives: ["Adjektive und Adverbien", () => sheet(h("Endungen"), t(table(" ; m:er ; f:sie", "eins ; [[ross{m:o}]] ; [[ross{f:a}]]", "viele ; [[ross{m:i}]] ; [[ross{f:e}]]", "eins ; [[grand{m:e}]] ; [[grand{f:e}]]", "viele ; [[grand{m:i}]] ; [[grand{f:i}]]")), hint("Nie ändern sich [[blu, rosa, viola]]. Mit h: [[bianco, bianchi, bianca, bianche; lungo, lunghi]]."))
        + sheet(h("Davor oder dahinter?"), hint("Die meisten stehen dahinter, Farben und Länder immer. Davor stehen oft kurze, häufige: [[bello, buono, brutto, grande, piccolo, vecchio, nuovo]]."), t(table("davor ; dahinter", "[[un vecchio amico]]|ein alter Freund (schon lange) ; [[un amico vecchio]]|ein alter Freund (an Jahren)", "[[un grande uomo]]|ein bedeutender Mann ; [[un uomo grande]]|ein großer Mann", "[[un pover’uomo]]|ein armer Kerl ; [[un uomo povero]]|ein Mann ohne Geld")))
        + sheet(h("bello und buono vor dem Nomen"), t(table(" ; [[bello]] ; [[buono]]", "[[libro]] ; [[un bel libro]] ; [[un buon libro]]", "[[amico]] ; [[un bell’amico]] ; [[un buon amico]]", "[[studente]] ; [[un bello studente]] ; [[un buono studente]]", "[[casa]] ; [[una bella casa]] ; [[una buona casa]]", "[[libri]] ; [[bei libri]] ; [[buoni libri]]")), hint("[[bello]] richtet sich nach [[il, lo, la]], [[buono]] nach [[un, uno, una]]."))
        + sheet(h("Vergleichen"), t(table("", "[[più caro di]]|teurer als ; [[il più caro]]|der teuerste", "[[meno caro di]]|weniger teuer als ; [[il meno caro]]|der billigste", "[[caro come]]|so teuer wie ; [[migliore, meglio]]|besser", "[[peggiore, peggio]]|schlechter ; [[carissimo]]|sehr, sehr teuer")), sentenceList(`Ho {V:tanto} lavoro {V:quanto} te. = Ich habe so viel Arbeit wie du.
          È la città più bella {V:d’}Italia. = Es ist die schönste Stadt Italiens.
          Mi piace {V:più} il vino {V:che} l’acqua. = Ich mag Wein lieber als Wasser.
          {V:sempre più} caro = immer teurer`))
        + sheet(h("Wie tut man es?"), t(table("Wie ist es? ; Wie tut man es?", "[[lenta]]|langsam ; [[lenta{V:mente}]]", "[[facile]]|leicht, einfach ; [[facil{V:mente}]]", "[[buono]]|gut@adjektiv ; [[bene]]|gut", "[[cattivo]]|schlecht ; [[male]]|schlecht@adverb", "[[veloce]]|schnell ; [[velocemente, in fretta]]|schnell")), hint("[[-mente]] kommt an die weibliche Form. Nach [[-le]] und [[-re]] fällt das e weg."))
        + sheet(h("Sehr, viel, zu viel"), sentenceList(`{V:molto} caro = sehr teuer
          {V:molta} acqua = viel Wasser
          {V:troppo} caro = zu teuer
          {V:troppo} sale = zu viel Salz
          {V:abbastanza} grande = groß genug, ziemlich groß
          {V:un po’ di} latte = ein bisschen Milch
          {V:poco} tempo = wenig Zeit`), hint("Vor einem Nomen passen sich [[molto, troppo, poco]] an, vor einem Adjektiv nicht: [[molte case, molto belle]].")) + sheet(h("Dieser und welcher"), t(table(" ; m:er ; f:sie", "dieser ; [[questo, questi]] ; [[questa, queste]]", "der da ; [[quel, quei]] ; [[quella, quelle]]", "welcher? ; [[quale, quali]] ; [[quale, quali]]", "alle ; [[tutti i libri]] ; [[tutte le case]]")), hint("[[quello]] geht wie der Artikel: [[quel libro, quello zio, quell’amico, quegli amici]]."))],
      pronouns: ["Pronomen", () => sheet(h("Ich, mich, mir"), t(styledTable("tight", "wer? ; wen? ; wem? ; nach per, con", ...finish("io ; mi ; mi ; me\ntu ; ti ; ti ; te\nlui ; lo ; gli ; lui\nlei ; la ; le ; lei\nLei ; La ; Le ; Lei\nnoi ; ci ; ci ; noi\nvoi ; vi ; vi ; voi\nloro ; li, le ; gli ; loro"))), hint("[[Lei]] mit großem L ist das höfliche „Sie“. Für „ihnen“ schreibt man förmlich auch [[loro]] hinter das Verb: [[Scrivo loro]]."))
        + sheet(h("Zwei zusammen"), t(table(" ; [[lo]] ; [[la]] ; [[li]] ; [[le]] ; [[ne]]", ...finish("mi ; me lo ; me la ; me li ; me le ; me ne\nti ; te lo ; te la ; te li ; te le ; te ne\ngli, le ; glielo ; gliela ; glieli ; gliele ; gliene\nci ; ce lo ; ce la ; ce li ; ce le ; ce ne\nvi ; ve lo ; ve la ; ve li ; ve le ; ve ne"))), hint("Erst wem, dann was: [[Me lo dai?]] (Gibst du es mir?) An der Grundform hängen beide hinten dran: [[Puoi darmelo?]]"))
        + sheet(h("Mein, dein, meins"), t(table(" ; m:il ; f:la ; m:i ; f:le", ...finish("io ; mio ; mia ; miei ; mie\ntu ; tuo ; tua ; tuoi ; tue\nlui, lei ; suo ; sua ; suoi ; sue\nnoi ; nostro ; nostra ; nostri ; nostre\nvoi ; vostro ; vostra ; vostri ; vostre\nloro ; loro ; loro ; loro ; loro"))), sentenceList(`È {V:mio}. = Das gehört mir.
          un {V:mio} amico = ein Freund von mir
          a casa {V:mia} = bei mir zu Hause`), hint("Ohne Artikel: ein einzelnes Familienmitglied, [[mia madre]]. Mit Artikel: mehrere, [[loro]], und Koseformen wie [[la mia mamma]]."))
        + sheet(h("Sich"), wordList(`alzarsi = aufstehen
          chiamarsi = heißen
          sedersi, mi siedo = sich setzen
          ricordarsi di = sich erinnern an
          sbrigarsi = sich beeilen
          andarsene, me ne vado = weggehen
          sposarsi = heiraten`))
        + sheet(h("ci und ne"), sentenceList(`{V:Ci} penso. = Ich denke daran.
          {V:Ne} ho bisogno. = Ich brauche es.
          {V:Ce ne} sono tre. = Es gibt drei davon.
          Non {V:ci} credo. = Das glaube ich nicht.
          {V:Ci} vuole un’ora. = Es dauert eine Stunde.`), hint("[[ci]] für [[a]] und Orte, [[ne]] für [[di]] und Mengen."))
        + sheet(h("Man, jemand, nichts"), wordList(`si = man
          qualcuno, nessuno = jemand, niemand
          qualcosa, niente = etwas, nichts
          qualche, alcuni = einige
          ogni = jeder, jede
          tutto, tutti = alles, alle
          un altro = ein anderer
          lo stesso = derselbe
          questo, quello = dieses, das da`), hint("[[qualche]] und [[ogni]] stehen mit der Einzahl: [[qualche libro]] (ein paar Bücher), [[ogni giorno]]."))],
      prepositions: ["Präpositionen", () => sheet(h("Städte und Länder"), t(table(" ; in, nach ; aus", "Stadt ; [[a Roma]] ; [[da Roma]]", "Land ; [[in Italia]] ; [[dall’Italia]]", "Mehrzahl ; [[negli Stati Uniti]] ; [[dagli Stati Uniti]]", "Mensch ; [[da Anna]] ; [[da Anna]]")))
        + sheet(h("Die häufigsten"), wordList(`a = in, nach, um (Uhrzeit)
          di = von, aus
          da = von, aus, bei, seit
          in = in, mit (Verkehrsmittel)
          su = auf, über
          con, senza = mit, ohne
          per = für, um zu
          tra, fra = zwischen, in (Zeit)
          verso = in Richtung, gegen (Uhrzeit)
          contro = gegen`))
        + sheet(h("Wo genau?"), wordList(`davanti a = vor (Ort)
          dietro = hinter
          sotto, sopra = unter, über
          accanto a = neben
          di fronte a = gegenüber von
          in mezzo a = in der Mitte von
          vicino a, lontano da = in der Nähe von, weit weg von
          a destra, a sinistra = rechts, links
          sempre dritto = geradeaus
          fino a = bis@ort`))
        + sheet(h("Zeit@blatt"), wordList(`alle tre = um drei
          lunedì = am Montag
          a maggio, nel 2020 = im Mai, 2020
          in estate, in primavera = im Sommer, im Frühling
          la mattina, la sera = am Morgen, am Abend
          prima di, dopo = vor (Zeit), nach
          durante = während
          da due anni = seit zwei Jahren
          due anni fa = vor zwei Jahren
          tra due anni = in zwei Jahren
          in due ore = innerhalb von zwei Stunden`), hint("[[tra due ore]] ist der Zeitpunkt, [[in due ore]] die Dauer, die etwas braucht."))
        + sheet(h("Verkehrsmittel"), wordList(`in macchina, in treno = mit dem Auto, mit dem Zug
          a piedi, in bicicletta = zu Fuß, mit dem Fahrrad`))
        + sheet(h("Verb und Grundform"), t(table("ohne etwas ; mit [[a]] ; mit [[di]]", "[[voglio partire]] ; [[comincio {V:a} leggere]]|anfangen ; [[cerco {V:di} leggere]]|versuchen", "[[posso partire]] ; [[imparo {V:a} leggere]]|lernen ; [[smetto {V:di} fumare]]|aufhören", "[[mi piace leggere]]|ich lese gern ; [[ti aiuto {V:a} leggere]]|helfen ; [[dimentico {V:di} pagare]]|vergessen")), sentenceList(`{V:per} pagare = um zu zahlen
          {V:senza} pagare = ohne zu zahlen
          {V:prima di} pagare = vor dem Zahlen
          mangi{V:ando} = beim Essen`))
        + sheet(h("Feste Paare"), wordList(`pensare a = denken an
          parlare di = sprechen von
          giocare a calcio = Fußball spielen
          suonare il piano = Klavier spielen
          avere bisogno di = brauchen
          occuparsi di = sich kümmern um
          interessarsi di = sich interessieren für
          aspettare, cercare, ascoltare = warten auf, suchen, zuhören (ohne Präposition)
          chiedere a, telefonare a = fragen, anrufen`))],
      questions: ["Fragen und Nein", () => sheet(h("Fragewörter"), wordList(`chi = wer, wen
          che cosa, che, cosa = was
          quale, quali = welcher, welche
          dove, da dove = wo, wohin, woher
          quando = wann
          come = wie
          quanto, quanti = wie viel, wie viele
          perché = warum, weil`), sentenceList(`Che cos’è? = Was ist das?
          Che cosa succede? = Was passiert?
          Con {V:chi}? Con {V:che cosa}? = Mit wem? Womit?
          Che ore {V:sono}? = Wie spät ist es?
          {V:Quanto} costa? = Wie viel kostet es?
          {V:Qual} è il tuo numero? = Wie ist deine Nummer?`), hint("Die Person steht meist hinten: [[Dove abita Anna?]] (Wo wohnt Anna?)"))
        + sheet(h("Verneinen"), t(sentence("V:Non ; lavoro", "V:Non ; ho ; mangiato", "V:Non ; mi ; piace")), wordList(`non = nicht, kein
          non … più = nicht mehr
          non … mai = nie
          non … niente = nichts
          non … nessuno = niemand
          non … ancora = noch nicht
          non … né … né = weder noch
          solo = nur`), hint("Zwei Nein heben sich nicht auf: [[Non vedo nessuno]] (ich sehe niemanden). Stehen [[nessuno]] oder [[niente]] vorn, fällt [[non]] weg: [[Nessuno lo sa.]] (Niemand weiß es.)", "[[mai]] und [[più]] stehen gern in der Mitte: [[Non ho {V:mai} mangiato qui]]."))
        + sheet(h("Doch, auch, auch nicht"), sentenceList(`Non hai fame? {V:Sì, ho} fame! = Hast du keinen Hunger? Doch!
          Mi piace. {V:Anche a me}. = Ich mag das. Ich auch.
          Non mi piace. {V:Neanche a me}. = Ich mag das nicht. Ich auch nicht.
          Sono stanco. {V:Anch’io}. = Ich bin müde. Ich auch.`)) + sheet(h("Nicht wahr?"), sentenceList(`Fa freddo, {V:no}? = Es ist kalt, oder?
          È buono, {V:vero}? = Das ist gut, nicht wahr?`))],
      sentences: ["Sätze verbinden", () => sheet(h("Die Reihenfolge"), t(sentence("Anna|wer ; V:compra|Verb ; il pane|was ; qui|wo"), sentence("Oggi|wann ; Anna|wer ; V:compra|Verb ; il pane|was")), hint("Erst die Person, dann das Verb, auch wenn „heute“ vorn steht. Das Verb wandert nie ans Ende: [[perché {V:ho} fame]] (weil ich Hunger habe). Was neu ist, steht gern hinten: [[È arrivata Anna]]."))
        + sheet(h("Bindewörter"), wordList(`e, o, ma = und, oder, aber
          che = dass
          perché = weil
          siccome = da, weil (am Satzanfang)
          se = wenn, falls, ob
          quando = wenn, als
          mentre = während@satz
          quindi, perciò = also, deshalb
          anche se = auch wenn, obwohl
          prima, poi, infine = zuerst, dann, schließlich`), hint("[[che]] darfst du nie weglassen."))
        + sheet(h("Der, die, das im Nebensatz"), sentenceList(`la donna {V:che} lavora qui = die Frau, die hier arbeitet
          il libro {V:che} leggo = das Buch, das ich lese
          la città {V:dove} abito = die Stadt, in der ich wohne
          il libro {V:di cui} parlo = das Buch, von dem ich spreche
          l’amico {V:con cui} parlo = der Freund, mit dem ich spreche
          {V:quello che} voglio = das, was ich will`), hint("Mit Artikel ist [[cui]] „dessen, deren“: [[il ragazzo {V:la cui} madre lavora qui]] (der Junge, dessen Mutter hier arbeitet)."))
        + sheet(h("Betonen"), sentenceList(`Pago {V:io}. = Ich zahle! (kein anderer)
          {V:È} qui {V:che} abito. = Hier wohne ich.
          Il pane {V:lo} compro io. = Das Brot kaufe ich.`))
        + sheet(h("Wenn und dann"), t(table(" ; Wenn … ; dann …", "möglich ; [[Se ho tempo,]] ; [[vengo.]]", "nur gedacht ; [[Se {V:avessi} tempo,]] ; [[ver{V:rei}.]]", "verpasst ; [[Se {V:avessi avuto} tempo,]] ; [[{V:sarei venuto}.]]")), hint("Nach diesem [[se]] steht nie [[-rei]]. Zukunft geht: [[Se avrò tempo, verrò]]. Im Alltag hört man für „verpasst“ auch: [[Se avevo tempo, venivo]]."))
        + sheet(h("Was hat sie gesagt?"), t(change("«Sono stanca.» ; Ha detto che {V:era} stanca.", "«Verrò.» ; Ha detto che {V:sarebbe venuta}.")), sentenceList(`Chiede {V:se} vieni. = Er fragt, ob du kommst.
          Mi dice {V:di} venire. = Er sagt mir, ich soll kommen.`))
        + sheet(h("Das Passiv"), sentenceList(`La casa {V:è stata venduta}. = Das Haus ist verkauft worden.
          Il libro {V:è stato scritto} da Anna. = Das Buch wurde von Anna geschrieben.
          Qui {V:si parla} italiano. = Hier wird Italienisch gesprochen.
          {V:Si vendono} libri. = Es werden Bücher verkauft.`), hint("Im Alltag nimmt man statt des Passivs meist [[si]]. Bei mehreren Dingen steht auch das Verb in der Mehrzahl."))],
      pronunciation: ["Lesen und sprechen", () => sheet(h("Buchstaben und ihr Laut"), soundTable(`cena ; c vor e, i ist tsch ; Abendessen
          chiave ; ch ist k ; Schlüssel
          gelato ; g vor e, i ist dsch ; Eis
          spaghetti ; gh ist g ; Spaghetti
          pesce ; sc vor e, i ist sch ; Fisch
          tedeschi ; sch ist sk ; Deutsche
          ciao ; ci vor Vokal ist nur tsch ; hallo, tschüs
          giorno ; gi vor Vokal ist nur dsch ; Tag
          famiglia ; gli ist lj ; Familie
          bagno ; gn ist nj ; Bad
          pizza ; z ist ts ; Pizza
          zero ; z ist hier ds ; null
          vino ; v ist w ; Wein
          acqua ; qu ist ku ; Wasser
          rosa ; s zwischen Vokalen summt meist ; rosa
          hotel ; h ist stumm ; Hotel`), hint("[[r]] rollt mit der Zungenspitze. e und o sind mal offen, mal geschlossen, das versteht man auch so. Bei [[farmacia]] (Apotheke) hört man das i, weil es betont ist."))
        + sheet(h("Doppelt gehört doppelt"), t(table("kurz ; lang", "[[nono]]|neunter ; [[nonno]]|Opa", "[[casa]]|Haus ; [[cassa]]|Kasse", "[[pala]]|Schaufel ; [[palla]]|Ball", "[[capello]]|Haar ; [[cappello]]|Hut", "[[sete]]|Durst ; [[sette]]|sieben")), hint("Bleib einen Moment auf dem doppelten Konsonanten: [[pal-la]]."))
        + sheet(h("Wo liegt die Betonung?"), t(styledTable("row-heads", "", "vorletzte Silbe, meistens ; [[amìco, stazióne]]", "letzte, mit Strich geschrieben ; [[citt{V:à}, perch{V:é}, caff{V:è}]]", "drittletzte, mitlernen ; [[tàvolo, màcchina, zùcchero]]", "Verb bei „sie“ (alle) ; [[pàrlano, àbitano]]")), hint("Geschrieben wird der Strich nur auf dem letzten Vokal. Die anderen hier sollen dir nur helfen."))
        + sheet(h("Kleiner Strich, anderes Wort"), t(table("mit ; ohne", "[[è]]|ist ; [[e]]|und", "[[sì]]|ja ; [[si]]|sich, man", "[[là]]|dort ; [[la]]|die@artikel", "[[dà]]|gibt ; [[da]]|von, seit", "[[né]]|weder, noch ; [[ne]]|davon", "[[ho, hai, ha, hanno]]|habe, hast, hat, haben ; [[o, ai, a, anno]]|oder, zu den, in, Jahr")))],
      numbers: ["Zahlen, Uhrzeit, Datum", () => sheet(h("Null bis hundert"), grid([[0, "zero"], [1, "uno, una"], [2, "due"], [3, "tre"], [4, "quattro"], [5, "cinque"], [6, "sei"], [7, "sette"], [8, "otto"], [9, "nove"], [10, "dieci"], [11, "undici"], [12, "dodici"], [13, "tredici"], [14, "quattordici"], [15, "quindici"], [16, "sedici"], [17, "diciassette"], [18, "diciotto"], [19, "diciannove"], [20, "venti"], [21, "ventuno"], [22, "ventidue"], [23, "ventitré"], [28, "ventotto"], [30, "trenta"], [40, "quaranta"], [50, "cinquanta"], [60, "sessanta"], [70, "settanta"], [80, "ottanta"], [90, "novanta"], [99, "novantanove"], [100, "cento"]]), hint("Erst der Zehner, dann der Einer, zusammengeschrieben. Vor [[uno]] und [[otto]] fällt ein Vokal weg: [[ventuno, ventotto]]."))
        + sheet(h("Große Zahlen"), wordList(`duecento = 200
          mille = 1000 (ohne „ein“)
          duemila = 2000
          un milione di euro = eine Million Euro
          un miliardo = eine Milliarde`))
        + sheet(h("Der Erste, der Zweite"), wordList(`primo, prima = erster, erste
          secondo, terzo = zweiter, dritter
          nono, decimo = neunter, zehnter
          ultimo, ultima = letzter, letzte`))
        + sheet(h("Uhrzeit"), sentenceList(`Che ore sono? = Wie spät ist es?
          {V:È} l’una. = Es ist ein Uhr.
          {V:Sono} le due {V:e un quarto}. = Es ist Viertel nach zwei.
          Sono le due {V:e mezza}. = Es ist halb drei!
          Sono le tre {V:meno un quarto}. = Es ist Viertel vor drei.
          mezzogiorno, mezzanotte = Mittag, Mitternacht
          alle due = um zwei Uhr`), hint("Die Falle: [[le due e mezza]] ist zwei und eine halbe, also halb drei."))
        + sheet(h("Tage und Monate"), grid([["Mo", "lunedì"], ["Di", "martedì"], ["Mi", "mercoledì"], ["Do", "giovedì"], ["Fr", "venerdì"], ["Sa", "sabato"], ["So", "domenica"]]), "<p>&nbsp;</p>", grid([["Jan", "gennaio"], ["Feb", "febbraio"], ["März", "marzo"], ["Apr", "aprile"], ["Mai", "maggio"], ["Juni", "giugno"], ["Juli", "luglio"], ["Aug", "agosto"], ["Sep", "settembre"], ["Okt", "ottobre"], ["Nov", "novembre"], ["Dez", "dicembre"]]), hint("Alles klein geschrieben, auch Sprachen und Menschen: [[lunedì, maggio, l’italiano, un italiano]]. Bis auf [[domenica]] sind alle Tage männlich."))
        + sheet(h("Datum"), sentenceList(`il 5 maggio 2024 = der 5. Mai 2024
          il primo maggio = der erste Mai
          Oggi è lunedì. = Heute ist Montag.`), hint("Nur der Erste ist [[primo]], sonst steht die einfache Zahl."))],
      traps: ["Typische Fallen", () => sheet(h("Falsche Freunde"), t(table("Italienisch ; heißt ; und nicht", ...G.falseFriends)))
        + sheet(h("Leicht zu verwechseln"), wordList(`se, quando = wenn (falls), wenn (immer wenn, sobald)
          sapere, conoscere = wissen, kennen
          portare, prendere = bringen, nehmen
          sentire, ascoltare = hören, zuhören
          vedere, guardare = sehen, ansehen
          partire, uscire, andare via = abreisen, ausgehen, weggehen
          giocare, suonare = spielen (Spiel), spielen (Instrument)
          tempo, volta = Zeit und Wetter, Mal`), hint("[[due volte]] ist „zweimal“, [[una volta]] „einmal“."))
        + sheet(h("Mitgedacht aus dem Deutschen"), t(table("So nicht ; Sondern", ...G.literal)))
        + sheet(h("Du oder Sie?"), hint("[[tu]] zu Familie, Freunden, Kindern und meist unter Kollegen. [[Lei]] mit der Form von „sie“ (eine Frau) zu Fremden und im Laden, auch zu Männern. Zu mehreren [[voi]]. [[Possiamo darci del tu?]] (Wollen wir uns duzen?)"), sentenceList(`Buongiorno signora. Buonasera signore. = Guten Tag. Guten Abend. (zu einer Frau, zu einem Mann)
          Ciao! = Hallo! Tschüs! (zu Freunden)
          Piacere. = Freut mich.`), sentenceList(`Grazie. Prego. = Danke. Bitte, gern.
          Scusa. Scusi. = Entschuldigung. (zu dir, zu Ihnen)
          Arrivederci. A presto. = Auf Wiedersehen. Bis bald.
          Non capisco. = Ich verstehe nicht.`), hint("[[Ciao]] passt nur zu Leuten, die du duzt. Sonst: [[Buongiorno, Arrivederci]]."))],
    };
  },
};
}
