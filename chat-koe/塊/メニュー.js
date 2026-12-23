// メニュー 版11（12-23 朝 ケンジ「クラウドワークスとかアイコンそのままな件」）: 📱 アプリのボタンは、いつもそのアプリの絵で出す。
//   前は ①絵文字が付いているボタン（よく使うアプリの LINE など・前に足した物）は絵文字が勝つ ②アプリの絵が大きすぎて名前が隠れる
//   ③絵を1回もらえないと、開き直すまで聞かない ④✏ の並びでは 📱 のまま、だった。
//   絵文字は消さずに、アプリの絵が無い所（ブラウザなど）の代わりに使う。絵文字にしたい時だけ ✏ で「絵文字にする」（絵文字で: true）。門への書きこみは増えない（絵は端末だけ）
//   パッケージ名がちがう・別名のアプリは、ボタンの名前とぴったり同じアプリが1つだけ入っていれば、その絵を使い、押した時もそれを開く
// メニュー 版10（12-22 夜 ケンジ「マスコットメニューってパソコンとスマホ同じにできるかな？」「アップデートした時にリセットされないように」）:
//   札・中身・並び順・自分のボタンを1つの束（ひとつ）にして宿の門に置く。どの入口も同じ物を見て、最後に編集した方にそろう。
//   ・初めの中身はスマホの小窓のもの（ほかの入口は、小窓が置くまで自分の分をそのまま使い、門へは出さない）
//   ・更新で増えた品は、書かずに後ろへ並べて見せるだけ（開いただけ・更新しただけを「最後の編集」にしない）。編集した時に初めて束に入る
//   ・宿をまだ読めていない新しい端末（入れ直した小窓など）では編集を待ってもらう（初めの形で上書きしない）
//   ・アプリを開くボタンは、スマホでない端末では隠すだけ。並べかえても隠れた物の場所は動かさない
//   ・そろえる前・編集の前の形を控えて、✏ の 🕘 前のメニュー から戻せる（そろえる前の スマホ と パソコン の分は門にも残す）
// メニュー 版9（12-22 ケンジ「クラウドワークスは足せたけど押しても反応しない・まえはパッケージ名だけで足せた」）: 📲 入っているアプリから選ぶ（小窓 v2.7）・名前の一部で探す・パッケージ名だけでも名前と絵が入る。アプリの絵はこの端末に覚える
// メニュー 版6（12-19）: 🔔 お知らせで、副業のアプリ（ココナラ・クラウドワークス・ランサーズほか）の通知を 💼 で上にまとめる
// メニュー 版5（12-19 ケンジ「編集で1つ選ぶ毎に一番上にスクロールしちゃう」）: 同じ札・同じ形の描き直しでは巻きの位置を残す
// メニュー 版4（12-18 ケンジ「お知らせタブは押すとラインとか、許可したアプリの通知が並ぶ」）: 下の 🔔 で盤に通知の一覧。声で知らせるのは小窓アプリ
// メニュー 版3（12-18 ケンジ）: 3つの札はどれも同じ動き（よく使うだけ12こまでの決まりはやめた）。どの札も12こ見せて、多いと ▼ ひらく。板の大きさは札を替えても同じ。
// メニュー（版1）: マスコットをさわっても ☰ を押しても開く、ただ1つのメニュー（今の宿 v243 の「板」と同じ作り）。
// 上: 札3つ（⭐ よく使う・📱 アプリ・⚙ 設定）と ✏。✏ で えらぶ（札の絵と名前・↺ もとに戻す・🔗 自分のボタン・📱 アプリを足す・↕ 並び順・
//     全部のボタンを押して、この札に出す／出さない）。✔ で えらぶ をおわる。下の帯: 🏠 ホーム・🌸 ふだん・🔔・✕。
// 縦: 品の表（どの塊が何を置いたか）は土台が持つ。ここは並べ方と見せ方だけ（土台に「描く」口を預ける）。
// 横: ボタン・札・タイル・欄は 部品 のもの。アプリを開くのは 小窓 の橋（なければ intent: のリンク）。
// 決めたこと（札・中身・並び順・自分のボタン）は、宿の門に1つ（版10）。アプリの絵だけは この端末の しまう。
土台.塊を登録({ 名前: 'メニュー', 版: 'v12', 道具: ['画面', '部品', 'しまう', '知らせ', '小窓'], 席: 'なし', 聞く: [], 出す: [] }, function (道具) {
  var 部 = 道具.部品, 要 = 部.要, し = 道具.しまう;
  var 既定 = [{ 種: 'よく使う', 名前: 'よく使う', 絵: '⭐' }, { 種: 'アプリ', 名前: 'アプリ', 絵: '📱' }, { 種: '設定', 名前: '設定', 絵: '⚙' }];
  var 最大 = 12, 自分の最大 = 30;
  // 品が別の塊へ引っ越したときの古い鍵 → 新しい鍵（札に選んでいた品が消えないように）
  var 引っ越した = { '宿の部屋/仕事道具': '仕事道具/仕事道具', '書く/書く': '仕事道具/ボード' }; // 12-23: メモは ホワイトボードに1つ
  // v243 の よく使うアプリ（スマホに入っているアプリを intent で開く。ないときは Play ストアへ）
  function パッケージをリンクに(p) { return ('intent://#Intent;package=' + p + ';S.browser_fallback_url=' + encodeURIComponent('https://play.google.com/store/apps/details?id=' + p) + ';end').slice(0, 1000); }
  var よく使うアプリ = [
    { 名前: 'LINE', 絵: '💬', リンク: 'intent://nv/chat#Intent;scheme=line;package=jp.naver.line.android;S.browser_fallback_url=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Djp.naver.line.android;end' },
    { 名前: 'Gmail', 絵: '✉️', リンク: 'intent://mail.google.com/#Intent;scheme=https;package=com.google.android.gm;S.browser_fallback_url=https%3A%2F%2Fmail.google.com%2F;end' },
    { 名前: 'マップ', 絵: '🗺️', リンク: 'intent://maps.google.com/#Intent;scheme=https;package=com.google.android.apps.maps;S.browser_fallback_url=https%3A%2F%2Fmaps.google.com%2F;end' },
    { 名前: 'カレンダー', 絵: '📅', リンク: 'intent://calendar.google.com/#Intent;scheme=https;package=com.google.android.calendar;S.browser_fallback_url=https%3A%2F%2Fcalendar.google.com%2F;end' },
    { 名前: 'YouTube', 絵: '▶', リンク: 'intent://www.youtube.com/#Intent;scheme=https;package=com.google.android.youtube;S.browser_fallback_url=https%3A%2F%2Fwww.youtube.com%2F;end' }
  ];
  // ---- リンクを整える（v243 と同じ決まり: https・アプリの合言葉・intent・パッケージ名だけ）
  var 合言葉 = ['line', 'mailto', 'tel', 'sms', 'geo', 'market'];
  function やさしく(s) { try { return decodeURIComponent(s); } catch (e) { return s; } }
  function アプリのリンクか(s) {
    s = String(s || '');
    if (/^intent:/i.test(s)) {
      if (!/^intent:[^#]*#Intent;([^;]*;)*end;?$/i.test(s) || /javascript|data:|file:|vbscript/i.test(やさしく(s))) return false;
      var 合 = /;scheme=([^;]+);/i.exec(s); if (合 && !/^(https?|line|mailto|tel|sms|geo|market)$/i.test(合[1])) return false;
      var 予 = /;S\.browser_fallback_url=([^;]+);/i.exec(s); if (予 && !/^https?:\/\//i.test(やさしく(予[1]))) return false;
      return true;
    }
    var m = /^([a-z][a-z0-9+.-]*):/i.exec(s); return !!m && 合言葉.indexOf(m[1].toLowerCase()) >= 0;
  }
  function リンクを整える(s, 種) {
    s = String(s == null ? '' : s).trim(); if (!s || /[\s<>"]/.test(s)) return '';
    if (/^https?:\/\/\S+$/i.test(s)) return s.slice(0, 1000);
    if (/^[a-z][a-z0-9+.-]*:/i.test(s)) return アプリのリンクか(s) ? s.slice(0, 1000) : '';
    if (/^[a-z][a-z0-9_]*(\.[a-z0-9_]+)+$/i.test(s) && (種 === 'アプリ' || !/\.(com|jp|net|org|io|app|dev|co|me|info)$/i.test(s))) return パッケージをリンクに(s);
    return /^[^\s\/:]+\.[^\s\/:]{2,}(\/\S*)?$/.test(s) ? ('https://' + s).slice(0, 1000) : '';
  }
  function 絵を整える(e) { return Array.from(String(e == null ? '' : e).replace(/[<>&"'\s]/g, '')).slice(0, 3).join('').slice(0, 8); }
  function 文(x, n) { return String(x == null ? '' : x).trim().slice(0, n); }
  // ---- しまう（版10）: 札の決め・自分のボタン・見た品 を1つの束にして、宿の門に置く
  function 札を洗う(s) {
    var m = {}; if (Array.isArray(s)) s.forEach(function (x) { if (x && typeof x.種 === 'string') m[x.種] = x; });
    return 既定.map(function (d) { var x = m[d.種] || {}; return { 種: d.種, 名前: 文(x.名前, 8) || d.名前, 絵: 文(x.絵, 4) || d.絵, 印: Array.isArray(x.印) ? x.印.map(function (k) { k = String(k); return 引っ越した[k] || k; }).filter(function (k, i, a) { return a.indexOf(k) === i; }) : null }; });
  }
  function 自分を洗う(a) {
    return (Array.isArray(a) ? a : []).filter(function (x) { return x && x.id && 文(x.名前, 10) && リンクを整える(x.リンク, x.種); }).slice(0, 自分の最大).map(function (x) {
      var o = { id: String(x.id).slice(0, 20), 名前: 文(x.名前, 10), リンク: String(x.リンク), 種: x.種 === 'アプリ' || アプリのリンクか(x.リンク) ? 'アプリ' : 'リンク' }; var e = 絵を整える(x.絵); if (e) o.絵 = e; if (e && x.絵文字で === true && o.種 === 'アプリ') o.絵文字で = true; return o;
    });
  }
  function 束を洗う(x) { return { 版: 1, 札: 札を洗う(x && x.札), 自分: 自分を洗う(x && x.自分), 見た: x && Array.isArray(x.見た) ? x.見た.map(String).slice(-500) : null }; }
  function 同じ束(a, b) { return JSON.stringify([a.札, a.自分]) === JSON.stringify([b.札, b.自分]); }
  function 手を入れた束か(x) { return x.自分.length > 0 || x.札.some(function (t, i) { return !!t.印 || t.名前 !== 既定[i].名前 || t.絵 !== 既定[i].絵; }); }
  var 小窓か = false; try { 小窓か = !!道具.小窓.ある(); } catch (e) { }
  var スマホか = 小窓か || /Android/i.test(navigator.userAgent || ''), どこ = 小窓か ? 'スマホ' : スマホか ? 'スマホのブラウザ' : 'パソコン';
  var まとめる間 = 15000, 決め, 自分々, 見た, 自分で変えた = false, 編集の印 = false;
  function 束() { return { 版: 1, 札: 決め, 自分: 自分々, 見た: 見た, 編集: どこ }; }
  function 写しの束() { return JSON.parse(JSON.stringify(束())); }
  function 使う(x) { x = 束を洗う(x); 決め = x.札; 自分々 = x.自分; 見た = x.見た; }
  function ひとつ() { var x = し.そろえて読む('ひとつ'); return x && Array.isArray(x.札) ? x : null; }
  // 版9までの置き方（札の決め = 揃え の 'タブ'、自分のボタンと見た品 = この端末だけ）を束の形で読む
  var 前の見た = し.読む('見た品', null);
  function 前の形() { return し.読む('手元', null) || { 札: し.そろえて読む('タブ') || し.読む('タブ', null), 自分: し.読む('自分のボタン', []), 見た: 前の見た }; }
  使う(ひとつ() || 前の形());
  // 前のメニュー（この端末に8つまで）。同じわけの控えは10分に1つ（編集のたびに増えて、古い大事な分を押し出さないように）
  function 控える(わけ, 必ず) {
    var x = 写しの束(); if (!手を入れた束か(x)) return;
    var a = し.読む('前のメニュー', []), 頭 = Array.isArray(a) ? a[0] : null; if (!Array.isArray(a)) a = [];
    if (頭 && 同じ束(束を洗う(頭.束), x)) return;
    if (!必ず && 頭 && 頭.わけ === わけ && Date.now() - 頭.時 < 600000) return;
    a.unshift({ 時: Date.now(), わけ: わけ, 束: x }); し.書く('前のメニュー', a.slice(0, 8));
  }
  // そろえる前の形を1回だけ控える（門にも）。小窓なら、それを みんなの初めの中身 として いちばん古い時で置く（門にもうあれば、そちらが勝つ）
  if (!し.読む('そろえる前', null)) {
    var 元 = 写しの束(); 元.時 = Date.now(); し.書く('そろえる前', 元);
    if (手を入れた束か(元)) し.そろえて読む('控え-' + どこ, 元);
  }
  if (!ひとつ() && 小窓か && (Array.isArray(前の見た) || 手を入れた束か(束()))) し.そろえて読む('ひとつ', 写しの束());
  // 編集してよいか: 宿に置いてある / 小窓で、門に無いと分かった / 門のない所（見本）。それまでは 'まだ'
  function 置き方() {
    if (ひとつ()) return '宿'; var y = し.そろえの様子();
    if (y === 'まだ') return 'まだ';
    return y === '読めた' && 小窓か ? '宿' : 'この端末';
  }
  function 書く() {
    自分で変えた = true;
    if (置き方() === '宿') し.そろえて書く('ひとつ', 写しの束(), まとめる間); else し.書く('手元', 写しの束());
  }
  // ほかの入口の編集が届いた
  function 届いた() {
    var x = ひとつ(); if (!x) return; var 新 = 束を洗う(x);
    if (同じ束(新, 束())) { 見た = 新.見た; return; }
    控える(自分で変えた ? 'この端末で変えた分' : '編集が届く前', 自分で変えた); 自分で変えた = false; 編集の印 = false;
    使う(x); 描き直す();
  }
  し.そろったら(function (鍵々) { if (鍵々.indexOf('ひとつ') >= 0) 届いた(); });
  し.そろえが読めたら(function () { if (!ひとつ() && 小窓か && し.読む('手元', null)) し.そろえて書く('ひとつ', 写しの束()); 描き直す(); });
  // 字を打っている間は描き直さない（打ち終えたら描く）
  function 描き直す() {
    if (!箱) return; var e = document.activeElement;
    if (e && 箱.contains(e) && /^(INPUT|TEXTAREA)$/.test(e.tagName)) { e.addEventListener('blur', function () { setTimeout(描く, 0); }, { once: true }); return; }
    try { 描く(); } catch (x) { }
  }
  function 番(種) { for (var i = 0; i < 決め.length; i++) if (決め[i].種 === 種) return i; return 0; }
  // 変える前に1回: 前の形を控え、見せるだけだった新しい品を束に入れる
  function 変える前() {
    if (!編集の印) { 控える('編集の前'); 編集の印 = true; }
    決め.forEach(function (t) { if (t.印) t.印 = t.印.concat(新しい品(t.種).map(function (p) { return p.鍵; })); });
    var 鍵々 = 土台の品.map(function (p) { return p.鍵; }); 見た = (見た || []).filter(function (k) { return 鍵々.indexOf(k) < 0; }).concat(鍵々).slice(-500);
  }
  // 版9: アプリの絵（小窓が渡す PNG）。パッケージ名ごと・この端末だけ（アプリはこのスマホにしか無いので）
  var 絵の控え = し.読む('アプリの絵', {}); if (!絵の控え || typeof 絵の控え !== 'object') 絵の控え = {};
  // どのアプリか: intent の package=、Play ストアのリンク、LINE の合言葉から
  function パッケージ(リ) {
    リ = String(リ || ''); if (/^line:/i.test(リ)) return 'jp.naver.line.android';
    var m = /;package=([A-Za-z][\w]*(?:\.[A-Za-z][\w]*)+);/.exec(リ) || /^(?:market:\/\/details|https:\/\/play\.google\.com\/store\/apps\/details)\?(?:[^#]*&)?id=([A-Za-z][\w]*(?:\.[A-Za-z][\w]*)+)(?:[&#]|$)/i.exec(リ);
    return m ? m[1] : '';
  }
  function 絵を覚える(pkg) {
    if (!pkg) return false; if (絵の控え[pkg]) return true; var d = ''; try { d = 道具.小窓.アプリの絵 ? 道具.小窓.アプリの絵(pkg) : ''; } catch (e) { }
    if (!d) return false; 絵の控え[pkg] = d; var ks = Object.keys(絵の控え); if (ks.length > 40) delete 絵の控え[ks[0]]; し.書く('アプリの絵', 絵の控え); return true;
  }
  function アプリの名前(pkg) { var n = ''; try { n = 道具.小窓.アプリの名前 ? 道具.小窓.アプリの名前(pkg) : ''; } catch (e) { } return n || pkg.split('.').pop().replace(/^./, function (c) { return c.toUpperCase(); }); }
  // アプリの絵をアプリからもらう（小窓だけ）。もらえなかった物は、次にメニューを開いた時にまた聞く。
  // 書いてあるアプリが入っていない時は、名前がぴったり同じアプリ（1つだけの時）で代わりにする（この端末の中だけの対応。束は書きかえない）
  var 絵を聞いた = {}, 代わり = {};
  function アプリの鍵(b) { return b.種 === 'アプリ' ? パッケージ(b.リンク) : ''; }
  function 使うアプリ(b) { var p = アプリの鍵(b); return 代わり[b.id + '|' + p] || p; }
  function 絵をそろえる() {
    if (!小窓か) return;
    自分々.forEach(function (b) {
      if (b.種 !== 'アプリ') return; var p = アプリの鍵(b), k = b.id + '|' + p; if (絵を聞いた[k]) return; 絵を聞いた[k] = 1;
      if (絵を覚える(p)) return;
      if (!p || !道具.小窓.アプリの名前 || 道具.小窓.アプリの名前(p)) return; // 入っているのに絵だけ無い時は、別のアプリの絵を付けない
      var a = null; try { a = 道具.小窓.アプリの一覧 ? 道具.小窓.アプリの一覧() : null; } catch (e) { }
      var 同 = (a || []).filter(function (x) { return 正す(x.label) === 正す(b.名前) || 正す(x.label.slice(0, 10)) === 正す(b.名前); });
      if (同.length === 1 && 絵を覚える(同[0].pkg)) 代わり[k] = 同[0].pkg;
    });
  }
  function ボタンの絵(b) { return b.種 === 'アプリ' && !b.絵文字で ? 絵の控え[使うアプリ(b)] || '' : ''; }
  // スマホでない端末で隠すボタン: https・http・mailto のほか（intent: line: tel: など）はアプリがいる
  function 隠すか(b) { return !スマホか && !/^(https?|mailto):/i.test(b.リンク); }
  // ---- 品: 土台の品（ホーム・各塊）＋ 自分のボタン
  var 箱 = null, 土台の品 = [], 全部 = [], 鍵の品 = {};
  var 今 = { タブ: 'よく使う', えらぶ: false, 並べる: false, 自分: false, 知らせ: false, 前の: false, 開く: {} }, 注意 = '', 開いた時 = 0;
  var 下書き = { 種: 'リンク', 名: '', リンク: '', 絵: '', 絵文字で: false, 直す: null, 消す: null, 候補: null, 探し中: false, 一覧: null, 絞り: '' };
  function 下書きを空に() { 下書き.名 = ''; 下書き.リンク = ''; 下書き.絵 = ''; 下書き.絵文字で = false; 下書き.直す = null; 下書き.候補 = null; 下書き.一覧 = null; 下書き.絞り = ''; }
  function 自分の品(b) { return { 鍵: '自分/' + b.id, 名前: b.名前, 絵: b.絵 || (b.種 === 'アプリ' ? '📱' : '🔗'), 画像: ボタンの絵(b), 分類: '自分', 隠す: 隠すか(b), 押す: function () { if (Date.now() - 開いた時 < 450) return; 道具.画面.メニューを開く(false); 自分のを開く(b); } }; }
  function 品をそろえる() {
    全部 = 土台の品.concat(自分々.map(自分の品)); 鍵の品 = {};
    全部.forEach(function (p) { 鍵の品[p.鍵] = p; });
  }
  function 自動の品(種) {
    if (種 === 'アプリ') return 全部.filter(function (p) { return p.分類 === '自分'; });
    if (種 === '設定') return 全部.filter(function (p) { return p.分類 === '設定'; });
    return 全部.filter(function (p) { return p.分類 === '道具'; });
  }
  // 更新で新しく来た品（まだ束に入っていない）: よく使う か ⚙ 設定 の札の後ろに見せるだけで、ここでは何も書かない
  function 新しい品(種) {
    var t = 決め[番(種)]; if (!t.印 || !見た) return [];
    return 土台の品.filter(function (p) { return (p.分類 === '設定' ? '設定' : 'よく使う') === 種 && 見た.indexOf(p.鍵) < 0 && t.印.indexOf(p.鍵) < 0; }).map(function (p) { return 鍵の品[p.鍵]; });
  }
  function タブの全品(種) { var t = 決め[番(種)]; return t.印 ? t.印.map(function (k) { return 鍵の品[k]; }).filter(Boolean).concat(新しい品(種)) : 自動の品(種); }
  function タブの品(種) { return タブの全品(種).filter(function (p) { return !p.隠す; }); }
  function 印にする(種) { var t = 決め[番(種)]; if (!t.印) t.印 = タブの全品(種).map(function (p) { return p.鍵; }); return t.印; }
  // 2つの場所を入れかえる（間に隠れた物・今は無い物があっても、その場所は動かさない）
  function 入れかえる(列, x, y) { var i = 列.indexOf(x), j = 列.indexOf(y); if (i >= 0 && j >= 0) { 列[i] = y; 列[j] = x; } }
  // ---- アプリ・リンクを開く（小窓なら橋、ブラウザなら新しいタブ／intent のリンク）
  function 飛ぶ(u) { try { window.location.href = u; return true; } catch (e) { return false; } }
  function 自分のを開く(b) {
    var u = 代わり[b.id + '|' + アプリの鍵(b)] ? パッケージをリンクに(使うアプリ(b)) : b.リンク, ok = false;
    if (/^https:\/\//i.test(u)) ok = 道具.小窓.外で開く(u);
    else if (/^http:\/\//i.test(u)) ok = 道具.小窓.アプリで開く(u);
    else ok = 道具.小窓.ある() ? 道具.小窓.アプリで開く(u) : 飛ぶ(u); // intent:・line: など。版9: 小窓では橋で直接アプリへ（開けない時は小窓がわけを出す）。ブラウザはページを移るとアプリに渡す（v243 と同じ）
    if (!ok) 道具.知らせ.出す('開けなかったよ。もう一度押してね');
  }
  // ---- 描く
  function ボ(親, 字, 押す, 形, 印) { var b = 部.ボタン(親, { 字: 字, 形: 形, 押す: function () { 押す(); 描く(); } }); if (印) b.classList.add(印); return b; }
  var 前の形 = '';
  function 描く() {
    if (!箱) return;
    絵をそろえる(); 品をそろえる();
    // 12-19 ケンジ「編集で1つ選ぶ毎に一番上にスクロールしちゃう」: 同じ札・同じ形で描き直すときは、盤（と箱）の巻きを残す
    var 形の鍵 = 今.タブ + '/' + (今.自分 ? '自分' : 今.えらぶ ? 'えらぶ' : 今.知らせ ? '知らせ' : '並び'), 前の盤 = 箱.querySelector('.mn-盤');
    var 上たち = [箱, 箱.parentNode, 箱.parentNode && 箱.parentNode.parentNode].filter(function (e) { return e && e.nodeType === 1; });
    var 巻き = 形の鍵 === 前の形 && 前の盤 ? { 盤: 前の盤.scrollTop, 上: 上たち.map(function (e) { return e.scrollTop; }) } : null; 前の形 = 形の鍵;
    箱.innerHTML = '';
    var 頭 = 要('div', 'mn-頭', 箱);
    var 札 = 部.札たち(頭, 決め.map(function (t) { return { 名: t.名前, 絵: t.絵 }; }));
    Array.prototype.forEach.call(札.帯.children, function (b, i) {
      var 種 = 決め[i].種; b.setAttribute('data-タブ', 種);
      if (種 === 今.タブ) b.setAttribute('aria-current', 'page');
      b.onclick = function () { 今.タブ = 種; 今.えらぶ = false; 今.並べる = false; 今.自分 = false; 今.知らせ = false; 注意 = ''; 描く(); };
    });
    var 筆 = ボ(頭, 今.えらぶ || 今.自分 ? '✔' : '✏', function () { 今.えらぶ = !(今.えらぶ || 今.自分); 今.自分 = false; 今.並べる = false; 今.前の = false; 注意 = ''; if (!今.えらぶ) { 編集の印 = false; し.そろえ直す(true); } }, '', 'mn-えらぶ');
    筆.setAttribute('aria-pressed', 今.えらぶ || 今.自分 ? 'true' : 'false'); 筆.setAttribute('aria-label', 今.えらぶ || 今.自分 ? 'できた' : 'えらぶ（名前・絵・中身・並び順を変える）');
    var 盤 = 要('div', 'mn-盤', 箱);
    if ((今.自分 || 今.えらぶ) && 置き方() === 'まだ') { 盤.setAttribute('data-待ち', '1'); 部.空(盤, '宿に置いてあるメニューを、まだ読めていないよ。つながったら編集できるようになるから、少し待ってね（今編集すると、前のメニューを消してしまうかもしれないの）'); }
    else if (今.自分) { 盤.setAttribute('data-えらぶ', '1'); 自分を描く(盤); }
    else if (今.えらぶ && 今.前の) { 盤.setAttribute('data-えらぶ', '1'); 前のを描く(盤); }
    else if (今.えらぶ) { 盤.setAttribute('data-えらぶ', '1'); えらぶを描く(盤); }
    else if (今.知らせ) { 盤.setAttribute('data-知らせ', '1'); 知らせを描く(盤); }
    else 並びを描く(盤);
    if (巻き) { 盤.scrollTop = 巻き.盤; 上たち.forEach(function (e, i) { e.scrollTop = 巻き.上[i]; }); }
    var 下 = 要('div', 'mn-下', 箱), よそ = し.読む('装い', 'ふだん') === 'よそ行き', 鈴 = し.読む('鈴', true) !== false;
    部.ボタン(下, { 絵: '🏠', 題: 'ホーム', 押す: function () { if (window.__ykHome && window.__ykHome()) return; 道具.画面.ホームへ(); } }); // 小窓の中では、まるごとの宿を開く
    部.ボタン(下, { 絵: よそ ? '🎩' : '🌸', 字: よそ ? 'よそ行き' : 'ふだん', 押す: function () { し.書く('装い', よそ ? 'ふだん' : 'よそ行き'); 道具.知らせ.出す(よそ ? 'ふだんに戻したよ' : 'よそ行きにしたよ'); 描く(); } }).setAttribute('data-装い', よそ ? 'よそ行き' : 'ふだん');
    // 版4: 🔔 お知らせ は押すと、盤に スマホの通知（LINE など許可したアプリ）が並ぶ。もう一度押すと元の並びへ
    部.ボタン(下, { 絵: 鈴 ? '🔔' : '🔕', 題: 'お知らせ', 押す: function () { 今.知らせ = !今.知らせ; 今.えらぶ = false; 今.自分 = false; 描く(); } }).setAttribute('aria-pressed', 今.知らせ ? 'true' : 'false');
    部.ボタン(下, { 絵: '✕', 題: 'とじる', 押す: function () { 道具.画面.メニューを開く(false); } });
  }
  function 絵つきの名(親, 画像, 絵, 名) {
    var e = 要('span', 'mn-並び名', 親); if (画像) { var i = 要('img', 'mn-小さい絵', e); i.src = 画像; i.alt = ''; e.appendChild(document.createTextNode(' ' + 名)); } else e.textContent = 絵 + ' ' + 名;
    return e;
  }
  function タイル(親, p, 押す) { var b = 部.タイル(親, { 絵: String(p.絵).slice(0, 4), 画像: p.画像 || '', 字: p.名前, 押す: 押す }); b.setAttribute('data-品', p.鍵); return b; }
  function 並びを描く(盤) {
    var 品 = タブの品(今.タブ), 開く = !!今.開く[今.タブ];
    if (!品.length) { 部.空(盤, 今.タブ === 'アプリ' ? (タブの全品('アプリ').length ? '📱 アプリを開くボタンは、スマホのメニューに出るよ' : '上の ✏ で、ここに出す物を選んでね（🔗 自分のボタン・📱 アプリ も ✏ から足せるよ）') : '上の ✏ で、ここに出す物を選んでね'); return; }
    var 並 = 部.タイルたち(盤);
    品.forEach(function (p, i) { if (i < 最大 || 開く) タイル(並, p, function () { p.押す(); }); });
    if (品.length > 最大) ボ(盤, 開く ? '▲ とじる' : '▼ ひらく（あと' + (品.length - 最大) + 'こ）', function () { 今.開く[今.タブ] = !開く; }, '小', 'mn-広');
  }
  // お知らせ（今の宿・小窓と同じ）: 通知を拾うのも、届いたときに愛莉が声で「○○さんからラインが来てるよ」と言うのも小窓アプリ（NotiService）。
  //   宿は 小窓の橋 から一覧を読んで並べ、押したら そのアプリの通知を開くだけ。中身はスマホの中だけで、どこへも送らない
  function 知らせの時(ms) { var d = new Date(+ms || 0), n = new Date(); if (!(+ms)) return ''; var 時 = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); return d.toDateString() === n.toDateString() ? 時 : (d.getMonth() + 1) + '/' + d.getDate() + ' ' + 時; }
  function 知らせを描く(盤) {
    var し = 道具.しまう, 鈴 = し.読む('鈴', true) !== false;
    if (!道具.小窓.ある()) 部.空(盤, '📱 スマホの小窓アプリで開くと、LINE など許可したアプリの通知がここに並ぶよ。届いたときは愛莉が声で知らせてくれる');
    else if (道具.小窓.通知の許可() === false) { 部.空(盤, '通知を読む許可がまだだよ。小窓の画面で「通知へのアクセス」を入れて、拾うアプリを選んでね'); ボ(盤, '🔐 小窓の許可の画面を開く', function () { 道具.小窓.小窓の設定(); }, '小'); }
    else {
      var a = 道具.小窓.通知の一覧(); a = Array.isArray(a) ? a : [];
      if (!a.length) 部.空(盤, 'まだ何も届いていないよ');
      else {
        // 版6（12-19 ケンジ「副業の通知も宿に」）: ココナラ・クラウドワークス・ランサーズなど副業のアプリの通知は 💼 で上にまとめる（並びの番号は小窓のまま）
        var 副 = /ココナラ|coconala|クラウドワークス|crowdworks|ランサーズ|lancers|SUZURI|suzuri|ストアカ|street-academy|ミンネ|minne/i;
        var 並 = a.slice(0, 30).map(function (x, i) { return { x: x, i: i, 副: 副.test(String(x.app || '') + ' ' + String(x.pkg || x.package || '')) }; });
        var 副の = 並.filter(function (y) { return y.副; }), ほか = 並.filter(function (y) { return !y.副; });
        function 並べる(親, 列) { var l = 部.一覧(親); 列.forEach(function (y) { var x = y.x; 部.行(l, { 絵: y.副 ? '💼' : '💬', 題: (x.title ? x.title + '　' : '') + String(x.text || ''), 横: String(x.app || '') + ' ' + 知らせの時(x.when), 押す: function () { 道具.小窓.通知を開く(y.i, x.when); 道具.画面.メニューを開く(false); } }); }); }
        if (副の.length) { 部.空(盤, '💼 副業（' + 副の.length + '）'); 並べる(盤, 副の); }
        if (ほか.length) { if (副の.length) 部.空(盤, '💬 ほかのアプリ'); 並べる(盤, ほか); }
      }
      ボ(盤, '🔄 読み直す', function () { }, '小');
      ボ(盤, '📱 知らせるアプリを選ぶ', function () { 道具.小窓.小窓の設定(); }, '小'); // 12-18 ケンジ「通知を呼ぶアプリも選べる」: 選ぶ画面は小窓アプリの設定（notiApps）
    }
    ボ(盤, 鈴 ? '🔔 宿の中のお知らせ：入' : '🔕 宿の中のお知らせ：切', function () { し.書く('鈴', !鈴); 道具.知らせ.出す(鈴 ? 'お知らせを切ったよ' : 'お知らせを入れたよ'); }, '小');
  }
  function えらぶを描く(盤) {
    var t = 決め[番(今.タブ)], d = 既定[番(今.タブ)];
    var 行 = 要('div', 'mn-編む', 盤);
    var 絵欄 = 要('input', 'mn-絵欄', 行); 絵欄.type = 'text'; 絵欄.maxLength = 4; 絵欄.value = t.絵; 絵欄.setAttribute('aria-label', '札の絵');
    var 名欄 = 要('input', 'mn-名欄', 行); 名欄.type = 'text'; 名欄.maxLength = 8; 名欄.value = t.名前; 名欄.setAttribute('aria-label', '札の名前');
    絵欄.onchange = 名欄.onchange = function () { 変える前(); var t = 決め[番(d.種)]; t.絵 = 文(絵欄.value, 4) || d.絵; t.名前 = 文(名欄.value, 8) || d.名前; 書く(); 描く(); };
    ボ(行, '↺ もとに戻す', function () { 変える前(); var t = 決め[番(d.種)]; t.絵 = d.絵; t.名前 = d.名前; t.印 = null; 書く(); }, '小', 'mn-戻す');
    if (置き方() === 'この端末' && し.そろえの様子() === '読めた') 要('div', 'mn-説', 盤, 'スマホの小窓で宿を1回開くと、スマホのメニューにそろうよ。それまでの編集は、この端末だけ（🕘 前のメニュー に残るよ）');
    var 隠れ = 自分々.filter(隠すか).length; if (隠れ) 要('div', 'mn-説', 盤, '📱 アプリを開くボタン ' + 隠れ + 'こは、スマホにだけ出るよ（ここで並べかえても消えないよ）');
    ボ(盤, '🔗 自分のボタン・📱 アプリを足す', function () { 今.自分 = true; 今.並べる = false; 注意 = ''; }, '大', 'mn-自分へ');
    if (注意) { 要('div', 'mn-注意', 盤, 注意); 注意 = ''; }
    var 並 = タブの品(今.タブ);
    if (並.length > 1) ボ(盤, 今.並べる ? '▲ 並び順をとじる' : '↕ 並び順をかえる（' + 並.length + 'こ）', function () { 今.並べる = !今.並べる; }, '大', 'mn-並びへ');
    if (今.並べる) 並.forEach(function (p, i) {
      var r = 要('div', 'mn-並び品', 盤); r.setAttribute('data-品', p.鍵);
      function 動かす(差) { 変える前(); 入れかえる(印にする(今.タブ), p.鍵, 並[i + 差].鍵); 書く(); }
      ボ(r, '▲', function () { 動かす(-1); }, '小').disabled = i === 0;
      絵つきの名(r, p.画像, String(p.絵).slice(0, 4), p.名前);
      ボ(r, '▼', function () { 動かす(1); }, '小').disabled = i === 並.length - 1;
    });
    // 全部のボタン。押すと、この札に出す・出さないが切りかわる（出すものは赤い枠）
    [['道具', '🔧 道具'], ['自分', '🔗 自分のボタン・📱 アプリ'], ['設定', '⚙ 設定']].forEach(function (段) {
      var 品 = 全部.filter(function (p) { return p.分類 === 段[0] && !p.隠す; }); if (!品.length) return;
      要('div', 'mn-段', 盤, 段[1]);
      var 並び = 部.タイルたち(盤);
      品.forEach(function (p) { タイル(並び, p, function () { 星を切りかえる(p); 描く(); }).setAttribute('data-星', 並.indexOf(p) >= 0 ? '1' : '0'); });
    });
    ボ(盤, '🕘 前のメニュー', function () { 今.前の = true; }, '', 'mn-広');
  }
  // 🕘 前のメニュー: この端末の控え と、門に残した「そろえる前」の スマホ・パソコン の分。戻すのも編集（両方の端末がそろう）。戻す前の形も控える
  function 前のたち() {
    var a = し.読む('前のメニュー', []), 列 = (Array.isArray(a) ? a : []).map(function (x) { return { 時: x.時, 名: x.わけ, 束: x.束 }; });
    ['スマホ', 'パソコン', 'スマホのブラウザ'].forEach(function (n) { var x = し.そろえて読む('控え-' + n); if (x) 列.push({ 時: x.時, 名: '同じにする前の' + n, 束: x }); });
    return 列;
  }
  function 前のを描く(盤) {
    var 列 = 前のたち(); 要('div', 'mn-段', 盤, '🕘 前のメニュー（戻すと、スマホもパソコンも同じになるよ）');
    if (!列.length) 部.空(盤, 'まだ控えはないよ');
    列.forEach(function (x) {
      var c = 束を洗う(x.束), r = 要('div', 'mn-自分の品 mn-前の品', 盤);
      要('span', 'mn-並び名', r, 知らせの時(x.時) + ' ' + x.名 + '（' + c.札.map(function (t) { return t.名前; }).join('・') + '／自分のボタン ' + c.自分.length + 'こ）');
      ボ(r, '戻す', function () { 控える('戻す前', true); 使う(x.束); 書く(); 今.前の = false; 注意 = '戻したよ'; }, '小');
    });
    ボ(盤, '← 編集へもどる', function () { 今.前の = false; }, '', 'mn-広');
  }
  function 星を切りかえる(p) {
    変える前(); var t = 決め[番(今.タブ)], a = 印にする(今.タブ).slice(), i = a.indexOf(p.鍵);
    if (i >= 0) a.splice(i, 1);
    else a.push(p.鍵);
    t.印 = a; 書く();
  }
  // ---- 🔗 自分のボタン・📱 アプリを足す
  function 正す(t) { return String(t || '').normalize('NFKC').toLowerCase().replace(/[\s・_-]/g, '').replace(/[\u30a1-\u30f6]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0x60); }); }
  function 名前で探せるか(s) { return !!s && s.length <= 40 && 道具.小窓.ある() && !/[<>"\/]/.test(s) && !/^[a-z][a-z0-9+.-]*:/i.test(s); }
  function 探しの返り(r) {
    if (typeof r === 'string') { try { r = JSON.parse(r); } catch (e) { r = null; } }
    if (!r || typeof r !== 'object' || Array.isArray(r)) return { 状態: 'error', 候補: [] };
    var 形 = /^[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z][A-Za-z0-9_]*)+$/;
    var 候 = (Array.isArray(r.apps) ? r.apps : []).filter(function (a) { return a && 形.test(String(a.pkg || '')); }).map(function (a) { return { label: String(a.label || a.pkg).slice(0, 20), pkg: String(a.pkg) }; }).slice(0, 12);
    if (!候.length && 形.test(String(r.pkg || ''))) 候.push({ label: '', pkg: r.pkg });
    var st = String(r.status || '');
    if (st === 'none' || !候.length) return { 状態: st === 'none' || st === 'one' || st === 'many' ? 'none' : 'error', 候補: [] };
    return { 状態: 候.length === 1 ? 'one' : 'many', 候補: 候 };
  }
  function 新しく入れる(k) {
    var a = 決め[番('アプリ')]; if (a.印 && a.印.indexOf(k) < 0) a.印.push(k);
    if (今.タブ !== 'アプリ') { var m = 印にする(今.タブ); if (m.indexOf(k) < 0) m.push(k); }
  }
  function 保存する(名, リ, 絵, 種) {
    if (種 === 'リンク' && アプリのリンクか(リ)) 種 = 'アプリ'; var 絵文字で = 下書き.絵文字で;
    function 入れる(o) { o.名前 = 名; o.リンク = リ; o.種 = 種; if (絵) o.絵 = 絵; else delete o.絵; if (絵 && 絵文字で && 種 === 'アプリ') o.絵文字で = true; else delete o.絵文字で; return o; }
    var a = 自分々.map(function (x) { return Object.assign({}, x); }), 新 = null;
    if (下書き.直す && a.some(function (x) { return x.id === 下書き.直す; })) a.forEach(function (x) { if (x.id === 下書き.直す) 入れる(x); });
    else { if (a.length >= 自分の最大) { 注意 = '30こまでだよ'; return; } 新 = 入れる({ id: 'b' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36) }); a.push(新); }
    if (種 === 'アプリ') 絵を覚える(パッケージ(リ));
    変える前(); 自分々 = 自分を洗う(a); 品をそろえる(); if (新) 新しく入れる('自分/' + 新.id); 書く();
    下書きを空に(); 注意 = 隠すか({ リンク: リ }) ? '「' + 名 + '」を' + (新 ? '足した' : '直した') + 'よ。アプリを開くボタンだから、スマホのメニューに出るよ' : '';
  }
  function 名前で足す(生, 名, 絵) {
    if (下書き.探し中) return; 下書き.探し中 = true; 注意 = '探しているよ…';
    Promise.resolve().then(function () { return 道具.小窓.アプリを探す(生); }).then(null, function () { return null; }).then(function (r) {
      下書き.探し中 = false; var o = 探しの返り(r);
      if (o.状態 === 'one') 保存する(名 || o.候補[0].label.slice(0, 10) || 生.slice(0, 10), パッケージをリンクに(o.候補[0].pkg), 絵, 'アプリ');
      else if (o.状態 === 'many') { 下書き.候補 = o.候補; 注意 = 'いくつか見つかったよ。どれ？'; }
      else { 下書き.候補 = null; 注意 = o.状態 === 'none' ? '入っていないみたい' : '探せなかったよ。アプリのリンクかパッケージ名を入れてね'; }
      描く();
    });
  }
  function 自分を描く(盤) {
    var 箱2 = 要('div', 'mn-自分', 盤), アプリ = 下書き.種 === 'アプリ';
    要('div', 'mn-段', 箱2, '🔗 自分のボタン（リンクも 📱 アプリも、ここで足す）');
    var 種行 = 要('div', 'mn-行', 箱2);
    [['リンク', '🔗 リンク'], ['アプリ', '📱 アプリ']].forEach(function (x) {
      ボ(種行, x[1], function () { if (下書き.種 === x[0]) return; 下書き.種 = x[0]; 下書き.リンク = ''; 注意 = ''; }, '小').setAttribute('aria-pressed', 下書き.種 === x[0] ? 'true' : 'false');
    });
    if (アプリ) {
      要('div', 'mn-説', 箱2, 'よく使うアプリから選ぶ（スマホに入っているアプリが開くよ）');
      var 棚 = 要('div', 'mn-行', 箱2);
      よく使うアプリ.forEach(function (ap) { ボ(棚, ap.絵 + ' ' + ap.名前, function () { 下書き.名 = ap.名前; 下書き.絵 = ap.絵; 下書き.絵文字で = false; 下書き.リンク = ap.リンク; }, '小').setAttribute('aria-pressed', 下書き.リンク === ap.リンク ? 'true' : 'false'); });
      if (道具.小窓.アプリが選べる && 道具.小窓.アプリが選べる()) {
        ボ(箱2, 下書き.一覧 ? '▲ 入っているアプリの一覧をとじる' : '📲 入っているアプリから選ぶ', function () {
          if (下書き.一覧) { 下書き.一覧 = null; return; }
          var a = null; try { a = 道具.小窓.アプリの一覧(); } catch (e) { }
          if (!a || !a.length) { 注意 = 'アプリの一覧を読めなかったよ。名前かパッケージ名を入れてね'; return; }
          下書き.一覧 = a; 下書き.絞り = ''; 注意 = '';
        }, '', 'mn-広');
        if (下書き.一覧) {
          var 絞 = 要('input', 'mn-絞り', 箱2); 絞.type = 'search'; 絞.placeholder = '🔍 名前の一部で絞る（例: クラウド）'; 絞.value = 下書き.絞り; 絞.setAttribute('aria-label', 'アプリを名前で絞る');
          var 表 = 要('div', 'mn-アプリ表', 箱2);
          function 並べる() {
            表.textContent = ''; var q = 正す(絞.value), n = 0;
            下書き.一覧.forEach(function (ap) {
              if (q && 正す(ap.label).indexOf(q) < 0 && ap.pkg.toLowerCase().indexOf(q) < 0) return; n++;
              var b = 要('button', 'mn-アプリの行', 表); b.type = 'button';
              要('span', 'mn-アプリの名', b, ap.label); 要('span', 'mn-アプリのパ', b, ap.pkg);
              b.onclick = function () { var 名 = 文(名欄.value, 10) || ap.label.slice(0, 10); 下書き.一覧 = null; 保存する(名, パッケージをリンクに(ap.pkg), 絵を整える(絵欄.value), 'アプリ'); 注意 = '「' + 名 + '」を足したよ'; 描く(); };
            });
            if (!n) 要('div', 'mn-説', 表, '見つからないよ');
          }
          絞.oninput = function () { 下書き.絞り = 絞.value; 並べる(); };
          setTimeout(並べる, 0);
        }
      }
      要('div', 'mn-説', 箱2, 'ないアプリは、アプリの名前（一部でもいい・小窓の中だけ）・アプリのリンク（line://… など）・パッケージ名（jp.naver.line.android など。名前と絵は自動で入る）を入れてね');
    }
    var 名欄 = 部.欄(箱2, { 字: '名前', 値: 下書き.名, 印: '名前' }); 名欄.maxLength = 10; 名欄.classList.add('mn-自分の名');
    var 道欄 = 部.欄(箱2, { 字: アプリ ? 'アプリ' : 'リンク', 値: 下書き.リンク, 印: アプリ ? (道具.小窓.ある() ? 'アプリの名前・リンク・パッケージ名' : 'アプリのリンク か パッケージ名') : 'https://…' }); 道欄.classList.add('mn-自分のリンク'); 道欄.setAttribute('inputmode', 'url');
    var 絵行 = 要('div', 'mn-行', 箱2);
    var 絵欄 = 要('input', 'mn-絵欄 mn-自分の絵', 絵行); 絵欄.type = 'text'; 絵欄.maxLength = 8; 絵欄.placeholder = アプリ ? '📱' : '🔗'; 絵欄.value = 下書き.絵; 絵欄.setAttribute('aria-label', 'ボタンの絵（絵文字）');
    ['⭐', '💬', '📷', '🛒', '🎵', '🍺', '🎨', '📚'].forEach(function (e) { ボ(絵行, e, function () { 下書き.絵 = e; 下書き.絵文字で = アプリ; }, '小'); });
    // 版11: アプリは、アプリの絵が先。絵文字を選ぶか打った時だけ絵文字にする（このボタンで戻せる）
    var 絵で = アプリ ? 部.ボタン(絵行, { 字: '', 形: '小', 押す: function () { 下書き.絵文字で = false; 絵での印(); } }) : null; if (絵で) 絵で.classList.add('mn-アプリの絵で');
    function 絵での印() { if (!絵で) return; 絵で.textContent = 下書き.絵文字で ? '📱 アプリの絵にもどす' : '✓ アプリの絵で出す'; 絵で.setAttribute('aria-pressed', 下書き.絵文字で ? 'false' : 'true'); }
    絵での印();
    名欄.oninput = function () { 下書き.名 = 名欄.value; };
    道欄.oninput = function () { 下書き.リンク = 道欄.value; };
    絵欄.oninput = function () { 下書き.絵 = 絵欄.value; 下書き.絵文字で = アプリ && !!絵を整える(絵欄.value); 絵での印(); };
    if (注意) 要('div', 'mn-注意', 箱2, 注意);
    if (下書き.候補) { var 候棚 = 要('div', 'mn-行', 箱2); 下書き.候補.forEach(function (c) { ボ(候棚, c.label || c.pkg, function () { var 名 = 文(名欄.value, 10) || c.label.slice(0, 10) || c.pkg.split('.').pop().slice(0, 10); 下書き.候補 = null; 保存する(名, パッケージをリンクに(c.pkg), 絵を整える(絵欄.value), 'アプリ'); }, '小').setAttribute('data-pkg', c.pkg); }); }
    var 押す行 = 要('div', 'mn-行', 箱2);
    部.ボタン(押す行, { 字: 下書き.直す ? '✔ 直しを保存' : '＋ 足す', 形: '送る', 押す: function () {
      var 生 = String(道欄.value).trim(), 名 = 文(名欄.value, 10), リ = リンクを整える(生, 下書き.種), 絵 = 絵を整える(絵欄.value);
      下書き.名 = 名欄.value; 下書き.リンク = 道欄.value; 下書き.絵 = 絵欄.value;
      if (!リ && 名前で探せるか(生)) { 名前で足す(生, 名, 絵); 描く(); return; }
      if (!名 && リ && アプリ && パッケージ(リ)) 名 = アプリの名前(パッケージ(リ)).slice(0, 10); // 版9: パッケージ名だけでも、アプリの名前を入れる
      if (!名) 注意 = '名前を入れてね';
      else if (!リ) 注意 = アプリ ? 'アプリを選ぶか、アプリのリンク・パッケージ名を入れてね' : 'リンクは https:// か http:// のものだけだよ';
      else 保存する(名, リ, 絵, 下書き.種);
      描く();
    } }).classList.add('mn-足す');
    if (下書き.直す) ボ(押す行, 'やめる', function () { 下書きを空に(); 注意 = ''; }, '小');
    if (!自分々.length) 部.空(箱2, 'まだないよ。名前とリンク（またはアプリ）を入れて 足す を押してね');
    var 見える = 自分々.filter(function (b) { return !隠すか(b); }), 隠れ = 自分々.length - 見える.length;
    if (隠れ) 要('div', 'mn-説', 箱2, '📱 アプリを開くボタン ' + 隠れ + 'こは、スマホにだけ出るよ。直す・消すもスマホでね');
    見える.forEach(function (b, i) {
      var r = 要('div', 'mn-自分の品', 箱2); r.setAttribute('data-id', b.id);
      絵つきの名(r, ボタンの絵(b), b.絵 || (b.種 === 'アプリ' ? '📱' : '🔗'), b.名前).title = b.リンク;
      function 動かす(差) { 変える前(); var a = 自分々.slice(); 入れかえる(a, b, 見える[i + 差]); 自分々 = a; 書く(); }
      ボ(r, '↑', function () { 動かす(-1); }, '小').disabled = i === 0;
      ボ(r, '↓', function () { 動かす(1); }, '小').disabled = i === 見える.length - 1;
      ボ(r, '直す', function () { 下書き.直す = b.id; 下書き.名 = b.名前; 下書き.リンク = b.リンク; 下書き.種 = b.種; 下書き.絵 = b.絵 || ''; 下書き.絵文字で = !!b.絵文字で; 注意 = ''; }, '小');
      var 消 = ボ(r, 下書き.消す === b.id ? 'ほんとに消す' : '消す', function () {
        if (下書き.消す !== b.id) { 下書き.消す = b.id; return; }
        下書き.消す = null; if (下書き.直す === b.id) 下書きを空に();
        変える前(); var k = '自分/' + b.id; 決め.forEach(function (t) { if (t.印) t.印 = t.印.filter(function (x) { return x !== k; }); });
        自分々 = 自分々.filter(function (x) { return x.id !== b.id; }); 書く();
      }, '小'); 消.setAttribute('data-形', '危');
    });
    ボ(箱2, '← ボタンの一覧へもどる', function () { 今.自分 = false; 下書き.消す = null; 注意 = ''; }, '', 'mn-広');
  }
  // 土台に「描く」口を預ける。土台はメニューを開いた時と、開いている間に品が増えた時に呼ぶ
  道具.画面.メニューを預ける({
    描く: function (b, 品々, 開けた) {
      箱 = b; 土台の品 = 品々.slice();
      if (開けた) { 開いた時 = Date.now(); 今.タブ = 'よく使う'; 今.えらぶ = false; 今.並べる = false; 今.自分 = false; 今.前の = false; 注意 = ''; 編集の印 = false; 絵を聞いた = {}; 下書きを空に(); 下書き.消す = null; し.そろえ直す(); }
      描く();
    }
  });
});
