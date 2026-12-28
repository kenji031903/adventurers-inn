// 日々の口の試し（2026-12-22 セツナ）: 本館の原文と、組む.js が作った 日々の口 を、同じ にせの Google（ドライブ・カレンダー・ToDo・ドキュメント）の上で同じ順に動かし、
//   返事と、終わった後のドライブの中身・カレンダーへの頼みが 1字も違わないことを見る。本物の Google には触らない（外へは何も出ない）
//   使い方: node 比べる試し.js <本館の源のフォルダ> <組んだフォルダ>
//   本館に無い道（この口だけの道）は比べられない。代わりに、同じフォルダの ○○口の試し.js を 組んだ物の上で全部動かし、そこで本当に通った道だけを「試した」に数える
const fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto'), { 足す, 株 } = require('./足す物.js');
const [, , 源, 組] = process.argv;
const 鍵 = 'k'.repeat(40), 初 = Date.parse('2026-12-22T21:00:00+09:00');
const 源文 = []; (function 見る(d) { fs.readdirSync(d, { withFileTypes: true }).sort((a, b) => a.name < b.name ? -1 : 1).forEach(x => { const p = path.join(d, x.name); if (x.isDirectory()) 見る(p); else if (/\.(gs|js|server_js)$/.test(x.name)) 源文.push([x.name, 足す(fs.readFileSync(p, 'utf8')).文]); }); })(源);
const 値 = 名 => { for (const [, s] of 源文) { const m = new RegExp('(?:var|const)\\s+' + 名 + "\\s*=\\s*'([^']+)'").exec(s); if (m) return m[1]; } return null; };
const 庫id = 値('HONKAN_VAULT_ID'), 箱id = 値('HONKAN_BOX_ID'), 日記id = 値('HONKAN_DIARY_ROOT_ID'), 作品id = 値('HONKAN_SAKUHIN_ID'), 問箱id = 値('HONKAN_QBOX4_ID'), 板id = 値('HONKAN_WB_PIN'), 板名 = 値('HONKAN_WHITEBOARD_NAME') || 'ホワイトボード';
const 絵 = Buffer.from('/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////2Q==', 'base64');

function 世界() {
  let 今 = 初, n = 0; const 全 = {}, 外 = [], id = () => 'x' + String(++n).padStart(5, '0') + 'abcdefghijklmnopqrstuv';
  const D = class extends Date { constructor(...a) { if (a.length) super(...a); else super(今); } static now() { return 今; } };
  const 並 = a => { let i = 0; const b = a.slice(); return { hasNext: () => i < b.length, next: () => { if (i >= b.length) throw new Error('もうない'); return b[i++]; } }; };
  const Blob = (b, 型, 名) => ({ getBytes: () => [...b], getDataAsString: () => Buffer.from(b).toString('utf8'), getContentType: () => 型, getName: () => 名, setName(x) { return Blob(b, 型, x); }, _b: Buffer.from(b), _型: 型, _名: 名, getAs() { return this; } });
  class F { constructor(p, 名, b, 型, i) { this.i = i || id(); this.p = p; this.名 = 名; this.b = Buffer.from(b); this.型 = 型 || 'text/plain'; this.t = 今; this.c = 今; this.捨 = false; 全[this.i] = this; if (p) p.F.push(this); }
    getId() { return this.i; } getName() { return this.名; } setName(x) { this.名 = x; this.t = 今; return this; } getSize() { return this.b.length; } getMimeType() { return this.型; } getLastUpdated() { return new D(this.t); } getDateCreated() { return new D(this.c); } isTrashed() { return this.捨; } setTrashed(x) { this.捨 = x; return this; }
    getBlob() { return Blob(this.b, this.型, this.名); } getAs() { return this.getBlob(); } getThumbnail() { return /^image/.test(this.型) ? Blob(絵, 'image/jpeg', this.名) : null; } getUrl() { return 'https://drive.google.com/file/d/' + this.i; } getParents() { return 並(this.p ? [this.p] : []); }
    setContent(s) { this.b = Buffer.from(String(s)); 今 += 7; this.t = 今; return this; } moveTo(d) { this.p.F.splice(this.p.F.indexOf(this), 1); this.p = d; d.F.push(this); return this; } makeCopy(名, d) { return new F(d || this.p, 名, this.b, this.型); } }
  class S { constructor(p, 名, i) { this.i = i || id(); this.p = p; this.名 = 名; this.F = []; this.S = []; 全[this.i] = this; if (p) p.S.push(this); }
    getId() { return this.i; } getName() { return this.名; } setName(x) { this.名 = x; } isTrashed() { return false; } getUrl() { return 'https://drive.google.com/drive/folders/' + this.i; } getLastUpdated() { return new D(初); } getDateCreated() { return new D(初); }
    getFiles() { return 並(this.F.filter(f => !f.捨)); } getFolders() { return 並(this.S); } getFilesByName(x) { return 並(this.F.filter(f => f.名 === x && !f.捨)); } getFoldersByName(x) { return 並(this.S.filter(f => f.名 === x)); } getParents() { return 並(this.p ? [this.p] : []); }
    searchFiles(q) { const m = /title contains '([^']+)'/.exec(q); 外.push('探す ' + q); return 並(this.F.filter(f => m && f.名.indexOf(m[1]) >= 0)); }
    createFolder(x) { 今 += 3; return new S(this, x); } createFile(a, b, c) { 今 += 5; return typeof a === 'object' ? new F(this, a._名, a._b, a._型) : new F(this, a, String(b), c); } moveTo(d) { this.p.S.splice(this.p.S.indexOf(this), 1); this.p = d; d.S.push(this); return this; } }
  const 枝 = (d, 道) => 道.reduce((a, x) => a.S.find(y => y.名 === x) || new S(a, x), d), 字 = (d, 名, s, 型) => new F(d, 名, s, 型 || 'text/markdown');
  // ---- 置いてある物（全部つくり物）
  const 根 = new S(null, 'マイドライブ', 'root'), 親 = new S(根, 'obsidian'), 庫 = new S(親, '試し4', 庫id), 箱 = new S(親, '本館の箱', 箱id);
  字(根, '本館_スマホの鍵の印.json', JSON.stringify([{ 印: crypto.createHash('sha256').update(鍵).digest('hex'), 名: '試し' }]), 'application/json');
  const 日記 = new S(枝(庫, ['個人データ']), '絵日記', 日記id), 月 = 枝(日記, ['2026', '2026-12']);
  字(月, '2026-12-20.md', '---\ntitle: 2026-12-20\ntags: [日記]\nweather: 晴れ\n---\n# 散歩\n![[2026-12-20_101010.webp]]\n海まで歩いた'); 字(月, '2026-12-21.md', '# 冬至\nゆず湯');
  const 添 = 枝(日記, ['添付', '2026-12']); new F(添, '2026-12-20_101010.webp', 絵, 'image/webp'); 字(枝(日記, ['ひな形']), 'いつもの.md', '# {{date}}\n');
  字(枝(親, ['冒険の書', 'デイリーノート']), '2026-11-03.md', '# 文化の日\n本を読んだ'); 枝(親, ['想い出画像動画の保管庫', '2026-12']);
  const 資 = 枝(庫, ['資料室', '健康']); 字(資, 'ねむり.md', '# ねむり\n早く寝る ![[図.webp]]'); new F(資, '図.webp', 絵, 'image/webp'); 字(枝(庫, ['指示書']), '約束.md', '# 約束');
  const 作 = new S(親, '作品箱', 作品id); new F(枝(作, ['絵']), '花.webp', 絵, 'image/webp');
  const 渡 = 枝(庫, ['受け渡し箱']); 字(渡, 'めも.txt', '買い物: 牛乳', 'text/plain'); new F(渡, '写真.jpg', 絵, 'image/jpeg');
  const 帳 = 枝(庫, ['帳面']); 字(帳, 'ログ.jsonl', [{ 型: '頼み', 番号: 7, 文: '進捗の試し', 机: '宿', 日時: '2026-12-22 20:00:00' }, { 型: '作業', 番号: 7, 文: '✅ できた', 机: '宿', 日時: '2026-12-22 20:30:00' }, { 型: '仕分け', 番号: 7, 答え: '分けた', わけ: '外1・作業1', 束: [{ 名: '外の係の束', 先: '外の係', 部品: ['調べる'], 状: '渡す' }, { 名: '作業係の束', 先: '作業係', 部品: ['出す'], 状: '待つ' }], 渡さないわけ: null, 日時: '2026-12-22 20:05:00' }, { 型: '仕分け', 種: '束', 番号: 7, 束: '外の係の束', 結果: '調べた', 日時: '2026-12-22 20:10:00' }].map(x => JSON.stringify(x)).join('\n'));
  if (問箱id) { const q = new S(庫, '質問箱', 問箱id); 字(q, '問い1.md', '---\n組: 宿\n---\n# どっちがいい？\nA 赤（おすすめ）\nB 青'); }
  const 塊棚 = 枝(箱, ['塊']), デ = 枝(塊棚, ['デザイン帳']), e1 = new F(枝(デ, ['絵']), 'デ1.jpg', 絵, 'image/jpeg'), s1 = new F(枝(デ, ['小']), 'デ1_小.jpg', 絵, 'image/jpeg');
  字(デ, '目録.json', JSON.stringify({ 形: 'デザイン帳1', 品: [{ id: e1.i, 小: s1.i, 題: '桜', メモ: '', 組: '', 日: '2026-12-01' }] }), 'application/json');
  new F(枝(塊棚, ['試着室', '動く服', '愛莉', '冬服']), '立つ.mp4', 'とても小さな動画', 'video/mp4');
  字(枝(箱, ['知らせ']), '知らせ_20261222-200000-abcd.json', JSON.stringify({ 形: '知らせ1', id: '20261222-200000-abcd', だれ: '奈央', 文: '試しの知らせ', 時刻ms: 初 - 60000 }), 'application/json');
  const 隠 = 枝(根, ['.cache', 'tmp_' + crypto.createHash('sha1').update('honkan-hidden:個室').digest('hex').slice(0, 8)]); new F(隠, '夜.mp4', '小さな動画の中身', 'video/mp4');
  字(根, 'セツナからの頼み.json', JSON.stringify({ 頼み: [{ id: 'a1', title: '試し', created: '2026-12-22', status: 'open' }] }), 'application/json');
  const 板 = new F(親, 板名, '一行目\n二行目', 'application/vnd.google-apps.document', 板id);
  // ---- カレンダー・ToDo
  const 予 = (題, s, e, 終日) => ({ getTitle: () => 題, isAllDayEvent: () => !!終日, getStartTime: () => new D(s), getEndTime: () => new D(e), getLocation: () => '会議室', getId: () => 題 + '@g', getDescription: () => 'めも', isRecurringEvent: () => false, getColor: () => '', getAllDayStartDate: () => new D(s), getAllDayEndDate: () => new D(e) });
  const 暦 = (i, 名, 主) => ({ getId: () => i, getName: () => 名, getColor: () => '#0088aa', isMyPrimaryCalendar: () => 主, isHidden: () => false, isSelected: () => true, isOwnedByMe: () => true, getEvents: (a, b) => [予(名 + 'の打ち合わせ', 初 + 36e5, 初 + 72e5), 予('休み', Date.parse('2026-12-23T00:00:00+09:00'), Date.parse('2026-12-24T00:00:00+09:00'), true)].filter(e => e.getStartTime() < b && e.getEndTime() > a) });
  const 暦々 = [暦('main@x', 'いつもの', true), 暦('b@x', '仕事', false)];
  const やる = [{ id: 't1', title: '牛乳を買う', status: 'needsAction', due: '2026-12-24T00:00:00.000Z' }, { id: 't2', title: '本を返す', status: 'needsAction' }];
  const 答 = (c, s, 頭) => ({ getResponseCode: () => c, getContentText: () => Buffer.isBuffer(s) ? s.toString('utf8') : s, getContent: () => [...Buffer.from(s)], getBlob: () => Blob(Buffer.from(s), 'application/octet-stream', ''), getAllHeaders: () => 頭 || {}, getHeaders: () => 頭 || {} });
  const 取る = (u, o = {}) => {
    const m = (o.method || 'get').toLowerCase(), 体 = o.payload == null ? '' : typeof o.payload === 'string' ? o.payload : Buffer.from(o.payload).toString('latin1'); let r;
    if ((r = /drive\/v3\/files\/([^/?]+)\?alt=media/.exec(u))) { const f = 全[decodeURIComponent(r[1])]; if (!f) return 答(404, '{}'); const h = (o.headers || {}).Range, k = h && /bytes=(\d+)-(\d*)/.exec(h); return k ? 答(206, f.b.subarray(+k[1], k[2] ? +k[2] + 1 : undefined), { 'Content-Range': 'bytes ' + k[1] + '-' + k[2] + '/' + f.b.length }) : 答(200, f.b); }
    if ((r = /drive\/v3\/files\/([^/?]+)\?fields=modifiedTime/.exec(u))) { const f = 全[decodeURIComponent(r[1])]; return f ? 答(200, JSON.stringify({ modifiedTime: new Date(f.t).toISOString(), trashed: f.捨 })) : 答(404, '{}'); }
    if ((r = /drive\/v3\/files\/([^/?]+)\/export\?mimeType=text%2Fplain/.exec(u))) { const f = 全[decodeURIComponent(r[1])]; return f ? 答(200, f.b) : 答(404, '{}'); }
    if ((r = /drive\/v3\/files\?q=([^&]+)/.exec(u))) { const d = 全[(/'([^']+)' in parents/.exec(decodeURIComponent(r[1])) || [])[1]]; return 答(200, JSON.stringify({ files: (d ? d.F : []).map(f => ({ id: f.i, name: f.名, modifiedTime: new Date(f.t).toISOString() })) })); }
    外.push(m + ' ' + u + ' ' + 体.slice(0, 600));
    if (/calendar\/v3/.test(u)) return 答(200, JSON.stringify(m === 'get' ? { items: [{ id: 'ev1', iCalUID: 'いつものの打ち合わせ@g', start: { dateTime: new Date(初 + 36e5).toISOString() }, end: { dateTime: new Date(初 + 72e5).toISOString() } }] } : { id: 'ev1', htmlLink: 'https://calendar.google.com/x' }));
    if (/finance\.yahoo/.test(u)) return 答(200, JSON.stringify({ chart: { result: [{ meta: { regularMarketPrice: 1000 }, timestamp: [初 / 1000 - 86400], indicators: { quote: [{ open: [990], high: [1010], low: [980], close: [1000], volume: [5] }] } }] } }));
    return 答(503, '{}');
  };
  const 覚 = {}, 持 = {}, 蔵 = o => ({ get: k => o[k] == null ? null : o[k], put(k, v) { o[k] = String(v); }, remove(k) { delete o[k]; }, getAll(ks) { const r = {}; ks.forEach(k => { if (o[k] != null) r[k] = o[k]; }); return r; }, putAll(x) { Object.assign(o, x); }, removeAll(ks) { ks.forEach(k => delete o[k]); } });
  const 錠 = { hasLock: () => true, tryLock: () => true, waitLock() { }, releaseLock() { } }, fmt = (d, z, f) => { const x = new Date(+d + 9 * 36e5), p = (v, k) => String(v).padStart(k, '0'); return f.replace(/'([^']*)'|yyyy|MM|M|dd|d|HH|H|mm|ss|SSS|EEE|E|u/g, (t, q) => q != null ? q : ({ yyyy: x.getUTCFullYear(), MM: p(x.getUTCMonth() + 1, 2), M: x.getUTCMonth() + 1, dd: p(x.getUTCDate(), 2), d: x.getUTCDate(), HH: p(x.getUTCHours(), 2), H: x.getUTCHours(), mm: p(x.getUTCMinutes(), 2), ss: p(x.getUTCSeconds(), 2), SSS: p(x.getUTCMilliseconds(), 3), EEE: '火', E: '火', u: x.getUTCDay() || 7 })[t]); };
  let 乱 = 0; const g = {
    console: { log() { }, warn() { }, error() { }, info() { } }, Date: D, Logger: { log() { } }, MimeType: { PLAIN_TEXT: 'text/plain', JSON: 'application/json', JPEG: 'image/jpeg', PNG: 'image/png', GOOGLE_DOCS: 'application/vnd.google-apps.document' },
    DriveApp: { getFolderById: i => { const x = 全[i]; if (!(x instanceof S)) throw new Error('フォルダがない ' + i); return x; }, getFileById: i => { const x = 全[i]; if (!(x instanceof F)) throw new Error('ファイルがない ' + i); return x; }, getRootFolder: () => 根, searchFiles: () => 並([板]) },
    CalendarApp: { getAllCalendars: () => 暦々, getAllOwnedCalendars: () => 暦々, getDefaultCalendar: () => 暦々[0], getCalendarById: i => 暦々.find(c => c.getId() === i) || null, getCalendarsByName: x => 暦々.filter(c => c.getName() === x) },
    Calendar: { CalendarList: { list: () => ({ items: [] }) } }, // 許しの確かめ と 空の頼み だけ。移す道の中身は 暦を移す口の試し.js が見る
    Tasks: { Tasklists: { list: () => ({ items: [{ id: 'L1', title: 'マイタスク' }] }) }, Tasks: { list: () => ({ items: やる.filter(x => x.status !== 'completed') }), get: (l, i) => やる.find(x => x.id === i), patch(o, l, i) { 外.push('ToDo直す ' + i + JSON.stringify(o)); return Object.assign(やる.find(x => x.id === i) || {}, o); }, insert(o, l) { 外.push('ToDo足す ' + JSON.stringify(o)); const x = Object.assign({ id: 't' + (やる.length + 1), status: 'needsAction' }, o); やる.push(x); return x; } } },
    DocumentApp: { openById: i => ({ getName: () => 全[i].名, getBody: () => ({ setText(s) { 全[i].setContent(s); }, getText: () => 全[i].b.toString('utf8') }), saveAndClose() { } }) },
    UrlFetchApp: { fetch: 取る, fetchAll: a => a.map(x => 取る(x.url, x)) }, ScriptApp: { getOAuthToken: () => 'tok' }, LockService: { getScriptLock: () => 錠, getUserLock: () => 錠 }, Session: { getScriptTimeZone: () => 'Asia/Tokyo', getActiveUser: () => ({ getEmail: () => '' }) },
    PropertiesService: { getScriptProperties: () => ({ getProperty: k => 持[k] == null ? null : 持[k], setProperty(k, v) { 持[k] = String(v); return this; }, deleteProperty(k) { delete 持[k]; }, getProperties: () => Object.assign({}, 持), setProperties(o) { Object.assign(持, o); } }) }, CacheService: { getScriptCache: () => 蔵(覚), getUserCache: () => 蔵(覚) },
    ContentService: { MimeType: { JSON: 'json' }, createTextOutput: s => ({ s, setMimeType() { return this; } }) },
    Utilities: { sleep(ms) { 今 += ms; }, formatDate: fmt, getUuid: () => '00000000-0000-4000-8000-' + String(++乱).padStart(12, '0'), Charset: { UTF_8: 'utf8' }, DigestAlgorithm: { SHA_256: 'sha256', SHA_1: 'sha1', MD5: 'md5' }, computeDigest: (a, x) => [...crypto.createHash(a).update(typeof x === 'string' ? x : Buffer.from(x)).digest()].map(b => b > 127 ? b - 256 : b), computeHmacSha256Signature: (t, k) => [...crypto.createHmac('sha256', k).update(t).digest()].map(b => b > 127 ? b - 256 : b),
      base64Decode: s => [...Buffer.from(s, 'base64')], base64Encode: b => Buffer.from(typeof b === 'string' ? b : b).toString('base64'), base64EncodeWebSafe: b => Buffer.from(b).toString('base64url'), newBlob: (b, 型, 名) => Blob(Buffer.from(b), 型, 名), parseCsv: s => s.split('\n').map(l => l.split(',')) }
  };
  const c = vm.createContext(g); vm.runInContext('Math.random = (function () { var s = 1; return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; })();', c);
  const 写 = d => ({ 名: d.名, F: d.F.map(f => [f.名, f.型, f.捨, crypto.createHash('md5').update(f.b).digest('hex').slice(0, 8), f.b.length]).sort((a, b) => a[0] < b[0] ? -1 : 1), S: d.S.map(写).sort((a, b) => a.名 < b.名 ? -1 : 1) });
  return { c, 外, 持, 根, 写: () => JSON.stringify(写(根), null, 1), 進む: ms => { 今 += ms; }, 世: 全, 庫, 箱, e1 };
}
const 旧 = 世界(), 新 = 世界();
源文.forEach(([名, s]) => { try { vm.runInContext(s, 旧.c, { filename: 名 }); } catch (e) { console.log('源を読めない', 名, e.message); } });
vm.runInContext(fs.readFileSync(path.join(組, '日々の口.js'), 'utf8'), 新.c, { filename: '日々の口.js' });
// 本館の側だけ: 隠し棚の id を プロパティに持っている（本物と同じ）。新しい口は 名前で探せること
旧.持['HONKAN_隠し棚_個室'] = Object.values(旧.世).find(x => /^tmp_/.test(x.名 || '')).i; 旧.持['本館の箱'] = 箱id;
const 旧呼ぶ = (塊, す, d) => { try { return JSON.parse(vm.runInContext('innCall', 旧.c)(塊, す, d == null ? null : JSON.stringify(d))); } catch (e) { return { まちがい: '中で止まった: ' + String(e && e.message || e).slice(0, 80) }; } };
const 新呼ぶ = (塊, す, d, k) => JSON.parse(vm.runInContext('doPost', 新.c)({ postData: { contents: JSON.stringify({ 鍵: k || 鍵, 塊, すること: す, データ: d }) } }).s);
let 失 = 0, 良 = 0, 通 = new Set(); const 見る = (名, ok, 補) => { if (ok) 良++; else { 失++; console.log('❌ ' + 名 + '  ' + (補 || '')); } };
const 比 = (塊, す, d, 要る) => { const f = typeof d === 'function' ? d : () => d, a = 旧呼ぶ(塊, す, f(旧, 旧前)), b = 新呼ぶ(塊, す, f(新, 新前)); 旧前 = a; 新前 = b; 旧.進む(1000); 新.進む(1000); 通.add(塊 + '/' + す); const x = JSON.stringify(a), y = JSON.stringify(b); 見る(塊 + '/' + す, x === y, '\n   前 ' + x.slice(0, 300) + '\n   新 ' + String(y).slice(0, 300)); if (要る) 見る(塊 + '/' + す + ' が本当に動いた', 要る(b), String(y).slice(0, 300)); if (process.env.KUWASHIKU) console.log(塊 + '/' + す + ' ' + String(y).slice(0, 160)); return b; };
let 旧前 = null, 新前 = null; const 良し = r => r && !r.まちがい && !r.無 && !r.わけ, b64 = 絵.toString('base64');
// ---- 絵日記
比('絵日記', '目録づくり', { 強く: true }, r => r.読んだ >= 2 || r.済); 比('絵日記', '目録', {}, r => r.目録 && r.目録.日['2026-12-20']); 比('絵日記', '1日', { 日: '2026-12-21' }, r => /ゆず/.test(r.文));
比('絵日記', 'しまう', (w, 前) => ({ 日: '2026-12-21', 文: '# 冬至\nゆず湯に入った', 前の更新: 前.更新 }), r => r.行 && !r.ぶつかった); 比('絵日記', 'しまう', { 日: '2026-12-21', 文: '# 別の端末の文', 前の更新: 5 }, r => r.ぶつかった); 比('絵日記', '1日', { 日: '2026-12-21' }, r => /入った/.test(r.文));
比('絵日記', 'しまう', { 日: '2026-12-22', 文: '# 新しい日', 前の更新: 0 }, r => r.行); 比('絵日記', '日を動かす', (w, 前) => ({ 元: '2026-12-22', 先: '2026-12-19', 文: '# 動かした日', 前の更新: 前.更新 }), 良し);
比('絵日記', '一度に置く', { 日: '2026-12-20', 拡張子: 'webp', mime: 'image/webp', b64, 小: b64, 想い出の名: '2026-12-20_111111' }, 良し); 比('絵日記', '写真を日記へ', { 日: '2026-12-20', 想い出の名: '2026-12-20_121212', b64 }, 良し); 比('絵日記', '写真', { 月: '2026-12', 名: '2026-12-20_101010.webp', 始め: 0 }, r => r.b64);
比('絵日記', 'サムネ', { 月: '2026-12', 名たち: ['2026-12-20_101010.webp'] }, r => r.絵); 比('絵日記', '写真を消す', { 月: '2026-12', 名: '2026-12-20_101010.webp' }, 良し); 比('絵日記', '近くを見る', {}, r => r.読んだ != null); 比('絵日記', '探す', { 言葉: 'ゆず' }, r => r.日々.length === 1); 比('絵日記', 'ひな形', {}, r => r.ひな形);
// ---- 書庫
比('知識の書庫', '一覧', {}, 良し); 比('知識の書庫', '読む', { 道: '@指示書/約束.md' }); 比('知識の書庫', '木の中', { 根: 'v:資料室', 道: [] }, r => r.中 && r.中.length); 比('知識の書庫', '木の中', { 根: 'v:資料室', 道: ['健康'] }, r => r.中 && r.中.length); 比('知識の書庫', '木を読む', { 根: 'v:資料室', 道: ['健康', 'ねむり.md'] }, r => /早く寝る/.test(r.文)); 比('知識の書庫', '木を読む', (w, 前) => ({ 根: 'v:資料室', 道: ['健康', 'ねむり.md'], 版: 前.版 }), r => r.同じ); 比('知識の書庫', '木の絵', { 根: 'v:資料室', 道: ['健康', '図.webp'] }, r => r.b64); 比('知識の書庫', '木の中', { 根: 'w:now', 道: [] }, r => r.中);
// ---- 受け渡し箱
比('受け渡し箱', '一覧', {}, r => r.品.length === 2); 比('受け渡し箱', '置く', { 文: 'スマホから' }, 良し); 比('受け渡し箱', '置く', { 名前: '花.jpg', 型: 'image/jpeg', b64 }, r => r.名前 === '花.jpg'); 比('受け渡し箱', '置く', { 名前: '花.jpg', 型: 'image/jpeg', b64 }, r => r.名前 !== '花.jpg'); const 一 = 比('受け渡し箱', '一覧', {}, r => r.品.length === 5); 比('受け渡し箱', '取り出す', { id: 一.品.find(x => x.名前 === '花.jpg').id }, r => r.b64 === b64); 比('受け渡し箱', '片づけ', { id: 一.品.find(x => x.名前 === 'めも.txt').id }, 良し); 比('受け渡し箱', '一覧', {}, r => r.品.length === 4);
// ---- カレンダー・ToDo・ホワイトボード
比('カレンダー', '始め', { 月: '2026-12', 隠す: [] }, r => r.済 && r.暦.length === 2); 比('カレンダー', '月の予定', { 月: '2026-12', 暦: ['main@x'] }, r => r.済); 比('カレンダー', 'やることの一覧', {}, r => r.やること.length === 2); 比('カレンダー', 'やることを足す', { 題: '手紙を書く', 期日: '2026-12-25' }, r => r.済); 比('カレンダー', 'やることを済ませる', { id: 't1', リスト: 'L1' }, r => r.済); 比('カレンダー', '予定を入れる', { 題: '散歩', 日: '2026-12-26', 始め: '10:00', 終わり: '11:00', 場所: '海', 暦: '' }, r => r.済);
比('カレンダー', '予定を入れる', { 題: '一日', 日: '2026-12-26', 始め: '', 終わり: '', 場所: '', 暦: '' }, r => r.済); 比('カレンダー', '予定を直す', { 暦: 'main@x', id: 'いつものの打ち合わせ@g', 始ms: 初 + 36e5, 題: '直した題', 日: '2026-12-22', 始め: '22:00', 終わり: '23:00' }); 比('カレンダー', '予定を消す', { 暦: 'main@x', id: 'いつものの打ち合わせ@g', 始ms: 初 + 36e5 }); 比('予定とやること', '暦の一覧', {}, 良し);
比('ホワイトボード', '印を見る', {}, r => r.有); 比('ホワイトボード', '読む', { 作る: false }, r => /一行目/.test(r.文)); 比('ホワイトボード', '書く', (w, 前) => ({ 文: '書きかえた', 前の更新の印: 前.更新の印, 上書き: false }), r => r.済); 比('ホワイトボード', '書く', { 文: '古い端末から', 前の更新の印: 'x', 上書き: false }, r => r.ぶつかり); 比('ホワイトボード', '足す', { 文: '一行足す' }, 良し);
// ---- デザイン帳・占い・朝・株・試着室・個室・頼み・根幹
比('デザイン帳', '目録', {}, r => r.品.length === 1); 比('デザイン帳', '小さい絵', w => ({ ids: [w.e1.i] }), r => Object.keys(r.絵).length === 1); 比('デザイン帳', '絵', w => ({ id: w.e1.i }), r => r.b64); const デ = 比('デザイン帳', '足す', { b64, 小b64: b64, mime: 'image/jpeg', 題: '梅', メモ: 'm', 組: '' }, r => r.品); 比('デザイン帳', '組にする', { ids: [デ.品.id], 組: '花' }); 比('デザイン帳', '直す', { id: デ.品.id, 題: '白梅', メモ: '', 組: '花' }); 比('デザイン帳', '切り抜く', { id: デ.品.id, b64, 小b64: b64, 元を還す: false }); 比('デザイン帳', '還す', { id: デ.品.id }); 比('デザイン帳', '目録', {}, r => r.品.length === 2);
比('占い', '帳をしまう', { 帳: JSON.stringify({ list: [{ id: 'me', name: '試し', self: 1 }], sel: 0, at: 1 }) }, r => r.ok); 比('占い', '帳を読む', {}, r => r.ok); 比('朝の作戦会議', '今日', {}, r => r.date);
比('株の見張り', '様子', { 取り直す: false }, r => 良し(r) && 株.every(x => r.見張る.filter(y => y.コード === x.コード).length === 1)); 比('株の見張り', '入金', { 額: 10000 }, 良し); 比('株の見張り', '出金', { 額: 10000 }, 良し); 比('株の見張り', '用語を見た', { 語: 'PER' }); 比('株の見張り', '設定を書く', { 設定: {} }); 比('株の見張り', '注文', { 取引: '買', コード: '7203', 株: 1, 口座: '特定', 理由: '試し' }); 比('株の見張り', '取消', { id: 'なし' }); 比('株の見張り', 'はじめから', { 元手: 1000000 }, 良し);
const 服 = 比('試着室', '動く服の一覧', {}, r => r.愛莉); 比('試着室', '動く服の中身', { id: 服.愛莉 && 服.愛莉.冬服.立つ[0] }, r => r.b64); 比('個室', '宝箱', {}); 比('個室', '愛莉の気持ち', {});
const 動 = 比('個室', '動画の一覧', {}, r => r.動画 && r.動画.length === 1); const 動id = 動.動画 && 動.動画[0] && 動.動画[0].id; 比('個室', '動画を読む', { id: 動id, 始め: 0, 長さ: 1000 }, r => r.b64); 比('個室', '動画の題', { id: 動id, 題: '夜の海' }); 比('個室', '動画の並び', { 並び: [動id] });
比('セツナの頼み', '読む', null, r => r.頼み); 比('セツナの頼み', '印', { id: 'a1', 結果: '完了', 時: 初 }); 比('根幹', '進捗の行', {}, r => r.行.length); 比('根幹', '引き出しの質問', {}, r => r.質問); 比('根幹', '引き出しの知らせ', { から: 0 }, r => r.知らせ.length === 1); 比('根幹', '引き出しの写し', { から: 0 }, r => r.行); 比('根幹', '引き出しの履歴', { 名前: '宿' });
比('根幹', '荷の上げ口', { 上げid: 'abcdefgh1234', 名前: '写真', 型: 'image/jpeg', 番: 1, 全部: 2, b64 }, r => !r.揃った); 比('根幹', '荷の上げ口', { 上げid: 'abcdefgh1234', 全部: 2 }, r => r.受けた.length === 1); 比('根幹', '荷の上げ口', { 上げid: 'abcdefgh1234', 名前: '写真', 型: 'image/jpeg', 番: 0, 全部: 2, b64 }, r => r.揃った);
// ---- 石ころ（全部つくり物の字。口は字を開けないので、暗号でなくてよい）: 小さい分 → 大きい分（前の道の2万字を こえる）→ 上限の外、の順。前からしまってある分が そのまま読めること
const 石の字 = (n, c) => (c || 'Ab3+').repeat(Math.ceil(n / 4)).slice(0, n), 石 = (n, c) => ({ iv: 'aXZpdml2aXZpdml2', 暗: 石の字(n, c) }), 石同 = (r, n, c, 版) => r.有 && r.ふくろ.本.暗 === 石の字(n, c) && r.ふくろ.版 === 版;
比('石ころ', 'ふくろを読む', {}, r => r.有 === false); 比('石ころ', 'ふくろを書く', { 前の版: 1, 本: 石(100) }, r => /まだ作っていない/.test(r.まちがい)); 比('石ころ', 'ふくろを作る', { 反復: 600000, 塩: 'c2hpbzEyMzQ=', 確かめ: 石(60), 本: 石(7000) }, r => r.版 === 1); 比('石ころ', 'ふくろを作る', { 反復: 600000, 塩: 'c2hpbzEyMzQ=', 確かめ: 石(60), 本: 石(50) }, r => /もう作ってある/.test(r.まちがい));
比('石ころ', 'ふくろを読む', {}, r => 石同(r, 7000, '', 1)); 比('石ころ', '指を預ける', { id: 'yubi1', 名: '試し', iv: 'aXY=', 暗: 石の字(64) }, r => r.数 === 1); [[19900, 'Cd4+'], [20100, 'Ef5+'], [60000, 'Gh6+'], [700000, 'Ij7+']].forEach(([n, c], i) => { 比('石ころ', 'ふくろを書く', { 前の版: i + 1, 本: 石(n, c) }, r => r.版 === i + 2); 比('石ころ', 'ふくろを読む', {}, r => 石同(r, n, c, i + 2) && r.ふくろ.指.length === 1 && r.ふくろ.塩 === 'c2hpbzEyMzQ='); });
比('石ころ', 'ふくろを書く', { 前の版: 5, 本: 石(700004) }, r => /形がちがう/.test(r.まちがい)); 比('石ころ', 'ふくろを書く', { 前の版: 3, 本: 石(80) }, r => r.ぶつかった && r.版 === 5); 比('石ころ', 'ふくろを読む', {}, r => 石同(r, 700000, 'Ij7+', 5)); 比('石ころ', '指を外す', { id: 'yubi1' }, r => r.数 === 0);
{ const 前 = 新.写(), 途中 = JSON.stringify({ 鍵, 塊: '石ころ', すること: 'ふくろを書く', データ: { 前の版: 5, 本: 石(60000) } }).slice(0, 40000), r = JSON.parse(vm.runInContext('doPost', 新.c)({ postData: { contents: 途中 } }).s); 見る('途中で切れた手紙では 何も書かない', !!r.まちがい && 新.写() === 前, JSON.stringify(r)); 見る('表にない石ころの道は断る', ['パスワードを替える', 'ふくろを取り込む', '写しから戻す'].every(x => 新呼ぶ('石ころ', x, {}).道がない === true) && 新.写() === 前); }
// ---- 終わった後のドライブと、外への頼み
const A = 旧.写(), B = 新.写(); 見る('ドライブの中身が同じ', A === B, (() => { const a = A.split('\n'), b = B.split('\n'), i = a.findIndex((x, k) => x !== b[k]); return '\n   前 ' + a.slice(i - 3, i + 4).join('') + '\n   新 ' + b.slice(i - 3, i + 4).join(''); })());
見る('カレンダー・ToDo・外への頼みが同じ', 旧.外.join('\n') === 新.外.join('\n'), (() => { const i = 旧.外.findIndex((x, k) => x !== 新.外[k]); return '\n   前 ' + 旧.外[i] + '\n   新 ' + 新.外[i]; })());
// ---- 守り
const 前 = 新.写(); 見る('鍵がちがうと断る', 新呼ぶ('受け渡し箱', '一覧', {}, 'x'.repeat(40)).まちがい === '鍵がちがう'); 見る('鍵が短いと断る', 新呼ぶ('受け渡し箱', '一覧', {}, 'x').まちがい === '鍵がちがう');
見る('壊れた手紙を断る', JSON.parse(vm.runInContext('doPost', 新.c)({ postData: { contents: '{' } }).s).まちがい === '鍵がちがう'); ['チャット/話す', '根幹/預けた手紙', '受け渡し箱/constructor', 'constructor/一覧', '知識の書庫/書く'].forEach(x => 見る('表にない道を断る ' + x, 新呼ぶ(...x.split('/'), {}).道がない === true)); 見る('資料室と作品箱の外は読まない', 新呼ぶ('知識の書庫', '木の中', { 根: 'v:個人データ', 道: [] }).道がない === true); 見る('断った時は何も書かない', 新.写() === 前);
const 許 = vm.runInContext('yurusu', 新.c)(); 見る('許しの確かめ', 許.every(x => /^○/.test(x)), 許.join('／')); 見る('様子', 新呼ぶ('根幹', '様子', {}).口 === '宿の日々の口');
// ---- 本館に無い道: 自分だけの試しを、組んだ物の上で動かす。通した道は 試しが自分で数えて言う（ここに名前を書いて素通りにはしない）
//   中身が空でも答えるのが正しい道（一覧など）は、その試しが「空でよい道」の行で言う（ここに名前を並べると、道を足した時に書き忘れる。12-27 に 発信の箱/一覧 で起きた）
const 自分 = new Set(), 空可 = new Set();
fs.readdirSync(__dirname).filter(x => /口の試し\.js$/.test(x)).sort().forEach(x => {
  const r = require('child_process').spawnSync(process.execPath, [path.join(__dirname, x), 組], { encoding: 'utf8', maxBuffer: 1 << 26 }), 出た = String(r.stdout || ''), 言 = /^通した道: (.+)$/m.exec(出た);
  見る(x + ' が 組んだ物の上で全部通る', r.status === 0 && !!言, '\n' + (出た.split('\n').filter(l => /^❌/.test(l)).join('\n') || String(r.stderr || '').slice(0, 600) || '通した道 を言わなかった')); if (r.status === 0 && 言) { 言[1].split('・').forEach(k => 自分.add(k)); const 空 = /^空でよい道: (.+)$/m.exec(出た); if (空) 空[1].split('・').forEach(k => 空可.add(k)); }
});
const 道 = vm.runInContext('HIBI_道', 新.c); 自分.forEach(k => { const [塊, す] = k.split('/'); 見る('ある道を通した ' + k, !!道[塊] && す in 道[塊]);
  const 門前 = 新.写(), r = 新呼ぶ(塊, す, {}); const 空で = 塊 === '外の株' || 空可.has(k); 見る((空で ? '入口から届く・中身が空でも答える ' : '入口から届く・中身が空なら断る ') + k, r && !r.道がない && !r.まちがい && (空で ? (塊 === '外の株' || !r.無) : r.無 === true), JSON.stringify(r)); 見る('鍵がちがえば断る ' + k, 新呼ぶ(塊, す, {}, 'x'.repeat(40)).まちがい === '鍵がちがう'); if (塊 !== '外の株') 見る('空の頼みでは何も書かない ' + k, 新.写() === 門前); 通.add(k); });
Object.keys(道).forEach(k => Object.keys(道[k]).forEach(s => { if (!通.has(k + '/' + s)) 見る('試していない道 ' + k + '/' + s, false); }));
console.log((失 ? '❌ 失敗 ' + 失 + '・' : '✅ 全部同じ: ') + '通った確かめ ' + 良 + '・道 ' + 通.size + '本（うち この口だけの道 ' + 自分.size + '本は 自分だけの試しで）'); process.exit(失 ? 1 : 0);
