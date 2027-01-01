// 話しかけた記録（版1: 01-02 頼まれた事: 話しかけても返事が無い時、どこで落ちたかを 推測でなく記録で見られるように）
// 縦: 耳に入った声の1回ごとに「聞こえた → 字 → 返事 → 声」の どこまで行ったかと、落ちた所のわけを ためて見せる、ただ1つの所。⚙ 設定 → 👂 話しかけた記録。
// 横: 声で話す（チャットの ●・ベッド）・入力欄の 🎤・ボイスメモ が 合図 耳の記録 を出し、ここが id で寄せる。耳が2つ（宿の録音・スマホの文字起こし）あっても 見る所は1つ。
// 守り: 話した言葉そのものは この端末の しまう だけ。外（パソコンの見張りの記録）へ渡すのは 数と わけ だけを1行。
土台.塊を登録({ 名前: '話しかけた記録', 版: 'v1', 道具: ['しまう', '掲示板', '口', '設定', '部品', '鍵'], 席: 'なし', 聞く: ['耳の記録'], 出す: [] }, function (道具) {
  var 部 = 道具.部品, 上限 = 200, 段 = null, 見せる数 = 40;
  var 雑 = /^(物音|変わらない音|短い|返事の声)$/; // 声ではなかった物。10分のうちの同じわけは1行に寄せる
  var 品 = 道具.しまう.読む('品', []); if (!Array.isArray(品)) 品 = [];
  var 送った時 = +道具.しまう.読む('送った時', 0) || 0, 針 = 0;
  function しまう() { clearTimeout(針); 針 = setTimeout(いま, 800); }
  function いま() { clearTimeout(針); 針 = 0; 品 = 品.slice(-上限); 道具.しまう.書く('品', 品); if (段 && 段.isConnected && 段.offsetParent) 描く(); }
  window.addEventListener('pagehide', function () { if (針) いま(); });

  道具.掲示板.聞く(道具.合図.耳の記録, function (d) {
    if (!d || typeof d !== 'object') return;
    if (d.締める) { 一行を送る(); return; }
    if (!d.id) return;
    var x = null, i; for (i = 品.length - 1; i >= 0 && !x; i--) if (品[i].id === d.id) x = 品[i];
    if (!x) {
      if (!d.所) return;
      var 今 = +d.時 || Date.now();
      if (d.落 && 雑.test(d.落)) for (i = 品.length - 1; i >= 0; i--) { var y = 品[i]; if (今 - y.時 > 6e5) break; if (y.所 === d.所 && y.落 === d.落) { y.回 = (y.回 || 1) + 1; しまう(); return; } }
      x = { id: String(d.id), 所: String(d.所), 時: 今 }; 品.push(x);
    }
    ['秒', '字', '字数', '返', '声', '代', '落', '数', '止', '耳'].forEach(function (k) { if (d[k] != null) x[k] = typeof d[k] === 'string' ? d[k].slice(0, 120) : d[k]; });
    if (d.文) x.文 = String(d.文).slice(0, 200); // この端末の中だけ
    しまう();
  });

  // どこまで行ったか
  function 話か(x) { return /^(●|ベッド)/.test(x.所); }
  function 着いた(x) { return x.声 ? '声' : x.返 ? '返事' : x.字 ? '字' : '聞こえた'; }
  function 済み(x) { return 話か(x) ? !!x.声 && !x.落 : !!x.字; }
  function 道のり(x) {
    var 列 = ['聞こえた' + (x.秒 ? ' ' + x.秒 + '秒' : '')];
    if (x.字) 列.push('字' + (x.字数 ? ' ' + x.字数 + '字' : ''));
    if (x.返) 列.push('返事' + 経(x.字, x.返)); if (x.声) 列.push((x.代 ? '声（この端末の声）' : '声') + 経(x.字, x.声));
    return 列.join(' → ') + (x.落 ? ' → ✕ ' + x.落 + (x.回 > 1 ? '（' + x.回 + '回）' : '') : x.止 && !x.声 ? ' → 自分で止めた' : '');
  }
  function 経(a, b) { return a && b >= a && b - a < 6e5 ? ' ' + ((b - a) / 1000).toFixed(1) + '秒' : ''; }
  function 二(n) { return ('0' + n).slice(-2); }
  function 時の字(t) { var d = new Date(t); return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + d.getHours() + ':' + 二(d.getMinutes()) + ':' + 二(d.getSeconds()); }
  function 数える(列) {
    var n = { 聞: 0, 字: 0, 返: 0, 声: 0 }, わけ = {};
    列.forEach(function (x) {
      if (x.落 && !x.字 && 雑.test(x.落)) { わけ[x.落] = (わけ[x.落] || 0) + (x.回 || 1); return; }
      n.聞++; if (x.字) n.字++; if (x.返) n.返++; if (x.声) n.声++; if (x.落) わけ[x.落] = (わけ[x.落] || 0) + (x.回 || 1);
    });
    return '聞こえた' + n.聞 + '・字' + n.字 + '・返事' + n.返 + '・声' + n.声 + (Object.keys(わけ).length ? '／落ちた ' + Object.keys(わけ).map(function (k) { return k + わけ[k]; }).join('・') : '');
  }
  function 描く() {
    if (!段) return; 段.innerHTML = '';
    var 日 = 品.filter(function (x) { return Date.now() - x.時 < 864e5; });
    部.様子(段, 品.length ? 'この24時間: ' + 数える(日) : 'まだ記録がないよ。● や 🎤 で話すと、ここに1回ずつ並ぶよ');
    部.空(段, '話した言葉は この端末の中だけ。外へは出ないよ（数と わけ だけ、パソコンの見張りの記録に1行残る）。');
    var 前の = 道具.しまう.共に読む('マイク/小窓の聞き方', '録音') === '文字起こし'; // 入力欄 の 🎤 が読む
    部.ボタン(部.帯(段), { 字: '小窓の🎤: ' + (前の ? 'スマホの文字起こし' : '途切れない録音') + '（押すと ' + (前の ? '途切れない録音' : 'スマホの文字起こし') + ' に替わる）', 形: '小', 押す: function () { 道具.しまう.共に書く('マイク/小窓の聞き方', 前の ? '録音' : '文字起こし'); 描く(); } });
    var 親 = 部.一覧(段);
    品.slice(-見せる数).reverse().forEach(function (x) {
      var 行 = 部.行(親, { 絵: x.落 ? (雑.test(x.落) ? '・' : '⚠') : 済み(x) ? '✅' : '…', 題: x.文 ? '「' + x.文 + '」' : x.落 && 雑.test(x.落) ? '声ではなさそうな音' : '（字になっていない声）', 横: x.所, 下: 時の字(x.時) + '　' + 道のり(x) + (x.耳 ? '（' + x.耳 + '）' : '') });
      try { 行.setAttribute('data-耳の記録', 着いた(x)); } catch (e) { }
    });
    if (品.length > 見せる数) 部.ボタン(部.帯(段), { 字: 'もっと前も見る', 形: '小', 押す: function () { 見せる数 = 上限; 描く(); } });
  }
  段 = 道具.設定.置く({ 名前: '話しかけた記録', 絵: '👂', 見えた: 描く });

  // 終わった時に、前に送ってからの 数と わけ だけを1行（話した言葉は入れない）
  function 一行を送る() {
    var 新 = 品.filter(function (x) { return x.時 > 送った時; }); if (!新.length || 道具.鍵.見本か()) return;
    var 所 = {}; 新.forEach(function (x) { (所[x.所] = 所[x.所] || []).push(x); });
    var 文 = '⚙耳の記録 ' + 時の字(新[0].時) + '〜' + 時の字(新[新.length - 1].時) + ' ' + Object.keys(所).map(function (k) { return k + ': ' + 数える(所[k]); }).join(' ｜ ');
    送った時 = 新[新.length - 1].時; 道具.しまう.書く('送った時', 送った時); いま();
    try { Promise.resolve(道具.口.呼ぶ(道具.道.声だけ, { id: 声idを作る(), 欄: 'みんな', 種類: '声だけ', 本文: 文.slice(0, 500), 宛先: '愛莉', 送り方: 'チャット' }, { ms: 15000 })).catch(function () { }); } catch (e) { }
  }
  function 声idを作る() { var d = new Date(Date.now() + 9 * 3600e3); return d.getUTCFullYear() + 二(d.getUTCMonth() + 1) + 二(d.getUTCDate()) + '-' + 二(d.getUTCHours()) + 二(d.getUTCMinutes()) + 二(d.getUTCSeconds()) + '-' + (Math.random().toString(36).slice(2, 6) + '0000').slice(0, 4); }
});
