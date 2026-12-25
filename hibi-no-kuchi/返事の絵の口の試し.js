// 返事の絵（パソコンの話す係が返事に付けた絵を1枚読む）の口の試し（12-26 セツナ）。にせのドライブだけ。本物の Google・本館の箱には触らない
//   使い方: node hibi-no-kuchi/返事の絵の口の試し.js [組んだフォルダ]（渡すと 組んだ 日々の口.js の上で・本館の本物の関数で）
const fs = require('fs'), path = require('path'), vm = require('vm'), 組 = process.argv[2];
let 失 = 0; const 見る = (名, ok, 補) => { if (!ok) 失++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + String(JSON.stringify(補)).slice(0, 700))); };
const 並 = L => { let i = 0; return { hasNext: () => i < L.length, next: () => L[i++] }; }, 書いた = n => { throw new Error('書こうとした: ' + n); }; let 読んだ = 0;
class 紙 { constructor(名, b, 親, 時) { this.名 = 名; this.b = b; this.時 = 時 || 1e12; this.捨 = false; 親.L.push(this); } getName() { return this.名; } isTrashed() { return this.捨; } getSize() { return this.b.length; } getLastUpdated() { return new Date(this.時); } getBlob() { 読んだ++; const b = this.b; return { getBytes: () => [...b].map(x => x > 127 ? x - 256 : x) }; } setContent() { 書いた('中身'); } setTrashed() { 書いた('捨'); } setName() { 書いた('名'); } moveTo() { 書いた('動'); } setSharing() { 書いた('共有'); } }
class 棚 { constructor(名, 親) { this.名 = 名; this.L = []; if (親) 親.L.push(this); } getName() { return this.名; } getFoldersByName(n) { return 並(this.L.filter(x => x instanceof 棚 && x.名 === n)); } getFilesByName(n) { return 並(this.L.filter(x => x instanceof 紙 && x.名 === n)); } createFile() { 書いた('新しい紙'); } createFolder() { 書いた('新しい棚'); } }
const 中身 = (n, 種) => Buffer.from([...Array(n)].map((_, i) => (i * 7 + 種) & 255)), 箱 = new 棚('本館の箱'), 写 = new 棚('写し', 箱), 添 = new 棚('添付', 写), 外 = new 棚('ほかの棚', 箱);
const 絵 = new 紙('0123456789ab.webp', 中身(5000, 1), 添), 古 = new 紙('aaaaaaaaaaaa.png', 中身(40, 2), 添, 1e12), 新 = new 紙('aaaaaaaaaaaa.png', 中身(60, 3), 添, 2e12), 捨てた = new 紙('bbbbbbbbbbbb.jpg', 中身(30, 4), 添); 捨てた.捨 = true;
new 紙('cccccccccccc.webp', 中身(3 * 1024 * 1024 + 1, 5), 添); new 紙('dddddddddddd.pdf', 中身(30, 6), 添); new 紙('eeeeeeeeeeee.webp', 中身(30, 7), 外); new 紙('装いの話.jsonl', 中身(30, 8), 写);
const g = vm.createContext({ console, JSON, Math, String, Array, Object, Number, Date, MimeType: {}, ScriptApp: { getOAuthToken: () => 'x' },
  DriveApp: { getFolderById: () => 箱, getFileById: () => { throw new Error('id では読まない'); }, getRootFolder: () => { throw new Error('上は見ない'); } },
  UrlFetchApp: { fetch: () => 書いた('外へ') }, Utilities: { base64Encode: b => Buffer.from(b.map(x => x & 255)).toString('base64') },
  CacheService: { getScriptCache: () => ({ get: () => null, put() { }, remove() { } }) }, PropertiesService: { getScriptProperties: () => ({ getProperty: () => 'FAKE-box', setProperty() { 書いた('覚え'); } }) } });
if (!組) vm.runInContext(`function honkanBox_() { return DriveApp.getFolderById('FAKE-box'); } function honkanFind_(parent, name) { var it = parent.getFoldersByName(name); return it.hasNext() ? it.next() : null; }
function honkanNewestFile_(dir, name) { var it = dir.getFilesByName(name), best = null, at = -1; while (it.hasNext()) { var f = it.next(); if (f.isTrashed()) continue; var t = f.getLastUpdated().getTime(); if (t > at) { best = f; at = t; } } return best; }`, g);
vm.runInContext(fs.readFileSync(組 ? path.join(組, '日々の口.js') : path.join(__dirname, '差しかえ.gs'), 'utf8'), g);
const 通した = new Set(), 口 = 組 ? vm.runInContext('hibiChoku_', g)('返事の絵', '読む') : g.hibiHenjiNoE_, 呼 = d => { const r = JSON.parse(JSON.stringify(口(d))); if (r.b64 && !r.無) 通した.add('返事の絵/読む'); return r; };
let r = 呼({ 鍵: '0123456789ab.webp' }); 見る('写し/添付 の絵を1枚、そのまま返す', r.鍵 === '0123456789ab.webp' && r.型 === 'image/webp' && Buffer.from(r.b64 || '', 'base64').equals(絵.b), r && { 鍵: r.鍵, 型: r.型, 長: (r.b64 || '').length, 無: r.無, わけ: r.わけ });
r = 呼({ 鍵: 'aaaaaaaaaaaa.png' }); 見る('同じ名前が2つある時は 新しい方', r.型 === 'image/png' && Buffer.from(r.b64 || '', 'base64').equals(新.b), r);
const だめ = (名, d) => { const n = 読んだ, r = 呼(d); 見る('読まない: ' + 名, r.無 === true && !!r.わけ && !r.b64 && 読んだ === n, r); };
だめ('捨てた絵', { 鍵: 'bbbbbbbbbbbb.jpg' }); だめ('3MB をこえる絵', { 鍵: 'cccccccccccc.webp' }); だめ('絵でない物（pdf）', { 鍵: 'dddddddddddd.pdf' }); だめ('添付の外の棚の物', { 鍵: 'eeeeeeeeeeee.webp' }); だめ('無い絵', { 鍵: 'ffffffffffff.png' });
だめ('ほかの紙の名前', { 鍵: '装いの話.jsonl' }); だめ('ずるい道', { 鍵: '../ほかの棚/eeeeeeeeeeee.webp' }); だめ('棚つきの名前', { 鍵: '添付/0123456789ab.webp' }); だめ('大文字の鍵', { 鍵: '0123456789AB.webp' }); だめ('からっぽの頼み', null); だめ('形がちがう頼み', { 鍵: ['0123456789ab.webp'] }); だめ('道を渡しても見ない', { 道: ['写し', '添付', '0123456789ab.webp'] });
if (!失 && 組) console.log('通した道: ' + [...通した].join('・')); console.log(失 ? '❌ ' + 失 + ' 件' : '✅ 全部通った' + (組 ? '（組んだ物で）' : '')); process.exit(失 ? 1 : 0);
