// Service worker : l'application s'ouvre vite et reste utilisable avec une connexion faible.
const CACHE = "fc-202612051547";
const SHELL = ["/", "/index.html", "/joyau.html", "/manifest-joyau.webmanifest", "/joyau-192.png", "/app.css?v=202612051547", "/app.js?v=202612051547", "/config.js?v=202612051547", "/preact.umd.js", "/hooks.umd.js", "/htm.umd.js", "/supabase.js", "/manifest.webmanifest", "/icon-192.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return; // Supabase et polices : toujours en direct
  if (e.request.mode === "navigate") { const page = u.pathname.startsWith("/joyau") ? "/joyau.html" : "/index.html"; e.respondWith(fetch(e.request).catch(() => caches.match(page))); return; }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return res; })));
});

// Notifications : affichage et ouverture de l'application au bon endroit
self.addEventListener("push", e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.title || "Force Chrétienne", {
    body: d.body || "", icon: String(d.url || "").startsWith("/joyau") ? "/joyau-192.png" : "/icon-192.png", badge: String(d.url || "").startsWith("/joyau") ? "/joyau-192.png" : "/icon-192.png", tag: d.tag || undefined, renotify: !!d.tag, data: { url: d.url || "/" }
  }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || "/";
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
    const joyau = url.startsWith("/joyau");
    for (const c of list) { const u = new URL(c.url); if (u.origin === self.location.origin && u.pathname.startsWith("/joyau") === joyau) { c.postMessage({ type: "open", url }); return c.focus(); } }
    return self.clients.openWindow(url);
  }));
});
