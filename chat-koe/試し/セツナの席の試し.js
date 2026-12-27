// チャット 版120: 宿のセツナを パソコンの セツナの席へ送る道の試し（12-27）。使い方:  node chat-koe/試し/セツナの席の試し.js
// ・ブラウザなし（作りものの道具・作りものの言葉）。本物の宿・門・パソコン・AI には触らない
const fs = require('fs'), vm = require('vm');
const path = require('path'), 根 = path.resolve(__dirname, '..');
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + String(JSON.stringify(補)).slice(0, 300))); };
function 何でも() { const f = function () { return P; }; const P = new Proxy(f, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : k === 'then' ? undefined : k === 'length' ? 0 : P, apply: () => P, construct: () => P, set: () => true }); return P; }
const P = 何でも();
const 時計 = [], 聞き = {}, 出た = [], 行々 = [], 手元 = { 相談: 'セツナ' }, 呼んだ = [];
let 番 = 0; const 答え = {}, 毎 = [], 門の = []; // 答え[道] = 返す物
const 道具の表 = {
  掲示板: { 出す: (k, d) => { 出た.push([k, d]); (聞き[k] || []).forEach(f => f(d)); }, 聞く: (k, f) => { (聞き[k] = 聞き[k] || []).push(f); } },
  合図: new Proxy({}, { get: (_, k) => String(k) }),
  しまう: { 読む: (k, d) => (k in 手元 ? 手元[k] : d), 書く: (k, v) => { 手元[k] = v; }, そろえて読む: (k, d) => d, そろえて書く: () => true, そろったら: () => { } },
  話: { 足す: (だれ, 文, o) => { const id = 'w' + 行々.length; 行々.push(Object.assign({ id, だれ, 文 }, o || {})); return id; }, 直す: (id, v) => { const y = 行々.find(r => r.id === id); if (y) Object.assign(y, v); return !!y; }, 全部: () => 行々.slice(), 前: () => [], 差し込む: (n) => { n.forEach(x => 行々.push(Object.assign({ id: 'w' + 行々.length }, x))); } },
  鍵: { 使える: () => true, 見本か: () => false },
  口: { 門がある: () => false, 知らせを聞く() { }, 動いたか: () => true, 線か: () => false, さわってから: () => 0, 閉じ中か: () => false, 呼ぶ: (道, d) => { 呼んだ.push([道, d]); return Promise.resolve(答え[道] || {}); }, 預ける: (頼, 荷札, o) => { 呼んだ.push([頼, 荷札]); return Promise.resolve({ 受けた: true, 答え: { id: '20261227-2300' + String(10 + 番++) + '-abcd' } }); }, 手紙: () => Promise.resolve({}), 順に送る: () => Promise.resolve({}), 送り箱に手を置く: () => { }, 門の帳: (d) => { if (d && d.鈴) 門の.push(d); return Promise.resolve({}); } },
  道: new Proxy({}, { get: (_, k) => String(k) }),
  画面: { 毎: (ms, f) => { 毎.push(f); }, ページを見せる: () => { } },
};
const 道具 = new Proxy(道具の表, { get: (t, k) => (k in t ? t[k] : P) });
const 足りない分は = o => new Proxy(o, { get: (t, k) => (k in t ? t[k] : P) }); let 三の口 = null; vm.runInNewContext(fs.readFileSync(根 + '/塊/三人の部屋.js', 'utf8'), { 土台: { 塊を登録: (h, f) => f({ 三人: { 預ける: x => { 三の口 = x; } }, 泡: {} }) }, document: {} });
道具の表.三人 = 三の口; 道具の表.人柄 = 足りない分は({ 頭: n => '（この相談の話し手は ' + n + '。作りものの口調）\n' }); 道具の表.入力 = 足りない分は({ 絵の場所: () => [] }); 道具の表.お願い = 足りない分は({ 開いた札: () => null, 続きか: () => null, 頼みか: () => false, 頼みらしい: () => false }); 道具の表.早い返事 = 足りない分は({ 場面: () => ({}), できる: () => false }); 道具の表.部品 = 足りない分は({ 文を整える: t => t });
const 文書 = new Proxy({}, { get: (t, k) => k === 'hidden' ? false : P });
const ctx = { 土台: { 塊を登録: (h, f) => f(道具) }, document: 文書, window: 何でも(), navigator: 何でも(), location: 何でも(), localStorage: 何でも(), setTimeout: (f, ms) => { 時計.push([f, ms]); return 時計.length; }, setInterval: () => 0, clearTimeout: () => { }, console, Date, JSON, Math, Promise, Object, Array, String, Number, RegExp, Error, encodeURIComponent, decodeURIComponent, Event: function () { }, URL, Blob: function () { }, Image: function () { }, performance: { now: () => 0 } };
try { vm.runInNewContext(fs.readFileSync(根 + '/塊/チャット.js', 'utf8'), ctx); } catch (e) { console.log('読みこみで止まった: ' + e.message); process.exit(1); }
const 待つ = ms => new Promise(r => global.setTimeout(r, ms)), 荷札たち = () => 呼んだ.filter(x => x[1] && x[1].本文).map(x => x[1]), 待ち = () => 手元['待ち'] || [], 見回る = async () => { 毎.forEach(f => { try { f(); } catch (e) { } }); await 待つ(40); };
const 写しを見る = async (つなぎ先) => { 答え.引き出しの写し = { 行: [], つなぎ先 }; 時計.filter(t => t[1] === 1500).forEach(t => { try { t[0](); } catch (e) { } }); await 待つ(40); };
(async () => {
  // 1. 席が無い見張り: 今までの Duet への手紙
  道具.掲示板.出す('チャットへ渡す', { 文: '席の無い時の言葉' }); await 待つ(40); let f = 荷札たち().pop();
  見る('席が無ければ 今までどおり【宛先: セツナ】の手紙', !!f && /【宛先: セツナ】/.test(f.本文) && !f.送り先 && 門の.length === 1, f);
  見る('Duet の返事は s の付いた番号で待つ', 待ち().some(w => w.名 === 'セツナ' && w.鈴 && /-sabc$/.test(w.id)), 待ち());
  // 2. つなぎ先に席が見えたら そちらへ
  await 写しを見る([{ 名前: 'yado', メイン: true }, { 名前: 'セツナ', 履歴ms: 0 }]); 見る('つなぎ先に居たら 席ありと覚える', 手元['セツナの席'] === true, 手元['セツナの席']);
  道具.掲示板.出す('チャットへ渡す', { 文: '席のある時の言葉' }); await 待つ(40); f = 荷札たち().pop();
  見る('席があれば 送り先 セツナ・口調の頭つき', f.送り先 === 'セツナ' && /（この相談の話し手は セツナ。作りものの口調）\n席のある時の言葉$/.test(f.本文), f);
  見る('Duet の見まわりが拾う札は付かない（二重の返事にならない）', !/宛先: セツナ/.test(f.本文) && 門の.length === 1, f.本文);
  const w = 待ち().slice(-1)[0]; 見る('ふつうの番号で待つ・鈴なし', w && w.名 === 'セツナ' && !w.鈴 && /-abcd$/.test(w.id), w);
  答え.引き出しを見る = { 起きてる: true, 返事: { [w.id]: { 状態: '済み', 本文: '作りものの返事', 進み: [] } } }; 待ち().forEach(x => { x.始め -= 1000; }); await 見回る();
  見る('返事は セツナの行に出る', 行々.some(y => y.id === w.行 && y.だれ === 'セツナ' && y.文 === '作りものの返事' && !y.状態), 行々.filter(y => y.id === w.行));
  // 3. 席が閉じていたら Duet への手紙に出し直す（同じ行のまま）
  道具.掲示板.出す('チャットへ渡す', { 文: '閉じている時の言葉' }); await 待つ(40); const z = 待ち().slice(-1)[0], 数 = 荷札たち().length;
  答え.引き出しを見る = { 起きてる: true, 返事: { [z.id]: { 状態: '失敗', 本文: 'セツナ のチャットは、いま閉じているみたい。', 進み: [] } } }; await 待つ(2100); await 見回る(); f = 荷札たち().pop();
  見る('閉じていたら Duet への手紙に出し直す', 荷札たち().length === 数 + 1 && /【宛先: セツナ】/.test(f.本文) && /閉じている時の言葉$/.test(f.本文) && !f.送り先 && 手元['セツナの席'] === false, f);
  見る('行は増えない', 行々.filter(y => y.だれ === 'セツナ').length === 3, 行々.filter(y => y.だれ === 'セツナ'));
  console.log(落ち ? '落ち ' + 落ち : 'ぜんぶ○'); process.exit(落ち ? 1 : 0);
})();
