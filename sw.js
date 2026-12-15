// Hühner Hugos App – Hintergrundskript
// 1. Hält die Hülle (Startseite, Symbole) im Speicher, damit die App schnell startet.
//    Die Kunden-App selbst kommt immer frisch von Google und wird nicht gespeichert.
// 2. Empfängt Benachrichtigungen über Firebase, auch wenn die App geschlossen ist.
const CACHE = "hh-app-v3";
const FILES = ["./", "./index.html", "./config.js", "./manifest.webmanifest", "./manifest-ios.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/logo-560.png", "./icons/apple-touch-icon.png", "./icons/favicon-64.png"];

importScripts("config.js");
const CFG = self.HH_CONFIG || {};
if (CFG.firebase && CFG.firebase.apiKey) {
  try {
    importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js", "https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js");
    firebase.initializeApp(CFG.firebase);
    firebase.messaging();   // zeigt Nachrichten mit Titel und Text von selbst an
  } catch (e) { /* ohne Internet beim Start: Benachrichtigungen dann beim nächsten Mal */ }
}

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

// Tippen auf eine Benachrichtigung: App öffnen (oder nach vorne holen)
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = new URL("./", self.location.href).href;
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
    for (const c of list) if (c.url.startsWith(url) && "focus" in c) return c.focus();
    return self.clients.openWindow(url);
  }));
});

// Eigene Dateien: erst aus dem Netz (damit Änderungen sofort ankommen), sonst aus dem Speicher
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match("./index.html")))
  );
});
