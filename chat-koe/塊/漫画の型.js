// 漫画の型（版1）2026-12-28 セツナ（頼まれた事: 出来た漫画の形をしまって、次の漫画でも使い回す）
//  4コマの「形」だけを取り出す・別の漫画に当てる・小さい図にする。しまう・選ぶ・名前を変える・外す は 骨組みの部品 型の棚 が持つ
//  ・形 = { 組: 'よこ'|'たて', コマ: [{ 数（人の数）, 構図, 割, 地, 光, 置, 吹, 吹形, 足し, 頭（2人ぶんの字の頭。上は ''） }] }。せりふ・だれ・表情・背景・描いた絵は 入れない（漫画ごとの中身だから）
//  ・取る(場面, 記) → { 中身, 図 }。場面 = 見えている場所を書きとめた写し（漫画の編集の 固める のあと）、記 = 描いた時の場所の控え
//  ・当てる(場面, 形) → とばしたコマの番号。人の数がちがうコマは さわらない。せりふが長い時は、字を その分だけ小さくして はみ出さない
(function (g) {
  function 写す(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  function 丸(v) { return Math.round(v * 1000) / 1000; }
  function 組は(b) { return !b || !b.コマ ? '' : b.組 === 'よこ' ? 'よこ' : 'たて'; }
  function 長さ(t) { return Math.max.apply(null, String(t || '').split('\n').map(function (l) { return Array.from(l).length; })) || 1; } // いちばん長い行の字の数
  function 数は(k) { return Math.min(2, (k.言 || []).length); }
  function 取る(b, 記) {
    var コ = b.コマ.map(function (k) {
      var o = { 数: 数は(k), 長: k.言.slice(0, 2).map(function (r) { return 長さ(r.言葉); }) }; ['構図', '割', '地', '光', '置', '吹'].forEach(function (n) { if (k[n] != null) o[n] = 写す(k[n]); });
      if (k.言.some(function (r) { return r.吹形; })) o.吹形 = k.言.slice(0, 2).map(function (r) { return r.吹形 || ''; });
      o.頭 = k.言.slice(0, 2).map(function (r) { return r.頭 || ''; }); // せりふの字の頭（上・中・下）。この印が無い前の型は、当てても 字の頭に触らない
      if ((k.足し || []).length) o.足し = k.足し.map(function (q) { var p = 写す(q); p.長 = 長さ(p.言葉); delete p.言葉; return p; }); return o;
    });
    var 図 = b.コマ.map(function (k, i) {
      var c = 記.filter(function (o) { return o.種 === 'コマ' && o.コマ === i; })[0]; if (!c) return null; var x = function (v) { return 丸((v - c.x) / c.w); }, y = function (v) { return 丸((v - c.y) / c.h); };
      return { 比: 丸(c.h / c.w), 地: c.地 || '', 人: 記.filter(function (o) { return o.種 === '人' && o.コマ === i; }).map(function (o) { return [x(o.px), y(o.py), 丸(o.大 / c.w)]; }), 吹: 記.filter(function (o) { return (o.種 === '吹' || o.種 === '足') && o.コマ === i; }).map(function (o) { return [x(o.x), y(o.y), 丸(o.w / c.w), 丸(o.h / c.h)]; }) };
    }).filter(Boolean);
    return { 中身: { 組: 組は(b), コマ: コ }, 図: 図 };
  }
  // 横書きの長いせりふは、コマの半分ほど（しまった時にもっと広かったら その幅）に収まるまで 字を小さく。縦書きは 描く方が折り返す
  function 倍に(所, 前長, 言葉, よこ) { var o = 写す(所), 前 = o.倍 || 1; if (!よこ) return o; var 広 = Math.max(452, 50 * 前 * (前長 || 1)), v = Math.round(Math.max(0.5, Math.min(前, 広 / (50 * 長さ(言葉)))) * 100) / 100; if (v === 1) delete o.倍; else o.倍 = v; return o; }
  function 当てる(b, 形) {
    var とば = [], よこ = 組は(b) === 'よこ'; b.コマ.forEach(function (k, i) {
      var t = 形.コマ[i], 数 = 数は(k); if (!t || t.数 !== 数) { とば.push(i + 1); return; }
      ['構図', '割', '地', '光', '置', '吹'].forEach(function (n) { if (t[n] != null) k[n] = 写す(t[n]); else delete k[n]; });
      if (k.吹) k.吹 = k.吹.map(function (q, j) { return q && k.言[j] ? 倍に(q, (t.長 || [])[j], k.言[j].言葉, よこ) : q; });
      k.言.slice(0, 2).forEach(function (r, j) { var f = (t.吹形 || [])[j]; if (f) r.吹形 = f; else delete r.吹形; if (t.頭) { if (t.頭[j]) r.頭 = t.頭[j]; else delete r.頭; } });
      (k.足し || []).forEach(function (q, j) {
        var s = (t.足し || [])[j]; if (!s) return; var 外か = function (z) { return z.吹形 === '外の声'; }, p = 倍に(s, s.長, q.言葉, よこ); q.x = p.x; q.y = p.y; if (p.倍) q.倍 = p.倍; else delete q.倍; if (t.頭) { if (s.頭) q.頭 = s.頭; else delete q.頭; }
        if (外か(q) || 外か(s)) return; /* だれの声かは 変えない */ if (s.吹形) q.吹形 = s.吹形; if (s.先 != null && s.先 < 数) q.先 = s.先; else delete q.先;
      });
    }); return とば;
  }
  // 小さい図: 地の色・人は丸・吹き出しは白い四角
  function 図を描く(c, 型) {
    var l = 型.図 || [], W = 150, 間 = 5, 高 = l.reduce(function (n, k) { return n + Math.round(W * k.比) + 間; }, 間); c.width = W + 間 * 2; c.height = Math.max(高, 20); var q = c.getContext('2d'), y = 間, 地々 = g.よこ漫画 && g.よこ漫画.地々 || {};
    q.fillStyle = '#fff'; q.fillRect(0, 0, c.width, c.height); l.forEach(function (k) {
      var H = Math.round(W * k.比); q.save(); q.beginPath(); q.rect(間, y, W, H); q.clip(); q.fillStyle = 地々[k.地] ? 地々[k.地][0] : '#efe9df'; q.fillRect(間, y, W, H);
      k.人.forEach(function (p) { var x = 間 + W * p[0], z = y + H * p[1], r = Math.max(4, W * p[2] * 0.5); q.fillStyle = '#9a7b62'; q.beginPath(); q.arc(x, z, r, 0, 7); q.fill(); q.beginPath(); q.ellipse(x, z + r * 2.1, r * 1.3, r * 1.3, 0, 0, 7); q.fill(); });
      k.吹.forEach(function (p) { q.fillStyle = '#fff'; q.strokeStyle = '#333'; q.lineWidth = 1.5; q.beginPath(); q.rect(間 + W * p[0], y + H * p[1], W * p[2], H * p[3]); q.fill(); q.stroke(); }); q.restore(); q.strokeStyle = '#333'; q.lineWidth = 1; q.strokeRect(間 + 0.5, y + 0.5, W - 1, H - 1); y += H + 間;
    });
  }
  var 物 = { 組は: 組は, 取る: 取る, 当てる: 当てる, 図を描く: 図を描く }; g.漫画の型 = 物; if (typeof module === 'object' && module.exports) module.exports = 物;
})(typeof window === 'object' ? window : globalThis);
