// 作業場の指（版1）2026-12-25 セツナ: 作業場が開くページ（iframe）の中に入れる小さな係。塊/作業場_中.js が、この関数の字をページの頭に差しこむ。
//  ・ページは 宿から切り離した枠（sandbox、同じ家の印なし）で動く。宿の鍵・覚え・画面には触れない。宿とは postMessage だけで話す
//  ・選ぶ: 押した要素を知らせる（ページのボタンは動かさない）／触る: ページをそのまま動かす。よそへの行き先は 宿に渡すだけで、自分では開かない
//  ・絵: 住所が「この品の棚の中」の絵は、宿からもらって中で出す
window.作業場の指 = function (合言, 項目) {
  'use strict'; 項目 = 項目 || [];
  var 様 = '選ぶ', 今 = null, 枠 = null, 誤 = [], 絵 = {}, 頼んだ = {}, 済んだ = false;
  function 出す(x) { x.作業場 = 合言; try { parent.postMessage(x, '*'); } catch (e) { } }
  addEventListener('error', function (e) { if (e.target && e.target !== window && e.target.tagName) return; if (誤.length < 5) 誤.push(String(e.message || '').slice(0, 160)); if (済んだ) 出す({ 誤: 誤 }); }, true);
  function 詰(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }

  // ---- 絵
  function 中の絵か(u) { return !!u && !/^(data:|blob:|https?:|\/\/|#|about:|javascript:)/i.test(u); }
  function 頼む(名) { 名 = 名.replace(/[?#].*$/, '').replace(/^\.\//, ''); if (!頼んだ[名]) { 頼んだ[名] = []; 出す({ 絵を: 名 }); } return 名; }
  function 絵が来たら(名, f) { 名 = 頼む(名); if (絵[名]) f(絵[名]); else 頼んだ[名].push(f); }
  var 白 = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
  function 絵を直す(e) { var u = e.getAttribute('data-sg-src') || e.getAttribute('src'); if (!中の絵か(u)) return; e.removeAttribute('data-sg-src'); e.src = 白; 絵が来たら(u, function (b) { e.src = b; }); }
  function 枠を直す(e) { var u = e.getAttribute('src'); if (!中の絵か(u)) return; e.removeAttribute('src'); e.srcdoc = '<body style="margin:0;display:grid;place-items:center;height:100vh;font:700 15px/1.8 sans-serif;text-align:center;color:#444;background:#fff">この中のお試しは、<br>もとのページで動くよ'; }
  function 形を直す(e) {
    var t = e.textContent, 型 = /url\(\s*(['"]?)([^'")]+)\1\s*\)/g, m, 名々 = []; while ((m = 型.exec(t))) if (中の絵か(m[2]) && 名々.indexOf(m[2]) < 0) 名々.push(m[2]);
    名々.forEach(function (u) { 絵が来たら(u, function (b) { e.textContent = e.textContent.split(u).join(b); }); });
  }
  function 見る(n) {
    if (n.nodeType !== 1) return; var 並 = [n].concat(Array.prototype.slice.call(n.querySelectorAll ? n.querySelectorAll('img,iframe,style,[style*="url("]') : []));
    並.forEach(function (e) { if (e.tagName === 'IMG') 絵を直す(e); else if (e.tagName === 'IFRAME') 枠を直す(e); else if (e.tagName === 'STYLE') { if (!e.__見た) { e.__見た = 1; 形を直す(e); } } else { var s = e.getAttribute && e.getAttribute('style'), m = s && /url\(\s*(['"]?)([^'")]+)\1\s*\)/.exec(s); if (m && 中の絵か(m[2])) 絵が来たら(m[2], function (b) { e.setAttribute('style', e.getAttribute('style').split(m[2]).join(b)); }); } });
  }
  new MutationObserver(function (列) { 列.forEach(function (r) { if (r.type === 'attributes') { if (r.target.tagName === 'IMG') 絵を直す(r.target); else if (r.target.tagName === 'IFRAME') 枠を直す(r.target); } else r.addedNodes.forEach(見る); }); }).observe(document, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });

  // ---- 選ぶ
  function 台本の要素か(e) { return e && e.nodeType === 1 && e !== document.documentElement && e !== document.body && !e.__自分; }
  function 要素に(t) { var e = t && t.nodeType === 1 ? t : t && t.parentElement; if (!e) return null; var s = e.closest('svg'); if (s) e = s; while (e && /^(BR|WBR)$/.test(e.tagName)) e = e.parentElement; return 台本の要素か(e) ? e : null; }
  function 見えるか(e) { var r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; }
  function 字々(e) { var w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), n, 出 = []; while ((n = w.nextNode()) && 出.length < 16) { var t = n.data.replace(/^\s+|\s+$/g, ''); if (t && !/^(SCRIPT|STYLE)$/.test(n.parentElement.tagName)) 出.push(t.slice(0, 600)); } return 出; }
  function 強さ(s) { return (s.match(/#[\w-]+/g) || []).length * 100 + (s.match(/\.[\w-]+|\[[^\]]+\]|:(?!:)[\w-]+/g) || []).length * 10 + (s.replace(/[.#:\[][^\s>+~]*/g, ' ').match(/[a-z][\w-]*/gi) || []).length; }
  function 元の決め(e, 名) { // その要素に当たっている決まりの字（7.2cqw・clamp(…)）。計算したあとの px ではなく、書いてあるまま
    var 勝 = -1, 値 = '';
    function 回る(rs) { for (var i = 0; i < rs.length; i++) { var r = rs[i]; if (r.cssRules && r.cssRules.length && !r.selectorText) { if (r.media && !matchMedia(r.media.mediaText).matches) continue; 回る(r.cssRules); continue; } if (!r.selectorText || !r.style) continue; var v = r.style.getPropertyValue(名); if (!v) continue; r.selectorText.split(/,(?![^(]*\))/).forEach(function (s) { try { if (e.matches(s)) { var k = 強さ(s); if (k >= 勝) { 勝 = k; 値 = v; } } } catch (x) { } }); } }
    try { for (var i = 0; i < document.styleSheets.length; i++) { var rs = null; try { rs = document.styleSheets[i].cssRules; } catch (x) { continue; } if (rs) 回る(rs); } } catch (x) { }
    return 値.trim();
  }
  function 色々() {
    var 出 = [], 見た = {}, 試 = document.createElement('i'); 試.__自分 = 1; 試.style.display = 'none'; document.body.appendChild(試);
    try { [document.documentElement, document.body].forEach(function (e) { for (var i = 0; i < document.styleSheets.length; i++) { var rs = null; try { rs = document.styleSheets[i].cssRules; } catch (x) { continue; } for (var k = 0; rs && k < rs.length; k++) { var r = rs[k]; if (!r.selectorText || !r.style) continue; try { if (!e.matches(r.selectorText)) continue; } catch (x) { continue; } for (var q = 0; q < r.style.length; q++) { var n = r.style[q]; if (n.indexOf('--') !== 0 || 見た[n]) continue; 試.style.color = ''; 試.style.color = r.style.getPropertyValue(n).trim(); if (!試.style.color) continue; 見た[n] = 1; var c = getComputedStyle(e).getPropertyValue(n).trim(); 試.style.color = c; 出.push({ 名: n, 色: getComputedStyle(試).color }); } } } }); } catch (x) { }
    試.remove(); var 同 = {}; return 出.filter(function (x) { if (同[x.色]) return false; 同[x.色] = 1; return true; }).slice(0, 14);
  }
  function 項目は(e) { for (var i = 項目.length - 1; i >= 0; i--) { try { var x = document.querySelector(項目[i].所); if (x && (x === e || x.contains(e))) return 項目[i].id; } catch (z) { } } return ''; }
  function 探し方(e) { if (e.id) return '#' + e.id; var c = (e.getAttribute('class') || '').split(/\s+/).filter(function (x) { return x && /^[\w-]+$/.test(x); }); for (var i = 0; i < c.length; i++) { var s = e.tagName.toLowerCase() + '.' + c[i]; if (document.querySelector(s) === e) return s; } var p = e.parentElement, n = 1, b = e; while ((b = b.previousElementSibling)) if (b.tagName === e.tagName) n++; return (p && p !== document.body ? 探し方(p) : 'body') + '>' + e.tagName.toLowerCase() + ':nth-of-type(' + n + ')'; }
  function 選ぶ(e, 静か) {
    今 = e; 枠を描く(); if (!e) { if (!静か) 出す({ 選: null }); return; }
    var s = e.closest('[data-sg]'), c = getComputedStyle(e), 親 = e.parentElement;
    出す({ 静か: !!静か, 選: { sg: s ? +s.getAttribute('data-sg') : -1, 生: s !== e, 名: e.tagName.toLowerCase(), 字: 詰(e.innerText || e.getAttribute('alt') || e.getAttribute('aria-label') || '').slice(0, 300), 字々: 字々(e), 類: (e.getAttribute('class') || '').slice(0, 80), 項: 項目は(e), 所: 探し方(e), 上へ: 台本の要素か(親),
      形: { 字: c.fontSize, 太: c.fontWeight, 色: c.color, 地: c.backgroundColor, 揃: c.textAlign }, 元: { 'font-size': 元の決め(e, 'font-size'), 'margin-top': 元の決め(e, 'margin-top') || 元の決め(e, 'margin'), 'font-weight': 元の決め(e, 'font-weight') }, 色々: 静か ? null : 色々() } });
  }
  // 下の板で隠れたら 見える所まで上げる（板が開いた・閉じた時も。自分でよそへ送ってある時は動かさない）
  var 前高 = innerHeight; function 見える所へ() { if (!今 || !今.isConnected) return; var r = 今.getBoundingClientRect(), 余 = r.bottom + 14 - innerHeight; if (余 > 0 && r.top < 前高) scrollBy({ top: Math.min(余, Math.max(0, r.top - 70)), behavior: 'smooth' }); }
  addEventListener('resize', function () { if (innerHeight < 前高) 見える所へ(); 前高 = innerHeight; });
  function 枠を描く() {
    if (!枠) { 枠 = document.createElement('div'); 枠.__自分 = 1; 枠.setAttribute('aria-hidden', 'true'); 枠.style.cssText = 'position:fixed!important;z-index:2147483647!important;pointer-events:none!important;border:3px solid #ff4f7b!important;border-radius:6px!important;box-shadow:0 0 0 2px #fff,0 0 0 9999px rgba(0,0,0,.10)!important;box-sizing:border-box!important;margin:0!important;background:none!important;display:none'; document.documentElement.appendChild(枠); (function 回() { 合わせる(); requestAnimationFrame(回); })(); }
    合わせる();
  }
  function 合わせる() { if (!枠) return; if (!今 || !今.isConnected || !見えるか(今) || 様 !== '選ぶ') { if (枠.style.display !== 'none') 枠.style.display = 'none'; return; } var r = 今.getBoundingClientRect(), k = [r.left - 4, r.top - 4, r.width + 8, r.height + 8].map(function (x) { return Math.round(x) + 'px'; }), j = k.join(); if (枠.__前 === j && 枠.style.display === 'block') return; 枠.__前 = j; 枠.style.left = k[0]; 枠.style.top = k[1]; 枠.style.width = k[2]; 枠.style.height = k[3]; 枠.style.display = 'block'; }
  ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend', 'dblclick', 'submit', 'keydown'].forEach(function (n) { addEventListener(n, function (e) { if (様 !== '選ぶ') return; e.stopImmediatePropagation(); if (n === 'submit' || n === 'mousedown' || n === 'dblclick') e.preventDefault(); }, { capture: true, passive: n === 'touchstart' || n === 'touchend' ? true : false }); });
  addEventListener('click', function (e) { if (様 !== '選ぶ' || 内から) return; e.preventDefault(); e.stopImmediatePropagation(); var t = 要素に(e.target); 選ぶ(t === 今 ? null : t); if (今) setTimeout(見える所へ, 160); }, true);
  // 触る: 同じページの中の行き先は自分で動かす。よそは宿に渡す
  addEventListener('click', function (e) { if (様 === '選ぶ') return; var a = e.target.closest && e.target.closest('a[href]'); if (!a || e.defaultPrevented) return; e.preventDefault(); var h = a.getAttribute('href'); if (h.charAt(0) === '#') { var x = h.length > 1 && document.getElementById(decodeURIComponent(h.slice(1))); if (x) x.scrollIntoView({ behavior: 'smooth' }); else scrollTo({ top: 0, behavior: 'smooth' }); } else 出す({ 外: h }); });
  var 内から = false;
  function 項目へ(id, 静か) {
    var k = 項目.filter(function (x) { return x.id === id; })[0]; if (!k) return; (k.前に || []).forEach(function (s) { try { var b = document.querySelector(s.押す); if (b && !(s.無ければ && document.querySelector(s.無ければ))) { 内から = true; b.click(); 内から = false; } } catch (x) { 内から = false; } });
    try { var e = document.querySelector(k.所); if (e) { e.scrollIntoView({ behavior: 静か ? 'auto' : 'smooth', block: 'start' }); if (!静か) 選ぶ(null, true); } } catch (x) { }
  }
  var 巻針 = 0; addEventListener('scroll', function () { if (巻針) return; 巻針 = setTimeout(function () { 巻針 = 0; 出す({ 位: Math.round(scrollY) }); }, 200); }, { passive: true });

  addEventListener('message', function (ev) {
    var d = ev.data; if (!d || d.作業場へ !== 合言) return;
    if (d.絵) { var b = URL.createObjectURL(d.絵); 絵[d.名] = b; (頼んだ[d.名] || []).splice(0).forEach(function (f) { try { f(b); } catch (e) { } }); return; }
    if (d.様) { 様 = d.様; if (様 !== '選ぶ') 合わせる(); }
    if (d.項目へ) 項目へ(d.項目へ, d.静か);
    if (typeof d.位 === 'number') { scrollTo(0, d.位); }
    if (d.外す) 選ぶ(null);
    if (d.親へ && 今) { var p = 今.parentElement; if (台本の要素か(p)) 選ぶ(p); }
    if (typeof d.選び直す === 'number') { var e = d.選び直す >= 0 ? document.querySelector('[data-sg="' + d.選び直す + '"]') : null; if (e && d.生) { var 似 = Array.prototype.filter.call(e.querySelectorAll(d.生.名), function (x) { return 詰(x.innerText || '').slice(0, 300) === d.生.字; })[0]; e = 似 || null; } 選ぶ(e, true); }
  });
  function 済() { if (済んだ) return; 済んだ = true; var 所 = {}; 項目.forEach(function (k) { try { var e = document.querySelector(k.所), s = e && e.closest('[data-sg]'); if (s) 所[k.id] = +s.getAttribute('data-sg'); } catch (x) { } }); 出す({ 準備: true, 誤: 誤, 項の番: 所 }); }
  addEventListener('load', function () { setTimeout(済, 60); }); document.addEventListener('DOMContentLoaded', function () { setTimeout(済, 900); });
};
