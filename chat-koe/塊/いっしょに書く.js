// いっしょに書く（版1）2026-12-22 セツナ（けんじ「仕事とか文章とかを一緒に見ながら編集できる仕組み、宿にも」「愛莉と作業するときにも」）:
//   文書を開いたまま、声か字で「ここをこう直して」と言うと、目の前の文が変わる窓。
//  ・ここは入口だけ（起動を重くしない・ここがこわれても宿は開く）。画面 塊/いっしょに書く_中.js と 直しの芯 塊/文書の直し.js は、窓を初めて開いた時に読む
//  ・愛莉への道は チャットの手紙（合図 文書の手紙 → 文書の返事）。新しい口も AI のお金も増やさない
//  ・書庫への書きこみは、宿のサーバーの口（文書を直す・戻す）が開くまで 切（書庫に書ける = false）。切の間は、直した形を この端末に覚えて、写す・受け渡し箱に置く
土台.塊を登録({ 名前: 'いっしょに書く', 版: 'v1', 道具: ['席', '画面', '口', '部品', 'しまう', '知らせ', '掲示板', 'マイク', '声', '小窓', '入力'], 席: 'ページ', 聞く: ['一緒に直す', '文書の返事'], 出す: ['文書の手紙'] }, function (道具) {
  var 書庫に書ける = false; // 宿のサーバーに 直す・直しを戻す が入ったら true にして出す
  var 面 = null, 読み = null, 見えている = false;
  var 箱 = 道具.席.ページ({ 名前: 'いっしょに書く', 絵: '📝', 見えた: function () { 見えている = true; 用意().then(function (m) { if (見えている) m.見えた(); }, function () { }); }, 隠れた: function () { 見えている = false; if (面) 面.隠れた(); } });
  var 中 = document.createElement('div'); 中.className = 'ik'; 箱.appendChild(中);
  function 一つ読む(f) {
    return new Promise(function (ok, ng) {
      var s = document.createElement('script'); s.async = true; s.src = f + '?v=' + encodeURIComponent(window.宿の版 || '') + (読み直し ? '&r=' + 読み直し : '');
      s.onload = ok; s.onerror = function () { ng(new Error('読めなかった')); }; document.head.appendChild(s);
    });
  }
  var 読み直し = 0;
  function 前へ出す() { 道具.画面.ページを見せる('いっしょに書く'); if (!見えている) 道具.画面.ページを見せる('いっしょに書く'); } // いちばん上にいる窓は、もう一度見せると たたまれるので
  function 用意() {
    if (面) return Promise.resolve(面);
    if (読み) return 読み;
    中.textContent = ''; 道具.部品.空(中, '机を出しているよ…');
    読み = Promise.all([一つ読む('塊/文書の直し.js'), 一つ読む('塊/いっしょに書く_中.js')]).then(function () {
      中.textContent = ''; 面 = window.いっしょに書くの中(道具, 中, { 書ける: 道具.しまう.読む('書ける', 書庫に書ける) === true }); return 面;
    }).catch(function (e) {
      読み = null; 読み直し = Date.now(); 中.textContent = ''; 道具.部品.空(中, '机が出せなかったよ（' + String(e && e.message || e).slice(0, 60) + '）'); 道具.部品.ボタン(中, { 字: 'もう一度', 絵: '🔄', 押す: function () { 用意().then(function (m) { m.見えた(); }, function () { }); } });
      throw e;
    });
    return 読み;
  }
  // 書庫の本から（✏ いっしょに直す）。書庫の板で文書がせまくなる時は、板を閉じる
  道具.掲示板.聞く(道具.合図.一緒に直す, function (d) { if (!d || typeof d.文 !== 'string') return; 用意().then(function (m) { m.本を開く(d); if (window.innerWidth - 道具.画面.話すの幅() < 640) 道具.画面.話すを開く(false); 前へ出す(); }, 前へ出す); });
  // 愛莉の返事（窓を閉じていても、宿を開き直したあとでも受けとる）
  道具.掲示板.聞く(道具.合図.文書の返事, function (d) { if (!d || !d.行) return; 用意().then(function (m) { m.返事(d); }, function () { }); });
});
