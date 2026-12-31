# Lingua

Learn vocabulary with flip cards, made for the phone: German, English, Spanish, Russian, French and Italian, with a grammar guide.
Plain HTML, CSS and JavaScript without a build step. GitHub Actions checks every push to `main` and
publishes it at https://selbstgemachtes.github.io/Lingua/.

| File | What it holds |
|---|---|
| `words.js` | about 19,000 words, the most useful first, each with a permanent number and its topics |
| `forms/` | declined and conjugated forms, one file per language, only for the search and loaded only then; built by `tools/forms/build.py`, do not edit by hand |
| `topics.js` | topics with their own order, most urgent words first, which request led to which topics, and what was new |
| `storage.js` | the format of the saved progress and its rules, read it before changing anything there |
| `legal.js`, `licenses.txt` | privacy and sources page in six languages, licences of what the site uses |
| `legacy.js` | translates backup files of the trial version, loaded only when someone opens one |
| `texts.js`, `account.js`, `install.js` | the texts of the site in six languages |
| `pictures.js` | the drawings of the topics |
| `app.js` | learning, challenge, wordbook, progress |
| `account.js` | account, backup, topic requests |
| `install.js` | the site as an app on the home screen: button, and the steps for each browser |
| `grammar/` | the grammar guide: engine, one file per language, one per explanation language |
| `config.js` | details of the Firebase project, without them the site runs without accounts; address of the form for reporting mistakes |
| `firestore.rules` | who may do what in the database, takes effect only once pasted into the Firebase console |
| `firebase.js` | built from `tools/firebase` (`npm i && npm run firebase`), do not edit by hand |

Look at it: `python3 -m http.server 8123`. Check it: `node tools/check.js`.

The words and translations were written for this site, nothing is taken from dictionaries. Which words are common was compared with
[FrequencyWords](https://github.com/hermitdave/FrequencyWords) by Hermit Dave (lists from OpenSubtitles 2018, CC BY-SA 4.0). The inflected forms in `forms/` come from OpenCorpora, UniMorph and german-nouns
and from rules written for this site, see `licenses.txt`.
Font: Onest (SIL Open Font License).
