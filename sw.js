/* オフライン対応：教材のファイルを最初にまとめて保存する。古い版は、新しい版を保存したときに消す */
const CACHE="folio-v8";
/* 音声は大きいので、聞いたものだけを保存する。住所に英文の版がつくので、アプリの版が変わっても使い続ける */
const AUDIO="folio-audio";
/* 動くのに必要なファイル。js/ を増やしたら足す(tests/content.test.mjs が抜けを調べる) */
const APP=["./","css/app.css","js/app.js","js/core/bank.js","js/core/plan.js","js/core/share.js","js/core/store.js","js/core/weak.js","js/data/audio.js","js/data/draw.js","js/data/gram.js","js/data/index.js","js/data/junior.js","js/data/kyol.js","js/data/les1.js","js/data/les2.js","js/data/les3.js","js/data/lesson.js","js/data/kyote1.js","js/data/kyote2.js","js/data/listen.js","js/data/niji1.js","js/data/niji2.js","js/data/niji3.js","js/data/parse.js","js/data/pics.js","js/data/read1.js","js/data/read2.js","js/data/read3.js","js/data/read4.js","js/data/read5.js","js/data/waza.js","js/data/write.js","js/data/write2.js","js/ui/dom.js","js/ui/install.js","js/ui/lesson.js","js/ui/paths.js","js/ui/plan.js","js/ui/player.js","js/ui/read.js","js/ui/speak.js","icons/folio-192.png","icons/folio.svg","manifest.webmanifest"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(APP.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("folio-")&&k!==CACHE&&k!==AUDIO).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
async function save(c,req,res){
  await c.put(req,res);const u=new URL(req.url||req,location.href);
  for(const k of await c.keys()){const v=new URL(k.url);if(v.pathname===u.pathname&&v.search!==u.search)await c.delete(k);}
}
/* 音声の一部だけを求められたら(iPhone など)、保存した全体から切り出して返す */
async function sound(r){
  const c=await caches.open(AUDIO);let h=await c.match(r.url);
  if(!h){
    h=await fetch(r.url);if(h.status!==200)return h;await c.put(r.url,h.clone());
    const p=new URL(r.url).pathname;for(const k of await c.keys())if(new URL(k.url).pathname===p&&k.url!==r.url)await c.delete(k);
  }
  const m=/^bytes=(\d+)-(\d*)$/.exec(r.headers.get("range")||"");if(!m)return h;
  const b=await h.arrayBuffer(),a=+m[1],z=Math.min(b.byteLength-1,m[2]?+m[2]:Infinity);
  if(a>z)return new Response(null,{status:416,headers:{"Content-Range":`bytes */${b.byteLength}`}});
  return new Response(b.slice(a,z+1),{status:206,headers:{"Content-Type":"audio/mpeg","Accept-Ranges":"bytes","Content-Length":String(z-a+1),"Content-Range":`bytes ${a}-${z}/${b.byteLength}`}});
}
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  const u=new URL(r.url);
  if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){   // 書体は変わらないので、保存したものを使う(Lemma 数学・Atlas 地歴公民と共用)
    e.respondWith(caches.open("moreira-fonts").then(async c=>{const h=await c.match(r);if(h)return h;const n=await fetch(r);c.put(r,n.clone());return n;}));return;}
  if(u.origin!==location.origin||u.searchParams.has("check"))return;
  if(/\/audio\/[^/]+\.mp3$/.test(u.pathname)){e.respondWith(sound(r));return;}
  e.respondWith((async()=>{
    const c=await caches.open(CACHE);
    if(r.mode==="navigate"){                       // ページ本体は新しい版を優先、つながらないときは保存分
      try{const res=await fetch(r);if(res.ok)e.waitUntil(save(c,u.origin+u.pathname,res.clone()));return res;}
      catch(err){const h=await c.match(u.origin+u.pathname);if(h)return h;throw err;}
    }
    const hit=await c.match(r);if(hit&&u.search)return hit;   // 版番号つきは中身が変わらないので保存分だけで足りる
    // 新旧の js が混ざらないように、ブラウザの保存分ではなくサイトに更新を確かめる
    try{const res=await fetch(r.url,{cache:"no-cache"});if(res.ok)e.waitUntil(save(c,r,res.clone()));return res;}
    catch(err){if(hit)return hit;throw err;}
  })());
});
