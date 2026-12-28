// これは機械が写した物。ここを手で直さない（直しても次の写しで消え、出す前の確かめでも止まる）。本物は骨組みの置き場の shin/画面の見方.js。本物を直して node dasu.js 写す。印 ef3095d805f4
// 画面の見方（芯）: いま開いている画面のボタンを計って、画面の決め方（骨組みの shurui/web/画面の決め方.md）から外れた所を返す。AIは使わない
//   頁の中で動く: 計る(document) → [{ だめ: '多い'|'大きさ'|'隠れ'|'主役', 所, 数, ボタン: [名…] }]。ブラウザの試しからは page.evaluate('(' + 見方.計る + ')(document)')
//   見るのは「押すボタン」だけ。選ぶ物（絵のある物・タブ・項目・押したら印の付く物・縦の一覧の行・表の見出し・頁を送る nav の中・「⋯」を押して開いた中 data-開く中）は、眺める物なので数えない
//   見られない事: 「やりたくなったその場所から呼べるか」は 機械には分からない。人が見る
(function (世) {
  'use strict';
  function 計る(文書) {
    var 窓 = 文書.defaultView, 高 = 窓.innerHeight, 幅 = 窓.innerWidth, 出 = [];
    function 様(e) { return 窓.getComputedStyle(e); }
    function 名(b) { return String(b.getAttribute('aria-label') || b.textContent || b.title || '').replace(/\s+/g, ' ').trim().slice(0, 14); }
    function 選ぶ物(b) {
      if (b.querySelector('img,canvas,video,svg image')) return true;
      if (/^(tab|option|radio|menuitemradio|gridcell|switch|checkbox)$/.test(b.getAttribute('role') || '')) return true;
      if (b.hasAttribute('aria-pressed') || b.hasAttribute('aria-selected') || b.hasAttribute('aria-checked') || b.hasAttribute('aria-current')) return true;
      return !!b.closest('nav,table,.ボ列-中,[role=tablist],[role=listbox],[role=grid],[role=radiogroup],[data-眺める],[data-開く中]');
    }
    function 上にある(b, r) { // ほかの窓の下に隠れていない物だけ
      var x = Math.min(幅 - 1, Math.max(0, r.left + r.width / 2)), y = Math.min(高 - 1, Math.max(0, r.top + r.height / 2)), t = 文書.elementFromPoint(x, y);
      if (r.left + r.width / 2 > 幅 || r.left + r.width / 2 < 0 || r.top + r.height / 2 > 高 || r.top + r.height / 2 < 0) return 0;
      return t && (b === t || b.contains(t)) ? 1 : -1;
    }
    function 流す箱(e) { for (var p = e.parentElement; p && p !== 文書.body; p = p.parentElement) { var s = 様(p); if (/auto|scroll/.test(s.overflowX) && p.scrollWidth > p.clientWidth + 6) return p; } return null; }
    function 所(e) { var a = []; for (var p = e; p && p !== 文書.body && a.length < 2; p = p.parentElement) { var c = String(p.className && p.className.baseVal === undefined ? p.className : '').trim().split(/\s+/)[0]; if (c) a.unshift('.' + c); } return a.join(' ') || e.tagName.toLowerCase(); }
    var 箱々 = [], 組 = new Map();
    Array.prototype.forEach.call(文書.querySelectorAll('button,[role=button],input[type=button],input[type=submit]'), function (b) {
      var r = b.getBoundingClientRect(), s = 様(b); if (r.width < 8 || r.height < 8 || s.visibility === 'hidden' || +s.opacity === 0 || s.pointerEvents === 'none') return;
      if (選ぶ物(b) || /^\d/.test(名(b))) return; // 数で始まる物（暦の日・頁の番号）も 選ぶ物
      var 箱 = b.parentElement; while (箱 && 箱.children.length === 1 && 箱.parentElement && 箱.parentElement !== 文書.body) 箱 = 箱.parentElement; // 1つだけ包んだ箱は その外で数える
      if (!組.has(箱)) { 組.set(箱, []); 箱々.push(箱); } 組.get(箱).push({ b: b, r: r, 上: 上にある(b, r) });
    });
    箱々.forEach(function (箱) {
      var 列 = 組.get(箱); if (!列.some(function (x) { return x.上 === 1; })) return; // どれも見えていない = 開いていない窓
      var 流 = 流す箱(列[0].b), 外れ = [];
      if (流) { var R = 流.getBoundingClientRect(); 外れ = 列.filter(function (x) { return x.r.right > R.right + 4 || x.r.left < R.left - 4; }); if (外れ.length) 出.push({ だめ: '隠れ', 所: 所(箱), 数: 外れ.length, ボタン: 外れ.map(function (x) { return 名(x.b); }) }); }
      var 横並び = 列.some(function (x, i) { return 列.some(function (y, j) { return i !== j && Math.abs((x.r.top + x.r.bottom) / 2 - (y.r.top + y.r.bottom) / 2) < 14; }); });
      if (!横並び || 列.length < 2) return; // 縦に並ぶ一覧は ボタンの列ではない
      if (列.length > 5) 出.push({ だめ: '多い', 所: 所(箱), 数: 列.length, ボタン: 列.map(function (x) { return 名(x.b); }) });
      var 高々 = 列.map(function (x) { return Math.round(x.r.height); }), 並 = 高々.slice().sort(function (a, b) { return a - b; }), まん中 = 並[並.length >> 1], ちがう = 列.filter(function (x) { return Math.abs(x.r.height - まん中) > 6; });
      if (ちがう.length > 1 || (ちがう.length === 1 && ちがう[0].r.height < まん中)) 出.push({ だめ: '大きさ', 所: 所(箱), 数: ちがう.length, ボタン: ちがう.map(function (x) { return 名(x.b) + ' ' + Math.round(x.r.height); }) });
    });
    return 出;
  }
  // 前の控えと比べる。控え = { 画面の名: { '多い 所': 数 } }。初めて見る画面は 1つでも外れたら だめ。前からある画面は、前より悪くなった所だけ だめ
  function 数える(計) { var o = {}; 計.forEach(function (x) { var k = x.だめ + ' ' + x.所; o[k] = Math.max(o[k] || 0, x.数); }); return o; }
  function 比べる(控え, 名, 計) {
    var 前 = 控え[名], 今 = 数える(計), だめ = Object.keys(今).filter(function (k) { return 今[k] > ((前 || {})[k] || 0); });
    return { 新しい: !前, だめ: だめ.map(function (k) { return 名 + ': ' + k + '（' + 今[k] + (前 && 前[k] ? '。前は ' + 前[k] : '') + '）'; }), 今: 今 };
  }
  var 出す = { 計る: 計る, 数える: 数える, 比べる: 比べる };
  if (typeof module === 'object' && module.exports) module.exports = 出す; else 世.画面の見方 = 出す;
})(typeof window === 'object' ? window : this);
