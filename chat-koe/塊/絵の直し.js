// 絵の直し（版1）2027-01-01。漫画の「✎ 直す」の中身。絵の一部（目・口・髪・手・服・色・いらない線）だけを直して、新しい1枚を返す。元の絵は変えない
//  絵の直し({ 所, 文, 印（描いてもらった絵・前に直した絵）, 元: {だれ, 表情, 柄}（人の絵の時）, 口 }) → Promise<{ 印, e }>。だめな時は { わけ } で落ちる
//  ・どこ: 人の絵は 目と口の場所が 頭の表（塊/正装の顔.js の 顔の所）で分かる。手・いらない線・描いてもらった絵は 門の AI に1回聞く（口.見立て。yado-naoshi.js）
//  ・色だけ: この端末の機械が塗りかえる（明るさの差は残す。パソコンは要らない）。ほか: まわりごと切りとって 家のパソコンで その面だけ描き直す（口.頼む → 口.仕上がり）
//  ・戻す時は 面の中だけを重ねる。面の外は 1点も変わらない（試しは 試し/絵の直しの試し.js）
(function (g) {
  var 強さ = { 目: 0.95, 口: 0.9, 髪: 0.9, 手: 0.8, 服: 0.7, いらない線: 0.7, ほか: 0.85 }, 重さ = { 目: 1.5, 口: 1.3 }, 辺 = 1024;
  var 整え = { 目: ['detailed eyes, symmetrical eyes', 0.6], 口: ['clean mouth', 0.6], 髪: ['clean hair, detailed hair', 0.5], 服: ['clean clothes, detailed clothes', 0.5], 手: ['detailed hands, five fingers', 0.7] }; // 字を打たずに 押しただけの時
  function だめ(t) { return { わけ: t }; }
  function 範(v, a, b) { return Math.max(a, Math.min(b, v)); }
  // ---- どこ（絵の px の箱 [x0, y0, x1, y1]）
  function 表の箱(顔, 所, W, H) { if (!顔) return null; var x = 顔.頭[0], y = 顔.頭[1], t = 顔.丈, q = { 目: [-0.38, 0.44, 0.38, 0.81], 口: [-0.25, 0.77, 0.25, 1], 髪: [-0.6, -0.03, 0.6, 0.56], 服: [-9, 1.04, 9, 9], 顔: [-0.34, 0.56, 0.34, 1] }[所]; return q ? 切る([x + q[0] * t, y + q[1] * t, x + q[2] * t, y + q[3] * t], W, H) : null; }
  function 切る(b, W, H) { var r = [範(b[0], 0, W), 範(b[1], 0, H), 範(b[2], 0, W), 範(b[3], 0, H)]; return r[2] - r[0] >= 4 && r[3] - r[1] >= 4 ? r : null; }
  function 広げる(b, 率, 最, W, H) { var w = Math.max((b[2] - b[0]) * (1 + 率), 最), h = Math.max((b[3] - b[1]) * (1 + 率), 最), x = (b[0] + b[2]) / 2, y = (b[1] + b[3]) / 2; return 切る([x - w / 2, y - h / 2, x + w / 2, y + h / 2], W, H); }
  // 点が 面のどれだけ中か（0〜1）。丸 = 角の丸み（1 = だ円に近い）。ふちは 内がわへ ぼかすので、箱の外は 必ず 0
  function 濃さ(b, x, y, 丸, ぼ) { var cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2, a = (b[2] - b[0]) / 2, c = (b[3] - b[1]) / 2, n = 丸 ? 2.4 : 5, d = Math.pow(Math.pow(Math.abs(x - cx) / a, n) + Math.pow(Math.abs(y - cy) / c, n), 1 / n); if (d >= 1) return 0; var v = (1 - d) * Math.min(a, c) / ぼ; return v >= 1 ? 1 : v * v * (3 - 2 * v); }
  // ---- 色（Lab で見る）
  function 字の色(s) { var m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(s || ''); return m ? [1, 2, 3].map(function (i) { return parseInt(m[i], 16); }) : null; }
  function 線に(v) { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); } function 線から(v) { v = v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055; return 範(Math.round(v * 255), 0, 255); }
  function f(t) { return t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116; } function 逆(t) { return t > 0.206893 ? t * t * t : (t - 16 / 116) / 7.787; }
  function Labに(r, g1, b) { r = 線に(r); g1 = 線に(g1); b = 線に(b); var x = f((0.4124 * r + 0.3576 * g1 + 0.1805 * b) / 0.9505), y = f(0.2126 * r + 0.7152 * g1 + 0.0722 * b), z = f((0.0193 * r + 0.1192 * g1 + 0.9505 * b) / 1.089); return [116 * y - 16, 500 * (x - y), 200 * (y - z)]; }
  function Labから(L, a, b) { var y = (L + 16) / 116, x = 逆(y + a / 500) * 0.9505, z = 逆(y - b / 200) * 1.089; y = 逆(y); return [線から(3.2406 * x - 1.5372 * y - 0.4986 * z), 線から(-0.9689 * x + 1.8758 * y + 0.0415 * z), 線から(0.0557 * x - 0.204 * y + 1.057 * z)]; }
  // 点々 = RGBA の並び（そのまま書きかえる）。箱々 の中で 元色に近い物だけ 新色へ。守 = さわらない箱。返り = 変えた点の数
  function 塗りかえる(点々, W, H, 箱々, 元色, 新色, 守) {
    var 元 = 字の色(元色), 新 = 字の色(新色); if (!新) return 0; 元 = 元 && Labに.apply(null, 元); 新 = Labに.apply(null, 新); var 数 = {}, 面 = [];
    箱々.forEach(function (b) { for (var y = Math.floor(b[1]); y < b[3]; y++) for (var x = Math.floor(b[0]); x < b[2]; x++) { var i = y * W + x; if (x < 0 || y < 0 || x >= W || y >= H || 点々[i * 4 + 3] < 20) continue; var 外 = (守 || []).some(function (m) { return 濃さ(m, x, y, true, 1) > 0; }); if (外) continue; var l = Labに(点々[i * 4], 点々[i * 4 + 1], 点々[i * 4 + 2]); 面.push([i, l]); var k = l.map(function (v) { return Math.round(v / 8); }).join(); (数[k] = 数[k] || [0, 0, 0, 0])[0]++; 数[k][1] += l[0]; 数[k][2] += l[1]; 数[k][3] += l[2]; } });
    // 元の色: 見る係の言った色の近くで いちばん多い色に合わせる（言われなければ 線と白でない いちばん多い色）
    var 良 = null, 点 = 0; Object.keys(数).forEach(function (k) { var q = 数[k], c = [q[1] / q[0], q[2] / q[0], q[3] / q[0]], 離 = 元 ? Math.hypot((c[0] - 元[0]) * 0.6, c[1] - 元[1], c[2] - 元[2]) : c[0] < 22 || c[0] > 93 ? 99 : 0, p = 離 > 38 ? 0 : q[0] * (1 - 離 / 45); if (p > 点) { 点 = p; 良 = c; } }); if (!良) return 0;
    var C = Math.hypot(良[1], 良[2]), 彩 = C > 14, 新C = Math.hypot(新[1], 新[2]), 向 = Math.atan2(良[2], 良[1]), 新向 = Math.atan2(新[2], 新[1]), 変 = 0, 済 = {};
    面.forEach(function (q) {
      var i = q[0], l = q[1], c = Math.hypot(l[1], l[2]), w; if (済[i]) return; 済[i] = 1;
      if (彩) { var d = Math.abs(Math.atan2(l[2], l[1]) - 向); if (d > Math.PI) d = 2 * Math.PI - d; w = 範((0.62 - d) / 0.25, 0, 1) * 範((c - C * 0.18) / (C * 0.22), 0, 1) * 範((良[0] + 34 - l[0]) / 8, 0, 1); }
      else w = 範((20 - c) / 7, 0, 1) * 範((34 - Math.abs(l[0] - 良[0])) / 10, 0, 1);
      if (w <= 0.02) return;
      var L = l[0] <= 良[0] ? l[0] * 新[0] / Math.max(1, 良[0]) : 100 - (100 - l[0]) * (100 - 新[0]) / Math.max(1, 100 - 良[0]), 比 = 彩 ? Math.min(1.6, c / C) : Math.min(1.25, l[0] / Math.max(1, 良[0])), o = Labから(L, Math.cos(新向) * 新C * 比, Math.sin(新向) * 新C * 比);
      for (var n = 0; n < 3; n++) 点々[i * 4 + n] = Math.round(点々[i * 4 + n] * (1 - w) + o[n] * w); if (w > 0.5) 変++;
    });
    return 変;
  }
  // ---- 切りとる所（正方形。箱がいつも入る。絵より大きい時は まわりが白）
  function 窓(箱々, W, H) {
    var b = 箱々.reduce(function (a, q) { return [Math.min(a[0], q[0]), Math.min(a[1], q[1]), Math.max(a[2], q[2]), Math.max(a[3], q[3])]; }), 大 = Math.max(b[2] - b[0], b[3] - b[1]), r = Math.round(Math.max(Math.min(大 * 1.6, Math.min(W, H) / 2), 大 * 0.55, 96)), s = r * 2;
    function 寄せ(c, 全) { return Math.round(s >= 全 ? (全 - s) / 2 : 範(c - r, 0, 全 - s)); } return { x: 寄せ((b[0] + b[2]) / 2, W), y: 寄せ((b[1] + b[3]) / 2, H), s: s };
  }
  // 元・新 = 同じ窓の RGBA。面の中だけ 新しい色へ（透け具合は 元のまま）。返り = はっきり変わった点の割合
  function 重ねる(元, 新, s, 箱々, 守, 丸) { var ぼ = Math.max(3, s * 0.02), 中 = 0, 変 = 0; for (var y = 0; y < s; y++) for (var x = 0; x < s; x++) { var i = (y * s + x) * 4; if (!元[i + 3]) continue; var a = 0; 箱々.forEach(function (b) { a = Math.max(a, 濃さ(b, x, y, 丸, ぼ)); }); if (!a) continue; 守.forEach(function (b) { a *= 1 - 濃さ(b, x, y, true, ぼ); }); if (a < 0.004) continue; 中++; if (Math.max(Math.abs(元[i] - 新[i]), Math.abs(元[i + 1] - 新[i + 1]), Math.abs(元[i + 2] - 新[i + 2])) * a > 20) 変++; for (var n = 0; n < 3; n++) 元[i + n] = Math.round(元[i + n] * (1 - a) + 新[i + n] * a); } return 中 ? 変 / 中 : 0; }
  // ---- 絵の出し入れ
  function 開く(e) { return new Promise(function (ok, ng) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { ng(だめ('絵が開けない')); }; i.src = e; }); }
  function 紙(w, h, 白) { var c = document.createElement('canvas'); c.width = w; c.height = h; var q = c.getContext('2d', { willReadFrequently: true }); q.imageSmoothingEnabled = true; q.imageSmoothingQuality = 'high'; if (白) { q.fillStyle = '#fff'; q.fillRect(0, 0, w, h); } return { c: c, q: q }; }
  function 字に(c, 上, 型々) { for (var n = 0; n < 型々.length; n++) { var e = c.toDataURL(型々[n][0], 型々[n][1]); if (e.indexOf('data:' + 型々[n][0]) === 0 && e.length <= 上) return e; } return ''; } // 作れない型は png で返る端末がある（iPhone の webp）
  function 送る字(c) { return 字に(c, 4e5, [['image/webp', 0.94], ['image/jpeg', 0.92], ['image/jpeg', 0.8], ['image/jpeg', 0.6]]); }
  function しまう字(c, 透) { var 型 = 透 ? [['image/webp', 0.95], ['image/webp', 0.85], ['image/png', 1]] : [['image/webp', 0.95], ['image/jpeg', 0.93], ['image/jpeg', 0.82], ['image/jpeg', 0.7]]; for (var s = 1; s > 0.45; s -= 0.12) { var k = c; if (s < 1) { k = 紙(Math.round(c.width * s), Math.round(c.height * s)); k.q.drawImage(c, 0, 0, k.c.width, k.c.height); k = k.c; } var e = 字に(k, 7.6e5, 型); if (e) return e; } return ''; }
  function 断(r) { return だめ(r && r.だめ ? 'それは描けないの（' + r.だめ + '）。言い方を変えてみてね' : r && r.わけ || '返事が読めない'); }
  function 待つ(口, id) { // できるまで（20分）。4秒ごと
    var 始 = Date.now(), 失 = 0; function 次() { return new Promise(function (ok) { setTimeout(ok, 直す.間); }).then(function () { return 口.仕上がり(id); }).then(function (r) { 失 = 0; var x = (r.絵 || [])[0]; if (x) return 口.仕上げの絵(id, x.鍵).then(function (a) { if (!a || !a.絵) throw { 止: 1, わけ: 'できた絵が読めない' }; return a.絵; }); if (r.済) throw { 止: 1, わけ: r.わけ || 'わけは分からない' }; return ''; }).then(null, function (e) { if (e && e.止 || ++失 > 8) throw e; return ''; }).then(function (e) { if (e) return e; if (Date.now() - 始 > 20 * 60e3) throw だめ('時間がかかりすぎたので、待つのをやめたよ'); return 次(); }); } return 次();
  }
  function 直す(d) {
    var 口 = d.口, 正 = g.正装の顔, 人 = d.元 || null, だれ = 人 ? 人.だれ : d.だれ || '', 文 = String(d.文 || '').trim(), 顔 = null, 道 = '';
    if (d.所 === '色' && !文) return Promise.reject(だめ('何色にする？「髪を青に」みたいに、下の欄に打ってね'));
    if (人) { 顔 = 正.顔の所(だれ, 人.表情, 人.柄); if (!顔) return Promise.reject(だめ('この子の絵は まだ直せないの')); 道 = 正.絵の道(だれ, 顔.名, 人.柄); }
    var 元絵 = function () { return 正.読む(道, 顔.版); }, 幅 = 顔 && d.印 ? 元絵().then(function (i) { return i.naturalWidth || i.width; }) : Promise.resolve(0); // 直した絵が 小さくしまわれていた時に、頭の表を合わせる
    return 幅.then(function (元の幅) { return (d.印 ? Promise.resolve(g.コマの絵 && g.コマの絵.絵(d.印)).then(function (i) { return i || g.コマの絵.読み口(d.印).then(開く); }) : 元絵()).then(function (絵) {
      var W = 絵.naturalWidth || 絵.width, H = 絵.naturalHeight || 絵.height, 台 = 紙(W, H); 台.q.drawImage(絵, 0, 0, W, H); if (元の幅 && 元の幅 !== W) 顔 = { 頭: 顔.頭.map(function (v) { return v * W / 元の幅; }), 丈: 顔.丈 * W / 元の幅 };
      function 聞く() { var s = Math.min(1, 896 / Math.max(W, H)), k = 紙(Math.round(W * s), Math.round(H * s), true); k.q.drawImage(絵, 0, 0, k.c.width, k.c.height); var e = 送る字(k.c); if (!e) throw だめ('絵が重すぎる'); return 口.見立て({ 絵: e, 所: d.所 || '', 文: 文 }).then(function (r) { if (!r || !r.所) throw 断(r); return r; }); }
      var 表 = 表の箱(顔, d.所, W, H); return (!文 && 表 ? Promise.resolve({ 所: d.所, 箱: [], 札: '' }) : 聞く()).then(function (見) {
        var 所 = 見.所, 表1 = 表の箱(顔, 所, W, H), px = function (b) { return 切る([b[0] * W, b[1] * H, b[2] * W, b[3] * H], W, H); }, 来 = (見.箱 || []).map(px).filter(Boolean), 箱々 = (所 === '目' || 所 === '口') && 表1 ? [表1] : 来.length ? 来.map(function (b) { return 広げる(b, 所 === 'いらない線' ? 0.5 : 所 === '色' ? 0.04 : 0.2, Math.min(W, H) * 0.05, W, H); }) : 表1 ? [表1] : [];
        if (!箱々.length) throw だめ((所 === 'ほか' || 所 === '色' ? '直す所' : 所) + 'が見つからなかったよ。どこのことか、もう少しくわしく教えてね');
        var 顔箱 = 表の箱(顔, '顔', W, H) || (見.顔 ? px(見.顔) : null), 守 = 顔箱 && (所 === '髪' || 所 === '服' || 所 === '色' && 箱々.some(function (b) { return (b[2] - b[0]) * (b[3] - b[1]) > 1.3 * (顔箱[2] - 顔箱[0]) * (顔箱[3] - 顔箱[1]); })) ? [顔箱] : [];
        if (所 === '色') {
          if (!見.新色) throw だめ('何色にするか 分からなかったよ。「髪を青に」みたいに打ってね'); var 点 = 台.q.getImageData(0, 0, W, H), 広 = 箱々.reduce(function (a, b) { return a + (b[2] - b[0]) * (b[3] - b[1]); }, 0), 変 = 塗りかえる(点.data, W, H, 箱々, 見.元色, 見.新色, 守); if (変 < Math.max(12, 広 * 0.01)) throw だめ('その色の所が 見つからなかったよ。どこを何色にするか、もう一度教えてね'); 台.q.putImageData(点, 0, 0); return null;
        }
        var 窓1 = 窓(箱々, W, H), k = 辺 / 窓1.s, 前 = 紙(辺, 辺, true); 前.q.drawImage(絵, -窓1.x * k, -窓1.y * k, W * k, H * k); var 内 = function (b) { return [(b[0] - 窓1.x) * k, (b[1] - 窓1.y) * k, (b[2] - 窓1.x) * k, (b[3] - 窓1.y) * k].map(function (v) { return 範(Math.round(v), 0, 辺); }); }, e = 送る字(前.c); if (!e) throw だめ('絵が重すぎる');
        var 決 = 文 || !整え[所] ? [見.札, 強さ[所] || 0.85] : 整え[所]; if (!決[0]) throw だめ('どう直すか 分からなかったよ。言い方を少し変えてみてね');
        return 口.頼む({ だれ: だれ, 札: 決[0], 絵: e, 面: 箱々.map(内), 守: 守.map(function (b) { var r = 広げる(内(b), -0.15, 8, 辺, 辺); return r && r.map(Math.round); }).filter(Boolean), 強: 決[1], 重: 重さ[所] || 1.2 }).then(function (r) { if (!r || !r.id) throw 断(r); return 待つ(口, r.id); }).then(開く).then(function (新) {
          var s = 窓1.s, 後 = 紙(s, s, true); 後.q.drawImage(新, 0, 0, s, s); var 点1 = 台.q.getImageData(窓1.x, 窓1.y, s, s), 点2 = 後.q.getImageData(0, 0, s, s), ずら = function (b) { return [b[0] - 窓1.x, b[1] - 窓1.y, b[2] - 窓1.x, b[3] - 窓1.y]; };
          var 割 = 重ねる(点1.data, 点2.data, s, 箱々.map(ずら), 守.map(ずら), 所 !== '髪' && 所 !== '服'); if (文 && 割 < 0.01) throw だめ('描いてみたけれど、ほとんど変わらなかったよ。言い方を少し変えてみてね'); 台.q.putImageData(点1, 窓1.x, 窓1.y);
        });
      }).then(function () {
        var 透 = false, 点 = 台.q.getImageData(0, 0, W, H).data; for (var i = 3; i < 点.length; i += 4) if (点[i] < 250) { 透 = true; break; }
        var e = しまう字(台.c, 透); if (!e) throw だめ('直した絵が重すぎる'); return 口.置く(e).then(function (p) { if (!p || !p.印) throw 断(p); return { 印: p.印, e: e }; });
      });
    }); });
  }
  直す.間 = 4000; 直す.中 = { 表の箱: 表の箱, 濃さ: 濃さ, 塗りかえる: 塗りかえる, 窓: 窓, 重ねる: 重ねる, 広げる: 広げる };
  g.絵の直し = 直す; if (typeof module === 'object' && module && module.exports) module.exports = 直す;
})(typeof globalThis !== 'undefined' ? globalThis : window);
