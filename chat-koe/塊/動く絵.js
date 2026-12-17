// 動く絵（版2: 前のこまを消してから描く（透明のある動画でこまが重なっていた）・はじめから透明のある動画は抜かない・止まった絵を確かに隠す）
// 動く絵（版1）: 背景が緑・黒などの一色の動画から、背景を抜いてループで出す、ただ1つの所（試着室も宿のマスコットもここを使う）。
// 動画そのものは 絵の倉 に置く（2回目からは端末の中から）。ここは「抜いて描く」だけ。
// 軽さの決まり: 描く大きさは高さ 320 まで（半分の大きさ）・1秒に15こま・見えていないときと画面が隠れたときは止める。
// 軽くする（html[data-軽く]）か動画がないときは、静止画だけを出す。
土台.塊を登録({ 名前: '動く絵', 版: 'v2', 道具: ['動く絵', '絵'], 席: 'なし', 聞く: [], 出す: [] }, function (道具) {
  var 高さの上 = 320, 間 = 1000 / 15, 頭を飛ばす = 0.3;
  var 決めた色 = { 緑: [0, 255, 0], 青: [0, 0, 255], マゼンタ: [255, 0, 255], 白: [255, 255, 255], 黒: [0, 0, 0] };
  function 軽いか() { return document.documentElement.hasAttribute('data-軽く'); }
  // 出す(親, o): o = {鍵, 作る（Blob を返す）, 抜く: '自動'|'緑'|'青'|'マゼンタ'|'白'|'黒', 静止画} → {止める}
  function 出す(親, o) {
    o = o || {};
    var 止めた = false, v = null, c = null, 時 = 0, 番 = 0, 透明あり = null;
    var 絵 = document.createElement('img'); 絵.className = '動-静止'; 絵.alt = ''; if (o.静止画) 絵.src = o.静止画; 親.appendChild(絵);
    if (!o.作る || 軽いか()) return { 止める: function () { 止めた = true; } };
    道具.絵.取る('動く絵/' + o.鍵, o.作る).then(function (u) {
      if (止めた || !u) return;
      v = document.createElement('video'); v.muted = true; v.playsInline = true; v.loop = true; v.preload = 'auto'; v.src = u;
      v.setAttribute('playsinline', ''); v.setAttribute('muted', '');
      v.addEventListener('loadeddata', function () {
        if (止めた) return;
        var 比 = Math.min(1, 高さの上 / (v.videoHeight || 高さの上));
        c = document.createElement('canvas'); c.className = '動-絵';
        c.width = Math.round((v.videoWidth || 320) * 比); c.height = Math.round((v.videoHeight || 320) * 比);
        親.appendChild(c); 絵.hidden = true;
        try { v.currentTime = 頭を飛ばす; } catch (e) { }
        var p = v.play(); if (p && p.catch) p.catch(function () { });
        番 = requestAnimationFrame(回す);
      });
    }, function () { });
    var x = null;
    function 回す(t) {
      if (止めた) return;
      番 = requestAnimationFrame(回す);
      if (document.hidden || !c.isConnected || !c.offsetParent || t - 時 < 間) return;
      時 = t;
      if (v.duration && v.currentTime > v.duration - 0.06) { try { v.currentTime = 頭を飛ばす; } catch (e) { } }
      if (!x) x = c.getContext('2d', { willReadFrequently: true });
      x.clearRect(0, 0, c.width, c.height);
      x.drawImage(v, 0, 0, c.width, c.height);
      if (透明あり === true) return;
      var d; try { d = x.getImageData(0, 0, c.width, c.height); } catch (e) { return; }
      // はじめのこまで、四すみがもう透明なら（透明つきの動画）抜かない
      if (透明あり === null) { var a = d.data, w = c.width, h = c.height; 透明あり = a[3] < 16 && a[(w - 1) * 4 + 3] < 16 && a[((h - 1) * w) * 4 + 3] < 16 && a[((h - 1) * w + w - 1) * 4 + 3] < 16; if (透明あり) return; }
      抜く(d.data, c.width, c.height, o.抜く || '自動');
      x.putImageData(d, 0, 0);
    }
    return { 止める: function () { 止めた = true; cancelAnimationFrame(番); if (v) { try { v.pause(); } catch (e) { } v.removeAttribute('src'); } } };
  }
  // 背景の色を見つけて透明にする（自動は四すみの色）。縁はやわらかく
  function 抜く(a, w, h, 色名) {
    var k = 決めた色[色名];
    if (!k) { var s = [0, 0, 0], q = [0, (w - 1) * 4, (h - 1) * w * 4, ((h - 1) * w + w - 1) * 4]; q.forEach(function (i) { s[0] += a[i]; s[1] += a[i + 1]; s[2] += a[i + 2]; }); k = [s[0] / 4, s[1] / 4, s[2] / 4]; }
    var 内 = 60 * 60, 外 = 120 * 120;
    for (var i = 0; i < a.length; i += 4) {
      var r = a[i] - k[0], g = a[i + 1] - k[1], b = a[i + 2] - k[2], d = r * r + g * g + b * b;
      if (d < 内) a[i + 3] = 0; else if (d < 外) a[i + 3] = Math.round(255 * (d - 内) / (外 - 内));
    }
  }
  道具.動く絵.預ける({ 出す: 出す });
});
