// マスコット（版4: 試着室の「着替えた」を聞いて、服の絵か動く服を着る。版3: 子を替えるのは ⚙ 設定の段・一つ窓では宿の中に出ない）: 宿の上にいる、ちびの子。指で動かせて、さわるとメニュー（宿の機能が並ぶタイル）が開く。
// メニューは土台の1つだけ（☰ と同じもの）。入口が2つあるだけで、中身を2か所に作らない（横の仕組み）。
// 子は 愛莉・ミスト・奈央・ヒナタ。絵は今の宿のマスコットの絵（絵/ に写したもの）。いる場所・子は しまう に残す。
土台.塊を登録({ 名前: 'マスコット', 版: 'v4', 道具: ['画面', '席', 'しまう', '知らせ', '設定', '部品', '口', '掲示板', '動く絵'], 席: 'メニュー', 聞く: ['着替えた'], 出す: [] }, function (道具) {
  var 子たち = {
    愛莉: ['ケンジ、今日もいっしょにがんばろうね', 'メニューはわたしをさわると開くよ', '休むのも、お仕事のうちだよ', '何か頼みたいこと、ある？'],
    ミスト: ['見張りは任せて', '準備はいい？', '無理はしないこと。騎士との約束よ'],
    奈央: ['お茶をお持ちしましょうか', 'お部屋は片づけておきました', 'ご用があれば、お呼びくださいね'],
    ヒナタ: ['なんや、呼んだ？', 'ぼちぼちいこか', 'それ、おもろそうやん']
  };
  var 名前々 = Object.keys(子たち);
  var 服 = 道具.しまう.読む('服', null), 動き = null; // 服 = {絵, 動く}（試着室で選んだもの）
  var 子 = 道具.しまう.読む('子', '愛莉'); if (!子たち[子]) 子 = '愛莉';
  // 一つ窓（小窓の浮く窓で機能を1つだけ出す）のときは、宿の中のマスコットは出さない（小窓の愛莉がいるので。軽くするためにも）
  var 浮く = !道具.画面.一つ窓か();
  // 子を替えるのは ⚙ 設定の「マスコット」の段（設定は1つの窓だけ）
  var 段 = 道具.設定.置く({ 名前: 'マスコット', 絵: '🎀', 見えた: 印 });
  var 並び = 道具.部品.タイルたち(段), 札 = {};
  名前々.forEach(function (n) { 札[n] = 道具.部品.タイル(並び, { 画像: '絵/' + n + '_ちび.webp', 字: n, 押す: function () { 子 = n; 道具.しまう.書く('子', 子); 服 = null; 道具.しまう.書く('服', null); if (浮く) { 着る(); 話す(); } 印(); 道具.知らせ.出す(子 + ' になったよ'); } }); });
  function 印() { Object.keys(札).forEach(function (k) { if (k === 子) 札[k].setAttribute('aria-current', 'true'); else 札[k].removeAttribute('aria-current'); }); }
  道具.部品.空(段, '宿の上の子をさわるとメニュー、指で引くと動かせるよ。小窓の愛莉（ほかのアプリの上）は「小窓」の段で替えてね。');
  if (!浮く) return;
  var 居場所 = 道具.しまう.読む('居場所', null);
  var 体 = document.createElement('div'); 体.className = 'ma-子'; 体.setAttribute('data-払いなし', '1');
  var 絵 = document.createElement('img'); 絵.alt = ''; 体.appendChild(絵);
  var 吹 = document.createElement('div'); 吹.className = 'ma-ひとこと'; 吹.hidden = true;
  道具.画面.上に置く(体); 道具.画面.上に置く(吹);
  function 絵を(二) { if (服 && 服.絵) return; 絵.src = '絵/' + 子 + '_ちび' + (二 ? '2' : '') + '.webp'; }
  // 着る: 服がなければちび。服の絵があればそれ。動く服は 動く絵 に頼む（軽くするのときは 動く絵 が静止画だけにする）
  function 着る() {
    if (動き) { 動き.止める(); 動き = null; 体.querySelectorAll('.動-絵,.動-静止').forEach(function (e) { e.remove(); }); }
    絵.hidden = false;
    if (!服 || !服.絵) return 絵を(false);
    絵.src = 服.絵;
    if (服.動く) {
      絵.hidden = true;
      var id = 服.動く;
      動き = 道具.動く絵.出す(体, { 鍵: id, 静止画: 服.絵, 作る: function () { return 道具.口.呼ぶ(道具.道.動く服の中身, { id: id }).then(function (r) { var b64 = r && (r.b64 || r.文); if (!b64) return null; var t = atob(b64), u = new Uint8Array(t.length); for (var i = 0; i < t.length; i++) u[i] = t.charCodeAt(i); return new Blob([u], { type: r.mime || 'video/mp4' }); }); } });
    }
  }
  道具.掲示板.聞く(道具.合図.着替えた, function (d) {
    if (!d) return;
    if (子たち[d.子]) { 子 = d.子; 道具.しまう.書く('子', 子); 印(); }
    服 = d.絵 ? { 絵: d.絵, 動く: d.動く || null } : null; 道具.しまう.書く('服', 服); 着る();
  });
  function 置く(x, y) {
    var w = window.innerWidth, h = window.innerHeight;
    x = Math.max(0, Math.min(w - 88, x)); y = Math.max(40, Math.min(h - 96, y));
    体.style.left = x + 'px'; 体.style.top = y + 'px'; 居場所 = { x: x / w, y: y / h };
  }
  function 元へ() { var w = window.innerWidth, h = window.innerHeight; if (居場所) 置く(居場所.x * w, 居場所.y * h); else 置く(w - 100, h - 200); }
  着る(); 元へ();
  window.addEventListener('resize', 元へ);
  // 指で動かす。少ししか動かなければ「さわった」＝メニュー
  var 押し = null;
  体.addEventListener('pointerdown', function (e) { 押し = { x: e.clientX, y: e.clientY, l: 体.offsetLeft, t: 体.offsetTop, 動いた: false }; try { 体.setPointerCapture(e.pointerId); } catch (x) { } });
  体.addEventListener('pointermove', function (e) {
    if (!押し) return; var dx = e.clientX - 押し.x, dy = e.clientY - 押し.y;
    if (!押し.動いた && Math.abs(dx) + Math.abs(dy) < 8) return;
    押し.動いた = true; 置く(押し.l + dx, 押し.t + dy); 吹.hidden = true;
  });
  体.addEventListener('pointerup', function () {
    if (!押し) return; var 動いた = 押し.動いた; 押し = null;
    if (動いた) { 道具.しまう.書く('居場所', 居場所); return; }
    跳ねる(); 道具.画面.メニューを開く();
  });
  体.addEventListener('pointercancel', function () { 押し = null; });
  function 跳ねる() { 体.removeAttribute('data-跳ね'); void 体.offsetWidth; 体.setAttribute('data-跳ね', '1'); }
  // ときどき ひとこと（見ているときだけ。しつこくしない）
  var 消す = null;
  function 話す(文) {
    文 = 文 || (function (l) { return l[Math.floor(Math.random() * l.length)]; })(子たち[子]);
    吹.textContent = 文; 吹.hidden = false; 絵を(true); 跳ねる();
    var r = 体.getBoundingClientRect(); 吹.style.left = Math.max(6, Math.min(window.innerWidth - 230, r.left - 70)) + 'px'; 吹.style.top = Math.max(6, r.top - 44) + 'px';
    clearTimeout(消す); 消す = setTimeout(function () { 吹.hidden = true; 絵を(false); }, 4500);
  }
  setInterval(function () { if (!document.hidden && Math.random() < 0.35) 話す(); }, 45000);
  setTimeout(function () { 話す(); }, 1500);
});
