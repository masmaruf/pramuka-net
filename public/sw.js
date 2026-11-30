const CACHE_NAME = "pramuka-v2";
const OFFLINE_URL = "/";
const authPaths = new Set(["/login", "/register", "/profil", "/admin", "/kirim-artikel", "/baca"]);

const PRECACHE_URLS = [
  "/",
  "/artikel",
  "/badge",
  "/leaderboard",
  "/icons/icon.svg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k.startsWith("pramuka-") && k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, "") || "/";
  if (request.method !== "GET" || url.origin !== self.location.origin ||
      path === "/api" || path.startsWith("/api/") || authPaths.has(path)) return;

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok && !response.redirected && !/private|no-store/i.test(response.headers.get("Cache-Control") ?? "")) {
          const clone = response.clone();
          event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.put(request, clone)).catch(() => undefined));
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(request, { cacheName: CACHE_NAME });
        if (cached) return cached;
        return request.mode === "navigate"
          ? await caches.match(OFFLINE_URL, { cacheName: CACHE_NAME }) ?? Response.error()
          : Response.error();
      })
  );
});
