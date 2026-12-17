// セツナを呼ぶ（版1）: 宿からセツナ（Claude Duet）を開く入口はここだけ。マスコットのメニューができたら、そのタイルもこの塊を呼ぶ
// Claude のサイトは、よそのページの中に入れて開くのを断る作り（X-Frame-Options: SAMEORIGIN）。なので宿の中に埋めこまず、上に開いて、閉じたら宿に戻る形にする
// 愛莉のアプリの中では、アプリの橋 宿のアプリ.セツナを開く(行き先) があればそれを使う（Chrome のカスタムタブで、アプリの上に下から開く）。なければ新しいタブで開く
土台.塊を登録({ 名前: 'セツナを呼ぶ', 版: 'v1', 道具: ['席', '画面', '知らせ'], 席: 'ページ', 聞く: [], 出す: [] }, function (道具) {
  var 行き先 = 'https://claude.ai/messages';
  var 箱 = 道具.席.ページ({ 名前: 'セツナ', 絵: '💬' });
  箱.classList.add('sn');
  function 要(t, c, 親, 字) { var e = document.createElement(t); if (c) e.className = c; if (字 != null) e.textContent = 字; if (親) 親.appendChild(e); return e; }
  要('p', 'sn-説', 箱, 'デザインや作りの相談はセツナに。宿の上に開いて、閉じたらここに戻るよ。');
  var 大 = 要('button', 'ks-大 sn-大', 箱, '💬 セツナを開く');
  var 様 = 要('p', 'sn-説', 箱, '');
  function 開く() {
    var 橋 = window.宿のアプリ;
    if (橋 && typeof 橋.セツナを開く === 'function') { try { 橋.セツナを開く(行き先); 様.textContent = 'アプリの上に開いたよ'; return; } catch (e) { } }
    var w = window.open(行き先, '_blank', 'noopener');
    様.textContent = w === null ? '開けなかったみたい。もう一度押してね' : '新しいタブで開いたよ。用が済んだらタブを閉じると宿に戻るよ';
  }
  大.onclick = 開く;
});
