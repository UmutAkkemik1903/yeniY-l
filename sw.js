// Bir kez izlenen video internetsiz de açılsın diye (yalnız şifreli hâli saklanır)
const C='yy2027-0-6e1b009281_1-3dbd4886a9_2-74b1d5957d_3-8f3818791d',KABUK=['./','manifest.webmanifest','ikon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(KABUK)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('yy2027-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const sakla=(q,r)=>{if(r.ok&&r.status===200){const k=r.clone();return caches.open(C).then(c=>c.put(q,k)).catch(()=>{}).then(()=>r)}return r};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(u.pathname.includes('/film/')?caches.match(q).then(r=>r||fetch(q).then(r=>sakla(q,r))):fetch(q).then(r=>sakla(q,r)).catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||caches.match('./'))))});
