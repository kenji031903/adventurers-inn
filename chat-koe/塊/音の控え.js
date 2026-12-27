// ⚠ 機械が写した物。ここを直さない。本物は骨組みの棚の部品「音の控え」（版 d5a08a84cd）。直すのも新しくするのも骨組みで: node dasu.js 取りこむ
(function (世) {
var 土台 = { 部品を置く: function (札, 作り) {
  var 借り = {}; (札.借りる || []).forEach(function (n) { Object.defineProperty(借り, n, { get: function () { return typeof module === 'object' && module.exports ? require('./' + n + '.js') : 世[n]; } }); });
  var 道具 = { 借り: 借り, 時: { 今: function () { return Date.now(); }, あとで: function (f, ms) { var 針 = setTimeout(f, ms); return function () { clearTimeout(針); }; }, また来たら: function (f) { if (世.addEventListener) 世.addEventListener('online', f); if (世.document) 世.document.addEventListener('visibilitychange', function () { if (!世.document.hidden) f(); }); } } }, 物 = 作り(道具);
  if (typeof module === 'object' && module.exports) module.exports = 物; else 世[札.名前] = 物;
} };
// ==== ここから 部品の中身（そのまま） ====
// 音の控え（棚）: 字にできなかった音を この端末の中（IndexedDB）に残し、間をおいて自分でやり直す。閉じても、次に開いた時に続きから。字になったら消す
//   var 控え = 借り.音の控え.作る({ 箱名: '会議メモの音', 字に: function (wav) { return 〈約束 { 文, わけ, 混雑, 待つ秒 }〉; }, 忙しい: function () { return 録っているか; } });
//   var id = 控え.控える(wav, '持ち主', '鍵');            // 失敗した時に呼ぶ。30こ・3日まで（古い物から消す）
//   先に預ける形: 送る前に var id = 控え.控える(wav, 持ち主, 鍵, 100)（100秒は やり直さない）→ 字になったら 控え.消す(id)・だめなら 控え.待たせる(id, 秒, わけ)。送っている途中で閉じても音が残る
//   足せる決め: 待つ下限秒（混んでいる時に待つ いちばん短い秒。書かなければ30）・黙り: function (品)（字の無い音だった）・変わった: function ()（預かっている物が増えた・減った・やり直した）
//   控え.受け手('持ち主', function (品, 文, 答え) { return true; });  // 字になった時に呼ばれる。true を返すまで '*' の受け手にも聞く
// ★ 音は 使う人の端末から出ない。字に が送る先だけに渡る。書いた文（音でない物）は 届け箱 を使う
// 売り物に: 使ってよい（素材なし・うちで書いた物）
土台.部品を置く({ 名前: '音の控え', 役: '字にできなかった音を端末に残し、間をおいて自分でやり直し、字になったら渡して消す', 道具: ['時'] }, function (道具) {
  var 時 = 道具.時;
  function 作る(o) {
    var 箱名 = o.箱名, 表 = o.表 || '音', 上限 = o.上限 || 30, 日数 = (o.日 || 3) * 864e5, DB = null, 手元 = [], 受け = {}, 針 = 0, 針の時 = 0, 動き = false, また = false, 混雑まで = 0, 置き中 = {}, 消えた = {}, 下限秒 = o.待つ下限秒 || 30;
    function 変わった() { if (o.変わった) try { o.変わった(); } catch (e) { } }
    function 開く() {
      if (DB) return DB;
      DB = new Promise(function (ok, ng) { try { var r = indexedDB.open(箱名, 1); r.onupgradeneeded = function () { r.result.createObjectStore(表, { keyPath: 'id' }); }; r.onsuccess = function () { ok(r.result); }; r.onerror = function () { ng(r.error); }; } catch (e) { ng(e); } }).catch(function () { return null; });
      return DB;
    }
    function 全部() { return 開く().then(function (db) { if (!db) return 手元.slice(); return new Promise(function (ok) { var q = db.transaction(表).objectStore(表).getAll(); q.onsuccess = function () { ok(q.result || []); }; q.onerror = function () { ok([]); }; }); }); }
    function 置く(x) { return 開く().then(function (db) { if (!db) { 手元 = 手元.filter(function (y) { return y.id !== x.id; }).concat([x]); return; } return new Promise(function (ok) { var t = db.transaction(表, 'readwrite'); t.objectStore(表).put(x); t.oncomplete = ok; t.onerror = ok; t.onabort = ok; }); }); }
    function 消す(id) { if (!id) return Promise.resolve(); return 開く().then(function (db) { if (!db) { 手元 = 手元.filter(function (y) { return y.id !== id; }); return; } return new Promise(function (ok) { var t = db.transaction(表, 'readwrite'); t.objectStore(表).delete(id); t.oncomplete = ok; t.onerror = ok; t.onabort = ok; }); }); }
    var 数の控え = 0;
    function 控える(wav, 持ち主, 鍵, 秒) {
      var id = 'k' + 時.今().toString(36) + Math.floor(Math.random() * 1e6).toString(36);
      var x = { id: id, 持ち主: String(持ち主 || ''), 鍵: String(鍵 || ''), wav: wav, 時: 時.今(), 回: 0, 次: 時.今() + (秒 || 60) * 1000 };
      置き中[id] = 全部().then(function (a) {
        a.sort(function (p, q) { return p.時 - q.時; });
        var 古い = a.filter(function (y) { return 時.今() - y.時 > 日数; }).concat(a.length >= 上限 ? a.slice(0, a.length - 上限 + 1) : []);
        return Promise.all(古い.map(function (y) { return 消す(y.id); }));
      }).then(function () { return 置く(x); }).then(function () { 数の控え++; delete 置き中[id]; 動かす(x.次 - 時.今()); 変わった(); });
      return id;
    }
    // もっと早い時計が かかっていれば そのまま（次々に預けると、そのたびに先へ延びて いつまでも やり直せなかった）
    function 動かす(ms) { var t = 時.今() + Math.max(1000, ms); if (針 && 針の時 <= t) return; clearTimeout(針); 針の時 = t; 針 = setTimeout(回す, t - 時.今()); }
    function 回す() {
      針 = 0; if (動き) { また = true; return; }
      if (o.忙しい && o.忙しい()) return 動かす(30000); // 録っている間・字を待っている間は休む
      動き = true;
      全部().then(function (a) {
        数の控え = a.length; if (!a.length) return null;
        var 今 = 時.今(), 古い = a.filter(function (y) { return 今 - y.時 > 日数; });
        if (古い.length) Promise.all(古い.map(function (y) { return 消す(y.id); })).then(変わった);
        var 列 = a.filter(function (y) { return 今 - y.時 <= 日数; }).sort(function (p, q) { return p.次 - q.次; });
        var x = 列[0]; if (!x) return null;
        if (x.次 > 今 || 混雑まで > 今) return Math.max(x.次, 混雑まで) - 今;
        return o.字に(x.wav).then(function (r) {
          r = r || {};
          if (r.文) { var 渡した = false; try { if (受け[x.持ち主]) 渡した = !!受け[x.持ち主](x, r.文, r); } catch (e) { } try { if (!渡した && 受け['*']) 渡した = !!受け['*'](x, r.文, r); } catch (e) { } return 消す(x.id).then(function () { 変わった(); return 2000; }); }
          if (!r.わけ) { if (o.黙り) try { o.黙り(x); } catch (e) { } return 消す(x.id).then(function () { 変わった(); return 2000; }); } // 黙っていただけ
          var 混 = r.混雑 && r.待つ秒 ? Math.max(下限秒, Math.min(3600, r.待つ秒)) : 0; if (混) 混雑まで = 時.今() + 混 * 1000; // 混んでいる間は ほかの音も送らない
          return 後で(x, 混 || 間(x), r.わけ);
        }, function (e) { return 後で(x, 間(x), String(e && e.message || e)); });
      }).then(function (次) { 動き = false; if (また) { また = false; 次 = 1000; } if (次 != null) 動かす(次); }, function () { 動き = false; 動かす(60000); });
    }
    function 間(x) { return [60, 180, 600, 1800][Math.min(3, x.回)]; } // 落ちるたびに のばす（1分・3分・10分・30分）
    // 次の時を書いて残す。ほかの音の番が先に来る事があるので、長くても1分で もう一度見る
    function 後で(x, 秒, わけ) { x.回++; x.わけ = わけ; x.次 = 時.今() + 秒 * 1000; if (消えた[x.id]) return 1000; return 置く(x).then(function () { 変わった(); return Math.min(60000, x.次 - 時.今()); }); }
    動かす(8000); // 開いて8秒たったら、前に残った音を見る
    return {
      控える: 控える,
      消す: function (id) { 消えた[id] = 1; return (置き中[id] || Promise.resolve()).then(function () { return 消す(id); }).then(function () { 数の控え = Math.max(0, 数の控え - 1); }); },
      // 自分で送って だめだった時: 次に やり直すまでの秒を決め直す
      待たせる: function (id, 秒, わけ) { return (置き中[id] || Promise.resolve()).then(全部).then(function (a) { var x = a.filter(function (y) { return y.id === id; })[0]; if (!x || 消えた[id]) return; x.わけ = String(わけ || ''); x.次 = 時.今() + Math.max(1, 秒 || 60) * 1000; return 置く(x).then(function () { 動かす(x.次 - 時.今()); 変わった(); }); }); },
      受け手: function (持ち主, fn) { if (typeof fn === 'function') 受け[String(持ち主 || '*')] = fn; },
      数: function () { return 全部().then(function (a) { 数の控え = a.length; return a.map(function (y) { return { id: y.id, 持ち主: y.持ち主, 鍵: y.鍵, 時: y.時, 回: y.回, 次: y.次, わけ: y.わけ || '' }; }); }); },
      今すぐ: function () { 全部().then(function (a) { return Promise.all(a.map(function (y) { y.次 = 0; return 置く(y); })); }).then(function () { 動かす(1000); }); }
    };
  }
  return { 作る: 作る };
});
// ==== ここまで ====
})(typeof window === 'object' ? window : this);
