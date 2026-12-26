// 版14（12-25）: 場.目の所() … 見る人の目が 部屋の中のどこにあるか [x, y, z]（床の px・CSS の遠近と同じ計算）。場.見張る(関数) … 見方が変わるたびに呼ぶ（部屋を消す時は 関数(true)）。場.画面の中(x, y, z, 半径) … その点が画面に見えているか。場.幅・奥・高。立体の小物 が使う
// 版11（12-23 ケンジ「窓の外が全部同じ景色なのと、奥行き出せる？べたっと、壁感あるからさー」「秘密の部屋も同じ作りでお願い！」）: 壁・窓の外・床を貼る仕事を この塊に集めた（みんなの部屋も 秘密の部屋も 同じ部品）
//   場.壁を貼る(名, {画, 景色: {遠, 近, 流れる}, 窓: [[x,y,幅,高]]（壁の絵の画素）, 色() , 開(), 火, 木: [明,中,暗], 押す, 額: {画, 所:[x,y,幅,高]}}) → 板 { 描く(), 空() }
//     窓の外は 遠い景色と すぐ外の木・花の2枚。見る人の目の場所から、遠いものほど大きくずらし、窓枠の厚み（横と下）も見せる。描き直すのは 見える壁の小さい布だけ・回している間は1秒に15回まで
//   場.床を貼る({画, 続き, 物: [{src,x,y,w,h}], 端}) … 床・敷物を1枚に、部屋の外へ続く床をもう1枚に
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
土台.塊を登録({ 名前: '立体の部屋', 版: 'v17', 道具: ['立体'], 席: 'なし', 聞く: [], 出す: [] }, function (道具) {
  'use strict';
  function 要(tag, cls, 親) { var e = document.createElement(tag); if (cls) e.className = cls; if (親) 親.appendChild(e); return e; }
  function 挟む(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function 軽いか() { return document.documentElement.hasAttribute('data-軽く'); }
  // 絵: 住所ごとに1回だけ読む。細かさは 床の1px あたり 1.6画素まで（もとの絵より大きくはしない）
  var 絵たち = {};
  // 版12（12-23 けんじ「宿まだちょっと重いな」「宿を開いた時だね」）: 絵をほどく仕事と 大きさを合わせる仕事は、画面の係ではなく 裏の係に頼む（createImageBitmap）。
  //   前は 宿を開くたびに 家具の面 約70枚を 画面の係が1枚ずつほどいていて、その間 子の動きも指も待たされていた（スマホのつもりの試しで、動き出すまで 1.9秒 → 4.4秒 に延びていた）
  var 束たち = {}, 裏で = !!(window.createImageBitmap && window.fetch && window.ImageBitmapRenderingContext);
  function 束を読む(画) { return 束たち[画] = 束たち[画] || fetch(画).then(function (r) { if (!r.ok) throw new Error('絵 ' + r.status); return r.blob(); }).then(function (b) { setTimeout(function () { delete 束たち[画]; }, 4000); return b; }, function (e) { delete 束たち[画]; throw e; }); }
  function 絵で読む(画) { return new Promise(function (ok) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { ok(null); }; i.src = 画; }); }
  function 絵を読む(画) {
    if (!絵たち[画]) { 絵たち[画] = 裏で ? 束を読む(画).then(function (b) { return createImageBitmap(b); }).then(function (b) { b.naturalWidth = b.width; b.naturalHeight = b.height; return b; }).catch(function () { return 絵で読む(画); }) : 絵で読む(画);
      絵たち[画].then(function (i) { if (i) setTimeout(function () { delete 絵たち[画]; }, 4000); else delete 絵たち[画]; }); } // 描き終えたら手放す（読んだ絵をためておかない）
    return 絵たち[画];
  }
  // 焼く(見せる布, 描いた布): 描き終えた絵を1枚の写真（ImageBitmap）にして見せる。描く道具をつけたままの canvas は、止まっていても 画面を描くたびに作り直されていた（モーションの画質 の調べ: 1秒に約400回）
  function 焼く(c, 元) {
    if (!window.createImageBitmap || !window.ImageBitmapRenderingContext) { c.width = 元.width; c.height = 元.height; var x = c.getContext('2d'); if (x) x.drawImage(元, 0, 0); return Promise.resolve(c); }
    var 番 = c._焼 = (c._焼 || 0) + 1;
    return createImageBitmap(元).then(function (b) { if (番 !== c._焼) { b.close(); return c; } if (c.width !== b.width) c.width = b.width; if (c.height !== b.height) c.height = b.height; c.getContext('bitmaprenderer').transferFromImageBitmap(b); return c; });
  }
  // 版13（12-24 けんじ「読み込みをとにかく極力早く」）: 絵の大きさは ファイルの頭の字だけで分かる。前は大きさを知るためだけに 元の大きさで1回ほどき、もう1回 小さくほどいていた。同じ絵で同じ大きさの面（箱の左右など）も1回で済ませる
  var 寸たち = {}, 小たち = {};
  function 寸を読む(画) {
    return 寸たち[画] = 寸たち[画] || 束を読む(画).then(function (b) { return b.slice(0, 32).arrayBuffer(); }).then(function (a) {
      var d = new DataView(a), 字 = function (i) { return String.fromCharCode(d.getUint8(i), d.getUint8(i + 1), d.getUint8(i + 2), d.getUint8(i + 3)); }, w = 0, h = 0;
      if (a.byteLength >= 30 && 字(0) === 'RIFF' && 字(8) === 'WEBP') {
        if (字(12) === 'VP8X') { w = 1 + d.getUint16(24, true) + (d.getUint8(26) << 16); h = 1 + d.getUint16(27, true) + (d.getUint8(29) << 16); }
        else if (字(12) === 'VP8 ') { w = d.getUint16(26, true) & 0x3fff; h = d.getUint16(28, true) & 0x3fff; }
        else if (字(12) === 'VP8L') { var v = d.getUint32(21, true); w = (v & 0x3fff) + 1; h = (v >>> 14 & 0x3fff) + 1; }
      }
      if (!w || !h) throw new Error('寸'); return { naturalWidth: w, naturalHeight: h };
    }).catch(function () { delete 寸たち[画]; return 絵を読む(画); });
  }
  function 小さく読む(画, q) {
    var k = 画 + '|' + q; if (小たち[k]) return 小たち[k];
    var p = 小たち[k] = 束を読む(画).then(function (b) { return createImageBitmap(b, { resizeWidth: q[0], resizeHeight: q[1], resizeQuality: 'high' }); });
    p.then(function (b) { setTimeout(function () { delete 小たち[k]; b.close(); }, 4000); }, function () { delete 小たち[k]; }); return p;
  }
  function 絵布(cls, 親, 画, 横, 縦, 暗) {
    var 見せる = 要('canvas', cls, 親), c = document.createElement('canvas'); 見せる.width = 見せる.height = 1; 見せる.setAttribute('data-画', 画);
    function 大きさ(i) { var k = Math.min(1.6, i.naturalWidth / 横, 4096 / Math.max(横, 縦)); if (k * 横 < 24) k = 24 / 横; return [Math.max(2, Math.round(横 * k)), Math.max(2, Math.round(縦 * k))]; }
    function 済んだ() { c.width = c.height = 0; 見せる.setAttribute('data-済', ''); }
    function 暗く(x) { x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(12,5,0,' + 暗 + ')'; x.fillRect(0, 0, c.width, c.height); }
    (裏で ? 寸を読む(画) : 絵を読む(画)).then(function (i) {
      if (!i) return; var q = 大きさ(i);
      function ここで描く(元) { c.width = q[0]; c.height = q[1]; var x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(元, 0, 0, q[0], q[1]); if (暗) 暗く(x); 焼く(見せる, c).then(済んだ); }
      if (!裏で) { ここで描く(i); return; }
      小さく読む(画, q).then(function (小) { if (暗) { ここで描く(小); return; } return createImageBitmap(小).then(function (写) { 見せる.width = 写.width; 見せる.height = 写.height; 見せる.getContext('bitmaprenderer').transferFromImageBitmap(写); 済んだ(); }); }).catch(function () { 絵で読む(画).then(function (g) { if (g) ここで描く(g); }); });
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
    var 床 = 要('div', '立-床', 地), 向く = 地.getElementsByClassName('立-向'), 角字 = 見.角 + 'deg', 傾字 = 見.傾き + 'deg', 書 = {}, 後の見張り = [];
    function 向きを書く(e) { e.style.setProperty('--立-角', 角字); e.style.setProperty('--立-傾き', 傾字); }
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
      var 板 = 要('div', '立-板 立-向', 床); 向きを書く(板);
      板.位 = { x: p.x * W, y: p.y * D }; 板.幅 = p.幅 || (p.高さ || 120) * .6; 板.倍 = 1;
      板.style.translate = 板.位.x + 'px ' + 板.位.y + 'px';
      if (p.z) 板.style.setProperty('--立-z', p.z + 'px');
      if (p.影 !== false && !p.z) { var 影 = 影布('立-影 立-向', 床, [[0, '#000d'], [.55, '#0006'], [1, '#0000']]); 向きを書く(影); 影.style.translate = 板.style.translate; 影.style.width = 板.幅 + 'px'; 板.影 = 影; }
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
        if (m.向 === '見') { e.classList.add('立-向'); 向きを書く(e); }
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
      板.位 = { x: nx, y: ny }; if (板.乗り) 板.乗り(板.動き ? ms : 0); // 乗っている小物も いっしょに（版16）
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
    // ---- 壁と窓の外（版11）
    var 貼った = [], 紙 = null, 景の時 = 0, 景の待ち = 0, 空の割 = 620 / 771;
    var 壁の向き = { 奥: [W / 2, 1, 0, 0, 1, D / 2, W], 手前: [W / 2, -1, 0, 0, -1, D / 2, W], 左: [D / 2, 0, -1, 1, 0, W / 2, D], 右: [D / 2, 0, 1, -1, 0, W / 2, D] }; // まん中, 目の横＝x*a+y*b, 目の前後＝x*c+y*d, 中心からの遠さ, 幅
    // 目の場所を壁から見る: 横 = 右へどれだけ寄って見ているか, 縦 = どれだけ上から見ているか, 表 = 部屋の中を向いて見えているか
    function 目(名) {
      var q = 壁の向き[名], θ = 見.角 * Math.PI / 180, φ = 見.傾き * Math.PI / 180, 遠 = 1500 / Math.max(.2, 見.寄り * 合う), ex = 遠 * Math.sin(φ) * Math.sin(θ) - 視.x, ey = 遠 * Math.sin(φ) * Math.cos(θ) - 視.y;
      var 前後 = ex * q[3] + ey * q[4] + q[5]; return { 横: 挟む((ex * q[1] + ey * q[2]) / Math.max(200, 前後), -1.3, 1.3), 縦: 挟む(遠 * Math.cos(φ) / Math.max(200, 前後), .1, 1.4), 表: 前後 > 0 };
    }
    function 空を描く(板) {
      var c = 板.空布; if (!c || !板.遠) return; var m = 目(板.名), x = c.getContext('2d'), w = c.width, h = c.height, k = w / 板.幅, 開 = 板.o.開 ? 板.o.開() : 0; 板.前 = m;
      function 層(絵, 倍, ずれ, 上, 流) { var H2 = h * 倍, W2 = 絵.naturalWidth * H2 / 絵.naturalHeight, l = (w - W2) / 2 + ずれ * k; if (流) { l = (ずれ * k - 流 * k) % W2; if (l > 0) l -= W2; for (; l < w; l += W2) x.drawImage(絵, l, 上, W2, H2); } else x.drawImage(絵, l, 上, W2, H2); }
      x.clearRect(0, 0, w, h); 層(板.遠, 1.1, m.横 * 230, -h * (.02 + .05 * m.縦), 板.流れる ? (板.x || 0) + 1 : 0);
      if (板.近) 層(板.近, 1.12, m.横 * 70, -h * (.14 + .04 * m.縦), 0);
      var 色 = 板.o.色 && 板.o.色(); if (色) { x.fillStyle = 色; x.fillRect(0, 0, w, h); }
      if (開 < .99) { x.fillStyle = 'rgba(255,255,255,' + (.13 * (1 - 開)).toFixed(3) + ')'; 板.窓.forEach(function (r) { var l = r[0] * k, b = r[2] * k; x.beginPath(); x.moveTo(l + b * .2, 0); x.lineTo(l + b * .5, 0); x.lineTo(l + b * .15, h); x.lineTo(l - b * .15, h); x.fill(); }); }
      // 窓枠の厚み: 目と反対がわの横と、下の台が見える
      var 木 = 板.o.木 || ['#8a5a2c', '#5e3a1a', '#2c180a'];
      板.窓.forEach(function (r) {
        var l = r[0] * k, b = r[2] * k, 厚 = r[2] * .22, t = (r[1] - r[2] * .6) * k, u = (r[1] + r[3]) * k, j = Math.abs(m.横) * 厚 * k + 3 * k, 下 = m.縦 * 厚 * k + 4 * k, 左 = m.横 > 0, 縁 = 左 ? l : l + b, 内 = 左 ? l + j : l + b - j, g = x.createLinearGradient(縁, 0, 内, 0);
        g.addColorStop(0, 木[1]); g.addColorStop(.8, 木[0]); g.addColorStop(1, 木[2]); x.fillStyle = g; x.beginPath(); x.moveTo(縁, t); x.lineTo(内, t); x.lineTo(内, u - 下); x.lineTo(縁, u); x.fill();
        g = x.createLinearGradient(0, u, 0, u - 下); g.addColorStop(0, 木[1]); g.addColorStop(.75, 木[0]); g.addColorStop(1, 木[2]); x.fillStyle = g; x.beginPath(); x.moveTo(l, u + 6); x.lineTo(l + b, u + 6); x.lineTo(l + b, u); x.lineTo(左 ? l + b : 内, u - 下); x.lineTo(左 ? 内 : l, u - 下); x.lineTo(l, u); x.fill();
        g = x.createLinearGradient(0, t, 0, t + 60 * k); g.addColorStop(0, 'rgba(0,0,0,.4)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(l, t, b, 60 * k);
      });
    }
    // 回した・寄った時: 見える壁で、目がはっきり動いた分だけ描き直す
    function 景色を追う() {
      if (!貼った.length) return; var 今 = performance.now(); if (今 - 景の時 < 66) { if (!景の待ち) 景の待ち = setTimeout(function () { 景の待ち = 0; 景色を追う(); }, 70); return; }
      var 描 = 0; 貼った.forEach(function (b) { if (!b.空布 || !b.遠) return; var m = 目(b.名), 前 = b.前; if (!m.表 || 前 && Math.abs(m.横 - 前.横) < .012 && Math.abs(m.縦 - 前.縦) < .03) return; 空を描く(b); 描 = 1; }); if (描) 景の時 = 今;
    }
    // 壁の絵: 窓の戸・暖炉の光・額の絵を1枚に描いて、焼いて見せる。戸が動く時だけ描き直す
    function 壁を描く(板) {
      var i = 板.絵; if (!i) return Promise.resolve(); if (!紙) 紙 = document.createElement('canvas'); var kx = 板.幅 / i.naturalWidth * 1.05, ky = H / i.naturalHeight * 1.05; kx = Math.min(1, kx); ky = Math.min(1, ky); 紙.width = Math.round(i.naturalWidth * kx); 紙.height = Math.round(i.naturalHeight * ky);
      var x = 紙.getContext('2d'), 開 = 板.o.開 ? 板.o.開() : 0, 木 = 板.o.木 || ['#6b4320', '#5a3719', '#180b03']; x.setTransform(kx, 0, 0, ky, 0, 0); x.drawImage(i, 0, 0);
      if (板.o.火) { var fw = i.naturalWidth, fh = i.naturalHeight, 光 = x.createRadialGradient(fw / 2, fh * .88, 0, fw / 2, fh * .88, fh * .3); 光.addColorStop(0, 'rgba(255,181,74,.34)'); 光.addColorStop(.5, 'rgba(255,138,42,.11)'); 光.addColorStop(1, 'rgba(255,138,42,0)'); x.fillStyle = 光; x.fillRect(0, 0, fw, fh); }
      if (板.額絵) { var q = 板.o.額.所, a = 板.額絵, 比 = q[2] / q[3], sw = Math.min(a.naturalWidth, a.naturalHeight * 比), sh = sw / 比; x.drawImage(a, (a.naturalWidth - sw) / 2, Math.max(0, (a.naturalHeight - sh) * .38), sw, sh, q[0], q[1], q[2], q[3]); x.strokeStyle = 'rgba(0,0,0,.45)'; x.lineWidth = 5; x.strokeRect(q[0] + 2, q[1] + 2, q[2] - 4, q[3] - 4); }
      if (板.o.開) 板.戸.forEach(function (r) {
        [0, 1].forEach(function (右) {
          var 半 = r[2] / 2, w = 半 * (1 - 開 * .8), h = r[3], 太 = 9 * (1 - 開 * .35); x.save(); x.translate(右 ? r[0] + r[2] : r[0], r[1]); if (右) x.scale(-1, 1);
          var g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, 'rgba(255,238,200,' + (.2 + 開 * .2) + ')'); g.addColorStop(.45, 'rgba(200,220,255,.07)'); g.addColorStop(1, 'rgba(255,238,200,.16)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
          x.fillStyle = 開 > .5 ? 木[0] : 木[1]; x.fillRect(0, 0, w, 太); x.fillRect(0, h - 太, w, 太); x.fillRect(0, 0, 太, h); x.fillRect(w - 太, 0, 太, h); [1, 2].forEach(function (n) { x.fillRect(0, h * n / 3 - 3, w, 6); });
          x.fillStyle = 'rgba(24,11,3,.75)'; x.fillRect(w - 1.5, 0, 1.5, h); x.fillRect(太, 太, w - 太 * 2, 2); x.fillStyle = 'rgba(255,205,130,.35)'; x.fillRect(1, 太, 1.5, h - 太 * 2);
          if (開 < .3) { x.fillStyle = '#c99a4a'; x.fillRect(w - 太 + 2, h * .5 - 14, 太 - 4, 28); }
          x.restore();
        });
      });
      return 焼く(板.布, 紙);
    }
    function 壁を貼る(名, o2) {
      var e = 壁たち[名], 幅 = 壁の向き[名][6], 板 = { 名: 名, o: o2, 幅: 幅, 窓: [], 戸: o2.窓 || [], 流れる: !!(o2.景色 && o2.景色.流れる), x: 0 };
      板.空布 = o2.景色 ? 要('canvas', '立-空', e) : null; 板.布 = 要('canvas', '立-壁絵', e); 板.布.width = 板.布.height = 2;
      if (板.空布) { 板.空布.width = Math.round(幅 * .66); 板.空布.height = Math.round(H * 空の割 * .66); 板.空布.style.height = 空の割 * 100 + '%'; }
      if (o2.押す) e.addEventListener('click', o2.押す);
      板.描く = function () { return 壁を描く(板); }; 板.空 = function () { 空を描く(板); };
      板.額 = function (画) { if (!画) { 板.額絵 = null; return 壁を描く(板); } return 絵を読む(画).then(function (i) { 板.額絵 = i; return 壁を描く(板); }); };
      貼った.push(板);
      if (o2.景色) Promise.all([絵を読む(o2.景色.遠), o2.景色.近 ? 絵を読む(o2.景色.近) : null]).then(function (a) { 板.遠 = a[0]; 板.近 = a[1]; 空を描く(板); });
      絵を読む(o2.画).then(function (i) {
        if (!i) return; 板.絵 = i; var kx = 幅 / i.naturalWidth, ky = H / i.naturalHeight; 板.窓 = 板.戸.map(function (r) { return [r[0] * kx, r[1] * ky, r[2] * kx, r[3] * ky]; });
        空を描く(板); 壁を描く(板).then(function () { 板.布.setAttribute('data-済', ''); });
      });
      return 板;
    }
    // 床: 敷物も1枚に描く。もう1度呼べば 物 だけ替えて描き直す。続き = 部屋の外へ続く床（端は暗がりへ）
    var 床布 = null, 床の番 = 0;
    function 床を貼る(o2) {
      var 番 = ++床の番; if (!床布) { 床布 = 要('canvas', '立-床絵'); 床.insertBefore(床布, 床.firstChild); 床布.width = 床布.height = 2; }
      if (o2.続き) { var 続 = 要('canvas', '立-床続き'), 外 = 900, LW = W + 外 * 2, LH = D + 外 * 2; 床.insertBefore(続, 床布); 続.style.cssText = 'left:' + -外 + 'px;top:' + -外 + 'px;width:' + LW + 'px;height:' + LH + 'px';
        絵を読む(o2.続き).then(function (i) {
          if (!i) return; var 描 = document.createElement('canvas'); 描.width = LW * .3; 描.height = LH * .3; var x = 描.getContext('2d'), w = 1370, h = 333; x.scale(.3, .3);
          for (var m = -Math.ceil((外 + D) / h) - 1; m * h < LH; m++) for (var n = -2; n < 4; n++) x.drawImage(i, 外 + n * w, 外 + D + m * h, w, h);
          x.setTransform(1, 0, 0, LH / LW, 0, 0); var c = LW * .15, g = x.createRadialGradient(c, c, c * .57, c, c, c * .96); g.addColorStop(0, (o2.端 || '#1c1009') + '00'); g.addColorStop(1, o2.端 || '#1c1009'); x.globalCompositeOperation = 'source-over'; x.fillStyle = g; x.fillRect(0, 0, c * 2, c * 2); 焼く(続, 描);
        }); }
      Promise.all([絵を読む(o2.画)].concat((o2.物 || []).map(function (m) { return 絵を読む(m.src); }))).then(function (a) {
        if (番 !== 床の番) return; var 描 = document.createElement('canvas'), 細 = Math.min(1, 1370 / W); 描.width = W * 細; 描.height = D * 細; var x = 描.getContext('2d'); x.scale(細, 細); if (a[0]) x.drawImage(a[0], 0, 0, W, D);
        (o2.物 || []).forEach(function (m, n) { if (!a[n + 1]) return; x.shadowColor = '#1a0c04b0'; x.shadowBlur = 14; x.drawImage(a[n + 1], m.x, m.y, m.w, m.h); });
        焼く(床布, 描).then(function () { 描.width = 描.height = 0; 床布.setAttribute('data-済', ''); });
      });
    }
    // 見方を当てる。版16: 向きの変数は 親から配らず、こちらを向く板・影だけに じかに書く（CSS の @property で「受けつがない」にしてある）。部屋の中の全部の要素が 毎こま計算し直されるのを止める
    var 描く待ち = 0;
    function 当てる() {
      描く待ち = 0;
      var 寄 = String(見.寄り * 合う), 視字 = 視.x.toFixed(2) + ',' + 視.y.toFixed(2); 角字 = 見.角 + 'deg'; 傾字 = 見.傾き + 'deg';
      if (寄 !== 書.寄) 地.style.setProperty('--立-寄り', 書.寄 = 寄);
      if (視字 !== 書.視) { 書.視 = 視字; 床.style.setProperty('--立-x', 視.x.toFixed(2) + 'px'); 床.style.setProperty('--立-y', 視.y.toFixed(2) + 'px'); }
      if (角字 + 傾字 !== 書.向) { 書.向 = 角字 + 傾字; 向きを書く(床); for (var i = 0; i < 向く.length; i++) 向きを書く(向く[i]); }
      景色を追う(); 見張り.forEach(function (f) { f(); }); 後の見張り.forEach(function (f) { f(); });
    }
    // 目の所（版14）: 舞台は perspective 1500px・目の高さ 30%、地は 54%・横縦だけ s 倍。だから 地の中では 目 = (0, -.24h/s, 1500)。そこから 傾き → 角 → ずらし を ほどく
    var 見張り = [], 舞台の高 = 0, 舞台の幅 = 0;
    function 目の所(方) { // 方 = { 角, 傾き } を渡すと、その向きから見た時の目の所（版17。立体の小物が 先に絵を用意する時に使う）
      方 = 方 || 見; var s = 見.寄り * 合う, θ = 方.角 * Math.PI / 180, φ = 方.傾き * Math.PI / 180, y0 = -.24 * (舞台の高 || 800) / s, y = y0 * Math.cos(φ) + 1500 * Math.sin(φ), z = -y0 * Math.sin(φ) + 1500 * Math.cos(φ);
      return [y * Math.sin(θ) - 視.x + W / 2, y * Math.cos(θ) - 視.y + D / 2, z];
    }
    function 画面の中(x, y, z, 半) {
      if (!舞台の幅) return true; var s = 見.寄り * 合う, θ = 見.角 * Math.PI / 180, φ = 見.傾き * Math.PI / 180, X = x - W / 2 + 視.x, Y = y - D / 2 + 視.y, a = X * Math.cos(θ) - Y * Math.sin(θ), b = X * Math.sin(θ) + Y * Math.cos(θ), v = b * Math.cos(φ) - z * Math.sin(φ), 深 = b * Math.sin(φ) + z * Math.cos(φ); if (深 > 1450) return false;
      var k = 1500 / (1500 - 深), sx = 舞台の幅 / 2 + a * s * k, sy = 舞台の高 * .3 + (v * s + 舞台の高 * .24) * k, r = 半 * s * k; return sx > -r && sx < 舞台の幅 + r && sy > -r && sy < 舞台の高 + r;
    }
    // 部屋の点 → 画面の点（部屋の左上から。画面の中() と同じ計算）
    function 画面の点(x, y, z) {
      var s = 見.寄り * 合う, θ = 見.角 * Math.PI / 180, φ = 見.傾き * Math.PI / 180, X = x - W / 2 + 視.x, Y = y - D / 2 + 視.y, a = X * Math.cos(θ) - Y * Math.sin(θ), b = X * Math.sin(θ) + Y * Math.cos(θ), v = b * Math.cos(φ) - z * Math.sin(φ), k = 1500 / Math.max(50, 1500 - b * Math.sin(φ) - z * Math.cos(φ));
      return { x: 舞台の幅 / 2 + a * s * k, y: 舞台の高 * .3 + (v * s + 舞台の高 * .24) * k };
    }
    // 画面の点 → 部屋の中へのびる線 [目, 向き]（床の px。家具を指で運ぶ時に使う。画面の中() の逆）
    function 光線(cx, cy) {
      var r = 根.getBoundingClientRect(), s = 見.寄り * 合う, θ = 見.角 * Math.PI / 180, φ = 見.傾き * Math.PI / 180, a = (cx - r.left - r.width / 2) / s, v = (cy - r.top - r.height * .54) / s, b = v * Math.cos(φ), E = 目の所();
      return [E, [a * Math.cos(θ) + b * Math.sin(θ) + W / 2 - 視.x - E[0], b * Math.cos(θ) - a * Math.sin(θ) + D / 2 - 視.y - E[1], -v * Math.sin(φ) - E[2]]];
    }
    function 描く() { if (!描く待ち) 描く待ち = requestAnimationFrame(当てる); }
    function 視を挟む() { 視.x = 挟む(視.x, -W / 2, W / 2); 視.y = 挟む(視.y, -D / 2, D / 2); }
    // 画面の大きさに合わせる（寄り 1 で部屋の対角が画面に収まる）
    var 合う = 1;
    function 合わせる() {
      var r = 根.getBoundingClientRect(); if (!r.width || !r.height) return; 舞台の幅 = r.width; 舞台の高 = r.height;
      var 対角 = Math.sqrt(W * W + D * D), t = 見.傾き * Math.PI / 180;
      合う = Math.min(r.width / (対角 * 1.02), r.height / ((対角 * Math.cos(t)) + H * Math.sin(t) * .9 + 40));
      合う = 挟む(合う, .2, 2);
      描く();
    }
    // ---- 寄せる（板を2回押す）・ついていく・戻す。rAF は動いている間だけ
    var 寄せ = null, 寄せの番 = 0, 寄せの時 = 0;
    function 走らせる() { if (!寄せの番) 寄せの番 = requestAnimationFrame(一こま); }
    function 一こま() {
      寄せの番 = 0; if (!寄せ) return;
      var p = 寄せ.板 ? 板の今(寄せ.板) : 寄せ.点, tx = W / 2 - p.x, ty = D / 2 - p.y, 今 = performance.now(), 経 = 今 - 寄せの時 < 400 ? 今 - 寄せの時 : 16.7, k = 軽いか() ? 1 : o.外の刻み && !寄せ.寄り && 寄せ.板 && 寄せ.板.動き ? .34 : 1 - Math.pow(.84, Math.max(.5, 経 / 16.7)); 寄せの時 = 今; // 版14: 進む分は時間で（こまが少ない端末でも、同じ秒数で着く）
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
    var 前の押し = { 板: null, 時: 0 }, 床の押し = 0;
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
      if (寄せ || Math.abs(視.x) > 1 || Math.abs(視.y) > 1 || e.target === 床 && 今 - 床の押し < 380) 戻す(); 床の押し = 今; // 版16: 床を続けて2回押すと いつでも はじめの目線へ（右上の ⌖ のかわり）
    }, true);
    根.addEventListener('wheel', function (e) { e.preventDefault(); 見.寄り = 挟む(見.寄り * (e.deltaY < 0 ? 1.08 : 1 / 1.08), 寄りの幅[0], 寄りの幅[1]); if (寄せ) 寄せ.寄り = 0; 描く(); 覚える(); }, { passive: false });
    var ro = typeof ResizeObserver === 'function' ? new ResizeObserver(合わせる) : null;
    if (ro) ro.observe(根); else window.addEventListener('resize', 合わせる);
    合わせる(); 当てる();
    return {
      根: 根, 床: 床, 壁: 壁たち, 壁を貼る: 壁を貼る, 床を貼る: 床を貼る, 置く: 置く, 箱を置く: 箱を置く, 動かす: 動かす, 進める: 進める, 大きさ: 大きさ, 姿勢: 姿勢, 板の今: function (板) { var p = 板の今(板); return { x: p.x / W, y: p.y / D }; },
      寄る: 寄る, 戻す: 戻す, 寄せ中: function () { return !!寄せ && !寄せ.戻り; }, 合わせる: 合わせる,
      幅: W, 奥: D, 高: H, 目の所: 目の所, 光線: 光線, 画面の点: 画面の点, 今の所: 板の今, 画面の中: 画面の中, 後で見張る: function (f) { 後の見張り.push(f); }, 見張る: function (f) { 見張り.push(f); return function () { 見張り = 見張り.filter(function (g) { return g !== f; }); }; },
      見方: function () { return { 角: 見.角, 傾き: 見.傾き, 寄り: 見.寄り }; },
      見せる: function (v) { v = v || {}; if (isFinite(v.角)) 見.角 = +v.角; if (isFinite(v.傾き)) 見.傾き = 挟む(+v.傾き, 傾きの幅[0], 傾きの幅[1]); if (isFinite(v.寄り)) 見.寄り = 挟む(+v.寄り, 寄りの幅[0], 寄りの幅[1]); if (isFinite(v.x)) 視.x = +v.x; if (isFinite(v.y)) 視.y = +v.y; 寄せ = null; 視を挟む(); 合わせる(); 当てる(); },
      回す: function (角) { 見.角 = +角 || 0; 描く(); },
      消す: function () { var 見 = 見張り; 見張り = []; 見.forEach(function (f) { f(true); }); 貼った = []; clearTimeout(景の待ち); cancelAnimationFrame(惰性); cancelAnimationFrame(寄せの番); 寄せ = null; if (ro) ro.disconnect(); else window.removeEventListener('resize', 合わせる); 根.remove(); }
    };
  }
  道具.立体.預ける({ 作る: 作る, 絵布: 絵布, 影布: 影布, 焼く: 焼く, 絵を読む: 絵を読む });
});
