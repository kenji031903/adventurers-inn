// チラシの手（版1）2026-12-30（頼まれた事: チラシとスライドも 漫画と同じ 下の欄1本と道具2段で。横にすると並べ直り、戻すと前の並び。日にちと曜日・紙の柄・次の紙）
//  2つに分かれる: ① 文を受けて文を返すだけの関数（チラシの手.芯。画面なし・node で試せる: 試し/チラシの手の試し.js） ② 作業場の道具2段へのつなぎ（window.チラシの手(手) → { 塗り, 受けた, 閉じた }）
//  覚え書きは 全部 文の中: data-gara（柄の名）・data-gara-moto（柄の前の style）・data-gara-iro（前の字の色|替えた色）・data-tate / data-yoko / data-gamen / data-shikaku（その形の時の style）。無い作品は 選ぶまで1字も書きかえない
(function (世) {
  var 節 = typeof module === 'object' && module.exports, 芯 = 節 ? require('./作業場の芯.js') : 世.作業場の芯, 曜々 = '日月火水木金土', 無 = '-';
  function 数(n) { return String(+(+n || 0).toFixed(1)); }
  function 曜は(年, 月, 日) { return new Date(Date.UTC(年, 月 - 1, 日)).getUTCDay(); }

  // ---------- 札（開きの1つ）の直し。足した属は 名のすぐ後ろに入れ、外す時は前の空きごと外す（行って戻ると 同じ字になる）
  function 属の(h, x, 名) { var a = x.属.filter(function (y) { return y.名 === 名; })[0]; return a ? a.値始 >= 0 ? h.slice(a.値始, a.値終) : '' : null; } // 元の字のまま
  function 属を(札, 名, 値) {
    var x = 芯.読む(札).要[0], a = x.属.filter(function (y) { return y.名 === 名; })[0], 字 = 値 == null ? '' : 名 + '="' + String(値).replace(/"/g, '&quot;') + '"';
    if (a) { var 頭 = a.始; if (!字) while (/\s/.test(札.charAt(頭 - 1))) 頭--; return 札.slice(0, 頭) + 字 + 札.slice(a.終); }
    if (!字) return 札; var 所 = 1 + x.名.length; return 札.slice(0, 所) + ' ' + 字 + 札.slice(所);
  }
  function 決を(札, 決) { return 芯.見た目を替える(札, 芯.読む(札).要[0], 決); }
  function 当てる(h, 直し) { 直し.slice().sort(function (a, b) { return b.始 - a.始; }).forEach(function (d) { h = h.slice(0, d.始) + d.新 + h.slice(d.終); }); return h; }
  function 開き(h, x) { return h.slice(x.始, x.開終); }
  function 類か(h, x, 名) { return (' ' + (属の(h, x, 'class') || '') + ' ').indexOf(' ' + 名 + ' ') >= 0; }
  function 中々(R, i) { var a = R.要[i], 出 = []; for (var k = i + 1; k < R.要.length && R.要[k].始 < a.終; k++) 出.push(k); return 出; }
  function 紙々(h, R) { var 出 = []; R.要.forEach(function (x, i) { if (類か(h, x, 'kami')) 出.push({ 番: i, 物: [] }); }); 出.forEach(function (p) { var 前終 = -1; 中々(R, p.番).forEach(function (k) { var y = R.要[k]; if (y.始 < 前終) return; if (類か(h, y, 'oki')) { p.物.push(k); 前終 = y.終; } }); }); return 出; }
  function 横か(h) { return /size:\s*A4 landscape/.test(h); }
  // 紙の形: 表は ここだけ。寸は px で書く（mm だと 頁から少しはみ出て、印刷で余分な頁が出る）。決 = 文に 大きさの決まりが書いてあったか
  var 形々 = [['縦', 'A4 縦', 794, 1123, 'A4 portrait', 'data-tate'], ['横', 'A4 横', 1123, 794, 'A4 landscape', 'data-yoko'], ['画面', '画面の横長', 1123, 632, '1123px 632px', 'data-gamen'], ['四角', '四角', 794, 794, '794px 794px', 'data-shikaku']].map(function (a) { return { 形: a[0], 名: a[1], w: a[2], h: a[3], 寸: a[4], 控: a[5] }; });
  function 形を引く(名) { return 形々.filter(function (f) { return f.形 === 名; })[0] || null; }
  function 紙の寸(h) { var m = /size:\s*(A4 (?:portrait|landscape)|\d+px \d+px)/.exec(h || ''), f = m && 形々.filter(function (y) { return y.寸 === m[1]; })[0], 出 = {}, 元 = f || 形々[0]; Object.keys(元).forEach(function (k) { 出[k] = 元[k]; }); 出.決 = !!f; return 出; }
  function 字だけ(s) { return s.replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&[a-z#0-9]+;/gi, 'x'); }
  function px(v, 無時) { var m = /(-?[\d.]+)px/.exec(v || ''); return m ? +m[1] : 無時 || 0; }
  function 字の大(v) { var m = /^calc\(\(?([\d.]+)px\)? \* ([\d.]+)\)$/.exec(v || ''); return m ? m[1] * m[2] : px(v); }

  // ---------- 色の読みやすさ
  function 色は(v, 決) {
    v = String(v || '').trim(); var m = /var\((--[^,)]+)/.exec(v); if (m) return 決 && 決[m[1].trim()] ? 色は(決[m[1].trim()]) : null;
    if ((m = /#([0-9a-f]{6})\b/i.exec(v)) || (m = /#([0-9a-f]{6})[0-9a-f]{2}\b/i.exec(v))) return [0, 2, 4].map(function (i) { return parseInt(m[1].substr(i, 2), 16); });
    if ((m = /#([0-9a-f]{3})\b/i.exec(v))) return [0, 1, 2].map(function (i) { return parseInt(m[1].charAt(i) + m[1].charAt(i), 16); });
    if ((m = /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/.exec(v))) return [+m[1], +m[2], +m[3]];
    return { white: [255, 255, 255], black: [0, 0, 0], red: [255, 0, 0] }[v] || null;
  }

  // ---------- 紙の柄（CSS だけ。印刷・画像・PDF にも そのまま出る。パワポは いちばん下の色だけ）
  var 紙柄 = 節 ? require('./紙の柄.js') : 世.紙の柄, 柄々 = 紙柄.柄々, 柄の決 = 紙柄.柄の決, 差 = 紙柄.差; // 柄の元は 塊/紙の柄.js の1か所
  var 地の決 = ['background', '-webkit-print-color-adjust', 'print-color-adjust'].concat(Object.keys(柄の決(柄々[0])).slice(0, 5));
  function 残り(決, 外) { var o = {}; Object.keys(決).forEach(function (k) { if (外.indexOf(k) < 0) o[k] = 決[k]; }); return o; }
  function 決の(札) { return 芯.自分の決め(札, 芯.読む(札).要[0]); }
  // 控えた style へ戻す。控えた後に ほかの決め（色など）が変わっていたら、それは残して 外 の決めだけ戻す
  function 戻す(札, 控, 外) {
    var 元札 = 属を('<i>', 'style', 控 === 無 ? null : 控.replace(/&quot;/g, '"').replace(/"/g, '&quot;')), 元 = 決の(元札), 今 = 決の(札); if (JSON.stringify(残り(元, 外)) === JSON.stringify(残り(今, 外))) return 属を(札, 'style', 控 === 無 ? null : 控);
    var 替 = {}; 外.forEach(function (k) { if (k in 今 || k in 元) 替[k] = k in 元 ? 元[k] : null; }); return 決を(札, 替);
  }
  function 控え(h, x) { var s = 属の(h, x, 'style'); return s == null ? 無 : s; }
  function 柄は(h, 頁) { var R = 芯.読む(h), p = 紙々(h, R)[頁]; return p ? 属の(h, R.要[p.番], 'data-gara') || '' : ''; }
  function 柄を外す1(h, 頁) {
    var R = 芯.読む(h), p = 紙々(h, R)[頁]; if (!p) return h; var x = R.要[p.番], 控 = 属の(h, x, 'data-gara-moto'); if (控 == null) return h;
    var 直し = [{ 始: x.始, 終: x.開終, 新: 属を(属を(戻す(開き(h, x), 控, 地の決), 'data-gara', null), 'data-gara-moto', null) }];
    中々(R, p.番).forEach(function (k) { var y = R.要[k], 色 = 属の(h, y, 'data-gara-iro'); if (色 == null) return; var a = 色.split('|'), 札 = 属を(開き(h, y), 'data-gara-iro', null), 今 = 決の(札).color; if (今 === a[1]) 札 = 決を(札, { color: a[0] || null }); 直し.push({ 始: y.始, 終: y.開終, 新: 札 }); });
    return 当てる(h, 直し);
  }
  function 柄を付ける1(h, 頁, 名) {
    h = 柄を外す1(h, 頁); var g = 柄々.filter(function (y) { return y.名 === 名; })[0], R = 芯.読む(h), p = 紙々(h, R)[頁]; if (!g || !p) return h;
    var x = R.要[p.番], 前決 = 芯.自分の決め(h, x), 前地 = 色は(前決['background-color'] || 前決.background, 前決) || [255, 255, 255], 新地 = 色は(g.色), 替 = {}, 札 = 開き(h, x), 決 = 柄の決(g); if ('background' in 前決) 決.background = null;
    // 決め1つずつの順は background → 新しい物（外してから足す）
    var 直し = [{ 始: x.始, 終: x.開終, 新: 属を(属を(決を(札, 決), 'data-gara-moto', 控え(h, x)), 'data-gara', 名) }];
    // 字の色: 前は読めて、この柄だと読めなくなる字だけ替える。絵や色の付いた囲みの上の字は そのまま
    var 箱々 = p.物.map(function (k) { return 物の箱(h, R, k); }); p.物.forEach(function (k, 順) {
      var b = 箱々[順], cx = b.x + b.w / 2, cy = b.y + b.h / 2; if (/^(img|svg)$/.test(R.要[k].名)) return; if (箱々.slice(0, 順).some(function (c, j) { return 塗りか(h, R.要[p.物[j]]) && cx > c.x && cx < c.x + c.w && cy > c.y && cy < c.y + c.h; })) return;
      R.文々.forEach(function (t) { if (t.始 < R.要[k].開終 || t.始 >= R.要[k].終) return; var i = t.親, 色番 = -1, 色 = null; for (; i >= k && i >= 0; i = R.要[i].親) { var o = 芯.自分の決め(h, R.要[i]), 地 = o['background-color'] || o.background; if (地 && !/none|transparent/.test(地)) return; if (色番 < 0 && o.color) { 色番 = i; 色 = o.color; } if (i === k) break; }
        var c = 色番 < 0 ? [34, 34, 34] : 色は(色, 前決); if (!c || 差(c, 新地) >= 3 || 差(c, 前地) <= 差(c, 新地) * 1.3) return; 替[色番 < 0 ? k : 色番] = 色 || ''; });
    });
    var 新色 = 紙柄.字の色(g); Object.keys(替).forEach(function (i) { var y = R.要[i]; 直し.push({ 始: y.始, 終: y.開終, 新: 属を(決を(開き(h, y), { color: 新色 }), 'data-gara-iro', 替[i] + '|' + 新色) }); });
    return 当てる(h, 直し);
  }
  function 塗りか(h, x) { if (/^(img|svg)$/.test(x.名)) return true; var o = 芯.自分の決め(h, x), 地 = o['background-color'] || o.background; return !!地 && !/none|transparent/.test(地); }
  // 頁 = 番 か null（全部の紙）。名 = '' で やめる（元の色へ）
  function 柄を付ける(h, 頁, 名) { var n = 紙々(h, 芯.読む(h)).length; for (var i = 0; i < n; i++) if (頁 == null || i === 頁) h = 名 ? 柄を付ける1(h, i, 名) : 柄を外す1(h, i); return h; }
  // 紙の色: 柄をやめて、地の色だけ替える（字の色は さわらない）。頁 = 番 か null（全部の紙）
  function 紙の色は(h, 頁) { var R = 芯.読む(h), p = 紙々(h, R)[頁]; if (!p) return ''; var o = 芯.自分の決め(h, R.要[p.番]), c = 色は(o['background-color'] || o.background, o); return c ? '#' + c.map(function (v) { return ('0' + Math.round(v).toString(16)).slice(-2); }).join('') : ''; }
  function 紙の色を(h, 頁, 色) {
    var n = 紙々(h, 芯.読む(h)).length; for (var i = 0; i < n; i++) if (頁 == null || i === 頁) { h = 柄を外す1(h, i); var R = 芯.読む(h), x = R.要[紙々(h, R)[i].番], o = 芯.自分の決め(h, x), 決 = {}; 決['background' in o ? 'background' : 'background-color'] = 色; if ('background' in o && 'background-color' in o) 決['background-color'] = null; if ('background-image' in o) 決['background-image'] = null; h = 当てる(h, [{ 始: x.始, 終: x.開終, 新: 決を(開き(h, x), 決) }]); }
    return h;
  }
  function 字の色(h, 頁) { var R = 芯.読む(h), p = 紙々(h, R)[頁 || 0]; if (!p) return '#222222'; var o = 芯.自分の決め(h, R.要[p.番]), c = 色は(o['background-color'] || o.background, o); return c && 差([34, 34, 34], c) < 3 ? '#fffaf0' : '#222222'; }

  // ---------- 置いた物の 場所と、字の入る高さの見積り
  function 字の高さ(h, R, i, 幅) { // 段（p など）を足した高さ
    var 計 = 0, 段 = 中々(R, i).filter(function (k) { return /^(p|div|h[1-6]|li)$/.test(R.要[k].名); }); if (!段.length) 段 = [i];
    段.forEach(function (k) {
      var x = R.要[k], o = 芯.自分の決め(h, x), 大 = 字の大(o['font-size']); 中々(R, k).forEach(function (j) { 大 = Math.max(大, 字の大(芯.自分の決め(h, R.要[j])['font-size'])); }); 大 = 大 || 字の大(芯.自分の決め(h, R.要[i])['font-size']) || 16; var 行高 = parseFloat(o['line-height']) || 1.2; if (/px/.test(o['line-height'] || '')) 行高 = 行高 / 大;
      字だけ(h.slice(x.開終, x.内終)).replace(/\n$/, '').split('\n').forEach(function (t) { var w = 0; t.replace(/[\s\S]/g, function (c) { w += c.charCodeAt(0) < 256 ? .56 : 1; return c; }); 計 += Math.max(1, Math.ceil(w * 大 / Math.max(大, 幅) - .02)) * 大 * 行高; }); 計 += px(o['margin-top']) + px(o['margin-bottom']);
    }); return 計;
  }
  function 物の箱(h, R, i) {
    var x = R.要[i], o = 芯.自分の決め(h, x), b = { x: px(o.left), y: px(o.top), w: px(o.width), h: px(o.height) }; if (!b.w) b.w = 200;
    if (x.名 === 'table') { b.h = 0; 中々(R, i).forEach(function (k) { if (R.要[k].名 !== 'tr') return; var 升 = 中々(R, k).filter(function (j) { return /^t[dh]$/.test(R.要[j].名); }), 高 = px(芯.自分の決め(h, R.要[k]).height); 升.forEach(function (j) { 高 = Math.max(高, 字の高さ(h, R, j, b.w / 升.length - 14) + 8); }); b.h += 高; }); }
    else if (!/^(img|svg)$/.test(x.名) && /\S/.test(字だけ(h.slice(x.開終, x.内終))) && !/vertical/.test(o['writing-mode'] || '')) { var 余 = (o.padding || '0').split(/\s+/).map(parseFloat), 上下 = (余[0] || 0) + (余[2] == null ? 余[0] || 0 : 余[2]), 左右 = (余[1] == null ? 余[0] || 0 : 余[1]) * 2; b.h = Math.max(b.h, /nowrap/.test(o['white-space'] || '') ? 0 : 字の高さ(h, R, i, b.w - 左右) + 上下); }
    if (!b.h) b.h = 40; return b;
  }
  function 大きい字(h, R, i) { var 大 = 0; [i].concat(中々(R, i)).forEach(function (k) { if (/\S/.test(字だけ(h.slice(R.要[k].開終, R.要[k].内終)))) 大 = Math.max(大, 字の大(芯.自分の決め(h, R.要[k])['font-size'])); }); return 大; }

  // ---------- 紙の向き
  var 寸の決 = ['left', 'top', 'width', 'height', 'font-size', 'padding', 'padding-top', 'padding-right', 'padding-bottom', 'padding-left', 'text-indent', 'margin', 'margin-top', 'margin-right', 'margin-bottom', 'margin-left', 'object-fit'], 尺の決 = 寸の決.slice(4, -1).concat(['height', 'width']);
  function 頭を回す(h, 先名) { // @page・頁の寸・見せる幅 を 先の形へ（行って戻ると元どおり）
    var 今 = 紙の寸(h), 先 = 形を引く(先名); if (!今.決 || !先) return null; var 縦横 = /^(縦|横)$/.test(今.形) && /^(縦|横)$/.test(先.形);
    function 属の寸(s, 名, a, b) { return s.replace(new RegExp('(' + 名 + ':\\s*)' + a + 'px', 'g'), function (_, 前) { return 前 + b + 'px'; }); }
    return h.replace(/<style[^>]*>[\s\S]*?<\/style>/, function (s) { s = s.replace(/(size:\s*)(A4 (?:portrait|landscape)|\d+px \d+px)/, function (_, a) { return a + 先.寸; }); return 縦横 ? s.replace(/\b(794|1123)px/g, function (_, n) { return (n === '794' ? '1123' : '794') + 'px'; }) : 属の寸(属の寸(s, 'width', 今.w, 先.w), 'height', 今.h, 先.h); }).replace(/(<meta name="viewport" content="width=)(\d+)/, function (_, a, n) { return a + (+n === 今.w ? 先.w : n); });
  }
  function 重(a, b) { var w = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x), v = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y); return w > 6 && v > 6; }
  function 囲む(l) { var x = Math.min.apply(null, l.map(function (b) { return b.x; })), y = Math.min.apply(null, l.map(function (b) { return b.y; })); return { 物: l, x: x, y: y, w: Math.max.apply(null, l.map(function (b) { return b.x + b.w; })) - x, h: Math.max.apply(null, l.map(function (b) { return b.y + b.h; })) - y, 大: Math.max.apply(null, l.map(function (b) { return b.大; })) }; }
  function 組に(l, 帯か) { var 出 = l.map(function (b) { return 囲む([b]); }), 変 = true; while (変) { 変 = false; for (var i = 0; i < 出.length && !変; i++) for (var j = i + 1; j < 出.length; j++) if (帯か ? Math.min(出[i].y + 出[i].h, 出[j].y + 出[j].h) - Math.max(出[i].y, 出[j].y) > 6 : 重(出[i], 出[j])) { 出[i] = 囲む(出[i].物.concat(出[j].物)); 出.splice(j, 1); 変 = true; break; } } return 出.sort(function (a, b) { return Math.abs(a.y - b.y) > 20 ? a.y - b.y : a.x - b.x; }); }
  function 積む(列, X, Y, W, H) { // 1列に、同じ倍率で。すき間は 前より広げない
    if (!列.length) return { 倍: 9, 置: [] }; var 高 = 0, 太 = 0; 列.forEach(function (g) { 高 += g.h; 太 = Math.max(太, g.w); }); var 隙 = 14 * (列.length - 1), s = Math.min(1, W / 太, (H - 隙) / 高), 空 = 列.length > 1 ? Math.min(48, (H - 高 * s) / (列.length - 1)) : 0, y = Y + Math.max(0, (H - 高 * s - 空 * (列.length - 1)) / 2);
    return { 倍: s, 置: 列.map(function (g) { var z = { 組: g, x: X + (W - g.w * s) / 2, y: y, 倍: s }; y += g.h * s + 空; return z; }) };
  }
  function 面で分ける(l, W, H, W2, H2) { // 縦の紙で 上下に大きな絵（横いっぱい）がある時は、上の半分と下の半分を 左右に並べる
    function 面か(b) { return !b.大 && b.w >= W * .8 && b.h >= H * .25; } var 面 = l.filter(面か).sort(function (a, b) { return a.y - b.y; }), 域 = 面.map(function (b) { return { 面: b, 物: [], y: b.y }; }), 外 = []; if (!面.length || 面.length > 3 || W2 < W * 1.2) return null; if (面.some(function (b, i) { return i && b.y < 面[i - 1].y + 面[i - 1].h - H * .08; })) return null;
    l.forEach(function (b) { if (面.indexOf(b) >= 0) return; var cy = b.y + b.h / 2, r = 域.filter(function (g) { return cy >= g.面.y && cy <= g.面.y + g.面.h; })[0]; if (r) r.物.push(b); else 外.push(b); });
    if (外.length) { var 前 = 外[0].y < 面[0].y; if (面.length > 1 || 外.some(function (b) { return (b.y < 面[0].y) !== 前; })) return null; 域.push({ 物: 外, y: 外[0].y }); } 域.sort(function (a, b) { return a.y - b.y; }); if (域.length < 2) return null;
    var 幅 = W2 / 域.length, 出 = []; 域.forEach(function (g, i) { var X = 幅 * i; if (g.面) 出[g.面.順] = { x: X, y: 0, 倍: 1, w: 幅, h: H2 }; if (!g.物.length) return; var k = 囲む(g.物), s = Math.min(1, (幅 - 8) / W, (H2 - 40) / k.h), 上 = (H2 - k.h * s) / 2; g.物.forEach(function (b) { 出[b.順] = { x: X + (幅 - W * s) / 2 + b.x * s, y: 上 + (b.y - k.y) * s, 倍: s }; }); }); return 出;
  }
  function 並べる(l, W, H) { // l = 置いた物の箱。→ それぞれの { x, y, 倍 }
    var 余 = 32, 良 = null; if (!l.length) return []; [true, false].forEach(function (帯か) {
      var g = 組に(l, 帯か), 大 = Math.max.apply(null, g.map(function (y) { return y.大; })), 題か = g.length > 2 && g[0].大 === 大 && 大 > 0;
      [1, 2].forEach(function (列数) { [false, true].forEach(function (題上) {
        if (題上 && (!題か || 列数 === 1) || 列数 === 2 && g.length < 2) return; var 案 = [], Y = 余, 残 = g; if (題上) { var t = 積む(g.slice(0, 1), 余, 余, W - 余 * 2, H * .26); t.置[0].y = 余; 案.push(t); Y = 余 + g[0].h * t.倍 + 16; 残 = g.slice(1); }
        if (列数 === 1) 案.push(積む(残, 余, Y, W - 余 * 2, H - Y - 余)); else { var 幅 = (W - 余 * 2 - 28) / 2, 最 = null; for (var i = 1; i < 残.length; i++) { var a = 積む(残.slice(0, i), 余, Y, 幅, H - Y - 余), b = 積む(残.slice(i), 余 + 幅 + 28, Y, 幅, H - Y - 余), v = Math.min(a.倍, b.倍); if (!最 || v > 最.点 + .001) 最 = { 点: v, 案: [a, b] }; } 案 = 案.concat(最.案); }
        var 点 = Math.min.apply(null, 案.map(function (y) { return y.倍; })) + (帯か ? .05 : 0) + (題上 ? .04 : 0); if (!良 || 点 > 良.点 + .001) 良 = { 点: 点, 案: 案 };
      }); });
    });
    var 出 = []; 良.案.forEach(function (a) { a.置.forEach(function (z) { z.組.物.forEach(function (b) { 出[b.順] = { x: z.x + (b.x - z.組.x) * z.倍, y: z.y + (b.y - z.組.y) * z.倍, 倍: z.倍 }; }); }); }); return 出;
  }
  function 尺を(v, s) { return v.replace(/(-?[\d.]+)px/g, function (_, n) { return 数(n * s) + 'px'; }); }
  function 物を置く(h, R, i, b, 先, 控名, 控る) { // 1つの物の場所と大きさ（中の字も同じ倍率で）。控る = 今の style を控える
    var x = R.要[i], s = 先.倍, 直し = [], 決 = { left: 数(先.x) + 'px', top: 数(先.y) + 'px' }; function 札(k, 替) { var y = R.要[k], t = 決を(開き(h, y), 替); if (控る) t = 属を(t, 控名, 控え(h, y)); 直し.push({ 始: y.始, 終: y.開終, 新: t }); }
    var o = 芯.自分の決め(h, x), 大有 = false; 尺の決.forEach(function (k) { if (/px/.test(o[k] || '')) 決[k] = 尺を(o[k], s); }); if (先.w) { 決.width = 数(先.w) + 'px'; 決.height = 数(先.h) + 'px'; if (x.名 === 'img' && !o['object-fit']) 決['object-fit'] = 'cover'; }
    中々(R, i).forEach(function (k) { if (/^(path|g|br|col|colgroup)$/.test(R.要[k].名)) return; var q = 芯.自分の決め(h, R.要[k]), 替 = {}; 尺の決.forEach(function (n) { if (/px/.test(q[n] || '')) 替[n] = 尺を(q[n], s); }); if (替['font-size']) 大有 = true; if (Object.keys(替).length) 札(k, 替); });
    if (!大有 && !決['font-size'] && Math.abs(s - 1) > .01 && /\S/.test(字だけ(h.slice(x.開終, x.内終)))) 決['font-size'] = 数(16 * s) + 'px'; 札(i, 決); return 直し;
  }
  // 形を替える: 前の並びを控えてから並べ直す。その形の控えが もうあれば そこへ戻す（無い物 = あとから足した物は、空いた所へ）
  function 回す中(h, 返り, 先形) {
    var 今 = 紙の寸(h), 先 = 形を引く(先形), 新 = 頭を回す(h, 先形); if (!新) return null; h = 新; var 今名 = 今.控, 先名 = 先.控, W = 今.w, H = 今.h, W2 = 先.w, H2 = 先.h, R = 芯.読む(h), 直し = [];
    紙々(h, R).forEach(function (p) {
      var 箱 = p.物.map(function (k) { var b = 物の箱(h, R, k); b.番 = k; b.大 = 大きい字(h, R, k); b.控 = 属の(h, R.要[k], 先名); return b; }), 有 = 箱.some(function (b) { return b.控 != null; }), 済 = [], 見 = {};
      function 全面か(b) { return !b.大 && b.w >= W * .8 && b.h >= H * .6; } function 控を足す(l) { 直し = 直し.concat(l); }
      if (有) 箱.forEach(function (b) { if (b.控 == null) return; [b.番].concat(中々(R, b.番)).forEach(function (k) {
        var y = R.要[k], c = 属の(h, y, 先名), t = 開き(h, y), 前 = 控え(h, y); if (c == null) return; t = 属を(戻す(t, c, 寸の決), 先名, null);
        if (k === b.番) { var o = 決の(t), 鍵 = y.名 + c, n = 見[鍵] = (見[鍵] || 0) + 1; if (n > 1) t = 決を(t, { left: 数(px(o.left) + 24 * (n - 1)) + 'px', top: 数(px(o.top) + 24 * (n - 1)) + 'px' }); if (!全面か({ w: px(o.width), h: px(o.height), 大: b.大 })) 済.push({ x: px(o.left), y: px(o.top), w: px(o.width), h: px(o.height) || b.h }); }
        if (!返り) t = 属を(t, 今名, 前); 直し.push({ 始: y.始, 終: y.開終, 新: t }); }); });
      var 残 = 箱.filter(function (b) { return b.控 == null; }), 並 = []; 残.forEach(function (b) {
        if (全面か(b)) 控を足す(物を置く(h, R, b.番, b, { x: 0, y: 0, 倍: 1, w: W2, h: H2 }, 今名, true)); // 紙いっぱいの絵は 新しい紙いっぱいに
        else if (有) { var s = Math.min(1, (W2 - 40) / b.w, (H2 - 40) / b.h), w = b.w * s, v = b.h * s, X = Math.max(20, Math.min(W2 - 20 - w, (b.x + b.w / 2) * W2 / W - w / 2)), Y0 = Math.max(20, Math.min(H2 - 20 - v, (b.y + b.h / 2) * H2 / H - v / 2)), Y = Y0, d = 0; for (; d < H2; d += 12) { var 候 = [Y0 + d, Y0 - d].filter(function (y) { return y >= 20 && y + v <= H2 - 20 && !済.some(function (z) { return 重(z, { x: X, y: y, w: w, h: v }); }); }); if (候.length) { Y = 候[0]; break; } } 済.push({ x: X, y: Y, w: w, h: v }); 控を足す(物を置く(h, R, b.番, b, { x: X, y: Y, 倍: s }, 今名, !返り)); }
        else { b.順 = 並.length; 並.push(b); }
      }); (面で分ける(並, W, H, W2, H2) || 並べる(並, W2, H2)).forEach(function (z, n) { 控を足す(物を置く(h, R, 並[n].番, 並[n], z, 今名, true)); });
    }); return 当てる(h, 直し);
  }
  function 控えを外す(h, 名) { var R = 芯.読む(h); return 当てる(h, R.要.filter(function (x) { return 属の(h, x, 名) != null; }).map(function (x) { return { 始: x.始, 終: x.開終, 新: 属を(開き(h, x), 名, null) }; })); }
  // 手を入れていない並びからは、元の形から並べ直す（途中の形を残さない）。元の形へ戻すと 1字も違わない
  function 向きを替える(h, 先形) {
    var 今 = 紙の寸(h); 先形 = 先形 || (横か(h) ? '縦' : '横'); if (!今.決 || !形を引く(先形)) return null; if (今.形 === 先形) return h;
    for (var i = 0; i < 形々.length; i++) { var f = 形々[i]; if (f.形 === 今.形 || h.indexOf(' ' + f.控 + '="') < 0) continue; var 素 = 控えを外す(回す中(h, true, f.形), 今.控); if (回す中(素, false, 今.形) === h) return f.形 === 先形 ? 素 : 回す中(素, false, 先形); }
    return 回す中(h, false, 先形);
  }

  // ---------- 日にち
  var 日の形 = new RegExp('(?:(令和|R)\\s*([0-9０-９]{1,2}|元)\\s*([年.．/／])\\s*|([12１２][0-9０-９]{3})\\s*([年/／.．\\-－])\\s*)?([0-9０-９]{1,2})(\\s*月\\s*|[/／]|[.．\\-－])([0-9０-９]{1,2})(\\s*日)?(\\s*[（(]\\s*([日月火水木金土])[^）)\\n]{0,6}[）)]|\\s*([日月火水木金土])曜)?', 'g');
  function 半(s) { return String(s).replace(/[０-９]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 65248); }); }
  function 合う日(m) { var 月 = +半(m[6]), 日 = +半(m[8]), 年有 = m[2] || m[4]; if (月 < 1 || 月 > 12 || 日 < 1 || 日 > 31) return false; if (/月/.test(m[7])) return !!m[9] || !!年有; return !m[9] && (/[.．\-－]/.test(m[7]) ? !!年有 : !!年有 || !!m[10] || true); }
  function 段々の字(h, R, 始, 終) { // 札をまたいだ字を1本に（段ごと）。所[i] = 元の場所
    var 出 = [], 今 = null, 前親 = -1; R.文々.forEach(function (t) { if (t.始 < 始 || t.終 > 終) return; var u = t.親; while (u >= 0 && /^(span|b|strong|i|em|u|a|small|font|mark)$/.test(R.要[u].名)) u = R.要[u].親; if (u >= 0 && /^(style|title|script|head)$/.test(R.要[u].名)) return; if (!今 || u !== 前親) { 今 = { 字: '', 所: [] }; 出.push(今); 前親 = u; } else if (/<br/i.test(h.slice(今.末, t.始))) { 今.字 += '\n'; 今.所.push(-1); } for (var i = t.始; i < t.終; i++) { 今.字 += h.charAt(i); 今.所.push(i); } 今.末 = t.終; }); return 出;
  }
  function 日にちは(h, 番) { // 番 = 選んだ物（無ければ -1）。→ { 段, m, 年, 月, 日 } か null。日の字がはっきりした物（月日・曜日つき）を先に
    var R = 芯.読む(h), x = R.要[番], 域 = x ? [x.開終, x.内終] : [0, h.length], 二 = null; if (!x) { var 体 = R.要.filter(function (y) { return y.名 === 'body'; })[0]; if (体) 域 = [体.開終, 体.内終]; } var 段 = 段々の字(h, R, 域[0], 域[1]);
    for (var i = 0; i < 段.length; i++) { var m; 日の形.lastIndex = 0; while ((m = 日の形.exec(段[i].字))) { var 前 = 段[i].字.charAt(m.index - 1); if (!合う日(m) || /[0-9０-９\/／\-]/.test(前) || /[0-9０-９]$/.test(m[0]) && /^[0-9０-９\/／\-]/.test(段[i].字.slice(m.index + m[0].length))) { 日の形.lastIndex = m.index + 1; continue; } var 強 = m[9] || m[10] || m[2] || m[4], z = { 段: 段[i], m: m, 年: m[4] ? +半(m[4]) : m[2] ? (m[2] === '元' ? 1 : +半(m[2])) + 2018 : 0, 月: +半(m[6]), 日: +半(m[8]), 曜: 曜々.indexOf(m[11] || m[12] || '無'), 弱: !強 }; if (強) return z; 二 = 二 || z; } }
    return 二;
  }
  function 同じ書き方(元, n) { var 全 = /[０-９]/.test(元), s = String(n); if (/^[0０]/.test(元) && s.length < 2) s = '0' + s; return 全 ? s.replace(/[0-9]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) + 65248); }) : s; }
  function 日を入れる(h, z, d) { // その字だけ替える。年・曜日は 元に書いてある時だけ、元の書き方で
    var m = z.m, 位 = m.index, 替 = [], 曜 = 曜々.charAt(曜は(d.年, d.月, d.日)), 和 = d.年 - 2018; function 替え(部, 所, 新) { if (部 != null && 部 !== 新) 替.push({ a: 所, b: 所 + 部.length, 新: 新 }); }
    var 全 = m[0], 月所 = 全.length - ((m[10] || '').length + (m[9] || '').length + m[8].length + m[7].length + m[6].length), 日所 = 月所 + m[6].length + m[7].length, 曜所 = 日所 + m[8].length + (m[9] || '').length;
    if (m[2]) 替え(m[2], 全.indexOf(m[2], m[1].length), 和 === 1 && m[2] === '元' ? '元' : 同じ書き方(m[2] === '元' ? '1' : m[2], 和)); if (m[4]) 替え(m[4], 0, 同じ書き方(m[4], d.年)); 替え(m[6], 月所, 同じ書き方(m[6], d.月)); 替え(m[8], 日所, 同じ書き方(/^[0０]/.test(m[6]) && m[8].length > 1 ? '0' + m[8] : m[8], d.日));
    if (m[10]) { var 前曜 = m[11] || m[12], q = 曜所 + m[10].indexOf(前曜); 替え(前曜, q, 曜); var 祝 = /[・･、,\s]*祝日?/.exec(m[10]); if (祝 && 替.length) 替え(祝[0], 曜所 + 祝.index, ''); }
    var 直し = []; 替.forEach(function (r) { var 初 = z.段.所[位 + r.a], 前 = null; for (var i = r.a; i < r.b; i++) { var p = z.段.所[位 + i]; if (p < 0) continue; if (前 && 前.終 === p) 前.終 = p + 1; else { 前 = { 始: p, 終: p + 1, 新: p === 初 ? r.新 : '' }; 直し.push(前); } } }); return 当てる(h, 直し);
  }
  function 日の字(d) { return d.月 + '月' + d.日 + '日（' + 曜々.charAt(曜は(d.年, d.月, d.日)) + '）'; }
  function 日の年(z, 今) { if (z.年) return z.年; var Y = 今.getFullYear(), i; if (z.曜 >= 0) for (i = 0; i < 7; i++) { if (曜は(Y + i, z.月, z.日) === z.曜) return Y + i; } return new Date(Y, z.月 - 1, z.日) < new Date(Y, 今.getMonth(), 今.getDate()) ? Y + 1 : Y; }
  // → { 文, 前: 前の日にち か null }。どこにも日にちの字が無ければ 文 = null（新しい字を置くのは 呼ぶ側）
  function 日にちを替える(h, 番, d) { var z = 番 >= 0 ? 日にちは(h, 番) : null; if (!z) z = 日にちは(h, -1); return z ? { 文: 日を入れる(h, z, d), 前: z } : { 文: null, 前: null }; }

  // ---------- 紙を足す（今の紙のうしろ）。題と文の 置き場所・大きさ・書体・色・柄だけ引き継ぐ
  function 仮の物(h, R, i, 字) {
    function 掃(t) { ['data-ana', 'data-kuri', 'data-ana-形', 'id', 'data-sg'].forEach(function (n) { t = 属を(t, n, null); }); return t; }
    var x = R.要[i], 頭 = 掃(開き(h, x)), 段 = 中々(R, i).filter(function (k) { return /^(p|h[1-6])$/.test(R.要[k].名) && /\S/.test(字だけ(h.slice(R.要[k].開終, R.要[k].内終))); })[0]; if (段 == null) return 頭 + '<p>' + 字 + '</p></' + x.名 + '>\n';
    var y = R.要[段], 中 = 中々(R, 段).filter(function (k) { return R.要[k].名 === 'span'; })[0], 全字 = 字だけ(h.slice(y.開終, y.内終)).trim(), t = 掃(開き(h, y)); if (中 != null && 字だけ(h.slice(R.要[中].開終, R.要[中].内終)).trim().length >= 全字.length * .6) { var o = 芯.自分の決め(h, R.要[中]); if (Object.keys(o).length) t = 決を(t, o); }
    return 頭 + t + 字 + '</' + y.名 + '></' + x.名 + '>\n';
  }
  function 紙を足す(h, 頁) { // → { 文, 頁: 足した紙の番, 始: 題の物の場所 }
    var R = 芯.読む(h), p々 = 紙々(h, R), p = p々[Math.max(0, Math.min(頁 || 0, p々.length - 1))]; if (!p) return null; var x = R.要[p.番], 字物 = p.物.filter(function (k) { return R.要[k].名 !== 'table' && 大きい字(h, R, k) > 0; }).map(function (k, 順) { return { k: k, 大: 大きい字(h, R, k), 順: 順 }; }).sort(function (a, b) { return b.大 - a.大 || a.順 - b.順; }), 寸 = 紙の寸(h), W = 寸.w, 低 = 寸.h < 1000, 色 = 字の色(h, 頁);
    function 新物(y, 高, 大, 太, 字) { return '<div class="oki ji" style="left:40px;top:' + y + 'px;width:' + (W - 80) + 'px;height:' + 高 + 'px;padding:6px 10px 6px 10px"><p style="text-align:' + (太 ? 'center' : 'left') + ';line-height:1.4;font-size:' + 大 + 'px;color:' + 色 + (太 ? ';font-weight:700' : '') + '">' + 字 + '</p></div>\n'; }
    var 札 = 開き(h, x), 番号 = 0; h.replace(/id="kami(\d+)"/g, function (_, n) { 番号 = Math.max(番号, +n); return _; }); if (属の(h, x, 'id') != null) 札 = 属を(札, 'id', 'kami' + ((番号 || p々.length) + 1)); if (属の(h, x, 'data-ana-形') != null) 札 = 属を(札, 'data-ana-形', null);
    var 題 = 字物[0] ? 仮の物(h, R, 字物[0].k, '題') : 新物(60, 100, 56, true, '題'), 文 = 字物[1] ? 仮の物(h, R, 字物[1].k, 'ここに文') : 新物(低 ? 240 : 320, 300, 28, false, 'ここに文'), 前 = /^\n/.test(h.slice(x.終)) ? '\n' : ''; var 所 = x.終 + 前.length; return { 文: h.slice(0, 所) + 札 + '\n' + 題 + 文 + '</' + x.名 + '>\n' + h.slice(所), 頁: p々.indexOf(p) + 1, 始: 所 + 札.length + 1 };
  }

  // 同じ紙をもう1枚（今の紙のうしろ）。中は1字も替えず、紙の番号（id="kami…"）だけ新しくする
  function 紙を写す(h, 頁) { // → { 文, 頁: 足した紙の番, 始: 足した紙の はじめの物の場所（物が無ければ 紙の場所） }
    var R = 芯.読む(h), p々 = 紙々(h, R), 番 = Math.max(0, Math.min(頁 || 0, p々.length - 1)), p = p々[番]; if (!p) return null;
    var x = R.要[p.番], 番号 = 0, 札 = 開き(h, x), 前 = /^\n/.test(h.slice(x.終)) ? '\n' : '', 所 = x.終 + 前.length; h.replace(/id="kami(\d+)"/g, function (_, n) { 番号 = Math.max(番号, +n); return _; }); if (属の(h, x, 'id') != null) 札 = 属を(札, 'id', 'kami' + ((番号 || p々.length) + 1));
    return { 文: h.slice(0, 所) + 札 + h.slice(x.開終, x.終) + 前 + h.slice(所), 頁: 番 + 1, 始: p.物.length ? 所 + 札.length + R.要[p.物[0]].始 - x.開終 : 所 };
  }

  var 純 = { 柄々: 柄々, 柄を付ける: 柄を付ける, 柄は: 柄は, 字の色: 字の色, 向きを替える: 向きを替える, 横か: 横か, 形々: 形々, 紙の寸: 紙の寸, 紙の色は: 紙の色は, 紙の色を: 紙の色を, 日にちは: 日にちは, 日にちを替える: 日にちを替える, 日を入れる: 日を入れる, 日の字: 日の字, 日の年: 日の年, 紙を足す: 紙を足す, 紙を写す: 紙を写す, 物の箱: 物の箱, 紙々: 紙々 };
  if (節) { module.exports = 純; return; }

  // ================= 作業場の道具2段へのつなぎ
  世.チラシの手 = function (手) {
    var 道具 = 手.道具, 要 = 手.要, 域 = '', 月見 = null;
    if (!document.getElementById('ct-形')) { var st = 要('style', '', document.head); st.id = 'ct-形'; st.textContent = '.ct-月頭{display:flex;align-items:center;gap:6px;margin-bottom:4px}.ct-月頭>b{flex:1 1 0;text-align:center;font-size:17px}.ct-月,.ct-月頭{max-width:560px;margin-left:auto;margin-right:auto}.ct-月{display:grid;grid-template-columns:repeat(7,minmax(0,1fr))}.ct-月>span{text-align:center;font-size:13px;line-height:26px;color:var(--薄い文字)}.ct-月 button,.ct-月頭 button{min-width:44px;height:44px;padding:0;box-sizing:border-box;border:1px solid var(--枠);border-radius:var(--角);background:var(--面);color:var(--文字);font:inherit;font-size:16px;cursor:pointer}.ct-月 button{min-width:0;width:100%}.ct-月 [data-曜="0"]{color:#c22f2f}.ct-月 [data-曜="6"]{color:#2b62b5}.ct-月 button[aria-current]{border-width:2px;border-color:var(--差し色)}.ct-月 button[aria-pressed="true"]{outline:none;border:2px solid #e0457b;font-weight:700}'; }
    function 今() { return 手.今() || {}; }
    function 頁は() { try { return 手.チラ().今().頁 || 0; } catch (e) { return 0; } }
    function 品(絵, 字, 題, 押す, 足) { var o = { 絵: 絵, 字: 字, 題: 題 || 字, 押す: 押す }, k; for (k in 足 || {}) o[k] = 足[k]; return o; }
    function 開く(o) { var 前 = 手.板.開か(); 手.板.開く(o); if (前 !== o.鍵) 手.描き直す(); } // 道具の「選んでいる印」も合わせる
    function 番に(h, 始) { var 出 = -1; 芯は().読む(h).要.forEach(function (x, i) { if (x.始 === 始 && 出 < 0) 出 = i; }); return 出; } function 芯は() { return 手.芯 || 芯 || 世.作業場の芯; }
    function 板へ(鍵) { var 前 = 手.板.開か(); if (前 && 前 !== 鍵) 手.板.閉じる(); } // ほかの板を先に閉じる（「この紙だけ」の選びを 持ちこさない）
    // ---- 板: 柄
    function 柄の板() {
      板へ('紙の柄'); var n = 今(), h = n.P && n.P.文; if (!h) return; var 頁 = 頁は(), 数々 = 純.紙々(h, 芯は().読む(h)).length, 名々 = []; for (var i = 0; i < 数々; i++) 名々.push(純.柄は(h, i)); var 同 = 名々.every(function (x) { return x === 名々[0]; }); if (!域) 域 = 同 ? '全' : '一'; var 今柄 = 域 === '一' ? 名々[頁] : 同 ? 名々[0] : '';
      function 付(名) { return Promise.resolve(手.替える(function (P) { return 純.柄を付ける(P.文, 域 === '一' ? 頁 : null, 名); }, 名 ? '紙の柄（' + 名 + '）' : '紙の柄をやめる')).then(function () { if (手.板.開か() === '紙の柄') 柄の板(); }); }
      開く({ 鍵: '紙の柄', 題: '紙の柄', 切替: [{ 名: '全部の紙に', 値: '全' }, { 名: 'この紙だけ', 値: '一' }], 今: 域, 替えた: function (v) { 域 = v; 柄の板(); }, 列: 4, 消す: { 題: '柄をやめて、元の紙に戻す', 押す: function () { 付(''); } }, 閉じた: function () { 域 = ''; 手.描き直す(); },
        品: 紙柄.品々(要, 今柄, 付) });
    }
    // ---- 板: 色（その作品で使っている紙の色を先に、うしろに決まった色）
    var 紙の色々 = [['白', '#ffffff'], ['生成り', '#fbf1dc'], ['うす黄', '#fff6cf'], ['うす桃', '#fde9ee'], ['うす緑', '#e6f3e6'], ['水色', '#e3f1fb'], ['うす紫', '#efe9f8'], ['うす灰', '#eeeeee'], ['赤', '#8e1f1f'], ['紺', '#1f2f55'], ['緑', '#234b3a'], ['黒', '#222222']];
    function 色の板() {
      板へ('紙の色'); var h = (今().P || {}).文; if (!h) return; var 頁 = 頁は(), 数々 = 純.紙々(h, 芯は().読む(h)).length, 色々 = [], 品々 = [], 済 = {}; for (var i = 0; i < 数々; i++) 色々.push(純.柄は(h, i) ? '' : 純.紙の色は(h, i) || '#ffffff'); var 同 = 色々.every(function (x) { return x === 色々[0]; }); if (!域) 域 = 同 ? '全' : '一'; var 今色 = 域 === '一' ? 色々[頁] : 同 ? 色々[0] : '';
      function 付(色) { return Promise.resolve(手.替える(function (P) { return 純.紙の色を(P.文, 域 === '一' ? 頁 : null, 色); }, '紙の色')).then(function () { if (手.板.開か() === '紙の色') 色の板(); }); }
      function 足(名, 色) { if (!色 || 済[色]) return; 済[色] = true; 品々.push({ 字: 名, 題: 名 + 'の紙にする', 色: 色, 印: 色 === 今色, 押す: function () { 付(色); } }); }
      色々.forEach(function (c) { if (c && !紙の色々.some(function (x) { return x[1] === c; })) 足('今の色', c); }); 紙の色々.forEach(function (x) { 足(x[0], x[1]); });
      品々.push({ 絵: '🎨', 字: 'ほかの色', 押す: function (b) { var q = 要('input', '', b); q.type = 'color'; q.value = 今色 || '#ffffff'; q.setAttribute('aria-label', '好きな色'); q.style.cssText = 'position:absolute;width:1px;height:1px;opacity:0'; q.onclick = function (e) { e.stopPropagation(); }; q.onchange = function () { var v = q.value; q.remove(); 付(v); }; q.click(); } });
      開く({ 鍵: '紙の色', 題: '紙の色', 切替: [{ 名: '全部の紙に', 値: '全' }, { 名: 'この紙だけ', 値: '一' }], 今: 域, 替えた: function (v) { 域 = v; 色の板(); }, 列: 4, 閉じた: function () { 域 = ''; 手.描き直す(); }, 品: 品々 });
    }
    // ---- 板: 形
    function 形の板() {
      板へ('紙の形'); var h = (今().P || {}).文; if (!h) return; var 今形 = 純.紙の寸(h);
      開く({ 鍵: '紙の形', 題: '紙の形', 列: 4, 閉じた: 手.描き直す, 品: 純.形々.map(function (f) { return { 字: f.名, 題: f.名 + 'に並べ直す', 印: 今形.決 && f.形 === 今形.形, 描く: function (c, i) { i = i || c.parentNode; c.remove(); var d = 要('u', '', i); d.style.cssText = 'display:block;box-sizing:border-box;border:2px solid currentColor;border-radius:3px;width:' + Math.round(f.w / 24) + 'px;height:' + Math.round(f.h / 24) + 'px'; }, 押す: function () { 形を(f.形).then(function () { if (手.板.開か() === '紙の形') 形の板(); }); } }; }) });
    }
    // ---- 板: 日にち
    function 日の板() {
      var n = 今(), h = n.P && n.P.文; if (!h) return; var z = n.番 >= 0 ? 純.日にちは(h, n.番) : null, 本日 = new Date(); if (!z) z = 純.日にちは(h, -1); var 印 = z ? { 年: 純.日の年(z, 本日), 月: z.月, 日: z.日 } : null; if (!月見) 月見 = 印 ? { 年: 印.年, 月: 印.月 } : { 年: 本日.getFullYear(), 月: 本日.getMonth() + 1 };
      開く({ 鍵: '日にち', 題: z ? '「' + z.m[0].trim() + '」を替える' : '日にちを入れる', 閉じた: function () { 月見 = null; 手.描き直す(); }, 中: function (箱) {
        箱.textContent = ''; var 頭 = 要('div', 'ct-月頭', 箱), 表; function ボ(親, 字, 題, 押す) { var b = 要('button', '', 親, 字); b.type = 'button'; b.title = 題; b.setAttribute('aria-label', 題); b.onclick = 押す; return b; } function 送り(k) { return function () { var m = 月見.月 + k; 月見 = { 年: 月見.年 + (m < 1 ? -1 : m > 12 ? 1 : 0), 月: m < 1 ? 12 : m > 12 ? 1 : m }; 日の板(); }; }
        ボ(頭, '‹', '前の月', 送り(-1)); 要('b', '', 頭, 月見.年 + '年' + 月見.月 + '月'); ボ(頭, '›', '次の月', 送り(1)); 表 = 要('div', 'ct-月', 箱); 曜々.split('').forEach(function (c, i) { 要('span', '', 表, c).setAttribute('data-曜', i); });
        var 初 = 曜は(月見.年, 月見.月, 1), 末 = new Date(Date.UTC(月見.年, 月見.月, 0)).getUTCDate(); for (var d = 1; d <= 末; d++) (function (d) { var w = (初 + d - 1) % 7, b = ボ(表, String(d), 月見.月 + '月' + d + '日（' + 曜々.charAt(w) + '）', function () { 日を(d); }); b.setAttribute('data-曜', w); if (d === 1) b.style.gridColumnStart = 初 + 1; b.setAttribute('aria-pressed', String(!!印 && 印.年 === 月見.年 && 印.月 === 月見.月 && 印.日 === d)); if (月見.年 === 本日.getFullYear() && 月見.月 === 本日.getMonth() + 1 && d === 本日.getDate()) b.setAttribute('aria-current', 'date'); })(d);
      } });
      function 日を(d) {
        var 日 = { 年: 月見.年, 月: 月見.月, 日: d }, 新 = false; Promise.resolve(手.替える(function (P) { var r = 純.日にちを替える(P.文, 今().番, 日); if (r.文 == null) { 新 = true; return null; } return r.文; }, '日にち（' + 純.日の字(日) + '）')).then(function () { if (新) 手.チラ().文字を足す(純.日の字(日)); 手.板.閉じる(); });
      }
    }
    // ---- 板: 字の形・絵のそろえ
    function 書体の板() {
      手.チラ().用意().then(function () { 開く({ 鍵: '字の形', 題: '字の形', 列: 4, 閉じた: 手.描き直す, 品: window.紙の頁.書体々.map(function (x) { return { 字: x.名, 題: x.名 + 'にする', 描く: function (c, i) { i = i || c.parentNode; c.remove(); i.textContent = 'あア'; i.style.fontFamily = window.紙の頁.書体の列(x.書体); }, 押す: function () { 手.紙に('font-family', function () { return window.紙の頁.書体の列(x.書体); }, '字の形'); } }; }) }); });
    }
    function そろえの板() {
      var 寸 = 純.紙の寸(今().P.文), W = 寸.w, H = 寸.h; function 寄(縦, 率) { return function () { 手.チラシの.箱を(function (自) { var 置 = (今().選 || {}).置 || {}, w = parseFloat(自.width) || 置.w || 0, t = parseFloat(自.height) || 置.h || 0, 余 = 32, o = {}; o[縦 ? 'top' : 'left'] = +(率 === .5 ? ((縦 ? H - t : W - w) / 2) : 率 ? (縦 ? H - t : W - w) - 余 : 余).toFixed(1) + 'px'; return o; }, 'そろえ'); }; }
      開く({ 鍵: 'そろえ', 題: '紙のどこにそろえる？', 列: 4, 閉じた: 手.描き直す, 品: [['⇤', '左', 0, 0], ['↔', '横のまん中', 0, .5], ['⇥', '右', 0, 1], ['⤒', '上', 1, 0], ['↕', '縦のまん中', 1, .5], ['⤓', '下', 1, 1]].map(function (x) { return { 絵: x[0], 字: x[1], 押す: 寄(x[2], x[3]) }; }) });
    }
    function 形を(先) { var 前 = 純.紙の寸(今().P.文); return Promise.resolve(手.替える(function (P) { var h = 純.向きを替える(P.文, 先); if (!h) 手.知('この紙は大きさの決まりが読めなくて、形を替えられないよ'); return h === P.文 ? null : h; }, '紙の形')).then(function () { var 後 = 純.紙の寸((今().P || {}).文); if (後.決 && 後.形 !== 前.形) 手.知(後.名 + 'に並べ直したよ。形を戻せば、前の並びに戻る'); 手.描き直す(); }); }
    function 向きを() { 形を(純.横か(今().P.文) ? '縦' : '横'); }
    function 足す紙() { var 頁 = 頁は(); 手.替える(function (P) { var r = 純.紙を足す(P.文, 頁); return r && { 文: r.文, 選番: 番に(r.文, r.始) }; }, '紙を足した'); }
    function 写す紙() { var 頁 = 頁は(); 手.替える(function (P) { var r = 純.紙を写す(P.文, 頁); return r && { 文: r.文, 選番: 番に(r.文, r.始) }; }, '同じ紙を もう1枚 足した'); }
    function 人を() { var c = 手.チラ(); c.素材を選ぶ({ 所: '人', 端末も: true }).then(function (x) { if (x) c.絵を足す(x); }); }

    function 何も無い時() {
      var h = (今().P || {}).文 || '', 横 = 純.横か(h), c = 手.チラ(), 開 = 手.板.開か(), 案 = 手.前の案();
      return [品('🖨', '印刷・保存', '', function (b) { c.出す札(b); }, { 主: true }), 品('🔤', '文字', '文字を足す', function () { c.文字を足す(); }), 品('🖼', '絵', '絵を足す', function (b) { c.足す札(b, null); }), 品('🧍', '人', '人や飾りの素材を足す', 人を), 品('📅', '日にち', '日にちを選ぶ（曜日も合う）', 日の板, { 印: 開 === '日にち' }), 品('▦', '紙の柄', '', 柄の板, { 印: 開 === '紙の柄' }), 品('🟨', '紙の色', '', 色の板, { 印: 開 === '紙の色' }), 品('📐', '紙の形', '紙の形を選ぶ（並べ直す）', 形の板, { 印: 開 === '紙の形' }),
        品('🔄', 横 ? '縦に戻す' : '横にする', 横 ? '紙を縦に（前の並びへ）' : '紙を横に（並べ直す）', 向きを), 品('📄', '紙を足す', 'この紙のうしろに 次の紙を足す', 足す紙), 品('📑', '同じ紙', 'この紙と同じ紙を もう1枚', 写す紙), 品('🧩', '型にする', '', function () { c.型にする(); }), 品('👁', 'プレビュー', '', function () { 手.覗く(); })].concat(案 ? [品('🕘', '前の案', 案.題, 案.押す)] : [], [品('⋯', 'ほか', '', function (b) { 手.ほか(b); })]);
    }
    function 選んだ時(n) {
      var 選 = n.選, 絵か = 選.名 === 'img', 図か = 選.名 === 'svg', 字か = !絵か && !図か && !!選.字, 箱か = n.箱番 >= 0, 形 = 選.形 || {}, 物 = 手.チラシの, c = 手.チラ(), 案 = 手.前の案(), 開 = 手.板.開か(), 出 = [];
      function 寄(v) { return function () { 手.見た目を('text-align', v, '寄せ方'); }; } function 寄か(v) { var a = 形.揃; return v === 'left' ? /^(left|start|justify)?$/.test(a || '') : v === 'right' ? /^(right|end)$/.test(a) : a === v; }
      if (字か && 選.書型) 出.push(品('✏', '字を直す', '字を書きかえる', 手.直に書く, { 主: true }));
      if (字か) 出 = 出.concat([品('⇤', '左', '字を左にそろえる', 寄('left'), { 印: 寄か('left') }), 品('↔', '中央', '字をまん中にそろえる', 寄('center'), { 印: 寄か('center') }), 品('⇥', '右', '字を右にそろえる', 寄('right'), { 印: 寄か('right') }), 品('🅰', '字の形', '', 書体の板, { 印: 開 === '字の形' }), 品('𝗕', '太字', '', function () { 手.見た目を('font-weight', +形.太 >= 600 ? '400' : '700', '字の太さ'); }, { 印: +形.太 >= 600 }), 品('🎨', '字の色', '', function () { 手.色の段('色'); })]);
      if (絵か) { var e = /<img[^>]*\ssrc="([^"]*)"/.exec(n.R && n.R.要[n.番] ? n.P.文.slice(n.R.要[n.番].始, n.R.要[n.番].開終) : ''); 出.push(品('🔁', '絵を替える', '', function (b) { c.足す札(b, 物.絵を替える, e && e[1]); }, { 主: true })); }
      if (箱か && !字か) 出 = 出.concat([品('⊹', 'そろえ', '紙の端やまん中にそろえる', そろえの板, { 印: 開 === 'そろえ' }), 品('⬆', '手前へ', 'いちばん前へ', function () { 物.重なり(true); }), 品('⧉', '同じ物', '同じ物をもう1つ', 物.箱を増やす), 品('⬇', '奥へ', 'いちばん後ろへ', function () { 物.重なり(false); })]);
      if (!絵か && !図か) 出.push(品('🟨', '下の色', '', function () { 手.色の段('地'); }));
      if (字か) { 出.push(品('📅', '日にち', '日にちを選ぶ（曜日も合う）', 日の板, { 印: 開 === '日にち' }), 品('↕', '行を広く', '', function () { 物.倍の行(1.1); }), 品('⇕', '行を狭く', '', function () { 物.倍の行(1 / 1.1); })); if (箱か) 出.push(品('⧉', '同じ物', '同じ物をもう1つ', 物.箱を増やす), 品('⊹', '置く所', '紙の端やまん中にそろえる', そろえの板, { 印: 開 === 'そろえ' }), 品('⬆', '手前へ', 'いちばん前へ', function () { 物.重なり(true); }), 品('⬇', '奥へ', 'いちばん後ろへ', function () { 物.重なり(false); })); }
      if (箱か) 出.push(品('↺', '左に傾ける', '', function () { 物.回す(-5); }), 品('↻', '右に傾ける', '', function () { 物.回す(5); })); if (箱か && (絵か || 図か)) 出.push(品('⇋', '左右を逆に', '', function () { 物.回す(0, true); }));
      if (絵か && 箱か) 出.push(品('⭕', 'まるく切る', 'まるく切りぬく', function () { 物.箱を(function (自) { return 自['border-radius'] === '50%' ? { 'border-radius': null, 'object-fit': null } : { 'border-radius': '50%', 'object-fit': 'cover', height: parseFloat(自.width) + 'px' }; }, 'まるく切りぬき'); }));
      if (選.上へ && n.箱番 !== n.番) 出.push(品('⤢', 'まわりごと', 'ひとつ外側の囲みを選ぶ', function () { 手.送る({ 親へ: true }); })); if (案) 出.push(品('🕘', '前の案', 案.題, 案.押す)); return 出;
    }
    function 名は(選) { var 多 = 選.多 && 選.多.length > 1 ? 選.多.length + 'こ' : '', 字 = String(選.字 || '').replace(/\s+/g, ' ').trim(); return 多 || (選.名 === 'img' ? '絵' + (字 ? '「' + 字.slice(0, 8) + '」' : '') : 選.名 === 'svg' ? '形' : 字 ? '「' + 字.slice(0, 12) + (字.length > 12 ? '…' : '') + '」' : '囲み'); }
    return {
      塗り: function () {
        var n = 今(), 選 = n.選, 物 = 手.チラシの; if (!選) return { 並び: 何も無い時(), 名: '', 小: null, 大: null, 消す: null };
        var 字か = !/^(img|svg)$/.test(選.名) && !!選.字, 箱か = n.箱番 >= 0; function 倍(k, 題) { return 字か ? { 題: '字を' + 題, 押す: function () { 手.倍に('font-size', k, '字の大きさ'); } } : 箱か ? { 題: 題, 押す: function () { 物.箱の倍(k); } } : null; }
        return { 並び: 選んだ時(n), 名: 名は(選), 小: 倍(1 / 1.1, '小さく'), 大: 倍(1.1, '大きく'), 消す: { 題: '選んだ物を消す（↩ で戻せる）', 押す: function () { 物.箱を消す(); } } };
      },
      受けた: function () { return false; },
      閉じた: function () { if (手.板 && 手.板.開か()) 手.板.閉じる(); 域 = ''; 月見 = null; }
    };
  };
  Object.assign(世.チラシの手, { 芯: 純 }, 純);
})(typeof window === 'object' ? window : this);
