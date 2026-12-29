# Lingua

Vokabeln lernen mit Karteikarten, für das Telefon gemacht: Deutsch, Englisch, Spanisch, Russisch, Französisch, Italienisch. Reines HTML, CSS und
JavaScript ohne Bau-Schritt. GitHub Actions prüft jeden Push auf `main` und veröffentlicht ihn, sobald der Schalter in `.github/workflows/pages.yml` umgelegt ist.

| Datei | Inhalt |
|---|---|
| `woerter.js` | gut 15.000 Wörter, die nützlichsten zuerst, mit fester Nummer und Themen |
| `kontexte.js` | Themen aus Wünschen: Wortnummern, das Dringendste zuerst, und welcher Wunsch welche Themen ergab |
| `stand.js` | das Speicherformat des Lernstands und seine Regeln, vor Änderungen lesen |
| `texte.js`, `konto.js` | Texte der Seite in sechs Sprachen |
| `bilder.js` | die gezeichneten Bilder der Themen |
| `app.js` | Lernen, Challenge, Wortheft, Erfolge |
| `konto.js` | Konto, Sicherung, Themen wünschen |
| `konfig.js` | Angaben zum Firebase-Projekt, ohne sie läuft die Seite ohne Konten |
| `firestore.rules` | wer in der Datenbank was darf, gilt erst nach dem Einfügen in der Firebase-Konsole |
| `firebase.js` | gebaut aus `werkzeug/firebase` (`npm i && npm run firebase`), nicht von Hand ändern |

Ansehen: `python3 -m http.server 8123`. Prüfen: `node werkzeug/pruefen.js`.

Die Wörter und Übersetzungen sind selbst geschrieben, nichts ist aus Wörterbüchern übernommen. Welche Wörter
häufig sind, wurde mit [FrequencyWords](https://github.com/hermitdave/FrequencyWords) von Hermit Dave abgeglichen (Listen aus
OpenSubtitles 2018, CC BY-SA 4.0). Schrift: Onest (SIL Open Font License).
