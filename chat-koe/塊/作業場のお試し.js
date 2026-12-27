// ⚠ 機械が写した物。ここを直さない。本物は骨組みの棚の部品「作業場のお試し」（版 03d162400e）。直すのも新しくするのも骨組みで: node dasu.js 取りこむ
(function (世) {
var 土台 = { 部品を置く: function (札, 作り) {
  var 借り = {}; (札.借りる || []).forEach(function (n) { Object.defineProperty(借り, n, { get: function () { return typeof module === 'object' && module.exports ? require('./' + n + '.js') : 世[n]; } }); });
  var 道具 = { 借り: 借り }, 物 = 作り(道具);
  if (typeof module === 'object' && module.exports) module.exports = 物; else 世[札.名前] = 物;
} };
// ==== ここから 部品の中身（そのまま） ====
// 作業場のお試し（棚）: スマホの大きさで見る
//  名刺やサイトの中の「お試し」（別のページを中の枠で開く物）を、作業場の見本の中でも そのまま動かす
//  ・元は 計画の棚の紙 `お試し_<絵棚>_<道>_<何枚目>.md`。中は お試しの頁（台本と形をつないだ1枚）と絵を まとめて縮めた字（sagyouba-no-dougu/お試しを包む.js が作る）。品の札に お試し棚 があれば、名の <絵棚> は それ（同じ絵の棚を使う品どうしで、中のお試しだけ別にしたい時）
//  ・紙が無い・読めない時は、白い画面でなく 止まった絵と「もとのページで開く」
//  借 = { 蔵, 呼ぶ, 根, 棚の道(段), 計画() }
// 売り物に: 使ってよい（素材なし・うちで書いた物）
土台.部品を置く({ 名前: '作業場のお試し', 役: 'スマホの大きさで見る', 道具: [] }, function () {
  'use strict';
  var 白 = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
  function 割る(u) { var i = u.indexOf('#'), 節 = i < 0 ? '' : u.slice(i + 1), 道 = (i < 0 ? u : u.slice(0, i)).replace(/\?.*$/, '').replace(/^\.\//, ''); try { 道 = decodeURIComponent(道); } catch (e) { } if (/\/$/.test(道)) 道 += 'index.html'; return { 道: 道, 節: 節 }; }
  function 紙の名(絵棚, 道) { return 'お試し_' + ((絵棚 || []).join('-') || '品') + '_' + 道.replace(/\.html?$/, '').replace(/\/+/g, '-'); }
  function 紙から(文) { var 数 = / (\d+)\/(\d+)）/.exec(String(文 || '').split('\n')[0]), m = /```\n([A-Za-z0-9+\/=\s]+?)\n```/.exec(String(文 || '')); return m && 数 ? { 番: +数[1], 全: +数[2], 字: m[1].replace(/\s+/g, '') } : null; }
  function 解く(字) { var s = atob(字), u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).text().then(JSON.parse); }

  // ---- お試しの頁の中に入れる係（字にして差しこむ）。絵 = {名: 中身}、番 = {名: 何番目}（形の中では var(--sg絵N) で引く）
  function 中の係(絵, 番, 節) {
    function 出す(x) { try { parent.postMessage(x, '*'); } catch (e) { } }
    ['localStorage', 'sessionStorage'].forEach(function (k) { // 切り離した枠では使えないので、開いている間だけの覚えを代わりに
      try { window[k].length; return; } catch (e) { } var 中 = {}; try { Object.defineProperty(window, k, { configurable: true, value: { getItem: function (n) { return Object.prototype.hasOwnProperty.call(中, n) ? 中[n] : null; }, setItem: function (n, v) { 中[n] = String(v); }, removeItem: function (n) { delete 中[n]; }, clear: function () { 中 = {}; }, key: function (i) { return Object.keys(中)[i] || null; }, get length() { return Object.keys(中).length; } } }); } catch (e) { }
    });
    if (節) try { location.hash = 節; } catch (e) { }
    function 名(u) { u = String(u || '').replace(/^\.\//, '').replace(/[?#].*$/, ''); return Object.prototype.hasOwnProperty.call(絵, u) ? u : ''; }
    function 形(s) { return s.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g, function (m, q, u) { u = 名(u); return u ? 'var(--sg絵' + 番[u] + ')' : m; }); }
    var 元 = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src'); if (元 && 元.set) Object.defineProperty(HTMLImageElement.prototype, 'src', { configurable: true, enumerable: true, get: 元.get, set: function (v) { var n = 名(v); 元.set.call(this, n ? 絵[n] : v); } });
    function 一つ(e) {
      if (e.tagName === 'IMG') { var n = 名(e.getAttribute('data-sg-src') || e.getAttribute('src')); if (n) { e.removeAttribute('data-sg-src'); e.src = 絵[n]; } }
      else if (e.tagName === 'STYLE') { var t = e.textContent, 新 = 形(t); if (新 !== t) e.textContent = 新; }
      var s = e.getAttribute('style'); if (s && /url\(/.test(s)) { var 新2 = 形(s); if (新2 !== s) e.setAttribute('style', 新2); }
    }
    new MutationObserver(function (列) { 列.forEach(function (r) { if (r.type === 'attributes') 一つ(r.target); else Array.prototype.forEach.call(r.addedNodes, function (n) { if (n.nodeType === 3 && r.target.tagName === 'STYLE') 一つ(r.target); if (n.nodeType !== 1) return; 一つ(n); Array.prototype.forEach.call(n.querySelectorAll('img,style,[style*="url("]'), 一つ); }); }); }).observe(document, { childList: true, subtree: true, attributes: true, attributeFilter: ['src', 'style'] });
    addEventListener('click', function (e) { // 同じ頁の中の行き先だけ自分で動かす。よそは 宿に渡す
      var a = e.target.closest && e.target.closest('a[href]'); if (!a || e.defaultPrevented) return; e.preventDefault(); var h = a.getAttribute('href'); if (h.charAt(0) !== '#') { 出す({ お試し外: h }); return; }
      try { location.hash = h; } catch (x) { } var y = h.length > 1 && document.getElementById(decodeURIComponent(h.slice(1))); if (y) y.scrollIntoView({ behavior: 'smooth' }); else scrollTo({ top: 0, behavior: 'smooth' });
    });
    window.指の払い(document, function (段, 値) { 出す({ お試し払: 段, 値: 値 }); });
  }
  function 係の字(f) { return '(' + String(f).replace(/<\/script/gi, '<\\/script') + ')'; }
  function 頁に(荷, 節) {
    var 絵 = 荷.絵 || {}, 名々 = Object.keys(絵), 番 = {}; 名々.forEach(function (n, i) { 番[n] = i; });
    function 有(u) { u = u.replace(/^\.\//, ''); return Object.prototype.hasOwnProperty.call(絵, u) ? u : ''; }
    var h = String(荷.頁 || '').replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g, function (m, q, u) { u = 有(u); return u ? 'var(--sg絵' + 番[u] + ')' : m; }).replace(/(<img\b[^>]*?\s)src=(["'])([^"'>]+)\2/gi, function (m, a, q, u) { u = 有(u); return u ? a + 'src=' + q + 白 + q + ' data-sg-src=' + q + u + q : m; });
    var 頭 = '<style>:root{' + 名々.map(function (n, i) { return '--sg絵' + i + ':url("' + 絵[n] + '")'; }).join(';') + '}</style><script>window.指の払い=' + 係の字(window.指の払い) + ';' + 係の字(中の係) + '(' + [絵, 番, String(節 || '')].map(function (x) { return JSON.stringify(x).replace(/</g, '\\u003c'); }).join(',') + ')</scr' + 'ipt>';
    return /<head[^>]*>/i.test(h) ? h.replace(/<head[^>]*>/i, function (m) { return m + 頭; }) : 頭 + h;
  }
  function 平(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  // だめな時の1枚: 止まった絵と、次にできる事
  function 止まった頁(題, もと) {
    return '<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>body{margin:0;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px;box-sizing:border-box;font:700 16px/1.7 "Hiragino Sans","Noto Sans JP",sans-serif;text-align:center;color:#3a3226;background:#f6efe0}svg{width:min(240px,64vw,66vh);height:auto}p{margin:0}.列{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}@media(max-height:320px){body{gap:6px;padding:6px 10px}}button{font:inherit;min-height:44px;padding:4px 16px;border-radius:12px;border:2px solid #7a5a2f;background:#fff;color:inherit}button.主{background:#7a5a2f;color:#fff}</style>' +
      '<svg viewBox="0 0 240 150" aria-hidden="true"><rect x="4" y="4" width="232" height="142" rx="12" fill="#fff" stroke="#c9b083" stroke-width="4"/><path d="M4 32h232" stroke="#c9b083" stroke-width="4"/><g fill="#e2cfa6"><circle cx="20" cy="18" r="5"/><circle cx="36" cy="18" r="5"/><rect x="20" y="46" width="88" height="54" rx="8"/><rect x="120" y="48" width="98" height="10" rx="5"/><rect x="120" y="68" width="76" height="10" rx="5"/><rect x="120" y="88" width="88" height="10" rx="5"/><rect x="20" y="114" width="200" height="16" rx="8"/></g></svg>' +
      '<p>' + (題 ? '「' + 平(題) + '」を' : 'お試しを') + 'ここに出せなかったよ</p><div class="列">' + (もと ? '<button type="button" class="主" onclick="parent.postMessage({お試しもと:1},\'*\')">もとのページで開く</button>' : '') + '<button type="button" onclick="parent.postMessage({お試しもう一度:1},\'*\')">もう一度 読む</button></div><script>window.指の払い=' + 係の字(window.指の払い) + ';window.指の払い(document,function(a,b){parent.postMessage({お試し払:a,値:b},"*")})</scr' + 'ipt>';
  }

  function 作る(借) {
    var 蔵 = 借.蔵, 手元 = {}, 見た = {};
    function 一枚(名, i, 版) { return 借.呼ぶ('書庫の本', { 根: 借.根, 道: 借.棚の道([名 + '_' + i + '.md']), 版: 版 || '' }, { ms: 60000 }); }
    function 取る(名, 鍵) {
      return 一枚(名, 1).then(function (r) {
        var 一 = 紙から(r.文); if (!一 || 一.番 !== 1 || !(一.全 >= 1 && 一.全 <= 20) || r.途中) throw { わけ: 'お試しの紙が読めない' }; var 残 = []; for (var i = 2; i <= 一.全; i++) 残.push(i);
        return Promise.all(残.map(function (i) { return 一枚(名, i).then(function (q) { var k = 紙から(q.文); if (!k || k.番 !== i || k.全 !== 一.全 || q.途中) throw { わけ: 'お試しの紙が読めない' }; return k.字; }); })).then(function (a) { var 字 = [一.字].concat(a).join(''); return 解く(字).then(function (荷) { 蔵.奥へ(鍵, { 版: String(r.版 || ''), 字: 字 }); return 荷; }); });
      });
    }
    // 端末の奥に写しがあれば すぐ出す。新しい形があるかは 裏で1回だけ見て、次に開く時から使う
    function 読む(品, 道) {
      if (!/\.html?$/.test(道) || /(^|\/)\.\.(\/|$)/.test(道)) return Promise.reject({ わけ: 'お試しの頁ではない' }); var 名 = 紙の名(品.お試し棚 ? [品.お試し棚] : 品.絵棚, 道), 鍵 = 'お試し/' + 借.計画() + '/' + 名;
      if (!手元[鍵]) {
        手元[鍵] = Promise.resolve(蔵.奥を読む(鍵)).catch(function () { return null; }).then(function (w) {
          if (!w || !w.字) return 取る(名, 鍵);
          return 解く(w.字).then(function (荷) { if (!見た[鍵]) { 見た[鍵] = 1; 一枚(名, 1, w.版).then(function (r) { if (!r.同じ && typeof r.文 === 'string') return 取る(名, 鍵).then(function (新) { 手元[鍵] = Promise.resolve(新); }); }).catch(function () { }); } return 荷; }, function () { return 取る(名, 鍵); });
        }); 手元[鍵].catch(function () { delete 手元[鍵]; });
      } return 手元[鍵];
    }
    return { 読む: 読む, 頁: function (品, u, 題) { var x = 割る(u); return 読む(品, x.道).then(function (荷) { return { 頁: 頁に(荷, x.節) }; }, function () { return { 頁: 止まった頁(題, /^https:\/\//.test(品.見本 || '')), だめ: true }; }); } };
  }
  var 口 = { 作る: 作る, 割る: 割る, 紙の名: 紙の名, 紙から: 紙から, 頁に: 頁に, 止まった頁: 止まった頁 };
  return 口;
});
// ==== ここまで ====
})(typeof window === 'object' ? window : this);
