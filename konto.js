// Nur in der öffentlichen Fassung: Fortschritt auf dem Gerät sichern, Konto mit Einladungscode, Wörter wünschen.
// Ohne Eintrag in konfig.js läuft die Seite auch ohne Konten.
{
const KONFIG = window.KONFIG || {}, MERKER = "vokabeln-konto", GAST = "vokabeln-gast";
const TEXT = {
  de: {
    konto: "Konto", anmelden: "Anmelden", neu: "Konto anlegen", wozu: "Mit einem Konto ist dein Fortschritt dauerhaft gesichert und auf jedem Gerät da. Außerdem kannst du Wörter wünschen. Dafür brauchst du einen Einladungscode.",
    name: "Benutzername", merkDir: "Merk dir dein Passwort gut. Es lässt sich nicht zurücksetzen.", passwort: "Passwort", passwortNeu: "Eigenes Passwort, mindestens 8 Zeichen", code: "Einladungscode", schonEins: "Ich habe schon ein Konto", nochKeins: "Ich habe einen Einladungscode",
    codeFehlt: "Für dieses Konto fehlt noch der Einladungscode.", weiter: "Weiter", moment: "Einen Moment …", drin: "Dein Fortschritt wird in deinem Konto gesichert.", ausstehend: "Noch nicht alles gesichert. Das geschieht, sobald du wieder online bist.",
    abmelden: "Abmelden", abmeldenGeht: "Abgemeldet. Dein Fortschritt liegt in deinem Konto.", erstSichern: "Du bist gerade offline. Zum Abmelden muss dein Fortschritt erst gesichert sein.",
    loeschen: "Konto löschen", loeschenFrage: "Dein Konto und der darin gesicherte Fortschritt werden endgültig gelöscht. Auf diesem Gerät bleibt der Fortschritt. Gib zur Bestätigung dein Passwort ein.", loeschenJa: "Endgültig löschen", behalten: "Behalten", geloescht: "Dein Konto ist gelöscht.",
    angemeldet: "Angemeldet. Dein Fortschritt ist gesichert.",
    fehler: { passwort: "Das Passwort stimmt nicht.", zugang: "Benutzername oder Passwort stimmt nicht.", code: "Der Einladungscode stimmt nicht.", vergeben: "Diesen Benutzernamen gibt es schon.", name: "Der Benutzername braucht 2 bis 15 Buchstaben oder Ziffern, ohne Leerzeichen.", schwach: "Das Passwort braucht mindestens 8 Zeichen.", oft: "Zu viele Versuche. Bitte warte ein paar Minuten.", netz: "Keine Verbindung. Bitte versuche es gleich noch einmal.", sonst: "Das hat nicht geklappt. Bitte versuche es noch einmal." },
    sicherung: "Sicherung", sicherungText: "Ohne Konto liegt dein Fortschritt nur auf diesem Gerät. Eine Datei hebt ihn auf, auch für ein neues Telefon.", speichern: "Datei speichern", oeffnen: "Datei öffnen", geladen: "Die Sicherung ist übernommen.", falscheDatei: "Diese Datei ist keine Sicherung von Lingua.",
    app: "Als App auf den Startbildschirm", appIos: "Als App: unten auf Teilen tippen, dann auf „Zum Home-Bildschirm“.",
    daten: "Deine Daten", datenText: "Ohne Konto bleibt alles auf diesem Gerät. Mit Konto speichert Google Firebase deinen Benutzernamen und deinen Lernstand. Wünsche gehen über ein Formular von Tally an Claude, das die Wörter schreibt. Es gibt keine Werbung und keine Besucherstatistik. Mit „Konto löschen“ wird beides gelöscht.",
    wunschZu: "Themen wünschen geht mit einem Konto. Neue Wörter kommen auch ohne Konto regelmäßig dazu.", wunschText: "Schreib in ein paar Sätzen, in welcher Lage du die Sprache brauchst. Claude macht daraus Themen für alle, die hier lernen, mit den dringendsten Wörtern zuerst. Bitte keine Namen und nichts Persönliches.", wunschFrage: "Wofür brauchst du die Sprache?", danke: "Danke! Claude stellt deine Themen zusammen. Das dauert einige Minuten, du kannst inzwischen weiterlernen. Danach liegen sie vorn auf deiner Startseite.", wunschFehler: "Das Formular lässt sich gerade nicht laden.",
    fremdFrage: "Auf diesem Gerät liegt Fortschritt, der nicht aus diesem Konto kommt. Gehört er dir?", fremdJa: "Ja, dazunehmen", fremdNein: "Nein, getrennt lassen", fremdText: "Getrennt bleibt er auf diesem Gerät und ist nach dem Abmelden wieder da.", zeigen: "Passwort anzeigen", vergessen: "Ein vergessenes Passwort lässt sich nicht zurücksetzen. Leg dann ein neues Konto an. Der Fortschritt auf diesem Gerät kommt mit.", dateiDa: "Die Datei ist gespeichert.", angelegt: "Dein Konto ist angelegt. Dein Fortschritt ist gesichert.",
    wunschDa: t => `Dein Wunsch ist da: ${t}`, wunschNein: "Aus deinem Wunsch ließ sich kein Thema machen. Beschreib ihn gern noch einmal anders.", wunschBereit: "Dein Wunsch ist da.", wunschLaeuft: "Dein letzter Wunsch ist noch in Arbeit.",
  },
  en: {
    konto: "Account", anmelden: "Log in", neu: "Create account", wozu: "With an account your progress is saved for good and available on every device. You can also request words. You need an invitation code for this.",
    name: "Username", merkDir: "Remember your password well. It can't be reset.", passwort: "Password", passwortNeu: "Your own password, at least 8 characters", code: "Invitation code", schonEins: "I already have an account", nochKeins: "I have an invitation code",
    codeFehlt: "This account still needs the invitation code.", weiter: "Continue", moment: "One moment …", drin: "Your progress is saved in your account.", ausstehend: "Not everything is saved yet. That happens as soon as you are online again.",
    abmelden: "Log out", abmeldenGeht: "Logged out. Your progress is in your account.", erstSichern: "You are offline right now. Your progress has to be saved before you log out.",
    loeschen: "Delete account", loeschenFrage: "Your account and the progress saved in it will be deleted for good. The progress on this device stays. Enter your password to confirm.", loeschenJa: "Delete for good", behalten: "Keep", geloescht: "Your account is deleted.",
    angemeldet: "Logged in. Your progress is saved.",
    fehler: { passwort: "The password is wrong.", zugang: "Username or password is wrong.", code: "The invitation code is wrong.", vergeben: "This username is already taken.", name: "The username needs 2 to 15 letters or digits, without spaces.", schwach: "The password needs at least 8 characters.", oft: "Too many attempts. Please wait a few minutes.", netz: "No connection. Please try again in a moment.", sonst: "That didn't work. Please try again." },
    sicherung: "Backup", sicherungText: "Without an account your progress is only on this device. A file keeps it safe, also for a new phone.", speichern: "Save file", oeffnen: "Open file", geladen: "The backup has been restored.", falscheDatei: "This file is not a Lingua backup.",
    app: "Add to home screen as an app", appIos: "As an app: tap Share at the bottom, then “Add to Home Screen”.",
    daten: "Your data", datenText: "Without an account everything stays on this device. With an account, Google Firebase stores your username and your progress. Word requests go through a Tally form to Claude, which writes the words. There are no ads and no visitor statistics. “Delete account” deletes both.",
    wunschZu: "You can request topics with an account. New words are added regularly even without one.", wunschText: "Describe in a few sentences the situation you need the language for. Claude turns it into topics for everyone who learns here, with the most urgent words first. Please no names and nothing personal.", wunschFrage: "What do you need the language for?", danke: "Thank you! Claude is putting your topics together. It takes a few minutes, and you can keep learning. After that they are at the front of your start page.", wunschFehler: "The form can't be loaded right now.",
    fremdFrage: "There is progress on this device that doesn't come from this account. Is it yours?", fremdJa: "Yes, add it", fremdNein: "No, keep it separate", fremdText: "Kept separate, it stays on this device and is back after you log out.", zeigen: "Show password", vergessen: "A forgotten password can't be reset. Create a new account in that case. The progress on this device comes with you.", dateiDa: "The file is saved.", angelegt: "Your account is ready. Your progress is saved.",
    wunschDa: t => `Your request is here: ${t}`, wunschNein: "Your request couldn't be turned into a topic. Feel free to describe it differently.", wunschBereit: "Your request is here.", wunschLaeuft: "Your last request is still in progress.",
  },
  es: {
    konto: "Cuenta", anmelden: "Iniciar sesión", neu: "Crear cuenta", wozu: "Con una cuenta, tu progreso queda guardado para siempre y disponible en todos tus dispositivos. También puedes pedir palabras. Para ello necesitas un código de invitación.",
    name: "Nombre de usuario", merkDir: "Recuerda bien tu contraseña. No se puede restablecer.", passwort: "Contraseña", passwortNeu: "Tu propia contraseña, mínimo 8 caracteres", code: "Código de invitación", schonEins: "Ya tengo una cuenta", nochKeins: "Tengo un código de invitación",
    codeFehlt: "A esta cuenta aún le falta el código de invitación.", weiter: "Continuar", moment: "Un momento …", drin: "Tu progreso se guarda en tu cuenta.", ausstehend: "Aún no está todo guardado. Se guardará en cuanto vuelvas a tener conexión.",
    abmelden: "Cerrar sesión", abmeldenGeht: "Sesión cerrada. Tu progreso está en tu cuenta.", erstSichern: "Ahora no tienes conexión. Antes de cerrar sesión hay que guardar tu progreso.",
    loeschen: "Eliminar cuenta", loeschenFrage: "Tu cuenta y el progreso guardado en ella se eliminarán definitivamente. El progreso en este dispositivo se conserva. Escribe tu contraseña para confirmarlo.", loeschenJa: "Eliminar definitivamente", behalten: "Conservar", geloescht: "Tu cuenta se ha eliminado.",
    angemeldet: "Sesión iniciada. Tu progreso está guardado.",
    fehler: { passwort: "La contraseña no es correcta.", zugang: "El nombre de usuario o la contraseña no son correctos.", code: "El código de invitación no es correcto.", vergeben: "Este nombre de usuario ya existe.", name: "El nombre de usuario necesita entre 2 y 15 letras o cifras, sin espacios.", schwach: "La contraseña necesita al menos 8 caracteres.", oft: "Demasiados intentos. Espera unos minutos.", netz: "Sin conexión. Inténtalo de nuevo en un momento.", sonst: "No ha funcionado. Inténtalo de nuevo." },
    sicherung: "Copia de seguridad", sicherungText: "Sin cuenta, tu progreso solo está en este dispositivo. Un archivo lo conserva, también para un teléfono nuevo.", speichern: "Guardar archivo", oeffnen: "Abrir archivo", geladen: "La copia se ha restaurado.", falscheDatei: "Este archivo no es una copia de seguridad de esta página.",
    app: "Añadir a la pantalla de inicio como app", appIos: "Como app: toca Compartir abajo y luego «Añadir a pantalla de inicio».",
    daten: "Tus datos", datenText: "Sin cuenta, todo se queda en este dispositivo. Con cuenta, Google Firebase guarda tu nombre de usuario y tu progreso. Las peticiones de palabras llegan mediante un formulario de Tally a Claude, que escribe las palabras. No hay publicidad ni estadísticas de visitas. «Eliminar cuenta» borra ambos.",
    wunschZu: "Con una cuenta puedes pedir temas. También sin cuenta se añaden palabras nuevas con regularidad.", wunschText: "Describe en unas frases en qué situación necesitas el idioma. Claude lo convierte en temas para todos los que aprenden aquí, con las palabras más urgentes primero. Por favor, sin nombres ni datos personales.", wunschFrage: "¿Para qué necesitas el idioma?", danke: "¡Gracias! Claude está preparando tus temas. Tarda unos minutos y mientras tanto puedes seguir aprendiendo. Después aparecerán al principio de tu página de inicio.", wunschFehler: "Ahora no se puede cargar el formulario.",
    fremdFrage: "En este dispositivo hay un progreso que no viene de esta cuenta. ¿Es tuyo?", fremdJa: "Sí, añadirlo", fremdNein: "No, dejarlo aparte", fremdText: "Si lo dejas aparte, se queda en este dispositivo y vuelve al cerrar sesión.", zeigen: "Mostrar contraseña", vergessen: "Una contraseña olvidada no se puede restablecer. En ese caso, crea una cuenta nueva. El progreso de este dispositivo se conserva.", dateiDa: "El archivo se ha guardado.", angelegt: "Tu cuenta está lista. Tu progreso está guardado.",
    wunschDa: t => `Tu petición está lista: ${t}`, wunschNein: "No se ha podido convertir tu petición en un tema. Prueba a describirla de otra forma.", wunschBereit: "Tu petición está lista.", wunschLaeuft: "Tu última petición todavía está en marcha.",
  },
  ru: {
    konto: "Аккаунт", anmelden: "Войти", neu: "Создать аккаунт", wozu: "С аккаунтом твой прогресс надёжно сохранён и доступен на любом устройстве. Ещё можно запрашивать новые слова. Для этого нужен код приглашения.",
    name: "Имя пользователя", merkDir: "Хорошо запомни пароль. Восстановить его нельзя.", passwort: "Пароль", passwortNeu: "Свой пароль, не менее 8 символов", code: "Код приглашения", schonEins: "У меня уже есть аккаунт", nochKeins: "У меня есть код приглашения",
    codeFehlt: "Для этого аккаунта ещё нужен код приглашения.", weiter: "Продолжить", moment: "Минутку …", drin: "Твой прогресс сохраняется в аккаунте.", ausstehend: "Пока сохранено не всё. Это произойдёт, как только появится связь.",
    abmelden: "Выйти", abmeldenGeht: "Выход выполнен. Твой прогресс хранится в аккаунте.", erstSichern: "Сейчас нет связи. Перед выходом нужно сохранить прогресс.",
    loeschen: "Удалить аккаунт", loeschenFrage: "Аккаунт и сохранённый в нём прогресс будут удалены навсегда. На этом устройстве прогресс останется. Для подтверждения введи пароль.", loeschenJa: "Удалить навсегда", behalten: "Оставить", geloescht: "Твой аккаунт удалён.",
    angemeldet: "Вход выполнен. Твой прогресс сохранён.",
    fehler: { passwort: "Неверный пароль.", zugang: "Неверное имя пользователя или пароль.", code: "Неверный код приглашения.", vergeben: "Такое имя пользователя уже занято.", name: "В имени пользователя должно быть от 2 до 15 букв или цифр, без пробелов.", schwach: "В пароле должно быть не менее 8 символов.", oft: "Слишком много попыток. Подожди несколько минут.", netz: "Нет связи. Попробуй ещё раз чуть позже.", sonst: "Не получилось. Попробуй ещё раз." },
    sicherung: "Резервная копия", sicherungText: "Без аккаунта прогресс хранится только на этом устройстве. Файл сохранит его, в том числе для нового телефона.", speichern: "Сохранить файл", oeffnen: "Открыть файл", geladen: "Копия восстановлена.", falscheDatei: "Этот файл не является резервной копией этого сайта.",
    app: "Добавить на главный экран как приложение", appIos: "Как приложение: нажми внизу «Поделиться», затем «На экран „Домой“».",
    daten: "Твои данные", datenText: "Без аккаунта всё остаётся на этом устройстве. С аккаунтом Google Firebase хранит твоё имя пользователя и прогресс. Просьбы о словах через форму Tally получает Claude, который пишет слова. Нет ни рекламы, ни статистики посещений. «Удалить аккаунт» удаляет и то и другое.",
    wunschZu: "Запрашивать темы можно с аккаунтом. Новые слова регулярно появляются и без него.", wunschText: "Опиши в нескольких предложениях, в какой ситуации тебе нужен язык. Claude сделает из этого темы для всех, кто здесь учится, и поставит самые нужные слова первыми. Пожалуйста, без имён и личных данных.", wunschFrage: "Для чего тебе нужен язык?", danke: "Спасибо! Claude составляет твои темы. Это займёт несколько минут, а пока можно учиться дальше. Потом они появятся в начале твоей главной страницы.", wunschFehler: "Сейчас форма не загружается.",
    fremdFrage: "На этом устройстве есть прогресс не из этого аккаунта. Он твой?", fremdJa: "Да, добавить", fremdNein: "Нет, хранить отдельно", fremdText: "Отдельный прогресс останется на этом устройстве и вернётся после выхода.", zeigen: "Показать пароль", vergessen: "Забытый пароль нельзя восстановить. В этом случае создай новый аккаунт. Прогресс на этом устройстве сохранится.", dateiDa: "Файл сохранён.", angelegt: "Аккаунт создан. Твой прогресс сохранён.",
    wunschDa: t => `Твой запрос готов: ${t}`, wunschNein: "Из твоего запроса не получилось сделать тему. Попробуй описать его иначе.", wunschBereit: "Твой запрос готов.", wunschLaeuft: "Твой последний запрос ещё в работе.",
  },
  fr: {
    konto: "Compte", anmelden: "Se connecter", neu: "Créer un compte", wozu: "Avec un compte, ta progression est enregistrée durablement et disponible sur tous tes appareils. Tu peux aussi demander des mots. Pour cela, il te faut un code d'invitation.",
    name: "Nom d'utilisateur", merkDir: "Retiens bien ton mot de passe. Il ne peut pas être réinitialisé.", passwort: "Mot de passe", passwortNeu: "Ton propre mot de passe, au moins 8 caractères", code: "Code d'invitation", schonEins: "J'ai déjà un compte", nochKeins: "J'ai un code d'invitation",
    codeFehlt: "Il manque encore le code d'invitation pour ce compte.", weiter: "Continuer", moment: "Un instant …", drin: "Ta progression est enregistrée dans ton compte.", ausstehend: "Tout n'est pas encore enregistré. Ce sera fait dès que tu seras de nouveau en ligne.",
    abmelden: "Se déconnecter", abmeldenGeht: "Déconnexion réussie. Ta progression est dans ton compte.", erstSichern: "Tu es hors ligne. Ta progression doit être enregistrée avant la déconnexion.",
    loeschen: "Supprimer le compte", loeschenFrage: "Ton compte et la progression enregistrée seront supprimés définitivement. La progression sur cet appareil est conservée. Saisis ton mot de passe pour confirmer.", loeschenJa: "Supprimer définitivement", behalten: "Garder", geloescht: "Ton compte est supprimé.",
    angemeldet: "Connexion réussie. Ta progression est enregistrée.",
    fehler: { passwort: "Le mot de passe est incorrect.", zugang: "Le nom d'utilisateur ou le mot de passe est incorrect.", code: "Le code d'invitation est incorrect.", vergeben: "Ce nom d'utilisateur existe déjà.", name: "Le nom d'utilisateur doit avoir de 2 à 15 lettres ou chiffres, sans espaces.", schwach: "Le mot de passe doit avoir au moins 8 caractères.", oft: "Trop d'essais. Attends quelques minutes.", netz: "Pas de connexion. Réessaie dans un instant.", sonst: "Ça n'a pas marché. Réessaie." },
    sicherung: "Sauvegarde", sicherungText: "Sans compte, ta progression n'est que sur cet appareil. Un fichier la conserve, aussi pour un nouveau téléphone.", speichern: "Enregistrer", oeffnen: "Ouvrir", geladen: "La sauvegarde est restaurée.", falscheDatei: "Ce fichier n'est pas une sauvegarde de ce site.",
    app: "Ajouter à l'écran d'accueil comme application", appIos: "Comme application : touche Partager en bas, puis « Sur l'écran d'accueil ».",
    daten: "Tes données", datenText: "Sans compte, tout reste sur cet appareil. Avec un compte, Google Firebase enregistre ton nom d'utilisateur et ta progression. Les demandes de mots passent par un formulaire Tally et arrivent à Claude, qui écrit les mots. Il n'y a ni publicité ni statistiques de visite. « Supprimer le compte » efface les deux.",
    wunschZu: "Avec un compte, tu peux demander des thèmes. De nouveaux mots arrivent aussi régulièrement sans compte.", wunschText: "Décris en quelques phrases dans quelle situation tu as besoin de la langue. Claude en fait des thèmes pour tous ceux qui apprennent ici, avec les mots les plus urgents d'abord. Pas de noms ni d'informations personnelles, s'il te plaît.", wunschFrage: "Pour quoi as-tu besoin de la langue ?", danke: "Merci ! Claude prépare tes thèmes. Cela prend quelques minutes, tu peux continuer à apprendre. Ensuite, ils seront au début de ta page d'accueil.", wunschFehler: "Le formulaire ne se charge pas pour le moment.",
    fremdFrage: "Il y a sur cet appareil une progression qui ne vient pas de ce compte. Est-ce la tienne ?", fremdJa: "Oui, l'ajouter", fremdNein: "Non, la garder à part", fremdText: "Gardée à part, elle reste sur cet appareil et revient après la déconnexion.", zeigen: "Afficher le mot de passe", vergessen: "Un mot de passe oublié ne peut pas être réinitialisé. Dans ce cas, crée un nouveau compte. La progression sur cet appareil te suivra.", dateiDa: "Le fichier est enregistré.", angelegt: "Ton compte est prêt. Ta progression est enregistrée.",
    wunschDa: t => `Ta demande est prête : ${t}`, wunschNein: "Ta demande n'a pas pu devenir un thème. N'hésite pas à la décrire autrement.", wunschBereit: "Ta demande est prête.", wunschLaeuft: "Ta dernière demande est encore en cours.",
  },
  it: {
    konto: "Account", anmelden: "Accedi", neu: "Crea un account", wozu: "Con un account i tuoi progressi sono salvati in modo permanente e disponibili su ogni dispositivo. Inoltre puoi chiedere parole. Per questo ti serve un codice d'invito.",
    name: "Nome utente", merkDir: "Ricorda bene la password. Non si può reimpostare.", passwort: "Password", passwortNeu: "Una tua password, almeno 8 caratteri", code: "Codice d'invito", schonEins: "Ho già un account", nochKeins: "Ho un codice d'invito",
    codeFehlt: "A questo account manca ancora il codice d'invito.", weiter: "Avanti", moment: "Un momento …", drin: "I tuoi progressi vengono salvati nel tuo account.", ausstehend: "Non è ancora tutto salvato. Succederà appena sarai di nuovo online.",
    abmelden: "Esci", abmeldenGeht: "Sei uscito dall'account. I tuoi progressi sono al sicuro lì.", erstSichern: "Al momento sei offline. Prima di uscire bisogna salvare i progressi.",
    loeschen: "Elimina account", loeschenFrage: "Il tuo account e i progressi salvati verranno eliminati definitivamente. I progressi su questo dispositivo restano. Inserisci la password per confermare.", loeschenJa: "Elimina definitivamente", behalten: "Mantieni", geloescht: "Il tuo account è stato eliminato.",
    angemeldet: "Accesso effettuato. I tuoi progressi sono salvati.",
    fehler: { passwort: "La password non è corretta.", zugang: "Nome utente o password non corretti.", code: "Il codice d'invito non è corretto.", vergeben: "Questo nome utente esiste già.", name: "Il nome utente deve avere da 2 a 15 lettere o cifre, senza spazi.", schwach: "La password deve avere almeno 8 caratteri.", oft: "Troppi tentativi. Aspetta qualche minuto.", netz: "Nessuna connessione. Riprova tra un momento.", sonst: "Non ha funzionato. Riprova." },
    sicherung: "Copia di sicurezza", sicherungText: "Senza account i tuoi progressi sono solo su questo dispositivo. Un file li conserva, anche per un nuovo telefono.", speichern: "Salva file", oeffnen: "Apri file", geladen: "La copia è stata ripristinata.", falscheDatei: "Questo file non è una copia di sicurezza di questo sito.",
    app: "Aggiungi alla schermata Home come app", appIos: "Come app: tocca Condividi in basso, poi «Aggiungi alla schermata Home».",
    daten: "I tuoi dati", datenText: "Senza account tutto resta su questo dispositivo. Con un account, Google Firebase salva il tuo nome utente e i tuoi progressi. Le richieste di parole passano da un modulo di Tally e arrivano a Claude, che scrive le parole. Non ci sono pubblicità né statistiche sulle visite. «Elimina account» cancella entrambi.",
    wunschZu: "Con un account puoi chiedere argomenti. Nuove parole arrivano regolarmente anche senza account.", wunschText: "Descrivi in poche frasi in quale situazione ti serve la lingua. Claude ne ricava argomenti per tutti quelli che imparano qui, con le parole più urgenti per prime. Per favore, niente nomi né dati personali.", wunschFrage: "Per cosa ti serve la lingua?", danke: "Grazie! Claude sta preparando i tuoi argomenti. Ci vuole qualche minuto, intanto puoi continuare a imparare. Poi li trovi all'inizio della tua pagina iniziale.", wunschFehler: "Al momento non è possibile caricare il modulo.",
    fremdFrage: "Su questo dispositivo ci sono progressi che non vengono da questo account. Sono tuoi?", fremdJa: "Sì, aggiungili", fremdNein: "No, tienili separati", fremdText: "Se li tieni separati, restano su questo dispositivo e tornano dopo l'uscita.", zeigen: "Mostra password", vergessen: "Una password dimenticata non si può reimpostare. In quel caso crea un nuovo account. I progressi su questo dispositivo ti seguiranno.", dateiDa: "Il file è salvato.", angelegt: "Il tuo account è pronto. I tuoi progressi sono salvati.",
    wunschDa: t => `La tua richiesta è pronta: ${t}`, wunschNein: "Dalla tua richiesta non è stato possibile ricavare un argomento. Prova a descriverla in un altro modo.", wunschBereit: "La tua richiesta è pronta.", wunschLaeuft: "La tua ultima richiesta è ancora in lavorazione.",
  },
};

const { FORMAT, zuNeu, ohneStand, zusammen, teil, sauber, kopie, gleich } = window.STAND;

window.KONTO = A => {
  const { S, esc, kopf, auswahl, ICON } = A, X = () => TEXT[A.seite()], sprachen = Object.keys(TEXT);
  let fb = null, wer = null, fern = null, art = "anmelden", fehler = "", laeuft = false, wunschUrl = null, einladung = null, takt = 0, sendet = null, gast = false, warten = false;
  const merker = (() => { try { return JSON.parse(localStorage.getItem(MERKER)) || {}; } catch { return {}; } })();
  const offen = new Set(merker.offen || []);
  const merken = () => { try { localStorage.setItem(MERKER, JSON.stringify({ an: !warten && (!!wer || (!fb && !!merker.an)), offen: [...offen], ...(merker.fremd ? { fremd: 1 } : {}) })); } catch {} };
  // Firebase verlangt eine E-Mail-Adresse. Aus dem Benutzernamen wird eine unter example.com, die niemandem gehört und keine Post bekommt.
  const NAME = /^[\p{Ll}\p{Nd}_-]{2,15}$/u, rein = n => n.normalize("NFC").trim().toLowerCase();
  const adresse = n => { n = rein(n); if (!NAME.test(n) || [...n].some(c => c.codePointAt(0) > 0xfff)) throw { code: "name" }; return n.replace(/[^a-z0-9]/g, c => "_" + c.charCodeAt(0).toString(16).padStart(3, "0")) + "@example.com"; };
  const name = u => u.email.split("@")[0].replace(/_([0-9a-f]{3})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
  const basis = () => `stand/${wer.uid}/docs`;

  /* ---------- Verbindung ---------- */
  let laden = null;
  const firebase = () => laden ??= new Promise((ja, nein) => {
    const s = document.createElement("script"); s.src = "firebase.js"; s.onload = () => { fb = window.FIREBASE.start(KONFIG.firebase, KONFIG.probe); ja(fb); };
    s.onerror = () => { laden = null; s.remove(); nein({ code: "netz" }); }; document.head.append(s);
  });
  async function abgleich() {                    // holen, zusammenführen, Unterschiede zurückschreiben
    if (warten) return; const dort = await fb.alle(basis()); if (!wer) return;
    if (zuNeu(dort)) { A.veraltet(); throw { code: "veraltet" }; }      // nichts überschreiben, was diese Fassung nicht versteht
    // Wurde der Fortschritt inzwischen auf einer Seite zurückgesetzt, zählt der ältere Stand der anderen nicht mehr.
    // Wer sich gerade erst anmeldet, bringt seinen eigenen Stand dagegen mit.
    let hier = S.docs, da = dort; const neu = {};
    if (gast) { hier = { ...hier }; delete hier.neustart; }
    else { const a = hier.neustart?.z || {}, b = dort.neustart?.z || {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = a[k] || 0, y = b[k] || 0, p = k === "alles" ? "" : k; if (y > x) hier = ohneStand(hier, p); else if (x > y) da = ohneStand(da, p); } }
    for (const id of new Set([...Object.keys(hier), ...Object.keys(da)])) { const d = zusammen(id, hier[id], da[id], offen.has(id), A.geraetId()); if (d) neu[id] = kopie(d); }
    for (const id in dort) if (!neu[id]) offen.add(id);
    gast = false; fern = dort; S.docs = neu; A.lokalSichern(); A.umziehen();
    for (const id in S.docs) if (!gleich(S.docs[id], dort[id])) offen.add(id);
    merken(); await senden(); A.neuZeichnen();
  }
  const senden = () => sendet ??= (async () => {
    await null;                                  // sonst wäre bei leerer Liste "sendet" schon geleert, bevor es gesetzt ist
    clearTimeout(takt); takt = 0;
    try {
      if (!wer || warten) return false;
      if (!fern) { sendet = null; await abgleich(); return !offen.size; }
      for (const id of [...offen]) {
        const d = S.docs[id] ? kopie(S.docs[id]) : null;
        if (d) { if (!gleich(d, fern[id])) await fb.schreiben(`${basis()}/${id}`, teil(d, fern[id], fb.LEER)); fern[id] = d; }
        else { await fb.entfernen(`${basis()}/${id}`); delete fern[id]; }
        if (gleich(S.docs[id] ?? null, d)) offen.delete(id);
      }
      merken(); return !offen.size;
    } catch { return false; } finally { sendet = null; if (A.ansicht() === "konto") A.zeigen(); }
  })();
  // Ein Stand, der nicht aus diesem Konto stammt, kommt nicht ungefragt hinein. Wer die Frage übergeht, ist nicht angemeldet
  function abbrechen() { warten = false; wer = null; fern = null; merker.an = false; art = "anmelden"; merken(); fb.abmelden().catch(() => {}); }
  function geaendert(id) { if (warten) abbrechen(); if (!wer && !merker.an) return; offen.add(id); merken(); if (wer && !takt) takt = setTimeout(senden, 5000); }
  async function mitglied(u) {                   // angemeldet und eingeladen?
    if (!await fb.lesen(`mitglieder/${u.uid}`)) return false;
    wer = u; fern = null; merker.an = true; merken(); return true;
  }
  async function beginnen() {
    try { await holen(); } finally { einloesen(); nachsehen(); }
  }
  async function holen() {
    if (!KONFIG.firebase || !merker.an) return;
    try { await firebase(); const u = await fb.bereit(); if (!u) { merker.an = false; offen.clear(); merken(); return; } if (await mitglied(u)) await abgleich(); else merker.an = false; } catch {}
    if (["konto", "wunsch", "einstellungen"].includes(A.ansicht())) A.zeigen();
  }
  let zuletzt = Date.now();
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { if (offen.size) senden(); }
    else if (Date.now() - zuletzt > 3e5) { zuletzt = Date.now(); if (wer) abgleich().catch(() => {}); else beginnen(); }
  });
  addEventListener("online", () => wer ? senden() : beginnen());

  /* ---------- Ansichten ---------- */
  const feld = (id, typ, name, extra = "") => { const i = `<input id="${id}" type="${typ}" required ${extra}>`; return `<label for="${id}">${name}</label>${typ === "password" ? `<span class="geheim">${i}<button type="button" class="rund" data-tu="passwortZeigen" aria-pressed="false" aria-label="${X().zeigen}" title="${X().zeigen}">${ICON.auge}</button></span>` : i}`; };
  const CODES = { "auth/invalid-credential": "zugang", "auth/wrong-password": "zugang", "auth/user-not-found": "zugang", "auth/invalid-login-credentials": "zugang", "auth/email-already-in-use": "vergeben", "auth/invalid-email": "name", name: "name", "auth/weak-password": "schwach", "auth/too-many-requests": "oft", "auth/network-request-failed": "netz", unavailable: "netz", netz: "netz", code: "code", passwort: "passwort" };
  const fehlerText = e => e?.code === "veraltet" ? A.T().veraltet : X().fehler[CODES[e?.code] || (navigator.onLine === false ? "netz" : "sonst")];
  A.ANSICHT.konto = () => {
    const x = X(), fuss = fehler ? `<p class="fehler" role="alert">${fehler}</p>` : "", knopf = (t, tu = "") => `<button class="voll breit"${tu ? ` data-tu="${tu}"` : ` type="submit"`}${laeuft ? " disabled" : ""}>${laeuft ? x.moment : t}</button>`;
    let innen;
    if (warten) innen = `<p>${x.fremdFrage}</p><button class="voll breit" data-tu="fremd" data-id="1"${laeuft ? " disabled" : ""}>${x.fremdJa}</button><button class="breit" data-tu="fremd" data-id=""${laeuft ? " disabled" : ""}>${x.fremdNein}</button><p class="leise klein">${x.fremdText}</p>${fuss}`;
    else if (wer && art === "loeschen") innen = `<form id="kontoform" class="konto"><p>${x.loeschenFrage}</p>${feld("pw", "password", x.passwort, 'autocomplete="current-password"')}${fuss}${knopf(x.loeschenJa)}</form><button class="text" data-tu="kontoArt" data-id="anmelden">${x.behalten}</button>`;
    else if (wer) innen = `<p><strong>${esc(name(wer))}</strong></p><p class="leise" role="status">${offen.size && navigator.onLine === false ? x.ausstehend : x.drin}</p>${fuss}<button class="breit" data-tu="abmelden"${laeuft ? " disabled" : ""}>${laeuft ? x.moment : x.abmelden}</button><button class="text" data-tu="kontoArt" data-id="loeschen">${x.loeschen}</button>`;
    else {
      const neu = art === "neu", code = art === "code";
      innen = `<p class="leise">${code ? x.codeFehlt : x.wozu}</p><form id="kontoform" class="konto">
      ${neu || code ? feld("code", "text", x.code, `autocomplete="off" autocapitalize="none" spellcheck="false" value="${esc(einladung || "")}"`) : ""}
      ${code ? "" : feld("name", "text", x.name, 'autocomplete="username" autocapitalize="none" spellcheck="false"') + feld("pw", "password", neu ? x.passwortNeu : x.passwort, `autocomplete="${neu ? "new" : "current"}-password"${neu ? ' minlength="8"' : ""}`) + (neu ? `<p class="leise">${x.merkDir}</p>` : "")}${fuss}${fehler && fehler === x.fehler.zugang ? `<p class="leise klein">${x.vergessen}</p>` : ""}${knopf(code ? x.weiter : neu ? x.neu : x.anmelden)}</form>
      <button class="text" data-tu="kontoArt" data-id="${neu || code ? "anmelden" : "neu"}">${neu || code ? x.schonEins : x.nochKeins}</button>`;
    }
    return `${kopf(wer ? x.konto : art === "neu" ? x.neu : x.anmelden, A.gewaehlt() && A.stufe() ? "einstellungen" : "start")}<section class="blatt">${innen}</section>`;
  };
  // Eingaben bleiben stehen, wenn die Ansicht wegen eines Fehlers neu gezeichnet wird
  const zeigen = () => { const alt = [...document.querySelectorAll("#kontoform input")].map(i => [i.id, i.value]); A.zeigen(); for (const [id, v] of alt) { const i = document.getElementById(id); if (i && v) i.value = v; } };
  async function tun(f) {
    if (laeuft) return;
    laeuft = true; fehler = ""; zeigen();
    try { await firebase(); await f(); } catch (e) { fehler = fehlerText(e); }
    laeuft = false; if (A.ansicht() === "konto") zeigen();
  }
  async function einlassen(u, code) {
    try { await fb.schreiben(`mitglieder/${u.uid}`, { code }); } catch (e) { throw e?.code === "permission-denied" ? { code: "code" } : e; }
  }
  async function fertig(neu) {
    art = "anmelden"; gast = true; warten = true; merken();
    try { if (A.hatStand(S.docs) && (merker.fremd || (!neu && A.hatStand(await fb.alle(basis()))))) return; } catch (e) { abbrechen(); throw e; }      // erst fragen, siehe TU.fremd
    await hinein(neu);
  }
  async function hinein(neu) { warten = false; merker.an = true; delete merker.fremd; merken(); await abgleich(); A.zeigen({ name: "start" }); A.melden(neu ? X().angelegt : X().angemeldet); }
  const nurGeraet = () => Object.fromEntries(["seite", "modus"].filter(k => S.docs[k]).map(k => [k, S.docs[k]]));
  document.addEventListener("submit", e => {
    if (e.target.id !== "kontoform") return;
    e.preventDefault(); const w = id => document.getElementById(id)?.value ?? "", pw = w("pw"), code = w("code").trim();
    if (wer) return tun(async () => {
      try { await fb.pruefen(pw); } catch (e) { throw CODES[e?.code] === "zugang" ? { code: "passwort" } : e; } const uid = wer.uid;
      for (const id of Object.keys(await fb.alle(basis()))) await fb.entfernen(`${basis()}/${id}`);
      await fb.entfernen(`mitglieder/${uid}`); await fb.weg(); wer = null; fern = null; merker.an = false; merker.fremd = 1; offen.clear(); merken(); art = "anmelden"; A.zeigen({ name: "start" }); A.melden(X().geloescht);
    });
    tun(async () => {
      if (art === "neu") {
        const { user } = await fb.neu(adresse(w("name")), pw);
        try { await einlassen(user, code); } catch (f) { try { await fb.weg(); } catch {} throw f; }
        await mitglied(user); return fertig(true);
      }
      if (art === "code") { const u = fb.ich(); if (!u) { art = "anmelden"; return; } await einlassen(u, code); await mitglied(u); return fertig(); }
      const { user } = await fb.anmelden(adresse(w("name")), pw);
      if (await mitglied(user)) return fertig();
      art = "code";
    });
  });
  Object.assign(A.TU, {
    konto() { fehler = ""; if (art !== "code") art = "anmelden"; A.zeigen({ name: "konto" }); },
    kontoArt(b) { art = b.dataset.id; fehler = ""; A.zeigen({ name: "konto" }); },
    abmelden: () => tun(async () => {
      if (!await senden()) { fehler = X().erstSichern; return; }
      await fb.abmelden(); wer = null; fern = null; merker.an = false; offen.clear(); merken(); wunschUrl = null;
      S.docs = nurGeraet(); A.geraetId(true);
      try { const g = JSON.parse(localStorage.getItem(GAST)); if (g) { S.docs = { ...g, ...S.docs }; localStorage.removeItem(GAST); } } catch {}
      A.lokalSichern(); A.umziehen(); A.zeigen({ name: "start" }); A.melden(X().abmeldenGeht);
    }),
    fremd: b => tun(async () => {
      if (!wer) return;
      if (!b.dataset.id) { try { localStorage.setItem(GAST, JSON.stringify(S.docs)); } catch { throw { code: "sonst" }; } S.docs = nurGeraet(); A.geraetId(true); }
      try { await hinein(); } catch (e) { if (!fern) { warten = true; merken(); if (!b.dataset.id) { S.docs = JSON.parse(localStorage.getItem(GAST)); localStorage.removeItem(GAST); A.lokalSichern(); } } throw e; }
    }),
    kontoNeu() { art = "neu"; fehler = ""; A.zeigen({ name: "konto" }); },
    passwortZeigen(b) { const i = b.previousElementSibling, an = i.type === "password"; i.type = an ? "text" : "password"; b.setAttribute("aria-pressed", an); b.innerHTML = an ? ICON.augeZu : ICON.auge; },
    sichern() {
      const d = new Date(), a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify({ art: "vokabeltrainer", v: FORMAT, am: Date.now(), docs: S.docs })], { type: "application/json" }));
      a.download = `lingua-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 6e4); A.melden(X().dateiDa);
    },
    laden: () => document.getElementById("datei").click(),
    async alsApp() { const e = einbau; einbau = null; await e?.prompt(); A.zeigen(); },
  });
  document.addEventListener("change", async e => {
    if (e.target.id !== "datei" || !e.target.files[0]) return;
    try {
      const j = JSON.parse(await e.target.files[0].text()); if (j?.v > FORMAT) return A.veraltet();
      const docs = ["vokabeltrainer", "sprachtrainer", "lieblingsvokabeln"].includes(j?.art) && sauber(j.docs, sprachen); if (!docs || !Object.keys(docs).length) throw 0;
      for (const id in docs) A.speichern(id, zusammen(id, docs[id], S.docs[id], !S.docs[id]?.z));
      A.umziehen();
      A.zeigen({ name: "start" }); A.melden(X().geladen);
    } catch { A.melden(X().falscheDatei); }
  });

  /* ---------- Wörter wünschen: über das Formular, dessen Adresse nur Eingeladene lesen können ---------- */
  // Jeder Wunsch bekommt eine zufällige Kennung. Claude schreibt in kontexte.js dazu, welche Themen daraus wurden, so findet nur diese Seite ihre eigenen wieder.
  const zufall = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), b => "abcdefghijkmnpqrstuvwxyz23456789"[b % 32]).join("");
  let kennung = "", nachgesehen = 0;
  const bitten = () => Object.entries(S.docs.bitten?.l || {}), wartend = () => bitten().filter(([, b]) => b && b.t === undefined && Date.now() - b.z < 14 * 864e5);
  const notieren = (k, b) => A.speichern("bitten", { l: { ...Object.fromEntries(bitten().filter(([, b]) => !b?.o || Date.now() - b.z < 14 * 864e5)), [k]: b } });      // o: nur geöffnet, nicht sicher abgeschickt
  addEventListener("message", e => {
    if (e.origin !== "https://tally.so" || !kennung || !/Tally\.FormSubmitted/.test(typeof e.data === "string" ? e.data : e.data?.event || "")) return;
    notieren(kennung, { z: Date.now() }); kennung = "";
  });
  function einloesen() {
    const da = window.ERFUELLT || {}, x = X(); let themen = [], leer = false;
    for (const [k, b] of wartend()) if (Object.hasOwn(da, k)) { const t = da[k].split(" ").filter(Boolean); notieren(k, { z: b.z, t: da[k] }); if (t.length) themen.push(...t); else leer = true; }
    const neu = themen.length && A.wunschErfuellt(themen);
    if (neu) { if (A.ansicht() === "start") A.zeigen({ name: "start" }); A.melden(x.wunschDa(neu.map(A.themenname).join(", ")), A.T().vorrang, () => { A.vorrangSetzen(neu[0]); A.zeigen(); }); }
    else if (leer) A.melden(x.wunschNein);
  }
  async function nachsehen() {
    if (document.hidden || !wartend().length || Date.now() - nachgesehen < 45e3) return;
    nachgesehen = Date.now();
    try { const s = await (await fetch("kontexte.js", { cache: "no-store" })).text(); if (wartend().some(([k]) => s.includes(`"${k}"`) || s.includes(`${k}:`))) A.melden(X().wunschBereit, A.T().neuLaden, () => location.reload()); } catch {}
  }
  setInterval(nachsehen, 6e4); document.addEventListener("visibilitychange", nachsehen);
  const neuerWunsch = text => { A.wunsch.text = text; kennung = zufall(); if (wer) notieren(kennung, { z: Date.now(), o: 1 }); A.zeigen({ name: "wunsch", von: A.woher() }); };
  A.TU.wunsch = () => neuerWunsch("");
  A.TU.neuesThema = () => neuerWunsch(document.getElementById("themensuche")?.value.trim() || "");
  A.TU.mehr = b => neuerWunsch(A.T().mehrZu(A.themenname(b.dataset.id)) + ": ");
  A.ANSICHT.wunsch = () => {
    const x = X(), titel = x.wunschFrage;
    if (!wer) return `${kopf("", "wunschZurueck")}<section class="blatt"><h1>${titel}</h1><p>${x.wunschZu}</p><button class="voll breit" data-tu="konto">${x.anmelden}</button></section>`;
    if (wunschUrl === null) { wunschUrl = undefined; fb.lesen("intern/wunsch").then(d => { wunschUrl = /^https:\/\/tally\.so\/embed\/\w+$/.test(d?.url || "") ? d.url : ""; }, () => { wunschUrl = ""; setTimeout(() => { wunschUrl ||= null; }, 5000); }).then(() => A.ansicht() === "wunsch" && A.zeigen()); }
    const w = A.wahl(), q = new URLSearchParams({ hideTitle: 1, transparentBackground: 1, alignLeft: 1, frage: x.wunschFrage, text: A.wunsch.text, stufe: A.stufe() || 1, sprache: A.seite(), paar: `${w.von}-${w.nach}`, danke: x.danke, kennung });
    return `${kopf("", "wunschZurueck")}<section class="blatt">${wunschUrl ? "" : `<h1>${titel}</h1>`}<p class="leise">${x.wunschText}</p>${wartend().some(([, b]) => !b.o) ? `<p class="leise"><b>${x.wunschLaeuft}</b></p>` : ""}
    ${wunschUrl ? `<iframe class="formular" title="${esc(titel)}" src="${esc(`${wunschUrl}?${q}`)}"></iframe>` : `<p role="status">${wunschUrl === undefined ? x.moment : x.wunschFehler}</p>`}</section>`;
  };

  /* ---------- Startbildschirm und Offline-Betrieb ---------- */
  let einbau = null; addEventListener("beforeinstallprompt", e => { e.preventDefault(); einbau = e; if (A.ansicht() === "einstellungen") A.zeigen(); });
  const alsApp = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone, ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  if ("serviceWorker" in navigator && !KONFIG.ohneOffline) navigator.serviceWorker.register("sw.js").catch(() => {});
  const DATEI = '<input type="file" id="datei" accept=".json,application/json" hidden>';
  let gebeten = false;
  return {
    anmelden: () => (KONFIG.firebase && !wer ? `<button class="text" data-tu="konto">${X().schonEins}</button>` : "") + (wer ? "" : `<button class="text" data-tu="laden">${X().sicherung}: ${X().oeffnen}</button>${DATEI}`),
    beginnen, geaendert, wuensche: () => !!KONFIG.firebase,
    behalten() { if (!gebeten) { gebeten = true; navigator.storage?.persist?.().catch(() => {}); } },   // der Browser soll die Daten nicht von sich aus löschen
    einstellungen() {
      const x = X();
      return `${KONFIG.firebase ? `<h2>${x.konto}</h2>${wer ? `<button class="zeile" data-tu="konto">${esc(name(wer))}</button>` : `<div class="zwei"><button data-tu="konto" data-id="an">${x.anmelden}</button><button data-tu="kontoNeu">${x.neu}</button></div>`}` : ""}
      ${wer ? "" : `<h2>${x.sicherung}</h2><p class="leise">${x.sicherungText}</p><div class="zwei"><button data-tu="sichern">${x.speichern}</button><button data-tu="laden">${x.oeffnen}</button></div>${DATEI}`}
      ${alsApp() ? "" : einbau ? `<button class="zeile" data-tu="alsApp">${x.app}</button>` : ios ? `<p class="leise">${x.appIos}</p>` : ""}
      <details><summary>${x.daten}</summary><p class="leise">${KONFIG.firebase ? x.datenText : x.datenText.split(/(?<=\.) /)[0]}</p></details>`;
    },
  };
};
window.KONTO.format = FORMAT; window.KONTO.pruefen = { zusammen, teil, sauber, TEXT };
}
