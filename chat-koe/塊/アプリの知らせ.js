// アプリの知らせ 版1（12-23 けんじ「通知は他にもアプリの通知を追加できると思う」「通知のボタンから設定できるようにしてくれればありがたい」）
// ・メニューの 🔔 を押した時の盤: 選んだアプリの通知が並ぶ → 押すとその通知を開く。📱 アプリを選ぶ で、その場で足す・外す。声の入り切りもここ
// ・題と文は、このスマホの小窓アプリの中だけにある（NotiBox）。ここは橋から読んで見せるだけで、しまう・話の帳・手紙・門・AI・記録（口.記す）・読み上げ に1文字も渡さない。
//   版2（12-23 けんじ「初めて生成するときに、声を覚えておくように」）: 「〇〇の通知が来てるよ」を マスコットの子の声で。覚えた声 の塊に渡すのも アプリの名前だけ
//   だからこの塊は 口 も 話 も借りず、合図も出さない。認証コードなどが画面に出ることがあるので、声では中身を絶対に読まない（声に渡すのは アプリの名前だけ）
// ・LINE は人ごとに選ぶので（LINEの部屋）、ここでは扱わない
土台.塊を登録({ 名前: 'アプリの知らせ', 版: 'v2', 道具: ['アプリの知らせ', '覚えた声', '小窓', '部品', 'しまう', '声', 'マイク'], 席: 'なし', 聞く: [], 出す: [] }, function (道具) {
  var 部 = 道具.部品, 窓 = 道具.小窓, 要 = 部.要, LINE = 'jp.naver.line.android';
  var 選ぶ中 = false, 絞り = '', 一覧 = null, 盤 = null, 描き手 = null;

  // ---------- 声: 「〇〇の通知が来てるよ」
  var 待ち = [], 待ちの針 = 0, 待ちの頭 = 0, 言った = {}, まとめる = 1500, 黙る = 60000;
  function 声を出すか() { return 道具.しまう.共に読む('音:通知', true) !== false; }
  function 言う文(名々) { return (名々.length > 2 ? 名々[0] + 'と、ほか' + (名々.length - 1) + 'つのアプリ' : 名々.join('と')) + 'の通知が来てるよ'; }
  function 言う() {
    clearTimeout(待ちの針); 待ちの針 = 0; var 名々 = 待ち; 待ち = []; if (!名々.length || !声を出すか()) return;
    if (道具.マイク.持ち主()) return; // 話している・録っている間は割りこまない（🔔 には並んでいる）
    道具.覚えた声.言う(名々.slice(0, 2).map(声の文), '通知が来てるよ', 言う文(名々)); // その子の声で。まだ作れていなければ端末の声。返事の読み上げの途中なら、その後に
  }
  function 声の文(名) { return 名 + 'の通知が来てるよ'; }
  function 声を頼む() { if (!窓.ある()) return; var a = 窓.通知が選べる() ? 窓.通知の様子().apps : []; 道具.覚えた声.頼む('通知', a.length ? [{ 文: '通知が来てるよ', みんな: true }].concat(a.map(function (x) { return { 文: 声の文(String(x.label || '').slice(0, 30)) }; })) : []); }
  setTimeout(声を頼む, 1600);
  function 来た(e) {
    if (!e || e.pkg === LINE) return;
    var 名 = String(e.app || '').slice(0, 30), 今 = Date.now(); if (!e.鳴らす || !名) return;
    if (今 - (言った[e.pkg] || 0) < 黙る) return; // 同じアプリが続けて来ても、1分は言い直さない
    言った[e.pkg] = 今; if (待ち.indexOf(名) < 0) 待ち.push(名);
    if (!待ちの針) { 待ちの頭 = 今; 待ちの針 = setTimeout(言う, まとめる); } else if (今 - 待ちの頭 > まとめる) 言う();
  }
  窓.知らせが来たら(function (e) { 来た(e); if (盤 && 盤.isConnected && !選ぶ中 && 描き手) 描き手(); });

  // ---------- 盤
  function 時(ms) { var d = new Date(+ms || 0), n = new Date(); if (!(+ms)) return ''; var t = d.getHours() + ':' + ('0' + d.getMinutes()).slice(-2); return d.toDateString() === n.toDateString() ? t : (d.getMonth() + 1) + '/' + d.getDate() + ' ' + t; }
  function 絵(pkg) { try { return 窓.アプリの絵(pkg); } catch (e) { return ''; } }
  function ボ(親, 字, 押す, 形) { return 部.ボタン(親, { 字: 字, 形: 形 || '小', 押す: function () { 押す(); if (描き手) 描き手(); } }); }
  function 説(親, 字) { return 要('div', 'mn-説', 親, 字); }
  // 描く(盤, 描き直す, とじる): メニューの塊が 🔔 の盤を渡してくる
  function 描く(b, 直す, とじる) {
    盤 = b; 描き手 = 直す;
    if (!窓.ある()) { 部.空(b, '📱 スマホの小窓アプリの中だけの機能だよ。小窓でこの 🔔 を押すと、選んだアプリの通知がここに並ぶよ'); return; }
    if (!窓.通知が選べる()) { 部.空(b, '知らせるアプリを選べるのは、小窓の 3.4 からだよ。小窓を新しくしてね（⚙ 設定 → 🏠 宿のこと → 📲 新しい小窓を入れる）。まだ 3.4 が出ていない時は、もう少しだけ待ってね'); return; }
    var v = 窓.通知の様子(), 選 = v.apps;
    if (!v.allowed) {
      説(b, '通知を読む許可がまだだよ。下のボタンで開く画面で、小窓のスイッチを入れて「許可」を押してね。読むのは、LINE と、ここで選んだアプリの通知だけだよ');
      部.ボタン(b, { 字: '🔐 許可の画面を開く', 形: '大', 押す: function () { 窓.通知の許可を開く(); } });
      説(b, '「制限付き設定」と出て入れられない時は、下のボタン → 右上の ⋮ → 「制限付き設定を許可」のあと、もう一度上のボタンを押してね');
      部.ボタン(b, { 字: '小窓のアプリ情報を開く', 形: '小', 押す: function () { 窓.小窓の設定(); } });
      return;
    }
    if (選ぶ中) return 選ぶを描く(b, 選);
    var a = 選.length ? 窓.通知を読む() : [];
    // いつも見える所に: アプリを選ぶ・声の入り切り（通知が多いと、下は巻かないと見えない）
    var 上 = 要('div', 'mn-行', b);
    ボ(上, '📱 知らせるアプリを選ぶ' + (選.length ? '（' + 選.length + '）' : ''), function () { 選ぶ中 = true; 絞り = ''; 一覧 = null; });
    var 音 = ボ(上, 声を出すか() ? '🔊 声: 入' : '🔇 声: 切', function () { 道具.しまう.共に書く('音:通知', !声を出すか()); }); 音.setAttribute('aria-pressed', 声を出すか() ? 'true' : 'false'); 音.classList.add('ak-音');
    if (!選.length) 説(b, 'まだアプリを選んでいないよ。上の「📱 知らせるアプリを選ぶ」で足すと、そのアプリの通知がここに並ぶよ');
    else if (!a.length) 説(b, 'まだ何も届いていないよ（' + 選.map(function (x) { return x.label; }).join('・') + ' を見ているよ）');
    else {
      // 版6のメニューから: 副業のアプリの通知は 💼 で上にまとめる（12-19 けんじ「副業の通知も宿に」）
      var 副 = /ココナラ|coconala|クラウドワークス|crowdworks|ランサーズ|lancers|SUZURI|ストアカ|street-academy|ミンネ|minne/i, 絵々 = {};
      var 副の = a.filter(function (x) { return 副.test(x.app + ' ' + x.pkg); }), ほか = a.filter(function (x) { return 副の.indexOf(x) < 0; });
      var 並べる = function (列) {
        var l = 部.一覧(b);
        列.forEach(function (x) {
          var r = 部.行(l, { 絵: '💬', 題: x.title || x.text, 横: 時(x.when), 押す: function () { 窓.通知を開く(x.id); とじる(); } }); r.classList.add('ak-行');
          var 題 = r.querySelector('.部-行の題'); 題.textContent = ''; 要('span', 'ak-アプリ', 題, x.app); if (x.title) 要('b', 'ak-題', 題, x.title); if (x.text) 要('span', 'ak-文', 題, x.text);
          if (絵々[x.pkg] === undefined) 絵々[x.pkg] = 絵(x.pkg); if (絵々[x.pkg]) { var i = 要('img', 'ak-絵', null); i.alt = ''; i.src = 絵々[x.pkg]; var e = r.querySelector('.部-行の絵'); e.textContent = ''; e.appendChild(i); }
        });
      };
      if (副の.length) { 要('div', 'mn-段', b, '💼 副業（' + 副の.length + '）'); 並べる(副の); }
      if (ほか.length) { if (副の.length) 要('div', 'mn-段', b, '💬 ほかのアプリ'); 並べる(ほか); }
    }
    if (a.length) ボ(b, '🧹 ここの一覧を空にする', function () { 窓.通知を片づける(); }, '大');
    説(b, '声で言うのはアプリの名前だけ。マナーモードと通話中は黙っているよ。中身はこのスマホの中だけで、2日たつと消えるよ');
  }
  function 選ぶを描く(b, 選) {
    ボ(要('div', 'mn-行', b), '← 🔔 にもどる', function () { 選ぶ中 = false; });
    if (!一覧) 一覧 = (窓.アプリの一覧() || []).filter(function (x) { return x.pkg !== LINE; });
    var ある = {}; 選.forEach(function (x) { ある[x.pkg] = true; });
    var 並 = 一覧.slice(); 選.forEach(function (x) { if (!並.some(function (y) { return y.pkg === x.pkg; })) 並.push(x); }); // 消したアプリ・一覧に出ないアプリも、外せるように
    並 = 並.filter(function (x) { return ある[x.pkg]; }).concat(並.filter(function (x) { return !ある[x.pkg]; })); // 選んである物を上に（押している間は並びを動かさない）
    if (!並.length) { 説(b, 'アプリの一覧を読めなかったよ。🔔 をもう一度押してみてね'); return; }
    説(b, '押すと、知らせる・外す が切りかわるよ。LINE は、チャットの「＋ LINE の人を選ぶ」で人ごとにね');
    部.アプリ選び(b, { 一覧: 並, 絞り: 絞り, 絞った: function (q) { 絞り = q; }, 絵: 絵, 印: function (p) { return ある[p] ? '🔔 知らせる' : ''; },
      押す: function (ap) { if (ある[ap.pkg]) { 窓.通知のアプリを外す(ap.pkg); delete ある[ap.pkg]; } else if (窓.通知のアプリを足す(ap.pkg)) ある[ap.pkg] = true; 声を頼む(); } });
  }
  道具.アプリの知らせ.預ける({ 描く: 描く, はじめから: function () { 選ぶ中 = false; 絞り = ''; 一覧 = null; }, 鳴るか: 声を出すか });
});
