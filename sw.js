/* Service worker.
   - Оболочка сайта (html/js/css) кэшируется под версией APP_VERSION — те же URL с ?v=, что в index.html,
     поэтому офлайн работает по-настоящему. Версию меняет scripts/bump-version.js.
   - Картинки знаков и звук — отдельный долгоживущий кэш: отдаём из кэша, при промахе тянем из сети.
   - Новая версия не подменяет старую молча: ждёт сообщения SKIP_WAITING от страницы (тост «Обновить»). */

const APP_VERSION = "mxubgyh9";
const SHELL_CACHE = "forerkort-shell-" + APP_VERSION;
const ASSET_CACHE = "forerkort-assets";

const SHELL_FILES = [
  "./css/styles.css",
  "./js/i18n.js", "./js/icons/signs-svg.js", "./js/scene-kit.js", "./js/data/signs-catalog.js", "./js/data/signs.js",
  "./js/data/situational.js", "./js/data/rules.js", "./js/data/generated.js", "./js/data/sikkerhet.js",
  "./js/data/vocabulary.js", "./js/speech.js", "./js/merge.js", "./js/storage.js", "./js/cloud.js",
  "./js/ui.js", "./js/quiz-engine.js", "./js/app.js", "./js/stats.js", "./js/signbook.js", "./js/pwa.js", "./js/teacher.js", "./js/teacher-ui.js",
  "./js/onboarding.js", "./js/scene3d-lazy.js", "./js/scene3d.js"
];
/* Шрифты и логотип не меняются от версии к версии — лежат в долгоживущем кэше */
const STATIC_ASSETS = ["./js/vendor/three.module.min.js", "./fonts/inter-latin.woff2", "./fonts/inter-cyrillic.woff2", "./icons/logo.svg?i=2"];
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png?i=2"]
  .concat(SHELL_FILES.map(f => f + "?v=" + APP_VERSION));

self.addEventListener("install", e => {
  e.waitUntil(Promise.all([
    caches.open(SHELL_CACHE).then(c => c.addAll(SHELL)),
    caches.open(ASSET_CACHE).then(c => c.addAll(STATIC_ASSETS)).catch(() => {})
  ]));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== SHELL_CACHE && k !== ASSET_CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", e => {
  if (e.data && e.data.type === "SKIP_WAITING") self.skipWaiting();
});

function isAsset(url) {
  if (url.pathname.includes("/js/icons/")) return false;   /* это код, а не картинки */
  return /\/(img|audio|icons|fonts|vendor)\//.test(url.pathname);
}

/* Звук и картинки: кэш, потом сеть.
   Safari (iPhone) просит звук кусками (заголовок Range) и не принимает в ответ целый файл с кодом 200:
   на запрос с Range из кэша отдаём нужный кусок с кодом 206. */
async function assetResponse(req) {
  const c = await caches.open(ASSET_CACHE);
  const range = req.headers.get("range");
  const hit = await c.match(req.url);
  if (hit) return range ? rangeFrom(hit, range) : hit;
  if (range) {
    /* в кэше нет: берём файл целиком, кладём в кэш и отдаём нужный кусок */
    try {
      const full = await fetch(req.url);
      if (full.status === 200) { c.put(req.url, full.clone()); return rangeFrom(full, range); }
      return full;
    } catch (e) { return fetch(req); }
  }
  const res = await fetch(req);
  if (res.status === 200) c.put(req, res.clone());
  return res;
}
async function rangeFrom(res, header) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!m || (m[1] === "" && m[2] === "")) return res;
  const buf = await res.clone().arrayBuffer();
  const size = buf.byteLength;
  let start, end;
  if (m[1] === "") { start = Math.max(0, size - Number(m[2])); end = size - 1; }
  else { start = Number(m[1]); end = m[2] === "" ? size - 1 : Math.min(Number(m[2]), size - 1); }
  if (start >= size || start > end) {
    return new Response(null, { status: 416, headers: { "Content-Range": "bytes */" + size } });
  }
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    headers: {
      "Content-Type": res.headers.get("Content-Type") || "application/octet-stream",
      "Content-Range": "bytes " + start + "-" + end + "/" + size,
      "Content-Length": String(end - start + 1),
      "Accept-Ranges": "bytes"
    }
  });
}

self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return;

  if (isAsset(url)) {
    /* картинки и звук: сначала кэш, потом сеть */
    e.respondWith(assetResponse(e.request));
    return;
  }

  /* оболочка: сначала сеть (свежие данные), запасной вариант — кэш */
  const fresh = /\.(html|js|css|webmanifest)$/.test(url.pathname) || url.pathname.endsWith("/");
  e.respondWith(
    fetch(fresh ? new Request(e.request, { cache: "no-cache" }) : e.request).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(SHELL_CACHE).then(c => c.put(e.request, copy)); }
      return res;
    }).catch(() =>
      caches.match(e.request)
        .then(hit => hit || caches.match(e.request, { ignoreSearch: true }))
        .then(hit => hit || (e.request.mode === "navigate" ? caches.match("./index.html") : undefined))
    )
  );
});
