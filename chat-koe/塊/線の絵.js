// ⚠ 機械が写した物。ここを直さない。本物は骨組みの棚の部品「線の絵」（版 9a59eb5945）。直すのも新しくするのも骨組みで: node dasu.js 取りこむ
(function (世) {
var 土台 = { 部品を置く: function (札, 作り) {
  var 借り = {}; (札.借りる || []).forEach(function (n) { Object.defineProperty(借り, n, { get: function () { return typeof module === 'object' && module.exports ? require('./' + n + '.js') : 世[n]; } }); });
  var 道具 = { 借り: 借り, 画面: (function () { var 文書 = 世.document;
  function 作る(名, 決め, 子) {
    var e = 文書.createElement(名), k;
    決め = 決め || {};
    if (決め.組) e.className = 決め.組;
    if (決め.字 != null) e.textContent = String(決め.字);
    if (決め.印) for (k in 決め.印) e.setAttribute('data-' + k, String(決め.印[k]));
    if (決め.属) for (k in 決め.属) if (決め.属[k] != null && 決め.属[k] !== false) e.setAttribute(k, String(決め.属[k]));
    if (決め.型) for (k in 決め.型) e.style[k] = 決め.型[k];
    if (決め.値 != null) e.value = 決め.値;
    if (決め.押す) e.addEventListener('click', 決め.押す);
    (子 || []).forEach(function (c) { if (c != null && c !== false) e.appendChild(typeof c === 'object' ? c : 文書.createTextNode(String(c))); });
    return e;
  }
  function 空にする(e) { while (e.firstChild) e.removeChild(e.firstChild); return e; }
  // 線や形の絵（SVG）の部品
  function 絵を作る(名, 属, 子) {
    var e = 文書.createElementNS('http://www.w3.org/2000/svg', 名), k;
    for (k in (属 || {})) if (属[k] != null && 属[k] !== false) e.setAttribute(k, String(属[k]));
    (子 || []).forEach(function (c) { if (c != null && c !== false) e.appendChild(typeof c === 'object' ? c : 文書.createTextNode(String(c))); });
    return e;
  }
  function 絵を作る(名, 属, 子) {
    var e = 文書.createElementNS('http://www.w3.org/2000/svg', 名), k;
    for (k in (属 || {})) if (属[k] != null && 属[k] !== false) e.setAttribute(k, String(属[k]));
    (子 || []).forEach(function (c) { if (c != null && c !== false) e.appendChild(typeof c === 'object' ? c : 文書.createTextNode(String(c))); });
    return e;
  }
  return { 作る: 作る, 空にする: 空にする, 絵を作る: 絵を作る }; })() }, 物 = 作り(道具);
  if (typeof module === 'object' && module.exports) module.exports = 物; else 世[札.名前] = 物;
} };
// ==== ここから 部品の中身（そのまま） ====
// 線の絵（棚）: 数の列を 1本の線にする。線を描く所は ここ1か所（小さい札の中にも、大きい絵にも使う）
// 売り物に: 使ってよい（素材なし・うちで書いた物）
土台.部品を置く({ 名前: '線の絵', 役: '数の列を線の絵（SVG）にする。いちばん上と下の数を字でも添える', 道具: ['画面'], 借りる: ['数の形'] }, function (道具) {
  var 絵 = 道具.画面.絵を作る, 作る = 道具.画面.作る, 形 = 道具.借り.数の形;
  return {
    // 列 = [数…] か [{ 日, 数 }…]（日は 古い順）。決め = { 名（読み上げ用）, 高さ, 目もり: true で 上下の数と はじめ・終わりの日を添える }
    作る: function (列, 決め) {
      決め = 決め || {};
      var 点 = (列 || []).map(function (x) { return typeof x === 'object' && x ? x : { 数: x }; }).filter(function (x) { return x.数 != null && isFinite(x.数); });
      var 幅 = 300, 高 = 決め.高さ || 60, 余 = 4, 箱 = 作る('figure', { 組: '線の絵', 印: { 目もり: 決め.目もり ? '有' : '無' } });
      if (点.length < 2) { 箱.appendChild(作る('div', { 組: '線の絵-無い', 字: 'まだ線にする数が足りない' })); return 箱; }
      var 小 = Math.min.apply(null, 点.map(function (p) { return p.数; })), 大 = Math.max.apply(null, 点.map(function (p) { return p.数; })), 開 = 大 - 小 || 1;
      var 時々 = 点.map(function (p) { return p.日 ? Date.parse(p.日) : NaN; }), 日か = 時々.every(isFinite) && 時々[時々.length - 1] > 時々[0]; // 日が全部にあれば、横は日の間かくのとおり（数を入れなかった日があっても 傾きがうそにならない）
      var 道 = 点.map(function (p, i) { return (余 + (幅 - 余 * 2) * (日か ? (時々[i] - 時々[0]) / (時々[時々.length - 1] - 時々[0]) : i / (点.length - 1))).toFixed(1) + ',' + (余 + (高 - 余 * 2) * (1 - (p.数 - 小) / 開)).toFixed(1); }).join(' ');
      箱.appendChild(絵('svg', { viewBox: '0 0 ' + 幅 + ' ' + 高, preserveAspectRatio: 'none', role: 'img', 'aria-label': (決め.名 || '線') + ': ' + 形.数(点[0].数) + ' から ' + 形.数(点[点.length - 1].数) + '（いちばん上 ' + 形.数(大) + '・下 ' + 形.数(小) + '）', class: '線の絵-絵', style: 'height:' + 高 + 'px' },
        [絵('polyline', { points: 道, fill: 'none', 'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', 'vector-effect': 'non-scaling-stroke', class: '線の絵-線' })]));
      if (決め.目もり) 箱.appendChild(作る('figcaption', { 組: '線の絵-目もり' }, [作る('span', { 字: (点[0].日 ? 形.日(点[0].日) + '  ' : '') + 形.数(点[0].数) }), 作る('span', { 字: '上 ' + 形.数(大) + '・下 ' + 形.数(小) }), 作る('span', { 字: (点[点.length - 1].日 ? 形.日(点[点.length - 1].日) + '  ' : '') + 形.数(点[点.length - 1].数) })]));
      return 箱;
    }
  };
});
// ==== ここまで ====
(function () { if (!世.document || 世.document.getElementById('部品の形-線の絵')) return; var s = 世.document.createElement('style'); s.id = '部品の形-線の絵'; s.textContent = ".線の絵 { margin: 0; min-width: 0; }\n.線の絵-絵 { display: block; width: 100%; }\n.線の絵-線 { stroke: var(--差し色); }\n.線の絵-目もり { display: flex; justify-content: space-between; gap: 8px; font-size: .78rem; color: var(--うすい字); font-variant-numeric: tabular-nums; }\n.線の絵-無い { font-size: .85rem; color: var(--うすい字); }\n"; 世.document.head.appendChild(s); })();
})(typeof window === 'object' ? window : this);
