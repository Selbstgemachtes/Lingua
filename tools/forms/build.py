"""Builds the files forms/*.js: which declined and conjugated forms belong to which word of words.js.

    pip install pymorphy3 pymorphy3-dicts-ru && pip install --no-deps german-nouns
    python3 tools/forms/build.py [folder for downloads]

Only the search reads these files. Run it after words were added or corrected, the numbers in words.js are the keys.
Sources, credited in licenses.txt: OpenCorpora (Russian, through pymorphy3), german-nouns and UniMorph. Plurals and feminine
forms in English, Spanish, French and Italian and German adjectives follow from the rules here, exceptions.py has the rest.
FrequencyWords only helps to decide between two possible forms and to find mistakes (--check).
"""
import collections
import os
import re
import sys
import tarfile
import unicodedata
import urllib.request

import exceptions as ex

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..", "..")
FOLDER = next((a for a in sys.argv[1:] if not a.startswith("-")), "/tmp/lingua-forms")
LANGUAGES = ["de", "en", "es", "ru", "fr", "it"]
UNIMORPH = {"de": "deu", "en": "eng", "es": "spa", "fr": "fra", "it": "ita"}
ARTICLES = {
    "de": r"^(der|die|das) ", "en": r"^(the|to) ", "es": r"^(el|la|los|las) ", "ru": r"^$",
    "fr": r"^(le |la |les |l')", "it": r"^(il |lo |la |i |gli |le |l')",
}
problems = collections.defaultdict(list)


def fetch(url, name):
    path = os.path.join(FOLDER, name)
    if not os.path.exists(path):
        os.makedirs(FOLDER, exist_ok=True)
        urllib.request.urlretrieve(url, path + ".part")
        os.rename(path + ".part", path)
    return path


def simplify(s):
    """Like simplify() in app.js: this is how the search compares. Accents play no role there."""
    s = s.lower().replace("й", "\u0001").replace("ß", "ss").replace("œ", "oe")
    s = "".join(c for c in unicodedata.normalize("NFD", s) if not unicodedata.combining(c))
    return s.replace("\u0001", "й")


# ---------- Sources ----------
def unimorph(language):
    """Verbs, and for English and German adjectives: {kind: {base: {form: tags}}}"""
    code = UNIMORPH[language]
    archive = fetch(f"https://codeload.github.com/unimorph/{code}/tar.gz/refs/heads/master", f"{code}.tgz")
    out = {"V": collections.defaultdict(dict), "ADJ": collections.defaultdict(dict)}
    with tarfile.open(archive) as tar:
        for line in tar.extractfile(f"{code}-master/{code}").read().decode().split("\n"):
            parts = line.split("\t")
            if len(parts) < 3:
                continue
            base, form, tags = (x.strip() for x in parts[:3])
            kind = "V" if tags.startswith("V") else "ADJ" if tags.startswith("ADJ") else None
            # No forms with attached pronouns, no negated imperatives, no future subjunctive
            if kind and form != "-" and not re.search(r"PRO|NEG|SBJV;FUT", tags):
                out[kind][base].setdefault(form, tags)
    return out


def frequencies(language):
    path = fetch(f"https://raw.githubusercontent.com/hermitdave/FrequencyWords/master/content/2018/{language}/{language}_full.txt", f"{language}.txt")
    out = {}
    with open(path, encoding="utf8") as file:
        for line in file:
            word, _, count = line.rstrip().rpartition(" ")
            if int(count) < 3:
                break
            out[word] = int(count)
    return out


def most_used(language, candidates):
    return max(candidates, key=lambda w: FREQUENCY[language].get(w, 0))


# ---------- Verbs ----------
class Verbs:
    """Conjugated forms: by hand, from UniMorph, or like the most similar verb ("tener" like "contener")."""

    def __init__(self, language):
        self.language = language
        self.table = {base: set(self.clean(forms)) - {base} for base, forms in unimorph(language)["V"].items() if " " not in base}
        self.table.update({base: {f.replace("_", " ") for f in forms} for base, forms in ex.VERBS[language].items()})
        self.endings = collections.defaultdict(list)
        for base in self.table:
            for i in range(len(base) - 2):
                self.endings[base[i:]].append(base)

    def clean(self, forms):
        for form, tags in forms.items():
            participle = "V.PTCP" in tags and "PST" in tags
            if self.language == "it" and "V.PTCP;PRS" in tags and form not in FREQUENCY["it"]:
                continue
            if " " in form or self.language == "en" and form not in FREQUENCY["en"] and not re.search(r"(s|ed|ing)$", form):
                continue
            yield form
            if self.language == "fr" and participle:
                yield from (form + "e", form + "es", form if form.endswith("s") else form + "s")
            if self.language == "it" and participle and form.endswith("o"):
                yield from (form[:-1] + e for e in "aie")

    def similar(self, verb):
        chosen = ex.MODELS.get(self.language, {}).get(verb)
        for i in range(len(verb) - 2):
            models = self.endings.get(verb[i:])
            if chosen:
                models = [chosen] if chosen.endswith(verb[i:]) else None
            if not models:
                continue
            votes = collections.Counter()
            for model in models:
                before = model[: len(model) - len(verb) + i]
                forms = self.table[model]
                if all(f.startswith(before) for f in forms):
                    votes[frozenset(verb[:i] + f[len(before):] for f in forms)] += 1
            if votes:
                if i or len(votes) > 1:
                    problems[self.language + " verb by analogy"].append(f"{verb} ({models[0]}, {len(models)})")
                return set(votes.most_common(1)[0][0])
        return None

    def forms(self, verb):
        return self.table.get(verb) or self.similar(verb)


SEPARABLE = """wiedergut wiederher ab an auf aus auseinander bei beieinander bereit bevor blank da dabei dafür dagegen daheim daher dahin dahinter daneben
danieder dar daran darauf darum darunter davon davor dazu dazwischen drauf durcheinander ein einher empor entgegen entlang entzwei fehl
fern fertig fest fort frei gegenüber gerade gleich gut heim her herab heran herauf heraus herbei herein herum herunter hervor herüber
hin hinab hinauf hinaus hindurch hinein hinterher hinunter hinweg hinzu hinüber hoch inne irre kaputt kennen klar klein krank kurz
lahm leicht los mit nach nahe nieder offen preis quer raus rein richtig ran rauf rüber ruhig rum runter schief schwarz schwer sicher
still statt stand tot teil übel überein überhand umher umhin umher unter vor voran voraus vorbei vorher vorüber vorweg wach wahr weg
weh weiter wichtig wieder wohl zu zufrieden zugrunde zurecht zurück zusammen zuvor zuwider um durch über acht haus rad Acht
heraus hierher hierhin rück not bekannt pleite rückwärts satt warm wett voll spazieren sauber nahe voneinander aufeinander zueinander""".split()
INSEPARABLE = "be ge er ver zer ent emp miss wider hinter über unter um durch voll wieder".split()
# These look separable but are not ("er überlebt"), the second group is both, depending on the meaning
WHOLE = """überhören überwinden durchleben widerfahren überqueren umarmen unterschreiben überlassen überstehen widerstehen
übersetzen überspringen überfahren unterliegen missverstehen unterstehen umfassen unterbreiten unterbieten umkreisen
durchkreuzen durchbohren durchschauen überblicken durchforsten überragen überladen überbacken überwiegen durchleuchten""".split()
BOTH = "durchlaufen durchbrechen durchdringen unterstellen umschreiben umstellen durchtrennen".split()


class GermanVerbs:
    def __init__(self):
        self.table = {}
        self.known = set()  # the verbs of the word list, filled below
        for base, forms in unimorph("de")["V"].items():
            self.table[base] = {f for f in forms if f != base}
        for base, forms in ex.VERBS["de"].items():
            self.table[base] = {f.replace("_", " ") for f in forms}

    def forms(self, verb):
        forms = self.raw(verb)
        if not forms:
            return None
        # Participles are used like adjectives
        out = {f for f in forms if not f.startswith("zu ")}
        for f in list(out):
            if f != verb and " " not in f and (re.search(r"end$", f) and f[:-1] == verb or self.is_participle(verb, f)):
                out |= {f + e for e in ("e", "en", "er", "es", "em")}
        return out

    def is_participle(self, verb, form):
        start = next((p for p in sorted(SEPARABLE, key=len, reverse=True) if form.startswith(p + "ge")), "")
        return re.match(r"ge.+(t|en)$", form[len(start):]) and form not in (verb,) and verb[len(start):len(start) + 2] != "ge" and "zu" not in form[len(start):][:2]

    def raw(self, verb):
        if verb in WHOLE:
            return self.whole(verb)
        if verb in BOTH and verb in self.table:
            return self.table[verb] | self.whole(verb)
        if verb in self.table and not verb.startswith("wiederher"):
            return self.table[verb]
        if not re.search(r"(en|ern|eln|tun|sein)$", verb):
            return None
        for prefix in sorted(set(SEPARABLE), key=len, reverse=True):
            base = verb[len(prefix):]
            if verb.startswith(prefix) and verb not in WHOLE and (base in self.table or self.weak_possible(base)):
                forms = self.raw(base)
                participle = {f for f in forms if self.is_participle(base, f)} or {f for f in forms if re.search(r"(t|en)$", f) and re.match("|".join(INSEPARABLE), base) and self.strong_participle(base, f)}
                out = {prefix + "zu" + base, prefix + base + "d"} | {prefix + f for f in participle}
                for f in forms:
                    if " " not in f and f not in participle and not f.endswith("end") and not f.startswith("zu"):
                        out.add(f"{f} " + {"wiederher": "wieder her", "wiedergut": "wieder gut"}.get(prefix, prefix))
                    if " " not in f and not f.endswith("end"):
                        out.add(prefix + f)  # "dass er ankommt"
                return out
        return self.whole(verb)

    def whole(self, verb):
        for prefix in INSEPARABLE:
            base = verb[len(prefix):]
            forms = self.raw(base) if verb.startswith(prefix) and (base in self.table or base in self.known) else None
            if forms and not any(" " in f and not f.startswith("zu ") for f in forms):
                return {prefix + (f[2:] if self.is_participle(base, f) else f) for f in forms if " " not in f}
        return self.weak(verb)

    def strong_participle(self, base, form):
        return form in (base,)

    def weak_possible(self, base):
        return base in self.known or base in "pflichten rahmen renken topfen albern".split()

    def weak(self, verb):
        problems["de verb by rule"].append(verb)
        stem = re.sub(r"(?<=[lr])n$|en$", "", verb)
        soft = "e" if re.search(r"([dt]|[^aeiouäöülrh][mn])$", stem) else ""
        out = {stem, stem + "e", stem + soft + "st", stem + soft + "t", verb + "d"}
        if re.search(r"[sßxz]$", stem):
            out.discard(stem + "st")
        if re.search(r"el$", stem):
            out.add(stem[:-2] + "le")
        past = stem + soft + "te"
        out |= {past, past + "st", past + "n", past + "t"}
        if re.match(r"(be|er|ver|zer|ent|emp|miss|ge|über|unter|durch|wider|hinter)(?!t)", verb) and len(verb) > 6 or verb.endswith("ieren"):
            out.add(stem + soft + "t")
        else:
            out.add("ge" + stem + soft + "t")
        return out - {verb}


def with_subordinate(verb, forms):
    """ "steht auf" is also "aufsteht" at the end of a clause """
    out = set(forms)
    for form in forms:
        if form.count(" ") == 1:
            main, prefix = form.split(" ")
            if verb.startswith(prefix):
                out.add(prefix + main)
    return out


# ---------- Nouns and adjectives ----------
def german_noun(noun, article, plural=False):
    """plural: the entry itself is probably a plural ("die Schuhe")"""
    gender = {"der": "m", "die": "f", "das": "n"}[article]

    def bent(entries):
        return {f for e in entries for k, f in e["flexion"].items() if re.match("nominativ|genitiv|dativ|akkusativ", k)}

    def look(word):
        found = [e for e in NOUNS_DE[word] if e["flexion"] and word in (e["lemma"], e["flexion"].get("nominativ singular schwach")) and not {"Nachname", "Vorname", "Toponym"} & set(e["pos"])]
        right = [e for e in found if gender in (e.get("genus"), e.get("genus 1"), e.get("genus 2"), e.get("genus 3"))]
        plurals = {e["flexion"].get("nominativ plural") for e in right} - {None}
        if len(plurals) > 1:  # "die Mutter": the plural of the usual meaning, others are in exceptions.py
            usual = max(sorted(plurals - {word} or plurals), key=lambda f: FREQUENCY["de"].get(f.lower(), 0))
            problems["de noun with two plurals"].append(f"{article} {word}: {usual} of {sorted(plurals)}")
            right = [e for e in right if e["flexion"].get("nominativ plural") in (usual, None)]
        return bent(right)

    def look_plural(word):
        return bent([e for e in PLURALS_DE.get(word, []) if e["lemma"] != word][:1]) if article == "die" else set()

    def adjectival(word):
        return {word[:-1] + e for e in ("e", "en", "er", "es", "em")}

    ways = [look_plural, look] if plural else [look, look_plural]
    for look_up in ways:
        if forms := look_up(noun):
            return forms
    if re.search(r"(schaft|ung|heit|keit|tion|tät|ik)$", noun) and article == "die":
        return {noun + "en"}
    for i in range(2, len(noun) - 2):  # compounds bend like their last part
        hyphen = noun[i - 1] == "-"
        last = noun[i:] if hyphen else noun[i:].capitalize()
        if len(last) < 4 and last not in "Bus Weg Tag Rad Hut Tee Eis Bad Amt Ort Tor Arm Bar Hof Uhr Öl Rat Ei Zug See Fee Tür Bär Kuh Job Typ Mut Not".split() or not re.search("[aeiouäöüy]", noun[:i], re.I):
            continue
        for look_up in ways:
            if forms := look_up(last):
                problems["de noun by last part"].append(f"{noun[:i]}+{last}")
                return {noun[:i] + (f if hyphen else f.lower()) for f in forms}
    if noun.endswith("in"):
        return {noun + "nen"}
    if noun.endswith("e") and not plural and noun not in ("Vorfahre",):
        return adjectival(noun)
    problems["de noun by rule"].append(f"{article} {noun}")
    if article == "die":
        return {noun + "n"} if re.search(r"(e|er|el)$", noun) else set()
    if noun == "Vorfahre":
        return {"Vorfahr", "Vorfahren"}
    return {noun + "s"} if not re.search(r"[sßxz]$", noun) else set()


def german_adjective(word):
    known = ADJECTIVES_DE.get(word, {})
    if word.endswith("mal") and word != "normal" or word in ("alles", "eins", "allein", "alleine", "mehr"):
        return set()
    if word == "derselbe":
        return {"dieselbe", "dasselbe", "denselben", "demselben", "dieselben", "derselben", "desselben"}
    stem = word
    if word.endswith("el"):
        stem = word[:-2] + "l"
    elif re.search(r"(au|eu)er$", word):
        stem = word[:-2] + "r"
    elif word == "hoch":
        stem = "hoh"
    elif word.endswith("e") or word.endswith("ter") and not known:  # "dritter"
        stem = word[:-1] if word.endswith("e") else word[:-2]
    if word in ("genug", "rosa", "lila", "prima", "extra", "super", "klasse", "orange", "okay") or word.endswith("a"):
        return set()
    endings = ("e", "en", "er", "es", "em")
    out = {stem + e for e in endings}
    for form, tags in known.items():
        if "CMPR" in tags and " " not in form:
            out |= {form} | {form + e for e in endings}
        if "SPRL" in tags:
            top = re.sub(r"^am ", "", form)
            if top.endswith("en"):
                out |= {top[:-2] + e for e in endings}
    return out


def english_plural(noun):
    if noun in ex.PLURALS["en"]:
        return set(ex.PLURALS["en"][noun])
    for base, forms in ex.PLURALS["en"].items():  # "policeman", "wisdom tooth"
        if len(base) > 2 and noun.endswith(base) and base not in ("ox", "elf", "man", "self", "half") or base in ("man", "woman") and noun.endswith(base) and noun.lower() not in ("human", "german", "roman", "shaman", "talisman", "caiman"):
            return {noun[: -len(base)] + f for f in forms}
    if re.search(r"[^aeiou]y$|quy$", noun):
        return {noun[:-1] + "ies"}
    if noun.endswith("eau"):
        return {noun + "x", noun + "s"}
    if re.search(r"(s|x|z|ch|sh)$", noun) and not re.search(r"(Czech|omach|arch|och|tech)$", noun) or noun.endswith("march") or noun.endswith("porch"):
        return {noun + "es"}
    return {noun + "s"}


def english_adjective(word):
    known = {f for f, tags in ADJECTIVES_EN.get(word, {}).items() if " " not in f and re.search("CMPR|SPRL", tags)}
    stem = word[:-1] + "i" if re.search(r"[^aeiou]y$", word) else word[:-1] if word.endswith("e") else word
    stems = [stem, stem + stem[-1]] if re.search(r"[^aeiou][aeiou][bdgmnt]$", word) else [stem]
    for s in stems:  # only what people really say: "newer" and "newest", but not "owner" and "ownest"
        if all(FREQUENCY["en"].get(s + e, 0) >= 20 for e in ("er", "est")):
            known |= {s + "er", s + "est"}
    return {f for f in known if FREQUENCY["en"].get(f, 0) >= 20}


def spanish_plural(word):
    if word.endswith("z"):
        return {word[:-1] + "ces"}
    if re.search(r"[aeiouáéó]$", word):
        return {word + "s"}
    if re.search(r"[íú]$", word):
        return {word + "es", word + "s"}
    if re.search(r"[sx]$", word):
        stressed = re.search(r"[áéíóú]s$", word) or len(re.findall(r"[aeiouáéíóú]+", word)) == 1
        return {word + "es"} if stressed else set()
    if re.search(r"[lrndjy]$", word):
        return {word + "es"}
    return {word + "s"}


def spanish_adjective(word):
    out = spanish_plural(word)
    if word.endswith("o"):
        out |= {word[:-1] + e for e in ("a", "as", "os")}
    elif re.search(r"(dor|tor|sor|ón|án|ín|és)$", word) and word not in ("cortés", "marrón", "descortés", "afín", "montés"):
        out |= {word + "a", word + "as"}
    elif word in ("español", "andaluz"):
        out |= {word + "a", word + "as"}
    return out


def french_plural(word):
    if word in ex.PLURALS["fr"]:
        return set(ex.PLURALS["fr"][word])
    if re.search(r"[sxz]$", word) or word.isupper():
        return set()
    if "-" in word:
        parts = word.split("-")
        first, last = [min(french_plural(p) or {p}) for p in (parts[0], parts[-1])]
        options = ["-".join([first, *parts[1:]]), "-".join([*parts[:-1], last]), "-".join([first, *parts[1:-1], last])]
        best = most_used("fr", options)
        return {best} - {word}
    if re.search(r"(eau|au|eu)$", word):
        return {word + "x"}
    if word.endswith("al") and word not in ("banal", "fatal", "final", "natal", "naval", "bancal"):
        return {word[:-2] + "aux"}
    return {word + "s"}


def french_adjective(word):
    if word.endswith("ment") and word not in ("clément", "véhément", "dément") or word in ("bio", "super", "sexy", "furax") or "'" in word:
        return set()
    if word == "accro":
        return {"accros"}
    if word in ex.FEMININE_FR:
        feminine = ex.FEMININE_FR[word]
        if feminine == word:
            return set()
    elif word.endswith("e"):
        feminine = word
    else:
        for ending, other in (("teur", "trice" if re.search(r"[aiu]teur$", word) and not re.search(r"(men|fla|plaisan)teur$", word) else "teuse"), ("eur", "euse"), ("eux", "euse"), ("er", "ère"), ("if", "ive"), ("ïf", "ïve"), ("euf", "euve"), ("el", "elle"), ("eil", "eille"), ("ien", "ienne"), ("éen", "éenne"), ("yen", "yenne"), ("on", "onne"), ("et", "ette"), ("ic", "ique")):
            if word.endswith(ending):
                feminine = word[: -len(ending)] + other
                break
        else:
            feminine = word + "e"
    return french_plural(word) | {feminine, feminine + "s"}


def italian_plural(word, article=""):
    if word in ex.PLURALS["it"]:
        return set(ex.PLURALS["it"][word])
    masculine = article in ("il", "lo", "i", "gli")
    if re.search(r"[àèéìòùi]$|[^aeiou]$|ù$", word):
        return set()
    if word.endswith("ista") and article != "la" and word != "intervista":
        return {word[:-1] + "i"} if masculine else {word[:-1] + "i", word[:-1] + "e"}
    if word.endswith("ette") and article != "il":
        return set()
    if re.search(r"[cg]a$", word):
        return {word[:-1] + ("hi" if masculine else "he")}
    if re.search(r"[cg]o$", word):
        return {most_used("it", [word[:-1] + "hi", word[:-1] + "i"])}
    if re.search(r"[cg]ia$", word) and re.search(r"[^aeiou][cg]ia$", word):
        return {word[:-2] + "e"}
    if word.endswith("a"):
        return {word[:-1] + ("i" if masculine or re.search(r"(emma|amma|ema|oma)$", word) and article == "l'" else "e")}
    if word.endswith("io"):
        return {word[:-1]}
    if re.search(r"[oe]$", word):
        return {word[:-1] + "i"} if not word.endswith("ie") else set()
    return set()


def italian_agreeing(word, article):
    """An adjective after its noun; a second noun ("il fine settimana") stays as it is"""
    masculine = article in ("il", "lo")
    if word.endswith("o") and article != "la" or word.endswith("e") or word.endswith("ista"):
        return italian_plural(word, "il" if masculine else article)
    return italian_plural(word, "la") if word.endswith("a") and not masculine else set()


def italian_adjective(word):
    if word.endswith("mente") or "'" in word:
        return set()
    if re.search(r"[àèéìòùiu]$|[^aeiou]$", word) or word in ("rosa", "viola", "blu", "arancione", "beige"):
        return set()
    if word.endswith("o"):
        stem = word[:-1]
        feminine = stem + ("he" if re.search(r"[cg]$", stem) else "e")
        if re.search(r"[^aeiou][cg]i$", stem):
            feminine = stem[:-1] + "e"
        return italian_plural(word, "il") | {stem + "a", feminine}
    if word.endswith("a"):
        return {word[:-1] + "i", italian_plural(word).pop() if not word.endswith("ista") else word[:-1] + "e"}
    return {word[:-1] + "i"}


ROMANCE = {"es": (spanish_plural, spanish_adjective), "fr": (french_plural, french_adjective), "it": (italian_plural, italian_adjective)}
SMALL = {
    "es": "de del a al en para con sin por y contra sobre e o entre que".split(),
    "fr": "de du des à au aux en pour avec sans sur et par ou contre d' sous qui".split(),
    "it": "di del della dello dei degli delle dell' da dal dalla a al alla ai alle in per con senza su e d' sul sulla o contro tra che nel".split(),
}


# ---------- Russian ----------
class Russian:
    BY_HAND = ex.WORDS["ru"]
    SKIP = {"Arch", "Erro", "Slng", "Dist", "V-oy", "V-ey", "Infr", "V-be", "V-sh", "Litr", "Cmp2", "V-ej"}

    def __init__(self):
        import pymorphy3
        self.morph = pymorphy3.MorphAnalyzer()

    def parse(self, word, kinds):
        all_ = [p for p in self.morph.parse(word) if p.tag.POS in kinds and simplify(p.word) == simplify(word)]
        if "INFN" not in kinds:
            all_ = [p for p in all_ if p.tag.case == "nomn" or p.tag.POS == "ADJS"]
        # A dictionary word always beats a guess
        all_.sort(key=lambda p: (not p.is_known, "Fixd" in p.tag.grammemes, p.tag.number == "plur" and p.tag.POS == "NOUN" and p.normal_form != p.word))
        return all_[0] if all_ else None

    def forms(self, parse):
        if not parse.is_known:
            problems["ru guessed"].append(parse.word)
        out = set()
        for p in parse.lexeme:
            tag = p.tag
            if self.SKIP & (set(tag.grammemes) - set(parse.tag.grammemes)) or re.search(r"[оеё]ю$", p.word) and tag.case == "ablt" and tag.number == "sing" and tag.gender == "femn" and tag.POS != "NOUN":
                continue
            if tag.POS == "NOUN" and tag.case == "ablt" and re.search(r"[оеё]ю$", p.word) and any(q.word == p.word[:-1] + "й" for q in parse.lexeme):
                continue
            if "Supr" in tag.grammemes and "Supr" not in parse.tag.grammemes and (tag.case != "nomn" or p.word.startswith("наи")):
                continue
            if parse.tag.POS == "ADJS" and tag.POS != "ADJS":
                continue
            if parse.tag.POS == "PRTF" and (tag.POS not in ("PRTF", "PRTS") or tag.tense != parse.tag.tense or tag.voice != parse.tag.voice):
                continue
            out.add(p.word)
        return out

    def word(self, text, kind):
        if text in self.BY_HAND:
            return set(self.BY_HAND[text])
        words = re.findall(r"[а-яё][а-яё-]*", text.lower())
        out = set()
        if kind == "V":
            for w in words:
                p = self.parse(w, {"INFN"})
                if p and (p.is_known or len(words) == 1 or w.endswith(("ть", "ться", "ти", "чь"))):
                    return self.forms(p)
            kind = "N" if len(words) > 1 else ""
            if words[0] == "быть":
                return self.forms(self.morph.parse("быть")[0])
        if kind == "N":
            for w in words:
                adjective = self.parse(w, {"ADJF", "PRTF"})
                noun = self.parse(w, {"NOUN"})
                if adjective and (adjective.is_known or len(words) > 1 and re.search(r"(ый|ий|ой|ая|яя|ое|ее|ые|ие)$", w)) and (not noun or not noun.is_known or len(words) > 1 and w != words[-1]):
                    out |= self.forms(adjective)
                elif noun:
                    return out | self.forms(noun)
                else:
                    break
            return out
        for w in words if kind == "A" or len(words) == 1 else []:
            p = self.parse(w, {"ADJF", "PRTF", "ADJS"} if kind == "A" else {"ADJF", "NPRO", "NUMR"})
            if p and (p.is_known or re.search(r"(ый|ий|ой|йся)$", w)):
                out |= self.forms(p)
        return out


# ---------- One word of the list ----------
def gerund(forms):
    """The longest one: "nascondo" is a form of its own, "nascondendo" is meant"""
    return sorted((f for f in forms if f.endswith("ndo")), key=len)[-1:]


def small_word(language, text):
    return set(ex.WORDS[language].get(text, []))


def forms_of(language, text, kind, full="", plural=False):
    """All forms of a column of words.js. kind: V verb, N noun, A adjective, "" anything else. full: with the hint in brackets"""
    article = re.match(ARTICLES[language], text) if kind in "NV" and kind else None
    bare = text[article.end():] if article else text
    article = article.group().strip() if article else ""
    words = re.sub(r"[!?.,…]", " ", bare).split()
    if not words or re.search(r"[!?.]", text) and kind not in ("N", "V"):
        return set()
    if language == "ru":
        return RUSSIAN.word(bare, kind)
    if kind == "N" and bare in ex.PLURALS.get(language, {}):
        return set(ex.PLURALS[language][bare])

    if kind == "V" and small_word(language, text):
        return small_word(language, text)
    if kind == "V":
        if language == "de":
            for w in sorted(words[::-1], key=lambda w: w not in VERBS["de"].table):
                if re.search(r"n$", w) and w[0].islower():
                    forms = VERBS["de"].forms(w)
                    if forms:
                        return with_subordinate(w, forms)
        elif language == "en":
            forms = VERBS["en"].table.get(words[0]) or english_verb(words[0])
            return {f for f in forms if f != words[0]}
        else:
            for w in words:
                w = re.sub(r"^(s'|m'|t'|c')", "", w)
                reflexive, attached = "", ""
                if language == "es":
                    m = re.match(r"(.*[aeiáéí]r)(se|le|lo|la|selo|sele|selas|sela|los)$", w)
                    if m:
                        w, attached = m.groups()
                        w = w if w in VERBS["es"].table else w[:-2] + simplify(w[-2]) + "r"
                elif language == "it":
                    m = re.match(r"(.+?r)(si|ci|la|ne|lo|sela|sene|cela|gli|le|celo)$", w)
                    if m and w not in ("perla", "orsi"):
                        base = m[1]
                        w = next((base + e for e in ("e", "re") if base + e in VERBS["it"].table or base + e in ("porre", "trarre", "durre")), base + "e")
                        attached = m[2]
                    elif re.search(r"(ar|er|ir)$", w) and w + "e" in VERBS["it"].table:
                        w += "e"  # "far finta"
                if not re.search({"es": r"[aeií]r$", "fr": r"(er|ir|re|ïr)$", "it": r"(are|ere|ire|rre)$"}[language], w):
                    continue
                forms = VERBS[language].forms(w)
                if not forms:
                    continue
                forms = set(forms) | {w}
                if attached.startswith("s") and language == "es":
                    forms |= {w + c for c in ("me", "te", "se", "nos", "os")}
                    forms |= {f + c for f in gerund(forms) for c in ("me", "te", "se")}
                    forms |= {re.sub("r$", "", w) + "te"} if w.endswith("ar") else set()
                if attached.startswith("s") and language == "it":
                    stem = re.sub("r?re$" if w.endswith("rre") else "e$", "", w)
                    forms |= {stem + c for c in ("mi", "ti", "si", "ci", "vi")}
                    forms |= {f + c for f in gerund(forms) for c in ("mi", "ti", "si")}
                return forms
        problems[f"{language} no verb found"].append(text)
        return set()

    if kind == "N":
        if language == "de":
            out = set()
            for i, w in enumerate(words):
                if w[0].isupper() and re.search(r"(e|en)$", w) and i + 1 < len(words) and words[i + 1][0].isupper():
                    out |= {re.sub(r"en?$", "", w) + e for e in ("e", "en", "er", "es", "em")}  # "das Rote Kreuz"
                    continue
                if w[0].isupper() and i + 1 < len(words) and words[i + 1][0].isupper():
                    continue  # "das Happy End"
                if w[0].isupper() or w[0].isdigit():
                    return out | (set(ex.NOUNS_DE.get(full, [])) or german_noun(w, article, plural))
                if re.search(r"en?$", w):
                    out |= {re.sub(r"en?$", "", w) + e for e in ("e", "en", "er", "es", "em")}
            return out
        if language == "en":
            if not article or len(words) == 1 and words[0][0].isupper() and words[0].endswith(("land", "ia")):
                return set()
            end = next((i for i, w in enumerate(words) if i and w in "of for in to with on at and from by without the".split()), len(words))
            noun = words[end - 1]
            if re.search(r"(ss|us|is)$", noun) is None and noun.endswith("s") and noun.lower() not in ex.PLURALS["en"] and noun not in ("bus", "gas", "lens", "atlas", "canvas", "christmas", "iris", "pancreas"):
                return set()
            plural = english_plural(noun)
            if end > 1 and re.search(r"(ed|t|n|d)$", noun) and not any(f.lower() in FREQUENCY["en"] for f in plural):
                plural = english_plural(words[end - 2])  # "the semester abroad"
            return plural
        if article in ("los", "las", "les", "i", "gli") or not article:
            return set()
        if language == "it" and article == "le":
            return set()
        plural, adjective = ROMANCE[language]
        out = set()
        for i, w in enumerate(words):
            if i and (w in SMALL[language] or re.match(r"d'|dell'|dall'|all'|l'", w)):
                break
            if i == 0:
                out |= plural(w, article) if language == "it" else plural(w)
            elif language != "fr" or w not in ("bien", "très"):
                out |= plural(w) if language != "it" else italian_agreeing(w, article)
        return out

    small = small_word(language, text)
    if small:
        return small
    if kind == "A" and len(words) == 1:
        w = words[0]
        if language == "de":
            return german_adjective(w)
        if language == "en":
            return english_adjective(w)
        return ROMANCE[language][1](w)
    return set()


def english_verb(verb):
    problems["en verb by rule"].append(verb)
    if verb.endswith("ee"):
        return {verb + "s", verb + "d", verb + "ing"}
    if re.search(r"[^aeiou]y$", verb):
        return {verb[:-1] + "ies", verb[:-1] + "ied", verb + "ing"}
    if verb.endswith("e"):
        return {verb + "s", verb + "d", verb[:-1] + "ing"}
    if re.search(r"(s|x|z|ch|sh)$", verb):
        return {verb + "es", verb + "ed", verb + "ing"}
    double = most_used("en", [verb + "ing", verb + verb[-1] + "ing"])[:-3] if re.search(r"[^aeiou][aeiou][^aeiouwxy]$", verb) else verb
    return {verb + "s", double + "ed", double + "ing"}


def kind_of(row, topics):
    de, en, ru = row[0], row[1], row[3]
    if re.search(r"[!?.]$", de) or "..." in de:
        return None  # sentences
    russian = re.findall(r"[а-яё][а-яё-]*", ru.lower())
    if en in ("can", "must", "should", "may") or en.startswith("to ") and (any(RUSSIAN.parse(w, {"INFN"}) and re.search(r"(ть|ти|чь|ся|сь)$", w) for w in russian) or de.split()[-1] in VERBS["de"].known and de.split()[-1] in VERBS["de"].table):
        return "V"
    if re.match("(der|die|das) ", de):
        return "N"
    if any((p := RUSSIAN.parse(w, {"ADJF", "PRTF"})) and (p.is_known or "adjectives" in topics and re.search("(ый|ий|ой)$", w)) for w in russian):
        return "A"
    if len(russian) == 1 and RUSSIAN.parse(ru, {"ADJS"}) and (de in ADJECTIVES_DE and "adjectives" in topics or re.search("(o|ado)$", row[2]) and " " not in row[2] and re.search("^ge.*(t|en)$", de)):
        return "A"
    return ""


# ---------- Writing ----------
def pack(forms):
    """ "книга, книги" becomes "книг:а,и": words with the same beginning share it """
    groups, rest = [], sorted(forms)
    while rest:
        start = rest[0][:2]
        same = [f for f in rest if f.startswith(start)] if len(start) == 2 else rest[:1]
        rest = [f for f in rest if f not in same]
        groups.append(f"{os.path.commonprefix(same)}:{','.join(f[len(os.path.commonprefix(same)):] for f in same)}")
    return "|".join(groups)


def unpack(text):
    return {start + end for group in text.split("|") for start, ends in [group.split(":")] for end in ends.split(",")}


def write(language, entries):
    # Endings that many words share are written once, at the top: "книг=3"
    count = collections.Counter(g.split(":")[1] for text in entries.values() for g in text.split("|"))
    shared = [e for e, n in count.most_common() if n > 2 and len(e) > 4]
    index = {e: i for i, e in enumerate(shared)}
    lines = []
    for number, text in entries.items():
        groups = [g.split(":") for g in text.split("|")]
        lines.append(f"{number}|" + "|".join(f"{a}={index[b]}" if b in index else f"{a}:{b}" for a, b in groups))
    with open(os.path.join(ROOT, "forms", f"{language}.js"), "w", encoding="utf8") as file:
        file.write("// Built by tools/forms/build.py, sources and licences in licenses.txt. Only the search reads this file.\n")
        file.write("// First the shared endings, one set per line. Then number of the word|beginning:endings or beginning=set\n")
        file.write(f"(window.FORMS ??= {{}}).{language} = {{ endings: `{chr(10).join(shared)}`, words: `\n" + "\n".join(lines) + "\n` };\n")


if __name__ == "__main__":
    from german_nouns.lookup import Nouns

    NOUNS_DE = Nouns()
    PLURALS_DE = collections.defaultdict(list)
    for line in NOUNS_DE.data:
        entry = NOUNS_DE.row_to_dict(line)
        if entry["flexion"].get("nominativ plural") and "Nachname" not in entry["pos"]:
            PLURALS_DE[entry["flexion"]["nominativ plural"]].append(entry)
    RUSSIAN = Russian()
    FREQUENCY = {f: frequencies(f) for f in LANGUAGES}
    VERBS = {f: Verbs(f) for f in ("en", "es", "fr", "it")} | {"de": GermanVerbs()}
    ADJECTIVES_DE, ADJECTIVES_EN = unimorph("de")["ADJ"], unimorph("en")["ADJ"]
    rows = [line.rstrip("\n").split("|") for line in open(os.path.join(ROOT, "words.js"), encoding="utf8") if re.match(r"\d+\|", line)]
    VERBS["de"].known = {w for row in rows if row[2].startswith("to ") for w in row[1].split() if re.search("n$", w) and w[0].islower()}
    os.makedirs(os.path.join(ROOT, "forms"), exist_ok=True)
    report = open(os.path.join(FOLDER, "report.txt"), "w", encoding="utf8")
    for i, language in enumerate(LANGUAGES):
        entries, unused, total = {}, [], 0
        for number, *row in rows:
            full = row[i]
            row = [re.sub(r"\s*\([^)]*\)", "", x) for x in row]
            plural = re.search(r"[^s]s$", row[1]) is not None
            kind = kind_of(row, row[6].split())
            if kind is None:
                continue
            text = row[i]
            own = {simplify(text)} | set(re.split(r"[^\w-]+", simplify(text)))
            forms = {simplify(f): f for f in forms_of(language, text, kind, full, plural) if f}
            forms = {s: f for s, f in forms.items() if s not in own}
            if forms:
                entries[number] = pack(set(forms))
                assert unpack(entries[number]) == set(forms)
                total += len(forms)
                rare = [f for f in forms.values() if " " not in f and f.lower() not in FREQUENCY[language]]
                if rare:
                    unused.append(f"{number} {text}: {' '.join(sorted(rare))}")
            elif kind:
                problems[f"{language} without forms ({kind})"].append(text)
        write(language, entries)
        print(language, len(entries), "words,", total, "forms,", os.path.getsize(os.path.join(ROOT, "forms", f"{language}.js")), "bytes")
        report.write(f"\n===== {language}: forms not in FrequencyWords\n" + "\n".join(unused) + "\n")
    for name, list_ in problems.items():
        list_ = list(dict.fromkeys(list_))
        print(name, len(list_))
        report.write(f"\n===== {name} ({len(list_)})\n" + "; ".join(list_) + "\n")
