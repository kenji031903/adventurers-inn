// 発信の箱（係が置いた 発信の束_….json を 宿が切って読む・片づける）の口の試し（12-27 セツナ）。にせのドライブだけ。本物の Google には触らない
//   使い方: node hibi-no-kuchi/発信の箱の口の試し.js [組んだフォルダ]（渡すと 組んだ 日々の口.js の上で・本館の本物の関数で）
//   作り物は 箱を作る() を ../chat-koe/試し/発信の試し.js も使う（口が切った束を、門が本当に全部 正しい順で入れるかを、つないで見る）
const fs = require('fs'), path = require('path'), vm = require('vm');
function 箱を作る(組) {
  const 並 = L => { let i = 0; const M = L.slice(); return { hasNext: () => i < M.length, next: () => M[i++] }; }; let 番 = 0;
  class 紙 { constructor(名, 文, 親, 時) { this.id = 'k' + (++番); this.名 = 名; this.文 = 文; this.親 = 親; this.時 = 時 || 1e12 + 番; this.捨 = false; 親.L.push(this); } getId() { return this.id; } getName() { return this.名; } isTrashed() { return this.捨; } getSize() { return Buffer.byteLength(this.文); } getLastUpdated() { return new Date(this.時); } getBlob() { return { getDataAsString: () => this.文 }; } moveTo(d) { this.親.L.splice(this.親.L.indexOf(this), 1); this.親 = d; d.L.push(this); } setTrashed() { throw new Error('消そうとした'); } setContent() { throw new Error('書きかえようとした'); } }
  class 棚 { constructor(名, 親) { this.名 = 名; this.L = []; this.親 = 親; this.捨 = false; if (親) 親.L.push(this); } getName() { return this.名; } isTrashed() { return this.捨; } getFoldersByName(n) { return 並(this.L.filter(x => x instanceof 棚 && x.名 === n)); } getFilesByName(n) { return 並(this.L.filter(x => x instanceof 紙 && x.名 === n)); } getFiles() { return 並(this.L.filter(x => x instanceof 紙)); } getParents() { return 並(this.親 ? [this.親] : []); } createFolder(n) { return new 棚(n, this); } createFile() { throw new Error('新しい紙を作ろうとした'); } }
  const 上 = new 棚('obsidian'), 庫 = new 棚('保管庫', 上), 全 = []; const 歩く = d => d.L.forEach(x => { 全.push(x); if (x instanceof 棚) 歩く(x); });
  const g = vm.createContext({ console, JSON, Math, String, Array, Object, Number, Date, RegExp, MimeType: {}, ScriptApp: { getOAuthToken: () => 'x' }, UrlFetchApp: { fetch: () => { throw new Error('外へ'); } },
    DriveApp: { getFolderById: () => 庫, getFileById: id => { 全.length = 0; 歩く(上); return 全.find(x => x.id === id); }, getRootFolder: () => { throw new Error('上は見ない'); } }, Utilities: { formatDate: () => '2027-03-05' },
    CacheService: { getScriptCache: () => ({ get: () => null, put() { }, remove() { } }) }, PropertiesService: { getScriptProperties: () => ({ getProperty: () => 'FAKE', setProperty() { } }) } });
  if (!組) vm.runInContext(`function honkanVault_() { return DriveApp.getFolderById('x'); } function honkanFind_(p, n) { var it = p.getFoldersByName(n); return it.hasNext() ? it.next() : null; } function honkanSub_(p, n) { return honkanFind_(p, n) || p.createFolder(n); }`, g);
  vm.runInContext(fs.readFileSync(組 ? path.join(組, '日々の口.js') : path.join(__dirname, '差しかえ.gs'), 'utf8'), g);
  const 口 = する => 組 ? vm.runInContext('hibiChoku_', g)('発信の箱', する) : g.hibiHasshin_(する);
  return { 上, 庫, 棚, 紙, 呼ぶ: (する, d) => JSON.parse(JSON.stringify(口(する)(d || {}))) };
}
module.exports = { 箱を作る };
if (require.main === module) {
  const 組 = process.argv[2], 通 = new Set(); let 失 = 0; const 見る = (名, ok, 補) => { if (!ok) 失++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + String(JSON.stringify(補)).slice(0, 500))); };
  const w = 箱を作る(組), 呼 = (する, d) => { const r = w.呼ぶ(する, d); if (!r.無) 通.add('発信の箱/' + する); return r; };
  見る('箱がまだ無ければ 空の一覧（作らない）', 呼('一覧').品.length === 0 && !w.庫.L.length);
  const 箱 = new w.棚('発信の箱', w.庫), 渡 = new w.棚('受け渡し箱', w.庫), 重 = n => '絵'.repeat(n), 文 = o => JSON.stringify(Object.assign({ 形: '発信の束' }, o));
  const 外 = new w.紙('発信の束_渡.json', 文({ 下書き: [] }), 渡), メモ = new w.紙('写真.jpg', 'x', 箱), 捨 = new w.紙('発信の束_捨.json', 文({}), 箱); 捨.捨 = true;
  const 新 = new w.紙('発信の束_b.json', '\uFEFF' + 文({ 狙い: 'ね', 題材: [1], 先へ: { 列: [] }, 差しかえ: [{ 元: 'も' }], 下書き: [{ 文: '一', 絵: 重(9e5) }, { 文: '二', 絵: 重(9e5) }, { 文: 'うしろ1', 後ろ: true }, { 文: '三', 絵: 重(9e5) }, { 文: 'うしろ2', 後ろ: true }, { 文: '四', 絵: 重(3e6) }] }), 箱, 2e12), 古 = new w.紙('発信の束_a.json', 文({ 下書き: [{ 文: '小' }] }), 箱, 1e12);
  let r = 呼('一覧'); 見る('束だけが 古い順に出る（受け渡し箱・ほかの物・捨てた物は出ない）', r.品.map(x => x.名前).join() === '発信の束_a.json,発信の束_b.json' && r.全部 === 2, r);
  r = 呼('取り出す', { id: 古.id }); 見る('小さい束は 1回で全部', r.次 === -1 && r.束.下書き.length === 1 && r.束.形 === '発信の束', r);
  const 切 = []; for (let から = 0, n = 0; から >= 0 && n < 20; n++) { r = 呼('取り出す', { id: 新.id, から }); 切.push(r); から = r.次; }
  見る('重い束は 切って渡す（1切れは 240万字まで。1本で こえる時は その1本だけ）', 切.length === 4 && 切.every(x => x.束.下書き.length === 1 || JSON.stringify(x.束).length < 2.5e6), 切.map(x => [x.次, x.束.下書き.length]));
  見る('入れる順: 後ろへ足す物が先、前へ足す物は 終わりから', 切.map(x => x.束.下書き.map(y => y.文)).flat().join() === 'うしろ1,うしろ2,四,三,二,一' && 切.every(x => x.束.順のまま), 切.map(x => x.束.下書き.map(y => y.文)));
  見る('狙い・題材・差しかえは最初だけ、先へ は最後だけ', 切[0].束.狙い === 'ね' && 切[0].束.題材.length === 1 && 切[0].束.差しかえ.length === 1 && !切[0].束.先へ && 切.slice(1).every(x => !x.束.狙い && !x.束.題材 && !x.束.差しかえ.length) && !!切[3].束.先へ);
  for (const [名, id] of [['受け渡し箱の束', 外.id], ['箱の中の ほかの物', メモ.id], ['捨てた束', 捨.id], ['無い id', 'zz'], ['からっぽ', undefined]]) { 見る('読まない・動かさない: ' + 名, 呼('取り出す', { id }).無 === true && 呼('片づけ', { id }).無 === true); }
  const 壊 = new w.紙('発信の束_c.json', '{"形":', 箱); r = 呼('取り出す', { id: 壊.id }); 見る('こわれた束は わけを返す（箱に残る）', r.無 && /形がちがう/.test(r.わけ) && 箱.L.includes(壊), r);
  r = 呼('片づけ', { id: 新.id }); 見る('片づけは 保管庫の外のゴミ箱の 今日の棚へ移すだけ', r.ok && !箱.L.includes(新) && 新.親.名 === '宿の発信の箱の片づけ' && 新.親.親.名 === '2027-03-05' && 新.親.親.親.名 === 'ゴミ箱' && 新.親.親.親.親 === w.上, r);
  const 二 = new w.棚('発信の箱', w.庫); new w.紙('発信の束_d.json', 文({ 下書き: [] }), 二); 見る('同じ名の箱が2つできていても 両方見る', 呼('一覧').品.some(x => x.名前 === '発信の束_d.json'));
  // 空でよい道: 一覧は 渡す物が無いのが ふつうの呼び方（比べる試し.js が読む）
  if (!失 && 組) console.log('通した道: ' + [...通].join('・') + '\n空でよい道: 発信の箱/一覧'); console.log(失 ? '❌ ' + 失 + ' 件' : '✅ 全部通った' + (組 ? '（組んだ物で）' : '')); process.exit(失 ? 1 : 0);
}
