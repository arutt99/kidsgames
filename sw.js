// Opens the game from the device straight away (so it works offline), then
// fetches the newest version in the background for the next time it is opened.
const CACHE = 'peachy-salon';
const FILES = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE)
    .then(cache => cache.addAll(FILES.map(f => new Request(f, {cache: 'no-cache'}))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', event => {
  const {request} = event, scope = self.registration.scope, url = request.url.split(/[?#]/)[0];
  if (request.method !== 'GET' || !url.startsWith(scope)) return;
  const home = url === scope || url === scope + 'index.html';
  if (!home && !FILES.includes(url.slice(scope.length))) return;
  const key = home ? scope : url;
  const update = fetch(key, {cache: 'no-cache'}).then(async response => {
    if (response.ok) await (await caches.open(CACHE)).put(key, response.clone());
    return response;
  });
  event.waitUntil(update.catch(() => {}));
  event.respondWith(caches.open(CACHE).then(cache => cache.match(key)).then(hit => hit || update));
});
