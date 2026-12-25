// 作業場（版1）2026-12-25 セツナ（けんじ「項目ごとに分けて、一緒に作るみたいに、宿の中で愛莉と編集」「項目はデザイン、内容に分かれていて、どこをどうしたいって直感的に伝えられる」「最終的には いい感じのワークスペース機能に」）:
//   名刺や紹介ページの「本物のページ」を開いたまま、直したい所を指で押して、デザインか内容かを選んで 言うか自分で直す。前と後を見くらべて「これでいく」。項目ごとに仕上がりの印が付き、全部そろったら運用開始
//  ・ここは入口だけ（起動を重くしない）。画面 塊/作業場_中.js・芯 塊/作業場の芯.js・ページの中の係 塊/作業場の指.js は、初めて開いた時に読む
//  ・元は 保管庫の 資料室/作業場/<計画>/ に1つだけ。品の中身も名前も、このリポには書かない（公開の間は）。品を足すのは 保管庫に 品_….md を置くだけで、宿の作りは変えない
//  ・直す相手への道は いっしょに作る と同じ 合図 文書の手紙（行の頭 = 文書:sg-）。新しい口も AI のお金も増やさない
土台.塊を登録({ 名前: '作業場', 版: 'v1', 道具: ['人柄', '席', '画面', '口', '部品', 'しまう', '知らせ', '掲示板', '小窓', '入力', '絵'], 席: 'ページ', 聞く: ['文書の返事', '今の子'], 出す: ['文書の手紙', 'チャットへ渡す'] }, function (道具) {
  var 面 = null, 読み = null, 見えている = false, 宿の子 = '愛莉', 読み直し = 0;
  function 相手() {
    var n = ''; try { if (道具.画面.一つ窓か() && 道具.小窓.ある()) n = String(道具.小窓.設定を読む('mascot', '') || ''); } catch (e) { }
    return 道具.人柄.雑談(n) ? n : 道具.人柄.雑談(宿の子) ? 宿の子 : '愛莉';
  }
  道具.掲示板.聞く(道具.合図.今の子, function (d) { if (d && d.子) { 宿の子 = String(d.子); if (面) 面.相手が替わった(); } });
  var 箱 = 道具.席.ページ({ 名前: '作業場', 絵: '❄️', 見えた: function () { 見えている = true; 用意().then(function (m) { if (見えている) m.見えた(); }, function () { }); }, 隠れた: function () { 見えている = false; if (面) 面.隠れた(); } });
  var 中 = document.createElement('div'); 中.className = 'sg'; 箱.appendChild(中);
  function 一つ読む(f) {
    return new Promise(function (ok, ng) { var s = document.createElement('script'); s.async = true; s.src = 宿の住所(f) + (読み直し ? '&r=' + 読み直し : ''); s.onload = ok; s.onerror = function () { ng(new Error('読めなかった')); }; document.head.appendChild(s); });
  }
  function 用意() {
    if (面) return Promise.resolve(面); if (読み) return 読み;
    中.textContent = ''; 道具.部品.空(中, '作業場を開いているよ…');
    読み = Promise.all(['塊/文書の直し.js', '塊/作業場の芯.js', '塊/作業場の指.js', '塊/作業場_中.js'].map(一つ読む)).then(function () { 中.textContent = ''; 面 = window.作業場の中(道具, 中, { 相手: 相手 }); return 面; }).catch(function (e) {
      読み = null; 読み直し = Date.now(); 中.textContent = ''; 道具.部品.空(中, '作業場が開けなかったよ（' + String(e && e.message || e).slice(0, 60) + '）'); 道具.部品.ボタン(中, { 字: 'もう一度', 絵: '🔄', 押す: function () { 用意().then(function (m) { m.見えた(); }, function () { }); } }); throw e;
    });
    return 読み;
  }
  // 返事は、窓を閉じていても・宿を開き直したあとでも受けとる
  道具.掲示板.聞く(道具.合図.文書の返事, function (d) { if (d && /^文書:sg-/.test(String(d.行))) 用意().then(function (m) { m.返事(d); }, function () { }); });
});
