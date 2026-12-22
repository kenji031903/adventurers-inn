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
// 決めたこと（札・中身・並び順・自分のボタン）は、この端末の しまう だけに置く（宿のサーバーへの写しは、あとで）。
土台.塊を登録({ 名前: 'メニュー', 版: 'v9', 道具: ['画面', '部品', 'しまう', '知らせ', '小窓'], 席: 'なし', 聞く: [], 出す: [] }, function (道具) {
  var 部 = 道具.部品, 要 = 部.要, し = 道具.しまう;
  var 既定 = [{ 種: 'よく使う', 名前: 'よく使う', 絵: '⭐' }, { 種: 'アプリ', 名前: 'アプリ', 絵: '📱' }, { 種: '設定', 名前: '設定', 絵: '⚙' }];
  var 最大 = 12, 自分の最大 = 30;
  // 品が別の塊へ引っ越したときの古い鍵 → 新しい鍵（札に選んでいた品が消えないように）
  var 引っ越した = { '宿の部屋/仕事道具': '仕事道具/仕事道具' };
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
  // ---- しまう: 札の決め・自分のボタン
  function 決めを読む() {
    var s = し.そろえて読む('タブ', し.読む('タブ', null)), m = {}; // 版8（12-22）: 札の決めは入口をまたいで同じ（門の共）
    if (Array.isArray(s)) s.forEach(function (x) { if (x && typeof x.種 === 'string') m[x.種] = x; });
    return 既定.map(function (d) { var x = m[d.種] || {}; return { 種: d.種, 名前: 文(x.名前, 8) || d.名前, 絵: 文(x.絵, 4) || d.絵, 印: Array.isArray(x.印) ? x.印.map(function (k) { k = String(k); return 引っ越した[k] || k; }) : null }; });
  }
  var 決め = 決めを読む();
  し.そろったら(function (鍵々) { if (鍵々.indexOf('タブ') >= 0) { 決め = 決めを読む(); try { 描く(); } catch (e) { } } }); // 版8: ほかの入口の決めが届いたら描き直す
  function 決めを書く() { し.そろえて書く('タブ', 決め); }
  function 番(種) { for (var i = 0; i < 決め.length; i++) if (決め[i].種 === 種) return i; return 0; }
  function 自分を洗う(a) {
    return (Array.isArray(a) ? a : []).filter(function (x) { return x && x.id && 文(x.名前, 10) && リンクを整える(x.リンク, x.種); }).slice(0, 自分の最大).map(function (x) {
      var o = { id: String(x.id).slice(0, 20), 名前: 文(x.名前, 10), リンク: String(x.リンク), 種: x.種 === 'アプリ' || アプリのリンクか(x.リンク) ? 'アプリ' : 'リンク' }; var e = 絵を整える(x.絵); if (e) o.絵 = e; return o;
    });
  }
  var 自分々 = 自分を洗う(し.読む('自分のボタン', []));
  // 版9: アプリの絵（小窓が渡す PNG）。パッケージ名ごと・この端末だけ（アプリはこのスマホにしか無いので）
  var 絵の控え = し.読む('アプリの絵', {}); if (!絵の控え || typeof 絵の控え !== 'object') 絵の控え = {};
  function パッケージ(リ) { var m = /;package=([A-Za-z][\w]*(?:\.[A-Za-z][\w]*)+);/.exec(String(リ || '')); return m ? m[1] : ''; }
  function 絵を覚える(pkg) {
    if (!pkg || 絵の控え[pkg]) return; var d = ''; try { d = 道具.小窓.アプリの絵 ? 道具.小窓.アプリの絵(pkg) : ''; } catch (e) { }
    if (!d) return; 絵の控え[pkg] = d; var ks = Object.keys(絵の控え); if (ks.length > 40) delete 絵の控え[ks[0]]; し.書く('アプリの絵', 絵の控え);
  }
  function アプリの名前(pkg) { var n = ''; try { n = 道具.小窓.アプリの名前 ? 道具.小窓.アプリの名前(pkg) : ''; } catch (e) { } return n || pkg.split('.').pop().replace(/^./, function (c) { return c.toUpperCase(); }); }
  function 自分を書く(a) { 自分々 = 自分を洗う(a); し.書く('自分のボタン', 自分々); }
  // ---- 品: 土台の品（ホーム・各塊）＋ 自分のボタン
  var 箱 = null, 土台の品 = [], 全部 = [], 鍵の品 = {};
  var 今 = { タブ: 'よく使う', えらぶ: false, 並べる: false, 自分: false, 知らせ: false, 開く: {} }, 注意 = '', 開いた時 = 0;
  var 下書き = { 種: 'リンク', 名: '', リンク: '', 絵: '', 直す: null, 消す: null, 候補: null, 探し中: false, 一覧: null, 絞り: '' };
  function 下書きを空に() { 下書き.名 = ''; 下書き.リンク = ''; 下書き.絵 = ''; 下書き.直す = null; 下書き.候補 = null; 下書き.一覧 = null; 下書き.絞り = ''; }
  function 自分の品(b) { return { 鍵: '自分/' + b.id, 名前: b.名前, 絵: b.絵 || (b.種 === 'アプリ' ? '📱' : '🔗'), 画像: b.種 === 'アプリ' && !b.絵 ? 絵の控え[パッケージ(b.リンク)] || '' : '', 分類: '自分', 押す: function () { if (Date.now() - 開いた時 < 450) return; 道具.画面.メニューを開く(false); 自分のを開く(b); } }; }
  function 品をそろえる() {
    全部 = 土台の品.concat(自分々.map(自分の品)); 鍵の品 = {};
    全部.forEach(function (p) { 鍵の品[p.鍵] = p; });
  }
  function 自動の品(種) {
    if (種 === 'アプリ') return 全部.filter(function (p) { return p.分類 === '自分'; });
    if (種 === '設定') return 全部.filter(function (p) { return p.分類 === '設定'; });
    return 全部.filter(function (p) { return p.分類 === '道具'; });
  }
  function タブの品(種) { var t = 決め[番(種)]; return t.印 ? t.印.map(function (k) { return 鍵の品[k]; }).filter(Boolean) : 自動の品(種); }
  function 印にする(種) { var t = 決め[番(種)]; if (!t.印) t.印 = タブの品(種).map(function (p) { return p.鍵; }); return t.印; }
  // 新しく来た塊の品は、よく使う（12こまで）か ⚙ 設定 の札にも入れる（v243 の 板の見た品 と同じ考え）
  function 新しい品を入れる() {
    var 鍵々 = 土台の品.map(function (p) { return p.鍵; }), 見た = し.読む('見た品', null);
    if (!Array.isArray(見た)) { し.書く('見た品', 鍵々); return; }
    var 新 = 鍵々.filter(function (k) { return 見た.indexOf(k) < 0; }); if (!新.length) return;
    新.forEach(function (k) {
      var p = 鍵の品[k], t = 決め[番(p.分類 === '設定' ? '設定' : 'よく使う')];
      if (t.印 && t.印.indexOf(k) < 0) t.印.push(k);
    });
    決めを書く(); し.書く('見た品', 見た.concat(新).slice(-300));
  }
  // ---- アプリ・リンクを開く（小窓なら橋、ブラウザなら新しいタブ／intent のリンク）
  function 飛ぶ(u) { try { window.location.href = u; return true; } catch (e) { return false; } }
  function 自分のを開く(b) {
    var u = b.リンク, ok = false;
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
    品をそろえる();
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
    var 筆 = ボ(頭, 今.えらぶ || 今.自分 ? '✔' : '✏', function () { 今.えらぶ = !(今.えらぶ || 今.自分); 今.自分 = false; 今.並べる = false; 注意 = ''; }, '', 'mn-えらぶ');
    筆.setAttribute('aria-pressed', 今.えらぶ || 今.自分 ? 'true' : 'false'); 筆.setAttribute('aria-label', 今.えらぶ || 今.自分 ? 'できた' : 'えらぶ（名前・絵・中身・並び順を変える）');
    var 盤 = 要('div', 'mn-盤', 箱);
    if (今.自分) { 盤.setAttribute('data-えらぶ', '1'); 自分を描く(盤); }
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
  function タイル(親, p, 押す) { var b = 部.タイル(親, { 絵: String(p.絵).slice(0, 4), 画像: p.画像 || '', 字: p.名前, 押す: 押す }); b.setAttribute('data-品', p.鍵); return b; }
  function 並びを描く(盤) {
    var 品 = タブの品(今.タブ), 開く = !!今.開く[今.タブ];
    if (!品.length) { 部.空(盤, 今.タブ === 'アプリ' ? '上の ✏ で、ここに出す物を選んでね（🔗 自分のボタン・📱 アプリ も ✏ から足せるよ）' : '上の ✏ で、ここに出す物を選んでね'); return; }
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
    絵欄.onchange = 名欄.onchange = function () { t.絵 = 文(絵欄.value, 4) || d.絵; t.名前 = 文(名欄.value, 8) || d.名前; 決めを書く(); 描く(); };
    ボ(行, '↺ もとに戻す', function () { t.絵 = d.絵; t.名前 = d.名前; t.印 = null; 決めを書く(); }, '小', 'mn-戻す');
    ボ(盤, '🔗 自分のボタン・📱 アプリを足す', function () { 今.自分 = true; 今.並べる = false; 注意 = ''; }, '大', 'mn-自分へ');
    if (注意) { 要('div', 'mn-注意', 盤, 注意); 注意 = ''; }
    var 並 = タブの品(今.タブ);
    if (並.length > 1) ボ(盤, 今.並べる ? '▲ 並び順をとじる' : '↕ 並び順をかえる（' + 並.length + 'こ）', function () { 今.並べる = !今.並べる; }, '大', 'mn-並びへ');
    if (今.並べる) 並.forEach(function (p, i) {
      var r = 要('div', 'mn-並び品', 盤); r.setAttribute('data-品', p.鍵);
      function 動かす(差) { var a = 並.map(function (q) { return q.鍵; }), j = i + 差, x = a[i]; a[i] = a[j]; a[j] = x; t.印 = a.concat((t.印 || []).filter(function (k) { return a.indexOf(k) < 0; })); 決めを書く(); }
      ボ(r, '▲', function () { 動かす(-1); }, '小').disabled = i === 0;
      要('span', 'mn-並び名', r, String(p.絵).slice(0, 4) + ' ' + p.名前);
      ボ(r, '▼', function () { 動かす(1); }, '小').disabled = i === 並.length - 1;
    });
    // 全部のボタン。押すと、この札に出す・出さないが切りかわる（出すものは赤い枠）
    [['道具', '🔧 道具'], ['自分', '🔗 自分のボタン・📱 アプリ'], ['設定', '⚙ 設定']].forEach(function (段) {
      var 品 = 全部.filter(function (p) { return p.分類 === 段[0]; }); if (!品.length) return;
      要('div', 'mn-段', 盤, 段[1]);
      var 並び = 部.タイルたち(盤);
      品.forEach(function (p) { タイル(並び, p, function () { 星を切りかえる(p); 描く(); }).setAttribute('data-星', 並.indexOf(p) >= 0 ? '1' : '0'); });
    });
  }
  function 星を切りかえる(p) {
    var t = 決め[番(今.タブ)], a = 印にする(今.タブ).slice(), i = a.indexOf(p.鍵);
    if (i >= 0) a.splice(i, 1);
    else a.push(p.鍵);
    t.印 = a; 決めを書く();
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
    決めを書く();
  }
  function 保存する(名, リ, 絵, 種) {
    if (種 === 'リンク' && アプリのリンクか(リ)) 種 = 'アプリ';
    function 入れる(o) { o.名前 = 名; o.リンク = リ; o.種 = 種; if (絵) o.絵 = 絵; else delete o.絵; return o; }
    var a = 自分々.map(function (x) { return Object.assign({}, x); }), 新 = null;
    if (下書き.直す) a.forEach(function (x) { if (x.id === 下書き.直す) 入れる(x); });
    else { if (a.length >= 自分の最大) { 注意 = '30こまでだよ'; return; } 新 = 入れる({ id: 'b' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36) }); a.push(新); }
    if (種 === 'アプリ') 絵を覚える(パッケージ(リ));
    自分を書く(a); 品をそろえる(); if (新) 新しく入れる('自分/' + 新.id);
    下書きを空に(); 注意 = '';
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
      よく使うアプリ.forEach(function (ap) { ボ(棚, ap.絵 + ' ' + ap.名前, function () { 下書き.名 = ap.名前; 下書き.絵 = ap.絵; 下書き.リンク = ap.リンク; }, '小').setAttribute('aria-pressed', 下書き.リンク === ap.リンク ? 'true' : 'false'); });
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
    ['⭐', '💬', '📷', '🛒', '🎵', '🍺', '🎨', '📚'].forEach(function (e) { ボ(絵行, e, function () { 下書き.絵 = e; }, '小'); });
    名欄.oninput = function () { 下書き.名 = 名欄.value; };
    道欄.oninput = function () { 下書き.リンク = 道欄.value; };
    絵欄.oninput = function () { 下書き.絵 = 絵欄.value; };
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
    自分々.forEach(function (b, i) {
      var r = 要('div', 'mn-自分の品', 箱2); r.setAttribute('data-id', b.id);
      要('span', 'mn-並び名', r, (b.絵 || (b.種 === 'アプリ' ? '📱' : '🔗')) + ' ' + b.名前).title = b.リンク;
      function 動かす(差) { var a = 自分々.slice(), j = i + 差, x = a[i]; a[i] = a[j]; a[j] = x; 自分を書く(a); }
      ボ(r, '↑', function () { 動かす(-1); }, '小').disabled = i === 0;
      ボ(r, '↓', function () { 動かす(1); }, '小').disabled = i === 自分々.length - 1;
      ボ(r, '直す', function () { 下書き.直す = b.id; 下書き.名 = b.名前; 下書き.リンク = b.リンク; 下書き.種 = b.種; 下書き.絵 = b.絵 || ''; 注意 = ''; }, '小');
      var 消 = ボ(r, 下書き.消す === b.id ? 'ほんとに消す' : '消す', function () {
        if (下書き.消す !== b.id) { 下書き.消す = b.id; return; }
        下書き.消す = null; if (下書き.直す === b.id) 下書きを空に();
        var k = '自分/' + b.id; 決め.forEach(function (t) { if (t.印) t.印 = t.印.filter(function (x) { return x !== k; }); }); 決めを書く();
        自分を書く(自分々.filter(function (x) { return x.id !== b.id; }));
      }, '小'); 消.setAttribute('data-形', '危');
    });
    ボ(箱2, '← ボタンの一覧へもどる', function () { 今.自分 = false; 下書き.消す = null; 注意 = ''; }, '', 'mn-広');
  }
  // 土台に「描く」口を預ける。土台はメニューを開いた時と、開いている間に品が増えた時に呼ぶ
  道具.画面.メニューを預ける({
    描く: function (b, 品々, 開けた) {
      箱 = b; 土台の品 = 品々.slice();
      if (開けた) { 開いた時 = Date.now(); 今.タブ = 'よく使う'; 今.えらぶ = false; 今.並べる = false; 今.自分 = false; 注意 = ''; 下書きを空に(); 下書き.消す = null; 品をそろえる(); 新しい品を入れる(); }
      描く();
    }
  });
});
