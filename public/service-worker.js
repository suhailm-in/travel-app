// Name of cache
const CACHE_NAME = "pwa-cache-v1";

// List of files to cache (you can adjust this)
const urlsToCache = ["/", "/index.html", "/manifest.json", "/favicon.ico"];

// Install service worker and cache files
self.addEventListener("install", (event) => {
    event.waitUntil(
        caches
            .open(CACHE_NAME)
            .then((cache) => cache.addAll(urlsToCache))
            .then(() => self.skipWaiting())
    );
});

// Activate service worker and remove old caches
self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) =>
            Promise.all(
                cacheNames.map((name) => {
                    if (name !== CACHE_NAME) {
                        return caches.delete(name);
                    }
                })
            )
        )
    );
    self.clients.claim();
});

// Fetch requests and serve from cache if available
self.addEventListener("fetch", (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => {
            // Serve from cache or fetch from network
            return response || fetch(event.request);
        })
    );
});
 