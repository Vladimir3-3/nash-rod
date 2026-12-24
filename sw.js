// Уведомления и кнопка «Поделиться» на Android. Страницы и данные семьи здесь не хранятся.
addEventListener('install',()=>skipWaiting());addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('push',e=>e.waitUntil(registration.showNotification('Наш род',{body:'Родные поделились новым',icon:'icon-192.png',badge:'icon-192.png',tag:'rod',lang:'ru'})));
addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>{const c=l.find(x=>x.url.startsWith(registration.scope));return c?c.focus():clients.openWindow('./')}))});
addEventListener('fetch',e=>{if(e.request.method!='POST'||!new URL(e.request.url).pathname.endsWith('/share'))return;
 e.respondWith((async()=>{try{const f=await e.request.formData(),c=await caches.open('rod-share'),L=f.getAll('files').filter(x=>x&&x.size);for(const k of await c.keys())await c.delete(k);await c.put('m',new Response(JSON.stringify({t:f.get('title')||'',x:[f.get('text'),f.get('url')].filter(Boolean).join('\n'),n:L.map(x=>[x.name,x.type])})));let i=0;for(const x of L.slice(0,10))await c.put('f'+i++,new Response(x))}catch{}return Response.redirect('./#share',303)})())});
