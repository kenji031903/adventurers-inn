// ⚠ 機械が写した物。ここを直さない。本物は骨組みの棚の部品「作業場の当て方」（版 9ca469bae4）。直すのも新しくするのも骨組みで: node dasu.js 取りこむ
(function (世) {
var 土台 = { 部品を置く: function (札, 作り) {
  var 借り = {}; (札.借りる || []).forEach(function (n) { Object.defineProperty(借り, n, { get: function () { return typeof module === 'object' && module.exports ? require('./' + n + '.js') : 世[n]; } }); });
  var 道具 = { 借り: 借り }, 物 = 作り(道具);
  if (typeof module === 'object' && module.exports) module.exports = 物; else 世[札.名前] = 物;
} };
// ==== ここから 部品の中身（そのまま） ====
// 作業場の当て方（棚）: 直した所だけを、開いたページにその場で当てる
//  ・当て方(旧, 新) = { 手: […], 骨: 並びや数が変わったか, 番: [旧の番号→新の番号] } ／ その場では当てられない時（script が変わった など）は null → 画面が 裏で開き直して入れかえる
//  ・塊（ブロック）: 消す・複製・上下の入れかえ。そろえた決まり: 同じ形ぜんぶの見た目を、style の1か所で決める
//  ・歩み: 変えるたびの差を1列に持つ。丸ごとの控えを持たないので、何十回変えても軽い
// 売り物に: 使ってよい（素材なし・うちで書いた物）
土台.部品を置く({ 名前: '作業場の当て方', 役: '直した所だけを、開いたページにその場で当てる', 道具: [], 借りる: ['作業場の芯'] }, function (道具) {
  var 芯 = 道具.借り.作業場の芯;
  var 当てない = { script: 1, title: 1, textarea: 1, iframe: 1, template: 1, noscript: 1 };

  function 子ら(R) { // 親ごとの 子の並び（要素と、空白だけでない字）。−1 は いちばん外
    var 出 = {}, 足 = function (親, x) { (出[親] || (出[親] = [])).push(x); };
    R.要.forEach(function (x, i) { 足(x.親, { e: i, 始: x.始, 終: x.終 }); }); R.文々.forEach(function (t) { 足(t.親, { e: -1, 始: t.始, 終: t.終 }); });
    Object.keys(出).forEach(function (k) { 出[k].sort(function (a, b) { return a.始 - b.始; }); }); return 出;
  }
  function 属ら(h, x) { var o = {}; x.属.forEach(function (a) { if (!(a.名 in o)) o[a.名] = a.値始 >= 0 ? 芯.字に(h.slice(a.値始, a.値終)) : ''; }); return o; }
  function 数(R, i) { var n = 1; while (i + n < R.要.length && R.要[i + n].始 < R.要[i].終) n++; return n; } // 自分と、中の要素の数（始まりの順に並んでいる）
  function 絵の中か(R, i) { for (var p = R.要[i].親; p >= 0; p = R.要[p].親) if (R.要[p].名 === 'svg') return true; return false; }

  function 当て方(h1, R1, h2, R2) {
    var A = 子ら(R1), B = 子ら(R2), 手 = [], 番 = [], 骨 = false, だめ = false;
    function 同じ写し(a, b) { for (var n = 数(R1, a), i = 0; i < n; i++) 番[a + i] = b + i; }
    function 源(h, x) { return h.slice(x.始, x.終); }
    function 節(a, b) {
      if (だめ) return; var x = R1.要[a], y = R2.要[b]; 番[a] = b; if (h1.slice(x.始, x.終) === h2.slice(y.始, y.終)) { 同じ写し(a, b); return; }
      if (当てない[x.名]) { だめ = true; return; }
      if (h1.slice(x.始, x.開終) !== h2.slice(y.始, y.開終)) 属を(a, x, y);
      if (x.名 === 'style') { 手.push({ k: '形', a: a, 字: h2.slice(y.開終, y.内終) }); return; }
      並(a, A[a] || [], B[b] || []);
    }
    function 属を(a, x, y) {
      var p = 属ら(h1, x), q = 属ら(h2, y), o = { k: '属', a: a, 属: {} }, 有 = false, 絵中 = x.名 === 'svg' || 絵の中か(R1, a);
      Object.keys(p).concat(Object.keys(q)).forEach(function (k) {
        if (p[k] === q[k]) return; 有 = true;
        if (k === 'style') { var s = 芯.決めを割る(p[k] || ''), t = 芯.決めを割る(q[k] || ''), 変 = {}; s.forEach(function (z) { 変[z[0]] = null; }); t.forEach(function (z) { 変[z[0]] = z[1]; if (/url\(/i.test(z[1])) だめ = true; }); s.forEach(function (z) { if (変[z[0]] === z[1]) delete 変[z[0]]; }); o.決 = 変; }
        else if (k === 'class') { var f = String(p[k] || '').split(/\s+/).filter(Boolean), g = String(q[k] || '').split(/\s+/).filter(Boolean); o.外 = f.filter(function (c) { return g.indexOf(c) < 0; }); o.足 = g.filter(function (c) { return f.indexOf(c) < 0; }); }
        else if (絵中 || /^on/.test(k)) だめ = true; else o.属[k] = k in q ? q[k] : null;
      });
      if (有) 手.push(o);
    }
    function 字の手(a, x, y) { 手.push({ k: '字', a: a, 旧: 芯.字に(源(h1, x)), 新: 芯.字に(源(h2, y)) }); }
    function 並(a, 甲, 乙) {
      var i = 0, m = 甲.length, n = 乙.length, S = 甲.map(function (x) { return 源(h1, x); }), T = 乙.map(function (x) { return 源(h2, x); });
      function 合(p, q) { if (甲[p].e >= 0) 同じ写し(甲[p].e, 乙[q].e); }
      while (i < m && i < n && S[i] === T[i]) { 合(i, i); i++; } while (m > i && n > i && S[m - 1] === T[n - 1]) { m--; n--; 合(m, n); }
      if (i === m && i === n) return; var a名 = a >= 0 ? R1.要[a].名 : '';
      function 名(x, R) { return x.e < 0 ? '#' : R.要[x.e].名; }
      if (m - i === n - i && m - i > 1) { // 並べかえだけか
        var 残 = [], 順 = [], 並替 = true; for (var j = i; j < m; j++) 残.push(j);
        for (var q = i; q < n && 並替; q++) { var 見 = -1; 残.some(function (p, z) { if (甲[p].e >= 0 && S[p] === T[q]) { 見 = z; return true; } return false; }); if (見 < 0) 並替 = false; else { 順.push(残[見]); 残.splice(見, 1); } }
        if (並替) { if (a < 0 || a名 === 'svg') { だめ = true; return; } 骨 = true; 手.push({ k: '順', a: a, 順: 順.map(function (p, z) { 合(p, i + z); return 甲[p].e; }) }); return; }
      }
      // いちばん長く同じ並びを軸に、残りを 直す・外す・入れる
      var M = m - i, N = n - i; if (M * N > 90000) { だめ = true; return; } var L = []; for (var r = M; r >= 0; r--) { L[r] = []; for (var c = N; c >= 0; c--) L[r][c] = r === M || c === N ? 0 : S[i + r] === T[i + c] ? L[r + 1][c + 1] + 1 : Math.max(L[r + 1][c], L[r][c + 1]); }
      var u = 0, v = 0, 前 = i > 0 ? 甲[i - 1] : null, 走甲 = [], 走乙 = [];
      function 片づける() {
        if (!走甲.length && !走乙.length) return; var 同数 = 走甲.length === 走乙.length && 走甲.every(function (x, z) { return 名(x, R1) === 名(走乙[z], R2); });
        if (同数) { 走甲.forEach(function (x, z) { if (x.e < 0) 字の手(a, x, 走乙[z]); else 節(x.e, 走乙[z].e); 前 = x; }); }
        else {
          if (a < 0 || a名 === 'svg' || a名 === 'head' || a名 === 'html') { だめ = true; return; } 骨 = true;
          if (走乙.length) { var 字 = h2.slice(走乙[0].始, 走乙[走乙.length - 1].終); if (/<(script|iframe|style)\b/i.test(字)) { だめ = true; return; } 手.push({ k: '入', a: a, 後: 前 ? (前.e >= 0 ? { e: 前.e } : { 字: 芯.字に(源(h1, 前)) }) : null, html: 印を付ける(走乙) }); }
          走甲.forEach(function (x) { if (x.e >= 0) { if (/^(script|style)$/.test(名(x, R1))) だめ = true; 手.push({ k: '外', a: x.e }); } else 手.push({ k: '字', a: a, 旧: 芯.字に(源(h1, x)), 新: '' }); });
        }
        走甲 = []; 走乙 = [];
      }
      while (u < M || v < N) { if (u < M && v < N && S[i + u] === T[i + v]) { 片づける(); 合(i + u, i + v); 前 = 甲[i + u]; u++; v++; } else if (v >= N || (u < M && L[u + 1][v] >= L[u][v + 1])) 走甲.push(甲[i + u++]); else 走乙.push(乙[i + v++]); }
      片づける();
    }
    function 印を付ける(列) { var 頭 = 列[0].始, 尾 = 列[列.length - 1].終, 出 = '', 前 = 頭; R2.要.forEach(function (x, k) { if (x.始 < 頭 || x.始 >= 尾) return; var 所 = x.始 + 1 + x.名.length; 出 += h2.slice(前, 所) + ' data-sgn="' + k + '"'; 前 = 所; }); return 出 + h2.slice(前, 尾); }
    並(-1, A[-1] || [], B[-1] || []); if (だめ) return null;
    if (!骨) 番 = null; else for (var z = 0; z < R1.要.length; z++) if (番[z] == null) 番[z] = -1;
    return { 手: 手, 骨: 骨, 番: 番 };
  }

  // ---- 歩み: 前と後の差は 1つの続きの場所で持つ
  function 一つ差(甲, 乙) { var i = 0, m = 甲.length, n = 乙.length, 小 = Math.min(m, n); while (i < 小 && 甲.charCodeAt(i) === 乙.charCodeAt(i)) i++; while (m > i && n > i && 甲.charCodeAt(m - 1) === 乙.charCodeAt(n - 1)) { m--; n--; } return { 始: i, 旧: 甲.slice(i, m), 新: 乙.slice(i, n) }; }
  function 進む(h, d) { return h.slice(0, d.始) + d.新 + h.slice(d.始 + d.旧.length); }
  function 戻る(h, d) { return h.slice(0, d.始) + d.旧 + h.slice(d.始 + d.新.length); }

  // 後→前 の変わった所だけを、まわりの字を手がかりに 今の文で探して戻す（同じ行を あとから別に直していた時）。1か所に決まらなければ null
  function 小さく戻す(今, 後, 前) {
    var d = 一つ差(後, 前), z = d.始 + d.旧.length; if (d.旧.length > 2000) return null; for (var i = 0, 幅 = [60, 30, 16, 8]; i < 幅.length; i++) { var 左 = 後.slice(Math.max(0, d.始 - 幅[i]), d.始), 右 = 後.slice(z, z + 幅[i]), 探 = 左 + d.旧 + 右, p = 今.indexOf(探); if (p >= 0) return 今.indexOf(探, p + 1) >= 0 ? null : 今.slice(0, p) + 左 + d.新 + 右 + 今.slice(p + 探.length); } return null;
  }

  // ---- 塊（ブロック）
  function 兄弟(R, i, 向) { var p = R.要[i].親, 前 = -1; for (var k = 向 < 0 ? 0 : i + 1; k < R.要.length; k++) { if (向 < 0 && k >= i) break; if (R.要[k].親 !== p || /^(script|style|link|meta|br|template)$/.test(R.要[k].名)) continue; if (向 > 0) return k; 前 = k; } return 前; }
  function 行ごと(h, x) { var a = x.始, z = x.終; while (a > 0 && /[ \t]/.test(h.charAt(a - 1))) a--; if ((a === 0 || h.charAt(a - 1) === '\n') && /^[ \t]*(\n|$)/.test(h.slice(z, z + 200))) return [a, z + /^[ \t]*\n?/.exec(h.slice(z, z + 200))[0].length]; return [x.始, x.終]; }
  function 消す(h, x) { var k = 行ごと(h, x); return h.slice(0, k[0]) + h.slice(k[1]); }
  function 複製(h, R, i) { // すぐ下に同じ物。id は2つあるとページの動きがこわれるので、写しからは外す
    var x = R.要[i], 写 = h.slice(x.始, x.終), ids = []; for (var k = i, n = 数(R, i); k < i + n; k++) R.要[k].属.forEach(function (a) { if (a.名 === 'id') ids.push(a); });
    ids.reverse().forEach(function (a) { var 頭 = a.始; while (/\s/.test(h.charAt(頭 - 1))) 頭--; 写 = 写.slice(0, 頭 - x.始) + 写.slice(a.終 - x.始); }); var l = h.lastIndexOf('\n', x.始 - 1) + 1, 字下 = h.slice(l, x.始); return h.slice(0, x.終) + (/^[ \t]*$/.test(字下) ? '\n' + 字下 : '') + 写 + h.slice(x.終);
  }
  function 動かす(h, R, i, 向) { var j = 兄弟(R, i, 向); if (j < 0) return null; var a = R.要[Math.min(i, j)], b = R.要[Math.max(i, j)]; return h.slice(0, a.始) + h.slice(b.始, b.終) + h.slice(a.終, b.始) + h.slice(a.始, a.終) + h.slice(b.終); }

  // ---- 直に書いた字: 指が送る木 [{t} | {sg, c} | {br} | {注}] を、元の札をそのまま使って字にもどす（札の中は1字も変えない）
  function 木を字に(h, R, 番, 木) {
    function 札に(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\u00a0/g, '&nbsp;'); }
    function 中(番, 列) { var 元 = R.文々.filter(function (t) { return t.親 === 番; }); return 列.map(function (n) {
      if (n.br) return '<br>'; if (n.注 != null) return '<!--' + n.注 + '-->';
      if (n.t != null) { var k = 元.filter(function (t) { return 芯.字に(h.slice(t.始, t.終)) === n.t; })[0]; return k ? h.slice(k.始, k.終) : 札に(n.t); }
      var x = R.要[n.sg]; return x.内終 === x.開終 && !n.c.length ? h.slice(x.始, x.終) : h.slice(x.始, x.開終) + 中(n.sg, n.c) + h.slice(x.内終, x.終); }).join(''); }
    var x = R.要[番]; return h.slice(0, x.開終) + 中(番, 木) + h.slice(x.内終);
  }

  // ---- そろえた決まり: 同じ形ぜんぶの見た目を、いちばん後ろの style の1か所に書く（1行が1つの形）
  var 決まりの頭 = '/* 作業場でそろえた決まり */';
  function 形の場(R) { function 塊中(i) { for (var p = i; p >= 0; p = R.要[p].親) if (R.要[p].属.some(function (a) { return a.名 === 'data-塊'; })) return true; return false; } for (var i = R.要.length - 1; i >= 0; i--) if (R.要[i].名 === 'style' && !塊中(i)) return R.要[i]; return null; } // 塊の中の style には書かない（同じ形は、ほかの塊にもいる）
  function 決まり々(h, R) { var x = 形の場(R), 出 = []; if (!x) return 出; var 中 = h.slice(x.開終, x.内終), p = 中.indexOf(決まりの頭); if (p < 0) return 出; 中.slice(p + 決まりの頭.length).replace(/([^{}\n]+)\{([^{}]*)\}/g, function (m, s, d) { 出.push({ 選: s.trim(), 決: 芯.決めを割る(d) }); return m; }); return 出; }
  function 素(s) { return s.replace(/:not\(#_\)/g, '').replace(/(\.[\w-]+)(\1)+/g, '$1').trim(); }
  function 決まりの今(h, R, 選び) { var o = {}; 決まり々(h, R).forEach(function (r) { if (素(r.選) === 選び) r.決.forEach(function (y) { o[y[0]] = y[1]; }); }); return o; }
  function 決まりを替える(h, R, 選び, 強, 変) { // 強 = いま当たっている決まりの いちばん強い点（それより強い書き方にする）
    var 列 = 決まり々(h, R), r = 列.filter(function (y) { return 素(y.選) === 選び; })[0]; if (!r) { r = { 選: '', 決: [] }; 列.push(r); }
    if (!r.選) { var s = 選び, 類 = (選び.match(/\.[\w-]+(?!.*\.[\w-]+)/) || [''])[0], 点 = (選び.match(/#[\w-]+/g) || []).length * 100 + (選び.match(/\.[\w-]+/g) || []).length * 10 + 1; if (強 >= 100 || !類) s += 強 > 点 ? ':not(#_)' : ''; else while (点 < 強 + 1 && 点 < 95) { s = s.replace(類, 類 + 類); 点 += 10; } r.選 = s; }
    Object.keys(変).forEach(function (k) { var i = r.決.map(function (y) { return y[0]; }).indexOf(k); if (変[k] == null) { if (i >= 0) r.決.splice(i, 1); } else if (i >= 0) r.決[i][1] = 変[k]; else r.決.push([k, 変[k]]); });
    var 字 = 列.filter(function (y) { return y.決.length; }).map(function (y) { return y.選 + '{' + y.決.map(function (d) { return d[0] + ':' + d[1]; }).join(';') + '}'; }).join('\n'), x = 形の場(R); 字 = 字 ? 決まりの頭 + '\n' + 字 + '\n' : '';
    if (!x) { if (!字) return h; var p = h.search(/<\/head>/i); return p < 0 ? '<style>\n' + 字 + '</style>\n' + h : h.slice(0, p) + '<style>\n' + 字 + '</style>\n' + h.slice(p); }
    var 中 = h.slice(x.開終, x.内終), q = 中.indexOf(決まりの頭), 残 = q < 0 ? 中 : 中.slice(0, q); if (字 && 残 && !/\n[ \t]*$/.test(残)) 残 += '\n'; return h.slice(0, x.開終) + 残 + 字 + h.slice(x.内終);
  }

  var 口 = { 当て方: 当て方, 小さく戻す: 小さく戻す, 一つ差: 一つ差, 進む: 進む, 戻る: 戻る, 数: 数, 兄弟: 兄弟, 消す: 消す, 複製: 複製, 動かす: 動かす, 木を字に: 木を字に, 決まり々: 決まり々, 決まりの今: 決まりの今, 決まりを替える: 決まりを替える };
  return 口;
});
// ==== ここまで ====
})(typeof window === 'object' ? window : this);
