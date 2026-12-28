// ⚠ 機械が写した物。ここを直さない。本物は骨組みの棚の部品「共有の板」（版 bf6df81912）。直すのも新しくするのも骨組みで: node dasu.js 取りこむ
(function (世) {
var 土台 = { 部品を置く: function (札, 作り) {
  var 借り = {}; (札.借りる || []).forEach(function (n) { Object.defineProperty(借り, n, { get: function () { return typeof module === 'object' && module.exports ? require('./' + n + '.js') : 世[n]; } }); });
  var 道具 = { 借り: 借り, 画面: (function () { var 文書 = 世.document;
  function 作る(名, 決め, 子) {
    var e = 文書.createElement(名), k;
    決め = 決め || {};
    if (決め.組) e.className = 決め.組;
    if (決め.字 != null) e.textContent = String(決め.字);
    if (決め.印) for (k in 決め.印) e.setAttribute('data-' + k, String(決め.印[k]));
    if (決め.属) for (k in 決め.属) if (決め.属[k] != null && 決め.属[k] !== false) e.setAttribute(k, String(決め.属[k]));
    if (決め.型) for (k in 決め.型) e.style[k] = 決め.型[k];
    if (決め.値 != null) e.value = 決め.値;
    if (決め.押す) e.addEventListener('click', 決め.押す);
    (子 || []).forEach(function (c) { if (c != null && c !== false) e.appendChild(typeof c === 'object' ? c : 文書.createTextNode(String(c))); });
    return e;
  }
  function 空にする(e) { while (e.firstChild) e.removeChild(e.firstChild); return e; }
  // 線や形の絵（SVG）の部品
  function 絵を作る(名, 属, 子) {
    var e = 文書.createElementNS('http://www.w3.org/2000/svg', 名), k;
    for (k in (属 || {})) if (属[k] != null && 属[k] !== false) e.setAttribute(k, String(属[k]));
    (子 || []).forEach(function (c) { if (c != null && c !== false) e.appendChild(typeof c === 'object' ? c : 文書.createTextNode(String(c))); });
    return e;
  }
  function 絵を作る(名, 属, 子) {
    var e = 文書.createElementNS('http://www.w3.org/2000/svg', 名), k;
    for (k in (属 || {})) if (属[k] != null && 属[k] !== false) e.setAttribute(k, String(属[k]));
    (子 || []).forEach(function (c) { if (c != null && c !== false) e.appendChild(typeof c === 'object' ? c : 文書.createTextNode(String(c))); });
    return e;
  }
  return { 作る: 作る, 空にする: 空にする, 絵を作る: 絵を作る }; })() }, 物 = 作り(道具);
  if (typeof module === 'object' && module.exports) module.exports = 物; else 世[札.名前] = 物;
} };
// ==== ここから 部品の中身（そのまま） ====
// 共有の板（棚）: どの画面でも 同じ所から同じ形で出す「共有」。画面は 渡す物を言うだけ。ここがするのは 見せる・選ばせる・字数を見る まで（送る・ためる・保存の中身は 使う側が渡す）
//   使い方: var 板 = 道具.借り.共有の板.作る({ 発信: […], ためる: f, すぐ: […] }); 文書.body.appendChild(板.箱); 板.開く(物, { 先: ['X'], 文: '…' })
//   物 = { 題, 文, 絵: [Blob か 画像の住所], 印: 同じ物かを見分ける名（書きかけの文を 物ごとに覚える。無ければ 題） }
//   発信 = [{ id, 字, 見る(文, 物) → { 残り: あと何字, わけ: ためられないわけ（無ければ空） } }]。いくつでも選べる
//   ためる(d) → Promise<{ 字, 気: [気になる所の字] }>。d = { 先: [id…], 文, 物, 鍵 }。鍵は 文か先を変えるまで同じ（押し直しで2つにしないため）
//   すぐ = [{ id, 絵, 字, 奥, 使える(物), 押す(物, 文) → Promise<{ 字 }> か { 字 } }]。使える が 偽の物は出さない。押す は 指で押したその時に呼ぶ（端末の共有は 間があくと断られる）
//   だめな時は { わけ } を投げる。字は 板の終わりの1行に出る（知らせの後ろに隠れない）
//   板 = { 箱, 開く(物, はじめ), 閉じる, 開いているか }。閉じるのは ✕・外を押す・Esc
//   出る所は 画面の右上。高さは画面の中に収まり、中で送る（キーボードが出ても ✕ と文の欄が残る）
//   色・角・字の大きさは 見た目の表（--差し色 --丸み --字小 --ボタンの高さ …）から
// 売り物に: 使ってよい（素材なし・うちで書いた物）
土台.部品を置く({ 名前: '共有の板', 役: '右上から出る共有の板。発信をいくつも選んで文を書き、残り字数を先ごとに出す。すぐ使う先はボタンで', 道具: ['画面'], 借りる: ['ボタンの列'] }, function (道具) {
  var 作る要 = 道具.画面.作る, 空に = 道具.画面.空にする, 見せる枚 = 4;
  function 鍵を作る() { var s = ''; while (s.length < 20) s += Math.random().toString(36).slice(2); return 'kyoyu-' + s.slice(0, 20); }
  function 作る(決め) {
    var 発信 = 決め.発信 || [], すぐ = 決め.すぐ || [], 物 = null, 先々 = [], 鍵 = '', ためた = false, 仕事 = false, 番 = 0, 前の所 = null, 住所々 = [], 書きかけ = {};
    var 題 = 作る要('span', { 組: '共板-題', 字: '共有' }), 閉 = 作る要('button', { 組: '共板-閉', 字: '✕', 属: { type: 'button', 'aria-label': '共有を閉じる' }, 押す: 閉じる });
    var 絵々 = 作る要('div', { 組: '共板-絵々' }), 選び = 作る要('div', { 組: '共板-選び', 属: { role: 'group', 'aria-label': '発信する先' } });
    var 欄 = 作る要('textarea', { 組: '共板-欄', 属: { rows: '4', placeholder: '文を書く', 'aria-label': '発信の文' } }), 残り = 作る要('div', { 組: '共板-残り', 属: { 'aria-live': 'polite' } });
    var 主 = 作る要('button', { 組: '共板-主', 字: '発信にためる', 属: { type: 'button' }, 押す: ため押し }), 様子 = 作る要('div', { 組: '共板-様子', 属: { role: 'status' } });
    var 列 = 道具.借り.ボタンの列.作る([], { 名: 'すぐ使う' }), 発信台 = 作る要('div', { 組: '共板-段' }, [選び, 欄, 残り, 主]), すぐ台 = 作る要('div', { 組: '共板-段' }, [作る要('div', { 組: '共板-小題', 字: 'すぐ使う' }), 列.箱]);
    var 板 = 作る要('div', { 組: '共板', 属: { role: 'dialog', 'aria-modal': 'true', 'aria-label': '共有' } }, [作る要('div', { 組: '共板-頭' }, [題, 閉]), 作る要('div', { 組: '共板-中' }, [絵々, 発信台, すぐ台]), 様子]);
    var 箱 = 作る要('div', { 組: '共板-幕', 属: { hidden: '' }, 押す: function (ev) { if (ev.target === 箱) 閉じる(); } }, [板]);
    箱.addEventListener('keydown', function (ev) { ev.stopPropagation(); if (ev.key === 'Escape') { ev.preventDefault(); 閉じる(); } });
    欄.addEventListener('input', function () { if (物) 書きかけ[印は(物)] = 欄.value; 変わった(); });
    var 札 = {}; 発信.forEach(function (x) { 札[x.id] = 選び.appendChild(作る要('button', { 組: '共板-先', 字: x.字, 属: { type: 'button', 'aria-pressed': 'false' }, 押す: function () { var i = 先々.indexOf(x.id); if (i < 0) 先々.push(x.id); else 先々.splice(i, 1); 変わった(); } })); });
    if (!発信.length) 発信台.setAttribute('hidden', '');
    function 印は(m) { return String(m.印 || m.題 || ''); }
    function 言う(字, だめ) { 様子.textContent = 字 || ''; 様子.setAttribute('data-だめ', だめ ? '1' : '0'); }
    function 変わった() { 鍵 = 鍵を作る(); ためた = false; 言う(''); 塗る(); }
    function 塗る() {
      var わけ = ''; 空に(残り);
      発信.forEach(function (x) {
        var 入 = 先々.indexOf(x.id) >= 0; 札[x.id].setAttribute('aria-pressed', 入 ? 'true' : 'false'); if (!入) return;
        var v = x.見る(欄.value, 物) || {}; if (v.わけ && !わけ) わけ = v.わけ;
        残り.appendChild(作る要('span', { 組: '共板-数', 印: { だめ: v.残り < 0 ? 1 : 0 }, 字: x.字 + (v.残り < 0 ? ' ' + -v.残り + '字 多い' : ' あと' + v.残り + '字') }));
      });
      主.disabled = 仕事 || ためた || !先々.length || !!わけ; 主.textContent = ためた ? 'ためたよ' : '発信にためる'; 主.title = わけ || (先々.length ? '' : '先を選んでね');
      if (わけ) 残り.appendChild(作る要('span', { 組: '共板-わけ', 字: わけ }));
      列.塗る(すぐ.filter(function (x) { return !x.使える || x.使える(物); }).map(function (x) { return { id: x.id, 絵: x.絵, 字: x.字, 奥: x.奥, 使えない: 仕事, 押す: function () { する(function () { return x.押す(物, 欄.value); }); } }; }));
    }
    // 1つずつ。閉じたあと・別の物を開いたあとに来た返事は 書かない
    function する(f, 済んだら) {
      if (仕事) return; var 私 = 番, r; 仕事 = true; 言う('…');
      try { r = f(); } catch (e) { r = Promise.reject(e); }
      塗る(); Promise.resolve(r).then(function (v) { 仕事 = false; if (私 !== 番) return 物 && 塗る(); if (済んだら) 済んだら(); 塗る(); 言う([v && v.字].concat(v && v.気 || []).filter(Boolean).join('\n')); }, function (e) { 仕事 = false; if (私 !== 番) return 物 && 塗る(); 塗る(); 言う(e && (e.わけ || e.message) || 'うまくいかなかったよ', true); });
    }
    function ため押し() { var 時の鍵 = 鍵; する(function () { return 決め.ためる({ 先: 発信.map(function (x) { return x.id; }).filter(function (id) { return 先々.indexOf(id) >= 0; }), 文: 欄.value, 物: 物, 鍵: 時の鍵 }); }, function () { if (鍵 === 時の鍵) { ためた = true; delete 書きかけ[印は(物)]; } }); }
    function 絵を出す() {
      空に(絵々); 住所を返す(); var 絵 = 物.絵 || [];
      絵.slice(0, 見せる枚).forEach(function (x) { var u = x; if (typeof x !== 'string') { u = URL.createObjectURL(x); 住所々.push(u); } 絵々.appendChild(作る要('img', { 組: '共板-絵', 属: { src: u, alt: '' } })); });
      if (絵.length > 見せる枚) 絵々.appendChild(作る要('span', { 組: '共板-ほか', 字: '＋' + (絵.length - 見せる枚) }));
      if (絵.length) 絵々.removeAttribute('hidden'); else 絵々.setAttribute('hidden', '');
    }
    function 住所を返す() { 住所々.forEach(function (u) { URL.revokeObjectURL(u); }); 住所々 = []; }
    function 開く(m, はじめ) {
      はじめ = はじめ || {}; if (箱.hasAttribute('hidden')) 前の所 = 箱.ownerDocument.activeElement; 番++; 物 = m;
      先々 = (はじめ.先 || []).filter(function (id) { return 札[id]; }); 題.textContent = '共有' + (m.題 ? '・' + m.題 : ''); var 覚え = 書きかけ[印は(m)]; 欄.value = はじめ.文 || (覚え != null ? 覚え : m.文 || '');
      絵を出す(); 変わった(); 箱.removeAttribute('hidden'); 閉.focus();
    }
    function 閉じる() { if (箱.hasAttribute('hidden')) return; 番++; 箱.setAttribute('hidden', ''); 住所を返す(); 物 = null; if (前の所 && 前の所.focus) 前の所.focus(); 前の所 = null; }
    return { 箱: 箱, 開く: 開く, 閉じる: 閉じる, 開いているか: function () { return !箱.hasAttribute('hidden'); } };
  }
  return { 作る: 作る };
});
// ==== ここまで ====
(function () { if (!世.document || 世.document.getElementById('部品の形-共有の板')) return; var s = 世.document.createElement('style'); s.id = '部品の形-共有の板'; s.textContent = ".共板-幕 { position: fixed; inset: 0; z-index: 2500; }\n.共板-幕[hidden], .共板-段[hidden], .共板-絵々[hidden] { display: none; }\n.共板 { position: absolute; top: max(8px, env(safe-area-inset-top, 0px)); right: 8px; box-sizing: border-box; width: min(420px, calc(100vw - 16px)); max-height: calc(100vh - 16px); max-height: calc(100dvh - 16px); display: flex; flex-direction: column; font-size: 1rem; color: var(--字); background: var(--地); border: 1px solid var(--線); border-radius: var(--丸み); box-shadow: 0 8px 28px var(--うすい字); }\n.共板-頭 { flex: none; display: flex; align-items: center; gap: var(--すき間, 6px); padding: 4px 4px 4px 12px; border-bottom: 1px solid var(--線); }\n.共板-題 { flex: 1; min-width: 0; font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.共板-閉 { flex: none; width: 44px; height: 44px; margin: 0; padding: 0; font: inherit; color: var(--字); background: none; border: 0; border-radius: var(--丸み); cursor: pointer; }\n.共板-中 { flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 10px 12px; display: flex; flex-direction: column; gap: 12px; }\n.共板-段 { display: flex; flex-direction: column; gap: 8px; }\n.共板-絵々 { display: flex; align-items: center; gap: var(--すき間, 6px); }\n.共板-絵 { width: 64px; height: 64px; object-fit: cover; border: 1px solid var(--線); border-radius: var(--丸み); background: var(--面); }\n.共板-選び { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--すき間, 6px); }\n.共板-先, .共板-主 { min-width: 0; min-height: 44px; margin: 0; padding: 4px 8px; font: inherit; color: var(--字); background: var(--面); border: 1px solid var(--線); border-radius: var(--丸み); cursor: pointer; }\n.共板-先[aria-pressed=\"true\"] { font-weight: 700; box-shadow: inset 0 0 0 2px var(--差し色); }\n.共板-欄 { box-sizing: border-box; width: 100%; min-height: 84px; margin: 0; padding: 8px; font: inherit; font-size: 16px; line-height: 1.5; color: var(--字); background: var(--面); border: 1px solid var(--線); border-radius: var(--丸み); resize: vertical; }\n.共板-残り { display: flex; flex-wrap: wrap; gap: 2px 12px; min-height: 1.4em; font-size: var(--字小, 12px); font-variant-numeric: tabular-nums; }\n.共板-数[data-だめ=\"1\"], .共板-わけ, .共板-様子[data-だめ=\"1\"] { color: var(--だめ); }\n.共板-わけ { flex-basis: 100%; }\n.共板-主 { font-weight: 700; color: var(--差し色の字, var(--地)); background: var(--差し色); border-color: var(--差し色); }\n.共板-主:disabled { opacity: .45; cursor: default; }\n.共板-小題 { font-size: var(--字小, 12px); }\n.共板-様子 { flex: none; padding: 8px 12px; border-top: 1px solid var(--線); font-size: var(--字小, 12px); line-height: 1.5; white-space: pre-line; max-height: 25vh; overflow-y: auto; }\n.共板-様子:empty { display: none; }\n.共板 button:focus-visible, .共板-欄:focus-visible { outline: 2px solid var(--差し色); outline-offset: 1px; }\n"; 世.document.head.appendChild(s); })();
})(typeof window === 'object' ? window : this);
