// Уведомления, кнопка «Поделиться» на Android и память для фото: снимок скачивается один раз. При выходе с сайта память стирается
addEventListener('install',()=>skipWaiting());addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('push',e=>e.waitUntil(registration.showNotification('Наш род',{body:'Есть новое: сообщение или ход в игре',icon:'icon-192.png',badge:'icon-192.png',tag:'rod',lang:'ru'})));
addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>{const c=l.find(x=>x.url.startsWith(registration.scope));return c?c.focus():clients.openWindow('./')}))});
addEventListener('fetch',e=>{const m=e.request.method=='GET'&&/\/storage\/v1\/object\/sign\/rod\/(u\/[\w-]+\.jpg)$/.exec(new URL(e.request.url).pathname);
 if(m)return e.respondWith((async()=>{const k=new URL('img/'+m[1],registration.scope).href;let c;try{c=await caches.open('rod-img');const h=await c.match(k);if(h)return h}catch{}
  try{const r=await fetch(e.request.url,{mode:'cors',credentials:'omit',priority:'auto'});if(r.ok&&c)e.waitUntil(c.put(k,r.clone()).catch(()=>{}));return r}catch{return fetch(e.request)}})());
 if(e.request.method!='POST'||!new URL(e.request.url).pathname.endsWith('/share'))return;
 e.respondWith((async()=>{try{const f=await e.request.formData(),c=await caches.open('rod-share'),L=f.getAll('files').filter(x=>x&&x.size);for(const k of await c.keys())await c.delete(k);await c.put('m',new Response(JSON.stringify({t:f.get('title')||'',x:[f.get('text'),f.get('url')].filter(Boolean).join('\n'),n:L.map(x=>[x.name,x.type])})));let i=0;for(const x of L.slice(0,10))await c.put('f'+i++,new Response(x))}catch{}return Response.redirect('./#share',303)})())});
