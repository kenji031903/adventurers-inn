// ノーツの形（掛け合い・機能1つに1つ・同じ機能は追記）を AIクエスト4 に入れる（12-24 セツナ作）。  node 直しの束_ノーツの形_1224/入れる.js [本番]
//   何も付けないと 空回し（保管庫には何も書かない）。変えるのは 塊/ノーツ（ノーツ.js・試し）と、塊/質問箱 の3つのファイルの直す所だけ。足すのは 塊/ノーツ/ノーツの形.js
//   だれかが先に変えていたら（中身が 12-24 07:51 の形とちがったら）、上書きせずに止まる。入れた後の試しに 新しい FAIL が出たら、自分で前の形に戻す
'use strict';
const 前の印 = '395acd232db15eb530860db8d9ae78d5bd5fd971f662fcd23349b2ae9d59352e'; // 塊/ノーツ/ノーツ.js の 12-24 07:51 の形（改行の形はそろえて比べる）
const fs = require('fs'), os = require('os'), path = require('path'), { spawnSync } = require('child_process');
const 束 = __dirname, 根 = path.resolve(束, '..'), 本番 = process.argv.includes('本番');
const 要る = ['ノーツ.js', 'ノーツの形.js', '直す所.js', '試し.js', '入れる.js', '読んで.md'], 止 = [], 出 = [];
const 今ある = fs.readdirSync(束).filter((n) => n !== 'desktop.ini').map((n) => n.normalize('NFC'));
for (const n of 要る) if (!今ある.includes(n) || !fs.statSync(path.join(束, n)).size) 止.push('足りない・空: ' + n);
for (const n of 今ある) if (!要る.includes(n)) 止.push('知らない名前: ' + n);
if (/ \(\d+\)$/.test(path.basename(束))) 止.push('束の名前に番号が付いている: ' + path.basename(束));
const 土台の道 = path.join(根, '土台', '土台.js'); if (!fs.existsSync(土台の道)) { console.log('【止めた】ここは AIクエスト4 のいちばん上ではない: ' + 根); process.exit(2); }
const 土台 = require(土台の道), 読 = (p) => fs.readFileSync(p, 'utf8'), そろえ = (t) => t.replace(/\r\n/g, '\n');
const 走 = (道, 引, 秒) => { const r = spawnSync(process.execPath, [道, ...(引 || [])], { cwd: 根, encoding: 'utf8', timeout: (秒 || 300) * 1e3, env: { ...process.env, AIQ4_試しの土台: 土台の道 } }), 行 = (String(r.stdout || '') + '\n').split('\n'); return { 通: 行.filter((l) => l.startsWith('PASS')).length, 落: 行.filter((l) => l.startsWith('FAIL')), 終: r.status, 字: String(r.stderr || r.error || '').slice(0, 300) }; };
const 替え = []; // { 道, 前, 後 }
if (!止.length) {
  const ノ = path.join(根, '塊', 'ノーツ', 'ノーツ.js'), 元 = fs.existsSync(ノ) ? 読(ノ) : '';
  if (!元) 止.push('塊/ノーツ/ノーツ.js が無い'); else if (元.includes("require('./ノーツの形.js')")) 止.push('もう入っている（塊/ノーツ/ノーツ.js が新しい形）'); else if (require('crypto').createHash('sha256').update(そろえ(元)).digest('hex') !== 前の印) 止.push('塊/ノーツ/ノーツ.js が 12-24 07:51 の形とちがう（だれかが先に変えた）');
  else { 替え.push({ 道: ノ, 前: 元, 後: 読(path.join(束, 'ノーツ.js')) }); 替え.push({ 道: path.join(根, '塊', 'ノーツ', 'ノーツの形.js'), 前: null, 後: 読(path.join(束, 'ノーツの形.js')) }); const 試 = path.join(根, '塊', 'ノーツ', '試し', '試し.js'); 替え.push({ 道: 試, 前: fs.existsSync(試) ? 読(試) : null, 後: 読(path.join(束, '試し.js')) }); }
  for (const f of require('./直す所.js')) {
    const p = path.join(根, ...f.道.split('/')); if (!fs.existsSync(p)) { 止.push('無い: ' + f.道); continue; } const 生 = 読(p), CR = 生.includes('\r\n'); let t = そろえ(生);
    f.直し.forEach(([a, b], i) => { const n = t.split(a).length - 1; if (n !== 1) 止.push(f.道 + ' の直す所' + (i + 1) + ' が ' + n + 'こ見つかる（1こだけのはず）'); else t = t.replace(a, () => b); }); 替え.push({ 道: p, 前: 生, 後: CR ? t.replace(/\n/g, '\r\n') : t });
  }
  出.push('変える・足す: ' + 替え.map((x) => path.relative(根, x.道).replace(/\\/g, '/') + (x.前 === null ? '（新しい）' : '')).join('、'));
}
if (!止.length) {
  const a = 走(path.join(束, '試し.js'), [path.join(束, 'ノーツ.js')]); 出.push('ノーツの試し（束の中）: PASS ' + a.通 + ' ・ FAIL ' + a.落.length); if (a.終 !== 0 || !a.通) 止.push('ノーツの試しが通らない:\n' + a.落.join('\n') + a.字);
  const 仮 = fs.mkdtempSync(path.join(os.tmpdir(), 'aiq4-形-')); 替え.forEach((x, i) => { const p = path.join(仮, i + '.js'); fs.writeFileSync(p, x.後); const r = spawnSync(process.execPath, ['--check', p], { encoding: 'utf8' }); if (r.status !== 0) 止.push('字の形がこわれている: ' + x.道 + ' ' + String(r.stderr).slice(0, 200)); }); try { fs.rmSync(仮, { recursive: true, force: true }); } catch (_) { /* 残ってもよい */ }
}
const 質 = path.join(根, '塊', '質問箱', '試し', '試し.js'); let 前落 = [];
if (!止.length) { const b = 走(質, [], 600); 前落 = b.落; 出.push('質問箱の試し（今の形）: PASS ' + b.通 + ' ・ FAIL ' + b.落.length); if (!b.通) 止.push('質問箱の試しが、今の形でも動かない: ' + b.字); }
console.log((本番 && !止.length ? '【本番】' : '【空回し・何も書いていない】') + '\n' + 出.join('\n') + (止.length ? '\n\n止めたもの（何も入れていない）:\n' + 止.join('\n') + '\nこの文をそのままセツナに知らせて。' : ''));
if (!本番 || 止.length) process.exit(止.length ? 2 : 0);
const 控え = path.resolve(根, '..', 'AIクエスト4の外', '控え_ノーツの形_1224'); fs.mkdirSync(控え, { recursive: true });
fs.writeFileSync(path.join(控え, '控え.json'), JSON.stringify(替え.map((x) => ({ 道: path.relative(根, x.道).replace(/\\/g, '/'), 前: x.前 }))));
fs.writeFileSync(path.join(控え, '戻す.js'), "// 直しの束_ノーツの形_1224 を入れる前の形に戻す（足した ノーツの形.js は、使われなくなるだけで残る）\n'use strict';\nconst fs = require('fs'), path = require('path'), 根 = " + JSON.stringify(根) + ";\nfor (const x of JSON.parse(fs.readFileSync(path.join(__dirname, '控え.json'), 'utf8'))) if (x.前 !== null) fs.writeFileSync(path.join(根, ...x.道.split('/')), x.前);\nconsole.log('前の形に戻した');\n");
const 戻す = () => { for (const x of 替え) if (x.前 !== null) fs.writeFileSync(x.道, x.前); }; // 足した ノーツの形.js は、使われないので残してよい
for (const x of 替え) { fs.mkdirSync(path.dirname(x.道), { recursive: true }); if (x.前 !== null) try { 土台.版を取る(x.道); } catch (_) { /* 控えがある */ } fs.writeFileSync(x.道, x.後); }
const c = 走(path.join(根, '塊', 'ノーツ', '試し', '試し.js')), 名 = (l) => l.split(' … ')[0], 新 = (r) => r.落.filter((l) => !前落.some((m) => 名(m) === 名(l)));
let d = 走(質, [], 600), 新落 = 新(d);
if (d.通 && 新落.length) { console.log('質問箱の試しをもう1回（前から、36回に1回ほど札番号の字数で落ちる試しがあるため）: ' + 新落.map(名).join('、')); const 前の = 新落; d = 走(質, [], 600); 新落 = 新(d).filter((l) => 前の.some((m) => 名(m) === 名(l))); }
console.log('\n入れた後: ノーツ PASS ' + c.通 + ' ・ FAIL ' + c.落.length + ' ／ 質問箱 PASS ' + d.通 + ' ・ FAIL ' + d.落.length + (新落.length ? '（新しい落ち ' + 新落.length + '）' : ''));
if (c.終 !== 0 || !c.通 || !d.通 || 新落.length) { 戻す(); 土台.書く('失敗', 'ノーツの形: 入れた後の試しが通らず、前の形に戻した', {}); console.log(c.落.concat(新落).join('\n') + '\n' + c.字 + d.字 + '\n※ 前の形に戻した。上の文をそのままセツナに知らせて。この束は残す。'); process.exit(1); }
土台.書く('作業', 'ノーツの形（掛け合い・機能1つに1つ・同じ機能は追記）を入れた', { 状態: '済み' });
try { 土台.ゴミ箱へ(path.relative(根, 束)); console.log('この束はゴミ箱へ移した'); } catch (e) { console.log('この束をゴミ箱へ移せなかった: ' + e.message); }
console.log('終わり。書き方は node 塊/ノーツ/ノーツ.js 見本 。戻す時は node "AIクエスト4の外/控え_ノーツの形_1224/戻す.js"');
