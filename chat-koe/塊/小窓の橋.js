// 小窓の橋（版1）: スマホの 小窓 アプリ（愛莉の APK）の橋 YadoKomado を触るのは、宿の中でこの塊だけ（横の仕組み）。
// ほかの塊は 道具.小窓.○○ で借りる。ふつうのブラウザには橋がないので、そのときはブラウザでできる代わりをする（止まらない）。
// 橋の名前は 1659続き_橋の一覧（保管庫）と KomadoActivity.java の Hashi を読んで合わせた。新しい呼び方が要るときは、ここに1行足すだけ。
土台.塊を登録({ 名前: '小窓の橋', 版: 'v1', 道具: ['小窓', '画面'], 席: 'なし', 聞く: [], 出す: [] }, function (道具) {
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
    吹き出し: function (だれ, 文) { return 呼ぶ('say', [String(だれ || '愛莉'), String(文 || '')]) !== undefined; }
  });
  // 小窓の浮かぶ愛莉を長押しすると、小窓は宿の __ykSettei() を呼ぶ（橋の一覧）。新しい宿では着せ替えを開く
  if (橋()) window.__ykSettei = function () { 道具.画面.ページを見せる('着せ替え'); };
});
