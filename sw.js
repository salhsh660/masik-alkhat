// keeps the last version on the phone, so the game opens with no network
const MINE='masik-',V=MINE+'f0d7415879',GAME='game-f0d7415879.bin';
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>Promise.all([c.add(new Request('./',{cache:'reload'})),c.add(GAME),c.add('icon-180.png')])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith(MINE)&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));   // other sites on this address keep their own caches
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{const c=await caches.open(V);
  if(q.mode==='navigate'){let t;try{const r=await Promise.race([fetch(q.url.split('#')[0],{cache:'no-cache'}),new Promise((_,no)=>t=setTimeout(no,3500))]);clearTimeout(t);if(r.ok)return r}catch(x){}
   return (await c.match('./'))||fetch(q)}
  return (await c.match(q,{ignoreSearch:true}))||fetch(q)})())});
