/* Offline shell for the medical word game. */
const CACHE = 'mw-game-v6';
const SHELL = ['./', 'index.html', 'style.css', 'content-a.js', 'content-b.js', 'content-c.js', 'content-d.js', 'content-e.js', 'content-f.js', 'art.js', 'app.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', (event) => {
    event.waitUntil((async () => {
        const cache = await caches.open(CACHE);
        await Promise.all(SHELL.map((path) => cache.add(new URL(path, self.registration.scope).toString()).catch(() => {})));
        await self.skipWaiting();
    })());
});

self.addEventListener('activate', (event) => {
    event.waitUntil((async () => {
        const keys = await caches.keys();
        await Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)));
        await self.clients.claim();
    })());
});

self.addEventListener('fetch', (event) => {
    const request = event.request;
    if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
    event.respondWith((async () => {
        const cache = await caches.open(CACHE);
        const cached = await cache.match(request, { ignoreSearch: true });
        if (cached) {
            fetch(request).then((response) => {
                if (response && response.ok) cache.put(request, response.clone());
            }).catch(() => {});
            return cached;
        }
        try {
            const response = await fetch(request);
            if (response && response.ok) cache.put(request, response.clone());
            return response;
        } catch (error) {
            if (request.mode === 'navigate') {
                const shell = await cache.match('index.html', { ignoreSearch: true }) || await cache.match('./', { ignoreSearch: true });
                if (shell) return shell;
            }
            throw error;
        }
    })());
});
