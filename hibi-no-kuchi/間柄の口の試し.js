// 間柄（宿の愛莉に 二人の間柄を渡すために、保管庫の決まった2つの紙を読む）の口の試し（12-26 セツナ）。にせのドライブだけ。本物の Google・保管庫には触らない
//   使い方: node hibi-no-kuchi/間柄の口の試し.js [組んだフォルダ]（渡すと 組んだ 日々の口.js の上で・本館の本物の関数で）
//   下の記録と表は この試しのための作り物（本物の中身ではない）
const fs = require('fs'), path = require('path'), vm = require('vm'), 組 = process.argv[2];
let 失 = 0; const 見る = (名, ok, 補) => { if (!ok) 失++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + String(JSON.stringify(補)).slice(0, 700))); };
const 並 = L => { let i = 0; return { hasNext: () => i < L.length, next: () => L[i++] }; }, 書いた = n => { throw new Error('書こうとした: ' + n); }; let 読んだ = [], 番 = 0; const 全 = {};
class 紙 { constructor(名, 字, 親, 時) { this.id = 'FAKE-' + (++番); 全[this.id] = this; this.名 = 名; this.字 = 字; this.時 = 時 || 1e12; this.捨 = false; 親.L.push(this); } getId() { return this.id; } getName() { return this.名; } isTrashed() { return this.捨; } getSize() { return Buffer.byteLength(this.字); } getLastUpdated() { return new Date(this.時); } getBlob() { 読んだ.push(this.名); const 字 = this.字; return { getDataAsString: () => 字 }; } setContent() { 書いた('中身'); } setTrashed() { 書いた('捨'); } setName() { 書いた('名'); } moveTo() { 書いた('動'); } setSharing() { 書いた('共有'); } }
class 棚 { constructor(名, 親) { this.名 = 名; this.L = []; if (親) 親.L.push(this); } getName() { return this.名; } getFoldersByName(n) { return 並(this.L.filter(x => x instanceof 棚 && x.名 === n)); } getFilesByName(n) { return 並(this.L.filter(x => x instanceof 紙 && x.名 === n)); } createFile() { 書いた('新しい紙'); } createFolder() { 書いた('新しい棚'); } }
const 作る = () => { const 庫 = new 棚('保管庫'), 塊 = new 棚('塊', 庫), 荷 = new 棚('起動の荷造り', 塊), 芯 = new 棚('.claude', 庫), 帳 = new 棚('帳面', 庫); new 紙('ログ.jsonl', '{"型":"気持ち"}', 帳); new 紙('ほかの紙.md', '・読んではいけない行', 荷); return { 庫, 荷, 芯 }; };
const 間の字 = ['# 二人の間柄（試しの作り物）', '', '説明の行（・で始まらない）', '・記録その1', '・' + 'あ'.repeat(300), '  ・字下げした行は出さない', '・記録その3'].join('\r\n'), 表の字 = '# 表（試しの作り物）\r\n## 関係の段\r\n| 段 | 点 |\r\n';
const g = vm.createContext({ console, JSON, Math, String, Array, Object, Number, Date, MimeType: {}, ScriptApp: { getOAuthToken: () => 'x' },
  DriveApp: { getFileById: i => { if (全[i]) return 全[i]; throw new Error('無い'); }, getFolderById: () => { throw new Error('id では開かない'); }, getRootFolder: () => { throw new Error('上は見ない'); } },
  UrlFetchApp: { fetch: () => 書いた('外へ') }, Utilities: {}, CacheService: { getScriptCache: () => ({ get: () => null, put() { }, remove() { } }) }, PropertiesService: { getScriptProperties: () => ({ getProperty: () => null, setProperty() { 書いた('覚え'); } }) } });
if (!組) vm.runInContext(`function honkanFind_(parent, name) { var it = parent.getFoldersByName(name); return it.hasNext() ? it.next() : null; }
function honkanNewestFile_(dir, name) { var it = dir.getFilesByName(name), best = null, at = -1; while (it.hasNext()) { var f = it.next(); if (f.isTrashed()) continue; var t = f.getLastUpdated().getTime(); if (t > at) { best = f; at = t; } } return best; }`, g);
vm.runInContext(fs.readFileSync(組 ? path.join(組, '日々の口.js') : path.join(__dirname, '差しかえ.gs'), 'utf8'), g);
let 今 = 作る(); g.honkanVault_ = () => 今.庫;
const 通した = new Set(), 口 = 組 ? vm.runInContext('hibiChoku_', g)('間柄', '読む') : g.hibiAidagara_, 呼 = d => { 読んだ = []; const r = JSON.parse(JSON.stringify(口(d))); if (r && !r.無 && (r.表 || (r.間柄 || []).length)) 通した.add('間柄/読む'); return r; };
new 紙('間柄_愛莉.md', 間の字, 今.荷); new 紙('口調の目安の表.md', 表の字, 今.芯);
let r = 呼({}); 見る('間柄の「・」の行だけを、1行220字までで返す', r.間柄 && r.間柄.length === 3 && r.間柄[0] === '・記録その1' && r.間柄[1].length === 220 && r.間柄[2] === '・記録その3', r);
見る('口調の目安の表を そのまま返す（改行は \\n にそろえる）', r.表 === 表の字.replace(/\r\n/g, '\n'), r.表);
見る('読んだのは 決まった2つの紙だけ', 読んだ.slice().sort().join() === '口調の目安の表.md,間柄_愛莉.md', 読んだ);
r = 呼({ 道: ['帳面', 'ログ.jsonl'], 名: 'ほかの紙.md', 根: 'v:資料室' }); 見る('棚や名前を渡しても見ない（同じ2つだけ）', r.間柄.length === 3 && 読んだ.slice().sort().join() === '口調の目安の表.md,間柄_愛莉.md', [r, 読んだ]);
r = 呼(null); 見る('からっぽの頼みでも同じ', r.間柄 && r.間柄.length === 3, r);
今 = 作る(); new 紙('間柄_愛莉.md', '・古い方', 今.荷, 1e12); new 紙('間柄_愛莉.md', '・新しい方', 今.荷, 2e12); const 捨 = new 紙('口調の目安の表.md', '捨てた表', 今.芯); 捨.捨 = true;
r = 呼({}); 見る('同じ名前が2つある時は 新しい方・捨てた紙は読まない', r.間柄.join() === '・新しい方' && r.表 === '', r);
今 = 作る(); new 紙('間柄_愛莉.md', '・' + 'い'.repeat(40000), 今.荷); new 紙('口調の目安の表.md', 'う'.repeat(50000), 今.芯);
r = 呼({}); 見る('大きすぎる紙は読まない（記録 8,000字・表 30,000字の4倍まで。こえたら からっぽ）', r.無 === true && !!r.わけ && !読んだ.length, [r, 読んだ]);
今 = 作る(); new 紙('口調の目安の表.md', 'え'.repeat(40000), 今.芯); r = 呼({}); 見る('表は 30,000字まで', r.表.length === 30000 && r.間柄.length === 0, r && r.表 && r.表.length);
今 = 作る(); r = 呼({}); 見る('どちらの紙も無い時は 無 と わけ', r.無 === true && !!r.わけ && !r.間柄, r);
今 = { 庫: null }; r = 呼({}); 見る('保管庫が見つからない時は 無 と わけ', r.無 === true && /保管庫/.test(r.わけ), r);
if (!失 && 組) console.log('通した道: ' + [...通した].join('・')); console.log(失 ? '❌ ' + 失 + ' 件' : '✅ 全部通った' + (組 ? '（組んだ物で）' : '')); process.exit(失 ? 1 : 0);
