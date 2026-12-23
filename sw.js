// Opens the games from the device straight away (so they work offline), then
// fetches the newest version in the background for the next time each is opened.
importScripts('games.js');
const CACHE = 'kids-games';
const FILES = ['./', 'games.js', 'fredoka.woff2', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png',
  ...self.GAMES.flatMap(game => [game.folder + '/', game.folder + '/cover.jpg'])];
const URLS = new Set(FILES.map(file => new URL(file, self.registration.scope).href));

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE)
    .then(cache => cache.addAll([...URLS].map(url => new Request(url, {cache: 'no-cache'}))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => event.waitUntil(
  // 'peachy-salon' is the cache from when the salon was the only game here.
  caches.delete('peachy-salon').then(() => self.clients.claim())));

self.addEventListener('fetch', event => {
  const {request} = event;
  if (request.method !== 'GET') return;
  const key = request.url.split(/[?#]/)[0].replace(/\/index\.html$/, '/');
  if (!URLS.has(key)) return;
  const update = fetch(key, {cache: 'no-cache'}).then(async response => {
    if (response.ok) await (await caches.open(CACHE)).put(key, response.clone());
    return response;
  });
  event.waitUntil(update.catch(() => {}));
  event.respondWith(caches.open(CACHE).then(cache => cache.match(key)).then(hit => hit || update));
});
