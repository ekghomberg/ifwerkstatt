/* Informatik 5: Offline-Kopie der Seite. Netz zuerst (immer beim Server nachfragen, höchstens 3 Sekunden), sonst gespeicherte Kopie.
   Alle Apps teilen sich ekghomberg.github.io: nur Caches dieses Info5-Moduls werden gelöscht. */
const CACHE="ekghomberg-ifwerkstatt-info5-20bf4594dc";
const CORE=["./","index.html","lehrer/","manifest-lehrer.webmanifest","manifest.webmanifest","icon.svg","favicon.ico","fonts/ahl-latin.woff2","fonts/ahl-latin-ext.woff2","fonts/ahm-latin.woff2","fonts/lilita-latin.woff2","fonts/fredoka-latin-500.woff2","fonts/fredoka-latin-600.woff2","fonts/fredoka-latin-700.woff2","vendor/supabase.js","build/styles.css?v=20bf4594dc","build/bundle-0.js?v=20bf4594dc","build/bundle-1.js?v=20bf4594dc","build/bundle-2.js?v=20bf4594dc","build/bundle-3.js?v=20bf4594dc","build/bundle-4.js?v=20bf4594dc"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("ekghomberg-ifwerkstatt-info5-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);
  const lib=u.hostname==="cdn.jsdelivr.net",same=u.origin===location.origin&&u.pathname.startsWith(new URL(self.registration.scope).pathname);
  if(r.method!=="GET"||(!same&&!lib)||(same&&u.pathname.endsWith("version.txt")))return;
  e.respondWith((async()=>{
    const c=await caches.open(CACHE),rest=u.pathname.slice(new URL(self.registration.scope).pathname.length);
    /* Nur die zwei echten Seiten werden gespeichert und ersetzt, alles andere geht unverändert ans Netz */
    const seite=r.mode!=="navigate"?null:/^(index\.html)?$/.test(rest)?"index.html":/^lehrer\/(index\.html)?$/.test(rest)?"lehrer/":"";
    if(seite==="")return fetch(r);
    const net=(r.mode==="navigate"?fetch(r.url,{cache:"no-cache",credentials:"same-origin"}):fetch(r,{cache:"no-cache"})).then(res=>{if(res&&res.ok)c.put(r.mode==="navigate"?seite:r,res.clone());return res});
    const t=new Promise(res=>setTimeout(()=>res(null),3000));
    try{const res=await Promise.race([net,t]);if(res)return res}catch(err){}
    return (await c.match(r.mode==="navigate"?seite:r,{ignoreSearch:true}))||net;
  })());
});
