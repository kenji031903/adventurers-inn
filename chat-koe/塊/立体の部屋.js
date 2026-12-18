// 立体の部屋（版1）2026-12-18 セツナ: 指で回せる「箱庭」の部屋を1か所で作る塊（横の仕組み）。
//  ケンジ「定点カメラみたいじゃなく、くるっと回して見たい」（あつ森の斜め上の見下ろし）。三次元の絵の道具（three.js など）は読まない。
//  CSS の 3D だけで組むので軽い（足す荷は この1枚だけ・絵を描く仕事は GPU の重ね合わせだけ・止まっている間は何も動かさない）。
//  ・床（幅×奥）と4枚の壁。壁は表が部屋の内向き・裏は見えない（backface-visibility）ので、回すと手前の壁は消え、奥の2枚だけが見える＝箱庭。
//  ・板（キャラ・家具）は床に立ち、いつもこちらを向く（ペーパーマリオ／オクトパス型）。今の2Dの絵をそのまま使える。
//  ・指で左右＝回す、上下＝見下ろしの角度、2本指＝寄る／引く。少しの動きは「押した」のまま（板のボタンが効く）。
//  使う塊（秘密の部屋・あとで宿の広間）は 道具.立体.作る(親, o) を呼ぶだけ。
//    o = { 幅, 奥, 高さ, 角, 傾き, 寄り, 変わった(見方) }  → 場 = { 根, 床, 壁:{奥,手前,左,右}, 置く(要素, {x,y,z,高さ,幅,影}), 見方(), 回す(角), 合わせる(), 消す() }
土台.塊を登録({ 名前: '立体の部屋', 版: 'v1', 道具: ['立体'], 席: 'なし', 聞く: [], 出す: [] }, function (道具) {
  'use strict';
  function 要(tag, cls, 親) { var e = document.createElement(tag); if (cls) e.className = cls; if (親) 親.appendChild(e); return e; }
  function 挟む(v, a, b) { return Math.min(b, Math.max(a, v)); }

  function 作る(親, o) {
    o = o || {};
    var W = o.幅 || 600, D = o.奥 || 500, H = o.高さ || 420;
    var 見 = { 角: isFinite(o.角) ? +o.角 : -20, 傾き: 挟む(isFinite(o.傾き) ? +o.傾き : 56, 30, 72), 寄り: 挟む(isFinite(o.寄り) ? +o.寄り : 1, .6, 1.8) };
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
    var 板たち = [];
    function 置く(el, p) {
      p = p || {};
      var 板 = 要('div', '立-板', 床);
      板.style.left = (p.x * W) + 'px'; 板.style.top = (p.y * D) + 'px';
      if (p.z) 板.style.setProperty('--立-z', p.z + 'px');
      if (p.影 !== false && !p.z) { var 影 = 要('div', '立-影', 床); 影.style.left = 板.style.left; 影.style.top = 板.style.top; 影.style.width = (p.幅 || (p.高さ || 120) * .6) + 'px'; 板.影 = 影; }
      var 立 = 要('div', '立-立つ', 板);
      if (p.高さ) 立.style.height = p.高さ + 'px';
      if (p.幅) 立.style.width = p.幅 + 'px';
      立.appendChild(el);
      板たち.push(板);
      return 板;
    }
    // 見方を当てる（1回の書きこみだけ: CSS の変数3つ）
    var 描く待ち = 0;
    function 当てる() {
      描く待ち = 0;
      地.style.setProperty('--立-角', 見.角 + 'deg');
      地.style.setProperty('--立-傾き', 見.傾き + 'deg');
      地.style.setProperty('--立-寄り', String(見.寄り * 合う));
    }
    function 描く() { if (!描く待ち) 描く待ち = requestAnimationFrame(当てる); }
    // 画面の大きさに合わせる（部屋の対角が画面に収まる）
    var 合う = 1;
    function 合わせる() {
      var r = 根.getBoundingClientRect(); if (!r.width || !r.height) return;
      var 対角 = Math.sqrt(W * W + D * D);
      合う = Math.min(r.width / (対角 * 1.02), r.height / ((対角 * Math.cos(見.傾き * Math.PI / 180)) + H * Math.sin(見.傾き * Math.PI / 180) * .9 + 40));
      合う = 挟む(合う, .25, 2);
      描く();
    }
    // 指: 左右＝回す・上下＝傾き・2本指＝寄る。8px までは押したのまま
    var 指 = {}, 始め = null, 動いた = false, 惰性 = 0, 速さ = 0, 前x = 0, 前t = 0;
    function 二本の間() { var k = Object.keys(指); if (k.length < 2) return 0; var a = 指[k[0]], b = 指[k[1]]; return Math.hypot(a.x - b.x, a.y - b.y); }
    根.addEventListener('pointerdown', function (e) {
      指[e.pointerId] = { x: e.clientX, y: e.clientY };
      cancelAnimationFrame(惰性); 惰性 = 0;
      始め = { x: e.clientX, y: e.clientY, 角: 見.角, 傾き: 見.傾き, 寄り: 見.寄り, 間: 二本の間() };
      動いた = false; 速さ = 0; 前x = e.clientX; 前t = performance.now();
    });
    根.addEventListener('pointermove', function (e) {
      if (!指[e.pointerId] || !始め) return;
      指[e.pointerId] = { x: e.clientX, y: e.clientY };
      var 間 = 二本の間();
      if (間 && 始め.間) { 見.寄り = 挟む(始め.寄り * 間 / 始め.間, .6, 1.8); 動いた = true; 描く(); return; }
      var dx = e.clientX - 始め.x, dy = e.clientY - 始め.y;
      if (!動いた && Math.hypot(dx, dy) < 8) return;
      if (!動いた) { 動いた = true; try { 根.setPointerCapture(e.pointerId); } catch (x) { } 根.setAttribute('data-回し中', ''); }
      見.角 = 始め.角 + dx * .45; 見.傾き = 挟む(始め.傾き - dy * .2, 30, 72);
      var t = performance.now(); if (t > 前t) { 速さ = (e.clientX - 前x) / (t - 前t); 前x = e.clientX; 前t = t; }
      描く();
    });
    function 離す(e) {
      delete 指[e.pointerId];
      if (Object.keys(指).length) { var k = Object.keys(指)[0]; 始め = { x: 指[k].x, y: 指[k].y, 角: 見.角, 傾き: 見.傾き, 寄り: 見.寄り, 間: 0 }; return; }
      始め = null; 根.removeAttribute('data-回し中');
      if (!動いた) return;
      // 少しだけ惰性で回る（止まったら何も動かさない）
      var v = 挟む(速さ * .45 * 16, -14, 14), 前 = performance.now();
      if (Math.abs(v) > .4 && !document.documentElement.hasAttribute('data-軽く')) {
        (function 回る() { var t = performance.now(), dt = (t - 前) / 16; 前 = t; v *= Math.pow(.9, dt); 見.角 += v * dt; 当てる(); if (Math.abs(v) > .1) 惰性 = requestAnimationFrame(回る); else { 惰性 = 0; 覚える(); } })();
      } else 覚える();
    }
    function 覚える() { if (typeof o.変わった === 'function') try { o.変わった({ 角: Math.round(見.角 * 10) / 10, 傾き: Math.round(見.傾き * 10) / 10, 寄り: Math.round(見.寄り * 100) / 100 }); } catch (e) { } }
    根.addEventListener('pointerup', 離す); 根.addEventListener('pointercancel', 離す);
    // 回したあとの「押した」は板に届けない（回すつもりでベッドが開かないように）
    根.addEventListener('click', function (e) { if (動いた) { e.stopPropagation(); e.preventDefault(); 動いた = false; } }, true);
    根.addEventListener('wheel', function (e) { e.preventDefault(); 見.寄り = 挟む(見.寄り * (e.deltaY < 0 ? 1.08 : 1 / 1.08), .6, 1.8); 描く(); 覚える(); }, { passive: false });
    var ro = typeof ResizeObserver === 'function' ? new ResizeObserver(合わせる) : null;
    if (ro) ro.observe(根); else window.addEventListener('resize', 合わせる);
    合わせる(); 当てる();
    return {
      根: 根, 床: 床, 壁: 壁たち, 置く: 置く, 合わせる: 合わせる,
      見方: function () { return { 角: 見.角, 傾き: 見.傾き, 寄り: 見.寄り }; },
      回す: function (角) { 見.角 = +角 || 0; 描く(); },
      消す: function () { cancelAnimationFrame(惰性); if (ro) ro.disconnect(); else window.removeEventListener('resize', 合わせる); 根.remove(); }
    };
  }
  道具.立体.預ける({ 作る: 作る });
});
