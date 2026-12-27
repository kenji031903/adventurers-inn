// ⚠ 機械が写した物。ここを直さない。本物は骨組みの棚の部品「文書の直し」（版 48d25a8ad4）。直すのも新しくするのも骨組みで: node dasu.js 取りこむ
(function (世) {
var 土台 = { 部品を置く: function (札, 作り) {
  var 借り = {}; (札.借りる || []).forEach(function (n) { Object.defineProperty(借り, n, { get: function () { return typeof module === 'object' && module.exports ? require('./' + n + '.js') : 世[n]; } }); });
  var 道具 = { 借り: 借り }, 物 = 作り(道具);
  if (typeof module === 'object' && module.exports) module.exports = 物; else 世[札.名前] = 物;
} };
// ==== ここから 部品の中身（そのまま） ====
// 文書の直し（棚）: 前の文と新しい文をくらべ、直す所だけを出す・当てる・戻す
//   var 直し = 借り.文書の直し.差(前の文, 新しい文);          // [{ 元, 新 }…] 変わった段だけ
//   借り.文書の直し.当てる(今の文, 直し) → 元が今もその形で残っている所だけを替える。先に人が直した所は上書きせず ぶつかり で返す
//   借り.文書の直し.字の差(元, 新) → { 始, 旧終, 新終 }。1段の中で変わった所だけを色分けする時に
//  ・直し1つ = {元, 新}。元は文書の字そのまま。当てる は「元が今もその形で残っている所」だけを替えるので、先に人が直した所は上書きしない（ぶつかり として返す）
// 売り物に: 使ってよい（素材なし・うちで書いた物）
土台.部品を置く({ 名前: '文書の直し', 役: '前の文と新しい文をくらべ、直す所だけを出す・当てる・戻す', 道具: [] }, function () {
  // ---- 段に割る: 見出し・段落・箇条1行・表・符・引用・線・頭書き。{始, 終, 種}（終は字の終わり。後ろの改行は入れない）
  function 割る(文) {
    var 出 = [], i = 0, n = 文.length;
    function 行末(p) { var e = 文.indexOf('\n', p); return e < 0 ? n : e; }
    if (/^---\n/.test(文)) { var 頭 = 文.indexOf('\n---', 3), 頭終 = 頭 < 0 ? -1 : 行末(頭 + 1); if (頭 > 0 && /^---\s*$/.test(文.slice(頭 + 1, 頭終))) { 出.push({ 始: 0, 終: 頭終, 種: '頭書き' }); i = 頭終 + 1; } }
    while (i < n) {
      var e = 行末(i), l = 文.slice(i, e), 始 = i;
      if (/^\s*$/.test(l)) { i = e + 1; continue; }
      var 種 = 行の種(l), 終 = e;
      if (種 === '符') { var p = e + 1; while (p < n) { var pe = 行末(p); 終 = pe; if (/^\s*```/.test(文.slice(p, pe))) break; p = pe + 1; } }
      else if (種 === '表' || 種 === '引用' || 種 === '段落') {
        var q = e + 1; while (q < n) { var qe = 行末(q), ql = 文.slice(q, qe); if (/^\s*$/.test(ql) || 行の種(ql) !== 種) break; 終 = qe; q = qe + 1; }
      } else if (種 === '箇条') { // 字下げだけの続きの行は、同じ箇条に入れる
        var r = e + 1; while (r < n) { var re = 行末(r), rl = 文.slice(r, re); if (!/^\s{2,}\S/.test(rl) || 行の種(rl) !== '段落') break; 終 = re; r = re + 1; }
      }
      出.push({ 始: 始, 終: 終, 種: 種 }); i = 終 + 1;
    }
    return 出;
  }
  function 行の種(l) {
    if (/^\s*```/.test(l)) return '符';
    if (/^#{1,6}\s/.test(l)) return '見出し';
    if (/^\s*([-*_])\s*\1\s*\1[\s\-*_]*$/.test(l)) return '線';
    if (/^\s*\|/.test(l)) return '表';
    if (/^\s*>/.test(l)) return '引用';
    if (/^\s*([-*+]|\d+[.)])\s/.test(l)) return '箇条';
    return '段落';
  }
  // ---- 探す: 元 が文書のどこにあるか。まず字そのまま。だめなら空白と改行のちがいだけ許す（ゆるく）。いくつもあれば 目安 に近い所
  function 探す(文, 元, 目安, 厳しく) {
    if (!元) return null;
    var 所 = [], p = 文.indexOf(元); while (p >= 0 && 所.length < 200) { 所.push([p, p + 元.length]); p = 文.indexOf(元, p + 1); }
    if (!所.length && !厳しく) {
      var 詰 = 元.replace(/\s+/g, ''); if (詰.length < 4) return null;
      var 字 = '', 図 = []; for (var i = 0; i < 文.length; i++) if (!/\s/.test(文.charAt(i))) { 字 += 文.charAt(i); 図.push(i); }
      p = 字.indexOf(詰); while (p >= 0 && 所.length < 200) { 所.push([図[p], 図[p + 詰.length - 1] + 1]); p = 字.indexOf(詰, p + 1); }
    }
    if (!所.length) return null;
    if (所.length > 1 && typeof 目安 === 'number') 所.sort(function (a, b) { return Math.abs(a[0] - 目安) - Math.abs(b[0] - 目安); });
    return { 始: 所[0][0], 終: 所[0][1], 数: 所.length };
  }
  // ---- 当てる: 全部の場所を今の文で決めてから、うしろから替える。{文, 結果:[{ok, 始, 終, 元, 新} | {ok:false, わけ:'ない'|'いくつも'|'重なり', 元, 新}]}（始・終は替えたあとの文での場所）
  function 当てる(文, 直しら, o) {
    o = o || {}; var 決 = [];
    直しら.forEach(function (x, 番) {
      var 元 = String(x.元 || ''), 新 = String(x.新 == null ? '' : x.新), r = { 番: 番, 元: 元, 新: 新, ok: false };
      決.push(r);
      if (!元) { if ((o.厳しく && 文) || !新) { r.わけ = 'ない'; return; } r.始 = r.終 = 文.length; if (文 && !/\n\n$/.test(文)) r.新 = (/\n$/.test(文) ? '\n' : '\n\n') + 新; r.ok = true; return; } // 元がない = おしりに足す
      if (o.済みは飛ばす && 新 && (新.indexOf(元) >= 0 || 文.indexOf(元) < 0) && 文.indexOf(新) >= 0) { r.わけ = '済み'; return; } // 同じ直しを二度入れない（足す直しは、入れたあとも 元 が残っている）
      var s = 探す(文, 元, x.目安 != null ? x.目安 : o.目安, o.厳しく);
      if (!s) { r.わけ = 'ない'; return; }
      if (o.厳しく && s.数 > 1) { r.わけ = 'いくつも'; return; }
      if (決.some(function (y) { return y !== r && y.ok && s.始 < y.終 && y.始 < s.終; })) { r.わけ = '重なり'; return; }
      r.始 = s.始; r.終 = s.終; r.ok = true;
      if (!r.新 && !o.厳しく && (r.始 === 0 || 文.charAt(r.始 - 1) === '\n') && (r.終 === 文.length || 文.charAt(r.終) === '\n')) { // 段を丸ごと消す時は、空いた行も1つにまとめる
        while (文.charAt(r.終) === '\n') r.終++;
        if (r.終 === 文.length) while (r.始 > 0 && 文.charAt(r.始 - 1) === '\n') r.始--;
      }
      r.元 = 文.slice(r.始, r.終);
    });
    var 良 = 決.filter(function (r) { return r.ok; }).sort(function (a, b) { return a.始 - b.始 || a.終 - b.終; }), 出 = '', 前 = 0;
    良.forEach(function (r) { r.旧始 = r.始; r.旧終 = r.終; 出 += 文.slice(前, r.始); var 始 = 出.length; 出 += r.新; 前 = r.終; r.始 = 始; r.終 = 出.length; });
    出 += 文.slice(前);
    return { 文: 出, 結果: 決 };
  }
  // ---- 差: 旧 → 新 を {元, 新} の並びに。元はその文書で1か所に決まる長さまで前後の行を足す（書庫の口は 厳しく 当てる）
  function 差(旧, 新) {
    if (旧 === 新) return [];
    var A = 行々(旧), B = 行々(新), a = 0, z = 0;
    while (a < A.length && a < B.length && A[a] === B[a]) a++;
    while (z < A.length - a && z < B.length - a && A[A.length - 1 - z] === B[B.length - 1 - z]) z++;
    var 塊 = 並べ比べ(A.slice(a, A.length - z), B.slice(a, B.length - z)).map(function (h) { return { a1: h[0] + a, a2: h[1] + a, b1: h[2] + a, b2: h[3] + a }; });
    // 1か所に決まるまで広げる。となりとくっついたら1つにする
    for (var 回 = 0, 変 = true; 変 && 回 < 400; 回++) {
      変 = false;
      for (var i = 0; i < 塊.length; i++) {
        var h = 塊[i], 元 = A.slice(h.a1, h.a2).join('');
        if (!元.trim() || 旧.indexOf(元) !== 旧.lastIndexOf(元)) {
          if (h.a1 > 0) { h.a1--; h.b1--; 変 = true; }
          if (h.a2 < A.length) { h.a2++; h.b2++; 変 = true; }
        }
      }
      for (var k = 0; k + 1 < 塊.length;) { if (塊[k].a2 >= 塊[k + 1].a1) { 塊[k].a2 = Math.max(塊[k].a2, 塊[k + 1].a2); 塊[k].b2 = Math.max(塊[k].b2, 塊[k + 1].b2); 塊.splice(k + 1, 1); 変 = true; } else k++; }
    }
    return 塊.map(function (h) { return { 元: A.slice(h.a1, h.a2).join(''), 新: B.slice(h.b1, h.b2).join('') }; });
  }
  function 行々(t) { return t.match(/[^\n]*\n|[^\n]+$/g) || []; }
  function 並べ比べ(A, B) { // 行の最長共通列。大きすぎる時は全体で1つ
    var n = A.length, m = B.length; if (!n && !m) return []; if (!n || !m || n * m > 1500000) return [[0, n, 0, m]];
    var w = m + 1, T = new Uint16Array((n + 1) * w), i, j;
    for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--) T[i * w + j] = A[i] === B[j] ? T[(i + 1) * w + j + 1] + 1 : Math.max(T[(i + 1) * w + j], T[i * w + j + 1]);
    var 出 = [], 今 = null; i = j = 0;
    while (i < n || j < m) {
      if (i < n && j < m && A[i] === B[j]) { 今 = null; i++; j++; continue; }
      if (!今) { 今 = [i, i, j, j]; 出.push(今); }
      if (j >= m || (i < n && T[(i + 1) * w + j] >= T[i * w + j + 1])) 今[1] = ++i; else 今[3] = ++j;
    }
    return 出;
  }
  // 字の差: 同じ頭と同じおしりをのぞいた、変わった所だけ（自分で打った字・印を付ける所）
  function 字の差(旧, 新) {
    var a = 0, z = 0, m = Math.min(旧.length, 新.length);
    while (a < m && 旧.charCodeAt(a) === 新.charCodeAt(a)) a++;
    while (z < m - a && 旧.charCodeAt(旧.length - 1 - z) === 新.charCodeAt(新.length - 1 - z)) z++;
    function 途中(s, i) { var c = s.charCodeAt(i); return c >= 0xDC00 && c <= 0xDFFF; } // 絵文字の半分で切らない
    if (a > 0 && (途中(旧, a) || 途中(新, a))) a--;
    if (z > 0 && (途中(旧, 旧.length - z) || 途中(新, 新.length - z))) z--;
    return { 始: a, 旧終: 旧.length - z, 新終: 新.length - z };
  }
  // ---- 印をずらす: 文の [始,終) が 長さ 新長 の字に替わった時、覚えている場所を合わせる。中を触られたら 触 = true
  function ずらす(印, 始, 終, 新長) {
    var d = 新長 - (終 - 始);
    if (終 <= 印.始 && !(始 === 終 && 始 === 印.始 && 印.始 === 印.終)) { 印.始 += d; 印.終 += d; }
    else if (始 >= 印.終) { /* うしろ: そのまま */ }
    else { var s = Math.min(印.始, 始); 印.終 = Math.max(印.終, 終) + d; 印.始 = s; 印.触 = true; }
    return 印;
  }
  function 読み解く(返事) {
    var t = String(返事 || '').replace(/\r\n?/g, '\n'), 出 = { ひとこと: '', 直し: [], 全文ほしい: /《全文ください》/.test(t), 壊れ: 0 };
    t = t.replace(/《全文ください》/g, '');
    var i = t.search(/《(?:直し|元)》/);
    if (i < 0) { 出.ひとこと = t.trim(); return 出; }
    var 頭 = t.slice(0, i), 体 = t.slice(i), 終 = 体.lastIndexOf('《おわり》'), 尾 = '';
    if (終 >= 0) { 尾 = 体.slice(終 + 5); 体 = 体.slice(0, 終); }
    出.ひとこと = (頭 + '\n' + 尾).replace(/^\s*```[a-z]*\s*$/gm, '').trim();
    体.split('《元》').slice(1).forEach(function (x) {
      x = x.replace(/《(?:おわり|直し)》[\s\S]*$/, ''); var k = x.indexOf('《新》'); if (k < 0) { 出.壊れ++; return; }
      出.直し.push({ 元: むく(x.slice(0, k)), 新: むく(x.slice(k + 3)) });
    });
    出.直し = 出.直し.filter(function (x) { return x.元 !== x.新; });
    return 出;
  }
  function むく(s) { return s.replace(/^[ \t]*\n/, '').replace(/\n?[ \t]*```[ \t]*\n*$/, '').replace(/\s+$/, '').replace(/^\s+$/, ''); }

  var 読むだけの棚 = /(指示書|決まり|心得|約束|スキル|フック|スクリプト|道具|土台)|^旧/, 読むだけの本 = /^(CLAUDE|SKILL|AGENTS|GEMINI|MEMORY)\.md$|指示書|決まり|心得|約束|仕組み帳/i;
  function 読むだけ(根, 道) { return !/^(v:資料室|w:now)$/.test(根) || !/\.md$/i.test(String(道[道.length - 1])) || 読むだけの本.test(道[道.length - 1]) || 道.slice(0, -1).some(function (x) { return 読むだけの棚.test(x); }); }

  var 口 = { 読むだけ: 読むだけ, 割る: 割る, 行の種: 行の種, 探す: 探す, 当てる: 当てる, 差: 差, 行々: 行々, 並べ比べ: 並べ比べ, 字の差: 字の差, ずらす: ずらす, 読み解く: 読み解く };
  return 口;
});
// ==== ここまで ====
})(typeof window === 'object' ? window : this);
