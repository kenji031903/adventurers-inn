// 🌱 困りごと帳（2027-01-01。v2 01-02: やってみたい・できそう・いらない の3方向と、好みの面）。人が何に困り、何を欲しがっているかのカードを貯めて、選んで 下書きにする
//  ・ここは入口だけ。画面の中身 塊/困りごと帳_中.js は、部屋を初めて開いた時に読む。場所は 作業場 が貸す（部屋/困りごと）
//  ・集めるのは 門の集め役の時計（毎朝）。カード・印・下書きの正本は 門の yado-komari.js
土台.塊を登録({ 名前: '困りごと帳', 版: 'v2', 道具: ['席', '画面', '部品', 'しまう', '知らせ', '掲示板', '口'], 席: 'メニュー', 聞く: [], 出す: ['作業場を開く'] }, function (道具) {
  var 面 = null, 読み中 = false, 見えている = false, 中 = document.createElement('div');
  (window.作業場の部屋 = window.作業場の部屋 || {}).困りごと = {
    名: '困りごと帳', 絵: '🌱', 名のり: null, 渡す物: null,
    差しこむ: function (場) { 中 = document.createElement('div'); 中.style.cssText = 'display:flex;flex-direction:column;flex:1 1 0;min-height:0'; 場.appendChild(中); },
    見えた: 開いた, 隠れた: function () { 見えている = false; if (面) 面.隠れた(); }
  };
  道具.席.メニュー({ 名前: '困りごと帳', 絵: '🌱', 押す: function () { 道具.掲示板.出す(道具.合図.作業場を開く, { 所: '部屋/困りごと' }); } });
  // 副業の作業場が 種類を見る口。すぐ返すのは しまってある写し（初めては空）。呼ばれたら 裏で門に聞き直す（1分に1回まで）
  var 聞いた = 0;
  window.困りごとの好み = function () {
    if (Date.now() - 聞いた > 6e4) { 聞いた = Date.now(); 道具.口.困りごと({ する: '好み' }).then(function (r) { if (r && r.好み) 道具.しまう.書く('好み', r.好み); if (r && r.依頼) 道具.しまう.書く('依頼', r.依頼); }, function () { }); }
    return (道具.しまう.読む('好み', null) || []).map(function (v) { return { 種類: v.種類, やってみたい: v.やってみたい, できそう: v.できそう }; });
  };
  window.困りごとの依頼 = function () { window.困りごとの好み(); return 道具.しまう.読む('依頼', null) || []; }; // 応募の数が分かる 新しい依頼（応募の少ない順）
  function 用意() {
    return 後読み係.読む('塊/困りごと帳_中.js', '困りごと帳の中').then(function () { 中.textContent = ''; 面 = window.困りごと帳の中(道具, 中); return 面; });
  }
  function 開いた() {
    見えている = true; if (面) return 面.見えた(); if (読み中) return; 読み中 = true; 中.textContent = ''; 道具.部品.空(中, '困りごと帳を開いているよ…');
    用意().then(function (m) { 読み中 = false; if (見えている) m.見えた(); }, function () { 読み中 = false; 中.textContent = ''; 道具.部品.空(中, '読みこめなかったよ'); 道具.部品.ボタン(中, { 字: 'もう一度', 絵: '🔄', 押す: 開いた }); });
  }
});
