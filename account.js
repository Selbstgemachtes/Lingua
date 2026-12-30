// Progress on the device as a file, accounts with an invitation code, word requests.
// Without an entry in config.js the site runs without accounts.
{
  const CONFIG = window.CONFIG || {},
    SESSION_KEY = "lingua-account",
    GUEST_KEY = "lingua-guest";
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
      store: "Datei speichern",
      openFile: "Datei öffnen",
      loaded: "Die Sicherung ist übernommen.",
      wrongFile: "Diese Datei ist keine Sicherung von Lingua.",
      app: "Als App auf den Startbildschirm",
      appIos: "Als App: unten auf Teilen tippen, dann auf „Zum Home-Bildschirm“.",
      data: "Deine Daten",
      dataText:
        "Ohne Konto bleibt alles auf diesem Gerät. Mit Konto speichert Google Firebase deinen Benutzernamen und deinen Lernstand. Wünsche gehen über ein Formular von Tally an Claude, das die Wörter schreibt. Es gibt keine Werbung und keine Besucherstatistik. Mit „Konto löschen“ wird beides gelöscht.",
      requestNeedsAccount: "Themen wünschen geht mit einem Konto. Neue Wörter kommen auch ohne Konto regelmäßig dazu.",
      requestText:
        "Schreib in ein paar Sätzen, in welcher Lage du die Sprache brauchst. Claude macht daraus Themen für alle, die hier lernen, mit den dringendsten Wörtern zuerst. Bitte keine Namen und nichts Persönliches.",
      requestQuestion: "Wofür brauchst du die Sprache?",
      thanks:
        "Danke! Claude stellt deine Themen zusammen. Das dauert einige Minuten, du kannst inzwischen weiterlernen. Danach liegen sie vorn auf deiner Startseite.",
      requestError: "Das Formular lässt sich gerade nicht laden.",
      foreignQuestion: "Auf diesem Gerät liegt Fortschritt, der nicht aus diesem Konto kommt. Gehört er dir?",
      foreignYes: "Ja, dazunehmen",
      foreignNo: "Nein, getrennt lassen",
      foreignText: "Getrennt bleibt er auf diesem Gerät und ist nach dem Abmelden wieder da.",
      show: "Passwort anzeigen",
      forgotten: "Ein vergessenes Passwort lässt sich nicht zurücksetzen. Leg dann ein neues Konto an. Der Fortschritt auf diesem Gerät kommt mit.",
      fileSaved: "Die Datei ist gespeichert.",
      accountCreated: "Dein Konto ist angelegt. Dein Fortschritt ist gesichert.",
      requestArrived: t => `Dein Wunsch ist da: ${t}`,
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
      store: "Save file",
      openFile: "Open file",
      loaded: "The backup has been restored.",
      wrongFile: "This file is not a Lingua backup.",
      app: "Add to home screen as an app",
      appIos: "As an app: tap Share at the bottom, then “Add to Home Screen”.",
      data: "Your data",
      dataText:
        "Without an account everything stays on this device. With an account, Google Firebase stores your username and your progress. Word requests go through a Tally form to Claude, which writes the words. There are no ads and no visitor statistics. “Delete account” deletes both.",
      requestNeedsAccount: "You can request topics with an account. New words are added regularly even without one.",
      requestText:
        "Describe in a few sentences the situation you need the language for. Claude turns it into topics for everyone who learns here, with the most urgent words first. Please no names and nothing personal.",
      requestQuestion: "What do you need the language for?",
      thanks:
        "Thank you! Claude is putting your topics together. It takes a few minutes, and you can keep learning. After that they are at the front of your start page.",
      requestError: "The form can't be loaded right now.",
      foreignQuestion: "There is progress on this device that doesn't come from this account. Is it yours?",
      foreignYes: "Yes, add it",
      foreignNo: "No, keep it separate",
      foreignText: "Kept separate, it stays on this device and is back after you log out.",
      show: "Show password",
      forgotten: "A forgotten password can't be reset. Create a new account in that case. The progress on this device comes with you.",
      fileSaved: "The file is saved.",
      accountCreated: "Your account is ready. Your progress is saved.",
      requestArrived: t => `Your request is here: ${t}`,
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
      store: "Guardar archivo",
      openFile: "Abrir archivo",
      loaded: "La copia se ha restaurado.",
      wrongFile: "Este archivo no es una copia de seguridad de esta página.",
      app: "Añadir a la pantalla de inicio como app",
      appIos: "Como app: toca Compartir abajo y luego «Añadir a pantalla de inicio».",
      data: "Tus datos",
      dataText:
        "Sin cuenta, todo se queda en este dispositivo. Con cuenta, Google Firebase guarda tu nombre de usuario y tu progreso. Las peticiones de palabras llegan mediante un formulario de Tally a Claude, que escribe las palabras. No hay publicidad ni estadísticas de visitas. «Eliminar cuenta» borra ambos.",
      requestNeedsAccount: "Con una cuenta puedes pedir temas. También sin cuenta se añaden palabras nuevas con regularidad.",
      requestText:
        "Describe en unas frases en qué situación necesitas el idioma. Claude lo convierte en temas para todos los que aprenden aquí, con las palabras más urgentes primero. Por favor, sin nombres ni datos personales.",
      requestQuestion: "¿Para qué necesitas el idioma?",
      thanks:
        "¡Gracias! Claude está preparando tus temas. Tarda unos minutos y mientras tanto puedes seguir aprendiendo. Después aparecerán al principio de tu página de inicio.",
      requestError: "Ahora no se puede cargar el formulario.",
      foreignQuestion: "En este dispositivo hay un progreso que no viene de esta cuenta. ¿Es tuyo?",
      foreignYes: "Sí, añadirlo",
      foreignNo: "No, dejarlo aparte",
      foreignText: "Si lo dejas aparte, se queda en este dispositivo y vuelve al cerrar sesión.",
      show: "Mostrar contraseña",
      forgotten: "Una contraseña olvidada no se puede restablecer. En ese caso, crea una cuenta nueva. El progreso de este dispositivo se conserva.",
      fileSaved: "El archivo se ha guardado.",
      accountCreated: "Tu cuenta está lista. Tu progreso está guardado.",
      requestArrived: t => `Tu petición está lista: ${t}`,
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
      store: "Сохранить файл",
      openFile: "Открыть файл",
      loaded: "Копия восстановлена.",
      wrongFile: "Этот файл не является резервной копией этого сайта.",
      app: "Добавить на главный экран как приложение",
      appIos: "Как приложение: нажми внизу «Поделиться», затем «На экран „Домой“».",
      data: "Твои данные",
      dataText:
        "Без аккаунта всё остаётся на этом устройстве. С аккаунтом Google Firebase хранит твоё имя пользователя и прогресс. Просьбы о словах через форму Tally получает Claude, который пишет слова. Нет ни рекламы, ни статистики посещений. «Удалить аккаунт» удаляет и то и другое.",
      requestNeedsAccount: "Запрашивать темы можно с аккаунтом. Новые слова регулярно появляются и без него.",
      requestText:
        "Опиши в нескольких предложениях, в какой ситуации тебе нужен язык. Claude сделает из этого темы для всех, кто здесь учится, и поставит самые нужные слова первыми. Пожалуйста, без имён и личных данных.",
      requestQuestion: "Для чего тебе нужен язык?",
      thanks:
        "Спасибо! Claude составляет твои темы. Это займёт несколько минут, а пока можно учиться дальше. Потом они появятся в начале твоей главной страницы.",
      requestError: "Сейчас форма не загружается.",
      foreignQuestion: "На этом устройстве есть прогресс не из этого аккаунта. Он твой?",
      foreignYes: "Да, добавить",
      foreignNo: "Нет, хранить отдельно",
      foreignText: "Отдельный прогресс останется на этом устройстве и вернётся после выхода.",
      show: "Показать пароль",
      forgotten: "Забытый пароль нельзя восстановить. В этом случае создай новый аккаунт. Прогресс на этом устройстве сохранится.",
      fileSaved: "Файл сохранён.",
      accountCreated: "Аккаунт создан. Твой прогресс сохранён.",
      requestArrived: t => `Твой запрос готов: ${t}`,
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
      store: "Enregistrer",
      openFile: "Ouvrir",
      loaded: "La sauvegarde est restaurée.",
      wrongFile: "Ce fichier n'est pas une sauvegarde de ce site.",
      app: "Ajouter à l'écran d'accueil comme application",
      appIos: "Comme application : touche Partager en bas, puis « Sur l'écran d'accueil ».",
      data: "Tes données",
      dataText:
        "Sans compte, tout reste sur cet appareil. Avec un compte, Google Firebase enregistre ton nom d'utilisateur et ta progression. Les demandes de mots passent par un formulaire Tally et arrivent à Claude, qui écrit les mots. Il n'y a ni publicité ni statistiques de visite. « Supprimer le compte » efface les deux.",
      requestNeedsAccount: "Avec un compte, tu peux demander des thèmes. De nouveaux mots arrivent aussi régulièrement sans compte.",
      requestText:
        "Décris en quelques phrases dans quelle situation tu as besoin de la langue. Claude en fait des thèmes pour tous ceux qui apprennent ici, avec les mots les plus urgents d'abord. Pas de noms ni d'informations personnelles, s'il te plaît.",
      requestQuestion: "Pour quoi as-tu besoin de la langue ?",
      thanks:
        "Merci ! Claude prépare tes thèmes. Cela prend quelques minutes, tu peux continuer à apprendre. Ensuite, ils seront au début de ta page d'accueil.",
      requestError: "Le formulaire ne se charge pas pour le moment.",
      foreignQuestion: "Il y a sur cet appareil une progression qui ne vient pas de ce compte. Est-ce la tienne ?",
      foreignYes: "Oui, l'ajouter",
      foreignNo: "Non, la garder à part",
      foreignText: "Gardée à part, elle reste sur cet appareil et revient après la déconnexion.",
      show: "Afficher le mot de passe",
      forgotten: "Un mot de passe oublié ne peut pas être réinitialisé. Dans ce cas, crée un nouveau compte. La progression sur cet appareil te suivra.",
      fileSaved: "Le fichier est enregistré.",
      accountCreated: "Ton compte est prêt. Ta progression est enregistrée.",
      requestArrived: t => `Ta demande est prête : ${t}`,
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
      store: "Salva file",
      openFile: "Apri file",
      loaded: "La copia è stata ripristinata.",
      wrongFile: "Questo file non è una copia di sicurezza di questo sito.",
      app: "Aggiungi alla schermata Home come app",
      appIos: "Come app: tocca Condividi in basso, poi «Aggiungi alla schermata Home».",
      data: "I tuoi dati",
      dataText:
        "Senza account tutto resta su questo dispositivo. Con un account, Google Firebase salva il tuo nome utente e i tuoi progressi. Le richieste di parole passano da un modulo di Tally e arrivano a Claude, che scrive le parole. Non ci sono pubblicità né statistiche sulle visite. «Elimina account» cancella entrambi.",
      requestNeedsAccount: "Con un account puoi chiedere argomenti. Nuove parole arrivano regolarmente anche senza account.",
      requestText:
        "Descrivi in poche frasi in quale situazione ti serve la lingua. Claude ne ricava argomenti per tutti quelli che imparano qui, con le parole più urgenti per prime. Per favore, niente nomi né dati personali.",
      requestQuestion: "Per cosa ti serve la lingua?",
      thanks:
        "Grazie! Claude sta preparando i tuoi argomenti. Ci vuole qualche minuto, intanto puoi continuare a imparare. Poi li trovi all'inizio della tua pagina iniziale.",
      requestError: "Al momento non è possibile caricare il modulo.",
      foreignQuestion: "Su questo dispositivo ci sono progressi che non vengono da questo account. Sono tuoi?",
      foreignYes: "Sì, aggiungili",
      foreignNo: "No, tienili separati",
      foreignText: "Se li tieni separati, restano su questo dispositivo e tornano dopo l'uscita.",
      show: "Mostra password",
      forgotten: "Una password dimenticata non si può reimpostare. In quel caso crea un nuovo account. I progressi su questo dispositivo ti seguiranno.",
      fileSaved: "Il file è salvato.",
      accountCreated: "Il tuo account è pronto. I tuoi progressi sono salvati.",
      requestArrived: t => `La tua richiesta è pronta: ${t}`,
      requestRefused: "Dalla tua richiesta non è stato possibile ricavare un argomento. Prova a descriverla in un altro modo.",
      requestReady: "La tua richiesta è pronta.",
      requestRunning: "La tua ultima richiesta è ancora in lavorazione.",
    },
  };

  const { FORMAT, isNewer, withoutProgress, combine, difference, sanitize, copy, equal } = window.STORAGE;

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
      guest = false,
      waiting = false;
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
          JSON.stringify({ active: !waiting && (!!user || (!fb && !!session.active)), unsaved: [...unsaved], ...(session.foreign ? { foreign: 1 } : {}) }),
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
    async function sync() {
      // fetch, merge, write back the differences
      if (waiting) return;
      const there = await fb.all(docsPath());
      if (!user) return;
      if (isNewer(there)) {
        A.outdated();
        throw { code: "outdated" };
      } // don't overwrite what this version doesn't understand
      // If progress was reset on one side in the meantime, the older progress of the other side no longer counts.
      // Someone who has just logged in brings their own progress along regardless.
      let local = S.docs,
        present = there;
      const fresh = {};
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
          if (y > x) local = withoutProgress(local, p);
          else if (x > y) present = withoutProgress(present, p);
        }
      }
      for (const id of new Set([...Object.keys(local), ...Object.keys(present)])) {
        const d = combine(id, local[id], present[id], unsaved.has(id), A.deviceId());
        if (d) fresh[id] = copy(d);
      }
      for (const id in there) if (!fresh[id]) unsaved.add(id);
      guest = false;
      remote = there;
      S.docs = fresh;
      A.writeStore();
      for (const id in S.docs) if (!equal(S.docs[id], there[id])) unsaved.add(id);
      remember();
      await send();
      A.redraw();
    }
    const send = () =>
      (sending ??= (async () => {
        await null; // with an empty list "sending" would otherwise be cleared before it is set
        clearTimeout(timer);
        timer = 0;
        try {
          if (!user || waiting) return false;
          if (!remote) {
            sending = null;
            await sync();
            return !unsaved.size;
          }
          for (const id of [...unsaved]) {
            const d = S.docs[id] ? copy(S.docs[id]) : null;
            if (d) {
              if (!equal(d, remote[id])) await fb.write(`${docsPath()}/${id}`, difference(d, remote[id], fb.REMOVED));
              remote[id] = d;
            } else {
              await fb.remove(`${docsPath()}/${id}`);
              delete remote[id];
            }
            if (equal(S.docs[id] ?? null, d)) unsaved.delete(id);
          }
          remember();
          return !unsaved.size;
        } catch {
          return false;
        } finally {
          sending = null;
          if (A.view() === "account") A.show();
        }
      })());
    // Progress that doesn't come from this account isn't added without asking. Someone who skips the question is not logged in
    function cancelLogin() {
      waiting = false;
      user = null;
      remote = null;
      session.active = false;
      kind = "logIn";
      remember();
      fb.logOut().catch(() => {});
    }
    function changed(id) {
      if (waiting) cancelLogin();
      if (!user && !session.active) return;
      unsaved.add(id);
      remember();
      if (user && !timer) timer = setTimeout(send, 5000);
    }
    async function checkMember(u) {
      // logged in and invited?
      if (!(await fb.read(`members/${u.uid}`))) return false;
      user = u;
      remote = null;
      session.active = true;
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
        const u = await fb.ready();
        if (!u) {
          session.active = false;
          unsaved.clear();
          remember();
          return;
        }
        if (await checkMember(u)) await sync();
        else session.active = false;
      } catch {}
      if (["account", "request", "settings"].includes(A.view())) A.show();
    }
    let recent = Date.now();
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        if (unsaved.size) send();
      } else if (Date.now() - recent > 3e5) {
        recent = Date.now();
        if (user) sync().catch(() => {});
        else begin();
      }
    });
    addEventListener("online", () => (user ? send() : begin()));

    /* ---------- Views ---------- */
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
      else if (user)
        inner = `<p><strong>${esc(name(user))}</strong></p><p class="quiet" role="status">${unsaved.size && navigator.onLine === false ? x.pending : x.signedIn}</p>${footer}<button class="wide" data-action="logOut"${running ? " disabled" : ""}>${running ? x.moment : x.logOut}</button><button class="text" data-action="accountMode" data-id="erase">${x.erase}</button>`;
      else {
        const fresh = kind === "fresh",
          code = kind === "code";
        inner = `<p class="quiet">${code ? x.codeMissing : x.purpose}</p><form id="accountForm" class="account">
      ${fresh || code ? field("code", "text", x.code, `autocomplete="off" autocapitalize="none" spellcheck="false" value="${esc(invitation || "")}"`) : ""}
      ${code ? "" : field("name", "text", x.name, 'autocomplete="username" autocapitalize="none" spellcheck="false"') + field("pw", "password", fresh ? x.passwordNew : x.password, `autocomplete="${fresh ? "new" : "current"}-password"${fresh ? ' minlength="8"' : ""}`) + (fresh ? `<p class="quiet">${x.rememberIt}</p>` : "")}${footer}${error && error === x.error.credentials ? `<p class="quiet small">${x.forgotten}</p>` : ""}${iconButton(code ? x.next : fresh ? x.fresh : x.logIn)}</form>
      <button class="text" data-action="accountMode" data-id="${fresh || code ? "logIn" : "fresh"}">${fresh || code ? x.haveAccount : x.noAccountYet}</button>`;
      }
      return `${header(user ? x.account : kind === "fresh" ? x.fresh : x.logIn, A.hasDirection() && A.level() ? "settings" : "start")}<section class="sheet">${inner}</section>`;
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
      guest = true;
      waiting = true;
      remember();
      try {
        if (A.hasProgress(S.docs) && (session.foreign || (!fresh && A.hasProgress(await fb.all(docsPath()))))) return;
      } catch (e) {
        cancelLogin();
        throw e;
      } // ask first, see ACTIONS.foreign
      await enter(fresh);
    }
    async function enter(fresh) {
      waiting = false;
      session.active = true;
      delete session.foreign;
      remember();
      await sync();
      A.show({ name: "start" });
      A.notify(fresh ? X().accountCreated : X().loggedIn);
    }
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
          const uid = user.uid;
          for (const id of Object.keys(await fb.all(docsPath()))) await fb.remove(`${docsPath()}/${id}`);
          await fb.remove(`members/${uid}`);
          await fb.deleteAccount();
          user = null;
          remote = null;
          session.active = false;
          session.foreign = 1;
          unsaved.clear();
          remember();
          kind = "logIn";
          A.show({ name: "start" });
          A.notify(X().accountDeleted);
        });
      perform(async () => {
        if (kind === "fresh") {
          const { user } = await fb.signUp(address(w("name")), pw);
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
          if (!(await send())) {
            error = X().saveFirst;
            return;
          }
          await fb.logOut();
          user = null;
          remote = null;
          session.active = false;
          unsaved.clear();
          remember();
          formUrl = null;
          S.docs = deviceSettings();
          A.deviceId(true);
          try {
            const g = JSON.parse(localStorage.getItem(GUEST_KEY));
            if (g) {
              S.docs = { ...g, ...S.docs };
              localStorage.removeItem(GUEST_KEY);
            }
          } catch {}
          A.writeStore();
          A.show({ name: "start" });
          A.notify(X().loggedOut);
        }),
      foreign: b =>
        perform(async () => {
          if (!user) return;
          if (!b.dataset.id) {
            try {
              localStorage.setItem(GUEST_KEY, JSON.stringify(S.docs));
            } catch {
              throw { code: "otherwise" };
            }
            S.docs = deviceSettings();
            A.deviceId(true);
          }
          try {
            await enter();
          } catch (e) {
            if (!remote) {
              waiting = true;
              remember();
              if (!b.dataset.id) {
                S.docs = JSON.parse(localStorage.getItem(GUEST_KEY));
                localStorage.removeItem(GUEST_KEY);
                A.writeStore();
              }
            }
            throw e;
          }
        }),
      newAccount() {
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
      async asApp() {
        const e = installPrompt;
        installPrompt = null;
        await e?.prompt();
        A.show();
      },
    });
    async function fromTrialVersion(docs) {
      if (!window.LEGACY)
        await new Promise((yes, no) => {
          const s = document.createElement("script");
          s.src = "legacy.js";
          s.onload = yes;
          s.onerror = no;
          document.head.append(s);
        });
      return window.LEGACY(docs, A.wordNumber, A.listLength);
    }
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
      checkedAt = 0;
    const requests = () => Object.entries(S.docs.requests?.list || {}),
      openRequests = () => requests().filter(([, b]) => b && b.topics === undefined && Date.now() - b.sent < 14 * 864e5);
    const note = (k, b) =>
      A.store("requests", { list: { ...Object.fromEntries(requests().filter(([, b]) => !b?.opened || Date.now() - b.sent < 14 * 864e5)), [k]: b } }); // opened: only opened, not known to be sent
    addEventListener("message", e => {
      if (e.origin !== "https://tally.so" || !requestCode || !/Tally\.FormSubmitted/.test(typeof e.data === "string" ? e.data : e.data?.event || "")) return;
      note(requestCode, { sent: Date.now() });
      requestCode = "";
    });
    function collectRequests() {
      const present = window.FULFILLED || {},
        x = X();
      let topics = [],
        empty = false;
      for (const [k, b] of openRequests())
        if (Object.hasOwn(present, k)) {
          const t = present[k].split(" ").filter(Boolean);
          note(k, { sent: b.sent, topics: present[k] });
          if (t.length) topics.push(...t);
          else empty = true;
        }
      const fresh = topics.length && A.requestFulfilled(topics);
      if (fresh) {
        if (A.view() === "start") A.show({ name: "start" });
        A.notify(x.requestArrived(fresh.map(A.topicName).join(", ")), A.T().priority, () => {
          A.setPriority(fresh[0]);
          A.show();
        });
      } else if (empty) A.notify(x.requestRefused);
    }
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
    const newRequest = text => {
      A.request.text = text;
      requestCode = randomTopic();
      if (user) note(requestCode, { sent: Date.now(), opened: 1 });
      A.show({ name: "request", from: A.returnView() });
    };
    A.ACTIONS.request = () => newRequest("");
    A.ACTIONS.newTopic = () => newRequest(document.getElementById("topicsearch")?.value.trim() || "");
    A.ACTIONS.more = b => newRequest(A.T().moreAbout(A.topicName(b.dataset.id)) + ": ");
    A.VIEWS.request = () => {
      const x = X(),
        title = x.requestQuestion;
      if (!user)
        return `${header("", "requestBack")}<section class="sheet"><h1>${title}</h1><p>${x.requestNeedsAccount}</p><button class="full wide" data-action="account">${x.logIn}</button></section>`;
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
          thanks: x.thanks,
          code: requestCode,
        });
      return `${header("", "requestBack")}<section class="sheet">${formUrl ? "" : `<h1>${title}</h1>`}<p class="quiet">${x.requestText}</p>${openRequests().some(([, b]) => !b.opened) ? `<p class="quiet"><b>${x.requestRunning}</b></p>` : ""}
    ${formUrl ? `<iframe class="form" title="${esc(title)}" src="${esc(`${formUrl}?${q}`)}"></iframe>` : `<p role="status">${formUrl === undefined ? x.moment : x.requestError}</p>`}</section>`;
    };

    /* ---------- Home screen and offline use ---------- */
    let installPrompt = null;
    addEventListener("beforeinstallprompt", e => {
      e.preventDefault();
      installPrompt = e;
      if (A.view() === "settings") A.show();
    });
    const asApp = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone,
      ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
    if ("serviceWorker" in navigator && !CONFIG.noOffline) navigator.serviceWorker.register("sw.js").catch(() => {});
    const FILE_INPUT = '<input type="file" id="file" accept=".json,application/json" hidden>';
    let persistAsked = false;
    return {
      logIn: () =>
        (CONFIG.firebase && !user ? `<button class="text" data-action="account">${X().haveAccount}</button>` : "") +
        (user ? "" : `<button class="text" data-action="load">${X().backup}: ${X().openFile}</button>${FILE_INPUT}`),
      begin,
      changed,
      canRequest: () => !!CONFIG.firebase,
      keep() {
        if (!persistAsked) {
          persistAsked = true;
          navigator.storage?.persist?.().catch(() => {});
        }
      }, // the browser should not delete the data on its own
      settings() {
        const x = X();
        return `${CONFIG.firebase ? `<h2>${x.account}</h2>${user ? `<button class="row" data-action="account">${esc(name(user))}</button>` : `<div class="two"><button data-action="account" data-id="active">${x.logIn}</button><button data-action="newAccount">${x.fresh}</button></div>`}` : ""}
      ${user ? "" : `<h2>${x.backup}</h2><p class="quiet">${x.backupText}</p><div class="two"><button data-action="save">${x.store}</button><button data-action="load">${x.openFile}</button></div>${FILE_INPUT}`}
      ${asApp() ? "" : installPrompt ? `<button class="row" data-action="asApp">${x.app}</button>` : ios ? `<p class="quiet">${x.appIos}</p>` : ""}
      <details><summary>${x.data}</summary><p class="quiet">${CONFIG.firebase ? x.dataText : x.dataText.split(/(?<=\.) /)[0]}</p></details>`;
      },
    };
  };
  window.ACCOUNT.format = FORMAT;
  window.ACCOUNT.checks = { ACCOUNT_TEXTS };
}
