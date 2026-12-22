// セツナの声の聞きくらべの見本を作る（版1 2026-12-22 セツナ）。パソコンで動かす。AI は使わない。今の声（声の割り当て・見張り・宿のセリフの声）は何も変えない
//   使い方:  node chat-koe/声/見本/見本を作る.js [--出す]
// ・動いている AivisSpeech（127.0.0.1:10101）の 黄金笑 に、案ごとの設定で同じセリフを読ませて 素/ に置く。高さを下げるのは、このあとセツナが同じ手（声の加工.py の 音程 と同じ Praat）でやる
// ・黄金笑 はノーマルの声なので「抑揚」の数字は効かない（公式の説明）。効くのは テンポの緩急・速さ・読ませる字・言葉のアクセント
const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
const 所 = __dirname, 根 = path.resolve(所, '..', '..', '..'), 素 = path.join(所, '素'), 口 = 'http://127.0.0.1:10101', 声の番号 = 1618811328, 出す = process.argv.includes('--出す');
const 案々 = { 1: { tempo: 1.3, speed: 0.95 }, 2: { tempo: 1.3, speed: 0.9 }, 3: { tempo: 1.6, speed: 0.95 } };
const セリフ = [['ふふ、ケンジ。', '今日もよく来たね。'], ['なに見てるの？', 'お姉さんに見とれちゃった？'], ['がんばりすぎてない？', '少し休もっか？']]; // 休もっか は問いかけなので ？ を付けて読ませる
const アクセント = { ケンジ: 1 }; // 今は平らに読んでいる。名前は頭を高く
const 呼ぶ = async (p, o) => { const r = await fetch(口 + p, { ...(o || {}), signal: AbortSignal.timeout(90000) }); if (!r.ok) throw new Error(p.split('?')[0] + ' ' + r.status); return r; };
function ffmpegの所() { // 見張りと同じ探し方
  if (!spawnSync('ffmpeg', ['-version'], { windowsHide: true }).error) return 'ffmpeg';
  const 元 = path.join(process.env.LOCALAPPDATA || '', 'Microsoft', 'WinGet', 'Packages');
  const 探す = (p, n) => { for (const e of fs.readdirSync(p, { withFileTypes: true })) { if (e.isFile() && e.name === 'ffmpeg.exe') return path.join(p, e.name); if (e.isDirectory() && n > 0) { const x = 探す(path.join(p, e.name), n - 1); if (x) return x; } } return ''; };
  try { for (const d of fs.readdirSync(元)) if (/FFmpeg/i.test(d)) { const r = 探す(path.join(元, d), 3); if (r) return r; } } catch (e) { }
  return '';
}
function git(...a) { const r = spawnSync('git', ['-C', 根, ...a], { encoding: 'utf8' }); if (r.status !== 0) throw new Error('git ' + a[0] + ': ' + (r.stderr || r.stdout).trim().slice(0, 300)); return r.stdout.trim(); }
(async () => {
  let 子たち; try { 子たち = await (await 呼ぶ('/speakers')).json(); } catch (e) { throw new Error('AivisSpeech が答えない（' + e.message + '）。見張りが動いているか見てね'); }
  const 子 = 子たち.find((x) => x.styles.some((s) => s.id === 声の番号)); if (!子) throw new Error('黄金笑（' + 声の番号 + '）がいない');
  const ff = ffmpegの所(); if (!ff) throw new Error('ffmpeg が見つからない');
  fs.mkdirSync(素, { recursive: true });
  const 記録 = { 声: 子.name, 気持ちの声: 子.styles.map((s) => ({ 名: s.name, id: s.id })), 案々, 文: {} };
  for (const n of Object.keys(案々)) for (let i = 0; i < セリフ.length; i++) for (let k = 0; k < セリフ[i].length; k++) {
    const 文 = セリフ[i][k], q = await (await 呼ぶ('/audio_query?speaker=' + 声の番号 + '&text=' + encodeURIComponent(文), { method: 'POST' })).json();
    const 句 = (q.accent_phrases || []).map((p) => { const 読み = (p.moras || []).map((m) => m.text).join(''), 前 = p.accent, 直し = アクセント[読み.replace(/[^ァ-ヶー]/g, '')]; if (直し) p.accent = 直し; return { 読み, 前, 今: p.accent }; });
    記録.文[文] = 句;
    q.speedScale = 案々[n].speed; q.tempoDynamicsScale = 案々[n].tempo; q.pitchScale = 0; q.prePhonemeLength = 0.1; q.postPhonemeLength = 0.15;
    const 音 = Buffer.from(await (await 呼ぶ('/synthesis?speaker=' + 声の番号, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(q) })).arrayBuffer());
    const f = path.join(素, n + '_' + (i + 1) + '_' + (k + 1) + '.mp3'), r = spawnSync(ff, ['-y', '-loglevel', 'error', '-i', 'pipe:0', '-ac', '1', '-b:a', '160k', f], { input: 音, windowsHide: true });
    if (r.status !== 0 || fs.statSync(f).size < 2000) throw new Error('mp3 にできなかった ' + String(r.stderr || '').slice(0, 120));
    console.log('✅ 見本' + n + '「' + 文 + '」');
  }
  fs.writeFileSync(path.join(素, '記録.json'), JSON.stringify(記録, null, 1) + '\n');
  console.log('✅ 18 個ぜんぶそろった');
  if (出す) {
    git('add', '--', 'chat-koe/声/見本/素');
    if (!spawnSync('git', ['-C', 根, 'diff', '--cached', '--quiet', '--', 'chat-koe/声/見本/素']).status) return console.log('出す物はなかった');
    git('commit', '-m', 'セツナの声の見本の素 18個', '--', 'chat-koe/声/見本/素'); git('pull', '--rebase', '--autostash', 'origin', 'main'); git('push', 'origin', 'HEAD:main');
    console.log('✅ 出した ' + git('log', '--oneline', '-1'));
  }
})().catch((e) => { console.log('❌ ' + e.message); process.exit(1); });
