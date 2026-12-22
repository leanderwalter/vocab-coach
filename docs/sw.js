/* Offline cache. The page comes from the network first (so updates arrive at once), everything else from the cache. */
const V='vocab-3e7cc14835b5',CORE=['./','./data-fddd28d5db.json','./manifest.webmanifest','./icon-192.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('vocab-')&&x!==V&&x!=='vocab-fonts').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.open('vocab-fonts').then(c=>c.match(q).then(h=>h||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone());return r}))));return}
 if(u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
 if(q.mode==='navigate'){const net=fetch(q).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put('./',c))}return r});
  e.respondWith(Promise.race([net,new Promise((_,j)=>setTimeout(j,4000))]).catch(()=>caches.match('./',{ignoreSearch:true}).then(h=>h||net)));return}
 e.respondWith(caches.match(q).then(h=>h||fetch(q).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(q,c))}return r})))});
