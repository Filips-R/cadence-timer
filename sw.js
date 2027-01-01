const key='cadence-v13';self.addEventListener('install',event=>event.waitUntil(caches.open(key).then(c=>c.addAll(['./index.html','./manifest.webmanifest'])).then(()=>self.skipWaiting())));self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));self.addEventListener('fetch',event=>{const r=event.request;if(r.method==='GET'&&r.url.startsWith(self.registration.scope))event.respondWith(caches.open(key).then(async c=>{if(r.mode==='navigate'){try{const res=await fetch(r);if(res.ok)await c.put('./index.html',res.clone());return res}catch{return await c.match('./index.html')||Response.error()}}return await c.match(r)||fetch(r)}))});
self.addEventListener('push', event=>{
 let message={title:'Cadence',body:'Time for a desk break.',tag:'cadence-desk-break'};
 try{message={...message,...event.data.json()}}catch{}
 // iOS automatically adds "from Cadence"; use a useful title instead.
 if(message.tag==='cadence-desk-break'){message.title='Time for a desk break';message.body='Time to get up and move!'}
 else if(message.tag==='cadence-workout-reminder'){message.title='Workout reminder'}
 else if(message.tag==='cadence-test'){message.title='Test notification'}
 event.waitUntil(self.registration.showNotification(message.title,{body:message.body,tag:message.tag,data:{url:'./'},renotify:true}));
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 event.waitUntil((async()=>{const url=new URL('./',self.registration.scope).href;const tabs=await self.clients.matchAll({type:'window',includeUncontrolled:true});const tab=tabs.find(c=>c.url.startsWith(self.registration.scope));if(tab){await tab.focus();return}await self.clients.openWindow(url)})());
});
