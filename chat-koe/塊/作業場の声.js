// 作業場の声（12-27 けんじ「声の試し聞きはエディターの方に移そうか」）: 声の聞きくらべ。⚙ の「声の見本」（12-22 から）の引っ越し先
//   中身は 声/見本/一覧.json（{見本:[{名,ちがい,音:[{字,列:[声/見本/ の下の音。../ で始まれば 声/ の下]} か {字,読み,子}]}]}）。押すと鳴るだけで、宿の声は変わらない
//   読み = 読ませる字だけ替えた声。初めの1回はパソコンに作ってもらい、覚える（組 '見本'）
window.作業場の声 = function (道具, 台, 戻る) {
  var 部 = 道具.部品; 台.setAttribute('data-声', '');
  // 会話モード（● のマイク）が入ったままだと鳴らせない・鳴った声をマイクが拾う。▶ を押したら 会話モードを切ってから鳴らす（12-28）
  function 切ってから(fn) { return function () { if (道具.マイク.持ち主() !== '声で話す') return fn(); 道具.掲示板.出す(道具.合図.声の会話, { 止める: true }); 道具.知らせ.出す('会話モードが入ったままだったから、切ってから鳴らすね'); setTimeout(fn, 400); }; }
  function 要(名, 類, 親, 字) { var e = document.createElement(名); if (類) e.className = 類; if (字 != null) e.textContent = 字; 親.appendChild(e); return e; }
  var 頭 = 要('div', 'sg-題', 台); 部.ボタン(頭, { 字: '‹ 一覧', 形: '小', 押す: 戻る }); 要('span', '', 頭, '声の聞きくらべ');
  var 中 = 要('div', '', 台); 部.空(中, '読みこみ中…');
  fetch('声/見本/一覧.json', { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error(String(r.status)); return r.json(); }).then(function (j) {
    中.textContent = ''; 要('div', 'sg-小', 中, '押すと鳴るよ。聞くだけで、宿の声は変わらないよ。');
    道具.覚えた声.頼む('見本', j.見本.reduce(function (l, v) { return l.concat(v.音.filter(function (x) { return x.読み; }).map(function (x) { return { 文: x.読み, 子: x.子 }; })); }, []));
    j.見本.forEach(function (v) {
      要('div', 'sg-組', 中, v.名); if (v.ちがい) 要('div', 'sg-小', 中, v.ちがい); var 列 = 要('div', 'sg-列', 中); 列.style.flexWrap = 'wrap'; 列.style.overflow = 'visible'; // 4つ並ぶとスマホでは右にかくれるので、折り返す
      v.音.forEach(function (x) {
        var 札 = 部.ボタン(列, { 字: x.字 || x.文, 絵: '▶', 押す: 切ってから(function () { 道具.声.聞いてから(押した, function () { 道具.知らせ.出す('音を止めているから鳴らさなかったよ'); }); }) }), 押した = x.列 ? function () { // 音を止めている間は、1回だけ確かめてから（元栓.js）
          var o = { 割りこむ: true };
          道具.人柄.音を流す(x.列.map(function (f) { return /^\.\.\//.test(f) ? f.slice(3) : '見本/' + f; }), o).then(function (r) {
            if (r !== 'ok') 道具.知らせ.出す(o.わけ || 'いまは鳴らせないみたい。もう一度押してみてね'); // 12-29: 鳴らない時は、かならず わけを出す
          }, function () { 道具.知らせ.出す('声の目録を読めなかったよ。電波を見て、もう一度押してみてね'); });
        } : function () {
          if (札.disabled) return; 札.disabled = true; var 字 = 札.querySelector('.部-ボの字'); 字.textContent = '作ってるよ…'; if (道具.声.鳴っているか()) 道具.声.さえぎる();
          道具.覚えた声.聞く(x.読み, false, x.子).then(function (r) { 札.disabled = false; 字.textContent = x.字; if (r !== 'ok') 道具.知らせ.出す('パソコンから声が来なかったよ。パソコンを起こして、もう一度押してみてね'); });
        };
      });
    });
  }).catch(function () { 中.textContent = ''; 部.空(中, '聞きくらべを読めなかったよ。‹ 一覧 から もう一度開いてね。'); });
};
