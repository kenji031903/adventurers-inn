// 見本の口: 宿の代わりに、札の作り物の中身が答える。足した物・直した物は この頁を開いている間だけ
var 見本の答え = {}, 見本の絵 = {}, 見本の無い道 = [], 見本の初め = {};
function 見本の札(札, 中身) {
  function 二(n) { return ('0' + n).slice(-2); }
  function 字(d) { return d.getFullYear() + '-' + 二(d.getMonth() + 1) + '-' + 二(d.getDate()); }
  var 具 = { 日: function (n) { var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + (n || 0)); return 字(d); }, 曜: function (日) { return new Date(日 + 'T12:00:00').getDay(); }, 絵: function (名) { return 見本の絵[名] || ''; } };
  Object.assign(見本の初め, 札.初め || {}); var o = 中身 ? 中身(具) : {}; Object.keys(o).forEach(function (k) { 見本の答え[k] = o[k]; });
}
// 見本を開く(m): その見本にいない塊との合図は、この口が 相手の代わりをする（だれも聞かない合図で ⚠ を出さない）
function 見本を開く(m) {
  var 台 = 配線の台帳.塊, 出 = {}, 聞 = {}; delete 台['見本の宿']; m.塊.forEach(function (n) { 台[n].出す.forEach(function (g) { 出[g] = 1; }); 台[n].聞く.forEach(function (g) { 聞[g] = 1; }); });
  var 荷 = { 名前: '見本の宿', 版: 'v1', 道具: ['口'], 席: 'なし', 聞く: Object.keys(出).filter(function (g) { return !聞[g]; }), 出す: Object.keys(聞).filter(function (g) { return !出[g]; }) };
  台['見本の宿'] = Object.assign({ 役: '', 道: [], 頼み: [], 預ける: '見本' }, 荷);
  土台.塊を登録(荷, function (道具) {
  道具.口.見本を預ける(function (道名, データ) {
    var f = 見本の答え[道名]; if (!f && 見本の無い道.indexOf(道名) < 0) 見本の無い道.push(道名);
    return new Promise(function (ok) { setTimeout(function () { ok(f ? f(データ && typeof データ === 'object' ? データ : {}) || { 済: true } : { 無: true, わけ: '見本には無いよ' }); }, 120); });
  });
  });
  Object.keys(見本の初め).forEach(function (k) { localStorage.setItem('チャットと声/' + k, JSON.stringify(見本の初め[k])); });
}
