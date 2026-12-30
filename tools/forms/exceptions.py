"""Forms written by hand: what the sources lack and what no rule covers. "base: forms"."""

def table(text):
    return {base.strip(): forms.split() for base, forms in (line.split(":") for line in text.strip().split("\n"))}

# Pronouns, articles, and other small words
WORDS = {
    "de": table("""
        ich: mich mir
        du: dich dir
        er: ihn ihm
        wir: uns
        es: ihm
        ihr: euch
        mein: meine meinen meinem meiner meines
        dein: deine deinen deinem deiner deines
        sein: seine seinen seinem seiner seines
        unser: unsere unseren unserem unserer unseres
        euer: eure euren eurem eurer eures
        sie: ihr ihnen
        halb: halbe halben halbem halber halbes
        kein: keine keinen keinem keiner keines
        dieser: diese diesen diesem dieses
        jener: jene jenen jenem jenes
        jeder: jede jeden jedem jedes
        welcher: welche welchen welchem welches
        wer: wen wem wessen
        jemand: jemanden jemandem jemandes
        niemand: niemanden niemandem niemandes
        alle: allen aller
        andere: anderen anderer anderes anderem
        einige: einigen einiger einiges
        beide: beiden beider beides
        viel: viele vielen vieler vieles
        wenig: wenige wenigen weniger
        erster: erste ersten erstem erstes
        zweiter: zweite zweiten zweitem zweites
        letzter: letzte letzten letztem letztes
        nächster: nächste nächsten nächstem nächstes"""),
    "en": table("""
        I: me my mine myself
        you: your yours yourself yourselves
        he: him his himself
        she: her hers herself
        it: its itself
        can: could cannot
        may: might
        we: us our ours ourselves
        they: them their theirs themselves
        who: whom whose
        this: these
        that: those"""),
    "es": table("""
        yo: me mí conmigo
        tú: te ti contigo
        él: lo le se
        ella: la le se
        nosotros: nosotras nos
        vosotros: vosotras os
        ellos: ellas los les
        mi: mis
        tu: tus
        su: sus
        nuestro: nuestra nuestros nuestras
        vuestro: vuestra vuestros vuestras
        este: esta estos estas esto
        ese: esa esos esas eso
        aquel: aquella aquellos aquellas aquello
        uno: un una unos unas
        otro: otra otros otras
        mejor: mejores
        peor: peores
        medio: media medios medias
        todo: toda todos todas
        todos: todas
        mucho: mucha muchos muchas
        poco: poca pocos pocas
        algunos: algún alguna algunas alguno
        ninguno: ningún ninguna
        ambos: ambas
        cuál: cuáles
        quién: quiénes
        cuánto: cuánta cuántos cuántas
        bueno: buen buena buenos buenas
        malo: mal mala malos malas
        grande: gran grandes
        primero: primer primera primeros primeras
        tercero: tercer tercera terceros terceras"""),
    "fr": table("""
        je: me moi
        tu: te toi
        il: le lui se
        elle: la lui se
        nous: notre nos
        vous: votre vos
        ils: eux leur les
        mon: ma mes
        ton: ta tes
        son: sa ses
        notre: nos
        votre: vos
        leur: leurs
        ce: cet cette ces
        cet: ce cette ces
        celui-là: celle-là ceux-là celles-là
        un: une des
        tout: toute tous toutes
        tous: toutes
        aucun: aucune
        meilleur: meilleure meilleurs meilleures
        pire: pires
        lequel: laquelle lesquels lesquelles
        autre: autres
        quel: quelle quels quelles
        beau: bel belle beaux belles
        nouveau: nouvel nouvelle nouveaux nouvelles
        vieux: vieil vieille vieilles
        fou: folle fous folles
        mou: molle mous molles
        premier: première premiers premières
        dernier: dernière derniers dernières"""),
    "it": table("""
        io: me mi
        tu: te ti
        lui: lo gli si
        lei: la le si
        noi: ci
        voi: vi
        loro: li le
        mio: mia miei mie
        tuo: tua tuoi tue
        suo: sua suoi sue
        nostro: nostra nostri nostre
        vostro: vostra vostri vostre
        questo: questa questi queste
        quello: quella quelli quelle quel quei quegli
        uno: un una
        altro: altra altri altre
        migliore: migliori
        peggiore: peggiori
        mezzo: mezza mezzi mezze
        tutto: tutta tutti tutte
        tutti: tutte
        alcuni: alcune
        nessuno: nessun nessuna
        quale: quali
        entrambi: entrambe
        molto: molta molti molte
        poco: poca pochi poche
        quanto: quanta quanti quante
        bello: bella belli belle bel bei begli
        buono: buona buoni buone buon
        primo: prima primi prime
        ultimo: ultima ultimi ultime"""),
    "ru": table("""
        кроссовка: кроссовки кроссовке кроссовку кроссовкой кроссовок кроссовкам кроссовками кроссовках
        тапок: тапка тапку тапком тапке тапки тапков тапкам тапками тапках"""),
}

# Words whose plural depends on the meaning, written as in words.js
NOUNS_DE = table("""
    das Wort: Wortes Worte Wörter Wörtern Worten Worts
    die Bank (Geld): Banken
    der Bauer: Bauern Bauers
    der Strauß (Vogel): Straußes Strauße Straußen
    der Strauß (Blumen): Straußes Sträuße Sträußen
    der Kohl: Kohls Kohles
    der Zoll: Zolls Zölle Zöllen
    das Steuer: Steuers
    die Kluft: Klüfte Klüften
    der Primat: Primaten
    das Watt (Einheit): Watts
    die Memoiren: Memoire
    das Latein: Lateins
    die Ukraine:
    die Eingeweide: Eingeweiden Eingeweides
    die Alimente: Alimenten
    die Dessous:
    die Koteletten: Kotelette
    die Hinterbliebenen: Hinterbliebene Hinterbliebener
    der Befreier: Befreiers Befreiern
    die Computerkenntnisse: Computerkenntnis Computerkenntnissen
    die Anführungszeichen: Anführungszeichens""")

# Verbs that bend like this one, where the most similar verb would mislead
MODELS = {"fr": {"voir": "revoir", "rire": "sourire", "naître": "renaître", "repartir": "partir", "harceler": "geler", "lire": "relire"}}

# Verbs missing in UniMorph that no related verb could stand in for
VERBS = {
    "de": table("""
        sein: bin bist ist sind seid war warst waren wart sei seist seien seiet wäre wärst wären wärt gewesen seiend
        haben: habe hast hat habt hatte hattest hatten hattet hätte hättest hätten hättet hab gehabt habend
        werden: werde wirst wird werdet wurde wurdest wurden wurdet würde würdest würden würdet geworden worden werdend
        tun: tue tu tust tut tat tatest tatst taten tatet täte täten getan tuend zu_tun
        wissen: weiß weißt wisst wisse wusste wusstest wussten wusstet wüsste wüsstest wüssten wüsstet gewusst wissend
        bersten: berste birst berstet barst barsten geborsten berstend"""),
    "en": table("""
        be: am is are was were been being
        have: has had having
        do: does did done doing
        equip: equips equipped equipping
        grind: grinds ground grinding
        find: finds found finding
        run: runs ran running
        sweep: sweeps swept sweeping
        beware:
        awaken: awakens awakened awakening"""),
    "es": table("""
        ser: soy eres es somos sois son era eras éramos erais eran fui fuiste fue fuimos fuisteis fueron seré serás será seremos seréis serán sería serías seríamos seríais serían sea seas seamos seáis sean fuera fueras fuéramos fuerais fueran fuese fueses fuésemos fueseis fuesen sé sed sido siendo
        ir: voy vas va vamos vais van iba ibas íbamos ibais iban fui fuiste fue fuimos fuisteis fueron iré irás irá iremos iréis irán iría irías iríamos iríais irían vaya vayas vayamos vayáis vayan fuera fueras fuéramos fuerais fueran fuese fueses fuésemos fueseis fuesen ve id ido yendo
        haber: he has ha hay hemos habéis han había habías habíamos habíais habían hubo hube hubiste hubimos hubisteis hubieron habré habrás habrá habremos habréis habrán habría habrías habríamos habríais habrían haya hayas hayamos hayáis hayan hubiera hubieras hubiéramos hubierais hubieran hubiese hubieses hubiésemos hubieseis hubiesen habido habiendo
        querer: quiero quieres quiere queremos queréis quieren quería querías queríamos queríais querían quise quisiste quiso quisimos quisisteis quisieron querré querrás querrá querremos querréis querrán querría querrías querríamos querríais querrían quiera quieras queramos queráis quieran quisiera quisieras quisiéramos quisierais quisieran quisiese quisieses quisiésemos quisieseis quisiesen quered querido querida queridos queridas queriendo"""),
    "fr": table("""
        être: suis es est sommes êtes sont étais était étions étiez étaient fus fut fûmes fûtes furent serai seras sera serons serez seront serais serait serions seriez seraient sois soit soyons soyez soient fusse fusses fût fussions fussiez fussent été étant
        avoir: ai as a avons avez ont avais avait avions aviez avaient eus eut eûmes eûtes eurent aurai auras aura aurons aurez auront aurais aurait aurions auriez auraient aie aies ait ayons ayez aient eusse eusses eût eussions eussiez eussent eu eue eues ayant
        aller: vais vas va allons allez vont allais allait allions alliez allaient allai allas alla allâmes allâtes allèrent irai iras ira irons irez iront irais irait irions iriez iraient aille ailles aillent allé allée allés allées allant
        faire: fais fait faisons faites font faisais faisait faisions faisiez faisaient fis fit fîmes fîtes firent ferai feras fera ferons ferez feront ferais ferait ferions feriez feraient fasse fasses fassions fassiez fassent faite faits faisant
        pouvoir: peux peut puis pouvons pouvez peuvent pouvais pouvait pouvions pouviez pouvaient pus put pûmes pûtes purent pourrai pourras pourra pourrons pourrez pourront pourrais pourrait pourrions pourriez pourraient puisse puisses puissions puissiez puissent pu pouvant
        vouloir: veux veut voulons voulez veulent voulais voulait voulions vouliez voulaient voulus voulut voulurent voudrai voudras voudra voudrons voudrez voudront voudrais voudrait voudrions voudriez voudraient veuille veuilles veuillent veuillez voulu voulue voulus voulues voulant
        mourir: meurs meurt mourons mourez meurent mourais mourait mourions mouriez mouraient mourus mourut mourûmes mourûtes moururent mourrai mourras mourra mourrons mourrez mourront mourrais mourrait mourrions mourriez mourraient meure meures mort morte morts mortes mourant"""),
    "it": table("""
        essere: sono sei è siamo siete ero eri era eravamo eravate erano fui fosti fu fummo foste furono sarò sarai sarà saremo sarete saranno sarei saresti sarebbe saremmo sareste sarebbero sia siate siano fossi fosse fossimo fossero sii stato stata stati state essendo
        avere: ho hai ha abbiamo avete hanno avevo avevi aveva avevamo avevate avevano ebbi avesti ebbe avemmo aveste ebbero avrò avrai avrà avremo avrete avranno avrei avresti avrebbe avremmo avreste avrebbero abbia abbiate abbiano avessi avesse avessimo avessero abbi avuto avuta avuti avute avendo
        andare: vado vai va andiamo andate vanno andavo andavi andava andavamo andavate andavano andai andasti andò andammo andaste andarono andrò andrai andrà andremo andrete andranno andrei andresti andrebbe andremmo andreste andrebbero vada vadano andassi andasse andassimo andassero vai andato andata andati andando
        fare: faccio fai fa facciamo fate fanno facevo facevi faceva facevamo facevate facevano feci facesti fece facemmo faceste fecero farò farai farà faremo farete faranno farei faresti farebbe faremmo fareste farebbero faccia facciate facciano facessi facesse facessimo facessero fatto fatta fatti fatte facendo
        potere: posso puoi può possiamo potete possono potevo potevi poteva potevamo potevate potevano potei potesti poté potemmo poteste poterono potrò potrai potrà potremo potrete potranno potrei potresti potrebbe potremmo potreste potrebbero possa possiate possano potessi potesse potessimo potessero potuto potendo
        morire: muoio muori muore moriamo morite muoiono morivo morivi moriva morivamo morivate morivano morii moristi morì morimmo moriste morirono morirò morirai morirà moriremo morirete moriranno morirei moriresti morirebbe moriremmo morireste morirebbero muoia muoiano morissi morisse morissimo morissero morto morta morti morte morendo"""),
}

# Plurals no rule covers
PLURALS = {
    "es": {"por ciento": []},
    "en": table("""
        man: men
        woman: women
        child: children
        foot: feet
        tooth: teeth
        goose: geese
        mouse: mice
        louse: lice
        ox: oxen
        person: people persons
        penny: pence pennies
        knife: knives
        wife: wives
        life: lives
        leaf: leaves
        loaf: loaves
        half: halves
        calf: calves
        shelf: shelves
        thief: thieves
        wolf: wolves
        scarf: scarves scarfs
        elf: elves
        hoof: hooves hoofs
        self: selves
        sheaf: sheaves
        cactus: cacti cactuses
        fungus: fungi
        stimulus: stimuli
        nucleus: nuclei
        analysis: analyses
        crisis: crises
        thesis: theses
        hypothesis: hypotheses
        diagnosis: diagnoses
        oasis: oases
        axis: axes
        basis: bases
        parenthesis: parentheses
        synthesis: syntheses
        phenomenon: phenomena
        criterion: criteria
        bacterium: bacteria
        curriculum: curricula
        medium: media
        vertebra: vertebrae
        larva: larvae
        alga: algae
        appendix: appendices appendixes
        index: indexes indices
        quiz: quizzes
        potato: potatoes
        tomato: tomatoes
        hero: heroes
        echo: echoes
        veto: vetoes
        torpedo: torpedoes
        mosquito: mosquitoes
        volcano: volcanoes
        mango: mangoes mangos
        tornado: tornadoes tornados
        buffalo: buffaloes buffalo
        domino: dominoes
        stomach: stomachs
        monarch: monarchs
        epoch: epochs
        sheep:
        deer:
        fish: fishes
        salmon:
        trout:
        series:
        species:
        aircraft:
        spacecraft:
        hovercraft:
        offspring:
        passer-by: passers-by
        mother-in-law: mothers-in-law
        father-in-law: fathers-in-law
        brother-in-law: brothers-in-law
        sister-in-law: sisters-in-law
        son-in-law: sons-in-law
        daughter-in-law: daughters-in-law"""),
    "fr": table("""
        œil: yeux
        ciel: cieux ciels
        monsieur: messieurs
        madame: mesdames
        mademoiselle: mesdemoiselles
        travail: travaux
        bail: baux
        corail: coraux
        émail: émaux
        vitrail: vitraux
        soupirail: soupiraux
        bijou: bijoux
        caillou: cailloux
        chou: choux
        genou: genoux
        hibou: hiboux
        joujou: joujoux
        pou: poux
        bleu: bleus
        pneu: pneus
        landau: landaus
        bal: bals
        carnaval: carnavals
        festival: festivals
        récital: récitals
        chacal: chacals
        régal: régals
        cérémonial: cérémonials
        narval: narvals
        gratte-ciel:"""),
    "it": table("""
        fine settimana:
        uomo: uomini
        dio: dei
        bue: buoi
        tempio: templi
        ala: ali
        arma: armi
        mano: mani
        moglie: mogli
        superficie: superfici
        effigie: effigi
        uovo: uova
        dito: dita
        braccio: braccia bracci
        ginocchio: ginocchia ginocchi
        labbro: labbra
        ciglio: ciglia
        sopracciglio: sopracciglia
        osso: ossa ossi
        lenzuolo: lenzuola lenzuoli
        paio: paia
        muro: muri mura
        migliaio: migliaia
        centinaio: centinaia
        miglio: miglia
        grido: grida
        urlo: urla
        orecchio: orecchie orecchi
        membro: membri membra
        zio: zii
        pendio: pendii
        fruscio: fruscii
        mormorio: mormorii
        brusio: brusii
        rinvio: rinvii
        invio: invii
        addio: addii
        oblio: oblii
        auto:
        foto:
        moto:
        radio:
        euro:
        video:
        kiwi:
        metro: metri
        stereo:
        dinamo:
        polio:
        frigo: frighi
        disco: dischi
        specie:
        serie:
        cinema:
        boa: boa
        gorilla:
        koala:
        sosia:
        delta:
        vaglia:
        allergia: allergie
        energia: energie
        liturgia: liturgie
        nostalgia: nostalgie
        cobra:
        panda:
        lama: lame lama
        yoga:
        karma:
        madrelingua:
        giro visite: giri
        pigiama: pigiami
        clima: climi
        scisma: scismi
        papa: papi
        poeta: poeti
        pirata: pirati
        gerarca: gerarchi
        monarca: monarchi
        collega: colleghi colleghe
        duca: duchi
        pilota: piloti pilote
        atleta: atleti atlete
        eco: echi"""),
}

# Feminine forms (French), for words the rules below get wrong. The plurals follow from them
FEMININE_FR = dict(line.split() for line in """
    blanc blanche
    franc franche
    sec sèche
    public publique
    grec grecque
    turc turque
    caduc caduque
    doux douce
    faux fausse
    roux rousse
    jaloux jalouse
    gros grosse
    gras grasse
    bas basse
    las lasse
    épais épaisse
    exprès expresse
    métis métisse
    gentil gentille
    nul nulle
    pareil pareille
    vermeil vermeille
    long longue
    oblong oblongue
    favori favorite
    rigolo rigolote
    coi coite
    frais fraîche
    bénin bénigne
    malin maligne
    aigu aiguë
    ambigu ambiguë
    exigu exiguë
    contigu contiguë
    complet complète
    incomplet incomplète
    concret concrète
    discret discrète
    indiscret indiscrète
    inquiet inquiète
    secret secrète
    désuet désuète
    replet replète
    paysan paysanne
    sot sotte
    pâlot pâlotte
    vieillot vieillotte
    bref brève
    meilleur meilleure
    supérieur supérieure
    inférieur inférieure
    intérieur intérieure
    extérieur extérieure
    antérieur antérieure
    postérieur postérieure
    ultérieur ultérieure
    majeur majeure
    mineur mineure
    enchanteur enchanteresse
    vengeur vengeresse
    protecteur protectrice
    créateur créatrice
    conservateur conservatrice
    novateur novatrice
    révélateur révélatrice
    destructeur destructrice
    séducteur séductrice
    dévastateur dévastatrice
    réparateur réparatrice
    andalou andalouse
    hébreu hébraïque
    marron marron
    orange orange
    chic chic
    snob snob
    bon bonne
    cher chère
    châtain châtain""".strip().split("\n"))
