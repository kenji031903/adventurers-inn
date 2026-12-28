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
  { // 12-27 外の係への頼みを パソコンへ回す: 見張りが ひなた: true と言う間だけ。倉に書かない
    let 答 = await 倉.hinata_tanomu('hinataaaaaaaa1', 'x', 500); const 寝 = 答.わけ; await 倉.手紙の口({ まだ: true }, '合鍵'); const 古 = (await 倉.hinata_tanomu('hinataaaaaaaa2', 'x', 500)).わけ; 見る('頼み: 見張りが 受けると言っていなければ すぐ「寝ている」', /寝ている/.test(寝) && /寝ている/.test(古), [寝, 古]);
    await 倉.手紙の口({ まだ: true, ひなた: true }, '合鍵'); await 倉.tegami({ 様子: true }, '人'); const 待 = 測(倉.tegami({ まだ: true, ひなた: true }, '合鍵')); await 休む(200); const 書前 = 書, 頼 = 倉.hinata_tanomu('hinataaaaaaaa3', 'しごと', 3000), [来, 間] = await 待; const 次 = 倉.手紙の口({ まだ: true, ひなた: true }, '合鍵');
    見る('頼み: 待っている見張りに すぐ渡り、2度は渡さない', 来.ひなた && 来.ひなた.length === 1 && 来.ひなた[0].文 === 'しごと' && 間 < 700 && !次.ひなた, [来, 間, 次]); const 受 = 倉.手紙の口({ ひなた答え: { id: 'hinataaaaaaaa3', 字: 'できた', モデル: 'm' } }, '合鍵'); 答 = await 頼; 見る('頼み: 答えが戻る・倉に書かない', 受.受けた && 答.字 === 'できた' && 答.モデル === 'm' && 書 === 書前, [受, 答, 書]);
    const 遅 = await 倉.hinata_tanomu('hinataaaaaaaa4', 'x', 150), 後 = 倉.手紙の口({ ひなた答え: { id: 'hinataaaaaaaa4', 字: 'おそい' } }, '合鍵'); 見る('頼み: 時間が来たら わけを返し、遅れた答えは捨てる', /時間内/.test(遅.わけ) && !後.受けた, [遅, 後]); 見る('頼み: 人の口からは 頼みも答えも出し入れできない', !倉.手紙の口({ ひなた答え: { id: 'x', 字: 'y' } }, '人').受けた && !('ひなた' in 倉.手紙の口({ まだ: true, ひなた: true }, '人'))); 倉.見張りの時 = 0; 倉.人の時 = 0; }
  { // 12-29 試験場: パソコンが置く かかった量の表。合鍵だけが置け、見張りの印は動かさない
    const 書0 = 書, t = Date.now(), 表 = { 形: '試験場1', 時: t, 行々: [{ 番: '1', 題: 'にせ' }] }, 印 = 倉.見張りの時, 答 = 倉.手紙の口({ 試験場: 表 }, '合鍵'), 置 = 倉.tomo_yomu(['試験場']).試験場; 見る('試験場: 合鍵で置けて、人の口で読める。見張りの印は動かない', 答.受けた === true && JSON.parse(置.値).行々.length === 1 && 倉.見張りの時 === 印, [答, 置]);
    const 大 = 倉.手紙の口({ 試験場: { ...表, 時: t + 1, 行々: [{ 題: 'あ'.repeat(50001) }] } }, '合鍵'), 違 = 倉.手紙の口({ 試験場: { 形: 'ほか', 時: t + 2, 行々: [] } }, '合鍵'), 人 = 倉.手紙の口({ 試験場: { ...表, 時: t + 3, 行々: [] } }, '人'); 見る('試験場: 大きすぎる・形がちがう・人の口からは 置かない', 大.受けた === false && 違.受けた === false && !人.受けた && JSON.parse(倉.tomo_yomu(['試験場']).試験場.値).行々.length === 1, [大, 違, 人]); 書 = 書0;
  }
  { // 12-28 外の係の枠の残り: 見張りの まだ に付いてきたら、入口をまたぐ値 ひなたの枠 に直に置く
    const t = Date.now(), 送 = { 時刻ms: t, 五時間: { 残: 99.5, 戻ms: t + 9e6, よけい: 'x' }, 週: { 残: 99.4, 戻ms: t + 9e8 }, ほか: 1 }, 書0 = 書, 答 = 倉.手紙の口({ まだ: true, ひなたの枠: { ...送 } }, '合鍵'), 置 = 倉.tomo_yomu(['ひなたの枠']).ひなたの枠, 中 = JSON.parse(置.値), 書1 = 書; 倉.手紙の口({ まだ: true, ひなたの枠: { ...送 } }, '合鍵'); const 二度 = 書 - 書1;
    見る('枠: 5時間・1週間・戻る時刻だけが置かれ、受けたと答える。同じ物は 2度書かない', 答.枠受けた === t && Array.isArray(答.手紙) && 中.五時間.残 === 99.5 && 中.週.戻ms === t + 9e8 && !('ほか' in 中) && !('よけい' in 中.五時間) && !中.読めない && 書1 - 書0 === 1 && 二度 === 0, [答, 中, 書1 - 書0, 二度]);
    倉.手紙の口({ まだ: true, ひなたの枠: { 時刻ms: t + 1, 読めない: true } }, '合鍵'); const 読 = JSON.parse(倉.tomo_yomu(['ひなたの枠']).ひなたの枠.値); const 人 = 倉.手紙の口({ まだ: true, ひなたの枠: { 時刻ms: t + 2, 読めない: true } }, '人'); 見る('枠: 読めない時は そのまま伝わる。人の口からは置けない。付いていなければ 前と同じ答え', 読.読めない === true && !読.五時間 && !人.枠受けた && !('枠受けた' in 倉.手紙の口({ まだ: true }, '合鍵')), [読, 人]);
    const M = 倉.手紙の口({ まだ: true, Maxの枠: { ...送 } }, '合鍵'), M中 = JSON.parse(倉.tomo_yomu(['Maxの枠']).Maxの枠.値); 見る('枠: Max の5時間と週も 同じ形で置かれ、受けたと答える。人の口からは置けない', M.Max受けた === t && !('枠受けた' in M) && M中.五時間.残 === 99.5 && !('ほか' in M中) && !倉.手紙の口({ まだ: true, Maxの枠: { ...送, 時刻ms: t + 5 } }, '人').Max受けた, [M, M中]); 倉.見張りの時 = 0; 倉.人の時 = 0; 書 = 書0; }
  // 12-27 絵つきの手紙（荷札の 絵 = 棚の鍵）: 絵を読める見張りにだけ渡す。様子 で 画面にも分かる
  { const 書0 = 書; let 様 = await 倉.tegami({ 様子: true }, '人'); const 前の = 様.絵; await 倉.tegami({ 出す: { id: 'id-e00001', 荷札: { 本文: 'x', 絵: [{ 鍵: 'kaaaaaaaaaaa.jpg', 名: 'a' }] } } }, '人'); const 古 = await 倉.手紙の口({ まだ: true }, '合鍵'), 新 = await 倉.手紙の口({ まだ: true, 絵: true }, '合鍵'); 様 = await 倉.tegami({ 様子: true }, '人');
    見る('絵つきの手紙は 絵を読める見張りにだけ渡す', 前の === false && !古.手紙.length && 新.手紙.length === 1 && 様.絵 === true, [前の, 古, 新, 様]); await 倉.tegami({ 下げる: 'id-e00001' }, '人'); 書 = 書0; }
  { // 12-28 漫画の仕上げ: 見張りが 描く: true と言う間だけ 頼みを渡す。待っている便があれば すぐ渡る
    const 書0 = 書, 注 = { だれ: '愛莉', 札: 'pointing', 形: 'コマ', 枚: 2, 種: 5 }, 様子 = async () => (await 倉.shiage({ する: '様子' })).様子; 倉.手紙の口({ まだ: true }, '合鍵'); const い = await 様子(); 倉.手紙の口({ まだ: true, 描く: false }, '合鍵'); const ろ = await 様子(); 倉.手紙の口({ まだ: true, 描く: true }, '人'); const 人 = await 様子(); 倉.手紙の口({ まだ: true, 描く: true }, '合鍵'); const は = await 様子(); 見る('描く: 支度なし・道具が閉じている・できる が分かる（人の口からは変わらない）', い === 'まだ無い' && ろ === '閉じている' && 人 === ろ && は === 'できる', [い, ろ, 人, は]);
    await 倉.tegami({ 様子: true }, '人'); const 待 = 測(倉.tegami({ まだ: true, 描く: true }, '合鍵')); await 休む(200); const id = 'shiage' + 'a'.repeat(14); await 倉.shiage({ する: '出す', id, 注文: 注 }); const [来, 間] = await 待; 見る('描く: 待っている見張りに すぐ渡る（' + 間 + 'ms）', 来.描く && 来.描く.length === 1 && 来.描く[0].id === id && 来.描く[0].札 === 'pointing' && 間 < 900, [来, 間]); const 次 = 倉.手紙の口({ まだ: true, 描く: '描き中' }, '合鍵'); 見る('描く: 描いている間は 次を渡さない・できる のまま', !(次.描く || []).length && await 様子() === 'できる', 次);
    const 人の = 倉.手紙の口({ 描いた: { id, 鍵: 'aaaaaaaaaaaa.webp', 秒: 3 } }, '人'), 受 = 倉.手紙の口({ 描いた: { id, 鍵: 'aaaaaaaaaaaa.webp', 秒: 3 } }, '合鍵'); 見る('描いた: 合鍵からだけ受ける', 受.受けた === true && !人の.受けた && (await 倉.shiage({ する: '見る', id })).絵.length === 1, [人の, 受]); 書 = 書0; }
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
