const cache='weniger-v3'
const files=['./','index.html','style.css','app.js','objects.js','watch.js','core.js','tz.js','suncalc.js','app.webmanifest','icon.png','world.svg','studie.wav']
self.addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('weniger-')&&k!==cache).map(k=>caches.delete(k)))).then(()=>clients.claim())))
self.addEventListener('fetch',e=>{
 const r=e.request
 if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(res=>res||fetch(r)))
})
