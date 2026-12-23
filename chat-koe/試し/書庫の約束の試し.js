// 知識の書庫 版13 の試し（12-23 セツナ）。使い方: node chat-koe/試し/書庫の約束の試し.js
// ・ブラウザなし（作りものの道具）。見る所: 📜 指示書の棚のいちばん上に「けんじとの約束」の行があり、押すと ⚙ の 📜 愛莉との約束 を開く／ほかの指示書は今までどおり並ぶ
const fs = require('fs'), vm = require('vm'), path = require('path'), 根 = path.resolve(__dirname, '..');
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + String(JSON.stringify(補)).slice(0, 300))); };
function 何でも() { const f = function () { return P; }; const P = new Proxy(f, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : k === 'then' ? undefined : k === 'length' ? 0 : P, apply: () => P, construct: () => P }); return P; }
const P = 何でも(), 行々 = [], 開いた = [], 札の押し = {};
let 一覧の答え = { 指示書: [{ 道: '@指示書/claude', 名: 'claude', 更新: '2026-12-23 09:00' }] };
const 部 = new Proxy({
  行: (一, o) => { 行々.push(o); return P; }, 一覧: () => ({}), 空: (親, 字) => { 行々.push({ 空: 字 }); },
  読みこみ: (紙, 取る, 描く) => ({ 読む: () => 描く({}, 一覧の答え) }),
  札たち: (箱, 札, o) => { if (o && typeof o.押す === 'function') 札の押し.f = o.押す; return P; },
}, { get: (t, k) => (k in t ? t[k] : P) });
const 道具 = new Proxy({ 部品: 部, 設定: { 開く: (名) => 開いた.push(名), 置く: () => P }, しまう: { 読む: (k, d) => d, 書く: () => {} }, 道: new Proxy({}, { get: (_, k) => String(k) }) }, { get: (t, k) => (k in t ? t[k] : P) });
const ctx = { 土台: { 塊を登録: (h, f) => { ctx.登録 = h; f(道具); } }, document: P, window: 何でも(), navigator: P, location: P, localStorage: P, setTimeout: () => 0, clearTimeout: () => {}, console };
try { vm.runInNewContext(fs.readFileSync(根 + '/塊/知識の書庫.js', 'utf8'), ctx); } catch (e) { console.log('読みこみで止まった: ' + e.message); process.exit(1); }
見る('道具に 設定 がある（配線と同じ）', ctx.登録.道具.includes('設定') && /知識の書庫: \{[^\n]*'設定'\]/.test(fs.readFileSync(根 + '/配線.js', 'utf8')), ctx.登録.道具);
// 指示書の棚を描く（関数は中にあるので、文字から取り出して同じ道具で動かす）
const 文 = fs.readFileSync(根 + '/塊/知識の書庫.js', 'utf8'), i = 文.indexOf('  function 指示書を描く() {'), j = 文.indexOf('\n  }\n', i) + 4;
const 描く = vm.runInNewContext('(function(部, 道具, 呼ぶ, 道, 顔替え, 時, 本を開く, 要, 蔵, 棚){' + 文.slice(i, j) + '; return 指示書を描く; })', {})(部, 道具, () => P, {}, () => ({}), (x) => x || '', (x) => 開いた.push(x), () => P, 道具.しまう, () => '');
描く();
見る('いちばん上に けんじとの約束 の行', /けんじとの約束/.test(行々[0] && 行々[0].題 || ''), 行々);
見る('ほかの指示書は今までどおり並ぶ', 行々.some((o) => o.題 === 'claude'), 行々);
行々[0].押す();
見る('押すと ⚙ の 📜 愛莉との約束 を開く', 開いた[0] === '愛莉との約束', 開いた);
行々.length = 0; 一覧の答え = { 指示書: [] }; 描く();
見る('ほかの指示書がない時も 約束の行は出る', /けんじとの約束/.test(行々[0] && 行々[0].題 || '') && 行々.some((o) => o.空), 行々);
console.log(落ち ? '落ち ' + 落ち : 'ぜんぶ○'); process.exit(落ち ? 1 : 0);
