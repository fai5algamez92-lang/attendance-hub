const C="fh21",A=["./","./index.html","./dash-template.html","./manifest.json","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./gulzar-urdu.woff2","https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=="eng1").map(x=>caches.delete(x)))).then(()=>clients.claim())));
/* cache pehle (app foran khulti hai), saath saath background mein naya version le leta hai */
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||e.request.url.includes("?chk="))return;
/* versioned big files (Excel engine): cache once, never re-download */
if(/\/pyodide\/v[\d.]+\/|\.whl$/.test(e.request.url)){e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open("eng1").then(c=>c.put(e.request,x))}return r})));return}
e.respondWith(caches.match(e.request).then(m=>{const n=fetch(e.request,{cache:"no-cache"}).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r}).catch(()=>m);return m||n}))});
/* push notification (Firebase): data-only message aati hai, hum khud dikhate hain */
self.addEventListener("push",e=>{let p={};try{const j=e.data?e.data.json():{};p=j.data||j.notification||j}catch(x){}
e.waitUntil(self.registration.showNotification(p.title||"Attendance Hub",{body:p.body||"",icon:"./icon-192.png",badge:"./icon-192.png",tag:p.tag||"fh",renotify:true,lang:"ur",dir:"rtl"}))});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>{for(const c of l){if("focus"in c)return c.focus()}return clients.openWindow("./")}))});
