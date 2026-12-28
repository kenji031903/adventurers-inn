// ⚠ 機械が写した物。ここを直さない。本物は骨組みの棚の部品「ボタンの列」（版 72d99dde01）。直すのも新しくするのも骨組みで: node dasu.js 取りこむ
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
// ボタンの列（棚）: 押すボタンを並べる所は ここ1か所。並びを渡すだけで、画面の決め方（node dasu.js 引く で出る4つ）どおりの形になる
//   使い方: var 列 = 道具.借り.ボタンの列.作る([{ 字: 'できた', 主: true, 押す: f }, { 絵: '🖌', 字: '絵を描く', 押す: f }, { 絵: '🗑', 字: '消す', 危: true, 押す: f }], { 名: 'このコマにする事' }); 親.appendChild(列.箱)
//   品 = { 字（いる）, 押す, 絵, id, 主: いちばん押す1つ, 奥: たまに押す物（いつも ⋯ の中）, 危: 消すなど（いつも ⋯ の中の終わり）, 使えない, 題, 続けて: 何度も押す物（⋯ の中で押しても閉じない）, 印: 入っているか（true・false。切りかえる物だけ）, 開: 押すと出る物が 今出ているか（true・false）, 自前: もう作ってあるボタン（マイクなど、自分で様子が変わる物。字と大きさだけ そろえる） }
//   決め = { 名: 読み上げの名, 多くて: 外に出す数（主も入れて。はじめ 4・上は 5）, 開: はじめから ⋯ を開くか（描き直す画面で 前の様子を渡す）, 開いた: function (今開いているか) }
//   列 = { 箱, 塗る(並び): 並びを入れかえる, 直す(id, { 字・使えない… }): 1つだけ, 開く(true|false): ⋯ }
//   外に出るのは 多くて4つ＋⋯。幅が足りなければ もっと減って ⋯ に入る（横には流さない）。どれも同じ大きさで、主だけ幅が広く 色が付く。⋯ を押すと すぐ下に残りが並ぶ（高さは画面の4分の1まで。はみ出す分は その中で縦に送る。下の段が半分見えて 続きがあると分かる）
//   色・角・字の大きさ・高さは 見た目の表（--差し色 --丸み --字小 --ボタンの高さ …）から。ここには書かない
// 売り物に: 使ってよい（素材なし・うちで書いた物）
土台.部品を置く({ 名前: 'ボタンの列', 役: '押すボタンを並べる。出すのは多くて4つ、残りは⋯の中、いちばん押す1つだけ広く、ほかは同じ大きさ', 道具: ['画面'], 借りる: [] }, function (道具) {
  var 作る要 = 道具.画面.作る, 空に = 道具.画面.空にする, 最小 = 58, 主の広さ = 1.5;
  function 確かめる(並び) {
    var 主 = 並び.filter(function (x) { return x.主; });
    if (主.length > 1) throw new Error('ボタンの列: いちばん押す物（主）は1つだけ。今は ' + 主.map(function (x) { return x.字; }).join('・'));
    並び.forEach(function (x) { if (!x.字) throw new Error('ボタンの列: 字の無いボタンがある（絵だけだと 何のボタンか分からない）'); if (x.主 && (x.奥 || x.危)) throw new Error('ボタンの列: 「' + x.字 + '」は 主なのに ⋯ の中へ入る印が付いている'); });
  }
  // 外に出す物と ⋯ の中の物に分ける。入る = 幅に並ぶ数（主も ⋯ も1つと数える。分からなければ 0）
  function 分ける(並び, 多くて, 入る) {
    var 表 = 並び.filter(function (x) { return !x.奥 && !x.危; }), 奥 = 並び.filter(function (x) { return x.奥 && !x.危; }).concat(並び.filter(function (x) { return x.危; }));
    表 = 表.filter(function (x) { return x.主; }).concat(表.filter(function (x) { return !x.主; }));
    var 席 = Math.min(多くて, 入る || 多くて), 要る = 奥.length > 0 || 表.length > 席;
    // ⋯ の席は 多くて の外。ただし幅で決まっている時は、その中から1つ空ける
    if (要る && 入る && 入る <= 多くて) 席 = Math.max(1, 入る - 1);
    // ⋯ の中が1つだけ（たまに でも 危 でもない）なら、⋯ をやめて そのまま出す
    if (!奥.length && 表.length === 席 + 1 && (!入る || 入る >= 表.length)) 席 = 表.length;
    return { 外: 表.slice(0, 席), 中: 表.slice(席).concat(奥) };
  }
  return {
    分ける: 分ける,
    作る: function (並び, 決め) {
      決め = 決め || {}; 並び = (並び || []).slice(); 確かめる(並び);
      var 多くて = Math.max(1, Math.min(5, 決め.多くて || 4)), 開 = !!決め.開, 入る = 0;
      var 上 = 作る要('div', { 組: 'ボ列-上' }), 下 = 作る要('div', { 組: 'ボ列-中', 印: { 開く中: 1 }, 属: { hidden: '' } }), 箱 = 作る要('div', { 組: 'ボ列', 属: { role: 'group', 'aria-label': 決め.名 || null } }, [上, 下]), 他 = null;
      function 一つ(x, 中か) {
        if (x.自前) { var 自 = x.自前; 自.classList.add('ボ列-ボ'); 自.setAttribute('data-主', x.主 ? '1' : '0'); if (!自.querySelector('.ボ列-字')) 自.appendChild(作る要('span', { 組: 'ボ列-字', 字: x.字 })); return 自; }
        return 作る要('button', { 組: 'ボ列-ボ', 印: { 主: x.主 ? 1 : 0, 危: x.危 ? 1 : 0 }, 属: { type: 'button', title: x.題 || null, disabled: x.使えない ? '' : null, 'aria-pressed': x.印 == null ? null : x.印 ? 'true' : 'false', 'aria-expanded': x.開 == null ? null : x.開 ? 'true' : 'false' }, 押す: function (ev) { if (中か && !x.続けて) 開け閉め(false); if (x.押す) x.押す(ev); } },
          [x.絵 ? 作る要('span', { 組: 'ボ列-絵', 字: x.絵, 属: { 'aria-hidden': 'true' } }) : null, 作る要('span', { 組: 'ボ列-字', 字: x.字 })]);
      }
      function 開け閉め(v) { if (決め.開いた && 開 !== !!v) 決め.開いた(!!v); 開 = !!v; if (開 && 他) 下.removeAttribute('hidden'); else 下.setAttribute('hidden', ''); if (他) 他.setAttribute('aria-expanded', 開 ? 'true' : 'false'); }
      function 描く() {
        var 分 = 分ける(並び, 多くて, 入る), 数 = 分.外.length + (分.中.length ? 1 : 0);
        空に(上); 空に(下); 他 = null;
        分.外.forEach(function (x) { 上.appendChild(一つ(x, false)); }); 分.中.forEach(function (x) { 下.appendChild(一つ(x, true)); });
        if (分.中.length) { 他 = 作る要('button', { 組: 'ボ列-ボ', 印: { 他: 1 }, 属: { type: 'button', 'aria-label': 'ほか ' + 分.中.length + 'つ' }, 押す: function () { 開け閉め(!開); } }, [作る要('span', { 組: 'ボ列-絵', 字: '⋯', 属: { 'aria-hidden': 'true' } }), 作る要('span', { 組: 'ボ列-字', 字: 'ほか' })]); 上.appendChild(他); }
        // 広さは style で渡す（形の字は .css）。主が広い分だけ 1つ目の幅を足す
        上.style.gridTemplateColumns = 分.外.concat(分.中.length ? [{}] : []).map(function (x) { return 'minmax(0, ' + (x.主 && 数 > 1 ? 主の広さ : 1) + 'fr)'; }).join(' ');
        上.style.maxWidth = (数 + (分.外[0] && 分.外[0].主 ? 主の広さ - 1 : 0)) * 8.5 + 'em'; if (開 && 分.中.length) 下.removeAttribute('hidden'); else 下.setAttribute('hidden', ''); if (他) 他.setAttribute('aria-expanded', 開 ? 'true' : 'false');
      }
      function 計る() { // 1つが 指で押せる広さ（58px）を切らない数
        var w = 箱.clientWidth || 0; if (!w) return; var 主あり = 並び.some(function (x) { return x.主; }), 新 = Math.max(2, Math.floor((w + 6) / (最小 + 6) - (主あり ? 主の広さ - 1 : 0)));
        var 前 = 分ける(並び, 多くて, 入る).外.length; 入る = 新; if (分ける(並び, 多くて, 入る).外.length !== 前) 描く();
      }
      描く();
      if (typeof ResizeObserver === 'function') new ResizeObserver(計る).observe(箱);
      return { 箱: 箱, 開く: 開け閉め, 塗る: function (新) { 新 = (新 || []).slice(); 確かめる(新); 並び = 新; 描く(); }, 直す: function (id, 変え) { var 新 = 並び.map(function (x) { if (x.id !== id) return x; var y = {}, k; for (k in x) y[k] = x[k]; for (k in 変え) y[k] = 変え[k]; return y; }); 確かめる(新); 並び = 新; 描く(); } };
    }
  };
});
// ==== ここまで ====
(function () { if (!世.document || 世.document.getElementById('部品の形-ボタンの列')) return; var s = 世.document.createElement('style'); s.id = '部品の形-ボタンの列'; s.textContent = ".ボ列 { min-width: 0; font-size: 1rem; }\n.ボ列-上 { display: grid; gap: var(--すき間, 6px); }\n.ボ列-中 { display: grid; grid-template-columns: repeat(auto-fill, minmax(88px, 1fr)); gap: var(--すき間, 6px); margin-top: var(--すき間, 6px); padding: var(--すき間, 6px); border: 1px solid var(--線); border-radius: var(--丸み); background: var(--地); max-width: 34em; max-height: max(132px, min(24vh, 166px)); overflow-y: auto; overscroll-behavior: contain; }\n.ボ列-中[hidden] { display: none; }\n.ボ列-ボ { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px; min-width: 0; height: var(--ボタンの高さ, 56px); margin: 0; padding: 2px 4px; font: inherit; color: var(--字); background: var(--面); border: 1px solid var(--線); border-radius: var(--丸み); cursor: pointer; }\n.ボ列-絵 { font-size: 1.05rem; line-height: 1.2; }\n.ボ列-字 { font-size: var(--字小, 12px); line-height: 1.15; max-width: 100%; overflow: hidden; text-align: center; overflow-wrap: anywhere; text-wrap: balance; }\n.ボ列-ボ[data-主=\"1\"] { background: var(--差し色); border-color: var(--差し色); color: var(--差し色の字, var(--地)); }\n.ボ列-ボ[data-主=\"1\"] .ボ列-字 { font-size: calc(var(--字小, 12px) + 2px); font-weight: 700; }\n.ボ列-ボ[data-危=\"1\"] { color: var(--だめ); }\n.ボ列-ボ:disabled { opacity: .45; cursor: default; }\n.ボ列-ボ[aria-pressed=\"true\"], .ボ列-ボ[aria-expanded=\"true\"] { box-shadow: inset 0 0 0 2px var(--差し色); }\n"; 世.document.head.appendChild(s); })();
})(typeof window === 'object' ? window : this);
