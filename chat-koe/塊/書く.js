// 版6（12-23）: 🎤 は宿じゅう同じ形（部品.マイク）で、帯の左はしに
// 版3（12-19）: 欄に data-マイクあり（どこでもマイクの 🎤 を重ねない）
// 書く（版2 12-19 ケンジ「書くは名前をメモに、📝」「メモにも宿のマイク」）: 見せる名は メモ・絵は 📝（鍵は 書く のまま）。帯に 🎤
// 書く（版1）2026-12-18 セツナ（ケンジ「本当にシンプルで、文字をその場でパッて書いて覚えさせておくだけ」）: 通信なしのメモ。
//  ・開くとすぐ書ける。打つそばから この端末（しまう）に覚える（0.4秒ごとにまとめて）。送る・保存のボタンはない
//  ・＋ で新しい紙。前の紙は下に並び、押すとまた書ける。🗑 で消す（消す前に聞く）。紙は新しい順・200枚まで
土台.塊を登録({ 名前: '書く', 版: 'v6', 道具: ['席', '画面', '部品', 'しまう', '入力', 'マイク', '知らせ', '掲示板'], 席: 'ページ', 聞く: ['メモに足す'], 出す: [] }, function (道具) {
  var 部 = 道具.部品;
  var 紙たち = 道具.しまう.読む('紙', []); if (!Array.isArray(紙たち)) 紙たち = [];
  var 今 = null, 針 = 0;
  var 箱 = 道具.席.ページ({ 名前: '書く', 見出し: 'メモ', 絵: '📝', 見えた: function () { 選ぶ(紙たち[0] || null); 欄.focus(); }, 隠れた: function () { if (声) 声.止める(); 覚える(); } });
  箱.classList.add('品-書く');
  var 帯 = 部.帯(箱);
  var 声 = null, マ = 部.マイク(帯, { 押す: function () { if (!声) 声 = 道具.入力.声を付ける(欄, マ, { 入った: function () { 覚える(); } }); 声.押す(); } });
  部.ボタン(帯, { 絵: '＋', 字: '新しい紙', 形: '小', 押す: function () { 声のあとで(function () { 覚える(); 選ぶ(null); 欄.focus(); }); } });
  function 声のあとで(次) { if (!声 || !声.忙しいか()) { 次(); return; } 声.止める(); 声.待つ(12000).then(次); } // 話した字が、開きかえた別の紙に入らないように
  // 版4（12-22 ケンジ「ボイスメモはいらない。メモで十分」）: ボイスメモはメニューから外し、長い録音と前の録音はここから開く
  部.ボタン(帯, { 絵: '🎙', 字: '長い録音・前の録音', 形: '小', 押す: function () { 道具.画面.ページを見せる('メモ'); } });
  var 様 = 部.様子(帯, '');
  var 欄 = document.createElement('textarea'); 欄.className = '品-書く欄'; 欄.setAttribute('data-マイクあり', ''); 欄.placeholder = 'ここに書くと、そのまま覚えるよ'; 箱.appendChild(欄);
  // 版2: 宿の 🎤（話しているそばから灰色の字）は 入力欄 の 声を付ける を最初に押したときに付ける
  var 並び = 部.一覧(箱);
  function 一行目(文) { return (String(文).split('\n').filter(function (x) { return x.trim(); })[0] || '（白い紙）').slice(0, 40); }
  function 日時(ms) { var d = new Date(ms); return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + d.getHours() + ':' + ('0' + d.getMinutes()).slice(-2); }
  function 選ぶ(紙) { 今 = 紙; 欄.value = 紙 ? 紙.文 : ''; 様.textContent = 紙 ? 日時(紙.時) : ''; 並べる(); }
  function 覚える() {
    clearTimeout(針); 針 = 0;
    var 文 = 欄.value;
    if (!今) { if (!文.trim()) return; 今 = { id: 'k' + Date.now().toString(36), 文: '', 時: 0 }; 紙たち.unshift(今); }
    if (今.文 === 文) return;
    今.文 = 文; 今.時 = Date.now();
    紙たち.splice(紙たち.indexOf(今), 1); 紙たち.unshift(今); if (紙たち.length > 200) 紙たち.length = 200;
    道具.しまう.書く('紙', 紙たち); 様.textContent = '覚えたよ ' + 日時(今.時); 並べる();
  }
  // 版5（12-22 雑談のお願い）: ほかの塊からの「メモに足す {文}」を、新しい紙として上に置く（今書いている紙はそのまま）
  道具.掲示板.聞く(道具.合図.メモに足す, function (d) {
    var 文 = String(d && d.文 || '').trim().slice(0, 4000); if (!文) return;
    紙たち.unshift({ id: 'k' + Date.now().toString(36), 文: 文, 時: Date.now() }); if (紙たち.length > 200) 紙たち.length = 200;
    道具.しまう.書く('紙', 紙たち); 並べる();
  });
  欄.addEventListener('input', function () { clearTimeout(針); 針 = setTimeout(覚える, 400); });
  欄.addEventListener('blur', 覚える);
  function 並べる() {
    並び.textContent = '';
    紙たち.forEach(function (紙) {
      if (紙 === 今) return;
      var r = 部.行(並び, { 絵: '🗒', 題: 一行目(紙.文), 横: 日時(紙.時), 押す: function () { 声のあとで(function () { 覚える(); 選ぶ(紙); 欄.focus(); }); } });
      var 消 = document.createElement('span'); 消.className = '品-書く消'; 消.textContent = '🗑'; 消.setAttribute('role', 'button'); 消.setAttribute('aria-label', '消す'); r.appendChild(消);
      消.addEventListener('click', function (ev) {
        ev.stopPropagation(); if (!confirm('「' + 一行目(紙.文) + '」を消す？')) return;
        紙たち.splice(紙たち.indexOf(紙), 1); 道具.しまう.書く('紙', 紙たち); 並べる();
      });
    });
  }
});
