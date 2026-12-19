// 남대문 메타버스 서비스 워커: 설치형 웹앱과 오프라인 다시 열기.
// 페이지·스크립트는 새 판을 먼저 받고(못 받으면 저장본), 그림·three.js는 저장본을 먼저 쓴다.
// 녹음(mp3)은 구간 요청이라 그대로 통과시킨다. 판을 바꾸려면 V를 올린다.
const V='ndm-app-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(['./','index.html','app.js','data.js','manifest.webmanifest','icons/icon-192.png']).catch(()=>{})))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||r.headers.has('range'))return;
  const u=new URL(r.url);
  const same=u.origin===location.origin,cdn=u.hostname==='cdnjs.cloudflare.com'||u.hostname==='fonts.gstatic.com';
  if(!same&&!cdn)return;
  if(same&&/\.mp3$/.test(u.pathname))return;
  const put=res=>{if(res&&(res.ok||res.type==='opaque')){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res};
  const cacheFirst=cdn||/\.(png|jpg|jpeg|webp|woff2?)$/.test(u.pathname);
  e.respondWith(cacheFirst
    ?caches.match(r).then(h=>h||fetch(r).then(put))
    :fetch(r).then(put).catch(()=>caches.match(r).then(h=>h||caches.match('index.html'))));
});
