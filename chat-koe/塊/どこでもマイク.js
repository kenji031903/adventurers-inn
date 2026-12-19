// どこでもマイク（版1 12-19 ケンジ「マイクめちゃくちゃいい。100の目標とか絵日記とか、いつでも使いたい」「ワンクリックで呼び出したいけど、目立つのは嫌」）
//   宿の中の字を打つ欄（textarea・ふつうの文字の欄。古い塊の影の中も）に触れている間だけ、欄の右下のすみに小さな 🎤 が浮かぶ。
//   押すとその欄に 宿のマイク（入力欄の 声を付ける。話しているそばから灰色の字・止めると字に）。欄から離れると消える。
//   自分の 🎤 をもう持っている欄（チャット・メモ・ボード = data-マイクあり）と、合言葉・数字・日付の欄には出さない（data-マイクなし でも出さない）。
//   設定: しまう 'どこでもマイク' = false で出さない（⚙ の 宿のこと）
土台.塊を登録({ 名前: 'どこでもマイク', 版: 'v1', 道具: ['入力', 'しまう', '知らせ'], 席: 'なし', 聞く: [], 出す: [] }, function (道具) {
  var 玉 = null, 吹 = null, 今の欄 = null, 声々 = typeof WeakMap === 'function' ? new WeakMap() : null, 離す針 = 0;
  function 使うか() { return 道具.しまう.読む('どこでもマイク', true) !== false; }
  function 文字の欄か(e) {
    if (!e || e.nodeType !== 1 || e.disabled || e.readOnly) return false;
    if (e.closest && e.closest('[data-マイクなし], .nyu')) return false;
    if (e.hasAttribute('data-マイクあり') || e.classList.contains('nyu-欄')) return false;
    if (e.tagName === 'TEXTAREA') return true;
    if (e.tagName !== 'INPUT') return false;
    var t = String(e.type || 'text').toLowerCase();
    return t === 'text' || t === 'search' || t === '';
  }
  function 作る() {
    玉 = document.createElement('button'); 玉.type = 'button'; 玉.className = 'dm-玉'; 玉.textContent = '🎤'; 玉.hidden = true;
    玉.setAttribute('aria-label', '声で書く'); 玉.setAttribute('data-マイクなし', '');
    吹 = document.createElement('div'); 吹.className = '土台-仮 dm-吹'; 吹.hidden = true;
    // 押しても欄から目を離さない（スマホでキーボードが閉じないように）
    玉.addEventListener('pointerdown', function (e) { e.preventDefault(); });
    玉.addEventListener('mousedown', function (e) { e.preventDefault(); });
    玉.addEventListener('click', function () {
      if (!今の欄) return;
      var 声 = 声々 ? 声々.get(今の欄) : null;
      if (!声) { try { 声 = 道具.入力.声を付ける(今の欄, 玉, { 仮: 吹 }); } catch (e) { 道具.知らせ.出す('🎤 ' + (e.message || e)); return; } if (声々) 声々.set(今の欄, 声); }
      声.押す(); 置く();
    });
    document.body.appendChild(吹); document.body.appendChild(玉);
  }
  function 置く() {
    if (!今の欄 || !玉) return;
    var r = 今の欄.getBoundingClientRect();
    if (!r.width || r.bottom < 0 || r.top > window.innerHeight) { 玉.hidden = true; return; }
    var 小 = r.height < 44, x = Math.min(window.innerWidth - 34, r.right - (小 ? 32 : 30)), y = 小 ? r.top + (r.height - 26) / 2 : r.bottom - 30;
    玉.style.left = Math.max(2, x) + 'px'; 玉.style.top = Math.max(2, y) + 'px'; 玉.hidden = false;
    吹.style.left = Math.max(4, Math.min(window.innerWidth - 244, r.left)) + 'px'; 吹.style.top = Math.max(4, r.top - 34) + 'px';
  }
  function 見せる(e) {
    if (!使うか()) return;
    if (!玉) 作る();
    var 前 = 今の欄 && 声々 ? 声々.get(今の欄) : null;
    if (前 && e !== 今の欄 && 前.録ってるか()) return; // 録っている欄があるうちは 🎤 をそこに置いたまま
    clearTimeout(離す針); 今の欄 = e; 置く();
  }
  function 隠す() {
    clearTimeout(離す針);
    離す針 = setTimeout(function () {
      var 声 = 今の欄 && 声々 ? 声々.get(今の欄) : null;
      if (声 && 声.録ってるか()) return; // 録っている間は消さない
      if (玉) 玉.hidden = true; if (吹) 吹.hidden = true; 今の欄 = null;
    }, 250);
  }
  // 影の中（古い塊）の欄も拾う: focusin は影の外では host に変わるので、本当の的は composedPath の先頭
  document.addEventListener('focusin', function (ev) {
    var t = ev.composedPath ? ev.composedPath()[0] : ev.target;
    if (文字の欄か(t)) 見せる(t); else if (t !== 玉) 隠す();
  }, true);
  document.addEventListener('focusout', function (ev) {
    var t = ev.composedPath ? ev.composedPath()[0] : ev.target;
    if (t === 今の欄) 隠す();
  }, true);
  window.addEventListener('scroll', function () { if (今の欄 && 玉 && !玉.hidden) 置く(); }, true);
  window.addEventListener('resize', function () { if (今の欄 && 玉 && !玉.hidden) 置く(); });
  if (window.visualViewport) window.visualViewport.addEventListener('resize', function () { if (今の欄 && 玉 && !玉.hidden) 置く(); });
});
