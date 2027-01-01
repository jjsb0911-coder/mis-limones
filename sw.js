// Guarda la app en el celular para que abra al instante, con o sin internet.
// Al publicar cambios hay que subir este número y el de index.html (VERSION).
const VERSION='7',CACHE='limones-v'+VERSION;
const ARCHIVOS=['./','index.html','manifest.json','icon-180.png','icon-192.png','icon-512.png','foto.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARCHIVOS.map(a=>new Request(a,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith('limones-')&&k!==CACHE)await caches.delete(k);
  await self.clients.claim();
  for(const c of await self.clients.matchAll())c.postMessage({version:VERSION});
})()));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.open(CACHE).then(c=>c.match(r.mode==='navigate'?'index.html':r)).then(h=>h||fetch(r)));
});
