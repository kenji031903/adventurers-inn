// 入力欄 版37（12-28 頼まれた事: 作業場の頼む欄にもスクショを貼れるように）: o.荷物 に物を渡すと、借り手が ＋ の中身を決められる（true なら今までどおり）:
//   絵だけ（写真・スクショだけ。ほかは断る）・足す札（＋ の棚に足す。関数なら開くたびに聞く）・手（付けた絵の下のボタン。押す(品々, 空に)）
//   字と絵が一緒に来た時（表計算や文書から写した時）は、字の方を貼る（前は絵だけが付いて、文が入らなかった）
// 入力欄 版33（12-27 けんじ「画像をもう1回貼り直すとかじゃなく、ここを見に行ってっていう指示」）: 絵の場所。書庫で選んだ絵を、中身ではなく置き場（道）で渡す部品。ここ1か所で、チャットも作業場も同じ物:
//   ・絵を指す(欄の名, [{名, 段}]) … その欄の盆に置く（端末に覚える・12枚まで）。欄の上に小さな絵の札が出て、✕ で外せる。字が無くても送れる
//   ・送る時、文の終わりに「🖼 書庫の絵 N枚」と ![名](道) の行が付く。道は話す係の作業場所から そのまま開ける形。絵は上げない・縮めない・手紙に乗せない
//   ・絵の場所(文) … その行を読み取る（受ける側が、開けない相手に送らない・その場の直しに回さない ために見る）
// 入力欄 版32（12-25 けんじ「入力欄はチャットと同じデザイン、配置がいいな」）: 作業場も この欄をそのまま借りる。借り手が替えられる所を足した:
//   o.足す（＋ を押した時に借り手がすること）・o.写さない（📋 を出さない）・o.下書きしない（書きかけは借り手が覚える）・横に置く の 左（＋ の右に並べる）・送る(宛)（同じ字を 別の行き先へ。o.送る の3つ目に渡る）・送ボ・高さ・忙しいか
// 入力欄 版26（12-22 ケンジ「写真を送る部品は1つに」）: 選ぶ・手元に写す・型を見分ける・縮める・上げる・動画のこま は 荷物 の塊（ただ1つの所）へ移した。
//   ここに残すのは ＋ の棚の見た目と ✏ 手直し だけ。動画は手紙を待たせず預け、5MBを越える動画は 絵6枚 にして届ける（前は宿が全部受けた後に断っていた）
// 入力欄 版22（12-21 ケンジ「小窓からだと縮められなくて、写真が送れない」）: 小窓（Android の選ぶ画面）から来た写真は、名前が数字だけ（1000086586）で
//   型も空のことがある。そうすると絵と見分けられず「大きいファイル」として扱い、約843KBの上限で断っていた。中の頭の数バイト（JPEG・PNG・WebP・GIF・HEIC）で
//   絵かどうかを確かめ、型と拡張子を付け直してから いつもどおり縮める
// 入力欄 版20（12-20 頼み76 写真の画質）: 写真は長辺2560・質0.9（大きければ0.8→長辺1600へ段階的に）。欠片は 3MB（宿の口が 荷の上げ口 を大きい手紙で通すようになった。1つの荷は 約251MB まで）。
// 入力欄 版19（12-19 頼み67 写真が送れない）: 上げる荷・大きいのを足す は 宿のサーバーの 荷の上げ口 へ「上げid 付きの欠片」（番・全部・b64）で上げ、荷は {上げid, 名前, 型, 大きさ} で返す（前の版18 はドライブへ直接 PUT する作りで、サーバーの約束と食い違っていた）。
//   欠片は 14400字（宿の入口が 荷の上げ口 の手紙を 20000字までしか通さないため）→ 1つの荷は 約843KB まで。縮める は 800KB 以下を目指す
// 版17（12-19）: 📋 送らずに写す（字があるときだけ）。声を付ける は 仮（灰色の字の置き場）を受け取れる・影の中の欄でもカーソル位置に入る
// 版16（12-19）: 声を付ける(欄, ボタン) を貸す。メモ・ホワイトボードも 宿の 🎤（話しているそばから灰色の字）をここから借りる
// 版15（12-19 ケンジ「マイクは通った。でも送れない」）: 録っている間に ➤ を押すと、録りを止めて字になるのを待ってから送る（前は欄が空のままなので何も起きなかった）。
//   字が来なければ灰色の字で送る。どの欄も同じ（横）
// 版14（12-18 ケンジ「押してもすぐは送らず溜めて、言葉も足して1回で送る」）: 📮 まとめて送る は、欄に書きかけの字（と付けた写真）も最後の1通として一緒に送る
// 版13（12-18 絵日記の 📷）: 縮める を 道具.入力.縮める として貸す（チャットの ＋ も絵日記も同じ縮め方・同じ名前の付け方＝横）。
//   撮った時は JPEG の中の撮った日時（Exif）を先に読み、なければファイルの日時。絵日記行きには 日 と 想い出の名（YYYY-MM-DD_hhmmss）も付ける
// 版12（12-18 ケンジ「タスクを長押しすると名前が札になって、チャット欄の上にくっつく。札がある間は、そのタスクの話」）:
//   作る の口に 話題を付ける(字)。欄の上に小さな札（× で外す）。札がある間は、送る文・ためる文の頭に「【〇〇の話】」を付ける
// 版11（12-18）: 写真は長辺1280・質0.7に縮める（宿の入口を通りやすく、上げも速く）
// 版10（12-18 ケンジ「動画まで送れるぐらい大きく・ドライブ直で」「まとめて送るに画像もセットで」）:
//   ・5MBを超えるファイルと動画は、宿のサーバーを通さずドライブへ直接上げる（宿が上げ口を作り、この端末が切れ切れに PUT。3つまで同時）。
//     付けた瞬間から上げ始める。荷には {ドライブ: id} だけが残り、手紙にはそれが乗る。動画は3こまの絵も添える（AIは動画を見られないので）。
//   ・📥 は 字と一緒に 付けた荷 もためる。荷は 絵の倉（端末の中）に置き、行を押すと字も荷も欄へ戻る。📮 で全部を1通にする
// 版9（12-18 ケンジ「チャットで貼ったら編集も簡単に。押したら編集画面が出る」）: 絵の荷に ✏ を足す。押すと手直しの画面（✏️線・⭕丸・→矢印／↩戻す・✕やめる・✓できた）。
//   できたら同じ縮め方（縮める）で作り直して荷を差し替える。手直しの画面はこの塊の中に1つだけ（絵を付けられるのは入力欄だけ＝横）
// 版8（12-18 ケンジ「まとめて送るを押すと上にたまって、押したらチャット欄に戻せる。質問箱の返答も試しも全部そこに入る」）: ストックは塊に1つだけ。道具.入力.ためる(字) で誰でも入れられる
// 版7（12-18 ケンジ「プラスで出るまではひっこむように」）: ＋の棚（写真・スクショ／絵日記へ／ファイル）は ＋ を押すまで出ない（CSS が hidden を上書きしていた）。ほかを触るとしまう。
// 版6（12-18 ケンジ「＋で写真を送れたり、絵日記に送れたり。スクショは貼りつけ。圧縮してから読む」）: o.荷物 が真のページは ＋ を出す。
//   ＋ → 🖼 写真・スクショ／📔 絵日記へ／📎 ファイル。欄への貼りつけ・落としこみも同じ棚へ。絵は長い辺1600pxのJPEG（1.5MBを超えたら画質を下げる）、絵日記行きは WebP。
//   1回に6つ・1つ5MBまで（宿のサーバーの HONKAN_DRAWER_FILES・FILE_MAX と同じ）。送るときは o.送る(字, 荷) に渡す。棚から消すのは送れたときだけ
// 版5（12-18 ケンジ「声で話すはチャットの●ボタンに。入力欄がマイクに切り替わればいい」）: o.会話 があれば ● を出す。押すと欄と帯を隠して 会場 を貸す。
//   会場に何を描くかは借り手（声で話す）が決め、終わったら 戻す を呼ぶ。欄はこのまま（下書きも消えない）
// 入力欄（版2）: 書く欄はこの塊1つが作る（横）。どのページの欄も、ここの 作る から生まれる
// 版2: 📥 ストック（宿の 引き出しに貯める と同じ。1つ4000字まで、20個まで貯めて、まとめて1回で送る）。
//   送るたびに愛莉が指示書を読み直すので、まとめて1回にすると、その分のトークンが浮く。o.貯める が真のページだけに出る
// 🎤 は 道具.マイク を「録る形」で借りる（止めるまで全部録って、字にして欄に足す）
// 版31（12-24 けんじ「入力欄が追いかけてくれないから、ずっと下に入り続けるというか見えない」「カーソルがあってるところに文章が出されるように」）:
//   ・声の字は、最後に触っていたカーソルの所に入る（チャットだけ いつも最後に足していた）。まだ触っていない欄は いちばん後ろ
//   ・入った所の行が必ず見える（追う）。欄の中の巻きと、欄をのせた画面の巻きの両方。背の計算のたびに いちばん上へ戻っていたのも直した
// 版29（12-23 けんじ「押すと赤くは光るんだけど、録音がされない」）: 声が本当に入っている時だけ光が動く。届いていない時は 赤をやめて、欄のそばに わけと「もう一度」を出す（黙って考えている時は 小さな1行だけ）。
//   もう一度 は、別の聞き方（スマホの文字起こし ⇄ 録って宿で字にする）で始め直す
// 版41（01-01 頼まれた事: 欄の字を1押しで全部消す）: 欄は .nyu-欄の箱 に入り、字がある間だけ 右はしに 🧹。1押しで空、同じ所の ↩ で戻せる（打つ・送る・ためる と ↩ は消える）
// 版28（12-23 けんじ「マイクは同じ機能なのに部品違いがいろんなところにある・絶対いつでも呼び出せるように」）: 声を聞いて字を入れる仕組みは 声を付ける の1つだけに。
//   チャットの欄もここから借りる（前はチャットだけ別の作りで、スマホの文字起こしはチャットだけ・声のやり直しはほかの欄だけ だった）。ボタンの形は 部品.マイク。
//   待つ(ms) … 字になり終わるまで待つ口（しまう・送る の前に）。欄が閉じたあとに来た字は ホワイトボード に足して なくさない
// 版27（12-23）: 作る の口に 横に置く（送るの左に 同じ丸のボタンを足す。円卓の 新しい会議・まとめて）と 返信を外す
土台.塊を登録({ 名前: '入力欄', 版: 'v44', 道具: ['入力', '荷物', 'マイク', 'しまう', '知らせ', '絵', '小窓', '部品', '掲示板'], 席: 'なし', 聞く: [], 出す: ['メモに足す', '書庫を先に', '書庫の絵を選ぶ', '耳の記録'] }, function (道具) {
  function 作る(箱, o) {
    o = o || {};
    var 枠 = document.createElement('div'); 枠.className = 'nyu';
    var 欄 = document.createElement('textarea'); 欄.className = 'nyu-欄'; 欄.rows = 1; 欄.placeholder = o.置き文 || '話す';
    var 包 = document.createElement('div'), 掃 = document.createElement('button'), 消した字 = ''; 包.className = 'nyu-欄の箱'; 掃.type = 'button'; 掃.className = 'nyu-掃'; 掃.hidden = true; 包.appendChild(欄); 包.appendChild(掃);
    var 帯 = document.createElement('div'); 帯.className = 'nyu-帯';
    // 並び（版35 12-28 けんじ「マイクは常に送信ボタンの左側に揃えたい、全部の画面で」「会話モードのボタンは そのマイクの左側」）:
    //   左から ＋・（左）・様子の字 … 右の組（横に置く・📋・📥・● 会話・🎤・➤）。🎤 と ➤ の間には何も入れない。足すボタンは 右の組なら ● より左へ
    var 右 = document.createElement('span'); 右.className = 'nyu-右';
    var マ = 道具.部品.マイク(右, { 肌: 'nyu-マ', 押す: function () { 声.押す(); } });
    var 状 = document.createElement('span'); 状.className = 'nyu-状';
    var 送 = document.createElement('button'); 送.className = 'nyu-送'; 送.textContent = '➤'; 送.setAttribute('aria-label', '送る');
    // 版17（12-19 ケンジ「外で使う時は小窓のチャットで字にしてコピペ」）: 欄に字がある間だけ ➤ の左に小さな 📋。押すと送らずに写す
    var 写 = document.createElement('button'); 写.className = 'nyu-写'; 写.textContent = '📋'; 写.setAttribute('aria-label', '送らずに写す'); 写.title = '送らずに写す'; 写.hidden = true;
    帯.appendChild(状); 帯.appendChild(右); 右.insertBefore(写, マ); 右.appendChild(送);
    var 横 = null, 左 = null;
    function 横に置く(p) { // p = { 絵, 印?, 名, 題, 押す }
      if (p.左 && !左) { 左 = document.createElement('span'); 左.className = 'nyu-左'; 帯.insertBefore(左, 状); } else if (!p.左 && !横) { 横 = document.createElement('span'); 横.className = 'nyu-横'; 右.insertBefore(横, 写); }
      var b = document.createElement('button'), i = document.createElement('span'); b.type = 'button'; b.className = 'nyu-横のボ'; b.title = p.題 || p.名; b.setAttribute('aria-label', p.名); i.textContent = p.絵; b.appendChild(i);
      if (p.印) { var 印 = document.createElement('span'); 印.className = 'nyu-横の印'; 印.textContent = p.印; b.appendChild(印); }
      b.onclick = p.押す; (p.左 ? 左 : 横).appendChild(b); return b;
    }
    var 会 = null, 会場 = null, 会中 = false;
    if (typeof o.会話 === 'function') {
      会 = document.createElement('button'); 会.className = 'nyu-会'; 会.textContent = '●'; 会.setAttribute('aria-label', '声で話す');
      右.insertBefore(会, マ);
      会場 = document.createElement('div'); 会場.className = 'nyu-会場'; 会場.hidden = true;
      会.onclick = function () { 会話を始める({}); };
    }
    function 会話を始める(追加) {
      if (!会 || 会中) return false;
      声.捨てる();
      会中 = true; 枠.setAttribute('data-会話', '1'); 会場.hidden = false;
      o.会話(会場, function 戻す() { 会中 = false; 枠.removeAttribute('data-会話'); 会場.hidden = true; 会場.textContent = ''; }, 追加 || {});
      return true;
    }
    var 貯 = o.貯める ? 貯めを作る(枠, 右, 会 || マ, o) : null;
    var 荷 = o.荷物 ? 荷を作る(枠, 帯, 欄, o) : null, 盆 = o.絵の場所 ? 盆を作る(o.名前) : null;
    if (!荷 && typeof o.足す === 'function') { var 足 = document.createElement('button'); 足.type = 'button'; 足.className = 'nyu-荷'; 足.textContent = '＋'; 足.title = o.足す題 || '足す'; 足.setAttribute('aria-label', 足.title); 足.onclick = o.足す; 帯.insertBefore(足, 帯.firstChild); }
    var 仮 = document.createElement('div'); 仮.className = '土台-仮'; 仮.hidden = true; // 話している間の灰色の字（マイクの口の 仮の字）
    枠.appendChild(包); 枠.appendChild(仮); 枠.appendChild(帯); if (会場) 枠.appendChild(会場); 箱.appendChild(枠);
    var 仮秒 = document.createElement('div'); 仮秒.className = '土台-仮の秒'; 仮秒.hidden = true; 枠.insertBefore(仮秒, 帯);
    var 仮の最後 = '';
    function 仮を見せる(t, 秒) { if (t) 仮の最後 = t; 仮.textContent = t || ''; 仮.hidden = !t; 仮秒.textContent = t && 秒 ? 秒.文 : ''; 仮秒.hidden = !(t && 秒); }
    var 話題 = '', 話題札 = document.createElement('div'); 話題札.className = 'nyu-話題'; 話題札.hidden = true; 枠.insertBefore(話題札, 包);
    var 話題の字 = document.createElement('span'); 話題札.appendChild(話題の字);
    var 話題の消 = document.createElement('button'); 話題の消.textContent = '×'; 話題の消.setAttribute('aria-label', '話題の札を外す'); 話題札.appendChild(話題の消);
    // 版21（12-21 ケンジ「メッセージにリプライ送れるように」）: 種 '返信' は「＞ だれ「…」」を頭に付けて送る
    var 話題の種 = '';
    function 話題を付ける(t, 種) { 話題 = String(t || '').slice(0, 80); 話題の種 = 話題 ? (種 || '') : ''; 話題の字.textContent = (話題の種 === '返信' ? '↩ ' : '') + 話題; 話題札.hidden = !話題; 話題札.setAttribute('data-種', 話題の種); }
    話題の消.onclick = function () { 話題を付ける(''); 欄.focus(); };
    function 頭(v) { return 話題 && v ? (話題の種 === '返信' ? '＞ ' + 話題 + '\n' : '【' + 話題 + ' の話】\n') + v : v; }
    if (貯) 枠.insertBefore(貯.棚, 包);
    if (荷) { 枠.insertBefore(荷.選び, 包); 枠.insertBefore(荷.並び, 包); }
    if (盆) 枠.insertBefore(盆.並び, 包);
    var 下書きの鍵 = '下書き-' + String(o.名前 || 'ふつう');
    if (!o.下書きしない) 欄.value = 道具.しまう.読む(下書きの鍵, '') || '';
    // 版38（12-29）: o.止める() が わけ を返す間は、送る・ためる・まとめて送る を止める。欄の字は残し、書きかけも端末に書かない
    function 止まるか() { var わけ = o.止める ? o.止める() : ''; if (わけ) 道具.知らせ.出す(わけ); return !!わけ; }
    function 下書き(v) { if (!o.下書きしない && !(v && o.止める && o.止める())) 道具.しまう.書く(下書きの鍵, v); }
    function 高さ() { var 上 = 欄.scrollTop; 欄.style.height = 'auto'; 欄.style.height = Math.min(欄.scrollHeight, Math.round(window.innerHeight * 0.4)) + 'px'; if (欄.scrollTop !== 上) 欄.scrollTop = 上; 写を見せる(); }
    function 写を見せる() { 写.hidden = !!o.写さない || !欄.value.trim(); 掃を見せる(); }
    function 掃を見せる() {
      if (欄.value) 消した字 = ''; var 戻 = !欄.value && !!消した字, 出 = !!欄.value.trim() || 戻, 名 = 戻 ? '消した字を戻す' : '全部消す';
      掃.hidden = !出; 包.toggleAttribute('data-掃', 出); if (掃.title !== 名) { 掃.textContent = 戻 ? '↩' : '🧹'; 掃.title = 名; 掃.setAttribute('aria-label', 名); }
    }
    掃.addEventListener('pointerdown', function (e) { e.preventDefault(); }); // 押してもキーボードを閉じない
    掃.onclick = function () { var v = 欄.value; if (v) { 欄.value = ''; 消した字 = v; } else { 欄.value = 消した字; } 欄.dispatchEvent(new Event('input', { bubbles: true })); };
    欄.addEventListener('input', function () { 高さ(); 下書き(欄.value); 写を見せる(); });
    写を見せる();
    var 前の幅 = 0; if (typeof ResizeObserver === 'function') new ResizeObserver(function () { var w = 欄.clientWidth; if (w && w !== 前の幅) { 前の幅 = w; 高さ(); } }).observe(欄); // 版39: 薄い欄と いつもの欄で 幅が替わるので、折り返しに合わせて背を測り直す
    写.addEventListener('pointerdown', function (e) { e.preventDefault(); }); // 押してもキーボードを閉じない
    写.onclick = function () {
      var v = 欄.value.trim(); if (!v) return;
      function できた() { 写.textContent = '✓'; setTimeout(function () { 写.textContent = '📋'; }, 1200); 道具.知らせ.出す('📋 写したよ。貼りたいところで長押し→貼り付け'); }
      function 古い道() { try { var t = document.createElement('textarea'); t.value = v; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;left:-9999px;top:0'; document.body.appendChild(t); t.select(); var ok = document.execCommand('copy'); document.body.removeChild(t); if (ok) できた(); else 道具.知らせ.出す('写せなかった。欄を長押しして全選択→コピーしてね'); } catch (e) { 道具.知らせ.出す('写せなかった。欄を長押しして全選択→コピーしてね'); } }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v).then(できた, 古い道); else 古い道();
    };
    // スマホは Enter で改行、パソコンは Ctrl+Enter で送る
    欄.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' && (ev.ctrlKey || ev.metaKey) && !ev.isComposing) { ev.preventDefault(); 送る(); } });
    var 送り待ち = false;
    function 送る(待った, 宛) {
      if (止まるか()) return;
      // 録っている・字にしている途中: 止めて、字になったら送る（字が来なければ灰色の字で）
      if (待った !== true && 声.忙しいか()) {
        if (送り待ち) return; 送り待ち = true; 仮の最後 = 仮.textContent || 仮の最後;
        声.止める(); 状.textContent = '字にしてから送るね…';
        声.待つ(12000).then(function () { 送り待ち = false; if (!欄.value.trim() && 仮の最後) { 欄.value = 仮の最後; 高さ(); } 仮の最後 = ''; 仮を見せる(''); 状を描く(); 送る(true, 宛); });
        return;
      }
      var v = 欄.value.trim(), 品 = 荷 ? 荷.品() : [];
      if (荷 && 荷.読み中()) { 道具.知らせ.出す('写真を縮めているところ。少し待ってね'); return; }
      var 指 = 盆 ? 盆の品(o.名前) : [];
      if (!v && !品.length && !指.length) return;
      if (typeof o.送る !== 'function') return;
      if (o.送る(場所を付ける(頭(v), 指), 品, 宛) === false) return; // 送れなかったときは 欄も棚もそのまま
      欄.value = 消した字 = ''; 下書き(''); 高さ(); if (荷) 荷.空に(); if (盆) 盆に(o.名前, []);
    }
    送.onclick = function () { 送る(); };
    if (貯) {
      貯.止まるか = 止まるか;
      貯.ためるを押した = function () {
        if (止まるか()) return;
        var v = 欄.value.trim(), 品 = 荷 ? 荷.品() : [], 指 = 盆 ? 盆の品(o.名前) : [];
        if (荷 && 荷.読み中()) { 道具.知らせ.出す('付けたものを用意しているところ。少し待ってね'); return; }
        if (!v && !品.length && !指.length) { 貯.開け閉め(); return; }
        if (ためる(場所を付ける(頭(v), 指), false, 品)) { 欄.value = 消した字 = ''; 下書き(''); 高さ(); if (荷) 荷.空に(); if (盆) 盆に(o.名前, []); }
      };
      貯.書きかけ = function () { return !!(欄.value.trim() || (盆 && 盆の品(o.名前).length) || (荷 && 荷.品().length)) && !(荷 && 荷.読み中()); };
      貯.戻す = function (t, 荷々) {
        if (盆 && 絵の場所(t).length) { 絵を指す(o.名前, 絵の場所(t)); t = 場所を抜く(t); }
        if (t) { 欄.value = 欄.value.trim() ? 欄.value.replace(/\s*$/, '') + '\n' + t : t; 高さ(); 下書き(欄.value); }
        if (荷々 && 荷々.length) { if (荷) 荷.戻す(荷々); else 道具.知らせ.出す('この欄には写真を戻せないよ'); }
        欄.focus();
      };
    }
    // 🎤 はどの欄とも同じ 声を付ける（この下）。ここは 灰色の字の置き場と、様子の字だけ
    function 状を描く() { if (!送り待ち && !声.忙しいか()) 仮の最後 = ''; if (!送り待ち) 状.textContent = 声.録ってるか() ? '🔴 録ってるよ' : 声.忙しいか() ? '字にしてるよ…' : ''; }
    var 声 = 声を付ける(欄, マ, { 仮: 仮, 仮を見せる: 仮を見せる, 変わった: function () { if (声) 状を描く(); } });
    高さ();
    return { 欄: 欄, 枠: 枠, 送ボ: 送, 高さ: 高さ, 忙しいか: function () { return 声.忙しいか(); }, 送る: function (宛) { 送る(false, 宛); }, 貯め: 貯 ? 貯.外の口 : null, 入れる: function (t) { 欄.value = t; 高さ(); }, マを止める: function () { 声.捨てる(); }, 会話を始める: 会話を始める, 話題を付ける: function (t) { 話題を付ける(t); 欄.focus(); }, 返信を付ける: function (t) { 話題を付ける(t, '返信'); 欄.focus(); }, 返信を外す: function () { if (話題の種 === '返信') 話題を付ける(''); }, 横に置く: 横に置く, 荷を足す: function (fs) { if (荷) 荷.足す(fs); }, 荷の手: function (f) { if (荷 && 荷.手を替える) 荷.手を替える(f); }, 荷を戻す: function (a) { if (荷) 荷.戻す(a); } };
  }
  // ---- 絵の場所（版33）
  var 盆の上限 = 12, 盆の描き手 = {}, 場所の頭 = /(?:^|\n+)🖼 書庫の絵 \d+枚（[^）\n]*）((?:\n!\[[^\]\n]*\]\((?:[^()\n]|\([^()\n]*\))+\))+)/;
  function 盆の品(名) { var a = 道具.しまう.読む('絵の場所-' + 名, []); return Array.isArray(a) ? a.filter(function (x) { return x && x.名 && Array.isArray(x.段); }) : []; }
  function 盆に(名, 並) { 道具.しまう.書く('絵の場所-' + 名, 並); (盆の描き手[名] || []).forEach(function (f) { try { f(); } catch (e) { } }); }
  function 絵を指す(名, 並) { // → いま盆にある数。並 = null なら 盆を空に（ほかの所が受けとった時）
    if (並 === null) { 盆に(名, []); return 0; }
    var 今 = 盆の品(名), 有 = {}; 今.forEach(function (x) { 有[道の字(x)] = 1; });
    (並 || []).forEach(function (x) { var y = { 名: String(x.名), 段: x.段.map(String) }; if (!有[道の字(y)]) { 有[道の字(y)] = 1; 今.push(y); } });
    if (今.length > 盆の上限) { 今 = 今.slice(0, 盆の上限); 道具.知らせ.出す('書庫の絵は1回に' + 盆の上限 + '枚までだよ'); }
    盆に(名, 今); return 今.length;
  }
  // 道 = 話す係の作業場所（保管庫）から見た道。作品箱は その隣の箱
  function 道の字(x) { return x.段[0] === '@作品箱' ? ['..', '作品箱'].concat(x.段.slice(1), [x.名]).join('/') : ['資料室'].concat(x.段, [x.名]).join('/'); }
  function 場所を付ける(t, 並) { return 並.length ? (t ? t + '\n\n' : '') + '🖼 書庫の絵 ' + 並.length + '枚（貼っていないよ。場所を開いて見てね）\n' + 並.map(function (x) { return '![' + x.名.replace(/\.[A-Za-z0-9]{2,5}$/, '').replace(/[\[\]]/g, ' ') + '](' + 道の字(x) + ')'; }).join('\n') : t; }
  function 絵の場所(文) { // → [{名, 段}]
    var m = 場所の頭.exec(String(文 || '')), 出 = []; if (!m) return 出;
    m[1].replace(/\]\(((?:[^()\n]|\([^()\n]*\))+)\)/g, function (_, 道) { var a = 道.split('/'), 作 = a[0] === '..'; if (a.length > 1) 出.push({ 名: a[a.length - 1], 段: (作 ? ['@作品箱'] : []).concat(a.slice(作 ? 2 : 1, -1)) }); return _; }); return 出;
  }
  function 場所を抜く(文) { return String(文 || '').replace(場所の頭, '').trim(); }
  function 場所を足す(文, 並) { return 場所を付ける(場所を抜く(文), 絵の場所(文).concat(並)); }
  function 場所の見せ字(文) { var a = 絵の場所(文); return a.length ? (場所を抜く(文) + ' 🖼' + a.length + '枚').trim() : 文; }
  function 盆を作る(名) {
    var 並び = document.createElement('div'); 並び.className = 'nyu-荷の並び nyu-絵の場所'; 並び.hidden = true;
    function 描く() {
      var 並 = 盆の品(名); 並び.textContent = ''; 並び.hidden = !並.length; if (!並.length) return;
      var 絵々 = 並.map(function (x, i) {
        var c = document.createElement('div'), im = document.createElement('img'), n = document.createElement('span'), k = document.createElement('button'); c.className = 'nyu-荷の品'; c.title = x.名;
        im.className = 'nyu-荷の絵'; im.alt = ''; im.hidden = true; n.className = 'nyu-荷の名'; n.textContent = '📚 ' + x.名.replace(/\.[A-Za-z0-9]{2,5}$/, ''); k.type = 'button'; k.className = 'nyu-荷の消'; k.textContent = '✕'; k.setAttribute('aria-label', x.名 + ' をはずす');
        k.onclick = function () { var a = 盆の品(名); a.splice(i, 1); 盆に(名, a); }; c.appendChild(im); c.appendChild(n); c.appendChild(k); 並び.appendChild(c); return im;
      });
      道具.掲示板.出す(道具.合図.書庫を先に, { 並: 並, 小: true, 来た: function (i, u) { if (絵々[i]) { 絵々[i].src = u; 絵々[i].hidden = false; } } });
    }
    (盆の描き手[名] = 盆の描き手[名] || []).push(描く); setTimeout(描く, 0); return { 並び: 並び };
  }
  // ---- ＋ 荷物（写真・スクショ・ファイル）。中身はこの端末のメモリだけに置き、送ったら手放す（話の帳には名前しか残さない）
  var 荷の最多 = 6;
  // 縮め方の決まり（この画面の分）: 長辺2560・質0.9。2.5MBを越える時だけ 質0.8 → 長辺1600
  var 決まり = { チャット: { 型: 'image/jpeg', 段: [[2560, 0.9], [2560, 0.8], [1600, 0.8]], 重さ: 2.5e6, 小: [240, 0.6] }, 絵日記: { 型: 'image/webp', 段: [[2560, 0.85]], 小: [240, 0.6] } };
  function 荷を作る(枠, 帯, 欄, o) {
    var 品々 = [], 読み = 0, 行き = 'いつもどおり', 借 = typeof o.荷物 === 'object' ? o.荷物 : {};
    var 足 = document.createElement('button'); 足.className = 'nyu-荷'; 足.textContent = '＋'; 足.setAttribute('aria-label', '写真やファイルを付ける');
    帯.insertBefore(足, 帯.firstChild);
    var 取り = 道具.荷物.欄(帯, function (fs) { 足す(fs, 行き); });
    var 選び = document.createElement('div'); 選び.className = 'nyu-荷の選び'; 選び.hidden = true;
    var 並び = document.createElement('div'); 並び.className = 'nyu-荷の並び'; 並び.hidden = true;
    [['🖼 写真・スクショ', 'image/*', 'いつもどおり'], ['📔 絵日記へ', 'image/*', '絵日記'], ['📎 ファイル', '', 'いつもどおり']].slice(0, 借.絵だけ ? 1 : 3).forEach(function (x) {
      var b = document.createElement('button'); b.className = 'nyu-荷の選びの札'; b.textContent = x[0];
      b.onclick = function () { 選び.hidden = true; 行き = x[2]; 取り.開く({ 型: x[1], 複数: true }); };
      選び.appendChild(b);
    });
    if (o.絵の場所) { var 書庫札 = document.createElement('button'); 書庫札.className = 'nyu-荷の選びの札'; 書庫札.textContent = o.棚の絵 ? '🖼 棚の絵' : '📚 書庫の絵'; 書庫札.onclick = function () { 選び.hidden = true; if (o.棚の絵) return o.棚の絵(); 道具.掲示板.出す(道具.合図.書庫の絵を選ぶ, { 宛: o.名前 }); }; 選び.appendChild(書庫札); }
    // 版23（12-21 ケンジ「小窓から画像を貼れない」）: 小窓では「📋 コピーした画像を貼る」も出す（アプリがクリップボードの画像を読んで渡す）
    function 小窓の画像を貼る() {
      var x = 道具.小窓.貼る画像 ? 道具.小窓.貼る画像() : null;
      if (!x || !x.b64) { 道具.知らせ.出す(x && x.わけ ? '📋 ' + x.わけ : '📋 コピーした画像が見つからなかったよ。画像を長押し→コピー してから押してね'); return false; }
      try {
        var t = atob(x.b64), a = new Uint8Array(t.length); for (var i = 0; i < t.length; i++) a[i] = t.charCodeAt(i);
        足す([new File([a], x.名前, { type: x.型, lastModified: Date.now() })], 'いつもどおり'); return true;
      } catch (e) { 道具.知らせ.出す('📋 画像を読めなかったよ'); return false; }
    }
    if (道具.小窓.画像を貼れる && 道具.小窓.画像を貼れる()) {
      var 貼り札 = document.createElement('button'); 貼り札.className = 'nyu-荷の選びの札'; 貼り札.textContent = '📋 コピーした画像を貼る';
      貼り札.onclick = function () { 選び.hidden = true; 小窓の画像を貼る(); };
      選び.appendChild(貼り札);
    }
    var 借札 = [];
    足.onclick = function () {
      選び.hidden = !選び.hidden; if (選び.hidden || !借.足す札) return; 借札.forEach(function (b) { b.remove(); });
      借札 = (typeof 借.足す札 === 'function' ? 借.足す札() : 借.足す札).map(function (x) { var b = document.createElement('button'); b.className = 'nyu-荷の選びの札'; b.textContent = x.字; b.onclick = function () { 選び.hidden = true; x.押す(); }; 選び.appendChild(b); return b; });
    };
    // 版7: ほかの所を触ったら棚をしまう（＋を押すまでは出ない。12-18 ケンジ）
    // 外を押したら しまう。押した瞬間にしまうと 下の窓が のびて、指の下の物が ずれ、押した欄に 目が入らなかった → 押し終わり（click）か、送り始め（pointercancel）で しまう
    ['click', 'pointercancel'].forEach(function (名) { document.addEventListener(名, function (ev) { if (!選び.hidden && !選び.contains(ev.target) && ev.target !== 足 && !(枠.contains(ev.target) && ev.target.closest('.nyu-貯,.nyu-会,.nyu-写'))) 選び.hidden = true; }, true); });
    枠.addEventListener('click', function (ev) { if (ev.target.closest('.nyu-貯,.nyu-会,.nyu-写')) 選び.hidden = true; }); // 版39: 薄い欄では この3つも ＋ の中に並ぶ（骨組み.css）。先に しまうと 押す物が動くので、押し終わってから しまう
    欄.addEventListener('paste', function (ev) {
      var fs = 貼った品(ev && ev.clipboardData);
      if (!fs.length) { var 字 = ev && ev.clipboardData ? ev.clipboardData.getData('text') : ''; if (!字 && 道具.小窓.画像を貼れる && 道具.小窓.画像を貼れる()) { ev.preventDefault(); 小窓の画像を貼る(); } return; }
      ev.preventDefault(); 足す(fs, 'いつもどおり');
    });
    枠.addEventListener('dragover', function (ev) { if (ev.dataTransfer) ev.preventDefault(); });
    枠.addEventListener('drop', function (ev) { var fs = ev.dataTransfer ? Array.prototype.slice.call(ev.dataTransfer.files || []) : []; if (!fs.length) return; ev.preventDefault(); 足す(fs, 'いつもどおり'); });
    function 足す(fs, 先) {
      道具.荷物.受けとる(fs).forEach(function (写し, i) {
        var 名 = String(fs[i] && fs[i].name || 'ファイル');
        if (品々.length + 読み >= 荷の最多) { 写し.catch(function () { }); 道具.知らせ.出す('1回に' + 荷の最多 + 'つまでだよ'); return; }
        読み++; 描く();
        写し.then(function (f) { return 一つ作る(f, 先); }).then(function (x) { if (x) 品々.push(x); }, function (e) { 道具.知らせ.出す('「' + 名.slice(0, 30) + '」は付けられなかったよ（' + String(e && e.message || e).slice(0, 60) + '）'); }).then(function () { 読み--; 描く(); });
      });
    }
    function 重さを見る(n) { if (n > 道具.荷物.一つの上限()) throw new Error('大きすぎるよ。1つ' + Math.floor(道具.荷物.一つの上限() / 1048576) + 'MBまで'); }
    function 一つ作る(f, 先) {
      if (借.絵だけ && !道具.荷物.絵か(f)) throw new Error('ここに付けられるのは写真とスクショだけだよ');
      if (先 === '絵日記' && !道具.荷物.絵か(f)) throw new Error('絵日記へは写真だけだよ');
      if (道具.荷物.動画か(f)) return 動画を作る(f);
      if (!道具.荷物.絵か(f)) 重さを見る(f.size);
      return 縮める(f, 先).then(function (x) { 重さを見る(x.b64.length * 0.75); return x; });
    }
    // 動画: 1つの上限までは そのまま預けて（付けた時から上げ始める）絵3枚を添える。越える動画は 絵6枚だけを届ける（愛莉たちは動画そのものは見られない）
    function 動画を作る(f) {
      var 入る = f.size <= 道具.荷物.一つの上限();
      return 道具.荷物.こま(f, 入る ? 3 : 6).then(function (絵々) {
        if (!入る && !絵々.length) 重さを見る(f.size);
        var x = { 名前: String(f.name || '動画').replace(/[\\/:*?"<>|\u0000-\u001f]/g, '_').slice(0, 80), 型: f.type || 'video/mp4', 大きさ: f.size, こま: 絵々, 絵: 絵々[0] ? 'data:image/jpeg;base64,' + 絵々[0] : '', 行き先: 'いつもどおり', 撮: Number(f.lastModified) || Date.now() };
        if (入る) { x.上げid = 道具.荷物.荷を預ける({ 名前: x.名前, 型: x.型, blob: f }); 道具.荷物.届ける(x.上げid).catch(function () { }); } // 落ちても、送る時にもう一度届ける
        else { x.絵だけ = true; 道具.知らせ.出す('🎞 5MBを越える動画だから、絵' + 絵々.length + '枚にして送るね'); }
        return x;
      });
    }
    function 描く() {
      並び.textContent = ''; 並び.hidden = !品々.length && !読み;
      足.textContent = 品々.length ? '＋' + 品々.length : '＋';
      品々.forEach(function (x, i) {
        var c = document.createElement('div'); c.className = 'nyu-荷の品'; if (x.行き先 === '絵日記') c.setAttribute('data-日記', '1');
        if (x.絵) { var im = document.createElement('img'); im.className = 'nyu-荷の絵'; im.alt = ''; im.src = x.絵; c.appendChild(im); }
        var n = document.createElement('span'); n.className = 'nyu-荷の名'; n.textContent = (x.行き先 === '絵日記' ? '📔 ' : (x.上げid ? '☁ ' : x.絵だけ ? '🎞 ' : x.絵 ? '' : '📎 ')) + x.名前; c.appendChild(n);
        if (x.絵 && x.b64) { var e = document.createElement('button'); e.className = 'nyu-荷の手'; e.textContent = '✏'; e.setAttribute('aria-label', x.名前 + ' に書きこむ');
          e.onclick = function () { 手直し(x).then(function (f) {
            if (!f) return; 読み++; 描く();
            return 縮める(f, x.行き先 === '絵日記' ? '絵日記' : '').then(function (y) { var j = 品々.indexOf(x); if (y && j >= 0) { y.名前 = x.名前; if (x.想い出の名) { y.撮 = x.撮; y.日 = x.日; y.想い出の名 = x.想い出の名; } 品々[j] = y; } }).then(function () { 読み--; 描く(); }, function (er) { 読み--; 描く(); throw er; });
          }).catch(function () { 道具.知らせ.出す('書きこめなかった'); }); };
          c.appendChild(e); }
        var k = document.createElement('button'); k.className = 'nyu-荷の消'; k.textContent = '✕'; k.setAttribute('aria-label', x.名前 + ' をはずす');
        k.onclick = function () { 品々.splice(i, 1); 描く(); };
        c.appendChild(k); 並び.appendChild(c);
      });
      if (読み) { var w = document.createElement('div'); w.className = 'nyu-荷の品'; w.textContent = '⏳ 用意してるよ…'; 並び.appendChild(w); }
      else if (品々.length && 借.手) (typeof 借.手 === 'function' ? 借.手() : 借.手).forEach(function (x) { var b = document.createElement('button'); b.type = 'button'; b.className = 'nyu-荷の行き'; b.textContent = x.字; b.onclick = function () { x.押す(品々.slice(), function () { 品々 = []; 描く(); }); }; 並び.appendChild(b); });
    }
    function 戻す(a) { a.forEach(function (x) { if (品々.length < 荷の最多) 品々.push(x); else 道具.知らせ.出す(x.名前 + ' は入りきらなかったよ'); }); 描く(); }
    return { 選び: 選び, 並び: 並び, 品: function () { return 品々.slice(); }, 足す: function (fs) { 足す(fs, 'いつもどおり'); }, 読み中: function () { return 読み > 0; }, 空に: function () { 品々 = []; 描く(); }, 戻す: 戻す, 手を替える: function (f) { 借.手 = f || null; 描く(); } };
  }
  // ---- ✏ 手直し（元の宿と同じ: 上に ✏️線・⭕丸・→矢印、下に ↩戻す・✕やめる・✓できた）。描くのは指を動かしたときだけ（常に回るループなし）
  function 手直し(x) {
    return 道具.荷物.絵を開く(道具.荷物.b64から(x.b64, x.型)).then(function (開) {
      return new Promise(function (ok) {
        var 幕 = document.createElement('div'); 幕.className = 'nyu-手直し'; 幕.setAttribute('role', 'dialog'); 幕.setAttribute('aria-label', '絵に書きこむ');
        var 上 = document.createElement('div'); 上.className = 'nyu-手直しの帯';
        var 場 = document.createElement('div'); 場.className = 'nyu-手直しの場';
        var 下 = document.createElement('div'); 下.className = 'nyu-手直しの帯';
        var c = document.createElement('canvas'); c.width = 開.w; c.height = 開.h; 場.appendChild(c);
        var g = c.getContext('2d'), 跡 = [], 今 = '線', 描き中 = null, 待ち = 0, 太 = Math.max(4, Math.round(Math.max(開.w, 開.h) / 180));
        function 札(親, 字, 名, f) { var b = document.createElement('button'); b.className = 'nyu-手直しの札'; b.textContent = 字; if (名) b.setAttribute('data-名', 名); b.onclick = f; 親.appendChild(b); return b; }
        var 道 = [['✏️ 線', '線'], ['⭕ 丸', '丸'], ['→ 矢印', '矢印']].map(function (a) { return 札(上, a[0], a[1], function () { 今 = a[1]; 印(); }); });
        function 印() { 道.forEach(function (b) { if (b.getAttribute('data-名') === 今) b.setAttribute('data-今', ''); else b.removeAttribute('data-今'); }); }
        function 一つ(t) {
          g.strokeStyle = '#e53935'; g.lineWidth = 太; g.lineCap = g.lineJoin = 'round'; g.beginPath();
          if (t.形 === '線') { t.点.forEach(function (p, j) { if (j) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); if (t.点.length === 1) g.lineTo(t.点[0][0] + .1, t.点[0][1]); }
          else if (t.形 === '丸') { var cx = (t.a[0] + t.b[0]) / 2, cy = (t.a[1] + t.b[1]) / 2, rx = Math.abs(t.b[0] - t.a[0]) / 2, ry = Math.abs(t.b[1] - t.a[1]) / 2; if (g.ellipse) g.ellipse(cx, cy, Math.max(rx, 1), Math.max(ry, 1), 0, 0, Math.PI * 2); }
          else { var dx = t.b[0] - t.a[0], dy = t.b[1] - t.a[1], 角 = Math.atan2(dy, dx), 長 = 太 * 4; g.moveTo(t.a[0], t.a[1]); g.lineTo(t.b[0], t.b[1]);
            g.moveTo(t.b[0] - 長 * Math.cos(角 - .5), t.b[1] - 長 * Math.sin(角 - .5)); g.lineTo(t.b[0], t.b[1]); g.lineTo(t.b[0] - 長 * Math.cos(角 + .5), t.b[1] - 長 * Math.sin(角 + .5)); }
          g.stroke();
        }
        function 全部() { g.drawImage(開.絵, 0, 0, c.width, c.height); 跡.forEach(一つ); if (描き中) 一つ(描き中); }
        function 点(ev) { var r = c.getBoundingClientRect(); return [(ev.clientX - r.left) * c.width / (r.width || 1), (ev.clientY - r.top) * c.height / (r.height || 1)]; }
        var 筆 = null, 筆時 = 0; // 版43: 手書きの線は 手ざわりの「手書きのブレが消える」を通す
        function 整える(p, 始) { if (始) { 筆 = window.手ざわり ? 手ざわり.作る('手書きのブレ') : null; 筆時 = performance.now(); } if (!筆) return p; var 今 = performance.now(), r = 筆.進({ 押: true, 始: 始, x: p[0], y: p[1] }, Math.max(0.001, (今 - 筆時) / 1000)); 筆時 = 今; return r && r.点 ? [r.点.x, r.点.y] : p; }
        c.addEventListener('pointerdown', function (ev) { ev.preventDefault(); try { c.setPointerCapture(ev.pointerId); } catch (e) { } var p = 点(ev); if (今 === '線') p = 整える(p, true); 描き中 = 今 === '線' ? { 形: '線', 点: [p] } : { 形: 今, a: p, b: p }; 全部(); });
        c.addEventListener('pointermove', function (ev) {
          if (!描き中) return; var p = 点(ev);
          if (描き中.形 === '線') { var q = 描き中.点[描き中.点.length - 1]; 描き中.生 = p; p = 整える(p, false); 描き中.点.push(p); g.strokeStyle = '#e53935'; g.lineWidth = 太; g.lineCap = 'round'; g.beginPath(); g.moveTo(q[0], q[1]); g.lineTo(p[0], p[1]); g.stroke(); return; }
          描き中.b = p; if (!待ち) 待ち = requestAnimationFrame(function () { 待ち = 0; 全部(); });
        });
        function 離す() { if (!描き中) return; if (描き中.生) { 描き中.点.push(描き中.生); delete 描き中.生; } 跡.push(描き中); /* 線の終わりは 指を離した所まで */ 描き中 = null; 全部(); }
        c.addEventListener('pointerup', 離す); c.addEventListener('pointercancel', 離す);
        function 終わる(f) { document.removeEventListener('keydown', 鍵); 幕.remove(); 開.閉じる(); c.width = c.height = 0; ok(f); }
        function 鍵(ev) { if (ev.key === 'Escape') 終わる(null); }
        札(下, '↩ 戻す', '', function () { 跡.pop(); 全部(); });
        札(下, '✕ やめる', '', function () { 終わる(null); });
        var 済 = 札(下, '✓ できた', 'できた', function () {
          if (!跡.length) { 終わる(null); return; } 済.disabled = true;
          c.toBlob(function (b) { var f = null; if (b) { try { f = new File([b], x.名前, { type: b.type, lastModified: Date.now() }); } catch (e) { f = b; f.name = x.名前; } } 終わる(f); }, x.型 === 'image/webp' ? 'image/webp' : 'image/jpeg', .92);
        });
        幕.appendChild(上); 幕.appendChild(場); 幕.appendChild(下); document.body.appendChild(幕); document.addEventListener('keydown', 鍵);
        印(); 全部();
      });
    });
  }
  // 貼りつけた中の ファイル（スクショのコピーなど）を取り出す
  function 貼った品(cd) {
    var out = []; if (!cd) return out;
    var its = cd.items ? Array.prototype.slice.call(cd.items) : [];
    its.forEach(function (it) { if (it && it.kind === 'file') { var f = it.getAsFile(); if (f) out.push(f); } });
    if (!out.length && cd.files) out = Array.prototype.slice.call(cd.files);
    var 字 = cd.getData ? String(cd.getData('text/plain') || '').trim() : ''; if (字 && out.length && out.every(function (f) { return /^image\//.test(f.type) && 字 !== f.name; })) return []; // 表計算や文書から写した字には、同じ物の絵も付いてくる。字を貼る
    return out;
  }
  // 撮った時: JPEG の Exif（DateTimeOriginal・なければ DateTime）。読めなければ ファイルの日時（今の宿の 撮った時を読む と同じ）
  function 撮った時(f) {
    var 予備 = Number(f && f.lastModified) || Date.now();
    if (!/jpe?g/i.test(String(f && f.type || '') + ' ' + String(f && f.name || ''))) return Promise.resolve(予備);
    return new Promise(function (ok) {
      var 済 = false, t = setTimeout(function () { 終(null); }, 3000);
      function 終(ms) { if (済) return; 済 = true; clearTimeout(t); ok(ms || 予備); }
      try { var r = new FileReader(); r.onload = function () { try { 終(Exifの時(new Uint8Array(r.result))); } catch (e) { 終(null); } }; r.onerror = function () { 終(null); }; r.readAsArrayBuffer(f.slice(0, 262144)); } catch (e) { 終(null); }
    });
  }
  function Exifの時(u) {
    if (!u || u.length < 12 || u[0] !== 255 || u[1] !== 216) return null;
    for (var p = 2; p + 10 < u.length;) {
      if (u[p] !== 255) return null;
      var mk = u[p + 1], len = u[p + 2] * 256 + u[p + 3];
      if (mk === 225 && String.fromCharCode(u[p + 4], u[p + 5], u[p + 6], u[p + 7]) === 'Exif') return Tiffの時(u, p + 10, Math.min(u.length, p + 2 + len));
      if (mk === 218 || mk === 217) return null;
      p += 2 + len;
    }
    return null;
  }
  function Tiffの時(u, o, 終) {
    var le = u[o] === 73 && u[o + 1] === 73; if (!le && !(u[o] === 77 && u[o + 1] === 77)) return null;
    function r16(a) { return le ? u[a] | (u[a + 1] << 8) : (u[a] << 8) | u[a + 1]; }
    function r32(a) { return le ? u[a] + u[a + 1] * 256 + u[a + 2] * 65536 + u[a + 3] * 16777216 : u[a] * 16777216 + u[a + 1] * 65536 + u[a + 2] * 256 + u[a + 3]; }
    if (r16(o + 2) !== 42) return null;
    function 探す(ifd, 札) { if (ifd < o || ifd + 2 > 終) return -1; for (var i = 0, n = r16(ifd); i < n; i++) { var e = ifd + 2 + i * 12; if (e + 12 > 終) return -1; if (r16(e) === 札) return e; } return -1; }
    function 字(e) { var n = r32(e + 4), a = n > 4 ? o + r32(e + 8) : e + 8; if (n < 19 || a + 19 > 終) return null; var s = ''; for (var i = 0; i < 19; i++) s += String.fromCharCode(u[a + i]); return s; }
    var i0 = o + r32(o + 4), s = null, e = 探す(i0, 34665);
    if (e >= 0) { var i1 = o + r32(e + 8), e2 = 探す(i1, 36867); if (e2 < 0) e2 = 探す(i1, 36868); if (e2 >= 0) s = 字(e2); }
    if (!s) { e = 探す(i0, 306); if (e >= 0) s = 字(e); }
    var m = s && /^(\d{4}):(\d\d):(\d\d) (\d\d):(\d\d):(\d\d)$/.exec(s);
    if (!m || +m[1] < 1990 || +m[2] < 1 || +m[2] > 12) return null;
    return new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]).getTime();
  }
  // 絵日記の名前: 撮った時の日と、日_時分秒（今の宿の 想い出の名 と同じ）
  function 日記の名(ms) { var d = new Date(ms > 0 ? ms : Date.now()), z = function (n) { return (n < 10 ? '0' : '') + n; }, 日 = d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()); return { 日: 日, 名: 日 + '_' + z(d.getHours()) + z(d.getMinutes()) + z(d.getSeconds()) }; }
  function 縮める(f, 先) {
    if (先 === '絵日記') return 撮った時(f).then(function (ms) {
      return 縮めるだけ(f, 先).then(function (x) { if (x) { var n = 日記の名(ms); x.撮 = ms; x.日 = n.日; x.想い出の名 = n.名; } return x; });
    });
    return 縮めるだけ(f, 先);
  }
  function 縮めるだけ(f, 先) {
    var 名 = String(f.name || '').replace(/[\\/:*?"<>|\u0000-\u001f]/g, '_').slice(0, 60), 日記か = 先 === '絵日記', 決 = 決まり[日記か ? '絵日記' : 'チャット'];
    function そのまま() { return 道具.荷物.b64にする(f).then(function (b) { return { 名前: 名 || 'ファイル', 型: f.type || 'application/octet-stream', b64: b, 行き先: 'いつもどおり', 撮: Number(f.lastModified) || 0 }; }); }
    if (!道具.荷物.絵か(f) || (!日記か && f.type === 'image/gif')) return そのまま(); // 動く GIF は縮めない
    return 道具.荷物.縮める(f, 決).then(function (r) {
      return 道具.荷物.b64にする(r.blob).then(function (b) { return { 名前: (名 || 'スクショ').replace(/\.[^.]*$/, '') + (日記か ? '.webp' : '.jpg'), 型: 決.型, b64: b, 絵: r.小 ? 'data:image/jpeg;base64,' + r.小 : '', 行き先: 日記か ? '絵日記' : 'いつもどおり', 撮: Number(f.lastModified) || Date.now() }; });
    }, function (e) { if (日記か) throw e; return そのまま(); }); // 開けない絵（HEIC など）は そのまま送る（重さは呼ぶ側が見る）
  }
  // ---- 📥 ストック（棚）。版8: 元の宿の「まとめて送る」と同じ形。中身は この塊に1つだけ（チャットも質問箱も試しも同じ引き出しに入る＝横）
  //   ためるとすぐ欄の上に「▾ 📥 ためた N通」が出る。行を押すと欄へ戻す、✕ で消す、📮 まとめて送る（N）で1通にして送る
  var 貯めの最多 = 20, 貯めの字の上限 = 4000, 一度の荷 = 6; // 一度の荷: 宿が1通で受けとれる数（HONKAN_DRAWER_FILES）。上げid の荷（宿へ欠片で上げた荷）は数えない
  var 引き = { 品: null, 描き手: [] };
  function 引きの品() {
    if (引き.品) return 引き.品;
    var a = 道具.しまう.読む('貯め', null);
    if (!Array.isArray(a)) { a = 道具.しまう.読む('貯め-チャット', []); if (!Array.isArray(a)) a = []; } // 版7までの置き場から引っ越す
    return (引き.品 = a);
  }
  function 引きを書く() { 道具.しまう.書く('貯め', 引き.品); 引き.描き手.forEach(function (f) { try { f(); } catch (e) { } }); }
  var 荷の預け = {}; // 貯めの荷: id → 荷々（開いている間）。端末には 絵の倉 に置く（しまう は小さく保つ）
  function 荷の札(id) { return '貯めの荷/' + id; }
  function 荷を出す(x) {
    if (!x.荷) return Promise.resolve([]);
    if (荷の預け[x.荷]) return Promise.resolve(荷の預け[x.荷]);
    return 道具.絵.取る(荷の札(x.荷), function () { return Promise.reject(new Error('ない')); }).then(function (b) { return b.text(); }).then(function (t) { var a = JSON.parse(t); 荷の預け[x.荷] = a; return a; })
      .catch(function () { 道具.知らせ.出す('「' + String(x.字).slice(0, 12) + '」の写真は、この端末から消えていたよ'); return []; });
  }
  function 荷の名(a) { return a.map(function (y) { return y.名前; }).join('・'); }
  function ためる(t, 静か, 荷々) {
    t = String(t || '').trim(); 荷々 = Array.isArray(荷々) ? 荷々.slice() : [];
    if (!t && !荷々.length) return false;
    if (!t) t = '（' + (荷々.every(function (y) { return /^image\//.test(y.型 || ''); }) ? '写真' : 'ファイル') + 荷々.length + 'つ）';
    var 品 = 引きの品();
    if (品.length >= 貯めの最多) { 道具.知らせ.出す('ストックは' + 貯めの最多 + '個までだよ。先にまとめて送ってね'); return false; }
    if (t.length > 貯めの字の上限) { 道具.知らせ.出す('1つ' + 貯めの字の上限 + '字までだよ'); return false; }
    var x = { 字: t, 時: Date.now() };
    if (荷々.length) {
      x.荷 = 'k' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); x.荷数 = 荷々.length; x.荷名 = 荷の名(荷々).slice(0, 200);
      荷の預け[x.荷] = 荷々;
      道具.絵.取る(荷の札(x.荷), function () { return new Blob([JSON.stringify(荷々)], { type: 'application/json' }); }).catch(function () { });
    }
    品.push(x); 引きを書く();
    if (!静か) 道具.知らせ.出す('📥 ストックに入れたよ（' + 品.length + '/' + 貯めの最多 + '）');
    return true;
  }
  function 貯めを作る(枠, 組, 次, o) { // 組 の 次 の前に 📥 を置く
    var ボ = document.createElement('button'); ボ.className = 'nyu-貯'; ボ.setAttribute('aria-label', 'ストックに入れる');
    組.insertBefore(ボ, 次);
    var 棚 = document.createElement('div'); 棚.className = 'nyu-棚'; 棚.hidden = true;
    var 頭 = document.createElement('button'); 頭.className = 'nyu-棚の頭'; 棚.appendChild(頭);
    var 並び = document.createElement('div'); 並び.className = 'nyu-棚の並び'; 棚.appendChild(並び);
    var まとめ = document.createElement('button'); まとめ.className = 'nyu-まとめ'; 棚.appendChild(まとめ);
    var 口 = { 棚: 棚, ためるを押した: null, 戻す: null };
    function たたむ(v) { if (v === undefined) return !!道具.しまう.読む('貯めをたたむ', false); 道具.しまう.書く('貯めをたたむ', !!v); }
    ボ.onclick = function () { if (口.ためるを押した) 口.ためるを押した(); };
    頭.onclick = function () { たたむ(!たたむ()); 描く(); };
    口.開け閉め = function () { if (!引きの品().length) { 道具.知らせ.出す('書いてから 📥 を押すと、ここにたまるよ'); return; } たたむ(!たたむ()); 描く(); };
    var 送り中 = false;
    まとめ.onclick = function () {
      if (送り中 || (口.止まるか && 口.止まるか())) return;
      if (口.書きかけ && 口.書きかけ() && 口.ためるを押した) 口.ためるを押した(); // 欄の字も最後の1通に
      var 品 = 引きの品(); if (!品.length) return;
      var 送る品 = 品.slice(); 送り中 = true;
      Promise.all(送る品.map(荷を出す)).then(function (荷々々) {
        送り中 = false;
        var 全荷 = [].concat.apply([], 荷々々), 字の荷 = 全荷.filter(function (y) { return !y.上げid && y.行き先 !== '絵日記'; }).length;
        if (字の荷 > 一度の荷) { 道具.知らせ.出す('写真とファイルは1回に' + 一度の荷 + 'つまで（いま' + 字の荷 + 'つ）。行を押して欄に戻し、分けて送ってね'); return; }
        var 文 = 送る品.map(function (x, i) { var a = 荷々々[i]; return (i + 1) + '. ' + x.字 + (a.length ? '\n（📎 ' + 荷の名(a) + '）' : ''); }).join('\n\n');
        var r = typeof o.まとめて送る === 'function' ? o.まとめて送る(送る品.map(function (x) { return x.字; }), 文, 全荷) : (typeof o.送る === 'function' ? o.送る(文, 全荷) : false);
        if (r === false) return; // 送れなかったら残す
        var 今の = 引きの品(); 送る品.forEach(function (x) { var j = 今の.indexOf(x); if (j >= 0) 今の.splice(j, 1); if (x.荷) delete 荷の預け[x.荷]; }); 引きを書く();
      }, function () { 送り中 = false; });
    };
    function 描く() {
      var 品 = 引きの品(), 畳 = たたむ();
      ボ.textContent = 品.length ? '📥' + 品.length : '📥'; ボ.setAttribute('data-ある', 品.length ? '1' : '0');
      棚.hidden = !品.length; 棚.toggleAttribute('data-たたむ', 畳);
      頭.textContent = (畳 ? '▸' : '▾') + ' 📥 ためた ' + 品.length + '通（押すと' + (畳 ? 'ひらく' : 'たたむ') + '）';
      まとめ.textContent = '📮 まとめて送る（' + 品.length + '）';
      並び.textContent = '';
      品.forEach(function (x, i) {
        var 行 = document.createElement('div'); 行.className = 'nyu-棚の品';
        var 字 = document.createElement('button'); 字.className = 'nyu-棚の字'; 字.textContent = (i + 1) + '. ' + 場所の見せ字(x.字) + (x.荷数 ? '  🖼' + x.荷数 : ''); 字.title = '押すと欄に戻す';
        字.onclick = function () {
          function 戻る(a) { var j = 引きの品().indexOf(x); if (j < 0) return; 引きの品().splice(j, 1); if (x.荷) delete 荷の預け[x.荷]; 引きを書く(); if (口.戻す) 口.戻す(x.荷数 && /^（.*）$/.test(x.字) ? '' : x.字, a); }
          if (!x.荷) 戻る([]); else if (荷の預け[x.荷]) 戻る(荷の預け[x.荷]); else 荷を出す(x).then(戻る);
        };
        var 消 = document.createElement('button'); 消.className = 'nyu-棚の消'; 消.textContent = '✕'; 消.setAttribute('aria-label', (i + 1) + '番を消す');
        消.onclick = function () { 品.splice(i, 1); 引きを書く(); };
        行.appendChild(字); 行.appendChild(消); 並び.appendChild(行);
      });
    }
    引き.描き手.push(描く);
    描く();
    口.外の口 = { 数: function () { return 引きの品().length; }, 足す: ためる };
    return 口;
  }
  // 声を付ける（版16 12-19「メモとホワイトボードにも宿のマイク。話してるそばから灰色の字、止めると字に」・版28 で宿じゅうの 🎤 がこれ1つに）
  //   声を付ける(欄, ボタン, o?) → { 押す(), 止める(), 捨てる(), 録ってるか(), 忙しいか(), 待つ(ms) }。ボタンは 部品.マイク（無しでもよい）。押す() で録りはじめ・もう一度で止める
  //   スマホの文字起こし（小窓は Android・Chrome は Google の聞きとり）があれば先に使う。黙っても止まらず ■ まで聞く。無い時は 録って 宿の聞きとり で字にする
  //   o.仮 灰色の字の置き場（なければ欄のすぐ下に作る）・o.仮を見せる(字, 秒) 見せ方・（前の版の o.末尾に は無くした）（なければカーソルの所）・o.入った(欄)・o.変わった() 録る／止まる／字になるたび
  var 控えの受け手たち = []; // 控えの声が字になった時、待っている欄に渡す（受け手は塊に1つしか置けないので、欄ごとの分はここに並べる）
  if (道具.マイク.控えの受け手) 道具.マイク.控えの受け手(function (x, 文) { return 控えの受け手たち.some(function (f) { return f(x, 文); }); });
  // カーソルの行を見せる: 欄の中を巻き、それでも画面の外なら 欄をのせた箱も巻く（ほかの所を読んでいる時に引っぱらないよう、箱を巻くのは欄に目がある時だけ）
  var 写し身 = null;
  function 行の所(欄) { // カーソルの行の上端（欄の中身の頭からの px）と行の高さ
    var c = getComputedStyle(欄), 行 = parseFloat(c.lineHeight) || parseFloat(c.fontSize) * 1.45, 位 = 欄.selectionEnd, v = 欄.value;
    if (欄.tagName !== 'TEXTAREA') return null;
    if (位 >= v.length) return { 上: 欄.scrollHeight - parseFloat(c.paddingBottom || 0) - 行, 行: 行 };
    if (!写し身) { 写し身 = document.createElement('div'); 写し身.setAttribute('aria-hidden', 'true'); }
    ['fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'letterSpacing', 'lineHeight', 'textIndent', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'tabSize', 'wordSpacing'].forEach(function (k) { 写し身.style[k] = c[k]; });
    写し身.style.cssText += ';position:absolute;visibility:hidden;left:-9999px;top:0;height:auto;border:0;box-sizing:border-box;white-space:pre-wrap;overflow-wrap:break-word;word-break:' + c.wordBreak + ';width:' + 欄.clientWidth + 'px';
    写し身.textContent = v.slice(0, 位); var 印 = document.createElement('span'); 印.textContent = v.slice(位, 位 + 1) || '.'; 写し身.appendChild(印); document.body.appendChild(写し身);
    var 上 = 印.offsetTop; 写し身.remove(); return { 上: 上, 行: 行 };
  }
  function 追う(欄) {
    try {
      if (!欄.clientHeight) return;
      if (欄.tagName !== 'TEXTAREA') { if (欄.selectionEnd >= 欄.value.length) 欄.scrollLeft = 欄.scrollWidth; return; }
      var p = 行の所(欄); if (!p) return;
      if (欄.selectionEnd >= 欄.value.length) 欄.scrollTop = 欄.scrollHeight;
      else if (p.上 + p.行 + 4 > 欄.scrollTop + 欄.clientHeight) 欄.scrollTop = p.上 + p.行 + 4 - 欄.clientHeight;
      else if (p.上 - 2 < 欄.scrollTop) 欄.scrollTop = Math.max(0, p.上 - 2);
      var 根 = 欄.getRootNode ? 欄.getRootNode() : document; if (根.activeElement !== 欄) return;
      for (var e = 欄.parentNode || null; e; e = e.parentNode || e.host) {
        if (e.nodeType !== 1 || !/(auto|scroll)/.test(getComputedStyle(e).overflowY) || e.scrollHeight <= e.clientHeight) continue;
        var 下 = 欄.getBoundingClientRect().top + 欄.clientTop + p.上 - 欄.scrollTop + p.行, q = e.getBoundingClientRect(), v = window.visualViewport, 底 = Math.min(q.bottom, v ? v.offsetTop + v.height : window.innerHeight);
        if (下 + 6 > 底) e.scrollTop += 下 + 6 - 底; else if (下 - p.行 - 6 < q.top) e.scrollTop -= q.top - (下 - p.行 - 6);
      }
    } catch (x) { }
  }
  function 声を付ける(欄, ボ, o) {
    o = o || {}; var 今 = null, 待ち = 0, 開け中 = 0, 待ち人 = [], 仮の今 = '', 道 = '', 光針 = 0, 触った = false;
    欄.addEventListener('focus', function () { 触った = true; }); try { if ((欄.getRootNode ? 欄.getRootNode() : document).activeElement === 欄) 触った = true; } catch (e) { }
    var 仮 = o.仮 || document.createElement('div');
    if (!o.仮) { 仮.className = '土台-仮 土台-欄の仮'; 仮.hidden = true; if (欄.parentNode) 欄.parentNode.insertBefore(仮, 欄.nextSibling); }
    function 忙しいか() { return !!今 || 待ち > 0; }
    function 見た目() {
      if (!今) 届いた(true);
      if (ボ) { ボ.setAttribute('data-録る', 今 ? '1' : ''); ボ.setAttribute('data-開く', 開け中 ? '1' : ''); ボ.setAttribute('aria-pressed', 今 ? 'true' : 'false'); ボ.title = 今 ? 'とめる' : 待ち ? '字にしてるよ…' : '声で書く'; ボ.setAttribute('aria-label', 今 ? '声で書くのを止める' : '声で書く'); }
      if (typeof o.変わった === 'function') try { o.変わった(); } catch (e) { }
      if (!忙しいか()) { var 人 = 待ち人; 待ち人 = []; 人.forEach(function (f) { f(); }); }
    }
    // 声の光: v は 0〜1。目もりが来ない聞き方では、字が来た時だけ光る
    function 光る(v) { [ボ, o.光る玉 && o.光る玉()].forEach(function (b) { if (b) b.style.setProperty('--声', (+v || 0).toFixed(2)); }); clearTimeout(光針); if (v) 光針 = setTimeout(function () { 光る(0); }, 350); }
    // 届いていない時の札（わけ と もう一度）。灰色の字とは別の物なので、欄には入らない
    var 札 = null, 札の字 = null, 札のボ = null, 届かず = '';
    function 届いた(b, わけ, 強い) {
      var 前 = 届かず; 届かず = b ? '' : 強い ? '強' : '弱'; if (ボ) ボ.setAttribute('data-届かず', 届かず === '強' ? '1' : '');
      if (b) { if (札) 札.hidden = true; if (前 && typeof o.変わった === 'function') try { o.変わった(); } catch (e) { } return; }
      if (!札) {
        札 = document.createElement('div'); 札.className = '土台-声の札' + (o.浮く札 ? ' dm-札' : ''); 札.setAttribute('role', 'status'); 札の字 = document.createElement('span'); 札.appendChild(札の字);
        札のボ = 道具.部品.ボタン(札, { 字: 'もう一度', 絵: '🔄', 形: '小', 押す: function () { もう一度(); } }); 札のボ.addEventListener('pointerdown', function (e) { e.preventDefault(); }); 札のボ.addEventListener('mousedown', function (e) { e.preventDefault(); });
        if (仮.parentNode) 仮.parentNode.insertBefore(札, 仮.nextSibling); if (o.浮く札) o.浮く札(札);
      }
      札の字.textContent = (強い ? '🔇 ' : '👂 ') + わけ; 札のボ.hidden = !強い; 札.hidden = false; if (typeof o.変わった === 'function') try { o.変わった(); } catch (e) { }
    }
    function もう一度() { var 前 = 道; 止める(false); 押す(前 === '端' ? '録' : '端'); }
    function 仮を見せる(t, 秒) { 仮の今 = t || ''; if (t && 届かず) 届いた(true); if (o.仮を見せる) { o.仮を見せる(仮の今, 秒); return; } 仮.textContent = 仮の今; 仮.hidden = !t; if (t) 仮.scrollTop = 仮.scrollHeight; }
    function 入れる(文) {
      if (!文) return;
      if (!欄.isConnected) { 道具.掲示板.出す(道具.合図.メモに足す, { 文: 文 }); 道具.知らせ.出す('🎤 欄が閉じていたから、話した字は 📝 ホワイトボード に入れておいたよ'); return; }
      var v = 欄.value, 位 = 触った && typeof 欄.selectionEnd === 'number' ? 欄.selectionEnd : v.length; // 目が離れていても、最後のカーソルの所に入れる。選んだ字は消さずに、そのうしろへ
      var 前 = v.slice(0, 位), 間 = /[A-Za-z0-9]$/.test(前) && /^[A-Za-z0-9]/.test(文) ? ' ' : ''; // 日本語どうしは空けない
      欄.value = 前 + 間 + 文 + v.slice(位);
      try { var k = (前 + 間 + 文).length; 欄.setSelectionRange(k, k); } catch (e) { }
      try { 欄.dispatchEvent(new Event('input', { bubbles: true })); } catch (e) { }
      追う(欄); if (typeof o.入った === 'function') try { o.入った(欄); } catch (e) { }
    }
    function 止める(捨てる) { var m = 今; 今 = null; 開け中 = 0; if (m) try { m.止める(!捨てる); } catch (e) { } if (捨てる) 仮を見せる(''); 見た目(); }
    // 版18（12-21 ケンジ「混んでいて字にできないとき、話したのが徒労に終わる」）: 字にできなかった片の音は手もとに残す。
    //   まず3秒後に1回だけ自分でやり直し、それでもだめなら 欄の下に「🔁 もう一度字にする」を出す（押すと順に字にして、欄に入れる）
    var 音々 = {}, 失敗 = [], やり直しボ = null;
    function やり直しを見せる() {
      if (!失敗.length) { if (やり直しボ) やり直しボ.hidden = true; return; }
      if (!やり直しボ) {
        やり直しボ = document.createElement('button'); やり直しボ.type = 'button'; やり直しボ.className = '部-ボ 土台-声のやり直し'; やり直しボ.setAttribute('data-形', '小');
        やり直しボ.onclick = function () { やり直す(); };
        if (仮.parentNode) 仮.parentNode.insertBefore(やり直しボ, 仮.nextSibling);
      }
      やり直しボ.hidden = false; やり直しボ.disabled = false;
      やり直しボ.textContent = '🔁 字にできなかった声が ' + 失敗.length + ' こ。もう一度字にする';
    }
    // 版25（12-22）: 字にできなかった声は 端末の控え（IndexedDB）にも残す。この欄が開いている間に宿が字にできたら、ここに入れる。閉じていたら ボイスメモ に入る
    var 控えid = typeof WeakMap === 'function' ? new WeakMap() : null;
    function 控えておく(w) { if (控えid && !控えid.has(w) && 道具.マイク.控える) 控えid.set(w, 道具.マイク.控える(w, '入力欄')); }
    function 控えを消す(w) { var id = 控えid && 控えid.get(w); if (id && 道具.マイク.控えから消す) 道具.マイク.控えから消す(id); }
    控えの受け手たち.push(function (x, 文) {
      var w = 失敗.filter(function (v) { return 控えid && 控えid.get(v) === x.id; })[0]; if (!w || !文) return false;
      失敗 = 失敗.filter(function (v) { return v !== w; }); 入れる(文); やり直しを見せる(); return true;
    });
    function やり直す() {
      var 列 = 失敗.slice(), 最後 = null; 失敗 = []; if (やり直しボ) { やり直しボ.disabled = true; やり直しボ.textContent = '字にしてるよ…'; }
      列.reduce(function (p, w) {
        return p.then(function () { return 道具.マイク.字にする(w).then(function (x) { if (x && x.文) { 控えを消す(w); 入れる(x.文); } else { 失敗.push(w); 最後 = x; } }, function () { 失敗.push(w); }); });
      }, Promise.resolve()).then(function () { やり直しを見せる(); if (失敗.length) 道具.知らせ.出す('まだ字にできなかったよ（' + (最後 && 最後.わけ || '混んでいる') + '）。声は残してあって、あとで自分でも字にするよ'); });
    }
    // スマホの文字起こし（12-21 ケンジ「最初の数秒しか聞き取らない」で チャットに入れた道）。混まない・黙っても続く。字だけで音は残らないので、止めた時・切れた時に灰色の字も入れる
    // 版42（01-02 頼まれた事: 録音の抜け）: 1回ごとに 耳の記録。小窓の文字起こしは 一言ごとに耳を作り直し、次の言葉の頭が抜ける（1秒あけて読むと 6回中6回）ので、
    //   小窓では 途切れない宿の録音を先に使う。字にする所が混んだら 10分だけ スマホの文字起こしを先に戻す（混んだ分の声は残って あとで字になる）。⚙ 👂 で 前の聞き方へ戻せる
    var 混んだ時 = 0, 記の頭 = '欄' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5) + ':', 記の数 = 0;
    function 記(id, 品) { var d = { id: id }; Object.keys(品).forEach(function (k) { d[k] = 品[k]; }); try { 道具.掲示板.出す(道具.合図.耳の記録, d); } catch (e) { } }
    function 端末が先() { if (!道具.マイク.端末で聞ける) return false; var 種 = 道具.マイク.端末で聞ける(); return !!種 && !(種 === '小窓' && 道具.しまう.共に読む('マイク/小窓の聞き方', '録音') !== '文字起こし' && Date.now() - 混んだ時 > 600000); }
    function 端末で() {
      function 残りを入れる() { var t = 仮の今; 仮を見せる(''); if (t) 入れる(t); }
      return 道具.マイク.端末で聞く({
        字になった: function (文) { 仮を見せる(''); 入れる(文); 記(記の頭 + (++記の数), { 所: '入力欄の🎤', 時: Date.now(), 字: Date.now(), 字数: 文.length, 文: 文, 耳: 'スマホの文字起こし' }); },
        仮の字: function (文) { 仮を見せる(文); }, 大きさ: function (v) { 光る(v); }, 届き: 届いた, 途切れた: 途切れた,
        おわり: function (わけ) { 残りを入れる(); 記(記の頭 + (++記の数), { 所: '入力欄の🎤', 時: Date.now(), 落: '耳が止まった: ' + (わけ || 'わけ不明'), 耳: 'スマホの文字起こし' }); 今 = null; 見た目(); if (わけ && !/止め/.test(わけ)) 道具.知らせ.出す('🎤 ' + わけ); },
        取られた: function () { 残りを入れる(); 今 = null; 開け中 = 0; 見た目(); }
      }).then(function (k) { return { 止める: function (送る) { k.止める(); if (送る) 残りを入れる(); } }; });
    }
    function 録って() {
      var 記の番 = {};
      return 道具.マイク.借りる({
        いつも録る: true, 最長ms: 85000, 区切りms: 6000, // 12-19: 6秒を過ぎた次の息つぎで区切って、話している間に前の片を字にしておく（止めた後は最後の片だけ待つ）
        仮の字: function (文, 番, 秒) { if (今) 仮を見せる(文, 秒); }, 大きさ: function (v) { if (今) 光る(v); }, 届き: function (b, わけ, 強い) { if (今) 届いた(b, わけ, 強い); }, 途切れた: 途切れた,
        片ができた: function (wav, 秒, 番) { if (秒 >= 1) 音々[番] = wav; },
        送りはじめ: function (秒, 番) { 待ち++; 見た目(); 記(記の番[番] = 記の頭 + (++記の数), { 所: '入力欄の🎤', 時: Date.now(), 秒: Math.round(秒), 耳: '宿の録音' }); },
        字になった: function (文, わけ, 番, x) {
          仮を見せる(''); var 記id = 記の番[番]; if (x && x.混雑 || /429|混んで|多すぎ/.test(わけ || '')) 混んだ時 = Date.now();
          if (記id) 記(記id, 文 ? { 字: Date.now(), 字数: 文.length, 文: 文 } : { 落: わけ ? '字にできない（声は残した）: ' + わけ : '声ではなさそう' });
          var w = 音々[番]; delete 音々[番];
          function 済んだ() { 待ち = Math.max(0, 待ち - 1); 見た目(); }
          function だめ() { 失敗.push(w); 控えておく(w); やり直しを見せる(); 済んだ(); }
          if (文) 入れる(文);
          else if (わけ && w) { // 3秒後に1回だけ自分でやり直す。だめなら残して 🔁（版24: 混んでいたら 待つ秒 のあとにも自分で）
            setTimeout(function () { 道具.マイク.字にする(w).then(function (x) { if (x && x.文) { 入れる(x.文); 済んだ(); } else だめ(); }, だめ); }, 3000); return;
          } else if (わけ) 道具.知らせ.出す('字にできなかったよ（' + わけ + '）');
          済んだ();
        },
        長すぎ: function () { 道具.知らせ.出す('85秒になったので、区切って字にするね'); },
        取られた: function () { 今 = null; 開け中 = 0; 仮を見せる(''); 見た目(); }
      });
    }
    function 途切れた(わけ) { 止める(false); if (わけ) 道具.知らせ.出す('🎤 ' + わけ); } // 線が切れた・画面を離れた: ここまでの声は字にして入れる
    function 押す(どれ) {
      if (今) { 止める(false); return; }
      if (開け中 && Date.now() - 開け中 < 6000) return; // 開いている途中の二度押し。許可の窓で止まったままなら、6秒たてばまた押せる
      var 私 = 開け中 = Date.now(), 端 = どれ === '端' ? !!(道具.マイク.端末で聞ける && 道具.マイク.端末で聞ける()) : どれ !== '録' && 端末が先(); 道 = 端 ? '端' : '録'; 見た目();
      setTimeout(function () { if (開け中 === 私) 道具.知らせ.出す('🎤 マイクがまだ開かないよ。許可の窓が出ていないか見てね'); }, 6000);
      (端 ? 端末で() : 録って()).then(function (m) { if (開け中 !== 私) { try { m.止める(false); } catch (e) { } return; } 開け中 = 0; 今 = m; 見た目(); }, function (e) {
        if (開け中 !== 私) return; 開け中 = 0; 見た目();
        道具.知らせ.出す((端 ? '🎤 スマホの文字起こしが開けなかったよ（' : 'マイクが開けなかったよ（') + (e && (e.message || e.name) || e) + '）');
      });
    }
    見た目();
    return {
      押す: function () { 押す(); }, 開いてるか: function () { return !!開け中; }, 届かないか: function () { return 届かず === '強'; }, 止める: function () { 止める(false); }, 捨てる: function () { if (今 || 開け中) 止める(true); }, 録ってるか: function () { return !!今; }, 忙しいか: 忙しいか,
      待つ: function (ms) { return new Promise(function (ok) { if (!忙しいか()) return ok(true); var 針 = setTimeout(function () { ok(false); }, ms || 12000); 待ち人.push(function () { clearTimeout(針); ok(true); }); }); }
    };
  }
  道具.入力.預ける(Object.freeze({ 版: 'v37', 絵を指す: 絵を指す, 絵の場所: 絵の場所, 場所を足す: 場所を足す, 場所の見せ字: 場所の見せ字, 盆の品: 盆の品, 声を付ける: 声を付ける, 作る: 作る, ためる: ためる, 縮める: 縮める, 貯めの数: function () { return 引きの品().length; } }));
});
