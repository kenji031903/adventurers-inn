// 秘密の部屋の子が浮いて見えないかの試し（12-23 ケンジ「秘密の部屋、愛理ちょっと浮いてる」）。使い方: NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/足もとの試し.js
// 立つ・座る・寝る を、回す／傾ける／寄る の3つの見え方で、画面の上の 絵の下のへり と 床の影のまん中 を比べる（4px まで）。ベッドの絵がある時の 寝る は、布団の上に載っているか
const fs = require('fs'), path = require('path'), http = require('http'), { chromium } = require('playwright');
const 根 = path.resolve(__dirname, '..', '..'), 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.webm': 'video/webm' };
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補))); };
(async () => {
  const s = http.createServer((q, r) => {
    let f = path.join(根, decodeURIComponent(q.url.split('?')[0])); if (/[\\/]$/.test(f)) f += 'index.html';
    if (!f.startsWith(根) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); }
    let b = fs.readFileSync(f); r.setHeader('Content-Type', 型[path.extname(f)] || 'application/octet-stream');
    if (/秘密の部屋\.js$/.test(f)) b = b.toString().replace("'use strict';", "'use strict'; window.__秘 = { 開く: function (d) { 開く(d); }, get 場() { return 場; }, get 愛() { return 愛; }, する: function (印, ポ) { clearTimeout(愛.時計); 止める(); if (印) 家具へ行って(印, ポ, 1e6); else { 姿(ポ); 暮らし(1e6); } } };");
    r.end(b);
  });
  await new Promise(r => s.listen(0, r));
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  await Promise.all(['愛莉', 'セツナ'].map(async 主 => {
    const c = await b.newContext({ viewport: { width: 412, height: 840 }, serviceWorkers: 'block' }), p = await c.newPage(), 誤 = []; p.on('pageerror', e => 誤.push(String(e)));
    await p.goto('http://localhost:' + s.address().port + '/chat-koe/'); await p.waitForTimeout(1200); await p.evaluate(主 => __秘.開く(主), 主); await p.waitForTimeout(800);
    for (const [印, ポ] of [['', '立つ'], ['bed', '寝る'], ['seat', '座る']]) {
      await p.evaluate(() => { const e = __秘.場.根.querySelector('.立-地'); e.style.setProperty('--立-角', '-22deg'); e.style.setProperty('--立-傾き', '62deg'); e.style.setProperty('--立-寄り', .5); }); // 画面の外にいる間は動画が休むので、見える所に戻してから
      await p.evaluate(([印, ポ]) => __秘.する(印, ポ), [印, ポ]);
      const 出た = await p.waitForFunction(ポ => __秘.愛.ポ === ポ && __秘.愛.描き && __秘.愛.描き.出たか() && document.querySelectorAll('.秘-姿層').length === 1, ポ, { timeout: 25000 }).then(() => true, () => false);
      見る(主 + ' ' + ポ + ' の動きが出る', 出た); if (!出た) continue;
      for (const [角, 傾き, 寄り] of [[-22, 62, 1], [40, 47, 1.4], [-75, 75, 2]]) {
        const r = await p.evaluate(([角, 傾き, 寄り]) => {
          const e = __秘.場.根.querySelector('.立-地'); e.style.setProperty('--立-角', 角 + 'deg'); e.style.setProperty('--立-傾き', 傾き + 'deg'); e.style.setProperty('--立-寄り', 寄り);
          const 絵 = document.querySelector('.秘-姿層 .動-絵'), q = 絵.getBoundingClientRect(), k = __秘.愛.板.影, m = k.getBoundingClientRect(), 上 = document.querySelectorAll('.秘3-箱[data-箱具=' + (__秘.愛.ポ === '寝る' ? 'bed' : 'seat') + '] .立-面')[__秘.愛.ポ === '寝る' ? 0 : 1].getBoundingClientRect();
          return { 載: k.style.visibility === 'hidden', ずれ: q.bottom - (m.top + m.height / 2), 比: 絵.offsetWidth / 絵.offsetHeight - (絵.videoWidth || 絵.width) / (絵.videoHeight || 絵.height), 下: (上.bottom - q.bottom) / Math.max(1, 上.height), 横: Math.abs((q.left + q.right) / 2 - (上.left + 上.right) / 2) / Math.max(1, 上.width) };
        }, [角, 傾き, 寄り]);
        見る(主 + ' ' + ポ + ' ' + (r.載 ? '布団・座面の上' : '床に着いている') + '（角' + 角 + '・傾き' + 傾き + '・寄り' + 寄り + '）', Math.abs(r.比) < .03 && (r.載 ? r.下 > -.12 && r.下 < .8 && r.横 < .22 : Math.abs(r.ずれ) < 4), r);
      }
    }
    見る(主 + ' まちがいなし', !誤.length, 誤); await c.close();
  }));
  await b.close(); s.close(); process.exit(落ち ? 1 : 0);
})();
