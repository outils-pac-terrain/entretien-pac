/* Entretien PAC : service worker de la version autonome (généré par tools/build_pages.py, ne pas modifier).
   Pré-cache de tous les fichiers ; « cache d'abord » ; un cache par version, les anciens sont supprimés à l'activation.
   La nouvelle version attend l'accord de l'utilisateur (bandeau « Recharger ») : aucun rechargement automatique. */
const VERSION='638d50ec8e',CACHE='pac-'+VERSION,FICHIERS=["./", "index.html", "jspdf.umd.min.js", "catalogue.v1.json", "fonts/archivo-latin-standard-normal.woff2", "fonts/archivo-latin-ext-standard-normal.woff2", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FICHIERS.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('pac-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{if(e.data&&e.data.type==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==self.location.origin)return;
 e.respondWith(caches.open(CACHE).then(c=>c.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?c.match('./'):undefined)).then(m=>m||fetch(r))))});
