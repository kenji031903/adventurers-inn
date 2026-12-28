// チャットの絵（塊 チャットの絵 版1・泡 版38・チャット 版107・話の帳 版25・門の棚 /_chate）の試し（12-26 セツナ）
//   けんじ「チャット画面、画像とかの読み込みちょっと早くしたい」「俺が送った画像も残るようにしたい」
//   使い方: NODE_PATH=… CHROMIUM=<ブラウザ> node chat-koe/試し/チャットの絵の試し.js [写す先か -] [390|1280]
// ・にせの門だけ（本物の宿・鍵・箱・Cloudflare には触らない）。話も絵も全部ここで作った物。門の棚は 本物の yado-chat-e.js を 手元の SQLite で動かす
// ・見る事: ①送った絵は、開き直しても絵のまま（名前の札にならない）②ほかの端末でも 門の棚から絵が出る（小さい絵をまとめて1回）
//   ③押すと 小さい絵のあと 中くらいの絵に替わる ④返事の絵は 1台目が小さい絵を作って棚に置き、2台目は宿に聞かずに出る
//   ⑤門の棚が止まっていても 送った端末では絵が出る（ほかの端末は名前の札）。置けなかった分は覚えておく ⑥話す係へ届ける絵は今までどおり
require('./家なし.js'); // 音の元栓: 家をまだ覚えていない宿（前のまま鳴る）で見る
const fs = require('fs'), path = require('path'), os = require('os'), { pathToFileURL } = require('url'), 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : '', 組 = process.argv[3] || '';
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + (補 === undefined ? '' : String(JSON.stringify(補))).slice(0, 900))); };
if (!process.env.CHROMIUM) { console.log('（CHROMIUM がないので画面は飛ばした）'); process.exit(0); }
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.mp3': 'audio/mpeg' };
const 絵 = n => fs.readFileSync(path.join(根, 'chat-koe', '絵', n + '.webp')).toString('base64');
const 鍵々 = { '0123456789ab.webp': 'セツナ/立ち_元の色', 'aaaaaaaaaaaa.webp': 'セツナ/ポーズ_手をふる', 'bbbbbbbbbbbb.webp': 'セツナ/立ち_褐色' };
const 今 = Date.now(), 返の文 = '【にやりがそろったよ】\n\nけんじ、3枚 上に並べたよ';
const 写し = [{ だれ: '愛莉', 文: 返の文, 時刻ms: 今 - 3 * 60e3, 書いたms: 今 - 3 * 60e3, 来た所: 'VSコード', 続き: '', 種: '愛莉の返事', 画: Object.keys(鍵々).map((k, i) => ({ 鍵: k, 名: '絵' + (i + 1) + '.webp', 画像: true })) }];
(async () => {
  // 門の棚（本物の yado-chat-e.js）
  const 仮 = fs.mkdtempSync(path.join(os.tmpdir(), 'chate-')), f = path.join(仮, 'yado-chat-e.mjs'); fs.copyFileSync(path.join(根, 'yado-chat-e.js'), f); const M = await import(pathToFileURL(f).href);
  const 棚を作る = () => { const { DatabaseSync } = require('node:sqlite'), db = new DatabaseSync(':memory:'), 覚え = {}; const sql = { exec(q, ...a) { const s = db.prepare(q), 読む = /^\s*SELECT/i.test(q); const r = 読む ? s.all(...a) : (s.run(...a), []); return { toArray: () => r, one: () => r[0] }; } }; return { chat_e: async d => M.チャットの絵の帳(sql, d, 覚え) }; };
  const { chromium } = require('playwright'), b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  for (const [幅, 高] of [[390, 800], [1280, 800]].filter(x => !組 || 組 === String(x[0]))) {
    const 棚 = 棚を作る(), 門 = { 置: [], 読小: [], 読大: [], 宿: [], 荷: [], 止: false };
    const 端末 = async (名, 行々) => {
      const ctx = await b.newContext({ viewport: { width: 幅, height: 高 }, serviceWorkers: 'block', hasTouch: 幅 < 700 });
      await ctx.addInitScript(行々 => { const k = 'チャットと声/話の帳/行々'; if (!localStorage.getItem(k)) { if (行々) localStorage.setItem(k, JSON.stringify(行々)); localStorage.setItem('チャットと声/チャット/写しから', JSON.stringify(Date.now() - 10 * 60e3)); localStorage.setItem('チャットと声/チャット/絵の埋め', '1'); } }, 行々 || null);
      await ctx.route(/.*/, async r => {
        const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname), 体 = r.request().postData() || '';
        if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
        if (道 === '/_kotae') return r.fulfill({ json: { 値: {}, 答え: [], 行々: [], 今: Date.now() } });
        if (道 === '/_chate') {
          if (門.止) return r.fulfill({ status: 502, json: { わけ: '試し: 棚が止まっている' } });
          const d = JSON.parse(体 || '{}'); if (d.置く) 門.置.push(...d.置く.map(x => ({ 端末: 名, 鍵: x.鍵, 種: x.種, 型: x.型, 量: Math.round(x.b64.length * 0.75) }))); if (d.読む) (d.種 === '大' ? 門.読大 : 門.読小).push({ 端末: 名, 鍵々: d.読む.slice() }); if (d.読む && 門.隠す) return r.fulfill({ json: { 絵: {} } });
          await new Promise(ok => setTimeout(ok, d.種 === '大' ? 700 : 120)); const a = await M.チャットの絵の口(d, 棚); return r.fulfill({ status: a.番号, json: a.本体 });
        }
        if (道 === '/_saki') {
          const する = u.searchParams.get('塊') + '/' + u.searchParams.get('する'), d = JSON.parse(体 || 'null') || {};
          if (する === '根幹/引き出しの写し') return r.fulfill({ json: { 印: 'i', 行: 写し.filter(x => x.時刻ms >= (+d.から || 0)), つなぎ先: [], 見張り: 1000 } });
          if (する === '返事の絵/読む') { 門.宿.push({ 端末: 名, 鍵: String(d.鍵) }); await new Promise(ok => setTimeout(ok, 500)); return r.fulfill({ json: 鍵々[d.鍵] ? { 鍵: d.鍵, 型: 'image/webp', b64: 絵(鍵々[d.鍵]) } : { 無: true, わけ: '絵が無い' } }); }
          if (する === '根幹/荷の上げ口') { if (d.b64) 門.荷.push({ 端末: 名, 型: d.型, 量: Math.round(d.b64.length * 0.75) }); return r.fulfill({ json: { 受けた: Array.from({ length: +d.全部 || 1 }, (_, i) => i) } }); }
          return r.fulfill({ status: 502, json: { わけ: '試し' } });
        }
        if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
        let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
      });
      const p = await ctx.newPage(); p.setDefaultTimeout(8000); const 誤 = []; p.on('pageerror', e => 誤.push(String(e).slice(0, 300)));
      const 話へ = async () => { await p.evaluate(() => { if (!document.documentElement.hasAttribute('data-話す')) { const e = document.querySelector('.土台-灯'); if (e) e.click(); } }); await p.waitForTimeout(500); await p.evaluate(() => { const f = [...document.querySelectorAll('.土台-札')].find(e => /チャット/.test(e.textContent)); if (f) f.click(); }); await p.waitForTimeout(300); if (!(await p.locator('.nyu:visible').count())) await p.evaluate(() => { const e = document.querySelector('.ch-部屋の行[data-部屋="愛莉"]'); if (e) e.click(); }); await p.waitForTimeout(600); };
      const 開く = async () => { await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(2600); await 話へ(); await p.waitForTimeout(1200); };
      const 見てまわる = async () => { for (const s of ['.awa-荷', '.awa-画']) { const n = await p.locator(s).count(); for (let i = n - 1; i >= 0; i--) { await p.evaluate(a => { const e = document.querySelectorAll(a[0])[a[1]]; if (e) e.scrollIntoView({ block: 'center' }); }, [s, i]); await p.waitForTimeout(600); } } await p.waitForTimeout(1200); };
      // けんじの泡の 荷（絵・待ち・札）と、返事の 画
      const 様子 = () => p.evaluate(() => ({
        荷: [...document.querySelectorAll('.awa .awa-荷')].filter(e => e.offsetParent).map(g => [...g.children].map(c => c.className === 'awa-荷の絵' ? (c.naturalWidth > 0 ? '絵' + c.naturalWidth : '絵×') : c.className === 'awa-荷の待ち' ? '待ち' : '札:' + c.textContent)),
        画: [...document.querySelectorAll('.awa .awa-画')].filter(e => e.offsetParent).map(g => [...g.querySelectorAll('.awa-画の枠')].map(c => c.getAttribute('data-様') + ':' + (c.querySelector('img') && c.querySelector('img').naturalWidth > 0 ? '絵' + c.querySelector('img').naturalWidth : c.textContent))),
        行: (JSON.parse(localStorage.getItem('チャットと声/話の帳/行々') || '[]')).filter(x => x.だれ === 'けんじ' && x.荷).map(x => x.荷),
        待ち: JSON.parse(localStorage.getItem('チャットと声/チャットの絵/上げ待ち') || '[]'),
        配線: /⚠ 配線/.test(document.body.innerText) }));
      const 幕 = () => p.evaluate(() => { const m = document.querySelector('.部-見る'); if (!m) return null; const i = m.querySelector('img'); return { 幅: i.naturalWidth, 長: Math.max(i.naturalWidth, i.naturalHeight), 字: m.innerText.replace(/\s+/g, ' ') }; });
      const 写す = async n => { if (先) await p.screenshot({ path: path.join(先, 'チャットの絵_' + 幅 + '_' + 名 + '_' + n + '.png') }); };
      return { ctx, p, 誤, 開く, 話へ, 見てまわる, 様子, 幕, 写す };
    };
    const N = 幅 + ': ';
    // ---------- 1台目: 送る
    const A = await 端末('1台目'); await A.開く(); await A.見てまわる();
    const 品 = await A.p.evaluate(async () => {
      const 字 = b => new Promise(r => { const f = new FileReader(); f.onload = () => r(String(f.result).split(',')[1]); f.readAsDataURL(b); });
      const 描く = (c, n) => { const g = c.getContext('2d'); for (let i = 0; i < 400; i++) { g.fillStyle = 'hsl(' + ((i * 37 + n * 90) % 360) + ',70%,' + (30 + i % 50) + '%)'; g.fillRect((i * 97 + n * 7) % c.width, (i * 153) % c.height, 190, 130); } };
      const 出 = []; for (let n = 0; n < 2; n++) { const c = document.createElement('canvas'); c.width = n ? 3000 : 1440; c.height = n ? 1440 : 3000; 描く(c, n); 出.push(await 字(await new Promise(r => c.toBlob(r, 'image/jpeg', .92)))); } return 出;
    });
    const 返の絵0 = (await A.様子()).画;
    見る(N + '1台目: 返事の絵は3枚出る（はじめは宿から大きい絵）', 返の絵0.length === 1 && 返の絵0[0].length === 3 && 返の絵0[0].every(x => /^絵:絵\d+/.test(x)) && 門.宿.filter(x => x.端末 === '1台目').length === 3, [返の絵0, 門.宿]);
    await A.p.locator('.nyu:visible input[type=file]').first().setInputFiles([{ name: 'たて.jpg', mimeType: 'image/jpeg', buffer: Buffer.from(品[0], 'base64') }, { name: 'よこ.jpg', mimeType: 'image/jpeg', buffer: Buffer.from(品[1], 'base64') }]);
    await A.p.waitForFunction(() => { const a = [...document.querySelectorAll('.nyu-荷の品')]; return a.length === 2 && !a.some(e => /用意してる/.test(e.textContent)); }, null, { timeout: 15000 }).catch(() => { });
    await A.p.locator('.nyu:visible textarea, .nyu:visible [contenteditable]').first().fill('この2枚を見て').catch(() => { });
    await A.p.locator('.nyu-送:visible').first().click(); await A.p.waitForTimeout(1500);
    let s = await A.様子(); const 送荷 = s.荷[s.荷.length - 1] || [];
    見る(N + '送った直後: 泡に絵が2枚出る', 送荷.length === 2 && 送荷.every(x => /^絵\d+/.test(x)), s.荷);
    await A.p.waitForTimeout(7000); s = await A.様子(); const 行荷 = s.行[s.行.length - 1] || [], 送鍵 = 行荷.map(x => x.鍵);
    見る(N + '行の 荷 に 鍵（k＋11字.jpg）が残る。絵そのものは行に入れない', 行荷.length === 2 && 送鍵.every(k => /^k[0-9a-z]{11}\.jpg$/.test(k)) && 送鍵[0] !== 送鍵[1] && JSON.stringify(行荷).length < 300, 行荷);
    const 置送 = 門.置.filter(x => 送鍵.includes(x.鍵));
    見る(N + '門の棚へ 小さい絵と中くらいの絵が置かれる（2枚 × 2）', 置送.length === 4 && 送鍵.every(k => 置送.some(x => x.鍵 === k && x.種 === '小') && 置送.some(x => x.鍵 === k && x.種 === '大')), 置送);
    見る(N + '置く絵の重さ: 小さい絵 ' + 置送.filter(x => x.種 === '小').map(x => Math.round(x.量 / 1000) + 'KB').join('・') + ' ／ 中くらいの絵 ' + 置送.filter(x => x.種 === '大').map(x => Math.round(x.量 / 1000) + 'KB').join('・'), 置送.filter(x => x.種 === '小').every(x => x.量 > 1500 && x.量 <= M.小の上) && 置送.filter(x => x.種 === '大').every(x => x.量 > 20000 && x.量 <= M.大の上), 置送);
    見る(N + '話す係へ届ける絵は今までどおり（送る大きさのまま 荷の上げ口へ）', 門.荷.length >= 2 && 門.荷.every(x => x.型 === 'image/jpeg' && x.量 > 150000), 門.荷);
    const 置返 = 門.置.filter(x => 鍵々[x.鍵]);
    見る(N + '返事の絵: 1台目が小さい絵を作って棚に置く（3枚・' + 置返.map(x => Math.round(x.量 / 1000) + 'KB').join('・') + '）', 置返.length === 3 && 置返.every(x => x.種 === '小' && x.量 <= M.小の上), 置返);
    見る(N + '置き終わったら 待ちは空', s.待ち.length === 0, s.待ち);
    // ---------- 1台目: 開き直す
    const 読小0 = 門.読小.length, 読大0 = 門.読大.length, 宿0 = 門.宿.length;
    await A.p.reload(); await A.p.waitForTimeout(2600); await A.話へ(); await A.p.waitForTimeout(1200); await A.見てまわる(); s = await A.様子(); await A.写す('1開き直し');
    const 荷2 = s.荷[s.荷.length - 1] || [];
    見る(N + '開き直しても、送った絵は絵のまま（名前の札にならない）', 荷2.length === 2 && 荷2.every(x => /^絵\d+/.test(x)), s.荷);
    見る(N + '開き直した時、門にも宿にも聞かない（この端末の絵の倉から）', 門.読小.length === 読小0 && 門.読大.length === 読大0 && 門.宿.length === 宿0, [門.読小.slice(読小0), 門.読大.slice(読大0), 門.宿.slice(宿0)]);
    await A.p.locator('.awa-荷の絵').last().click(); await A.p.waitForTimeout(900); let m = await A.幕();
    見る(N + '押すと 中くらいの絵で大きく見える（2 / 2・長い辺 ' + (m && m.長) + '）', !!m && m.長 >= 1000 && m.長 <= 1280 && m.字.includes('2 / 2') && /保存/.test(m.字), m); await A.写す('2大きく');
    await A.p.locator('.部-見る-閉').click().catch(() => { }); await A.p.waitForTimeout(300);
    見る(N + '1台目: まちがいなし・⚠ 配線 なし', !A.誤.length && !s.配線, A.誤);
    const 行々 = await A.p.evaluate(() => JSON.parse(localStorage.getItem('チャットと声/話の帳/行々') || '[]')); await A.ctx.close();
    // ---------- 2台目: 門の話の帳から行だけ届いた、まっさらな端末
    const 読小1 = 門.読小.length, 宿1 = 門.宿.length;
    const B = await 端末('2台目', 行々); await B.開く(); await B.見てまわる(); s = await B.様子(); await B.写す('1ほかの端末');
    const 荷B = s.荷[s.荷.length - 1] || [], 画B = s.画[s.画.length - 1] || [];
    見る(N + '2台目: 送った絵が 門の棚から絵で出る（小さい絵・幅320まで）', 荷B.length === 2 && 荷B.every(x => /^絵\d+/.test(x) && +x.slice(1) <= 320), s.荷);
    見る(N + '2台目: 返事の絵も 棚の小さい絵で出る（幅400まで）。宿には聞かない', 画B.length === 3 && 画B.every(x => /^絵:絵\d+/.test(x) && +x.slice(3) <= 400) && 門.宿.length === 宿1, [画B, 門.宿.slice(宿1)]);
    const 聞いた = 門.読小.slice(読小1);
    見る(N + '2台目: 門の棚に聞くのは 泡1つに1回（まとめて）・全部で ' + 聞いた.length + ' 回', 聞いた.length <= 2 && 聞いた.some(x => 送鍵.every(k => x.鍵々.includes(k))) && 聞いた.some(x => Object.keys(鍵々).every(k => x.鍵々.includes(k))), 聞いた);
    const 読大1 = 門.読大.length; await B.p.locator('.awa-荷の絵').first().click(); await B.p.waitForTimeout(250); const 早 = await B.幕(); await B.p.waitForTimeout(1800); m = await B.幕();
    見る(N + '2台目: 押すと すぐ小さい絵が出て（長い辺 ' + (早 && 早.長) + '）、届いたら中くらいの絵に替わる（長い辺 ' + (m && m.長) + '）', !!早 && 早.長 > 0 && 早.長 <= 320 && !!m && m.長 >= 1000 && m.長 <= 1280 && 門.読大.length === 読大1 + 1, [早, m, 門.読大.slice(読大1)]);
    await B.p.locator('.部-見る-閉').click().catch(() => { }); await B.p.waitForTimeout(300);
    await B.p.locator('.awa-画の枠[data-様="絵"]').first().click(); await B.p.waitForTimeout(300); const 早2 = await B.幕(); await B.p.waitForTimeout(1800); m = await B.幕();
    見る(N + '2台目: 返事の絵も 押すと小さい絵のあと 大きい絵に替わる（' + (早2 && 早2.幅) + ' → ' + (m && m.幅) + '）。宿に聞くのは押した1枚だけ', !!早2 && 早2.幅 > 0 && !!m && m.幅 > 400 && 門.宿.length === 宿1 + 1, [早2, m, 門.宿.slice(宿1)]);
    await B.p.locator('.部-見る-閉').click().catch(() => { });
    見る(N + '2台目: まちがいなし・⚠ 配線 なし', !B.誤.length && !s.配線, B.誤); await B.ctx.close();
    // ---------- 2台目の2: 行だけ先に着いて、絵がまだ棚に無い（送った端末が置く前）→ 少しあとに聞き直して絵になる
    門.隠す = true; const B2 = await 端末('2台目の2', 行々); await B2.開く(); await B2.p.waitForTimeout(1500); s = await B2.様子(); const 荷はじめ = s.荷[s.荷.length - 1] || [];
    門.隠す = false; await B2.p.waitForTimeout(13000); s = await B2.様子(); const 荷あと = s.荷[s.荷.length - 1] || [];
    見る(N + '行だけ先に着いた時: はじめは待ちの枠、棚に絵が置かれたら 聞き直して絵になる（開き直さなくても）', 荷はじめ.length === 2 && 荷はじめ.every(x => x === '待ち') && 荷あと.length === 2 && 荷あと.every(x => /^絵\d+/.test(x)), [荷はじめ, 荷あと]); await B2.ctx.close();
    // ---------- 3台目: 門の棚が止まっている
    門.止 = true; const C = await 端末('3台目', 行々); await C.開く(); await C.見てまわる(); s = await C.様子();
    const 荷C = s.荷[s.荷.length - 1] || [], 画C = s.画[s.画.length - 1] || [];
    見る(N + '棚が止まっている時: 持っていない端末は 名前の札（今までと同じ）', 荷C.slice().sort().join() === '札:🖼 たて.jpg,札:🖼 よこ.jpg', s.荷);
    見る(N + '棚が止まっていても: 返事の絵は宿から出る', 画C.length === 3 && 画C.every(x => /^絵:絵\d+/.test(x)), 画C);
    await C.p.locator('.nyu:visible input[type=file]').first().setInputFiles([{ name: 'あとで.jpg', mimeType: 'image/jpeg', buffer: Buffer.from(品[0], 'base64') }]);
    await C.p.waitForFunction(() => { const a = [...document.querySelectorAll('.nyu-荷の品')]; return a.length === 1 && !a.some(e => /用意してる/.test(e.textContent)); }, null, { timeout: 15000 }).catch(() => { });
    await C.p.locator('.nyu-送:visible').first().click(); await C.p.waitForTimeout(8000);
    await C.p.reload(); await C.p.waitForTimeout(2600); await C.話へ(); await C.p.waitForTimeout(1200); await C.見てまわる(); s = await C.様子();
    const 荷C2 = s.荷[s.荷.length - 1] || [];
    見る(N + '棚が止まっていても: 送った端末では 開き直しても絵のまま', 荷C2.length === 1 && /^絵\d+/.test(荷C2[0]), s.荷);
    見る(N + '置けなかった分は覚えている（小・大）', ['小', '大'].every(t => s.待ち.some(x => /^k[0-9a-z]{11}\.jpg$/.test(x[0]) && x[1] === t)), s.待ち);
    門.止 = false; const 置0 = 門.置.length; await C.p.reload(); await C.p.waitForTimeout(2600); await C.話へ(); await C.p.waitForTimeout(9000); s = await C.様子();
    見る(N + '棚が戻ったら、次に開いた時に置く（待ちは空に）', 門.置.slice(置0).filter(x => x.端末 === '3台目' && /^k/.test(x.鍵)).length >= 2 && s.待ち.filter(x => /^k/.test(x[0])).length === 0, [門.置.slice(置0), s.待ち]);
    見る(N + '3台目: まちがいなし・⚠ 配線 なし', !C.誤.length && !s.配線, C.誤); await C.ctx.close();
  }
  await b.close(); fs.rmSync(仮, { recursive: true, force: true }); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.log('❌ 試しが止まった ← ' + String(e && e.stack || e).slice(0, 600)); process.exit(1); });
