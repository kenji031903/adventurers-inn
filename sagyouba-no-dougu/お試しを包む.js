#!/usr/bin/env node
// 作業場のお試しを包む道具（12-27 セツナ）。名刺やサイトの中の枠で開く「お試し」の頁を、作業場の見本の中でも動くように 計画の棚に置く紙にする
//   node お試しを包む.js <頁の根の置き場> <絵棚の名> <出す所> <道> [<道>…]     例: … site 絵 out tameshi.html mihon/recipe/index.html
// ・頁の台本（src）と形（link stylesheet）は1枚につなぐ。使っている絵（img/…）は中身ごと入れる。名を組み立てている絵（img/f_${o}.webp など）は、形の合う物をみな入れる
// ・出る紙: お試し_<絵棚>_<道>_<何枚目>.md（1枚10万字まで）。計画の棚（資料室/作業場/<計画>/）に置く。直した時は 同じ名の紙を ぜんぶ入れかえる（1枚目を最後に）
// ・この置き場は公開。頁の中身・包んだ紙は ここに入れない
'use strict';
const fs = require('fs'), path = require('path'), zlib = require('zlib'), 口 = require('../chat-koe/塊/作業場のお試し.js');
const [根, 絵棚, 出所, ...道々] = process.argv.slice(2); if (!道々.length) { console.error('使い方: node お試しを包む.js <頁の根> <絵棚の名> <出す所> <道>…'); process.exit(1); }
const 型 = { '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.svg': 'image/svg+xml' }, 一枚 = 96000;
const 逃 = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function 包む(道) {
  const 元 = path.join(根, 道), 所 = path.dirname(元); let h = fs.readFileSync(元, 'utf8'); const よそ = (u) => /^(https?:|\/\/|data:)/.test(u);
  h = h.replace(/<script\b([^>]*?)\ssrc=(["'])([^"']+)\2([^>]*)>\s*<\/script>/gi, (m, a, q, u, b) => よそ(u) ? m : '<script' + a + b + '>' + fs.readFileSync(path.join(所, u), 'utf8').replace(/<\/script/gi, '<\\/script') + '</script>');
  h = h.replace(/<link\b[^>]*?href=(["'])([^"']+\.css)\1[^>]*>/gi, (m, q, u) => よそ(u) ? m : '<style>' + fs.readFileSync(path.join(所, u), 'utf8') + '</style>');
  const 棚 = path.join(所, 'img'), ある = fs.existsSync(棚) ? fs.readdirSync(棚).map((n) => 'img/' + n) : [], 使う = new Set();
  for (const m of h.matchAll(/img\/((?:\$\{[^}]*\}|['"]\s*\+[^'"`]*\+\s*['"]|[\w.-])*)/g)) { // 組み立てている所は 何でも合う印に
    const 式 = new RegExp('^img/' + m[1].split(/\$\{[^}]*\}|['"]\s*\+[^'"`]*\+\s*['"]/).map(逃).join('.*') + (/\.\w+$/.test(m[1]) ? '$' : '')); ある.forEach((n) => { if (式.test(n)) 使う.add(n); });
  }
  const 絵 = {}; [...使う].sort().forEach((n) => { const t = 型[path.extname(n).toLowerCase()]; if (t) 絵[n] = 'data:' + t + ';base64,' + fs.readFileSync(path.join(所, n)).toString('base64'); });
  const 字 = zlib.gzipSync(JSON.stringify({ 頁: h, 絵 }), { level: 9 }).toString('base64'), 名 = 口.紙の名([絵棚], 道), 全 = Math.ceil(字.length / 一枚);
  fs.mkdirSync(出所, { recursive: true }); for (let i = 0; i < 全; i++) fs.writeFileSync(path.join(出所, 名 + '_' + (i + 1) + '.md'), '# ページの中のお試し（' + 道 + ' ' + (i + 1) + '/' + 全 + '）\n\n作業場が読む字です。消すと、このお試しが作業場の見本で動かなくなります。\n\n```\n' + 字.slice(i * 一枚, (i + 1) * 一枚) + '\n```\n');
  console.log(名, 全 + '枚', '絵' + Object.keys(絵).length, 字.length);
}
道々.forEach(包む);
