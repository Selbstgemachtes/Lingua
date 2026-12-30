// Spanish grammar. The source texts are German, English is in es-en.js. All texts and examples are our own. Notation and building blocks: see engine.js. {m:..} {f:..} = gender.
{
const { table, styledTable, change, sentence, timeline, station, six, persons: personsOf } = window.GRAMMAR_ENGINE.blocks;
const PERSONS = [["yo", "ich"], ["tú", "du"], ["él, ella", "er, sie"], ["nosotros", "wir"], ["vosotros", "ihr"], ["ellos, ellas", "sie@viele"]], persons = personsOf(PERSONS);
(window.GRAMMAR ??= {}).es = {
  id: "es", source: "de", title: "Spanische Grammatik", voice: "es", persons: PERSONS,
  start: { verb: 0, tense: 0, tenseVerb: 0 },
  overview: {
    facts: [["Bei den Nomen gibt es", [[2, "Geschlechter"], [2, "Zahlen"], [0, "Fälle"]]], ["Bei den Verben gibt es", [[3, "Gruppen: -ar, -er, -ir"], [6, "Personen"], [2, "Vergangenheiten für „war“"]]]],
    groups: [
      ["Rund ums Verb", [["verbs", "habl{V:o}, habl{V:as}"], ["tenses", "hablé, hablaba"], ["serestar", "soy, estoy"], ["past", "comí, comía"], ["subjunctive", "que veng{V:a}"], ["commands", "¡Ven! ¡No vengas!"]]],
      ["Rund ums Nomen", [["nouns", "{m:el}, {f:la}"], ["adjectives", "roj{m:o}, roj{f:a}"], ["pronouns", "me, lo, le"], ["prepositions", "por, para"]]],
      ["Rund um den Satz", [["questions", "¿Qué? ¿Quién?"], ["sentences", "que, si, porque"], ["gustar", "me gust{V:a}"]]],
      ["Grundlagen", [["pronunciation", "ñ, ll, j"], ["numbers", "uno, dos, tres"], ["traps", "largo, éxito"]]],
    ],
    contrast: ["Anders als im Deutschen", ["Fällt weg", ["das dritte Geschlecht (das)", "alle Fälle bei Nomen", "„ich, du, er“ vor dem Verb", "Großschreibung von Nomen"]], ["Kommt dazu", ["zwei Verben für „sein“", "zwei einfache Vergangenheiten", "ein lebendiger Konjunktiv", "Endungen bei Adjektiven auch nach „sein“"]]],
  },
  parts: ["Erste Sätze", "Im Alltag", "Kleine Wörter", "Gestern", "Morgen und Wünsche"],
  // id = fixed mark for what is done, never change or reuse one
  // extra = added later, see engine.js. review = a mix of the exercises of these stations
  stations: [
    { id: "laut", t: 0, reading: true, name: "So klingt es", short: "Lesen, wie es dasteht", sheet: "pronunciation", rule: "Fast jeder Buchstabe klingt immer gleich. Nur wenige sind anders als im Deutschen.",
      table: table("", "[[j]]|ch wie in Bach ; [[ll, y]]|j wie in ja", "[[ñ]]|nj wie in Champignon ; [[h]]|immer stumm", "[[ch]]|tsch ; [[v]]|wie b", "[[z, ce, ci]]|gelispeltes s ; [[que, qui]]|ke, ki", "[[ge, gi]]|che, chi wie in Bach ; [[gue, gui]]|ge, gi", "[[ca, co, cu]]|ka, ko, ku ; [[ga, go, gu]]|ga, go, gu"),
      examples: `la playa = der Strand
        el jamón = der Schinken
        la mañana = der Morgen`,
      note: "Die Betonung liegt auf der vorletzten Silbe, wenn das Wort auf Vokal, n oder s endet, sonst auf der letzten. Ein Akzent zeigt jede Ausnahme: [[jamón]]. [[y]] allein oder am Wortende klingt wie i: [[soy]]. In Lateinamerika klingen z, ce und ci wie ein scharfes s.",
      practice: `Schinken | jamón | chamón / jamón / dschamón | [[j]] klingt wie ch in „Bach“.
        Spanien | España | espanja / espana / espangna | [[ñ]] klingt wie nj.
        Hallo | hola | ola / hola / chola | [[h]] ist immer stumm.
        Straße | calle | kaje / kalle / tschalle | [[ll]] klingt meist wie j in „ja“.
        Käse | queso | keso / kweso / tscheso | [[que]] klingt wie ke, das u ist stumm.
        Milch | leche | letsche / leche / leke | [[ch]] klingt wie tsch.
        Leute | gente | chente / gente / dschente | [[ge]] klingt wie che mit ch aus „Bach“.
        Gitarre | guitarra | gitarra / guitarra / chitarra | [[gui]] klingt wie gi, das u ist stumm.
        Wein | vino | bino / fino / wino | [[v]] klingt wie ein weiches b.
        Kind | niño | ninjo / nino / nigno | [[ñ]] klingt wie nj.` },
    { id: "ser", t: 0, name: "Ich bin Ana", short: "Das Verb [[ser]]", sheet: "serestar", purpose: "Sag, wer du bist und woher du kommst.", rule: "Das „ich“ lässt du weg. [[soy]] heißt schon „ich bin“.",
      table: persons(["{V:soy}", "{V:eres}", "{V:es}", "{V:somos}", "{V:sois}", "{V:son}"]),
      examples: `{V:Soy} Ana. = Ich bin Ana.
        ¿{V:Eres} de Madrid? = Bist du aus Madrid?
        {V:Somos} amigos. = Wir sind Freunde.`,
      note: "Für „Sie“ nimmst du [[usted]] mit der Form von „er“, zu mehreren [[ustedes]] mit der Form von „sie“.",
      more: ["[[yo, tú, él]] sagst du nur zur Betonung: [[Yo soy Ana, ¿y tú?]]", "In Lateinamerika ist [[ustedes]] auch „ihr“.", "Vor Berufen steht kein „ein“: [[Soy médico]]."],
      words: "de = aus, von; amigos = Freunde; médico = Arzt; profesora = Lehrerin; alemán = Deutscher; y = und; quién = wer",
      practice: `Ich bin Ana. | ___ Ana. | Soy / Eres / Es | [[soy]] reicht, „ich“ steckt schon drin.
        Wir sind aus Madrid. | ___ de Madrid. | Somos / Sois / Son | „wir sind“ ist [[somos]].
        Sie ist Lehrerin. | Ella ___ profesora. | es / eres / son | Zu [[ella]] gehört [[es]].
        Bist du Arzt? | ¿___ médico? | Eres / Es / Soy | „du bist“ ist [[eres]].
        Sie (alle) sind Freunde. | Ellos ___ amigos. | son / somos / sois | Zu [[ellos]] gehört [[son]].
        Seid ihr aus Madrid? | ¿___ de Madrid? | Sois / Somos / Son | „ihr seid“ ist [[sois]].
        Sind Sie Lehrerin? (eine Person) | ¿Usted ___ profesora? | es / eres / son | [[usted]] steht mit der Form von „er“.
        Wer bist du? | ¿Quién ___? | eres / es / soy | „du bist“ ist [[eres]].
        Was heißt das? | Es de Madrid. | Er ist aus Madrid. / Wir sind aus Madrid. / Ich bin aus Madrid. | [[es]] kann er, sie oder Sie sein, aber nicht „du“ oder „ich“.` },
    { id: "genero", t: 0, name: "Er oder sie?", short: "[[el]] und [[la]]", sheet: "nouns", purpose: "Es gibt nur männlich und weiblich, kein „das“.", rule: "Wörter auf [[-o]] sind meist [[el]], Wörter auf [[-a]] meist [[la]].",
      table: table("m:el, un|der, ein ; f:la, una|die, eine", "[[libr{m:o}]]|Buch ; [[cas{f:a}]]|Haus", "[[vin{m:o}]]|Wein ; [[mes{f:a}]]|Tisch", "[[seño{m:r}]]|Herr ; [[canció{f:n}, ciuda{f:d}]]|Lied, Stadt"),
      examples: `{m:El} libro es nuevo. = Das Buch ist neu.
        Es {f:una} casa. = Es ist ein Haus.
        {f:La} ciudad es bonita. = Die Stadt ist schön.`,
      note: "Weiblich sind auch fast alle Wörter auf [[-ción, -sión, -dad]].",
      forms: table("", "[[el día]]|Tag ; [[el problema]]|Problem ; [[el agua]]|Wasser (weiblich)", "[[la mano]]|Hand ; [[la foto]]|Foto ; [[la leche]]|Milch"),
      more: ["Bei anderen Endungen lernst du den Artikel mit: [[la leche, el coche]]."],
      words: "libro = Buch; casa = Haus; vino = Wein; mesa = Tisch; señor = Herr; ciudad = Stadt; canción = Lied; día = Tag; mano = Hand; problema = Problem; leche = Milch; coche = Auto; nuevo = neu",
      practice: `das Buch | ___ libro | el / la / lo | Auf [[-o]], also [[el]].
        das Haus | ___ casa | la / el / los | Auf [[-a]], also [[la]].
        ein Tisch | ___ mesa | una / un / uno | Auf [[-a]], also [[una]].
        ein Wein | ___ vino | un / una / uno | Auf [[-o]], also [[un]]. [[uno]] steht nie vor dem Nomen.
        die Stadt | ___ ciudad | la / el / un | Wörter auf [[-dad]] sind weiblich.
        das Lied | ___ canción | la / el / un | Wörter auf [[-ción]] sind weiblich.
        der Tag | ___ día | el / la / una | Eine Ausnahme: [[el día]].
        die Hand | ___ mano | la / el / un | Eine Ausnahme: [[la mano]].
        ein Problem | ___ problema | un / una / la | Eine Ausnahme: [[el problema]], wie viele Wörter auf [[-ma]].` },
    { id: "plural", t: 0, name: "Rote Häuser", short: "Mehrzahl und Adjektive", sheet: "adjectives", purpose: "Alles, was zusammengehört, passt sich an.", rule: "Mehrzahl: [[-s]] nach Vokal, [[-es]] nach Konsonant. Das Adjektiv macht alles mit und steht meist hinter dem Nomen.",
      table: table(" ; m:er ; f:sie", "eins ; [[el libro roj{m:o}]] ; [[la casa roj{f:a}]]", "viele ; [[los libros roj{m:os}]] ; [[las casas roj{f:as}]]"),
      examples: `una casa blanc{f:a} = ein weißes Haus
        los coches son car{m:os} = die Autos sind teuer
        las ciudad{V:es} grand{V:es} = die großen Städte`,
      note: "Adjektive auf -e und die meisten auf Konsonant haben nur eine Form für beide Geschlechter: [[grande, grandes; azul, azules]]. Nationalitäten nicht: [[alemán, alemana]].",
      more: ["Auch nach „sein“ wird angepasst.", "Männer und Frauen zusammen sind männlich: [[los amigos]]."],
      words: "rojo = rot; blanco = weiß; grande = groß; azul = blau; caro = teuer; bonito = schön, hübsch; nuevo = neu; la flor = Blume",
      practice: `ein weißes Haus | una casa ___ | blanca / blanco / blancas | [[casa]] ist weiblich, Einzahl.
        die roten Autos | los coches ___ | rojos / rojo / rojas | [[los coches]]: männlich, Mehrzahl.
        die Städte | las ___ | ciudades / ciudads / ciudad | Nach Konsonant: [[-es]].
        Die Häuser sind teuer. | Las casas son ___. | caras / caros / cara | Auch nach „sein“ passt sich das Adjektiv an.
        ein großer Tisch | una mesa ___ | grande / granda / grandes | [[grande]] hat nur eine Form für beide Geschlechter.
        die blauen Bücher | los libros ___ | azules / azulos / azul | Nach Konsonant: [[-es]].
        die Blumen | las ___ | flores / flors / flor | Nach Konsonant: [[-es]].
        ein neues Buch | un libro ___ | nuevo / nueva / nuevos | [[libro]] ist männlich, Einzahl.
        Das Auto ist rot. | El ___. | coche es rojo / rojo es coche / coche es roja | [[coche]] ist männlich: [[rojo]].` },
    { id: "ar", t: 0, name: "Ich spreche", short: "Verben auf [[-ar]]", sheet: "verbs", purpose: "Die größte Gruppe der Verben.", rule: "Nimm [[-ar]] weg und häng die Endung der Person an.",
      table: persons(six("habl", "hablo hablas habla hablamos habláis hablan")),
      examples: `Habl{V:o} español. = Ich spreche Spanisch.
        ¿Trabaj{V:as} aquí? = Arbeitest du hier?
        Ana compr{V:a} pan. = Ana kauft Brot.`,
      note: "Die Endung sagt, wer es tut, deshalb fehlt „ich, du, wir“. [[-o]] ist in der Gegenwart immer „ich“, [[-s]] am Ende meist „du“, [[-mos]] immer „wir“, [[-n]] immer mehrere.",
      words: "hablar = sprechen; trabajar = arbeiten; comprar = kaufen; tomar = nehmen, trinken; español = Spanisch; aquí = hier; pan = Brot; café = Kaffee; en casa = zu Hause",
      practice: `Ich arbeite hier. | ___ aquí. | Trabajo / Trabaja / Trabajas | „ich“ endet auf [[-o]].
        Du sprichst Spanisch. | ___ español. | Hablas / Habla / Habláis | „du“ endet auf [[-as]].
        Ana kauft Brot. | Ana ___ pan. | compra / compro / compran | Ana ist „sie“: [[-a]].
        Wir trinken Kaffee. | ___ café. | Tomamos / Tomáis / Toman | „wir“ endet auf [[-amos]].
        Sie (alle) sprechen Spanisch. | ___ español. | Hablan / Habla / Hablamos | Mehrere enden auf [[-an]].
        Kauft ihr Brot? | ¿___ pan? | Compráis / Compran / Compras | „ihr“ endet auf [[-áis]].
        Meine Freunde arbeiten zu Hause. | Mis amigos ___ en casa. | trabajan / trabaja / trabajáis | Mehrere: [[-an]].
        Sprechen Sie Spanisch? (eine Person) | ¿Usted ___ español? | habla / hablas / hablan | [[usted]] wie „er“: [[-a]].
        Was heißt das? | Compramos vino. | Wir kaufen Wein. / Ihr kauft Wein. / Ich kaufe Wein. | [[-mos]] ist immer „wir“.` },
    { id: "no", t: 0, name: "Nein und Fragen", short: "[[no, qué, dónde]]", sheet: "questions", purpose: "Verneinen und fragen, ganz ohne Hilfswort.", rule: "[[no]] steht vor dem Verb. Bei Ja-Nein-Fragen hebt sich nur die Stimme.",
      table: sentence("V:No ; hablo ; español") + sentence("¿Hablas ; español?") + table("", "[[qué]]|was ; [[quién]]|wer ; [[dónde]]|wo", "[[cuándo]]|wann ; [[cómo]]|wie ; [[por qué]]|warum"),
      examples: `{V:No} tomo café. = Ich trinke keinen Kaffee.
        ¿{V:Dónde} trabajas? = Wo arbeitest du?
        {V:No} compro {V:nada}. = Ich kaufe nichts.`,
      note: "Steht [[nada]] (nichts), [[nunca]] (nie) oder [[nadie]] (niemand) hinter dem Verb, kommt vorn trotzdem [[no]].",
      more: ["„Nein“ und „nicht“ sind dasselbe Wort: [[No, no hablo español.]]", "Nur kleine Wörter wie [[me]] und [[lo]] passen später dazwischen.", "Geschriebene Fragen beginnen mit ¿."],
      words: "qué = was; dónde = wo; cómo = wie; cuándo = wann; nada = nichts; nunca = nie; sí = ja; es = er, sie, es ist",
      practice: `Ich spreche kein Spanisch. | ___ español. | No hablo / Hablo no / Nada hablo | [[no]] steht vor dem Verb.
        Wo arbeitest du? | ¿___ trabajas? | Dónde / Cómo / Qué | „wo“ ist [[dónde]].
        Was kaufst du? | ¿___ compras? | Qué / Quién / Cuándo | „was“ ist [[qué]].
        Wer ist es? | ¿___ es? | Quién / Qué / Dónde | „wer“ ist [[quién]].
        Ich kaufe nichts. | No compro ___. | nada / nunca / no | „nichts“ ist [[nada]], und vorn bleibt [[no]].
        Er arbeitet nie. | ___ trabaja nunca. | No / Nada / Sí | Steht [[nunca]] hinter dem Verb, braucht es vorn [[no]].
        Nein, ich bin nicht Ana. | No, ___ Ana. | no soy / soy no / nada soy | Zweimal [[no]]: einmal „nein“, einmal „nicht“.
        Wann arbeitest du? | ¿___ trabajas? | Cuándo / Dónde / Quién | „wann“ ist [[cuándo]].
        Was heißt das? | ¿Cómo es Ana? | Wie ist Ana (so)? / Wo ist Ana? / Wer ist Ana? | [[cómo]] ist „wie“.` },
    { id: "numbers", t: 0, extra: true, name: "Eins, zwei, drei", short: "Zählen bis hundert", sheet: "numbers", purpose: "Fürs Telefon, fürs Alter, fürs Einkaufen.", rule: "Erst der Zehner, dann der Einer. Bis 29 in einem Wort, ab 31 mit [[y]].",
      table: table("", "[[uno]]|1 ; [[dos]]|2 ; [[tres]]|3", "[[cuatro]]|4 ; [[cinco]]|5 ; [[seis]]|6", "[[siete]]|7 ; [[ocho]]|8 ; [[nueve]]|9", "[[diez]]|10 ; [[once]]|11 ; [[doce]]|12", "[[trece]]|13 ; [[catorce]]|14 ; [[quince]]|15", "[[dieciséis]]|16 ; [[diecisiete]]|17 ; [[dieciocho]]|18") + table("", "[[veinte]]|20 ; [[treinta]]|30 ; [[cuarenta]]|40", "[[cincuenta]]|50 ; [[sesenta]]|60 ; [[setenta]]|70", "[[ochenta]]|80 ; [[noventa]]|90 ; [[cien]]|100", "[[mil]]|1000"),
      examples: `treinta {V:y} dos = zweiunddreißig
        veinticinco = fünfundzwanzig
        Somos dos. = Wir sind zu zweit.`,
      note: "Vor einem Nomen wird [[uno]] zu [[un]] oder [[una]]: [[un libro, una casa, veintiún libros]].",
      more: ["17 bis 19 bestehen aus 10 und Einer: [[diecisiete, dieciocho, diecinueve]].", "60 und 70 unterscheidet nur ein Buchstabe: [[sesenta]] kommt von [[seis]], [[setenta]] von [[siete]]."],
      practice: `42 | cuarenta ___ dos | y / o / e | Ab 31 steht [[y]] dazwischen.
        35 | ___ | treinta y cinco / cinco y treinta / treinta cinco | Erst der Zehner, dann [[y]], dann der Einer.
        60 | ___ | sesenta / setenta / dieciséis | Mit s in der Mitte, wie [[seis]].
        70 | ___ | setenta / sesenta / siete | Mit t in der Mitte, wie [[siete]].
        15 | ___ | quince / cinco / cincuenta | [[quince]] ist 15, [[cincuenta]] ist 50.
        12 | ___ | doce / dos / diez | [[doce]] ist 12, [[dos]] ist 2.
        ein Buch | ___ libro | un / uno / una | Vor männlichen Wörtern wird [[uno]] zu [[un]].
        14 | ___ | catorce / cuatro / cuarenta | [[catorce]] ist 14, [[cuarenta]] ist 40.
        Was heißt das? | cincuenta y ocho | 58 / 85 / 48 | [[cincuenta]] ist 50, [[ocho]] ist 8.` },
    { id: "erir", t: 0, name: "Ich esse, ich wohne", short: "Verben auf [[-er]] und [[-ir]]", sheet: "verbs", purpose: "Die zwei kleineren Gruppen, fast gleich.", rule: "Hier steht [[e]], wo bei [[-ar]] ein [[a]] war. Nur „wir“ und „ihr“ unterscheiden [[-er]] und [[-ir]].",
      table: table(" ; [[comer]]|essen ; [[vivir]]|wohnen, leben", "[[yo]] ; [[com{V:o}]] ; [[viv{V:o}]]", "[[tú]] ; [[com{V:es}]] ; [[viv{V:es}]]", "[[él, ella]] ; [[com{V:e}]] ; [[viv{V:e}]]", "[[nosotros]] ; [[com{V:emos}]] ; [[viv{V:imos}]]", "[[vosotros]] ; [[com{V:éis}]] ; [[viv{V:ís}]]", "[[ellos]] ; [[com{V:en}]] ; [[viv{V:en}]]"),
      examples: `Viv{V:o} en Berlín. = Ich wohne in Berlin.
        ¿Qué com{V:es}? = Was isst du?
        Beb{V:emos} agua. = Wir trinken Wasser.`,
      note: "Bei manchen Verben ist nur die Ich-Form besonders: [[hago]] (ich mache), [[salgo]] (ich gehe aus), [[veo]] (ich sehe), [[sé]] (ich weiß), [[conozco]] (ich kenne).",
      words: "comer = essen; beber = trinken; leer = lesen; vivir = wohnen, leben; escribir = schreiben; carne = Fleisch; agua = Wasser; en = in; mucho = viel",
      practice: `Ich esse Brot. | ___ pan. | Como / Come / Comes | „ich“ endet auch hier auf [[-o]].
        Wo wohnst du? | ¿Dónde ___? | vives / vive / vivas | „du“ endet hier auf [[-es]].
        Ana liest viel. | Ana ___ mucho. | lee / lea / leo | „sie“ endet hier auf [[-e]].
        Wir wohnen in Berlin. | ___ en Berlín. | Vivimos / Vivemos / Vivamos | [[-ir]]: „wir“ endet auf [[-imos]].
        Wir essen Fleisch. | ___ carne. | Comemos / Comimos / Comamos | [[-er]]: „wir“ endet auf [[-emos]].
        Sie (alle) trinken Wasser. | ___ agua. | Beben / Beban / Bebemos | Mehrere enden hier auf [[-en]].
        Schreibt ihr? | ¿___? | Escribís / Escribéis / Escriben | [[-ir]]: „ihr“ endet auf [[-ís]].
        Er isst kein Fleisch. | No ___ carne. | come / coma / como | „er“ endet hier auf [[-e]].
        Was heißt das? | No bebo vino. | Ich trinke keinen Wein. / Er trinkt keinen Wein. / Wir trinken keinen Wein. | [[-o]] ist in der Gegenwart „ich“.` },
    { id: "mix1", t: 0, review: ["ser", "genero", "plural", "ar", "no", "numbers", "erir"] },
    { id: "estar", t: 1, name: "Wo bist du?", short: "Das zweite „sein“: [[estar]]", sheet: "serestar", purpose: "Für Orte und dafür, wie es gerade ist.", rule: "Wo etwas ist und wie es jemandem gerade geht, sagst du mit [[estar]].",
      table: persons(["{V:estoy}", "{V:estás}", "{V:está}", "{V:estamos}", "{V:estáis}", "{V:están}"]),
      examples: `{V:Estoy} en casa. = Ich bin zu Hause.
        ¿Cómo {V:estás}? = Wie geht es dir?
        {V:Está} trabajando. = Er arbeitet gerade.`,
      note: "Mit [[-ando]] (bei -ar) und [[-iendo]] (bei -er, -ir) sagst du „gerade“: [[Estoy comiendo]] (ich esse gerade). Etwas anders sind [[leyendo]] (leer) und [[durmiendo]] (dormir).",
      words: "bien = gut; cansado = müde; el hotel = Hotel; la estación = Bahnhof; ahora = jetzt; las llaves = Schlüssel (mehrere)",
      practice: `Ich bin zu Hause. | ___ en casa. | Estoy / Soy / Está | Ein Ort: [[estar]]. „ich bin“ ist [[estoy]].
        Wie geht es dir? | ¿Cómo ___? | estás / eres / está | Befinden: [[estar]].
        Wir sind im Hotel. | ___ en el hotel. | Estamos / Somos / Están | Ein Ort: [[estar]].
        Wo ist der Bahnhof? | ¿Dónde ___ la estación? | está / es / están | Auch Gebäude haben ihren Ort mit [[estar]].
        Ana ist müde. | Ana ___ cansada. | está / es / estás | Gerade so: [[estar]].
        Wo sind die Schlüssel? | ¿Dónde ___ las llaves? | están / está / son | Mehrere: [[están]].
        Ich esse gerade. | Estoy ___. | comiendo / comando / como | Bei [[-er]] und [[-ir]]: [[-iendo]].
        Sie spricht gerade. | Está ___. | hablando / habliendo / habla | Bei [[-ar]]: [[-ando]].
        Es geht uns gut. | ___ bien. | Estamos / Somos / Estáis | Befinden: [[estar]], „wir“.` },
    { id: "serestar", t: 1, name: "ser oder estar?", short: "Zweimal „sein“", sheet: "serestar", purpose: "Die berühmteste Frage im Spanischen.", rule: "Wer oder was etwas ist: [[ser]]. Wo es ist oder in welchem Zustand: [[estar]].",
      table: table("[[ser]]|was es ausmacht ; [[estar]]|wo und in welchem Zustand", "[[Es médico.]]|Er ist Arzt. ; [[Está en casa.]]|Er ist zu Hause.", "[[Es alta.]]|Sie ist groß. ; [[Está enferma.]]|Sie ist krank.", "[[Es de Madrid.]]|Er ist aus Madrid. ; [[Está abierto.]]|Es ist offen.", "[[Es la una.]]|Es ist ein Uhr. ; [[Está comiendo.]]|Er isst gerade."),
      examples: `La sopa {V:es} buena. = Die Suppe ist gut. (überhaupt)
        La sopa {V:está} fría. = Die Suppe ist kalt. (jetzt)
        Ana {V:es} guapa. = Ana ist hübsch.`,
      note: "Manche Wörter wechseln die Bedeutung: [[es listo]] (er ist klug), [[está listo]] (er ist fertig).",
      more: ["Nicht „für immer“ oder „kurz“ entscheidet: [[Está muerto]] (er ist tot) ist ein Zustand, [[Es joven]] (er ist jung) eine Eigenschaft.", "Wo eine Feier oder ein Treffen stattfindet, sagst du mit [[ser]]: [[La fiesta es aquí]]."],
      words: "alto = groß@hoch; enfermo = krank; abierto = offen; cerrado = geschlossen; la sopa = Suppe; frío = kalt; bueno = gut@adjektiv; joven = jung; la tienda = Laden",
      practice: `Ana ist Ärztin. | Ana ___ médica. | es / está / son | Beruf: [[ser]].
        Der Laden ist geschlossen. | La tienda ___ cerrada. | está / es / están | Zustand: [[estar]].
        Ich bin aus Berlin. | ___ de Berlín. | Soy / Estoy / Es | Herkunft: [[ser]].
        Die Suppe ist kalt geworden. | La sopa ___ fría. | está / es / soy | Zustand: [[estar]].
        Madrid ist in Spanien. | Madrid ___ en España. | está / es / son | Ort: [[estar]].
        Das Haus ist groß. | La casa ___ grande. | es / está / están | Eigenschaft: [[ser]].
        Wir sind krank. | ___ enfermos. | Estamos / Somos / Son | Zustand: [[estar]].
        Er ist jung. | ___ joven. | Es / Está / Estoy | Eigenschaft: [[ser]].
        Was heißt das? | Estoy listo. | Ich bin fertig. / Ich bin klug. / Ich bin Arzt. | Mit [[estar]] heißt [[listo]] „fertig, bereit“.` },
    { id: "hay", t: 1, name: "Es gibt", short: "[[hay]] oder [[está]]", sheet: "serestar", purpose: "Fragen, ob es etwas gibt, und sagen, wo es ist.", rule: "Etwas Unbestimmtes (ein, zwei, viele, Milch): [[hay]]. Etwas Bestimmtes (das, mein, Ana): [[está]] oder [[están]].",
      table: table("[[hay]]|es gibt, da ist ; [[está, están]]|ist, sind (dort)", "[[Hay un banco.]]|Es gibt eine Bank. ; [[El banco está aquí.]]|Die Bank ist hier.", "[[Hay dos hoteles.]]|Es gibt zwei Hotels. ; [[Los hoteles están aquí.]]|Die Hotels sind hier."),
      examples: `¿{V:Hay} un banco por aquí? = Gibt es hier in der Nähe eine Bank?
        {V:No hay} leche. = Es gibt keine Milch.
        Ana {V:está} en la tienda. = Ana ist im Laden.`,
      note: "[[hay]] bleibt immer gleich, für eins und für viele.",
      words: "el banco = Bank; dos = zwei; por aquí = hier in der Nähe; mucha gente = viele Leute; el baño = Toilette, Bad",
      practice: `Gibt es ein Hotel? | ¿___ un hotel? | Hay / Está / Es | Vor [[un]]: [[hay]].
        Das Hotel ist hier. | El hotel ___ aquí. | está / hay / es | Vor [[el]]: [[está]].
        Es gibt zwei Banken. | ___ dos bancos. | Hay / Están / Son | Vor einer Zahl: [[hay]].
        Wo ist die Toilette? | ¿Dónde ___ el baño? | está / hay / es | Eine bestimmte: [[está]].
        Es gibt keine Milch. | No ___ leche. | hay / está / es | Ohne Artikel: [[hay]].
        Die Schlüssel sind hier. | Las llaves ___ aquí. | están / hay / está | Mehrere bestimmte: [[están]].
        Es sind viele Leute da. | ___ mucha gente. | Hay / Está / Están | Vor „viel“: [[hay]].
        Ana ist zu Hause. | Ana ___ en casa. | está / hay / es | Eine bestimmte Person an einem Ort: [[está]].
        Was heißt das? | No hay pan. | Es gibt kein Brot. / Das Brot ist nicht hier. / Ich esse kein Brot. | [[hay]] heißt „es gibt“.` },
    { id: "tener", t: 1, name: "Ich habe Hunger", short: "[[tener]] und [[ir]]", sheet: "verbs", purpose: "Zwei Verben, die du ständig brauchst.", rule: "Lern beide auswendig. Mit [[tener que]] sagst du „müssen“, mit [[ir a]] „gehen“ und „werden“.",
      table: table(" ; [[tener]]|haben ; [[ir]]|gehen, fahren", "[[yo]] ; [[{V:tengo}]] ; [[{V:voy}]]", "[[tú]] ; [[{V:tienes}]] ; [[{V:vas}]]", "[[él, ella]] ; [[{V:tiene}]] ; [[{V:va}]]", "[[nosotros]] ; [[{V:tenemos}]] ; [[{V:vamos}]]", "[[vosotros]] ; [[{V:tenéis}]] ; [[{V:vais}]]", "[[ellos]] ; [[{V:tienen}]] ; [[{V:van}]]"),
      examples: `{V:Tengo} hambre. = Ich habe Hunger.
        {V:Vamos} a la playa. = Wir gehen zum Strand.
        {V:Tengo que} trabajar. = Ich muss arbeiten.`,
      note: "Auch das Alter „hat“ man: [[Tengo veinte años]] (ich bin zwanzig). [[a]] und [[el]] verschmelzen zu [[al]]: [[Voy al banco]]. Ebenso wird [[de el]] zu [[del]].",
      words: "hambre = Hunger; sed = Durst; la playa = Strand; el tiempo = Zeit; años = Jahre; treinta = dreißig; el cine = Kino; adónde = wohin",
      practice: `Ich habe Hunger. | ___ hambre. | Tengo / Estoy / Soy | Hunger „hat“ man: [[tener]].
        Hast du Zeit? | ¿___ tiempo? | Tienes / Tiene / Tenes | „du hast“ ist [[tienes]].
        Ich gehe zum Strand. | ___ a la playa. | Voy / Vas / Va | „ich gehe“ ist [[voy]].
        Wir gehen ins Kino. | Vamos ___ cine. | al / a el / a la | [[a]] und [[el]] werden zu [[al]].
        Ich bin dreißig Jahre alt. | ___ treinta años. | Tengo / Soy / Estoy | Das Alter „hat“ man.
        Sie muss arbeiten. | ___ trabajar. | Tiene que / Tiene / Tiene a | „müssen“ ist [[tener que]].
        Wohin gehen sie (alle)? | ¿Adónde ___? | van / vamos / va | „sie gehen“ ist [[van]].
        Wir haben Durst. | ___ sed. | Tenemos / Somos / Tienemos | „wir haben“ ist [[tenemos]], ohne ie.
        Was heißt das? | Tienes que comer. | Du musst essen. / Du hast gegessen. / Du hast Essen. | [[tener que]] ist „müssen“.` },
    { id: "prices", t: 1, extra: true, name: "Was kostet das?", short: "Preise und Einkaufen", sheet: "numbers", purpose: "Fragen, zahlen, fertig.", rule: "Eine Sache [[cuesta]], mehrere [[cuestan]].",
      table: table("", "[[¿Cuánto cuest{V:a} el libro?]] ; Was kostet das Buch?", "[[¿Cuánto cuest{V:an} los libros?]] ; Was kosten die Bücher?", "[[dos euros con cincuenta]] ; 2,50 €", "[[Es muy caro.]] ; Das ist sehr teuer."),
      examples: `El café cuest{V:a} dos euros. = Der Kaffee kostet zwei Euro.
        ¿Cuánto es? = Was macht das zusammen?
        La cuenta, por favor. = Die Rechnung, bitte.`,
      note: "Zwischen Euro und Cent steht [[con]]. 100 ist [[cien]]: [[cien euros]]. Nur vor einer kleineren Zahl heißt es [[ciento]]: [[ciento veinte euros]]. 1000 ist [[mil]], ohne „ein“ davor: [[mil euros]].",
      words: "caro = teuer; barato = billig; la cuenta = Rechnung; el dinero = Geld; el billete = Fahrkarte; pagar = zahlen",
      practice: `Was kostet das Buch? | ¿Cuánto ___ el libro? | cuesta / cuestan / cuestas | Eine Sache: [[cuesta]].
        Was kosten die Bücher? | ¿Cuánto ___ los libros? | cuestan / cuesta / cuestas | Mehrere: [[cuestan]].
        2,50 € | dos euros ___ cincuenta | con / a / en | Zwischen Euro und Cent: [[con]].
        hundert Euro | ___ euros | cien / ciento / cincuenta | Genau 100: [[cien]].
        tausend Euro | ___ euros | mil / un mil / cien | Vor [[mil]] steht kein „ein“.
        Das Buch ist sehr teuer. | El libro es muy ___. | caro / cara / barato | [[el libro]] ist männlich: [[caro]]. [[barato]] ist billig.
        Die Rechnung, bitte. | La ___, por favor. | cuenta / cuesta / dinero | [[la cuenta]] ist die Rechnung, [[cuesta]] „kostet“.
        Was heißt das? | El billete es barato. | Die Fahrkarte ist billig. / Die Fahrkarte ist teuer. / Das Geld ist weg. | [[barato]] ist billig.` },
    { id: "stamm", t: 1, name: "Ich kann, ich will", short: "Verben, die den Stamm ändern", sheet: "verbs", purpose: "Aus [[poder]] wird [[puedo]].", rule: "Bei manchen Verben wird [[o]] zu [[ue]] und [[e]] zu [[ie]], außer bei „wir“ und „ihr“.",
      table: table(" ; [[poder]]|können ; [[querer]]|wollen", "[[yo]] ; [[p{V:ue}do]] ; [[qu{V:ie}ro]]", "[[tú]] ; [[p{V:ue}des]] ; [[qu{V:ie}res]]", "[[él, ella]] ; [[p{V:ue}de]] ; [[qu{V:ie}re]]", "[[nosotros]] ; [[podemos]] ; [[queremos]]", "[[vosotros]] ; [[podéis]] ; [[queréis]]", "[[ellos]] ; [[p{V:ue}den]] ; [[qu{V:ie}ren]]"),
      examples: `No p{V:ue}do dormir. = Ich kann nicht schlafen.
        ¿Qu{V:ie}res un café? = Möchtest du einen Kaffee?
        Queremos comer. = Wir wollen essen.`,
      note: "Bei einigen auf [[-ir]] wird e zu i: [[pedir, pido]] (bitten um, bestellen).",
      forms: table("", "[[duermo]]|[[dormir]] schlafen ; [[vuelvo]]|[[volver]] zurückkommen", "[[pienso]]|[[pensar]] denken ; [[empiezo]]|[[empezar]] anfangen"),
      more: ["Welche Verben das tun, lernst du mit."],
      words: "poder = können; querer = wollen; dormir = schlafen; volver = zurückkommen; pensar = denken; pedir = bestellen; bien = gut",
      practice: `Ich kann essen. | ___ comer. | Puedo / Podo / Puedes | Bei „ich“ wird o zu [[ue]].
        Willst du Wasser? | ¿___ agua? | Quieres / Queres / Quiere | Bei „du“ wird e zu [[ie]].
        Wir können nicht. | No ___. | podemos / puedemos / pueden | Bei „wir“ bleibt der Stamm.
        Sie schläft viel. | ___ mucho. | Duerme / Dorme / Duermo | Bei „sie“ wird o zu [[ue]].
        Wir wollen Brot. | ___ pan. | Queremos / Quieremos / Quieren | Bei „wir“ bleibt der Stamm.
        Wann kommst du zurück? | ¿Cuándo ___? | vuelves / volves / vuelve | Bei „du“ wird o zu [[ue]].
        Ich bestelle einen Kaffee. | ___ un café. | Pido / Pide / Piedo | [[pedir]]: e wird zu [[i]].
        Könnt ihr schlafen? | ¿___ dormir? | Podéis / Puedéis / Pueden | Bei „ihr“ bleibt der Stamm.
        Sie (alle) denken viel. | ___ mucho. | Piensan / Pensan / Piensa | Bei „sie“ wird e zu [[ie]].` },
    { id: "gusta", t: 1, name: "Das gefällt mir", short: "[[me gusta]]", sheet: "gustar", purpose: "Sag, was du magst.", rule: "„Mir gefällt“: [[me gusta]] bei einer Sache oder Tätigkeit, [[me gustan]] bei mehreren Sachen.",
      table: table("", "[[me]]|mir ; [[te]]|dir ; [[le]]|ihm, ihr, Ihnen", "[[nos]]|uns ; [[os]]|euch ; [[les]]|ihnen, Ihnen") + sentence("Me ; V:gusta ; el café", "Me ; V:gustan ; los libros"),
      examples: `Me gust{V:a} leer. = Ich lese gern.
        ¿Te gust{V:an} los perros? = Magst du Hunde?
        A Ana no {V:le} gusta el vino. = Ana mag keinen Wein.`,
      note: "Vor einer Sache steht der Artikel, auch wenn er im Deutschen fehlt: [[Me gusta {m:el} café]].",
      more: ["Die Sache bestimmt die Form, nicht die Person.", "Nennst du die Person, steht [[a]] davor und [[le]] bleibt trotzdem: [[A Ana le gusta]]."],
      words: "perros = Hunde; bailar = tanzen; las flores = Blumen; también = auch; a = (zeigt die Person)",
      practice: `Ich mag Kaffee. | Me ___ el café. | gusta / gustan / gusto | Eine Sache: [[gusta]].
        Ich mag Hunde. | Me ___ los perros. | gustan / gusta / gustas | Mehrere: [[gustan]].
        Magst du Wein? | ¿___ gusta el vino? | Te / Tú / Me | „dir“ ist [[te]].
        Wir tanzen gern. | Nos ___ bailar. | gusta / gustamos / gustan | Eine Tätigkeit: [[gusta]].
        Ana mag Blumen. | A Ana ___ gustan las flores. | le / la / se | „ihr“ ist hier [[le]].
        Meine Freunde mögen Spanien. | A mis amigos ___ gusta España. | les / los / le | „ihnen“ ist [[les]].
        Ich mag Wein. | Me gusta ___. | el vino / vino / al vino | Der Artikel muss dabeistehen.
        Uns gefällt das Hotel. | ___ gusta el hotel. | Nos / Nosotros / Os | „uns“ ist [[nos]].
        Was heißt das? | No le gusta leer. | Er liest nicht gern. / Ich lese nicht gern. / Er kann nicht lesen. | [[le]]: ihm oder ihr.` },
    { id: "mi", t: 1, name: "Mein und dein", short: "[[mi, tu, su]]", sheet: "pronouns", purpose: "Sag, wem etwas gehört.", rule: "[[mi, tu, su]] bekommen nur in der Mehrzahl ein [[-s]]. [[nuestro]] und [[vuestro]] haben auch weibliche Formen.",
      table: table("", "[[mi casa, mis casas]]|mein ; [[nuestr{m:o}, nuestr{f:a}]]|unser", "[[tu casa, tus casas]]|dein ; [[vuestr{m:o}, vuestr{f:a}]]|euer", "[[su casa, sus casas]]|sein, ihr, Ihr ; [[su casa, sus casas]]|ihr, Ihr (mehrere)"),
      examples: `{V:Mi} hermana vive en Madrid. = Meine Schwester wohnt in Madrid.
        ¿Dónde están {V:tus} llaves? = Wo sind deine Schlüssel?
        Es la casa {V:de} Ana. = Das ist Anas Haus.`,
      note: "Die Mehrzahl richtet sich nach der Sache: [[sus libros]] können seine, ihre oder Ihre Bücher sein. Wird es unklar, sagst du [[de él, de ella]]. Ein -s wie in „Anas“ gibt es nicht, dafür steht [[de]].",
      words: "hermana = Schwester; hermano = Bruder; padres = Eltern; perro = Hund",
      practice: `mein Bruder | ___ hermano | mi / mis / me | Einzahl: [[mi]].
        meine Bücher | ___ libros | mis / mi / míos | Mehrzahl: [[mis]].
        sein Haus | ___ casa | su / sus / suya | Einzahl: [[su]].
        ihre Schlüssel (von Ana) | ___ llaves | sus / su / las | Mehrere Schlüssel: [[sus]].
        unser Haus | ___ casa | nuestra / nuestro / nuestras | [[casa]] ist weiblich, Einzahl.
        dein Hund | ___ perro | tu / tus / tú | [[tu]] ohne Akzent ist „dein“, [[tú]] ist „du“.
        Anas Auto | el coche ___ | de Ana / Anas / a Ana | Besitz: [[de]].
        unsere Eltern | ___ padres | nuestros / nuestras / nuestro | [[padres]]: männlich, Mehrzahl.
        Was heißt das? | Es su libro. | Das ist sein Buch. / Das ist mein Buch. / Das sind seine Bücher. | [[su]]: sein, ihr oder Ihr.` },
    { id: "se", t: 1, name: "Ich stehe auf", short: "[[me levanto]]", sheet: "pronouns", purpose: "Der Tagesablauf braucht oft ein „mich“.", rule: "[[me, te, se, nos, os, se]] stehen vor dem Verb.",
      table: styledTable("tight", "", "[[{V:me} levanto]]|ich stehe auf ; [[{V:nos} levantamos]]|wir stehen auf", "[[{V:te} levantas]]|du stehst auf ; [[{V:os} levantáis]]|ihr steht auf", "[[{V:se} levanta]]|er, sie steht auf ; [[{V:se} levantan]]|sie stehen auf"),
      examples: `{V:Me} levanto a las siete. = Ich stehe um sieben auf.
        ¿Cómo {V:te} llamas? = Wie heißt du?
        Ana {V:se} ducha. = Ana duscht sich.`,
      note: "An die Grundform kannst du es anhängen: [[Quiero levantarme]].",
      more: ["Nicht jedes „sich“ gibt es in beiden Sprachen: [[levantarse]] (aufstehen), [[irse]] (weggehen) und [[quedarse]] (bleiben) haben im Deutschen keins."],
      words: "levantarse = aufstehen; llamarse = heißen; ducharse = sich duschen; acostarse, me acuesto = ins Bett gehen; a las siete = um sieben; tarde = spät; temprano = früh",
      practice: `Ich heiße Ana. | ___ Ana. | Me llamo / Llamo me / Me llama | [[me]] vor dem Verb.
        Wie heißt du? | ¿Cómo ___? | te llamas / se llama / llamas te | „dich“ ist [[te]].
        Sie steht früh auf. | ___ temprano. | Se levanta / Le levanta / Levanta se | „sich“ ist [[se]].
        Wir duschen uns. | ___ duchamos. | Nos / Os / Se | „uns“ ist auch hier [[nos]].
        Ich gehe spät ins Bett. | Me ___ tarde. | acuesto / acosto / acuesta | [[acostarse]] ändert den Stamm: [[acuesto]].
        Sie (alle) stehen um sieben auf. | ___ levantan a las siete. | Se / Les / Os | „sich“ ist [[se]], auch bei mehreren.
        Ich will aufstehen. | Quiero ___. | levantarme / me levantar / levantarse | An die Grundform angehängt, passend zu „ich“.
        Wann steht ihr auf? | ¿Cuándo ___ levantáis? | os / se / nos | „euch“ ist [[os]].
        Was heißt das? | Se llama Luis. | Er heißt Luis. / Ich heiße Luis. / Luis ruft an. | [[se llama]]: er oder sie heißt.` },
    { id: "mix2", t: 1, review: ["estar", "serestar", "hay", "tener", "prices", "gusta", "se"] },
    { id: "lo", t: 2, name: "Ich sehe ihn", short: "[[lo, la, los, las]]", sheet: "pronouns", purpose: "Nicht alles zweimal nennen.", rule: "„ihn, sie, es“ heißen [[lo]] und [[la]], in der Mehrzahl [[los]] und [[las]]. Sie stehen vor dem Verb.",
      table: table(" ; m:er ; f:sie", "eins ; [[{m:lo}]]|ihn, es ; [[{f:la}]]|sie@ding", "viele ; [[{m:los}]]|sie@wen ; [[{f:las}]]|sie@wen") + sentence("V:Lo ; compro|ich kaufe ihn"),
      examples: `¿El pan? {m:Lo} compro yo. = Das Brot? Ich kaufe es.
        ¿Ves a Ana? No {f:la} veo. = Siehst du Ana? Ich sehe sie nicht.
        ¿{V:Me} oyes? = Hörst du mich?`,
      note: "Siehst oder suchst du einen bestimmten Menschen, steht [[a]] davor: [[Veo a Ana]], aber [[Veo la casa]]. Nach [[tener]] nicht: [[Tengo un hermano]]. An die Grundform kannst du es anhängen: [[Quiero verlo]].",
      more: ["„mich, dich, uns, euch“ sind [[me, te, nos, os]]."],
      words: "ver, veo = sehen; oír, oyes = hören, du hörst; buscar = suchen; conocer, conozco = kennen",
      practice: `Das Buch? Ich kaufe es. | ¿El libro? ___ compro. | Lo / La / Le | [[el libro]]: [[lo]].
        Die Suppe? Ich esse sie. | ¿La sopa? ___ como. | La / Lo / Las | [[la sopa]]: [[la]].
        Die Schlüssel? Ich suche sie. | ¿Las llaves? ___ busco. | Las / Los / La | [[las llaves]]: [[las]].
        Ich sehe Ana. | Veo ___ Ana. | a / la / en | Vor Menschen steht [[a]].
        Ich sehe das Haus. | Veo ___ casa. | la / a la / a | Vor Dingen steht kein [[a]].
        Siehst du mich? | ¿___ ves? | Me / Mi / Yo | „mich“ ist [[me]].
        Ich kenne ihn nicht. | ___ conozco. | No lo / Lo no / No le lo | [[no]] steht vor [[lo]].
        Ich will es kaufen. (das Auto) | Quiero ___. | comprarlo / comprarla / lo comprar | An die Grundform angehängt.
        Was heißt das? | No los veo. | Ich sehe sie nicht. / Ich sehe ihn nicht. / Sie sehen mich nicht. | [[los]]: mehrere.` },
    { id: "selo", t: 2, name: "Ich gebe es dir", short: "[[te lo]] und [[se lo]]", sheet: "pronouns", purpose: "Wem und was, in zwei kleinen Wörtern.", rule: "Erst wem, dann was: [[te lo doy]]. Aus [[le lo]] und [[les lo]] wird immer [[se lo]], ebenso [[se la, se los, se las]].",
      table: sentence("V:Te|dir ; V:lo|es ; doy|ich gebe", "V:Se|ihm, ihr ; V:lo|es ; doy|ich gebe"),
      examples: `{V:Le} escribo. = Ich schreibe ihm.
        ¿{V:Me lo} das? = Gibst du es mir?
        {V:Se lo} digo a Ana. = Ich sage es Ana.`,
      note: "„ihm, ihr, Ihnen“ ist [[le]], „ihnen“ [[les]]. Die Reihenfolge ist umgekehrt wie in „Ich gebe es dir“. Oft nennt man die Person zusätzlich: [[Le doy el libro {V:a Ana}]].",
      words: "dar, doy, das = geben, ich gebe, du gibst; decir, digo = sagen, ich sage; la verdad = Wahrheit; la carta = Brief",
      practice: `Ich schreibe ihr. | ___ escribo. | Le / La / Lo | Wem? [[le]].
        Ich gebe es dir. (das Buch) | ___ doy. | Te lo / Lo te / Te le | Erst wem, dann was.
        Ich gebe es ihm. (das Buch) | ___ doy. | Se lo / Le lo / Lo le | Aus [[le lo]] wird [[se lo]].
        Gibst du ihn mir? (den Brief, [[la carta]]) | ¿Me ___ das? | la / lo / le | [[la carta]] ist weiblich: [[la]].
        Ich sage dir die Wahrheit. | ___ digo la verdad. | Te / Tú / Se | „dir“ ist [[te]].
        Ich schreibe ihnen (allen). | ___ escribo. | Les / Los / Se | Wem? Mehreren: [[les]].
        Ich sage es ihnen. | ___ digo. | Se lo / Les lo / Lo les | Aus [[les lo]] wird [[se lo]].
        Ich gebe Ana das Brot. | ___ doy el pan a Ana. | Le / La / Lo | [[le]] steht auch, wenn Ana genannt ist.
        Was heißt das? | Nos lo da. | Er gibt es uns. / Wir geben es ihm. / Er gibt uns ihm. | Erst wem ([[nos]]), dann was ([[lo]]).` },
    { id: "time", t: 2, extra: true, name: "Wie spät ist es?", short: "Die Uhrzeit", sheet: "numbers", purpose: "Uhrzeiten sagen und sich verabreden.", rule: "Ein Uhr ist [[es la una]]. Alle anderen stehen in der Mehrzahl: [[son las dos]].",
      table: table("", "[[Es la una.]] ; 1:00", "[[las dos y diez]] ; 2:10", "[[las dos y cuarto]] ; 2:15", "[[las dos {V:y media}]] ; 2:30", "[[las tres {V:menos} cuarto]] ; 2:45"),
      examples: `¿Qué hora es? = Wie spät ist es?
        {V:Son} las cinco y media. = Es ist halb sechs.
        Como {V:a} las dos. = Ich esse um zwei Uhr.`,
      note: "Die Falle: [[las dos y media]] ist zwei und eine halbe, also halb drei. „Um“ heißt [[a]]: [[a la una, a las dos]].",
      more: ["Tageszeiten hängst du an: [[de la mañana]] (morgens), [[de la tarde]] (nachmittags), [[de la noche]] (abends, nachts)."],
      words: "la hora = Stunde, Uhrzeit; el cuarto = Viertel; menos = weniger, minus; la mañana = der Morgen; la tarde = der Nachmittag",
      practice: `Es ist ein Uhr. | ___ la una. | Es / Son / Está | Nur bei eins steht die Einzahl.
        Es ist drei Uhr. | ___ las tres. | Son / Es / Están | Ab zwei Uhr Mehrzahl: [[son]].
        Es ist halb drei. | Son las ___ y media. | dos / tres / doce | Zwei und eine halbe: [[las dos y media]].
        Es ist Viertel nach fünf. | Son las cinco y ___. | cuarto / media / cuatro | [[cuarto]] ist das Viertel, [[cuatro]] ist vier.
        Es ist Viertel vor acht. | Son las ocho ___ cuarto. | menos / y / a | Vor der vollen Stunde: [[menos]].
        um neun Uhr | ___ las nueve | a / en / son | „um“ ist [[a]].
        Wie spät ist es? | ¿Qué ___ es? | hora / tiempo / cuarto | Man fragt nach der Stunde: [[hora]].
        um sechs Uhr nachmittags | a las seis de la ___ | tarde / mañana / media | [[la tarde]] ist der Nachmittag.
        Was heißt das? | Son las diez menos diez. | 9:50 / 10:10 / 10:50 | Zehn weniger zehn Minuten.` },
    { id: "porpara", t: 2, name: "por oder para?", short: "Zweimal „für“", sheet: "prepositions", purpose: "Ziel oder Grund?", rule: "[[para]] zeigt nach vorn: Ziel, Zweck, Empfänger. [[por]] zeigt zurück: Grund, Weg, Tausch.",
      table: table("[[para]] ; [[por]]", "[[para ti]]|für dich ; [[por la lluvia]]|wegen des Regens", "[[para comer]]|um zu essen ; [[por el parque]]|durch den Park", "[[para el lunes]]|für Montag, bis spätestens Montag ; [[por diez euros]]|für zehn Euro"),
      examples: `Es {V:para} ti. = Das ist für dich.
        Gracias {V:por} todo. = Danke für alles.
        Trabajo {V:para} vivir. = Ich arbeite, um zu leben.`,
      note: "[[por]] steht auch bei Tageszeiten: [[por la mañana]] (am Morgen), und in [[por favor]] (bitte), [[por teléfono]] (am Telefon). „für mich, für dich“ ist [[para mí, para ti]].",
      words: "ti = dich, dir (nach para, por, a); gracias = danke; todo = alles; la lluvia = Regen; el parque = Park; pasear = spazieren; el regalo = Geschenk; estudiar = lernen; la mañana = Morgen@tageszeit; pagar = zahlen",
      practice: `Das Geschenk ist für Ana. | El regalo es ___ Ana. | para / por / a | Empfänger: [[para]].
        Danke für das Geschenk. | Gracias ___ el regalo. | por / para / de | Grund des Danks: [[por]].
        Wir spazieren durch den Park. | Paseamos ___ el parque. | por / para / a | Weg: [[por]].
        Ich lerne, um zu arbeiten. | Estudio ___ trabajar. | para / por / a | Zweck: [[para]].
        am Morgen | ___ la mañana | por / para / con | Tageszeit: [[por]].
        Ich zahle zehn Euro für das Buch. | Pago diez euros ___ el libro. | por / para / en | Tausch: [[por]].
        Es ist für dich. | Es para ___. | ti / te / tú | Nach [[para]] steht [[ti]].
        wegen des Regens | ___ la lluvia | por / para / de | Grund: [[por]].
        Das ist für Montag. (bis dahin) | Es ___ el lunes. | para / por / en | Frist: [[para]].` },
    { id: "mix3", t: 2, review: ["stamm", "lo", "selo", "time", "porpara"] },
    { id: "perfecto", t: 3, name: "Heute habe ich gegessen", short: "[[he comido]]", sheet: "tenses", purpose: "Was heute oder bisher geschehen ist.", rule: "[[he, has, ha, hemos, habéis, han]] und dann [[-ado]] oder [[-ido]].",
      table: timeline("s70-120", "Der Zeitraum läuft noch: heute, diese Woche, schon.") + table("", "[[hablar]] ; [[he habl{V:ado}]]|ich habe gesprochen", "[[comer]] ; [[he com{V:ido}]]|ich habe gegessen", "[[vivir]] ; [[he viv{V:ido}]]|ich habe gelebt"),
      examples: `Hoy {V:he comido} carne. = Heute habe ich Fleisch gegessen.
        ¿{V:Has estado} en Madrid? = Warst du schon in Madrid?
        Ana {V:ha llegado}. = Ana ist angekommen.`,
      note: "Immer mit [[haber]], nie mit „sein“, und beide Teile bleiben zusammen.",
      forms: table("", "[[hecho]]|gemacht ; [[visto]]|gesehen ; [[dicho]]|gesagt", "[[escrito]]|geschrieben ; [[puesto]]|gelegt ; [[vuelto]]|zurückgekommen"),
      more: ["In Lateinamerika nimmt man meist die Form der nächsten Station."],
      words: "hoy = heute; ya = schon; llegar = ankommen; hacer, hecho = machen, gemacht; ver, visto = sehen, gesehen; esta semana = diese Woche; leer, leído = lesen, gelesen",
      practice: `Heute habe ich gearbeitet. | Hoy ___. | he trabajado / he trabajido / soy trabajado | [[-ar]] wird zu [[-ado]].
        Hast du schon gegessen? | ¿Ya ___ comido? | has / ha / eres | „du hast“ ist hier [[has]], nicht [[tienes]].
        Ana ist angekommen. | Ana ___ llegado. | ha / es / está | Immer mit [[haber]]: [[ha]].
        Was hast du heute gemacht? | ¿Qué has ___ hoy? | hecho / hacido / haciendo | [[hacer]] wird zu [[hecho]].
        Wir haben viel gelesen. | ___ leído mucho. | Hemos / Habéis / Tenemos | „wir haben“ ist hier [[hemos]].
        Ich habe Ana gesehen. | He ___ a Ana. | visto / veído / vido | [[ver]] wird zu [[visto]].
        Sie (alle) haben Wein getrunken. | Han ___ vino. | bebido / bebado / beben | [[-er]] wird zu [[-ido]].
        Ich habe diese Woche nicht geschlafen. | Esta semana ___ dormido. | no he / he no / no soy | [[no]] steht vor [[he]].
        Was heißt das? | Ya he comido. | Ich habe schon gegessen. / Ich esse gleich. / Er hat schon gegessen. | [[he]] ist „ich habe“, [[ha]] wäre „er hat“.` },
    { id: "indef", t: 3, name: "Gestern", short: "[[hablé, comí]]", sheet: "past", purpose: "Was geschah und abgeschlossen ist.", rule: "Für gestern, letztes Jahr, 2010: [[-é, -aste, -ó]] oder [[-í, -iste, -ió]].",
      table: timeline("p50", "ein Punkt in der Vergangenheit") + table(" ; [[hablar]] ; [[comer, vivir]]", "[[yo]] ; [[habl{V:é}]] ; [[com{V:í}]]", "[[tú]] ; [[habl{V:aste}]] ; [[com{V:iste}]]", "[[él, ella]] ; [[habl{V:ó}]] ; [[com{V:ió}]]", "[[nosotros]] ; [[habl{V:amos}]] ; [[com{V:imos}]]", "[[vosotros]] ; [[habl{V:asteis}]] ; [[com{V:isteis}]]", "[[ellos]] ; [[habl{V:aron}]] ; [[com{V:ieron}]]"),
      examples: `Ayer compr{V:é} pan. = Gestern habe ich Brot gekauft.
        Ana lleg{V:ó} tarde. = Ana kam spät an.
        Viv{V:ieron} en Berlín. = Sie haben in Berlin gelebt.`,
      note: "Der Akzent macht den Unterschied: [[hablo]] (ich spreche), [[habló]] (er sprach). Die Form für „wir“ sieht bei [[-ar]] und [[-ir]] aus wie die Gegenwart.",
      words: "ayer = gestern; el año pasado = letztes Jahr; tarde = spät; salir = ausgehen, hinausgehen",
      practice: `Gestern habe ich gearbeitet. | Ayer ___. | trabajé / trabajo / trabajó | „ich“ endet auf [[-é]].
        Ana kaufte Brot. | Ana ___ pan. | compró / compro / compré | „sie“ endet auf [[-ó]] mit Akzent.
        Was hast du gestern gegessen? | ¿Qué ___ ayer? | comiste / comaste / has comido | [[-er]]: „du“ endet auf [[-iste]], und bei [[ayer]] steht kein [[has]].
        Sie (alle) sprachen viel. | ___ mucho. | Hablaron / Hablan / Hablieron | [[-ar]]: [[-aron]].
        Letztes Jahr lebte er in Madrid. | El año pasado ___ en Madrid. | vivió / vive / vivó | [[-ir]]: „er“ endet auf [[-ió]].
        Ich habe gestern Wein getrunken. | Ayer ___ vino. | bebí / bebé / bebo | [[-er]]: „ich“ endet auf [[-í]].
        Hast du gestern Spanisch gesprochen? | ¿___ español ayer? | Hablaste / Habliste / Hablas | [[-ar]]: [[-aste]].
        Sie (alle) gingen spät hinaus. | ___ tarde. | Salieron / Salen / Salaron | [[-ir]]: [[-ieron]].
        Was heißt das? | Llegó ayer. | Er kam gestern an. / Ich komme gestern an. / Ich kam gestern an. | [[-ó]] mit Akzent: er oder sie.` },
    { id: "fui", t: 3, name: "Ich ging, ich machte", short: "Unregelmäßig: [[fui, hice, tuve]]", sheet: "past", purpose: "Die häufigsten Verben haben einen eigenen Stamm.", rule: "Lern den neuen Stamm. Außer bei [[fui]] sind die Endungen für alle gleich, und nie steht ein Akzent.",
      table: table(" ; [[ser, ir]]|sein, gehen ; [[hacer]]|machen ; [[tener]]|haben", "[[yo]] ; [[{V:fui}]] ; [[hic{V:e}]] ; [[tuv{V:e}]]", "[[tú]] ; [[{V:fuiste}]] ; [[hic{V:iste}]] ; [[tuv{V:iste}]]", "[[él]] ; [[{V:fue}]] ; [[hiz{V:o}]] ; [[tuv{V:o}]]", "[[nosotros]] ; [[{V:fuimos}]] ; [[hic{V:imos}]] ; [[tuv{V:imos}]]", "[[vosotros]] ; [[{V:fuisteis}]] ; [[hic{V:isteis}]] ; [[tuv{V:isteis}]]", "[[ellos]] ; [[{V:fueron}]] ; [[hic{V:ieron}]] ; [[tuv{V:ieron}]]"),
      examples: `Ayer {V:fui} al cine. = Gestern ging ich ins Kino.
        ¿Qué {V:hiciste}? = Was hast du gemacht?
        No {V:tuve} tiempo. = Ich hatte keine Zeit.`,
      note: "[[fui]] ist „ich ging“ und „ich war“. Aber wo du warst, sagt [[estuve]]: [[Estuve en Madrid]].",
      formsHint: "Ebenso mit neuem Stamm:",
      forms: table("", "[[estuve]]|[[estar]] ; [[pude]]|[[poder]] ; [[quise]]|[[querer]]", "[[vine]]|[[venir]] ; [[dije]]|[[decir]] ; [[puse]]|[[poner]] legen"),
      more: ["Nach j fällt das i weg: [[dijeron]]."],
      words: "venir, vine = kommen, ich kam; decir, dije = sagen, ich sagte; poder, pude = können, ich konnte; la fiesta = Party, Fest",
      practice: `Gestern ging ich zum Strand. | Ayer ___ a la playa. | fui / voy / fue | „ich ging“ ist [[fui]].
        Was hat Ana gemacht? | ¿Qué ___ Ana? | hizo / hice / hació | „sie machte“ ist [[hizo]] mit z.
        Wir hatten keine Zeit. | No ___ tiempo. | tuvimos / tenimos / tuvieron | [[tener]] wird zu [[tuv-]].
        Bist du ins Kino gegangen? | ¿___ al cine? | Fuiste / Fue / Vas | „du gingst“ ist [[fuiste]].
        Die Party war gut. | La fiesta ___ buena. | fue / fui / fueron | [[fue]] ist auch „war“.
        Ich konnte nicht schlafen. | No ___ dormir. | pude / podí / puedo | [[poder]] wird zu [[pud-]].
        Er kam gestern. | ___ ayer. | Vino / Vine / Venió | „er kam“ ist [[vino]], „ich kam“ [[vine]].
        Ich sagte nichts. | No ___ nada. | dije / dijo / decí | „ich sagte“ ist [[dije]].
        Sie (alle) gingen nach Madrid. | ___ a Madrid. | Fueron / Fuimos / Iron | „sie gingen“ ist [[fueron]].` },
    { id: "mix4", t: 3, review: ["mi", "perfecto", "indef", "fui"] },
    { id: "imperf", t: 3, name: "Früher war es so", short: "[[hablaba, comía]]", sheet: "past", purpose: "Wie es war, was man immer tat.", rule: "[[-aba]] bei Verben auf [[-ar]], [[-ía]] bei den anderen.",
      table: timeline("w20-90", "Hintergrund, Gewohnheit, Beschreibung") + table(" ; [[hablar]] ; [[comer, vivir]]", "[[yo]] ; [[habl{V:aba}]] ; [[com{V:ía}]]", "[[tú]] ; [[habl{V:abas}]] ; [[com{V:ías}]]", "[[él, ella]] ; [[habl{V:aba}]] ; [[com{V:ía}]]", "[[nosotros]] ; [[habl{V:ábamos}]] ; [[com{V:íamos}]]", "[[vosotros]] ; [[habl{V:abais}]] ; [[com{V:íais}]]", "[[ellos]] ; [[habl{V:aban}]] ; [[com{V:ían}]]"),
      examples: `Antes viv{V:ía} en Berlín. = Früher wohnte ich in Berlin.
        {V:Era} joven. = Er war jung.
        Siempre com{V:íamos} aquí. = Wir aßen immer hier.`,
      note: "Nur drei Verben sind unregelmäßig: [[ser, era; ir, iba; ver, veía]]. „ich“ und „er“ sehen gleich aus.",
      words: "antes = früher; siempre = immer; de niño = als Kind; todos los días = jeden Tag; jugar = spielen; había = es gab",
      practice: `Früher arbeitete ich hier. | Antes ___ aquí. | trabajaba / trabajía / trabajo | [[-ar]] wird zu [[-aba]].
        Als Kind aß ich kein Fleisch. | De niño no ___ carne. | comía / comaba / como | [[-er]] wird zu [[-ía]].
        Das Haus war groß. | La casa ___ grande. | era / iba / es | [[ser]] wird zu [[era]].
        Früher spielten wir jeden Tag. | Antes ___ todos los días. | jugábamos / jugamos / juguíamos | [[-ar]]: [[-ábamos]].
        Wohin gingst du immer? | ¿Adónde ___ siempre? | ibas / eras / vías | [[ir]] wird zu [[iba]].
        Sie (alle) lebten in Madrid. | Antes ___ en Madrid. | vivían / vivaban / viven | [[-ir]]: [[-ían]].
        Es gab viele Leute. | ___ mucha gente. | Había / Habían / Hay | „es gab“ ist [[había]], immer Einzahl.
        Ana war müde. | Ana ___ cansada. | estaba / estía / está | [[estar]] wird zu [[estaba]].
        Was heißt das? | Siempre leía. | Er las immer. / Er las einmal. / Er liest immer. | [[-ía]] zeigt hier eine Gewohnheit von früher.` },
    { id: "zweiverg", t: 3, name: "Es regnete, da kam Ana", short: "Welche Vergangenheit?", sheet: "past", purpose: "Zwei Zeiten, die zusammen erzählen.", rule: "Der Hintergrund steht in der [[-aba, -ía]]-Form. Was dann passiert, in der [[-é, -ó]]-Form.",
      table: timeline("w20-100 p60", "[[Llovía cuando llegó Ana.]] Es regnete, als Ana ankam.") + table("[[hablaba]] ; [[habló]]", "wie es war ; was geschah", "immer, oft, früher ; einmal, plötzlich, gestern", "kein Ende genannt ; abgeschlossen"),
      examples: `{V:Dormía} cuando {V:llamaste}. = Ich schlief, als du anriefst.
        {V:Era} tarde y {V:hacía} frío. = Es war spät und kalt.
        De repente {V:entró} un perro. = Plötzlich kam ein Hund herein.`,
      note: "Frag dich: Könnte man „und dann“ davorsetzen? Dann [[habló]]. Ist es nur das Bild dahinter? Dann [[hablaba]].",
      words: "llover, llovía = regnen, es regnete; cuando = als, wenn; llamar = anrufen; de repente = plötzlich; entrar = hereinkommen; hacía frío = es war kalt; leer, leía = lesen",
      practice: `Ich las, als plötzlich Ana ankam. | Leía cuando de repente ___ Ana. | llegó / llegaba / llega | Das plötzliche Ereignis: [[llegó]].
        Ich schlief, als du anriefst. | ___ cuando llamaste. | Dormía / Dormí / Duermo | Der Hintergrund: [[dormía]].
        Früher wohnten wir hier. | Antes ___ aquí. | vivíamos / vivimos / vivieron | [[antes]]: wie es war.
        Gestern kaufte ich ein Buch. | Ayer ___ un libro. | compré / compraba / compro | Einmal und fertig.
        Plötzlich kam Ana herein. | De repente ___ Ana. | entró / entraba / entra | [[de repente]]: Ereignis.
        Es war spät. | ___ tarde. | Era / Estaba / Es | Die Uhrzeit ist Hintergrund: [[era]].
        Als Kind spielte er jeden Tag. | De niño ___ todos los días. | jugaba / jugó / juega | Gewohnheit: [[-aba]].
        Es regnete, als wir hinausgingen. | Llovía cuando ___. | salimos / salieron / salen | Das Ereignis, „wir“: [[salimos]].
        Was heißt das? | Cuando llegué, comían. | Als ich ankam, aßen sie gerade. / Als ich ankam, aßen sie alles auf. / Wenn ich ankomme, essen sie. | [[comían]] war schon im Gange.` },
    { id: "mix5", t: 3, review: ["indef", "fui", "imperf", "zweiverg"] },
    { id: "futuro", t: 4, name: "Morgen", short: "[[voy a hablar]]", sheet: "tenses", purpose: "Pläne machen.", rule: "[[voy a]] und die Grundform. Das reicht fast immer.",
      table: sentence("V:Voy a|ich werde ; comer|essen", "V:Vamos a|wir werden ; comer") + timeline("p160"),
      examples: `Mañana {V:voy a} trabajar. = Morgen werde ich arbeiten.
        ¿Qué {V:vas a} hacer? = Was wirst du machen?
        Te {V:llamaré} mañana. = Ich werde dich morgen anrufen.`,
      note: "Die eigene Zukunftsform hängt Endungen an die ganze Grundform: [[hablaré, hablarás, hablará, hablaremos, hablaréis, hablarán]].",
      formsHint: "Einige sind verkürzt:",
      forms: table("", "[[tendré]]|[[tener]] ; [[haré]]|[[hacer]] ; [[podré]]|[[poder]]", "[[diré]]|[[decir]] ; [[vendré]]|[[venir]] ; [[saldré]]|[[salir]]"),
      more: ["Man hört sie bei Versprechen und Vermutungen: [[¿Dónde estará?]] (Wo er wohl ist?)"],
      words: "mañana = morgen; hacer = machen; la semana próxima = nächste Woche; llover = regnen; contigo = mit dir",
      practice: `Ich werde essen. | ___ comer. | Voy a / Voy / Vas a | [[a]] gehört dazu.
        Was wirst du morgen machen? | ¿Qué ___ hacer mañana? | vas a / vas / va a | „du“: [[vas a]].
        Wir werden viel schlafen. | Vamos a ___ mucho. | dormir / dormimos / durmiendo | Nach [[a]] steht die Grundform.
        Es wird regnen. | ___ llover. | Va a / Voy a / Está | „es wird“: [[va a]].
        Ana wird morgen kommen. | Ana va ___ mañana. | a venir / venir / a viene | [[a]] und die Grundform.
        Sie (alle) werden nicht arbeiten. | No ___ trabajar. | van a / vamos a / van | „sie“: [[van a]].
        Ich werde mit dir sprechen. (ein Wort) | ___ contigo. | Hablaré / Hablará / Hablé | [[-é]] an die ganze Grundform.
        Werdet ihr ein Auto kaufen? | ¿___ comprar un coche? | Vais a / Van a / Vas a | „ihr“: [[vais a]].
        Was heißt das? | Voy a leer. | Ich werde lesen. / Ich lese gerade. / Ich habe gelesen. | [[voy a]] und Grundform: Zukunft.` },
    { id: "mas", t: 4, name: "Größer als", short: "[[más que, el más]]", sheet: "adjectives", purpose: "Vergleiche Dinge und Menschen.", rule: "[[más … que]] ist „mehr als“, [[menos … que]] „weniger als“, [[tan … como]] „so … wie“.",
      table: sentence("más ; caro ; V:que|teurer als", "tan ; caro ; V:como|so teuer wie", "el más ; caro|der teuerste") + table("", "[[bueno]]|gut@adjektiv ; [[{V:mejor}]]|besser", "[[malo]]|schlecht ; [[{V:peor}]]|schlechter", "[[mayor]]|älter ; [[menor]]|jünger"),
      examples: `Ana es {V:más} alta {V:que} yo. = Ana ist größer als ich.
        Este vino es {V:mejor}. = Dieser Wein ist besser.
        Es {V:la} casa {V:más} cara. = Es ist das teuerste Haus.`,
      note: "„Der teuerste“ ist einfach [[el más caro]], mit Artikel. Vor Zahlen steht [[de]]: [[más de diez]] (mehr als zehn). [[muy]] ist „sehr“, [[mucho]] ist „viel“: [[muy caro, mucho pan]].",
      words: "más = mehr; menos = weniger; tan = so; este, esta = dieser, diese; barato = billig; muy = sehr; malo = schlecht",
      practice: `Das Haus ist teurer als das Auto. | La casa es ___ cara que el coche. | más / muy / tan | „teurer“ ist [[más caro]].
        Ana ist größer als Luis. | Ana es más alta ___ Luis. | que / como / de | „als“ ist [[que]].
        Ich bin so groß wie du. | Soy ___ alto como tú. | tan / más / muy | „so … wie“: [[tan … como]].
        Dieser Wein ist besser. | Este vino es ___. | mejor / bueno más / más mejor | [[bueno]] wird zu [[mejor]].
        das billigste Hotel | el hotel más ___ | barato / barata / baratos | [[hotel]] ist männlich, Einzahl.
        Die Suppe ist schlechter. | La sopa es ___. | peor / peora / más mal | [[peor]] hat nur eine Form.
        Es ist weniger teuer. | Es ___ caro. | menos / más / tan | „weniger“ ist [[menos]].
        Er isst mehr als ich. | Come más ___ yo. | que / como / de | „als“ ist [[que]].
        sehr teuer | ___ caro | muy / mucho / más | Vor Adjektiven steht [[muy]].` },
    { id: "imperativo", t: 4, name: "Komm! Sag!", short: "Auffordern", sheet: "commands", purpose: "Bitten, Tipps und Wegbeschreibungen.", rule: "Zu „du“: nimm die Form von „er“. [[¡Habla! ¡Come!]] Mit Nein wechselt der Vokal: [[¡No hables! ¡No comas!]]",
      table: table(" ; ja ; nein", "[[hablar]] ; [[¡habl{V:a}!]] ; [[¡no habl{V:es}!]]", "[[comer]] ; [[¡com{V:e}!]] ; [[¡no com{V:as}!]]", "[[venir]] ; [[¡ven!]] ; [[¡no veng{V:as}!]]", "[[hacer]] ; [[¡haz!]] ; [[¡no hag{V:as}!]]"),
      examples: `¡{V:Mira}! = Schau!
        {V:Dime} la verdad. = Sag mir die Wahrheit.
        ¡No {V:corras}! = Renn nicht!`,
      note: "[[me, lo]] hängen hinten dran: [[dímelo]] (sag es mir). Mit Nein stehen sie davor: [[No me lo digas]]. Zu „Sie“: [[hable, coma]].",
      forms: table("", "[[ven]]|komm ; [[haz]]|mach ; [[di]]|sag ; [[pon]]|leg", "[[sal]]|geh raus ; [[ten]]|hab, nimm ; [[ve]]|geh ; [[sé]]|sei"),
      words: "mirar = schauen; correr = rennen; esperar = warten; abrir = öffnen; la puerta = Tür; decir, di = sagen, sag",
      practice: `Sprich! (zu dir) | ¡___! | Habla / Hablas / Hables | Wie „er spricht“: [[habla]].
        Iss! (zu dir) | ¡___! | Come / Comes / Comas | Wie „er isst“: [[come]].
        Sprich nicht! | ¡No ___! | hables / habla / hablas | Mit Nein: [[-ar]] bekommt [[-es]].
        Iss nicht! | ¡No ___! | comas / come / comes | Mit Nein: [[-er]] bekommt [[-as]].
        Komm! | ¡___! | Ven / Viene / Vengas | Kurzform: [[ven]].
        Mach es! | ¡___! | Hazlo / Lo haz / Haces lo | [[haz]] und [[lo]] hinten dran.
        Sag mir die Wahrheit! | ¡___ la verdad! | Dime / Me di / Dices | [[di]] und [[me]] hinten dran.
        Warte nicht! | ¡No ___! | esperes / espera / esperas | [[esperar]] ist ein Verb auf [[-ar]]: [[-es]].
        Öffne die Tür! | ¡___ la puerta! | Abre / Abres / Abras | Wie „er öffnet“: [[abre]].` },
    { id: "mix6", t: 4, review: ["numbers", "futuro", "mas", "imperativo"] },
    { id: "subj", t: 4, name: "Ich will, dass du kommst", short: "Der Konjunktiv", sheet: "subjunctive", purpose: "Nach Wünschen steht eine andere Form.", rule: "Nach [[quiero que, espero que, es importante que]] tauscht das Verb den Vokal: [[-ar]] bekommt [[e]], [[-er]] und [[-ir]] bekommen [[a]].",
      table: table("er tut es ; ich will, dass er es tut", "[[habl{V:a}]] ; [[quiero que habl{V:e}]]", "[[com{V:e}]] ; [[quiero que com{V:a}]]", "[[viene]] ; [[quiero que veng{V:a}]]", "[[hace]] ; [[quiero que hag{V:a}]]"),
      examples: `Quiero que {V:vengas}. = Ich will, dass du kommst.
        Espero que {V:estés} bien. = Ich hoffe, dass es dir gut geht.
        Ojalá {V:haga} sol. = Hoffentlich scheint die Sonne.`,
      note: "Nach [[creo que]] (ich glaube) steht die normale Form, nach [[no creo que]] der Konjunktiv. Geht es um dieselbe Person, nimmst du die Grundform: [[Quiero comer]] (ich will essen).",
      formsHint: "Oben eigene Formen, darunter der Stamm der Ich-Form:",
      forms: table("", "[[sea]]|[[ser]] ; [[esté]]|[[estar]] ; [[vaya]]|[[ir]]", "[[tenga]]|[[tengo]] ; [[haga]]|[[hago]] ; [[venga]]|[[vengo]]"),
      words: "esperar que = hoffen, dass; ojalá = hoffentlich; creer = glauben; es importante = es ist wichtig; hacer sol = sonnig sein; venir, vengas = kommen, (dass) du kommst",
      practice: `Ich will, dass du sprichst. | Quiero que ___. | hables / hablas / habla | [[-ar]] bekommt [[e]].
        Ich will, dass du isst. | Quiero que ___. | comas / comes / come | [[-er]] bekommt [[a]].
        Ich will essen. | Quiero ___. | comer / que coma / como | Dieselbe Person: Grundform.
        Ich hoffe, dass Ana kommt. | Espero que Ana ___. | venga / viene / viena | Stamm von [[vengo]]: [[venga]].
        Ich glaube, dass er zu Hause ist. | Creo que ___ en casa. | está / esté / estar | Nach [[creo que]] die normale Form.
        Ich glaube nicht, dass er zu Hause ist. | No creo que ___ en casa. | esté / está / es | Nach [[no creo que]] der Konjunktiv.
        Es ist wichtig, dass du viel liest. | Es importante que ___ mucho. | leas / lees / leer | [[-er]] bekommt [[a]].
        Hoffentlich hat er Zeit. | Ojalá ___ tiempo. | tenga / tiene / tener | Stamm von [[tengo]]: [[tenga]].
        Was heißt das? | Quiero que lo haga. | Ich will, dass er es macht. / Ich will es machen. / Ich mache es, weil ich will. | [[haga]] ist jemand anderes.` },
    { id: "si", t: 4, name: "Wenn ich Zeit hätte", short: "[[si]] und [[-ría]]", sheet: "sentences", purpose: "Möglich oder nur gedacht?", rule: "Möglich: [[si]] und Gegenwart. Nur gedacht: [[si tuviera]] und [[-ría]].",
      table: table("wenn … ; dann …", "[[Si tengo tiempo,]]|möglich ; [[voy.]]|gehe ich", "[[Si {V:tuviera} tiempo,]]|nur gedacht ; [[i{V:ría}.]]|würde ich gehen"),
      examples: `Si llueve, me quedo aquí. = Wenn es regnet, bleibe ich hier.
        Me {V:gustaría} ir. = Ich würde gern gehen.
        Si {V:fuera} rico, no {V:trabajaría}. = Wenn ich reich wäre, würde ich nicht arbeiten.`,
      note: "[[-ría]] hängt an der ganzen Grundform: [[hablaría, comería]].",
      formsHint: "Einige sind verkürzt:",
      forms: table("", "[[podría]]|[[poder]] ; [[tendría]]|[[tener]] ; [[haría]]|[[hacer]]"),
      more: ["Die gedachte Form kommt von „sie taten es“: [[tuvieron, tuviera; fueron, fuera; hablaron, hablara]].", "Nach [[si]] steht nie [[-ría]].", "[[si]] heißt „falls“. Für „immer wenn“ und „sobald“ nimmst du [[cuando]]."],
      words: "si = wenn, falls; quedarse, me quedo = bleiben; rico = reich; dinero = Geld",
      practice: `Wenn ich Zeit habe, gehe ich. | Si ___ tiempo, voy. | tengo / tendré / tendría | Möglich: Gegenwart.
        Wenn ich Zeit hätte, würde ich gehen. | Si ___ tiempo, iría. | tuviera / tendría / tengo | Nur gedacht: [[tuviera]].
        Wenn ich Geld hätte, würde ich ein Haus kaufen. | Si tuviera dinero, ___ una casa. | compraría / compro / comprara | Im anderen Teil: [[-ría]].
        Ich würde gern nach Madrid gehen. | Me ___ ir a Madrid. | gustaría / gusta / gusto | „würde gern“: [[me gustaría]].
        Wenn es regnet, bleiben wir hier. | ___ llueve, nos quedamos aquí. | Si / Sí / Que | „falls“ ist [[si]], ohne Akzent.
        Wenn ich reich wäre … | Si ___ rico … | fuera / sería / soy | Nur gedacht: [[fuera]].
        Ich würde nicht arbeiten. | No ___. | trabajaría / trabajara / trabajaré | „würde“: [[-ría]].
        Könntest du die Tür öffnen? | ¿___ abrir la puerta? | Podrías / Puedo / Podré | Höflich: [[podrías]].
        Was heißt das? | Lo haría. | Ich würde es machen. / Ich habe es gemacht. / Ich machte es immer. | [[-ría]] an der Grundform: würde.` },
    { id: "mix7", t: 4, review: ["time", "mas", "subj", "si"] },
  ].map(station),
  // verb, stem (empty = highlight nothing), then six forms per tense in the order of the tense buttons. Compared with verbecc
  forms: [
    ["hablar", "habl", "hablo hablas habla hablamos habláis hablan", "hablé hablaste habló hablamos hablasteis hablaron", "hablaba hablabas hablaba hablábamos hablabais hablaban", "hablaré hablarás hablará hablaremos hablaréis hablarán", "hablaría hablarías hablaría hablaríamos hablaríais hablarían", "hable hables hable hablemos habléis hablen"],
    ["comer", "com", "como comes come comemos coméis comen", "comí comiste comió comimos comisteis comieron", "comía comías comía comíamos comíais comían", "comeré comerás comerá comeremos comeréis comerán", "comería comerías comería comeríamos comeríais comerían", "coma comas coma comamos comáis coman"],
    ["vivir", "viv", "vivo vives vive vivimos vivís viven", "viví viviste vivió vivimos vivisteis vivieron", "vivía vivías vivía vivíamos vivíais vivían", "viviré vivirás vivirá viviremos viviréis vivirán", "viviría vivirías viviría viviríamos viviríais vivirían", "viva vivas viva vivamos viváis vivan"],
    ["ser", "", "soy eres es somos sois son", "fui fuiste fue fuimos fuisteis fueron", "era eras era éramos erais eran", "seré serás será seremos seréis serán", "sería serías sería seríamos seríais serían", "sea seas sea seamos seáis sean"],
    ["estar", "", "estoy estás está estamos estáis están", "estuve estuviste estuvo estuvimos estuvisteis estuvieron", "estaba estabas estaba estábamos estabais estaban", "estaré estarás estará estaremos estaréis estarán", "estaría estarías estaría estaríamos estaríais estarían", "esté estés esté estemos estéis estén"],
    ["ir", "", "voy vas va vamos vais van", "fui fuiste fue fuimos fuisteis fueron", "iba ibas iba íbamos ibais iban", "iré irás irá iremos iréis irán", "iría irías iría iríamos iríais irían", "vaya vayas vaya vayamos vayáis vayan"],
    ["tener", "", "tengo tienes tiene tenemos tenéis tienen", "tuve tuviste tuvo tuvimos tuvisteis tuvieron", "tenía tenías tenía teníamos teníais tenían", "tendré tendrás tendrá tendremos tendréis tendrán", "tendría tendrías tendría tendríamos tendríais tendrían", "tenga tengas tenga tengamos tengáis tengan"],
    ["hacer", "", "hago haces hace hacemos hacéis hacen", "hice hiciste hizo hicimos hicisteis hicieron", "hacía hacías hacía hacíamos hacíais hacían", "haré harás hará haremos haréis harán", "haría harías haría haríamos haríais harían", "haga hagas haga hagamos hagáis hagan"],
    ["poder", "", "puedo puedes puede podemos podéis pueden", "pude pudiste pudo pudimos pudisteis pudieron", "podía podías podía podíamos podíais podían", "podré podrás podrá podremos podréis podrán", "podría podrías podría podríamos podríais podrían", "pueda puedas pueda podamos podáis puedan"],
    ["querer", "", "quiero quieres quiere queremos queréis quieren", "quise quisiste quiso quisimos quisisteis quisieron", "quería querías quería queríamos queríais querían", "querré querrás querrá querremos querréis querrán", "querría querrías querría querríamos querríais querrían", "quiera quieras quiera queramos queráis quieran"],
    ["decir", "", "digo dices dice decimos decís dicen", "dije dijiste dijo dijimos dijisteis dijeron", "decía decías decía decíamos decíais decían", "diré dirás dirá diremos diréis dirán", "diría dirías diría diríamos diríais dirían", "diga digas diga digamos digáis digan"],
    ["venir", "", "vengo vienes viene venimos venís vienen", "vine viniste vino vinimos vinisteis vinieron", "venía venías venía veníamos veníais venían", "vendré vendrás vendrá vendremos vendréis vendrán", "vendría vendrías vendría vendríamos vendríais vendrían", "venga vengas venga vengamos vengáis vengan"],
  ],
  falseFriends: ["[[largo]] ; lang ; groß", "[[éxito]] ; Erfolg ; Exitus", "[[gimnasio]] ; Fitnessstudio ; Gymnasium", "[[carta]] ; Brief, Speisekarte ; Landkarte", "[[mantel]] ; Tischdecke ; Mantel", "[[tarde]] ; spät, Nachmittag ; zart", "[[bombero]] ; Feuerwehrmann ; Bombe", "[[regalo]] ; Geschenk ; Regal"],
  literal: ["[[Soy veinte años.]] ; [[{V:Tengo} veinte años.]]", "[[Soy en casa.]] ; [[{V:Estoy} en casa.]]", "[[Me gusta café.]] ; [[Me gusta {V:el} café.]]", "[[un otro café]] ; [[{V:otro} café]]", "[[Veo Ana.]] ; [[Veo {V:a} Ana.]]", "[[Yo gusto el vino.]] ; [[{V:Me gusta} el vino.]]", "[[muy gente]] ; [[{V:mucha} gente]]", "[[con el tren]] ; [[{V:en} tren]]", "[[para yo]] ; [[para {V:mí}]]"],
  // forms for the tenses sheet: Spanish with yo, then German
  tenseVerbs: [
    ["hablar", "hablo", "hablando", "hablado", "hablé", "hablaba", "hablaré", "sprechen", "ich spreche", "ich habe gesprochen", "ich sprach", "ich werde sprechen"],
    ["comer", "como", "comiendo", "comido", "comí", "comía", "comeré", "essen", "ich esse", "ich habe gegessen", "ich aß", "ich werde essen"],
    ["ir", "voy", "yendo", "ido", "fui", "iba", "iré", "gehen", "ich gehe", "ich bin gegangen", "ich ging", "ich werde gehen"],
  ],
  sheets: ({ G, A, sheet, chips, hint, sentences, list, grid, byPerson, text, foreign, timeline, table, styledTable, sentence, change, lines, pair, verbs, listen }) => {
    const h = t => `<h2>${t}</h2>`, wordList = s => list(...lines(s).map(pair)), sentenceList = s => sentences(...lines(s).map(pair)), t = (...x) => text(x.join(""));
    const tense = (name, when, drawing, sentence, de) => `<div class="case"><i class="A"></i><div><h3>${name}</h3><p>${when}</p>${text(timeline(drawing))}<p class="sample">${foreign(sentence)}</p><p class="quiet">${de}</p></div></div>`;
    const soundTable = s => `<table class="words">${verbs(s).map(([w, l, d]) => `<tr><td>${foreign(w)}<small>${d}</small></td><td><b>${l}</b></td><td>${listen(w)}</td></tr>`).join("")}</table>`;
    return {
      verbs: ["Verbtabellen", () => { const [v, stem, ...z] = G.forms[A.verb], f = z[A.tense]; return sheet(h("Such dir ein Verb und eine Zeit aus"), chips("verb", G.forms.map(x => `[[${x[0]}]]`)), chips("tense", ["Gegenwart", "einmal, gestern", "früher, immer", "Zukunft", "würde", "Konjunktiv"]), byPerson(stem ? six(stem, f) : f.split(" ")))
        + sheet(h("Die Endungen der Gegenwart"), t(styledTable("tight", " ; [[-ar]] ; [[-er]] ; [[-ir]]", ..."yo ; -o ; -o ; -o\ntú ; -as ; -es ; -es\nél, ella, usted ; -a ; -e ; -e\nnosotros ; -amos ; -emos ; -imos\nvosotros ; -áis ; -éis ; -ís\nellos, ustedes ; -an ; -en ; -en".split("\n").map(z => z.split(" ; ").map((x, i) => i ? `[[{V:${x}}]]` : `[[${x}]]`).join(" ; ")))))
        + sheet(h("Der Stamm ändert sich"), t(table("", "e wird ie ; [[pensar, p{V:ie}nso]]|denken", "o wird ue ; [[dormir, d{V:ue}rmo]]|schlafen", "e wird i ; [[pedir, p{V:i}do]]|bitten, bestellen", "u wird ue ; [[jugar, j{V:ue}go]]|spielen")), hint("Nur dort, wo die Betonung auf dem Stamm liegt, also nicht bei „wir“ und „ihr“."), wordList(`cerrar, cierro = schließen
          empezar, empiezo = anfangen
          entender, entiendo = verstehen
          perder, pierdo = verlieren
          sentir, siento = fühlen
          contar, cuento = zählen, erzählen
          encontrar, encuentro = finden
          costar, cuesta = kosten
          repetir, repito = wiederholen
          servir, sirvo = dienen, servieren
          vestirse, me visto = sich anziehen`))
        + sheet(h("Nur „ich“ ist anders"), wordList(`hacer, hago = machen
          poner, pongo = legen, stellen
          salir, salgo = ausgehen, hinausgehen
          traer, traigo = mitbringen
          saber, sé = wissen, können
          conocer, conozco = kennen
          ver, veo = sehen
          dar, doy = geben`), hint("[[saber]] ist wissen und etwas gelernt haben: [[Sé nadar]] (ich kann schwimmen). [[conocer]] ist Menschen und Orte kennen. [[poder]] ist können, weil es möglich oder erlaubt ist.")); }],
      tenses: ["Die Zeiten", () => { const [g, pr, ger, part, ind, imp, fut, , d1, d2, d3, d4] = G.tenseVerbs[A.tenseVerb]; return sheet(h("Alle Zeiten an einem Verb"), chips("tenseVerb", G.tenseVerbs.map(v => v[7])),
        tense("Gegenwart", "Jetzt, immer oder schon länger", "d20-180", `{V:${pr}}`, d1),
        tense("Verlaufsform", "Gerade in diesem Moment", "w90-150", `{V:estoy ${ger}}`, `${d1} gerade`),
        tense("Perfekt", "Heute, diese Woche, schon einmal", "s70-120", `{V:he ${part}}`, d2),
        tense("Einfache Vergangenheit", "Einmal, abgeschlossen: gestern, 2010", "p50", `{V:${ind}}`, d3),
        tense("Imperfekt", "Wie es war, was man immer tat", "w20-90", `{V:${imp}}`, `${d3} (früher, immer)`),
        tense("Vorvergangenheit", "War schon vor etwas anderem vorbei", "p30 p75", `{V:había ${part}}`, d2.replace("ich habe", "ich hatte").replace("ich bin", "ich war")),
        tense("Nahe Zukunft", "Pläne, das Übliche beim Sprechen", "p160", `{V:voy a ${g}}`, d4),
        tense("Zukunft", "Versprechen, Vermutung, geschriebene Sprache", "p160", `{V:${fut}}`, d4 + "@will"))
        + sheet(h("Welche Zeit? Die Signalwörter"), wordList(`ahora = jetzt: Verlaufsform oder Gegenwart
          hoy, esta semana, ya = heute, diese Woche, schon: Perfekt
          ayer, el año pasado, en 2010 = gestern, letztes Jahr, 2010: einfache Vergangenheit
          antes, siempre, de niño = früher, immer, als Kind: Imperfekt
          mañana, la semana próxima = morgen, nächste Woche: Zukunft`), hint("Das gilt, wenn du von Vergangenem erzählst. [[Hoy es lunes]] und [[Siempre como aquí]] bleiben Gegenwart.", "In großen Teilen Lateinamerikas nimmt man auch bei „heute“ meist die einfache Vergangenheit: [[Hoy comí carne]]."))
        + sheet(h("Seit, gerade, wieder"), sentenceList(`{V:Desde hace} dos años vivo aquí. = Ich wohne seit zwei Jahren hier.
          {V:Llevo} dos años aquí. = Ich bin seit zwei Jahren hier.
          {V:Acabo de} comer. = Ich habe gerade gegessen.
          {V:Vuelvo a} llamar. = Ich rufe noch einmal an.
          {V:Sigo} leyendo. = Ich lese weiter.`), hint("Dauert etwas noch an, steht wie im Deutschen die Gegenwart.")); }],
      serestar: ["ser, estar, hay", () => sheet(h("Gegenwart"), t(styledTable("tight", " ; [[ser]] ; [[estar]]", ..."yo ; soy ; estoy\ntú ; eres ; estás\nél, ella, usted ; es ; está\nnosotros ; somos ; estamos\nvosotros ; sois ; estáis\nellos, ustedes ; son ; están".split("\n").map(z => z.split(" ; ").map(x => `[[${x}]]`).join(" ; ")))))
        + sheet(h("Wofür ser?"), sentenceList(`Soy Ana. = Ich bin Ana. (Name)
          Es médico. = Er ist Arzt. (Beruf)
          Somos de Berlín. = Wir sind aus Berlin. (Herkunft)
          Es alto y simpático. = Er ist groß und nett. (Eigenschaft)
          Son las tres. = Es ist drei Uhr. (Uhrzeit)
          La mesa es de madera. = Der Tisch ist aus Holz. (Material)
          La fiesta es en mi casa. = Die Party ist bei mir. (Ereignis)`))
        + sheet(h("Wofür estar?"), sentenceList(`Está en Madrid. = Er ist in Madrid. (Ort)
          Estoy cansado. = Ich bin müde. (Zustand)
          La puerta está abierta. = Die Tür ist offen. (Ergebnis)
          Está casada. = Sie ist verheiratet. (Ergebnis)
          Está lloviendo. = Es regnet gerade. (im Gange)
          ¡Qué guapa estás! = Du siehst heute aber hübsch aus! (jetzt gerade)`), hint("Ein Ding oder Mensch an einem Ort: [[estar]]. Ein Ereignis, das dort stattfindet: [[ser]]."))
        + sheet(h("Zwei Verben, zwei Bedeutungen"), t(table("[[ser]] ; [[estar]]", "[[es listo]]|er ist klug ; [[está listo]]|er ist fertig", "[[es aburrido]]|er ist langweilig ; [[está aburrido]]|ihm ist langweilig", "[[es malo]]|er ist böse, schlecht ; [[está malo]]|er ist krank", "[[es rico]]|er ist reich ; [[está rico]]|es schmeckt gut", "[[es verde]]|es ist grün ; [[está verde]]|es ist unreif")))
        + sheet(h("Es gibt"), t(table("[[hay]]|ob es das gibt ; [[estar]]|wo es ist", "[[Hay {V:una} mesa.]]|Es gibt einen Tisch. ; [[{V:La} mesa está aquí.]]|Der Tisch ist hier.", "[[Hay dos libros.]] ; [[{V:Mis} libros están aquí.]]", "[[Había mucha gente.]]|Es waren viele Leute da. ; [[Ana estaba allí.]]|Ana war dort.")), hint("[[hay]] und [[había]] bleiben immer in der Einzahl.", "[[hay que]] heißt „man muss“: [[Hay que esperar]]."))],
      past: ["Vergangenheit", () => sheet(h("Punkt oder Hintergrund?"), t(timeline("p50", "[[Ayer llegué tarde.]] Gestern kam ich spät an."), timeline("w20-90", "[[Siempre llegaba tarde.]] Ich kam immer spät."), timeline("w20-100 p60", "[[Dormía cuando llegaste.]] Ich schlief, als du kamst.")))
        + sheet(h("Die Endungen"), t(styledTable("tight", "[[-ar]] ; einmal ; früher@spalte", ..."yo ; -é ; -aba\ntú ; -aste ; -abas\nél, ella ; -ó ; -aba\nnosotros ; -amos ; -ábamos\nvosotros ; -asteis ; -abais\nellos ; -aron ; -aban".split("\n").map(z => z.split(" ; ").map((x, i) => i ? `[[{V:${x}}]]` : `[[${x}]]`).join(" ; "))), styledTable("tight", "[[-er, -ir]] ; einmal ; früher@spalte", ..."yo ; -í ; -ía\ntú ; -iste ; -ías\nél, ella ; -ió ; -ía\nnosotros ; -imos ; -íamos\nvosotros ; -isteis ; -íais\nellos ; -ieron ; -ían".split("\n").map(z => z.split(" ; ").map((x, i) => i ? `[[{V:${x}}]]` : `[[${x}]]`).join(" ; ")))))
        + sheet(h("Eigener Stamm"), hint("Alle mit [[-e, -iste, -o, -imos, -isteis, -ieron]], ohne Akzent. Nach j fällt das i weg: [[dijeron]]."), wordList(`estar, estuve = sein
          tener, tuve = haben
          poder, pude = können
          poner, puse = legen, stellen
          saber, supe = wissen, erfahren
          querer, quise = wollen
          venir, vine = kommen
          hacer, hice, hizo = machen
          decir, dije = sagen
          traer, traje = mitbringen`))
        + sheet(h("Ganz anders"), t(table("", ..."[[ser, ir]] ; [[fui, fuiste, fue, fuimos, fuisteis, fueron]]\n[[dar]] ; [[di, diste, dio, dimos, disteis, dieron]]\n[[ver]] ; [[vi, viste, vio, vimos, visteis, vieron]]".split("\n"))), hint("Bei [[pedir, dormir, sentir]] ändert sich der Stamm nur bei „er“ und „sie“ (mehrere): [[pidió, durmió, sintieron]].", "Für den gleichen Klang ändert sich die Schrift: [[buscar, busqué; pagar, pagué; empezar, empecé]]."))
        + sheet(h("Das Verb ändert seinen Sinn"), t(table("Hintergrund ; Ereignis", "[[conocía a Ana]]|ich kannte Ana ; [[conocí a Ana]]|ich lernte Ana kennen", "[[sabía]]|ich wusste ; [[supe]]|ich erfuhr", "[[no quería]]|ich wollte nicht ; [[no quise]]|ich weigerte mich", "[[podía]]|ich konnte ; [[pude]]|ich konnte es (es klappte)")))
        + sheet(h("Perfekt: eigene Formen"), wordList(`hacer, hecho = gemacht
          decir, dicho = gesagt
          ver, visto = gesehen
          escribir, escrito = geschrieben
          poner, puesto = gelegt
          abrir, abierto = geöffnet
          volver, vuelto = zurückgekommen
          romper, roto = zerbrochen
          morir, muerto = gestorben`), hint("Nach [[haber]] endet die Form immer auf [[-o]]. Nach [[estar]] passt sie sich an: [[la puerta está abiert{f:a}]]."))],
      subjunctive: ["Der Konjunktiv", () => sheet(h("So entsteht er"), t(styledTable("tight", " ; [[hablar]] ; [[comer]] ; [[tener]]", ..."yo ; habl{V:e} ; com{V:a} ; teng{V:a}\ntú ; habl{V:es} ; com{V:as} ; teng{V:as}\nél, ella ; habl{V:e} ; com{V:a} ; teng{V:a}\nnosotros ; habl{V:emos} ; com{V:amos} ; teng{V:amos}\nvosotros ; habl{V:éis} ; com{V:áis} ; teng{V:áis}\nellos ; habl{V:en} ; com{V:an} ; teng{V:an}".split("\n").map(z => z.split(" ; ").map(x => `[[${x}]]`).join(" ; ")))), hint("Ich-Form nehmen, [[-o]] weg, Vokal tauschen. Eigene Wege gehen sechs: [[ser, sea; estar, esté; ir, vaya; dar, dé; saber, sepa; haber, haya]].", "Bei „wir“ und „ihr“ bleibt der Stamm wie in der Gegenwart: [[pueda, podamos; quiera, queramos]]. Manche auf [[-ir]] ändern ihn: [[durmamos, pidamos]]."))
        + sheet(h("Wann du ihn brauchst"), hint("Nicht was ist, sondern was jemand will, fühlt oder bezweifelt. Meist zwei Personen und [[que]] dazwischen."), sentenceList(`Quiero que {V:vengas}. = Ich will, dass du kommst. (Wunsch)
          Me alegro de que {V:estés} aquí. = Ich freue mich, dass du da bist. (Gefühl)
          Es posible que {V:llueva}. = Es kann sein, dass es regnet. (möglich)
          No creo que {V:sea} verdad. = Ich glaube nicht, dass es wahr ist. (Zweifel)
          Busco un piso que {V:tenga} balcón. = Ich suche eine Wohnung mit Balkon. (noch nicht gefunden)`))
        + sheet(h("Immer nach diesen Wörtern"), wordList(`para que = damit
          antes de que = bevor
          sin que = ohne dass
          ojalá = hoffentlich
          a menos que = es sei denn`))
        + sheet(h("Mal so, mal so"), t(table("Tatsache ; noch offen", "[[Cuando llego, como.]]|Wenn ich (immer) ankomme, esse ich. ; [[Cuando {V:llegue}, comeré.]]|Wenn ich ankomme, werde ich essen.", "[[Creo que es verdad.]]|Ich glaube, dass es wahr ist. ; [[No creo que {V:sea} verdad.]]|Ich glaube nicht, dass es wahr ist.", "[[Aunque llueve, salgo.]]|Obwohl es regnet, gehe ich raus. ; [[Aunque {V:llueva}, salgo.]]|Auch wenn es regnen sollte, gehe ich raus.")))
        + sheet(h("In der Vergangenheit"), sentenceList(`Quería que {V:vinieras}. = Ich wollte, dass du kommst.
          Si {V:pudiera}, iría. = Wenn ich könnte, würde ich gehen.
          Ojalá {V:tuviera} tiempo. = Hätte ich doch Zeit!`), hint("Nimm „sie taten es“, streich [[-ron]], häng [[-ra, -ras, -ra, -ramos, -rais, -ran]] an: [[vinieron, viniera]]. Bei „wir“ kommt ein Akzent dazu: [[viniéramos]]. Statt [[-ra]] liest du auch [[-se]]: [[viniese]]."))],
      commands: ["Auffordern", () => sheet(h("Ja und Nein"), t(styledTable("row-heads", " ; [[hablar]] ; [[comer]]", "du ; [[habl{V:a}]] ; [[com{V:e}]]", "du, nein ; [[no habl{V:es}]] ; [[no com{V:as}]]", "Sie ; [[habl{V:e}]] ; [[com{V:a}]]", "ihr ; [[habl{V:ad}]] ; [[com{V:ed}]]", "ihr, nein ; [[no habl{V:éis}]] ; [[no com{V:áis}]]", "Sie (mehrere) ; [[habl{V:en}]] ; [[com{V:an}]]", "wir@auffordern ; [[habl{V:emos}]] ; [[com{V:amos}]]")), hint("Nur „du“ und „ihr“ ohne Nein haben eigene Formen. Alles andere kommt vom Konjunktiv."))
        + sheet(h("Die acht kurzen"), wordList(`ven = komm (venir)
          ve = geh (ir)
          haz = mach (hacer)
          di = sag (decir)
          pon = leg, stell (poner)
          sal = geh raus (salir)
          ten = hab, nimm (tener)
          sé = sei (ser)`))
        + sheet(h("Mit mir, es, ihm"), sentenceList(`D{V:ímelo}. = Sag es mir.
          No {V:me lo} digas. = Sag es mir nicht.
          Siénte{V:se}. = Setzen Sie sich.
          ¡Vámo{V:nos}! = Gehen wir!`), hint("Ohne Nein hängen sie hinten dran, mit Nein stehen sie davor. Der Akzent hält die Betonung an ihrer Stelle."))
        + sheet(h("Höflicher bitten"), sentenceList(`¿{V:Puedes} ayudarme? = Kannst du mir helfen?
          ¿{V:Podría} repetir? = Könnten Sie das wiederholen?
          {V:Quisiera} una mesa para dos. = Ich hätte gern einen Tisch für zwei.
          ¿Me {V:pones} un café? = Machst du mir einen Kaffee? (in Spanien an der Bar)
          La cuenta, por favor. = Die Rechnung, bitte.`))],
      nouns: ["Nomen und Artikel", () => sheet(h("Die Artikel"), t(table(" ; m:er ; f:sie", "der, die ; [[{m:el} libro]] ; [[{f:la} casa]]", "ein, eine ; [[{m:un} libro]] ; [[{f:una} casa]]", "die (viele) ; [[{m:los} libros]] ; [[{f:las} casas]]", "einige ; [[{m:unos} libros]] ; [[{f:unas} casas]]")), hint("[[a + el]] wird [[al]], [[de + el]] wird [[del]].", "[[el agua, el hambre]] sind weiblich: vor betontem a steht in der Einzahl [[el]]. [[el agua frí{f:a}, las aguas]]."))
        + sheet(h("Männlich oder weiblich?"), t(table("m:meist el ; f:meist la", "[[-o]]: [[libro]] ; [[-a]]: [[casa]]", "[[-or]]: [[color]] ; [[-ción, -sión]]: [[estación]]", "[[-ma]] (oft): [[problema]] ; [[-dad, -tad]]: [[ciudad]]", "Tage, Monate, Zahlen ; Buchstaben, viele Inseln")), hint("Lern als Ausnahmen: [[la mano, la foto, la moto, la radio, el día, el mapa, la flor]]."))
        + sheet(h("Mehrzahl"), t(change("casa ; casa{V:s} ; Haus", "ciudad ; ciudad{V:es} ; Stadt", "canción ; cancion{V:es} ; Lied", "vez ; ve{V:ces} ; Mal", "lunes ; lunes ; Montag")))
        + sheet(h("Mit Artikel, anders als im Deutschen"), sentenceList(`Me gusta {V:el} café. = Ich mag Kaffee.
          {V:La} vida es corta. = Das Leben ist kurz.
          {V:El} lunes trabajo. = Am Montag arbeite ich.
          {V:Los} lunes trabajo. = Montags arbeite ich.
          Son {V:las} tres. = Es ist drei Uhr.
          {V:El} señor López está aquí. = Herr López ist hier.`))
        + sheet(h("Ohne Artikel, anders als im Deutschen"), sentenceList(`Soy profesora. = Ich bin Lehrerin.
          Tengo coche. = Ich habe ein Auto.
          {V:Otro} café, por favor. = Noch einen Kaffee, bitte.
          {V:Medio} kilo de pan. = Ein halbes Kilo Brot.`), hint("Vor [[otro]] und [[medio]] steht nie „ein“."))
        + sheet(h("Von, aus, wessen"), sentenceList(`el coche {V:de} Ana = Anas Auto
          el libro {V:del} niño = das Buch des Kindes
          un vaso {V:de} agua = ein Glas Wasser
          una mesa {V:de} madera = ein Holztisch`), hint("Zusammengesetzte Wörter löst man mit [[de]] auf, von hinten nach vorn."))
        + sheet(h("Menschen bekommen ein a"), sentenceList(`Veo {V:a} Ana. = Ich sehe Ana.
          Busco {V:a} mi hermano. = Ich suche meinen Bruder.
          Busco mi libro. = Ich suche mein Buch.`), hint("Wen? Bei bestimmten Menschen und oft bei Haustieren mit [[a]]. Nicht nach [[tener]] und [[hay]]: [[Tengo dos hermanos]]."))],
      adjectives: ["Adjektive und Adverbien", () => sheet(h("Endungen"), t(table(" ; m:er ; f:sie", "auf -o ; [[roj{m:o}, roj{m:os}]] ; [[roj{f:a}, roj{f:as}]]", "auf -e ; [[grande, grandes]] ; [[grande, grandes]]", "Konsonant ; [[azul, azules]] ; [[azul, azules]]", "auf -or ; [[trabajador]]|fleißig ; [[trabajador{f:a}]]", "Nationalität ; [[alemán, aleman{m:es}]] ; [[aleman{f:a}, aleman{f:as}]]")))
        + sheet(h("Davor oder dahinter?"), t(table("dahinter: unterscheidet ; davor: anderer Sinn", "[[un amigo viejo]]|ein alter Freund (an Jahren) ; [[un viejo amigo]]|ein langjähriger Freund", "[[una casa grande]]|ein großes Haus ; [[una {V:gran} casa]]|ein großartiges Haus", "[[un hombre pobre]]|ein armer Mann (ohne Geld) ; [[un pobre hombre]]|ein bedauernswerter Mann")), hint("Vor männlichen Wörtern in der Einzahl werden einige kürzer: [[buen vino, mal día, primer piso, tercer piso, algún día, ningún problema]]."))
        + sheet(h("Vergleichen"), t(table("", "[[más caro que]]|teurer als ; [[el más caro]]|der teuerste", "[[menos caro que]]|weniger teuer als ; [[el menos caro]]|der am wenigsten teure", "[[tan caro como]]|so teuer wie ; [[car{V:ísimo}]]|sehr, sehr teuer", "[[mejor, peor]]|besser, schlechter ; [[mayor, menor]]|älter, jünger")), sentenceList(`Tengo {V:tanto} trabajo {V:como} tú. = Ich habe so viel Arbeit wie du.
          Es la ciudad más bonita {V:de} España. = Es ist die schönste Stadt Spaniens.
          más {V:de} diez euros = mehr als zehn Euro
          cada vez {V:más} caro = immer teurer`))
        + sheet(h("Wie tut man es?"), t(table("Wie ist es? ; Wie tut man es?", "[[rápida]]|schnell ; [[rápida{V:mente}]]", "[[fácil]]|leicht ; [[fácil{V:mente}]]", "[[bueno]]|gut@adjektiv ; [[bien]]|gut", "[[malo]]|schlecht ; [[mal]]|schlecht@adverb")), hint("[[-mente]] kommt an die weibliche Form."))
        + sheet(h("Sehr, viel, zu viel"), sentenceList(`{V:muy} caro = sehr teuer
          {V:mucho} pan, {V:mucha} agua, {V:muchos} libros = viel Brot, viel Wasser, viele Bücher
          Trabajo {V:mucho}. = Ich arbeite viel.
          {V:demasiado} caro = zu teuer
          {V:bastante} bien = ziemlich gut
          {V:un poco de} pan = ein bisschen Brot`))],
      pronouns: ["Pronomen", () => sheet(h("Ich, mich, mir, mein"), t(styledTable("tight", "wer? ; wen? ; wem? ; wessen?", ...["yo ; me ; me ; mi", "tú ; te ; te ; tu", "él ; lo ; le ; su", "ella ; la ; le ; su", "usted ; lo, la ; le ; su", "nosotros ; nos ; nos ; nuestro", "vosotros ; os ; os ; vuestro", "ellos ; los ; les ; su", "ellas ; las ; les ; su", "ustedes ; los, las ; les ; su"].map(z => z.split(" ; ").map(x => `[[${x}]]`).join(" ; ")))), hint("In Spanien hörst du für „ihn“ bei Männern oft [[le]] statt [[lo]]: [[No le conozco]]. Das ist erlaubt."))
        + sheet(h("Wohin damit?"), t(sentence("no ; V:te ; V:lo ; doy|ich gebe es dir nicht", "quiero ; V:dártelo|es dir geben")), hint("Vor das Verb. An Grundform, [[-ando]] und Aufforderung hängt man es an.", "Erst wem, dann was. [[le lo]] wird [[se lo]]."))
        + sheet(h("Nach einem kleinen Wort"), sentenceList(`para {V:mí}, para {V:ti} = für mich, für dich
          para él, para ella, para nosotros = für ihn, für sie, für uns
          {V:conmigo}, {V:contigo} = mit mir, mit dir
          A {V:mí} me gusta. = Mir gefällt es.`))
        + sheet(h("Meiner, deiner"), t(table("vor dem Nomen ; allein oder dahinter", "[[mi libro]] ; [[es mí{m:o}]]|es ist meins", "[[tu casa]] ; [[es tuy{f:a}]]|es ist deins", "[[su coche]] ; [[es suy{m:o}]]|es ist seins, ihres", "[[nuestra casa]] ; [[es nuestr{f:a}]]|es ist unseres")), sentenceList(`un amigo {V:mío} = ein Freund von mir`))
        + sheet(h("Dieser und jener"), t(table(" ; m:er ; f:sie", "hier, bei mir ; [[este, estos]] ; [[esta, estas]]", "da, bei dir ; [[ese, esos]] ; [[esa, esas]]", "dort drüben ; [[aquel, aquellos]] ; [[aquella, aquellas]]")), hint("Für etwas ohne Namen: [[esto, eso]]. [[¿Qué es esto?]] (Was ist das?)"))
        + sheet(h("Sich"), t(styledTable("tight", "", "[[me levanto]]|ich stehe auf ; [[nos levantamos]]|wir stehen auf", "[[te levantas]]|du stehst auf ; [[os levantáis]]|ihr steht auf", "[[se levanta]]|er steht auf ; [[se levantan]]|sie stehen auf")), wordList(`acostarse, me acuesto = ins Bett gehen
          sentarse, me siento = sich setzen
          vestirse, me visto = sich anziehen
          acordarse de, me acuerdo = sich erinnern an
          irse, me voy = weggehen
          quedarse, me quedo = bleiben`))
        + sheet(h("Man"), sentenceList(`{V:Se} habla español. = Man spricht Spanisch.
          ¿Cómo {V:se} dice? = Wie sagt man?
          {V:Se venden} pisos. = Wohnungen zu verkaufen.`), hint("Steht danach etwas in der Mehrzahl, kommt auch das Verb in die Mehrzahl."))
        + sheet(h("Jemand, nichts, alles"), wordList(`alguien, nadie = jemand, niemand
          algo, nada = etwas, nichts
          alguno, ninguno = irgendeiner, keiner
          todo, todos = alles, alle
          cada = jeder, jede
          otro = ein anderer, noch einer
          mismo = derselbe, selbst`), hint("[[No]] bleibt vorn: [[No veo {V:a nadie}. No tengo {V:nada}.]]"))],
      prepositions: ["Präpositionen", () => sheet(h("por oder para?"), t(table("[[para]]: wohin, wozu ; [[por]]: warum, wodurch", "[[para Ana]]|für Ana (Empfänger) ; [[por Ana]]|wegen Ana, Ana zuliebe", "[[para aprender]]|um zu lernen ; [[por amor]]|aus Liebe", "[[para el lunes]]|für Montag, bis spätestens Montag ; [[por la tarde]]|am Nachmittag", "[[salgo para Madrid]]|nach Madrid ; [[paso por Madrid]]|über Madrid", "[[para mí es caro]]|meiner Meinung nach ; [[diez euros por hora]]|zehn Euro pro Stunde")))
        + sheet(h("Die häufigsten"), wordList(`a = zu, nach, um (Uhrzeit)
          en = in, an, auf, mit (Verkehrsmittel)
          de = von, aus
          con, sin = mit, ohne
          desde, hasta = seit, von … an, bis
          entre = zwischen
          sobre = über, auf
          hacia = in Richtung
          según = laut
          contra = gegen`), hint("[[hasta el lunes]] ist die ganze Zeit bis Montag, [[para el lunes]] spätestens am Montag.", "Nach [[ir, venir, llegar]] steht [[a]]: [[Voy a Madrid]]. Wo etwas ist, sagt [[en]]: [[Estoy en Madrid]]."))
        + sheet(h("Wo genau?"), wordList(`encima de = auf, über
          debajo de = unter
          delante de = vor
          detrás de = hinter
          al lado de = neben
          enfrente de = gegenüber von
          dentro de = in, innerhalb
          fuera de = außerhalb
          cerca de, lejos de = in der Nähe von, weit weg von
          a la derecha, a la izquierda = rechts, links`))
        + sheet(h("Zeit@blatt"), wordList(`a las tres = um drei
          el lunes = am Montag
          en mayo, en 2020 = im Mai, 2020
          por la mañana = am Morgen
          antes de, después de = vor, nach
          durante = während
          hace dos días = vor zwei Tagen
          dentro de dos días = in zwei Tagen
          desde mayo = seit Mai
          desde hace dos años = seit zwei Jahren`))
        + sheet(h("Verkehrsmittel"), wordList(`en coche, en tren = mit dem Auto, mit dem Zug
          a pie = zu Fuß`))
        + sheet(h("Feste Paare"), wordList(`pensar en = denken an
          soñar con = träumen von
          depender de = abhängen von
          casarse con = heiraten
          jugar al fútbol = Fußball spielen
          empezar a = anfangen zu
          dejar de = aufhören zu
          tratar de = versuchen zu
          esperar, buscar, escuchar = warten auf, suchen, zuhören (ohne Präposition, bei Menschen mit a)`))],
      questions: ["Fragen und Nein", () => sheet(h("Fragen ohne Hilfswort"), t(sentence("¿Hablas ; español?", "V:¿Dónde ; vive ; Ana?", "V:¿Con quién ; hablas?")), hint("Nach dem Fragewort kommt das Verb, dann erst die Person. Eine Präposition steht vor dem Fragewort: [[¿De dónde eres?]]"))
        + sheet(h("Fragewörter"), wordList(`qué = was, welcher
          quién, quiénes = wer (einer, mehrere)
          cuál, cuáles = welcher (aus einer Auswahl)
          dónde, adónde, de dónde = wo, wohin, woher
          cuándo = wann
          cómo = wie
          cuánto, cuánta, cuántos, cuántas = wie viel, wie viele
          por qué = warum
          para qué = wozu`), hint("Fragewörter tragen immer einen Akzent. Ohne Akzent verbinden sie Sätze: [[cuando]] (wenn, als), [[porque]] (weil), [[como]] (wie, da)."))
        + sheet(h("qué oder cuál?"), sentenceList(`¿{V:Qué} es esto? = Was ist das?
          ¿{V:Cuál} es tu número? = Was ist deine Nummer?
          ¿{V:Qué} libro lees? = Welches Buch liest du?`), hint("Vor „sein“ fragt [[cuál]] nach einem aus vielen möglichen, [[qué]] nach einer Erklärung."))
        + sheet(h("Verneinen"), t(sentence("V:no ; hablo", "V:no ; veo ; V:nada", "V:nunca ; bebo ; vino")), sentenceList(`No bebo {V:nunca} vino. = Ich trinke nie Wein.
          {V:Nadie} lo sabe. = Niemand weiß es.
          No tengo {V:ningún} libro. = Ich habe kein einziges Buch.
          {V:Ya no} vivo aquí. = Ich wohne nicht mehr hier.
          {V:Todavía no} he comido. = Ich habe noch nicht gegessen.
          no vino, {V:sino} agua = nicht Wein, sondern Wasser`), hint("Steht das Nein-Wort vor dem Verb, fällt [[no]] weg."))
        + sheet(h("Ich auch, ich auch nicht"), t(table("", "[[Me gusta. – A mí {V:también}.]]|Mir gefällt es. Mir auch. ; [[No me gusta. – A mí {V:tampoco}.]]|Mir gefällt es nicht. Mir auch nicht.", "[[Voy. – Yo {V:también}.]]|Ich gehe. Ich auch. ; [[No voy. – Yo {V:tampoco}.]]|Ich gehe nicht. Ich auch nicht.")))
        + sheet(h("Nicht wahr?"), sentenceList(`Eres Ana, ¿{V:no}? = Du bist Ana, oder?
          Hace calor, ¿{V:verdad}? = Es ist heiß, nicht wahr?`))],
      sentences: ["Sätze verbinden", () => sheet(h("Die Reihenfolge"), t(sentence("Ana|wer ; V:compra|Verb ; pan|was ; en la tienda|wo"), sentence("Hoy|wann ; Ana|wer ; V:compra|Verb ; pan|was")), hint("Wer etwas tut, steht meist vorn, darf aber auch hinter das Verb: [[Ha llegado Ana]] (Ana ist angekommen). Das Verb wandert im Nebensatz nie ans Ende: [[porque {V:tengo} hambre]] (weil ich Hunger habe)."))
        + sheet(h("Bindewörter"), wordList(`y, o, pero = und, oder, aber
          que = dass
          porque = weil
          como = da, weil (am Satzanfang)
          si = wenn, falls, ob
          cuando = wenn, als
          mientras = während@satz
          aunque = obwohl, auch wenn
          para que = damit
          por eso = deshalb
          entonces = dann, also`), hint("Vor i-Laut wird [[y]] zu [[e]]: [[padre e hijo]]. Vor o-Laut wird [[o]] zu [[u]]: [[siete u ocho]]. [[que]] darfst du nie weglassen."))
        + sheet(h("Der, die, das im Nebensatz"), sentenceList(`la mujer {V:que} trabaja aquí = die Frau, die hier arbeitet
          el libro {V:que} leo = das Buch, das ich lese
          la casa {V:en la que} vivo = das Haus, in dem ich wohne
          la amiga {V:con quien} hablo = die Freundin, mit der ich spreche
          {V:lo que} quiero = das, was ich will`), hint("[[que]] passt für Menschen und Dinge und ändert sich nie."))
        + sheet(h("Wenn und dann"), t(table(" ; Wenn … ; dann …", "möglich ; [[Si tengo tiempo,]] ; [[voy.]]", "nur gedacht ; [[Si {V:tuviera} tiempo,]] ; [[{V:iría}.]]", "verpasst ; [[Si {V:hubiera tenido} tiempo,]] ; [[{V:habría ido}.]]")), hint("Nach diesem [[si]] steht nie Zukunft und nie [[-ría]]. Heißt [[si]] „ob“, geht es: [[No sé si vendrá]] (ich weiß nicht, ob er kommt)."))
        + sheet(h("Was hat sie gesagt?"), t(change("“Estoy cansada.” ; Dijo que {V:estaba} cansada.", "“He comido.” ; Dijo que {V:había} comido.", "“Vendré.” ; Dijo que {V:vendría}.")), sentenceList(`Pregunta {V:si} vienes. = Er fragt, ob du kommst.
          Dice que {V:vengas}. = Er sagt, du sollst kommen.`))
        + sheet(h("Das Passiv"), sentenceList(`{V:Se} hizo en España. = Es wurde in Spanien gemacht.
          Fue escrito {V:por} Ana. = Es wurde von Ana geschrieben.`), hint("Im Alltag nimmt man fast immer [[se]]. Die Form mit [[ser]] klingt nach Zeitung."))],
      gustar: ["Mögen und fühlen", () => sheet(h("Umgedreht gedacht"), t(sentence("A mí|mir ; V:me|mir ; gusta|gefällt ; el café|der Kaffee")), t(styledTable("row-heads", "", ...["mir ; [[(a mí) {V:me} gusta]]", "dir ; [[(a ti) {V:te} gusta]]", "ihm, ihr, Ihnen ; [[(a él) {V:le} gusta]]", "uns ; [[(a nosotros) {V:nos} gusta]]", "euch ; [[(a vosotros) {V:os} gusta]]", "ihnen, Ihnen ; [[(a ellos) {V:les} gusta]]"])), hint("[[gusta]] bei einer Sache oder Tätigkeit, [[gustan]] bei mehreren Sachen. Das [[a mí]] sagst du nur zur Betonung oder um zu klären, wer gemeint ist."))
        + sheet(h("Genauso gebaut"), wordList(`me encanta = ich liebe es, finde es toll
          me interesa = es interessiert mich
          me parece bien = ich finde es gut
          me duele la cabeza = mir tut der Kopf weh
          me falta tiempo = mir fehlt Zeit
          me importa = es ist mir wichtig
          me apetece = ich habe Lust darauf (Spanien)
          me queda bien = es steht mir`), hint("Mehrere Sachen: [[Me duelen los pies]] (mir tun die Füße weh)."))
        + sheet(h("Haben statt sein"), wordList(`tener hambre, sed = Hunger, Durst haben
          tener frío = frieren
          tener calor = zu warm sein
          tener sueño = müde sein
          tener miedo de = Angst haben vor
          tener prisa = es eilig haben
          tener razón = recht haben
          tener suerte = Glück haben
          tener ganas de = Lust haben auf
          tener veinte años = zwanzig sein`))
        + sheet(h("Können, müssen, sollen"), sentenceList(`{V:Puedo} ayudarte. = Ich kann dir helfen.
          {V:Sé} nadar. = Ich kann schwimmen. (gelernt)
          {V:Tengo que} irme. = Ich muss weg.
          {V:Deberías} dormir. = Du solltest schlafen.
          {V:Hay que} pagar. = Man muss zahlen.
          ¿{V:Quieres} que te ayude? = Soll ich dir helfen?`))
        + sheet(h("Das Wetter macht"), wordList(`hace sol = die Sonne scheint
          hace frío, hace calor = es ist kalt, heiß
          llueve, nieva = es regnet, es schneit
          hay niebla = es ist neblig`))],
      pronunciation: ["Lesen und sprechen", () => sheet(h("Buchstaben, auf die du achten musst"), soundTable(`jamón ; j wie ch in „Bach“ ; Schinken
          gente ; g vor e und i genauso ; Leute
          gato ; g sonst wie im Deutschen ; Katze
          cena ; c vor e und i gelispelt ; Abendessen
          casa ; c sonst wie k ; Haus
          zapato ; z immer gelispelt ; Schuh
          queso ; qu ist nur k ; Käse
          guerra ; gue ist ge, das u ist stumm ; Krieg
          calle ; ll wie j in „ja“ ; Straße
          playa ; y wie j in „ja“, am Wortende wie i ; Strand
          niño ; ñ wie nj ; Kind
          hola ; h ist stumm ; hallo
          vivir ; v und b klingen gleich ; leben`), hint("Gelispelt wird im größten Teil Spaniens. In Lateinamerika, auf den Kanaren und in Teilen Andalusiens klingt es wie ein scharfes s.", "[[ü]] zeigt, dass man das u hört: [[vergüenza]] (Scham)."))
        + sheet(h("r und rr"), t(table("ein Schlag ; gerollt", "[[pero]]|aber ; [[perro]]|Hund", "[[caro]]|teuer ; [[carro]]|Karren, Auto")), hint("Am Wortanfang wird r immer gerollt: [[rojo]]."))
        + sheet(h("Wo liegt die Betonung?"), t(styledTable("row-heads", "", "Ende auf Vokal, n, s ; [[{V:ca}sa, {V:ha}blan]]|vorletzte Silbe", "Ende auf andere Konsonanten ; [[ha{V:blar}, ciu{V:dad}]]|letzte Silbe", "mit Akzent ; [[ca{V:fé}, {V:mú}sica]]|dort, wo er steht")))
        + sheet(h("Der Akzent unterscheidet"), t(table("mit ; ohne", "[[sí]]|ja ; [[si]]|wenn", "[[tú]]|du ; [[tu]]|dein", "[[él]]|er@person ; [[el]]|der", "[[mí]]|mich, mir ; [[mi]]|mein", "[[qué]]|was? ; [[que]]|dass, der", "[[té]]|Tee ; [[te]]|dich, dir", "[[habló]]|er sprach ; [[hablo]]|ich spreche")))
        + sheet(h("Vokale"), hint("Nur fünf, immer kurz und klar, auch am Wortende. [[e]] bleibt e und wird nie verschluckt: [[leche]] hat zwei deutliche e.", "[[ei]] ist e und i, nicht wie im Deutschen: [[seis]] ist eine Silbe, mit e wie in „See“ und einem kurzen i. [[eu]] ist e und u: [[Europa]]."))],
      numbers: ["Zahlen, Uhrzeit, Datum", () => sheet(h("Null bis hundert"), grid([[0, "cero"], [1, "uno"], [2, "dos"], [3, "tres"], [4, "cuatro"], [5, "cinco"], [6, "seis"], [7, "siete"], [8, "ocho"], [9, "nueve"], [10, "diez"], [11, "once"], [12, "doce"], [13, "trece"], [14, "catorce"], [15, "quince"], [16, "dieciséis"], [17, "diecisiete"], [18, "dieciocho"], [19, "diecinueve"], [20, "veinte"], [21, "veintiuno"], [22, "veintidós"], [30, "treinta"], [31, "treinta y uno"], [40, "cuarenta"], [50, "cincuenta"], [60, "sesenta"], [70, "setenta"], [80, "ochenta"], [90, "noventa"], [100, "cien"]]), hint("Erst der Zehner, dann der Einer. Bis 29 in einem Wort, ab 31 mit [[y]]. Vor männlichen Wörtern wird [[uno]] zu [[un]]: [[un libro, veintiún libros]], vor weiblichen [[una]]: [[veintiuna casas]].", "100 ist [[cien]], auch vor [[mil]]: [[cien mil]]. Nur vor kleineren Zahlen heißt es [[ciento]]: [[ciento cinco]]."))
        + sheet(h("Große Zahlen"), wordList(`ciento cinco = 105
          doscientos, doscientas = 200 (männlich, weiblich)
          quinientos = 500
          setecientos, novecientos = 700, 900
          mil = 1000 (ohne „ein“)
          dos mil = 2000
          un millón de euros = eine Million Euro
          mil millones = eine Milliarde`))
        + sheet(h("Der Erste, der Zweite"), wordList(`primero, segundo, tercero = erster, zweiter, dritter
          cuarto, quinto = vierter, fünfter
          sexto, séptimo, octavo = sechster, siebter, achter
          noveno, décimo = neunter, zehnter`))
        + sheet(h("Uhrzeit"), sentenceList(`¿Qué hora es? = Wie spät ist es?
          Es la una. = Es ist ein Uhr.
          Son las dos. = Es ist zwei Uhr.
          las dos {V:y} cuarto = Viertel nach zwei
          las dos {V:y media} = halb drei!
          las tres {V:menos} cuarto = Viertel vor drei
          a las dos = um zwei Uhr`), hint("Die Falle: [[las dos y media]] ist zwei und eine halbe, also halb drei."))
        + sheet(h("Tage und Monate"), grid([["Mo", "lunes"], ["Di", "martes"], ["Mi", "miércoles"], ["Do", "jueves"], ["Fr", "viernes"], ["Sa", "sábado"], ["So", "domingo"]]), "<p>&nbsp;</p>", grid([["Jan", "enero"], ["Feb", "febrero"], ["März", "marzo"], ["Apr", "abril"], ["Mai", "mayo"], ["Juni", "junio"], ["Juli", "julio"], ["Aug", "agosto"], ["Sep", "septiembre"], ["Okt", "octubre"], ["Nov", "noviembre"], ["Dez", "diciembre"]]), hint("Alles klein geschrieben, auch Sprachen und Nationalitäten: [[lunes, mayo, español]]."))
        + sheet(h("Datum"), sentenceList(`el 5 de mayo de 2024 = 5. Mai 2024
          Hoy es lunes. = Heute ist Montag.
          Estamos a 5 de mayo. = Wir haben den 5. Mai.`), hint("Im Datum steht die einfache Zahl, nur für den Ersten hört man auch [[el primero]]."))],
      traps: ["Typische Fallen", () => sheet(h("Falsche Freunde"), t(table("Spanisch ; heißt ; und nicht", ...G.falseFriends)))
        + sheet(h("Leicht zu verwechseln"), wordList(`pero, perro = aber, Hund
          hombre, hambre = Mann, Hunger
          año, ano = Jahr, After (ñ nicht vergessen!)
          cansado, casado = müde, verheiratet
          pescado, pez = Fisch (zum Essen), Fisch (lebend)
          cocina, cocinar = Küche, kochen
          llevar, traer = hinbringen, herbringen
          si, cuando = wenn (falls), wenn (immer wenn, sobald)
          ir, venir = gehen (dorthin), kommen (hierher)
          pedir, preguntar = bitten um, fragen`))
        + sheet(h("Mitgedacht aus dem Deutschen"), t(table("So nicht ; Sondern", ...G.literal)))
        + sheet(h("Spanien und Lateinamerika"), t(table("Spanien ; Lateinamerika", "[[vosotros habláis]] ; [[ustedes hablan]]|ihr sprecht", "[[he comido]] ; [[comí]]|ich habe gegessen", "[[coche]] ; [[carro, auto]]|Auto", "[[ordenador]] ; [[computadora]]|Computer", "[[móvil]] ; [[celular]]|Handy", "[[patata]] ; [[papa]]|Kartoffel", "[[zumo]] ; [[jugo]]|Saft")), hint("In Argentinien, Uruguay und einigen anderen Ländern sagt man [[vos]] statt [[tú]]: [[vos hablás, vos tenés, vos sos]].", "Verstanden wirst du überall mit beidem."))],
    };
  },
};
}
