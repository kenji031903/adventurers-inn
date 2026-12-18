// 仕事道具（版1）2026-12-18 セツナ: 宿の部屋の「🧰 仕事道具」の1行を、自分の塊に分けたもの（やることに「する」ボタンが要るようになったので。宿の部屋.js の頭の決まりのとおり）。
// 札は3つ: 📅 予定・✅ やること・📝 ボード。予定とボードは今までどおり読むだけ（部品.読みこみ）。
// ✅ やること（本館の カレンダー の やること と同じ道）:
//   - 前に読んだ分（控え）をすぐ出す。サーバーを読み直すのは、開いて5分たったときと 🔄 のときだけ（足す・済ませるのたびに読み直さない）。
//   - □ を押すと、その場で「完了」の段へ移す。裏で やることを済ませる。だめだったら元に戻して知らせる。
//   - 足すのも、その場で一覧に出す。裏で やることを足す。だめだったら消して、題は欄に戻す。
土台.塊を登録({ 名前: '仕事道具', 版: 'v2', 道具: ['席', '画面', '口', '部品', '知らせ', 'しまう'], 席: 'ページ', 聞く: [], 出す: [] }, function (道具) {
  var 部 = 道具.部品, 要 = 部.要, 道 = 道具.道, し = 道具.しまう;
  var 札々 = [['📅 予定', 道.暦の一覧, {}], ['✅ やること', null, null], ['📝 ボード', 道.ホワイトボード, { 作る: false }]];
  var 今 = null, 読んだ = {}, 読み = {};
  var 箱 = 道具.席.ページ({ 名前: '仕事道具', 絵: '🧰', 見えた: function () { if (今) 見せる(今, false); } });
  箱.classList.add('yb');
  部.様子(箱, '予定・やること・ホワイトボード');
  var 札 = 部.札たち(箱, 札々.map(function (x) { return { 名: x[0] }; }), function (n) { 見せる(n, true); });
  var 中 = 部.中(箱);
  札々.forEach(function (x) {
    var 面 = 要('div', 'yb-面', 中); 面.hidden = true;
    if (!x[1]) { 読み[x[0]] = { 面: 面, 読: やることを作る(面) }; return; }
    読み[x[0]] = { 面: 面, 読: 部.読みこみ(面, function () { return 道具.口.呼ぶ(x[1], x[2]); }, function (親, d) { if (x[0] === '📝 ボード') ボードを描く(親, d); else 部.中身を描く(親, d, { 空: 'まだ何もないよ' }); }, { 写し: { しまう: し, 名: '宿の部屋/仕事道具/' + x[0] } }) };
  });
  // 版2（12-18 ケンジ「ボードは中身で描く」）: ホワイトボードの答え {有, 文, リンク, 更新} を、元の宿のように紙に書いた字として出す
  function ボードを描く(親, d) {
    d = d || {};
    if (!d.有 || !String(d.文 || '').trim()) { 部.空(親, 'ボードはまだ白紙だよ'); return; }
    var 紙 = 要('div', 'sd-ボード', 親);
    要('div', 'sd-ボードの字', 紙).textContent = String(d.文);
    var 下 = 要('div', 'sd-ボードの下', 紙);
    if (d.更新) 要('span', 'sd-ボードの時', 下).textContent = '🕒 ' + String(d.更新);
    var リ = String(d.リンク || '');
    if (/^https:\/\/docs\.google\.com\//.test(リ)) { var a = 要('a', 'sd-ボードの道', 下); a.href = リ; a.target = '_blank'; a.rel = 'noopener'; a.textContent = '📄 ドキュメントで開く'; }
  }
  function 見せる(n, 押した) {
    今 = n; Object.keys(読み).forEach(function (k) { 読み[k].面.hidden = k !== n; });
    var 間 = n === '✅ やること' ? 300000 : 60000;
    if ((押した && n !== '✅ やること') || !読んだ[n] || Date.now() - 読んだ[n] > 間) { 読んだ[n] = Date.now(); 読み[n].読.読む(); }
  }

  // ---- ✅ やること
  function やることを作る(面) {
    var や = 面; や.classList.add('sd-や');
    var 帯 = 部.帯(や);
    var 題欄 = 要('input', 'sd-題', 帯); 題欄.type = 'text'; 題欄.placeholder = 'やることを足す（例: 申込書を出す）'; 題欄.maxLength = 200; 題欄.enterKeyHint = 'done';
    var 日欄 = 要('input', 'sd-日', 帯); 日欄.type = 'date'; 日欄.setAttribute('aria-label', '期日');
    var 足す = 部.ボタン(帯, { 字: '足す', 絵: '＋', 形: '小', 押す: function () { 足して(); } });
    題欄.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); 足して(); } });
    var 様 = 部.様子(や, '');
    var 列 = 部.一覧(や);
    var 済見 = 部.見出し(や, '☑ 完了'); var 済列 = 部.一覧(や);
    var 控え = し.読む('やること', null), 一覧 = (控え && Array.isArray(控え.や)) ? 控え.や : null;
    var 済々 = し.読む('済んだやること', []); if (!Array.isArray(済々)) 済々 = [];
    var 中々 = {}; // id → '足し中' | '済ませ中'
    var 読み中 = false, わけ = '';
    function 書いておく() { if (一覧) し.書く('やること', { や: 一覧.filter(function (t) { return !中々[t.id]; }), 時: Date.now() }); し.書く('済んだやること', 済々.slice(0, 20)); }
    function 日の字(s) { var m = /^(\d{4})-(\d\d)-(\d\d)/.exec(String(s || '')); return m ? (+m[2]) + '/' + (+m[3]) : ''; }
    function 過ぎたか(s) { var m = /^(\d{4}-\d\d-\d\d)/.exec(String(s || '')); if (!m) return false; var d = new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10); return m[1] < d; }
    function 描く() {
      列.innerHTML = ''; 済列.innerHTML = '';
      var 並 = 一覧 || [];
      var 字 = わけ ? (一覧 ? '新しい分を読めなかったよ（' + わけ + '）。前の分を出しているよ' : '読めなかったよ（' + わけ + '）。🔄 でもう一度') : 読み中 && !一覧 ? '読んでいるよ…' : !並.length ? 'やることはないよ🌸' : '';
      様.textContent = 字;
      並.forEach(function (t) {
        var r = 要('div', 'sd-行', 列); if (中々[t.id]) r.setAttribute('data-中', 中々[t.id]);
        var b = 要('button', 'sd-箱', r, '');  b.type = 'button'; b.setAttribute('aria-label', '完了にする: ' + t.題);
        b.onclick = function () { 済ませる(t); };
        要('span', 'sd-行の題', r, t.題);
        var 日 = 日の字(t.期日); if (日) { var e = 要('span', 'sd-行の日', r, 日); if (過ぎたか(t.期日)) e.setAttribute('data-過ぎ', '1'); }
      });
      済見.hidden = !済々.length;
      済々.slice(0, 20).forEach(function (t) {
        var r = 要('div', 'sd-行', 済列); r.setAttribute('data-済', '1'); if (t.中) r.setAttribute('data-中', '済ませ中');
        要('span', 'sd-箱', r, '✓');
        要('span', 'sd-行の題', r, t.題);
      });
    }
    function わけを(e) { return String(e && (e.わけ || e.message) || e || '').slice(0, 60) || '返事が空'; }
    function 読む() {
      if (読み中) return Promise.resolve(); 読み中 = true; わけ = ''; 描く();
      return 道具.口.呼ぶ(道.やることの一覧, {}, { ms: 30000 }).then(function (r) {
        if (!r || r.無 || !Array.isArray(r.やること)) throw r || {};
        var 来た = r.やること.filter(function (t) { return t && t.id && t.題; }).map(function (t) { return { id: String(t.id), 題: String(t.題).slice(0, 200), リスト: t.リスト || '', 期日: t.期日 || t.期限 || '' }; });
        var 済の鍵 = {}; 済々.forEach(function (t) { 済の鍵[t.id] = 1; });
        // まだ裏で動いている足すはそのまま残す。完了に移したものは、サーバーがまだ残していても出さない
        var 足し中 = (一覧 || []).filter(function (t) { return 中々[t.id] === '足し中'; });
        一覧 = 足し中.concat(来た.filter(function (t) { return !済の鍵[t.id]; }));
        書いておく();
      }).catch(function (e) { わけ = わけを(e); }).then(function () { 読み中 = false; 描く(); });
    }
    function 済ませる(t) {
      if (中々[t.id] === '済ませ中') return;
      var 足し待ち = t.待ち;
      中々[t.id] = '済ませ中';
      一覧 = (一覧 || []).filter(function (x) { return x !== t; });
      var 済 = { id: t.id, 題: t.題, リスト: t.リスト, 時: Date.now(), 中: true };
      済々.unshift(済); 描く();
      (足し待ち || Promise.resolve(t)).then(function () {
        return 道具.口.呼ぶ(道.やることを済ませる, { id: t.id, リスト: t.リスト }, { ms: 30000 });
      }).then(function (r) {
        if (!r || r.無 || !r.済) throw r || {};
        delete 済.中; delete 中々[t.id]; 書いておく(); 描く();
      }).catch(function (e) {
        delete 中々[t.id]; 済々 = 済々.filter(function (x) { return x !== 済; });
        一覧 = [t].concat(一覧 || []); 書いておく(); 描く();
        道具.知らせ.出す('完了にできなかったよ（' + わけを(e) + '）');
      });
    }
    function 足して() {
      var 題 = 題欄.value.trim(); if (!題) { 題欄.focus(); return; }
      var 期日 = /^\d{4}-\d\d-\d\d$/.test(日欄.value) ? 日欄.value : '';
      var t = { id: '仮' + Date.now().toString(36), 題: 題.slice(0, 200), リスト: '', 期日: 期日 };
      中々[t.id] = '足し中';
      一覧 = [t].concat(一覧 || []); 題欄.value = ''; 日欄.value = ''; 描く(); 題欄.focus();
      t.待ち = 道具.口.呼ぶ(道.やることを足す, { 題: t.題, 期日: 期日 }, { ms: 30000 }).then(function (r) {
        if (!r || r.無) throw r || {};
        var 本 = r.id || (r.やること && r.やること.id), 仮 = t.id;
        delete 中々[仮];
        if (本) { t.id = String(本); if (r.リスト || (r.やること && r.やること.リスト)) t.リスト = r.リスト || r.やること.リスト; }
        書いておく(); 描く();
        if (!本) setTimeout(function () { 読む(); }, 2500); // 返事に id がない時だけ、1回だけ読み直して本当の id をもらう
        return t;
      }).catch(function (e) {
        delete 中々[t.id]; 一覧 = (一覧 || []).filter(function (x) { return x !== t; });
        if (!題欄.value) 題欄.value = 題;
        書いておく(); 描く();
        道具.知らせ.出す('入れられなかったよ（' + わけを(e) + '）。題は欄に戻したよ');
        throw e;
      });
      t.待ち.catch(function () {});
    }
    var 帯2 = 部.帯(や); 部.ボタン(帯2, { 字: '読み直す', 絵: '🔄', 形: '小', 押す: function () { 読む(); } });
    描く();
    return { 読む: 読む };
  }

  今 = 札々[0][0];
  札.選ぶ(今);
});
