// Only job: show offline.html when the page itself can't load. Nothing else is cached, so updates are always live.
const C='kk-offline-1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.add(new Request('offline.html',{cache:'reload'}))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kk-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.mode!=='navigate')return;e.respondWith(fetch(e.request).catch(()=>caches.match('offline.html')))});
