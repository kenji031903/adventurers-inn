// 直に届く絵の試し（12-27 セツナ。チャットの絵 版2・チャット 版111・門の棚の「元の絵」・手紙の返事の 画）
//   けんじ「愛莉からの画像が読み込めなくなっちゃった」: 話す係が作ったばかりの絵は ドライブへ上がるのに数分〜数十分かかる。パソコンの見張りが 絵を門の棚へ直に置き、返事に 画（鍵と名）を付ける
//   使い方: NODE_PATH=… CHROMIUM=<ブラウザ> node chat-koe/試し/直に届く絵の試し.js [写す先か -]
// ・にせの門だけ（本物の宿・鍵・パソコンには触らない）。門の棚は 本物の yado-chat-e.js を 手元の SQLite で動かす。絵はここで作った物（1.2MB の PNG = 切れ3つ）
// ・見る事: 手紙を送る → 返事が 画 つきで着く → ドライブには まだ無い（宿の道 返事の絵 は「無い」）のに、泡に絵が出る・押すと大きく見える。小さい絵は この端末が作って棚に置く
require('./家なし.js'); // 音の元栓: 家をまだ覚えていない宿（前のまま鳴る）で見る
const fs = require('fs'), path = require('path'), os = require('os'), zlib = require('zlib'), crypto = require('crypto'), { pathToFileURL } = require('url'), 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : '';
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + (補 === undefined ? '' : String(JSON.stringify(補))).slice(0, 900))); };
if (!process.env.CHROMIUM) { console.log('（CHROMIUM がないので画面は飛ばした）'); process.exit(0); }
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.mp3': 'audio/mpeg' };
// 大きい PNG を作る（640×640・でたらめな色 = ほとんど縮まない）
function png(w, h) {
  const 行 = Buffer.alloc((w * 3 + 1) * h); for (let y = 0; y < h; y++) { 行[y * (w * 3 + 1)] = 0; crypto.randomFillSync(行, y * (w * 3 + 1) + 1, w * 3); }
  const 節 = (名, 中) => { const 長 = Buffer.alloc(4); 長.writeUInt32BE(中.length); const 体 = Buffer.concat([Buffer.from(名, 'ascii'), 中]), c = Buffer.alloc(4); c.writeUInt32BE(zlib.crc32 ? zlib.crc32(体) >>> 0 : crc(体)); return Buffer.concat([長, 体, c]); };
  const 頭 = Buffer.alloc(13); 頭.writeUInt32BE(w, 0); 頭.writeUInt32BE(h, 4); 頭[8] = 8; 頭[9] = 2;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), 節('IHDR', 頭), 節('IDAT', zlib.deflateSync(行, { level: 1 })), 節('IEND', Buffer.alloc(0))]);
}
function crc(b) { let c, t = crc.t || (crc.t = Array.from({ length: 256 }, (_, n) => { c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; })); c = 0xFFFFFFFF; for (const x of b) c = t[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
(async () => {
  const 仮 = fs.mkdtempSync(path.join(os.tmpdir(), 'jika-')), f = path.join(仮, 'yado-chat-e.mjs'); fs.copyFileSync(path.join(根, 'yado-chat-e.js'), f); const M = await import(pathToFileURL(f).href);
  const { DatabaseSync } = require('node:sqlite'), db = new DatabaseSync(':memory:'), 覚え = {};
  const sql = { exec(q, ...a) { const s = db.prepare(q), 読む = /^\s*SELECT/i.test(q); const r = 読む ? s.all(...a) : (s.run(...a), []); return { toArray: () => r, one: () => r[0] }; } }, 棚 = { chat_e: async d => M.チャットの絵の帳(sql, d, 覚え) };
  // パソコンの見張りのつもり: 絵を 45万バイトずつ 合鍵で置く
  const 絵 = png(640, 640), K = crypto.createHash('sha1').update(絵).digest('hex').slice(0, 12) + '.png', 切 = 450000, 全部 = Math.ceil(絵.length / 切); let 置けた = 0;
  for (let i = 0; i < 全部; i++) { const a = await M.チャットの絵の口({ 置く: [{ 鍵: K, 種: '元', 型: 'image/png', b64: 絵.subarray(i * 切, (i + 1) * 切).toString('base64'), 番: i, 全部 }] }, 棚, '合鍵'); if (a.番号 === 200 && a.本体.受けた.length === 1) 置けた++; }
  見る('見張りが 1.2MB の絵を 切れ ' + 全部 + ' つで棚に置ける', 全部 === 3 && 置けた === 3, [絵.length, 全部, 置けた]);
  const { chromium } = require('playwright'), b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  const 門 = { 手紙: [], 返事: {}, 宿: [], 棚読: [], 棚置: [] };
  const ctx = await b.newContext({ viewport: { width: 390, height: 800 }, serviceWorkers: 'block', hasTouch: true });
  await ctx.addInitScript(() => { const k = 'チャットと声/チャット/写しから'; if (!localStorage.getItem(k)) { localStorage.setItem(k, JSON.stringify(Date.now())); localStorage.setItem('チャットと声/チャット/絵の埋め', '1'); } });
  await ctx.route(/.*/, async r => {
    const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname), 体 = r.request().postData() || '';
    if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
    if (道 === '/_kotae') return r.fulfill({ json: { 値: {}, 答え: [], 行々: [], 今: Date.now() } });
    if (道 === '/_chate') { const d = JSON.parse(体 || '{}'); if (d.読む) 門.棚読.push([d.種, d.番]); if (d.置く) 門.棚置.push(...d.置く.map(x => x.鍵 + '|' + x.種)); const a = await M.チャットの絵の口(d, 棚, '人'); return r.fulfill({ status: a.番号, json: a.本体 }); }
    if (道 === '/_tegami') {
      let d = {}; try { d = JSON.parse(体 || '{}') || {}; } catch (e) { }
      if (d.様子) return r.fulfill({ json: { 見張り: 1000 } });
      if (d.出す) { const id = String(d.出す.id); 門.手紙.push(id); setTimeout(() => { 門.返事[id] = { 本文: '【4コマ1本ができたよ】\n\n題は「あとで読む」だよ', 状態: '済み', 済み: true, 差出人: '愛莉', 進み: [], 画: [{ 鍵: K, 名: '4コマ_あとで読む_愛莉.png' }, { 鍵: '../zurui.png', 名: 'ずるい' }] }; }, 1200); return r.fulfill({ json: { 受けた: true } }); }
      if (d.見る) { const 返事 = {}; for (const id of d.見る) 返事[id] = 門.返事[id] ? Object.assign({}, 門.返事[id], { 門の状: '済み', 出した時: Date.now() - 3000, 印: '済み:1' }) : 門.手紙.includes(id) ? { 門の状: '受けた', 出した時: Date.now() - 1000, 印: '受けた:0' } : { 無い: true }; if (d.待つ) await new Promise(ok => setTimeout(ok, 600)); return r.fulfill({ json: { 返事, 見張り: 1000 } }); }
      return r.fulfill({ json: { 無い: true } });
    }
    if (道 === '/_saki') {
      const する = u.searchParams.get('塊') + '/' + u.searchParams.get('する');
      if (する === '根幹/引き出しの写し') return r.fulfill({ json: { 印: 'i', 行: [], つなぎ先: [], 見張り: 1000 } });
      if (する === '返事の絵/読む') { 門.宿.push(1); return r.fulfill({ json: { 無: true, わけ: '絵が無い' } }); } // ドライブには まだ上がっていない
      return r.fulfill({ status: 502, json: { わけ: '試し' } });
    }
    if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
    let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
  });
  const p = await ctx.newPage(); p.setDefaultTimeout(8000); const 誤 = []; p.on('pageerror', e => 誤.push(String(e).slice(0, 300)));
  await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(2600);
  await p.evaluate(() => { if (!document.documentElement.hasAttribute('data-話す')) { const e = document.querySelector('.土台-灯'); if (e) e.click(); } }); await p.waitForTimeout(500); await p.evaluate(() => { const f = [...document.querySelectorAll('.土台-札')].find(e => /チャット/.test(e.textContent)); if (f) f.click(); }); await p.waitForTimeout(300); if (!(await p.locator('.nyu:visible').count())) await p.evaluate(() => { const e = document.querySelector('.ch-部屋の行[data-部屋="愛莉"]'); if (e) e.click(); }); await p.waitForTimeout(1000);
  await p.locator('.nyu:visible textarea').first().fill('4コマできた？'); await p.locator('.nyu-送:visible').first().click(); await p.waitForTimeout(9000);
  const 様子 = () => p.evaluate(() => ({ 泡: [...document.querySelectorAll('.awa')].filter(e => e.offsetParent).map(e => ({ だれ: e.getAttribute('data-名'), 文: ((e.querySelector('.awa-文') || {}).textContent || '').slice(0, 16), 枠: [...e.querySelectorAll('.awa-画の枠')].map(c => c.getAttribute('data-様') + ':' + (c.querySelector('img') && c.querySelector('img').naturalWidth > 0 ? '絵' + c.querySelector('img').naturalWidth : c.textContent)) })), 配線: (/⚠ 配線[^\n]{0,80}/.exec(document.body.innerText) || [''])[0] }));
  let s = await 様子(); const 返 = s.泡.filter(x => /4コマ1本/.test(x.文)); if (先) await p.screenshot({ path: path.join(先, '直に届く絵_1返事.png') });
  見る('手紙は門へ出た（1通）', 門.手紙.length === 1, 門.手紙);
  見る('返事が着いて、泡に絵が1枚出る（ずるい鍵は出さない）。ドライブには まだ無いのに', 返.length === 1 && 返[0].枠.length === 1 && /^絵:絵\d+/.test(返[0].枠[0]), s.泡);
  見る('元の絵は 棚から 切れ3つで読む', 門.棚読.filter(x => x[0] === '元').map(x => x[1]).join() === '0,1,2', 門.棚読);
  見る('宿（ドライブ）には聞かない', 門.宿.length === 0, 門.宿);
  await p.waitForTimeout(7000); 見る('小さい絵は この端末が作って棚に置く（次からは どの端末も すぐ出る）', 門.棚置.includes(K + '|小'), 門.棚置);
  await p.locator('.awa-画の枠[data-様="絵"]').first().click(); await p.waitForTimeout(1200);
  const m = await p.evaluate(() => { const m = document.querySelector('.部-見る'); if (!m) return null; const i = m.querySelector('img'); return { 幅: i.naturalWidth, 高: i.naturalHeight }; }); if (先) await p.screenshot({ path: path.join(先, '直に届く絵_2大きく.png') });
  見る('押すと 元の大きさ（640×640）で見える', !!m && m.幅 === 640 && m.高 === 640, m);
  await p.locator('.部-見る-閉').click().catch(() => { });
  const 読0 = 門.棚読.length; await p.reload(); await p.waitForTimeout(2600); await p.evaluate(() => { if (!document.documentElement.hasAttribute('data-話す')) { const e = document.querySelector('.土台-灯'); if (e) e.click(); } }); await p.waitForTimeout(500); await p.evaluate(() => { const f = [...document.querySelectorAll('.土台-札')].find(e => /チャット/.test(e.textContent)); if (f) f.click(); }); await p.waitForTimeout(300); if (!(await p.locator('.awa-文:visible').count())) await p.evaluate(() => { const e = document.querySelector('.ch-部屋の行[data-部屋="愛莉"]'); if (e) e.click(); }); await p.waitForTimeout(2500);
  s = await 様子(); const 返2 = s.泡.filter(x => /4コマ1本/.test(x.文));
  見る('開き直しても絵のまま（行に 画 が残っている）。棚には聞き直さない', 返2.length === 1 && 返2[0].枠.length === 1 && /^絵:絵/.test(返2[0].枠[0]) && 門.棚読.length === 読0, [返2, 門.棚読.slice(読0)]);
  見る('まちがいなし・⚠ 配線 なし', !誤.length && !s.配線, [誤, s.配線]);
  await b.close(); fs.rmSync(仮, { recursive: true, force: true }); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.log('❌ 試しが止まった ← ' + String(e && e.stack || e).slice(0, 600)); process.exit(1); });
