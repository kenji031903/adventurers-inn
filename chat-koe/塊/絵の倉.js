// 絵の倉（版1）: 重い絵（絵日記の写真など）を、この端末（スマホ）の中に置いておく、ただ1つの所。
// 2回目からは宿（ドライブ）を呼ばずに、端末の中からすぐ出す。上限を超えたら、いちばん長く見ていない絵から消す。
// 置き場は ブラウザの Cache Storage（スマホなら スマホの中）。使えないときは、開いている間だけの覚えにする。
// 同じ絵は同じ blob URL を使い回す（ちらつきの決まり: 作り直さない）。
// ほかの塊は 道具.絵.取る(鍵, 作る) だけを使う。作る() は Blob を返す Promise（宿から読むのは呼ぶ側の仕事）。
土台.塊を登録({ 名前: '絵の倉', 版: 'v1', 道具: ['絵', '設定', '部品', 'しまう', '知らせ'], 席: 'なし', 聞く: [], 出す: [] }, function (道具) {
  var 倉の名 = 'chat-koe-絵', 頭 = 'https://絵の倉.invalid/';
  var 覚え = {}, 作り中 = {}, 目次 = 道具.しまう.読む('目次', []) || [];
  function 上限MB() { return +道具.しまう.読む('上限', 80) || 80; }
  var 数の上限 = 600;
  function 倉() { try { return window.caches ? caches.open(倉の名) : Promise.resolve(null); } catch (e) { return Promise.resolve(null); } }
  function 所(鍵) { return 頭 + encodeURIComponent(String(鍵)); }
  function 目次を書く() { 道具.しまう.書く('目次', 目次); }
  function 見た(鍵, 大きさ) {
    目次 = 目次.filter(function (x) { return x[0] !== 鍵; });
    目次.push([鍵, 大きさ || 0, Date.now()]);
  }
  function 合計() { return 目次.reduce(function (a, x) { return a + (+x[1] || 0); }, 0); }
  function 減らす(c) {
    var 消す = [];
    while (目次.length && (合計() > 上限MB() * 1048576 || 目次.length > 数の上限)) 消す.push(目次.shift()[0]);
    目次を書く();
    if (!c || !消す.length) return Promise.resolve();
    return Promise.all(消す.map(function (k) { if (覚え[k]) { try { URL.revokeObjectURL(覚え[k]); } catch (e) { } delete 覚え[k]; } return c.delete(所(k)).catch(function () { }); }));
  }
  function 取る(鍵, 作る) {
    鍵 = String(鍵 || '');
    if (!鍵) return Promise.resolve(null);
    if (覚え[鍵]) return Promise.resolve(覚え[鍵]);
    if (作り中[鍵]) return 作り中[鍵];
    var p = 倉().then(function (c) {
      return (c ? c.match(所(鍵)).catch(function () { return null; }) : Promise.resolve(null)).then(function (r) {
        if (r) return r.blob().then(function (b) { 見た(鍵, b.size); 目次を書く(); return b; });
        return Promise.resolve().then(作る).then(function (b) {
          if (!b) return null;
          見た(鍵, b.size);
          if (!c) { 目次を書く(); return b; }
          return c.put(所(鍵), new Response(b, { headers: { 'content-type': b.type || 'image/jpeg' } })).catch(function () { }).then(function () { return 減らす(c); }).then(function () { return b; });
        });
      });
    }).then(function (b) {
      delete 作り中[鍵];
      if (!b) return null;
      return (覚え[鍵] = URL.createObjectURL(b));
    }, function (e) { delete 作り中[鍵]; throw e; });
    作り中[鍵] = p;
    return p;
  }
  function 様子() { return { 数: 目次.length, 大きさMB: Math.round(合計() / 104857.6) / 10, 上限MB: 上限MB(), 端末に置ける: !!window.caches }; }
  function 空にする() {
    Object.keys(覚え).forEach(function (k) { try { URL.revokeObjectURL(覚え[k]); } catch (e) { } });
    覚え = {}; 目次 = []; 目次を書く();
    try { if (window.caches) return caches.delete(倉の名).then(function () { return true; }); } catch (e) { }
    return Promise.resolve(true);
  }
  道具.絵.預ける({ 取る: 取る, 様子: 様子, 空にする: 空にする });

  // ⚙ 設定の段: 置いてある量・上限・空にする
  var 部 = 道具.部品, 字 = null;
  function 描く() { if (!字) return; var s = 様子(); 字.textContent = (s.端末に置ける ? 'この端末に ' : '開いている間だけ ') + s.数 + '枚・' + s.大きさMB + 'MB（上限 ' + s.上限MB + 'MB）'; }
  var 段 = 道具.設定.置く({ 名前: '絵の倉', 絵: '🖼', 見えた: 描く });
  部.様子(段, '絵日記の写真などの重い絵を、2回目からは端末の中から出すよ。上限を超えたら古い順に消すの。');
  字 = 部.様子(段, '');
  var 帯 = 部.帯(段);
  [40, 80, 160].forEach(function (mb) { 部.ボタン(帯, { 字: '上限 ' + mb + 'MB', 形: '小', 押す: function () { 道具.しまう.書く('上限', mb); 倉().then(減らす).then(描く); } }); });
  部.ボタン(帯, { 字: '空にする', 絵: '🧹', 形: '危', 押す: function () { 空にする().then(function () { 描く(); 道具.知らせ.出す('絵の倉を空にしたよ'); }); } });
  描く();
});
