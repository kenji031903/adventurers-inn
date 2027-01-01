// 決めの帳を読む・見る・忘れを見つける（12-30）。AI なし。帳と 毎朝の紙の本物は 骨組みの置き場 honegumi（01-01 に引っ越した）。この道具は 宿の中身を見る物なので ここに置く
//   node mimawari/決め.js          忘れを出すだけ（何も書かない）
//   node mimawari/決め.js 付ける   GitHub の毎朝の機械（honegumi の kime.yml）だけが使う。「見る」が通った 📦 を ✅ に、通らなくなった ✅ を 📦 に戻し、honegumi の 部屋/宿/決め.json を置く
// 宿の dasu.js（始め に忘れを出す・早道の見分け）と、honegumi の dasu.js（出す で 手で足した ✅ と 形の崩れを止める）も ここを使う
'use strict';
const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
const 根 = path.join(__dirname, '..'), 帳の名 = '決めの帳.md', 紙の名 = '部屋/宿/決め.json';
// 帳の置き場: KIME_BASHO（毎朝の機械）→ git config honegumi.basho → となりの honegumi。無い箱は ''
const 帳の場 = () => { const 中 = (p) => p && fs.existsSync(path.join(p, 'dasu.js')); if (process.env.KIME_BASHO) return process.env.KIME_BASHO; const c = String(spawnSync('git', ['config', '--global', '--get', 'honegumi.basho'], { encoding: 'utf8' }).stdout || '').trim(); return [c, path.join(根, '..', 'honegumi')].find(中) || ''; };
// 手元の写しは古い事があるので、機械のほかは 置き場の main から読む（電波が無ければ 前に取った分）。読めなければ null
const 骨の字 = (f, 取る) => { const 場 = 帳の場(); if (!場) return null; if (!process.env.KIME_BASHO) { if (取る) spawnSync('git', ['-C', 場, 'fetch', '-q', 'origin', 'main'], { timeout: 15e3 }); const r = spawnSync('git', ['-C', 場, 'show', 'origin/main:' + f], { encoding: 'utf8', maxBuffer: 2e7 }); if (r.status === 0) return r.stdout; } try { return fs.readFileSync(path.join(場, f), 'utf8'); } catch (e) { return null; } };
const 印々 = ['💭', '📌', '🔨', '📦', '✅', '⏸', 'やめた'], 待てる日 = { '💭': 14, '📌': 7, '🔨': 3, '📦': 2, '⏸': 14 }, 早道の線 = 40;
const 今日の字 = (ms) => new Date(ms + 9 * 3600e3).toISOString().slice(0, 10);
const 何日 = (日, 今) => { const 年 = +今日の字(今).slice(0, 4), 今日 = Date.parse(今日の字(今)); let t = Date.parse(年 + '-' + 日); if (t > 今日 + 864e5) t = Date.parse((年 - 1) + '-' + 日); return Math.round((今日 - t) / 864e5); };
// 帳の字 → { 列, だめ }。形のおかしい行は だめ に出す（だまって飛ばすと、その決めが忘れられる）
function 読む(字) {
  const 列 = [], だめ = [], 後 = String(字).replace(/\r\n/g, '\n').split('\n## 帳\n');
  if (後.length !== 2) return { 列, だめ: ['「## 帳」の見出しが1つない'] };
  後[1].split('\n').forEach((行) => {
    if (!行.trim()) return;
    const x = 行.replace(/^- /, '').split('｜').map((s) => s.trim()), 頭 = 行.slice(0, 40);
    if (!行.startsWith('- ') || x.length !== 5) return だめ.push('形がちがう行: ' + 頭);
    const [印, 決め, 所, 見る, 日] = x;
    if (!印々.includes(印)) return だめ.push('知らない印: ' + 頭);
    if (!決め || !所) return だめ.push('決めた事か、待つ物・場所が空: ' + 頭);
    if (!/^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(日)) return だめ.push('日が 月-日 でない: ' + 頭);
    if (!見る.split('＋').every((s) => /^(人|試し:[^:\/\\]+|(字|無い):[^:]+:.+)$/.test(s.trim()))) return だめ.push('「見る」の形がちがう: ' + 頭);
    if (列.some((r) => r.決め === 決め)) return だめ.push('同じ決めが2つ: ' + 頭);
    列.push({ 印, 決め, 所, 見る, 日, 行 });
  });
  return { 列, だめ };
}
// 1行の「見る」を確かめる。→ '' なら見えた、字なら 見えなかった わけ
const 道具 = (場 = 根) => ({
  字を: (f) => { if (f.startsWith('骨/')) return 骨の字(f.slice(2)); try { return fs.readFileSync(path.join(場, f), 'utf8'); } catch (e) { return null; } },
  試す: (n) => { const p = [n + 'の試し.js', n + '試し.js'].map((f) => path.join('chat-koe', '試し', f)).find((f) => fs.existsSync(path.join(場, f))); if (!p) return '試しが無い: ' + n; const r = spawnSync(process.execPath, [p], { cwd: 場, encoding: 'utf8', timeout: 120e3 }); return r.status === 0 ? '' : '試しが落ちた: ' + n; },
});
function 見る(行, 具 = 道具()) {
  for (const s of 行.見る.split('＋').map((t) => t.trim())) {
    if (s === '人') return '機械では見られない';
    if (s.startsWith('試し:')) { const だ = 具.試す(s.slice(3)); if (だ) return だ; continue; }
    const [, 種, f, 語] = /^(字|無い):([^:]+):(.+)$/.exec(s), 字 = 具.字を(f);
    if (字 === null) return 'ファイルが無い: ' + f;
    if (字.includes(語) !== (種 === '字')) return f + ' に「' + 語 + '」が' + (種 === '字' ? '無い' : 'ある');
  }
  return '';
}
// 見る物の一覧。宿の部品そのものから作るので、宿が新しくなっても付いてくる
function 部品の一覧(場 = 根) {
  const 字 = (f) => fs.readFileSync(path.join(場, f), 'utf8'), 出 = [];
  for (const f of JSON.parse(/var 読む = (\[[^\]]*\])/.exec(字('chat-koe/index.html'))[1])) 出.push('画面:' + f);
  for (const f of fs.readdirSync(場)) if (/^yado-.+\.js$/.test(f)) 出.push('門:' + f);
  for (const n of Object.keys(JSON.parse(字('chat-koe/部品表.json')).部品)) 出.push('部品:' + n);
  const 骨 = 帳の場(); for (const d of [場].concat(骨 || []).map((b) => path.join(b, '.github', 'workflows')).filter((d) => fs.existsSync(d))) for (const f of fs.readdirSync(d)) if (/^\s*[^#\n]*\bcron:/m.test(fs.readFileSync(path.join(d, f), 'utf8')) && !出.includes('時刻:' + f)) 出.push('時刻:' + f); // 01-01 時刻で動く物は 帳の置き場の分も見る
  return 出.sort();
}
// 忘れを数える。前 = 前の朝の紙（無ければ 部品と行の消えは見ない）。落ち = Map(決め → 見えなかった わけ)
function 忘れを({ 字, 前, 今, 部品, 落ち }) {
  const { 列, だめ } = 読む(字), 出 = だめ.map((s) => ({ 種: '帳', 文: s })), 足す = (種, r, わけ) => 出.push({ 種, 文: r.決め.slice(0, 60) + '（' + わけ + '）' });
  for (const r of 列) {
    const わけ = 落ち && 落ち.get(r.決め), 日数 = 何日(r.日, 今), 長い = 日数 >= (待てる日[r.印] || Infinity), から = r.日 + ' から';
    if (r.印 === '✅') { if (わけ) 足す('消えた決まり', r, わけ); }
    else if (r.印 === '📦') { if (わけ && わけ !== '機械では見られない') 足す('消えた決まり', r, わけ); else if (長い) 足す('見ていない', r, から + ' 📦 のまま'); }
    else if (長い) 足す(r.印 === '📌' ? '決めたまま' : '止まったまま', r, から + ' ' + r.印 + '。' + r.所);
  }
  if (前) {
    const 無くした = [...字.matchAll(/無くした:([^\s｜、。]{6,})/g)].map((m) => m[1]);
    for (const k of 前.決め || []) if (!列.some((r) => r.決め === k) && !無くした.some((x) => k.startsWith(x))) 出.push({ 種: '帳', 文: '帳から行が消えた: ' + k.slice(0, 60) });
    for (const p of 前.部品 || []) if (!部品.includes(p) && !字.includes('無くした:' + p.replace(/^[^:]+:/, ''))) 出.push({ 種: '消えた部品', 文: p });
    for (const p of 部品) if (p.startsWith('時刻:') && !(前.部品 || []).includes(p) && !字.includes(p.slice(3))) 出.push({ 種: '帳に無い', 文: '時刻で動く物が増えた: ' + p.slice(3) });
  }
  return 出;
}
// 毎朝の機械の仕事。→ { 字, 紙 }（字 = 印を付け直した帳）
function 付ける({ 字, 前, 今, 部品, 具 }) {
  const 今日 = 今日の字(今).slice(5), 落ち = new Map(); let 新 = 字;
  for (const r of 読む(字).列) {
    if (r.印 !== '📦' && r.印 !== '✅') continue;
    const わけ = 見る(r, 具); if (わけ) 落ち.set(r.決め, わけ);
    const 次 = わけ ? '📦' : '✅'; if (次 !== r.印) 新 = 新.replace(r.行, () => r.行.replace(r.印, 次).replace(/\d\d-\d\d\s*$/, 今日));
  }
  const 忘れ = 忘れを({ 字: 新, 前, 今, 部品, 落ち }), 残 = (種, 頭) => 忘れ.filter((x) => x.種 === 種).map((x) => x.文.replace(頭, ''));
  const 増えた = 残('帳に無い', '時刻で動く物が増えた: ').map((f) => '時刻:' + f), 決め = 読む(新).列.map((r) => r.決め);
  // 知らせた物は 帳に書かれるまで 覚えたままにする（次の朝に だまって忘れないため）
  return { 字: 新, 紙: { 形: '決め', 日: 今日の字(今), 忘れ, 部品: [...new Set([...部品.filter((p) => !増えた.includes(p)), ...残('消えた部品', '')])].sort(), 決め: [...new Set([...決め, ...((前 && 前.決め) || [])])] } };
}
// 前の紙と 日のほかが同じなら 書かない（書くたびに 組み立てが1回走る）。ただし 6日に1回は書く（門が 機械の止まりに気づけるように）
const 書くか = (前, 新) => !前 || JSON.stringify(Object.assign({}, 前, { 日: '' })) !== JSON.stringify(Object.assign({}, 新, { 日: '' })) || Date.parse(新.日) - Date.parse(前.日) >= 6 * 864e5;
// 手で足した ✅。古い帳で ✅ だった決めは よい
const 手の見えた = (古い字, 新しい字) => { const 前 = new Set(読む(古い字 || '').列.filter((r) => r.印 === '✅').map((r) => r.決め)); return 読む(新しい字).列.filter((r) => r.印 === '✅' && !前.has(r.決め)).map((r) => r.決め); };
// 早道: 足した行が 線より少ない直し（git diff --numstat の字）。コード・設定を数え、紙（.md）と 機械が書く版の物は数えない
const 足した行 = (字) => String(字).split('\n').reduce((n, l) => { const m = /^(\d+)\t\d+\t"?(.+?)"?$/.exec(l); return n + (m && !/\.md$|(^|\/)(版\.json|帳面\.js)$|^chat-koe\/見まわり\//.test(m[2]) ? +m[1] : 0); }, 0), 早道か = (字) => 足した行(字) < 早道の線;
const 前の紙 = () => { try { return JSON.parse(骨の字(紙の名)); } catch (e) { return null; } };
const 今の忘れ = (場 = 根) => { const 字 = 骨の字(帳の名, true); if (字 === null) return []; const 具 = Object.assign(道具(場), { 試す: () => '' }), 落ち = new Map(); for (const r of 読む(字).列) if (r.印 === '📦' || r.印 === '✅') { const w = 見る(r, 具); if (w) 落ち.set(r.決め, w); } return 忘れを({ 字, 前: 前の紙(), 今: Date.now(), 部品: 部品の一覧(場), 落ち }); };
module.exports = { 読む, 見る, 道具, 部品の一覧, 忘れを, 付ける, 書くか, 手の見えた, 足した行, 早道か, 今の忘れ, 骨の字, 帳の名 };
if (require.main === module) {
  if (process.argv[2] === '付ける') {
    if (process.env.GITHUB_ACTIONS !== 'true') { console.error('✅ を付けるのは GitHub の毎朝の機械だけ: honegumi の kime.yml'); process.exit(1); }
    const 場 = 帳の場(), 道 = path.join(場, 帳の名), 字 = fs.readFileSync(道, 'utf8'), 前 = 前の紙(), r = 付ける({ 字, 前, 今: Date.now(), 部品: 部品の一覧(), 具: 道具() });
    if (r.字 !== 字) fs.writeFileSync(道, r.字);
    if (書くか(前, r.紙)) fs.writeFileSync(path.join(場, 紙の名), JSON.stringify(r.紙, null, 1) + '\n');
    console.log(読む(r.字).列.map((x) => x.印 + ' ' + x.決め).join('\n') + '\n忘れ ' + r.紙.忘れ.length + '\n' + r.紙.忘れ.map((x) => '・' + x.種 + ': ' + x.文).join('\n'));
  } else { const 忘 = 今の忘れ(); console.log(忘.length ? 忘.map((x) => '・' + x.種 + ': ' + x.文).join('\n') : '忘れは無い'); }
}
