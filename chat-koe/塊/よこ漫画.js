// よこ漫画（版1）2026-12-27 セツナ（けんじ「漫画の編集できないのと、愛莉に絵が届いてないみたい」）
//  横書き・明るい色の地の4コマ（1080×2678）。12-27 に話す係が1枚絵で作って けんじが気に入った形を、部品のまま描く。形は 塊/場面の形.js の 四コマ と同じで、組: 'よこ' と書く
//   { 形: '四コマ', 組: 'よこ', 題, 添え: '右下の小さい字', コマ: [{ 地: 'みどり', 光: true, 言: [{ だれ, 言葉, 表情 }], 置, 吹, 足し }] ×4 }
//  ・言 = 絵に出るAI（1コマ2人まで。1人目が左、2人目が右）。うちの人間は 絵に出ず、足し の 吹形 '外の声'（クリーム色の四角。コマの外からの声）でしゃべる
//  ・置・吹・足し の数は ほかの4コマと同じ（コマの幅と高さを 1 とした まん中。大 = 頭のてっぺんからあごまで px）。だから 塊/漫画の編集.js で そのまま動かせる
//  ・絵は 絵/漫画/表情/カラー漫画/（5人×18表情。塊/正装の顔.js の 絵柄々）。字は BIZ UDGothic
//  ・よこ漫画.起こす(簡) … 書く人のための道。コマに せりふ: [{ だれ, 言葉, 表情, 大きく }] を 上から順に書くだけで、人と吹き出しの場所まで決めた場面を返す（画面が無くても動く）
(function (g0) {
  var 正 = g0.正装の顔; if (!正 && typeof require === 'function') 正 = require('./正装の顔.js'); var 画 = g0.コマの絵; if (!画 && typeof require === 'function') 画 = require('./コマの絵.js');
  var 幅 = 1080, コマ高 = 600, 間 = 26, 余 = 40, 上 = 130, 高 = 上 + コマ高 * 4 + 間 * 3 + 70, W = 幅 - 余 * 2, 字の元 = 50, 字体 = '"BIZ UDGothic","Zen Maru Gothic","Noto Sans JP",sans-serif', 主 = 'うちの人間';
  var 地々 = { みどり: ['#DDF3EA', '#C4E9D9'], みかん: ['#FFE9C9', '#FFDDA8'], むらさき: ['#E6E4F2', '#D3CFEA'], もも: ['#FFD9DF', '#FFC4CF'], そら: ['#DCEBFA', '#C2DCF6'], しろ: ['#FFFFFF', '#ECEBF0'] }, 地の順 = ['みどり', 'そら', 'むらさき', 'もも'];
  function 字幅(t) { return Array.from(String(t)).reduce(function (n, c) { return n + (/[\x20-\x7e\uff61-\uff9f]/.test(c) ? 0.5 : 1); }, 0); }
  function 行々(t) { return String(t == null ? '' : t).split('\n'); }
  function 測る(t, 大) { var L = 行々(t), 行高 = 大 * 0.88 + 14; return { 横: true, 行: L, 大: 大, 行高: 行高, w: Math.max.apply(null, L.map(字幅)) * 大 + 68, h: (L.length - 1) * 行高 + 大 * 0.94 + 56 }; }
  function 丸め(v) { return Math.round(v * 1000) / 1000; }
  // 絵を 左上 x, y・大きさ s の四角に貼った時の、顔の場所（置）。端で切れている絵も、コマのふちに ぴったり付く
  function 置に(だれ, 表情, x, y, s, 裏) { var a = 正.顔の所(だれ, 表情, 'カラー漫画'); if (!a) return { x: 丸め((x + s / 2) / W), y: 丸め((y + s * 0.4) / コマ高), 大: Math.round(s * 0.5) }; var k = s / a.辺; return Object.assign({ x: 丸め((x + (裏 ? s - a.頭[0] * k : a.頭[0] * k)) / W), y: 丸め((y + (a.頭[1] + a.丈 * 0.755) * k) / コマ高), 大: Math.round(a.丈 * k) }, 裏 ? { 裏: true } : {}); }
  // 絵の右の端で 体や髪がすぱっと切れている絵。1人で左に立つ時は、裏返して 切れ目をコマのふちに付ける
  var 右切れ = { 愛莉: ['いーっ', 'ウインク', '悪だくみ', '鼻で笑う'], 奈央: ['あっかんべー', 'いーっ', 'おこる', 'こまる', 'にやり', 'ねむい', 'わらう', 'ウインク', 'ジト目', '悪だくみ', '高笑い', '鼻で笑う'], ミスト: ['おこる', '高笑い'], ヒナタ: ['おどろく', 'こまる', 'てれる', 'なく', 'にこ', 'ねむい', 'わらう'] }, 左切れ = { 愛莉: ['おどろく', 'きょとん', 'にこ'], ヒナタ: ['かんがえる', 'ジト目', '悪だくみ'] };
  function 切れか(表, r) { var h = 正.一枚の名 ? 正.一枚の名(r.だれ, r.表情 || 'ふつう', 'カラー漫画') : r.表情; return (表[r.だれ] || []).indexOf(h) >= 0; }
  function 人の場所(言, i, 寄) { return 言.length > 1 ? [置に(言[0].だれ, 言[0].表情, -50, 110, 500), 置に(言[1].だれ, 言[1].表情, 400, 0, 600)] : [(寄 ? 寄 === '右' : i % 2 === 1) ? 置に(言[0].だれ, 言[0].表情, 400, 0, 600, 切れか(左切れ, 言[0])) : 置に(言[0].だれ, 言[0].表情, 0, 0, 600, 切れか(右切れ, 言[0]))]; }
  // 吹き出しの場所。品 = [{ 言葉, 大, 人: 番号 か null（外の声） }]（上から読む順）→ [{ x, y, 倍 }]
  function 吹の場所(品, 言, i, 寄) {
    var 右人 = 言.length < 2 && (寄 ? 寄 === '右' : i % 2 === 1), 二 = 言.length > 1, 左 = 右人 ? 24 : 526, 広 = 二 ? 520 : 450;
    var 箱 = 品.map(function (q) { var 長 = Math.max.apply(null, 行々(q.言葉).map(字幅)) || 1, 大 = Math.min(q.大 || 46, Math.floor((広 - 68) / 長)); 大 = Math.max(32, 大); return 測る(q.言葉, 大); });
    var 所 = function (b, x, y) { x = Math.max(12, Math.min(W - b.w - 12, x)); y = Math.max(12, Math.min(コマ高 - b.h - 12, y)); return Object.assign({ x: 丸め((x + b.w / 2) / W), y: 丸め((y + b.h / 2) / コマ高) }, b.大 === 字の元 ? {} : { 倍: Math.round(b.大 / 字の元 * 100) / 100 }); };
    if (二) { var 下 = コマ高 - 12, 左下 = コマ高 - 12, 左上 = 20; return 品.map(function (q, n) { var b = 箱[n]; if (q.人 === 0) { var r = 所(b, 30, 左上); 左上 += b.h + 14; return r; } if (q.人 === 1) { 下 -= b.h; var s = 所(b, W - b.w - 20, 下); 下 -= 12; return s; } 左下 -= b.h; return 所(b, 20, 左下); }); }
    var 計 = 箱.reduce(function (a, b) { return a + b.h; }, 0), 空 = Math.max(10, Math.min(150, (コマ高 - 84 - 計) / Math.max(1, 箱.length - 1))), y = 箱.length > 1 ? 44 : 64;
    return 品.map(function (q, n) { var b = 箱[n], x = 右人 ? 左 + (n % 2 ? 10 : 0) : q.人 == null ? W - b.w - 26 : Math.min(左 + (n % 2 ? 0 : 20), W - b.w - 26), r = 所(b, x, y); y += b.h + 空; return r; });
  }
  function 起こす(簡) {
    var b = { 形: '四コマ', 組: 'よこ', 題: 簡.題, 種: 簡.種 }; ['一言', '作り話', '添え', '場'].forEach(function (n) { if (簡[n]) b[n] = 簡[n]; });
    b.コマ = (簡.コマ || []).map(function (k, i) {
      if (!Array.isArray(k.せりふ)) return k; var 言 = [], 足 = [], 品 = [], 番 = function (r) { for (var n = 0; n < 言.length; n++) if (言[n].だれ === r.だれ) return n; if (言.length > 1) throw new Error((i + 1) + 'コマ目: 1コマに出せるAIは2人まで'); 言.push({ だれ: r.だれ, 言葉: '', 表情: r.表情 || 'にこ' }); return 言.length - 1; };
      (k.出る || []).forEach(番); k.せりふ.forEach(function (r) { var 大 = r.大きく ? 84 : 46; if (r.だれ === 主) { 足.push({ 言葉: r.言葉, 吹形: '外の声' }); 品.push({ 言葉: r.言葉, 大: 大, 人: null, 足: 足.length - 1 }); return; } var n = 番(r); if (!言[n].言葉) { 言[n].言葉 = r.言葉; if (r.表情) 言[n].表情 = r.表情; 品.push({ 言葉: r.言葉, 大: 大, 人: n, 言: n }); } else { 足.push({ 言葉: r.言葉, 吹形: 'ふつう', 先: n }); 品.push({ 言葉: r.言葉, 大: 大, 人: n, 足: 足.length - 1 }); } });
      if (!言.length) throw new Error((i + 1) + 'コマ目: 絵に出るAIがいない（だまっている子は 出る: [{ だれ, 表情 }]）'); if (足.length > 4) throw new Error((i + 1) + 'コマ目: せりふが多すぎる');
      var o = { 絵: k.絵 || '', 地: 地々[k.地] ? k.地 : 地の順[i % 4], 言: 言, 置: 人の場所(言, i, k.寄), 吹: 言.map(function () { return null; }) }, 所 = 吹の場所(品, 言, i, k.寄); if (k.光 || (k.光 == null && i === 3)) o.光 = true;
      品.forEach(function (q, n) { if (q.言 != null) o.吹[q.言] = 所[n]; else Object.assign(足[q.足], 所[n]); }); if (足.length) o.足し = 足; while (o.置.length < 2) o.置.push(null); while (o.吹.length < 2) o.吹.push(null); if (k.札) o.札 = k.札; return o; });
    return b;
  }
  // ---------- 描く。具 = 塊/四コマ.js の部品（吹き出し・札・漫画の顔）
  function 角丸(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function 字を(g, b, x, y) { g.font = '700 ' + b.大 + 'px ' + 字体; g.fillStyle = '#222'; g.textAlign = 'left'; g.textBaseline = 'middle'; b.行.forEach(function (t, i) { g.fillText(t, x + 34, y + 28 + b.大 * 0.48 + i * b.行高); }); }
  // 先 = [x, y]（しっぽの先。無ければ しっぽなし）。黒いふちの形を描いてから、内がわを塗る
  function 箱を(g, b, x, y, 先, 地, 丸) {
    var 三 = function (k) { var mx = x + b.w / 2, my = y + b.h / 2; g.beginPath(); var 横外 = Math.max(x - 先[0], 先[0] - x - b.w), 縦外 = Math.max(y - 先[1], 先[1] - y - b.h); if (横外 >= 縦外) { var 左 = 先[0] < mx, ex = 左 ? x + 12 : x + b.w - 12; my = Math.max(y + 30, Math.min(y + b.h - 30, 先[1])) * 0.6 + my * 0.4; g.moveTo(ex, my - 20 + k); g.lineTo(ex, my + 20 - k); g.lineTo(先[0] + (左 ? 1 : -1) * k * 3, 先[1]); } else { var 上か = 先[1] < my, ey = 上か ? y + 12 : y + b.h - 12, tx = Math.max(x + 44, Math.min(x + b.w - 44, 先[0])); g.moveTo(tx - 20 + k, ey); g.lineTo(tx + 20 - k, ey); g.lineTo(先[0], 先[1] + (上か ? 1 : -1) * k * 3); } g.closePath(); g.fill(); };
    g.save(); g.fillStyle = '#000'; if (先) 三(0); 角丸(g, x, y, b.w, b.h, 丸); g.fill(); g.fillStyle = 地; 角丸(g, x + 5, y + 5, b.w - 10, b.h - 10, Math.max(2, 丸 - 5)); g.fill(); if (先) 三(5); 字を(g, b, x, y); g.restore();
  }
  // しっぽの先: 顔の手前で止める（顔にかからない）。人が吹き出しの後ろにいる時は なし
  function 先は(b, x, y, 人) { var mx = x + b.w / 2, my = y + b.h / 2, dx = 人.px - mx, dy = 人.py - my, 遠 = Math.hypot(dx, dy) || 1, 出 = 1 / Math.max(Math.abs(dx) / (b.w / 2), Math.abs(dy) / (b.h / 2), 0.001), 残 = 遠 * (1 - 出) - 人.大 * 0.5, 長 = Math.max(30, Math.min(165, 残)); if (出 >= 1 || 残 < -人.大 * 0.32) return null; return [mx + dx * 出 + dx / 遠 * 長, my + dy * 出 + dy / 遠 * 長]; }
  function 描く(c, 本, 具) {
    c.width = 幅; c.height = 高; var g = c.getContext('2d'), 記 = []; g.fillStyle = '#fff'; g.fillRect(0, 0, 幅, 高); g.lineJoin = 'round';
    var s = Math.min(72, Math.floor((W - 20) / Math.max(1, 字幅(本.題)))); g.font = '700 ' + s + 'px ' + 字体; g.fillStyle = '#222'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(本.題, 幅 / 2, 上 / 2 + 4); 記.push({ 種: '題', x: 余, y: 12, w: W, h: 上 - 26 });
    本.コマ.forEach(function (k, i) {
      var x0 = 余, y0 = 上 + i * (コマ高 + 間), 色 = 地々[k.地] || 地々[地の順[i % 4]], 言 = k.言.slice(0, 2), 自置 = 人の場所(言, i), 置 = 言.map(function (r, j) { return k.置 && k.置[j] || 自置[j]; }), 人々 = []; g.save(); g.beginPath(); g.rect(x0, y0, W, コマ高); g.clip(); g.fillStyle = 色[0]; g.fillRect(x0, y0, W, コマ高);
      if (k.光) { var 芯 = 置[0], cx = x0 + (言.length > 1 ? 0.45 : 芯.x) * W, cy = y0 + (言.length > 1 ? 0.5 : 0.44) * コマ高; g.fillStyle = 色[1]; for (var a = 0; a < 360; a += 5) { var p = a * Math.PI / 180, q = (a + 1.8) * Math.PI / 180; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + 2000 * Math.cos(p), cy + 2000 * Math.sin(p)); g.lineTo(cx + 2000 * Math.cos(q), cy + 2000 * Math.sin(q)); g.fill(); } }
      記.push({ 種: 'コマ', コマ: i, x: x0, y: y0, w: W, h: コマ高, 構図: 'よこ', 地: 地々[k.地] ? k.地 : 地の順[i % 4], 光: !!k.光 });
      言.forEach(function (r, j) { var o = 置[j], px = x0 + W * o.x, py = y0 + コマ高 * o.y, 隠 = 画.隠す(k, o.x); if (隠) { px = x0 + W * ((k.画[0] || {}).範囲 === '全体' ? 0.5 : o.x < 0.5 ? 0.25 : 0.75); py = y0 + コマ高 * 0.42; } 画.回して(g, px, py, 隠 ? 0 : o.傾, function () { if (!隠 && !正.一枚を置く(g, r.だれ, r.表情, px, py, o.大, !!o.裏, 7)) { if (正.人[r.だれ]) throw 正.足りないよ([正.絵の呼び名(r.だれ, r.表情, 'カラー漫画')]); 具.顔.描く(g, r.だれ, r.表情, px, py - o.大 * 0.155, o.大 * 0.38, { 向: 1, 印: false }); } }); var 人 = { 種: '人', コマ: i, 何: j, だれ: r.だれ, x: o.x, y: o.y, 大: o.大, 裏: !!o.裏, px: px, py: py }; if (隠) 人.隠 = true; 人々.push(人); 記.push(人); }); 画.描く(g, k, i, x0, y0, W, コマ高, '#000', 5, 記);
      var 品 = 言.map(function (r, j) { return r.言葉 ? { 種: '吹', 何: j, 言葉: r.言葉, 人: j, 吹形: r.吹形, 所: k.吹 && k.吹[j] } : null; }).filter(Boolean), 無 = 品.filter(function (q) { return !q.所; }); if (無.length) { var 自 = 吹の場所(品, 言, i); 品.forEach(function (q, n) { if (!q.所) q.所 = 自[n]; }); }
      (k.足し || []).forEach(function (r, j) { 品.push({ 種: '足', 何: j, 言葉: r.言葉 || '…', 人: r.先 == null ? null : r.先, 吹形: r.吹形, 所: r }); });
      品.forEach(function (q) { // しっぽの先は 顔のまん中へ向ける
        var b = 測る(q.言葉, Math.round(字の元 * (q.所.倍 || 1))), x = Math.max(x0 + 8, Math.min(x0 + W - b.w - 8, x0 + W * q.所.x - b.w / 2)), y = Math.max(y0 + 8, Math.min(y0 + コマ高 - b.h - 8, y0 + コマ高 * q.所.y - b.h / 2)), 人 = q.人 != null && 人々[q.人], f = q.吹形 || 'ふつう', 決 = 具.尾の無い形(f) ? null : 具.尾の先(q.所.尾, b, x, y, 人, { x: x0, y: y0, w: W, h: コマ高 }), 手 = 決 !== undefined, 先 = 手 ? 決 : 人 && !具.尾の無い形(f) && f !== '四角' ? 先は(b, x, y, 人) : null; 記.push({ 種: q.種, コマ: i, 何: q.何, x: x, y: y, w: b.w, h: b.h, 倍: q.所.倍 || 1, 尾先: 先 ? { x: 先[0], y: 先[1] } : null }); var 傾 = q.所.傾, 中x = x + b.w / 2, 中y = y + b.h / 2; if (傾 && 先) 先 = 画.逆へ(中x, 中y, 傾, 先[0], 先[1]); 画.回して(g, 中x, 中y, 傾, function () { // 回しても しっぽの先は 同じ所を指す
        if (f === '外の声') { var 右 = x + b.w / 2 > x0 + W / 2; return 箱を(g, b, x, y, 画.逆へ(中x, 中y, 傾, 右 ? x0 + W - 13 : x0 + 13, y + b.h / 2 + 6), '#FFF6D6', 10); } // 声は、近い方のコマのふちから
        if (f === 'ふつう') return 箱を(g, b, x, y, 先, '#fff', 34); if (f === '四角') return 箱を(g, b, x, y, 先, '#fff', 6);
        b.書く = function (g2, x2, y2) { 字を(g2, b, x2, y2); }; 具.吹き出し(g, b, x, y, 先 && 先[0], 先 ? 先[1] : 0, '', f, 手); });
      });
      if (k.札) 具.札(g, x0 + 13, y0 + コマ高 - 13, k.札); g.restore(); g.lineWidth = 6; g.lineJoin = 'miter'; g.strokeStyle = '#000'; g.strokeRect(x0, y0, W, コマ高); g.lineJoin = 'round';
    });
    if (本.添え) { g.font = '400 28px ' + 字体; g.fillStyle = '#555'; g.textAlign = 'right'; g.textBaseline = 'middle'; g.fillText(本.添え, 幅 - 余, 高 - 36); }
    c.構図 = []; c.記 = 記; return Promise.resolve(c);
  }
  g0.よこ漫画 = { 描く: 描く, 起こす: 起こす, 置に: 置に, 地々: 地々, 地の順: 地の順, 測る: 測る, 字の元: 字の元, 高: 高 }; if (typeof module === 'object' && module && module.exports) module.exports = g0.よこ漫画;
})(typeof globalThis !== 'undefined' ? globalThis : window);
