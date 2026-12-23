// 動画を服にする の道具と手順を入れる（12-23 セツナ作）。  node 直しの束_動画を服にする_1223/入れる.js [本番]
//   本番 を付けないと 空回し（何も書かない）。足すのは スクリプト/動画と絵/ の2つと、切り抜きのAI 1つ（224MB・1回だけ）。今あるものは変えない
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), { spawnSync } = require('child_process');
const 束 = __dirname, 根 = path.resolve(束, '..'), 本番 = process.argv.includes('本番'), 先 = path.join(根, 'スクリプト', '動画と絵');
const 要る = ['入れる.js', '読んで.md', '動画を服にする.py', '動画を服にする.md'], 止 = [], 出 = [], 足す = [];
const 今ある = fs.readdirSync(束).filter((n) => n !== 'desktop.ini' && n !== '__pycache__').map((n) => n.normalize('NFC'));
for (const n of 要る) if (!今ある.includes(n) || !fs.statSync(path.join(束, n)).size) 止.push('足りない・空: ' + n);
for (const n of 今ある) if (!要る.includes(n)) 止.push('知らない名前: ' + n);
if (/ \(\d+\)$/.test(path.basename(束))) 止.push('束の名前に番号が付いている: ' + path.basename(束));
if (!fs.existsSync(path.join(先, '透明な動画にする.py'))) 止.push('置き場所がちがう（透明な動画にする.py が無い）: ' + 先);
const 字 = (p) => fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n');
if (!止.length) for (const n of 要る.slice(2)) { const p = path.join(先, n); if (!fs.existsSync(p)) { 出.push('足す: スクリプト/動画と絵/' + n); 足す.push(n); } else if (字(p) === 字(path.join(束, n))) 出.push('もう入っている: ' + n); else 止.push('同じ名前で中身のちがうものがある: ' + n); }
console.log((本番 && !止.length ? '【本番】' : '【空回し・何も書いていない】') + '\n' + 出.join('\n') + (止.length ? '\n\n止めたもの（何も入れていない。Drive の同期の途中なら、少し待ってもう一度）:\n' + 止.join('\n') + '\nこの文をそのままセツナに知らせて。' : ''));
if (!本番 || 止.length) process.exit(止.length ? 2 : 0);
const 土台 = require(path.join(根, '土台', '土台.js')), AI所 = path.join(os.homedir(), '.rembg', 'models', 'birefnet-general-lite'), AIは前からある = fs.existsSync(AI所); for (const n of 足す) fs.copyFileSync(path.join(束, n), path.join(先, n));
let 番 = -1; for (const する of ['AIを入れる', '点検']) {
  for (const py of [['python'], ['py', '-3'], ['python3']]) {
    const r = spawnSync(py[0], [...py.slice(1), '-X', 'utf8', path.join(先, '動画を服にする.py'), する], { encoding: 'utf8', timeout: 1200e3, env: { ...process.env, PYTHONIOENCODING: 'utf-8' } }); if (r.error && r.error.code === 'ENOENT') continue;
    番 = r.status; console.log('\n' + する + ':\n' + (String(r.stdout || '') + String(r.stderr || '')).trim().slice(-2500)); break;
  }
  if (番 !== 0) break;
}
if (番 !== 0) { // だめな時は、今入れたものだけを元に戻す（前からあったものには触らない）
  for (const n of 足す) fs.rmSync(path.join(先, n), { force: true });
  if (!AIは前からある) fs.rmSync(AI所, { recursive: true, force: true });
  土台.書く('作業', '動画を服にする: 点検で足りないものがあったので、入れたものを戻した', { 状態: '途中' });
  console.log('\n※ 入れたものは元に戻した。足りないものは自分では入れないで、上の文をそのままセツナに知らせて。この束は残す。直ったらもう一度 本番 でよい。'); process.exit(1); }
土台.書く('作業', '動画を服にする の道具と手順を入れた（宿の ✂ から手紙が来る）', { 状態: '済み' });
try { 土台.ゴミ箱へ(path.relative(根, 束)); console.log('\nこの束はゴミ箱へ移した'); } catch (e) { console.log('\nこの束をゴミ箱へ移せなかった: ' + e.message); }
console.log('終わり。宿から【動画を服にする】の手紙が来たら、スクリプト/動画と絵/動画を服にする.md のとおりに。');
