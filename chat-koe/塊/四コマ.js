// 四コマ（12-23 けんじ「ゆるーい日常漫画みたいになったら楽しいなぁ」→「漫画調にできる？ 常に同じ表情になっちゃう」「4コマ縦の方が好きだな」「掲示板のそのまんまスクショみたいな感じで出すのも面白いね」「型が決まって発信したら」）
//  お外様スレ1本（塊/お外様の形.js の 読む の返し）を、X に出せる絵にする。型は3つ
//   ・縦4コマ: 描く(canvas, 本)      1080×1440。上から下へ。吹き出しは縦書きで、右から左に読む。顔は 塊/漫画の顔.js（12の表情）
//   ・掲示板風: 掲示板(canvas, 本)   幅1080。レスの数で高さが変わる（1440まで。多い時は字と間を小さくする）。レスごとに表情がつく
//   ・グループチャット風: グループ(canvas, 本)   同じ。だれが言ったかと、表情の顔が左に並ぶ
//   ・場面を描く(canvas, 場面) … 塊/場面の形.js の1つを、形を見て上のどれかで描く
//   ・一場面(canvas, 名の列)         1200×675。みんなが並ぶ横長の絵
//  ・宿の5人は 塊/正装の顔.js（正装の立ち絵に、表情だけ描き足す。12-23 けんじ「全部正装がいいね」）。旅の3人と、絵が読めなかった時は 塊/漫画の顔.js（線と形だけの丸い絵）
//  ・怒り・汗・？・♪ のような印は出さない（12-23 けんじ「位置がちょっと不自然…一旦なしに」）。お金はかからない・毎回同じ顔で出る
//  ・人の置き方は 塊/構図.js の引き出し（1本の中で同じ構図を2回使わない）、うしろは 塊/宿の背景.js（白黒）、題は つるし看板。コマに 構図・背景・割・描 を書けば、自分で決められる
//  ・絵の下に ただし書きは入れない（12-23 けんじ「なくてよい」）。作り話か（作り話か の返し）は、投稿の文の方に書く
(function (g0) {
  var 顔 = g0.漫画の顔; if (!顔 && typeof require === 'function') 顔 = require('./漫画の顔.js');
  var 正 = g0.正装の顔; if (!正 && typeof require === 'function') 正 = require('./正装の顔.js');
  var 構 = g0.構図; if (!構 && typeof require === 'function') 構 = require('./構図.js');
  var 道具;
  function 正装か(n) { return !!(正 && 正.有る(n)); }
  // 使う子の絵を読んでから描く
  // 宿の5人は 立ち絵で描く。絵が読めなかった時は 丸い絵で代わりにせず、描くのをやめる（次に開いた時に もう一度。12-23 夜 けんじ「アイコンのところをキャラ絵をベースに」）
  // 一枚絵（茶色の細い線＋水彩ふうの影）で描く時は、枠・背景・字の 黒と灰色も 茶色に寄せる。色の設定だけを横取りする（白と、色のあるものは そのまま）
  var 茶の段 = [[0, [74, 48, 40]], [0.45, [158, 134, 120]], [0.8, [222, 208, 196]], [0.93, [246, 240, 232]], [1, [255, 255, 255]]];
  function 茶(v, 白地) {
    var m = typeof v === 'string' && /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(v); if (!m) return v; var h = m[1].length === 3 ? m[1].replace(/./g, '$&$&') : m[1], c = [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); }); if (Math.max.apply(null, c) - Math.min.apply(null, c) > 26) return v;
    var L = Math.max(0, ((c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11) / 255 - 0.1) / 0.9), i = 1; if (白地) L = L > 0.8 ? 1 : Math.min(1, 0.22 + L * 0.95); while (i < 4 && L > 茶の段[i][0]) i++; var a = 茶の段[i - 1], b = 茶の段[i], t = Math.min(1, (L - a[0]) / (b[0] - a[0])); return 'rgb(' + a[1].map(function (x, j) { return Math.round(x + (b[1][j] - x) * t); }).join(',') + ')';
  }
  function 色を寄せる(c, 要る) {
    var g = c.getContext('2d'); ['fillStyle', 'strokeStyle'].forEach(function (n) { delete g[n]; if (!要る) return; var p = Object.getPrototypeOf(g), d; while (p && !(d = Object.getOwnPropertyDescriptor(p, n))) p = Object.getPrototypeOf(p); if (d && d.set) Object.defineProperty(g, n, { configurable: true, get: function () { return d.get.call(g); }, set: function (v) { d.set.call(g, 茶(v, g.白地)); } }); });
  }
  // 出ている子が全員 白黒漫画の時: 描き終わった紙を まるごと 白・灰・黒にする。もとから灰色の所（白黒漫画の人の網かけ）は そのまま残す。茶色の線は黒へ、うちの人間の赤い頭は うすい灰、革の服は こい灰（線が読める明るさに分ける）
  var 灰の段 = [[70, 40], [100, 95], [125, 150], [150, 205], [175, 222], [200, 245]], 黒の表 = null;
  function 白黒に(c) {
    if (!黒の表) { 黒の表 = [new Uint8Array(256), new Uint8Array(256)]; for (var v = 0; v < 256; v++) { 黒の表[0][v] = Math.round(Math.pow(Math.max(0, Math.min(1, (v - 62) / 174)), 0.8) * 255); var i = 1; while (i < 灰の段.length - 1 && v > 灰の段[i][0]) i++; var a = 灰の段[i - 1], b = 灰の段[i], t = Math.max(0, Math.min(1, (v - a[0]) / (b[0] - a[0]))); 黒の表[1][v] = Math.round(a[1] + (b[1] - a[1]) * t); } }
    var g = c.getContext('2d'), d = g.getImageData(0, 0, c.width, c.height), p = d.data, 素 = 黒の表[0], 赤 = 黒の表[1]; for (var n = 0; n < p.length; n += 4) { if (Math.max(p[n], p[n + 1], p[n + 2]) - Math.min(p[n], p[n + 1], p[n + 2]) < 3) continue; var L = (p[n] * 77 + p[n + 1] * 151 + p[n + 2] * 28) >> 8; p[n] = p[n + 1] = p[n + 2] = p[n] - p[n + 2] > 62 && L > 70 ? 赤[L] : 素[L]; } g.putImageData(d, 0, 0); return c;
  }
  // 柄 = 場面.絵柄 { だれ: '白黒漫画' }（書いてない子は いまの絵）。絵が1枚でも無ければ 描かずに 名を出して止める（だまって別の絵にしない）。宿の中 = うしろに宿が見える絵（4コマと一場面）。その時だけ 背景の絵も読む
  //  読む物は 先に全部待つ。中 は 待たずに描ききる事（画風は 描く間だけの共通の状態なので、中 で待つと 描き終わる前に戻り、同時に描いた別の絵とも混ざる）
  function 揃えて(列, 中, c, 宿の中, 柄) {
    柄 = 柄 || 'カラー'; var 全白 = !!正 && 正.全員白黒(列, 柄), 色漫 = !!正 && 列.some(function (q) { return 正.人の柄(q[0] === 'けんじ' ? 主 : q[0], 柄) === 'カラー漫画'; }), 名々 = 列.map(function (q) { return q[0]; }), 止 = function (無) { if (無.length && !出方.丸でもよい) throw 正.足りないよ(無); };
    return (正 ? 正.用意(名々) : Promise.resolve()).then(function () { if (!正) return { そろった: false, 無: [] }; 止(名々.filter(function (n, i) { return 名々.indexOf(n) === i && 正.人[n] && !正.有る(n); }).map(function (n) { return n + 'の立ち絵'; })); return 正.絵を選ぶ(列, 柄); }).then(function (選) {
      止(選.無); var 一枚 = 選.そろった; return (一枚 && 宿の中 ? 背景.用意(正.読む) : Promise.resolve(null)).then(function (背無) {
        止((背無 || []).map(function (n) { return '背景の「' + n + '」'; })); if (c) 色を寄せる(c, 一枚 && !色漫); 背景.使う(!!背無 && !背無.length); if (正) 正.絵柄にする(柄, 一枚); var r; try { r = 中(); } finally { if (正) 正.絵柄にする('カラー', false); }
        return Promise.resolve(r).then(function (x) { return c && 全白 ? 白黒に(c) : x; }); }); });
  }
  var 出方 = g0.四コマの出方 || { 丸でもよい: false }, 宿の名 = ''; // 宿の名 = 絵に入れる名前（空なら入れない。12-23 夜 けんじ「外しとこうか」）
  var 人間 = g0.うちの人間; if (!人間 && typeof require === 'function') 人間 = require('./うちの人間.js');
  var 画 = g0.コマの絵; if (!画 && typeof require === 'function') 画 = require('./コマの絵.js');
  var 背景 = g0.宿の背景; if (!背景 && typeof require === 'function') 背景 = require('./宿の背景.js');
  var 主 = 'うちの人間'; function 主か(n) { return n === 主 || n === 'けんじ'; } // けんじ は、絵の中では いつも「うちの人間」
  var 幅 = 1080, 高 = 1440, 線 = 顔.線, 塗 = 顔.塗, 引 = 顔.引, 丸 = 顔.丸, 字体 = '"Zen Maru Gothic","Hiragino Maru Gothic ProN","Kosugi Maru","Noto Sans JP",sans-serif';
  var 名の色 = { 愛莉: '#2f7d5b', 奈央: '#33507f', ミスト: '#7b67a8', ヒナタ: '#6f7c1f', セツナ: '#2d7f95', ゴウ: '#b5452a', ロジ: '#46617a', スイ: '#8d7526', うちの人間: '#a8503f', けんじ: '#a8503f' }, 旅 = { ゴウ: 1, ロジ: 1, スイ: 1 };
  function 書(g, t, x, y, 大, 色, 揃, 太) { g.font = (太 || 700) + ' ' + 大 + 'px ' + 字体; g.fillStyle = 色 || 線; g.textAlign = 揃 || 'left'; g.textBaseline = 'middle'; g.fillText(t, x, y); }
  function 角丸(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  // 日本語の折り返し: 言葉の切れ目で、行の長さがそろうように折る（短い ひらがな・数え方・句読点は 前の言葉に付ける）
  function 節に(文) { var 列; try { 列 = Array.from(new Intl.Segmenter('ja', { granularity: 'word' }).segment(文)).map(function (x) { return x.segment; }); } catch (e) { 列 = Array.from(文); } var 出 = []; 列 = 列.join('\u0001').replace(/した\u0001い(?=\u0001?(?:な|く|け|と|の|ん|し|ぞ|よ|ね))/g, '\u0001したい').replace(/([いなの])\u0001くらい/g, '$1くらい').split(/\u0001+/).filter(Boolean); 列.forEach(function (w) { var n = 出.length - 1, p = 出[n]; if (p && (/^[、。！？!?」』）…〜♪ー]+$/.test(w) || (!/[、。！？!?…」』]$/.test(p) && (/[0-9０-９一二三四五六七八九十「『（]$/.test(p) || /^[っゃゅょッャュョぁぃぅぇぉ]/.test(w) || (/っ$/.test(p) && /^[ぁ-ん]/.test(w)) || /^(?:た|て|ん|ね|よ|ぞ)$/.test(w) || (/^(?:だけ|です|ます|のね|よね)$/.test(w) && p.length <= 5) || (/^[ぁ-んー]{1,2}$/.test(w) && p.length <= 4 && !(/[^ぁ-ん][をにが]$/.test(p) && !/^(?:は|も|の|と|ね|よ|さ|て)$/.test(w))))))) 出[n] += w; else 出.push(w); }); return 出; }
  function 折る(長さ, 文, w, 最大) { // 長さ(字) と w は同じ物さしで
    var 節 = 節に(文), 長 = function (a, b) { return 長さ(節.slice(a, b).join('')); }, 良 = null, 一字 = 長さ('あ'); if (節.some(function (s) { return 長さ(s) > w; })) return null;
    for (var 行数 = 1; 行数 <= 最大 && !良; 行数++) (function 試す(始, 残, 列) { if (残 === 1) { if (長(始, 節.length) > w) return; var L = 列.concat([[始, 節.length]]), 幅々 = L.map(function (q) { return 長(q[0], q[1]); }), 差 = Math.max.apply(null, 幅々) - Math.min.apply(null, 幅々) + (L.length > 1 && 幅々[L.length - 1] <= 一字 * 1.5 ? 999 : 0); L.slice(0, -1).forEach(function (q) { if (/[、。！？!?…]$/.test(節[q[1] - 1])) 差 -= w * 0.35; }); if (!良 || 差 < 良.差) 良 = { 差: 差, L: L }; return; } for (var e = 始 + 1; e <= 節.length - 残 + 1; e++) { if (長(始, e) > w) break; 試す(e, 残 - 1, 列.concat([[始, e]])); } })(0, 行数, []);
    return 良 && 良.差 < 900 && 良.L.map(function (q) { return 節.slice(q[0], q[1]).join(''); });
  }
  function 切る(文, n) { var a = Array.from(文), 出 = []; while (a.length) { var k = Math.min(n, a.length); while (k > 2 && a[k] && /[、。！？!?」』）ーっゃゅょッャュョ♪…]/.test(a[k])) k--; 出.push(a.splice(0, k).join('')); } return 出; }
  // ── 縦書きの組み方の決まり（12-23 けんじ「3点リーダーの位置がずれてる」「読みやすい感じに整え直して」）
  //  ・… は 列のまんなかに、縦に3つの点（間は どこも同じ。……も つながる）。・ も列のまんなか
  //  ・！？ !! 2けたの数字と AI は 1字分に並べる（縦中横）。ー〜「」は横に倒し、、。は右上、小さい字は少し右上へ
  //  ・行が変わるのは、文の切れ目 → 読点 → 言葉の切れ目 の順に選ぶ。言葉の途中では変えない。行のおわりの 、。 と はじめの「 は、行の外にはみ出してよい
  //  ・字の大きさは、4コマの中で そろえる（どうしても入らない長いせりふだけ、少し小さく）。言葉に \n があれば、そこで必ず変える
  function 字々(t) { return String(t).match(/[！？!?]{2}|(?<![0-9])[0-9]{2}(?![0-9])|(?<![A-Za-z])[A-Z]{2}(?![A-Za-z])|[\s\S]/gu) || []; }
  function 縦の長さ(t) { var a = 字々(t), n = a.length; if (n > 1 && /[、。]/.test(a[n - 1])) n -= 0.85; if (a.length > 1 && /[「『]/.test(a[0])) n -= 0.45; return n; }
  function 縦の行(g, 行, x, y, 大, 送り) {
    g.font = '700 ' + 大 + 'px ' + 字体; g.fillStyle = 線; g.textAlign = 'center'; g.textBaseline = 'middle'; var a = 字々(行), 上 = a.length > 1 && /[「『]/.test(a[0]) ? 0.45 : 0, 点 = function (cy, r) { g.beginPath(); g.arc(x, cy, r, 0, 7); g.fill(); };
    a.forEach(function (c, i) { var cy = y + 送り * (i + 0.5 - 上);
      if (/[…‥]/.test(c)) return [-1, 0, 1].forEach(function (k) { 点(cy + k * 送り / 3, 大 * 0.062); });
      if (c === '・') return 点(cy, 大 * 0.085);
      if (/^[！？!?]{2}$/.test(c)) { Array.from(c).forEach(function (q, k) { g.save(); g.translate(x + (k ? 1 : -1) * 大 * 0.24, cy); g.scale(0.66, 1); g.fillText(/[！!]/.test(q) ? '！' : '？', 0, 0); g.restore(); }); return; }
      if (/^(?:[0-9]{2}|[A-Z]{2})$/.test(c)) { g.save(); g.translate(x, cy); g.scale(0.86, 1); g.fillText(c, 0, 0); g.restore(); return; }
      if (/[ー〜～―「」『』（）()]/.test(c)) { g.save(); g.translate(x, cy); g.rotate(Math.PI / 2); g.fillText(c, 0, 0); g.restore(); } else if (/[、。]/.test(c)) g.fillText(c, x + 大 * 0.62, cy - 大 * 0.6); else if (/[ぁぃぅぇぉっゃゅょァィゥェォッャュョ]/.test(c)) g.fillText(c, x + 大 * 0.1, cy - 大 * 0.1); else g.fillText(c, x, cy); });
  }
  // 言葉と言葉のあいだで 行を変える時の「読みにくさ」。0=文の切れ目 … 3=ことばの途中（ほかに道が無い時だけ）
  var 頭になる = /^(?:これ|それ|あれ|どれ|ここ|そこ|もう|まだ|でも|ただ|まあ|ねえ|あの|その|この|どの|なん|うち|すぐ|ちょ|もっ|さあ|じゃあ|つまり|いつ|たぶん|きっと|ずっと|さすが|さっき|みんな|やっぱ|そのまま|はしゃ|やば|でき|わか)/;
  function 境(前, 次) {
    if (/[。！？!?…♪]$/.test(前)) return 0; if (/、$/.test(前)) return 0.15; if (/・$/.test(前) || /^・/.test(次)) return 3; if (/[」』]$/.test(前)) return /^(?:って|と|は|が|を|に|で|の|も|だ|へ|や)/.test(次) ? 2.5 : 0.6;
    if (/^[「『]/.test(次)) return 0.7; if (/[「『]$/.test(前)) return 4; if (頭になる.test(次)) return /の$/.test(前) ? 1.6 : 0.9;
    if (/^(?:た|て|の|ね|よ|な|さ|ぞ|だ|る|れ|ら|り|ない)/.test(次)) return 4; if (/^[ぁ-ん]/.test(次)) return /[にをがはでともへ]$/.test(前) && Array.from(次).length > 1 ? 1.2 : 3; return /の$/.test(前) ? 1.7 : /[ぁ-ん]$/.test(前) ? 0.9 : 1.8;
  }
  // 1つのせりふを、1行 n字までで折る。{行, 損}。損は 小さいほど読みやすい
  function 縦に折る(文, n, 最大) {
    var 全 = [], 損 = 0, だめ = false; String(文).split('\n').forEach(function (段) { var 節 = []; 節に(段).forEach(function (w) { var p = 節[節.length - 1]; if (p && (/・$/.test(p) || /^・/.test(w)) && 縦の長さ(p + w) <= n) 節[節.length - 1] += w; else 節.push(w); }); var 良 = null; if (!節.length) return;
      (function 試す(始, 行, 点) { if (良 && 点 >= 良.点 || 行.length > 最大) return; if (始 === 節.length) { var 長 = 行.map(縦の長さ), 計 = 点 + 行.filter(function (t) { return 行.length > 1 && 縦の長さ(t) <= 2 && !/[、。！？!?…♪]$/.test(t); }).length * 0.9 + (Math.max.apply(null, 長) - Math.min.apply(null, 長)) / n * 0.4 + (行.length > 1 && 長[長.length - 1] <= 1.2 ? 2 : 0); if (!良 || 計 < 良.点) 良 = { 点: 計, 行: 行 }; return; }
        for (var e = 節.length; e > 始; e--) { var t = 節.slice(始, e).join(''); if (縦の長さ(t) > n) continue; 試す(e, 行.concat([t]), 点 + (e < 節.length ? 境(t, 節[e]) + 0.1 : 0)); } })(0, [], 0);
      if (!良) { だめ = true; return; } 全 = 全.concat(良.行); 損 += 良.点; });
    return だめ || !全.length || 全.length > 最大 ? null : { 行: 全, 損: 損 };
  }
  function 組む(文, 大, 高さ, 幅さ) { var 送り = 大 * 1.02, 列幅 = 大 * 1.34, r = 縦に折る(文, (高さ - 38) / 送り, Math.max(1, Math.floor((幅さ - 42) / 列幅))); return r && { 行: r.行, 損: r.損, 大: 大, 送り: 送り, 列幅: 列幅, w: r.行.length * 列幅 + 42, h: Math.max.apply(null, r.行.map(縦の長さ)) * 送り + 38 }; }
  // 4コマ全部のせりふが、そろって読みやすくなる字の大きさ。場 = [{文, 高, 幅}]
  function そろう大きさ(場) { 場 = 場.filter(function (q) { return 組む(q.文, 30, q.高, q.幅); }); var 良 = null; for (var 大 = 42; 大 >= 30; 大--) { var 計 = (42 - 大) * 0.03 * 場.length, 入 = 場.every(function (q) { var r = 組む(q.文, 大, q.高, q.幅); if (r) 計 += r.損; return r; }); if (入 && (!良 || 計 < 良.計)) 良 = { 大: 大, 計: 計 }; } return 良 ? 良.大 : 30; }
  function 吹き出しを測る(文, 高さ, 幅さ, 大きさ) {
    var 下 = Math.min(24, 大きさ || 40); for (var 大 = 大きさ || 40; 大 >= 下; 大--) { var r = 組む(文, 大, 高さ, 幅さ); if (r) return r; }
    大 = 下; var 送り = 大 * 1.02, 列幅 = 大 * 1.34, L = 切る(String(文).replace(/\n/g, ''), Math.floor((高さ - 38) / 送り)); return { 行: L, 大: 大, 送り: 送り, 列幅: 列幅, w: L.length * 列幅 + 42, h: Math.max.apply(null, L.map(縦の長さ)) * 送り + 38 };
  }
  // 形: 丸（ふつう）・ギザ（あわて・きらきら）・もや（しょんぼり・ためいき・ねむい）
  // 吹形（作業場で選んだ種類。無ければ 表情に合わせる）: ふつう・ギザギザ・もくもく・四角・点線・枠なし
  var 吹形々 = ['ふつう', 'ギザギザ', 'もくもく', '四角', '点線', '枠なし', '外の声']; // 外の声 = コマの外にいる うちの人間の声（クリーム色の四角。12-27）
  function 雲(g, x, y, w, h) { // まわりを ふくらみの列で囲む
    var r = Math.min(30, w / 3, h / 3), 点 = [], 横 = Math.max(2, Math.round((w - r) / 40)), 縦 = Math.max(2, Math.round((h - r) / 40)), i; for (i = 0; i < 横; i++) 点.push([x + r / 2 + (w - r) * i / 横, y]); for (i = 0; i < 縦; i++) 点.push([x + w, y + r / 2 + (h - r) * i / 縦]); for (i = 0; i < 横; i++) 点.push([x + w - r / 2 - (w - r) * i / 横, y + h]); for (i = 0; i < 縦; i++) 点.push([x, y + h - r / 2 - (h - r) * i / 縦]);
    g.beginPath(); 点.forEach(function (p, i) { var q = 点[(i + 1) % 点.length], dx = q[0] - p[0], dy = q[1] - p[1], 長 = Math.hypot(dx, dy) || 1, 出 = 長 * 0.42; if (!i) g.moveTo(p[0], p[1]); g.bezierCurveTo(p[0] + dy / 長 * 出, p[1] - dx / 長 * 出, q[0] + dy / 長 * 出, q[1] - dx / 長 * 出, q[0], q[1]); }); g.closePath();
  }
  // ふちの点の並び（角の丸い箱）。体としっぽを1つの形にして、ふちを1本で引くために使う（01-01）
  function 箱の点(x, y, w, h, r) { var 点 = [], 角 = function (cx, cy, a) { for (var i = 0; i <= 8; i++) { var t = a + i * Math.PI / 16; 点.push([cx + Math.cos(t) * r, cy + Math.sin(t) * r]); } }; r = Math.min(r, w / 2, h / 2); 角(x + w - r, y + r, -Math.PI / 2); 角(x + w - r, y + h - r, 0); 角(x + r, y + h - r, Math.PI / 2); 角(x + r, y + r, Math.PI); return 点; }
  function 細かく(点) { var 出 = []; 点.forEach(function (p, i) { var q = 点[(i + 1) % 点.length], n = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 5)); for (var k = 0; k < n; k++) 出.push([p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n]); }); return 出; }
  // 点の並びの 根 にいちばん近い所を 半 ずつ切って、先 をはさむ。並びは1つの輪のまま
  function 尾を足す(点, 根, 先, 半) { 点 = 細かく(点); var 長 = 点.length, 近 = 0, 最 = 1e9, i, j, 道, d; 点.forEach(function (p, n) { d = Math.hypot(p[0] - 根[0], p[1] - 根[1]); if (d < 最) { 最 = d; 近 = n; } }); var 進 = function (向) { 道 = 0; for (j = 近, i = 0; i < 長 / 3 && 道 < 半; i++) { var q = (j + 向 + 長) % 長; 道 += Math.hypot(点[q][0] - 点[j][0], 点[q][1] - 点[j][1]); j = q; } return j; }, 前 = 進(-1), 後 = 進(1), 出 = [先]; for (j = 後; ; j = (j + 1) % 長) { 出.push(点[j]); if (j === 前) break; } return 出; }
  // まん中から 先 へ引いた線が 箱のふちと交わる所。先 が箱の中なら null（しっぽなし）
  function 尾の根(b, x, y, 先x, 先y) { var mx = x + b.w / 2, my = y + b.h / 2, dx = 先x - mx, dy = 先y - my, 率 = Math.max(Math.abs(dx) / (b.w / 2), Math.abs(dy) / (b.h / 2)); return 率 <= 1.04 ? null : [mx + dx / 率, my + dy / 率]; }
  // 手で決めたしっぽ。尾 = {x, y}（コマの幅と高さを1とした数）・'口'（話す子の口元へ）・'なし'。無ければ undefined（前と同じ）
  function 尾の先(尾, b, bx, by, 人, 枠) {
    if (!尾) return undefined; if (尾 === 'なし') return null; if (尾 !== '口') return 尾の根(b, bx, by, 枠.x + 枠.w * 尾.x, 枠.y + 枠.h * 尾.y) && [枠.x + 枠.w * 尾.x, 枠.y + 枠.h * 尾.y];
    if (!人) return null; var tx = 人.px, ty = 人.py + 人.大 * 0.16, 根 = 尾の根(b, bx, by, tx, ty); if (!根) return null; var dx = tx - 根[0], dy = ty - 根[1], 遠 = Math.hypot(dx, dy) || 1, 出 = Math.max(Math.min(26, 遠), Math.min(遠 - 人.大 * 0.36, 枠.w * 0.4)); return [根[0] + dx / 遠 * 出, 根[1] + dy / 遠 * 出];
  }
  function 尾の無い形(吹形) { return 吹形 === '外の声' || 吹形 === '枠なし'; }
  // 手 = true は、手で決めた先（どの向きへも出せる。四角にも付く）
  function 吹き出し(g, b, x, y, 先x, 先y, 表情, 吹形, 手) { if (吹形 === '外の声') { g.save(); g.lineJoin = 'round'; g.lineWidth = 8; g.strokeStyle = 線; g.fillStyle = '#FFF6D6'; 角丸(g, x, y, b.w, b.h, 8); g.stroke(); g.fill(); 吹きの字(g, b, x, y); g.restore(); return; } if (吹形 === '枠なし') { g.save(); g.shadowColor = '#fff'; g.shadowBlur = 12; for (var n = 0; n < 5; n++) 吹きの字(g, b, x, y); g.restore(); 吹きの字(g, b, x, y); return; } if (吹形 === '四角' && !手) 先x = null; var 尾なし = 先x == null; if (尾なし) { 先x = x; 先y = y + b.h / 2; }
    var cx = x + b.w / 2, cy = y + b.h / 2, 形 = 吹形 === 'もくもく' ? 'もや' : 吹形 === 'ギザギザ' ? 'ギザ' : 吹形 ? '丸' : /あわて|きらきら|おどろく|ひええ|ぎくっ/.test(表情) ? 'ギザ' : /しょんぼり|ためいき|ねむい|なく|こまる/.test(表情) ? 'もや' : '丸', 右 = 先x > cx, 根x = 右 ? x + b.w - 14 : x + 14, 根y = Math.max(y + 46, Math.min(y + b.h - 46, 先y + 6));
    var 根 = 尾なし ? null : 手 ? 尾の根(b, x, y, 先x, 先y) : [右 ? x + b.w : x, 根y]; if (!根) 尾なし = true;
    var 体 = function () { if (吹形 === 'もくもく') return 雲(g, x + 4, y + 4, b.w - 8, b.h - 8); var 点 = 形 !== 'ギザ' && 箱の点(x, y, b.w, b.h, 吹形 === '四角' ? 5 : Math.min(46, b.w / 2.2)), n = Math.round((b.w + b.h) / 26); if (!点) { 点 = []; for (var i = 0; i < n * 2; i++) { var a = i * Math.PI / n, c = Math.cos(a), s = Math.sin(a), e = 0.36, k = i % 2 ? 1 : 1.09 + (i % 4 ? 0.03 : 0); 点.push([cx + Math.sign(c) * Math.pow(Math.abs(c), e) * b.w / 2 * k, cy + Math.sign(s) * Math.pow(Math.abs(s), e) * b.h / 2 * (i % 2 ? 1 : 1.05)]); } } if (!尾なし && 形 !== 'もや') 点 = 尾を足す(点, 根, [先x, 先y], 17); g.beginPath(); 点.forEach(function (p, i) { g[i ? 'lineTo' : 'moveTo'](p[0], p[1]); }); g.closePath(); };
    g.save(); g.lineJoin = 'round'; g.lineWidth = 8; g.strokeStyle = 線; g.fillStyle = '#fff'; if (吹形 === '点線') g.setLineDash([13, 9]); 体(); g.stroke(); g.setLineDash([]); g.fill(); if (形 === 'もや' && !尾なし && 手) { [[0.35, 9], [0.72, 6], [1, 4]].forEach(function (q) { 丸(g, 根[0] + (先x - 根[0]) * q[0], 根[1] + (先y - 根[1]) * q[0], q[1], '#fff', 4); }); } else if (形 === 'もや' && !尾なし) { 丸(g, 根x + (先x - 根x) * 0.4, 根y + 14, 9, '#fff', 4); 丸(g, 根x + (先x - 根x) * 0.75, 根y + 22, 6, '#fff', 4); }
    吹きの字(g, b, x, y); g.restore();
  }
  function 吹きの字(g, b, x, y) { if (b.書く) return b.書く(g, x, y); var 寄 = b.頭 === '中' ? 0.5 : b.頭 === '下' ? 1 : 0; b.行.forEach(function (t, i) { 縦の行(g, t, x + b.w / 2 + (b.行.length / 2 - i - 0.5) * b.列幅, y + 19 + Math.max(0, b.h - 38 - 縦の長さ(t) * b.送り) * 寄, b.大, b.送り); }); } // 頭: 字の並びを 上（無ければ これ）・中・下 にそろえる
  function 吹き出しの見本(c, 形) { c.width = c.height = 96; var g = c.getContext('2d'); g.fillStyle = '#e4e1ea'; g.fillRect(0, 0, 96, 96); g.lineJoin = g.lineCap = 'round'; 吹き出し(g, { 行: [], w: 54, h: 68, 大: 20, 列幅: 24, 送り: 20 }, 28, 12, 形 === '四角' || 形 === '枠なし' || 形 === '外の声' ? null : 8, 66, 'ふつう', 形); if (形 === '枠なし') { g.fillStyle = '#fff'; g.fillRect(24, 14, 48, 68); } g.strokeStyle = 線; g.lineWidth = 5; g.beginPath(); [44, 64].forEach(function (x) { g.moveTo(x, 30); g.lineTo(x, x === 64 ? 62 : 50); }); g.stroke(); }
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
  道具 = { 網: 網, 集中線: 集中線, 花: 花, 丸: 丸 };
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
  // ── 1コマ。構図（塊/構図.js の引き出し）が、人の場所・背景・吹き出しの帯を持っている。家具の話（椅子・棚など）だけは、家具のとなりに立つ
  var 家具つき = { 1: { 割: function (i) { return [i === 2 ? 構.左帯(0.03, 0.40, [0.455, 0.62], 0.35, 'c') : 構.右帯(0.60, 0.97, [0.565, 0.62], 0.35)]; }, 描: function (P, 物, i) { 構.景(P, 1.3, [i === 2 ? 0.7 : 0.4, 0.5]); 置く(P, 物, i === 2 ? 0.88 : 0.15, 22); 構.人(P, P.役[0], { x: i === 2 ? 0.60 : 0.44, 上: 0.03, 大: 222, 向: i === 2 ? -1 : 1 }); } },
    2: { 割: function () { return 構.々.並び.割; }, 描: function (P, 物) { var 絵 = 背景.絵か(), 離 = 絵 ? 0.052 : 0, 上 = 絵 ? 0.17 : 0.03, 大 = 絵 ? 184 : 218; 構.景(P, 1.3, [0.5, 0.5]); 置く(P, 物, 0.5, 絵 ? 44 : 30, 絵 ? 0.86 : 1); 構.人(P, P.役[1], { x: 0.365 - 離, 上: 上, 大: 大, 向: 1 }); 構.人(P, P.役[0], { x: 0.635 + 離, 上: 上, 大: 大, 向: -1 }); } } };
  function 置く(P, 物, fx, 上げ, 倍) { // 家具は 2人のうしろの床にある大きさ。背景の絵の時は、髪で隠れないように 2人を離す
    var g = P.g; g.save(); g.translate(P.x + P.w * fx, P.y + P.h - 上げ); g.scale(1.12 * (倍 || 1), 1.12 * (倍 || 1)); g.lineJoin = g.lineCap = 'round'; 物(g); g.restore(); }
  function 帯々(k, i, 名) { if (k.割) return k.割; var 物 = 名 === '家具' && 家具(k.絵)[0]; return 物 ? 家具つき[Math.min(2, k.言.length)].割(i) : 構.々[名].割; }
  function 帯の幅(q, w) { return (q.帯[1] - q.帯[0]) * w; }
  function コマを描く(g, 本, i, x, y, w, h) {
    var k = 本.コマ[i], 名 = 本.構図[i], 割 = 帯々(k, i, 名), P = { g: g, x: x, y: y, w: w, h: h, 役: k.役 || k.言.slice(0, 2), 場所: k.背景 || 本.背景[i], 道具: 道具, 本: 本, 置: k.置, 記: [], 隠す: 画.隠す(k, 0) || 画.隠す(k, 1) ? function (fx) { return 画.隠す(k, fx); } : null }, 半 = P.隠す && !(画.隠す(k, 0) && 画.隠す(k, 1)), 物 = 名 === '家具' && 家具(k.絵)[0]; if (半) P.寄せる = function (fx) { return fx < 0.5 ? Math.min(fx, 0.37) : Math.max(fx, 0.63); }; /* 半分だけ絵の時、もう半分の人は 境目から離す */ g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.lineJoin = g.lineCap = 'round'; g.fillStyle = '#fff'; g.fillRect(x, y, w, h);
    if (k.描) k.描(P); else if (物) 家具つき[P.役.length].描(P, 物, i); else 構.々[名].描(P);
    var 画記 = []; 画.描く(g, k, i, x, y, w, h, 線, 5, 画記); // 描いてもらった四角い絵（12-28）。人の絵の上、吹き出しの下
    g.restore(); g.lineWidth = 6; g.lineJoin = 'miter'; g.strokeStyle = 線; g.strokeRect(x, y, w, h); if (k.はみ出す) k.はみ出す(P); g.save(); g.beginPath(); g.rect(x + 3, y + 3, w - 6, h - 6); g.clip();
    // 吹[何番目] = { x, y } があれば、吹き出しのまん中を そこに置く。人か吹き出しを手で動かしたコマは、しっぽを その人の口もとへ向ける
    本.記.push({ 種: 'コマ', コマ: i, x: x, y: y, w: w, h: h, 構図: 名 }); P.記.forEach(function (o) { o.コマ = i; if (o.種 === '人') { o.px = x + w * o.x; o.py = y + h * o.y; if (o.隠) { o.px = x + w * ((k.画[0] || {}).範囲 === '全体' ? 0.5 : o.x < 0.5 ? 0.25 : 0.75); o.py = y + h * 0.42; o.大 = Math.min(o.大, h * 0.7); } } 本.記.push(o); }); 本.記 = 本.記.concat(画記);
    function 人を(j) { return P.記.filter(function (o) { return o.種 === '人' && o.何 === j; })[0]; }
    function 口もと(人所, bx, by, b) { var 右 = bx + b.w / 2 > 人所.px, 口x = 人所.px + (右 ? 1 : -1) * 人所.大 * 0.4, 口y = 人所.py + 人所.大 * 0.16, 端 = 右 ? bx : bx + b.w, 遠 = Math.abs(口x - 端), 限 = w * 0.2; if (遠 > 限) { 口y = by + b.h / 2 + (口y - by - b.h / 2) * 限 / 遠; 口x = 端 + (右 ? -限 : 限); } if (右 ? 口x > bx + 8 : 口x < bx + b.w - 8) 口x = null; return [口x, 口y]; } // 人の上に重ねた吹き出しは しっぽなし
    // 記の 尾先 = しっぽの先（紙の上の px。無い時は null）。画面が つまみを出すのに使う
    function 置く吹き(種, j, b, bx, by, 先x, 先y, 尾, 人, 表情, 吹形) { var 決 = 尾の無い形(吹形) ? null : 尾の先(尾, b, bx, by, 人, { x: x, y: y, w: w, h: h }), 手 = 決 !== undefined; if (手) { 先x = 決 && 決[0]; 先y = 決 ? 決[1] : 0; } var 無 = 先x == null || 吹形 === '四角' && !手; 本.記.push({ 種: 種, コマ: i, 何: j, x: bx, y: by, w: b.w, h: b.h, 尾先: 無 ? null : { x: 先x, y: 先y } }); var まx = bx + b.w / 2, まy = by + b.h / 2, 戻 = b.傾 && 先x != null ? 画.逆へ(まx, まy, b.傾, 先x, 先y) : [先x, 先y]; 画.回して(g, まx, まy, b.傾, function () { 吹き出し(g, b, bx, by, 戻[0], 戻[1], 表情, 吹形, 手); }); } // 回しても しっぽの先は 同じ所を指す
    k.言.slice(0, 割.length).forEach(function (r, j) { if (!r.言葉) return; var q = 割[j], 吹 = k.吹 && k.吹[j], 人所 = (吹 || k.置 && k.置[j]) && 人を(j), 倍 = 吹 && 吹.倍 || 1, b = 吹き出しを測る(r.言葉, h - 20, 帯の幅(q, w) * Math.max(1, 倍), 本.字 * 倍), l = x + w * q.帯[0], e = x + w * q.帯[1], bx = q.揃 === 'l' ? l : q.揃 === 'r' ? e - b.w : (l + e - b.w) / 2, by = y + 10 + Math.max(0, h - 20 - b.h) * q.寄, 口x = q.口 && x + w * q.口[0], 口y = q.口 && y + h * q.口[1];
      if (吹) { bx = Math.max(x + 6, Math.min(x + w - b.w - 6, x + w * 吹.x - b.w / 2)); by = Math.max(y + 6, Math.min(y + h - b.h - 6, y + h * 吹.y - b.h / 2)); } if (人所) { var 口 = 口もと(人所, bx, by, b); 口x = 口[0]; 口y = 口[1]; }
      b.頭 = r.頭; b.傾 = 吹 && 吹.傾; 置く吹き('吹', j, b, bx, by, 口x, 口y, 吹 && 吹.尾, 人を(j), r.形 || r.表情, r.吹形); });
    // 足し = [{ 言葉, x, y, 倍, 吹形, 先 }]: あとから足した吹き出し（12-25 けんじ「漫画の編集を吹き出し もたせたら嬉しいな！」）。x, y はまん中・倍 は字の大きさ・先 はしっぽを向ける人の番号（無ければ しっぽなし）
    (k.足し || []).forEach(function (r, j) { var 倍 = r.倍 || 1, b = 吹き出しを測る(r.言葉 || '…', h - 20, w * 0.6, 本.字 * 倍), bx = Math.max(x + 6, Math.min(x + w - b.w - 6, x + w * r.x - b.w / 2)), by = Math.max(y + 6, Math.min(y + h - b.h - 6, y + h * r.y - b.h / 2)), 人 = r.先 != null && 人を(r.先), 口 = 人 ? 口もと(人, bx, by, b) : [null, 0]; b.頭 = r.頭; b.傾 = r.傾; 置く吹き('足', j, b, bx, by, 口[0], 口[1], r.尾, 人, '', r.吹形 || 'ふつう'); });
    if (k.札) 札(g, x + 13, y + h - 13, k.札);
    g.restore();
  }
  function 札(g, x, y, L) { var 大 = 25; g.font = '700 ' + 大 + 'px ' + 字体; var w = Math.max.apply(null, L.map(function (t) { return g.measureText(t).width; })) + 34, h = L.length * 大 * 1.36 + 18; g.fillStyle = '#fff'; g.fillRect(x, y - h, w, h); g.lineWidth = 4; g.strokeStyle = 線; g.lineJoin = 'miter'; g.strokeRect(x, y - h, w, h); L.forEach(function (t, i) { 書(g, t, x + 17, y - h + 9 + 大 * 1.36 * (i + 0.5) + 1, 大, 線, 'left'); }); }
  // 題: 宿の つるし看板（板・くさり・釘）に、1字ずつ少しゆらした 太い字。右上に 宿の名と鍵（12-23 けんじ「タイトル…もう少し充実させたい。白黒のまま」）
  function 看板(g, 題, x, 上, 高さ) {
    var s = 56, 字 = Array.from(題), 測 = function () { g.font = '900 ' + s + 'px ' + 字体; return 字.map(function (c) { return g.measureText(c).width + 1; }); }, 幅々 = 測(), 計 = function () { return 幅々.reduce(function (a, b) { return a + b; }, 0); }; while (計() > 幅 - 390 && s > 28) { s -= 2; 幅々 = 測(); }
    var w = 計() + 84, y = 上 + 18, h = 高さ - 24, i; g.save(); g.lineJoin = g.lineCap = 'round'; 引(g, 'M 0 6 L ' + 幅 + ' 6', 9, 線); [x + 40, x + w - 40].forEach(function (a) { for (i = 0; i < 2; i++) { g.beginPath(); g.ellipse(a, 上 + 2 + i * 13, 5, 8, 0, 0, 7); g.lineWidth = 4; g.strokeStyle = 線; g.stroke(); } });
    var 板 = 'M ' + (x + 8) + ' ' + (y + 2) + ' L ' + (x + w * 0.4) + ' ' + y + ' L ' + (x + w - 6) + ' ' + (y + 3) + ' L ' + (x + w) + ' ' + (y + h * 0.42) + ' L ' + (x + w - 7) + ' ' + (y + h - 1) + ' L ' + (x + w * 0.55) + ' ' + (y + h + 1) + ' L ' + (x + 5) + ' ' + (y + h - 2) + ' L ' + x + ' ' + (y + h * 0.55) + ' Z'; g.save(); g.translate(7, 7); 塗(g, 板, '#c9c6d0', 0); g.restore(); 塗(g, 板, '#fff', 6);
    g.save(); 顔.道(g, 板); g.clip(); [[0.2, 0.0], [0.5, 4], [0.8, -3]].forEach(function (q, a) { 引(g, 'M ' + (x + 14) + ' ' + (y + h * q[0]) + ' C ' + (x + w * 0.3) + ' ' + (y + h * q[0] + 7 + q[1]) + ' ' + (x + w * 0.6) + ' ' + (y + h * q[0] - 7) + ' ' + (x + w - 14) + ' ' + (y + h * q[0] + q[1]), 2, '#dcd9e2'); }); g.restore(); [[14, 13], [w - 15, 14], [13, h - 13], [w - 16, h - 14]].forEach(function (q) { 丸(g, x + q[0], y + q[1], 4, 線, 0); });
    var cx = x + 42; 字.forEach(function (c, a) { g.save(); g.translate(cx + 幅々[a] / 2, y + h / 2 + 2 + Math.sin(a * 2.4) * 2.2); g.rotate(Math.sin(a * 1.9 + 1) * 0.035); g.font = '900 ' + s + 'px ' + 字体; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 11; g.strokeStyle = '#fff'; g.strokeText(c, 0, 0); g.fillStyle = 線; g.fillText(c, 0, 0); g.restore(); cx += 幅々[a]; });
    var ty = y + h / 2 + 4, 右 = 幅 - 24, lw = 0; if (宿の名) { 書(g, 宿の名, 右, ty, 28, '#4b4850', 'right', 900); g.font = '900 28px ' + 字体; lw = g.measureText(宿の名).width + 12; } var kx = 右 - lw - 36; 丸(g, kx, ty, 9, '#fff', 5); 引(g, 'M ' + (kx + 9) + ' ' + ty + ' L ' + (kx + 36) + ' ' + ty + ' M ' + (kx + 27) + ' ' + ty + ' L ' + (kx + 27) + ' ' + (ty + 9) + ' M ' + (kx + 35) + ' ' + ty + ' L ' + (kx + 35) + ' ' + (ty + 9), 5, 線);
    if (kx - 30 > x + w + 50) { var a0 = x + w + 26, a1 = kx - 28; 引(g, 'M ' + a0 + ' ' + ty + ' L ' + a1 + ' ' + ty, 3, '#8f8c97'); var m = (a0 + a1) / 2; 塗(g, 'M ' + (m - 13) + ' ' + ty + ' L ' + m + ' ' + (ty - 9) + ' L ' + (m + 13) + ' ' + ty + ' L ' + m + ' ' + (ty + 9) + ' Z', '#fff', 3); 丸(g, a0, ty, 4, '#8f8c97', 0); 丸(g, a1, ty, 4, '#8f8c97', 0); } g.restore();
  }
  function 作り話か(本) { return !!(本.作り話 || !本.種 || /^作り話/.test(本.種)); }
  var 前回 = {}; // ひとつ前に描いた1本の並び（続けて描く時に、同じ並びにしない）
  function 描く(c, 本) {
    var 頭高 = 118, 余 = 20, 間 = 14, 計高 = 高 - 頭高 - 余 - 間 * 3, W = 幅 - 余 * 2, g, 並 = ['広間', 'カウンター', '依頼板', '窓辺'], ず = Array.from(本.題).length; 本 = { 題: 本.題, 種: 本.種, 作り話: 本.作り話, 一言: 本.一言, 場: 本.場 || '', コマ: 本.コマ, 高さ: 本.高さ, 前の構図: 本.前の構図, 記: [] };
    c.width = 幅; c.height = 高; g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 幅, 高); 看板(g, 本.題, 余, 6, 頭高 - 8);
    var 選 = 構.選ぶ(本, function (i, m) { return 構.々[m].割.every(function (q, j) { return !本.コマ[i].言[j].言葉 || 組む(本.コマ[i].言[j].言葉, 32, 計高 * 0.235 - 20, 帯の幅(q, W)); }); }, 本.前の構図 || (前回.題 !== 本.題 && 前回.選)); if (前回.題 !== 本.題) 前回 = { 題: 本.題, 選: 選 }; 本.構図 = 本.コマ.map(function (k, i) { return 構.々[k.構図] && 構.々[k.構図].人 === Math.min(2, k.言.length) ? k.構図 : (家具(k.絵)[0] ? '家具' : 選[i]); }); 本.背景 = 本.コマ.map(function (k, i) { return /窓|外|山|谷|村|庭/.test(k.絵 || '') ? '窓辺' : 並[(i + ず) % 4]; });
    var 比 = 本.高さ || (構.々[本.構図[3]] && 構.々[本.構図[3]].大 ? [1, 0.95, 0.95, 1.1] : [1, 1, 1, 1]), 和 = 比.reduce(function (a, b) { return a + b; }, 0), hh = 比.map(function (a) { return 計高 * a / 和; }), y = 頭高;
    本.字 = そろう大きさ(本.コマ.reduce(function (a, k, i) { var 割 = 帯々(k, i, 本.構図[i]); return a.concat(k.言.slice(0, 割.length).map(function (r, j) { return { 文: r.言葉, 高: hh[i] - 20, 幅: 帯の幅(割[j], W) }; })); }, []));
    for (var i = 0; i < 4; i++) { コマを描く(g, 本, i, 余, y, W, hh[i]); y += hh[i] + 間; } c.構図 = 本.構図; c.記 = 本.記.concat({ 種: '題', x: 余, y: 6, w: W, h: 頭高 - 8 }); return Promise.resolve(c);
  }
  // 掲示板風・グループチャット風: 言葉は 本.言（または 本.レス）[{だれ, 言葉, 表情, 返, 時}] があればそれ、無ければ4コマの言葉を順に並べる
  function レス々(本) { var a = 本.言 && 本.言.length ? 本.言 : 本.レス; return (a && a.length ? a : 本.コマ.reduce(function (a, k) { return a.concat(k.言); }, [])).slice(0, 10); }
  function 横の行(g, 文, 大, 幅さ) { g.font = '700 ' + 大 + 'px ' + 字体; return String(文).split('\n').reduce(function (a, t) { return a.concat(折る(function (x) { return g.measureText(x).width; }, t, 幅さ, 4) || 切る(t, Math.floor(幅さ / 大))); }, []); }
  function 名(n) { return 主か(n) ? 主 : n; }
  function 丸い顔(g, r, x, y, 半, 地) { g.save(); g.beginPath(); g.arc(x, y, 半, 0, 7); g.fillStyle = 地; g.fill(); g.clip(); if (主か(r.だれ) && 正 && 正.人の絵か()) 正.描く(g, 主, r.表情 || 'ふつう', x, y - 半 * 1.02, 半 * 1.7, 0); else if (主か(r.だれ)) { var hk = 半 / 124; 人間.描く(g, r.表情 || 'ふつう', x, y + 218 * hk, hk, { 姿: '下げ' }); } else if (正装か(r.だれ)) 正.描く(g, r.だれ, r.表情 || 'ふつう', x, y - 半 * 1.16, 半 * 2.06, 0); else 顔.描く(g, r.だれ, r.表情 || 'ふつう', x, y + 半 * 0.1, 半 * 0.7, { 向: 1, 印: false }); g.restore(); g.beginPath(); g.arc(x, y, 半, 0, 7); g.lineWidth = 5; g.strokeStyle = 名の色[r.だれ]; g.stroke(); }
  // 高さが 1440（X で切れない上限の 3:4）に入るまで、字と間を少しずつ小さくする
  function 収める(測る) { for (var k = 1; ; k -= 0.04) { var m = 測る(k); if (m.高 <= 高 || k < 0.7) return m; } }
  function 掲示板(c, 本) {
    var レ = レス々(本), g = c.getContext('2d'), W = 幅, 頭 = 214, 足 = 20, だれ々 = レ.map(function (r) { return r.だれ; }).filter(function (n, i, a) { return a.indexOf(n) === i; }), 旅数 = だれ々.filter(function (n) { return 旅[n]; }).length, 主も = だれ々.some(主か);
    var m = 収める(function (k) { var 大 = Math.round(40 * k), 行高 = 大 * 1.34, 段 = レ.map(function (r) { g.font = '700 32px ' + 字体; var 前 = r.返 ? g.measureText('＞' + r.返).width + 12 : 0, L = 横の行(g, r.言葉, 大, W - 24 - 184 - 前); return { L: L, 前: 前, h: Math.max(134 * k, 74 * k + L.length * 行高 + 6) }; }); return { k: k, 大: 大, 行高: 行高, 段: 段, 高: 頭 + 足 + 段.reduce(function (a, q) { return a + q.h; }, 0) }; });
    c.width = W; c.height = Math.round(Math.max(810, m.高)); g = c.getContext('2d'); g.lineJoin = g.lineCap = 'round'; var 余り = Math.max(0, c.height - m.高) / レ.length;
    g.fillStyle = '#efe6d2'; g.fillRect(0, 0, W, c.height); g.fillStyle = '#4a2f1a'; g.fillRect(0, 0, W, 82); 書(g, (宿の名 ? 宿の名 + '　' : '宿の') + 'みんなの掲示板', 36, 42, 32, '#fff3dc'); 書(g, '書いているのは、AIたち', W - 36, 43, 24, '#fff3dc', 'right');
    for (var s = 46; s > 30; s -= 2) { g.font = '900 ' + s + 'px ' + 字体; if (g.measureText(本.題).width <= W - 76) break; } 書(g, 本.題, 36, 136, s, '#b3261e', 'left', 900); 書(g, ['書きこみ ' + レ.length, '宿の子 ' + (だれ々.length - 旅数 - (主も ? 1 : 0)) + '人'].concat(旅数 ? '旅の人 ' + 旅数 + '人' : [], 主も ? '人間 1人' : 本.一言 ? '人間 不在' : [], 本.添え || []).join('　・　'), 38, 185, 24, '#7a6a55');
    c.記 = [{ 種: '題', x: 24, y: 90, w: W - 48, h: 80 }]; var y = 頭; レ.forEach(function (r, i) { var q = m.段[i], h = q.h + 余り; c.記.push({ 種: '言', 何: i, x: 24, y: y, w: W - 48, h: h - 8 }); var 半 = Math.min(54, (134 * m.k - 18) / 2), cy = y + (h - 8) / 2; g.fillStyle = i % 2 ? '#fbf6ea' : '#fffdf7'; g.fillRect(24, y, W - 48, h - 8); 丸い顔(g, r, 90, cy, 半, '#e6dcc6');
      var 名高 = 36 * m.k, ty = cy - (名高 + q.L.length * m.行高) / 2 + 名高 / 2 + 1; 書(g, String(i + 1), 168, ty, 24, '#8a7a64'); 書(g, 名(r.だれ), 206, ty, 28, 名の色[r.だれ], 'left', 900); var nx = 222 + g.measureText(名(r.だれ)).width; if (旅[r.だれ]) { 書(g, '旅の人', nx, ty + 1, 21, '#a08f78'); nx += g.measureText('旅の人').width + 16; } if (r.時) 書(g, r.時, nx, ty + 1, 22, '#a08f78');
      q.L.forEach(function (t, a) { var yy = ty + 名高 / 2 + m.行高 * (a + 0.5); if (!a && r.返) 書(g, '＞' + r.返, 162, yy, 32, '#2f62b5'); 書(g, t, 168 + (a ? 0 : q.前) - (/^[「『]/.test(t) ? m.大 * 0.45 : 0), yy, m.大, '#2d2018'); }); y += h; });
    return Promise.resolve(c);
  }
  function グループ(c, 本) {
    var レ = レス々(本), g = c.getContext('2d'), W = 幅, 頭 = 102, 足 = 22, 旅も = レ.some(function (r) { return 旅[r.だれ]; }), 時も = レ.some(function (r) { return r.時; });
    var m = 収める(function (k) { var 大 = Math.round(42 * k), 行高 = 大 * 1.3, 詰 = 36 * k, 段 = レ.map(function (r) { var L = 横の行(g, r.言葉, 大, W - 180 - 60 - (時も ? 120 : 46)), 吹w = Math.max.apply(null, L.map(function (t) { return g.measureText(t).width; })) + 60, 吹h = L.length * 行高 + 詰; return { L: L, w: 吹w, 吹h: 吹h, h: Math.max(38 * k + 吹h + 24 * k, 134 * k) }; }); return { k: k, 大: 大, 行高: 行高, 詰: 詰, 段: 段, 高: 頭 + 28 + 足 + 段.reduce(function (a, q) { return a + q.h; }, 0) }; });
    c.width = W; c.height = Math.round(Math.max(810, m.高)); g = c.getContext('2d'); g.lineJoin = g.lineCap = 'round'; var 余り = Math.max(0, c.height - m.高) / レ.length;
    g.fillStyle = '#cfe0d8'; g.fillRect(0, 0, W, c.height); g.fillStyle = '#fffdf7'; g.fillRect(0, 0, W, 頭 - 3); g.fillStyle = '#d8d0c0'; g.fillRect(0, 頭 - 3, W, 3); 書(g, (旅も ? '宿と旅のみんな' : '宿のみんな') + '（' + ((旅も ? 8 : 5) + (レ.some(function (r) { return 主か(r.だれ); }) ? 1 : 0)) + '）', 40, 51, 40, '#2d2018', 'left', 900); if (宿の名) 書(g, 宿の名, W - 40, 53, 26, '#8a7a64', 'right');
    // うちの人間は 右がわ、宿の子と旅の人は 左がわ
    c.記 = []; var y = 頭 + 28; レ.forEach(function (r, i) { c.記.push({ 種: '言', 何: i, x: 24, y: y, w: W - 48, h: m.段[i].h + 余り - 6 });
      var q = m.段[i], 半 = 56 * m.k, by = y + 38 * m.k, 右か = 主か(r.だれ), bx = 右か ? W - 180 - q.w : 180, 右端 = W - 188; 丸い顔(g, r, 右か ? W - 96 : 96, y + 半 + 2, 半, '#fff'); 書(g, 名(r.だれ), 右か ? W - 178 : 178, y + 16 * m.k, 28, 名の色[r.だれ], 右か ? 'right' : 'left', 900);
      if (旅[r.だれ]) { var nw = g.measureText(r.だれ).width; 書(g, '旅の人', 194 + nw, y + 16 * m.k + 1, 21, '#6b8076'); }
      g.fillStyle = 右か ? '#ffe3c2' : '#fffdf7'; g.beginPath(); if (右か) { g.moveTo(右端, by + 12); g.lineTo(右端 + 22, by + 20); g.lineTo(右端, by + 38); } else { g.moveTo(188, by + 12); g.lineTo(166, by + 20); g.lineTo(188, by + 38); } g.closePath(); g.fill(); 角丸(g, bx, by, q.w, q.吹h, 28); g.fill();
      q.L.forEach(function (t, a) { 書(g, t, bx + 30 - (/^[「『]/.test(t) ? m.大 * 0.45 : 0), by + m.詰 / 2 + m.行高 * (a + 0.5), m.大, '#2d2018'); }); if (r.時) 書(g, r.時, 右か ? bx - 14 : bx + q.w + 14, by + q.吹h - 16, 22, '#6b8076', 右か ? 'right' : 'left'); y += q.h + 余り;
    });
    return Promise.resolve(c);
  }
  function よこか(b) { return b.形 === '四コマ' && b.組 === 'よこ'; }
  // 言.柄（1人ごとの画風）と 言.写（一部だけ直した絵）は、描く写しの表情に「表情＠柄｜印」で渡す（塊/コマの絵.js の 人の印 が付け、塊/正装の顔.js が読む）。元の場面は変えない
  function 柄を印に(b) { if (!b || !b.コマ || !b.コマ.some(function (k) { return (k.言 || []).some(function (r) { return r.柄 || r.写; }); })) return b; return 画.人の印(JSON.parse(JSON.stringify(b))); }
  function 場面を描く(c, b) { b = 柄を印に(b); return 画.用意(b).then(function (無) { return 読んで(function (c, b) { var r = 場面を描く中(c, b); if (b.色 === '白黒') 灰に(c); c.画の無い = 無; return r; })(c, b); }); } // コマの絵は 揃えて に入る前に読む
  function 灰に(c) { var g = c.getContext('2d'), d = g.getImageData(0, 0, c.width, c.height), p = d.data, i, v; for (i = 0; i < p.length; i += 4) { v = p[i] * 0.3 + p[i + 1] * 0.59 + p[i + 2] * 0.11; p[i] = p[i + 1] = p[i + 2] = v; } g.putImageData(d, 0, 0); } // 場面.色 '白黒'（12-29）
  function 場面を描く中(c, b) { return よこか(b) ? (g0.よこ漫画 || require('./よこ漫画.js')).描く(c, b, { 顔: 顔, 吹き出し: 吹き出し, 札: 札, 尾の先: 尾の先, 尾の無い形: 尾の無い形 }) : b.形 === 'グループ' ? グループ(c, b) : b.形 === '掲示板' ? 掲示板(c, b) : 描く(c, b); }
  // 一場面: 広間に、名を挙げた子たちがそろって並ぶ横長の絵（1200×675）。だれ は 名前か [名前, 表情]
  function 一場面(c, だれ) {
    var 前 = だれ.filter(function (q) { return 主か([].concat(q)[0]); })[0]; だれ = だれ.filter(function (q) { return !主か([].concat(q)[0]); }); // うちの人間は、みんなの前に小さく立つ（まわりから見張られている形）
    var W = 1200, H = 675, 中 = (だれ.length - 1) / 2, 間隔 = Math.min(228, 1100 / だれ.length), 一枚 = !!(正 && 正.一枚か()), g; if (一枚) 間隔 *= 1.03; c.width = W; c.height = H; g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.save(); g.scale(1.55, 1.55); 部屋(g, 0, 0, W / 1.55, H / 1.55, ['山', '村', '野原']); g.restore(); if (一枚) 背景.全景(g, W, H);
    だれ.map(function (n, i) { return i; }).sort(function (a, b) { return (Math.abs(b - 中) - Math.abs(a - 中)) * (一枚 ? -1 : 1); }).forEach(function (i) { var q = [].concat(だれ[i]); if (正装か(q[0])) return 正.描く(g, q[0], q[1] || 'にこ', W / 2 + (i - 中) * 間隔 + (一枚 ? (Math.abs(i - 中) > 1.5 ? 16 : -16) * Math.sign(i - 中) : 0), (一枚 ? 222 : 262) + Math.abs(i - 中) * (一枚 ? 30 : 12), 236, 0, false, H); 顔.描く(g, q[0], q[1] || 'にこ', W / 2 + (i - 中) * 間隔, 395 + Math.abs(i - 中) * 10, 104, { 向: i < 中 ? 1 : i > 中 ? -1 : 0, 印: false }); }); if (前) { 前 = [].concat(前); 人間.描く(g, 前[1] || 'きょとん', W / 2, H + 26, 一枚 ? 0.57 : 0.62, { 姿: 前[2] || '下げ' }); } return Promise.resolve(c);
  }
  // 絵が見えない人のための説明（X の代わりの字）
  function 替わりの字(本, 型) { var 並 = 型 === true ? '掲示板' : 型 || 本.形, 横 = 並 === '掲示板' || 並 === 'グループ'; return ((並 === '掲示板' ? '掲示板の絵' : 並 === 'グループ' ? 'グループチャットの絵' : '4コマ漫画') + '「' + 本.題 + '」。' + (横 ? レス々(本).map(function (r) { return 名(r.だれ) + '「' + String(r.言葉).replace(/\n/g, '').replace(/「/g, '『').replace(/」/g, '』') + '」'; }).join(' ') : 本.コマ.map(function (k) { var よ = よこか(本), 列 = k.言.map(function (r, i) { return { y: よ && k.吹 && k.吹[i] ? k.吹[i].y : -1, 無: よ && !r.言葉, 字: 名(r.だれ) + '「' + r.言葉 + '」' }; }).concat((k.足し || []).filter(function (r) { return /[^…\s]/.test(r.言葉); }).map(function (r) { return { y: r.y, 字: (r.吹形 === '外の声' ? 主 : よ && k.言[k.言.length < 2 ? 0 : r.先] ? 名(k.言[k.言.length < 2 ? 0 : r.先].だれ) : '') + '「' + r.言葉 + '」' }; })).filter(function (q) { return !q.無; }); if (よ) 列 = 列.map(function (q) { q.字 = q.字.replace(/\n/g, ''); return q; }).sort(function (p, q) { return p.y - q.y; }); return 列.map(function (q) { return q.字; }).join(' '); }).join(' → '))).slice(0, 300); }
  var 列の名 = function (本) { return (本.言 || []).concat(本.レス || [], (本.コマ || []).reduce(function (a, k) { return a.concat(k.言 || []); }, [])).map(function (r) { return [r.だれ, r.表情]; }); }, 読んで = function (f) { return function (c, 本) { return 揃えて(列の名(本), function () { return f(c, 本); }, c, !!本.コマ && !よこか(本), よこか(本) ? 'カラー漫画' : 本.絵柄); }; };
  g0.四コマの絵 = { 吹形々: 吹形々, 吹き出しの見本: 吹き出しの見本, 吹き出し: 吹き出し, 吹き出しを測る: 吹き出しを測る, 描く: 読んで(描く), 掲示板: 読んで(掲示板), グループ: 読んで(グループ), 場面を描く: 場面を描く, 一場面: function (c, だれ) { return 揃えて(だれ.map(function (q) { q = [].concat(q); return [q[0], q[1] || 'にこ']; }), function () { return 一場面(c, だれ); }, c, true); }, 替わりの字: 替わりの字, 版: 4, 出方: 出方, 作り話か: 作り話か, 小物: Object.keys(小物) }; if (typeof module === 'object' && module && module.exports) module.exports = g0.四コマの絵;
})(typeof globalThis !== 'undefined' ? globalThis : window);
