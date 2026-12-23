// 四コマ（12-23 けんじ「お外様スレいいね！ゆるーい日常漫画みたいになったら楽しいなぁ」）: お外様スレ1本（塊/お外様の形.js の 読む の返し）を、X に出せる4コマの絵にする。
//  ・宿にもうある絵だけを組む（5人の立ち絵・広間の壁と窓の景色・庭など）。新しい絵は作らない・お金はかからない
//  ・大きさは 1080×1350（スマホの X で切れずに見える縦長）。左上 → 右上 → 左下 → 右下 の順。字は 1080 の幅で40くらい
//  ・表情は、顔の絵が1つずつしかないので、漫画の印（汗・怒り・星・ハートなし）で見せる
//  ・使い方: await window.四コマの絵.描く(canvas, 本, 絵を読む) … 絵を読む(道) は Image の約束を返す。node の試しでも同じ物を動かす
(function (g0) {
  var 幅 = 1080, 高 = 1350, 頭高 = 104, 間 = 14, 余 = 22, 字体 = '"Zen Maru Gothic","Hiragino Maru Gothic ProN","Kosugi Maru","Noto Sans JP",sans-serif';
  // 人: 絵の道・胸から上に寄る倍率・頭のてっぺんから見せる高さ（元の絵の割合）・名札の色
  var 人々 = { 愛莉: ['絵/C_愛莉.webp', 0.50, '#2f7d5b'], 奈央: ['絵/C_奈央.webp', 0.50, '#33507f'], ミスト: ['絵/C_ミスト.webp', 0.50, '#7b67a8'], ヒナタ: ['絵/C_ヒナタ.webp', 0.50, '#7d8a2c'], セツナ: ['絵/セツナ/ポーズ_からかう.webp', 0.46, '#4a93ad'] };
  var 景色 = { 山: ['絵/広間/f17_sky_scenery_s.webp'], 村: ['絵/広間/立体/景_村.webp'], 野原: ['絵/広間/立体/景_野原.webp', '絵/広間/立体/景_花垣.webp'] }, 窓々 = [[184, 112, 228, 532], [670, 112, 262, 532], [1190, 112, 228, 532]]; // 壁_窓.webp（1600×900）の窓の所
  // 日本語の折り返し: 言葉の切れ目で、行の長さがそろうように折る（短い ひらがな・数え方・句読点は 前の言葉に付ける）
  function 節に(文) { var 列; try { 列 = Array.from(new Intl.Segmenter('ja', { granularity: 'word' }).segment(文)).map(function (x) { return x.segment; }); } catch (e) { 列 = Array.from(文); } var 出 = []; 列.forEach(function (w) { var n = 出.length - 1, p = 出[n]; if (p && (/^[、。！？!?」』）…〜♪ー]+$/.test(w) || (!/[、。！？!?…]$/.test(p) && (/[0-9０-９「『（]$/.test(p) || /^[っゃゅょッャュョぁぃぅぇぉ]/.test(w) || (/っ$/.test(p) && /^[ぁ-ん]/.test(w)) || /^(?:た|て|ん|ね|よ|ぞ)$/.test(w) || (/^(?:だけ|です|ます|のね|よね)$/.test(w) && p.length <= 5) || (/^[ぁ-んー]{1,2}$/.test(w) && p.length <= 4))))) 出[n] += w; else 出.push(w); }); return 出; }
  function 折る(g, 文, w, 初) {
    var 節 = 節に(文), 長 = function (a, b) { return g.measureText(節.slice(a, b).join('')).width; }, 良 = null;
    if (節.some(function (s) { return g.measureText(s).width > w; })) return null; // この大きさでは入らない → 字を小さくする
    for (var 行数 = 初 || 1; 行数 <= 4 && !良; 行数++) (function 試す(始, 残, 列) { if (残 === 1) { if (長(始, 節.length) > w) return; var L = 列.concat([[始, 節.length]]), 幅々 = L.map(function (q) { return 長(q[0], q[1]); }), 差 = Math.max.apply(null, 幅々) - Math.min.apply(null, 幅々); L.slice(0, -1).forEach(function (q) { if (/[、。！？!?…]$/.test(節[q[1] - 1])) 差 -= w * 0.35; }); if (!良 || 差 < 良.差) 良 = { 差: 差, L: L }; return; } for (var e = 始 + 1; e <= 節.length - 残 + 1; e++) { if (長(始, e) > w) break; 試す(e, 残 - 1, 列.concat([[始, e]])); } })(0, 行数, []);
    return 良 && 良.L.map(function (q) { return 節.slice(q[0], q[1]).join(''); });
  }
  function 角丸(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function 覆う(g, m, x, y, w, h, どこ) { var k = Math.max(w / m.width, h / m.height), sw = w / k, sh = h / k; g.drawImage(m, (m.width - sw) * (どこ == null ? 0.5 : どこ), (m.height - sh) * 0.5, sw, sh, x, y, w, h); }
  function 背景(g, 読, 場, x, y, w, h, 窓の景) {
    if (/庭/.test(場)) return 覆う(g, 読('絵/四コマ/庭.webp'), x, y, w, h);
    // 広間（台所・寝室も、今は広間の壁で代わり）: 窓の外の景色 → 壁 → 床
    var k = w / 1330, ox = x - 135 * k, oy = y + h * 0.18, 床y = oy + 900 * k * 0.86; g.fillStyle = '#5b3a1e'; g.fillRect(x, y, w, h);
    窓々.forEach(function (q, i) { (景色[窓の景[i % 窓の景.length]] || 景色.山).forEach(function (道, n) { var m = 読(道), a = ox + q[0] * k, b = oy + q[1] * k, c = q[2] * k, d = q[3] * k; if (n === 0) 覆う(g, m, a, b, c, d, 窓の景[i % 窓の景.length] === '村' ? 0.34 : 0.5); else { var hh = c * m.height / m.width * 2.4; g.drawImage(m, m.width * 0.3, 0, m.width * 0.42, m.height, a, b + d - hh * 0.9, c, hh); } }); });
    g.drawImage(読('絵/広間/立体/壁_窓.webp'), ox, oy, 1600 * k, 900 * k); g.fillStyle = '#3a2412'; g.fillRect(x, y, w, Math.max(0, oy - y) + 1); 覆う(g, 読('絵/広間/立体/床.webp'), x, 床y, w, Math.max(10, y + h - 床y));
  }
  // 絵の説明に出てくる家具を、人の後ろに置く
  var 小物 = { ソファ: ['絵/広間/立体/ソファ.webp', 0.62], 机: ['絵/広間/立体/机.webp', 0.6], テーブル: ['絵/広間/立体/机.webp', 0.6], 棚: ['絵/広間/立体/棚.webp', 0.36], 植木: ['絵/広間/立体/植木.webp', 0.22] };
  function 家具(t) { return Object.keys(小物).filter(function (k) { return String(t || '').indexOf(k) >= 0; }).slice(0, 1).map(function (k) { return 小物[k]; }); }
  // 漫画の印。cx, cy = 頭の横の上のあたり、s = 大きさ、右 = 頭の右がわか
  function 印(g, 表情, cx, cy, s) {
    g.save(); g.translate(cx, cy); g.lineCap = g.lineJoin = 'round'; g.textAlign = 'center'; g.textBaseline = 'middle';
    var 字 = function (t, 色, 大) { g.font = '900 ' + s * (大 || 1) + 'px ' + 字体; g.lineWidth = s * 0.22; g.strokeStyle = '#fff'; g.strokeText(t, 0, 0); g.fillStyle = 色; g.fillText(t, 0, 0); };
    var しずく = function (x, y, r) { g.beginPath(); g.moveTo(x, y - r * 1.5); g.quadraticCurveTo(x + r * 1.3, y, x, y + r); g.quadraticCurveTo(x - r * 1.3, y, x, y - r * 1.5); g.fillStyle = '#7ec8f2'; g.fill(); g.lineWidth = 3; g.strokeStyle = '#2b6f9b'; g.stroke(); };
    var 星 = function (x, y, r) { g.beginPath(); for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4, q = i % 2 ? r * 0.36 : r; g[i ? 'lineTo' : 'moveTo'](x + Math.sin(a) * q, y - Math.cos(a) * q); } g.closePath(); g.fillStyle = '#ffd84a'; g.fill(); g.lineWidth = 3; g.strokeStyle = '#fff'; g.stroke(); };
    if (表情 === 'きょとん') 字('？', '#3b7dc4', 1.15); else if (表情 === 'にやり') 字('♪', '#c2588f', 1.1); else if (表情 === 'ねむい') 字('zz', '#5a6fb0', 0.9);
    else if (表情 === 'むっ') { g.strokeStyle = '#fff'; for (var t = 0; t < 2; t++) { g.lineWidth = t ? s * 0.13 : s * 0.3; g.strokeStyle = t ? '#d63b3b' : '#fff'; [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (p) { g.beginPath(); g.moveTo(p[0] * s * 0.14, p[1] * s * 0.5); g.quadraticCurveTo(p[0] * s * 0.14, p[1] * s * 0.14, p[0] * s * 0.5, p[1] * s * 0.14); g.stroke(); }); } }
    else if (表情 === 'あわて') { しずく(-s * 0.35, 0, s * 0.2); しずく(s * 0.15, -s * 0.25, s * 0.26); } else if (表情 === 'ためいき' || 表情 === 'しょんぼり') { g.strokeStyle = '#5b6b8c'; g.lineWidth = 5; for (var i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-s * 0.4 + i * s * 0.26, -s * 0.4); g.lineTo(-s * 0.4 + i * s * 0.26, s * (0.1 + (i % 2) * 0.25)); g.stroke(); } }
    else if (表情 === 'きらきら') { 星(0, 0, s * 0.5); 星(s * 0.55, -s * 0.45, s * 0.28); 星(-s * 0.5, -s * 0.5, s * 0.22); } else if (表情 === 'どや') { 星(0, 0, s * 0.42); } else if (表情 === '照れ') { g.strokeStyle = '#f07f8f'; g.lineWidth = 6; for (i = 0; i < 3; i++) { g.beginPath(); g.moveTo(-s * 0.2 + i * s * 0.22, s * 0.15); g.lineTo(-s * 0.32 + i * s * 0.22, s * 0.42); g.stroke(); } }
    g.restore();
  }
  function コマを描く(g, 読, 本, i, x, y, w, h) {
    var k = 本.コマ[i], n = Math.min(2, k.言.length), 景 = 本.景[i]; g.save(); 角丸(g, x, y, w, h, 14); g.clip(); 背景(g, 読, 本.場, x, y, w, h, 景); g.fillStyle = 'rgba(255,246,228,.16)'; g.fillRect(x, y, w, h);
    家具(k.絵).forEach(function (q) { var m = 読(q[0]), fw = w * q[1], fh = fw * m.height / m.width; g.drawImage(m, x + w * (n === 1 ? 0.24 : 0.5) - fw / 2, y + h * 0.9 - fh, fw, fh); });
    // 人（1人なら少し右か左へ寄せて、窓の外を見せる）
    var 場所 = n === 2 ? [0.27, 0.74] : [家具(k.絵).length ? 0.64 : 0.5], 頭々 = [];
    k.言.slice(0, 2).forEach(function (r, j) { var p = 人々[r.だれ], m = 読(p[0]), 見 = h * (n === 2 ? 0.52 : 0.58), z = 見 / (m.height * p[1]), mw = m.width * z, cx = x + w * 場所[j], ty = y + h - 見; if (r.だれ === '奈央' || r.だれ === '愛莉') ty += 6; g.save(); g.shadowColor = 'rgba(40,20,5,.45)'; g.shadowBlur = 16; g.drawImage(m, cx - mw / 2, ty, mw, m.height * z); g.restore(); 頭々[j] = [cx, ty, 見]; });
    // 吹き出し（1つ目は左上、2つ目は右の少し下）
    var 大 = 40, 下 = y + 20; k.言.slice(0, 2).forEach(function (r, j) {
      var 上限 = n === 2 ? w * 0.68 : w * 0.84, 行, s = 大; for (; s >= 30; s -= 2) { g.font = '700 ' + s + 'px ' + 字体; 行 = 折る(g, r.言葉, 上限 - 48, j === 1 && Array.from(r.言葉).length > 9 ? 2 : 1); // 2つ目が横に長いと、1つ目のしっぽがかくれる
        if (行 && 行.length <= (n === 2 ? 2 : 3)) break; } if (!行) 行 = [r.言葉];
      var tw = Math.max.apply(null, 行.map(function (t) { return g.measureText(t).width; })), bw = tw + 52, bh = 行.length * s * 1.28 + 30, bx = n === 1 ? x + (w - bw) / 2 : j === 0 ? x + 16 : x + w - bw - 16, by = 下, 頭 = 頭々[j], tx = Math.max(bx + 40, Math.min(bx + bw - 40, 頭[0] + (j ? 20 : -10)));
      // 2つ目が下にある時、1つ目のしっぽは短く
      var ty2 = Math.min(頭[1] + 6, by + bh + 46); g.beginPath(); g.moveTo(tx - 16, by + bh - 6); g.lineTo(tx + (頭[0] > tx ? 8 : -8), Math.max(by + bh + 20, ty2)); g.lineTo(tx + 16, by + bh - 6); g.closePath(); g.lineWidth = 5; g.strokeStyle = '#2d2018'; g.stroke(); 角丸(g, bx, by, bw, bh, 34); g.stroke(); g.fillStyle = '#fffdf8'; g.fill(); g.beginPath(); g.moveTo(tx - 13, by + bh - 9); g.lineTo(tx + (頭[0] > tx ? 7 : -7), Math.max(by + bh + 13, ty2 - 8)); g.lineTo(tx + 13, by + bh - 9); g.closePath(); g.fill();
      g.fillStyle = '#2d2018'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 ' + s + 'px ' + 字体; 行.forEach(function (t, a) { g.fillText(t, bx + bw / 2, by + 15 + s * 1.28 * (a + 0.5)); }); 下 = by + bh + 12;
    });
    k.言.slice(0, 2).forEach(function (r, j) { var 頭 = 頭々[j]; 印(g, r.表情, 頭[0] + w * (n === 1 ? 0.2 : 0.18), 頭[1] + 頭[2] * 0.2, 62); });
    g.restore(); 角丸(g, x, y, w, h, 14); g.lineWidth = 6; g.strokeStyle = '#2d2018'; g.stroke();
  }
  // コマの絵の説明から、窓の外を決める（山・谷の村・野原。書いてなければ山）
  function 窓の景(t) { var 出 = []; String(t || '').replace(/山|谷|村|野原|花/g, function (a) { var k = a === '山' ? '山' : /谷|村/.test(a) ? '村' : '野原'; if (出.indexOf(k) < 0) 出.push(k); return a; }); return 出; }
  function 要る絵(本) { var 出 = /庭/.test(本.場) ? ['絵/四コマ/庭.webp'] : ['絵/広間/立体/壁_窓.webp', '絵/広間/立体/床.webp'].concat(景色.山, 景色.村, 景色.野原); 本.コマ.forEach(function (k) { 家具(k.絵).forEach(function (q) { if (出.indexOf(q[0]) < 0) 出.push(q[0]); }); k.言.forEach(function (r) { if (人々[r.だれ] && 出.indexOf(人々[r.だれ][0]) < 0) 出.push(人々[r.だれ][0]); }); }); return 出; }
  function 描く(c, 本, 絵を読む) {
    var 絵 = {}; return Promise.all(要る絵(本).map(function (道) { return 絵を読む(道).then(function (m) { 絵[道] = m; }); })).then(function () {
      var 前 = ['山']; 本 = { 題: 本.題, 場: 本.場, コマ: 本.コマ, 景: 本.コマ.map(function (k) { var e = 窓の景(k.絵); if (e.length) 前 = e; return 前; }) }; // 書いてないコマは 前のコマと同じ窓
      c.width = 幅; c.height = 高; var g = c.getContext('2d'), 読 = function (道) { return 絵[道]; }, w = (幅 - 余 * 2 - 間) / 2, h = (高 - 頭高 - 余 - 間 - 34) / 2; g.fillStyle = '#fbf3e2'; g.fillRect(0, 0, 幅, 高);
      g.fillStyle = '#2d2018'; g.textAlign = 'left'; g.textBaseline = 'middle'; for (var s = 56; s > 34; s -= 2) { g.font = '900 ' + s + 'px ' + 字体; if (g.measureText(本.題).width <= 幅 - 余 * 2 - 230) break; } g.fillText(本.題, 余 + 6, 頭高 / 2 + 4); g.textAlign = 'right'; g.font = '700 28px ' + 字体; g.fillStyle = '#8a5a2c'; g.fillText('冒険者の宿', 幅 - 余 - 4, 頭高 / 2 + 6);
      for (var i = 0; i < 4; i++) コマを描く(g, 読, 本, i, 余 + (i % 2) * (w + 間), 頭高 + (i > 1 ? h + 間 : 0), w, h);
      g.textAlign = 'center'; g.font = '700 22px ' + 字体; g.fillStyle = '#8a5a2c'; g.fillText('宿で本当にあった小さな話から', 幅 / 2, 高 - 26); return c;
    });
  }
  // 一場面: 広間に、名を挙げた子たちがそろって立つ横長の絵（1200×675）。中身は宿の絵だけなので、予定やチャットは写らない
  function 一場面(c, だれ, 絵を読む) {
    var 本 = { 場: '宿の広間', コマ: [{ 絵: '', 言: だれ.map(function (n) { return { だれ: n }; }) }] }, 絵 = {}, W = 1200, H = 675, 灯 = '絵/広間/立体/ランタン.webp';
    return Promise.all(要る絵(本).concat([灯, '絵/広間/立体/敷物.webp']).map(function (道) { return 絵を読む(道).then(function (m) { 絵[道] = m; }); })).then(function () {
      c.width = W; c.height = H; var g = c.getContext('2d'), 読 = function (道) { return 絵[道]; }, k = 0.75, oy = -78; g.fillStyle = '#3a2412'; g.fillRect(0, 0, W, H);
      窓々.forEach(function (q, i) { 覆う(g, 読(景色[['山', '村', '野原'][i]][0]), q[0] * k, oy + q[1] * k, q[2] * k, q[3] * k, i === 1 ? 0.34 : 0.5); }); g.drawImage(読('絵/広間/立体/壁_窓.webp'), 0, oy, 1200, 675); 覆う(g, 読('絵/広間/立体/床.webp'), 0, 500, W, 175);
      だれ.map(function (n, i) { return [n, i]; }).sort(function (a, b) { return Math.abs(b[1] - (だれ.length - 1) / 2) - Math.abs(a[1] - (だれ.length - 1) / 2); }).forEach(function (q) { var m = 読(人々[q[0]][0]), 中 = (だれ.length - 1) / 2, h = 520 - Math.abs(q[1] - 中) * 14 + (q[0] === 'セツナ' ? 14 : 0), w = m.width * h / m.height, x = W / 2 + (q[1] - 中) * 210 - w / 2, y = 655 - h; g.save(); g.globalAlpha = 0.35; g.fillStyle = '#1c0f05'; g.beginPath(); g.ellipse(x + w / 2, 650, w * 0.36, 12, 0, 0, 7); g.fill(); g.restore(); g.drawImage(m, x, y, w, h); });
      return c;
    });
  }
  var 役 = { 愛莉: '魔法使い', 奈央: 'メイド', ミスト: '騎士', ヒナタ: '情報屋', セツナ: '錬金術師' };
  // 絵が見えない人のための説明（X の代わりの字）
  function 替わりの字(本) { return ('4コマ漫画「' + 本.題 + '」。' + 本.コマ.map(function (k) { return k.言.map(function (r) { return 役[r.だれ] + '「' + r.言葉 + '」'; }).join(' '); }).join(' → ')).slice(0, 300); }
  g0.四コマの絵 = { 描く: 描く, 一場面: 一場面, 替わりの字: 替わりの字 }; if (typeof module === 'object' && module && module.exports) module.exports = g0.四コマの絵;
})(typeof globalThis !== 'undefined' ? globalThis : window);
