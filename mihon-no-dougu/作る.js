// 見本の棚を作る（12-27 けんじ「宿の機能を追加したりするたびにそっちにも反映させる作りにはできる？」「重複しないように作る方法」「実物の画面の方がやっぱりいい」）
//  宿の塊を そのまま使って、見せるための「見本の宿」と「できることの一覧」を作る。似せた画面を 別に書かない
//  ・元は 宿のコード（chat-koe/）と 札（札/名前.js = 1つの働きの 名前・ひとこと・触り方・作り物の中身）だけ。出来た物は chat-koe/tana/ で、置き場には入れない（組み立てのたびに 作り直す）
//  ・入れるのは 札のある塊と、それが借りる塊だけ。覚え書き・宿の住所・門の道は 機械が落とす。残っていたら その働きは 並べない（止）
//  ・AI は使わない。1〜2秒。ここで転んでも 宿は出る（棚が 前の形のままになるだけ）
//    node mihon-no-dougu/作る.js            … 作って、数と 止まった物を言う
//    const { 作る } = require('./作る.js'); 作る({ 書く: false })
const fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto'), { JS, CSS, 決まりに切る } = require('./けずる.js');
const 根 = path.join(__dirname, '..'), 宿 = path.join(根, 'chat-koe'), 読む = f => fs.readFileSync(f, 'utf8');
const 棚の名 = 'tana', いつも = ['部品', '着せ替え', '窓の枠'], 芯の紙 = ['元栓.js', '配線.js', '土台.js'];
const 印 = (b, n) => crypto.createHash('sha1').update(b).digest('hex').slice(0, n || 10), 紙の名 = 名 => 'b-' + 印(名, 8) + '.js';
const git印 = b => crypto.createHash('sha1').update('blob ' + b.length + '\0').update(b).digest('hex');

// ---------- 外に出す字の決まり（どの紙も ここを通る）
const 言いかえ = [['冒険者の宿', 'うちの宿'], ['けんじ', 'あなた'], ['ケンジ', 'あなた'], ['あーちゃん', '家族'], ['秘密', '奥']];
const 落とす = [[/https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec/g, ''], [/https:\/\/[\w.-]+\.workers\.dev[^'"`\s)]*/g, ''], [/https:\/\/[\w-]+\.github\.io[^'"`\s)]*/g, ''], [/(['"`])\/_[a-z]+(?=[?'"`\/])/g, '$1/x']];
// 宿の中では要るが、見本では行き先にならない所
落とす.push([/（(?:GitHub|Cloudflare)）/g, ''], [/(?:www\.|m\.)youtube\.com/g, 'x']);
const だめな字 = [['住所や鍵', /script\.google|AKfyc|workers\.dev|github\.io|github\.com|claude\.ai|cloudflareaccess|yado-[a-z0-9]{6}|sk-[a-z0-9]{8}|AIza|github_pat|[\w.+-]+@[\w-]+\.(?:com|net|jp)\b/i], ['門の道', /['"`]\/_[a-z]/], ['人の名', /けんじ|ケンジ|kenji|あーちゃん/i], ['見せない部屋', /秘密の|ふたりの部屋|二人の部屋/], ['覚え書き', /\/\/ *(?:版|v)?\d|12-\d\d /]];
function 通す(文) { let t = 文; for (const [a, b] of 言いかえ) t = t.split(a).join(b); for (const [a, b] of 落とす) t = t.replace(a, b); return t; }
function 見はる(名, 文) { const 出 = []; 文 = 文.replace(/[A-Za-z0-9+\/=]{120,}/g, '…'); /* 絵の中身の字は 見ない */ for (const [何, 形] of だめな字) { const m = 形.exec(文); if (m) 出.push(名 + ': ' + 何 + '「' + 文.slice(Math.max(0, m.index - 24), m.index + m[0].length + 24).replace(/\s+/g, ' ') + '」'); } return 出; }

// ---------- 札
function 札を読む() {
  const 出 = []; for (const f of fs.readdirSync(path.join(__dirname, '札')).filter(x => x.endsWith('.js')).sort()) { const 文 = 読む(path.join(__dirname, '札', f)), 箱 = { 見本の札: (札, 中身) => 出.push({ ...札, 紙: f, 文, 中身 }) }; vm.runInNewContext(文, 箱, { filename: f }); }
  for (const x of 出) for (const k of ['塊', '道', '名', 'ひとこと', '触り方']) if (!x[k]) throw new Error('札 ' + x.紙 + ' に ' + k + ' が無い'); return 出.sort((a, b) => (a.順 || 99) - (b.順 || 99));
}
function 作る(o) {
  o = o || {}; const 始 = Date.now(), 止 = [], 物 = {}; // 物 = { 道: Buffer }
  const 載せない = JSON.parse(読む(path.join(__dirname, '載せない.json'))), 頁 = 読む(path.join(宿, 'index.html')), 並 = JSON.parse(/var 読む = (\[[^\]]*\])/.exec(頁)[1]);
  const 箱 = {}; 箱.window = 箱; vm.runInNewContext(読む(path.join(宿, '配線.js')) + '\n;window.配線の台帳 = 配線の台帳;', 箱); const 台 = 箱.配線の台帳;
  // どの塊が どの紙にいるか（後で読む塊も）
  const 居 = {}, 元の文 = {}; for (const f of fs.readdirSync(path.join(宿, '塊')).filter(x => x.endsWith('.js'))) { const t = 元の文['塊/' + f] = 読む(path.join(宿, '塊', f)); for (const m of t.matchAll(/塊を登録\(\{\s*名前:\s*'([^']+)'/g)) 居[m[1]] = '塊/' + f; }
  const 預 = {}; for (const n of Object.keys(台.塊)) if (台.塊[n].預ける) 預[台.塊[n].預ける] = n;
  const 帳面の塊 = [...読む(path.join(宿, '帳面.js')).matchAll(/'([^':]+): v\d+'/g)].map(m => m[1]);
  // 札のある物だけ。固定で載せない塊に札があれば止める
  let 札々 = 札を読む(); 札々 = 札々.filter(x => { const w = 載せない.固定[x.塊] ? '見せない塊に札がある' : !居[x.塊] || !台.塊[x.塊] ? '塊が見つからない' : ''; if (w) 止.push({ 道: x.道, わけ: x.塊 + ': ' + w }); return !w; });
  // 借りる塊をたどる（道具 → 預ける塊）。後で読む部品（塊/○○.js の字）も
  const 要る = 名 => { const 済 = new Set(), 足 = n => { if (!n || 済.has(n) || n === '見本の宿' || 載せない.固定[n]) return; if (!台.塊[n] || !居[n]) return; 済.add(n); for (const d of 台.塊[n].道具 || []) 足(預[d]); }; いつも.forEach(足); 足(名); return 済; };
  const 全 = new Set(); for (const x of 札々) { x.塊々 = 要る(x.塊); (x.一緒 || []).forEach(n => 要る(n).forEach(y => x.塊々.add(y))); x.塊々.forEach(n => 全.add(n)); }
  // ---- 塊の紙
  const 後で = 文 => [...文.matchAll(/['"]塊\/([^'"\/]+\.js)['"]/g)].map(m => '塊/' + m[1]).concat([...文.matchAll(/window\.([^\s.()=;,&|?!]+)\.作る\(/g)].map(m => '塊/' + m[1] + '.js')).filter(f => 元の文[f]); // 名だけで借りる部品（window.ボタンの列.作る）も
  const 紙の印 = {}, 紙を足す = f => { if (紙の印[f] != null) return 紙の印[f]; 紙の印[f] = ''; const t = 通す(JS(元の文[f])), 悪 = 見はる(f, t); 紙の印[f] = 悪.join('／'); 後で(元の文[f]).forEach(紙を足す); 物['mihon/ie/' + 紙の名(f)] = Buffer.from(t); return 紙の印[f]; };
  for (const x of 札々) { x.紙々 = new Set(); const 足 = f => { if (x.紙々.has(f)) return; x.紙々.add(f); 紙を足す(f); 後で(元の文[f]).forEach(足); }; x.塊々.forEach(n => 足(居[n])); }
  // ---- 芯: 配線は 使う分だけの表に作り直す（ほかの塊の役目や 道の名を 外に出さない）
  const 使う道 = {}, 役無し = {}; const 字ぜんぶ = [...全].map(n => 元の文[居[n]]).join('\n') + 読む(path.join(宿, '土台.js'));
  for (const n of [...全, '見本の宿']) { const t = 台.塊[n]; 役無し[n] = { ...t, 役: '' }; }
  for (const k of Object.keys(台.宿の道)) if (Object.values(役無し).some(t => (t.道 || []).includes(k)) || new RegExp("道\\.呼ぶ\\('" + k + "'|宿の道\\." + k + '\\b').test(字ぜんぶ)) 使う道[k] = 台.宿の道[k];
  const 使う頼み = {}; for (const k of Object.keys(台.預ける頼み)) if (Object.values(役無し).some(t => (t.頼み || []).includes(k))) 使う頼み[k] = 台.預ける頼み[k];
  const 合図 = {}; for (const k of Object.keys(台.合図)) if (new RegExp(k).test(字ぜんぶ)) 合図[k] = '';
  const 芯 = '(function(){var w=window;\n' + 読む(path.join(__dirname, '型/入れ物.js')) + '\n})();\n';
  const 配線の字 = 'var 配線の台帳 = ' + JSON.stringify({ 版: 台.版, 宿の道: 使う道, 預ける頼み: 使う頼み, 合図, 塊: 役無し }) + ';\n';
  // 土台のすぐ後に並ぶ紙（録音・後読み など、土台が使う 骨組みの部品）も 一緒に
  let 芯の字 = [JS(芯), JS(読む(path.join(宿, '元栓.js'))), 配線の字, JS(読む(path.join(宿, '土台.js')))].concat(並.slice(並.indexOf('土台.js') + 1, 並.indexOf('受け口.js')).map(f => JS(読む(path.join(宿, f))))).map(通す).join('');
  芯の字 = 芯の字.replace(/;?\s*$/, ';\n') + 通す(JS(読む(path.join(__dirname, '型/口.js'))));
  物['mihon/ie/ie.js'] = Buffer.from(芯の字); const 芯の悪 = 見はる('芯', 芯の字);
  // ---- 見た目: 使う塊の頭の字（sd- など）の決まりだけ残す
  const 見える字 = 芯の字 + [...new Set([].concat(...札々.map(x => [...x.紙々])))].map(f => 物['mihon/ie/' + 紙の名(f)]).join('\n'), 頭字 = new Map(), ある = c => { const h = /^([^-]+-)/.exec(c); const k = h ? h[1] : c; if (!頭字.has(k)) 頭字.set(k, 見える字.includes(k)); return 頭字.get(k); };
  const 絵の要る = new Set(), しぼる = 文 => 決まりに切る(文).map(r => { if (r.体 == null || /^@(font-face|keyframes|-webkit-keyframes|property)/.test(r.頭)) return r.全; if (/^@/.test(r.頭)) { const 中 = しぼる(r.体); return 中.trim() ? r.頭 + '{' + 中 + '}' : ''; } const 選 = r.頭.split(/,(?![^(\[]*[)\]])/).filter(s => (s.match(/\.[^\s.:#>+~\[\](),{]+/g) || []).every(c => ある(c.slice(1)))); return 選.length ? 選.join(',') + '{' + r.体 + '}' : ''; }).filter(Boolean).join('\n');
  const 形 = f => { let t = 通す(しぼる(CSS(読む(path.join(宿, f))))); return t.replace(/url\(\s*["']?(絵\/[^"')]+)["']?\s*\)/g, (m, p) => { 絵の要る.add(p); return 'url("' + 絵の名(p) + '")'; }); }, 絵の名 = p => 'e-' + 印(p, 8) + path.extname(p);
  物['mihon/ie/ie.css'] = Buffer.from(形('骨組み.css')); 物['mihon/ie/kazari.css'] = Buffer.from(形('飾り.css')); for (const c of ['ie.css', 'kazari.css']) 芯の悪.push(...見はる(c, String(物['mihon/ie/' + c])));
  for (const p of 絵の要る) if (fs.existsSync(path.join(宿, p))) 物['mihon/ie/' + 絵の名(p)] = fs.readFileSync(path.join(宿, p));
  if (芯の悪.length) throw new Error('芯に 外へ出せない字: ' + 芯の悪.join('／'));
  // ---- 札ごとの紙（作り物の中身と 絵）と、読む順
  const 機能 = []; for (const x of 札々) {
    const 絵 = {}; for (const f of x.絵 || []) 絵[f] = fs.readFileSync(path.join(__dirname, '絵', f)).toString('base64');
    const 中 = 通す(JS(x.文)) + (x.絵 ? '見本の絵 = ' + JSON.stringify(絵) + ';\n' : ''), 紙々 = [...x.紙々].filter(f => 並.includes(f)).sort((a, b) => 並.indexOf(a) - 並.indexOf(b)), 悪 = [...x.紙々].map(f => 紙の印[f]).filter(Boolean).concat(見はる('札 ' + x.名, 中));
    if (悪.length) { 止.push({ 道: x.道, わけ: 悪.join('／').slice(0, 300) }); continue; }
    const 名札 = 'm-' + x.道 + '.js'; 物['mihon/ie/' + 名札] = Buffer.from(中);
    const 帳 = [...x.塊々].filter(n => 紙々.includes(居[n])).sort((a, b) => 帳面の塊.indexOf(a) - 帳面の塊.indexOf(b));
    機能.push({ 道: x.道, 名: x.名, ひとこと: x.ひとこと, 触り方: x.触り方, 組: x.組 || '', 窓: x.窓 || x.塊, 隠す: x.隠す || undefined, 塊: 帳, 読む: 紙々.map(紙の名).concat(名札), 物: [...x.紙々].map(f => 'mihon/ie/' + 紙の名(f)).concat('mihon/ie/' + 名札) });
  }
  // ---- 入口（見本1つを開く頁）と 一覧
  const 版々 = {}; for (const f of new Set([].concat(...機能.map(m => m.塊.map(n => 居[n]))))) for (const m of 元の文[f].matchAll(/塊を登録\(\{\s*名前:\s*'([^']+)',\s*版:\s*'(v\d+)'/g)) 版々[m[1]] = m[2];
  const 名の表 = {}; for (const f of Object.keys(紙の印)) if (!並.includes(f)) 名の表[f] = 紙の名(f); 名の表['飾り.css'] = 'kazari.css';
  const 入口 = 読む(path.join(__dirname, '型/入口.html')).replace('/*名の表*/', () => JSON.stringify(名の表)).replace('/*版々*/', () => JSON.stringify(版々)); 物['mihon/ie/index.html'] = Buffer.from(入口);
  物['kinou/index.html'] = Buffer.from(読む(path.join(__dirname, '型/一覧.html'))); 物['kinou/kinou.js'] = Buffer.from(JS(読む(path.join(__dirname, '型/一覧.js'))));
  const 表 = 機能.map(m => ({ 道: m.道, 名: m.名, ひとこと: m.ひとこと, 触り方: m.触り方, 組: m.組, 窓: m.窓, 隠す: m.隠す, 塊: m.塊, 読む: m.読む }));
  物['kinou/hyou.js'] = Buffer.from('機能の表=' + JSON.stringify(表) + ';\n');
  for (const k of ['mihon/ie/index.html', 'kinou/index.html', 'kinou/kinou.js', 'kinou/hyou.js']) { const 悪 = 見はる(k, String(物[k])); if (悪.length) throw new Error(悪.join('／')); }
  const 芯の物 = Object.keys(物).filter(k => !/\/(?:b|m)-/.test(k)), 使 = new Set(芯の物.concat(...機能.map(m => m.物))); for (const k of Object.keys(物)) if (!使.has(k)) delete 物[k];
  const まだ = 帳面の塊.filter(n => 台.塊[n] && 台.塊[n].窓 && !(n in 載せない.固定) && !(n in 載せない.まだ) && !札々.some(x => x.塊 === n));
  const 目 = { 型: 1, 芯: 芯の物, 機能: 機能, 止, まだ, 印: Object.fromEntries(Object.keys(物).map(k => [k, git印(物[k])])) };
  const 大 = Object.values(物).reduce((s, b) => s + b.length, 0);
  if (o.書く !== false) { const 先 = o.先 || path.join(宿, 棚の名); fs.rmSync(先, { recursive: true, force: true }); for (const k of Object.keys(物)) { const p = path.join(先, k); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, 物[k]); } fs.writeFileSync(path.join(先, '目録.json'), JSON.stringify(目)); }
  return { 目, 物, 大, ms: Date.now() - 始 };
}
module.exports = { 作る, 見はる, 通す };
if (require.main === module) { const r = 作る({ 先: process.argv[2] }); console.log('見本の棚: ' + r.目.機能.map(m => m.名).join('・') + '（' + r.目.機能.length + 'こ・紙 ' + Object.keys(r.物).length + '枚・' + Math.round(r.大 / 1024) + 'KB・' + r.ms + 'ms）'); r.目.止.forEach(x => console.log('✋ 並べない: ' + x.道 + ' … ' + x.わけ)); if (r.目.まだ.length) console.log('札も 載せない印も無い: ' + r.目.まだ.join('・')); }
