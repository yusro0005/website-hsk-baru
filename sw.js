const CACHE='hsk3-hsk4-v7';
const ASSETS=['./','./index.html','./styles.css','./app.js','./data.json','./hsk4-data.json','./config.js','./manifest.json','./icon.svg'];
// Pasang versi baru segera, ambil file langsung dari jaringan (bukan cache HTTP lama).
self.addEventListener('install',e=>{
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c=>Promise.all(ASSETS.map(u=>fetch(new Request(u,{cache:'reload'})).then(r=>r.ok?c.put(u,r):null).catch(()=>null)))));
});
// Hapus cache versi lama dan langsung kontrol semua tab yang terbuka.
self.addEventListener('activate',e=>e.waitUntil(
  caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())
));
// Network-first: selalu coba ambil file terbaru; cache hanya dipakai saat offline.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(
    fetch(e.request,{cache:'no-cache'}).then(res=>{
      const copy=res.clone();
      caches.open(CACHE).then(c=>c.put(e.request,copy));
      return res;
    }).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html')))
  );
});
