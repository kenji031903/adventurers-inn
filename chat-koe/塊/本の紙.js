// 本の紙 版1（12-27 けんじ「この作り、もうまんま知識の書庫の本じゃん。知識の書庫のファイルの形式もこれに揃える？」）: 書庫の本（.md）を、木の枠の中の 罫線の紙に分けて、左右にめくって読む
//   知識の書庫 が 初めて見えた時に読む部品（塊ではない）。本のファイルには さわらない。見せ方だけなので、前からの本も これからの本も 同じ形になる
//   ・紙に分ける決まり: 見出し（いちばん上の段と その次）ごとに 新しい紙。3分の1に満たない短い章は、入りきるなら 前の紙に続ける。長い章は 罫線の数で切って次の紙へ
//     段落・命令の字は行で、並びは1つずつ、表は横の列ごとに切り、続きの紙にも表の頭を出す。見出しだけが紙の下に残らない。絵は先に置き場を取るので、届いても 字が動かない
//   ・1枚に収まる本は 1枚だけ（めくる印も もくじ も出さない）
//   ・速さ: 長い本は 5千字ほどの束に分け、見る束だけ すぐ組む。残りは手の空いた時に。画面に置くのは 今と前後の3枚だけ
//   ・めくる動き・指・罫線・木の枠は 塊/紙めくり.js（図をめくる頁と 同じ1つ）。ここは どこで紙を切るか・今どこか だけ
//   本の紙(道具, 親, o) … o = { 題, 道の字, 文, 途中, 描く(親, 文), 絵の形(名, [横, 縦]?), 所, 目次が変わった() } → { 替える(文, 途中), 所(), 目次か(), 目次(開く), 片づける() }
window.本の紙 = function (道具, 親, o) {
  var 要 = 道具.部品.要, 印 = function (d) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>'; };
  if (!document.getElementById('hon-形')) {
    var st = document.createElement('style'); st.id = 'hon-形';
    st.textContent = 紙めくり.形 + '.hon{' + 紙めくり.木の色 + '--kabe:var(--本館-木目);--zu-ji:#fffdf6;--zu-g1:#fffdf6;--zu-g2:#c8ab6c;--zu-g3:#4a3520;--zu-g4:#6b5030;--zu-n1:#fffaf0;--zu-n2:#c8ab6c;--zu-n3:#3b2a18;--zu-n4:#6b5030;flex:1 1 auto;min-height:0;display:flex;color:#4a3520}'
      // 書庫の窓: 本の形の時は 札（最近・資料室…）と説明をしまって、紙を大きく。📚 もどる で前の棚
      + '.sk[data-形="本"]>.wk-中{padding-bottom:env(safe-area-inset-bottom);overflow:hidden}.sk[data-形="本"] .部-札たち,.sk[data-形="本"] .wk-中>.部-様子{display:none}.sk[data-形="本"] .部-帯{flex:none;flex-wrap:nowrap}.sk[data-形="本"] .部-帯>.部-ボ{flex:none}.sk[data-形="本"] .部-帯>.部-様子{flex:1 1 0;min-width:0;margin:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}'
      + '.sk[data-形="本"] .部-中{flex:1 1 0;padding:0;overflow:hidden;display:flex;flex-direction:column}.sk[data-形="本"] :is(.sk-紙,.sk-本){flex:1 1 auto;min-height:0;display:flex;flex-direction:column}.sk[data-形="本"] .sk-紙>:is(.sk-題,.sk-道){display:none}'
      + '.hon *{box-sizing:border-box;min-width:0}.hon :is(b,h4,h5,th){font-weight:700}.hon-枠{position:relative;flex:1;width:100%;max-width:900px;margin:0 auto}.hon .men{position:relative;display:flex;flex-direction:column;height:100%;overflow:hidden}.hon button{font:inherit;color:inherit;cursor:pointer}.hon :focus-visible{outline:3px solid #e0a020;outline-offset:2px}.hon .maki:focus-visible{outline:none}'
      // 紙の中の字。どの高さも 罫線（--r）の何倍か
      + '.hon-字{padding-inline:max(18px,50% - 310px);overflow-wrap:anywhere}.hon-字 .sk-文{margin:0;font-size:inherit;line-height:inherit;white-space:normal;word-break:normal}.hon-字 :is(p,pre){white-space:pre-wrap}.hon-字 :is(h4,h5){border:0;color:#6e4a24;font-size:17px;padding:0}.hon-字 h4{font-size:19px}.hon-字 .sk-文>:first-child{margin-top:0}.hon-字 :is(b,mark,s,code,.sk-つなぎ){line-height:0}.hon-字 code{background:#7a523018}.hon-字 mark{background:linear-gradient(transparent 55%,#f3d98a 0);color:inherit}'
      + '.hon-字 pre{overflow:visible;overflow-wrap:anywhere;touch-action:pan-y;background:#fbf1da;box-shadow:inset 0 0 0 1px #c8ab6c80}.hon-字 blockquote{padding:0 0 0 14px;border:0;color:#6b5030;box-shadow:inset 3px 0 0 #c8ab6c}.hon-字 hr{height:var(--r);margin:0 0 var(--r);border:0;background:linear-gradient(#c8ab6c,#c8ab6c) center/60% 1.5px no-repeat}'
      + '.hon-字 li.hon-続き{list-style:none}.hon-字 .sk-つなぎ{color:#8a4a12;text-decoration:underline;text-underline-offset:3px}.hon-道{height:var(--r);overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-size:13px;color:#8a6a3c}.hon-注{font-size:14px;color:#8a6a3c}'
      // 広い表: 紙に貼った別の紙。横に送れる
      + '.hon-字 .sk-横{overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:thin;margin:0 0 var(--r);touch-action:pan-x pan-y;background:#fffaf0;box-shadow:inset 0 0 0 1px #c8ab6c}.hon-字 table{margin:0;width:max-content;min-width:100%;border-collapse:separate;border-spacing:0;font-size:15px}.hon-字 :is(th,td){border:0;padding:0 10px;min-width:5em;max-width:13em;text-align:left;vertical-align:top;box-shadow:inset -1px -1px 0 #c8ab6c80}.hon-字 th{background:#f3e4c0;color:#4a3520}.hon-字 table[data-列="2"]{width:100%}'
      // 絵: 置き場の高さは 行の何倍か（data-行）。押すと大きく見る
      + '.hon-絵{margin:0 0 var(--r)}.hon-字 .sk-絵{margin:0;height:calc(var(--r)*var(--行の数,4));min-height:0;background:none;display:flex;align-items:center;justify-content:center;border-radius:6px}.hon-字 .sk-絵:not([data-段階]){background:#f3e4c0}.hon-字 .sk-絵 img[hidden]{display:none}.hon-字 .sk-絵 img,.hon-字 .sk-絵[data-段階="小"] img{width:auto;max-width:100%;max-height:100%;object-fit:contain;filter:none}.hon-字 .sk-絵の仮{padding:0 8px;line-height:1.5}'
      // もくじ の紙
      + '.hon-目{list-style:none;margin:0;padding:0}.hon-目 button{display:flex;width:100%;height:calc(var(--r)*1.5);align-items:center;gap:8px;padding:0 2px;border:0;background:none;text-align:left;-webkit-tap-highlight-color:#e0b04040}.hon-目 li{height:calc(var(--r)*1.5)}.hon-目紙{background-size:100% calc(var(--r)*1.5)}.hon-目 span{flex:0 1 auto;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.hon-目 u{flex:1 1 12px;height:0;border-bottom:2px dotted #c8ab6c;text-decoration:none}.hon-目 i{font-style:normal;font-size:15px;color:#7a4a1c}.hon-目 [data-深="1"] button{padding-left:1.2em;font-size:15px}.hon-目 button[aria-current]{color:#a0522d;font-weight:700}';
    document.head.appendChild(st);
  }
  var 根 = 要('div', 'hon', 親), 枠 = 要('div', 'hon-枠 kiwaku', 根), 面 = 要('div', 'men', 枠), 帯 = 要('header', 'obi', 面), 場 = 要('div', '', 面);
  function 釦(組, 名) { var b = 要('button', 組, 帯); b.type = 'button'; b.setAttribute('aria-label', 名); return b; }
  var 前へ = 釦('ya', '前の紙へ'), 上へ = 釦('ue', 'もくじ'), 次へ = 釦('ya', '次の紙へ'); 上へ.removeAttribute('aria-label');
  前へ.innerHTML = 印('M15 5l-7 7 7 7'); 次へ.innerHTML = 印('M9 5l7 7-7 7');
  var 小 = 要('small', '', 上へ); 小.innerHTML = 印('M5 7h14M5 12h14M5 17h14'); var 小の字 = 要('span', '', 小), 行1 = 要('span', 'gyo', 上へ), 題 = 要('b', '', 行1), 数 = 要('i', '', 行1); 題.setAttribute('aria-live', 'polite');

  // ---- 本の字を 束に分ける。見出しと章の頭も ここで拾う（まだ組んでいない束の 見出しも もくじに出すため）
  var 束々 = [], 見出し々 = [], 章深 = 1, 今の文 = '', 途中か = false;
  function 素(字) { return String(字).replace(/!\[\[[^\]]*\]\]/g, '').replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\*\*|==|~~|`/g, '').trim(); }
  function 束に分ける(文) {
    var 行 = String(文 || '').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').replace(/^---\n[\s\S]*?\n---\n?/, '').split('\n'), 囲 = false, 頭々 = {}, 深々 = {}, 量 = 0, 今 = null, h;
    var 切れ目 = [], i; 束々 = []; 見出し々 = [];
    for (i = 0; i < 行.length; i++) { if (/^\s*```/.test(行[i])) 囲 = !囲; else if (!囲 && (h = /^(#{1,6})\s+(.*)$/.exec(行[i]))) { 頭々[i] = { 深: h[1].length, 字: 素(h[2]) || '（題なし）' }; 深々[h[1].length] = (深々[h[1].length] || 0) + 1; } else if (!囲 && /^\s*$/.test(行[i])) 切れ目[i] = true; }
    章深 = 0; var 計 = 0; for (i = 1; i <= 6; i++) { 計 += 深々[i] || 0; if (計 && !章深) 章深 = i; if (計 >= 2) { 章深 = i; break; } }
    function 新しく() { 今 = { 行: [], 見: [], 紙: null }; 束々.push(今); 量 = 0; }
    新しく();
    for (i = 0; i < 行.length; i++) {
      h = 頭々[i]; var 章 = !!h && h.深 <= 章深; if ((章 && 量 > 5000) || (切れ目[i] && 量 > 6000)) 新しく();
      if (h) { var x = { 深: h.深, 字: h.字, 章: 章, 束: 束々.length - 1, 枚: 0 }; 今.見.push(見出し々.length); 見出し々.push(x); }
      今.行.push(行[i]); 量 += 行[i].length + 1;
    }
  }

  // ---- 1束を組む: 見えない紙に1回だけ全部並べて 高さを読み（読むのは ここだけ）、切る所を決めてから まとめて切る
  var 測り = null, 行高 = 30, 行数 = 10, 内幅 = 300;
  function 中の行(h) { return Math.max(0, Math.round(h / 行高)); }
  function 絵を整える(箱) { // 絵は 段落から出して 1つの置き場に。並び・表の中の絵は その場で小さく
    Array.prototype.slice.call(箱.querySelectorAll('.sk-絵')).forEach(function (e) {
      var p = e.parentNode, 名 = e.getAttribute('data-絵') || '', 上 = Math.max(3, 行数), k = 4;
      if (p.tagName === 'P' && p.parentNode === 箱) {
        var 後 = document.createRange(); 後.setStartAfter(e); 後.setEndAfter(p.lastChild); var 残 = 後.extractContents(), 台 = document.createElement('div'); 台.className = 'hon-絵'; p.after(台); 台.appendChild(e);
        if (残.textContent.trim() || 残.querySelector('.sk-絵')) { var q = document.createElement('p'); q.appendChild(残); if (q.firstChild && q.firstChild.nodeName === 'BR') q.firstChild.remove(); 台.after(q); } if (p.lastChild && p.lastChild.nodeName === 'BR') p.lastChild.remove(); if (!p.textContent.trim() && !p.querySelector('.sk-絵')) p.remove();
        var 形 = o.絵の形 && o.絵の形(名); k = 形 ? Math.ceil(Math.min(形[1], Math.min(内幅, 形[0]) * 形[1] / 形[0]) / 行高) : Math.min(9, 上); k = Math.max(2, Math.min(上, k));
      }
      e.style.setProperty('--行の数', k); var img = e.querySelector('img'); if (img) img.addEventListener('load', function () { if (o.絵の形 && img.naturalWidth) o.絵の形(名, [img.naturalWidth, img.naturalHeight]); });
    });
    Array.prototype.forEach.call(箱.querySelectorAll('table'), function (t) { var n = 0; Array.prototype.forEach.call(t.rows, function (r) { n = Math.max(n, r.cells.length); }); t.setAttribute('data-列', n); });
  }
  // el の中で、高さ y から下にある はじめの字（字ごとに場所を聞くが、半分ずつ しぼるので 15回ほど）
  function 字の所(el, y) {
    var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), 列 = [], 全 = 0, n, r = document.createRange(); while ((n = w.nextNode())) { 列.push({ n: n, 始: 全 }); 全 += n.data.length; }
    function 所(i) { var a = 0, b = 列.length - 1; while (a < b) { var m = (a + b + 1) >> 1; if (列[m].始 <= i) a = m; else b = m - 1; } return { n: 列[a].n, i: i - 列[a].始 }; }
    function 下か(i) { for (var k = i; k < 全 && k < i + 60; k++) { var p = 所(k); r.setStart(p.n, p.i); r.setEnd(p.n, p.i + 1); var c = r.getClientRects(); c = c[c.length - 1]; if (c && c.height) return (c.top + c.bottom) / 2 >= y; } return true; }
    var a = 0, b = 全; while (a < b) { var m = (a + b) >> 1; if (下か(m)) b = m; else a = m + 1; }
    if (a >= 全 || !a) return null; var p = 所(a); if (p.i && /[\uDC00-\uDFFF]/.test(p.n.data[p.i])) p.i--;
    for (var e = p.n.parentNode; e && e !== el; e = e.parentNode) if (e.classList && e.classList.contains('sk-つなぎ')) return { 前: e, 手前: true }; // リンクは 2枚に分けない
    return { 字: p.n, 位: p.i };
  }
  function 紙に切る(箱, 初めの束) {
    var 元 = 箱.getBoundingClientRect().top, 見出しか = function (e) { return /^H[45]$/.test(e.tagName); }, 章か = function (e) { return e.__章; };
    var 位 = Array.prototype.map.call(箱.children, function (e) { var b = (e.classList.contains('sk-横') ? e.firstChild : e).getBoundingClientRect(); return { el: e, 上: b.top - 元, 下: b.bottom - 元 }; }), 切 = [], y0 = 0, 予 = 0;
    function 限り() { return y0 + (行数 - 予) * 行高; }
    function 切る(点, y, 他) { 切.push(Object.assign({ 点: 点 }, 他)); y0 = y; 予 = 他 && 他.頭 ? 中の行(他.頭.getBoundingClientRect().height) : 0; }
    function 行で(el, 上, 下, 他) {
      var n = 中の行(下 - 上), 済 = 中の行(Math.max(上, y0) - 上), k = Math.floor((限り() + 2 - 上) / 行高); if (n - k === 1 && k - 済 > 2) k--; if (n - k < 1 || k - 済 < 1 || (k - 済 === 1 && !済 && n > 2)) return null;
      var 点 = 字の所(el, 元 + 上 + k * 行高); return 点 ? { 点: 点, y: 上 + (点.手前 ? k - 1 : k) * 行高, 他: 他 } : null;
    }
    function 中で(b) {
      var el = b.el, t = el.tagName, 並, i, c, 上;
      if (t === 'P' || t === 'PRE' || t === 'BLOCKQUOTE') return 行で(el, b.上, b.下);
      if (t === 'UL' || t === 'OL') {
        並 = el.children; for (i = 0; i < 並.length; i++) { c = 並[i].getBoundingClientRect(); if (c.bottom - 元 > 限り() + 2) break; } if (i >= 並.length) return null; 上 = c.top - 元;
        var p = 並[i].querySelector('.sk-絵') ? null : 行で(並[i], 上, c.bottom - 元, { 番: i + 1, 続: true }); if (p) return p; return i && 上 > y0 + 1 ? { 点: { 前: 並[i] }, y: 上, 他: { 番: i + 1 } } : null;
      }
      if (el.classList.contains('sk-横')) {
        並 = el.firstChild.rows; for (i = 0; i < 並.length; i++) { c = 並[i].getBoundingClientRect(); if (c.bottom - 元 > 限り() + 2) break; }
        return i >= 2 && i < 並.length && c.top - 元 > y0 + 1 ? { 点: { 前: 並[i] }, y: c.top - 元, 他: { 頭: 並[0] } } : null;
      }
      return null;
    }
    for (var i = 0; i < 位.length; i++) {
      var b = 位[i], 回 = 0;
      if (章か(b.el) && b.上 > y0 + 1) {
        for (var j = i + 1; j < 位.length && !章か(位[j].el);) j++; var 終 = 位[j - 1].下, 済み = (b.上 - y0) / 行高;
        if (!(終 - b.上 <= 行数 * 行高 / 3 && 終 <= 限り() + 2) && !(初めの束 && !切.length && 済み <= 行数 / 3)) 切る({ 前: b.el }, b.上);
      }
      while (b.下 > 限り() + 2 && ++回 < 500) {
        var p = 中で(b); if (p) { 切る(p.点, p.y, p.他); continue; }
        if (b.上 <= y0 + 1) break; // 1枚より高い物（ふつうは無い）: その紙だけ 縦に送れる
        var k = i; while (k > 0 && 見出しか(位[k - 1].el) && 位[k - 1].上 > y0 + 1) k--; 切る({ 前: 位[k].el }, 位[k].上);
      }
    }
    // 切る。後ろから順に。箱に残った物が 1枚目
    var 出 = []; for (var z = 切.length - 1; z >= 0; z--) {
      var x = 切[z], r = document.createRange(); if (x.点.前) r.setStartBefore(x.点.前); else r.setStart(x.点.字, x.点.位); r.setEndAfter(箱.lastChild);
      var 片 = 箱.cloneNode(false); 片.appendChild(r.extractContents()); var 頭 = 片.firstChild; if (x.番 && 頭) { if (頭.tagName === 'OL') 頭.start = x.番; if (x.続 && 頭.firstChild) 頭.firstChild.classList.add('hon-続き'); } if (x.頭 && 頭) 頭.firstChild.insertBefore(x.頭.cloneNode(true), 頭.firstChild.firstChild);
      出.unshift({ 箱: 片, 重: x.頭 ? x.頭.textContent.length : 0 });
    }
    出.unshift({ 箱: 箱, 重: 0 }); return 出;
  }
  function 枚を作る(中身, 組) { var m = document.createElement('div'); m.className = 'mai'; m.inert = true; var k = 要('div', 'maki', 要('div', 'hira', m)); k.tabIndex = -1; k.appendChild(中身); if (組) 中身.className = 組; return m; }
  function 組む(n) {
    var t = 束々[n]; if (t.紙) return t.紙; if (!測り) { 測り = 要('div', 'kei hon-字', 場); 測り.inert = true; 測り.style.cssText = 'position:absolute;left:5px;right:5px;top:0;min-height:0;visibility:hidden;contain:layout style'; } else 場.appendChild(測り);
    測り.textContent = ''; o.描く(測り, '\n' + t.行.join('\n')); var 箱 = 測り.firstChild;
    if (!n && o.道の字) { var 道 = document.createElement('div'); 道.className = 'hon-道'; 道.textContent = o.道の字; 箱.insertBefore(道, 箱.firstChild); }
    if (途中か && n === 束々.length - 1) 要('p', 'hon-注', 箱, '長いので途中まで');
    絵を整える(箱); var 頭々 = Array.prototype.filter.call(箱.children, function (e) { return /^H[45]$/.test(e.tagName); }), 合 = 頭々.length === t.見.length; if (合) 頭々.forEach(function (e, i) { e.__見 = t.見[i]; e.__章 = 見出し々[t.見[i]].章; });
    var 字 = 0; t.紙 = 箱.firstChild ? 紙に切る(箱, !n).map(function (x, i) {
      if (合) Array.prototype.forEach.call(x.箱.children, function (e) { if (e.__見 !== undefined) { 見出し々[e.__見].枚 = i; 見出し々[e.__見].頭 = e === x.箱.firstChild; } });
      var 皮 = document.createElement('div'); 皮.appendChild(x.箱); var y = { m: 枚を作る(皮, 'kei hon-字'), 字: 字 }; 字 += x.箱.textContent.length - x.重; return y;
    }) : [{ m: 枚を作る(document.createElement('div'), 'kei hon-字'), 字: 0 }]; 測り.remove(); 測り.textContent = '';
    return t.紙;
  }

  // ---- 今どこか。所 = [束, 枚]
  var 今 = [0, 0], 目次中 = false, 目枚 = null, 組めた = false, 生 = true;
  function 紙(所) { return 組む(所[0])[所[1]]; }
  function となりの所(向) { var a = 今[0], i = 今[1] + 向; if (i >= 0 && i < 組む(a).length) return [a, i]; a += 向; if (a < 0 || a >= 束々.length) return null; return [a, 向 > 0 ? 0 : 組む(a).length - 1]; }
  function 端か(向) { return 向 > 0 ? 今[0] >= 束々.length - 1 && 今[1] >= 組む(今[0]).length - 1 : !今[0] && !今[1]; } // となりを組まずに分かる
  function 総数() { var n = 0; for (var i = 0; i < 束々.length; i++) { if (!束々[i].紙) return 0; n += 束々[i].紙.length; } return n; }
  function 番(所) { var n = 所[1] + 1; for (var i = 0; i < 所[0]; i++) { if (!束々[i].紙) return 0; n += 束々[i].紙.length; } return n; }
  // その紙の頭がどの見出しの中か（紙の頭が見出しなら それ、途中からなら 前の続き）。深 = そこまでの深さの見出しだけを見る
  function 今の見出し(深) { var 出 = -1; 見出し々.some(function (x, i) { if (深 && x.深 > 深) return; var 差 = x.束 - 今[0] || (束々[x.束].紙 ? x.枚 - 今[1] : 1); if (差 > 0) return true; if (差 < 0 || 出 < 0 || x.頭) 出 = i; if (!差) return true; }); return 出; }
  function 目次があるか() { return 見出し々.length > 1 && (総数() || 2) > 1; }
  function 帯を書く() {
    var 全 = 総数(), 目 = 目次があるか(), 見 = 今の見出し(章深), 初 = !今[0] && !今[1]; 根.setAttribute('data-枚', 全 || '');
    題.textContent = 目次中 ? 'もくじ' : 初 || 見 < 0 || !目 ? o.題 : 見出し々[見].字; 小の字.textContent = 目次中 ? o.題 : 題.textContent === o.題 ? 'もくじ' : o.題; 小.firstChild.style.display = 目次中 ? 'none' : '';
    var k = 番(今); 数.textContent = 目次中 || 全 === 1 ? '' : 全 ? k + ' / ' + 全 : k ? k + '枚目' : ''; 上へ.disabled = !目; 前へ.disabled = 目次中 || 端か(-1); 次へ.disabled = !目次中 && 端か(1);
  }
  var め = 紙めくり.作る(場, {
    となり: function (向) { if (目次中) return 向 > 0 ? 置く(今) : null; var x = となりの所(向); return x ? 置く(x) : null; },
    めくる: function (向, 途中) { 行く向き(向, 途中); }, 落ち着いた: 落ち着いた, 静か: function () { return document.documentElement.hasAttribute('data-軽く'); },
    譲る: function (向) { return 向 < 0 ? 目次中 || 端か(-1) : !目次中 && 総数() === 1; } // はじめの紙で右へ払う = 宿の「戻る」（棚へ）。1枚の本では 何も横取りしない
  });
  function 置く(所) { var m = 紙(所).m; if (m.parentNode !== 場) 場.appendChild(m); return m; }
  function 行く向き(向, 途中) {
    if (目次中) { if (向 > 0) { 目次中 = false; 着く(今, 1, 途中); } return; }
    め.止める(); var x = となりの所(向); if (x) 着く(x, 向, 途中);
  }
  function 着く(所, 向, 途中) { var m = 置く(所); m.querySelector('.maki').scrollTop = 0; 今 = 所; 帯を書く(); め.動かす(m, 向, 途中, 焦点); }
  function 焦点() { var a = document.activeElement; if (a && 根.contains(a) && !帯.contains(a)) め.今().querySelector('.maki').focus({ preventScroll: true }); }
  // 画面に置くのは 今と前後だけ。となりを先に置くと 中の絵も先に読まれ、めくった時に もう出ている
  var 休み = window.requestIdleCallback ? function (f) { requestIdleCallback(f, { timeout: 1200 }); } : function (f) { setTimeout(f, 60); }, 番号 = 0;
  function 落ち着いた() {
    if (!組めた) return; var 私 = ++番号; 休み(function 次() {
      if (!生 || 私 !== 番号 || め.動いている()) return; var a = となりの所(1), b = となりの所(-1), 残す = [め.今()]; if (目次中) 残す.push(紙(今).m); [a, b].forEach(function (x) { if (x) 残す.push(置く(x)); });
      Array.prototype.slice.call(場.children).forEach(function (m) { if (m.classList.contains('mai') && 残す.indexOf(m) < 0) m.remove(); }); Array.prototype.forEach.call(場.querySelectorAll('.sk-横'), 横の印);
      // 残りの束を 1つずつ
      for (var i = 0; i < 束々.length; i++) if (!束々[i].紙) { 組む(i); 帯を書く(); if (私 === 番号) 休み(次); return; }
      帯を書く();
    });
  }
  function 横の印(e) { var s = e.offsetHeight - e.clientHeight; if (s > 0) e.style.marginBottom = 'calc(var(--r) - ' + s + 'px)'; } // 横に送る棒の分だけ すき間を詰める（字が罫線からずれない）

  // ---- もくじ: 本の前にある1枚の紙。押すと その紙へめくれる
  function 目次を作る() {
    while (束々.some(function (t) { return !t.紙; })) 束々.forEach(function (t, i) { 組む(i); }); // 何枚目かを出すので、残りも組む
    var 皮 = document.createElement('div'), ul = 要('ul', 'hon-目', 皮), 今見 = 今の見出し(0), 章だけ = 見出し々.length > 60;
    見出し々.forEach(function (x, i) {
      if (x.深 > 章深 + 1 || (章だけ && !x.章)) return; var li = 要('li', '', ul), b = 要('button', '', li); b.type = 'button'; if (!x.章) li.setAttribute('data-深', '1'); if (i === 今見) b.setAttribute('aria-current', 'true');
      要('span', '', b, x.字); 要('u', '', b); 要('i', '', b, String(番([x.束, x.枚]))); b.onclick = function () { 目次中 = false; 着く([x.束, x.枚], 1); 知らせる(); };
    });
    if (目枚) 目枚.remove(); 目枚 = 枚を作る(皮, 'kei hon-字 hon-目紙'); 場.appendChild(目枚); return 目枚;
  }
  function 知らせる() { if (o.目次が変わった) o.目次が変わった(); }
  function 目次(開く) { if (!!開く === 目次中 || !組めた) return; if (!開く) { 目次中 = false; 着く(今, 1); 知らせる(); return; } if (!目次があるか()) return; め.止める(); var m = 目次を作る(); 目次中 = true; 帯を書く(); め.動かす(m, -1, undefined, 焦点); var c = m.querySelector('[aria-current]'); if (c) { var s = m.querySelector('.maki'), d = c.offsetTop - s.clientHeight / 2; if (d > 0) s.scrollTop = d; } 知らせる(); }

  // ---- 組み直し（大きさ・字体・中身が変わった時）。読んでいた字の所へ戻す
  function 今の所() { if (!組めた) return o.所 || null; var i = 今の見出し(0), h = 見出し々[i]; return { 束: 今[0], 字: 紙(今).字, 文: 今の文.length + ':' + 今の文.slice(0, 40), 見: i, 章: h ? h.字 : '', 進: h ? Math.max(0, 番(今) - 番([h.束, h.枚])) : 番(今) - 1 }; }
  function 所を探す(k) {
    if (!k) return [0, 0]; if (k.文 === 今の文.length + ':' + 今の文.slice(0, 40) && 束々[k.束]) { var 列 = 組む(k.束), i = 0; while (i + 1 < 列.length && 列[i + 1].字 <= k.字) i++; return [k.束, i]; }
    var n = 見出し々[k.見] && 見出し々[k.見].字 === k.章 ? k.見 : -1, s = [0, 0], 次 = null; if (n < 0) 見出し々.some(function (x, j) { if (x.字 === k.章) { n = j; return true; } }); // 字が変わっていたら 見出しの名で探す
    function 見の所(j) { var x = 見出し々[j]; if (!x) return null; 組む(x.束); return [x.束, x.枚]; } if (n >= 0) { s = 見の所(n); 次 = 見の所(n + 1); }
    for (var c = 0; c < (k.進 || 0); c++) { 今 = s; var 先 = となりの所(1); if (!先 || (次 && 先.join() === 次.join())) break; s = 先; } return s;
  }
  function 組み直す(k) {
    番号++; 束々.forEach(function (t) { t.紙 = null; }); 今 = 所を探す(k); 目枚 = null; 目次中 = false; var m = 置く(今); め.止める(); め.見せる(m); 組めた = true;
    Array.prototype.slice.call(場.children).forEach(function (e) { if (e.classList.contains('mai') && e !== m) e.remove(); }); Array.prototype.forEach.call(m.querySelectorAll('.sk-横'), 横の印); 帯を書く(); 落ち着いた();
  }
  var 前の形 = '', 針 = 0;
  function 大きさを見る() { // 字の幅か 1枚の行数が変わった時だけ 組み直す
    if (!生 || !場.clientWidth || !場.clientHeight) return; var k = 組めた ? 今の所() : o.所; め.測る(); var d = め.大きさ(); 行高 = d.行 > 8 ? d.行 : 30; 行数 = Math.max(4, Math.floor((d.高 - 5 - 12 - 6) / 行高)); 内幅 = Math.min(620, d.幅 - 10 - 36);
    var 形 = [d.幅, 行数, Math.round(行高 * 10)].join(); if (形 === 前の形) return; 前の形 = 形; 組み直す(k);
  }
  var 見る = window.ResizeObserver ? new ResizeObserver(function () { if (!組めた) return 大きさを見る(); clearTimeout(針); 針 = setTimeout(大きさを見る, 140); }) : null;
  // 字体は 使う字の分だけ あとから届く。届いて幅が変わる字（英数字など）があるので、もう1回だけ測る
  function 字体が来た() { if (!生 || !組めた || !根.isConnected) return; clearTimeout(字針); 字針 = setTimeout(function () { if (!生 || め.動いている() || 目次中) return; var 直 = [紙(今).m, め.今()].some(function (m) { var s = m.querySelector('.maki'); return s && s.scrollHeight > s.clientHeight + 6; }); if (直 || !字体済) { 字体済 = true; 組み直す(今の所()); } }, 60); }
  var 字針 = 0, 字体済 = false; function 字体の番() { try { 字体済 = !document.fonts || document.fonts.check('17px ' + getComputedStyle(根).fontFamily.split(',')[0], 今の文.slice(0, 3000)); } catch (e) { 字体済 = true; } }
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', 字体が来た);

  // ---- 押す・鍵・送り。横に払うのを 宿の「戻る・進む」と取り合わない（めくる時だけ こちらが受ける）
  前へ.onclick = function () { 行く向き(-1); }; 次へ.onclick = function () { 行く向き(1); }; 上へ.onclick = function () { 目次(!目次中); };
  場.addEventListener('touchmove', function (e) { if (め.指の番()) e.stopPropagation(); }, { passive: true });
  function 見えているか() { var r = 場.getBoundingClientRect(); if (!r.width) return false; var t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!t && 場.contains(t) || t === 場; }
  function 鍵(e) {
    if (e.altKey || e.ctrlKey || e.metaKey || e.isComposing || e.defaultPrevented) return; var t = e.target; if (t && t.closest && (t.closest('input,textarea,select,[contenteditable="true"]') || (t !== document.body && !(根.closest('[data-ページ]') || 根).contains(t)))) return;
    var 向 = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 }[e.key]; if ((!向 && !(e.key === 'Escape' && 目次中)) || !見えているか()) return; e.preventDefault(); e.stopPropagation(); if (向) 行く向き(向); else 目次(false);
  }
  document.addEventListener('keydown', 鍵);
  var 輪 = { 和: 0, 時: 0, 休: 0 };
  場.addEventListener('wheel', function (e) { // マウスの送り・板をなでる送り: 送る先の無い紙では めくる
    if (e.ctrlKey || 総数() === 1) return; var 横 = Math.abs(e.deltaX) > Math.abs(e.deltaY), d = 横 ? e.deltaX : e.deltaY, m = め.今(), s = m && m.querySelector('.maki'), 今時 = Date.now(); if (!d || !s) return;
    for (var x = e.target; 横 && x && x !== 場; x = x.parentNode) if (x.classList && x.classList.contains('sk-横') && x.scrollWidth > x.clientWidth + 1) return;
    if (!横 && (d > 0 ? s.scrollTop + s.clientHeight < s.scrollHeight - 2 : s.scrollTop > 2)) return; if (d < 0 && 横 && (目次中 || 端か(-1))) return; e.stopPropagation(); if (目次中 && !横) return;
    if (今時 - 輪.時 > 250) 輪.和 = 0; 輪.時 = 今時; if (今時 < 輪.休) return; 輪.和 += e.deltaMode ? d * 40 : d; if (Math.abs(輪.和) < 90) return; var 向 = 輪.和 > 0 ? 1 : -1; 輪.和 = 0; 輪.休 = 今時 + 420; 行く向き(向);
  }, { passive: true });

  function 中身(文, 途) { 今の文 = String(文); 途中か = !!途; 束に分ける(文); 字体の番(); }
  中身(o.文, o.途中); 大きさを見る(); if (見る) 見る.observe(場);
  return {
    替える: function (文, 途) { var k = 今の所(); 中身(文, 途); if (組めた) 組み直す(k); }, 所: 今の所, 目次か: function () { return 目次中; }, 目次: 目次,
    片づける: function () { 生 = false; 番号++; clearTimeout(針); clearTimeout(字針); if (見る) 見る.disconnect(); if (document.fonts && document.fonts.removeEventListener) document.fonts.removeEventListener('loadingdone', 字体が来た); document.removeEventListener('keydown', 鍵); 根.remove(); }
  };
};
