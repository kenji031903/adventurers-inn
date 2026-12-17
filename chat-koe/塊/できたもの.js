// できたもの（版1）: 愛莉に頼んだタスクと、受け渡し箱に届いたものを1か所で見るページ（読むだけ）。
// 道は宿と同じ: チャット/タスクを見る（宿のチャットのタスク欄）と 受け渡し箱/一覧。どちらも宿の JSON の口で使える道。
// 済ませる・開く などの書きこみは、まだ宿の側で（版2で足す）。
土台.塊を登録({ 名前: 'できたもの', 版: 'v1', 道具: ['席', '画面', '口', 'しまう', '知らせ', '鍵'], 席: 'ページ', 聞く: [], 出す: [] }, function (道具) {
  var 箱 = 道具.席.ページ({ 名前: 'できたもの', 絵: '📦', 見えた: function () { if (Date.now() - 読んだ時 > 30000) 読む(); } });
  箱.classList.add('dk');
  function 要(t, c, 親, 字) { var e = document.createElement(t); if (c) e.className = c; if (字 != null) e.textContent = 字; if (親) 親.appendChild(e); return e; }
  var 帯 = 要('div', 'dk-帯', 箱);
  var 直 = 要('button', 'dk-ボ', 帯, '🔄 読み直す'), 様 = 要('span', 'dk-様子', 帯);
  var 中 = 要('div', 'dk-中', 箱);
  var 段タ = 要('section', 'dk-段', 中); 要('h3', '', 段タ, '✅ 頼んだこと（タスク）'); var 列タ = 要('div', 'dk-列', 段タ);
  var 段箱 = 要('section', 'dk-段', 中); 要('h3', '', 段箱, '📦 届いたもの（受け渡し箱）'); var 列箱 = 要('div', 'dk-列', 段箱);
  var 読んだ時 = 0, 控え = 道具.しまう.読む('控え', null);
  function 日付(t) { if (!t) return ''; var d = new Date(+t || t); if (isNaN(d)) return ''; return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + d.getHours() + ':' + ('0' + d.getMinutes()).slice(-2); }
  function 描く(c) {
    列タ.innerHTML = ''; 列箱.innerHTML = '';
    var タ = (c && c.タスク) || [];
    if (c && c.タスクのわけ) 要('div', 'dk-空', 列タ, '読めなかったよ（' + c.タスクのわけ + '）');
    var 残 = タ.filter(function (t) { return !t.済 && !t.消; }), 済 = タ.filter(function (t) { return t.済 && !t.消; }).slice(-10).reverse();
    if (!残.length && !済.length && !(c && c.タスクのわけ)) 要('div', 'dk-空', 列タ, c ? 'いま頼んでいることはないよ' : '読んでいるよ…');
    残.forEach(function (t) { var r = 要('div', 'dk-行', 列タ); r.setAttribute('data-済', '0'); 要('span', 'dk-印', r, '⬜'); 要('span', 'dk-題', r, t.題); 要('span', 'dk-時', r, 日付(t.時)); });
    if (済.length) { var d = 要('details', 'dk-済み', 列タ); 要('summary', '', d, '済んだもの（' + 済.length + '）'); 済.forEach(function (t) { var r = 要('div', 'dk-行', d); r.setAttribute('data-済', '1'); 要('span', 'dk-印', r, '✅'); 要('span', 'dk-題', r, t.題); 要('span', 'dk-時', r, 日付(t.済時 || t.時)); }); }
    var 品 = ((c && c.品) || []).filter(function (x) { return !x.棚; }).slice(0, 20);
    if (c && c.箱のわけ) 要('div', 'dk-空', 列箱, '読めなかったよ（' + c.箱のわけ + '）');
    else if (!品.length) 要('div', 'dk-空', 列箱, c ? '箱は空っぽだよ' : '読んでいるよ…');
    品.forEach(function (x) { var r = 要('div', 'dk-行', 列箱); 要('span', 'dk-印', r, /\.(png|jpe?g|gif|webp)$/i.test(x.名前 || '') ? '🖼' : /\.pdf$/i.test(x.名前 || '') ? '📕' : '📄'); 要('span', 'dk-題', r, x.名前 || '（名前なし）'); 要('span', 'dk-時', r, 日付(x.時 || x.更新 || x.置いた)); });
    if (品.length) 要('div', 'dk-控え', 列箱, '開くのは、宿の 仕事道具 → 受け渡し箱 から');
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
  直.onclick = 読む;
  描く(控え);
});
