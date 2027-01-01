// Progress on the device as a file, accounts with an invitation code, word requests.
// Without an entry in config.js the site runs without accounts.
{
  const CONFIG = window.CONFIG || {},
    SESSION_KEY = "lingua-account",
    GUEST_KEY = "lingua-guest";
  const plural = l => window.PLURAL(l);
  const ACCOUNT_TEXTS = {
    de: {
      account: "Konto",
      logIn: "Anmelden",
      fresh: "Konto anlegen",
      purpose:
        "Mit einem Konto ist dein Fortschritt dauerhaft gesichert und auf jedem Gerät da. Außerdem kannst du Wörter wünschen. Dafür brauchst du einen Einladungscode.",
      name: "Benutzername",
      rememberIt: "Merk dir dein Passwort gut. Es lässt sich nicht zurücksetzen.",
      password: "Passwort",
      passwordNew: "Eigenes Passwort, mindestens 8 Zeichen",
      code: "Einladungscode",
      haveAccount: "Ich habe schon ein Konto",
      noAccountYet: "Ich habe einen Einladungscode",
      codeMissing: "Für dieses Konto fehlt noch der Einladungscode.",
      next: "Weiter",
      moment: "Einen Moment …",
      signedIn: "Dein Fortschritt wird in deinem Konto gesichert.",
      pending: "Noch nicht alles gesichert. Das geschieht, sobald du wieder online bist.",
      logOut: "Abmelden",
      loggedOut: "Abgemeldet. Dein Fortschritt liegt in deinem Konto.",
      saveFailed: "Zuletzt ließ sich nicht alles im Konto sichern. Auf diesem Gerät ist alles da, der nächste Versuch kommt von selbst.",
      saveFirst: "Du bist gerade offline. Zum Abmelden muss dein Fortschritt erst gesichert sein.",
      erase: "Konto löschen",
      deleteQuestion:
        "Dein Konto und der darin gesicherte Fortschritt werden endgültig gelöscht. Auf diesem Gerät bleibt der Fortschritt. Gib zur Bestätigung dein Passwort ein.",
      deleteYes: "Endgültig löschen",
      keep: "Behalten",
      accountDeleted: "Dein Konto ist gelöscht.",
      loggedIn: "Angemeldet. Dein Fortschritt ist gesichert.",
      error: {
        password: "Das Passwort stimmt nicht.",
        credentials: "Benutzername oder Passwort stimmt nicht.",
        code: "Der Einladungscode stimmt nicht.",
        taken: "Diesen Benutzernamen gibt es schon.",
        name: "Der Benutzername braucht 2 bis 15 Buchstaben oder Ziffern, ohne Leerzeichen.",
        weak: "Das Passwort braucht mindestens 8 Zeichen.",
        tooOften: "Zu viele Versuche. Bitte warte ein paar Minuten.",
        network: "Keine Verbindung. Bitte versuche es gleich noch einmal.",
        otherwise: "Das hat nicht geklappt. Bitte versuche es noch einmal.",
      },
      backup: "Sicherung",
      backupText: "Ohne Konto liegt dein Fortschritt nur auf diesem Gerät. Eine Datei hebt ihn auf, auch für ein neues Telefon.",
      onlyHere: "Dein Fortschritt ist nur auf diesem Gerät. Löschst du die Browserdaten, ist er weg.",
      hide: "Ausblenden",
      store: "Datei speichern",
      openFile: "Datei öffnen",
      loaded: "Die Sicherung ist übernommen.",
      wrongFile: "Diese Datei ist keine Sicherung von Lingua.",
      legal: "Datenschutz und Quellen",
      requestNeedsAccount: "Themen wünschen geht mit einem Konto. Neue Wörter kommen auch ohne Konto regelmäßig dazu.",
      requestText:
        "Beschreib in ein paar Sätzen, in welcher Lage du die Sprache brauchst. Daraus entstehen Themen für alle, die hier lernen, mit den dringendsten Wörtern zuerst. Bitte keine Namen und nichts Persönliches.",
      requestTitle: "Thema wünschen",
      requestQuestion: "Wofür brauchst du die Sprache?",
      requestSent: "Danke! Dein Wunsch wurde abgeschickt.",
      requestRest: "Du musst nichts weiter tun.",
      requestWait: "Sobald die Wörter fertig sind, stehen sie vorn auf deiner Startseite.",
      requestError: "Das Formular lässt sich gerade nicht laden.",
      foreignQuestion: "Auf diesem Gerät liegt Fortschritt, der nicht aus diesem Konto kommt. Gehört er dir?",
      foreignYes: "Ja, dazunehmen",
      foreignNo: "Nein, getrennt lassen",
      foreignText: "Getrennt bleibt er auf diesem Gerät und ist nach dem Abmelden wieder da.",
      show: "Passwort anzeigen",
      forgotten: "Achte auch auf Akzente und Umlaute im Namen. Ein vergessenes Passwort lässt sich nicht zurücksetzen. Leg dann ein neues Konto an. Der Fortschritt auf diesem Gerät kommt mit.",
      fileSaved: "Die Datei ist gespeichert.",
      accountCreated: "Dein Konto ist angelegt. Dein Fortschritt ist gesichert.",
      resultWords: n => `${n} ${plural("de")(n, "neues Wort", "neue Wörter")}`,
      resultTopics: n => `${n} ${plural("de")(n, "neues Thema", "neue Themen")}`,
      resultNew: "neu",
      resultFront: "Jetzt vorn auf deiner Startseite:",
      resultNothing: "Alle Wörter dafür gab es hier schon.",
      resultShow: "Ansehen",
      requestRefused: "Aus deinem Wunsch ließ sich kein Thema machen. Beschreib ihn gern noch einmal anders.",
      requestReady: "Dein Wunsch ist da.",
      requestRunning: "Dein letzter Wunsch ist noch in Arbeit.",
    },
    en: {
      account: "Account",
      logIn: "Log in",
      fresh: "Create account",
      purpose:
        "With an account your progress is saved for good and available on every device. You can also request words. You need an invitation code for this.",
      name: "Username",
      rememberIt: "Remember your password well. It can't be reset.",
      password: "Password",
      passwordNew: "Your own password, at least 8 characters",
      code: "Invitation code",
      haveAccount: "I already have an account",
      noAccountYet: "I have an invitation code",
      codeMissing: "This account still needs the invitation code.",
      next: "Continue",
      moment: "One moment …",
      signedIn: "Your progress is saved in your account.",
      pending: "Not everything is saved yet. That happens as soon as you are online again.",
      logOut: "Log out",
      loggedOut: "Logged out. Your progress is in your account.",
      saveFailed: "Not everything could be saved in your account just now. It is all on this device, and the next try comes by itself.",
      saveFirst: "You are offline right now. Your progress has to be saved before you log out.",
      erase: "Delete account",
      deleteQuestion: "Your account and the progress saved in it will be deleted for good. The progress on this device stays. Enter your password to confirm.",
      deleteYes: "Delete for good",
      keep: "Keep",
      accountDeleted: "Your account is deleted.",
      loggedIn: "Logged in. Your progress is saved.",
      error: {
        password: "The password is wrong.",
        credentials: "Username or password is wrong.",
        code: "The invitation code is wrong.",
        taken: "This username is already taken.",
        name: "The username needs 2 to 15 letters or digits, without spaces.",
        weak: "The password needs at least 8 characters.",
        tooOften: "Too many attempts. Please wait a few minutes.",
        network: "No connection. Please try again in a moment.",
        otherwise: "That didn't work. Please try again.",
      },
      backup: "Backup",
      backupText: "Without an account your progress is only on this device. A file keeps it safe, also for a new phone.",
      onlyHere: "Your progress is only on this device. If you clear your browser data, it's gone.",
      hide: "Hide",
      store: "Save file",
      openFile: "Open file",
      loaded: "The backup has been restored.",
      wrongFile: "This file is not a Lingua backup.",
      legal: "Privacy and sources",
      requestNeedsAccount: "You can request topics with an account. New words are added regularly even without one.",
      requestText:
        "Describe in a few sentences the situation you need the language for. It will be turned into topics for everyone who learns here, with the most urgent words first. Please don't include names or anything personal.",
      requestTitle: "Request a topic",
      requestQuestion: "What do you need the language for?",
      requestSent: "Thank you! Your request has been sent.",
      requestRest: "There is nothing else you need to do.",
      requestWait: "As soon as the words are ready, they will be at the front of your start page.",
      requestError: "The form can't be loaded right now.",
      foreignQuestion: "There is progress on this device that doesn't come from this account. Is it yours?",
      foreignYes: "Yes, add it",
      foreignNo: "No, keep it separate",
      foreignText: "Kept separate, it stays on this device and is back after you log out.",
      show: "Show password",
      forgotten: "Check the accents in the name, too. A forgotten password can't be reset. Create a new account in that case. The progress on this device comes with you.",
      fileSaved: "The file is saved.",
      accountCreated: "Your account is ready. Your progress is saved.",
      resultWords: n => `${n} ${plural("en")(n, "new word", "new words")}`,
      resultTopics: n => `${n} ${plural("en")(n, "new topic", "new topics")}`,
      resultNew: "new",
      resultFront: "Now at the front of your start page:",
      resultNothing: "All the words for it were already here.",
      resultShow: "View",
      requestRefused: "Your request couldn't be turned into a topic. Feel free to describe it differently.",
      requestReady: "Your request is here.",
      requestRunning: "Your last request is still in progress.",
    },
    es: {
      account: "Cuenta",
      logIn: "Iniciar sesión",
      fresh: "Crear cuenta",
      purpose:
        "Con una cuenta, tu progreso queda guardado para siempre y disponible en todos tus dispositivos. También puedes pedir palabras. Para ello necesitas un código de invitación.",
      name: "Nombre de usuario",
      rememberIt: "Recuerda bien tu contraseña. No se puede restablecer.",
      password: "Contraseña",
      passwordNew: "Tu propia contraseña, mínimo 8 caracteres",
      code: "Código de invitación",
      haveAccount: "Ya tengo una cuenta",
      noAccountYet: "Tengo un código de invitación",
      codeMissing: "A esta cuenta aún le falta el código de invitación.",
      next: "Continuar",
      moment: "Un momento …",
      signedIn: "Tu progreso se guarda en tu cuenta.",
      pending: "Aún no está todo guardado. Se guardará en cuanto vuelvas a tener conexión.",
      logOut: "Cerrar sesión",
      loggedOut: "Sesión cerrada. Tu progreso está en tu cuenta.",
      saveFailed: "No se ha podido guardar todo en tu cuenta. En este dispositivo está todo y se volverá a intentar automáticamente.",
      saveFirst: "Ahora no tienes conexión. Antes de cerrar sesión hay que guardar tu progreso.",
      erase: "Eliminar cuenta",
      deleteQuestion:
        "Tu cuenta y el progreso guardado en ella se eliminarán definitivamente. El progreso en este dispositivo se conserva. Escribe tu contraseña para confirmarlo.",
      deleteYes: "Eliminar definitivamente",
      keep: "Conservar",
      accountDeleted: "Tu cuenta se ha eliminado.",
      loggedIn: "Sesión iniciada. Tu progreso está guardado.",
      error: {
        password: "La contraseña no es correcta.",
        credentials: "El nombre de usuario o la contraseña no son correctos.",
        code: "El código de invitación no es correcto.",
        taken: "Este nombre de usuario ya existe.",
        name: "El nombre de usuario necesita entre 2 y 15 letras o cifras, sin espacios.",
        weak: "La contraseña necesita al menos 8 caracteres.",
        tooOften: "Demasiados intentos. Espera unos minutos.",
        network: "Sin conexión. Inténtalo de nuevo en un momento.",
        otherwise: "No ha funcionado. Inténtalo de nuevo.",
      },
      backup: "Copia de seguridad",
      backupText: "Sin cuenta, tu progreso solo está en este dispositivo. Un archivo lo conserva, también para un teléfono nuevo.",
      onlyHere: "Tu progreso solo está en este dispositivo. Si borras los datos del navegador, se pierde.",
      hide: "Ocultar",
      store: "Guardar archivo",
      openFile: "Abrir archivo",
      loaded: "La copia se ha restaurado.",
      wrongFile: "Este archivo no es una copia de seguridad de esta página.",
      legal: "Privacidad y fuentes",
      requestNeedsAccount: "Con una cuenta puedes pedir temas. También sin cuenta se añaden palabras nuevas con regularidad.",
      requestText:
        "Describe en unas frases en qué situación necesitas el idioma. A partir de ahí se crean temas para todos los que aprenden aquí, con las palabras más urgentes primero. Por favor, sin nombres ni datos personales.",
      requestTitle: "Pedir un tema",
      requestQuestion: "¿Para qué necesitas el idioma?",
      requestSent: "¡Gracias! Tu petición se ha enviado.",
      requestRest: "No tienes que hacer nada más.",
      requestWait: "En cuanto las palabras estén listas, aparecerán al principio de tu página de inicio.",
      requestError: "Ahora no se puede cargar el formulario.",
      foreignQuestion: "En este dispositivo hay un progreso que no viene de esta cuenta. ¿Es tuyo?",
      foreignYes: "Sí, añadirlo",
      foreignNo: "No, dejarlo aparte",
      foreignText: "Si lo dejas aparte, se queda en este dispositivo y vuelve al cerrar sesión.",
      show: "Mostrar contraseña",
      forgotten: "Fíjate también en las tildes del nombre. Una contraseña olvidada no se puede restablecer. En ese caso, crea una cuenta nueva. El progreso de este dispositivo se conserva.",
      fileSaved: "El archivo se ha guardado.",
      accountCreated: "Tu cuenta está lista. Tu progreso está guardado.",
      resultWords: n => `${n} ${plural("es")(n, "palabra nueva", "palabras nuevas")}`,
      resultTopics: n => `${n} ${plural("es")(n, "tema nuevo", "temas nuevos")}`,
      resultNew: "nuevo",
      resultFront: "Ahora al principio de tu página de inicio:",
      resultNothing: "Todas las palabras necesarias ya estaban aquí.",
      resultShow: "Ver",
      requestRefused: "No se ha podido convertir tu petición en un tema. Prueba a describirla de otra forma.",
      requestReady: "Tu petición está lista.",
      requestRunning: "Tu última petición todavía está en marcha.",
    },
    ru: {
      account: "Аккаунт",
      logIn: "Войти",
      fresh: "Создать аккаунт",
      purpose: "С аккаунтом твой прогресс надёжно сохранён и доступен на любом устройстве. Ещё можно запрашивать новые слова. Для этого нужен код приглашения.",
      name: "Имя пользователя",
      rememberIt: "Хорошо запомни пароль. Восстановить его нельзя.",
      password: "Пароль",
      passwordNew: "Свой пароль, не менее 8 символов",
      code: "Код приглашения",
      haveAccount: "У меня уже есть аккаунт",
      noAccountYet: "У меня есть код приглашения",
      codeMissing: "Для этого аккаунта ещё нужен код приглашения.",
      next: "Продолжить",
      moment: "Минутку …",
      signedIn: "Твой прогресс сохраняется в аккаунте.",
      pending: "Пока сохранено не всё. Это произойдёт, как только появится связь.",
      logOut: "Выйти",
      loggedOut: "Выход выполнен. Твой прогресс хранится в аккаунте.",
      saveFailed: "Не всё удалось сохранить в аккаунте. На этом устройстве всё есть, следующая попытка будет автоматически.",
      saveFirst: "Сейчас нет связи. Перед выходом нужно сохранить прогресс.",
      erase: "Удалить аккаунт",
      deleteQuestion: "Аккаунт и сохранённый в нём прогресс будут удалены навсегда. На этом устройстве прогресс останется. Для подтверждения введи пароль.",
      deleteYes: "Удалить навсегда",
      keep: "Оставить",
      accountDeleted: "Твой аккаунт удалён.",
      loggedIn: "Вход выполнен. Твой прогресс сохранён.",
      error: {
        password: "Неверный пароль.",
        credentials: "Неверное имя пользователя или пароль.",
        code: "Неверный код приглашения.",
        taken: "Такое имя пользователя уже занято.",
        name: "В имени пользователя должно быть от 2 до 15 букв или цифр, без пробелов.",
        weak: "В пароле должно быть не менее 8 символов.",
        tooOften: "Слишком много попыток. Подожди несколько минут.",
        network: "Нет связи. Попробуй ещё раз чуть позже.",
        otherwise: "Не получилось. Попробуй ещё раз.",
      },
      backup: "Резервная копия",
      backupText: "Без аккаунта прогресс хранится только на этом устройстве. Файл сохранит его, в том числе для нового телефона.",
      onlyHere: "Твой прогресс хранится только на этом устройстве. Если удалить данные браузера, он пропадёт.",
      hide: "Скрыть",
      store: "Сохранить файл",
      openFile: "Открыть файл",
      loaded: "Копия восстановлена.",
      wrongFile: "Этот файл не является резервной копией этого сайта.",
      legal: "Приватность и источники",
      requestNeedsAccount: "Запрашивать темы можно с аккаунтом. Новые слова регулярно появляются и без него.",
      requestText:
        "Опиши в нескольких предложениях, в какой ситуации тебе нужен язык. По этому описанию составляются темы для всех, кто здесь учится: сначала самые нужные слова. Пожалуйста, без имён и личных данных.",
      requestTitle: "Запрос темы",
      requestQuestion: "Для чего тебе нужен язык?",
      requestSent: "Спасибо! Твой запрос отправлен.",
      requestRest: "Больше ничего делать не нужно.",
      requestWait: "Как только слова будут готовы, они появятся в начале твоей главной страницы.",
      requestError: "Сейчас форма не загружается.",
      foreignQuestion: "На этом устройстве есть прогресс не из этого аккаунта. Он твой?",
      foreignYes: "Да, добавить",
      foreignNo: "Нет, хранить отдельно",
      foreignText: "Отдельный прогресс останется на этом устройстве и вернётся после выхода.",
      show: "Показать пароль",
      forgotten: "Проверь также буквы ё и й в имени. Забытый пароль нельзя восстановить. В этом случае создай новый аккаунт. Прогресс на этом устройстве сохранится.",
      fileSaved: "Файл сохранён.",
      accountCreated: "Аккаунт создан. Твой прогресс сохранён.",
      resultWords: n => `${n} ${plural("ru")(n, "новое слово", "новых слова", "новых слов")}`,
      resultTopics: n => `${n} ${plural("ru")(n, "новая тема", "новые темы", "новых тем")}`,
      resultNew: "новая",
      resultFront: "Теперь в начале твоей главной страницы:",
      resultNothing: "Все нужные слова здесь уже были.",
      resultShow: "Посмотреть",
      requestRefused: "Из твоего запроса не получилось сделать тему. Попробуй описать его иначе.",
      requestReady: "Твой запрос готов.",
      requestRunning: "Твой последний запрос ещё в работе.",
    },
    fr: {
      account: "Compte",
      logIn: "Se connecter",
      fresh: "Créer un compte",
      purpose:
        "Avec un compte, ta progression est enregistrée durablement et disponible sur tous tes appareils. Tu peux aussi demander des mots. Pour cela, il te faut un code d'invitation.",
      name: "Nom d'utilisateur",
      rememberIt: "Retiens bien ton mot de passe. Il ne peut pas être réinitialisé.",
      password: "Mot de passe",
      passwordNew: "Ton propre mot de passe, au moins 8 caractères",
      code: "Code d'invitation",
      haveAccount: "J'ai déjà un compte",
      noAccountYet: "J'ai un code d'invitation",
      codeMissing: "Il manque encore le code d'invitation pour ce compte.",
      next: "Continuer",
      moment: "Un instant …",
      signedIn: "Ta progression est enregistrée dans ton compte.",
      pending: "Tout n'est pas encore enregistré. Ce sera fait dès que tu seras de nouveau en ligne.",
      logOut: "Se déconnecter",
      loggedOut: "Déconnexion réussie. Ta progression est dans ton compte.",
      saveFailed: "Tout n'a pas pu être enregistré dans ton compte. Tout est sur cet appareil, et un nouvel essai se fera tout seul.",
      saveFirst: "Tu es hors ligne. Ta progression doit être enregistrée avant la déconnexion.",
      erase: "Supprimer le compte",
      deleteQuestion:
        "Ton compte et la progression enregistrée seront supprimés définitivement. La progression sur cet appareil est conservée. Saisis ton mot de passe pour confirmer.",
      deleteYes: "Supprimer définitivement",
      keep: "Garder",
      accountDeleted: "Ton compte est supprimé.",
      loggedIn: "Connexion réussie. Ta progression est enregistrée.",
      error: {
        password: "Le mot de passe est incorrect.",
        credentials: "Le nom d'utilisateur ou le mot de passe est incorrect.",
        code: "Le code d'invitation est incorrect.",
        taken: "Ce nom d'utilisateur existe déjà.",
        name: "Le nom d'utilisateur doit avoir de 2 à 15 lettres ou chiffres, sans espaces.",
        weak: "Le mot de passe doit avoir au moins 8 caractères.",
        tooOften: "Trop d'essais. Attends quelques minutes.",
        network: "Pas de connexion. Réessaie dans un instant.",
        otherwise: "Ça n'a pas marché. Réessaie.",
      },
      backup: "Sauvegarde",
      backupText: "Sans compte, ta progression n'est que sur cet appareil. Un fichier la conserve, aussi pour un nouveau téléphone.",
      onlyHere: "Ta progression n'est que sur cet appareil. Si tu effaces les données du navigateur, elle est perdue.",
      hide: "Masquer",
      store: "Enregistrer",
      openFile: "Ouvrir",
      loaded: "La sauvegarde est restaurée.",
      wrongFile: "Ce fichier n'est pas une sauvegarde de ce site.",
      legal: "Confidentialité et sources",
      requestNeedsAccount: "Avec un compte, tu peux demander des thèmes. De nouveaux mots arrivent aussi régulièrement sans compte.",
      requestText:
        "Décris en quelques phrases dans quelle situation tu as besoin de la langue. À partir de ta description, des thèmes sont créés pour tous ceux qui apprennent ici, avec les mots les plus urgents d'abord. Pas de noms ni d'informations personnelles, s'il te plaît.",
      requestTitle: "Demander un thème",
      requestQuestion: "Pour quoi as-tu besoin de la langue ?",
      requestSent: "Merci ! Ta demande a été envoyée.",
      requestRest: "Tu n'as rien d'autre à faire.",
      requestWait: "Dès que les mots seront prêts, ils apparaîtront au début de ta page d'accueil.",
      requestError: "Le formulaire ne se charge pas pour le moment.",
      foreignQuestion: "Il y a sur cet appareil une progression qui ne vient pas de ce compte. Est-ce la tienne ?",
      foreignYes: "Oui, l'ajouter",
      foreignNo: "Non, la garder à part",
      foreignText: "Gardée à part, elle reste sur cet appareil et revient après la déconnexion.",
      show: "Afficher le mot de passe",
      forgotten: "Vérifie aussi les accents du nom. Un mot de passe oublié ne peut pas être réinitialisé. Dans ce cas, crée un nouveau compte. La progression sur cet appareil te suivra.",
      fileSaved: "Le fichier est enregistré.",
      accountCreated: "Ton compte est prêt. Ta progression est enregistrée.",
      resultWords: n => `${n} ${plural("fr")(n, "nouveau mot", "nouveaux mots")}`,
      resultTopics: n => `${n} ${plural("fr")(n, "nouveau thème", "nouveaux thèmes")}`,
      resultNew: "nouveau",
      resultFront: "Maintenant au début de ta page d'accueil :",
      resultNothing: "Tous les mots nécessaires étaient déjà là.",
      resultShow: "Voir",
      requestRefused: "Ta demande n'a pas pu devenir un thème. N'hésite pas à la décrire autrement.",
      requestReady: "Ta demande est prête.",
      requestRunning: "Ta dernière demande est encore en cours.",
    },
    it: {
      account: "Account",
      logIn: "Accedi",
      fresh: "Crea un account",
      purpose:
        "Con un account i tuoi progressi sono salvati in modo permanente e disponibili su ogni dispositivo. Inoltre puoi chiedere parole. Per questo ti serve un codice d'invito.",
      name: "Nome utente",
      rememberIt: "Ricorda bene la password. Non si può reimpostare.",
      password: "Password",
      passwordNew: "Una tua password, almeno 8 caratteri",
      code: "Codice d'invito",
      haveAccount: "Ho già un account",
      noAccountYet: "Ho un codice d'invito",
      codeMissing: "A questo account manca ancora il codice d'invito.",
      next: "Avanti",
      moment: "Un momento …",
      signedIn: "I tuoi progressi vengono salvati nel tuo account.",
      pending: "Non è ancora tutto salvato. Succederà appena sarai di nuovo online.",
      logOut: "Esci",
      loggedOut: "Sei uscito dall'account. I tuoi progressi sono al sicuro lì.",
      saveFailed: "Non è stato possibile salvare tutto nel tuo account. Su questo dispositivo c'è tutto e il prossimo tentativo parte da solo.",
      saveFirst: "Al momento sei offline. Prima di uscire bisogna salvare i progressi.",
      erase: "Elimina account",
      deleteQuestion:
        "Il tuo account e i progressi salvati verranno eliminati definitivamente. I progressi su questo dispositivo restano. Inserisci la password per confermare.",
      deleteYes: "Elimina definitivamente",
      keep: "Mantieni",
      accountDeleted: "Il tuo account è stato eliminato.",
      loggedIn: "Accesso effettuato. I tuoi progressi sono salvati.",
      error: {
        password: "La password non è corretta.",
        credentials: "Nome utente o password non corretti.",
        code: "Il codice d'invito non è corretto.",
        taken: "Questo nome utente esiste già.",
        name: "Il nome utente deve avere da 2 a 15 lettere o cifre, senza spazi.",
        weak: "La password deve avere almeno 8 caratteri.",
        tooOften: "Troppi tentativi. Aspetta qualche minuto.",
        network: "Nessuna connessione. Riprova tra un momento.",
        otherwise: "Non ha funzionato. Riprova.",
      },
      backup: "Copia di sicurezza",
      backupText: "Senza account i tuoi progressi sono solo su questo dispositivo. Un file li conserva, anche per un nuovo telefono.",
      onlyHere: "I tuoi progressi sono solo su questo dispositivo. Se cancelli i dati del browser, vanno persi.",
      hide: "Nascondi",
      store: "Salva file",
      openFile: "Apri file",
      loaded: "La copia è stata ripristinata.",
      wrongFile: "Questo file non è una copia di sicurezza di questo sito.",
      legal: "Privacy e fonti",
      requestNeedsAccount: "Con un account puoi chiedere argomenti. Nuove parole arrivano regolarmente anche senza account.",
      requestText:
        "Descrivi in poche frasi in quale situazione ti serve la lingua. Dalla tua descrizione nascono argomenti per tutti quelli che imparano qui, con le parole più urgenti per prime. Per favore, niente nomi né dati personali.",
      requestTitle: "Richiedi un argomento",
      requestQuestion: "Per cosa ti serve la lingua?",
      requestSent: "Grazie! La tua richiesta è stata inviata.",
      requestRest: "Non devi fare altro.",
      requestWait: "Appena le parole saranno pronte, le troverai all'inizio della tua pagina iniziale.",
      requestError: "Al momento non è possibile caricare il modulo.",
      foreignQuestion: "Su questo dispositivo ci sono progressi che non vengono da questo account. Sono tuoi?",
      foreignYes: "Sì, aggiungili",
      foreignNo: "No, tienili separati",
      foreignText: "Se li tieni separati, restano su questo dispositivo e tornano dopo l'uscita.",
      show: "Mostra password",
      forgotten: "Controlla anche gli accenti nel nome. Una password dimenticata non si può reimpostare. In quel caso crea un nuovo account. I progressi su questo dispositivo ti seguiranno.",
      fileSaved: "Il file è salvato.",
      accountCreated: "Il tuo account è pronto. I tuoi progressi sono salvati.",
      resultWords: n => `${n} ${plural("it")(n, "parola nuova", "parole nuove")}`,
      resultTopics: n => `${n} ${plural("it")(n, "argomento nuovo", "argomenti nuovi")}`,
      resultNew: "nuovo",
      resultFront: "Ora all'inizio della tua pagina iniziale:",
      resultNothing: "Tutte le parole necessarie c'erano già.",
      resultShow: "Vedi",
      requestRefused: "Dalla tua richiesta non è stato possibile ricavare un argomento. Prova a descriverla in un altro modo.",
      requestReady: "La tua richiesta è pronta.",
      requestRunning: "La tua ultima richiesta è ancora in lavorazione.",
    },
  };

  const { FORMAT, isNewer, repair, withoutProgress, combine, combineAtLogin, combineCards, difference, sanitize, copy, equal } = window.STORAGE;

  window.ACCOUNT = A => {
    const { S, esc, header, choices, ICONS } = A,
      X = () => ACCOUNT_TEXTS[A.siteLanguage()],
      languageNames = Object.keys(ACCOUNT_TEXTS);
    let fb = null,
      user = null,
      remote = null,
      kind = "logIn",
      error = "",
      running = false,
      formUrl = null,
      invitation = null,
      timer = 0,
      sending = null,
      waiting = false,
      justCreated = false,
      wish = null, // the request page, if someone logs in from there
      known = null; // who is logged in on this device, also while the account can't be reached
    const session = (() => {
      try {
        return JSON.parse(localStorage.getItem(SESSION_KEY)) || {};
      } catch {
        return {};
      }
    })();
    const unsaved = new Set(session.unsaved || []);
    const remember = () => {
      try {
        localStorage.setItem(
          SESSION_KEY,
          JSON.stringify({ active: !waiting && !!(user || session.active), unsaved: [...unsaved], cards: session.cards, foreign: session.foreign, guest: session.guest, hold: session.hold, uid: session.uid }),
        );
      } catch {}
    };
    // Firebase wants an email address. The username becomes one under example.com, which belongs to nobody and receives no mail.
    const USERNAME = /^[\p{Ll}\p{Nd}_-]{2,15}$/u,
      clean = n => n.normalize("NFC").trim().toLowerCase();
    const address = n => {
      n = clean(n);
      if (!USERNAME.test(n) || [...n].some(c => c.codePointAt(0) > 0xfff)) throw { code: "name" };
      return n.replace(/[^a-z0-9]/g, c => "_" + c.charCodeAt(0).toString(16).padStart(3, "0")) + "@example.com";
    };
    const name = u => u.email.split("@")[0].replace(/_([0-9a-f]{3})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
    const signedIn = () => !waiting && !!(user || session.active); // "user" only once the account has been reached
    const docsPath = () => `progress/${user.uid}/docs`;

    /* ---------- Connection ---------- */
    let load = null;
    const firebase = () =>
      (load ??= new Promise((yes, no) => {
        const s = document.createElement("script");
        s.src = "firebase.js";
        s.onload = () => {
          fb = window.FIREBASE.start(CONFIG.firebase, CONFIG.emulator);
          yes(fb);
        };
        s.onerror = () => {
          load = null;
          s.remove();
          no({ code: "network" });
        };
        document.head.append(s);
      }));
    // Other tabs of this browser share the storage and the login. "hold": nothing goes to the account before this time, see hold()
    const stored = () => {
      try {
        return JSON.parse(localStorage.getItem(SESSION_KEY)) || {};
      } catch {
        return {};
      }
    };
    // Is it still the same person? If someone has logged in or out in another tab, nothing here may be mixed with their progress
    const samePerson = () => {
      const now = stored(),
        out = now.active === false && !!session.active && !waiting;
      if (!out && (!now.uid || !session.uid || now.uid === session.uid)) return true;
      follow(now);
      return false;
    };
    const held = () => Math.min(1e4, Math.max(0, (stored().hold || 0) - Date.now()));
    let syncing = null,
      dueAt = 0, // when "timer" runs
      arrived = false, // the progress brought along at login has reached the account
      repeats = 0, // full syncs in a row because another device was writing at the same time
      failures = 0,
      deleting = false,
      newerThere = false; // the account holds a newer format: this version only reads
    // Fetch, merge, write back the differences. "syncing" ends before the writing starts: send() may ask for another full sync
    async function sync() {
      const merged = await (syncing ??= merge().finally(() => {
        syncing = null;
      }));
      if (!merged) return;
      await send();
      A.redraw();
    }
    async function merge() {
      if (waiting || !user || deleting) return;
      if (A.S.outdated) throw { code: "outdated" };
      if (held()) return later(held());
      const there = repair(await fb.all(docsPath()));
      if (!user || waiting || !samePerson()) return;
      if (held()) return later(held());
      A.readStore(); // another tab may have saved something in the meantime
      if (A.S.outdated || (newerThere = isNewer(there))) {
        A.outdated();
        throw { code: "outdated" };
      } // don't overwrite what this version doesn't understand
      // If progress was reset on one side in the meantime, the older progress of the other side no longer counts.
      // Someone who has just logged in brings their own progress along regardless.
      let local = S.docs,
        present = there;
      const guest = session.guest && !arrived,
        fresh = {};
      if (guest) {
        local = { ...local };
        delete local.reset;
      } else {
        const a = local.reset?.at || {},
          b = there.reset?.at || {};
        for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
          const x = a[k] || 0,
            y = b[k] || 0,
            p = k === "all" ? "" : k;
          if (y > x) local = withoutProgress(local, p, y);
          else if (x > y) present = withoutProgress(present, p, x);
        }
      }
      for (const id of new Set([...Object.keys(local), ...Object.keys(present)])) {
        const d = guest
          ? combineAtLogin(id, local[id], present[id], A.deviceId())
          : id === "cards" && unsaved.has(id)
            ? combineCards(local[id], present[id], session.cards)
            : combine(id, local[id], present[id], unsaved.has(id), A.deviceId());
        if (d) fresh[id] = copy(d);
      }
      for (const id in there) if (!fresh[id]) unsaved.add(id);
      remote = there;
      session.cards = there.cards?.topics; // the topic cards as the account has them, see combineCards
      S.docs = fresh;
      arrived = true; // from now on the progress here belongs to the account
      if (A.writeStore()) delete session.guest;
      for (const id in S.docs) if (!equal(S.docs[id], there[id])) unsaved.add(id);
      remember();
      return true;
    }
    const later = (ms = 5000) => {
      if (timer && dueAt <= Date.now() + ms) return;
      clearTimeout(timer);
      dueAt = Date.now() + ms;
      timer = setTimeout(send, ms);
    };
    const send = () =>
      (sending ??= (async () => {
        await null; // with an empty list "sending" would otherwise be cleared before it is set
        clearTimeout(timer);
        timer = 0;
        let failed = null,
          handedOn = false; // a full sync takes over, with a send() of its own
        try {
          if (!user || waiting || deleting || A.S.outdated || newerThere || !samePerson()) return false;
          if (held()) {
            later(held());
            return false;
          }
          const everything = async () => {
            handedOn = true;
            remote = null;
            sending = null;
            await sync();
            return !!user && !!remote && !unsaved.size;
          };
          if (!remote) return await everything();
          for (const id of [...unsaved]) {
            const path = `${docsPath()}/${id}`;
            try {
              const there = await fb.read(path);
              if (!user || !remote || !samePerson()) return false;
              // Another device has written since: fetch and merge everything first
              if (!equal(there ?? undefined, remote[id]) && repeats < 3) {
                repeats++;
                return await everything();
              }
              if (held()) return false;
              const d = S.docs[id] ? copy(S.docs[id]) : null;
              if (d) {
                if (!equal(d, there ?? undefined)) await fb.write(path, difference(d, remote[id], fb.REMOVED)); // against what was merged, never against what is unknown here
              } else if (there) await fb.remove(path);
              if (!user || !remote) return false;
              if (d) remote[id] = d;
              else delete remote[id];
              if (id === "cards") session.cards = d?.topics;
              if (equal(S.docs[id], d ?? undefined)) unsaved.delete(id);
            } catch (e) {
              failed = e; // go on with the others, unless the account can't be reached at all
              if (navigator.onLine === false || /unavailable|network|deadline/.test(e?.code || "")) break;
            }
          }
          if (!failed) repeats = 0;
          remember();
          if (!unsaved.size && [X().saveFirst, X().saveFailed].includes(error)) error = "";
          return !unsaved.size;
        } catch (e) {
          failed = e;
          return false;
        } finally {
          sending = null;
          if (handedOn && !failed) return;
          failures = failed ? failures + 1 : 0;
          if (failed?.code === "permission-denied" && user && !(await isMember(user).catch(() => true))) ended();
          else if (failed && user && failed.code !== "outdated") later(Math.min(18e5, 15e3 * 2 ** failures)); // try again by itself, less and less often
          if (A.view() === "account") A.show();
        }
      })());
    // The login on this device is over without anyone logging out: account deleted, removed or forgotten by the browser. All progress stays here.
    function ended() {
      user = known = remote = null;
      session.active = false;
      session.foreign = 1;
      delete session.uid;
      delete session.guest;
      unsaved.clear();
      const parked = keptApart();
      S.docs = joined(S.docs, parked);
      remember();
      if (A.writeStore() && Object.keys(parked).length) localStorage.removeItem(GUEST_KEY);
    }
    // "Undo" is on offer: until it is gone, the account must not hear of the change
    function hold(ms) {
      if (!signedIn()) return;
      session.hold = Date.now() + ms;
      remember();
    }
    function release() {
      if (!signedIn()) return;
      delete session.hold;
      remote = null; // compare everything anew
      for (const id of unsaved) if (!S.docs[id]) unsaved.delete(id);
      remember();
      later();
    }
    // Another tab has saved: what the account doesn't have yet is still to be sent
    function takenOver() {
      if (user && remote) for (const id in S.docs) if (!equal(S.docs[id], remote[id])) unsaved.add(id);
    }
    // Another tab has logged in or out
    addEventListener("storage", e => {
      if (e.key !== SESSION_KEY || waiting) return;
      follow(stored());
    });
    function follow(now) {
      const other = !!now.uid && !!session.uid && now.uid !== session.uid;
      for (const k of ["foreign", "guest", "hold", "uid"]) now[k] ? (session[k] = now[k]) : delete session[k];
      if (!!now.active === !!session.active && !(other && now.active)) return;
      session.active = !!now.active;
      if (other || !session.active) {
        user = known = remote = null;
        unsaved.clear();
        A.readStore();
      }
      if (session.active) return void begin();
      if (["account", "settings", "request"].includes(A.view())) A.show();
    }
    // Progress that doesn't come from this account isn't added without asking. Someone who skips the question is not logged in
    function cancelLogin() {
      waiting = false;
      user = null;
      remote = null;
      session.active = false;
      delete session.guest;
      known = null;
      kind = "logIn";
      delete session.uid;
      remember();
      fb.logOut().catch(() => {});
    }
    function changed(id) {
      if (waiting) cancelLogin();
      else samePerson();
      if (!user && !session.active) return;
      unsaved.add(id);
      remember();
      if (user) later();
    }
    const isMember = async u => !!(await fb.read(`members/${u.uid}`));
    async function checkMember(u) {
      // logged in and invited?
      if (!(await isMember(u))) return false;
      user = known = u;
      remote = null;
      session.active = true;
      session.uid = u.uid;
      remember();
      return true;
    }
    async function begin() {
      try {
        await restore();
      } finally {
        collectRequests();
        lookAgain();
      }
    }
    async function restore() {
      if (!CONFIG.firebase || !session.active) return;
      try {
        await firebase();
        let u = await fb.ready();
        const expected = () => !!u && (!session.uid || u.uid === session.uid);
        for (let i = 0; !expected() && i < (u ? 8 : 1); i++) {
          await new Promise(r => setTimeout(r, 1000)); // a login in another tab takes a moment to arrive here
          u = fb.user();
        }
        if (!session.active || user) return;
        const now = stored();
        if (now.uid && now.uid !== session.uid) return follow(now); // someone else has logged in in another tab
        if (!expected()) return document.hidden ? undefined : ended(); // a hidden tab may simply not have heard yet
        known = u;
        const member = await isMember(u).catch(e => {
          if (e?.code === "permission-denied") return false;
          throw e;
        });
        if (!session.active || waiting || user) return; // logged out in another tab in the meantime
        if (!member) return ended();
        user = u;
        remote = null;
        session.uid = u.uid;
        remember();
        await sync();
      } catch (e) {
        if (user && !remote && e?.code !== "outdated") {
          failures++;
          later(Math.min(18e5, 15e3 * 2 ** failures));
        }
      }
      if (["account", "request", "settings"].includes(A.view())) A.show();
    }
    let recent = Date.now();
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        if (unsaved.size) send();
      } else if (Date.now() - recent > 6e4 || (session.active && !user)) {
        recent = Date.now();
        if (user) sync().catch(() => {});
        else begin();
      }
    });
    addEventListener("online", () => (user ? send() : begin()));

    /* ---------- Views ---------- */
    // "Saved" only once everything here has been compared with the account
    const accountState = x => {
      const open = unsaved.size || (user && !remote);
      if (open && (!user || navigator.onLine === false)) return x.pending;
      if (open && (failures || newerThere)) return x.saveFailed;
      return user && !remote ? x.moment : x.signedIn;
    };
    const field = (id, type, name, extra = "") => {
      const i = `<input id="${id}" type="${type}" required ${extra}>`;
      return `<label for="${id}">${name}</label>${type === "password" ? `<span class="secret">${i}<button type="button" class="round" data-action="showPassword" aria-pressed="false" aria-label="${X().show}" title="${X().show}">${ICONS.eye}</button></span>` : i}`;
    };
    const ERROR_CODES = {
      "auth/invalid-credential": "credentials",
      "auth/wrong-password": "credentials",
      "auth/user-not-found": "credentials",
      "auth/invalid-login-credentials": "credentials",
      "auth/email-already-in-use": "taken",
      "auth/invalid-email": "name",
      name: "name",
      "auth/weak-password": "weak",
      "auth/too-many-requests": "tooOften",
      "auth/network-request-failed": "network",
      unavailable: "network",
      network: "network",
      code: "code",
      password: "password",
    };
    const errorText = e =>
      e?.code === "outdated" ? A.T().outdated : X().error[ERROR_CODES[e?.code] || (navigator.onLine === false ? "network" : "otherwise")];
    A.VIEWS.account = () => {
      const x = X(),
        footer = error ? `<p class="error" role="alert">${error}</p>` : "",
        iconButton = (t, action = "") =>
          `<button class="full wide"${action ? ` data-action="${action}"` : ` type="submit"`}${running ? " disabled" : ""}>${running ? x.moment : t}</button>`;
      let inner;
      if (waiting)
        inner = `<p>${x.foreignQuestion}</p><button class="full wide" data-action="foreign" data-id="1"${running ? " disabled" : ""}>${x.foreignYes}</button><button class="wide" data-action="foreign" data-id=""${running ? " disabled" : ""}>${x.foreignNo}</button><p class="quiet small">${x.foreignText}</p>${footer}`;
      else if (user && kind === "erase")
        inner = `<form id="accountForm" class="account"><p>${x.deleteQuestion}</p>${field("pw", "password", x.password, 'autocomplete="current-password"')}${footer}${iconButton(x.deleteYes)}</form><button class="text" data-action="accountMode" data-id="logIn">${x.keep}</button>`;
      else if (signedIn())
        inner = `${known ? `<p><strong>${esc(name(known))}</strong></p>` : ""}<p class="quiet" role="status">${accountState(x)}</p>${footer}<button class="wide" data-action="logOut"${running ? " disabled" : ""}>${running ? x.moment : x.logOut}</button>${user ? `<button class="text" data-action="accountMode" data-id="erase">${x.erase}</button>` : ""}`;
      else {
        const fresh = kind === "fresh",
          code = kind === "code";
        inner = `<p class="quiet">${code ? x.codeMissing : x.purpose}</p><form id="accountForm" class="account">
      ${fresh || code ? field("code", "text", x.code, `autocomplete="off" autocapitalize="none" spellcheck="false" value="${esc(invitation || "")}"`) : ""}
      ${code ? "" : field("name", "text", x.name, 'autocomplete="username" autocapitalize="none" spellcheck="false"') + field("pw", "password", fresh ? x.passwordNew : x.password, `autocomplete="${fresh ? "new" : "current"}-password"${fresh ? ' minlength="8"' : ""}`) + (fresh ? `<p class="quiet">${x.rememberIt}</p>` : "")}${footer}${error && error === x.error.credentials ? `<p class="quiet small">${x.forgotten}</p>` : ""}${iconButton(code ? x.next : fresh ? x.fresh : x.logIn)}</form>
      <button class="text" data-action="accountMode" data-id="${fresh || code ? "logIn" : "fresh"}">${fresh || code ? x.haveAccount : x.noAccountYet}</button>`;
      }
      return `${header(signedIn() ? x.account : kind === "fresh" ? x.fresh : x.logIn, A.hasDirection() && A.level() ? "settings" : "start")}<section class="sheet">${inner}</section>`;
    };
    // Input survives when the view is redrawn because of an error
    const show = () => {
      const previous = [...document.querySelectorAll("#accountForm input")].map(i => [i.id, i.value]);
      A.show();
      for (const [id, v] of previous) {
        const i = document.getElementById(id);
        if (i && v) i.value = v;
      }
    };
    async function perform(f) {
      if (running) return;
      running = true;
      error = "";
      show();
      try {
        await firebase();
        await f();
      } catch (e) {
        error = errorText(e);
      }
      running = false;
      if (A.view() === "account") show();
    }
    async function admit(u, code) {
      try {
        await fb.write(`members/${u.uid}`, { code });
      } catch (e) {
        throw e?.code === "permission-denied" ? { code: "code" } : e;
      }
    }
    async function done(fresh) {
      kind = "logIn";
      arrived = false;
      session.guest = 1; // stored: also counts if the page is closed before everything has arrived
      waiting = true;
      remember();
      try {
        justCreated = fresh;
        if (A.hasProgress(S.docs) && (session.foreign || fresh || A.hasProgress(await fb.all(docsPath())))) return;
      } catch (e) {
        cancelLogin();
        throw e;
      } // ask first, see ACTIONS.foreign
      await enter(fresh);
    }
    async function enter(fresh) {
      waiting = false;
      session.active = true;
      delete session.hold;
      newerThere = false;
      remember();
      await sync();
      delete session.foreign;
      remember();
      if (wish) newRequest(A.request.text, wish.from);
      else A.show({ name: "start" });
      wish = null;
      A.notify(fresh ? X().accountCreated : X().loggedIn);
    }
    // Progress on this device that someone kept apart from an account. It is only ever added to, never replaced
    const keptApart = () => {
      try {
        return JSON.parse(localStorage.getItem(GUEST_KEY)) || {};
      } catch {
        return {};
      }
    };
    const joined = (a, b) => Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].map(id => [id, combine(id, a[id], b[id], true)]));
    const deviceSettings = () => Object.fromEntries(["siteLanguage", "themeMode"].filter(k => S.docs[k]).map(k => [k, S.docs[k]]));
    document.addEventListener("submit", e => {
      if (e.target.id !== "accountForm") return;
      e.preventDefault();
      const w = id => document.getElementById(id)?.value ?? "",
        pw = w("pw"),
        code = w("code").trim();
      if (user)
        return perform(async () => {
          try {
            await fb.verify(pw);
          } catch (e) {
            throw ERROR_CODES[e?.code] === "credentials" ? { code: "password" } : e;
          }
          const { uid } = user;
          deleting = true; // nothing new goes there meanwhile
          try {
            await sending;
            for (const id of Object.keys(await fb.all(docsPath()))) await fb.remove(`${docsPath()}/${id}`);
            await fb.remove(`members/${uid}`);
            await fb.deleteAccount();
          } catch (e) {
            remote = null; // part of it may be gone: the next time everything is compared and sent again
            throw e;
          } finally {
            deleting = false;
          }
          ended();
          kind = "logIn";
          A.show({ name: "start" });
          A.notify(X().accountDeleted);
        });
      perform(async () => {
        if (kind === "fresh") {
          let user;
          try {
            ({ user } = await fb.signUp(address(w("name")), pw));
          } catch (e) {
            // The connection broke off the first time: the name is taken, but by the same person with the same password
            if (e?.code !== "auth/email-already-in-use") throw e;
            try {
              ({ user } = await fb.logIn(address(w("name")), pw));
            } catch {
              throw e;
            }
            if (await checkMember(user)) return done();
          }
          try {
            await admit(user, code);
          } catch (f) {
            try {
              await fb.deleteAccount();
            } catch {}
            throw f;
          }
          await checkMember(user);
          return done(true);
        }
        if (kind === "code") {
          const u = fb.user();
          if (!u) {
            kind = "logIn";
            return;
          }
          await admit(u, code);
          await checkMember(u);
          return done();
        }
        const { user } = await fb.logIn(address(w("name")), pw);
        if (await checkMember(user)) return done();
        kind = "code";
      });
    });
    Object.assign(A.ACTIONS, {
      account() {
        error = "";
        wish = A.currentView().name === "request" ? A.currentView() : null;
        if (kind !== "code") kind = "logIn";
        A.show({ name: "account" });
      },
      accountMode(b) {
        kind = b.dataset.id;
        error = "";
        A.show({ name: "account" });
      },
      logOut: () =>
        perform(async () => {
          if (!user) await restore();
          if (!user && !session.active) return;
          delete session.hold;
          remember();
          // The phone is only cleared if the account really has everything that is here
          const allThere = () => !!user && !!remote && Object.keys(S.docs).every(id => equal(S.docs[id], remote[id]));
          let safe = false;
          for (let i = 0; user && !safe && i < 3; i++) {
            remote = null;
            repeats = 0;
            try {
              await syncing;
              if (!remote) await sync();
            } catch (e) {
              if (e?.code === "outdated") throw e;
              break;
            }
            A.readStore();
            safe = allThere();
          }
          if (!user && !session.active) return;
          if (!safe) {
            error = navigator.onLine === false || !user ? X().saveFirst : X().saveFailed;
            return;
          }
          user = null;
          remote = null;
          session.active = false;
          delete session.guest;
          delete session.uid;
          known = null;
          unsaved.clear();
          remember();
          formUrl = null;
          const parked = keptApart();
          S.docs = { ...parked, ...deviceSettings() };
          A.deviceId(true);
          if (A.writeStore() && Object.keys(parked).length) localStorage.removeItem(GUEST_KEY);
          await fb.logOut().catch(() => {});
          A.show({ name: "start" });
          A.notify(X().loggedOut);
        }),
      legal() {
        A.show({ name: "legal" });
        loadLegal();
      },
      foreign: b =>
        perform(async () => {
          if (!user) return;
          A.readStore();
          if (A.S.outdated) throw { code: "outdated" };
          const before = S.docs,
            apart = localStorage.getItem(GUEST_KEY);
          if (!b.dataset.id) {
            try {
              localStorage.setItem(GUEST_KEY, JSON.stringify(joined(S.docs, keptApart())));
            } catch {
              throw { code: "otherwise" };
            }
            S.docs = deviceSettings();
            A.deviceId(true);
            A.writeStore();
          }
          try {
            await enter(justCreated);
          } catch (e) {
            if (!remote && b.dataset.id && e?.code !== "outdated") {
              // Answered, only the connection is missing: logged in, the rest follows by itself
              later();
              A.show({ name: "start" });
              return A.notify(X().saveFailed);
            }
            if (!remote) {
              waiting = true;
              remember();
              if (!b.dataset.id) {
                S.docs = before;
                A.writeStore();
                if (apart) localStorage.setItem(GUEST_KEY, apart);
                else localStorage.removeItem(GUEST_KEY);
              }
            }
            throw e;
          }
        }),
      newAccount() {
        wish = null;
        kind = "fresh";
        error = "";
        A.show({ name: "account" });
      },
      showPassword(b) {
        const i = b.previousElementSibling,
          active = i.type === "password";
        i.type = active ? "text" : "password";
        b.setAttribute("aria-pressed", active);
        b.innerHTML = active ? ICONS.eyeOff : ICONS.eye;
      },
      save() {
        const d = new Date(),
          a = document.createElement("a");
        a.href = URL.createObjectURL(
          new Blob([JSON.stringify({ type: "lingua", version: FORMAT, savedAt: Date.now(), docs: S.docs })], { type: "application/json" }),
        );
        a.download = `lingua-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}.json`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 6e4);
        A.notify(X().fileSaved);
      },
      load: () => document.getElementById("file").click(),
    });
    // Rarely needed files, loaded only when they are
    const loadScript = src =>
      new Promise((yes, no) => {
        const s = document.createElement("script");
        s.src = src;
        s.onload = yes;
        s.onerror = no;
        document.head.append(s);
      });
    async function fromTrialVersion(docs) {
      if (!window.LEGACY) await loadScript("legacy.js");
      return window.LEGACY(docs, A.wordNumber, A.listLength);
    }

    /* ---------- Privacy and sources: texts in legal.js ---------- */
    let legalMissing = false;
    async function loadLegal() {
      legalMissing = false;
      try {
        if (!window.LEGAL) await loadScript("legal.js");
      } catch {
        legalMissing = true;
      }
      if (A.view() === "legal") A.show();
    }
    A.VIEWS.legal = () => {
      const x = X(),
        texts = window.LEGAL?.[A.siteLanguage()];
      return `${header(x.legal, A.hasDirection() && A.level() ? "settings" : "start")}<section class="sheet legal">${texts ? texts.map(([title, text]) => `<h2>${title}</h2><p>${text}</p>`).join("") : `<p role="status">${legalMissing ? x.error.network : x.moment}</p>`}</section>`;
    };

    document.addEventListener("change", async e => {
      if (e.target.id !== "file" || !e.target.files[0]) return;
      try {
        const j = JSON.parse(await e.target.files[0].text());
        if (j?.version > FORMAT) return A.outdated();
        const docs =
          j?.type === "lingua"
            ? sanitize(j.docs, languageNames)
            : ["vokabeltrainer", "sprachtrainer", "lieblingsvokabeln"].includes(j?.art) && sanitize(await fromTrialVersion(j.docs), languageNames);
        if (!docs || !Object.keys(docs).length) throw 0;
        for (const id in docs) A.store(id, combine(id, docs[id], S.docs[id], !S.docs[id]?.changed));

        A.show({ name: "start" });
        A.notify(X().loaded);
      } catch {
        A.notify(X().wrongFile);
      }
    });

    /* ---------- Word requests: through a form whose address only members can read ---------- */
    // Every request gets a random code. topics.js then says which topics came out of it, so that only this page finds its own.
    const randomTopic = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), b => "abcdefghijkmnpqrstuvwxyz23456789"[b % 32]).join("");
    let requestCode = "",
      checkedAt = 0,
      result = null;
    const requests = () => Object.entries(S.docs.requests?.list || {}),
      openRequests = () => requests().filter(([, b]) => b && b.topics === undefined && Date.now() - b.sent < 14 * 864e5);
    const note = (k, b) =>
      A.store("requests", { list: { ...Object.fromEntries(requests().filter(([, b]) => !b?.opened || Date.now() - b.sent < 14 * 864e5)), [k]: b } }); // opened: only opened, not known to be sent
    addEventListener("message", e => {
      if (e.origin !== "https://tally.so" || !requestCode || A.view() === "report" || !/Tally\.FormSubmitted/.test(typeof e.data === "string" ? e.data : e.data?.event || "")) return;
      note(requestCode, { sent: Date.now() });
      requestCode = "";
      if (A.view() === "request") A.show({ name: "requestSent" });
    });
    // After sending: nothing left to do here, so the way back to learning is the big button
    A.VIEWS.requestSent = () => {
      const x = X();
      return `${header(x.requestTitle)}<section class="sheet sent" role="status"><span>${ICONS.yes}</span><h2>${x.requestSent}</h2><p>${x.requestRest} ${x.requestWait}</p></section>
    <div class="next"><button class="full" data-action="learnOn">${ICONS.play}${A.T().learnOn}</button>${A.iconButton("start", "house", A.T().done)}</div>`;
    };
    function collectRequests() {
      const present = window.FULFILLED || {},
        x = X(),
        topics = [],
        added = [],
        codes = [];
      let empty = false;
      for (const [k, b] of openRequests())
        if (Object.hasOwn(present, k)) {
          const t = present[k].split(" ").filter(Boolean);
          note(k, { sent: b.sent, topics: present[k] });
          if (t.length) {
            topics.push(...t);
            codes.push(k);
          } else empty = true;
        }
      const front = topics.length && A.requestFulfilled([...new Set(topics)]);
      if (!front) return empty && A.notify(x.requestRefused);
      // RESULTS may lack a code: then the page shows the topics without the counts
      const results = codes.map(k => window.RESULTS?.[k]?.split(" ")).filter(Boolean);
      for (const [, ...fresh] of results) added.push(...fresh);
      result = {
        name: "requestResult",
        front,
        added: front.filter(id => added.includes(id)),
        words: results.length === codes.length ? results.reduce((n, [words]) => n + +words, 0) : null,
      };
      if (A.view() === "start") A.show(result);
      else A.notify(x.requestReady, x.resultShow, A.ACTIONS.requestResult);
    }
    // What came out of a request: how many words and topics are new, and which cards are in front now
    A.ACTIONS.requestResult = () => A.show(result);
    A.VIEWS.requestResult = () => {
      const x = X(),
        { front, added, words } = result,
        sums = [words && x.resultWords(words), added.length && x.resultTopics(added.length)].filter(Boolean);
      return `${header("")}<div class="big"><h1>${x.requestReady.slice(0, -1)}</h1>${sums.length ? `<p>${sums.join(" · ")}</p>` : words === 0 ? `<p>${x.resultNothing}</p>` : ""}</div>
    <section class="sheet"><p class="quiet">${x.resultFront}</p><ul class="topics result">${front
      .map(id => `<li><button data-action="topic" data-id="${A.esc(id)}">${A.picture(id)}<span>${A.esc(A.topicName(id))}</span>${added.includes(id) ? `<b>${x.resultNew}</b>` : ""}</button></li>`)
      .join("")}</ul>
    <button class="full wide" data-action="start">${A.T().done}</button><button class="text priority" data-action="resultFirst">${A.ICONS.star}${A.T().priority}</button></section>`;
    };
    // Up to three topics can have the star, the best one gets it last
    A.ACTIONS.resultFirst = () => {
      const topics = result.front.slice(0, 3).reverse();
      A.show({ name: "start" });
      for (const id of topics) A.setPriority(id);
      A.show();
    };
    async function lookAgain() {
      if (document.hidden || !openRequests().length || Date.now() - checkedAt < 45e3) return;
      checkedAt = Date.now();
      try {
        const s = await (await fetch("topics.js", { cache: "no-store" })).text();
        if (openRequests().some(([k]) => s.includes(`"${k}"`) || s.includes(`${k}:`))) A.notify(X().requestReady, A.T().reload, () => location.reload());
      } catch {}
    }
    setInterval(lookAgain, 6e4);
    document.addEventListener("visibilitychange", lookAgain);
    const newRequest = (text, from = A.returnView()) => {
      A.request.text = text;
      requestCode = randomTopic();
      if (user) note(requestCode, { sent: Date.now(), opened: 1 });
      A.show({ name: "request", from });
    };
    A.ACTIONS.request = () => newRequest("");
    A.ACTIONS.newTopic = () => newRequest(document.getElementById("topicsearch")?.value.trim() || "");
    A.ACTIONS.more = b => newRequest(A.T().moreAbout(A.topicName(b.dataset.id)) + A.T().colon);
    A.VIEWS.request = () => {
      const x = X(),
        title = x.requestQuestion;
      if (!user && signedIn()) return `${header(x.requestTitle, "requestBack")}<section class="sheet"><p role="status">${x.error.network}</p></section>`;
      if (!user)
        return `${header(x.requestTitle, "requestBack")}<section class="sheet"><h2>${title}</h2><p>${x.requestNeedsAccount}</p><button class="full wide" data-action="account">${x.logIn}</button></section>`;
      if (formUrl === null) {
        formUrl = undefined;
        fb.read("config/requestForm")
          .then(
            d => {
              formUrl = /^https:\/\/tally\.so\/embed\/\w+$/.test(d?.url || "") ? d.url : "";
            },
            () => {
              formUrl = "";
              setTimeout(() => {
                formUrl ||= null;
              }, 5000);
            },
          )
          .then(() => A.view() === "request" && A.show());
      }
      const w = A.direction(),
        q = new URLSearchParams({
          hideTitle: 1,
          transparentBackground: 1,
          alignLeft: 1,
          question: x.requestQuestion,
          text: A.request.text,
          level: A.level() || 1,
          language: A.siteLanguage(),
          pair: `${w.from}-${w.to}`,
          thanks: `${x.requestSent} ${x.requestRest} ${x.requestWait}`, // shown by the form itself, in case this page doesn't hear that it was sent
          code: requestCode,
        });
      return `${header(x.requestTitle, "requestBack")}${openRequests().some(([, b]) => !b.opened) ? `<div class="underway">${ICONS.clock}<p><b>${x.requestRunning}</b>${x.requestRest}</p></div>` : ""}<section class="sheet">${formUrl ? "" : `<h2>${title}</h2>`}<p class="quiet">${x.requestText}</p>
    ${formUrl ? `<iframe class="form" title="${esc(title)}" src="${esc(`${formUrl}?${q}`)}"></iframe>` : `<p role="status">${formUrl === undefined ? x.moment : x.requestError}</p>`}</section>`;
    };

    /* ---------- Offline use ---------- */
    if ("serviceWorker" in navigator && !CONFIG.noOffline) navigator.serviceWorker.register("sw.js").catch(() => {});
    const FILE_INPUT = '<input type="file" id="file" accept=".json,application/json" hidden>';
    let persistAsked = false;
    // Without an account: said once per device, after a round, as soon as there is something to lose
    const HINT_KEY = "lingua-hint";
    let hinted = false;
    try {
      hinted = !!localStorage.getItem(HINT_KEY);
    } catch {}
    const wordsMet = () => Object.entries(S.docs).reduce((n, [id, doc]) => n + (/^words-/.test(id) ? Object.keys(doc.words || {}).length : 0), 0);
    A.ACTIONS.hideHint = () => {
      A.currentView().hint = false;
      A.show();
    };
    return {
      logIn: () =>
        `<div class="links">` +
        (CONFIG.firebase && !signedIn() ? `<button class="text" data-action="account">${X().haveAccount}</button>` : "") +
        (signedIn() ? "" : `<button class="text" data-action="load">${X().backup}${A.T().colon}${X().openFile}</button>${FILE_INPUT}`) +
        `<button class="text" data-action="legal">${X().legal}</button></div>`,
      begin,
      changed,
      hold,
      release,
      takenOver,
      signedIn,
      hint() {
        const x = X(),
          view = A.currentView(); // remembers it, so that it stays when the page is drawn again
        if (signedIn() || waiting) return "";
        if (!view.hint) {
          if (hinted || wordsMet() < 30) return "";
          view.hint = hinted = true;
          try {
            localStorage.setItem(HINT_KEY, "1");
          } catch {}
        }
        return `<section class="sheet safety"><p>${x.onlyHere}</p>${A.iconButton("hideHint", "no", x.hide)}<div class="two">${CONFIG.firebase ? `<button data-action="newAccount">${x.fresh}</button>` : ""}<button data-action="save">${x.store}</button></div></section>`;
      },
      canRequest: () => !!CONFIG.firebase,
      keep() {
        if (!persistAsked) {
          persistAsked = true;
          navigator.storage?.persist?.().catch(() => {});
        }
      }, // the browser should not delete the data on its own
      settings() {
        const x = X();
        return `${CONFIG.firebase ? `<h2>${x.account}</h2>${signedIn() ? `<button class="row" data-action="account">${known ? esc(name(known)) : x.account}</button>` : `<div class="two"><button data-action="account" data-id="active">${x.logIn}</button><button data-action="newAccount">${x.fresh}</button></div>`}` : ""}
      ${signedIn() ? "" : `<h2>${x.backup}</h2><p class="quiet">${x.backupText}</p><div class="two"><button data-action="save">${x.store}</button><button data-action="load">${x.openFile}</button></div>${FILE_INPUT}`}
      <button class="row" data-action="legal">${x.legal}</button>`;
      },
    };
  };
  window.ACCOUNT.format = FORMAT;
  window.ACCOUNT.checks = { ACCOUNT_TEXTS };
}
