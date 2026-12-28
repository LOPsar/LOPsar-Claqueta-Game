// Juego sin internet: usa lo descargado. Con internet, el código se pide primero a la red para recibir mejoras.
const C='claqueta-estudio';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const FIJO=/\/(rec|lib|voz)\/.*\.(glb|webp|png|mp3|bin|js)$/;
async function trozo(req,r){const ra=/bytes=(\d*)-(\d*)/.exec(req.headers.get('range')||'');if(!ra||!r||r.status!==200||r.type==='opaque')return r;
  const b=await r.arrayBuffer(),n=b.byteLength,a=ra[1]?+ra[1]:Math.max(0,n-+ra[2]),z=ra[1]&&ra[2]?Math.min(+ra[2],n-1):n-1;
  return new Response(b.slice(a,z+1),{status:206,headers:{'Content-Type':r.headers.get('Content-Type')||'audio/mpeg','Content-Range':`bytes ${a}-${z}/${n}`,'Content-Length':String(z-a+1),'Accept-Ranges':'bytes'}});}
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);
  if(u.origin!==location.origin){if(/fonts\.(googleapis|gstatic)\.com$|cdn\.jsdelivr\.net$/.test(u.hostname))e.respondWith(caches.open(C).then(async c=>await c.match(q.url)||fetch(q)));return;}
  const k=q.mode==='navigate'?new URL('index.html',self.registration.scope).href:u.origin+u.pathname;
  e.respondWith((async()=>{const c=await caches.open(C);
    if(FIJO.test(u.pathname)){const r=await c.match(k);if(r)return trozo(q,r);const n=await fetch(q);if(n.ok&&/\/rec\/creador\//.test(u.pathname)&&await c.match(new URL('index.html',self.registration.scope).href))c.put(k,n.clone());return n;}
    try{return await Promise.race([fetch(u.href,{cache:'no-cache',credentials:'same-origin'}),new Promise((_,b)=>setTimeout(()=>c.match(k).then(r=>r&&b(new Error('lento'))),5000))]);}
    catch(x){const r=await c.match(k);if(r)return r;throw x;}})());});
