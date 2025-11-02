self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open('vr-teleport-cache').then((cache) => {
            return cache.addAll(['/', '/index.html', '/js/main.js', '/manifest.json']);
        })
    );
    console.log('Service Worker installed.');
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => response || fetch(event.request))
    );
});
