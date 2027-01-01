// 紙の柄（版1）2027-01-01（頼まれた事: 紙にもサイトにも チラシと同じ「紙の柄」を）: 12の柄の元と、柄の板に並べる見本。色や柄を足す・直す時は ここだけ
//  使う所: 塊/チラシの手.js（紙ごと）・塊/サイトの手.js（頁の地）・塊/紙の手.js と いっしょに書く_中.js（紙の地）
//  使い方: 柄.柄々 = [{名,色,絵,寸,位,返}] ／ 柄.引く(名) → 柄か null ／ 柄.柄の決(g, 倍) → style の決め（倍 = 模様の大きさ。無ければ 1） ／ 柄.差(色, 色) = 明るさの比（[赤,緑,青]） ／ 柄.字の色(g) → その柄の上で読める字の色
//          柄.品々(要, 今の名, 押す(名)) → 塊/下の板.js の 品 ／ 柄.地に(札, 名, 倍) = 画面の中の札へ じかに敷く（名が無ければ外す）
(function (世) {
  function 柄(名, 色, 絵, 寸, 位, 返) { return { 名: 名, 色: 色, 絵: 絵 || 'none', 寸: 寸 || 'auto', 位: 位 || '0 0', 返: 返 || 'repeat' }; }
  function 一色(c) { return 'linear-gradient(' + c + ',' + c + ')'; }
  var 柄々 = [
    柄('白', '#ffffff'), 柄('生成り', '#fbf1dc'),
    柄('方眼', '#ffffff', 'linear-gradient(#cfe0ee 1.5px,transparent 1.5px),linear-gradient(90deg,#cfe0ee 1.5px,transparent 1.5px)', '36px 36px'),
    柄('罫線', '#fffef8', 'linear-gradient(transparent 46px,#dccfae 46px)', '100% 48px'),
    柄('水玉', '#fff6f8', 'radial-gradient(circle,#f8cfdb 13px,transparent 14px)', '80px 80px'),
    柄('木の枠', '#fffaf0', [1, 2, 3, 4].map(function () { return 一色('#7a4b24'); }).join(','), '100% 22px,100% 22px,22px 100%,22px 100%', '0 0,0 100%,0 0,100% 0', 'no-repeat'),
    柄('夜空', '#161e49', 'radial-gradient(circle,#fff8d6 2.5px,transparent 3.5px),radial-gradient(circle,#ffffff99 1.5px,transparent 2.5px),linear-gradient(#101638,#2c2a5e)', '170px 190px,110px 130px,100% 100%', '20px 30px,70px 90px,0 0', 'repeat'),
    柄('夕焼け', '#f6b98a', 'linear-gradient(#fbdc9a,#f1946f)', '100% 100%'), 柄('濃い緑', '#234b3a'),
    柄('上に赤帯', '#fffaf0', 一色('#8e1f1f'), '100% 44px', '0 0', 'no-repeat'),
    柄('ななめ縞', '#ffffff', 'repeating-linear-gradient(45deg,#e6f2e8 0 26px,#ffffff 26px 52px)'),
    柄('点', '#f8f0dc', 'radial-gradient(circle,#d9c497 3px,transparent 4px)', '40px 40px')
  ];
  function 引く(名) { return 柄々.filter(function (g) { return g.名 === 名; })[0] || null; }
  function 倍の(s, 倍) { return 倍 && 倍 !== 1 ? s.replace(/([\d.]+)px/g, function (_, n) { return +(n * 倍).toFixed(2) + 'px'; }) : s; }
  function 柄の決(g, 倍) { return { 'background-color': g.色, 'background-image': 倍の(g.絵, 倍), 'background-size': 倍の(g.寸, 倍), 'background-position': 倍の(g.位, 倍), 'background-repeat': g.返, '-webkit-print-color-adjust': 'exact', 'print-color-adjust': 'exact' }; }
  function 明(c) { var a = c.map(function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * a[0] + .7152 * a[1] + .0722 * a[2]; }
  function 差(a, b) { a = 明(a); b = 明(b); return (Math.max(a, b) + .05) / (Math.min(a, b) + .05); }
  function 色の数(g) { return [1, 3, 5].map(function (i) { return parseInt(g.色.substr(i, 2), 16); }); }
  function 字の色(g) { var c = 色の数(g); return 差([34, 34, 34], c) >= 差([255, 250, 240], c) ? '#222222' : '#fffaf0'; }
  // 板の1枚: 札いっぱいに 柄を小さく敷く
  function 小さな柄(要, 入, c, g) {
    c.remove(); 入.style.position = 'relative'; 入.style.overflow = 'hidden'; var d = 要('u', '', 入), 決 = 柄の決(g); d.style.cssText = 'position:absolute;left:0;top:0;width:278%;height:278%;transform:scale(.36);transform-origin:0 0'; Object.keys(決).forEach(function (k) { d.style.setProperty(k, 決[k]); });
    入.style.background = g.色; 入.style.boxShadow = 'inset 0 0 0 1px var(--枠)';
  }
  function 品々(要, 今, 押す) { return 柄々.map(function (g) { return { 字: g.名, 印: g.名 === 今, 押す: function () { 押す(g.名); }, 描く: function (c, i) { 小さな柄(要, i || c.parentNode, c, g); } }; }); }
  // 札へ じかに: 地の柄と、その上で読める字・うすい字・線の色
  function 地に(札, 名, 倍) {
    var g = 引く(名), 濃 = !!g && 字の色(g) !== '#222222'; if (!g && !札.hasAttribute('data-柄')) return;
    var 色 = { color: 濃 ? '#fffaf0' : '#222222', '--文字': 濃 ? '#fffaf0' : '#222222', '--薄い文字': 濃 ? '#e2dcc8' : '#5c5648', '--枠': 濃 ? '#ffffff66' : '#00000038', '--差し色2': 濃 ? '#ffffff2b' : '#00000012', '--面': 濃 ? '#ffffff14' : '#ffffffb3', '--字の赤': 濃 ? '#ffb0a8' : '#8f1010', '--字の青': 濃 ? '#a9ccff' : '#143c8f', '--字の緑': 濃 ? '#a6e8bf' : '#08502b' };
    [柄の決(g || 柄々[0], 倍), 色].forEach(function (o) { Object.keys(o).forEach(function (k) { if (g) 札.style.setProperty(k, o[k]); else 札.style.removeProperty(k); }); }); 札.toggleAttribute('data-柄', !!g); 札.toggleAttribute('data-濃い柄', 濃);
  }
  var 口 = { 柄々: 柄々, 引く: 引く, 柄の決: 柄の決, 差: 差, 字の色: 字の色, 品々: 品々, 地に: 地に };
  if (typeof module === 'object' && module.exports) module.exports = 口; else 世.紙の柄 = 口;
})(typeof window === 'object' ? window : globalThis);
