// 新しい宿（chat-koe）をホーム画面に入れるための見張り役。
// つながっている時は 中身を一つも出さない（いつも今の版を取りに行く。古い画面は出ない）。宿の玄関の sw.js（inn-）とは別の、この場所だけの係。
// 12-23 けんじ「オフラインのメモも必要」: 電波がなくて頁が取れなかった時だけ、最後に開けた版の殻（頁と JS・CSS）を出す。話や書いた字は ここには入れない（端末の しまう にある）
var 殻の頭 = '宿の殻-', 圏外で開いた = 0, 控え中 = false;
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
function 控えてよい(r) { return r && r.ok && r.type === 'basic' && !r.redirected; } // 門のログインの画面を 殻と取りちがえない
function 殻を控える(版, 品) {
  var 名 = 殻の頭 + 版, 頁 = self.registration.scope;
  if (控え中) return Promise.resolve(); 控え中 = true;
  return caches.open(名).then(function (c) {
    return c.match('済').then(function (済) {
      if (済) return;
      return fetch(頁, { cache: 'no-store', credentials: 'same-origin' }).then(function (r) {
        if (!控えてよい(r)) throw new Error('頁'); return r.clone().text().then(function (t) { if (t.indexOf("この版 = '" + 版 + "'") < 0) throw new Error('版がちがう'); return c.put(頁, r); });
      }).then(function () { // 手元の写し（いま読んだばかりの物）から入れるので、ほとんど通信しない。4つずつ
        var 列 = 品.slice(); function 次() { var u = 列.shift(); if (!u) return; return fetch(u, { cache: 'force-cache', credentials: 'same-origin' }).then(function (r) { if (!控えてよい(r)) throw new Error(u); return c.put(u, r); }).then(次); }
        return Promise.all([次(), 次(), 次(), 次()]);
      }).then(function () { return c.put('済', new Response(版)); });
    });
  }).then(function () { return caches.keys(); }).then(function (k) { return Promise.all(k.filter(function (n) { return n.indexOf(殻の頭) === 0 && n !== 名; }).map(function (n) { return caches.delete(n); })); }) // 新しい殻がそろってから、前の殻を片づける
    .catch(function () { return caches.delete(名); }).then(function () { 控え中 = false; });
}
function 殻から(u) { // そろっている殻（済 の印つき）だけを使う
  return caches.keys().then(function (k) { return k.filter(function (n) { return n.indexOf(殻の頭) === 0; }).reduce(function (p, n) { return p.then(function (r) { return r || caches.open(n).then(function (c) { return c.match('済').then(function (済) { return 済 ? c.match(u) : undefined; }); }); }); }, Promise.resolve(undefined)); });
}
self.addEventListener('message', function (e) {
  var d = e.data; if (!d || typeof d.殻 !== 'string' || !/^[\w-]{1,30}$/.test(d.殻) || !Array.isArray(d.品)) return;
  e.waitUntil(殻を控える(d.殻, d.品.filter(function (u) { return typeof u === 'string' && u.indexOf(self.registration.scope) === 0; }).slice(0, 200)));
});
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
  if (e.request.mode !== 'navigate') {
    // 画面そのもの以外は、ブラウザにそのまま任せる。殻で開いた直後（電波なし）の JS・CSS だけ、取れなければ殻から
    if (e.request.method === 'GET' && Date.now() - 圏外で開いた < 120000 && /\.(js|css)$/.test(new URL(e.request.url).pathname) && e.request.url.indexOf(self.registration.scope) === 0)
      e.respondWith(fetch(e.request).catch(function (わけ) { return 殻から(e.request.url).then(function (r) { if (r) return r; throw わけ; }); }));
    return;
  }
  e.respondWith(fetch(e.request).catch(function (わけ) {
    var u = new URL(e.request.url), 頁 = new URL(self.registration.scope); if (u.origin !== 頁.origin || (u.pathname !== 頁.pathname && u.pathname !== 頁.pathname + 'index.html')) throw わけ;
    return 殻から(self.registration.scope).then(function (r) { if (!r) throw わけ; 圏外で開いた = Date.now(); return r; });
  }));
});
