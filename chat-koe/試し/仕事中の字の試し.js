// チャット 版144: 終わりの返事が来るまで 泡の下の「読んだ・仕事中」が消えない の試し（01-01）
//   使い方: NODE_PATH=… CHROMIUM=<ブラウザ> node chat-koe/試し/仕事中の字の試し.js [写す先]  ・にせの門と作りものの言葉だけ
require('./家なし.js');
const fs = require('fs'), path = require('path'), 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] || '';
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + String(JSON.stringify(補)).slice(0, 600))); };
if (!process.env.CHROMIUM) { console.log('（CHROMIUM がないので画面は飛ばした）'); process.exit(0); }
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.mp3': 'audio/mpeg' };
(async () => {
  const b = await require('playwright').chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox'] }), 今 = Date.now(), 写し = [];
  const 行 = (文, 見出し, 足) => ({ だれ: '愛莉', 文, 時刻ms: Date.now(), 書いたms: Date.now(), 来た所: '本館', 見出し: 見出し || '', 続き: '', ...足 });
  const p = await b.newPage({ viewport: { width: 390, height: 800 }, serviceWorkers: 'block', hasTouch: true }), 誤 = []; p.on('pageerror', e => 誤.push(String(e).slice(0, 200)));
  await p.addInitScript(今 => { const 置 = (k, v) => localStorage.setItem('チャットと声/' + k, JSON.stringify(v)); if (localStorage.getItem('チャットと声/話の帳/行々')) return;
    置('話の帳/行々', [{ id: 'k1', だれ: 'けんじ', 文: '作りものの長い頼み', 時: 今 - 30 * 60e3, 部屋: 'みんな', 宛先: ['愛莉'], 読: { 愛莉: 今 - 29 * 60e3 } }, { id: 'r1', だれ: '愛莉', 文: '', 時: 今 - 30 * 60e3 + 1, 部屋: 'みんな', 宛先: ['愛莉'], 元: 'k1', 重なり: true }]); 置('チャット/写しから', 今 - 6e5); 置('チャット/絵の埋め', 1); }, 今);
  await p.route(/.*/, async r => {
    const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname);
    if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
    if (道 === '/_kotae') return r.fulfill({ json: { 値: {}, 答え: [], 行々: [], 今: Date.now() } });
    if (道 === '/_saki' && u.searchParams.get('する') === '引き出しの写し') return r.fulfill({ json: { 印: 'i' + 写し.length, 行: 写し, つなぎ先: [], 見張り: 1000 } });
    if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
    let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html'; return fs.existsSync(f) ? r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' }) : r.fulfill({ status: 404, body: '' });
  });
  const 話へ = async () => { await p.evaluate(() => { if (!document.documentElement.hasAttribute('data-話す')) { const e = document.querySelector('.土台-灯'); if (e) e.click(); } }); await p.waitForTimeout(500); await p.evaluate(() => { const f = [...document.querySelectorAll('.土台-札')].find(e => /チャット/.test(e.textContent)); if (f) f.click(); }); await p.waitForTimeout(300); if (!(await p.locator('.nyu:visible').count())) await p.evaluate(() => { const e = document.querySelector('.ch-部屋の行[data-部屋="愛莉"]'); if (e) e.click(); }); await p.waitForTimeout(600); };
  const 字 = () => p.evaluate(() => [...document.querySelectorAll('.awa, .awa-届き')].filter(e => e.offsetParent).map(e => e.innerText.replace(/\s+/g, ' ')).join(' ‖ ')), 待つ = async f => { for (let i = 0; i < 50; i++) { const t = await 字(); if (f(t)) return t; await p.waitForTimeout(500); } return 字(); };
  const 写す = async n => { if (先) await p.screenshot({ path: path.join(先, '仕事中_' + n + '.png') }); };
  await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(2600); await 話へ();
  let t = await 待つ(t => /仕事中/.test(t)); 見る('手紙の待ちが閉じても「読んだ・仕事中」が残る', /読んだ・仕事中/.test(t), t);
  写し.push(行('作りものの途中の言葉その1だよ', '途中')); t = await 待つ(t => /その1だよ/.test(t)); 見る('途中の1つ目が出る・仕事中のまま', /その1だよ/.test(t) && /読んだ・仕事中/.test(t), t);
  写し.push(行('作りものの途中の言葉その2だよ', '途中')); t = await 待つ(t => /その2だよ/.test(t)); 見る('途中の2つ目も出る・仕事中のまま', /その2だよ/.test(t) && /読んだ・仕事中/.test(t), t); await 写す('途中');
  写し.push(行('作りものの終わりの返事だよ')); t = await 待つ(t => /終わりの返事/.test(t) && !/仕事中/.test(t)); 見る('終わりの返事が来たら 仕事中が消える', /終わりの返事/.test(t) && /読んだ/.test(t) && !/仕事中/.test(t), t); await 写す('終わり');
  見る('まちがいなし', !誤.length, 誤); await b.close(); console.log(落ち ? '落ち ' + 落ち : 'ぜんぶ○'); process.exit(落ち ? 1 : 0);
})();
