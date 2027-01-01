// 前の中身の試し（2026-12-23 セツナ・戻り止め。ケンジ「デザイン帳 これまで貯めた分が出てこない」）:
//   宿が読めなかった時の返事（わけだけ・無・まちがい・null・空の物・500）を「まだ1枚もない」と見せないこと、端末の控えを空で消さないこと、
//   1回だけ転んだ時は自分で読み直して全部出ること。外へは何も出ない（にせの口を手元に立てる。絵は作り物）
//   使い方: NODE_PATH=$(npm root -g) CHROMIUM=ブラウザの場所 node chat-koe/試し/前の中身の試し.js [幅]
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const 根 = path.resolve(__dirname, '..', '..'), 幅 = +process.argv[2] || 360; let 失 = 0; const 見る = (名, ok, 補) => { if (!ok) 失++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : '  ← ' + (補 || ''))); };
const 点 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
const 品 = [1, 2, 3, 4].map(i => ({ id: 'dz' + i + 'abcdefghijklmnopqrstuvwxyz', 小: 's' + i, 題: i === 1 ? 'ラベル' : '', メモ: 'めも', 組: '', 日: '2026-11-21 07:1' + i, 更新: '2026-11-21 07:1' + i }));
const 箱品 = [{ id: 'u1', 名前: 'めも.txt', 大きさ: 12, 時刻: 1797900000000 }], 棚中 = [{ 名: '健康', 種: '棚' }, { 名: 'ねむり.md', 種: '本', 更新: '2026-12-01 10:00' }];
const だめな形 = { わけだけ: { わけ: '本館 429' }, 無: { 無: true, わけ: '目録（つながらない）' }, まちがい: { まちがい: '鍵がちがう' }, null: null, 空の物: {}, '500': 500 };
let 今 = 'よい', 絵今 = 'よい'; const 数 = {};
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.webmanifest': 'application/json' };
const 鯖 = http.createServer((q, s) => { let f = path.join(根, decodeURIComponent(q.url.split('?')[0])); if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); if (!fs.existsSync(f)) { s.statusCode = 404; return s.end(); } s.setHeader('Content-Type', 型[path.extname(f)] || 'application/octet-stream'); s.end(fs.readFileSync(f)); });
const 口 = http.createServer((q, r) => { let a = []; q.on('data', c => a.push(c)).on('end', () => {
  r.setHeader('Access-Control-Allow-Origin', '*'); let m = {}; try { m = JSON.parse(Buffer.concat(a)); } catch (e) { }
  const k = m.塊 + '/' + m.すること; 数[k] = (数[k] || 0) + 1; let o = {};
  const よい = { 'デザイン帳/目録': () => ({ 品, 数: 4 }), 'デザイン帳/小さい絵': () => ({ 絵: Object.fromEntries((m.データ.ids || []).map(i => [i, { b64: 点, mime: 'image/png' }])) }), '受け渡し箱/一覧': () => ({ 品: 箱品, 全部: 1 }), '知識の書庫/木の中': () => ({ 中: 棚中 }) }[k];
  if (よい) { const 様 = k === 'デザイン帳/小さい絵' ? 絵今 : 今; if (様 === 'よい') o = よい(); else o = だめな形[様]; if (様 !== 'よい' && 一度 && 数[k] > 1) o = よい(); }
  if (o === 500) { r.statusCode = 500; return r.end('<html>'); } r.end(JSON.stringify(o)); }); });
let 一度 = false;
(async () => {
  await new Promise(k => 鯖.listen(0, k)); await new Promise(k => 口.listen(0, k)); const 宿 = 'http://localhost:' + 鯖.address().port + '/chat-koe/', u = 'http://localhost:' + 口.address().port + '/';
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox', '--no-zygote'] });
  const 頭 = /var 頭 = '([^']+)'/.exec(fs.readFileSync(path.join(根, 'chat-koe/土台.js'), 'utf8'))[1];
  const 開く頁 = async () => { const c = await b.newContext({ viewport: { width: 幅, height: 760 } }); await c.addInitScript(([h, u]) => { localStorage.setItem(h + '鍵', JSON.stringify('k'.repeat(40))); localStorage.setItem(h + 'API', JSON.stringify(u)); }, [頭, u]); const p = await c.newPage(); p.on('pageerror', e => 見る('画面のまちがいが無い', false, String(e).slice(0, 160))); await p.route(/^https:/, r => r.abort()); await p.goto(宿); await p.waitForTimeout(1500); return p; };
  const 窓 = n => `.品-古い器[data-古い塊="${n}"]`;
  const 開 = (p, n) => p.evaluate(async n => { const 棚 = n === 'デザイン帳', 名 = e => (e.querySelector('.土台-品の名') || e).textContent; [...document.querySelectorAll('.土台-メニューの品')].find(e => 棚 ? 名(e) === '絵' : e.textContent.includes(n)).click(); for (let i = 0; 棚 && i < 60 && ![...document.querySelectorAll('.dz-棚')].some(e => e.offsetParent); i++) { const b = [...document.querySelectorAll('.土台-ページ[data-ページ="お絵かき"] .d2-上>button')].find(e => e.offsetParent && /棚$/.test(e.textContent)); if (b) b.click(); await new Promise(r => setTimeout(r, 50)); } }, n); // デザイン帳の中身は「絵」の棚（入口は 01-01 に無くした）
  const 棚 = '.ek'; // 12-28: デザイン帳の画面は「絵」の棚になった（影の箱ではない）
  const 閉 = (p, n) => p.evaluate(s => document.querySelector(s).closest('.土台-ページ').querySelector('.wk-閉').click(), n === 'デザイン帳' ? 棚 : 窓(n));
  const 様子 = p => p.evaluate(s => { const x = document.querySelector(s); return { 札: x.querySelectorAll('.dz-品').length, 絵: x.querySelectorAll('.dz-品 img').length, 空: !!x.querySelector('[data-dz="空"]'), 再: !!x.querySelector('[data-dz="もう一度"]'), 文: [...x.querySelectorAll('.dz-文,.dz-注')].map(e => e.textContent).join(' | ') }; }, 棚);
  const もう = p => p.evaluate(s => document.querySelector(s).querySelector('[data-dz="もう一度"]').click(), 棚);
  let p, z;
  for (const k of Object.keys(だめな形)) {
    今 = k; p = await 開く頁(); await 開(p, 'デザイン帳'); await p.waitForTimeout(7800); z = await 様子(p);
    見る('デザイン帳 ' + k + ': 「まだ1枚もない」と見せず、わけと もう一度 を出す', !z.空 && z.再 && /消えていない/.test(z.文), JSON.stringify(z));
    今 = 'よい'; await もう(p); await p.waitForTimeout(1200); z = await 様子(p); 見る('デザイン帳 ' + k + ': もう一度 で4枚全部', z.札 === 4 && z.絵 === 4 && !z.再, JSON.stringify(z));
    await p.waitForTimeout(1400); await 閉(p, 'デザイン帳'); 今 = k; await p.reload(); await p.waitForTimeout(1500); await 開(p, 'デザイン帳'); await p.waitForTimeout(900); z = await 様子(p);
    見る('デザイン帳 ' + k + ': 読めない日も、前に読んだ4枚がすぐ出る', z.札 === 4 && z.絵 === 4 && !z.空, JSON.stringify(z)); await p.context().close();
  }
  一度 = true; for (const k in 数) delete 数[k]; 今 = 'わけだけ'; p = await 開く頁(); await 開(p, 'デザイン帳'); await p.waitForTimeout(3200); z = await 様子(p); 見る('1回だけ転んだ時は、押さなくても4枚出る', z.札 === 4 && z.絵 === 4 && !z.再, JSON.stringify(z)); await p.context().close(); 一度 = false;
  今 = 'よい'; 絵今 = 'わけだけ'; p = await 開く頁(); await 開(p, 'デザイン帳'); await p.waitForTimeout(8000); z = await 様子(p); 見る('小さい絵だけ読めない時: 4枚の札は出て、わけと もう一度 が出る', z.札 === 4 && z.再 && /絵を読めなかった/.test(z.文), JSON.stringify(z));
  if (process.env.写し) await p.screenshot({ path: process.env.写し });
  絵今 = 'よい'; await もう(p); await p.waitForTimeout(1200); z = await 様子(p); 見る('もう一度 で絵も4枚', z.絵 === 4 && !z.再, JSON.stringify(z)); await p.context().close();
  // 受け渡し箱・書庫も同じ
  今 = 'よい'; p = await 開く頁(); await 開(p, '受け渡し箱'); await p.waitForTimeout(1500); const 箱字 = () => p.evaluate(s => document.querySelector(s).shadowRoot.textContent, 窓('受け渡し箱')); 見る('受け渡し箱: 中身が出る', /めも\.txt/.test(await 箱字()));
  await 閉(p, '受け渡し箱'); 今 = 'わけだけ'; await 開(p, '受け渡し箱'); await p.waitForTimeout(7500); let t = await 箱字(); 見る('受け渡し箱: 読めない時は前の中身とわけ（空と見せない）', /めも\.txt/.test(t) && !/まだ何も入っていない/.test(t), t.slice(-200)); await p.context().close();
  p = await 開く頁(); await 開(p, '受け渡し箱'); await p.waitForTimeout(7500); t = await 箱字(); 見る('受け渡し箱: 初めてで読めない時も、空と見せない', !/まだ何も入っていない/.test(t) && /見られない/.test(t), t.slice(-200));
  await p.context().close();
  今 = 'わけだけ'; p = await 開く頁(); await p.evaluate(() => document.querySelector('.土台-左の品[data-品="知識の書庫/知識の書庫"]').click()); await p.waitForTimeout(1800);
  t = await p.evaluate(() => [...document.querySelectorAll('.sk-紙')].map(e => e.textContent).join('｜')); 見る('書庫: 読めない時に「何もない・空」と見せない', t && !/この棚は空だよ|まだ何もないよ/.test(t) && /読めなかった/.test(t), t.slice(0, 300)); await p.context().close();
  await b.close(); 鯖.close(); 口.close(); console.log(失 ? '❌ ' + 失 + '件' : '✅ 全部通った'); process.exit(失 ? 1 : 0);
})().catch(e => { console.log('❌ 止まった', e.message.slice(0, 400)); process.exit(1); });
