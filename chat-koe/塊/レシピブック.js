// レシピブック（版1）2026-12-18 セツナ（ケンジ「前の宿にあった品を戻して」）: v243 の魔法のレシピブック（版9）と同じ開き方。
//  ・パソコンとアンドロイドのブラウザ: 窓の中にレシピ帳（app.html）を開く。iframe は初めて開いたときに作る
//  ・スマホの小窓アプリ: Google のログインが小窓の中では通らないので、Chrome で開く（案内とボタンを窓に出す）
//  ・iPhone: 窓の中では開けないので、新しいタブで開く（案内とボタン）
土台.塊を登録({ 名前: 'レシピブック', 版: 'v1', 道具: ['席', '画面', '部品', '小窓'], 席: 'ページ', 聞く: [], 出す: [] }, function (道具) {
  var 外の先 = 'https://recipebook-eq8.pages.dev/', 中の先 = 'https://recipebook-eq8.pages.dev/app.html', 窓 = null, 出した = false;
  function アイフォンか() { var u = navigator.userAgent || ''; return /iPhone|iPad|iPod/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1); }
  var 外で = 道具.小窓.ある() || アイフォンか();
  var 箱 = 道具.席.ページ({ 名前: '魔法のレシピブック', 絵: '📖', 見えた: function () {
    if (外で) { var 押した = !navigator.userActivation || navigator.userActivation.isActive; if (!出した && 押した) { 出した = true; 道具.小窓.外で開く(外の先); } return; } // 起動で窓を戻したときは開かない（押したときだけ）
    if (窓) return;
    窓 = document.createElement('iframe'); 窓.className = '品-よその窓'; 窓.title = '魔法のレシピブック'; 窓.src = 中の先; 箱.appendChild(窓);
  } });
  if (外で) 道具.部品.空(箱, 道具.小窓.ある() ? '📖 魔法のレシピ帳は Chrome で開くよ（Google のログインが、小窓の中では通らないため）。開かなかったら、下のボタンを押してね' : '📖 魔法のレシピ帳は、新しいタブで開くよ。開かなかったら、下のボタンを押してね');
  var 帯 = 道具.部品.帯(箱);
  道具.部品.ボタン(帯, { 絵: '📖', 字: 外で ? '魔法のレシピ帳を開く' : '外で開く', 形: 外で ? '大' : '小', 押す: function () { 道具.小窓.外で開く(外の先); } });
});
