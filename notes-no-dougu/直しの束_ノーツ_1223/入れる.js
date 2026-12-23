// 塊「ノーツ」を AIクエスト4 に入れる（12-23 セツナ作）。  node 直しの束_ノーツ_1223/入れる.js [本番 | 戻す]
//   何も付けないと 空回し（何も書かない。試しだけ動かす）。新しい塊1つと、台帳に blk-ノーツ を足すだけ。前からあるファイルは、台帳のほかは変えない
'use strict';
const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
const 束 = __dirname, 根 = path.resolve(束, '..'), 本番 = process.argv.includes('本番'), 戻す = process.argv.includes('戻す');
const 要る = ['ノーツ.js', '名札.json', '試し.js', '入れる.js', '読んで.md'], 止 = [], 出 = [];
const 今ある = fs.readdirSync(束).filter((n) => n !== 'desktop.ini').map((n) => n.normalize('NFC'));
for (const n of 要る) if (!今ある.includes(n) || !fs.statSync(path.join(束, n)).size) 止.push('足りない・空: ' + n);
for (const n of 今ある) if (!要る.includes(n)) 止.push('知らない名前: ' + n);
if (/ \(\d+\)$/.test(path.basename(束))) 止.push('束の名前に番号が付いている: ' + path.basename(束));
const 土台の道 = path.join(根, '土台', '土台.js'), 台の道 = path.join(根, '土台', '台帳.json'), 棚 = path.join(根, '塊', 'ノーツ');
if (!fs.existsSync(土台の道) || !fs.existsSync(台の道)) { console.log('【止めた】ここは AIクエスト4 のいちばん上ではない: ' + 根); process.exit(2); }
const 土台 = require(土台の道), 読む台 = () => JSON.parse(fs.readFileSync(台の道, 'utf8'));
if (戻す) { // 台帳から外して、塊をゴミ箱へ（宿に置いたノーツはそのまま）
  const 台 = 読む台(); if (台.塊['blk-ノーツ']) { 土台.版を取る(台の道); delete 台.塊['blk-ノーツ']; 土台.置きかえる(台の道, JSON.stringify(台, null, 1) + '\n'); }
  if (fs.existsSync(棚)) 土台.ゴミ箱へ(path.relative(根, 棚)); 土台.書く('作業', '塊 ノーツ を外した', { 状態: '済み' }); console.log('【戻した】台帳から外して、塊/ノーツ はゴミ箱へ移した'); process.exit(0);
}
const 台 = 読む台(), 名札 = 止.length ? null : JSON.parse(fs.readFileSync(path.join(束, '名札.json'), 'utf8'));
if (!台.場所 || !台.塊) 止.push('台帳の形がちがう');
else {
  if (!台.場所['loc-本館の箱']) 止.push('台帳に loc-本館の箱 が無い'); else if (!fs.existsSync(土台.道('loc-本館の箱', '知らせ'))) 止.push('置き場が見つからない: ' + 土台.道('loc-本館の箱', '知らせ'));
  if (台.塊['blk-ノーツ'] || fs.existsSync(棚)) 止.push('もう入っている（塊/ノーツ か 台帳の blk-ノーツ）'); else { 出.push('新しく置く: 塊/ノーツ/（ノーツ.js・名札.json・試し/試し.js）'); 出.push('台帳に足す: blk-ノーツ'); }
}
const 試す = (道, 引) => { const r = spawnSync(process.execPath, [道, ...引], { cwd: 根, encoding: 'utf8', timeout: 120e3, env: { ...process.env, AIQ4_試しの土台: 土台の道 } }), 行 = String(r.stdout || '').split('\n'); return { 通: 行.filter((l) => l.startsWith('PASS')).length, 落: 行.filter((l) => l.startsWith('FAIL')), 終: r.status, 字: String(r.stderr || '').slice(0, 400) }; };
if (!止.length) { const a = 試す(path.join(束, '試し.js'), [path.join(束, 'ノーツ.js')]); 出.push('入れる前の試し: PASS ' + a.通 + ' ・ FAIL ' + a.落.length); if (a.終 !== 0 || !a.通) 止.push('入れる前の試しが通らない:\n' + a.落.join('\n') + a.字); }
console.log((本番 && !止.length ? '【本番】' : '【空回し・何も書いていない】') + '\n' + 出.join('\n') + (止.length ? '\n\n止めたもの（何も入れていない）:\n' + 止.join('\n') + '\nこの文をそのままセツナに知らせて。' : ''));
if (!本番 || 止.length) process.exit(止.length ? 2 : 0);
fs.mkdirSync(path.join(棚, '試し'), { recursive: true });
fs.copyFileSync(path.join(束, 'ノーツ.js'), path.join(棚, 'ノーツ.js')); fs.copyFileSync(path.join(束, '名札.json'), path.join(棚, '名札.json')); fs.copyFileSync(path.join(束, '試し.js'), path.join(棚, '試し', '試し.js'));
const 新 = 読む台(); 土台.版を取る(台の道); 新.塊['blk-ノーツ'] = { 役割: 名札.役割, 場所: '塊/ノーツ', 入口: 名札.入口, フック: 名札.フック }; 土台.置きかえる(台の道, JSON.stringify(新, null, 1) + '\n');
const b = 試す(path.join(棚, '試し', '試し.js'), []); console.log('\n入れた後の試し: PASS ' + b.通 + ' ・ FAIL ' + b.落.length + (b.落.length ? '\n' + b.落.join('\n') : ''));
if (b.終 !== 0 || !b.通) { 土台.版を取る(台の道); const 元 = 読む台(); delete 元.塊['blk-ノーツ']; 土台.置きかえる(台の道, JSON.stringify(元, null, 1) + '\n'); 土台.ゴミ箱へ(path.relative(根, 棚)); 土台.書く('失敗', '塊 ノーツ: 入れた後の試しが通らず、前の形に戻した', {}); console.log('\n※ 前の形に戻した。上の文をそのままセツナに知らせて。この束は残す。' + b.字); process.exit(1); }
土台.書く('作業', '塊 ノーツ を入れた（愛莉の直しを、試しつきで宿の裏口に置く）', { 状態: '済み' });
try { 土台.ゴミ箱へ(path.relative(根, 束)); console.log('\nこの束はゴミ箱へ移した'); } catch (e) { console.log('\nこの束をゴミ箱へ移せなかった: ' + e.message); }
console.log('終わり。書き方は node 塊/ノーツ/ノーツ.js 見本 。外す時は、リポの束をもう一度写して 入れる.js 戻す');
