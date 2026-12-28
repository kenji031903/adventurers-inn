// 塊/動画の束.js（動画を読む・書く道具の本体）を作り直す: node chat-koe/道具/動画の束.js <mediabunny と esbuild を npm i した置き場>
//  中身は Mediabunny（MPL-2.0・https://github.com/Vanilagy/mediabunny ）そのまま。使う口だけを束ねる。中を書きかえて配る時だけ その分を公開する決まり（今は1字も変えていない）
//  版を上げたら 塊/動画の芯.js の試し（試し/動画の芯の試し.js）を必ず流す
const fs = require('fs'), path = require('path'), 所 = path.resolve(process.argv[2] || '.'), 先 = path.join(__dirname, '../塊/動画の束.js'), 版 = JSON.parse(fs.readFileSync(path.join(所, 'node_modules/mediabunny/package.json'), 'utf8')).version;
const 口 = ['Input', 'BlobSource', 'ALL_FORMATS', 'Output', 'Mp4OutputFormat', 'BufferTarget', 'StreamTarget', 'CanvasSource', 'AudioSampleSource', 'AudioSample', 'VideoSampleSink', 'AudioSampleSink', 'EncodedPacketSink', 'EncodedVideoPacketSource', 'EncodedAudioPacketSource', 'canEncodeVideo', 'canEncodeAudio',
  'CustomAudioEncoder', 'EncodedPacket', 'registerEncoder', 'Logging']; // 下の4つは 音の書き出しの足し（試しの箱で @mediabunny/aac-encoder を差す時）に要る口
require(path.join(所, 'node_modules/esbuild')).build({ stdin: { contents: `export { ${口.join(', ')} } from 'mediabunny';`, resolveDir: 所 }, bundle: true, minify: true, format: 'iife', globalName: '動画の束', target: 'es2022', charset: 'utf8', legalComments: 'none', outfile: 先,
  banner: { js: `// ⚠ 機械が束ねた物。ここを直さない（作り方: chat-koe/道具/動画の束.js）。中身は Mediabunny ${版}・MPL-2.0・Copyright (c) Vanilagy and contributors・源 https://github.com/Vanilagy/mediabunny（変えていない）・決まり https://mozilla.org/MPL/2.0/` } }).then(() => { const b = fs.readFileSync(先); console.log('塊/動画の束.js ' + 版 + ' ' + b.length + ' バイト・送る時 ' + require('zlib').gzipSync(b).length); });
