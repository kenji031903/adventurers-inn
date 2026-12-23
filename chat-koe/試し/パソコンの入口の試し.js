// パソコンの形（広い画面・マウスだけ・指なし）で、チャットを開いたまま宿が始まっても 回せる部屋に入れるか・回せるか・窓が見えるか・3人の部屋が開くか（12-23 けんじ「PCから開けないや」）
//   NODE_PATH=… CHROMIUM=… node 試し/パソコンの入口の試し.js
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const R = process.env.ROOT || path.join(__dirname, '..', '..'), 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.mp4': 'video/mp4' };
let 落ち = 0; const 見る = (名, ok, 詳) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(詳))); };
(async () => {
  const s = http.createServer((q, r) => {
    const p = decodeURIComponent(q.url.split('?')[0]); if (p.startsWith('/_')) { r.statusCode = 404; return r.end('{}'); }
    let f = path.join(R, p); if (f.endsWith('/')) f += 'index.html'; if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); }
    r.setHeader('Content-Type', 型[path.extname(f)] || 'application/octet-stream'); let b = fs.readFileSync(f);
    if (/宿の広間\.js$/.test(f)) b = b.toString().replace("'use strict';", "'use strict'; window.__広 = function (x) { return eval(x); };"); if (/秘密の部屋\.js$/.test(f)) b = b.toString().replace("'use strict';", "'use strict'; window.__秘 = function (x) { return eval(x); };"); r.end(b);
  });
  await new Promise(r => s.listen(0, r));
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const [w, h, dpr] of [[1440, 900, 1], [1920, 950, 1.25], [1100, 620, 1.5]].filter(x => !process.env.W || +process.env.W === x[0])) {
    const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr, serviceWorkers: 'block' }), p = await c.newPage(), 誤 = [], 印 = w + '×' + h + ' '; p.on('pageerror', e => 誤.push(String(e)));
    const 広 = x => p.evaluate(x => __広(x), x), 待 = x => p.waitForFunction(x => __広(x), x, { timeout: 10000 }).then(() => true, () => false);
    const 上か = 選 => p.evaluate(選 => { const e = document.querySelector(選); if (!e || !e.getClientRects().length) return null; const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, t = document.elementFromPoint(x, y); return { 見: !!t && e.contains(t), x, y, 字: e.innerText, 右: r.right }; }, 選);
    const 開いた = () => p.evaluate(() => document.documentElement.hasAttribute('data-話す'));
    await p.goto('http://localhost:' + s.address().port + '/chat-koe/'); await p.waitForTimeout(1500);
    const 灯 = await 上か('.土台-灯'); await p.mouse.click(灯.x, 灯.y); await p.waitForTimeout(900);
    // チャットの一覧から3人の部屋
    const 行を = () => p.evaluate(() => { const e = [...document.querySelectorAll('.ch-部屋の行')].find(e => /3人の部屋/.test(e.textContent)); if (!e) return null; const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
    let 行 = await 行を(); if (行) { await p.mouse.move(行[0], h * .5); await p.mouse.wheel(0, 400); await p.waitForTimeout(400); 行 = await 行を(); } // 低い画面では 一覧を送ってから
    if (行) await p.mouse.click(行[0], 行[1]); await p.waitForTimeout(500); 見る(印 + 'チャットの一覧から 3人の部屋が開く', !!行 && await p.evaluate(() => [...document.querySelectorAll('textarea,input')].some(e => /3人で話す/.test(e.placeholder))), 行);
    // チャットを開いたまま、宿を開き直す
    await p.reload(); await p.waitForTimeout(2500); 見る(印 + 'チャットを開いたまま 宿が始まる', await 開いた());
    let q = await 上か('[data-広3-替]'); 見る(印 + 'チャットが開いていても 回せる部屋の入口が見える（名前つき）', q && q.見 && /回せる部屋/.test(q.字), q);
    if (!q) { await c.close(); continue; }
    await p.mouse.click(q.x, q.y); 見る(印 + '押すと 回せる部屋になる', await 待('!!立 && !立.場.根.querySelector(".立-壁絵:not([data-済])")'));
    if (!await 広('!!立')) { await c.close(); continue; }
    await p.waitForTimeout(700); const 角 = await 広('立.場.見方().角'), 横 = await 開いた() ? w * .25 : w / 2; await p.mouse.move(横, h * .3); await p.mouse.down(); await p.mouse.move(横 + 160, h * .32, { steps: 8 }); await p.mouse.up(); await p.waitForTimeout(700);
    見る(印 + 'マウスで引くと回る', Math.abs(await 広('立.場.見方().角') - 角) > 5, 角);
    見る(印 + '窓の外が描けている', await p.evaluate(() => [...document.querySelectorAll('.広-根 .立-空')].some(c => { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 3; i < d.length; i += 400) n += d[i] > 200; return n > 20; })));
    // 回せる部屋のまま、チャットを開いて始めても 戻る札が見える
    if (!await 開いた()) { const l = await 上か('.土台-灯'); await p.mouse.click(l.x, l.y); await p.waitForTimeout(900); }
    await p.reload(); await p.waitForTimeout(3000); q = await 上か('[data-広3-替]'); 見る(印 + '次に開いた時も 回せる部屋のまま（戻る札も見える）', await 広('!!立') && q && q.見 && /絵の部屋/.test(q.字), q);
    if (process.env.UTSUSU) await p.screenshot({ path: process.env.UTSUSU + w + '.png' });
    // 秘密の部屋も、チャットを開いたまま 右上の札が押せて、2D・3D のどちらでも部屋が板の左に収まる
    await p.evaluate(() => __秘("開く('セツナ')")); await p.waitForTimeout(2500); q = await 上か('[data-秘-立体]'); const 前の = await p.evaluate(() => __秘('!!場')); 見る(印 + '秘密の部屋の 🧊 も 板に隠れない', q && q.見, q);
    if (q) { await p.mouse.click(q.x, q.y); await p.waitForTimeout(800); 見る(印 + '秘密の部屋の 🧊 が効く', await p.evaluate(() => __秘('!!場')) !== 前の); if (process.env.UTSUSU) await p.screenshot({ path: process.env.UTSUSU + 'h' + w + '.png' }); q = await 上か('[data-秘-立体]'); await p.mouse.click(q.x, q.y); await p.waitForTimeout(2500); if (process.env.UTSUSU) await p.screenshot({ path: process.env.UTSUSU + 'g' + w + '.png' }); }
    見る(印 + 'まちがいなし', !誤.length, 誤); await c.close();
  }
  await b.close(); s.close(); process.exit(落ち ? 1 : 0);
})();
