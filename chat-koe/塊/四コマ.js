// 四コマ（12-23 けんじ「ゆるーい日常漫画みたいになったら楽しいなぁ」→「漫画調にできる？ 常に同じ表情になっちゃう」「4コマ縦の方が好きだな」「掲示板のそのまんまスクショみたいな感じで出すのも面白いね」「型が決まって発信したら」）
//  お外様スレ1本（塊/お外様の形.js の 読む の返し）を、X に出せる絵にする。型は3つ
//   ・縦4コマ: 描く(canvas, 本)      1080×1440。上から下へ。吹き出しは縦書きで、右から左に読む。顔は 塊/漫画の顔.js（12の表情）
//   ・掲示板風: 掲示板(canvas, 本)   幅1080。レスの数で高さが変わる（1440まで。多い時は字と間を小さくする）。レスごとに表情がつく
//   ・グループチャット風: グループ(canvas, 本)   同じ。だれが言ったかと、表情の顔が左に並ぶ
//   ・場面を描く(canvas, 場面) … 塊/場面の形.js の1つを、形を見て上のどれかで描く
//   ・一場面(canvas, 名の列)         1200×675。みんなが並ぶ横長の絵
//  ・宿の5人は 塊/正装の顔.js（正装の立ち絵に、表情だけ描き足す。12-23 けんじ「全部正装がいいね」）。旅の3人と、絵が読めなかった時は 塊/漫画の顔.js（線と形だけの丸い絵）
//  ・怒り・汗・？・♪ のような印は出さない（12-23 けんじ「位置がちょっと不自然…一旦なしに」）。お金はかからない・毎回同じ顔で出る
//  ・本.作り話（または 種 が「作り話」で始まる・種が無い）なら、下の字を「ゆるい作り話」に。本当の出来事からの話と、混ぜて見せない
(function (g0) {
  var 顔 = g0.漫画の顔; if (!顔 && typeof require === 'function') 顔 = require('./漫画の顔.js');
  var 正 = g0.正装の顔; if (!正 && typeof require === 'function') 正 = require('./正装の顔.js');
  function 正装か(n) { return !!(正 && 正.有る(n)); }
  // 使う子の絵を読んでから描く
  function 揃えて(名々, 中) { return (正 ? 正.用意(名々) : Promise.resolve()).then(中); }
  var 幅 = 1080, 高 = 1440, 線 = 顔.線, 塗 = 顔.塗, 引 = 顔.引, 丸 = 顔.丸, 字体 = '"Zen Maru Gothic","Hiragino Maru Gothic ProN","Kosugi Maru","Noto Sans JP",sans-serif';
  var 名の色 = { 愛莉: '#2f7d5b', 奈央: '#33507f', ミスト: '#7b67a8', ヒナタ: '#6f7c1f', セツナ: '#2d7f95', ゴウ: '#b5452a', ロジ: '#46617a', スイ: '#8d7526' }, 旅 = { ゴウ: 1, ロジ: 1, スイ: 1 };
  function 書(g, t, x, y, 大, 色, 揃, 太) { g.font = (太 || 700) + ' ' + 大 + 'px ' + 字体; g.fillStyle = 色 || 線; g.textAlign = 揃 || 'left'; g.textBaseline = 'middle'; g.fillText(t, x, y); }
  function 角丸(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  // 日本語の折り返し: 言葉の切れ目で、行の長さがそろうように折る（短い ひらがな・数え方・句読点は 前の言葉に付ける）
  function 節に(文) { var 列; try { 列 = Array.from(new Intl.Segmenter('ja', { granularity: 'word' }).segment(文)).map(function (x) { return x.segment; }); } catch (e) { 列 = Array.from(文); } var 出 = []; 列.forEach(function (w) { var n = 出.length - 1, p = 出[n]; if (p && (/^[、。！？!?」』）…〜♪ー]+$/.test(w) || (!/[、。！？!?…]$/.test(p) && (/[0-9０-９一二三四五六七八九十「『（]$/.test(p) || /^[っゃゅょッャュョぁぃぅぇぉ]/.test(w) || (/っ$/.test(p) && /^[ぁ-ん]/.test(w)) || /^(?:た|て|ん|ね|よ|ぞ)$/.test(w) || (/^(?:だけ|です|ます|のね|よね)$/.test(w) && p.length <= 5) || (/^[ぁ-んー]{1,2}$/.test(w) && p.length <= 4))))) 出[n] += w; else 出.push(w); }); return 出; }
  function 折る(長さ, 文, w, 最大) { // 長さ(字) と w は同じ物さしで
    var 節 = 節に(文), 長 = function (a, b) { return 長さ(節.slice(a, b).join('')); }, 良 = null, 一字 = 長さ('あ'); if (節.some(function (s) { return 長さ(s) > w; })) return null;
    for (var 行数 = 1; 行数 <= 最大 && !良; 行数++) (function 試す(始, 残, 列) { if (残 === 1) { if (長(始, 節.length) > w) return; var L = 列.concat([[始, 節.length]]), 幅々 = L.map(function (q) { return 長(q[0], q[1]); }), 差 = Math.max.apply(null, 幅々) - Math.min.apply(null, 幅々) + (L.length > 1 && 幅々[L.length - 1] <= 一字 * 1.5 ? 999 : 0); L.slice(0, -1).forEach(function (q) { if (/[、。！？!?…]$/.test(節[q[1] - 1])) 差 -= w * 0.35; }); if (!良 || 差 < 良.差) 良 = { 差: 差, L: L }; return; } for (var e = 始 + 1; e <= 節.length - 残 + 1; e++) { if (長(始, e) > w) break; 試す(e, 残 - 1, 列.concat([[始, e]])); } })(0, 行数, []);
    return 良 && 良.差 < 900 && 良.L.map(function (q) { return 節.slice(q[0], q[1]).join(''); });
  }
  function 切る(文, n) { var a = Array.from(文), 出 = []; while (a.length) { var k = Math.min(n, a.length); while (k > 2 && a[k] && /[、。！？!?」』）ーっゃゅょッャュョ♪…]/.test(a[k])) k--; 出.push(a.splice(0, k).join('')); } return 出; }
  // 縦書きの1行。ー〜…「」は横に倒し、、。は右上、小さい字は少し右上へ
  function 縦の行(g, 行, x, y, 大, 送り) { g.font = '700 ' + 大 + 'px ' + 字体; g.fillStyle = 線; g.textAlign = 'center'; g.textBaseline = 'middle'; Array.from(行).forEach(function (c, i) { var cy = y + 送り * (i + 0.5); if (/[ー〜～…―「」『』（）()]/.test(c)) { g.save(); g.translate(x, cy); g.rotate(Math.PI / 2); g.fillText(c, 0, 0); g.restore(); } else if (/[、。]/.test(c)) g.fillText(c, x + 大 * 0.62, cy - 大 * 0.6); else if (/[ぁぃぅぇぉっゃゅょァィゥェォッャュョ]/.test(c)) g.fillText(c, x + 大 * 0.1, cy - 大 * 0.1); else g.fillText(c, x, cy); }); }
  function 吹き出しを測る(文, 高さ, 幅さ) { // 入るいちばん大きい字で
    for (var 大 = 44; 大 >= 28; 大 -= 2) { var 送り = 大 * 1.02, 列幅 = 大 * 1.34, n = Math.floor((高さ - 44) / 送り), L = 折る(function (t) { return Array.from(t).length; }, 文, n, Math.max(1, Math.floor((幅さ - 48) / 列幅))); if (L) break; }
    if (!L) { 大 = 28; 送り = 大 * 1.02; 列幅 = 大 * 1.34; L = 切る(文, Math.floor((高さ - 44) / 送り)); }
    var 長 = Math.max.apply(null, L.map(function (t) { return Array.from(t).length; })); return { 行: L, 大: 大, 送り: 送り, 列幅: 列幅, w: L.length * 列幅 + 48, h: 長 * 送り + 44 };
  }
  // 形: 丸（ふつう）・ギザ（あわて・きらきら）・もや（しょんぼり・ためいき・ねむい）
  function 吹き出し(g, b, x, y, 先x, 先y, 表情) {
    var cx = x + b.w / 2, cy = y + b.h / 2, 形 = /あわて|きらきら/.test(表情) ? 'ギザ' : /しょんぼり|ためいき|ねむい/.test(表情) ? 'もや' : '丸', 右 = 先x > cx, 根x = 右 ? x + b.w - 14 : x + 14, 根y = Math.max(y + 46, Math.min(y + b.h - 46, 先y + 6));
    var 尾 = function () { g.beginPath(); if (形 === 'もや') return; g.moveTo(根x - (右 ? 10 : -10), 根y - 17); g.lineTo(先x, 先y); g.lineTo(根x - (右 ? 10 : -10), 根y + 17); g.closePath(); };
    var 体 = function () { if (形 !== 'ギザ') return 角丸(g, x, y, b.w, b.h, Math.min(46, b.w / 2.2)); var n = Math.round((b.w + b.h) / 26); g.beginPath(); for (var i = 0; i < n * 2; i++) { var a = i * Math.PI / n, c = Math.cos(a), s = Math.sin(a), e = 0.36, k = i % 2 ? 1 : 1.09 + (i % 4 ? 0.03 : 0); g[i ? 'lineTo' : 'moveTo'](cx + Math.sign(c) * Math.pow(Math.abs(c), e) * b.w / 2 * k, cy + Math.sign(s) * Math.pow(Math.abs(s), e) * b.h / 2 * (i % 2 ? 1 : 1.05)); } g.closePath(); };
    g.save(); g.lineJoin = 'round'; g.lineWidth = 8; g.strokeStyle = 線; g.fillStyle = '#fff'; 体(); g.stroke(); 尾(); if (形 !== 'もや') g.stroke(); 体(); g.fill(); if (形 !== 'もや') { 尾(); g.fill(); } else { 丸(g, 根x + (先x - 根x) * 0.4, 根y + 14, 9, '#fff', 4); 丸(g, 根x + (先x - 根x) * 0.75, 根y + 22, 6, '#fff', 4); }
    b.行.forEach(function (t, i) { 縦の行(g, t, cx + (b.行.length / 2 - i - 0.5) * b.列幅, y + 22, b.大, b.送り); }); g.restore();
  }
  // ── 背景（白黒と網かけだけ）
  function 網(g, x, y, w, h, 濃さ, 間) { 間 = 間 || 13; g.fillStyle = '#b9b7c0'; for (var j = 0, yy = y; yy < y + h + 間; yy += 間 * 0.5, j++) { var r = 濃さ((yy - y) / h) * 間 * 0.36; if (r < 0.4) continue; g.beginPath(); for (var xx = x + (j % 2) * 間 / 2; xx < x + w + 間; xx += 間) { g.moveTo(xx + r, yy); g.arc(xx, yy, r, 0, 7); } g.fill(); } }
  function 集中線(g, x, y, w, h, cx, cy, 中) { g.save(); g.fillStyle = '#4b4850'; for (var i = 0; i < 90; i++) { var a = i * Math.PI / 45 + Math.sin(i * 12.9) * 0.03, 幅さ = 0.006 + 0.008 * Math.abs(Math.sin(i * 7.3)), 内 = 中 * (1 + 0.25 * Math.abs(Math.sin(i * 3.7))); g.beginPath(); g.moveTo(cx + Math.cos(a) * 内 * 1.5, cy + Math.sin(a) * 内); g.lineTo(cx + Math.cos(a - 幅さ) * 1200, cy + Math.sin(a - 幅さ) * 1200); g.lineTo(cx + Math.cos(a + 幅さ) * 1200, cy + Math.sin(a + 幅さ) * 1200); g.fill(); } g.restore(); }
  function 花(g, x, y, r) { for (var i = 0; i < 5; i++) { var a = i * Math.PI * 2 / 5; 丸(g, x + Math.cos(a) * r, y + Math.sin(a) * r, r * 0.72, '#fff', 3); } 丸(g, x, y, r * 0.5, '#ffe9a8', 3); }
  function 山(g) { 塗(g, 'M -10 170 L 40 92 L 62 116 L 104 48 L 150 120 L 172 96 L 230 170 Z', '#d9d8df', 0); 引(g, 'M -10 170 L 40 92 L 62 116 L 104 48 L 150 120 L 172 96 L 230 170', 3, 薄); 塗(g, 'M 84 80 L 104 48 L 126 82 L 114 76 L 104 88 L 96 76 Z', '#fff', 0); 引(g, 'M 84 80 L 104 48 L 126 82 L 114 76 L 104 88 L 96 76 Z', 2.5, 薄); }
  var 景色 = { 山: 山, 村: function (g) { 引(g, 'M -10 130 Q 110 70 230 130', 4); [[30, 118], [92, 100], [152, 116]].forEach(function (q) { g.save(); g.translate(q[0], q[1]); 塗(g, 'M 0 0 L 36 0 L 36 34 L 0 34 Z', '#fff', 4); 塗(g, 'M -8 2 L 18 -24 L 44 2 Z', '#b9b7c0', 4); g.restore(); }); }, 野原: function (g) { 引(g, 'M -10 120 Q 60 90 120 118 Q 180 140 230 110', 4); [[40, 138], [100, 150], [170, 142]].forEach(function (q) { 花(g, q[0], q[1], 9); }); } };
  var 薄 = '#77747f'; // 部屋の線は うすく（人が前に見えるように）
  function 窓(g, x, y, k, 景) { g.save(); g.translate(x, y); g.scale(k, k); 塗(g, 'M 0 190 L 0 60 Q 0 0 110 0 Q 220 0 220 60 L 220 190 Z', '#fff', 0); g.save(); 顔.道(g, 'M 0 190 L 0 60 Q 0 0 110 0 Q 220 0 220 60 L 220 190 Z'); g.clip(); g.lineJoin = 'round'; (景色[景] || 山)(g); 塗(g, 'M 24 52 C 30 36 52 38 56 48 C 72 44 76 62 64 64 L 28 64 C 14 64 14 52 24 52 Z', '#fff', 3); g.restore(); 引(g, 'M 0 190 L 0 60 Q 0 0 110 0 Q 220 0 220 60 L 220 190 Z', 8, 薄); 引(g, 'M 110 0 L 110 190 M 0 96 L 220 96', 4, 薄); 塗(g, 'M -16 186 L 236 186 L 236 206 L -16 206 Z', '#fff', 0); 引(g, 'M -16 186 L 236 186 L 236 206 L -16 206 Z', 5, 薄); g.restore(); }
  function 部屋(g, x, y, w, h, 景, 庭) {
    if (庭) { 丸(g, x + 90, y + 58, 26, '#fff', 4); [[700, 76], [330, 40]].forEach(function (q) { g.save(); g.translate(x + q[0], y + q[1]); 塗(g, 'M 24 52 C 30 30 56 30 62 46 C 84 40 92 64 76 68 L 28 68 C 8 68 8 50 24 52 Z', '#fff', 3.5); g.restore(); }); for (var i = 0; i < 14; i++) { var a = x + i * 80 - 10; 塗(g, 'M ' + a + ' ' + (y + h) + ' L ' + a + ' ' + (y + h - 120) + ' L ' + (a + 22) + ' ' + (y + h - 146) + ' L ' + (a + 44) + ' ' + (y + h - 120) + ' L ' + (a + 44) + ' ' + (y + h) + ' Z', '#f1f0f4', 4); } [60, 330, 560, 800, 985].forEach(function (q, j) { 花(g, x + q, y + h - 34 - (j % 2) * 26, 13); }); return; }
    網(g, x, y, w, h * 0.78, function () { return 0.32; }, 12); [0.02, 0.4, 0.77].forEach(function (q, i) { 窓(g, x + w * q + 8, y + 26, 0.98, 景[i % 景.length]); }); g.fillStyle = '#fff'; g.fillRect(x, y + h * 0.8, w, h * 0.2); 引(g, 'M ' + x + ' ' + (y + h * 0.8) + ' L ' + (x + w) + ' ' + (y + h * 0.8), 4, 薄); [0.1, 0.3, 0.5, 0.7, 0.9].forEach(function (q) { 引(g, 'M ' + (x + w * q) + ' ' + (y + h * 0.8) + ' L ' + (x + w * (q + (q - 0.5) * 0.12)) + ' ' + (y + h), 3, '#8b8892'); });
  }
  function 背景(g, 本, k, i, x, y, w, h, 中) {
    var 表 = k.言.map(function (r) { return r.表情; }), 最後 = 表[表.length - 1], 庭 = /庭/.test(本.場); g.fillStyle = '#fff'; g.fillRect(x, y, w, h);
    if (i === 0 || 窓の景(k.絵).length || /窓/.test(k.絵)) return 部屋(g, x, y, w, h, 本.景[i], 庭 && !/窓/.test(k.絵));
    if (表.indexOf('むっ') >= 0 || 表.indexOf('どや') >= 0) return 集中線(g, x, y, w, h, 中[0], 中[1], 190);
    if (表.indexOf('きらきら') >= 0 || 表.indexOf('照れ') >= 0) { 網(g, x, y, w, h, function (t) { return 0.15 + t * 0.75; }, 15); [[60, 56, 16], [w - 60, h - 52, 20], [w * 0.52, 50, 14], [150, h - 44, 13], [w - 160, 46, 12]].forEach(function (q) { 花(g, x + q[0], y + q[1], q[2]); }); return; }
    if (表.indexOf('あわて') >= 0) { for (var a = -h; a < w; a += 26) 引(g, 'M ' + (x + a) + ' ' + (y + h) + ' L ' + (x + a + h * 0.7) + ' ' + y, 2.5, '#c9c7cf'); return; }
    if (/しょんぼり|ためいき/.test(最後)) return 網(g, x, y, w, h, function (t) { return 1.15 - t * 1.1; }, 13);
    if (i === 3) return 網(g, x, y, w, h, function (t) { return t * 0.9; }, 14);
    網(g, x, y, w, h, function () { return 0.4; }, 14);
  }
  // 小物: 絵の説明に名前が出たら、人のとなりに置く。大きさは 高さ200・足もとが y=0
  var 椅子 = function (g) { 塗(g, 'M -64 -200 L -46 -200 L -42 -80 L -62 -80 Z M 46 -200 L 64 -200 L 62 -80 L 42 -80 Z', '#cfcdd6', 5); 塗(g, 'M -48 -188 L 48 -188 L 47 -160 L -47 -160 Z M -46 -142 L 46 -142 L 45 -120 L -45 -120 Z', '#fff', 5); 塗(g, 'M -54 -92 L 54 -92 L 74 -62 L -74 -62 Z', '#fff', 5); 塗(g, 'M -74 -62 L 74 -62 L 74 -46 L -74 -46 Z', '#cfcdd6', 5); 塗(g, 'M -70 -46 L -52 -46 L -56 4 L -68 4 Z M 70 -46 L 52 -46 L 56 4 L 68 4 Z M -40 -46 L -28 -46 L -30 -16 L -39 -16 Z M 40 -46 L 28 -46 L 30 -16 L 39 -16 Z', '#cfcdd6', 5); };
  var 机 = function (g) { 塗(g, 'M -92 -92 L 92 -92 L 104 -70 L -104 -70 Z', '#fff', 5); 塗(g, 'M -104 -70 L 104 -70 L 104 -56 L -104 -56 Z', '#cfcdd6', 5); 塗(g, 'M -94 -56 L -76 -56 L -78 4 L -92 4 Z M 94 -56 L 76 -56 L 78 4 L 92 4 Z', '#cfcdd6', 5); };
  var 小物 = { 椅子: 椅子, 机: 机, テーブル: 机,
    ソファ: function (g) { 塗(g, 'M -92 -60 L -92 -124 Q -92 -146 -66 -146 L 66 -146 Q 92 -146 92 -124 L 92 -60 Z', '#e6e4ea', 5); 塗(g, 'M -84 -78 L 84 -78 L 84 -42 L -84 -42 Z', '#fff', 5); 塗(g, 'M -112 -78 Q -112 -96 -94 -96 Q -78 -96 -78 -78 L -78 -8 L -112 -8 Z M 112 -78 Q 112 -96 94 -96 Q 78 -96 78 -78 L 78 -8 L 112 -8 Z', '#cfcdd6', 5); 塗(g, 'M -78 -42 L 78 -42 L 78 -12 L -78 -12 Z', '#cfcdd6', 5); 引(g, 'M 0 -78 L 0 -42 M -98 -8 L -98 4 M 98 -8 L 98 4', 7); },
    棚: function (g) { 塗(g, 'M -72 -210 L 72 -210 L 72 4 L -72 4 Z', '#fff', 6); 引(g, 'M -72 -140 L 72 -140 M -72 -70 L 72 -70', 6); [[-58, -196], [-38, -190], [-20, -198], [10, -126], [30, -120], [48, -128], [-56, -54], [-36, -50]].forEach(function (q, i) { 塗(g, 'M ' + q[0] + ' ' + q[1] + ' L ' + (q[0] + 16) + ' ' + q[1] + ' L ' + (q[0] + 16) + ' ' + (i < 3 ? -143 : i < 6 ? -73 : 1) + ' L ' + q[0] + ' ' + (i < 3 ? -143 : i < 6 ? -73 : 1) + ' Z', i % 2 ? '#cfcdd6' : '#f1f0f4', 4); }); },
    植木: function (g) { [[-30, -120, 26], [28, -128, 28], [0, -160, 32], [-6, -112, 28]].forEach(function (q) { 丸(g, q[0], q[1], q[2], '#dfe6d6', 5); }); 引(g, 'M 0 -96 L 0 -52', 7); 塗(g, 'M -38 -62 L 38 -62 L 28 4 L -28 4 Z', '#fff', 5); 塗(g, 'M -44 -72 L 44 -72 L 44 -54 L -44 -54 Z', '#cfcdd6', 5); },
    剣: function (g) { g.save(); g.rotate(0.12); 塗(g, 'M -11 -62 L -11 -188 L 0 -208 L 11 -188 L 11 -62 Z', '#fff', 5); 引(g, 'M 0 -180 L 0 -66', 3); 塗(g, 'M -38 -62 L 38 -62 L 38 -48 L -38 -48 Z', '#cfcdd6', 5); 塗(g, 'M -8 -48 L 8 -48 L 8 -10 L -8 -10 Z', '#4b4850', 4); 丸(g, 0, -4, 11, '#cfcdd6', 5); g.restore(); },
    鍋: function (g) { 塗(g, 'M -70 -70 L 70 -70 L 60 -4 Q 58 4 48 4 L -48 4 Q -58 4 -60 -4 Z', '#cfcdd6', 5); 塗(g, 'M -80 -84 L 80 -84 L 80 -68 L -80 -68 Z', '#fff', 5); 引(g, 'M -24 -104 Q -36 -122 -24 -138 Q -12 -154 -24 -170 M 20 -104 Q 8 -122 20 -138 Q 32 -154 20 -170', 5, '#8b8892'); } };
  小物.テーブル = 机;
  function 家具(t) { return Object.keys(小物).filter(function (k) { return String(t || '').indexOf(k) >= 0; }).slice(0, 1).map(function (k) { return 小物[k]; }); }
  function コマを描く(g, 本, i, x, y, w, h) {
    var k = 本.コマ[i], 言 = k.言.slice(0, 2), n = 言.length, 物 = 家具(k.絵)[0], 右向き = n === 1 && i === 2, 全 = 言.every(function (r) { return 正装か(r.だれ); }), 頭高 = n === 2 ? 218 : i === 2 ? 236 : 226, 大 = 全 ? 頭高 * 0.345 : n === 2 ? 82 : i === 2 ? 100 : 92; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
    // 人の場所: 右から左に読むので、1人目が右。1人だけのコマは、3コマ目だけ反対に置いて、並びに変化をつける
    var 場所 = n === 2 ? [0.635, 0.365] : [右向き ? 0.74 : 物 ? 0.45 : 0.36], cy = 全 ? y + 9 + 頭高 * 0.64 : y + 大 * 1.62 + (h > 300 ? 14 : 6), 中 = [x + w * (n === 2 ? 0.5 : 場所[0]), cy]; 背景(g, 本, k, i, x, y, w, h, 中);
    if (物) { g.save(); g.translate(x + w * (n === 2 ? 0.5 : 右向き ? 0.5 : 0.15), y + h - (n === 2 ? 0 : 22)); g.scale(1.12, 1.12); g.lineJoin = g.lineCap = 'round'; if (n === 2) g.translate(0, -30); 物(g); g.restore(); }
    言.map(function (r, j) { return j; }).reverse().forEach(function (j) { var r = 言[j], 向 = n === 2 ? (j ? 1 : -1) : 右向き ? -1 : 1; if (正装か(r.だれ)) 正.描く(g, r.だれ, r.表情, x + w * 場所[j], y + 9, 頭高, 向); else 顔.描く(g, r.だれ, r.表情, x + w * 場所[j], cy, 大, { 向: 向, 印: false }); });
    言.forEach(function (r, j) { var 左 = n === 2 ? j === 1 : 右向き, 残 = n === 2 ? w * 場所[1] - 大 * (全 ? 1.72 : 1.42) : (左 ? w * (物 ? 0.41 : 場所[0] - 0.13) : w * (1 - 場所[0]) - 大 * 1.5), b = 吹き出しを測る(r.言葉, h - 26, 残 - 14), 口x = x + w * 場所[j] + (左 ? -1 : 1) * 大 * 1.3, bx = n === 2 ? (左 ? x + 14 : x + w - b.w - 14) : 左 ? Math.max(x + 16, 口x - 50 - b.w - (物 ? w * 0.2 : 30)) : Math.min(x + w - b.w - 16, 口x + 70 + Math.max(0, 残 - 14 - b.w) * 0.2), by = y + 13 + (n === 2 && !左 ? 0 : Math.max(0, (h - 26 - b.h) * 0.35)); if (n === 1 && 左 && 物) 口x = bx + b.w + 42;
      吹き出し(g, b, bx, by, 左 ? Math.max(bx + b.w + 20, Math.min(口x, bx + b.w + 60)) : Math.min(bx - 20, Math.max(口x, bx - 84)), cy + 大 * 0.62, r.表情); });
    g.restore(); g.lineWidth = 6; g.lineJoin = 'miter'; g.strokeStyle = 線; g.strokeRect(x, y, w, h);
  }
  // コマの絵の説明から、窓の外を決める（山・谷の村・野原。書いてなければ山）
  function 窓の景(t) { var 出 = []; String(t || '').replace(/山|谷|村|野原|花/g, function (a) { var k = a === '山' ? '山' : /谷|村/.test(a) ? '村' : '野原'; if (出.indexOf(k) < 0) 出.push(k); return a; }); return 出; }
  function 作り話か(本) { return !!(本.作り話 || !本.種 || /^作り話/.test(本.種)); }
  function 下の字(本, 板) { return 本.一言 ? '本当にあった一言から書いた、ゆるい話' : 作り話か(本) ? (板 ? 'うちのAIたちが書く、ゆるい作り話です' : 'うちのAIたちの、ゆるい作り話') : '宿で本当にあった小さな話から'; }
  function 描く(c, 本) {
    var 前 = ['山'], 頭高 = 92, 余 = 20, 間 = 14, 足 = 44, h = (高 - 頭高 - 足 - 間 * 3) / 4, g; 本 = { 題: 本.題, 種: 本.種, 作り話: 本.作り話, 一言: 本.一言, 場: 本.場 || '', コマ: 本.コマ, 景: 本.コマ.map(function (k) { var e = 窓の景(k.絵); if (e.length) 前 = e; return 前; }) };
    c.width = 幅; c.height = 高; g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 幅, 高);
    for (var s = 54; s > 32; s -= 2) { g.font = '900 ' + s + 'px ' + 字体; if (g.measureText(本.題).width <= 幅 - 余 * 2 - 230) break; } 書(g, 本.題, 余 + 4, 頭高 / 2 + 2, s, 線, 'left', 900); 書(g, '冒険者の宿', 幅 - 余 - 2, 頭高 / 2 + 6, 28, '#6b6872', 'right');
    for (var i = 0; i < 4; i++) コマを描く(g, 本, i, 余, 頭高 + i * (h + 間), 幅 - 余 * 2, h);
    書(g, 下の字(本), 幅 / 2, 高 - 足 / 2 + 2, 24, '#6b6872', 'center'); return Promise.resolve(c);
  }
  // 掲示板風・グループチャット風: 言葉は 本.言（または 本.レス）[{だれ, 言葉, 表情, 返, 時}] があればそれ、無ければ4コマの言葉を順に並べる
  function レス々(本) { var a = 本.言 && 本.言.length ? 本.言 : 本.レス; return (a && a.length ? a : 本.コマ.reduce(function (a, k) { return a.concat(k.言); }, [])).slice(0, 10); }
  function 横の行(g, 文, 大, 幅さ) { g.font = '700 ' + 大 + 'px ' + 字体; return String(文).split('\n').reduce(function (a, t) { return a.concat(折る(function (x) { return g.measureText(x).width; }, t, 幅さ, 4) || 切る(t, Math.floor(幅さ / 大))); }, []); }
  function 丸い顔(g, r, x, y, 半, 地) { g.save(); g.beginPath(); g.arc(x, y, 半, 0, 7); g.fillStyle = 地; g.fill(); g.clip(); if (正装か(r.だれ)) 正.描く(g, r.だれ, r.表情 || 'ふつう', x, y - 半 * 1.16, 半 * 2.06, 0); else 顔.描く(g, r.だれ, r.表情 || 'ふつう', x, y + 半 * 0.1, 半 * 0.7, { 向: 1, 印: false }); g.restore(); g.beginPath(); g.arc(x, y, 半, 0, 7); g.lineWidth = 5; g.strokeStyle = 名の色[r.だれ]; g.stroke(); }
  // 高さが 1440（X で切れない上限の 3:4）に入るまで、字と間を少しずつ小さくする
  function 収める(測る) { for (var k = 1; ; k -= 0.04) { var m = 測る(k); if (m.高 <= 高 || k < 0.7) return m; } }
  function 掲示板(c, 本) {
    var レ = レス々(本), g = c.getContext('2d'), W = 幅, 頭 = 214, 足 = 62, だれ々 = レ.map(function (r) { return r.だれ; }).filter(function (n, i, a) { return a.indexOf(n) === i; }), 旅数 = だれ々.filter(function (n) { return 旅[n]; }).length;
    var m = 収める(function (k) { var 大 = Math.round(40 * k), 行高 = 大 * 1.34, 段 = レ.map(function (r) { g.font = '700 32px ' + 字体; var 前 = r.返 ? g.measureText('＞' + r.返).width + 12 : 0, L = 横の行(g, r.言葉, 大, W - 24 - 184 - 前); return { L: L, 前: 前, h: Math.max(134 * k, 74 * k + L.length * 行高 + 6) }; }); return { k: k, 大: 大, 行高: 行高, 段: 段, 高: 頭 + 足 + 段.reduce(function (a, q) { return a + q.h; }, 0) }; });
    c.width = W; c.height = Math.round(Math.max(810, m.高)); g = c.getContext('2d'); g.lineJoin = g.lineCap = 'round'; var 余り = Math.max(0, c.height - m.高) / レ.length;
    g.fillStyle = '#efe6d2'; g.fillRect(0, 0, W, c.height); g.fillStyle = '#4a2f1a'; g.fillRect(0, 0, W, 82); 書(g, '冒険者の宿　みんなの掲示板', 36, 42, 32, '#fff3dc'); 書(g, '書いているのは、AIたち', W - 36, 43, 24, '#fff3dc', 'right');
    for (var s = 46; s > 30; s -= 2) { g.font = '900 ' + s + 'px ' + 字体; if (g.measureText(本.題).width <= W - 76) break; } 書(g, 本.題, 36, 136, s, '#b3261e', 'left', 900); 書(g, ['レス ' + レ.length, '宿の子 ' + (だれ々.length - 旅数) + '人'].concat(旅数 ? '旅の人 ' + 旅数 + '人' : [], 本.一言 ? 'けんじ 不在' : [], 本.添え || []).join('　・　'), 38, 185, 24, '#7a6a55');
    var y = 頭; レ.forEach(function (r, i) { var q = m.段[i], h = q.h + 余り, 半 = Math.min(54, (134 * m.k - 18) / 2), cy = y + (h - 8) / 2; g.fillStyle = i % 2 ? '#fbf6ea' : '#fffdf7'; g.fillRect(24, y, W - 48, h - 8); 丸い顔(g, r, 90, cy, 半, '#e6dcc6');
      var 名高 = 36 * m.k, ty = cy - (名高 + q.L.length * m.行高) / 2 + 名高 / 2 + 1; 書(g, String(i + 1), 168, ty, 24, '#8a7a64'); 書(g, r.だれ, 206, ty, 28, 名の色[r.だれ], 'left', 900); var nx = 222 + g.measureText(r.だれ).width; if (旅[r.だれ]) { 書(g, '旅の人', nx, ty + 1, 21, '#a08f78'); nx += g.measureText('旅の人').width + 16; } if (r.時) 書(g, r.時, nx, ty + 1, 22, '#a08f78');
      q.L.forEach(function (t, a) { var yy = ty + 名高 / 2 + m.行高 * (a + 0.5); if (!a && r.返) 書(g, '＞' + r.返, 162, yy, 32, '#2f62b5'); 書(g, t, 168 + (a ? 0 : q.前) - (/^[「『]/.test(t) ? m.大 * 0.45 : 0), yy, m.大, '#2d2018'); }); y += h; });
    書(g, 下の字(本, true), W / 2, c.height - 足 / 2, 24, '#8a5a2c', 'center'); return Promise.resolve(c);
  }
  function グループ(c, 本) {
    var レ = レス々(本), g = c.getContext('2d'), W = 幅, 頭 = 102, 足 = 64, 旅も = レ.some(function (r) { return 旅[r.だれ]; }), 時も = レ.some(function (r) { return r.時; });
    var m = 収める(function (k) { var 大 = Math.round(42 * k), 行高 = 大 * 1.3, 詰 = 36 * k, 段 = レ.map(function (r) { var L = 横の行(g, r.言葉, 大, W - 180 - 60 - (時も ? 120 : 46)), 吹w = Math.max.apply(null, L.map(function (t) { return g.measureText(t).width; })) + 60, 吹h = L.length * 行高 + 詰; return { L: L, w: 吹w, 吹h: 吹h, h: Math.max(38 * k + 吹h + 24 * k, 134 * k) }; }); return { k: k, 大: 大, 行高: 行高, 詰: 詰, 段: 段, 高: 頭 + 28 + 足 + 段.reduce(function (a, q) { return a + q.h; }, 0) }; });
    c.width = W; c.height = Math.round(Math.max(810, m.高)); g = c.getContext('2d'); g.lineJoin = g.lineCap = 'round'; var 余り = Math.max(0, c.height - m.高) / レ.length;
    g.fillStyle = '#cfe0d8'; g.fillRect(0, 0, W, c.height); g.fillStyle = '#fffdf7'; g.fillRect(0, 0, W, 頭 - 3); g.fillStyle = '#d8d0c0'; g.fillRect(0, 頭 - 3, W, 3); 書(g, 旅も ? '宿と旅のみんな（8）' : '宿のみんな（5）', 40, 51, 40, '#2d2018', 'left', 900); 書(g, '冒険者の宿', W - 40, 53, 26, '#8a7a64', 'right');
    var y = 頭 + 28; レ.forEach(function (r, i) { var q = m.段[i], 半 = 56 * m.k, by = y + 38 * m.k; 丸い顔(g, r, 96, y + 半 + 2, 半, '#fff'); 書(g, r.だれ, 178, y + 16 * m.k, 28, 名の色[r.だれ], 'left', 900); if (旅[r.だれ]) { var nw = g.measureText(r.だれ).width; 書(g, '旅の人', 194 + nw, y + 16 * m.k + 1, 21, '#6b8076'); }
      g.fillStyle = '#fffdf7'; g.beginPath(); g.moveTo(188, by + 12); g.lineTo(166, by + 20); g.lineTo(188, by + 38); g.closePath(); g.fill(); 角丸(g, 180, by, q.w, q.吹h, 28); g.fill();
      q.L.forEach(function (t, a) { 書(g, t, 210 - (/^[「『]/.test(t) ? m.大 * 0.45 : 0), by + m.詰 / 2 + m.行高 * (a + 0.5), m.大, '#2d2018'); }); if (r.時) 書(g, r.時, 180 + q.w + 14, by + q.吹h - 16, 22, '#6b8076'); y += q.h + 余り; });
    書(g, 下の字(本), W / 2, c.height - 足 / 2, 24, '#5d776c', 'center'); return Promise.resolve(c);
  }
  function 場面を描く(c, b) { return b.形 === 'グループ' ? グループ(c, b) : b.形 === '掲示板' ? 掲示板(c, b) : 描く(c, b); }
  // 一場面: 広間に、名を挙げた子たちがそろって並ぶ横長の絵（1200×675）。だれ は 名前か [名前, 表情]
  function 一場面(c, だれ) {
    var W = 1200, H = 675, 中 = (だれ.length - 1) / 2, 間隔 = Math.min(228, 1100 / だれ.length), g; c.width = W; c.height = H; g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.save(); g.scale(1.55, 1.55); 部屋(g, 0, 0, W / 1.55, H / 1.55, ['山', '村', '野原']); g.restore();
    だれ.map(function (n, i) { return i; }).sort(function (a, b) { return Math.abs(b - 中) - Math.abs(a - 中); }).forEach(function (i) { var q = [].concat(だれ[i]); if (正装か(q[0])) return 正.描く(g, q[0], q[1] || 'にこ', W / 2 + (i - 中) * 間隔, 262 + Math.abs(i - 中) * 12, 236, 0); 顔.描く(g, q[0], q[1] || 'にこ', W / 2 + (i - 中) * 間隔, 395 + Math.abs(i - 中) * 10, 104, { 向: i < 中 ? 1 : i > 中 ? -1 : 0, 印: false }); }); return Promise.resolve(c);
  }
  // 絵が見えない人のための説明（X の代わりの字）
  function 替わりの字(本, 型) { var 並 = 型 === true ? '掲示板' : 型 || 本.形, 横 = 並 === '掲示板' || 並 === 'グループ'; return ((並 === '掲示板' ? '掲示板の絵' : 並 === 'グループ' ? 'グループチャットの絵' : '4コマ漫画') + '「' + 本.題 + '」。' + (横 ? レス々(本).map(function (r) { return r.だれ + '「' + String(r.言葉).replace(/\n/g, '').replace(/「/g, '『').replace(/」/g, '』') + '」'; }).join(' ') : 本.コマ.map(function (k) { return k.言.map(function (r) { return r.だれ + '「' + r.言葉 + '」'; }).join(' '); }).join(' → '))).slice(0, 300); }
  var 列の名 = function (本) { return (本.言 || []).concat(本.レス || [], (本.コマ || []).reduce(function (a, k) { return a.concat(k.言 || []); }, [])).map(function (r) { return r.だれ; }); }, 読んで = function (f) { return function (c, 本) { return 揃えて(列の名(本), function () { return f(c, 本); }); }; };
  g0.四コマの絵 = { 描く: 読んで(描く), 掲示板: 読んで(掲示板), グループ: 読んで(グループ), 場面を描く: 読んで(場面を描く), 一場面: function (c, だれ) { return 揃えて(だれ.map(function (q) { return [].concat(q)[0]; }), function () { return 一場面(c, だれ); }); }, 替わりの字: 替わりの字, 作り話か: 作り話か, 小物: Object.keys(小物) }; if (typeof module === 'object' && module && module.exports) module.exports = g0.四コマの絵;
})(typeof globalThis !== 'undefined' ? globalThis : window);
