// 1人の子が2人に見えないかの試し（12-22 けんじ「なんかすごいことになってる」）。使い方: NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/重なりの試し.js
// ・動画がわざと7〜11秒遅れて届く形で、広間と小部屋の子を0.1秒ごとに数える（今までの試しは動画が一瞬で届くので、この こわれ方が出なかった）
// ・4人に動く服を着せてから。歩く・座る・立つは子が自分で動くのにまかせる
const fs = require('fs'), path = require('path'), http = require('http'), { chromium } = require('playwright');
const 根 = path.resolve(__dirname, '..', '..'), 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.webm': 'video/webm' };
let 遅れ = 0, 落ち = 0;
(async () => {
  const s = http.createServer((q, r) => {
    let f = path.join(根, decodeURIComponent(q.url.split('?')[0])); if (/[\\/]$/.test(f)) f += 'index.html';
    if (!f.startsWith(根) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); }
    setTimeout(() => { r.setHeader('Content-Type', 型[path.extname(f)] || 'application/octet-stream'); r.end(fs.readFileSync(f)); }, /\.webm$/.test(f) && 遅れ ? 遅れ + Math.random() * 4000 : 0);
  });
  await new Promise(r => s.listen(0, r)); const 住所 = 'http://localhost:' + s.address().port + '/chat-koe/';
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  const c = await b.newContext({ viewport: { width: 390, height: 800 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
  let p = await c.newPage(); await p.goto(住所); await p.waitForTimeout(1500);
  const 押す = t => p.evaluate(t => { const e = [...document.querySelectorAll('[data-ページ="試着室"] button')].filter(e => e.offsetParent && !e.disabled && (t === 'この服を着せる' ? e.textContent.includes(t) : e.textContent.trim() === t)).pop(); if (e) e.click(); return !!e; }, t);
  await p.evaluate(() => [...document.querySelectorAll('.土台-メニューの品')].find(e => /試着室/.test(e.textContent)).click()); await p.waitForTimeout(700);
  for (const [子, 服] of [['愛莉', '星空ドレス'], ['奈央', 'メイド服'], ['ミスト', 'アオザイ']]) { await 押す(子); await p.waitForTimeout(300); await 押す(服); await 押す('この服を着せる'); await p.waitForTimeout(400); }
  await p.close();
  遅れ = 7000;
  for (const 所 of ['広間', '小部屋'].filter(n => n !== '小部屋' || /"塊\/小部屋\.js"/.test(require('fs').readFileSync(require('path').resolve(__dirname, '..', 'index.html'), 'utf8')))) { // 小部屋は いま宿が読んでいない（読むようになったら また見る）
    p = await c.newPage(); const 誤 = []; p.on('pageerror', e => 誤.push(String(e))); await p.goto(住所); await p.waitForTimeout(300);
    await p.evaluate(所 => {
      if (所 === '小部屋') document.querySelectorAll('.kb-部屋').forEach(r => { const 席 = r.parentElement; document.body.append(席); 席.style.cssText = 'position:fixed;inset:0 0 auto 0;height:200px;z-index:99999;display:block'; });
      window.__数 = 0; window.__重 = {}; window.__動 = {};
      const 見え = e => { for (let x = e; x && x !== document.body; x = x.parentElement) { const s = getComputedStyle(x); if (+s.opacity < .1 || s.visibility === 'hidden' || s.display === 'none') return false; } return true; };
      setInterval(() => { for (const e of document.querySelectorAll(所 === '広間' ? '.広-子' : '.kb-子')) {
        const l = [...e.querySelectorAll('.広-体,.kb-絵,.動-絵,.動-静止')].filter(x => 見え(x) && (x.tagName !== 'VIDEO' || x.readyState >= 2)).map(x => x.tagName === 'IMG' ? '絵' : x.closest('[data-ポ]').getAttribute('data-ポ'));
        window.__数++; if (l.some(x => x !== '絵')) window.__動[e.getAttribute('data-だれ')] = 1;
        if (l.length > 1) { const k = e.getAttribute('data-だれ') + ' ' + l.join('+'); window.__重[k] = (window.__重[k] || 0) + 1; }
      } }, 100);
    }, 所);
    await p.waitForTimeout(55000);
    const r = await p.evaluate(() => [window.__数, Object.keys(window.__動), window.__重]), ok = r[0] > 300 && r[1].length >= 2 && !Object.keys(r[2]).length && !誤.length;
    if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 所 + ': 遅れて届いても 1人の子は いつも1つ（見た回数 ' + r[0] + '、動いた子 ' + r[1].join('・') + '）' + (ok ? '' : ' ← ' + JSON.stringify([r[2], 誤]))); await p.close();
  }
  await b.close(); s.close(); process.exit(落ち ? 1 : 0);
})();
