// 版3（12-25 けんじ「入力欄は一個、送信先を打ち分けるスタイルで」）: 宿の入力欄で打った字を、打つそばから選んだ文に出す（欄書き）。決める・やめる は 直書きと同じ道
// 版2（12-25 けんじ「文言を直接かきかえたり、ブロック？を消せるように」「極力開くのや変更を早く」「複数の塊を選べるとか」）: 直した差を 開いたままのページに当てる・文をその場で書く・いくつも選ぶ・枠に名前・鍵盤の近道
// 作業場の指（版1）2026-12-25 セツナ: 作業場が開くページ（iframe）の中に入れる小さな係。塊/作業場_中.js が、この関数の字をページの頭に差しこむ。
//  ・ページは 宿から切り離した枠（sandbox、同じ家の印なし）で動く。宿の鍵・覚え・画面には触れない。宿とは postMessage だけで話す
//  ・選ぶ: 押した要素を知らせる（ページのボタンは動かさない）／触る: ページをそのまま動かす。よそへの行き先は 宿に渡すだけで、自分では開かない
//  ・絵: 住所が「この品の棚の中」の絵は、宿からもらって中で出す
// 版4（12-27 けんじ「画面が見えないこと、実際の画面で開くよであっても見えるようにしたいね」「左右スワイプで戻るとか進むができるように」）: ページの中のお試しを宿からもらって枠の中で動かす（塊/作業場のお試し.js）・横への払いを宿に伝える（塊/指の払い.js）
// 版5（12-28 頼まれた事: 作業場にチラシ作り）: 紙（body に data-kami。A4の頁に .oki で物を置いた物）では、選んだ物を 指で動かす・角で大きさを変える・矢印の鍵で少しずつ動かす。離した時に 宿へ1回だけ伝える
// 版6（12-30 頼まれた事: 押す=選ぶ、もう一度=やめる、長押し=まとめて、引っぱる=動かす）: 選んだ物を もう一度押すと やめる（字を書くのは 道具の「字を直す」から）。サイトでは、選んだまとまりを引っぱると 同じ囲みの中で順番が替わる（離した時に 宿へ { 順替え } を1回）
window.作業場の指 = function (合言, 項目, 指の払い) {
  'use strict'; 項目 = 項目 || [];
  var 様 = '選ぶ', 今 = null, 多 = [], 揃 = false, 枠 = null, 書 = null, 書ける = '', 誤 = [], 絵 = {}, 頼んだ = {}, 済んだ = false;
  function 出す(x) { x.作業場 = 合言; try { parent.postMessage(x, '*'); } catch (e) { } }
  addEventListener('error', function (e) { if (e.target && e.target !== window && e.target.tagName) return; if (誤.length < 5) 誤.push(String(e.message || '').slice(0, 160)); if (済んだ) 出す({ 誤: 誤 }); }, true);
  function 詰(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }

  // ---- 絵
  function 中の絵か(u) { return !!u && !/^(data:|blob:|https?:|\/\/|#|about:|javascript:)/i.test(u); }
  function 頼む(名) { 名 = 名.replace(/[?#].*$/, '').replace(/^\.\//, ''); if (!頼んだ[名]) { 頼んだ[名] = []; 出す({ 絵を: 名 }); } return 名; }
  function 絵が来たら(名, f) { 名 = 頼む(名); if (絵[名]) f(絵[名]); else 頼んだ[名].push(f); }
  var 白 = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
  function 絵を直す(e) { var u = e.getAttribute('data-sg-src') || e.getAttribute('src'); if (!中の絵か(u)) return; e.removeAttribute('data-sg-src'); e.src = 白; 絵が来たら(u, function (b) { e.src = b; }); }
  // ---- お試し（ページの中の別の頁）: 中身を宿からもらい、もう1つ切り離した枠として ここで開く
  var 試々 = []; function 枠を直す(e) { var u = e.getAttribute('src'); if (!中の絵か(u)) return; e.removeAttribute('src'); お試しに(e, u); }
  function お試しに(e, u) { e.__試 = u; if (試々.indexOf(e) < 0) 試々.push(e); e.srcdoc = '<body style="margin:0;display:grid;place-items:center;height:100vh;font:700 15px/1.8 sans-serif;text-align:center;color:#5a4a30;background:#f6efe0">お試しを出しているよ…'; 出す({ お試しを: u, 題: e.title || '' }); }
  var 枠元 = Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype, 'src'); if (枠元 && 枠元.set) Object.defineProperty(HTMLIFrameElement.prototype, 'src', { configurable: true, enumerable: true, get: 枠元.get, set: function (v) { if (中の絵か(String(v))) お試しに(this, String(v)); else 枠元.set.call(this, v); } });
  function お試しから(ev, d) { // 中の枠からの知らせ: 外への行き先・横への払い・もう一度
    var e = 試々.filter(function (x) { return x.contentWindow === ev.source; })[0]; if (!e) return;
    if (d.お試し外) 出す({ 外: String(d.お試し外) }); if (d.お試しもと) 出す({ もと: true }); if (d.お試しもう一度) お試しに(e, e.__試);
    if (d.お試し払) { var v = d.値; if (d.お試し払 === '始' && v) { var r = e.getBoundingClientRect(); v = { x: r.left + v.x, y: r.top + v.y, 手: v.手, 速: v.速 }; } 出す({ 払: d.お試し払, 値: v }); }
  }
  if (指の払い) 指の払い(window, function (段, 値) { if (書 && 段 === '始') 書き終える(false); 出す({ 払: 段, 値: 値 }); });
  var 枠止め = document.createElement('style'); 枠止め.__自分 = 1; 枠止め.textContent = 'html:not([data-sg触]) iframe{pointer-events:none!important}[data-sg動],[data-sg引]{touch-action:none!important;cursor:move}'; (document.head || document.documentElement).appendChild(枠止め); // 選ぶ間は 中の枠に指を取らせない（押すと その囲みを選べる）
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
  function 要素に(t) { var e = t && t.nodeType === 1 ? t : t && t.parentElement; if (!e) return null; var s = e.closest('svg'); if (s) e = s; while (e && /^(BR|WBR)$/.test(e.tagName)) e = e.parentElement; if (e && 紙か() && !e.closest('.oki')) return null; return 台本の要素か(e) ? e : null; }
  function 見えるか(e) { var r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; }
  function 字々(e) { var w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), n, 出 = []; while ((n = w.nextNode()) && 出.length < 16) { var t = n.data.replace(/^\s+|\s+$/g, ''); if (t && !/^(SCRIPT|STYLE)$/.test(n.parentElement.tagName)) 出.push(t.slice(0, 600)); } return 出; }
  function 強さ(s) { return (s.match(/#[\w-]+/g) || []).length * 100 + (s.match(/\.[\w-]+|\[[^\]]+\]|:(?!:)[\w-]+/g) || []).length * 10 + (s.replace(/[.#:\[][^\s>+~]*/g, ' ').match(/[a-z][\w-]*/gi) || []).length; }
  function 元の強(e, 名) { 元の決め(e, 名); return 決めの強; } var 決めの強 = 0;
  function 元の決め(e, 名) { // その要素に当たっている決まりの字（7.2cqw・clamp(…)）。計算したあとの px ではなく、書いてあるまま
    var 勝 = -1, 値 = '';
    function 回る(rs) { for (var i = 0; i < rs.length; i++) { var r = rs[i]; if (r.cssRules && r.cssRules.length && !r.selectorText) { if (r.media && !matchMedia(r.media.mediaText).matches) continue; 回る(r.cssRules); continue; } if (!r.selectorText || !r.style) continue; var v = r.style.getPropertyValue(名); if (!v) continue; r.selectorText.split(/,(?![^(]*\))/).forEach(function (s) { try { if (e.matches(s)) { var k = 強さ(s); if (k >= 勝) { 勝 = k; 値 = v; } } } catch (x) { } }); } }
    try { for (var i = 0; i < document.styleSheets.length; i++) { var rs = null; try { rs = document.styleSheets[i].cssRules; } catch (x) { continue; } if (rs) 回る(rs); } } catch (x) { }
    決めの強 = Math.max(0, 勝); return 値.trim();
  }
  function 色々() {
    var 出 = [], 見た = {}, 試 = document.createElement('i'); 試.__自分 = 1; 試.style.display = 'none'; document.body.appendChild(試);
    try { [document.documentElement, document.body].forEach(function (e) { for (var i = 0; i < document.styleSheets.length; i++) { var rs = null; try { rs = document.styleSheets[i].cssRules; } catch (x) { continue; } for (var k = 0; rs && k < rs.length; k++) { var r = rs[k]; if (!r.selectorText || !r.style) continue; try { if (!e.matches(r.selectorText)) continue; } catch (x) { continue; } for (var q = 0; q < r.style.length; q++) { var n = r.style[q]; if (n.indexOf('--') !== 0 || 見た[n]) continue; 試.style.color = ''; 試.style.color = r.style.getPropertyValue(n).trim(); if (!試.style.color) continue; 見た[n] = 1; var c = getComputedStyle(e).getPropertyValue(n).trim(); 試.style.color = c; 出.push({ 名: n, 色: getComputedStyle(試).color }); } } } }); } catch (x) { }
    試.remove(); var 同 = {}; return 出.filter(function (x) { if (同[x.色]) return false; 同[x.色] = 1; return true; }).slice(0, 14);
  }
  function 項目は(e) { for (var i = 項目.length - 1; i >= 0; i--) { try { var x = document.querySelector(項目[i].所); if (x && (x === e || x.contains(e))) return 項目[i].id; } catch (z) { } } return ''; }
  function 探し方(e) { if (e.id) return '#' + e.id; var c = (e.getAttribute('class') || '').split(/\s+/).filter(function (x) { return x && /^[\w-]+$/.test(x); }); for (var i = 0; i < c.length; i++) { var s = e.tagName.toLowerCase() + '.' + c[i]; if (document.querySelector(s) === e) return s; } var p = e.parentElement, n = 1, b = e; while ((b = b.previousElementSibling)) if (b.tagName === e.tagName) n++; return (p && p !== document.body ? 探し方(p) : 'body') + '>' + e.tagName.toLowerCase() + ':nth-of-type(' + n + ')'; }
  // 同じ形: 札の名とクラスが同じ物。クラスが無ければ、いちばん近い 名のある囲みの中の 同じ札
  function 名々(e) { return (e.getAttribute('class') || '').split(/\s+/).filter(function (x) { return /^[a-zA-Z_][\w-]*$/.test(x); }); }
  function 群の選び(e) { var t = e.tagName.toLowerCase(), c = 名々(e); if (c.length) return t + '.' + c.join('.'); for (var p = e.parentElement, 下 = ''; p && p !== document.body; p = p.parentElement) { var d = 名々(p); if (d.length) return p.tagName.toLowerCase() + '.' + d.join('.') + ' ' + t; if (p.id && /^[a-zA-Z][\w-]*$/.test(p.id)) return '#' + p.id + ' ' + t; } return ''; }
  function 群を(e) { var s = 群の選び(e); if (!s) return null; var a; try { a = Array.prototype.slice.call(document.querySelectorAll(s)).filter(function (x) { return !x.__自分; }); } catch (x) { return null; } return { 選び: s, 数: a.length, 強: Math.max.apply(null, ['font-size', 'color', 'background', 'background-color', 'padding', 'margin-top', 'margin', 'text-align', 'font-weight', 'border-radius'].map(function (k) { return 元の強(e, k); })) , 々: a }; }
  function 四(c, 名) { return ['top', 'right', 'bottom', 'left'].map(function (k) { return Math.round(parseFloat(c.getPropertyValue(名 + '-' + k)) || 0); }); }
  function 印は(e) { return e.hasAttribute('data-sg') ? +e.getAttribute('data-sg') : -1; }
  // ---- 紙（A4に物を置いた頁）: 置いた物 = .oki。場所は style の left・top・width・height（px）
  function 紙か() { return !!document.body && document.body.hasAttribute('data-kami'); }
  function 置物(e) { return 紙か() && e && e.closest ? e.closest('.oki') : null; }
  function 置形(o) { var s = o.style; return { x: parseFloat(s.left) || 0, y: parseFloat(s.top) || 0, w: parseFloat(s.width) || o.offsetWidth || 0, h: parseFloat(s.height) || o.offsetHeight || 0 }; }
  function 置印(o) { var z = 置形(o), 紙 = o.closest('.kami'); z.sg = 印は(o); z.頁 = Array.prototype.indexOf.call(document.querySelectorAll('.kami'), 紙); return z; }
  function 置印を付ける() { var o = 様 === '選ぶ' && !書 && 多.length === 1 ? 置物(今) : null; Array.prototype.forEach.call(document.querySelectorAll('[data-sg動]'), function (x) { if (x !== o) x.removeAttribute('data-sg動'); }); if (o && 印は(o) >= 0) o.setAttribute('data-sg動', ''); 引く支度(); }
  function 選ぶ(e, 静か, 残す) { // 残す = いくつも選んでいるのを そのままにする
    if (!残す) { 多 = e ? [e] : []; 揃 = false; } 今 = e; 書ける = ''; 枠を描く(); 置印を付ける(); if (!e) { if (!静か) 出す({ 選: null }); return; }
    var s = e.closest('[data-sg]'), c = getComputedStyle(e), g = 群を(e);
    出す({ 静か: !!静か, 選: { sg: s ? +s.getAttribute('data-sg') : -1, 幅: e.tagName === 'IMG' ? 絵幅(e) : 0, 生: s !== e, 名: e.tagName.toLowerCase(), 字: 詰(e.innerText || e.getAttribute('alt') || e.getAttribute('aria-label') || '').slice(0, 300), 字々: 字々(e), 類: (e.getAttribute('class') || '').slice(0, 80), 項: 項目は(e), 所: 探し方(e), 上へ: 台本の要素か(e.parentElement) && !(紙か() && e.parentElement.classList.contains('kami')), 置: 置物(e) ? 置印(置物(e)) : null,
      群: g && { 選び: g.選び, 数: g.数, 強: g.強, 印々: g.々.map(印は).filter(function (x) { return x >= 0; }) }, 揃: 揃, まとめ: まとめ中, 多: 多.length > 1 ? 多.map(function (x) { return { sg: 印は(x), 名: x.tagName.toLowerCase(), 字: 詰(x.innerText || x.getAttribute('alt') || '').slice(0, 120), 元: 元々(x), 中: 四(getComputedStyle(x), 'padding'), 上: 四(getComputedStyle(x), 'margin')[0] }; }) : null, 直書: 直書きの形(e, s),
      形: { 字: c.fontSize, 太: c.fontWeight, 色: c.color, 地: c.backgroundColor, 揃: c.textAlign, 角: c.borderTopLeftRadius, 中: 四(c, 'padding'), 上: 四(c, 'margin')[0] }, 元: 元々(e), 色々: 静か ? null : 色々() } });
  }
  function 中幅(e) { var p = e.parentElement, c = getComputedStyle(p); return Math.max(1, p.clientWidth - (parseFloat(c.paddingLeft) || 0) - (parseFloat(c.paddingRight) || 0)); }
  function 絵幅(e) { return Math.min(100, Math.round(e.getBoundingClientRect().width / 中幅(e) * 100)); }
  function 元々(e) { return { 'font-size': 元の決め(e, 'font-size'), 'margin-top': 元の決め(e, 'margin-top') || 元の決め(e, 'margin'), 'font-weight': 元の決め(e, 'font-weight') }; }
  function 足す(e) { if (!e) return; var i = 多.indexOf(e); 揃 = false; if (i >= 0) { 多.splice(i, 1); 選ぶ(多[多.length - 1] || null, false, true); } else { 多 = 多.filter(function (x) { return !x.contains(e) && !e.contains(x); }).concat([e]); 選ぶ(e, false, true); } }

  // ---- 文をその場で書く: 道具の「字を直す」を押すと、宿の欄（チャットと同じ部品）で書ける。打つそばから ここの字が変わる
  function 直書きの形(e, s) { // 'html' = 元の字そのまま / '台本' = ページが動いてから出した字 / '' = 直に書けない
    if (/^(IMG|SVG|IFRAME|INPUT|TEXTAREA|SELECT|VIDEO|CANVAS|HR|TABLE|TR|UL|OL)$/i.test(e.tagName)) return ''; if (!Array.prototype.some.call(e.childNodes, function (n) { return n.nodeType === 3 && /\S/.test(n.data); })) return '';
    if (s === e && !Array.prototype.some.call(e.querySelectorAll('*'), function (x) { return !x.hasAttribute('data-sg') || /^(IFRAME|SELECT|TEXTAREA|INPUT)$/.test(x.tagName); })) return 'html'; return 字々(e).length <= 16 ? '台本' : '';
  }
  function 字の節(e) { var w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), n, 出 = []; while ((n = w.nextNode())) if (/\S/.test(n.data)) 出.push(n); return 出; }
  function 控える(e) { return [e, Array.prototype.map.call(e.childNodes, function (n) { return n.nodeType === 1 ? 控える(n) : [n, n.data]; })]; }
  function 控えに戻す(k) { while (k[0].firstChild) k[0].removeChild(k[0].firstChild); k[1].forEach(function (x) { if (Array.isArray(x[1])) 控えに戻す(x); else x[0].data = x[1]; k[0].appendChild(x[0]); }); }
  function 木に(e, 旧) { return Array.prototype.reduce.call(e.childNodes, function (出, n) { if (n.nodeType === 8) 出.push({ 注: n.data }); else if (n.nodeType === 3) 出.push({ t: 旧[n.data] || !/\u00a0/.test(n.data) ? n.data : n.data.replace(/\u00a0/g, ' ') }); else if (n.nodeType === 1) { if (n.hasAttribute('data-sg')) 出.push({ sg: +n.getAttribute('data-sg'), c: 木に(n, 旧) }); else if (n.tagName === 'BR') 出.push({ br: 1 }); else 出 = 出.concat(木に(n, 旧)); } return 出; }, []); }
  function 直の字(e) { return Array.prototype.some.call(e.childNodes, function (n) { return n.nodeType === 3 && /\S/.test(n.data); }); }
  function 書く元(e, 型) { var 旧 = {}, 節 = 字の節(e); 節.forEach(function (n) { 旧[n.data] = 1; }); return { e: e, 型: 型, 控: 控える(e), 旧: 旧, 旧々: 節.map(function (n) { return n.data; }), 節: 節 }; }
  function 書き終える(やめ) {
    var w = 書; if (!w) return; 書 = null; var e = w.e; if (字の節(e).map(function (n) { return n.data; }).join('\u0001') === w.旧々.join('\u0001') && !e.querySelector('br:not([data-sg])')) { 出す({ 書いた: null }); 枠を描く(); return; }
    if (やめ) { 控えに戻す(w.控); 出す({ 書いた: null }); 枠を描く(); return; }
    var 変 = 字の節(e).map(function (n) { return n.data; }).join('\u0001') !== w.旧々.join('\u0001') || e.querySelectorAll('br:not([data-sg])').length; if (!変) { 出す({ 書いた: null }); 枠を描く(); return; }
    if (w.型 === 'html') 出す({ 書いた: { sg: +e.getAttribute('data-sg'), 木: 木に(e, w.旧) } });
    else { var 新 = 字の節(e).map(function (n) { return n.data.replace(/\u00a0/g, ' '); }); 出す({ 書いた: { 旧: w.旧々, 新: w.節.map(function (n) { return n.isConnected && e.contains(n) ? n.data.replace(/\u00a0/g, ' ') : ''; }), 増: 新.length > w.旧々.length } }); } 枠を描く();
  }
  // ---- 欄書き: 宿の入力欄から届く字を、選んだ文に当てる。見えている字と 新しい字の 前と後ろの同じ所を除いた まん中だけを替えるので、中の太字などは残る
  function 写し(e) { // 見える字と、その1字ずつの居場所。続く空白は1つに、br は改行に
    var 字 = '', 位 = [], 空 = null;
    (function 回(p) { Array.prototype.forEach.call(p.childNodes, function (n) {
      if (n.nodeType === 3) { for (var i = 0; i < n.data.length; i++) { if (/[ \t\r\n\f]/.test(n.data.charAt(i))) { if (空 && 空.n === n) 空.j = i + 1; else 空 = 空 || { n: n, i: i, j: i + 1 }; continue; } if (空) { if (字 && !/\n$/.test(字)) { 字 += ' '; 位.push(空); } 空 = null; } 字 += n.data.charAt(i); 位.push({ n: n, i: i, j: i + 1 }); } }
      else if (n.nodeType === 1) { if (n.tagName === 'BR') { 空 = null; 字 += '\n'; 位.push({ b: n }); } else if (!/^(SCRIPT|STYLE|SVG)$/i.test(n.tagName)) 回(n); } }); })(e);
    while (/\n$/.test(字)) { 字 = 字.slice(0, -1); 位.pop(); } return { 字: 字, 位: 位 };
  }
  function 均(s) { return String(s).replace(/\r/g, '').replace(/[ \t]+/g, ' ').replace(/ ?\n ?/g, '\n').replace(/^ +|[ \n]+$/g, ''); }
  function 欄書き() { if (!今 || !書ける || 書) return; 書 = 書く元(今, 書ける); 枠を描く(); 出す({ 欄字: 写し(今).字, 型: 書.型 }); }
  function 打つ(新) {
    if (!書) return; var e = 書.e, w = 写し(e), 旧 = w.字, p = 0, s = 0, z; 新 = 均(新); if (書.型 !== 'html') 新 = 新.replace(/\n/g, ''); if (旧 === 新) return;
    while (p < 旧.length && p < 新.length && 旧.charAt(p) === 新.charAt(p)) p++; while (s < 旧.length - p && s < 新.length - p && 旧.charAt(旧.length - 1 - s) === 新.charAt(新.length - 1 - s)) s++;
    if (p && /[\ud800-\udbff]/.test(旧.charAt(p - 1) || 新.charAt(p - 1))) p--; if (s && /[\udc00-\udfff]/.test(旧.charAt(旧.length - s))) s--;
    var 消 = w.位.slice(p, 旧.length - s), 入 = 新.slice(p, 新.length - s).split('\n'), 所 = null, 前 = w.位[p - 1], 後 = w.位[p];
    function 空の字(親, 次) { z = document.createTextNode(''); 親.insertBefore(z, 次); return [z, 0]; }
    if (消.length && 消[0].n) 所 = [消[0].n, 消[0].i]; else if (前 && 前.n && !(後 && 後.n && 前.n.parentNode !== 後.n.parentNode && 後.n.parentNode.contains(前.n))) 所 = [前.n, 前.i + 1]; /* 太字のすぐ後ろに足した字は、太字の外へ */ else if (前 && 前.b) 所 = 空の字(前.b.parentNode, 前.b.nextSibling); else if (後) 所 = 後.n ? [後.n, 後.i] : 空の字(後.b.parentNode, 後.b); else if (書.錨 && e.contains(書.錨)) 所 = [書.錨, 0]; else 所 = 空の字(e, null);
    for (var k = 消.length - 1; k >= 0; k--) { var x = 消[k]; if (x.b) x.b.remove(); else x.n.data = x.n.data.slice(0, x.i) + x.n.data.slice(x.j); }
    var n = 所[0], o = Math.min(所[1], n.data.length); n.data = n.data.slice(0, o) + 入[0] + n.data.slice(o); 書.錨 = n;
    if (入.length > 1) { var 残 = n.splitText(o + 入[0].length), 親 = n.parentNode; 入.slice(1).forEach(function (t) { 親.insertBefore(document.createElement('br'), 残); if (t) 親.insertBefore(document.createTextNode(t), 残); }); }
    合わせる();
  }

  // ---- 差をその場で当てる（塊/作業場の当て方.js の手順）。先に全部の場所を見つけてから動かす。1つでも見つからなければ 何もしないで 断る
  function 当てる(d) {
    if (書) 書き終える(false);
    function 印(a) { var l = document.querySelectorAll('[data-sg="' + a + '"]'); if (l.length !== 1) throw new Error('印 ' + a + ' が ' + l.length); return l[0]; }
    function 字を(e, 旧) { var a = Array.prototype.filter.call(e.childNodes, function (n) { return n.nodeType === 3 && n.data === 旧; }); if (!a.length) a = Array.prototype.filter.call(e.childNodes, function (n) { return n.nodeType === 3 && 詰(n.data) === 詰(旧); }); if (a.length !== 1) throw new Error('字が ' + a.length); return a[0]; }
    var 用; try { 用 = d.手.map(function (h) {
      if (h.k === '形') { var s = 印(h.a); return function () { s.textContent = h.字; 形を直す(s); }; }
      if (h.k === '字') { var n = 字を(印(h.a), h.旧); return function () { if (h.新 === '') n.remove(); else n.data = h.新; }; }
      if (h.k === '外') { var x = 印(h.a); return function () { x.remove(); }; }
      if (h.k === '入') { var p = 印(h.a), 後 = h.後 ? h.後.e != null ? 印(h.後.e) : 字を(p, h.後.字) : null; if (後 && 後.parentNode !== p) throw new Error('親がちがう'); return function () { var t = document.createElement('template'); t.innerHTML = h.html; p.insertBefore(t.content, 後 ? 後.nextSibling : p.firstChild); }; }
      if (h.k === '順') { var q = 印(h.a), 列 = h.順.map(印); if (列.some(function (y) { return y.parentNode !== q; })) throw new Error('親がちがう'); return function () { var 先 = 列.reduce(function (m, y) { return m.compareDocumentPosition(y) & 2 ? y : m; }), 標 = document.createTextNode(''); q.insertBefore(標, 先); 列.forEach(function (y) { q.insertBefore(y, 標); }); 標.remove(); }; }
      var e = 印(h.a); return function () { Object.keys(h.属).forEach(function (k) { if (h.属[k] == null) e.removeAttribute(k); else e.setAttribute(k, h.属[k]); }); (h.外 || []).forEach(function (c) { e.classList.remove(c); }); (h.足 || []).forEach(function (c) { e.classList.add(c); }); Object.keys(h.決 || {}).forEach(function (k) { var v = h.決[k]; e.style.removeProperty(k); if (v != null) { var m = /^(.*?)\s*!\s*important$/i.exec(v); e.style.setProperty(k, m ? m[1] : v, m ? 'important' : ''); } }); };
    }); } catch (x) { 出す({ 当てた: d.印, だめ: String(x.message || x) }); return; }
    try { 用.forEach(function (f) { f(); }); if (d.番) { Array.prototype.slice.call(document.querySelectorAll('[data-sg]')).forEach(function (e) { var v = d.番[+e.getAttribute('data-sg')]; if (v >= 0) e.setAttribute('data-sg', v); else e.removeAttribute('data-sg'); }); Array.prototype.slice.call(document.querySelectorAll('[data-sgn]')).forEach(function (e) { e.setAttribute('data-sg', e.getAttribute('data-sgn')); e.removeAttribute('data-sgn'); }); } } catch (x) { 出す({ 当てた: d.印, だめ: String(x.message || x) }); return; }
    多 = 多.filter(function (e) { return e.isConnected; }); if (今 && !今.isConnected) 今 = 多[多.length - 1] || null; 出す({ 当てた: d.印, 項の番: 項の番々() });
    if (typeof d.選 === 'number') { var y = document.querySelector('[data-sg="' + d.選 + '"]'); 選ぶ(y); if (y) { if (y.getBoundingClientRect().top > innerHeight - 40) scrollBy({ top: y.getBoundingClientRect().top - Math.min(70, innerHeight / 4) }); /* 窓の下に置かれて まるごと見えない時 */ 見える所へ(); } if (y && y.tagName === 'IMG') setTimeout(function () { if (今 === y) 見える所へ(); }, 700); } else 選ぶ(今, true, true);
  }

  // 下の板で隠れたら 見える所まで上げる（板が開いた・閉じた時も。自分でよそへ送ってある時は動かさない）
  var 前高 = innerHeight; function 見える所へ() { if (!今 || !今.isConnected) return; var r = 今.getBoundingClientRect(), 余 = r.bottom + 14 - innerHeight; if (r.top < 0 && r.bottom < 60) scrollBy({ top: r.top - 70, behavior: 'smooth' }); else if (余 > 0 && r.top < 前高) scrollBy({ top: Math.min(余, Math.max(0, r.top - 70)), behavior: 'smooth' }); }
  // 幅が変わっても、見ていた所を見せたままにする
  var 前幅 = innerWidth, 見所 = null; function 見所を覚える() { var e = document.elementFromPoint(innerWidth / 2, Math.min(90, innerHeight / 3)); 見所 = 台本の要素か(e) ? [e, e.getBoundingClientRect().top] : null; }
  addEventListener('resize', function () { if (innerWidth !== 前幅) { 前幅 = innerWidth; if (見所 && 見所[0].isConnected) scrollBy(0, 見所[0].getBoundingClientRect().top - 見所[1]); } else if (innerHeight < 前高) 見える所へ(); 前高 = innerHeight; });

  // ---- 枠: 選んだ所（名前つき）・ほかに選んだ所・パソコンでは 指している所
  var 枠々 = [], 指し = null, 絵の名 = { H1: '見出し', H2: '見出し', H3: '見出し', H4: '見出し', P: '文', A: 'リンク', BUTTON: 'ボタン', IMG: '絵', SVG: '絵', SECTION: '区切り', HEADER: '上の帯', FOOTER: '下の帯', LI: '項目', UL: '並び', OL: '並び', SPAN: '字', B: '字', STRONG: '字' };
  function 板を作る(色, 太) { var d = document.createElement('div'); d.__自分 = 1; d.setAttribute('aria-hidden', 'true'); d.style.cssText = 'position:fixed!important;z-index:2147483647!important;pointer-events:none!important;border:' + 太 + ' ' + 色 + '!important;border-radius:6px!important;box-sizing:border-box!important;margin:0!important;background:none!important;display:none'; document.documentElement.appendChild(d); return d; }
  function 置く(d, e, 余) { if (!e || !e.isConnected || !見えるか(e) || 様 !== '選ぶ') { if (d.style.display !== 'none') { d.style.display = 'none'; d.__前 = ''; } return; } var r = e.getBoundingClientRect(), k = [r.left - 余, r.top - 余, r.width + 余 * 2, r.height + 余 * 2].map(function (x) { return Math.round(x) + 'px'; }), j = k.join(); if (d.__前 === j && d.style.display === 'block') return; d.__前 = j; d.style.left = k[0]; d.style.top = k[1]; d.style.width = k[2]; d.style.height = k[3]; d.style.display = 'block'; if (d.__札) d.__札.style.top = r.top < 26 ? '0' : '-22px'; }
  // 絵の角: 引くと その場で大きさが変わり、離した時に宿へ1回だけ伝える
  var 角 = null, 引 = null; function 角か(e) { return !!角 && e.target === 角 || !!握 && e.target === 握; }
  function 角を作る() {
    角 = document.createElement('i'); 角.__自分 = 1; 角.style.cssText = 'position:absolute!important;right:-17px!important;bottom:-17px!important;width:32px!important;height:32px!important;border-radius:50%!important;border:3px solid #fff!important;box-sizing:border-box!important;background:#ff4f7b!important;box-shadow:0 1px 5px #0007!important;pointer-events:auto!important;touch-action:none!important;cursor:nwse-resize!important;display:none';
    角.addEventListener('pointerdown', function (e) { if (!今) return; e.preventDefault(); try { 角.setPointerCapture(e.pointerId); } catch (x) { } var 置 = 置物(今); if (置) { 引 = { 置: 置, 元: 置形(置), 前: 置.getAttribute('style'), x: e.clientX, y: e.clientY, 比か: /^(img|svg)$/i.test(置.tagName) }; return; } var r = 今.getBoundingClientRect(), p = 今.parentElement.getBoundingClientRect(), 左 = r.left - p.left, 右 = p.right - r.right; 引 = { e: 今, x: e.clientX, y: e.clientY, w: r.width, 比: r.width / Math.max(1, r.height), W: 中幅(今), 倍: Math.abs(左 - 右) < 4 ? 2 : 1, 前: 今.getAttribute('style'), n: 0 }; });
    角.addEventListener('pointermove', function (e) { if (!引) return; if (引.置) { var 元 = 引.元, w2 = Math.max(16, 元.w + e.clientX - 引.x), h2 = Math.max(16, 元.h + e.clientY - 引.y); if (引.比か) { var k = Math.max(w2 / Math.max(1, 元.w), h2 / Math.max(1, 元.h)); w2 = 元.w * k; h2 = 元.h * k; } 引.n = { width: Math.round(w2) + 'px', height: Math.round(h2) + 'px' }; if (引.置.tagName === 'TABLE') delete 引.n.height; 当て(引.置, 引.n); return; } var dx = e.clientX - 引.x, dy = (e.clientY - 引.y) * 引.比, d = Math.abs(dx) * 引.倍 >= Math.abs(dy) ? dx * 引.倍 : dy; 引.n = Math.max(5, Math.min(100, Math.round((引.w + d) / 引.W * 100))); 引.e.style.width = 引.n + '%'; 引.e.style.maxWidth = '100%'; 引.e.style.height = 'auto'; 枠.__札.textContent = '幅 ' + 引.n + '%'; 合わせる(); });
    角.addEventListener('pointerup', function () { var q = 引; 引 = null; if (q && q.置) { if (q.n) 出す({ 置: { sg: 印は(q.置), 決: q.n, 大: true } }); return; } if (q && q.n) 出す({ 幅: q.n }); }); 角.addEventListener('pointercancel', function () { var q = 引; 引 = null; if (q && q.置) { q.置.setAttribute('style', q.前); 合わせる(); return; } if (q) { if (q.前 == null) q.e.removeAttribute('style'); else q.e.setAttribute('style', q.前); 枠を描く(); } }); return 角;
  }
  function 枠を描く() {
    if (!枠) { 枠 = 板を作る('#ff4f7b', '3px solid'); 枠.__札 = document.createElement('b'); 枠.__札.style.cssText = 'position:absolute!important;left:-3px!important;top:-22px;padding:1px 8px!important;border-radius:6px 6px 6px 0!important;background:#ff4f7b!important;color:#fff!important;font:700 12px/18px sans-serif!important;white-space:nowrap!important'; 枠.appendChild(枠.__札); 枠.appendChild(角を作る()); 指し = 板を作る('#ff4f7b88', '2px dashed'); (function 回() { 合わせる(); requestAnimationFrame(回); })(); }
    while (枠々.length < Math.min(多.length, 60)) 枠々.push(板を作る('#ff4f7b', '2px solid')); 枠.style.setProperty('border-color', 書 ? '#2f7bff' : '#ff4f7b', 'important'); 枠.__札.style.setProperty('background', 書 ? '#2f7bff' : '#ff4f7b', 'important'); 枠.style.setProperty('box-shadow', '0 0 0 2px #fff', 'important');
    角.style.setProperty('display', 今 && (置物(今) ? !書 && 印は(置物(今)) >= 0 : 今.tagName === 'IMG' && 印は(今) >= 0) && 多.length < 2 ? 'block' : 'none', 'important'); if (今) 枠.__札.textContent = 書 ? '下の欄で書けるよ' : 多.length > 1 ? 多.length + 'こ選んでいるよ' : 絵の名[今.tagName.toUpperCase()] || (今.children.length ? '囲み' : '字'); 合わせる();
  }
  // 直した所の印（緑）。要素そのものを覚えるので、あとからほかの所を直しても付いたまま
  var 直列 = [], 直板 = [];
  function 直しの印(d, 飛ぶ) {
    直列 = []; if (d) { if (!枠) 枠を描く(); d.印.forEach(function (n) { var e = document.querySelector('[data-sg="' + n + '"]'); if (e) 直列.push(e); });
      d.選び.forEach(function (s) { try { Array.prototype.forEach.call(document.querySelectorAll(s.replace(/::?(before|after|hover|focus(-visible|-within)?|active|marker|placeholder)\b/g, '')), function (e) { if (!e.__自分) 直列.push(e); }); } catch (x) { } });
      直列 = 直列.filter(function (e, i) { return 直列.indexOf(e) === i && 台本の要素か(e) && 見えるか(e); }); 直列 = 直列.filter(function (e) { return !直列.some(function (x) { return x !== e && e.contains(x); }) || d.印.indexOf(印は(e)) >= 0; }).sort(function (a, b) { return a.compareDocumentPosition(b) & 4 ? -1 : 1; }).slice(0, 40); }
    while (直板.length < 直列.length) { var b = 板を作る('#12a150', '3px dashed'); b.__札 = document.createElement('b'); b.__札.style.cssText = 'position:absolute!important;right:-3px!important;top:-22px;padding:1px 8px!important;border-radius:6px 6px 0 6px!important;background:#12a150!important;color:#fff!important;font:700 12px/18px sans-serif!important;white-space:nowrap!important'; b.appendChild(b.__札); 直板.push(b); }
    直板.forEach(function (b, i) { b.__札.textContent = '直した' + (直列.length > 1 ? ' ' + (i + 1) : ''); if (!直列[i]) 置く(b, null, 7); }); 合わせる(); if (d) 出す({ 直所: 直列.length });
    if (飛ぶ && 直列.length && !直列.some(function (e) { var r = e.getBoundingClientRect(); return r.bottom > 20 && r.top < innerHeight - 20; })) 直へ(0);
  }
  function 直へ(i) { var e = 直列[i], b = 直板[i]; if (!e || !e.isConnected) return; var 高 = e.getBoundingClientRect().height; e.scrollIntoView({ behavior: 'smooth', block: 高 > innerHeight * .8 ? 'start' : 'center' }); if (b.animate) b.animate([{ background: '#12a15055' }, { background: '#12a15000' }], { duration: 1200 }); }
  var 指す = null; function 合わせる() { if (!枠) return; 直板.forEach(function (b, i) { if (直列[i]) 置く(b, 直列[i], 7); }); var 的 = 多.length < 2 && !書 && 置物(今) || 今; 置く(枠, 的, 4); if (角 && 的 && (的 !== 今 || 的.tagName === 'IMG' || 置物(的))) { var r = 的.getBoundingClientRect(), 下 = Math.round(Math.max(-17, Math.min(r.height - 20, r.bottom + 26 - innerHeight))) + 'px', 右 = Math.round(Math.max(-17, r.right + 22 - document.documentElement.clientWidth)) + 'px'; if (!引 && 角.__所 !== 下 + 右) { 角.__所 = 下 + 右; 角.style.setProperty('bottom', 下, 'important'); 角.style.setProperty('right', 右, 'important'); } } /* 絵が窓より長い時も、角は見えている所に */ 枠々.forEach(function (d, i) { 置く(d, 多.length > 1 && 多[i] !== 今 ? 多[i] : !i && 的 !== 今 ? 今 : null, 2); }); 置く(指し, 書 || 指す === 今 ? null : 指す, 2); }
  addEventListener('mousemove', function (e) { if (様 !== '選ぶ' || e.sourceCapabilities && e.sourceCapabilities.firesTouchEvents) return; 指す = 要素に(e.target); if (!枠) 枠を描く(); }, true); document.addEventListener('mouseleave', function () { 指す = null; });

  // ---- 紙の物を指で動かす: 選んである物の上から引く。紙のまん中の近くでは 吸いついて、線が出る
  var 動 = null, 中線 = null; function 当て(o, 決) { Object.keys(決).forEach(function (k) { o.style.setProperty(k, 決[k]); }); 合わせる(); }
  function 線を(紙, 出) { if (!中線) { 中線 = document.createElement('div'); 中線.__自分 = 1; 中線.setAttribute('aria-hidden', 'true'); 中線.style.cssText = 'position:fixed!important;z-index:2147483646!important;width:0!important;border-left:2px dashed #ff4f7b!important;pointer-events:none!important;display:none'; document.documentElement.appendChild(中線); } if (!出) { 中線.style.display = 'none'; return; } var r = 紙.getBoundingClientRect(); 中線.style.left = r.left + r.width / 2 - 1 + 'px'; 中線.style.top = r.top + 'px'; 中線.style.height = r.height + 'px'; 中線.style.display = 'block'; }
  function 動きやめる(戻す) { var q = 動; 動 = null; 線を(null, false); if (q && q.済 && 戻す) { q.o.setAttribute('style', q.前); 合わせる(); } return q; }
  addEventListener('pointerdown', function (e) { if (!e.isPrimary || e.button || 様 !== '選ぶ' || 角か(e) || 書 || まとめ中 || 多.length !== 1) return; var o = 置物(今), t = 要素に(e.target); if (!o || !t || 置物(t) !== o || 印は(o) < 0) return; 動 = { o: o, 元: 置形(o), 前: o.getAttribute('style'), x: e.clientX, y: e.clientY, id: e.pointerId, 紙: o.closest('.kami') }; }, true);
  addEventListener('pointermove', function (e) { if (!動 || e.pointerId !== 動.id) return; var dx = e.clientX - 動.x, dy = e.clientY - 動.y; if (!動.済) { if (Math.abs(dx) + Math.abs(dy) < 9) return; 動.済 = true; clearTimeout(長針); try { document.documentElement.setPointerCapture(e.pointerId); } catch (x) { } } e.preventDefault(); var 中 = 動.紙.offsetWidth / 2, x = 動.元.x + dx, 吸 = Math.abs(x + 動.元.w / 2 - 中) < 7; if (吸) x = 中 - 動.元.w / 2; 動.n = { left: Math.round(x * 10) / 10 + 'px', top: Math.round(動.元.y + dy) + 'px' }; 当て(動.o, 動.n); 線を(動.紙, 吸); }, { capture: true, passive: false });
  addEventListener('pointerup', function (e) { if (!動 || e.pointerId !== 動.id) return; var q = 動きやめる(false); if (q.済) { 長 = true; setTimeout(function () { 長 = false; }, 60); if (q.n) 出す({ 置: { sg: 印は(q.o), 決: q.n } }); } }, true);
  addEventListener('pointercancel', function () { 動きやめる(true); }, true);
  // ---- サイトの まとまりを引っぱって 順番を替える: 選んである物の上から引く。同じ囲みの兄弟の間に 桃色の線が出て、離した所に入る
  //  窓より大きいまとまりは、上から引くと 頁を送れなくなるので、丸い取っ手（⠿）からだけ引ける
  var 順 = null, 握 = null, 入線 = null, 引中 = false; function 送り止め(e) { if (順) e.preventDefault(); }
  function 仲間々(e) { return Array.prototype.filter.call(e.parentElement.children, function (x) { return x === e || (印は(x) >= 0 && !x.__自分 && !/^(SCRIPT|STYLE|LINK|META|TEMPLATE|BR)$/.test(x.tagName) && 見えるか(x) && !/^(fixed|absolute)$/.test(getComputedStyle(x).position)); }); }
  function 引く物(e) { // 文の中の字や、1つだけの物は、入っている囲みごと
    if (!e || 紙か()) return null; for (var p = e.parentElement; e !== document.body && p && 印は(e) >= 0; e = p, p = e.parentElement) if (!直の字(p) && !/^(TD|TH|TBODY|THEAD|CAPTION)$/.test(e.tagName) && 仲間々(e).length > 1) return e; return null;
  }
  function 大きいか(e) { return e.getBoundingClientRect().height > innerHeight * .6; }
  function 引く支度() {
    var o = 様 === '選ぶ' && !書 && !まとめ中 && 多.length === 1 ? 引く物(今) : null, 大 = !!o && 大きいか(今); Array.prototype.forEach.call(document.querySelectorAll('[data-sg引]'), function (x) { if (x !== 今 || !o || 大) x.removeAttribute('data-sg引'); });
    if (o && !大) 今.setAttribute('data-sg引', ''); if (!!o !== 引中) { 引中 = !!o; (引中 ? addEventListener : removeEventListener)('touchmove', 送り止め, { capture: true, passive: false }); }
    if (大 && !握 && 枠) { 握 = document.createElement('i'); 握.__自分 = 1; 握.textContent = '⠿'; 握.style.cssText = 'position:absolute!important;right:6px!important;width:44px!important;height:44px!important;border-radius:50%!important;border:3px solid #fff!important;box-sizing:border-box!important;background:#e0457b!important;color:#fff!important;font:700 20px/38px sans-serif!important;text-align:center!important;box-shadow:0 1px 5px #0007!important;pointer-events:auto!important;touch-action:none!important;cursor:move;user-select:none;-webkit-user-select:none'; 枠.appendChild(握); 握.addEventListener('pointerdown', function (e) { if (!e.button) { e.preventDefault(); 引き始め(e); } }); }
    if (握) { 握.style.setProperty('display', 大 ? 'block' : 'none', 'important'); 握を置く(); }
  }
  function 握を置く() { if (!握 || !今 || 握.style.display === 'none') return; var r = 今.getBoundingClientRect(); 握.style.setProperty('top', Math.round(Math.max(6, Math.min(r.height - 50, 10 - r.top))) + 'px', 'important'); }
  addEventListener('scroll', 握を置く, { passive: true });
  function 引き始め(e) { var o = 引く物(今); if (o) 順 = { o: o, x: e.clientX, y: e.clientY, id: e.pointerId }; }
  function 入る所() {
    var 全 = 仲間々(順.o), 近 = null, 近さ = Infinity, x = 順.今x, y = 順.今y; 全.forEach(function (s) { var r = s.getBoundingClientRect(), dx = Math.max(r.left - x, 0, x - r.right), dy = Math.max(r.top - y, 0, y - r.bottom), d = dx * dx + dy * dy; if (d < 近さ) { 近さ = d; 近 = s; } });
    順.先 = null; if (!近 || 近 === 順.o) { 入線を(null); return; }
    var i = 全.indexOf(近), r = 近.getBoundingClientRect(), 隣 = 全[i + 1] || 全[i - 1], q = 隣.getBoundingClientRect(), 横 = Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top) > Math.min(r.height, q.height) / 2, 手前 = 横 ? x < r.left + r.width / 2 : y < r.top + r.height / 2;
    var 残 = 全.filter(function (s) { return s !== 順.o; }), 前 = 手前 ? 近 : 残[残.indexOf(近) + 1] || null; if (前 === (全[全.indexOf(順.o) + 1] || null)) { 入線を(null); return; }
    順.先 = 前 ? { sg: 印は(順.o), 前: 印は(前) } : { sg: 印は(順.o), 末: true };
    入線を(横 ? [(手前 ? r.left : r.right) - 2, r.top, 5, r.height] : [r.left, (手前 ? r.top : r.bottom) - 2, r.width, 5]);
  }
  function 入線を(k) {
    if (!入線) { 入線 = document.createElement('div'); 入線.__自分 = 1; 入線.setAttribute('aria-hidden', 'true'); 入線.setAttribute('data-sg線', ''); 入線.style.cssText = 'position:fixed!important;z-index:2147483646!important;background:#e0457b!important;border-radius:3px!important;box-shadow:0 0 0 2px #fff!important;pointer-events:none!important;display:none'; document.documentElement.appendChild(入線); }
    入線.style.display = k ? 'block' : 'none'; if (k) ['left', 'top', 'width', 'height'].forEach(function (n, i) { 入線.style[n] = Math.round(k[i]) + 'px'; });
  }
  function 引き終える() { var q = 順; 順 = null; if (q && q.済) { clearInterval(q.針); 入線を(null); 枠.style.translate = ''; 枠.style.opacity = ''; 合わせる(); } return q; }
  addEventListener('pointerdown', function (e) { if (順 && !e.isPrimary) { 引き終える(); return; } if (!e.isPrimary || e.button || 様 !== '選ぶ' || 角か(e) || 書 || まとめ中 || 多.length !== 1 || !今.hasAttribute('data-sg引') || !今.contains(e.target)) return; 引き始め(e); }, true);
  addEventListener('pointermove', function (e) {
    if (!順 || e.pointerId !== 順.id) return; var dx = e.clientX - 順.x, dy = e.clientY - 順.y; if (!順.済) {
      if (Math.abs(dx) + Math.abs(dy) < 9) return; 順.済 = true; clearTimeout(長針); try { document.documentElement.setPointerCapture(e.pointerId); } catch (x) { }
      順.針 = setInterval(function () { var y = 順.今y, n = y < 70 ? (y - 70) / 5 : y > innerHeight - 70 ? (y - innerHeight + 70) / 5 : 0; if (n) { scrollBy({ top: Math.max(-16, Math.min(16, n)), behavior: 'instant' }); 入る所(); } }, 16); }
    e.preventDefault(); 順.今x = e.clientX; 順.今y = e.clientY; 枠.style.translate = dx + 'px ' + dy + 'px'; 枠.style.opacity = '.7'; 入る所();
  }, true);
  addEventListener('pointerup', function (e) { if (!順 || e.pointerId !== 順.id) return; var q = 引き終える(); if (q.済) { 長 = true; setTimeout(function () { 長 = false; }, 60); if (q.先) 出す({ 順替え: q.先 }); } }, true);
  addEventListener('pointercancel', 引き終える, true);
  // ---- 押した時
  var 長針 = 0, 長 = false, 押位 = null, まとめ中 = false;
  ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend', 'dblclick', 'submit', 'keydown', 'keyup', 'keypress', 'contextmenu', 'dragstart', 'beforeinput', 'input'].forEach(function (n) { addEventListener(n, function (e) {
    if (様 !== '選ぶ' || 角か(e)) return; e.stopImmediatePropagation(); if (n === 'keydown') { 鍵(e); return; }
    if (n === 'pointerdown') { 長 = false; 押位 = [e.clientX, e.clientY]; clearTimeout(長針); if (!e.button) { var t = 要素に(e.target); 長針 = setTimeout(function () { 長 = true; if (書) 書き終える(false); if (まとめ中 || 多.length > 1) { まとめ中 = false; 選ぶ(null); 出す({ まとめ終: true }); } /* もう一度の長押しで、選んだ物を全部はずして ふつうに戻る（12-25 けんじ「もう一回長押ししたら、その選択ごと全てリセットして、また通常モードに戻る感じ」） */ else if (!t) return; else { まとめ中 = true; if (多.indexOf(t) >= 0) 選ぶ(今, false, true); else 足す(t); } try { navigator.vibrate(12); } catch (x) { } }, 480); } } if (n === 'pointerup') clearTimeout(長針);
    if (n === 'submit' || n === 'mousedown' || n === 'dblclick' || n === 'contextmenu' || n === 'dragstart') e.preventDefault();
  }, { capture: true, passive: n === 'touchstart' || n === 'touchend' ? true : false }); });
  addEventListener('pointermove', function (e) { if (押位 && Math.abs(e.clientX - 押位[0]) + Math.abs(e.clientY - 押位[1]) > 12) clearTimeout(長針); }, true); addEventListener('pointercancel', function () { clearTimeout(長針); }, true);
  addEventListener('click', function (e) {
    if (様 !== '選ぶ' || 内から) return; if (角か(e)) { e.preventDefault(); e.stopImmediatePropagation(); return; } e.preventDefault(); e.stopImmediatePropagation(); if (長) { 長 = false; return; }
    var t = 要素に(e.target); if (書) { if (t && 書.e.contains(t)) { 出す({ 直に: true }); return; } 書き終える(false); } if (e.pointerType === 'mouse') window.focus();
    if (e.shiftKey || e.ctrlKey || e.metaKey || まとめ中) { if (t) 足す(t); return; }
    if (t && t === 今 && 多.length === 1) { 選ぶ(null); return; } /* もう一度 = やめる。字は 道具の「字を直す」から */ 選ぶ(t); if (今) setTimeout(見える所へ, 160);
  }, true);
  function 鍵(e) {
    var k = e.key, 組 = e.ctrlKey || e.metaKey; if (e.isComposing || e.keyCode === 229) return;
    if (書) { if (k === 'Escape') { e.preventDefault(); 書き終える(true); } return; }
    var 矢 = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[k], 物 = 矢 && !e.altKey && !組 && 多.length === 1 && 置物(今); if (物 && 印は(物) >= 0) { e.preventDefault(); var z = 置形(物), 歩 = e.shiftKey ? 10 : 2, 決 = { left: z.x + 矢[0] * 歩 + 'px', top: z.y + 矢[1] * 歩 + 'px' }; 当て(物, 決); 出す({ 置: { sg: 印は(物), 決: 決, 鍵: true } }); return; }
    var 名 = 組 && /^z$/i.test(k) ? (e.shiftKey ? '進む' : '戻る') : 組 && /^y$/i.test(k) ? '進む' : 組 && /^d$/i.test(k) ? '複製' : k === 'Delete' || k === 'Backspace' ? '消す' : e.altKey && k === 'ArrowUp' ? '上へ' : e.altKey && k === 'ArrowDown' ? '下へ' : ''; if (名) { e.preventDefault(); if (名 === '戻る' || 名 === '進む' || 今) 出す({ 鍵: 名 }); return; }
    if (k === 'Escape' && 今) { e.preventDefault(); まとめ中 = false; 選ぶ(null); } else if (k === 'Enter' && 今) { e.preventDefault(); 出す({ 直に: true }); }
  }
  // 触る: 同じページの中の行き先は自分で動かす。よそは宿に渡す
  addEventListener('click', function (e) { if (様 === '選ぶ') return; var a = e.target.closest && e.target.closest('a[href]'); if (!a || e.defaultPrevented) return; e.preventDefault(); var h = a.getAttribute('href'); if (h === '#_') return; /* どこへも つながない */ if (h.charAt(0) === '#') { var x = h.length > 1 && document.getElementById(decodeURIComponent(h.slice(1))); if (x) x.scrollIntoView({ behavior: 'smooth' }); else scrollTo({ top: 0, behavior: 'smooth' }); } else 出す({ 外: h }); });
  var 内から = false;
  // 入れる前の試し運転（見えない窓だけ）: 押した所と その中を、つまむ・動かす・押す・矢印の鍵 で1回ずつ触る。ページの動きが止まるまちがいが出たら 宿が入れない
  function 試す(t) {
    様 = '触る'; try { Element.prototype.setPointerCapture = Element.prototype.releasePointerCapture = function () { }; } catch (x) { } var e = t.番 >= 0 ? document.querySelector('[data-sg="' + t.番 + '"]') : document.body, 列;
    if (e && t.生) e = Array.prototype.filter.call(e.querySelectorAll(t.生.名), function (x) { return 詰(x.innerText || x.textContent).slice(0, 8) === t.生.字.slice(0, 8); })[0] || e; if (e) { 列 = [e].concat(Array.prototype.slice.call(e.querySelectorAll('button,[tabindex],[role],input,div,span,i,b'))).slice(0, 14);
      列.forEach(function (x) { if (!x.isConnected) return; var r = x.getBoundingClientRect(), a = { bubbles: true, cancelable: true, pointerId: 1, isPrimary: true, pointerType: 'touch', clientX: r.left + r.width / 2, clientY: r.bottom - 3, buttons: 1 }; ['pointerdown', 'pointermove', 'pointerup', 'click'].forEach(function (n, i) { if (i === 1) a.clientY += 24; x.dispatchEvent(n === 'click' ? new MouseEvent(n, a) : new PointerEvent(n, a)); }); ['ArrowDown', 'ArrowUp'].forEach(function (k) { x.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true })); }); }); }
    setTimeout(function () { 出す({ 試した: true, 誤: 誤 }); }, 160);
  }
  function 項目へ(id, 静か) {
    var k = 項目.filter(function (x) { return x.id === id; })[0]; if (!k) return; (k.前に || []).forEach(function (s) { try { var b = document.querySelector(s.押す); if (b && !(s.無ければ && document.querySelector(s.無ければ))) { 内から = true; b.click(); 内から = false; } } catch (x) { 内から = false; } });
    try { var e = document.querySelector(k.所); if (e) { e.scrollIntoView({ behavior: 静か ? 'auto' : 'smooth', block: 'start' }); if (!静か) 選ぶ(null, true); } } catch (x) { }
  }
  var 巻針 = 0; addEventListener('scroll', function () { if (巻針) return; 巻針 = setTimeout(function () { 巻針 = 0; 見所を覚える(); 出す({ 位: Math.round(scrollY) }); }, 200); }, { passive: true });

  addEventListener('message', function (ev) {
    var d = ev.data; if (!d) return; if (d.お試し払 || d.お試し外 || d.お試しもと || d.お試しもう一度) { お試しから(ev, d); return; } if (d.作業場へ !== 合言) return;
    if (d.お試し) { 試々.forEach(function (e) { if (e.__試 === d.お試し) e.srcdoc = d.頁; }); return; }
    if (d.絵) { var b = URL.createObjectURL(d.絵); 絵[d.名] = b; (頼んだ[d.名] || []).splice(0).forEach(function (f) { try { f(b); } catch (e) { } }); return; }
    if (d.試す) { 試す(d.試す); return; }
    if (書 && (d.外す || d.親へ || d.同じ形 || d.項目へ || typeof d.選び直す === 'number')) 書き終える(false);
    if (d.様) { if (書) 書き終える(false); 様 = d.様; document.documentElement.toggleAttribute('data-sg触', 様 !== '選ぶ'); 指す = null; if (様 !== '選ぶ') 合わせる(); }
    if (d.当てる) 当てる(d.当てる); if ('書ける' in d) 書ける = d.書ける; if (d.欄書き) 欄書き(); if ('打つ' in d) 打つ(d.打つ); if (d.書き終える) 書き終える(d.書き終える === 'やめる');
    if ('直し印' in d) 直しの印(d.直し印, d.飛ぶ); if (typeof d.直へ === 'number') 直へ(d.直へ);
    if (d.親へ && 今) { var p = 今.parentElement; if (台本の要素か(p)) 選ぶ(p); }
    if (d.同じ形 && 今) { var g = 群を(今); if (揃) 選ぶ(今); else if (g && g.数 > 1) { 多 = g.々; 揃 = true; 選ぶ(今, false, true); } }
    if (d.項目へ) 項目へ(d.項目へ, d.静か);
    if (typeof d.位 === 'number') { scrollTo(0, d.位); }
    if (d.外す) { まとめ中 = false; 選ぶ(null); }
    if (typeof d.選び直す === 'number') { if (d.見せる) setTimeout(function () { if (今) 今.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 30); var e = d.選び直す >= 0 ? document.querySelector('[data-sg="' + d.選び直す + '"]') : null; if (e && d.生) { var 似 = Array.prototype.filter.call(e.querySelectorAll(d.生.名), function (x) { return 詰(x.innerText || '').slice(0, 300) === d.生.字; })[0]; e = 似 || null; } 選ぶ(e, true); }
  });
  function 項の番々() { var 所 = {}; 項目.forEach(function (k) { try { var e = document.querySelector(k.所), s = e && e.closest('[data-sg]'); if (s) 所[k.id] = +s.getAttribute('data-sg'); } catch (x) { } }); return 所; }
  function 済() { if (済んだ) return; 済んだ = true; 見所を覚える(); 出す({ 準備: true, 誤: 誤, 項の番: 項の番々() }); }
  addEventListener('load', function () { setTimeout(済, 60); }); document.addEventListener('DOMContentLoaded', function () { setTimeout(済, 900); });
};
