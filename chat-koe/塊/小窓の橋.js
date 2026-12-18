// 小窓の橋（版4: 通知の一覧・通知を開く・通知の許可 を足した。小窓の NotiService の橋 notiList / openNoti / notiAllowed）
// 小窓の橋（版3: ⚙ 設定に「小窓」の段。版2: 閉じる を足した）: スマホの 小窓 アプリ（愛莉の APK）の橋 YadoKomado を触るのは、宿の中でこの塊だけ（横の仕組み）。
// ほかの塊は 道具.小窓.○○ で借りる。ふつうのブラウザには橋がないので、そのときはブラウザでできる代わりをする（止まらない）。
// 橋の名前は 1659続き_橋の一覧（保管庫）と KomadoActivity.java の Hashi を読んで合わせた。新しい呼び方が要るときは、ここに1行足すだけ。
土台.塊を登録({ 名前: '小窓の橋', 版: 'v4', 道具: ['小窓', '画面', '部品', '設定'], 席: 'なし', 聞く: [], 出す: [] }, function (道具) {
  function 橋() { var b = window.YadoKomado; return b && typeof b === 'object' ? b : null; }
  function 呼ぶ(名, 引数) { var b = 橋(); if (!b || typeof b[名] !== 'function') return undefined; try { return b[名].apply(b, 引数 || []); } catch (e) { return undefined; } }
  function 読む(s, 既) { if (s == null) return 既; try { return JSON.parse(s); } catch (e) { return s; } }
  function タブで(url) { var w = window.open(url, '_blank', 'noopener'); return w !== null; }
  道具.小窓.預ける({
    ある: function () { return !!橋(); },
    設定を読む: function (k, 既) { return 読む(呼ぶ('getSetting', [String(k)]), 既); },
    設定を書く: function (k, v) { return 呼ぶ('setSetting', [String(k), JSON.stringify(v)]) !== undefined; },
    設定ぜんぶ: function () { return 読む(呼ぶ('getSettings'), {}) || {}; },
    // 外で開く: 小窓では Chrome（なければ端末の開き方）、ブラウザでは新しいタブ
    外で開く: function (url) { url = String(url || ''); if (!/^https:\/\//.test(url)) return false; if (橋()) { if (呼ぶ('openChrome', [url]) !== undefined) return true; if (呼ぶ('openOutside', [url]) !== undefined) return true; } return タブで(url); },
    // アプリで開く: LINE などのアプリのリンク。小窓は端末に渡す。ブラウザはそのまま開く
    アプリで開く: function (url) { url = String(url || ''); if (橋() && 呼ぶ('openOutside', [url]) !== undefined) return true; return タブで(url); },
    アプリを探す: function (q) { return 読む(呼ぶ('findApp', [String(q || '')]), []); },
    セツナを開く: function (url) {
      var a = window.宿のアプリ; if (a && typeof a.セツナを開く === 'function') { try { a.セツナを開く(url); return 'アプリの上'; } catch (e) { } }
      if (橋() && 呼ぶ('openOutside', [url]) !== undefined) return 'アプリ';
      return タブで(url) ? 'タブ' : '';
    },
    小窓の設定: function () { return 呼ぶ('openSettings') !== undefined; },
    モード: function (v) { return v === undefined ? 呼ぶ('modeNow') : 呼ぶ('mode', [String(v)]); },
    写す: function (t) {
      if (橋() && 呼ぶ('copy', [String(t)]) !== undefined) return Promise.resolve(true);
      return navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(String(t)).then(function () { return true; }, function () { return false; }) : Promise.resolve(false);
    },
    // 閉じる: 一つ窓（小窓の浮く窓）で ✕ を押したとき。小窓を後ろへ下げる
    閉じる: function () { return 呼ぶ('close') !== undefined; },
    // 版4: お知らせ（NotiService）。一覧は新しい順の [{app,title,text,when}]。中身はスマホの中だけ
    通知の一覧: function () { var a = 読む(呼ぶ('notiList'), []); return Array.isArray(a) ? a : []; },
    通知を開く: function (i, when) { return 呼ぶ('openNoti', [+i || 0, String(when || '')]) !== undefined; },
    通知の許可: function () { var v = 呼ぶ('notiAllowed'); return v === undefined ? null : !!v; },
    吹き出し: function (だれ, 文) { return 呼ぶ('say', [String(だれ || '愛莉'), String(文 || '')]) !== undefined; }
  });
  // ⚙ 設定の「小窓」の段: 小窓アプリの設定も、宿の設定の窓1つから変える（鍵は橋の一覧の getSetting / setSetting）
  var 部 = 道具.部品;
  var 段 = 道具.設定.置く({ 名前: '小窓', 絵: '📱', 見えた: 小窓の段を描く });
  var 入切 = [['bgm', '🎵 BGM'], ['voice', '🔊 声で読む'], ['tweet', '💭 ひとりごと'], ['hanashi', '🗨 おしゃべり'], ['handsFree', '🎙 ハンズフリー'], ['earOnly', '🎧 イヤホンのときだけ鳴らす'], ['eco', '🔋 節電']];
  function 小窓の段を描く() {
    段.innerHTML = '';
    if (!橋()) { 部.空(段, '小窓アプリの中で開くと、ここで小窓の設定（BGM・声・浮かぶ子の数や大きさ・節電）も変えられるよ。'); return; }
    var 今 = 道具.小窓.設定ぜんぶ() || {};
    部.見出し(段, '入れる・切る');
    入切.forEach(function (x) { 部.スイッチ(段, { 字: x[1], 値: !!今[x[0]], 変わる: function (b) { 道具.小窓.設定を書く(x[0], b); } }); });
    部.見出し(段, '浮かぶ子');
    var 子の帯 = 部.帯(段);
    ['愛莉', 'ミスト', '奈央', 'ヒナタ'].forEach(function (n) { var b = 部.ボタン(子の帯, { 字: n, 形: '小', 押す: function () { 道具.小窓.設定を書く('mascot', n); 小窓の段を描く(); } }); if (今.mascot === n) b.setAttribute('aria-current', 'true'); });
    var 数の帯 = 部.帯(段); 部.様子(数の帯, '数');
    [1, 2, 3, 4].forEach(function (n) { var b = 部.ボタン(数の帯, { 字: String(n), 形: '小', 押す: function () { 道具.小窓.設定を書く('mascotCount', n); 小窓の段を描く(); } }); if (+今.mascotCount === n) b.setAttribute('aria-current', 'true'); });
    var 大の帯 = 部.帯(段); 部.様子(大の帯, '大きさ ' + (今.mascotScale || 1));
    [['小さく', -0.25], ['大きく', 0.25]].forEach(function (x) { 部.ボタン(大の帯, { 字: x[0], 形: '小', 押す: function () { var v = Math.max(0.5, Math.min(5, Math.round(((+今.mascotScale || 1) + x[1]) * 100) / 100)); 道具.小窓.設定を書く('mascotScale', v); 小窓の段を描く(); } }); });
    部.見出し(段, 'スマホの許可');
    部.ボタン(段, { 字: '小窓の許可の画面を開く', 絵: '🔐', 押す: function () { 道具.小窓.小窓の設定(); } });
    部.空(段, 'マイク・通知・ほかのアプリの上に出す、の許可は、スマホの決まりで小窓の画面からしか出せないよ。');
  }
  // 小窓の浮かぶ愛莉を長押しすると、小窓は宿の __ykSettei() を呼ぶ（橋の一覧）。新しい宿では ⚙ 設定の「小窓」の段を開く
  if (橋()) window.__ykSettei = function () { 道具.設定.開く('小窓'); };
});
