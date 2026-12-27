// ⚠ 機械が写した物。ここを直さない。本物は骨組みの棚の部品「作業場の納め」（版 da613f496f）。直すのも新しくするのも骨組みで: node dasu.js 取りこむ
(function (世) {
var 土台 = { 部品を置く: function (札, 作り) {
  var 借り = {}; (札.借りる || []).forEach(function (n) { Object.defineProperty(借り, n, { get: function () { return typeof module === 'object' && module.exports ? require('./' + n + '.js') : 世[n]; } }); });
  var 道具 = { 借り: 借り }, 物 = 作り(道具);
  if (typeof module === 'object' && module.exports) module.exports = 物; else 世[札.名前] = 物;
} };
// ==== ここから 部品の中身（そのまま） ====
// 作業場の納め（棚）: ページを部品に分けて納品の1枚に組む
//  ・塊 = data-塊="名" data-説明="…" の付いた要素まるごと。中の最後に、その塊だけの style と script を一緒に持つ。元の字は いつも1枚のページのままなので、組み立て忘れや 分けた物とのずれが起きない
//  ・持ち出す: 塊が借りている「この品の決まり」（頭の style）と色も いっしょに包む。置いた先でも同じ形で動く
//  ・置く: 色は 置いた先の品の役（頭の style の「役: 主=--blue …」）に合わせる。名や id がぶつかったら 番号を付ける
//  ・組む: 字体・絵を中に入れて、そのファイルだけで動く1枚にする。style は頭へ集める（開いた時に形がちらつかない）
// 売り物に: 使ってよい（素材なし・うちで書いた物）
土台.部品を置く({ 名前: '作業場の納め', 役: 'ページを部品に分けて納品の1枚に組む', 道具: [], 借りる: ['作業場の芯'] }, function (道具) {
  var 言 = { 取る: function () { return Promise.reject(new Error('外を読む口が無い')); } }; // 作品ごとのちがいは ここへ渡す: 決める({ … })
  function 決める(o) { Object.assign(言, o); }
  var 芯 = 道具.借り.作業場の芯;
  function 値は(h, x, 名) { var a = x.属.filter(function (y) { return y.名 === 名 && y.値始 >= 0; })[0]; return a ? 芯.字に(h.slice(a.値始, a.値終)) : ''; }
  function 選びを割る(s) { var 出 = [], 深 = 0, 今 = ''; for (var i = 0; i < s.length; i++) { var c = s.charAt(i); if (c === '(' || c === '[') 深++; if (c === ')' || c === ']') 深--; if (c === ',' && !深) { 出.push(今.trim()); 今 = ''; } else 今 += c; } if (今.trim()) 出.push(今.trim()); return 出; }
  // 選び方の いちばん後ろの段に「この塊の根か、その中」の条件を足す。:where なので強さは変わらない
  function 囲む選び(s, 名) { var 条 = ':where([data-塊="' + 名 + '"],[data-塊="' + 名 + '"] *)', m = /(::[\w-]+(?:\([^)]*\))?|:(?:before|after))$/.exec(s); return m ? s.slice(0, m.index) + 条 + m[0] : s + 条; }
  function 囲む(css, 名) { return 芯.決まりに割る(css).map(function (r) { if (r.中 == null) return ''; if (/^@(media|supports|container)/.test(r.頭)) { var 中 = 囲む(r.中, 名); return 中 ? r.頭 + '{\n' + 中 + '\n}' : ''; } return /^@/.test(r.頭) ? r.全.trim() : 選びを割る(r.頭).map(function (s) { return 囲む選び(s, 名); }).join(',') + '{' + r.中.trim() + '}'; }).filter(Boolean).join('\n'); }
  function 頭の形(h, R) { var 塊番 = 芯.塊々(h, R).map(function (k) { return k.番; }); return R.要.filter(function (x, i) { return x.名 === 'style' && !塊番.some(function (k) { return 芯.中か(R, i, k); }); }).map(function (x) { return h.slice(x.開終, x.内終); }).join('\n'); }
  function 色々(css) { var 出 = {}; 芯.決まりに割る(css).forEach(function (r) { if (r.中 != null && /(^|,)\s*(:root|html|body)\s*(,|$)/.test(r.頭)) 芯.決めを割る(r.中).forEach(function (y) { if (/^--/.test(y[0])) 出[y[0]] = y[1]; }); }); return 出; }
  function 役々(css) { var m = /役[:：]\s*([^*]+)\*\//.exec(css), 出 = {}; if (m) m[1].split(/[\s、,]+/).forEach(function (t) { var p = t.split('='); if (p.length === 2 && /^--/.test(p[1])) 出[p[0]] = p[1]; }); return 出; }
  function 使う色(t, 全) { var 出 = {}, 待 = (t.match(/var\(\s*(--[\w-]+)/g) || []).map(function (s) { return /--[\w-]+/.exec(s)[0]; }), n; while ((n = 待.pop())) if (!(n in 出) && n in 全) { 出[n] = 全[n]; (全[n].match(/--[\w-]+/g) || []).forEach(function (k) { 待.push(k); }); } return 出; }

  // ---- 持ち出す: 番 = 塊の根。→ {名, 説明, 字, 色, 役, 絵}
  function 持ち出す(h, R, 番) {
    var x = R.要[番], 字 = h.slice(x.始, x.終), 名 = 値は(h, x, 'data-塊'), 頭 = 頭の形(h, R) + '\n' + 芯.外の形(h, R, 番), 語 = 芯.語を集める(h, R, 番, true), 全色 = 色々(頭);
    字.replace(/class(?:Name)?\s*[=:]\s*\\?['"`]([\w \-]+)|classList\.\w+\(\s*['"`]([\w-]+)/g, function (m, a, b) { (a || b).split(/\s+/).forEach(function (c) { if (c) 語['.' + c] = 1; }); return m; }); 字.replace(/<([a-z][a-z0-9]*)[\s>]/g, function (m, t) { 語[t] = 1; return m; }); 字.replace(/(?:el|createElement)\(\s*['"]([a-z0-9]+)['"]/g, function (m, t) { 語[t] = 1; return m; });
    var 借 = 囲む(芯.CSSを抜く(頭.replace(/\/\*[\s\S]*?\*\//g, ''), 語, true), 名), 動 = 芯.決まりに割る(頭).filter(function (r) { var m = /^@keyframes\s+([\w-]+)/.exec(r.頭); return m && 借.indexOf(m[1]) >= 0; }).map(function (r) { return r.全.trim(); }).join('\n'); if (動) 借 += '\n' + 動; var 色 = 使う色(字 + 借, 全色), 役 = 役々(頭), 使役 = {}; Object.keys(役).forEach(function (k) { if (役[k] in 色) 使役[k] = 役[k]; });
    if (借) { var 末 = x.内終 - x.始, 尾 = 字.slice(末), 形 = 字.indexOf('<style>'); 字 = 形 >= 0 && 形 < 末 ? 字.slice(0, 形) + '<style data-借>\n' + 借 + '\n</style>\n' + 字.slice(形) : 字.slice(0, 末) + '\n<style data-借>\n' + 借 + '\n</style>\n' + 尾; }
    return { 名: 名, 説明: 値は(h, x, 'data-説明'), 字: 字, 色: 色, 役: 使役 };
  }
  function 紙に(k, 元) { return '# 塊: ' + k.名 + '\n\n' + (k.説明 || '') + '\n\n```json\n' + JSON.stringify({ 名: k.名, 説明: k.説明, 色: k.色, 役: k.役, 絵棚: k.絵棚 || [], 元: 元 || '' }) + '\n```\n\n`````html\n' + k.字 + '\n`````\n'; }
  function 紙から(文) { var h = 芯.ほどく(文), m = /```json[ \t]*\n([\s\S]*?)\n```/.exec(String(文 || '')); if (!h || !m) return null; try { var k = JSON.parse(m[1]); k.字 = h.中; return k; } catch (e) { return null; } }

  // ---- 置く: 後 = この番の要素のすぐ後ろ（−1 = 本文のいちばん後ろ）。→ {文, 名, 始}
  function 置く(h, R, k, 後) {
    var 字 = k.字, 名 = k.名, 有 = 芯.塊々(h, R).map(function (y) { return y.名; }), 頭 = 頭の形(h, R), 先色 = 色々(頭), 先役 = 役々(頭), 足色 = [];
    if (有.indexOf(名) >= 0) { var n = 2; while (有.indexOf(k.名 + n) >= 0) n++; 名 = k.名 + n; 字 = 字.split('data-塊="' + k.名 + '"').join('data-塊="' + 名 + '"'); }
    var 前id = {}; R.要.forEach(function (x) { var d = 値は(h, x, 'id'); if (d) 前id[d] = 1; }); (字.match(/\sid="([\w-]+)"/g) || []).map(function (s) { return /"([\w-]+)"/.exec(s)[1]; }).filter(function (d) { return 前id[d]; }).forEach(function (d) { var 新 = d, m = 2; while (前id[新] || 字.indexOf('"' + 新 + '"') >= 0) 新 = d + '-' + m++; 字 = 字.replace(new RegExp('(["\'`#])' + d + '(?=["\'`\\s,.:{>\\[)])', 'g'), '$1' + 新); });
    Object.keys(k.色 || {}).forEach(function (c) { var 役 = Object.keys(k.役 || {}).filter(function (y) { return k.役[y] === c; })[0]; if (役 && 先役[役]) { if (先役[役] !== c) 足色.push(c + ':var(' + 先役[役] + ')'); } else if (!(c in 先色)) 足色.push(c + ':' + k.色[c]); });
    if (足色.length) { var r = 芯.読む(字), 根x = r.要[0]; 字 = 字.slice(0, 根x.内終) + '<style data-色>:where([data-塊="' + 名 + '"]){' + 足色.join(';') + '}</style>\n' + 字.slice(根x.内終); }
    if (!k.そのまま && !/^<(section|header|footer)\b/i.test(字)) 字 = '<section data-包み style="max-width:1160px;margin-inline:auto;padding-inline:20px;box-sizing:border-box">\n' + 字 + '\n</section>';
    var 所 = 後 >= 0 ? R.要[後].終 : (R.要.filter(function (x) { return x.名 === 'main'; })[0] || R.要.filter(function (x) { return x.名 === 'body'; })[0] || { 内終: h.length }).内終; return { 文: h.slice(0, 所) + '\n\n' + 字 + '\n' + h.slice(所), 名: 名, 始: 所 + 2 };
  }

  // ---- 組む: 1枚のファイルに。取る(絵の名) → data: の字（無ければ空）、読む(住所) → {字} か {b64, 型}。→ {文, 入れた絵, 無い絵, 字体}
  function 字体を入れる(h, 読む) {
    var 札 = h.match(/<link\b[^>]*fonts\.googleapis\.com\/css2[^>]*>/gi) || []; if (!札.length) return Promise.resolve({ 文: h, 字体: '' });
    var 字々 = {}, 列; (h.replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/data:[\w/+.-]+;base64,[A-Za-z0-9+/=]+/g, ' ')).split('').forEach(function (c) { if (c > ' ') 字々[c] = 1; }); for (var i = 33; i < 127; i++) 字々[String.fromCharCode(i)] = 1; 列 = Object.keys(字々).sort(); var 組 = []; for (var j = 0; j < 列.length; j += 160) 組.push(列.slice(j, j + 160).join(''));
    var 出 = []; return 札.reduce(function (待, l) { var u = (/href="([^"]+)"/.exec(l) || [])[1].replace(/&amp;/g, '&').replace(/&display=\w+/, ''); return 組.reduce(function (待2, t) { return 待2.then(function () { return 読む(u + '&text=' + encodeURIComponent(t)).then(function (r) { var css = r.字, 源 = (css.match(/url\((https:[^)]+)\)/g) || []).map(function (s) { return s.slice(4, -1); }), 域 = t.split('').map(function (c) { return 'U+' + c.codePointAt(0).toString(16); }).join(','); return 源.reduce(function (待3, s) { return 待3.then(function () { return 読む(s, true).then(function (f) { css = css.split(s).join('data:font/woff2;base64,' + f.b64); }); }); }, Promise.resolve()).then(function () { 出.push(css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\}/g, 'unicode-range:' + 域 + ';font-display:swap}').replace(/\s*\n\s*/g, '')); }); }); }); }, 待); }, Promise.resolve()).then(function () {
      h = h.replace(/<link\b[^>]*(fonts\.googleapis\.com|fonts\.gstatic\.com)[^>]*>\s*/gi, ''); var p = h.search(/<style/i); if (p < 0) p = h.search(/<\/head>/i); return { 文: h.slice(0, p) + '<style>\n' + 出.join('\n') + '\n</style>\n' + h.slice(p), 字体: '入れた' };
    }, function () { return { 文: h, 字体: 'だめ' }; });
  }
  // 看板の名（data-屋号 の字）を 題の頭に付ける。名前を書く所は 看板の1か所だけにするため
  function 屋号を題に(h) { var m = /<(\w+)[^>]*\sdata-屋号[^>]*>([\s\S]*?)<\/\1>/.exec(h), 名 = m ? 芯.詰(m[2].replace(/<[^>]*>/g, '')) : ''; return 名 ? h.replace(/<title>([\s\S]*?)<\/title>/i, function (s, t) { return t.indexOf(芯.字に(名)) === 0 || t.indexOf(名) === 0 ? s : '<title>' + 名 + '｜' + t + '</title>'; }) : h; }
  function 組む(h, o) {
    h = 屋号を題に(h);
    var R = 芯.読む(h), 塊 = 芯.塊々(h, R), 形 = [], 切 = []; R.要.forEach(function (x, i) { if (x.名 !== 'style' || !塊.some(function (k) { return 芯.中か(R, i, k.番); })) return; 形.push(h.slice(x.開終, x.内終).trim()); 切.push([x.始, x.終]); });
    切.sort(function (a, b) { return b[0] - a[0]; }).forEach(function (c) { h = h.slice(0, c[0]).replace(/\n$/, '') + h.slice(c[1]); }); if (形.length) { var p = h.search(/<\/head>/i); h = h.slice(0, p) + '<style>\n' + 形.filter(function (t, i) { return 形.indexOf(t) === i; }).join('\n') + '\n</style>\n' + h.slice(p); }
    // 絵: 書いてある名と、塊の data-絵（動いてから名を作る絵は ここに全部書く）と、画面で見た名
    var 名々 = [], m, 型 = /(?:\.\.\/)*img\/[\w./-]*?\.(?:webp|png|jpe?g|svg|gif|mp4|webm)|(?<=src=")[\w./-]+\.(?:webp|png|jpe?g|svg|gif|mp4|webm)(?=")/g; h = h.replace(/<!--(?!\[if)[\s\S]*?-->\n?/g, ''); while ((m = 型.exec(h))) if (名々.indexOf(m[0]) < 0) 名々.push(m[0]); (o.見た絵 || []).forEach(function (n) { if (名々.indexOf(n) < 0) 名々.push(n); });
    h = h.replace(/ data-(?:説明|絵)="[^"]*"/g, ''); var 素 = h, 絵 = {}, 無 = [];
    return Promise.all(名々.map(function (n) { return Promise.resolve().then(function () { return o.取る(n); }).then(function (d) { if (d) 絵[n] = d; else 無.push(n); }, function () { 無.push(n); }); })).then(function () {
      return 字体を入れる(h, o.読む); // 字体は、絵を入れる前の字で（長い b64 を数えない）
    }).then(function (f) {
      h = f.文; Object.keys(絵).forEach(function (n) { h = h.replace(new RegExp('(src=\\\\?["\']|url\\((?:[\'"])?)' + n.replace(/[.\\/-]/g, '\\$&') + '(?=\\\\?["\')])', 'g'), function (s, a) { return a + 絵[n]; }); });
      var 残 = Object.keys(絵).filter(function (n) { return h.indexOf(n) >= 0 || 素.indexOf(n) < 0; });
      if (残.length) { var 表 = {}; 残.forEach(function (n) { 表[n] = 絵[n]; }); var 係 = '<script>(function(){var E=' + JSON.stringify(表).replace(/</g, '\\u003c') + ';function f(e){var s=e.getAttribute&&e.getAttribute("src");if(s&&E[s])e.setAttribute("src",E[s]);var t=e.style&&e.style.backgroundImage;if(t)for(var k in E)if(t.indexOf(k)>=0){e.style.backgroundImage="url("+E[k]+")";break}}var d=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,"src");Object.defineProperty(HTMLImageElement.prototype,"src",{configurable:true,enumerable:true,get:d.get,set:function(v){d.set.call(this,E[v]||v)}});new MutationObserver(function(l){l.forEach(function(r){f(r.target);[].forEach.call(r.addedNodes,function(n){if(n.nodeType===1){f(n);[].forEach.call(n.querySelectorAll("img,[style]"),f)}})})}).observe(document,{subtree:true,childList:true,attributes:true,attributeFilter:["src","style"]})})()</scr' + 'ipt>\n'; h = h.replace(/<body[^>]*>/i, function (s) { return s + '\n' + 係; }); }
      return { 文: h, 絵: Object.keys(絵).length, 無い絵: 無, 字体: f.字体 };
    });
  }
  // 開いてみて、外へ取りに行く物が残っていないかを見るための頭（枠の中だけで使う。渡すファイルには入れない）
  var 外なし = '<meta http-equiv="Content-Security-Policy" content="default-src \'none\';img-src data: blob:;media-src data: blob:;font-src data:;style-src \'unsafe-inline\';script-src \'unsafe-inline\'">';

  // 同じ塊をもう1つ: 名と id がぶつからないように番号を付けて、すぐ下へ
  function もう1つ(h, R, 番) { var x = R.要[番]; return 置く(h, R, { 名: 値は(h, x, 'data-塊'), 字: h.slice(x.始, x.終), 色: {}, 役: {}, そのまま: true }, 番); }

  // ---- 面: ⋯ から呼ぶ3つ。借 = {道具, 今(){品, 文, R, 番}, 呼ぶ, 根, 棚の道, 塊本(), 足した(名), 入れかえる, 知, 幕, 絵の名々(), 印}
  function 面(借) {
    var 道具 = 借.道具, 中 = false;
    function 絵を字に(品, n) { if (借.絵を読む) return 借.絵を読む(品, n).then(function (b) { if (!b) return ''; return new Promise(function (ok, ng) { var f = new FileReader(); f.onload = function () { ok(String(f.result)); }; f.onerror = ng; f.readAsDataURL(b); }); }); return 借.呼ぶ('書庫の絵', { 根: 借.根, 道: 借.棚の道((品.絵棚 || []).concat(n.split('/'))) }, { ms: 90000 }).then(function (r) { return typeof r.b64 === 'string' ? 'data:' + (r.型 || r.mime || 'image/webp') + ';base64,' + r.b64 : ''; }); }
    function 外を読む(u, 物) { return 言.取る(u, { credentials: 'omit', referrerPolicy: 'no-referrer' }).then(function (r) { if (!r.ok) throw r; return 物 ? r.blob().then(function (b) { return new Promise(function (ok, ng) { var f = new FileReader(); f.onload = function () { ok({ b64: String(f.result).split(',')[1] }); }; f.onerror = ng; f.readAsDataURL(b); }); }) : r.text().then(function (t) { return { 字: t }; }); }); }
    // 渡す前に、外へつながらない枠で1回開いてみる。{誤, 外}
    function ためす(h) {
      return new Promise(function (ok) {
        var f = document.createElement('iframe'), 印 = 'n' + Math.random().toString(36).slice(2), 誤 = [], 外 = []; f.setAttribute('sandbox', 'allow-scripts'); f.style.cssText = 'position:fixed;left:-3000px;top:0;width:390px;height:800px;border:0;visibility:hidden';
        function 聞く(e) { var d = e.data; if (e.source !== f.contentWindow || !d || d.納 !== 印) return; if (d.外 != null) { if (外.indexOf(d.外) < 0) 外.push(String(d.外).slice(0, 80)); } else 誤.push(String(d.誤).slice(0, 120)); }
        window.addEventListener('message', 聞く); f.srcdoc = h.replace(/<head[^>]*>/i, function (s) { return s + 外なし + '<script>addEventListener("error",function(e){if(e.message)parent.postMessage({"納":"' + 印 + '","誤":e.message},"*")});addEventListener("securitypolicyviolation",function(e){parent.postMessage({"納":"' + 印 + '","外":e.blockedURI||e.violatedDirective},"*")})</scr' + 'ipt>'; });
        f.onload = function () { setTimeout(function () { window.removeEventListener('message', 聞く); f.remove(); ok({ 誤: 誤, 外: 外 }); }, 1500); }; document.body.appendChild(f);
      });
    }
    function 書き出す() {
      if (中) return Promise.resolve(); 中 = true; var k = 借.今(), 品 = k.品; 借.幕('1枚のページにまとめているよ…'); var 出;
      return 組む(k.文, { 取る: function (n) { return 絵を字に(品, n); }, 読む: 外を読む, 見た絵: 借.絵の名々() }).then(function (r) { 出 = r; return ためす(r.文); }).then(function (t) {
        var 気 = []; if (t.誤.length) 気.push('ページの動きが止まる所がある（' + t.誤[0] + '）'); if (出.無い絵.length) 気.push('見つからない絵が ' + 出.無い絵.length + '枚（' + 出.無い絵.slice(0, 3).join('、') + '）'); if (t.外.length && !出.無い絵.length) 気.push('外から読みこむ物が残っている（' + t.外[0] + '）'); if (出.字体 === 'だめ') 気.push('字の形（フォント）は中に入れられなかった。つながっていない所では、端末の字で出るよ');
        var b = new Blob([出.文], { type: 'text/html' }); return 道具.小窓.端末に保存({ 名: 品.名 + '.html', 中: b }).then(function (s) { 借.幕(''); 借.知('「' + 品.名 + '.html」1枚にまとめたよ（' + (b.size > 1e6 ? Math.round(b.size / 1e5) / 10 + 'MB' : Math.ceil(b.size / 1024) + 'KB') + '）。' + (気.length ? '気になる所: ' + 気.join('。') + '。' : 'このファイルだけで動くよ。') + (s && s.字 ? s.字 : '')); });
      }).catch(function (e) { 借.幕(''); 借.知('書き出せなかったよ（' + String(e && (e.わけ || e.まちがい || e.message) || e).slice(0, 80) + '）'); }).then(function () { 中 = false; });
    }
    function しまう() {
      var k = 借.今(), x = k.番 >= 0 ? 芯.塊は(k.文, k.R, k.番) : null; if (!x) { 借.知('しまいたい塊の中を、どこか押してからね'); return Promise.resolve(); } if (中) return Promise.resolve(); 中 = true; var m = 持ち出す(k.文, k.R, x.番); m.絵棚 = k.品.絵棚 || [];
      return 借.呼ぶ('文書を作る', { 題: '塊_' + x.名, 文: 紙に(m, k.品.名), 印: 借.印('k'), 根: 借.根, 段: 借.棚の道() }, { 一度だけ: true }).then(function (r) { 借.足した(r.名); 借.知('「' + x.名 + '」を塊の棚にしまったよ。ほかの品を開いて ⋯ の「塊を置く」で使えるよ'); }, function (e) { 借.知('しまえなかったよ（' + String(e && (e.わけ || e.まちがい || e.message) || e).slice(0, 80) + '）'); }).then(function () { 中 = false; });
    }
    function 選んで置く(元ボ) {
      var 本 = 借.塊本(); if (!本.length) { 借.知('塊の棚は まだ空っぽ。塊の中を押して ⋯ の「この塊をしまう」からね'); return; } 道具.部品.選ぶ札(元ボ, { 題: 'どの塊を置く？', 候補: 本.map(function (n) { return { 名: n.replace(/^塊_|\.md$/g, ''), 字: '🧩' }; }), 選んだ: function (n) { 持ってくる('塊_' + n + '.md'); } });
    }
    function 持ってくる(本) {
      if (中) return Promise.resolve(); 中 = true; var 前 = 借.今(); return 借.呼ぶ('書庫の本', { 根: 借.根, 道: 借.棚の道([本]) }).then(function (r) {
        var m = 紙から(r.文), k = 借.今(); if (!m) throw { わけ: '塊の紙が読めない' }; if (k.品 !== 前.品) return; var x = k.番 >= 0 ? 芯.塊は(k.文, k.R, k.番) : null, 外 = x; while (外 && 外.外 >= 0) 外 = 芯.塊は(k.文, k.R, 外.外); var y = 置く(k.文, k.R, m, 外 ? 外.番 : -1);
        return Promise.resolve(借.入れかえる(y.文, '塊「' + y.名 + '」を置いた', { 選始: y.始, 守る: true, 係: true })).then(function (ok) { if (ok !== true) { 借.知('置くとページがこわれるので、入れてないよ'); return; } 借.知('「' + y.名 + '」を' + (外 ? '「' + 外.名 + '」のすぐ下に' : 'いちばん下に') + '置いたよ。色は このページに合わせたよ。↶ で戻せる' + (/img\//.test(m.字) && JSON.stringify(m.絵棚 || []) !== JSON.stringify(k.品.絵棚 || []) ? '。絵の棚がちがうので、絵が出ない所があるかも' : '')); });
      }).catch(function (e) { 借.知('置けなかったよ（' + String(e && (e.わけ || e.まちがい || e.message) || e).slice(0, 80) + '）'); }).then(function () { 中 = false; });
    }
    return { 書き出す: 書き出す, しまう: しまう, 選んで置く: 選んで置く };
  }

  var 口 = { 囲む選び: 囲む選び, 囲む: 囲む, 持ち出す: 持ち出す, 紙に: 紙に, 紙から: 紙から, 置く: 置く, 組む: 組む, 屋号を題に: 屋号を題に, もう1つ: もう1つ, 面: 面, 外なし: 外なし, 色々: 色々, 役々: 役々, 頭の形: 頭の形 };
  口.決める = 決める; return 口;
});
// ==== ここまで ====
})(typeof window === 'object' ? window : this);
// つなぎ（部品表.json に書いてある、この作品だけの分。物 = 上の部品）
(function (物) {
物.決める({ 取る: function (u, o) { return fetch(u, o); } });
})(typeof module === 'object' && module.exports ? module.exports : window.作業場の納め);
