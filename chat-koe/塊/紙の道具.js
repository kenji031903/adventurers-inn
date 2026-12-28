// ⚠ 機械が写した物。ここを直さない。本物は骨組みの棚の部品「紙の道具」（版 f186e30154）。直すのも新しくするのも骨組みで: node dasu.js 取りこむ
(function (世) {
var 土台 = { 部品を置く: function (札, 作り) {
  var 借り = {}; (札.借りる || []).forEach(function (n) { Object.defineProperty(借り, n, { get: function () { return typeof module === 'object' && module.exports ? require('./' + n + '.js') : 世[n]; } }); });
  var 道具 = { 借り: 借り }, 物 = 作り(道具);
  if (typeof module === 'object' && module.exports) module.exports = 物; else 世[札.名前] = 物;
} };
// ==== ここから 部品の中身（そのまま） ====
// 紙の道具（棚）: パワーポイントを読んで「置いた物の一覧」にし、置いた物の一覧から パワーポイントや PDF を作る。外へは何も送らない
//  ・紙 = { 幅, 高, 頁: [{ 色, 物: [物…] }], 絵: [{ 名, 型, 中身: Uint8Array }], 注: [くずれるかもしれない所] }。長さは全部 px（A4 のたて = 794×1123）
//  ・物 = { 種: '絵', 絵: 絵の番, 切?: [左,上,右,下 の割合], 灰?, 透?, 回?, 逆? } ／ { 種: '字', 段: [段…], 地?, 線?, 線太?, 角?, 余: [上,右,下,左], 縦: '上'|'中'|'下' } ／ { 種: '形', 道: 'M0 0L…Z'（0〜1000 の升目）, 地?, 線?, 線太? } ／ { 種: '表', 列: [幅…], 行: [{ 高, 升: [{ 段, 地?, 横?, 縦?, 隠? }] }] }。どれも x, y, w, h を持つ
//  ・段 = { 揃: 'left'|'center'|'right', 行: 行の高さの倍率, 前, 後, 左, 頭, 印?, 走: [{ 字, 大, 色, 太?, 斜?, 線?, 地?, 書体? }] }。字の中の \n は改行
//  ・使い方: 紙の道具.パワポを読む(中身, { 幅, 高 }) → Promise(紙)／パワポにする(紙) → Uint8Array／PDFにする([{ 中身: JPEG, w, h }…], { 幅mm, 高mm }) → Uint8Array
//      解く(zip) → Promise({ 名: Uint8Array })／束ねる([[名, 中身]…]) → Uint8Array／木に(XML の字) → 木
// 売り物に: 使ってよい（素材なし・うちで書いた物）
土台.部品を置く({ 名前: '紙の道具', 役: 'パワポを読んで 置いた物の一覧にする・一覧から パワポと PDF を作る（チラシなど 1枚物に）', 道具: [] }, function () {
  var 解読 = new TextDecoder(), 符号 = new TextEncoder();
  // ---------- zip
  function 膨らます(b) { return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer().then(function (a) { return new Uint8Array(a); }); }
  function 解く(b, 要るか) {
    b = b instanceof Uint8Array ? b : new Uint8Array(b); var v = new DataView(b.buffer, b.byteOffset, b.byteLength), i = b.length - 22, 底 = Math.max(0, i - 65600); while (i >= 底 && v.getUint32(i, true) !== 0x06054b50) i--;
    if (i < 底 || i < 0) return Promise.reject(new Error('この形のファイルは読めない'));
    var n = v.getUint16(i + 10, true), p = v.getUint32(i + 16, true), 出 = {}, 待 = [], 量 = 0;
    for (var k = 0; k < n && p + 46 <= b.length && v.getUint32(p, true) === 0x02014b50; k++) {
      var 法 = v.getUint16(p + 10, true), 縮 = v.getUint32(p + 20, true), 元 = v.getUint32(p + 24, true), 名長 = v.getUint16(p + 28, true), 所 = v.getUint32(p + 42, true), 名 = 解読.decode(b.subarray(p + 46, p + 46 + 名長)); p += 46 + 名長 + v.getUint16(p + 30, true) + v.getUint16(p + 32, true);
      if (/\/$/.test(名) || (要るか && !要るか(名))) continue; 量 += 元; if (量 > 3e8) return Promise.reject(new Error('ファイルが大きすぎる'));
      var 頭 = 所 + 30 + v.getUint16(所 + 26, true) + v.getUint16(所 + 28, true), 体 = b.subarray(頭, 頭 + 縮); if (法 === 0) 出[名] = 体; else if (法 === 8) 待.push((function (名, 体) { return 膨らます(体).then(function (x) { 出[名] = x; }); })(名, 体));
    }
    return Promise.all(待).then(function () { return 出; });
  }
  var 印表; function 印(b) { if (!印表) { 印表 = []; for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; 印表[n] = c >>> 0; } } var r = 0xFFFFFFFF; for (var i = 0; i < b.length; i++) r = 印表[(r ^ b[i]) & 255] ^ (r >>> 8); return (r ^ 0xFFFFFFFF) >>> 0; }
  function つなぐ(列) { var n = 0, o = 0; 列.forEach(function (x) { n += x.length; }); var 出 = new Uint8Array(n); 列.forEach(function (x) { 出.set(x, o); o += x.length; }); return 出; }
  function 並べ(列) { var n = 列.reduce(function (s, x) { return s + x[0]; }, 0), b = new Uint8Array(n), v = new DataView(b.buffer), o = 0; 列.forEach(function (x) { if (x[0] === 2) v.setUint16(o, x[1], true); else v.setUint32(o, x[1], true); o += x[0]; }); return b; }
  function 束ねる(品) {
    var 体 = [], 録 = [], 所 = 0; 品.forEach(function (x) {
      var 名 = 符号.encode(x[0]), 中 = typeof x[1] === 'string' ? 符号.encode(x[1]) : x[1], c = 印(中), 共 = [[2, 20], [2, 0x0800], [2, 0], [2, 0], [2, 0x5B97], [4, c], [4, 中.length], [4, 中.length], [2, 名.length], [2, 0]];
      体.push(並べ([[4, 0x04034b50]].concat(共)), 名, 中); 録.push(並べ([[4, 0x02014b50], [2, 20]].concat(共, [[2, 0], [2, 0], [2, 0], [4, 0], [4, 所]])), 名); 所 += 30 + 名.length + 中.length;
    });
    var 録字 = つなぐ(録); return つなぐ(体.concat([録字, 並べ([[4, 0x06054b50], [2, 0], [2, 0], [2, 品.length], [2, 品.length], [4, 録字.length], [4, 所], [2, 0]])]));
  }
  // ---------- XML → 木 { n: 名, a: { 属性 }, c: [子], t: 字 }
  function 戻字(s) { return s.replace(/&(#x?[0-9a-f]+|lt|gt|amp|quot|apos);/gi, function (m, k) { return k.charAt(0) === '#' ? String.fromCodePoint(/^#x/i.test(k) ? parseInt(k.slice(2), 16) : +k.slice(1)) : { lt: '<', gt: '>', amp: '&', quot: '"', apos: "'" }[k.toLowerCase()]; }); }
  function 木に(s) {
    if (typeof s !== 'string') s = 解読.decode(s); var 根 = { n: '', a: {}, c: [], t: '' }, 山 = [根], re = /<!--[\s\S]*?-->|<\?[\s\S]*?\?>|<!\[CDATA\[([\s\S]*?)\]\]>|<!DOCTYPE[^>]*>|<\/([^\s>]+)\s*>|<([^\s\/>]+)((?:\s+[^\s=]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/?)>|([^<]+)/g, m;
    while ((m = re.exec(s))) { var 今 = 山[山.length - 1]; if (m[3]) { var x = { n: m[3], a: {}, c: [], t: '' }, q, ar = /([^\s=]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g; while ((q = ar.exec(m[4]))) x.a[q[1]] = 戻字(q[2] != null ? q[2] : q[3]); 今.c.push(x); if (!m[5]) 山.push(x); } else if (m[2]) { if (山.length > 1) 山.pop(); } else if (m[1] != null) 今.t += m[1]; else if (m[6]) 今.t += 戻字(m[6]); }
    return 根;
  }
  function 子(x, 道) { return String(道).split('/').reduce(function (y, n) { return y && y.c.filter(function (z) { return z.n === n; })[0] || null; }, x); }
  function 子々(x, n) { return x ? x.c.filter(function (z) { return z.n === n; }) : []; }
  function 奥(x, n) { var 出 = []; (function 回(y) { y.c.forEach(function (z) { if (z.n === n) 出.push(z); 回(z); }); })(x); return 出; }
  function 真(v) { return v === '1' || v === 'true' || v === 'on'; }

  // ---------- 色
  function 十六(n) { n = Math.max(0, Math.min(255, Math.round(n))); return (n < 16 ? '0' : '') + n.toString(16); }
  function 色相(r, g, b) { r /= 255; g /= 255; b /= 255; var M = Math.max(r, g, b), m = Math.min(r, g, b), l = (M + m) / 2, d = M - m, h = 0, s = d ? d / (1 - Math.abs(2 * l - 1)) : 0; if (d) h = M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4; return [h, s, l]; }
  function 三原(h, s, l) { var c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(h % 2 - 1)), m = l - c / 2, a = h < 1 ? [c, x, 0] : h < 2 ? [x, c, 0] : h < 3 ? [0, c, x] : h < 4 ? [0, x, c] : h < 5 ? [x, 0, c] : [c, 0, x]; return a.map(function (v) { return (v + m) * 255; }); }
  var 名の色 = { black: '000000', white: 'ffffff', red: 'ff0000', green: '008000', blue: '0000ff', yellow: 'ffff00', orange: 'ffa500', gray: '808080', pink: 'ffc0cb', purple: '800080' };
  function 色を(x, 題) { // x = solidFill などの中身を持つ札
    if (!x) return ''; var y = x.c.filter(function (z) { return /^a:(srgbClr|schemeClr|sysClr|prstClr|scrgbClr)$/.test(z.n); })[0]; if (!y) return ''; var h = y.n === 'a:srgbClr' ? y.a.val : y.n === 'a:sysClr' ? y.a.lastClr || (/window$/i.test(y.a.val) ? 'ffffff' : '000000') : y.n === 'a:prstClr' ? 名の色[y.a.val] || '000000' : y.n === 'a:schemeClr' ? 題.色(y.a.val) : [y.a.r, y.a.g, y.a.b].map(function (v) { return 十六(parseFloat(v) / 100000 * 255); }).join('');
    if (!/^[0-9a-f]{6}$/i.test(h || '')) return ''; var c = [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); }), 透 = 1;
    y.c.forEach(function (z) { var v = +z.a.val / 100000; if (z.n === 'a:alpha') { 透 = v; return; } if (z.n === 'a:shade') { c = c.map(function (n) { return n * v; }); return; } if (z.n === 'a:tint') { c = c.map(function (n) { return 255 - (255 - n) * v; }); return; } var q = 色相(c[0], c[1], c[2]); if (z.n === 'a:lumMod') q[2] *= v; else if (z.n === 'a:lumOff') q[2] += v; else if (z.n === 'a:satMod') q[1] *= v; else return; q[1] = Math.min(1, q[1]); q[2] = Math.max(0, Math.min(1, q[2])); c = 三原(q[0], q[1], q[2]); });
    return 透 <= 0 ? '' : '#' + c.map(十六).join('') + (透 < 1 ? 十六(透 * 255) : '');
  }
  function 塗り(x, 題, 親塗) { // → 色 か ''（塗らない） か null（書いていない）
    if (!x) return null; if (子(x, 'a:noFill')) return ''; var s = 子(x, 'a:solidFill'); if (s) return 色を(s, 題); if (子(x, 'a:grpFill')) return 親塗 || ''; var g = 子(x, 'a:gradFill/a:gsLst'); if (g) return 色を(g.c[Math.floor(g.c.length / 2)], 題); var p = 子(x, 'a:pattFill/a:fgClr'); return p ? 色を(p, 題) : null;
  }

  // ---------- 決まった形（0〜1000 の升目）。ここに無い形は 四角で置いて 注に残す
  var 形々 = {
    triangle: 'M500 0L1000 1000L0 1000Z', rtTriangle: 'M0 0L1000 1000L0 1000Z', diamond: 'M500 0L1000 500L500 1000L0 500Z', parallelogram: 'M250 0L1000 0L750 1000L0 1000Z', trapezoid: 'M250 0L750 0L1000 1000L0 1000Z', pentagon: 'M500 0L1000 382L809 1000L191 1000L0 382Z', hexagon: 'M250 0L750 0L1000 500L750 1000L250 1000L0 500Z',
    rightArrow: 'M0 250L500 250L500 0L1000 500L500 1000L500 750L0 750Z', leftArrow: 'M1000 250L500 250L500 0L0 500L500 1000L500 750L1000 750Z', downArrow: 'M250 0L250 500L0 500L500 1000L1000 500L750 500L750 0Z', upArrow: 'M250 1000L250 500L0 500L500 0L1000 500L750 500L750 1000Z', homePlate: 'M0 0L750 0L1000 500L750 1000L0 1000Z', chevron: 'M0 0L750 0L1000 500L750 1000L0 1000L250 500Z',
    heart: 'M500 250C600 -80 1180 250 500 1000C-180 250 400 -80 500 250Z', star5: 'M500 0L618 382L1000 382L691 618L809 1000L500 764L191 1000L309 618L0 382L382 382Z', plus: 'M250 0L750 0L750 250L1000 250L1000 750L750 750L750 1000L250 1000L250 750L0 750L0 250L250 250Z', line: 'M0 0L1000 1000', straightConnector1: 'M0 0L1000 1000',
    wedgeRectCallout: 'M0 0L1000 0L1000 800L450 800L250 1000L250 800L0 800Z', wedgeRoundRectCallout: 'M80 0L920 0C975 0 1000 40 1000 120L1000 680C1000 760 975 800 920 800L450 800L250 1000L250 800L80 800C25 800 0 760 0 680L0 120C0 40 25 0 80 0Z', wedgeEllipseCallout: 'M500 0C776 0 1000 179 1000 400C1000 621 776 800 500 800C470 800 440 797 412 793L230 1000L240 740C92 670 0 543 0 400C0 179 224 0 500 0Z'
  };
  function 自由の道(cg, 注) {
    var 道 = '', 点 = function (p, W, H) { return [Math.round(+p.a.x / W * 1000), Math.round(+p.a.y / H * 1000)].join(' '); };
    子々(子(cg, 'a:pathLst'), 'a:path').forEach(function (p) {
      var W = +p.a.w || 1, H = +p.a.h || 1, 今 = null; p.c.forEach(function (k) {
        var q = 子々(k, 'a:pt'); if (q.some(function (z) { return !/^-?\d+$/.test(z.a.x) || !/^-?\d+$/.test(z.a.y); })) { 注('自由な形の一部'); return; } if (k.n === 'a:moveTo') 道 += 'M' + 点(q[0], W, H); else if (k.n === 'a:lnTo') 道 += 'L' + 点(q[0], W, H); else if (k.n === 'a:cubicBezTo') 道 += 'C' + q.map(function (z) { return 点(z, W, H); }).join(' '); else if (k.n === 'a:close') 道 += 'Z';
        else if (k.n === 'a:quadBezTo' && 今) { var a = 今, b = [+q[0].a.x, +q[0].a.y], c = [+q[1].a.x, +q[1].a.y], f = function (u, w) { return { a: { x: u[0] + (w[0] - u[0]) * 2 / 3, y: u[1] + (w[1] - u[1]) * 2 / 3 } }; }; 道 += 'C' + [f(a, b), f(c, b), q[1]].map(function (z) { return 点(z, W, H); }).join(' '); }
        else if (k.n === 'a:arcTo' && 今 && /^-?\d+$/.test(k.a.wR + '')) { var rx = +k.a.wR, ry = +k.a.hR, s = +k.a.stAng / 60000 * Math.PI / 180, w = +k.a.swAng / 60000 * Math.PI / 180, cx = 今[0] - rx * Math.cos(s), cy = 今[1] - ry * Math.sin(s), n = Math.max(1, Math.ceil(Math.abs(w) / (Math.PI / 2))), d = w / n, t = 4 / 3 * Math.tan(d / 4); for (var i = 0; i < n; i++) { var a1 = s + d * i, a2 = a1 + d, P = function (x, y) { return { a: { x: x, y: y } }; }, 終 = [cx + rx * Math.cos(a2), cy + ry * Math.sin(a2)]; 道 += 'C' + [P(cx + rx * (Math.cos(a1) - t * Math.sin(a1)), cy + ry * (Math.sin(a1) + t * Math.cos(a1))), P(終[0] + rx * t * Math.sin(a2), 終[1] - ry * t * Math.cos(a2)), P(終[0], 終[1])].map(function (z) { return 点(z, W, H); }).join(' '); 今 = 終; } return; }
        if (q.length) 今 = [+q[q.length - 1].a.x, +q[q.length - 1].a.y];
      });
    });
    return 道;
  }

  // ---------- パワーポイント → 紙
  function 道を(元, 先) { if (先.charAt(0) === '/') return 先.slice(1); var a = 元.split('/').slice(0, -1); 先.split('/').forEach(function (s) { if (s === '..') a.pop(); else if (s && s !== '.') a.push(s); }); return a.join('/'); }
  function 関々(品, 名) { var 出 = {}, r = 品[名.replace(/([^\/]+)$/, '_rels/$1.rels')]; if (r) 子(木に(r), 'Relationships').c.forEach(function (x) { 出[x.a.Id] = { 先: x.a.TargetMode === 'External' ? '' : 道を(名, x.a.Target || ''), 型: String(x.a.Type || '').split('/').pop() }; }); return 出; }
  function 型で(関, 型) { var k = Object.keys(関).filter(function (i) { return 関[i].型 === 型; })[0]; return k ? 関[k].先 : ''; }
  var 絵の型 = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', bmp: 'image/bmp', svg: 'image/svg+xml' };
  function パワポを読む(中身, o) {
    o = o || {}; return 解く(中身, function (n) { return /\.(xml|rels|png|jpe?g|gif|webp|bmp|svg)$/i.test(n) && !/^customXml|notesSlide|notesMaster|handoutMaster/.test(n); }).then(function (品) {
      if (!品['ppt/presentation.xml']) throw new Error('パワーポイントの中身が見つからない'); var 注々 = [], 絵 = [], 絵番 = {}, 覚え = {};
      function 注(t) { if (注々.indexOf(t) < 0) 注々.push(t); } function 読む(n) { return 覚え[n] || (覚え[n] = 品[n] ? 木に(品[n]).c[0] : null); }
      var 本 = 読む('ppt/presentation.xml'), 本関 = 関々(品, 'ppt/presentation.xml'), 寸 = 子(本, 'p:sldSz'), W = +寸.a.cx, H = +寸.a.cy, 横 = W > H, 幅 = o.幅 || (横 ? 1123 : 794), 高 = o.高 || (横 ? 794 : 1123), fx = 幅 / W, fy = 高 / H, dx = 0, dy = 0;
      if (Math.abs(fx / fy - 1) > 0.05) { fx = fy = Math.min(fx, fy); dx = (幅 - W * fx) / 2; dy = (高 - H * fy) / 2; } var 点 = 12700 * Math.min(fx, fy); // 1ポイント = 点 px
      function 番(名) { if (!名 || !品[名]) return -1; var e = 名.split('.').pop().toLowerCase(); if (!絵の型[e]) return -1; if (絵番[名] == null) { 絵番[名] = 絵.length; 絵.push({ 名: 名.split('/').pop(), 型: 絵の型[e], 中身: 品[名] }); } return 絵番[名]; }
      function 頁を(名) {
        var s = 読む(名), 関 = 関々(品, 名), 割名 = 型で(関, 'slideLayout'), 割 = 読む(割名), 親名 = 割名 && 型で(関々(品, 割名), 'slideMaster'), 親 = 読む(親名), 親関 = 親名 ? 関々(品, 親名) : {}, 題木 = 読む(型で(親関, 'theme')), 色組 = 題木 && 子(題木, 'a:themeElements/a:clrScheme'), 字組 = 題木 && 子(題木, 'a:themeElements/a:fontScheme'), 写 = 親 && 子(親, 'p:clrMap'), 物 = [];
        var 題 = { 色: function (v) { var k = 写 && 写.a[v] || { bg1: 'lt1', tx1: 'dk1', bg2: 'lt2', tx2: 'dk2' }[v] || v, y = 色組 && 子(色組, 'a:' + k); y = y && y.c[0]; return y ? y.a.lastClr || y.a.val : ''; } };
        function 書体を(rp) { var e = rp && (子(rp, 'a:latin') || 子(rp, 'a:ea')), 和 = rp && 子(rp, 'a:ea'), n = 和 && 和.a.typeface && 和.a.typeface.charAt(0) !== '+' ? 和.a.typeface : e && e.a.typeface || ''; if (n.charAt(0) === '+') { var k = 字組 && 子(字組, /^\+mj/.test(n) ? 'a:majorFont' : 'a:minorFont'), j = k && 子々(k, 'a:font').filter(function (z) { return z.a.script === 'Jpan'; })[0], 地 = k && 子(k, 'a:ea'); n = 地 && 地.a.typeface || j && j.a.typeface || ''; } return n; }
        function 枠探し(木, ph) { if (!木 || !ph) return null; var a = 奥(木, 'p:sp').filter(function (z) { var q = 子(z, 'p:nvSpPr/p:nvPr/p:ph'); return q && (ph.a.idx != null && q.a.idx === ph.a.idx || (q.a.type || 'body') === (ph.a.type || 'body') || /itle/.test(q.a.type || '') && /itle/.test(ph.a.type || '')); }); return a[0] || null; }
        function 変え(xf, G) { // xfrm → 今の座標
          var f = 子(xf, 'a:off'), e = 子(xf, 'a:ext'); if (!f || !e) return null; return { x: G.x + (+f.a.x) * G.sx, y: G.y + (+f.a.y) * G.sy, w: +e.a.cx * G.sx, h: +e.a.cy * G.sy, 回: (+xf.a.rot || 0) / 60000 + G.回, 横逆: 真(xf.a.flipH), 縦逆: 真(xf.a.flipV) };
        }
        function 出す(b, p) { p.x = +(b.x * fx + dx).toFixed(1); p.y = +(b.y * fy + dy).toFixed(1); p.w = +(b.w * fx).toFixed(1); p.h = +(b.h * fy).toFixed(1); if (b.回 % 360) p.回 = +(b.回 % 360).toFixed(1); if (b.横逆 || b.縦逆) p.逆 = (b.横逆 ? 'x' : '') + (b.縦逆 ? 'y' : ''); 物.push(p); return p; }
        // 字: 走り書き1つずつの決めを、箱 → 割り付け → 親 → 全体 の順にさかのぼって探す
        function 字を(tx, ph, st) {
          var 種 = ph ? (/itle/.test(ph.a.type || '') ? 'p:titleStyle' : /^(dt|ftr|sldNum)$/.test(ph.a.type || '') ? 'p:otherStyle' : 'p:bodyStyle') : '', 割箱 = 枠探し(割, ph), 親箱 = 枠探し(親, ph), 体 = [子(tx, 'a:bodyPr'), 割箱 && 子(割箱, 'p:txBody/a:bodyPr'), 親箱 && 子(親箱, 'p:txBody/a:bodyPr')].filter(Boolean);
          var 並 = [子(tx, 'a:lstStyle'), 割箱 && 子(割箱, 'p:txBody/a:lstStyle'), 親箱 && 子(親箱, 'p:txBody/a:lstStyle'), 種 && 親 && 子(親, 'p:txStyles/' + 種), 子(本, 'p:defaultTextStyle')].filter(Boolean);
          function 体の(k, 無) { for (var i = 0; i < 体.length; i++) if (体[i].a[k] != null) return 体[i].a[k]; return 無; } var 縮 = 子(体[0], 'a:normAutofit'), 倍 = 縮 && +縮.a.fontScale / 100000 || 1, 詰 = 縮 && +縮.a.lnSpcReduction / 100000 || 0, 主色 = st && 色を(子(st, 'a:fontRef'), 題);
          var 段々 = 子々(tx, 'a:p').map(function (p) {
            var pp = 子(p, 'a:pPr'), 段 = +(pp && pp.a.lvl || 0) + 1, 上々 = 並.map(function (k) { return 子(k, 'a:lvl' + 段 + 'pPr') || 子(k, 'a:defPPr'); }).filter(Boolean), 全 = (pp ? [pp] : []).concat(上々);
            function 段の(f) { for (var i = 0; i < 全.length; i++) { var v = f(全[i]); if (v != null) return v; } return null; }
            var 行 = 段の(function (k) { var l = 子(k, 'a:lnSpc'); if (!l) return null; var a = 子(l, 'a:spcPct'), b = 子(l, 'a:spcPts'); return a ? parseFloat(a.a.val) / (/%$/.test(a.a.val) ? 100 : 100000) : b ? -(+b.a.val / 100) : null; }), 間 = function (n) { return 段の(function (k) { var l = 子(k, n), b = l && 子(l, 'a:spcPts'); return b ? +b.a.val / 100 : l ? 0 : null; }) || 0; }, 印 = 段の(function (k) { return 子(k, 'a:buNone') ? '' : 子(k, 'a:buChar') ? 子(k, 'a:buChar').a.char : 子(k, 'a:buAutoNum') ? '1.' : null; }) || '', 揃 = 段の(function (k) { return k.a.algn || null; }) || 'l';
            var 走 = []; p.c.forEach(function (r) {
              if (r.n === 'a:br') { var 前 = 走[走.length - 1]; if (前) 前.字 += '\n'; else 走.push(形を(子(r, 'a:rPr'), '\n')); return; } if (r.n !== 'a:r' && r.n !== 'a:fld') return; var 字 = (子(r, 'a:t') || { t: '' }).t.replace(/\u000b/g, '\n'); if (!字) return; var q = 形を(子(r, 'a:rPr'), 字), z = 走[走.length - 1]; if (z && ['大', '色', '太', '斜', '線', '地', '書体'].every(function (k) { return z[k] === q[k]; })) z.字 += 字; else 走.push(q);
            });
            function 形を(rp, 字) {
              var 列 = (rp ? [rp] : []).concat(上々.map(function (k) { return 子(k, 'a:defRPr'); }).filter(Boolean)); function の(f) { for (var i = 0; i < 列.length; i++) { var v = f(列[i]); if (v != null && v !== '') return v; } return null; }
              var q = { 字: 字, 大: +((の(function (k) { return k.a.sz; }) || 1800) / 100 * 倍 * 点).toFixed(1), 色: (rp && 塗り(rp, 題)) || 主色 || の(function (k) { return 塗り(k, 題); }) || '#000000' }; if (真(の(function (k) { return k.a.b; }))) q.太 = true; if (真(の(function (k) { return k.a.i; }))) q.斜 = true; var u = の(function (k) { return k.a.u; }); if (u && u !== 'none') q.線 = true; var hl = rp && 子(rp, 'a:highlight'); if (hl) q.地 = 色を(hl, 題); var f = の(書体を); if (f) q.書体 = f; return q;
            }
            if (!走.length) { var 空 = 形を(子(p, 'a:endParaRPr'), ''); 走.push(空); }
            var d = { 揃: { ctr: 'center', r: 'right' }[揃] || 'left', 行: 行 == null ? 1 : 行 < 0 ? +(-行 * 点 / (走[0].大 * 1.2)).toFixed(3) : +(行 - 詰).toFixed(3), 前: +(間('a:spcBef') * 点).toFixed(1), 後: +(間('a:spcAft') * 点).toFixed(1), 左: +((段の(function (k) { return k.a.marL; }) || 0) * fx).toFixed(1), 頭: +((段の(function (k) { return k.a.indent; }) || 0) * fx).toFixed(1), 走: 走 }; if (印 && 走[0].字) d.印 = 印; return d;
          });
          if (段々[0]) 段々[0].前 = 0; // いちばん上の「段の前」は、パワーポイントでも空かない
          return { 段: 段々, 余: [体の('tIns', 45720) * fy, 体の('rIns', 91440) * fx, 体の('bIns', 45720) * fy, 体の('lIns', 91440) * fx].map(function (n) { return +n.toFixed(1); }), 縦: { ctr: '中', b: '下' }[体の('anchor', 't')] || '上', 折らない: 体の('wrap', 'square') === 'none', 縦書き: /vert/i.test(体の('vert', 'horz')) && 体の('vert', 'horz') !== 'horz' };
        }
        function 一つ(x, G) {
          if (x.n === 'mc:AlternateContent') { var 中 = 子(x, 'mc:Fallback') || 子(x, 'mc:Choice'); if (中) 中.c.forEach(function (y) { 一つ(y, G); }); return; }
          if (x.n === 'p:grpSp') { var gp = 子(x, 'p:grpSpPr'), xf = gp && 子(gp, 'a:xfrm'), b = xf && 変え(xf, G), 子元 = xf && 子(xf, 'a:chOff'), 子寸 = xf && 子(xf, 'a:chExt'); if (!b || !子寸) { x.c.forEach(function (y) { 一つ(y, G); }); return; } var sx = b.w / (+子寸.a.cx || 1), sy = b.h / (+子寸.a.cy || 1), 塗 = 塗り(gp, 題, G.塗); if (b.回 % 360) 注('回したグループ'); x.c.forEach(function (y) { 一つ(y, { x: b.x - (+子元.a.x) * sx, y: b.y - (+子元.a.y) * sy, sx: sx, sy: sy, 回: 0, 塗: 塗 || '' }); }); return; }
          if (x.n === 'p:graphicFrame') { var 表 = 奥(x, 'a:tbl')[0], fb = 子(x, 'p:xfrm') && 変え(子(x, 'p:xfrm'), G); if (!表 || !fb) { 注('グラフや図表（写っていない）'); return; } 表を(表, fb); return; }
          if (x.n !== 'p:sp' && x.n !== 'p:pic' && x.n !== 'p:cxnSp') return; var 札 = x.c[0], 名札 = 子(札, 'p:cNvPr'); if (名札 && 真(名札.a.hidden)) return;
          var sp = 子(x, 'p:spPr'), ph = 子(札, 'p:nvPr/p:ph'), xf2 = sp && 子(sp, 'a:xfrm') || (枠探し(割, ph) && 子(枠探し(割, ph), 'p:spPr/a:xfrm')) || (枠探し(親, ph) && 子(枠探し(親, ph), 'p:spPr/a:xfrm')), 箱 = xf2 && 変え(xf2, G); if (!箱) return; var 名 = 名札 && (名札.a.descr || 名札.a.name) || '';
          if (x.n === 'p:pic') {
            var bf = 子(x, 'p:blipFill'), bl = bf && 子(bf, 'a:blip'), n = bl ? 番((関[bl.a['r:embed']] || {}).先) : -1; if (n < 0) { 注('読めない形の絵: ' + 名); return; } var p = 出す(箱, { 種: '絵', 絵: n, 名: 名 }), sr = 子(bf, 'a:srcRect'); if (sr) { var c = ['l', 't', 'r', 'b'].map(function (k) { return (+sr.a[k] || 0) / 100000; }); if (c.some(function (v) { return v; })) p.切 = c; }
            if (子(bl, 'a:grayscl')) p.灰 = true; var am = 子(bl, 'a:alphaModFix'); if (am) p.透 = +am.a.amt / 100000; if (子(bl, 'a:duotone')) 注('色を替えた絵: ' + 名); var pg = 子(sp, 'a:prstGeom'); if (pg && pg.a.prst === 'ellipse') p.角 = '50%'; else if (pg && pg.a.prst === 'roundRect') p.角 = Math.round(Math.min(箱.w, 箱.h) * fx * 0.1667) + 'px'; return;
          }
          var st = 子(x, 'p:style'), 地 = 塗り(sp, 題, G.塗); if (地 === null) 地 = st && +(子(st, 'a:fillRef') || { a: {} }).a.idx > 0 ? 色を(子(st, 'a:fillRef'), 題) : ''; var ln = 子(sp, 'a:ln'), 線 = 塗り(ln, 題); if (線 === null) 線 = st && +(子(st, 'a:lnRef') || { a: {} }).a.idx > 0 ? 色を(子(st, 'a:lnRef'), 題) : ''; var 線太 = 線 ? Math.max(1, +((ln && +ln.a.w || 9525 * (st ? +(子(st, 'a:lnRef') || { a: {} }).a.idx || 1 : 1)) * fx).toFixed(1)) : 0;
          var 絵塗 = 子(sp, 'a:blipFill/a:blip'); if (絵塗) { var 塗番 = 番((関[絵塗.a['r:embed']] || {}).先); if (塗番 >= 0) 出す(箱, { 種: '絵', 絵: 塗番, 名: 名 }); }
          var 型 = 子(sp, 'a:prstGeom'), 形 = 型 ? 型.a.prst : 'rect', 自 = 子(sp, 'a:custGeom'), tx = 子(x, 'p:txBody'), 字 = tx && 字を(tx, ph, st), 有字 = 字 && 字.段.some(function (d) { return d.走.some(function (r) { return /\S/.test(r.字); }); }), 角 = 0, 道 = '';
          if (自) 道 = 自由の道(自, 注); else if (形 === 'roundRect') { var gd = 奥(型, 'a:gd')[0], 率 = gd && /val (\d+)/.test(gd.a.fmla) ? +RegExp.$1 / 100000 : 0.16667; 角 = +(Math.min(箱.w * fx, 箱.h * fy) * 率).toFixed(1); } else if (形 === 'ellipse') 角 = '50%'; else if (形々[形]) 道 = 形々[形]; else if (形 !== 'rect' && (地 || 線)) 注('形「' + 形 + '」（四角で置いた）');
          if (x.n === 'p:cxnSp' && !道) 道 = 形々.line; if (道 && (地 || 線)) 出す(箱, { 種: '形', 道: 道, 地: /^M[^A-Z]*L[^A-Z]*$/.test(道) ? '' : 地, 線: 線, 線太: 線太, 名: 名 });
          if (有字 || (!道 && (地 || 線))) { if (!有字) 字 = { 段: [], 余: [0, 0, 0, 0], 縦: '上' }; 出す(箱, Object.assign({ 種: '字', 名: 名 }, 字, 道 ? {} : { 地: 地 || '', 線: 線 || '', 線太: 線太, 角: 角 })); }
        }
        function 表を(t, b) { var 列 = 子々(子(t, 'a:tblGrid'), 'a:gridCol').map(function (c) { return +(+c.a.w * fx).toFixed(1); }), 行 = 子々(t, 'a:tr').map(function (r) { return { 高: +(+r.a.h * fy).toFixed(1), 升: 子々(r, 'a:tc').map(function (c) { var pr = 子(c, 'a:tcPr'), m = { 段: 字を(子(c, 'a:txBody'), null, null).段, 地: 塗り(pr, 題) || '' }; if (c.a.gridSpan) m.横 = +c.a.gridSpan; if (c.a.rowSpan) m.縦 = +c.a.rowSpan; if (真(c.a.hMerge) || 真(c.a.vMerge)) m.隠 = true; return m; }) }; }); 出す(b, { 種: '表', 列: 列, 行: 行 }); }
        var 台 = { x: 0, y: 0, sx: 1, sy: 1, 回: 0, 塗: '' }, 地色 = ''; [s, 割, 親].some(function (k) { var bg = k && 子(k, 'p:cSld/p:bg'); if (!bg) return false; var pr = 子(bg, 'p:bgPr'), bi = pr && 子(pr, 'a:blipFill/a:blip'); 地色 = pr ? 塗り(pr, 題) || '' : 色を(子(bg, 'p:bgRef'), 題); if (bi && k === s) { var n = 番((関[bi.a['r:embed']] || {}).先); if (n >= 0) 出す({ x: 0, y: 0, w: W, h: H, 回: 0 }, { 種: '絵', 絵: n, 名: '背景' }); } return true; });
        if (真(s.a.showMasterSp || '1') && [割, 親].some(function (k) { return k && 奥(k, 'p:pic').length; })) 注('もとのひな形に入っている飾りの絵'); 子(s, 'p:cSld/p:spTree').c.forEach(function (x) { 一つ(x, 台); }); return { 色: 地色 || '#ffffff', 物: 物 };
      }
      var 頁 = 子々(子(本, 'p:sldIdLst'), 'p:sldId').map(function (x) { return (本関[x.a['r:id']] || {}).先; }).filter(function (n) { return n && 品[n] && !(読む(n).a.show === '0'); }).slice(0, 12).map(頁を);
      return { 幅: 幅, 高: 高, 頁: 頁, 絵: 絵, 注: 注々 };
    });
  }

  // ---------- 紙 → パワーポイント（字は字のまま・絵は絵のまま。パワーポイントで そのまま直せる）
  function 逃(s) { return String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  var 頭 = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n', 名前 = 'xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"', 関の家 = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  function 関係(並) { return 頭 + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + 並.map(function (x) { return '<Relationship Id="' + x[0] + '" Type="' + (/^http/.test(x[1]) ? x[1] : 関の家 + '/' + x[1]) + '" Target="' + x[2] + '"/>'; }).join('') + '</Relationships>'; }
  function パワポにする(紙) {
    var E = 9525, 拡 = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/gif': 'gif' }, 品 = [], 枚 = 紙.頁.length;
    function 色札(c) { var h = String(c || '').replace('#', ''), a = h.length === 8 ? Math.round(parseInt(h.slice(6), 16) / 255 * 100000) : 0; return '<a:srgbClr val="' + h.slice(0, 6).toUpperCase() + '">' + (h.length === 8 ? '<a:alpha val="' + a + '"/>' : '') + '</a:srgbClr>'; }
    function 塗(c) { return c ? '<a:solidFill>' + 色札(c) + '</a:solidFill>' : '<a:noFill/>'; } function 所(x) { return '<a:xfrm' + (x.回 ? ' rot="' + Math.round(((x.回 % 360) + 360) % 360 * 60000) + '"' : '') + (/x/.test(x.逆 || '') ? ' flipH="1"' : '') + (/y/.test(x.逆 || '') ? ' flipV="1"' : '') + '><a:off x="' + Math.round(x.x * E) + '" y="' + Math.round(x.y * E) + '"/><a:ext cx="' + Math.max(0, Math.round(x.w * E)) + '" cy="' + Math.max(0, Math.round(x.h * E)) + '"/></a:xfrm>'; }
    function 線(x) { return x.線 ? '<a:ln w="' + Math.round((x.線太 || 1) * E) + '">' + 塗(x.線) + '</a:ln>' : '<a:ln><a:noFill/></a:ln>'; }
    function 走を(r, 名) { return '<a:' + 名 + ' lang="ja-JP" altLang="en-US" sz="' + Math.max(100, Math.round(r.大 * 75)) + '"' + (r.太 ? ' b="1"' : ' b="0"') + (r.斜 ? ' i="1"' : '') + (r.線 ? ' u="sng"' : '') + '>' + 塗(r.色 || '#000000') + (r.地 ? '<a:highlight>' + 色札(r.地) + '</a:highlight>' : '') + (r.書体 ? '<a:latin typeface="' + 逃(r.書体) + '"/><a:ea typeface="' + 逃(r.書体) + '"/>' : '') + '</a:' + 名 + '>'; }
    function 段を(d) {
      var 中 = '', 後 = null; (d.走 || []).forEach(function (r) { 後 = r; String(r.字).split('\n').forEach(function (t, i) { if (i) 中 += '<a:br>' + 走を(r, 'rPr') + '</a:br>'; if (t) 中 += '<a:r>' + 走を(r, 'rPr') + '<a:t>' + 逃(t) + '</a:t></a:r>'; }); });
      return '<a:p><a:pPr algn="' + ({ center: 'ctr', right: 'r' }[d.揃] || 'l') + '" marL="' + Math.round((d.左 || 0) * E) + '" indent="' + Math.round((d.頭 || 0) * E) + '"><a:lnSpc><a:spcPct val="' + Math.round((d.行 || 1) * 100000) + '"/></a:lnSpc><a:spcBef><a:spcPts val="' + Math.round((d.前 || 0) * 75) + '"/></a:spcBef><a:spcAft><a:spcPts val="' + Math.round((d.後 || 0) * 75) + '"/></a:spcAft>' + (d.印 ? '<a:buChar char="' + 逃(d.印) + '"/>' : '<a:buNone/>') + '</a:pPr>' + 中 + (後 ? 走を(後, 'endParaRPr') : '') + '</a:p>';
    }
    function 字体(x) { var y = x.余 || [0, 0, 0, 0]; return '<a:bodyPr wrap="' + (x.折らない ? 'none' : 'square') + '"' + (x.縦書き ? ' vert="eaVert"' : '') + ' lIns="' + Math.round(y[3] * E) + '" tIns="' + Math.round(y[0] * E) + '" rIns="' + Math.round(y[1] * E) + '" bIns="' + Math.round(y[2] * E) + '" anchor="' + ({ 中: 'ctr', 下: 'b' }[x.縦] || 't') + '"><a:noAutofit/></a:bodyPr><a:lstStyle/>' + (x.段 && x.段.length ? x.段.map(段を).join('') : '<a:p/>'); }
    紙.頁.forEach(function (頁, 番) {
      var 関 = [['rId1', 'slideLayout', '../slideLayouts/slideLayout1.xml']], 絵関 = {}, id = 1, 体 = 頁.物.map(function (x) {
        id++; var 名 = '<p:cNvPr id="' + id + '" name="' + 逃(x.名 || x.種 + ' ' + id) + '"/>';
        if (x.種 === '絵') { var e = 紙.絵[x.絵]; if (!e || !拡[e.型]) return ''; if (!絵関[x.絵]) { 絵関[x.絵] = 'rId' + (関.length + 1); 関.push([絵関[x.絵], 'image', '../media/e' + (x.絵 + 1) + '.' + 拡[e.型]]); } var c = x.切; return '<p:pic><p:nvPicPr>' + 名 + '<p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr><p:nvPr/></p:nvPicPr><p:blipFill><a:blip r:embed="' + 絵関[x.絵] + '">' + (x.灰 ? '<a:grayscl/>' : '') + (x.透 < 1 ? '<a:alphaModFix amt="' + Math.round(x.透 * 100000) + '"/>' : '') + '</a:blip>' + (c ? '<a:srcRect l="' + Math.round(c[0] * 1e5) + '" t="' + Math.round(c[1] * 1e5) + '" r="' + Math.round(c[2] * 1e5) + '" b="' + Math.round(c[3] * 1e5) + '"/>' : '') + '<a:stretch><a:fillRect/></a:stretch></p:blipFill><p:spPr>' + 所(x) + '<a:prstGeom prst="' + (x.角 === '50%' ? 'ellipse' : 'rect') + '"><a:avLst/></a:prstGeom></p:spPr></p:pic>'; }
        if (x.種 === '形') { var 中 = '', re = /([MLCZ])([^MLCZ]*)/g, m; while ((m = re.exec(x.道))) { var n = (m[2].match(/-?[\d.]+/g) || []).map(Number), 点々 = ''; for (var i = 0; i + 1 < n.length; i += 2) 点々 += '<a:pt x="' + Math.round(n[i]) + '" y="' + Math.round(n[i + 1]) + '"/>'; 中 += m[1] === 'Z' ? '<a:close/>' : '<a:' + { M: 'moveTo', L: 'lnTo', C: 'cubicBezTo' }[m[1]] + '>' + 点々 + '</a:' + { M: 'moveTo', L: 'lnTo', C: 'cubicBezTo' }[m[1]] + '>'; } return '<p:sp><p:nvSpPr>' + 名 + '<p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr>' + 所(x) + '<a:custGeom><a:avLst/><a:gdLst/><a:ahLst/><a:cxnLst/><a:rect l="0" t="0" r="r" b="b"/><a:pathLst><a:path w="1000" h="1000">' + 中 + '</a:path></a:pathLst></a:custGeom>' + 塗(x.地) + 線(x) + '</p:spPr><p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:endParaRPr lang="ja-JP"/></a:p></p:txBody></p:sp>'; }
        if (x.種 === '表') return '<p:graphicFrame><p:nvGraphicFramePr>' + 名 + '<p:cNvGraphicFramePr/><p:nvPr/></p:nvGraphicFramePr>' + 所(x).replace(/a:xfrm/g, 'p:xfrm') + '<a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/table"><a:tbl><a:tblPr/><a:tblGrid>' + x.列.map(function (w) { return '<a:gridCol w="' + Math.round(w * E) + '"/>'; }).join('') + '</a:tblGrid>' + x.行.map(function (r) { return '<a:tr h="' + Math.round(r.高 * E) + '">' + r.升.map(function (c) { return '<a:tc' + (c.横 ? ' gridSpan="' + c.横 + '"' : '') + (c.縦 ? ' rowSpan="' + c.縦 + '"' : '') + (c.隠 ? ' hMerge="1"' : '') + '><a:txBody><a:bodyPr/><a:lstStyle/>' + (c.段 && c.段.length ? c.段.map(段を).join('') : '<a:p/>') + '</a:txBody><a:tcPr>' + ['L', 'R', 'T', 'B'].map(function (k) { return '<a:ln' + k + ' w="9525">' + 塗('#808080') + '</a:ln' + k + '>'; }).join('') + 塗(c.地) + '</a:tcPr></a:tc>'; }).join('') + '</a:tr>'; }).join('') + '</a:tbl></a:graphicData></a:graphic></p:graphicFrame>';
        var 丸 = x.角 === '50%', 角 = !丸 && parseFloat(x.角) || 0; return '<p:sp><p:nvSpPr>' + 名 + '<p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr><p:spPr>' + 所(x) + '<a:prstGeom prst="' + (丸 ? 'ellipse' : 角 ? 'roundRect' : 'rect') + '"><a:avLst>' + (角 ? '<a:gd name="adj" fmla="val ' + Math.min(50000, Math.round(角 / Math.max(1, Math.min(x.w, x.h)) * 100000)) + '"/>' : '') + '</a:avLst></a:prstGeom>' + 塗(x.地) + 線(x) + '</p:spPr><p:txBody>' + 字体(x) + '</p:txBody></p:sp>';
      }).join('');
      品.push(['ppt/slides/slide' + (番 + 1) + '.xml', 頭 + '<p:sld ' + 名前 + '><p:cSld><p:bg><p:bgPr>' + 塗(頁.色 || '#ffffff') + '<a:effectLst/></p:bgPr></p:bg><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr/>' + 体 + '</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sld>'], ['ppt/slides/_rels/slide' + (番 + 1) + '.xml.rels', 関係(関)]);
    });
    var 空木 = '<p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr/></p:spTree></p:cSld>', 数 = Array.from({ length: 枚 }, function (_, i) { return i + 1; }), 色々 = { dk1: '000000', lt1: 'FFFFFF', dk2: '44546A', lt2: 'E7E6E6', accent1: '4472C4', accent2: 'ED7D31', accent3: 'A5A5A5', accent4: 'FFC000', accent5: '5B9BD5', accent6: '70AD47', hlink: '0563C1', folHlink: '954F72' }, 線々 = '<a:ln w="9525"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln>', 塗々 = '<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>', 効 = '<a:effectStyle><a:effectLst/></a:effectStyle>', 型の家 = 'application/vnd.openxmlformats-officedocument.presentationml.';
    紙.絵.forEach(function (e, i) { if (拡[e.型] && 紙.頁.some(function (p) { return p.物.some(function (x) { return x.種 === '絵' && x.絵 === i; }); })) 品.push(['ppt/media/e' + (i + 1) + '.' + 拡[e.型], e.中身]); });
    var 外 = [['[Content_Types].xml', 頭 + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Default Extension="jpg" ContentType="image/jpeg"/><Default Extension="gif" ContentType="image/gif"/><Override PartName="/ppt/presentation.xml" ContentType="' + 型の家 + 'presentation.main+xml"/><Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="' + 型の家 + 'slideMaster+xml"/><Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="' + 型の家 + 'slideLayout+xml"/><Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>' + 数.map(function (i) { return '<Override PartName="/ppt/slides/slide' + i + '.xml" ContentType="' + 型の家 + 'slide+xml"/>'; }).join('') + '</Types>'],
      ['_rels/.rels', 関係([['rId1', 'officeDocument', 'ppt/presentation.xml']])], ['ppt/presentation.xml', 頭 + '<p:presentation ' + 名前 + '><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst><p:sldIdLst>' + 数.map(function (i) { return '<p:sldId id="' + (255 + i) + '" r:id="rId' + (i + 1) + '"/>'; }).join('') + '</p:sldIdLst><p:sldSz cx="' + Math.round(紙.幅 * E) + '" cy="' + Math.round(紙.高 * E) + '"/><p:notesSz cx="6858000" cy="9144000"/></p:presentation>'],
      ['ppt/_rels/presentation.xml.rels', 関係([['rId1', 'slideMaster', 'slideMasters/slideMaster1.xml']].concat(数.map(function (i) { return ['rId' + (i + 1), 'slide', 'slides/slide' + i + '.xml']; })))],
      ['ppt/slideMasters/slideMaster1.xml', 頭 + '<p:sldMaster ' + 名前 + '>' + 空木 + '<p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/><p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst><p:txStyles><p:titleStyle/><p:bodyStyle/><p:otherStyle/></p:txStyles></p:sldMaster>'], ['ppt/slideMasters/_rels/slideMaster1.xml.rels', 関係([['rId1', 'slideLayout', '../slideLayouts/slideLayout1.xml'], ['rId2', 'theme', '../theme/theme1.xml']])],
      ['ppt/slideLayouts/slideLayout1.xml', 頭 + '<p:sldLayout ' + 名前 + ' type="blank" preserve="1">' + 空木 + '<p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>'], ['ppt/slideLayouts/_rels/slideLayout1.xml.rels', 関係([['rId1', 'slideMaster', '../slideMasters/slideMaster1.xml']])],
      ['ppt/theme/theme1.xml', 頭 + '<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="紙"><a:themeElements><a:clrScheme name="紙">' + Object.keys(色々).map(function (k) { return '<a:' + k + '><a:srgbClr val="' + 色々[k] + '"/></a:' + k + '>'; }).join('') + '</a:clrScheme><a:fontScheme name="紙"><a:majorFont><a:latin typeface="Yu Gothic"/><a:ea typeface="游ゴシック"/><a:cs typeface=""/></a:majorFont><a:minorFont><a:latin typeface="Yu Gothic"/><a:ea typeface="游ゴシック"/><a:cs typeface=""/></a:minorFont></a:fontScheme><a:fmtScheme name="紙"><a:fillStyleLst>' + 塗々 + 塗々 + 塗々 + '</a:fillStyleLst><a:lnStyleLst>' + 線々 + 線々 + 線々 + '</a:lnStyleLst><a:effectStyleLst>' + 効 + 効 + 効 + '</a:effectStyleLst><a:bgFillStyleLst>' + 塗々 + 塗々 + 塗々 + '</a:bgFillStyleLst></a:fmtScheme></a:themeElements></a:theme>']];
    return 束ねる(外.concat(品));
  }

  // ---------- 頁の絵（JPEG）→ PDF。1頁に1枚を 紙いっぱいに
  function PDFにする(頁々, o) {
    o = o || {}; var 列 = [], 所 = [], 量 = 0, n = 頁々.length; function 足す(x) { x = typeof x === 'string' ? 符号.encode(x) : x; 列.push(x); 量 += x.length; } function 物(i, 字, 体) { 所[i] = 量; 足す(i + ' 0 obj\n' + 字); if (体) { 足す('\nstream\n'); 足す(体); 足す('\nendstream'); } 足す('\nendobj\n'); }
    足す('%PDF-1.4\n%\u00e2\u00e3\n'); 物(1, '<</Type/Catalog/Pages 2 0 R>>'); 物(2, '<</Type/Pages/Count ' + n + '/Kids[' + 頁々.map(function (_, i) { return (3 + i * 3) + ' 0 R'; }).join(' ') + ']>>');
    頁々.forEach(function (p, i) { var 横 = p.w > p.h, W = ((横 ? o.高mm || 297 : o.幅mm || 210) * 72 / 25.4).toFixed(2), H = ((横 ? o.幅mm || 210 : o.高mm || 297) * 72 / 25.4).toFixed(2), k = 3 + i * 3, 絵文 = 'q ' + W + ' 0 0 ' + H + ' 0 0 cm /E Do Q'; 物(k, '<</Type/Page/Parent 2 0 R/MediaBox[0 0 ' + W + ' ' + H + ']/Resources<</XObject<</E ' + (k + 1) + ' 0 R>>>>/Contents ' + (k + 2) + ' 0 R>>'); 物(k + 1, '<</Type/XObject/Subtype/Image/Width ' + p.w + '/Height ' + p.h + '/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ' + p.中身.length + '>>', p.中身); 物(k + 2, '<</Length ' + 絵文.length + '>>', 符号.encode(絵文)); });
    var 始 = 量, 計 = 3 + n * 3; 足す('xref\n0 ' + 計 + '\n0000000000 65535 f \n' + Array.from({ length: 計 - 1 }, function (_, i) { return ('000000000' + 所[i + 1]).slice(-10) + ' 00000 n \n'; }).join('') + 'trailer\n<</Size ' + 計 + '/Root 1 0 R>>\nstartxref\n' + 始 + '\n%%EOF\n'); return つなぐ(列);
  }
  return { 道を: 道を, 解く: 解く, 束ねる: 束ねる, 木に: 木に, 子: 子, 子々: 子々, 奥: 奥, パワポを読む: パワポを読む, パワポにする: パワポにする, PDFにする: PDFにする, 形々: 形々 };
});
// ==== ここまで ====
})(typeof window === 'object' ? window : this);
