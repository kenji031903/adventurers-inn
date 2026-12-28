// 「漫画を作る」（版1）2026-12-29 頼み308（頼まれた事: 漫画を作業場で作れるようにする）
//  ・ここは入口だけ。画面の中身 塊/漫画の部屋_中.js は、部屋を初めて開いた時に読む。場所は 作業場 が貸す（部屋/漫画）
//  ・下書きの出し入れは 塊/発信.js の 編集の品.漫画、案3つとネタ帳は 門の yado-manga.js
土台.塊を登録({ 名前: '漫画の部屋', 版: 'v1', 道具: ['席', '画面', '部品', 'しまう', '知らせ', '掲示板', '小窓', 'マイク'], 席: 'メニュー', 聞く: ['文書の返事'], 出す: ['作業場を開く', '共有を開く', '文書の手紙'] }, function (道具) {
  var 面 = null, 読み中 = false, 見えている = false, 直す = null, 中 = document.createElement('div');
  var 部屋 = (window.作業場の部屋 = window.作業場の部屋 || {}).漫画 = {
    名: '漫画を作る', 絵: '💬', 名のり: null,
    渡す物: { get 無い() { return 面 ? 面.渡せないわけ() : '先に「できた」で漫画を選んでね'; }, 今: function () { return 面 ? 面.渡す() : null; } }, // 右上の「共有」
    差しこむ: function (場, 名のり直す) { 直す = 名のり直す; 中 = document.createElement('div'); 中.style.cssText = 'display:flex;flex-direction:column;flex:1 1 0;min-height:0'; 場.appendChild(中); },
    見えた: 開いた, 隠れた: function () { 見えている = false; if (面) 面.隠れた(); }
  };
  道具.席.メニュー({ 名前: '漫画を作る', 絵: '💬', 押す: function () { 道具.掲示板.出す(道具.合図.作業場を開く, { 所: '部屋/漫画' }); } });
  // 日記から作る案の返事（パソコンのマスコットから）。部屋を閉じていても、次に開いた時に見られるように しまっておく
  道具.掲示板.聞く(道具.合図.文書の返事, function (d) { if (!d || !/^文書:漫画-/.test(String(d.行))) return; 用意().then(function (m) { m.返事(d); }, function () { }); });
  function 用意() {
    if (面) return Promise.resolve(面);
    return Promise.all([後読み係.読む('塊/ボタンの列.js', 'ボタンの列'), 後読み係.読む('塊/漫画の部屋_中.js', '漫画の部屋の中')]).then(function () { if (面) return 面; 中.textContent = ''; 面 = window.漫画の部屋の中(道具, 中); 部屋.名のり = 面.名のり; if (直す) 直す(); return 面; });
  }
  function 開いた() {
    見えている = true; if (面) return 面.見えた(); if (読み中) return; 読み中 = true; 中.textContent = ''; 道具.部品.空(中, '…');
    用意().then(function (m) { 読み中 = false; if (見えている) m.見えた(); }, function () { 読み中 = false; 中.textContent = ''; 道具.部品.空(中, '読みこめなかったよ'); 道具.部品.ボタン(中, { 字: 'もう一度', 絵: '🔄', 押す: 開いた }); });
  }
});
