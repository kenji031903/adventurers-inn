// 宿の広間（版1）2026-12-17 セツナ: 今の宿の1階（1階案17）の部屋を、新しい宿のいちばん後ろ（背景）に描く塊。
//  ・部屋の絵・家具・4人（愛莉・ミスト・奈央・ヒナタ）が部屋を自由に歩く。上の大きな窓は2回押すと2枚のガラス戸が開き、外の景色が流れる。もう2回で閉じる。
//  ・軽さがいちばん: 歩くのは CSS の transition（道の1区切りごとに1回）で、毎フレームの JS はない。キャンバスも使わない。
//    空が流れるのは窓が開いている間だけ。画面が隠れている間（document.hidden）と html[data-軽く] の間は、みんな止まる。
//  ・形（部屋の幅 832・高さ 1848・壁・窓・家具表・場所表・流れ表・塞ぎ・道・遠近の倍）は 1階案17.js の fif計算 から1部屋ぶんだけ写した。
//  ・背景は土台の 道具.画面.背景() の上に描く。背景はほかの物の邪魔をしない（さわれるのは窓と4人だけ）。
//  ・窓が開いているかは しまう に覚える。
// 版2 2026-12-17 セツナ: 1階案17（v243）と同じ「明かり」と「秘密の本棚」を足した。
//  ・ランプを押すと部屋の明かりを落とす（もう1回で戻す）。窓を開けて・明かりを落として・本棚を3回（1秒以内ずつ）押すと 合図「秘密の入口」を出す。
//  ・合図「秘密の本棚が開く」が来たら、本棚が左へずれて床の扉が出る（60秒で戻る）。扉を押すと 合図「秘密の扉を開けた」を出す。中のことは 秘密の部屋 の塊が決める。
土台.塊を登録({ 名前: '宿の広間', 版: 'v2', 道具: ['画面', 'しまう', '掲示板'], 席: 'なし', 聞く: ['秘密の本棚が開く'], 出す: ['秘密の入口', '秘密の扉を開けた'] }, function (道具) {
  'use strict';
  // 一つ窓（小窓の浮く窓に機能を1つだけ出す形）では部屋を描かない（マスコットと同じ。軽くするため）
  if (道具.画面.一つ窓か && 道具.画面.一つ窓か()) return;

  var 元 = '絵/広間/';
  var 幅 = 832, 高さ = 1848;
  var 歩く速さ = 112;   // 部屋の px / 秒（遠近の倍をかける）。宿の SPEED 150 × 走りの上限 0.75
  var 流れの速さ = 3.2; // 空の流れ（部屋の px / 秒）。宿と同じ

  // ---------------- 形（1階案17 の fif計算 から1部屋ぶん）
  var 壁 = [942.4, 938.6, 935.2, 932, 929.2, 926.7, 924.4, 922.5, 920.9, 919.5, 918.5, 917.7, 917.2, 917.1, 917.2, 917.7, 918.5, 919.5, 920.9, 922.5, 924.4, 926.7, 929.2, 932, 935.2, 938.6, 942.4];
  var 窓の上 = [74, 72, 69, 67, 64, 62, 61, 59, 58, 57, 56, 55, 54, 54, 55, 55, 56, 57, 58, 59, 61, 63, 65, 67, 69, 72, 74];
  var 窓の下 = [860, 856, 853, 850, 847, 845, 843, 841, 839, 838, 837, 837, 836, 836, 836, 837, 837, 838, 839, 841, 843, 845, 848, 850, 853, 856, 860];
  function 表のy(表, x) { x = Math.max(0, Math.min(幅, x)); var i = Math.min(25, Math.floor(x / 32)), u = (x - i * 32) / 32; return 表[i] + (表[i + 1] - 表[i]) * u; }
  function 壁のy(x) { return 表のy(壁, x); }
  function yo(x, y) { var y2 = y > 942.4 ? 760 + (y - 942.4) / 0.6 : 760, u = (x - 416) / 416, w = y2 <= 760 ? 1 : Math.max(0, 1 - (y2 - 760) / 456); return y2 + 20 * (1 - u * u) * w; }
  function 倍(x, y) { return Math.pow(Math.max(0, 258 + (yo(x, y) - 760) * 0.6) / 258, 0.5); } // 宿の scS（遠いほど小さい）
  function zOf(y) { return Math.round(y * 2 + 10); }
  // 家具表: [id, 絵, x, y(下), w, h, z, 名, 奥行き, 足の幅]（1部屋目だけ。x > 832 の2部屋目は入れない）
  var 家具表 = [
    ['rug', 'f17_rug.webp', 262, 1497, 500, 154, 100, 0, 0],
    ['shelf', 'f17_shelf.webp', 708, 1290, 221, 247, null, 26, 190],
    ['lamp', 'f17_lamp.webp', 356, 944.5, 63, 215, null, 12, 40],
    ['plantT', 'f17_plant.webp', 752, 955.7, 144, 205, null, 18, 90],
    ['island', 'f17_island.webp', 637, 1051.4, 374, 134, null, 34, 330],
    ['sofa', 'f17_sofa.webp', 252, 1363.9, 392, 170, null, 34, 330],
    ['table', 'f17_table.webp', 262, 1453.9, 440, 161, null, 24, 370],
    ['plant', 'f17_plant.webp', 755, 1513.2, 138, 197, null, 18, 90],
    ['pend1', 'f17_pendant.webp', 215, 204.7, 76, 200, 9000, 0, 0],
    ['pend2', 'f17_pendant.webp', 640, 205.8, 76, 200, 9000, 0, 0]
  ];
  var 塞ぎ = 家具表.filter(function (f) { return f[7] > 0; }).map(function (f) { var fw = f[8] || f[4]; return [f[2] - fw / 2 - 8, f[3] - f[7] - 2, f[2] + fw / 2 + 8, f[3] + 2]; });
  function 塞がり(x, y) { for (var i = 0; i < 塞ぎ.length; i++) { var r = 塞ぎ[i]; if (x >= r[0] && x <= r[2] && y >= r[1] && y <= r[3]) return true; } return false; }
  function 見通し(x0, y0, x1, y1) { var d = Math.sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0)), n = Math.max(1, Math.ceil(d / 6)); for (var i = 0; i <= n; i++) if (塞がり(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n)) return false; return true; }
  function 近い空き(x, y) {
    if (!塞がり(x, y)) return { x: x, y: y };
    var best = null, bd = 1e9;
    for (var dy = -80; dy <= 80; dy += 4) for (var dx = -140; dx <= 140; dx += 4) {
      var px = x + dx, py = y + dy;
      if (px < 52 || px > 幅 - 52 || py < 壁のy(px) + 8 || py > 高さ - 6 || 塞がり(px, py)) continue;
      var d = dx * dx + dy * dy; if (d < bd) { bd = d; best = { x: px, y: py }; }
    }
    return best || { x: x, y: y };
  }
  // 道: まっすぐ見通せればそのまま。だめなら 12px の升目で A*（宿の fif道 と同じ）して、見通せる点だけに間引く
  var 格 = 12, 上端 = 700, 列 = Math.ceil(幅 / 格), 行 = Math.ceil((高さ - 上端) / 格);
  function 道(x0, y0, x1, y1) {
    var g = 近い空き(x1, y1); x1 = g.x; y1 = g.y;
    if (見通し(x0, y0, x1, y1)) return [{ x: x1, y: y1 }];
    function 番(x, y) { return Math.max(0, Math.min(行 - 1, Math.floor((y - 上端) / 格))) * 列 + Math.max(0, Math.min(列 - 1, Math.floor(x / 格))); }
    function 中x(n) { return n % 列 * 格 + 格 / 2; }
    function 中y(n) { return 上端 + Math.floor(n / 列) * 格 + 格 / 2; }
    function h(n) { var a = 中x(n) - x1, b = 中y(n) - y1; return Math.sqrt(a * a + b * b); }
    var 始 = 番(x0, y0), 終 = 番(x1, y1), 距 = {}, 前 = {}, 開 = [始], 閉 = {}, 見つけた = false, 回 = 0;
    距[始] = 0;
    while (開.length && 回++ < 20000) {
      var bi = 0, bf = 1e9, i;
      for (i = 0; i < 開.length; i++) { var f = 距[開[i]] + h(開[i]); if (f < bf) { bf = f; bi = i; } }
      var n = 開.splice(bi, 1)[0];
      if (n === 終) { 見つけた = true; break; }
      閉[n] = 1;
      var gx = n % 列, gy = Math.floor(n / 列);
      for (var ey = -1; ey <= 1; ey++) for (var ex = -1; ex <= 1; ex++) {
        if (!ex && !ey) continue;
        var nx = gx + ex, ny = gy + ey; if (nx < 0 || ny < 0 || nx >= 列 || ny >= 行) continue;
        var m = ny * 列 + nx; if (閉[m]) continue;
        var cx = 中x(m), cy = 中y(m);
        if (m !== 終 && (塞がり(cx, cy) || cx < 40 || cx > 幅 - 40 || cy < 壁のy(cx) + 4)) continue;
        if (ex && ey && (塞がり(中x(gy * 列 + nx), 中y(gy * 列 + nx)) || 塞がり(中x(ny * 列 + gx), 中y(ny * 列 + gx)))) continue;
        var nd = 距[n] + (ex && ey ? 1.414 : 1) * 格;
        if (距[m] === undefined || nd < 距[m]) { 距[m] = nd; 前[m] = n; if (開.indexOf(m) < 0) 開.push(m); }
      }
    }
    if (!見つけた) return [{ x: x1, y: y1 }];
    var 点 = [], k = 終; while (k !== 始 && k !== undefined) { 点.unshift({ x: 中x(k), y: 中y(k) }); k = 前[k]; }
    if (!点.length) return [{ x: x1, y: y1 }];
    点[点.length - 1] = { x: x1, y: y1 };
    var 出 = [], px = x0, py = y0, j = 0;
    while (j < 点.length) { var q = 点.length - 1; while (q > j && !見通し(px, py, 点[q].x, 点[q].y)) q--; 出.push(点[q]); px = 点[q].x; py = 点[q].y; j = q + 1; }
    return 出;
  }
  // 歩いて行く所（宿の 場所表 のうち、この部屋の中のもの）と、ひとまとまりの行い（流れ表。テレビは2部屋目なので入れない）
  var 場所表 = { キッチン: { x: 637, y: 1095 }, 本棚: { x: 708, y: 1345 }, ソファ: { x: 252, y: 1388 }, 窓: { x: 380, y: 985 }, テーブル席1: { x: 150, y: 1500 }, テーブル席2: { x: 370, y: 1500 }, ラグ: { x: 262, y: 1560 } };
  var 席の組 = { テーブル席: ['テーブル席1', 'テーブル席2'] };
  var 流れ表 = {
    コーヒー: [{ 行: 'キッチン' }, { しぐさ: '☕', 秒: 3.5 }, { 行: 'ソファ' }, { 座る: true, しぐさ: '☕', 秒: 9 }],
    本: [{ 行: '本棚' }, { しぐさ: '📖', 秒: 3 }, { 行: 'ソファ' }, { 座る: true, しぐさ: '📖', 秒: 10 }],
    料理: [{ 行: 'キッチン' }, { しぐさ: '🍳', 秒: 5 }, { 行: 'テーブル席' }, { 座る: true, しぐさ: '🍽', 秒: 12 }],
    窓: [{ 行: '窓' }, { しぐさ: '✨', 秒: 5 }],
    ひと休み: [{ 行: 'ソファ' }, { 座る: true, 秒: 8 }],
    ぶらぶら: [{ 行: '' }]
  };
  function 流れの重さ(時) {
    var w = { コーヒー: 2, 本: 2, 料理: 2, 窓: 1, ひと休み: 1, ぶらぶら: 3 };
    if (時 >= 7 && 時 < 9 || 時 >= 12 && 時 < 13 || 時 >= 18 && 時 < 20) w.料理 *= 3;
    if (時 >= 5 && 時 < 10) { w.本 *= 2; w.コーヒー *= 2; }
    return w;
  }
  // 4人: 宿の 子表（はじめの場所・影の幅）と身長。言うこと（さわると吹き出し）
  var 子表 = [
    { 名: '愛莉', 絵: 'f17_c_airi.webp', 比: 347 / 477, 影: 87, x: 180, y: 1392, 身: 1, 言: ['ケンジ、おかえりなさい。ゆっくりしていってね', 'お茶、いれようか？ あったかいのがいいよね', '無理しすぎないでね。わたしはここにいるよ'] },
    { 名: 'ミスト', 絵: 'f17_c_mist.webp', 比: 353 / 503, 影: 84, x: 300, y: 1390, 身: 163 / 154, 言: ['宿の守りは任せて。今日も異常なし', '剣の手入れは毎朝欠かさないの', '休むのも戦いのうちよ、ケンジ'] },
    { 名: '奈央', 絵: 'f17_c_nao.webp', 比: 303 / 510, 影: 71, x: 640, y: 980, 身: 171 / 154, 言: ['お帰りなさいませ。お部屋は整えてございます', 'お茶をお持ちいたしましょうか', 'ご用の際は、いつでもお呼びくださいませ'] },
    { 名: 'ヒナタ', 絵: 'f17_c_hinata.webp', 比: 197 / 538, 影: 43, x: 590, y: 1478.5, 身: 174 / 154, 言: ['おっ、ケンジやん。元気しとった？', 'なんや、呼んだ？ ぼちぼちいこか', 'それ、めっちゃおもろそうやん'] }
  ];

  // ---------------- 組み立て
  function 作る(tag, cls, 親) { var e = document.createElement(tag); if (cls) e.className = cls; if (親) 親.appendChild(e); return e; }
  function 絵(ファイル, cls, 親) { var i = 作る('img', cls, 親); i.alt = ''; i.draggable = false; i.decoding = 'async'; i.src = 元 + ファイル; return i; }
  function 置く(e, l, t, w, h, z) { var s = e.style; s.left = l + 'px'; s.top = t + 'px'; if (w != null) { s.width = w + 'px'; s.height = h + 'px'; } if (z != null) s.zIndex = z; }
  // 背景の層（土台がまだ持っていなければ、自分で後ろに1枚置く）
  var 背 = typeof 道具.画面.背景 === 'function' ? 道具.画面.背景() : (function () {
    var d = document.createElement('div'); d.className = '広-仮の背景';
    d.style.cssText = 'position:fixed;left:0;top:0;right:0;bottom:0;z-index:-1;pointer-events:none;overflow:hidden';
    document.body.insertBefore(d, document.body.firstChild); return d;
  })();
  var 根 = 作る('div', '広-根', 背);
  // 見た目（宿の広間.css）が読まれていなければ、塊のとなりから読む
  try { if (!String(getComputedStyle(根).getPropertyValue('--広間') || '').trim()) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = '塊/宿の広間.css'; document.head.appendChild(l); } } catch (e) { }
  var 舞台 = 作る('div', '広-舞台', 根);
  // 空（窓の外）: 景色の帯を2枚つないで横に流す。止まっている間は animation-play-state で止めるだけ（位置はそのまま）
  var 空 = 作る('div', '広-空', 舞台);
  var 軌 = 作る('div', '広-軌', 空);
  var 帯の幅 = Math.round(1719 * 818 / 409);
  for (var i = 0; i < 2; i++) { var 景 = 絵('f17_sky_scenery_s.webp', '広-景', 軌); 景.style.width = 帯の幅 + 'px'; }
  軌.style.setProperty('--p', 帯の幅 + 'px'); 軌.style.animationDuration = Math.round(帯の幅 / 流れの速さ) + 's';
  作る('div', '広-空色', 空);
  // 部屋の殻（窓のところだけ透けている）
  絵('f17_shell.webp', '広-殻', 舞台);
  // 窓のガラス戸2枚（形は窓の上・窓の下の線で切る）と、2回押す所
  var 窓 = 作る('div', '広-窓', 舞台);
  function 戸を作る(左, ox) {
    var d = 作る('div', '広-戸 ' + (左 ? '広-戸左' : '広-戸右'), 窓); 置く(d, ox, 50, 416, 816);
    var 点 = [], j;
    for (j = 0; j <= 13; j++) 点.push([j * 32, 表のy(窓の上, ox + j * 32) - 50]);
    for (j = 13; j >= 0; j--) 点.push([j * 32, 表のy(窓の下, ox + j * 32) - 50]);
    d.style.clipPath = 'polygon(' + 点.map(function (p) { return p[0] + 'px ' + p[1] + 'px'; }).join(',') + ')';
    return d;
  }
  var 戸たち = [戸を作る(true, 0), 戸を作る(false, 416)];
  var 的 = 作る('div', '広-窓の的', 舞台); 置く(的, 0, 54, 幅, 806);
  // 家具
  var 家具の絵 = {};
  家具表.forEach(function (f) {
    var z = f[6] != null ? f[6] : zOf(f[3]);
    var e = 絵(f[1], '広-家', 舞台); 置く(e, f[2] - f[4] / 2, f[3] - f[5], f[4], f[5], z); e.setAttribute('data-家具', f[0]);
    家具の絵[f[0]] = e;
  });
  // 明かり（1階案17 の fif-暗 と同じ: 部屋ぜんぶに薄い影を1枚かける）。ランプを押すと切りかわる
  var 影の幕 = 作る('div', '広-暗', 舞台); 置く(影の幕, 0, 0, 幅, 高さ, 9400);
  var 暗い = !!道具.しまう.読む('暗い', false);
  function 明かりを描く() { if (暗い) 根.setAttribute('data-暗', ''); else 根.removeAttribute('data-暗'); }
  家具の絵.lamp.classList.add('広-押せる'); 家具の絵.lamp.setAttribute('aria-label', '明かりの切り替え');
  家具の絵.lamp.addEventListener('click', function (ev) { ev.stopPropagation(); 暗い = !暗い; 明かりを描く(); 道具.しまう.書く('暗い', 暗い); });
  明かりを描く();
  // 秘密の本棚（1階案17 の 本棚を数える と同じ: 1秒以内に3回。窓が開いていて暗いときだけ）
  var 棚 = 家具の絵.shelf, 棚の履歴 = [], ずれ中 = false, 戻す時計 = null;
  棚.classList.add('広-押せる'); 棚.setAttribute('data-本棚', ''); 棚.setAttribute('aria-label', '本棚');
  棚.addEventListener('click', function (ev) {
    ev.stopPropagation(); var 今 = Date.now();
    if (棚の履歴.length && 今 - 棚の履歴[棚の履歴.length - 1] > 1000) 棚の履歴 = [];
    棚の履歴.push(今); if (棚の履歴.length < 3) return;
    棚の履歴 = []; if (窓あき && 暗い) 道具.掲示板.出す(道具.合図.秘密の入口, { から: '宿の広間' });
  });
  var 床扉 = 作る('div', '広-床扉', 舞台); 置く(床扉, 708 - 96, 1290 - 26, 192, 64, zOf(1290) - 2); 床扉.setAttribute('data-秘密の扉', '');
  function 本棚をずらす(開く) {
    ずれ中 = 開く; clearTimeout(戻す時計);
    if (開く) { 根.setAttribute('data-棚ずれ', ''); 戻す時計 = setTimeout(function () { 本棚をずらす(false); }, 60000); }
    else { 根.removeAttribute('data-棚ずれ'); 床扉.removeAttribute('data-開'); }
  }
  道具.掲示板.聞く(道具.合図.秘密の本棚が開く, function () { 本棚をずらす(true); });
  床扉.addEventListener('click', function (ev) {
    ev.stopPropagation(); if (!ずれ中 || 床扉.hasAttribute('data-開')) return;
    床扉.setAttribute('data-開', '');
    setTimeout(function () { 本棚をずらす(false); 道具.掲示板.出す(道具.合図.秘密の扉を開けた, { から: '宿の広間' }); }, 450);
  });
  // 4人: 足もとが (x,y) の0の大きさの箱を transform で動かす。中の絵は 倍1 の大きさで置き、箱の scale で遠近を出す
  子表.forEach(function (c, n) {
    c.番 = n;
    var h0 = Math.round(150 * c.身), w0 = Math.round(h0 * c.比);
    c.e = 作る('div', '広-子', 舞台); c.e.setAttribute('data-だれ', c.名);
    var 影 = 作る('div', '広-影', c.e); var sw = c.影 * c.身 * 1.1, sh = sw * 0.24; 置く(影, -sw / 2, -sh / 2, sw, sh);
    c.体 = 絵(c.絵, '広-体', c.e); 置く(c.体, -w0 / 2, -h0, w0, h0); c.体.setAttribute('aria-label', c.名);
    c.印 = 作る('div', '広-しぐさ', c.e); c.印.style.bottom = (h0 + 8) + 'px'; c.印.hidden = true;
    c.体.addEventListener('click', function (ev) { ev.stopPropagation(); 話す(c); });
  });
  var 吹 = 作る('div', '広-吹', 根); 吹.hidden = true;

  // ---------------- 部屋を画面いっぱいに（はみ出す方を切る・まんなか）
  var 配置 = { k: 1, x0: 0, y0: 0, vw: 1, vh: 1 };
  function 並べる() {
    var vw = 根.clientWidth || window.innerWidth || 360, vh = 根.clientHeight || window.innerHeight || 640;
    var k = Math.max(vw / 幅, vh / 高さ), x0 = (vw - 幅 * k) / 2, y0 = (vh - 高さ * k) / 2;
    配置 = { k: k, x0: x0, y0: y0, vw: vw, vh: vh };
    舞台.style.transform = 'translate(' + x0.toFixed(1) + 'px,' + y0.toFixed(1) + 'px) scale(' + k.toFixed(5) + ')';
  }
  var 並べ待ち = null;
  window.addEventListener('resize', function () { clearTimeout(並べ待ち); 並べ待ち = setTimeout(並べる, 120); });
  並べる();
  // 画面に見えている床（部屋の座標）。歩く先はなるべくこの中から選ぶ
  function 見える床() {
    var p = 配置, 左 = -p.x0 / p.k, 右 = (p.vw - p.x0) / p.k, 上 = -p.y0 / p.k, 下 = (p.vh - p.y0) / p.k;
    return { 左: Math.max(60, 左 + 50), 右: Math.min(幅 - 60, 右 - 50), 上: Math.max(930, 上 + 160), 下: Math.min(1700, 下 - 30) };
  }
  function 寄せる(x, y) {
    var v = 見える床();
    if (v.左 < v.右) x = Math.max(v.左, Math.min(v.右, x));
    y = Math.max(壁のy(x) + 8, Math.min(高さ - 6, y));
    if (v.上 < v.下) y = Math.max(v.上, Math.min(v.下, y));
    return 近い空き(x, y);
  }

  // ---------------- 窓（2回押すと開く・閉じる）
  var 窓あき = !!道具.しまう.読む('窓', false);
  function 窓を描く() { if (窓あき) 根.setAttribute('data-開', ''); else 根.removeAttribute('data-開'); }
  function 窓を切る() { 窓あき = !窓あき; 窓を描く(); 道具.しまう.書く('窓', 窓あき); }
  var 前の押し = { 時: 0, x: 0, y: 0 };
  的.addEventListener('click', function (ev) {
    var 今 = Date.now(), x = ev.clientX || 0, y = ev.clientY || 0;
    if (今 - 前の押し.時 < 420 && Math.abs(x - 前の押し.x) + Math.abs(y - 前の押し.y) < 48) { 前の押し.時 = 0; 窓を切る(); return; }
    前の押し = { 時: 今, x: x, y: y };
  });
  窓を描く();

  // ---------------- 朝・昼・夕方・夜（空に薄い色を重ねるだけ）
  function 時の色() {
    var 時 = new Date().getHours(), v = 時 >= 16 && 時 < 19 ? '夕' : (時 >= 19 || 時 < 6) ? '夜' : '';
    if (v) 根.setAttribute('data-時', v); else 根.removeAttribute('data-時');
  }
  時の色(); setInterval(function () { if (!document.hidden) 時の色(); }, 5 * 60 * 1000);

  // ---------------- 止まる時（隠れている・軽くする）
  function 軽いか() { return document.documentElement.hasAttribute('data-軽く'); }
  function 止まるか() { return document.hidden || 軽いか(); }
  function 止めの印() { if (止まるか()) 根.setAttribute('data-止', ''); else 根.removeAttribute('data-止'); }

  // ---------------- 歩く（1区切り = transition 1回。毎フレームの JS はない）
  function 動かす(c, x, y, 秒) {
    var S = 倍(x, y);
    c.e.style.transition = 秒 > 0 ? 'transform ' + 秒.toFixed(2) + 's linear' : 'none';
    c.e.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) scale(' + S.toFixed(3) + ')';
  }
  function 重なり(c, y) { c.e.style.zIndex = Math.round(Math.floor(y / 6) * 12 + 10 + c.番 * 2); }
  function 待つ(c, 秒, 次) {
    clearTimeout(c.時計);
    c.時計 = setTimeout(function () { c.時計 = null; if (止まるか() || c.話し中) { c.再開 = 次; return; } 次(); }, 秒 * 1000);
  }
  function 歩く(c, 行き, 次) {
    var 点 = 寄せる(行き.x, 行き.y), 路 = 道(c.x, c.y, 点.x, 点.y), 片 = [], px = c.x, py = c.y;
    // 奥行きの順（z）が途中で変わるよう、縦に 40px より長い区切りは割る
    路.forEach(function (p) {
      var n = Math.max(1, Math.ceil(Math.abs(p.y - py) / 40));
      for (var i = 1; i <= n; i++) 片.push({ x: px + (p.x - px) * i / n, y: py + (p.y - py) * i / n });
      px = p.x; py = p.y;
    });
    c.座 = false; c.e.removeAttribute('data-座');
    (function 一歩(i) {
      if (i >= 片.length) { c.e.removeAttribute('data-歩'); 次(); return; }
      var a = { x: c.x, y: c.y }, b = 片[i], 長 = Math.sqrt((b.x - a.x) * (b.x - a.x) + (b.y - a.y) * (b.y - a.y));
      if (長 < 1) { 一歩(i + 1); return; }
      var 秒 = 長 / (歩く速さ * 倍((a.x + b.x) / 2, (a.y + b.y) / 2));
      c.e.setAttribute('data-歩', ''); 重なり(c, (a.y + b.y) / 2);
      動かす(c, b.x, b.y, 秒); c.x = b.x; c.y = b.y;
      待つ(c, 秒, function () { 一歩(i + 1); });
    })(0);
  }
  // その場で止める（今いる所を読んで、そこに置き直す）
  function その場で止める(c) {
    clearTimeout(c.時計); c.時計 = null;
    var 今 = 今の位置(c); if (今) { c.x = 今.x; c.y = 今.y; }
    動かす(c, c.x, c.y, 0); 重なり(c, c.y); c.e.removeAttribute('data-歩');
  }
  function 今の位置(c) {
    try {
      var t = getComputedStyle(c.e).transform || '', m = /matrix\(([^)]+)\)/.exec(t);
      if (m) { var v = m[1].split(',').map(Number); if (isFinite(v[4]) && isFinite(v[5])) return { x: v[4], y: v[5] }; }
      m = /translate\(\s*([-\d.]+)px\s*,\s*([-\d.]+)px/.exec(t || c.e.style.transform);
      if (m) return { x: +m[1], y: +m[2] };
    } catch (e) { }
    return null;
  }
  // 行き先を取る（同じ所にもう誰かいれば、となりにずらす）
  var 取った = {};
  function 行き先(c, 名) {
    if (!名) { var v = 見える床(); return { x: v.左 + Math.random() * Math.max(1, v.右 - v.左), y: v.上 + Math.random() * Math.max(1, v.下 - v.上), 名: '' }; }
    var 候補 = 席の組[名] ? 席の組[名].slice().sort(function () { return Math.random() - 0.5; }) : [名];
    for (var i = 0; i < 候補.length; i++) if (!取った[候補[i]] || 取った[候補[i]] === c) return { x: 場所表[候補[i]].x, y: 場所表[候補[i]].y, 名: 候補[i] };
    var p = 場所表[候補[0]], 側 = Math.random() < 0.5 ? -1 : 1;
    return { x: p.x + 側 * (80 + Math.random() * 30), y: p.y + 10, 名: '' };
  }
  function 流れを選ぶ() {
    var w = 流れの重さ(new Date().getHours()), 合計 = 0, k; for (k in w) 合計 += w[k];
    var r = Math.random() * 合計; for (k in w) { r -= w[k]; if (r <= 0) return k; } return 'ぶらぶら';
  }
  function しぐさ(c, 字) { c.印.textContent = 字 || ''; c.印.hidden = !字; }
  function 次の行い(c) {
    c.再開 = null;
    if (止まるか() || c.話し中) { c.再開 = function () { 次の行い(c); }; return; }
    var 手 = 流れ表[流れを選ぶ()], i = 0;
    Object.keys(取った).forEach(function (k) { if (取った[k] === c) delete 取った[k]; });
    (function 次() {
      if (i >= 手.length) { しぐさ(c, ''); c.座 = false; c.e.removeAttribute('data-座'); 待つ(c, 3 + Math.random() * 5, function () { 次の行い(c); }); return; }
      var s = 手[i++];
      if (s.行 != null) { var p = 行き先(c, s.行); Object.keys(取った).forEach(function (k) { if (取った[k] === c) delete 取った[k]; }); if (p.名) 取った[p.名] = c; しぐさ(c, ''); 歩く(c, p, 次); }
      else if (s.座る) { c.座 = true; c.e.setAttribute('data-座', ''); しぐさ(c, s.しぐさ); 待つ(c, s.秒, 次); }
      else { しぐさ(c, s.しぐさ); 待つ(c, s.秒, 次); }
    })();
  }

  // ---------------- さわると ひとこと（そのあいだは足を止める）
  var 吹の時計 = null, 話し手 = null;
  function 話す(c) {
    if (話し手 && 話し手 !== c) 話しおわり(話し手);
    その場で止める(c); c.話し中 = true; 話し手 = c;
    var 言 = c.言, n = (c.前の言 == null ? Math.floor(Math.random() * 言.length) : (c.前の言 + 1 + Math.floor(Math.random() * (言.length - 1))) % 言.length);
    c.前の言 = n;
    吹.textContent = ''; var b = 作る('b', '', 吹); b.textContent = c.名; 吹.appendChild(document.createTextNode(言[n])); 吹.hidden = false;
    var r = c.体.getBoundingClientRect(), w = 吹.offsetWidth || 200, h = 吹.offsetHeight || 48, vw = 配置.vw;
    吹.style.left = Math.round(Math.max(8, Math.min(vw - w - 8, (r.left + r.right) / 2 - w / 2))) + 'px';
    吹.style.top = Math.round(Math.max(8, r.top - h - 6)) + 'px';
    clearTimeout(吹の時計); 吹の時計 = setTimeout(function () { 話しおわり(c); }, 3800);
  }
  function 話しおわり(c) {
    c.話し中 = false; if (話し手 === c) { 話し手 = null; 吹.hidden = true; clearTimeout(吹の時計); }
    if (c.再開 || !c.時計) { c.再開 = null; 待つ(c, 1.2, function () { 次の行い(c); }); }
  }

  // ---------------- 始める・止める・また動く
  子表.forEach(function (c) { var p = 近い空き(c.x, c.y); c.x = p.x; c.y = p.y; 動かす(c, c.x, c.y, 0); 重なり(c, c.y); });
  function みんな動く() {
    止めの印(); if (止まるか()) return;
    子表.forEach(function (c) { if (c.話し中) return; var f = c.再開; c.再開 = null; if (f) f(); else if (!c.時計) 次の行い(c); });
  }
  function みんな止まる(今すぐ) {
    止めの印();
    // 軽くする: その場で立ち止まる（しぐさも消す）。隠れただけなら、いまの1区切りを歩き終えたら止まる（見えていない間は描かれないので重くない）
    if (今すぐ) 子表.forEach(function (c) { その場で止める(c); しぐさ(c, ''); c.座 = false; c.e.removeAttribute('data-座'); c.再開 = function () { 次の行い(c); }; });
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden) みんな止まる(false); else みんな動く(); });
  try {
    new MutationObserver(function () { if (軽いか()) みんな止まる(true); else みんな動く(); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ['data-軽く'] });
  } catch (e) { }
  止めの印();
  // はじめは少しずつずらして歩きだす（4人が同時に動かない）
  子表.forEach(function (c, n) { 待つ(c, 2 + n * 3.5 + Math.random() * 2, function () { 次の行い(c); }); });
});
