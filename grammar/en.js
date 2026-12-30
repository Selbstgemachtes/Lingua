// English grammar. The source texts are German. All texts and examples are our own. Notation and building blocks: see engine.js.
{
const { table, styledTable, change, sentence, timeline, station } = window.GRAMMAR_ENGINE.blocks;
const PERSONS = [["I", "ich"], ["you", "du"], ["he, she, it", "er, sie, es"], ["we", "wir"], ["you", "ihr, Sie"], ["they", "sie (alle)"]];
const persons = f => `<table class="persons">${[0, 1, 2].map(i => `<tr>${[i, i + 3].map(k => `<td>[[${PERSONS[k][0]}]]<small>${PERSONS[k][1]}</small></td><td>[[${f[k]}]]</td>`).join("")}</tr>`).join("")}</table>`;
(window.GRAMMAR ??= {}).en = {
  id: "en", source: "de", title: "Englische Grammatik", voice: "en", persons: PERSONS,
  start: { tenseVerb: 0, be: 0, continuous: 0 },
  overview: {
    facts: [["Bei den Nomen gibt es", [[1, "Wort für der, die, das"], [2, "Zahlen"], [0, "Fälle"]]], ["Bei den Verben gibt es", [[3, "Zeiten"], [2, "Blickwinkel"], [1, "Endung für Personen"]]]],
    groups: [
      ["Rund ums Verb", [["tenses", "work{V:ed}"], ["continuous", "I {V:am} work{V:ing}"], ["be", "am, have, do"], ["irregular", "go, went, gone"], ["modal", "can, must"], ["ing", "to go, go{V:ing}"]]],
      ["Rund ums Nomen", [["nouns", "a book, book{V:s}"], ["pronouns", "I, me, my"], ["amounts", "some, any"], ["adjectives", "big, bigg{V:er}"], ["prepositions", "in, on, at"]]],
      ["Rund um den Satz", [["questions", "{V:Do} you …?"], ["wordOrder", "I never sleep"], ["conditional", "if, would"], ["passive", "is made"]]],
      ["Grundlagen", [["pronunciation", "th, w, v"], ["numbers", "half past two"], ["traps", "become, gift"]]],
    ],
    contrast: ["Anders als im Deutschen", ["Fällt weg", ["der, die, das: nur noch [[the]]", "alle vier Fälle bei Nomen", "du, ihr und Sie: alles [[you]]", "das Verb am Satzende"]], ["Kommt dazu", ["[[do]] in Fragen und Verneinungen", "eine eigene Form für „gerade jetzt“", "zwei Vergangenheiten mit klarer Aufteilung", "das [[-s]] bei he, she, it"]]],
  },
  parts: ["Erste Sätze", "Immer oder gerade?", "Gestern und bis heute", "Morgen und möglich", "Feinschliff"],
  // id = fixed mark for what is done, never change or reuse one
  // extra = added later, see engine.js. review = a mix of the exercises of these stations
  stations: [
    { id: "be", t: 0, name: "Ich bin, du bist", short: "Das Verb [[be]]", sheet: "be", purpose: "Sag, wer du bist und wie es dir geht.", rule: "[[I am]], [[he is]], alle anderen [[are]].",
      table: persons(["{V:am}", "{V:are}", "{V:is}", "{V:are}", "{V:are}", "{V:are}"]),
      examples: `I {V:am} tired. = Ich bin müde.
        She {V:is} at home. = Sie ist zu Hause.
        {V:Are} you a doctor? = Bist du Arzt?`,
      note: "Beim Sprechen zieht man zusammen: [[I’m, you’re, he’s, we’re, they’re]]. Verneint wird mit [[not]]: [[I’m not, he isn’t, we aren’t]].",
      more: ["Für die Frage tauschen Verb und Person den Platz, wie im Deutschen."],
      words: "tired = müde; at home = zu Hause; doctor = Arzt, Ärztin; hungry = hungrig; my friends = meine Freunde; here = hier",
      practice: `Ich bin hungrig. | I ___ hungry. | am / is / are | Zu [[I]] gehört immer [[am]].
        Wir sind zu Hause. | We ___ at home. | are / is / am | Zu [[we]] gehört [[are]].
        Er ist müde. | He ___ tired. | is / are / am | Zu [[he]], [[she]] und [[it]] gehört [[is]].
        Bist du hungrig? | ___ you hungry? | Are / Is / Am | Zu [[you]] gehört [[are]], in der Frage steht es vorn.
        Meine Freunde sind hier. | My friends ___ here. | are / is / am | Meine Freunde sind „sie (alle)“: [[are]].
        Ich bin nicht müde. | ___ tired. | I’m not / I not / I amn’t | [[I am not]] wird zu [[I’m not]].
        Sie ist nicht zu Hause. | She ___ at home. | isn’t / aren’t / not is | [[is not]] wird zu [[isn’t]].
        Ist er Arzt? | ___ a doctor? | Is he / He is / Are he | In der Frage steht das Verb vor der Person.
        Was heißt das? | They’re here. | Sie sind hier. / Ihr seid hier. / Ist sie hier? | [[they’re]] ist kurz für [[they are]]: sie, mehrere.` },
    { id: "artikel", t: 0, name: "Ein Apfel, der Apfel", short: "[[a, an, the]]", sheet: "nouns", purpose: "Kein der, die, das: Es gibt nur ein Wort dafür.", rule: "Für „der, die, das“ gibt es nur ein Wort: [[the]]. „ein“ heißt [[a]], vor einem gesprochenen Vokal [[an]].",
      table: table("ein|irgendeiner ; der, die, das|ein bestimmter", "[[{V:a} book]]|ein Buch ; [[{V:the} book]]|das Buch", "[[{V:an} apple]]|ein Apfel ; [[{V:the} apple]]|der Apfel", "– ; [[{V:the} books]]|die Bücher"),
      examples: `It’s {V:a} dog. = Es ist ein Hund.
        {V:The} dog is hungry. = Der Hund ist hungrig.
        I’m {V:a} teacher. = Ich bin Lehrer.`,
      note: "Der Klang zählt, nicht der Buchstabe: [[an hour]] (stummes h), aber [[a university]] (klingt wie „ju“). Spricht man ganz allgemein, fällt [[the]] weg: [[Life is good.]] (Das Leben ist schön.)",
      more: ["Berufe brauchen [[a]], im Deutschen nicht."],
      words: "book = Buch; apple = Apfel; dog = Hund; teacher = Lehrer, Lehrerin; hour = Stunde; university = Universität; life = Leben; old = alt; egg = Ei",
      practice: `Es ist ein Apfel. | It’s ___ apple. | an / a / – | [[apple]] beginnt mit einem Vokal.
        Es ist ein Buch. | It’s ___ book. | a / an / – | [[book]] beginnt mit einem Konsonanten.
        Sie ist Ärztin. | She’s ___ doctor. | a / – / an | Vor Berufen steht im Englischen [[a]].
        Die Bücher sind hier. | ___ books are here. | The / A / An | Alle bestimmten Artikel heißen [[the]], auch in der Mehrzahl.
        Es ist eine Stunde. | It’s ___ hour. | an / a / – | Das h in [[hour]] ist stumm, du hörst einen Vokal.
        Es ist eine Universität. | It’s ___ university. | a / an / – | [[university]] klingt am Anfang wie „ju“, also kein Vokal.
        Das Leben ist schön. | ___ good. | Life is / The life is / A life is | Ganz allgemein: ohne [[the]].
        Der Hund ist alt. | ___ dog is old. | The / A / An | Ein bestimmter Hund: [[the]].
        Es ist ein Ei. | It’s ___ egg. | an / a / – | [[egg]] beginnt mit einem Vokal.` },
    { id: "plural", t: 0, name: "Eins und viele", short: "Die Mehrzahl mit [[-s]]", sheet: "nouns", purpose: "Eine Endung reicht für fast alle Wörter.", rule: "Häng ein [[-s]] an. Nach einem Zischlaut [[-es]].",
      table: change("dog ; dog{V:s} ; Hund", "bus ; bus{V:es} ; Bus", "city ; cit{V:ies} ; Stadt", "child ; children ; Kind"),
      examples: `Two coffee{V:s}, please. = Zwei Kaffee, bitte.
        The bus{V:es} are late. = Die Busse sind zu spät.
        The child{V:ren} are tired. = Die Kinder sind müde.`,
      note: "Zischlaute sind s, x, ch und sh. Aus einem Konsonanten mit -y wird -ies: [[city, cities]], aber [[day, days]].",
      forms: table("", "[[man]]|Mann ; [[men]]|Männer", "[[woman]]|Frau ; [[women]]|Frauen", "[[person]]|Person ; [[people]]|Leute", "[[child]]|Kind ; [[children]]|Kinder"),
      more: ["Nie mit Apostroph!"],
      words: "please = bitte; bus = Bus; late = spät, zu spät; city = Stadt; day = Tag; child = Kind; man = Mann; woman = Frau; two = zwei; three = drei; box = Kiste",
      practice: `zwei Hunde | two ___ | dogs / dog’s / doges | Einfach [[-s]], ohne Apostroph.
        drei Busse | three ___ | buses / buss / bus’s | Nach s kommt [[-es]].
        zwei Städte | two ___ | cities / citys / cityes | Konsonant und y: [[-ies]].
        drei Tage | three ___ | days / daies / dayes | Vor dem y steht ein Vokal, also nur [[-s]].
        Die Kinder sind hier. | The ___ are here. | children / childs / childrens | [[child]] wird zu [[children]], ohne s.
        zwei Frauen | two ___ | women / womans / womens | [[woman]] wird zu [[women]].
        zwei Kisten | two ___ | boxes / boxs / box’s | Nach x kommt [[-es]].
        Die Leute sind müde. | The people ___ tired. | are / is / am | [[people]] sind viele: [[are]].
        drei Männer | three ___ | men / mans / mens | [[man]] wird zu [[men]].` },
    { id: "numbers", t: 0, extra: true, name: "Eins, zwei, drei", short: "Zählen bis tausend", sheet: "numbers", purpose: "Wie im Deutschen, nur ohne Umdrehen.", rule: "Erst der Zehner, dann der Einer: 42 ist [[forty-two]]. 13 bis 19 enden auf [[-teen]], 20 bis 90 auf [[-ty]].",
      table: table("", "[[one]]|1 ; [[two]]|2 ; [[three]]|3 ; [[four]]|4", "[[five]]|5 ; [[six]]|6 ; [[seven]]|7 ; [[eight]]|8", "[[nine]]|9 ; [[ten]]|10 ; [[eleven]]|11 ; [[twelve]]|12") + table("", "[[thir{V:teen}]]|13 ; [[thir{V:ty}]]|30", "[[four{V:teen}]]|14 ; [[for{V:ty}]]|40", "[[fif{V:teen}]]|15 ; [[fif{V:ty}]]|50", "[[eigh{V:teen}]]|18 ; [[eigh{V:ty}]]|80"),
      examples: `twenty-one = einundzwanzig
        a hundred and five = hundertfünf
        two thousand = zweitausend`,
      note: "40 schreibt man ohne u: [[four]], aber [[forty]]. 20 ist [[twenty]].",
      more: ["Bei [[thirteen]] liegt das Gewicht eher hinten, bei [[thirty]] immer vorn.", "Nach einer Zahl bleiben [[hundred]] und [[thousand]] ohne -s: [[two hundred]].", "Bei Telefonnummern sagt man für 0 oft [[oh]]."],
      practice: `42 | ___ | forty-two / two-and-forty / fourteen-two | Erst der Zehner, dann der Einer.
        13 | ___ | thirteen / thirty / three | [[-teen]] ist 13 bis 19.
        30 | ___ | thirty / thirteen / three | [[-ty]] sind die Zehner.
        50 | ___ | fifty / fifteen / five | [[fifty]] ist 50, [[fifteen]] ist 15.
        12 | ___ | twelve / twenty / two | [[twelve]] ist 12, [[twenty]] ist 20.
        40 | ___ | forty / fourty / fourteen | Ohne u: [[forty]].
        105 | a hundred ___ five | and / or / with | Nach [[hundred]] steht [[and]].
        2000 | two ___ | thousand / thousands / hundred | Nach einer Zahl ohne -s.
        Was heißt das? | eighty-six | 86 / 68 / 16 | [[eighty]] ist 80, [[six]] ist 6.` },
    { id: "praesens", t: 0, name: "Ich mag Tee", short: "Die einfache Gegenwart", sheet: "tenses", purpose: "Was du magst, tust oder immer machst.", rule: "Alle Personen gleich, nur bei [[he, she, it]] kommt ein [[-s]] dazu.",
      table: persons(["like", "like", "like{V:s}", "like", "like", "like"]),
      examples: `I like tea. = Ich mag Tee.
        She live{V:s} in Berlin. = Sie wohnt in Berlin.
        We work every day. = Wir arbeiten jeden Tag.`,
      note: "Nach Zischlauten und bei [[go]] und [[do]] steht -es: [[he watches, she goes, it does]]. Aus [[study]] wird [[he studies]], aus [[have]] wird [[he has]].",
      more: ["Der Merksatz „he, she, it, das s muss mit“ gilt auch für Namen und Dinge: [[Tom works. The shop opens.]]"],
      words: "like = mögen; tea = Tee; live = wohnen, leben; work = arbeiten; every day = jeden Tag; shop = Laden; open = öffnen; watch = anschauen; go = gehen; have = haben; dog = Hund; coffee = Kaffee; in = in",
      practice: `Sie mag Kaffee. | She ___ coffee. | likes / like / liking | Bei [[she]] kommt [[-s]] dazu.
        Ich wohne in Berlin. | I ___ in Berlin. | live / lives / am live | Bei [[I]] ohne Endung.
        Tom arbeitet jeden Tag. | Tom ___ every day. | works / work / is work | Tom ist „er“, also [[-s]].
        Meine Freunde mögen Hunde. | My friends ___ dogs. | like / likes / are like | Mehrere: ohne [[-s]].
        Er geht jeden Tag. | He ___ every day. | goes / gos / go | [[go]] bekommt [[-es]].
        Wir arbeiten zu Hause. | We ___ at home. | work / works / working | Bei [[we]] ohne Endung.
        Der Laden öffnet spät. | The shop ___ late. | opens / open / openes | Der Laden ist „es“, also [[-s]].
        Sie schaut es jeden Tag an. | She ___ it every day. | watches / watchs / watch | Nach ch steht [[-es]].
        Sie hat einen Hund. | She ___ a dog. | has / haves / have | Aus [[have]] wird [[has]].
        Ihr mögt Tee. | You ___ tea. | like / likes / are like | Bei [[you]] nie ein [[-s]].` },
    { id: "frage", t: 0, name: "Magst du Tee?", short: "Fragen mit [[do]]", sheet: "questions", purpose: "„Magst du …?“ geht im Englischen nicht direkt.", rule: "Fang mit [[do]] an, bei [[he, she, it]] mit [[does]]. Danach steht das Verb ohne Endung.",
      table: sentence("V:Do ; you ; like ; tea?", "V:Does ; she ; like ; tea?", "Where ; V:do ; you ; live?"),
      examples: `{V:Do} you work here? = Arbeitest du hier?
        {V:Does} he like dogs? = Mag er Hunde?
        What {V:do} you want? = Was möchtest du?`,
      note: "Das -s steckt schon in [[does]], deshalb nie [[Does he likes]]. Mit [[be]] brauchst du kein [[do]]: [[Are you tired?]] Kurz antworten: [[Yes, I do. No, he doesn’t.]]",
      words: "where = wo; what = was; when = wann; why = warum; who = wer; want = wollen, möchten; yes = ja; no = nein; open = öffnen; start = anfangen; film = Film",
      practice: `Magst du Kaffee? | ___ you like coffee? | Do / Does / Are | Zu [[you]] gehört [[do]].
        Wohnt sie hier? | ___ she live here? | Does / Do / Is | Zu [[she]] gehört [[does]].
        Mag er Tee? | Does he ___ tea? | like / likes / liking | Das -s steckt schon in [[does]].
        Wo arbeitest du? | Where ___ work? | do you / you / are you | Erst das Fragewort, dann [[do]], dann die Person.
        Bist du müde? | ___ you tired? | Are / Do / Does | Mit „sein“ fragst du ohne [[do]].
        Was möchte sie? | What ___ want? | does she / she does / do she | Fragewort, [[does]], Person, Verb.
        Magst du Hunde? Ja. | Yes, I ___. | do / like / am | Die kurze Antwort wiederholt [[do]].
        Wann fängt der Film an? | When does the film ___? | start / starts / starting | Nach [[does]] steht die Grundform.
        Arbeiten sie zu Hause? | ___ they work at home? | Do / Does / Are | Mehrere: [[do]].` },
    { id: "nein", t: 0, name: "Ich weiß es nicht", short: "Verneinen mit [[don’t]]", sheet: "questions", purpose: "Auch zum Verneinen brauchst du [[do]].", rule: "[[don’t]] vor das Verb, bei [[he, she, it]] [[doesn’t]].",
      table: sentence("I ; V:don’t ; know", "She ; V:doesn’t ; know", "They ; V:don’t ; work ; here"),
      examples: `I {V:don’t} know. = Ich weiß es nicht.
        He {V:doesn’t} eat meat. = Er isst kein Fleisch.
        We {V:don’t} have time. = Wir haben keine Zeit.`,
      note: "Nach [[doesn’t]] steht das Verb ohne -s. Nur einmal verneinen: [[I don’t know anything]] oder [[I know nothing]], beides zusammen gilt als Fehler.",
      more: ["„kein“ heißt oft auch nur [[don’t]] beim Verb."],
      words: "know = wissen, kennen; eat = essen; meat = Fleisch; have = haben; time = Zeit; drink = trinken; milk = Milch; speak = sprechen; German = Deutsch; nothing = nichts; anything = etwas, (nicht) irgendetwas",
      practice: `Ich trinke keine Milch. | I ___ drink milk. | don’t / doesn’t / not | Bei [[I]] steht [[don’t]].
        Sie spricht kein Deutsch. | She ___ speak German. | doesn’t / don’t / isn’t | Bei [[she]] steht [[doesn’t]].
        Er weiß es nicht. | He doesn’t ___. | know / knows / knowing | Nach [[doesn’t]] ohne -s.
        Wir haben keine Zeit. | We ___ time. | don’t have / haven’t not / not have | [[don’t]] vor das Verb.
        Ich bin nicht hungrig. | I ___ hungry. | ’m not / don’t / don’t be | Bei „sein“ reicht [[not]].
        Sie (alle) essen kein Fleisch. | They ___ meat. | don’t eat / doesn’t eat / eat not | Mehrere: [[don’t]].
        Ich weiß nichts. | I don’t know ___. | anything / nothing / no | Nur einmal verneinen: [[don’t … anything]].
        Tom arbeitet nicht hier. | Tom ___ here. | doesn’t work / don’t work / works not | Tom ist „er“: [[doesn’t]].
        Was heißt das? | She doesn’t like coffee. | Sie mag keinen Kaffee. / Sie macht keinen Kaffee. / Mag sie keinen Kaffee? | [[does]] ist hier nur Hilfswort, die Bedeutung steckt in [[like]].` },
    { id: "mein", t: 0, name: "Mein und dein", short: "[[my, your, his, her]] und [[’s]]", sheet: "pronouns", purpose: "Sag, wem etwas gehört.", rule: "[[my, your, his, her]] ändern sich nie. Bei Namen und Personen hängst du [[’s]] an.",
      table: table("", "[[I]]|ich ; [[{V:my} car]]|mein Auto ; [[we]]|wir ; [[{V:our} car]]|unser Auto", "[[you]]|du ; [[{V:your} car]]|dein Auto ; [[you]]|ihr, Sie ; [[{V:your} car]]|euer, Ihr Auto", "[[he]]|er ; [[{V:his} car]]|sein Auto ; [[they]]|sie (alle) ; [[{V:their} car]]|ihr Auto", "[[she]]|sie ; [[{V:her} car]]|ihr Auto ; [[it]]|es ; [[{V:its} name]]|sein Name"),
      examples: `This is {V:my} brother. = Das ist mein Bruder.
        {V:Her} name is Anna. = Ihr Name ist Anna.
        Tom{V:’s} car is new. = Toms Auto ist neu.`,
      note: "[[his]] oder [[her]]? Das hängt nur vom Besitzer ab: [[his]] bei einem Mann, [[her]] bei einer Frau. Endet die Mehrzahl auf -s, kommt nur ein Apostroph dazu: [[my friends’ house]]. Sonst [[’s]]: [[the children’s room]].",
      more: ["[[its]] (sein) hat keinen Apostroph, [[it’s]] heißt „es ist“."],
      words: "car = Auto; name = Name; brother = Bruder; sister = Schwester; new = neu; this = dies, das hier; house = Haus; parents = Eltern",
      practice: `Das ist mein Auto. | This is ___ car. | my / me / mine | Vor dem Nomen steht [[my]].
        Annas Bruder: Sein Name ist Tom. | ___ name is Tom. | His / Her / Its | Es geht um einen Mann: [[his]].
        Anna ist hier. Das ist ihr Auto. | Anna is here. This is ___ car. | her / his / their | Anna ist eine Frau: [[her]].
        Das ist unser Haus. | This is ___ house. | our / us / we | „unser“ ist [[our]].
        Meine Freunde sind hier. Das ist ihr Hund. | My friends are here. This is ___ dog. | their / her / they | Er gehört mehreren: [[their]].
        Annas Auto ist neu. | ___ car is new. | Anna’s / Annas / Anna | Im Englischen mit Apostroph.
        Der Hund ist müde. Sein Name ist Rex. | The dog is tired. ___ name is Rex. | Its / It’s / It | [[it’s]] hieße „es ist“.
        das Haus meiner Eltern | my ___ house | parents’ / parent’s / parents | Mehrere Besitzer: Der Apostroph kommt nach dem s.
        Was heißt das? | It’s her sister. | Das ist ihre Schwester. / Das ist seine Schwester. / Ihre Schwester ist da. | [[her]] gehört zu einer Frau: ihre.` },
    { id: "prices", t: 0, extra: true, name: "Was kostet das?", short: "Preise und Einkaufen", sheet: "numbers", purpose: "Fragen, zahlen, fertig.", rule: "Eine Sache: [[How much is …?]] Mehrere: [[How much are …?]]",
      table: table("", "[[How much {V:is} the book?]] ; Was kostet das Buch?", "[[How much {V:are} the books?]] ; Was kosten die Bücher?", "[[It’s ten pounds.]] ; Es kostet zehn Pfund.", "[[two pounds fifty]] ; £2.50"),
      examples: `How much {V:is} it? = Was kostet das?
        That’s too expensive. = Das ist zu teuer.
        The bill, please. = Die Rechnung, bitte.`,
      note: "Mit Verb geht es auch: [[How much does it cost? It costs ten pounds.]] Anders als im Deutschen bekommen Pfund, Dollar und Euro ein -s: [[one pound, ten pounds, ten euros]].",
      more: ["In Preisen und bei allen Zahlen steht ein Punkt statt unseres Kommas."],
      words: "expensive = teuer; cheap = billig; too = zu; the bill = Rechnung; money = Geld; ticket = Fahrkarte; pay = zahlen",
      practice: `Was kostet das Buch? | How much ___ the book? | is / are / do | Eine Sache: [[is]].
        Was kosten die Bücher? | How much ___ the books? | are / is / does | Mehrere: [[are]].
        Was kostet das? | How ___ is it? | much / many / money | Beim Preis immer [[how much]].
        zehn Pfund | ten ___ | pounds / pound / pound’s | Mehrere Pfund: mit [[-s]].
        Was kostet die Fahrkarte? | How much ___ the ticket cost? | does / is / do | Mit dem Verb [[cost]] brauchst du [[does]].
        Das ist zu teuer. | That’s ___ expensive. | too / two / much | [[too]] ist „zu“, [[two]] ist zwei.
        £2.50 | two pounds ___ | fifty / fifteen / five | 50 ist [[fifty]].
        Die Rechnung, bitte. | The ___, please. | bill / money / ticket | [[bill]] ist die Rechnung.
        Was heißt das? | The tickets are cheap. | Die Fahrkarten sind billig. / Die Fahrkarten sind teuer. / Die Fahrkarte ist billig. | [[cheap]] ist billig, [[tickets]] sind mehrere.` },
    { id: "mix1", t: 0, review: ["be", "artikel", "plural", "numbers", "praesens", "frage", "nein"] },
    { id: "gerade", t: 1, name: "Ich lese gerade", short: "[[I am reading]]", sheet: "continuous", purpose: "Für das, was in diesem Moment passiert, gibt es eine eigene Form.", rule: "[[am, are, is]] und dann das Verb mit [[-ing]].",
      table: timeline("w90-150", "Es läuft gerade.") + sentence("I ; V:am ; V:reading ; a book"),
      examples: `I {V:am} read{V:ing} a book. = Ich lese gerade ein Buch.
        It{V:’s} rain{V:ing}. = Es regnet.
        What {V:are} you do{V:ing}? = Was machst du gerade?`,
      note: "Ein stummes -e fällt weg: [[make, making]]. Nach einem kurzen, betonten Vokal verdoppelt sich ein einzelner Konsonant: [[sit, sitting]], aber [[listen, listening]].",
      more: ["Im Deutschen sagst du „gerade“ oder „ich bin am Lesen“, oft gar nichts. Im Englischen ist diese Form Pflicht, wenn etwas jetzt läuft."],
      words: "read = lesen; it rains = es regnet; do = tun, machen; make = machen, herstellen; sit = sitzen; run = laufen, rennen; listen = zuhören; on the bus = im Bus; now = jetzt; cook = kochen",
      practice: `Ich koche gerade. | I ___ now. | am cooking / cook / am cook | Jetzt gerade: [[am]] und [[-ing]].
        Sie liest gerade. | She ___ now. | is reading / reads / reading | Es braucht beides, [[is]] und [[-ing]].
        Es regnet. (Schau aus dem Fenster!) | It ___. | is raining / rains / is rain | Es passiert jetzt.
        Was machst du gerade? | What are you ___? | doing / do / does | Nach [[are]] steht hier [[-ing]].
        Wir sitzen im Bus. | We are ___ on the bus. | sitting / siting / sit | Kurzer Vokal: Das t verdoppelt sich.
        Er macht gerade Kaffee. | He is ___ coffee. | making / makeing / make | Das stumme e fällt weg.
        Hörst du gerade zu? | ___ you listening? | Are / Do / Does | Die [[-ing]]-Form fragt mit [[be]], nicht mit [[do]].
        Die Kinder rennen gerade. | The children ___. | are running / is running / run | Mehrere, gerade jetzt: [[are running]].
        Ich arbeite gerade nicht. | I ___ now. | ’m not working / don’t working / not working | [[not]] steht nach [[am]].` },
    { id: "immer", t: 1, name: "Immer oder gerade?", short: "[[I work]] oder [[I am working]]", sheet: "continuous", purpose: "Die zwei Formen, die Deutsche am häufigsten verwechseln.", rule: "Gewohnheit und Dauerzustand: [[I work]]. Jetzt gerade oder nur vorübergehend: [[I am working]].",
      table: timeline("d20-180", "[[I drink tea.]] Ich trinke (immer) Tee.") + timeline("w90-150", "[[I’m drinking tea.]] Ich trinke gerade Tee."),
      examples: `I usually drink tea. = Ich trinke meistens Tee.
        Today I{V:’m} drink{V:ing} coffee. = Heute trinke ich Kaffee.
        I know her. = Ich kenne sie.`,
      note: "Signalwörter helfen: [[always, usually, often, never, every day]] stehen mit der einfachen Form, [[now, at the moment, today]] oft mit [[-ing]]. Verben für Wissen, Mögen und Besitzen stehen fast nie mit [[-ing]]: [[know, like, want, need]].",
      words: "usually = meistens; always = immer; often = oft; never = nie; today = heute; at the moment = im Moment; need = brauchen; Look! = Schau mal!; play = spielen",
      practice: `Ich trinke jeden Tag Tee. | I ___ tea every day. | drink / am drinking / drinks | Jeden Tag: Gewohnheit.
        Schau mal! Er rennt. | Look! He ___. | is running / runs / run | [[Look!]] zeigt: Es passiert jetzt.
        Sie arbeitet oft zu Hause. | She often ___ at home. | works / is working / work | [[often]]: Gewohnheit, und bei [[she]] mit -s.
        Ich weiß es. | I ___. | know / am knowing / knows | [[know]] steht nicht mit [[-ing]].
        Im Moment lesen wir. | At the moment we ___. | are reading / read / reads | [[at the moment]]: gerade jetzt.
        Er trinkt nie Kaffee. | He never ___ coffee. | drinks / is drinking / drink | [[never]]: einfache Form.
        Ich brauche jetzt Zeit. | I ___ time now. | need / am needing / needs | [[need]] steht auch bei [[now]] nicht mit [[-ing]].
        Die Kinder spielen gerade. | The children ___ now. | are playing / play / plays | Gerade jetzt.
        Was heißt das? | She sings. | Sie singt (immer mal wieder). / Sie singt gerade. / Sie sang. | Ohne [[-ing]]: Gewohnheit oder Beruf, nicht der Moment.` },
    { id: "ortzeit", t: 1, name: "Wo und wann?", short: "[[in, on, at]]", sheet: "prepositions", purpose: "Drei kleine Wörter für Ort und Zeit.", rule: "[[in]] für Zeiträume, Orte und Räume, [[on]] für Tage und Flächen, [[at]] für Uhrzeiten und Treffpunkte.",
      table: styledTable("row-heads", " ; Wann? ; Wo?", "[[in]] ; [[in May]]|im Mai ; [[in Berlin]]|in Berlin", "[[on]] ; [[on Monday]]|am Montag ; [[on the table]]|auf dem Tisch", "[[at]] ; [[at six]]|um sechs ; [[at the station]]|am Bahnhof"),
      examples: `The party is {V:on} Friday. = Die Party ist am Freitag.
        I start {V:at} nine. = Ich fange um neun an.
        She’s {V:at} work. = Sie ist bei der Arbeit.`,
      note: "[[in the morning, in the evening]], aber [[at night]] und [[at the weekend]] (in Amerika [[on the weekend]]). „Zu“ heißt bei Bewegung [[to]]: [[I go to work]], aber [[I go home]] ganz ohne [[to]].",
      words: "Monday = Montag; Friday = Freitag; May = Mai; summer = Sommer; table = Tisch; station = Bahnhof; party = Party; morning = Morgen; night = Nacht; six = sechs; nine = neun; home = nach Hause; to = zu, nach; wall = Wand",
      practice: `am Montag | ___ Monday | on / at / in | Tage: [[on]].
        um neun | ___ nine | at / on / in | Uhrzeiten: [[at]].
        im Sommer | ___ summer | in / on / at | Jahreszeiten und Monate: [[in]].
        Das Buch ist auf dem Tisch. | The book is ___ the table. | on / at / in | Eine Fläche: [[on]].
        Ich wohne in Berlin. | I live ___ Berlin. | in / at / on | Städte und Länder: [[in]].
        nachts | ___ night | at / in / on | [[night]] ist die Ausnahme: [[at night]].
        Ich gehe nach Hause. | I go ___. | home / to home / at home | [[home]] steht bei Bewegung ohne [[to]].
        Sie geht zur Arbeit. | She goes ___ work. | to / at / in | Wohin? [[to]].
        am Morgen | ___ the morning | in / at / on | [[in the morning, in the evening]], aber [[at night]].
        Es hängt an der Wand. | It’s ___ the wall. | on / at / in | Auch eine Wand ist eine Fläche: [[on]].` },
    { id: "ihn", t: 1, name: "Mich, ihn, uns", short: "[[me, him, us]]", sheet: "pronouns", purpose: "„Mich“ und „mir“ sind im Englischen dasselbe Wort.", rule: "Nach dem Verb und nach [[to, for, with]] steht die zweite Form: [[me, him, her, us, them]].",
      table: table("", "[[I]]|ich ; [[{V:me}]]|mich, mir ; [[we]]|wir ; [[{V:us}]]|uns", "[[he]]|er ; [[{V:him}]]|ihn, ihm ; [[they]]|sie (alle) ; [[{V:them}]]|sie, ihnen", "[[she]]|sie ; [[{V:her}]]|sie, ihr ; [[you, it]] ; [[you, it]]|bleiben gleich"),
      examples: `I love {V:her}. = Ich liebe sie.
        Can you help {V:me}? = Kannst du mir helfen?
        This is for {V:them}. = Das ist für sie (alle).`,
      note: "Es gibt keinen Unterschied zwischen Dativ und Akkusativ. Beim Geben sind zwei Reihenfolgen üblich: [[Give me the book]] oder [[Give the book to me]]. „Ich bin es“ heißt [[It’s me]].",
      words: "love = lieben; help = helfen; for = für; with = mit; give = geben; see = sehen; call = anrufen; can = können",
      practice: `Ich liebe ihn. | I love ___. | him / he / his | Nach dem Verb: [[him]].
        Kannst du uns helfen? | Can you help ___? | us / we / our | „uns“ ist [[us]].
        Das ist für mich. | This is for ___. | me / I / my | Nach [[for]]: [[me]].
        Sie ruft sie (alle) an. | She calls ___. | them / they / their | „sie“ sind mehrere und stehen nach dem Verb.
        Ich arbeite mit ihr. | I work with ___. | her / she / him | Nach [[with]]: [[her]].
        Er sieht mich. | He sees ___. | me / I / mine | Nach dem Verb: [[me]].
        Gib mir das Buch! | Give ___ the book. | me / I / to me | Steht die Person zuerst, brauchst du kein [[to]].
        Gib es ihm! | Give it to ___. | him / he / his | Nach [[to]]: [[him]].
        Sie wohnen hier. | ___ live here. | They / Them / Their | Wer wohnt hier? Die erste Form.` },
    { id: "folge", t: 1, name: "Erst wer, dann was", short: "Die Wortstellung", sheet: "wordOrder", purpose: "Ohne Fälle zeigt nur die Reihenfolge, wer was tut.", rule: "Wer, Verb, was, wo, wann. Diese Reihenfolge bleibt.",
      table: sentence("Anna|wer ; V:buys|Verb ; bread|was ; at the shop|wo ; on Friday|wann") + sentence("On Friday|wann ; Anna|wer ; V:buys|Verb ; bread|was"),
      examples: `I drink coffee every morning. = Ich trinke jeden Morgen Kaffee.
        Every day I work at home. = Jeden Tag arbeite ich zu Hause.
        She always eats bread. = Sie isst immer Brot.`,
      note: "Die Zeit darf nach vorn, aber dann tauschen Person und Verb nicht: [[Every day I work]], nie [[Every day work I]]. [[always, often, never]] stehen vor dem Verb, bei [[be]] dahinter: [[He is always late.]]",
      more: ["Ort kommt vor Zeit, im Deutschen ist es umgekehrt."],
      words: "buy = kaufen; bread = Brot; dinner = Abendessen; very much = sehr",
      practice: `Jeden Tag arbeite ich zu Hause. | Every day ___ at home. | I work / work I / I working | Person vor Verb, auch wenn die Zeit vorn steht.
        Ich gehe am Montag zum Laden. | I go ___. | to the shop on Monday / on Monday to the shop / on Monday the shop | Ort vor Zeit.
        Sie trinkt nie Kaffee. | She ___ coffee. | never drinks / drinks never / never drink | [[never]] steht vor dem Verb.
        Er ist immer müde. | He ___ tired. | is always / always is / always | Bei [[be]] steht [[always]] dahinter.
        Ich mag Brot sehr. | I like ___. | bread very much / very much bread / very bread | Nichts drängt sich zwischen Verb und „was“.
        Der Hund sieht den Mann. | ___ sees the man. | The dog / The man / Him | Wer sieht, steht vorn. Vertauscht sähe der Mann den Hund.
        Am Freitag kauft Anna Brot. | On Friday ___ bread. | Anna buys / buys Anna / Anna buy | Person vor Verb.
        Wir essen oft zu Hause. | We ___ at home. | often eat / eat often always / often eats | [[often]] steht vor dem Verb.
        Was heißt das? | The child calls the dog. | Das Kind ruft den Hund. / Den Hund ruft es nicht. / Das Kind ruft der Hund. | Wer vorn steht, tut es.` },
    { id: "mix2", t: 1, review: ["mein", "prices", "gerade", "immer", "ortzeit", "ihn", "folge"] },
    { id: "ed", t: 2, name: "Gestern", short: "Die Vergangenheit mit [[-ed]]", sheet: "tenses", purpose: "Erzähl, was war und vorbei ist.", rule: "Häng [[-ed]] an. Die Form ist für alle Personen gleich.",
      table: timeline("p50", "vorbei") + change("work ; work{V:ed} ; arbeiten", "live ; live{V:d} ; leben", "stop ; stop{V:ped} ; anhalten", "study ; stud{V:ied} ; lernen, studieren"),
      examples: `I work{V:ed} yesterday. = Ich habe gestern gearbeitet.
        She call{V:ed} me last week. = Sie hat mich letzte Woche angerufen.
        It {V:was} cold. = Es war kalt.`,
      note: "Zu [[be]]: [[I was, he was]], aber [[you were, we were, they were]].",
      more: ["„Ich habe gestern gearbeitet“ heißt [[I worked yesterday]], ohne [[have]].", "Das -ed klingt nach t oder d wie „id“ ([[wanted]]), sonst nur wie t oder d."],
      words: "yesterday = gestern; last week = letzte Woche; cold = kalt; stop = anhalten; study = lernen, studieren; ago = vor (Zeit); year = Jahr",
      practice: `Ich habe gestern gekocht. | I ___ yesterday. | cooked / have cooked / cook | Gestern ist vorbei: nur [[-ed]], ohne [[have]].
        Sie wohnte in Berlin. | She ___ in Berlin. | lived / lives / liveed | Nach -e kommt nur ein [[-d]].
        Wir waren müde. | We ___ tired. | were / was / are | [[we]] steht mit [[were]].
        Es war kalt. | It ___ cold. | was / were / is | [[it]] steht mit [[was]].
        Der Bus hielt an. | The bus ___. | stopped / stoped / stops | Kurzer Vokal: Das p verdoppelt sich.
        Er hat mich letzte Woche angerufen. | He ___ me last week. | called / has called / calls | [[last week]] ist vorbei: nur [[-ed]].
        Tom hat letztes Jahr gelernt. | Tom ___ last year. | studied / studyed / studies | Aus -y wird [[-ied]].
        vor zwei Jahren | two years ___ | ago / before / for | [[ago]] steht hinter der Zeit.
        Sie waren zu Hause. | They ___ at home. | were / was / are | [[they]] steht mit [[were]].` },
    { id: "went", t: 2, name: "Ging, sah, kaufte", short: "Unregelmäßige Verben", sheet: "irregular", purpose: "Die häufigsten Verben haben eine eigene Form.", rule: "Diese Formen lernst du als Wort. Auch sie sind für alle Personen gleich.",
      table: change("go ; {V:went} ; gehen", "have ; {V:had} ; haben", "see ; {V:saw} ; sehen", "come ; {V:came} ; kommen", "buy ; {V:bought} ; kaufen", "eat ; {V:ate} ; essen"),
      examples: `We {V:went} home. = Wir gingen nach Hause.
        I {V:saw} him yesterday. = Ich habe ihn gestern gesehen.
        She {V:had} no time. = Sie hatte keine Zeit.`,
      note: "Viele sind mit dem Deutschen verwandt: [[drink, drank]] (trank), [[sing, sang]] (sang), [[give, gave]] (gab). Die Liste mit den wichtigsten findest du beim Nachschlagen.",
      words: "go, went = gehen, ging; come, came = kommen, kam; drink, drank = trinken, trank; give, gave = geben, gab",
      practice: `Ich ging nach Hause. | I ___ home. | went / goed / go | [[go]] wird zu [[went]].
        Sie sah mich. | She ___ me. | saw / seed / sees | [[see]] wird zu [[saw]].
        Wir haben Brot gekauft. | We ___ bread. | bought / buyed / buy | [[buy]] wird zu [[bought]].
        Er kam spät. | He ___ late. | came / comed / comes | [[come]] wird zu [[came]].
        Sie hatten einen Hund. | They ___ a dog. | had / haved / have | [[have]] wird zu [[had]].
        Ich habe gestern Fleisch gegessen. | I ___ meat yesterday. | ate / eated / eat | [[eat]] wird zu [[ate]].
        Er gab mir das Buch. | He ___ me the book. | gave / gived / gives | [[give]] wird zu [[gave]], wie „gab“.
        Wir tranken Tee. | We ___ tea. | drank / drinked / drink | [[drink]] wird zu [[drank]], wie „trank“.
        Sie ging zur Arbeit. | She ___ to work. | went / wents / goes | Auch bei [[she]] ohne -s.` },
    { id: "time", t: 2, extra: true, name: "Wie spät ist es?", short: "Die Uhrzeit", sheet: "numbers", purpose: "Uhrzeiten sagen und sich verabreden.", rule: "Bis halb steht [[past]], danach [[to]]: [[ten past two, ten to three]].",
      table: table("", "[[It’s two o’clock.]] ; 2:00", "[[ten {V:past} two]] ; 2:10", "[[quarter {V:past} two]] ; 2:15", "[[{V:half past} two]] ; 2:30", "[[quarter {V:to} three]] ; 2:45"),
      examples: `What time is it? = Wie spät ist es?
        It’s half past five. = Es ist halb sechs.
        I start work {V:at} eight. = Ich fange um acht an zu arbeiten.`,
      note: "Die Falle: [[half past two]] ist eine halbe Stunde nach zwei, also halb drei. [[am]] ist die Zeit bis zum Mittag, [[pm]] danach: [[8 am, 8 pm]].",
      more: ["Im Alltag zählt man nur bis zwölf.", "[[o’clock]] steht nur bei vollen Stunden. Leichter geht es oft mit zwei Zahlen: [[two thirty]]."],
      words: "start = anfangen; work = Arbeit; o’clock = Uhr; quarter = Viertel; half = halb; noon = Mittag; midnight = Mitternacht",
      practice: `Es ist halb drei. | It’s half past ___. | two / three / four | Eine halbe Stunde nach zwei.
        Es ist halb sechs. | It’s half past ___. | five / six / seven | Eine halbe Stunde nach fünf.
        Es ist Viertel nach vier. | It’s quarter ___ four. | past / to / at | Nach der vollen Stunde: [[past]].
        Es ist Viertel vor neun. | It’s quarter ___ nine. | to / past / at | Vor der vollen Stunde: [[to]].
        um acht Uhr | ___ eight o’clock | at / on / in | Uhrzeiten stehen mit [[at]].
        Es ist sieben Uhr. | It’s seven ___. | o’clock / clock / hours | Volle Stunde: [[o’clock]].
        Wie spät ist es? | What ___ is it? | time / clock / hour | Man fragt nach der Zeit: [[what time]].
        um 20 Uhr | at 8 ___ | pm / am / past | Nach dem Mittag: [[pm]].
        Was heißt das? | It’s ten to nine. | 8:50 / 9:10 / 10:09 | Zehn Minuten vor neun.` },
    { id: "did", t: 2, name: "Hast du ihn gesehen?", short: "Fragen und Verneinen mit [[did]]", sheet: "questions", purpose: "Fragen und Nein in der Vergangenheit.", rule: "[[did]] trägt die Vergangenheit, das Verb steht in der Grundform.",
      table: sentence("V:Did ; you ; see ; him?", "I ; V:didn’t ; see ; him"),
      examples: `{V:Did} you see him? = Hast du ihn gesehen?
        She {V:didn’t} come. = Sie ist nicht gekommen.
        Where {V:did} you go? = Wohin bist du gegangen?`,
      note: "Nie doppelt: [[Did you see]], nicht [[Did you saw]]. [[did]] ist für alle Personen gleich. Mit [[was]] und [[were]] geht es ohne [[did]]: [[Were you at home?]]",
      words: "sleep = schlafen; well = gut",
      practice: `Hast du angerufen? | ___ you call? | Did / Do / Have | Vergangenheit: [[did]].
        Hast du ihn gesehen? | Did you ___ him? | see / saw / seen | Nach [[did]] steht die Grundform.
        Er ist nicht gekommen. | He ___ come. | didn’t / doesn’t / wasn’t | [[didn’t]] für alle Personen.
        Wir haben kein Brot gekauft. | We didn’t ___ bread. | buy / bought / buying | Nach [[didn’t]] steht die Grundform.
        Warst du zu Hause? | ___ you at home? | Were / Did / Was | Bei „sein“ ohne [[did]], und [[you]] steht mit [[were]].
        Wohin ist sie gegangen? | Where did she ___? | go / went / goes | Nach [[did]] steht die Grundform.
        Was hast du gegessen? | What ___ eat? | did you / you did / do you | Fragewort, [[did]], Person, Verb.
        Hast du gut geschlafen? | Did you ___ well? | sleep / slept / sleeping | Nach [[did]] steht die Grundform.
        Es war nicht kalt. | It ___ cold. | wasn’t / didn’t / didn’t was | Bei „sein“ ohne [[did]].` },
    { id: "mix3", t: 2, review: ["ed", "went", "time", "did"] },
    { id: "perfekt", t: 2, name: "Ich habe ihn verloren", short: "[[I have lost it]]", sheet: "tenses", purpose: "Es ist passiert, und man merkt es noch jetzt.", rule: "[[have]] oder [[has]] und dann die dritte Form des Verbs.",
      table: timeline("s50-120", "Vergangenes mit Wirkung bis jetzt") + sentence("I ; V:have ; V:lost ; my key"),
      examples: `I {V:have lost} my key. = Ich habe meinen Schlüssel verloren. (Er ist weg.)
        She {V:has} just {V:called}. = Sie hat gerade angerufen.
        {V:Have} you ever {V:been} to Rome? = Warst du schon einmal in Rom?`,
      note: "Immer mit [[have]], nie mit „sein“: [[He has come]], er ist gekommen.",
      forms: table("", "[[go]]|gehen ; [[went]] ; [[gone]]", "[[see]]|sehen ; [[saw]] ; [[seen]]", "[[be]]|sein ; [[was]] ; [[been]]"),
      more: ["Bei Verben mit -ed ist die dritte Form gleich der zweiten: [[called, called]].", "[[He has been to Rome]]: Er war dort und ist zurück. [[He has gone to Rome]]: Er ist noch dort."],
      words: "lose, lost, lost = verlieren; key = Schlüssel; just = gerade eben; ever = jemals; never = noch nie; already = schon; yet = schon, noch (nicht); eat, ate, eaten = essen; Rome = Rom; arrive = ankommen",
      practice: `Ich habe meinen Schlüssel verloren. Er ist weg. | I ___ my key. | have lost / have lose / am lost | [[have]] und die dritte Form [[lost]].
        Sie hat gerade angerufen. | She ___ just called. | has / have / is | Bei [[she]] steht [[has]].
        Warst du schon einmal in Rom? | Have you ever ___ to Rome? | been / was / be | Die dritte Form von [[be]] ist [[been]].
        Ich habe ihn noch nie gesehen. | I have never ___ him. | seen / saw / see | [[see, saw, seen]]: Nach [[have]] steht die dritte.
        Er ist schon angekommen. | He ___ already arrived. | has / is / have | Immer mit [[have]], nie mit „sein“.
        Wir haben schon gegessen. | We have already ___. | eaten / ate / eat | [[eat, ate, eaten]].
        Hast du sie schon angerufen? | ___ you called her yet? | Have / Did / Are | Nach [[called … yet]] fragt [[have]].
        Sie sind noch nicht gekommen. | They ___ come yet. | haven’t / aren’t / hasn’t | Mehrere: [[haven’t]].
        Was heißt das? | I’ve lost my key. | Mein Schlüssel ist jetzt weg. / Früher verlor ich oft Schlüssel. / Ich verliere gleich meinen Schlüssel. | Die Form zeigt: Es wirkt bis jetzt.` },
    { id: "wahl", t: 2, name: "Vorbei oder nicht?", short: "[[I did]] oder [[I have done]]", sheet: "tenses", purpose: "Im Deutschen fast egal, im Englischen eine echte Wahl.", rule: "Ist klar, wann es war, oder erzählst du eine Geschichte, nimm [[I did]]. Zählt nur, dass es bis heute passiert ist, nimm [[I have done]].",
      table: timeline("p50", "[[I saw him yesterday.]] Der Zeitpunkt ist genannt.") + timeline("s50-120", "[[I have seen him.]] Kein Zeitpunkt, wichtig ist das Ergebnis."),
      examples: `I bought a car last year. = Ich habe letztes Jahr ein Auto gekauft.
        I{V:’ve bought} a car. = Ich habe ein Auto gekauft. (Da steht es.)
        When {V:did} you {V:see} him? = Wann hast du ihn gesehen?`,
      note: "Mit [[yesterday, last week, two years ago, in 2010]] und in Fragen mit [[when]] steht kein [[have]]. Ausnahme: [[since]] davor, [[since yesterday]].",
      more: ["Mit [[ever, never, just, already, yet, so far]] steht es meist.", "In Amerika hört man auch dort oft die einfache Form."],
      words: "do, did, done = tun; so far = bisher; buy, bought, bought = kaufen",
      practice: `Ich habe ihn gestern gesehen. | I ___ him yesterday. | saw / have seen / see | [[yesterday]] nennt die Zeit: ohne [[have]].
        Ich habe Rom noch nie gesehen. | I ___ Rome. | have never seen / never see / am never seen | [[never]] bis heute: mit [[have]].
        Wann hast du das Auto gekauft? | When ___ the car? | did you buy / have you bought / you bought | [[when]] fragt nach dem Zeitpunkt: [[did]].
        Wir waren letztes Jahr in Rom. | We ___ in Rome last year. | were / have been / are | [[last year]]: ohne [[have]].
        Sie hat bisher drei Bücher gelesen. | She ___ three books so far. | has read / read / reads | [[so far]] reicht bis jetzt.
        Er hat vor zwei Tagen angerufen. | He ___ two days ago. | called / has called / calls | [[ago]] nennt die Zeit.
        Hast du jemals Fleisch gegessen? | ___ meat? | Have you ever eaten / Did you eat ever / Do you ever ate | [[ever]]: irgendwann bis heute.
        Ich habe 2010 in Berlin gewohnt. | I ___ in Berlin in 2010. | lived / have lived / live | Ein Jahr ist genannt: ohne [[have]].
        Schau mal, ich habe ein Auto gekauft! | Look, I ___ a car! | ’ve bought / buy / ’m bought | Das Ergebnis steht da: mit [[have]].` },
    { id: "seit", t: 2, name: "Seit drei Jahren", short: "[[for]] und [[since]]", sheet: "tenses", purpose: "„Ich wohne seit drei Jahren hier“ ist im Englischen keine Gegenwart.", rule: "Was bis jetzt andauert, steht mit [[have]]. [[for]] nennt die Dauer, [[since]] den Anfang.",
      table: timeline("s40-120", "seit 2020, bis jetzt") + table("[[for]] ; [[since]]", "[[for three years]]|drei Jahre lang ; [[since 2020]]|seit 2020", "[[for a week]]|eine Woche lang ; [[since Monday]]|seit Montag"),
      examples: `I {V:have lived} here {V:for} three years. = Ich wohne seit drei Jahren hier.
        She{V:’s known} him {V:since} May. = Sie kennt ihn seit Mai.
        How long {V:have} you {V:been} here? = Wie lange bist du schon hier?`,
      note: "Läuft eine Tätigkeit noch, nimmt man gern [[have been]] und -ing: [[I’ve been waiting for an hour]] (ich warte seit einer Stunde).",
      more: ["[[I live here for three years]] ist ein typischer deutscher Fehler.", "Ist es vorbei, steht [[for]] mit der Vergangenheit: [[I lived there for three years]] (drei Jahre lang)."],
      words: "how long = wie lange; know, knew, known = kennen, wissen; wait = warten; week = Woche; year = Jahr",
      practice: `Ich wohne seit drei Jahren hier. | I ___ here for three years. | have lived / live / am living | Bis jetzt: mit [[have]].
        seit Montag | ___ Monday | since / for / from | [[Monday]] ist der Anfang: [[since]].
        seit zwei Wochen | ___ two weeks | for / since / ago | Zwei Wochen sind eine Dauer: [[for]].
        Sie ist seit gestern hier. | She ___ here since yesterday. | has been / is / was | Bis jetzt: [[has been]].
        Wie lange kennst du ihn? | How long ___ him? | have you known / do you know / are you knowing | Bis jetzt: mit [[have]].
        Er arbeitet seit 2020 hier. | He has worked here ___ 2020. | since / for / in | 2020 ist der Anfang: [[since]].
        Ich warte seit einer Stunde. | I’ve been ___ for an hour. | waiting / wait / waited | Nach [[have been]] steht hier [[-ing]].
        Wir haben den Hund seit einem Jahr. | We’ve had the dog ___ a year. | for / since / ago | Ein Jahr ist eine Dauer: [[for]].
        Was heißt das? | I’ve been here for a week. | Ich bin seit einer Woche hier. / Ich bleibe noch eine Woche. / Ich war vor einer Woche hier. | [[have been]] reicht bis jetzt.` },
    { id: "mix4", t: 2, review: ["perfekt", "wahl", "seit"] },
    { id: "will", t: 3, name: "Morgen", short: "[[going to]] und [[will]]", sheet: "tenses", purpose: "Drei Wege, über morgen zu reden.", rule: "Plan oder klare Anzeichen: [[going to]]. Spontan, versprochen oder vermutet: [[will]].",
      table: timeline("p160") + table("", "[[I’m {V:going to} cook.]]|Ich habe es vor.", "[[I{V:’ll} help you.]]|Ich entscheide es gerade.", "[[I{V:’m} meet{V:ing} Tom at six.]]|Es ist fest verabredet."),
      examples: `We’re {V:going to} buy a house. = Wir wollen ein Haus kaufen.
        I think it {V:will} rain. = Ich glaube, es wird regnen.
        I{V:’ll} call you tomorrow. = Ich rufe dich morgen an.`,
      note: "[[I will]] heißt „ich werde“, nicht „ich will“. Das wäre [[I want to]]. Verneint: [[won’t]].",
      more: ["Die einfache Gegenwart steht bei Fahrplänen: [[The train leaves at six.]] Und nach [[when]] und [[if]]: [[When I get home, I’ll call you.]]"],
      words: "tomorrow = morgen; think = glauben, denken; meet = treffen; train = Zug; leave = abfahren, weggehen; phone = Telefon; get = bekommen, holen",
      practice: `Ich habe vor, zu kochen. | I’m ___ cook. | going to / will / go to | Ein Plan: [[going to]].
        Es klingelt. Ich gehe ran! | The phone! I ___ get it. | ’ll / ’m going to / want | Spontan entschieden: [[will]].
        Schau, die Wolken! Es wird gleich regnen. | Look! It’s ___ rain. | going to / will / go | Du siehst die Anzeichen: [[going to]].
        Ich will nach Hause gehen. | I ___ go home. | want to / will / would | [[will]] ist nicht „will“.
        Ich verspreche es: Ich rufe dich an. | I ___ call you. | ’ll / want / am | Ein Versprechen: [[will]].
        Sie wird nicht kommen. | She ___ come. | won’t / willn’t / wants not | [[will not]] wird zu [[won’t]].
        Ich treffe Tom um sechs, es ist verabredet. | I’m ___ Tom at six. | meeting / meet / met | Fest verabredet: [[-ing]].
        Was hast du morgen vor? | What are you ___ do tomorrow? | going to / will / want to | Nach [[are you]] passt nur [[going to]].
        Was heißt das? | I will work. | Ich werde arbeiten. / Ich will arbeiten. / Ich arbeite gern. | [[will]] ist „werde“.` },
    { id: "modal", t: 3, name: "Können und müssen", short: "[[can, must, should]]", sheet: "modal", purpose: "Dürfen, müssen, sollen und eine berühmte Falle.", rule: "Nach [[can, must, should]] steht das Verb ohne [[to]], und sie bekommen nie ein [[-s]].",
      table: table("", "[[can]]|können, dürfen ; [[can’t]]|nicht können, nicht dürfen", "[[must, have to]]|müssen ; [[don’t have to]]|nicht müssen", "[[should]]|sollte ; [[{V:mustn’t}]]|nicht dürfen!"),
      examples: `She {V:can} swim. = Sie kann schwimmen.
        You {V:should} sleep. = Du solltest schlafen.
        You {V:mustn’t} smoke here. = Du darfst hier nicht rauchen.`,
      note: "Nur [[have to]] ist ein normales Verb: [[she has to]]. [[You mustn’t]] heißt „du darfst nicht“. „Du musst nicht“ ist [[you don’t have to]].",
      forms: table("", "[[I can]]|kann ; [[I could]]|konnte", "[[I have to]]|muss ; [[I had to]]|musste"),
      more: ["Im Alltag sagt man für „müssen“ meist [[have to]]."],
      words: "swim = schwimmen; smoke = rauchen; could = konnte, könnte; stay = bleiben",
      practice: `Er kann schwimmen. | He ___ swim. | can / cans / can to | [[can]] bleibt immer gleich.
        Du darfst hier nicht rauchen. | You ___ smoke here. | mustn’t / don’t have to / don’t must | „nicht dürfen“ ist [[mustn’t]].
        Du musst heute nicht arbeiten. | You ___ work today. | don’t have to / mustn’t / can’t | „nicht müssen“ ist [[don’t have to]].
        Du solltest nach Hause gehen. | You should ___ home. | go / to go / going | Nach [[should]] ohne [[to]].
        Sie muss warten. | She ___ wait. | has to / have to / musts | [[have to]] wird bei [[she]] zu [[has to]].
        Ich musste gestern arbeiten. | I ___ work yesterday. | had to / musted / must | [[must]] hat keine Vergangenheit, dafür steht [[had to]].
        Kannst du mir helfen? | ___ you help me? | Can / Do / Do you can | [[can]] fragt ohne [[do]].
        Ich konnte nicht schlafen. | I ___ sleep. | couldn’t / didn’t can / can’t | [[can]] wird in der Vergangenheit zu [[could]].
        Was heißt das? | You mustn’t go. | Du darfst nicht gehen. / Du musst nicht gehen. / Du musst gehen. | Die Falle: [[mustn’t]] ist ein Verbot.` },
    { id: "steigern", t: 3, name: "Größer, am größten", short: "Vergleichen", sheet: "adjectives", purpose: "Vergleiche Dinge und Menschen.", rule: "Kurze Wörter: [[-er, -est]]. Lange Wörter: [[more, most]].",
      table: table(" ; als ; am …", "[[old]]|alt ; [[old{V:er} than]] ; [[the old{V:est}]]", "[[big]]|groß ; [[bigg{V:er} than]] ; [[the bigg{V:est}]]", "[[expensive]]|teuer ; [[{V:more} expensive than]] ; [[the {V:most} expensive]]", "[[good]]|gut ; [[{V:better} than]] ; [[the {V:best}]]", "[[bad]]|schlecht ; [[{V:worse} than]] ; [[the {V:worst}]]"),
      examples: `Tom is old{V:er} than me. = Tom ist älter als ich.
        This is the {V:best} café. = Das ist das beste Café.
        It’s {V:as} cold {V:as} yesterday. = Es ist so kalt wie gestern.`,
      note: "Das Adjektiv selbst ändert sich nie: [[a big car, two big cars]]. Wörter auf -y zählen als kurz: [[easy, easier]].",
      more: ["„als“ heißt [[than]], „so … wie“ [[as … as]].", "Nie beides: [[more older]] gibt es nicht."],
      words: "big = groß; expensive = teuer; good = gut; bad = schlecht; easy = leicht; than = als",
      practice: `Mein Auto ist älter als deins. | My car is ___ than your car. | older / more old / oldest | Kurzes Wort: [[-er]].
        Das Haus ist teurer. | The house is ___. | more expensive / expensiver / most expensive | Langes Wort: [[more]].
        der größte Hund | the ___ dog | biggest / most big / bigger | Kurzes Wort: [[-est]], und das g verdoppelt sich.
        Der Tee ist besser als der Kaffee. | The tea is ___ than the coffee. | better / gooder / more good | [[good, better, best]].
        Berlin ist größer als Rom. | Berlin is bigger ___ Rome. | than / as / then | „als“ beim Vergleich ist [[than]].
        Er ist so alt wie ich. | He is as old ___ me. | as / than / like | „so … wie“ ist [[as … as]].
        das schlechteste Buch | the ___ book | worst / baddest / worse | [[bad, worse, worst]].
        zwei große Häuser | two ___ houses | big / bigs / bigger | Das Adjektiv bekommt keine Endung.
        Deutsch ist leichter. | German is ___. | easier / more easy / easyer | Wörter auf -y: [[-ier]].` },
    { id: "ly", t: 3, name: "Langsam, aber gut", short: "Wie tut man etwas? [[-ly]]", sheet: "adjectives", purpose: "Im Deutschen ein Wort, im Englischen zwei.", rule: "Beschreibst du ein Ding: [[slow]]. Beschreibst du, wie jemand etwas tut: [[slowly]].",
      table: table("Wie ist es? ; Wie tut man es?", "[[a slow car]]|ein langsames Auto ; [[He drives slow{V:ly}.]]|Er fährt langsam.", "[[a good book]]|ein gutes Buch ; [[She sings {V:well}.]]|Sie singt gut."),
      examples: `Please speak slow{V:ly}. = Bitte sprich langsam.
        She speaks English {V:well}. = Sie spricht gut Englisch.
        He works {V:hard}. = Er arbeitet hart.`,
      note: "[[good]] wird zu [[well]]. Ohne -ly bleiben [[fast]] (schnell), [[hard]] (hart) und [[late]] (spät). Nach [[be, look, feel, sound, taste]] steht das Adjektiv: [[It tastes good]].",
      more: ["[[hardly]] heißt „kaum“!"],
      words: "slow = langsam; drive = fahren; English = Englisch; sing = singen; quiet = leise; fast = schnell; hard = hart; look = aussehen; taste = schmecken; hardly = kaum",
      practice: `Er fährt langsam. | He drives ___. | slowly / slow / slowest | Wie fährt er? Mit [[-ly]].
        ein langsamer Bus | a ___ bus | slow / slowly / slowliest | Es beschreibt den Bus: ohne [[-ly]].
        Sie spricht gut Deutsch. | She speaks German ___. | well / good / goodly | [[good]] wird zu [[well]].
        Er rennt schnell. | He runs ___. | fast / fastly / faster | [[fast]] bleibt gleich.
        Sprich bitte leise. | Speak ___, please. | quietly / quiet / quieter | Wie sprechen? Mit [[-ly]].
        Der Tee schmeckt gut. | The tea tastes ___. | good / well / goodly | Nach [[taste]] steht das Adjektiv.
        Wir haben hart gearbeitet. | We worked ___. | hard / hardly / harder | [[hardly]] hieße „kaum“.
        Du siehst müde aus. | You look ___. | tired / tiredly / tire | Nach [[look]] steht das Adjektiv.
        Was heißt das? | He hardly works. | Er arbeitet kaum. / Er arbeitet hart. / Er arbeitet gut. | [[hardly]] ist „kaum“, „hart“ ist [[hard]].` },
    { id: "some", t: 3, name: "Etwas, viel, wenig", short: "[[some, any, much, many]]", sheet: "amounts", purpose: "Mengen, auch wenn man sie nicht zählen kann.", rule: "Zählbar: [[many]]. Nicht zählbar: [[much]]. [[some]] in Aussagen, [[any]] in Fragen und bei Nein.",
      table: table(" ; zählbar ; nicht zählbar", "viel ; [[many books]] ; [[much time]]", "wenig ; [[few books]] ; [[little time]]", "ein paar, etwas ; [[some books]] ; [[some milk]]", "immer richtig ; [[a lot of books]] ; [[a lot of time]]"),
      examples: `I need {V:some} milk. = Ich brauche etwas Milch.
        Do you have {V:any} questions? = Hast du Fragen?
        How {V:much} money do you have? = Wie viel Geld hast du?`,
      note: "[[much]] steht vor allem in Fragen und bei Nein, sonst sagt man [[a lot of]]: [[I have a lot of time]]. Beim Anbieten und Bitten nimmt man auch in Fragen [[some]]: [[Would you like some tea?]]",
      more: ["Nicht zählbar sind auch [[information, advice, news, furniture]] (Möbel): kein [[a]], keine Mehrzahl."],
      words: "question = Frage; money = Geld; water = Wasser; information = Information, Informationen; would you like = möchtest du",
      practice: `Wie viele Bücher hast du? | How ___ books do you have? | many / much / any | Bücher kann man zählen: [[many]].
        Wie viel Zeit haben wir? | How ___ time do we have? | much / many / some | Zeit ist nicht zählbar: [[much]].
        Ich habe kein Geld. | I don’t have ___ money. | any / some / no | Nach [[don’t]] steht [[any]].
        Ich brauche etwas Wasser. | I need ___ water. | some / any / many | Aussage: [[some]].
        Hast du Fragen? | Do you have ___ questions? | any / much / a | In der Frage: [[any]].
        Möchtest du etwas Tee? | Would you like ___ tea? | some / many / much | Beim Anbieten: [[some]].
        Wir haben wenig Zeit. | We have ___ time. | little / few / many | Nicht zählbar: [[little]].
        Sie hat viele Freunde. | She has ___ friends. | a lot of / much / a lot | [[a lot of]] passt immer, [[of]] gehört dazu.
        Ich brauche Informationen. | I need some ___. | information / informations / an information | [[information]] hat keine Mehrzahl.` },
    { id: "mix5", t: 3, review: ["numbers", "will", "modal", "steigern", "ly", "some"] },
    { id: "if", t: 4, name: "Wenn und würde", short: "Sätze mit [[if]]", sheet: "conditional", purpose: "Was passiert, wenn, und was wäre, wenn.", rule: "Heißt [[if]] „wenn“, steht in diesem Teil kein [[will]] und kein [[would]].",
      table: table("Wenn … ; dann …", "[[If it rains,]]|möglich ; [[I {V:will} stay here.]]|bleibe ich hier", "[[If I {V:had} time,]]|nur gedacht ; [[I {V:would} help you.]]|würde ich dir helfen"),
      examples: `If you call me, I{V:’ll} come. = Wenn du mich anrufst, komme ich.
        If I {V:were} you, I{V:’d} wait. = An deiner Stelle würde ich warten.
        What {V:would} you do? = Was würdest du tun?`,
      note: "Möglich: Gegenwart und [[will]]. Nur gedacht: Vergangenheit und [[would]].",
      more: ["Bei [[be]] sagt man oft [[were]] für alle.", "„Wenn“ für etwas Sicheres ist [[when]]: [[When I get home, I’ll call you]].", "Für Verpasstes: [[If I had known, I would have come]]."],
      words: "if = wenn, falls; when = wenn (sicher), wann; would = würde; happy = glücklich",
      practice: `Wenn es regnet, bleibe ich zu Hause. | If it ___, I’ll stay at home. | rains / will rain / would rain | Kein [[will]] im [[if]]-Teil.
        Wenn du anrufst, helfe ich dir. | If you call, I ___ you. | ’ll help / helped / would helped | Möglich: [[will]] im Hauptteil.
        Wenn ich Zeit hätte, würde ich kommen. | If I ___ time, I would come. | had / would have / will have | Nur gedacht: Vergangenheit im [[if]]-Teil.
        Wenn ich Geld hätte, würde ich ein Auto kaufen. | If I had money, I ___ a car. | would buy / will buy / bought | Nur gedacht: [[would]] im Hauptteil.
        An deiner Stelle würde ich gehen. | If I ___ you, I’d go. | were / am / would be | Fester Ausdruck: [[If I were you]].
        Was würdest du tun? | What ___ you do? | would / will / did | „würde“ ist [[would]].
        Wenn sie kommt, essen wir. (falls) | ___ she comes, we’ll eat. | If / When / Would | „falls“ ist [[if]].
        Wenn ich nach Hause komme, rufe ich an. (sicher) | ___ I get home, I’ll call. | When / If / Then | Es ist sicher, also [[when]].
        Was heißt das? | If I had a dog, I’d be happy. | Ich habe keinen Hund. / Ich hatte einen Hund. / Ich bekomme einen Hund. | Die Vergangenheit zeigt hier: nur gedacht.` },
    { id: "who", t: 4, name: "Der Mann, der …", short: "[[who, which, that]]", sheet: "wordOrder", purpose: "Zwei Sätze werden einer.", rule: "Für Menschen [[who]], für Dinge [[which]]. [[that]] geht meistens für beides.",
      table: sentence("the woman ; V:who ; lives here|die hier wohnt", "the book ; V:which ; I read|das ich gelesen habe", "the book ; I read|geht auch ohne"),
      examples: `The man {V:who} called is my brother. = Der Mann, der angerufen hat, ist mein Bruder.
        This is the car {V:that} I want. = Das ist das Auto, das ich will.
        The film we saw was good. = Der Film, den wir gesehen haben, war gut.`,
      note: "Das Verb bleibt an seinem Platz und rutscht nicht ans Ende. Folgt gleich eine neue Person, darfst du [[who, which, that]] weglassen: [[the film we saw]].",
      more: ["„Dessen“ heißt [[whose]].", "Sagt der Zusatz, wer oder was gemeint ist, steht kein Komma, anders als im Deutschen."],
      words: "whose = dessen, deren",
      practice: `die Frau, die hier wohnt | the woman ___ lives here | who / which / what | Ein Mensch: [[who]].
        das Auto, das teuer war | the car ___ was expensive | which / who / what | Ein Ding: [[which]].
        der Hund, den ich will | the dog ___ I want | that / what / who’s | [[that]] passt für Tiere, Dinge und Menschen.
        der Mann, dessen Auto neu ist | the man ___ car is new | whose / who’s / which | „dessen“ ist [[whose]]. [[who’s]] ist kurz für [[who is]].
        das Buch, das ich gekauft habe | the book ___ | I bought / bought I / who I bought | Hier darf [[which]] wegfallen, die Reihenfolge bleibt.
        die Kinder, die hier spielen | the children who ___ | play here / here play / plays here | Das Verb rutscht nicht ans Ende.
        der Lehrer, der mir geholfen hat | the teacher ___ helped me | who / which / whose | Ein Mensch: [[who]].
        Der Zug, der um sechs abfährt, ist alt. | The train ___ at six is old. | that leaves / leaves / who leaves | Der Zug tut selbst etwas: Dann darf [[that]] nicht fehlen.
        Was heißt das? | the woman I saw | die Frau, die ich sah / die Frau, die mich sah / Ich sah eine Frau. | [[I saw]]: Ich bin es, der sieht.` },
    { id: "ing", t: 4, name: "Zu tun oder tun?", short: "[[to do]] oder [[doing]]", sheet: "ing", purpose: "Nach manchen Verben [[to]], nach anderen [[-ing]].", rule: "Nach [[want, need, would like, decide]] steht [[to]]. Nach [[enjoy, stop, finish]] und nach kleinen Wörtern wie [[for, without]] steht [[-ing]].",
      table: table("[[to]] ; [[-ing]]", "[[I want {V:to} go.]]|Ich will gehen. ; [[I enjoy cook{V:ing}.]]|Ich koche gern.", "[[I need {V:to} sleep.]]|Ich muss schlafen. ; [[Stop talk{V:ing}!]]|Hör auf zu reden!", "[[I’d like {V:to} pay.]]|Ich möchte zahlen. ; [[Thanks for help{V:ing}.]]|Danke fürs Helfen."),
      examples: `I want {V:to} learn English. = Ich will Englisch lernen.
        She enjoys read{V:ing}. = Sie liest gern.
        I want you {V:to} come. = Ich will, dass du kommst.`,
      note: "„Ich will, dass du …“ heißt [[I want you to …]], nie [[I want that you]].",
      more: ["[[like, love, start]] gehen mit beidem.", "[[I look forward to]] (sich freuen auf) steht mit [[-ing]]: [[I look forward to seeing you]]."],
      words: "enjoy = genießen, gern tun; finish = beenden; decide = entscheiden; learn = lernen; talk = reden; pay = zahlen; thanks = danke; without = ohne; ask = fragen",
      practice: `Ich will schlafen. | I want ___. | to sleep / sleeping / sleep | Nach [[want]]: [[to]].
        Sie kocht gern. | She enjoys ___. | cooking / to cook / cook | Nach [[enjoy]]: [[-ing]].
        Hör auf zu rauchen! | Stop ___! | smoking / to smoke / smoke | Nach [[stop]] (aufhören mit): [[-ing]].
        Danke fürs Warten. | Thanks for ___. | waiting / to wait / wait | Nach [[for]] und [[without]]: [[-ing]].
        Ich möchte zahlen. | I’d like ___. | to pay / paying / pay | Nach [[would like]]: [[to]].
        Ich will, dass du mir hilfst. | I want ___ me. | you to help / that you help / you helping | [[want]], Person, [[to]].
        ohne zu fragen | without ___ | asking / to ask / ask | Nach [[for]] und [[without]]: [[-ing]].
        Wir haben entschieden zu bleiben. | We decided ___. | to stay / staying / stay | Nach [[decide]]: [[to]].
        Ich habe das Buch fertig gelesen. | I finished ___ the book. | reading / to read / read | Nach [[finish]]: [[-ing]].` },
    { id: "passiv", t: 4, name: "Wird gemacht", short: "Das Passiv", sheet: "passive", purpose: "Wenn unwichtig ist, wer es tut.", rule: "[[be]] in der richtigen Zeit und dann die dritte Form.",
      table: table("", "[[It {V:is} made in Italy.]]|Es wird in Italien gemacht.", "[[It {V:was} made in 2010.]]|Es wurde 2010 gemacht.", "[[It {V:will be} made.]]|Es wird gemacht werden."),
      examples: `English {V:is spoken} here. = Hier wird Englisch gesprochen.
        My car {V:was stolen}. = Mein Auto wurde gestohlen.
        The film {V:was made by} my friend. = Der Film wurde von meinem Freund gemacht.`,
      note: "„werden“ ist hier [[be]], nie [[become]]. „von“ heißt [[by]]. Auch Menschen, die etwas bekommen, können vorn stehen: [[I was given a book]] (mir wurde ein Buch gegeben).",
      words: "make, made, made = machen; speak, spoke, spoken = sprechen; steal, stole, stolen = stehlen; build, built, built = bauen; sell, sold, sold = verkaufen; by = von; Italy = Italien",
      practice: `Es wird in Italien gemacht. | It ___ in Italy. | is made / becomes made / is make | [[be]] und die dritte Form.
        Mein Schlüssel wurde gestohlen. | My key ___. | was stolen / was stole / became stolen | Vergangenheit: [[was]] und die dritte Form.
        Hier wird Deutsch gesprochen. | German ___ here. | is spoken / is speaking / speaks | [[speak, spoke, spoken]].
        Die Häuser wurden 1990 gebaut. | The houses ___ in 1990. | were built / was built / were build | Mehrere: [[were]].
        Das Buch wurde von ihr gekauft. | The book was bought ___ her. | by / from / of | „von“ beim Passiv ist [[by]].
        Das Auto wird morgen verkauft. | The car will ___ tomorrow. | be sold / sold / is sold | Nach [[will]] steht die Grundform [[be]].
        Er wurde gesehen. | He ___. | was seen / saw / is seeing | [[see, saw, seen]].
        Was heißt das? | I was seen. | Ich wurde gesehen. / Ich sah etwas. / Ich habe gesehen. | [[was]] und die dritte Form: Es geschah mir.
        Brot wird hier nicht verkauft. | Bread ___ here. | isn’t sold / doesn’t sold / isn’t sell | Verneint wird [[be]].` },
    { id: "mix6", t: 4, review: ["time", "if", "who", "ing", "passiv"] },
  ].map(station),
  // forms: infinitive, he-form, -ing, past, third form; then German: infinitive, present with ich, past, perfect, future
  tenseVerbs: [
    ["work", "works", "working", "worked", "worked", "arbeiten", "ich arbeite", "ich arbeitete", "ich habe gearbeitet", "ich werde arbeiten"],
    ["go", "goes", "going", "went", "gone", "gehen", "ich gehe", "ich ging", "ich bin gegangen", "ich werde gehen"],
    ["write", "writes", "writing", "wrote", "written", "schreiben", "ich schreibe", "ich schrieb", "ich habe geschrieben", "ich werde schreiben"],
  ],
  sheets: ({ G, A, sheet, chips, hint, sentences, list, grid, byPerson, text, foreign, timeline, table, styledTable, sentence, change, lines, pair, verbs, listen }) => {
    const h = t => `<h2>${t}</h2>`, wordList = s => list(...lines(s).map(pair)), sentenceList = s => sentences(...lines(s).map(pair)), t = (...x) => text(x.join(""));
    const tense = (name, when, drawing, sentence, de) => `<div class="case"><i class="A"></i><div><h3>${name}</h3><p>${when}</p>${text(timeline(drawing))}<p class="sample">${foreign(sentence)}</p><p class="quiet">${de}</p></div></div>`;
    const three = l => `<table class="centered tight">${verbs(l).map(([a, b, c, d]) => `<tr><td>${foreign(a)}<small>${d}</small></td><td>${foreign(b)}</td><td>${foreign(c)}</td></tr>`).join("")}</table>`;
    const soundTable = s => `<table class="words">${verbs(s).map(([w, l, d]) => `<tr><td>${foreign(w)}<small>${d}</small></td><td><b>${l}</b></td><td>${listen(w)}</td></tr>`).join("")}</table>`;
    return {
      tenses: ["Die Zeiten", () => { const [g, s, ing, v, d, , e1, e2, e3, e4] = G.tenseVerbs[A.tenseVerb]; return sheet(h("Alle Zeiten an einem Verb"), chips("tenseVerb", G.tenseVerbs.map(v => v[5])),
        tense("Einfache Gegenwart", "Gewohnheiten und was allgemein gilt", "d20-180", `I ${g}, she {V:${s}}`, e1),
        tense("Verlaufsform der Gegenwart", "Läuft gerade oder nur vorübergehend", "w90-150", `I {V:am ${ing}}`, `${e1} gerade`),
        tense("Vergangenheit", "Vorbei, der Zeitpunkt ist bekannt", "p50", `I {V:${v}}`, e2),
        tense("Verlaufsform der Vergangenheit", "War gerade im Gange, als etwas geschah", "w30-90", `I {V:was ${ing}}`, `${e2} gerade`),
        tense("Perfekt", "Reicht bis jetzt oder wirkt bis jetzt", "s50-120", `I {V:have ${d}}`, e3),
        tense("Verlaufsform des Perfekts", "Dauert bis jetzt an, oft mit „seit“", "w50-120", `I {V:have been ${ing}}`, `${e1} schon länger`),
        tense("Vorvergangenheit", "War schon vor etwas anderem vorbei", "p30 p75", `I {V:had ${d}}`, e3.replace("ich habe", "ich hatte").replace("ich bin", "ich war")),
        tense("Zukunft mit going to", "Ein Plan, oder man sieht es kommen", "p160", `I{V:’m going to ${g}}`, `${e4} (geplant)`),
        tense("Zukunft mit will", "Spontan, versprochen oder vermutet", "p160", `I {V:will ${g}}`, e4))
      + sheet(h("Welche Zeit? Die Signalwörter"), wordList(`always, often, never = einfache Gegenwart
          now, at the moment = Verlaufsform der Gegenwart
          yesterday, last year, ago = Vergangenheit
          ever, already, yet, so far = Perfekt
          for, since = Perfekt, wenn es noch andauert
          tomorrow, next week = Zukunft`))
      + sheet(h("Typisch deutsch gedacht"), t(table("So nicht ; Sondern", "[[I have seen him yesterday.]] ; [[I {V:saw} him yesterday.]]", "[[I live here since May.]] ; [[I {V:have lived} here since May.]]", "[[I read now.]] ; [[I {V:am reading} now.]]")), hint("Im Deutschen dürfen „ich sah“ und „ich habe gesehen“ tauschen. Im Englischen nicht.")); }],
      continuous: ["Immer oder gerade?", () => sheet(h("Zwei Blickwinkel"), chips("continuous", ["Gegenwart", "Vergangenheit"], "toggle"), A.continuous
          ? t(timeline("p50", "[[I ate at six.]] Ich aß um sechs."), timeline("w20-90 p60", "[[I {V:was} eat{V:ing} when he called.]] Ich aß gerade, als er anrief.")) + hint("Die lange Handlung steht mit [[-ing]], die kurze, die dazwischenkommt, ohne.")
          : t(timeline("d20-180", "[[I eat at six.]] Ich esse (immer) um sechs."), timeline("w90-150", "[[I{V:’m} eat{V:ing}.]] Ich esse gerade.")) + hint("Auch für etwas Vorübergehendes: [[I’m living in Berlin this year.]] Und für feste Verabredungen: [[I’m seeing Tom tomorrow.]]"))
        + sheet(h("Die Form"), t(sentence("I ; V:am ; V:working"), sentence("V:Are ; you ; V:working?"), sentence("She ; V:isn’t ; V:working"))) + sheet(h("So schreibt man -ing"), t(change("make ; mak{V:ing} ; stummes e fällt weg", "sit ; sit{V:ting} ; kurzer Vokal: doppelt", "lie ; l{V:ying} ; -ie wird -y", "play ; play{V:ing} ; sonst unverändert")))
        + sheet(h("Fast nie mit -ing"), wordList(`know, understand = wissen, verstehen
          like, love, hate, want = mögen, lieben, hassen, wollen
          need, own, belong = brauchen, besitzen, gehören
          believe, mean, remember = glauben, bedeuten, sich erinnern`), hint("[[have]] und [[think]] können beides: [[I have a car]] (besitzen), aber [[I’m having lunch]] (ich esse zu Mittag). [[I think so]] (Meinung), aber [[I’m thinking]] (ich denke nach)."))],
      be: ["Sein, haben, tun", () => { const v = [["be", ["{V:am}", "{V:are}", "{V:is}", "{V:are}", "{V:are}", "{V:are}"], ["was", "were", "was", "were", "were", "were"], "been"], ["have", ["have", "have", "{V:has}", "have", "have", "have"], Array(6).fill("had"), "had"], ["do", ["do", "do", "{V:does}", "do", "do", "do"], Array(6).fill("did"), "done"]][A.be];
        return sheet(chips("be", ["sein", "haben", "tun"]), h("Gegenwart"), byPerson(v[1]), h("Vergangenheit"), byPerson(v[2]), h("Dritte Form"), `<p class="sample">${foreign(v[3])}</p>`)
        + sheet(h("Kurz gesprochen"), t(table("lang ; kurz ; mit nein", "[[I am]] ; [[I’m]] ; [[I’m not]]", "[[you are]] ; [[you’re]] ; [[you aren’t]]", "[[he is]] ; [[he’s]] ; [[he isn’t]]", "[[I have]] ; [[I’ve]] ; [[I haven’t]]", "[[she has]] ; [[she’s]] ; [[she hasn’t]]", "[[I will]] ; [[I’ll]] ; [[I won’t]]", "[[I would]] ; [[I’d]] ; [[I wouldn’t]]")), hint("[[he’s]] kann [[he is]] oder [[he has]] sein: [[He’s tired. He’s gone.]]"))
        + sheet(h("Haben im Alltag"), sentenceList(`I{V:’ve got} a car. = Ich habe ein Auto. (britisch)
          I have a car. = Ich habe ein Auto. (überall)
          I’m having lunch. = Ich esse gerade zu Mittag.
          I{V:’m} hungry. = Ich habe Hunger.
          She{V:’s} right. = Sie hat recht.`), hint("Hunger, Durst, Recht, Glück und Angst „hat“ man im Englischen nicht, man „ist“: [[I’m hungry, thirsty, right, lucky, scared]]."))
        + sheet(h("Do oder make?"), wordList(`do homework, do sport = Hausaufgaben, Sport machen
          do the dishes = abspülen
          make coffee, make dinner = Kaffee, Abendessen machen
          make a mistake = einen Fehler machen
          take a photo = ein Foto machen`), hint("[[make]], wenn etwas entsteht, [[do]] für Tätigkeiten und Aufgaben.")); }],
      irregular: ["Unregelmäßige Verben", () => sheet(hint("Grundform, Vergangenheit, dritte Form. Nach ähnlichem Klang geordnet, so merkt man sie leichter."), h("Alle drei gleich"), three(`cut ; cut ; cut ; schneiden
          put ; put ; put ; legen, stellen
          cost ; cost ; cost ; kosten
          hit ; hit ; hit ; schlagen
          let ; let ; let ; lassen
          shut ; shut ; shut ; schließen`))
        + sheet(h("i, a, u"), three(`begin ; began ; begun ; anfangen
          drink ; drank ; drunk ; trinken
          sing ; sang ; sung ; singen
          swim ; swam ; swum ; schwimmen
          ring ; rang ; rung ; klingeln`), hint("Fast wie im Deutschen: singen, sang, gesungen."))
        + sheet(h("Mit -ought und -aught"), three(`buy ; bought ; bought ; kaufen
          bring ; brought ; brought ; bringen
          think ; thought ; thought ; denken
          catch ; caught ; caught ; fangen
          teach ; taught ; taught ; lehren`))
        + sheet(h("Zweite und dritte gleich"), three(`have ; had ; had ; haben
          make ; made ; made ; machen
          build ; built ; built ; bauen
          lend ; lent ; lent ; verleihen
          hold ; held ; held ; halten
          lay ; laid ; laid ; legen
          say ; said ; said ; sagen
          pay ; paid ; paid ; zahlen
          hear ; heard ; heard ; hören
          find ; found ; found ; finden
          tell ; told ; told ; erzählen
          sell ; sold ; sold ; verkaufen
          keep ; kept ; kept ; behalten
          sleep ; slept ; slept ; schlafen
          feel ; felt ; felt ; fühlen
          leave ; left ; left ; verlassen
          lose ; lost ; lost ; verlieren
          meet ; met ; met ; treffen
          read ; read ; read ; lesen
          send ; sent ; sent ; senden
          spend ; spent ; spent ; ausgeben, verbringen
          sit ; sat ; sat ; sitzen
          stand ; stood ; stood ; stehen
          understand ; understood ; understood ; verstehen
          win ; won ; won ; gewinnen`), hint("[[read]] schreibt sich immer gleich. In der zweiten und dritten Form klingt es wie „red“."))
        + sheet(h("Dritte Form mit -n"), three(`be ; was, were ; been ; sein
          break ; broke ; broken ; brechen
          choose ; chose ; chosen ; wählen
          drive ; drove ; driven ; fahren
          eat ; ate ; eaten ; essen
          fall ; fell ; fallen ; fallen
          fly ; flew ; flown ; fliegen
          forget ; forgot ; forgotten ; vergessen
          give ; gave ; given ; geben
          grow ; grew ; grown ; wachsen
          know ; knew ; known ; wissen, kennen
          lie ; lay ; lain ; liegen
          show ; showed ; shown ; zeigen
          see ; saw ; seen ; sehen
          speak ; spoke ; spoken ; sprechen
          steal ; stole ; stolen ; stehlen
          take ; took ; taken ; nehmen
          throw ; threw ; thrown ; werfen
          wake ; woke ; woken ; aufwachen
          wear ; wore ; worn ; tragen (Kleidung)
          write ; wrote ; written ; schreiben`))
        + sheet(h("Eigene Wege"), three(`do ; did ; done ; tun
          go ; went ; gone ; gehen
          come ; came ; come ; kommen
          become ; became ; become ; werden
          run ; ran ; run ; laufen
          get ; got ; got ; bekommen, werden`), hint("In Amerika heißt die dritte Form von [[get]] meist [[gotten]]."))],
      modal: ["Können, müssen, dürfen", () => sheet(h("Auf einen Blick"), t(styledTable("row-heads", "", "können ; [[can]] ; [[could]]|konnte, könnte", "dürfen ; [[can, may]] ; [[was allowed to]]|durfte", "nicht dürfen ; [[can’t, mustn’t]] ; [[wasn’t allowed to]]|durfte nicht", "müssen ; [[must, have to]] ; [[had to]]|musste", "nicht müssen ; [[don’t have to]] ; [[didn’t have to]]|musste nicht", "sollen (Rat) ; [[should]] ; [[should have]]|hätte sollen")), hint("Die Falle: [[mustn’t]] heißt „darf nicht“, nicht „muss nicht“."))
        + sheet(h("Drei Regeln"), hint("Kein -s bei he, she, it: [[he can]].", "Kein [[to]] danach: [[I can swim]]. Nur [[have to]] und [[be allowed to]] bringen es mit.", "Kein [[do]] in Frage und Verneinung: [[Can you …? I can’t.]] Aber [[Do you have to …?]]"))
        + sheet(h("Höflich fragen"), sentenceList(`{V:Could} you help me, please? = Könnten Sie mir bitte helfen?
          {V:Can} I have the bill, please? = Kann ich bitte die Rechnung haben?
          {V:May} I come in? = Darf ich hereinkommen?
          {V:Would} you like a coffee? = Möchten Sie einen Kaffee?
          {V:Shall} we go? = Wollen wir gehen?`)) + sheet(h("Wie sicher ist es?"), wordList(`It must be Tom. = Das muss Tom sein.
          It may be Tom. = Das ist vielleicht Tom.
          It might be Tom. = Das könnte Tom sein.
          It can’t be Tom. = Das kann nicht Tom sein.`), hint("Hier ist das Gegenteil von [[must]] nicht [[mustn’t]], sondern [[can’t]]."))
        + sheet(h("Sollen und können, genauer"), sentenceList(`I’m {V:supposed to} call him. = Ich soll ihn anrufen.
          I {V:was able to} help him. = Ich konnte ihm helfen. (einmal geschafft)
          I’ll {V:be able to} come. = Ich werde kommen können.`), hint("[[I could]] heißt „ich konnte“ im Allgemeinen: [[I could swim when I was five.]] Für ein einzelnes Mal, das geklappt hat, nimm [[was able to]].")) + sheet(h("Früher immer"), sentenceList(`I {V:used to} smoke. = Früher habe ich geraucht.
          Did you {V:use to} live here? = Hast du früher hier gewohnt?`), hint("[[used to]] steht für etwas, das früher so war und heute nicht mehr."))],
      ing: ["to oder -ing?", () => sheet(h("Danach steht to"), wordList(`want, would like = wollen, möchten
          need to, have to = müssen
          decide, plan, promise = entscheiden, planen, versprechen
          hope, try, learn = hoffen, versuchen, lernen
          forget, remember = vergessen, daran denken`), sentenceList(`I hope {V:to} see you. = Ich hoffe, dich zu sehen.
          I want you {V:to} come. = Ich will, dass du kommst.`)) + sheet(h("Danach steht -ing"), wordList(`enjoy, can’t stand = gern tun, nicht ausstehen können
          finish, stop, avoid = fertig sein mit, aufhören, vermeiden
          mind, suggest = etwas dagegen haben, vorschlagen
          for, without, before, after = für, ohne, vor, nach
          look forward to = sich freuen auf`), sentenceList(`Do you mind wait{V:ing}? = Macht es dir etwas aus zu warten?
          I look forward to see{V:ing} you. = Ich freue mich darauf, dich zu sehen.`))
        + sheet(h("Beides, aber anders"), t(table("", "[[Stop smok{V:ing}!]]|Hör auf zu rauchen! ; [[I stopped {V:to} smoke.]]|Ich hielt an, um zu rauchen.", "[[I remember lock{V:ing} it.]]|Ich weiß noch, dass ich abgeschlossen habe. ; [[Remember {V:to} lock it!]]|Denk daran abzuschließen!")), hint("[[like, love, hate, start, begin]] gehen mit beidem, ohne großen Unterschied."))
        + sheet(h("Um zu"), sentenceList(`I came {V:to} help. = Ich bin gekommen, um zu helfen.`), hint("Nicht [[for to help]]. [[to]] allein reicht."))],
      nouns: ["Nomen und Artikel", () => sheet(h("a, an, the oder nichts"), t(table("", "[[{V:a} dog]]|irgendein Hund ; [[{V:the} dog]]|dieser bestimmte ; [[dogs]]|Hunde allgemein")), hint("[[an]] vor gesprochenem Vokal: [[an apple, an hour]]. Aber [[a university, a European]].", "[[the]] vor Vokal klingt wie „thi“."))
        + sheet(h("Ohne the, anders als im Deutschen"), sentenceList(`Life is short. = Das Leben ist kurz.
          I go by train. = Ich fahre mit dem Zug.
          after school = nach der Schule
          in summer = im Sommer`)) + sheet(h("Mit a, anders als im Deutschen"), sentenceList(`I’m {V:a} nurse. = Ich bin Krankenpfleger.
          twice {V:a} day = zweimal am Tag
          What {V:a} day! = Was für ein Tag!`))
        + sheet(h("Mehrzahl"), t(change("dog ; dog{V:s} ; Hund", "watch ; watch{V:es} ; Uhr", "city ; cit{V:ies} ; Stadt", "knife ; kni{V:ves} ; Messer")), hint("-s klingt nach stimmlosen Lauten wie s ([[cats]]), sonst weich ([[dogs]]), nach Zischlauten wie „is“ ([[buses]])."))
        + sheet(h("Eigene Formen"), t(change("man ; men ; Mann", "woman ; women ; Frau", "child ; children ; Kind", "person ; people ; Person", "foot ; feet ; Fuß", "tooth ; teeth ; Zahn", "mouse ; mice ; Maus", "sheep ; sheep ; Schaf")))
        + sheet(h("Nur Einzahl, nur Mehrzahl"), wordList(`information, advice, news = Informationen, Ratschläge, Nachrichten
          furniture, homework = Möbel, Hausaufgaben
          trousers, glasses, scissors = Hose, Brille, Schere
          police = Polizei (mit are)`), hint("[[The news {V:is} good. My trousers {V:are} new.]] Einzeln zählt man mit [[a piece of]] und [[a pair of]].")) + sheet(h("Wem gehört es?"), sentenceList(`Tom{V:’s} car = Toms Auto
          my parents{V:’} house = das Haus meiner Eltern
          the children{V:’s} room = das Zimmer der Kinder
          the end {V:of} the film = das Ende des Films`), hint("[[’s]] bei Menschen und Tieren, [[of]] meist bei Dingen."))],
      pronouns: ["Pronomen", () => sheet(h("Ich, mich, mein"), `${text(styledTable("tight", "wer? ; wen? wem? ; wessen? ; allein ; selbst", ...["I ; me ; my ; mine ; myself", "you ; you ; your ; yours ; yourself", "he ; him ; his ; his ; himself", "she ; her ; her ; hers ; herself", "it ; it ; its ; – ; itself", "we ; us ; our ; ours ; ourselves", "you ; you ; your ; yours ; yourselves", "they ; them ; their ; theirs ; themselves"].map(z => z.split(" ; ").map(x => `[[${x}]]`).join(" ; "))))}`)
        + sheet(h("my oder mine?"), sentenceList(`This is {V:my} book. = Das ist mein Buch.
          This book is {V:mine}. = Dieses Buch ist meins.
          a friend of {V:mine} = ein Freund von mir`)) + sheet(h("Sich"), sentenceList(`He cut {V:himself}. = Er hat sich geschnitten.
          They love {V:each other}. = Sie lieben sich. (gegenseitig)
          I remember. = Ich erinnere mich.`), hint("Viele deutsche „sich“-Verben brauchen im Englischen nichts: [[remember, feel, meet, sit down, hurry]].")) + sheet(h("Dieser und jener"), t(table(" ; hier ; dort", "eins ; [[this]] ; [[that]]", "viele ; [[these]] ; [[those]]")))
        + sheet(h("Jemand, nichts, überall"), t(styledTable("tight", "", "[[someone]]|jemand ; [[no one]]|niemand ; [[everyone]]|alle, jeder", "[[something]]|etwas ; [[nothing]]|nichts ; [[everything]]|alles", "[[somewhere]]|irgendwo ; [[nowhere]]|nirgends ; [[everywhere]]|überall")), hint("In Fragen und nach [[not]] wird [[some-]] zu [[any-]]: [[Is anyone here? I don’t see anything.]]", "[[everyone]] steht mit Einzahl: [[Everyone is here.]]")) + sheet(h("Man"), sentenceList(`{V:You} never know. = Man weiß nie.
          {V:They} say it’s good. = Man sagt, es sei gut.
          Someone has lost {V:their} key. = Jemand hat seinen Schlüssel verloren.`), hint("[[they]] und [[their]] stehen auch für eine einzelne Person, wenn das Geschlecht offen ist."))],
      amounts: ["Wie viel?", () => sheet(h("Zählbar oder nicht?"), t(styledTable("row-heads", " ; zählbar ; nicht zählbar", "viel ; [[many cars]] ; [[much money]]", "viel (passt fast immer) ; [[a lot of cars]] ; [[a lot of money]]", "wenig ; [[few cars]] ; [[little money]]", "ein wenig ; [[a few cars]] ; [[a little money]]", "weniger ; [[fewer cars]] ; [[less money]]", "genug ; [[enough cars]] ; [[enough money]]")), hint("[[much]] steht vor allem in Fragen und bei Nein. In Aussagen sagt man [[a lot of]]: [[I have a lot of time]].", "[[few]] ohne [[a]] klingt nach „zu wenig“: [[few friends]] (kaum Freunde), [[a few friends]] (ein paar Freunde)."))
        + sheet(h("some oder any?"), t(table("", "Aussage ; [[I have {V:some} time.]]", "Nein ; [[I don’t have {V:any} time.]]", "Frage ; [[Do you have {V:any} time?]]", "Angebot, Bitte ; [[Can I have {V:some} water?]]")), hint("[[any]] in einer Aussage heißt „jeder beliebige“: [[Any day is fine.]]"))
        + sheet(h("Alle, jeder, beide"), sentenceList(`{V:All} children play. = Alle Kinder spielen.
          {V:Every} child plays. = Jedes Kind spielt.
          {V:Both} are good. = Beide sind gut.
          {V:Most} people like music. = Die meisten Leute mögen Musik.`), hint("[[most people]] steht ohne [[the]].")) + sheet(h("Zu viel"), sentenceList(`It’s {V:too} hot. = Es ist zu heiß.
          It’s not warm {V:enough}. = Es ist nicht warm genug.
          {V:too much} money, {V:too many} cars = zu viel Geld, zu viele Autos`))],
      adjectives: ["Adjektive und Adverbien", () => sheet(h("Vergleichen"), t(table(" ; als ; am …", "[[cheap]]|billig ; [[cheap{V:er}]] ; [[cheap{V:est}]]", "[[big]]|groß ; [[big{V:ger}]] ; [[big{V:gest}]]", "[[happy]]|glücklich ; [[happ{V:ier}]] ; [[happ{V:iest}]]", "[[beautiful]]|schön ; [[{V:more} beautiful]] ; [[{V:most} beautiful]]", "[[good]]|gut ; [[better]] ; [[best]]", "[[bad]]|schlecht ; [[worse]] ; [[worst]]", "[[far]]|weit ; [[further]] ; [[furthest]]")), hint("Kurz heißt: eine Silbe, oder zwei Silben mit -y am Ende. Auch ein paar andere nehmen -er: [[quiet, quieter; simple, simpler]]."))
        + sheet(h("Sätze mit Vergleich"), sentenceList(`She’s taller {V:than} me. = Sie ist größer als ich.
          He’s {V:as} tall {V:as} me. = Er ist so groß wie ich.
          It’s {V:less} expensive. = Es ist weniger teuer.
          It’s getting colder {V:and} colder. = Es wird immer kälter.
          {V:The} sooner, {V:the} better. = Je früher, desto besser.`)) + sheet(h("Mit oder ohne -ly"), t(table("Wie ist es? ; Wie tut man es?", "[[quick]]|schnell ; [[quick{V:ly}]]", "[[easy]]|leicht ; [[eas{V:ily}]]", "[[good]]|gut ; [[well]]", "[[fast]]|schnell ; [[fast]]", "[[hard]]|hart ; [[hard]]")), hint("[[hardly]] ist „kaum“, [[lately]] ist „in letzter Zeit“, [[nearly]] ist „fast“."))
        + sheet(h("Ohne -ly nach diesen Verben"), sentenceList(`You look good. = Du siehst gut aus.
          It smells nice. = Es riecht gut.
          I feel bad. = Ich fühle mich schlecht.`)) + sheet(h("-ed oder -ing?"), sentenceList(`I’m bor{V:ed}. = Mir ist langweilig.
          The film is bor{V:ing}. = Der Film ist langweilig.`), hint("[[-ed]] ist das Gefühl, [[-ing]] die Sache, die es auslöst: [[interested, interesting]]."))],
      prepositions: ["Präpositionen", () => sheet(h("Zeit"), t(styledTable("row-heads", "", "[[at]] ; [[at six, at night, at Christmas]]|Uhrzeit, Nacht, Feste", "[[on]] ; [[on Monday, on 5 May]]|Tage, Datum", "[[in]] ; [[in May, in 2020, in the morning]]|Monate, Jahre, Tageszeiten")), wordList(`until six = bis sechs (dauert so lange)
          by six = bis spätestens sechs
          during the film = während des Films
          for two hours = zwei Stunden lang
          two hours ago = vor zwei Stunden
          in two hours = in zwei Stunden`), hint("[[during]] steht vor einem Nomen, [[while]] vor einem ganzen Satz: [[while I was sleeping]]."))
        + sheet(h("Ort"), t(styledTable("row-heads", "", "[[at]] ; [[at the station, at home]]|ein Punkt, ein Treffpunkt", "[[on]] ; [[on the table, on the wall]]|eine Fläche", "[[in]] ; [[in the box, in London]]|drinnen")), wordList(`under = unter
          above, over = über
          in front of = vor
          behind = hinter
          next to = neben
          between = zwischen
          opposite = gegenüber`)) + sheet(h("Richtung"), wordList(`to the station = zum Bahnhof
          into the house = ins Haus hinein
          out of the house = aus dem Haus
          onto the table = auf den Tisch
          through the park = durch den Park
          past the shop = am Laden vorbei
          from Berlin = aus Berlin`), hint("Mit [[home, here, there]] steht kein [[to]]: [[Come here! I went home.]]"))
        + sheet(h("Verkehrsmittel"), wordList(`by car, by train = mit dem Auto, mit dem Zug
          on foot = zu Fuß
          on the bus = im Bus
          in the car = im Auto`)) + sheet(h("Verb und kleines Wort"), wordList(`get up = aufstehen
          turn on, turn off = einschalten, ausschalten
          give up = aufgeben
          find out = herausfinden
          look after = sich kümmern um`), hint("[[it, me, them]] stehen meist dazwischen: [[Turn it off!]] Aber [[look after it]].")) + sheet(h("Feste Paare"), wordList(`wait for = warten auf
          listen to = zuhören, anhören
          look at = ansehen
          look for = suchen
          depend on = abhängen von
          good at = gut in
          afraid of = Angst vor
          interested in = interessiert an
          married to = verheiratet mit`), hint("Fragt man danach, rutscht die Präposition ans Ende: [[What are you waiting {V:for}?]]"))],
      questions: ["Fragen und Nein", () => sheet(h("So baust du eine Frage"), t(sentence("V:Do ; you ; know ; him?", "V:Did ; she ; call?", "V:Are ; you ; tired?", "V:Can ; he ; swim?", "V:Have ; you ; eaten?")), hint("Steht schon ein Hilfswort im Satz ([[be, can, will, have]] mit dritter Form), kommt es nach vorn. Sonst hilft [[do]]."))
        + sheet(h("Mit Fragewort"), t(sentence("Where ; V:do ; you ; live?")), wordList(`who = wer
          what = was
          where = wo, wohin
          when = wann
          why = warum
          how = wie
          which = welcher (aus wenigen)
          whose = wessen
          how much, how many = wie viel, wie viele`))
        + sheet(h("Wer fragt nach wem?"), t(table("", "[[Who called you?]]|Wer hat dich angerufen? ; [[Who {V:did} you call?]]|Wen hast du angerufen?")), hint("Fragst du nach dem, der etwas tut, brauchst du kein [[do]].")) + sheet(h("Verneinen"), t(sentence("I ; V:don’t ; know", "She ; V:didn’t ; call", "He ; V:isn’t ; here", "We ; V:can’t ; come")))
        + sheet(h("Kurz antworten"), sentenceList(`Do you like it? Yes, I {V:do}. = Magst du es? Ja.
          Is he here? No, he {V:isn’t}. = Ist er da? Nein.
          I like it. {V:So do I.} = Ich mag es. Ich auch.
          I don’t know. {V:Neither do I.} = Ich weiß es nicht. Ich auch nicht.`), hint("Ein bloßes [[yes]] oder [[no]] klingt schnell unfreundlich.")) + sheet(h("Nicht wahr?"), sentenceList(`It’s cold, {V:isn’t it}? = Es ist kalt, oder?
          You know him, {V:don’t you}? = Du kennst ihn, nicht wahr?
          She can’t swim, {V:can she}? = Sie kann nicht schwimmen, oder?`), hint("Satz mit Ja, Anhängsel mit Nein, und umgekehrt."))
        + sheet(h("Höflicher Umweg"), sentenceList(`Do you know where he {V:lives}? = Weißt du, wo er wohnt?
          Do you know {V:if} he’s here? = Weißt du, ob er hier ist?`), hint("Mitten im Satz steht keine Umstellung und kein [[do]]: [[where he lives]]."))],
      wordOrder: ["Satzbau", () => sheet(h("Die feste Reihenfolge"), t(sentence("She|wer ; V:reads|Verb ; books|was ; at home|wo ; every day|wann"), sentence("Today|wann ; she|wer ; V:is reading|Verb ; at home|wo")), hint("Auch wenn etwas anderes vorn steht, bleibt die Person vor dem Verb.", "Ort vor Zeit, im Deutschen meist Zeit vor Ort."))
        + sheet(h("Wohin mit often und always?"), t(sentence("I ; V:often ; read", "I ; am ; V:often ; tired", "I ; have ; V:often ; seen ; him")), hint("Vor das Verb, nach [[be]], und nach dem ersten Hilfswort."))
        + sheet(h("Bindewörter"), wordList(`and, but, or = und, aber, oder
          because = weil
          so = deshalb, also
          that = dass
          if = wenn, falls, ob
          when = wenn, als
          while = während
          although = obwohl
          before, after = bevor, nachdem
          until = bis
          unless = außer wenn
          so that = damit`), sentenceList(`I’m at home because I’m tired. = Ich bin zu Hause, weil ich müde bin.`), hint("Das Verb wandert nie ans Ende. Vor [[that]] und [[because]] steht kein Komma."))
        + sheet(h("Der, die, das im Nebensatz"), t(styledTable("row-heads", "", "Mensch ; [[the man {V:who} called]]", "Ding ; [[the car {V:which} stopped]]", "beide ; [[the car {V:that} stopped]]", "dessen ; [[the man {V:whose} car stopped]]", "weglassen ; [[the car I want]]")), hint("Weglassen geht nur, wenn danach gleich eine Person oder Sache kommt, die etwas tut.", "Ist es nur eine Zusatzinformation, steht ein Komma und nie [[that]]: [[Tom, who lives here, is a doctor.]]"))
        + sheet(h("Auffordern"), sentenceList(`Come in! = Komm herein! Kommen Sie herein!
          {V:Don’t} wait! = Warte nicht!
          {V:Let’s} go! = Gehen wir!`), hint("Einfach die Grundform, ohne Person, für du, ihr und Sie gleich.")) + sheet(h("Es gibt"), sentenceList(`{V:There is} a shop. = Es gibt einen Laden.
          {V:There are} two shops. = Es gibt zwei Läden.
          {V:Is there} a bank here? = Gibt es hier eine Bank?`))],
      conditional: ["Wenn, würde, sagte", () => sheet(h("Wenn und dann"), t(table(" ; Wenn … ; dann …", "immer so ; [[If you heat ice,]] ; [[it melts.]]", "möglich ; [[If it rains,]] ; [[I’{V:ll} stay.]]", "nur gedacht ; [[If I {V:had} time,]] ; [[I’{V:d} come.]]", "verpasst ; [[If I {V:had known},]] ; [[I’{V:d have come}.]]")), hint("Kein [[will]] oder [[would]] im [[if]]-Teil. Ausnahmen: [[if]] heißt „ob“ ([[I don’t know if he will come]]), und die höfliche Form [[if you would like]].", "Komma nur, wenn der [[if]]-Teil vorn steht."))
        + sheet(h("if oder when?"), t(table("", "[[{V:If} he calls]]|falls er anruft ; [[{V:When} he calls]]|sobald er anruft")), hint("Für die Vergangenheit heißt „als“ immer [[when]]: [[when I was a child]] (als ich ein Kind war)."))
        + sheet(h("Wünsche"), sentenceList(`I wish I {V:had} more time. = Ich wünschte, ich hätte mehr Zeit.
          I’d like a coffee. = Ich hätte gern einen Kaffee.
          I’d rather stay. = Ich würde lieber bleiben.`)) + sheet(h("Was hat sie gesagt?"), t(change("“I am tired.” ; She said she {V:was} tired.", "“I have a car.” ; She said she {V:had} a car.", "“I will come.” ; She said she {V:would} come.")), hint("Beim Weitererzählen rutscht die Zeit meist einen Schritt zurück. Gilt es noch immer, darf sie auch bleiben.", "[[say]] ohne, [[tell]] mit Person: [[She said that … She told me that …]]")) + sheet(h("Fragen und Bitten weitergeben"), sentenceList(`She asked {V:if} I was tired. = Sie fragte, ob ich müde sei.
          She asked where I lived. = Sie fragte, wo ich wohne.
          She told me {V:to} wait. = Sie sagte, ich solle warten.`))],
      passive: ["Das Passiv", () => sheet(h("Wird, wurde, ist worden"), t(styledTable("row-heads", "", "Gegenwart ; [[It {V:is made}.]]|Es wird gemacht.", "gerade jetzt ; [[It {V:is being made}.]]|Es wird gerade gemacht.", "Vergangenheit ; [[It {V:was made}.]]|Es wurde gemacht.", "Perfekt ; [[It {V:has been made}.]]|Es ist gemacht worden.", "Zukunft ; [[It {V:will be made}.]]|Es wird gemacht werden.", "können ; [[It {V:can be made}.]]|Es kann gemacht werden.")), hint("Immer eine Form von [[be]] und die dritte Form."))
        + sheet(h("Von wem?"), sentenceList(`It was written {V:by} her. = Es wurde von ihr geschrieben.
          I {V:was given} a book. = Mir wurde ein Buch gegeben.
          I {V:was born} in May. = Ich bin im Mai geboren.`)) + sheet(h("Machen lassen"), sentenceList(`I {V:had} my car {V:repaired}. = Ich habe mein Auto reparieren lassen.
          She {V:lets} him go. = Sie lässt ihn gehen. (erlaubt es)
          They {V:made} me wait. = Sie ließen mich warten. (ich musste)`)) + sheet(h("Werden ist nicht gleich werden"), wordList(`I am paid. = Ich werde bezahlt.
          I will pay. = Ich werde zahlen.
          I’m getting tired. = Ich werde müde.
          She became a doctor. = Sie wurde Ärztin.`))],
      pronunciation: ["Lesen und sprechen", () => sheet(h("Laute, auf die du achten musst"), soundTable(`think ; Zunge zwischen die Zähne, stimmlos ; denken
          this ; Zunge zwischen die Zähne, mit Stimme ; dies
          wine ; Lippen rund wie beim u, nicht die Zähne ; Wein
          very ; wie deutsches w, Zähne auf der Lippe ; sehr
          red ; Zunge nach hinten, berührt nichts ; rot`), hint("[[wine]] und [[vine]] (Rebe) sind zwei verschiedene Wörter. Deutsche verwechseln gern w und v."))
        + sheet(h("Das Wortende bleibt weich"), t(table("stimmhaft ; stimmlos", "[[dog]]|Hund ; [[dock]]|Hafenbecken", "[[bad]]|schlecht ; [[bat]]|Fledermaus", "[[eyes]]|Augen ; [[ice]]|Eis")), hint("Im Deutschen klingt „Hund“ am Ende wie t. Im Englischen bleibt d ein d. Sprich den Vokal davor länger, dann hört man den Unterschied."))
        + sheet(h("Kurz oder lang?"), t(table("kurz ; lang", "[[ship]]|Schiff ; [[sheep]]|Schaf", "[[full]]|voll ; [[fool]]|Narr", "[[hat]]|Hut ; [[hate]]|hassen", "[[not]]|nicht ; [[note]]|Notiz")), hint("Ein stummes -e am Ende macht den Vokal davor meist lang: [[hat, hate]]."))
        + sheet(h("a in „bad“ und e in „bed“"), t(table("", "[[bad]]|schlecht ; [[bed]]|Bett", "[[man]]|ein Mann ; [[men]]|Männer")), hint("Für das a in [[bad]] den Mund weit öffnen, wie zwischen a und ä.")) + sheet(h("Stumme Buchstaben"), wordList(`{V:k}now, {V:k}nife = wissen, Messer
          {V:w}rite, ans{V:w}er = schreiben, antworten
          lis{V:t}en, cas{V:t}le = zuhören, Schloss
          com{V:b}, clim{V:b} = Kamm, klettern
          ha{V:l}f, ta{V:l}k = halb, reden
          {V:h}our, {V:h}onest = Stunde, ehrlich
          ni{V:gh}t, hi{V:gh} = Nacht, hoch`))
        + sheet(h("Die Endung -ed"), soundTable(`worked ; t, eine Silbe ; arbeitete
          lived ; d, eine Silbe ; lebte
          wanted ; id, eigene Silbe ; wollte`), hint("Eine eigene Silbe entsteht nur nach t und d.")) + sheet(h("Buchstabieren"), hint("Schwierig für Deutsche: [[A]] klingt wie „ej“, [[E]] wie „i“, [[I]] wie „ai“, [[G]] wie „dschi“, [[J]] wie „dschej“, [[W]] wie „dabbelju“, [[Y]] wie „wai“ mit rundem w."))],
      numbers: ["Zahlen, Uhrzeit, Datum", () => sheet(h("Null bis hundert"), grid([[0, "zero"], [1, "one"], [2, "two"], [3, "three"], [4, "four"], [5, "five"], [6, "six"], [7, "seven"], [8, "eight"], [9, "nine"], [10, "ten"], [11, "eleven"], [12, "twelve"], [13, "thirteen"], [14, "fourteen"], [15, "fifteen"], [16, "sixteen"], [17, "seventeen"], [18, "eighteen"], [19, "nineteen"], [20, "twenty"], [21, "twenty-one"], [30, "thirty"], [40, "forty"], [50, "fifty"], [60, "sixty"], [70, "seventy"], [80, "eighty"], [90, "ninety"], [100, "a hundred"]]), hint("Erst der Zehner, dann der Einer: 21 ist [[twenty-one]]. Bei [[thirteen]] liegt das Gewicht hinten, bei [[thirty]] vorn."))
        + sheet(h("Große Zahlen"), wordList(`three hundred and five = 305
          two thousand = 2000
          a million = eine Million
          a billion = eine Milliarde!`), hint("Punkt und Komma sind vertauscht: 1,000 ist tausend, 1.5 ist eineinhalb.")) + sheet(h("Der Erste, der Zweite"), wordList(`first = 1st
          second = 2nd
          third = 3rd
          fourth = 4th
          fifth = 5th
          twentieth = 20th`))
        + sheet(h("Uhrzeit"), sentenceList(`It’s six o’clock. = Es ist sechs Uhr.
          half {V:past} two = halb drei!
          quarter past two = Viertel nach zwei
          quarter to three = Viertel vor drei
          ten to three = zehn vor drei
          at 2 pm = um 14 Uhr`), hint("Die Falle: [[half past two]] ist halb nach zwei, also halb drei.", "[[am]] ist vor Mittag, [[pm]] danach."))
        + sheet(h("Tage und Monate"), grid([["Mo", "Monday"], ["Di", "Tuesday"], ["Mi", "Wednesday"], ["Do", "Thursday"], ["Fr", "Friday"], ["Sa", "Saturday"], ["So", "Sunday"]]), "<p>&nbsp;</p>", grid([["Jan", "January"], ["Feb", "February"], ["März", "March"], ["Apr", "April"], ["Mai", "May"], ["Juni", "June"], ["Juli", "July"], ["Aug", "August"], ["Sep", "September"], ["Okt", "October"], ["Nov", "November"], ["Dez", "December"]]), hint("Tage, Monate, Sprachen und Nationalitäten schreibt man groß: [[Monday, May, English]].")) + sheet(h("Datum"), sentenceList(`5 May 2024 = 5. Mai 2024
          on the fifth of May = am fünften Mai`), hint("In Amerika steht der Monat vorn: 5/12 ist dort der 12. Mai."))],
      traps: ["Typische Fallen", () => sheet(h("Falsche Freunde"), t(table("Englisch ; heißt ; und nicht", "[[become]] ; werden ; bekommen (das ist [[get]])", "[[gift]] ; Geschenk ; Gift", "[[also]] ; auch ; also", "[[actually]] ; eigentlich, tatsächlich ; aktuell", "[[eventually]] ; schließlich, irgendwann ; eventuell", "[[sensible]] ; vernünftig ; sensibel", "[[chef]] ; Koch ; Chef", "[[brave]] ; mutig ; brav", "[[gymnasium]] ; Turnhalle ; Gymnasium", "[[handy]] ; praktisch ; Handy", "[[who]] ; wer ; wo", "[[where]] ; wo ; wer", "[[will]] ; werde ; will")))
        + sheet(h("Leicht zu verwechseln"), wordList(`borrow = sich etwas leihen
          lend = jemandem etwas leihen
          learn = lernen
          teach = lehren, beibringen
          bring = mitbringen (hierher)
          take = mitnehmen (dorthin)
          say, tell = sagen, jemandem sagen
          lie, lay = liegen, legen`)) + sheet(h("Gleicher Klang"), wordList(`there, their, they’re = dort, ihr, sie sind
          your, you’re = dein, du bist
          its, it’s = sein, es ist
          to, too, two = zu (wohin?), auch oder zu (sehr), zwei
          then, than = dann, als (klingt nur ähnlich)`))
        + sheet(h("Mitgedacht aus dem Deutschen"), t(table("So nicht ; Sondern", "[[I am 20 years.]] ; [[I am 20 {V:years old}.]]", "[[How is it called?]] ; [[{V:What} is it called?]]", "[[I have hunger.]] ; [[I {V:am hungry}.]]", "[[We see us tomorrow.]] ; [[{V:See you} tomorrow.]]", "[[I make sport.]] ; [[I {V:do} sport.]]", "[[since three years]] ; [[{V:for} three years]]", "[[on the picture]] ; [[{V:in} the picture]]", "[[explain me]] ; [[explain {V:to} me]]")))
        + sheet(h("Britisch und amerikanisch"), t(table("britisch ; amerikanisch", "[[colour, centre]] ; [[color, center]]", "[[flat]] ; [[apartment]]|Wohnung", "[[lift]] ; [[elevator]]|Aufzug", "[[trousers]] ; [[pants]]|Hose", "[[holiday]] ; [[vacation]]|Urlaub", "[[at the weekend]] ; [[on the weekend]]|am Wochenende", "[[I’ve just eaten.]] ; [[I just ate.]]|Ich habe gerade gegessen.")), hint("Beides ist richtig. Bleib nur bei einem."))],
    };
  },
};
}
