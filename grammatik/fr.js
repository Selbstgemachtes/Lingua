// Französische Grammatik. Ausgangstexte auf Deutsch, Englisch in fr-en.js. Alle Texte und Beispiele selbst geschrieben. Schreibweise und Bausteine: siehe motor.js. {m:..} {f:..} = Geschlecht. Text@kontext: gleiches deutsches Wort, andere Übersetzung
{
const { tab, tabArt, wandel, satz, strahl, station, sechs, pers: persVon } = window.GRAMMATIK_MOTOR.bau;
const PERSONEN = [["je", "ich"], ["tu", "du"], ["il, elle", "er, sie"], ["nous", "wir"], ["vous", "ihr, Sie"], ["ils, elles", "sie@viele"]], pers = persVon(PERSONEN);
(window.GRAMMATIK ??= {}).fr = {
  id: "fr", quelle: "de", titel: "Französische Grammatik", stimme: "fr", pers: PERSONEN,
  start: { verb: 0, zeit: 0, zeitverb: 0 },
  ueber: {
    bau: [["Bei den Nomen gibt es", [[2, "Geschlechter"], [2, "Zahlen"], [0, "Fälle"]]], ["Bei den Verben gibt es", [[3, "Gruppen: -er, -ir, -re"], [6, "Personen"], [2, "Hilfsverben im Perfekt"]]]],
    gruppen: [
      ["Rund ums Verb", [["verben", "je parl{V:e}"], ["zeiten", "j’ai parlé"], ["alltag", "j’ai faim, je vais"], ["vergangen", "je mange{V:ais}"], ["konjunktiv", "que je vienn{V:e}"], ["befehl", "Viens ! Allez !"]]],
      ["Rund ums Nomen", [["nomen", "{m:le}, {f:la}, du"], ["adjektive", "petit, petit{f:e}"], ["pronomen", "me, le, lui"], ["praep", "à, en, chez"]]],
      ["Rund um den Satz", [["fragen", "ne … pas"], ["saetze", "que, qui, si"]]],
      ["Grundlagen", [["aussprache", "ou, u, oi"], ["zahlen", "un, deux, trois"], ["fallen", "la veste, le car"]]],
    ],
    gegen: ["Anders als im Deutschen", ["Fällt weg", ["das dritte Geschlecht (das)", "alle Fälle bei Nomen", "das Verb am Satzende", "Großschreibung von Nomen"]], ["Kommt dazu", ["Buchstaben, die man nicht spricht", "ein Artikel für „etwas“: du, de la", "ein zweiteiliges Nein: ne … pas", "Endungen bei Adjektiven auch nach „sein“"]]],
  },
  teile: ["Erste Sätze", "Im Alltag", "Kleine Wörter", "Gestern", "Morgen und Wünsche"],
  // id = feste Kennung für das Erledigte, nie ändern oder neu vergeben
  stationen: [
    { id: "laut", t: 0, lesen: true, name: "So klingt es", kurz: "Weniger sprechen, als dasteht", zu: "aussprache", regel: "Am Wortende bleiben ein [[-e]] und die meisten Konsonanten stumm. Einige Buchstabenpaare bilden zusammen einen Laut.",
      tafel: tab("", "[[ou]]|u ; [[u]]|ü", "[[oi]]|ua ; [[au, eau]]|o", "[[ch]]|sch ; [[j, ge, gi]]|sch, aber summend", "[[eu]]|ö ; [[ai]]|ä", "[[qu]]|k ; [[gn]]|nj", "[[ç, ce, ci]]|scharfes s ; [[ca, co]]|ka, ko", "[[é]]|e wie in See ; [[è, ê]]|ä", "[[on, an, en]]|o, a durch die Nase ; [[in, ain]]|ä durch die Nase"),
      bsp: `le chat = die Katze
        beaucoup = viel
        une maison = ein Haus`,
      deutsch: "[[c, r, f, l]] am Ende hört man oft doch: [[avec, hôtel]]. Beginnt das nächste Wort mit einem Vokal, wird der stumme Konsonant oft herübergezogen: [[les amis]] klingt wie „lesami“ mit summendem s. [[h]] ist immer stumm. In kurzen Wörtern wie [[je, le, de]] ist e ein kurzes ö. Betont wird immer die letzte Silbe.",
      ueben: `Katze | chat | scha / schat / tschat | [[ch]] ist sch, das t am Ende ist stumm.
        Wasser | eau | o / e-au / öu | [[eau]] ist ein einziges o.
        drei | trois | trua / trois / troiß | [[oi]] klingt wie ua, das s ist stumm.
        Straße | rue | rü / ru / ru-e | [[u]] ist ü, das e ist stumm.
        ihr, Sie | vous | wu / wous / wü | [[ou]] ist u, das s ist stumm.
        vier | quatre | katr / kwatr / kwatre | [[qu]] ist nur k.
        schön | beau | bo / be-au / beu | [[eau]] ist ein einziges o.
        Junge | garçon | garßon / garkon / gartschon | [[ç]] ist ein scharfes s.
        Kaffee | café | kafee / tschafe / kaf | [[ca]] ist ka, [[é]] am Ende hört man.` },
    { id: "etre", t: 0, name: "Ich bin Léa", kurz: "Das Verb [[être]]", zu: "alltag", wozu: "Sag, wer du bist und woher du kommst.", regel: "Lern jede Form mit ihrem Wort davor. „ich, du, er“ darf nie fehlen.",
      tafel: pers(["{V:suis}", "{V:es}", "{V:est}", "{V:sommes}", "{V:êtes}", "{V:sont}"]),
      bsp: `Je {V:suis} Léa. = Ich bin Léa.
        Vous {V:êtes} de Paris ? = Sind Sie aus Paris?
        Nous {V:sommes} amis. = Wir sind Freunde.`,
      deutsch: "[[vous]] ist „ihr“ und auch das höfliche „Sie“, für einen oder mehrere. [[il]] und [[elle]] stehen auch für Dinge. Vor Berufen steht kein „ein“: [[Je suis médecin]].",
      woerter: "de = aus, von; amis = Freunde; médecin = Arzt, Ärztin; professeur = Lehrer; à = in (einer Stadt); ici = hier",
      ueben: `Ich bin Léa. | Je ___ Léa. | suis / es / est | Zu [[je]] gehört [[suis]].
        Du bist aus Paris. | Tu ___ de Paris. | es / est / suis | Zu [[tu]] gehört [[es]].
        Sie ist Ärztin. | Elle ___ médecin. | est / es / sont | Zu [[elle]] gehört [[est]].
        Wir sind hier. | Nous ___ ici. | sommes / êtes / sont | Zu [[nous]] gehört [[sommes]].
        Sind Sie aus Paris? | Vous ___ de Paris ? | êtes / es / sont | Zu [[vous]] gehört [[êtes]].
        Sie (alle) sind Freunde. | Ils ___ amis. | sont / est / sommes | Zu [[ils]] gehört [[sont]].
        Er ist in Paris. | ___ est à Paris. | Il / Je / Ils | „er“ ist [[il]].
        Ich bin Lehrer. | ___ professeur. | Je suis / Suis / Je suis un de | [[je]] darf nie fehlen.
        Was heißt das? | Vous êtes ici. | Ihr seid hier. / Wir sind hier. / Sie (alle) waren hier. | [[vous]] ist „ihr“ oder das höfliche „Sie“.` },
    { id: "genre", t: 0, name: "Der oder die?", kurz: "[[le, la, les]]", zu: "nomen", wozu: "Es gibt nur männlich und weiblich, kein „das“.", regel: "Lern jedes Wort mit [[un]] oder [[une]]. Vor Vokal oder stummem h werden [[le]] und [[la]] zu [[l’]].",
      tafel: tab(" ; m:er ; f:sie", "ein, eine ; [[{m:un} livre]]|Buch ; [[{f:une} maison]]|Haus", "der, die ; [[{m:le} livre]] ; [[{f:la} maison]]", "vor Vokal ; [[l’hôtel]] ; [[l’eau]]|Wasser", "viele ; [[les livres]] ; [[les maisons]]"),
      bsp: `C’est {m:un} livre. = Das ist ein Buch.
        {f:La} maison est ici. = Das Haus ist hier.
        {m:L’}hôtel est à Paris. = Das Hotel ist in Paris.`,
      deutsch: "Endungen helfen oft: [[-tion, -té, -ette]] sind fast immer weiblich ([[la station, la liberté]]), [[-age, -ment, -eau]] meist männlich ([[le fromage, le bureau]]). Ausnahmen sind zum Beispiel [[la plage, l’eau]]. Einige Wörter mit h behalten [[le, la]]: [[le hamburger, le héros]].",
      woerter: "un livre = Buch; une maison = Haus; un hôtel = Hotel; l’eau (f) = Wasser; un fromage = Käse; un bureau = Büro; une voiture = Auto; une ville = Stadt; une station = Station; la liberté = Freiheit; c’est = das ist",
      ueben: `ein Haus | ___ maison | une / un / la | Weiblich, „ein“: [[une]].
        das Buch | ___ livre | le / la / l’ | Männlich, „das“ (bestimmt): [[le]].
        das Hotel | ___ hôtel | l’ / le / la | [[h]] ist stumm, also [[l’]].
        das Wasser | ___ eau | l’ / la / le | Vor Vokal: [[l’]].
        die Häuser | ___ maisons | les / la / des | „die“ in der Mehrzahl: [[les]].
        ein Buch | ___ livre | un / une / le | Männlich, „ein“: [[un]].
        der Käse | ___ fromage | le / la / l’ | [[-age]] ist meist männlich.
        die Freiheit | ___ liberté | la / le / l’ | [[-té]] ist fast immer weiblich.
        die Bücher | ___ livres | les / le / l’ | In der Mehrzahl immer [[les]].` },
    { id: "pluriel", t: 0, name: "Kleine Häuser", kurz: "Mehrzahl und Adjektive", zu: "adjektive", wozu: "Geschrieben passt sich alles an, oft hört man es nicht.", regel: "Mehrzahl: [[-s]], fast immer stumm. Weiblich: [[-e]] ans Adjektiv.",
      tafel: tab(" ; m:er ; f:sie", "eins ; [[un petit livre]] ; [[une petit{f:e} maison]]", "viele ; [[les petits livres]] ; [[les petit{f:es} maisons]]"),
      bsp: `une voiture vert{f:e} = ein grünes Auto
        Les maisons sont petit{f:es}. = Die Häuser sind klein.
        {V:des} livres = Bücher`,
      deutsch: "Ohne Zahl steht in der Mehrzahl [[des]]: „Bücher“ ist [[des livres]]. Das [[-e]] macht den Konsonanten davor hörbar: [[petit]] klingt „pöti“, [[petite]] „pötit“. Die meisten Adjektive stehen hinter dem Nomen, Farben immer. Kurze wie [[petit, grand, bon]] stehen davor.",
      woerter: "petit = klein; grand = groß; vert = grün; bleu = blau; bon, bonne = gut@adjektiv; noir = schwarz; voiture (f) = Auto; livre (m) = Buch; ville (f) = Stadt",
      ueben: `ein kleines Haus | une ___ maison | petite / petit / petites | [[maison]] ist weiblich: [[-e]].
        ein kleines Buch | un ___ livre | petit / petite / petits | [[livre]] ist männlich, Einzahl.
        ein grünes Auto | une voiture ___ | verte / vert / vertes | [[voiture]] ist weiblich: [[-e]].
        Häuser | ___ maisons | des / les / une | „Häuser“ ohne Artikel: [[des]].
        Die Bücher sind klein. | Les livres sont ___. | petits / petit / petites | Männlich, Mehrzahl: [[-s]].
        die großen Städte | les ___ villes | grandes / grands / grande | [[ville]] ist weiblich, Mehrzahl: [[-es]].
        ein blaues Buch | un livre ___ | bleu / bleue / bleus | Männlich, Einzahl: ohne Endung.
        ein schwarzes Auto | une ___ | voiture noire / noire voiture / voiture noir | Farben stehen dahinter, mit [[-e]].
        Das Haus ist groß. | La maison est ___. | grande / grand / grandes | Auch nach „sein“ passt sich das Adjektiv an.` },
    { id: "er", t: 0, name: "Ich spreche", kurz: "Verben auf [[-er]]", zu: "verben", wozu: "Neun von zehn Verben gehen so.", regel: "Nimm [[-er]] weg und häng die Endung an. [[je, tu, il, ils]] klingen dabei alle gleich.",
      tafel: pers(sechs("parl", "parle parles parle parlons parlez parlent")),
      bsp: `Je parl{V:e} français. = Ich spreche Französisch.
        Vous habit{V:ez} ici ? = Wohnen Sie hier?
        Ils aim{V:ent} Paris. = Sie lieben Paris.`,
      deutsch: "[[-e, -es, -ent]] sind stumm. [[-er]] in der Grundform und [[-ez]] klingen beide wie é: [[parler, parlez]]. Vor Vokal wird [[je]] zu [[j’]]: [[j’aime, j’habite]]. Für „wir“ sagt man im Alltag meist [[on]] mit der Form von „er“: [[On parle]].",
      woerter: "parler = sprechen; habiter = wohnen; aimer = lieben, mögen; travailler = arbeiten; chercher = suchen; français = Französisch; ici = hier; beaucoup = viel",
      ueben: `Ich spreche Französisch. | Je ___ français. | parle / parles / parlent | Zu [[je]] gehört [[-e]].
        Wohnst du hier? | Tu ___ ici ? | habites / habite / habitez | Zu [[tu]] gehört [[-es]].
        Wir arbeiten viel. | Nous ___ beaucoup. | travaillons / travaillez / travaillent | Zu [[nous]] gehört [[-ons]].
        Sprechen Sie Französisch? | Vous ___ français ? | parlez / parlons / parles | Zu [[vous]] gehört [[-ez]].
        Sie (alle) lieben Paris. | Elles ___ Paris. | aiment / aime / aimes | Zu [[elles]] gehört [[-ent]], stumm.
        Ich wohne in Paris. | ___ à Paris. | J’habite / Je habite / Je habites | Vor stummem h: [[j’]].
        Léa sucht ein Hotel. | Léa ___ un hôtel. | cherche / cherches / cherchent | Léa ist „sie“: [[-e]].
        Wir (im Alltag) arbeiten hier. | On ___ ici. | travaille / travaillons / travaillent | [[on]] steht mit der Form von „er“.
        Was heißt das? | On parle beaucoup. | Wir sprechen viel. / Ich spreche viel. / Ihr sprecht viel. | [[on]] heißt „man“ und im Alltag „wir“.` },
    { id: "nepas", t: 0, name: "Nein, nicht, nichts", kurz: "[[ne … pas]]", zu: "fragen", wozu: "Verneinen mit zwei Wörtern.", regel: "[[ne]] vor das Verb, [[pas]] dahinter.",
      tafel: satz("Je ; V:ne ; parle ; V:pas") + tab("", "[[ne … pas]]|nicht ; [[ne … jamais]]|nie", "[[ne … rien]]|nichts ; [[ne … plus]]|nicht mehr"),
      bsp: `Je {V:ne} travaille {V:pas}. = Ich arbeite nicht.
        Il {V:n’}est {V:pas} ici. = Er ist nicht hier.
        Je {V:ne} cherche {V:rien}. = Ich suche nichts.`,
      deutsch: "Vor Vokal wird [[ne]] zu [[n’]]. Beim Sprechen lassen viele [[ne]] weg: [[Je travaille pas]]. Geschrieben gehört es hin. [[jamais, rien, plus]] stehen statt [[pas]], nie mit ihm zusammen.",
      woerter: "non = nein; pas = nicht; jamais = nie; rien = nichts; plus = nicht mehr (mit ne); manger = essen",
      ueben: `Ich spreche nicht. | Je ne parle ___. | pas / ne / non | Hinter das Verb: [[pas]].
        Er arbeitet nie. | Il ne travaille ___. | jamais / rien / non | „nie“ ist [[jamais]].
        Ich suche nichts. | Je ne cherche ___. | rien / jamais / non | „nichts“ ist [[rien]].
        Sie ist nicht hier. | Elle ___ ici. | n’est pas / ne pas est / est ne pas | [[n’]] vor das Verb, [[pas]] dahinter.
        Wir wohnen nicht mehr hier. | Nous n’habitons ___ ici. | plus / rien / non | „nicht mehr“ ist [[plus]].
        Du isst nicht. | Tu ___ manges pas. | ne / n’ / non | Vor Konsonant: [[ne]].
        Ich mag Paris nicht. | Je ___ pas Paris. | n’aime / ne aime / aime ne | Vor Vokal: [[n’]].
        Nein, ich bin nicht Léa. | ___, je ne suis pas Léa. | Non / Pas / Ne | „nein“ allein ist [[non]].
        Was heißt das? | Il ne mange rien. | Er isst nichts. / Er isst nie. / Er isst nicht mehr. | [[rien]] ist „nichts“.` },
    { id: "question", t: 0, name: "Fragen stellen", kurz: "[[est-ce que]]", zu: "fragen", wozu: "Ein kleiner Baustein macht jeden Satz zur Frage.", regel: "Stell [[est-ce que]] vor den Satz. Sonst ändert sich nichts.",
      tafel: satz("V:Est-ce que ; tu ; parles ; français ?") + satz("Où|wo ; V:est-ce que ; tu ; habites ?") + tab("", "[[où]]|wo, wohin ; [[quand]]|wann", "[[comment]]|wie ; [[pourquoi]]|warum", "[[qui]]|wer ; [[qu’est-ce que]]|was"),
      bsp: `{V:Est-ce que} vous travaillez ici ? = Arbeiten Sie hier?
        {V:Où est-ce que} tu habites ? = Wo wohnst du?
        {V:Qu’est-ce que} tu cherches ? = Was suchst du?`,
      deutsch: "Es geht auch kürzer. Im Alltag hebt man oft nur die Stimme: [[Tu habites ici ?]] oder stellt das Fragewort ans Ende: [[Tu habites où ?]] „was“ heißt dort [[quoi]]: [[Tu fais quoi ?]] Förmlich dreht man um: [[Où habitez-vous ?]] Vor Vokal: [[est-ce qu’il]]. Nach [[qui]] (wer) kommt gleich das Verb: [[Qui habite ici ?]]",
      woerter: "où = wo, wohin; quand = wann; comment = wie; pourquoi = warum; qui = wer; oui = ja; manger = essen; regarder = ansehen",
      ueben: `Wohnst du hier? | ___ tu habites ici ? | Est-ce que / Qu’est-ce que / Qui est | Eine Ja-Nein-Frage: [[est-ce que]].
        Was suchst du? | ___ tu cherches ? | Qu’est-ce que / Est-ce que / Qui | „was“: [[qu’est-ce que]].
        Wo arbeiten Sie? | ___ est-ce que vous travaillez ? | Où / Quand / Qui | „wo“ ist [[où]].
        Wann essen wir? | ___ est-ce que nous mangeons ? | Quand / Où / Comment | „wann“ ist [[quand]].
        Wer wohnt hier? | ___ habite ici ? | Qui / Que / Où | „wer“ ist [[qui]].
        Warum arbeitet er nicht? | ___ est-ce qu’il ne travaille pas ? | Pourquoi / Comment / Quand | „warum“ ist [[pourquoi]].
        Wohnt sie in Paris? | Est-ce ___ elle habite à Paris ? | qu’ / que / qui | Vor Vokal: [[qu’]].
        Wo wohnst du? | Où est-ce que ___ ? | tu habites / habites tu / tu habite | Nach [[est-ce que]] bleibt der Satz, wie er ist.
        Was heißt das? | Comment est-ce que vous travaillez ? | Wie arbeiten Sie? / Wann arbeiten Sie? / Wo arbeiten Sie? | [[comment]] ist „wie“.` },

    { id: "avoir", t: 1, name: "Ich habe Hunger", kurz: "[[avoir]] und [[il y a]]", zu: "alltag", wozu: "Haben, und vieles, was man auf Französisch „hat“.", regel: "Lern [[avoir]] auswendig. Du brauchst es auch für die Vergangenheit.",
      tafel: tabArt("eng", "", "[[j’{V:ai}]]|ich habe ; [[nous {V:avons}]]|wir haben", "[[tu {V:as}]]|du hast ; [[vous {V:avez}]]|ihr habt", "[[il {V:a}]]|er hat ; [[ils {V:ont}]]|sie haben"),
      bsp: `J’{V:ai} faim. = Ich habe Hunger.
        Elle {V:a} vingt ans. = Sie ist zwanzig Jahre alt.
        {V:Il y a} un hôtel ici. = Hier gibt es ein Hotel.`,
      deutsch: "[[je]] wird vor [[ai]] zu [[j’]]. Das Alter „hat“ man, und [[ans]] (Jahre) muss dabeistehen. [[il y a]] (es gibt) bleibt immer gleich, verneint [[il n’y a pas]].",
      woerter: "faim = Hunger; soif = Durst; ans = Jahre; vingt = zwanzig; trente = dreißig; le temps = Zeit; un problème = Problem; un frère = Bruder",
      ueben: `Ich habe Durst. | J’___ soif. | ai / as / a | Zu [[j’]] gehört [[ai]].
        Hast du Hunger? | Tu ___ faim ? | as / a / es | Hunger „hat“ man: [[avoir]].
        Wir haben ein Problem. | Nous ___ un problème. | avons / avez / sommes | Zu [[nous]] gehört [[avons]].
        Sie (alle) haben Zeit. | Ils ___ le temps. | ont / sont / a | Zu [[ils]] gehört [[ont]], [[sont]] ist „sind“.
        Ich bin dreißig Jahre alt. | J’ai trente ___. | ans / vieux / an | [[ans]] muss dabeistehen.
        Er ist zwanzig Jahre alt. | Il ___ vingt ans. | a / est / as | Das Alter „hat“ man.
        Hier gibt es ein Hotel. | ___ un hôtel ici. | Il y a / Il est / Il a | „es gibt“ ist [[il y a]].
        Haben Sie einen Bruder? | Vous ___ un frère ? | avez / êtes / avons | Zu [[vous]] gehört [[avez]].
        Was heißt das? | Il y a un problème. | Es gibt ein Problem. / Er hat ein Problem. / Er ist ein Problem. | [[il y a]] ist „es gibt“.` },
    { id: "aller", t: 1, name: "Ich gehe, ich werde", kurz: "[[aller]] und [[au]]", zu: "alltag", wozu: "Wohin du gehst und was du vorhast.", regel: "[[aller]] und ein Ort: gehen oder fahren. [[aller]] und ein zweites Verb: gleich oder bald tun.",
      tafel: pers(["{V:vais}", "{V:vas}", "{V:va}", "{V:allons}", "{V:allez}", "{V:vont}"]),
      bsp: `Je {V:vais} au cinéma. = Ich gehe ins Kino.
        Je {V:vais} travailler. = Ich werde arbeiten.
        Ça {V:va} ? = Wie geht’s?`,
      deutsch: "[[à]] und [[le]] verschmelzen zu [[au]], [[à]] und [[les]] zu [[aux]]. [[à la]] und [[à l’]] bleiben: [[au bureau, à la maison, à l’hôtel]]. Ebenso [[de le]] zu [[du]] und [[de les]] zu [[des]].",
      woerter: "le cinéma = Kino; la gare = Bahnhof; la plage = Strand; le bureau = Büro; à la maison = nach Hause, zu Hause; demain = morgen; les toilettes = Toilette",
      ueben: `Ich gehe ins Kino. | Je vais ___ cinéma. | au / à le / à la | [[à le]] wird [[au]].
        Wir gehen zum Strand. | Nous allons ___ plage. | à la / au / à le | [[la plage]]: [[à la]] bleibt.
        Gehst du zum Bahnhof? | Tu ___ à la gare ? | vas / va / vais | Zu [[tu]] gehört [[vas]].
        Sie (alle) gehen ins Büro. | Ils ___ au bureau. | vont / sont / allons | Zu [[ils]] gehört [[vont]].
        Morgen werde ich arbeiten. | Demain, je vais ___. | travailler / travaille / au travaille | Das zweite Verb steht in der Grundform.
        Wir gehen ins Hotel. | Nous allons ___ hôtel. | à l’ / au / à la | Vor stummem h: [[à l’]].
        Was wirst du essen? | Qu’est-ce que tu ___ manger ? | vas / es / as | Bald tun: [[aller]].
        Wohin gehen Sie? | Où est-ce que vous ___ ? | allez / avez / aller | Zu [[vous]] gehört [[allez]].
        Was heißt das? | Elle va travailler ici. | Sie wird hier arbeiten. / Sie arbeitet nie hier. / Sie hat hier gearbeitet. | [[va]] und Grundform: gleich oder bald.` },
    { id: "partitif", t: 1, name: "Brot und Wasser", kurz: "[[du, de la, des]]", zu: "nomen", wozu: "Im Deutschen sagst du nur „Brot“, im Französischen „vom Brot“.", regel: "Eine unbestimmte Menge braucht einen Artikel: [[du, de la, de l’, des]]. Nach Nein wird daraus nur [[de]].",
      tafel: tab(" ; ja ; nein", "männlich ; [[{m:du} pain]]|Brot ; [[pas {V:de} pain]]", "weiblich ; [[{f:de la} soupe]]|Suppe ; [[pas {V:de} soupe]]", "vor Vokal ; [[de l’eau]]|Wasser ; [[pas {V:d’}eau]]", "viele ; [[des œufs]]|Eier ; [[pas {V:d’}œufs]]"),
      bsp: `Je mange {m:du} pain. = Ich esse Brot.
        Il y a {f:de la} soupe. = Es gibt Suppe.
        Je n’ai pas {V:de} voiture. = Ich habe kein Auto.`,
      deutsch: "Auch [[un]] und [[une]] werden nach Nein zu [[de]]. [[le, la, les]] bleiben: [[Je n’aime pas le café]]. Nach Mengen steht nur [[de]]: [[beaucoup de pain, un kilo de tomates]]. Bei Vorlieben meint man das Ganze, dann steht [[le, la, les]]: [[J’aime le café]] (ich mag Kaffee). Nach „sein“ bleibt der Artikel: [[Ce n’est pas du pain]].",
      woerter: "le pain = Brot; la soupe = Suppe; l’eau (f) = Wasser; un œuf, des œufs = Ei, Eier; le lait = Milch; la viande = Fleisch; le vin = Wein; beaucoup de = viel, viele; acheter, j’achète = kaufen",
      ueben: `Ich esse Brot. | Je mange ___ pain. | du / de / de la | Männlich, eine Menge: [[du]].
        Ich esse kein Brot. | Je ne mange pas ___ pain. | de / du / le | Nach [[pas]]: [[de]].
        Wir kaufen Fleisch. | Nous achetons ___ viande. | de la / du / de | Weiblich: [[de la]].
        Er kauft Wasser. | Il achète ___ eau. | de l’ / du / de la | Vor Vokal: [[de l’]].
        Es gibt viel Wein. | Il y a beaucoup ___ vin. | de / du / des | Nach einer Menge: [[de]].
        Ich mag Milch. | J’aime ___ lait. | le / du / de | Vorliebe: [[le]].
        Hast du Eier? | Tu as ___ œufs ? | des / de / du | Mehrzahl: [[des]].
        Wir haben kein Auto. | Nous n’avons pas ___ voiture. | de / une de / la une | Nach [[pas]]: [[de]].
        Es gibt kein Wasser. | Il n’y a pas ___ eau. | d’ / de l’ / de la | Nach [[pas]] vor Vokal: [[d’]].` },
    { id: "irre", t: 1, name: "Ich verkaufe, ich beende", kurz: "Verben auf [[-ir]] und [[-re]]", zu: "verben", wozu: "Die zwei kleineren Gruppen.", regel: "Ihre Endungen sind [[-s, -s, -t]] oder nichts. In der Mehrzahl schiebt [[finir]] ein [[-iss-]] ein.",
      tafel: tab(" ; [[finir]]|beenden ; [[vendre]]|verkaufen", "[[je]] ; [[fin{V:is}]] ; [[vend{V:s}]]", "[[tu]] ; [[fin{V:is}]] ; [[vend{V:s}]]", "[[il, elle]] ; [[fin{V:it}]] ; [[vend]]", "[[nous]] ; [[fin{V:issons}]] ; [[vend{V:ons}]]", "[[vous]] ; [[fin{V:issez}]] ; [[vend{V:ez}]]", "[[ils, elles]] ; [[fin{V:issent}]] ; [[vend{V:ent}]]"),
      bsp: `Je fin{V:is} à six heures. = Ich mache um sechs Uhr Schluss.
        Ils vend{V:ent} du pain. = Sie verkaufen Brot.
        Nous chois{V:issons} un hôtel. = Wir wählen ein Hotel.`,
      deutsch: "Einige auf [[-ir]] haben kein [[-iss-]]: [[partir]] (weggehen), [[dormir]] (schlafen), [[sortir]] (ausgehen): [[je pars, il part, nous partons; je dors, il dort, nous dormons]]. [[ouvrir]] (öffnen) geht wie [[-er]]: [[j’ouvre]].",
      woerter: "finir = beenden; choisir = wählen; vendre = verkaufen; attendre = warten auf; répondre = antworten; partir = weggehen, abfahren; dormir = schlafen; le train = Zug",
      ueben: `Wir wählen ein Hotel. | Nous ___ un hôtel. | choisissons / choisons / choisissez | „wir“ mit [[-iss-]]: [[-issons]].
        Ich warte auf den Zug. | J’___ le train. | attends / attend / attende | Zu [[je]] gehört [[-s]].
        Er verkauft das Auto. | Il ___ la voiture. | vend / vends / vende | Bei [[-re]] hat „er“ keine Endung.
        Du beendest das Buch. | Tu ___ le livre. | finis / finit / finisses | Zu [[tu]] gehört [[-is]].
        Sie (alle) warten. | Elles ___. | attendent / attend / attendez | Zu [[elles]] gehört [[-ent]].
        Der Zug fährt ab. | Le train ___. | part / partit / pars | [[partir]] ohne [[-iss-]]: [[part]].
        Ihr schlaft viel. | Vous ___ beaucoup. | dormez / dormissez / dorment | [[dormir]] ohne [[-iss-]]: [[-ez]].
        Sie (alle) wählen einen Wein. | Ils ___ un vin. | choisissent / choisent / choisit | Mehrere mit [[-iss-]]: [[-issent]].
        Was heißt das? | Nous répondons. | Wir antworten. / Ihr antwortet. / Sie antworten. | [[nous]] und [[-ons]]: wir.` },
    { id: "faire", t: 1, name: "Ich mache, ich nehme", kurz: "[[faire]] und [[prendre]]", zu: "verben", wozu: "Zwei Verben mit eigenen Formen, die du täglich brauchst.", regel: "Lern sie auswendig. Achte auf [[vous faites]] und auf das fehlende d in [[nous prenons]].",
      tafel: tab(" ; [[faire]]|machen ; [[prendre]]|nehmen", "[[je]] ; [[fais]] ; [[prends]]", "[[tu]] ; [[fais]] ; [[prends]]", "[[il, elle]] ; [[fait]] ; [[prend]]", "[[nous]] ; [[faisons]] ; [[prenons]]", "[[vous]] ; [[{V:faites}]] ; [[prenez]]", "[[ils, elles]] ; [[{V:font}]] ; [[prennent]]"),
      bsp: `Qu’est-ce que tu {V:fais} ? = Was machst du?
        Je {V:prends} un café. = Ich nehme einen Kaffee.
        Il {V:fait} froid. = Es ist kalt.`,
      deutsch: "Das Wetter „macht“: [[il fait beau]] (es ist schön), [[il fait chaud]] (es ist warm). Wie [[prendre]] gehen [[apprendre]] (lernen) und [[comprendre]] (verstehen). Sprachen haben hier [[le]]: [[apprendre le français]], aber [[parler français]].",
      woerter: "faire = machen; prendre = nehmen; apprendre = lernen; comprendre = verstehen; froid = kalt; chaud = warm; beau = schön; du sport = Sport; le train = Zug",
      ueben: `Ich nehme den Zug. | Je ___ le train. | prends / prend / prendre | Zu [[je]] gehört [[prends]].
        Was machen Sie? | Qu’est-ce que vous ___ ? | faites / faisez / fais | Eine eigene Form: [[vous faites]].
        Wir machen Sport. | Nous ___ du sport. | faisons / faites / font | Zu [[nous]] gehört [[faisons]].
        Wir nehmen einen Kaffee. | Nous ___ un café. | prenons / prendons / prennent | Ohne d: [[prenons]].
        Es ist kalt. | Il ___ froid. | fait / est / a | Das Wetter „macht“: [[il fait]].
        Sie (alle) machen Sport. | Ils ___ du sport. | font / faisent / sont | Eine eigene Form: [[ils font]].
        Sie (alle) lernen Französisch. | Elles ___ français. | apprennent le / apprendent le / apprend le | Wie [[prendre]], mit doppeltem n.
        Ich verstehe nicht. | Je ne ___ pas. | comprends / comprend / comprenez | Wie [[prendre]]: [[je comprends]].
        Was heißt das? | Tu prends le train ? | Nimmst du den Zug? / Nimmt er den Zug? / Hast du den Zug genommen? | [[tu prends]]: du nimmst.` },
    { id: "vouloir", t: 1, name: "Ich kann, will, muss", kurz: "[[pouvoir, vouloir, devoir]]", zu: "verben", wozu: "Drei Verben, die ein zweites mitbringen.", regel: "Danach steht das zweite Verb in der Grundform.",
      tafel: tab(" ; [[pouvoir]]|können ; [[vouloir]]|wollen ; [[devoir]]|müssen", "[[je]] ; [[peux]] ; [[veux]] ; [[dois]]", "[[tu]] ; [[peux]] ; [[veux]] ; [[dois]]", "[[il]] ; [[peut]] ; [[veut]] ; [[doit]]", "[[nous]] ; [[pouvons]] ; [[voulons]] ; [[devons]]", "[[vous]] ; [[pouvez]] ; [[voulez]] ; [[devez]]", "[[ils]] ; [[peuvent]] ; [[veulent]] ; [[doivent]]"),
      bsp: `Je {V:peux} payer ? = Kann ich zahlen?
        Il {V:veut} partir. = Er will gehen.
        Nous {V:devons} attendre. = Wir müssen warten.`,
      deutsch: "Höflicher ist [[je voudrais]] (ich hätte gern, ich möchte). Etwas gelernt haben ist [[savoir]]: [[Je sais nager]] (ich kann schwimmen). „Man muss“ ist [[il faut]]: [[Il faut attendre]]. Vorsicht: [[Tu ne dois pas partir]] heißt „du darfst nicht gehen“.",
      woerter: "payer = zahlen; attendre = warten; partir = weggehen; dormir = schlafen; nager = schwimmen; je voudrais = ich möchte; il faut = man muss",
      ueben: `Ich will schlafen. | Je ___ dormir. | veux / veut / veulent | [[pouvoir]] und [[vouloir]] haben bei [[je]] und [[tu]] ein [[-x]].
        Kannst du warten? | Tu ___ attendre ? | peux / peut / pouvez | Zu [[tu]] gehört [[peux]].
        Er muss zahlen. | Il doit ___. | payer / paye / payez | Das zweite Verb steht in der Grundform.
        Wir wollen gehen. | Nous ___ partir. | voulons / veulons / voulez | Bei [[nous]] steht [[ou]].
        Sie (alle) können nicht warten. | Ils ne ___ pas attendre. | peuvent / pouvent / peut | Zu [[ils]] gehört [[peuvent]].
        Ich möchte einen Kaffee. (höflich) | Je ___ un café. | voudrais / veut / dois | Höflich: [[je voudrais]].
        Man muss warten. | Il ___ attendre. | faut / faux / fait | „man muss“ ist [[il faut]].
        Ich kann schwimmen. (gelernt) | Je ___ nager. | sais / suis / sait | Gelernt: [[savoir]].
        Müssen Sie gehen? | Vous ___ partir ? | devez / doivez / devons | Zu [[vous]] gehört [[devez]].` },
    { id: "cest", t: 1, name: "Das ist, er ist", kurz: "[[c’est]] oder [[il est]]", zu: "saetze", wozu: "Zweimal „ist“, je nachdem, was folgt.", regel: "Vor einem Artikel, einem Namen oder [[mon, ma]]: [[c’est]]. Vor einem Adjektiv oder Beruf, wenn du eine bestimmte Person oder Sache meinst: [[il est, elle est]].",
      tafel: tab("[[c’est]] ; [[il est, elle est]]", "[[C’est un ami.]]|Das ist ein Freund. ; [[Il est gentil.]]|Er ist nett.", "[[C’est Léa.]]|Das ist Léa. ; [[Elle est médecin.]]|Sie ist Ärztin.", "[[C’est une ville.]]|Das ist eine Stadt. ; [[Elle est grande.]]|Sie ist groß."),
      bsp: `{V:C’est} mon frère. = Das ist mein Bruder.
        {V:Il est} fatigué. = Er ist müde.
        {V:Ce sont} des amis. = Das sind Freunde.`,
      deutsch: "Meinst du etwas ganz allgemein, steht [[c’est]] auch vor einem Adjektiv: [[C’est bon !]] (Das schmeckt gut!) [[C’est cher.]] (Das ist teuer.) Die Uhrzeit hat [[il est]]: [[Il est six heures]].",
      woerter: "un ami, une amie = Freund, Freundin; gentil, gentille = nett; fatigué = müde; cher = teuer; mon = mein; heure = Stunde, Uhr",
      ueben: `Das ist ein Freund. | ___ un ami. | C’est / Il est / Est | Vor [[un]]: [[c’est]].
        Er ist müde. | ___ fatigué. | Il est / C’est un / C’est | Ein Adjektiv, eine bestimmte Person: [[il est]].
        Das ist Léa. | ___ Léa. | C’est / Elle est / Il est | Vor einem Namen: [[c’est]].
        Sie ist Lehrerin. | ___ professeur. | Elle est / C’est / Ce | Beruf ohne Artikel: [[elle est]].
        Das sind Freunde. | ___ des amis. | Ce sont / Ils sont / Il y a | Mehrere vor Artikel: [[ce sont]].
        Es ist sechs Uhr. | ___ six heures. | Il est / C’est à / Elle est | Die Uhrzeit: [[il est]].
        Das ist teuer! (allgemein) | ___ cher ! | C’est / Il / Elle est | Allgemein: [[c’est]].
        Das Haus? Es ist groß. | La maison ? ___ grande. | Elle est / Il est / C’est une | [[la maison]] ist weiblich: [[elle est]].
        Das ist nicht mein Bruder. | Ce ___ mon frère. | n’est pas / pas est / est non | [[ne … pas]] um das Verb.` },
    { id: "mon", t: 1, name: "Mein und dein", kurz: "[[mon, ma, mes]]", zu: "pronomen", wozu: "Sag, wem etwas gehört.", regel: "Es zählt das Geschlecht der Sache, nicht das der Person: [[mon livre, ma maison, mes livres]].",
      tafel: tab(" ; m:er ; f:sie ; viele", "mein ; [[mon]] ; [[ma]] ; [[mes]]", "dein ; [[ton]] ; [[ta]] ; [[tes]]", "sein, ihr ; [[son]] ; [[sa]] ; [[ses]]", "unser ; [[notre]] ; [[notre]] ; [[nos]]", "euer, Ihr ; [[votre]] ; [[votre]] ; [[vos]]", "ihr (von mehreren) ; [[leur]] ; [[leur]] ; [[leurs]]"),
      bsp: `{V:Ma} sœur habite à Lyon. = Meine Schwester wohnt in Lyon.
        C’est {V:votre} voiture ? = Ist das Ihr Auto?
        le livre {V:de} Léa = Léas Buch`,
      deutsch: "[[son livre]] ist „sein Buch“ und „ihr Buch“. Vor Vokal steht auch bei weiblichen Wörtern [[mon, ton, son]]: [[mon amie]] (meine Freundin). Ein -s wie in „Léas“ gibt es nicht, dafür steht [[de]].",
      woerter: "sœur (f) = Schwester; frère (m) = Bruder; parents = Eltern; ami, amie = Freund, Freundin; clé (f) = Schlüssel; chien (m) = Hund",
      ueben: `mein Bruder | ___ frère | mon / ma / mes | Männlich: [[mon]].
        meine Schwester | ___ sœur | ma / mon / mes | Weiblich: [[ma]].
        deine Eltern | ___ parents | tes / ton / ta | Mehrzahl: [[tes]].
        sein Haus | ___ maison | sa / son / ses | [[maison]] ist weiblich: [[sa]].
        ihr Hund (von Léa) | ___ chien | son / sa / leur | [[chien]] ist männlich: [[son]], auch wenn er Léa gehört.
        meine Freundin | ___ amie | mon / ma / mes | Vor Vokal: [[mon]].
        unser Auto | ___ voiture | notre / nos / nous | Einzahl: [[notre]].
        Ihre Schlüssel (höflich) | ___ clés | vos / votre / vous | Mehrzahl: [[vos]].
        Léas Hund | le chien ___ | de Léa / Léas / à la Léa | Besitz: [[de]].` },
    { id: "se", t: 1, name: "Ich stehe auf", kurz: "[[je me lève]]", zu: "pronomen", wozu: "Der Tagesablauf braucht oft ein „mich“.", regel: "[[me, te, se, nous, vous, se]] stehen vor dem Verb.",
      tafel: tabArt("eng", "", "[[je {V:me} lève]]|ich stehe auf ; [[nous {V:nous} levons]]|wir stehen auf", "[[tu {V:te} lèves]]|du stehst auf ; [[vous {V:vous} levez]]|ihr steht auf", "[[il {V:se} lève]]|er steht auf ; [[ils {V:se} lèvent]]|sie stehen auf"),
      bsp: `Je {V:me} lève à sept heures. = Ich stehe um sieben auf.
        Tu {V:t’}appelles comment ? = Wie heißt du?
        On {V:se} repose. = Wir ruhen uns aus.`,
      deutsch: "Vor Vokal: [[m’, t’, s’]]. Verneint wird außen herum: [[Je {V:ne} me lève {V:pas}]]. Nicht jedes „sich“ gibt es in beiden Sprachen: [[se lever]] (aufstehen) und [[s’appeler]] (heißen) haben im Deutschen keins.",
      woerter: "se lever = aufstehen; s’appeler = heißen; se reposer = sich ausruhen; se coucher = ins Bett gehen; se laver = sich waschen; tôt = früh; tard = spät; à sept heures = um sieben",
      ueben: `Ich heiße Léa. | Je ___ Léa. | m’appelle / me appelle / s’appelle | Vor Vokal: [[m’]].
        Du stehst früh auf. | Tu ___ lèves tôt. | te / se / me | Zu [[tu]] gehört [[te]].
        Sie geht spät ins Bett. | Elle ___ couche tard. | se / la / te | Zu [[elle]] gehört [[se]].
        Wir waschen uns. | Nous ___ lavons. | nous / se / vous | Zu [[nous]] gehört noch einmal [[nous]].
        Ruht ihr euch aus? | Vous ___ reposez ? | vous / se / nous | Zu [[vous]] gehört noch einmal [[vous]].
        Ich stehe nicht auf. | Je ne ___ pas. | me lève / lève me / se lève | [[me]] steht direkt vor dem Verb.
        Sie (alle) stehen um sieben auf. | Ils ___ à sept heures. | se lèvent / les lèvent / se lève | [[se]] und [[-ent]].
        Wir (im Alltag) ruhen uns aus. | On ___ repose. | se / nous / vous | [[on]] steht mit [[se]].
        Was heißt das? | Il s’appelle Paul. | Er heißt Paul. / Er ruft Paul an. / Ich heiße Paul. | [[s’appeler]] ist „heißen“.` },
    { id: "le", t: 2, name: "Ich sehe ihn", kurz: "[[le, la, les]] vor dem Verb", zu: "pronomen", wozu: "Nicht alles zweimal nennen.", regel: "„ihn, sie, es“ heißen [[le, la, les]], genau wie der Artikel. Sie stehen vor dem Verb.",
      tafel: satz("Je ; V:le|ihn, es ; vois|sehe", "Je ; V:la|sie@ding ; vois|sehe", "Je ; V:les|sie@wen ; vois|sehe"),
      bsp: `Le livre ? Je {m:le} lis. = Das Buch? Ich lese es.
        Tu {V:me} vois ? = Siehst du mich?
        Je ne {f:la} connais pas. = Ich kenne sie nicht.`,
      deutsch: "Vor Vokal: [[l’]]. „mich, dich, uns, euch, Sie“ sind [[me, te, nous, vous]]. Folgt ein zweites Verb in der Grundform, steht das Wort direkt vor diesem: [[Je veux {V:le} voir]] (ich will ihn sehen).",
      woerter: "voir, je vois, tu vois = sehen; lire, je lis = lesen; connaître, je connais = kennen; chercher = suchen; acheter, j’achète = kaufen; inviter = einladen; le film = Film; la clé = Schlüssel",
      ueben: `Den Film? Ich kenne ihn. | Le film ? Je ___ connais. | le / la / lui | [[le film]]: [[le]].
        Die Suppe? Ich kaufe sie. | La soupe ? Je ___ achète. | l’ / la / le | Vor Vokal: [[l’]].
        Die Schlüssel? Ich suche sie. | Les clés ? Je ___ cherche. | les / la / leur | Mehrzahl: [[les]].
        Siehst du mich? | Tu ___ vois ? | me / moi / je | „mich“ ist [[me]].
        Ich lade dich ein. | Je ___ invite. | t’ / toi / tu | „dich“ vor Vokal: [[t’]].
        Léa? Ich kenne sie nicht. | Léa ? Je ne ___ pas. | la connais / connais la / connais elle | [[la]] vor dem Verb.
        Ich will es sehen. (das Buch) | Je veux ___. | le voir / voir le / lui voir | Vor das zweite Verb.
        Er lädt uns ein. | Il ___ invite. | nous / nos / on | „uns“ ist [[nous]].
        Was heißt das? | Je ne le vois pas. | Ich sehe ihn nicht. / Er sieht mich nicht. / Ich sehe sie (alle) nicht. | [[le]] ist „ihn“ oder „es“.` },
    { id: "lui", t: 2, name: "Ich gebe ihm", kurz: "[[lui]] und [[leur]]", zu: "pronomen", wozu: "Wem? Auch das steht vor dem Verb.", regel: "„ihm“ und „ihr“ sind beide [[lui]], „ihnen“ ist [[leur]].",
      tafel: satz("Je ; V:lui|ihm, ihr ; donne|gebe ; un livre", "Je ; V:leur|ihnen ; donne|gebe ; un livre"),
      bsp: `Je {V:lui} écris. = Ich schreibe ihm.
        Elle {V:leur} parle. = Sie spricht mit ihnen.
        Tu {V:me} donnes la clé ? = Gibst du mir den Schlüssel?`,
      deutsch: "Bei „mir, dir, uns, euch“ gibt es keinen Unterschied zu „mich, dich“: [[me, te, nous, vous]]. Ob [[le]] oder [[lui]], verrät das Verb: Folgt bei einem Namen [[à]], nimm meist [[lui]]: [[parler {V:à} Paul, je {V:lui} parle]]. Ausnahme: [[penser à Paul, je pense à lui]]. [[le, la, les]] stehen vor [[lui, leur]]: [[Je {V:le lui} donne]], aber nach [[me, te, nous, vous]]: [[Il {V:me le} donne]].",
      woerter: "donner à = geben; écrire à, j’écris = schreiben; parler à = sprechen mit; téléphoner à = anrufen; répondre à = antworten; aider = helfen (mit le, la, les); une lettre = Brief",
      ueben: `Ich schreibe ihr. | Je ___ écris. | lui / la / elle | Wem? [[lui]], auch für „ihr“.
        Ich schreibe ihnen. | Je ___ écris. | leur / les / lui | Wem? Mehreren: [[leur]].
        Er ruft Paul an. Er ruft ihn an. | Il ___ téléphone. | lui / le / l’ | [[téléphoner à]]: [[lui]].
        Ich spreche mit ihnen. | Je ___ parle. | leur / les / eux | [[parler à]]: [[leur]].
        Ich helfe ihr. | Je ___ aide. | l’ / lui / leur | [[aider]] steht ohne [[à]]: [[la]], vor Vokal [[l’]].
        Gibst du mir das Buch? | Tu ___ donnes le livre ? | me / moi / mon | „mir“ ist [[me]].
        Ich gebe es ihm. (das Buch) | Je ___ donne. | le lui / lui le / lui les | [[le]] steht vor [[lui]].
        Er antwortet uns. | Il ___ répond. | nous / leur / nos | „uns“ ist [[nous]].
        Was heißt das? | Je lui donne la clé. | Ich gebe ihm den Schlüssel. / Er gibt mir den Schlüssel. / Ich gebe ihnen den Schlüssel. | [[lui]] ist „ihm“ oder „ihr“.` },
    { id: "yen", t: 2, name: "Dorthin, davon", kurz: "[[y]] und [[en]]", zu: "pronomen", wozu: "Zwei winzige Wörter, die ganze Satzteile ersetzen.", regel: "[[y]] ersetzt [[à]] und einen Ort. [[en]] ersetzt [[de]] und eine Sache, auch jede Menge.",
      tafel: tab("ganz ; kurz", "[[Je vais {V:à Paris}.]]|Ich fahre nach Paris. ; [[J’{V:y} vais.]]|Ich fahre dorthin.", "[[Je mange {V:du pain}.]]|Ich esse Brot. ; [[J’{V:en} mange.]]|Ich esse welches.", "[[J’ai deux {V:frères}.]]|Ich habe zwei Brüder. ; [[J’{V:en} ai deux.]]|Ich habe zwei."),
      bsp: `On {V:y} va ! = Gehen wir!
        Tu {V:en} veux ? = Willst du etwas davon?
        Je n’{V:en} ai pas. = Ich habe keins.`,
      deutsch: "Beide stehen vor dem Verb. Im Deutschen lässt man „davon“ oft weg, im Französischen nie: [[J’en ai deux]]. [[y]] steht auch für „darin, dort“: [[J’y habite]].",
      woerter: "deux = zwei; beaucoup = viel; le pain = Brot; un œuf, des œufs = Ei, Eier; acheter = kaufen; penser à = denken an",
      ueben: `Nach Paris? Ich fahre morgen hin. | À Paris ? J’___ vais demain. | y / en / le | [[à Paris]]: [[y]].
        Brot? Ich kaufe welches. | Du pain ? J’___ achète. | en / y / le | [[du pain]]: [[en]].
        Willst du etwas davon? | Tu ___ veux ? | en / y / les | „davon“ ist [[en]].
        Brüder? Ich habe zwei. | Des frères ? J’___. | en ai deux / ai deux / les ai deux | Bei einer Zahl allein: [[en]].
        Er wohnt dort. | Il ___ habite. | y / en / l’ | Ein Ort: [[y]].
        Wein? Ich habe keinen. | Du vin ? Je n’___ pas. | en ai / ai en / ai | [[en]] vor dem Verb.
        Gehen wir! | On ___ va ! | y / en / se | Feste Wendung: [[On y va]].
        Eier? Er isst viele. | Des œufs ? Il ___ mange beaucoup. | en / les / y | Steht nur die Menge da, braucht es [[en]] vor dem Verb.
        Was heißt das? | J’y vais. | Ich gehe hin. / Ich nehme welche. / Ich komme von dort. | [[y]] ist „dorthin“.` },
    { id: "prep", t: 2, name: "In, nach, bei", kurz: "[[à, en, chez, dans]]", zu: "praep", wozu: "Wo du bist und wohin du fährst.", regel: "Städte: [[à]]. Länder: weiblich [[en]], männlich [[au]], Mehrzahl [[aux]]. Menschen: [[chez]].",
      tafel: tab("", "[[{V:à} Paris]]|in, nach Paris ; [[{V:en} France]]|in, nach Frankreich", "[[{V:au} Canada]]|in, nach Kanada ; [[{V:aux} États-Unis]]|in den, in die USA", "[[{V:chez} Léa]]|bei, zu Léa ; [[{V:dans} le sac]]|in der Tasche", "[[{V:de} Paris]]|aus Paris ; [[{V:sur} la table]]|auf dem Tisch"),
      bsp: `Je vais {V:en} Italie. = Ich fahre nach Italien.
        Elle est {V:chez} moi. = Sie ist bei mir.
        Il vient {V:de} Berlin. = Er kommt aus Berlin.`,
      deutsch: "Wo und wohin sind im Französischen gleich. Länder auf [[-e]] sind fast immer weiblich: [[la France, l’Allemagne]]. Auch männliche Länder mit Vokal am Anfang haben [[en]]: [[en Iran]]. Nach diesen Wörtern heißt es [[moi, toi, lui, elle, nous, vous, eux, elles]].",
      woerter: "l’Allemagne (f) = Deutschland; la France = Frankreich; l’Italie (f) = Italien; le Canada = Kanada; le médecin = Arzt; le sac = Tasche; moi = mich, mir; venir, je viens = kommen",
      ueben: `Ich wohne in Paris. | J’habite ___ Paris. | à / en / au | Stadt: [[à]].
        Wir fahren nach Frankreich. | Nous allons ___ France. | en / à / au | Weibliches Land: [[en]].
        Er wohnt in Kanada. | Il habite ___ Canada. | au / en / à | Männliches Land: [[au]].
        Ich bin bei Léa. | Je suis ___ Léa. | chez / à / dans | Bei Menschen: [[chez]].
        Sie geht zum Arzt. | Elle va ___ le médecin. | chez / à / en | Zu Menschen: [[chez]].
        Der Schlüssel ist in der Tasche. | La clé est ___ le sac. | dans / en / à | Drinnen: [[dans]].
        Ich komme aus Berlin. | Je viens ___ Berlin. | de / en / dans | Herkunft: [[de]].
        Ich wohne in Deutschland. | J’habite ___ Allemagne. | en / au / à | [[l’Allemagne]] ist weiblich: [[en]].
        Er ist bei mir. | Il est chez ___. | moi / me / je | Nach [[chez]]: [[moi]].` },

    { id: "pc", t: 3, name: "Ich habe gegessen", kurz: "[[j’ai mangé]]", zu: "vergangen", wozu: "Was passiert ist.", regel: "[[avoir]] in der Gegenwart, dann die dritte Form: [[-er]] wird [[-é]], [[-ir]] wird [[-i]], [[-re]] wird [[-u]].",
      tafel: strahl("p50", "[[Hier, j’ai mangé du pain.]] Gestern habe ich Brot gegessen.") + tab("", "[[manger]] ; [[j’ai mang{V:é}]]|ich habe gegessen", "[[finir]] ; [[j’ai fin{V:i}]]|ich habe beendet", "[[vendre]] ; [[j’ai vend{V:u}]]|ich habe verkauft"),
      bsp: `J’{V:ai travaillé}. = Ich habe gearbeitet.
        Qu’est-ce que tu {V:as fait} ? = Was hast du gemacht?
        Je n’{V:ai} pas {V:vu} Léa. = Ich habe Léa nicht gesehen.`,
      deutsch: "Fast wie das deutsche Perfekt, nur bleibt die dritte Form vorn: [[J’ai mangé {V:du pain}]]. Nein geht um [[avoir]] herum. Eigene Formen: [[faire, fait; voir, vu; prendre, pris; avoir, eu; être, été; boire, bu; lire, lu; mettre, mis]]. [[eu]] klingt wie ü. Kleine Wörter stehen vor [[avoir]]: [[Je {V:l’}ai vu]] (ich habe ihn gesehen).",
      woerter: "hier = gestern; faire, fait = machen, gemacht; voir, vu = sehen, gesehen; prendre, pris = nehmen, genommen; boire, bu = trinken, getrunken; lire, lu = lesen, gelesen; déjà = schon; le café = Kaffee",
      ueben: `Ich habe Brot gegessen. | J’ai ___ du pain. | mangé / manger / mange | [[-er]] wird [[-é]].
        Wir haben ein Hotel gewählt. | Nous avons ___ un hôtel. | choisi / choisé / choisir | [[-ir]] wird [[-i]].
        Er hat das Auto verkauft. | Il ___ vendu la voiture. | a / est / as | Mit [[avoir]]: [[a]].
        Sie (alle) haben gewartet. | Ils ont ___. | attendu / attendé / attendi | [[-re]] wird [[-u]].
        Was hast du gemacht? | Qu’est-ce que tu as ___ ? | fait / fairé / faisu | [[faire]] wird [[fait]].
        Ich habe den Film nicht gesehen. | Je ___ vu le film. | n’ai pas / ne pas ai / n’ai | [[ne … pas]] geht um [[avoir]] herum.
        Haben Sie Kaffee getrunken? | Vous avez ___ du café ? | bu / boivé / boit | [[boire]] wird [[bu]].
        Léa hat den Zug genommen. | Léa a ___ le train. | pris / prendu / prené | [[prendre]] wird [[pris]].
        Was heißt das? | Nous avons déjà mangé. | Wir haben schon gegessen. / Wir essen schon. / Wir müssen schon essen. | [[avons mangé]]: haben gegessen.` },
    { id: "pcetre", t: 3, name: "Ich bin gegangen", kurz: "[[je suis allé]]", zu: "vergangen", wozu: "Eine kleine Gruppe nimmt [[être]].", regel: "Kommen, gehen, ankommen, bleiben und alle Verben mit „sich“ stehen mit [[être]]. Dann passt sich die dritte Form an.",
      tafel: tab(" ; m:er ; f:sie", "eins ; [[il est allé]] ; [[elle est allé{f:e}]]", "viele ; [[ils sont allé{m:s}]] ; [[elles sont allé{f:es}]]") + tab("", "[[venir, venu]]|kommen ; [[partir, parti]]|weggehen", "[[arriver]]|ankommen ; [[rester]]|bleiben", "[[entrer]]|hineingehen ; [[sortir, sorti]]|hinausgehen"),
      bsp: `Léa est arrivé{f:e}. = Léa ist angekommen.
        Je {V:suis resté} ici. = Ich bin hier geblieben.
        Ils {V:se sont levés}. = Sie sind aufgestanden.`,
      deutsch: "Auch [[tomber]] (fallen), [[naître, né]] (geboren werden), [[mourir, mort]] (sterben), [[monter]] (hinaufgehen) und [[descendre]] (hinuntergehen). Vorsicht: „ich bin gewesen“ ist [[j’ai été]], „ich bin gerannt“ [[j’ai couru]]. Eine Frau schreibt [[je suis allée]], man hört keinen Unterschied.",
      woerter: "aller, allé = gehen, gegangen; venir, venu = kommen, gekommen; partir, parti = weggehen, weggegangen; arriver = ankommen; rester = bleiben; sortir, sorti = ausgehen; tomber = fallen",
      ueben: `Er ist angekommen. | Il ___ arrivé. | est / a / es | [[arriver]] steht mit [[être]].
        Léa ist gegangen. | Léa est ___. | partie / parti / partis | Weiblich, Einzahl: [[-e]].
        Wir sind hier geblieben. | Nous ___ restés ici. | sommes / avons / êtes | [[rester]] steht mit [[être]].
        Sie sind gekommen. (Léa und Anna) | Elles sont ___. | venues / venus / venue | Weiblich, Mehrzahl: [[-es]].
        Ich habe gearbeitet. | J’___ travaillé. | ai / suis / es | [[travailler]] steht mit [[avoir]].
        Paul ist aufgestanden. | Paul ___ levé. | s’est / s’a / se a | Mit „sich“: [[être]].
        Sie ist ins Kino gegangen. | Elle est ___ au cinéma. | allée / allé / allées | Weiblich, Einzahl: [[-e]].
        Er hat Brot gekauft. | Il ___ acheté du pain. | a / est / es | [[acheter]] steht mit [[avoir]].
        Die Züge sind angekommen. | Les trains sont ___. | arrivés / arrivé / arrivées | Männlich, Mehrzahl: [[-s]].` },
    { id: "imparf", t: 3, name: "Früher war es so", kurz: "[[je parlais]]", zu: "vergangen", wozu: "Wie es war, was man immer tat.", regel: "Nimm die Form von [[nous]], streich [[-ons]] und häng an: [[-ais, -ais, -ait, -ions, -iez, -aient]].",
      tafel: strahl("w20-90", "Hintergrund, Gewohnheit, Beschreibung") + pers(sechs("parl", "parlais parlais parlait parlions parliez parlaient")),
      bsp: `Avant, j’habit{V:ais} à Lyon. = Früher wohnte ich in Lyon.
        Il fais{V:ait} froid. = Es war kalt.
        C’{V:était} bon. = Das war gut.`,
      deutsch: "Nur [[être]] ist anders: [[j’étais, tu étais, il était, nous étions, vous étiez, ils étaient]]. [[-ais, -ait, -aient]] klingen alle gleich, wie ä. „Es gab“ ist [[il y avait]].",
      woerter: "avant = früher, vorher; toujours = immer; petit = klein; tous les jours = jeden Tag; jouer = spielen; faire froid = kalt sein; il y avait = es gab; nous avons, j’avais = wir haben, ich hatte",
      ueben: `Früher arbeitete ich hier. | Avant, je ___ ici. | travaillais / travaillait / travaillé | Zu [[je]] gehört [[-ais]].
        Er spielte jeden Tag. | Il ___ tous les jours. | jouait / jouais / jouaient | Zu [[il]] gehört [[-ait]].
        Wir wohnten in Paris. | Nous ___ à Paris. | habitions / habitons / habitiez | Zu [[nous]] gehört [[-ions]].
        Das Haus war klein. | La maison ___ petite. | était / étais / a était | [[être]]: [[était]].
        Ich hatte Hunger. | J’___ faim. | avais / étais / avait | Von [[nous avons]]: [[avais]].
        Sie (alle) sprachen immer. | Ils ___ toujours. | parlaient / parlait / parlent | Zu [[ils]] gehört [[-aient]].
        Es gab ein Kino. | Il y ___ un cinéma. | avait / était / avaient | „es gab“ ist [[il y avait]].
        Wart ihr müde? | Vous ___ fatigués ? | étiez / êtes / aviez | „ihr wart“ ist [[étiez]].
        Was heißt das? | Elle travaillait toujours. | Sie arbeitete immer. / Sie hat einmal gearbeitet. / Sie arbeitet immer. | [[-ait]] zeigt hier eine Gewohnheit von früher.` },
    { id: "zweiverg", t: 3, name: "Es regnete, da kam Léa", kurz: "Welche Vergangenheit?", zu: "vergangen", wozu: "Zwei Zeiten, die zusammen erzählen.", regel: "Der Hintergrund steht mit [[-ait]]. Was dann passiert, mit [[a]] oder [[est]] und der dritten Form.",
      tafel: strahl("w20-100 p60", "[[Il pleuvait quand Léa est arrivée.]] Es regnete, als Léa ankam.") + tab("[[il parlait]] ; [[il a parlé]]", "wie es war ; was geschah", "immer, oft, früher ; einmal, plötzlich", "kein Ende genannt ; abgeschlossen"),
      bsp: `Je {V:dormais} quand tu {V:as appelé}. = Ich schlief, als du anriefst.
        Il {V:était} tard et il {V:faisait} froid. = Es war spät und kalt.
        Tout à coup, un chien {V:est entré}. = Plötzlich kam ein Hund herein.`,
      deutsch: "Frag dich: Könnte man „und dann“ davorsetzen? Dann [[il a parlé]]. Ist es nur das Bild dahinter? Dann [[il parlait]]. Hat die Zeit ein Ende, zählt sie als abgeschlossen: [[J’ai habité deux ans à Lyon]]. Im Deutschen hört man den Unterschied nicht: „er sprach“ und „er hat gesprochen“ passen beide zu beidem.",
      woerter: "pleuvoir, il pleuvait, il a plu = regnen, es regnete, es hat geregnet; quand = als, wenn; appeler = anrufen; tout à coup = plötzlich; entrer = hereinkommen; puis = dann; hier = gestern; tard = spät",
      ueben: `Ich las, als plötzlich Léa ankam. | Je lisais quand tout à coup Léa ___. | est arrivée / arrivait / arrive | Das plötzliche Ereignis.
        Ich schlief gerade, als du anriefst. | Je ___ quand tu as appelé. | dormais / ai dormi / dors | Der Hintergrund: [[-ais]].
        Früher wohnten wir hier. | Avant, nous ___ ici. | habitions / avons habité / habitons | [[avant]]: wie es war.
        Gestern habe ich ein Buch gekauft. | Hier, j’___ un livre. | ai acheté / achetais / achète | Einmal und fertig.
        Plötzlich kam Paul herein. | Tout à coup, Paul ___. | est entré / entrait / entre | [[tout à coup]]: Ereignis.
        Es war spät. | Il ___ tard. | était / a été / est | Die Uhrzeit ist Hintergrund.
        Als Kind spielte er jeden Tag. | Petit, il ___ tous les jours. | jouait / a joué / joue | Gewohnheit: [[-ait]].
        Es war kalt, und dann regnete es. | Il faisait froid et puis il ___. | a plu / pleuvait / pleut | „und dann“: Ereignis.
        Was heißt das? | Quand je suis arrivé, ils mangeaient. | Als ich ankam, aßen sie gerade. / Als ich ankam, aßen sie alles auf. / Wenn ich ankomme, essen sie. | [[mangeaient]] war schon im Gange.` },

    { id: "futur", t: 4, name: "Ich werde sprechen", kurz: "[[je parlerai]]", zu: "zeiten", wozu: "Versprechen, vermuten, von später erzählen.", regel: "Häng die Endungen von [[avoir]] an die ganze Grundform: [[-ai, -as, -a, -ons, -ez, -ont]].",
      tafel: strahl("p160") + pers(sechs("parler", "parlerai parleras parlera parlerons parlerez parleront")),
      bsp: `Je t’appeller{V:ai} demain. = Ich werde dich morgen anrufen.
        On ver{V:ra}. = Wir werden sehen.
        Il pleuv{V:ra}. = Es wird regnen.`,
      deutsch: "Bei [[-re]] fällt das e weg: [[je vendrai]]. Einige haben einen eigenen Stamm, immer mit r am Ende: [[être, je serai; avoir, j’aurai; aller, j’irai; faire, je ferai; venir, je viendrai; voir, je verrai; pouvoir, je pourrai; pleuvoir, il pleuvra]]. [[appeler]] und [[acheter]] behalten den Stamm von [[je]]: [[j’appellerai, j’achèterai]]. Für Pläne im Alltag reicht [[je vais parler]].",
      woerter: "appeler, j’appellerai = anrufen, ich werde anrufen; demain = morgen; plus tard = später; un jour = eines Tages; riche = reich",
      ueben: `Ich werde sprechen. | Je ___. | parlerai / parlera / parlais | Zu [[je]] gehört [[-ai]].
        Wir werden warten. | Nous ___. | attendrons / attendons / attendront | Zu [[nous]] gehört [[-ons]], nach dem r.
        Er wird in Paris wohnen. | Il ___ à Paris. | habitera / habiterai / habitait | Zu [[il]] gehört [[-a]].
        Eines Tages werde ich reich sein. | Un jour, je ___ riche. | serai / êtrai / sera | [[être]]: Stamm [[ser-]].
        Du wirst Zeit haben. | Tu ___ le temps. | auras / avoiras / seras | [[avoir]]: Stamm [[aur-]].
        Sie (alle) werden später kommen. | Ils ___ plus tard. | viendront / veniront / viendrons | [[venir]]: Stamm [[viendr-]].
        Was werden Sie machen? | Qu’est-ce que vous ___ ? | ferez / fairez / faites | [[faire]]: Stamm [[fer-]].
        Ich werde nach Paris fahren. | J’___ à Paris. | irai / allerai / ira | [[aller]]: Stamm [[ir-]].
        Was heißt das? | Elle partira demain. | Sie wird morgen weggehen. / Sie ist gestern weggegangen. / Sie muss morgen weggehen. | [[-ra]]: wird.` },
    { id: "plus", t: 4, name: "Größer als", kurz: "[[plus que, le plus]]", zu: "adjektive", wozu: "Vergleiche Dinge und Menschen.", regel: "[[plus … que]] ist „mehr als“, [[moins … que]] „weniger als“, [[aussi … que]] „so … wie“.",
      tafel: satz("plus ; cher ; V:que|teurer als", "aussi ; cher ; V:que|so teuer wie", "le plus ; cher|der teuerste") + tab("", "[[bon]]|gut@adjektiv ; [[{V:meilleur}]]|besser", "[[bien]]|gut ; [[{V:mieux}]]|besser", "[[mauvais]]|schlecht ; [[{V:pire}]]|schlechter"),
      bsp: `Léa est {V:plus} grande {V:que} moi. = Léa ist größer als ich.
        Ce vin est {V:meilleur}. = Dieser Wein ist besser.
        C’est {f:la} ville {f:la} {V:plus} chère. = Das ist die teuerste Stadt.`,
      deutsch: "[[bon]] und [[meilleur]] beschreiben Dinge, [[bien]] und [[mieux]], wie man etwas tut: [[Il parle mieux]]. Ganz allgemein heißt es auch [[C’est bien. C’est mieux.]] [[très]] ist „sehr“, [[beaucoup]] ist „viel“: [[très cher, beaucoup de pain]]. Vor Zahlen steht [[de]]: [[plus de dix]]. Vor Adjektiven ist das s von [[plus]] stumm. In [[J’en veux plus]] (ich will mehr) hört man es.",
      woerter: "plus = mehr; moins = weniger; aussi = so (beim Vergleich), auch; cher, chère = teuer; ce, cette = dieser, diese; très = sehr; bien = gut; moi = ich (nach que)",
      ueben: `Das Haus ist teurer als das Auto. | La maison est ___ chère que la voiture. | plus / très / aussi | „teurer“ ist [[plus cher]].
        Léa ist größer als Paul. | Léa est plus grande ___ Paul. | que / comme / de | „als“ ist [[que]].
        Ich bin so groß wie du. | Je suis ___ grand que toi. | aussi / plus / très | „so … wie“: [[aussi … que]].
        Dieser Wein ist besser. | Ce vin est ___. | meilleur / mieux / plus bon | Ein Ding: [[meilleur]].
        Er spricht besser. | Il parle ___. | mieux / meilleur / plus bien | Wie man etwas tut: [[mieux]].
        Es ist weniger teuer. | C’est ___ cher. | moins / plus / aussi | „weniger“ ist [[moins]].
        das teuerste Hotel | l’hôtel ___ cher | le plus / plus / la plus | „teuerste“ mit Artikel, männlich: [[le plus]].
        Er isst mehr als ich. | Il mange plus que ___. | moi / je / me | Nach [[que]]: [[moi]].
        sehr teuer | ___ cher | très / beaucoup / plus | Vor Adjektiven steht [[très]].` },
    { id: "imperatif", t: 4, name: "Komm! Warten Sie!", kurz: "Auffordern", zu: "befehl", wozu: "Bitten, Tipps und Wegbeschreibungen.", regel: "Nimm die Gegenwart und lass [[tu, nous, vous]] weg. Bei [[-er]] fällt in der Du-Form das s weg.",
      tafel: tab(" ; [[parler]] ; [[attendre]]", "du ; [[Parl{V:e} !]] ; [[Attend{V:s} !]]", "ihr, Sie ; [[Parl{V:ez} !]] ; [[Attend{V:ez} !]]", "wir@auffordern ; [[Parl{V:ons} !]] ; [[Attend{V:ons} !]]", "nein ; [[{V:Ne} parle {V:pas} !]] ; [[{V:N’}attends {V:pas} !]]"),
      bsp: `{V:Viens} ici ! = Komm her!
        {V:Prenez} le train. = Nehmen Sie den Zug.
        {V:Donne-moi} la clé. = Gib mir den Schlüssel.`,
      deutsch: "Ohne Nein hängt das kleine Wort mit Strich hinten dran, [[me]] wird [[moi]]: [[Regarde-le ! Donne-moi !]] Mit Nein steht es wieder davor: [[Ne le regarde pas !]] Eigene Formen haben [[être: sois, soyez]] und [[avoir: aie, ayez]].",
      woerter: "regarder = ansehen, schauen; attendre = warten; venir, viens = kommen, komm; prendre, prenez = nehmen, nehmt; écouter = zuhören; fermer = schließen; la porte = Tür; s’il te plaît, s’il vous plaît = bitte",
      ueben: `Schau! (zu einem Freund) | ___ ! | Regarde / Regardes / Regardez | Bei [[-er]] ohne s.
        Warten Sie! | ___ ! | Attendez / Attends / Attendre | Zu „Sie“: [[-ez]].
        Komm! (zu einem Freund) | ___ ! | Viens / Vient / Venir | Wie [[tu viens]], ohne [[tu]].
        Schließen Sie die Tür! | ___ la porte ! | Fermez / Ferme / Fermer | Zu „Sie“: [[-ez]].
        Sprich nicht! (zu einem Freund) | ___ ! | Ne parle pas / Ne pas parle / Ne parles pas | [[ne … pas]] um das Verb, bei [[-er]] ohne s.
        Gib mir das Buch! (zu einem Freund) | ___ le livre ! | Donne-moi / Me donne / Donne-me | Hinten dran heißt es [[moi]].
        Essen wir! | ___ ! | Mangeons / Mangez / Nous manger | „wir“: [[-ons]].
        Sieh ihn nicht an! (zu einem Freund) | Ne ___ pas ! | le regarde / regarde-le / regarde le | Mit Nein steht [[le]] davor.
        Was heißt das? | Écoutez-moi ! | Hört mir zu! / Ich höre euch zu. / Hör ihm zu! | [[-ez]]: ihr oder Sie.` },
    { id: "quique", t: 4, name: "Der Mann, der …", kurz: "[[qui]] und [[que]]", zu: "saetze", wozu: "Zwei Sätze zu einem machen.", regel: "[[qui]], wenn danach gleich das Verb kommt. [[que]], wenn danach erst jemand kommt, der etwas tut. Kleine Wörter wie [[ne, me]] zählen zum Verb.",
      tafel: satz("la femme|die Frau ; V:qui|die ; travaille|arbeitet", "le film|der Film ; V:que|den ; je|ich ; regarde|ansehe"),
      bsp: `un ami {V:qui} habite ici = ein Freund, der hier wohnt
        le livre {V:que} je lis = das Buch, das ich lese
        la ville {V:où} j’habite = die Stadt, in der ich wohne`,
      deutsch: "Beide gelten für Menschen und Dinge. [[que]] wird vor Vokal zu [[qu’]], [[qui]] nie. Weglassen darfst du keins von beiden. Auch „dass“ ist [[que]]: [[Je pense qu’il est ici]] (ich denke, dass er hier ist).",
      woerter: "la femme = Frau; un homme = Mann; lire, je lis = lesen; penser que = denken, dass; où = wo, in dem",
      ueben: `der Mann, der hier arbeitet | l’homme ___ travaille ici | qui / que / où | Danach kommt das Verb: [[qui]].
        das Buch, das ich lese | le livre ___ je lis | que / qui / où | Danach kommt [[je]]: [[que]].
        die Stadt, in der ich wohne | la ville ___ j’habite | où / que / qui | Ein Ort: [[où]].
        die Frau, die Paul liebt (Paul liebt sie) | la femme ___ Paul aime | que / qui / où | Danach kommt Paul, der etwas tut: [[que]].
        der Zug, der abfährt | le train ___ part | qui / que / qu’ | Danach kommt das Verb: [[qui]].
        der Film, den er ansieht | le film ___ regarde | qu’il / qui il / que | [[que]] vor Vokal: [[qu’]], und „er“ fehlt nie.
        Ich denke, dass Léa hier ist. | Je pense ___ Léa est ici. | que / qui / où | „dass“ ist [[que]].
        eine Freundin, die Französisch spricht | une amie ___ parle français | qui / que / elle | Danach kommt das Verb: [[qui]].
        Was heißt das? | l’homme que je cherche | der Mann, den ich suche / der Mann, der mich sucht / der Mann und ich suchen | Nach [[que]] kommt [[je]]: ich suche.` },
    { id: "subj", t: 4, name: "Ich will, dass du kommst", kurz: "Der Konjunktiv", zu: "konjunktiv", wozu: "Nach Wünschen und „müssen“ steht eine andere Form.", regel: "Nach [[je veux que]] und [[il faut que]]: Nimm die Form von [[ils]], streich [[-ent]] und häng an: [[-e, -es, -e, -ent]].",
      tafel: tab("sie tun es ; ich will, dass …", "[[ils part{V:ent}]] ; [[que tu part{V:es}]]", "[[ils vienn{V:ent}]] ; [[qu’il vienn{V:e}]]", "[[ils finiss{V:ent}]] ; [[que je finiss{V:e}]]") + tab("", "[[être]] ; [[que je {V:sois}, qu’il {V:soit}]]", "[[avoir]] ; [[que j’{V:aie}, qu’il {V:ait}]]", "[[faire]] ; [[que je {V:fasse}]]", "[[aller]] ; [[que j’{V:aille}]]"),
      bsp: `Je veux que tu {V:viennes}. = Ich will, dass du kommst.
        Il faut que je {V:parte}. = Ich muss gehen.
        Je suis content que tu {V:sois} ici. = Ich freue mich, dass du da bist.`,
      deutsch: "Bei [[-er]] merkst du davon meist nichts: [[que je parle]]. „wir“ und „ihr“ sehen aus wie früher erzählt: [[que nous venions, que vous veniez]]. Bei derselben Person nimmst du die Grundform: [[Je veux partir]]. Nach [[je pense que]] und [[j’espère que]] steht die normale Form.",
      woerter: "il faut que = es ist nötig, dass; content = froh, zufrieden; espérer = hoffen; penser = denken; attendre = warten; partir = weggehen",
      ueben: `Ich will, dass du gehst. | Je veux que tu ___. | partes / pars / partir | [[ils partent]]: [[partes]].
        Ich will, dass er kommt. | Je veux qu’il ___. | vienne / vient / viens | [[ils viennent]]: [[vienne]].
        Ich will gehen. | Je veux ___. | partir / que je parte / pars | Dieselbe Person: Grundform.
        Ich muss warten. | Il faut que j’___. | attende / attends / attendre | [[ils attendent]]: [[attende]].
        Ich freue mich, dass du hier bist. | Je suis content que tu ___ ici. | sois / es / sera | [[être]]: [[sois]].
        Ich denke, dass er hier ist. | Je pense qu’il ___ ici. | est / soit / être | Nach [[je pense que]] die normale Form.
        Du musst das machen. | Il faut que tu ___ ça. | fasses / fais / faire | [[faire]]: [[fasse]], mit [[tu]] ein s.
        Ich will, dass sie Zeit hat. | Je veux qu’elle ___ le temps. | ait / a / avoir | [[avoir]]: [[ait]].
        Was heißt das? | Il faut qu’il parte. | Er muss gehen. / Er ist gegangen. / Er will gehen. | [[il faut que]] ist „müssen“.` },
    { id: "si", t: 4, name: "Wenn ich Zeit hätte", kurz: "[[si]] und [[-rais]]", zu: "saetze", wozu: "Möglich oder nur gedacht?", regel: "Möglich: [[si]] und Gegenwart. Nur gedacht: [[si]] und [[-ais]], im anderen Teil [[-rais]].",
      tafel: tab("wenn … ; dann …", "[[Si j’ai le temps,]]|möglich ; [[je viens.]]|komme ich", "[[Si j’{V:avais} le temps,]]|nur gedacht ; [[je viend{V:rais}.]]|würde ich kommen"),
      bsp: `S’il pleut, je reste ici. = Wenn es regnet, bleibe ich hier.
        J’aime{V:rais} partir. = Ich würde gern gehen.
        Si j’{V:étais} riche, je ne travaille{V:rais} pas. = Wenn ich reich wäre, würde ich nicht arbeiten.`,
      deutsch: "[[-rais]] ist der Stamm der Zukunft mit den Endungen von [[-ais]]: [[je parlerais, je serais, j’aurais, je ferais, j’irais]]. Nach diesem [[si]] steht nie [[-rai]] und nie [[-rais]]. [[si]] heißt „falls“. Für „immer wenn“ und „sobald“ nimmst du [[quand]].",
      woerter: "si = wenn, falls; rester = bleiben; riche = reich; l’argent (m) = Geld; j’aimerais = ich würde gern; pourriez-vous = könnten Sie",
      ueben: `Wenn ich Zeit habe, komme ich. | Si j’___ le temps, je viens. | ai / aurai / aurais | Möglich: Gegenwart.
        Wenn ich Zeit hätte, würde ich kommen. | Si j’___ le temps, je viendrais. | avais / aurais / ai | Nur gedacht: [[-ais]].
        Wenn ich Geld hätte, würde ich ein Haus kaufen. | Si j’avais de l’argent, j’___ une maison. | achèterais / achetais / achète | Im anderen Teil: [[-rais]].
        Ich würde gern nach Paris fahren. | J’___ aller à Paris. | aimerais / aimais / aimerai | „würde“: [[-rais]].
        Wenn es regnet, bleiben wir hier. | ___ pleut, nous restons ici. | S’il / Si il / Qu’il | [[si]] und [[il]] werden [[s’il]].
        Wenn ich reich wäre … | Si j’___ riche … | étais / serais / suis | Nur gedacht: [[-ais]].
        Ich würde nicht arbeiten. | Je ne ___ pas. | travaillerais / travaillais / travaille | „würde“: [[-rais]].
        Könnten Sie die Tür schließen? | ___-vous fermer la porte ? | Pourriez / Pouviez / Pourrez | Höflich: [[pourriez]].
        Was heißt das? | Je le ferais. | Ich würde es machen. / Ich habe es gemacht. / Ich machte es immer. | [[-rais]]: würde.` },
  ].map(station),
  // Verb, Stamm (leer = nichts hervorheben), dann sechs Formen: Gegenwart, Imperfekt, Zukunft, würde, Konjunktiv; dann Hilfsverb und dritte Form. Mit verbecc verglichen
  formen: [
    ["parler", "parl", "parle parles parle parlons parlez parlent", "parlais parlais parlait parlions parliez parlaient", "parlerai parleras parlera parlerons parlerez parleront", "parlerais parlerais parlerait parlerions parleriez parleraient", "parle parles parle parlions parliez parlent", "avoir", "parlé"],
    ["finir", "fin", "finis finis finit finissons finissez finissent", "finissais finissais finissait finissions finissiez finissaient", "finirai finiras finira finirons finirez finiront", "finirais finirais finirait finirions finiriez finiraient", "finisse finisses finisse finissions finissiez finissent", "avoir", "fini"],
    ["vendre", "vend", "vends vends vend vendons vendez vendent", "vendais vendais vendait vendions vendiez vendaient", "vendrai vendras vendra vendrons vendrez vendront", "vendrais vendrais vendrait vendrions vendriez vendraient", "vende vendes vende vendions vendiez vendent", "avoir", "vendu"],
    ["être", "", "suis es est sommes êtes sont", "étais étais était étions étiez étaient", "serai seras sera serons serez seront", "serais serais serait serions seriez seraient", "sois sois soit soyons soyez soient", "avoir", "été"],
    ["avoir", "", "ai as a avons avez ont", "avais avais avait avions aviez avaient", "aurai auras aura aurons aurez auront", "aurais aurais aurait aurions auriez auraient", "aie aies ait ayons ayez aient", "avoir", "eu"],
    ["aller", "", "vais vas va allons allez vont", "allais allais allait allions alliez allaient", "irai iras ira irons irez iront", "irais irais irait irions iriez iraient", "aille ailles aille allions alliez aillent", "être", "allé"],
    ["faire", "", "fais fais fait faisons faites font", "faisais faisais faisait faisions faisiez faisaient", "ferai feras fera ferons ferez feront", "ferais ferais ferait ferions feriez feraient", "fasse fasses fasse fassions fassiez fassent", "avoir", "fait"],
    ["venir", "", "viens viens vient venons venez viennent", "venais venais venait venions veniez venaient", "viendrai viendras viendra viendrons viendrez viendront", "viendrais viendrais viendrait viendrions viendriez viendraient", "vienne viennes vienne venions veniez viennent", "être", "venu"],
    ["pouvoir", "", "peux peux peut pouvons pouvez peuvent", "pouvais pouvais pouvait pouvions pouviez pouvaient", "pourrai pourras pourra pourrons pourrez pourront", "pourrais pourrais pourrait pourrions pourriez pourraient", "puisse puisses puisse puissions puissiez puissent", "avoir", "pu"],
    ["vouloir", "", "veux veux veut voulons voulez veulent", "voulais voulais voulait voulions vouliez voulaient", "voudrai voudras voudra voudrons voudrez voudront", "voudrais voudrais voudrait voudrions voudriez voudraient", "veuille veuilles veuille voulions vouliez veuillent", "avoir", "voulu"],
    ["devoir", "", "dois dois doit devons devez doivent", "devais devais devait devions deviez devaient", "devrai devras devra devrons devrez devront", "devrais devrais devrait devrions devriez devraient", "doive doives doive devions deviez doivent", "avoir", "dû"],
    ["prendre", "", "prends prends prend prenons prenez prennent", "prenais prenais prenait prenions preniez prenaient", "prendrai prendras prendra prendrons prendrez prendront", "prendrais prendrais prendrait prendrions prendriez prendraient", "prenne prennes prenne prenions preniez prennent", "avoir", "pris"],
  ],
  freunde: ["[[le raisin]] ; Trauben ; Rosine", "[[la batterie]] ; Schlagzeug ; Batterie (klein)", "[[le car]] ; Reisebus ; Auto", "[[la carte]] ; Karte, Landkarte ; Ticket", "[[blamer]] ; tadeln ; blamieren", "[[la figure]] ; Gesicht ; Figur", "[[le tableau]] ; Bild, Tafel ; Tablett", "[[le tablier]] ; Schürze ; Tablett", "[[la veste]] ; Jacke ; Weste", "[[hier]] ; gestern ; hier", "[[le régal]] ; Genuss ; Regal", "[[la glace]] ; Eis, Spiegel ; Glas"],
  mitgedacht: ["[[Je suis vingt ans.]] ; [[J’{V:ai} vingt ans.]]", "[[Je suis faim.]] ; [[J’{V:ai} faim.]]", "[[Je mange pain.]] ; [[Je mange {V:du} pain.]]", "[[J’ai allé.]] ; [[Je {V:suis} allé.]]", "[[Je suis été.]] ; [[J’{V:ai} été.]]", "[[Je attends pour toi.]] ; [[Je {V:t’}attends.]]", "[[si j’aurais]] ; [[si j’{V:avais}]]", "[[plus bon]] ; [[{V:meilleur}]]", "[[Je demande Paul.]] ; [[Je demande {V:à} Paul.]]", "[[avec le train]] ; [[{V:en} train]]", "[[pour je]] ; [[pour {V:moi}]]"],
  // Formen für das Blatt Zeiten: Französisch in der Ich-Form, dann Deutsch
  zeitverben: [
    ["parler", "je parle", "j’ai parlé", "je parlais", "j’avais parlé", "je parlerai", "je parlerais", "sprechen", "ich spreche", "ich habe gesprochen", "ich sprach (früher, immer)", "ich hatte gesprochen", "ich werde sprechen", "ich würde sprechen"],
    ["finir", "je finis", "j’ai fini", "je finissais", "j’avais fini", "je finirai", "je finirais", "beenden", "ich beende", "ich habe beendet", "ich beendete (früher, immer)", "ich hatte beendet", "ich werde beenden", "ich würde beenden"],
    ["aller", "je vais", "je suis allé", "j’allais", "j’étais allé", "j’irai", "j’irais", "gehen", "ich gehe", "ich bin gegangen", "ich ging (früher, immer)", "ich war gegangen", "ich werde gehen", "ich würde gehen"],
  ],
  blaetter: ({ G, A, blatt, chips, hin, saetze, liste, raster, txt, ru, strahl, tab, tabArt, satz, wandel, zeilen, paar, verben, hoeren }) => {
    const h = t => `<h2>${t}</h2>`, wl = s => liste(...zeilen(s).map(paar)), sz = s => saetze(...zeilen(s).map(paar)), t = (...x) => txt(x.join(""));
    const zeit = (name, wann, bild, satz, de) => `<div class="fall"><i class="A"></i><div><h3>${name}</h3><p>${wann}</p>${txt(strahl(bild))}<p class="ru">${ru(satz)}</p><p class="leise">${de}</p></div></div>`;
    const spricht = s => `<table class="wort">${verben(s).map(([w, l, d]) => `<tr><td>${ru(w)}<small>${d}</small></td><td><b>${l}</b></td><td>${hoeren(w)}</td></tr>`).join("")}</table>`;
    const alles = s => s.split("\n").map(z => z.split(" ; ").map(x => x.trim() ? `[[${x}]]` : " ").join(" ; "));
    // sechs Formen mit ihrem Wort davor, je wird vor Vokal zu j’
    const mitWort = (f, que) => { const w = ["je", "tu", "il, elle", "nous", "vous", "ils, elles"].map((p, i) => { const v = /^(\{V:)?[aeéêiou]/.test(f[i]), a = i === 0 && v ? "j’" : p + " "; return (que ? i % 3 === 2 ? "qu’" : "que " : "") + a + f[i]; }); return t(tabArt("eng", "", ...[0, 1, 2].map(i => `[[${w[i]}]] ; [[${w[i + 3]}]]`))); };
    const HILFE = { avoir: ["ai", "as", "a", "avons", "avez", "ont"], "être": ["suis", "es", "est", "sommes", "êtes", "sont"] };
    return {
      verben: ["Verbtabellen", () => { const v = G.formen[A.verb], [, stamm] = v, hilf = v[7], p = v[8], z = A.zeit, f = z === 1 ? HILFE[hilf].map((x, i) => `${x} {V:${p}${hilf === "être" ? i > 2 ? "(e)s" : "(e)" : ""}}`) : (s => stamm ? sechs(z === 3 || z === 4 ? s.split(" ")[0].replace(/ais?$/, "") : stamm, s) : s.split(" "))(v[[2, 0, 3, 4, 5, 6][z]]);
        return blatt(h("Such dir ein Verb und eine Zeit aus"), chips("verb", G.formen.map(x => `[[${x[0]}]]`)), chips("zeit", ["Gegenwart", "Perfekt", "Imperfekt", "Zukunft", "würde", "Konjunktiv"]), mitWort(f, z === 5))
        + blatt(h("Die Endungen der Gegenwart"), t(tabArt("eng", " ; [[-er]] ; [[-ir]] ; [[-re]]", ...alles("je ; -e ; -is ; -s\ntu ; -es ; -is ; -s\nil, elle, on ; -e ; -it ; (–)\nnous ; -ons ; -issons ; -ons\nvous ; -ez ; -issez ; -ez\nils, elles ; -ent ; -issent ; -ent"))), hin("Man hört nur [[-ons]] und [[-ez]] deutlich, dazu das [[-iss-]]."))
        + blatt(h("Auf -ir ohne -iss-"), t(tabArt("eng", " ; [[partir]]|weggehen ; [[ouvrir]]|öffnen", ...alles("je ; pars ; ouvre\ntu ; pars ; ouvres\nil ; part ; ouvre\nnous ; partons ; ouvrons\nvous ; partez ; ouvrez\nils ; partent ; ouvrent"))), hin("Wie [[partir]] gehen [[dormir, sortir, servir, sentir]]. Wie [[ouvrir]] gehen [[offrir]] (schenken) und [[découvrir]] (entdecken)."))
        + blatt(h("Zwei Stämme"), hin("Vor stummer Endung ändert sich der Stamm, bei [[nous]] und [[vous]] nicht."), t(tab("[[je]] ; [[nous]]", "[[j’ach{V:è}te]]|kaufen ; [[nous achetons]]", "[[j’appe{V:ll}e]]|rufen ; [[nous appelons]]", "[[je préf{V:è}re]]|lieber mögen ; [[nous préférons]]", "[[je pa{V:i}e]]|zahlen ; [[nous payons]]", "[[je b{V:oi}s]]|trinken ; [[nous buvons]]", "[[je re{V:çoi}s]]|bekommen ; [[nous recevons]]")), hin("Damit der Klang bleibt, schreibt man [[nous mangeons]] und [[nous commençons]]."))
        + blatt(h("Noch mehr häufige"), wl(`savoir, je sais, nous savons = wissen, können
          connaître, je connais, nous connaissons = kennen
          dire, je dis, vous dites = sagen
          lire, je lis, nous lisons = lesen
          écrire, j’écris, nous écrivons = schreiben
          mettre, je mets, nous mettons = legen, anziehen
          voir, je vois, nous voyons = sehen
          croire, je crois, nous croyons = glauben
          suivre, je suis, nous suivons = folgen
          vivre, je vis, nous vivons = leben`), hin("[[savoir]] ist wissen und etwas gelernt haben: [[Je sais nager]]. [[connaître]] ist Menschen und Orte kennen.", "Drei Verben haben bei [[vous]] kein [[-ez]]: [[vous êtes, vous faites, vous dites]].")); }],
      zeiten: ["Die Zeiten", () => { const [g, pr, pc, imp, pqp, fut, cond, , d1, d2, d3, d4, d5, d6] = G.zeitverben[A.zeitverb], hv = x => `{V:${x}}`; return blatt(h("Alle Zeiten an einem Verb"), chips("zeitverb", G.zeitverben.map(v => v[7])),
        zeit("Gegenwart", "Jetzt, immer oder schon länger", "d20-180", hv(pr), d1),
        zeit("Gerade dabei", "Wenn du „gerade“ betonen willst", "w90-150", `je suis {V:en train ${/^[aeé]/.test(g) ? "d’" : "de "}}${g}`, `${d1} gerade`),
        zeit("Perfekt", "Was passiert ist: heute, gestern, schon", "p50", hv(pc), d2),
        zeit("Imperfekt", "Wie es war, was man immer tat", "w20-90", hv(imp), d3),
        zeit("Vorvergangenheit", "War schon vor etwas anderem vorbei", "p30 p75", hv(pqp), d4),
        zeit("Nahe Zukunft", "Pläne, das Übliche beim Sprechen", "p160", `je vais ${g}`, d5),
        zeit("Zukunft", "Versprechen, Vorhersagen, Geschriebenes", "p160", hv(fut), d5 + "@will"),
        zeit("Würde-Form", "Gedacht, höflich, gewünscht", "p160", hv(cond), d6))
        + blatt(h("Welche Zeit? Die Signalwörter"), wl(`maintenant = jetzt: Gegenwart
          hier, tout à coup, déjà = gestern, plötzlich, schon: Perfekt
          avant, tous les jours = früher, jeden Tag: Imperfekt
          demain, plus tard = morgen, später: Zukunft`), hin("Die Wörter helfen nur, es zählt der Sinn: [[Hier, il faisait froid]] (Hintergrund). [[Je travaille tous les jours]] ist Gegenwart."))
        + blatt(h("Seit, gerade, gleich"), sz(`J’habite ici {V:depuis} deux ans. = Ich wohne seit zwei Jahren hier.
          Je {V:viens de} manger. = Ich habe gerade gegessen.
          Je suis {V:sur le point de} partir. = Ich gehe gleich.`), hin("Dauert etwas noch an, steht wie im Deutschen die Gegenwart."))
        + blatt(h("Nur in Büchern"), hin("In Romanen steht statt des Perfekts eine eigene Form: [[il parla, il fut, il eut, ils firent]]. Du musst sie nur erkennen: er sprach, er war, er hatte, sie machten.")); }],
      alltag: ["être, avoir, aller, faire", () => blatt(h("Die vier wichtigsten"), t(tabArt("eng", " ; [[être]] ; [[avoir]]", ...alles("je, j’ ; suis ; ai\ntu ; es ; as\nil, elle ; est ; a\nnous ; sommes ; avons\nvous ; êtes ; avez\nils, elles ; sont ; ont")), tabArt("eng", " ; [[aller]] ; [[faire]]", ...alles("je ; vais ; fais\ntu ; vas ; fais\nil, elle ; va ; fait\nnous ; allons ; faisons\nvous ; allez ; faites\nils, elles ; vont ; font"))))
        + blatt(h("Mit avoir, wo wir oft „sein“ sagen"), wl(`avoir faim, soif = Hunger, Durst haben
          avoir chaud, froid = mir ist warm, kalt
          avoir sommeil = müde sein
          avoir peur de = Angst haben vor
          avoir raison, tort = recht haben, unrecht haben
          avoir besoin de = brauchen
          avoir envie de = Lust haben auf
          avoir mal à la tête = Kopfschmerzen haben
          avoir vingt ans = zwanzig sein`))
        + blatt(h("Mit faire"), wl(`faire du sport = Sport machen
          faire les courses = einkaufen
          faire la cuisine = kochen
          faire attention = aufpassen
          il fait beau, il fait froid = es ist schön, es ist kalt (Wetter)
          ça fait dix euros = das macht zehn Euro
          faire réparer = reparieren lassen`))
        + blatt(h("Mit aller"), sz(`Ça {V:va} ? Oui, ça {V:va}. = Wie geht’s? Gut.
          Comment {V:allez}-vous ? = Wie geht es Ihnen?
          Ça me {V:va}. = Das passt mir.
          Je {V:vais chercher} Léa. = Ich hole Léa ab.`))
        + blatt(h("Mögen"), sz(`J’{V:aime} le café. = Ich mag Kaffee.
          J’{V:aime bien} Paul. = Ich mag Paul.
          Ça me {V:plaît}. = Das gefällt mir.
          Je {V:préfère} le thé. = Ich mag lieber Tee.
          Je {V:voudrais} un café. = Ich hätte gern einen Kaffee.`), hin("Ein Vorsicht-Wort: Bei Menschen heißt [[je t’aime]] „ich liebe dich“, [[je t’aime bien]] nur „ich mag dich“."))
        + blatt(h("Können, müssen, sollen"), sz(`Je {V:peux} venir. = Ich kann kommen.
          Je {V:sais} nager. = Ich kann schwimmen. (gelernt)
          Je {V:dois} partir. = Ich muss gehen.
          {V:Il faut} payer. = Man muss zahlen.
          Tu {V:devrais} dormir. = Du solltest schlafen.
          On {V:peut} entrer ? = Darf man hereinkommen?`))],
      vergangen: ["Vergangenheit", () => blatt(h("Punkt oder Hintergrund?"), t(strahl("p50", "[[Hier, je suis arrivé tard.]] Gestern kam ich spät an."), strahl("w20-90", "[[J’arrivais toujours tard.]] Ich kam immer spät."), strahl("w20-100 p60", "[[Je dormais quand tu es arrivé.]] Ich schlief, als du kamst.")))
        + blatt(h("avoir oder être?"), t(tab("[[avoir]] ; [[être]]", "fast alle Verben ; Kommen und Gehen, alle mit „sich“", "[[j’ai mangé]] ; [[je suis venu]]", "[[j’ai marché]]|ich bin zu Fuß gegangen ; [[je me suis levé]]|ich bin aufgestanden", "[[j’ai été]]|ich bin gewesen ; [[je suis resté]]|ich bin geblieben")), wl(`aller, venir = gehen, kommen
          arriver, partir = ankommen, weggehen
          entrer, sortir = hineingehen, hinausgehen
          monter, descendre = hinaufgehen, hinuntergehen
          naître, mourir = geboren werden, sterben
          rester, tomber = bleiben, fallen
          rentrer, retourner = heimkommen, zurückkehren
          devenir = werden`), hin("Folgt „wen oder was“, nehmen auch diese [[avoir]]: [[J’ai monté la valise]] (ich habe den Koffer hochgetragen)."))
        + blatt(h("Wann passt sich die dritte Form an?"), t(tab("", "mit [[être]] ; [[elle est venu{f:e}]]", "mit [[avoir]] ; [[elle a mangé]]", "[[avoir]], wenn „wen, was“ davor steht ; [[je l’ai vu{f:e}]]|ich habe sie gesehen")))
        + blatt(h("Dritte Form: eigene Wege"), wl(`avoir, eu = gehabt
          être, été = gewesen
          faire, fait = gemacht
          dire, dit = gesagt
          écrire, écrit = geschrieben
          mettre, mis = gelegt
          prendre, pris = genommen
          comprendre, compris = verstanden
          ouvrir, ouvert = geöffnet
          voir, vu = gesehen
          lire, lu = gelesen
          boire, bu = getrunken
          pouvoir, pu = gekonnt
          vouloir, voulu = gewollt
          devoir, dû = gemusst
          savoir, su = gewusst
          recevoir, reçu = bekommen@form`))
        + blatt(h("Das Imperfekt"), t(tabArt("eng", " ; [[parler]] ; [[être]]", ...alles("je, j’ ; parl{V:ais} ; ét{V:ais}\ntu ; parl{V:ais} ; ét{V:ais}\nil, elle ; parl{V:ait} ; ét{V:ait}\nnous ; parl{V:ions} ; ét{V:ions}\nvous ; parl{V:iez} ; ét{V:iez}\nils, elles ; parl{V:aient} ; ét{V:aient}"))))
        + blatt(h("Das Verb ändert seinen Sinn"), t(tab("Hintergrund ; Ereignis", "[[je savais]]|ich wusste ; [[j’ai su]]|ich erfuhr", "[[je voulais partir]]|ich wollte gehen ; [[j’ai voulu partir]]|ich versuchte zu gehen", "[[il devait venir]]|er sollte kommen ; [[il a dû partir]]|er musste gehen")))],
      konjunktiv: ["Der Konjunktiv", () => blatt(h("So entsteht er"), t(tabArt("eng", " ; [[partir]] ; [[venir]]", ...alles("que je ; part{V:e} ; vienn{V:e}\nque tu ; part{V:es} ; vienn{V:es}\nqu’il ; part{V:e} ; vienn{V:e}\nque nous ; part{V:ions} ; ven{V:ions}\nque vous ; part{V:iez} ; ven{V:iez}\nqu’ils ; part{V:ent} ; vienn{V:ent}"))), hin("Stamm von [[ils]] in der Gegenwart. Bei [[nous]] und [[vous]] steht dieselbe Form wie im Imperfekt."))
        + blatt(h("Eigene Formen"), t(tab("", ...alles("être ; que je sois, que nous soyons\navoir ; que j’aie, que nous ayons\naller ; que j’aille, que nous allions\nfaire ; que je fasse, que nous fassions\nsavoir ; que je sache, que nous sachions\npouvoir ; que je puisse, que nous puissions\nvouloir ; que je veuille, que nous voulions"))))
        + blatt(h("Wann du ihn brauchst"), hin("Nicht was ist, sondern was jemand will, fühlt oder bezweifelt. Meist zwei Personen und [[que]] dazwischen."), sz(`Je veux que tu {V:viennes}. = Ich will, dass du kommst. (Wunsch)
          Il faut qu’on {V:parte}. = Wir müssen gehen. (nötig)
          Je suis content qu’elle {V:soit} ici. = Ich freue mich, dass sie da ist. (Gefühl)
          Je ne pense pas qu’il {V:soit} ici. = Ich glaube nicht, dass er hier ist. (Zweifel)`))
        + blatt(h("Immer nach diesen Wörtern"), wl(`pour que = damit
          avant que = bevor
          sans que = ohne dass
          bien que = obwohl
          jusqu’à ce que = bis`))
        + blatt(h("Hier nicht"), t(tab("normale Form ; Konjunktiv", "[[je pense qu’il {V:est} ici]] ; [[je ne pense pas qu’il {V:soit} ici]]", "[[j’espère qu’il {V:viendra}]] ; [[je veux qu’il {V:vienne}]]", "[[après qu’il {V:est} parti]] ; [[avant qu’il {V:parte}]]")), hin("Bei derselben Person nimmst du die Grundform: [[Je veux partir. Avant de partir …]]"))],
      befehl: ["Auffordern", () => blatt(h("Drei Formen"), t(tabArt("erste", " ; [[parler]] ; [[prendre]]", "du ; [[Parl{V:e} !]] ; [[Prend{V:s} !]]", "ihr, Sie ; [[Parl{V:ez} !]] ; [[Pren{V:ez} !]]", "wir@auffordern ; [[Parl{V:ons} !]] ; [[Pren{V:ons} !]]")), hin("Bei [[-er]] und [[ouvrir]] fällt das s der Du-Form weg: [[tu parles, parle ! tu vas, va !]] Vor [[y]] und [[en]] kommt es zurück: [[Vas-y !]]"))
        + blatt(h("Eigene Formen"), t(tab("", ...alles("être ; sois, soyez, soyons\navoir ; aie, ayez, ayons\nsavoir ; sache, sachez, sachons"))))
        + blatt(h("Mit mir, es, ihm"), sz(`Donne-{V:le-moi} ! = Gib es mir!
          Ne {V:me le} donne pas ! = Gib es mir nicht!
          Assieds-{V:toi} ! = Setz dich!
          Asseyez-{V:vous} ! = Setzen Sie sich!
          Allons-{V:y} ! = Gehen wir!`), hin("Ohne Nein hinten dran, mit Bindestrich. Aus [[me]] und [[te]] werden dort [[moi]] und [[toi]]. Mit Nein stehen sie davor."))
        + blatt(h("Höflicher bitten"), sz(`{V:Pourriez-vous} répéter ? = Könnten Sie das wiederholen?
          Tu {V:peux} m’aider ? = Kannst du mir helfen?
          {V:Je voudrais} une table pour deux. = Ich hätte gern einen Tisch für zwei.
          L’addition, {V:s’il vous plaît}. = Die Rechnung, bitte.`), hin("Zu Freunden sagst du [[s’il te plaît]], sonst [[s’il vous plaît]]."))],
      nomen: ["Nomen und Artikel", () => blatt(h("Drei Artikel"), t(tab(" ; m:er ; f:sie ; viele", "der, die ; [[le, l’]] ; [[la, l’]] ; [[les]]", "ein, eine ; [[un]] ; [[une]] ; [[des]]", "etwas ; [[du, de l’]] ; [[de la, de l’]] ; [[des]]", "nach Nein ; [[de, d’]] ; [[de, d’]] ; [[de, d’]]")), hin("Bei [[le, la, les]] ändert Nein nichts: [[Je n’aime pas {V:le} café]].", "Vor einem Adjektiv schreibt man [[de]] statt [[des]]: [[de grandes villes]]. Gesprochen hört man oft [[des]]."))
        + blatt(h("Welcher Artikel?"), t(tab("", "bestimmt ; [[Je mange {V:le} pain.]]|das Brot da", "eins ; [[Je mange {V:un} pain.]]|ein ganzes Brot", "etwas davon ; [[Je mange {V:du} pain.]]|Brot", "allgemein ; [[J’aime {V:le} pain.]]|Brot überhaupt", "nach einer Menge ; [[beaucoup {V:de} pain]]|viel Brot")))
        + blatt(h("Verschmelzen"), t(tab(" ; [[le]] ; [[les]] ; [[la]]", "[[à]] ; [[{V:au}]] ; [[{V:aux}]] ; [[à la]]", "[[de]] ; [[{V:du}]] ; [[{V:des}]] ; [[de la]]")), sz(`Je vais {V:au} marché. = Ich gehe zum Markt.
          le livre {V:du} professeur = das Buch des Lehrers`))
        + blatt(h("Männlich oder weiblich?"), t(tab("m:meist männlich ; f:meist weiblich", "[[-age]]: [[le voyage]] ; [[-tion, -sion]]: [[la nation]]", "[[-ment]]: [[le moment]] ; [[-té]]: [[la beauté]]", "[[-eau]]: [[le bureau]] ; [[-ette]]: [[la baguette]]", "[[-isme]]: [[le tourisme]] ; [[-ie, -ure]]: [[la vie, la voiture]]", "[[-ème]]: [[le problème]] ; [[-ence, -ée]]: [[la différence, l’idée]]")), hin("Lern als Ausnahmen: [[la plage, l’eau (f), la peau, le silence, le musée]]."))
        + blatt(h("Mehrzahl"), t(wandel("le livre ; les livre{V:s} ; Buch", "le bateau ; les bateau{V:x} ; Schiff", "le journal ; les journ{V:aux} ; Zeitung", "le prix ; les prix ; Preis", "l’œil ; les yeux ; Auge")), hin("Man hört die Mehrzahl fast nur am Artikel. Bei Vokal hilft die Bindung: [[les‿amis]]."))
        + blatt(h("Mit Artikel, anders als im Deutschen"), sz(`J’aime {V:le} café. = Ich mag Kaffee.
          {V:La} vie est belle. = Das Leben ist schön.
          {V:La} France est grande. = Frankreich ist groß.
          {V:Le} lundi, je travaille. = Montags arbeite ich.
          Il a {V:les} yeux bleus. = Er hat blaue Augen.`), hin("Ohne [[le]] ist es ein einzelner Tag: [[Lundi, je travaille]] (am Montag)."))
        + blatt(h("Von, aus, wessen"), sz(`la voiture {V:de} Léa = Léas Auto
          un verre {V:d’}eau = ein Glas Wasser
          une table {V:en} bois = ein Holztisch
          une tasse {V:à} café = eine Kaffeetasse`), hin("Zusammengesetzte Wörter löst man auf, von hinten nach vorn."))],
      adjektive: ["Adjektive und Adverbien", () => blatt(h("Endungen"), t(tab("m:er ; f:sie", ...alles("petit ; petit{f:e}\nrouge ; rouge\ncher ; ch{f:è}r{f:e}\nheureux ; heureu{f:se}\nactif ; acti{f:ve}\nbon ; bon{f:ne}\nitalien ; italien{f:ne}\nblanc ; blanc{f:he}\nlong ; long{f:ue}\nbeau ; bel{f:le}\nnouveau ; nouvel{f:le}\nvieux ; vieil{f:le}"))), hin("Vor männlichen Wörtern mit Vokal heißt es [[un bel hôtel, un nouvel ami, un vieil homme]]."))
        + blatt(h("Davor oder dahinter?"), hin("Die meisten stehen dahinter. Davor stehen kurze, häufige: [[beau, bon, grand, gros, jeune, joli, mauvais, nouveau, petit, vieux]]."), t(tab("davor ; dahinter", "[[un ancien hôtel]]|ein ehemaliges Hotel ; [[un hôtel ancien]]|ein altes Hotel", "[[un grand homme]]|ein bedeutender Mann ; [[un homme grand]]|ein großer Mann", "[[ma propre chambre]]|mein eigenes Zimmer ; [[ma chambre propre]]|mein sauberes Zimmer")))
        + blatt(h("Vergleichen"), t(tab("", "[[plus cher que]]|teurer als ; [[le plus cher]]|der teuerste", "[[moins cher que]]|weniger teuer als ; [[le moins cher]]|der billigste", "[[aussi cher que]]|so teuer wie ; [[meilleur, mieux]]|besser")), sz(`J’ai {V:autant de} travail {V:que} toi. = Ich habe so viel Arbeit wie du.
          C’est la plus belle ville {V:de} France. = Es ist die schönste Stadt Frankreichs.
          {V:de plus en plus} cher = immer teurer`))
        + blatt(h("Wie tut man es?"), t(tab("Wie ist es? ; Wie tut man es?", "[[lente]]|langsam ; [[lente{V:ment}]]", "[[heureuse]]|glücklich ; [[heureuse{V:ment}]]", "[[bon]]|gut@adjektiv ; [[bien]]|gut", "[[mauvais]]|schlecht ; [[mal]]|schlecht@adverb", "[[rapide]]|schnell ; [[vite]]|schnell")), hin("[[-ment]] kommt meist an die weibliche Form."))
        + blatt(h("Sehr, viel, zu viel"), sz(`{V:très} cher = sehr teuer
          {V:beaucoup de} pain = viel Brot
          {V:trop} cher = zu teuer
          {V:trop de} sel = zu viel Salz
          {V:assez} grand = groß genug, ziemlich groß
          {V:un peu de} lait = ein bisschen Milch
          {V:peu de} temps = wenig Zeit`)) + blatt(h("Dieser und welcher"), t(tab(" ; m:er ; f:sie", "dieser ; [[ce, cet]] ; [[cette]]", "diese (viele) ; [[ces]] ; [[ces]]", "welcher? ; [[quel, quels]] ; [[quelle, quelles]]", "alle ; [[tout, tous]] ; [[toute, toutes]]")), hin("[[cet]] steht vor Vokal: [[cet hôtel]]. Hier oder da: [[ce livre-{V:ci}, ce livre-{V:là}]]."))],
      pronomen: ["Pronomen", () => blatt(h("Ich, mich, mir"), t(tabArt("eng", "wer? ; wen? ; wem? ; nach pour, avec", ...alles("je ; me ; me ; moi\ntu ; te ; te ; toi\nil ; le ; lui ; lui\nelle ; la ; lui ; elle\non ; se ; se ; soi\nnous ; nous ; nous ; nous\nvous ; vous ; vous ; vous\nils ; les ; leur ; eux\nelles ; les ; leur ; elles"))), hin("Vor Vokal: [[j’, m’, t’, l’, s’]]. Die letzte Spalte steht auch allein und zur Betonung: [[Qui ? Moi ! Moi, je reste.]]"))
        + blatt(h("Mehrere vor dem Verb"), t(satz("Il ; V:me|mir ; V:le|es ; donne", "Je ; V:le|es ; V:lui|ihm ; donne", "Il ; V:lui|ihm ; V:en|davon ; donne")), hin("Reihenfolge: [[me, te, se, nous, vous]], dann [[le, la, les]], dann [[lui, leur]], dann [[y]], dann [[en]]. Nein geht außen herum: [[Il ne me le donne pas]]."))
        + blatt(h("Mein, dein, meins"), t(tab(" ; m:er ; f:sie ; viele", ...alles("je ; mon ; ma ; mes\ntu ; ton ; ta ; tes\nil, elle ; son ; sa ; ses\nnous ; notre ; notre ; nos\nvous ; votre ; votre ; vos\nils, elles ; leur ; leur ; leurs"))), sz(`C’est {V:à moi}. = Das gehört mir.
          C’est {V:le mien}. = Das ist meins.
          un ami {V:à moi} = ein Freund von mir`))
        + blatt(h("Sich"), wl(`se lever = aufstehen
          s’appeler = heißen
          s’asseoir, je m’assieds = sich setzen
          se souvenir de = sich erinnern an
          se dépêcher = sich beeilen
          s’en aller, je m’en vais = weggehen
          se marier = heiraten`))
        + blatt(h("y und en"), sz(`J’{V:y} pense. = Ich denke daran.
          J’{V:en} ai besoin. = Ich brauche es.
          Il {V:y en} a trois. = Es gibt drei davon.
          J’{V:en} viens. = Ich komme von dort.`), hin("[[y]] für [[à]] und Orte, [[en]] für [[de]] und Mengen. Menschen nach [[de]] meist anders: [[Je parle {V:d’elle}]]."))
        + blatt(h("Man, jemand, nichts"), wl(`on = man, wir
          quelqu’un, personne = jemand, niemand
          quelque chose, rien = etwas, nichts
          quelques = einige
          chaque = jeder, jede
          tout, tout le monde = alles, alle
          un autre = ein anderer
          le même = derselbe
          ça, cela = das`))],
      praep: ["Präpositionen", () => blatt(h("Städte und Länder"), t(tab(" ; in, nach ; aus", "Stadt ; [[à Paris]] ; [[de Paris]]", "weibliches Land ; [[en France]] ; [[de France]]", "männliches Land ; [[au Canada]] ; [[du Canada]]", "Mehrzahl ; [[aux États-Unis]] ; [[des États-Unis]]")))
        + blatt(h("Die häufigsten"), wl(`à = in, nach, um (Uhrzeit)
          de = von, aus
          en = in, mit (Verkehrsmittel), aus (Material)
          dans = in (drinnen)
          chez = bei, zu (Menschen)
          avec, sans = mit, ohne
          pour = für, um zu
          par = durch, von (Passiv), pro
          sur, sous = auf, unter
          entre = zwischen
          vers = in Richtung, gegen (Uhrzeit)
          contre = gegen`))
        + blatt(h("Wo genau?"), wl(`devant = vor (Ort)
          derrière = hinter
          à côté de = neben
          en face de = gegenüber von
          au milieu de = in der Mitte von
          près de, loin de = in der Nähe von, weit weg von
          à droite, à gauche = rechts, links
          tout droit = geradeaus
          jusqu’à = bis@ort`))
        + blatt(h("Zeit@blatt"), wl(`à trois heures = um drei
          lundi = am Montag
          en mai, en 2020 = im Mai, 2020
          en été, au printemps = im Sommer, im Frühling
          le matin, le soir = am Morgen, am Abend
          avant, après = vor (Zeit), nach
          pendant = während
          depuis deux ans = seit zwei Jahren
          il y a deux ans = vor zwei Jahren
          dans deux ans = in zwei Jahren
          en deux heures = innerhalb von zwei Stunden`), hin("[[dans deux heures]] ist der Zeitpunkt, [[en deux heures]] die Dauer, die etwas braucht."))
        + blatt(h("Verkehrsmittel"), wl(`en voiture, en train = mit dem Auto, mit dem Zug
          à pied, à vélo = zu Fuß, mit dem Fahrrad`))
        + blatt(h("Verb und Grundform"), t(tab("ohne etwas ; mit [[à]] ; mit [[de]]", "[[je veux partir]] ; [[je commence {V:à} lire]]|anfangen ; [[j’essaie {V:de} lire]]|versuchen", "[[je peux partir]] ; [[j’apprends {V:à} lire]]|lernen ; [[j’arrête {V:de} fumer]]|aufhören", "[[j’aime lire]]|ich lese gern ; [[je t’aide {V:à} lire]]|helfen ; [[j’oublie {V:de} payer]]|vergessen")), sz(`{V:pour} payer = um zu zahlen
          {V:sans} payer = ohne zu zahlen
          {V:avant de} payer = vor dem Zahlen
          {V:en} mangeant = beim Essen`))
        + blatt(h("Feste Paare"), wl(`penser à = denken an
          parler de = sprechen von
          jouer au foot = Fußball spielen
          jouer du piano = Klavier spielen
          avoir besoin de = brauchen
          s’occuper de = sich kümmern um
          s’intéresser à = sich interessieren für
          attendre, chercher, écouter = warten auf, suchen, zuhören (ohne Präposition)
          demander à, téléphoner à = fragen, anrufen`))],
      fragen: ["Fragen und Nein", () => blatt(h("Dreimal dieselbe Frage"), t(tab("", "im Alltag ; [[Tu habites où ?]]", "neutral ; [[Où est-ce que tu habites ?]]", "förmlich ; [[Où habites-tu ?]]")), hin("Beim Umdrehen kommt ein Strich dazwischen, zwischen zwei Vokalen ein t: [[Parle-{V:t}-il français ?]]"))
        + blatt(h("Fragewörter"), wl(`qui = wer, wen
          qu’est-ce que, quoi = was
          quel, quelle = welcher, welche
          où, d’où = wo, wohin, woher
          quand = wann
          comment = wie
          combien (de) = wie viel, wie viele
          pourquoi = warum
          parce que = weil (die Antwort)`), sz(`Qu’est-ce que c’est ? = Was ist das?
          {V:Qu’est-ce qui} se passe ? = Was passiert?
          Avec {V:qui} ? Avec {V:quoi} ? = Mit wem? Womit?
          {V:Quelle} heure est-il ? = Wie spät ist es?`))
        + blatt(h("Verneinen"), t(satz("Je ; V:ne ; sais ; V:pas", "Je ; V:n’ ; ai ; V:pas ; mangé", "Je ; V:ne ; veux ; V:pas ; manger")), wl(`ne … pas = nicht, kein
          ne … plus = nicht mehr
          ne … jamais = nie
          ne … rien = nichts
          ne … personne = niemand
          ne … que = nur
          ne … pas encore = noch nicht
          ne … ni … ni = weder noch`), hin("Um das erste Verb herum. [[personne]] steht nach der dritten Form: [[Je n’ai vu {V:personne}]].", "Am Satzanfang: [[{V:Personne} ne sait. {V:Rien} ne change.]] Vor einer Grundform steht beides zusammen: [[ne pas fumer]]."))
        + blatt(h("Doch, auch, auch nicht"), sz(`Tu n’as pas faim ? {V:Si} ! = Hast du keinen Hunger? Doch!
          J’aime ça. {V:Moi aussi}. = Ich mag das. Ich auch.
          Je n’aime pas ça. {V:Moi non plus}. = Ich mag das nicht. Ich auch nicht.`)) + blatt(h("Nicht wahr?"), sz(`Il fait froid, {V:non} ? = Es ist kalt, oder?
          C’est bon, {V:n’est-ce pas} ? = Das ist gut, nicht wahr?`))],
      saetze: ["Sätze verbinden", () => blatt(h("Die Reihenfolge"), t(satz("Léa|wer ; V:achète|Verb ; du pain|was ; ici|wo"), satz("Aujourd’hui,|wann ; Léa|wer ; V:achète|Verb ; du pain|was")), hin("Erst die Person, dann das Verb, auch wenn „heute“ vorn steht. Das Verb wandert nie ans Ende: [[parce que j’{V:ai} faim]] (weil ich Hunger habe)."))
        + blatt(h("Bindewörter"), wl(`et, ou, mais = und, oder, aber
          que = dass
          parce que = weil
          comme = da, weil (am Satzanfang)
          si = wenn, falls, ob
          quand = wenn, als
          pendant que = während@satz
          donc = also, deshalb
          pour que = damit
          bien que = obwohl
          d’abord, puis, enfin = zuerst, dann, schließlich`), hin("[[que]] darfst du nie weglassen."))
        + blatt(h("Der, die, das im Nebensatz"), sz(`la femme {V:qui} travaille ici = die Frau, die hier arbeitet
          le livre {V:que} je lis = das Buch, das ich lese
          la ville {V:où} j’habite = die Stadt, in der ich wohne
          le livre {V:dont} je parle = das Buch, von dem ich spreche
          l’ami {V:avec qui} je parle = der Freund, mit dem ich spreche
          {V:ce que} je veux = das, was ich will`), hin("[[dont]] steht, wo sonst [[de]] stünde: [[parler {V:de}]]."))
        + blatt(h("c’est oder il est?"), t(tab("[[c’est]] ; [[il est, elle est]]", "[[C’est un médecin.]]|mit Artikel ; [[Il est médecin.]]|Beruf ohne Artikel", "[[C’est Paul.]]|Name ; [[Il est grand.]]|Adjektiv, ein bestimmter", "[[C’est beau !]]|ganz allgemein ; [[Elle est belle.]]|eine bestimmte")))
        + blatt(h("Betonen"), sz(`{V:C’est} moi {V:qui} paie. = Ich zahle! (kein anderer)
          {V:C’est} ici {V:que} j’habite. = Hier wohne ich.`))
        + blatt(h("Wenn und dann"), t(tab(" ; Wenn … ; dann …", "möglich ; [[Si j’ai le temps,]] ; [[je viendrai.]]", "nur gedacht ; [[Si j’{V:avais} le temps,]] ; [[je viend{V:rais}.]]", "verpasst ; [[Si j’{V:avais eu} le temps,]] ; [[je {V:serais venu}.]]")), hin("Nach diesem [[si]] steht nie Zukunft und nie [[-rais]]. Heißt [[si]] „ob“, geht es: [[Je ne sais pas s’il viendra]]."))
        + blatt(h("Was hat sie gesagt?"), t(wandel("« Je suis fatiguée. » ; Elle a dit qu’elle {V:était} fatiguée.", "« Je viendrai. » ; Elle a dit qu’elle {V:viendrait}.")), sz(`Il demande {V:si} tu viens. = Er fragt, ob du kommst.
          Il me dit {V:de} venir. = Er sagt mir, ich soll kommen.`))
        + blatt(h("Das Passiv"), sz(`La maison {V:est vendue}. = Das Haus ist verkauft.
          Le livre {V:a été écrit} par Léa. = Das Buch wurde von Léa geschrieben.
          {V:On} parle français ici. = Hier wird Französisch gesprochen.`), hin("Im Alltag nimmt man statt des Passivs meist [[on]]."))],
      aussprache: ["Lesen und sprechen", () => blatt(h("Buchstaben und ihr Laut"), spricht(`rouge ; ou ist u ; rot
          rue ; u ist ü ; Straße
          trois ; oi ist ua ; drei
          beau ; eau und au sind o ; schön
          deux ; eu ist ö ; zwei
          mai ; ai ist ä ; Mai
          chat ; ch ist sch ; Katze
          jour ; j ist sch, summend ; Tag
          gare ; g vor a, o, u wie in „gut“ ; Bahnhof
          manger ; g vor e, i wie j ; essen
          garçon ; ç ist scharfes s ; Junge
          quatre ; qu ist k ; vier
          montagne ; gn ist nj ; Berg
          fille ; ille ist meist ij ; Mädchen
          maison ; s zwischen Vokalen summt ; Haus
          hôtel ; h ist stumm ; Hotel
          station ; tion ist ßjon ; Station
          je ; e ohne Strich ist ein kurzes ö ; ich`), hin("Ausnahmen mit normalem l: [[ville, mille, tranquille]]. Nach einem Vokal ist ill nur j: [[travaille]] klingt „trawaj“."))
        + blatt(h("Durch die Nase"), spricht(`bon ; on ; gut@adjektiv
          blanc ; an, en ; weiß
          vin ; in, ain, un ; Wein`), hin("Das n selbst hört man nicht. Folgt ein Vokal oder ein zweites n, wird es normal gesprochen: [[bon, bonne]]."))
        + blatt(h("Was bleibt stumm?"), t(tabArt("erste", "", "am Ende ; [[peti{V:t}, gran{V:d}, vou{V:s}, pri{V:x}]]", "das -e ; [[roug{V:e}]]|macht nur das g davor weich", "-ent beim Verb ; [[ils parl{V:ent}]]", "-er beim Verb ; [[parl{V:er}]]|klingt wie é")), hin("Oft hörbar sind c, r, f, l: [[avec, mer, neuf, hôtel]]. In kurzen Wörtern hört man auch das r nach e: [[cher, hier]]. In längeren meist nicht: [[premier, janvier]]."))
        + blatt(h("Binden"), sz(`les{V:‿}amis = die Freunde (mit summendem s)
          vous{V:‿}avez = ihr habt
          un petit{V:‿}hôtel = ein kleines Hotel
          c’est{V:‿}ici = es ist hier`), hin("Nie nach [[et]] (und) und nicht vor einigen Wörtern mit h: [[les | héros]]."))
        + blatt(h("Striche und Häkchen"), t(tabArt("erste", "", "[[é]] ; [[café]]|e wie in See", "[[è, ê]] ; [[mère, fête]]|ä wie in Käse", "[[à, ù]] ; [[à, où]]|klingt wie a, u, unterscheidet nur", "[[ë, ï]] ; [[Noël, maïs]]|beide Vokale einzeln sprechen", "[[ç]] ; [[ça]]|scharfes s")), t(tab("mit ; ohne", "[[où]]|wo ; [[ou]]|oder", "[[à]]|in, nach ; [[a]]|hat", "[[là]]|da ; [[la]]|die@artikel")))],
      zahlen: ["Zahlen, Uhrzeit, Datum", () => blatt(h("Null bis hundert"), raster([[0, "zéro"], [1, "un, une"], [2, "deux"], [3, "trois"], [4, "quatre"], [5, "cinq"], [6, "six"], [7, "sept"], [8, "huit"], [9, "neuf"], [10, "dix"], [11, "onze"], [12, "douze"], [13, "treize"], [14, "quatorze"], [15, "quinze"], [16, "seize"], [17, "dix-sept"], [18, "dix-huit"], [19, "dix-neuf"], [20, "vingt"], [21, "vingt et un"], [22, "vingt-deux"], [30, "trente"], [40, "quarante"], [50, "cinquante"], [60, "soixante"], [70, "soixante-dix"], [71, "soixante et onze"], [80, "quatre-vingts"], [81, "quatre-vingt-un"], [90, "quatre-vingt-dix"], [99, "quatre-vingt-dix-neuf"], [100, "cent"]]), hin("Ab 70 wird gerechnet: 70 ist 60 und 10, 80 ist 4 mal 20, 90 ist 4 mal 20 und 10. In Belgien und der Schweiz sagt man [[septante]] und [[nonante]]. Beim Zählen hört man den letzten Laut von [[cinq, six, sept, huit, dix]], [[six]] klingt „ßiß“, [[dix]] „diß“."))
        + blatt(h("Große Zahlen"), wl(`deux cents = 200
          mille = 1000 (ohne „ein“)
          deux mille = 2000
          un million d’euros = eine Million Euro
          un milliard = eine Milliarde`))
        + blatt(h("Der Erste, der Zweite"), wl(`premier, première = erster, erste
          deuxième, troisième = zweiter, dritter
          neuvième, dixième = neunter, zehnter
          dernier, dernière = letzter, letzte`))
        + blatt(h("Uhrzeit"), sz(`Quelle heure est-il ? = Wie spät ist es?
          Il est une heure. = Es ist ein Uhr.
          Il est deux heures {V:et quart}. = Es ist Viertel nach zwei.
          Il est deux heures {V:et demie}. = Es ist halb drei!
          Il est trois heures {V:moins le quart}. = Es ist Viertel vor drei.
          midi, minuit = Mittag, Mitternacht
          à deux heures = um zwei Uhr`), hin("Die Falle: [[deux heures et demie]] ist zwei und eine halbe, also halb drei."))
        + blatt(h("Tage und Monate"), raster([["Mo", "lundi"], ["Di", "mardi"], ["Mi", "mercredi"], ["Do", "jeudi"], ["Fr", "vendredi"], ["Sa", "samedi"], ["So", "dimanche"]]), "<p>&nbsp;</p>", raster([["Jan", "janvier"], ["Feb", "février"], ["März", "mars"], ["Apr", "avril"], ["Mai", "mai"], ["Juni", "juin"], ["Juli", "juillet"], ["Aug", "août"], ["Sep", "septembre"], ["Okt", "octobre"], ["Nov", "novembre"], ["Dez", "décembre"]]), hin("Alles klein geschrieben, auch Sprachen: [[lundi, mai, le français]]. Menschen groß: [[un Français]]."))
        + blatt(h("Datum"), sz(`le 5 mai 2024 = der 5. Mai 2024
          le premier mai = der erste Mai
          On est lundi. = Heute ist Montag.`), hin("Nur der Erste ist [[premier]], sonst steht die einfache Zahl."))],
      fallen: ["Typische Fallen", () => blatt(h("Falsche Freunde"), t(tab("Französisch ; heißt ; und nicht", ...G.freunde)))
        + blatt(h("Leicht zu verwechseln"), wl(`si, quand = wenn (falls), wenn (immer wenn, sobald)
          savoir, connaître = wissen, kennen
          dessus, dessous = darauf, darunter
          an, année = Jahr (zum Zählen), Jahr (die Dauer)
          jour, journée = Tag (zum Zählen), Tag (die Dauer)
          visiter, rendre visite à = Orte besuchen, Menschen besuchen
          apporter, emporter = herbringen, mitnehmen
          entendre, écouter = hören, zuhören
          voir, regarder = sehen, ansehen
          poisson, poison = Fisch, Gift`))
        + blatt(h("Mitgedacht aus dem Deutschen"), t(tab("So nicht ; Sondern", ...G.mitgedacht)))
        + blatt(h("Du oder Sie?"), hin("[[tu]] zu Familie, Freunden, Kindern und meist unter Kollegen. [[vous]] zu Fremden, im Laden und zu mehreren. Im Zweifel [[vous]]: [[On peut se tutoyer ?]] (Wollen wir uns duzen?)"), sz(`Bonjour madame. Bonsoir monsieur. = Guten Tag. Guten Abend. (zu einer Frau, zu einem Mann)
          Salut ! = Hallo! Tschüs! (zu Freunden)
          Enchanté. = Freut mich.`), sz(`Merci. De rien. = Danke. Bitte, gern.
          Pardon. Excusez-moi. = Entschuldigung.
          Au revoir. À bientôt. = Auf Wiedersehen. Bis bald.
          Je ne comprends pas. = Ich verstehe nicht.`), hin("Im Laden gehört das [[Bonjour]] immer dazu, sonst klingt es unhöflich.")) + blatt(h("Geschrieben und gesagt"), t(tab("geschrieben ; im Alltag", "[[je ne sais pas]] ; [[j’sais pas]]|ich weiß nicht", "[[nous allons]] ; [[on va]]|wir gehen", "[[il y a]] ; [[y a]]|es gibt", "[[tu as]] ; [[t’as]]|du hast")))],
    };
  },
};
}
