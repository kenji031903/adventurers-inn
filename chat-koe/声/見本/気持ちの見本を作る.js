// 気持ちの聞きくらべの素を作る（版1 12-27 セツナ）。パソコンで動かす。AI は使わない。今の声（声の割り当て・見張り・宿のセリフの声）は何も変えない
//   使い方:  node chat-koe/声/見本/気持ちの見本を作る.js [--出す]
// ・動いている AivisSpeech（127.0.0.1:10101）に、同じ声の人の3つの表情（ノーマル・Positive・Negative）で同じセリフを読ませて 気持ち/ に置く
// ・声の表情の一覧・使う条件（声の持ち主が声のファイルに書いた物）・読んだ字・かかった時間は 気持ち/記録.json に書く
const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process'), 声 = require('../気持ちの声.js');
const 所 = __dirname, 根 = path.resolve(所, '..', '..', '..'), 置く = path.join(所, '気持ち'), 口 = process.env.AIVIS || 'http://127.0.0.1:10101', 出す = process.argv.includes('--出す');
const 今 = { speaker: 2127129216, speed: 1, intonation: 1.45, tempo: 1.3 }; // 声の割り当て の今の数字（ゆらぎは無しで、くらべやすく）
// 今 = 今の読ませ方 / 気 = 気持ちを足した読ませ方（のばす・小さい字は、語尾の上がり方に効く。♡〜♪ は読まれない）
const セリフ = {
  1: { 気持ち: '甘える', 今: 'おかえりー、待ってたよ。', 気: 'おかえりー、待ってたよぉ。' },
  2: { 気持ち: '照れる', 今: 'もう、照れるでしょ。', 気: 'もぉー、照れるでしょぉ。' },
  3: { 気持ち: '甘える', 今: 'ねえ、こっち来て。', 気: 'ねえー、こっち来てぇ？' },
  4: { 気持ち: 'うれしい', 今: 'おつかれさま。がんばったね。', 気: 'おつかれさまー。がんばったねぇ。' },
  5: { 気持ち: '心配', 今: '無理しないでね。心配だよ。', 気: '無理、しないでね。心配だよぉ。' },
  6: { 気持ち: 'ささやく', 今: 'おやすみ。いい夢みてね。', 気: 'おやすみ。いい夢、みてね。' },
  7: { 気持ち: 'うれしい', 今: 'やった、うれしいな。', 気: 'やったぁ！うれしいなぁ。' }
};
// 案: 表情と強さだけを替える（速さ・緩急・間は どれも その気持ちの表のまま）。n = 声は今のまま、読ませ方と緩急だけ
const 案々 = { n: ['', 1], p1: ['Positive', 1], p2: ['Positive', 1.3], p3: ['Positive', 1.6], m1: ['Negative', 1], m2: ['Negative', 1.3], m3: ['Negative', 1.6] };
const 呼ぶ = async (p, o) => { const r = await fetch(口 + p, { ...(o || {}), signal: AbortSignal.timeout(120000) }); if (!r.ok) throw new Error(p.split('?')[0] + ' ' + r.status); return r; };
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
  const 子 = 子たち.find((x) => x.styles.some((s) => s.id === 今.speaker)); if (!子) throw new Error('今の声（' + 今.speaker + '）がいない');
  const 番 = (名) => (子.styles.find((s) => s.name.toLowerCase() === 名.toLowerCase()) || {}).id, ff = ffmpegの所(); if (!ff) throw new Error('ffmpeg が見つからない');
  console.log('声: ' + 子.name + '　表情: ' + 子.styles.map((s) => s.name + '=' + s.id).join('・'));
  let 条件 = null; // 声のファイルに書いてある 作った人と使う条件（絵や見本の音は写さない）
  try { const m = await (await 呼ぶ('/aivm_models')).json(), 列 = Array.isArray(m) ? m : Object.values(m), x = 列.find((v) => ((v.manifest || {}).speakers || []).some((s) => s.uuid === 子.speaker_uuid || s.name === 子.name)); if (x) 条件 = { 名: x.manifest.name, 作った人: x.manifest.creators, 使う条件: x.manifest.license, 説明: x.manifest.description }; } catch (e) { 条件 = { 読めない: e.message }; }
  fs.mkdirSync(置く, { recursive: true });
  const 版 = await (await 呼ぶ('/version')).json().catch(() => ''), 記録 = { 声: 子.name, 表情: 子.styles.map((s) => ({ 名: s.name, id: s.id })), エンジン: 版, 条件, セリフ, 音: {} };
  const 作る = async (名, 文, 頼み) => {
    const 始 = Date.now(), q = await (await 呼ぶ('/audio_query?speaker=' + 頼み.声 + '&text=' + encodeURIComponent(文), { method: 'POST' })).json();
    q.pitchScale = 0; q.prePhonemeLength = 0.1; q.postPhonemeLength = 0.2; 声.当てる(q, 頼み);
    const 音 = Buffer.from(await (await 呼ぶ('/synthesis?speaker=' + 頼み.声, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(q) })).arrayBuffer());
    const f = path.join(置く, 名 + '.mp3'), r = spawnSync(ff, ['-y', '-loglevel', 'error', '-i', 'pipe:0', '-ac', '1', '-b:a', '128k', f], { input: 音, windowsHide: true });
    if (r.status !== 0 || fs.statSync(f).size < 2000) throw new Error('mp3 にできなかった ' + String(r.stderr || '').slice(0, 120));
    記録.音[名] = { 文, 頼み, 読み: (q.accent_phrases || []).map((p) => p.moras.map((m) => m.text).join('')).join('/'), ミリ秒: Date.now() - 始 };
    console.log('✅ ' + 名 + '「' + 文 + '」');
  };
  let 数 = 0; const 無い = [];
  for (const i of Object.keys(セリフ)) {
    const s = セリフ[i]; await 作る(i + '_今', s.今, 声.頼み方(今, 'ふつう')); 数++;
    for (const [k, [表情, 強さ]] of Object.entries(案々)) {
      const id = 表情 ? 番(表情) : 今.speaker; if (!id) { if (!無い.includes(表情)) 無い.push(表情); continue; }
      await 作る(i + '_' + k, s.気, { ...声.頼み方(今, s.気持ち), 声: id, 強さ, 小声: false }); 数++;
    }
  }
  fs.writeFileSync(path.join(置く, '記録.json'), JSON.stringify(記録, null, 1) + '\n');
  console.log('✅ ' + 数 + ' 個ぜんぶそろった' + (無い.length ? '（この声に無い表情: ' + 無い.join('・') + '）' : ''));
  if (出す) {
    git('add', '--', 'chat-koe/声/見本/気持ち');
    if (!spawnSync('git', ['-C', 根, 'diff', '--cached', '--quiet', '--', 'chat-koe/声/見本/気持ち']).status) return console.log('出す物はなかった');
    git('commit', '-m', '気持ちの声の聞きくらべの素 ' + 数 + '個', '--', 'chat-koe/声/見本/気持ち'); git('pull', '--rebase', '--autostash', 'origin', 'main'); git('push', 'origin', 'HEAD:main');
    console.log('✅ 出した ' + git('log', '--oneline', '-1'));
  }
})().catch((e) => { console.log('❌ ' + e.message); process.exit(1); });
