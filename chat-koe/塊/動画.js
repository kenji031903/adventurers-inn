// 動画（版1）2026-12-28（頼まれた事: スマホだけで動画を切ってつなぐ画面）
//  ・ここは入口だけ。画面の中身 塊/動画_中.js・芯 塊/動画の芯.js は、部屋を初めて開いた時に読む（動画の束は 芯が要る時に）
//  ・場所は 作業場 が貸す（window.作業場の部屋。塊/作業場.js）。動画は端末の外へ出さない。通信・お金・見張りは無い
土台.塊を登録({ 名前: '動画', 版: 'v6', 道具: ['席', '画面', '部品', 'しまう', '知らせ', '掲示板', '小窓', 'マイク', '元栓'], 席: 'メニュー', 聞く: [], 出す: ['作業場を開く'] }, function (道具) {
  var 待品 = null, 面 = null, 読み中 = false, 見えている = false, 直す = null, 中 = document.createElement('div');
  var 部屋 = (window.作業場の部屋 = window.作業場の部屋 || {}).動画 = {
    名: '動画を作る', 絵: '🎬', 名のり: null, 渡す物: { 無い: 'できた動画は「書き出す」から出してね', 今: function () { return null; }, 入れる: { 種: ['動画', '音楽', '声'], する: 受ける } },
    差しこむ: function (場, 名のり直す) { 直す = 名のり直す; 中 = document.createElement('div'); 中.style.cssText = 'display:flex;flex-direction:column;flex:1 1 0;min-height:0'; 場.appendChild(中); },
    見えた: 開いた, 隠れた: function () { 見えている = false; if (面) 面.隠れた(); }
  };
  道具.席.メニュー({ 名前: '動画を作る', 絵: '🎬', 押す: function () { 道具.掲示板.出す(道具.合図.作業場を開く, { 所: '部屋/動画' }); } });
  function 受ける(物) { 待品 = 物.品; 流す(); }
  function 流す() { // 棚や 📤 から来た動画と音を、部屋が開いてから入れる
    if (!待品 || !面 || !見えている) return; var a = 待品, 動 = a.filter(function (f) { return /^video/.test(f.type); }), 音 = a.filter(function (f) { return !/^video/.test(f.type); }); 待品 = null;
    return Promise.resolve(動.length && 面.受けとる(動, '動画')).then(function () { return 音.length && 面.受けとる(音, '音楽'); }).catch(function () { 道具.知らせ.出す('入れられなかったよ。もう一度押してね'); });
  }
  (window.受け取る画面 = window.受け取る画面 || []).push({ 名: '動画', 絵: '🎬', 字: '動画に足す', 種: ['動画', '音'], 渡す: function (物) { 待品 = 物.品; 道具.掲示板.出す(道具.合図.作業場を開く, { 所: '部屋/動画' }); 流す(); } });
  function 開いた() {
    見えている = true; if (面) { 面.見えた(); 流す(); return; } if (読み中) return; 読み中 = true; 中.textContent = ''; 道具.部品.空(中, '動画の道具を出しているよ…');
    Promise.all([後読み係.読む('塊/ボタンの列.js', 'ボタンの列'), 後読み係.読む('塊/動画の芯.js', '動画の芯'), 後読み係.読む('塊/打ち分け.js', '打ち分け'), 後読み係.読む('塊/動画_中.js', '動画の中')]).then(function () {
      読み中 = false; 中.textContent = ''; 面 = window.動画の中(道具, 中); 部屋.名のり = 面.名のり; if (直す) 直す(); if (見えている) { 面.見えた(); 流す(); }
    }).catch(function () { 読み中 = false; 中.textContent = ''; 道具.部品.空(中, '読みこめなかったよ'); 道具.部品.ボタン(中, { 字: 'もう一度', 絵: '🔄', 押す: 開いた }); });
  }
});
