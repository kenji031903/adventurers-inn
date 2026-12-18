// 泡（版4: 12-18 泡に data-名（話し手の名）。セツナの行を色で分ける）
// 泡（版3: 12-18 ケンジ「貼った画像をタップしたらアップで」）: 泡の絵を押すと 部品.大きく見る で全画面。o.大 [大きい絵の URL] があればそれを、なければ小さい絵を出す。同じ泡の絵は左右に払って前後
// 泡（版2: o.荷 [{名前,型}] と o.絵 [小さい絵の URL] で、付けた写真・ファイルを泡の上に並べる。絵はこの端末の今だけ。ないときは 🖼 名前 の札）
// 泡（版1）: 話の吹き出しは、この塊1つが作る（横）。チャットも声で話すも、ここから借りる
土台.塊を登録({ 名前: '泡', 版: 'v4', 道具: ['泡', '声', '部品'], 席: 'なし', 聞く: [], 出す: [] }, function (道具) {
  var 自分 = 'けんじ';
  function 時の字(ms) { var d = new Date(ms || Date.now()); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  function 足す(列, だれ, 文, o) {
    o = o || {};
    var 泡 = document.createElement('div');
    泡.className = 'awa';
    泡.setAttribute('data-だれ', だれ === 自分 ? '自分' : だれ === '知らせ' ? '知らせ' : '相手');
    泡.setAttribute('data-名', String(だれ || '')); // 版4: 話し手ごとの色（セツナ・愛莉…）は CSS で
    if (o.id) 泡.setAttribute('data-id', o.id);
    if (だれ !== 自分 && だれ !== '知らせ') { var 名 = document.createElement('div'); 名.className = 'awa-名'; 名.textContent = だれ; 泡.appendChild(名); }
    if (Array.isArray(o.荷) && o.荷.length) {
      var 荷 = document.createElement('div'); 荷.className = 'awa-荷'; var 見る絵 = [];
      荷.addEventListener('click', function (ev) { var t = ev.target; if (!t || t.className !== 'awa-荷の絵') return; ev.stopPropagation(); 道具.部品.大きく見る({ 数: 見る絵.length, 始め: +t.getAttribute('data-番') || 0, 取る: function (k) { return 見る絵[k]; } }); });
      o.荷.forEach(function (x, i) {
        var u = o.絵 && o.絵[i];
        if (u) { var im = document.createElement('img'); im.className = 'awa-荷の絵'; im.alt = String(x.名前 || ''); im.src = u; im.setAttribute('data-番', 見る絵.length); 見る絵.push((o.大 && o.大[i]) || u); 荷.appendChild(im); }
        else { var c = document.createElement('span'); c.className = 'awa-荷の札'; c.textContent = (/^image\//.test(x.型 || '') ? '🖼 ' : '📎 ') + String(x.名前 || ''); 荷.appendChild(c); }
      });
      泡.appendChild(荷);
    }
    var 本 = document.createElement('div'); 本.className = 'awa-文'; 本.textContent = 文; 泡.appendChild(本); if (!文 && o.荷 && o.荷.length) 本.hidden = true;
    var 下 = document.createElement('div'); 下.className = 'awa-下';
    if (だれ !== 自分 && だれ !== '知らせ') {
      var b = document.createElement('button'); b.className = 'awa-声'; b.textContent = '🔊 もう一度';
      b.onclick = function () { 道具.声.止める(); 道具.声.読む(本.textContent); };
      下.appendChild(b);
    }
    var 時 = document.createElement('span'); 時.className = 'awa-時'; 時.textContent = 時の字(o.時); 下.appendChild(時);
    泡.appendChild(下);
    if (o.待ち) 泡.setAttribute('data-待ち', '1');
    列.appendChild(泡);
    return {
      el: 泡,
      文を変える: function (t) { 本.textContent = t; },
      待ち: function (b) { if (b) 泡.setAttribute('data-待ち', '1'); else 泡.removeAttribute('data-待ち'); }
    };
  }
  道具.泡.預ける(Object.freeze({ 足す: 足す }));
});
