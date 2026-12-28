// チラシの小図（版1）2026-12-28 セツナ（頼まれた事: 書庫にチラシの棚を）: 作業場で作ったチラシの1枚目を、書庫の札に出す小さな絵にする
//  絵だけを しまっておく所は無い。いつも元の頁から描く（どの端末でも同じ物が出て、直したら絵も替わる）。1枚ずつ順に描き、出来た絵は 端末の奥に 更新の時で覚える
//  借 = { 蔵, 本(名) → Promise(頁の .md の字), 絵(名) → Promise(Blob) }   描く: 部品 紙の頁
window.チラシの小図 = (function () {
  function 作る(借) {
    var 番 = Promise.resolve();
    function 描く(y) {
      return Promise.all([借.本(y.本), 後読み係.みな(['塊/紙の頁.js', '塊/作業場の芯.js'])]).then(function (a) {
        var h = window.作業場の芯.ほどく(a[0]); if (!h) throw { わけ: '頁が読めない' };
        return window.紙の頁.絵にする(h.中, { 倍: .5, 絵を読む: 借.絵, 書体を読む: function (u) { return fetch(u); } });
      }).then(function (c) {
        var 紙 = c[0], d = document.createElement('canvas'), 横 = 紙.width > 紙.height; d.width = 横 ? 297 : 210; d.height = 横 ? 210 : 297; d.getContext('2d').drawImage(紙, 0, 0, d.width, d.height); return { 図: d.toDataURL('image/jpeg', .8), 欠: 紙 && c.欠けた絵 && c.欠けた絵.length };
      });
    }
    // y = { 印: 4字, 本: 頁の名, 更新 } → Promise(絵の字)
    return { 出す: function (y, まだ見る) {
      var k = 'チラシの小図/' + y.印; return Promise.resolve(借.蔵.奥を読む(k)).catch(function () { return null; }).then(function (前) {
        if (前 && 前.更新 === y.更新) return 前.図;
        var 次 = 番.then(function () { if (まだ見る && !まだ見る()) return 前 && 前.図 || ''; return 描く(y).then(function (o) { if (!o.欠) 借.蔵.奥へ(k, { 更新: y.更新, 図: o.図 }); return o.図; }, function () { return 前 && 前.図 || ''; }); }); 番 = 次; return 次;
      });
    } };
  }
  return { 作る: 作る };
})();
