// 工事と定時（12-30 頼まれた事: 今の仕事と、決まった時に動く物を、1つの画面で見る）
//   ⏰ 定時 = 門の /_kotae {定時}（名簿と決めは 門の yado-teiji.js だけが知っている）。ここは 出して・押した事を送るだけで、名簿も決めも持たない
//   🚧 工事 = 「決めの帳」（リポジトリの 決めの帳.md をそのまま読む）と、宿のチャットの泡と同じ記録（仕事の進み = チャットの 待ち）と、まだ返していない質問の数。
//     書く係はいない。ここは 帳の写しも、進みの写しも作らない（読めない時に出す「前に見た分」だけ端末に残す）
//   帳の読み方は mimawari/決め.js と同じ（印 ｜ 決め ｜ 所 ｜ 見る ｜ 月-日。「## 帳」の後だけ）。形のちがう行は 数を言う（だまって飛ばすと忘れられる）
土台.塊を登録({ 名前: '工事と定時', 版: 'v2', 道具: ['席', '画面', 'しまう', '口', '部品', '仕事の進み', '質問', '掲示板'], 席: 'ページ', 聞く: ['質問の数'], 出す: [] }, function (道具) {
  var 部 = 道具.部品, 要 = 部.要, 印の字 = { '💭': '話し中', '📌': '決めた', '🔨': '作ってる', '📦': '入れた', '✅': '見えた', '⏸': '待ち' };
  var 箱 = 道具.席.ページ({ 名前: '工事と定時', 絵: '🚧', 見えた: function () { 見せる(); } });
  箱.classList.add('yb', 'kj');
  var 帯 = 部.帯(箱);
  部.ボタン(帯, { 字: '読み直す', 絵: '🔄', 形: '小', 押す: function () { if (面 === '定時') 定時を読む(); else 帳を読む(); } });
  var 様 = 部.様子(帯, ''), 中 = 部.中(箱), 面 = '工事';
  部.札たち(中, [{ 名: '工事', 絵: '🚧' }, { 名: '定時', 絵: '⏰' }], function (n) { 面 = n; 見せる(); }).光らせる('工事');
  var 工 = 要('div', 'kj-工事', 中), 定 = 要('div', 'kj-定時', 中); 定.hidden = true;
  function 見せる() {
    工.hidden = 面 !== '工事'; 定.hidden = 面 !== '定時'; 様.textContent = '';
    if (面 === '定時') { 定時を描く(); if (Date.now() - 定読 > 30000) 定時を読む(); } else { 工事を描く(); if (Date.now() - 読んだ時 > 30000) 帳を読む(); }
  }

  // ---------------- 🚧 工事
  var 控え = 道具.しまう.読む('控え', null), 帳 = 控え && Array.isArray(控え.列) ? 控え : null, だめな訳 = '', 読んだ時 = 0, 開いた = {};
  function 帳を分ける(字) {
    var 後 = String(字).replace(/\r\n/g, '\n').split('\n## 帳\n'), 列 = [], だめ = 0; if (後.length !== 2) return null;
    後[1].split('\n').forEach(function (行) {
      if (!行.trim()) return; var x = 行.replace(/^- /, '').split('｜').map(function (s) { return s.trim(); });
      if (x[0] === 'やめた') return; if (!/^- /.test(行) || x.length !== 5 || !印の字[x[0]] || !x[1]) { だめ++; return; }
      列.push({ 印: x[0], 題: x[1], 所: x[2], 日: x[4].replace(/^0/, '').replace(/-0?/, '/') });
    });
    return { 列: 列, だめ: だめ };
  }
  function 帳を読む() {
    読んだ時 = Date.now(); 様.textContent = '読んでいるよ…';
    return fetch('../決めの帳.md', { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error('決めの帳 ' + r.status); return r.text(); }).then(function (字) {
      var x = 帳を分ける(字); if (!x) throw new Error('決めの帳の形がちがう');
      だめな訳 = ''; x.時 = Date.now(); 帳 = x; 道具.しまう.書く('控え', x);
    }).catch(function (e) { だめな訳 = 部.わけ(道具.口.わけに(e)) || 'わけは分からない'; }).then(function () { 様.textContent = ''; 工事を描く(); });
  }
  function 借りる(f, 無) { try { return f(); } catch (e) { return 無; } }
  function 組(題, 行々, 無い字, 先) {
    部.見出し(工, 題 + (行々.length ? ' ' + 行々.length : ''));
    if (!行々.length) { 部.空(工, 無い字); return; }
    var l = 部.一覧(工); 行々.slice(0, 先 || 99).forEach(function (o) { 部.行(l, o); });
    if (先 && 行々.length > 先) {
      var d = 要('details', 'kj-残り', 工); d.open = !!開いた[題]; d.ontoggle = function () { 開いた[題] = d.open; };
      要('summary', '', d, '残りの ' + (行々.length - 先) + ' 件'); var m = 部.一覧(d); 行々.slice(先).forEach(function (o) { 部.行(m, o); });
    }
  }
  function 帳の行(x) { return { 絵: x.印, 題: x.題, 下: 印の字[x.印] + '・' + x.日 + (x.印 === '📌' || x.印 === '⏸' ? '・待つ物: ' + x.所 : '') }; }
  function 工事を描く() {
    var 仕 = 借りる(function () { return 道具.仕事の進み.読む(); }, null), 問 = 借りる(function () { return 道具.質問.数(); }, 0) || 0, 列 = 帳 ? 帳.列 : [];
    var 進 = (仕 || []).map(function (x) { var p = x.印.split(' '); return { 絵: p[0], 題: x.題 || '（字のない手紙）', 下: x.字 + (x.次 ? '・' + x.次 : ''), 押す: function () { 道具.仕事の進み.行く(x.行); }, 待つ: p[0] === '⏸', 番: x.確かめ }; });
    var 帳で = function (印々) { return 列.filter(function (x) { return 印々.indexOf(x.印) >= 0; }).reverse().map(帳の行); }; // 帳は 下ほど新しい
    var 番 = 進.filter(function (x) { return x.番; }); if (問) 番.push({ 絵: '❓', 題: 'まだ返していない質問 ' + 問, 下: '押すと、答える所へ行くよ', 押す: function () { 道具.仕事の進み.質問へ(); } });
    var 無 = function (字) { return 帳 ? 字 : だめな訳 ? '帳が読めていないので、チャットの分だけだよ' : '読んでいるよ…'; };
    工.textContent = '';
    if (だめな訳) 部.空(工, 部.読めない(だめな訳, 帳 ? 帳.時 : 0, '決めの帳'));
    if (!仕) 部.空(工, 'チャットの進みが まだ読めていないよ');
    if (帳 && 帳.だめ) 部.空(工, '帳に 形のちがう行が ' + 帳.だめ + ' つあって、ここに出せていないよ');
    組('🙋 けんじの番', 番, 'いま けんじを待っている物はないよ');
    組('🔨 今の仕事', 進.filter(function (x) { return !x.番 && !x.待つ; }).concat(帳で(['🔨', '💭'])), 無('いま動いている仕事はないよ'));
    組('⏸ 待っている物', 進.filter(function (x) { return !x.番 && x.待つ; }).concat(帳で(['⏸', '📌'])), 無('待っている物はないよ'));
    組('📦 入れた物', 帳で(['📦', '✅']), 無('まだないよ'), 5);
  }
  function 見えているなら() { if (箱.offsetParent && 面 === '工事') 工事を描く(); }

  // ---------------- ⏰ 定時
  var 定物 = null, 定訳 = '', 定読 = 0, 開いた番 = '', 送り中 = '', 番々 = 0;
  function 頼む(d) { // 後から出した頼みの答えだけを使う（古い答えで 押した後の形を戻さない）
    var 番 = ++番々; 定読 = Date.now(); 様.textContent = d.変える ? '変えているよ…' : '読んでいるよ…';
    return 道具.口.門の帳({ 定時: d }).then(function (r) { if (番 !== 番々) return; if (!r || !r.行々) throw new Error('定時の答えの形がちがう'); 定物 = r; 定訳 = ''; 様.textContent = r.わけ ? '変えられなかったよ: ' + r.わけ : d.変える ? '変えたよ' : ''; })
      .catch(function (e) { if (番 !== 番々) return; 定訳 = 部.わけ(道具.口.わけに(e)) || 'わけは分からない'; 様.textContent = d.変える ? '変えられなかったよ' : ''; }).then(function () { if (番 !== 番々) return; 送り中 = ''; 定時を描く(); });
  }
  function 定時を読む() { return 頼む({ 見る: true }); }
  function 変える(x, 何) { 何.id = x.id; 送り中 = x.id; 定時を描く(); return 頼む({ 変える: 何 }); }
  function 二(n) { return (n < 10 ? '0' : '') + n; }
  function 前回(x) {
    if (x.読めない) return '今の様子が読めなかったよ'; if (x.固) return ''; if (!x.時 && !x.日) return '前回: まだ記録がないよ';
    var d = x.時 ? new Date(x.時) : null; return '前回 ' + (x.だめ ? '✕' : '○') + ' ' + (d ? (d.getMonth() + 1) + '/' + d.getDate() + ' ' + d.getHours() + ':' + 二(d.getMinutes()) : x.日.slice(5).replace(/^0/, '').replace(/-0?/, '/')) + (x.だめ ? '・' + x.だめ : '');
  }
  function 間(m) { return m >= 60 && m % 60 === 0 ? m / 60 + '時間ごと' : m + '分ごと'; }
  function いつ(x) { return x.時刻 ? (x.曜 || '毎日') + ' ' + x.時刻.replace(/^0/, '') : x.毎 ? 間(x.毎) : x.いつ + (x.数 ? '・' + x.数の字 + x.数 + x.助 : ''); }
  function 札列(親, 題, 列, 今の, 押す) {
    要('div', 'kj-小', 親, 題); var l = 要('div', 'kj-列', 親); 列.forEach(function (c) { var b = 部.ボタン(l, { 字: c[1], 形: '小', 押す: function () { if (c[0] !== 今の) 押す(c[0]); } }); b.setAttribute('aria-pressed', String(c[0] === 今の)); });
  }
  function 直す所(親, x) {
    var d = 要('div', 'kj-直す', 親);
    if (x.時刻) {
      var l = 要('div', 'kj-列', d), i = 部.欄(l, { 字: '時刻', 型: 'time', 値: x.時刻 }); if (x.まで) { i.min = x.から; i.max = x.まで; }
      部.ボタン(l, { 字: 'この時刻にする', 形: '主', 押す: function () { if (/^\d\d:\d\d/.test(i.value)) 変える(x, { 時刻: i.value.slice(0, 5) }); } });
      要('div', 'kj-小', d, 'もとは ' + x.元.replace(/^0/, '') + (x.まで ? '。' + x.から.replace(/^0/, '') + '〜' + x.まで.replace(/^0/, '') + ' の間で選べるよ' : ''));
      札列(d, '曜日', ['毎日', '平日', '土日', '月曜だけ'].map(function (n) { return [n, n]; }), x.曜, function (n) { 変える(x, { 曜: n }); });
    } else if (x.毎) 札列(d, '頻度（もとは ' + 間(x.元) + '）', x.毎々.map(function (n) { return [n, 間(n)]; }), x.毎, function (n) { 変える(x, { 毎: n }); });
    else 札列(d, x.数の字, x.数々.map(function (n) { return [n, n + x.助]; }), x.数, function (n) { 変える(x, { 数: n }); });
  }
  function 定時の行(親, x) {
    var c = 要('div', '部-カード kj-番', 親), 頭 = 要('div', 'kj-頭', c), 変えられる = !x.固 && !x.読めない; c.setAttribute('data-定時', x.id); if (x.休) c.setAttribute('data-休', '1');
    要('b', '', 頭, (x.絵 ? x.絵 + ' ' : '') + x.名);
    if (変えられる) { var s = 部.スイッチ(頭, { 字: x.休 ? '休み' : 'やる', 値: !x.休, 変わる: function () { 変える(x, { 休: !x.休 }); } }); s.setAttribute('aria-label', x.名 + ' をやる'); s.disabled = !!送り中; }
    要('div', 'kj-小', c, x.役); var 下 = 要('div', 'kj-下', c); 要('div', '', 下, いつ(x) + (前回(x) ? '\n' + 前回(x) : '')).className = 'kj-時' + (x.だめ ? ' kj-だめ' : '');
    if (x.固) 要('div', 'kj-小', c, x.固); if (x.休 && x.注意) 要('div', 'kj-注意', c, '⚠ ' + x.注意);
    if (変えられる && !x.休 && (x.時刻 || x.毎 || x.数々)) {
      部.ボタン(下, { 字: 開いた番 === x.id ? 'とじる' : x.時刻 ? '時刻を変える' : x.毎 ? '頻度を変える' : '数を変える', 形: '小', 押す: function () { 開いた番 = 開いた番 === x.id ? '' : x.id; 定時を描く(); } });
      if (開いた番 === x.id) 直す所(c, x);
    }
  }
  function 定時を描く() {
    定.textContent = ''; if (定訳) 部.空(定, 部.読めない(定訳, 0, '定時の様子')); if (!定物) { if (!定訳) 部.空(定, '読んでいるよ…'); return; }
    [['門', '🏠 宿'], ['パ', '💻 パソコン'], ['外', '🧾 置き場']].forEach(function (g) {
      var 列 = 定物.行々.filter(function (x) { return x.所 === g[0]; }); 部.見出し(定, g[1] + (列.length ? ' ' + 列.length : ''));
      if (g[0] === 'パ') { if (!列.length) 部.空(定, 'パソコンから まだ届いていないよ'); else 要('div', 'kj-小', 定, Date.now() - 定物.パの時 > 2 * 36e5 + 6e5 ? '⚠ パソコンが寝ているみたい。起きた時に、変えた事が届くよ' : '変えた事は、5分以内にパソコンへ届くよ'); }
      列.forEach(function (x) { 定時の行(定, x); });
    });
    要('div', 'kj-小', 定, '並べていない物: 頼みを受け取る番・控え・索引・呼び鈴・注文の取り消し・会話の引きつぎ。止めると宿が困るので、ここには出さないよ');
  }
  借りる(function () { 道具.仕事の進み.変わったら(見えているなら); }); 道具.掲示板.聞く(道具.合図.質問の数, 見えているなら);
  道具.画面.毎(10000, 見えているなら); // 泡の下の字と同じ間
  工事を描く();
});
