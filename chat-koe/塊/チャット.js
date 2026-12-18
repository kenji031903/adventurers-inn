// 版18（12-18 絵日記の 📷）: 📔 絵日記へ の日と名前は 入力欄の 縮める が付ける（撮った時の Exif も読む）。ここで同じ名付けを書かない
// チャット（版13 12-18 ケンジ: 早い返事と遅い返事は同じ子。早い方は答えずに「〇〇を確認してみるね」だけ、遅い方はその文を受けて「確認したら〜」と続ける）
// 版12（12-18 ケンジ「まとめて送るに画像もセット」「動画まで・ドライブ直」）: まとめて送るも写真・ファイルを一緒に渡す。ドライブへ直接上げた荷は {ドライブ: id} で渡し、動画は こま を絵として添える
// 版11（12-18 ケンジ「スマホのクロードアプリで打ったチャットが、今の宿には出るのに新しい宿では出ない」）:
//   宿と同じ 根幹/引き出しの写し（パソコンの愛莉の会話の写し。VS Code でもスマホのクロードでも同じ会話）を見て、まだない行を 開発 の話に差し込む。
//   相談（株・副業・日常）は 根幹/引き出しの履歴（つなぎ先ごとの写し）を、その先の履歴が新しくなった時だけ読む。見る間は チャットを見ている間 10秒・ほか30秒・隠れている時は見ない
// 版10（12-18 ケンジ「＋で写真・絵日記へ・スクショ貼りつけ。圧縮してから読む。一度読んだものは置き場へ、7日で消える」）:
//   入力欄の ＋ の棚（荷）を受けとる。📔 絵日記行きは 写真を日記へ で直接その日の日記へ。ほかは 引き出しで話す の 荷物 で手紙と一緒に送る
//   （宿のサーバーが 引き出しの荷物/<id>/ に置き、パソコンの見張りが 引き出しの受け取り へ。夜の一段が前の日の分を ゴミ箱 へ移し、7日で消える）。
//   話の帳には名前だけ残すので、次の話の文脈は汚れない。もう一度見たいときは、愛莉が受け取りの置き場から読む
// 版9（12-18 ケンジ「全部愛莉だと分かりづらい。株と副業はミスト、日常は奈央、開発は愛莉」「チャットが混ざる」）:
//   相談ごとの顔（話し手の名前と口調の頭）はこの 顔々 の1か所。話は 話の帳 に 部屋 をつけてしまい、今の部屋の話だけ出す・前の話も同じ部屋だけ。
//   どのモデルで答えるかは決めない（パソコンの愛莉が頼みの中身で振り分ける・保管庫の 振り分け の決まりのまま）。● を押すと入力欄が声で話すに変わる
// 版21: セツナの手紙は頭の【セツナ】で見分ける（愛莉の写しは本文だけを けんじ の行で送るため）。前の行も直す
// 版7: 上の帯を 💬MAX（二段・相談の窓）/ 🔑API / ✨セツナ の1列に。パソコンだけ・すぐだけ・🧹クリアを外した
// チャット（版6: 深い方の手紙の頭に 返事の形 を1行つける。ふだんは Claude Duet のように約200字にきれいにまとめる。ストックは話ごとに短く。形の文はこの塊の 返事の形 の1か所だけ）
// チャット（版5: 深い方の返事を黙って待たない。届けた・寝てる・受けとってない・書いてる途中・確かめたい を泡に出す。途中の字では閉じない）
// チャット（版4: すぐの返事の秒を様子に出す・二段の頭を短く・すぐの道に渡す前の話は4つまで・二段では深い方をすぐの返事のあとに預け、すぐの返事を待つ間は見回らない）
// チャット（版3: 📥 ストックをまとめて送る・🔑 API の道（Max の毎月 $100 の API で話す。鍵は宿の側にだけあり、このページは持たない）
// 版2: 鍵がなくても見本で動く・ボイスメモから渡された文を送る・宿の 自動モード と 🧹 クリア を引き継いだ）
// トークンを減らす宿の仕組みは、パソコンの愛莉の側で動く。このページは宿の引き出しと同じ形で頼むだけ:
//  ・前の話は 6件だけ添える（宿の引き出しと同じ数）
//  ・「自動モードで…」と書くと、宿と同じ【自動モード】の頭を付けて送る（完成まで進める・確かめは最後にまとめる・ひきつぎを書いて続ける）
//  ・🧹 は宿のクリアのボタンと同じ合図。愛莉が区切りまで進めて、ひきつぎを書いてから新しい会話にする（前の文脈はひきつぎで残る）: 愛莉と字で話すページ。欄は 入力欄、吹き出しは 泡、話は 話の帳 から借りる（どれもここでは作らない）
// 送り先は2つ:
//  🖥 パソコン（宿の引き出しと同じ道）: 根幹/預けた手紙 で 根幹/引き出しで話す を預け、返事は 根幹/引き出しを見る を2秒ごとに見る
//  ⚡ すぐ（宿の AI の道）: 根幹/AIに話す で チャット/話す。返事はその場で来る
// 待っている返事は しまう に残すので、閉じて開き直しても続きから見にいく。画面に戻った瞬間にもすぐ見る
土台.塊を登録({ 名前: 'チャット', 版: 'v21', 道具: ['席', '画面', '口', '入力', '泡', '話', 'しまう', '知らせ', '掲示板', '声', '鍵', '小窓'], 席: 'ページ', 聞く: ['話が増えた', 'やることを話す', 'チャットへ渡す', 'みんなと話す', '質問の札'], 出す: ['セツナと話した', '会議を開く', '声の会話', '質問に答える'] }, function (道具) {
  // 版15（12-18 ケンジ「タブ2段は場所だけ取る」）: 💬MAX/🔑API/✨セツナ は、上のタブの「チャット」の席にそのまま入る（1段）。質問箱は右のタブのまま
  var 先の席 = document.createElement('div');
  var 箱 = 道具.席.ページ({ 名前: 'チャット', 絵: '💬', 札: 先の席, 見えた: function () { 下へ(); 見回り(); }, 隠れた: function () { } });
  var 帯 = document.createElement('div'); 帯.className = 'ch-帯'; 箱.appendChild(帯);
  // 送り先の札（版7・ケンジ 12-18「基本はもう2段でいい。パソコンだけ・すぐだけ・クリアはいらない」）:
  //  💬 MAX = Claude Code の Max の愛莉。いつも二段（⚡ すぐの短い返事を先に、🖥 パソコンの愛莉がじっくり続ける。Claude Duet と同じ作り）
  //     もう一度押すと 相談の窓（開発・株・副業・日常）。開発はメイン、ほかは宿の つなぎ先（送り先）へ
  //  🔑 API = 宿の引き出しの API の窓と同じ（荷札に API: true。宿の側の API キーで返事。残り $5 未満なら宿が断る）
  //  ✨ セツナ = Claude Duet を宿の上に開く（小窓の橋に頼む）
  //  🧹 クリアのボタンはなし: 会話の自動クリア（ひきつぎつき）は パソコンの見張りがする
  var 相談たち = ['開発', '株', '副業', '日常'];
  var 今の道 = 道具.しまう.読む('道', 'MAX'); if (今の道 !== 'API') 今の道 = 'MAX';
  var 相談 = 道具.しまう.読む('相談', '開発'); if (相談たち.indexOf(相談) < 0) 相談 = '開発';
  function 送り先() { return 今の道 === 'MAX' && 相談 !== '開発' ? 相談 : ''; }
  // 相談ごとの顔（話し手の名前と、手紙の頭に付ける口調の1行）。名前を変えるときはここだけ
  var 顔々 = {
    開発: { 名: '愛莉', 頭: '' },
    株: { 名: 'ミスト', 頭: '（この相談の話し手は ミスト。宿の女騎士で、落ち着いたきりっとした口調。けんじには礼儀正しく。名乗るときは ミスト）\n' },
    副業: { 名: 'ミスト', 頭: '（この相談の話し手は ミスト。宿の女騎士で、落ち着いたきりっとした口調。けんじには礼儀正しく。名乗るときは ミスト）\n' },
    日常: { 名: '奈央', 頭: '（この相談の話し手は 奈央。宿のメイドで、やわらかく丁寧な口調。名乗るときは 奈央）\n' },
    API: { 名: '愛莉', 頭: '' }
  };
  function 部屋() { return 今の道 === 'API' ? 'API' : 相談; }
  function 顔() { return 顔々[部屋()] || 顔々.開発; }
  function 行の部屋(行) { return 行.部屋 || '開発'; }
  function 足す(だれ, 文, o) { o = o || {}; if (!o.部屋) o.部屋 = 部屋(); return 道具.話.足す(だれ, 文, o); }
  function 返し手(名, 来た) { return 名 && 名 !== '愛莉' ? 名 : (来た || '愛莉'); }
  var 札たち = {};
  function 先の札(k, 絵, 名) {
    var b = document.createElement('button'); b.className = 'ch-先'; b.setAttribute('data-先', k);
    var e = document.createElement('span'); e.className = 'ch-先の絵'; e.textContent = 絵; b.appendChild(e);
    var n = document.createElement('span'); n.className = 'ch-先の名'; n.textContent = 名; b.appendChild(n);
    var 下 = document.createElement('span'); 下.className = 'ch-先の下'; b.appendChild(下); b.下 = 下;
    先の席.appendChild(b); 札たち[k] = b; return b;
  }
  var 相談の列 = document.createElement('div'); 相談の列.className = 'ch-相談'; 相談の列.hidden = true;
  相談たち.forEach(function (n) {
    var b = document.createElement('button'); b.className = 'ch-相談の札'; b.textContent = n + '・' + 顔々[n].名; b.setAttribute('data-相談', n);
    b.onclick = function () { 相談 = n; 道具.しまう.書く('相談', n); 相談の列.hidden = true; 描く札(); 描き直す(); };
    相談の列.appendChild(b);
  });
  先の札('MAX', '💬', 'MAX').onclick = function () { if (今の道 === 'MAX') 相談の列.hidden = !相談の列.hidden; else { 今の道 = 'MAX'; 道具.しまう.書く('道', 'MAX'); 描く札(); 描き直す(); } };
  先の札('API', '🔑', 'API').onclick = function () { 今の道 = 'API'; 道具.しまう.書く('道', 'API'); 相談の列.hidden = true; 描く札(); 描き直す(); };
  先の札('セツナ', '✨', 'セツナ').onclick = function () { 相談の列.hidden = true; 道具.掲示板.出す(道具.合図.セツナと話した, {}); 道具.掲示板.出す(道具.合図.会議を開く, {}); }; // 版19: ✨ は 会議（セツナと愛莉の話）を開く。Duet はその中の ✨ から
  var 様子 = document.createElement('span'); 様子.className = 'ch-様子'; 帯.appendChild(様子);
  // 版17（12-18 ケンジ「短い方は来るのに、長い方が来ない」）: パソコンの愛莉が手紙を受けとらないまま3分たったら、
  //   その分を 🔑 API の愛莉に頼み直せるボタンを出す（押したときだけ。勝手にクレジットは使わない）
  var 救い = document.createElement('button'); 救い.type = 'button'; 救い.className = 'ch-救い'; 救い.hidden = true; 帯.appendChild(救い);
  救い.onclick = function () {
    var 今 = Date.now(), 出す = 待ち.filter(function (w) { return w.詰まり && w.素 && !w.API; });
    if (!出す.length) { 救い.hidden = true; return; }
    待ち = 待ち.filter(function (w) { return 出す.indexOf(w) < 0; }); 待ちを書く(); 救い.hidden = true;
    出す.forEach(function (w) { 道具.話.直す(w.行, { 途中: '🔑 API の愛莉に頼み直したよ…' }); パソコンへ送る(w.素, w.前 || [], w.行, { API: true, 名: w.名, 頭: w.頭 }); });
  };
  // 版14（12-18 ケンジ「Max とジェミニの使用量を見たい。前の宿の作りで」）: 宿の 引き出しの写し／引き出しを見る が返す 量 {ヒナタ, API, Max: {文, 割合, 近い}, 時刻ms}
  //   （パソコンの愛莉の見張りが書く数）を、v243 の 引き出しの週を描く と同じ決まりで出す: 30分以内の数だけ・Max（API の道では API）とヒナタ（Gemini）の2本・上限が近いと赤
  var 量の帯 = document.createElement('div'); 量の帯.className = 'ch-量'; 量の帯.hidden = true; 帯.parentNode.insertBefore(量の帯, 帯.nextSibling);
  function 量を受ける(量, 週) {
    if (量 && typeof 量 === 'object' && (量.Max || 量.ヒナタ || 量.API)) 道具.しまう.書く('量', 量);
    else if (週 && typeof 週.割合 === 'number') 道具.しまう.書く('量', { Max: { 文: '週 ' + 週.割合 + '%', 割合: 週.割合, 近い: 週.割合 >= 80 }, 時刻ms: 週.時刻ms });
    量を描く();
  }
  function 量を描く() {
    var q = 道具.しまう.読む('量', null), 新しい = q && Date.now() - (+q.時刻ms || 0) < 30 * 60000;
    量の帯.textContent = ''; 量の帯.hidden = !新しい; if (!新しい) return;
    [[今の道 === 'API' ? 'API' : 'Max', 今の道 === 'API' ? 'API' : 'Max'], ['ヒナタ', 'ヒナ（Gemini）']].forEach(function (k) {
      var v = q[k[0]]; if (!v) return;
      var 箱 = document.createElement('span'); 箱.className = 'ch-量の1つ'; if (v.近い) 箱.setAttribute('data-警告', '1');
      var 割 = +v.割合 || 0; if (割 > 0 && 割 <= 1) 割 *= 100; 割 = Math.max(0, Math.min(100, 割));
      var 字 = document.createElement('span'); 字.textContent = k[1] + ' ' + String(v.文 || (Math.round(割) + '%')); 箱.appendChild(字);
      var 棒 = document.createElement('i'); 棒.style.width = 割 + '%'; var 溝 = document.createElement('b'); 溝.appendChild(棒); 箱.appendChild(溝);
      箱.title = { Max: 'Max の今週の使用量', API: 'API の残り（毎月27日に戻る $100 のうち）', ヒナタ: 'ヒナタ（Gemini）の今週（7日）の使用量' }[k[0]] + (v.近い ? '（上限が近い）' : '');
      量の帯.appendChild(箱);
    });
    if (!量の帯.firstChild) 量の帯.hidden = true;
  }
  箱.appendChild(相談の列);
  // 宿の 根幹.js の 引出の頼みの頭.自動 と同じ文（変えるときは宿と一緒に）
  var 自動の頭 = '【自動モード】けんじはしばらく離れるので、下の頼みを完成まで進めてね。トークンを節約するやり方で、1つずつでも並べてでもよい。本当に必要な確認のほかは、けんじの帽子で決めて、完成まで進める。確認が要るときは 返事待ちの質問 に入れ、ひきつぎを書いて降りる。全部が完成するか止まるまで、これをくり返す。けんじの確かめを待たずに [x] にしてよい。';
  function 自動と言った(t) { t = String(t || ''); return /^\s*自動モードで[\s、,，:：]*\S/.test(t) || /\S[\s、,，]*自動モードで(お願いします?|やって|進めて|頼む|おねがい)?[\s。.!！]*$/.test(t); }
  function 自動の言葉を外す(t) { t = String(t || ''); if (/^\s*自動モードで[\s、,，:：]*\S/.test(t)) return t.replace(/^\s*自動モードで[\s、,，:：]*/, ''); return t.replace(/[\s、,，]*自動モードで(お願いします?|やって|進めて|頼む|おねがい)?[\s。.!！]*$/, ''); }
  function 描く札() {
    ['MAX', 'API'].forEach(function (k) { 札たち[k].setAttribute('aria-pressed', k === 今の道 ? 'true' : 'false'); }); 量を描く();
    札たち.MAX.下.textContent = 相談 + '・' + 顔々[相談].名; 札たち.API.下.textContent = '開発';
    if (欄 && 欄.欄) 欄.欄.placeholder = 顔().名 + 'に話す'; 札たち['セツナ'].下.textContent = 'Duet';
    相談の列.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-相談') === 相談 ? 'true' : 'false'); });
  }
  var 欄 = null;
  描く札();

  var 列 = document.createElement('div'); 列.className = 'ch-列'; 箱.appendChild(列);
  // 版20（12-18 ケンジ「質問が来たら選べるボタンが入力欄の上に。押してもすぐは送らず溜めて、言葉も足して1回で送る」）:
  //   中身と答え方は質問箱の1か所。ここは 質問の札 を聞いて見せ、押したら 質問に答える を出すだけ（📥 ストックに入る）
  var 問い帯 = document.createElement('div'); 問い帯.className = 'ch-問い'; 問い帯.hidden = true; 箱.appendChild(問い帯);
  道具.掲示板.聞く(道具.合図.質問の札, function (d) {
    var 札 = d && Array.isArray(d.札) ? d.札 : [], 数 = d && +d.数 || 札.length;
    問い帯.textContent = ''; 問い帯.hidden = !札.length; if (!札.length) return;
    var x = 札[0];
    var 頭 = document.createElement('div'); 頭.className = 'ch-問いの題'; 頭.textContent = (x.元 === '試し' ? '🧪 ' : '❓ ') + x.題; 問い帯.appendChild(頭);
    var 並 = document.createElement('div'); 並.className = 'ch-問いの案'; 問い帯.appendChild(並);
    x.案.forEach(function (a, i) {
      var b = document.createElement('button'); b.className = 'ch-問いの札'; b.textContent = (a.おすすめ ? '⭐ ' : '') + a.字 + (a.文 ? ' ' + a.文 : '');
      b.onclick = function () { 道具.掲示板.出す(道具.合図.質問に答える, { 鍵: x.鍵, 番: i }); };
      並.appendChild(b);
    });
    if (数 > 1) { var あと = document.createElement('button'); あと.className = 'ch-問いのあと'; あと.textContent = 'あと' + (数 - 1) + '件 ›'; あと.onclick = function () { 道具.画面.ページを見せる('質問箱'); }; 並.appendChild(あと); }
  });
  欄 = 道具.入力.欄を作る(箱, { 名前: 'チャット', 置き文: 顔().名 + 'に話す', 送る: 送る, 貯める: true, 荷物: true, まとめて送る: まとめて送る, 会話: 声で話す });
  // ● 声で話す: 入力欄が貸す場所に、声で話すの塊が波と ■ を出す。話は同じ部屋へ
  function 声で話す(場, 戻す, 追加) {
    追加 = 追加 || {};
    道具.掲示板.出す(道具.合図.声の会話, { 場: 場, 戻す: 戻す, 部屋: 部屋(), 名: 顔().名, 口調の頭: 顔().頭, みんな: !!追加.みんな });
  }
  // 広間のテーブル（家具の役）: チャットを出して、● を「みんなと」で押す
  道具.掲示板.聞く(道具.合図.みんなと話す, function () { 道具.画面.ページを見せる('チャット'); if (欄 && 欄.会話を始める) 欄.会話を始める({ みんな: true }); });
  // ストックは「指示書の読み直しを1回にする」ためのものなので、二段にせず、パソコンの愛莉へ1通で送る
  // 版14: 宿の入口（JSONの口）は今、1通 2万字まで。写真を b64 で乗せると越えて「大きすぎる」になるので、送る前に量って止める
  //   （欄と棚は残す）。愛莉のサーバー直し（引き出しで話す の荷物つきは上限を上げる）が入ったら 手紙の上限 を変えるだけ
  var 手紙の上限 = 19000;
  function 重すぎる(文, 送荷) {
    var 荷物 = 荷物にする(送荷); if (!荷物.some(function (y) { return y.b64; })) return false;
    return String(文 || '').length + JSON.stringify(荷物).length + JSON.stringify(道具.話.前(6, 部屋())).length > 手紙の上限;
  }
  function 重すぎの知らせ() { 足す('知らせ', '📷 写真がまだ宿の入口を通れない大きさだったよ（今は1通2万字まで）。愛莉のサーバー直しが入ったら送れるから、写真と文は入力欄に残しておいたね'); return false; }
  function まとめて送る(品, 文, 荷) {
    if (!道具.鍵.使える()) { 足す('知らせ', '鍵がまだないよ。☰ → 🔑 鍵とつながり を見てね'); return false; }
    荷 = Array.isArray(荷) ? 荷 : [];
    var 日記 = 荷.filter(function (x) { return x.行き先 === '絵日記'; }), 送荷 = 荷.filter(function (x) { return x.行き先 !== '絵日記'; });
    if (重すぎる(文, 送荷)) return 重すぎの知らせ();
    if (日記.length) 日記へ置く(日記, false);
    var 前 = 道具.話.前(6, 部屋()), API = 今の道 === 'API', 先 = 送り先(), 顔の今 = 顔();
    var 自分の行 = 足す('けんじ', '📮 ' + 品.length + '通をまとめて\n\n' + 文, { 道: API ? 'API' : 'パソコン', 荷: 送荷 });
    if (送荷.length) { 絵の控え[自分の行] = 送荷.map(function (x) { return x.絵 || ''; }); 大の控え[自分の行] = 送荷.map(大きい絵); if (泡々[自分の行]) { 泡々[自分の行].el.remove(); delete 泡々[自分の行]; 描き直す(); } }
    パソコンへ送る(文, 前, 足す(顔の今.名, '', { 道: API ? 'API' : 'パソコン', 状態: '待ち' }), { API: API, まとめて: true, 送り先: 先, 名: 顔の今.名, 頭: 顔の今.頭, 荷物: 荷物にする(送荷) });
  }
  // 荷物にする（版12）: 宿へ渡す形。ドライブへ直接上げた荷は {ドライブ: id} だけ（中身は宿を通らない）。動画のこまは絵として添える（1通に6つまで）
  var 一度の荷 = 6;
  function 荷物にする(送荷) {
    var 出 = 送荷.map(function (x) { return x.ドライブ ? { 名前: x.名前, 型: x.型, ドライブ: x.ドライブ, 大きさ: x.大きさ || 0 } : { 名前: x.名前, 型: x.型, b64: x.b64 }; });
    var 数 = 出.filter(function (y) { return y.b64; }).length;
    送荷.forEach(function (x) { (x.こま || []).forEach(function (b, i) { if (数 < 一度の荷) { 出.push({ 名前: x.名前.replace(/\.[^.]*$/, '') + '_こま' + (i + 1) + '.jpg', 型: 'image/jpeg', b64: b }); 数++; } }); });
    return 出;
  }
  var 泡々 = {}, 絵の控え = {}; // 絵の控え: 行の id → 小さい絵（この端末の今だけ。しまわない）
  var 大の控え = {}; // 大の控え: タップで大きく見る絵（送った大きさの絵。この端末の今だけ）
  function 大きい絵(x) { return x && x.b64 && /^image\//.test(x.型 || '') ? 'data:' + x.型 + ';base64,' + x.b64 : (x && x.絵) || ''; }
  function 下へ() { if (列) 列.scrollTop = 列.scrollHeight; }
  function 描く行(行) {
    var 前 = 泡々[行.id];
    var 文 = 行.状態 === '待ち' ? (行.途中 || (行.裏 ? '💭 じっくり考え中…' : '…考え中')) : 行.文;
    if (前) { 前.文を変える(文); 前.待ち(行.状態 === '待ち'); return; }
    泡々[行.id] = 道具.泡.足す(列, 行.だれ, 文, { id: 行.id, 時: 行.時, 待ち: 行.状態 === '待ち', 荷: 行.荷, 絵: 絵の控え[行.id], 大: 大の控え[行.id] });
  }
  function 描き直す() { 列.textContent = ''; 泡々 = {}; var 今の = 部屋(); 道具.話.全部().filter(function (x) { return 行の部屋(x) === 今の; }).slice(-80).forEach(描く行); 下へ(); }
  描き直す();
  道具.掲示板.聞く(道具.合図.話が増えた, function (d) { if (d && d.まとめて) { if ((d.部屋たち || []).indexOf(部屋()) >= 0) { var 近0 = 列.scrollHeight - 列.scrollTop - 列.clientHeight < 120, 上0 = 列.scrollTop; 描き直す(); if (!近0) 列.scrollTop = 上0; } return; } if (!d || !d.行 || 行の部屋(d.行) !== 部屋()) return; var 近い = 列.scrollHeight - 列.scrollTop - 列.clientHeight < 120; 描く行(d.行); if (近い || d.行.だれ === 'けんじ') 下へ(); });

  // ---- 待っている返事（閉じても残す）
  var 待ち = 道具.しまう.読む('待ち', []); if (!Array.isArray(待ち)) 待ち = [];
  function 待ちを書く() { 道具.しまう.書く('待ち', 待ち); 様子.textContent = 待ち.length ? '返事待ち ' + 待ち.length : ''; }
  待ちを書く();
  function 新しい印() { return 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10); }

  function 送る(文, 荷) {
    if (!道具.鍵.使える()) { 足す('知らせ', '鍵がまだないよ。☰ → 🔑 鍵とつながり を見てね'); return false; }
    文 = String(文 || ''); 荷 = Array.isArray(荷) ? 荷 : [];
    var 日記 = 荷.filter(function (x) { return x.行き先 === '絵日記'; }), 送荷 = 荷.filter(function (x) { return x.行き先 !== '絵日記'; });
    if (重すぎる(文, 送荷)) return 重すぎの知らせ();
    if (日記.length) 日記へ置く(日記, !文 && !送荷.length);
    if (!文 && !送荷.length) return;
    var 前 = 道具.話.前(6, 部屋()), 自動 = 自動と言った(文), 顔の今 = 顔(), 名 = 顔の今.名, 頭 = 顔の今.頭;
    var 先 = 送り先(), 道 = 今の道 === 'API' ? 'API' : 'パソコン';
    var 荷物 = 荷物にする(送荷);
    var 自分の行 = 足す('けんじ', (自動 ? '🤖 ' + 自動の言葉を外す(文) : 文), { 道: 道, 相談: 先, 荷: 送荷 });
    if (送荷.length) { 絵の控え[自分の行] = 送荷.map(function (x) { return x.絵 || ''; }); 大の控え[自分の行] = 送荷.map(大きい絵); if (泡々[自分の行]) { 泡々[自分の行].el.remove(); delete 泡々[自分の行]; 描き直す(); } }
    if (!文) 文 = '（' + (送荷.every(function (x) { return /^image\//.test(x.型); }) ? '写真' : 送荷.some(function (x) { return /^video\//.test(x.型); }) ? '動画' : 'ファイル') + 'を送ったよ）';
    if (自動) return パソコンへ送る(自動の頭 + '\n\n' + 自動の言葉を外す(文), 前, 足す(名, '', { 道: 'パソコン', 状態: '待ち' }), { 送り先: 先, 名: 名, 頭: 頭, 荷物: 荷物 }); // 自動モードはいつもパソコンの愛莉へ
    var 待ち行 = 足す(名, '', { 道: 道, 状態: '待ち' });
    if (今の道 === 'API') return パソコンへ送る(文, 前, 待ち行, { API: true, 名: 名, 頭: 頭, 荷物: 荷物 });
    // 版19（12-18 ケンジ「だらっと喋りつつ仕事の話をしたら急に頭良くなる」・$500 のあともトークンを減らす）:
    //   雑談は すぐの返事（軽い頭）だけで返して、パソコンの愛莉（強い頭）は起こさない。仕事の話・写真つき・長い話だけ二段にする
    if (!荷物.length && 重さ(文) === '軽い') {
      様子.textContent = '🍃 雑談（軽い頭）';
      return すぐ送る(文, 前, 待ち行, { 雑談: true, 名: 名, 頭: 頭 });
    }
    // 二段: 宿のサーバーは1本の錠（ロック）を みんなで使う。深い方の手紙と返事の見回りが同時に走ると、すぐの返事がその錠を待たされる。
    // だから すぐの返事が戻ってから（遅くても6秒で）深い方を預ける
    var 裏行 = 足す(名, '', { 道: 'パソコン', 状態: '待ち', 裏: true }), 預けた = false, 受け = {};
    // 12-18 ケンジ「早い返答と遅い返答が別の子みたいなのは嫌。確認してみるね → 確認したらこうだったよ、と滑らかにつなぐ」:
    //   すぐの返事が戻っていたら、その文を深い方に渡して「その続き」として書いてもらう
    function 裏へ() {
      if (預けた) return; 預けた = true;
      var 続き = 受け.文 ? '（つなぎ: あなた（' + 名 + '）はさっき先に「' + String(受け.文).slice(0, 120) + '」と短く返した。同じ' + 名 + 'として、その続きから話す。確かめた結果を「確認したら〜だったよ」のように頭に置き、あいさつや言い直しはしない）\n' : '';
      パソコンへ送る(続き + 文, 前, 裏行, { 送り先: 先, 名: 名, 頭: 頭, 荷物: 荷物 });
    }
    setTimeout(裏へ, 6000);
    var すぐの文 = 荷物.length ? 文 + '\n（けんじは ' + 荷物.map(function (x) { return x.名前; }).join('・') + ' を付けた。中はこのあと見る）' : 文;
    すぐ送る(すぐの文, 前, 待ち行, { 二段: true, おわり: 裏へ, 名: 名, 頭: 頭, 受け: 受け });
  }
  // 📔 絵日記へ: 宿の 引き出しの写真を日記へ貼る と同じ。撮った時の日の日記の下に、撮った時の名前（YYYY-MM-DD_hhmmss.webp）で足す
  function 日記へ置く(品, だけ) {
    品 = 品.slice().sort(function (a, b) { return (a.撮 || 0) - (b.撮 || 0); });
    var 行 = 足す('けんじ', '📔 絵日記へ 写真' + 品.length + '枚', { 荷: 品 }); 絵の控え[行] = 品.map(function (x) { return x.絵 || ''; }); 大の控え[行] = 品.map(大きい絵); 描き直す();
    var 置いた = 0, だめ = [];
    品.reduce(function (p, x) {
      return p.then(function () {
        // 日と名前は 入力欄の 縮める が付ける（撮った時・絵日記の 📷 と同じ1か所）
        return 道具.口.呼ぶ(道具.道.写真を日記へ, { 日: x.日, 想い出の名: x.想い出の名, b64: x.b64 }, { ms: 90000 }).then(function (r) {
          if (r && r.済) 置いた++; else だめ.push(x.名前 + '（' + ((r && r.わけ) || 'わけ不明') + '）');
        }, function (e) { だめ.push(x.名前 + '（' + (e && e.message || e) + '）'); });
      });
    }, Promise.resolve()).then(function () {
      足す('知らせ', (置いた ? '📔 絵日記に ' + 置いた + '枚置いたよ' : '') + (だめ.length ? (置いた ? '。' : '') + '置けなかった: ' + だめ.join('・') : ''));
    });
  }
  var 二段の頭 = '（すぐの返事: 中身にはまだ答えない。いつもの口調で、これから何を確かめるか・考えるかを1文だけ言う。例「〇〇を確認してみるね」「ちょっと調べてみるね」。見えない・わからない・できないとは言わない。答えはこのあと同じあなたが続けて話す）\n';
  // 重さ: 仕事の言葉・問い・長さで「重い」（強い頭も起こす）か「軽い」（雑談）か。迷ったら重い（取りこぼさない方）
  var 仕事の言葉 = /作っ|作る|直し|直す|なお|調べ|探し|確認|確かめ|見て|みて|まとめ|書い|書く|送っ|送る|設定|コード|宿|塊|試し|頼み|頼む|お願い|やって|教えて|どう(?:すれば|したら|やって)|なんで|なぜ|どこ|いつ|いくら|株|副業|家計簿|予定|タスク|やること|ドライブ|保管庫|書庫|日記|メール|URL|https?:|\d{3,}|愛莉への|セツナへ/;
  function 重さ(文) {
    var t = String(文 || '').trim();
    if (!t) return '軽い';
    if (t.length > 80 || /\n/.test(t)) return '重い';
    if (仕事の言葉.test(t)) return '重い';
    if (/[?？]/.test(t) && t.length > 25) return '重い';
    return '軽い';
  }
  var 雑談の頭 = '（雑談: いつもの口調で、短く楽しく返す。1〜2文。調べ物や作業はしない）\n';
  function すぐ送る(文, 前, 待ち行, o) {
    o = o || {};
    var 送った時 = Date.now(); すぐ待ち++;
    function おわり() { すぐ待ち = Math.max(0, すぐ待ち - 1); if (o.おわり) o.おわり(); }
    道具.口.呼ぶ(道具.道.すぐ話す, { 本文: (o.頭 || '') + (o.二段 ? 二段の頭 : o.雑談 ? 雑談の頭 : '') + 文, 前: o.二段 ? 前.slice(-4) : 前, 宛先: '愛莉', 声: false, 重さ: o.雑談 ? '軽い' : '重い' }, { ms: o.二段 ? 30000 : 90000 }).then(function (r) {
      if (r && !r.無 && r.文 && o.受け) o.受け.文 = String(r.文);
      おわり();
      if (r && !r.無 && r.文) { 道具.話.直す(待ち行, { だれ: 返し手(o.名, r.だれ), 文: String(r.文), 状態: '', 時: Date.now() }); 様子.textContent = '⏱ すぐの返事 ' + ((Date.now() - 送った時) / 1000).toFixed(1) + '秒' + (待ち.length ? '・返事待ち ' + 待ち.length : ''); return; }
      if (o.二段) { 道具.話.直す(待ち行, { だれ: '知らせ', 文: '（すぐの返事はお休み。パソコンの愛莉が返すよ）', 状態: '' }); return; }
      道具.話.直す(待ち行, { だれ: '知らせ', 文: 'すぐの返事はだめだった（' + ((r && r.わけ) || 'わけ不明') + '）。🖥 パソコンで送り直すね', 状態: '' });
      パソコンへ送る(文, 前, 足す(o.名 || '愛莉', '', { 道: 'パソコン', 状態: '待ち' }), { 名: o.名, 頭: o.頭 });
    }, function (e) { おわり(); 道具.話.直す(待ち行, { だれ: '知らせ', 文: o.二段 ? '（すぐの返事はお休み。パソコンの愛莉が返すよ）' : '届かなかった（' + (e && e.message || e) + '）', 状態: '' }); });
  }
  // 返事の形（ケンジ 12-17「デュエットの感じ。たくさん話しても約200字で綺麗に要約して返す」）。深い方の手紙は全部 パソコンへ送る を通るので、形の文はここ1か所だけ
  var 返事の形 = {
    ふだん: '（返事の形: Claude Duet のように、どれだけ長く話されても約200字できれいにまとめて返す。答えを先に。型や見出しは使わない）',
    まとめて: '（返事の形: まとめて来たので、話ごとに分けて、1つずつ約200字までで短く。答えを先に）'
  };
  function パソコンへ送る(文, 前, 待ち行, o) {
    o = o || {};
    var 印 = 新しい印(), 素 = 文;
    if (!o.合図) 文 = 返事の形[o.まとめて ? 'まとめて' : 'ふだん'] + '\n' + (o.頭 || '') + 文;
    var 荷札 = { 本文: 文, 声: false, 荷物: Array.isArray(o.荷物) ? o.荷物 : [], 前: 前, 装い: 'ふだん', 口調: 'いつもの愛莉', 居る子: '愛莉', 窓: 'チャット', 重ね印: 印 };
    if (o.合図) { 荷札.合図 = String(o.合図); delete 荷札.重ね印; }
    if (o.API) 荷札.API = true;
    if (o.送り先 && !o.API && !o.合図) 荷札.送り先 = String(o.送り先); // 宿の つなぎ先（株・副業・日常の愛莉）
    道具.口.預ける(道具.頼み.引き出しで話す, 荷札, { id: 印, ms: 荷札.荷物.length ? 120000 : 30000 }).then(function (r) {
      r = r || {};
      if (r.はじいた) throw new Error(String(r.はじいた));
      var a = r.答え && typeof r.答え === 'object' ? r.答え : r;
      var id = a.id || a.預けた手紙 || (r.受けた || r.もう受けた ? 印 : '');
      if (a.文) { 道具.話.直す(待ち行, { だれ: 返し手(o.名), 文: String(a.文), 状態: '' }); return; }
      if (!id) throw new Error(String(a.わけ || r.わけ || '返事の札が来なかった'));
      道具.話.直す(待ち行, { 途中: a.貯めた || a.起きてる === false ? '💤 パソコンが寝てるので、手紙にして貯めたよ。起きたら愛莉が返すね' : '📨 愛莉に届けたよ。受けとるのを待ってる…' });
      待ち.push({ id: String(id), 行: 待ち行, 始め: Date.now(), 名: o.名 || '', 素: o.合図 ? '' : String(素).slice(0, 6000), 前: (前 || []).slice(-6), 頭: o.頭 || '', API: !!o.API }); 待ちを書く(); 見回り();
    }).catch(function (e) { 道具.話.直す(待ち行, { だれ: '知らせ', 文: '届かなかった（' + (e && e.message || e) + '）。もう一度送ってね', 状態: '' }); });
  }
  var 見回り中 = false, すぐ待ち = 0;
  function 途中を出す(w, t) { if (w.前の途中 === t) return; w.前の途中 = t; 道具.話.直す(w.行, { 途中: t }); }
  function 見回り() {
    if (見回り中 || すぐ待ち || !待ち.length || document.hidden) return; // すぐの返事を待つ間は見回らない（錠を取り合わない）
    var 古い = 待ち.filter(function (w) { return Date.now() - w.始め > 30 * 60e3; });
    古い.forEach(function (w) { 道具.話.直す(w.行, { だれ: '知らせ', 文: '30分たっても返事が来なかったよ。パソコンの愛莉が寝てるかも', 状態: '' }); });
    待ち = 待ち.filter(function (w) { return 古い.indexOf(w) < 0; }); 待ちを書く();
    if (!待ち.length) return;
    見回り中 = true;
    道具.口.呼ぶ(道具.道.引き出しを見る, { ids: 待ち.map(function (w) { return w.id; }).slice(0, 30) }, { ms: 20000 }).then(function (r) {
      見回り中 = false; r = r || {};
      if (typeof r.起きてる === 'boolean') 様子.textContent = (r.起きてる ? '🟢 起きてる' : '💤 寝てる') + (待ち.length ? '・返事待ち ' + 待ち.length : '');
      APIの残りを見る(r.量); 量を受ける(r.量, r.週);
      var got = r.返事 || {};
      待ち = 待ち.filter(function (w) {
        var x = got[w.id], 経 = Math.round((Date.now() - w.始め) / 1000), 分 = Math.floor(経 / 60), 時 = 分 ? 分 + '分' : 経 + '秒';
        if (!x) { // まだ受けとっていない: 黙って待たず、今どこで止まっているかを泡に出す
          w.詰まり = 経 > 180;
          途中を出す(w, r.起きてる === false ? '💤 パソコンの見張りから合図がないよ（寝てるかも）。手紙は貯まってるよ・' + 時
            : 経 > 180 ? '⏳ ' + 時 + 'たっても、愛莉が受けとってないみたい。パソコンの愛莉が手いっぱいかも。上の🔑で API の愛莉に頼み直せるよ'
            : '📨 届けたよ。愛莉が受けとるのを待ってる（' + 時 + '）');
          return true;
        }
        var 文 = String(x.本文 || x.吹き出し || x.文 || '');
        if (x.状態 === '確かめ') { 途中を出す(w, '❓ 愛莉が確かめたいこと: ' + ((x.確かめ && x.確かめ.文) || '') + '（質問箱で答えてね）'); return true; }
        if (x.状態 === '途中' || (!文 && !x.済み && x.状態 !== '済み' && x.状態 !== '失敗')) { // まだ書いている途中。途中の字では閉じない
          var 進み = (x.進み || []).slice(-1)[0];
          途中を出す(w, '✍ 愛莉が書いてる…（' + 時 + '）' + (進み ? '\n' + 進み : '') + (文 ? '\n\n' + 文 : ''));
          return true;
        }
        道具.話.直す(w.行, { だれ: 返し手(w.名, x.差出人), 文: 文 || '（返事が空だったよ）', 状態: '', 時: Date.now() });
        if (document.hidden) 道具.知らせ.出す(返し手(w.名, x.差出人) + 'から返事が来たよ');
        return false;
      });
      待ちを書く();
      var 詰 = 待ち.filter(function (w) { return w.詰まり && w.素 && !w.API; }).length;
      救い.hidden = !詰; if (詰) 救い.textContent = '🔑 待ってる' + 詰 + '通を API の愛莉に頼む';
    }, function (e) { 見回り中 = false; 様子.textContent = '見にいけなかった（' + (e && e.message || e) + '）'; });
  }
  // 宿の 引き出しのAPIの残り と同じ読み方: 量.API.文 の「残$12.34」
  function APIの残りを見る(量) {
    var m = 量 && 量.API && /残\$\s*([0-9]+(?:\.[0-9]+)?)/.exec(String(量.API.文 || ''));
    if (!m) return; 道具.しまう.書く('APIの残り', +m[1]); APIの札();
  }
  function APIの札() { var v = 道具.しまう.読む('APIの残り', null); 札たち.API.textContent = '🔑 API' + (typeof v === 'number' ? ' $' + v.toFixed(0) : ''); 札たち.API.setAttribute('data-少ない', typeof v === 'number' && v < 5 ? '1' : '0'); }
  APIの札();
  // ボイスメモなどから「これを愛莉に」と渡されたら、このページで送る
  // 版16: 質問箱の行を長押し → その名前を欄の上の札にして、ここで話す
  道具.掲示板.聞く(道具.合図.やることを話す, function (d) { if (!d || !d.題) return; 道具.画面.ページを見せる('チャット'); if (欄 && 欄.話題を付ける) 欄.話題を付ける(String(d.題)); });
  道具.掲示板.聞く(道具.合図.チャットへ渡す, function (d) { if (!d || !d.文) return; 道具.画面.ページを見せる('チャット'); 送る(String(d.文)); });
  // ---- 宿の写し（版11）: パソコンの愛莉の会話を、宿と同じ道で読んで足す
  var 写し = { 中: false, 時: 0, 印: '', 全部の時: 0, 先ms: 道具.しまう.読む('先の履歴ms', {}) || {} };
  function 頭を外す(t) {
    var s = String(t || ''), 前;
    do { 前 = s; s = s.replace(/^\s*（つなぎ: [\s\S]*?はしない）\s*\r?\n/, '').replace(/^\s*【(?:口調はふだんに戻った|この言葉の装い: [^】\n]{1,8})】[^\n]*\r?\n/, '').replace(/^\s*（(?:返事の形|この相談の話し手|すぐの返事)[^\n]*）\s*\r?\n/, ''); } while (s !== 前);
    if (s.indexOf(自動の頭) === 0) s = '🤖 ' + s.slice(自動の頭.length).replace(/^\s+/, '');
    return s;
  }
  function 並(t) { return String(t || '').replace(/^🤖\s*/, '').replace(/\s+/g, '').slice(0, 40); }
  function もうある(部屋名, 人, 文, ms) {
    var k = 並(文); if (!k) return true;
    return 道具.話.全部().some(function (y) {
      if (行の部屋(y) !== 部屋名 || (y.だれ === 'けんじ') !== (人 === 'けんじ')) return false;
      if (Math.abs((y.時 || 0) - ms) > 36 * 36e5) return false;
      var j = 並(y.文); return j && (j === k || j.indexOf(k) === 0 || k.indexOf(j) === 0);
    });
  }
  // 版19（12-18 ケンジ「愛理と刹那がチャットしてるのを見たい・俺とセツナの色分け」）: セツナ（Claude Duet）が愛莉の会話に書いた行は、
  //   📨 にたたまず、話し手「セツナ」の行として出す（会議 の塊がこの行を並べて読み上げる）。見張りが 種:'セツナ' か だれ:'セツナ' を付ければそれが先
  // 版21（12-18 ケンジ「会議の画面が空」）: 愛莉の写しでは、セツナの手紙は包みの無い本文だけで けんじ の行として来る（記録の peer 行の body）。
  //   だから頭の印で見分ける: 【セツナ】／[セツナ]／「セツナより・から・です」で始まる行。印の括弧は外し、名乗りの文はそのまま
  var セツナの印 = /^\s*(?:【\s*✨?\s*セツナ[^】\n]{0,24}】|\[\s*✨?\s*セツナ[^\]\n]{0,24}\])\s*/;
  var セツナの名乗り = /^\s*(?:✨\s*)?セツナ(?:（[^）\n]{0,24}）|\([^)\n]{0,24}\))?\s*(?:より|から|です)/;
  function セツナの頭(文) {
    var s = String(文 || '').replace(/^\s*Another Claude session sent a message:\s*/i, '');
    if (セツナの印.test(s)) return s.replace(セツナの印, '').trim() || null;
    if (セツナの名乗り.test(s)) return s.trim();
    return null;
  }
  function セツナの言葉(x, 文) {
    if (x.だれ === 'セツナ' || x.種 === 'セツナ') return String(文 || '').trim();
    if (x.だれ !== 'けんじ') return null;
    var 頭 = セツナの頭(文); if (頭) return 頭;
    var s = String(文 || '').replace(/^\s*Another Claude session sent a message:\s*/i, '');
    if (!/^\s*(?:<cross-session-message|\[Cross-session)/i.test(s)) return null;
    s = s.replace(/<\/?cross-session-message[^>]*>/gi, '').replace(/^\s*\[Cross-session[^\]\n]*\]\s*/i, '');
    var 行 = s.split(/\r?\n/), 字下げ = 行.filter(function (l) { return /^\s{2,}\S/.test(l); });
    var 中身 = (字下げ.length ? 字下げ.map(function (l) { return l.replace(/^\s{2,}/, ''); }) : 行).join('\n').trim();
    return 中身 || null;
  }
  function 裏の種(x, 文) {
    if (x.種 && x.種 !== 'けんじの言葉' && x.種 !== '愛莉の返事') return x.種;
    if (x.だれ === 'けんじ' && /^\s*(?:<task-notification|This session is being continued|<[A-Za-z]|\[SYSTEM NOTIFICATION|\[Cross-session|【別の装いのチャットからの報告】)/.test(文)) return 'ほかの裏の知らせ';
    return '';
  }
  // 版21: 前に けんじ の行で入ったセツナの手紙（写しから来た 開発 の行）も、セツナの行に直す（会議 はこの行から始まる）
  function セツナの行に直す() {
    var n = 0;
    道具.話.全部().forEach(function (y) {
      if (!y || y.だれ !== 'けんじ' || y.道 !== '写し' || (y.部屋 || '開発') !== '開発') return;
      var 頭 = セツナの頭(y.文); if (!頭) return;
      道具.話.直す(y.id, { だれ: 'セツナ', 文: 頭 }); n++;
    });
    return n;
  }
  setTimeout(セツナの行に直す, 0);
  function 写しの行々(L, 部屋名, 名) {
    var 見た = 道具.しまう.読む('見た写し', []); if (!Array.isArray(見た)) 見た = [];
    var 新 = [], 最後 = 0;
    (Array.isArray(L) ? L : []).forEach(function (x) {
      if (!x || !x.文 || x.API === true) return;
      if (x.札 && x.札 !== 'ふだん') return;
      var ms = +x.時刻ms || 0, 元 = String(x.文).slice(0, 20000), 鍵 = 部屋名 + '|' + ms + '|' + x.だれ + '|' + 元.slice(0, 40);
      最後 = Math.max(最後, +x.書いたms || ms);
      if (見た.indexOf(鍵) >= 0) return; 見た.push(鍵);
      var 人 = x.だれ === 'けんじ' ? 'けんじ' : 名, 文 = 頭を外す(元) || 元, セ = セツナの言葉(x, 文), 種 = セ ? '' : 裏の種(x, 文);
      if (セ) { 人 = 'セツナ'; 文 = セ; }
      // 待っている返事が写しで届いたら、その泡を閉じる（宿の 引き出しの待ちを写しで閉じる と同じ）
      if (人 !== 'けんじ' && x.続き) {
        var w = 待ち.filter(function (v) { return v.id === String(x.続き); })[0];
        if (w) { 道具.話.直す(w.行, { だれ: 返し手(w.名), 文: 文, 状態: '', 時: Date.now() }); 待ち = 待ち.filter(function (v) { return v !== w; }); 待ちを書く(); return; }
      }
      if (種) { 人 = '知らせ'; 文 = '📨 ' + (x.見出し || (種 === '引き継ぎの要約' ? '会話の引き継ぎ（自動クリア）' : 種 === '作業係の知らせ' ? '作業係からの知らせ' : 'ほかの会話からの知らせ')); }
      if (もうある(部屋名, 人, 文, ms) || 新.some(function (y) { return y.だれ === 人 && 並(y.文) === 並(文); })) return;
      新.push({ だれ: 人, 文: 文.slice(0, 8000), 時: ms || Date.now(), 部屋: 部屋名, 写し: 鍵 });
    });
    if (見た.length > 600) 見た = 見た.slice(-600);
    道具.しまう.書く('見た写し', 見た);
    if (新.length) { 道具.話.差し込む(新); セツナの行に直す(); }
    return 最後;
  }
  function 写しを見る(急ぐ) {
    if (写し.中 && Date.now() - 写し.時 < 40e3) return;
    if (document.hidden || !道具.鍵.使える()) return;
    var から = +道具.しまう.読む('写しから', 0) || 0, 初め = !から;
    if (初め) から = Date.now() - 24 * 36e5;
    var 送 = { から: Math.max(0, から - 12e4) };
    if (写し.印 && Date.now() - 写し.全部の時 < 15e4) 送.印 = 写し.印;
    写し.中 = true; 写し.時 = Date.now();
    道具.口.呼ぶ(道具.道.引き出しの写し, 送, { ms: 30000 }).then(function (r) {
      写し.中 = false; r = r || {};
      if (r.変わりなし) return;
      写し.印 = typeof r.印 === 'string' ? r.印 : ''; 写し.全部の時 = Date.now();
      APIの残りを見る(r.量); 量を受ける(r.量, r.週);
      var 最後 = 写しの行々(r.行, '開発', '愛莉');
      if (初め || 最後 > から) 道具.しまう.書く('写しから', Math.max(最後, 初め ? Date.now() - 24 * 36e5 : から));
      (Array.isArray(r.つなぎ先) ? r.つなぎ先 : []).forEach(function (t) {
        if (!t || 相談たち.indexOf(t.名前) < 1 || t.メイン) return;
        if (+t.履歴ms > (+写し.先ms[t.名前] || 0)) 先を読む(t.名前, +t.履歴ms);
      });
    }, function () { 写し.中 = false; });
  }
  function 先を読む(名前, 履歴ms) {
    var 前の = +写し.先ms[名前] || 0, d = { 名前: 名前 }; if (前の) d.から = 前の - 12e4;
    道具.口.呼ぶ(道具.道.引き出しの履歴, d, { ms: 30000 }).then(function (r) {
      写しの行々(r && r.行, 名前, 顔々[名前].名);
      写し.先ms[名前] = 履歴ms || Date.now(); 道具.しまう.書く('先の履歴ms', 写し.先ms);
    }, function () { });
  }
  setTimeout(function () { 写しを見る(); }, 1500);
  setInterval(function () { var 見て = 箱 && 箱.offsetParent !== null; if (Date.now() - 写し.時 > (見て ? 10e3 : 30e3)) 写しを見る(); }, 2000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) { 写し.中 = false; 写しを見る(); } });
  setInterval(見回り, 2000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) 見回り(); });
  window.addEventListener('focus', 見回り);
});
