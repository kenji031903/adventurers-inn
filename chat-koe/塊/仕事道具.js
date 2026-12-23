// 仕事道具 版16（12-22 ケンジの写真「（見本）ケンジ・（見本）宿の予定 の2個で0件」）: 本当のわけ = この端末の予定の控えに、見本で動いていた時のカレンダーの一覧（id 見本・見本2）が残り、
//   本物の宿にそのカレンダーの予定を聞いていた（一覧はもう手元にあるので 暦の始め を呼ばなかった）。控えを本物と見本で分け、見本の id は本物では捨てる。
//   0件で届いた時の読み直しは カレンダーの一覧から取り直す。控えの一覧は1日たったら取り直す
// 仕事道具 版15（12-22 ケンジ「小窓のカレンダーに時間が出ない・予定が出ない（見本のままでつながってない？）」）: 続けて流す の時の左の時刻を出す（CSS）。
//   予定が0件・カレンダーが0個で届いたら、門の写しを通さずに1回読み直す（前は 前に予定があった月だけ）。0件のままなら わけ（カレンダーの数・隠している数）を出す。
//   見本の時は、見本だと必ず出す（小窓では上の 🧪 の帯が見えない）。⏰ の窓に 📡 読みの様子。🔄 はいつも門の写しを通さない
// 版12（12-22 ケンジ「小窓でカレンダーの中身が消えた」）: 空の返事で手元の予定を消さない・門の写しを通さず1回読み直す・全部のカレンダーを隠していたら知らせる
// 版8（12-19）: カレンダーは盤の中で縦に巻かない（見る時間で高さが決まる）。自然の着せ替えに下地
// 版18（12-23）: ボードの 🎤 は宿じゅう同じ形（部品.マイク）に
// 版7（12-19）: ボードの紙に data-マイクあり（どこでもマイクの 🎤 を重ねない）
// 版6（12-19 ケンジ）: 札（タブ）をやめて カレンダー＋下にやること の1枚に・📝 で ボード・日の立体は上下にずっと続く・🎨 着せ替え スレート
// 版5（12-19 ケンジ）: 📝 ボードに 🎤（話しているそばから灰色の字）・便箋の線を字の行に合わせた（px でそろえる）
// 仕事道具 版4（12-19 ケンジ「カレンダーの使い勝手、このまま仕上げよう」）: 📅 予定を作り直した（頭を1列・左右に払う・見出しで年月日・見る時間・続けて流す・日は立体・終日は日の頭に・複数日・繰り返し・始めと終わりが一緒に動く）。上の説明の行はなくした（帯を細く）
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
土台.塊を登録({ 名前: '仕事道具', 版: 'v18', 道具: ['席', '画面', '口', '部品', '知らせ', 'しまう', '入力', 'マイク', '小窓', '鍵'], 席: 'ページ', 聞く: [], 出す: [] }, function (道具) {
  var 部 = 道具.部品, 要 = 部.要, 道 = 道具.道, し = 道具.しまう;
  // 版6（12-19 ケンジ「タスクは下に表示してくれたんだね。使い易いからそのまま。タブも消してカレンダーに統合」「ホワイトボードは出ないまま」）:
  //   札（タブ）はやめて、1枚に カレンダー → その下に やること。📝 ボードは カレンダーの頭の 📝 から開く（ボードの下の帯の 📅 で戻る）
  var 札々 = ['📅 予定', '✅ やること', '📝 ボード'];
  var 今 = null, 読んだ = {}, 読み = {}, ボードを見る = false;
  var 箱 = 道具.席.ページ({ 名前: '仕事道具', 絵: '🧰', 見えた: function () { 面を見せる(ボードを見る); } });
  箱.classList.add('yb');
  箱.setAttribute('data-着せ', し.読む('予定の着せ替え', '自然') === 'スレート' ? 'スレート' : '自然');
  var 中 = 部.中(箱);
  札々.forEach(function (x) {
    var 面 = 要('div', 'yb-面', 中); 面.hidden = true; 面.setAttribute('data-面', x.split(' ')[1]);
    読み[x] = { 面: 面, 読: x === '📅 予定' ? 予定を作る(面) : x === '✅ やること' ? やることを作る(面) : ボードを作る(面) };
  });
  function 読ませる(n) { var 間 = n === '✅ やること' ? 300000 : 60000; if (読み[n].読.見えた) 読み[n].読.見えた(); if (!読んだ[n] || Date.now() - 読んだ[n] > 間) { 読んだ[n] = Date.now(); 読み[n].読.読む(); } }
  function 面を見せる(ボード) {
    ボードを見る = !!ボード; 今 = ボードを見る ? '📝 ボード' : '📅 予定';
    中.classList.toggle('sd-一枚', !ボードを見る); // 版14（12-22 ケンジ「スクロールバーが2つ。外側は当たりが狭い」）: 予定の時はページを巻かず、カレンダーが残りの高さにぴったり入る
    読み['📅 予定'].面.hidden = ボードを見る; 読み['✅ やること'].面.hidden = ボードを見る; 読み['📝 ボード'].面.hidden = !ボードを見る;
    if (ボードを見る) 読ませる('📝 ボード'); else { 読ませる('📅 予定'); 読ませる('✅ やること'); }
  }
  // 版14（12-22 ケンジ「ボイスメモは分離させようかな。別でマスコットメニューに出して」）: ボード（パソコンのボイスメモと同じドキュメント）を
  //   メニューの1つの品としても出す。押すと仕事道具をボードの面で開く（カレンダーの頭の 📝 からも今までどおり）。書いた分はそのまま
  道具.席.メニュー({ 名前: 'ボード', 見出し: 'ボイスメモのボード', 絵: '📝', 押す: function () { ボードを見る = true; 道具.画面.ページを見せる('仕事道具'); 面を見せる(true); } });
  function 着せ替える(名) { 箱.setAttribute('data-着せ', 名); し.書く('予定の着せ替え', 名); }

  // ---- ✅ やること
  function やることを作る(面) {
    var や = 面; や.classList.add('sd-や');
    // 版14: やることは カレンダーの下の帯。押すと開く（開いている間は やることの中だけ巻く）。開くかは この端末に覚える
    var やの頭 = 要('button', 'sd-やの頭', や); やの頭.type = 'button';
    function やの頭を描く(n) { var 開 = 面.hasAttribute('data-開く'); やの頭.textContent = '✅ やること' + (n != null ? ' ' + n + '件' : '') + (開 ? '　▼ たたむ' : '　▲ 開く'); やの頭.setAttribute('aria-expanded', 開 ? 'true' : 'false'); }
    面.toggleAttribute('data-開く', し.読む('やることを開く', false) === true); やの頭を描く(null);
    やの頭.onclick = function () { 面.toggleAttribute('data-開く'); し.書く('やることを開く', 面.hasAttribute('data-開く')); やの頭を描く(一覧 ? 一覧.length : null); };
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
      やの頭を描く(一覧 ? 並.length : null);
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
  // ---- 📅 予定（版4 12-19 ケンジ「カレンダーの使い勝手、このまま仕上げよう」）
  //   頭は1列: 「2026年12月 ▾」（押すと 年・月・日を選ぶ小さな暦と、見る時間・続けて流す・日の見せ方・見るカレンダー）・今日・日/3日/週/月・＋。
  //   前後は盤を左右に払う（▶ はなくした）。終日の予定は日の頭の中に小さく入れて、帯を1つ減らした。
  //   時間割は1つの巻き物（上の日の頭と左の時刻は貼りついたまま）。「続けて流す」にすると、週の先へ横にずっと流せる。
  //   日 は 立体（奥へ続く日の札）か 時間割。予定の紙: 始めを動かすと終わりもいっしょに動く（長さはそのまま。はじめは1時間）。
  //   複数日（同じ予定を選んだ日にも入れる）・繰り返し（毎日・毎週の曜日・毎月・毎年・〇おき・期限か回数。宿のサーバーの 予定を繰り返す で入れる）。
  function 予定を作る(面) {
    面.classList.add('sd-暦');
    var 曜 = ['日', '月', '火', '水', '木', '金', '土'];
    // 版10（12-21 ケンジ「カレンダーは週の始まりを選べるようにして。今は月にしたい」）: 週の頭（0=日曜・1=月曜）。はじめは月曜
    var 週頭 = し.読む('予定の週の頭', 1) === 0 ? 0 : 1;
    function 曜順() { return 週頭 ? [1, 2, 3, 4, 5, 6, 0] : [0, 1, 2, 3, 4, 5, 6]; }
    function 週の頭(k) { return 足す(k, -((日に(k).getDay() - 週頭 + 7) % 7)); }
    var 見本で = false; try { 見本で = !!(道具.鍵.見本か && 道具.鍵.見本か()); } catch (e) { }
    var 控えの鍵 = 見本で ? '予定の控え/見本' : '予定の控え'; // 版16: 見本と本物の控えを混ぜない
    var 控え = し.読む(控えの鍵, null) || {};
    function 見本のid(id) { return /^見本\d*$/.test(String(id || '')); }
    if (!見本で && Array.isArray(控え.暦) && 控え.暦.some(function (c) { return c && 見本のid(c.id); })) 控え = {}; // 前に見本で動いた時の控え（見本のカレンダー）は本物では使わない
    if (!見本で && 控え.時 && Date.now() - 控え.時 > 864e5) 控え.暦 = []; // 1日たった一覧は取り直す（カレンダーが増えた・減った）
    // 版14（12-22 ケンジ「アメリカの祝日は消して。日本の祝日はグーグルカレンダーから登録されてる」）: アメリカの祝日の暦は宿では読まない・出さない（端末の控えからも外す）
    var 出さない暦 = /^en\.usa#holiday@group\.v\.calendar\.google\.com$/;
    var 暦 = (Array.isArray(控え.暦) ? 控え.暦 : []).filter(function (c) { return c && !出さない暦.test(String(c.id || '')); });
    var 月々 = 控え.月 && typeof 控え.月 === 'object' ? 控え.月 : {};
    Object.keys(月々).forEach(function (m) { var y = 月々[m] && 月々[m].予定; if (y) Object.keys(y).forEach(function (id) { if (出さない暦.test(id)) delete y[id]; }); });
    var 隠す = し.読む('予定の隠す暦', []); if (!Array.isArray(隠す)) 隠す = [];
    var 型 = し.読む('予定の型', '3日'); if (['日', '3日', '週', '月'].indexOf(型) < 0) 型 = '3日';
    var 見る時 = し.読む('予定の見る時', { 始: 0, 終: 24 }); if (!見る時 || !(見る時.始 >= 0 && 見る時.終 <= 24 && 見る時.終 > 見る時.始)) 見る時 = { 始: 0, 終: 24 };
    var 続く = し.読む('予定の続けて流す', false) === true;
    var 日の形 = し.読む('予定の日の形', '立体') === '時間割' ? '時間割' : '立体';
    var 読みの様子 = {}, 空の読み直し = {};
    var 選 = 今日(), 読み中 = {}, 新しい = {}, 試した = {}, わけ = '', 仮 = {}, 仮足し = [], 下ろした = false, H = 44;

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
      月々 = 残す; し.書く(控えの鍵, { 暦: 暦, 月: 月々, 時: Date.now() });
    }

    // ---- 頭（1列）
    var 頭 = 要('div', 'sd-暦の頭', 面);
    // 版14（12-22 ケンジ「2026年12月の左右に ➤ みたいな前・次へ行くボタンが欲しい」）: 月は1か月、日・3日・週はその幅ずつ動く
    var 前ボ = 要('button', 'sd-暦の矢', 頭, '‹'); 前ボ.type = 'button'; 前ボ.setAttribute('aria-label', '前へ'); 前ボ.onclick = function () { ずらす(-1); };
    var 見出し = 要('button', 'sd-暦の見出し', 頭); 見出し.type = 'button'; 見出し.setAttribute('aria-haspopup', 'dialog');
    var 次ボ = 要('button', 'sd-暦の矢', 頭, '›'); 次ボ.type = 'button'; 次ボ.setAttribute('aria-label', '次へ'); 次ボ.onclick = function () { ずらす(1); };
    var 今日ボ = 要('button', 'sd-暦の今日', 頭, '今日'); 今日ボ.type = 'button';
    // 版13（12-22 ケンジ「日の表示で 今日 を押しても今日に飛ばないことがある（2回目以降）」）: 日の立体は 前に見ていた所（錨）へ戻していたので、今日 では錨を捨てる
    今日ボ.onclick = function () { 選 = 今日(); 立.錨 = null; 立.選 = ''; 下ろした = false; 描く(0); };
    var 型帯 = 要('div', 'sd-暦の型', 頭), 型ボ = {};
    ['日', '3日', '週', '月'].forEach(function (t) {
      var b = 要('button', 'sd-暦の型ボ', 型帯, t); b.type = 'button';
      b.onclick = function () { 型 = t; し.書く('予定の型', t); 下ろした = false; 描く(0); };
      型ボ[t] = b;
    });
    var ボのボ = 要('button', 'sd-暦のボ', 頭, '📝'); ボのボ.type = 'button'; ボのボ.setAttribute('aria-label', 'ホワイトボードを開く'); ボのボ.title = 'ホワイトボード';
    ボのボ.onclick = function () { 面を見せる(true); };
    var 足すボ = 要('button', 'sd-暦の足す', 頭, '＋'); 足すボ.type = 'button'; 足すボ.setAttribute('aria-label', '予定を足す');
    足すボ.onclick = function () { var d = new Date(), n = Math.min(23 * 60, (d.getHours() + 1) * 60); 予定の紙(null, 選 < 今日() ? 今日() : 選, 選 === 今日() ? n : Math.max(9, 見る時.始) * 60); };
    var 様 = 要('div', 'sd-暦の様', 面); 様.hidden = true;
    var 盤 = 要('div', 'sd-暦の盤', 面); 盤.setAttribute('data-払いなし', '');
    // 版17（12-22 ケンジ「カレンダーの表示・非表示もここで。やることの上」）: 見るカレンダーの1列。「年月 ▾」の中の丸と同じ決まり（予定の隠す暦）を使う
    var 切り = 要('div', 'sd-暦の切り', 面); 切り.hidden = true; 切り.setAttribute('data-払いなし', '');
    function 隠すを切りかえる(id) { var i = 隠す.indexOf(id); if (i >= 0) 隠す.splice(i, 1); else 隠す.push(id); し.書く('予定の隠す暦', 隠す); 描く(0); }
    function 切りを描く() {
      切り.hidden = 暦.length < 2; if (切り.hidden) return;
      var 巻き = 切り.scrollLeft; 切り.textContent = '';
      暦.forEach(function (c) {
        var b = 要('button', 'sd-暦の切りの札', 切り); b.type = 'button'; b.style.setProperty('--色', 色(c.色));
        要('span', 'sd-暦の切りの丸', b); 要('span', 'sd-暦の切りの名', b, c.名 || 'カレンダー');
        b.setAttribute('aria-pressed', 隠す.indexOf(c.id) < 0 ? 'true' : 'false'); b.title = (隠す.indexOf(c.id) < 0 ? '出している: ' : '隠している: ') + (c.名 || '');
        b.onclick = function () { 隠すを切りかえる(c.id); };
      });
      切り.scrollLeft = 巻き;
    }
    var 選び = 要('div', 'sd-暦の選び', 面); 選び.hidden = true; 選び.setAttribute('data-払いなし', '');
    var 紙 = 要('div', 'sd-暦の紙', 面); 紙.hidden = true; 紙.setAttribute('data-払いなし', '');
    見出し.onclick = function () { if (選び.hidden) 選びを開く(); else 選び.hidden = true; };

    function 並ぶ日() {
      if (型 === '日') return [選];
      if (型 === '3日') return [選, 足す(選, 1), 足す(選, 2)];
      var 頭日 = 週の頭(選), a = [];
      for (var i = 0; i < 7; i++) a.push(足す(頭日, i));
      return a;
    }
    function 一頁() { return 型 === '日' ? 1 : 型 === '3日' ? 3 : 7; }
    // 前後へ（払う）: 月は月ごと、ほかは見ている日数ずつ
    function ずらす(n) {
      if (型 === '月') { 選 = 月ずらす(選.slice(0, 7), n) + '-01'; }
      else 選 = 足す(選, n * 一頁());
      描く(n);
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
            var y = { 題: String(x.題 || ''), 時: x.時 || '', 終: x.終 || '', 終日: !!x.終日, 場: x.場 || '', 並: x.並 || 0, id: String(x.id || ''), 始ms: Number(x.始ms) || 0, 暦: c.id, 色: 色(c.色), 日: k, くり: !!x.くり };
            if (仮[鍵(y)]) return;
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
    // 描く(向き): 向き ±1 のときは払った向きに すっと入れ替える
    function 描く(向き) {
      if (持ち || (払い && 払い.横)) { 後で描く = true; return; }
      後で描く = false;
      Object.keys(型ボ).forEach(function (t) { 型ボ[t].setAttribute('aria-pressed', t === 型 ? 'true' : 'false'); });
      var d0 = 日に(選); 見出し.textContent = d0.getFullYear() + '年' + (d0.getMonth() + 1) + '月';
      var 日々 = 型 === '月' ? [選.slice(0, 7) + '-01'] : 続く && 型 !== '日' ? 流す日々() : 並ぶ日();
      var 要る = {}; 日々.forEach(function (k) { 要る[k.slice(0, 7)] = 1; }); if (型 === '月') { 要る[選.slice(0, 7)] = 1; if (週頭) { var 月頭 = 週の頭(選.slice(0, 7) + '-01'); 要る[月頭.slice(0, 7)] = 1; 要る[足す(月頭, 41).slice(0, 7)] = 1; } }
      要る = Object.keys(要る);
      var 無い = 要る.filter(function (m) { return !月々[m]; });
      var 字 = わけ ? (Object.keys(月々).length ? '新しい分を読めなかったよ（' + わけ + '）。前の分を出しているよ' : '読めなかったよ（' + わけ + '）') : 無い.length && 読み中[無い[0]] ? '読んでいるよ…' : '';
      if (!字 && 暦.length && 暦.every(function (c) { return 隠す.indexOf(c.id) >= 0; })) 字 = 'カレンダーを全部隠しているよ。「年月 ▾」の下の丸を押すと出るよ（この端末だけの決まり）';
      // 版15: 写しを通さずに読んでも0件なら、そう言う（どのカレンダーを何個読んだか・隠している数）
      var 今月 = 月々[選.slice(0, 7)];
      if (!字 && 今月 && !数える(今月) && 読みの様子.新しく && 読みの様子.済 && 読みの様子.月 === 選.slice(0, 7)) 字 = (暦.length ? 'この月の予定が0件で届いたよ（カレンダー ' + 暦.length + ' 個' + (隠す.length ? '・隠しているのは ' + 隠す.length + ' 個' : '') + '）。' : 'Google カレンダーが1つも届かなかったよ。') + '「年月 ▾」の 📡 で様子が見られるよ';
      var 見本中 = false; try { 見本中 = !!(道具.鍵.見本か && 道具.鍵.見本か()); } catch (e) { }
      if (見本中) 字 = '🧪 いまは見本の予定だよ（本物の Google カレンダーにつながっていない）。⚙ 設定 → 🔌 つながり で確かめてね' + (字 ? '\n' + 字 : '');
      様.textContent = 字; 様.hidden = !字;
      var 上 = 盤.querySelector('.sd-暦の体'), 前の縦 = 上 ? 上.scrollTop : -1;
      盤.textContent = '';
      if (型 === '月') 月を描く(); else if (型 === '日' && 日の形 === '立体') 立体を描く(); else 時を描く(前の縦);
      if (向き) { 盤.setAttribute('data-入る', 向き > 0 ? '右' : '左'); setTimeout(function () { 盤.removeAttribute('data-入る'); }, 260); }
      要る.forEach(function (m) { if (!新しい[m] && !(試した[m] && Date.now() - 試した[m] < 60000)) 読む(m); });
      切りを描く();
      // 版17（12-22 ケンジ「左右スワイプは先に動いて、中身はあとから」）: 前と次の期間の月を先読み。手元の控えにまだ無い月だけ（門の読みを増やしすぎない）
      clearTimeout(先読み待ち); 先読み待ち = setTimeout(function () {
        var 先 = 型 === '月' ? [月ずらす(選.slice(0, 7), -1), 月ずらす(選.slice(0, 7), 1)] : [足す(日々[0], -一頁()).slice(0, 7), 足す(日々[日々.length - 1], 一頁()).slice(0, 7)];
        先.forEach(function (m) { if (!月々[m] && !読み中[m] && !(試した[m] && Date.now() - 試した[m] < 60000)) 読む(m); });
      }, 900);
    }
    var 先読み待ち = 0, 払い = null;

    // ---- 払う（左右）: 版17（12-22 ケンジ「スワイプの感度がよくない。読み込み終わるまで出ない動き」）
    // 指の向きを最初の 10px で決める（縦なら巻くだけ・横なら払う）。横は指に付いて動き、離したらすぐ前後へ（予定は手元の控えから出し、届いたら差し替える）。
    // 続けて流すの時間割は横に巻くので払わない
    (function () {
      function 動く物() { return [].slice.call(盤.children); }
      function 置く(dx, 戻す) { 動く物().forEach(function (c) { c.style.transition = 戻す ? 'transform .16s ease, opacity .16s ease' : 'none'; c.style.transform = dx ? 'translateX(' + dx + 'px)' : ''; c.style.opacity = dx ? String(Math.max(.45, 1 - Math.abs(dx) / 600)) : ''; }); }
      function 片づけ() { 動く物().forEach(function (c) { c.style.transition = ''; c.style.transform = ''; c.style.opacity = ''; }); }
      function 払えるか() { return !(続く && (型 === '3日' || 型 === '週')); }
      盤.addEventListener('touchstart', function (ev) { if (ev.touches.length !== 1 || 持ち || !払えるか()) { 払い = null; return; } var t = ev.touches[0]; 払い = { x: t.clientX, y: t.clientY, 時: Date.now(), 横: false, 縦: false, dx: 0 }; }, { passive: true });
      盤.addEventListener('touchmove', function (ev) {
        var p = 払い; if (!p || 持ち) return; var t = ev.touches[0], dx = t.clientX - p.x, dy = t.clientY - p.y;
        if (!p.横 && !p.縦) { if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return; if (Math.abs(dx) > Math.abs(dy)) p.横 = true; else { p.縦 = true; return; } }
        if (!p.横) return;
        if (ev.cancelable) ev.preventDefault();
        p.dx = dx; p.v = (dx - (p.前dx || 0)) / Math.max(1, Date.now() - (p.前時 || p.時)); p.前dx = dx; p.前時 = Date.now();
        置く(dx * 0.9, false);
      }, { passive: false });
      function 終わる() {
        var p = 払い; 払い = null; if (!p || !p.横) { if (後で描く && !持ち) 描く(0); return; }
        var 幅 = 盤.clientWidth || 360, dx = p.dx, 速い = Math.abs(p.v || 0) > 0.35 && Math.abs(dx) > 24;
        if (Math.abs(dx) > 幅 * 0.16 || 速い) { 片づけ(); ずらす(dx < 0 ? 1 : -1); }
        else { 置く(0, true); setTimeout(片づけ, 170); if (後で描く) 描く(0); }
      }
      盤.addEventListener('touchend', 終わる);
      盤.addEventListener('touchcancel', function () { if (払い && 払い.横) { 払い.dx = 0; } 終わる(); });
      // 版14（12-22 ケンジ「月の表示でも横スクロールしたい」）: パソコンはマウスで横に引いても前後へ（予定の札を持っていない時だけ）
      var 引 = null;
      盤.addEventListener('pointerdown', function (ev) { if (ev.pointerType !== 'mouse' || ev.button !== 0 || 持ち) { 引 = null; return; } 引 = { x: ev.clientX, y: ev.clientY, 時: Date.now() }; });
      盤.addEventListener('pointerup', function (ev) {
        if (!引 || ev.pointerType !== 'mouse' || 持ち) { 引 = null; return; } var dx = ev.clientX - 引.x, dy = ev.clientY - 引.y, s = 引; 引 = null;
        if (!払えるか()) return;
        if (Math.abs(dx) > 90 && Math.abs(dx) > Math.abs(dy) * 2 && Date.now() - s.時 < 900) ずらす(dx < 0 ? 1 : -1);
      });
      盤.addEventListener('wheel', function (ev) { if (Math.abs(ev.deltaX) > 40 && Math.abs(ev.deltaX) > Math.abs(ev.deltaY) * 2 && 払えるか()) { ev.preventDefault(); ずらす(ev.deltaX > 0 ? 1 : -1); } }, { passive: false });
    })();

    // ---- 月
    function 月を描く() {
      盤.setAttribute('data-型', '月');
      var m = 選.slice(0, 7), 一日 = m + '-01', 頭日 = 週の頭(一日), 今 = 今日();
      var 表 = 要('div', 'sd-暦の月表', 盤);
      曜順().forEach(function (i) { var w = 曜[i]; var e = 要('div', 'sd-暦の曜', 表, w); e.setAttribute('data-曜', i); });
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
          c.onclick = function () { 選 = k; 型 = '日'; し.書く('予定の型', '日'); 下ろした = false; 描く(0); };
        })(足す(頭日, i));
      }
    }

    // ---- 日（立体）: 選んだ日を手前に、先の日が奥へ続く札。上へ巻くと先の日へ。押すと詳しく・空いた所で足す
    // 版6（12-19 ケンジ「日の表示かっこいい！延々と見れるようにしたい」）: 上へ巻くと先の日、下へ巻くと前の日がずっと足される。
    //   読み直しで描き直しても、見ていた日の札の位置にもどす（錨）。横には今見ている年と月を大きく
    var 立 = { 選: '', 先: 20, 後: 7, 錨: null };
    function 立体を描く() {
      盤.setAttribute('data-型', '立体');
      if (立.選 !== 選) { 立.選 = 選; 立.先 = 20; 立.後 = 7; 立.錨 = null; }
      var 道 = 要('div', 'sd-暦の道', 盤), 今 = 今日();
      var 横年 = 要('div', 'sd-暦の横 sd-暦の横年', 盤), 横月 = 要('div', 'sd-暦の横 sd-暦の横月', 盤);
      function 札を作る(k) {
        var d = 日に(k), 札 = 要('div', 'sd-暦の日札', null); 札.setAttribute('data-日', k);
        if (k === 今) 札.setAttribute('data-今日', '1');
        if (k === 選) 札.setAttribute('data-選', '1');
        var 頭 = 要('div', 'sd-暦の日札の頭', 札);
        var 曜字 = 要('span', 'sd-暦の日札の曜', 頭, 曜[d.getDay()] + '曜日'); 曜字.setAttribute('data-曜', d.getDay());
        要('span', 'sd-暦の日札の日', 頭, String(d.getDate()));
        if (d.getDate() === 1 || k === 選) 要('span', 'sd-暦の日札の月', 頭, (d.getMonth() + 1) + '月');
        var 並 = その日(k), 中 = 要('div', 'sd-暦の日札の中', 札);
        if (!並.length) 要('div', 'sd-暦の日札の空', 中, '予定なし');
        並.forEach(function (x) {
          var 行 = 要('button', 'sd-暦の日札の行', 中); 行.type = 'button'; 行.style.setProperty('--色', x.色);
          if (x.中) 行.setAttribute('data-中', '1');
          要('span', 'sd-暦の日札の時', 行, x.終日 ? '一日中' : x.時 + (x.終 ? '〜' + x.終 : ''));
          要('span', 'sd-暦の日札の題', 行, x.題 || '（題なし）');
          行.onclick = function (ev) { ev.stopPropagation(); if (!x.中) 予定の紙(x); };
        });
        札.onclick = function () { 予定の紙(null, k, Math.max(9, 見る時.始) * 60); };
        return 札;
      }
      for (var i = 立.先; i >= -立.後; i--) 道.appendChild(札を作る(足す(選, i)));
      function 月を読ませる(日々) { var m = {}; 日々.forEach(function (k) { m[k.slice(0, 7)] = 1; }); Object.keys(m).forEach(function (x) { if (!月々[x] && !読み中[x] && !(試した[x] && Date.now() - 試した[x] < 60000)) 読む(x); }); }
      function 先を足す(n) { // 上（先の日）に n 日。巻きの位置は動かさない
        var 前の高さ = 道.scrollHeight, 一番上 = 道.firstChild, 日々 = [];
        for (var i = 立.先 + n; i > 立.先; i--) { var k = 足す(選, i); 日々.push(k); 道.insertBefore(札を作る(k), 一番上); }
        立.先 += n; 道.scrollTop += 道.scrollHeight - 前の高さ; 月を読ませる(日々);
      }
      function 後を足す(n) { var 日々 = []; for (var i = 1; i <= n; i++) { var k = 足す(選, -(立.後 + i)); 日々.push(k); 道.appendChild(札を作る(k)); } 立.後 += n; 月を読ませる(日々); }
      function 見ている札() { var y = 道.scrollTop + 道.clientHeight * 0.75, c = 道.lastChild; for (var e = 道.firstChild; e; e = e.nextSibling) if (e.offsetTop + e.offsetHeight >= y) { c = e; break; } return c; }
      // 奥ほど小さく・寝かせる（巻くたびに、見えている札だけ計る）
      function 奥行き() {
        var r = 道.getBoundingClientRect(), 下 = r.bottom;
        [].forEach.call(道.children, function (c) {
          var b = c.getBoundingClientRect(); if (b.bottom < r.top - 200 || b.top > r.bottom + 200) return;
          var 離れ = Math.max(0, 下 - b.bottom), t = Math.min(1, 離れ / Math.max(200, r.height));
          c.style.transform = 'perspective(900px) rotateX(' + (8 + t * 30).toFixed(1) + 'deg) scale(' + (1 - t * 0.28).toFixed(3) + ')';
          c.style.opacity = (1 - t * 0.55).toFixed(2);
        });
        var 見 = 見ている札(); if (見) { var d = 日に(見.getAttribute('data-日')); 横年.textContent = String(d.getFullYear()); 横月.textContent = (d.getMonth() + 1) + '月'; 立.錨 = { 日: 見.getAttribute('data-日'), ずれ: 道.scrollTop - 見.offsetTop }; }
      }
      function 端を見る() {
        if (道.scrollTop < 400 && 立.先 < 730) 先を足す(14);
        if (道.scrollHeight - 道.scrollTop - 道.clientHeight < 400 && 立.後 < 730) 後を足す(14);
      }
      var 待ち = 0; 道.addEventListener('scroll', function () { if (!待ち) 待ち = requestAnimationFrame(function () { 待ち = 0; 端を見る(); 奥行き(); }); }, { passive: true });
      var 錨 = 立.錨 && 道.querySelector('[data-日="' + 立.錨.日 + '"]');
      if (錨) 道.scrollTop = 錨.offsetTop + 立.錨.ずれ;
      else { var 選札 = 道.querySelector('[data-選]'); 道.scrollTop = 選札 ? 選札.offsetTop + 選札.offsetHeight - 道.clientHeight + 16 : 道.scrollHeight; }
      奥行き(); requestAnimationFrame(奥行き);
      月を読ませる([足す(選, 立.先), 足す(選, -立.後)]);
    }

    // ---- 時間割（日・3日・週）: 1つの巻き物。上の日の頭（終日も中に）と左の時刻は貼りつく
    var 体 = null, 列たち = [], 日たち = [];
    function 流す日々() { var 頭日 = 足す(型 === '週' ? 週の頭(選) : 選, -7), a = []; for (var i = 0; i < 21; i++) a.push(足す(頭日, i)); return a; }
    function 時を描く(前の縦) {
      盤.setAttribute('data-型', 型); 盤.toggleAttribute('data-続く', 続く && 型 !== '日');
      日たち = 続く && 型 !== '日' ? 流す日々() : 並ぶ日(); 列たち = [];
      var 今 = 今日(), n = 日たち.length, h0 = 見る時.始, h1 = 見る時.終;
      体 = 要('div', 'sd-暦の体', 盤);
      // 時の高さ: 見る時間が盤に収まるなら広げる（7〜24時なら1時間を大きく）
      // 版8: 盤の中では縦に巻かない。1時間の高さは 見る時間 で決め（7〜24時で約39px・短いほど大きく）、盤の高さがそれに合わせて変わる
      H = Math.max(36, Math.min(64, Math.round(660 / Math.max(1, h1 - h0))));
      var 格 = 要('div', 'sd-暦の格', 体);
      格.style.setProperty('--列', n); 格.style.setProperty('--見える', 一頁()); 格.style.setProperty('--H', H + 'px');
      要('div', 'sd-暦の角', 格);
      日たち.forEach(function (k) {
        var d = 日に(k), b = 要('div', 'sd-暦の日の名', 格);
        var 上 = 要('button', 'sd-暦の日の上', b); 上.type = 'button';
        要('span', 'sd-暦の曜字', 上, 曜[d.getDay()]); 要('span', 'sd-暦の日字', 上, String(d.getDate()));
        b.setAttribute('data-曜', d.getDay()); if (k === 今) b.setAttribute('data-今日', '1');
        if (d.getDate() === 1) b.setAttribute('data-月初', (d.getMonth() + 1) + '月');
        上.onclick = function () { 選 = k; 型 = '日'; し.書く('予定の型', '日'); 下ろした = false; 描く(0); };
        // 終日は日の頭の中に（2つまで・残りは +N）。押すと詳しく
        var 終日 = その日(k).filter(function (x) { return x.終日; });
        終日.slice(0, 2).forEach(function (x) {
          var t = 要('button', 'sd-暦の終日の札', b, x.題 || '（題なし）'); t.type = 'button'; t.style.setProperty('--色', x.色);
          t.onclick = function () { if (!x.中) 予定の紙(x); };
        });
        if (終日.length > 2) { var 他 = 要('button', 'sd-暦の終日の他', b, '+' + (終日.length - 2)); 他.type = 'button'; 他.onclick = function () { 選 = k; 型 = '日'; 描く(0); }; }
      });
      var 目盛 = 要('div', 'sd-暦の目盛', 格); 目盛.style.height = ((h1 - h0) * H) + 'px';
      for (var h = h0 + 1; h < h1; h++) { var t = 要('span', 'sd-暦の時', 目盛, h + ':00'); t.style.top = ((h - h0) * H) + 'px'; }
      日たち.forEach(function (k) {
        var 列 = 要('div', 'sd-暦の列', 格); 列.setAttribute('data-日', k); 列.style.height = ((h1 - h0) * H) + 'px';
        var d = 日に(k); 列.setAttribute('data-曜', d.getDay());
        if (k === 今) { 列.setAttribute('data-今日', '1'); var 線 = 要('div', 'sd-暦の今', 列); 今の線(線); }
        並べ(その日(k)).forEach(function (o) {
          var 上 = Math.max(o.上, h0 * 60), 下 = Math.min(o.下, h1 * 60);
          if (下 <= h0 * 60) { 上 = h0 * 60; 下 = h0 * 60 + 20; } else if (上 >= h1 * 60) { 上 = h1 * 60 - 20; 下 = h1 * 60; }
          var e = 予定の札(列, o.x, o, o.数 >= 2);
          e.style.top = ((上 - h0 * 60) * H / 60) + 'px'; e.style.height = Math.max(18, (下 - 上) * H / 60 - 2) + 'px';
          e.style.left = 'calc(' + (100 * o.列 / o.数) + '% + 1px)'; e.style.width = 'calc(' + (100 / o.数) + '% - 3px)';
        });
        列.addEventListener('click', function (ev) {
          if (ev.target !== 列 || 持ち) return;
          var r = 列.getBoundingClientRect(), m = h0 * 60 + Math.floor((ev.clientY - r.top) * 60 / H / 30) * 30;
          予定の紙(null, k, Math.max(0, Math.min(23 * 60 + 30, m)));
        });
        列たち.push(列);
      });
      if (前の縦 >= 0 && 下ろした) 体.scrollTop = 前の縦;
      else { var 今分 = new Date().getHours() * 60 + new Date().getMinutes(); var 見る = 日たち.indexOf(今) >= 0 ? 今分 - 90 : 8 * 60; 体.scrollTop = Math.max(0, (Math.max(h0 * 60, 見る) - h0 * 60) * H / 60); 下ろした = true; }
      if (続く && 型 !== '日') {
        // 選んだ日（週は週の頭）を左に。端の近くまで流したら、選 をずらして描き直す（同じ所を見たまま）
        var 幅 = 列たち[0] ? 列たち[0].offsetWidth : 0, i0 = 日たち.indexOf(型 === '週' ? 週の頭(選) : 選);
        if (幅) 体.scrollLeft = i0 * 幅;
        var 巻き待ち = 0;
        体.addEventListener('scroll', function () {
          clearTimeout(巻き待ち);
          巻き待ち = setTimeout(function () {
            if (!列たち[0]) return; var w = 列たち[0].offsetWidth; if (!w) return;
            var i = Math.round(体.scrollLeft / w), k = 日たち[Math.max(0, Math.min(日たち.length - 1, i))];
            if (k && k.slice(0, 7) !== 選.slice(0, 7)) 見出し.textContent = 日に(k).getFullYear() + '年' + (日に(k).getMonth() + 1) + '月';
            if (i < 4 || i > 日たち.length - 4 - 一頁()) { 選 = 型 === '週' ? k : k; var 縦 = 体.scrollTop; 描く(0); if (体) { 体.scrollTop = 縦; } }
            else 選 = k;
          }, 160);
        }, { passive: true });
      }
    }
    function 今の線(線) { var d = new Date(), m = d.getHours() * 60 + d.getMinutes() - 見る時.始 * 60; 線.hidden = m < 0 || m > (見る時.終 - 見る時.始) * 60; 線.style.top = (m * H / 60) + 'px'; }
    function 予定の札(親, x, o, 細い) {
      var e = 要('div', 'sd-暦の予定', 親);
      e.style.setProperty('--色', x.色);
      if (x.中) e.setAttribute('data-中', '1');
      // 版17（12-22 ケンジ「重なって細い予定は字が切れて読めない」）: 細い時は題名を先に、時は始めだけ。押すと全文
      if (細い) { e.setAttribute('data-細い', '1'); 要('span', 'sd-暦の予定の題', e, x.題 || '（題なし）'); if (!x.終日) 要('span', 'sd-暦の予定の時', e, String(x.時).replace(/^0/, '')); }
      else {
        if (!x.終日) 要('span', 'sd-暦の予定の時', e, x.時 + (x.終 ? '〜' + x.終 : ''));
        要('span', 'sd-暦の予定の題', e, x.題 || '（題なし）');
      }
      e.title = (x.終日 ? '終日' : x.時 + (x.終 ? '〜' + x.終 : '')) + ' ' + (x.題 || '') + (x.場 ? ' 📍' + x.場 : '');
      if (x.場 && o) 要('span', 'sd-暦の予定の場', e, '📍 ' + x.場);
      e.setAttribute('role', 'button'); e.tabIndex = 0; e.setAttribute('aria-label', (x.終日 ? '終日' : x.時) + ' ' + x.題);
      e.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') 予定の紙(x); });
      if (x.終日 || !o || !x.id || x.中) { e.onclick = function () { if (!x.中) 予定の紙(x); }; return e; }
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
        var 中身r = 列たち[0].getBoundingClientRect(), 幅 = 中身r.width, h0 = 見る時.始 * 60;
        var i = Math.max(0, Math.min(列たち.length - 1, Math.floor((cx - 中身r.left) / 幅)));
        var 分の所 = h0 + (cy - 中身r.top) * 60 / H;
        if (p.長さ) { p.新日 = p.日; p.新上 = p.上; p.新下 = Math.max(p.上 + 15, Math.min(1440, Math.round(分の所 / 15) * 15)); }
        else {
          var 長 = p.下 - p.上, 上 = Math.round((分の所 - p.掴み) / 15) * 15;
          上 = Math.max(0, Math.min(1440 - 長, 上)); p.新上 = 上; p.新下 = 上 + 長; p.新日 = 日たち[i];
        }
        var 列 = 列たち[日たち.indexOf(p.新日)];
        if (p.影.parentNode !== 列) 列.appendChild(p.影);
        p.影.style.top = ((p.新上 - h0) * H / 60) + 'px'; p.影.style.height = Math.max(18, (p.新下 - p.新上) * H / 60 - 2) + 'px';
        p.影の字.textContent = 時の字(p.新上) + '〜' + 時の字(p.新下) + ' ' + x.題;
        var br = 体.getBoundingClientRect();
        if (cy < br.top + 60) 体.scrollTop -= 12; else if (cy > br.bottom - 28) 体.scrollTop += 12;
      }
      function 離す() {
        var p = 持ち; 持ち = null; if (!p) return;
        if (p.影.parentNode) p.影.parentNode.removeChild(p.影);
        e.removeAttribute('data-持つ'); 盤.removeAttribute('data-持つ');
        if (p.新日 === p.日 && p.新上 === p.上 && p.新下 === p.下) { if (後で描く) 描く(0); return; }
        動かす(x, p.新日, 時の字(p.新上), p.新下 >= 1440 ? '23:59' : 時の字(p.新下));
      }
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
        if (押した) { 押した = false; ev.preventDefault(); 予定の紙(x); }
      });
      e.addEventListener('touchcancel', function () { if (待ち) clearTimeout(待ち); 待ち = 0; 押した = false; if (持ち && 持ち.e === e) { var p = 持ち; p.新日 = p.日; p.新上 = p.上; p.新下 = p.下; 離す(); } });
      e.addEventListener('contextmenu', function (ev) { ev.preventDefault(); });
      e.addEventListener('mousedown', function (ev) {
        if (ev.button) return; ev.preventDefault();
        var sx = ev.clientX, sy = ev.clientY, 引いた = false;
        function mv(m) { if (!引いた && Math.abs(m.clientX - sx) + Math.abs(m.clientY - sy) > 4) { 引いた = true; 始める(sx, sy, false); } if (引いた) 動く(m.clientX, m.clientY); }
        function up() { document.removeEventListener('mousemove', mv); document.removeEventListener('mouseup', up); if (引いた) 離す(); else 予定の紙(x); }
        document.addEventListener('mousemove', mv); document.addEventListener('mouseup', up);
      });
    }
    function 動かす(x, 日, 始め, 終わり) {
      var q = 鍵(x), y = {};
      Object.keys(x).forEach(function (k) { y[k] = x[k]; });
      y.日 = 日; y.時 = 始め; y.終 = 終わり; y.中 = true;
      仮[q] = y; 描く(0);
      道具.口.呼ぶ(道.予定を直す, { 暦: x.暦, id: x.id, 始ms: x.始ms, 時を直す: true, 日: 日, 始め: 始め, 終わり: 終わり }, { ms: 30000 }).then(function (r) {
        if (!r || r.無 || !r.済) throw r || {};
        道具.知らせ.出す('動かしたよ: ' + x.題.slice(0, 16) + '（' + (+日.slice(5, 7)) + '/' + (+日.slice(8)) + ' ' + 始め + '）');
        return 読み直す([x.日, 日]);
      }).catch(function (e) {
        道具.知らせ.出す('動かせなかったよ（' + わけを(e) + '）。元の場所に戻したよ');
      }).then(function () { delete 仮[q]; 描く(0); });
    }
    function 読み直す(日々) {
      var ms = {}; 日々.forEach(function (k) { ms[k.slice(0, 7)] = 1; });
      return Promise.all(Object.keys(ms).map(function (m) { 新しい[m] = 0; return 読む(m, true); }));
    }

    // ---- 小さな暦（見出しを押す・複数日を選ぶ の両方がこれを使う＝横）
    //   o: {月, 選んだ(日→bool), 押す(日), 月を押す?(月), 年も?}
    function 小さな暦(親, o) {
      var 月 = o.月, 箱 = 要('div', 'sd-暦の小', 親);
      function 描() {
        箱.textContent = '';
        var 帯 = 要('div', 'sd-暦の小の帯', 箱);
        var 前 = 要('button', 'sd-暦の小の矢', 帯, '‹'); 前.type = 'button'; 前.setAttribute('aria-label', '前の月'); 前.onclick = function () { 月 = 月ずらす(月, -1); 描(); };
        var 題 = 要('span', 'sd-暦の小の題', 帯, 月.slice(0, 4) + '年' + (+月.slice(5)) + '月');
        var 次 = 要('button', 'sd-暦の小の矢', 帯, '›'); 次.type = 'button'; 次.setAttribute('aria-label', '次の月'); 次.onclick = function () { 月 = 月ずらす(月, 1); 描(); };
        if (o.年も) {
          var 月並 = 要('div', 'sd-暦の小の月たち', 箱);
          for (var i = 1; i <= 12; i++) (function (i) {
            var m = 月.slice(0, 4) + '-' + 二(i), b = 要('button', 'sd-暦の小の月', 月並, i + '月'); b.type = 'button';
            if (m === 月) b.setAttribute('aria-pressed', 'true');
            b.onclick = function () { 月 = m; 描(); if (o.月を押す) o.月を押す(m); };
          })(i);
          var 年帯 = 要('div', 'sd-暦の小の帯', 箱);
          var 年前 = 要('button', 'sd-暦の小の矢', 年帯, '« ' + (+月.slice(0, 4) - 1) + '年'); 年前.type = 'button'; 年前.onclick = function () { 月 = 月ずらす(月, -12); 描(); };
          var 年次 = 要('button', 'sd-暦の小の矢', 年帯, (+月.slice(0, 4) + 1) + '年 »'); 年次.type = 'button'; 年次.onclick = function () { 月 = 月ずらす(月, 12); 描(); };
        }
        var 表 = 要('div', 'sd-暦の小の表', 箱), 一日 = 月 + '-01', 頭日 = 週の頭(一日), 今 = 今日();
        曜順().forEach(function (i) { var w = 曜[i]; var e = 要('span', 'sd-暦の小の曜', 表, w); e.setAttribute('data-曜', i); });
        for (var j = 0; j < 42; j++) (function (k) {
          var b = 要('button', 'sd-暦の小の日', 表, String(+k.slice(8))); b.type = 'button';
          b.setAttribute('data-曜', 日に(k).getDay());
          if (k.slice(0, 7) !== 月) b.setAttribute('data-よそ', '1');
          if (k === 今) b.setAttribute('data-今日', '1');
          if (o.選んだ && o.選んだ(k)) b.setAttribute('aria-pressed', 'true');
          if (その日(k).length) b.setAttribute('data-予定', '1');
          b.onclick = function () { o.押す(k); 描(); };
        })(足す(頭日, j));
      }
      描(); return { 描: 描 };
    }
    function 選びを開く() {
      選び.hidden = false; 選び.textContent = '';
      小さな暦(選び, { 月: 選.slice(0, 7), 年も: true, 選んだ: function (k) { return k === 選; },
        月を押す: function (m) { 選 = m === 今日().slice(0, 7) ? 今日() : m + '-01'; 描く(0); },
        押す: function (k) { 選 = k; 選び.hidden = true; 下ろした = false; 描く(0); } });
      // 見る時間・続けて流す・日の見せ方・見るカレンダー（この端末に覚える）
      var 設 = 要('div', 'sd-暦の設', 選び);
      var 時 = 要('label', 'sd-暦の設の行', 設); 要('span', '', 時, '⏰ 見る時間');
      var 始 = 要('select', 'sd-暦の設の選', 時), 終 = null;
      for (var h = 0; h <= 12; h++) { var a = 要('option', '', 始, h + '時'); a.value = h; }
      要('span', '', 時, '〜'); 終 = 要('select', 'sd-暦の設の選', 時);
      for (var h2 = 12; h2 <= 24; h2++) { var b = 要('option', '', 終, h2 + '時'); b.value = h2; }
      始.value = 見る時.始; 終.value = 見る時.終;
      function 時を決める() { var s = +始.value, e = +終.value; if (e <= s) e = Math.min(24, s + 6); 見る時 = { 始: s, 終: e }; し.書く('予定の見る時', 見る時); 下ろした = false; 描く(0); }
      始.onchange = 時を決める; 終.onchange = 時を決める;
      function 印(字, 今, 押す) { var l = 要('label', 'sd-暦の設の行', 設); var i = 要('input', '', l); i.type = 'checkbox'; i.checked = 今; 要('span', '', l, 字); i.onchange = function () { 押す(i.checked); }; }
      印('↔ 3日と週は、横にずっと続けて流す', 続く, function (v) { 続く = v; し.書く('予定の続けて流す', v); 下ろした = false; 描く(0); });
      var 週行 = 要('label', 'sd-暦の設の行', 設); 要('span', '', 週行, '📅 週の始まり');
      var 週選 = 要('select', 'sd-暦の設の選', 週行); [[1, '月曜'], [0, '日曜']].forEach(function (x) { var o = 要('option', '', 週選, x[1]); o.value = x[0]; });
      週選.value = 週頭; 週選.onchange = function () { 週頭 = +週選.value; し.書く('予定の週の頭', 週頭); 下ろした = false; 描く(0); };
      印('🃏 日は立体（奥へ続く札）で見る', 日の形 === '立体', function (v) { 日の形 = v ? '立体' : '時間割'; し.書く('予定の日の形', 日の形); 描く(0); });
      // 版6（12-19 ケンジ「デザインも着せ替え作ってみて。こんな感じの質感とシンプルさ」）: 🎨 着せ替え（自然／スレート）
      var 着 = 要('label', 'sd-暦の設の行', 設); 要('span', '', 着, '🎨 着せ替え');
      var 着選 = 要('select', 'sd-暦の設の選', 着); [['自然', '🌿 自然（生成り紙と若草）'], ['スレート', '🌑 スレート（暗い石板・立体）']].forEach(function (x) { var o = 要('option', '', 着選, x[1]); o.value = x[0]; });
      着選.value = 箱.getAttribute('data-着せ') || '自然'; 着選.onchange = function () { 着せ替える(着選.value); };
      if (暦.length > 1) {
        var 丸帯 = 要('div', 'sd-暦の丸たち', 設);
        暦.forEach(function (c) {
          var b = 要('button', 'sd-暦の丸', 丸帯, c.名 || 'カレンダー'); b.type = 'button'; b.style.setProperty('--色', 色(c.色));
          b.setAttribute('aria-pressed', 隠す.indexOf(c.id) < 0 ? 'true' : 'false');
          b.onclick = function () { 隠すを切りかえる(c.id); b.setAttribute('aria-pressed', 隠す.indexOf(c.id) < 0 ? 'true' : 'false'); };
        });
      }
      var 下 = 部.帯(設);
      // 版15: 📡 読みの様子（どの道で・写しを通したか・カレンダーの数・件数・わけ）
      var 様子 = 要('div', 'sd-暦の読みの様子', 設), y = 読みの様子;
      様子.textContent = y.時 ? '📡 ' + new Date(y.時).toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' }) + ' に ' + (y.月 || '') + ' を ' + (y.道 || '') + (y.新しく ? '（門の写しを通さず）' : '（門の写しから）') + ' で読んだ: ' + (y.済 ? 'カレンダー ' + y.暦 + ' 個・予定 ' + y.件 + ' 件' : 'まだ読み終わっていない') + (隠す.length ? '・隠している ' + 隠す.length + ' 個' : '') + (y.わけ ? '・わけ: ' + y.わけ : '') : '📡 まだ読んでいないよ';
      部.ボタン(下, { 字: '読み直す', 絵: '🔄', 形: '小', 押す: function () { 新しい = {}; 試した = {}; 暦 = []; 読む(undefined, true); 選び.hidden = true; } });
      部.ボタン(下, { 字: 'とじる', 絵: '✕', 形: '小', 押す: function () { 選び.hidden = true; } });
    }

    // ---- 予定の紙（足す・詳しく 同じ1枚）: x があれば その予定。なければ 日・始分 で新しく
    function 紙を閉じる() { 紙.hidden = true; 紙.textContent = ''; }
    function 欄(親, 名, 型, 値, 印) {
      var l = 要('label', 'sd-暦の欄', 親); 要('span', 'sd-暦の欄の名', l, 名);
      var i = 要('input', 'sd-暦の欄の口', l); i.type = 型; i.value = 値 || ''; if (印) i.placeholder = 印;
      if (型 === 'text') i.maxLength = 200;
      return i;
    }
    function 行(親, 名, 値の字, 押す) {
      var b = 要('button', 'sd-暦の行', 親); b.type = 'button'; 要('span', 'sd-暦の行の名', b, 名); var v = 要('span', 'sd-暦の行の値', b, 値の字); b.onclick = 押す; return v;
    }
    function 繰り返しの字(r) {
      if (!r || !r.型) return 'なし';
      var 間 = r.間隔 > 1 ? r.間隔 : 0, 字 = '';
      if (r.型 === '毎日') 字 = 間 ? 間 + '日おき' : '毎日';
      else if (r.型 === '毎週') 字 = (間 ? 間 + '週おき' : '毎週') + (r.曜日 && r.曜日.length ? '（' + r.曜日.map(function (i) { return 曜[i]; }).join('・') + '）' : '');
      else if (r.型 === '毎月') 字 = (間 ? 間 + 'か月おき' : '毎月') + (r.日 ? '・' + r.日 + '日' : '');
      else if (r.型 === '毎年') 字 = 間 ? 間 + '年おき' : '毎年';
      if (r.期限) 字 += '・' + (+r.期限.slice(5, 7)) + '/' + (+r.期限.slice(8)) + 'まで'; else if (r.回数) 字 += '・' + r.回数 + '回';
      return 字;
    }
    function 予定の紙(x, 日, 始分) {
      紙.textContent = ''; 紙.hidden = false; 選び.hidden = true;
      var 新 = !x, 書けない = !新 && (/@group\.v\.calendar\.google\.com$/.test(x.暦) || !x.id);
      var 終日だった = !新 && x.終日;
      var 長さ = 新 ? 60 : (x.終日 ? 60 : Math.max(15, 分(x.終, 分(x.時, 0) + 60) - 分(x.時, 0)));
      var 複数 = [], 繰 = null;
      var 頭 = 要('div', 'sd-暦の紙の頭', 紙);
      要('h3', 'sd-暦の紙の題', 頭, 新 ? '📅 予定を足す' : '📅 予定');
      var 閉 = 部.ボタン(頭, { 絵: '✕', 形: '丸', 題: 'とじる', 押す: 紙を閉じる }); 閉.classList.add('sd-暦の紙の閉'); 閉.setAttribute('aria-label', 'とじる'); // 版9: 閉じるは 部品のボタン（ほかの窓と同じ形）
      if (!新) { // 版17: 押した予定の全文（題名・日と時間・場所・カレンダー名）を先に見せる
        var 全 = 要('div', 'sd-暦の全文', 紙), 暦の名 = '', 暦の色 = x.色;
        暦.forEach(function (c) { if (c.id === x.暦) { 暦の名 = c.名; 暦の色 = 色(c.色); } });
        要('div', 'sd-暦の全文の題', 全, x.題 || '（題なし）');
        var dd = 日に(x.日); 要('div', 'sd-暦の全文の行', 全, '🕒 ' + (dd.getMonth() + 1) + '/' + dd.getDate() + '（' + 曜[dd.getDay()] + '）' + (x.終日 ? ' 終日' : ' ' + x.時 + (x.終 ? '〜' + x.終 : '')));
        if (x.場) 要('div', 'sd-暦の全文の行', 全, '📍 ' + x.場);
        if (暦の名) { var 暦行 = 要('div', 'sd-暦の全文の行', 全); var 丸 = 要('span', 'sd-暦の切りの丸', 暦行); 丸.style.setProperty('--色', 暦の色); 暦行.appendChild(document.createTextNode(' ' + 暦の名)); }
      }
      var 題 = 欄(紙, '題', 'text', 新 ? '' : x.題, '例: 打ち合わせ');
      var 終日行 = 要('label', 'sd-暦の終日の印', 紙); var 終日箱 = 要('input', '', 終日行); 終日箱.type = 'checkbox'; 終日箱.checked = !!終日だった; 要('span', '', 終日行, '終日');
      var 二つ = 要('div', 'sd-暦の二つ', 紙);
      var 日欄 = 欄(二つ, '日', 'date', 新 ? 日 : x.日);
      var 三つ = 要('div', 'sd-暦の二つ', 紙);
      var 始め = 欄(三つ, '始め', 'time', 新 ? 時の字(始分) : (x.終日 ? '' : x.時));
      var 終わり = 欄(三つ, '終わり', 'time', 新 ? 時の字(Math.min(1439, 始分 + 60)) : (x.終日 ? '' : x.終));
      三つ.hidden = 終日箱.checked;
      終日箱.onchange = function () { 三つ.hidden = 終日箱.checked; if (!終日箱.checked && !始め.value) { 始め.value = '09:00'; 終わり.value = 時の字(9 * 60 + 長さ); } };
      // Google カレンダーと同じ: 始めを動かすと、終わりも同じ長さだけ動く。終わりを動かすと長さが変わる
      始め.addEventListener('change', function () { var s = 分(始め.value, -1); if (s >= 0) 終わり.value = 時の字(Math.min(1439, s + 長さ)); });
      終わり.addEventListener('change', function () { var s = 分(始め.value, -1), e = 分(終わり.value, -1); if (s >= 0 && e > s) 長さ = e - s; else if (s >= 0) 終わり.value = 時の字(Math.min(1439, s + 長さ)); });
      var 場 = 欄(紙, '場所', 'text', 新 ? '' : x.場, 'なくてもよい');
      var 行々 = 要('div', 'sd-暦の行々', 紙);
      var 複数の値 = 行(行々, '📆 複数日（同じ時間）', 'なし', function () { 複数日を選ぶ(); });
      var 繰の値 = null;
      if (新) 繰の値 = 行(行々, '🔁 繰り返し', 'なし', function () { 繰り返しを選ぶ(); });
      else if (x.くり) 要('div', 'sd-暦の薄い', 紙, '🔁 繰り返しの予定だよ。直す・消すは、この日の分か、これからの全部かを選べるよ');
      var 書 = 書ける暦(), 先 = 新 ? 入れ先() : x.暦;
      if (新 && 書.length > 1) {
        var 先帯 = 要('div', 'sd-暦の先', 紙);
        書.forEach(function (c) {
          var b = 要('button', 'sd-暦の先ボ', 先帯, c.名 || 'カレンダー'); b.type = 'button'; b.style.setProperty('--色', 色(c.色));
          b.setAttribute('aria-pressed', c.id === 先 ? 'true' : 'false');
          b.onclick = function () { 先 = c.id; し.書く('予定の入れ先', c.id); [].forEach.call(先帯.children, function (z) { z.setAttribute('aria-pressed', z === b ? 'true' : 'false'); }); };
        });
      }
      if (書けない) { 要('div', 'sd-暦の薄い', 紙, 'このカレンダー（祝日など）は見るだけだよ'); [題, 日欄, 始め, 終わり, 場].forEach(function (i) { i.readOnly = true; }); 終日箱.disabled = true; 行々.hidden = true; }
      var 選ぶ面 = 要('div', 'sd-暦の紙の中', 紙); 選ぶ面.hidden = true;
      var 帯 = 部.帯(紙); 帯.classList.add('sd-暦の紙の下');

      function 複数日を選ぶ() {
        選ぶ面.hidden = false; 選ぶ面.textContent = '';
        要('div', 'sd-暦の紙の小題', 選ぶ面, '同じ予定を入れる日を選んでね（' + (+日欄.value.slice(5, 7)) + '/' + (+日欄.value.slice(8)) + ' のほかに）');
        var 暦の口 = 小さな暦(選ぶ面, { 月: (日欄.value || 今日()).slice(0, 7), 選んだ: function (k) { return k === 日欄.value || 複数.indexOf(k) >= 0; },
          押す: function (k) { if (k === 日欄.value) return; var i = 複数.indexOf(k); if (i >= 0) 複数.splice(i, 1); else 複数.push(k); 複数.sort(); 字を直す(); } });
        // 版14（12-22 ケンジ「複数日で登録する時、同じ時間で入れたい」）: 「この日まで毎日」で 続きの日をまとめて選ぶ。どの日も上の 始め〜終わり の同じ時間で、1日ずつの予定として入れる
        var 毎帯 = 部.帯(選ぶ面); 要('span', 'sd-暦の薄い', 毎帯, '最後の日');
        var 最後 = 要('input', 'sd-暦の毎の日', 毎帯); 最後.type = 'date'; 最後.min = 日欄.value; 最後.value = 複数.length ? 複数[複数.length - 1] : 足す(日欄.value || 今日(), 2);
        部.ボタン(毎帯, { 字: 'この日まで毎日', 絵: '📆', 形: '小', 押す: function () {
          var 頭 = 日欄.value, 尾 = 最後.value; if (!/^\d{4}-\d\d-\d\d$/.test(尾) || 尾 <= 頭) { 道具.知らせ.出す('最後の日は、上の日より後にしてね'); return; }
          var n = 0; for (var k = 足す(頭, 1); k <= 尾 && n < 62; k = 足す(k, 1), n++) if (複数.indexOf(k) < 0) 複数.push(k);
          複数.sort(); 字を直す(); if (暦の口 && 暦の口.描) 暦の口.描();
          道具.知らせ.出す((+頭.slice(5, 7)) + '/' + (+頭.slice(8)) + '〜' + (+尾.slice(5, 7)) + '/' + (+尾.slice(8)) + ' を選んだよ（どの日も同じ時間）');
        } });
        要('div', 'sd-暦の薄い', 選ぶ面, 'どの日も、上の 始め〜終わり の同じ時間で1日ずつ入るよ。あとで1日だけ直したり消したりもできるよ');
        var b = 部.帯(選ぶ面); 部.ボタン(b, { 字: '完了', 絵: '✓', 形: '小', 押す: function () { 選ぶ面.hidden = true; } });
        function 字を直す() { 複数の値.textContent = 複数.length ? 複数.map(function (k) { return (+k.slice(5, 7)) + '/' + (+k.slice(8)); }).join('・') : 'なし'; }
      }
      function 繰り返しを選ぶ() {
        選ぶ面.hidden = false; 選ぶ面.textContent = '';
        var r = 繰 || { 型: '', 間隔: 1, 曜日: [日に(日欄.value || 今日()).getDay()], 日: +(日欄.value || 今日()).slice(8), 期限: '', 回数: 0 };
        要('div', 'sd-暦の紙の小題', 選ぶ面, '🔁 繰り返し');
        var 型列 = 要('div', 'sd-暦の選ぶ列', 選ぶ面);
        var 詳 = 要('div', 'sd-暦の繰の詳', 選ぶ面);
        ['なし', '毎日', '毎週', '毎月', '毎年'].forEach(function (t) {
          var b = 要('button', 'sd-暦の選ぶ札', 型列, t); b.type = 'button'; b.setAttribute('aria-pressed', (r.型 || 'なし') === t ? 'true' : 'false');
          b.onclick = function () { r.型 = t === 'なし' ? '' : t; [].forEach.call(型列.children, function (z) { z.setAttribute('aria-pressed', z === b ? 'true' : 'false'); }); 詳を描く(); };
        });
        function 詳を描く() {
          詳.textContent = ''; if (!r.型) return;
          var 単 = { 毎日: '日', 毎週: '週', 毎月: 'か月', 毎年: '年' }[r.型];
          var 間 = 要('label', 'sd-暦の設の行', 詳); 要('span', '', 間, '次の間隔で繰り返す');
          var 間選 = 要('select', 'sd-暦の設の選', 間); for (var i = 1; i <= 30; i++) { var o = 要('option', '', 間選, i === 1 ? '毎' + (単 === 'か月' ? '月' : 単) : i + 単 + 'おき'); o.value = i; }
          間選.value = r.間隔 || 1; 間選.onchange = function () { r.間隔 = +間選.value; };
          if (r.型 === '毎週') {
            var 曜列 = 要('div', 'sd-暦の選ぶ列', 詳);
            曜.forEach(function (w, i) {
              var b = 要('button', 'sd-暦の選ぶ札 sd-暦の曜札', 曜列, w); b.type = 'button'; b.setAttribute('data-曜', i);
              b.setAttribute('aria-pressed', r.曜日.indexOf(i) >= 0 ? 'true' : 'false');
              b.onclick = function () { var j = r.曜日.indexOf(i); if (j >= 0 && r.曜日.length > 1) r.曜日.splice(j, 1); else if (j < 0) r.曜日.push(i); r.曜日.sort(); b.setAttribute('aria-pressed', r.曜日.indexOf(i) >= 0 ? 'true' : 'false'); };
            });
          }
          if (r.型 === '毎月') { r.日 = +(日欄.value || 今日()).slice(8); 要('div', 'sd-暦の薄い', 詳, '毎月 ' + r.日 + ' 日に入れるよ（日は上の「日」から）'); }
          var 期 = 要('label', 'sd-暦の設の行', 詳); 要('span', '', 期, '繰り返し期限');
          var 期欄 = 要('input', 'sd-暦の欄の口', 期); 期欄.type = 'date'; 期欄.value = r.期限 || ''; 期欄.onchange = function () { r.期限 = 期欄.value; if (r.期限) { r.回数 = 0; 回欄.value = ''; } };
          var 回 = 要('label', 'sd-暦の設の行', 詳); 要('span', '', 回, 'または 回数');
          var 回欄 = 要('input', 'sd-暦の欄の口', 回); 回欄.type = 'number'; 回欄.min = 1; 回欄.max = 400; 回欄.value = r.回数 || ''; 回欄.placeholder = 'なし＝ずっと';
          回欄.onchange = function () { r.回数 = Math.max(0, Math.min(400, +回欄.value || 0)); if (r.回数) { r.期限 = ''; 期欄.value = ''; } };
        }
        詳を描く();
        var b = 部.帯(選ぶ面); 部.ボタン(b, { 字: '決める', 絵: '✓', 形: '小', 押す: function () { 繰 = r.型 ? r : null; 繰の値.textContent = 繰り返しの字(繰); 選ぶ面.hidden = true; } });
      }

      function 値を集める() {
        var t = 題.value.trim(); if (!t) { 題.focus(); return null; }
        if (!/^\d{4}-\d\d-\d\d$/.test(日欄.value)) { 日欄.focus(); return null; }
        var 始 = 終日箱.checked ? '' : 始め.value, 終 = 終日箱.checked ? '' : 終わり.value;
        if (!終日箱.checked && !始) { 始め.focus(); return null; }
        if (始 && 終 && 分(終, 0) <= 分(始, 0)) 終 = 時の字(Math.min(1439, 分(始, 0) + 長さ));
        return { 題: t, 日: 日欄.value, 始め: 始, 終わり: 終, 場所: 場.value.trim() };
      }
      function 入れる(v, 日々, 暦id) {
        var c = 暦.filter(function (z) { return z.id === 暦id; })[0] || {};
        var ys = 日々.map(function (k) { return { 題: v.題, 時: v.始め, 終: v.終わり, 終日: !v.始め, 場: v.場所, 並: 0, id: '', 始ms: 0, 暦: 暦id, 色: 色(c.色), 日: k, 中: true }; });
        仮足し = 仮足し.concat(ys); 描く(0);
        // 複数日は1件ずつ入れる（同時に3件まで）
        var 列 = 日々.slice(), 済 = 0, 失 = 0;
        function 一つ() {
          var k = 列.shift(); if (!k) return Promise.resolve();
          return 道具.口.呼ぶ(道.予定を入れる, { 題: v.題, 日: k, 始め: v.始め, 終わり: v.終わり, 場所: v.場所, 暦: 暦id }, { ms: 30000 }).then(function (r) {
            if (!r || r.無 || r.済 === false) throw r || {}; 済++;
          }).catch(function (e) { 失++; わけ = わけを(e); }).then(一つ);
        }
        return Promise.all([一つ(), 一つ(), 一つ()]).then(function () {
          道具.知らせ.出す(失 ? '入れられなかった日があったよ（' + 済 + '件入れた・' + 失 + '件だめ）' : 'カレンダーに入れたよ: ' + v.題.slice(0, 20) + (日々.length > 1 ? '（' + 日々.length + '日）' : ''));
          わけ = ''; return 読み直す(日々);
        }).then(function () { 仮足し = 仮足し.filter(function (z) { return ys.indexOf(z) < 0; }); 描く(0); });
      }
      function 繰り返しで入れる(v, r, 暦id) {
        var c = 暦.filter(function (z) { return z.id === 暦id; })[0] || {};
        var y = { 題: v.題, 時: v.始め, 終: v.終わり, 終日: !v.始め, 場: v.場所, 並: 0, id: '', 始ms: 0, 暦: 暦id, 色: 色(c.色), 日: v.日, 中: true };
        仮足し.push(y); 描く(0);
        return 道具.口.呼ぶ(道.予定を繰り返す, { 題: v.題, 日: v.日, 始め: v.始め, 終わり: v.終わり, 場所: v.場所, 暦: 暦id, 繰り返し: { 型: r.型, 間隔: r.間隔 || 1, 曜日: r.型 === '毎週' ? r.曜日 : [], 日: r.型 === '毎月' ? r.日 : 0, 期限: r.期限 || '', 回数: r.回数 || 0 } }, { ms: 30000 }).then(function (q) {
          if (!q || q.無 || q.済 === false) throw q || {};
          道具.知らせ.出す('繰り返しで入れたよ: ' + v.題.slice(0, 16) + '（' + 繰り返しの字(r) + '）');
          return 読み直す([v.日, 足す(v.日, 31), 足す(v.日, 62)]);
        }).catch(function (e) {
          var w = わけを(e);
          道具.知らせ.出す(/道|ない|許可|知らない|unknown/i.test(w) ? '繰り返しは、宿のサーバーの直し（愛莉）が済んだら使えるよ。1回分だけ入れておくね' : '繰り返しで入れられなかったよ（' + w + '）');
          if (/道|ない|許可|知らない|unknown/i.test(w)) return 入れる(v, [v.日], 暦id);
        }).then(function () { 仮足し = 仮足し.filter(function (z) { return z !== y; }); 描く(0); });
      }
      if (新) {
        部.ボタン(帯, { 字: 'カレンダーに入れる', 絵: '📅', 押す: function () {
          var v = 値を集める(); if (!v) return;
          if (!先) { 道具.知らせ.出す('入れるカレンダーがまだ読めていないよ。🔄 のあとでもう一度'); return; }
          紙を閉じる();
          if (繰) 繰り返しで入れる(v, 繰, 先); else 入れる(v, [v.日].concat(複数), 先);
        } });
      } else if (!書けない) {
        部.ボタン(帯, { 字: '保存', 絵: '💾', 押す: function () {
          var v = 値を集める(); if (!v) return;
          var d = { 暦: x.暦, id: x.id, 始ms: x.始ms }, 変 = false;
          if (v.題 !== x.題) { d.題 = v.題; 変 = true; }
          if (v.場所 !== x.場) { d.場所 = v.場所; 変 = true; }
          if (v.日 !== x.日 || v.始め !== (x.終日 ? '' : x.時) || v.終わり !== (x.終日 ? '' : x.終)) { d.時を直す = true; d.日 = v.日; d.始め = v.始め; d.終わり = v.始め ? v.終わり : ''; 変 = true; }
          紙を閉じる();
          if (複数.length) 入れる(v, 複数, x.暦); // 複数日: ほかの日にも同じ予定を入れる
          if (!変) return;
          var q = 鍵(x), y = {}; Object.keys(x).forEach(function (k) { y[k] = x[k]; });
          if (d.題) y.題 = d.題; if ('場所' in d) y.場 = d.場所;
          if (d.時を直す) { y.日 = d.日; y.時 = d.始め; y.終 = d.終わり; y.終日 = !d.始め; }
          y.中 = true; 仮[q] = y; 描く(0);
          道具.口.呼ぶ(道.予定を直す, d, { ms: 30000 }).then(function (r) {
            if (!r || r.無 || !r.済) throw r || {};
            道具.知らせ.出す('直したよ: ' + y.題.slice(0, 20));
            return 読み直す([x.日, y.日]);
          }).catch(function (e) { 道具.知らせ.出す('直せなかったよ（' + わけを(e) + '）'); }).then(function () { delete 仮[q]; 描く(0); });
        } });
        function 消す(全部) {
          var q = 鍵(x), y = {}; Object.keys(x).forEach(function (k) { y[k] = x[k]; }); y.消す = true;
          仮[q] = y; 紙を閉じる(); 描く(0);
          var d = { 暦: x.暦, id: x.id, 始ms: x.始ms }; if (全部) d.これから全部 = true;
          道具.口.呼ぶ(道.予定を消す, d, { ms: 30000 }).then(function (r) {
            if (!r || r.無 || !r.済) throw r || {};
            道具.知らせ.出す((全部 ? 'これからの分も全部消したよ: ' : '消したよ: ') + x.題.slice(0, 20));
            return 読み直す(全部 ? [x.日, 足す(x.日, 31), 足す(x.日, 62)] : [x.日]);
          }).catch(function (e) { 道具.知らせ.出す('消せなかったよ（' + わけを(e) + '）'); }).then(function () { delete 仮[q]; 描く(0); });
        }
        var 消 = 部.ボタン(帯, { 字: x.くり ? 'この日だけ消す' : '消す', 絵: '🗑', 形: '小', 押す: function () {
          if (消.getAttribute('data-確かめ') !== '1') { 消.setAttribute('data-確かめ', '1'); 消.querySelector('.部-ボの字').textContent = 'もう一度押すと消す'; return; }
          消す(false);
        } });
        if (x.くり) {
          var 全消 = 部.ボタン(帯, { 字: 'これからの全部を消す', 絵: '🗑', 形: '小', 押す: function () {
            if (全消.getAttribute('data-確かめ') !== '1') { 全消.setAttribute('data-確かめ', '1'); 全消.querySelector('.部-ボの字').textContent = 'もう一度押すと全部消す'; return; }
            消す(true);
          } });
        }
      }
      if (新) try { 題.focus(); } catch (z) {}
    }

    function 数える(b) { var n = 0; var y = b && b.予定; if (!y || typeof y !== 'object') return 0; Object.keys(y).forEach(function (c) { var d = y[c]; if (!d || typeof d !== 'object') return; Object.keys(d).forEach(function (k) { n += Array.isArray(d[k]) ? d[k].length : (d[k] ? 1 : 0); }); }); return n; }
    // ---- 読む: 控えはもう出ている。開いた月を裏で読む（1回目は 始め で暦の一覧と一緒に。同じ月は5分は読み直さない）
    function 読む(m, 強く) {
      m = m || 選.slice(0, 7);
      if (読み中[m]) return 読み中[m];
      if (!強く && 新しい[m] && Date.now() - 新しい[m] < 300000) return Promise.resolve();
      試した[m] = Date.now();
      var 初め = !暦.length;
      var 前の数 = 数える(月々[m]), 新しく = !!強く;
      読みの様子 = { 時: Date.now(), 月: m, 新しく: 新しく, 道: 初め ? '暦の始め' : '月の予定' };
      var p = (初め ? 道具.口.呼ぶ(道.暦の始め, { 月: m, 隠す: [] }, { ms: 30000, 新しく: 新しく }).then(function (r) {
        if (!r || r.無 || r.済 === false) throw r || {};
        if (!(r.暦 || []).length && 前の数) throw { わけ: 'カレンダーの一覧が空で届いた（前の予定のまま）' }; // 版12: 空の返事で手元の予定を消さない
        暦 = (r.暦 || []).map(function (c) { return { id: String(c && c.id || ''), 名: String(c && c.名 || ''), 色: String(c && c.色 || ''), 主: !!(c && c.主) }; }).filter(function (c) { return c.id && !出さない暦.test(c.id) && (見本で || !見本のid(c.id)); });
        return r.月の予定;
      }) : 道具.口.呼ぶ(道.月の予定, { 月: m, 暦: 暦.map(function (c) { return c.id; }) }, { ms: 30000, 新しく: 新しく })).then(function (r) {
        if (!r || r.無 || r.済 === false) throw r || {};
        // 版12（12-22 ケンジ「小窓でカレンダーの中身が消えた」）: 前は予定があった月に 空の返事が来たら、消さずに残して1回だけ門の写しを通さず読み直す
        if (前の数 && !数える(r)) { if (!強く) setTimeout(function () { 読む(m, true); }, 1500); throw { わけ: '予定が空で届いた（前の予定のまま・読み直し中）' }; }
        var b = { 頭: String(r.頭 || ''), 予定: {}, 時: Date.now() };
        if (!/^\d{4}-\d\d-\d\d$/.test(b.頭)) { var 一日 = m + '-01'; b.頭 = 足す(一日, -日に(一日).getDay()); }
        暦.forEach(function (c) { b.予定[c.id] = r.予定 && r.予定[c.id] || {}; });
        月々[m] = b; 新しい[m] = Date.now(); わけ = ''; 控えを書く();
        読みの様子.暦 = 暦.length; 読みの様子.件 = 数える(b); 読みの様子.済 = true;
        // 版15: 0件（カレンダーも0個のことも）で届いたら、門の写しが古いかもしれない。写しを通さずに1回だけ読み直す（10分に1回まで）
        if (!読みの様子.件 && !強く && Date.now() - (空の読み直し[m] || 0) > 600000) { 空の読み直し[m] = Date.now(); 暦 = []; setTimeout(function () { 読む(m, true); }, 300); } // 版16: カレンダーの一覧から取り直す
      }).catch(function (e) { わけ = わけを(e); 読みの様子.わけ = わけ; }).then(function () { delete 読み中[m]; 描く(0); });
      読み中[m] = p;
      return p;
    }
    setInterval(function () { if (!面.hidden && 型 !== '月' && !持ち && 紙.hidden) { var 線 = 盤.querySelector('.sd-暦の今'); if (線) 今の線(線); } }, 60000);
    描く(0);
    return { 読む: function () { 読む(); } };
  }

  // ---- 📝 ボード（本館の ホワイトボード と同じ: 書いたら1.5秒で Google ドキュメントへ。書きかけは端末に残す。ほかで書いたら5秒で入る）
  function ボードを作る(面) {
    面.classList.add('sd-板');
    var 様 = 部.様子(面, '');
    var 紙 = 要('textarea', 'sd-ボード sd-ボードの紙', 面);
    紙.placeholder = 'ここに書くと、そのままボードに残るよ（パソコンのボイスメモと同じドキュメント）';
    紙.setAttribute('aria-label', 'ボード'); 紙.setAttribute('data-マイクあり', '');
    var 下 = 部.帯(面); 下.classList.add('sd-ボードの下');
    // 版5（12-19 ケンジ「ホワイトボードにも宿のマイク」）: 下の帯の左に 🎤（入力欄の 声を付ける を借りる。字が入ると input が鳴って いつもどおり1.5秒でしまう）
    var 声 = null, マ = 部.マイク(下, { 押す: function () { if (!声) 声 = 道具.入力.声を付ける(紙, マ); 声.押す(); } }); マ.classList.add('sd-ボードのマ');
    // 版11（12-21 ケンジ「キーボードが出ていても下の帯が見えるように」「なるべく一列・字は削ってアイコンだけ・ボタンは部品で統一」「全消しが欲しい」）:
    //   下の帯は 紙の下に貼りつく（sticky）。ボタンはどれも 部品 の丸。📄 は リンク（a）をやめて丸ボタンに（小窓では外で開く）
    部.ボタン(下, { 絵: '📅', 形: '丸', 題: 'カレンダーにもどる', 押す: function () { 面を見せる(false); } }).classList.add('sd-ボードの戻');
    var リ = { href: '', hidden: true };
    var 開くボ = 部.ボタン(下, { 絵: '📄', 形: '丸', 題: 'ドキュメントで開く', 押す: function () { if (!リ.href) return; if (!(道具.小窓 && 道具.小窓.外で開く && 道具.小窓.外で開く(リ.href))) window.open(リ.href, '_blank', 'noopener'); } }); 開くボ.hidden = true;
    部.ボタン(下, { 絵: '🔄', 形: '丸', 題: '読み直す', 押す: function () { 読む(true); } });
    var 消した = null, 消した時計 = 0;
    var 消すボ = 部.ボタン(下, { 絵: '🧹', 形: '丸', 題: 'ぜんぶ消す（10秒は元に戻せる）', 押す: function () {
      if (消した != null) { 紙.value = 消した; 消した = null; clearTimeout(消した時計); 消すボの見た目(); 打った = Date.now(); し.書く('ボードの書きかけ', 紙.value); 見せる(); 予約する(1500); return; }
      if (!紙.value) return;
      消した = 紙.value; 紙.value = ''; 消すボの見た目(); 打った = Date.now(); し.書く('ボードの書きかけ', ''); 見せる(); 予約する(10500);
      clearTimeout(消した時計); 消した時計 = setTimeout(function () { 消した = null; 消すボの見た目(); }, 10000);
    } });
    function 消すボの見た目() { var e = 消すボ.querySelector('.部-ボの絵'); if (e) e.textContent = 消した != null ? '↩' : '🧹'; 消すボ.title = 消した != null ? '元に戻す' : 'ぜんぶ消す（10秒は元に戻せる）'; 消すボ.setAttribute('data-戻す', 消した != null ? '1' : ''); }
    var 時字 = 要('span', 'sd-ボードの時', 下);
    var 向こう帯 = 要('div', 'sd-ボードの向こう', 面); 向こう帯.hidden = true;
    var 今 = { 有: false, 文: '', 印: '', 更新: '' }, 動き = false, 予約 = 0, 打った = 0, わけ = '', 見張り中 = false, 見た = 0;
    var 控 = し.読む('ボードの控え', null), 書きかけ = し.読む('ボードの書きかけ', null);
    if (控 && typeof 控.文 === 'string') { 今.文 = 控.文; 今.印 = String(控.印 || ''); 今.更新 = String(控.更新 || ''); 今.有 = true; if (/^https:\/\/docs\.google\.com\//.test(控.リンク || '')) { リ.href = 控.リンク; リ.hidden = false; 開くボ.hidden = false; } }
    紙.value = typeof 書きかけ === 'string' ? 書きかけ : 今.文;
    function 書きかけか() { return 紙.value !== 今.文; }
    function 見せる() {
      時字.textContent = 今.更新 ? '🕒 ' + 今.更新 : '';
      様.textContent = 消した != null ? '全部消したよ。10秒のうちに ↩ で元に戻せるよ' : わけ ? わけ : 動き ? '保存しているよ…' : 書きかけか() ? '書きかけ（すぐ保存するよ）' : !今.有 ? '読んでいるよ…' : '';
    }
    function しまう() { し.書く('ボードの控え', { 文: 今.文, 印: 今.印, 更新: 今.更新, リンク: リ.hidden ? '' : リ.href }); し.書く('ボードの書きかけ', 書きかけか() ? 紙.value : null); }
    function 読む(強く) {
      return 道具.口.呼ぶ(道.ホワイトボード, { 作る: false }, { ms: 30000 }).then(function (r) {
        if (!r || r.無 || r.わけ) throw r || {};
        if (!r.有) { わけ = 'ボードのドキュメントがまだ無いよ'; return; }
        var 文 = String(r.文 || '').replace(/\n+$/, '');
        var 打ち中 = Date.now() - 打った < 3000 || 動き;
        if (/^https:\/\/docs\.google\.com\//.test(String(r.リンク || ''))) { リ.href = r.リンク; リ.hidden = false; 開くボ.hidden = false; }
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
    紙.addEventListener('input', function () { if (消した != null) { 消した = null; clearTimeout(消した時計); 消すボの見た目(); } 打った = Date.now(); し.書く('ボードの書きかけ', 紙.value); 見せる(); 予約する(1500); });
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

  面を見せる(false); // 前と同じく、始めにカレンダーとやることを出しておく
});
