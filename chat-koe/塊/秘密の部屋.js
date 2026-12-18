// 秘密の部屋（版2: 🧊 指で回せる3Dの部屋。12-18 ケンジ「定点カメラじゃなく回したい」。2D の絵の部屋は 🖼 でそのまま）（版1）2026-12-17 セツナ: 本館 v243 の 個室 にあった「愛莉の秘密の部屋」を、新しい宿へ写した塊。
//  入口（v243 と同じ）: 宿の広間で 窓を開けて・明かりを落として・本棚を3回押す → 宿の広間が「秘密の入口」を出す →
//    ここが けんじと愛莉だけが知る問いを出す → 合えば「秘密の本棚が開く」→ 本棚がずれて床の扉が出る → 扉を押すと「秘密の扉を開けた」→ 部屋が開く。
//  答えの確かめは v243 と同じく この端末の中だけ（塩つきの SHA-256 の印だけを持つ。答えの字はどこにも書かない）。
//  見本（🧪 鍵がないとき）は、本物の問いを出さずに 見本の問い（答え「みほん」）だけを出す。
//  部屋の中身（絵・動く絵・音・セリフ・思い出の動画・宝箱・気持ち）は、どれも鍵つきの宿の道からだけ読む（GitHub には置かない）。
//    絵・動く絵・音は 絵の倉（道具.絵）に、セリフはこの端末（しまう）に写して、2回目からは宿を呼ばない。
//  背景の絵は 宿の道「秘密の背景」（個室/背景の一覧）が返す名前を「秘密の品」で読む。まだ無いときは v243 の部屋の絵 → 色だけの部屋。
//  写していないもの: 🎤 話しかけ（ハンズフリー）・家具の並べ替えと向き・ふれあい・記念日・コルクボード・ふたりの冒険・動画を足す（送る）・BGM。
土台.塊を登録({ 名前: '秘密の部屋', 版: 'v2', 道具: ['立体', '好感度', '画面', '口', '鍵', 'しまう', '掲示板', '部品', '絵', '動く絵', '声', '知らせ'], 席: 'なし', 聞く: ['秘密の入口', '秘密の扉を開けた'], 出す: ['秘密の本棚が開く'] }, function (道具) {
  'use strict';
  if (道具.画面.一つ窓か && 道具.画面.一つ窓か()) return;
  var 部 = 道具.部品, 要 = 部.要, 道 = 道具.道, 合 = 道具.合図, 蔵 = 道具.しまう;

  // ---------------- 合言葉（v243 の myr合言葉 をそのまま。中は 塩「myr合言葉:」つきの SHA-256 の印だけ）
  var 合言葉 = [
    { 問: '今日も？', 鍵: ['7a3d521f907b1f9b10e7ad50cd9551a642666e6e54cc5588694ee3be21087180', '7d0bc8e36fb4d2d0cf55591a1d752aa1a975413363cd70afc030e4fb639248c4', '7393bdaecc27724fdecf7d72ca6ac6901c560fc40ef5e216f08472d962b234e4'] },
    { 問: 'はんぶんこ？', 鍵: ['800408760762e7a0785170a30dd47604685f653644a1e3647b535c0b20fc2aea', '6983a9d8b2b85c4e7f236d0de4fb580cd39126d2fb805d1bc0af9912c0135469'] },
    { 問: 'いつ？', 鍵: ['0e9b2b54c39562f3548443acd15d8b61ac1fbd373c5efdb305c9662580ef2dc1', 'b6da4a9fcf4c825ae199a5d5a577f767edfa80395d9825762ea31c4c45dcb522', 'f4077cab123b9cae759fd776cdecf053900b35a5439638e57d4e7f852aea6740', '060a41fb1f99a36b38d80c33bea75754e48070855f27ae4fdd0d4f67a3221ade', 'f8e2ccc26e8a9c143a002a2ba1cfe0afb64e982d2f58cf7486c6e8d82460c6c3', '9525ef91a545f1b5ac4ee41bb115dd70a276222a24919bbfe025aaf1b93fa416'] },
    { 問: 'いちばん？', 鍵: ['8514d01133a914893086fe207bbeffff123d72b4d42841694539e6ce011c9349'] }
  ];
  // 見本の問い（答えは「みほん」。見本のときだけ。本物の部屋は開かない＝見本の宿の作りものしか読まない）
  var 見本の合言葉 = [{ 問: '（見本）合言葉は？', 鍵: ['c43d497fbdcc9340a759a1395f16158d76cc14db78872526e93e2d128d395a8d'] }];
  function 形(文) { // v243 の myr合言葉の形 と同じ（全角半角・大小・カタカナ→ひらがな・空白と記号を消す）
    var t = String(文 || ''); try { t = t.normalize('NFKC'); } catch (e) { }
    t = t.toLowerCase().replace(/[\u30a1-\u30f6]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 96); });
    try { return t.replace(new RegExp('[\\s\\p{P}\\p{S}]', 'gu'), ''); } catch (e) { return t.replace(/[\s!-\/:-@\[-`{-~、。・！？〜～]/g, ''); }
  }
  function 確かめる(文, 鍵) {
    try {
      var c = window.crypto && window.crypto.subtle; if (!c || typeof TextEncoder === 'undefined') return Promise.resolve(false);
      return c.digest('SHA-256', new TextEncoder().encode('myr合言葉:' + 形(文))).then(function (b) {
        var h = Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
        return 鍵.indexOf(h) >= 0;
      }, function () { return false; });
    } catch (e) { return Promise.resolve(false); }
  }

  // ---------------- 入口（問いの札 → 本棚 → 床の扉）
  var 札 = null, 扉待ち = 0, 根 = null, 開き = false;
  function 札を閉じる() { if (札) { 札.remove(); 札 = null; } }
  function 札を出す() {
    札を閉じる();
    var 表 = 道具.鍵.見本か() ? 見本の合言葉 : 合言葉, 問 = 表[Math.floor(Math.random() * 表.length)], 今の札;
    今の札 = 札 = 要('div', '秘-合言葉'); 札.setAttribute('role', 'dialog'); 札.setAttribute('aria-label', 問.問); 札.setAttribute('data-合言葉', '');
    要('p', '秘-合言葉問', 札, 問.問);
    var 入 = 要('input', '秘-合言葉入力', 札); 入.type = 'text'; 入.autocomplete = 'off'; 入.spellcheck = false; 入.setAttribute('autocapitalize', 'off'); 入.setAttribute('aria-label', 問.問);
    var 行 = 部.帯(札);
    var 答b = 部.ボタン(行, { 字: 'こたえる', 押す: 答える }); 答b.setAttribute('data-合言葉こたえ', '');
    部.ボタン(行, { 字: 'やめる', 形: '小', 押す: 札を閉じる }).setAttribute('data-合言葉やめ', '');
    function 答える() {
      var 文 = 入.value; 入.value = ''; 入.disabled = true; 答b.disabled = true;
      確かめる(文, 問.鍵).then(function (ok) {
        if (札 !== 今の札) return; 札を閉じる();
        if (ok) { 扉待ち = Date.now() + 60000; 道具.掲示板.出す(合.秘密の本棚が開く, { から: '秘密の部屋' }); }
      });
    }
    入.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); 答える(); } });
    道具.画面.上に置く(札); try { 入.focus(); } catch (e) { }
  }
  道具.掲示板.聞く(合.秘密の入口, function () { if (!開き) 札を出す(); });
  道具.掲示板.聞く(合.秘密の扉を開けた, function () { var ok = 扉待ち && Date.now() <= 扉待ち; 扉待ち = 0; if (ok) 開く(); });

  // ---------------- 宿の道（品・セリフ・背景）
  function 棚() { return 道具.鍵.見本か() ? '見本/' : ''; }
  function b64の字(b64) { try { return decodeURIComponent(escape(atob(b64))); } catch (e) { return ''; } }
  // 品（絵・動く絵・音・セリフ）を切れ切れに読む（絵日記の写真と同じ {b64, mime, 次}）
  function 品を読む(名) {
    var かけら = [], 型 = '', 来た = 0;
    function 次(始め) {
      return 道具.口.呼ぶ(道.秘密の品, { 名: 名, 始め: 始め }, { ms: 90000 }).then(function (r) {
        if (!r || r.無 || r.隠す || typeof r.b64 !== 'string') return null;
        var s = atob(r.b64), u = new Uint8Array(s.length); for (var k = 0; k < s.length; k++) u[k] = s.charCodeAt(k);
        かけら.push(u); 型 = r.mime || 型; 来た += u.length;
        if (来た > 64 * 1048576) return null;
        if (r.次 != null && +r.次 > 始め) return 次(+r.次);
        return new Blob(かけら, { type: 型 || 'application/octet-stream' });
      });
    }
    return 次(0);
  }
  function 品の絵(名) { return 道具.絵.取る(棚() + '秘密/' + 名, function () { return 品を読む(名); }).catch(function () { return null; }); }
  var 言葉 = 蔵.読む(棚() + '言葉', null) || {};
  function 言葉を読む() {
    return 道具.口.呼ぶ(道.秘密の品, { 名: '秘密の部屋の言葉.json', 始め: 0 }).then(function (r) {
      var j = null; try { j = r && typeof r.b64 === 'string' ? JSON.parse(b64の字(r.b64)) : null; } catch (e) { j = null; }
      if (j && typeof j === 'object') { 言葉 = j; 蔵.書く(棚() + '言葉', j); }
    }, function () { });
  }
  function ひとつ(a) { a = Array.isArray(a) && a.length ? a : ['♡']; return a[Math.floor(Math.random() * a.length)]; }
  function 甘(k) { return ひとつ(言葉.甘 && 言葉.甘[k]); }
  function 場面(k) { return 言葉.場面 && 言葉.場面[k] || '♡'; }

  // ---------------- 部屋を組む（はじめて開いたときだけ。開くまで DOM に何も出さない）
  var 立体の札 = null, 場 = null, 背景URL = '', 空気 = null, 面 = {}, 部屋, 愛莉, 吹, 映箱 = null, 描き = null, バー = null, 時計 = [], 添 = null, 札たち, 気持ち札, 背景の名 = [];
  function あとで(ms, f) { var t = setTimeout(f, ms); 時計.push(t); return t; }
  function くり返す(ms, f) { var t = setInterval(f, ms); 時計.push(t); return t; }
  function 時計を止める() { 時計.forEach(function (t) { clearTimeout(t); clearInterval(t); }); 時計 = []; }
  function 組む() {
    根 = 要('div', '秘-根'); 根.hidden = true; 根.setAttribute('data-秘密の部屋', '');
    var 頭 = 要('div', '秘-頭', 根);
    気持ち札 = 要('button', '秘-気持ち', 頭); 気持ち札.type = 'button'; 気持ち札.setAttribute('aria-label', '愛莉の気持ち');
    要('span', '秘-心', 気持ち札, '♡'); 要('i', '', 要('span', '秘-棒', 気持ち札)); 要('span', '秘-気持ちの字', 気持ち札, '気持ち');
    気持ち札.onclick = function () { 札たち.選ぶ('気持ち'); };
    要('div', '秘-題', 頭, '愛莉の秘密の部屋');
    部.ボタン(頭, { 絵: '🖼', 形: '小', 題: '背景を替える', 押す: 背景を替える }).setAttribute('data-秘-背景', '');
    部.ボタン(頭, { 絵: '📷', 形: '小', 題: 'この端末の絵を背景に', 押す: 手元の絵を選ぶ }).setAttribute('data-秘-手元', '');
    立体の札 = 部.ボタン(頭, { 絵: '🧊', 形: '小', 題: '3Dで回す／絵の部屋に戻す', 押す: function () { 蔵.書く('立体', 場 ? '0' : '1'); if (場) 立体をやめる(); else 立体にする(); } }); 立体の札.setAttribute('data-秘-立体', '');
    部.ボタン(頭, { 絵: '✕', 形: '小', 題: '部屋を出る', 押す: 閉じる }).setAttribute('data-秘-出る', '');
    札たち = 部.札たち(根, [{ 名: '部屋', 絵: '🏠' }, { 名: '愛莉と…', 絵: '❤️' }, { 名: '宝箱', 絵: '🎁' }, { 名: '気持ち', 絵: '♡' }], 面を見せる);
    ['部屋', '愛莉と…', '宝箱', '気持ち'].forEach(function (n) { var e = 要('section', '秘-面', 根); e.setAttribute('data-面', n); e.hidden = true; 面[n] = e; });
    部屋 = 要('div', '秘-部屋', 面['部屋']);
    具表.forEach(function (f) {
      var b = 要('button', '秘-具', 部屋); b.type = 'button'; b.setAttribute('data-秘具', f[0]);
      b.style.left = f[3] + '%'; b.style.bottom = f[4] + '%'; b.style.zIndex = String(100 - f[4]);
      var 箱 = 要('b', '', b, f[1]); 要('span', '', b, f[2]);
      if (f[5]) 品の絵(f[5]).then(function (u) { if (!u) return; 箱.textContent = ''; var i = 要('img', '', 箱); i.alt = ''; i.src = u; b.setAttribute('data-絵', ''); });
      b.onclick = function () { if (!添) f[6](); };
    });
    愛莉 = 要('img', '秘-愛莉', 部屋); 愛莉.src = '絵/C_愛莉.webp'; 愛莉.alt = '愛莉'; 愛莉.draggable = false;
    愛莉.onclick = function () { if (!添) 言う(甘(ひとつ(['なでなで', '照れ', '手', 'おでこ', '名前']))); };
    吹 = 要('div', '秘-吹', 部屋); 吹.hidden = true;
    根.addEventListener('pointerdown', function () { 根.removeAttribute('data-うとうと'); if (添) 添.触った = Date.now(); });
    道具.画面.上に置く(根);
  }
  // 家具: [印, 絵文字, 札, x%, 下%, 品の絵, 押す]（v243 の 秘密の部屋の 古具 とベッド）
  var 具表 = [
    ['bed', '🛏️', '💞 ふたりのベッド', 50, 30, 'my_secret_bed.webp', function () { ベッド(); }],
    ['stage', '🪩', 'ステージ', 80, 16, 'my_secret_stage.webp', function () { ダンス(); }],
    ['box', '🎁', '夢日記の宝箱', 68, 12, 'my_secret_box.webp', function () { 札たち.選ぶ('宝箱'); }],
    ['sweets', '🍫', 'チョコパフェ', 60, 11, 'my_secret_sweets.webp', function () { 言う(Math.random() < 0.5 ? ひとつ(言葉.甘い) : 甘('あーん')); 舞う(['♡', '🍫', '🍓']); }],
    ['cocoa', '☕', 'ココアで乾杯', 40, 11, '', function () { 言う(甘('ココア')); 舞う(['☕', '♡', '✨']); }],
    ['seat', '🛋️', '出窓のソファ', 22, 8, 'my_secret_seat.webp', function () { 言う(ひとつ(言葉.窓辺)); }],
    ['chandelier', '✨', 'シャンデリア', 50, 80, 'my_secret_chandelier.webp', function () { 言う(場面('シャンデリア')); 舞う(['✨', '♡']); }],
    ['stars', '🌠', '星の見える窓', 72, 76, '', function () { 言う(甘('星空')); }],
    ['desk', '📔', '絵日記の机', 86, 30, 'my_secret_desk.webp', function () { 閉じる(); 道具.画面.ページを見せる('絵日記'); }]
  ];
  var 言う時計 = null;
  function 言う(文) { 吹.textContent = String(文 || '♡'); 吹.hidden = false; clearTimeout(言う時計); 言う時計 = setTimeout(function () { 吹.hidden = true; }, 4200); }
  function 舞う(字) { 字.forEach(function (c, i) { var s = 要('span', '秘-舞', 部屋, c); s.style.left = (40 + Math.random() * 20) + '%'; s.style.animationDelay = (i * 0.25) + 's'; setTimeout(function () { s.remove(); }, 2600); }); }
  function 面を見せる(名) {
    Object.keys(面).forEach(function (k) { 面[k].hidden = k !== 名; });
    if (名 === '愛莉と…') 動画を描く(); else 再生を閉じる();
    if (名 === '宝箱') 宝箱を描く();
    if (名 === '気持ち') 気持ちを描く();
  }

  // ---------------- 背景（差しこみ口は2つ: 宿の道「秘密の背景」の名前 → 秘密の品 の 背景/<名>、または この端末の絵 📷）
  // 家具まで描いてある絵（描いた部屋）のときは、置き家具を下の列にまとめ、絵の中のベッドに見えない押し場所を重ねる。
  // ベッドの場所は絵の中の割合 {x,y,w,h}。8の21（けんじが選んだ絵）に合わせたのが 既定。絵ごとに しまう「寝床/<名>」で替えられる。
  var 寝床の既定 = { x: 0.22, y: 0.56, w: 0.56, h: 0.3 }, 寝床 = null, 絵の大 = null, 列 = null;
  function 背景を置く(名) {
    var 手元 = /^手元-/.test(名 || '');
    var p = 手元 ? 道具.絵.取る(棚() + '秘密/背景/' + 名, function () { return Promise.resolve(null); }).catch(function () { return null; })
      : 品の絵(名 ? '背景/' + 名 : 'my_secret_roomC.webp');
    p.then(function (u) {
      if (!u) { if (名) 背景を置く(''); return; }
      部屋.style.backgroundImage = 'url("' + u + '")';
      背景URL = u; if (場) 奥の壁を描く();
      if (!名) { 描いた部屋(false); return; }
      var i = new Image(); i.onload = function () { 絵の大 = { w: i.naturalWidth, h: i.naturalHeight }; 描いた部屋(true, 名); }; i.src = u;
    });
  }
  function 描いた部屋(する, 名) {
    if (!する) { 部屋.removeAttribute('data-描いた部屋'); if (寝床) 寝床.hidden = true; 具を並べ直す(false); return; }
    部屋.setAttribute('data-描いた部屋', '');
    if (!寝床) {
      寝床 = 要('button', '秘-寝床', 部屋); 寝床.type = 'button'; 寝床.setAttribute('aria-label', '💞 ふたりのベッド');
      寝床.onclick = function () { if (!添) ベッド(); };
      window.addEventListener('resize', function () { if (開き && !寝床.hidden) 寝床を置く(); });
    }
    寝床.hidden = !!場; 寝床.setAttribute('data-絵', 名); 寝床を置く(); 具を並べ直す(true); if (場) 奥の壁を描く();
  }
  // 部屋は background-size: cover・まん中。絵の割合 → 部屋の中の位置に直す
  function 寝床を置く() {
    if (!寝床 || !絵の大) return;
    var r = 蔵.読む('寝床/' + 寝床.getAttribute('data-絵'), null) || 寝床の既定;
    var W = 部屋.clientWidth || 1, H = 部屋.clientHeight || 1, k = Math.max(W / 絵の大.w, H / 絵の大.h);
    var w = 絵の大.w * k, h = 絵の大.h * k, ox = (W - w) / 2, oy = (H - h) / 2;
    寝床.style.left = (ox + r.x * w) + 'px'; 寝床.style.top = (oy + r.y * h) + 'px';
    寝床.style.width = (r.w * w) + 'px'; 寝床.style.height = (r.h * h) + 'px';
  }
  // 描いた部屋では、絵にない家具（ステージ・宝箱・パフェ・ココア・机）を下の列の小さなボタンにする。ベッドたちは絵の中にあるので隠す
  var 絵にある = ['bed', 'chandelier', 'stars', 'seat'];
  function 具を並べ直す(する) {
    if (場) { if (列) 列.hidden = true; return; } // 3D の間は板に載っているので動かさない
    if (!列) { 列 = 要('div', '秘-具の列', 部屋); }
    列.hidden = !する;
    Array.prototype.forEach.call(部屋.querySelectorAll('.秘-具'), function (b) {
      var 印 = b.getAttribute('data-秘具');
      if (する) { if (絵にある.indexOf(印) >= 0) b.hidden = true; else { b.hidden = false; 列.appendChild(b); } }
      else { b.hidden = false; if (b.parentNode === 列) 部屋.insertBefore(b, 列); }
    });
  }
  function 背景を読む() {
    var 前 = 蔵.読む(棚() + '背景', '');
    if (/^手元-/.test(前)) { 背景を置く(前); }
    道具.口.呼ぶ(道.秘密の背景, {}).then(function (r) {
      背景の名 = r && Array.isArray(r.背景) ? r.背景.map(String).filter(function (n) { return /^[^\/\\]+\.(webp|png|jpe?g)$/i.test(n); }) : [];
      if (!/^手元-/.test(前)) 背景を置く(背景の名.indexOf(前) >= 0 ? 前 : 背景の名[0] || '');
    }, function () { if (!/^手元-/.test(前)) 背景を置く(''); });
  }
  function 背景を替える() {
    var 前 = 蔵.読む(棚() + '背景', ''), 候補 = 背景の名.slice();
    if (/^手元-/.test(前) || 蔵.読む(棚() + '手元の背景', '')) 候補.push(蔵.読む(棚() + '手元の背景', 前));
    候補 = 候補.filter(Boolean);
    if (!候補.length) { 道具.知らせ.出す('背景の絵がまだないよ。📷 で この端末の絵を選べるよ'); return; }
    var i = (候補.indexOf(前) + 1) % 候補.length; 蔵.書く(棚() + '背景', 候補[i]); 背景を置く(候補[i]);
  }
  // 📷 この端末の絵を背景にする（絵はこの端末の絵の倉だけに置く。宿にも GitHub にも送らない）
  function 手元の絵を選ぶ() {
    var f = document.createElement('input'); f.type = 'file'; f.accept = 'image/*';
    f.onchange = function () {
      var 絵 = f.files && f.files[0]; if (!絵) return;
      var 名 = '手元-' + Date.now();
      道具.絵.取る(棚() + '秘密/背景/' + 名, function () { return Promise.resolve(絵); }).then(function () {
        蔵.書く(棚() + '背景', 名); 蔵.書く(棚() + '手元の背景', 名); 背景を置く(名); 道具.知らせ.出す('背景にしたよ');
      }, function () { 道具.知らせ.出す('絵をしまえなかったよ'); });
    };
    f.click();
  }

  // ---------------- 開く・閉じる
  // ---------------- 🧊 回せる3Dの部屋（版2）
  // 手本は けんじが選んだ 愛莉の絵（8の21: 夜の青・ラベンダー・薄いカーテン・アーチの窓と月・白いベッド・桃色の灯り・前の花）。
  // その絵は 2D の背景のまま。3D では 奥の壁 に同じ絵を貼り（ベッドと窓は絵の中を押す）、横の壁・床・灯り・花・家具・愛莉を立てて箱庭にする。
  // 家具のボタン（.秘-具）と愛莉は作り直さず、同じ要素を板に載せかえる（押した時の動きは2Dと同じ1か所）
  var 立体の並び = { // 印: [x, 奥→手前 y, 高さ, 幅, 浮き]
    bed: [.5, .2, 170, 260], stage: [.84, .46, 150, 150], box: [.78, .82, 80, 90], sweets: [.27, .68, 70, 70], cocoa: [.36, .75, 60, 60],
    seat: [.2, .3, 110, 150], chandelier: [.5, .42, 100, 120, 360], desk: [.12, .58, 110, 120]
  };
  var 部屋の幅 = 600, 部屋の奥 = 520, 部屋の高さ = 520;
  function 立体にする() {
    if (場 || !部屋) return;
    var 見 = 蔵.読む('見方', null) || {};
    場 = 道具.立体.作る(部屋, { 幅: 部屋の幅, 奥: 部屋の奥, 高さ: 部屋の高さ, 角: isFinite(見.角) ? 見.角 : -22, 傾き: isFinite(見.傾き) ? 見.傾き : 54, 寄り: 見.寄り, 変わった: function (v) { 蔵.書く('見方', v); } });
    部屋.insertBefore(場.根, 部屋.firstChild); 部屋.setAttribute('data-立体', ''); if (立体の札) 立体の札.setAttribute('aria-pressed', 'true');
    var 床 = 場.床; 床.classList.add('秘3-床');
    要('div', '秘3-敷物', 床); 要('div', '秘3-月明かり', 床);
    ['左', '右', '手前'].forEach(function (k) { 場.壁[k].classList.add('秘3-横壁'); 要('div', '秘3-カーテン', 場.壁[k]); 要('div', '秘3-柱灯', 場.壁[k]); });
    場.壁.奥.classList.add('秘3-奥壁');
    奥の壁を描く();
    // 立つ灯り（桃色・ゆらぐ）と前の花（絵の手前の花と同じ色）
    [[.07, .5], [.93, .5]].forEach(function (q) { var e = 要('div', '秘3-立ち灯'); 要('i', '', e); 場.置く(e, { x: q[0], y: q[1], 高さ: 230, 幅: 60 }); 要('div', '秘3-灯の床', 床).style.cssText = 'left:' + (q[0] * 部屋の幅) + 'px;top:' + (q[1] * 部屋の奥) + 'px'; });
    [[.08, .93, 170], [.92, .9, 150], [.62, .97, 110]].forEach(function (q) { 場.置く(要('div', '秘3-花'), { x: q[0], y: q[1], 高さ: 80, 幅: q[2], 影: false }); });
    // 家具と愛莉を板に載せかえる（絵にあるベッドと星の窓は、奥の壁の絵を押す）
    Array.prototype.forEach.call(部屋.querySelectorAll('.秘-具'), function (b) {
      var 印 = b.getAttribute('data-秘具'), q = 立体の並び[印];
      if (!q || 印 === 'stars') { b.hidden = true; b.setAttribute('data-立体で隠す', ''); return; }
      b.hidden = false; 場.置く(b, { x: q[0], y: q[1], 高さ: q[2], 幅: q[3], z: q[4] || 0 });
    });
    場.置く(愛莉, { x: .5, y: .56, 高さ: 240, 幅: 110 });
    // 空気（画面の上に重ねるだけ）: 端の暗がり・きらきら
    空気 = 要('div', '秘3-空気', 部屋);
    if (!document.documentElement.hasAttribute('data-軽く')) for (var i = 0; i < 14; i++) { var t = 要('i', '', 空気); t.style.left = (Math.random() * 100) + '%'; t.style.top = (Math.random() * 85) + '%'; t.style.animationDelay = (-Math.random() * 6) + 's'; t.style.animationDuration = (4 + Math.random() * 4) + 's'; }
    if (列) 列.hidden = true; if (寝床) 寝床.hidden = true;
  }
  function 奥の壁を描く() {
    if (!場) return;
    var 奥 = 場.壁.奥; 奥.textContent = '';
    // 絵にベッドが描いてある（描いた部屋）なら、立てたベッドは出さない（絵のベッドを押す）
    var 床のベッド = 場.根.querySelector('.秘-具[data-秘具="bed"]'), 描いた = 部屋.hasAttribute('data-描いた部屋');
    if (床のベッド) { var 板 = 床のベッド.closest('.立-板'); if (板) { 板.hidden = 描いた; if (板.影) 板.影.hidden = 描いた; } }
    if (背景URL && 描いた) {
      // 絵の幅を壁の幅に。絵の 下から2割（手前の花と床）は 床と花の板にまかせ、壁は絵の 0.80 の所で床に着く
      var 絵の高 = 絵の大 ? 部屋の幅 * 絵の大.h / 絵の大.w : 部屋の幅 * 1.46, ずれ = 部屋の高さ - 絵の高 * .8;
      奥.style.backgroundImage = 'url("' + 背景URL + '")'; 奥.style.backgroundSize = 部屋の幅 + 'px auto'; 奥.style.backgroundPosition = '0 ' + ずれ + 'px';
      奥.setAttribute('data-絵', '');
      var r = 蔵.読む('寝床/' + (寝床 && 寝床.getAttribute('data-絵') || ''), null) || 寝床の既定;
      var 床押し = 要('button', '秘3-押し場', 奥); 床押し.type = 'button'; 床押し.setAttribute('aria-label', '💞 ふたりのベッド');
      床押し.style.cssText = 'left:' + (r.x * 部屋の幅) + 'px;top:' + (r.y * 絵の高 + ずれ) + 'px;width:' + (r.w * 部屋の幅) + 'px;height:' + (r.h * 絵の高) + 'px';
      床押し.onclick = function () { if (!添) ベッド(); };
      var 窓押し = 要('button', '秘3-押し場', 奥); 窓押し.type = 'button'; 窓押し.setAttribute('aria-label', '🌠 星の見える窓');
      窓押し.style.cssText = 'left:' + (.4 * 部屋の幅) + 'px;top:0;width:' + (.24 * 部屋の幅) + 'px;height:' + Math.max(40, .5 * 絵の高 + ずれ) + 'px';
      窓押し.onclick = 星の窓;
    } else {
      奥.style.backgroundImage = ''; 奥.removeAttribute('data-絵');
      var 窓 = 要('button', '秘3-窓', 奥); 窓.type = 'button'; 窓.setAttribute('aria-label', '🌠 星の見える窓'); 窓.onclick = 星の窓;
      要('div', '秘3-カーテン', 奥); 要('div', '秘3-柱灯', 奥);
    }
  }
  function 星の窓() { var b = 部屋.querySelector('.秘-具[data-秘具="stars"]'); if (b && !添) { var f = 具表.filter(function (x) { return x[0] === 'stars'; })[0]; if (f) f[6](); } }
  function 立体をやめる() {
    if (!場) return;
    Array.prototype.forEach.call(場.根.querySelectorAll('.秘-具'), function (b) { 部屋.insertBefore(b, 吹); });
    部屋.insertBefore(愛莉, 吹);
    Array.prototype.forEach.call(部屋.querySelectorAll('[data-立体で隠す]'), function (b) { b.hidden = false; b.removeAttribute('data-立体で隠す'); });
    場.消す(); 場 = null; if (空気) { 空気.remove(); 空気 = null; }
    部屋.removeAttribute('data-立体'); if (立体の札) 立体の札.setAttribute('aria-pressed', 'false');
    var 描いた = 部屋.hasAttribute('data-描いた部屋'); 具を並べ直す(描いた); if (寝床) 寝床.hidden = !描いた;
  }
  function 開く() {
    if (開き) return; if (!根) 組む();
    開き = true; 根.hidden = false; document.documentElement.setAttribute('data-秘密', '');
    言葉を読む().then(function () { 言う(ひとつ(言葉.ひとこと)); });
    背景を読む(); 気持ちの札を読む();
    札たち.選ぶ('部屋');
    if (!場 && 蔵.読む('立体', '1') === '1') 立体にする();
  }
  function 閉じる() {
    if (!開き) return; 開き = false;
    添い寝を終わる(); 映を消す(); 再生を閉じる(); 時計を止める();
    根.hidden = true; document.documentElement.removeAttribute('data-秘密');
  }

  // ---------------- 動く絵（ダンス・耳かき・添い寝）。中止の帯つき
  function 映を出す(名, 左) {
    映を消す();
    映箱 = 要('div', '秘-映' + (左 ? ' 秘-左耳' : ''), 部屋);
    描き = 道具.動く絵.出す(映箱, { 鍵: 棚() + '秘密/' + 名, 作る: function () { return 品を読む(名); } });
  }
  function 映を消す() { if (描き) { try { 描き.止める(); } catch (e) { } 描き = null; } if (映箱) { 映箱.remove(); 映箱 = null; } }
  function 帯を出す(字, 止めたら) {
    if (バー) バー.remove();
    バー = 要('div', '秘-バー', 面['部屋']); var s = 要('span', '', バー, 字);
    部.ボタン(バー, { 字: '✕ 止める', 形: '小', 押す: 止めたら }).setAttribute('data-秘-止める', '');
    return s;
  }
  function 帯を消す() { if (バー) { バー.remove(); バー = null; } }
  function ダンス() {
    映を出す('ダンス_愛莉_' + (1 + Math.floor(Math.random() * 2)) + '.webm'); 言う(場面('ダンス'));
    帯を出す('🪩 ダンス中…', function () { 映を消す(); 帯を消す(); 言う(場面('ダンスおわり')); });
  }

  // ---------------- ベッド: 耳かき・添い寝・愛莉と…（v243 の myrベッドを押した と同じ並び）
  function ベッド() {
    var 窓 = 要('div', '秘-窓', 面['部屋']); 窓.setAttribute('role', 'dialog');
    要('div', '秘-窓の題', 窓, 場面('ベッド'));
    var 列 = 要('div', '秘-窓の列', 窓);
    function 閉() { 窓.remove(); }
    部.ボタン(列, { 字: '🦻 耳かきとおやすみ', 押す: function () { 閉(); 添い寝を始める('耳かき'); } }).setAttribute('data-秘-耳かき', '');
    部.ボタン(列, { 字: '🌙 添い寝とおやすみ', 押す: function () { 閉(); 添い寝を始める('添い寝'); } }).setAttribute('data-秘-添い寝', '');
    部.ボタン(列, { 字: '❤️ 愛莉と…', 押す: function () { 閉(); 札たち.選ぶ('愛莉と…'); } });
    部.ボタン(列, { 字: '🚪 部屋に戻る', 形: '小', 押す: 閉 });
  }
  function 分(k, 既) { var v = +蔵.読む(k, 既); return Math.max(1, Math.min(180, v || 既)); }
  function 添い寝を始める(種類) {
    if (添) return;
    添 = { 種類: 種類, 段: '', 済: {}, 触った: Date.now(), 段の時計: [], 時計: [] };
    帯を出す('', function () { 添い寝を終わる(); 言う(甘('おやすみ')); });
    // うとうと: 話さず・さわらずに10分で画面を暗く（v243 と同じ）。おやすみ: 始めてから いちばん長くて90分
    添.時計.push(くり返す(60000, function () { if (添 && Date.now() - 添.触った >= 分('うとうとまでの分数', 10) * 60000) 根.setAttribute('data-うとうと', ''); }));
    添.時計.push(あとで(分('おやすみまでの分数', 90) * 60000, おやすみ画面));
    if (種類 === '耳かき') 耳の段('右耳', 場面('耳かき始め')); else 添い寝へ(ひとつ(言葉.添い寝へ));
  }
  function 段を替える(段, 字) { 添.段の時計.forEach(function (t) { clearTimeout(t); clearInterval(t); }); 添.段の時計 = []; 添.段 = 段; if (バー) バー.firstChild.textContent = 字; }
  function 段の時計(ms, f, くり) { var t = くり ? くり返す(ms, f) : あとで(ms, f); 添.段の時計.push(t); }
  function 耳の段(耳, 文) {
    段を替える(耳, '🦻 膝枕で耳かき中（' + (耳 === '右耳' ? '右' : '左') + '）…');
    映を出す('耳かき_愛莉_1.webm', 耳 === '左耳'); 言う(文);
    段の時計(25000, function () { 言う(ひとつ(言葉.ささやき)); 音(耳 === '左耳' ? 'ささやき_左.mp3' : 'ささやき.mp3'); }, true);
    段の時計(9000, function () { 音(Math.random() < 0.5 ? '耳かき_手前.mp3' : '耳かき_奥.mp3'); }, true);
    段の時計(分('耳かき分数', 15) * 60000, function () {
      添.済[耳] = true; var 次 = 耳 === '右耳' ? '左耳' : '右耳';
      if (!添.済[次]) 耳の段(次, 場面(耳 === '右耳' ? '右おわり' : '左おわり')); else 添い寝へ(ひとつ(言葉.添い寝へ));
    });
  }
  function 添い寝へ(文) {
    段を替える('添い寝', '🌙 添い寝中…');
    映を出す('添い寝_愛莉_' + (1 + Math.floor(Math.random() * 4)) + '.webm'); 言う(文);
    段の時計(40000, function () { 言う(甘(Math.random() < 0.5 ? '寝る' : 'ぬくぬく')); }, true);
    段の時計(分('添い寝分数', 20) * 60000, 寝息へ);
  }
  function 寝息へ() {
    段を替える('寝息', '💤 すやすや…'); 言う(場面('寝息')); 根.setAttribute('data-うとうと', '');
    段の時計(8000, function () { 音('寝息.mp3'); }, true);
    段の時計(分('寝息分数', 2) * 60000, おやすみ画面);
  }
  function おやすみ画面() {
    if (!添) return; 添い寝を終わる();
    var 幕 = 要('button', '秘-おやすみ', 根, ''); 幕.type = 'button';
    要('span', '', 幕, ひとつ(言葉.ねむり)); 要('small', '', 幕, 'さわると起きるよ');
    幕.onclick = function () { 幕.remove(); 言う(甘('おはよう')); };
  }
  function 添い寝を終わる() {
    if (!添) return;
    添.段の時計.concat(添.時計).forEach(function (t) { clearTimeout(t); clearInterval(t); }); 添 = null;
    映を消す(); 帯を消す(); 根.removeAttribute('data-うとうと');
    try { 道具.声.止める(); } catch (e) { }
  }
  // 音: 品の mp3 を 道具.声 で鳴らす（鳴っている間は重ねない）。b64 はこの開いている間だけ覚える
  var 音の覚え = {};
  function 音(名) {
    if (!添 || 道具.声.鳴っているか()) return;
    if (音の覚え[名]) { 道具.声.足す(音の覚え[名]); return; }
    品の絵(名).then(function (u) {
      if (!u) return;
      var x = new XMLHttpRequest(); x.open('GET', u); x.responseType = 'blob';
      x.onload = function () { var fr = new FileReader(); fr.onload = function () { 音の覚え[名] = String(fr.result).split(',')[1] || ''; if (添 && 音の覚え[名]) 道具.声.足す(音の覚え[名]); }; fr.readAsDataURL(x.response); };
      x.send();
    });
  }

  // ---------------- ❤️ 愛莉と…（ふたりの思い出の動画。v243 の 愛莉と…❤️）
  var 動 = { 一覧: null, 再生: null };
  function 動画を描く() {
    var 箱 = 面['愛莉と…']; 箱.textContent = '';
    部.見出し(箱, '❤️ 愛莉と…');
    var 様 = 部.様子(箱, ''), 列 = 部.一覧(箱);
    動.箱 = 要('div', '秘-再生の場', 箱);
    function 並べる() {
      列.textContent = '';
      if (!動.一覧 || !動.一覧.length) { 部.空(列, 動.一覧 ? 'まだ動画がないよ' : '読んでいるよ…'); return; }
      動.一覧.forEach(function (v, i) {
        var r = 要('div', '秘-動', 列); r.setAttribute('data-動', v.id);
        部.ボタン(r, { 絵: '▶', 形: '小', 題: '見る', 押す: function () { 再生する(v); } }).setAttribute('data-動見る', '');
        var 入 = 要('input', '秘-動の題', r); 入.value = v.題; 入.maxLength = 80; 入.setAttribute('aria-label', '動画の題');
        入.onchange = function () { 題をしまう(v, 入); };
        部.ボタン(r, { 絵: '↑', 形: '小', 押す: function () { 並びを変える(i, -1); } }).disabled = i === 0;
        部.ボタン(r, { 絵: '↓', 形: '小', 押す: function () { 並びを変える(i, 1); } }).disabled = i === 動.一覧.length - 1;
      });
    }
    動.並べる = 並べる;
    if (!動.一覧) 動.一覧 = 蔵.読む(棚() + '動画の一覧', null);
    並べる();
    道具.口.呼ぶ(道.秘密の動画の一覧, {}).then(function (r) {
      var a = r && Array.isArray(r.動画) ? r.動画 : null;
      if (!a) { 様.textContent = r && r.わけ || '読めなかったよ'; return; }
      動.一覧 = a.filter(function (x) { return x && x.id; }).map(function (x) { return { id: String(x.id), 題: String(x.題 || '（名前なし）').slice(0, 80), 大きさ: +x.大きさ || 0, mime: String(x.mime || '') }; });
      蔵.書く(棚() + '動画の一覧', 動.一覧); 様.textContent = ''; 並べる();
    }, function (e) { 様.textContent = '読めなかったよ（' + String(e && e.message || e).slice(0, 40) + '）'; });
  }
  function 題をしまう(v, 入) {
    var 新 = String(入.value || '').replace(/\s+/g, ' ').trim().slice(0, 80), 前 = v.題;
    if (!新 || 新 === 前) { 入.value = 前; return; }
    v.題 = 新;
    道具.口.呼ぶ(道.秘密の動画の題, { id: v.id, 題: 新 }).then(function (r) {
      if (!r || !r.済) throw r; if (r.題) v.題 = String(r.題); 蔵.書く(棚() + '動画の一覧', 動.一覧);
    }).catch(function () { v.題 = 前; 入.value = 前; 道具.知らせ.出す('題をしまえなかったよ'); });
  }
  function 並びを変える(i, d) {
    var a = 動.一覧, j = i + d; if (!a || j < 0 || j >= a.length) return;
    var 前 = a.slice(), t = a[i]; a[i] = a[j]; a[j] = t; 動.並べる();
    道具.口.呼ぶ(道.秘密の動画の並び, { 並び: a.map(function (v) { return v.id; }) }).then(function (r) {
      if (!r || !r.済) throw r; 蔵.書く(棚() + '動画の一覧', a);
    }).catch(function () { 動.一覧 = 前; 動.並べる(); 道具.知らせ.出す('並びをしまえなかったよ'); });
  }
  // 動画を読む: 2MB ずつ（v243 と同じ {id, 始め, 長さ} → {b64, mime, 全体}）。1回目に読んだら 絵の倉 に置く
  function 動画を読む(v, 進み) {
    var かけら = [], 型 = v.mime || 'video/mp4', 全体 = v.大きさ || 0, 一度 = 2097152;
    function 次(始め) {
      return 道具.口.呼ぶ(道.秘密の動画を読む, { id: v.id, 始め: 始め, 長さ: 一度 }, { ms: 90000 }).then(function (r) {
        if (!r || r.無 || r.隠す || typeof r.b64 !== 'string') throw new Error(r && r.わけ || '読めなかった');
        var s = atob(r.b64), u = new Uint8Array(s.length); for (var k = 0; k < s.length; k++) u[k] = s.charCodeAt(k);
        かけら.push(u); if (r.mime) 型 = r.mime; if (+r.全体 > 0) 全体 = +r.全体;
        var 来た = 始め + u.length; if (進み) 進み(全体 ? 来た / 全体 : 0);
        if (u.length && (全体 ? 来た < 全体 : u.length >= 一度) && 来た < 400 * 1048576) return 次(来た);
        return new Blob(かけら, { type: 型 });
      });
    }
    return 次(0);
  }
  function 再生する(v) {
    再生を閉じる();
    var 場 = 要('div', '秘-再生', 動.箱), 頭 = 部.帯(場); 要('b', '', 頭, v.題);
    部.ボタン(頭, { 絵: '✕', 形: '小', 題: '閉じる', 押す: 再生を閉じる });
    var 様 = 部.様子(場, '読んでいるよ…'), 番 = {}; 動.再生 = 番; 番.場 = 場;
    道具.絵.取る(棚() + '秘密/動画/' + v.id, function () { return 動画を読む(v, function (p) { if (動.再生 === 番) 様.textContent = '読んでいるよ… ' + Math.round(p * 100) + '%'; }); }).then(function (u) {
      if (動.再生 !== 番) return;
      if (!u) { 様.textContent = '読めなかったよ'; return; }
      様.textContent = ''; var vd = 要('video', '秘-動画', 場); vd.controls = true; vd.playsInline = true; vd.setAttribute('playsinline', ''); vd.src = u;
      try { var p = vd.play(); if (p && p.catch) p.catch(function () { }); } catch (e) { }
    }, function (e) { if (動.再生 === 番) 様.textContent = '読めなかったよ（' + String(e && e.message || e).slice(0, 40) + '）'; });
  }
  function 再生を閉じる() { var 番 = 動.再生; 動.再生 = null; if (番 && 番.場) { var vd = 番.場.querySelector('video'); if (vd) { try { vd.pause(); } catch (e) { } vd.removeAttribute('src'); } 番.場.remove(); } }

  // ---------------- 🎁 夢日記の宝箱（個室/宝箱 → {日記:[{日, 文}]}）
  function 宝箱を描く() {
    var 箱 = 面['宝箱']; 箱.textContent = ''; 部.見出し(箱, '🎁 夢日記の宝箱');
    部.読みこみ(箱, function () { return 道具.口.呼ぶ(道.宝箱, {}); }, function (中, r) {
      var a = (r && Array.isArray(r.日記) ? r.日記 : []).filter(function (x) { return x && /^\d{4}-\d\d-\d\d$/.test(String(x.日)) && x.文; })
        .sort(function (x, y) { return x.日 < y.日 ? 1 : -1; });
      if (!a.length) { 部.空(中, r && r.わけ || 'まだ、しまってある夢がないみたい'); return; }
      a.forEach(function (x) { 部.カード(中, { 題: String(x.日), 文: String(x.文).slice(0, 4000) }); });
    }).読む();
  }

  // ---------------- ♡ 気持ち（好感度の塊が1か所で持つ。愛莉もセツナも同じ形）
  function 気持ちの札を読む() { 道具.好感度.札に描く(気持ち札, '愛莉'); }
  function 気持ちを描く() { var 箱 = 面['気持ち']; 箱.textContent = ''; 道具.好感度.描く(箱, '愛莉'); }
});
