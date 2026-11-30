try{importScripts('config.js')}catch(e){}
const V='alpenadvent-v3',F=['./','./index.html','./config.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const PH=[];for(let i=1;i<=26;i++)PH.push('./fotos/foto'+(i<10?'0':'')+i+'.jpg');
const AU=Object.values(self.VOICE||{}).map(u=>'./'+u);
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F).then(()=>Promise.all(PH.concat(AU).map(u=>c.add(u).catch(()=>0))))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
async function ranged(req,res){const b=await res.arrayBuffer(),m=/bytes=(\d*)-(\d*)/.exec(req.headers.get('range')||'');if(!m)return res;
 const s=m[1]?+m[1]:0,e=m[2]?+m[2]:b.byteLength-1;return new Response(b.slice(s,e+1),{status:206,headers:{'Content-Type':res.headers.get('Content-Type')||'audio/mpeg','Content-Range':'bytes '+s+'-'+e+'/'+b.byteLength,'Content-Length':String(e-s+1)}})}
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(async r=>{
  if(r)return e.request.headers.get('range')?ranged(e.request,r):r;
  try{const n=await fetch(e.request);if(n.ok&&n.status===200){const c=n.clone();caches.open(V).then(x=>x.put(e.request,c))}return n}catch(err){return caches.match('./index.html')}}))});
