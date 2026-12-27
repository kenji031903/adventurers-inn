// ⚠ 機械が写した物。ここを直さない。本物は骨組みの棚の部品「どこでもマイク」（版 3577894048）。直すのも新しくするのも骨組みで: node dasu.js 取りこむ
(function (世) {
var 土台 = { 部品を置く: function (札, 作り) {
  var 借り = {}; (札.借りる || []).forEach(function (n) { Object.defineProperty(借り, n, { get: function () { return typeof module === 'object' && module.exports ? require('./' + n + '.js') : 世[n]; } }); });
  var 道具 = { 借り: 借り }, 物 = 作り(道具);
  if (typeof module === 'object' && module.exports) module.exports = 物; else 世[札.名前] = 物;
} };
// ==== ここから 部品の中身（そのまま） ====
// どこでもマイク（棚）: どの入力欄にも声で書くボタン
// どこでもマイク（版3 12-23）: 声が届いていない時の札（わけ と もう一度）も、灰色の字と同じ所に出す
//   ・出なかったわけ: 欄が一度でも見えなくなる（巻いて外へ出る・窓が下がる）と 🎤 を隠し、戻しても出し直していなかった。目は欄に残ったままなので、同じ欄をさわっても合図（focusin）が鳴らない。
//     キーボードで画面が低くなると、欄の右下のすみごと画面の外へ落ちてもいた
//   ・今: さわった欄には出したまま（目が離れても消さない）。欄の「見えている所」の右下に置き直し続け、欄が戻れば必ず戻る。さわる・打つ でも呼び出せる
//   ・形と大きさはどの画面とも同じ（部品.マイク）。色はその欄の色を写す。欄の字に重ならないよう、出ている間だけ欄の右を少しあける
//   自分の 🎤 をもう持っている欄（チャット・メモ・ボード・絵日記 = data-マイクあり）と、合言葉・数字・日付の欄、絵文字1つ用のせまい欄には出さない（data-マイクなし でも出さない）。
// 使い方: 借り.どこでもマイク.作る(道具)。道具 … しまう{ 読む }、部品{ マイク }、入力{ 声を付ける }、知らせ{ 出す }
// 売り物に: 使ってよい（素材なし・うちで書いた物）
土台.部品を置く({ 名前: 'どこでもマイク', 役: 'どの入力欄にも声で書くボタン', 道具: [] }, function () {
  function 作る(道具) {
  var 玉 = null, 吹 = null, 今の欄 = null, 次の欄 = null, 声々 = new WeakMap(), 見張り = 0, 見えない = 0, 前の余白 = null, 大 = 44, 札たち = new WeakMap();
  function 使うか() { return 道具.しまう.読む('どこでもマイク', true) !== false; }
  function 文字の欄か(e) {
    if (!e || e.nodeType !== 1 || e.disabled || e.readOnly) return false;
    if (e.closest && e.closest('[data-マイクなし], .nyu')) return false;
    if (e.hasAttribute('data-マイクあり') || e.classList.contains('nyu-欄')) return false;
    if (e.tagName !== 'TEXTAREA') { if (e.tagName !== 'INPUT') return false; var t = String(e.type || 'text').toLowerCase(); if (t !== 'text' && t !== 'search') return false; }
    return !e.offsetWidth || e.offsetWidth >= 110;
  }
  function 録ってる(e) { var 声 = e && 声々.get(e); return !!(声 && 声.録ってるか()); }
  function 作る() {
    玉 = 道具.部品.マイク(document.body, { 肌: 'dm-玉', 押す: function () {
      var e = 今の欄; if (!e) return;
      var 声 = 声々.get(e);
      if (!声) { try { 声 = 道具.入力.声を付ける(e, null, { 仮: 吹, 変わった: 玉を描く, 光る玉: function () { return 今の欄 === e ? 玉 : null; }, 浮く札: function (x) { 札たち.set(e, x); setTimeout(置く, 0); } }); } catch (x) { 道具.知らせ.出す('🎤 ' + (x.message || x)); return; } 声々.set(e, 声); }
      声.押す(); 置く();
    } }); 玉.hidden = true;
    吹 = document.createElement('div'); 吹.className = '土台-仮 dm-吹'; 吹.hidden = true; document.body.insertBefore(吹, 玉);
  }
  function 玉を描く() { // 声 は欄ごと、玉は1つ。いま付いている欄の様子だけを映す
    var 録 = 録ってる(今の欄); var 声 = 今の欄 && 声々.get(今の欄); 玉.setAttribute('data-録る', 録 ? '1' : ''); 玉.setAttribute('data-開く', 声 && 声.開いてるか() ? '1' : ''); 玉.setAttribute('data-届かず', 声 && 声.届かないか() ? '1' : ''); 玉.title = 録 ? 'とめる' : '声で書く'; 玉.setAttribute('aria-label', 録 ? '声で書くのを止める' : '声で書く');
    if (!録 && 次の欄) { var e = 次の欄; 次の欄 = null; setTimeout(function () { if (e.isConnected) 見せる(e); }, 0); }
  }
  // 欄の「見えている所」: 親の巻く箱・窓のへり・キーボードで切れた残り
  function 見える所(e) {
    var r = e.getBoundingClientRect(), v = window.visualViewport, a = { 左: Math.max(r.left, 0), 上: Math.max(r.top, v ? v.offsetTop : 0), 右: Math.min(r.right, window.innerWidth), 下: Math.min(r.bottom, v ? v.offsetTop + v.height : window.innerHeight) };
    for (var p = e.parentNode; p; p = p.parentNode || p.host) {
      if (p.nodeType !== 1 || p === document.body || p === document.documentElement) continue;
      var c = getComputedStyle(p); if (c.overflowX === 'visible' && c.overflowY === 'visible') continue;
      var q = p.getBoundingClientRect(); a.左 = Math.max(a.左, q.left); a.上 = Math.max(a.上, q.top); a.右 = Math.min(a.右, q.right); a.下 = Math.min(a.下, q.bottom);
    }
    return r.width && a.右 - a.左 >= 大 && a.下 - a.上 >= 30 ? a : null;
  }
  // 上に別の窓や札がかぶっている時は出さない（浮いて見えるので）
  function いちばん上か(e, x, y) {
    var 列 = document.elementsFromPoint(x, y); for (var i = 0; i < 列.length; i++) { var t = 列[i]; if (t === 玉 || 玉.contains(t) || t === 吹) continue; for (var n = e; n; n = n.parentNode || n.host) if (n === t) return true; return false; }
    return false;
  }
  function 置く() {
    var e = 今の欄; if (!e || !玉) return;
    var a = e.isConnected ? 見える所(e) : null, x, y;
    if (a) {
      var 低 = a.下 - a.上 < 大 + 14; x = Math.round(a.右 - 大 - (低 ? 1 : 6)); y = Math.round(低 ? (a.上 + a.下 - 大) / 2 : a.下 - 大 - 6);
      if (!録ってる(e) && !いちばん上か(e, x + 大 / 2, y + 大 / 2)) a = null;
    }
    if (!a && 録ってる(e)) { x = window.innerWidth - 大 - 10; y = window.innerHeight - 大 - 90; a = { 左: x - 220, 上: y, 下: y + 大 }; } // 録っている間は消さない: 欄が見えなくても 画面の右下で止められる
    if (!a) { 玉.hidden = true; 吹.hidden = true; return; }
    var L = x + 'px', T = y + 'px'; if (玉.style.left !== L) 玉.style.left = L; if (玉.style.top !== T) 玉.style.top = T;
    if (玉.hidden) 玉.hidden = false;
    [吹, 札たち.get(e)].forEach(function (p) {
      if (!p) return; p.style.left = Math.max(4, Math.min(window.innerWidth - 284, a.左)) + 'px';
      if (a.上 > 90) { p.style.top = 'auto'; p.style.bottom = Math.round(window.innerHeight - a.上 + 4) + 'px'; } else { p.style.bottom = 'auto'; p.style.top = Math.round(a.下 + 4) + 'px'; }
    });
  }
  function 色を写す(e) {
    var c = getComputedStyle(e), 地 = c.backgroundColor, 透 = /^rgba\(/.test(地) && parseFloat(地.split(',')[3]) < .5; // すけた欄は宿の面の色で
    玉.style.background = 透 ? '' : 地; 玉.style.color = c.color; 玉.style.borderColor = parseFloat(c.borderTopWidth) ? c.borderTopColor : '';
  }
  function 付ける(e) { if (前の余白 || !e.style) return; 前の余白 = { 欄: e, 値: e.style.getPropertyValue('padding-right'), 重: e.style.getPropertyPriority('padding-right') }; e.style.setProperty('padding-right', 大 + 6 + 'px', 'important'); if (e.style.height && e.scrollHeight > e.clientHeight + 2 && getComputedStyle(e).overflowY === 'hidden') e.style.height = e.scrollHeight + 4 + 'px'; } // 字の量で背が決まる欄は、折り返しが増えた分だけ伸ばす
  function 外す() { var m = 前の余白; 前の余白 = null; if (m) { if (m.値) m.欄.style.setProperty('padding-right', m.値, m.重); else m.欄.style.removeProperty('padding-right'); } }
  function 見せる(e) {
    if (!使うか()) { やめる(); return; }
    if (!玉) 作る();
    if (e !== 今の欄) {
      if (録ってる(今の欄) && 今の欄.isConnected) { 次の欄 = e; return; } // 録っている欄があるうちは 🎤 をそこに置いたまま。止めたら移る
      外す(); 吹.hidden = true; 今の欄 = e; 付ける(e); 色を写す(e); 玉を描く();
    }
    次の欄 = null; 見えない = 0; 置く();
    if (!見張り) 見張り = setInterval(見回る, 300);
  }
  // 出ている間だけ、欄について行く（キーボード・窓の動き・字が増えた時）。欄がなくなったら・長く見えなければ休む（さわれば また出る）
  function 見回る() {
    if (document.hidden) return; if (今の欄 && !今の欄.isConnected && 録ってる(今の欄)) 声々.get(今の欄).止める(); // 欄が片づけられた: 止めて、話した字は ホワイトボード へ（入力欄がする）
    置く();
    if (!今の欄 || (!今の欄.isConnected && !録ってる(今の欄))) { やめる(); return; }
    見えない = 玉.hidden ? 見えない + 1 : 0; if (見えない > 200 && !録ってる(今の欄)) やめる();
  }
  function やめる() { clearInterval(見張り); 見張り = 0; 外す(); 今の欄 = 次の欄 = null; if (玉) 玉.hidden = true; if (吹) 吹.hidden = true; }
  // 影の中（古い塊）の欄も拾う: 影の外では host に変わるので、本当の的は composedPath の先頭
  function さわった(ev) {
    var t = ev.composedPath ? ev.composedPath()[0] : ev.target;
    if (文字の欄か(t)) 見せる(t);
    else if (ev.type === 'focusin' && 今の欄 && t && t.nodeType === 1 && (t.hasAttribute('data-マイクあり') || t.classList.contains('nyu-欄')) && !録ってる(今の欄)) やめる(); // 自分の 🎤 を持つ欄へ移ったら二重に出さない
  }
  ['focusin', 'click', 'input'].forEach(function (k) { document.addEventListener(k, さわった, true); });
  var 予約 = 0; function あとで置く() { if (今の欄 && !予約) 予約 = requestAnimationFrame(function () { 予約 = 0; 置く(); }); }
  window.addEventListener('scroll', あとで置く, true); window.addEventListener('resize', あとで置く);
  if (window.visualViewport) { window.visualViewport.addEventListener('resize', あとで置く); window.visualViewport.addEventListener('scroll', あとで置く); }
  }
  return { 作る: 作る };
});
// ==== ここまで ====
})(typeof window === 'object' ? window : this);
// つなぎ（部品表.json に書いてある、この作品だけの分。物 = 上の部品）
(function (物) {
土台.塊を登録({ 名前: 'どこでもマイク', 版: 'v4', 道具: ['入力', 'しまう', '知らせ', '部品'], 席: 'なし', 聞く: [], 出す: [] }, function (道具) { 物.作る(道具); });
})(typeof module === 'object' && module.exports ? module.exports : window.どこでもマイク);
