// 窓の枠（版3: 狭い画面でも横の大きさを変えられる・窓ごとに前回の形を覚え、初めての窓は最後に使った形で開く・窓は画面のいちばん上（見出し）までかぶってよい）
// 窓の枠（版2: 中身は wk-中 の中で必ず一番下までスクロールできる／左の札の列は長押しでつかんで動かせる。場所を覚える）
// 窓の枠（版1）: ページを全画面ではなく「画面の中の窓」で開く（宿の 窓の枠 と同じ考え。Windows のような窓）
//  ・窓は 動かせる（上の帯を引く）・大きさを変えられる（右下の角を引く）・帯を2回押すと最大／元にもどる
//  ・― で最小化すると、左のはし（☰ ランタンの反対側）に札が出る。札を押すと元の場所にもどる
//  ・✕ で閉じる。上の札をもう一度押すと開く。触った窓がいちばん上に来る
//  ・窓で開くのは台帳で 窓: true の塊（メニューの中身）。タブのページはいつも後ろにいて、窓を開いたまま字を打てる
//  ・窓の形（場所と大きさ）は ページごとに しまう に覚える（版3: 狭い画面でも横も変えられる。はじめは横いっぱい）
// どのページの窓も、ここの 着せる から生まれる（横）。土台は この口があれば窓で、なければ今までどおり全画面で見せる
土台.塊を登録({ 名前: '窓の枠', 版: 'v3', 道具: ['画面', 'しまう'], 席: 'なし', 聞く: [], 出す: [] }, function (道具) {
  var 狭い幅 = 700, 最小幅 = 220, 最小高 = 140, 二度押しms = 320, 上の番 = 10;
  var 札置き = document.createElement('div'); 札置き.className = 'wk-札置き'; document.body.appendChild(札置き);
  // 札の列の場所（縦の割合と、左右どちらのはしか）。長押し（0.4秒）でつかんで動かす。指を離した所を覚える
  var 列の場所 = 道具.しまう.読む('札の場所', null) || {}, 長押しms = 400, つかみ = null, 押した後の押しを捨てる = false;
  function 列を置く() {
    var y = isFinite(列の場所.y) ? 挟む(列の場所.y, 0.05, 0.95) : 0.5;
    札置き.style.top = (y * 100) + '%'; 札置き.setAttribute('data-側', 列の場所.側 === '右' ? '右' : '左');
  }
  列を置く();
  札置き.addEventListener('pointerdown', function (ev) {
    if (!ev.target.closest('.wk-左の札')) return;
    var 始め = { x: ev.clientX, y: ev.clientY, id: ev.pointerId, 的: ev.target };
    つかみ = { 始め: 始め, 時計: setTimeout(function () {
      if (!つかみ) return; つかみ.中 = true; 札置き.setAttribute('data-つかみ', '1');
      try { 始め.的.setPointerCapture(始め.id); } catch (e) { }
      if (navigator.vibrate) try { navigator.vibrate(15); } catch (e) { }
    }, 長押しms) };
  });
  札置き.addEventListener('pointermove', function (ev) {
    if (!つかみ) return;
    if (!つかみ.中) { if (Math.abs(ev.clientX - つかみ.始め.x) + Math.abs(ev.clientY - つかみ.始め.y) > 10) { clearTimeout(つかみ.時計); つかみ = null; } return; }
    ev.preventDefault();
    列の場所 = { y: ev.clientY / Math.max(1, window.innerHeight), 側: ev.clientX > window.innerWidth / 2 ? '右' : '左' }; 列を置く();
  });
  function つかみおわり() {
    if (!つかみ) return; clearTimeout(つかみ.時計);
    if (つかみ.中) { 札置き.removeAttribute('data-つかみ'); 道具.しまう.書く('札の場所', { y: +列の場所.y.toFixed(4), 側: 列の場所.側 }); 押した後の押しを捨てる = true; setTimeout(function () { 押した後の押しを捨てる = false; }, 350); }
    つかみ = null;
  }
  札置き.addEventListener('pointerup', つかみおわり); 札置き.addEventListener('pointercancel', つかみおわり);
  札置き.addEventListener('click', function (ev) { if (押した後の押しを捨てる) { ev.stopPropagation(); ev.preventDefault(); } }, true);
  札置き.addEventListener('contextmenu', function (ev) { ev.preventDefault(); });
  function 挟む(v, 下, 上) { return Math.min(上, Math.max(下, v)); }
  function 狭いか() { return window.innerWidth < 狭い幅; }
  function 既定(狭い) { return 狭い ? { x: 0, y: 0.02, w: 1, h: 0.58 } : { x: 0.46, y: 0.04, w: 0.52, h: 0.82 }; }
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
    var 名 = String(o.名前 || '窓'), 親 = 箱.parentNode, 形 = 整える(道具.しまう.読む('形-' + 名, null) || 道具.しまう.読む('形-前回', null), 親), 最大 = false, 状態 = '閉じ', 札 = null;
    箱.setAttribute('data-窓', '枠');
    var 帯 = document.createElement('div'); 帯.className = 'wk-帯';
    var 題 = document.createElement('span'); 題.className = 'wk-題'; 題.textContent = (o.絵 ? o.絵 + ' ' : '') + 名;
    var 小 = document.createElement('button'); 小.className = 'wk-ボ'; 小.textContent = '―'; 小.setAttribute('aria-label', '最小化');
    var 大 = document.createElement('button'); 大.className = 'wk-ボ'; 大.textContent = '□'; 大.setAttribute('aria-label', '最大化');
    var 閉 = document.createElement('button'); 閉.className = 'wk-ボ wk-閉'; 閉.textContent = '✕'; 閉.setAttribute('aria-label', '閉じる');
    帯.appendChild(題); 帯.appendChild(小); 帯.appendChild(大); 帯.appendChild(閉);
    箱.insertBefore(帯, 箱.firstChild);
    var 角 = document.createElement('div'); 角.className = 'wk-角'; 角.setAttribute('aria-hidden', 'true'); 箱.appendChild(角);
    // 中身はぜんぶ wk-中 に入れる。ここだけがスクロールするので、帯は動かず、下の端（角の分も）まで必ず見える
    var 中 = document.createElement('div'); 中.className = 'wk-中'; 箱.insertBefore(中, 角);
    function 中へ() { Array.prototype.slice.call(箱.childNodes).forEach(function (n) { if (n !== 帯 && n !== 角 && n !== 中) 中.appendChild(n); }); }
    中へ();
    if (typeof MutationObserver === 'function') new MutationObserver(中へ).observe(箱, { childList: true });
    function 置く() {
      if (最大) { 箱.style.left = '0'; 箱.style.top = '0'; 箱.style.width = '100%'; 箱.style.height = '100%'; 箱.setAttribute('data-最大', '1'); return; }
      箱.removeAttribute('data-最大');
      箱.style.left = (形.x * 100) + '%'; 箱.style.top = (形.y * 100) + '%'; 箱.style.width = (形.w * 100) + '%'; 箱.style.height = (形.h * 100) + '%';
    }
    function 覚える() { var f = { x: +形.x.toFixed(4), y: +形.y.toFixed(4), w: +形.w.toFixed(4), h: +形.h.toFixed(4) }; 道具.しまう.書く('形-' + 名, f); 道具.しまう.書く('形-前回', f); }
    function 前へ() { 箱.style.zIndex = String(++上の番); }
    function 札を外す() { if (札) { 札.remove(); 札 = null; } }
    var 窓 = {
      開く: function () { 札を外す(); 状態 = '開き'; 箱.hidden = false; 形 = 整える(形, 親); 置く(); 前へ(); if (o.見えた) o.見えた(); },
      閉じる: function () { if (状態 === '閉じ') return; 札を外す(); 状態 = '閉じ'; 箱.hidden = true; if (o.隠れた) o.隠れた('閉じた'); },
      最小化: function () {
        if (状態 !== '開き') return; 状態 = '小'; 箱.hidden = true;
        札 = document.createElement('button'); 札.className = 'wk-左の札'; 札.textContent = o.絵 || '🗔'; 札.title = 名; 札.setAttribute('aria-label', 名 + 'を開く');
        札.onclick = function () { 窓.開く(); }; 札置き.appendChild(札);
        if (o.隠れた) o.隠れた('小さくした');
      },
      前へ: 前へ,
      状態: function () { return 状態; },
      いちばん上か: function () { return 状態 === '開き' && +箱.style.zIndex === 上の番; }
    };
    小.onclick = 窓.最小化; 閉.onclick = 窓.閉じる;
    大.onclick = function () { 最大 = !最大; 置く(); };
    箱.addEventListener('pointerdown', 前へ, true);
    // 帯を引くと動く。2回押すと最大／元にもどる
    var 引き = null, 前の押し = 0;
    function 引きはじめ(ev, 種) {
      if (ev.button > 0 || 最大 && 種 === '角') return;
      if (種 === '動く' && ev.target.closest('.wk-ボ')) return;
      if (種 === '動く') { var 今 = Date.now(); if (今 - 前の押し < 二度押しms) { 前の押し = 0; 最大 = !最大; 置く(); return; } 前の押し = 今; if (最大) return; }
      ev.preventDefault();
      引き = { 種: 種, x: ev.clientX, y: ev.clientY, 形: { x: 形.x, y: 形.y, w: 形.w, h: 形.h }, W: 親.clientWidth, H: 親.clientHeight };
      try { ev.target.setPointerCapture(ev.pointerId); } catch (e) { }
    }
    function 引き中(ev) {
      if (!引き) return;
      var dx = (ev.clientX - 引き.x) / 引き.W, dy = (ev.clientY - 引き.y) / 引き.H, f = 引き.形;
      if (引き.種 === '動く') 形 = 整える({ x: f.x + dx, y: f.y + dy, w: f.w, h: f.h }, 親);
      else 形 = 整える({ x: f.x, y: f.y, w: f.w + dx, h: f.h + dy }, 親);
      置く();
    }
    function 引きおわり() { if (!引き) return; 引き = null; 覚える(); }
    帯.addEventListener('pointerdown', function (ev) { 引きはじめ(ev, '動く'); });
    角.addEventListener('pointerdown', function (ev) { 引きはじめ(ev, '角'); });
    [帯, 角].forEach(function (el) { el.addEventListener('pointermove', 引き中); el.addEventListener('pointerup', 引きおわり); el.addEventListener('pointercancel', 引きおわり); });
    window.addEventListener('resize', function () { if (状態 === '開き') { 形 = 整える(形, 親); 置く(); } });
    箱.hidden = true;
    return Object.freeze(窓);
  }
  道具.画面.窓の枠を預ける(Object.freeze({ 版: 'v1', 着せる: 着せる }));
});
