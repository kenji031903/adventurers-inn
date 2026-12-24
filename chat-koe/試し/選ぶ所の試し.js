// 選ぶ所の試し（2026-12-25 セツナ・戻り止め）: 顔のアイコン・部屋の背景と動画も、荷物 の塊（ただ1つの所）で選べて、前の中身が残ること。
//   Android の小窓のまね: 選んで少したつと、選んだ物はもう読めない。写真は作り物。外へは何も出ない
//   使い方: NODE_PATH=$(npm root -g) CHROMIUM=ブラウザの場所 node chat-koe/試し/選ぶ所の試し.js [幅] [顔|部屋]
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const 根 = path.resolve(__dirname, '..', '..'), 幅 = +process.argv[2] || 360, 組 = process.argv[3] || ''; let 失 = 0;
const 見る = (名, ok, 補) => { if (!ok) 失++; console.log((ok ? '✅ ' : '❌ ') + 幅 + ' ' + 名 + (ok ? '' : '  ← ' + JSON.stringify(補 === undefined ? '' : 補).slice(0, 300))); };
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.webmanifest': 'application/json', '.webm': 'video/webm' };
const 鯖 = http.createServer((q, s) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u.startsWith('/_')) { s.statusCode = 404; return s.end('{}'); } let f = path.join(根, u); if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); if (!fs.existsSync(f)) { s.statusCode = 404; return s.end(); }
  s.setHeader('Content-Type', 型[path.extname(f)] || 'application/octet-stream'); let b = fs.readFileSync(f);
  if (/\/秘密の部屋\.js$/.test(f)) b = b.toString().replace("'use strict';", "'use strict'; window.__秘 = function (x) { return eval(x); };");
  if (/\/泡\.js$/.test(f)) b = b.toString().replace("  var 自分 = 'けんじ';", "  var 自分 = 'けんじ'; window.__泡 = function (x) { return eval(x); };"); s.end(b); });
(async () => {
  await new Promise(k => 鯖.listen(0, k)); const 宿 = 'http://localhost:' + 鯖.address().port + '/chat-koe/';
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox', '--no-zygote'] }), c = await b.newContext({ viewport: { width: 幅, height: 760 }, serviceWorkers: 'block' }), 誤 = [];
  await c.addInitScript(() => {
    const 時 = new WeakMap(), 切れた = f => { const t = 時.get(f); return t && Date.now() - t > 1000; }, 印 = e => { [...(e.target.files || [])].forEach(f => 時.set(f, Date.now())); }, 押 = HTMLInputElement.prototype.click;
    HTMLInputElement.prototype.click = function () { if (this.type === 'file' && !this.__印) { this.__印 = 1; this.addEventListener('change', 印, true); } return 押.call(this); };
    ['readAsDataURL', 'readAsArrayBuffer'].forEach(n => { const 元 = FileReader.prototype[n]; FileReader.prototype[n] = function (f) { if (切れた(f)) { setTimeout(() => this.onerror && this.onerror({ target: this })); return; } return 元.call(this, f); }; });
  });
  const 開く頁 = async () => { const p = await c.newPage(); p.on('pageerror', e => 誤.push(String(e).slice(0, 200))); await p.route(/^https:/, r => r.abort()); await p.goto(宿); await p.waitForTimeout(1800); return p; };
  const 選ぶ = async (p, 開, 品) => { const w = p.waitForEvent('filechooser', { timeout: 6000 }); w.catch(() => { }); await 開(); await (await w).setFiles(品); };
  const 出た = (p, 字, ms) => p.waitForFunction(字 => document.body.innerText.includes(字), 字, { timeout: ms || 8000 }).then(() => true, () => false);
  let p = await 開く頁();
  // 左が赤・真ん中が緑・右が青の横長の写真（真ん中が切り取られれば 緑だけ）
  const 絵 = Buffer.from(await p.evaluate(() => { const c = document.createElement('canvas'); c.width = 3000; c.height = 1000; const g = c.getContext('2d'); ['#f00', '#0c0', '#00f'].forEach((x, i) => { g.fillStyle = x; g.fillRect(i * 1000, 0, 1000, 1000); }); return c.toDataURL('image/jpeg', .9).split(',')[1]; }), 'base64');
  const 写真 = { name: '10001.jpg', mimeType: 'image/jpeg', buffer: 絵 };

  if (!組 || 組 === '顔') {
    const 前の顔 = await p.evaluate(() => { const c = document.createElement('canvas'); c.width = c.height = 160; c.getContext('2d').fillRect(0, 0, 160, 160); const u = c.toDataURL('image/webp', .85); __泡('道具').しまう.書く('自分の顔', u); return u; });
    await p.close(); p = await 開く頁(); const 今 = () => p.evaluate(() => __泡('自分の顔()'));
    見る('顔: 前に選んだ顔は、新しい版で開いてもそのまま', await 今() === 前の顔);
    const 押す = () => p.evaluate(() => { __泡('自分の顔を選ぶ')(document.querySelector('.awa-顔') || document.body); const e = [...document.querySelectorAll('button')].filter(e => /写真を選ぶ/.test(e.textContent) || /写真を選ぶ/.test(e.getAttribute('aria-label') || '')).pop(); e.click(); });
    await 選ぶ(p, 押す, { name: 'x.jpg', mimeType: 'image/jpeg', buffer: Buffer.from('絵ではない') }); 見る('顔: 絵でない物を選んだら わけを言い、前の顔が残る', await 出た(p, '写真を読めなかったよ') && await 今() === 前の顔);
    await 選ぶ(p, 押す, 写真); await p.waitForFunction(前 => __泡('自分の顔()') !== 前, 前の顔, { timeout: 8000 }).catch(() => { });
    const 様 = await p.evaluate(async () => { const u = __泡('自分の顔()'), i = new Image(); i.src = u; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d'); g.drawImage(i, 0, 0); return { 幅: i.width, 高: i.height, 重: u.length, 左: [...g.getImageData(8, 80, 1, 1).data], 右: [...g.getImageData(151, 80, 1, 1).data], 型: u.slice(0, 16) }; });
    見る('顔: 真ん中が正方形に切られて 160px・軽い', 様.幅 === 160 && 様.高 === 160 && 様.重 < 60000 && 様.左[1] > 150 && 様.左[0] < 90 && 様.右[1] > 150 && 様.右[2] < 90, 様);
    const 新 = await 今(); await p.close(); p = await 開く頁(); 見る('顔: 開き直しても 選んだ顔のまま', await 今() === 新);
  }
  if (!組 || 組 === '部屋') {
    const 秘 = x => p.evaluate(x => __秘(x), x); await 秘("開く('愛莉')"); await p.waitForTimeout(2500);
    await 選ぶ(p, () => 秘('(手元の絵を選ぶ(), 1)'), 写真); 見る('部屋: 背景を選べる', await 出た(p, '背景にしたよ')); const 名 = await 秘("蔵.読む(棚() + 主の鍵('背景'), '')");
    const 大 = await 秘("道具.絵.取る(棚() + '秘密/背景/' + 蔵.読む(棚() + 主の鍵('背景'), ''), function () { return Promise.resolve(null); }).then(function (u) { return fetch(typeof u === 'string' ? u : URL.createObjectURL(u)).then(function (r) { return r.blob(); }).then(function (b) { return b.size; }); })"); 見る('部屋: 背景は 選んだ絵の中身のまま', 大 === 絵.length, [大, 絵.length]);
    await p.close(); p = await 開く頁(); await 秘("開く('愛莉')"); await p.waitForTimeout(1500); 見る('部屋: 開き直しても背景は同じ', 名 && await 秘("蔵.読む(棚() + 主の鍵('背景'), '')") === 名, 名);
    await 秘("(window.__入 = [], 倉へ入れる = function (n, b, 進) { 進(1); return b.arrayBuffer().then(function (a) { __入.push([n, a.byteLength, b.type]); 倉の目次[n] = 1; }); }, 動画の棚を開く(), 1)"); await p.waitForTimeout(800);
    const 動 = n => ({ name: n, mimeType: 'video/webm', buffer: Buffer.alloc(300000 + n.length, 7) }), 並 = [動('セツナ_膝枕.webm'), 動('愛莉_ダンス2.webm'), 動('関係ない.webm')];
    await 選ぶ(p, () => p.evaluate(() => document.querySelector('[data-枠="まとめて"]').click()), 並); await p.waitForFunction(() => __入.length >= 2, null, { timeout: 8000 }).catch(() => { });
    const 入 = await p.evaluate(() => __入); 見る('部屋: 動画をまとめて選ぶと、名前で分かれて 中身がそのまま入る', 入.length === 2 && 入.every(x => x[1] > 300000 && x[1] < 300100) && 入[0][0] !== 入[1][0], 入);
    await 秘('(動画の棚を開く(), 1)'); await p.waitForTimeout(600); await 選ぶ(p, () => p.evaluate(() => [...document.querySelectorAll('[data-枠]')].find(e => e.getAttribute('data-枠') !== 'まとめて').click()), 動('なんでも.webm')); await p.waitForFunction(() => __入.length >= 3, null, { timeout: 8000 }).catch(() => { }); 見る('部屋: 枠を押して1本だけ入れられる', (await p.evaluate(() => __入.length)) === 3);
  }
  見る('画面のまちがいが無い', !誤.length && !(await p.evaluate(() => (土台.様子().記録 || []).length)), 誤.join(' | ') + JSON.stringify(await p.evaluate(() => 土台.様子().記録)));
  await b.close(); 鯖.close(); console.log(失 ? '❌ ' + 失 + '件' : '✅ 全部通った'); process.exit(失 ? 1 : 0);
})().catch(e => { console.log('❌ 止まった', String(e.message).slice(0, 400)); process.exit(1); });
