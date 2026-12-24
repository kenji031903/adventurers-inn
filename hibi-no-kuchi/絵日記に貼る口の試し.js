// 絵日記に写真の名前を足す口の試し（12-25 セツナ・戻り止め）。前の文を読みそこねた時に、前の文を消さないこと。にせのドライブだけ。本物の日記には触らない
//   使い方: node hibi-no-kuchi/絵日記に貼る口の試し.js [組んだフォルダ]（渡すと 組んだ 日々の口.js の上で・本館の本物の 読む・書く・足す で）
const fs = require('fs'), path = require('path'), vm = require('vm'), 組 = process.argv[2];
let 失 = 0; const 見る = (名, ok, 補) => { if (!ok) 失++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + String(JSON.stringify(補)).slice(0, 700))); };
let 時 = 1e12, 札 = null, 冒 = null, 紙々 = [], 書 = 0, 待 = 0, 読み方 = []; // 読み方: 次に読む時の くずし方（空・半分・無い）を順に
class 紙 { constructor(n, t) { this.n = n; this.t = t; this.u = ++時; 紙々.push(this); } getId() { return this.n; } getName() { return this.n; } getSize() { return Buffer.byteLength(this.t); } getLastUpdated() { return new Date(this.u); } setContent(t) { 書++; this.t = t; this.u = ++時; }
  getBlob() { const 崩 = this.読む中 ? 読み方.shift() : ''; return { getDataAsString: () => 崩 === '空' ? '' : 崩 === '半分' ? this.t.slice(0, this.t.length >> 1) : this.t }; } }
const 箱 = { getFiles: () => ({ hasNext: () => false }), createFile: (n, t) => { 書++; const f = new 紙(n, t); if (/^\d{4}-\d\d-\d\d\.md$/.test(n)) 札 = f; return f; } };
const g = vm.createContext({ console, JSON, Math, String, Array, Object, Number, Date, RegExp, MimeType: { PLAIN_TEXT: 't' }, DriveApp: { getFileById: i => 紙々.filter(f => f.n === i).pop() }, LockService: { getScriptLock: () => ({ tryLock: () => true, releaseLock() { } }) },
  Utilities: { sleep: ms => { 待 += ms; }, formatDate: () => '000000', newBlob: t => ({ getBytes: () => [...Buffer.from(String(t))] }), DigestAlgorithm: {}, Charset: {} }, CacheService: { getScriptCache: () => ({ get: () => null, put() { }, remove() { } }) }, PropertiesService: { getScriptProperties: () => ({ getProperty: () => null, setProperty() { } }) } });
if (!組) vm.runInContext(`function honkanDiaryRead_(日) { var x = honkanDiaryDayFile_(日), 冒 = honkanDiaryNoteFile_(日); if (!x.札 && 冒) return { 文: 冒.getBlob().getDataAsString(), 更新: 冒.getLastUpdated().getTime(), 出どころ: '冒険の書' }; return x.札 ? { 文: x.札.getBlob().getDataAsString(), 更新: x.札.getLastUpdated().getTime() } : { 無: true }; }
function honkanDiaryWrite_(日, 文, 前) { var x = honkanDiaryDayFile_(日); if (x.札 && x.札.getLastUpdated().getTime() !== Number(前 || 0)) return { ぶつかった: true }; if (x.札) x.札.setContent(文); else x.箱.createFile(日 + '.md', 文); return { 更新: 1 }; }
function honkanDiaryChatPhotoAppend_(文, 名) { return (文 || '---\\ntitle: x\\n---\\n').replace(/\\s+$/, '') + '\\n\\n![[' + 名 + ']]\\n'; }`, g);
vm.runInContext(fs.readFileSync(組 ? path.join(組, '日々の口.js') : path.join(__dirname, '差しかえ.gs'), 'utf8'), g);
let 見えない = 0; Object.assign(g, { honkanDiaryDayFile_: () => { if (札) 札.読む中 = true; if (見えない > 0) { 見えない--; return { 箱, 札: null }; } return { 箱, 札 }; }, honkanDiaryNoteFile_: () => { if (冒) 冒.読む中 = true; return 冒; }, honkanDiaryJson_: () => ({ 日: {}, 語: {} }), honkanDiaryJsonPut_() { }, honkanDiaryIndexDay_() { } });
const 日 = '2026-12-20', 名 = n => 日 + '_1000' + ('0' + n).slice(-2) + '.webp', 前の文 = '---\ntags: [日記]\ntitle: ' + 日 + '\n---\nためしの文。きょうは海。\n\n' + [1, 2, 3].map(n => '![[' + 名(n) + ']]').join('\n\n') + '\n';
const 貼 = (n, 崩, 見) => { 読み方 = 崩 || []; 見えない = 見 || 0; 書 = 0; 待 = 0; const r = g.honkanDiaryAttachName_(日, 名(n)); 読み方 = []; 見えない = 0; return r; }, 有 = a => a.every(n => 札.t.includes(名(n)));
札 = new 紙(日 + '.md', 前の文); let r = 貼(4); 見る('ふつうの時: 1回で足す・前の文と写真はそのまま', r.済 && !r.抜け && 書 === 1 && 待 === 0 && 札.t.includes('きょうは海') && 有([1, 2, 3, 4]), [r, 札.t]);
r = 貼(5, ['空', '半分']); 見る('空・半分しか読めない時は 書かずに読み直して、読めたら足す', r.済 && !r.抜け && 書 === 1 && 待 > 0 && 札.t.includes('きょうは海') && 有([1, 2, 3, 4, 5]), [r, 書, 札.t]);
let 前 = 札.t; r = 貼(6, ['空', '空', '空', '空', '空']); 見る('ずっと空しか読めない時は 1字も書かない・写真は棚にあると返す（送り直させない）', r.済 && r.抜け && 書 === 0 && 札.t === 前, [r, 書]);
r = 貼(6, Array(5).fill('半分')); 見る('ずっと半分しか読めない時も 書かない', r.抜け && 書 === 0 && 札.t === 前, [r, 書]);
r = 貼(6, [], 1); 見る('紙があるのに 1回「無い」と返っても、新しい日記で上書きしない', r.済 && !r.抜け && 札.t.includes('きょうは海') && 有([1, 2, 3, 4, 5, 6]) && 紙々.filter(f => f.n === 日 + '.md').length === 1, [r, 紙々.map(f => f.n)]);
札 = null; 紙々 = []; r = 貼(1); 見る('まだ日記の無い日は、新しく作る', r.済 && 札 && 有([1]), r); 札 = new 紙(日 + '.md', ''); r = 貼(1); 見る('本当に空の紙には、ふつうに書く', r.済 && !r.抜け && 有([1]), r);
札 = null; 冒 = new 紙('冒.md', 前の文); r = 貼(4, ['空']); 見る('冒険の書の側の日記でも、読みそこねたら書かない・読めたら引き継ぐ', r.済 && (!札 || (札.t.includes('きょうは海') && 有([1, 2, 3, 4]))), [r, 札 && 札.t]);
if (!失 && 組) console.log('通した道: 絵日記/写真を日記へ'); console.log(失 ? '❌ ' + 失 + ' 件' : '✅ 全部通った' + (組 ? '（組んだ物で）' : '')); process.exit(失 ? 1 : 0);
