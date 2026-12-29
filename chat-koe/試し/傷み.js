// 前からの傷み（12-29）: 前から落ちている と分かっている行の控え（傷み.json）と 見くらべて、新しく落ちた所だけを だめにする。
//   控えの1行 = { 試し: '作業場の試し', 行: '題のまま', わけ: 'なぜ すぐ直せないか', 日: '2026-12-29' }。4つとも要る（わけの無い行は 数えない側に入れない）
//   途中で止まった物は、控えにあっても いつも だめ（その先を見ていないため）。控えの行が通ったら「もう直った」と言うので、その行を外す
//   試しを消す・甘くするための物ではない。直したら 行も外す
'use strict';
const fs = require('fs'), path = require('path');
const まとめ = /^(?:落ちた\s*)?\d+\s*(?:つ|件|個|落ち)/, 止 = /^\s*(?:❌\s*止まった|まちがい\s)|^\s+at .+:\d+:\d+\)?\s*$/m;
const 題 = (l) => { const m = l.match(/^\s*(?:❌|✅|×|✗|○|✓)\s*(.+?)\s*(?: ← .*)?$/); return m ? m[1] : ''; };
function 読む(道) {
  let a; try { a = JSON.parse(fs.readFileSync(道 || path.join(__dirname, '傷み.json'), 'utf8')); } catch (e) { return []; }
  return (Array.isArray(a) ? a : []).filter((x) => x && x.試し && x.行 && x.わけ && /^\d{4}-\d{2}-\d{2}$/.test(x.日 || ''));
}
// 試し = ファイルの名（.js と :組 は付いていてよい）、出 = 出た字ぜんぶ、終 = 終わりの番 → { 新: [落ちた行], 前: [控えの行], 直った: [控えの行], 止まった }
function 分ける(試し, 出, 終, 控え) {
  const 名 = String(試し).replace(/:.*$/, '').replace(/\.js$/, ''), 控 = (控え || 読む()).filter((x) => x.試し === 名), 行 = String(出 || '').split(/\r?\n/);
  const 落 = 行.filter((l) => /^\s*(?:❌|×|✗)/.test(l) && !まとめ.test(題(l))), 通 = new Set(行.filter((l) => /^\s*(?:✅|○|✓)/.test(l)).map(題)), 落題 = new Set(落.map(題));
  const 知 = new Set(控.map((x) => x.行)), 止まった = !!終 && 止.test(String(出 || '')), 新 = 落.filter((l) => !知.has(題(l)));
  if (終 && !落.length && !止まった) 新.push('× 途中で止まった: ' + (行.filter((l) => l.trim()).pop() || '字なし'));
  if (止まった && !新.length) 新.push('× 途中で止まった: ' + (行.find((l) => /Error|止まった|まちがい/.test(l)) || '').trim());
  return { 新, 前: 控.filter((x) => 落題.has(x.行)), 直った: 控.filter((x) => 通.has(x.行) && !落題.has(x.行)), 止まった };
}
module.exports = { 読む, 分ける, 題 };
