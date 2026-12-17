// 鍵とつながり（版2: 見本で試す 入/切 を足した）: 鍵があるか・どこから来たかだけを見せる（鍵そのものは見せない）。☰ のメニューに置く
土台.塊を登録({ 名前: '鍵とつながり', 版: 'v2', 道具: ['席', '画面', '鍵', '口', '知らせ', '掲示板'], 席: 'メニュー', 聞く: ['鍵が変わった', '見本が変わった'], 出す: [] }, function (道具) {
  var 窓 = null;
  道具.席.メニュー({ 名前: '鍵とつながり', 絵: '🔑', 押す: 開く });
  function 開く() {
    if (窓) 窓.remove();
    窓 = document.createElement('div'); 窓.className = 'kg-窓';
    var 中 = document.createElement('div'); 中.className = 'kg-中'; 窓.appendChild(中);
    var h = document.createElement('h2'); h.textContent = '🔑 鍵とつながり'; 中.appendChild(h);
    var 今 = document.createElement('p'); 中.appendChild(今);
    var 見本 = document.createElement('button'); 
    function 描く() {
      今.textContent = (道具.鍵.ある() ? '✅ 鍵はあるよ（' + 道具.鍵.出どころ() + 'から）。中身は見せないよ' : '❌ 鍵がまだないよ')
        + (道具.鍵.見本か() ? '\n🧪 いまは見本で動いてるよ（返事は作りものの見本）' : '');
      見本.textContent = 道具.鍵.見本の入切() ? '🧪 見本で試す: 入（押すと切る）' : '🧪 見本で試す: 切（押すと入る）';
    }
    今.style.whiteSpace = 'pre-line';
    描く();
    見本.onclick = function () { 道具.鍵.見本にする(!道具.鍵.見本の入切()); 描く(); };
    var 試 = document.createElement('button'); 試.textContent = '📡 宿とつながるか試す'; 中.appendChild(試);
    var 結 = document.createElement('p'); 中.appendChild(結);
    試.onclick = function () {
      結.textContent = '試しているよ…';
      道具.口.呼ぶ(道具.道.引き出しを見る, { ids: [] }, { ms: 20000 }).then(function (r) {
        結.textContent = '✅ つながったよ' + (r && typeof r.起きてる === 'boolean' ? '（パソコンの愛莉は ' + (r.起きてる ? '起きてる' : '寝てる') + '）' : '');
      }, function (e) { 結.textContent = '❌ つながらなかった（' + (e && e.message || e) + '）'; });
    };
    中.appendChild(見本);
    var 説 = document.createElement('div'); 説.className = 'kg-説';
    説.innerHTML = '<b>鍵は画面に出ない作りだよ。</b>宿のスマホ版がこの端末にしまった鍵を、この窓がそのまま使うの。<br>'
      + 'まだないときは、<b>Android の Chrome</b> で:<br>'
      + '1. 宿の本館（GAS のページ）を開く<br>2. ☰ → ⚙ 設定<br>3. 「④ 困ったとき・新しい版」の <b>📲 スマホ版に鍵</b><br>'
      + '4. 出てきた窓の <b>スマホ版を開く</b>（小窓アプリなら <b>小窓アプリで開く</b>）<br>5. この窓を開き直す<br>'
      + '<small>📲 はパソコンや小窓アプリの中では出ないよ。スマホ版で ⚙ → 🔑 端末の鍵 でも作れるよ。</small>';
    中.appendChild(説);
    var 消 = document.createElement('button'); 消.textContent = 'この窓だけの鍵を消す'; 消.className = 'kg-控え'; 中.appendChild(消);
    消.onclick = function () { 道具.鍵.消す(); 描く(); };
    var 閉 = document.createElement('button'); 閉.textContent = 'とじる'; 中.appendChild(閉);
    閉.onclick = function () { 窓.remove(); 窓 = null; };
    document.body.appendChild(窓);
  }
  道具.掲示板.聞く(道具.合図.鍵が変わった, function () { if (窓) 開く(); });
  道具.掲示板.聞く(道具.合図.見本が変わった, function () { if (窓) 開く(); });
});
