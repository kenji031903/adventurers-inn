// できたもの（版2: 形は全部 部品 から。行・帯・ボタン・見出しを自分で作らない）: 愛莉に頼んだタスクと、受け渡し箱に届いたものを1か所で見るページ（読むだけ）。
// 道は宿と同じ: チャット/タスクを見る（宿のチャットのタスク欄）と 受け渡し箱/一覧。どちらも宿の JSON の口で使える道。
// 済ませる・開く などの書きこみは、まだ宿の側で。読めないときは、前に読んだ控えを出す。
土台.塊を登録({ 名前: 'できたもの', 版: 'v2', 道具: ['席', '画面', '口', 'しまう', '知らせ', '鍵', '部品'], 席: 'ページ', 聞く: [], 出す: [] }, function (道具) {
  var 部 = 道具.部品, 要 = 部.要;
  var 箱 = 道具.席.ページ({ 名前: 'できたもの', 絵: '📦', 見えた: function () { if (Date.now() - 読んだ時 > 30000) 読む(); } });
  箱.classList.add('yb');
  var 帯 = 部.帯(箱);
  部.ボタン(帯, { 字: '読み直す', 絵: '🔄', 形: '小', 押す: function () { 読む(); } });
  var 様 = 部.様子(帯, '');
  var 中 = 部.中(箱);
  部.見出し(中, '✅ 頼んだこと（タスク）'); var 列タ = 要('div', '', 中);
  部.見出し(中, '📦 届いたもの（受け渡し箱）'); var 列箱 = 要('div', '', 中);
  var 読んだ時 = 0, 控え = 道具.しまう.読む('控え', null);
  function 日付(t) { if (!t) return ''; var d = new Date(+t || t); if (isNaN(d)) return ''; return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + d.getHours() + ':' + ('0' + d.getMinutes()).slice(-2); }
  function 絵(名) { return /\.(png|jpe?g|gif|webp)$/i.test(名) ? '🖼' : /\.pdf$/i.test(名) ? '📕' : '📄'; }
  function 描く(c) {
    列タ.innerHTML = ''; 列箱.innerHTML = '';
    var タ = (c && c.タスク) || [];
    var 残 = タ.filter(function (t) { return !t.済 && !t.消; }), 済 = タ.filter(function (t) { return t.済 && !t.消; }).slice(-10).reverse();
    if (c && c.タスクのわけ) 部.空(列タ, '読めなかったよ（' + c.タスクのわけ + '）');
    else if (!残.length && !済.length) 部.空(列タ, c ? 'いま頼んでいることはないよ' : '読んでいるよ…');
    var l = 部.一覧(列タ);
    残.forEach(function (t) { 部.行(l, { 絵: '⬜', 題: t.題, 横: 日付(t.時) }); });
    if (済.length) { var d = 要('details', '', 列タ); 要('summary', '', d, '済んだもの（' + 済.length + '）'); var l2 = 部.一覧(d); 済.forEach(function (t) { 部.行(l2, { 絵: '✅', 題: t.題, 横: 日付(t.済時 || t.時), 済: true }); }); }
    var 品 = ((c && c.品) || []).filter(function (x) { return !x.棚; }).slice(0, 20);
    if (c && c.箱のわけ) 部.空(列箱, '読めなかったよ（' + c.箱のわけ + '）');
    else if (!品.length) 部.空(列箱, c ? '箱は空っぽだよ' : '読んでいるよ…');
    var l3 = 部.一覧(列箱);
    品.forEach(function (x) { 部.行(l3, { 絵: 絵(x.名前 || ''), 題: x.名前 || '（名前なし）', 横: 日付(x.時 || x.更新 || x.置いた) }); });
    if (品.length) 部.様子(列箱, '開くのは、宿の 仕事道具 → 受け渡し箱 から');
  }
  function わけ(e) { return String(e && (e.わけ || e.message) || e || '').slice(0, 60); }
  function 読む() {
    if (!道具.鍵.使える()) { 様.textContent = '鍵がまだないよ'; return; }
    読んだ時 = Date.now(); 様.textContent = '読んでいるよ…';
    var c = {};
    Promise.all([
      道具.口.呼ぶ(道具.道.タスクを見る, {}, { ms: 30000 }).then(function (r) { if (!r || r.無 || !Array.isArray(r.タスク)) throw r || {}; c.タスク = r.タスク; }, function (e) { c.タスクのわけ = わけ(e); }),
      道具.口.呼ぶ(道具.道.受け渡し箱, {}, { ms: 30000 }).then(function (r) { if (!r || r.無 || !Array.isArray(r.品)) throw r || {}; c.品 = r.品; }, function (e) { c.箱のわけ = わけ(e); })
    ]).then(function () {
      if (!c.タスクのわけ || !c.箱のわけ) 道具.しまう.書く('控え', { タスク: c.タスク || (控え && 控え.タスク) || [], 品: c.品 || (控え && 控え.品) || [] });
      描く(c); 様.textContent = '';
    });
  }
  描く(控え);
});
