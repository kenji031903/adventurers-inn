// 見たまま（版1）2026-12-28 セツナ（頼まれた事: 紙を ワードのように 記号を見ずに書けるように・表はマスに直に）
//  紙の中身は 今までどおり Markdown の字のまま（しまう・頼む・案・note・書き出しは そのまま使える）。ここは それを「見たままの紙」に見せて、紙の上で打った字を Markdown に戻す係
//  決まり
//  ・本物は いつも Markdown の字。画面は写し。打った後は「見えている字の、どこが何に変わったか」だけを読んで 本物の同じ所を替える（画面の部品の形は読まない＝ブラウザが何を足しても 本物に混ざらない）
//  ・変換中は 画面にも本物にも さわらない。変換が終わってから1回だけ読む（字が消えない・カーソルが飛ばない）
//  ・触っていない段は 1字も変えない。ここが知らない書き方は、記号のまま字として見せて 残す
//  ・段をまたぐ事（改行・段の頭での消し・いくつもの段の消し・貼りつけ）は ブラウザに任せず、本物の字を替えてから 描き直す
//  前半 = 芯（字だけ。node で試せる: 試し/見たままの試し.js）、後半 = 紙（画面）。使う所は 塊/いっしょに書く_中.js
(function (世) {
  'use strict';
  var 直 = typeof module === 'object' && module.exports ? require('./文書の直し.js') : null;
  function 直し() { return 直 || 世.文書の直し; }
  function 繰(s, n) { return new Array(n + 1).join(s); }

  // ================= 行の中: 字の並び [{ c: 見える字1つ, 印: [外側から…], 原?: 1つにまとめた元の書き方 }]
  var 行中 = /(!\[\[[^\]\n]+\]\]|!\[[^\]\n]*\]\([^)\n]*\)|\[\[[^\]\n]+\]\]|\[[^\]\n]+\]\([^)\n]*\)|<font color="(?:red|blue|green)">[\s\S]*?<\/font>|<span align="(?:center|right)">[\s\S]*?<\/span>|<bdi class="\w+">[\s\S]*?<\/bdi>|\*\*[^*]+\*\*|==[^=]+==|~~[^~]+~~|`[^`]+`)/;
  var 格 = { 寄: -2, 面: -1, 先: 0, 色: 1, 太: 2, ペン: 3, 消: 4, 式: 5 }, 開閉 = { 太: ['**', '**'], ペン: ['==', '=='], 消: ['~~', '~~'] }, だめ字 = { 太: '*', ペン: '=', 消: '~', 式: '`', 先: ']' };
  function 印を(種, 値) { var k = 種 === '色' ? ['<font color="' + 値 + '">', '</font>'] : 種 === '寄' ? ['<span align="' + 値 + '">', '</span>'] : 種 === '面' ? ['<bdi class="' + 値 + '">', '</bdi>'] : 開閉[種]; return { 種: 種, 値: 値, 開: k[0], 閉: k[1] }; }
  function 字々に(s, 外, 出) {
    出 = 出 || []; 外 = 外 || [];
    function 平(t, 印) { for (var i = 0; i < t.length; i++) 出.push({ c: t.charAt(i), 印: 印 }); }
    String(s).split(行中).forEach(function (x, 番) {
      if (!x) return; var m; if (!(番 % 2)) { 平(x, 外); return; }
      if (/^(!\[|\[\[)/.test(x)) { 出.push({ c: '\uFFFC', 印: 外, 原: x }); return; }
      if ((m = /^\[([^\]]+)\]\(([^)]*)\)$/.exec(x))) 字々に(m[1], 外.concat([{ 種: '先', 値: m[2], 開: '[', 閉: '](' + m[2] + ')' }]), 出);
      else if ((m = /^<font color="(\w+)">([\s\S]*)<\/font>$/.exec(x))) 字々に(m[2], 外.concat([印を('色', m[1])]), 出);
      else if ((m = /^<(?:span align|bdi class)="(\w+)">([\s\S]*)<\/(span|bdi)>$/.exec(x))) 字々に(m[2], 外.concat([印を(m[3] === 'span' ? '寄' : '面', m[1])]), 出); // そろえ（行の全部）と 字の形
      else if (x.charAt(0) === '`') 平(x.slice(1, -1), 外.concat([{ 種: '式', 開: '`', 閉: '`' }]));
      else 字々に(x.slice(2, -2), 外.concat([印を(x.charAt(0) === '*' ? '太' : x.charAt(0) === '=' ? 'ペン' : '消')]), 出);
    });
    return 出;
  }
  function 見える(a) { return a.map(function (x) { return x.c; }).join(''); }
  function 同じ印(p, q) { return p === q || (p.種 !== '先' && p.種 !== '式' && p.種 === q.種 && p.開 === q.開); }
  // 字の並び → Markdown。図 = { 頭: [], 尻: [] }（1字ごとの、書いた字の中での場所）。行の頭 = \n のあとに足す字
  function 字を書く(a, 図, 行の頭) {
    var 出 = '', 開 = [], 行 = 0;
    a.forEach(function (x, i) {
      var k = 0; while (k < 開.length && k < x.印.length && 開[k] === x.印[k]) k++;
      while (開.length > k) 出 += 開.pop().閉;
      while (開.length < x.印.length) { var m = x.印[開.length]; 出 += m.開; 開.push(m); }
      if (図) 図.頭[i] = 出.length; 出 += x.原 || x.c; if (x.c === '\n' && 行の頭 && !x.原) 出 += 行の頭(++行); if (図) 図.尻[i] = 出.length;
    });
    while (開.length) 出 += 開.pop().閉; return 出;
  }
  // 直した段だけ: その印の中に書けない字（** の中の * など）と 改行からは 印をはずす（はずさないと、記号が見えてしまう）
  function 掃除(a) { a.forEach(function (x, i) { if (x.印.length && x.印.some(function (m) { return x.c === だめ字[m.種]; }) || (x.c === '\n' && x.印.length)) x.印 = x.c === '\n' ? [] : x.印.filter(function (m) { return x.c !== だめ字[m.種]; });
    var 前 = i && a[i - 1].印, 今 = x.印; for (var k = 0; 前 && k < 前.length && k < 今.length && 同じ印(前[k], 今[k]); k++) if (前[k] !== 今[k]) { if (今 === x.印) 今 = x.印.slice(); 今[k] = 前[k]; } x.印 = 今; }); return a; } // となり合う同じ飾りは 1つに

  // ================= 段: 行の頭（# や - ）と、字の並び
  var 箇頭 = /^(\s*)([-*+]|\d+[.)])\s+(?:\[[ xX]\]\s*)?/, 引頭 = /^\s*>\s?(?:\[![^\]]*\]\s*)?/, 見頭 = /^#{1,6}\s+/;
  function 書ける種(種) { return /^(段落|空|見出し|箇条|引用|符)$/.test(種); }
  function 読む(生, 種) {
    var B = { 種: 種, 頭々: [''], 前: '', 閉: null, 字: [] }, m;
    if (種 === '符') {
      m = /^([ \t]*```[^\n]*)(?:\n([\s\S]*))?$/.exec(生); if (!m) return null; var 体 = m[2] == null ? '' : m[2], k = /(^|\n)([ \t]*```[ \t]*)$/.exec(体);
      B.前 = m[1] + '\n'; B.閉 = k ? k[2] : null; 体 = k ? 体.slice(0, k.index) : 体; for (var i = 0; i < 体.length; i++) B.字.push({ c: 体.charAt(i), 印: [] }); return B;
    }
    var 行 = 生.split('\n').map(function (l, n) { var r = 種 === '見出し' ? (n ? null : 見頭) : 種 === '引用' ? 引頭 : 種 === '箇条' ? (n ? /^\s+/ : 箇頭) : null, h = r && r.exec(l); h = h ? h[0] : ''; B.頭々[n] = h; return l.slice(h.length); });
    B.字 = 字々に(行.join('\n')); return B;
  }
  function 書く(B, 図) {
    if (B.種 === '符') { var t = 見える(B.字); if (図) { B.字.forEach(function (x, i) { 図.頭[i] = B.前.length + i; 図.尻[i] = B.前.length + i + 1; }); 図.元 = B.前.length; } return B.前 + t + (t || B.閉 == null ? '\n' : '') + (B.閉 || '```'); }
    var 足 = { 頭: [], 尻: [] }, 頭 = B.頭々[0] || '', s = 字を書く(B.字, 足, function (n) { return B.頭々[n] != null ? B.頭々[n] : B.種 === '引用' ? '> ' : B.種 === '箇条' ? '  ' : ''; });
    if (図) { 図.元 = 頭.length; 図.頭 = 足.頭.map(function (x) { return x + 頭.length; }); 図.尻 = 足.尻.map(function (x) { return x + 頭.length; }); }
    return 頭 + s;
  }
  function 図を(B) { var z = { 頭: [], 尻: [], 元: 0 }; (B.マス ? マスを書く : 書く)(B, z); return z; }
  function 番から(B, i) { var z = 図を(B); return i > 0 && z.尻.length ? z.尻[Math.min(i, z.尻.length) - 1] : z.元; }
  function 番へ(B, m) { var z = 図を(B), n = 0; while (n < z.尻.length && z.尻[n] <= m) n++; return n; }

  // ================= 紙: 段の並び。空いた行も「空の段」として数える（ワードの 何も無い行）
  function 並べる(文) {
    var a = 直し().割る(文), 出 = [], i;
    function 間(s, e, 前, 後) { // 改行だけの所 [s, e)
      var p = 前 ? s + 1 : s, 行 = []; if (前 && s >= e) return; for (;;) { var q = 文.indexOf('\n', p); if (q < 0 || q >= e) { if (!後) 行.push([p, e]); break; } 行.push([p, q]); p = q + 1; }
      for (var k = 前 ? 1 : 0; k < 行.length - (後 ? 1 : 0); k += 2) 出.push({ 始: 行[k][0], 終: 行[k][1], 種: '空' });
    }
    if (!a.length) { 間(0, 文.length, false, false); return 出; }
    if (a[0].始 > 0) 間(0, a[0].始, false, true);
    for (i = 0; i < a.length; i++) { 出.push(a[i]); if (i + 1 < a.length) 間(a[i].終, a[i + 1].始, true, true); }
    間(a[a.length - 1].終, 文.length, true, false); return 出;
  }
  function 改数(s) { return (s.match(/\n/g) || []).length; }
  function 間を(甲, 乙, 元) { var 要 = 甲 === '箇条' && 乙 === '箇条' ? 1 : 2; if (元 != null) { var n = 改数(元); if (乙 === '空' ? n === 2 : n >= 要) return 元; } return 繰('\n', 要); }
  // 段 a〜z を 品々 [{種, 生}] に入れかえる。所 = [品の番, その中の場所]（いくつでも）→ { 文, 所々 }
  function 組む(文, 並, a, z, 品, 所) {
    var 前 = a > 0 ? 並[a - 1] : null, 後 = 並[z + 1] || null, 頭 = 前 ? 文.slice(0, 前.終) : '', 前間 = 前 ? 文.slice(前.終, (並[a] || { 始: 文.length }).始) : 文.slice(0, (並[a] || { 始: 0 }).始), 後間 = 文.slice(z >= a ? 並[z].終 : 前 ? 前.終 : 0, 後 ? 後.始 : 文.length), 尾 = 後 ? 文.slice(後.始) : '', 出 = 頭, 位 = [], 前種 = 前 ? 前.種 : null;
    品.forEach(function (x, i) { 出 += 前種 == null ? (i ? '\n\n' : '') : 間を(前種, x.種, i ? null : 前間); 位.push(出.length); 出 += x.生; 前種 = x.種; });
    if (後) 出 += 前種 == null ? '' : 間を(前種, 後.種, 品.length ? 後間 : null); else if (前種 != null) 出 += /^\n?$/.test(後間) ? 後間 : '';
    return { 文: 出 + 尾, 所々: (所 || []).map(function (s) { return 品.length ? 位[s[0]] + s[1] : 前 ? 前.終 : 0; }) };
  }
  function 段の番(並, m) { for (var i = 0; i < 並.length; i++) if (m <= 並[i].終) return i; return 並.length - 1; }
  function 切る(B, i, j) { return Object.assign({}, B, { 字: B.字.slice(i, j) }); }
  function 段落に(字) { return { 種: 字.length ? '段落' : '空', 頭々: [''], 前: '', 閉: null, 字: 字 }; }
  function 品に(B) { var 生 = 書く(B); return { 種: B.種 === '段落' && !生.trim() ? '空' : B.種, 生: 生 }; }
  function 次の頭(h) { var m = 箇頭.exec(h); if (!m) return h; return m[1] + (/\d/.test(m[2]) ? (parseInt(m[2], 10) + 1) + m[2].slice(-1) : m[2]) + ' ' + (/\[[ xX]\]/.test(h) ? '[ ] ' : ''); }

  // 続く番号を 1つずつに（直した所の並びだけ）
  function 番号を直す(o) {
    var 文 = o.文, 所 = o.所々.slice(), 並 = 並べる(文), k = 段の番(並, 所[0] || 0); if (!並[k] || 並[k].種 !== '箇条') { if (!並[k + 1] || 並[k + 1].種 !== '箇条') return o; k++; }
    function 続(i) { return 並[i] && 並[i - 1] && 並[i].種 === '箇条' && 並[i - 1].種 === '箇条' && 改数(文.slice(並[i - 1].終, 並[i].始)) === 1; }
    while (続(k)) k--; var 数 = [], 替 = [];
    for (var i = k; i === k || 続(i); i++) { var m = /^(\s*)([-*+]|\d+)([.)]?)/.exec(文.slice(並[i].始, 並[i].終)); if (!m) break; var 深 = m[1].length; 数 = 数.filter(function (x) { return x[0] <= 深; }); var 今 = 数.filter(function (x) { return x[0] === 深; })[0]; if (!/\d/.test(m[2])) { 数 = 数.filter(function (x) { return x !== 今; }); continue; } if (!今) { 数.push([深, parseInt(m[2], 10)]); continue; } 今[1]++; if (String(今[1]) !== m[2]) 替.push([並[i].始 + 深, m[2].length, String(今[1])]); }
    替.reverse().forEach(function (x) { 文 = 文.slice(0, x[0]) + x[2] + 文.slice(x[0] + x[1]); 所 = 所.map(function (s) { return s >= x[0] + x[1] ? s + x[2].length - x[1] : s; }); });
    return { 文: 文, 所々: 所 };
  }

  // ---- Enter
  function 改行(文, m) {
    var 並 = 並べる(文), k = 段の番(並, m), b = 並[k], B = b && 書ける種(b.種) && 読む(文.slice(b.始, b.終), b.種); if (!B) return null;
    var i = 番へ(B, m - b.始), L = 切る(B, 0, i), R = 切る(B, i), 品, 所;
    if (b.種 === '符' || (b.種 === '引用' && !(i === B.字.length && (!i || B.字[i - 1].c === '\n')))) { B.字.splice(i, 0, { c: '\n', 印: [] }); if (b.種 === '引用') B.頭々.splice(改数(見える(L.字)) + 1, 0, '> '); return { 文: 文.slice(0, b.始) + 書く(B) + 文.slice(b.終), 所々: [b.始 + 番から(B, i + 1)] }; }
    if (b.種 === '引用') { if (!i) return 種を替える(文, m, m, '本文'); L.字 = L.字.slice(0, -1); 品 = [品に(L), 品に(段落に([]))]; return 組む(文, 並, k, k, 品, [[1, 0]]); }
    if (b.種 === '箇条') {
      if (!B.字.length) return 字下げ(文, m, -1) || 種を替える(文, m, m, '本文');
      var 行 = 改数(見える(L.字)); L.頭々 = B.頭々.slice(0, 行 + 1); R.頭々 = [次の頭(B.頭々[0])].concat(B.頭々.slice(行 + 1)); 品 = [品に(L), 品に(R)]; return 番号を直す(組む(文, 並, k, k, 品, [[1, R.頭々[0].length]]));
    }
    if (b.種 === '見出し' && L.字.length) R = R.字.length ? R : 段落に([]); else if (b.種 === '見出し') L = 段落に([]);
    品 = [品に(L), 品に(R)]; return 組む(文, 並, k, k, 品, [[1, (R.頭々[0] || '').length]]);
  }
  // 段の中の改行（Shift+Enter）。終わりなら ふつうの改行と同じ
  function 中の改行(文, m) {
    var 並 = 並べる(文), k = 段の番(並, m), b = 並[k], B = b && 書ける種(b.種) && 読む(文.slice(b.始, b.終), b.種); if (!B) return null; var i = 番へ(B, m - b.始);
    if (b.種 !== '符' && b.種 !== '引用' && (b.種 === '見出し' || !見える(B.字.slice(i)).split('\n')[0].trim() || !見える(B.字.slice(0, i)).split('\n').pop().trim())) return 改行(文, m);
    B.字.splice(i, 0, { c: '\n', 印: [] }); B.頭々.splice(改数(見える(B.字.slice(0, i))) + 1, 0, b.種 === '引用' ? '> ' : b.種 === '箇条' ? '  ' : ''); return { 文: 文.slice(0, b.始) + 書く(B) + 文.slice(b.終), 所々: [b.始 + 番から(B, i + 1)] };
  }
  // ---- 段の頭で消す: 箇条・見出し・引用は ふつうの文に。ふつうの文は 前の段につなぐ
  function 頭で消す(文, m) {
    var 並 = 並べる(文), k = 段の番(並, m), b = 並[k]; if (!b || !書ける種(b.種) || b.種 === '符') return null; var B = 読む(文.slice(b.始, b.終), b.種); if (番へ(B, m - b.始) > 0) return null;
    if (b.種 === '箇条') return 字下げ(文, m, -1) || 種を替える(文, m, m, '本文'); if (b.種 === '見出し' || b.種 === '引用') return 種を替える(文, m, m, '本文');
    return つなぐ(文, 並, k);
  }
  function つなぐ(文, 並, k) { // 段 k を 前の段の終わりへ
    var b = 並[k], 前 = 並[k - 1]; if (!前) return b.種 === '空' && 並.length > 1 ? 組む(文, 並, k, k, [], []) && Object.assign(組む(文, 並, k, k, [], []), { 所々: [0] }) : null;
    if (前.種 === '空') { var o = 組む(文, 並, k - 1, k, [{ 種: b.種, 生: 文.slice(b.始, b.終) }], [[0, 0]]), B0 = 読む(文.slice(b.始, b.終), b.種); return { 文: o.文, 所々: [o.所々[0] + (B0 ? 番から(B0, 0) : 0)] }; }
    if (!書ける種(前.種) || 前.種 === '符') { // 表・線・絵の下: 空の段なら消す。線と絵は 線と絵の方を消す
      if (b.種 === '空') { var y = 組む(文, 並, k, k, [], []); return { 文: y.文, 所々: [前.終] }; }
      if (前.種 === '線') { var w = 組む(文, 並, k - 1, k, [{ 種: b.種, 生: 文.slice(b.始, b.終) }], [[0, 0]]); return w; } return { 文: 文, 所々: [前.終] };
    }
    var P = 読む(文.slice(前.始, 前.終), 前.種), B = 読む(文.slice(b.始, b.終), b.種); if (!B) return null; var 長 = P.字.length; P.字 = P.字.concat(B.字.map(function (x) { return P.種 === '見出し' && x.c === '\n' ? { c: ' ', 印: x.印 } : x; })); if (P.種 !== '見出し') P.頭々 = P.頭々.concat(B.頭々.slice(1).map(function () { return P.種 === '引用' ? '> ' : P.種 === '箇条' ? '  ' : ''; }));
    var 位 = 番から(P, 長); return 番号を直す(組む(文, 並, k - 1, k, [品に(P)], [[0, 位]]));
  }
  function 尻で消す(文, m) { // Delete: 次の段を ここへ
    var 並 = 並べる(文), k = 段の番(並, m), b = 並[k], 次 = 並[k + 1]; if (!b || !次 || !書ける種(b.種) || b.種 === '符') return null; var B = 読む(文.slice(b.始, b.終), b.種); if (番へ(B, m - b.始) < B.字.length) return null;
    if (次.種 === '空') { var y = 組む(文, 並, k + 1, k + 1, [], []); return { 文: y.文, 所々: [m] }; }
    if (b.種 === '空') { var o = 組む(文, 並, k, k + 1, [{ 種: 次.種, 生: 文.slice(次.始, 次.終) }], [[0, 0]]), N = 読める(文, 次); return { 文: o.文, 所々: [o.所々[0] + (N ? 番から(N, 0) : 0)] }; }
    if (!書ける種(次.種) || 次.種 === '符') return { 文: 文, 所々: [m] }; return つなぐ(文, 並, k + 1);
  }
  function 読める(文, b) { return b && 書ける種(b.種) ? 読む(文.slice(b.始, b.終), b.種) : null; }
  // ---- 選んだ所を消す（段をまたいでよい）。表・線・絵は、まるごと中に入っていれば消える
  function 範囲を消す(文, s, e) {
    if (s > e) { var t = s; s = e; e = t; } var 並 = 並べる(文), a = 段の番(並, s), z = 段の番(並, e), A = 読める(文, 並[a]), Z = 読める(文, 並[z]); if (s === e || !並.length) return { 文: 文, 所々: [s] };
    if (a === z) { if (!A) return { 文: 文, 所々: [s] }; var i = 番へ(A, s - 並[a].始), j = 番へ(A, e - 並[a].始), 前改 = 改数(見える(A.字.slice(0, i))), 中改 = 改数(見える(A.字.slice(i, j))); A.字.splice(i, j - i); A.頭々.splice(前改 + 1, 中改); return 組む(文, 並, a, a, [品に(掃除か(A))], [[0, 番から(A, i)]]); }
    if (!A && s >= 並[a].終) { a++; A = null; } else if (!A) A = 段落に([]); // 前の島のうしろから → 島は残す
    var 島残 = !Z && e <= 並[z].始; if (島残) { z--; Z = null; }
    if (a > z) return { 文: 文, 所々: [s] };
    var L = A && s >= 並[a].始 ? 切る(A, 0, 番へ(A, s - 並[a].始)) : 段落に([]), R = Z ? Z.字.slice(番へ(Z, Math.max(0, e - 並[z].始))) : []; if (L.種 === '符' && R.length) R = R.map(function (x) { return { c: x.c, 印: [] }; });
    var 長 = L.字.length; L.字 = L.字.concat(L.種 === '見出し' ? R.map(function (x) { return x.c === '\n' ? { c: ' ', 印: x.印 } : x; }) : R); L.頭々 = L.頭々.slice(0, 1 + 改数(見える(L.字.slice(0, 長)))); return 番号を直す(組む(文, 並, a, z, [品に(L)], [[0, 番から(L, 長)]]));
  }
  function 掃除か(B) { if (B.種 !== '符') 掃除(B.字); return B; }

  // ---- 形: 見出し・本文・箇条…（選んだ段ぜんぶ）
  var 形の頭 = { 見出し: '## ', 小見出し: '### ', 箇条書き: '- ', チェック: '- [ ] ', 番号: '1. ', 引用: '> ', 本文: '' };
  function 形は(生, 種) { return 種 === '見出し' ? (/^#{1,2}\s/.test(生) ? '見出し' : '小見出し') : 種 === '箇条' ? (/^\s*([-*+]|\d+[.)])\s+\[[ xX]\]/.test(生) ? 'チェック' : /^\s*\d/.test(生) ? '番号' : '箇条書き') : 種 === '引用' ? '引用' : 種 === '段落' || 種 === '空' ? '本文' : ''; }
  function 種を替える(文, s, e, 形) {
    var 並 = 並べる(文), a = 段の番(並, Math.min(s, e)), z = 段の番(並, Math.max(s, e)), 品 = [], 所 = [], 点 = [s, e], 番 = 0, 並ぶ = /^(箇条書き|チェック|番号)$/.test(形);
    for (var k = a; k <= z; k++) {
      var b = 並[k], 生 = 文.slice(b.始, b.終), B = 読める(文, b), 初 = 品.length; if (!B || b.種 === '符' || (b.種 === '空' && a !== z)) { 品.push({ 種: b.種, 生: 生 }); 点.forEach(function (p, n) { if (段の番(並, p) === k) 所[n] = [初, Math.max(0, p - b.始)]; }); continue; }
      var 番々 = 点.map(function (p) { return 段の番(並, p) === k ? 番へ(B, p - b.始) : -1; }), 切々 = 並ぶ && b.種 !== '箇条' ? 行で切る(B.字) : [[0, B.字]], 字下 = 並ぶ && b.種 === '箇条' ? /^\s*/.exec(B.頭々[0])[0] : '';
      切々.forEach(function (x) { var N = { 種: { 見出し: '見出し', 小見出し: '見出し', 引用: '引用', 本文: '段落' }[形] || '箇条', 頭々: [字下 + (形 === '番号' ? ++番 + '. ' : 形の頭[形])], 前: '', 閉: null, 字: 形 === '見出し' || 形 === '小見出し' ? x[1].map(function (y) { return y.c === '\n' ? { c: ' ', 印: y.印 } : y; }) : x[1] }; 番々.forEach(function (i, n) { if (i >= x[0] && i <= x[0] + x[1].length) 所[n] = [品.length, 番から(N, i - x[0])]; }); 品.push(品に(N)); });
    }
    return 番号を直す(組む(文, 並, a, z, 品, 所));
  }
  function 行で切る(字) { var 出 = [[0, []]]; 字.forEach(function (x, i) { if (x.c === '\n') 出.push([i + 1, []]); else 出[出.length - 1][1].push(x); }); return 出; }
  function 字下げ(文, m, 向, 終) { // 箇条を 1つ深く・浅く。できなければ null
    var 並 = 並べる(文), a = 段の番(並, m), z = 段の番(並, 終 == null ? m : 終), 替 = 0, 所 = [m, 終 == null ? m : 終];
    for (var k = z; k >= a; k--) { var b = 並[k], h = b.種 === '箇条' && /^([ \t]*)/.exec(文.slice(b.始, b.終))[1]; if (h === false) continue; if (向 > 0) { var 前 = 並[k - 1], 前下 = 前 && 前.種 === '箇条' ? /^[ \t]*/.exec(文.slice(前.始))[0].length : -2; if (h.length > 前下 && k === a) continue; 文 = 文.slice(0, b.始) + '  ' + 文.slice(b.始); 替++; 所 = 所.map(function (s) { return s >= b.始 ? s + 2 : s; }); } else if (h) { var n = h.charAt(0) === '\t' ? 1 : Math.min(2, h.length); 文 = 文.slice(0, b.始) + 文.slice(b.始 + n); 替++; 所 = 所.map(function (s) { return s >= b.始 + n ? s - n : s; }); } }
    return 替 ? 番号を直す({ 文: 文, 所々: 所 }) : null;
  }

  // ---- 太字・ペン・色・消し線。範囲の中が ぜんぶ付いていれば はずす。物 = 段か マス { 始, B, 書く() }
  function 印を付ける(B, i, j, 種, 値, はずす) {
    while (i < j && /\s/.test(B.字[i].c)) i++; while (j > i && /\s/.test(B.字[j - 1].c)) j--; var 新 = はずす ? null : 印を(種, 値);
    for (var k = i; k < j; k++) { var x = B.字[k], 印 = x.印.filter(function (m) { return m.種 !== 種; }), p = 0; if (新 && !x.印.some(function (m) { return m.種 === '式'; })) { while (p < 印.length && 格[印[p].種] < 格[種]) p++; 印 = 印.slice(0, p).concat([新], 印.slice(p)); } B.字[k] = { c: x.c, 印: 印, 原: x.原 }; }
    if (B.種 !== '符') 掃除(B.字); return B;
  }
  function 付いているか(a, 種, 値) { var b = a.filter(function (x) { return !/\s/.test(x.c); }); return b.length > 0 && b.every(function (x) { return x.印.some(function (m) { return m.種 === 種 && (値 == null || m.値 === 値); }); }); }
  function 飾る(文, s, e, 種, 値) { // 値 = 色の名。色の '' は はずす
    if (s > e) { var t = s; s = e; e = t; } var マ = マスを探す(文, s), 物 = []; if (マ && e <= マ.終) 物.push({ 始: マ.始, 終: マ.終, B: 読むマス(文.slice(マ.始, マ.終)) });
    else 並べる(文).forEach(function (b) { if (b.終 < s || b.始 > e || b.種 === '符') return; var B = 読める(文, b); if (B) 物.push({ 始: b.始, 終: b.終, B: B }); else if (b.種 === '表') 表を読む(文.slice(b.始, b.終)).行.forEach(function (r) { r.マス.forEach(function (c) { var 甲 = b.始 + c.始, 乙 = b.始 + c.終; if (甲 >= s && 乙 <= e) 物.push({ 始: 甲, 終: 乙, B: 読むマス(文.slice(甲, 乙)) }); }); }); });
    物.forEach(function (x) { x.i = s <= x.始 ? 0 : 番へ(x.B, s - x.始); x.j = e >= x.終 ? x.B.字.length : 番へ(x.B, e - x.始); }); 物 = 物.filter(function (x) { return x.j > x.i; }); if (!物.length) return null;
    var 全 = /^(色|寄|面)$/.test(種) ? !値 : 物.every(function (x) { return !見える(x.B.字.slice(x.i, x.j)).trim() || 付いているか(x.B.字.slice(x.i, x.j), 種, 値); }), 所 = [0, 0], 出 = 文;
    物.slice().reverse().forEach(function (x, n) { var 初 = n === 物.length - 1, 末 = n === 0; 印を付ける(x.B, x.i, x.j, 種, 値, 全); var 新 = (x.B.マス ? マスを書く : 書く)(x.B), 差 = 新.length - (x.終 - x.始); 出 = 出.slice(0, x.始) + 新 + 出.slice(x.終); if (!末) 所[1] += 差; if (末) 所[1] = x.始 + 番から(x.B, x.j); if (初) 所[0] = x.始 + 番から(x.B, x.i); });
    if (マ) 所 = 所; return { 文: 出, 所々: 所, 付けた: !全 };
  }

  // ================= 打った字: 見えている字の 前と後をくらべて、同じ所だけを替える
  //  尻 = 打ったあとのカーソルの場所（見える字で数える）。予 = 次に打つ字に付ける印 { 太: true|false, 色: 'red'|'' … }
  function 打った字(B, 後, 尻, 予) {
    var 前 = 見える(B.字); 後 = 後.replace(/\u00a0/g, function (c, i) { return 前.charAt(i) === c ? c : ' '; }).replace(/[\u200b\ufeff]/g, ''); if (前 === 後) return null;
    var 短 = Math.min(前.length, 後.length), z = 0, a = 0, 限 = 尻 == null ? 短 : Math.min(短, Math.max(0, 後.length - 尻)); while (z < 限 && 前.charCodeAt(前.length - 1 - z) === 後.charCodeAt(後.length - 1 - z)) z++; while (a < 短 - z && 前.charCodeAt(a) === 後.charCodeAt(a)) a++;
    if (尻 != null && 前.slice(0, a) + 後.slice(a, 後.length - z) + 前.slice(前.length - z) !== 後) return 打った字(B, 後, null, 予);
    var 旧 = B.字.slice(a, 前.length - z), 左 = B.字[a - 1], 右 = B.字[前.length - z], 元 = 旧[0] || (左 && 左.c !== '\n' ? 左 : 右) || { 印: [] };
    var 印 = 元.印.filter(function (m) { return 旧.length || (m.種 !== '先' && m.種 !== '式') || (左 && 右 && 左.印.indexOf(m) >= 0 && 右.印.indexOf(m) >= 0); });
    if (予) Object.keys(予).forEach(function (種) { 印 = 印.filter(function (m) { return m.種 !== 種; }); if (予[種]) { var p = 0; while (p < 印.length && 格[印[p].種] < 格[種]) p++; 印 = 印.slice(0, p).concat([印を(種, 予[種] === true ? undefined : 予[種])], 印.slice(p)); } });
    var 入 = 後.slice(a, 後.length - z).split('').map(function (c, i) { if (c === '\uFFFC') return 旧.filter(function (x) { return x.原; })[0] || { c: '', 印: [] }; if (B.マス) c = c === '|' ? '｜' : c === '\n' ? '\n' : c; else if (B.種 !== '符' && c === '|' && (a + i === 0 || 後.charAt(a + i - 1) === '\n')) c = '｜'; var x = { c: c, 印: B.種 === '符' ? [] : 印 }; if (B.マス && c === '\n') x.原 = '<br>'; return x; }).filter(function (x) { return x.c; });
    var 字 = B.字.slice(0, a).concat(入, B.字.slice(前.length - z)), 新B = Object.assign({}, B, { 字: 字 }); if (B.マス && !B.字.length) { 新B.頭 = ' '; 新B.尾 = ' '; } if (!B.マス && B.頭々.length > 1) { var 前改 = 改数(前.slice(0, a)); 新B.頭々 = B.頭々.slice(0, 前改 + 1).concat(入.filter(function (x) { return x.c === '\n'; }).map(function () { return B.種 === '引用' ? '> ' : B.種 === '箇条' ? '  ' : ''; }), B.頭々.slice(前改 + 1 + 改数(見える(旧)))); }
    var 前頭 = !B.マス && /^(段落|空)$/.test(B.種) && /^(?:[-*+]|\d{1,3}[.)]|#{1,3}|>)\s/.exec(後); if (前頭 && a + 入.length === 前頭[0].length) 字.slice(0, 前頭[0].length).forEach(function (x) { x.印 = []; }); // 行の頭の - や 1. は 太字の続きでも 箇条になる
    if (B.種 !== '符') 掃除(字); return { B: 新B, 尻: a + 入.length, 字: 見える(入), 入った: 入.length };
  }

  // ================= 表
  var 区の形 = /^\s*\|[\s:|-]+\|?\s*$/;
  function 表を読む(生) { // { 行: [{ 始, 終, 区, マス: [{始, 終}] }], 見: 区でない行, 幅 }（場所は 生 の中）
    var p = 0, 行 = 生.split('\n').map(function (l, n) {
      var o = { 始: p, 終: p + l.length, 区: 区の形.test(l) && /-/.test(l) && (n === 1 || /---|:-|-:/.test(l)), マス: [] }, i = /^\s*\|?/.exec(l)[0].length, 頭 = i; for (; i < l.length; i++) { if (l.charAt(i) === '\\') { i++; continue; } if (l.charAt(i) === '|') { o.マス.push({ 始: p + 頭, 終: p + i }); 頭 = i + 1; } } if (l.slice(頭).trim() || !o.マス.length) o.マス.push({ 始: p + 頭, 終: p + l.length }); p += l.length + 1; return o;
    }), 見 = 行.filter(function (r) { return !r.区; });
    return { 行: 行, 見: 見, 幅: Math.max.apply(null, 見.map(function (r) { return r.マス.length; }).concat([1])), 題: 行.length > 1 && 行[1].区 };
  }
  function 読むマス(生) {
    var h = /^\s*/.exec(生)[0], 体 = 生.slice(h.length), t = /\s*$/.exec(体)[0]; 体 = 体.slice(0, 体.length - t.length); if (!体) { t = h.slice(1); h = h.slice(0, 1); }
    var 字 = []; 体.split(/(<br\s*\/?>|\\\|)/i).forEach(function (x, n) { if (n % 2) 字.push(x === '\\|' ? { c: '|', 印: [], 原: x } : { c: '\n', 印: [], 原: x }); else if (x) 字 = 字々に(x, [], 字); }); return { マス: true, 種: 'マス', 頭: h, 尾: t, 字: 字 };
  }
  function マスを書く(B, 図) { var 足 = { 頭: [], 尻: [] }, h = B.頭, t = B.尾, s = 字を書く(B.字, 足); if (図) { 図.元 = h.length; 図.頭 = 足.頭.map(function (x) { return x + h.length; }); 図.尻 = 足.尻.map(function (x) { return x + h.length; }); } return h + s + t; }
  function マスを探す(文, m) { // その場所が 表のマスの中なら { 始, 終, 表, r, c }
    var 並 = 並べる(文), b = 並[段の番(並, m)]; if (!b || b.種 !== '表' || m < b.始) return null; var T = 表を読む(文.slice(b.始, b.終)); for (var r = 0; r < T.見.length; r++) for (var c = 0; c < T.見[r].マス.length; c++) { var x = T.見[r].マス[c]; if (m - b.始 >= x.始 && m - b.始 <= x.終) return { 始: b.始 + x.始, 終: b.始 + x.終, 表: b, r: r, c: c }; } return null;
  }
  function 表の字(生) { return 表を読む(生).見.map(function (r) { return r.マス.map(function (c) { return 生.slice(c.始, c.終).trim(); }); }); }
  function 平ら(s) { return 見える(読むマス(s).字).trim(); }
  function 表に(字, 元) { // [[マス…]…] → 表の字。元 = 前の表（題の行と 寄せ方を引きつぐ）
    var T = 元 ? 表を読む(元) : null, 幅 = Math.max.apply(null, 字.map(function (r) { return r.length; }).concat([1])), 区 = T && T.題 ? 元.slice(T.行[1].始, T.行[1].終).replace(/^\s*\||\|\s*$/g, '').split('|') : null;
    function 線(r) { return '|' + r.map(function (x) { return x ? ' ' + x + ' ' : '  '; }).join('|') + '|'; } var 出 = 字.map(function (r) { r = r.slice(); while (r.length < 幅) r.push(''); return 線(r); });
    if (!T || T.題) 出.splice(1, 0, '|' + 字[0].concat(繰('x', 幅).split('')).slice(0, 幅).map(function (x, i) { return 区 && 区[i] != null ? 区[i] : '---'; }).join('|') + '|'); return 出.join('\n');
  }
  function 数に(s) {
    var t = String(s || '').normalize('NFKC').replace(/[\s,]/g, ''), m = /^([¥$€]?)([-−▲△]?)([¥$€]?)(\d+(?:\.\d+)?)(円|万円|千円|個|人|名|枚|本|冊|回|点|分|時間|日|kg|g|km|m|%)?$/.exec(t); if (!m) return null;
    return { 値: (m[2] ? -1 : 1) * parseFloat(m[4]), 位: (m[4].split('.')[1] || '').length, 頭: m[1] || m[3], 尾: m[5] || '', 点: /[,，]/.test(s) };
  }
  function 足し算(列) { // ['1,200円', '300円'] → '1,500円'。数が無ければ ''
    var a = 列.map(function (s) { return 数に(平ら(s)); }).filter(Boolean); if (!a.length) return ''; var 位 = Math.max.apply(null, a.map(function (x) { return x.位; })), 和 = a.reduce(function (p, x) { return p + x.値; }, 0), 字 = Math.abs(和).toFixed(位), 点 = a.some(function (x) { return x.点; }) || (Math.abs(和) >= 1000 && !a.some(function (x) { return Math.abs(x.値) >= 1000; }));
    if (点) 字 = 字.replace(/^\d+/, function (n) { return n.replace(/\B(?=(\d{3})+(?!\d))/g, ','); }); function 揃(k) { return a.every(function (x) { return x[k] === a[0][k]; }) ? a[0][k] : ''; } return (和 < 0 ? '-' : '') + 揃('頭') + 字 + 揃('尾');
  }
  function 合計の所(字, 題) { var 尾 = 字[字.length - 1], 行 = 字.length > (題 ? 2 : 1) && 平ら(尾[0]) === '合計', 列 = 題 && 字[0].length > 2 && 平ら(字[0][字[0].length - 1] || '') === '合計'; return { 行: 行, 列: 列 }; }
  function 縦の和(字, c, 題) { return 足し算(字.slice(題 ? 1 : 0, -1).map(function (r) { return r[c] || ''; })); }
  function 横の和(r) { return 足し算(r.slice(1, -1)); }
  // 合計の行・列は 生きている: 前の数と合っていた合計だけを、新しい数に替える（手で入れた ちがう数には さわらない）
  function 合計を合わせる(前生, 後生) {
    var T = 表を読む(後生), 前 = 表の字(前生), 後 = 表の字(後生), w = 合計の所(後, T.題), 替 = [], 新 = 後.map(function (r) { return r.slice(); }), 同形 = 前.length === 後.length; if (!同形 || (!w.行 && !w.列)) return 後生; var 末 = 後.length - 1, r, c;
    if (w.列) for (r = 1; r < 後.length - (w.行 ? 1 : 0); r++) { var k = 後[0].length - 1; if (平ら((前[r] || [])[k] || '') === 横の和(前[r]) && 平ら(後[r][k] || '') === 平ら(前[r][k] || '')) { while (新[r].length <= k) 新[r].push(''); 新[r][k] = 横の和(後[r]); } }
    if (w.行) for (c = 1; c < T.幅; c++) if (平ら(前[末][c] || '') === 縦の和(前, c, T.題) && 平ら(後[末][c] || '') === 平ら(前[末][c] || '')) { while (新[末].length <= c) 新[末].push(''); 新[末][c] = 縦の和(新, c, T.題); }
    for (r = 0; r < 新.length; r++) for (c = 0; c < 新[r].length; c++) if ((後[r][c] || '') !== 新[r][c]) 替.push([r, c]); if (!替.length) return 後生; 替.reverse().forEach(function (x) { 後生 = マスへ(後生, x[0], x[1], 新[x[0]][x[1]] ? ' ' + 新[x[0]][x[1]] + ' ' : '  '); }); return 後生;
  }
  function マスへ(生, r, c, 字) { // 1マスだけ替える（ほかは1字も変えない）。その行に足りないマスは 足す
    var 行 = 表を読む(生).見[r]; if (!行) return 生; if (行.マス[c]) return 生.slice(0, 行.マス[c].始) + 字 + 生.slice(行.マス[c].終); var l = 生.slice(行.始, 行.終).replace(/\s*$/, ''); if (!/\|$/.test(l)) l += ' |'; for (var k = 行.マス.length; k < c; k++) l += '  |'; return 生.slice(0, 行.始) + l + 字 + '|' + 生.slice(行.終);
  }
  // 表の形を替える → { 生, r, c }（r, c = カーソルを置くマス）
  function 表の手(生, 手, r, c, 荷) {
    var T = 表を読む(生), 字 = 表の字(生), 幅 = T.幅, w = 合計の所(字, T.題), 元 = 生; 字.forEach(function (x) { while (x.length < 幅) x.push(''); }); function 空行() { return 繰('x', 幅).split('').map(function () { return ''; }); } var 寄 = T.題 ? 生.slice(T.行[1].始, T.行[1].終).replace(/^\s*\||\|\s*$/g, '').split('|') : null;
    function 寄せ(f) { if (寄) { while (寄.length < 幅) 寄.push('---'); f(寄); } } function 出(r2, c2) { var s = 表に(字); if (!T.題) s = s.split('\n').filter(function (l, i) { return i !== 1; }).join('\n'); else { var L = s.split('\n'); L[1] = '|' + 寄.slice(0, 字[0].length).concat(繰('x', Math.max(0, 字[0].length - 寄.length)).split('').map(function () { return '---'; })).join('|') + '|'; s = L.join('\n'); } return { 生: s, r: r2, c: c2 }; }
    if (手 === '下に行' ||手 === '上に行') { var 所 = 手 === '下に行' ? r + 1 : r; if (所 === 0 && T.題) 所 = 1; if (w.行 && 所 >= 字.length) 所 = 字.length - 1; 字.splice(所, 0, 空行()); return 出(所, 手 === '下に行' && 荷 === '頭' ? 0 : c); }
    if (手 === '右に列' ||手 === '左に列') { var q = 手 === '右に列' ? c + 1 : c; if (w.列 && q >= 幅) q = 幅 - 1; 字.forEach(function (x) { x.splice(q, 0, ''); }); 寄せ(function (a) { a.splice(q, 0, '---'); }); return 出(r, q); }
    if (手 === '行を消す') { if (字.length <= (T.題 ? 2 : 1)) return null; if (r === 0 && T.題) return null; 字.splice(r, 1); var o = 出(Math.min(r, 字.length - 1), c); o.生 = 合計を直に(o.生, 元); return o; }
    if (手 === '列を消す') { if (幅 <= 1) return null; 字.forEach(function (x) { x.splice(c, 1); }); 寄せ(function (a) { a.splice(c, 1); }); var o2 = 出(r, Math.min(c, 幅 - 2)); o2.生 = 合計を直に(o2.生, 元); return o2; }
    if (手 === '合計の行') { if (!w.行) 字.push(['合計'].concat(空行().slice(1))); var 末 = 字.length - 1; for (var k = 1; k < 幅; k++) 字[末][k] = 縦の和(字, k, T.題); return 出(末, c); }
    if (手 === '合計の列') { if (!T.題) return null; if (!w.列) { 字.forEach(function (x, i) { x.push(i ? '' : '合計'); }); 寄せ(function (a) { a.push('---'); }); } 字.forEach(function (x, i) { if (i && !(w.行 && i === 字.length - 1)) x[x.length - 1] = 横の和(x); }); if (w.行) 字[字.length - 1][字[0].length - 1] = 縦の和(字, 字[0].length - 1, true); return 出(r, 字[0].length - 1); }
    if (手 === '貼る') { 荷.forEach(function (x, i) { while (字.length <= r + i) 字.push(空行()); x.forEach(function (v, j) { 字.forEach(function (y) { while (y.length <= c + j) y.push(''); }); 字[r + i][c + j] = マス字(v); }); }); 幅 = 字[0].length; return 出(r + 荷.length - 1, c + 荷[荷.length - 1].length - 1); }
    return null;
  }
  function 合計を直に(生, 元) { // 行や列を消したあと: 消す前に合っていた合計だけ 足し直す
    var T = 表を読む(生), 字 = 表の字(生), w = 合計の所(字, T.題), 前 = 表の字(元), 前w = 合計の所(前, 表を読む(元).題), c, r; if (w.行 && 前w.行) { var 合 = 前[前.length - 1].slice(1).every(function (v, i) { return 平ら(v) === 縦の和(前, i + 1, T.題); }); if (合) for (c = 1; c < 字[0].length; c++) 生 = マスへ(生, 字.length - 1, c, ' ' + (縦の和(字, c, T.題) || '') + ' '); }
    if (w.列 && 前w.列) for (r = 1; r < 字.length - (w.行 ? 1 : 0); r++) 生 = マスへ(生, r, 字[0].length - 1, ' ' + (横の和(字[r]) || '') + ' '); return 生;
  }
  function マス字(s) { return String(s == null ? '' : s).replace(/\r/g, '').trim().replace(/\|/g, '｜').replace(/\n+/g, '<br>'); }
  // 貼る字が 表か（エクセル・スプレッドシートの写し = タブで区切った字）→ [[…]…] か null
  function 貼る表(平) { var t = String(平 || '').replace(/\r\n?/g, '\n').replace(/\n+$/, ''); if (t.indexOf('\t') < 0) return null; var 行 = [], 列 = [], 字 = '', 中 = false; for (var i = 0; i < t.length; i++) { var c = t.charAt(i); if (中) { if (c === '"') { if (t.charAt(i + 1) === '"') { 字 += '"'; i++; } else 中 = false; } else 字 += c; } else if (c === '"' && !字) 中 = true; else if (c === '\t') { 列.push(字); 字 = ''; } else if (c === '\n') { 列.push(字); 行.push(列); 列 = []; 字 = ''; } else 字 += c; } 列.push(字); 行.push(列); return 中 ? t.split('\n').map(function (l) { return l.split('\t'); }) : 行; }
  function 白い表(行, 列) { var a = []; for (var i = 0; i < 行; i++) a.push(繰('x', 列).split('').map(function () { return ''; })); return 表に(a); }

  // ---- 差しこむ: 字（1行なら 行の中に、いく行もなら 段として）
  function 差しこむ(文, m, 生) {
    生 = String(生).replace(/\r\n?/g, '\n').replace(/[\u200b\ufeff]/g, '').replace(/^\n+|\n+$/g, ''); if (!生) return null; var 並 = 並べる(文), k = 段の番(並, m), b = 並[k], B = 読める(文, b); if (!b) return { 文: 生, 所々: [生.length] };
    if (B && (B.種 === '符' || (生.indexOf('\n') < 0 && !(b.種 === '空' && 直し().行の種(生) !== '段落')))) { var i = 番へ(B, m - b.始), 入 = B.種 === '符' ? 生.split('').map(function (c) { return { c: c, 印: [] }; }) : 字々に(生); B = b.種 === '空' ? 段落に([]) : B; B.字 = B.字.slice(0, i).concat(入, B.字.slice(i)); return 組む(文, 並, k, k, [品に(掃除か(B))], [[0, 番から(B, i + 入.length)]]); }
    var 品 = [], i2 = B ? 番へ(B, m - b.始) : 0, L = B && 切る(B, 0, i2), R = B && 切る(B, i2), 割 = 直し().割る(生), 初; if (!B) 品.push({ 種: b.種, 生: 文.slice(b.始, b.終) }); else if (L.字.length) 品.push(品に(L));
    初 = 品.length; 品.push({ 種: 割.length ? 割[0].種 : '段落', 生: 生 }); if (R && R.字.length) { if (R.種 !== '箇条') R = 段落に(R.字); 品.push(品に(R)); }
    // 差しこむ物の終わりの種は 次の段との間に効く
    var o = 組む(文, 並, k, k, 品, [[初, 生.length]]); return o;
  }
  // 選んだ所の字 → { md, 平 }
  function 写す字(文, s, e) {
    if (s > e) { var t = s; s = e; e = t; } var マ = マスを探す(文, s); if (マ && e <= マ.終) { var M = 読むマス(文.slice(マ.始, マ.終)), a = M.字.slice(番へ(M, s - マ.始), 番へ(M, e - マ.始)); return { md: 字を書く(a), 平: 見える(a).replace(/\uFFFC/g, '') }; }
    var md = '', 平 = [], 前 = null, 並 = 並べる(文); 並.forEach(function (b, k) { if (b.終 < s || b.始 > e || (b.始 === e && k !== 段の番(並, s))) return; var B = 読める(文, b), 生, 字; if (B) { var i = s <= b.始 ? 0 : 番へ(B, s - b.始), j = e >= b.終 ? B.字.length : 番へ(B, e - b.始), C = 切る(B, i, j); if (i > 0) C = Object.assign({}, 段落に(C.字)); 生 = 書く(C); 字 = (b.種 === '箇条' && !i ? (/\d/.test(B.頭々[0]) ? B.頭々[0].trim() + ' ' : '・') : '') + 見える(C.字).replace(/\uFFFC/g, ''); } else { 生 = 文.slice(b.始, b.終); 字 = b.種 === '表' ? 表の字(生).map(function (r) { return r.map(平ら).join('\t'); }).join('\n') : ''; } md += (前 ? 間を(前.種, b.種, 文.slice(前.終, b.始)) : '') + 生; 平.push(字); 前 = b; });
    return { md: md, 平: 平.join('\n') };
  }

  var 芯 = { 字々に: 字々に, 見える: 見える, 字を書く: 字を書く, 読む: 読む, 書く: 書く, 番から: 番から, 番へ: 番へ, 並べる: 並べる, 組む: 組む, 段の番: 段の番, 改行: 改行, 中の改行: 中の改行, 頭で消す: 頭で消す, 尻で消す: 尻で消す, 範囲を消す: 範囲を消す, 種を替える: 種を替える, 形は: 形は, 字下げ: 字下げ, 飾る: 飾る, 付いているか: 付いているか, 打った字: 打った字, 表を読む: 表を読む, 読むマス: 読むマス, マスを書く: マスを書く, マスを探す: マスを探す, 表の字: 表の字, 表に: 表に, 数に: 数に, 足し算: 足し算, 合計を合わせる: 合計を合わせる, マスへ: マスへ, 表の手: 表の手, 貼る表: 貼る表, 白い表: 白い表, 差しこむ: 差しこむ, 写す字: 写す字, 書ける種: 書ける種, 平ら: 平ら, マス字: マス字, 間を: 間を, 番号を直す: 番号を直す };
  // 紙の外へ出す字: 字のそろえと 字の形の印だけ外す（太字や色は そのまま）
  芯.外への字 = function (文) { return String(文 == null ? '' : 文).replace(/<span align="(?:center|right)">|<\/span>|<bdi class="\w+">|<\/bdi>/g, ''); };
  if (typeof module === 'object' && module.exports) { module.exports = 芯; return; }

  // ================= 紙（画面）: 段の字を 打てる形に並べ、打った後を読み、押した・動いた を本物の字の操作に直す
  //  o = { 本: 紙の箱, 巻: 送る箱, 要(名, 組, 親, 字), 文(): 今の字, 段々(): 今の並び（並べる の答え）, 入れる(新しい字, わけ, まとめる印): 本物を替えて描く, 全部描く(), 歩(-1|1), 選んだ(所): 選びが変わった, 居る(b): 紙に居るか, 絵を(段, 字), 知(字), 貼る形(html) → Promise(md)?, 上限 }
  芯.紙 = function (o) {
    var 本 = o.本, 要 = o.要, 変換 = false, 溜 = [], 予 = null, 打時 = 0, 打組 = 0, 打数 = 0, 所 = null, 可 = true, 静 = 0, 打段 = null, 観 = new MutationObserver(function (r) { 溜 = 溜.concat(r); }), 色の字 = { red: 'var(--字の赤,#c81e1e)', blue: 'var(--字の青,#1d57c4)', green: 'var(--字の緑,#0f7a43)' };
    本.setAttribute('role', 'textbox'); 本.setAttribute('aria-multiline', 'true'); 本.setAttribute('aria-label', '紙'); 本.setAttribute('spellcheck', 'false'); 観.observe(本, { childList: true, characterData: true, subtree: true });
    function 見逃す() { 溜 = []; 観.takeRecords(); }
    function 打てる(b) { 可 = !!b; 本.setAttribute('contenteditable', 可 ? 'TRUE' : 'false'); Array.prototype.forEach.call(本.querySelectorAll('td,th'), function (e) { e.setAttribute('contenteditable', 可 ? 'TRUE' : 'false'); }); } // 大文字は わざと: 働きは true と同じで、横に払って戻る係（[contenteditable="true"] を避ける）が 紙の上でも効く
    打てる(true);

    // ---- 段を作る
    function 並べて入れる(host, B, 直) {
      var 積 = [{ e: host, m: null }], 溜字 = '', 溜直 = false, 図々 = 直 && 直.length ? 図を(B) : null;
      function 出す() { if (!溜字) return; var 親 = 積[積.length - 1].e; if (溜直) 要('span', 'ik-替', 親, 溜字); else 親.appendChild(document.createTextNode(溜字)); 溜字 = ''; }
      B.字.forEach(function (x, i) {
        var k = 0, 直か = !!図々 && 直.some(function (r) { return 図々.頭[i] < r[1] && 図々.尻[i] > r[0]; }); while (k + 1 < 積.length && k < x.印.length && (積[k + 1].m === x.印[k] || 同じ印(積[k + 1].m, x.印[k]))) k++;
        if (積.length - 1 > k || x.印.length > k || 直か !== 溜直) 出す(); 溜直 = 直か; while (積.length - 1 > k) 積.pop();
        while (積.length - 1 < x.印.length) { var m = x.印[積.length - 1], e = 要({ 太: 'b', ペン: 'mark', 消: 's', 式: 'code' }[m.種] || 'span', m.種 === '先' ? 'ik-先' : '', 積[積.length - 1].e); if (m.種 === '色') { e.style.color = 色の字[m.値]; } if (m.種 === '寄') host.style.textAlign = m.値; if (m.種 === '面' && 世.字の面) 世.字の面(e, m.値); if (m.種 === '先') e.title = m.値; 積.push({ e: e, m: m }); }
        if (x.原 && x.c === '\uFFFC') { 出す(); var w = /^\[\[/.test(x.原), t = w ? x.原.slice(2, -2) : '', p = 要('span', 'ik-片' + (!w && B.字.length === 1 ? ' ik-画' : ''), 積[積.length - 1].e, w ? '🔗 ' + (t.split('|')[1] || t.split('#')[0]) : '🖼 ' + (/^!\[\[/.test(x.原) ? x.原.slice(3, -2) : '画像の場所: ' + ((/\[([^\]]*)\]/.exec(x.原) || [])[1] || '画像') + (/\(https:/.test(x.原) ? '（note に入っている画像）' : ''))); p.setAttribute('contenteditable', 'false'); p.setAttribute('data-原', x.原); if (!w && 世.紙の絵) 世.紙の絵(p, x.原); }
        else 溜字 += x.c;
      });
      出す(); if (!B.字.length || B.字[B.字.length - 1].c === '\n') 要('br', '', host);
    }
    function 段を作る(b, 生, 直) {
      var e = 要('div', 'ik-段'), B = 書ける種(b.種) ? 読む(生, b.種) : null, h; e.setAttribute('data-種', b.種); if (直 && 直.length) e.setAttribute('data-直し', ''); e.__生 = 生; e.__種 = b.種; e.__B = B;
      if (B) {
        if (b.種 === '箇条') {
          var m = 箇頭.exec(生), 行 = 要('div', 'ik-箇', e), 済 = /\[([ xX])\]/.exec(m[0]); 行.style.marginLeft = Math.min(5, Math.floor(m[1].replace(/\t/g, '  ').length / 2)) * 22 + 'px';
          if (済) { var 四 = 要('button', 'ik-四角', 行, 済[1] === ' ' ? '☐' : '☑'); 四.type = 'button'; 四.setAttribute('contenteditable', 'false'); 四.setAttribute('aria-label', 済[1] === ' ' ? '済みにする' : 'まだに戻す'); } else 行.setAttribute('data-点', /\d/.test(m[2]) ? m[2] : '・'); h = 要('div', '', 行);
        } else h = 要(b.種 === '見出し' ? (/^#{1,2}\s/.test(生) ? 'h3' : 'h4') : b.種 === '引用' ? 'blockquote' : b.種 === '符' ? 'pre' : 'p', '', e);
        h.setAttribute('data-字', ''); 並べて入れる(h, B, 直); return e;
      }
      if (b.種 === '表') {
        var 箱 = 要('div', 'ik-横', e), tb = 要('tbody', '', 要('table', '', 箱)), T = e.__T = 表を読む(生); 箱.setAttribute('contenteditable', 'false');
        T.見.forEach(function (r, n) { var tr = 要('tr', '', tb); for (var c = 0; c < T.幅; c++) { var x = r.マス[c], td = 要(n === 0 && T.題 ? 'th' : 'td', '', tr), M = 読むマス(x ? 生.slice(x.始, x.終) : ''); td.setAttribute('data-字', ''); td.setAttribute('contenteditable', 可 ? 'TRUE' : 'false'); if (n && 数に(見える(M.字))) td.setAttribute('data-数', ''); td.__マ = [n, c]; td.__B = M; 並べて入れる(td, M, null); } });
        return e;
      }
      var 島 = 要(b.種 === '線' ? 'hr' : 'pre', '', e, b.種 === '線' ? undefined : 生.replace(/^---\n|\n---$/g, '')); 島.setAttribute('contenteditable', 'false'); if (b.種 === '頭書き') 島.style.opacity = '.6'; return e;
    }
    // 出ている段を、新しい形に合わせる（ちがう所だけ。表は 打っているマスを残す＝キーボードが閉じない）。替えたら true
    function 属を写す(e, 新) { Array.prototype.slice.call(e.attributes).forEach(function (a) { if (!新.hasAttribute(a.name) && !/^data-(ここ|ふ)$/.test(a.name)) e.removeAttribute(a.name); }); Array.prototype.forEach.call(新.attributes, function (a) { if (e.getAttribute(a.name) !== a.value) e.setAttribute(a.name, a.value); }); }
    function 子が同じ(e, 新) { if (e.childNodes.length !== 新.childNodes.length) return false; for (var i = 0; i < e.childNodes.length; i++) if (!e.childNodes[i].isEqualNode(新.childNodes[i])) return false; return true; }
    function 整える(e) {
      var 新 = 段を作る({ 種: e.__種 }, e.__生, null), 替 = false; e.normalize();
      if (e.__種 === '表' && e.querySelector('tbody')) {
        var A = e.querySelector('tbody'), Z = 新.querySelector('tbody'), i, k; while (A.rows.length > Z.rows.length) { A.lastChild.remove(); 替 = true; }
        for (i = 0; i < Z.rows.length; i++) { var 甲 = A.rows[i], 乙 = Z.rows[i]; if (!甲) { A.appendChild(乙.cloneNode(false)); 甲 = A.rows[i]; 替 = true; } while (甲.cells.length > 乙.cells.length) { 甲.lastChild.remove(); 替 = true; } for (k = 0; k < 乙.cells.length; k++) { var p = 甲.cells[k], q = 乙.cells[k]; if (!p || p.tagName !== q.tagName) { p = q.cloneNode(true); if (甲.cells[k]) 甲.replaceChild(p, 甲.cells[k]); else 甲.appendChild(p); 替 = true; } else { 属を写す(p, q); if (!子が同じ(p, q)) { p.textContent = ''; while (q.firstChild) p.appendChild(q.firstChild); 替 = true; } } p.__マ = q.__マ; p.__B = q.__B; } }
        e.__T = 新.__T;
      } else { 属を写す(e, 新); if (!子が同じ(e, 新)) { e.textContent = ''; while (新.firstChild) e.appendChild(新.firstChild); 替 = true; } e.__B = 新.__B; e.__T = 新.__T; }
      見逃す(); return 替;
    }

    // ---- 画面の場所 ⇄ 本物の場所
    function 末か(host, x) { for (var n = x; n && n !== host; n = n.parentNode) for (var s = n.nextSibling; s; s = s.nextSibling) if (s.nodeType === 3 ? s.data.length : s.nodeType === 1) return false; return true; }
    function 歩く(host, f) { (function 中(x) { for (var c = x.firstChild; c; c = c.nextSibling) { if (c.nodeType === 3) { if (c.data.length && f(c, c.data.length) === false) return false; } else if (c.nodeType === 1) { if (c.hasAttribute('data-原')) { if (f(c, 1) === false) return false; } else if (c.tagName === 'BR') { if (!末か(host, c) && f(c, 1) === false) return false; } else if (中(c) === false) return false; } } })(host); }
    function 見え(host) { var s = ''; 歩く(host, function (x) { s += x.nodeType === 3 ? x.data : x.tagName === 'BR' ? '\n' : '\uFFFC'; }); return s; }
    function 数える(host, n, off) { var r = document.createRange(), k = 0; try { r.setStart(host, 0); r.setEnd(n, off); } catch (e) { return 0; } 歩く(host, function (x, 長) { if (x === n) { k += Math.min(off, 長); return false; } var c = r.comparePoint(x.nodeType === 3 ? x : x.parentNode, x.nodeType === 3 ? 0 : Array.prototype.indexOf.call(x.parentNode.childNodes, x) + 1); if (c > 0 || (x.nodeType === 3 && c === 0 && r.endContainer === x)) return false; if (x.nodeType === 1 && x.contains(n)) return false; k += 長; }); return k; }
    function 段は(n) { n = n && n.nodeType !== 1 ? n.parentNode : n; var e = n && n.closest && n.closest('.ik-段'); return e && 本.contains(e) ? e : null; }
    function 所から(n, off) {
      if (n === 本) { var c = 本.childNodes[off], 前 = false; if (!段は(c)) { c = 本.childNodes[off - 1]; 前 = true; } while (c && !段は(c)) c = c.previousSibling; if (!c) return null; n = c; off = 前 ? c.childNodes.length : 0; }
      var e = 段は(n); if (!e || e.__番 == null) return null; var b = o.段々()[e.__番], h = (n.nodeType === 1 ? n : n.parentNode).closest('[data-字]'); if (!b) return null;
      if (!h || !e.contains(h)) { var hs = e.querySelectorAll('[data-字]'); if (!hs.length) return off > 0 ? b.終 : b.始; var 頭 = off === 0; h = 頭 ? hs[0] : hs[hs.length - 1]; n = h; off = 頭 ? 0 : h.childNodes.length; }
      var B = h.__B || e.__B, 根 = b.始; if (h.__マ) { var x = e.__T.見[h.__マ[0]].マス[h.__マ[1]]; if (!x) return b.始 + e.__T.見[h.__マ[0]].終; 根 += x.始; } return 根 + 番から(B, Math.min(B.字.length, 数える(h, n, off)));
    }
    function 段の物(k) { for (var c = 本.firstChild; c; c = c.nextSibling) if (c.__番 === k) return c; return null; }
    function 字の所(h, i) { // 見える字 i の場所 → [節, 位置]。となり合う時は 前の字の うしろ
      var 出 = null, k = 0; if (i > 0) 歩く(h, function (x, 長) { if (k + 長 >= i) { 出 = x.nodeType === 3 ? [x, i - k] : [x.parentNode, Array.prototype.indexOf.call(x.parentNode.childNodes, x) + 1]; return false; } k += 長; }); if (出) return 出; var t = h.firstChild; while (t && t.nodeType === 1 && t.firstChild && !t.hasAttribute('data-原')) t = t.firstChild; return t && t.nodeType === 3 ? [t, 0] : [h, 0];
    }
    function 点へ(m) {
      var 並 = o.段々(), k = 段の番(並, m), b = 並[k], e = 段の物(k), h, B, i; if (!e || !b) return null;
      if (b.種 === '表') { var t = m - b.始, 近 = null; Array.prototype.forEach.call(e.querySelectorAll('td,th'), function (d) { var x = e.__T.見[d.__マ[0]].マス[d.__マ[1]]; if (x && (!近 || x.始 <= t)) 近 = d; }); if (!近) return null; h = 近; B = h.__B; i = 番へ(B, t - e.__T.見[h.__マ[0]].マス[h.__マ[1]].始); }
      else { h = e.querySelector('[data-字]'); if (!h) return null; B = e.__B; i = 番へ(B, m - b.始); } return { p: 字の所(h, i), 主: h.__マ ? h : 本, h: h };
    }
    function 所へ(s, z, 巻かない) {
      var a = 点へ(s), b = z == null || z === s ? a : 点へ(z); if (!a || !b) return false; if (document.activeElement !== a.主) a.主.focus({ preventScroll: true }); try { getSelection().setBaseAndExtent(a.p[0], a.p[1], b.p[0], b.p[1]); } catch (e) { return false; }
      所 = { 始: s, 終: z == null ? s : z }; if (!巻かない) 見せる(); o.選んだ(所); return true;
    }
    function 居る() { var a = document.activeElement; return !!a && (a === 本 || 本.contains(a)); }
    function 選び() { // { 始, 終, 甲, 乙 }（甲 = 押し始め）。紙の外なら null
      var s = getSelection(); if (!s || !s.rangeCount || !本.contains(s.anchorNode) || !本.contains(s.focusNode)) return null; var a = 所から(s.anchorNode, s.anchorOffset), z = s.isCollapsed ? a : 所から(s.focusNode, s.focusOffset); return a == null || z == null ? null : { 始: Math.min(a, z), 終: Math.max(a, z), 甲: a, 乙: z };
    }
    function 今のマス() { var s = getSelection(), n = s && s.focusNode, h = n && (n.nodeType === 1 ? n : n.parentNode); h = h && h.closest && h.closest('td,th'); return h && 本.contains(h) && h.__マ ? h : null; }
    function 点の枠() { var s = getSelection(); if (!s || !s.rangeCount) return null; var r = document.createRange(); r.setStart(s.focusNode, s.focusOffset); r.collapse(true); var q = r.getClientRects()[0]; if (!q || !q.height) { var h = s.focusNode.nodeType === 1 ? s.focusNode : s.focusNode.parentNode; q = h.getBoundingClientRect(); q = { top: q.top, bottom: Math.min(q.bottom, q.top + 30), left: q.left }; } return q; }
    function 見せる() { if (!o.巻 || !居る()) return; var q = 点の枠(), v = o.巻.getBoundingClientRect(); if (!q) return; if (q.bottom > v.bottom - 14) o.巻.scrollTop += q.bottom - v.bottom + 44; else if (q.top < v.top + 6) o.巻.scrollTop -= v.top + 30 - q.top; }

    // ↶ の1歩ぶん: 手が止まるか、30字か、段が変わるか、改行・消しをはさむと 次の1歩に
    function 打印(続) { if (!続 || Date.now() - 打時 > 1200 || ++打数 > 30) { 打組++; 打数 = 0; } return '打' + 打組; }
    // ---- 打った後: 変わった段の 見えている字だけを読む
    function 打った訳(e) { var s = 見え(e).replace(/\s+/g, ' ').trim(); return '「' + (s.slice(0, 12) || '紙') + (s.length > 12 ? '…' : '') + '」の字'; }
    function 合わせる() {
      溜 = 溜.concat(観.takeRecords()); if (!溜.length || !可) { 溜 = []; return false; } var 記 = 溜, 段 = [], 文 = o.文(), 並 = o.段々(); 溜 = []; var 子 = Array.prototype.filter.call(本.childNodes, function (c) { return !(c.nodeType === 1 && c.hasAttribute('data-外')); });
      var 割 = 子.length === 並.length && 子.filter(function (c, i) { return c.__番 === i && c.__B && c.querySelector('[data-字]') && 部々(c).length > 1; })[0]; if (割 && 割れを直す(割)) return true;
      if (子.length !== 並.length || 子.some(function (c, i) { return c.__番 !== i || (c.__B && !c.querySelector('[data-字]')); })) return 読み直す(子);
      記.forEach(function (r) { var e = 段は(r.target); if (e && 段.indexOf(e) < 0) 段.push(e); }); var 直した = false;
      段.forEach(function (e) {
        var b = o.段々()[e.__番], s = getSelection(), 生 = e.__生, 新生 = 生, 位 = null, 文2 = o.文(); if (!b) return;
        if (e.__種 === '表') Array.prototype.forEach.call(e.querySelectorAll('td,th'), function (d) { var 中 = s && d.contains(s.focusNode), k = 中 ? 数える(d, s.focusNode, s.focusOffset) : null, r = 打った字(d.__B, 見え(d), k, 中 ? 予 : null); if (!r) return; var 前生 = 新生; 新生 = 合計を合わせる(前生, マスへ(前生, d.__マ[0], d.__マ[1], マスを書く(r.B))); if (中) 位 = [d.__マ, r.B, k]; });
        else if (e.__B) { var h = e.querySelector('[data-字]'), 中2 = s && h.contains(s.focusNode), k2 = 中2 ? 数える(h, s.focusNode, s.focusOffset) : null, r2 = 打った字(e.__B, 見え(h), k2, 中2 ? 予 : null); if (r2) { 新生 = 書く(r2.B); if (中2) 位 = [null, r2.B, k2]; } }
        if (新生 === 生) { if (!変換 && 整える(e) && 所 && 居る()) 所へ(所.始, 所.終, true); return; } 直した = true;
        if (位) { var 根 = b.始; if (位[0]) 根 += 表を読む(新生).見[位[0][0]].マス[位[0][1]].始; var m = 根 + 番から(位[1], Math.min(位[1].字.length, 位[2])); 所 = { 始: m, 終: m }; }
        段を替える(e, b, 新生, 打った訳(e), 打印(e === 打段)); 打段 = e; if (変換) return; if (!e.isConnected || 整える(e)) { if (居る() && 所) 所へ(所.始, 所.終, true); }
      });
      if (直した) { 打時 = Date.now(); 見せる(); } return 直した;
    }
    // その段の字だけを替える。画面の段は そのまま使い回す（形が変わる分は あとで 整える が直す）
    function 段を替える(e, b, 新生, 訳, ま) {
      var 文 = o.文(), 新 = 文.slice(0, b.始) + 新生 + 文.slice(b.終), 並 = 並べる(新), n = 並.filter(function (x) { return x.始 === b.始 && x.終 === b.始 + 新生.length; })[0];
      if (n) { e.__鍵 = n.種 + '|' + 新生 + '|'; e.__生 = 新生; e.__種 = n.種; if (n.種 !== '表') { e.__B = 書ける種(n.種) ? 読む(新生, n.種) : null; } else if (変換) { e.__T = 表を読む(新生); Array.prototype.forEach.call(e.querySelectorAll('td,th'), function (d) { var x = e.__T.見[d.__マ[0]].マス[d.__マ[1]]; d.__B = 読むマス(x ? 新生.slice(x.始, x.終) : ''); }); } }
      静++; o.入れる(新, 訳, ま); 静--; 見逃す();
    }
    // 1つの段の中に 書ける所が増えていないか（止められない改行だと ブラウザが 段の中で割る。ここを見ないと 2つ目の字が消える）
    function 部々(e) { var 出 = []; (function 中(x) { Array.prototype.forEach.call(x.childNodes, function (c) { if (c.nodeType === 3) { if (c.data.trim()) 出.push(c); return; } if (c.nodeType !== 1 || c.tagName === 'BR' || c.hasAttribute('data-外') || c.getAttribute('contenteditable') === 'false') return; if (c.hasAttribute('data-字') || !c.querySelector('[data-字]')) 出.push(c); else 中(c); }); })(e); return 出; }
    function 部の字(c) { return c.nodeType === 3 ? c.data : 見え(c); }
    function 部の点(c) { var s = getSelection(), n = s && s.focusNode; return !n || !(c === n || c.contains(n)) ? null : c.nodeType === 3 ? s.focusOffset : 数える(c, n, s.focusOffset); }
    function 割れを直す(e) { // 打った分を入れてから、割れた所で 改行 をかけ直す
      var b = o.段々()[e.__番], 部 = 部々(e), 字 = 部.map(部の字), 点 = null, i; for (i = 0; i < 部.length; i++) { var k = 部の点(部[i]); if (k != null) 点 = [i, k]; } var 符 = b.種 === '符', r = 打った字(e.__B, 字.join(符 ? '\n' : ''), null, null), 文 = o.文(); 文 = 文.slice(0, b.始) + (r ? 書く(r.B) : e.__生) + 文.slice(b.終);
      if (!符) for (i = 部.length - 1; i > 0; i--) { var 並 = 並べる(文), 今 = 並[段の番(並, b.始)]; if (!今 || !書ける種(今.種)) return false; 文 = 改行(文, 今.始 + 番から(読む(文.slice(今.始, 今.終), 今.種), 字.slice(0, i).join('').length)).文; }
      静++; o.入れる(文, '改行した', 打印(false)); 打段 = null; o.全部描く(); 静--; 見逃す(); 打時 = Date.now();
      if (点) { var 後 = o.段々(), x = 後[Math.min(段の番(後, b.始) + (符 ? 0 : 点[0]), 後.length - 1)], X = 書ける種(x.種) ? 読む(o.文().slice(x.始, x.終), x.種) : null, 位 = 点[1] + (符 ? 字.slice(0, 点[0]).join('\n').length + (点[0] ? 1 : 0) : 0); 所へ(x.始 + (X ? 番から(X, Math.min(X.字.length, 位)) : 0)); } return true;
    }
    // 段の並びそのものを ブラウザが変えた時（止められなかった改行や消し）: 並び直して 全部を描き直す
    function ただの字(t) { return t.split('').filter(function (x) { return x !== '\uFFFC'; }).map(function (x) { return { c: x, 印: [] }; }); }
    function 読み直す(子) {
      var 品 = [], s = getSelection(), 位 = null, 前文 = o.文(), 並 = o.段々(); 子.forEach(function (c) {
        var h = c.nodeType === 1 && c.querySelector('[data-字]'), 中 = s && s.focusNode && (c === s.focusNode || c.contains(s.focusNode)); if (c.__番 != null && 並[c.__番] && !(c.__B && !h)) { var 生 = c.__生, B = c.__B; if (B) { var k = 中 && h.contains(s.focusNode) ? 数える(h, s.focusNode, s.focusOffset) : null, r = 打った字(B, 見え(h), k, null); if (r) { B = r.B; 生 = 書く(B); } if (中) 位 = [品.length, 番から(B, Math.min(B.字.length, k || 0))]; } 品.push({ 種: 並[c.__番].種 === '空' && 生.trim() ? '段落' : 並[c.__番].種, 生: 生 }); if (B) 部々(c).filter(function (x) { return x !== h; }).forEach(function (x) { var X = 段落に(ただの字(部の字(x))), k2 = 部の点(x); if (k2 != null) 位 = [品.length, 番から(X, Math.min(X.字.length, k2))]; 品.push(品に(X)); }); return; }
        var t = c.nodeType === 3 ? c.data : c.nodeType === 1 ? 見え(c) : ''; if (c.nodeType !== 1 && !t.trim()) return; var B2 = 段落に(ただの字(t)); if (中) 位 = [品.length, 番から(B2, Math.min(B2.字.length, c.nodeType === 3 ? s.focusOffset : 数える(c, s.focusNode, s.focusOffset)))]; 品.push(品に(B2));
      });
      var r3 = 組む('', [], 0, -1, 品, 位 ? [位] : []); if (/\n$/.test(前文) && !/\n$/.test(r3.文) && r3.文) r3.文 += '\n'; 静++; o.入れる(r3.文, '書き直した', 打印(false)); 打段 = null; o.全部描く(); 静--; 見逃す(); if (位) 所へ(r3.所々[0]); 打時 = Date.now(); return true;
    }

    // ---- 本物の字を先に替える操作。r = 芯の答え
    function 操る(r, 訳, ま) { if (!r) return false; if (o.上限 && r.文.length > o.上限) { o.知('長すぎて入らないよ（10万字まで）'); return true; } if (r.文 !== o.文()) { 静++; o.入れる(r.文, 訳, ま); 静--; 見逃す(); 打時 = Date.now(); } 所へ(r.所々[0], r.所々.length > 1 ? r.所々[1] : null); return true; }
    function 表を替える(e, r, 訳) { if (!r) return false; var b = o.段々()[e.__番]; if (r.生 !== e.__生) { 段を替える(e, b, r.生, 訳); if (e.isConnected) 整える(e); 打時 = Date.now(); } マスに入る(段の物(段の番(o.段々(), b.始)), r.r, r.c); return true; }
    function マスに入る(e, r, c, 頭) { var d = e && Array.prototype.filter.call(e.querySelectorAll('td,th'), function (x) { return x.__マ[0] === r && x.__マ[1] === c; })[0]; if (!d) return false; var p = 字の所(d, 頭 ? 0 : 見え(d).length); d.focus({ preventScroll: true }); getSelection().setBaseAndExtent(p[0], p[1], p[0], p[1]); 横を見せる(d); 見せる(); 選びを見る(); return true; }
    function 横を見せる(d) { var w = d.closest('.ik-横'); if (!w) return; var a = d.getBoundingClientRect(), v = w.getBoundingClientRect(); if (a.right > v.right) w.scrollLeft += a.right - v.right + 8; else if (a.left < v.left) w.scrollLeft -= v.left - a.left + 8; }
    function 表の外へ(e, 向) { var k = e.__番, 並 = o.段々(), n = 並[k + 向]; if (n && 書ける種(n.種)) { var B = 読む(o.文().slice(n.始, n.終), n.種); 所へ(n.始 + 番から(B, 向 > 0 ? 0 : B.字.length)); return; } 操る(組む(o.文(), 並, k, k, 向 > 0 ? [{ 種: '表', 生: e.__生 }, { 種: '空', 生: '' }] : [{ 種: '空', 生: '' }, { 種: '表', 生: e.__生 }], [[向 > 0 ? 1 : 0, 0]]), '空いた行を足した'); }
    function マスを進む(d, 手) { // 'Tab' '戻Tab' '下' '上'
      var e = 段は(d), T = e.__T, r = d.__マ[0], c = d.__マ[1], 末 = T.見.length - 1; if (手 === 'Tab') { if (c < T.幅 - 1) return マスに入る(e, r, c + 1); if (r < 末) return マスに入る(e, r + 1, 0); return 表を替える(e, 表の手(e.__生, '下に行', r, c, '頭'), '表に行を足した'); }
      if (手 === '戻Tab') return c ? マスに入る(e, r, c - 1) : r ? マスに入る(e, r - 1, T.幅 - 1) : 表の外へ(e, -1); if (手 === '上') return r ? マスに入る(e, r - 1, c) : 表の外へ(e, -1);
      if (手 === '下') return r < 末 ? マスに入る(e, r + 1, c) : 表の外へ(e, 1); if (手 === '決') { var 字 = 表の字(e.__生), 計 = 合計の所(字, T.題).行, 次計 = 計 && r + 1 === 末, 空 = 字[r].every(function (x) { return !x; }); if (r < 末 && !次計) return マスに入る(e, r + 1, c); if (r === 末 && 計) return 表の外へ(e, 1); return 空 && r > 0 ? 表の外へ(e, 1) : 表を替える(e, 表の手(e.__生, '下に行', r, c), '表に行を足した'); }
    }
    function 消してから(s, f) { // 選んだ所があれば 消してから f(文, 所)
      var r = s.始 === s.終 ? { 文: o.文(), 所々: [s.始] } : 消す字(s); return f(r.文, r.所々[0]);
    }
    function 消す字(s) { var マ = マスを探す(o.文(), s.始); return マ && s.終 <= マ.終 ? マスを直す(o.文(), マ, s.始, s.終, []) : 範囲を消す(o.文(), s.始, s.終); }
    function マスを直す(文, マ, s, z, 入) { var 生 = 文.slice(マ.表.始, マ.表.終), M = 読むマス(文.slice(マ.始, マ.終)), i = 番へ(M, s - マ.始), j = 番へ(M, z - マ.始), 空 = !M.字.length; M.字 = 掃除(M.字.slice(0, i).concat(入, M.字.slice(j))); if (空 && M.字.length) { M.頭 = ' '; M.尾 = ' '; } var 新 = 合計を合わせる(生, マスへ(生, マ.r, マ.c, マスを書く(M))), x = 表を読む(新).見[マ.r].マス[マ.c]; return { 文: 文.slice(0, マ.表.始) + 新 + 文.slice(マ.表.終), 所々: [マ.表.始 + x.始 + 番から(M, i + 入.length)] }; }
    function 差す(md, 訳) { // 字を差しこむ（貼る・足す・話した字）
      合わせる(); var s = 選び() || 所 || { 始: o.文().length, 終: o.文().length }; return 操る(消してから(s, function (文, m) { var マ = マスを探す(文, m); if (マ) return マスを直す(文, マ, m, m, 字々に(String(md).replace(/\s*\n\s*/g, ' ').replace(/\|/g, '｜'))); return 差しこむ(文, m, md); }), 訳 || '貼った');
    }
    function 表から(html) { try { var d = new DOMParser().parseFromString(html, 'text/html'), t = d.querySelectorAll('table'); if (t.length !== 1) return null; var 行 = Array.prototype.map.call(t[0].rows, function (r) { var a = []; Array.prototype.forEach.call(r.cells, function (c) { a.push(c.textContent.replace(/\u00a0/g, ' ').trim()); for (var i = 1; i < Math.min(30, c.colSpan); i++) a.push(''); }); return a; }).filter(function (r) { return r.length; }), 全 = d.body.textContent.replace(/\s/g, '').length; return 行.length && t[0].textContent.replace(/\s/g, '').length >= 全 * .8 ? 行 : null; } catch (e) { return null; } }
    function 貼る(cd) {
      var md = cd.getData('text/x-yado-md'), html = cd.getData('text/html'), 平 = cd.getData('text/plain').replace(/\r\n?/g, '\n'), 表 = md ? null : 貼る表(平) || (/<table/i.test(html) ? 表から(html) : null); 合わせる(); var d = 今のマス();
      if (d && !md) { var 荷 = 表 || (/\n/.test(平.trim()) ? 平.replace(/\n+$/, '').split('\n').map(function (l) { return [l]; }) : null); if (荷) { 表を替える(段は(d), 表の手(段は(d).__生, '貼る', d.__マ[0], d.__マ[1], 荷), '表に貼った'); return; } }
      if (表 && 表.length * (表[0] || []).length > 1) { 差す(表に(表.map(function (r) { return r.map(マス字); })), '表を貼った'); return; }
      if (!md && html && !d && o.貼る形 && /<(h[1-6]|li|b|strong|blockquote)\b/i.test(html) && 平.trim()) { var 前 = 選び(), 元 = o.文(); o.貼る形(html).then(function (x) { if (o.文() !== 元) return; if (前) 所へ(前.甲, 前.乙, true); 差す(x || 平); }, function () { 差す(平); }); return; } if (md || 平) 差す(md || 平);
    }

    // ---- 出来事
    本.addEventListener('compositionstart', function () { 変換 = true; });
    本.addEventListener('compositionend', function () { 変換 = false; 打時 = Date.now(); 合わせる(); });
    本.addEventListener('input', function (e) { 打時 = Date.now(); if (変換 || e.isComposing) return; 合わせる(); });
    本.addEventListener('beforeinput', function (e) {
      var t = e.inputType || ''; if (!可) { e.preventDefault(); return; } if (変換 || e.isComposing || t === 'insertCompositionText') return; if (/^history/.test(t)) { e.preventDefault(); 合わせる(); o.歩(t === 'historyUndo' ? -1 : 1); return; }
      if (/^format/.test(t)) { e.preventDefault(); if (t === 'formatBold') 飾りを('太'); else if (t === 'formatStrikeThrough') 飾りを('消'); return; } if (/^insertFrom(Paste|Drop|Yank)/.test(t) || t === 'deleteByDrag') { e.preventDefault(); if (e.dataTransfer && t !== 'deleteByDrag') 貼る(e.dataTransfer); return; }
      合わせる(); var s = 選び(), d = 今のマス(), 文 = o.文(); if (!s) return;
      if (t === 'insertParagraph' || t === 'insertLineBreak') {
        e.preventDefault(); if (d && t === 'insertParagraph') { マスを進む(d, '決'); return; } if (d) { var マ = マスを探す(文, s.始); if (マ) 操る(マスを直す(文, マ, s.始, s.終, [{ c: '\n', 印: [], 原: '<br>' }]), '表のマスで改行した'); return; }
        操る(消してから(s, t === 'insertParagraph' ? 改行 : 中の改行), '改行した', 打印(false)); 打段 = null; 予 = null; return;
      }
      if (/^delete/.test(t)) {
        if (s.始 !== s.終) { e.preventDefault(); 操る(消す字(s), '選んだ所を消した'); return; } if (d) return; var 並 = o.段々(), b = 並[段の番(並, s.始)], B = 読める(文, b), i = B ? 番へ(B, s.始 - b.始) : 0, r = null;
        if (/Backward$/.test(t) && !i) r = 頭で消す(文, s.始); else if (/Forward$/.test(t) && B && i === B.字.length) r = 尻で消す(文, s.始); else return; e.preventDefault(); if (r) { 操る(r, '行をつないだ', 打印(false)); 打段 = null; } return;
      }
      if (s.始 !== s.終 && !d && またぐか() && e.data != null) { e.preventDefault(); 操る(消してから(s, function (文2, m) { return 差しこむ(文2, m, e.data) || { 文: 文2, 所々: [m] }; }), '書きかえた'); }
    });
    function またぐか() { var s = getSelection(); return !!s && !s.isCollapsed && 段は(s.anchorNode) !== 段は(s.focusNode); }
    本.addEventListener('keydown', function (e) {
      if (!可) return; if (e.keyCode === 229 && !変換 && !e.isComposing && またぐか()) { 合わせる(); var x = 選び(); if (x) 操る(消す字(x), '選んだ所を消した'); return; } if (e.isComposing || 変換 || e.keyCode === 229) return;
      var 主 = e.ctrlKey || e.metaKey, d = 今のマス(), k = e.key; if (主 && !e.altKey) { if (/^b$/i.test(k)) { e.preventDefault(); 飾りを('太'); } else if (/^z$/i.test(k)) { e.preventDefault(); e.stopPropagation(); 合わせる(); o.歩(e.shiftKey ? 1 : -1); } else if (/^y$/i.test(k)) { e.preventDefault(); e.stopPropagation(); 合わせる(); o.歩(1); } return; }
      if (k === 'Tab') { e.preventDefault(); 合わせる(); if (d) { マスを進む(d, e.shiftKey ? '戻Tab' : 'Tab'); return; } var s = 選び(); if (!s) return; var r = 字下げ(o.文(), s.始, e.shiftKey ? -1 : 1, s.終); if (r) 操る(r, '字下げを替えた'); else if (!e.shiftKey && !/箇条|符/.test(o.段々()[段の番(o.段々(), s.始)].種)) 差す('　', '字下げ'); return; }
      if (!/^Arrow/.test(k) || e.shiftKey || e.altKey) return; var g = getSelection(); if (!g.isCollapsed) return; if (d) { var n = 見え(d).length, i = 数える(d, g.focusNode, g.focusOffset), q = 点の枠(), w = d.getBoundingClientRect(), 上端 = !n || !q || q.top - w.top < 16, 下端 = !n || !q || w.bottom - q.bottom < 16; if (k === 'ArrowLeft' ? i === 0 && (d.__マ[0] || d.__マ[1]) : k === 'ArrowRight' ? i === n && !(d.__マ[1] === 段は(d).__T.幅 - 1 && d.__マ[0] === 段は(d).__T.見.length - 1) : k === 'ArrowUp' ? 上端 : 下端) { e.preventDefault(); マスを進む(d, { ArrowLeft: '戻Tab', ArrowRight: 'Tab', ArrowUp: '上', ArrowDown: '下' }[k]); } return; }
      if (k !== 'ArrowUp' && k !== 'ArrowDown') return; var p = 段は(g.focusNode), 隣 = p && 段の物(p.__番 + (k === 'ArrowUp' ? -1 : 1)); if (!隣 || 隣.__種 !== '表') return; var c = 点の枠(), v = p.getBoundingClientRect(); if (k === 'ArrowUp' ? c.top - v.top < 22 : v.bottom - c.bottom < 22) { e.preventDefault(); 合わせる(); マスに入る(隣, k === 'ArrowUp' ? 隣.__T.見.length - 1 : 0, 0); }
    });
    本.addEventListener('paste', function (e) { if (!可 || !e.clipboardData) return; e.preventDefault(); e.stopPropagation(); 貼る(e.clipboardData); });
    ['copy', 'cut'].forEach(function (n) { 本.addEventListener(n, function (e) { 合わせる(); var s = 選び(); if (!s || s.始 === s.終 || !e.clipboardData) return; var x = 写す字(o.文(), s.始, s.終); e.clipboardData.setData('text/plain', x.平); e.clipboardData.setData('text/x-yado-md', x.md); e.preventDefault(); if (n === 'cut' && 可) 操る(消す字(s), '切り取った'); }); });
    本.addEventListener('dragstart', function (e) { e.preventDefault(); });
    本.addEventListener('focusin', function () { o.居る(true); }); 本.addEventListener('focusout', function (e) { if (e.relatedTarget && 本.contains(e.relatedTarget)) return; if (!静) { 変換 = false; 合わせる(); 選びを見る(); 予 = null; } setTimeout(function () { if (!居る()) o.居る(false); }, 0); });
    本.addEventListener('click', function (e) {
      if (!可) return; var t = e.target, x = t.closest('.ik-四角'), k; if (x) { 合わせる(); var c = 段は(x), b = o.段々()[c.__番]; k = o.文().indexOf('[', b.始) + 1; var 済 = o.文().charAt(k) !== ' '; 静++; o.入れる(o.文().slice(0, k) + (済 ? ' ' : 'x') + o.文().slice(k + 1), 済 ? 'まだに戻した' : '済みにした'); 静--; 見逃す(); return; }
      if ((x = t.closest('.ik-片.ik-画')) && o.絵を) { var y = 段は(x); o.絵を(o.段々()[y.__番], x.getAttribute('data-原')); }
    });
    // 紙の下の空いた所を押すと、いちばん下で書ける（終わりが表や線なら 空いた行を足す）
    (o.巻 || 本).addEventListener('click', function (e) { if (!可 || (e.target !== 本 && e.target !== o.巻)) return; var 並 = o.段々(), 末 = 並[並.length - 1], x = 末 && 段の物(並.length - 1); if (!x || e.clientY < x.getBoundingClientRect().bottom) return; 合わせる(); 終わりへ(); });
    function 終わりへ() { var 並 = o.段々(), k = 並.length - 1, b = 並[k]; if (b && 書ける種(b.種) && b.種 !== '符') { var B = 読める(o.文(), b); 所へ(b.始 + 番から(B, B.字.length)); } else if (b) 操る(組む(o.文(), 並, k, k, [{ 種: b.種, 生: o.文().slice(b.始, b.終) }, { 種: '空', 生: '' }], [[1, 0]]), '空いた行を足した'); }
    function 選びを見る() { if (静 || 変換 || !可) return; var s = 選び(); if (!s) return; if (所 && (s.始 !== 所.始 || s.終 !== 所.終) && Date.now() - 打時 > 60) 予 = null; 所 = { 始: s.始, 終: s.終 }; o.選んだ(所); }
    document.addEventListener('selectionchange', function () { if (溜.length || 観.takeRecords().some(function (r) { 溜.push(r); return true; })) { setTimeout(function () { if (!変換) { 合わせる(); 選びを見る(); } }, 0); return; } 選びを見る(); });
    if (o.巻 && window.ResizeObserver) new ResizeObserver(function () { if (居る()) 見せる(); }).observe(o.巻); // キーボードが出た時

    // ---- 道具（ボタンから）
    function 飾りを(種, 値) { 合わせる(); var s = 選び() || 所; if (!s) return; if (s.始 !== s.終) { var r = 飾る(o.文(), s.始, s.終, 種, 値); if (r) 操る(r, { 太: '太字', ペン: 'ペン', 色: '字の色', 消: '消し線', 面: '字の形' }[種]); return; } var 今 = 様子(); 予 = Object.assign({}, 予 || {}); 予[種] = /^(色|面)$/.test(種) ? 値 || '' : !今[種]; if (!居る()) 所へ(s.始, null, true); else o.選んだ(所); }
    function 寄せを(値) { // 選んだ段の全部を 左（''）・center・right に
      合わせる(); var s = 選び() || 所; if (!s) return; var 文 = o.文(), マ = マスを探す(文, s.始), 並 = o.段々(), a = マ || 並[段の番(並, s.始)], z = マ || 並[段の番(並, s.終)]; if (!a) return;
      var r = 飾る(文, a.始, z.終, '寄', 値); if (!r) { o.知('字を打ってから、そろえてね'); return; } 操る(r, { center: '真ん中', right: '右' }[値] ? { center: '真ん中', right: '右' }[値] + 'にそろえた' : '左にそろえた');
    }
    function 形を(形) { 合わせる(); var s = 選び() || 所; if (!s) return; var 並 = o.段々(), b = 並[段の番(並, s.始)]; if (b && !書ける種(b.種)) { 足す(形); return; } 操る(種を替える(o.文(), s.始, s.終, 形), 形 + 'にした'); }
    function 足す(名, 生) { // 今の段の下に（今の段が空なら そこに）
      合わせる(); var 並 = o.段々(), k = 所 ? 段の番(並, 所.終) : 並.length - 1, b = 並[k], 頭 = 生 != null ? 生 : { 見出し: '## ', 小見出し: '### ', 箇条書き: '- ', チェック: '- [ ] ', 番号: '1. ', 引用: '> ' }[名] || '', 種 = 頭 ? 直し().割る(頭).map(function (x) { return x.種; })[0] || '段落' : '空', 空 = b && b.種 === '空', 品 = (空 || !b ? [] : [{ 種: b.種, 生: o.文().slice(b.始, b.終) }]).concat([{ 種: 種, 生: 頭 }]), 番 = 品.length - 1, 島 = !書ける種(種);
      if (島 && 種 !== '表' || (島 && !並[k + 1])) 品.push({ 種: '空', 生: '' }); var r = 組む(o.文(), 並, b ? k : 0, b ? k : -1, 品, [[種 === '線' ? 品.length - 1 : 番, 種 === '線' ? 0 : 種 === '表' ? 0 : 頭.length]]); 操る(r, 名 + 'を足した'); if (種 === '表') マスに入る(段の物(段の番(o.段々(), r.所々[0])), 0, 0);
    }
    function 表の事(手) { 合わせる(); var d = 今のマス(); if (!d && 所) { var p = 点へ(所.始); d = p && p.h.__マ ? p.h : null; } if (!d) return; var e = 段は(d); if (手 === '表を消す') { 操る(組む(o.文(), o.段々(), e.__番, e.__番, [{ 種: '空', 生: '' }], [[0, 0]]), '表を消した'); return; } var r = 表の手(e.__生, 手, d.__マ[0], d.__マ[1]); if (!r) { o.知(手 === '行を消す' ? 'この行は消せないよ' : 手 === '列を消す' ? '列はあと1つだけだよ' : 'ここではできないよ'); return; } 表を替える(e, r, '表: ' + 手); }
    function 様子() { // ボタンの印のため
      var 文 = o.文(), 並 = o.段々(), z = { 形: '', 太: false, ペン: false, 消: false, 色: '', 寄: '', 面: '', 表: null }; if (!所 || !並.length) return z; var b = 並[段の番(並, 所.始)], マ = b.種 === '表' ? マスを探す(文, 所.始) : null, B = マ ? 読むマス(文.slice(マ.始, マ.終)) : 読める(文, b), 根 = マ ? マ.始 : b.始, i, j; z.形 = 形は(文.slice(b.始, b.終), b.種); if (マ) z.表 = { r: マ.r, c: マ.c };
      if (B) { B.字.some(function (x) { return x.印.some(function (m) { if (m.種 === '寄') z.寄 = m.値; return m.種 === '寄'; }); }); i = 番へ(B, 所.始 - 根); j = 所.終 > (マ ? マ.終 : b.終) ? B.字.length : 番へ(B, 所.終 - 根); var a = j > i ? B.字.slice(i, j) : i ? [B.字[i - 1]] : B.字.slice(0, 1); ['太', 'ペン', '消'].forEach(function (k) { z[k] = 付いているか(a, k); }); ['red', 'blue', 'green'].forEach(function (c) { if (付いているか(a, '色', c)) z.色 = c; }); var 面頭 = a[0] && a[0].印.filter(function (m) { return m.種 === '面'; })[0]; if (面頭 && 付いているか(a, '面', 面頭.値)) z.面 = 面頭.値; } if (予 && 所.始 === 所.終) Object.keys(予).forEach(function (k) { z[k] = 予[k]; }); return z;
    }
    return { 段を作る: 段を作る, 見逃す: 見逃す, 静める: function (b) { 静 += b ? 1 : -1; }, 打てる: 打てる, 合わせる: 合わせる, 所へ: 所へ, 所: function () { if (!所 && 可) { var s = 選び(); if (s) 所 = { 始: s.始, 終: s.終 }; } return 所; }, 所を置く: function (x) { 所 = x; }, 居る: 居る, 終わりへ: 終わりへ, 飾りを: 飾りを, 寄せを: 寄せを, 形を: 形を, 足す: 足す, 差す: 差す, 表の事: 表の事, 様子: 様子, 操る: 操る, 離す: function () { 合わせる(); var a = document.activeElement; if (居る() && a.blur) a.blur(); }, 打ち中か: function () { return 変換 || (居る() && Date.now() - 打時 < 1500); }, 変換中か: function () { return 変換; } };
  };
  世.見たまま = 芯;
})(typeof window === 'object' ? window : this);
