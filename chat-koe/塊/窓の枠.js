// ⚠ 機械が写した物。ここを直さない。本物は骨組みの棚の部品「窓の枠」（版 9de64922d8）。直すのも新しくするのも骨組みで: node dasu.js 取りこむ
(function (世) {
var 土台 = { 部品を置く: function (札, 作り) {
  var 借り = {}; (札.借りる || []).forEach(function (n) { Object.defineProperty(借り, n, { get: function () { return typeof module === 'object' && module.exports ? require('./' + n + '.js') : 世[n]; } }); });
  var 道具 = { 借り: 借り }, 物 = 作り(道具);
  if (typeof module === 'object' && module.exports) module.exports = 物; else 世[札.名前] = 物;
} };
// ==== ここから 部品の中身（そのまま） ====
// 窓の枠（棚）: 画面の中の窓（動かす・大きさ・最大）
// 窓の枠 版24（01-02）: □ の 全画面⇄窓 を画面ごとに覚え、次もその形で開く（しまう '満-窓の名'）。はじめは 全画面、決めの 初めの窓 にある画面だけ 小さい窓から。版20 の「開くたびに最大」は ここで終わり
//   自分で動かした窓は、その場所のまま開く。しまうと 窓がタブへ縮んで飛ぶ。タブは左右どちらの端にも付く（引き方は 土台の木札にする）
//   タブが増えたら 側ごとに5つ（狭い画面で全画面の窓が開いている間は1つ）まで見せ、残りは「＋n」1枚に。押すと全部並び「▴」でたたむ。録っている窓のタブには赤い印（窓.赤く）
// 窓の枠 版23（01-02）: 帯（‹・題・共有・― □ ✕）は、どの窓でも いちばん下。上から 中身 → 帯 → 重ねの札の段。画面が下に持つ物（欄・ボタンの列）は 帯のすぐ上に来る
// 窓の枠 版22（01-02）: 道具の2段を持つ画面（data-二段）の 小さい形は、まだ手で動かしていない時、窓の上の端を 置き場のいちばん上へ寄せる（下の端はそのまま。大きさを手で決めた窓は 高さも変えない）
// 窓の枠 版21（12-29）: 帯の右に 共有（― □ ✕ の左・どの窓でも同じ所）。出すのは 渡す物を言った窓だけ: 着せる({ 共有: 押した時 }) と 窓.共有を見せる(true)
// 窓の枠 版20（12-28 頼み「ウィンドウは最初は最大サイズで開くように、全部の画面」）: 開くたびに 最大（席いっぱい・隙間なし）から。□ か 帯を2回押した時だけ 小さい形（前に自分で決めた 場所と大きさ）になる。
//   しまって（―）戻した時と、重ねた札で替えた時は、その時の大きさのまま。指の画面では、最大の窓は 画面のいちばん上まで届かせる（帯の上に 時計の分のすき間を取る。骨組み.css の --窓の上）
// 窓の枠 版19（12-27）: 題の帯のすぐ下に 札の段（上の段）。1つに重ねたボタンの札を 土台 がここに描く。窓を替えても 同じ場所・同じ大きさで続くように、形を写す → 継ぐ
//   パソコンでチャットを開いている間、窓は 土台の 窓の席（画面の幅から1か所で決まる）に入る。席より大きい窓は 席いっぱい、小さい窓は 大きさそのままで席の中へ。
//   元の形（形・最大）は変えない・覚え直さないので、チャットを閉じれば元どおり。並んでいる間に手で動かした・大きさを変えた形は、チャットを閉じるか 半分⇔全画面 が替わるまで（チャットの下へは入らない）。
//   □ は 全画面なら 席 ⇔ チャットの左ぜんぶ、手で変えた後なら 席にもどす。替える所が無い時は □ を出さない
//   v243 の 窓の枠 と同じ: 上の帯を引くと上へ伸びる（2回押しで最大／元）、左の ✣ を引くと窓が動く。はじめの形も v243 と同じ（スマホは横いっぱい、パソコンは真ん中に6割）
// 窓の枠（版5: 窓は開くたびに画面の真ん中に出る。大きさは覚えたまま。最小化から戻すときは元の場所）
// 窓の枠（版4: 左の札を1枚ずつ上下に引いて動かせる・場所を窓ごとに覚える・見た目は木の板にランタン）
// 窓の枠（版3: 狭い画面でも横の大きさを変えられる・窓ごとに前回の形を覚え、初めての窓は最後に使った形で開く・窓は画面のいちばん上（見出し）までかぶってよい）
// 窓の枠（版2: 中身は wk-中 の中で必ず一番下までスクロールできる／左の札の列は長押しでつかんで動かせる。場所を覚える）
//  ・窓は 動かせる（上の帯を引く）・大きさを変えられる（右下の角を引く）・帯を2回押すと最大／元にもどる
//  ・― で最小化すると、左のはし（🏮 ランタンの反対側）に札（木の板にランタン）が出る。札を押すと元の場所にもどる。札は上下に引いて動かせて、場所を覚える
//  ・✕ で閉じる。上の札をもう一度押すと開く。触った窓がいちばん上に来る
//  ・窓で開くのは台帳で 窓: true の塊（メニューの中身）。タブのページはいつも後ろにいて、窓を開いたまま字を打てる
//  ・窓の形（場所と大きさ）は ページごとに しまう に覚える（版3: 狭い画面でも横も変えられる。はじめは横いっぱい）
// どのページの窓も、ここの 着せる から生まれる（横）。土台は この口があれば窓で、なければ今までどおり全画面で見せる
// 使い方: 借り.窓の枠.作る(道具)。道具 … しまう{ 読む・書く }、画面{ 木札にする・話すの幅・窓の席・窓の枠を預ける }
// 売り物に: 使ってよい（素材なし・うちで書いた物）
土台.部品を置く({ 名前: '窓の枠', 役: '画面の中の窓（動かす・大きさ・最大）', 道具: [] }, function () {
  // 決め（無くてよい） = { 移る: [窓の名…] 題に ▴ と data-移る を付ける窓（押した後は 使う側）, 共有の字: 帯の共有の印（無ければ「共有」）, 初めの窓: [窓の名…] 全画面でなく小さい窓から開く画面, 知らせる: function (文) □ の後のひとこと }
  function 作る(道具, 決め) {
    決め = 決め || {};
  var 狭い幅 = 700, 最小幅 = 220, 最小高 = 140, 二度押しms = 320, 上の番 = 10;
  //   上下に引いて動かす・場所の覚え・キーボードをよけるのも、ランタンと同じ1つの仕組み。ここが持つのは、窓の印と、窓ごとの場所の鍵（しまう '札-窓の名'・横は '札横-窓の名'）だけ
  var 札置き = document.createElement('div'); 札置き.className = 'wk-札置き'; document.body.appendChild(札置き);
  var 札の間 = 72, 札の基 = (道具.しまう.読む('札の場所', null) || {}).y; // 版3の列の場所があれば、はじめの札はそこから
  // 覚えた場所がない札は、ほかの札と重ならない所へ
  function 空いた所() {
    var H = Math.max(1, window.innerHeight), 他 = Array.prototype.map.call(札置き.querySelectorAll('.wk-左の札'), function (b) { return +b.getAttribute('data-y'); }), y = typeof 札の基 === 'number' && isFinite(札の基) ? 札の基 : 0.4;
    for (var n = 0; n < 12 && 他.some(function (v) { return Math.abs(v - y) * H < 札の間 - 6; }); n++) { y += 札の間 / H; if (y > 0.92) y = 0.08; }
    return y;
  }
  function 札を作る(名, 絵, 押す) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'wk-左の札'; b.title = 名; b.setAttribute('aria-label', 名 + 'を開く');
    var 印 = document.createElement('span'); 印.className = 'wk-札の絵'; 印.textContent = 絵 || '🗔'; b.appendChild(印);
    var はじめ = 空いた所(); 札置き.appendChild(b);
    b.wk番 = ++札の番;
    b.wk手 = 道具.画面.木札にする(b, { 名: '札-' + 名, 端: '左', はじめ: はじめ, 読む: function (向) { return 道具.しまう.読む((向 === '横' ? '札横-' : '札-') + 名, null); }, 書く: function (向, y) { 道具.しまう.書く((向 === '横' ? '札横-' : '札-') + 名, y); }, 押す: 押す, 置いた: function () { b.wk番 = ++札の番; 広げ = ''; 束ねる(); } });
    束ねる(); return b;
  }
  // 多い時は束ねる。見せるのは 新しくしまった物から
  var 札の番 = 0, 広げ = '', 束ね中 = false, ほか = {}, 窓たち = [];
  function ほかの札(側) {
    if (ほか[側]) return ほか[側];
    var b = document.createElement('button'); b.type = 'button'; b.className = '木札 wk-ほか'; b.hidden = true; b.tabIndex = -1; b.setAttribute('data-端', 側);
    b.onclick = function () { 広げ = 広げ === 側 ? '' : 側; 束ねる(); };
    札置き.appendChild(b); return (ほか[側] = b);
  }
  function 束ねる() {
    if (束ね中) return; 束ね中 = true;
    var 満 = 狭いか() && 窓たち.some(function (f) { return f(); }), 変 = false, 全 = Array.prototype.slice.call(札置き.querySelectorAll('.wk-左の札')), 出 = {};
    ['左', '右'].forEach(function (側) {
      var 列 = 全.filter(function (b) { return b.getAttribute('data-端') === 側; }).sort(function (a, b) { return b.wk番 - a.wk番; }), 数 = 列.length > (満 ? 1 : 5) ? (満 ? 1 : 5) : 列.length, 残 = 列.length - 数, 開 = 広げ === 側 && 残 > 0;
      if (!残 && 広げ === 側) 広げ = '';
      列.forEach(function (b, n) { var 畳 = n >= 数 && !開; if (畳 !== b.hasAttribute('data-畳')) { 変 = true; if (畳) b.setAttribute('data-畳', ''); else b.removeAttribute('data-畳'); } if (!開 && b.wk見せ) { b.wk見せ = false; b.見せる所(null); 変 = true; } });
      出[側] = { 列: 列, 数: 数, 残: 残, 開: 開 };
    });
    if (変 && 道具.画面.木札をほどく) 道具.画面.木札をほどく();
    ['左', '右'].forEach(function (側) {
      var o = 出[側], b = ほか[側]; if (!o.残) { if (b) b.hidden = true; return; }
      b = ほかの札(側); var H = Math.min(window.innerHeight, 道具.画面.木札の底 ? 道具.画面.木札の底(側) + 38 : window.innerHeight), 中 = function (x) { return parseFloat(x.style.top) + 30; }, y;
      if (o.開) {
        var 灯 = document.querySelector('.土台-灯'), 灯r = 灯 && 灯.getAttribute('data-端') === 側 ? 灯.getBoundingClientRect() : null, 灯中 = 灯r && 灯r.width ? 灯r.top + 灯r.height / 2 : -999;
        var 数2 = o.列.length + (灯中 > 0 ? 2 : 0), 間 = Math.min(66, (H - 84) / 数2); y = 挟む(Math.min.apply(null, o.列.slice(0, o.数).map(中)), 38, Math.max(38, H - 42 - 間 * 数2));
        var 次 = function () { if (Math.abs(y - 灯中) < 間) y = 灯中 + 間; return y; }; // 灯のある所は飛ばす
        o.列.forEach(function (x) { x.wk見せ = true; x.見せる所(次()); y += 間; }); 次();
      } else { y = Math.max.apply(null, o.列.slice(0, o.数).map(中)) + 66; if (道具.画面.木札の空き) y = 道具.画面.木札の空き(側, y); }
      b.style.top = Math.round(y - 30) + 'px'; b.textContent = o.開 ? '▴' : '＋' + o.残; b.setAttribute('aria-label', o.開 ? 'たたむ' : 'あと' + o.残 + 'つ見せる'); b.hidden = false;
      if (!o.開 && o.列.slice(o.数).some(function (x) { return x.hasAttribute('data-赤'); })) b.setAttribute('data-赤', ''); else b.removeAttribute('data-赤');
    });
    束ね中 = false;
  }
  window.addEventListener('木札が動いた', 束ねる);
  document.addEventListener('pointerdown', function (e) { if (広げ && !(e.target.closest && e.target.closest('.木札'))) { 広げ = ''; 束ねる(); } }, true);
  // 窓の開け閉め・置き場が変わったら、帯（‹ や ✕）に重なるタブを よけ直す。1こまに1回だけ
  var ほどき待ち = false;
  function ほどく後で() { if (ほどき待ち || !道具.画面.木札をほどく || !札置き.firstChild || typeof window.requestAnimationFrame !== 'function') return; ほどき待ち = true; window.requestAnimationFrame(function () { ほどき待ち = false; 道具.画面.木札をほどく(); }); }
  // しまう時、うすい板が タブの所へ縮んで飛ぶ。窓そのものは 押した瞬間に消えている（板は 行き先を知らせるだけ。まとめてしまう時は出さない）
  function 飛ばす(r, 札) {
    var t = 札.getBoundingClientRect(), 手 = 道具.画面.木札の手 || {}; if (手.すぐ || !r.width || !t.width || !document.body.animate || !道具.画面.木札を動かすか || !道具.画面.木札を動かすか()) return;
    var e = document.createElement('div'), 長 = 手.しまう || 230; e.className = 'wk-飛ぶ'; e.setAttribute('aria-hidden', 'true'); document.body.appendChild(e);
    function 形(q, 丸) { return { left: q.left + 'px', top: q.top + 'px', width: q.width + 'px', height: q.height + 'px', borderRadius: 丸 }; }
    e.animate([Object.assign(形(r, '26px'), { opacity: .35 }), Object.assign(形(t, '16px'), { opacity: .15 })], { duration: 長, easing: 手.しまう形 || 'ease', fill: 'forwards' }); setTimeout(function () { e.remove(); }, 長);
  }
  // 開く時、押したタブの所から 窓の形へ広がり、少し行き過ぎて 落ち着く。窓は初めから本物なので、動いている間も 中を押せる
  function 広がる(箱, t) {
    var 手 = 道具.画面.木札の手 || {}, r = 箱.getBoundingClientRect(); if (!箱.animate || !t || !t.width || !r.width || !道具.画面.木札を動かすか) return;
    if (!道具.画面.木札を動かすか()) { 箱.animate([{ opacity: .5 }, { opacity: 1 }], { duration: 90 }); return; }
    function 形(x, y, w, h) { return 'translate(' + (x - r.left) + 'px,' + (y - r.top) + 'px) scale(' + w / r.width + ',' + h / r.height + ')'; }
    var 余 = .012, 右か = t.left + t.width / 2 > r.left + r.width / 2;
    箱.animate([
      { transformOrigin: '0 0', transform: 形(t.left, t.top, t.width, t.height), opacity: .5, easing: 手.開く形 || 'ease-out' },
      { offset: .68, transformOrigin: '0 0', transform: 形(r.left - r.width * 余 * (右か ? 2 : 0), r.top - r.height * 余, r.width * (1 + 余 * 2), r.height * (1 + 余 * 2)), opacity: 1, easing: 'ease-in-out' },
      { transformOrigin: '0 0', transform: 'none', opacity: 1 }], { duration: 手.開く || 300 });
  }
  var よけ手 = [];
  function 話すの幅() { return document.documentElement.hasAttribute('data-話す') && !狭いか() ? 道具.画面.話すの幅() : 0; }
  if (typeof MutationObserver === 'function') new MutationObserver(function () { よけ手.forEach(function (f) { try { f(); } catch (e) { } }); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-話す'] });
  function 挟む(v, 下, 上) { return Math.min(上, Math.max(下, v)); }
  function 狭いか() { return window.innerWidth < 狭い幅; }
  function 既定(狭い) { return 狭い ? { x: 0, y: 0.06, w: 1, h: 0.88 } : { x: 0.2, y: 0.08, w: 0.6, h: 0.84 }; } // v243 の wk既定の形
  function 初めの形(親) { var W = Math.max(1, 親.clientWidth), h = Math.min(0.66, Math.max(0.44, 300 / Math.max(1, 親.clientHeight))); return 狭いか() ? { x: 14 / W, y: 0.34, w: (W - 90) / W, h: h } : { x: 0.32, y: 0.22, w: 0.36, h: 0.56 }; } // 小さい窓から開く画面の、はじめの形（横に すき間を残す。背の低いスマホでも 300px は取る）
  function 整える(f, 親) {
    var W = Math.max(1, 親.clientWidth), H = Math.max(1, 親.clientHeight), 狭い = 狭いか(), 既 = 既定(狭い);
    f = f && typeof f === 'object' ? f : {};
    var r = { x: isFinite(f.x) ? f.x : 既.x, y: isFinite(f.y) ? f.y : 既.y, w: isFinite(f.w) ? f.w : 既.w, h: isFinite(f.h) ? f.h : 既.h };
    r.w = 挟む(r.w, Math.min(1, 最小幅 / W), 1); r.h = 挟む(r.h, Math.min(1, 最小高 / H), 1);
    r.x = 挟む(r.x, 0, 1 - r.w); r.y = 挟む(r.y, 0, 1 - r.h);
    return r;
  }
  function 着せる(箱, o) {
    o = o || {};
    var 名 = String(o.名前 || '窓'), 親 = 箱.parentNode, 小窓から = (決め.初めの窓 || []).indexOf(名) >= 0, 覚 = 道具.しまう.読む('形2-' + 名, null), 形 = 整える(覚 || (小窓から ? 初めの形(親) : 道具.しまう.読む('形2-前回', null)), 親), 最大 = false, 状態 = '閉じ', 札 = null, 手で = false, 寄せ前 = null, 赤 = false, 置き場所 = !!(覚 && 覚.手);
    箱.setAttribute('data-窓', '枠');
    var 帯 = document.createElement('div'); 帯.className = 'wk-帯';
    var 題 = document.createElement('span'); 題.className = 'wk-題'; 題.textContent = (o.絵 ? o.絵 + ' ' : '') + 名; if ((決め.移る || []).indexOf(名) >= 0) { 題.setAttribute('data-移る', 名); 題.textContent += ' ▴'; }
    var 小 = document.createElement('button'); 小.className = 'wk-ボ'; 小.textContent = '―'; 小.setAttribute('aria-label', '最小化');
    var 大 = document.createElement('button'); 大.className = 'wk-ボ'; 大.textContent = '□'; 大.setAttribute('aria-label', '最大化');
    var 閉 = document.createElement('button'); 閉.className = 'wk-ボ wk-閉'; 閉.textContent = '✕'; 閉.setAttribute('aria-label', '閉じる');
    var 十字 = document.createElement('button'); 十字.type = 'button'; 十字.className = 'wk-動かす'; 十字.textContent = '✣'; 十字.setAttribute('aria-label', '窓を動かす');
    if (typeof o.戻る === 'function') { var 戻 = document.createElement('button'); 戻.type = 'button'; 戻.className = 'wk-ボ wk-戻る'; 戻.textContent = '‹'; 戻.setAttribute('aria-label', '戻る'); 戻.title = '戻る（1つ前の窓・メニュー）'; 戻.onclick = function (e) { e.stopPropagation(); o.戻る(); }; 帯.appendChild(戻); }
    帯.appendChild(題); 帯.appendChild(小); 帯.appendChild(大); 帯.appendChild(閉); // 版11: ✣ は帯に出さない（帯そのものが つかむ所）
    箱.appendChild(帯);
    var 角 = document.createElement('div'); 角.className = 'wk-角'; 角.setAttribute('aria-hidden', 'true'); 箱.appendChild(角);
    var へり = ['右', '下', '左', '左下', '上', '左上', '右上'].map(function (向き) { var e = document.createElement('div'); e.className = 'wk-へり'; e.setAttribute('data-向き', 向き); e.setAttribute('aria-hidden', 'true'); 箱.appendChild(e); return e; });
    // 中身はぜんぶ wk-中 に入れる。ここだけがスクロールするので、帯は動かず、下の端まで必ず見える
    var 中 = document.createElement('div'); 中.className = 'wk-中'; 箱.insertBefore(中, 帯);
    var 段 = document.createElement('div'); 段.className = 'wk-上の段'; 段.hidden = true; 段.setAttribute('data-払いなし', ''); 箱.insertBefore(段, 角);
    function 中へ() { Array.prototype.slice.call(箱.childNodes).forEach(function (n) { if (n !== 帯 && n !== 段 && n !== 角 && n !== 中 && へり.indexOf(n) < 0) 中.appendChild(n); }); }
    中へ();
    if (typeof MutationObserver === 'function') new MutationObserver(中へ).observe(箱, { childList: true });
    var 並 = null;
    function 席() { var s = 道具.画面.窓の席 && 道具.画面.窓の席(); if (!s) { 並 = null; return null; } if (並 && 並.分 !== s.分) 並 = null; return s; }
    function 並びの形(s) {
      var W = Math.max(1, 親.clientWidth), 左0 = 親.getBoundingClientRect().left, 右 = (s.右 - 左0) / W, 左 = (s.左 - 左0) / W, 大 = 並 && 並.大;
      if (並 && 並.手) { var t = 並.手, w = Math.min(t.w, 右); return { x: 挟む(t.x, 0, 右 - w), y: t.y, w: w, h: t.h, 満: '' }; }
      if (大 === '全') return { x: 0, y: 0, w: 右, h: 1, 満: '覆' };
      if (大 === '席' || 最大 || 形.w > 右 - 左 + 0.001) return { x: 左, y: 0, w: 右 - 左, h: 1, 満: s.分 ? '席' : '覆' };
      return { x: 形.x >= 左 && 形.x + 形.w <= 右 ? 形.x : 左 + (右 - 左 - 形.w) / 2, y: 形.y, w: 形.w, h: 形.h, 満: '' };
    }
    function 今の形() { var s = 席(); return s ? 並びの形(s) : 形; }
    // 覚えた形が もう画面いっぱいなら、□ を押しても変わらないので、はじめの形にする（覚えた物は 手で動かすまで書きかえない）
    function 小さい形に() { if (形.w > 0.97 && 形.h > 0.97) 形 = 整える({}, 親); if (!手で && !置き場所 && !小窓から && 箱.hasAttribute('data-二段')) { if (!道具.しまう.読む('形2-' + 名, null) && 寄せ前 == null) { 寄せ前 = 形.h; 形.h = Math.min(1, 形.y + 形.h); } 形.y = 0; } }
    // 最大の時の右はし。並べる席は無いが チャットの横に広く空いている画面（横に長い小窓）だけ、チャットの手前まで
    function 最大の幅() { var C = 話すの幅(), 空き = C ? window.innerWidth - C - 親.getBoundingClientRect().left : 0; return 空き >= 640 ? 空き + 'px' : '100%'; }
    function 大きさを替える() { // □ と、帯を2回押した時
      var s = 席(); if (!s) { 最大 = !最大; 道具.しまう.書く('満-' + 名, 最大); if (!最大) 小さい形に(); 置く(); if (決め.知らせる) 決め.知らせる(最大 ? '広げたよ。次もこの形で開くね' : '窓にしたよ。うしろも触れる。次もこの形で開くね'); return; }
      var 満 = 並びの形(s).満; 並 = !満 ? { 分: s.分, 大: '席' } : 満 === '席' ? { 分: s.分, 大: '全' } : null; 置く();
    }
    var 満前 = false;
    function 満か() { return 状態 === '開き' && 最大; }
    function 満を見る() { if (満か() !== 満前) { 満前 = !満前; 束ねる(); } ほどく後で(); } // 全画面の窓が開いている間だけ、タブを1枚に
    窓たち.push(満か);
    function 置く() { 形を当てる(); 満を見る(); if (o.置いた) o.置いた(); }
    function 形を当てる() {
      var s = 席(), f;
      if (s) {
        f = 並びの形(s); 箱.removeAttribute('data-最大'); 箱.setAttribute('data-席', f.満 || '中');
        箱.style.left = (f.x * 100) + '%'; 箱.style.top = (f.y * 100) + '%'; 箱.style.width = (f.w * 100) + '%'; 箱.style.height = (f.h * 100) + '%';
        大.hidden = f.満 === '覆' && !s.分 && (最大 || 形.w > f.w); return; // 画面半分で もう いっぱい
      }
      箱.removeAttribute('data-席'); 大.hidden = false; 大.title = 最大 ? '小さくする' : '最大にする';
      if (最大) { 箱.style.left = '0'; 箱.style.top = 'calc(0px - var(--窓の上, 0px))'; 箱.style.width = 最大の幅(); 箱.style.height = 'calc(100% + var(--窓の上, 0px))'; 箱.setAttribute('data-最大', '1'); return; }
      箱.removeAttribute('data-最大');
      箱.style.left = (形.x * 100) + '%'; 箱.style.top = (形.y * 100) + '%'; 箱.style.width = (形.w * 100) + '%'; 箱.style.height = (形.h * 100) + '%';
    }
    function 覚える() { var f = { x: +形.x.toFixed(4), y: +形.y.toFixed(4), w: +形.w.toFixed(4), h: +形.h.toFixed(4) }; 置き場所 = true; 道具.しまう.書く('形2-' + 名, { x: f.x, y: f.y, w: f.w, h: f.h, 手: 1 }); 道具.しまう.書く('形2-前回', f); }
    function 前へ() { if (上の番 > 1800) 上の番 = 10; 箱.style.zIndex = String(++上の番); } // チャット（2000）より上へは行かない
    function 札を外す() { if (札) { (札.wk手 || 札).remove(); 札 = null; 広げ = ''; 束ねる(); } }
    function 札を赤く() { if (!札) return; if (赤) 札.setAttribute('data-赤', ''); else 札.removeAttribute('data-赤'); 札.setAttribute('aria-label', 名 + 'を開く' + (赤 ? '（録っているよ）' : '')); 束ねる(); }
    var 継いだ = null, 共 = null;
    var 窓 = {
      共有を見せる: function (b) {
        if (!共 && b && typeof o.共有 === 'function') { 共 = document.createElement('button'); 共.type = 'button'; 共.className = 'wk-ボ wk-共有'; 共.textContent = 決め.共有の字 || '共有'; 共.setAttribute('aria-label', 名 + 'を共有'); 共.onclick = function (e) { e.stopPropagation(); o.共有(); }; 帯.insertBefore(共, 小); }
        if (共) 共.hidden = !b;
      },
      開く: function () { 札を外す(); var 戻す = 状態 === '小', 継 = 継いだ; 継いだ = null; 状態 = '開き'; 箱.hidden = false; if (継) { 形 = 継.形; 最大 = 継.最大; 並 = 継.並; } 形 = 整える(形, 親); if (!戻す && !継) { 並 = null; var 満 = 道具.しまう.読む('満-' + 名, null); 最大 = 満 === null ? !小窓から : !!満; 手で = false; if (寄せ前 != null) { 形.h = 寄せ前; 寄せ前 = null; } if (!置き場所 && !小窓から) { var 空き = 席() ? 1 : 空きの幅(); 形.x = Math.max(0, (空き - 形.w) / 2); 形.y = (1 - 形.h) / 2; } if (!最大) 小さい形に(); } よけ前 = 継 ? 継.よけ前 : null; 置く(); よける(); 前へ(); if (o.見えた) o.見えた(); },
      上の段: function () { return 段; },
      形を写す: function () { return { 形: { x: 形.x, y: 形.y, w: 形.w, h: 形.h }, 最大: 最大, 並: 並, よけ前: よけ前 }; },
      継ぐ: function (写し) { 継いだ = 写し; }, // 次に開く時だけ、ほかの窓の場所と大きさで出る（この窓の覚えた形は変えない）
      隠す: function () { if (状態 !== '開き') return; 状態 = '閉じ'; 箱.hidden = true; 満を見る(); if (o.隠れた) o.隠れた('戻った'); }, // 版15: 戻る・進む で見えなくなった（中身はそのまま。石ころの鍵も閉じない）
      閉じる: function () { if (状態 === '閉じ') return; 札を外す(); 状態 = '閉じ'; 箱.hidden = true; 満を見る(); if (o.隠れた) o.隠れた('閉じた'); },
      最小化: function () {
        if (状態 !== '開き') return; var 前 = 箱.getBoundingClientRect(); 状態 = '小'; 箱.hidden = true; 満を見る();
        札 = 札を作る(名, o.絵, function () { var 元 = 札 && 札.getBoundingClientRect(); if (o.札を押した) o.札を押した(); 窓.開く(); 広がる(箱, 元); }); // 版17: チャットがかぶさっていたら どけてもらう
        札を赤く(); 飛ばす(前, 札);
        if (o.隠れた) o.隠れた('小さくした');
      },
      赤く: function (b) { b = !!b; if (b === 赤) return; 赤 = b; 札を赤く(); }, // 録っている間の印
      前へ: 前へ,
      収める: function () { var a = 空きの幅(); if (状態 !== '開き' || 最大 || 席() || !(a > 0) || 形.w <= a) return; 形.w = a; 形.x = 0; 置く(); },
      状態: function () { return 状態; },
      いちばん上か: function () { return 状態 === '開き' && +箱.style.zIndex === 上の番; }
    };
    小.onclick = 窓.最小化; 閉.onclick = 窓.閉じる;
    大.onclick = 大きさを替える;
    箱.addEventListener('pointerdown', 前へ, true);
    // 帯を引くと動く。2回押すと最大／元にもどる
    var 引き = null, 前の押し = 0;
    function 引きはじめ(ev, 種) {
      var 並び = 席(); if (ev.button > 0 || 最大 && !並び && 種 !== '帯') return;
      if (種 === '帯' && ev.target.closest('button')) return;
      if (種 === '帯') { var 今 = Date.now(); if (今 - 前の押し < 二度押しms) { 前の押し = 0; 大きさを替える(); return; } 前の押し = 今; if (最大 && !並び) return; 種 = '動く'; }
      if (ev.pointerType === 'touch' && window.innerWidth < 狭い幅 && (種 === '左' || 種 === '右')) { var 四 = 箱.getBoundingClientRect(); if (種 === '左' ? 四.left < 3 : 四.right > window.innerWidth - 3) return; } // 版18: 横いっぱいの窓の横のへりは、指では大きさを変えない（右へ払って戻ろうとした指で、窓が縮んでいた）。細くするのは 右下の ◢ か左下の角
      ev.preventDefault();
      var 今形 = 今の形(); 引き = { 種: 種, 並び: !!並び, x: ev.clientX, y: ev.clientY, 形: { x: 今形.x, y: 今形.y, w: 今形.w, h: 今形.h }, W: 親.clientWidth, H: 親.clientHeight };
      try { ev.target.setPointerCapture(ev.pointerId); } catch (e) { }
    }
    function 引き中(ev) {
      if (!引き) return;
      var dx = (ev.clientX - 引き.x) / 引き.W, dy = (ev.clientY - 引き.y) / 引き.H, f = 引き.形, 並び = null, 新;
      if (引き.並び) { 並び = 席(); if (!並び || (!引き.動いた && Math.abs(ev.clientX - 引き.x) + Math.abs(ev.clientY - 引き.y) < 5)) return; if (!引き.動いた && 引き.種 === '動く' && f.h > 0.98) f.h = 最大 || 形.h > 0.9 ? 0.84 : 形.h; 引き.動いた = true; } // いっぱいの窓を つかんで動かしたら、上下にも動ける高さに
      if (引き.種 === '動く') 新 = 整える({ x: f.x + dx, y: f.y + dy, w: f.w, h: f.h }, 親);
      else {
        var 種 = 引き.種 === '角' ? '右下' : 引き.種, n = { x: f.x, y: f.y, w: f.w, h: f.h }, 最w = Math.min(1, 最小幅 / 引き.W);
        if (種.indexOf('右') >= 0 || 種 === '右下') n.w = f.w + dx;
        if (種.indexOf('下') >= 0) n.h = f.h + dy;
        if (種.indexOf('上') >= 0) { var 下端 = f.y + f.h, 最h = Math.min(1, 最小高 / 引き.H); n.y = 挟む(f.y + dy, 0, 下端 - 最h); n.h = 下端 - n.y; }
        if (種.indexOf('左') >= 0) { var 右端 = f.x + f.w; n.x = 挟む(f.x + dx, 0, 右端 - 最w); n.w = 右端 - n.x; }
        新 = 整える(n, 親);
      }
      if (並び) 並 = { 分: 並び.分, 手: 新 }; else 形 = 新;
      置く();
    }
    function 引きおわり() { if (!引き) return; var 並び = 引き.並び; 引き = null; if (並び) { if (並 && 並.手) { var f = 今の形(); 並.手 = { x: f.x, y: f.y, w: f.w, h: f.h }; } return; } よけ前 = null; 手で = true; 寄せ前 = null; 覚える(); }
    帯.addEventListener('pointerdown', function (ev) { 引きはじめ(ev, '帯'); });
    十字.addEventListener('pointerdown', function (ev) { ev.stopPropagation(); 引きはじめ(ev, '動く'); });
    十字.addEventListener('pointermove', 引き中); 十字.addEventListener('pointerup', 引きおわり); 十字.addEventListener('pointercancel', 引きおわり);
    角.addEventListener('pointerdown', function (ev) { 引きはじめ(ev, '角'); });
    へり.forEach(function (e) { e.addEventListener('pointerdown', function (ev) { 引きはじめ(ev, e.getAttribute('data-向き')); }); });
    [帯, 角].concat(へり).forEach(function (el) { el.addEventListener('pointermove', 引き中); el.addEventListener('pointerup', 引きおわり); el.addEventListener('pointercancel', 引きおわり); });
    window.addEventListener('resize', function () { if (状態 === '開き') { 形 = 整える(形, 親); 置く(); よける(); } });
    // チャットの左の空いた幅（親の幅に対する割合）。チャットが閉じていれば 1
    function 空きの幅() { var C = 話すの幅(); if (!C) return 1; var W = Math.max(1, 親.clientWidth); return 挟む((window.innerWidth - C - 8 - 親.getBoundingClientRect().left) / W, 0, 1); }
    var よけ前 = null;
    function よける() {
      if (状態 === '開き' && !引き && (席() || 箱.hasAttribute('data-席'))) { if (よけ前 != null) { 形.x = よけ前; よけ前 = null; } 置く(); return; }
      var C = 話すの幅();
      if (!C) { if ((よけ前 != null || 最大) && 状態 === '開き' && !引き) { if (よけ前 != null) 形.x = よけ前; 置く(); } よけ前 = null; return; }
      if (状態 !== '開き') return; if (最大) { 置く(); return; }
      var W = Math.max(1, 親.clientWidth), 右 = (形.x + 形.w) * W, 端 = window.innerWidth - C - 8 - 親.getBoundingClientRect().left;
      if (右 <= 端) return;
      if (よけ前 == null) よけ前 = 形.x;
      形.x = Math.max(0, (端 - 形.w * W) / W); 置く();
    }
    よけ手.push(よける);
    箱.hidden = true;
    return Object.freeze(窓);
  }
  道具.画面.窓の枠を預ける(Object.freeze({ 版: 'v1', 着せる: 着せる }));
  }
  return { 作る: 作る };
});
// ==== ここまで ====
})(typeof window === 'object' ? window : this);
// つなぎ（部品表.json に書いてある、この作品だけの分。物 = 上の部品）
(function (物) {
土台.塊を登録({ 名前: '窓の枠', 版: 'v26', 道具: ['画面', 'しまう', '知らせ'], 席: 'なし', 聞く: [], 出す: [] }, function (道具) { 物.作る(道具, { 移る: ['作業場', '発信', '仕事道具', 'カレンダー', '知識の書庫', 'できたもの', '絵日記'], 共有の字: '📤', 初めの窓: ['石ころ', 'ボイスメモ', '質問箱', 'BGM', '受け渡し箱'], 知らせる: function (文) { 道具.知らせ.出す(文); } }); });
})(typeof module === 'object' && module.exports ? module.exports : window.窓の枠);
