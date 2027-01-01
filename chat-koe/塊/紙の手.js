// 紙の手（版1）2027-01-01（頼まれた事: 紙も 漫画と同じ「下の欄1本と 道具2段」に）: いっしょに書く の紙の、下の2段・下の板・段のつまみ
//  使う所: 塊/いっしょに書く_中.js だけ。文を変える事は持たない（直すのは 口 を通して 塊/見たまま.js と いっしょに書く_中.js）
//  使い方: var 手 = window.紙の手(道具, 紙面, 口)
//    口 = { 面紙, 具, 巻, 本, 紙(), 選(), 段々(), 今の段々(), 段の番(所), 段の要素(番), 紙で(f), 塊を(何), 動かす(先), 範囲(i, z), 外す(), 歩(-1|1), 早い(箱), ほか(錨), 覗く(), 話す(), ふせん(), しまう() → null|{字,題,押す}, note() → 同じ, 題(錨), 知 }
//    手.塗る() ／ 手.見せる(b) ／ 手.歩(戻せる, 進める) ／ 手.題(字, 様子) ／ 手.置く() = つまみを合わせる ／ 手.動いた() = 選びが変わった（同じ段の中なら、開いた板はそのまま） ／ 手.閉じる() = 板を閉じる ／ 手.開く(板の形)
//  指で動かす所は「つまみ」の1か所だけ: 押す = やめる／長押し = まとめて／引っぱる = 段を動かす
//  ほかに window.字の面(e, 値)（字の形を付ける）と window.紙の絵(p, 原)（紙に入れた絵を出す）も ここ。絵そのものは この端末の奥の棚（絵/〇〇）、紙の文には ![[名.png|絵〇〇]] だけ
(function () {
  var 読んだ書体 = {};
  function 面の値(書体) { return String(書体).replace(/[^A-Za-z0-9]/g, ''); }
  function 書体を読む(f) { 後読み係.読む('塊/紙の頁.js', '紙の頁').then(function () { f(window.紙の頁); }, function () { }); }
  // 字の形: 値 = 書体の名から英数字だけにした物（NotoSerifJP）。字の元は 初めて使った時に1度だけ読む
  window.字の面 = function (e, 値) {
    e.setAttribute('data-面', 値);
    書体を読む(function (頁) {
      var x = 頁.書体々.filter(function (y) { return 面の値(y.書体) === 値; })[0]; if (!x) return; 書体を足す(頁, x.書体); e.style.fontFamily = 頁.書体の列(x.書体);
    });
  };
  function 書体を足す(頁, 名) { var u = 頁.書体の口([名]); if (!u || 読んだ書体[u]) return; 読んだ書体[u] = 1; var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = u; document.head.appendChild(l); }

  window.紙の手 = function (道具, 紙面, 口) {
    var 部 = 道具.部品, 要 = 部.要, 蔵 = 道具.しまう, 面紙 = 口.面紙, 具 = 口.具, 巻 = 口.巻, 本 = 口.本, 二 = null, 板 = null, 棚板 = null, 台 = null, 出 = false, 前形 = '', まと = null, 自分で = false;
    if (!document.getElementById('紙手-形')) {
      var st = 要('style', '', document.head); st.id = '紙手-形';
      st.textContent = '[data-二段中] .ik-本{padding-left:28px}.kt-つ{position:absolute;left:2px;width:32px;height:44px;border:0;background:none;color:var(--薄い文字);font-size:20px;line-height:1;padding:0;cursor:grab;touch-action:none;-webkit-user-select:none;user-select:none;z-index:2}.kt-つ[hidden],.kt-線[hidden]{display:none}.kt-つ[data-まと]{color:#e0457b;font-weight:700}.kt-つ[data-引]{cursor:grabbing;opacity:.6}.kt-線{position:absolute;left:30px;right:8px;height:4px;margin-top:-2px;border-radius:2px;background:#e0457b;pointer-events:none;z-index:2}' +
        '.kt-言{display:flex;flex-wrap:wrap;gap:8px}.kt-言>button{min-height:44px}.ik-片.ik-画>img{display:block;max-width:100%;max-height:60vh;margin:0 auto;border-radius:6px}';
    }
    // ---- 紙に入れた絵: 奥の棚から読んで 札の中に出す（無ければ 名前だけ）
    var 絵の覚え = {};
    window.紙の絵 = function (p, 原) {
      var m = /^!\[\[([^\]|]*)(?:\|絵([\w-]+))?\]\]$/.exec(原); if (!m) return; p.textContent = '🖼 ' + m[1]; if (!m[2]) return;
      (絵の覚え[m[2]] = 絵の覚え[m[2]] || 蔵.奥を読む('絵/' + m[2]).then(function (b) { return b instanceof Blob ? URL.createObjectURL(b) : ''; })).then(function (u) {
        if (!u) { delete 絵の覚え[m[2]]; return; } var im = document.createElement('img'); im.alt = m[1]; im.draggable = false; im.onload = function () { 置く(); }; im.src = u; p.textContent = ''; p.appendChild(im);
      }, function () { delete 絵の覚え[m[2]]; });
    };
    function 縮める(b) { // 大きい絵は 長い辺 1600 まで（紙に見せる分には足りて、端末を ふさがない）
      if (!window.createImageBitmap) return Promise.resolve(b);
      return createImageBitmap(b).then(function (g) { var k = 1600 / Math.max(g.width, g.height); if (k >= 1) return b; var c = document.createElement('canvas'); c.width = Math.round(g.width * k); c.height = Math.round(g.height * k); c.getContext('2d').drawImage(g, 0, 0, c.width, c.height); return new Promise(function (ok) { c.toBlob(function (n) { ok(n || b); }, 'image/webp', .9); }); }, function () { return b; });
    }
    function 絵を選ぶ(替え) { // 替え = 入れかえる段（無ければ 足す）
      if (板) 板.閉じる(); 棚板 = 棚板 || window.棚から足す(道具, 紙面); var P = 口.紙();
      棚板.開く({ 鍵: '紙の絵', 題: 替え ? '絵を入れかえる' : '絵を足す', 種: ['絵'], 付いた: function () { return false; }, する: function (x, 読む) {
        return 読む().then(function (物) { var b = (物.絵 || [])[0]; if (!(b instanceof Blob)) throw { わけ: 'この物には 絵が無いよ' }; return 縮める(b).then(function (c) {
          var id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6); return Promise.resolve(蔵.奥へ('絵/' + id, c)).then(function () {
            if (口.紙() !== P) return; var 名 = String(物.題 || x.名 || '絵').replace(/[\]\[|#\n\r]/g, ' ').trim().slice(0, 40) || '絵', 生 = '![[' + 名 + '.png|絵' + id + ']]';
            if (替え) 口.替える(替え, 生, '絵を入れかえた'); else 口.紙で(function () { 面紙.足す('絵', 生); })(); 棚を閉じる();
          });
        }); });
      } });
    }
    function 棚を閉じる() { if (!棚板) return; if (棚板.閉じる) 棚板.閉じる(); }

    // ---- つまみ（段の左の ⠿）
    var つ = 要('button', 'kt-つ', 巻, '⠿'), 線 = 要('div', 'kt-線', 巻); つ.type = 'button'; つ.title = '押すと やめる・長押しで まとめて・引っぱると 段を動かす'; つ.setAttribute('aria-label', 'この段のつまみ'); つ.hidden = 線.hidden = true; 本.parentNode === 巻 || 巻.appendChild(本);
    function 上から(e, 下) { var r = e.getBoundingClientRect(); return (下 ? r.bottom : r.top) - 巻.getBoundingClientRect().top + 巻.scrollTop; }
    function 置く() {
      var a = 出 && 口.選() ? 口.今の段々() : []; つ.hidden = !a.length; if (!a.length) return; var 段々 = 口.段々(), e = 口.段の要素(段々.indexOf(a[0])), f = 口.段の要素(段々.indexOf(a[a.length - 1])); if (!e || !f) { つ.hidden = true; return; }
      var t = 上から(e), z = 上から(f, true); つ.style.top = Math.round(a.length > 1 ? t : t + Math.min(60, z - t) / 2 - 22) + 'px'; つ.toggleAttribute('data-まと', !!まと); つ.textContent = まと ? '✓' : '⠿';
    }
    var 引 = null;
    function 先は(y) { // 指の高さ → 入る所（段の番。段々の数 = いちばん下）
      var 段々 = 口.段々(); for (var i = 0; i < 段々.length; i++) { var e = 口.段の要素(i); if (!e) continue; var r = e.getBoundingClientRect(); if (y < r.top + r.height / 2) return i; } return 段々.length;
    }
    function 線を(先) { var n = 口.段々().length, e = 口.段の要素(Math.min(先, n - 1)); if (!e) return; 線.hidden = false; 線.style.top = 上から(e, 先 >= n) + 'px'; }
    function 引き終える() { if (!引) return; clearTimeout(引.針); cancelAnimationFrame(引.回); 引 = null; 線.hidden = true; つ.removeAttribute('data-引'); }
    function 端で巻く() { if (!引 || !引.動) return; var r = 巻.getBoundingClientRect(), d = 引.y < r.top + 50 ? -8 : 引.y > r.bottom - 50 ? 8 : 0; if (d) { 巻.scrollTop += d; 引.先 = 先は(引.y); 線を(引.先); } 引.回 = requestAnimationFrame(端で巻く); }
    つ.addEventListener('mousedown', function (e) { e.preventDefault(); }); つ.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    つ.addEventListener('pointerdown', function (e) {
      if (e.button) return; e.preventDefault(); 引き終える(); try { つ.setPointerCapture(e.pointerId); } catch (x) { }
      引 = { x: e.clientX, y: e.clientY, 始y: e.clientY, 動: false, 長: false, 先: -1, 針: setTimeout(function () { if (!引 || 引.動) return; 引.長 = true; まとめる(); }, 550) };
    });
    つ.addEventListener('pointermove', function (e) {
      if (!引 || 引.長) return; 引.y = e.clientY; if (!引.動) { if (Math.hypot(e.clientX - 引.x, e.clientY - 引.始y) < 8) return; 引.動 = true; clearTimeout(引.針); 面紙.合わせる(); つ.setAttribute('data-引', ''); 端で巻く(); } 引.先 = 先は(引.y); 線を(引.先);
    });
    つ.addEventListener('pointerup', function () { if (!引) return; var h = 引; 引き終える(); if (h.動) { if (h.先 >= 0) 口.動かす(h.先); 置く(); } else if (!h.長) やめる(); });
    つ.addEventListener('pointercancel', function () { 引き終える(); });
    つ.addEventListener('keydown', function (e) { var k = e.key; if (k === 'Enter' || k === ' ') { e.preventDefault(); やめる(); } else if (k === 'ArrowUp' || k === 'ArrowDown') { e.preventDefault(); 口.塊を(k === 'ArrowUp' ? '上へ' : '下へ'); } });
    function やめる() { まと = null; if (板) 板.閉じる(); 口.外す(); }

    // ---- まとめて: はじめの段と、次に押した段までの 続いた所
    function まとめる() { var a = 口.今の段々(), 段々 = 口.段々(); if (!a.length) return; まと = { 甲: 段々.indexOf(a[0]) }; if (板) 板.閉じる(); まで(段々.indexOf(a[a.length - 1])); 口.知('まとめて選ぶよ。ほかの段を押すと、そこまで入るよ'); }
    function まで(z) { 自分で = true; try { 口.範囲(Math.min(まと.甲, z), Math.max(まと.甲, z)); } finally { 自分で = false; } 塗る(); 置く(); }
    ['pointerdown', 'mousedown', 'click'].forEach(function (n) { 本.addEventListener(n, function (e) {
      if (!まと || !出) return; e.preventDefault(); e.stopPropagation(); if (n !== 'click') return; var x = e.target; while (x && x.parentNode !== 本) x = x.parentNode; if (x && x.__番 != null) まで(x.__番);
    }, true); });

    // ---- 板
    var 板の段 = ''; function どの段() { var a = 口.今の段々(); return a.length ? a[0].始 + '/' + a.length : ''; }
    function 開く(o) { if (!板) return; 棚を閉じる(); 板の段 = どの段(); 板.開く(o); }
    function 手を(f) { return function () { if (板) 板.閉じる(); 口.紙で(f)(); 塗る(); }; }
    function 並べる板(鍵, 題, 品, 列) { 開く({ 鍵: 鍵, 題: 題, 列: 列 || 4, 品: 品.map(function (x) { return Object.assign({}, x, { 押す: 手を(x.押す) }); }) }); }
    function 足す板() {
      並べる板('足す', 口.選() ? 'この段の下に足す' : 'いちばん下に足す', [['表', '📊'], ['絵', '🎨'], ['見出し', '🔠'], ['小見出し', '🔡'], ['文', '✏'], ['箇条書き', '•'], ['番号', '🔢'], ['チェック', '☑'], ['引用', '❝'], ['区切りの線', '―'], ['画像の場所', '🖼']].map(function (x) {
        var n = x[0]; return { 絵: x[1], 字: n, 押す: function () { if (n === '絵') { 絵を選ぶ(null); return; } 面紙.足す(n, n === '文' ? '' : n === '表' ? 具.白い表(4, 3) : n === '区切りの線' ? '---' : n === '画像の場所' ? '![どんな画像か]()' : null); } };
      }));
    }
    function 形の板(様) { 並べる板('形', 'この段を…', [['本文', '✏'], ['見出し', '🔠'], ['小見出し', '🔡'], ['箇条書き', '•'], ['番号', '🔢'], ['チェック', '☑'], ['引用', '❝']].map(function (x) { return { 絵: x[1], 字: x[0], 印: (様.形 || '本文') === x[0], 押す: function () { 面紙.形を(x[0]); } }; })); }
    function 色の板(様) {
      並べる板('色', '字の色', [['赤', '🔴', 'red'], ['青', '🔵', 'blue'], ['緑', '🟢', 'green']].map(function (x) { return { 絵: x[1], 字: x[0], 印: 様.色 === x[2], 押す: function () { 面紙.飾りを('色', x[2]); } }; }).concat([
        { 絵: '🟨', 字: '黄色のペン', 印: !!様.ペン, 押す: function () { 面紙.飾りを('ペン'); } }, { 絵: '➖', 字: '消し線', 印: !!様.消, 押す: function () { 面紙.飾りを('消'); } }, { 絵: '⚫', 字: 'ふつうの色に戻す', 押す: function () { 面紙.飾りを('色', ''); } }]));
    }
    function 字の形の板(様) {
      書体を読む(function (頁) {
        並べる板('字の形', '字の形', 頁.書体々.map(function (x) { var v = 面の値(x.書体), ふつう = x.名 === 'ふつう'; return { 字: x.名, 印: ふつう ? !様.面 : 様.面 === v, 描く: function (c, i) { i = i || c.parentNode; c.remove(); i.textContent = 'あア'; 書体を足す(頁, x.書体); i.style.fontFamily = 頁.書体の列(x.書体); }, 押す: function () { 面紙.飾りを('面', ふつう ? '' : v); } }; }));
      });
    }
    function そろえの板(様) { 並べる板('そろえ', '字のそろえ', [['左', '', '⬅'], ['中央', 'center', '↔'], ['右', 'right', '➡']].map(function (x) { return { 絵: x[2], 字: x[0], 印: (様.寄 || '') === x[1], 押す: function () { 面紙.寄せを(x[1]); } }; })); }
    function 言い回し() { 開く({ 鍵: '言', 題: '言い回し（押すと そのまま頼む）', 中: function (箱) { var x = 要('div', 'kt-言', 箱); 口.早い(x); x.addEventListener('click', function (e) { if (e.target.closest('button')) 板.閉じる(); }); } }); }

    // 紙の柄: 文には触らず、紙に柄の名だけを覚える（柄の元は 塊/紙の柄.js の1つ）
    function 柄の板() { var 今 = 口.柄(); 開く({ 鍵: '柄', 題: '紙の柄', 列: 4, 消す: 今 && { 題: '柄をやめて、元の紙に戻す', 押す: function () { 口.柄に(''); 柄の板(); } }, 品: window.紙の柄.品々(要, 今, function (名) { 口.柄に(名); 柄の板(); }) }); }

    // ---- 2段
    function 絵の段か(a) { var P = 口.紙(); return a.length === 1 && /^\s*!\[\[[^\]]*\]\]\s*$/.test(P.文.slice(a[0].始, a[0].終)); }
    function 塗る() {
      var P = 口.紙(); if (!二 || !出 || !P) return; var a = 口.選() ? 口.今の段々() : [], 選 = a.length ? 口.選() : null, /* 行が減った直後は 前の選びが 文の外を指している */ 様 = 面紙.様子(), しま = 口.しまう(), ノ = 口.note(), 絵段 = a.length && 絵の段か(a), 名 = !選 ? '' : a.length > 1 ? a.length + 'つの段' : 選.字 || 口.短い名(a[0]) || '空いた行', 数 = P.ふせん.length;
      var 形 = JSON.stringify([P.id, !!選, 名, 絵段, 様, しま && しま.字, ノ && ノ.字, 数, !!まと]); if (形 === 前形) return; 前形 = 形;
      var 言 = { 絵: '✨', 字: '言い回し', 題: 'よく使う頼み方から選ぶ', 押す: 言い回し }, 話 = { 絵: '🎧', 字: '話して直す', 題: '話して直す（話し終わると、そのまま頼む）', 押す: function () { if (板) 板.閉じる(); 口.話す(); } }, しまボ = しま && { 絵: '💾', 字: しま.字, 題: しま.題, 押す: しま.押す }, 足 = { 絵: '＋', 字: '足す', 題: '表・絵・見出し・線などを足す', 主: !選, 押す: 足す板 }, ふ = { 絵: '📌', 字: 'ふせん' + (数 ? ' ' + 数 : ''), 題: 'ふせん（書いてから押すと貼る。何も書かずに押すと、貼った分を見る）', 押す: function () { 口.ふせん(); } };
      if (!選) {
        二.塗る({ 鍵: '紙', 並び: [足, { 絵: '✏', 字: '＋文', 題: 'いちばん下に文を足す', 押す: 手を(function () { 面紙.足す('文', ''); }) }, 言, しまボ, 話, ノ && { 絵: '📤', 字: ノ.字, 押す: ノ.押す }, { 絵: '▶', 字: '見る', 題: 'できあがりの形で見る', 押す: function () { 口.覗く(); } }, { 絵: '▦', 字: '紙の柄', 題: '紙の柄を選ぶ', 押す: 柄の板 }, ふ, { 絵: '⋯', 字: 'ほか', 題: 'ほかの手', 押す: function (錨) { 口.ほか(錨); } }] }); return;
      }
      function 表の(絵, 字, 手, 題) { return { 絵: 絵, 字: 字, 題: 題 || 手, 押す: function () { 面紙.表の事(手); 塗る(); } }; }
      var 太 = { 絵: '𝐁', 字: '太字', 印: !!様.太, 押す: function () { 口.紙で(function () { 面紙.飾りを('太'); })(); 塗る(); } }, 色 = { 絵: 様.ペン ? '🟨' : { red: '🔴', blue: '🔵', green: '🟢' }[様.色] || '🖍', 字: '色', 題: '字の色・ペン・消し線', 印: !!(様.色 || 様.ペン || 様.消), 押す: function () { 色の板(様); } };
      var そ = { 絵: { center: '↔', right: '➡' }[様.寄] || '⬅', 字: 'そろえ', 題: '左・中央・右にそろえる', 押す: function () { そろえの板(様); } }, 面 = { 絵: 'あ', 字: '字の形', 印: !!様.面, 押す: function () { 字の形の板(様); } };
      function 塊の(絵, 字) { return { 絵: 絵, 字: 字, 題: 'この段を' + 字, 押す: function () { まと = null; 口.紙で(function () { 口.塊を(字); })(); } }; } var 動き = [塊の('⬆', '上へ'), 塊の('⬇', '下へ'), 塊の('⧉', '複製')];
      if (様.表) {
        二.塗る({ 鍵: '表', 名: 名, 並び: [表の('＋', '行', '下に行', '下に行を足す'), 表の('＋', '列', '右に列', '右に列を足す'), 表の('Σ', '合計', '合計の行', '合計の行を付ける'), 太, 色, 面, 表の('⬆', '上に行', '上に行'), 表の('⬅', '左に列', '左に列'), 表の('Σ', '横の合計', '合計の列'), 言, 話, 足].concat(動き, [ふ, しまボ]),
          消す: { 題: '行・列・表を消す', 押す: function () { 開く({ 鍵: '表消', 題: 'どれを消す？', 列: 1, 品: ['行を消す', '列を消す', '表を消す'].map(function (n) { return { 絵: '🗑', 字: n, 押す: function () { 板.閉じる(); 面紙.表の事(n); 塗る(); } }; }) }); } } }); return;
      }
      var 消す = { 題: 'この段を消す', 押す: function () { まと = null; if (板) 板.閉じる(); 口.紙で(function () { 口.塊を('消す'); })(); } };
      if (絵段) { 二.塗る({ 鍵: '絵', 名: 名, 並び: [{ 絵: '🎨', 字: '入れかえる', 題: '別の絵に入れかえる', 主: true, 押す: function () { 絵を選ぶ(a[0]); } }, 足].concat(動き, [ふ, しまボ]), 消す: 消す }); return; }
      var 順 = ['本文', '小見出し', '見出し'], 今 = 順.indexOf(様.形 || '本文'); function 大きさ(n, 題) { return n >= 0 && 順[n] && 今 >= 0 ? { 題: 題 + '（' + 順[n] + 'に）', 押す: function () { 口.紙で(function () { 面紙.形を(順[n]); })(); 塗る(); } } : null; }
      二.塗る({ 鍵: '段', 名: 名, 小: 大きさ(今 - 1, '小さく'), 大: 大きさ(今 + 1, '大きく'), 消す: 消す, 並び: [{ 絵: '🔠', 字: 様.形 || '本文', 題: '見出しか、ふつうの文か', 押す: function () { 形の板(様); } }, 太, 色, 面, そ, { 絵: '•', 字: 'ならべる', 題: 様.形 === '箇条書き' ? 'ふつうの文に戻す' : '頭に点を付けてならべる', 印: 様.形 === '箇条書き', 押す: 手を(function () { 面紙.形を(様.形 === '箇条書き' ? '本文' : '箇条書き'); }) }, { 絵: '📊', 字: '表', 題: '表を差しこむ', 押す: function () { 口.紙で(function () { 面紙.足す('表', 具.白い表(4, 3)); })(); } }, 言, 話, 足].concat(動き, [ふ, しまボ]) });
    }
    function 用意() {
      if (二) return true; var 頁 = 紙面.closest('.土台-ページ'); if (!頁) return false;
      台 = 紙面; while (台.parentElement && !台.parentElement.classList.contains('wk-中')) 台 = 台.parentElement; if (!台.parentElement) 台 = 紙面;
      二 = window.道具の2段(道具, 頁, { 名: '紙の道具', 歩: function (k) { まと = null; 口.歩(k); }, 外す: やめる, 題を押した: function (錨) { 口.題(錨); } });
      板 = window.下の板(道具, 紙面); 板.箱.addEventListener('mousedown', function (e) { if (!/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) e.preventDefault(); }); /* 板を押しても 紙の選びを取らない */ return true;
    }
    if (window.ResizeObserver) new ResizeObserver(function () { 置く(); }).observe(本);
    return {
      塗る: 塗る, 置く: 置く, 開く: function (o) { 開く(o); }, 絵を足す: function () { 絵を選ぶ(null); },
      見せる: function (b) {
        if (b && !用意()) return; 出 = !!b; if (!二) return; 二.見せる(出); if (!b) { 引き終える(); まと = null; 板.閉じる(); 棚を閉じる(); }
        [台, 紙面].forEach(function (e) { e.toggleAttribute('data-二段中', 出); }); 前形 = ''; 塗る(); 置く();
      },
      歩: function (a, b) { if (二) 二.歩(a, b); }, 題: function (t, 様) { if (二) 二.題(t, 様); }, 閉じる: function () { まと = null; if (板) 板.閉じる(); 棚を閉じる(); 前形 = ''; },
      動いた: function () { if (!自分で && まと) まと = null; if (!自分で && 板 && どの段() !== 板の段 && /^(形|色|字の形|そろえ|表消)$/.test(板.開か())) 板.閉じる(); 塗る(); 置く(); }
    };
  };
})();
