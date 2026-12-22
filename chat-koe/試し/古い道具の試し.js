// 戻り止め（12-22）: 前の宿から持ってきた道具が「開いたのにまっさら」にならないか。使い方:  node chat-koe/試し/古い道具の試し.js
// ・見本の宿で1つずつ開いて、窓の中の器に高さがあり、字が出ているかを見る（12-19 の見た目の掃除で器の1行が消え、高さ0になっていた）
// ・Playwright が要る（NODE_PATH に npm root -g）。ブラウザの場所は CHROMIUM で渡せる。1つでも落ちたら終了コード 1
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const 根 = path.resolve(__dirname, '..', '..');
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.webmanifest': 'application/json' };
const 鯖 = http.createServer((q, s) => {
  let f = path.join(根, decodeURIComponent(q.url.split('?')[0]));
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { s.statusCode = 404; return s.end(); }
  s.setHeader('Content-Type', 型[path.extname(f)] || 'application/octet-stream'); s.end(fs.readFileSync(f));
});
(async () => {
  await new Promise(r => 鯖.listen(0, r));
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox'] });
  let 落ち = 0;
  for (const [幅, 高] of [[1280, 850], [360, 640]]) {
    const p = await (await b.newContext({ viewport: { width: 幅, height: 高 } })).newPage();
    const 誤 = []; p.on('pageerror', e => 誤.push(String(e).slice(0, 200)));
    await p.route(/^https:/, r => r.abort());
    await p.goto('http://localhost:' + 鯖.address().port + '/chat-koe/'); await p.waitForTimeout(1500);
    const 名々 = await p.evaluate(() => [...document.querySelectorAll('.品-古い器')].map(e => e.getAttribute('data-古い塊')));
    for (const 名 of 名々) {
      const r = await p.evaluate(async 名 => {
        const 器 = document.querySelector('.品-古い器[data-古い塊="' + 名 + '"]'), 頁 = 器.closest('.土台-ページ');
        const 字 = { 株の見張り: '株のシミュレーター', 目標100: '100の目標' }[名] || 名, 品 = [...document.querySelectorAll('.土台-メニューの品')].find(e => e.textContent.includes(字));
        if (!品) return { わけ: 'メニューに無い' };
        品.click();
        for (let i = 0; i < 40; i++) { await new Promise(f => setTimeout(f, 100)); const 中 = 器.shadowRoot.querySelector('.塊のページ'); if (中 && 中.innerText.trim()) break; }
        const 中 = 器.shadowRoot.querySelector('.塊のページ'), 箱 = 中 && 中.getBoundingClientRect();
        const 出 = { 幅: 箱 && Math.round(箱.width), 高: 箱 && Math.round(箱.height), 字: 中 ? 中.innerText.trim().length : 0 };
        const 閉 = 頁.querySelector('.wk-閉'); if (閉) 閉.click();
        return 出;
      }, 名);
      const ok = r.高 >= 200 && r.字 > 5; if (!ok) 落ち++;
      console.log((ok ? '✅ ' : '❌ ') + 幅 + ' ' + 名 + ' ' + JSON.stringify(r));
    }
    // 戻り止め（12-22）: カセットを続けて入れても、選んだゲームがいちばん上に出る（✕・‹・開いたまま棚へ・同じ物をもう一度 を混ぜる）
    const 続 = await p.evaluate(async () => {
      const 眠 = ms => new Promise(f => setTimeout(f, ms)), 器 = n => document.querySelector('.品-古い器[data-古い塊="' + n + '"]'), 頁 = n => 器(n).closest('.土台-ページ');
      const 上 = () => [...document.querySelectorAll('.土台-窓置き>.土台-ページ')].filter(e => e.getClientRects().length).sort((a, b) => (+b.style.zIndex || 0) - (+a.style.zIndex || 0))[0];
      const 待つ = async f => { for (let t = 0; t < 30; t++) { if (f()) return true; await 眠(100); } return false; };
      const 落 = [], ミ = 'ミストの伝説', カ = 'カードの塔', 星 = '星降りの陣';
      for (const [g, 後] of [[ミ, '✕'], [カ, '棚'], [星, '棚'], [ミ, '棚'], [カ, '‹'], [カ, '棚'], [カ, '✕'], [星, '―'], [ミ, '棚'], [ミ, '✕']]) {
        if (上() !== 頁('ファミコン')) { [...document.querySelectorAll('.土台-メニューの品')].find(e => e.textContent.includes('ファミコン')).click(); await 待つ(() => 上() === 頁('ファミコン')); }
        const c = 器('ファミコン').shadowRoot.querySelector('[data-カセット="' + g + '"]'); if (!c) { 落.push('棚が出ない'); continue; }
        c.click(); if (!await 待つ(() => 上() === 頁(g) && 器(g).shadowRoot.querySelector('.塊のページ'))) 落.push(g + ' が出ない');
        const 開 = [ミ, カ, 星].filter(n => 頁(n).getClientRects().length); if (開.length > 1) 落.push('2つ開いている ' + 開);
        if (後 !== '棚') { const b = [...頁(g).querySelectorAll('.wk-ボ')].find(e => e.textContent === 後); if (b) b.click(); await 眠(100); }
      }
      return 落;
    });
    if (続.length) 落ち++;
    console.log((続.length ? '❌ ' : '✅ ') + 幅 + ' カセットを続けて10回 ' + 続.join(' / '));
    if (誤.length) { 落ち++; console.log('❌ ' + 幅 + ' まちがい ' + 誤.join(' | ')); }
  }
  await b.close(); 鯖.close(); process.exit(落ち ? 1 : 0);
})();
