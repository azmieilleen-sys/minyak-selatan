/* Notifikasi ikon Pengurus Stok. Tidak menyimpan apa-apa halaman. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let m={};try{m=e.data.json()}catch(_){}
  e.waitUntil(self.registration.showNotification(String(m.t||'Pengurus Stok'),{body:String(m.b||''),icon:'icon-192.png',badge:'icon-192.png',tag:m.tag?String(m.tag):undefined,renotify:!!m.tag,data:{v:/^[a-z0-9-]{2,30}$/.test(m.v||'')?m.v:''}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const v=(e.notification.data||{}).v||'';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{const c=L.find(x=>/\/ps\/(index\.html)?([?#].*)?$/.test(x.url));
    if(c){c.postMessage({ps:'pergi',v});return c.focus()}return self.clients.openWindow('./'+(v?'#'+v:''))}))});
