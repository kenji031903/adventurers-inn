// 版10（12-23 ケンジ「まだまだ重いかも」・スマホでソファの面やチャットの白い地が抜けた）: 部屋の中の絵は どれも 決まった画素の <canvas> にする。
//   前は CSS の絵だったので、寄る・回すたびにスマホが いまの大きさで塗り直した写しをため、絵の置き場（タイル）があふれて、塗れない面が抜けていた。canvas は1枚ずつ決まった大きさで、増えない
//   絵布(cls, 親, 画, 横, 縦, 暗) … その絵を描いた canvas。同じ絵は1回だけ読む
// 版9（12-23 ケンジ「机とソファーが角度によって回転する」）: 箱を置く に 面たち … 箱1つでなく、面を何枚でも組んで置ける（ソファの座面・背もたれ・ひじ、机の天板・脚）。
//   面 = { 画, 向: '前'|'後'|'左'|'右'|'上'|'見' , 幅, 高, x, y, z（面の下のまん中。上 はまん中）, 両: うらからも見える, 返: 左右を返す, 暗 }。見 はいつもこちらを向く（ろうそく）
// 版8（12-23 電池）: o.外の刻み … 歩きを CSS の動きにせず、使う塊が 1秒に何回か 場.進める() を呼んだ時だけ動かす（子の絵の写しと同じ瞬間にまとめて描くため）。進める() は動いている板があれば true
// 立体の部屋（版7 12-23 ケンジ「家具も回転してるから重いのかな？」）: 箱を置く({x, y, 幅, 奥, 高, 前, 横, 後, 上}) … 棚やカウンターのように厚みのある家具。部屋に据えつけで、こちらを向かない（回しても置き直しの計算がない）
//  ・歩きは1秒に30回に刻む（60回描き直さない）。回している間と惰性の間は o.回し中(true/false) で知らせる
// 立体の部屋（版4 12-23 ケンジ「愛理ちょっと浮いてる」）: 姿勢(板, {上, 前, 影}) … 板を ほかの板（ベッドなど）の上に載せる・影の幅を姿に合わせる。影は板と同じ向きに回る
//  ・載せる時は、台と同じ場所に置いて 板の中で 上 px 持ち上げ、前 px 手前へ出す。台の絵も板もいつもこちらを向くので、回しても 傾けても 寄っても ずれない
// 立体の部屋（版3: 軽くするの間も、板の歩きは transition で動かす（1区切りに1回なので軽い）。12-19 秘密の部屋で子が止まって見えた）
// 立体の部屋（版2 12-18 ケンジ「あつ森みたいに入り込んだ感じ」「部屋を広く」「上から見るとペラペラ」「2本指でカメラの視点を動かしたい」）:
//  ・はじめは低い目線（傾き 62・寄り 1.5）。傾きは 45〜76、寄りは 0.6〜3。
//  ・2本指: 中点の動きでカメラをずらす（床の transform に translate を足す。動けるのは部屋の中だけ）＋つまんで寄る。
//  ・板は見下ろす角度の 35% ぶん 後ろへ倒して顔をこちらへ向ける（上から見てもペラペラに見えない）。CSS の --立-傾き だけで決まる。
//  ・寄せる: 板を2回押すと そこへ滑らかに寄る。動く板（場.動かす で歩く子）なら ついていく。rAF は寄せて動いている間だけ。
//    床の何もない所を押す・場.戻す() で元の目線に戻る。
// 立体の部屋（版1）2026-12-18 セツナ: 指で回せる「箱庭」の部屋を1か所で作る塊（横の仕組み）。
//  ケンジ「定点カメラみたいじゃなく、くるっと回して見たい」（あつ森の斜め上の見下ろし）。三次元の絵の道具（three.js など）は読まない。
//  CSS の 3D だけで組むので軽い（足す荷は この1枚だけ・絵を描く仕事は GPU の重ね合わせだけ・止まっている間は何も動かさない）。
//  ・床（幅×奥）と4枚の壁。壁は表が部屋の内向き・裏は見えない（backface-visibility）ので、回すと手前の壁は消え、奥の2枚だけが見える＝箱庭。
//  ・板（キャラ・家具）は床に立ち、いつもこちらを向く（ペーパーマリオ／オクトパス型）。今の2Dの絵をそのまま使える。
//  ・指で左右＝回す、上下＝見下ろしの角度、2本指＝ずらす・寄る／引く。少しの動きは「押した」のまま（板のボタンが効く）。
//  使う塊（秘密の部屋・あとで宿の広間）は 道具.立体.作る(親, o) を呼ぶだけ。
//    o = { 幅, 奥, 高さ, 角, 傾き, 寄り, 変わった(見方) }
//    → 場 = { 根, 床, 壁:{奥,手前,左,右}, 置く(要素, {x,y,z,高さ,幅,影}) → 板, 動かす(板, x, y, 秒), 大きさ(板, 倍), 姿勢(板, {上, 前, 影}), 板の今(板),
//             寄る(板), 戻す(), 寄せ中(), 見方(), 回す(角), 合わせる(), 消す() }   （x, y は 0〜1 の割合）
// 版6（12-23 重さ）: 板の場所は left/top ではなく translate で。歩いている間も置き直しの計算と塗り直しが起きない
土台.塊を登録({ 名前: '立体の部屋', 版: 'v10', 道具: ['立体'], 席: 'なし', 聞く: [], 出す: [] }, function (道具) {
  'use strict';
  function 要(tag, cls, 親) { var e = document.createElement(tag); if (cls) e.className = cls; if (親) 親.appendChild(e); return e; }
  function 挟む(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function 軽いか() { return document.documentElement.hasAttribute('data-軽く'); }
  // 絵: 住所ごとに1回だけ読む。細かさは 床の1px あたり 1.6画素まで（もとの絵より大きくはしない）
  var 絵たち = {};
  function 絵を読む(画) { return 絵たち[画] = 絵たち[画] || new Promise(function (ok) { var i = new Image(); i.onload = function () { ok(i); setTimeout(function () { delete 絵たち[画]; }, 4000); }; // 描き終えたら手放す（読んだ絵をためておかない）
      i.onerror = function () { delete 絵たち[画]; ok(null); }; i.src = 画; }); }
  // 焼く(見せる布, 描いた布): 描き終えた絵を1枚の写真（ImageBitmap）にして見せる。描く道具をつけたままの canvas は、止まっていても 画面を描くたびに作り直されていた（モーションの画質 の調べ: 1秒に約400回）
  function 焼く(c, 元) {
    if (!window.createImageBitmap || !window.ImageBitmapRenderingContext) { c.width = 元.width; c.height = 元.height; var x = c.getContext('2d'); if (x) x.drawImage(元, 0, 0); return Promise.resolve(c); }
    var 番 = c._焼 = (c._焼 || 0) + 1;
    return createImageBitmap(元).then(function (b) { if (番 !== c._焼) { b.close(); return c; } if (c.width !== b.width) c.width = b.width; if (c.height !== b.height) c.height = b.height; c.getContext('bitmaprenderer').transferFromImageBitmap(b); return c; });
  }
  function 絵布(cls, 親, 画, 横, 縦, 暗) {
    var 見せる = 要('canvas', cls, 親), c = document.createElement('canvas'); 見せる.width = 見せる.height = 1; 見せる.setAttribute('data-画', 画);
    絵を読む(画).then(function (i) {
      if (!i) return; var k = Math.min(1.6, i.naturalWidth / 横, 4096 / Math.max(横, 縦)); if (k * 横 < 24) k = 24 / 横;
      c.width = Math.max(2, Math.round(横 * k)); c.height = Math.max(2, Math.round(縦 * k)); var x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(i, 0, 0, c.width, c.height);
      if (暗) { x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(12,5,0,' + 暗 + ')'; x.fillRect(0, 0, c.width, c.height); }
      焼く(見せる, c).then(function () { c.width = c.height = 0; 見せる.setAttribute('data-済', ''); });
    });
    return 見せる;
  }
  function 影布(cls, 親, 濃) { var 見せる = 要('canvas', cls, 親), c = document.createElement('canvas'); c.width = 64; c.height = 32; var x = c.getContext('2d'); x.scale(1, .5); var g = x.createRadialGradient(32, 32, 0, 32, 32, 32); 濃.forEach(function (q) { g.addColorStop(q[0], q[1]); }); x.fillStyle = g; x.fillRect(0, 0, 64, 64); 焼く(見せる, c); return 見せる; }
  var 傾きの幅 = [45, 76], 寄りの幅 = [0.6, 3];

  function 作る(親, o) {
    o = o || {};
    var W = o.幅 || 900, D = o.奥 || 800, H = o.高さ || 560;
    var 見 = { 角: isFinite(o.角) ? +o.角 : -20, 傾き: 挟む(isFinite(o.傾き) ? +o.傾き : 62, 傾きの幅[0], 傾きの幅[1]), 寄り: 挟む(isFinite(o.寄り) ? +o.寄り : 1.5, 寄りの幅[0], 寄りの幅[1]) };
    var はじめの寄り = isFinite(o.はじめの寄り) ? +o.はじめの寄り : 1.5, 視 = { x: 0, y: 0 }; // 視: 床をずらす量（px）。0,0 = 部屋のまん中を見る
    var 根 = 要('div', '立-舞台', 親); 根.setAttribute('data-払いなし', '');
    var 地 = 要('div', '立-地', 根);
    var 床 = 要('div', '立-床', 地);
    床.style.width = W + 'px'; 床.style.height = D + 'px'; 床.style.marginLeft = (-W / 2) + 'px'; 床.style.marginTop = (-D / 2) + 'px';
    // 壁: 下のへりを床のへりに合わせ、rotateX(-90) で立てる（表は部屋の内向き）
    function 壁(名, 横, 左, 上, 回る) {
      var e = 要('div', '立-壁', 床); e.setAttribute('data-壁', 名);
      e.style.width = 横 + 'px'; e.style.height = H + 'px'; e.style.left = 左 + 'px'; e.style.top = (上 - H) + 'px';
      e.style.transform = (回る ? 'rotateZ(' + 回る + 'deg) ' : '') + 'rotateX(-90deg)';
      return e;
    }
    var 壁たち = {
      奥: 壁('奥', W, 0, 0, 0),
      手前: 壁('手前', W, 0, D, 180),
      左: 壁('左', D, -D / 2, D / 2, -90),
      右: 壁('右', D, W - D / 2, D / 2, 90)
    };
    function 置く(el, p) {
      p = p || {};
      var 板 = 要('div', '立-板', 床);
      板.位 = { x: p.x * W, y: p.y * D }; 板.幅 = p.幅 || (p.高さ || 120) * .6; 板.倍 = 1;
      板.style.translate = 板.位.x + 'px ' + 板.位.y + 'px';
      if (p.z) 板.style.setProperty('--立-z', p.z + 'px');
      if (p.影 !== false && !p.z) { var 影 = 影布('立-影', 床, [[0, '#000d'], [.55, '#0006'], [1, '#0000']]); 影.style.translate = 板.style.translate; 影.style.width = 板.幅 + 'px'; 板.影 = 影; }
      var 立 = 要('div', '立-立つ', 板); 板.立 = 立;
      if (p.高さ) 立.style.height = p.高さ + 'px';
      if (p.幅) 立.style.width = p.幅 + 'px';
      立.appendChild(el);
      return 板;
    }
    // 箱: 面は最大5枚（前・横2・後・上）。裏の面は描かない。x, y は 0〜1、大きさは px。動かす() でそのまま動く
    function 箱を置く(p) {
      var 箱 = 要('div', '立-箱', 床), w = p.幅, d = p.奥, h = p.高; 箱.位 = { x: p.x * W, y: p.y * D }; 箱.style.translate = 箱.位.x + 'px ' + 箱.位.y + 'px';
      var 影 = 影布('立-箱影', 箱, [[0, '#000c'], [.55, '#000c'], [1, '#0000']]); 影.style.cssText = 'left:' + (-w / 2 - 26) + 'px;top:' + (-d / 2 - 14) + 'px;width:' + (w + 52) + 'px;height:' + (d + 44) + 'px';
      function 面(画, 横, 縦, 左, 上, 形, 暗) { if (!画) return; var e = 絵布('立-面', 箱, 画, 横, 縦, 暗); e.style.cssText = 'width:' + 横 + 'px;height:' + 縦 + 'px;left:' + 左 + 'px;top:' + 上 + 'px;transform:' + 形; return e; }
      if (p.面たち) { p.面たち.forEach(function (m) {
        var 上 = m.向 === '上', 回 = { 前: '', 後: 'rotateZ(180deg) ', 右: 'rotateZ(-90deg) ', 左: 'rotateZ(90deg) ', 見: 'rotateZ(calc(-1 * var(--立-角,0deg))) ' }[m.向];
        var e = 面(m.画, m.幅, m.高, m.x - m.幅 / 2, m.y - m.高 / (上 ? 2 : 1), 'translateZ(' + m.z + 'px) ' + (上 ? '' : 回 + 'rotateX(-90deg)') + (m.返 ? ' scaleX(-1)' : ''), m.暗);
        if (m.両 || m.返) e.style.backfaceVisibility = e.style.webkitBackfaceVisibility = 'visible';
      }); return 箱; }
      面(p.後, w, h, -w / 2, -d / 2 - h, 'rotateZ(180deg) rotateX(-90deg)', .3);
      面(p.横, d, h, w / 2 - d / 2, -h, 'rotateZ(-90deg) rotateX(-90deg)', .2); 面(p.横, d, h, -w / 2 - d / 2, -h, 'rotateZ(90deg) rotateX(-90deg)', .1);
      箱.上 = 面(p.上, w, d, -w / 2, -d / 2, 'translateZ(' + h + 'px)', 0); 箱.前 = 面(p.前, w, h, -w / 2, d / 2 - h, 'rotateX(-90deg)', 0);
      return 箱;
    }
    // 板を床の上で動かす（x, y は割合。秒 > 0 なら CSS の transition で歩く＝毎フレームの JS はない）
    function 動かす(板, x, y, 秒) {
      var 今 = 板の今(板), nx = x * W, ny = y * D, ms = Math.max(0, (+秒 || 0) * 1000);
      var t = ms > 0 ? 'translate ' + (ms / 1000).toFixed(2) + 's steps(' + Math.max(1, Math.round(ms * .03)) + ')' : 'none';
      if (o.外の刻み && ms > 0) { if (動く板.indexOf(板) < 0) 動く板.push(板); }
      else { 動く板 = 動く板.filter(function (b) { return b !== 板; }); [板, 板.影].forEach(function (e) { if (!e) return; e.style.transition = t; e.style.translate = nx + 'px ' + ny + 'px'; }); }
      板.動き = t === 'none' ? null : { x0: 今.x, y0: 今.y, x1: nx, y1: ny, t0: performance.now(), ms: ms };
      板.位 = { x: nx, y: ny };
      if (寄せ && 寄せ.板 === 板) 走らせる();
    }
    var 動く板 = [];
    function 進める() {
      動く板 = 動く板.filter(function (板) { var q = 板の今(板), v = q.x.toFixed(1) + 'px ' + q.y.toFixed(1) + 'px'; 板.style.translate = v; if (板.影) 板.影.style.translate = v; return !!板.動き; });
      if (寄せ && !寄せ.寄り && 寄せ.板 && 寄せ.板.動き) 一こま(); return 動く板.length > 0;
    }
    // 歩いている板の今の場所（transition の途中を計算で出す。DOM は読まない）
    function 板の今(板) {
      var m = 板.動き; if (!m) return { x: 板.位.x, y: 板.位.y };
      var u = (performance.now() - m.t0) / m.ms; if (u >= 1) { 板.動き = null; return { x: m.x1, y: m.y1 }; }
      return { x: m.x0 + (m.x1 - m.x0) * u, y: m.y0 + (m.y1 - m.y0) * u };
    }
    function 形を当てる(板) {
      var k = 板.倍, 載 = 板.載;
      板.立.style.transform = k === 1 && !載 ? '' : 'translateX(-50%)' + (載 ? ' translate3d(0,' + (-載.上) + 'px,' + 載.前 + 'px)' : '') + (k === 1 ? '' : ' scale(' + k + ')');
      if (板.影) { 板.影.style.width = ((板.影幅 || 板.幅) * k) + 'px'; 板.影.style.visibility = 載 ? 'hidden' : ''; }
    }
    function 大きさ(板, k) { 板.倍 = +k || 1; 形を当てる(板); }
    // 姿勢: 上 = 台の上の高さ（px。0 なら床）、前 = 台より手前へ（px）、影 = 影の幅（0 なら はじめの幅）
    function 姿勢(板, o) { o = o || {}; 板.載 = +o.上 > 0 ? { 上: +o.上, 前: +o.前 || 0 } : null; 板.影幅 = +o.影 || 0; 形を当てる(板); }
    // 見方を当てる（1回の書きこみだけ: CSS の変数5つ）
    var 描く待ち = 0;
    function 当てる() {
      描く待ち = 0;
      地.style.setProperty('--立-角', 見.角 + 'deg');
      地.style.setProperty('--立-傾き', 見.傾き + 'deg');
      地.style.setProperty('--立-寄り', String(見.寄り * 合う));
      地.style.setProperty('--立-x', 視.x.toFixed(1) + 'px');
      地.style.setProperty('--立-y', 視.y.toFixed(1) + 'px');
    }
    function 描く() { if (!描く待ち) 描く待ち = requestAnimationFrame(当てる); }
    function 視を挟む() { 視.x = 挟む(視.x, -W / 2, W / 2); 視.y = 挟む(視.y, -D / 2, D / 2); }
    // 画面の大きさに合わせる（寄り 1 で部屋の対角が画面に収まる）
    var 合う = 1;
    function 合わせる() {
      var r = 根.getBoundingClientRect(); if (!r.width || !r.height) return;
      var 対角 = Math.sqrt(W * W + D * D), t = 見.傾き * Math.PI / 180;
      合う = Math.min(r.width / (対角 * 1.02), r.height / ((対角 * Math.cos(t)) + H * Math.sin(t) * .9 + 40));
      合う = 挟む(合う, .2, 2);
      描く();
    }
    // ---- 寄せる（板を2回押す）・ついていく・戻す。rAF は動いている間だけ
    var 寄せ = null, 寄せの番 = 0;
    function 走らせる() { if (!寄せの番) 寄せの番 = requestAnimationFrame(一こま); }
    function 一こま() {
      寄せの番 = 0; if (!寄せ) return;
      var p = 寄せ.板 ? 板の今(寄せ.板) : 寄せ.点, tx = W / 2 - p.x, ty = D / 2 - p.y, k = 軽いか() ? 1 : o.外の刻み && !寄せ.寄り && 寄せ.板 && 寄せ.板.動き ? .34 : .16;
      視.x += (tx - 視.x) * k; 視.y += (ty - 視.y) * k;
      if (寄せ.寄り) 見.寄り += (寄せ.寄り - 見.寄り) * k;
      視を挟む(); 当てる();
      var 着いた = Math.abs(tx - 視.x) < .5 && Math.abs(ty - 視.y) < .5 && (!寄せ.寄り || Math.abs(寄せ.寄り - 見.寄り) < .005);
      if (o.外の刻み && !寄せ.寄り && 寄せ.板 && 寄せ.板.動き) return; // ついていく間は 進める() が呼ぶ
      if (!着いた || (寄せ.板 && 寄せ.板.動き)) { 寄せの番 = requestAnimationFrame(一こま); return; }
      if (寄せ.寄り) 見.寄り = 寄せ.寄り;
      if (寄せ.戻り) { 寄せ = null; 根.removeAttribute('data-寄せ'); }
      else 寄せ.寄り = 0; // 着いたら寄りはもう動かさない（つまんで変えられる）。板にはついていく
      当てる(); 覚える();
    }
    function 寄る(板, 寄り) {
      if (!板) return;
      寄せ = { 板: 板, 寄り: 挟む(+寄り || Math.max(見.寄り, 2.2), 寄りの幅[0], 寄りの幅[1]) }; 根.setAttribute('data-寄せ', ''); 走らせる();
    }
    function 戻す() { 寄せ = { 点: { x: W / 2, y: D / 2 }, 寄り: はじめの寄り, 戻り: true }; 走らせる(); }
    // 指: 1本 左右＝回す・上下＝傾き。2本＝中点でずらす＋つまんで寄る。14px（マウスは 8px）までは押したのまま
    var 回し = false; function 回しを知らせる(b) { if (回し === b) return; 回し = b; if (typeof o.回し中 === 'function') try { o.回し中(b); } catch (e) { } }
    var 指 = {}, 始め = null, 動いた = false, 惰性 = 0, 速さ = 0, 前x = 0, 前t = 0;
    function 二本() { var k = Object.keys(指); if (k.length < 2) return null; var a = 指[k[0]], b = 指[k[1]]; return { 間: Math.hypot(a.x - b.x, a.y - b.y), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; }
    function 始めを取る(x, y) { 始め = { x: x, y: y, 角: 見.角, 傾き: 見.傾き, 寄り: 見.寄り, 二: 二本(), 視x: 視.x, 視y: 視.y }; }
    根.addEventListener('pointerdown', function (e) {
      指[e.pointerId] = { x: e.clientX, y: e.clientY };
      cancelAnimationFrame(惰性); 惰性 = 0;
      始めを取る(e.clientX, e.clientY);
      if (始め.二) { 寄せ = null; 根.removeAttribute('data-寄せ'); }
      動いた = false; 速さ = 0; 前x = e.clientX; 前t = performance.now();
    });
    根.addEventListener('pointermove', function (e) {
      if (!指[e.pointerId] || !始め) return;
      指[e.pointerId] = { x: e.clientX, y: e.clientY };
      var 二 = 二本();
      if (二 && 始め.二) {
        if (!動いた) { 動いた = true; 根.setAttribute('data-回し中', ''); 回しを知らせる(true); }
        見.寄り = 挟む(始め.寄り * 二.間 / Math.max(1, 始め.二.間), 寄りの幅[0], 寄りの幅[1]);
        // 画面の動き → 床の上の動き（回しと傾きをもどす）
        var s = 見.寄り * 合う, a = 見.角 * Math.PI / 180, c = Math.max(.2, Math.cos(見.傾き * Math.PI / 180));
        var u = (二.x - 始め.二.x) / s, v = (二.y - 始め.二.y) / (s * c);
        視.x = 始め.視x + u * Math.cos(a) + v * Math.sin(a); 視.y = 始め.視y - u * Math.sin(a) + v * Math.cos(a);
        視を挟む(); 描く(); return;
      }
      if (始め.二 || 始め.残り) return; // 2本指のあと残った1本では回さない（ぴょんと回らないように）
      var dx = e.clientX - 始め.x, dy = e.clientY - 始め.y;
      if (!動いた && Math.hypot(dx, dy) < (e.pointerType === 'mouse' ? 8 : 14)) return; // 指は軽く押しただけでも 8px くらいぶれる
      if (!動いた) { 動いた = true; try { 根.setPointerCapture(e.pointerId); } catch (x) { } 根.setAttribute('data-回し中', ''); 回しを知らせる(true); }
      見.角 = 始め.角 + dx * .45; 見.傾き = 挟む(始め.傾き - dy * .2, 傾きの幅[0], 傾きの幅[1]);
      var t = performance.now(); if (t > 前t) { 速さ = (e.clientX - 前x) / (t - 前t); 前x = e.clientX; 前t = t; }
      描く();
    });
    function 離す(e) {
      delete 指[e.pointerId];
      if (Object.keys(指).length) { var k = Object.keys(指)[0]; 始めを取る(指[k].x, 指[k].y); 始め.二 = null; 始め.残り = true; return; }
      var 残り = 始め && 始め.残り; 始め = null; 根.removeAttribute('data-回し中');
      if (!動いた) return;
      // 少しだけ惰性で回る（止まったら何も動かさない）。2本指のあとは回さない
      var v = 残り ? 0 : 挟む(速さ * .45 * 16, -14, 14), 前 = performance.now();
      if (Math.abs(v) > .4 && !軽いか()) {
        (function 回る() { var t = performance.now(), dt = (t - 前) / 16; 前 = t; v *= Math.pow(.9, dt); 見.角 += v * dt; 当てる(); if (Math.abs(v) > .1) 惰性 = requestAnimationFrame(回る); else { 惰性 = 0; 覚える(); 回しを知らせる(false); } })();
      } else { 覚える(); 回しを知らせる(false); }
    }
    function 覚える() { if (typeof o.変わった === 'function') try { o.変わった({ 角: Math.round(見.角 * 10) / 10, 傾き: Math.round(見.傾き * 10) / 10, 寄り: Math.round(見.寄り * 100) / 100 }); } catch (e) { } }
    根.addEventListener('pointerup', 離す); 根.addEventListener('pointercancel', 離す);
    // 回したあとの「押した」は板に届けない（回すつもりでベッドが開かないように）。
    // 同じ板を 0.33 秒以内に2回押すと 寄る（2回目の押したは板に届けない）。何もない床を押すと 戻す
    var 前の押し = { 板: null, 時: 0 };
    根.addEventListener('click', function (e) {
      if (動いた) { e.stopPropagation(); e.preventDefault(); 動いた = false; return; }
      var 板 = e.target && e.target.closest ? e.target.closest('.立-板') : null, 今 = Date.now();
      if (e.target && e.target.closest && e.target.closest('.立-箱')) { 前の押し = { 板: null, 時: 0 }; return; } // 据えつけの家具は、押したことだけを届ける
      if (板 && 根.contains(板)) {
        if (板.寄らない) return; // 続けて押しても寄らない板（ベッド）
        if (前の押し.板 === 板 && 今 - 前の押し.時 < 330) { 前の押し = { 板: null, 時: 0 }; e.stopPropagation(); e.preventDefault(); 寄る(板); return; }
        前の押し = { 板: 板, 時: 今 }; return;
      }
      前の押し = { 板: null, 時: 0 };
      if (e.target && e.target.closest && e.target.closest('button,a,input')) return;
      if (寄せ || Math.abs(視.x) > 1 || Math.abs(視.y) > 1) 戻す();
    }, true);
    根.addEventListener('wheel', function (e) { e.preventDefault(); 見.寄り = 挟む(見.寄り * (e.deltaY < 0 ? 1.08 : 1 / 1.08), 寄りの幅[0], 寄りの幅[1]); if (寄せ) 寄せ.寄り = 0; 描く(); 覚える(); }, { passive: false });
    var ro = typeof ResizeObserver === 'function' ? new ResizeObserver(合わせる) : null;
    if (ro) ro.observe(根); else window.addEventListener('resize', 合わせる);
    合わせる(); 当てる();
    return {
      根: 根, 床: 床, 壁: 壁たち, 置く: 置く, 箱を置く: 箱を置く, 動かす: 動かす, 進める: 進める, 大きさ: 大きさ, 姿勢: 姿勢, 板の今: function (板) { var p = 板の今(板); return { x: p.x / W, y: p.y / D }; },
      寄る: 寄る, 戻す: 戻す, 寄せ中: function () { return !!寄せ && !寄せ.戻り; }, 合わせる: 合わせる,
      見方: function () { return { 角: 見.角, 傾き: 見.傾き, 寄り: 見.寄り }; },
      回す: function (角) { 見.角 = +角 || 0; 描く(); },
      消す: function () { cancelAnimationFrame(惰性); cancelAnimationFrame(寄せの番); 寄せ = null; if (ro) ro.disconnect(); else window.removeEventListener('resize', 合わせる); 根.remove(); }
    };
  }
  道具.立体.預ける({ 作る: 作る, 絵布: 絵布, 影布: 影布, 焼く: 焼く, 絵を読む: 絵を読む });
});
