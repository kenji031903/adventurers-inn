// 動画を服にする の道具と手順を 版2 に替える（12-23 セツナ作）。  node 直しの束_動画を服にする2_1223/入れる.js [本番]
//   本番 を付けないと 空回し（何も書かない）。替えるのは スクリプト/動画と絵/ の2つだけ。切り抜きのAI は 前に入れたものをそのまま使う（何も取ってこない）
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto'), { spawnSync } = require('child_process');
const 束 = __dirname, 根 = path.resolve(束, '..'), 本番 = process.argv.includes('本番'), 先 = path.join(根, 'スクリプト', '動画と絵');
const 前の印 = {"動画を服にする.py": "63b7c7d50d912fa001dffbbb546a2c7c16a575ecb89560cf105819351c9977d8", "動画を服にする.md": "8c7dbec36f21553f40cc16966283f780051052e57dcf23e740603b6ce8939a13"};
const 要る = ['入れる.js', '読んで.md', '動画を服にする.py', '動画を服にする.md'], 止 = [], 出 = [], 替える = [];
const 今ある = fs.readdirSync(束).filter((n) => n !== 'desktop.ini' && n !== '__pycache__').map((n) => n.normalize('NFC'));
for (const n of 要る) if (!今ある.includes(n) || !fs.statSync(path.join(束, n)).size) 止.push('足りない・空: ' + n);
for (const n of 今ある) if (!要る.includes(n)) 止.push('知らない名前: ' + n);
if (/ \(\d+\)$/.test(path.basename(束))) 止.push('束の名前に番号が付いている: ' + path.basename(束));
const 字 = (p) => fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n'), 印 = (p) => crypto.createHash('sha256').update(字(p)).digest('hex');
if (!止.length) for (const n of 要る.slice(2)) {
  const p = path.join(先, n);
  if (!fs.existsSync(p)) 止.push('前の版が無い: スクリプト/動画と絵/' + n);
  else if (字(p) === 字(path.join(束, n))) 出.push('もう版2: ' + n);
  else if (印(p) === 前の印[n]) { 出.push('替える: スクリプト/動画と絵/' + n); 替える.push(n); }
  else 止.push('前に渡した版と中身がちがう（だれかが直した？）: ' + n);
}
console.log((本番 && !止.length ? '【本番】' : '【空回し・何も書いていない】') + '\n' + 出.join('\n') + (止.length ? '\n\n止めたもの（何も替えていない。Drive の同期の途中なら、少し待ってもう一度）:\n' + 止.join('\n') + '\nこの文をそのままセツナに知らせて。' : ''));
if (!本番 || 止.length) process.exit(止.length ? 2 : 0);
const 土台 = require(path.join(根, '土台', '土台.js')), 控え = {}; for (const n of 替える) { 控え[n] = fs.readFileSync(path.join(先, n)); fs.copyFileSync(path.join(束, n), path.join(先, n)); }
let 番 = -1;
for (const py of [['python'], ['py', '-3'], ['python3']]) {
  const r = spawnSync(py[0], [...py.slice(1), '-X', 'utf8', path.join(先, '動画を服にする.py'), '点検'], { encoding: 'utf8', timeout: 300e3, env: { ...process.env, PYTHONIOENCODING: 'utf-8' } }); if (r.error && r.error.code === 'ENOENT') continue;
  番 = r.status; console.log('\n点検:\n' + (String(r.stdout || '') + String(r.stderr || '')).trim().slice(-2500)); break;
}
if (番 !== 0) { // だめな時は、前の版に戻す
  for (const n of 替える) fs.writeFileSync(path.join(先, n), 控え[n]);
  土台.書く('作業', '動画を服にする 版2: 点検が通らなかったので、前の版に戻した', { 状態: '途中' });
  console.log('\n※ 前の版に戻した。上の文をそのままセツナに知らせて。この束は残す。'); process.exit(1); }
土台.書く('作業', '動画を服にする の道具と手順を 版2 に替えた（ふちの白い線・黒いぎざぎざ・消えた白い手）', { 状態: '済み' });
try { 土台.ゴミ箱へ(path.relative(根, 束)); console.log('\nこの束はゴミ箱へ移した'); } catch (e) { console.log('\nこの束をゴミ箱へ移せなかった: ' + e.message); }
console.log('終わり。次の【動画を服にする】の手紙から、版2 で切り抜く。');
