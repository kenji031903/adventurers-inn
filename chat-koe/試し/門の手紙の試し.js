// 門の手紙の口（/_tegami の中）の試し（12-22 夜 けんじ「受け取りがちょっと遅い」）。node chat-koe/試し/門の手紙の試し.js
// ・門が持って待つ（返事が来たらすぐ返る・待つ間に別の手紙が出たら いったん返る・時間が来たら返る）・見張りの まだ も画面が開いている間だけ待つ・書く行の数は前と同じ
// にせの倉（手元の SQLite）だけ。本物の門・鍵には触らない
const fs = require('fs'), os = require('os'), path = require('path'), { pathToFileURL } = require('url');
let 落ち = 0; const 見る = (n, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + n + (ok ? '' : ' ← ' + JSON.stringify(補))); }, 休む = ms => new Promise(f => setTimeout(f, ms));
(async () => {
  let DB; try { DB = require('node:sqlite').DatabaseSync; } catch (e) { console.log('（この node には SQLite がないので飛ばした）'); return; }
  const 根 = path.resolve(__dirname, '..', '..'), 仮 = fs.mkdtempSync(path.join(os.tmpdir(), 'mon-'));
  fs.writeFileSync(path.join(仮, 'package.json'), '{"type":"module"}'); fs.writeFileSync(path.join(仮, 'cf.js'), 'export class DurableObject { constructor(c, e) { this.ctx = c; this.env = e; } }');
  for (const f of fs.readdirSync(根).filter(f => /^yado-.*\.js$/.test(f))) fs.writeFileSync(path.join(仮, f), fs.readFileSync(path.join(根, f), 'utf8').replace(/'cloudflare:workers'/g, "'./cf.js'"));
  const { YadoKura } = await import(pathToFileURL(path.join(仮, 'yado-gate.js')).href);
  let 書 = 0; const db = new DB(':memory:'), sql = { exec: (q, ...a) => { const st = db.prepare(q); let 行 = [], w = 0; if (/^\s*(SELECT|PRAGMA)/i.test(q)) 行 = st.all(...a); else { w = Number(st.run(...a).changes) || 0; if (/^\s*(CREATE|DROP)/i.test(q)) w = 0; } 書 += w; return { toArray: () => 行, one: () => 行[0], rowsWritten: w, rowsRead: 行.length }; } };
  const 倉 = new YadoKura({ storage: { sql }, blockConcurrencyWhile: f => f() }, {}), 測 = async p => { const t = Date.now(); return [await p, Date.now() - t]; };
  const 出す = id => 倉.tegami({ 出す: { id, 荷札: { 本文: 'x' } } }, '人');
  // 見張りの まだ
  let [r, ms] = await 測(倉.tegami({ まだ: true }, '合鍵')); 見る('まだ: 画面が開いていない時は すぐ返る', !r.手紙.length && ms < 100, ms);
  await 倉.tegami({ 様子: true }, '人'); let p = 測(倉.tegami({ まだ: true }, '合鍵')); await 休む(400); 書 = 0; await 出す('id-000001'); [r, ms] = await p; 見る('まだ: 待っている間に手紙が出たら すぐ渡す（' + ms + 'ms）', r.手紙.length === 1 && ms < 700, [ms, r]);
  await 倉.tegami({ 受けた: 'id-000001' }, '合鍵'); [r, ms] = await 測(倉.tegami({ まだ: true }, '合鍵')); 見る('まだ: 来なければ 6秒で返る（見張りの時間切れ 8秒より前）', !r.手紙.length && ms > 5500 && ms < 6800, ms);
  // 12-27 絵つきの手紙（荷札の 絵 = 棚の鍵）: 絵を読める見張りにだけ渡す。様子 で 画面にも分かる
  { const 書0 = 書; let 様 = await 倉.tegami({ 様子: true }, '人'); const 前の = 様.絵; await 倉.tegami({ 出す: { id: 'id-e00001', 荷札: { 本文: 'x', 絵: [{ 鍵: 'kaaaaaaaaaaa.jpg', 名: 'a' }] } } }, '人'); const 古 = await 倉.手紙の口({ まだ: true }, '合鍵'), 新 = await 倉.手紙の口({ まだ: true, 絵: true }, '合鍵'); 様 = await 倉.tegami({ 様子: true }, '人');
    見る('絵つきの手紙は 絵を読める見張りにだけ渡す', 前の === false && !古.手紙.length && 新.手紙.length === 1 && 様.絵 === true, [前の, 古, 新, 様]); await 倉.tegami({ 下げる: 'id-e00001' }, '人'); 書 = 書0; }
  // 画面の 見る
  [r, ms] = await 測(倉.tegami({ 見る: ['id-000001'], 待つ: 10 }, '人')); 見る('見る: はじめの1回は すぐ返る', ms < 100 && r.返事['id-000001'].門の状 === '受けた' && r.返事['id-000001'].印, r); let 前 = { 'id-000001': r.返事['id-000001'].印 };
  p = 測(倉.tegami({ 見る: ['id-000001'], 待つ: 10, 前 }, '人')); await 休む(500); await 倉.tegami({ 返事: { id: 'id-000001', 本文: 'できたよ', 状態: '済み', 済み: true, 差出人: '愛莉' } }, '合鍵'); [r, ms] = await p; 見る('見る: 返事が来たら すぐ返る（' + ms + 'ms）', r.返事['id-000001'].本文 === 'できたよ' && ms < 800, [ms, r]);
  見る('書いた行は 手紙1通で3回のまま', 書 === 3, 書);
  前 = { 'id-000001': r.返事['id-000001'].印 }; [r, ms] = await 測(倉.tegami({ 見る: ['id-000001'], 待つ: 1, 前 }, '人')); 見る('見る: 変わらなければ 待つ秒で返る', ms > 900 && ms < 1500, ms);
  p = 測(倉.tegami({ 見る: ['id-000001'], 待つ: 10, 前 }, '人')); await 休む(300); await 出す('id-000002'); [r, ms] = await p; 見る('見る: 待つ間に別の手紙が出たら いったん返る', ms < 700, ms);
  [r, ms] = await 測(倉.tegami({ 見る: ['id-000001'] }, '人')); 見る('見る: 待つ を言わない古い画面には 今までどおり すぐ返す', ms < 100 && r.返事['id-000001'].本文 === 'できたよ', ms); [r, ms] = await 測(倉.tegami({ 見る: ['nai-000009'], 待つ: 10, 前: {} }, '人')); 見る('見る: 門に無い手紙は待たずに「無い」と返す', ms < 100 && r.返事['nai-000009'].無い, ms);
  [r] = await 測(倉.tegami({ 下げる: 'id-000002' }, '人')); 見る('下げる は今までどおり', r.下げた === true, r); 見る('待つ人が残らない', !倉.待つ人 || 倉.待つ人.size === 0, 倉.待つ人 && 倉.待つ人.size);
  fs.rmSync(仮, { recursive: true, force: true }); console.log(落ち ? '❌ 落ちた ' + 落ち + ' 件' : '✅ ぜんぶ通った'); process.exit(落ち ? 1 : 0);
})();
