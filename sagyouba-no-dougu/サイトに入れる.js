#!/usr/bin/env node
// 作業場のページを、手もとの公開用の置き場（非公開）に入れる道具（12-27 セツナ）。宿の「作業場 → サイトに入れる」と同じ見はり・同じ字になる（yado-koukai.js を使う）
//   node サイトに入れる.js <公開用の置き場の写し> <道>=<ページ> [<道>=<ページ>…] [--絵 <道>=<絵のファイル>…] [--見るだけ]
//   例: … 写し index.html=メイン.md nakama/index.html=キャラ.md    ページは 作業場の .md（5つの囲み）でも .html でもよい
// ・見せない言葉・知らない行き先・無い絵・絵の覚え書きが1つでもあれば、何も書かずに止まる。書くのは手もとの写しだけで、git には入れない
// ・外に出ているサイトなら、入れた物を push すると だれでも見られる所が替わる。先に けんじの うん をもらう
'use strict';
const fs = require('fs'), path = require('path'), { pathToFileURL } = require('url'), 芯 = require('../chat-koe/塊/作業場の芯.js');
(async () => {
  const [場, ...残] = process.argv.slice(2), 頁 = [], 絵 = [], 見るだけ = 残.includes('--見るだけ'); let 絵か = false; if (!場 || !残.length) { console.error('使い方: node サイトに入れる.js <置き場の写し> <道>=<ページ>… [--絵 <道>=<絵>…] [--見るだけ]'); process.exit(1); }
  for (const x of 残) { if (x === '--絵') { 絵か = true; continue; } if (x === '--見るだけ') continue; const i = x.indexOf('='), 道 = x.slice(0, i), f = x.slice(i + 1); if (絵か) { 絵.push({ 道, u8: new Uint8Array(fs.readFileSync(f)) }); continue; } const t = fs.readFileSync(f, 'utf8'), h = /\.md$/.test(f) ? 芯.ほどく(t) : { 中: t }; if (!h) throw new Error(f + ' の囲みが読めない'); 頁.push({ 道, 文: h.中 }); }
  const 仮 = fs.mkdtempSync(path.join(require('os').tmpdir(), 'koukai-')); let K; try { for (const n of ['yado-koukai.js', 'yado-hasshin.js']) fs.writeFileSync(path.join(仮, n.replace(/js$/, 'mjs')), n === 'yado-koukai.js' ? fs.readFileSync(path.join(__dirname, '..', n), 'utf8').replace("'./yado-hasshin.js'", "'./yado-hasshin.mjs'") : 'export const 包む = 0, ほどく = 0;'); K = await import(pathToFileURL(path.join(仮, 'yado-koukai.mjs')).href); } finally { fs.rmSync(仮, { recursive: true, force: true }); }
  const 決 = JSON.parse(fs.readFileSync(path.join(場, '見張り.json'), 'utf8')), 根 = path.join(場, 決.棚), ある = new Set(); (function 歩(d, 頭) { for (const e of fs.readdirSync(d, { withFileTypes: true })) e.isDirectory() ? 歩(path.join(d, e.name), 頭 + e.name + '/') : ある.add(頭 + e.name); })(根, '');
  const r = K.束にする(頁, 決, ある, 絵); r.困.forEach(k => console.log('✕ ' + k.何 + ': ' + k.所)); r.無い.forEach(n => console.log('✕ 無い絵: ' + n)); if (r.困.length || r.無い.length) { console.log('止めた。何も書いていない'); process.exit(1); }
  const 書く = (道, 中) => { const f = path.join(根, 道), 前 = fs.existsSync(f) ? fs.readFileSync(f) : null, 新 = Buffer.from(中); if (前 && 前.equals(新)) return console.log('○ 同じ ' + 道); console.log((見るだけ ? '○ 変わる ' : '○ 入れた ') + 道 + ' ' + 新.length + ' バイト'); if (!見るだけ) { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, 新); } };
  for (const k of Object.keys(r.出)) 書く(k, r.出[k]); for (const x of 絵) if (!ある.has(x.道)) 書く(x.道, x.u8); console.log('見せない言葉・知らない行き先・開けない物: 0か所');
})().catch(e => { console.error('✕ ' + e.message); process.exit(1); });
