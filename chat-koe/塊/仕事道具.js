// 仕事道具（版1）2026-12-18 セツナ: 宿の部屋の「🧰 仕事道具」の1行を、自分の塊に分けたもの（やることに「する」ボタンが要るようになったので。宿の部屋.js の頭の決まりのとおり）。
// 札は3つ: 📅 予定・✅ やること・📝 ボード。予定とボードは今までどおり読むだけ（部品.読みこみ）。
// ✅ やること（本館の カレンダー の やること と同じ道）:
//   - 前に読んだ分（控え）をすぐ出す。サーバーを読み直すのは、開いて5分たったときと 🔄 のときだけ（足す・済ませるのたびに読み直さない）。
//   - □ を押すと、その場で「完了」の段へ移す。裏で やることを済ませる。だめだったら元に戻して知らせる。
//   - 足すのも、その場で一覧に出す。裏で やることを足す。だめだったら消して、題は欄に戻す。
// 版3（12-18 ケンジ「カレンダーとボードを前の宿と同じに。予定はスライドで動かしたい」「完了したものを戻したい」）:
//   📅 予定: 前に読んだ分をすぐ出し、裏で読み直す。日・3日・週・月で見る。空いた所を押すとその時刻で足す。
//            予定を長押し（パソコンはそのまま引っぱる）で動かす。下の端をつかむと長さを変える。押すと詳しく・直す・消す。
//   📝 ボード: 前の宿と同じ、書いたらそのまま Google ドキュメントへ（1.5秒で保存・書きかけは端末に残す・ほかで書いたら5秒で入る）。
//   ✅ やること: 完了の ✓ を押すと、やることへ戻す（同じ題と期日で入れ直す）。
土台.塊を登録({ 名前: '仕事道具', 版: 'v3', 道具: ['席', '画面', '口', '部品', '知らせ', 'しまう'], 席: 'ページ', 聞く: [], 出す: [] }, function (道具) {
  var 部 = 道具.部品, 要 = 部.要, 道 = 道具.道, し = 道具.しまう;
  var 札々 = ['📅 予定', '✅ やること', '📝 ボード'];
  var 今 = null, 読んだ = {}, 読み = {};
  var 箱 = 道具.席.ページ({ 名前: '仕事道具', 絵: '🧰', 見えた: function () { if (今) 見せる(今, false); } });
  箱.classList.add('yb');
  部.様子(箱, '予定・やること・ホワイトボード');
  var 札 = 部.札たち(箱, 札々.map(function (x) { return { 名: x }; }), function (n) { 見せる(n, true); });
  var 中 = 部.中(箱);
  札々.forEach(function (x) {
    var 面 = 要('div', 'yb-面', 中); 面.hidden = true;
    読み[x] = { 面: 面, 読: x === '📅 予定' ? 予定を作る(面) : x === '✅ やること' ? やることを作る(面) : ボードを作る(面) };
  });
  function 見せる(n, 押した) {
    今 = n; Object.keys(読み).forEach(function (k) { 読み[k].面.hidden = k !== n; });
    var 間 = n === '✅ やること' ? 300000 : 60000;
    if (読み[n].読.見えた) 読み[n].読.見えた();
    if (!読んだ[n] || Date.now() - 読んだ[n] > 間) { 読んだ[n] = Date.now(); 読み[n].読.読む(); }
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
        var b = 要('button', 'sd-箱', r, '✓'); b.type = 'button'; b.setAttribute('aria-label', 'やることに戻す: ' + t.題);
        b.onclick = function () { 戻す(t); };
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
      var 済 = { id: t.id, 題: t.題, リスト: t.リスト, 期日: t.期日 || '', 時: Date.now(), 中: true };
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
    // 完了から戻す: Google ToDo に「未完了へ戻す」道がまだ無いので、同じ題と期日で入れ直す（端末ではすぐ戻る）
    function 戻す(t) {
      if (t.中) return;
      済々 = 済々.filter(function (x) { return x !== t; }); 書いておく();
      入れる(t.題, t.期日 || '', true);
    }
    function 足して() {
      var 題 = 題欄.value.trim(); if (!題) { 題欄.focus(); return; }
      var 期日 = /^\d{4}-\d\d-\d\d$/.test(日欄.value) ? 日欄.value : '';
      入れる(題, 期日, false);
    }
    function 入れる(題, 期日, 戻し) {
      var t = { id: '仮' + Date.now().toString(36), 題: 題.slice(0, 200), リスト: '', 期日: 期日 };
      中々[t.id] = '足し中';
      一覧 = [t].concat(一覧 || []); if (!戻し) { 題欄.value = ''; 日欄.value = ''; } 描く(); if (!戻し) 題欄.focus();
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
        if (戻し) 済々.unshift({ id: t.id, 題: 題, リスト: '', 期日: 期日, 時: Date.now() }); else if (!題欄.value) 題欄.value = 題;
        書いておく(); 描く();
        道具.知らせ.出す(戻し ? '戻せなかったよ（' + わけを(e) + '）' : '入れられなかったよ（' + わけを(e) + '）。題は欄に戻したよ');
        throw e;
      });
      t.待ち.catch(function () {});
    }
    var 帯2 = 部.帯(や); 部.ボタン(帯2, { 字: '読み直す', 絵: '🔄', 形: '小', 押す: function () { 読む(); } });
    描く();
    return { 読む: 読む };
  }


  function わけを(e) { return String(e && (e.わけ || e.message) || e || '').slice(0, 60) || '返事が空'; }
  // ---- 📅 予定（本館の カレンダー と同じ道: 始め・月の予定・予定を入れる・予定を直す・予定を消す）
  // 形: 月の箱 { 'YYYY-MM': { 頭: 'YYYY-MM-DD'（6週の1日目）, 予定: { 暦id: { 'YYYY-MM-DD': [{題, 時, 終, 終日, 場, 並, id, 始ms}] } }, 時 } }
  function 予定を作る(面) {
    面.classList.add('sd-暦');
    var H = 44, 曜 = ['日', '月', '火', '水', '木', '金', '土'];
    var 控え = し.読む('予定の控え', null) || {};
    var 暦 = Array.isArray(控え.暦) ? 控え.暦 : [];
    var 月々 = 控え.月 && typeof 控え.月 === 'object' ? 控え.月 : {};
    var 隠す = し.読む('予定の隠す暦', []); if (!Array.isArray(隠す)) 隠す = [];
    var 型 = し.読む('予定の型', '3日'); if (['日', '3日', '週', '月'].indexOf(型) < 0) 型 = '3日';
    var 選 = 今日(), 読み中 = {}, 新しい = {}, 試した = {}, わけ = '', 仮 = {}, 仮足し = [], 紙の今 = null, 下ろした = false;

    function 二(n) { return ('0' + n).slice(-2); }
    function 日の字(d) { return d.getFullYear() + '-' + 二(d.getMonth() + 1) + '-' + 二(d.getDate()); }
    function 日に(k) { var m = /^(\d{4})-(\d\d)-(\d\d)/.exec(k); return new Date(+m[1], +m[2] - 1, +m[3]); }
    function 足す(k, n) { var d = 日に(k); d.setDate(d.getDate() + n); return 日の字(d); }
    function 今日() { return 日の字(new Date()); }
    function 分(s, 無) { var m = /^(\d{1,2}):(\d\d)$/.exec(String(s || '')); return m ? +m[1] * 60 + +m[2] : 無; }
    function 時の字(n) { n = Math.max(0, Math.min(1439, Math.round(n))); return 二(Math.floor(n / 60)) + ':' + 二(n % 60); }
    function 月ずらす(m, n) { var d = new Date(+m.slice(0, 4), +m.slice(5, 7) - 1 + n, 1); return d.getFullYear() + '-' + 二(d.getMonth() + 1); }
    function 色(c) { return /^#[0-9a-f]{3,8}$/i.test(String(c || '')) ? c : '#5b7bd5'; }
    function 書ける暦() { return 暦.filter(function (c) { return !/@group\.v\.calendar\.google\.com$/.test(c.id); }); }
    function 入れ先() { var v = し.読む('予定の入れ先', ''), 書 = 書ける暦(); if (書.some(function (c) { return c.id === v; })) return v; var 主 = 書.filter(function (c) { return c.主; })[0] || 書[0]; return 主 ? 主.id : ''; }
    function 控えを書く() {
      var 残す = {}, m0 = 今日().slice(0, 7);
      Object.keys(月々).forEach(function (m) { if (m >= 月ずらす(m0, -2) && m <= 月ずらす(m0, 3)) 残す[m] = 月々[m]; });
      月々 = 残す; し.書く('予定の控え', { 暦: 暦, 月: 月々, 時: Date.now() });
    }

    // 頭: ◀ 今日 ▶ ・ 月の字 ・ 日 3日 週 月
    var 頭 = 部.帯(面); 頭.classList.add('sd-暦の頭');
    部.ボタン(頭, { 絵: '◀', 形: '小', 題: '前へ', 押す: function () { ずらす(-1); } });
    部.ボタン(頭, { 字: '今日', 形: '小', 押す: function () { 選 = 今日(); 下ろした = false; 描く(); } });
    部.ボタン(頭, { 絵: '▶', 形: '小', 題: '次へ', 押す: function () { ずらす(1); } });
    var 月字 = 要('span', 'sd-暦の月', 頭);
    var 型帯 = 要('div', 'sd-暦の型', 頭), 型ボ = {};
    ['日', '3日', '週', '月'].forEach(function (t) {
      var b = 要('button', 'sd-暦の型ボ', 型帯, t); b.type = 'button';
      b.onclick = function () { 型 = t; し.書く('予定の型', t); 下ろした = false; 描く(); };
      型ボ[t] = b;
    });
    var 様 = 部.様子(面, '');
    var 盤 = 要('div', 'sd-暦の盤', 面); 盤.setAttribute('data-払いなし', '');
    var 丸帯 = 要('div', 'sd-暦の丸たち', 面);
    var 下 = 部.帯(面);
    部.ボタン(下, { 字: '予定を足す', 絵: '＋', 形: '小', 押す: function () { var d = new Date(), n = Math.min(23 * 60, (d.getHours() + 1) * 60); 足す紙(選 < 今日() ? 今日() : 選, 選 === 今日() ? n : 9 * 60); } });
    部.ボタン(下, { 字: '読み直す', 絵: '🔄', 形: '小', 押す: function () { 新しい = {}; 試した = {}; 読む(); } });
    要('span', 'sd-暦の手引き', 下, '空いた所を押すと足す・長押しで動かす');
    var 紙 = 要('div', 'sd-暦の紙', 面); 紙.hidden = true; 紙.setAttribute('data-払いなし', '');

    function 並ぶ日() {
      if (型 === '日') return [選];
      if (型 === '3日') return [選, 足す(選, 1), 足す(選, 2)];
      var 頭日 = 足す(選, -日に(選).getDay()), a = [];
      for (var i = 0; i < 7; i++) a.push(足す(頭日, i));
      return a;
    }
    function ずらす(n) {
      if (型 === '月') { var m = 月ずらす(選.slice(0, 7), n); 選 = m + '-01'; }
      else 選 = 足す(選, n * (型 === '日' ? 1 : 型 === '3日' ? 3 : 7));
      描く();
    }
    function 鍵(x) { return x.暦 + '|' + x.id + '|' + x.始ms; }
    function その日(k) {
      var 出 = [], m = k.slice(0, 7);
      var 箱たち = [月々[m], 月々[月ずらす(m, -1)], 月々[月ずらす(m, 1)]];
      暦.forEach(function (c) {
        if (隠す.indexOf(c.id) >= 0) return;
        箱たち.some(function (b) {
          if (!b || !b.予定 || !b.予定[c.id] || !b.頭 || k < b.頭 || k > 足す(b.頭, 41)) return false;
          (b.予定[c.id][k] || []).forEach(function (x) {
            var y = { 題: String(x.題 || ''), 時: x.時 || '', 終: x.終 || '', 終日: !!x.終日, 場: x.場 || '', 並: x.並 || 0, id: String(x.id || ''), 始ms: Number(x.始ms) || 0, 暦: c.id, 色: 色(c.色), 日: k };
            if (仮[鍵(y)]) return; // 動かし中・消し中は下で入れ直す
            出.push(y);
          });
          return true;
        });
      });
      Object.keys(仮).forEach(function (q) { var y = 仮[q]; if (!y.消す && y.日 === k) 出.push(y); });
      仮足し.forEach(function (y) { if (y.日 === k) 出.push(y); });
      出.sort(function (a, b) { return (b.終日 ? 1 : 0) - (a.終日 ? 1 : 0) || 分(a.時, 0) - 分(b.時, 0) || (a.並 - b.並); });
      return 出;
    }
    // 重なった予定は横に並べる（本館の kl帯に置く と同じ考え）
    function 並べ(並) {
      var 群 = [], 群の下 = -1, 全 = [];
      function 閉じ() { var 数 = 0; 群.forEach(function (o) { 数 = Math.max(数, o.列 + 1); }); 群.forEach(function (o) { o.数 = 数; }); 群 = []; 群の下 = -1; }
      並.filter(function (x) { return !x.終日; }).map(function (x) {
        var 上 = 分(x.時, 0), 下 = x.終 ? 分(x.終, 1440) : 上 + 60; if (下 <= 上) 下 = Math.min(1440, 上 + 30);
        return { x: x, 上: 上, 下: 下 };
      }).sort(function (a, b) { return a.上 - b.上 || b.下 - a.下; }).forEach(function (o) {
        if (群.length && o.上 >= 群の下) 閉じ();
        var 使う = []; 群.forEach(function (p) { if (p.下 > o.上) 使う[p.列] = true; });
        o.列 = 0; while (使う[o.列]) o.列++;
        群.push(o); 全.push(o); 群の下 = Math.max(群の下, o.下);
      });
      閉じ(); return 全;
    }

    var 後で描く = false;
    function 描く() {
      if (持ち) { 後で描く = true; return; }
      後で描く = false;
      Object.keys(型ボ).forEach(function (t) { 型ボ[t].setAttribute('aria-pressed', t === 型 ? 'true' : 'false'); });
      var d0 = 日に(選); 月字.textContent = d0.getFullYear() + '年' + (d0.getMonth() + 1) + '月';
      var 要る = 型 === '月' ? 欲しい月(選.slice(0, 7)) : 並ぶ日().map(function (k) { return k.slice(0, 7); });
      var 無い = 要る.filter(function (m) { return !月々[m]; });
      様.textContent = わけ ? (Object.keys(月々).length ? '新しい分を読めなかったよ（' + わけ + '）。前の分を出しているよ' : '読めなかったよ（' + わけ + '）。🔄 でもう一度') : 無い.length && 読み中[無い[0]] ? '読んでいるよ…' : '';
      var 上 = 盤.querySelector('.sd-暦の体'), 前の位置 = 上 ? 上.scrollTop : -1;
      盤.textContent = '';
      if (型 === '月') 月を描く(); else 時を描く(前の位置);
      丸を描く();
      要る.forEach(function (m) { if (!新しい[m] && !(試した[m] && Date.now() - 試した[m] < 60000)) 読む(m); });
    }
    function 欲しい月(m) { return [m]; }
    function 月を描く() {
      盤.setAttribute('data-型', '月');
      var m = 選.slice(0, 7), 一日 = m + '-01', 頭日 = 足す(一日, -日に(一日).getDay()), 今 = 今日();
      var 表 = 要('div', 'sd-暦の月表', 盤);
      曜.forEach(function (w, i) { var e = 要('div', 'sd-暦の曜', 表, w); e.setAttribute('data-曜', i); });
      for (var i = 0; i < 42; i++) {
        (function (k) {
          var c = 要('button', 'sd-暦の升', 表); c.type = 'button';
          if (k.slice(0, 7) !== m) c.setAttribute('data-よそ', '1');
          if (k === 今) c.setAttribute('data-今日', '1');
          c.setAttribute('data-曜', 日に(k).getDay());
          要('span', 'sd-暦の升の日', c, String(+k.slice(8)));
          var 並 = その日(k);
          並.slice(0, 3).forEach(function (x) { var t = 要('span', 'sd-暦の升の予定', c, x.題); t.style.setProperty('--色', x.色); });
          if (並.length > 3) 要('span', 'sd-暦の升の他', c, '+' + (並.length - 3));
          c.onclick = function () { 選 = k; 型 = '日'; し.書く('予定の型', '日'); 下ろした = false; 描く(); };
        })(足す(頭日, i));
      }
    }
    var 体 = null, 列たち = [], 日たち = [];
    function 時を描く(前の位置) {
      盤.setAttribute('data-型', 型);
      日たち = 並ぶ日(); 列たち = [];
      var 今 = 今日(), n = 日たち.length;
      盤.style.setProperty('--列', n);
      var 頭行 = 要('div', 'sd-暦の日頭', 盤);
      要('div', 'sd-暦の角', 頭行);
      日たち.forEach(function (k) {
        var d = 日に(k), b = 要('button', 'sd-暦の日の名', 頭行); b.type = 'button';
        要('span', 'sd-暦の曜字', b, 曜[d.getDay()]); 要('span', 'sd-暦の日字', b, String(d.getDate()));
        b.setAttribute('data-曜', d.getDay()); if (k === 今) b.setAttribute('data-今日', '1');
        b.onclick = function () { 選 = k; 型 = '日'; し.書く('予定の型', '日'); 描く(); };
      });
      var 終日行 = 要('div', 'sd-暦の終日', 盤), 終日あり = false;
      要('div', 'sd-暦の角', 終日行, '終日');
      日たち.forEach(function (k) {
        var 箱 = 要('div', 'sd-暦の終日の箱', 終日行);
        その日(k).filter(function (x) { return x.終日; }).forEach(function (x) { 終日あり = true; 予定の札(箱, x, null); });
      });
      終日行.hidden = !終日あり;
      体 = 要('div', 'sd-暦の体', 盤);
      var 中身 = 要('div', 'sd-暦の中身', 体); 中身.style.height = (24 * H) + 'px';
      var 目盛 = 要('div', 'sd-暦の目盛', 中身);
      for (var h = 1; h < 24; h++) { var t = 要('span', 'sd-暦の時', 目盛, h + ':00'); t.style.top = (h * H) + 'px'; }
      日たち.forEach(function (k, i) {
        var 列 = 要('div', 'sd-暦の列', 中身); 列.setAttribute('data-日', k); 列.style.setProperty('--H', H + 'px');
        if (k === 今) { 列.setAttribute('data-今日', '1'); var 線 = 要('div', 'sd-暦の今', 列); var d = new Date(); 線.style.top = ((d.getHours() * 60 + d.getMinutes()) * H / 60) + 'px'; }
        並べ(その日(k)).forEach(function (o) {
          var e = 予定の札(列, o.x, o);
          e.style.top = (o.上 * H / 60) + 'px'; e.style.height = Math.max(18, (o.下 - o.上) * H / 60 - 2) + 'px';
          e.style.left = 'calc(' + (100 * o.列 / o.数) + '% + 1px)'; e.style.width = 'calc(' + (100 / o.数) + '% - 3px)';
        });
        列.addEventListener('click', function (ev) {
          if (ev.target !== 列 || 持ち) return;
          var r = 列.getBoundingClientRect(), m = Math.floor((ev.clientY - r.top) * 60 / H / 30) * 30;
          足す紙(k, Math.max(0, Math.min(23 * 60 + 30, m)));
        });
        列たち.push(列);
      });
      // 最初は8時か今の少し前から見せる。読み直したときは前の位置のまま
      if (前の位置 >= 0 && 下ろした) 体.scrollTop = 前の位置;
      else { var 今分 = new Date().getHours() * 60; 体.scrollTop = Math.max(0, (日たち.indexOf(今) >= 0 ? Math.min(今分 - 90, 16 * 60) : 8 * 60) * H / 60); 下ろした = true; }
    }
    function 予定の札(親, x, o) {
      var e = 要('div', 'sd-暦の予定', 親);
      e.style.setProperty('--色', x.色);
      if (x.中) e.setAttribute('data-中', '1');
      if (!x.終日) 要('span', 'sd-暦の予定の時', e, x.時 + (x.終 ? '〜' + x.終 : ''));
      要('span', 'sd-暦の予定の題', e, x.題 || '（題なし）');
      if (x.場 && o) 要('span', 'sd-暦の予定の場', e, '📍 ' + x.場);
      e.setAttribute('role', 'button'); e.tabIndex = 0; e.setAttribute('aria-label', (x.終日 ? '終日' : x.時) + ' ' + x.題);
      e.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') 詳しく紙(x); });
      if (x.終日 || !o || !x.id || x.中) { e.onclick = function () { if (!x.中) 詳しく紙(x); }; return e; }
      つかめる(e, x, o);
      return e;
    }

    // ---- 動かす: 指は長押し（0.4秒）してから引っぱる。マウスはそのまま引っぱる。下の端（12px）は長さを変える
    var 持ち = null;
    function つかめる(e, x, o) {
      var 待ち = 0, 始 = null, 押した = false;
      function 始める(cx, cy, 指) {
        var r = e.getBoundingClientRect();
        持ち = { e: e, x: x, 上: o.上, 下: o.下, 新上: o.上, 新下: o.下, 日: x.日, 新日: x.日, 長さ: cy > r.bottom - 12, 掴み: (cy - r.top) * 60 / H, 指: 指 };
        e.setAttribute('data-持つ', 1); 盤.setAttribute('data-持つ', 1);
        持ち.影 = 要('div', 'sd-暦の影', null); 持ち.影.style.setProperty('--色', x.色);
        持ち.影の字 = 要('span', 'sd-暦の影の字', 持ち.影);
        if (指 && navigator.vibrate) try { navigator.vibrate(12); } catch (z) {}
        動く(cx, cy);
      }
      function 動く(cx, cy) {
        var p = 持ち; if (!p) return;
        var 中身r = 列たち[0].getBoundingClientRect(), 幅 = 中身r.width;
        var i = Math.max(0, Math.min(列たち.length - 1, Math.floor((cx - 中身r.left) / 幅)));
        var 分の所 = (cy - 中身r.top) * 60 / H;
        if (p.長さ) { p.新日 = p.日; p.新上 = p.上; p.新下 = Math.max(p.上 + 15, Math.min(1440, Math.round(分の所 / 15) * 15)); }
        else {
          var 長 = p.下 - p.上, 上 = Math.round((分の所 - p.掴み) / 15) * 15;
          上 = Math.max(0, Math.min(1440 - 長, 上)); p.新上 = 上; p.新下 = 上 + 長; p.新日 = 日たち[i];
        }
        var 列 = 列たち[日たち.indexOf(p.新日)];
        if (p.影.parentNode !== 列) 列.appendChild(p.影);
        p.影.style.top = (p.新上 * H / 60) + 'px'; p.影.style.height = Math.max(18, (p.新下 - p.新上) * H / 60 - 2) + 'px';
        p.影の字.textContent = 時の字(p.新上) + '〜' + 時の字(p.新下) + ' ' + x.題;
        // 端に近いと盤を流す
        var br = 体.getBoundingClientRect();
        if (cy < br.top + 28) 体.scrollTop -= 12; else if (cy > br.bottom - 28) 体.scrollTop += 12;
      }
      function 離す() {
        var p = 持ち; 持ち = null; if (!p) return;
        if (p.影.parentNode) p.影.parentNode.removeChild(p.影);
        e.removeAttribute('data-持つ'); 盤.removeAttribute('data-持つ');
        if (p.新日 === p.日 && p.新上 === p.上 && p.新下 === p.下) { if (後で描く) 描く(); return; }
        動かす(x, p.新日, 時の字(p.新上), p.新下 >= 1440 ? '23:59' : 時の字(p.新下));
      }
      // 指
      e.addEventListener('touchstart', function (ev) {
        if (ev.touches.length !== 1) return; var t = ev.touches[0]; 始 = { x: t.clientX, y: t.clientY }; 押した = true;
        待ち = setTimeout(function () { 待ち = 0; 押した = false; 始める(始.x, 始.y, true); }, 400);
      }, { passive: true });
      e.addEventListener('touchmove', function (ev) {
        var t = ev.touches[0];
        if (持ち && 持ち.e === e) { ev.preventDefault(); 動く(t.clientX, t.clientY); return; }
        if (待ち && 始 && Math.abs(t.clientX - 始.x) + Math.abs(t.clientY - 始.y) > 8) { clearTimeout(待ち); 待ち = 0; 押した = false; }
      }, { passive: false });
      e.addEventListener('touchend', function (ev) {
        if (待ち) { clearTimeout(待ち); 待ち = 0; }
        if (持ち && 持ち.e === e) { ev.preventDefault(); 離す(); return; }
        if (押した) { 押した = false; ev.preventDefault(); 詳しく紙(x); }
      });
      e.addEventListener('touchcancel', function () { if (待ち) clearTimeout(待ち); 待ち = 0; 押した = false; if (持ち && 持ち.e === e) { var p = 持ち; p.新日 = p.日; p.新上 = p.上; p.新下 = p.下; 離す(); } });
      e.addEventListener('contextmenu', function (ev) { ev.preventDefault(); });
      // マウス
      e.addEventListener('mousedown', function (ev) {
        if (ev.button) return; ev.preventDefault();
        var sx = ev.clientX, sy = ev.clientY, 引いた = false;
        function mv(m) { if (!引いた && Math.abs(m.clientX - sx) + Math.abs(m.clientY - sy) > 4) { 引いた = true; 始める(sx, sy, false); } if (引いた) 動く(m.clientX, m.clientY); }
        function up() { document.removeEventListener('mousemove', mv); document.removeEventListener('mouseup', up); if (引いた) 離す(); else 詳しく紙(x); }
        document.addEventListener('mousemove', mv); document.addEventListener('mouseup', up);
      });
    }

    function 動かす(x, 日, 始め, 終わり) {
      var q = 鍵(x), y = {};
      Object.keys(x).forEach(function (k) { y[k] = x[k]; });
      y.日 = 日; y.時 = 始め; y.終 = 終わり; y.中 = true;
      仮[q] = y; 描く();
      道具.口.呼ぶ(道.予定を直す, { 暦: x.暦, id: x.id, 始ms: x.始ms, 時を直す: true, 日: 日, 始め: 始め, 終わり: 終わり }, { ms: 30000 }).then(function (r) {
        if (!r || r.無 || !r.済) throw r || {};
        道具.知らせ.出す('動かしたよ: ' + x.題.slice(0, 16) + '（' + (+日.slice(5, 7)) + '/' + (+日.slice(8)) + ' ' + 始め + '）');
        return 読み直す([x.日, 日]);
      }).catch(function (e) {
        道具.知らせ.出す('動かせなかったよ（' + わけを(e) + '）。元の場所に戻したよ');
      }).then(function () { delete 仮[q]; 描く(); });
    }
    function 読み直す(日々) {
      var ms = {}; 日々.forEach(function (k) { ms[k.slice(0, 7)] = 1; });
      return Promise.all(Object.keys(ms).map(function (m) { 新しい[m] = 0; return 読む(m, true); }));
    }

    // ---- 紙: 足す・詳しく（直す・消す）
    function 紙を閉じる() { 紙.hidden = true; 紙.textContent = ''; 紙の今 = null; }
    function 欄(親, 名, 型, 値, 印) {
      var l = 要('label', 'sd-暦の欄', 親); 要('span', 'sd-暦の欄の名', l, 名);
      var i = 要('input', 'sd-暦の欄の口', l); i.type = 型; i.value = 値 || ''; if (印) i.placeholder = 印;
      if (型 === 'text') i.maxLength = 200;
      return i;
    }
    function 足す紙(日, 始分) {
      紙の今 = '足す'; 紙.textContent = ''; 紙.hidden = false;
      要('h3', 'sd-暦の紙の題', 紙, '📅 予定を足す');
      var 題 = 欄(紙, '題', 'text', '', '例: 打ち合わせ');
      var 二つ = 要('div', 'sd-暦の二つ', 紙);
      var 日欄 = 欄(二つ, '日', 'date', 日);
      var 終日 = 要('label', 'sd-暦の終日の印', 二つ); var 終日箱 = 要('input', '', 終日); 終日箱.type = 'checkbox'; 要('span', '', 終日, '終日');
      var 三つ = 要('div', 'sd-暦の二つ', 紙);
      var 始め = 欄(三つ, '始め', 'time', 時の字(始分)), 終わり = 欄(三つ, '終わり', 'time', 時の字(Math.min(1439, 始分 + 60)));
      終日箱.onchange = function () { 三つ.hidden = 終日箱.checked; };
      var 場 = 欄(紙, '場所', 'text', '', 'なくてもよい');
      var 書 = 書ける暦(), 先 = 入れ先();
      if (書.length > 1) {
        var 先帯 = 要('div', 'sd-暦の先', 紙);
        書.forEach(function (c) {
          var b = 要('button', 'sd-暦の先ボ', 先帯, c.名 || 'カレンダー'); b.type = 'button'; b.style.setProperty('--色', 色(c.色));
          b.setAttribute('aria-pressed', c.id === 先 ? 'true' : 'false');
          b.onclick = function () { 先 = c.id; し.書く('予定の入れ先', c.id); [].forEach.call(先帯.children, function (z) { z.setAttribute('aria-pressed', z === b ? 'true' : 'false'); }); };
        });
      }
      var 帯 = 部.帯(紙);
      部.ボタン(帯, { 字: 'カレンダーに入れる', 絵: '📅', 押す: function () {
        var t = 題.value.trim(); if (!t) { 題.focus(); return; }
        if (!/^\d{4}-\d\d-\d\d$/.test(日欄.value)) { 日欄.focus(); return; }
        if (!先) { 道具.知らせ.出す('入れるカレンダーがまだ読めていないよ。🔄 のあとでもう一度'); return; }
        var 始 = 終日箱.checked ? '' : 始め.value, 終 = 終日箱.checked ? '' : 終わり.value;
        if (始 && 終 && 分(終, 0) <= 分(始, 0)) 終 = 時の字(Math.min(1439, 分(始, 0) + 60));
        var c = 暦.filter(function (z) { return z.id === 先; })[0] || {};
        var y = { 題: t, 時: 始, 終: 終, 終日: !始, 場: 場.value.trim(), 並: 0, id: '', 始ms: 0, 暦: 先, 色: 色(c.色), 日: 日欄.value, 中: true };
        仮足し.push(y); 紙を閉じる(); 描く();
        道具.口.呼ぶ(道.予定を入れる, { 題: t, 日: y.日, 始め: 始, 終わり: 終, 場所: y.場, 暦: 先 }, { ms: 30000 }).then(function (r) {
          if (!r || r.無 || r.済 === false) throw r || {};
          道具.知らせ.出す('カレンダーに入れたよ: ' + t.slice(0, 20));
          return 読み直す([y.日]);
        }).catch(function (e) {
          道具.知らせ.出す('入れられなかったよ（' + わけを(e) + '）。書いたものは紙に戻したよ');
          足す紙(y.日, 分(始, 9 * 60)); 題.value = t;
          var 欄々 = 紙.querySelectorAll('input'); if (欄々[0]) 欄々[0].value = t;
        }).then(function () { 仮足し = 仮足し.filter(function (z) { return z !== y; }); 描く(); });
      } });
      部.ボタン(帯, { 字: 'とじる', 絵: '✕', 形: '小', 押す: 紙を閉じる });
      try { 題.focus(); } catch (z) {}
    }
    function 詳しく紙(x) {
      紙の今 = '詳しく'; 紙.textContent = ''; 紙.hidden = false;
      var 書けない = /@group\.v\.calendar\.google\.com$/.test(x.暦) || !x.id;
      要('h3', 'sd-暦の紙の題', 紙, '📅 予定');
      var 題 = 欄(紙, '題', 'text', x.題);
      var 二つ = 要('div', 'sd-暦の二つ', 紙);
      var 日欄 = 欄(二つ, '日', 'date', x.日);
      var 三つ = 要('div', 'sd-暦の二つ', 紙);
      var 始め = 欄(三つ, '始め', 'time', x.終日 ? '' : x.時), 終わり = 欄(三つ, '終わり', 'time', x.終日 ? '' : x.終);
      var 場 = 欄(紙, '場所', 'text', x.場, 'なし');
      要('div', 'sd-暦の薄い', 紙, 書けない ? 'このカレンダー（祝日など）は見るだけだよ' : '始めを空にすると終日になるよ。くり返しの予定は、この日の分だけ直す・消すよ');
      if (書けない) [題, 日欄, 始め, 終わり, 場].forEach(function (i) { i.readOnly = true; });
      var 帯 = 部.帯(紙);
      if (!書けない) {
        部.ボタン(帯, { 字: '保存', 絵: '💾', 押す: function () {
          var d = { 暦: x.暦, id: x.id, 始ms: x.始ms }, 変 = false;
          var t = 題.value.trim(); if (!t) { 題.focus(); return; }
          if (t !== x.題) { d.題 = t; 変 = true; }
          if (場.value.trim() !== x.場) { d.場所 = 場.value.trim(); 変 = true; }
          if (日欄.value !== x.日 || 始め.value !== (x.終日 ? '' : x.時) || 終わり.value !== (x.終日 ? '' : x.終)) {
            if (!/^\d{4}-\d\d-\d\d$/.test(日欄.value)) { 日欄.focus(); return; }
            d.時を直す = true; d.日 = 日欄.value; d.始め = 始め.value; d.終わり = 始め.value ? 終わり.value : ''; 変 = true;
          }
          if (!変) { 紙を閉じる(); return; }
          var q = 鍵(x), y = {}; Object.keys(x).forEach(function (k) { y[k] = x[k]; });
          if (d.題) y.題 = d.題; if ('場所' in d) y.場 = d.場所;
          if (d.時を直す) { y.日 = d.日; y.時 = d.始め; y.終 = d.終わり; y.終日 = !d.始め; }
          y.中 = true; 仮[q] = y; 紙を閉じる(); 描く();
          道具.口.呼ぶ(道.予定を直す, d, { ms: 30000 }).then(function (r) {
            if (!r || r.無 || !r.済) throw r || {};
            道具.知らせ.出す('直したよ: ' + y.題.slice(0, 20));
            return 読み直す([x.日, y.日]);
          }).catch(function (e) { 道具.知らせ.出す('直せなかったよ（' + わけを(e) + '）'); }).then(function () { delete 仮[q]; 描く(); });
        } });
        var 消 = 部.ボタン(帯, { 字: '消す', 絵: '🗑', 形: '小', 押す: function () {
          if (消.getAttribute('data-確かめ') !== '1') { 消.setAttribute('data-確かめ', '1'); 消.querySelector('.部-ボの字').textContent = 'もう一度押すと消す'; return; }
          var q = 鍵(x), y = {}; Object.keys(x).forEach(function (k) { y[k] = x[k]; }); y.消す = true;
          仮[q] = y; 紙を閉じる(); 描く();
          道具.口.呼ぶ(道.予定を消す, { 暦: x.暦, id: x.id, 始ms: x.始ms }, { ms: 30000 }).then(function (r) {
            if (!r || r.無 || !r.済) throw r || {};
            道具.知らせ.出す('消したよ: ' + x.題.slice(0, 20));
            return 読み直す([x.日]);
          }).catch(function (e) { 道具.知らせ.出す('消せなかったよ（' + わけを(e) + '）'); }).then(function () { delete 仮[q]; 描く(); });
        } });
      }
      部.ボタン(帯, { 字: 'とじる', 絵: '✕', 形: '小', 押す: 紙を閉じる });
    }

    function 丸を描く() {
      丸帯.textContent = '';
      丸帯.hidden = 暦.length < 2;
      暦.forEach(function (c) {
        var b = 要('button', 'sd-暦の丸', 丸帯, c.名 || 'カレンダー'); b.type = 'button'; b.style.setProperty('--色', 色(c.色));
        b.setAttribute('aria-pressed', 隠す.indexOf(c.id) < 0 ? 'true' : 'false');
        b.onclick = function () { var i = 隠す.indexOf(c.id); if (i >= 0) 隠す.splice(i, 1); else 隠す.push(c.id); し.書く('予定の隠す暦', 隠す); 描く(); };
      });
    }

    // ---- 読む: 控えはもう出ている。開いた月を裏で読む（1回目は 始め で暦の一覧と一緒に。同じ月は5分は読み直さない）
    function 読む(m, 強く) {
      m = m || 選.slice(0, 7);
      if (読み中[m]) return 読み中[m];
      if (!強く && 新しい[m] && Date.now() - 新しい[m] < 300000) return Promise.resolve();
      試した[m] = Date.now();
      var 初め = !暦.length;
      var p = (初め ? 道具.口.呼ぶ(道.暦の始め, { 月: m, 隠す: [] }, { ms: 30000 }).then(function (r) {
        if (!r || r.無 || r.済 === false) throw r || {};
        暦 = (r.暦 || []).map(function (c) { return { id: String(c && c.id || ''), 名: String(c && c.名 || ''), 色: String(c && c.色 || ''), 主: !!(c && c.主) }; }).filter(function (c) { return c.id; });
        return r.月の予定;
      }) : 道具.口.呼ぶ(道.月の予定, { 月: m, 暦: 暦.map(function (c) { return c.id; }) }, { ms: 30000 })).then(function (r) {
        if (!r || r.無 || r.済 === false) throw r || {};
        var b = { 頭: String(r.頭 || ''), 予定: {}, 時: Date.now() };
        if (!/^\d{4}-\d\d-\d\d$/.test(b.頭)) { var 一日 = m + '-01'; b.頭 = 足す(一日, -日に(一日).getDay()); }
        暦.forEach(function (c) { b.予定[c.id] = r.予定 && r.予定[c.id] || {}; });
        月々[m] = b; 新しい[m] = Date.now(); わけ = ''; 控えを書く();
      }).catch(function (e) { わけ = わけを(e); }).then(function () { delete 読み中[m]; 描く(); });
      読み中[m] = p;
      return p;
    }
    // 窓が見えている間、1分ごとに「今」の線を動かす
    setInterval(function () { if (!面.hidden && 型 !== '月' && !持ち && 紙.hidden) { var 線 = 盤.querySelector('.sd-暦の今'); if (線) { var d = new Date(); 線.style.top = ((d.getHours() * 60 + d.getMinutes()) * H / 60) + 'px'; } } }, 60000);
    描く();
    return { 読む: function () { 読む(); } };
  }

  // ---- 📝 ボード（本館の ホワイトボード と同じ: 書いたら1.5秒で Google ドキュメントへ。書きかけは端末に残す。ほかで書いたら5秒で入る）
  function ボードを作る(面) {
    面.classList.add('sd-板');
    var 様 = 部.様子(面, '');
    var 紙 = 要('textarea', 'sd-ボード sd-ボードの紙', 面);
    紙.placeholder = 'ここに書くと、そのままボードに残るよ（パソコンのボイスメモと同じドキュメント）';
    紙.setAttribute('aria-label', 'ボード');
    var 下 = 部.帯(面); 下.classList.add('sd-ボードの下');
    var 時字 = 要('span', 'sd-ボードの時', 下);
    var リ = 要('a', 'sd-ボードの道', 下, '📄 ドキュメントで開く'); リ.target = '_blank'; リ.rel = 'noopener'; リ.hidden = true;
    部.ボタン(下, { 字: '読み直す', 絵: '🔄', 形: '小', 押す: function () { 読む(true); } });
    var 向こう帯 = 要('div', 'sd-ボードの向こう', 面); 向こう帯.hidden = true;
    var 今 = { 有: false, 文: '', 印: '', 更新: '' }, 動き = false, 予約 = 0, 打った = 0, わけ = '', 見張り中 = false, 見た = 0;
    var 控 = し.読む('ボードの控え', null), 書きかけ = し.読む('ボードの書きかけ', null);
    if (控 && typeof 控.文 === 'string') { 今.文 = 控.文; 今.印 = String(控.印 || ''); 今.更新 = String(控.更新 || ''); 今.有 = true; if (/^https:\/\/docs\.google\.com\//.test(控.リンク || '')) { リ.href = 控.リンク; リ.hidden = false; } }
    紙.value = typeof 書きかけ === 'string' ? 書きかけ : 今.文;
    function 書きかけか() { return 紙.value !== 今.文; }
    function 見せる() {
      時字.textContent = 今.更新 ? '🕒 ' + 今.更新 : '';
      様.textContent = わけ ? わけ : 動き ? '保存しているよ…' : 書きかけか() ? '書きかけ（すぐ保存するよ）' : !今.有 ? '読んでいるよ…' : '';
    }
    function しまう() { し.書く('ボードの控え', { 文: 今.文, 印: 今.印, 更新: 今.更新, リンク: リ.hidden ? '' : リ.href }); し.書く('ボードの書きかけ', 書きかけか() ? 紙.value : null); }
    function 読む(強く) {
      return 道具.口.呼ぶ(道.ホワイトボード, { 作る: false }, { ms: 30000 }).then(function (r) {
        if (!r || r.無 || r.わけ) throw r || {};
        if (!r.有) { わけ = 'ボードのドキュメントがまだ無いよ'; return; }
        var 文 = String(r.文 || '').replace(/\n+$/, '');
        var 打ち中 = Date.now() - 打った < 3000 || 動き;
        if (/^https:\/\/docs\.google\.com\//.test(String(r.リンク || ''))) { リ.href = r.リンク; リ.hidden = false; }
        var 前の文 = 今.文;
        今.有 = true; 今.印 = String(r.更新の印 || ''); 今.更新 = String(r.更新 || ''); わけ = '';
        if (紙.value === 前の文 && !打ち中) { 今.文 = 文; 紙.value = 文; }
        else if (紙.value !== 前の文 && 文 !== 前の文 && 文 !== 紙.value) { 今.文 = 文; 向こうを見せる(文); 予約する(1500); }
        else { 今.文 = 文; if (紙.value !== 文) 予約する(1500); }
        しまう();
      }).catch(function (e) { わけ = 今.有 ? '新しい分を読めなかったよ（' + わけを(e) + '）。前の分を出しているよ' : '読めなかったよ（' + わけを(e) + '）'; }).then(見せる);
    }
    function 向こうを見せる(文) {
      向こう帯.hidden = false; 向こう帯.textContent = '';
      要('div', 'sd-ボードの向こうの頭', 向こう帯, 'ほかで書かれた字があったよ。紙はこっちの字のままにして、向こうの字はここに置いておくね');
      要('div', 'sd-ボードの向こうの字', 向こう帯, 文);
      部.ボタン(向こう帯, { 字: 'わかった', 形: '小', 押す: function () { 向こう帯.hidden = true; } });
    }
    function 予約する(ms) { clearTimeout(予約); 予約 = setTimeout(書く, ms); }
    function 書く(上書き) {
      if (動き || !今.有) return;
      if (!書きかけか()) { しまう(); 見せる(); return; }
      var 文 = 紙.value; 動き = true; 見せる();
      道具.口.呼ぶ(道.ボードを書く, { 文: 文, 前の更新の印: 今.印, 上書き: !!上書き }, { ms: 30000 }).then(function (r) {
        if (!r || r.無 || r.わけ) throw r || {};
        if (r.ぶつかり) { 向こうを見せる(String(r.文 || '').replace(/\n+$/, '')); 今.印 = String(r.更新の印 || 今.印); 動き = false; 書く(true); return; }
        今.文 = 文; 今.印 = String(r.更新の印 || ''); 今.更新 = String(r.更新 || 今.更新); わけ = ''; 見た = Date.now();
        動き = false; しまう();
        if (書きかけか()) 予約する(1500);
      }).catch(function (e) {
        動き = false; わけ = '保存できなかったよ（' + わけを(e) + '）。書きかけは端末に残してあるよ。少ししたら、もう一度ためすね';
        しまう(); 予約する(15000);
      }).then(見せる);
    }
    紙.addEventListener('input', function () { 打った = Date.now(); し.書く('ボードの書きかけ', 紙.value); 見せる(); 予約する(1500); });
    // 見張り: 見えていて3秒打っていないとき、5秒ごとに印だけ見る。変わっていたら読む
    setInterval(function () {
      if (面.hidden || 見張り中 || 動き || !今.有 || 書きかけか() || Date.now() - 打った < 3000 || Date.now() - 見た < 5000) return;
      if (typeof document !== 'undefined' && document.hidden) return;
      if (!面.offsetParent && 面.getClientRects && !面.getClientRects().length) return;
      見た = Date.now(); 見張り中 = true;
      道具.口.呼ぶ(道.ボードの印, {}, { ms: 15000 }).then(function (r) {
        if (r && !r.無 && r.有 && String(r.更新の印 || '') !== 今.印) return 読む();
      }).catch(function () {}).then(function () { 見張り中 = false; });
    }, 1000);
    見せる();
    return { 読む: function () { 読む(); }, 見えた: function () { if (書きかけか() && !動き) 予約する(300); } };
  }

  今 = 札々[0];
  札.選ぶ(今);
});
