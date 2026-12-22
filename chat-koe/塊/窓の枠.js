// 窓の枠 版11（12-19 ケンジ「上のバーは動かす挙動にしよう。Windows と同じで。左上の十字は消しちゃって」）: 上の帯を引くと窓が動く（ボタンの上は除く・2回押しで最大）。✣ は無し。大きさは4つの角とへり
// 窓の枠 版10（12-18 ケンジ「前の宿みたいに、上を持って伸ばすと伸びる・左の小さい十字を押して持つと動く・前はもっと幅が広かった」）:
//   v243 の 窓の枠 と同じ: 上の帯を引くと上へ伸びる（2回押しで最大／元）、左の ✣ を引くと窓が動く。はじめの形も v243 と同じ（スマホは横いっぱい、パソコンは真ん中に6割）
// 窓の枠 版9（12-18 ケンジ「チャットと窓がどうしても被る」）: チャットを開いている間に開く窓は、チャットの左の空いた所の真ん中に出る。チャットの幅を変えたら、かかる窓はよけ直す。幅は 道具.画面.話すの幅 から読む
// 窓の枠 版8（12-18 ケンジ「ウィンドウはサイズを変えられるように」）: 右下の角だけでなく、右・下・左のへりと左下の角でも大きさを変えられる（Windows と同じ）。角は金の ◢ で見えるように。
// 窓の枠 版7（12-18 ケンジ）: しまった窓の札は右のランタンと同じ形・同じ大きさ。中はランタンの絵ではなく窓の印だけ（見分けやすく、色もちがう）。
// 窓の枠（版6: チャットを開いても窓の大きさは変えない。チャットにかかる窓だけ、入る所まで左へよける（閉じたら元の場所へ）。12-18 ケンジ「パソコンでチャットを開くと窓が半分になる」）
// 窓の枠（版5: 窓は開くたびに画面の真ん中に出る。大きさは覚えたまま。最小化から戻すときは元の場所）
// 窓の枠（版4: 左の札を1枚ずつ上下に引いて動かせる・場所を窓ごとに覚える・見た目は木の板にランタン）
// 窓の枠（版3: 狭い画面でも横の大きさを変えられる・窓ごとに前回の形を覚え、初めての窓は最後に使った形で開く・窓は画面のいちばん上（見出し）までかぶってよい）
// 窓の枠（版2: 中身は wk-中 の中で必ず一番下までスクロールできる／左の札の列は長押しでつかんで動かせる。場所を覚える）
// 窓の枠（版1）: ページを全画面ではなく「画面の中の窓」で開く（宿の 窓の枠 と同じ考え。Windows のような窓）
//  ・窓は 動かせる（上の帯を引く）・大きさを変えられる（右下の角を引く）・帯を2回押すと最大／元にもどる
//  ・― で最小化すると、左のはし（🏮 ランタンの反対側）に札（木の板にランタン）が出る。札を押すと元の場所にもどる。札は上下に引いて動かせて、場所を覚える
//  ・✕ で閉じる。上の札をもう一度押すと開く。触った窓がいちばん上に来る
//  ・窓で開くのは台帳で 窓: true の塊（メニューの中身）。タブのページはいつも後ろにいて、窓を開いたまま字を打てる
//  ・窓の形（場所と大きさ）は ページごとに しまう に覚える（版3: 狭い画面でも横も変えられる。はじめは横いっぱい）
// どのページの窓も、ここの 着せる から生まれる（横）。土台は この口があれば窓で、なければ今までどおり全画面で見せる
土台.塊を登録({ 名前: '窓の枠', 版: 'v13', 道具: ['画面', 'しまう'], 席: 'なし', 聞く: [], 出す: [] }, function (道具) {
  var 狭い幅 = 700, 最小幅 = 220, 最小高 = 140, 二度押しms = 320, 上の番 = 10;
  // 版4: 左の札は1枚ずつ、上下に引いて動かせる（横には動かない）。離した所を窓ごとに覚える（しまう '札-窓の名'）。
  //   少ししか動かなければ「押した」＝窓をもどす。札の見た目は今の宿の引き出しのタブ（木の板にランタン）
  var 札置き = document.createElement('div'); 札置き.className = 'wk-札置き'; document.body.appendChild(札置き);
  var 動きの幅 = 8, 札の間 = 72, 札の基 = (道具.しまう.読む('札の場所', null) || {}).y; // 版3の列の場所があれば、はじめの札はそこから
  function 札のy(b) { return +b.getAttribute('data-y'); }
  function 札を置く(b, y) { y = 挟む(y, 0.06, 0.94); b.setAttribute('data-y', y.toFixed(4)); b.style.top = (y * 100).toFixed(2) + '%'; }
  // 覚えた場所がない札は、ほかの札と重ならない所へ
  function 空いた所() {
    var H = Math.max(1, window.innerHeight), 他 = Array.prototype.map.call(札置き.children, 札のy), y = typeof 札の基 === 'number' && isFinite(札の基) ? 札の基 : 0.4;
    for (var n = 0; n < 12 && 他.some(function (v) { return Math.abs(v - y) * H < 札の間 - 6; }); n++) { y += 札の間 / H; if (y > 0.94) y = 0.08; }
    return y;
  }
  function 札を作る(名, 絵, 押す) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'wk-左の札'; b.title = 名; b.setAttribute('aria-label', 名 + 'を開く');
    var 印 = document.createElement('span'); 印.className = 'wk-札の絵'; 印.textContent = 絵 || '🗔'; b.appendChild(印);
    var 覚え = 道具.しまう.読む('札-' + 名, null);
    札を置く(b, typeof 覚え === 'number' && isFinite(覚え) ? 覚え : 空いた所()); 札置き.appendChild(b);
    var 押し = null, 動かした時 = 0;
    b.addEventListener('pointerdown', function (ev) {
      if (ev.button > 0) return;
      押し = { y: ev.clientY, 元: 札のy(b), 動いた: false };
      try { b.setPointerCapture(ev.pointerId); } catch (e) { }
    });
    b.addEventListener('pointermove', function (ev) {
      if (!押し) return; var dy = ev.clientY - 押し.y;
      if (!押し.動いた && Math.abs(dy) < 動きの幅) return;
      押し.動いた = true; b.setAttribute('data-引き', '1'); ev.preventDefault();
      札を置く(b, 押し.元 + dy / Math.max(1, window.innerHeight));
    });
    function 離した() {
      var p = 押し; 押し = null; if (!p) return; b.removeAttribute('data-引き');
      if (p.動いた) { 動かした時 = Date.now(); 道具.しまう.書く('札-' + 名, 札のy(b)); }
    }
    b.addEventListener('pointerup', 離した); b.addEventListener('pointercancel', 離した);
    // 押した（ほとんど動かなかった）ときだけ もどす。引いたあとの click は捨てる
    b.addEventListener('click', function () { if (Date.now() - 動かした時 < 400) return; 押す(); });
    b.addEventListener('contextmenu', function (ev) { ev.preventDefault(); });
    return b;
  }
  // 版6: チャット（右の板）が開いたら、かかる窓だけ左へよける。大きさはそのまま
  var よけ手 = [];
  function 話すの幅() { return document.documentElement.hasAttribute('data-話す') && !狭いか() ? 道具.画面.話すの幅() : 0; }
  if (typeof MutationObserver === 'function') new MutationObserver(function () { よけ手.forEach(function (f) { try { f(); } catch (e) { } }); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-話す'] });
  function 挟む(v, 下, 上) { return Math.min(上, Math.max(下, v)); }
  function 狭いか() { return window.innerWidth < 狭い幅; }
  function 既定(狭い) { return 狭い ? { x: 0, y: 0.06, w: 1, h: 0.88 } : { x: 0.2, y: 0.08, w: 0.6, h: 0.84 }; } // v243 の wk既定の形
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
    var 名 = String(o.名前 || '窓'), 親 = 箱.parentNode, 形 = 整える(道具.しまう.読む('形2-' + 名, null) || 道具.しまう.読む('形2-前回', null), 親), 最大 = false, 状態 = '閉じ', 札 = null;
    箱.setAttribute('data-窓', '枠');
    var 帯 = document.createElement('div'); 帯.className = 'wk-帯';
    var 題 = document.createElement('span'); 題.className = 'wk-題'; 題.textContent = (o.絵 ? o.絵 + ' ' : '') + 名;
    var 小 = document.createElement('button'); 小.className = 'wk-ボ'; 小.textContent = '―'; 小.setAttribute('aria-label', '最小化');
    var 大 = document.createElement('button'); 大.className = 'wk-ボ'; 大.textContent = '□'; 大.setAttribute('aria-label', '最大化');
    var 閉 = document.createElement('button'); 閉.className = 'wk-ボ wk-閉'; 閉.textContent = '✕'; 閉.setAttribute('aria-label', '閉じる');
    var 十字 = document.createElement('button'); 十字.type = 'button'; 十字.className = 'wk-動かす'; 十字.textContent = '✣'; 十字.setAttribute('aria-label', '窓を動かす');
    // 版12（12-22 ケンジ「メニューから開く窓に戻るボタン。一回一回開き直さなくていいように」）: 左はしに ‹ 戻る（1つ前の窓へ・無ければメニュー）
    if (typeof o.戻る === 'function') { var 戻 = document.createElement('button'); 戻.type = 'button'; 戻.className = 'wk-ボ wk-戻る'; 戻.textContent = '‹'; 戻.setAttribute('aria-label', '戻る'); 戻.title = '戻る（1つ前の窓・メニュー）'; 戻.onclick = function (e) { e.stopPropagation(); o.戻る(); }; 帯.appendChild(戻); }
    帯.appendChild(題); 帯.appendChild(小); 帯.appendChild(大); 帯.appendChild(閉); // 版11: ✣ は帯に出さない（帯そのものが つかむ所）
    箱.insertBefore(帯, 箱.firstChild);
    var 角 = document.createElement('div'); 角.className = 'wk-角'; 角.setAttribute('aria-hidden', 'true'); 箱.appendChild(角);
    // 版8: Windows と同じく、右・下・左のへりと左下の角でも大きさを変えられる（へりは見えない 10px のつかみ。上のへりは帯＝動かす）
    var へり = ['右', '下', '左', '左下', '上', '左上', '右上'].map(function (向き) { var e = document.createElement('div'); e.className = 'wk-へり'; e.setAttribute('data-向き', 向き); e.setAttribute('aria-hidden', 'true'); 箱.appendChild(e); return e; });
    // 中身はぜんぶ wk-中 に入れる。ここだけがスクロールするので、帯は動かず、下の端（角の分も）まで必ず見える
    var 中 = document.createElement('div'); 中.className = 'wk-中'; 箱.insertBefore(中, 角);
    function 中へ() { Array.prototype.slice.call(箱.childNodes).forEach(function (n) { if (n !== 帯 && n !== 角 && n !== 中 && へり.indexOf(n) < 0) 中.appendChild(n); }); }
    中へ();
    if (typeof MutationObserver === 'function') new MutationObserver(中へ).observe(箱, { childList: true });
    function 置く() {
      if (最大) { 箱.style.left = '0'; 箱.style.top = '0'; 箱.style.width = '100%'; 箱.style.height = '100%'; 箱.setAttribute('data-最大', '1'); return; }
      箱.removeAttribute('data-最大');
      箱.style.left = (形.x * 100) + '%'; 箱.style.top = (形.y * 100) + '%'; 箱.style.width = (形.w * 100) + '%'; 箱.style.height = (形.h * 100) + '%';
    }
    function 覚える() { var f = { x: +形.x.toFixed(4), y: +形.y.toFixed(4), w: +形.w.toFixed(4), h: +形.h.toFixed(4) }; 道具.しまう.書く('形2-' + 名, f); 道具.しまう.書く('形2-前回', f); }
    function 前へ() { if (上の番 > 1800) 上の番 = 10; 箱.style.zIndex = String(++上の番); } // チャット（2000）より上へは行かない
    function 札を外す() { if (札) { 札.remove(); 札 = null; } }
    var 窓 = {
      開く: function () { 札を外す(); var 戻す = 状態 === '小'; 状態 = '開き'; 箱.hidden = false; 形 = 整える(形, 親); if (!戻す) { var 空き = 空きの幅(); 形.x = Math.max(0, (空き - 形.w) / 2); 形.y = (1 - 形.h) / 2; } よけ前 = null; 置く(); よける(); 前へ(); if (o.見えた) o.見えた(); },
      閉じる: function () { if (状態 === '閉じ') return; 札を外す(); 状態 = '閉じ'; 箱.hidden = true; if (o.隠れた) o.隠れた('閉じた'); },
      最小化: function () {
        if (状態 !== '開き') return; 状態 = '小'; 箱.hidden = true;
        札 = 札を作る(名, o.絵, function () { 窓.開く(); });
        if (o.隠れた) o.隠れた('小さくした');
      },
      前へ: 前へ,
      // 版13（12-22）: チャットの左の空きに収める（左のメニューから開いた時。形は覚えない）
      収める: function () { var a = 空きの幅(); if (状態 !== '開き' || 最大 || !(a > 0) || 形.w <= a) return; 形.w = a; 形.x = 0; 置く(); },
      状態: function () { return 状態; },
      いちばん上か: function () { return 状態 === '開き' && +箱.style.zIndex === 上の番; }
    };
    小.onclick = 窓.最小化; 閉.onclick = 窓.閉じる;
    大.onclick = function () { 最大 = !最大; 置く(); };
    箱.addEventListener('pointerdown', 前へ, true);
    // 帯を引くと動く。2回押すと最大／元にもどる
    var 引き = null, 前の押し = 0;
    function 引きはじめ(ev, 種) {
      if (ev.button > 0 || 最大 && 種 !== '帯') return;
      if (種 === '帯' && ev.target.closest('.wk-ボ, .wk-動かす')) return;
      // 版11（12-19 ケンジ「上のバーは動かす挙動に。Windows と同じ。左上の十字は消す」）: 帯を引くと窓が動く。2回押すと最大／元
      if (種 === '帯') { var 今 = Date.now(); if (今 - 前の押し < 二度押しms) { 前の押し = 0; 最大 = !最大; 置く(); return; } 前の押し = 今; if (最大) return; 種 = '動く'; }
      ev.preventDefault();
      引き = { 種: 種, x: ev.clientX, y: ev.clientY, 形: { x: 形.x, y: 形.y, w: 形.w, h: 形.h }, W: 親.clientWidth, H: 親.clientHeight };
      try { ev.target.setPointerCapture(ev.pointerId); } catch (e) { }
    }
    function 引き中(ev) {
      if (!引き) return;
      var dx = (ev.clientX - 引き.x) / 引き.W, dy = (ev.clientY - 引き.y) / 引き.H, f = 引き.形;
      if (引き.種 === '動く') 形 = 整える({ x: f.x + dx, y: f.y + dy, w: f.w, h: f.h }, 親);
      else {
        var 種 = 引き.種 === '角' ? '右下' : 引き.種, n = { x: f.x, y: f.y, w: f.w, h: f.h }, 最w = Math.min(1, 最小幅 / 引き.W);
        if (種.indexOf('右') >= 0 || 種 === '右下') n.w = f.w + dx;
        if (種.indexOf('下') >= 0) n.h = f.h + dy;
        if (種.indexOf('上') >= 0) { var 下端 = f.y + f.h, 最h = Math.min(1, 最小高 / 引き.H); n.y = 挟む(f.y + dy, 0, 下端 - 最h); n.h = 下端 - n.y; }
        if (種.indexOf('左') >= 0) { var 右端 = f.x + f.w; n.x = 挟む(f.x + dx, 0, 右端 - 最w); n.w = 右端 - n.x; }
        形 = 整える(n, 親);
      }
      置く();
    }
    function 引きおわり() { if (!引き) return; 引き = null; よけ前 = null; 覚える(); }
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
      var C = 話すの幅();
      if (!C) { if (よけ前 != null && 状態 === '開き' && !引き) { 形.x = よけ前; 置く(); } よけ前 = null; return; }
      if (状態 !== '開き' || 最大) return;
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
});
