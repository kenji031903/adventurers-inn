// 新しい宿（chat-koe）をホーム画面に入れるための、何も覚えない見張り役。
// 中身は一つも覚えないので、古い画面が出ることはない（いつも今の版を取りに行く）。宿の玄関の sw.js（inn-）とは別の、この場所だけの係。
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.mode !== 'navigate') return; // 画面そのもの以外は、ブラウザにそのまま任せる
  e.respondWith(fetch(e.request));
});
