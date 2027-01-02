// 出す前の確かめ（12-23 けんじの宿が、ぶつかりの印の残った帳面で開かなくなった）。
// wrangler.jsonc の build から、Cloudflare が宿を出す直前に毎回走る。だれが main に入れても ここを通り、1つでもだめなら出さない（前の版が出たまま残る）。
// 手もとでも: node dasu-mae.js
const fs = require('fs'), path = require('path'), vm = require('vm'), 根 = __dirname, 宿 = path.join(根, 'chat-koe'), だめ = [];
const 読む = f => fs.readFileSync(f, 'utf8');
(function 歩く(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name), 名 = path.relative(根, p);
    if (e.isDirectory()) { if (!/^(node_modules|\.git|\.wrangler|komado-app|koe-no-mado|絵)$/.test(e.name)) 歩く(p); continue; }
    if (!/\.(js|mjs|css|html|json|jsonc|webmanifest)$/.test(e.name)) continue;
    const 文 = 読む(p); if (/^(<{7} |>{7} )/m.test(文)) だめ.push(名 + ': ぶつかりの印が残っている');
    if (p.startsWith(宿 + path.sep) && e.name.endsWith('.js')) { try { new vm.Script(文.replace(/^#!.*/, ''), { filename: 名 }); } catch (x) { if (!/import|export|await/.test(String(x.message))) だめ.push(名 + ': 書きまちがい ' + x.message); } }
    if (e.name.endsWith('.json')) { try { JSON.parse(文); } catch (x) { if (p.startsWith(宿)) だめ.push(名 + ': JSON が読めない'); } }
  }
})(根);
try { // 帳面・読む物・版の番号がそろっているか
  const 頁 = 読む(path.join(宿, 'index.html')), 読 = JSON.parse(/var 読む = (\[[^\]]*\])/.exec(頁)[1]), 版 = /この版 = '([^']+)'/.exec(頁)[1], 帳 = 読む(path.join(宿, '帳面.js')), 表 = {};
  for (const m of 帳.matchAll(/'([^':]+): (v\d+)'/g)) 表[m[1]] = m[2];
  if (JSON.parse(読む(path.join(宿, '版.json'))).版 !== 版) だめ.push('版.json と index.html の版がちがう');
  for (const f of 読) {
    const p = path.join(宿, f); if (!fs.existsSync(p)) { だめ.push('index.html が読む ' + f + ' が無い'); continue; }
    for (const m of 読む(p).matchAll(/塊を登録\(\s*\{\s*名前: *['"]([^'"]+)['"],\s*版: *['"](v\d+)['"]/g)) if (表[m[1]] !== m[2]) だめ.push('帳面: ' + m[1] + ' は ' + m[2] + '（帳面には ' + (表[m[1]] || '無い') + '）');
  }
} catch (x) { だめ.push('index.html・帳面を読めない: ' + x.message); }
// 指の動きを 自分で書いた新しい画面は出さない（01-02）。部品・塊/手ざわり.js を使えば 手ざわりは始めから付く。使い方は honegumi の 部屋/宿/塊/手ざわり.md
//   下の表 = この決まりより前からある物（増やさない）。一覧を流すだけ・つかむ物は 手ざわり.付ける('急に固まらない', 要) のように書く
try {
  const 前から = 'キーボード マスコット ミストの伝説 仕事道具 作業場の指 入力欄 動画_中 参考の絵 困りごと帳_中 宿の広間 帽子の会議 手ざわり 指の払い 星降りの陣 本の紙 株の見張り 泡 漫画の編集 石ころ 秘密の部屋 窓の枠 立体の部屋 紙の手 紙めくり 絵に乗せる 絵の手 絵日記 質問箱 部品'.split(' ');
  for (const n of fs.readdirSync(path.join(宿, '塊')).filter(n => n.endsWith('.js') && !前から.includes(n.slice(0, -3)))) { const 文 = 読む(path.join(宿, '塊', n)).replace(/^\s*\/\/.*$/gm, ''); if (/pointermove|touchmove/.test(文) && !/手ざわり\./.test(文)) だめ.push('塊/' + n + ': 指の動きを自分で書いている。塊/手ざわり.js の 手ざわり.付ける(名, 要) を使ってね'); }
} catch (x) { だめ.push('指の動きを見られない: ' + x.message); }
try { // 骨組みの棚から機械が写した部品（chat-koe/部品表.json）を、宿の側で手で直していないか。直すと 次に新しくした時に消えるため
  const 表 = JSON.parse(読む(path.join(宿, '部品表.json'))).部品;
  for (const n of Object.keys(表)) { const x = 表[n], p = path.join(根, x.先); if (x.離れ) continue; if (!fs.existsSync(p)) だめ.push('部品 ' + n + ' のファイルが無い: ' + x.先); else if (require('crypto').createHash('sha1').update(読む(p).replace(/\r\n/g, '\n')).digest('hex').slice(0, 10) !== x.印) だめ.push('部品 ' + n + '（' + x.先 + '）は 機械が写した物。ここでなく 骨組みの棚（tana/' + n + '.js）を直して、骨組みで node dasu.js 取りこむ 宿。急ぎで ここだけ直すなら、部品表.json の ' + n + ' に "離れ": "わけ" を足す'); }
} catch (x) { だめ.push('部品表.json を読めない: ' + x.message); }
try { だめ.push(...require('./narabe.js').見る()); } catch (x) { だめ.push('新と前（narabe.js）を見られない: ' + x.message); }
if (だめ.length) { console.error('❌ 出さない\n' + だめ.join('\n')); process.exit(1); }
// 部品の印（12-23 夜 けんじ「重さと速さ」）: 部品ごとの中身の印を index.html の 印の表 に書きこむ。変わっていない部品は 端末の写しがそのまま使われる（前は版が上がるたびに全部読み直していた）。
//   書くのは Cloudflare の組み立ての中だけ（WORKERS_CI）。手もとや main には書かない: 古い印が残ると、直したのに前の部品が使われてしまうため。試す時は 写しの置き場で KUMITATE=1
{
  const 頁の道 = path.join(宿, 'index.html'), 頁 = 読む(頁の道), 所 = '{/*部品の印*/}', 形 = /(var 印の表 = )\{[^\n]*\}(;\n)/, 組 = process.env.WORKERS_CI === '1' || process.env.KUMITATE === '1';
  if (!形.test(頁) || (!組 && 頁.split(所).length !== 2)) { console.error('❌ 出さない\nindex.html に 部品の印 を書く所（' + 所 + '）が1つない。印の入った index.html を main に入れていないか見てね'); process.exit(1); }
  if (組) {
    const 表 = {};
    for (const [d, 頭] of [[宿, ''], [path.join(宿, '塊'), '塊/'], [path.join(宿, '前'), '前/']]) if (fs.existsSync(d)) for (const n of fs.readdirSync(d).sort()) if (/\.(js|css)$/.test(n) && n !== 'sw.js') 表[頭 + n] = require('crypto').createHash('sha1').update(fs.readFileSync(path.join(d, n))).digest('hex').slice(0, 10);
    fs.writeFileSync(頁の道, 頁.replace(形, (_, a, b) => a + JSON.stringify(表) + b));
    console.log('部品の印 ' + Object.keys(表).length + 'こ');
  }
}
// 見本の棚（12-27）: 宿の塊から、外に見せる見本と できることの一覧を作る（1秒もかからない・AI なし）。転んでも 宿は出す。書くのは Cloudflare の組み立ての中だけ、手もとでは 作れるかを見るだけ
try {
  const r = require('./mihon-no-dougu/作る.js').作る({ 書く: process.env.WORKERS_CI === '1' || process.env.KUMITATE === '1' });
  console.log('見本の棚 ' + r.目.機能.length + 'こ' + (r.目.止.length ? '\n⚠ 見本に並べない物: ' + r.目.止.map(x => x.道 + '（' + x.わけ + '）').join('、') : '') + (r.目.まだ.length ? '\n🧩 新しい窓に 札が無い: ' + r.目.まだ.join('・') + '（mihon-no-dougu/読んでね.md。載せない物は 載せない.json に1行）' : ''));
} catch (x) { console.log('⚠ 見本の棚は 作れなかった（宿は このまま出せる）: ' + String(x && x.message || x).slice(0, 400)); }
console.log('✅ 出してよい');
