// ⚠ 機械が写した物。ここを直さない。本物は骨組みの棚の部品「指の払い」（版 4d677422bd）。直すのも新しくするのも骨組みで: node dasu.js 取りこむ
(function (世) {
var 土台 = { 部品を置く: function (札, 作り) {
  var 借り = {}; (札.借りる || []).forEach(function (n) { Object.defineProperty(借り, n, { get: function () { return typeof module === 'object' && module.exports ? require('./' + n + '.js') : 世[n]; } }); });
  var 道具 = { 借り: 借り }, 物 = 作り(道具);
  if (typeof module === 'object' && module.exports) module.exports = 物; else 世[札.名前] = 物;
} };
// ==== ここから 部品の中身（そのまま） ====
// 指の払い（棚）: スマホで画面を左右に払うと 戻る・進む。横に流れる物の上では じゃまをしない
//   借り.指の払い(見る所の要素, function (段, 値) { if (段 === '終') … });
//  横へ払ったかどうかを見分けるだけの係。払ったあとの動き（画面が指について動く・戻る／進む）は 借りた側が決める
//  ・中身が先: 横に流れる物の上では、その向きに まだ動ける間は 中身の物。端まで行っていたら、速い払い（シュッ）だけ こちらの物（速: true）
//  ・自分で指を使う所（touch-action が none／pan-y、打つ欄、絵を描く板、動画）と、字を選んでいる時は 始めない
// 根 = 見張る所、出す(段, 値) = 始 {x, y, 手: 1右／-1左, 速} → 動 横の動き → 終 か や（やめた）
// ★ この関数は 字にして（String で）切り離した枠の中へ渡す使い方がある。外の名（道具・借り）を中で使わない。時刻も Date.now のまま
// 売り物に: 使ってよい（素材なし・うちで書いた物）
土台.部品を置く({ 名前: '指の払い', 役: 'スマホで画面を左右に払うと 戻る・進む。横に流れる物の上では じゃまをしない', 道具: [] }, function () {
  return function (根, 出す) {
  'use strict'; var p = null;
  function 流れ(t) { // null = 中の操作に任せる。[] = 何も流れない。[[物, 始めの位置], …] = 横に流れる物の上
    var 列 = []; for (var e = t; e && e.nodeType === 1; e = e.parentElement) {
      if (e.matches('input,textarea,select,video,iframe,[contenteditable="true"],[contenteditable=""]') || (e.tagName === 'CANVAS' && !e.closest('button'))) return null;
      var c = getComputedStyle(e), 触 = c.touchAction || ''; if (触 === 'none' || (/pan-y/.test(触) && !/pan-x/.test(触))) return null;
      if (e.scrollWidth > e.clientWidth + 2 && (/auto|scroll/.test(c.overflowX) || (e === document.scrollingElement && !/hidden|clip/.test(c.overflowX) && !(document.body && /hidden|clip/.test(getComputedStyle(document.body).overflowX))))) 列.push([e, e.scrollLeft]);
      if (e === 根) break;
    } return 列;
  }
  function やめる() { var q = p; p = null; if (q && q.横) 出す('や'); }
  根.addEventListener('touchstart', function (e) {
    やめる(); if (e.touches.length !== 1) return; try { var 選 = getSelection(); if (選 && !選.isCollapsed && String(選)) return; } catch (x) { }
    var t = e.touches[0], 列 = 流れ(e.target); if (列) p = { x: t.clientX, y: t.clientY, 横x: t.screenX, 縦y: t.screenY, 時: Date.now(), 列: 列, 横: false };
  }, { capture: true, passive: true }); // 選ぶ間のページは 指の出来事を先に止めるので、いちばん外で先に見る
  根.addEventListener('touchmove', function (e) {
    if (!p) return; if (e.touches.length !== 1) { やめる(); return; } var t = e.touches[0], dx = t.screenX - p.横x, dy = t.screenY - p.縦y;
    if (!p.横) {
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return; var 手 = dx > 0 ? 1 : -1;
      if (Math.abs(dx) < Math.abs(dy) * 1.4 || Date.now() - p.時 > 600 || e.defaultPrevented || p.列.some(function (x) { return 手 > 0 ? x[1] > 1 : x[1] < x[0].scrollWidth - x[0].clientWidth - 1; })) { p = null; return; }
      p.横 = true; 出す('始', { x: p.x, y: p.y, 手: 手, 速: p.列.length > 0 });
    }
    if (e.cancelable) e.preventDefault(); 出す('動', dx);
  }, { passive: false });
  根.addEventListener('touchend', function () { var q = p; p = null; if (q && q.横) 出す('終'); }, { capture: true, passive: true });
  根.addEventListener('touchcancel', やめる, { capture: true, passive: true });
};
});
// ==== ここまで ====
})(typeof window === 'object' ? window : this);
