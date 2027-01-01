// ⚠ 機械が写した物。ここを直さない。本物は骨組みの棚の部品「紙の頁」（版 893434cb27）。直すのも新しくするのも骨組みで: node dasu.js 取りこむ
(function (世) {
var 土台 = { 部品を置く: function (札, 作り) {
  var 借り = {}; (札.借りる || []).forEach(function (n) { Object.defineProperty(借り, n, { get: function () { return typeof module === 'object' && module.exports ? require('./' + n + '.js') : 世[n]; } }); });
  var 道具 = { 借り: 借り }, 物 = 作り(道具);
  if (typeof module === 'object' && module.exports) module.exports = 物; else 世[札.名前] = 物;
} };
// ==== ここから 部品の中身（そのまま） ====
// 紙の頁（棚）: 置いた物の一覧（紙の道具 の 紙）を、直せる A4 の頁（HTML）にする。頁から一覧へも戻す。頁を そのまま絵にもする（印刷・PDF・画像のため）
//  ・頁 = <section class="kami"> が紙1枚。中の物は class="oki" で、left・top・width・height を px で持つ（A4 のたて = 794×1123）。だから 指で動かす・大きさを変える が そのまま style の直しになる
//  ・使い方: 紙の頁.頁にする(紙, { 題, 絵の名: 番 → 'img/…' }) → HTML ／ 白い紙({ 題, 横 }) → HTML
//      紙の頁.頁から(文書, 絵を読む(src) → Promise({ 型, 中身 })) → Promise(紙)（文書 = 頁を開いて並べ終えた document）
//      紙の頁.絵にする(HTML, { 絵を読む(src) → Promise(Blob), 書体を読む(住所) → Promise(返事), 倍 }) → Promise([canvas…])。書体は 使っている字の分だけ 字の置き場から入れる
//      紙の頁.書体の列('kawaii手書き文字') → font-family の字 ／ 書体々 = 選べる書体の表
// 売り物に: 使ってよい（素材なし・うちで書いた物。書体は Google Fonts の自由に使える物を その場で読む）
土台.部品を置く({ 名前: '紙の頁', 役: '1枚物の紙（チラシなど）を 直せる頁にする・頁を絵やパワポの元に戻す', 道具: [] }, function () {
  // [合う名, 頁で使う書体, 字の置き場の名, 見せる名]
  var 書体表 = [
    [/kawaii|手書|てがき|ふい字|あずき|しねきゃぷしょん|Yomogi/i, 'Yomogi', 'Yomogi', '手書き'], [/丸[ｺゴ]|Maru|メイリオ|Meiryo/i, 'Kosugi Maru', 'Kosugi+Maru', 'まるい字'], [/BIZ UDPゴ|BIZ UDPG|UDPゴシック/i, 'BIZ UDPGothic', 'BIZ+UDPGothic:wght@400;700', '読みやすい字'], [/BIZ UD/i, 'BIZ UDGothic', 'BIZ+UDGothic:wght@400;700', ''],
    [/ﾎﾟｯﾌﾟ|ポップ|Pop/i, 'Mochiy Pop One', 'Mochiy+Pop+One', 'ポップ'], [/教科書|Klee/i, 'Klee One', 'Klee+One:wght@400;600', 'えんぴつ'], [/明朝|Mincho|Serif/i, 'Noto Serif JP', 'Noto+Serif+JP:wght@400;700', '明朝'], [/./, 'Noto Sans JP', 'Noto+Sans+JP:wght@400;700', 'ふつう']
  ];
  function 逃(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function 表で(名) { return 書体表.filter(function (x) { return x[0].test(名 || ''); })[0] || 書体表[書体表.length - 1]; }
  function 書体の列(名) { var n = String(名 || '').replace(/["'<>;{}\\]/g, '').trim(), x = 表で(n); return (n && n !== x[1] ? "'" + n + "'," : '') + "'" + x[1] + "'" + (x[1] === 'Noto Serif JP' ? ',serif' : ',sans-serif'); }
  function 書体の口(名々) { var a = []; 名々.forEach(function (n) { var k = 表で(n)[2]; if (a.indexOf(k) < 0) a.push(k); }); return a.length ? 'https://fonts.googleapis.com/css2?' + a.map(function (k) { return 'family=' + k; }).join('&') + '&display=swap' : ''; }
  function 使う書体(h) { var 出 = [], m, re = /font-family:\s*([^;"]+)/g; while ((m = re.exec(h))) { var a = m[1].replace(/&#39;/g, "'").split(',').map(function (s) { return s.replace(/['"]/g, '').trim(); }); a.forEach(function (n) { 書体表.forEach(function (x) { if (x[1] === n && 出.indexOf(n) < 0) 出.push(n); }); }); } return 出; }
  var 形 = '@page{size:A4 portrait;margin:0}*{box-sizing:border-box}html{background:#cfcac0;-webkit-text-size-adjust:none;text-size-adjust:none}body{margin:0 auto;width:794px;color:#222;-webkit-print-color-adjust:exact;print-color-adjust:exact}.kami{position:relative;width:794px;height:1123px;overflow:hidden;background:#fff;margin:0 0 16px;break-after:page}.kami:last-child{margin-bottom:0;break-after:auto}' +
    '.oki{position:absolute;margin:0}img.oki{display:block}.ji{display:flex;flex-direction:column;justify-content:flex-start;overflow-wrap:anywhere}.ji p{margin:0;white-space:pre-wrap;line-height:1.2;width:100%}.ji[style*="nowrap"] p{white-space:pre}.hyo{border-collapse:collapse;table-layout:fixed}.hyo td{border:1px solid #888;padding:3px 6px;vertical-align:middle;overflow-wrap:anywhere}.hyo p{margin:0;white-space:pre-wrap;line-height:1.25}@media print{html{background:none}.kami{margin:0}}';
  function 頭(題, 横, 書体) { var u = 書体の口(書体); return '<!DOCTYPE html>\n<html lang="ja">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=' + (横 ? 1123 : 794) + '">\n<title>' + 逃(題 || 'チラシ') + '</title>\n' + (u ? '<link rel="stylesheet" href="' + 逃(u) + '">\n' : '') + '<style>\n' + (横 ? 形.replace('A4 portrait', 'A4 landscape').replace(/794px/g, '一px').replace(/1123px/g, '794px').replace(/一px/g, '1123px') : 形) + '\n</style>\n</head>\n<body data-kami="A4">\n<main>\n'; }
  var 尾 = '</main>\n</body>\n</html>\n';
  function 数(n) { return String(+(+n || 0).toFixed(1)); }
  function 走の形(r) { return 'font-size:' + 数(r.大) + 'px;color:' + (r.色 || '#000') + (r.太 ? ';font-weight:700' : '') + (r.斜 ? ';font-style:italic' : '') + (r.線 ? ';text-decoration:underline' : '') + (r.地 ? ';background:' + r.地 : '') + (r.書体 ? ';font-family:' + 書体の列(r.書体) : ''); }
  function 段の字(d) {
    var a = d.走 || [], 主 = a[0], 全 = a.map(function (r) { return r.字; }).join(''); if (!主) return '<p><br></p>'; var s = 'text-align:' + (d.揃 || 'left') + ';line-height:' + 数((d.行 || 1) * 1.2 * 100) / 100 + ';' + 走の形(主.地 ? Object.assign({}, 主, { 地: '' }) : 主) + (d.前 ? ';margin-top:' + 数(d.前) + 'px' : '') + (d.後 ? ';margin-bottom:' + 数(d.後) + 'px' : '') + (d.左 ? ';padding-left:' + 数(d.左) + 'px' : '') + (d.頭 ? ';text-indent:' + 数(d.頭) + 'px' : '');
    if (!全.replace(/\n/g, '')) return '<p style="' + s + '"><br></p>'; return '<p style="' + s + '">' + (d.印 ? 逃(d.印) + ' ' : '') + a.map(function (r, i) { var t = 逃(r.字).replace(/\n/g, '<br>'), 同 = i && ['大', '色', '太', '斜', '線', '書体'].every(function (k) { return (r[k] || '') === (主[k] || ''); }); return (!i || 同) && !r.地 ? t : '<span style="' + 走の形(r) + (主.太 && !r.太 ? ';font-weight:400' : '') + '">' + t + '</span>'; }).join('') + '</p>';
  }
  function 位置(x) { return 'left:' + 数(x.x) + 'px;top:' + 数(x.y) + 'px;width:' + 数(x.w) + 'px;height:' + 数(x.h) + 'px' + (x.回 || x.逆 ? ';transform:' + [x.回 ? 'rotate(' + x.回 + 'deg)' : '', /x/.test(x.逆 || '') ? 'scaleX(-1)' : '', /y/.test(x.逆 || '') ? 'scaleY(-1)' : ''].filter(Boolean).join(' ') : ''); }
  function 角の字(k) { return k ? ';border-radius:' + (typeof k === 'number' ? 数(k) + 'px' : k) : ''; }
  function 物の字(x, o) { o = o || {};
    if (x.種 === '絵') { var 名 = o.絵の名(x.絵, x); return 名 ? '<img class="oki" src="' + 逃(名) + '" alt="' + 逃(x.名 || '') + '" style="' + 位置(x) + (x.透 < 1 ? ';opacity:' + x.透 : '') + (x.灰 && !o.灰は済み ? ';filter:grayscale(1)' : '') + (x.合 ? ';object-fit:' + x.合 : '') + 角の字(x.角) + '">\n' : ''; }
    if (x.種 === '形') return '<svg class="oki" viewBox="0 0 1000 1000" preserveAspectRatio="none" style="' + 位置(x) + ';overflow:visible"><path d="' + 逃(x.道) + '" fill="' + (x.地 || 'none') + '" stroke="' + (x.線 || 'none') + '" stroke-width="' + 数(x.線太 || 1) + '" vector-effect="non-scaling-stroke"/></svg>\n';
    if (x.種 === '表') { var 計 = x.列.reduce(function (s, n) { return s + n; }, 0) || 1; return '<table class="oki hyo" style="left:' + 数(x.x) + 'px;top:' + 数(x.y) + 'px;width:' + 数(x.w) + 'px"><colgroup>' + x.列.map(function (n) { return '<col style="width:' + (n / 計 * 100).toFixed(2) + '%">'; }).join('') + '</colgroup><tbody>' + x.行.map(function (r) { return '<tr style="height:' + 数(r.高) + 'px">' + r.升.filter(function (c) { return !c.隠; }).map(function (c) { return '<td' + (c.横 > 1 ? ' colspan="' + c.横 + '"' : '') + (c.縦 > 1 ? ' rowspan="' + c.縦 + '"' : '') + (c.地 ? ' style="background:' + c.地 + '"' : '') + '>' + (c.段 || []).map(段の字).join('') + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>\n'; }
    var y = x.余 || [0, 0, 0, 0], 空 = !(x.段 && x.段.length); return '<div class="oki ' + (空 ? 'waku' : 'ji') + '" style="' + 位置(x) + (空 ? '' : ';padding:' + y.map(function (n) { return 数(n) + 'px'; }).join(' ')) + (x.縦 && x.縦 !== '上' ? ';justify-content:' + (x.縦 === '中' ? 'center' : 'flex-end') : '') + (x.地 ? ';background:' + x.地 : '') + (x.線 ? ';border:' + 数(x.線太 || 1) + 'px solid ' + x.線 : '') + 角の字(x.角) + (x.縦書き ? ';writing-mode:vertical-rl' : '') + (x.折らない ? ';white-space:nowrap' : '') + '">' + (空 ? '' : x.段.map(段の字).join('')) + '</div>\n';
  }
  function 書体々は(紙) { var 出 = []; 紙.頁.forEach(function (p) { (function 回(列) { 列.forEach(function (x) { (x.段 || []).forEach(function (d) { (d.走 || []).forEach(function (r) { if (r.書体 && 出.indexOf(r.書体) < 0) 出.push(r.書体); }); }); (x.行 || []).forEach(function (r) { 回(r.升); }); }); })(p.物); }); return 出; }
  function 頁にする(紙, o) { return 頭(o.題, 紙.幅 > 紙.高, 書体々は(紙)) + 紙.頁.map(function (p, i) { return '<section class="kami" id="kami' + (i + 1) + '"' + (p.色 && p.色 !== '#ffffff' ? ' style="background:' + p.色 + '"' : '') + '>\n' + p.物.map(function (x) { return 物の字(x, o); }).join('') + '</section>\n'; }).join('') + 尾; }
  function 白い紙(o) { o = o || {}; var W = o.横 ? 1123 : 794; return 頁にする({ 幅: W, 高: o.横 ? 794 : 1123, 絵: [], 頁: [{ 色: '#ffffff', 物: [{ 種: '字', x: 40, y: 60, w: W - 80, h: 110, 余: [6, 10, 6, 10], 縦: '中', 段: [{ 揃: 'center', 行: 1, 走: [{ 字: o.題 || 'ここに題', 大: 64, 色: '#c2571a', 太: true, 書体: 'Kosugi Maru' }] }] }, { 種: '字', x: 60, y: 760, w: W - 120, h: 240, 余: [6, 10, 6, 10], 縦: '上', 段: ['日時：', '場所：', '内容：'].map(function (t) { return { 揃: 'left', 行: 1.4, 走: [{ 字: t, 大: 30, 色: '#333333', 書体: 'Kosugi Maru' }] }; }) }] }] }, { 題: o.題, 絵の名: function () { return ''; } }); }

  // 段の列を 幅の中に置いた時の高さ（画面の外で測る）。画面の無い所では null
  var 測り台 = null; function 高さ(段々, 幅) {
    if (typeof DOMParser !== 'function' || typeof document !== 'object' || !document.body) return null;
    if (!測り台) { 測り台 = document.createElement('div'); 測り台.setAttribute('aria-hidden', 'true'); 測り台.style.cssText = 'position:absolute;left:-4000px;top:0;visibility:hidden;font-family:sans-serif'; document.body.appendChild(測り台); }
    var e = document.importNode(new DOMParser().parseFromString(物の字({ 種: '字', x: 0, y: 0, w: 幅, h: 0, 段: 段々 }), 'text/html').body.firstElementChild, true); e.style.position = 'static'; e.style.height = 'auto'; e.style.boxSizing = 'border-box'; e.style.display = 'flex'; e.style.flexDirection = 'column';
    Array.prototype.forEach.call(e.querySelectorAll('p'), function (p) { p.style.marginTop = p.style.marginTop || '0'; p.style.marginBottom = p.style.marginBottom || '0'; p.style.whiteSpace = 'pre-wrap'; }); 測り台.appendChild(e); var h = e.getBoundingClientRect().height; e.remove(); return h;
  }

  // ---------- 頁 → 置いた物の一覧（パワポに書き出す元）。見えているままの場所と大きさを測る
  function 色字(c) { var m = /rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)/.exec(c || ''); if (!m || m[4] === '0') return ''; var h = function (n) { n = Math.round(+n); return (n < 16 ? '0' : '') + n.toString(16); }; return '#' + h(m[1]) + h(m[2]) + h(m[3]) + (m[4] != null && +m[4] < 1 ? h(+m[4] * 255) : ''); }
  function 頁から(文書, 絵を読む) {
    var 窓 = 文書.defaultView, 絵 = [], 絵番 = {}, 待 = []; function px(v) { return parseFloat(v) || 0; }
    function 番(src) { if (絵番[src] == null) { var n = 絵番[src] = 絵.length; 絵.push(null); 待.push(絵を読む(src).then(function (x) { 絵[n] = Object.assign({ 名: src.split('/').pop() }, x); }, function () { })); } return 絵番[src]; }
    function 走を(p) {
      var 出 = []; (function 回(n, 地, 線) { Array.prototype.forEach.call(n.childNodes, function (c) {
        if (c.nodeType === 3) { var t = c.data.replace(/[\r\n]+/g, ''); if (!t) return; var s = 窓.getComputedStyle(c.parentElement), r = { 字: t, 大: px(s.fontSize), 色: 色字(s.color) || '#000000' }; if (+s.fontWeight >= 600) r.太 = true; if (s.fontStyle === 'italic') r.斜 = true; if (線) r.線 = true; if (地) r.地 = 地; r.書体 = s.fontFamily.split(',')[0].replace(/["']/g, '').trim(); var z = 出[出.length - 1]; if (z && ['大', '色', '太', '斜', '線', '地', '書体'].every(function (k) { return z[k] === r[k]; })) z.字 += t; else 出.push(r); }
        else if (c.nodeName === 'BR') { if (出.length) 出[出.length - 1].字 += '\n'; } else if (c.nodeType === 1) { var q = 窓.getComputedStyle(c); 回(c, 色字(q.backgroundColor) || 地, 線 || /underline/.test(q.textDecorationLine || q.textDecoration || '')); }
      }); })(p, '', /underline/.test(窓.getComputedStyle(p).textDecorationLine || '')); if (!出.length) { var s0 = 窓.getComputedStyle(p); 出.push({ 字: '', 大: px(s0.fontSize), 色: 色字(s0.color) || '#000000' }); } var 末 = 出[出.length - 1]; 末.字 = 末.字.replace(/\n$/, ''); return 出;
    }
    function 段を(e) { var ps = Array.prototype.filter.call(e.children, function (c) { return /^(P|DIV|H[1-6]|LI)$/.test(c.nodeName); }); if (!ps.length) ps = [e]; return ps.map(function (p) { var s = 窓.getComputedStyle(p), 走 = 走を(p); return { 揃: { center: 'center', right: 'right', end: 'right' }[s.textAlign] || 'left', 行: +((px(s.lineHeight) || px(s.fontSize) * 1.2) / px(s.fontSize) / 1.2).toFixed(3), 前: p === e ? 0 : px(s.marginTop), 後: p === e ? 0 : px(s.marginBottom), 左: p === e ? 0 : px(s.paddingLeft), 頭: px(s.textIndent), 走: 走 }; }); }
    var 面々 = Array.prototype.slice.call(文書.querySelectorAll('.kami')), W = 0, H = 0, 頁 = 面々.map(function (k) {
      var 基 = k.getBoundingClientRect(); W = W || 基.width; H = H || 基.height; var 物 = []; Array.prototype.forEach.call(k.querySelectorAll('.oki, img:not(.oki)'), function (e) {
        var s = 窓.getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden') return; var 親 = e.offsetParent && e.offsetParent !== k ? e.offsetParent.getBoundingClientRect() : 基, r = e.getBoundingClientRect(), 回 = 0, 逆 = '', w = e.offsetWidth || px(s.width) || r.width, h = e.offsetHeight || px(s.height) || r.height, cx = (r.left + r.right) / 2 - 基.left, cy = (r.top + r.bottom) / 2 - 基.top;
        var m = /matrix\(([^)]+)\)/.exec(s.transform); if (m) { var v = m[1].split(',').map(Number); if (v[0] * v[3] - v[1] * v[2] < 0) { 逆 = 'x'; v[0] = -v[0]; v[1] = -v[1]; } 回 = +(Math.atan2(v[1], v[0]) * 180 / Math.PI).toFixed(1); }
        var x = { x: +(cx - w / 2).toFixed(1), y: +(cy - h / 2).toFixed(1), w: +w.toFixed(1), h: +h.toFixed(1) }; if (回) x.回 = 回; if (逆) x.逆 = 逆; var 角 = /%/.test(s.borderTopLeftRadius) ? '50%' : px(s.borderTopLeftRadius);
        if (e.nodeName === 'IMG') { var src = e.getAttribute('data-moto') || e.getAttribute('src') || ''; if (!src) return; x.種 = '絵'; x.絵 = 番(src); x.名 = e.getAttribute('alt') || ''; if (+s.opacity < 1) x.透 = +s.opacity; if (/grayscale/.test(s.filter)) x.灰 = true; if (角 === '50%' || 角 >= Math.min(w, h) / 2 - 1) x.角 = '50%'; if (s.objectFit === 'contain' && e.naturalWidth) { var 比 = Math.min(w / e.naturalWidth, h / e.naturalHeight), 位 = (s.objectPosition || '50% 50%').split(' ').map(function (v) { return /%/.test(v) ? parseFloat(v) / 100 : .5; }), 幅2 = e.naturalWidth * 比, 高2 = e.naturalHeight * 比; if (!回) { x.x += (w - 幅2) * 位[0]; x.y += (h - 高2) * 位[1]; } else { x.x += (w - 幅2) / 2; x.y += (h - 高2) / 2; } x.w = 幅2; x.h = 高2; } if (s.objectFit === 'cover' && e.naturalWidth) { var a = e.naturalWidth / e.naturalHeight, b = w / h; x.切 = a > b ? [(1 - b / a) / 2, 0, (1 - b / a) / 2, 0] : [0, (1 - a / b) / 2, 0, (1 - a / b) / 2]; } }
        else if (e.nodeName.toLowerCase() === 'svg') { var p = e.querySelector('path'); if (!p) return; x.種 = '形'; x.道 = p.getAttribute('d'); x.地 = 色字(窓.getComputedStyle(p).fill); x.線 = 色字(窓.getComputedStyle(p).stroke); x.線太 = px(窓.getComputedStyle(p).strokeWidth); }
        else if (e.nodeName === 'TABLE') { var 列数 = 0, 行 = Array.prototype.map.call(e.rows, function (r) { var 升 = []; Array.prototype.forEach.call(r.cells, function (c) { var q = { 段: 段を(c), 地: 色字(窓.getComputedStyle(c).backgroundColor) }; if (c.colSpan > 1) q.横 = c.colSpan; if (c.rowSpan > 1) q.縦 = c.rowSpan; 升.push(q); for (var i = 1; i < c.colSpan; i++) 升.push({ 段: [], 地: '', 隠: true }); }); 列数 = Math.max(列数, 升.length); return { 高: r.offsetHeight, 升: 升 }; }); x.種 = '表'; x.列 = Array.from({ length: 列数 }, function (_, i) { var c = e.querySelectorAll('col')[i]; return c && c.getBoundingClientRect().width || w / 列数; }); x.行 = 行; }
        else { x.種 = '字'; x.段 = e.classList.contains('waku') && !e.textContent.trim() ? [] : 段を(e); x.余 = [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map(px); x.縦 = { center: '中', 'flex-end': '下' }[s.justifyContent] || '上'; x.地 = 色字(s.backgroundColor); x.線太 = px(s.borderTopWidth); x.線 = x.線太 && s.borderTopStyle !== 'none' ? 色字(s.borderTopColor) : ''; x.角 = 角; if (/vertical/.test(s.writingMode)) x.縦書き = true; }
        物.push(x);
      }); return { 色: 色字(窓.getComputedStyle(k).backgroundColor) || '#ffffff', 物: 物 };
    });
    return Promise.all(待).then(function () { return { 幅: Math.round(W) || 794, 高: Math.round(H) || 1123, 頁: 頁, 絵: 絵, 注: [] }; });
  }

  // ---------- 頁 → 絵。書体は、使っている字の入った片だけを読んで 絵の中に入れる
  function b64(b) { return new Promise(function (ok, ng) { var f = new FileReader(); f.onload = function () { ok(f.result); }; f.onerror = ng; f.readAsDataURL(b); }); }
  var 片々 = {}; function 取る(u, 外) { return 片々[u] || (片々[u] = Promise.resolve().then(function () { return 外(u); }).then(function (r) { if (!r.ok) throw new Error('書体が読めない'); return r; }).then(function (r) { return /css2/.test(u) ? r.text() : r.blob().then(b64); }).catch(function (e) { delete 片々[u]; throw e; })); }
  function 書体を入れる(h, 外) {
    var u = 書体の口(使う書体(h)); if (!u || !外) return Promise.resolve({ 字: '', 欠: !!u }); var 字 = {}; Array.from(h.replace(/<style[\s\S]*?<\/style>|<[^>]+>/g, '')).forEach(function (c) { 字[c.codePointAt(0)] = 1; }); 字 = Object.keys(字).map(Number); var 欠 = false;
    return 取る(u, 外).then(function (css) {
      var 面 = css.match(/@font-face\s*{[^}]+}/g) || []; return Promise.all(面.filter(function (f) { var r = /unicode-range:\s*([^;}]+)/.exec(f); if (!r) return true; var 域 = r[1].split(',').map(function (s) { var a = s.trim().replace(/^U\+/i, '').split('-'); return [parseInt(a[0].replace(/\?/g, '0'), 16), parseInt((a[1] || a[0]).replace(/\?/g, 'F'), 16)]; }); return 字.some(function (c) { return 域.some(function (a) { return c >= a[0] && c <= a[1]; }); }); }).map(function (f) { var m = /url\(([^)]+)\)/.exec(f); return m ? 取る(m[1].replace(/['"]/g, ''), 外).then(function (d) { return f.replace(m[0], 'url(' + d + ')'); }, function () { 欠 = true; return ''; }) : ''; }));
    }).then(function (a) { return { 字: a.join('\n'), 欠: 欠 }; }, function () { return { 字: '', 欠: true }; });
  }
  // 紙の大きさ [横, 縦]（px）。決まりの @page の size を読む: 「1123px 632px」の形か、A4 の縦・横
  function 紙の寸(css) { var m = /size:\s*(\d+)px\s+(\d+)px/.exec(css); return m ? [+m[1], +m[2]] : /size:\s*A4 landscape/.test(css) ? [1123, 794] : [794, 1123]; }
  function 絵にする(h, o) {
    o = o || {}; var 倍 = o.倍 || 2, d = new DOMParser().parseFromString(h, 'text/html'); Array.prototype.forEach.call(d.querySelectorAll('script,link,iframe,object,embed'), function (e) { e.remove(); }); Array.prototype.forEach.call(d.querySelectorAll('*'), function (e) { Array.prototype.slice.call(e.attributes).forEach(function (a) { if (/^on/i.test(a.name)) e.removeAttribute(a.name); }); });
    var 絵々 = Array.prototype.slice.call(d.querySelectorAll('img')), 欠 = []; return Promise.all([書体を入れる(h, o.書体を読む)].concat(絵々.map(function (e) { var s = e.getAttribute('src') || ''; return (/^data:/.test(s) ? Promise.resolve(s) : Promise.resolve(o.絵を読む(s)).then(function (b) { if (!b) throw 0; return b64(b); })).then(function (u) { e.setAttribute('src', u); }, function () { 欠.push(s); e.remove(); }); }))).then(function (a) {
      var css = Array.prototype.map.call(d.querySelectorAll('style'), function (s) { return s.textContent; }).join('\n').replace(/@import[^;]+;/g, '') + a[0].字, 面 = Array.prototype.slice.call(d.querySelectorAll('.kami')), 出 = [];
      return 面.reduce(function (p, k) { return p.then(function () {
        var 寸 = 紙の寸(css), W = 寸[0], H = 寸[1]; k.style.margin = '0'; var 箱 = document.implementation.createHTMLDocument('').createElement('div'); 箱.setAttribute('xmlns', 'http://www.w3.org/1999/xhtml'); 箱.setAttribute('style', 'width:' + W + 'px;height:' + H + 'px;color:#222;overflow:hidden'); var st = 箱.ownerDocument.createElement('style'); st.textContent = css; 箱.appendChild(st); 箱.appendChild(箱.ownerDocument.importNode(k, true));
        var s = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W * 倍 + '" height="' + H * 倍 + '" viewBox="0 0 ' + W + ' ' + H + '"><foreignObject x="0" y="0" width="' + W + '" height="' + H + '">' + new XMLSerializer().serializeToString(箱) + '</foreignObject></svg>';
        function 描く(待つ) { return new Promise(function (ok, ng) { var im = new Image(); im.onload = function () { setTimeout(function () { ok(im); }, 待つ); }; im.onerror = function () { ng(new Error('紙を絵にできなかった')); }; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s); }); }
        return 描く(60).then(function () { return 描く(120); }).then(function (im) { var c = document.createElement('canvas'); c.width = W * 倍; c.height = H * 倍; var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height); 出.push(c); }); // 1回目は中の絵と書体の用意、2回目で描く
      }); }, Promise.resolve()).then(function () { 出.欠けた絵 = 欠; 出.書体が欠けた = a[0].欠; return 出; });
    });
  }
  return { 高さ: 高さ, 頁にする: 頁にする, 白い紙: 白い紙, 頁から: 頁から, 絵にする: 絵にする, 紙の寸: 紙の寸, 書体の列: 書体の列, 書体の口: 書体の口, 使う書体: 使う書体, 書体々: 書体表.filter(function (x) { return x[3]; }).map(function (x) { return { 名: x[3], 書体: x[1] }; }), 物の字: 物の字 };
});
// ==== ここまで ====
})(typeof window === 'object' ? window : this);
