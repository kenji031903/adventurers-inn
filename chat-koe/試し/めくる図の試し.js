// めくる図（塊/めくる図.js・門の /_mekuru・yado-mekuru.js）の試し（12-27 セツナ）
//   使い方: NODE_PATH=… CHROMIUM=<ブラウザ> node chat-koe/試し/めくる図の試し.js [写す先か -] [ためしに出す頁.html]
// ・門の棚は にせの倉（手元の SQLite）と にせの受け渡し箱で。画面は にせの門だけ。本物の宿・鍵・ドライブには触らない。頁の中身も ここで作った物
require('./家なし.js'); // 音の元栓: 家をまだ覚えていない宿（前のまま鳴る）で見る
const fs = require('fs'), os = require('os'), path = require('path'), { pathToFileURL } = require('url'), 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : '';
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + String(JSON.stringify(補 === undefined ? '' : 補)).slice(0, 600))); }, 待 = ms => new Promise(f => setTimeout(f, ms));
const 頁 = 印 => `<!DOCTYPE html><html><body style="margin:0;background:#cde"><button id="a">中へ</button><b id="i">${印}</b><script>let 所='0';const 出=()=>{i.textContent='${印}:'+所;if(window.name==='mekuru')parent.postMessage({頁:'所',所},'*')};a.onclick=()=>{所+='-1';出()};addEventListener('message',e=>{if(e.source===parent&&e.data.頁==='へ'){所=e.data.所;出()}});let k='無';try{k=String(parent.document.title)}catch(e){k='切り離し'}document.body.dataset.k=k;出()</script></body></html>`;
async function 門の棚() {
  const 仮 = fs.mkdtempSync(path.join(os.tmpdir(), 'mekuru-')), f = path.join(仮, 'm.mjs'); fs.copyFileSync(path.join(根, 'yado-mekuru.js'), f); const M = await import(pathToFileURL(f).href); fs.rmSync(仮, { recursive: true, force: true });
  const { DatabaseSync } = require('node:sqlite'), db = new DatabaseSync(':memory:'), 覚え = {}; let 今 = Date.UTC(2026, 11, 27, 6), 箱数 = 0;
  const sql = { exec(q, ...a) { const s = db.prepare(q), r = /^\s*SELECT/i.test(q) ? s.all(...a) : (s.run(...a), []); return { toArray: () => r, one: () => r[0] }; } }, 倉 = { mekuru: async d => M.めくる図の帳(sql, Object.assign({ 今 }, d), 覚え) };
  const 箱々 = new Map(), 入れる = (名前, 物) => 箱々.set(名前, typeof 物 === 'string' ? 物 : JSON.stringify(物)), 箱 = async (する, d) => { 箱数++; if (する === '一覧') return { 品: [...箱々.keys()].map((n, i) => ({ id: n, 名前: n, 更新: i })) }; if (する === '取り出す') return { 文: 箱々.get(d.id) }; 箱々.delete(d.id); return {}; };
  const 呼ぶ = d => M.めくる図の口(d, 倉, 箱), 物 = (名, 題, 中, 他) => Object.assign({ 形: 'めくる図1', 名, 題, 中 }, 他);
  入れる('めくる図_a_1.json', 物('a', '図A', 頁('A1'))); 入れる('写真.jpg', 'x'); 入れる('めくる図_b_1.json', 物('b', '図B', 頁('B1')));
  let r = await 呼ぶ({ 箱: true }); 見る('棚: 箱に届いた図を取りこんで 片づける。ほかの物は さわらない', r.本体.新 === 2 && r.本体.図.length === 2 && [...箱々.keys()].join() === '写真.jpg', [r, [...箱々.keys()]]);
  const 版 = r.本体.図.find(x => x.名 === 'a').版; r = await 呼ぶ({ 読む: 'a' }); 見る('棚: 読むと 中身が返る', r.本体.題 === '図A' && r.本体.中 === 頁('A1') && r.本体.版 === 版, r.本体.題); 見る('棚: 版が同じなら 中身を送らない', JSON.stringify((await 呼ぶ({ 読む: 'a', 版 })).本体) === '{"同じ":true}'); 見る('棚: 無い図は 無', (await 呼ぶ({ 読む: 'zz' })).本体.無 === true);
  const n = 箱数; await 呼ぶ({ 箱: true }); 見る('棚: 箱を見るのは 1分に1回まで', 箱数 === n); 今 += 61e3; 入れる('めくる図_a_2.json', 物('a', '図A', 頁('A2'))); 入れる('めくる図_b_2.json', 物('b', '図B', 頁('B1'))); r = await 呼ぶ({ 箱: true }); 見る('棚: 同じ名は 新しい中身に替わり、同じ中身は 書かない', r.本体.新 === 1 && (await 呼ぶ({ 読む: 'a' })).本体.中 === 頁('A2') && r.本体.図[0].名 === 'a' && 箱々.size === 1, r.本体);
  今 += 61e3; 入れる('めくる図_x_1.json', '{"形":"めくる図1","名":"../x"}'); 入れる('めくる図_y_1.json', 'こわれ'); r = await 呼ぶ({ 箱: true }); 見る('棚: 形のちがう物は 入れず、箱に残して わけを言う', /形のちがう/.test(r.本体.わけ) && r.本体.図.length === 2 && 箱々.size === 3, r.本体); 箱々.clear();
  今 += 61e3; 入れる('めくる図_b_3.json', { 形: 'めくる図1', 名: 'b', 下げる: true }); r = await 呼ぶ({ 箱: true }); 見る('棚: 下げる', r.本体.図.map(x => x.名).join() === 'a', r.本体); 見る('棚: 形のちがう頼みは 断る', (await 呼ぶ({ 読む: '../a' })).番号 === 400 && (await 呼ぶ({})).番号 === 400);
  const 門 = fs.readFileSync(path.join(根, 'yado-gate.js'), 'utf8'), 巻 = fs.readFileSync(path.join(根, 'wrangler.jsonc'), 'utf8'), 合 = /if \(ok === '合鍵'[^\n]*/.exec(門)[0]; 見る('門: /_mekuru を門が受け、合鍵は入れない', /u\.pathname !== '\/_mekuru'/.test(門) && /u\.pathname === '\/_mekuru'/.test(門) && /"\/_mekuru"/.test(巻) && !/_mekuru/.test(合));
}
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.webmanifest': 'application/json' };
async function 画面(b, 幅, 高, 出す頁) {
  const N = 幅 + ': ', 門 = { 図: [{ 名: 'a', 題: '図A', 版: '1', 中: 出す頁 || 頁('A1') }], 読 : 0 }, 指 = 幅 < 700, ctx = await b.newContext({ viewport: { width: 幅, height: 高 }, serviceWorkers: 'block', hasTouch: 指, isMobile: 指, deviceScaleFactor: 先 ? 2 : 1 });
  await ctx.route(/.*/, async r => {
    const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return process.env.JI && /fonts/.test(u.hostname) ? require(process.env.JI)(r) : r.abort(); const 道 = decodeURIComponent(u.pathname);
    if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
    if (道 === '/_mekuru') { const d = JSON.parse(r.request().postData()), 図 = 門.図.map(({ 名, 題, 版 }) => ({ 名, 題, 版 })); if (d.読む) { 門.読++; const x = 門.図.find(x => x.名 === d.読む); return r.fulfill({ json: x.版 === d.版 ? { 同じ: true } : x }); } return r.fulfill({ json: { 図 } }); }
    if (道 === '/_kotae') return r.fulfill({ json: { 値: {}, 答え: [], 帳: [], 行々: [], 今: 1 } }); if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
    let f = path.join(根, 道); if (f.endsWith('/')) f += 'index.html'; if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); if (f.endsWith('めくる図.js')) return r.fulfill({ contentType: 型['.js'], body: fs.readFileSync(f, 'utf8').replace('}, function (道具) {', '}, function (道具) { window.__画 = 道具.画面;') }); return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
  });
  const p = await ctx.newPage(), 誤 = []; p.setDefaultTimeout(8000); p.on('pageerror', e => { if (!/serviceWorker/.test(String(e))) 誤.push(String(e).slice(0, 300)); }) /* 切り離した枠で playwright の印付けが止まる分は 数えない */; const 開く = async () => { await p.waitForFunction(() => window.__画 && __画.品がある('めくる図') && document.querySelector('.土台-灯'), null, { timeout: 25000 }); await 待(1500); await p.evaluate(() => __画.品を開く('めくる図')); await p.waitForSelector('.mk-枠', { state: 'attached' }); await 待(1500); };
  const 所 = () => p.evaluate(() => { const f = document.querySelector('.mk-枠').getBoundingClientRect(), w = document.querySelector('.mk-枠').closest('.土台-ページ'), t = w.querySelector('.wk-帯').getBoundingClientRect(), r = w.getBoundingClientRect(); return { 上: Math.round(f.top - t.bottom), 下: Math.round(r.bottom - f.bottom), 横: Math.round(r.width - f.width), 見: !!w.getClientRects().length && !w.hidden, 高: Math.round(f.height) }; });
  const 中 = () => p.frames().find(f => f !== p.mainFrame() && f.name() === 'mekuru'), 字 = () => 中().evaluate(() => (document.getElementById('i') || document.getElementById('dai')).textContent);
  await p.goto('https://yado.test/chat-koe/'); await 開く(); const a = await 所(); 見る(N + '窓の題の帯の すぐ下から 底まで、すき間なく', a.見 && Math.abs(a.上) <= 2 && a.下 >= 0 && a.下 <= 4 && a.横 <= 6 && a.高 > 300, a); if (先) await p.screenshot({ path: path.join(先, 'めくる図_' + 幅 + '.png') });
  if (出す頁) { await 中().click('.mai[data-me=ima] .zu-b'); await 待(700); 見る(N + '渡した頁: 押すと めくれる', !/今ある/.test(await 字()), await 字()); if (先) await p.screenshot({ path: path.join(先, 'めくる図_' + 幅 + '_中.png') }); if (指) { await p.goBack(); await 待(1200); } else { await 中().press('body', 'ArrowLeft'); await 待(900); } 見る(N + '渡した頁: ' + (指 ? 'スマホの戻る' : '←') + 'で 図へ', /今ある/.test(await 字()) && (await 所()).見, await 字()); 見る(N + '止まりがない', !誤.length, 誤); return ctx.close(); }
  見る(N + '頁は 宿から切り離されている', await 中().evaluate(() => document.body.dataset.k) === '切り離し');
  await 中().click('#a'); await 待(1700); await 中().click('#a'); await 待(1700); 見る(N + '頁の中で 奥へ', await 字() === 'A1:0-1-1', await 字());
  if (指) { await p.goBack(); await 待(1300); 見る(N + 'スマホの戻るで 1つ前の紙', await 字() === 'A1:0-1', await 字()); await p.goBack(); await 待(1300); 見る(N + 'もう1回で 初めの図', await 字() === 'A1:0' && (await 所()).見, await 字()); await p.goBack(); await 待(1300); 見る(N + 'もう1回で 窓が閉じる', await p.evaluate(() => { const w = document.querySelector('.mk-枠').closest('.土台-ページ'); return w.hidden || !w.getClientRects().length || getComputedStyle(w).display === 'none'; })); }
  const 前読 = 門.読; await p.reload(); await 開く(); 見る(N + '開き直し: 端末の写しから出て、中身は聞き直さない', await 字() === 'A1:0' && 門.読 === 前読, [await 字(), 門.読 - 前読]);
  門.図 = [{ 名: 'a', 題: '図A', 版: '2', 中: 頁('A2') }, { 名: 'b', 題: '図B', 版: '1', 中: 頁('B1') }]; await p.reload(); await 開く(); 見る(N + '新しい版が届いたら 替わる', /^A2/.test(await 字()), await 字()); 見る(N + '2枚になったら 選ぶ札が出る', await p.locator('.mk-枠').evaluate(e => e.parentNode.querySelectorAll('.部-札').length) === 2); await p.evaluate(() => [...document.querySelector('.mk-枠').parentNode.querySelectorAll('.部-札')][1].click()); await 待(900); 見る(N + '札で もう1枚へ', /^B1/.test(await 字()), await 字());
  見る(N + '止まりがない', !誤.length, 誤); await ctx.close();
}
(async () => {
  await 門の棚(); if (!process.env.CHROMIUM) { console.log('（CHROMIUM がないので 画面は飛ばした）'); process.exit(落ち ? 1 : 0); }
  const { chromium } = require('playwright'), b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox'] }), 頁2 = process.argv[3] ? fs.readFileSync(process.argv[3], 'utf8') : '';
  await Promise.all([[390, 800], [1280, 800]].map(x => 画面(b, x[0], x[1], 頁2).catch(e => 見る(x[0] + ': 止まった ' + String(e).slice(0, 400), false))));
  await b.close(); console.log(落ち ? '❌ ' + 落ち + 'こ' : '全部〇'); process.exit(落ち ? 1 : 0);
})();
