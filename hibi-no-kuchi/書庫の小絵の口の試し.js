// 書庫の小絵（書庫の一覧の小さな枠に、ドライブが作る小さな絵を まとめて返す）の口の試し（12-26 セツナ）。にせのドライブだけ。本物の Google・保管庫には触らない
//   使い方: node hibi-no-kuchi/書庫の小絵の口の試し.js [組んだフォルダ]（渡すと 組んだ 日々の口.js の上で・本館の本物の関数で）
const fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto'), 組 = process.argv[2];
let 失 = 0; const 見る = (名, ok, 補) => { if (!ok) 失++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + String(JSON.stringify(補)).slice(0, 700))); };
const 全 = {}, 並 = L => { let i = 0; return { hasNext: () => i < L.length, next: () => L[i++] }; }; let 番 = 0, 一覧の数 = 0, 絵の数 = 0, まとめ = [], 網 = 'ある', 頭々 = [];
const 書いた = n => { throw new Error('書こうとした: ' + n); };
class 物 { constructor(名, 親) { this.id = 'FAKEid' + String(++番).padStart(8, '0'); this.名 = 名; this.捨 = false; 全[this.id] = this; this.親 = 親; if (親) 親.L.push(this); } getId() { return this.id; } getName() { return this.名; } isTrashed() { return this.捨; } setTrashed() { 書いた('捨'); } setName() { 書いた('名'); } moveTo() { 書いた('動'); } setSharing() { 書いた('共有'); } }
class 紙 extends 物 { constructor(名, 型, 親, 小) { super(名, 親); this.型 = 型; this.小 = 小; } getSize() { return 9e5; } getLastUpdated() { return new Date(1e12); } getMimeType() { return this.型; } getBlob() { 書いた('元の絵を読んだ'); } setContent() { 書いた('中身'); } }
class 棚 extends 物 { constructor(名, 親) { super(名, 親); this.L = []; } 種(C, n) { return this.L.filter(x => x instanceof C && !x.捨 && x.名 === n); } getFilesByName(n) { return 並(this.種(紙, n)); } getFoldersByName(n) { return 並(this.種(棚, n)); } createFile() { 書いた('新しい紙'); } createFolder() { 書いた('新しい棚'); } }
const 上 = new 棚('上'), 庫 = new 棚('保管庫', 上), 資 = new 棚('資料室', 庫), 作 = new 棚('作品箱', 上), イ = new 棚('イラスト', 作), 漫 = new 棚('漫画の絵', イ), 白 = new 棚('白黒', 漫), 見せ = new 棚('見せる', 資), 外 = new 棚('個人の棚', 庫);
const 小 = n => Buffer.from([...Array(n)].map((_, i) => (i * 13 + n) & 255));
const a = new 紙('愛莉.webp', 'image/webp', 白, 小(900)), b = new 紙('奈央.webp', 'image/webp', 白, 小(800)), c = new 紙('セツナ_ふつう_2.webp のコピー', 'image/webp', イ, 小(700)), 無小 = new 紙('小なし.png', 'image/png', イ, null), 大すぎ = new 紙('大すぎ.png', 'image/png', イ, 小(500000));
const 捨 = new 紙('捨てた.webp', 'image/webp', 白, 小(100)); 捨.捨 = true; new 紙('ないしょ.png', 'image/png', 見せ, 小(300)); new 紙('家.png', 'image/png', 外, 小(300)); new 紙('紙.md', 'text/markdown', イ, null);
const 応 = (code, t, 型, 中) => ({ getResponseCode: () => code, getContentText: () => t, getBlob: () => ({ getContentType: () => 型, getBytes: () => [...中].map(x => x > 127 ? x - 256 : x) }) });
function 取る(o) {
  const u = String(o.url); 頭々.push(o.headers && o.headers.Authorization); if (o.method && o.method !== 'get') 書いた('送る');
  let m = /^https:\/\/www\.googleapis\.com\/drive\/v3\/files\?pageSize=1000&fields=([^&]+)&q=(.+)$/.exec(u);
  if (m) { 一覧の数++; const q = decodeURIComponent(m[2]), id = /^'([\w-]+)' in parents and trashed=false and \(mimeType contains 'image\/' or mimeType contains 'video\/'\)$/.exec(q); if (!id || !全[id[1]]) return 応(404, '{}');
    if (網 === '止') return 応(403, '{"error":1}');
    return 応(200, JSON.stringify({ files: 全[id[1]].L.filter(x => x instanceof 紙 && !x.捨 && /^(image|video)\//.test(x.型)).map(x => ({ name: x.名, mimeType: x.型, thumbnailLink: x.小 ? 'https://lh3.googleusercontent.com/drive-storage/' + x.id + '=s220' : undefined })) })); }
  m = /^https:\/\/lh3\.googleusercontent\.com\/drive-storage\/(\w+)=s(\d+)$/.exec(u);
  if (m) { 絵の数++; const f = 全[m[1]]; return f && f.小 ? 応(200, '', 'image/jpeg', Buffer.concat([Buffer.from(m[2] + ':'), f.小])) : 応(404, ''); }
  return 応(404, '');
}
const g = vm.createContext({ console, JSON, Math, String, Array, Object, Number, Date, MimeType: {}, ScriptApp: { getOAuthToken: () => 'TOKEN' },
  DriveApp: { getFileById: i => 全[i], getFolderById: i => { if (全[i] instanceof 棚) return 全[i]; if (g.HONKAN_SAKUHIN_ID === i) return 作; throw new Error('無い'); }, getRootFolder: () => 上 },
  UrlFetchApp: { fetch: o => 取る(Object.assign({}, typeof o === 'string' ? { url: o } : o)), fetchAll: L => { まとめ.push(L.length); return L.map(取る); } },
  Utilities: { DigestAlgorithm: { MD5: 'md5', SHA_1: 'sha1', SHA_256: 'sha256' }, Charset: { UTF_8: 'u' }, computeDigest: (a, t) => [...crypto.createHash(a).update(String(t)).digest()], base64Encode: b => Buffer.from(b.map(x => x & 255)).toString('base64'), base64EncodeWebSafe: b => Buffer.from(b.map(x => x & 255)).toString('base64url') },
  CacheService: { getScriptCache: () => ({ get: () => null, put() { }, remove() { } }) }, PropertiesService: { getScriptProperties: () => ({ getProperty: () => null, setProperty() { 書いた('覚え'); } }) } });
if (!組) vm.runInContext(`function honkanTreeSegOk_(s) { return typeof s === 'string' && s.length > 0 && s.length <= 120 && s !== '.' && s !== '..' && !/[\\\\/:*?"<>|]/.test(s) && !/^[._]/.test(s); }
function honkanTreeHidden_(根, 段) { return 根 === 'v:資料室' && 段[0] === '見せる'; }
function honkanTreeDir_(根, 段) { var d = 根 === 'w:now' ? 作F : 資F; for (var i = 0; d && i < 段.length; i++) { if (!honkanTreeSegOk_(段[i]) || honkanTreeHidden_(根, 段.slice(0, i + 1))) return null; var it = d.getFoldersByName(段[i]); d = it.hasNext() ? it.next() : null; } return d; }`, Object.assign(g, { 作F: 作, 資F: 資 }));
vm.runInContext(fs.readFileSync(組 ? path.join(組, '日々の口.js') : path.join(__dirname, '差しかえ.gs'), 'utf8'), g); g.honkanVault_ = () => 庫;
const 通した = new Set(), 呼 = d => { const r = JSON.parse(JSON.stringify((組 ? vm.runInContext('hibiChoku_', g)('書庫の小絵', '読む') : g.hibiShokoKoE_)(d))); if (r.絵 && Object.keys(r.絵).length) 通した.add('書庫の小絵/読む'); return r; };
const 絵の中 = s => { const m = /^data:image\/jpeg;base64,(.+)$/.exec(s || ''); return m ? Buffer.from(m[1], 'base64') : null; };
let r = 呼({ 根: 'w:now', 道々: ['イラスト/漫画の絵/白黒/愛莉.webp|2026-12-25T13:26', 'イラスト/漫画の絵/白黒/奈央.webp', 'イラスト/セツナ_ふつう_2.webp のコピー', 'イラスト/小なし.png', 'イラスト/大すぎ.png'], 大きさ: 360 });
const 字 = Object.keys(r.絵 || {}).sort();
見る('作品箱の小さな絵を、頼んだ字のまま まとめて返す（大きさ 360 で）', 字.join(',') === ['イラスト/セツナ_ふつう_2.webp のコピー', 'イラスト/漫画の絵/白黒/奈央.webp', 'イラスト/漫画の絵/白黒/愛莉.webp|2026-12-25T13:26'].sort().join(',') && 絵の中(r.絵['イラスト/漫画の絵/白黒/愛莉.webp|2026-12-25T13:26']).equals(Buffer.concat([Buffer.from('360:'), a.小])), [字, r]);
見る('棚ごとに一覧は1回・小さな絵は まとめて1回（fetchAll）', 一覧の数 === 2 && まとめ.length === 2 && まとめ[0] === 2 && まとめ[1] === 4 && 絵の数 === 4, [一覧の数, まとめ, 絵の数]);
見る('ドライブへは 鍵を付けて聞く', 頭々.length && 頭々.every(x => x === 'Bearer TOKEN'), 頭々);
見る('小さな絵が無い物・大きすぎる物は入れない（画面は前の道で読む）', !('イラスト/小なし.png' in r.絵) && !('イラスト/大すぎ.png' in r.絵), Object.keys(r.絵));
const 動 = new 棚('動画', 作), v = new 紙('踊り.mp4', 'video/mp4', 動, 小(600)); new 紙('話す.webm', 'video/webm', 動, 小(500)); new 紙('まだ.mov', 'video/quicktime', 動, null); new 紙('声.wav', 'audio/wav', 動, 小(300));
r = 呼({ 根: 'w:now', 道々: ['動画/踊り.mp4|2026-12-25 21:54', '動画/話す.webm', '動画/まだ.mov', '動画/声.wav'], 大きさ: 400 });
見る('動画も、ドライブが作る小さな絵を返す（中身は読まない・まだ絵の無い動画と 音は入れない）', Object.keys(r.絵).sort().join(',') === ['動画/話す.webm', '動画/踊り.mp4|2026-12-25 21:54'].sort().join(',') && 絵の中(r.絵['動画/踊り.mp4|2026-12-25 21:54']).equals(Buffer.concat([Buffer.from('400:'), v.小])), Object.keys(r.絵));
const 多 = new 棚('多い', イ); for (let i = 0; i < 30; i++) new 紙('絵' + i + '.png', 'image/png', 多, 小(50 + i));
r = 呼({ 根: 'w:now', 道々: Array.from({ length: 30 }, (_, i) => 'イラスト/多い/絵' + i + '.png|' + i) }); 見る('1回に24まで', Object.keys(r.絵).length === 24, Object.keys(r.絵).length);
const だめ = (名, d, 空でよい) => { const n = 絵の数, r = 呼(d); 見る('読まない: ' + 名, ((r.無 === true && !!r.わけ) || (空でよい && r.絵 && !Object.keys(r.絵).length)) && 絵の数 === n, r); };
だめ('捨てた絵', { 根: 'w:now', 道々: ['イラスト/漫画の絵/白黒/捨てた.webp'] }, true); だめ('出さない棚', { 根: 'v:資料室', 道々: ['見せる/ないしょ.png'] }, true); だめ('資料室の外（個人の棚）', { 根: 'v:個人の棚', 道々: ['家.png'] });
だめ('ずるい道', { 根: 'v:資料室', 道々: ['../個人の棚/家.png', '..%2F個人の棚/家.png'] }, true); だめ('絵でない紙', { 根: 'w:now', 道々: ['イラスト/紙.md'] }, true); だめ('無い棚', { 根: 'w:now', 道々: ['イラスト/無い棚/愛莉.webp'] }, true);
だめ('からっぽの頼み', null); だめ('形がちがう頼み', { 根: 'w:now', 道々: 'イラスト/漫画の絵/白黒/愛莉.webp' });
網 = '止'; r = 呼({ 根: 'w:now', 道々: ['イラスト/漫画の絵/白黒/愛莉.webp'] }); 見る('Google が断った時は 空で返す（止まらない）', r.絵 && !Object.keys(r.絵).length, r);
if (!失 && 組) console.log('通した道: ' + [...通した].join('・')); console.log(失 ? '❌ ' + 失 + ' 件' : '✅ 全部通った' + (組 ? '（組んだ物で）' : '')); process.exit(失 ? 1 : 0);
