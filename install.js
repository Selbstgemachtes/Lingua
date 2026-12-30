// The site as an app on the home screen. Chrome and others on Android ask with a window of their own; on an iPhone only the person
// can do it, so the page shows the steps. This file listens from the start, because the browser makes its offer only once and early.
"use strict";
{
  // The names of buttons and menus are those of each browser in that language, checked against their help pages in December 2026
  const INSTALL_TEXTS = {
    de: {
      install: "Installieren",
      title: "Als App installieren",
      lead: "Öffnet mit einem Tippen, ohne Browserleiste und auch ohne Internet.",
      share27: "Tippe auf die drei Linien in der Adresszeile, dann auf <b>Teilen</b>.",
      share26: "Tippe auf die drei Punkte neben der Adresse, dann auf <b>Teilen</b>.",
      share: "Tippe auf <b>Teilen</b>. Das steht neben der Adresse, unten oder im Menü.",
      home: "Tippe weiter unten auf <b>Zu Home-Bildschirm hinzufügen</b>.",
      add: "Tippe auf <b>Hinzufügen</b>.",
      dots: "Tippe auf die drei Punkte neben der Adresse.",
      chrome: "Tippe auf <b>Installieren und Verknüpfung erstellen</b>. In älteren Versionen heißt es <b>Zum Startbildschirm hinzufügen</b>.",
      firefox: "Tippe auf <b>App zum Startbildschirm hinzufügen</b>.",
      menu: "Öffne das Menü deines Browsers.",
      other: "Tippe auf <b>Installieren</b> oder <b>Zum Startbildschirm hinzufügen</b>. Der Name kann etwas anders sein.",
      confirm: "Bestätige.",
      inside: "Dieses Fenster gehört zu einer anderen App. Öffne die Seite in deinem Browser, zum Beispiel in Safari oder Chrome, und tippe dort auf <b>Installieren</b>.",
      loggedIn: "Melde dich danach einmal in der App an. Dann ist dein Fortschritt auch dort.",
      loggedOut: "Die App startet leer. Dein Fortschritt kommt mit, wenn du dich in der App mit deinem Konto anmeldest oder dort eine Sicherung öffnest.",
    },
    en: {
      install: "Install",
      title: "Install as an app",
      lead: "Opens with one tap, without the browser bar and also without internet.",
      share27: "Tap the three lines in the address bar, then <b>Share</b>.",
      share26: "Tap the three dots beside the address, then <b>Share</b>.",
      share: "Tap <b>Share</b>. It is beside the address, at the bottom or in the menu.",
      home: "Further down, tap <b>Add to Home Screen</b>.",
      add: "Tap <b>Add</b>.",
      dots: "Tap the three dots beside the address.",
      chrome: "Tap <b>Install and create shortcut</b>. In older versions it is <b>Add to Home screen</b>.",
      firefox: "Tap <b>Add app to Home screen</b>.",
      menu: "Open the menu of your browser.",
      other: "Tap <b>Install</b> or <b>Add to Home screen</b>. The name can differ a little.",
      confirm: "Confirm.",
      inside: "This window belongs to another app. Open the page in your browser, such as Safari or Chrome, and tap <b>Install</b> there.",
      loggedIn: "Then log in once inside the app, and your progress is there too.",
      loggedOut: "The app starts empty. Your progress comes along if you log in to your account inside the app or open a backup there.",
    },
    es: {
      install: "Instalar",
      title: "Instalar como app",
      lead: "Se abre con un toque, sin la barra del navegador y también sin internet.",
      share27: "Toca las tres líneas de la barra de direcciones y luego <b>Compartir</b>.",
      share26: "Toca los tres puntos junto a la dirección y luego <b>Compartir</b>.",
      share: "Toca <b>Compartir</b>. Está junto a la dirección, abajo o en el menú.",
      home: "Más abajo, toca <b>Añadir a pantalla de inicio</b>.",
      add: "Toca <b>Añadir</b>.",
      dots: "Toca los tres puntos junto a la dirección.",
      chrome: "Toca <b>Instalar y crear acceso directo</b>. En versiones anteriores se llama <b>Añadir a pantalla de inicio</b>.",
      firefox: "Toca <b>Añadir app a la pantalla de inicio</b>.",
      menu: "Abre el menú de tu navegador.",
      other: "Toca <b>Instalar</b> o <b>Añadir a pantalla de inicio</b>. El nombre puede variar un poco.",
      confirm: "Confirma.",
      inside: "Esta ventana pertenece a otra app. Abre la página en tu navegador, por ejemplo en Safari o Chrome, y toca allí <b>Instalar</b>.",
      loggedIn: "Después, inicia sesión una vez en la app y tu progreso también estará allí.",
      loggedOut: "La app empieza vacía. Conservas tu progreso si inicias sesión con tu cuenta en la app o si abres allí una copia de seguridad.",
    },
    ru: {
      install: "Установить",
      title: "Установить как приложение",
      lead: "Открывается одним касанием, без панели браузера и даже без интернета.",
      share27: "Нажми на три линии в адресной строке, затем <b>Поделиться</b>.",
      share26: "Нажми на три точки рядом с адресом, затем <b>Поделиться</b>.",
      share: "Нажми <b>Поделиться</b>. Эта кнопка рядом с адресом, внизу или в меню.",
      home: "Ниже в списке нажми <b>На экран «Домой»</b>.",
      add: "Нажми <b>Добавить</b>.",
      dots: "Нажми на три точки рядом с адресом.",
      chrome: "Нажми <b>Установить и создать ярлык</b>. В старых версиях это <b>Добавить на главный экран</b>.",
      firefox: "Нажми <b>Добавить приложение на домашний экран</b>.",
      menu: "Открой меню браузера.",
      other: "Нажми <b>Установить</b> или <b>Добавить на главный экран</b>. Название может немного отличаться.",
      confirm: "Подтверди.",
      inside: "Это окно принадлежит другому приложению. Открой страницу в своём браузере, например в Safari или Chrome, и нажми там <b>Установить</b>.",
      loggedIn: "Потом один раз войди в аккаунт в приложении, и твой прогресс будет и там.",
      loggedOut: "Сначала приложение пустое. Прогресс появится, если войти там в свой аккаунт или открыть резервную копию.",
    },
    fr: {
      install: "Installer",
      title: "Installer comme application",
      lead: "S'ouvre d'un geste, sans la barre du navigateur et même sans internet.",
      share27: "Touche les trois lignes dans la barre d'adresse, puis <b>Partager</b>.",
      share26: "Touche les trois points à côté de l'adresse, puis <b>Partager</b>.",
      share: "Touche <b>Partager</b>. C'est à côté de l'adresse, en bas ou dans le menu.",
      home: "Plus bas, touche <b>Sur l'écran d'accueil</b>.",
      add: "Touche <b>Ajouter</b>.",
      dots: "Touche les trois points à côté de l'adresse.",
      chrome: "Touche <b>Installer et créer un raccourci</b>. Dans les anciennes versions, c'est <b>Ajouter à l'écran d'accueil</b>.",
      firefox: "Touche <b>Ajouter l'application à l'écran d'accueil</b>.",
      menu: "Ouvre le menu de ton navigateur.",
      other: "Touche <b>Installer</b> ou <b>Ajouter à l'écran d'accueil</b>. Le nom peut varier un peu.",
      confirm: "Confirme.",
      inside: "Cette fenêtre appartient à une autre application. Ouvre la page dans ton navigateur, par exemple Safari ou Chrome, et touche <b>Installer</b> là-bas.",
      loggedIn: "Connecte-toi ensuite une fois dans l'application, et ta progression y sera aussi.",
      loggedOut: "L'application démarre vide. Tu retrouves ta progression si tu t'y connectes avec ton compte ou si tu y ouvres une sauvegarde.",
    },
    it: {
      install: "Installa",
      title: "Installa come app",
      lead: "Si apre con un tocco, senza la barra del browser e anche senza internet.",
      share27: "Tocca le tre linee nella barra degli indirizzi, poi <b>Condividi</b>.",
      share26: "Tocca i tre puntini accanto all'indirizzo, poi <b>Condividi</b>.",
      share: "Tocca <b>Condividi</b>. È accanto all'indirizzo, in basso o nel menu.",
      home: "Più in basso, tocca <b>Aggiungi alla schermata Home</b>.",
      add: "Tocca <b>Aggiungi</b>.",
      dots: "Tocca i tre puntini accanto all'indirizzo.",
      chrome: "Tocca <b>Installa e crea scorciatoia</b>. Nelle versioni precedenti è <b>Aggiungi a schermata Home</b>.",
      firefox: "Tocca <b>Aggiungi app alla schermata principale</b>.",
      menu: "Apri il menu del tuo browser.",
      other: "Tocca <b>Installa</b> o <b>Aggiungi a schermata Home</b>. Il nome può essere un po' diverso.",
      confirm: "Conferma.",
      inside: "Questa finestra appartiene a un'altra app. Apri la pagina nel tuo browser, per esempio Safari o Chrome, e tocca lì <b>Installa</b>.",
      loggedIn: "Poi accedi una volta nell'app e i tuoi progressi saranno anche lì.",
      loggedOut: "L'app parte vuota. Ritrovi i tuoi progressi se nell'app accedi al tuo account o apri lì un backup.",
    },
  };
  const has = pattern => pattern.test(navigator.userAgent),
    apple = has(/iPhone|iPad|iPod/) || (has(/Mac/) && navigator.maxTouchPoints > 1),
    android = has(/Android/),
    isApp = !!navigator.standalone || matchMedia("(display-mode: standalone)").matches;
  // Whose steps to show
  const way = (() => {
    if (has(/FBAN|FBAV|Instagram|GSA\/|; wv\)/)) return "inside"; // windows inside other apps can't install anything
    if (apple) {
      if (has(/CriOS|FxiOS|EdgiOS|OPiOS|OPT\/|Ddg|DuckDuckGo/)) return "share";
      const version = +navigator.userAgent.match(/Version\/(\d+)/)?.[1]; // of Safari; the version of the system no longer changes there
      return !version ? "inside" : version >= 27 ? "share27" : version === 26 ? "share26" : "share";
    }
    return has(/Firefox/) ? "firefox" : has(/SamsungBrowser|EdgA|OPR|DuckDuckGo|Ddg/) ? "other" : "chrome";
  })();
  // "installed": Chrome on Android can tell, others only say it at that moment and offer it again after the app was removed.
  // "seen": the steps were opened once, from then on the button is only in the settings. An iPhone never says whether the app is there.
  const NOTE_KEY = "lingua-install";
  // On Android the app shares the storage of its browser: whenever it opens it leaves the time here, and the button stays away for a month
  const APP_KEY = "lingua-app";
  const appSeen = () => {
    try {
      return Date.now() - (+localStorage.getItem(APP_KEY) || 0) < 30 * 864e5;
    } catch {
      return false;
    }
  };
  let note = "",
    offer = null,
    redraw = () => {};
  try {
    note = localStorage.getItem(NOTE_KEY) || "";
    if (isApp) localStorage.setItem(APP_KEY, Date.now());
  } catch {}
  function mark(value) {
    if (value === note) return;
    note = value;
    try {
      localStorage.setItem(NOTE_KEY, value);
    } catch {}
  }
  let fresh = false; // just installed: Chrome needs a moment until it finds the app
  async function look() {
    if (!android || isApp || fresh || !navigator.getInstalledRelatedApps) return;
    try {
      const found = (await navigator.getInstalledRelatedApps()).length > 0;
      if (found === (note === "installed") || (!found && way !== "chrome")) return;
      mark(found ? "installed" : "seen");
      redraw();
    } catch {} // not allowed here, such as in a frame
  }
  document.addEventListener("visibilitychange", () => document.hidden || look());
  look();
  addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    if (isApp) return;
    offer = e;
    try {
      localStorage.removeItem(APP_KEY); // offered again, so the app is gone
    } catch {}
    if (note === "installed") mark("seen");
    redraw();
  });
  addEventListener("storage", e => e.key === APP_KEY && redraw());
  addEventListener("appinstalled", () => {
    offer = null;
    fresh = true;
    setTimeout(() => (fresh = false), 6e4);
    mark("installed");
    redraw();
  });
  const ICON = {
    share: '<path d="M12 15V3.5M8 7l4-4 4 4M8.5 10H6v10.5h12V10h-2.5"/>',
    add: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/>',
    down: '<path d="M12 4v10.5M7.5 10.5l4.5 4.5 4.5-4.5M5 19.5h14"/>',
    dots: '<path d="M12 5.5v.01M12 12v.01M12 18.5v.01" stroke-width="3.5"/>',
  };
  const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[name]}</svg>`;

  window.INSTALL = A => {
    const X = () => INSTALL_TEXTS[A.siteLanguage()];
    // On phones and tablets, in a browser. On a computer the browser's own menu is enough
    const possible = () => (apple || android) && !isApp && note !== "installed" && !(way !== "chrome" && appSeen()) && window.top === window;
    let from = "start"; // where the steps were opened
    redraw = () => ["start", "settings", "install"].includes(A.view()) && A.show();
    A.VIEWS.install = () => {
      const x = X(),
        steps = {
          share27: [["share27", "share"], ["home", "add"], ["add"]],
          share26: [["share26", "share"], ["home", "add"], ["add"]],
          share: [["share", "share"], ["home", "add"], ["add"]],
          chrome: [["dots", "dots"], ["chrome", "add"], ["confirm"]],
          firefox: [["dots", "dots"], ["firefox", "add"], ["confirm"]],
          other: [["menu"], ["other", "add"], ["confirm"]],
        }[way];
      const how = offer
        ? `<button class="full wide" data-action="install">${x.install}</button>`
        : steps
          ? `<ol class="steps">${steps.map(([text, sign]) => `<li><span>${x[text]}</span>${sign ? icon(sign) : ""}</li>`).join("")}</ol>`
          : `<p>${x.inside}</p>`;
      return `${A.header(x.title, "installBack")}<section class="sheet install"><p class="quiet">${x.lead}</p>${how}${apple && steps ? `<p>${A.signedIn() ? x.loggedIn : x.loggedOut}</p>` : ""}</section>`;
    };
    A.ACTIONS.install = async () => {
      if (A.view() !== "install") from = A.view() === "settings" ? "settings" : "start";
      if (!offer) {
        mark("seen");
        return A.show({ name: "install" });
      }
      const e = offer;
      offer = null; // the browser shows its window only once for each offer
      mark("seen");
      await e.prompt();
      redraw();
    };
    A.ACTIONS.installBack = () => A.ACTIONS[from]();
    return {
      // Small in the bar at the top until it has been used once
      top: () => (possible() && !note ? `<button class="installButton" data-action="install" aria-label="${X().title}">${icon("down")}<span>${X().install}</span></button>` : ""),
      link: () => (possible() ? `<button class="text" data-action="install">${X().title}</button>` : ""),
      row: () => (possible() ? `<button class="row" data-action="install">${X().title}</button>` : ""),
    };
  };
  window.INSTALL.TEXTS = INSTALL_TEXTS;
}
