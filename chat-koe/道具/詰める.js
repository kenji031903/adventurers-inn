// 動く服を「詰め」にする（12-23 けんじ「スマホのバッテリー消費が急激に上がった」）: node chat-koe/道具/詰める.js [--全部]
//  透明つきの webm は、スマホの動画の回路が使えず 色と透明の2枚を ふつうの計算でほどく（重い）。
//  そこで 上に色・下に透明の濃さ を並べた ふつうの mp4（H.264）を作る。ほどくのは回路、合わせるのは絵の回路（動く絵 の 合わせ機）。絵の大きさ・こま数は元と同じ
//  元が新しい物だけ作り直す。できる物: 絵/動く服/詰/（大 も）と 詰/帳.json（名 → [印, こま数, 大があるか, 元の印]）
const fs = require('fs'), path = require('path'), { execFile, execFileSync } = require('child_process'), 印 = b => require('crypto').createHash('sha1').update(b).digest('hex').slice(0, 10);
process.chdir(path.join(__dirname, '../絵/動く服')); fs.mkdirSync('詰/大', { recursive: true });
const 帳 = (() => { try { return JSON.parse(fs.readFileSync('詰/帳.json', 'utf8')); } catch (e) { return {}; } })(), 全部 = process.argv.includes('--全部');
const 詰める = (元, 先) => new Promise((ok, ng) => execFile('ffmpeg', ['-nostdin', '-v', 'error', '-y', '-c:v', 'libvpx-vp9', '-i', 元, '-filter_complex',
  '[0:v]format=yuva444p,crop=trunc(iw/2)*2:trunc(ih/2)*2,split[a][b];[b]alphaextract,format=gray,format=yuv420p[m];[a]format=rgba,premultiply=inplace=1,format=yuv420p[c];[c][m]vstack',
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '22', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-g', '72', '-bf', '2', '-movflags', 'frag_keyframe+empty_moov+default_base_moof', '-an', 先], e => e ? ng(e) : ok()));
(async () => {
  const 名々 = fs.readdirSync('.').filter(f => f.endsWith('.webm')).map(f => f.slice(0, -5)).sort(), 列 = 名々.slice(), 新 = {}; let 作 = 0;
  await Promise.all(Array.from({ length: require('os').cpus().length }, async () => { for (let n; (n = 列.shift());) {
    const 大 = fs.existsSync('大/' + n + '.webm'), 元印 = 印(Buffer.concat([fs.readFileSync(n + '.webm'), 大 ? fs.readFileSync('大/' + n + '.webm') : Buffer.alloc(0)]));
    if (!全部 && 帳[n] && 帳[n][3] === 元印 && fs.existsSync('詰/' + n + '.mp4')) { 新[n] = 帳[n]; continue; }
    await 詰める(n + '.webm', '詰/' + n + '.mp4'); if (大) await 詰める('大/' + n + '.webm', '詰/大/' + n + '.mp4'); 作++;
    const r = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=r_frame_rate', '-of', 'csv=p=0', n + '.webm']).toString().trim().split('/');
    新[n] = [印(fs.readFileSync('詰/' + n + '.mp4')).slice(0, 8), Math.round(r[0] / r[1]), 大 ? 1 : 0, 元印]; console.log(n);
  } }));
  for (const d of ['詰/', '詰/大/']) for (const f of fs.readdirSync(d)) if (f.endsWith('.mp4') && !新[f.slice(0, -4)]) fs.unlinkSync(d + f);
  const 字 = '{\n' + 名々.map(n => JSON.stringify(n) + ':' + JSON.stringify(新[n])).join(',\n') + '\n}\n'; if (!fs.existsSync('詰/帳.json') || fs.readFileSync('詰/帳.json', 'utf8') !== 字) fs.writeFileSync('詰/帳.json', 字);
  console.log('作った', 作, '/', 名々.length);
})().catch(e => { console.error(String(e)); process.exit(1); });
