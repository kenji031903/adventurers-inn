// 倉の枠の試し（12-24 けんじ「門を通るときって、なるべく一回のほうがいいのかな。開発終わっても、無料の回数使い切っちゃう作りだとちょっと困りそう」）。node chat-koe/試し/倉の枠の試し.js
// ・見張りの「まだ」は、倉が眠って起きるたびに表をなめない（12-24 の朝に止まったわけ） ・同じ話を何度送られても書かない・2つの端末で取り合わない
// ・今日の数（くじ引きの数え）が本当の数に近い ・多い日は 飾りから休み、話と手紙と株の注文は最後まで ・使い切った時に 生の英語を出さない・本当の数を消さない ・片づけは1日1回
// にせの倉（手元の SQLite）だけ。読んだ行の数は ここでは分からないので、走った文で見る
require('./家なし.js'); // 音の元栓: 家をまだ覚えていない宿（前のまま鳴る）で見る
const fs = require('fs'), os = require('os'), path = require('path'), { pathToFileURL } = require('url');
let 落ち = 0; const 見る = (n, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + n + (ok ? '' : ' ← ' + JSON.stringify(補))); };
(async () => {
  let DB; try { DB = require('node:sqlite').DatabaseSync; } catch (e) { console.log('（この node には SQLite がないので飛ばした）'); return; }
  const 根 = path.resolve(__dirname, '..', '..'), 仮 = fs.mkdtempSync(path.join(os.tmpdir(), 'waku-'));
  fs.writeFileSync(path.join(仮, 'package.json'), '{"type":"module"}'); fs.writeFileSync(path.join(仮, 'cf.js'), 'export class DurableObject { constructor(c, e) { this.ctx = c; this.env = e; } }');
  for (const f of fs.readdirSync(根).filter(f => /^yado-.*\.js$/.test(f))) { let t = fs.readFileSync(path.join(根, f), 'utf8').replace(/'cloudflare:workers'/g, "'./cf.js'"); if (f === 'yado-gate.js') t = t.replace('async function 通った人か(req) {', 'async function 通った人か(req) { return globalThis.__だれ;'); fs.writeFileSync(path.join(仮, f), t); }
  const 門 = await import(pathToFileURL(path.join(仮, 'yado-gate.js')).href), { YadoKura, 枠の上 } = 門; globalThis.__だれ = '人';
  const 棚 = {}, 文々 = []; let 満 = false, 読み足し = 0;
  const env = { YADO_KEY: 'x', HONKAN_URL: 'https://script.google.com/macros/s/x/exec', KURA: { idFromName: n => ({ n, equals: o => o && o.n === n }), get: id => 倉々[id.n] || (倉々[id.n] = 起こす(id.n)) } }; let 倉々 = {};
  function 起こす(n) { const db = 棚[n] || (棚[n] = new DB(':memory:')); return new YadoKura({ id: { n }, getWebSockets: () => [], storage: { sql: { exec: (q, ...a) => { if (満) throw new Error('Exceeded allowed rows read or written in Durable Objects free tier.'); 文々.push(q); const st = db.prepare(q); let 行 = [], w = 0; if (/^\s*SELECT/i.test(q)) 行 = st.all(...a); else { w = Number(st.run(...a).changes) || 0; if (/^\s*(CREATE|DROP)/i.test(q)) w = 0; } return { toArray: () => 行, one: () => 行[0], rowsWritten: w, rowsRead: 行.length + 読み足し }; } } } }, env); }
  const 眠る = () => { 倉々 = {}; }, 主 = () => env.KURA.get(env.KURA.idFromName('宿の倉')), 待 = [], ctx = { waitUntil: p => 待.push(Promise.resolve(p).catch(() => { })) }, 静まる = async () => { for (let i = 0; i < 5; i++) { await Promise.all(待.splice(0)); await new Promise(f => setTimeout(f, 1)); } };
  const 呼ぶ = async (道, 体) => { const r = await 門.default.fetch(new Request('https://yado.test' + 道, { method: 'POST', body: JSON.stringify(体) }), env, ctx); return { s: r.status, 字: await r.text() }; };
  // 1) 見張りの まだ
  await 主().tegami({ 出す: { id: 'tegami-0001', 荷札: { a: 1 } } }, '人'); await 静まる(); 眠る(); 文々.length = 0; await 主().tegami({ まだ: true }, '合鍵'); await 静まる();
  見る('見張りの まだ: 起きた直後でも、消す文も 表ぜんぶを見る文も走らない', !文々.some(q => /^\s*DELETE|COUNT\(/i.test(q)) && 文々.filter(q => /^\s*SELECT/i.test(q) && !/kyou/.test(q)).length === 1, 文々);
  文々.length = 0; 眠る(); const 行 = (id, 文, 足) => Object.assign({ id, だれ: 'けんじ', 文, 時: 1e12, 更: 1e12 }, 足 || {}); await 呼ぶ('/_kotae', { 話: { 出す: [行('hanashi-1', 'やあ')], から: 1e12 } }); await 静まる();
  見る('話を1行出す: 起きた直後でも 表ぜんぶを数えない', !文々.some(q => /^\s*DELETE|COUNT\(/i.test(q)), 文々);
  // 2) 同じ話・取り合い
  const 書いた話 = () => 文々.filter(q => /INSERT INTO hanashi/.test(q)).length; 文々.length = 0; for (let i = 0; i < 5; i++) await 呼ぶ('/_kotae', { 話: { 出す: [行('hanashi-1', 'やあ')], から: 1e12 } }); 見る('同じ話を何度送られても 書かない', 書いた話() === 0, 書いた話());
  文々.length = 0; for (let i = 0; i < 6; i++) await 呼ぶ('/_kotae', { 話: { 出す: [行('hanashi-1', 'やあ', i % 2 ? { 読: { 愛莉: 1 } } : {})], から: 1e12 } }); const 残 = JSON.parse((await 呼ぶ('/_kotae', { 話: { 出す: [], から: 0 } })).字).行々.find(x => x.id === 'hanashi-1'); 見る('同じ版で中身がちがう話: 1回で決まり、既読の付いた方が残る（交互に書き続けない）', 書いた話() === 1 && 残.読 && 残.読.愛莉, [書いた話(), 残]);
  // 3) 数え
  for (let i = 0; i < 1200; i++) await 呼ぶ('/_kotae', { 話: { 出す: [行('kazoe-' + String(i).padStart(5, '0'), 'x')], から: Date.now() + 1e6 } }); await 静まる();
  眠る(); let x = 主().数え(); 見る('今日の数: 眠って起きても残り、本当の数（書き 約1,200・門・倉の呼び 約1,210。話を出して受けるのは 倉の1回）に近い', x.書いた行 > 800 && x.書いた行 < 1900 && x.門を呼んだ > 700 && x.門を呼んだ < 1900 && x.倉を呼んだ > 700 && x.倉を呼んだ < 1900, x);
  // 3の2) 動画の名を替える（外す・戻す）: 中身はそのまま・先にある名へは替えない・2度目の同じ頼みは済み
  { const 置 = (名, n) => 主().himitsu({ する: '置く', 名, 代: 'abcdef' + n, 番: 0, 全: 1, 体: new Uint8Array(100 + n).buffer }), 替 = async (名, 新) => { const r = await 主().himitsu({ する: '名を替える', 名, 新 }); return r.わけ || 'ok'; };
    await 置('ため_1.mp4', 1); await 置('ため_2.mp4', 2); const r = [await 替('ため_2.mp4', 'ため_1.mp4'), await 替('ため_2.mp4', '外した_a_ため_2.mp4'), await 替('ため_2.mp4', '外した_a_ため_2.mp4'), await 替('無い.mp4', '無い2.mp4')], 品 = (await 主().himitsu({ する: '一覧' })).filter(x => /ため_/.test(x[0])).map(x => x[0] + x[1]).sort();
    見る('動画の名を替える: 中身は残り、先にある名は上書きしない', r.join() === '同じ名がある,ok,ok,まだ無い' && 品.join() === 'ため_1.mp4101,外した_a_ため_2.mp4102', [r, 品]); }
  // 4) 段
  const 今日にする = o => { const k = 主(); k.今日を読む(); Object.assign(k.今日, o); k.今日をしまう(); 眠る(); }, 試す = async f => { try { const r = await f(); return r === false ? '書かない' : 'ok'; } catch (e) { return /朝9時に戻る/.test(e.message) ? '休み' : 'だめ ' + e.message; } };
  const 一通り = async () => [await 試す(() => 主().sakuin_oku('a', String(Math.random()))), await 試す(() => 主().tomo_oku('量', String(Math.random()), Date.now())), await 試す(() => 主().ai({ 前: true, 週: 'w' })), await 試す(() => 主().hanashi_oku([{ id: 'dan-' + Math.random(), kou: 1, body: '{}' }])), await 試す(async () => { const r = await 主().tegami({ 出す: { id: 'dan-' + String(Math.random()).slice(2, 12), 荷札: 1 } }, '人'); if (!r.受けた) throw new Error('受けない'); }), await 試す(() => 主().kabu({ 替える: ['米の帳', 0, '{"版":0}'] }))].join('・');
  見る('ふだん: 全部書ける', await 一通り() === 'ok・ok・ok・ok・ok・ok', await 一通り());
  今日にする({ 読: { 宿の倉: 枠の上.読 * 0.55 } }); let r = await 一通り(); 見る('読みが5割: 飾り（索引）だけ休む', r === '休み・ok・ok・ok・ok・ok', r); 見る('　読むのは まだ休まない', await 試す(() => 主().sakuin_yomu('a')) === 'ok');
  今日にする({ 読: { 宿の倉: 枠の上.読 * 0.8 } }); r = await 一通り(); 見る('読みが8割: メーターなども休む', r === '休み・休み・ok・ok・ok・ok', r); 見る('　飾りは 読むのも休む・話は読める', await 試す(() => 主().sakuin_yomu('a')) === '休み' && await 試す(() => 主().hanashi_yomu(1)) === 'ok');
  今日にする({ 読: { 宿の倉: 枠の上.読 * 0.95 } }); r = await 一通り(); 見る('読みが9割5分: 話・手紙・株の注文だけ残る', r === '休み・休み・休み・ok・ok・ok', r);
  今日にする({ 読: {}, 書: { 絵の倉: 枠の上.書 * 0.8 } }); r = await 一通り(); 見る('書きこみの枠でも同じ段', r === '休み・休み・ok・ok・ok・ok', r); 今日にする({ 書: { 宿の倉: 1234 } });
  // 5) 使い切った時
  満 = true; 眠る(); const 出 = []; for (const [道, 体] of [['/_kotae', { 話: { 出す: [], から: 1 } }], ['/_kotae', { 共: { 読む: ['量'] } }], ['/_tegami', { 様子: true }], ['/_tegami', { 出す: { id: 'tegami-0009', 荷札: 1 } }], ['/_line', { 読む: true }], ['/_kabu', { 米: '様子' }], ['/_himitsu?一覧=1', {}]]) 出.push((await 呼ぶ(道, 体)).字); await 静まる();
  見る('使い切った時: 生の英語を出さない', !出.some(t => /Exceeded|Durable/.test(t)) && 出.filter(t => /朝9時に/.test(t)).length >= 4, 出);
  const 満の数 = JSON.parse((await 呼ぶ('/_kotae', { 倉の数: true })).字); 満 = false; 眠る(); 見る('使い切った時: 数が読めないことを言い、本当の数を消さない', 満の数.不明 === true && 主().数え().書いた行 >= 1234, [満の数.不明, 主().数え().書いた行]);
  // 6) 片づけ
  眠る(); 文々.length = 0; const 一 = 主().片づける(); 眠る(); const 二 = 主().片づける(); 見る('片づけは1日1回だけ（眠っても覚えている）', 一 === true && 二 === false, [一, 二]);
  fs.rmSync(仮, { recursive: true, force: true }); console.log(落ち ? '❌ 落ちた ' + 落ち + ' 件' : '✅ ぜんぶ通った'); process.exit(落ち ? 1 : 0);
})();
