// 発信（版2: X だけ・毎日1本・1週間分をまとめてOK・束は受け渡し箱から自分で取りこむ）2026-12-23 セツナ（けんじ「自動で文章を作る仕組み」「タイマー形式にもしておいてほしい」）: 下書きがたまり、見て「出す」を押すと、決めた曜日と時間に X とインスタへ1本ずつ出る。
//  ・ここは入口だけ（起動を重くしない）。画面の中身 塊/発信_中.js は、窓を初めて開いた時に読む
//  ・作る・ためる・出すのは、門の /_hasshin（yado-hasshin.js）の1か所だけ
土台.塊を登録({ 名前: '発信', 版: 'v2', 道具: ['席', '画面', '口', '部品', '小窓', 'しまう', '知らせ', '裏口'], 席: 'ページ', 聞く: [], 出す: [] }, function (道具) {
  var 面 = null, 読み中 = false;
  var 箱 = 道具.席.ページ({ 名前: '発信', 絵: '📣', 見えた: 開いた });
  var 中 = 道具.部品.中(箱);
  function 開いた() {
    if (面) return 面.見えた();
    if (読み中) return; 読み中 = true;
    中.textContent = ''; 道具.部品.空(中, '下書きを出しているよ…');
    var s = document.createElement('script'); s.async = true; s.src = '塊/発信_中.js?v=' + encodeURIComponent(window.宿の版 || '');
    s.onload = function () { 読み中 = false; if (typeof window.発信の中 !== 'function') return だめ(); 中.textContent = ''; 面 = window.発信の中(道具, 中); 面.見えた(); };
    s.onerror = function () { 読み中 = false; だめ(); };
    document.head.appendChild(s);
  }
  function だめ() { 中.textContent = ''; 道具.部品.空(中, '読みこめなかったよ'); 道具.部品.ボタン(中, { 字: 'もう一度', 絵: '🔄', 押す: 開いた }); }
});
