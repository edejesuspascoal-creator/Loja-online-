const C='loja-v1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['admin.html','manifest.webmanifest'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;e.respondWith(fetch(e.request).then(r=>{const x=r.clone();caches.open(C).then(c=>c.put(e.request,x));return r}).catch(()=>caches.match(e.request)))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){d={title:'Nova encomenda',body:e.data?e.data.text():''}}
 e.waitUntil(self.registration.showNotification(d.title||'Nova encomenda',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',data:{url:d.url||'./admin.html'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=e.notification.data?.url||'./admin.html';
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{for(const c of list)if(c.url.includes('admin.html')&&'focus' in c)return c.focus();if(clients.openWindow)return clients.openWindow(url)}))});
