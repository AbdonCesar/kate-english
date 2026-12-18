// Cache do app: tudo funciona offline, inclusive os áudios da Kate.
// Só a Conversa livre (IA) e frases sem gravação precisam de internet.
importScripts('audio.js');
const C = 'kate-v12';
const FILES = ['./', 'index.html', 'app.js', 'data.js', 'audio.js', 'style.css', 'manifest.json', 'icon-192.png', 'icon-512.png', 'kate/base.webp', 'kate/wink.webp', 'kate/tongue.webp', 'kate/bite.webp', 'kate/lick.webp', 'kate/point.webp', 'kate/grimace.webp', 'kate/kiss.webp', 'kate/facepalm.webp', 'kate/shout.webp', 'kate/party.webp', 'kate/naughty.webp', ...Object.values(self.AUDIO)];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return; // IA e voz online vão direto pra rede
  // áudios nunca mudam de nome: cache primeiro
  if (u.pathname.includes('/audio/')) { e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))); return; }
  // resto: rede primeiro (pega atualização), cache se estiver offline
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
