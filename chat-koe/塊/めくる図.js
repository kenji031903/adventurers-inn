// めくる図 版1（12-27 けんじ「宿にも入れて」）: 門から渡された 図の頁（HTML 1枚）を、窓いっぱいに出す。押すと紙がめくれて 中身が読める
//  ・ここが知っているのは「渡された頁を出す」ことだけ。頁の中身も題も この置き場には無く、門の棚（口.めくる図 → /_mekuru）が 本人にだけ渡す
//  ・速さ: この端末にしまった写しを すぐ出す → 裏で版を聞き、変わっていたら入れかえる（読んでいる途中なら、次に開いた時）。新しく届いた図は 門が受け渡し箱から取りこむ
//  ・頁は 宿から切り離した枠（sandbox、同じ家の印なし）で動く。宿の鍵・覚え・画面には触れない。話すのは postMessage で「今どこ」と「そこへ」だけ
//  ・左右の払いは 枠の中だけで効く（宿の払いは iframe の上では始まらない）。スマホの戻る・題の帯の ‹ は、場所 を通して 頁の中を1つずつ戻り、初めの図まで来たら 窓を閉じる
土台.塊を登録({ 名前: 'めくる図', 版: 'v1', 道具: ['席', '画面', '部品', '口', 'しまう'], 席: 'ページ', 聞く: [], 出す: [] }, function (道具) {
  var 部 = 道具.部品, 口 = 道具.口, し = 道具.しまう, 枠 = null, 今 = null, 所 = '', 図々 = [], 札 = null, 聞き中 = false, 聞いた時 = 0;
  var 箱 = 道具.席.ページ({ 名前: 'めくる図', 絵: '📐', 見えた: 見えた, 場所: {
    今: function () { return 所; }, へ: function (k) { 送る({ 頁: 'へ', 所: String(k || '').replace(/^#/, '') || '0' }); 所 = String(k || ''); },
    親: function (k) { return !k ? null : /-/.test(k) ? k.replace(/-\d+$/, '').replace(/^#0$/, '') : ''; } } });
  function 送る(x) { if (枠) try { 枠.contentWindow.postMessage(x, '*'); } catch (e) { } }
  window.addEventListener('message', function (e) {
    if (!枠 || e.source !== 枠.contentWindow || !e.data || e.data.頁 !== '所') return; var k = String(e.data.所 || ''); if (/^\d{1,3}(-\d{1,3}){0,4}$/.test(k)) 所 = k === '0' ? '' : '#' + k; // # = 重ねた紙。前の所へ自分で戻った時に 宿の歩みも戻った数え方になる
  });

  function 出す(p) { // p = { 名, 題, 版, 中 }
    if (今 && 今.名 === p.名 && 今.版 === p.版) return; 言う(''); 今 = p; 所 = ''; if (枠) 枠.remove();
    枠 = document.createElement('iframe'); 枠.className = '品-よその窓 mk-枠'; 枠.name = 'mekuru'; 枠.title = p.題; 枠.setAttribute('sandbox', 'allow-scripts'); 枠.setAttribute('referrerpolicy', 'no-referrer'); 枠.srcdoc = p.中; 箱.appendChild(枠); 札を描く();
  }
  function 札を描く() { if (札) { 札.帯.remove(); 札 = null; } if (図々.length < 2) return; var 初 = true; 札 = 部.札たち(箱, 図々.map(function (x) { return { 名: x.名, 字: x.題 }; }), function (名) { if (!初) 開く(名); }); 箱.insertBefore(札.帯, 箱.firstChild); if (今) 札.選ぶ(今.名); 初 = false; }
  var 紙 = null; function 言う(字) { if (紙) { 紙.remove(); 紙 = null; } if (字) { 紙 = 部.空(箱, 字); } }

  function 写し(名) { return Promise.resolve(し.奥を読む('図/' + 名)).catch(function () { return null; }); }
  // 1枚を出す: 端末の写し → 無いか古ければ 門から
  function 開く(名, 静か) {
    し.書く('前に見た', 名); var x = 図々.filter(function (y) { return y.名 === 名; })[0];
    return 写し(名).then(function (c) {
      if (c && c.中 && !静か) 出す(c); if (c && c.中 && x && x.版 === c.版) { if (静か && !途中か()) 出す(c); return; }
      return 口.めくる図({ 読む: 名, 版: c && c.中 ? c.版 : '' }).then(function (r) { if (r.中) { し.奥へ('図/' + 名, r); if (!静か || !途中か()) 出す(r); } });
    });
  }
  function 途中か() { return !!枠 && 所 !== ''; } // 読んでいる途中の紙は 取りかえない
  function 選ぶ名() { var 前 = し.読む('前に見た', ''); return 図々.some(function (x) { return x.名 === 前; }) ? 前 : 図々[0] && 図々[0].名; }
  function 受ける(r) { if (!r || !Array.isArray(r.図)) return Promise.resolve(); var 変 = JSON.stringify(r.図) !== JSON.stringify(図々); 図々 = r.図; if (変) { し.書く('一覧', 図々); 札を描く(); } var 名 = 今 && 図々.some(function (x) { return x.名 === 今.名; }) ? 今.名 : 選ぶ名(); return 名 ? 開く(名, !!枠) : Promise.resolve(); }
  function 見えた() {
    if (!枠) { 図々 = し.読む('一覧', []) || []; if (!Array.isArray(図々)) 図々 = []; if (図々.length) { 札を描く(); 写し(選ぶ名()).then(function (c) { if (c && c.中 && !枠) 出す(c); }); } else 言う('読みこみ中…'); }
    if (聞き中 || Date.now() - 聞いた時 < 60e3) return; 聞き中 = true;
    口.めくる図({ 一覧: true }).then(受ける).then(function () { return 口.めくる図({ 箱: true }); }).then(受ける).then(function () { 聞いた時 = Date.now(); if (!枠) 言う('まだ図が届いていないよ'); }).catch(function () { if (!枠) 言う('図を読めなかったよ。少しおいて、もう一度開いてね'); }).then(function () { 聞き中 = false; });
  }
});
