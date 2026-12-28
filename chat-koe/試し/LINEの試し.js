// LINEの部屋の試し（12-22）。使い方:  NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/LINEの試し.js [写す先] [スマホ|パソコン|古い]（組を書くと その組だけ。3つを同時に走らせられる）
// ・作り物の人と文だけ。本物の LINE・宿・鍵には触らない
// ・①スマホ（にせの小窓の橋）: 許可がない時の案内 → 選ぶ → 部屋が並ぶ → 開く → 消す　②パソコン（にせの門 = 本物の yado-line.js）: 読む・続き・消す
// ・③混ざらない: 話の帳（localStorage）と、門へ出ていく手紙のどこにも LINE の文が入らない　④古い小窓（v2.7）で壊れない
const fs = require('fs'), path = require('path'), { chromium } = require('playwright'), { DatabaseSync } = require('node:sqlite');
const 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] || '', 組 = process.argv[3] || '';
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.webmanifest': 'application/json' };
let 落ち = 0; function 見る(名, ok, 補) { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + (補 === undefined ? '' : JSON.stringify(補)))); }
const A = 'a'.repeat(16), B = 'b'.repeat(16), C = 'c'.repeat(16), 秘 = 'ひみつの合図さくらもち';
(async () => {
  const { LINEの帳 } = await import('data:text/javascript;base64,' + fs.readFileSync(path.join(根, 'yado-line.js')).toString('base64'));
  const db = new DatabaseSync(':memory:'), 覚え = {}, sql = { exec(q, ...a) { const s = db.prepare(q); if (/^\s*SELECT/i.test(q)) { const r = s.all(...a); return { toArray: () => r, rowsWritten: 0 }; } const r = s.run(...a); return { toArray: () => [], rowsWritten: Number(r.changes) }; } };
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox'] });
  async function 開く(幅, 高, 前仕込み) {
    const ctx = await b.newContext({ viewport: { width: 幅, height: 高 } }), p = await ctx.newPage(); p.誤 = []; p.出 = []; p.線 = 0;
    p.on('pageerror', e => p.誤.push(String(e).slice(0, 200)));
    await p.route(/.*/, async r => {
      const q = r.request(), u = new URL(q.url());
      if (u.hostname !== 'yado.test') return r.abort();
      const 体 = q.postData() || '';
      if (u.pathname === '/_line') { p.線++; return r.fulfill({ json: LINEの帳(sql, JSON.parse(体), 覚え) }); }
      if (体) p.出.push(体);
      if (u.pathname === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
      if (u.pathname === '/_kotae') return r.fulfill({ json: { 行々: [], 今: Date.now(), 値: {}, 答え: [], 帳: [] } });
      if (u.pathname.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
      let f = path.join(根, decodeURIComponent(u.pathname)); if (/[\\/]$/.test(f)) f += 'index.html';
      if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' });
      return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
    });
    if (前仕込み) await p.addInitScript(前仕込み);
    await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(2600);
    await p.evaluate(() => { if (!document.documentElement.hasAttribute('data-話す')) document.querySelector('.土台-灯').click(); }); await p.waitForTimeout(900);
    await p.evaluate(() => { const f = [...document.querySelectorAll('.土台-札')].find(e => /チャット/.test(e.textContent)); if (f) f.click(); }); await p.waitForTimeout(600);
    await p.evaluate(() => { const m = document.querySelector('.ch-頭の戻る'); if (m && m.offsetParent) m.click(); }); await p.waitForTimeout(300);
    return p;
  }
  const 写す = async (p, 名) => { if (先) await p.screenshot({ path: path.join(先, 名 + '.png') }); };
  const 字 = (p, q) => p.evaluate(q => [...document.querySelectorAll(q)].filter(e => e.offsetParent !== null).map(e => e.textContent.trim()), q);
  const 押す = async (p, 字の) => { const r = await p.evaluate(t => { const e = [...document.querySelectorAll('.li-ボ,.li-入口,.ch-部屋の行')].filter(e => e.offsetParent !== null).find(e => e.textContent.includes(t)); if (e) e.click(); return !!e; }, 字の); await p.waitForTimeout(350); return r; };

  // ---------- ① スマホ: にせの小窓の橋
  const 橋 = `(${function (A, B, C, 秘) {
    if (window !== top) return; const 今 = Date.now(), 覚 = window.__橋 = { 許: false, 置: 'inn', 選: {}, 開: [], 名: [{ id: A, name: '見本 花子', group: false, t: 今 - 60000 }, { id: B, name: '見本の家族', group: true, t: 今 - 3600000 }, { id: C, name: '見本 花子', group: false, t: 今 - 9e7 }], 文: {} };
    覚.文[A] = [[今 - 864e5 * 1.2, 'きのうはありがとう'], [今 - 120000, 秘 + '\nhttps://example.com/ だよ'], [今 - 60000, 'スタンプを送信しました', 'スタンプ']].map((x, i) => ({ id: 'a000000' + i, 部屋: A, 時: x[0], だれ: '見本 花子', 自: false, 文: x[1], 種: x[2] || '' }));
    覚.文[B] = [{ id: 'b0000001', 部屋: B, 時: 今 - 3600000, だれ: '見本 太郎', 自: false, 文: '夕飯どうする？', 種: '' }]; 覚.文[C] = [];
    const K = 'aikotoba', 鍵 = f => function (k) { if (k !== K) { 覚.ちがう鍵 = true; return ''; } return f.apply(null, [].slice.call(arguments, 1)); };
    window.YadoKomado = {
      getSetting: () => null, setSetting: () => true, getSettings: () => '{}', close: () => true,
      lineState: 鍵(() => JSON.stringify({ allowed: 覚.許, bound: 覚.許, where: 覚.置, waiting: 0, err: '', hidden: 0 })),
      lineNames: 鍵(() => JSON.stringify(覚.名.map(x => Object.assign({ on: !!覚.選[x.id] }, x)))),
      lineRead: 鍵((h, t) => JSON.stringify({ 部屋々: 覚.名.filter(x => 覚.選[x.id]).map(x => ({ id: x.id, 名: x.name, 組: x.group, 選んだ時: 覚.選[x.id] })), 行々: [].concat.apply([], Object.keys(覚.選).filter(id => !h || h === id).map(id => 覚.文[id])).filter(x => !t || x.時 < +t) })),
      lineFace: 鍵(() => ''), linePick: 鍵(id => { 覚.選[id] = Date.now(); return true; }), lineDrop: 鍵(id => { delete 覚.選[id]; 覚.文[id] = []; return true; }),
      lineWhere: 鍵(w => { 覚.置 = w; return true; }), lineGone: 鍵(j => { 覚.消えた = j; return true; }), lineOpen: 鍵(id => { 覚.開.push(id); return true; }), lineAccess: 鍵(() => { 覚.許可を開いた = true; return true; })
    }; window.__ykLineKey = K;
  }})(${JSON.stringify(A)},${JSON.stringify(B)},${JSON.stringify(C)},${JSON.stringify(秘)})`;
  let p;
  if (!組 || 組 === 'スマホ') {
  p = await 開く(390, 800, 橋);
  見る('スマホ 読みこみでまちがいなし', !p.誤.length, p.誤);
  見る('スマホ ⚠ 配線 が出ていない', !(await p.evaluate(() => /⚠ 配線/.test(document.body.innerText))));
  見る('選ぶ前は LINE の部屋がない・入口がある', (await 字(p, '.li-行')).length === 0 && (await 字(p, '.li-入口')).length === 1);
  await 押す(p, 'LINE の人を選ぶ'); 見る('許可がない時は 手順とボタン', (await 字(p, '.li-手順 li')).length === 2); await 写す(p, '1_許可の案内');
  await 押す(p, '許可の画面を開く'); 見る('許可の画面を開く が橋に届く', await p.evaluate(() => __橋.許可を開いた === true));
  await p.evaluate(() => { __橋.許 = true; __ykLine(); }); await p.waitForTimeout(300);
  見る('許可のあと 名前が3人（同じ名前も別々）', (await 字(p, '.li-選ぶ行')).length === 3); await 写す(p, '2_選ぶ');
  await 押す(p, '映す'); await p.evaluate(() => [...document.querySelectorAll('.li-選ぶ行')].find(e => /家族/.test(e.textContent)).querySelector('.li-ボ').click()); await p.waitForTimeout(300);
  見る('2人選んだ', await p.evaluate(() => Object.keys(__橋.選).length === 2)); await 写す(p, '3_選んだ');
  await 押す(p, '‹ 戻る'); const 行 = await 字(p, '.li-行'); 見る('一覧に2部屋・未読の数が出る', 行.length === 2 && /3$/.test(行[0]), 行); await 写す(p, '4_一覧');
  const 戻数 = () => p.evaluate(() => (document.querySelector('.ch-頭の戻る') || { getAttribute: () => null }).getAttribute('data-未読')); 見る('部屋の ‹ の数にも入る', +(await 戻数()) >= 4, await 戻数());
  await 押す(p, '見本 花子'); await p.waitForTimeout(300); 見る('部屋に3通・日の区切り2つ', (await 字(p, '.li-泡')).length === 3 && (await 字(p, '.li-日')).length === 2); 見る('愛莉たちへの入力欄は出ていない', (await 字(p, '.ch-右')).length === 0); await 写す(p, '5_部屋');
  await p.evaluate(([A]) => { __橋.文[A].push({ id: 'a0000009', 部屋: A, 時: Date.now(), だれ: '見本 花子', 自: false, 文: 'いま着いたよ', 種: '' }); __ykLine(); }, [A]); await p.waitForTimeout(300);
  見る('開いたまま新しい文が出る', (await 字(p, '.li-泡')).pop() === 'いま着いたよ');
  await 押す(p, 'LINE で開く'); 見る('LINE で開く が橋に届く', await p.evaluate(A => __橋.開[0] === A, A));
  await 押す(p, '‹ 戻る'); 見る('読んだら未読が消える', (await 字(p, '.li-行 .ch-部屋の数')).length === 1);
  await p.evaluate(() => document.querySelector('.ch-部屋の行[data-部屋="愛莉"]').click()); await p.waitForTimeout(300); 見る('愛莉の部屋は今までどおり開く', (await 字(p, '.ch-列')).length === 1 && (await 字(p, '.li-面')).length === 0);
  // ③ 混ざらない
  await p.locator('.ch-右 .nyu-欄:visible').first().fill('試しの手紙'); await p.locator('.ch-右 .nyu-送:visible').first().click(); await p.waitForTimeout(3000);
  見る('手紙は出ている', p.出.some(x => x.includes('試しの手紙')), p.出.map(x => x.slice(0, 90))); 見る('出ていく物のどこにも LINE の文がない', !p.出.some(x => x.includes('さくらもち') || x.includes('夕飯どうする')));
  見る('端末の覚え（話の帳など）にも LINE の文がない', !(await p.evaluate(() => JSON.stringify(Object.assign({}, localStorage)))).includes('さくらもち'));
  // 消す
  await p.evaluate(() => document.querySelector('.ch-頭の戻る').click()); await p.waitForTimeout(300); await 押す(p, '見本の家族'); await 押す(p, '🗑'); 見る('1回押しただけでは消えない', await p.evaluate(B => !!__橋.選[B], B)); await 押す(p, '写しを全部消す'); 見る('2回目で消えて一覧に戻る', (await p.evaluate(B => !__橋.選[B], B)) && (await 字(p, '.li-行')).length === 1);
  見る('合言葉をまちがえていない', !(await p.evaluate(() => __橋.ちがう鍵))); 見る('スマホ 終わりまでまちがいなし', !p.誤.length, p.誤); await p.context().close();
  }

  // ---------- ② パソコン: 門から
  if (!組 || 組 === 'パソコン') {
  const 今 = Date.now(), m = (h, id, dt, 文, だれ) => ({ id, 部屋: h, 時: 今 - dt, だれ: だれ || '見本 花子', 自: false, 文, 種: '' });
  LINEの帳(sql, { 部屋々: [{ id: A, 名: '見本 花子', 組: false, 選んだ時: 今 }, { id: B, 名: '見本の家族', 組: true, 選んだ時: 今 }], 足す: Array.from({ length: 80 }, (_, i) => m(A, 'aa0000' + (10 + i), (80 - i) * 60000, i + 1 + '通目')).concat([m(B, 'bb000001', 5000, '夕飯どうする？', '見本 太郎')]) }, 覚え);
  p = await 開く(1280, 800); 見る('パソコン まちがいなし', !p.誤.length, p.誤); 見る('パソコン 門から2部屋', (await 字(p, '.li-行')).length === 2, await 字(p, '.ch-部屋の行')); 見る('パソコン 選ぶ入口は出ない', (await 字(p, '.li-入口')).length === 0);
  await 押す(p, '見本の家族'); 見る('グループは だれが言ったか も出る', (await 字(p, '.li-だれ')).join() === '見本 太郎'); await 写す(p, '6_パソコン');
  await 押す(p, '見本 花子'); 見る('新しい60通', (await 字(p, '.li-泡')).length === 60); await 押す(p, '前の話を見る'); await p.waitForTimeout(500); 見る('前の20通が続く', (await 字(p, '.li-泡')).length === 80);
  LINEの帳(sql, { 足す: [m(A, 'aa000099', 0, 'あとから来た')] , 部屋々: [] }, 覚え); await p.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await p.waitForTimeout(200);
  await p.evaluate(() => { const D = Date.now; Date.now = () => D() + 30000; document.dispatchEvent(new Event('visibilitychange')); }); await p.waitForTimeout(700); 見る('続きだけ取って出る', (await 字(p, '.li-泡')).pop() === 'あとから来た');
  await 押す(p, '🗑'); await 押す(p, '写しを全部消す'); await p.waitForTimeout(500); 見る('パソコンから消せる・門からも消える', (await 字(p, '.li-行')).length === 1 && db.prepare('SELECT COUNT(*) n FROM line_bun WHERE heya = ?').get(A).n === 0);
  見る('門を呼んだ回数が少ない（' + p.線 + '回）', p.線 <= 6); 見る('パソコン 終わりまでまちがいなし', !p.誤.length, p.誤); await p.context().close();
  }

  // ---------- ④ 古い小窓（line… がない）
  if (!組 || 組 === '古い') {
  p = await 開く(390, 800, `window.YadoKomado={getSetting:()=>null,setSetting:()=>true,getSettings:()=>'{}',close:()=>true};`);
  見る('古い小窓でも壊れない・入口は出ない', !p.誤.length && (await 字(p, '.li-入口')).length === 0, p.誤);
  }
  await b.close(); console.log(落ち ? '❌ ' + 落ち + ' 件 落ちた' : '✅ LINEの部屋 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.log('❌ 試しが止まった', e); process.exit(1); });
