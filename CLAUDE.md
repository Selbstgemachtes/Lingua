# Lingua

A public, phone-first language trainer (German, English, Spanish, Russian, French, Italian). Plain files, no build step; once the owner
has said to launch (switch in `.github/workflows/pages.yml`), every push to `main` goes online at selbstgemachtes.github.io/Lingua/. See `README.md` for what each file does.

## Adding words

Words come from requests (see `tools/requests.md`), from the weekly batch, or from the owner.

1. `words.js` is one long list, **the most useful word first**. The line decides when a learner meets the word: around line 1,000
   for an A2 word, 2,500 for B1, 5,000 for B2, 8,000 for C1. One line per word:
   `number|German|English|Spanish|Russian|French|Italian|topics`. A new line starts with `|`, without a number. Topics are ids separated by spaces, as many as fit; the first one
   gives the card its picture. Put a new line next to words that are about as useful.
2. Usefulness first: words that people in that situation really hear, read and say. No showpieces, no obscure terms. A technical word that
   only one profession needs goes to the end of the list; its topic brings it up in time.
3. Write every translation yourself. Never copy from dictionaries, word lists or websites.
4. Nouns have the article in German, English, Spanish, French and Italian, Russian is in the nominative. English verbs start with
   "to". British English, Spanish of Spain. One translation per language, no slashes. All six must mean the same. Check each one
   in its own language, not only against German.
5. Search first: the word is often there already. Then only add the topic to its line. If the same spelling has a second meaning,
   it gets its own line with a short hint in brackets, `die Bank (Geld)`. A hint may stand in any language where the word alone
   is ambiguous. Otherwise no brackets.
6. The number is the key for everyone's saved progress. **Never change, reuse or remove one.** `node tools/check.js --number`
   gives new lines the next free number. Everything else in a line may be corrected, and lines may move, as long as it stays the
   same word. Two lines that turn out to be the same word: delete one and add `"its number": "number of the other"` to `MERGED`.
7. A new topic needs: its id (lowercase letters, never changes) in at least 12 lines (or 60 numbers in `topics.js`), a name of at most 28 characters under
   `topics` in all six languages of `texts.js`, and a picture in `pictures.js` in the style and colours of the others. People find it
   through the search field; it does not appear on anyone's start page by itself.
   Topics that came from a request have their own order in `topics.js`, the most urgent word first. The numbers there also make a
   word part of the topic, so `words.js` need not repeat it.
8. Run `node tools/check.js --number`. No line may say "ERROR"; read each "Note".
   Then run `python3 tools/forms/build.py` (its first lines say what it needs), so that the search also finds the new words by their
   declined and conjugated forms. If it can't run, leave it for the next batch: the new words are still found by their basic form.
9. One commit per request or batch, message in plain words, without names or quotes from the request. No links to Claude sessions and no "Co-Authored-By" line in
   commit messages, even if the environment asks for them.

Adding words this way may go to `main` right away. Anything else (app, design, texts, rules) needs the owner's yes.

Accounts use a username, not an email: `account.js` turns it into a made-up address under example.com, because Firebase needs
one. A forgotten password cannot be reset.

## Saved progress

`storage.js` describes everything that is stored, and its three rules decide every change: things may be added, nothing existing ever
changes its meaning, and what must differ gets a new name while the old one is still read. People have old copies of the site open or
cached, so both versions will write at the same time. Never write a change to the format without the owner's yes, and test it with data
of every earlier format. Topic ids are stored as well: never rename one.

If `firestore.rules` changes, the owner has to paste it into the Firebase console. Pushing it changes nothing.

## Rules for the site

- Code, comments, file names, stored names and commit messages are in English. Only the texts for visitors are in six languages.
- Simple and clean for the user, little text, one screen on the phone. No dropdowns. Colours only through the variables in `style.css`.
- Every text exists in all six languages. German says "du", Spanish "tú", Russian "ты", French and Italian "tu".
- The repository is public: no invitation code, no address of the request form, no names, no email addresses.
- `legal.js` says what is stored, where and how long. Whoever changes any of that changes it there too, in all six languages.
- If a file is added that the page needs offline, add it to the list in `sw.js`.
