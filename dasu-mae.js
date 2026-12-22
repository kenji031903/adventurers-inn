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
    for (const m of 読む(p).matchAll(/塊を登録\(\{ *名前: *'([^']+)', *版: *'(v\d+)'/g)) if (表[m[1]] !== m[2]) だめ.push('帳面: ' + m[1] + ' は ' + m[2] + '（帳面には ' + (表[m[1]] || '無い') + '）');
  }
} catch (x) { だめ.push('index.html・帳面を読めない: ' + x.message); }
if (だめ.length) { console.error('❌ 出さない\n' + だめ.join('\n')); process.exit(1); }
console.log('✅ 出してよい');
