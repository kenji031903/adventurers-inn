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
土台.塊を登録({ 名前: '入力欄', 版: 'v25', 道具: ['入力', 'マイク', 'しまう', '知らせ', '口', '絵', '小窓'], 席: 'なし', 聞く: [], 出す: [] }, function (道具) {
  function 作る(箱, o) {
    o = o || {};
    var 枠 = document.createElement('div'); 枠.className = 'nyu';
    var 欄 = document.createElement('textarea'); 欄.className = 'nyu-欄'; 欄.rows = 1; 欄.placeholder = o.置き文 || '話す';
    var 帯 = document.createElement('div'); 帯.className = 'nyu-帯';
    var マ = document.createElement('button'); マ.className = 'nyu-マ'; マ.textContent = '🎤'; マ.setAttribute('aria-label', '声で書く');
    var 状 = document.createElement('span'); 状.className = 'nyu-状';
    var 送 = document.createElement('button'); 送.className = 'nyu-送'; 送.textContent = '➤'; 送.setAttribute('aria-label', '送る');
    // 版17（12-19 ケンジ「外で使う時は小窓のチャットで字にしてコピペ」）: 欄に字がある間だけ ➤ の左に小さな 📋。押すと送らずに写す
    var 写 = document.createElement('button'); 写.className = 'nyu-写'; 写.textContent = '📋'; 写.setAttribute('aria-label', '送らずに写す'); 写.title = '送らずに写す'; 写.hidden = true;
    帯.appendChild(マ); 帯.appendChild(状); 帯.appendChild(写); 帯.appendChild(送);
    var 会 = null, 会場 = null, 会中 = false;
    if (typeof o.会話 === 'function') {
      会 = document.createElement('button'); 会.className = 'nyu-会'; 会.textContent = '●'; 会.setAttribute('aria-label', '声で話す');
      帯.insertBefore(会, マ);
      会場 = document.createElement('div'); 会場.className = 'nyu-会場'; 会場.hidden = true;
      会.onclick = function () { 会話を始める({}); };
    }
    function 会話を始める(追加) {
      if (!会 || 会中) return false;
      if (マの今) マを止める(true);
      会中 = true; 枠.setAttribute('data-会話', '1'); 会場.hidden = false;
      o.会話(会場, function 戻す() { 会中 = false; 枠.removeAttribute('data-会話'); 会場.hidden = true; 会場.textContent = ''; }, 追加 || {});
      return true;
    }
    var 貯 = o.貯める ? 貯めを作る(枠, 帯, 送, o) : null;
    var 荷 = o.荷物 ? 荷を作る(枠, 帯, 欄) : null;
    var 仮 = document.createElement('div'); 仮.className = '土台-仮'; 仮.hidden = true; // 話している間の灰色の字（マイクの口の 仮の字）
    枠.appendChild(欄); 枠.appendChild(仮); 枠.appendChild(帯); if (会場) 枠.appendChild(会場); 箱.appendChild(枠);
    var 仮秒 = document.createElement('div'); 仮秒.className = '土台-仮の秒'; 仮秒.hidden = true; 枠.insertBefore(仮秒, 帯);
    var 仮の最後 = '';
    function 仮を見せる(t, 秒) { if (t) 仮の最後 = t; 仮.textContent = t || ''; 仮.hidden = !t; 仮秒.textContent = t && 秒 ? 秒.文 : ''; 仮秒.hidden = !(t && 秒); }
    var 話題 = '', 話題札 = document.createElement('div'); 話題札.className = 'nyu-話題'; 話題札.hidden = true; 枠.insertBefore(話題札, 欄);
    var 話題の字 = document.createElement('span'); 話題札.appendChild(話題の字);
    var 話題の消 = document.createElement('button'); 話題の消.textContent = '×'; 話題の消.setAttribute('aria-label', '話題の札を外す'); 話題札.appendChild(話題の消);
    // 版21（12-21 ケンジ「メッセージにリプライ送れるように」）: 種 '返信' は「＞ だれ「…」」を頭に付けて送る
    var 話題の種 = '';
    function 話題を付ける(t, 種) { 話題 = String(t || '').slice(0, 80); 話題の種 = 話題 ? (種 || '') : ''; 話題の字.textContent = (話題の種 === '返信' ? '↩ ' : '') + 話題; 話題札.hidden = !話題; 話題札.setAttribute('data-種', 話題の種); }
    話題の消.onclick = function () { 話題を付ける(''); 欄.focus(); };
    function 頭(v) { return 話題 && v ? (話題の種 === '返信' ? '＞ ' + 話題 + '\n' : '【' + 話題 + ' の話】\n') + v : v; }
    if (貯) 枠.insertBefore(貯.棚, 欄);
    if (荷) { 枠.insertBefore(荷.選び, 欄); 枠.insertBefore(荷.並び, 欄); }
    var 下書きの鍵 = '下書き-' + String(o.名前 || 'ふつう');
    欄.value = 道具.しまう.読む(下書きの鍵, '') || '';
    function 高さ() { 欄.style.height = 'auto'; 欄.style.height = Math.min(欄.scrollHeight, Math.round(window.innerHeight * 0.4)) + 'px';  写を見せる(); }
    function 写を見せる() { 写.hidden = !欄.value.trim(); }
    欄.addEventListener('input', function () { 高さ(); 道具.しまう.書く(下書きの鍵, 欄.value); 写を見せる(); });
    写を見せる();
    写.addEventListener('pointerdown', function (e) { e.preventDefault(); }); // 押してもキーボードを閉じない
    写.onclick = function () {
      var v = 欄.value.trim(); if (!v) return;
      function できた() { 写.textContent = '✓'; setTimeout(function () { 写.textContent = '📋'; }, 1200); 道具.知らせ.出す('📋 写したよ。貼りたいところで長押し→貼り付け'); }
      function 古い道() { try { var t = document.createElement('textarea'); t.value = v; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;left:-9999px;top:0'; document.body.appendChild(t); t.select(); var ok = document.execCommand('copy'); document.body.removeChild(t); if (ok) できた(); else 道具.知らせ.出す('写せなかった。欄を長押しして全選択→コピーしてね'); } catch (e) { 道具.知らせ.出す('写せなかった。欄を長押しして全選択→コピーしてね'); } }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v).then(できた, 古い道); else 古い道();
    };
    // スマホは Enter で改行、パソコンは Ctrl+Enter で送る
    欄.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' && (ev.ctrlKey || ev.metaKey) && !ev.isComposing) { ev.preventDefault(); 送る(); } });
    var 送り待ち = 0;
    function 送る() {
      // 録っている・字にしている途中: 止めて、字になったら送る
      if (マの今 || 字待ち) {
        if (!送り待ち) { 送り待ち = setTimeout(待ちを送る, 12000); 仮の最後 = 仮.textContent || 仮の最後; }
        if (マの今) マを止める(false); 状.textContent = '字にしてから送るね…';
        setTimeout(function () { if (送り待ち && !マの今 && !字待ち) 待ちを送る(); }, 1500); // 止めても字にする片がなかったとき
        return;
      }
      var v = 欄.value.trim(), 品 = 荷 ? 荷.品() : [];
      if (荷 && 荷.読み中()) { 道具.知らせ.出す('写真を縮めているところ。少し待ってね'); return; }
      if (!v && !品.length) return;
      if (マの今) マを止める(true);
      if (typeof o.送る !== 'function') return;
      if (o.送る(頭(v), 品) === false) return; // 送れなかったときは 欄も棚もそのまま
      欄.value = ''; 道具.しまう.書く(下書きの鍵, ''); 高さ(); if (荷) 荷.空に();
    }
    function 待ちを送る() {
      clearTimeout(送り待ち); 送り待ち = 0;
      if (!欄.value.trim() && 仮の最後) { 欄.value = 仮の最後; 高さ(); } // 字が来なかったら灰色の字で
      仮の最後 = ''; 仮を見せる(''); 見た目(); 送る();
    }
    送.onclick = 送る;
    if (貯) {
      貯.ためるを押した = function () {
        var v = 欄.value.trim(), 品 = 荷 ? 荷.品() : [];
        if (荷 && 荷.読み中()) { 道具.知らせ.出す('付けたものを用意しているところ。少し待ってね'); return; }
        if (!v && !品.length) { 貯.開け閉め(); return; }
        if (ためる(頭(v), false, 品)) { 欄.value = ''; 道具.しまう.書く(下書きの鍵, ''); 高さ(); if (荷) 荷.空に(); }
      };
      貯.書きかけ = function () { return !!(欄.value.trim() || (荷 && 荷.品().length)) && !(荷 && 荷.読み中()); };
      貯.戻す = function (t, 荷々) {
        if (t) { 欄.value = 欄.value.trim() ? 欄.value.replace(/\s*$/, '') + '\n' + t : t; 高さ(); 道具.しまう.書く(下書きの鍵, 欄.value); }
        if (荷々 && 荷々.length) { if (荷) 荷.戻す(荷々); else 道具.知らせ.出す('この欄には写真を戻せないよ'); }
        欄.focus();
      };
    }
    var マの今 = null, 字待ち = 0; // 送り待ち は上（送る の前）
    function 見た目() { マ.setAttribute('data-光る', マの今 ? '1' : '0'); マ.textContent = マの今 ? '■' : '🎤'; 状.textContent = マの今 ? '🔴 録ってるよ' : 字待ち ? '字にしてるよ…' : ''; }
    function マを止める(送らず) { var m = マの今; マの今 = null; if (m) m.止める(!送らず); 見た目(); }
    // 版23（12-21 ケンジ「チャットのマイクが最初の数秒しか聞き取らない。Gboard の音声入力を使っている」）: 6秒ごとの片と3秒ごとの灰色の字で
    //   字にするサーバーを何度も呼び、すぐ「混んでいる」になって2つめ以降の片が落ちていた。スマホの文字起こし（小窓は Android・Chrome は Google の聞きとり。
    //   Gboard と同じ仕組み）があればそちらで聞く。黙っても止まらず、■ を押すまで聞き続ける。ないときだけ 今までの録って字にする道
    function 端末で書く() {
      var 決まった = '';
      return 道具.マイク.端末で聞く({
        字になった: function (文) { 仮を見せる(''); 欄.value += (/[A-Za-z0-9]$/.test(欄.value) && /^[A-Za-z0-9]/.test(文) ? ' ' : '') + 文; 高さ(); 道具.しまう.書く(下書きの鍵, 欄.value); 決まった = 文; },
        仮の字: function (文) { 仮を見せる(文); },
        おわり: function (わけ) { var 残り = 仮.textContent; if (残り) { 欄.value += 残り; 高さ(); } 仮を見せる(''); マの今 = null; 見た目(); if (わけ && !/止め/.test(わけ)) 道具.知らせ.出す('🎤 聞きとりが止まったよ（' + わけ + '）'); },
        取られた: function () { マの今 = null; 見た目(); }
      }).then(function (k) {
        マの今 = { 止める: function () { var 残り = 仮.textContent; k.止める(); if (残り) { 欄.value += 残り; 高さ(); 道具.しまう.書く(下書きの鍵, 欄.value); 仮の最後 = ''; } 仮を見せる(''); } };
        見た目();
      });
    }
    マ.onclick = function () {
      if (マの今) { マを止める(false); return; }
      if (道具.マイク.端末で聞ける && 道具.マイク.端末で聞ける()) { 端末で書く().catch(function (e) { 道具.知らせ.出す('🎤 スマホの文字起こしが開けなかったよ（' + (e && (e.message || e.name) || e) + '）'); }); return; }
      道具.マイク.借りる({
        いつも録る: true, 最長ms: 85000, 区切りms: 6000, // 12-19: 9秒を過ぎた次の息つぎで区切って、話している間に前の片を字にしておく（止めた後は最後の片だけ待つ）
        仮の字: function (文, 番, 秒) { 仮を見せる(文, 秒); },
        送りはじめ: function () { 字待ち++; 見た目(); },
        字になった: function (文, わけ) {
          字待ち = Math.max(0, 字待ち - 1); 仮を見せる('');
          if (文) { 欄.value += (/[A-Za-z0-9]$/.test(欄.value) && /^[A-Za-z0-9]/.test(文) ? ' ' : '') + 文; 高さ(); 道具.しまう.書く(下書きの鍵, 欄.value); }
          else if (わけ && !送り待ち) 道具.知らせ.出す('字にできなかったよ（' + わけ + '）');
          見た目();
          if (送り待ち && !字待ち && !マの今) 待ちを送る();
        },
        長すぎ: function () { 道具.知らせ.出す('85秒になったので、区切って字にするね'); },
        取られた: function () { マの今 = null; 見た目(); }
      }).then(function (m) { マの今 = m; 見た目(); }, function (e) { 道具.知らせ.出す('マイクが開けなかったよ（' + (e && (e.name || e.message) || e) + '）'); });
    };
    高さ(); 見た目();
    return { 欄: 欄, 送る: 送る, 貯め: 貯 ? 貯.外の口 : null, 入れる: function (t) { 欄.value = t; 高さ(); }, マを止める: function () { マを止める(true); }, 会話を始める: 会話を始める, 話題を付ける: function (t) { 話題を付ける(t); 欄.focus(); }, 返信を付ける: function (t) { 話題を付ける(t, '返信'); 欄.focus(); } };
  }
  // ---- ＋ 荷物（写真・スクショ・ファイル）。中身はこの端末のメモリだけに置き、送ったら手放す（話の帳には名前しか残さない）
  var 荷の最多 = 6, 荷の重さ = 5 * 1024 * 1024, 縮めの長辺 = 2560, 縮めの重さ = 2.5e6;
  function 荷を作る(枠, 帯, 欄) {
    var 品々 = [], 読み = 0, 行き = 'いつもどおり';
    var 足 = document.createElement('button'); 足.className = 'nyu-荷'; 足.textContent = '＋'; 足.setAttribute('aria-label', '写真やファイルを付ける');
    帯.insertBefore(足, 帯.firstChild);
    var 取り = document.createElement('input'); 取り.type = 'file'; 取り.multiple = true; 取り.hidden = true; 帯.appendChild(取り);
    var 選び = document.createElement('div'); 選び.className = 'nyu-荷の選び'; 選び.hidden = true;
    var 並び = document.createElement('div'); 並び.className = 'nyu-荷の並び'; 並び.hidden = true;
    [['🖼 写真・スクショ', 'image/*', 'いつもどおり'], ['📔 絵日記へ', 'image/*', '絵日記'], ['📎 ファイル', '', 'いつもどおり']].forEach(function (x) {
      var b = document.createElement('button'); b.className = 'nyu-荷の選びの札'; b.textContent = x[0];
      b.onclick = function () { 選び.hidden = true; 行き = x[2]; if (x[1]) 取り.setAttribute('accept', x[1]); else 取り.removeAttribute('accept'); 取り.click(); };
      選び.appendChild(b);
    });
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
    足.onclick = function () { 選び.hidden = !選び.hidden; };
    // 版7: ほかの所を触ったら棚をしまう（＋を押すまでは出ない。12-18 ケンジ）
    document.addEventListener('pointerdown', function (ev) { if (!選び.hidden && !選び.contains(ev.target) && ev.target !== 足) 選び.hidden = true; }, true);
    取り.addEventListener('change', function () { 足す(Array.prototype.slice.call(取り.files || []), 行き); 取り.value = ''; });
    欄.addEventListener('paste', function (ev) {
      var fs = 貼った品(ev && ev.clipboardData);
      if (!fs.length) { var 字 = ev && ev.clipboardData ? ev.clipboardData.getData('text') : ''; if (!字 && 道具.小窓.画像を貼れる && 道具.小窓.画像を貼れる()) { ev.preventDefault(); 小窓の画像を貼る(); } return; }
      ev.preventDefault(); 足す(fs, 'いつもどおり');
    });
    枠.addEventListener('dragover', function (ev) { if (ev.dataTransfer) ev.preventDefault(); });
    枠.addEventListener('drop', function (ev) { var fs = ev.dataTransfer ? Array.prototype.slice.call(ev.dataTransfer.files || []) : []; if (!fs.length) return; ev.preventDefault(); 足す(fs, 'いつもどおり'); });
    function 足す(fs, 先) {
      fs.forEach(function (f0) { 絵の頭を見る(f0).then(function (f) { 一つ足す(f, 先); }); });
    }
    function 一つ足す(f, 先) {
      [f].forEach(function (f) {
        if (品々.length + 読み >= 荷の最多) { 道具.知らせ.出す('1回に' + 荷の最多 + 'つまでだよ'); return; }
        // 版21（12-21 ケンジ「5MB以上のPNGが送れなかった」）: 型が空の絵（小窓の選び・貼りつけで型が付かないことがある）も、名前で絵と見て縮める
        if (先 === '絵日記' && !絵の品か(f)) { 道具.知らせ.出す('絵日記へは写真だけだよ'); return; }
        if (先 !== '絵日記' && (/^video\//.test(f.type || '') || (!絵の品か(f) && f.size > 荷の重さ))) { 大きいのを足す(f); return; }
        読み++; 描く();
        縮める(f, 先).then(function (x) {
          読み--;
          if (!x) { 道具.知らせ.出す((f.name || 'ファイル') + ' は読めなかったよ'); }
          else if (x.b64.length * 0.75 > 荷の重さ) 道具.知らせ.出す(x.名前 + ' は大きすぎるみたい（5MBまで）');
          else 品々.push(x);
          描く();
        }, function () { 読み--; 道具.知らせ.出す((f.name || 'ファイル') + ' は読めなかったよ'); 描く(); });
      });
    }
    // 大きい荷（動画・5MB超のファイル）: 宿のサーバーへ欠片で上げる（版19）。上げ終わるまで送れない（読み に数える）。今の入口は 約843KB まで
    var 上げ中 = [];
    function 大きいのを足す(f) {
      if (f.size > 上げの上限()) { 道具.知らせ.出す((f.name || 'ファイル') + ' は大きすぎるよ（今の宿は約' + Math.floor(上げの上限() / 1000) + 'KBまで）'); return; }
      var 名 = String(f.name || 'ファイル').replace(/[\\/:*?"<>|\u0000-\u001f]/g, '_').slice(0, 80), 札 = { 名前: 名, 割: 0 };
      上げ中.push(札); 読み++; 描く();
      Promise.all([上げる(f, 名, function (割) { 札.割 = 割; 描く(); }), /^video\//.test(f.type || '') ? 動画のこま(f) : Promise.resolve([])]).then(function (r) {
        品々.push({ 名前: 名, 型: f.type || 'application/octet-stream', 上げid: r[0], 大きさ: f.size, こま: r[1], 絵: r[1][0] ? 'data:image/jpeg;base64,' + r[1][0] : '', 行き先: 'いつもどおり', 撮: Number(f.lastModified) || Date.now() });
      }, function (e) { 道具.知らせ.出す(名 + ' を上げられなかったよ（' + String(e && (e.わけ || e.message) || e).slice(0, 40) + '）'); }).then(function () { 上げ中.splice(上げ中.indexOf(札), 1); 読み--; 描く(); });
    }
    function 描く() {
      並び.textContent = ''; 並び.hidden = !品々.length && !読み;
      足.textContent = 品々.length ? '＋' + 品々.length : '＋';
      品々.forEach(function (x, i) {
        var c = document.createElement('div'); c.className = 'nyu-荷の品'; if (x.行き先 === '絵日記') c.setAttribute('data-日記', '1');
        if (x.絵) { var im = document.createElement('img'); im.className = 'nyu-荷の絵'; im.alt = ''; im.src = x.絵; c.appendChild(im); }
        var n = document.createElement('span'); n.className = 'nyu-荷の名'; n.textContent = (x.行き先 === '絵日記' ? '📔 ' : (x.上げid ? '☁ ' : x.絵 ? '' : '📎 ')) + x.名前; c.appendChild(n);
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
      上げ中.forEach(function (u) { var w = document.createElement('div'); w.className = 'nyu-荷の品'; w.textContent = '⏫ ' + u.名前.slice(0, 16) + ' ' + Math.round(u.割 * 100) + '%'; 並び.appendChild(w); });
      if (読み > 上げ中.length) { var w = document.createElement('div'); w.className = 'nyu-荷の品'; w.textContent = '⏳ 縮めてるよ…'; 並び.appendChild(w); }
    }
    function 戻す(a) { a.forEach(function (x) { if (品々.length < 荷の最多) 品々.push(x); else 道具.知らせ.出す(x.名前 + ' は入りきらなかったよ'); }); 描く(); }
    return { 選び: 選び, 並び: 並び, 品: function () { return 品々.slice(); }, 読み中: function () { return 読み > 0; }, 空に: function () { 品々 = []; 描く(); }, 戻す: 戻す };
  }
  // 版19（12-19 頼み67・写真が送れない）: 上げる荷(荷々): 1通に入らない写真（b64 の荷）を、宿のサーバーの 荷の上げ口 へ「上げid 付きの欠片」で上げ、{上げid, 名前, 型, 大きさ…} の荷にして返す。チャットが使う
  //   （前の版18 はドライブの上げ口URLが返ると見込んで直接 PUT していたが、サーバーは 上げid の欠片しか受けない約束だった＝食い違い）
  function 上げる荷(荷々) {
    return Promise.all((荷々 || []).map(function (x) {
      if (!x || x.上げid || !x.b64) return x;
      var bin = atob(x.b64), u8 = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
      var f = new Blob([u8], { type: x.型 || 'application/octet-stream' });
      return 上げる(f, x.名前 || '写真', function () { }).then(function (id) { return { 名前: x.名前, 型: x.型, 上げid: id, 大きさ: f.size, 絵: x.絵 || '', 行き先: x.行き先 || 'いつもどおり', 撮: x.撮 || Date.now() }; });
    }));
  }
  // ---- ☁ 宿のサーバーへ欠片で上げる（根幹/荷の上げ口: {上げid,名前,型,番,全部,b64} → {受けた,全部,揃った}。番は0から・全部は80まで）
  //   欠片の大きさ: サーバー本体は 1切れ3MB まで受けるが、宿の入口（JSONの口）は 荷の上げ口 の手紙を 20000字までしか通さない。
  //   だから今は 1切れ = b64 14400字（生 10800 バイト）にして、手紙ぜんたいを 20000字の中に収める → 1つの荷は 80切れ = 約 843KB まで。
  //   入口が 荷の上げ口 を大きい手紙の道に足したら 切れの字 を 4194304（生3MB）へ上げるだけでよい
  var 切れの字 = 4194304, 切れの数 = 80, 上げの席 = 3, 上げの待ち = [], 上げの今 = 0;
  function 切れの生() { return 切れの字 / 4 * 3; }
  function 上げの上限() { return 切れの生() * 切れの数; }
  function 席を取る() { return new Promise(function (ok) { if (上げの今 < 上げの席) { 上げの今++; ok(); } else 上げの待ち.push(ok); }); }
  function 席を返す() { var n = 上げの待ち.shift(); if (n) n(); else 上げの今--; }
  function 上げidを作る() {
    var 字 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789', a = new Uint8Array(24), s = '';
    (window.crypto || window.msCrypto).getRandomValues(a);
    for (var i = 0; i < a.length; i++) s += 字.charAt(a[i] % 字.length);
    return s;
  }
  function 上げる(f, 名, 進み) {
    var 生 = 切れの生(), 全 = Math.max(1, Math.ceil(f.size / 生)), id = 上げidを作る(), 型 = f.type || 'application/octet-stream';
    if (f.size > 上げの上限()) return Promise.reject({ わけ: '宿に上げられるのは約' + Math.floor(上げの上限() / 1000) + 'KBまで' });
    var 札 = String(名 || '写真').slice(0, 40);
    function 一切れ(番, 試し) {
      return b64で読む(f.slice(番 * 生, Math.min(f.size, (番 + 1) * 生))).then(function (b) {
        return 道具.口.呼ぶ(道具.道.荷の上げ口, { 上げid: id, 名前: 札, 型: 型, 番: 番, 全部: 全, b64: b });
      }).then(function (r) {
        if (!r || r.わけ || r.まちがい) throw { わけ: '宿が欠片を受けなかった' + (r && (r.わけ || r.まちがい) ? '：' + String(r.わけ || r.まちがい).slice(0, 40) : '') };
        進み((番 + 1) / 全);
        if (番 + 1 < 全) return 一切れ(番 + 1, 0);
        if (!r.揃った) throw { わけ: '宿で荷がそろわなかった' };
        return id;
      }, function (e) {
        if (e && e.わけ) throw e;
        if (試し < 2) return new Promise(function (ok) { setTimeout(ok, 1200 * (試し + 1)); }).then(function () { return 一切れ(番, 試し + 1); });
        throw { わけ: '宿へ上げられなかった（' + String(e && e.message || e).slice(0, 40) + '）' };
      });
    }
    return 席を取る().then(function () { return 一切れ(0, 0); }).then(function (r) { 席を返す(); return r; }, function (e) { 席を返す(); throw e; });
  }
  // 動画から3こま（AIが中身を見るため）。読めない端末なら こまなし
  function 動画のこま(f) {
    return new Promise(function (ok) {
      var u = URL.createObjectURL(f), v = document.createElement('video'), 出 = [], 済 = false, 時 = [0.15, 0.5, 0.85], i = 0;
      function 終わる() { if (済) return; 済 = true; clearTimeout(t); v.removeAttribute('src'); try { v.load(); } catch (e) { } URL.revokeObjectURL(u); ok(出); }
      var t = setTimeout(終わる, 12000);
      v.muted = true; v.playsInline = true; v.preload = 'auto';
      v.onerror = 終わる;
      v.onloadedmetadata = function () { if (!(v.duration > 0) || !v.videoWidth) { 終わる(); return; } v.currentTime = v.duration * 時[0]; };
      v.onseeked = function () {
        var k = Math.min(1, 720 / Math.max(v.videoWidth, v.videoHeight)), c = document.createElement('canvas');
        c.width = Math.round(v.videoWidth * k); c.height = Math.round(v.videoHeight * k);
        try { c.getContext('2d').drawImage(v, 0, 0, c.width, c.height); var d = c.toDataURL('image/jpeg', 0.7); if (/^data:image\/jpeg/.test(d)) 出.push(d.slice(d.indexOf(',') + 1)); } catch (e) { }
        c.width = c.height = 0; i++;
        if (i < 時.length) v.currentTime = v.duration * 時[i]; else 終わる();
      };
      v.src = u;
    });
  }
  // ---- ✏ 手直し（元の宿と同じ: 上に ✏️線・⭕丸・→矢印、下に ↩戻す・✕やめる・✓できた）。描くのは指を動かしたときだけ（常に回るループなし）
  function 手直し(x) {
    var bin = atob(x.b64), u8 = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    return 絵を開く(new Blob([u8], { type: x.型 })).then(function (開) {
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
        c.addEventListener('pointerdown', function (ev) { ev.preventDefault(); try { c.setPointerCapture(ev.pointerId); } catch (e) { } var p = 点(ev); 描き中 = 今 === '線' ? { 形: '線', 点: [p] } : { 形: 今, a: p, b: p }; 全部(); });
        c.addEventListener('pointermove', function (ev) {
          if (!描き中) return; var p = 点(ev);
          if (描き中.形 === '線') { var q = 描き中.点[描き中.点.length - 1]; 描き中.点.push(p); g.strokeStyle = '#e53935'; g.lineWidth = 太; g.lineCap = 'round'; g.beginPath(); g.moveTo(q[0], q[1]); g.lineTo(p[0], p[1]); g.stroke(); return; }
          描き中.b = p; if (!待ち) 待ち = requestAnimationFrame(function () { 待ち = 0; 全部(); });
        });
        function 離す() { if (!描き中) return; 跡.push(描き中); 描き中 = null; 全部(); }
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
    return out;
  }
  function b64で読む(blob) {
    return new Promise(function (ok, ng) { var r = new FileReader(); r.onload = function () { var u = String(r.result || ''); ok(u.slice(u.indexOf(',') + 1)); }; r.onerror = function () { ng(r.error); }; r.readAsDataURL(blob); });
  }
  function 絵を開く(f) {
    // 版18（頼み21・愛莉の本館の直しと同じ考え）: 大きすぎて丸ごと開けない写真は、縮めながら開く → だめなら img で開く
    function 包む(b) { return { 絵: b, w: b.width, h: b.height, 閉じる: function () { try { b.close(); } catch (e) { } } }; }
    if (typeof createImageBitmap === 'function') return createImageBitmap(f).then(包む, function () {
      return createImageBitmap(f, { resizeWidth: 縮めの長辺, resizeQuality: 'medium' }).then(包む, function () { return imgで開く(f); });
    });
    return imgで開く(f);
  }
  function imgで開く(f) {
    return new Promise(function (ok, ng) { var u = URL.createObjectURL(f), im = new Image(); im.onload = function () { ok({ 絵: im, w: im.naturalWidth, h: im.naturalHeight, 閉じる: function () { URL.revokeObjectURL(u); } }); }; im.onerror = function () { URL.revokeObjectURL(u); ng(new Error('絵として開けない')); }; im.src = u; });
  }
  function 描き出す(開, 長辺, 型, 画質) {
    var k = Math.min(1, 長辺 / Math.max(開.w, 開.h, 1)), c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(開.w * k)); c.height = Math.max(1, Math.round(開.h * k));
    var g = c.getContext('2d'); if (型 === 'image/jpeg') { g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); }
    g.drawImage(開.絵, 0, 0, c.width, c.height);
    return new Promise(function (ok) { c.toBlob(function (b) { c.width = c.height = 0; ok(b && b.type === 型 ? b : null); }, 型, 画質); });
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
  // 版22: 型も拡張子もない品は、頭の数バイトで絵か確かめて、型と拡張子を付けた File にして返す（絵でなければ そのまま）
  var 絵の頭 = [[/^\xFF\xD8\xFF/, 'image/jpeg', '.jpg'], [/^\x89PNG/, 'image/png', '.png'], [/^RIFF[\s\S]{4}WEBP/, 'image/webp', '.webp'], [/^GIF8/, 'image/gif', '.gif'], [/^[\s\S]{4}ftyp(heic|heix|mif1|msf1|heim|heis)/, 'image/heic', '.heic'], [/^[\s\S]{4}ftypavif/, 'image/avif', '.avif'], [/^BM/, 'image/bmp', '.bmp']];
  function 絵の頭を見る(f) {
    if (!f || 絵の品か(f) || /^video\//.test(f.type || '') || (f.type && f.type !== 'application/octet-stream') || typeof f.slice !== 'function') return Promise.resolve(f);
    return new Promise(function (ok) {
      try {
        var r = new FileReader();
        r.onload = function () {
          var u = new Uint8Array(r.result || new ArrayBuffer(0)), h = ''; for (var i = 0; i < u.length; i++) h += String.fromCharCode(u[i]);
          var m = 絵の頭.filter(function (x) { return x[0].test(h); })[0];
          if (!m) return ok(f);
          var 名 = String(f.name || '写真').replace(/\.[^.]*$/, '') + m[2];
          try { ok(new File([f], 名, { type: m[1], lastModified: f.lastModified || Date.now() })); } catch (e) { ok(f); }
        };
        r.onerror = function () { ok(f); };
        r.readAsArrayBuffer(f.slice(0, 16));
      } catch (e) { ok(f); }
    });
  }
  function 絵の品か(f) { return /^image\//.test(f.type || '') || (!f.type && /\.(png|jpe?g|webp|gif|heic|heif|avif|bmp)$/i.test(f.name || '')); }
  function 縮める(f, 先) {
    if (先 === '絵日記') return 撮った時(f).then(function (ms) {
      return 縮めるだけ(f, 先).then(function (x) { if (x) { var n = 日記の名(ms); x.撮 = ms; x.日 = n.日; x.想い出の名 = n.名; } return x; });
    });
    return 縮めるだけ(f, 先);
  }
  function 縮めるだけ(f, 先) {
    var 名 = String(f.name || '').replace(/[\\/:*?"<>|\u0000-\u001f]/g, '_').slice(0, 60);
    var 絵か = /^image\/(jpeg|png|webp|heic|heif|avif|bmp)$/.test(f.type || '') || (!f.type && /\.(png|jpe?g|webp|heic|heif|avif|bmp)$/i.test(f.name || ''));
    if (!絵か) {
      if (先 === '絵日記') return Promise.resolve(null);
      return b64で読む(f).then(function (b) { return { 名前: 名 || 'ファイル', 型: f.type || 'application/octet-stream', b64: b, 行き先: 'いつもどおり', 撮: Number(f.lastModified) || 0 }; });
    }
    return 絵を開く(f).then(function (開) {
      var 型 = 先 === '絵日記' ? 'image/webp' : 'image/jpeg', 拡 = 先 === '絵日記' ? '.webp' : '.jpg';
      var 本 = 描き出す(開, 縮めの長辺, 型, 型 === 'image/jpeg' ? 0.9 : 0.85).then(function (b) { // 版20（頼み76）: 長辺2560・質0.9（小さい元は縮めない）。重いときだけ 質0.8 → 長辺1600 と段々にゆるめる
        if (b && b.size > 縮めの重さ && 型 === 'image/jpeg') return 描き出す(開, 縮めの長辺, 型, 0.8).then(function (c) { return c && c.size > 縮めの重さ ? 描き出す(開, 1600, 型, 0.8).then(function (d) { return d && d.size < c.size ? d : c; }) : c; });
        return b;
      }).then(function (b) { // 版19: 宿へ欠片で上げられる大きさ（約843KB）に収める。超えるなら長辺を縮めて質を下げる
        if (b && b.size > 上げの上限() * 0.95 && 型 === 'image/jpeg') return 描き出す(開, 900, 型, 0.55).then(function (c) { return c && c.size < b.size ? c : b; });
        return b;
      });
      return 本.then(function (b) {
        return 描き出す(開, 240, 'image/jpeg', 0.6).then(function (小) {
          開.閉じる();
          if (!b) { if (先 === '絵日記') throw new Error('この端末では絵日記の形（WebP）にできない'); return null; }
          return Promise.all([b64で読む(b), 小 ? b64で読む(小) : '']).then(function (r) {
            return { 名前: (名 || 'スクショ').replace(/\.[^.]*$/, '') + 拡, 型: 型, b64: r[0], 絵: r[1] ? 'data:image/jpeg;base64,' + r[1] : '', 行き先: 先 === '絵日記' ? '絵日記' : 'いつもどおり', 撮: Number(f.lastModified) || Date.now() };
          });
        });
      });
    }).then(function (x) {
      if (x) return x;
      if (先 === '絵日記' || f.size > 荷の重さ) return null; // 開けない絵（HEIC など）は 5MB までならそのまま送る
      return b64で読む(f).then(function (b) { return { 名前: 名 || '写真', 型: f.type, b64: b, 行き先: 'いつもどおり', 撮: Number(f.lastModified) || 0 }; });
    }, function (e) {
      if (先 === '絵日記') { 道具.知らせ.出す(String(e && e.message || '絵日記に置ける形にできなかった')); return null; }
      if (f.size > 荷の重さ) return null;
      return b64で読む(f).then(function (b) { return { 名前: 名 || '写真', 型: f.type, b64: b, 行き先: 'いつもどおり', 撮: Number(f.lastModified) || 0 }; });
    });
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
  function 貯めを作る(枠, 帯, 送, o) {
    var ボ = document.createElement('button'); ボ.className = 'nyu-貯'; ボ.setAttribute('aria-label', 'ストックに入れる');
    帯.insertBefore(ボ, 送);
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
      if (送り中) return;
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
        var 字 = document.createElement('button'); 字.className = 'nyu-棚の字'; 字.textContent = (i + 1) + '. ' + x.字 + (x.荷数 ? '  🖼' + x.荷数 : ''); 字.title = '押すと欄に戻す';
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
  // 版16（12-19 ケンジ「メモとホワイトボードにも宿のマイク。話してるそばから灰色の字、止めると字に」）: どの欄にも同じ 🎤 を付ける口（横: マイクの形はここ1か所）
  //   声を付ける(欄, ボタン, o?) → { 押す(), 止める() }。ボタンの 押す から .押す() を呼ぶ（録りはじめ・もう一度で止める）。塊の始めより入力欄が後に起きることもあるので、最初に押したときに付けてよい。話している間は欄のすぐ下に灰色の字、字になったらカーソルの所へ入れる。
  //   o.入った(欄) 字が入ったあと（しまう・保存など）。欄の input も鳴らす
  function 声を付ける(欄, ボ, o) {
    o = o || {}; var 今 = null, 待ち = 0;
    var 仮 = o.仮 || document.createElement('div'); // o.仮: 灰色の字を出す場所を借り手が持ってくるとき（どこでもマイクの吹き出し）
    if (!o.仮) { 仮.className = '土台-仮 土台-欄の仮'; 仮.hidden = true; if (欄.parentNode) 欄.parentNode.insertBefore(仮, 欄.nextSibling); }
    ボ.setAttribute('aria-label', '声で書く');
    function 見た目() { ボ.setAttribute('data-光る', 今 ? '1' : '0'); ボ.setAttribute('data-録る', 今 ? '1' : ''); if (今) ボ.title = 'とめる'; else ボ.title = 待ち ? '字にしてるよ…' : '声で書く'; }
    function 仮を見せる(t) { 仮.textContent = t || ''; 仮.hidden = !t; }
    function 入れる(文) {
      if (!文 || !欄.isConnected) return;
      var 根 = 欄.getRootNode ? 欄.getRootNode() : document, v = 欄.value, 位 = typeof 欄.selectionStart === 'number' && (document.activeElement === 欄 || 根.activeElement === 欄) ? 欄.selectionStart : v.length;
      var 前 = v.slice(0, 位), 間 = /[A-Za-z0-9]$/.test(前) && /^[A-Za-z0-9]/.test(文) ? ' ' : ''; // 日本語どうしは空けない
      欄.value = 前 + 間 + 文 + v.slice(位);
      try { var k = (前 + 間 + 文).length; 欄.setSelectionRange(k, k); } catch (e) { }
      try { 欄.dispatchEvent(new Event('input', { bubbles: true })); } catch (e) { }
      if (typeof o.入った === 'function') try { o.入った(欄); } catch (e) { }
    }
    function 止める(捨てる) { var m = 今; 今 = null; if (m) try { m.止める(!捨てる); } catch (e) { } 見た目(); }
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
    if (道具.マイク.控えの受け手) 道具.マイク.控えの受け手(function (x, 文) {
      var w = 失敗.filter(function (v) { return 控えid && 控えid.get(v) === x.id; })[0]; if (!w || !文) return false;
      失敗 = 失敗.filter(function (v) { return v !== w; }); 入れる(文); やり直しを見せる(); return true;
    });
    function やり直す() {
      var 列 = 失敗.slice(), 最後 = null; 失敗 = []; if (やり直しボ) { やり直しボ.disabled = true; やり直しボ.textContent = '字にしてるよ…'; }
      列.reduce(function (p, w) {
        return p.then(function () { return 道具.マイク.字にする(w).then(function (x) { if (x && x.文) { 控えを消す(w); 入れる(x.文); } else { 失敗.push(w); 最後 = x; } }, function () { 失敗.push(w); }); });
      }, Promise.resolve()).then(function () { やり直しを見せる(); if (失敗.length) 道具.知らせ.出す('まだ字にできなかったよ（' + (最後 && 最後.わけ || '混んでいる') + '）。声は残してあって、あとで自分でも字にするよ'); });
    }
    function 押す() {
      if (今) { 止める(false); return; }
      道具.マイク.借りる({
        いつも録る: true, 最長ms: 85000, 区切りms: 6000, // 12-19: 9秒を過ぎた次の息つぎで区切って、話している間に前の片を字にしておく（止めた後は最後の片だけ待つ）
        仮の字: function (文) { 仮を見せる(文); },
        片ができた: function (wav, 秒, 番) { if (秒 >= 1) 音々[番] = wav; },
        送りはじめ: function () { 待ち++; 見た目(); },
        字になった: function (文, わけ, 番, y) {
          待ち = Math.max(0, 待ち - 1); 仮を見せる('');
          var w = 音々[番]; delete 音々[番];
          if (文) 入れる(文);
          else if (わけ && w) { // 3秒後に1回だけ自分でやり直す。だめなら残して 🔁（版24: 混んでいたら 待つ秒 のあとにも自分で）
            setTimeout(function () { 道具.マイク.字にする(w).then(function (x) { if (x && x.文) 入れる(x.文); else { 失敗.push(w); 控えておく(w); やり直しを見せる(); } }, function () { 失敗.push(w); 控えておく(w); やり直しを見せる(); }); }, 3000);
          } else if (わけ) 道具.知らせ.出す('字にできなかったよ（' + わけ + '）');
          見た目();
        },
        長すぎ: function () { 道具.知らせ.出す('85秒になったので、区切って字にするね'); },
        取られた: function () { 今 = null; 仮を見せる(''); 見た目(); }
      }).then(function (m) { 今 = m; 見た目(); }, function (e) { 道具.知らせ.出す('マイクが開けなかったよ（' + (e && (e.name || e.message) || e) + '）'); });
    }
    見た目();
    return { 押す: 押す, 止める: function () { 止める(false); }, 録ってるか: function () { return !!今; } };
  }
  道具.入力.預ける(Object.freeze({ 版: 'v16', 声を付ける: 声を付ける, 作る: 作る, ためる: ためる, 縮める: 縮める, 上げる荷: 上げる荷, 貯めの数: function () { return 引きの品().length; } }));
});
