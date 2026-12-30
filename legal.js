// The page "privacy and sources" in six languages, loaded only when someone opens it. Each section: [heading, text].
// Keep all languages the same when something changes.
window.LEGAL = (() => {
  const link = (url, text) => `<a href="${url}" target="_blank" rel="noopener">${text}</a>`;
  const GITHUB = link("https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement", "GitHub");
  const FIREBASE = link("https://firebase.google.com/support/privacy", "Google Firebase");
  const TALLY = link("https://tally.so/help/gdpr", "Tally");
  const CLAUDE = link("https://www.anthropic.com/legal/privacy", "Claude (Anthropic)");
  const WORDS = `${link("https://github.com/hermitdave/FrequencyWords", "FrequencyWords")} (Hermit Dave, OpenSubtitles 2018, ${link("https://creativecommons.org/licenses/by-sa/4.0/", "CC BY-SA 4.0")})`;
  const SHARE = version => link(`https://creativecommons.org/licenses/by-sa/${version}/`, `CC BY-SA ${version}`);
  const FORMS = `${link("https://opencorpora.org", "OpenCorpora")} (${SHARE("3.0")}), ${link("https://unimorph.github.io", "UniMorph")} (${SHARE("3.0")}), ${link("https://github.com/gambolputty/german-nouns", "german-nouns")} (${SHARE("4.0")}), Wiktionary`;
  const FONT = `Onest, ${link("fonts/LICENSE", "SIL Open Font License")}`;
  const LIBRARY = `Firebase JS SDK, ${link("licenses.txt", "Apache License 2.0")}`;
  return {
    de: [
      ["Ohne Konto", "Dein Fortschritt und deine Einstellungen liegen nur auf diesem Gerät, im Speicher deines Browsers. Den Fortschritt kannst du in den Einstellungen löschen, alles zusammen im Browser. Es gibt keine Werbung, keine Cookies zum Verfolgen und keine Besucherstatistik."],
      ["Besuch der Seite", `Die Seite liegt bei ${GITHUB} (USA). GitHub speichert bei jedem Besuch die IP-Adresse, zum Schutz vor Angriffen. Grundlage ist das berechtigte Interesse, die Seite sicher anzubieten (Art. 6 Abs. 1 f DSGVO).`],
      ["Mit Konto", `${FIREBASE} speichert für uns deinen Benutzernamen, dein Passwort (verschlüsselt, niemand kann es lesen) und deinen Fortschritt, damit du auf mehreren Geräten lernen kannst (Art. 6 Abs. 1 b DSGVO). Die Anmeldung läuft über Server in den USA, IP-Adressen bleiben dort einige Wochen. Alles bleibt, bis du dein Konto löschst: Einstellungen, dein Name, „Konto löschen“. Aus Sicherungskopien verschwinden Anmeldedaten nach höchstens 180 Tagen.`],
      ["Themen wünschen", `Dein Text, deine Stufe, die Sprachen und ein Zufallscode gehen über ein Formular von ${TALLY} (EU) an ${CLAUDE} (USA), das daraus Wörter für alle macht. Dein Benutzername ist nicht dabei. Schreib bitte nichts Persönliches hinein. Nach spätestens 30 Tagen löschen wir den Text.`],
      ["Deine Rechte", "Du kannst Auskunft, Berichtigung, Löschung, Einschränkung und eine Kopie deiner Daten verlangen, der Verarbeitung widersprechen und dich bei einer Datenschutzbehörde beschweren. Wende dich dafür an die Person, von der du den Einladungscode hast."],
      ["Quellen", `Wörter, Übersetzungen, Grammatik und Bilder sind für diese Seite entstanden, mit Hilfe von Claude. Welche Wörter häufig sind, wurde verglichen mit ${WORDS}. Gebeugte Formen für die Suche, bearbeitet und ergänzt: ${FORMS}. Schrift: ${FONT}. Konten: ${LIBRARY}.`],
    ],
    en: [
      ["Without an account", "Your progress and settings are only on this device, in your browser’s storage. You can delete your progress in the settings, and everything in the browser. There are no ads, no tracking cookies and no visitor statistics."],
      ["Visiting the site", `The site is hosted by ${GITHUB} (USA). GitHub records the IP address of every visit to protect itself against attacks. The legal basis is the legitimate interest in offering the site safely (Art. 6(1)(f) GDPR).`],
      ["With an account", `${FIREBASE} stores your username, your password (encrypted, nobody can read it) and your progress for us, so that you can learn on several devices (Art. 6(1)(b) GDPR). Signing in runs on servers in the USA, which keep IP addresses for a few weeks. Everything stays until you delete your account: settings, your name, “Delete account”. Sign-in data disappears from backups after 180 days at most.`],
      ["Requesting topics", `Your text, your level, the languages and a random code go through a form by ${TALLY} (EU) to ${CLAUDE} (USA), which turns them into words for everyone. Your username is not included. Please don’t write anything personal. We delete the text after 30 days at the latest.`],
      ["Your rights", "You can ask for access, correction, deletion, restriction and a copy of your data, object to its use and complain to a data protection authority. For this, contact the person who gave you the invitation code."],
      ["Sources", `Words, translations, grammar and pictures were made for this site, with the help of Claude. Which words are common was compared with ${WORDS}. Inflected forms for the search, edited and extended: ${FORMS}. Font: ${FONT}. Accounts: ${LIBRARY}.`],
    ],
    es: [
      ["Sin cuenta", "Tu progreso y tus ajustes están solo en este dispositivo, en la memoria del navegador. Puedes borrar el progreso en los ajustes y todo junto en el navegador. No hay anuncios, ni cookies de seguimiento, ni estadísticas de visitas."],
      ["Al visitar la página", `La página está alojada en ${GITHUB} (EE. UU.). GitHub guarda la dirección IP de cada visita para protegerse de ataques. La base legal es el interés legítimo en ofrecer la página de forma segura (art. 6.1 f del RGPD).`],
      ["Con cuenta", `${FIREBASE} guarda para nosotros tu nombre de usuario, tu contraseña (cifrada, nadie puede leerla) y tu progreso, para que puedas aprender en varios dispositivos (art. 6.1 b del RGPD). El inicio de sesión funciona en servidores de EE. UU., que conservan las direcciones IP unas semanas. Todo se guarda hasta que eliminas tu cuenta: ajustes, tu nombre, «Eliminar cuenta». Los datos de acceso desaparecen de las copias de seguridad en 180 días como máximo.`],
      ["Pedir temas", `Tu texto, tu nivel, los idiomas y un código aleatorio llegan por un formulario de ${TALLY} (UE) a ${CLAUDE} (EE. UU.), que los convierte en palabras para todos. Tu nombre de usuario no se envía. No escribas nada personal, por favor. Borramos el texto en 30 días como máximo.`],
      ["Tus derechos", "Puedes pedir acceso, rectificación, supresión, limitación y una copia de tus datos, oponerte a su uso y reclamar ante una autoridad de protección de datos. Para ello, habla con la persona que te dio el código de invitación."],
      ["Fuentes", `Las palabras, las traducciones, la gramática y los dibujos se hicieron para esta página, con ayuda de Claude. La frecuencia de las palabras se comparó con ${WORDS}. Formas flexionadas para la búsqueda, adaptadas y ampliadas: ${FORMS}. Tipografía: ${FONT}. Cuentas: ${LIBRARY}.`],
    ],
    ru: [
      ["Без аккаунта", "Твой прогресс и настройки хранятся только на этом устройстве, в памяти браузера. Прогресс можно удалить в настройках, а всё сразу — в браузере. Здесь нет рекламы, отслеживающих cookie и статистики посещений."],
      ["Посещение сайта", `Сайт размещён на ${GITHUB} (США). GitHub записывает IP-адрес каждого посещения для защиты от атак. Основание: законный интерес в безопасной работе сайта (ст. 6 п. 1 f GDPR).`],
      ["С аккаунтом", `${FIREBASE} хранит для нас твоё имя пользователя, пароль (в зашифрованном виде, прочитать его никто не может) и прогресс, чтобы можно было учиться на нескольких устройствах (ст. 6 п. 1 b GDPR). Вход работает через серверы в США, IP-адреса хранятся там несколько недель. Всё остаётся, пока ты не удалишь аккаунт: настройки, твоё имя, «Удалить аккаунт». Из резервных копий данные для входа исчезают не позже чем через 180 дней.`],
      ["Запрос тем", `Твой текст, уровень, языки и случайный код через форму ${TALLY} (ЕС) попадают к ${CLAUDE} (США), который составляет из них слова для всех. Имя пользователя не передаётся. Пожалуйста, не пиши ничего личного. Мы удаляем текст не позже чем через 30 дней.`],
      ["Твои права", "Ты можешь запросить доступ к своим данным, их исправление, удаление, ограничение обработки и копию, возразить против обработки и подать жалобу в орган по защите данных. Для этого обратись к человеку, который дал тебе код приглашения."],
      ["Источники", `Слова, переводы, грамматика и рисунки созданы для этого сайта с помощью Claude. Частота слов сверена с ${WORDS}. Формы слов для поиска, обработаны и дополнены: ${FORMS}. Шрифт: ${FONT}. Аккаунты: ${LIBRARY}.`],
    ],
    fr: [
      ["Sans compte", "Ta progression et tes réglages restent sur cet appareil, dans la mémoire du navigateur. Tu peux supprimer la progression dans les réglages, et tout à la fois dans le navigateur. Il n’y a ni publicité, ni cookies de suivi, ni statistiques de visite."],
      ["Visite du site", `Le site est hébergé par ${GITHUB} (États-Unis). GitHub enregistre l’adresse IP de chaque visite pour se protéger des attaques. La base légale est l’intérêt légitime à proposer le site en toute sécurité (art. 6.1 f du RGPD).`],
      ["Avec un compte", `${FIREBASE} conserve pour nous ton nom d’utilisateur, ton mot de passe (chiffré, personne ne peut le lire) et ta progression, pour que tu puisses apprendre sur plusieurs appareils (art. 6.1 b du RGPD). La connexion passe par des serveurs aux États-Unis, qui gardent les adresses IP quelques semaines. Tout est conservé jusqu’à ce que tu supprimes ton compte : réglages, ton nom, « Supprimer le compte ». Les données de connexion disparaissent des sauvegardes au plus tard après 180 jours.`],
      ["Demander un thème", `Ton texte, ton niveau, les langues et un code aléatoire passent par un formulaire de ${TALLY} (UE) et arrivent chez ${CLAUDE} (États-Unis), qui en fait des mots pour tout le monde. Ton nom d’utilisateur n’est pas transmis. N’écris rien de personnel, s’il te plaît. Nous supprimons le texte au plus tard après 30 jours.`],
      ["Tes droits", "Tu peux demander l’accès à tes données, leur correction, leur suppression, leur limitation et une copie, t’opposer à leur utilisation et déposer une plainte auprès d’une autorité de protection des données. Pour cela, adresse-toi à la personne qui t’a donné le code d’invitation."],
      ["Sources", `Les mots, les traductions, la grammaire et les dessins ont été créés pour ce site, avec l’aide de Claude. La fréquence des mots a été comparée avec ${WORDS}. Formes fléchies pour la recherche, adaptées et complétées : ${FORMS}. Police : ${FONT}. Comptes : ${LIBRARY}.`],
    ],
    it: [
      ["Senza account", "I tuoi progressi e le impostazioni sono solo su questo dispositivo, nella memoria del browser. Puoi cancellare i progressi nelle impostazioni, oppure tutto insieme nel browser. Non ci sono pubblicità, cookie di tracciamento né statistiche sulle visite."],
      ["Visita del sito", `Il sito è ospitato da ${GITHUB} (USA). GitHub registra l’indirizzo IP di ogni visita per proteggersi dagli attacchi. La base giuridica è il legittimo interesse a offrire il sito in modo sicuro (art. 6.1 f del GDPR).`],
      ["Con un account", `${FIREBASE} conserva per noi il tuo nome utente, la password (cifrata, nessuno può leggerla) e i tuoi progressi, così puoi imparare su più dispositivi (art. 6.1 b del GDPR). L’accesso passa da server negli USA, che tengono gli indirizzi IP per qualche settimana. Tutto resta finché non elimini l’account: impostazioni, il tuo nome, «Elimina account». I dati di accesso spariscono dalle copie di sicurezza al massimo dopo 180 giorni.`],
      ["Chiedere un argomento", `Il tuo testo, il livello, le lingue e un codice casuale passano da un modulo di ${TALLY} (UE) a ${CLAUDE} (USA), che ne ricava parole per tutti. Il nome utente non viene inviato. Per favore, non scrivere nulla di personale. Cancelliamo il testo al massimo dopo 30 giorni.`],
      ["I tuoi diritti", "Puoi chiedere accesso, correzione, cancellazione, limitazione e una copia dei tuoi dati, opporti al loro uso e presentare un reclamo a un’autorità per la protezione dei dati. Per farlo, rivolgiti alla persona che ti ha dato il codice d’invito."],
      ["Fonti", `Parole, traduzioni, grammatica e disegni sono stati creati per questo sito, con l’aiuto di Claude. La frequenza delle parole è stata confrontata con ${WORDS}. Forme flesse per la ricerca, adattate e ampliate: ${FORMS}. Carattere: ${FONT}. Account: ${LIBRARY}.`],
    ],
  };
})();
