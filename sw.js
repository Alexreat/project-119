/* Keeps the app working offline. Only ever caches this app's own files. */
const C='p119-3d508ed6c1',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','app-3d508ed6c1.txt'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('p119-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(e.request.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(C),old=await c.match('./');const net=fetch('./',{cache:'no-store'}).then(async r=>{if(!r.ok)return old||r;const t=await r.clone().text(),m=t.match(/app-[0-9a-f]{10}\.txt/);/* switch to a new version only once its app file is stored too */
   if(m&&!(await c.match(m[0]))){const a=await fetch(m[0]);if(!a.ok)return old||r;await c.put(m[0],a)}await c.put('./',r.clone());return r});
  if(!old)return net;return Promise.race([net.catch(()=>old),new Promise(k=>setTimeout(()=>k(old.clone()),2500))])})());return}
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
