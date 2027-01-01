// 下の板（版1）2026-12-30（頼まれた事: 紙の柄・つなぎ先・参考の絵を、下から出る同じ形の板で選ぶ）: 下の帯と道具のすぐ上に出て、選んでいる間も 上の作品が見える
//  使う所: 作業場のチラシ（紙の柄・日にち）・サイト（つなぎ先）・お絵かき（参考の絵）。形と色を直す時は ここだけ
//  使い方: var 板 = window.下の板(道具, 窓の頁か その中の要素)
//    板.開く({ 鍵, 題, 切替:[{名, 値}], 今, 替えた(値), 列: 4|1, 品:[{ 絵|絵道|描く(canvas)|色, 字, 小, 題, 印:true|false, 押す(錨) }], 中(箱), 空: '何も無い時の字', 消す:{題,押す}, 閉じた() })
//      … 同じ 鍵 で もう一度 開く と、送った位置のまま描き直す。中 = 札のかわりに 自分で描く所（日にち など）
//      足す:[{字,題,押す}] = 頭の右に並ぶボタン（漫画の「✎ 直す」など）
//    板.閉じる() ／ 板.開か() → 開いている 鍵（無ければ ''）
window.下の板 = function (道具, 所) {
  var 要 = 道具.部品.要, 今 = null, 頁 = 所.closest('[data-板の台],.土台-ページ') || 所; // data-板の台 = 窓に重ねた面（縦に並ぶ箱）。その中の下に出す
  if (!document.getElementById('st-形')) {
    var st = 要('style', '', document.head); st.id = 'st-形';
    st.textContent = '.st-板{flex:none;order:0;display:flex;flex-direction:column;box-sizing:border-box;width:100%;max-height:46%;min-height:0;background:var(--面);color:var(--文字);border-top:1px solid var(--枠);border-radius:16px 16px 0 0;box-shadow:0 -4px 14px #0003;position:relative;z-index:3}.st-板[hidden]{display:none}' +
      '.st-頭{flex:none;display:flex;align-items:center;gap:6px;padding:6px 8px 6px 14px}.st-頭>b{flex:1 1 0;min-width:0;font-size:16px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.st-ボ{flex:none;height:44px;min-width:44px;padding:0 12px;box-sizing:border-box;border:1px solid var(--枠);border-radius:var(--角);background:var(--面);color:var(--文字);font:inherit;font-size:15px;cursor:pointer}' +
      '.st-切{flex:none;display:flex;margin:0 10px 8px;border:1px solid var(--枠);border-radius:var(--角);overflow:hidden}.st-切>button{flex:1 1 0;min-width:0;height:44px;border:0;background:none;color:inherit;font:inherit;font-size:15px;cursor:pointer}.st-切>button[aria-pressed="true"]{background:var(--差し色);color:var(--差し色の上の字);font-weight:700}' +
      '.st-中{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:2px 10px 12px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;align-content:start}.st-中[data-列="1"]{grid-template-columns:minmax(0,1fr)}.st-中[data-自]{display:block}@media (min-width:900px){.st-中:not([data-列="1"]):not([data-自]){grid-template-columns:repeat(auto-fill,minmax(110px,1fr))}}' +
      '.st-札{min-width:0;box-sizing:border-box;display:flex;flex-direction:column;align-items:stretch;gap:4px;padding:4px;border:1px solid var(--枠);border-radius:var(--角);background:var(--面);color:var(--文字);font:inherit;font-size:13px;line-height:1.3;text-align:center;cursor:pointer}.st-札>i{display:flex;align-items:center;justify-content:center;height:64px;border-radius:8px;overflow:hidden;font-style:normal;font-size:26px}.st-札>i>img,.st-札>i>canvas{width:100%;height:100%;object-fit:cover;display:block}.st-札>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.st-札 small{font-size:12px;color:var(--薄い文字)}' +
      '.st-中[data-列="1"] .st-札{flex-direction:row;align-items:center;min-height:52px;padding:4px 12px;text-align:left;font-size:15px}.st-中[data-列="1"] .st-札>i{flex:none;width:36px;height:36px;font-size:20px}.st-中[data-列="1"] .st-札>span{flex:1 1 0;min-width:0}.st-板 .st-札[aria-pressed="true"]{outline:none;border:2px solid #e0457b;padding:3px;font-weight:700}.st-中[data-列="1"] .st-札[aria-pressed="true"]{padding:3px 11px}.st-空{grid-column:1/-1;padding:18px 6px;text-align:center;color:var(--薄い文字);font-size:15px}';
  }
  var 箱 = 要('section', 'st-板'); 箱.hidden = true; 箱.setAttribute('data-払いなし', '');
  function 差す() { var 段 = 頁.querySelector(':scope>.d2'); if (箱.parentNode !== 頁 || (段 && 箱.nextSibling !== 段)) 頁.insertBefore(箱, 段); }
  var 頭 = 要('div', 'st-頭', 箱), 題 = 要('b', '', 頭), 消 = ボ(頭, '🗑', '消す', function () { if (今 && 今.消す) 今.消す.押す(消); }), 閉 = ボ(頭, '閉じる', '板を閉じる', 閉じる), 切 = 要('div', 'st-切', 箱), 中 = 要('div', 'st-中', 箱);
  function ボ(親, 字, 名, 押す) { var b = 要('button', 'st-ボ', 親, 字); b.type = 'button'; b.title = 名; b.setAttribute('aria-label', 名); b.onclick = 押す; return b; }
  箱.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); 閉じる(); } });
  function 閉じる() { if (!今) return; var o = 今; 今 = null; 箱.hidden = true; if (o.閉じた) o.閉じた(); }
  function 開く(o) {
    var 位 = 今 && 今.鍵 === o.鍵 ? 中.scrollTop : 0; if (今 && 今.鍵 !== o.鍵 && 今.閉じた) { var 前 = 今; 今 = null; 前.閉じた(); }
    今 = o; 差す(); 箱.hidden = false; 箱.setAttribute('aria-label', o.題); 題.textContent = o.題; 消.hidden = !o.消す; if (o.消す) { 消.title = o.消す.題 || '消す'; 消.setAttribute('aria-label', 消.title); }
    [].slice.call(頭.querySelectorAll('[data-足]')).forEach(function (b) { b.remove(); }); (o.足す || []).filter(Boolean).forEach(function (x) { var b = ボ(頭, x.字, x.題 || x.字, x.押す); b.setAttribute('data-足', x.字); 頭.insertBefore(b, 消); });
    切.textContent = ''; 切.hidden = !(o.切替 && o.切替.length); (o.切替 || []).forEach(function (x) { var b = 要('button', '', 切, x.名); b.type = 'button'; b.setAttribute('aria-pressed', x.値 === o.今 ? 'true' : 'false'); b.onclick = function () { if (x.値 !== o.今 && o.替えた) o.替えた(x.値); }; });
    中.textContent = ''; 中.setAttribute('data-列', o.列 || 4); 中.toggleAttribute('data-自', !!o.中); if (o.中) o.中(中);
    var 品 = (o.品 || []).filter(Boolean); if (!品.length && o.空) 要('div', 'st-空', 中, o.空);
    品.forEach(function (x) {
      var b = 要('button', 'st-札', 中); b.type = 'button'; b.title = x.題 || x.字 || ''; if (typeof x.印 === 'boolean') b.setAttribute('aria-pressed', x.印 ? 'true' : 'false'); b.onclick = function () { x.押す(b); };
      if (x.絵道 || x.描く || x.絵 || x.色) { var i = 要('i', '', b); if (x.色) i.style.background = x.色; if (x.絵道) { var im = 要('img', '', i); im.alt = ''; im.loading = 'lazy'; im.src = x.絵道; } else if (x.描く) { try { x.描く(要('canvas', '', i), i); } catch (e) { } } else if (x.絵) i.textContent = x.絵; }
      if (x.字) { var s = 要('span', '', b, x.字); if (x.小) { 要('br', '', s); 要('small', '', s, x.小); } }
    });
    中.scrollTop = 位;
  }
  return { 箱: 箱, 開く: 開く, 閉じる: 閉じる, 開か: function () { return 今 ? 今.鍵 || 今.題 : ''; } };
};
