// いっしょに書く → Google ドキュメント の口の試し（12-23 セツナ）。差しかえ.gs の hibiDocument_ を、にせの Google の上で動かす。本物の Google には触らない。使い方: node hibi-no-kuchi/書き出しの口の試し.js
const fs = require('fs'), path = require('path'), vm = require('vm'), 書 = require('../chat-koe/塊/書き出し.js'), 芯 = require('../chat-koe/塊/文書の直し.js');
let 失 = 0; const 見る = (名, ok, 補) => { if (!ok) 失++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補).slice(0, 900))); };
const 源 = fs.readFileSync(path.join(__dirname, '差しかえ.gs'), 'utf8');
function 世界(壊す) {
  const 物 = {}, 枝 = []; let n = 0;
  const E = (型, 文) => ({ 型, 文, 太: [], 先: [], 並: null, getText() { return this.文; }, setBold(a, b, c) { if (typeof a === 'boolean') this.全太 = a; else { if (a < 0 || b >= this.文.length || a > b) throw new Error('範囲'); this.太.push([a, b, c]); } return this; }, setLinkUrl(a, b, u) { this.先.push([a, b, u]); }, editAsText() { return this; }, setHeading(h) { this.頭 = h; return this; }, setListId(o) { if (o.型 !== 'li') throw new Error('並'); this.並 = o.並 || o; return this; }, setNestingLevel(d) { this.深 = d; return this; }, setGlyphType(g) { this.印 = g; return this; }, setIndentFirstLine() { }, setIndentStart(x) { this.字下げ = x; }, getType() { return this.型 === 'p' ? 'PARAGRAPH' : this.型; }, asParagraph() { return this; }, removeFromParent() { 体.splice(体.indexOf(this), 1); } });
  let 体 = [E('p', '')]; const 足 = x => { 体.push(x); if (壊す && 体.length > 3) throw new Error('こわれた'); return x; };
  const Body = { getChild: i => 体[i], getNumChildren: () => 体.length, appendParagraph: t => 足(E('p', t)), appendListItem: t => 足(E('li', t)), appendHorizontalRule: () => 足(E('hr', '')), appendTable: r => { if (r.some(x => x.length !== r[0].length || x.some(y => typeof y !== 'string'))) throw new Error('表の形'); const c = r.map(x => x.map(y => E('c', y))); return Object.assign(足(E('表', '')), { c, getCell: (i, j) => c[i][j] }); } };
  const 根 = { getFoldersByName: 名 => { const a = 枝.filter(x => x.名 === 名); let i = 0; return { hasNext: () => i < a.length, next: () => a[i++] }; }, createFolder: 名 => { const f = { 名 }; 枝.push(f); return f; } };
  const c = vm.createContext({ JSON, Math, String, Array, Object, PropertiesService: {}, honkanText_: (s, n) => String(s == null ? '' : s).trim().slice(0, n), honkanSub_: (p, 名) => { const it = p.getFoldersByName(名); return it.hasNext() ? it.next() : p.createFolder(名); },
    DocumentApp: { create: 名 => { const id = 'doc' + (++n); 物[id] = { 名, 棚: '根', 捨: false }; return { getId: () => id, getBody: () => Body, saveAndClose() { 物[id].閉 = true; } }; }, ParagraphHeading: { NORMAL: 'N', HEADING1: 'H1', HEADING2: 'H2', HEADING3: 'H3', HEADING4: 'H4' }, GlyphType: { NUMBER: '1', BULLET: '•' }, ElementType: { PARAGRAPH: 'PARAGRAPH' } },
    DriveApp: { getRootFolder: () => 根, getFileById: id => ({ moveTo: f => { 物[id].棚 = f.名; }, setTrashed: b => { 物[id].捨 = b; } }) } });
  vm.runInContext(源, c); return { c, 物, 枝, 体: () => 体, 呼ぶ: d => JSON.parse(JSON.stringify(vm.runInContext('hibiDocument_', c)(d))) };
}
const 紙 = '# 北海道 **1泊2日**\n\n> 調べずに書いた下書きです。\n\n## 1日目\n\n1. 羽田\n   - 切符\n2. 札幌 [地図](https://example.com/a)\n\nあいだ\n\n1. もう一度\n\n- 上着\n- [ ] 傘\n\n| 時 | こと |\n|---|---|\n| 9:00 | 集まる |\n\n---\n\nおわり\n', 段 = 書.段々に(紙, 芯);
let w = 世界(), r = w.呼ぶ({ 題: '北海道1泊2日', 段 }), 体 = w.体(), 名 = 体.map(x => x.型 + (x.頭 || '') + (x.印 || '') + ':' + x.文);
見る('id・住所・名前が返り、「いっしょに書く」の棚に入る', r.id === 'doc1' && r.url === 'https://docs.google.com/document/d/doc1/edit' && w.物.doc1.棚 === 'いっしょに書く' && w.物.doc1.閉, [r, w.物]);
見る('見出し・箇条・番号・引用・線・表の順がそのまま（はじめの空行は無い）', 名.join('|') === 'pH1:北海道 1泊2日|pN:調べずに書いた下書きです。|pH2:1日目|liN1:羽田|liN•:切符|liN1:札幌 地図|pN:あいだ|liN1:もう一度|liN•:上着|liN•:☐ 傘|表:|hr:|pN:おわり', 名);
const li = t => 体.find(x => x.型 === 'li' && x.文 === t); 見る('番号は続き、間に段落があれば1から数え直す・入れ子は深さ1', li('札幌 地図').並 === li('羽田') && !li('もう一度').並 && li('切符').深 === 1, [li('切符').深]);
見る('太字とリンクが字の所だけに付く', JSON.stringify(体[0].太) === '[[4,7,true]]' && li('札幌 地図').先[0][2] === 'https://example.com/a' && li('札幌 地図').先[0][0] === 3 && 体.find(x => x.型 === '表').c[0][0].全太 === true, [体[0].太, li('札幌 地図').先]);
w.呼ぶ({ 題: 'もう1枚', 段 }); 見る('2回目は新しい1枚・棚は1つのまま', Object.keys(w.物).length === 2 && w.枝.length === 1, w.物);
w = 世界(); 見る('中身が無い時は何も作らない', w.呼ぶ({ 題: 'x', 段: [] }).無 === true && !Object.keys(w.物).length); w = 世界(true); r = w.呼ぶ({ 題: 'x', 段 }); 見る('途中で止まったら、わけを返して 書きかけだけ片づける', r.無 && /こわれた/.test(r.わけ) && w.物.doc1.捨, r);
{ // 表・スライド: Google の形に変えて置いてもらう頼みの形
  const 送 = [], 作 = (番, 返型) => vm.createContext({ JSON, Math, String, Array, Object, honkanText_: (s, n) => String(s == null ? '' : s).trim().slice(0, n), honkanSub_: () => ({ getId: () => 'TANA' }), ScriptApp: { getOAuthToken: () => 'x' }, DriveApp: { getRootFolder: () => ({}) }, Utilities: { getUuid: () => 'a-b', newBlob: s => ({ getBytes: () => [...Buffer.from(s)] }), base64Decode: s => [...Buffer.from(s, 'base64')] }, UrlFetchApp: { fetch: (u, o) => { 送.push([u, o]); return { getResponseCode: () => 番, getContentText: () => JSON.stringify({ id: 'GID1234567890', mimeType: 返型 }) }; } } });
  for (const [種, 組む, 型, 所] of [['表', 'xlsx', 'spreadsheet', 'spreadsheets'], ['スライド', 'pptx', 'presentation', 'presentation']]) {
    const c = 作(200, 'application/vnd.google-apps.' + 型); vm.runInContext(源, c); const 中 = 書[組む](段), b64 = Buffer.from(中).toString('base64'), r = vm.runInContext('hibiHyouSlide_', c)({ 題: '冬の旅', 種, b64 }), 体 = Buffer.from(送[送.length - 1][1].payload), 頭 = 体.toString('latin1');
    見る(種 + ': 新しい1つを「いっしょに書く」の棚に・住所が返る・中身はそのまま', r.url === 'https://docs.google.com/' + 所 + '/d/GID1234567890/edit' && JSON.parse(体.toString('utf8').split('\r\n')[3]).mimeType === 'application/vnd.google-apps.' + 型 && JSON.parse(体.toString('utf8').split('\r\n')[3]).parents[0] === 'TANA' && 体.includes(Buffer.from(中)) && /^https:\/\/www\.googleapis\.com\/upload\/drive\/v3\/files\?/.test(送[送.length - 1][0]), r);
    const c2 = 作(200, 'application/zip'); vm.runInContext(源, c2); 見る(種 + ': 形が変わっていなければ できたと言わない', vm.runInContext('hibiHyouSlide_', c2)({ 題: 'x', 種, b64 }).無 === true); const 前 = 送.length; 見る(種 + ': ちがう中身・知らない種は 送らない', vm.runInContext('hibiHyouSlide_', c)({ 題: 'x', 種, b64: 'AAAA' }).無 && vm.runInContext('hibiHyouSlide_', c)({ 題: 'x', 種: '絵', b64 }).無 && 送.length === 前);
  }
}
見る('共有に触る言葉が無い', !/setSharing|addEditor|addViewer|ANYONE/.test(源));
console.log(失 ? '❌ ' + 失 + ' 件' : '✅ 全部通った'); process.exit(失 ? 1 : 0);
