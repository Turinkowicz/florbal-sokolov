// Service worker: aplikace jde otevřít i bez připojení (poslední načtená verze).
// Data turnaje (Firebase) se nikdy nekešují.
const CACHE='florbal-v1';
const SHELL=['./','index.html','config.js','pruvodce.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return; // Firebase, CDN: bez zásahu
  // nejdřív síť (vždy čerstvá verze), při výpadku poslední uložená
  e.respondWith(fetch(r).then(res=>{
    if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(u.search&&r.mode==='navigate'?u.origin+u.pathname:r,cp))}
    return res;
  }).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))));
});
