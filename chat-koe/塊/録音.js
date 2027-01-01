// ⚠ 機械が写した物。ここを直さない。本物は骨組みの棚の部品「録音」（版 027791b6f2）。直すのも新しくするのも骨組みで: node dasu.js 取りこむ
(function (世) {
var 土台 = { 部品を置く: function (札, 作り) {
  var 借り = {}; (札.借りる || []).forEach(function (n) { Object.defineProperty(借り, n, { get: function () { return typeof module === 'object' && module.exports ? require('./' + n + '.js') : 世[n]; } }); });
  var 道具 = { 借り: 借り, 時: { 今: function () { return Date.now(); }, あとで: function (f, ms) { var 針 = setTimeout(f, ms); return function () { clearTimeout(針); }; }, また来たら: function (f) { if (世.addEventListener) 世.addEventListener('online', f); if (世.document) 世.document.addEventListener('visibilitychange', function () { if (!世.document.hidden) f(); }); } } }, 物 = 作り(道具);
  if (typeof module === 'object' && module.exports) module.exports = 物; else 世[札.名前] = 物;
} };
// ==== ここから 部品の中身（そのまま） ====
// 録音（棚）: 途切れない録音。マイクを開けたまま、話の切れ目で音を片に分け、字にする所へ送って、話した順に返す
//   var 器 = 借り.録音.作る({ いつも録る: true, 区切りms: 20000, 最長ms: 30000,          // メモや会議の形（録りは止めずに、20秒を過ぎたら次の短い黙りで区切る）
//     字になった: function (文, わけ, 番, x) { }, 片ができた: function (wav, 秒, 番) { }, 大きさ: function (0〜1, 声か) { }, 届き: function (音が来ているか, わけ) { }, 途切れた: function (わけ) { } },
//     { 字に: function (wav, 仮か, 直前の文) { return 〈文の約束 { 文, わけ, 混雑, 待つ秒 }〉; } });
//   器.始める() → 約束（断られたら 借り.録音.わけ(e) が使う人に出す文を返す）。器.止める(true) = 残りも字にして止める
//   会話の形（いつも録る を書かない）: 黙ると区切る（黙りms）。話し始めの1秒前からの音が入るので、頭が欠けない
//   仮の字: function (文, 番, 秒) を書くと、話している間の うすい字も来る。さえぎる・相づち は、声で返事を返す物の時だけ（外.鳴り を渡す）
// ★ 音は外へ出さない。送るのは 字に を渡した側（門の道を通す）。試し聞きなら 片ができた の wav（16kHz・1本・WAV）を そのまま鳴らせる
// ★ マイクは https の住所でだけ開く。iPhone は 押した その時に 始める を呼ぶ（あとから呼ぶと開かない）
// 売り物に: 使ってよい（素材なし・うちで書いた物）。字にする所に外のサービスを使う時は、その決まりを見る: 骨組みの shurui/web/部品/売り物に使ってよいか.md
土台.部品を置く({ 名前: '録音', 役: 'マイクを開けたまま、話の切れ目で音を片に分け、字にする所へ送って 話した順に返す', 道具: ['時'] }, function (道具) {
  var 時 = 道具.時, 文 = { 切れた: 'マイクが切れました。もう一度押してください', 先に止めた: '開く前に止めました', 届かない: '声が届いていません。通話など、ほかのアプリがマイクを使っているかもしれません' };
  var 無 = function () { }, 鳴り無し = { 大きさ: function () { return 0; }, 小さく: 無, さえぎる: 無, 相づち: 無, 相づち中か: function () { return false; }, 今の種類: function () { return ''; } };
  // 重ねた0.5秒で同じ字が2回出たら、つなぎ目の重なりを1回にする
  function つなぐ(前, 次) {
    if (!前) return 次; var m = Math.min(8, 前.length, 次.length);
    for (var L = m; L >= 1; L--) if (前.slice(-L) === 次.slice(0, L)) return 前 + 次.slice(L);
    return 前 + 次;
  }
  function 作る(o, 外) {
    o = o || {}; 外 = 外 || {}; var 言 = Object.assign({}, 文, 外.文 || {}), 鳴り = 外.鳴り || 鳴り無し, 休み中 = function () { return 外.休みか ? !!外.休みか() : false; };
    var 頭秒 = 1.0, 黙りms = o.黙りms || 1300, 最短ms = 500, 最長ms = o.最長ms || 25000, 下限 = o.音をそのまま ? 0.007 : 0.02, 出口Hz = 16000;
    var 声数 = 0, ac, 流, 元, 係, 輪, 輪位置 = 0, 輪満 = false, 録り = null, 最後の声 = 0, 始めた時 = 0, 床 = 0.005, 止めた = false, 片の番 = 0;
    // 区切りms: いつも録る形で、この長さを過ぎたら次の短い黙り（0.5秒）で区切る。最長ms で必ず区切る（録りは止めずに続ける）
    var 区切りms = o.区切りms || 0;
    // 仮の字（o.仮の字）: 話している間、3秒ごとに「前の仮からの続き」だけを字にして灰色で足していく（前と0.5秒重ねる）。区切りの本当の字が来たら置きかわる。
    //   片の頭から全部を送り直すと、長く話すほど重く遅くなる。1回3〜4秒ぶんだけ送る
    var 仮の間ms = o.仮の間ms || 3000, 重ね秒 = 0.5, 仮の中 = false, 前の仮 = 0, 仮の位置 = 0, 仮の文 = '', 仮やめ = false, 仮の時計 = null;
    // さえぎり（o.さえぎる）: 声が鳴っている間も録る。
    //   ①いま鳴らしている声の大きさ × 回りこみの割合（黙っている間に覚える。イヤホンなら0に近い）より大きければ、
    //   返事の声を小さくして録りはじめる ②小さくしたのに まだ聞こえる＝使う人の声（確）なら、返事の声を止める ③その前に短く終わったら、字にしてから 使う側が見分ける（x.重 = { 確, おわり(鳴らしていた声だったか) }）
    //   o.止めない: true なら、返事の声は止めも小さくもせず、言葉だけ録って渡す（使う側が 返事のあとに答える）
    // 相づち（o.相づち）: 会話の形で、話しはじめて少し経ったあとの短い間に「うん」を鳴らす。録りは切らない
    var 重 = null, 強さ = 0, 回漏れ = .3, 較 = 0, 鳴り前 = [], 字待ち = 0, 相づちの間ms = o.相づちの間ms || 450, 相づちの空きms = o.相づちの空きms || 5000, 前の相づち = 0, この間で打った = false, 猶予まで = 0;
    function 始める() {
      return navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: !o.音をそのまま, noiseSuppression: !o.加工なし && !o.音をそのまま, autoGainControl: !o.加工なし && !o.音をそのまま, channelCount: 1 } }).then(function (s) {
        if (止めた) { s.getTracks().forEach(function (t) { t.stop(); }); throw new Error(言.先に止めた); } // 開いている途中で止めると、あとから開いたマイクが だれにも止められずに残っていた
        開いた時 = 時.今(); if (外.開いた) 外.開いた();
        流 = s; var AC = window.AudioContext || window.webkitAudioContext; ac = new AC(); 元 = ac.createMediaStreamSource(s);
        if (o.音をそのまま) { var 低 = ac.createBiquadFilter(); 低.type = 'highpass'; 低.frequency.value = 180; 元.connect(低); 元の = 元; var 大きく = ac.createGain(), 揃える = ac.createDynamicsCompressor(); 大きく.gain.value = 3; 揃える.threshold.value = -20; 揃える.ratio.value = 6; 低.connect(大きく); 大きく.connect(揃える); 元 = 揃える; 声の帯 = 高い所(ac.sampleRate); 帯々 = 三つの帯(ac.sampleRate); }
        輪 = new Float32Array(Math.ceil(ac.sampleRate * 頭秒)); 係 = ac.createScriptProcessor(2048, 1, 1);
        係.onaudioprocess = function (e) { 聞く(e.inputBuffer.getChannelData(0)); }; 元.connect(係); 係.connect(ac.destination);
        if (ac.state === 'suspended') ac.resume();
        見張り始め(s);
        if (o.いつも録る) { 録り = []; 始めた時 = 時.今(); }
        if (o.仮の字) 仮の時計 = setInterval(仮を出す, 500);
      });
    }
    // 音が本当に来ているか: ①音の片が1つも来ない（音の場が止まっている）②来ても ずっと完全な0（ほかのアプリに取られた時、Android は無音を渡す）③マイクの線が切れた
    var 見張り = 0, 片の時 = 0, 音の時 = 0, 届かず = false, 線 = null;
    function 見張り始め(s) {
      片の時 = 音の時 = 時.今(); 線 = s.getAudioTracks ? s.getAudioTracks()[0] : null;
      if (線 && 線.addEventListener) 線.addEventListener('ended', function () { if (!止めた && o.途切れた) try { o.途切れた(言.切れた); } catch (e) { } });
      if (o.届き) 見張り = setInterval(function () {
        if (止めた || document.hidden) { 片の時 = 音の時 = 時.今(); return; }
        var t = 時.今(); if (ac && ac.state !== 'running' && ac.state !== 'closed') try { ac.resume(); } catch (e) { }
        var だめ = t - 片の時 > 2500 || t - 音の時 > 5000 || (!!線 && 線.muted && t - 音の時 > 2000);
        if (だめ !== 届かず) { 届かず = だめ; try { o.届き(!だめ, だめ ? (外.届かないわけ ? 外.届かないわけ() : 言.届かない) : '', true); } catch (e) { } }
      }, 500);
    }
    // 音をそのまま（o.音をそのまま）: Android は エコー消しつきでマイクを開くと、音の出口が通話用（小さい・こもる）に変わる。
    //   ブラウザの加工を全部切って開き（音量だけ ここでそろえる）、かわりに「声かどうか」を 1100Hz より上だけで見る（低い音だけの曲や環境音を、声と取り違えない）
    var 声の帯 = null, 元の = null, 漏れ = .5, 鳴りの前 = [];
    // o.自分の音(): いま鳴らしている音の、高い所の強さ。マイクに回りこむ割合（漏れ）を 黙っている間に覚え、それより大きい時だけ声とみなす（イヤホンなら漏れは0に近づく）
    function 回りこみ(r) {
      if (!o.自分の音) return 0; var v = 0; try { v = +o.自分の音() || 0; } catch (e) { }
      鳴りの前.push(v); if (鳴りの前.length > 12) 鳴りの前.shift(); var 山 = Math.max.apply(null, 鳴りの前); if (山 < .002) return 0;
      if (!録り && !休み中()) { var 比 = Math.min(6, r / 山); 漏れ += (比 - 漏れ) * (比 > 漏れ ? .12 : .01); }
      return 山 * 漏れ * 1.8;
    }
    // 小さい声・ささやき（音をそのまま の時）: 高い所を3つに分け、どれかで「部屋の静けさ」と「鳴らしている音の回りこみ」の両方を超えたら 声かもしれない とみる。
    //   声かも → o.声かも(true)（使う側が鳴らしている音を小さくする）→ 0.55秒たっても まだ聞こえれば 本当の声（聞き始め）。消えたら 捨てて 線を少し上げ、しばらく待つ。頭は輪の1秒に残っている
    //   o.自分の音の帯(): 鳴らしている音の 帯ごとの強さ [1100〜2500, 2500〜5000, 5000〜9000]。無ければ 自分の音 を3つとも同じに使う
    var 帯々 = null, 帯床 = [.001, .001, .001], 帯漏 = [.5, .5, .5], 帯前 = [], 上げ = 1, かも = null, かも休み = 0, かも続 = 0, 続き音 = [], 開いた時 = 時.今();
    function 三つの帯(Hz) {
      function 段(高か, f) { var w = 2 * Math.PI * f / Hz, c = Math.cos(w), al = Math.sin(w) / 1.4142, a0 = 1 + al, b1 = (高か ? -(1 + c) : 1 - c) / a0, b0 = Math.abs(b1) / 2, a1 = -2 * c / a0, a2 = (1 - al) / a0, p = 0, q = 0; return function (v) { var y = b0 * v + p; p = b1 * v - a1 * y + q; q = b0 * v - a2 * y; return y; }; }
      var 列 = [[1100, 2500], [2500, 5000], [5000, 9000]].map(function (k) { return [段(true, k[0]), 段(true, k[0]), 段(false, k[1]), 段(false, k[1])]; });
      return function (x) { return 列.map(function (g) { var 和 = 0; for (var i = 0; i < x.length; i++) { var v = g[3](g[2](g[1](g[0](x[i])))); 和 += v * v; } return Math.sqrt(和 / x.length); }); };
    }
    function 帯で聞く(x) { // → 声らしいか。録っている間は 線を下げる（話の途中の小さい所で切らない）
      var b = 帯々(x), 鳴 = null; try { 鳴 = o.自分の音の帯 ? o.自分の音の帯() : null; } catch (e) { } if (!鳴) { var v = 0; try { v = o.自分の音 ? +o.自分の音() || 0 : 0; } catch (e) { } 鳴 = [v, v, v]; }
      帯前.push(鳴); if (帯前.length > 12) 帯前.shift(); var 率 = 録り && !かも ? .75 : 上げ, 慣れた = 時.今() - 開いた時 > 4000, 数 = 0, 強 = 0;
      for (var k = 0; k < 3; k++) {
        var 山 = 0; for (var i = 0; i < 帯前.length; i++) 山 = Math.max(山, 帯前[i][k] || 0); if (山 < .0005) 山 = 0;
        var 線 = Math.max(.0016, 帯床[k] * 2.6, 山 * 帯漏[k] * (かも ? 2.2 : 1.3)) * 率, 比 = b[k] / 線; if (比 > 1) 数++; 強 = Math.max(強, 比);
        if (!録り && !休み中()) { if (山) { var c = Math.min(6, b[k] / 山); 帯漏[k] += (c - 帯漏[k]) * (比 > 1 && 慣れた ? 0.004 : c > 帯漏[k] ? .12 : .01); } if (比 <= 1) 帯床[k] = Math.min(.03, 帯床[k] * .95 + b[k] * .05); }
      }
      続き音.push(Math.max(b[0], b[1], b[2])); if (続き音.length > 94) 続き音.shift(); // 4秒ぶん
      return 数 >= 2 || 強 > 1.35;
    }
    // 扇風機のように、4秒のあいだ ほとんど強さの変わらない音は 声ではない（声には 息つぎと音の切れ目がある）
    function 変わらない音か() { if (続き音.length < 94) return false; var 小 = 続き音.slice().sort(function (a, b) { return a - b; }); return 小[2] > 小[84] * .7; }
    function かもをやめる(わけ) { var k = かも; かも = null; 録り = null; 声数 = 0; 仮の位置 = 0; 仮の文 = ''; 上げ = Math.min(2.5, 上げ * 1.12); for (var i = 0; i < 3; i++) 帯漏[i] = Math.min(6, 帯漏[i] * 1.1); かも続++; かも休み = 時.今() + Math.min(30000, 2500 * Math.pow(1.6, かも続)); if (o.声かも) try { o.声かも(false); } catch (e) { } 落とす(わけ, k ? k.数 : 0); }
    function 落とす(わけ, 数) { if (o.落ちた) try { o.落ちた(わけ, 数 || 0); } catch (e) { } } // 聞こえたのに 片にしなかった時。わけ: 物音・変わらない音・短い
    function 高い所(Hz) { // 2次の高域通過を2段
      var w = 2 * Math.PI * 1100 / Hz, c = Math.cos(w), al = Math.sin(w) / (2 * .7071), a0 = 1 + al, b0 = (1 + c) / 2 / a0, b1 = -(1 + c) / a0, a1 = -2 * c / a0, a2 = (1 - al) / a0, s = [0, 0, 0, 0];
      return function (x) { var 和 = 0; for (var i = 0; i < x.length; i++) { var v = x[i]; for (var k = 0; k < 4; k += 2) { var y = b0 * v + s[k]; s[k] = b1 * v - a1 * y + s[k + 1]; s[k + 1] = b0 * v - a2 * y; v = y; } 和 += v * v; } return Math.sqrt(和 / x.length); };
    }
    function 仮を出す() {
      var t = 時.今();
      if (止めた || 仮やめ || 仮の中 || !録り || 録り.length - 仮の位置 < 8 || t - 前の仮 < (仮の位置 ? 仮の間ms : 1500) || t - 始めた時 < 1200 || 声数 < 4) return;
      if (外.仮を送れるか && !外.仮を送れるか()) return; // 確定の片が先。1分の数がいっぱい・確定を待っている・Groq が休みの時は灰色の字を出さない
      var 重ね = Math.ceil(重ね秒 * ac.sampleRate / 2048), 片 = 録り.slice(Math.max(0, 仮の位置 - 重ね)), n = 0, 和 = 0;
      仮の位置 = 録り.length; 前の仮 = t;
      片.forEach(function (p) { n += p.length; }); var 全 = new Float32Array(n), k = 0; 片.forEach(function (p) { 全.set(p, k); k += p.length; });
      for (var i = 0; i < n; i += 4) 和 += 全[i] * 全[i];
      if (Math.sqrt(和 / (n / 4)) < Math.max(下限 * 0.6, 床 * 2)) return; // 黙っていた間は送らない（無音から字をこしらえてしまうので）
      var 番 = 片の番 + 1, 用意始め = 時.今(), wav = WAV(縮める(全, ac.sampleRate, 出口Hz), 出口Hz), 用意 = (時.今() - 用意始め) / 1000;
      仮の中 = true; var 送り始め = 時.今();
      外.字に(wav, true, o.__直前).then(function (x) {
        仮の中 = false; if (x && x.混雑) 外.仮を休む && 外.仮を休む(x.待つ秒); if (止めた || 片の番 + 1 !== 番) return;
        var 往復 = (時.今() - 送り始め) / 1000;
        if (x.文) {
          仮の文 = つなぐ(仮の文, x.文);
          var 秒 = { 待ち: Math.max(0, n / ac.sampleRate - 重ね秒), 録った: n / ac.sampleRate, 用意: 用意, 往復: 往復 };
          try { o.仮の字(仮の文, 番, 外.仮の秒 ? 外.仮の秒(秒, x) : 秒); } catch (e) { }
        }
        else if (!x.混雑 && /429|rate|limit|上限|多すぎ|混んで/i.test(x.わけ || '')) 仮やめ = true; // 聞きとりの上限に当たったら、この録りでは仮の字をやめる（混雑 の印が付いている時は、待つ秒だけ休む）
        if (x.仮の間ms) 仮の間ms = Math.max(仮の間ms, x.仮の間ms); // 字にする側が「次の仮は この間をあけて」と言える
      }, function () { 仮の中 = false; 仮やめ = true; });
    }
    function 聞く(x) {
      if (止めた) return; var 和 = 0; for (var i = 0; i < x.length; i++) 和 += x[i] * x[i];
      片の時 = 時.今(); if (和 > x.length * 1e-9) 音の時 = 片の時; // 1e-9 = 16ビットの1目もりより下（部屋の静けさでも これより大きい）
      var r = 声の帯 ? 声の帯(x) * 2.6 : Math.sqrt(和 / x.length), t = 時.今(), 回 = 声の帯 ? 回りこみ(r) : 0, 強い声 = r > Math.max(帯々 ? 0.02 : 下限, 床 * 3, 回), 声 = 強い声, 帯声 = 帯々 ? 帯で聞く(x) : false, 上 = 休み中() && !o.いつも録る && !!o.さえぎる; // 上 = 返事の声が鳴っている上で聞いている
      if (帯々) 声 = 強い声 || (帯声 && !(録り && 始めた時 - 開いた時 < 4000)); if (上) 声 = 重なりの声(r, 回); else if (!声 && !(帯々 && 休み中())) 床 = Math.min(0.03, 床 * 0.95 + r * 0.05);
      if (o.大きさ) o.大きさ(Math.min(1, r * 8), 声);
      if (かも && 上) { かも = null; if (o.聞き始め) o.聞き始め(); }
      if (休み中() && !o.いつも録る && !上) { if (かも) かもをやめる('返事の声'); else if (録り) 落とす('返事の声', 声数); 録り = null; 輪に入れる(x); return; }
      if (かも) { // 鳴らしている音が小さくなってから（0.55秒後）まだ聞こえるか
        if (t - かも.時 > 550) { かも.見た++; if (声) かも.数++; } if (強い声 && ++かも.強 >= 3) かも.数 = 5;
        if (かも.数 >= 5) { かも = null; 上げ = Math.max(1, 上げ * .8); かも続 = 0; if (o.聞き始め) o.聞き始め(); }
        else if (かも.見た >= 24) { かもをやめる('物音'); 輪に入れる(x); return; }
      }
      if (帯々 && 録り && !o.いつも録る && t - 始めた時 > 4500 && 変わらない音か()) { for (var 帯k = 0; 帯k < 3; 帯k++) 帯床[帯k] = Math.max(帯床[帯k], Math.min(.03, 続き音[90] / 2)); かもをやめる('変わらない音'); 輪に入れる(x); return; }
      if (上 && !録り) {
        強さ = 声 ? 強さ + 1 : Math.max(0, 強さ - 1); if (強さ < 3) { 輪に入れる(x); return; }
        録り = [輪の中身(), new Float32Array(x)]; 最後の声 = 始めた時 = t; 声数 = 強さ; 強さ = 0; 重ねる(t); if (o.聞き始め) o.聞き始め(); 輪に入れる(x); return;
      }
      if (上 && !重) 重ねる(t);
      if (重 && !重.確 && 声 && (重.小 ? t - 重.時 > 550 && ++重.数 >= 5 : !休み中() ? ++重.数 >= 5 : r > 重.線 * 1.6 && ++重.数 >= 18)) { 重.確 = true; if (休み中() && !o.止めない) { if (外.休みをとく) 外.休みをとく(); 鳴り.さえぎる(); try { o.さえぎる(); } catch (e) { } } }
      if (鳴り.相づち中か()) { 声 = false; 猶予まで = t + 500; } // 相づちの音を自分の声と数えない。終わってから0.5秒は区切らない
      if (録り) {
        録り.push(new Float32Array(x)); if (声) { 最後の声 = t; 声数++; }
        if (o.いつも録る) {
          var 長さ = t - 始めた時;
          if (長さ >= 最長ms) { if (o.長すぎ) o.長すぎ(); 出す(); }
          else if (区切りms && 長さ >= 区切りms && t - 最後の声 >= 500) 出す();
        }
        else if ((t - 最後の声 >= 黙りms && t >= 猶予まで) || t - 始めた時 >= 最長ms) { この間で打った = false; 出す(); }
        else if (o.相づち && !上 && !重 && !声 && !この間で打った && t - 最後の声 >= 相づちの間ms && t - 始めた時 >= 1500 && 声数 >= 10 && t - 前の相づち >= 相づちの空きms) {
          この間で打った = true; 前の相づち = t;
          var 文 = typeof o.相づち === 'function' ? o.相づち() : (Math.random() < 0.6 ? 'うん' : 'うんうん');
          if (文) 鳴り.相づち(文);
        }
        if (声) この間で打った = false;
      } else if (帯々 && !o.いつも録る) { // 弱い声は 3片ほど続いてから（1つだけの こつっ という音では動かない）
        強さ = 声 ? 強さ + 1 : Math.max(0, 強さ - .5); if (!声) 上げ = Math.max(1, 上げ - .0004);
        if (強い声) { 録り = [輪の中身(), new Float32Array(x)]; 最後の声 = 始めた時 = t; 声数 = 1; 強さ = 0; if (o.聞き始め) o.聞き始め(); }
        else if (強さ >= 3 && t >= かも休み && t - 開いた時 > 4000) { 録り = [輪の中身(), new Float32Array(x)]; 最後の声 = 始めた時 = t; 声数 = 3; 強さ = 0; かも = { 時: t, 見た: 0, 数: 0, 強: 0 }; if (o.声かも) try { o.声かも(true); } catch (e) { } }
      } else if (声) { 録り = [輪の中身(), new Float32Array(x)]; 最後の声 = 始めた時 = t; 声数 = 1; if (o.聞き始め) o.聞き始め(); }
      輪に入れる(x);
    }
    // 返事の声の上で聞く: いま鳴らしている声（この0.5秒でいちばん大きい所）× 回漏れ より大きいか。はじめの0.6秒で 回りこみの割合を測り、あとは黙っている間に少しずつ合わせる
    function 重なりの声(r, 回) {
      鳴り前.push(鳴り.大きさ()); if (鳴り前.length > 12) 鳴り前.shift(); var 山 = Math.max.apply(null, 鳴り前), 比 = 山 > .003 ? Math.min(6, r / 山) : 0;
      if (山 > .003 && 較 < 14) { 較++; 回漏れ = 較 === 1 ? 比 : Math.max(回漏れ, 比); if (!録り) return false; }
      var 線 = Math.max(下限, 床 * 3, 山 * 回漏れ * (鳴り.今の種類() === '字' ? 2.5 : 1.6), 回 || 0), 声 = r > 線;
      if (重) { 重.線 = 線; if (声) 重.比 = Math.max(重.比, 比); } else if (!声 && !強さ && 山 > .003) 回漏れ += (比 - 回漏れ) * (比 > 回漏れ ? .04 : .01);
      return 声;
    }
    function 重ねる(t) { 重 = { 時: t, 小: o.止めない ? false : 鳴り.小さく(true), 数: 0, 比: 0, 線: 1, 確: false }; }
    // 重なりの終わり: 鳴らしていた声だった（か、すぐ消えた音だった）なら 返事の声を元の大きさへ。回りこみの割合も、次は引っかからない所まで上げる
    function 重なりおわり(k, 自分の声) { if (!重 || 重 === k) 鳴り.小さく(false); if (自分の声 && k.比) 回漏れ = Math.min(6, Math.max(回漏れ, Math.min(k.比 * 1.05, 回漏れ * 2 + .2))); }
    function 輪に入れる(x) { for (var i = 0; i < x.length; i++) { 輪[輪位置++] = x[i]; if (輪位置 >= 輪.length) { 輪位置 = 0; 輪満 = true; } } }
    function 輪の中身() { if (!輪満) return 輪.slice(0, 輪位置); var a = new Float32Array(輪.length); a.set(輪.subarray(輪位置)); a.set(輪.subarray(0, 輪位置), 輪.length - 輪位置); return a; }
    function 出す() {
      if (かも) { if (声数 < 8) return かもをやめる('短い'); かも = null; 上げ = Math.max(1, 上げ * .8); かも続 = 0; if (o.声かも) try { o.声かも(false); } catch (e) { } } // 「うん」のような短い ささやき: たしかめ終わる前に黙っても、続いた長さがあれば渡す
      var 片 = 録り, 数 = 声数, k = 重; 重 = null; 録り = o.いつも録る && !止めた ? [] : null; 仮の位置 = 0; 仮の文 = ''; 前の仮 = 時.今(); 声数 = 0; if (o.いつも録る) 始めた時 = 時.今();
      if (!片 || !片.length) return; if (!o.いつも録る && 数 < 4) { if (k && !k.確) 重なりおわり(k, true); else 落とす('短い', 数); return; }
      var n = 0; 片.forEach(function (p) { n += p.length; }); var 秒 = n / ac.sampleRate; if (秒 * 1000 < 最短ms) { 落とす('短い', 数); return; }
      var 全 = new Float32Array(n), 所 = 0; 片.forEach(function (p) { 全.set(p, 所); 所 += p.length; });
      var wav = WAV(縮める(全, ac.sampleRate, 出口Hz), 出口Hz), 番 = ++片の番;
      if (o.片ができた) try { o.片ができた(wav, 秒, 番); } catch (e) { }
      if (!o.さえぎる) return 字にする(外, wav, 秒, o, 番, null, null, 数);
      if (!外.字に) return;
      字待ち++; var 済 = false, 減らす = function () { if (!済) { 済 = true; 字待ち--; } }; setTimeout(減らす, 8000);
      字にする(外, wav, 秒, o, 番, k ? { 確: k.確, おわり: function (自分の声) { 重なりおわり(k, 自分の声); } } : null, 減らす, 数);
    }
    function 止める(送る) { if (送る) 出す(); 止めた = true; if (外.閉じた) 外.閉じた(); clearInterval(仮の時計); clearInterval(見張り); 録り = null; try { 係 && 係.disconnect(); 元 && 元.disconnect(); 元の && 元の.disconnect(); } catch (e) { } if (流) 流.getTracks().forEach(function (t) { t.stop(); }); if (ac) ac.close(); }
    // 消音: 通話の帯の 🔇。耳は開けたまま、トラックだけ無音にする（ほどくとすぐ聞ける）
    function 消音(b) { if (流 && 流.getAudioTracks) 流.getAudioTracks().forEach(function (t) { t.enabled = !b; }); }
    return { 始める: 始める, 止める: 止める, 消音: 消音, 話し中: function () { return !止めた && !!o.さえぎる && (字待ち > 0 || (!!録り && 声数 >= 3)); } };
  }
  function 縮める(x, 入, 出) { if (入 === 出) return x; var 比 = 入 / 出, n = Math.floor(x.length / 比), y = new Float32Array(n); for (var i = 0; i < n; i++) { var a = Math.floor(i * 比), b = Math.min(x.length, Math.floor((i + 1) * 比)), s = 0; for (var j = a; j < b; j++) s += x[j]; y[i] = s / Math.max(1, b - a); } return y; }
  function WAV(x, Hz) {
    var buf = new ArrayBuffer(44 + x.length * 2), v = new DataView(buf);
    function 字(p, s) { for (var i = 0; i < s.length; i++) v.setUint8(p + i, s.charCodeAt(i)); }
    字(0, 'RIFF'); v.setUint32(4, 36 + x.length * 2, true); 字(8, 'WAVE'); 字(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, Hz, true); v.setUint32(28, Hz * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); 字(36, 'data'); v.setUint32(40, x.length * 2, true);
    for (var i = 0; i < x.length; i++) { var s = Math.max(-1, Math.min(1, x[i])); v.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true); }
    return new Blob([buf], { type: 'audio/wav' });
  }
  // 片は同時に走るので、字は 番 の順に渡す（先に着いた後ろの片は、前の片を待ってから出す）
  function 字にする(外, wav, 秒, o, 番, 重, 済んだ, 声数) { // 重 = 返事の声の上で録った片（器を作る の 出す）
    if (!外.字に) return; // 音の片だけ使う時
    if (o.送りはじめ) o.送りはじめ(秒, 番);
    var 順 = o.__順 || (o.__順 = { 次: 番, 控え: {} });
    if (番 < 順.次) 順.次 = 番;
    function 置く(文, わけ, x) {
      x = x || {}; x.声数 = 声数 || 0; x.秒 = 秒; if (重) x.重 = 重; if (済んだ) 済んだ(); 順.控え[番] = [文, わけ, x];
      while (順.控え[順.次]) { var r = 順.控え[順.次], k = 順.次; delete 順.控え[k]; 順.次++; if (r[0]) o.__直前 = r[2] && r[2].あやしい ? '' : r[0]; if (o.字になった) try { o.字になった(r[0], r[1], k, r[2]); } catch (e) { } }
    }
    外.字に(wav, false, o.__直前).then(function (x) { 置く(x.文, x.わけ, x); }, function (e) { 置く('', String(e && e.message || e), {}); });
  }
  // 開けなかった わけを、種と 使う人に出す文に
  function わけ(e) {
    var n = e && e.name || '', 種 = /^(NotAllowed|PermissionDenied|Security)Error$/.test(n) ? '許可なし' : n === 'NotFoundError' ? '無い' : /^(NotReadable|Abort)Error$/.test(n) ? '使用中' : 'ほか';
    return { 種: 種, 文: { 許可なし: 'マイクの許可がありません。ブラウザのアドレス欄の左の印から、マイクを許可してください', 無い: 'マイクが見つかりません', 使用中: 'ほかのアプリがマイクを使っているようです。通話などを切ってから、もう一度押してください' }[種] || String(e && e.message || e) };
  }
  function 使えるか() { return typeof navigator !== 'undefined' && !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia); }
  return { 作る: 作る, わけ: わけ, 使えるか: 使えるか, WAV: WAV, 縮める: 縮める };
});
// ==== ここまで ====
})(typeof window === 'object' ? window : this);
