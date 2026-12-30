const V='garage-1.2',F=['./','index.html','start.js','garage.enc','config.js','vendor/inter-latin-wght-normal.woff2','vendor/inter-latin-ext-wght-normal.woff2','manifest.webmanifest','ikona-192.png','ikona-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>Promise.all(F.map(async u=>{const r=await fetch(u+'?v='+V,{cache:'reload'});if(!r.ok)throw 0;await c.put(u,r)})))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('garage-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('message',e=>{if(e.data==='nowa')self.skipWaiting()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||/\/panel\./.test(u.pathname))return;e.respondWith(caches.open(V).then(c=>c.match(e.request.mode==='navigate'?'index.html':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
