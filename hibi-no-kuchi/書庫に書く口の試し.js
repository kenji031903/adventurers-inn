// 書庫に書く（直す・作る・前の形・戻す）の口の試し（12-23 セツナ）。にせのドライブだけ。本物の Google・保管庫には触らない
//   使い方: node hibi-no-kuchi/書庫に書く口の試し.js            … 差しかえ.gs を、小さな代わりの関数の上で
//           node hibi-no-kuchi/書庫に書く口の試し.js <組んだフォルダ> … 組んだ 日々の口.js を そのまま（本館の本物の関数で）
const fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto'), 芯 = require('../chat-koe/塊/文書の直し.js'), 組 = process.argv[2];
let 失 = 0; const 見る = (名, ok, 補) => { if (!ok) 失++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + String(JSON.stringify(補)).slice(0, 700))); };
let 時 = Date.parse('2026-12-23T03:00:00Z'), 番 = 0, こわす = ''; const 全 = {}, 並 = L => { let i = 0; return { hasNext: () => i < L.length, next: () => L[i++] }; };
class 物 { constructor(名, 親) { this.id = 'FAKE-id-' + String(++番).padStart(8, '0'); this.名 = 名; this.親 = 親; this.捨 = false; this.説 = ''; 全[this.id] = this; if (親) 親.L.push(this); }
  getId() { return this.id; } getName() { return this.名; } getParents() { return 並(this.親 ? [this.親] : []); } isTrashed() { return this.捨; } setDescription(t) { this.説 = t; return this; } getDescription() { return this.説; } getUrl() { return 'https://drive.google.com/x'; } getLastUpdated() { return new Date(this.時 || 時); } setTrashed() { throw new Error('消そうとした'); } setName() { throw new Error('名を変えようとした'); } moveTo() { throw new Error('動かそうとした'); } }
class 紙 extends 物 { constructor(名, 字, 親) { super(名, 親); this.b = Buffer.from(字); this.時 = 時 += 1000; this.書 = 0; } getSize() { return this.b.length; } getMimeType() { return 'text/markdown'; } getBlob() { const b = this.b; return { getDataAsString: () => b.toString('utf8') }; }
  setContent(t) { this.書++; if (こわす === '1回' && !this.壊した) { this.壊した = 1; this.b = Buffer.from(t.slice(0, 5)); return; } this.b = Buffer.from(t); this.時 = 時 += 1000; } }
class 棚 extends 物 { constructor(名, 親) { super(名, 親); this.L = []; } 種(C, n) { return this.L.filter(x => x instanceof C && !x.捨 && (n == null || x.名 === n)); } getFilesByName(n) { return 並(this.種(紙, n)); } getFoldersByName(n) { return 並(this.種(棚, n)); } getFiles() { return 並(this.種(紙)); } getFolders() { return 並(this.種(棚)); }
  createFolder(n) { return new 棚(n, this); } createFile(n, t) { const f = new 紙(n, t, this); if (こわす === '控え') f.b = Buffer.from('こわれた'); return f; } }
const 上 = new 棚('上'), 庫 = new 棚('保管庫', 上), 資 = new 棚('資料室', 庫), 作 = new 棚('作品箱', 上), 箱 = new 棚('ゴミ箱', 上), 旅 = new 棚('旅', 資); let 錠 = 0, 混 = false; const 覚え = {};
const 日時 = (d, 形) => { const j = new Date(+d + 9 * 36e5).toISOString(); return 形.replace('yyyy', j.slice(0, 4)).replace('MM', j.slice(5, 7)).replace('dd', j.slice(8, 10)).replace('HH', j.slice(11, 13)).replace('mm', j.slice(14, 16)).replace('ss', j.slice(17, 19)); };
class にせDate extends Date { constructor(...a) { a.length ? super(...a) : super(時); } static now() { return 時; } }
const g = vm.createContext({ console, JSON, Math, String, Array, Object, Date: にせDate, MimeType: { PLAIN_TEXT: 'text/plain' },
  DriveApp: { getFileById: i => { if (全[i] instanceof 紙) return 全[i]; throw new Error('無い'); }, getFolderById: i => { if (全[i] instanceof 棚) return 全[i]; if (g.HONKAN_SAKUHIN_ID === i) return 作; throw new Error('無い'); }, getRootFolder: () => 上 },
  Utilities: { formatDate: (d, z, f) => 日時(d, f), DigestAlgorithm: { MD5: 'md5', SHA_1: 'sha1', SHA_256: 'sha256' }, Charset: { UTF_8: 'u' }, computeDigest: (a, t) => [...crypto.createHash(a).update(String(t)).digest()].map(b => b > 127 ? b - 256 : b), base64EncodeWebSafe: b => Buffer.from(b.map(x => x & 255)).toString('base64url') },
  LockService: { getScriptLock: () => ({ tryLock: () => { if (混) return false; if (錠) throw new Error('錠が二重'); 錠 = 1; return true; }, releaseLock: () => { 錠 = 0; } }) }, CacheService: { getScriptCache: () => ({ get: k => 覚え[k] || null, put: (k, v) => { 覚え[k] = v; }, remove: k => { delete 覚え[k]; } }) }, PropertiesService: { getScriptProperties: () => ({ getProperty: () => null, setProperty() { } }) } });
if (!組) vm.runInContext(`var HONKAN_TREE_TEXT_MAX = 200000, 塊_知識の書庫_上限 = 120000, HONKAN_WRITE_SHELF = '書いたもの', HONKAN_WRITE_MAX = 100000, HONKAN_LIBRARY_MIRROR = { '写し.md': 'x' };
function honkanTreeSegOk_(s) { return typeof s === 'string' && s.length > 0 && s.length <= 120 && !/[\\\\/:*?"<>|]/.test(s) && !/^[._]/.test(s); }
function honkanTreeHidden_(根, 段, 棚か) { return 根 === 'v:資料室' && 段[0] === '見せる'; }
function honkanFind_(p, n) { var it = p.getFoldersByName(n); return it.hasNext() ? it.next() : null; } function honkanSub_(p, n) { return honkanFind_(p, n) || p.createFolder(n); }
function honkanTreeDir_(根, 段) { var d = 根 === 'w:now' ? 作F : 資F; for (var i = 0; d && i < 段.length; i++) d = honkanFind_(d, 段[i]); return d; }`, Object.assign(g, { 作F: 作, 資F: 資 }));
vm.runInContext(fs.readFileSync(組 ? path.join(組, '日々の口.js') : path.join(__dirname, '差しかえ.gs'), 'utf8'), g); g.honkanVault_ = () => 庫;
const 通した = new Set(), 呼 = (する, d) => { const 口 = 組 ? vm.runInContext('hibiChoku_', g)('書庫に書く', する) : vm.runInContext('hibiShoko_', g)(する), r = JSON.parse(JSON.stringify(口(d))); if (!r.無 && !r.書かない) 通した.add('書庫に書く/' + する); return r; }, 直 = (道, 直し, 版, 他) => 呼('直す', Object.assign({ 根: 'v:資料室', 道: [].concat(道), 直し, 版: 版 || '' }, 他)), 版 = f => +f.getLastUpdated() + ':' + f.b.length, 字 = f => f.b.toString();
const 控棚 = 名 => { const 日 = 箱.種(棚, 日時(時, 'yyyy-MM-dd'))[0], h = 日 && 日.種(棚, '版')[0]; return h ? (h.種(棚, 名)[0] || { L: [] }).L : []; }, 紙の数 = () => Object.values(全).filter(x => x instanceof 紙).length;

const 元の字 = '# 会\n\n一つ目の段。\n\n連絡は abc@example.com まで。\n\n三つ目の段。\n', f = new 紙('会.md', 元の字, 旅); let r = 直(['旅', '会.md'], [{ 元: '一つ目の段。', 新: '一つ目。' }], 版(f));
見る('1か所だけ変わり、ほかの字と 本物のメールアドレスは そのまま', 字(f) === 元の字.replace('一つ目の段。', '一つ目。') && r.結果[0].ok && r.文 === undefined && r.版 === 版(f), [r, 字(f)]);
見る('直す前の写しは、保管庫のゴミ箱の 日付/版/〈道〉/日時.md に入る（資料室の中には増えない）', 控棚('資料室__旅__会.md').length === 1 && 字(控棚('資料室__旅__会.md')[0]) === 元の字 && /^\d{4}-\d\d-\d\d-\d\d-\d\d-\d\d\.md$/.test(控棚('資料室__旅__会.md')[0].名) && 旅.L.length === 1, 箱.L.map(x => x.名));
const 控1 = r.控え; r = 直(['旅', '会.md'], [{ 元: '三つ目の段。', 新: '三。' }], 版(f), { 続き: 控1 }); 見る('続けて書く間は 写しを増やさない（控えは はじめの1つ）', r.控え === 控1 && 控棚('資料室__旅__会.md').length === 1 && 字(f).includes('三。'), r);
r = 呼('戻す', { 根: 'v:資料室', 道: ['旅', '会.md'], 控え: 控1 }); 見る('1回で、書きはじめる前の形に戻る。戻す前の形も写しに', 字(f) === 元の字 && 控棚('資料室__旅__会.md').length === 2 && 字(控棚('資料室__旅__会.md')[1]).includes('三。') && !r.文.includes('@'), [r, 字(f)]);
r = 呼('戻す', { 根: 'v:資料室', 道: ['旅', '会.md'], 控え: r.控え }); 見る('戻したのを、また戻せる', 字(f).includes('三。') && !r.書かない, r);
let 前 = 字(f), 数 = f.書, 控数 = 控棚('資料室__旅__会.md').length; r = 直(['旅', '会.md'], [{ 元: '三。', 新: '3。' }, { 元: '無い字', 新: 'x' }], 版(f)); 見る('1つでも合わなければ 何も書かない・写しも作らない。今の文を伏せて返す', r.書かない && 字(f) === 前 && f.書 === 数 && 控棚('資料室__旅__会.md').length === 控数 && !r.文.includes('@') && r.結果[1].わけ === 'ない', r);
r = 直(['旅', '会.md'], [{ 元: '連絡は （メールアドレス） まで。', 新: '連絡は （メールアドレス）。' }]); 見る('伏せ字のある段は書けない（本物を伏せ字でつぶさない）', r.書かない && r.結果[0].わけ === '伏せ字' && 字(f).includes('abc@example.com'), r);
// よそで直された
f.setContent(字(f).replace('一つ目。', '一つ目。').replace('# 会', '# よそで直した会')); r = 直(['旅', '会.md'], [{ 元: '三。', 新: '三つ。' }], 'ふるい:版', { 続き: 控1 }); 見る('読んだあとに よそで変わっていても、別の所なら両方残る。新しい文と、新しい控えを返す', !r.書かない && r.文.includes('よそで直した会') && r.文.includes('三つ。') && r.控え !== 控1, r);
f.setContent(字(f) + '\nよその足し。\n'); 前 = 字(f); let q = 呼('戻す', { 根: 'v:資料室', 道: ['旅', '会.md'], 控え: r.控え }); 見る('書いたあとに よそでも直されていたら、戻す前に聞く（書かない）', q.書かない && q.変わった && 字(f) === 前, q); q = 呼('戻す', { 根: 'v:資料室', 道: ['旅', '会.md'], 控え: r.控え, それでも: true }); 見る('「それでも」なら戻し、よその足しも写しに残る', !字(f).includes('よその足し') && 控棚('資料室__旅__会.md').some(x => 字(x).includes('よその足し')), q);
q = 呼('前の形', { 根: 'v:資料室', 道: ['旅', '会.md'] }); 見る('前の形の一覧は 新しい順・ほかの端末からも引ける', q.並.length === 控棚('資料室__旅__会.md').length && q.並[0].時 >= q.並[q.並.length - 1].時 && 全[q.並[0].控え], q);
// 断る物
const 別 = new 紙('別.md', 'あ\r\nい\r\n', 旅); r = 呼('戻す', { 根: 'v:資料室', 道: ['旅', '別.md'], 控え: 控1 }); 見る('ほかの本の写しでは戻せない・ゴミ箱の外の紙を控えと言っても断る', r.無 && 呼('戻す', { 根: 'v:資料室', 道: ['旅', '別.md'], 控え: f.id }).無 && 字(別) === 'あ\r\nい\r\n', r);
直(['旅', '別.md'], [{ 元: 'あ\nい', 新: 'あ\nう\nい' }]); 見る('Windows の改行の本は、その改行のまま', 字(別) === 'あ\r\nう\r\nい\r\n', 字(別)); const 混紙 = new 紙('混.md', 'あ\r\nい\nう', 旅); 見る('改行がまざった本・UTF-8 でない本は書かない', 直(['旅', '混.md'], [{ 元: 'う', 新: 'x' }]).無 && !混紙.書 && (() => { const w = new 紙('字.md', '', 旅); w.b = Buffer.from([0x82, 0xa0, 0x0a]); return 直(['旅', '字.md'], [{ 元: '\n', 新: 'x' }]).無 && !w.書; })());
new 紙('同.md', 'x', 旅); new 紙('同.md', 'x', 旅); 見る('同じ名前が2つなら書かない', /2つ/.test(直(['旅', '同.md'], [{ 元: 'x', 新: 'y' }]).わけ));
for (const [棚名, 名] of [['指示書', 'あ.md'], ['旧い記録', 'あ.md'], ['旅', 'CLAUDE.md'], ['旅', 'SKILL.md'], ['旅', 'けんじとの約束.md'], ['旅', '道具の決まり.md'], ['旅', '保管庫の仕組み帳.md']]) { const d = 資.種(棚, 棚名)[0] || new 棚(棚名, 資), x = new 紙(名, 'x', d); r = 直([棚名, 名], [{ 元: 'x', 新: 'y' }]); 見る('読むだけ: ' + 棚名 + '/' + 名 + '（画面の決まりとも同じ）', r.無 && /読むだけ/.test(r.わけ) && !x.書 && 芯.読むだけ('v:資料室', [棚名, 名]), r); }
見る('ふつうの本は、画面でも書ける', !芯.読むだけ('v:資料室', ['旅', '会.md']) && !芯.読むだけ('w:now', ['作った物', '北海道のしおり.md']));
見る('よその根・上へぬける道・.txt は断る', ['v:', 'v:塊', 'w:past', ''].every(k => 呼('直す', { 根: k, 道: ['旅', '会.md'], 直し: [{ 元: 'x', 新: 'y' }] }).無) && [['..', '会.md'], ['旅', '../会.md'], ['旅', '会.txt'], ['_隠し', 'a.md'], []].every(m => 直(m, [{ 元: 'x', 新: 'y' }]).無));
// こわれた時
前 = 字(f); f.壊した = 0; こわす = '1回'; r = 直(['旅', '会.md'], [{ 元: '三。', 新: 'z。' }]); こわす = ''; 見る('書きそこねたら 前の形に戻して、わけを返す', r.無 && /前の形に戻した/.test(r.わけ) && 字(f) === 前, [r, 字(f)]);
こわす = '控え'; 数 = f.書; r = 直(['旅', '会.md'], [{ 元: '三。', 新: 'z。' }]); こわす = ''; 見る('写しが取れなければ、本には何も書かない', r.無 && f.書 === 数 && 字(f) === 前, r); 箱.名 = 'ちがう名'; r = 直(['旅', '会.md'], [{ 元: '三。', 新: 'z。' }]); 箱.名 = 'ゴミ箱'; 見る('ゴミ箱が見つからない時も 書かない（勝手に作らない）', r.無 && /ゴミ箱/.test(r.わけ) && f.書 === 数 && 上.種(棚, 'ゴミ箱').length === 1, r);
混 = true; 見る('混んでいる時は、書かずに言う', 直(['旅', '会.md'], [{ 元: '三。', 新: 'z。' }]).無 && f.書 === 数); 混 = false;
// 作る
const 作る = (d, 印) => 呼('作る', Object.assign({ 題: '冬の旅', 文: '# 冬の旅\n\n手袋。\n', 印: 印 || 'kaaaa' + (++番) }, d)); r = 作る({}); const 書棚 = 資.種(棚, r.段[0])[0]; 見る('棚を言わなければ、書いたものの棚に新しい1枚', r.名 === '冬の旅.md' && 字(書棚.L[0]) === '# 冬の旅\n\n手袋。\n' && r.版 === 版(書棚.L[0]), r);
q = 作る({ 文: '# 別の冬\n' }); 見る('同じ名前があっても上書きしない（2）', q.名 === '冬の旅（2）.md' && 字(書棚.L[0]).includes('手袋'), q); 数 = 紙の数(); const 二 = [作る({ 根: 'v:資料室', 段: ['旅'], 題: '二重' }, 'konaji'), 作る({ 根: 'v:資料室', 段: ['旅'], 題: '二重' }, 'konaji')]; 見る('返事が届かず もう1度来ても 2枚作らない', 紙の数() === 数 + 1 && 二[0].名 === 二[1].名, 二);
r = 直([].concat(q.段, q.名), [{ 元: '# 別の冬', 新: '# 直した冬' }], q.版); 見る('作った紙は、そのまま続けて直せる', !r.無 && 字(書棚.L[1]).includes('直した冬'), r);
r = 作る({ 題: ' ../a/b:c?.md ' }); 見る('名前の使えない字は外す', /^[^\/:?]+\.md$/.test(r.名) && !/^\./.test(r.名), r); 見る('読むだけの棚・まぎれる名前・空の文・無い棚には作らない', 作る({ 根: 'v:資料室', 段: ['指示書'] }).無 && 作る({ 題: 'CLAUDE' }).無 && 作る({ 文: ' \n' }).無 && 作る({ 根: 'v:資料室', 段: ['無い棚'] }).無 && !資.種(棚, '無い棚').length);
const 作本 = new 紙('絵の説明.md', 'あ', 作); r = 直('絵の説明.md', [{ 元: 'あ', 新: 'い' }], '', { 根: 'w:now' }); 見る('作品箱の .md も直せる。写しの名は 作品箱__', 字(作本) === 'い' && 控棚('作品箱__絵の説明.md').length === 1, r);
// 画面の芯と同じ当て方
let 違 = null; const 乱 = n => Array.from({ length: Math.floor(Math.random() * n) }, () => 'あい\n。う'[Math.floor(Math.random() * 5)]).join(''); for (let i = 0; i < 4000 && !違; i++) { const a = 乱(24), b2 = 乱(24), 差 = 芯.差(a, b2); if (!差.length) continue; const o = 芯.当てる(a, 差, { 厳しく: true }), s = vm.runInContext('hibiShokoAteru_', g)(a, 差.map(x => ({ 元: x.元, 新: x.新 }))); if (o.文 !== s.文) 違 = [a, b2, o.文, s.文]; } 見る('画面の芯と 同じ字になる（でたらめ4000回）', !違, 違);
見る('消す・名を変える・動かす・共有の言葉が 口に無い', !/setTrashed|setName|moveTo|setSharing|addEditor|addViewer|ANYONE/.test(fs.readFileSync(path.join(__dirname, '差しかえ.gs'), 'utf8').split('/** 書庫に書く（')[1])); 見る('錠を持ったままにしない', !錠);
if (!失 && 組) console.log('通した道: ' + [...通した].join('・')); console.log(失 ? '❌ ' + 失 + ' 件' : '✅ 全部通った' + (組 ? '（組んだ物で）' : '')); process.exit(失 ? 1 : 0);
