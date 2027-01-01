// 動く絵 版30（2027-01-02）: 景色の入った動画は 色を抜かずに そのまま出す
// 動く絵 版29（12-23 けんじ「一枚の立ち絵だけでいい」）: 着た絵(子) … 試着室で 止まった絵の服 を着せている間だけ、その絵の名（動く服・いつもの なら ''）。小部屋・秘密の部屋・朝の一枚 のセツナが、選んだ立ち絵のまま動画の服に戻らないように聞く、ただ1つの所
// 動く絵 版27（12-23 ケンジ「あの白い枠が原因かな、あいりの星空ドレスと同じで」）: 輪かくのすぐ外を囲んでいた細い白い線を、愛莉の星空ドレス5本と ミストの騎士の服4本から消した（元の動画に入っていた線。ふちの色だけを直し、服・動き・大きさは同じ）。
//   ・騎士の服は、歩く・話す＝愛莉の切り抜き、立つ・座る＝セツナの切り抜き を1つの服にまとめた。前に「-2」を着せて覚えている名は 新しい名 で読みかえる
// 動く絵 版21（12-23 ケンジ「動画を切り抜いて、宿の服にするまでのやつをマスコットメニューに追加しておいてほしい」）: 服の帳（絵/動く服/服の帳.json）に1行足すだけで、宿の服が増える。
//   ・パソコンの愛莉が切り抜いて足した服は「見てね」で届き、窓「動画を服にする」で 着せる を押すまで、試着室にも小窓にも出ない（決めは 揃え の 服の決め 1つ）
//   ・帳は開いた時に1回だけ聞く（変わっていなければ中身は来ない）。端末に控えて、次からは控えですぐ出す。変わったら 合図 服がふえた
// 動く絵 版20（12-23 ケンジが作り直した愛莉の5本）: 星空ドレス5本を新しい動画に替えた（くつの先まで・白いふち無し・2倍細かい）。寝る は行って戻る形で、つなぎ目が飛ばない。
//   セツナの寝る は、元の動画の下で布がまっすぐ終わっていたので、その下に布の続きを足して丸く閉じた（元の所は1画素も変えていない）
//   ・替えた物 … 中身を替えた動画の表。ここに1つ足せば、読む住所・端末の印・1こま目の名が まとめて新しくなる　・背 … 前より上下に広い動画を、体の大きさが変わらないように出す倍
// 動く絵 版19（12-22 ケンジ「なんかすごいことになってる」）: 動画が届くのに6秒より長くかかると、広間の子が2人に見えていた。
//   ・出す({出たら}) … 絵が出た瞬間に知らせる（時間で見切らない）　・重ねない台(箱, 印, 層の名) … 1人の子の動きを入れ替えるただ1つの所。いつも1つだけ見せる（広間・小部屋が使う）
// 動く絵 版17（12-22 ケンジ「動画の読み込みの速さをもっと速く」）: 家の動く服は、全部届くのを待たずに 届いた分から動かす（前は1〜4MBを受けとり終わるまで1こま目のまま待っていた）。
//   ・流す(): 1回の取りに行きで、届いた分を <video> に足しながら（MediaSource）、終わったら そのまま端末の倉にしまう（二重に読まない）。使えないブラウザ・途中で落ちた時は、前と同じ「全部届いてから」
//   ・細い回線で途中で止まらないよう、最後まで動き続けられる見込みが立ってから動き出す　・同じ動画を2か所で出す時は1回の取りに行きを分ける
//   ・大きい方を出す所で、ふだんの大きさが端末にあれば、それをすぐ出して、大きい方が届いたら続きから入れ替える（画質は前と同じ所に着く）
// 動く絵 版16（12-22 ケンジ「愛莉の星空ドレスだけ まだ粗がある」）: 星空ドレスを、別の切り抜き方で全部作り直した（足首の削れ・髪のすきまの白・手の欠け）。中身だけ替えたので、しまった古い動画を使わないよう 星空ドレスだけ印と1こま目の名を新しく
// 動く絵 版15（12-22 ケンジ「なおの椅子で休む動画、消しちゃっていいよ」）: 奈央・メイド服の 座る を出さない（外した表・整える）
// 動く絵 版14（12-22 ケンジ「みんな画質が荒いから良くしたい」）: 家の動く服を、いちばん大きい元の動画から作り直した（大きさ・なめらかさ・ふち）。
//   ・家の動く服は透明つきで余白も切ってあるので、描き写さず <video> をそのまま出す（前は高さ320・1秒15こまに落として描き写していた）
//   ・大きさは2つ。ふだんは 絵/動く服/（高さ約640）、大きく出す所（試着室・秘密の部屋）だけ 絵/動く服/大/（約960）。出す所の大きさ×画面の細かさで決め、要る方だけ読む
//   ・見えない間は止める。動き出したら入れ替え、読めなければ前の動きか1こま目のまま（少しおいて読み直す）
// 動く絵 版13（12-22 ケンジ「たまに立ち絵が出る。立ち絵は、立ち絵を選んだ時とか選ぶ場面だけ」）:
//   ・動画を待つ間に出すのは、立ち絵ではなく その動きの1こま目（絵/動き2_<子>_<服>_<ポーズ>.webp）。だから姿も服も変わらない
//   ・出す({前: 前の口}) … 新しい動きが出るまで前の動きを残し、出た瞬間に消す。動画が無い・読めない時も前の動きのまま（立ち絵にもどらない）
//   ・服の表をここ1か所に（前は 試着室・小部屋・広間・秘密の部屋 が別々に持っていた）。セツナの いつもの は動く姿
//   ・描く大きさは、出す所の大きさ×画面の細かさに合わせる（前はどこでも高さ320で、大きく出すと粗かった）
// 動く絵 版11（12-19）: 家の動く服は ?v=1219 を付けて読む（ブラウザが覚えた作り直し前の動画＝白い縁を使わない）
// 動く絵 版10（12-19 ケンジ「枠なしの方がいい」）: 星空ドレスの白い縁を落として作り直したので、端末の控えの鍵を新しくした（@3・切り3 など）
// 動く絵（版9: 家の動く服を透明つき webm に作り直したので、倉の鍵と測りの棚を替えた。星空ドレスは mp4 → webm）
// 動く絵（版8: 地が黒の動画は ふちからつながる真っ黒だけを抜く（奈央の黒髪・黒い服が抜けていた））
// 動く絵（版7: 中身(id) を1か所に。'gh:<名>' は宿の家（GitHub）の 絵/動く服/<名> から読む＝速い。それ以外は宿の引き出し（ドライブ）。鍵だけ渡せば 作る はいらない）
// 動く絵（版5: 先に読む を足した。描かずに動画だけ端末にしまっておく）
// 動く絵（版4: 見えない間は動画を止める（経験の帳 lu-078））
// 動く絵（版3: 絵のある所だけに切り詰める＝横長の動画でも子の背丈がそろう。切り方は端末にしまって次から最初から使う）
// 動く絵（版2: 前のこまを消してから描く（透明のある動画でこまが重なっていた）・はじめから透明のある動画は抜かない・止まった絵を確かに隠す）
// 動く絵（版1）: 背景が緑・黒などの一色の動画から、背景を抜いてループで出す、ただ1つの所（試着室も宿のマスコットもここを使う）。
// 動画そのものは 絵の倉 に置く（2回目からは端末の中から）。ここは「抜いて描く」だけ。
// 軽さの決まり: 描く大きさは高さ 320 まで（半分の大きさ）・1秒に15こま・見えていないときと画面が隠れたときは止める。
// 軽くする（html[data-軽く]）か動画がないときは、静止画だけを出す。
// 動く絵 版22（12-23 ケンジ「秘密の部屋、めちゃくちゃ重いかもしれない。急にスマホも熱くなる」）: 休む(true/false) … 動画を止めて待たせる。透明つきで 切らない 動画は、1こまずつ描き写さずに <video> をそのまま出す（スマホの動画の回路だけで動く）。
//   描き写す時も、次のこままで何もしない（前は1秒に60回起きていた）
// 版24（12-23 ケンジ「ミストが常に点滅」「重すぎたり」）: 布 … 立体の部屋では、透明な動画を 部屋の中に何枚も置かず、部屋の外で流して <canvas> に写す。
//   写し終わった絵は いつも残るので、くり返しの継ぎ目・入れ替え・読みこみ待ちで 消えない。みんなの写しは1つの刻みでまとめて（話す・歩く が いれば1秒24回、立つ・座る だけなら12回）。休ませた子は最後の絵のまま止まる
土台.塊を登録({ 名前: '動く絵', 版: 'v30', 道具: ['動く絵', '絵', 'しまう', '口', '掲示板'], 席: 'なし', 聞く: ['着替えた'], 出す: ['服がふえた'] }, function (道具) {
  var 高さの上 = 640, 間 = 1000 / 15, 頭を飛ばす = 0.3;
  var 決めた色 = { 緑: [0, 255, 0], 青: [0, 0, 255], マゼンタ: [255, 0, 255], 白: [255, 255, 255], 黒: [0, 0, 0] };
  function 軽いか() { return document.documentElement.hasAttribute('data-軽く'); }
  // 出す(親, o): o = {鍵, 作る（Blob を返す）, 抜く: '自動'|'緑'|'青'|'マゼンタ'|'白'|'黒', 静止画} → {止める}
  function 出す(親, o) {
    o = o || {};
    if (止め絵(o.鍵)) return 動画で出す(親, o);
    var 前 = o.前 || null, 口 = null, 出た = false, 静止 = 止め絵(o.鍵) || o.静止画;
    var 止めた = false, v = null, c = null, 時 = 0, 番 = 0, 針 = 0, 透明あり = null, 休 = false, そのまま = false, 見張り = null, 見える = true;
    var 全部 = !!o.切らない; // 12-23 近づく・踊る動画は はじめの8こまの外へ出るので、切らずに丸ごと出す
    var 切り = 全部 ? null : 道具.しまう.読む('切り4/' + o.鍵, null), 測り = null, 測った = 0;
    var 絵 = document.createElement('img'); 絵.className = '動-静止'; 絵.alt = ''; if (静止) 絵.src = 静止; 親.appendChild(絵);
    if (前) 絵.hidden = true; // 前の動きが出ている間は、そのまま残す
    // 出せた: 前の動きを消す。出せない: 前があれば前の動きのまま、なければ1こま目のまま
    function 前を消す() { if (前) { 前.消す(); 前 = null; } }
    function 消す() { 口.止める(); [c, 絵, v].forEach(function (e) { if (e && e.parentNode) e.parentNode.removeChild(e); }); 前を消す(); }
    var 作る = o.作る || (o.鍵 ? 服を読む(o.鍵) : null);
    if (!作る || 軽いか()) { 絵.hidden = false; 前を消す(); return (口 = { 止める: function () { 止めた = true; }, 消す: 消す, 休む: function () { }, 出たか: function () { return false; } }); }
    道具.絵.取る(倉の鍵(o.鍵), 作る).then(function (u) {
      if (止めた || !u) return;
      v = document.createElement('video'); v.muted = true; v.playsInline = true; v.loop = !o.一回; v.preload = 'auto'; v.src = u; // 一回: くり返さずに最後まで流して 終わったら()
      if (o.一回) v.addEventListener('ended', function () { if (!止めた && o.終わったら) o.終わったら(); });
      v.setAttribute('playsinline', ''); v.setAttribute('muted', '');
      v.addEventListener('loadeddata', function () {
        if (止めた) return;
        var W = v.videoWidth || 320, H = v.videoHeight || 320;
        if (!切り || 切り.W !== W || 切り.H !== H) { 切り = 全部 ? { x: 0, y: 0, w: W, h: H, W: W, H: H } : null; 測り = 全部 ? null : { x0: W, y0: H, x1: 0, y1: 0, W: W, H: H }; }
        c = document.createElement('canvas'); c.className = '動-絵';
        大きさ(); 親.appendChild(c);
        // 前の動きか1こま目が出ている間は、場所を取らずに重ねて待つ
        c.style.visibility = 'hidden'; c.style.position = 'absolute'; // 切り方を測る間は静止画のまま（大きさが跳ねないように）
        try { v.currentTime = 頭を飛ばす; } catch (e) { }
        var p = v.play(); if (p && p.catch) p.catch(function () { });
        番 = requestAnimationFrame(回す);
      });
    }, function () { });
    var x = null, 地色 = null;
    function 範() { return 切り || { x: 0, y: 0, w: v.videoWidth || 320, h: v.videoHeight || 320 }; }
    function 大きさ() { var r = 範(), 要る = (親.clientHeight || 320) * Math.min(3, window.devicePixelRatio || 1), 比 = Math.min(1, Math.min(高さの上, Math.max(320, 要る)) / r.h); c.width = Math.round(r.w * 比); c.height = Math.round(r.h * 比); x = null; }
    // 絵のある所（透けていない所）を、はじめの8こまで重ねて測る。上下左右に少しだけ余白
    function 測る(d, w, h) {
      var a = d.data, k = (測り.W / w);
      for (var yy = 0; yy < h; yy += 2) for (var xx = 0; xx < w; xx += 2) if (a[(yy * w + xx) * 4 + 3] > 40) {
        if (xx < 測り.x0) 測り.x0 = xx; if (xx > 測り.x1) 測り.x1 = xx; if (yy < 測り.y0) 測り.y0 = yy; if (yy > 測り.y1) 測り.y1 = yy;
      }
      if (++測った < 8) return;
      var r = null;
      if (測り.x1 > 測り.x0 && 測り.y1 > 測り.y0) {
        var pw = (測り.x1 - 測り.x0) * 0.04, ph = (測り.y1 - 測り.y0) * 0.02;
        var x0 = Math.max(0, (測り.x0 - pw) * k), y0 = Math.max(0, (測り.y0 - ph) * k), x1 = Math.min(測り.W, (測り.x1 + pw) * k), y1 = Math.min(測り.H, (測り.y1 + ph) * k);
        r = { x: Math.round(x0), y: Math.round(y0), w: Math.round(x1 - x0), h: Math.round(y1 - y0), W: 測り.W, H: 測り.H };
      }
      測り = null; 切り = r || { x: 0, y: 0, w: 0, h: 0, W: -1, H: -1 };
      if (r) { 道具.しまう.書く('切り4/' + o.鍵, r); 大きさ(); } else 切り = null;
      見せる();
    }
    function 見せる() { if (出た) return; 出た = true; var e = そのまま ? v : c; e.style.visibility = ''; e.style.position = ''; 絵.hidden = true; 前を消す(); if (o.出たら) o.出たら(); }
    // 透明つきで切らない動画: <video> をそのまま出す
    function 動画に替える() {
      そのまま = true; v.className = '動-絵'; 親.appendChild(v); if (c.parentNode) c.parentNode.removeChild(c);
      if (window.IntersectionObserver) { 見張り = new IntersectionObserver(function (l) { 見える = l[l.length - 1].isIntersecting; 流す止める(); }); 見張り.observe(v); }
      document.addEventListener('visibilitychange', 流す止める); 見せる();
    }
    function 流す止める() {
      if (止めた || !v) return;
      if (休 || !見える || document.hidden) { if (!v.paused) v.pause(); } else if (v.paused && !v.ended) { var q = v.play(); if (q && q.catch) q.catch(function () { }); }
    }
    function 回す(t) { if (止めた) return; var 待 = 一こま(t); if (!そのまま && !止めた) 針 = setTimeout(function () { 番 = requestAnimationFrame(回す); }, 待 == null ? 間 - 12 : 待); }
    function 一こま(t) {
      // 経験の帳 lu-078: 見えない間は動画も止める（閉じた後も裏で回り続けて重かった）。見えたらまた回す
      if (休 || document.hidden || !c.isConnected || !c.offsetParent) { if (!v.paused) try { v.pause(); } catch (e) { } return 400; }
      if (v.paused && !v.ended && !測り) { var q = v.play(); if (q && q.catch) q.catch(function () { }); }
      if (t - 時 < 間 - 6) return 0;
      時 = t;
      if (!o.一回 && v.duration && v.currentTime > v.duration - 0.06) { try { v.currentTime = 頭を飛ばす; } catch (e) { } }
      if (!x) x = c.getContext('2d', { willReadFrequently: true });
      var r = 範();
      x.clearRect(0, 0, c.width, c.height);
      x.drawImage(v, r.x, r.y, r.w, r.h, 0, 0, c.width, c.height);
      if (透明あり === true && !測り) { if (!出た && (v.readyState || 0) >= 2) 見せる(); return; }
      var d; try { d = x.getImageData(0, 0, c.width, c.height); } catch (e) { return; }
      // はじめのこまで、四すみがもう透明なら（透明つきの動画）抜かない（切ったあとは四すみで見ない）
      // 12-19（ケンジ「ミストだけ、スマホで黒いまま」）: スマホでは はじめのこまがまだ描けていない（全部透明）ことがあり、それを「透明つきの動画」と見まちがえて覚えていた。
      //   こまが描けて（readyState 2 以上・どこかに色がある）から決める
      if (透明あり === null && (!切り || 全部)) { if ((v.readyState || 0) < 2) return; var 色あり = false, dd = d.data; for (var q2 = 3; q2 < dd.length; q2 += 4 * 97) if (dd[q2] > 16) { 色あり = true; break; } if (!色あり) return; }
      if (透明あり === null) { var a = d.data, w = c.width, h = c.height; 透明あり = !!切り && !全部 ? (道具.しまう.読む('透明4/' + o.鍵, false) === true) : (a[3] < 16 && a[(w - 1) * 4 + 3] < 16 && a[((h - 1) * w) * 4 + 3] < 16 && a[((h - 1) * w + w - 1) * 4 + 3] < 16); if (!切り || 全部) 道具.しまう.書く('透明4/' + o.鍵, 透明あり); }
      if (透明あり && 全部 && (v.readyState || 0) >= 2) { 動画に替える(); return; }
      if (!透明あり && 全部 && !o.抜く && !地色 && (v.readyState || 0) >= 2 && 景色か(d.data, c.width, c.height)) { 動画に替える(); return; } // 景色の入った動画は 色を抜かずに そのまま流す
      if (!透明あり) { if (!o.抜く || o.抜く === '自動') { if (!地色) 地色 = 切り && !全部 ? 道具.しまう.読む('地色4/' + o.鍵, null) : null; if (!地色) { 地色 = 四すみの色(d.data, c.width, c.height); 道具.しまう.書く('地色4/' + o.鍵, 地色); } } 抜く(d.data, c.width, c.height, 地色 || o.抜く); x.putImageData(d, 0, 0); }
      if (測り) 測る(d, c.width, c.height); else if (!出た && (v.readyState || 0) >= 2) 見せる();
    }
    return (口 = { 消す: 消す, 出たか: function () { return 出た; }, 休む: function (b) { 休 = !!b; if (そのまま) 流す止める(); }, 映: function () { return v; }, 止める: function () { 止めた = true; cancelAnimationFrame(番); clearTimeout(針); if (見張り) 見張り.disconnect(); document.removeEventListener('visibilitychange', 流す止める); if (v) { try { v.pause(); } catch (e) { } v.removeAttribute('src'); try { v.load(); } catch (e) { } } if (前) 前.止める(); } }); // load で 動画の回路を手放す
  }
  // 版19: 重ねない台(箱, 印, 層の名) … 1人の子の動きを入れ替える台。見えるのは いつも1つだけ
  //   替える(ポ, 鍵, 出たら): 新しい動きの絵が出た瞬間に、前の動きを消して 印 に data-動く を付ける（下の止まった絵が隠れる）。それまでは今見えているもののまま
  //   何秒遅れて届いても同じ。続けて替えた時は、あとから届いた古い動きは出さずに捨てる
  function 重ねない台(箱, 印, 層の名, 布か) {
    var 今 = null, 待ち = [], 番 = 0, 休 = false;
    function 捨てる(q) { try { if (q.描き) q.描き.止める(); } catch (e) { } if (q.層.parentNode) q.層.parentNode.removeChild(q.層); }
    return {
      替える: function (ポ, 鍵, 出たら) {
        var q = { 番: ++番, 描き: null, 層: document.createElement('div') }; q.層.className = 層の名; q.層.setAttribute('data-ポ', ポ); 箱.appendChild(q.層);
        待ち.push(q); while (待ち.length > 2) 捨てる(待ち.shift()); // 読みかけは2つまで（続けて替わっても ためない）
        q.描き = 出す(q.層, { 鍵: 鍵, 布: typeof 布か === 'function' && 布か(), 速い: ポ === '話す' || ポ === '歩く', 出たら: function () {
          if (待ち.indexOf(q) < 0) return;
          if (q.番 !== 番) { 待ち.splice(待ち.indexOf(q), 1); setTimeout(function () { 捨てる(q); }, 0); q.層.style.display = 'none'; return; } // もう次の動きに替わっている
          待ち.forEach(function (w) { if (w !== q) 捨てる(w); }); 待ち = [];
          if (今) 捨てる(今); 今 = q; 印.setAttribute('data-動く', ''); if (休 && q.描き && q.描き.休む) q.描き.休む(true); if (出たら) 出たら();
        } });
      },
      空に: function () { 番++; 待ち.forEach(捨てる); 待ち = []; if (今) 捨てる(今); 今 = null; 印.removeAttribute('data-動く'); },
      休む: function (b) { 休 = !!b; if (今 && 今.描き && 今.描き.休む) 今.描き.休む(休); }, // 見えている動きだけを止める（読みかけの動きは、出てから止まる）
      出ているか: function () { return !!今 && 今.番 === 番; }
    };
  }
  // 版24: 布の写し。動いている布だけを、まとめて1回で描く
  var 布たち = [], 写しの針 = 0;
  var 写しは外 = false; // 版26: 写しを任せる(true) … 刻みを使う塊が持つ（部屋の歩きや空と同じ瞬間に描く）。返りの fn を呼ぶと1回写し、動いている布があるかを返す
  var 外を起こす = null; // 版28: 写しを任せる(true, 起こす) … 刻みが止まっている時に、新しい動く絵が出たら 起こす() で知らせる（秘密の部屋の子が 1こま目のまま止まらないように）
  function 写しを任せる(b, 起こす) { 写しは外 = !!b; 外を起こす = b && 起こす || null; if (!b) 写しを起こす(); return function () { var 動 = 0; 布たち.forEach(function (n) { if (n.動くか()) { 動 = Math.max(動, n.速い ? 2 : 1); n.描く(); } }); return 動; }; }
  var 写しの前 = 0;
  function 写しを起こす() { if (写しは外) { if (外を起こす) 外を起こす(); return; } if (!写しの針) 写しの針 = setTimeout(function () { requestAnimationFrame(写す); }, Math.max(4, (布たち.some(function (n) { return n.速い && n.動くか(); }) ? 28 : 76) - (performance.now() - 写しの前))); }
  function 写す(t) { 写しの針 = 0; 写しの前 = t || performance.now(); if (document.hidden || 写しは外) return; var 動 = false; 布たち.forEach(function (n) { if (n.動くか()) { 動 = true; n.描く(); } }); if (動) 写しを起こす(); }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) 写しを起こす(); });
  // 版25（12-23 けんじ「スマホのバッテリー消費が急激に上がった」「全力で軽くできるとこ考えてほしい」）: 詰め … 色を上・透明の濃さを下に並べた ふつうの動画（絵/動く服/詰/、作るのは 道具/詰める.js）。
  //   透明つきの webm は スマホの動画の回路が使えず、色と透明の2枚を ずっと計算でほどいていた。詰めは 回路がほどき、合わせるのは絵の回路。絵の大きさ・こま数・色は同じ
  //   ・合わせ機 … WebGL は宿じゅうで1つ。使えない端末・こわれた時・詰めの無い服は、これまでの透明つき webm のまま
  //   ・描くのは 新しいこまが来た時だけ、みんな同じ瞬間に（子ごとにばらばらに描くと、画面の描き替えが その数だけ増える）
  var 詰帳 = 道具.しまう.読む('詰帳', null), 詰の約束 = fetch(encodeURI('絵/動く服/詰/帳.json')).then(function (r) { return r.ok ? r.json() : {}; }).then(function (j) { 詰帳 = j || {}; 道具.しまう.書く('詰帳', 詰帳); }, function () { if (!詰帳) 詰帳 = {}; });
  function 詰の(鍵) { var m = /^gh:(.+)\.webm$/.exec(String(新しい名(鍵))), x = m && 詰帳 && 詰帳[m[1]]; return x ? { 名: m[1], 印: x[0], こま: x[1] || 24, 大: !!x[2] } : null; }
  var 機 = null, 機だめ = 道具.しまう.読む('合わせ', '自') === '切', 機の回 = 0;
  function 合わせ機() {
    if (機 || 機だめ) return 機;
    try {
      var c = document.createElement('canvas'), 強 = 道具.しまう.読む('合わせ', '自') === '入', g = c.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'low-power', failIfMajorPerformanceCaveat: !強 });
      if (!g) { 機だめ = true; return null; }
      var 名札 = g.getExtension('WEBGL_debug_renderer_info'), 絵の回路 = String(g.getParameter(名札 ? 名札.UNMASKED_RENDERER_WEBGL : g.RENDERER)); if (!強 && /swiftshader|llvmpipe|software/i.test(絵の回路)) { 機だめ = true; return null; } // 絵の回路が無い端末では、合わせるほうが重い
      var 段 = function (t, 文) { var o = g.createShader(t); g.shaderSource(o, 文); g.compileShader(o); return o; }, p = g.createProgram();
      g.attachShader(p, 段(g.VERTEX_SHADER, 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'));
      g.attachShader(p, 段(g.FRAGMENT_SHADER, 'precision highp float;varying vec2 v;uniform sampler2D t;uniform float h;void main(){float y=clamp(v.y,h,1.-h)*.5;vec3 c=texture2D(t,vec2(v.x,y)).rgb;float a=clamp((texture2D(t,vec2(v.x,y+.5)).g-.012)/.98,0.,1.);gl_FragColor=vec4(min(c,vec3(a)),a);}'));
      g.bindAttribLocation(p, 0, 'a'); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) { 機だめ = true; return null; } g.useProgram(p);
      g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
      g.bindTexture(g.TEXTURE_2D, g.createTexture()); [g.TEXTURE_MIN_FILTER, g.TEXTURE_MAG_FILTER].forEach(function (k) { g.texParameteri(g.TEXTURE_2D, k, g.LINEAR); }); [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T].forEach(function (k) { g.texParameteri(g.TEXTURE_2D, k, g.CLAMP_TO_EDGE); });
      c.addEventListener('webglcontextlost', function (e) { e.preventDefault(); if (機 === 我) 機 = null; if (++機の回 > 2) 機だめ = true; });
      var 縁 = g.getUniformLocation(p, 'h'), 確か = false, 計 = 0, 枚 = 0, 我 = {
        // 動画の今のこまを、透明に直して 筆（2D）へ。はじめの1回だけ、本当に透明に抜けているかを見る
        描く: function (v, 筆, w, h) {
          var 始 = performance.now();
          if (c.width < w || c.height < h) { c.width = Math.max(c.width, w); c.height = Math.max(c.height, h); }
          g.viewport(0, 0, w, h); g.uniform1f(縁, 1 / v.videoHeight); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, v); g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
          if (!確か) { var a = new Uint8Array(w * h * 4), 濃 = 0, 透 = 0; g.readPixels(0, 0, w, h, g.RGBA, g.UNSIGNED_BYTE, a); for (var i = 3; i < a.length; i += 4 * 37) { if (a[i] > 230) 濃++; else if (a[i] < 12) 透++; } var 全 = a.length / 148; if (濃 < 全 * .02 || 透 < 全 * .05 || g.getError()) { 機だめ = true; 機 = null; return false; } 確か = true; }
          筆.clearRect(0, 0, w, h); 筆.drawImage(c, 0, c.height - h, w, h, 0, 0, w, h);
          計 += performance.now() - 始; if (++枚 === 90) { if (!強 && 計 / 枚 > 9) { 機だめ = true; 機 = null; return false; } 計 = 枚 = 0; } return true; // 1こまに9ミリ秒より かかる端末では、これまでの形にもどす
        } };
      return (機 = 我);
    } catch (e) { 機だめ = true; 機 = null; return null; }
  }
  // 版14: 家の動く服（透明つき・切ってある）。<video> をそのまま出す（詰めがあれば 上の 合わせ機 で <canvas> に）
  var 中の高さ = 640;
  function 動画で出す(親, o) {
    var 前 = o.前 || null, 止めた = false, 出た = false, v = null, 替え = null, 見張り = null, 見える = true, 回 = 0, 針 = 0, 休 = false;
    var 大 = (親.clientHeight || 0) * (window.devicePixelRatio || 1) > 中の高さ * 1.15;
    if (getComputedStyle(親).position === 'static') 親.style.position = 'relative';
    var 背 = (替えた(o.鍵) || [])[2] || 1; if (背 !== 1) 親.style.setProperty('--背', 背); else 親.style.removeProperty('--背');
    var 絵 = document.createElement('img'); 絵.className = '動-静止'; 絵.alt = ''; 絵.src = 止め絵(o.鍵); 絵.hidden = !!前; 親.appendChild(絵); // 前の動きがあれば残し、なければ その動きの1こま目
    function 前を消す() { if (前) { 前.消す(); 前 = null; } }
    var 詰 = null; // 詰め（読む の時に決まる）
    var 布 = null, 筆 = null, 写した時 = -1, 写し = null; function 写しにする() { if (!写し) 写し = { 速い: !!o.速い || !o.布, 動くか: function () { return 出た && !!v && !v.paused; }, 描く: 布に描く }; }
    if (o.布) 写しにする();
    function 布に描く() {
      if (!v || v.readyState < 2) return false; var 番 = 詰 ? Math.floor(v.currentTime * 詰.こま + .02) : v.currentTime; if (番 === 写した時) return false;
      var 高 = 詰 ? v.videoHeight / 2 : v.videoHeight; if (詰 && !合わせ機()) { 詰をやめる(); return false; } 写した時 = 番;
      if (!布) { 布 = document.createElement('canvas'); 布.className = '動-絵'; var 見た高 = 親.getBoundingClientRect().height * Math.min(3, window.devicePixelRatio || 1) * 1.25, 比 = o.布 && o.布 !== '全' ? Math.min(1, Math.max(300, 見た高) / (高 || 1)) : 1; 布.width = Math.round(v.videoWidth * 比); 布.height = Math.round(高 * 比); 筆 = 布.getContext('2d'); 親.appendChild(布); }
      if (詰) { try { if (合わせ機().描く(v, 筆, 布.width, 布.height)) return true; } catch (e) { 機だめ = true; 機 = null; } 詰をやめる(); return false; }
      筆.clearRect(0, 0, 布.width, 布.height); 筆.drawImage(v, 0, 0, 布.width, 布.height); return true;
    }
    // 合わせられない端末だった: 透明つきの webm で出し直す（出ている絵は、出るまで残す）
    function 詰をやめる() { if (!詰) return; 詰 = null; var w = v; v = null; if (布 && 布.parentNode) { var 古い布 = 布; setTimeout(function () { if (古い布.parentNode) 古い布.parentNode.removeChild(古い布); }, 1500); } 布 = null; if (!o.布) { 布たち = 布たち.filter(function (n) { return n !== 写し; }); 写し = null; } 片づける(w); if (替え) { 片づける(替え); 替え = null; } 出た = false; 写した時 = -1; 読む(大); }
    function 見せる() { if (出た || 止めた) return; if (写し) { if (!布に描く() && !布) { 針 = setTimeout(見せる, 60); return; } if (布たち.indexOf(写し) < 0) 布たち.push(写し); 写しを起こす(); } 出た = true; v.style.position = ''; v.style.opacity = ''; 絵.hidden = true; 前を消す(); if (o.出たら) o.出たら(); }
    function 回す() {
      if (止めた || !v) return;
      if (休 || !見える || document.hidden) { if (!v.paused) v.pause(); return; }
      if (v.paused && !v.__待つ) { var p = v.play(); if (p && p.catch) p.catch(function () { }); }
      if (写し) 写しを起こす();
    }
    // 1本の <video> を作って重ね、動き出したら前のものと入れ替える。元 = 端末の中の住所か、流れ（流す の返り）
    function 置く(元, 大きい, 続き) {
      if (止めた) return;
      var w = document.createElement('video'), 前の = v; w.className = '動-絵'; w.muted = true; w.playsInline = true; w.loop = true; w.preload = 'auto'; w.setAttribute('muted', ''); w.setAttribute('playsinline', ''); w.disablePictureInPicture = true;
      w.style.position = 'absolute'; w.style.opacity = '0'; // 動き出すまでは見えないまま重ねて待つ（場所を取らない）
      if (前の && 出た) 替え = w; else { if (前の) 片づける(前の); v = w; }
      function 出す時() {
        if (止めた || (v !== w && 替え !== w)) return;
        if (替え === w) { 替え = null; w.style.position = ''; w.style.opacity = ''; v = w; 見張る(w); 片づける(前の); } else 見せる();
      }
      w.addEventListener('playing', function () { if (w.requestVideoFrameCallback) w.requestVideoFrameCallback(出す時); setTimeout(出す時, w.requestVideoFrameCallback ? 250 : 60); }, { once: true });
      w.addEventListener('error', function () { if (!w.getAttribute('src')) return; if (替え === w) { 替え = null; 片づける(w); return; } if (v !== w || 止めた) return; if (!出た) return だめ(大きい); 立て直す(w, 大きい); }, { once: true });
      if (typeof 元 === 'string') { w.src = 元; if (続き) w.addEventListener('loadedmetadata', function () { try { w.currentTime = 前の.currentTime % (w.duration || 1); } catch (e) { } }, { once: true }); }
      else { w.__待つ = true; w.__放す = 元.つなぐ(w, function () { w.__待つ = false; 回す(); }); }
      if (!写し) 親.appendChild(w);
      if (替え === w) { var q = w.play(); if (q && q.catch) q.catch(function () { }); } else { 見張る(w); 回す(); }
    }
    // 動き出したあとに流れが切れた（電波が切れた など）: 1こま目に戻して、全部を読み直してから入れ替える
    function 立て直す(w, 大きい) {
      var 名 = 倉名(大きい); if (typeof 流しだめ[名] === 'number' && 流しだめ[名] > 3) return; 流しだめ[名] = (流しだめ[名] || 0) + 1; 絵.hidden = false; 出た = false;
      針 = setTimeout(function () { if (!止めた) 道具.絵.取る(名, 読み(大きい)).then(function (u) { if (u && !止めた) 置く(u, 大きい); }, function () { 立て直す(w, 大きい); }); }, 1500);
    }
    function 見張る(w) { if (!window.IntersectionObserver) return; if (見張り) 見張り.disconnect(); 見張り = new IntersectionObserver(function (l) { 見える = l[l.length - 1].isIntersecting; 回す(); }); 見張り.observe(写し ? 親 : w); }
    function 片づける(w) { if (!w) return; if (w.__放す) w.__放す(); try { w.pause(); } catch (e) { } w.removeAttribute('src'); try { w.load(); } catch (e) { } if (w.parentNode) w.parentNode.removeChild(w); }
    function 倉名(大きい) { return 詰の倉(o.鍵, 大きい, 詰); }
    function 読み(大きい) { return 詰 ? 詰を読む(詰, 大きい) : 服を読む(o.鍵, 大きい); }
    function 読む(大きい) {
      if (止めた) return;
      if (!詰帳) { 詰の約束.then(function () { 読む(大きい); }); return; }
      if (!詰 && !詰だめ[o.鍵] && 合わせ機()) { 詰 = 詰の(o.鍵); if (詰) 写しにする(); }
      if (詰 && !詰.大) 大きい = false;
      var 鍵 = 倉名(大きい);
      道具.絵.あるなら(鍵).then(function (u) {
        if (止めた) return; if (u) return 置く(u, 大きい);
        if (!大きい || 出た) return 届ける();
        return 道具.絵.あるなら(倉名(false)).then(function (小) { // ふだんの大きさがあれば、先にそれで動かす
          if (止めた) return; if (!小) return 届ける();
          置く(小, false);
          道具.絵.取る(鍵, 読み(true)).then(function (大u) { if (大u && !止めた) 置く(大u, true, true); }, function () { });
        });
      }).catch(function () { だめ(大きい); });
      function 届ける() { var 流 = 流す(o.鍵, 大きい, 詰); if (流) return 置く(流, 大きい); 道具.絵.取る(鍵, 読み(大きい)).then(function (u) { if (u) 置く(u, 大きい); else だめ(大きい); }, function () { だめ(大きい); }); }
    }
    function だめ(大きい) { if (止めた || 出た) return; 流しだめ[倉名(大きい)] = 1; if (大きい) return 読む(false); if (詰 && 回 >= 1) { 詰だめ[o.鍵] = 1; 詰をやめる(); return; } if (++回 < 4) 針 = setTimeout(function () { 読む(大); }, 回 * 5000); }
    function 触った() { if (v && v.paused) 回す(); } // 省電力などで動き出せなかった時は、次に触った時に
    function 止める() { if (止めた) return; 止めた = true; if (写し) 布たち = 布たち.filter(function (n) { return n !== 写し; }); clearTimeout(針); if (見張り) 見張り.disconnect(); document.removeEventListener('visibilitychange', 回す); document.removeEventListener('pointerdown', 触った); [v, 替え].forEach(function (w) { if (!w) return; if (w.__放す) w.__放す(); try { w.pause(); } catch (e) { } w.removeAttribute('src'); try { w.load(); } catch (e) { } }); if (前) 前.止める(); }
    function 消す() { 止める(); [v, 替え, 絵, 布].forEach(function (e) { if (e && e.parentNode) e.parentNode.removeChild(e); }); 前を消す(); }
    if (軽いか()) { 絵.hidden = false; 前を消す(); } else { document.addEventListener('visibilitychange', 回す); document.addEventListener('pointerdown', 触った, { passive: true }); 読む(大); }
    return { 止める: 止める, 消す: 消す, 休む: function (b) { 休 = !!b; 回す(); }, 映: function () { return v; }, 出たか: function () { return 出た; } };
  }
  var 詰だめ = {};
  function 詰の住所(詰, 大きい) { return encodeURI('絵/動く服/詰/' + (大きい && 詰.大 ? '大/' : '') + 詰.名 + '.mp4') + '?v=' + 詰.印; }
  function 詰の倉(鍵, 大きい, 詰) { return (詰 ? '動く絵/詰/' + 詰.名 + '@' + 詰.印 : 倉の鍵(鍵)) + (大きい ? '大' : ''); }
  function 詰を読む(詰, 大きい) { return function () { return fetch(詰の住所(詰, 大きい)).then(function (r) { return r.ok ? r.blob() : null; }); }; }
  // 版16: 流す(鍵, 大きい) → {つなぐ(video, 動いてよい) → 放す()} か null（このブラウザではできない・前にだめだった）
  //   1回の fetch を みんなで分ける。届いた分はためておき、後からつないだ <video> には頭から渡す。全部届いたら 絵の倉 へ
  var 流れ中 = {}, 流しだめ = {}, 流す型 = 'video/webm; codecs="vp9"', 詰の型 = 'video/mp4; codecs="avc1.640032"';
  function 流せるか(型) { try { return typeof MediaSource === 'function' && MediaSource.isTypeSupported(型) && typeof ReadableStream === 'function'; } catch (e) { return false; } }
  function 流す(鍵, 大きい, 詰) {
    var 名 = 詰の倉(鍵, 大きい, 詰), 型 = 詰 ? 詰の型 : 流す型;
    if (流しだめ[名] || !流せるか(型)) return null;
    if (流れ中[名]) return 流れ中[名];
    var 片 = [], 来た = 0, 全 = 0, 終 = false, 誤 = null, 客 = [], 始め = Date.now(), 頭の量 = 0, 止め = typeof AbortController === 'function' ? new AbortController() : null;
    function 知らせる() { 客.slice().forEach(function (f) { f(); }); }
    function おわる(e) { 誤 = e || null; 終 = true; if (流れ中[名] === 我) delete 流れ中[名]; 知らせる(); }
    var 我 = 流れ中[名] = {
      つなぐ: function (v, 動いてよい) {
        var ms = new MediaSource(), u = URL.createObjectURL(ms), sb = null, i = 0, 放した = false, 動いた = false;
        function 動けるか() { // 届く速さから、動かし始めても最後まで追いつかれないと見込めるか
          if (動いた || 放した || !(v.duration > 0) || v.readyState < 2) return;
          var 秒 = (Date.now() - 始め) / 1000, 残り秒 = 終 ? 0 : 全 && 来た - 頭の量 > 32768 ? (全 - 来た) / ((来た - 頭の量) / Math.max(0.02, 秒)) : 1e9;
          if (残り秒 > v.duration * 0.9) return;
          動いた = true; 動いてよい();
        }
        function 足す() {
          if (放した || !sb || sb.updating || ms.readyState !== 'open') return;
          if (誤) { try { ms.endOfStream('network'); } catch (e) { } return; }
          if (i < 片.length) { try { sb.appendBuffer(片[i++]); } catch (e) { 誤 = e; try { ms.endOfStream('decode'); } catch (x) { } } return; }
          if (終) try { ms.endOfStream(); } catch (e) { }
          動けるか();
        }
        ms.addEventListener('sourceopen', function () { if (放した || sb) return; try { sb = ms.addSourceBuffer(型); } catch (e) { return; } sb.addEventListener('updateend', function () { 動けるか(); 足す(); }); 足す(); });
        v.addEventListener('loadeddata', 動けるか); 客.push(足す); v.src = u;
        return function () { if (放した) return; 放した = true; URL.revokeObjectURL(u); 客 = 客.filter(function (f) { return f !== 足す; }); if (!客.length && !終 && 全 && 来た < 全 * 0.6 && 止め) 止め.abort(); }; // もう誰も見ていなくて まだ半分なら、通信をやめる
      }
    };
    // 宿を開いてすぐは、部屋の絵と1こま目を先に通す（動画は後ろの順番）
    fetch(詰 ? 詰の住所(詰, 大きい) : 服の住所(鍵, 大きい), { signal: 止め ? 止め.signal : undefined, priority: performance.now() < 6000 ? 'low' : 'auto' }).then(function (r) {
      if (!r.ok || !r.body) throw new Error('動く服 ' + r.status);
      全 = r.headers.get('content-encoding') ? 0 : +r.headers.get('content-length') || 0; var 読み手 = r.body.getReader();
      return (function 次() { return 読み手.read().then(function (x) { if (x.done) return; if (!片.length) { 始め = Date.now(); 頭の量 = x.value.length; } 片.push(x.value); 来た += x.value.length; 知らせる(); return 次(); }); })();
    }).then(function () {
      if (全 && 来た !== 全) throw new Error('途中で切れた');
      道具.絵.取る(名, function () { return new Blob(片, { type: 詰 ? 'video/mp4' : 'video/webm' }); }).catch(function () { }); おわる();
    }).catch(function (e) { おわる(e || new Error('途中で切れた')); });
    return 我;
  }
  function 四すみの色(a, w, h) { var s = [0, 0, 0], q = [0, (w - 1) * 4, (h - 1) * w * 4, ((h - 1) * w + w - 1) * 4]; q.forEach(function (i) { s[0] += a[i]; s[1] += a[i + 1]; s[2] += a[i + 2]; }); return [s[0] / 4, s[1] / 4, s[2] / 4]; }
  // ふち（上と、左右の上7割）が1色でなければ 景色の入った動画とみる（1色の地の動画だけ 色を抜く）
  function 景色か(a, w, h) {
    var k = [0, 1, 2].map(function (i) { return (a[i] + a[(w - 1) * 4 + i]) / 2; }), 全 = 0, 遠 = 0;
    function 見(x, y) { var i = (y * w + x) * 4, r = a[i] - k[0], g = a[i + 1] - k[1], b = a[i + 2] - k[2]; 全++; if (r * r + g * g + b * b > 1600) 遠++; }
    for (var x = 0; x < w; x += 4) 見(x, 0); for (var y = 0; y < h * .7; y += 4) { 見(0, y); 見(w - 1, y); }
    return 遠 > 全 * .2;
  }
  // 背景の色を見つけて透明にする（自動は四すみの色）。縁はやわらかく
  function 抜く(a, w, h, 色名) {
    var k = Array.isArray(色名) ? 色名 : 決めた色[色名];
    if (!k) k = 四すみの色(a, w, h);
    if (Math.max(k[0], k[1], k[2]) < 24) return 黒を抜く(a, w, h, k);
    var 内 = 60 * 60, 外 = 120 * 120;
    for (var i = 0; i < a.length; i += 4) {
      var r = a[i] - k[0], g = a[i + 1] - k[1], b = a[i + 2] - k[2], d = r * r + g * g + b * b;
      if (d < 内) a[i + 3] = 0; else if (d < 外) a[i + 3] = Math.round(255 * (d - 内) / (外 - 内));
    }
  }
  // 版8（12-19 ケンジ「奈央のモーションが、黒髪だから真っ黒。メイド服も下着も」）: 地が黒の動画は、色の近さだけで抜くと
  //   黒髪・黒い服・ストッキングまで抜けていた。黒の地は「ふちからつながっている、ほぼ真っ黒（差10まで）」だけを抜き、
  //   その隣の暗い所（差28まで）だけを少し透かす。体の中の黒はつながっていないので残る（ドライブの服にも効く）
  function 黒を抜く(a, w, h, k) {
    var n = w * h, 差 = new Uint8Array(n), 地 = new Uint8Array(n), 積 = new Int32Array(n), 上 = 0, i, j;
    for (i = 0; i < n; i++) { j = i * 4; 差[i] = Math.min(255, Math.max(Math.abs(a[j] - k[0]), Math.abs(a[j + 1] - k[1]), Math.abs(a[j + 2] - k[2]))); }
    function 押す(p) { if (!地[p] && 差[p] <= 10) { 地[p] = 1; 積[上++] = p; } }
    for (i = 0; i < w; i++) { 押す(i); 押す((h - 1) * w + i); }
    for (i = 0; i < h; i++) { 押す(i * w); 押す(i * w + w - 1); }
    while (上) { var p = 積[--上], x = p % w; if (x > 0) 押す(p - 1); if (x < w - 1) 押す(p + 1); if (p >= w) 押す(p - w); if (p < n - w) 押す(p + w); }
    for (i = 0; i < n; i++) {
      if (地[i]) { a[i * 4 + 3] = 0; continue; }
      if (差[i] >= 28) continue;
      var x2 = i % w, 隣 = (x2 > 0 && 地[i - 1]) || (x2 < w - 1 && 地[i + 1]) || (i >= w && 地[i - w]) || (i < n - w && 地[i + w]);
      if (隣) a[i * 4 + 3] = Math.round(255 * (差[i] - 10) / 18);
    }
  }
  // 版5: 先に読む(鍵, 作る) … 描かずに、動画だけ 絵の倉 に入れておく（試着室が次に押されそうな服を前もって読む）。倉の鍵の付け方はここだけ
  function 先に読む(鍵, 作る) { if (!鍵 || 止め絵(鍵)) return Promise.resolve(null); if (typeof 作る !== 'function') 作る = 服を読む(鍵); return 道具.絵.取る(倉の鍵(鍵), 作る).catch(function () { return null; }); }
  // 版6（12-18 ケンジ「着せ替えたら、みんなの部屋でも変わる」）: 一枚(鍵, 作る?) … 動く服から、背景を抜いて絵のある所だけに切った止まった絵を1枚つくる。
  //   部屋の子は動画を回さず、この1枚だけを出す（軽さ）。1枚は 絵の倉 にしまうので、2回目からはすぐ。作る を渡さなければ 宿の 動く服の中身 から読む
  // 版7: 動く服の中身を読むのは、ここだけ（試着室・マスコット・部屋の子は 鍵 を渡すだけ）
  var 家の動く服 = '絵/動く服/';
  // 版9（12-19）: 家の動く服（gh:）は透明つきの webm に作り直した（宿で色を抜かない＝軽い・黒髪も残る）。端末にしまった古い中身を使わないよう、倉の鍵を替える。
  //   星空ドレスは mp4 → webm（着せ替えでしまった古い名でも新しい方を読む）。切り・透明・地色・一枚 も 2 の棚で測り直す
  var 印の表 = {}, 頭の表 = {}; // 版21: 服の帳の服だけ。{ 'ミスト_騎士の服_': 印 }・{ 'ミスト/騎士の服': 'ミスト_騎士の服_' }
  function 頭だけ(鍵) { var m = /^gh:(.+_)[^_]+\.\w+$/.exec(String(鍵)); return m ? m[1] : ''; }
  // 替えた物: [名の一部, 版の印, 背（寝る のように上下が広がった動画だけ）]
  var 替えた物 = [['愛莉_星空ドレス_寝る', '1223b', 1.33], ['愛莉_星空ドレス_', '1223b', 1], ['セツナ_寝る', '1223a', 1.12]];
  function 替えた(鍵) { return 替えた物.filter(function (x) { return String(鍵).indexOf(x[0]) >= 0; })[0] || null; }
  function 倉の鍵(鍵) { 鍵 = 新しい名(鍵); var t = 替えた(鍵); return String(鍵).indexOf('gh:') === 0 ? '動く絵/' + 鍵 + '@' + (印の表[頭だけ(鍵)] || (t ? t[1] : '6')) : '動く絵/' + 鍵; }
  function 新しい名(鍵) { if (typeof 鍵 === 'string') 鍵 = 鍵.replace(/^gh:ミスト_騎士の服-2_/, 'gh:ミスト_騎士の服_'); return /^gh:愛莉_星空ドレス_.+\.mp4$/.test(String(鍵)) ? String(鍵).replace(/\.mp4$/, '.webm') : 鍵; }
  function 服の住所(id, 大きい) { id = 新しい名(id); return 家の動く服 + (大きい ? encodeURIComponent('大') + '/' : '') + encodeURIComponent(新しい名(String(id)).slice(3)) + '?v=' + (印の表[頭だけ(id)] || (替えた(id) || [0, '1222b'])[1]); }
  function 服を読む(id, 大きい) {
    id = 新しい名(id);
    return function () {
      if (String(id).indexOf('gh:') === 0) return fetch(服の住所(id, 大きい)).then(function (r) { return r.ok ? r.blob() : null; });
      return 道具.口.呼ぶ(道具.道.動く服の中身, { id: id }).then(function (r) {
        var b64 = r && (r.b64 || r.文); if (!b64) return null;
        var t = atob(b64), u = new Uint8Array(t.length); for (var i = 0; i < t.length; i++) u[i] = t.charCodeAt(i);
        return new Blob([u], { type: r.mime || 'video/mp4' });
      });
    };
  }
  // 版13: 家の動く服の表（ここ1か所。1行足せば 試着室・マスコット・小窓・広間 の全部に出る）
  var ポーズたち = ['立つ', '座る', '歩く', '話す', '寝る'];
  var 服の表 = {
    愛莉: { 星空ドレス: ポーズたち, スタークウェーサー: ポーズたち },
    奈央: { メイド服: ['立つ', '歩く', '話す', '寝る'] }, // 座る は外した（下の 外した表）
    ミスト: { アオザイ: ['歩く', '話す'] },
    セツナ: { いつもの: ポーズたち }
  };
  // 版15（12-22 ケンジ「なおの椅子で休む動画だけ大きい。消しちゃっていいよ」）: 出さないことにした動き。前に着せて覚えている服からも、宿の引き出しの一覧からも抜く。
  //   もどす時は、ここと服の表を直して、絵/動く服/しまった動き/ の動画（中・大）と1こま目を元の場所へもどす
  var 外した表 = { 奈央: { メイド服: ['座る'] } };
  function 外した(子, 服, ポ) { return ((外した表[子] || {})[服] || []).indexOf(ポ) >= 0; }
  function 外した鍵(鍵) { return Object.keys(外した表).some(function (子) { return Object.keys(外した表[子]).some(function (服) { return 外した表[子][服].some(function (p) { return 新しい名(鍵) === 'gh:' + 名の頭(子, 服) + p + '.webm'; }); }); }); }
  // 整える(覚えた服 {絵, 動く, ポーズ}) → 出さない動きを抜いた写し。それを着ていたなら 立つ に
  function 整える(服, 子) {
    if (!服 || !服.ポーズ) return 服;
    var 表 = 外した表[子] || {}, 字 = JSON.stringify(服), 一着 = Object.keys(服の表[子] || {}).length === 1; // 引き出しの番号で覚えた古い服は名前が無いので、その子の動く服が1着だけならそれとみる
    function だめ(p) { var x = 服.ポーズ[p]; return !!x && (外した鍵(x.動く) || !!x.動く && Object.keys(表).some(function (n) { return 表[n].indexOf(p) >= 0 && (一着 || 字.indexOf(名の頭(子, n)) >= 0); })); }
    var o = {}, 抜けた = [], 着 = false; Object.keys(服.ポーズ).forEach(function (p) { if (だめ(p)) { 抜けた.push(p); if (服.ポーズ[p].動く === 服.動く) 着 = true; } else o[p] = 服.ポーズ[p]; });
    if (!抜けた.length) return 服;
    var 立 = 着 ? o['立つ'] || null : null;
    return { 絵: 立 ? 立.絵 : 服.絵, 動く: 立 ? 立.動く : 服.動く, ポーズ: o };
  }
  var ある名 = {};
  function 名の頭(子, 服) { return 頭の表[子 + '/' + 服] || 子 + '_' + (服 === 'いつもの' ? '' : 服 + '_'); }
  Object.keys(服の表).forEach(function (子) { Object.keys(服の表[子]).forEach(function (服) { 服の表[子][服].forEach(function (p) { ある名['gh:' + 名の頭(子, 服) + p + '.webm'] = '絵/動き' + (替えた(名の頭(子, 服) + p) ? 5 : 2) + '_' + 名の頭(子, 服) + p + '.webp' + (替えた(名の頭(子, 服) + p) ? '?v=' + 替えた(名の頭(子, 服) + p)[1] : ''); }); }); });
  // 版21: 服の帳。{id, 子, 服, 頭, 印, ポーズ:[…], もう?:'着る', ひとこと?, 作, 時}。見てね の服も 動画と1こま目は引ける（見くらべに出すため）。服の表 に入るのは 着る だけ
  var 帳の服 = [], 初めの表 = JSON.parse(JSON.stringify(服の表)), 使える字 = /^[^_\\\/:?#%"<>|*]{1,20}$/;
  function 服の決め() { var x = 道具.しまう.そろえて読む('服の決め', null); return x && typeof x === 'object' ? x : {}; } // 何も決めていない間は、門へ何も書かない
  function 帳の様子(x) { return 服の決め()[x.id] || x.もう || '見てね'; }
  function 帳を使う(帳) {
    帳の服 = (帳 && Array.isArray(帳.服) ? 帳.服 : []).filter(function (x) { return x && x.id && 使える字.test(x.子) && 使える字.test(x.服) && /^[^\\\/:?#%"<>|*]{1,50}_$/.test(x.頭) && x.頭.indexOf(x.子 + '_') === 0 && Array.isArray(x.ポーズ); })
      .map(function (x) { return { id: String(x.id), 子: x.子, 服: x.服, 頭: x.頭, 印: String(x.印 || '').replace(/[^\w-]/g, ''), ポーズ: ポーズたち.filter(function (p) { return x.ポーズ.indexOf(p) >= 0; }), もう: x.もう === '着る' ? '着る' : '', ひとこと: String(x.ひとこと || '').slice(0, 200), 作: String(x.作 || '').slice(0, 20), 時: String(x.時 || '').slice(0, 20) }; });
    Object.keys(頭の表).forEach(function (k) { delete 頭の表[k]; });
    Object.keys(服の表).forEach(function (子) { if (!初めの表[子]) return void delete 服の表[子]; Object.keys(服の表[子]).forEach(function (服) { if (!初めの表[子][服]) delete 服の表[子][服]; }); Object.keys(初めの表[子]).forEach(function (服) { 服の表[子][服] = 初めの表[子][服].slice(); }); });
    帳の服.forEach(function (x) {
      印の表[x.頭] = x.印; x.ポーズ.forEach(function (p) { ある名['gh:' + x.頭 + p + '.webm'] = '絵/動き5_' + x.頭 + p + '.webp?v=' + x.印; });
      if (帳の様子(x) !== '着る') return; // 同じ服の作り直しは、あとの行が勝つ
      服の表[x.子] = 服の表[x.子] || {}; 服の表[x.子][x.服] = x.ポーズ.slice(); 頭の表[x.子 + '/' + x.服] = x.頭;
    });
  }
  function 帳を読む() {
    return fetch(家の動く服 + encodeURIComponent('服の帳.json'), { cache: 'no-cache', credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw new Error('服の帳 ' + r.status); return r.json(); }).then(function (b) {
      if (!b || !Array.isArray(b.服)) throw new Error('服の帳の形がちがう');
      var 同じ = JSON.stringify(b) === JSON.stringify(道具.しまう.読む('服の帳', null)); if (!同じ) { 道具.しまう.書く('服の帳', b); 帳を使う(b); 知らせる(); } return 帳の一覧();
    });
  }
  function 知らせる() { 道具.掲示板.出す(道具.合図.服がふえた, { 見てね: 帳の服.filter(function (x) { return 帳の様子(x) === '見てね'; }).length }); }
  function 帳の一覧() { return 帳の服.map(function (x) { var o = JSON.parse(JSON.stringify(x)); o.様子 = 帳の様子(x); return o; }); }
  function 服を決める(id, 決め) { var x = JSON.parse(JSON.stringify(服の決め())); x[id] = 決め; 道具.しまう.そろえて書く('服の決め', x); 帳を使う({ 服: 帳の服 }); 知らせる(); }
  帳を使う(道具.しまう.読む('服の帳', null));
  if (道具.しまう.そろったら) 道具.しまう.そろったら(function (鍵々) { if (鍵々.indexOf('服の決め') >= 0) { 帳を使う({ 服: 帳の服 }); 知らせる(); } });
  setTimeout(function () { 帳を読む().catch(function () { }); }, 4000); // 開いてすぐは、部屋の絵を先に通す
  function 止め絵(鍵) { return ある名[新しい名(鍵)] || ''; } // その動きの1こま目
  // 組(子, 服) → {ポーズ: {動く, 絵}}（無ければ null）
  function 組(子, 服) {
    var a = 服の表[子] && 服の表[子][服 || 'いつもの']; if (!a) return null;
    var o = {}; a.forEach(function (p) { var k = 'gh:' + 名の頭(子, 服 || 'いつもの') + p + '.webm'; o[p] = { 動く: k, 絵: ある名[k] }; }); return o;
  }
  // 着替えていない時の姿。いつもの が動く子（セツナ）だけ {絵, 動く, ポーズ}、ほかの子は null（ちびの絵）
  function いつもの(子) { var g = 組(子, 'いつもの'); return g ? { 絵: g['立つ'].絵, 動く: g['立つ'].動く, ポーズ: g } : null; }
  // 版29: 止まった絵の服を着せているか。入口をまたいで同じ（揃え）。絵の名は 試着の絵 だけを通す
  function 着た絵(子) { var u = (道具.しまう.そろえて読む('止まった服', null) || {})[子]; return typeof u === 'string' && /^絵\/試着2?_[^\/?#%]+\.webp$/.test(u) ? u : ''; }
  道具.掲示板.聞く(道具.合図.着替えた, function (d) {
    if (!d || !d.子) return; var g = d.ポーズ || {}, 動く = d.動く || Object.keys(g).some(function (p) { return g[p] && g[p].動く; }), u = !動く && /^絵\/試着/.test(String(d.絵 || '')) ? String(d.絵) : '';
    if (u === 着た絵(d.子)) return; var x = JSON.parse(JSON.stringify(道具.しまう.そろえて読む('止まった服', null) || {})); if (u) x[d.子] = u; else delete x[d.子]; 道具.しまう.そろえて書く('止まった服', x);
  });
  function 一枚(鍵, 作る) {
    if (止め絵(鍵)) return Promise.resolve(止め絵(鍵));
    if (!鍵 || 軽いか()) return Promise.resolve(null);
    作る = typeof 作る === 'function' ? 作る : 服を読む(鍵);
    return 道具.絵.取る('一枚4/' + 鍵, function () {
      return 道具.絵.取る(倉の鍵(鍵), 作る).then(function (u) {
        if (!u) return null;
        return new Promise(function (ok) {
          var v = document.createElement('video'), 済 = false;
          v.muted = true; v.playsInline = true; v.preload = 'auto'; v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
          function 終(b) { if (済) return; 済 = true; try { v.removeAttribute('src'); v.load(); } catch (e) { } ok(b || null); }
          function 描() {
            if (済) return;
            var W = v.videoWidth || 320, H = v.videoHeight || 320, 比 = Math.min(1, 480 / H), w = Math.round(W * 比), h = Math.round(H * 比);
            var c = document.createElement('canvas'); c.width = w; c.height = h;
            var x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(v, 0, 0, w, h);
            var d; try { d = x.getImageData(0, 0, w, h); } catch (e) { 終(null); return; }
            var a = d.data, 透 = a[3] < 16 && a[(w - 1) * 4 + 3] < 16 && a[((h - 1) * w) * 4 + 3] < 16;
            if (!透) { 抜く(a, w, h, 道具.しまう.読む('地色4/' + 鍵, null) || '自動'); x.putImageData(d, 0, 0); }
            var x0 = w, y0 = h, x1 = 0, y1 = 0;
            for (var yy = 0; yy < h; yy += 2) for (var xx = 0; xx < w; xx += 2) if (a[(yy * w + xx) * 4 + 3] > 40) { if (xx < x0) x0 = xx; if (xx > x1) x1 = xx; if (yy < y0) y0 = yy; if (yy > y1) y1 = yy; }
            if (x1 <= x0 || y1 <= y0) { 終(null); return; }
            x0 = Math.max(0, x0 - 2); y0 = Math.max(0, y0 - 2); x1 = Math.min(w, x1 + 3); y1 = Math.min(h, y1 + 3);
            var o = document.createElement('canvas'); o.width = x1 - x0; o.height = y1 - y0;
            o.getContext('2d').drawImage(c, x0, y0, o.width, o.height, 0, 0, o.width, o.height);
            if (o.toBlob) o.toBlob(終, 'image/webp', 0.85); else 終(null);
          }
          setTimeout(function () { 終(null); }, 9000);
          v.addEventListener('loadeddata', function () { try { v.currentTime = 頭を飛ばす; } catch (e) { 描(); } });
          v.addEventListener('seeked', 描);
          v.addEventListener('error', function () { 終(null); });
          v.src = u;
        });
      });
    }).catch(function () { return null; });
  }
  道具.動く絵.預ける({ 写しを任せる: 写しを任せる, 帳を読む: 帳を読む, 帳の一覧: 帳の一覧, 服を決める: 服を決める, 服の表: function () { return 服の表; }, 名の頭: 名の頭, 組: 組, いつもの: いつもの, 止め絵: 止め絵, 着た絵: 着た絵, 外した: 外した, 整える: 整える, 出す: 出す, 重ねない台: 重ねない台, 先に読む: 先に読む, 一枚: 一枚, 中身: function (id) { return 服を読む(id)(); } });
});
