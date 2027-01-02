// 札の払いと窓の開き方（01-02）。使い方: NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/札の払いと窓の開き方の試し.js
// ・札のある画面は 左右に払うと となりの札・端の次は反対の端／しまう・閉じるは押した瞬間に消える／木札から広がって開く。__ykShimau は 木札の側の試し が見る
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const 根 = process.env.R || path.resolve(__dirname, '../..'), 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.webm': 'video/webm', '.png': 'image/png', '.jpg': 'image/jpeg' };
(async () => {
  const s = http.createServer((q, r) => { let f = path.join(根, decodeURIComponent(q.url.split('?')[0])); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', 型[path.extname(f)] || 'application/octet-stream');
    if (f.endsWith('裏の掲示板.js')) return r.end(fs.readFileSync(f, 'utf8').replace("}, function (道具) {", "}, function (道具) { window.__画 = 道具.画面;")); r.end(fs.readFileSync(f)); });
  await new Promise(r => s.listen(0, r)); const 住所 = 'http://localhost:' + s.address().port + '/chat-koe/?見本=1';
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox'] }); let 落ち = 0; const 誤 = [];
  const 見る = (名, 出, 期) => { const 近い = typeof 期 === 'number' ? Math.abs(出 - 期) <= 2 : JSON.stringify(出) === JSON.stringify(期); if (!近い) 落ち++; console.log((近い ? '✅ ' : '❌ ') + 名 + ' ' + JSON.stringify(出) + (近い ? '' : ' 期待 ' + JSON.stringify(期))); };
  const c = await b.newContext({ viewport: { width: 390, height: 800 }, hasTouch: true, isMobile: true, serviceWorkers: 'block' });
  const p = await c.newPage(); p.on('pageerror', e => 誤.push(String(e)));
  const cdp = await c.newCDPSession(p);
  await p.goto(住所); await p.waitForFunction(() => window.__画 && document.querySelector('.土台-灯'), null, { timeout: 30000 }); await p.waitForTimeout(2200);
  await p.evaluate(() => __画.ページを見せる('工事と定時')); await p.waitForTimeout(900);
  const 札 = () => p.evaluate(() => {
    const w = [...document.querySelectorAll('[data-窓]')].filter(e => !e.hidden && e.getClientRects().length > 0).pop();
    const 全 = w && w.querySelector('[data-札払い]') ? [...w.querySelector('[data-札払い]').querySelectorAll('button:not([data-外])')] : [];
    return { 数: 全.length, 今: 全.findIndex(b => b.hasAttribute('aria-current') && b.getAttribute('aria-current') !== 'false') };
  });
  const 払う = async dx => {
    const { x, y } = await p.evaluate(() => {
      const w = [...document.querySelectorAll('[data-窓]')].filter(e => !e.hidden && e.getClientRects().length > 0).pop();
      const 帯 = w.querySelector('[data-札払い]').getBoundingClientRect(), 本 = (w.querySelector('.wk-中') || w).getBoundingClientRect();
      const 上 = Math.max(本.top, 帯.bottom); return { x: Math.round(本.left + 本.width / 2), y: Math.round((上 + 本.bottom) / 2) };
    });
    const 点 = nx => [{ x: Math.round(nx), y, id: 1 }];
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: 点(x) });
    for (let i = 1; i <= 8; i++) { await p.waitForTimeout(16); await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: 点(x + dx * i / 8) }); }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await p.waitForTimeout(600);
  };
  const 初 = await 札(); 見る('ア: 札が2枚以上', 初.数 >= 2, true);
  await 払う(-160); 見る('ア: 左160pxで次の札', (await 札()).今, (初.今 + 1) % 初.数);
  await 払う(160); 見る('ア: 右160pxで戻る', (await 札()).今, 初.今);
  await 払う(160); 見る('ア: 始めで右払い→最後へ回る', (await 札()).今, 初.数 - 1);
  await 払う(-160); 見る('ア: 最後で左払い→始めへ回る', (await 札()).今, 0);
  await 払う(-40); 見る('ア: 40pxでは替わらない', (await 札()).今, 0);
  const 元 = await p.evaluate(() => { const w = [...document.querySelectorAll('[data-窓]')].filter(e => !e.hidden && e.getClientRects().length > 0).pop(); const r = w.getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; });
  const 最小消 = await p.evaluate(() => {
    const 見 = e => !e.hidden && e.getClientRects().length > 0;
    const w = [...document.querySelectorAll('[data-窓]')].filter(見).pop();
    w.querySelector('[aria-label="最小化"]').click(); return !見(w);
  });
  見る('ウ: 最小化で即消える', 最小消, true); await p.waitForTimeout(400);
  const 開 = await p.evaluate(() => {
    document.querySelector('.wk-左の札').click();
    const w = [...document.querySelectorAll('[data-窓]')].filter(e => !e.hidden && e.getClientRects().length > 0).pop();
    if (!w) return { 見: false, 動: 0 };
    const 動 = w.getAnimations().filter(a => { const d = a.effect && a.effect.getTiming().duration; return typeof d === 'number' && d <= 400; }).length;
    return { 見: !w.hidden && w.getBoundingClientRect().height > 0, 動 };
  });
  見る('イ: 木札押下直後に窓が見える', 開.見, true);
  見る('イ: 400ms以下の動きが1つ', 開.動, 1);
  await p.waitForTimeout(400);
  const 後 = await p.evaluate(() => { const w = [...document.querySelectorAll('[data-窓]')].filter(e => !e.hidden && e.getClientRects().length > 0).pop(); const r = w.getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; });
  ['左', '上', '幅', '高'].forEach((k, i) => 見る('イ: 400ms後の四角.' + k, Math.round(後[i]), Math.round(元[i])));
  const 閉消 = await p.evaluate(() => {
    const 見 = e => !e.hidden && e.getClientRects().length > 0;
    const w = [...document.querySelectorAll('[data-窓]')].filter(見).pop();
    w.querySelector('[aria-label="閉じる"]').click(); return !見(w);
  });
  見る('ウ: 閉じるで即消える', 閉消, true);
  見る('pageerrorなし', 誤.length, 0);
  await b.close(); s.close();
  if (落ち) process.exitCode = 1;
})().catch(e => { console.error(e); process.exitCode = 1; });
