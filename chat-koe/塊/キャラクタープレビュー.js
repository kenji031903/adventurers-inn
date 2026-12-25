// キャラクタープレビュー（版1）2026-12-25 セツナ（けんじ「性格を仕上げていく上で キャラクター プレビューみたいなの」「性格の指示書を書くところがあって、書いてから文章を送るとその書いた性格で送られる」「チャット欄を上手いこと使いつつ、マスコットメニューの中に」）
//  ・ここは入口だけ（起動を重くしない）。画面の中身 塊/キャラクタープレビュー_中.js と、直しの芯 塊/文書の直し.js は、窓を初めて開いた時に読む
//  ・書く欄と話す欄はチャットと同じ部品（入力欄・泡）。性格の文の元は 人柄 の塊の1か所。試しの話はどこにも残さない
土台.塊を登録({ 名前: 'キャラクタープレビュー', 版: 'v1', 道具: ['席', '画面', '口', '部品', 'しまう', '知らせ', '掲示板', '入力', '泡', '人柄', '小窓'], 席: 'ページ', 聞く: [], 出す: ['個別へ渡す'] }, function (道具) {
  var 面 = null, 読み中 = false, 回 = 0;
  var 箱 = 道具.席.ページ({ 名前: 'キャラクタープレビュー', 絵: '🎭', 見えた: 開いた, 隠れた: function () { if (面) 面.隠れた(); } });
  var 中 = document.createElement('div'); 中.className = 'kp'; 箱.appendChild(中);
  function 一つ読む(f) { return new Promise(function (ok, ng) { var s = document.createElement('script'); s.async = false; s.src = 宿の住所(f) + (回 ? '&r=' + 回 : ''); s.onload = ok; s.onerror = function () { ng(new Error('読めなかった')); }; document.head.appendChild(s); }); }
  function 開いた() {
    if (面) return 面.見えた(); if (読み中) return; 読み中 = true; 中.textContent = ''; 道具.部品.空(中, 'みんなの性格を出しているよ…');
    Promise.all([window.文書の直し ? null : 一つ読む('塊/文書の直し.js'), 一つ読む('塊/キャラクタープレビュー_中.js')]).then(function () { 中.textContent = ''; 面 = window.キャラクタープレビューの中(道具, 中); 面.見えた(); }).catch(function (e) {
      回 = Date.now(); 中.textContent = ''; 道具.部品.空(中, '開けなかったよ（' + String(e && e.message || e).slice(0, 60) + '）'); 道具.部品.ボタン(中, { 字: 'もう一度', 絵: '🔄', 押す: 開いた });
    }).then(function () { 読み中 = false; });
  }
});
