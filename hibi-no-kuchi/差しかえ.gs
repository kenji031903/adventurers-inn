/** 隠し棚: 本館は棚の id を自分のプロパティに覚えているが、この口のプロパティは空から始まる。id が無い時は 決まった名前（.cache/tmp_○○）で探してから使う（作らない時は作らない） */
function honkanHiddenDir_(名前, 作る) {
  名前 = honkanText_(名前, 20); if (!名前 || /[\\/:*?"<>|.]/.test(名前)) throw new Error('塊の名前がちがう');
  var props = PropertiesService.getScriptProperties(), 鍵 = 'HONKAN_隠し棚_' + 名前, id = props.getProperty(鍵);
  if (id) { try { var f = DriveApp.getFolderById(id); if (!f.isTrashed()) return f; } catch (e) { } }
  var h = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_1, 'honkan-hidden:' + 名前, Utilities.Charset.UTF_8).slice(0, 4).map(function (b) { return ('0' + (b & 255).toString(16)).slice(-2); }).join('');
  var 根 = DriveApp.getRootFolder(), c = honkanFind_(根, '.cache'), d = c && honkanFind_(c, 'tmp_' + h);
  if (!d && !作る) return null;
  if (!d) d = honkanSub_(honkanSub_(根, '.cache'), 'tmp_' + h);
  props.setProperty(鍵, d.getId()); return d;
}
