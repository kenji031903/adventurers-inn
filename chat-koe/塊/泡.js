// 泡（版1）: 話の吹き出しは、この塊1つが作る（横）。チャットも声で話すも、ここから借りる
土台.塊を登録({ 名前: '泡', 版: 'v1', 道具: ['泡', '声'], 席: 'なし', 聞く: [], 出す: [] }, function (道具) {
  var 自分 = 'けんじ';
  function 時の字(ms) { var d = new Date(ms || Date.now()); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  function 足す(列, だれ, 文, o) {
    o = o || {};
    var 泡 = document.createElement('div');
    泡.className = 'awa';
    泡.setAttribute('data-だれ', だれ === 自分 ? '自分' : だれ === '知らせ' ? '知らせ' : '相手');
    if (o.id) 泡.setAttribute('data-id', o.id);
    if (だれ !== 自分 && だれ !== '知らせ') { var 名 = document.createElement('div'); 名.className = 'awa-名'; 名.textContent = だれ; 泡.appendChild(名); }
    var 本 = document.createElement('div'); 本.className = 'awa-文'; 本.textContent = 文; 泡.appendChild(本);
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
