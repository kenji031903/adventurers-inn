// 別の声の道具（Irodori-TTS）で、聞きくらべの C・D を作る（版3 12-28 セツナ）。パソコンで動かす。宿の声・声の割り当て・見張りは何も変えない
//   使い方:  node chat-koe/声/見本/別の声で作る.js --所 "<Irodori-TTS のフォルダ>" [--だけ 1] [--出す] [--型 Aratako/Irodori-TTS-v5-Small-Quantized/int8-weight-only]
//   抑揚の紙で作る（12-27。読み方が毎回同じに聞こえるのを直す）:  node chat-koe/声/見本/別の声で作る.js --所 "<Irodori-TTS のフォルダ>" --紙 抑揚の紙.json [--だけ 1 --何回 1] [--続き] [--出す]
//     モデルを1回だけ読み、案（E・F・G）ごとに 1つのセリフを6回ずつ作り、続けて聞いて節回しの似ない組を機械が選ぶ（抑揚を作る.py・抑揚の計り.py）。--続き = 前に作った分は作り直さない
//     磨きの紙.json（12-29）= F の語尾を、向きで選び直した K と、ささやきを ふだんの声へ寄せた Fさ1・Fさ2
//     溜めの紙.json（12-28）= E を土台に、場面で溜める・自然な抑揚・声を寄せる の3つを足した H・I・J
// ・手本の音は 宿にある話す係の決まったセリフの声（AivisSpeech で作った物。本当にいる人の録音ではない）を 90秒ぶん
// ・C = 声らしさを残して、話し方だけ頼む / D = 気持ちの印も入れて、もっと大きく。同じセリフ7つ
// ・気持ち/ に 番号_C.mp3・番号_D.mp3、別の声の記録.json（1つずつの秒・道具の出した時間・型）を置く。ダウンロードは Irodori のフォルダの中の kura/ に全部入る（フォルダごと消せば元どおり）
const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
const 引 = process.argv.slice(2), 値 = (k, d) => { const i = 引.indexOf(k); return i >= 0 && 引[i + 1] ? 引[i + 1] : d; }, 所 = path.resolve(値('--所', '')), 型 = 値('--型', 'Aratako/Irodori-TTS-v5-Small-Quantized/int8-weight-only'), だけ = 値('--だけ', '');
const 根 = path.resolve(__dirname, '..', '..', '..'), 声 = path.resolve(__dirname, '..'), 置く = path.join(__dirname, '気持ち'), 仮 = path.join(所, 'yado-tameshi');
const セリフ = {
  1: { 文: 'おかえりー、待ってたよぉ。', 話し方: '甘えるような、やわらかく親しげな話し方。会えてうれしそうに。', 印: ['[warm, affectionate]', ''] },
  2: { 文: 'もぉー、照れるでしょ。', 話し方: '照れて、はにかみながら話す。少し早口で、語尾は小さく。', 印: ['[shy, flustered]', ''] },
  3: { 文: 'ねえー、こっち来て。', 話し方: '甘えて誘うような、やわらかい話し方。', 印: ['[playful, affectionate]', ''] },
  4: { 文: 'おつかれさまー。がんばったねぇ。', 話し方: '明るくやさしく、ねぎらう話し方。', 印: ['[warm, cheerful]', ''] },
  5: { 文: '無理しないでね。心配だよぉ。', 話し方: '心配そうに、ゆっくり、やさしく話す。', 印: ['[gentle, worried]', ''] },
  6: { 文: 'おやすみ。いい夢みてね。', 話し方: '耳元でささやくような、とても小さくやさしい声。ゆっくり。', 印: ['<whisper>', '</whisper>'] },
  7: { 文: 'やったぁ！うれしいなぁ。', 話し方: '弾むように明るく、うれしそうに話す。', 印: ['[cheerful, animated]', ''] }
};
const 走る = (c, a, o) => spawnSync(c, a, { encoding: 'utf8', windowsHide: true, maxBuffer: 64e6, ...o });
function ffmpegの所(名) { // 見張りと同じ探し方
  if (!走る(名, ['-version']).error) return 名;
  const 探す = (p, n) => { for (const e of fs.readdirSync(p, { withFileTypes: true })) { if (e.isFile() && e.name === 名 + '.exe') return path.join(p, e.name); if (e.isDirectory() && n > 0) { const x = 探す(path.join(p, e.name), n - 1); if (x) return x; } } return ''; };
  try { const 元 = path.join(process.env.LOCALAPPDATA || '', 'Microsoft', 'WinGet', 'Packages'); for (const d of fs.readdirSync(元)) if (/FFmpeg/i.test(d)) { const r = 探す(path.join(元, d), 3); if (r) return r; } } catch (e) { }
  return '';
}
function git(...a) { const r = 走る('git', ['-C', 根, ...a]); if (r.status !== 0) throw new Error('git ' + a[0] + ': ' + (r.stderr || r.stdout).trim().slice(0, 300)); return r.stdout.trim(); }
function 紙で作る(紙の道, ff, uv, env) {
  const 紙 = JSON.parse(fs.readFileSync(紙の道, 'utf8')), 仮2 = path.join(所, 'yado-tameshi', 紙.名 || '抑揚'), 案 = 値('--案', Object.keys(紙.案).join(',')).split(','), 何回 = +値('--何回', 紙.何回); fs.mkdirSync(仮2, { recursive: true });
  for (const f of new Set(Object.values(紙.手本).flat())) { const w = path.join(仮2, 'ref_' + f.replace('../', '').replace(/\//g, '_').replace(/\.[^.]+$/, '.wav')); if (走る(ff, ['-y', '-loglevel', 'error', '-i', path.join(声, f), '-ac', '1', '-ar', '48000', w]).status !== 0) throw new Error('手本を wav にできない: ' + f); }
  const 目 = JSON.parse(fs.readFileSync(path.join(声, '目録.json'), 'utf8')).声.愛莉, 仕事 = path.join(仮2, '仕事.json'), 選び = path.join(仮2, '選び.json'), 始 = Date.now(); try { fs.unlinkSync(選び); } catch (e) { }
  fs.writeFileSync(仕事, JSON.stringify({ 紙, 仮: 仮2, ffmpeg: ff, 案, だけ, 何回, 続き: 引.includes('--続き'), 声の所: 声, 物差し: [...new Set(Object.values(目).flat())].map((f) => path.join(声, f)) }));
  const 版 = 走る('git', ['-C', 所, 'rev-parse', '--short', 'HEAD']).stdout.trim(); console.log('案 ' + 案.join('・') + '・1つにつき ' + 何回 + ' 回');
  const r = spawnSync(uv, ['run', '--no-sync', 'python', path.join(__dirname, '抑揚を作る.py'), 仕事], { cwd: 所, env, stdio: ['ignore', 'inherit', 'inherit'], windowsHide: true }); if (r.status !== 0 || !fs.existsSync(選び)) throw new Error('途中で止まった（上の ❌ の行を見て）。直ったら 同じ命令に --続き を付けると、できた分から続く');
  const 出 = JSON.parse(fs.readFileSync(選び, 'utf8')); let n = 0;
  for (const a of Object.keys(出.案)) for (const i of Object.keys(出.案[a].選んだ物)) { if (出.案[a].選んだ物[i].回 === 'そのまま') continue; if (走る(ff, ['-y', '-loglevel', 'error', '-i', 出.案[a].選んだ物[i].道 || path.join(仮2, a, i + '_' + 出.案[a].選んだ物[i].回 + '.wav'), '-ac', '1', '-b:a', '128k', path.join(置く, i + '_' + a + '.mp3')]).status !== 0) throw new Error('mp3 にできない: ' + a + i); n++; }
  fs.writeFileSync(path.join(置く, (紙.名 || '抑揚') + 'の記録.json'), JSON.stringify({ 道具: 'Irodori-TTS', 版, 型: 紙.型, ...出 }, null, 1) + '\n'); console.log('できた ' + n + '個・' + Math.round((Date.now() - 始) / 1000) + '秒');
  if (引.includes('--出す') && !だけ) { git('add', '--', 'chat-koe/声/見本/気持ち'); git('commit', '-m', '声の聞きくらべの素: ' + (紙.名 || '抑揚') + 'を直した声 ' + n + '個', '--', 'chat-koe/声/見本/気持ち'); git('pull', '--rebase', '--autostash', 'origin', 'main'); git('push', 'origin', 'HEAD:main'); console.log('✅ 出した ' + git('log', '--oneline', '-1')); }
}
try {
  if (!値('--所', '') || !fs.existsSync(path.join(所, 'infer.py'))) throw new Error('--所 に Irodori-TTS のフォルダ（infer.py がある所）を書いてね');
  const ff = ffmpegの所('ffmpeg'), uv = process.env.UV || ['uv', path.join(所, '..', 'uv', 'Scripts', 'uv.exe')].find((x) => !走る(x, ['--version']).error); if (!ff) throw new Error('ffmpeg が見つからない'); if (!uv) throw new Error('uv が見つからない（環境変数 UV に道を書いてもよい）');
  fs.mkdirSync(仮, { recursive: true }); fs.mkdirSync(置く, { recursive: true });
  const 長さ = (f) => { const m = /time=(\d+):(\d+):([\d.]+)/g, t = 走る(ff, ['-i', f, '-f', 'null', '-']).stderr; let x, s = 0; while ((x = m.exec(t))) s = +x[1] * 3600 + +x[2] * 60 + +x[3]; return s; };
  const env = { ...process.env, HF_HOME: path.join(所, 'kura', 'hf'), UV_CACHE_DIR: path.join(所, 'kura', 'uv'), TORCH_HOME: path.join(所, 'kura', 'torch'), PYTHONUTF8: '1', HF_HUB_DISABLE_TELEMETRY: '1' };
  if (値('--紙', '')) { 紙で作る(path.join(__dirname, 値('--紙', '')), ff, uv, env); process.exit(0); }
  // 手本: 目録にある音のうち 長い方から 90秒まで（1つずつ wav に）
  const 目 = JSON.parse(fs.readFileSync(path.join(声, '目録.json'), 'utf8')).声.愛莉, 全 = [...new Set(Object.values(目).flat())].map((f) => ({ f, 秒: 長さ(path.join(声, f)) })).filter((x) => x.秒 >= 1.5).sort((a, b) => b.秒 - a.秒), 手本 = []; let 計 = 0;
  for (const x of 全) { if (計 + x.秒 > 90) break; const w = path.join(仮, 'ref_' + String(手本.length + 1).padStart(2, '0') + '.wav'); if (走る(ff, ['-y', '-loglevel', 'error', '-i', path.join(声, x.f), '-ac', '1', '-ar', '48000', w]).status !== 0) throw new Error('手本を wav にできない: ' + x.f); 手本.push(w); 計 += x.秒; }
  if (計 < 30) throw new Error('手本が足りない（' + Math.round(計) + '秒）'); console.log('手本 ' + 手本.length + '個・' + Math.round(計) + '秒');
  const 記録 = { 道具: 'Irodori-TTS', 版: 走る('git', ['-C', 所, 'rev-parse', '--short', 'HEAD']).stdout.trim(), 型, 手本秒: Math.round(計), 音: {} }; let 落 = 0;
  for (const i of Object.keys(セリフ)) {
    if (だけ && i !== だけ) continue; const s = セリフ[i];
    for (const [案, 文] of [['C', s.文], ['D', s.印[0] + s.文 + s.印[1]]]) {
      const w = path.join(仮, i + '_' + 案 + '.wav'), 始 = Date.now(); try { fs.unlinkSync(w); } catch (e) { }
      const r = 走る(uv, ['run', '--no-sync', 'python', 'infer.py', '--hf-checkpoint', 型, ...(/Quantized/.test(型) ? ['--model-precision', 'bf16'] : []), '--text', 文, '--style-caption', s.話し方, '--ref-wavs', ...手本, '--seed', '7', '--output-wav', w], { cwd: 所, env, timeout: 30 * 60e3 });
      const 出 = (String(r.stdout || '') + '\n' + String(r.stderr || '')).trim(); fs.writeFileSync(w + '.txt', 出);
      if (r.status !== 0 || !fs.existsSync(w)) { 落++; console.log('❌ ' + i + '_' + 案 + ' ' + 出.split('\n').slice(-4).join(' / ').slice(0, 500)); if (だけ || 落 >= 2) throw new Error('続けて作れないので止めた。くわしい字は ' + w + '.txt'); continue; }
      const f = path.join(置く, i + '_' + 案 + '.mp3'); if (走る(ff, ['-y', '-loglevel', 'error', '-i', w, '-ac', '1', '-b:a', '128k', f]).status !== 0) throw new Error('mp3 にできない');
      const 時 = 出.split('\n').filter((l) => /\d(\.\d+)?\s*(ms|s|sec)\b|time/i.test(l)).map((l) => l.trim().slice(0, 120)).slice(-14); 記録.音[i + '_' + 案] = { 文, 話し方: s.話し方, 音の秒: +長さ(f).toFixed(2), 起きてから全部の秒: +((Date.now() - 始) / 1000).toFixed(1), 道具の時間: 時 };
      console.log('✅ ' + i + '_' + 案 + ' 音' + 記録.音[i + '_' + 案].音の秒 + '秒・全部で' + 記録.音[i + '_' + 案].起きてから全部の秒 + '秒');
    }
  }
  fs.writeFileSync(path.join(置く, '別の声の記録.json'), JSON.stringify(記録, null, 1) + '\n'); console.log('できた ' + Object.keys(記録.音).length + '個・落ちた ' + 落 + '個');
  if (引.includes('--出す') && !だけ && !落) { git('add', '--', 'chat-koe/声/見本/気持ち'); git('commit', '-m', '声の聞きくらべの素: 別の声の道具で ' + Object.keys(記録.音).length + '個', '--', 'chat-koe/声/見本/気持ち'); git('pull', '--rebase', '--autostash', 'origin', 'main'); git('push', 'origin', 'HEAD:main'); console.log('✅ 出した ' + git('log', '--oneline', '-1')); }
} catch (e) { console.log('❌ ' + e.message); process.exit(1); }
