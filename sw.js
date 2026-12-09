// Sovelluksen kuori välimuistiin, rajapintahaut aina verkosta.
const CACHE='hc-1.13.0',NCACHE='hc-ntf';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon.svg','./apple-touch-icon.png',
  './vendor/react.production.min.js','./vendor/react-dom.production.min.js','./vendor/prop-types.min.js','./vendor/Recharts.js','./vendor/htm.umd.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==NCACHE).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('/ntf-schedule.json')||u.pathname.endsWith('/ntf-shown.json'))return;
  // verkko ensin, jotta päivitykset näkyvät heti; välimuisti kun ollaan offline
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))))});

// Ilmoitukset: sovellus kirjoittaa suunnitelman (ntf-schedule.json) välimuistiin; taustatarkistus näyttää erääntyneet.
const HKH=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Helsinki',hour:'numeric',hourCycle:'h23'});
const quiet=(q,t)=>{const[a,b]=q||[22,7];if(a===b)return false;const h=(+HKH.format(new Date(t)))%24+(t%3600e3)/3600e3;return a<b?(h>=a&&h<b):(h>=a||h<b)};
async function checkNtf(){const c=await caches.open(NCACHE);const r=await c.match('./ntf-schedule.json');if(!r)return;const d=await r.json();
  const sr=await c.match('./ntf-shown.json');let seen=sr?await sr.json():[];const now=Date.now();if(quiet(d.q,now))return;
  // ei ilmoitusta, jos sovellus on auki näkyvissä: se hoitaa ilmoitukset itse
  const cl=await self.clients.matchAll({type:'window'});if(cl.some(x=>x.visibilityState==='visible'))return;
  for(const it of d.items||[]){if(now<it.fire||now>=it.end||seen.some(x=>x.g===it.g&&x.start<it.end&&it.start<x.end))continue;
    await self.registration.showNotification(it.title,{body:it.body,tag:it.k,icon:'icon-192.png',badge:'icon-192.png',data:{url:'./#ennuste'}});seen.push({g:it.g,start:it.start,end:it.end})}
  await c.put('./ntf-shown.json',new Response(JSON.stringify(seen.slice(-60))))}
self.addEventListener('periodicsync',e=>{if(e.tag==='hc-ntf')e.waitUntil(checkNtf())});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=new URL((e.notification.data&&e.notification.data.url)||'./',self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{const w=cs.find(x=>x.url.startsWith(self.registration.scope));
    if(w){return w.focus().then(x=>x&&x.navigate?x.navigate(url):null).catch(()=>{})}return self.clients.openWindow(url)}))});
