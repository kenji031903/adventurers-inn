// ⚠ 機械が写した物。ここを直さない。本物は骨組みの棚の部品「後読み」（版 e0bc5b4d07）。直すのも新しくするのも骨組みで: node dasu.js 取りこむ
(function (世) {
var 土台 = { 部品を置く: function (札, 作り) {
  var 借り = {}; (札.借りる || []).forEach(function (n) { Object.defineProperty(借り, n, { get: function () { return typeof module === 'object' && module.exports ? require('./' + n + '.js') : 世[n]; } }); });
  var 道具 = { 借り: 借り, 時: { 今: function () { return Date.now(); }, あとで: function (f, ms) { var 針 = setTimeout(f, ms); return function () { clearTimeout(針); }; }, また来たら: function (f) { if (世.addEventListener) 世.addEventListener('online', f); if (世.document) 世.document.addEventListener('visibilitychange', function () { if (!世.document.hidden) f(); }); } } }, 物 = 作り(道具);
  if (typeof module === 'object' && module.exports) module.exports = 物; else 世[札.名前] = 物;
} };
// ==== ここから 部品の中身（そのまま） ====
// 後読み（棚）: 画面の部品（.js）を、使う時に はじめて読む。起動を軽くするための口。同じ物は 1回だけ
//   var 後 = 借り.後読み.作る({ 住所: function (道) { return 道 + '?v=1'; } })
//   後.読む('塊/絵.js', '絵の中').then(function (物) { … }, function (わけ) { 「もう一度」のボタンを出す })
//     2つ目 = その部品が置いていく window の名（書かなくてもよい）。もう有れば 読まない。読めたのに置かれていなければ しくじりにする
//   後.みな(['塊/芯.js', ['塊/絵.js', '絵の中']]) … まとめて頼み、並べた順に動かす（あとの物が 前の物を借りる時）。返事は1つ
//   ・同時に何か所から頼まれても 読むのは1回。しくじったら忘れるので、もう一度頼めば 住所を変えて 読み直す（電波切れの控えを つかまない）
//   ・読みこみ中・読めなかった の見せ方は、使う側で書く
// 売り物に: 使ってよい（素材なし・うちで書いた物）
土台.部品を置く({ 名前: '後読み', 役: '画面の部品を、使う時にはじめて1回だけ読む（しくじったら次に読み直す）', 道具: ['時'] }, function (道具) {
  function 作る(o) {
    o = o || {}; var 世 = o.世 || window, 住所 = o.住所 || String, 今 = {}, 失敗 = {};
    function 読む(道, 名, 順に) {
      if (名 && 世[名]) return Promise.resolve(世[名]);
      return 今[道] || (今[道] = new Promise(function (ok, ng) {
        var s = 世.document.createElement('script'), a = 住所(道); s.async = !順に; s.src = 失敗[道] ? a + (a.indexOf('?') < 0 ? '?' : '&') + 'r=' + 道具.時.今() : a;
        s.onload = function () { if (名 && !世[名]) ng(new Error('こわれているみたい')); else ok(名 ? 世[名] : undefined); };
        s.onerror = function () { s.remove(); ng(new Error('読めなかった')); };
        世.document.head.appendChild(s);
      }).catch(function (e) { delete 今[道]; 失敗[道] = true; e.道 = 道; throw e; }));
    }
    function みな(列) { return Promise.all(列.map(function (x) { return Array.isArray(x) ? 読む(x[0], x[1], true) : 読む(x, '', true); })); }
    return { 読む: 読む, みな: みな };
  }
  return { 作る: 作る };
});
// ==== ここまで ====
})(typeof window === 'object' ? window : this);
