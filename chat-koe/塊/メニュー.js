// メニュー 版20（12-27 けんじ「ボタンが増えてきたから…いくつかの機能をまとめられる機能欲しいかも」「メニューの中の編集からいけたらいい」「最初に開くのがどれかも指定できる感じがいいね」）: 📑 1つのボタンに重ねる。
//   新しい仕組みではなく、🗂 グループの「押した時」のもう1つの形（組 の 重: true・初: 最初に開く物の鍵・絵: ボタンの絵）。前に作ったグループは 重 が無いので 今までどおり。グループの画面で いつでも行き来できる
//   押すと 初 の窓が開いて、残りは 窓の上の札（土台 の 重ね が描く。元はここの 重ねたち 1つ）。アプリ・リンクは 札の右はしに ↗。窓で開く物が1つも無ければ、グループと同じに 中のボタンが並ぶ（札を出す窓が無いため）
//   重ねた物が1つになったら 元のボタンにもどる
// メニュー 版19（12-27）: 下の帯に 🔊（宿の音。すぐ黙らせる・今日は鳴らす。中身は 塊/音の元栓.js）
// メニュー 版18（12-25 夜 けんじ「編集自体はマスコットメニューの編集の中にあればいいかな」）: 「左の板」の札は、マスコットメニューの ✏ を押している間だけ 4つ目に出る。編集中に札を替えても 編集のまま。左の板の下のボタンは「メニュー」（このメニューを開くだけ）
// メニュー 版17（12-23 けんじ「グルーピングお願いしちゃおうかな」の続き）: 左の板でも 🗂 グループ。左だけのグループを作る・マスコットメニューのグループをそのまま置く（どちらで直しても同じ）
// メニュー 版16（12-23 けんじ「このチャットの木の板に縦に並ぶメニュー、自分で編集できるようにしたいな。マスコットメニューみたいにさ」）: 4つ目の札「左の板」（種 '左'）。
//   えらぶ・並び順・前のメニュー・そろえる は ⭐ や 📱 の札と同じ物を使う。ふだんの札には出さず、✏ の間だけ出す。決めは門の別の鍵 'メニュー/左の板'（古い版の宿が ひとつ を書いても消えない）
// メニュー 版15（12-23 けんじ「グルーピングお願いしちゃおうかな」「4つのアイコンが並ぶとかじゃなくて、他のやつと同じ見た目がいい。ちょっとずれて被るぐらい」「グループ名は編集できる感じ」）: 🗂 グループ。
//   ✏ → 🗂 グループに分ける で、ボタンを選んで1つにまとめる。名前・中の順・外へ出す・とく も同じ所。押すとその場で開く。持ち上げて重ねる作り方は、まちがえて動きそうなので作っていない
//   ・勝手には分けない　・グループの中にグループは作らない　・グループは札ごと　・ボタンは 印 に残したままなので、何があっても消えない（わけは 組を洗う の所）
// メニュー 版14（12-23 けんじ「通知のボタンから設定できるように」）: 🔔 の盤を アプリの知らせ の塊に任せた（前の小窓向けの案内の文を外した）
// メニュー 版12（12-23 けんじ「字が薄透明でめっちゃ見づらい」）: 📲 入っているアプリから選ぶ の一覧は 部品 の アプリ選び（白い紙に濃い茶の字・アプリの絵つき）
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
土台.塊を登録({ 名前: 'メニュー', 版: 'v20', 道具: ['画面', '部品', 'しまう', '知らせ', '小窓', 'アプリの知らせ', '音の札'], 席: 'なし', 聞く: [], 出す: [] }, function (道具) {
  var 部 = 道具.部品, 要 = 部.要, し = 道具.しまう;
  var 既定 = [{ 種: 'よく使う', 名前: 'よく使う', 絵: '⭐' }, { 種: 'アプリ', 名前: 'アプリ', 絵: '📱' }, { 種: '設定', 名前: '設定', 絵: '⚙' }, { 種: '左', 名前: '左の板', 絵: '🪵' }], 初めの左 = [];
  function 板のほか(札) { return 札.filter(function (t) { return t.種 !== '左'; }); }
  var 最大 = 12, 自分の最大 = 30, 組の最大 = 40;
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
  // グループ（版15）: { id, 札（どの札の）, 名前, 中:[品の鍵], 重・初・絵（版20。ある時だけ） }。中のボタンは 札の 印 にそのまま残っていて、ここは「まとめて見せる」だけの重ね書き。
  //   だから、グループの分が消えても・古い版の宿が編集しても、ボタンは1つも消えない（古い版ではばらばらに並ぶだけ）。並び順も 印 の順が ただ1つの元
  function 組を洗う(a) {
    var id々 = {}, 使った = {};
    return (Array.isArray(a) ? a : []).map(function (g) {
      if (!g || !g.id || !Array.isArray(g.中)) return null; var id = String(g.id).slice(0, 20), 札 = 文(g.札, 20) || 'よく使う'; if (id々[id]) return null; id々[id] = 1;
      var 中 = g.中.map(function (k) { k = String(k); return 引っ越した[k] || k; }).filter(function (k) { var m = 札 + '|' + k; if (使った[m] || /^グループ\//.test(k)) return false; return (使った[m] = true); });
      if (!中.length) return null; var o = { id: id, 札: 札, 名前: 文(g.名前, 10) || 'グループ', 中: 中.slice(0, 80) }, 絵 = 絵を整える(g.絵);
      if (g.重 === true) o.重 = true; if (g.初 && 中.indexOf(引っ越した[g.初] || g.初) >= 0) o.初 = 引っ越した[g.初] || g.初; if (絵) o.絵 = 絵; return o;
    }).filter(Boolean).slice(0, 組の最大);
  }
  function 束を洗う(x) { return { 版: 1, 札: 札を洗う(x && x.札), 自分: 自分を洗う(x && x.自分), 見た: x && Array.isArray(x.見た) ? x.見た.map(String).slice(-500) : null, 組: 組を洗う(x && x.組) }; }
  function 同じか(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
  function 同じ束(a, b) { return 同じか([a.札, a.自分, a.組], [b.札, b.自分, b.組]); }
  function 手を入れた束か(x) { return x.自分.length > 0 || (x.組 || []).length > 0 || x.札.some(function (t, i) { return !!t.印 || t.名前 !== 既定[i].名前 || t.絵 !== 既定[i].絵; }); }
  var 小窓か = false; try { 小窓か = !!道具.小窓.ある(); } catch (e) { }
  var スマホか = 小窓か || /Android/i.test(navigator.userAgent || ''), どこ = 小窓か ? 'スマホ' : スマホか ? 'スマホのブラウザ' : 'パソコン';
  var まとめる間 = 15000, 決め, 自分々, 見た, 組々 = [], 自分で変えた = false, 編集の印 = false;
  function 束() { return { 版: 1, 札: 決め, 自分: 自分々, 見た: 見た, 編集: どこ, 組: 組々 }; }
  function 写しの束() { return JSON.parse(JSON.stringify(束())); }
  function 使う(x) { x = 束を洗う(x); 決め = x.札; 自分々 = x.自分; 見た = x.見た; 組々 = x.組; }
  // 門に置く形は2つ: ひとつ（前からの束。形は前のまま）と グループ（別の鍵。古い版の宿が ひとつ を書いても、グループは消えない）
  function 門の束() { var x = 写しの束(); delete x.組; x.札 = 板のほか(x.札); return x; }
  function 門の左() { return { 版: 1, 印: 決め[番('左')].印 }; }
  function 門の組() { return { 版: 1, 組: 組を洗う(組々) }; }
  function ひとつ() {
    var x = し.そろえて読む('ひとつ'), g = し.そろえて読む('グループ'), 左 = し.そろえて読む('左の板'); if (!x || !Array.isArray(x.札)) return null;
    return { 札: 板のほか(x.札).concat([{ 種: '左', 印: 左 && 左.印 || null }]), 自分: x.自分, 見た: x.見た, 組: g && g.組 || [] };
  }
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
  if (!ひとつ() && 小窓か && (Array.isArray(前の見た) || 手を入れた束か(束()))) { if (組々.length) し.そろえて読む('グループ', 門の組()); し.そろえて読む('ひとつ', 門の束()); }
  // 編集してよいか: 宿に置いてある / 小窓で、門に無いと分かった / 門のない所（見本）。それまでは 'まだ'
  function 置き方() {
    if (ひとつ()) return '宿'; var y = し.そろえの様子();
    if (y === 'まだ') return 'まだ';
    return y === '読めた' && 小窓か ? '宿' : 'この端末';
  }
  // 変わった方の鍵だけ書く（グループの名前を変えただけで、ほかの端末の並びの編集を上書きしない）
  function 書く() {
    自分で変えた = true;
    if (置き方() === '宿') 門へ置く(); else し.書く('手元', 写しの束());
    左を塗る();
  }
  function 門へ置く() {
    var 前 = し.そろえて読む('ひとつ'), 前組 = し.そろえて読む('グループ'), x = 門の束(), g = 門の組(), 洗 = 前 && Array.isArray(前.札) ? 束を洗う(前) : null;
    if (!洗 || !同じか([板のほか(洗.札), 洗.自分, 洗.見た], [x.札, x.自分, x.見た])) し.そろえて書く('ひとつ', x, まとめる間);
    if (!同じか(組を洗う(前組 && 前組.組), g.組)) し.そろえて書く('グループ', g, まとめる間);
    var 前左 = し.そろえて読む('左の板'), 左 = 門の左(); if (!同じか(前左 && 前左.印 || null, 左.印)) し.そろえて書く('左の板', 左, まとめる間);
  }
  // ほかの入口の編集が届いた
  function 届いた() {
    var x = ひとつ(); if (!x) return; var 新 = 束を洗う(x);
    if (同じ束(新, 束())) { 見た = 新.見た; return; }
    控える(自分で変えた ? 'この端末で変えた分' : '編集が届く前', 自分で変えた); 自分で変えた = false; 編集の印 = false;
    使う(x); 描き直す(); 左を塗る();
  }
  し.そろったら(function (鍵々) { if (鍵々.indexOf('ひとつ') >= 0 || 鍵々.indexOf('グループ') >= 0 || 鍵々.indexOf('左の板') >= 0) 届いた(); });
  し.そろえが読めたら(function () { if (!ひとつ() && 小窓か && し.読む('手元', null)) 門へ置く(); 描き直す(); 左を塗る(); });
  function 左を塗る() { if (道具.画面.左の板を塗る) 道具.画面.左の板を塗る(); }
  // 字を打っている間は描き直さない（打ち終えたら描く）
  function 描き直す() {
    if (!箱) return; var e = document.activeElement;
    if (e && 箱.contains(e) && /^(INPUT|TEXTAREA)$/.test(e.tagName)) { e.addEventListener('blur', function () { setTimeout(描く, 0); }, { once: true }); return; }
    try { 描く(); } catch (x) { }
  }
  function 番(種) { for (var i = 0; i < 決め.length; i++) if (決め[i].種 === 種) return i; return 0; }
  // 変える前に1回: 前の形を控え、見せるだけだった新しい品を束に入れる
  function 控えて始める() { if (!編集の印) { 控える('編集の前'); 編集の印 = true; } }
  function 変える前() {
    控えて始める();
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
  var 箱 = null, 土台の品 = [], 全部 = [], 鍵の品 = {}, よその組 = [];
  var 今 = { タブ: 'よく使う', えらぶ: false, 並べる: false, 自分: false, 知らせ: false, 前の: false, 分ける: false, 選: [], 直す組: null, 組: null, 開く: {} }, 注意 = '', 開いた時 = 0;
  var 下書き = { 種: 'リンク', 名: '', リンク: '', 絵: '', 絵文字で: false, 直す: null, 消す: null, 候補: null, 探し中: false, 一覧: null, 絞り: '' };
  function 下書きを空に() { 下書き.名 = ''; 下書き.リンク = ''; 下書き.絵 = ''; 下書き.絵文字で = false; 下書き.直す = null; 下書き.候補 = null; 下書き.一覧 = null; 下書き.絞り = ''; }
  function 自分の品(b) { return { 鍵: '自分/' + b.id, 名前: b.名前, 絵: b.絵 || (b.種 === 'アプリ' ? '📱' : '🔗'), 画像: ボタンの絵(b), 分類: '自分', 隠す: 隠すか(b), 押す: function () { if (Date.now() - 開いた時 < 450) return; 道具.画面.メニューを開く(false); 自分のを開く(b); } }; }
  function 品をそろえる() {
    全部 = 土台の品.concat(自分々.map(自分の品)); 鍵の品 = {};
    全部.forEach(function (p) { 鍵の品[p.鍵] = p; });
    // マスコットメニューのグループは、左の板にも 1つの品として置ける（左の 印 に グループ/id と書く。中身は写さないので、どちらで直しても同じグループ）
    よその組 = []; 板のほか(既定).forEach(function (d) { if (組々.some(function (g) { return g.札 === d.種; })) 単位(d.種).forEach(function (u) {
      if (!u.組) return; var 中 = u.中.map(function (k) { return 鍵の品[k]; }).filter(function (p) { return p && !p.隠す; }), p = 組の品(u.組, 中); p.隠す = !中.length; 鍵の品[p.鍵] = p; よその組.push(p);
    }); });
  }
  function 自動の品(種) {
    if (種 === 'アプリ') return 全部.filter(function (p) { return p.分類 === '自分'; });
    if (種 === '左') return 初めの左.map(function (k) { return 鍵の品[k]; }).filter(Boolean);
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
  // ---- グループ（版15）: 札の並び（印）を 単位（1つのボタン か 1つのグループ）の列にして見る。グループは、中のボタンの中でいちばん前にある物の所に出る
  function 組は(id) { return 組々.filter(function (g) { return g.id === id; })[0] || null; }
  function 組の中(種, k) { return 組々.filter(function (g) { return g.札 === 種 && g.中.indexOf(k) >= 0; })[0] || null; }
  function 単位(種) {
    var t = 決め[番(種)], 鍵々 = t.印 ? t.印.concat(新しい品(種).map(function (p) { return p.鍵; })) : 自動の品(種).map(function (p) { return p.鍵; }), 出た = {}, 列 = [];
    鍵々.forEach(function (k) {
      var g = 組の中(種, k); if (!g) { 列.push({ 鍵: k, 組: null, 中: [k] }); return; }
      if (出た[g.id]) 出た[g.id].中.push(k); else 列.push(出た[g.id] = { 鍵: 'グループ/' + g.id, 組: g, 中: [k] });
    });
    return 列;
  }
  function 並べた鍵(列) { return 列.reduce(function (a, u) { return a.concat(u.中); }, []); }
  // グループを1つの品の形に（ほかのボタンと同じ所に並べる・チャットの左の板からも借りる）
  function 組の品(g, 中) {
    var 初 = g.重 ? 初めの物(g, 中) : null, 印 = g.絵 ? [{ 絵: g.絵 }] : 初 ? [初].concat(中.filter(function (p) { return p !== 初; })) : null; // 絵を決めた時は その絵の後ろに 空の札が1枚（重なっている印は残す）
    return { 鍵: 'グループ/' + g.id, 名前: g.名前, 絵: '🗂', 画像: '', 分類: 'グループ', 組: g.id, 中: 中, 重: !!初, 印絵: 印, 押す: function () { if (初) { 道具.画面.重ねを開く(g.id); return; } 今.組 = g.id; 描く(); } };
  }
  // 重ねたボタン（版20）: 最初に開く物。決めた物がこの端末に無い・窓で開かない時は、窓で開くいちばん前の物
  function 窓の物(中) { return 中.filter(function (p) { return !!p.頁; }); }
  function 初めの物(g, 中) { var 窓 = 窓の物(中); return 窓.filter(function (p) { return p.鍵 === g.初; })[0] || 窓[0] || null; }
  // 土台が 窓の上の札に出す。窓で開く物が先、よそで開く物（アプリ・リンク）は後ろ
  function 重ねたち(品々) {
    土台の品 = 品々.slice(); 品をそろえる(); var 出 = [];
    決め.forEach(function (d) { 見せる品(d.種).forEach(function (p) { if (!p.重 || p.中.length < 2 || 出.some(function (x) { return x.id === p.組; })) return; var 窓 = 窓の物(p.中); 出.push({ id: p.組, 名: p.名前, 初: 初めの物(組は(p.組), p.中).鍵, 品々: 窓.concat(p.中.filter(function (x) { return !x.頁; })).map(function (x) { return { 鍵: x.鍵, 名前: x.名前, 絵: x.絵, 画像: x.画像 || '', 頁: x.頁 || '', 所: x.所, 押す: x.押す }; }) }); }); });
    return 出;
  }
  // ふだんの並び: 重ねた物のうち この端末で見える物が1つだけなら、そのボタンそのもの
  function 出す品(種) { return 見せる品(種).map(function (p) { return p.組 && 組は(p.組).重 && p.中.length === 1 ? p.中[0] : p; }); }
  // この札に見せる物（この端末で開けないボタンは外す。中が1つも見えないグループは出さないだけで、消さない）
  function 見せる品(種) {
    return 単位(種).map(function (u) {
      var 中 = u.中.map(function (k) { return 鍵の品[k]; }).filter(function (p) { return p && !p.隠す; });
      return !中.length ? null : u.組 ? 組の品(u.組, 中) : 中[0];
    }).filter(Boolean);
  }
  function 単位を入れかえる(種, x, y) {
    var 列 = 単位(種), i = -1, j = -1; 列.forEach(function (u, n) { if (u.鍵 === x) i = n; if (u.鍵 === y) j = n; }); if (i < 0 || j < 0) return;
    var u = 列[i]; 列[i] = 列[j]; 列[j] = u; 決め[番(種)].印 = 並べた鍵(列);
  }
  // 選んだボタンを、いちばん前にあった物の所でグループにする
  function 組を作る(種, 鍵々, 重) {
    if (組々.length >= 組の最大) { 注意 = 'グループは' + 組の最大 + 'こまでだよ'; return; }
    変える前(); 印にする(種); 鍵々 = 単位(種).filter(function (u) { return !u.組 && 鍵々.indexOf(u.鍵) >= 0; }).map(function (u) { return u.鍵; }); if (!鍵々.length) return;
    var 名々 = 組々.map(function (g) { return g.名前; }), 名 = 'グループ', n = 1; while (名々.indexOf(名) >= 0) 名 = 'グループ' + (++n);
    var g = { id: 'g' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36), 札: 種, 名前: 名, 中: 鍵々 }; if (重) { g.重 = true; g.名前 = 文((鍵の品[(初めの物(g, 鍵々.map(function (k) { return 鍵の品[k]; })) || {}).鍵] || {}).名前, 10) || 名; }
    組々 = 組々.concat([g]); 決め[番(種)].印 = 並べた鍵(単位(種)); 書く(); 今.選 = []; 今.直す組 = g.id;
  }
  function 組に入れる(g, k) {
    変える前(); 印にする(g.札); var 列 = 単位(g.札).filter(function (u) { return u.鍵 !== k; }); // グループの場所は動かさず、中のいちばん後ろへ
    列.forEach(function (u) { if (u.組 === g) u.中.push(k); }); 決め[番(g.札)].印 = 並べた鍵(列); g.中 = g.中.concat([k]); 書く();
  }
  // 外へ出したボタンは、グループのすぐ後ろへ。中が空になったグループだけ無くなる
  function 組から出す(g, k) {
    変える前(); 印にする(g.札); var 列 = 単位(g.札), 新 = [];
    列.forEach(function (u) { if (u.組 !== g) { 新.push(u); return; } u.中 = u.中.filter(function (x) { return x !== k; }); if (u.中.length) 新.push(u); 新.push({ 鍵: k, 組: null, 中: [k] }); });
    決め[番(g.札)].印 = 並べた鍵(新); var 残 = g.中.filter(function (x) { return x !== k; }); if (g.重 && 残.length === 1) { 左にも残す(g); 組々 = 組々.filter(function (x) { return x !== g; }); 注意 = '1つだけになったから、「' + g.名前 + '」は元のボタンにもどしたよ'; } else 組から抜く(k, g.札); 書く();
  }
  // なくなるグループを左の板にも置いていたら、そこには中のボタンを残す
  function 左にも残す(g) {
    var t = 決め[番('左')], i = t.印 ? t.印.indexOf('グループ/' + g.id) : -1; if (i < 0) return;
    var 中 = (単位(g.札).filter(function (u) { return u.組 === g; })[0] || { 中: [] }).中.filter(function (k) { return t.印.indexOf(k) < 0; }); t.印 = t.印.slice(0, i).concat(中, t.印.slice(i + 1));
  }
  function 組から抜く(k, 種) { 組々.forEach(function (g) { if (!種 || g.札 === 種) g.中 = g.中.filter(function (x) { return x !== k; }); }); 組々 = 組々.filter(function (g) { if (!g.中.length) 決め.forEach(function (t) { if (t.印) t.印 = t.印.filter(function (x) { return x !== 'グループ/' + g.id; }); }); return g.中.length; }); }
  function 組を変える(id, 何) { 変える前(); var g = 組は(id); if (!g) return; Object.keys(何).forEach(function (k) { g[k] = 何[k]; }); 組々 = 組を洗う(組々); 書く(); } // 洗う = 書く順をいつも同じに（ほかの端末から届いた時の くらべ用）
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
  function 分けるを閉じる() { 今.分ける = false; 今.選 = []; 今.直す組 = null; }
  function ボ(親, 字, 押す, 形, 印) { var b = 部.ボタン(親, { 字: 字, 形: 形, 押す: function () { 押す(); 描く(); } }); if (印) b.classList.add(印); return b; }
  var 前の形 = '';
  function 描く() {
    if (!箱) return;
    絵をそろえる(); 品をそろえる();
    // 12-19 ケンジ「編集で1つ選ぶ毎に一番上にスクロールしちゃう」: 同じ札・同じ形で描き直すときは、盤（と箱）の巻きを残す
    var 形の鍵 = 今.タブ + '/' + (今.自分 ? '自分' : 今.えらぶ ? (今.分ける ? 'グループ' + (今.直す組 || '') : 'えらぶ') : 今.知らせ ? '知らせ' : '並び'), 前の盤 = 箱.querySelector('.mn-盤');
    var 上たち = [箱, 箱.parentNode, 箱.parentNode && 箱.parentNode.parentNode].filter(function (e) { return e && e.nodeType === 1; });
    var 巻き = 形の鍵 === 前の形 && 前の盤 ? { 盤: 前の盤.scrollTop, 上: 上たち.map(function (e) { return e.scrollTop; }) } : null; 前の形 = 形の鍵;
    箱.innerHTML = '';
    var 頭 = 要('div', 'mn-頭', 箱);
    var 左か = 今.タブ === '左', 編集中 = 今.えらぶ || 今.自分, 札 = 部.札たち(頭, (編集中 ? 決め : 板のほか(決め)).map(function (t) { return { 名: t.名前, 絵: t.絵 }; }));
    Array.prototype.forEach.call(札.帯.children, function (b, i) {
      var 種 = 決め[i].種; b.setAttribute('data-タブ', 種);
      if (種 === 今.タブ) b.setAttribute('aria-current', 'page');
      b.onclick = function () { 今.タブ = 種; 今.えらぶ = 編集中; 今.並べる = false; 今.自分 = false; 今.知らせ = false; 分けるを閉じる(); 今.組 = null; 注意 = ''; 描く(); };
    });
    var 筆 = ボ(頭, 今.えらぶ || 今.自分 ? '✔' : '✏', function () { 今.えらぶ = !(今.えらぶ || 今.自分); 今.自分 = false; 今.並べる = false; 今.前の = false; 分けるを閉じる(); 今.組 = null; 注意 = ''; if (!今.えらぶ) { 編集の印 = false; し.そろえ直す(true); if (左か) 今.タブ = 'よく使う'; } }, '', 'mn-えらぶ');
    筆.setAttribute('aria-pressed', 今.えらぶ || 今.自分 ? 'true' : 'false'); 筆.setAttribute('aria-label', 今.えらぶ || 今.自分 ? 'できた' : 'えらぶ（名前・絵・中身・並び順を変える）');
    var 盤 = 要('div', 'mn-盤', 箱);
    if ((今.自分 || 今.えらぶ) && 置き方() === 'まだ') { 盤.setAttribute('data-待ち', '1'); 部.空(盤, '宿に置いてあるメニューを、まだ読めていないよ。つながったら編集できるようになるから、少し待ってね（今編集すると、前のメニューを消してしまうかもしれないの）'); }
    else if (今.自分) { 盤.setAttribute('data-えらぶ', '1'); 自分を描く(盤); }
    else if (今.えらぶ && 今.前の) { 盤.setAttribute('data-えらぶ', '1'); 前のを描く(盤); }
    else if (今.えらぶ && 今.分ける) { 盤.setAttribute('data-えらぶ', '1'); 分けるを描く(盤); }
    else if (今.えらぶ) { 盤.setAttribute('data-えらぶ', '1'); えらぶを描く(盤); }
    else if (今.音) { 盤.setAttribute('data-音', '1'); 道具.音の札.描く(要('div', 'ot-札の中', 盤)); }
    else if (今.知らせ) { 盤.setAttribute('data-知らせ', '1'); 知らせを描く(盤); }
    else 並びを描く(盤);
    if (巻き) { 盤.scrollTop = 巻き.盤; 上たち.forEach(function (e, i) { e.scrollTop = 巻き.上[i]; }); }
    var 下 = 要('div', 'mn-下', 箱), よそ = し.読む('装い', 'ふだん') === 'よそ行き', 鈴 = 道具.アプリの知らせ.鳴るか();
    部.ボタン(下, { 絵: '🏠', 題: 'ホーム', 押す: function () { if (window.__ykHome && window.__ykHome()) return; 道具.画面.ホームへ(); } }); // 小窓の中では、まるごとの宿を開く
    部.ボタン(下, { 絵: よそ ? '🎩' : '🌸', 字: よそ ? 'よそ行き' : 'ふだん', 押す: function () { し.書く('装い', よそ ? 'ふだん' : 'よそ行き'); 道具.知らせ.出す(よそ ? 'ふだんに戻したよ' : 'よそ行きにしたよ'); 描く(); } }).setAttribute('data-装い', よそ ? 'よそ行き' : 'ふだん');
    // 🔔 は押すと、盤に 選んだアプリの通知が並ぶ（アプリの知らせ の塊）。もう一度押すと元の並びへ。🔕 は声を切ってある印
    部.ボタン(下, { 絵: 鈴 ? '🔔' : '🔕', 題: 'お知らせ', 押す: function () { 今.知らせ = !今.知らせ; 今.音 = false; if (今.知らせ) 道具.アプリの知らせ.はじめから(); 今.えらぶ = false; 今.自分 = false; 分けるを閉じる(); 今.組 = null; 描く(); } }).setAttribute('aria-pressed', 今.知らせ ? 'true' : 'false');
    // 🔊 は押すと、盤に すぐ黙らせる・今日は鳴らす（音の元栓 の塊）。🔇 は いま黙っている印
    部.ボタン(下, { 絵: 道具.音の札.印(), 題: '宿の音', 押す: function () { 今.音 = !今.音; 今.知らせ = false; 今.えらぶ = false; 今.自分 = false; 分けるを閉じる(); 今.組 = null; 描く(); } }).setAttribute('aria-pressed', 今.音 ? 'true' : 'false');
    部.ボタン(下, { 絵: '✕', 題: 'とじる', 押す: function () { 道具.画面.メニューを開く(false); } });
    開いた組を描く(盤);
  }
  // 開いているグループ: 押したタイルの所に、中のボタンの札を重ねる（形は 部品 の 組を開く。外を押すと閉じる）
  var 描いた組 = null;
  function 開いた組を描く(盤) {
    var 元 = 今.組 && !今.えらぶ && !今.自分 && !今.知らせ ? 盤.querySelector('[data-品="グループ/' + 今.組 + '"]') : null; if (!元) { 今.組 = null; 描いた組 = null; return; }
    var p = 見せる品(今.タブ).filter(function (x) { return x.組 === 今.組; })[0], 初 = 描いた組 !== 今.組; 描いた組 = 今.組;
    部.組を開く(箱, 元, { 名: p.名前, 品々: p.中, 初めて: 初, 閉じた: function () { 今.組 = null; 描いた組 = null; } });
  }
  function 絵つきの名(親, 画像, 絵, 名, 重ね) {
    var e = 要('span', 'mn-並び名', 親); if (重ね) { 部.重ね絵(e, 重ね); e.appendChild(document.createTextNode(' ' + 名)); } else if (画像) { var i = 要('img', 'mn-小さい絵', e); i.src = 画像; i.alt = ''; e.appendChild(document.createTextNode(' ' + 名)); } else e.textContent = 絵 + ' ' + 名;
    return e;
  }
  function タイル(親, p, 押す) { var b = 部.タイル(親, { 絵: String(p.絵).slice(0, 4), 画像: p.画像 || '', 重ね: p.組 ? p.印絵 || p.中 : null, 字: p.名前, 押す: 押す }); b.setAttribute('data-品', p.鍵); if (p.組) b.setAttribute('aria-label', (p.重 ? '' : 'グループ ') + p.名前 + '（' + p.中.length + 'こ）'); return b; }
  function 並びを描く(盤) {
    var 品 = 出す品(今.タブ), 開く = !!今.開く[今.タブ];
    if (!品.length) { 部.空(盤, 今.タブ === 'アプリ' ? (タブの全品('アプリ').length ? '📱 アプリを開くボタンは、スマホのメニューに出るよ' : '上の ✏ で、ここに出す物を選んでね（🔗 自分のボタン・📱 アプリ も ✏ から足せるよ）') : '上の ✏ で、ここに出す物を選んでね'); return; }
    var 並 = 部.タイルたち(盤);
    品.forEach(function (p, i) { if (i < 最大 || 開く) タイル(並, p, function () { p.押す(); }); });
    if (品.length > 最大) ボ(盤, 開く ? '▲ とじる' : '▼ ひらく（あと' + (品.length - 最大) + 'こ）', function () { 今.開く[今.タブ] = !開く; }, '小', 'mn-広');
  }
  function 知らせの時(ms) { var d = new Date(+ms || 0), n = new Date(); if (!(+ms)) return ''; var 時 = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); return d.toDateString() === n.toDateString() ? 時 : (d.getMonth() + 1) + '/' + d.getDate() + ' ' + 時; }
  // 🔔 の盤の中身は アプリの知らせ の塊が描く（選んだアプリの通知・アプリ選び・声の入り切り）
  function 知らせを描く(盤) { 道具.アプリの知らせ.描く(盤, function () { if (今.知らせ) 描く(); }, function () { 道具.画面.メニューを開く(false); }); }
  function えらぶを描く(盤) {
    var t = 決め[番(今.タブ)], d = 既定[番(今.タブ)], 左か = d.種 === '左';
    var 行 = 要('div', 'mn-編む', 盤); if (左か) 行.setAttribute('data-左', '1');
    var 絵欄 = 要('input', 'mn-絵欄', 行); 絵欄.type = 'text'; 絵欄.maxLength = 4; 絵欄.value = t.絵; 絵欄.setAttribute('aria-label', '札の絵');
    var 名欄 = 要('input', 'mn-名欄', 行); 名欄.type = 'text'; 名欄.maxLength = 8; 名欄.value = t.名前; 名欄.setAttribute('aria-label', '札の名前');
    絵欄.onchange = 名欄.onchange = function () { 変える前(); var t = 決め[番(d.種)]; t.絵 = 文(絵欄.value, 4) || d.絵; t.名前 = 文(名欄.value, 8) || d.名前; 書く(); 描く(); };
    ボ(行, '↺ もとに戻す', function () { 変える前(); var t = 決め[番(d.種)]; t.絵 = d.絵; t.名前 = d.名前; 組々.forEach(function (g) { if (g.札 === d.種) 左にも残す(g); }); t.印 = null; 組々 = 組々.filter(function (g) { return g.札 !== d.種; }); 書く(); }, '小', 'mn-戻す');
    if (置き方() === 'この端末' && し.そろえの様子() === '読めた') 要('div', 'mn-説', 盤, 'スマホの小窓で宿を1回開くと、スマホのメニューにそろうよ。それまでの編集は、この端末だけ（🕘 前のメニュー に残るよ）');
    var 隠れ = 自分々.filter(隠すか).length; if (隠れ) 要('div', 'mn-説', 盤, '📱 アプリを開くボタン ' + 隠れ + 'こは、スマホにだけ出るよ（ここで並べかえても消えないよ）');
    ボ(盤, '🔗 自分のボタン・📱 アプリを足す', function () { 今.自分 = true; 今.並べる = false; 注意 = ''; }, '大', 'mn-自分へ');
    if (注意) { 要('div', 'mn-注意', 盤, 注意); 注意 = ''; }
    var 並 = タブの品(今.タブ), 見 = 見せる品(今.タブ);
    if (並.length > 1) ボ(盤, '🗂 グループに分ける・📑 1つに重ねる', function () { 今.分ける = true; 今.選 = []; 今.直す組 = null; 今.並べる = false; }, '大', 'mn-分けるへ');
    if (見.length > 1) ボ(盤, 今.並べる ? '▲ 並び順をとじる' : '↕ 並び順をかえる（' + 見.length + 'こ）', function () { 今.並べる = !今.並べる; }, '大', 'mn-並びへ');
    if (今.並べる) 見.forEach(function (p, i) {
      var r = 要('div', 'mn-並び品', 盤); r.setAttribute('data-品', p.鍵);
      function 動かす(差) { 変える前(); 印にする(今.タブ); 単位を入れかえる(今.タブ, p.鍵, 見[i + 差].鍵); 書く(); }
      ボ(r, '▲', function () { 動かす(-1); }, '小').disabled = i === 0;
      絵つきの名(r, p.画像, String(p.絵).slice(0, 4), p.名前, p.組 ? p.印絵 || p.中 : null);
      ボ(r, '▼', function () { 動かす(1); }, '小').disabled = i === 見.length - 1;
    });
    // 全部のボタン。押すと、この札に出す・出さないが切りかわる（出すものは赤い枠）
    if (左か && よその組.some(function (p) { return !p.隠す; })) {
      要('div', 'mn-段', 盤, '🗂 マスコットメニューのグループ（押すと、同じグループを左の板にも出す・外す）'); var 組棚 = 部.タイルたち(盤);
      よその組.forEach(function (p) { if (!p.隠す) タイル(組棚, p, function () { 星を切りかえる(p); 描く(); }).setAttribute('data-星', 並.indexOf(p) >= 0 ? '1' : '0'); });
    }
    [['道具', '🔧 道具'], ['自分', '🔗 自分のボタン・📱 アプリ'], ['設定', '⚙ 設定']].forEach(function (段) {
      var 品 = 全部.filter(function (p) { return p.分類 === 段[0] && !p.隠す; }); if (!品.length) return;
      要('div', 'mn-段', 盤, 段[1] + (左か && 段[0] === '道具' ? '（押すと、左の板に出す・外す）' : ''));
      var 並び = 部.タイルたち(盤);
      品.forEach(function (p) { タイル(並び, p, function () { 星を切りかえる(p); 描く(); }).setAttribute('data-星', 並.indexOf(p) >= 0 ? '1' : '0'); });
    });
    ボ(盤, '🕘 前のメニュー', function () { 今.前の = true; }, '', 'mn-広');
  }
  // 🗂 グループに分ける（版15）。12-23 けんじ「編集画面でグルーピングできるのが楽かな」「グループ名は編集できる感じ」: ボタンを選んで「グループにする」。グループを押すと、名前・中身を直せる
  function 分けるを描く(盤) {
    var g = 今.直す組 && 組は(今.直す組); if (g && 単位(g.札).some(function (u) { return u.組 === g; })) { 組を直す画面(盤, g); return; }
    今.直す組 = null; var 見 = 見せる品(今.タブ), 単 = 見.filter(function (p) { return !p.組; }).map(function (p) { return p.鍵; });
    今.選 = 今.選.filter(function (k) { return 単.indexOf(k) >= 0; }); var n = 今.選.length;
    要('div', 'mn-段', 盤, '🗂 まとめたいボタンを押して選んでね' + (見.length > 単.length ? '（グループを押すと、名前と中身を直せるよ）' : ''));
    if (注意) { 要('div', 'mn-注意', 盤, 注意); 注意 = ''; }
    var 選び口 = 要('div', 'mn-まとめ口', 盤);
    ボ(選び口, n < 2 ? '🗂 グループにする（' + (n ? 'あと1つ選んでね' : '2つから') + '）' : '🗂 グループにする（' + n + 'こ）', function () { 組を作る(今.タブ, 今.選.slice()); }, '', 'mn-組にする').disabled = n < 2;
    var 窓あり = 今.選.some(function (k) { return 鍵の品[k] && 鍵の品[k].頁; });
    ボ(選び口, n < 2 ? '📑 1つのボタンに重ねる' : '📑 1つのボタンに重ねる（' + n + 'こ）', function () { 組を作る(今.タブ, 今.選.slice(), true); }, '', 'mn-重ねる').disabled = n < 2 || !窓あり;
    要('div', 'mn-説', 盤, n > 1 && !窓あり ? 'アプリやリンクだけの時は、🗂 グループにしてね（📑 は、宿の中で開く物が1つは要るよ）' : '🗂 は、押すと中のボタンが並ぶよ。📑 は、押すとすぐ開いて、残りは窓の上の札で切りかわるよ');
    var 並 = 部.タイルたち(盤);
    見.forEach(function (p) {
      var i = 今.選.indexOf(p.鍵), b = タイル(並, p, function () { if (p.組) 今.直す組 = p.組; else if (i >= 0) 今.選.splice(i, 1); else 今.選.push(p.鍵); 描く(); });
      if (!p.組) { b.setAttribute('data-星', i >= 0 ? '1' : '0'); b.setAttribute('aria-pressed', i >= 0 ? 'true' : 'false'); }
    });
    ボ(盤, '← 編集へもどる', function () { 分けるを閉じる(); 注意 = ''; }, '', 'mn-広');
  }
  function 組を直す画面(盤, g) {
    var 種 = g.札, 中 = (見せる品(種).filter(function (p) { return p.組 === g.id; })[0] || { 中: [] }).中, 隠れ = 単位(種).filter(function (u) { return u.組 === g; })[0].中.filter(function (k) { return 鍵の品[k] && 鍵の品[k].隠す; }).length;
    var 見本 = 組の品(g, 中), 窓 = 窓の物(中); 要('div', 'mn-段', 盤, g.重 ? '📑 重ねたボタンの絵と名前' : '🗂 グループの絵と名前');
    var 行 = 要('div', 'mn-組の名行', 盤), 印 = 部.重ね絵(行, 見本.印絵 || 中);
    var 絵欄 = 要('input', 'mn-絵欄 mn-組の絵', 行); 絵欄.type = 'text'; 絵欄.maxLength = 8; 絵欄.value = g.絵 || ''; 絵欄.placeholder = '絵'; 絵欄.setAttribute('aria-label', 'ボタンの絵（空なら 中の絵が重なる）');
    絵欄.onchange = function () { var 今の = 組は(g.id); if (!今の || 絵を整える(絵欄.value) === (今の.絵 || '')) return; 組を変える(g.id, { 絵: 絵欄.value }); 今の = 組は(g.id); 絵欄.value = 今の.絵 || ''; var 新 = 部.重ね絵(行, 組の品(今の, 中).印絵 || 中); 行.replaceChild(新, 印); 印 = 新; }; // 描き直さない（わけは 名前の欄と同じ）
    var 欄 = 要('input', 'mn-名欄 mn-組の名', 行); 欄.type = 'text'; 欄.maxLength = 10; 欄.value = g.名前; 欄.setAttribute('aria-label', 'グループの名前');
    // 打つそばから しまう。ここでは描き直さない（打ったあとに押したボタンが、描き直しで空ぶりしないように）
    欄.oninput = 欄.onchange = function () { var 今の = 組は(g.id), 名 = 文(欄.value, 10); if (今の && 名 && 名 !== 今の.名前) { 控えて始める(); 今の.名前 = 名; 書く(); } };
    if (注意) { 要('div', 'mn-注意', 盤, 注意); 注意 = ''; }
    if (種 !== 今.タブ) 要('div', 'mn-説', 盤, 'マスコットメニューと同じグループだよ。ここで直すと、両方が変わるよ');
    要('div', 'mn-段', 盤, '押した時');
    [[true, '📑 すぐ開いて、上の札で切りかえる'], [false, '🗂 中のボタンを並べる']].forEach(function (x) { var b = ボ(盤, x[1], function () { if (!!g.重 !== x[0]) 組を変える(g.id, { 重: x[0] }); }, '', 'mn-押した時'); b.setAttribute('aria-pressed', !!g.重 === x[0] ? 'true' : 'false'); if (x[0] && !窓.length) b.disabled = true; });
    if (!窓.length) 要('div', 'mn-説', 盤, '宿の中で開く物が入っていないから、押すと中のボタンが並ぶよ');
    if (g.重 && 窓.length) {
      要('div', 'mn-段', 盤, '⭐ 最初に開く物'); var 初 = 初めの物(g, 中), 初棚 = 部.タイルたち(盤);
      窓.forEach(function (p) { var b = タイル(初棚, p, function () { 組を変える(g.id, { 初: p.鍵 }); 描く(); }); b.setAttribute('data-星', p === 初 ? '1' : '0'); b.setAttribute('data-初', ''); b.setAttribute('aria-pressed', p === 初 ? 'true' : 'false'); });
      if (窓.length < 中.length) 要('div', 'mn-説', 盤, 'アプリやリンクは、窓の上の札のうしろに ↗ を付けて並ぶよ');
    }
    要('div', 'mn-段', 盤, g.重 ? '中のボタン（この順に、札が並ぶよ）' : '中のボタン');
    中.forEach(function (p, i) {
      var r = 要('div', 'mn-並び品', 盤); r.setAttribute('data-品', p.鍵);
      function 動かす(差) { 変える前(); var 列 = 単位(種); 列.forEach(function (u) { if (u.組 === g) 入れかえる(u.中, p.鍵, 中[i + 差].鍵); }); 決め[番(種)].印 = 並べた鍵(列); 書く(); }
      ボ(r, '▲', function () { 動かす(-1); }, '小').disabled = i === 0;
      絵つきの名(r, p.画像, String(p.絵).slice(0, 4), p.名前);
      ボ(r, '▼', function () { 動かす(1); }, '小').disabled = i === 中.length - 1;
      ボ(r, '外へ出す', function () { 組から出す(g, p.鍵); }, '小');
    });
    if (隠れ) 要('div', 'mn-説', 盤, '📱 スマホにだけ出るボタンも ' + 隠れ + 'こ入っているよ');
    var ほか = 見せる品(種).filter(function (p) { return !p.組; });
    if (ほか.length) { 要('div', 'mn-段', 盤, g.重 ? '＋ 押すと、ここに重なるよ' : '＋ 押すと、このグループに入るよ'); var 並 = 部.タイルたち(盤); ほか.forEach(function (p) { タイル(並, p, function () { 組に入れる(g, p.鍵); 描く(); }).setAttribute('data-足す', '1'); }); }
    ボ(盤, (g.重 ? 'ほどく' : 'グループをとく') + '（中のボタンは残るよ）', function () { 変える前(); 印にする(種); 決め[番(種)].印 = 並べた鍵(単位(種)); 左にも残す(g); 組々 = 組々.filter(function (x) { return x !== g; }); 書く(); 今.直す組 = null; 注意 = '「' + g.名前 + '」をといたよ。中のボタンは、そのまま並んでいるよ'; }, '', 'mn-広').setAttribute('data-とく', '');
    ボ(盤, '← グループの一覧へもどる', function () { 今.直す組 = null; }, '', 'mn-広');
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
      要('span', 'mn-並び名', r, 知らせの時(x.時) + ' ' + x.名 + '（' + c.札.map(function (t) { return t.名前; }).join('・') + '／自分のボタン ' + c.自分.length + 'こ' + (c.組.length ? '／グループ ' + c.組.length + 'こ' : '') + '）');
      ボ(r, '戻す', function () { 控える('戻す前', true); 使う(x.束); 書く(); 今.前の = false; 注意 = '戻したよ'; }, '小');
    });
    ボ(盤, '← 編集へもどる', function () { 今.前の = false; }, '', 'mn-広');
  }
  function 星を切りかえる(p) {
    変える前(); var t = 決め[番(今.タブ)], a = 印にする(今.タブ).slice(), i = a.indexOf(p.鍵);
    if (i >= 0) { a.splice(i, 1); 組から抜く(p.鍵, 今.タブ); }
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
          部.アプリ選び(箱2, { 一覧: 下書き.一覧, 絞り: 下書き.絞り, 絞った: function (q) { 下書き.絞り = q; }, 絵: function (p) { return 道具.小窓.アプリの絵 ? 道具.小窓.アプリの絵(p) : ''; },
            押す: function (ap) { var 名 = 文(名欄.value, 10) || ap.label.slice(0, 10); 下書き.一覧 = null; 保存する(名, パッケージをリンクに(ap.pkg), 絵を整える(絵欄.value), 'アプリ'); 注意 = '「' + 名 + '」を足したよ'; 描く(); } });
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
        組から抜く(k); 自分々 = 自分々.filter(function (x) { return x.id !== b.id; }); 書く();
      }, '小'); 消.setAttribute('data-形', '危');
    });
    ボ(箱2, '← ボタンの一覧へもどる', function () { 今.自分 = false; 下書き.消す = null; 注意 = ''; }, '', 'mn-広');
  }
  // 土台に「描く」口を預ける。土台はメニューを開いた時と、開いている間に品が増えた時に呼ぶ
  道具.画面.メニューを預ける({
    描く: function (b, 品々, 開けた) {
      箱 = b; 土台の品 = 品々.slice();
      if (開けた) { 開いた時 = Date.now(); 今.タブ = 'よく使う'; 今.えらぶ = false; 今.並べる = false; 今.自分 = false; 今.前の = false; 分けるを閉じる(); 今.組 = null; 注意 = ''; 編集の印 = false; 絵を聞いた = {}; 下書きを空に(); 下書き.消す = null; し.そろえ直す(); }
      描く();
    },
    // 左の板（版16）: 土台の左棒が借りる。品々(土台の品, 初めの鍵々) = 出す品を順に（この端末で開けないボタンは外す）
    //   グループ（組・中 のある品）は、土台が 部品 の 重ね絵 と 組を開く で出す。左の板だけのグループも、マスコットメニューのグループ（鍵 グループ/id）も同じ形で返る
    左の板: {
      品々: function (品々, 初め) { 土台の品 = 品々.slice(); 初めの左 = 初め.slice(); 絵をそろえる(); 品をそろえる(); return 出す品('左').map(function (p) { return { 鍵: p.鍵, 名前: p.名前, 絵: p.絵, 画像: p.画像 || '', 分類: p.分類, 組: p.組, 中: p.中, 重: p.重, 印絵: p.印絵, 押す: p.押す }; }); }
    },
    重ねたち: 重ねたち
  });
});
