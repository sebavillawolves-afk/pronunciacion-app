// Guarda la app en el teléfono para usarla sin internet.
// Al cambiar cualquier archivo, sube el número de versión.
const VERSION = 'v65';
const CACHE = 'pronunciacion-' + VERSION;
// Episodios descargados por el usuario. No lleva versión: se conservan al actualizar la app.
const AUDIO = 'podcast-audio';
// Frases de Habla real (Práctica): la app las guarda sola la primera vez que se abre con internet.
const HABLA = 'habla-audio';
// Voz grabada de las palabras: el usuario la descarga con un botón y la app la lee directo del caché.
const VOZ = 'voz-audio';
// Voz grabada de las frases: igual que la anterior, en una descarga aparte.
const FRASES = 'frases-audio';
// Voz grabada de números y nombres: otra descarga igual. ("conjuga-audio", de la v35, se borra sola: ya no se usa.)
const NUMEROS = 'numeros-audio';
// Grabaciones corregidas: archivos chicos que la app baja sola y que reemplazan a los originales.
const MEJORAS = 'mejoras-audio';
// Voz de los ejercicios nuevos (Palabras engañosas, Errores típicos, Situaciones, Verbos con partícula, Armar la frase, Preguntar bien, Entonación): archivos chicos que la app baja sola.
const EXTRA = 'extra-audio';
const FILES = ['./', './index.html', './manifest.webmanifest',
  './icons/apple-touch-icon.png', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => ![CACHE, AUDIO, HABLA, VOZ, FRASES, NUMEROS, MEJORAS, EXTRA].includes(k)).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Episodios: si está descargado, sale del teléfono; si no, de internet (sin guardarlo).
// El iPhone pide el audio por trozos (Range) y exige una respuesta 206.
async function audio(req) {
  const c = await caches.open(AUDIO);
  const res = await c.match(req.url, { ignoreVary: true })
    || await (await caches.open(HABLA)).match(req.url, { ignoreVary: true });
  if (!res) return fetch(req);
  const blob = await res.blob(), size = blob.size;
  const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get('range') || '');
  const head = { 'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes' };
  if (!m || (!m[1] && !m[2])) return new Response(blob, { headers: { ...head, 'Content-Length': String(size) } });
  const start = m[1] ? +m[1] : Math.max(0, size - +m[2]);
  const end = m[1] && m[2] ? Math.min(+m[2], size - 1) : size - 1;
  if (start >= size || start > end) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  return new Response(blob.slice(start, end + 1, 'audio/mpeg'), { status: 206, statusText: 'Partial Content',
    headers: { ...head, 'Content-Length': String(end - start + 1), 'Content-Range': `bytes ${start}-${end}/${size}` } });
}

// Responde desde el teléfono al instante y, si hay internet, actualiza en segundo plano.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (new URL(e.request.url).pathname.includes('/audio/')) { e.respondWith(audio(e.request)); return; }
  e.respondWith(caches.open(CACHE).then(async cache => {
    const cached = await cache.match(e.request, { ignoreSearch: true });
    const network = fetch(e.request).then(res => {
      if (res && res.ok) cache.put(e.request, res.clone());
      return res;
    }).catch(() => cached);
    return cached || network;
  }));
});
