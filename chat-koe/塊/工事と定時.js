// 工事と定時（12-30 頼まれた事: 今の仕事と、決まった時に動く物を、1つの画面で見る）
//   ⏰ 定時 = 門の /_kotae {定時}（名簿と決めは 門の yado-teiji.js だけが知っている）。ここは 出して・押した事を送るだけで、名簿も決めも持たない
//   🚧 工事 = 「決めの帳」（本物は非公開の置き場。パソコンの道具が 変わるたびに門の共へ送った字を そのまま読む）と、宿のチャットの泡と同じ記録（仕事の進み = チャットの 待ち）と、まだ返していない質問の数。
//     書く係はいない。ここは 帳の写しも、進みの写しも作らない（読めない時に出す「前に見た分」だけ端末に残す）
//     手紙の進み（01-01）= パソコンの道具が 手紙の番号から作り、印も道具が変えた物を 門の共から読むだけ（「何分の何」）。📦 は版が本当に出た時だけ付いて届く
//   🎭 役割 = どの働きを だれが・何でしているか（01-01）。門の /_kotae {役割} が 本当に使う設定から集めた物（yado-yakuwari.js）を 出すだけ。ここに表は持たない
//   帳の読み方は mimawari/決め.js と同じ（印 ｜ 決め ｜ 所 ｜ 見る ｜ 月-日。「## 帳」の後だけ）。形のちがう行は 数を言う（だまって飛ばすと忘れられる）
土台.塊を登録({ 名前: '工事と定時', 版: 'v5', 道具: ['席', '画面', 'しまう', '口', '部品', '仕事の進み', '質問', '掲示板'], 席: 'ページ', 聞く: ['質問の数'], 出す: [] }, function (道具) {
  var 部 = 道具.部品, 要 = 部.要, 印の字 = { '💭': '話し中', '📌': '決めた', '🔨': '作ってる', '📦': '入れた', '✅': '見えた', '⏸': '待ち', '❔': '分からない' };
  var 箱 = 道具.席.ページ({ 名前: '工事と定時', 絵: '🚧', 見えた: function () { 見せる(); } });
  箱.classList.add('yb', 'kj');
  var 帯 = 部.帯(箱);
  部.ボタン(帯, { 字: '読み直す', 絵: '🔄', 形: '小', 押す: function () { if (面 === '定時') 定時を読む(); else if (面 === '役割') 役割を読む(); else { 帳を読む(); 手紙を読む(); } } });
  var 様 = 部.様子(帯, ''), 中 = 部.中(箱), 面 = '工事';
  部.札たち(中, [{ 名: '工事', 絵: '🚧' }, { 名: '定時', 絵: '⏰' }, { 名: '役割', 絵: '🎭' }], function (n) { 面 = n; 見せる(); }).光らせる('工事');
  var 工 = 要('div', 'kj-工事', 中), 定 = 要('div', 'kj-定時', 中), 役 = 要('div', 'kj-役割', 中); 定.hidden = 役.hidden = true;
  function 見せる() {
    工.hidden = 面 !== '工事'; 定.hidden = 面 !== '定時'; 役.hidden = 面 !== '役割'; 様.textContent = '';
    if (面 === '定時') { 定時を描く(); if (Date.now() - 定読 > 30000) 定時を読む(); } else if (面 === '役割') { 役割を描く(); if (Date.now() - 役読 > 30000) 役割を読む(); } else { 工事を描く(); if (Date.now() - 読んだ時 > 30000) 帳を読む(); if (Date.now() - 手読 > 30000) 手紙を読む(); }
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
    if (!道具.口.門がある()) { 様.textContent = ''; だめな訳 = 'まだ鍵がつながっていない'; 工事を描く(); return Promise.resolve(); }
    return 道具.口.門の帳({ 共: { 読む: ['決めの帳'] } }).then(function (r) {
      var v = r && r.値 && r.値['決めの帳'], m = v && v.値; if (!m) throw new Error('決めの帳が まだ門に届いていない'); var x = 帳を分ける(m.帳); if (!x) throw new Error('決めの帳の形がちがう');
      だめな訳 = ''; x.時 = Date.now(); 帳 = x; 道具.しまう.書く('控え', x);
    }).catch(function (e) { だめな訳 = 部.わけ(道具.口.わけに(e)) || 'わけは分からない'; }).then(function () { 様.textContent = ''; 工事を描く(); });
  }
  // 手紙の進み
  var 手控え = 道具.しまう.読む('手紙の控え', null), 手紙 = 手控え && Array.isArray(手控え.枚) ? 手控え : null, 手訳 = '', 手読 = 0;
  function 手紙を読む() {
    手読 = Date.now(); if (!道具.口.門がある()) return Promise.resolve();
    return 道具.口.門の帳({ 共: { 読む: ['手紙の進み'] } }).then(function (r) {
      if (!r || !r.値) throw new Error('手紙の進みの形がちがう'); var v = r.値['手紙の進み'], m = v && v.値; 手訳 = ''; if (!m) { 手紙 = null; return; }
      if (!Array.isArray(m.枚)) throw new Error('手紙の進みの形がちがう'); 手紙 = { 枚: m.枚.filter(function (x) { return x && x.題 && Array.isArray(x.段) && x.段.length; }), 時: Date.now() }; 道具.しまう.書く('手紙の控え', 手紙);
    }).catch(function (e) { 手訳 = 部.わけ(道具.口.わけに(e)) || 'わけは分からない'; }).then(function () { if (箱.offsetParent && 面 === '工事') 工事を描く(); });
  }
  function 何分の何(x) { return x.段.length + 'つのうち' + x.段.filter(function (d) { return d.印 === '📦' || d.印 === '✅'; }).length + 'つ'; }
  function 前(ms) { var m = Math.max(0, Math.floor((Date.now() - ms) / 60000)); return m < 1 ? 'たった今' : m < 60 ? m + '分前' : m < 1440 ? Math.floor(m / 60) + '時間前' : Math.floor(m / 1440) + '日前'; }
  function 手紙の札(x) {
    var c = 要('div', '部-カード kj-番 kj-手紙', 工), 頭 = 要('div', 'kj-頭', c), 済 = x.段.filter(function (d) { return d.印 === '📦' || d.印 === '✅'; }).length; 要('b', '', 頭, x.題); 要('span', 'kj-数', 頭, 何分の何(x));
    var 棒 = 要('div', 'kj-棒', c); 棒.setAttribute('role', 'img'); 棒.setAttribute('aria-label', 何分の何(x) + ' 済んだ'); 要('i', '', 棒).style.width = 済 / x.段.length * 100 + '%';
    var 時 = x.段.reduce(function (a, d) { return Math.max(a, d.動 || 0); }, (x.動き && x.動き.時) || x.始 || 0), 今の段 = x.段.filter(function (d) { return d.印 === '🔨'; }).sort(function (a, b) { return (b.動 || 0) - (a.動 || 0); })[0];
    var 止 = Date.now() - 時 > 30 * 60000, 動 = function (親) { if (今の段 && x.動き && x.動き.字) 要('div', 'kj-小', 親, '今: ' + x.動き.字); 要('div', 'kj-小' + (止 ? ' kj-注意' : ''), 親, 止 ? '⚠ ' + 前(時) + 'から動いていないよ' : '最後に動いた: ' + 前(時)); };
    var l = 要('ol', 'kj-段々', c); x.段.forEach(function (d) {
      var 行 = 要('li', 'kj-段', l); 行.setAttribute('data-印', d.印); 要('span', 'kj-段印', 行, d.印 + ' ' + (印の字[d.印] || '分からない')); var 右 = 要('div', 'kj-段字', 行); 要('div', '', 右, d.番 + '. ' + d.題);
      if (d.版 || d.わけ) 要('div', 'kj-小', 右, [d.版, d.わけ].filter(Boolean).join('・')); if (d === 今の段) 動(右);
    }); if (!今の段) 動(c);
  }
  function 借りる(f, 無) { try { return f(); } catch (e) { return 無; } }
  function 組(題, 行々, 無い字, 先, 手々) {
    手々 = 手々 || []; 部.見出し(工, 題 + (行々.length + 手々.length ? ' ' + (行々.length + 手々.length) : '')); 手々.forEach(手紙の札);
    if (!行々.length) { if (!手々.length) 部.空(工, 無い字); return; }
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
    var 枚 = 手紙 ? 手紙.枚 : [], 手の行 = function (x, 絵, 字) { return { 絵: 絵, 題: x.題, 下: 字 }; };
    工.textContent = '';
    if (だめな訳) 部.空(工, 部.読めない(だめな訳, 帳 ? 帳.時 : 0, '決めの帳'));
    if (手訳) 部.空(工, 部.読めない(手訳, 手紙 ? 手紙.時 : 0, '手紙の進み'));
    if (!仕) 部.空(工, 'チャットの進みが まだ読めていないよ');
    if (帳 && 帳.だめ) 部.空(工, '帳に 形のちがう行が ' + 帳.だめ + ' つあって、ここに出せていないよ');
    組('🙋 けんじの番', 番, 'いま けんじを待っている物はないよ');
    組('🔨 今の仕事', 進.filter(function (x) { return !x.番 && !x.待つ; }).concat(帳で(['🔨', '💭'])), 無('いま動いている仕事はないよ'), 0, 枚.filter(function (x) { return x.始 && !x.済; }).sort(function (a, b) { return b.始 - a.始; }));
    組('⏸ 待っている物', 進.filter(function (x) { return !x.番 && x.待つ; }).concat(枚.filter(function (x) { return !x.始 && !x.済; }).map(function (x) { return 手の行(x, '✉️', 'まだ始めていない手紙・' + x.段.length + 'つ'); }), 帳で(['⏸', '📌'])), 無('待っている物はないよ'));
    組('📦 入れた物', 枚.filter(function (x) { return x.済; }).reverse().map(function (x) { var d = new Date(x.済); return 手の行(x, '📦', 何分の何(x) + '・' + (d.getMonth() + 1) + '/' + d.getDate()); }).concat(帳で(['📦', '✅'])), 無('まだないよ'), 5);
  }
  function 見えているなら() { if (箱.offsetParent && 面 === '工事') { 工事を描く(); if (Date.now() - 手読 > 60000) 手紙を読む(); } }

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

  // ---------------- 🎭 役割
  var 役物 = null, 役訳 = '', 役読 = 0, 役開 = '', しぼり = 'ぜんぶ', 顔 = { ひなた: 'C_ヒナタ', ミスト: 'C_ミスト', 奈央: 'C_奈央', 愛莉: 'C_愛莉' }, 役の絵 = { 機械: '⚙️', 絵の機械: '🖌️', 声の機械: '🔊', 聞きとり: '👂', 宿のAI: '💬' };
  var しぼる = { ぜんぶ: function () { return true; }, ひなた: function (x) { return x.だれ === 'ひなた'; }, 機械だけ: function (x) { return x.だれ === '機械'; }, 無料の枠: function (x) { return x.所 === '無料の枠'; }, 家のパソコン: function (x) { return x.所 === '家のパソコン'; } };
  function 役割を読む() {
    役読 = Date.now(); 様.textContent = '読んでいるよ…';
    return 道具.口.門の帳({ 役割: { 見る: true } }).then(function (r) { if (!r || !Array.isArray(r.行々)) throw new Error('役割の答えの形がちがう'); 役物 = r; 役訳 = ''; })
      .catch(function (e) { 役訳 = 部.わけ(道具.口.わけに(e)) || 'わけは分からない'; }).then(function () { if (面 !== '役割') return; 様.textContent = ''; 役割を描く(); });
  }
  function 役の行(x) {
    var 鍵 = x.分 + '/' + x.なに, 開 = 役開 === 鍵, b = 要('button', 'kj-役', 役), 絵 = 要('span', 'kj-役絵', b), t = 要('span', 'kj-役字', b); b.type = 'button'; b.setAttribute('aria-expanded', String(開));
    if (顔[x.だれ]) { var g = 要('img', '', 絵); g.src = '絵/' + 顔[x.だれ] + '.webp'; g.alt = ''; } else 絵.textContent = 役の絵[x.だれ] || '🗡️';
    要('b', '', t, x.なに); 要('small', '', t, x.だれ + '　' + x.何); if (開) 要('span', 'kj-役訳', t, '動く所: ' + x.所 + (x.添 ? '。' + x.添 : ''));
    b.onclick = function () { 役開 = 開 ? '' : 鍵; 役割を描く(); };
  }
  function 役割を描く() {
    役.textContent = ''; if (役訳) 部.空(役, 部.読めない(役訳, 0, '役割の一覧')); if (!役物) { if (!役訳) 部.空(役, '読んでいるよ…'); return; }
    要('div', 'kj-小', 役, 'だれが、何で動かしているか。押すと、動く所と、かわりの係が出るよ');
    var 列 = 役物.行々.filter(しぼる[しぼり]), 分 = ''; 列.forEach(function (x) { if (x.分 !== 分) 部.見出し(役, 分 = x.分); 役の行(x); });
    if (!列.length) 部.空(役, 'ここに当たる働きはないよ'); if (!役物.パの時) 部.空(役, 'パソコンの分は、まだ届いていないよ');
    var l = 要('div', 'kj-列 kj-しぼり', 役); Object.keys(しぼる).forEach(function (n) { var b = 部.ボタン(l, { 字: n, 形: '小', 押す: function () { しぼり = n; 役開 = ''; 役割を描く(); 役.scrollIntoView({ block: 'nearest' }); } }); b.setAttribute('aria-pressed', String(n === しぼり)); });
  }
  借りる(function () { 道具.仕事の進み.変わったら(見えているなら); }); 道具.掲示板.聞く(道具.合図.質問の数, 見えているなら);
  道具.画面.毎(10000, 見えているなら); // 泡の下の字と同じ間
  工事を描く();
});
