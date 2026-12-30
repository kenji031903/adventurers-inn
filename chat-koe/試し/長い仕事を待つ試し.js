// チャット 版139: 🔑 の長い仕事を画面も125分待つ・遅れた返事も出す の試し（12-30）。使い方:  node chat-koe/試し/長い仕事を待つ試し.js
// ・ブラウザなし（作りものの道具・作りものの言葉・進めた時計）。本物の宿・門・パソコン・AI には触らない
const fs = require('fs'), vm = require('vm'), path = require('path'), 根 = path.resolve(__dirname, '..');
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + String(JSON.stringify(補)).slice(0, 300))); };
function 何でも() { const f = function () { return P; }; const P = new Proxy(f, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : k === 'then' ? undefined : k === 'length' ? 0 : P, apply: () => P, construct: () => P, set: () => true }); return P; }
const P = 何でも(), 分 = 60e3; let ずれ = 0; class 時計 extends Date { constructor(...a) { if (a.length) super(...a); else super(Date.now() + ずれ); } static now() { return Date.now() + ずれ; } }
const 足りない分は = o => new Proxy(o, { get: (t, k) => (k in t ? t[k] : P) }); let 三の口 = null;
vm.runInNewContext(fs.readFileSync(根 + '/塊/三人の部屋.js', 'utf8'), { 土台: { 塊を登録: (h, f) => f({ 三人: { 預ける: x => { 三の口 = x; } }, 泡: {} }) }, document: {} });
// 1回分の宿: 手元（しまう）と話の行は 開き直しても同じ物を渡す
function 開く(手元, 行々, 返事) {
  const 毎 = [], 道具の表 = {
    掲示板: { 出す() { }, 聞く() { } }, 合図: new Proxy({}, { get: (_, k) => String(k) }), 道: new Proxy({}, { get: (_, k) => String(k) }),
    しまう: { 読む: (k, d) => (k in 手元 ? JSON.parse(JSON.stringify(手元[k])) : d), 書く: (k, v) => { 手元[k] = JSON.parse(JSON.stringify(v)); }, そろえて読む: (k, d) => d, そろえて書く: () => true, そろったら() { } },
    話: { 足す: (だれ, 文, o) => { const id = 'n' + 行々.length; 行々.push(Object.assign({ id, だれ, 文 }, o || {})); return id; }, 直す: (id, v) => { const y = 行々.find(r => r.id === id); if (y) Object.assign(y, v); return !!y; }, 全部: () => 行々.slice(), 前: () => [], 差し込む() { } },
    鍵: { 使える: () => true, 見本か: () => false }, 画面: { 毎: (ms, f) => { 毎.push(f); }, ページを見せる() { } },
    口: { 門がある: () => true, 知らせを聞く() { }, 動いたか: () => false, 線か: () => false, さわってから: () => 0, 閉じ中か: () => false, 呼ぶ: () => Promise.resolve({ 返事 }), 預ける: () => Promise.resolve({}), 手紙: d => Promise.resolve({ 返事: Object.fromEntries((d.見る || []).map(i => [i, 返事[i] || { 門の状: '受けた' }])) }), 順に送る: () => Promise.resolve({}), 送り箱に手を置く() { }, 門の帳: () => Promise.resolve({}) },
    三人: 三の口, 人柄: 足りない分は({ 頭: () => '' }), 入力: 足りない分は({ 絵の場所: () => [] }), お願い: 足りない分は({ 開いた札: () => null, 続きか: () => null, 頼みか: () => false, 頼みらしい: () => false }), 早い返事: 足りない分は({ 場面: () => ({}), できる: () => false }), 部品: 足りない分は({ 文を整える: t => t }),
  };
  const 道具 = new Proxy(道具の表, { get: (t, k) => (k in t ? t[k] : P) }), 文書 = new Proxy({}, { get: (t, k) => k === 'hidden' ? false : P });
  vm.runInNewContext(fs.readFileSync(根 + '/塊/チャット.js', 'utf8'), { 土台: { 塊を登録: (h, f) => f(道具) }, document: 文書, window: 何でも(), navigator: 何でも(), location: 何でも(), localStorage: 何でも(), setTimeout: () => 0, setInterval: () => 0, clearTimeout() { }, console, Date: 時計, JSON, Math, Promise, Object, Array, String, Number, RegExp, Error, encodeURIComponent, decodeURIComponent, Event: function () { }, URL, Blob: function () { }, Image: function () { }, performance: { now: () => 0 } });
  // 経 分たった所で2回見回る（1回見てから あきらめる決まりなので）
  return async 経 => { for (const 足 of [0, 1]) { ずれ = (経 + 足 * 0.6) * 分; 毎.forEach(f => { try { f(); } catch (e) { } }); await new Promise(r => setTimeout(r, 15)); } };
}
const 新しい宿 = (待) => { ずれ = 0; const 行々 = [{ id: 'k1', だれ: 'けんじ', 文: '作りものの頼み', 部屋: 'API', 道: 'API' }, { id: 'r1', だれ: 待.名 || '愛莉', 文: '', 部屋: 'API', 道: 'API', 状態: '待ち', 元: 'k1' }], 手元 = { 待ち: [Object.assign({ id: '20261230-100000-abcd', 行: 'r1', 始め: Date.now(), 名: '愛莉', 素: '作りものの頼み', 前: [], 頭: '', API: true, 門: true }, 待)] }, 返事 = {}; return { 行々, 手元, 返事, 行: () => 行々.find(r => r.id === 'r1') }; };
const 済み = 文 => ({ 状態: '済み', 本文: 文, 進み: [], 門の状: '返事' });
(async () => {
  for (const 門 of [true, false]) {
    const 名 = 門 ? '門の道: ' : '本館の道: ', a = 新しい宿({ 門 }), 回す = 開く(a.手元, a.行々, a.返事);
    await 回す(30.5); 見る(名 + '🔑 30分では まだ待つ', a.行().状態 === '待ち' && a.手元.待ち.length === 1, a.行());
    await 回す(119); 見る(名 + '🔑 119分でも まだ待つ', a.行().状態 === '待ち' && a.手元.待ち.length === 1, a.行());
    await 回す(126); 見る(名 + '🔑 126分で 125分の文を出す', a.行().だれ === '知らせ' && /^125分たっても/.test(a.行().文) && a.手元.待ち.length === 0, a.行());
    見る(名 + '遅れ待ちに残る', a.手元.遅れ待ち.length === 1, a.手元.遅れ待ち);
    a.返事['20261230-100000-abcd'] = 済み('遅れて着いた本文'); await 回す(140);
    見る(名 + '後から着いた返事が 同じ行に1回だけ出る', a.行().だれ === '愛莉' && a.行().文 === '遅れて着いた本文' && !a.行().状態 && !a.行().落ち && a.行々.length === 2 && a.手元.遅れ待ち.length === 0, a.行々);
  }
  { const a = 新しい宿({ API: false }), 回す = 開く(a.手元, a.行々, a.返事); await 回す(29); 見る('Max 29分は待つ', a.行().状態 === '待ち', a.行()); await 回す(31); 見る('Max 31分で 30分の文・遅れ待ちには入れない', /^30分たっても/.test(a.行().文) && !(a.手元.遅れ待ち || []).length, a.行()); }
  { const a = 新しい宿({ API: false, 名: 'セツナ', 鈴: '作りもの', 門: false }), 回す = 開く(a.手元, a.行々, a.返事); await 回す(15.9 * 60); 見る('セツナの鈴は 15.9時間でも待つ', a.行().状態 === '待ち', a.行()); await 回す(16.1 * 60); 見る('セツナの鈴は 16時間で やめる', /セツナの返事が届かなかった/.test(a.行().文), a.行()); }
  { const a = 新しい宿({}); await 開く(a.手元, a.行々, a.返事)(40); ずれ = 90 * 分; const 二 = 開く(a.手元, a.行々, a.返事); await 二(90); 見る('開き直しても 続きから待つ', a.行().状態 === '待ち' && a.手元.待ち.length === 1, a.行()); a.返事['20261230-100000-abcd'] = 済み('開き直した後の本文'); await 二(100); 見る('開き直した後に着いた返事が出る', a.行().文 === '開き直した後の本文' && a.手元.待ち.length === 0, a.行()); }
  { const a = 新しい宿({}); a.返事['20261230-100000-abcd'] = 済み('閉じている間に着いた本文'); ずれ = 300 * 分; await 開く(a.手元, a.行々, a.返事)(300); 見る('5時間閉じていても 着いていた返事を捨てない', a.行().文 === '閉じている間に着いた本文', a.行()); }
  { const a = 新しい宿({}); await 開く(a.手元, a.行々, a.返事)(126); ずれ = 130 * 分; const 二 = 開く(a.手元, a.行々, a.返事); a.返事['20261230-100000-abcd'] = 済み('やめた後に開き直した本文'); await 二(130); 見る('あきらめた後に開き直しても 遅れた返事が出る', a.行().文 === 'やめた後に開き直した本文', a.行()); }
  { const a = 新しい宿({}), 回す = 開く(a.手元, a.行々, a.返事); await 回す(126); Object.assign(a.行(), { 重なり: true, 文: '', 落ち: 0 }); a.返事['20261230-100000-abcd'] = 済み('送り直した後の前の分'); await 回す(140); const 新 = a.行々[2]; 見る('もう一度送った後に前の分が着いたら 新しい行で出す', a.行々.length === 3 && 新.文 === '送り直した後の前の分' && 新.元 === 'k1' && 新.部屋 === 'API', a.行々); }
  { // 版140: 進みは 待ちの1か所だけ・話の行に残さない・返事で消える
    const a = 新しい宿({}), 回す = 開く(a.手元, a.行々, a.返事), 印 = 分々 => '受けた:' + (Date.now() + 分々 * 分), 途中 = (字, 時) => { a.返事['20261230-100000-abcd'] = { 門の状: '受けた', 状態: '途中', 本文: '', 進み: [字], 印: 印(時) }; }, 進 = () => (a.手元.待ち[0] || {}).進 || {};
    途中('順番を待っている（2番目）', 1); await 回す(1); 見る('並んだ手紙は ⏸ 待ち と番', 進().印 === '⏸ 待ち' && 進().今 === '2番目', 進());
    ずれ = 0; 途中('読んでいる', 5); await 回す(5); 見る('動き出したら そこから数える', 進().印 === '💭 話し中' && 進().始 === 進().動, 進()); const 始 = 進().始;
    ずれ = 0; 途中('⚙️ 裏の命令: 作りものの作業', 12); await 回す(12); 見る('手が動くと 🔨 作ってる・今の事・動いた時が変わる', 進().印 === '🔨 作ってる' && 進().今 === '裏の命令: 作りものの作業' && 進().始 === 始 && 進().動 > 始, 進());
    見る('話の記録に 進みを書かない', !/作りものの作業/.test(JSON.stringify(a.行々)) && !a.行().進, a.行()); a.返事['20261230-100000-abcd'] = 済み('できた本文'); await 回す(14); 見る('返事が来たら 進みは消える', a.手元.待ち.length === 0 && a.行().文 === 'できた本文', a.手元);
    const m = 新しい宿({ API: false }); m.返事['20261230-100000-abcd'] = { 門の状: '受けた', 状態: '途中', 進み: ['⚙️ 裏の命令: x'], 印: '受けた:1' }; await 開く(m.手元, m.行々, m.返事)(1); 見る('Max には出さない', !m.手元.待ち[0].進, m.手元);
  }
  { // 止める線: 見張り → 門 → 画面。読めない時は 20
    const 引く = (道, 頭) => { const 元 = fs.readFileSync(path.join(根, 道), 'utf8'), i = 元.indexOf('function ' + 頭 + '('); let 深 = 0, j = 元.indexOf('{', i); do { if (元[j] === '{') 深++; if (元[j] === '}') 深--; j++; } while (深); return 元.slice(i, j); };
    const 門の = new Function(引く('../yado-gate.js', '枠の形') + '; return 枠の形;')(), 出 = v => (門の({ API: { 残り: 12 }, 時刻ms: Date.now(), 線: v }) || {}).線;
    見る('門: 届いた線を通す・変な値は通さない', 出(20) === 20 && 出(35) === 35 && 出('20円') === undefined && 出(-1) === undefined && 出(undefined) === undefined, [出(20), 出(35), 出('20円'), 出(-1)]);
    const 画 = 枠 => new Function('道具', 引く('塊/チャット.js', 'APIの線') + '; return APIの線();')({ しまう: { 読む: (k, d) => 枠 === undefined ? d : 枠 } });
    見る('画面: 届いた線を使う・読めない時は 20', 画({ 線: 35 }) === 35 && 画({}) === 20 && 画(undefined) === 20 && 画(null) === 20, [画({ 線: 35 }), 画({}), 画(undefined)]);
    const 館 = 値 => new Function('端末の蔵', 引く('../honkan/pwa/根幹.js', '引き出しのAPIの線') + '; return 引き出しのAPIの線();')(() => ({ getItem: () => 値 }));
    見る('本館: 届いた線を使う・読めない時は 20・5 の固定が残っていない', 館('{"線":35}') === 35 && 館(null) === 20 && 館('こわれ') === 20 && !/\$5 を切って|残\s*<\s*5[^\d]/.test(fs.readFileSync(path.join(根, '../honkan/pwa/根幹.js'), 'utf8')), [館('{"線":35}'), 館(null), 館('こわれ')]);
  }
  console.log(落ち ? '落ち ' + 落ち : 'ぜんぶ○'); process.exit(落ち ? 1 : 0);
})();
