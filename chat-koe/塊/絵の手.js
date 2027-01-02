// 絵の手（版1）2027-01-01（頼まれた事: 絵の窓も、漫画と同じ 下の欄1本と道具2段で。戻す・進むは 開き直しても効くように）
//  使う所: 絵の窓（塊/お絵かき_中.js の描く面・塊/お絵かき_棚.js の棚）。形は 塊/道具の2段.js と 塊/下の板.js のまま。ここは つなぐだけ
//  使い方: var 手 = window.絵の手(道具, 台, { 面: 今の面を返す, 忙しい, 控える, 戻す(前), 題を押した(錨) })
//    手.列(面, [{ id, 絵, 字, 押す(ev), 主, 危, 使えない, 印 }], { 名札: 字か 字を返す物, 外す }) → ボタンの列 と同じ口（箱・塗る・直す）。危 = 下の段の 🗑
//    手.板（下の板）・手.塗る()・手.変わった()（少し待って1歩に残す）・手.書き直す(絵)（残した印など）・手.始める(戻してよいか)・手.長押し(要素, する)
//  歩: 並び { 列: [{ id, 絵 }], 今 } は しまう、1歩の中身は 奥の棚（歩/<id>・歩絵/<絵の番>）。多くて 15歩
window.絵の手 = function (道具, 台, 口) {
  var 参 = window.参考の絵, し = 道具.しまう, 二 = null, 列々 = {}, 多くて = 15;
  if (!document.getElementById('et-形')) {
    var st = 道具.部品.要('style', '', document.head); st.id = 'et-形';
    st.textContent = '.ek[data-二段中]>.部-札たち{display:none}.土台-ページ[data-二段="狭"]>.wk-中>.ek[data-二段中]{width:100%;box-sizing:border-box;overflow-y:auto;overscroll-behavior:contain;padding:10px 12px 16px}.ek-絵[data-選]{outline:3px solid #e0457b;outline-offset:2px}.ek .dz-品{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;touch-action:manipulation}';
  }
  var 頁 = 台.closest('.土台-ページ'), 板 = window.下の板(道具, 台);
  二 = window.道具の2段(道具, 頁, { 名: '絵の道具', 歩: 歩む, 外す: function () { var v = 列々[口.面()]; if (v && v.外す) v.外す(); }, 題を押した: 口.題を押した }); 二.見せる(true); 台.setAttribute('data-二段中', '');

  台.addEventListener('pointerdown', function () { 板.閉じる(); }); // 板は いつも1枚だけ: 紙の側をさわると 閉じる・道具を押すと 参考の絵の板を 閉じる
  二.箱.addEventListener('pointerdown', function () { [].forEach.call(頁.querySelectorAll('.st-板:not([hidden])'), function (x) { if (x !== 板.箱) { var b = x.querySelector('[aria-label="板を閉じる"]'); if (b) b.click(); } }); });

  // ---- 2段
  function 塗る() {
    var 面 = 口.面(), v = 列々[面]; 歩を塗る(); var 替 = 口.もう一方 ? [口.もう一方()] : []; // 先頭は 描く ⇄ 棚 の切りかえ
    if (!v) v = { 並び: [] };
    var 有 = 替.concat(v.並び.filter(Boolean)), 表 = 有.filter(function (x) { return !x.危; }), 危 = 有.filter(function (x) { return x.危 && !x.使えない; })[0], 名 = typeof v.名札 === 'function' ? v.名札() : v.名札;
    二.塗る({ 鍵: 面 + 表.map(function (x) { return x.id || x.字; }).join(), 名: 名 || '', 並び: 表.map(function (x) { return { 絵: x.絵, 字: x.字, 題: x.題, 印: x.印, 主: x.主, 押す: function (b) { x.押す({ currentTarget: b, target: b }); } }; }), 消す: 危 ? { 題: 危.字, 押す: function (b) { 危.押す({ currentTarget: b, target: b }); } } : null });
    [].forEach.call(二.箱.querySelectorAll('.d2-上>button'), function (b, i) { b.disabled = !!(表[i] && 表[i].使えない); });
  }
  function 列(面, 並び, o) {
    var v = 列々[面] = { 並び: 並び, 名札: o && o.名札, 外す: o && o.外す }; function 出す() { if (列々[面] === v && 口.面() === 面) 塗る(); } 出す();
    return { 箱: document.createComment('道具は 下の2段'), 塗る: function (a) { v.並び = a; 出す(); }, 直す: function (id, 変え) { v.並び = v.並び.map(function (x) { return x && x.id === id ? Object.assign({}, x, 変え) : x; }); 出す(); } };
  }

  // ---- 歩（↩ ↪）
  var 並 = し.読む('歩', null), 中身 = {}, 今鍵 = '', 待ち = 0, 動き中 = false, 読めた = false, 止 = false;
  if (!並 || !Array.isArray(並.列) || !並.列[並.今]) 並 = { 列: [], 今: -1 };
  function 番() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function 鍵は(s) { return JSON.stringify([s.文.trim(), s.形, s.絵柄, !!s.直す所, s.参.map(function (x) { return x.回; }), s.絵 ? s.絵.番 || (s.絵.番 = 番()) : '']); }
  function 歩を塗る() { var 面 = 口.面() === '描く'; 二.歩(面 && 並.今 > 0, 面 && 並.今 < 並.列.length - 1); }
  function 書く(x, s) { // 奥へ置ける形にして（作りかけの約束などは 置けない）
    し.奥へ('歩/' + x.id, { 文: s.文, 形: s.形, 絵柄: s.絵柄, 直す所: !!s.直す所, 参: s.参.map(function (y) { return { 元: y.元, 棚: y.棚 || '', 出: 参.出は(y.元) }; }), 絵: x.絵 || '' });
    if (s.絵) 絵を書く(s.絵);
  }
  function 絵を書く(e) { し.奥へ('歩絵/' + e.番, { u: e.u, 文: e.文, 字: e.字, 事: e.事, 印: e.印, 残した: !!e.残した, 元: e.元, 乗: e.乗, 初: e.初, 後: e.後, 抜: e.抜 }); }
  function 外れた(列) { 列.forEach(function (x) { delete 中身[x.id]; し.奥へ('歩/' + x.id, null); if (x.絵 && !並.列.some(function (y) { return y.絵 === x.絵; })) し.奥へ('歩絵/' + x.絵, null); }); }
  function 記す() {
    clearTimeout(待ち); 待ち = 0; if (!読めた || 止 || 動き中 || 口.忙しい()) return; var s = 口.控える(), k = 鍵は(s); if (k === 今鍵) return; 今鍵 = k;
    var x = { id: 番(), 絵: s.絵 ? s.絵.番 : '' }, 捨 = 並.列.splice(並.今 + 1); 並.列.push(x); while (並.列.length > 多くて) 捨.push(並.列.shift()); 並.今 = 並.列.length - 1; 中身[x.id] = s; 書く(x, s); 外れた(捨); し.書く('歩', 並); 歩を塗る();
  }
  function 読む(x) {
    if (中身[x.id]) return Promise.resolve(中身[x.id]);
    return Promise.all([し.奥を読む('歩/' + x.id), x.絵 ? し.奥を読む('歩絵/' + x.絵) : null]).then(function (a) { var s = a[0], e = a[1]; if (!s || x.絵 && !e) return null; s.絵 = e; if (e) { e.番 = x.絵; Object.keys(中身).some(function (k) { var y = 中身[k].絵; if (y && y.番 === x.絵) s.絵 = y; return y && y.番 === x.絵; }); } s.置いた = true; return s; });
  }
  function 当てる(x, s) { 止 = true; try { 口.戻す(s); } finally { 止 = false; } var 今 = 口.控える(); 中身[x.id] = 今; 今鍵 = 鍵は(今); 塗る(); }
  function 歩む(k) {
    if (動き中) return; if (口.忙しい()) return 道具.知らせ.出す('いま描いているよ。描けてからね'); 記す(); var n = 並.今 + k, x = 並.列[n]; if (!x) return; 板.閉じる(); 動き中 = true;
    読む(x).then(function (s) { 動き中 = false; if (!s) { 並.列.splice(n, 1); if (n < 並.今) 並.今--; 外れた([x]); 歩を塗る(); し.書く('歩', 並); return 道具.知らせ.出す('その1歩は もう残っていなかったよ'); } 並.今 = n; し.書く('歩', 並); 当てる(x, s); }, function () { 動き中 = false; });
  }
  function 始める(戻してよい) { // 窓を初めて開いた時: 前の終わりの様子（描けた絵も）から
    var x = 並.列[並.今], 初 = 鍵は(口.控える()); if (!x) { 読めた = true; return 記す(); }
    読む(x).then(function (s) { 読めた = true; if (!s) { 外れた(並.列.splice(0)); 並.今 = -1; } else if (戻してよい && !口.忙しい() && 鍵は(口.控える()) === 初) { s.文 = 口.控える().文; 当てる(x, s); return; } 記す(); }, function () { 読めた = true; 記す(); });
  }
  window.addEventListener('pagehide', function () { if (待ち) 記す(); });

  // ---- 長押し（550ms）。離した時の 押す は受けない
  function 長押し(e, する) {
    var t = 0, 済 = false, x = 0, y = 0; function やめる() { clearTimeout(t); t = 0; }
    e.addEventListener('pointerdown', function (ev) { 済 = false; if (ev.button) return; x = ev.clientX; y = ev.clientY; やめる(); t = setTimeout(function () { t = 0; 済 = true; する(); }, 550); });
    e.addEventListener('pointermove', function (ev) { if (t && Math.abs(ev.clientX - x) + Math.abs(ev.clientY - y) > 10) やめる(); }); ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { e.addEventListener(n, やめる); });
    e.addEventListener('contextmenu', function (ev) { ev.preventDefault(); }); e.addEventListener('click', function (ev) { if (済) { 済 = false; ev.stopImmediatePropagation(); ev.preventDefault(); } }, true);
  }
  return { 板: 板, 列: 列, 塗る: 塗る, 始める: 始める, 長押し: 長押し, 題: function (t, 様) { 二.題(t, 様); }, 変わった: function () { if (止) return; clearTimeout(待ち); 待ち = setTimeout(記す, 500); }, 書き直す: function (e) { if (e && e.番 && 並.列.some(function (x) { return x.絵 === e.番; })) 絵を書く(e); } };
};
