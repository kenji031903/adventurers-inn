// めくる図 版2（12-28 けんじ「めくるページは書庫に統合しようかな 作ったものの形式の違いってだけだし」）: 自分の窓をやめて、知識の書庫の 作品箱 › 📐 めくる図 の棚に入った。
//   このファイルは2つ: ①下の 図の本 = 図の一覧と、1枚を出す所（知識の書庫 が借りる。棚・検索・新着に並べるのは書庫） ②メニューのボタン「めくる図」= 押すと書庫のその棚が開く入口（本人が並べたメニューなので残す）
//   しまい場所（門の めくる図の倉）と届け方（受け渡し箱の めくる図_….json）は 前のまま
// めくる図 版1（12-27 けんじ「宿にも入れて」）: 門から渡された 図の頁（HTML 1枚）を出す。押すと紙がめくれて 中身が読める
//  ・ここが知っているのは「渡された頁を出す」ことだけ。頁の中身も題も この置き場には無く、門の棚（口.めくる図 → /_mekuru）が 本人にだけ渡す
//  ・速さ: この端末にしまった写しを すぐ出す → 版がちがっていたら 門から取って入れかえる（読んでいる途中なら、次に開いた時）。新しく届いた図は 門が受け渡し箱から取りこむ
//  ・頁は 宿から切り離した枠（sandbox、同じ家の印なし）で動く。宿の鍵・覚え・画面には触れない。話すのは postMessage で「今どこ」と「そこへ」だけ
//  ・左右の払いは 枠の中だけで効く（宿の払いは iframe の上では始まらない）。スマホの戻る・題の帯の ‹ は、書庫の 場所 を通して 頁の中を1つずつ戻り、初めの図まで来たら 棚へもどる
//   図の本(道具, 変わった) → { 並: () → [{名, 題, 版, 時}] 新しい順, 新しく(箱も) → 約束（しくじりは投げる）, 引く(題か名), 出す(親, 名, { 言う(字, もう一度?), 所 }) → { 所(), へ(所), 片づける() } }
window.図の本 = function (道具, 変わった) {
  var し = 道具.しまう, 口 = 道具.口, 図々 = し.読む('図の一覧', []), 聞いた = 0, 箱を見た = 0, 待ち = null, 面 = null; if (!Array.isArray(図々)) 図々 = [];
  function 所か(k) { return /^\d{1,3}(-\d{1,3}){0,4}$/.test(k); }
  window.addEventListener('message', function (e) { if (!面 || !面.枠 || e.source !== 面.枠.contentWindow || !e.data || e.data.頁 !== '所') return; var k = String(e.data.所 || ''); if (所か(k)) 面.所 = k === '0' ? '' : k; });
  function 受ける(r) { if (!r || !Array.isArray(r.図)) return; var 変 = JSON.stringify(r.図) !== JSON.stringify(図々); 図々 = r.図; if (変) { し.書く('図の一覧', 図々); 変わった(); } }
  // 一覧だけなら門の中で済む（軽い）。箱も = 受け渡し箱まで見て 新しく届いた図を取りこむ（宿への呼び出しになるので、棚を開いた時は1分に1回・書庫が見えただけなら30分に1回まで）
  function 新しく(箱も) {
    var 今 = Date.now(), 箱へ = 今 - 箱を見た > (箱も ? 60e3 : 30 * 60e3); if (待ち) return 待ち; if (!箱へ && 今 - 聞いた < 60e3) return Promise.resolve();
    return 待ち = 口.めくる図({ 一覧: true }).then(function (r) { 受ける(r); 聞いた = Date.now(); return 箱へ ? 口.めくる図({ 箱: true }).then(function (r) { 受ける(r); 箱を見た = Date.now(); }) : null; }).then(function () { 待ち = null; }, function (e) { 待ち = null; throw e; });
  }
  function 引く(名) { return 図々.filter(function (x) { return x.名 === 名; })[0] || null; }
  function 出す(親, 名, o) {
    var この = 面 = { 枠: null, 所: '', 版: '' };
    function 描く(p, 所) {
      if (面 !== この || この.版 === p.版) return; o.言う(''); この.版 = p.版; この.所 = ''; if (この.枠) この.枠.remove();
      var 枠 = この.枠 = document.createElement('iframe'); 枠.className = 'mk-枠'; 枠.name = 'mekuru'; 枠.title = p.題; 枠.setAttribute('sandbox', 'allow-scripts'); 枠.setAttribute('referrerpolicy', 'no-referrer'); 枠.srcdoc = p.中;
      if (所) 枠.onload = function () { 枠.onload = null; へ(所); }; 親.appendChild(枠);
    }
    function へ(k) { k = String(k || ''); if (!この.枠 || !所か(k || '0')) return; この.所 = k; try { この.枠.contentWindow.postMessage({ 頁: 'へ', 所: k || '0' }, '*'); } catch (e) { } }
    // 端末の写し → 無いか、一覧の版とちがえば 門から
    function 読む(写) {
      return 口.めくる図({ 読む: 名, 版: 写 ? 写.版 : '' }).then(function (r) {
        if (r.無) { し.奥へ('図/' + 名, null); if (!この.枠) o.言う('この図は、もう無いみたい'); return; }
        if (r.中) { し.奥へ('図/' + 名, r); if (!この.枠 || !この.所) 描く(r, この.枠 ? '' : o.所); } // 読んでいる途中の紙は 取りかえない
      }).catch(function () { if (面 === この && !この.枠) o.言う('図を読めなかったよ。少しおいて、もう一度ね', function () { o.言う('読みこみ中…'); 読む(null); }); });
    }
    o.言う('読みこみ中…');
    Promise.resolve(し.奥を読む('図/' + 名)).catch(function () { return null; }).then(function (c) {
      c = c && c.中 ? c : null; if (面 !== この) return; if (c) 描く(c, o.所); var x = 引く(名); if (!c || !x || x.版 !== c.版) 読む(c);
    });
    return { 所: function () { return この.所; }, へ: へ, 片づける: function () { if (面 === この) 面 = null; if (この.枠) この.枠.remove(); } };
  }
  return { 並: function () { return 図々.slice(); }, 新しく: 新しく, 引く: 引く, 出す: 出す };
};
土台.塊を登録({ 名前: 'めくる図', 版: 'v2', 道具: ['席', '掲示板', 'しまう'], 席: 'メニュー', 聞く: [], 出す: ['書庫で開く'] }, function (道具) {
  道具.席.メニュー({ 名前: 'めくる図', 絵: '📐', 押す: function () { 道具.掲示板.出す(道具.合図.書庫で開く, { 名: 'めくる図', 段: ['@作品箱', 'めくる図'], 棚: true }); } });
  // 前の窓がこの端末に置いた写しを片づける（書庫が自分の分を持つ）
  var し = 道具.しまう, 前 = し.読む('一覧', null); if (Array.isArray(前)) { 前.forEach(function (x) { if (x && x.名) し.奥へ('図/' + x.名, null); }); し.書く('一覧', null); し.書く('前に見た', null); }
});
