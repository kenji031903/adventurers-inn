// ⚠ 機械が写した物。ここを直さない。本物は骨組みの棚の部品「数の形」（版 35e21c6156）。直すのも新しくするのも骨組みで: node dasu.js 取りこむ
(function (世) {
var 土台 = { 部品を置く: function (札, 作り) {
  var 借り = {}; (札.借りる || []).forEach(function (n) { Object.defineProperty(借り, n, { get: function () { return typeof module === 'object' && module.exports ? require('./' + n + '.js') : 世[n]; } }); });
  var 道具 = { 借り: 借り }, 物 = 作り(道具);
  if (typeof module === 'object' && module.exports) module.exports = 物; else 世[札.名前] = 物;
} };
// ==== ここから 部品の中身（そのまま） ====
// 数の形（棚）: 数を人が読む字にする所は ここ1か所。札・表・線の絵は みんなここから借りる
// 売り物に: 使ってよい（素材なし・うちで書いた物）
土台.部品を置く({ 名前: '数の形', 役: '数を読みやすい字にする（桁の区切り・万・増えた減った・割合）', 道具: [] }, function () {
  function 区切る(n) { var s = String(Math.abs(Math.round(n))), 出 = ''; while (s.length > 3) { 出 = ',' + s.slice(-3) + 出; s = s.slice(0, -3); } return (n < 0 ? '-' : '') + s + 出; }
  return {
    // 1234 → 1,234 ／ 12345 → 1.2万（短く: true の時）
    数: function (n, 短く) {
      if (n == null || !isFinite(n)) return '—';
      if (短く && Math.abs(n) >= 100000000) return (Math.round(n / 10000000) / 10) + '億';
      if (短く && Math.abs(n) >= 10000) return (Math.round(n / 1000) / 10) + '万';
      return 区切る(n);
    },
    // 前とくらべて: +12 ／ -3 ／ ±0
    差: function (今, 前) { if (今 == null || 前 == null || !isFinite(今) || !isFinite(前)) return ''; var d = Math.round(今 - 前); return d > 0 ? '+' + 区切る(d) : d < 0 ? '-' + 区切る(-d) : '±0'; },
    向き: function (今, 前) { if (今 == null || 前 == null || !isFinite(今) || !isFinite(前)) return 'なし'; return 今 > 前 ? '上' : 今 < 前 ? '下' : '同じ'; },
    // 0.1234 → 12.3%
    割合: function (x) { return x == null || !isFinite(x) ? '—' : (Math.round(x * 1000) / 10) + '%'; },
    // 2026-12-27 → 12/27
    日: function (字) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(字 || '')); return m ? Number(m[2]) + '/' + Number(m[3]) : String(字 || ''); }
  };
});
// ==== ここまで ====
})(typeof window === 'object' ? window : this);
