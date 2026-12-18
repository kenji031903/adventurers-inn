// 鍵とつながり（版8 12-18 ケンジ「鍵がちがうって」: 🔎 鍵の印（頭6字と字の数）を見せる。古い宿と新しい宿で同じ鍵か見くらべられる）
// 鍵とつながり（版7 12-18 ケンジ「新しい住所で見本のまま」: 🚪 宿の門を試す。門の答え（番号とわけ）を見せ、鍵が届いたらしまって開き直す。鍵の中身は見せない）
// 鍵とつながり（版6 12-18 ケンジ「パソコンで宿を開けない」: 📋 鍵を写す を足した。Cloudflare の秘密 YADO_KEY に一度しまえば、どの端末も宿の門から鍵をもらう）
// 鍵とつながり（版5: ⚙ 設定の1段に）
// 鍵とつながり（版4: 灰色の字の秒を出すかの切りかえ）
// 鍵とつながり（版3: ⏱ 速さを測る を足した。宿への往復とAIの返事を別々に秒で見せる）
// 鍵とつながり（版2: 見本で試す 入/切 を足した）: 鍵があるか・どこから来たかだけを見せる（鍵そのものは見せない）。☰ のメニューに置く
土台.塊を登録({ 名前: '鍵とつながり', 版: 'v8', 道具: ['鍵', '口', '知らせ', '掲示板', 'マイク', '設定'], 席: 'なし', 聞く: ['鍵が変わった', '見本が変わった'], 出す: [] }, function (道具) {
  // 版5: 自分の窓をやめて、⚙ 設定の窓の1段になった（設定は1つ）。段が見えるたびに描き直す
  var 段 = 道具.設定.置く({ 名前: '鍵とつながり', 絵: '🔑', 見えた: 開く }), 窓 = null;
  function 開く() {
    段.innerHTML = '';
    var 中 = document.createElement('div'); 中.className = 'kg-中'; 段.appendChild(中); 窓 = 中;
    var 今 = document.createElement('p'); 中.appendChild(今);
    var 見本 = document.createElement('button'); 
    function 描く() {
      今.textContent = (道具.鍵.ある() ? '✅ 鍵はあるよ（' + 道具.鍵.出どころ() + 'から）。中身は見せないよ' : '❌ 鍵がまだないよ')
        + (道具.鍵.見本か() ? '\n🧪 いまは見本で動いてるよ（返事は作りものの見本）' : '');
      見本.textContent = 道具.鍵.見本の入切() ? '🧪 見本で試す: 入（押すと切る）' : '🧪 見本で試す: 切（押すと入る）';
    }
    今.style.whiteSpace = 'pre-line';
    描く();
    var 印 = document.createElement('p'); 印.className = 'kg-説'; 中.appendChild(印);
    道具.鍵.印().then(function (x) { 印.textContent = x ? '🔎 鍵の印: ' + x + '（古い宿と新しい宿でこれが同じなら、同じ鍵）' : ''; }, function () { });
    見本.onclick = function () { 道具.鍵.見本にする(!道具.鍵.見本の入切()); 描く(); };
    var 試 = document.createElement('button'); 試.textContent = '📡 宿とつながるか試す'; 中.appendChild(試);
    var 結 = document.createElement('p'); 中.appendChild(結);
    試.onclick = function () {
      結.textContent = '試しているよ…';
      道具.口.呼ぶ(道具.道.引き出しを見る, { ids: [] }, { ms: 20000 }).then(function (r) {
        結.textContent = '✅ つながったよ' + (r && typeof r.起きてる === 'boolean' ? '（パソコンの愛莉は ' + (r.起きてる ? '起きてる' : '寝てる') + '）' : '');
      }, function (e) { 結.textContent = '❌ つながらなかった（' + (e && e.message || e) + '）'; });
    };
    var 測 = document.createElement('button'); 測.textContent = '⏱ 速さを測る'; 中.appendChild(測);
    var 秒札 = document.createElement('label'); 秒札.className = 'kg-説'; var 秒箱 = document.createElement('input'); 秒箱.type = 'checkbox';
    秒箱.checked = 道具.マイク.秒を出すか(); 秒箱.onchange = function () { 道具.マイク.秒を出すか(秒箱.checked); };
    秒札.appendChild(秒箱); 秒札.appendChild(document.createTextNode(' 灰色の字の下に、出るまでの秒を出す')); 中.appendChild(秒札);
    var 測結 = document.createElement('div'); 測結.className = 'kg-説'; 測結.style.whiteSpace = 'pre-line'; 測結.hidden = true; 中.appendChild(測結);
    // 宿への往復（軽い道）を3回 → AIのすぐの返事を1回。1回目と2回目の差が「冷えていた分」、AI と往復の差が「AIと宿の中の処理」
    測.onclick = function () {
      測.disabled = true; 測結.hidden = false; 測結.textContent = '測っているよ…（15秒ほど）';
      var 秒 = [], 始め;
      function 一回(道, d) { 始め = Date.now(); return 道具.口.呼ぶ(道, d, { ms: 40000 }).then(function (r) { 秒.push((Date.now() - 始め) / 1000); return r; }); }
      一回(道具.道.引き出しを見る, { ids: [] })
        .then(function () { return 一回(道具.道.引き出しを見る, { ids: [] }); })
        .then(function () { return 一回(道具.道.引き出しを見る, { ids: [] }); })
        .then(function () { return 一回(道具.道.すぐ話す, { 本文: '（速さの試し。「はい」とだけ返して）', 前: [], 宛先: '愛莉', 声: false }); })
        .then(function () {
          var 温 = Math.min(秒[1], 秒[2]), f = function (x) { return x.toFixed(1) + '秒'; };
          測結.textContent = '1回目の往復: ' + f(秒[0]) + '（冷えていた分 約' + f(Math.max(0, 秒[0] - 温)) + '）\n'
            + '温まった往復: ' + f(温) + '（鍵の確かめ＋行き帰り）\n'
            + 'AIのすぐの返事: ' + f(秒[3]) + '（そのうち AIと宿の中の処理 約' + f(Math.max(0, 秒[3] - 温)) + '）\n'
            + 'AIへの試しは1回だけ（ほんの少しだけ API を使うよ）';
        }, function (e) { 測結.textContent = '測れなかった（' + (e && e.message || e) + '）。そこまでの秒: ' + 秒.map(function (x) { return x.toFixed(1); }).join(' / '); })
        .then(function () { 測.disabled = false; });
    };
    中.appendChild(見本);
    if (!/github\.io$/.test(location.hostname)) {
      var 門 = document.createElement('button'); 門.textContent = '🚪 宿の門を試す（鍵をもらう）'; 中.appendChild(門);
      var 門結 = document.createElement('p'); 門結.className = 'kg-説'; 門結.style.whiteSpace = 'pre-line'; 中.appendChild(門結);
      門.onclick = function () {
        門結.textContent = '門に聞いているよ…';
        道具.鍵.門に聞く().then(function (r) { 門結.textContent = r; if (/^✅/.test(r)) setTimeout(function () { location.reload(); }, 900); }, function (e) { 門結.textContent = '❌ 門につながらない（' + (e && e.message || e) + '）'; });
      };
    }
    if (道具.鍵.ある()) {
      var 写 = document.createElement('button'); 写.textContent = '📋 鍵を写す（Cloudflare にしまう用）'; 中.appendChild(写);
      var 写結 = document.createElement('p'); 写結.className = 'kg-説'; 中.appendChild(写結);
      写.onclick = function () { 道具.鍵.写す().then(function () { 写結.textContent = '写したよ（画面には出してない）。Cloudflare の YADO_KEY に貼ったら、ほかのアプリには貼らないでね'; }, function (e) { 写結.textContent = '写せなかった（' + (e && e.message || e) + '）'; }); };
    }
    var 説 = document.createElement('div'); 説.className = 'kg-説';
    説.innerHTML = '<b>新しい住所（Cloudflare）では、鍵は宿の門から自動でもらうよ。</b>Cloudflare の秘密 YADO_KEY にしまってあれば、パソコンでもスマホでも、開いただけで本物になる。<br><br><b>鍵は画面に出ない作りだよ。</b>宿のスマホ版がこの端末にしまった鍵を、この窓がそのまま使うの。<br>'
      + 'まだないときは、<b>Android の Chrome</b> で:<br>'
      + '1. 宿の本館（GAS のページ）を開く<br>2. ☰ → ⚙ 設定<br>3. 「④ 困ったとき・新しい版」の <b>📲 スマホ版に鍵</b><br>'
      + '4. 出てきた窓の <b>スマホ版を開く</b>（小窓アプリなら <b>小窓アプリで開く</b>）<br>5. この窓を開き直す<br>'
      + '<small>📲 はパソコンや小窓アプリの中では出ないよ。スマホ版で ⚙ → 🔑 端末の鍵 でも作れるよ。</small>';
    中.appendChild(説);
    var 消 = document.createElement('button'); 消.textContent = 'この窓だけの鍵を消す'; 消.className = 'kg-控え'; 中.appendChild(消);
    消.onclick = function () { 道具.鍵.消す(); 描く(); };
  }
  道具.掲示板.聞く(道具.合図.鍵が変わった, function () { if (窓) 開く(); });
  道具.掲示板.聞く(道具.合図.見本が変わった, function () { if (窓) 開く(); });
});
