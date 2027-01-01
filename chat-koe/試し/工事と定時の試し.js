// 工事と定時の試し（12-30）。使い方: NODE_PATH=… CHROMIUM=<ブラウザ> node chat-koe/試し/工事と定時の試し.js [写す先か -] [390|330|1280]
// ・見る所: 決めの帳と同じ印と数／チャットの泡の下の字と 同じ言葉／けんじの番／形のちがう行を 数で言う／読めない時に「無い」と言わない／押すと その手紙の泡へ
// ・帳も手紙も 全部ここで作った物。本物の宿・門・鍵には触らない
const fs = require('fs'), path = require('path'), 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : '', 組 = process.argv[3] || '';
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + String(JSON.stringify(補 === undefined ? '' : 補)).slice(0, 900))); };
const 頭 = '# 決めの帳\n\n## 帳\n', 行 = (印, 題, 日) => `- ${印} ｜ ${題} ｜ 塊/作りもの.js ｜ 人 ｜ ${日}`;
const 帳 = 頭 + [行('✅', '見えた物', '12-01'), ...[1, 2, 3, 4, 5, 6].map(i => 行('📦', '入れた物その' + i, '12-0' + (i + 1))), 行('🔨', '帳の作ってる物', '12-28'), 行('📌', '決めただけの物', '12-29'), 行('⏸', '止めてある物', '12-29'), 行('💭', '話している物', '12-30'), 行('やめた', 'やめた物', '12-30'), 行('🚀', '知らない印', '12-30'), '- 🔨 ｜ 足りない ｜ 所'].join('\n') + '\n';
{ // 帳の分け方は 骨組みの道具（mimawari/決め.js）と同じ数になる
  const 決 = require('../../mimawari/決め.js'), 元 = fs.readFileSync(path.join(根, 'chat-koe/塊/工事と定時.js'), 'utf8'), 始 = 元.indexOf('  function 帳を分ける(字)'), 終 = 元.indexOf('  function 帳を読む()');
  const 分ける = new Function("var 印の字 = " + /印の字 = (\{[^}]+\})/.exec(元)[1] + ';' + 元.slice(始, 終) + 'return 帳を分ける;')(), 本 = 決.骨の字(決.帳の名) || 頭 + 行('🔨', '置き場が無い箱の にせの帳', '01-05'), a = 分ける(本), r = 決.読む(本), 列 = (r.行々 || r.列 || r).filter(x => x.印 !== 'やめた');
  見る('本物の帳: 道具と同じ印が 同じ順', a && !a.だめ && a.列.map(x => x.印).join() === 列.map(x => x.印).join(), [a && a.列.length, 列.length, Object.keys(r)]);
  見る('空の字・見出しの無い字は 読めないと分かる', 分ける('') === null && 分ける(行('🔨', 'あ', '01-05')) === null);
  const 長 = 分ける(頭 + 行('🔨', 'あ'.repeat(300), '01-05')); 見る('とても長い題も落とさない', 長.列.length === 1 && 長.列[0].日 === '1/5', 長);
}
const { pathToFileURL } = require('url'), JST = s => Date.parse(s + '+09:00');
function 印の試し(定, 見る) { // 下書き: 外の係
  const 分 = 60000, 長 = 定.結果の印('だめ' + 'あ'.repeat(100), null, 1000), 静 = 定.結果の印('見た', null, 1000), 近 = 1000 + 58 * 分;
  見る('結果の印: 休み・空は書かない', 定.結果の印('休み', null, 1000) === null && 定.結果の印('', null, 1000) === null);
  見る('結果の印: 長いだめは60字', Boolean(長 && 長.時 === 1000 && 長.だめ.length === 60));
  見る('結果の印: 見たは静付き', Boolean(静 && 静.時 === 1000 && 静.静 === true));
  見る('印を足す: 静は59分以内なら書かない', 定.印を足す({ a: { 時: 1000 } }, { a: { 時: 近, 静: true } }, 近) === null);
  const 後 = 定.印を足す({ a: { 時: 1000, だめ: '失敗' } }, { a: { 時: 2000, 静: true } }, 2000);
  見る('印を足す: だめの後の静は書く', Boolean(後 && 後.a.時 === 2000 && !後.a.だめ));
  const 元 = { a: { 時: 1000 } }; 定.印を足す(元, { a: { 時: 2000 } }, 2000); 見る('印を足す: 元の物を変えない', 元.a.時 === 1000);
  const 二 = 定.印を足す({}, { a: { 時: 2000 }, b: { 時: 2000 } }, 2000); 見る('印を足す: 2つを一度に', Boolean(二 && 二.a.時 === 2000 && 二.b.時 === 2000));
  const 休 = 定.持ち主へ({ id: '発信の予約', 休: true }), 戻 = 定.持ち主へ({ id: '発信の予約', 休: false }); 見る('持ち主へ: 発信の予約を休む・戻す', 休.発信.止める === true && 戻.発信.止める === false);
  const 数 = 定.持ち主へ({ id: 'お手本', 数: 3 }), 零 = 定.持ち主へ({ id: 'お手本', 休: true }); 見る('持ち主へ: お手本の数と休む', 数.手本.回数 === 3 && 零.手本.回数 === 0);
  見る('持ち主へ: 知らない物は受けない', 定.持ち主へ({ id: '知らない' }) === null && 定.持ち主へ({ id: '' }) === null);
}
function 手紙の荷() { // 下書き: 外の係
  const 今 = Date.now(), 分 = 60000, 段 = (n, 済, 後) => Array.from({ length: n }, (x, i) => i < 済 ? { 番: i + 1, 題: '済んだ段' + (i + 1), 印: '📦', 版: '0101-120' + i, 動: 今 - 9 * 分 } : Object.assign({ 番: i + 1, 題: 'まだの段' + (i + 1), 印: '⏸' }, 後));
  return { 通常: { 形: '手紙1', 枚: [
    { id: 't1', 題: '動く手紙', 時: 今 - 90 * 分, 始: 今 - 60 * 分, 動き: { 時: 今 - 3 * 分, 字: '作りものの作業を試す' }, 段: 段(6, 5, { 印: '🔨', 動: 今 - 5 * 分 }) },
    { id: 't2', 題: '止まった手紙' + '長'.repeat(50), 時: 今 - 900 * 分, 始: 今 - 800 * 分, 動き: { 時: 今 - 125 * 分, 字: 'x'.repeat(60) }, 段: 段(3, 0, { 印: '🔨', 動: 今 - 300 * 分, 題: 'と'.repeat(70) }) },
    { id: 't3', 題: 'まだの手紙', 時: 今, 段: 段(4, 0) }, { id: 't4', 題: '済んだ手紙', 時: 今 - 9e6, 始: 今 - 8e6, 済: 今 - 6e6, 段: 段(2, 2) },
    { id: 't5', 題: '分からない手紙', 時: 今, 始: 今 - 99 * 分, 段: 段(2, 1, { 印: '❔', わけ: '版が出たか、まだ分からない', 動: 今 - 2 * 分 }) }] }, 空: { 形: '手紙1', 枚: [] } };
}
async function 定時の計算() { // 決めが無ければ 今までと同じ・休む・時刻・頻度・曜日・範囲の外は断る。門の口と時計は にせの倉で
  const 定 = await import(pathToFileURL(path.join(根, 'yado-teiji.js')).href), 朝 = JST('2026-12-30T05:50:10'); 印の試し(定, 見る);
  見る('決めが無い・こわれている時は いつも動く', 定.名簿.every(x => 定.動くか({}, x.id, 朝) && 定.動くか(定.開く('こわれた'), x.id, 朝)));
  let d = {}; const 変 = (o, パ) => { const r = 定.変える(d, o, パ || [], 朝); if (r.決め) d = r.決め; return r.わけ || ''; };
  変({ id: '見まわり', 休: true }); 見る('休む・戻す', !定.動くか(d, '見まわり', 朝) && (変({ id: '見まわり', 休: false }), 定.動くか(d, '見まわり', 朝)));
  変({ id: '見まわり', 時刻: '07:10' }); 見る('時刻を遅らせる', !定.動くか(d, '見まわり', 朝) && 定.動くか(d, '見まわり', JST('2026-12-30T07:10:05')));
  変({ id: '集め', 曜: '土日' }); 見る('曜日', !定.動くか(d, '集め', JST('2026-12-30T07:40:00')) && 定.動くか(d, '集め', JST('2027-01-02T07:40:00')));
  変({ id: '株の理由', 毎: 30 }); 見る('頻度: 1時間に2回', Array.from({ length: 12 }, (x, i) => 定.動くか(d, '株の理由', JST('2026-12-30T10:00:03') + i * 3e5)).filter(Boolean).length === 2);
  見る('範囲の外・知らない物・形ちがいは断る', [{ id: '見まわり', 時刻: '12:00' }, { id: '見まわり', 時刻: '7時' }, { id: '株の理由', 毎: 7 }, { id: '郵便', 休: true }, { id: '見まわり', 休: 'はい' }, { id: '集め', 曜: '海の日' }, { id: 'blk-ない#0', 休: true }].every(o => 変(o)));
  const 印 = 定.印の形({ 形: '定時1', 時: 朝, 行々: [{ id: 'blk-朝の一枚#0', 絵: '🌅', 名: '朝の一枚', 役: 'x', 時刻: '05:40', 時: 朝, 余計: '鍵' }, { id: '<b>', 時刻: '05:40' }, { id: 'blk-毎#0', 毎: 30, だめ: '止まった' }] });
  見る('パソコンの印: 決まった欄だけ', 印.行々.length === 2 && !('余計' in 印.行々[0]) && 定.印の形({ 形: 'x' }) === null, 印);
  let DB; try { DB = require('node:sqlite').DatabaseSync; } catch (e) { console.log('（SQLite がないので 門は飛ばした）'); return; }
  const 仮 = fs.mkdtempSync(path.join(require('os').tmpdir(), 'teiji-')); fs.writeFileSync(path.join(仮, 'package.json'), '{"type":"module"}'); fs.writeFileSync(path.join(仮, 'cf.js'), 'export class DurableObject { constructor(c, e) { this.ctx = c; this.env = e; } }');
  for (const f of fs.readdirSync(根).filter(f => /^yado-.*\.js$/.test(f))) { let t = fs.readFileSync(path.join(根, f), 'utf8').replace(/'cloudflare:workers'/g, "'./cf.js'"); if (f === 'yado-gate.js') t = t.replace('// 中身。主 = 倉の口', 'export { 定時の答え as _答え, 定時の回 as _回, 帳の答え as _帳 };\n// 中身。主 = 倉の口'); fs.writeFileSync(path.join(仮, f), t); }
  const 門 = await import(pathToFileURL(path.join(仮, 'yado-gate.js')).href), 倉々 = {}, 本取 = globalThis.fetch; globalThis.fetch = async () => new Response('{}', { status: 503 });
  const env = { YADO_KEY: 'x', KURA: { idFromName: n => ({ n }), get: id => { if (倉々[id.n]) return 倉々[id.n]; const db = new DB(':memory:'); return 倉々[id.n] = new 門.YadoKura({ id, getWebSockets: () => [], waitUntil: p => Promise.resolve(p).catch(() => { }), abort: () => { }, storage: { setAlarm: async () => { }, getAlarm: async () => null, deleteAlarm: async () => { }, sql: { databaseSize: 5e6, exec: (q, ...a) => { a = a.map(v => v instanceof ArrayBuffer ? new Uint8Array(v) : v === undefined ? null : v); const st = db.prepare(q); let 行 = [], 書 = 0; if (/^\s*SELECT/i.test(q)) 行 = st.all(...a); else 書 = Number(st.run(...a).changes) || 0; return { toArray: () => 行, one: () => 行[0], rowsWritten: 書, rowsRead: 行.length }; } } } }, env); } } };
  const 主 = env.KURA.get({ n: '宿の倉' }), 聞く = async 変 => (await 門._帳({ 定時: 変 ? { 変える: 変 } : { 見る: true } }, env, 主)).本体, 行 = (r, id) => r.行々.find(x => x.id === id);
  let r = await 聞く(); 見る('門: 名簿が全部並ぶ・はじめは 自分の決めを持つ物のほか 休みなし', 定.名簿.every(x => 行(r, x.id)) && 定.名簿.filter(x => !x.自).every(x => !行(r, x.id).休) && 行(r, '決めの見まわり').固, r);
  r = await 聞く({ id: 'よその板', 休: true }); 見る('門: 休みが残る', 行(r, 'よその板').休 && 行(await 聞く(), 'よその板').休);
  r = await 聞く({ id: 'お手本', 数: 3 }); 見る('門: お手本の回数は お手本の決めが変わる', 行(r, 'お手本').数 === 3 && !行(r, 'お手本').休, [r.わけ, 行(r, 'お手本')]);
  r = await 聞く({ id: 'お手本', 休: true }); const 休 = 行(r, 'お手本').休; r = await 聞く({ id: 'お手本', 休: false }); 見る('門: お手本を休んで戻すと 前の回数', 休 && 行(r, 'お手本').数 === 3, 行(r, 'お手本'));
  for (const id of ['発信の予約', '発信の下書き', '毎週の漫画']) { r = await 聞く({ id, 休: true }); const a = 行(r, id), w = r.わけ; r = await 聞く({ id, 休: false }); const c = 行(r, id); 見る('門: ' + id + ' を休む・戻す', a.休 === true && c.休 === false, [w, a, r.わけ, c]); }
  Object.values(倉々).forEach(k => { k.hasshin_tokei = async () => undefined; }); await 聞く({ id: '株の理由', 休: true }); await 門._回(env, JST('2026-12-30T10:00:05')); r = await 聞く(); 見る('門: 時計の回で 前回の印が付く・休みの物は付かない', 行(r, '発信の予約').時 && !行(r, '株の理由').時 && !行(r, 'よその板').時, r.行々.map(x => [x.id, x.時, x.だめ]));
  { // 手紙の進み: 合鍵の口で受け、人の口の 共 で読める。形ちがい・大きすぎは受けない
    const 送 = m => 主.tegami({ 手紙の進み: m }, '合鍵'), 読 = async () => (await 門._帳({ 共: { 読む: ['手紙の進み'] } }, env, 主)).本体.値['手紙の進み'];
    見る('門: 手紙の進みを受けて 人の口で読める', (await 送(手紙の荷().通常)).受けた === true && (await 読()).値.枚.length === 5, await 読());
    見る('門: 形のちがう物・大きすぎる物は受けず 前のまま', !(await 送({ 形: 'x', 枚: [] })).受けた && !(await 送({ 形: '手紙1', 枚: ['あ'.repeat(50001)] })).受けた && (await 読()).値.枚.length === 5);
    const 人 = await 主.tegami({ 手紙の進み: { 形: '手紙1', 枚: [] } }, '人'); 見る('門: 合鍵でない口からは 変えられない', !(人 && 人.受けた) && (await 読()).値.枚.length === 5, 人);
  }
  { // 役割: 型は 部品が本当に使う定数から出る。AI を使う部品が 名のり（係）を忘れたら ここで落ちる
    const 除 = { 'yado-mimi.js': '字の中で言うだけ', 'yado-soto.js': '機械の写し（使う側が名のる）' }, AI = /@cf\/|gpt-oss|gemini-\d|claude-|whisper|env\.AI\.run|外の係に\(|ジェミニ\(|Groqに\(|検索で\(/, 忘れ = fs.readdirSync(根).filter(f => /^yado-.*\.js$/.test(f) && !除[f]).filter(f => { const t = fs.readFileSync(path.join(根, f), 'utf8').replace(/^\s*\/\/.*$/gm, ''); return AI.test(t) && !/export const 係 = |const 門の係 = /.test(t); });
    見る('役割: AI を使う部品が 全部名のっている', !忘れ.length, 忘れ);
    const 役 = await import(pathToFileURL(path.join(仮, 'yado-yakuwari.js')).href), 読 = async () => (await 門._帳({ 役割: { 見る: true } }, env, 主)).本体, 前 = await 読();
    const 名々 = 前.行々.map(x => x.なに), 定々 = new Set(); for (const f of fs.readdirSync(仮).filter(f => /^yado-.*\.js$/.test(f))) for (const x of (await import(pathToFileURL(path.join(仮, f)).href)).係 || []) { if (x.定) 定々.add(x.定); if (!名々.includes(x.なに)) 見る('役割: ' + f + ' の ' + x.なに + ' が出る', false); }
    見る('役割: 定時の名簿が 全部どれかの行に出る・かさならない', 定.名簿.every(x => 定々.has(x.id) || 名々.includes(x.名)) && new Set(名々).size === 名々.length, 名々);
    見る('役割: 全部に だれ・何・所 がある・パソコンが まだの時は そう分かる', 前.パの時 === 0 && 前.行々.length > 25 && 前.行々.every(x => x.分 && x.だれ && x.何 && x.所 && !/undefined|NaN|@cf/.test(JSON.stringify(x))), 前.行々);
    見る('役割: 型の名', ['claude-haiku-4-5-20251001', 'gemini-3.6-flash', '@cf/openai/gpt-oss-120b', 'opus'].map(役.型の名).join() === 'Claude Haiku 4.5,Gemini 3.6 Flash,GPT OSS 120B,Opus', 役.型の名('claude-haiku-4-5-20251001'));
    const 印を = 型 => 主.tegami({ 定時の印: { 形: '定時1', 時: 朝, 行々: [{ id: 'blk-朝#0', 絵: '🌅', 名: '朝の一枚', 役: 'x', 時刻: '05:40' }], 係: [{ 分: '家の仕事', なに: '夜の読みもの', だれ: '宿のAI', 何: [型], 所: '家のパソコン', ひとこと: 'あ'.repeat(300), 余計: '鍵' }, { なに: 'だれも無い' }] } }, '合鍵');
    await 印を('claude-haiku-5-5'); const a = await 読(), 夜 = r => r.行々.find(x => x.なに === '夜の読みもの'); await 印を('claude-opus-5-6'); const c = await 読();
    見る('役割: 型を替えて届くと 字が変わる・決まった欄だけ・長い字は切る', a.パの時 > 0 && 夜(a).何 === 'Claude Haiku 5.5' && 夜(c).何 === 'Claude Opus 5.6' && 夜(a).添.length < 130 && !/余計|鍵/.test(JSON.stringify(夜(a))) && !a.行々.some(x => x.なに === 'だれも無い') && a.行々.some(x => x.なに === '朝の一枚' && x.所 === '家のパソコン'), [夜(a), 夜(c)]);
  }
  globalThis.fetch = 本取;
}
(async () => { await 定時の計算(); if (!process.env.CHROMIUM) { console.log('（CHROMIUM がないので 画面は飛ばした）'); process.exit(落ち ? 1 : 0); } await 画面の試し(); })().catch(e => { console.log('❌ 止まった', e); process.exit(1); });
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml' };
async function 画面の試し() {
  const { chromium } = require('playwright'), b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox'] });
  await Promise.all([[390, 800], [330, 560], [1280, 800]].filter(x => !組 || 組 === String(x[0])).map(async ([幅, 高]) => {
    const N = 幅 + ': ', st = { 帳 }, ctx = await b.newContext({ viewport: { width: 幅, height: 高 }, hasTouch: 幅 < 700, serviceWorkers: 'block', locale: 'ja-JP', timezoneId: 'Asia/Tokyo' });
    await ctx.addInitScript(() => {
      const 頭 = 'チャットと声/', 書 = (k, v) => localStorage.setItem(頭 + k, JSON.stringify(v)), 今 = Date.now(); if (localStorage.getItem(頭 + '話の帳/行々')) return; 書('鍵', 'tameshi-no-kagi-dake-0000');
      const 頼 = (n, 文, o) => [{ id: 'k' + n, だれ: 'けんじ', 文, 部屋: 'API', 道: 'API', 時: 今 - 6e5 + n }, Object.assign({ id: 'r' + n, だれ: '愛莉', 文: '', 部屋: 'API', 道: 'API', 状態: '待ち', 元: 'k' + n, 時: 今 - 6e5 + n }, o)];
      書('話の帳/行々', [].concat(頼(1, '作りものの頼み・動いている'), 頼(2, '作りものの頼み・順番'), 頼(3, '作りものの頼み・聞いている')));
      const 待 = (n, 進) => ({ id: '20261230-10000' + n + '-abcd', 行: 'r' + n, 始め: 今 - 5e5, 名: '愛莉', 素: 'x', 前: [], 頭: '', API: true, 門: true, 進 });
      書('チャット/待ち', [待(1, { 印: '🔨 作ってる', 今: '裏の命令: 作りものの作業', 始: 今 - 4e5, 動: 今 - 6e4 }), 待(2, { 印: '⏸ 待ち', 今: '2番目', 始: 今 - 4e5, 動: 今 - 6e4 }), 待(3, { 印: '⏸ 待ち', 今: '答えを待ってるよ', 始: 今 - 4e5, 動: 今 - 6e4 })]);
    });
    await ctx.route(/.*/, async r => {
      const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname);
      if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
      if (道 === '/_kotae') {
        const 送 = (() => { try { return JSON.parse(r.request().postData() || '{}').定時; } catch (e) { return null; } })();
        if (/"役割":/.test(r.request().postData() || '')) { if (st.役だめ) return r.abort('internetdisconnected'); const y = await import(pathToFileURL(path.join(根, 'yado-yakuwari.js')).href); return r.fulfill({ json: y.役割([{ 分: '話す', なに: '作りものの返事', だれ: 'ひなた', 何: ['gemini-9-flash', 'claude-haiku-5-5'], 所: '無料の枠', ひとこと: '作りもの' }], st.役パ) }); }
        if (送) { if (st.定時だめ) return r.abort('internetdisconnected'); let わけ = ''; if (送.変える) { st.変.push(送.変える); const x = st.定.変える(st.決, 送.変える, st.パ, Date.now()); if (x.決め) st.決 = x.決め; else わけ = x.わけ; } const v = o => ({ 値: JSON.stringify(o), 時: 1 }), 今 = Date.now();
          return r.fulfill({ json: Object.assign(st.定.一覧({ 定時: v(st.決), 定時の印: v({ 集め: { 時: 今 - 36e5 }, よその板: { 時: 今 - 72e5, だめ: '途中で止まった' } }), 定時の印PC: v({ 時: 今, 行々: st.パ }), 見まわり: { 値: '{}', 時: 今 - 9e6 } }, { 止: false, 自動: true, 漫画週: 2, 漫画休み: false }, { 帳: { 設定: { 回数: 3 }, 見た: 今 - 6e5 } }), わけ ? { わけ } : {}) }); }
        const 共 = (() => { try { return JSON.parse(r.request().postData() || '{}').共; } catch (e) { return null; } })(); if (共 && (共.読む || []).includes('手紙の進み')) { if (st.手だめ) return r.abort('internetdisconnected'); return r.fulfill({ json: { 値: st.手 ? { 手紙の進み: { 値: st.手, 時: 1 } } : {} } }); }
        if (共 && (共.読む || []).includes('決めの帳')) return st.帳 === null ? r.abort('internetdisconnected') : r.fulfill({ json: { 値: { 決めの帳: { 値: { 形: '決め1', 帳: st.帳 }, 時: 1 } } } });
        return r.fulfill({ json: { 値: {}, 答え: [], 帳: [], 行々: [], 今: Date.now() } });
      }
      if (道.startsWith('/_')) return r.fulfill({ status: 404, json: { わけ: '試し' } });
      let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' });
      let 中 = fs.readFileSync(f); if (f.endsWith('裏の掲示板.js')) 中 = 中.toString().replace('}, function (道具) {', '}, function (道具) { window.__画 = 道具.画面;'); return r.fulfill({ body: 中, contentType: 型[path.extname(f)] || 'application/octet-stream' }).catch(() => { });
    });
    const 開く = async () => { const p = await ctx.newPage(); p.誤 = []; p.on('pageerror', e => p.誤.push(String(e))); await p.goto('https://yado.test/chat-koe/'); await p.waitForFunction(() => window.__画 && document.querySelector('.土台-灯'), null, { timeout: 60000 }); await p.waitForTimeout(1200); return p; };
    const 工 = async p => { await p.evaluate(() => { [...document.querySelectorAll('.wk-閉')].filter(e => e.offsetParent).forEach(e => e.click()); __画.ページを見せる('工事と定時'); }); await p.waitForFunction(() => { const e = document.querySelector('.kj-工事'); return e && e.offsetParent && !/読んでいるよ/.test(e.innerText); }, null, { timeout: 15000 }).catch(() => { }); await p.waitForTimeout(500); return p.evaluate(() => document.querySelector('.kj-工事').innerText); };
    const 節 = (t, 題) => { const i = t.indexOf(題); if (i < 0) return ''; const 後 = t.slice(i + 題.length), j = 後.search(/🙋 けんじの番|🔨 今の仕事|⏸ 待っている物|📦 入れた物/); return j < 0 ? 後 : 後.slice(0, j); };
    let p = await 開く(), t = await 工(p); if (先) await p.screenshot({ path: path.join(先, '工事_' + 幅 + '.png') });
    見る(N + 'けんじの番: 答えを待つ手紙だけ', /聞いている/.test(節(t, '🙋 けんじの番')) && !/順番/.test(節(t, '🙋 けんじの番')), t);
    見る(N + '今の仕事: 泡と帳の両方', /動いている[\s\S]*裏の命令: 作りものの作業/.test(節(t, '🔨 今の仕事')) && /帳の作ってる物/.test(節(t, '🔨 今の仕事')) && /話している物/.test(節(t, '🔨 今の仕事')), t);
    見る(N + '待っている物: 順番の手紙・止めた物・決めただけの物', /2番目/.test(節(t, '⏸ 待っている物')) && /止めてある物/.test(t) && /決めただけの物/.test(t), t);
    見る(N + '入れた物: 新しい5件と 残りの数・やめた物は出ない', /その6[\s\S]*その2/.test(t) && /残りの 2 件/.test(t) && !/やめた物/.test(t), t);
    見る(N + '形のちがう行を 数で言う', /形のちがう行が 2 つ/.test(t), t);
    const 形 = await p.evaluate(() => { const e = document.querySelector('.土台-ページ[data-ページ="工事と定時"]'); return { 横: e.scrollWidth - e.clientWidth, 低: [...e.querySelectorAll('.部-帯 button,.kj-工事 button,summary')].filter(x => x.offsetParent && x.getBoundingClientRect().height < 32).map(x => x.innerText + x.getBoundingClientRect().height) }; });
    見る(N + '横にはみ出さない・押す所が低すぎない', 形.横 <= 1 && !形.低.length, 形);
    await p.evaluate(() => { [...document.querySelectorAll('.kj-工事 *')].filter(e => /^作りものの頼み・動いている/.test(e.innerText || '')).map(e => e.closest('button,[role=button],.yb-行')).filter(Boolean)[0].click(); }); await p.waitForTimeout(1500);
    const 泡 = await p.evaluate(() => { const e = document.querySelector('.土台-ページ[data-ページ="チャット"]'), a = [...document.querySelectorAll('*')].filter(x => x.offsetParent && !x.children.length && /^🔨 作ってる・今:/.test(x.textContent)).map(x => x.textContent); return { 見: !!(e && e.offsetParent), a }; });
    見る(N + '押すと チャットの泡へ・言葉が同じ', 泡.a.some(x => x.includes('裏の命令: 作りものの作業')), 泡);
    見る(N + 'まちがい0', !p.誤.length, p.誤); await p.close();
    { // ⏰ 定時
      st.定 = await import(pathToFileURL(path.join(根, 'yado-teiji.js')).href); st.決 = {}; st.変 = []; st.パ = [{ id: 'blk-朝の一枚#0', 絵: '🌅', 名: '朝の一枚', 役: '朝に見る1枚を用意する', 時刻: '05:40', 時: Date.now() - 36e5 }, { id: 'blk-書庫の見張り#0', 絵: '🖼️', 名: '書庫の写真を軽く', 役: '写真を小さくする', 毎: 30 }];
      const p = await 開く(); await 工(p); 見る(N + 'はじめの札は 工事が光る', await p.evaluate(() => { const a = [...document.querySelectorAll('.kj [aria-current=page]')].map(e => e.textContent); return a.length === 1 && /工事/.test(a[0]); }));
      const 札 = () => p.evaluate(() => [...document.querySelectorAll('.kj .部-札')].find(e => /定時/.test(e.textContent)).click()), 静まる = async () => { await p.waitForFunction(() => { const e = document.querySelector('.kj-定時'); return e.offsetParent && !/読んでいるよ/.test(e.innerText) && !/いるよ…/.test(document.querySelector('.kj .部-帯').innerText); }, null, { timeout: 15000 }).catch(() => { }); await p.waitForTimeout(250); }, 番 = id => p.locator('[data-定時="' + id + '"]'), 字 = id => 番(id).innerText();
      await 札(); await 静まる(); const 数 = await p.locator('.kj-番').count(); 見る(N + '定時: 名簿とパソコンと置き場が全部並ぶ', 数 === st.定.名簿.length + 3, 数); if (先) await p.screenshot({ path: path.join(先, '定時_' + 幅 + '.png') });
      見る(N + '定時: 前回の ○✕', /前回 ○/.test(await 字('集め')) && /前回 ✕[\s\S]*途中で止まった/.test(await 字('よその板')) && /まだ記録がない/.test(await 字('株の理由')), await 字('よその板'));
      const 止 = id => 番(id).locator('[role=switch],input[type=checkbox]').first().click({ force: true });
      await 止('見まわり'); await 静まる(); 見る(N + '定時: 見まわりを休むと 注意が1行', st.決.見まわり && st.決.見まわり.休 && /⚠.*気づけない/.test(await 字('見まわり')), [st.変, await 字('見まわり')]); await 止('見まわり'); await 静まる(); 見る(N + '定時: もう一度押すと戻る', !st.決.見まわり.休 && !/⚠/.test(await 字('見まわり')), st.決);
      await 番('集め').getByText('時刻を変える').click(); await 番('集め').locator('input[type=time]').fill('08:00'); if (先) { await 番('集め').scrollIntoViewIfNeeded(); await p.screenshot({ path: path.join(先, '定時_直す_' + 幅 + '.png') }); } await 番('集め').getByText('この時刻にする').click(); await 静まる(); 見る(N + '定時: 時刻が変わる', st.決.集め.時刻 === '08:00' && /毎日 8:00/.test(await 字('集め')), [st.決, await 字('集め')]);
      await 番('blk-書庫の見張り#0').getByText('頻度を変える').click(); await 番('blk-書庫の見張り#0').getByText('1時間ごと', { exact: true }).click(); await 静まる(); 見る(N + '定時: 頻度が変わる（パソコンの分）', st.決['blk-書庫の見張り#0'].毎 === 60, st.決);
      見る(N + '定時: 変えられない物に スイッチが無い', await 番('決めの見まわり').locator('button,input').count() === 0);
      const 形 = await p.evaluate(() => { const e = document.querySelector('.土台-ページ[data-ページ="工事と定時"]'); return { 横: e.scrollWidth - e.clientWidth, 低: [...e.querySelectorAll('.kj-定時 button')].filter(x => x.offsetParent && x.getBoundingClientRect().height < 32).map(x => (x.innerText || x.className) + x.getBoundingClientRect().height) }; }); 見る(N + '定時: 横にはみ出さない・押す所が低すぎない', 形.横 <= 1 && !形.低.length, 形);
      st.定時だめ = true; await 止('集め'); await 静まる(); 見る(N + '定時: 変えられなかった時は そう言い、前の形のまま', /変えられなかった/.test(await p.evaluate(() => document.querySelector('.kj .部-帯').innerText)) && /毎日 8:00/.test(await 字('集め')) && !st.決.集め.休, await 字('集め')); st.定時だめ = false;
      見る(N + '定時: まちがい0', !p.誤.length, p.誤); await p.close();
    }
    { // 🎭 役割
      const p = await 開く(); await 工(p); const 札 = () => p.evaluate(() => [...document.querySelectorAll('.kj .部-札')].find(e => /役割/.test(e.textContent)).click()), 待 = async () => { await p.waitForFunction(() => { const e = document.querySelector('.kj-役割'); return e.offsetParent && !/読んでいるよ/.test(document.querySelector('.kj').innerText); }, null, { timeout: 15000 }).catch(() => { }); await p.waitForTimeout(250); }, 字 = () => p.locator('.kj-役割').innerText(), 行 = p.locator('.kj-役'), しぼ = n => p.locator('.kj-しぼり').getByText(n, { exact: true }).click();
      st.役だめ = true; await 札(); await 待(); 見る(N + '役割: 読めない時は そう言う', /つながらない|電波/.test(await 字()) && !await 行.count(), await 字()); st.役だめ = false; await p.locator('.kj .部-帯').getByText('読み直す').click(); await 待();
      const 全 = await 行.count(); 見る(N + '役割: 並ぶ・パソコンの分が まだの時は そう言う', 全 > 20 && /まだ届いていない/.test(await 字()), 全); if (先) await p.screenshot({ path: path.join(先, '役割_' + 幅 + '.png') });
      await 行.first().click(); 見る(N + '役割: 押すと 動く所と かわりの係', /作りものの返事[\s\S]*ひなた　Gemini 9 Flash[\s\S]*動く所: 無料の枠[\s\S]*Claude Haiku 5\.5 がかわる/.test(await 行.first().innerText()), await 行.first().innerText()); if (先) await p.screenshot({ path: path.join(先, '役割_開_' + 幅 + '.png') });
      await 行.first().click(); 見る(N + '役割: もう一度で とじる', !/動く所/.test(await 行.first().innerText()));
      await しぼ('機械だけ'); const 機 = await 行.locator('small').allInnerTexts(); 見る(N + '役割: しぼると その係だけ', 機.length && 機.length < 全 && 機.every(t => /^機械　/.test(t)), 機); await しぼ('家のパソコン'); 見る(N + '役割: 家のパソコンでしぼる', await 行.count() >= 1 && await 行.count() < 全); await しぼ('ぜんぶ'); 見る(N + '役割: ぜんぶに戻る', await 行.count() === 全);
      const 形 = await p.evaluate(() => { const e = document.querySelector('.土台-ページ[data-ページ="工事と定時"]'); return { 横: e.scrollWidth - e.clientWidth, 低: [...e.querySelectorAll('.kj-役割 button')].filter(x => x.getBoundingClientRect().height < 44).map(x => x.innerText), 絵: [...e.querySelectorAll('.kj-役 img')].filter(i => i.complete && !i.naturalWidth).length }; }); 見る(N + '役割: 横にはみ出さない・押す所が低すぎない・絵が割れない', 形.横 <= 1 && !形.低.length && !形.絵, 形);
      見る(N + '役割: まちがい0', !p.誤.length, p.誤); await p.close();
    }
    { // 手紙の進み
      const 荷 = 手紙の荷(); st.手 = 荷.通常; let p = await 開く(), t = await 工(p); const 札 = 題 => p.locator('.kj-手紙').filter({ hasText: 題 }), 仕 = 節(t, '🔨 今の仕事'); if (先) await p.screenshot({ path: path.join(先, '手紙_' + 幅 + '.png') });
      const a = await 札('動く手紙').innerText(); 見る(N + '手紙: 動いている物だけが カードで 今の仕事に出る', await p.locator('.kj-手紙').count() === 3 && /動く手紙[\s\S]*6つのうち5つ/.test(仕) && !/まだの手紙|済んだ手紙/.test(仕), t);
      見る(N + '手紙: 段は番号の順・印と言葉・版', /1\. 済んだ段1[\s\S]*0101-1200[\s\S]*6\. まだの段6/.test(a) && (a.match(/📦 入れた/g) || []).length === 5 && /🔨 作ってる/.test(a), a);
      見る(N + '手紙: 作ってる段に 今の1行と 最後に動いた時', /今: 作りものの作業を試す[\s\S]*最後に動いた: 3分前/.test(a), a); const b = await 札('止まった手紙').innerText(); 見る(N + '手紙: 長く動いていなければ そう出る', /2時間前から動いていない/.test(b) && !/最後に動いた/.test(b), b);
      const c = await 札('分からない手紙').innerText(); 見る(N + '手紙: 版が分からない時は 分からない と出て、数に入れない', /❔ 分からない/.test(c) && /2つのうち1つ/.test(c), c); 見る(N + '手紙: まだの物は待ちに・済んだ物は入れた物に1行', /まだの手紙[\s\S]*4つ/.test(節(t, '⏸ 待っている物')) && /済んだ手紙[\s\S]*2つのうち2つ/.test(節(t, '📦 入れた物')), t);
      const 形 = await p.evaluate(() => { const e = document.querySelector('.土台-ページ[data-ページ="工事と定時"]'), 棒 = [...document.querySelectorAll('.kj-棒')].map(x => x.firstChild.getBoundingClientRect().width / x.getBoundingClientRect().width); return { 横: e.scrollWidth - e.clientWidth, 出: [...e.querySelectorAll('.kj-手紙 *')].filter(x => x.scrollWidth > x.clientWidth + 1 && x.clientWidth).length, 棒 }; }); 見る(N + '手紙: はみ出さない・棒の長さが数と同じ', 形.横 <= 1 && !形.出 && 形.棒.some(x => Math.abs(x - 5 / 6) < .01), 形);
      st.手だめ = true; await p.close(); p = await 開く(); t = await 工(p); await p.waitForTimeout(400); t = await p.evaluate(() => document.querySelector('.kj-工事').innerText); 見る(N + '手紙: 読めない時は 前に見た分を出して そう言う', /動く手紙/.test(t) && /前に見た/.test(t), t); st.手だめ = false; st.手 = 荷.空; await p.close(); p = await 開く(); t = await 工(p); 見る(N + '手紙: 無い時は 何も増えない', !await p.locator('.kj-手紙').count() && /帳の作ってる物/.test(t) && !p.誤.length, [t, p.誤]); await p.close(); st.手 = null;
    }
    st.帳 = null; p = await 開く(); t = await 工(p); 見る(N + 'つながらない時は 前に見た分を出して そう言う', /帳の作ってる物/.test(t) && /つながらない|電波/.test(t) && /前に見た/.test(t), t);
    await p.evaluate(() => localStorage.removeItem('チャットと声/工事と定時/控え')); await p.close(); p = await 開く(); t = await 工(p); 見る(N + '一度も読めていない時に「無い」と言わない', /つながらない|電波/.test(t) && !/まだないよ|待っている物はないよ/.test(t), t);
    await ctx.close();
  }));
  await b.close(); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
}
