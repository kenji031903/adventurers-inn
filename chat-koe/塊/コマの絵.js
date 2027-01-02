// コマの絵（版1）2026-12-28
//  漫画のコマに、描いてもらった四角い絵を入れる部品。4コマの2つの描き方（塊/四コマ.js と 塊/よこ漫画.js）が同じ物を使う
//  ・コマ.画 = [{ 範囲: '全体'|'左'|'右', 印, だれ, x, y, 倍 }]（左と右で2枚まで。全体は1枚だけ）。印 = 絵の中身の印（中身は門の倉。yado-e.js の コマの絵）。頼んだ言葉は書かない。x, y = 絵のどこを見せるか（0〜1）、倍 = 寄り（1〜3）
//  ・もとの人・表情・置き場所は 消さずに残る。画 を外せば 元の絵に戻る。絵の範囲にいる人は 描かない（吹き出しは上に出る）
//  ・言.写 = '<印>/<だれ>/<表情>/<画風>'（01-01。✎ 直す で一部だけ直した 人の絵）。だれ・表情・画風が 今と同じ時だけ効く（替えれば外れ、戻せば また効く）。置き場所・大きさ・うしろの絵は 元の人のまま
//    描く写しには 表情「わらう＠画風｜印」で渡す（人の印。塊/正装の顔.js が読む）
//  ・コマの絵.読み口 = function (印) → Promise<data:…>（塊/発信.js が入れる）。用意(場面) で先に読み、描く は手元の絵だけを使う。読めない絵のコマは 元の絵で描き、場面.画の無い に印が並ぶ
(function (g0) {
  var 手 = {}, 出 = { 読み口: null }, 範囲々 = ['全体', '左', '右'];
  function 整える(列) { // 形をそろえる。全体があれば それだけ
    var 有 = {}; (Array.isArray(列) ? 列 : []).forEach(function (q) { if (!q || 範囲々.indexOf(q.範囲) < 0 || !/^[0-9a-f]{32}$/.test(q.印)) return; 有[q.範囲] = q; }); return 有.全体 ? [有.全体] : [有.左, 有.右].filter(Boolean);
  }
  function 入れる(k, 画) { k.画 = 整える(画.範囲 === '全体' ? [画] : (k.画 || []).filter(function (q) { return q.範囲 !== '全体' && q.範囲 !== 画.範囲; }).concat(画)); }
  function 外す(k, 範囲) { k.画 = (k.画 || []).filter(function (q) { return q.範囲 !== 範囲; }); if (!k.画.length) delete k.画; }
  function 覚える(印, e) { return new Promise(function (ok, ng) { var i = new Image(); i.onload = function () { 手[印] = i; ok(i); }; i.onerror = function () { ng(new Error('描いた絵が開けない')); }; i.src = e; }); }
  function 写の字(b, r, 印) { var 表 = b.絵柄, よ = b.形 === '四コマ' && b.組 === 'よこ'; return [印, r.だれ, r.表情 || 'ふつう', よ ? 'カラー漫画' : r.柄 || (typeof 表 === 'string' ? 表 : 表 && 表[r.だれ]) || 'カラー'].join('/'); }
  function 写は(b, r) { var 印 = String(r && r.写 || '').slice(0, 32); return /^[0-9a-f]{32}$/.test(印) && r.写 === 写の字(b, r, 印) ? 印 : ''; }
  // 場面の写しの 表情に、1人ごとの画風と 直した絵の印を付ける（元の場面には使わない）
  function 人の印(b) {
    var よ = b.形 === '四コマ' && b.組 === 'よこ';
    (b.コマ || []).forEach(function (k) { (k.言 || []).forEach(function (r) { var 印 = 写は(b, r), 柄 = !よ && !/^(うちの人間|けんじ)$/.test(r.だれ) && r.柄 || ''; delete r.写; if (!よ) delete r.柄; if (印 || 柄) r.表情 = (r.表情 || 'ふつう') + '＠' + 柄 + (印 ? '｜' + 印 : ''); }); }); return b;
  }
  function 用意(場面) {
    var 印々 = []; (場面 && 場面.コマ || []).forEach(function (k) { (k.画 || []).concat(/^絵:[0-9a-f]{32}$/.test(k.背景) ? { 印: k.背景.slice(2) } : [], (k.言 || []).map(function (r) { var m = /｜([0-9a-f]{32})$/.exec(r.表情 || ''); return { 印: m ? m[1] : 写は(場面, r) }; }).filter(function (q) { return q.印; })).forEach(function (q) { if (!手[q.印] && 印々.indexOf(q.印) < 0) 印々.push(q.印); }); }); if (!印々.length) return Promise.resolve([]);
    return Promise.all(印々.map(function (印) { return (出.読み口 ? Promise.resolve(出.読み口(印)).then(function (e) { return 覚える(印, e); }) : Promise.reject(new Error('読む口が無い'))).then(function () { return null; }, function () { return 印; }); })).then(function (a) { return a.filter(Boolean); });
  }
  function 後ろの絵(名) { return /^絵:[0-9a-f]{32}$/.test(名) && 手[String(名).slice(2)] || null; } // コマ.背景 = '絵:<印>'（描いてもらった背景）の時の絵。塊/宿の背景.js が 人のうしろに描く
  // 回した向き（01-02）: 置[i].傾・吹[i].傾・足し[i].傾・画[i].傾 = 度（右回りが正・-180〜180）。無い物は 0 で、前の漫画は 前のまま
  function 回して(g, x, y, 傾, f) { if (!傾) return f(); g.save(); g.translate(x, y); g.rotate(傾 * Math.PI / 180); g.translate(-x, -y); try { return f(); } finally { g.restore(); } }
  function 逆へ(x, y, 傾, px, py) { if (!傾) return [px, py]; var t = -傾 * Math.PI / 180, c = Math.cos(t), s = Math.sin(t), a = px - x, b = py - y; return [x + a * c - b * s, y + a * s + b * c]; }
  function 向きを(v) { v = Math.round(v); v = ((v + 180) % 360 + 360) % 360 - 180; return Math.abs(v) < 5 ? 0 : v; } // まっすぐの近くは ぴとっと 0 に
  function 覆う倍(傾, w, h) { var t = Math.abs(傾 || 0) * Math.PI / 180, c = Math.abs(Math.cos(t)), s = Math.abs(Math.sin(t)); return Math.max(c + s * h / w, c + s * w / h); } // 回しても 角に すき間が出ない大きさ
  function 中(q) { return !!手[q.印]; }
  function 所(q, x, y, w, h) { var 半 = Math.round(w / 2); return q.範囲 === '左' ? [x, y, 半, h] : q.範囲 === '右' ? [x + 半, y, w - 半, h] : [x, y, w, h]; }
  // 横の場所 fx（0〜1）にいる人が、絵の後ろに隠れるか
  function 隠す(k, fx) { return (k.画 || []).some(function (q) { return 中(q) && (q.範囲 === '全体' || (q.範囲 === '左') === (fx < 0.5)); }); }
  // 絵を その範囲いっぱいに（はみ出す分は x, y で選ぶ）。左右に分ける時は 間に白い すき間と 線
  function 測る(q, r) { var i = 手[q.印], s = Math.max(r[2] / i.width, r[3] / i.height) * Math.max(1, q.倍 || 1), w = i.width * s, h = i.height * s; return { x: r[0] + (r[2] - w) * (q.x == null ? 0.5 : q.x), y: r[1] + (r[3] - h) * (q.y == null ? 0.3 : q.y), w: w, h: h, 余x: r[2] - w, 余y: r[3] - h }; }
  function 描く(g, k, i, x, y, w, h, 線, 太, 記) {
    (k.画 || []).forEach(function (q, n) {
      if (!中(q)) return; var r = 所(q, x, y, w, h), a = 測る(q, r); g.save(); g.beginPath(); g.rect(r[0], r[1], r[2], r[3]); g.clip(); g.fillStyle = '#fff'; g.fillRect(r[0], r[1], r[2], r[3]); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; 回して(g, r[0] + r[2] / 2, r[1] + r[3] / 2, q.傾, function () { var 倍 = q.傾 ? 覆う倍(q.傾, r[2], r[3]) : 1, mx = r[0] + r[2] / 2, my = r[1] + r[3] / 2; g.drawImage(手[q.印], mx + (a.x - mx) * 倍, my + (a.y - my) * 倍, a.w * 倍, a.h * 倍); }); g.restore();
      if (q.範囲 !== '全体') { var m = x + Math.round(w / 2); g.save(); g.fillStyle = '#fff'; g.fillRect(m - 8, y, 16, h); g.fillStyle = 線; g.fillRect(m - 8 - 太, y, 太, h); g.fillRect(m + 8, y, 太, h); g.restore(); }
      if (記) 記.push({ 種: '画', コマ: i, 何: n, 範囲: q.範囲, x: r[0], y: r[1], w: r[2], h: r[3], 余x: a.余x, 余y: a.余y });
    });
  }
  Object.assign(出, { 回して: 回して, 逆へ: 逆へ, 向きを: 向きを, 整える: 整える, 入れる: 入れる, 外す: 外す, 覚える: 覚える, 用意: 用意, 隠す: 隠す, 描く: 描く, 後ろの絵: 後ろの絵, 写の字: 写の字, 写は: 写は, 人の印: 人の印, 絵: function (印) { return 手[印] || null; }, 有る: function (印) { return !!手[印]; }, 範囲々: 範囲々 });
  g0.コマの絵 = 出; if (typeof module === 'object' && module && module.exports) module.exports = 出;
})(typeof globalThis !== 'undefined' ? globalThis : window);
