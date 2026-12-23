// 宿の日々の口を組む（2026-12-22 セツナ）
//   本館の源（読むだけ）から、頭.gs の HIBI_道 が要る関数だけを たどって写し、出し先に 日々の口.js と appsscript.json を作る。
//   使い方: node 組む.js <本館の源のフォルダ> <出し先のフォルダ>
//     源のフォルダ = 本館.gs（または 本館.js）と 塊_○○_サーバー.gs が入っている所（下のフォルダも見る）。clasp pull したままでよい
//   ・入れる物は要らない（構文の読み手は node の中の物を借りる）。源には何も書かない。
//   ・本館を直したら、これをもう一度動かして送り直す（同じ働きを2か所で手直ししない）
//   ・足りない名前が1つでもあれば止まる（出し先に何も作らない）
//   ・本館にまだ無い物（株の4社など）は 足す物.js が、読んだ文に足す。源にもう入っていれば何もしない
const fs = require('fs'), path = require('path'), crypto = require('crypto'), { 足す } = require('./足す物.js');
let acorn; try { acorn = require('internal/deps/acorn/acorn/dist/acorn'); } catch (e) {
  if (process.env.HIBI_2) { console.log('✕ node の中の構文の読み手を借りられない。node 18 以上で動かしてね（今 ' + process.version + '）'); process.exit(1); }
  const r = require('child_process').spawnSync(process.execPath, ['--expose-internals', '--no-warnings', __filename].concat(process.argv.slice(2)), { stdio: 'inherit', env: Object.assign({}, process.env, { HIBI_2: '1' }) }); process.exit(r.status == null ? 1 : r.status);
}
const [, , 源, 出] = process.argv; if (!源 || !出) { console.log('使い方: node 組む.js <本館の源のフォルダ> <出し先のフォルダ>'); process.exit(1); }
const 止める = 文 => { console.log('✕ ' + 文 + '\n  何も作っていない'); process.exit(1); };
const 歩く = (n, f, 親) => { if (!n || typeof n !== 'object') return; if (Array.isArray(n)) { n.forEach(x => 歩く(x, f, 親)); return; } if (typeof n.type === 'string') { if (f(n, 親) === false) return; 親 = n; } for (const k in n) if (k !== 'type' && typeof n[k] === 'object') 歩く(n[k], f, 親); };
const 名々 = (p, o = []) => { if (!p) return o; if (p.type === 'Identifier') o.push(p.name); else if (p.type === 'ObjectPattern') p.properties.forEach(x => 名々(x.value || x.argument, o)); else if (p.type === 'ArrayPattern') p.elements.forEach(x => 名々(x, o)); else if (p.type === 'AssignmentPattern') 名々(p.left, o); else if (p.type === 'RestElement') 名々(p.argument, o); return o; };
const 読む木 = (s, 名) => { try { return acorn.parse(s, { ecmaVersion: 'latest', allowHashBang: true }); } catch (e) { 止める(名 + ' を読めない: ' + e.message); } };
// 使っている名前（物の持ち物の名は数えない）
const 使う名 = 木 => { const o = new Set(); 歩く(木, (n, 親) => { if (n.type !== 'Identifier') return; if (親 && 親.type === 'MemberExpression' && 親.property === n && !親.computed) return; if (親 && 親.type === 'Property' && 親.key === n && !親.computed && !親.shorthand) return; o.add(n.name); }); return o; };

// ---- 源を集める（本館と塊のサーバー。元の下書き・写し・試しは見ない）
const 紙 = []; (function 見る(d) { fs.readdirSync(d, { withFileTypes: true }).sort((a, b) => a.name < b.name ? -1 : 1).forEach(x => { const p = path.join(d, x.name); if (x.isDirectory()) { if (!/^(node_modules|\.|写し|古い|控え)/.test(x.name)) 見る(p); } else if (/\.(gs|js|server_js)$/.test(x.name)) 紙.push(p); }); })(源);
const 前物 = new Map(), 重 = new Map(), 足した = []; let 足し先 = 0, 進捗の先 = 0;
紙.forEach(p => {
  let s = fs.readFileSync(p, 'utf8'); try { const a = 足す(s); s = a.文; if (a.当たり) 足し先++; if (a.進捗) 進捗の先++; 足した.push(...a.足した); } catch (e) { 止める(path.basename(p) + ': ' + e.message); }
  if (!/^(function|var|const|let)\s+(honkan|塊_|HONKAN|MORNING|morning|inn)/m.test(s)) return;
  const 木 = 読む木(s, path.basename(p));
  木.body.forEach(n => {
    const ns = n.type === 'FunctionDeclaration' ? [n.id.name] : n.type === 'VariableDeclaration' ? [].concat(...n.declarations.map(d => 名々(d.id))) : []; if (!ns.length) return;
    let 頭 = n.start; const 前 = s.slice(0, n.start), 注 = /(?:^|\n)((?:\/\*\*(?:(?!\*\/)[\s\S])*\*\/|(?:\/\/[^\n]*\n)*\/\/[^\n]*)\n)$/.exec(前.slice(-6000)); if (注) 頭 -= 注[1].length;
    let 尾 = n.end; const 横 = /^[ \t]*;?[ \t]*\/\/[^\n]*/.exec(s.slice(尾)); if (横) 尾 += 横[0].length;
    const 品 = { 紙: path.basename(p), 順: 紙.indexOf(p), 所: n.start, 名: ns, 文: s.slice(頭, 尾), 芯: s.slice(n.start, n.end), 使: 使う名(n) };
    ns.forEach(x => { if (前物.has(x) && 前物.get(x).芯 !== 品.芯) 重.set(x, [前物.get(x).紙, 品.紙]); 前物.set(x, 品); });
  });
});
if (!前物.has('honkanVault_') || !前物.has('honkanPhoneKeyOk_')) 止める('本館の源が見つからない（honkanVault_ がない）: ' + 源);
if (!進捗の先) 止める('進捗の行（honkanProgressRows_）が 源に見つからない（足す物.js の仕分けの足し先がない）');
if (!足し先) 止める('株の見張りの会社の一覧が 源に見つからない（足す物.js の足し先がない）');

// ---- 頭と、差しかえる関数
const 頭文 = fs.readFileSync(path.join(__dirname, '頭.gs'), 'utf8'), 頭木 = 読む木(頭文, '頭.gs'), 差文 = fs.readFileSync(path.join(__dirname, '差しかえ.gs'), 'utf8'), 差木 = 読む木(差文, '差しかえ.gs');
const 道 = new Function(頭文.slice(...(n => [n.start, n.end])(頭木.body.find(n => n.type === 'VariableDeclaration' && n.declarations[0].id.name === 'HIBI_道'))) + ';return HIBI_道')();
const 差名 = new Set(差木.body.filter(n => n.type === 'FunctionDeclaration').map(n => n.id.name));
const 頭名 = new Set([].concat(...頭木.body.map(n => n.type === 'FunctionDeclaration' ? [n.id.name] : n.type === 'VariableDeclaration' ? [].concat(...n.declarations.map(d => 名々(d.id))) : [])));
// 窓口は、道の表にある すること だけ残す（要らない AI や メールの関数を連れて来ないため）
Object.keys(道).forEach(塊 => {
  const 品 = 前物.get('塊_' + 塊 + '_窓口'); if (!品) { if (塊 !== '根幹' && 塊 !== 'セツナの頼み' && 塊 !== 'いっしょに書く' && 塊 !== '外の株' && 塊 !== '書庫に書く' && 塊 !== '書庫の動画') 止める('源に 塊_' + 塊 + '_窓口 がない'); return; }
  const 木 = 読む木(品.芯, 塊); let o = null; 木.body[0].body.body.forEach(n => { if (n.type === 'ReturnStatement' && n.argument && n.argument.type === 'ObjectExpression') o = n.argument; }); if (!o) return; // 個室は 窓口を2つ足し合わせる形なので、そのまま写す
  const 残 = o.properties.filter(p => p.key && Object.prototype.hasOwnProperty.call(道[塊], p.key.name || p.key.value));
  Object.keys(道[塊]).forEach(k => { if (!残.some(p => (p.key.name || p.key.value) === k)) 止める('本館の ' + 塊 + ' に「' + k + '」がない'); });
  品.芯 = 品.芯.slice(0, o.start) + '{\n' + 残.map(p => '    ' + 品.芯.slice(p.start, p.end)).join(',\n') + '\n  }' + 品.芯.slice(o.end); 品.文 = 品.芯; 品.使 = 使う名(読む木(品.芯, 塊));
});
// ---- たどる
const 要 = new Set(), 列 = [...使う名(頭木), ...使う名(差木)];
while (列.length) { const x = 列.pop(), 品 = 前物.get(x); if (!品 || 差名.has(x) || 頭名.has(x) || 要.has(品)) continue; 要.add(品); 品.使.forEach(y => 列.push(y)); }
const 並 = [...要].sort((a, b) => a.順 - b.順 || a.所 - b.所), 源の印 = crypto.createHash('sha256').update(並.map(x => x.芯).join('\n')).digest('hex').slice(0, 12);
const 全 = 頭文 + '\nvar HIBI_元 = ' + JSON.stringify(源の印) + ';\n\n// ================ 差しかえた関数（新しい口だけの決まり）\n' + 差文 + '\n// ================ ここから下は 本館の源の写し（組む.js が作った。手で直さない）\n' + (() => { let 前 = ''; return 並.map(x => { const h = x.紙 !== 前 ? '\n// ---------------- ' + x.紙 + ' から\n' : ''; 前 = x.紙; return h + x.文; }).join('\n'); })() + '\n';
// ---- 確かめ: 決まっていない名前・同じ名の重なり・使ってはいけない物
const 全木 = 読む木(全, '出来た物'), 決 = new Set(); 歩く(全木, n => { if (n.type === 'VariableDeclarator') 名々(n.id).forEach(x => 決.add(x)); if (/Function/.test(n.type)) { if (n.id) 決.add(n.id.name); n.params.forEach(p => 名々(p).forEach(x => 決.add(x))); } if (n.type === 'CatchClause' && n.param) 名々(n.param).forEach(x => 決.add(x)); });
const 知 = new Set('undefined NaN Infinity Object Array String Number Boolean Math Date JSON RegExp Error Map Set Promise parseInt parseFloat isFinite isNaN encodeURIComponent decodeURIComponent encodeURI escape unescape arguments globalThis console Uint8Array Symbol DriveApp DocumentApp CalendarApp Tasks UrlFetchApp ScriptApp PropertiesService CacheService LockService Utilities ContentService Logger Session MimeType'.split(' '));
const 不明 = [...使う名(全木)].filter(x => !決.has(x) && !知.has(x) && !new RegExp('typeof\\s+' + x + '(?![\\wぁ-んァ-ヶ一-龠_])').test(全)); // typeof で確かめてから使う名は、無くてよい
if (不明.length) 止める('決まっていない名前がある: ' + 不明.join('・'));
const 重い = [...重.keys()].filter(x => 並.some(p => p.名.includes(x))); if (重い.length) 止める('同じ名前の関数が2つの紙にあって中身がちがう: ' + 重い.map(x => x + '（' + 重.get(x).join('・') + '）').join('／'));
['GmailApp', 'MailApp', 'honkanClaude_', 'api.anthropic.com'].forEach(x => { if (全.includes(x)) 止める('連れて来てはいけない物が入った: ' + x); });
fs.mkdirSync(出, { recursive: true }); fs.writeFileSync(path.join(出, '日々の口.js'), 全); fs.copyFileSync(path.join(__dirname, 'appsscript.json'), path.join(出, 'appsscript.json'));
const 数 = Object.keys(道).reduce((a, k) => a + Object.keys(道[k]).length, 0);
console.log('○ 組めた: 道 ' + 数 + '本・本館から写した物 ' + 並.length + 'こ・' + Math.round(Buffer.byteLength(全) / 1024) + 'KB・元の印 ' + 源の印);
console.log(足した.length ? '  本館に無いので足した会社: ' + 足した.join('・') : '  足す会社は無い（もう全部 本館の源に入っている）');
