// ⚠ 機械が写した物。ここを直さない。本物は骨組みの棚の部品「音の元栓」（版 8a44ef9521）。直すのも新しくするのも骨組みで: node dasu.js 取りこむ
(function (世) {
var 土台 = { 部品を置く: function (札, 作り) {
  var 借り = {}; (札.借りる || []).forEach(function (n) { Object.defineProperty(借り, n, { get: function () { return typeof module === 'object' && module.exports ? require('./' + n + '.js') : 世[n]; } }); });
  var 道具 = { 借り: 借り }, 物 = 作り(道具);
  if (typeof module === 'object' && module.exports) module.exports = 物; else 世[札.名前] = 物;
} };
// ==== ここから 部品の中身（そのまま） ====
// 音の元栓（棚）: 音を出口1か所で止める・時間で消す
//  ・鳴らしてよいかを決めるのは 元栓.js（土台より先に読む1枚）。この塊は その決めを見せて変える所だけ: ⚙ 設定 → 声 の「鳴らす決まり」・マスコットメニューの 🔊・黙った時の小さな札・「これだけ鳴らす？」の板
//  ・そろえる物（どの端末でも同じ）: すぐ黙らせる・時間割・家の外では黙る。家の印は 門の倉に1つ（yado-ie.js）。この端末だけの物: 今日は鳴らす
//  ・家の印を足す・忘れるのは 線の道（道具.口.家）だけ。つなぎ元の番号は 画面にも記録にも出ない
// 使い方: 借り.音の元栓.作る(道具)。道具 … 部品、元栓{ 鳴っているか }、しまう{ そろえて書く・そろったら・そろえて読む }、知らせ{ 出す }、今日の予定{ 読む・変わったら }、画面{ メニューを開く・枠の外を押したか・確かめる }、設定{ 開く・置く }、音の札{ 預ける }、口{ 家 }
// 売り物に: 使ってよい（素材なし・うちで書いた物）
土台.部品を置く({ 名前: '音の元栓', 役: '音を出口1か所で止める・時間で消す', 道具: [] }, function () {
  var 言 = { 家: '画面', 札の所: null }; // 札の所: function () → { 親, 前 }（黙った時の札を 中に入れる帯）か null（画面の上に浮かべる）
  // // 作品ごとのちがいは ここへ渡す: 決める({ … })
  function 決める(o) { Object.assign(言, o); }
  function 作る(道具) {
  var 部 = 道具.部品, 要 = 部.要, 栓 = 道具.元栓, 曜の字 = '日月火水木金土', 曜の順 = [1, 2, 3, 4, 5, 6, 0], 描く所 = [], 段 = null;
  // ---- 決めを変える: この端末にすぐ効かせて、ほかの端末へもそろえる
  function 変える(f) { var d = 栓.決め(); f(d); d = 栓.決める(d); 道具.しまう.そろえて書く('決め', d); 描き直す(); }
  道具.しまう.そろったら(function (鍵々) { if (鍵々.indexOf('決め') >= 0) { 栓.決める(道具.しまう.そろえて読む('決め')); 描き直す(); } });
  (function () { var d = 道具.しまう.そろえて読む('決め'); if (d) 栓.決める(d); })();
  function 黙らせる(b) { 変える(function (d) { d.止 = b; }); if (b) 栓.今日は(false); 道具.知らせ.出す(b ? '🔇 全部の音を止めたよ。もう一度押すまで、どの端末でも鳴らない' : '🔊 すぐ黙らせる をやめたよ。' + (栓.よし() ? '' : 'いまは ' + 栓.今().わけ + ' なので、まだ黙ってるよ')); }
  function 今日は(b) { if (b && 栓.決め().止) 変える(function (d) { d.止 = false; }); 栓.今日は(b); 描き直す(); 道具.知らせ.出す(b ? '📣 今日は鳴らすよ。夜中の0時に、自分で元に戻るからね' : '📣 今日は鳴らす をやめたよ'); }

  // ---- 予定: 読み直すのは ここ1か所。だめだった時は 1分・2分・4分…15分と間をあける
  var 予定中 = null, 予定の時 = 0, だめ = 0, もう一度 = 0;
  function 予定を読む() {
    if (予定中) return 予定中; 予定の時 = Date.now();
    予定中 = 道具.今日の予定.読む().then(function (y) {
      だめ = 0; var 古 = Date.now() - y.時 > 6e5 || y.日 !== 栓.宿の日().日; if (古 && もう一度 < 2) { もう一度++; setTimeout(予定を読む, 25000); } else if (!古) もう一度 = 0; // 門の写しが古い時は、門が裏で読み直す。少し待って もう1回だけもらう
    }, function () { だめ++; }).then(function () { 予定中 = null; 描き直す(); });
    return 予定中;
  }
  function 予定を見る() { // 要る時だけ読む
    if (!栓.決め().予定.入) return; var y = 栓.予定(), 間 = だめ ? Math.min(15, Math.pow(2, だめ - 1)) * 6e4 : y.読めた ? 9e5 : 6e4;
    if (Date.now() - 予定の時 >= 間 && (!document.hidden || 道具.元栓.鳴っているか())) 予定を読む();
  }
  栓.予定の手を預ける(function () { return Date.now() - 予定の時 < 2e4 && !予定中 ? Promise.resolve() : 予定を読む(); });
  setTimeout(function () { 道具.今日の予定.変わったら(function (y) { 栓.予定を知る(y); }); 予定を見る(); setInterval(予定を見る, 6e4); document.addEventListener('visibilitychange', function () { if (!document.hidden) 予定を見る(); }); }, 900);
  function 予定の字() {
    var y = 栓.予定(); if (!y.読めた) return 予定中 || !予定の時 ? '予定を読んでいるよ…（読めるまでは黙る）' : '予定を読めなかったよ。読めるまでは黙るね（また自分で読みに行くよ）';
    if (!y.間.length) return '今日は、時刻の決まった' + (栓.決め().予定.仕事だけ ? '仕事の' : '') + '予定が無いよ。予定では黙らない';
    return y.間.map(function (a, i) { return (i ? 'つぎは ' : '今日は ') + a.始字 + ' 〜 ' + a.終字 + ' に黙るよ'; }).join('。') + '。' + (y.間[0].終 < 1800 ? y.間[0].終字 + ' からは鳴る（ほかの決まりが無ければ）' : '');
  }

  // ---- 札の中身（マスコットメニューの盤と、黙った札を押した時の板で 同じ物）
  function 今の字() { var n = 栓.今(); return (n.鳴る ? '🔊 いまは鳴る' : '🔇 いまは黙ってる') + '（' + n.わけ + '）'; }
  function 大ボ(親, 絵, 字, 小, 入, f) { var b = 要('button', 'ot-大', 親); b.type = 'button'; b.setAttribute('aria-pressed', 入 ? 'true' : 'false'); 要('span', 'ot-大の絵', b, 絵); var t = 要('span', 'ot-大の字', b); 要('b', '', t, 字); 要('small', '', t, 小); b.onclick = f; return b; }
  function 札を描く(箱, 細かく) {
    箱.textContent = ''; var 止 = 栓.決め().止, 今日 = 栓.今日は();
    要('div', 'ot-今', 箱, 今の字()).setAttribute('data-鳴る', 栓.よし() ? '1' : '0');
    大ボ(箱, 止 ? '🔊' : '🔇', 止 ? '黙らせるのをやめる' : 'すぐ黙らせる', 止 ? '前の決まりに戻す' : 'どの端末でも、もう一度押すまで', 止, function () { 黙らせる(!止); }).setAttribute('data-音', '止');
    大ボ(箱, '📣', 今日 ? '今日は鳴らす をやめる' : '今日は鳴らす', 今日 ? '前の決まりに戻す' : 'いま開いている この' + 言.家 + 'だけ。0時に自分で戻る', 今日, function () { 今日は(!今日); }).setAttribute('data-音', '今日');
    if (細かく) 部.ボタン(箱, { 絵: '⚙', 字: '家と時間の決まり', 押す: 細かく }).setAttribute('data-音', '細');
  }
  function 描き直す() { 描く所 = 描く所.filter(function (x) { return x.箱.isConnected; }); 描く所.forEach(function (x) { x.f(); }); 札の印(); }
  栓.変わったら(function () { 描き直す(); });
  function 設定へ() { 板を閉じる(); 道具.画面.メニューを開く(false); 道具.設定.開く('鳴らす決まり'); }
  道具.音の札.預ける({ 描く: function (箱) { function f() { 札を描く(箱, 設定へ); } 描く所.push({ 箱: 箱, f: f }); f(); }, 印: function () { return 栓.よし() ? '🔊' : '🔇'; } });

  // ---- 板（1枚だけ）: 札を押した時の中身と、「これだけ鳴らす？」
  var 板 = null, 板のあと = null;
  function 板を閉じる() { if (!板) return; var f = 板のあと; 板.remove(); 板 = null; 板のあと = null; document.removeEventListener('keydown', 板の鍵, true); if (f) f(); }
  function 板の鍵(e) { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); 板を閉じる(); } }
  function 板を出す(題) {
    板を閉じる(); 板 = 要('div', '土台-選ぶ板 ot-板', document.body); 板.setAttribute('data-払いなし', ''); var 箱 = 要('div', '選板-箱', 板); 箱.setAttribute('role', 'dialog'); 箱.setAttribute('aria-label', 題); 要('div', '選板-頭', 箱, 題);
    板.addEventListener('click', function (e) { if (道具.画面.枠の外を押したか(e, 板)) 板を閉じる(); }); document.addEventListener('keydown', 板の鍵, true); return 要('div', 'ot-中', 箱);
  }
  function 板で見せる() { var 中 = 板を出す(言.家 + 'の音'); function f() { 札を描く(中, 設定へ); var b = 要('button', '選板-ボ ot-閉', 中, 'とじる'); b.type = 'button'; b.onclick = 板を閉じる; } 描く所.push({ 箱: 中, f: f }); f(); }
  栓.聞く板を預ける(function (今, 答え) {
    var 中 = 板を出す('いまは黙ってる'), 済 = false; 要('div', 'ot-文', 中, 今.わけ + ' から、音を止めてるよ。\nまわりは大丈夫？');
    function 答(b) { if (済) return; 済 = true; 板のあと = null; 板を閉じる(); 答え(b); } 板のあと = function () { 答(false); };
    var 下 = 要('div', '選板-下', 中), a = 要('button', '選板-ボ', 下, 'やめる'), b = 要('button', '選板-ボ', 下, 'これだけ鳴らす'); a.type = b.type = 'button'; b.setAttribute('data-今', ''); a.onclick = function () { 答(false); }; b.onclick = function () { 答(true); };
  });

  // ---- 黙った時の小さな札: 声を1つ止めたら わけを出し、8秒たったら 🔇 だけに縮む。鳴るようになったら消える
  var 札 = 要('button', 'ot-札', document.body), 縮む = 0, 所の目 = null, 所の番 = 0; 札.type = 'button'; 札.hidden = true; 札.onclick = 板で見せる;
  // 札は 窓やチャットの帯の中へ入れる（上に浮かべると、中身の上に乗ってしまう）。窓が替わったら ついて行く。見るのは 札が出ている間だけ
  function 札を入れる() { 所の番 = 0; var 所 = !札.hidden && 言.札の所 && 言.札の所(), 親 = 所 ? 所.親 : document.body, 前 = 所 ? 所.前 || null : null; 札.toggleAttribute('data-帯', !!所); if (札.parentNode !== 親 || (前 && 札.nextSibling !== 前)) 親.insertBefore(札, 前); }
  function 所を見る(b) {
    if (!言.札の所) return; if (!b) { if (所の目) 所の目.disconnect(); 所の目 = null; 札を入れる(); return; }
    札を入れる(); if (所の目 || typeof MutationObserver !== 'function') return; 所の目 = new MutationObserver(function () { if (!所の番) 所の番 = setTimeout(札を入れる, 60); });
    所の目.observe(document.documentElement, { attributes: true }); 所の目.observe(document.body, { attributes: true, attributeFilter: ['hidden', 'data-最大'], subtree: true });
  }
  function 札の印() { if (栓.よし()) { 札.hidden = true; 所を見る(false); clearTimeout(縮む); return; } if (!札.hidden) 札の字(); }
  function 札の字() { var n = 栓.今(), 小 = 札.hasAttribute('data-小'); 札.textContent = 小 ? '🔇' : '🔇 ' + n.わけ.replace(/（.*$/, ''); 札.setAttribute('aria-label', '声は黙っているよ。わけ: ' + n.わけ + '。押すと変えられる'); }
  栓.黙ったら(function () { if (札.hidden) { 札.removeAttribute('data-小'); 札.hidden = false; 所を見る(true); clearTimeout(縮む); 縮む = setTimeout(function () { 札.setAttribute('data-小', ''); 札の字(); }, 8000); } 札の字(); });

  // ---- ⚙ 設定 → 声: 鳴らす決まり
  function 家の用(d) { return 道具.口.家(d); }
  function 家にする(b) {
    var 家 = 栓.家(), 網 = navigator.connection && navigator.connection.type;
    if (網 === 'cellular') { 道具.知らせ.出す('いまはスマホの回線だよ。家の Wi-Fi につないでから、もう一度押してね'); return; }
    道具.画面.確かめる((家.携 ? '⚠ いまは Wi-Fi ではなく、スマホの回線に見えるよ。\n' : '') + 'いまつながっているネットワークを「家」にするよ。\nスマホなら、画面の上に Wi-Fi の印が出ているのを見てから「はい」を押してね。').then(function (はい) {
      if (!はい) return; b.disabled = true;
      家の用({ 覚える: true }).then(function (r) { 道具.知らせ.出す(r && r.済 && r.家 ? '🏠 ここを家にしたよ。これからは、家の外では黙るね' : '覚えられなかったよ。少し待って、もう一度押してね'); }, function () { 道具.知らせ.出す(言.家 + 'とのつながりが切れているみたい。少し待って、もう一度押してね'); }).then(function () { b.disabled = false; 描き直す(); });
    });
  }
  function 段を描く() {
    段.textContent = ''; var d = 栓.決め(), 家 = 栓.家(), 数 = 家.数 || 0;
    var 上 = 要('div', 'ot-札の中', 段); 札を描く(上);
    部.見出し(段, '🏠 家の外では黙る');
    要('div', 'ot-様', 段, !数 ? 'まだ家を覚えていないよ。覚えるまでは、場所では止まらない（前と同じ）' : 家.状 === '家' ? '✅ いまは家にいる' : 家.状 === '外' ? '🚪 いまは家の外（覚えた家とは ちがうネットワーク）' : '… いまは分からない（つながりが切れている。分からない間は黙る）').setAttribute('data-家', !数 ? '無' : 家.状);
    if (家.状 !== '家') { var b = 部.ボタン(段, { 絵: '🏠', 字: 数 ? 'ここも家にする' : 'ここを家にする', 押す: function () { 家にする(b); } }); b.setAttribute('data-音', '家'); }
    if (数) {
      部.スイッチ(段, { 字: '家の外では黙る', 値: d.場所, 変わる: function (v) { 変える(function (x) { x.場所 = v; }); } });
      部.ボタン(段, { 絵: '🧹', 字: '覚えた家を忘れる', 形: '小', 押す: function () { 道具.画面.確かめる('覚えた家を全部忘れるよ。\n忘れると、また家を覚えるまで、場所では止まらなくなるよ。いい？').then(function (はい) { if (はい) 家の用({ 忘れる: true }).then(function () { 道具.知らせ.出す('家を忘れたよ'); 描き直す(); }, function () { 道具.知らせ.出す(言.家 + 'とのつながりが切れているみたい。少し待って、もう一度押してね'); }); }); } });
    }
    部.空(段, '家の Wi-Fi（ネットワーク）につながっている時だけ鳴らすよ。1回覚えれば、スマホもパソコンも同じ家。家にいるのに「家の外」と出たら、「ここも家にする」を押してね（回線の番号が変わった時など）。');
    部.見出し(段, '📅 予定に合わせる'); var y = d.予定;
    部.スイッチ(段, { 字: '今日の予定が終わるまで黙る', 値: y.入, 変わる: function (v) { 変える(function (x) { x.予定.入 = v; }); if (v) 予定を読む(); } });
    if (y.入) {
      var 様 = 要('div', 'ot-様', 段, 予定の字()); 様.setAttribute('data-予定', '');
      var 帯2 = 部.帯(段); [['前', [0, 15, 30, 60, 90, 120]], ['後', [0, 15, 30, 60, 90, 120]]].forEach(function (m) {
        function 間の字(n) { return m[0] === '前' ? (n ? n + '分前から' : '始まりから') : (n ? '終わって' + n + '分まで' : '終わりまで'); }
        var b = 部.ボタン(帯2, { 絵: m[0] === '前' ? '🚪' : '🏠', 字: 間の字(y[m[0]]), 形: '小', 押す: function () { 部.選ぶ札(b, { 題: m[0] === '前' ? 'いつから黙る？' : 'いつまで黙る？', 候補: m[1].map(function (n) { return { 名: 間の字(n), 今: n === y[m[0]], 分: n }; }), 選んだ: function (_, x) { 変える(function (z) { z.予定[m[0]] = x.分; }); } }); } }); b.setAttribute('data-予定の', m[0]);
      });
      部.スイッチ(段, { 字: '仕事の予定（💼）だけ見る', 値: y.仕事だけ, 変わる: function (v) { 変える(function (x) { x.予定.仕事だけ = v; }); } });
    }
    部.空(段, '朝の一枚と同じカレンダーの、時刻のある予定だけを見るよ（終日は見ない。題も見ない）。予定と予定の間も黙って、最後の予定が終わったら鳴る。' + (y.入 ? '早く終わる予定しか入っていない日は、仕事中に鳴り出すことがあるの。心配なら、下の「鳴らさない時間」か「家の外では黙る」も一緒に使ってね。' : ''));
    部.見出し(段, '🕘 鳴らさない時間');
    d.表.forEach(function (x, i) {
      var 行 = 要('div', 'ot-行', 段), 直す = function (f) { 変える(function (y) { if (y.表[i]) f(y.表[i]); }); }; if (!x.入) 行.setAttribute('data-切', '');
      var 上 = 要('div', 'ot-時', 行); 時の欄(上, '始まり', x.始, function (v) { 直す(function (y) { y.始 = v; }); }); 要('span', '', 上, '〜'); 時の欄(上, '終わり', x.終, function (v) { 直す(function (y) { y.終 = v; }); });
      var 入 = 要('button', 'ot-小', 上, x.入 ? '入' : '切'); 入.type = 'button'; 入.setAttribute('aria-pressed', x.入 ? 'true' : 'false'); 入.setAttribute('aria-label', 'この時間を使う'); 入.onclick = function () { 直す(function (y) { y.入 = !y.入; }); };
      var 消 = 要('button', 'ot-小', 上, '✕'); 消.type = 'button'; 消.setAttribute('aria-label', 'この時間を消す'); 消.onclick = function () { 変える(function (y) { y.表.splice(i, 1); }); };
      var 曜 = 要('div', 'ot-曜', 行); 曜の順.forEach(function (n) { var b = 要('button', 'ot-日', 曜, 曜の字.charAt(n)), 有 = x.曜.indexOf(n) >= 0; b.type = 'button'; b.setAttribute('aria-pressed', 有 ? 'true' : 'false'); b.setAttribute('aria-label', 曜の字.charAt(n) + '曜日'); b.onclick = function () { 直す(function (y) { y.曜 = 有 ? y.曜.filter(function (m) { return m !== n; }) : y.曜.concat([n]); }); }; });
      if (!x.曜.length) 要('div', 'ot-注', 行, '曜日を選ぶと効くよ'); else if (x.始 >= x.終) 要('div', 'ot-注', 行, x.始 === x.終 ? '始まりから 丸1日' : '夜をまたいで、次の日の ' + x.終 + ' まで');
    });
    function 足す(曜, 始, 終) { 変える(function (y) { if (y.表.length >= 12) { 道具.知らせ.出す('12こまでだよ'); return; } y.表.push({ id: Date.now().toString(36), 曜: 曜, 始: 始, 終: 終, 入: true }); }); }
    if (!d.表.length) 部.空(段, 'まだ何も入っていないよ。下の見本を押すと入るから、時間と曜日を直して使ってね。');
    var 帯 = 部.帯(段); [['平日の昼', [1, 2, 3, 4, 5], '08:30', '17:30'], ['毎日の夜中', [0, 1, 2, 3, 4, 5, 6], '23:00', '07:00']].forEach(function (m) { 部.ボタン(帯, { 絵: '＋', 字: m[0] + '（' + m[2] + '〜' + m[3] + '）', 形: '小', 押す: function () { 足す(m[1], m[2], m[3]); } }); });
    部.空(段, 'この時間は、家にいても黙るよ。どうしても鳴らしたい日は、上の「今日は鳴らす」を押してね。\n止まるのは ' + 言.家 + 'の声と音ぜんぶ（返事・会話・ひとりごと・LINEとお知らせの声・秘密の部屋・曲・ゲーム・動画）。字の返事は、いつもどおり出るよ。');
  }
  function 時の欄(親, 名, 値, f) { var i = 要('input', 'ot-時の欄', 親); i.type = 'time'; i.required = true; i.value = 値; i.setAttribute('aria-label', 名); i.onchange = function () { if (i.value && i.value !== 値) f(i.value); }; return i; }
  段 = 道具.設定.置く({ 名前: '鳴らす決まり', 絵: '🔊', 見えた: 段を描く }); 描く所.push({ 箱: 段, f: function () { if (段.offsetParent && !(document.activeElement && document.activeElement.type === 'time' && 段.contains(document.activeElement))) 段を描く(); } });
  }
  return { 作る: 作る, 決める: 決める };
});
// ==== ここまで ====
})(typeof window === 'object' ? window : this);
// つなぎ（部品表.json に書いてある、この作品だけの分。物 = 上の部品）
(function (物) {
物.決める({ 家: '宿', 札の所: function () { var d = document, 頭 = d.documentElement.hasAttribute('data-話す') && d.querySelector('.土台-話す:not([hidden])>.土台-話す頭'); if (頭) return { 親: 頭, 前: 頭.querySelector('.土台-版') || 頭.lastChild }; var 上 = null; d.querySelectorAll('.土台-ページ[data-窓]:not([hidden])>.wk-帯').forEach(function (e) { if (!上 || (+e.parentNode.style.zIndex || 0) >= (+上.parentNode.style.zIndex || 0)) 上 = e; }); return 上 ? { 親: 上, 前: 上.querySelector('.wk-共有') || 上.querySelector('[aria-label="最小化"]') } : null; } }); 土台.塊を登録({ 名前: '音の元栓', 版: 'v4', 道具: ['元栓', '音の札', '今日の予定', '画面', '部品', '設定', 'しまう', '知らせ', '口', '小窓'], 席: 'なし', 聞く: [], 出す: [] }, function (道具) { 物.作る(道具); });
})(typeof module === 'object' && module.exports ? module.exports : window.音の元栓);
