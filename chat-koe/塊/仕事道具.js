// 仕事道具 版22（12-26 けんじ「パソコンの宿のカレンダーとかもスマホと同じ形にしてほしい」）: 版21 の下の形を、パソコン（マウス・広い画面・細くした窓）でも同じに。上の形はなくした
// 仕事道具 版21（12-25 けんじ「カレンダーの上のやつ全部下に。スマホだと下の方が触りやすい」「📝 と ＋ は、表示・非表示のボタンと同じ列に」）:
//   指で使う狭い画面（幅640px まで・pointer:coarse）では、頭の帯を盤の下へ。下の1段目 = 📝 ＋（動かない）＋ 見るカレンダーの札（横に流れる）、2段目 = ‹ 年月 ▾ › 今日 日/3日/週/月（1列・折り返さない）。
//   空いた分は盤が上へ広がる。「年月 ▾」の小さな暦は上へ開く。予定の紙は上のはしから。パソコン（マウス・広い画面）は今までどおり上。部品は同じ物を置き場だけ動かす（作り直さない）
// 仕事道具 版19（12-23 けんじ「ホワイトボードとメモ、2ついらない。オフラインのメモも必要」）: ホワイトボード1つに。電波がなくても書けて、つながったら自分で送る・ぶつかったら行ごとに合わせて両方残す・前のメモは 🗒 から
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
土台.塊を登録({ 名前: '仕事道具', 版: 'v25', 道具: ['席', '画面', '口', '部品', '知らせ', 'しまう', '入力', 'マイク', '小窓', '鍵', '掲示板'], 席: 'ページ', 聞く: ['メモに足す', '暦に入った'], 出す: ['前のメモを聞く'] }, function (道具) {
  var 部 = 道具.部品, 要 = 部.要, 道 = 道具.道, し = 道具.しまう;
  // 版6（12-19 ケンジ「タスクは下に表示してくれたんだね。使い易いからそのまま。タブも消してカレンダーに統合」「ホワイトボードは出ないまま」）:
  //   札（タブ）はやめて、1枚に カレンダー → その下に やること。📝 ボードは カレンダーの頭の 📝 から開く（ボードの下の帯の 📅 で戻る）
  var 札々 = ['📅 予定', '✅ やること', '📝 ボード'];
  var 今 = null, 読んだ = {}, 読み = {}, ボードを見る = false;
  // 12-27: カレンダーとホワイトボードは1枚の窓の2つの面。所 = どちらの面か（1つに重ねた時の札と、‹ 戻る が見る）
  var 箱 = 道具.席.ページ({ 名前: '仕事道具', 絵: '🧰', 所: '', 場所: { 今: function () { return ボードを見る ? 'ボード' : ''; }, へ: function (k) { 面を見せる(k === 'ボード'); } }, 見えた: function () { 面を見せる(ボードを見る); } });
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
  // ほかの塊が カレンダー・やることに書いた（合図 暦に入った）。まだ一度も開いていない面は、開いた時に読むので何もしない
  道具.掲示板.聞く(道具.合図.暦に入った, function (d) { (d && Array.isArray(d.品) ? d.品 : []).forEach(function (x) { var n = x && x.種 === '予定' ? '📅 予定' : x && x.種 === 'やること' ? '✅ やること' : ''; if (n && 読んだ[n]) 読み[n].読.入った(x); }); });
  // 版14（12-22 ケンジ「ボイスメモは分離させようかな。別でマスコットメニューに出して」）: ボード（パソコンのボイスメモと同じドキュメント）を
  //   メニューの1つの品としても出す。押すと仕事道具をボードの面で開く（カレンダーの頭の 📝 からも今までどおり）。書いた分はそのまま
  道具.席.メニュー({ 名前: 'ボード', 見出し: 'ボイスメモのボード', 絵: '📝', 頁: '仕事道具', 所: 'ボード', 押す: function () { ボードを見る = true; 道具.画面.ページを見せる('仕事道具'); 面を見せる(true); } });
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
    var 読み中 = null, わけ = '';
    var 編 = null, 描き待ち = false, 触った = {}, いつもの = '@default'; // 編 = 書き直している行。触った = id → この端末で足した・直した時（それより前に聞き始めた一覧で 上書きしない）。いつもの = 宿から足した物が入るリスト（足した返事にはリストの id が無い）
    function 書いておく() { if (一覧) し.書く('やること', { や: 一覧.filter(function (t) { return 中々[t.id] !== '足し中'; }), 時: Date.now() }); し.書く('済んだやること', 済々.slice(0, 20)); }
    function 日の字(s) { var m = /^(\d{4})-(\d\d)-(\d\d)/.exec(String(s || '')); return m ? (+m[2]) + '/' + (+m[3]) : ''; }
    function 過ぎたか(s) { var m = /^(\d{4}-\d\d-\d\d)/.exec(String(s || '')); if (!m) return false; var d = new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10); return m[1] < d; }
    function 描く() {
      var 並 = 一覧 || [];
      やの頭を描く(一覧 ? 並.length : null);
      if (編) { 描き待ち = true; return; } // 書き直している間は 行を作り直さない（打っている字とカーソルが消えるため）。終わったら描く
      描き待ち = false; 列.innerHTML = ''; 済列.innerHTML = '';
      var 字 = わけ ? (一覧 ? '新しい分を読めなかったよ（' + わけ + '）。前の分を出しているよ' : '読めなかったよ（' + わけ + '）。🔄 でもう一度') : 読み中 && !一覧 ? '読んでいるよ…' : !並.length ? 'やることはないよ🌸' : '';
      様.textContent = 字;
      並.forEach(function (t) { 列.appendChild(行を作る(t)); });
      済見.hidden = !済々.length;
      済々.slice(0, 20).forEach(function (t) {
        var r = 要('div', 'sd-行', 済列); r.setAttribute('data-済', '1'); if (t.中) r.setAttribute('data-中', '済ませ中');
        var b = 要('button', 'sd-箱', r, '✓'); b.type = 'button'; b.setAttribute('aria-label', 'やることに戻す: ' + t.題);
        b.onclick = function () { 戻す(t); };
        要('span', 'sd-行の題', r, t.題);
      });
    }
    // 版23（12-26 けんじ「やることは入れたあとも編集できるように。押したら直接編集できる感じ」）: 題か期日を押すと、その行がそのまま書く欄になる。決めるのは 決める・完了キー・ほかの所を押した時。Esc で元のまま
    function 行を作る(t) {
      var r = 要('div', 'sd-行'); if (中々[t.id]) r.setAttribute('data-中', 中々[t.id]);
      var b = 要('button', 'sd-箱', r, ''); b.type = 'button'; b.setAttribute('aria-label', '完了にする: ' + t.題);
      b.onclick = function () { if (編) 編を終える(true); 済ませる(t); };
      if (編 && 編.t === t) return r;
      var 題 = 要('span', 'sd-行の題', r, t.題); 題.setAttribute('role', 'button'); 題.tabIndex = 0; 題.setAttribute('aria-label', '書き直す: ' + t.題);
      題.onclick = function () { 編める(t, r, false); }; 題.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); 編める(t, r, false); } };
      var 日 = 日の字(t.期日); if (日) { var e = 要('span', 'sd-行の日', r, 日); if (過ぎたか(t.期日)) e.setAttribute('data-過ぎ', '1'); e.onclick = function () { 編める(t, r, true); }; }
      return r;
    }
    function 編める(t, 前の行, 日から) {
      if (編) 編を終える(true); if (中々[t.id] === '済ませ中' || (一覧 || []).indexOf(t) < 0) return;
      編 = { t: t }; var r = 編.行 = 行を作る(t); r.setAttribute('data-編', '1');
      var 字 = 編.字 = 要('textarea', 'sd-行の欄', r); 字.rows = 1; 字.maxLength = 200; 字.value = t.題; 字.enterKeyHint = 'done'; 字.setAttribute('aria-label', 'やることを書き直す');
      var 日 = 編.日 = 要('input', 'sd-行の期日', r); 日.type = 'date'; 日.value = t.期日 || ''; 日.setAttribute('aria-label', '期日（なくてもいい）');
      var 決 = 要('button', 'sd-行の決', r, '決める'); 決.type = 'button'; 決.onclick = function () { 編を終える(true); };
      function 高さ() { 字.style.height = 'auto'; 字.style.height = 字.scrollHeight + 'px'; }
      字.oninput = 高さ;
      r.addEventListener('keydown', function (e) { if (e.isComposing) return; if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') { e.preventDefault(); 編を終える(true); } else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); 編を終える(false); } });
      r.addEventListener('focusout', function () { setTimeout(function () { var a = document.activeElement; if (編 && 編.行 === r && document.hasFocus() && !r.contains(a) && !(a && a.closest && a.closest('.dm-玉'))) 編を終える(true); }, 120); }); // 日にちの紙を開いた時・よそのアプリへ行った時・🎤 を押した時は 書きかけのまま
      前の行.replaceWith(r); 高さ();
      if (日から) { 日.focus(); try { 日.showPicker(); } catch (e) { } } else { 字.focus(); 字.setSelectionRange(字.value.length, 字.value.length); }
    }
    function 編を終える(残す) {
      var e = 編; if (!e) return; 編 = null;
      var t = e.t, 題 = e.字.value.replace(/\s*\n+\s*/g, ' ').trim().slice(0, 200), 日 = e.日.validity && e.日.validity.badInput ? t.期日 || '' : /^\d{4}-\d\d-\d\d$/.test(e.日.value) ? e.日.value : '';
      if (残す && 題 && (題 !== t.題 || 日 !== (t.期日 || ''))) 直す(t, 題, 日);
      if (e.行.isConnected) e.行.replaceWith(行を作る(t)); // ここの1行だけ替える。ほかの行を今作り直すと、いま押している所が消える
      if (描き待ち) setTimeout(function () { if (描き待ち) 描く(); }, 400);
    }
    function 直す(t, 題, 日) {
      var 元 = { 題: t.題, 期日: t.期日 || '' }, 前 = t.待ち, d = {}; if (題 !== 元.題) d.題 = 題; if (日 !== 元.期日) d.期日 = 日;
      t.題 = 題; t.期日 = 日; 中々[t.id] = 中々[t.id] || '直し中';
      var p = (前 || Promise.resolve()).then(function () {
        中々[t.id] = '直し中'; d.id = t.id; d.リスト = t.リスト || いつもの; return 道具.口.呼ぶ(道.やることを直す, d, { ms: 30000 });
      }).then(function (r) {
        if (r && r.道がない) throw { わけ: '宿の受け口がまだ古いよ。新しくなったら直せるよ' };
        if (!r || r.無 || !r.済) throw r || {};
      }).catch(function (e) {
        if (t.題 === 題) t.題 = 元.題; if (t.期日 === 日) t.期日 = 元.期日;
        道具.知らせ.出す('直せなかったよ（' + わけを(e) + '）。元に戻したよ');
      }).then(function () { if (t.待ち === p) { delete 中々[t.id]; t.待ち = null; } 触った[t.id] = Date.now(); 書いておく(); 描く(); return t; });
      t.待ち = p;
    }
    document.addEventListener('visibilitychange', function () { if (document.hidden && 編) 編を終える(true); });
    // ほかの塊が書いた分（チャットの「✓ 入れたよ」・お土産）を、読み直しを待たずに出す
    function 入った(x) {
      var 待ち = 読み中 || Promise.resolve();
      if (x.id && 一覧 && !一覧.some(function (t) { return t.id === String(x.id); })) { 一覧 = [{ id: String(x.id), 題: String(x.題).slice(0, 200), リスト: '', 期日: x.日 || '' }].concat(一覧); 触った[x.id] = Date.now(); 書いておく(); 描く(); }
      else 待ち.then(function () { return 読む(); });
    }
    function わけを(e) { return String(e && (e.わけ || e.message) || e || '').slice(0, 60) || '返事が空'; }
    function 読む() {
      if (読み中) return 読み中; わけ = ''; var 始 = Date.now();
      読み中 = 道具.口.呼ぶ(道.やることの一覧, {}, { ms: 30000 }).then(function (r) {
        if (!r || r.無 || !Array.isArray(r.やること)) throw r || {};
        var 来た = r.やること.filter(function (t) { return t && t.id && t.題; }).map(function (t) { return { id: String(t.id), 題: String(t.題).slice(0, 200), リスト: t.リスト || '', 期日: t.期日 || t.期限 || '' }; });
        var 済の鍵 = {}; 済々.forEach(function (t) { 済の鍵[t.id] = 1; });
        // まだ裏で動いている物・聞いている間に足した物と直した物は、手元の分をそのまま残す。完了に移したものは、サーバーがまだ残していても出さない
        var 手元 = {}, 来たid = {}; (一覧 || []).forEach(function (t) { if (中々[t.id] || (触った[t.id] || 0) >= 始 || (編 && 編.t === t)) 手元[t.id] = t; }); 来た.forEach(function (t) { 来たid[t.id] = 1; });
        一覧 = (一覧 || []).filter(function (t) { return 手元[t.id] && !来たid[t.id]; }).concat(来た.filter(function (t) { return !済の鍵[t.id]; }).map(function (t) { var h = 手元[t.id]; if (h && !h.リスト) h.リスト = t.リスト; return h || t; }));
        書いておく();
      }).catch(function (e) { わけ = わけを(e); }).then(function () { 読み中 = null; 描く(); });
      描く(); return 読み中;
    }
    function 済ませる(t) {
      if (中々[t.id] === '済ませ中') return;
      var 足し待ち = t.待ち;
      中々[t.id] = '済ませ中';
      一覧 = (一覧 || []).filter(function (x) { return x !== t; });
      var 済 = { id: t.id, 題: t.題, リスト: t.リスト, 期日: t.期日 || '', 時: Date.now(), 中: true };
      済々.unshift(済); 描く();
      (足し待ち || Promise.resolve(t)).then(function () {
        return 道具.口.呼ぶ(道.やることを済ませる, { id: t.id, リスト: t.リスト || いつもの }, { ms: 30000 });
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
        if (本) { t.id = String(本); if (r.リスト || (r.やること && r.やること.リスト)) t.リスト = r.リスト || r.やること.リスト; 触った[t.id] = Date.now(); }
        t.待ち = null; 書いておく(); 描く();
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
    return { 読む: 読む, 入った: 入った };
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
    var 見出しの年 = 要('span', 'sd-暦の見出しの年', 見出し), 見出しの月 = 要('span', 'sd-暦の見出しの月', 見出し); // 版21: とても狭い時は 年を隠して1列に入れる（字は今までどおり「2026年12月」）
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
    var 道具帯 = 要('span', 'sd-暦の道具', 頭); // 版21: 📝 と ＋ は1組で動かす（パソコン = 頭の右はし・スマホ = 下の1段目の左はし）
    var ボのボ = 要('button', 'sd-暦のボ', 道具帯, '📝'); ボのボ.type = 'button'; ボのボ.setAttribute('aria-label', 'ホワイトボードを開く'); ボのボ.title = 'ホワイトボード';
    ボのボ.onclick = function () { 面を見せる(true); };
    var 足すボ = 要('button', 'sd-暦の足す', 道具帯, '＋'); 足すボ.type = 'button'; 足すボ.setAttribute('aria-label', '予定を足す');
    足すボ.onclick = function () { var d = new Date(), n = Math.min(23 * 60, (d.getHours() + 1) * 60); 予定の紙(null, 選 < 今日() ? 今日() : 選, 選 === 今日() ? n : Math.max(9, 見る時.始) * 60); };
    var 様 = 要('div', 'sd-暦の様', 面); 様.hidden = true;
    var 盤 = 要('div', 'sd-暦の盤', 面); 盤.setAttribute('data-払いなし', '');
    // 版17（12-22 ケンジ「カレンダーの表示・非表示もここで。やることの上」）: 見るカレンダーの1列。「年月 ▾」の中の丸と同じ決まり（予定の隠す暦）を使う
    var 下一 = 要('div', 'sd-暦の下一', 面); 下一.setAttribute('data-払いなし', ''); // 版21: 盤の下の1段目（見るカレンダーの札。スマホでは 📝 ＋ もここ）
    var 切り = 要('div', 'sd-暦の切り', 下一); 切り.hidden = true; 切り.setAttribute('data-払いなし', '');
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
    // 版22（12-26 けんじ「パソコンの宿のカレンダーとかもスマホと同じ形にしてほしい」）: どの画面でも 頭の帯は盤の下（版21 は指で使う狭い画面だけだった）。
    //   2段目が1列に入るかは 画面の幅でなく この面の幅で見る（パソコンは窓を細くできる）: 344px より細い = 年を隠す、290px より細い = 折り返してよい
    面.setAttribute('data-下', ''); 下一.insertBefore(道具帯, 切り); 面.insertBefore(頭, 選び);
    function 幅を見る() { var w = 面.clientWidth; if (!w) return; 面.toggleAttribute('data-細い', w < 344); 面.toggleAttribute('data-とても細い', w < 290); }
    if (window.ResizeObserver) new ResizeObserver(幅を見る).observe(面); else window.addEventListener('resize', 幅を見る);
    幅を見る();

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
      var d0 = 日に(選); 見出しの年.textContent = d0.getFullYear() + '年'; 見出しの月.textContent = (d0.getMonth() + 1) + '月';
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

    // 版23（12-26 けんじ「予定はいらないっぽい」→「数分待つみたい」）: チャットの札から入れた予定が、開いているカレンダーに最大5分出なかった（同じ月は5分は読み直さないため）。入ったと聞いたら すぐ出して、その月だけ読み直す
    function 入った(x) {
      var m = String(x.日 || '').slice(0, 7), c = 暦.filter(function (z) { return z.id === x.暦; })[0]; if (!m || (!月々[m] && m !== 選.slice(0, 7))) return; // まだ開いていない月は、めくった時に読む
      var y = x.あった || !c ? null : { 題: x.題, 時: x.始め || '', 終: x.終わり || '', 終日: !x.始め, 場: x.場所 || '', 並: 0, id: '', 始ms: 0, 暦: x.暦, 色: 色(c.色), 日: x.日, 中: true };
      if (y) { 仮足し.push(y); 描く(0); }
      (読み中[m] || Promise.resolve()).then(function () { return 読み直す([x.日]); }).then(function () { if (y) { 仮足し = 仮足し.filter(function (z) { return z !== y; }); 描く(0); } }); // 今聞いている分は 入れる前の中身かもしれないので、終わってから聞き直す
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
      // 版21: 頭は下にあるので、頭のすぐ上から 上へ開く（画面の外へ出ない。高さは 頭より上の空きまで・620px まで）
      選び.style.bottom = Math.max(0, 面.clientHeight - 頭.offsetTop) + 'px'; 選び.style.maxHeight = Math.max(160, Math.min(620, 頭.offsetTop - 4)) + 'px';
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
    // ---- ジャンル（= どのカレンダーに入っているか）。版25（12-28 頼まれた事: 入れたあとでも変えたい）: 予定を開いて札を押すだけ。Google の「移す」なので メモ・お知らせ・繰り返しはそのまま
    //   札を出すのは 宿の口（日々の口 hibi-17 から）が「移せる」と言った予定だけ。口が古い間・人が作った予定・見るだけのカレンダーは、今までどおり名前だけ
    //   すぐ出すために 移し先の一覧は端末に覚える。口が古いと分かったら10分は聞かない
    var 移し先の鍵 = 見本で ? '予定の移し先/見本' : '予定の移し先', 移し先 = し.読む(移し先の鍵, null), 道なし = 0, 事情 = {}, 移し中 = null;
    function 暦の(id) { return 暦.filter(function (c) { return c.id === id; })[0] || {}; }
    function 先の(id) { return (Array.isArray(移し先) ? 移し先 : []).filter(function (c) { return c && c.id === id; })[0]; }
    function 移し終えたら(f) { if (移し中) 移し中.then(f); else f(); }
    // 札の並び（足す時・開いた時の両方がこれ）。押す(c, 塗る)
    function ジャンルの札(親, 並, 今の, 押す) {
      var 帯 = 要('div', 'sd-暦の先', 親); 帯.setAttribute('data-眺める', ''); 帯.setAttribute('role', 'group'); 帯.setAttribute('aria-label', 'ジャンル');
      function 塗る(id) { [].forEach.call(帯.children, function (z, i) { z.setAttribute('aria-pressed', 並[i].id === id ? 'true' : 'false'); }); }
      並.forEach(function (c) { var b = 要('button', 'sd-暦の先ボ', 帯, c.名 || 'カレンダー'); b.type = 'button'; b.style.setProperty('--色', 色(c.色)); b.onclick = function () { 押す(c, 塗る); }; });
      塗る(今の); return 帯;
    }
    // 手元の月から月へ移す（繰り返しは同じ id の全部）。返すのは 元に戻す関数。もう移っている分は 元の方を捨てるだけ
    function 手元で移す(id, 元, 先) {
      var 動 = [];
      Object.keys(月々).forEach(function (m) {
        var y = 月々[m] && 月々[m].予定; if (!y || !y[元] || !y[先]) return;
        Object.keys(y[元]).forEach(function (k) {
          y[元][k] = (y[元][k] || []).filter(function (z) {
            if (String(z.id || '') !== id) return true;
            var 列 = y[先][k] = y[先][k] || [], 有 = 列.some(function (w) { return w.id === z.id && w.始ms === z.始ms; }); if (!有) 列.push(z);
            動.push([y, k, z, 有]); return false;
          });
        });
      });
      return function () { 動.forEach(function (a) { var y = a[0], k = a[1]; if (!a[3]) y[先][k] = (y[先][k] || []).filter(function (w) { return w !== a[2]; }); (y[元][k] = y[元][k] || []).push(a[2]); }); };
    }
    function 予定を移す(x, 先) { // 画面はすぐ変える。だめなら元に戻して わけを返す（'' = 移った）
      var 元 = x.暦, 元色 = x.色, 戻す = 手元で移す(x.id, 元, 先), 人も = !!((先の(元) || {}).人 || (先の(先) || {}).人);
      x.暦 = 先; x.色 = 色(暦の(先).色); 描く(0); 事情[x.id] = null;
      var p = 移し中 = 道具.口.呼ぶ(道.予定を移す, { 暦: 元, id: x.id, 先: 先, 全部: !!x.くり, 人も: 人も }, { ms: 45000 }).then(function (r) {
        if (!r || r.無 || !r.済) throw r && r.道がない ? { わけ: '宿の受け口がまだ古いよ' } : r || {};
        return '';
      }).catch(function (e) { 戻す(); x.暦 = 元; x.色 = 元色; 描く(0); return わけを(e) || '分からない'; });
      p.then(function (わけ) {
        if (移し中 === p) 移し中 = null;
        if (x.くり) Object.keys(月々).forEach(function (m) { 新しい[m] = 0; });
        return 読み直す([x.日]).then(function () { if (!わけ) { 手元で移す(x.id, 元, 先); 控えを書く(); 描く(0); } }); // 読み直しが 移す前の中身で届くことがあるので、もう1回そろえる
      }).catch(function () { });
      return p;
    }
    function ジャンルの段(段, x) {
      var 前の = '', 字 = '', 聞く = null, 済みの = false; // 前の = 元に戻す先・字 = 下の1行・聞く = 確かめている先
      function 名(id) { return 暦の(id).名 || 'カレンダー'; }
      function 並び() { return 暦.filter(function (c) { return c.id === x.暦 || 先の(c.id); }); }
      function 描() {
        段.textContent = ''; var 事 = 事情[x.id], 並 = 並び(), 出す = 先の(x.暦) && 並.length > 1 && !(事 && !事.移せる);
        if (!出す) {
          var 行 = 要('div', 'sd-暦の全文の行', 段), 丸 = 要('span', 'sd-暦の切りの丸', 行); 丸.style.setProperty('--色', 色(暦の(x.暦).色)); 行.appendChild(document.createTextNode(' ' + 名(x.暦)));
          if (事 && 事.わけ) 要('div', 'sd-暦の薄い', 段, 'ジャンルは変えられないよ（' + 事.わけ + '）'); return;
        }
        要('div', 'sd-暦の欄の名', 段, '🏷 ジャンル（押すと変わる）');
        var 帯 = ジャンルの札(段, 並, x.暦, function (c) { if (移し中 || c.id === x.暦) { 聞く = null; 描(); return; } if (わけたち(c.id).length) { 聞く = c.id; 描(); } else 移す(c.id); });
        if (移し中) 帯.setAttribute('aria-busy', 'true');
        if (聞く) {
          わけたち(聞く).forEach(function (s) { 要('div', 'sd-暦の薄い', 段, s); });
          var 聞帯 = 部.帯(段); 部.ボタン(聞帯, { 字: '「' + 名(聞く) + '」に移す', 絵: '✓', 形: '小', 押す: function () { 移す(聞く); } }); 部.ボタン(聞帯, { 字: 'やめる', 形: '小', 押す: function () { 聞く = null; 描(); } });
        } else if (字) {
          var 下 = 部.帯(段); 要('span', 'sd-暦の薄い', 下, 字);
          if (前の && !移し中) 部.ボタン(下, { 字: '元に戻す', 絵: '↩', 形: '小', 押す: function () { 移す(前の, true); } });
        }
      }
      function わけたち(先) { // 押す前に確かめる事（無ければ すぐ移す）
        var 事 = 事情[x.id] || {}, 出 = [];
        if (x.くり || 事.くり) 出.push('🔁 繰り返しの予定だから、前の分もこれからの分も 全部まとめて移るよ');
        if ((先の(先) || {}).人) 出.push('👤「' + 名(先) + '」は ほかの人のカレンダー。移すと、その人の予定表にも出るよ');
        if ((先の(x.暦) || {}).人) 出.push('👤「' + 名(x.暦) + '」は ほかの人のカレンダー。移すと、その人の予定表から消えるよ');
        if (事.客) 出.push('✉️ 招いた人が ' + 事.客 + '人いるよ。お知らせのメールは送らないよ');
        return 出;
      }
      function 移す(先, 戻しで) {
        var 元 = x.暦; if ((事情[x.id] || {}).くり) x.くり = true;
        聞く = null; 前の = ''; 字 = '「' + 名(先) + '」に変えているよ…'; var p = 予定を移す(x, 先); 描();
        p.then(function (わけ) {
          var 隠 = 隠す.indexOf(先) >= 0 ? '（今は隠しているから、カレンダーには出ないよ）' : '';
          字 = わけ ? '変えられなかったよ（' + わけ + '）。元のままだよ' : 戻しで ? '「' + 名(先) + '」に戻したよ' + 隠 : '「' + 名(先) + '」に変えたよ' + 隠; 前の = わけ || 戻しで ? '' : 元;
          if (!段.isConnected || わけ) 道具.知らせ.出す((x.題 || '').slice(0, 16) + ': ' + 字);
          if (段.isConnected) setTimeout(描, 0);
        });
      }
      描();
      if (/@group\.v\.calendar\.google\.com$/.test(x.暦) || !x.id || 事情[x.id] || 移し中 || Date.now() - 道なし < 600000) return;
      道具.口.呼ぶ(道.予定の移し先, { 暦: x.暦, id: x.id, 始ms: x.始ms }, { ms: 30000 }).then(function (r) {
        if (r && r.道がない) { 道なし = Date.now(); return; }
        if (!r || r.無 || !Array.isArray(r.先)) throw r || {};
        移し先 = r.先.map(function (c) { return { id: String(c && c.id || ''), 人: !!(c && c.人) }; }); し.書く(移し先の鍵, 移し先); 事情[x.id] = r.予定 || null;
        if (!移し中 && !字 && !聞く) 描(); // 押したあとに届いた分で、押した結果の字を消さない
      }).catch(function (e) { if (!移し先 && 段.isConnected) 要('div', 'sd-暦の薄い', 段, 'ジャンルを変える用意が まだできていないよ（' + わけを(e) + '）'); }); // 一覧を覚えていれば そのまま（押した時に わけが出る）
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
        if (暦の名) ジャンルの段(要('div', '', 全), x);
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
      if (新 && 書.length > 1) ジャンルの札(紙, 書, 先, function (c, 塗る) { 先 = c.id; し.書く('予定の入れ先', c.id); 塗る(c.id); });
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
          紙を閉じる(); 移し終えたら(function () { // ジャンルを変えている間に押したら、終わってから（入っているカレンダーが変わるため）
          d.暦 = x.暦;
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
          });
        } });
        function 消す(全部) { 紙を閉じる(); 移し終えたら(function () { 消しに行く(全部); }); }
        function 消しに行く(全部) {
          var q = 鍵(x), y = {}; Object.keys(x).forEach(function (k) { y[k] = x[k]; }); y.消す = true;
          仮[q] = y; 描く(0);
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
    // 版20（12-24 けんじ「読み込みをとにかく極力早く」）: カレンダーを見ている間に、まだ一度も読んでいない となりの月を1回ずつ先に読んでおく（めくった時にすぐ出る。控えに残るので、次からは聞かない）
    var となり針 = 0;
    function となりを先に() {
      clearTimeout(となり針); となり針 = setTimeout(function () {
        var m = 選.slice(0, 7); if (!面.offsetParent || !暦.length || !月々[m]) return;
        [1, -1].forEach(function (n) { var k = 月ずらす(m, n); if (!月々[k] && !読み中[k] && Date.now() - (試した[k] || 0) > 600000) 読む(k, false, true); });
      }, 1200);
    }
    function 読む(m, 強く, 静か) { // 静か = となりの月の先読み（様子・わけ・0件の読み直しに さわらない）
      m = m || 選.slice(0, 7);
      if (読み中[m]) return 読み中[m];
      if (!強く && 新しい[m] && Date.now() - 新しい[m] < 300000) { if (!静か) となりを先に(); return Promise.resolve(); }
      試した[m] = Date.now();
      var 初め = !暦.length;
      var 前の数 = 数える(月々[m]), 新しく = !!強く;
      var 様 = { 時: Date.now(), 月: m, 新しく: 新しく, 道: 初め ? '暦の始め' : '月の予定' }; if (!静か) 読みの様子 = 様;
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
        月々[m] = b; 新しい[m] = Date.now(); if (!静か) わけ = ''; 控えを書く();
        様.暦 = 暦.length; 様.件 = 数える(b); 様.済 = true; if (静か) return;
        // 版15: 0件（カレンダーも0個のことも）で届いたら、門の写しが古いかもしれない。写しを通さずに1回だけ読み直す（10分に1回まで）
        if (!様.件 && !強く && Date.now() - (空の読み直し[m] || 0) > 600000) { 空の読み直し[m] = Date.now(); 暦 = []; setTimeout(function () { 読む(m, true); }, 300); } // 版16: カレンダーの一覧から取り直す
        となりを先に();
      }).catch(function (e) { if (静か) return; わけ = わけを(e); 様.わけ = わけ; }).then(function () { delete 読み中[m]; 描く(0); });
      読み中[m] = p;
      return p;
    }
    setInterval(function () { if (!面.hidden && 型 !== '月' && !持ち && 紙.hidden) { var 線 = 盤.querySelector('.sd-暦の今'); if (線) 今の線(線); } }, 60000);
    描く(0);
    return { 読む: function () { 読む(); }, 入った: 入った };
  }

  // ---- 📝 ボード（本館の ホワイトボード と同じ: 書いたら1.5秒で Google ドキュメントへ。ほかで書いたら5秒で入る）
  // 版19（12-23 けんじ「ホワイトボードとメモ、2ついらない」「オフラインのメモも必要」）: ホワイトボード1つに。
  //   ・書いた字は打つそばから端末に残し、送れるまで消さない。電波がもどった時・宿を開いた時に、ボードを開いていなくても自分で送る（だめなら 15秒〜5分おき）
  //   ・送る間にドキュメントが変わっていたら 上書きせず、行ごとに合わせて両方残す。同じ所を両方で直した時は、向こうの行・こっちの行の順に並べる
  //   ・前のメモ（塊 書く の紙）は 🗒 から読むだけ。押した1枚だけボードに足す。長い録音・前の録音も 🗒 の中から
  // 合わせ:始め（3つの字の合わせ。もと・こっち・向こう → { 文, 重 }。重 = 同じ所を両方が直した）
  function 行々に(t) { t = String(t || ''); return t === '' ? [] : t.split('\n'); }
  function ちがう所(a, b) { // a → b の直し [{始, 終, 行}]（始〜終 は a の行）
    var 頭 = 0, 尻 = 0, 出 = []; while (頭 < a.length && 頭 < b.length && a[頭] === b[頭]) 頭++;
    while (尻 < a.length - 頭 && 尻 < b.length - 頭 && a[a.length - 1 - 尻] === b[b.length - 1 - 尻]) 尻++;
    var n = a.length - 頭 - 尻, m = b.length - 頭 - 尻, i, j; if (!n && !m) return 出;
    if (!n || !m || n * m > 1e6) return [{ 始: 頭, 終: 頭 + n, 行: b.slice(頭, 頭 + m) }];
    var 表 = []; for (i = n; i >= 0; i--) { 表[i] = new Uint32Array(m + 1); if (i < n) for (j = m - 1; j >= 0; j--) 表[i][j] = a[頭 + i] === b[頭 + j] ? 表[i + 1][j + 1] + 1 : Math.max(表[i + 1][j], 表[i][j + 1]); }
    var 今の = null; i = j = 0; function 開く() { if (!今の) { 今の = { 始: 頭 + i, 終: 頭 + i, 行: [] }; 出.push(今の); } }
    while (i < n || j < m) {
      if (i < n && j < m && a[頭 + i] === b[頭 + j]) { i++; j++; 今の = null; }
      else if (j >= m || (i < n && 表[i + 1][j] >= 表[i][j + 1])) { 開く(); i++; 今の.終 = 頭 + i; }
      else { 開く(); 今の.行.push(b[頭 + j]); j++; }
    }
    return 出;
  }
  function 続きにあるか(長, 短) { if (!短.length) return true; for (var i = 0; i + 短.length <= 長.length; i++) { for (var j = 0; j < 短.length && 長[i + j] === 短[j]; j++); if (j === 短.length) return true; } return false; }
  function 両方残す(こ, む) { // 同じ所: 片方がもう片方をふくんでいれば長い方。ちがえば 向こう → こっち（前と後ろの同じ行は1回だけ）
    if (続きにあるか(こ, む)) return こ; if (続きにあるか(む, こ)) return む;
    var 頭 = 0, 尻 = 0, 短 = Math.min(こ.length, む.length); while (頭 < 短 && こ[頭] === む[頭]) 頭++; while (尻 < 短 - 頭 && こ[こ.length - 1 - 尻] === む[む.length - 1 - 尻]) 尻++;
    return む.slice(0, む.length - 尻).concat(こ.slice(頭));
  }
  function 三つを合わせる(もと, こっち, 向こう) {
    if (こっち === 向こう || 向こう === もと) return { 文: こっち, 重: false }; if (こっち === もと) return { 文: 向こう, 重: false };
    var a = 行々に(もと), 並 = ちがう所(a, 行々に(こっち)).map(function (x) { x.側 = 0; return x; }).concat(ちがう所(a, 行々に(向こう)).map(function (x) { x.側 = 1; return x; }));
    並.sort(function (x, y) { return x.始 - y.始 || x.終 - y.終 || y.側 - x.側; });
    var 出 = [], 位 = 0, 重 = false, i = 0;
    while (i < 並.length) {
      var 組 = [並[i]], 始 = 並[i].始, 終 = 並[i].終; i++;
      while (i < 並.length && (並[i].始 < 終 || (並[i].始 === 始 && 並[i].終 === 始 && 終 === 始))) { 終 = Math.max(終, 並[i].終); 組.push(並[i]); i++; }
      出 = 出.concat(a.slice(位, 始)); 位 = 終;
      var 形 = [0, 1].map(function (側) { var r = [], p = 始, 有 = false; 組.forEach(function (x) { if (x.側 !== 側) return; 有 = true; r = r.concat(a.slice(p, x.始), x.行); p = x.終; }); return 有 ? r.concat(a.slice(p, 終)) : null; });
      if (!形[0] || !形[1]) 出 = 出.concat(形[0] || 形[1]);
      else { if (始 < 終 && 形[0].join('').trim() && 形[1].join('').trim() && 形[0].join('\n') !== 形[1].join('\n')) 重 = true; 出 = 出.concat(両方残す(形[0], 形[1])); }
    }
    return { 文: 出.concat(a.slice(位)).join('\n'), 重: 重 };
  }
  function へだたり(a, b) { return ちがう所(行々に(a), 行々に(b)).reduce(function (n, x) { return n + (x.終 - x.始) + x.行.length; }, 0); }
  // 合わせ:終わり
  function ボードを作る(面) {
    面.classList.add('sd-板');
    var 見本で = false; try { 見本で = !!(道具.鍵.見本か && 道具.鍵.見本か()); } catch (e) { }
    function 鍵名(k) { return 見本で ? k + '/見本' : k; } // 見本で動いている間の字を、本物の控え・書きかけに混ぜない
    var 様 = 部.様子(面, '');
    var 紙 = 要('textarea', 'sd-ボード sd-ボードの紙', 面);
    紙.placeholder = 'ここに書くと、そのままボードに残るよ（Google ドキュメントにも入る）。電波がなくても書けて、つながったら自動で送るよ';
    紙.setAttribute('aria-label', 'ボード'); 紙.setAttribute('data-マイクあり', '');
    var 下 = 部.帯(面); 下.classList.add('sd-ボードの下');
    // 下の帯（版12。12-28 画面の決め方）: 字つきのボタンの列（部品 ボタンの列）。外は 声で書く・前のメモ・文書で開く・暦に戻る、読み直すと消すは「⋯」の中。紙の下に貼りついて、キーボードが出ていても見える
    //   マイクは 入力欄の 声を付ける を借りる（字が入ると input が鳴って いつもどおり1.5秒でしまう）。📄 は リンク（a）でなくボタン（小窓では外で開く）
    var 時字 = 要('span', 'sd-ボードの時', 下), 声 = null, マ = 部.マイク(null, { 肌: 'sd-ボードのマ', 押す: function () { if (!声) 声 = 道具.入力.声を付ける(紙, マ); 声.押す(); } });
    var リ = { href: '', hidden: true }, 消した = null, 消した時計 = 0, 列 = window.ボタンの列.作る([], { 名: 'ホワイトボードの道具' }); 下.appendChild(列.箱);
    function 列を塗る() {
      var 戻し = 消した != null; 列.塗る([{ 字: '声で書く', 主: true, 自前: マ }, 戻し ? { 絵: '↩', 字: '元に戻す', 題: '元に戻す', 印: true, 押す: 消す } : null, { 絵: '🗒', 字: '前のメモ', 題: '前のメモ・長い録音', 押す: function () { 前のメモを見せる(true); } },
        リ.hidden ? null : { 絵: '📄', 字: '文書で開く', 題: 'ドキュメントで開く', 押す: function () { if (!(道具.小窓 && 道具.小窓.外で開く && 道具.小窓.外で開く(リ.href))) window.open(リ.href, '_blank', 'noopener'); } },
        { 絵: '📅', 字: '暦に戻る', 題: 'カレンダーにもどる', 押す: function () { 面を見せる(false); } }, { 絵: '🔄', 字: '読み直す', 題: '読み直す', 奥: true, 押す: function () { 読む(); } }, 戻し ? null : { 絵: '🧹', 字: '全部消す', 題: 'ぜんぶ消す（10秒は元に戻せる）', 危: true, 押す: 消す }].filter(Boolean));
    }
    function 消す() {
      if (消した != null) { 紙.value = 消した; 消したをやめる(); 書きかけを残す(); 見せる(); 予約する(1500); return; }
      if (!紙.value) return;
      消した = 紙.value; 紙.value = ''; 列を塗る(); 書きかけを残す(); 見せる(); 予約する(10500);
      clearTimeout(消した時計); 消した時計 = setTimeout(消したをやめる, 10000);
    }
    function 消したをやめる() { 消した = null; clearTimeout(消した時計); 列を塗る(); 見せる(); }
    列を塗る();
    var 向こう帯 = 要('div', 'sd-ボードの向こう', 面); 向こう帯.hidden = true;
    var 今 = { 有: false, 文: '', 印: '', 更新: '' }, 動き = false, 予約 = 0, 打った = 0, わけ = '', 見張り中 = false, 見た = 0, 失敗 = 0, 変換中 = false, 端末満 = false, 届いた = null, 届いた時計 = 0;
    var 送った = し.読む(鍵名('ボードの送り'), null), 書番 = 0; // {印, 文々}: 送ったけれど 届いたか分からない字（返事の前に電波が切れた時、自分の字を ほかで書かれた字と取りちがえないため）
    function 控えから() {
      var 控 = し.読む(鍵名('ボードの控え'), null), 書きかけ = し.読む(鍵名('ボードの書きかけ'), null);
      if (控 && typeof 控.文 === 'string') { 今.文 = 控.文; 今.印 = String(控.印 || ''); 今.更新 = String(控.更新 || ''); 今.有 = true; リンクを置く(控.リンク); }
      紙に置く(typeof 書きかけ === 'string' ? 書きかけ : 今.文);
    }
    function リンクを置く(u) { if (/^https:\/\/docs\.google\.com\//.test(String(u || ''))) { var 初 = リ.hidden; リ.href = String(u); リ.hidden = false; if (初) 列を塗る(); } }
    // 字を入れかえても、カーソルは同じ言葉の所に置いたまま
    function 紙に置く(文) {
      var 前 = 紙.value; if (前 === 文) return; var 始 = 紙.selectionStart, 終 = 紙.selectionEnd, 巻 = 紙.scrollTop, 頭 = 0, 尻 = 0, 短 = Math.min(前.length, 文.length);
      while (頭 < 短 && 前[頭] === 文[頭]) 頭++; while (尻 < 短 - 頭 && 前[前.length - 1 - 尻] === 文[文.length - 1 - 尻]) 尻++;
      function 移す(p) { return p <= 頭 ? p : p >= 前.length - 尻 ? 文.length - (前.length - p) : Math.min(p, 文.length - 尻); }
      紙.value = 文; try { 紙.setSelectionRange(移す(始), 移す(終)); 紙.scrollTop = 巻; } catch (e) { }
    }
    function 書きかけか() { return 紙.value !== 今.文; }
    function 圏外か() { return typeof navigator !== 'undefined' && navigator.onLine === false; }
    function 待ちか() { return !見本で && 書きかけか() && 消した == null && (失敗 > 0 || 圏外か()); }
    function 見せる() {
      var 待 = 待ちか();
      面.toggleAttribute('data-待ち', 待); if (typeof document !== 'undefined') document.documentElement.toggleAttribute('data-板待ち', 待); // 左のメニューとマスコットメニューの ホワイトボード に小さい点（骨組み.css）
      時字.textContent = 待 ? '📴 未送信' : 今.更新 || '';
      様.textContent = 端末満 ? '⚠ この端末がいっぱいで、字を残せなかったよ。閉じる前に、ほかの所へ写してね' : 消した != null ? '全部消したよ。10秒のうちに ↩ で元に戻せるよ'
        : 待 ? '書いた字はこの端末に残してあるよ。つながったら自動で送るね' + (!圏外か() && わけ ? '（' + わけ + '）' : '')
          : わけ ? わけ : 動き ? '保存しているよ…' : 書きかけか() ? '書きかけ（すぐ保存するよ）' : !今.有 ? '読んでいるよ…' : '';
    }
    function 書きかけを残す() { 打った = Date.now(); 端末満 = !し.書く(鍵名('ボードの書きかけ'), 書きかけか() || !今.有 ? 紙.value : null); }
    function しまう() {
      var a = し.書く(鍵名('ボードの控え'), { 文: 今.文, 印: 今.印, 更新: 今.更新, リンク: リ.hidden ? '' : リ.href });
      端末満 = !(し.書く(鍵名('ボードの書きかけ'), 書きかけか() ? 紙.value : null) && a);
    }
    function 打っていない() { return !変換中 && 消した == null && Date.now() - 打った > 1200; }
    // 読んだ字・ぶつかった字を紙に入れるのは ここ1か所。打っている間は待ってから入れる
    function 受ける(r) {
      clearTimeout(届いた時計); 届いた = r;
      if (!打っていない()) { 届いた時計 = setTimeout(function () { 受ける(届いた); }, 400); return; }
      届いた = null; リンクを置く(r.リンク);
      var 向 = String(r.文 || '').replace(/\n+$/, ''), こ = 紙.value, 汚 = 書きかけか(), もと = 今.文, 前の印 = 今.印, 初 = !今.有;
      今.有 = true; 今.文 = 向; 今.印 = String(r.更新の印 || ''); 今.更新 = String(r.更新 || 今.更新); わけ = ''; 失敗 = 0;
      if (初 && こ === '') 汚 = false; // 初めてこの端末で開いた（空の紙は「全部消した」ではない）
      if (!汚) 紙に置く(向);
      else if (こ.replace(/\n+$/, '') === 向) 今.文 = こ;
      else {
        if (送った && Array.isArray(送った.文々) && 前の印 === 送った.印) 送った.文々.forEach(function (t) { if (へだたり(String(t), 向) < へだたり(もと, 向)) もと = String(t); }); // さっき送った自分の字が もう入っている
        もと = もと.replace(/\n+$/, '');
        var 合 = 三つを合わせる(もと, こ, 向); 紙に置く(合.文);
        if (合.重) { var 前後 = { 時: Date.now(), こ: こ, 向: 向 }; し.書く(鍵名('ボードの合わせ前'), 前後); 向こうを見せる(前後); }
      }
      送りを忘れる(); しまう(); 見せる(); if (書きかけか()) 予約する(300);
    }
    function 送りを忘れる() { if (!送った) return; 送った = null; し.書く(鍵名('ボードの送り'), null); }
    function 送りを覚える(文) { 送った = { 印: 今.印, 文々: (送った && 送った.印 === 今.印 && Array.isArray(送った.文々) ? 送った.文々.filter(function (t) { return t !== 文; }) : []).concat([文]).slice(-3) }; し.書く(鍵名('ボードの送り'), 送った); }
    function 見本が変わったか() { try { return !!(道具.鍵.見本か && 道具.鍵.見本か()) !== 見本で; } catch (e) { return false; } } // 開いたまま見本に切りかえた間は、本物の字を見本へ送らない
    function 読む() {
      if (見本が変わったか()) return Promise.resolve();
      var 番 = 書番; return 道具.口.呼ぶ(道.ホワイトボード, { 作る: false }, { ms: 30000 }).then(function (r) {
        if (!r || r.無 || r.わけ) throw r || {};
        if (!r.有) { わけ = 'ボードのドキュメントがまだ無いよ'; 失敗++; if (書きかけか()) 予約する(300000); return; }
        if (動き || 番 !== 書番) { 見た = 0; if (書きかけか()) 予約する(1500); return; } // 読んでいる間に送った時は、この字は古いかもしれない（次の見張りで読み直す）
        受ける(r);
      }).catch(function (e) { わけ = 今.有 ? '新しい分を読めなかったよ（' + わけを(e) + '）。前の分を出しているよ' : '読めなかったよ（' + わけを(e) + '）'; if (書きかけか()) また後で(); }).then(見せる);
    }
    // 同じ所を両方で直した時だけ出す帯。閉じるまで残る（宿を開き直しても）
    function 向こうを見せる(x) {
      向こう帯.hidden = false; 向こう帯.textContent = '';
      要('div', 'sd-ボードの向こうの頭', 向こう帯, 'ほかでも同じ所が書きかえられていたから、両方の字を並べて残したよ。いらない方を消してね');
      var d = 要('details', '', 向こう帯); 要('summary', '', d, '合わせる前の字を見る');
      要('div', 'sd-ボードの向こうの頭', d, 'ほかで書かれていた字'); 要('div', 'sd-ボードの向こうの字', d, x.向); 要('div', 'sd-ボードの向こうの頭', d, 'この端末で書いた字'); 要('div', 'sd-ボードの向こうの字', d, x.こ);
      部.ボタン(向こう帯, { 字: 'わかった', 形: '小', 押す: function () { 向こう帯.hidden = true; し.書く(鍵名('ボードの合わせ前'), null); } });
    }
    function 予約する(ms) { clearTimeout(予約); 予約 = setTimeout(書く, ms); }
    function また後で() { 失敗++; 予約する([15000, 30000, 60000, 120000, 300000][Math.min(失敗 - 1, 4)]); }
    function 書く() {
      if (動き || 届いた) return;
      if (消した != null || 変換中) { 予約する(1000); return; }
      if (見本が変わったか()) { 予約する(60000); return; }
      if (!書きかけか()) { if (今.有) しまう(); 失敗 = 0; 見せる(); return; }
      if (!今.有) { 読む(); return; } // まだ一度も読めていない端末: 先に読んで、合わせてから送る
      var 文 = 紙.value; 動き = true; 書番++; 送りを覚える(文); 見せる();
      道具.口.呼ぶ(道.ボードを書く, { 文: 文, 前の更新の印: 今.印, 上書き: false }, { ms: 30000 }).then(function (r) {
        if (!r || r.無 || r.わけ) throw r || {};
        動き = false;
        if (r.ぶつかり) { 送った.文々 = 送った.文々.filter(function (t) { return t !== 文; }); 受ける(r); return; } // 今送った字は入っていない。前に送った字は入っているかもしれない
        今.文 = 文; 今.印 = String(r.更新の印 || ''); 今.更新 = String(r.更新 || 今.更新); わけ = ''; 失敗 = 0; 見た = Date.now();
        送りを忘れる(); しまう();
        if (書きかけか()) 予約する(1500);
      }).catch(function (e) {
        動き = false; わけ = 'まだ保存できていないよ: ' + わけを(e);
        しまう(); また後で();
      }).then(見せる);
    }
    紙.addEventListener('compositionstart', function () { 変換中 = true; }); 紙.addEventListener('compositionend', function () { 変換中 = false; }); 紙.addEventListener('blur', function () { 変換中 = false; });
    紙.addEventListener('input', function () { if (消した != null) 消したをやめる(); 書きかけを残す(); 見せる(); 予約する(1500); });
    // 送り残し: 宿を開いた時・電波がもどった時・画面にもどった時に、ボードを開いていなくても送る
    function すぐ送る() { if (書きかけか() && !動き) 予約する(300); 見せる(); }
    window.addEventListener('online', function () { 失敗 = 0; すぐ送る(); }); window.addEventListener('offline', 見せる);
    document.addEventListener('visibilitychange', function () { if (!document.hidden && 書きかけか() && !動き && 失敗) 予約する(1000); });
    // 同じ端末のもう1つの窓で書いた・送った字を取りこむ
    window.addEventListener('storage', function (e) { if (!/仕事道具\/ボードの(控え|書きかけ)(\/見本)?$/.test(String(e.key || '')) || /\/見本$/.test(e.key) !== 見本で || 動き || 届いた || !打っていない()) return; 控えから(); 見せる(); if (書きかけか()) 予約する(20000); });
    // 見張り: 見えていて3秒打っていないとき、5秒ごとに印だけ見る。変わっていたら読む
    setInterval(function () {
      if (面.hidden || 見張り中 || 動き || !今.有 || 書きかけか() || Date.now() - 打った < 3000 || Date.now() - 見た < 5000) return;
      if (圏外か() || (typeof document !== 'undefined' && document.hidden)) return;
      if (!面.offsetParent && 面.getClientRects && !面.getClientRects().length) return;
      見た = Date.now(); 見張り中 = true;
      道具.口.呼ぶ(道.ボードの印, {}, { ms: 15000 }).then(function (r) {
        if (r && !r.無 && r.有 && String(r.更新の印 || '') !== 今.印) return 読む();
      }).catch(function () {}).then(function () { 見張り中 = false; });
    }, 1000);
    // ほかの塊からの「メモに足す {文}」（雑談のお願いなど）は、ボードのいちばん下に足す
    function 足す(文) {
      文 = String(文 || '').trim(); if (!文) return false; if (消した != null) 消したをやめる();
      var 前 = 紙.value.replace(/\n+$/, ''); 紙に置く(前 ? 前 + '\n' + 文 : 文); 書きかけを残す(); 見せる(); 予約する(1500); return !端末満;
    }
    道具.掲示板.聞く(道具.合図.メモに足す, function (d) { 足す(String(d && d.文 || '').slice(0, 4000)); });
    // ---- 🗒 前のメモ（前の「メモ」の紙。読むだけ・押した1枚だけボードに足す）
    var メ面 = 要('div', 'sd-前のメモ', 面); メ面.hidden = true;
    function 前のメモを見せる(b) {
      面.toggleAttribute('data-前のメモ', b); メ面.hidden = !b; メ面.textContent = ''; if (!b) return;
      var 帯 = 部.帯(メ面), 紙々 = [];
      部.ボタン(帯, { 絵: '‹', 字: 'ホワイトボードにもどる', 形: '小', 押す: function () { 前のメモを見せる(false); } });
      部.ボタン(帯, { 絵: '🎙', 字: '長い録音・前の録音', 形: '小', 押す: function () { 道具.画面.ページを見せる('メモ'); } });
      道具.掲示板.出す(道具.合図.前のメモを聞く, { 受ける: function (並) { 紙々 = Array.isArray(並) ? 並 : []; } });
      部.様子(メ面, 紙々.length ? '前に「メモ」に書いた ' + 紙々.length + '枚。この端末だけにあるよ。「足す」を押した分だけ、ホワイトボードに入るよ' : 'この端末には、前のメモはないよ');
      var 列 = 部.一覧(メ面);
      紙々.forEach(function (x) {
        var 文 = String(x && x.文 || ''), d = new Date(+x.時 || 0), 中 = null;
        var 行 = 部.行(列, { 絵: '🗒', 題: (文.split('\n').filter(function (s) { return s.trim(); })[0] || '（白い紙）').slice(0, 40), 横: +x.時 ? (d.getMonth() + 1) + '/' + d.getDate() + ' ' + d.getHours() + ':' + ('0' + d.getMinutes()).slice(-2) : '', 押す: function () {
          if (中) { 中.hidden = !中.hidden; 行.setAttribute('aria-expanded', 中.hidden ? 'false' : 'true'); return; }
          中 = 要('div', 'sd-前のメモの中'); 列.insertBefore(中, 行.nextSibling); 行.setAttribute('aria-expanded', 'true');
          要('div', 'sd-前のメモの字', 中, 文);
          if (文.trim()) var ボ = 部.ボタン(中, { 絵: '＋', 字: 'ホワイトボードに足す', 形: '小', 押す: function () { if (!足す(文)) return; ボ.disabled = true; ボ.textContent = '✓ 足したよ'; } });
        } });
        行.setAttribute('aria-expanded', 'false');
      });
    }
    控えから(); var 前後 = し.読む(鍵名('ボードの合わせ前'), null); if (前後 && typeof 前後.向 === 'string') 向こうを見せる(前後);
    if (書きかけか()) 予約する(3000);
    見せる();
    return { 読む: function () { if (!動き && !届いた) 読む(); }, 見えた: function () { 前のメモを見せる(false); if (書きかけか() && !動き) 予約する(300); } };
  }

  面を見せる(false); // 前と同じく、始めにカレンダーとやることを出しておく
});
