// 絵に乗せる（版1）2027-01-02（頼まれた事: 完成図の見本どおり、描けた絵に ＋人・＋せりふ・うしろ・人だけ）
//  使う所: 絵の窓（塊/お絵かき_中.js）。描けた絵の上に、宿の子の一枚絵と 吹き出しを乗せて、押して選ぶ・指で動かす・替える
//  ・乗せた物は 絵の記録の中に置く: 元 = 乗せる前の絵、乗 = [{ 種: '人', だれ, 顔, x, y, 幅 } | { 種: 'ふき', 字, x, y, 大, 形 }]（x・y は絵の中の まん中の % 、幅は絵の幅の %）
//  ・1つ変えるたびに 1枚に合わせた絵（u）も作る。だから 棚に残す・保存・使う・続きを直す・画風 は 前の道のまま
//  ・見えている上の重ねも 合わせる時も、描くのは 描く() の1か所だけ（見た目と残る絵が ずれない）。吹き出しの形は 塊/四コマ.js、人の絵の表は 塊/正装の顔.js（使う時に はじめて読む）
//  ・うしろ = 元 を別の絵に替える（初 = 描いた絵の控え、後 = 今のうしろの名）。人だけ = 元 を透けた絵に替える（抜 = 消す前の { 元, 後 }）。どちらも絵の大きさは変えないので、乗せた物の場所は そのまま
//  使い方: var 乗 = window.絵に乗せる(道具, { 板: 下の板を返す, 今: 今の絵の記録を返す, 替える(新しい記録, 絵の道具を出したままか), 選んだ(), 棚の所: 棚の板を出す要素, 描く(言葉, 比) → Promise<絵 のデータURL>, 描けるか() })
//    乗.置く(私, 親) → 絵の img ／ 乗.足す() → ＋人・＋せりふ・うしろ・人だけ の道具 ／ 乗.品(私) → { 名札, 並び } か null（選んでいない）／ 乗.外す()
window.絵に乗せる = function (道具, 借) {
  var 要 = 道具.部品.要, 人々 = ['ヒナタ', 'ミスト', '愛莉', '奈央', 'セツナ'], 選 = -1, 絵々 = {}, 四 = null, 台 = null, 下絵 = null, 布 = null, 待ち = 0, 書き中 = null;
  if (!document.getElementById('en-形')) {
    var st = 要('style', '', document.head); st.id = 'en-形';
    st.textContent = '.en{position:relative;width:fit-content;max-width:100%;margin:0 auto}.en-重ね{position:absolute;inset:1px;overflow:hidden;border-radius:var(--角);pointer-events:none}.en-重ね canvas{position:absolute;inset:0;width:100%;height:100%}' +
      '.en-品{position:absolute;transform:translate(-50%,-50%);min-width:44px;min-height:44px;padding:0;margin:0;border:0;background:none;border-radius:8px;cursor:grab;pointer-events:auto;touch-action:none;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}.en-品[aria-pressed=true]{outline:3px solid #e0457b;outline-offset:-1px}.en-品:focus-visible{outline:3px solid var(--文字,#333)}.en[data-抜] .ek-絵{background:repeating-conic-gradient(#e3e1e8 0 25%,#fff 0 50%) 0 0/20px 20px}';
  }
  function 字は(q) { return String(q.字 || '').trim() || '…'; }
  function 表(だれ) { return (window.正装の顔.一枚[だれ]) || {}; }
  function 顔の道(だれ, 顔) { var 正 = window.正装の顔, x = 表(だれ)[顔]; return x ? '絵/漫画/' + 正.絵の道(だれ, 顔, 'カラー').split('/').map(encodeURIComponent).join('/') + '.webp?v=' + (x.版 || 1) : ''; }
  function 絵を読む(u) { var i = 絵々[u]; if (i) return i.約; i = 絵々[u] = new Image(); i.約 = new Promise(function (ok, ng) { i.onload = ok; i.onerror = function () { delete 絵々[u]; ng(new Error('絵を読めなかった')); }; }); i.src = u; return i.約; }
  function 用意(列) { return window.四コマを用意(列.map(function (q) { return q.種 === 'ふき' ? 字は(q) : ''; }).join('')).then(function (x) { 四 = x; return Promise.all(列.filter(function (q) { return q.種 === '人'; }).map(function (q) { return 絵を読む(顔の道(q.だれ, q.顔)); })); }); }

  // ---- 描く（幅 w・高さ h の中へ）。返事 = 品ごとの 四角（押す所に使う。px）
  function 人の所(q, w, h) { var i = 絵々[顔の道(q.だれ, q.顔)], iw = w * q.幅 / 100, ih = iw * i.naturalHeight / i.naturalWidth; return { i: i, x: w * q.x / 100 - iw / 2, y: h * q.y / 100 - ih / 2, w: iw, h: ih, 倍: iw / i.naturalWidth }; }
  function 中へ(v, 長, 全) { return 長 + 16 >= 全 ? 全 / 2 : Math.max(長 / 2 + 8, Math.min(全 - 長 / 2 - 8, v)); } // 吹き出しは 絵の中に収める（字が切れない）
  function 描く(g, w, h, 列) {
    var 所 = [], 人 = []; // 人は いつも吹き出しの下
    列.forEach(function (q, n) { if (q.種 !== '人') return; var r = 所[n] = 人の所(q, w, h), x = 表(q.だれ)[q.顔]; var 傾 = (q.傾 || 0) * Math.PI / 180, mx = r.x + r.w / 2, my = r.y + r.h / 2, hx = x.頭[0] * r.倍 - r.w / 2, hy = (x.頭[1] + x.丈 * 0.75) * r.倍 - r.h / 2; g.save(); g.translate(mx, my); g.rotate(傾); g.drawImage(r.i, -r.w / 2, -r.h / 2, r.w, r.h); g.restore(); 人.push([mx + hx * Math.cos(傾) - hy * Math.sin(傾), my + hx * Math.sin(傾) + hy * Math.cos(傾)]); });
    列.forEach(function (q, n) {
      if (q.種 !== 'ふき') return; var s = w / 1080 * q.大, b = 四.吹き出しを測る(字は(q), Math.max(200, h * 0.62 / s), Math.max(160, w * 0.62 / s), 46), cx = 中へ(w * q.x / 100 / s, b.w, w / s), cy = 中へ(h * q.y / 100 / s, b.h, h / s), x = cx - b.w / 2, y = cy - b.h / 2, 先 = null;
      人.forEach(function (p) { var d = Math.hypot(p[0] / s - cx, p[1] / s - cy); if (!先 || d < 先[2]) 先 = [p[0] / s, p[1] / s, d]; });
      if (先) { var 余 = Math.max(0, 先[2] - Math.hypot(b.w, b.h) / 2), 進 = 先[2] ? (先[2] - 余 + Math.min(余 * 0.6, 130)) / 先[2] : 0; 先 = [cx + (先[0] - cx) * 進, cy + (先[1] - cy) * 進]; } // 口の方へ 短く向ける
      else 先 = [cx + (q.x > 50 ? -0.3 : 0.3) * b.w, cy + b.h / 2 + 46]; // 人がいなければ 下へ
      if (q.形 === '四角' || q.形 === '枠なし' || q.形 === '外の声') 先 = null;
      g.save(); g.scale(s, s); g.lineJoin = g.lineCap = 'round'; 四.吹き出し(g, b, x, y, 先 && 先[0], 先 && 先[1], 'ふつう', q.形, true); g.restore(); 所[n] = { x: x * s, y: y * s, w: b.w * s, h: b.h * s };
    });
    return 所;
  }
  function 絵にする(w, h, 透け, 中) { // 1枚の絵のデータURL。webp を書けない端末（iPhone）は jpeg、透ける絵なら png
    var c = document.createElement('canvas'), g = c.getContext('2d'); c.width = w; c.height = h; if (!透け) { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); } if (中) 中(g);
    var u = c.toDataURL('image/webp', 0.95); return /^data:image\/webp/.test(u) ? u : 透け ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', 0.94);
  }
  function 合わせる(元絵, 列, 透け) { var w = 元絵.naturalWidth, h = 元絵.naturalHeight; return 絵にする(w, h, 透け, function (g) { if (!透け) g.drawImage(元絵, 0, 0); 描く(g, w, h, 列); }); }

  // ---- 見せる
  function 重ねる(列) { // 布と 押す所を 今の並びに合わせる
    if (!台 || !台.isConnected || !下絵.naturalWidth) return; var 箱 = 台.querySelector('.en-重ね'), w = Math.min(1280, 下絵.naturalWidth), h = Math.round(w * 下絵.naturalHeight / 下絵.naturalWidth);
    if (!列.length) { 箱.textContent = ''; 布 = null; return; } if (!布) { 箱.textContent = ''; 布 = 要('canvas', '', 箱); } if (布.width !== w || 布.height !== h) { 布.width = w; 布.height = h; }
    var g = 布.getContext('2d'); g.clearRect(0, 0, w, h); var 所 = 描く(g, w, h, 列), 品 = 箱.querySelectorAll('.en-品');
    for (var k = 品.length; k > 列.length; k--) 品[k - 1].remove();
    列.forEach(function (q, n) { var b = 品[n] || 押す所(箱, n), r = 所[n]; b.style.cssText = 'left:' + (r.x + r.w / 2) / w * 100 + '%;top:' + (r.y + r.h / 2) / h * 100 + '%;width:' + r.w / w * 100 + '%;height:' + r.h / h * 100 + '%;z-index:' + (q.種 === 'ふき' ? 2 : 1); b.setAttribute('aria-pressed', n === 選 ? 'true' : 'false'); b.setAttribute('aria-label', q.種 === '人' ? q.だれ : 'せりふ「' + 字は(q) + '」'); b.setAttribute('data-種', q.種); });
  }
  function 置く(私, 親) {
    var 基 = 私.元 || 私.u, 列 = 私.乗 || [], 同じ = 台 && 台.parentNode === 親 && 下絵.getAttribute('data-基') === 'ある' && 下絵.基 === 基; if (選 >= 列.length) 選 = -1;
    if (!同じ) { 台 = 要('div', 'en', 親); 下絵 = 要('img', 'ek-絵', 台); 要('div', 'en-重ね', 台); 布 = null; 下絵.setAttribute('data-基', 'ある'); 下絵.基 = 基; 下絵.src = 基; }
    台.toggleAttribute('data-抜', !!私.抜);
    var 絵 = 下絵; if (列.length) Promise.all([用意(列), 絵.decode ? 絵.decode() : 絵を読む(基)]).then(function () { if (借.今() === 私 && 下絵 === 絵) 重ねる(私.乗); }, function () { if (借.今() === 私 && 下絵 === 絵) { 絵.基 = ''; 絵.src = 私.u; } }); // 部品を読めない時は 合わせた絵を そのまま見せる
    else 重ねる(列);
    return { 絵: 絵, 新: !同じ };
  }
  // 1つ変える = 合わせた絵を作って 新しい記録に替える（↩ の1歩になる）。中(写した並び) で直す
  function 人が(列) { return (列 || []).some(function (q) { return q.種 === '人'; }); }
  function 変える(中, あと, 替) { // 替 = 絵のうしろの替え { 元, 初, 後, 抜 }
    var 私 = 借.今(); if (!私) return Promise.resolve(); var 列 = (私.乗 || []).map(function (q) { return Object.assign({}, q); }); if (中) 中(列); 替 = Object.assign({}, 替); var 抜 = '抜' in 替 ? 替.抜 : 私.抜; if (抜 && !人が(列)) { 替 = { 元: 抜.元, 後: 抜.後, 抜: null }; 抜 = null; } // 人が いなくなったら うしろを戻す
    var 元 = 替.元 || 私.元 || 私.u;
    return Promise.all([用意(列), 絵を読む(元)]).then(function () { if (借.今() !== 私) return; var 新 = Object.assign({}, 私, 替, { 元: 元, 乗: 列, u: 列.length ? 合わせる(絵々[元], 列, !!抜) : 元, 残した: false, 残し中: false }); delete 新.塊; delete 新.番; Object.keys(絵々).forEach(function (k) { if (/^data:/.test(k) && k !== 元) delete 絵々[k]; }); 借.替える(新, !中); if (あと) あと(); }, function () { 道具.知らせ.出す('絵の部品を読めなかったよ。もう一度 押してみてね'); if (借.今() === 私 && 私.乗 && 私.乗.length) 重ねる(私.乗); });
  }
  function 選ぶ(n) { 選 = n; if (台) [].forEach.call(台.querySelectorAll('.en-品'), function (b, k) { b.setAttribute('aria-pressed', k === n ? 'true' : 'false'); }); 借.選んだ(); }
  // 2本の指で 大きさと（人は）傾き・まん中へ近づくと ぴとっと付いて線が出る。数は 手ざわりの表
  function 基を(動) { var p = Object.keys(動.指).map(function (k) { return 動.指[k]; }); return { q: Object.assign({}, 動.列[動.n]), x: p.reduce(function (a, v) { return a + v.x; }, 0) / p.length, y: p.reduce(function (a, v) { return a + v.y; }, 0) / p.length, 広: p[1] ? Math.max(20, Math.hypot(p[1].x - p[0].x, p[1].y - p[0].y)) : 0, 角: p[1] ? Math.atan2(p[1].y - p[0].y, p[1].x - p[0].x) * 180 / Math.PI : 0 }; }
  function 引いた形(動, 箱, 端) {
    var 手 = window.手ざわり, 前 = 動.基, 今 = 基を(動), r = 箱.getBoundingClientRect(), v = 動.列[動.n], 寄 = function (a, 先, 届) { return 手 ? 手.寄る(a, 先, 届) : a; };
    v.x = 端(寄(前.q.x + (今.x - 前.x) / r.width * 100, 50, 700 / r.width)); v.y = 端(前.q.y + (今.y - 前.y) / r.height * 100); if (v.種 === 'ふき') v.y = 寄(v.y, 50, 700 / r.height);
    if (前.広 && 今.広) { var 倍 = 今.広 / 前.広; if (v.種 === '人') { v.幅 = Math.round(Math.max(8, Math.min(200, 前.q.幅 * 倍))); v.傾 = Math.round(寄((((前.q.傾 || 0) + 今.角 - 前.角) % 360 + 540) % 360 - 180, 0, 5)); if (!v.傾) delete v.傾; } else v.大 = Math.round(Math.max(0.5, Math.min(3, 前.q.大 * 倍)) * 100) / 100; }
    線を(箱, v.x === 50, v.種 === 'ふき' && v.y === 50);
  }
  function 線を(箱, 縦, 横) { [['縦', 縦, 'left:50%;top:0;bottom:0;width:2px;margin-left:-1px'], ['横', 横, 'top:50%;left:0;right:0;height:2px;margin-top:-1px']].forEach(function (k) { var e = 箱.querySelector('[data-線="' + k[0] + '"]'); if (k[1] && !e && window.手ざわり) { e = 要('i', '', 箱); e.setAttribute('data-線', k[0]); e.style.cssText = 'position:absolute;z-index:3;background:#ff6fa5;pointer-events:none;' + k[2]; } else if (!k[1] && e) e.remove(); }); }
  function 押す所(箱, n) { // 押すと選ぶ。そのまま引くと動く。矢印でも動く
    function 二本目(e) { if (!動 || 動.指[e.pointerId] || Object.keys(動.指).length > 1 || !window.手ざわり || !手ざわり.強さを読む('二本指')) return; e.preventDefault(); e.stopPropagation(); 動.指[e.pointerId] = { x: e.clientX, y: e.clientY }; 動.基 = 基を(動); 動.済 = true; }
    function 動く(e) { if (!動 || !動.指[e.pointerId]) return; 動.指[e.pointerId] = { x: e.clientX, y: e.clientY }; if (!動.済 && Math.hypot(e.clientX - 動.x, e.clientY - 動.y) < 5) return; 動.済 = true; 引いた形(動, 箱, 端); if (!動.絵) 動.絵 = requestAnimationFrame(function () { if (動) { 動.絵 = 0; 重ねる(動.列); } }); }
    function 上げる(e) { if (!動 || !動.指[e.pointerId]) return; delete 動.指[e.pointerId]; if (Object.keys(動.指).length) { 動.基 = 基を(動); return; } var d = 終える(); if (e.type === 'pointercancel') { if (d.済) 重ねる(借.今().乗 || []); } else if (d.済) 変える(function (列) { if (列[n]) 列[n] = Object.assign({}, d.列[n]); }); }
    function 終える() { var d = 動; 動 = null; 線を(箱); window.removeEventListener('pointerdown', 二本目, true); ['pointermove', 'pointerup', 'pointercancel'].forEach(function (k) { window.removeEventListener(k, k === 'pointermove' ? 動く : 上げる, true); }); return d; }
    var b = 要('button', 'en-品', 箱), 動 = null; b.type = 'button'; function 端(v) { return Math.round(Math.max(0, Math.min(100, v)) * 10) / 10; }
    b.onpointerdown = function (e) { if (e.button || 動) return; 選ぶ(n); var q = (借.今().乗 || [])[n]; if (!q) return; 動 = { n: n, 指: {}, x: e.clientX, y: e.clientY, 列: 借.今().乗.map(function (v) { return Object.assign({}, v); }), 済: false }; 動.指[e.pointerId] = { x: e.clientX, y: e.clientY }; 動.基 = 基を(動); try { b.setPointerCapture(e.pointerId); } catch (x) { } window.addEventListener('pointerdown', 二本目, true); window.addEventListener('pointermove', 動く, true); window.addEventListener('pointerup', 上げる, true); window.addEventListener('pointercancel', 上げる, true); };
    b.onpointermove = function (e) { if (!動 || e.pointerId !== 動.id) return; var dx = e.clientX - 動.x, dy = e.clientY - 動.y, r = 箱.getBoundingClientRect(); if (!動.済 && Math.hypot(dx, dy) < 5) return; 動.済 = true; 動.列[n].x = 端(動.q.x + dx / r.width * 100); 動.列[n].y = 端(動.q.y + dy / r.height * 100); if (!動.絵) 動.絵 = requestAnimationFrame(function () { if (動) { 動.絵 = 0; 重ねる(動.列); } }); };
    b.onpointerup = function (e) { if (!動 || e.pointerId !== 動.id) return; var d = 動; 動 = null; if (d.済) 変える(function (列) { if (列[n]) { 列[n].x = d.列[n].x; 列[n].y = d.列[n].y; } }); };
    b.onpointercancel = function () { var d = 動; 動 = null; if (d && d.済) 重ねる(借.今().乗 || []); };
    b.onclick = function (e) { if (!e.detail) 選ぶ(n); };
    b.onkeydown = function (e) { var k = { ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, -2], ArrowDown: [0, 2] }[e.key]; if (!k) return; e.preventDefault(); 選ぶ(n); 変える(function (列) { 列[n].x = 端(列[n].x + k[0]); 列[n].y = 端(列[n].y + k[1]); }); };
    return b;
  }

  // ---- 足す・替える
  function 読んでから(する) { return window.四コマを用意('').then(する, function () { 道具.知らせ.出す('絵の部品を読めなかったよ。もう一度 押してみてね'); }); }
  function 人の板() {
    読んでから(function () { 借.板().開く({ 鍵: '人を足す', 題: 'だれを足す？', 品: 人々.filter(function (n) { return 表(n).わらう; }).map(function (n) { return { 絵道: 顔の道(n, 'わらう'), 字: n, 押す: function () { 借.板().閉じる(); 絵を読む(顔の道(n, 'わらう')).then(function () {
      var 私 = 借.今(); if (!私) return; var i = 絵々[顔の道(n, 'わらう')], 元 = 下絵, 比 = 元.naturalWidth ? 元.naturalHeight / 元.naturalWidth : 1, 幅 = Math.round(Math.min(64, 78 * 比 * i.naturalWidth / i.naturalHeight)), 人数 = (私.乗 || []).filter(function (q) { return q.種 === '人'; }).length;
      選 = (私.乗 || []).length; 変える(function (列) { 列.push({ 種: '人', だれ: n, 顔: 'わらう', x: [50, 24, 76][人数 % 3], y: Math.round(1000 - 幅 * i.naturalHeight / i.naturalWidth / 比 * 5) / 10, 幅: 幅 }); }, function () { 道具.知らせ.出す(n + 'が来たよ'); });
    }, function () { 道具.知らせ.出す(n + 'の絵を読めなかったよ'); }); } }; }) }); });
  }
  function 顔の板(n, q) { 読んでから(function () { 借.板().開く({ 鍵: '顔', 題: q.だれ + 'の顔', 品: Object.keys(表(q.だれ)).filter(function (h) { return !/^ギザ/.test(h); }).map(function (h) { return { 絵道: 顔の道(q.だれ, h), 字: h, 印: h === q.顔, 押す: function () { 借.板().閉じる(); 変える(function (列) { 列[n].顔 = h; }); } }; }) }); }); }
  function せりふ() {
    var 私 = 借.今(), 人 = 私 && (私.乗 || []).filter(function (q) { return q.種 === '人'; }).pop(), x = !人 ? 50 : 人.x > 50 ? Math.max(14, 人.x - 32) : Math.min(86, 人.x + 32); if (!私) return; 選 = (私.乗 || []).length;
    変える(function (列) { 列.push({ 種: 'ふき', 字: 'せりふ', x: x, y: 20, 大: 1.25, 形: 'ふつう' }); }, function () { 字の板(選); });
  }
  function 字の板(n) {
    var q = (借.今().乗 || [])[n]; if (!q || q.種 !== 'ふき') return; 借.板().開く({ 鍵: 'せりふの字', 題: 'せりふ', 閉じた: 書き終える, 中: function (箱) {
      var t = 要('textarea', '', 箱); t.rows = 2; t.maxLength = 60; t.value = q.字; t.setAttribute('aria-label', 'せりふの字'); t.style.cssText = 'width:100%;box-sizing:border-box;font-size:16px';
      t.oninput = function () { 書き中 = { n: n, 字: t.value }; clearTimeout(待ち); 待ち = setTimeout(書き終える, 500); }; setTimeout(function () { t.focus(); t.select(); }, 30);
    } });
  }
  function 書き終える() { clearTimeout(待ち); var w = 書き中; 書き中 = null; if (w) 変える(function (列) { if (列[w.n] && 列[w.n].種 === 'ふき') 列[w.n].字 = w.字; }); }
  function 形の板(n, q) { 読んでから(function () { 借.板().開く({ 鍵: 'せりふの形', 題: '吹き出しの形', 品: 四コマの形().map(function (h) { return { 描く: function (c) { window.四コマの絵.吹き出しの見本(c, h); }, 字: h, 印: h === q.形, 押す: function () { 借.板().閉じる(); 変える(function (列) { 列[n].形 = h; }); } }; }) }); }); }
  function 四コマの形() { return window.四コマの絵.吹形々; }
  // ---- うしろを替える・人だけにする
  var 場所 = [['全景', '宿の全景'], ['広間', '広間'], ['台ごし', 'カウンター'], ['掲示板', '掲示板'], ['暖炉', '暖炉'], ['棚', '酒場の棚'], ['窓', '窓'], ['鍵', '鍵の壁'], ['天井', '天井']], 棚板 = null, 後の字 = '';
  function 場の道(n) { return '絵/漫画/背景/' + encodeURIComponent(n) + '.webp?v=1'; }
  function 大きさ(私) { var 基 = 私.初 || 私.元 || 私.u; return 絵を読む(基).then(function () { return [絵々[基].naturalWidth, 絵々[基].naturalHeight]; }); }
  function うしろへ(u, 名, 言) { // u の絵を 今の絵の大きさいっぱいに切って 敷く。u = '' なら 白い地
    var 私 = 借.今(); if (!私) return Promise.resolve(); return Promise.all([大きさ(私), u ? 絵を読む(u) : null]).then(function (a) {
      if (借.今() !== 私) return; var w = a[0][0], h = a[0][1], i = u && 絵々[u], 元 = 絵にする(w, h, false, i && function (g) { var k = Math.max(w / i.naturalWidth, h / i.naturalHeight), iw = i.naturalWidth * k, ih = i.naturalHeight * k; g.imageSmoothingQuality = 'high'; g.drawImage(i, (w - iw) / 2, (h - ih) / 2, iw, ih); });
      return 変える(null, function () { 道具.知らせ.出す(言); }, { 元: 元, 初: 私.初 || (私.抜 ? 私.抜.元 : 私.元 || 私.u), 後: 名, 抜: null });
    }, function () { 道具.知らせ.出す('うしろの絵を読めなかったよ。もう一度 押してみてね'); });
  }
  function うしろの板() {
    var 私 = 借.今(); if (!私) return; var 後 = (私.抜 ? 私.抜.後 : 私.後) || '', 板 = 借.板(); function 品に(絵, 字, 名, 押す) { return { 絵: 絵, 字: 字, 印: 後 === 名, 押す: function () { 板.閉じる(); 押す(); } }; }
    板.開く({ 鍵: 'うしろ', 題: 'うしろに敷く絵', 品: (私.初 ? [品に('↩', '描いた絵に戻す', '無', function () { 変える(null, function () { 道具.知らせ.出す('描いた絵に戻したよ'); }, { 元: 私.初, 初: null, 後: '', 抜: null }); })] : []).concat([品に('⬜', 'なし（白い紙）', 'なし', function () { うしろへ('', 'なし', 'うしろを無しにしたよ'); }), 品に('🎨', '新しく描く', '描いた', 後を描く板), 品に('🖼', '棚の絵から', '棚の絵', 棚から)],
      場所.map(function (x) { var b = 品に('', x[1], x[0], function () { うしろへ(場の道(x[0]), x[0], '「' + x[1] + '」に替えたよ'); }); b.絵道 = 場の道(x[0]); return b; })) });
  }
  function 棚から() {
    棚板 = 棚板 || window.棚から足す(道具, 借.棚の所); 棚板.開く({ 鍵: 'うしろの棚', 題: 'うしろに敷く絵', 種: ['絵', '漫画', 'チラシ'], する: function (x, 読む) { return 読む().then(function (物) {
      var b = (物.絵 || [])[0]; if (!b) throw { わけ: 'この物には 絵が無いよ' }; var u = URL.createObjectURL(b); return うしろへ(u, '棚の絵', '「' + x.名 + '」に替えたよ').then(function () { URL.revokeObjectURL(u); delete 絵々[u]; 棚板.閉じる(); });
    }); } });
  }
  function 後を描く板() {
    借.板().開く({ 鍵: 'うしろを描く', 題: 'どんな うしろにする？', 中: function (箱) {
      var t = 要('textarea', '', 箱); t.rows = 2; t.maxLength = 200; t.value = 後の字; t.placeholder = '例: 夕方の森、木もれ日'; t.setAttribute('aria-label', 'うしろに描く物'); t.style.cssText = 'width:100%;box-sizing:border-box;font-size:16px'; t.oninput = function () { 後の字 = t.value; }; setTimeout(function () { t.focus(); }, 30);
      道具.部品.ボタン(箱, { 絵: '🖌', 字: '描く', 形: '送る', 押す: function () {
        var 字 = t.value.trim(), 私 = 借.今(); if (!字) return 道具.知らせ.出す('うしろに描く物を書いてね'); if (!私 || !借.描けるか()) return 道具.知らせ.出す('今は描けないよ。少し待ってね'); 借.板().閉じる();
        大きさ(私).then(function (a) { return 借.描く('人のいない背景だけの絵。' + 字, a[0] / a[1]); }).then(function (u) { if (借.今() === 私) return うしろへ(u, '描いた', 'うしろを描いたよ'); 道具.知らせ.出す('途中で絵が変わったから、うしろは替えなかったよ'); }, function (e) { 道具.知らせ.出す('うしろを描けなかったよ（' + String(e && (e.わけ || e.message) || e).slice(0, 60) + '）'); });
      } });
    } });
  }
  function 人だけ() {
    var 私 = 借.今(); if (!私) return; if (私.抜) return 変える(null, function () { 道具.知らせ.出す('うしろを戻したよ'); }, { 元: 私.抜.元, 後: 私.抜.後, 抜: null }); if (!人が(私.乗)) return 道具.知らせ.出す('この絵には 乗せた人がいないよ。＋人 で足してね');
    大きさ(私).then(function (a) { if (借.今() === 私) return 変える(null, function () { 道具.知らせ.出す('うしろを消したよ。保存すると 透けたまま使えるよ（棚に残すと うしろは白くなるよ）'); }, { 元: 絵にする(a[0], a[1], true), 抜: { 元: 私.元 || 私.u, 後: 私.後 || '' } }); });
  }
  function 品(私) { // 選んでいる品の道具
    var n = 選, q = 私 && (私.乗 || [])[n]; if (!q) return null; var 人か = q.種 === '人';
    function 倍に(v) { 変える(function (列) { var z = 列[n]; if (人か) z.幅 = Math.round(Math.max(8, Math.min(200, z.幅 * v)) * 10) / 10; else z.大 = Math.round(Math.max(0.5, Math.min(3, z.大 * v)) * 100) / 100; }); }
    return { 名札: 人か ? q.だれ : 'せりふ', 並び: (人か ? [{ 絵: '🙂', 字: '顔', 主: true, 押す: function () { 顔の板(n, q); } }] : [{ 絵: '✏', 字: '字を直す', 主: true, 押す: function () { 字の板(n); } }, { 絵: '💬', 字: '形', 題: '吹き出しの形', 押す: function () { 形の板(n, q); } }]).concat([
      { 絵: '−', 字: '小さく', 押す: function () { 倍に(0.88); } }, { 絵: '＋', 字: '大きく', 押す: function () { 倍に(1.14); } },
      { 絵: '🗑', 字: '外す', 危: true, 押す: function () { 借.板().閉じる(); 選 = -1; 変える(function (列) { 列.splice(n, 1); }, function () { 道具.知らせ.出す((人か ? q.だれ : 'せりふ') + 'を外したよ'); }); } }]) };
  }
  return { 置く: 置く, 品: 品, 外す: function () { if (選 >= 0) 選ぶ(-1); }, 足す: function () { return [{ 絵: '🧍', 字: '＋人', 題: '宿の子を足す', 押す: 人の板 }, { 絵: '💬', 字: '＋せりふ', 題: 'せりふを足す', 押す: せりふ }, { 絵: '🏞', 字: 'うしろ', 題: 'うしろの絵を替える', 押す: うしろの板 }, { 絵: '✂', 字: '人だけ', 題: 'うしろを消して 人だけにする（もう一度で戻す）', 印: !!(借.今() || {}).抜, 押す: 人だけ }]; } };
};
