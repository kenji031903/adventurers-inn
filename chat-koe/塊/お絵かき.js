// お絵かき（版1）2026-12-22 セツナ（ケンジ「宿に絵を描く口作りたいね！」）: 言葉と手本の子を選ぶと、宿の中で絵が描ける。
//  ・ここは入口だけ（起動を重くしない）。画面の中身 塊/お絵かき_中.js は、窓を初めて開いた時に読む
//  ・絵を描くのも、残すのも、門の /_e（yado-e.js）の1か所だけ。ほかの塊も 道具.口.絵を描く で同じ口を使える
土台.塊を登録({ 名前: 'お絵かき', 版: 'v1', 道具: ['席', '画面', '口', '部品', '小窓', 'しまう', '知らせ'], 席: 'ページ', 聞く: [], 出す: [] }, function (道具) {
  var 面 = null, 読み中 = false;
  var 箱 = 道具.席.ページ({ 名前: 'お絵かき', 絵: '🖌', 見えた: 開いた });
  var 中 = 道具.部品.中(箱);
  function 開いた() {
    if (面) return 面.見えた();
    if (読み中) return; 読み中 = true;
    中.textContent = ''; 道具.部品.空(中, '画材を出しているよ…');
    var s = document.createElement('script'); s.async = true; s.src = '塊/お絵かき_中.js?v=' + encodeURIComponent(window.宿の版 || '');
    s.onload = function () { 読み中 = false; if (typeof window.お絵かきの中 !== 'function') return だめ(); 中.textContent = ''; 面 = window.お絵かきの中(道具, 中); 面.見えた(); };
    s.onerror = function () { 読み中 = false; だめ(); };
    document.head.appendChild(s);
  }
  function だめ() { 中.textContent = ''; 道具.部品.空(中, '読みこめなかったよ'); 道具.部品.ボタン(中, { 字: 'もう一度', 絵: '🔄', 押す: 開いた }); }
});
