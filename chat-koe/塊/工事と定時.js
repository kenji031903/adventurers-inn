// 工事と定時（12-30 頼まれた事: 今の仕事と、決まった時に動く物を、1つの画面で見る）
//   🚧 工事 = 「決めの帳」（リポジトリの 決めの帳.md をそのまま読む）と、宿のチャットの泡と同じ記録（仕事の進み = チャットの 待ち）と、まだ返していない質問の数。
//     書く係はいない。ここは 帳の写しも、進みの写しも作らない（読めない時に出す「前に見た分」だけ端末に残す）
//   帳の読み方は mimawari/決め.js と同じ（印 ｜ 決め ｜ 所 ｜ 見る ｜ 月-日。「## 帳」の後だけ）。形のちがう行は 数を言う（だまって飛ばすと忘れられる）
土台.塊を登録({ 名前: '工事と定時', 版: 'v1', 道具: ['席', '画面', 'しまう', '口', '部品', '仕事の進み', '質問', '掲示板'], 席: 'ページ', 聞く: ['質問の数'], 出す: [] }, function (道具) {
  var 部 = 道具.部品, 要 = 部.要, 印の字 = { '💭': '話し中', '📌': '決めた', '🔨': '作ってる', '📦': '入れた', '✅': '見えた', '⏸': '待ち' };
  var 箱 = 道具.席.ページ({ 名前: '工事と定時', 絵: '🚧', 見えた: function () { 工事を描く(); if (Date.now() - 読んだ時 > 30000) 帳を読む(); } });
  箱.classList.add('yb', 'kj');
  var 帯 = 部.帯(箱);
  部.ボタン(帯, { 字: '読み直す', 絵: '🔄', 形: '小', 押す: function () { 帳を読む(); } });
  var 様 = 部.様子(帯, ''), 中 = 部.中(箱), 工 = 要('div', 'kj-工事', 中);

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
  function 見えているなら() { if (箱.offsetParent) 工事を描く(); }
  借りる(function () { 道具.仕事の進み.変わったら(見えているなら); }); 道具.掲示板.聞く(道具.合図.質問の数, 見えているなら);
  道具.画面.毎(10000, 見えているなら); // 泡の下の字と同じ間
  工事を描く();
});
