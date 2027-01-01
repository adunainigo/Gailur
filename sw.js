// Hace que la app abra sin cobertura y recuerda los mapas ya vistos.
const APP = 'mendix-app-5', VISTO = 'mendix-visto', TOPE = 1500;
const CDN = 'https://cdn.jsdelivr.net/npm/';
const BASE = ['./', 'manifest.webmanifest', 'icono-192.png',
  CDN + 'maplibre-gl@5.24.1/dist/maplibre-gl.css', CDN + 'maplibre-gl@5.24.1/dist/maplibre-gl.js',
  CDN + 'leaflet@1.9.4/dist/leaflet.css', CDN + 'leaflet@1.9.4/dist/leaflet.js',
  CDN + '@fontsource/barlow@5/latin.css', CDN + '@fontsource/barlow@5/latin-600.css', CDN + '@fontsource/barlow-condensed@5/latin-600.css'];

self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(APP);
  await c.addAll(BASE);
  // las letras que piden las hojas de estilo
  for (const h of BASE.filter(u => u.includes('@fontsource'))) {
    const css = await (await c.match(h)).text();
    const base = h.slice(0, h.lastIndexOf('/') + 1);
    await Promise.all([...css.matchAll(/url\(\.\/(files\/[^)]+\.woff2)\)/g)].map(m => c.add(base + m[1]).catch(() => {})));
  }
  self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('mendix-app-') && k !== APP) await caches.delete(k);
  await self.clients.claim();
})()));

let puestas = 0;
async function recuerda(nombre, req, res) {
  // solo respuestas legibles: las opacas ocupan muchísimo
  if (!res.ok || res.type === 'opaque') return;
  try {
    const c = await caches.open(nombre);
    await c.put(req, res);
    if (nombre === VISTO && ++puestas % 100 === 0) {
      const ks = await c.keys();
      for (const k of ks.slice(0, Math.max(0, ks.length - TOPE))) await c.delete(k);
    }
  } catch (e) { /* sin espacio: se sigue sin guardar */ }
}

self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== 'GET' || !u.protocol.startsWith('http')) return;
  const nuestra = u.origin === location.origin;
  // Leaflet pide algunas teselas sin CORS: esas pasan de largo
  if (!nuestra && q.mode !== 'cors') return;
  e.respondWith((async () => {
    if (nuestra) {
      // lo propio, siempre lo último si hay red
      try {
        const r = await fetch(q.mode === 'navigate' ? q.url : q, {cache: 'no-cache'});
        e.waitUntil(recuerda(APP, q.mode === 'navigate' ? './' : q, r.clone()));
        return r;
      } catch (err) {
        const g = await caches.match(q.mode === 'navigate' ? './' : q);
        if (g) return g;
        throw err;
      }
    }
    const g = await caches.match(q.url);
    if (g) return g;
    const r = await fetch(q);
    e.waitUntil(recuerda(u.host === 'cdn.jsdelivr.net' ? APP : VISTO, q.url, r.clone()));
    return r;
  })());
});
