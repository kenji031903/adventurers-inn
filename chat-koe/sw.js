// 新しい宿（chat-koe）をホーム画面に入れるための、何も覚えない見張り役。
// 中身は一つも覚えないので、古い画面が出ることはない（いつも今の版を取りに行く）。宿の玄関の sw.js（inn-）とは別の、この場所だけの係。
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
// 12-22 ケンジ「ドライブとか、よそから読み込むものをもっと速く」: _nagashi/<番号> は、ドライブの動画を 届いた分から <video> に渡す口。
//   ここは中身を知らない・覚えない。<video> が「この場所から」と聞いてきたら、開いている宿の画面（塊/絵の倉.js の 流して見る）に聞いて、もらった分だけを返す
function 流し(e, 番号) {
  var 範 = /bytes=(\d+)-(\d*)/.exec(e.request.headers.get('range') || ''), 始め = 範 ? +範[1] : 0, 終り = 範 && 範[2] ? +範[2] : Infinity;
  return self.clients.get(e.clientId).then(function (c) {
    if (!c) throw new Error('画面がない');
    return new Promise(function (ok, ng) {
      var 線 = new MessageChannel(), 針 = setTimeout(function () { ng(new Error('時間切れ')); }, 120000);
      線.port1.onmessage = function (m) { clearTimeout(針); if (m.data && m.data.u) ok(m.data); else ng(new Error('だめ')); };
      c.postMessage({ 流し: 番号, 始め: 始め }, [線.port2]);
    });
  }).then(function (r) {
    if (!r.u.byteLength) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + r.全体 } });
    var u = 終り - 始め + 1 < r.u.byteLength ? r.u.slice(0, 終り - 始め + 1) : r.u;
    return new Response(u, { status: 206, headers: { 'Content-Type': r.型 || 'video/mp4', 'Accept-Ranges': 'bytes', 'Content-Length': String(u.byteLength), 'Content-Range': 'bytes ' + 始め + '-' + (始め + u.byteLength - 1) + '/' + r.全体, 'Cache-Control': 'no-store' } });
  }).catch(function () { return new Response(null, { status: 504 }); });
}
self.addEventListener('fetch', function (e) {
  var 流 = /\/_nagashi\/([a-z0-9]+)$/.exec(new URL(e.request.url).pathname);
  if (流) { e.respondWith(流し(e, 流[1])); return; }
  if (e.request.mode !== 'navigate') return; // 画面そのもの以外は、ブラウザにそのまま任せる
  e.respondWith(fetch(e.request));
});
