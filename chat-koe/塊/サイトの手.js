// サイトの手（版2）2027-01-01（頼まれた事: 押して選び、字・絵・色を直す。引っぱって順番を替える。ボタンのつなぎ先を選べて、プレビューでは本当に押せる）: 作業場でサイトを開いている間の、道具2段の中身と つなぎ先の板
//  使う所: 塊/作業場_中.js が window.サイトの手(手) を1回呼ぶ。返す物 = { 塗り(), 受けた(d), 閉じた() }（手 の形は 作業場_中 の側に書いてある）
//  ・文を替えるのは 手.替える の1つだけ。ここの「文の係」（window.サイトの手.文）は、文を受けて文を返すだけなので node でそのまま試せる（試し/サイトの手の試し.js）
//  ・つなぎ先: a は href に書く。ほかの物（button など）は 札を替えずに data-つなぎ に書き、頁の終わりに小さな動き（data-つなぎの動き）を1つだけ入れる。前からある動き・見た目には触らない。公開した頁でも同じに動く
//  ・まだ公開の道が無い頁へは「<品のid>.html」と書く。作業場の中では 行き先の品() がその品を見つけて開く
(function () {
  var 文 = (function () {
    var 並ばない = /^(script|style|link|meta|br|template|title|base)$/, 中の字 = /^(b|i|em|strong|small|span|mark|u|s|sub|sup|code|time|br|wbr)$/;
    function 逃(s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
    function 属(芯, h, x, 名) { var a = x.属.filter(function (y) { return y.名 === 名; })[0]; return a ? a.値始 >= 0 ? 芯.字に(h.slice(a.値始, a.値終)) : '' : null; }
    function 属を(h, x, 変) { // 始まりの札だけを書きかえる。null = 外す
      var 札 = h.slice(x.始, x.開終), 残 = [], 足 = ''; x.属.forEach(function (a) { if (a.名 in 変) 残.push(a); });
      残.sort(function (a, b) { return b.始 - a.始; }).forEach(function (a) { var s = a.始 - x.始; while (/\s/.test(札.charAt(s - 1))) s--; 札 = 札.slice(0, s) + 札.slice(a.終 - x.始); });
      Object.keys(変).forEach(function (k) { if (変[k] != null) 足 += ' ' + k + '="' + 逃(変[k]) + '"'; }); var 所 = 1 + x.名.length; return h.slice(0, x.始) + 札.slice(0, 所) + 足 + 札.slice(所) + h.slice(x.開終);
    }
    function 子(R, 親) { var 出 = []; R.要.forEach(function (x, i) { if (x.親 === 親 && !並ばない.test(x.名)) 出.push(i); }); return 出; }

    // 順番: 同じ囲みの兄弟の中で i を「前」の手前へ（末 = いちばん後ろ）。間の空き・改行・動きの札は その場に残す
    function 順を替える(芯, h, R, i, 前, 末) {
      if (!R.要[i]) return null; var 列 = 子(R, R.要[i].親), 元 = 列.indexOf(i), 残 = 列.filter(function (k) { return k !== i; }), 所 = 末 ? 残.length : 残.indexOf(前); if (元 < 0 || 所 < 0 || 所 === 元) return null;
      var 新 = 残.slice(); 新.splice(所, 0, i); var 出 = h.slice(0, R.要[列[0]].始), 始 = 0;
      新.forEach(function (k, z) { if (k === i) 始 = 出.length; 出 += h.slice(R.要[k].始, R.要[k].終); 出 += z < 列.length - 1 ? h.slice(R.要[列[z]].終, R.要[列[z + 1]].始) : h.slice(R.要[列[z]].終); });
      return { 文: 出, 選番: 芯.始まりで(芯.読む(出), 始) };
    }

    // 見出し ⇔ 文: 札の名だけを替える。クラス・見た目・id はそのまま
    function 見出しの的(R, i) { while (i >= 0 && R.要[i] && 中の字.test(R.要[i].名)) i = R.要[i].親; var x = R.要[i]; if (!x) return -1; if (/^(h[1-6]|p)$/.test(x.名)) return i; if (x.名 !== 'div' || R.要.some(function (y) { return y.始 > x.始 && y.始 < x.終 && !中の字.test(y.名) && y.名 !== 'a'; })) return -1; return i; }
    function 見出しか(R, i) { var k = 見出しの的(R, i); return k >= 0 && /^h/.test(R.要[k].名); }
    function 見出しに(芯, h, R, i) {
      var k = 見出しの的(R, i); if (k < 0) return null; var x = R.要[k], 名 = /^h/.test(x.名) ? 'p' : 'h2', 尾 = h.slice(x.内終, x.終); if (名 === 'h2' && x.名 === 'p' && /^h[1-6]$/.test((R.要[x.親] || {}).名)) return null;
      return { 文: h.slice(0, x.始) + '<' + 名 + h.slice(x.始 + 1 + x.名.length, x.内終) + '</' + 名 + '>' + (/^<\//.test(尾) ? '' : 尾) + h.slice(x.終), 選番: k };
    }

    // 足す: 選んだ物のすぐ下（文や一覧の中には入れない）。選んでいなければ 終わりの帯の手前
    function 置く所(R, i) { var 外せ = /^(p|h[1-6]|a|button|label|summary|li|dt|dd|figure|picture|tr|td|th|tbody|thead|table|ul|ol|dl|select)$/; while (R.要[i].親 >= 0 && (中の字.test(R.要[i].名) || /^(a|button|label|summary)$/.test(R.要[i].名) || 外せ.test(R.要[R.要[i].親].名))) i = R.要[i].親; return i; }
    function 似た(芯, h, R, 合う) { for (var i = R.要.length - 1; i >= 0; i--) if (合う(R.要[i], i)) { var c = 属(芯, h, R.要[i], 'class'), s = 属(芯, h, R.要[i], 'style'); return (c ? ' class="' + 逃(c) + '"' : '') + (s ? ' style="' + 逃(s) + '"' : ''); } return null; }
    function 足す(芯, h, R, i, 種) {
      var 所, 親 = -1; if (i >= 0 && R.要[i] && !/^(html|body)$/.test(R.要[i].名)) { var k = 置く所(R, i); 所 = R.要[k].終; 親 = R.要[k].親; } else {
        var 根 = R.要.map(function (x) { return x.名; }).indexOf('main'); if (根 < 0) 根 = R.要.map(function (x) { return x.名; }).indexOf('body'); var 列 = 子(R, 根).filter(function (k) { return !/^(footer|nav)$/.test(R.要[k].名); }), 尾 = 列[列.length - 1];
        if (尾 == null) { 所 = 根 >= 0 ? R.要[根].内終 : h.length; 親 = 根; } else if (/^(section|article|div)$/.test(R.要[尾].名) && 子(R, 尾).length) { 所 = R.要[尾].内終; 親 = 尾; } else { 所 = R.要[尾].終; 親 = 根; } }
      var 前 = '\n', 後 = '', 字; function 同じ札(名) { return 似た(芯, h, R, function (x) { return x.名 === 名 && x.親 === 親; }) || ''; }
      if (種 === '見出し') 字 = '<h2' + 同じ札('h2') + '>見出し</h2>'; else if (種 === 'ボタン') {
        var 形 = 似た(芯, h, R, function (x) { return x.名 === 'a' && /(^|[\s_-])(btn|button|botan|cta)([\s_-]|$)/i.test(属(芯, h, x, 'class') || ''); }); if (!形) 形 = ' style="display:inline-block;padding:12px 28px;border-radius:999px;background:#333;color:#fff;text-decoration:none;font-weight:700"';
        前 += '<p style="text-align:center">'; 字 = '<a href="#_"' + 形 + '>ボタン</a>'; 後 = '</p>'; } else 字 = '<p' + 同じ札('p') + '>ここに文</p>';
      if (所 && h.charAt(所 - 1) === '\n') 前 = 前.slice(1); var 出 = h.slice(0, 所) + 前 + 字 + 後 + (/^\s*\n/.test(h.slice(所, 所 + 40)) ? '' : '\n') + h.slice(所); return { 文: 出, 選番: 芯.始まりで(芯.読む(出), 所 + 前.length) };
    }

    // つなぐ: 行 = 頁の行き先（../x.html・#id・https://…）か null（つながない）
    var 動き = '<script data-つなぎの動き>(function(){function g(e,k){var b=e.target.closest&&e.target.closest("[data-つなぎ]");if(!b||e.defaultPrevented||(k&&/^(BUTTON|INPUT|A)$/.test(b.tagName)))return;e.preventDefault();var u=b.getAttribute("data-つなぎ"),a=document.createElement("a");a.href=u;if(/^https?:/.test(u)){a.target="_blank";a.rel="noopener"}a.hidden=true;document.body.appendChild(a);a.click();a.remove()}document.addEventListener("click",function(e){g(e)});document.addEventListener("keydown",function(e){if(e.key==="Enter")g(e,1)})})()</script>';
    function つなぐ的(R, i) { for (var k = i; k >= 0 && R.要[k]; k = R.要[k].親) if (/^(a|button)$/.test(R.要[k].名)) return k; while (i >= 0 && R.要[i] && 中の字.test(R.要[i].名)) i = R.要[i].親; return R.要[i] && !/^(html|body)$/.test(R.要[i].名) ? i : -1; }
    function 今の先(芯, h, R, i) { var k = つなぐ的(R, i); if (k < 0) return ''; var u = 属(芯, h, R.要[k], R.要[k].名 === 'a' ? 'href' : 'data-つなぎ') || ''; return u === '#_' || u === '#' ? '' : u; }
    function つなぐ(芯, h, R, i, 行) {
      var k = つなぐ的(R, i); if (k < 0) return null; var x = R.要[k], 出, 外 = /^https?:/.test(行 || '');
      if (x.名 === 'a') { 出 = 属を(h, x, 外 ? { href: 行, target: '_blank', rel: 'noopener' } : { href: 行 || '#_', target: null }); return { 文: 出, 選番: k }; }
      var 前 = 属(芯, h, x, 'data-つなぎ') != null, 変 = { 'data-つなぎ': 行 || null }; if (!行 && !前) return null;
      if (x.名 !== 'button') { if (行 && !前) { if (属(芯, h, x, 'role') == null) 変.role = 'link'; if (属(芯, h, x, 'tabindex') == null) 変.tabindex = '0'; } if (!行 && 属(芯, h, x, 'role') === 'link') { 変.role = null; 変.tabindex = null; } }
      出 = 属を(h, x, 変); if (行 && 出.indexOf('data-つなぎの動き') < 0) { var p = 出.toLowerCase().lastIndexOf('</body>'); 出 = p < 0 ? 出 + '\n' + 動き + '\n' : 出.slice(0, p) + 動き + '\n' + 出.slice(p); } return { 文: 出, 選番: k };
    }
    function 外の先(t) { t = String(t || '').trim(); if (/^(mailto:|tel:)[^\s]+$/i.test(t)) return t; if (/^https?:\/\//i.test(t)) return /^https?:\/\/[^\s\/]+\.[^\s]+$/i.test(t) ? t : ''; if (/^[^\s@:\/]+@[^\s@]+\.[a-z]+$/i.test(t)) return 'mailto:' + t; return /^[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}([\/?#:][^\s]*)?$/i.test(t) ? 'https://' + t : ''; }

    // 頁の中の項目: 見出しごとに1つ。id が無ければ つなぐ時に付ける
    function 項目々(芯, h, R) { var 出 = []; R.要.forEach(function (x, i) { if (!/^h[1-6]$/.test(x.名)) return; var 字 = 芯.詰(芯.字々(h, R, i).map(function (t) { return t.字; }).join('')); if (!字) return; var k = i, id = 属(芯, h, x, 'id'); if (!id) for (var p = x.親; p >= 0; p = R.要[p].親) if (/^(section|article|header|footer)$/.test(R.要[p].名)) { var a = 属(芯, h, R.要[p], 'id'); if (a && !出.some(function (y) { return y.id === a; })) { id = a; k = p; } break; } 出.push({ 番: k, id: id || '', 字: 字 }); }); return 出.slice(0, 40); }
    function 項目へつなぐ(芯, h, R, i, 番) {
      var x = R.要[番], 的 = つなぐ的(R, i); if (!x || 的 < 0) return null; var id = 属(芯, h, x, 'id'); if (!id) { var n = 1; while (new RegExp('id\\s*=\\s*["\']?tokoro' + n + '\\b').test(h)) n++; id = 'tokoro' + n; h = 属を(h, x, { id: id }); R = 芯.読む(h); } return つなぐ(芯, h, R, i, '#' + id);
    }

    // 頁から頁へ: どちらにも公開の道があれば その間の道、無ければ <id>.html
    function 道(品) { return 品 && 品.公開 && 品.公開.道 || ''; }
    function 頁の先(元, 先) { var a = 道(元), b = 道(先); if (!a || !b) return encodeURIComponent(先.id) + '.html'; a = a.split('/').slice(0, -1); b = b.split('/'); while (a.length && b.length > 1 && a[0] === b[0]) { a.shift(); b.shift(); } return a.map(function () { return '../'; }).join('') + b.join('/'); }
    function 行き先の品(u, 元, 品々) { // 作業場の中で開く品。無ければ null
      u = String(u || '').replace(/[?#].*$/, ''); if (!u || /^[a-z][a-z0-9+.-]*:|^\/\//i.test(u)) return null; var m = /^([^\/]+)\.html$/.exec(u), id = ''; try { id = m ? decodeURIComponent(m[1]) : ''; } catch (e) { }
      var 段 = 道(元).split('/').slice(0, -1); u.split('/').forEach(function (s) { if (s === '..') 段.pop(); else if (s && s !== '.') 段.push(s); }); if (/\/$/.test(u) || /(^|\/)\.\.?$/.test(u)) 段.push('index.html'); var 全 = 段.join('/');
      return 道(元) && 品々.filter(function (x) { return 道(x) === 全; })[0] || id && 品々.filter(function (x) { return x.id === id; })[0] || null;
    }

    // 字の形: 選んだ所の style に書き、その書体の置き場の札を 頭に1つだけ足す（前からある札には触らない）
    function 書体に(芯, h, R, 番々, 列, 頁係) {
      番々.slice().sort(function (a, b) { return b - a; }).forEach(function (i) { if (R.要[i]) h = 芯.見た目を替える(h, R.要[i], { 'font-family': 列 }); }); return 書体の札を(h, 頁係);
    }
    function 書体の札を(h, 頁係) {
      var 使 = 頁係.使う書体((h.match(/\sstyle\s*=\s*"[^"]*"/g) || []).join('\n').replace(/&quot;/g, "'")), u = 使.length ? 頁係.書体の口(使).replace(/&/g, '&amp;') : '', 札 = u ? '<link rel="stylesheet" data-字の形 href="' + u + '">' : '', 型 = /<link rel="stylesheet" data-字の形[^>]*>\n?/;
      if (型.test(h)) return h.replace(型, function () { return 札 ? 札 + '\n' : ''; }); if (!札) return h; var p = h.search(/<\/head>/i); return p < 0 ? 札 + '\n' + h : h.slice(0, p) + 札 + '\n' + h.slice(p);
    }

    // 紙の柄: 頁の地に敷く。頭に見た目の札を1つ足すだけで、元の見た目には触らない（外すと 1字もちがわず元どおり）。番々 = この柄の上で読めなくなる字の要（読めない字() が測る）
    function 柄は(h) { var m = /<style data-gara="([^"]*)">/.exec(h); return m ? m[1] : ''; }
    function 柄を外す(h) { return h.replace(/<style data-gara="[^"]*">[\s\S]*?<\/style>/g, '').replace(/ data-gara-iro="1"/g, ''); }
    function 柄を(芯, 柄係, h, 名, 番々) {
      h = 柄を外す(h); var g = 名 && 柄係.引く(名); if (!g) return h; var 決 = 柄係.柄の決(g), 色 = 柄係.字の色(g), R = 芯.読む(h);
      (番々 || []).slice().sort(function (a, b) { return b - a; }).forEach(function (i) { if (R.要[i]) h = 属を(h, R.要[i], { 'data-gara-iro': '1' }); });
      var 札 = '<style data-gara="' + 名 + '">body{' + Object.keys(決).map(function (k) { return k + ':' + 決[k] + '!important'; }).join(';') + '}body:not(#_){color:' + 色 + '}[data-gara-iro]:not(#_):not(#_){color:' + 色 + '}</style>';
      var p = h.search(/<\/head>/i); if (p < 0) { var m = /<body[^>]*>/i.exec(h); p = m ? m.index + m[0].length : 0; if (!m && (m = /^\s*<!doctype[^>]*>/i.exec(h))) p = m[0].length; } return h.slice(0, p) + 札 + h.slice(p);
    }
    return { 柄は: 柄は, 柄を外す: 柄を外す, 柄を: 柄を, 属: 属, 属を: 属を, 順を替える: 順を替える, 見出しか: 見出しか, 見出しの的: 見出しの的, 見出しに: 見出しに, 足す: 足す, つなぐ: つなぐ, つなぐ的: つなぐ的, 今の先: 今の先, 外の先: 外の先, 項目々: 項目々, 項目へつなぐ: 項目へつなぐ, 頁の先: 頁の先, 行き先の品: 行き先の品, 書体に: 書体に };
  })();

  function サイトの手(手) {
    var 芯 = 手.芯, 面 = '', 前の所 = '', 板の所 = -1, 覚えた = null;
    function 今() { return 手.今(); }
    function 替(作, 訳, o) { return 手.替える(作, 訳, o || {}); }
    function 面へ(k) { 面 = k; 手.描き直す(); }
    function 口へ(名) { return typeof 手[名] === 'function'; }

    // ---- 見た目（1つ・いくつも・同じ形ぜんぶ の どれへ書くかは 作業場_中 の 形を が決める）
    function 幅に(n) { 手.形を(function () { return { width: Math.max(5, Math.min(100, Math.round(n))) + '%', 'max-width': '100%', height: 'auto' }; }, '絵の大きさ', '見/幅'); }
    function まるく() { 手.形を(function (自) { return 自['border-radius'] === '50%' ? { 'aspect-ratio': null, 'object-fit': null, 'border-radius': null } : { 'aspect-ratio': '1 / 1', 'object-fit': 'cover', 'border-radius': '50%', height: 'auto' }; }, 'まるく切りぬき', ''); }
    function 寄せる(l, r) { 手.形を(function () { return { display: 'block', 'margin-left': l, 'margin-right': r }; }, '寄せ方', '見/寄'); }
    function 字の形に(書体) {
      var s = 今().選, 番 = 今().番; if (!s) return; var 列 = 書体 ? window.紙の頁.書体の列(書体) : null, 番々 = s.多 ? s.多.map(function (x) { return x.sg; }).filter(function (i) { return i >= 0; }) : s.生 || 番 < 0 ? [] : [番];
      if (!番々.length) { 手.知('ここは動く所だから、下の欄で頼んでね'); return; } 替(function (P, R) { return { 文: 文.書体に(芯, P.文, R, 番々, 列, window.紙の頁), 選番: s.多 ? undefined : 番 }; }, '字の形', { まとめる: '見/書体' + 番々.join() });
    }

    // ---- つなぎ先の板
    function つなぎを描く() {
      var t = 今(), i = t.番; if (i < 0 || !t.R) { 手.板.閉じる(); return; } var u = 文.今の先(芯, t.P.文, t.R, i), 中 = 文.項目々(芯, t.P.文, t.R), 品々 = 手.品々().filter(function (x) { return x !== t.品 && x.本 && !/^(項目だけ|漫画)$/.test(x.種 || ''); }), 先 = u.charAt(0) === '#' ? null : 文.行き先の品(u, t.品, 品々.concat([t.品])), 外 = !!u && !先 && u.charAt(0) !== '#';
      function へ(行, 名) { 替(function (P, R) { return 文.つなぐ(芯, P.文, R, 今().番, 行); }, 名); 手.板.閉じる(); }
      手.板.開く({ 鍵: 'つなぎ先', 題: '押したら、どこへ？', 列: 1, 閉じた: function () { 板の所 = -1; setTimeout(手.描き直す, 0); }, 品: 品々.map(function (x) { return { 絵: '🌐', 字: x.名, 印: 先 === x, 押す: function () { へ(文.頁の先(t.品, x), '「' + x.名 + '」へつないだ'); } }; })
        .concat([{ 絵: '＋', 字: '新しい頁を作ってつなぐ', 押す: 新しい頁 }], 中.map(function (x) { return { 絵: '↓', 字: x.字.slice(0, 40), 小: 'この頁の中', 印: !!x.id && u === '#' + x.id, 押す: function () { 替(function (P, R) { return 文.項目へつなぐ(芯, P.文, R, 今().番, x.番); }, '頁の中へつないだ'); 手.板.閉じる(); } }; }),
          [{ 絵: '🔗', 字: '外のアドレスを入れる', 小: 外 ? u : '', 印: 外, 押す: function () { 外を描く(外 ? u : ''); } }, { 絵: '✕', 字: 'つながない', 印: !u, 押す: function () { if (u) へ(null, 'つなぐのをやめた'); else 手.板.閉じる(); } }]) }); 板の所 = i;
    }
    function 外を描く(u) {
      手.板.開く({ 鍵: '外の先', 題: '外のアドレス', 閉じた: function () { 板の所 = -1; setTimeout(手.描き直す, 0); }, 中: function (箱) {
        var 列 = 手.要('div', '', 箱); 列.style.cssText = 'display:flex;gap:8px;align-items:center;padding:4px 0'; var e = 手.要('input', '', 列); e.type = 'url'; e.inputMode = 'url'; e.placeholder = 'https://…'; e.value = u; e.setAttribute('aria-label', '外のアドレス'); e.style.cssText = 'flex:1 1 0;min-width:0;height:44px;box-sizing:border-box;padding:0 10px;font-size:16px;border:1px solid var(--枠);border-radius:var(--角);background:var(--面);color:var(--文字)';
        var b = 手.要('button', 'st-ボ', 列, 'つなぐ'); b.type = 'button'; function 決() { var v = 文.外の先(e.value); if (!v) { 手.知('アドレスの形がちがうみたい。https:// から入れてね'); e.focus(); return; } 替(function (P, R) { return 文.つなぐ(芯, P.文, R, 今().番, v); }, '外へつないだ'); 手.板.閉じる(); }
        b.onclick = 決; e.addEventListener('keydown', function (k) { if (k.key === 'Enter' && !k.isComposing) { k.preventDefault(); 決(); } }); setTimeout(function () { e.focus(); }, 0); } }); 板の所 = 今().番;
    }
    function 新しい頁() {
      if (!口へ('頁を足す')) { 手.知('新しい頁は まだここから作れないよ'); return; } var t = 今(), 元 = t.品, 始 = t.R.要[t.番].始, 前文 = t.P.文, 名 = String(t.選 && t.選.字 || '').slice(0, 20) || '新しい頁'; 手.板.閉じる(); 手.札('新しい頁を作っているよ…');
      return Promise.resolve(手.頁を足す(名)).then(function (品) { if (!品) return; if (今().品 !== 元) { 手.知('新しい頁はできたよ。つなぐのは、前の頁で 🔗 から選んでね'); return; }
        return 替(function (P, R) { var i = P.文 === 前文 ? 芯.始まりで(R, 始) : 今().番; return i < 0 ? null : 文.つなぐ(芯, P.文, R, i, 文.頁の先(元, 品)); }, '「' + 品.名 + '」へつないだ'); }).catch(function () { 手.知('新しい頁を作れなかったよ。もう一度 試してね'); });
    }

    // ---- 紙の柄
    // 柄を敷いた頁を 見えない所で開いて（動きの札は走らせない）、地がそのまま見えている字のうち 読めない物の番を返す。見 = 地の見えている割合
    function 読めない字(h, 名) {
      var 柄係 = window.紙の柄, g = 柄係.引く(名), 元 = 文.柄を外す(h), R = 芯.読む(元), f = document.createElement('iframe'), 敷 = 文.柄を(芯, 柄係, 芯.印付き(元, R), 名); f.setAttribute('sandbox', 'allow-same-origin'); f.setAttribute('aria-hidden', 'true'); f.tabIndex = -1; f.style.cssText = 'position:fixed;left:-9999px;top:0;width:390px;height:800px;border:0;visibility:hidden';
      return new Promise(function (済) {
        var 終 = false; function 数(c) { var m = String(c).match(/[\d.]+/g); return m ? m.map(Number) : [0, 0, 0, 0]; } function 透(c) { var a = 数(c); return a.length > 3 && a[3] < .5; }
        function 測る() {
          if (終) return; 終 = true; var 出 = { 番々: [], 見: 1 }; try {
            var d = f.contentDocument, w = f.contentWindow, 地 = 数(g.色.replace(/^#(..)(..)(..)$/, function (_, a, b, c) { return [a, b, c].map(function (x) { return parseInt(x, 16); }).join(); })), 塗 = new Map();
            var 塗りの中 = function (e) { if (!e || e === d.body || e === d.documentElement) return false; if (塗.has(e)) return 塗.get(e); var s = w.getComputedStyle(e), v = !透(s.backgroundColor) || s.backgroundImage !== 'none' || 塗りの中(e.parentElement); 塗.set(e, v); return v; };
            var 全 = 0, 地の = 0; d.body.querySelectorAll('*').forEach(function (e) { var 字 = [].some.call(e.childNodes, function (n) { return n.nodeType === 3 && n.data.trim(); }); if (!字 || /^(SCRIPT|STYLE|TEMPLATE|NOSCRIPT)$/.test(e.tagName)) return; 全++; if (塗りの中(e)) return; 地の++; var i = +e.getAttribute('data-sg'), s = w.getComputedStyle(e); if (!e.hasAttribute('data-sg') || e.style.color || s.webkitTextFillColor !== s.color) return; if (柄係.差(数(s.color).slice(0, 3), 地) < 3) 出.番々.push(i); });
            出.見 = 全 ? 地の / 全 : 1; } catch (e) { } f.remove(); 済(出);
        }
        f.onload = 測る; setTimeout(測る, 4000); f.srcdoc = 敷; document.body.appendChild(f);
      });
    }
    var 柄の番 = 0;
    function 柄に(名) {
      var 元 = 今().P.文, 品 = 今().品, 番 = ++柄の番; function 入れる(番々) { return 替(function (P) { var 出 = 文.柄を(芯, window.紙の柄, P.文, 名, P.文 === 元 ? 番々 : []); return 出 === P.文 ? null : { 文: 出, 選番: -1 }; }, 名 ? '紙の柄を「' + 名 + '」に' : '紙の柄をやめた', { まとめる: '紙の柄' }); }
      return Promise.resolve(名 ? 読めない字(元, 名) : { 番々: [], 見: 1 }).then(function (r) { if (番 !== 柄の番 || 今().品 !== 品) return; return Promise.resolve(入れる(r.番々)).then(function () { 手.知(!名 ? '元の地に戻したよ' : '「' + 名 + '」にしたよ' + (r.見 < .2 ? '。色の付いた囲みの所は、そのままだよ' : '')); if (手.板.開か() === '紙の柄') 柄の板(); }); });
    }
    function 柄の板() { var 名 = 文.柄は(今().P.文); 手.板.開く({ 鍵: '紙の柄', 題: '紙の柄', 列: 4, 消す: 名 && { 題: '柄をやめて、元の地に戻す', 押す: function () { 柄に(''); } }, 品: window.紙の柄.品々(手.要, 名, 柄に) }); }

    // ---- 上の段
    function 戻る口() { return { 字: '‹', 題: '戻る', 押す: function () { 面へ(''); } }; }
    function 足す品() { return [['文', '文'], ['見出し', '見出し'], ['絵', '絵'], ['ボタン', 'ボタン']].map(function (x) { return { 字: '＋ ' + x[0], 題: x[0] + 'を足す', 押す: function (b) { 面 = ''; if (x[1] === '絵') { 手.絵を足す(b); return; } 替(function (P, R) { return 文.足す(芯, P.文, R, 今().番, x[1]); }, x[0] + 'を足した'); } }; }); }
    function 仕上がり() { return 口へ('仕上げか') && 手.仕上げか() != null && { 絵: 手.仕上げか() ? '✓' : '☐', 字: '仕上がり', 題: 'この項目が仕上がった', 印: !!手.仕上げか(), 押す: function () { 手.仕上げる(); } }; }
    function ほか() { return { 絵: '⋯', 字: 'ほか', 押す: function (b) { 手.ほか(b); } }; }
    function 前の案() { var x = 口へ('前の案') && 手.前の案(); return x && (x.押す ? x : { 絵: '🕘', 字: '前の案', 押す: function () { 手.開く(x); } }); }
    function 太いか(s) { return +(s.形 || {}).太 >= 700; }
    function 塗り() {
      var t = 今(), s = t.選, 番 = t.番, 所 = s ? [番, s.名, s.多 ? s.多.length : 1, s.揃 ? 1 : 0].join('/') : ''; if (所 !== 前の所) { 前の所 = 所; if (!覚えた) 面 = ''; } 覚えた = null;
      if (手.板 && 手.板.開か() === 'つなぎ先' && 板の所 !== 番) { if (番 < 0) 手.板.閉じる(); else つなぎを描く(); }
      if (手.板 && 手.板.開か() === '外の先' && 板の所 !== 番) 手.板.閉じる();
      if (s && 手.板 && 手.板.開か() === '紙の柄') 手.板.閉じる();
      if (!s) return { 並び: 足す品().concat([{ 絵: '▶', 字: 'プレビュー', 題: '本当に押して見る', 押す: function () { 手.覗く(); } }, { 絵: '▦', 字: '紙の柄', 題: '頁の地の柄を選ぶ', 押す: 柄の板 }, 仕上がり(), ほか()]).filter(Boolean), 名: '', 案内: '', 面: '' };
      var 替え可 = 番 >= 0 && !s.生 || !!(s.多 && s.多.some(function (x) { return x.sg >= 0; })) || !!(s.群 && s.群.選び), 絵か = s.名 === 'img' && !s.多 && !s.生 && 番 >= 0, 一つ = !s.多 && !s.生 && 番 >= 0, 塊可 = 一つ || !!(s.多 && s.多.some(function (x) { return x.sg >= 0; })), 並び;
      function 向き(字, 題, 印, 押す) { return { 字: 字, 題: 題, 印: 印, 押す: 押す }; } function 続(字, 題, f) { return { 字: 字, 題: 題, 押す: f }; }
      if (面 === 'そろえ') { var 揃 = (s.形 || {}).揃 || ''; if (揃 === 'start' || 揃 === '-webkit-auto') 揃 = 'left'; if (揃 === 'end') 揃 = 'right';
        並び = [戻る口()].concat([['left', '左', '0px', 'auto'], ['center', '中央', 'auto', 'auto'], ['right', '右', 'auto', '0px']].map(function (x) { return 向き(x[1], x[1] + 'にそろえる', 絵か ? undefined : 揃 === x[0], function () { if (絵か) 寄せる(x[2], x[3]); else 手.見た目を('text-align', x[0], 'そろえ'); }); })); }
      else if (面 === '字の形' && window.紙の頁) { var 自 = 番 >= 0 && t.R.要[番] ? 芯.自分の決め(t.P.文, t.R.要[番])['font-family'] || '' : ''; 並び = [戻る口(), 向き('元の形', '元の字の形', !自, function () { 字の形に(null); })].concat(window.紙の頁.書体々.map(function (x) { return 向き(x.名, x.名, 自.indexOf(x.書体) >= 0, function () { 字の形に(x.書体); }); })); }
      else if (面 === '余白') 並び = [戻る口(), 続('上をあける', '上の間を広く', function () { 手.間を(8); }), 続('上をつめる', '上の間を狭く', function () { 手.間を(-8); }), 続('中を広く', '枠の中の余白を広く', function () { 手.中の間を(4); }), 続('中を狭く', '枠の中の余白を狭く', function () { 手.中の間を(-4); }), 続('角を丸く', '角を丸く', function () { 手.丸を(4); }), 続('角ばらせる', '角の丸みを減らす', function () { 手.丸を(-4); })];
      else if (面 === '動かす') 並び = [戻る口(), 一つ && 続('⬆ 上へ', '1つ上へ', function () { 手.塊を('上へ'); }), 一つ && 続('⬇ 下へ', '1つ下へ', function () { 手.塊を('下へ'); }), 続('⧉ 複製', 'もう1つ同じ物を', function () { 手.塊を('複製'); }), 続('🗑 消す', '消す（↩ で戻せる）', function () { 手.塊を('消す'); })];
      else if (面 === '足す') 並び = [戻る口()].concat(足す品());
      else {
        if (面 !== '色' && 面 !== '地') 面 = ''; function 開く(k, 絵, 字, 題) { return { 絵: 絵, 字: 字, 題: 題 || 字, 押す: function () { 面へ(k); } }; } function 色(k, 絵, 字) { return { 絵: 絵, 字: 字, 印: 面 === k ? true : undefined, 押す: function () { 面 = k; 覚えた = k; 手.色の段(k); } }; }
        var 先 = 一つ ? 文.今の先(芯, t.P.文, t.R, 番) : '', つ = 一つ && 文.つなぐ的(t.R, 番) >= 0 && { 絵: '🔗', 字: 'つなぐ', 題: '押したら どこへ行くかを選ぶ', 印: !!先 || !!手.板 && 手.板.開か() === 'つなぎ先', 押す: function () { if (手.板.開か() === 'つなぎ先') 手.板.閉じる(); else { つなぎを描く(); 手.描き直す(); } } }, ボタンか = /^(a|button)$/.test(s.名);
        並び = 絵か ? [{ 絵: '🖼', 字: '入れかえる', 主: true, 押す: function (b) { if (口へ('絵を選ぶ')) 手.絵を選ぶ(番, false, true); else 手.絵を足す(b); } }, 開く('そろえ', '', 'そろえ', '左・中央・右に寄せる'), { 字: 'まるく', 題: 'まるく切りぬく', 押す: まるく }, つ, 開く('余白', '', '余白・角')]
          : [t.欄書 ? { 絵: '✓', 字: '書き終える', 題: '字を直すのを終える', 主: true, 押す: function () { 手.送る({ 書き終える: true }); } } : !s.多 && (s.書型 || s.字 && 替え可) && { 絵: '✏', 字: '字を直す', 主: true, 押す: function () { 手.直に書く(); } }, t.欄書 && { 絵: '✕', 字: 'やめる', 題: '書くのをやめて、元に戻す', 押す: function () { if (口へ('書くのをやめる')) 手.書くのをやめる(); else 手.送る({ 書き終える: 'やめる' }); } }, ボタンか && つ]
            .concat(替え可 ? [!t.欄書 && 一つ && 文.見出しの的(t.R, 番) >= 0 && { 字: '見出し', 題: '見出しにする・文にもどす', 印: 文.見出しか(t.R, 番), 押す: function () { 替(function (P, R) { return 文.見出しに(芯, P.文, R, 今().番); }, '見出し'); } }, { 字: '太字', 印: 太いか(s), 押す: function () { 手.見た目を('font-weight', 太いか(s) ? '400' : '700', '字の太さ'); } }, 塊可 && window.紙の頁 && 開く('字の形', '', '字の形'), 開く('そろえ', '', 'そろえ', '左・中央・右'), 色('色', '🎨', '字の色'), 色('地', '▩', '下の色'), !ボタンか && つ, 開く('余白', '', '余白・角')] : []);
        if (!t.欄書) 並び = 並び.concat([塊可 && 開く('動かす', '', '動かす', '上へ・下へ・複製・消す'), 塊可 && 一つ && 開く('足す', '', '＋足す', 'この下に 文・見出し・絵・ボタンを足す'), s.群 && s.群.数 > 1 && (!s.多 || s.揃) && { 絵: '⧈', 字: '同じ形 ' + s.群.数 + 'こ', 題: '同じ形を全部選ぶ', 印: !!s.揃, 押す: function () { 手.送る({ 同じ形: true }); } }, s.多 && !s.揃 && 口へ('最初にそろえる') && { 絵: '📏', 字: '1つ目にそろえる', 題: '最初の1つにそろえる', 押す: function () { 手.最初にそろえる(); } }, !s.多 && s.上へ && { 絵: '⤢', 字: 'まわりごと', 題: 'ひとつ外側の囲みを選ぶ', 押す: function () { 手.送る({ 親へ: true }); } }, 前の案(), 仕上がり(), ほか()]);
      }
      var 名 = s.多 || s.まとめ ? '☑ ' + (s.多 ? s.多.length : 1) + 'こ' : s.字 ? '「' + (s.字.length > 14 ? s.字.slice(0, 14) + '…' : s.字) + '」' : { img: '絵', svg: '絵', section: '区切り', button: 'ボタン', a: 'ボタン', iframe: 'お試し' }[s.名] || '囲み', 字可 = 替え可 && s.名 !== 'svg' && s.名 !== 'iframe';
      return { 並び: 並び.filter(Boolean), 名: 名, 面: 面, 案内: 替え可 ? '' : '動く所だから、下の欄で頼んでね',
        小: 絵か ? { 題: '絵を小さく', 押す: function () { 幅に((s.幅 || 100) - 10); } } : 字可 ? { 題: '字を小さく', 押す: function () { 手.倍に('font-size', 1 / 1.1, '字の大きさ'); } } : null, 大: 絵か ? { 題: '絵を大きく', 押す: function () { 幅に((s.幅 || 100) + 10); } } : 字可 ? { 題: '字を大きく', 押す: function () { 手.倍に('font-size', 1.1, '字の大きさ'); } } : null,
        消す: 塊可 ? { 題: '消す（↩ で戻せる）', 押す: function () { 手.塊を('消す'); } } : null };
    }
    function 受けた(d) {
      if (!d || !d.順替え) return false; var z = d.順替え; 替(function (P, R) { return 文.順を替える(芯, P.文, R, z.sg, z.前, !!z.末); }, '順番を替えた'); return true;
    }
    function 閉じた() { 面 = ''; 前の所 = ''; if (手.板 && /^(つなぎ先|外の先|紙の柄)$/.test(手.板.開か())) 手.板.閉じる(); }
    return { 塗り: 塗り, 受けた: 受けた, 閉じた: 閉じた };
  }
  サイトの手.文 = 文; サイトの手.行き先の品 = 文.行き先の品;
  if (typeof module === 'object' && module.exports) module.exports = サイトの手; else window.サイトの手 = サイトの手;
})();
