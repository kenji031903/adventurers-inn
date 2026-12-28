// ⚠ 機械が写した物。ここを直さない。本物は骨組みの棚の部品「noteの形」（版 387768509a）。直すのも新しくするのも骨組みで: node dasu.js 取りこむ
(function (世) {
var 土台 = { 部品を置く: function (札, 作り) {
  var 借り = {}; (札.借りる || []).forEach(function (n) { Object.defineProperty(借り, n, { get: function () { return typeof module === 'object' && module.exports ? require('./' + n + '.js') : 世[n]; } }); });
  var 道具 = { 借り: 借り }, 物 = 作り(道具);
  if (typeof module === 'object' && module.exports) module.exports = 物; else 世[札.名前] = 物;
} };
// ==== ここから 部品の中身（そのまま） ====
// noteの形（棚）: note 向けの文の形
//  紙（Markdown）⇔ note（note.com）の編集画面に貼れる形 の行き来と、出した後に変わった段の拾い出しだけ。画面も通信も持たない（node でも動く＝試し/noteの試し.js）
//  ・note には、個人が外から記事を入れる公式の道がない（note API と note pro MCP は法人の note pro だけ。12-24 に note のヘルプで確かめた）。非公式の道は使わず、写して貼る形にする
//  ・note の見出しは2つだけ: 大見出し（##）と 小見出し（###）。表は無いので箇条に。見出しの中の太字は付けられない。画像は貼りつけで入らないので、置く場所の目印にする
//  ・段の読み方は 塊/書き出し.js の 段々に、段の割り方は 塊/文書の直し.js の 割る（どちらも1か所のまま借りる）
// 売り物に: 使ってよい（素材なし・うちで書いた物）
土台.部品を置く({ 名前: 'noteの形', 役: 'note 向けの文の形', 道具: [] }, function () {
  function 逃(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  var 画行 = /^\s*!\[([^\]\n]*)\]\(([^)\n]*)\)\s*$/, 画印 = '\uE010';
  function 画像か(行) { var m = 画行.exec(String(行)); return m ? { 説明: m[1].trim(), 先: m[2].trim() } : null; }
  function 頭書きを外す(文) { return String(文 || '').replace(/\r\n?/g, '\n').replace(/^---\n[\s\S]*?\n---[ \t]*(?:\n|$)/, ''); }
  // 題（1行目の #）と本文に分ける。# が無ければ 題は空
  function 分ける(文) { var t = 頭書きを外す(文), m = /^\s*#\s+([^\n]+)\n?/.exec(t); return m ? { 題: m[1].replace(/\s+#+\s*$/, '').replace(/[*`~]{1,2}/g, '').trim(), 本: t.slice(m[0].length).replace(/^\s*\n/, '') } : { 題: '', 本: t.replace(/^\s*\n/, '') }; }
  function 字々(並, 平) { // [[文, 太, 先]…] → HTML。平 = 見出し（太字を付けない）
    return 並.map(function (x) {
      var h = String(x[0]).split(/(~~[^~\n]+~~|==[^=\n]+==)/).map(function (s) { var m = /^~~([^~]+)~~$/.exec(s); if (m) return 平 ? 逃(m[1]) : '<s>' + 逃(m[1]) + '</s>'; m = /^==([^=]+)==$/.exec(s); return 逃(m ? m[1] : s); }).join('').replace(/\n/g, '<br>');
      if (x[3] && x[3].消 && !平) h = '<s>' + h + '</s>'; // 色とペンは note に無いので 字だけ
      if (x[1] && !平) h = '<strong>' + h + '</strong>'; return x[2] && /^https:\/\//.test(x[2]) ? '<a href="' + 逃(x[2]) + '">' + h + '</a>' : h;
    }).join('');
  }
  function 平字(並) { return 並.map(function (x) { return String(x[0]).replace(/~~([^~\n]+)~~|==([^=\n]+)==/g, '$1$2') + (x[2] && x[2] !== x[0] ? '（' + x[2] + '）' : ''); }).join(''); }
  // 本文（題をのぞいた Markdown）→ {html, 平, 画像:[説明], 表:数}
  function noteに(本文, 書き出し, 直しの芯) {
    var 画像 = [], 表数 = 0, 文 = 頭書きを外す(本文), 符 = false;
    文 = 文.split('\n').map(function (l) { if (/^\s*```/.test(l)) 符 = !符; var g = 符 ? null : 画像か(l); if (!g) return l; 画像.push(g.説明 || '画像'); return '\n' + 画印 + (画像.length - 1) + '\n'; }).join('\n');
    var 段 = 書き出し.段々に(文, 直しの芯), h = [], 平 = [], i = 0;
    function 箇(始深) { // 続く箇条を、深さどおりの入れ子に
      var 番 = 段[i].番, 出 = '<' + (番 ? 'ol' : 'ul') + '>';
      while (i < 段.length && 段[i].k === 'li' && 段[i].深 >= 始深 && (段[i].深 > 始深 || 段[i].番 === 番)) {
        if (段[i].始 > 1 && 出 === '<ol>') 出 = '<ol start="' + 段[i].始 + '">';
        平.push(new Array(段[i].深 + 1).join('　') + (番 ? (段[i].番号 = 番号(i)) + '. ' : '・') + 平字(段[i].字));
        出 += '<li>' + 字々(段[i].字); i++; if (i < 段.length && 段[i].k === 'li' && 段[i].深 > 始深) 出 += 箇(段[i].深); 出 += '</li>';
      }
      return 出 + '</' + (番 ? 'ol' : 'ul') + '>';
    }
    function 番号(n) { if (段[n].始) return 段[n].始; for (var k = n - 1; k >= 0 && 段[k].k === 'li'; k--) { if (段[k].深 === 段[n].深) return (段[k].番号 || 0) + 1; if (段[k].深 < 段[n].深) break; } return 1; }
    while (i < 段.length) {
      var b = 段[i];
      if (b.k === 'li') { h.push(箇(b.深)); continue; }
      if (b.k === 'h') { var t = b.深 <= 2 ? 'h2' : 'h3'; h.push('<' + t + '>' + 字々(b.字, true) + '</' + t + '>'); 平.push(平字(b.字)); }
      else if (b.k === 'q') { h.push('<blockquote><p>' + 字々(b.字) + '</p></blockquote>'); 平.push('> ' + 平字(b.字).replace(/\n/g, '\n> ')); }
      else if (b.k === 'pre') { h.push('<pre><code>' + 逃(b.字[0][0]) + '</code></pre>'); 平.push(b.字[0][0]); }
      else if (b.k === 'hr') { h.push('<hr>'); 平.push('---'); }
      else if (b.k === '表') { // note に表は無い: 1行を1つの箇条に（1つ目のマスを太字に、残りは「見出し: 中身」）
        表数++; var 頭 = b.行[0].map(平字), 体 = b.行.slice(1); if (!体.length) 体 = b.行;
        h.push('<ul>' + 体.map(function (r) { 平.push('・' + 平字(r[0]) + (r.length > 1 ? '　' : '') + r.slice(1).map(function (c, k) { return 平字(c) ? (頭[k + 1] ? 頭[k + 1] + ': ' : '') + 平字(c) : ''; }).filter(Boolean).join(' / ')); return '<li><strong>' + 字々(r[0], true) + '</strong>' + r.slice(1).map(function (c, k) { return 平字(c) ? '<br>' + (頭[k + 1] ? 逃(頭[k + 1]) + ': ' : '') + 字々(c) : ''; }).join('') + '</li>'; }).join('') + '</ul>');
      } else {
        var 生 = 平字(b.字), m = new RegExp('^' + 画印 + '(\\d+)$').exec(生.trim());
        if (m) { var 目 = '【ここに画像: ' + 画像[+m[1]] + '】'; h.push('<p>' + 逃(目) + '</p>'); 平.push(目); } else if (生.trim()) { h.push('<p>' + 字々(b.字) + '</p>'); 平.push(生); }
      }
      i++;
    }
    var 平文 = ''; 段 = null; 平.forEach(function (x, n) { 平文 += (n ? (/^[　・]|^\d+\. /.test(x) && /^[　・]|^\d+\. /.test(平[n - 1]) ? '\n' : '\n\n') : '') + x; });
    return { html: h.join(''), 平: 平文, 画像: 画像, 表: 表数 };
  }

  // ---- 出した形 → 今の形 で変わった段。[{種:'直'|'足'|'消', 前:[段の字], 後:[段の字], 手前: すぐ上にある変わっていない段, 見出し: どの見出しの中か}]（題は別: 題が変われば {種:'題', 前, 後}）
  function 段の並び(本, 直しの芯) { return 直しの芯.割る(本).map(function (b) { return { 種: b.種, 字: 本.slice(b.始, b.終).trim() }; }); }
  function 変わった所(前の文, 今の文, 直しの芯) {
    var 前 = 分ける(前の文), 今 = 分ける(今の文), 出 = [], A = 段の並び(前.本, 直しの芯), B = 段の並び(今.本, 直しの芯), n = A.length, m = B.length, i, j;
    if (前.題 !== 今.題 && 今.題) 出.push({ 種: '題', 前: [前.題], 後: [今.題], 手前: '', 見出し: '' });
    var w = m + 1, T = new Uint16Array((n + 1) * w);
    for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--) T[i * w + j] = A[i].字 === B[j].字 ? T[(i + 1) * w + j + 1] + 1 : Math.max(T[(i + 1) * w + j], T[i * w + j + 1]);
    var 手前 = '', 見 = '', a = [], b = []; i = j = 0;
    function 足す() {
      if (!a.length && !b.length) return;
      if (a.length === b.length && a.length > 1 && a.every(function (x, k) { return x.種 === b[k].種 && x.種 !== '箇条'; })) { var 上 = 手前; a.forEach(function (x, k) { 出.push({ 種: '直', 前: [x.字], 後: [b[k].字], 手前: 上, 見出し: 見 }); 上 = b[k].字; }); }
      else 出.push({ 種: !a.length ? '足' : !b.length ? '消' : '直', 前: a.map(function (x) { return x.字; }), 後: b.map(function (x) { return x.字; }), 後の種: b.map(function (x) { return x.種; }), 手前: 手前, 見出し: 見 });
      a = []; b = [];
    }
    while (i < n || j < m) {
      if (i < n && j < m && A[i].字 === B[j].字) { 足す(); 手前 = A[i].字; if (A[i].種 === '見出し') 見 = A[i].字.replace(/^#+\s*/, ''); i++; j++; }
      else if (j >= m || (i < n && T[(i + 1) * w + j] >= T[i * w + j + 1])) a.push(A[i++]); else b.push(B[j++]);
    }
    足す(); return 出;
  }
  function つなぐ(字々, 種々) { return 字々.map(function (x, k) { return (k ? (種々 && 種々[k] === '箇条' && 種々[k - 1] === '箇条' ? '\n' : '\n\n') : '') + x; }).join(''); }

  function 気になる所(文) {
    var 出 = [], t = String(文 || ''), m;
    if ((m = /[\w.+-]+@[\w-]+\.[\w.]+/.exec(t))) 出.push('メールアドレスが入ってるよ（' + m[0].slice(0, 3) + '…）');
    if ((m = /(?:^|\D)(0\d{1,4}-\d{1,4}-\d{3,4}|0[789]0\d{8})(?!\d)/.exec(t))) 出.push('電話番号みたいな数が入ってるよ（' + m[1].slice(0, 3) + '…）');
    if (/〒\s*\d{3}|(?:^|[^\d-])\d{3}-\d{4}(?![-\d])/.test(t)) 出.push('郵便番号みたいな数が入ってるよ');
    if ((m = t.match(/（ここに[^）\n]*）/g))) 出.push('まだ空けてある所が' + m.length + 'つあるよ（' + m[0] + '）');
    if ((m = t.match(/【[^】\n]{0,12}に聞く[^】\n]*】/g))) 出.push('まだ聞きかけの所が' + m.length + 'つあるよ（' + m[0].slice(0, 24) + '…）');
    if (/（未確認）/.test(t)) 出.push('（未確認）の印が残ってるよ');
    return 出;
  }

  // ---- note の記事（貼りつけた HTML を 読める木 にした物）→ {題, 文}。木 = DOM の要素（DOMParser で作った、動かない写し）
  var 捨 = /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|SVG|BUTTON|INPUT|TEXTAREA|SELECT|NAV|HEAD|META|LINK|TITLE)$/, 塊名 = /^(P|DIV|SECTION|ARTICLE|MAIN|HEADER|FOOTER|ASIDE|H[1-6]|UL|OL|LI|BLOCKQUOTE|PRE|FIGURE|HR|TABLE|DL|DT|DD|TBODY|THEAD|TR)$/;
  function 名(e) { return String(e.nodeName || '').toUpperCase(); }
  function 子(e) { return Array.prototype.slice.call(e.childNodes || []); }
  function 塊を持つ(e) { return 子(e).some(function (c) { return c.nodeType === 1 && !捨.test(名(c)) && (塊名.test(名(c)) || 塊を持つ(c)); }); }
  function 行内(e) { // 行の中の字（太字・リンク・取り消し線・符・改行）
    return 子(e).map(function (c) {
      if (c.nodeType === 3) return String(c.nodeValue).replace(/[\u200b\ufeff]/g, '').replace(/[ \t\r\n\u00a0]+/g, ' ');
      if (c.nodeType !== 1 || 捨.test(名(c))) return ''; var n = 名(c); if (n === 'BR') return '\n';
      if (n === 'IMG') { var u = c.getAttribute('src') || ''; return /^https:/.test(u) ? '\n![' + (c.getAttribute('alt') || '').replace(/[\[\]\n]/g, ' ').trim() + '](' + u + ')\n' : ''; }
      var t = 行内(c), 芯 = t.trim(); if (!芯) return t; function 包む(k) { return t.replace(/^(\s*)([\s\S]*?)(\s*)$/, function (_, a, x, z) { return a + x.split('\n').map(function (l) { return l.trim() ? k + l + k : l; }).join('\n') + z; }); }
      if (n === 'A') { var h = c.getAttribute('href') || ''; return !/^https:\/\//.test(h) || 芯 === h ? t : '[' + 芯.replace(/[\[\]\n]/g, ' ') + '](' + h.replace(/[()\s]/g, encodeURIComponent) + ')'; }
      if (n === 'STRONG' || (n === 'B' && !/font-weight:\s*normal/.test(c.getAttribute('style') || ''))) return 芯.indexOf('**') >= 0 ? t : 包む('**');
      if (n === 'S' || n === 'DEL' || n === 'STRIKE') return 包む('~~'); if (n === 'CODE') return 包む('`'); if (n === 'RT' || n === 'RP') return ''; return t;
    }).join('');
  }
  function 整える(t) { return t.replace(/[ \t]*\n[ \t]*/g, '\n').replace(/\n{2,}/g, '\n').trim(); }
  function noteから(木) {
    var 出 = [], 題 = '';
    function 箇(e, 深) { var n = 0, 番 = 名(e) === 'OL', 列 = []; n = (+e.getAttribute('start') || 1) - 1; 子(e).forEach(function (li) { if (名(li) === 'UL' || 名(li) === 'OL') { 列 = 列.concat(箇(li, 深 + 1)); return; } if (名(li) !== 'LI') return; n++; var 字 = '', 下 = []; (function 見る(x) { 子(x).forEach(function (c) { if (/^(UL|OL)$/.test(名(c))) 下 = 下.concat(箇(c, 深 + 1)); else if (/^(P|DIV)$/.test(名(c))) { if (塊を持つ(c)) 見る(c); else 字 += (字.trim() ? '\n' : '') + 行内(c); } else 字 += 行内({ childNodes: [c] }); }); })(li); 列.push(new Array(深 + 1).join('  ') + (番 ? n + '. ' : '- ') + 整える(字).replace(/\n/g, '\n' + new Array(深 + 2).join('  '))); 列 = 列.concat(下); }); return 列; }
    function 歩く(e) {
      var 溜 = []; function 吐く() { if (!溜.length) return; var t = 整える(行内({ childNodes: 溜 })); 溜 = []; if (t) 出.push(t); }
      子(e).forEach(function (c) {
        if (c.nodeType === 3) { 溜.push(c); return; } if (c.nodeType !== 1 || 捨.test(名(c))) return; var n = 名(c);
        if (!塊名.test(n) && !塊を持つ(c)) { 溜.push(c); return; } 吐く();
        if (n === 'H1') { var h1 = 整える(行内(c)).replace(/[*~`]|\n/g, ''); if (h1 && !題) 題 = h1; else if (h1) 出.push('## ' + h1); }
        else if (/^H[2-6]$/.test(n)) { var t = 整える(行内(c)).replace(/\*\*|\n/g, ''); if (t) 出.push((n === 'H2' ? '## ' : '### ') + t); }
        else if (n === 'UL' || n === 'OL') { var L = 箇(c, 0).filter(function (x) { return x.replace(/[-\d.\s]/g, ''); }); if (L.length) 出.push(L.join('\n')); }
        else if (n === 'BLOCKQUOTE') { var 前 = 出.length; 歩く(c); var q = 出.splice(前).join('\n'); if (q) 出.push('> ' + q.replace(/\n/g, '\n> ')); }
        else if (n === 'PRE') { var p = String(c.textContent || '').replace(/\n$/, ''); if (p.trim()) 出.push('```\n' + p + '\n```'); }
        else if (n === 'HR') 出.push('---');
        else if (n === 'FIGURE') 図(c);
        else if (n === 'P' && !塊を持つ(c)) { var s = 整える(行内(c)); if (s) 出.push(s); }
        else 歩く(c);
      }); 吐く();
    }
    function 図(c) {
      var im = c.querySelector('img'), 説 = c.querySelector('figcaption'), 説字 = 説 ? 整える(行内(説)).replace(/\n/g, ' ') : '', 埋 = c.getAttribute('data-src') || (c.querySelector('iframe') || { getAttribute: function () { return ''; } }).getAttribute('src') || '', リ = c.querySelector('a[href^="https://"]');
      if (c.querySelector('blockquote')) { 歩く({ childNodes: [c.querySelector('blockquote')] }); if (説字 && 出.length) 出[出.length - 1] += '\n> （' + 説字.replace(/\*\*|~~/g, '') + '）'; }
      else if (c.querySelector('pre')) 歩く({ childNodes: [c.querySelector('pre')] });
      else if (/^https:/.test(埋)) 出.push(埋);
      else if (im && /^https:/.test(im.getAttribute('src') || '')) 出.push('![' + (説字 || im.getAttribute('alt') || '画像').replace(/[\[\]]/g, ' ').trim() + '](' + im.getAttribute('src').replace(/[()\s]/g, encodeURIComponent) + ')');
      else if (リ) 出.push(リ.getAttribute('href'));
      else 歩く(c.querySelector('table') || { childNodes: 子(c) });
    }
    歩く(木); return { 題: 題, 文: 出.join('\n\n').replace(/\n{3,}/g, '\n\n').replace(/^【ここに画像: ([^】\n]*)】$/gm, function (_, x) { return '![' + x.replace(/[\[\]]/g, ' ') + ']()'; }) };
  }
  // note の記事の住所だけを通す（https://note.com/名前/n/n… と 会社の住所の note）。後ろの ? や # は落とす
  function 住所(s) { var m = /https:\/\/[^\s"'<>]+/.exec(String(s || '')), u; try { u = new URL(m[0]); } catch (e) { return ''; } return u.protocol === 'https:' && /(^|\.)note\.(com|jp)$/.test(u.hostname) && !u.username && /^(\/[\w-]+)?\/n\/n[0-9a-z]+\/?$/i.test(u.pathname) ? 'https://' + u.hostname + u.pathname.replace(/\/$/, '') : ''; }

  var 口 = { 分ける: 分ける, noteに: noteに, 変わった所: 変わった所, つなぐ: つなぐ, 気になる所: 気になる所, noteから: noteから, 画像か: 画像か, 住所: 住所 };
  return 口;
});
// ==== ここまで ====
})(typeof window === 'object' ? window : this);
