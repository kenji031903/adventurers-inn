// 試着室（版1）: マスコットの子・服・ポーズを選んで、宿の上の子に着せる塊。「何を出すか」だけを決める（抜く・描くは 動く絵）。
// 静止画は 絵/試着_<子>_<服>_<ポーズ>.webp（下の表に1行足すだけで増える）。動く服は宿の引き出し（試着室/動く服/<子>/<服>/<ポーズ>.mp4）。
// 版2: 着替えたに ポーズの組 を足す（宿の上の子が歩く・寝る）。ミストの騎士を外した
// 選んだら 合図「着替えた」を出す。宿の上の子（マスコットの塊）が聞いて着替える。
土台.塊を登録({ 名前: '試着室', 版: 'v2', 道具: ['席', '画面', '口', '部品', 'しまう', '知らせ', '掲示板', '動く絵'], 席: 'ページ', 聞く: [], 出す: ['着替えた'] }, function (道具) {
  var 部 = 道具.部品, 道 = 道具.道, 要 = 部.要;
  var 子たち = ['愛莉', 'ミスト', '奈央', 'ヒナタ'], ポーズたち = ['立つ', '座る', '歩く', '話す', '寝る'];
  var 静止画 = { 愛莉: { ドレス: ['立つ', '座る', '歩く', '寝る'] } }; // ミストの騎士は服だけの絵だったので外した（ケンジ 12-18）
  var 動く = {}, 読んだ = false;
  var 今 = 道具.しまう.読む('選び', { 子: '愛莉', 服: 'いつもの', ポーズ: '立つ' });
  if (今.子 === 'ミスト' && 今.服 === '騎士') 今.服 = 'いつもの';
  var 箱 = 道具.席.ページ({ 名前: '試着室', 絵: '🪞', 見えた: function () { if (!読んだ) 動く服を読む(); 描く(); }, 隠れた: function () { if (描き) 描き.止める(); 描き = null; } });
  箱.classList.add('yb', 'fi');
  var 子の札 = 部.札たち(箱, 子たち.map(function (n) { return { 名: n }; }), function (n) { if (今.子 !== n) { 今.子 = n; 今.服 = 'いつもの'; } 描く(); });
  var 中 = 部.中(箱);
  var 服の帯 = 部.帯(中), ポーズの帯 = 部.帯(中), 舞台 = 要('div', 'fi-舞台', 中), 言 = 部.様子(中, '');
  var 下 = 部.帯(中);
  部.ボタン(下, { 字: 'この服を着せる', 絵: '🎀', 形: '送る', 押す: function () {
    道具.しまう.書く('選び', 今);
    道具.掲示板.出す(道具.合図.着替えた, { 子: 今.子, 絵: 絵の名(), 動く: 動くid() || null, ポーズ: ポーズの組() });
    道具.知らせ.出す(今.子 + 'が着替えたよ');
  } });
  部.ボタン(下, { 字: '動く服を読み直す', 絵: '🎬', 形: '小', 押す: function () { 動く服を読む(true); } });
  var 描き = null;
  function 服たち() {
    var s = { いつもの: 1 };
    Object.keys(静止画[今.子] || {}).forEach(function (k) { s[k] = 1; });
    Object.keys(動く[今.子] || {}).forEach(function (k) { s[k] = 1; });
    return Object.keys(s);
  }
  function ある(服, ポ) { return 服 === 'いつもの' ? ポ === '立つ' : ((静止画[今.子] || {})[服] || []).indexOf(ポ) >= 0 || !!((動く[今.子] || {})[服] || {})[ポ]; }
  function 絵の名() {
    if (今.服 === 'いつもの') return '絵/C_' + 今.子 + '.webp';
    var s = (静止画[今.子] || {})[今.服] || [];
    var ポ = s.indexOf(今.ポーズ) >= 0 ? 今.ポーズ : s[0];
    return ポ ? '絵/試着_' + 今.子 + '_' + 今.服 + '_' + ポ + '.webp' : '絵/C_' + 今.子 + '.webp';
  }
  // ポーズの組: この服で出せるポーズごとの {絵, 動く}。宿の上の子が、歩く・寝るなどを自分で切りかえるのに使う
  function ポーズの組() {
    var o = {}, 前 = 今.ポーズ;
    ポーズたち.forEach(function (p) { if (!ある(今.服, p)) return; 今.ポーズ = p; o[p] = { 絵: 絵の名(), 動く: 動くid() || null }; });
    今.ポーズ = 前; return o;
  }
  function 動くid() { var a = ((動く[今.子] || {})[今.服] || {})[今.ポーズ]; return a && a.length ? a[0] : ''; }
  function 描く() {
    子の札.帯.querySelectorAll('.部-札').forEach(function (b) { if (b.textContent === 今.子) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
    服の帯.innerHTML = ''; ポーズの帯.innerHTML = '';
    var 服 = 服たち(); if (服.indexOf(今.服) < 0) 今.服 = 'いつもの';
    服.forEach(function (n) { var b = 部.ボタン(服の帯, { 字: n, 形: '小', 押す: function () { 今.服 = n; 描く(); } }); if (n === 今.服) b.setAttribute('aria-current', 'true'); });
    if (!ある(今.服, 今.ポーズ)) 今.ポーズ = ポーズたち.filter(function (p) { return ある(今.服, p); })[0] || '立つ';
    ポーズたち.forEach(function (p) { var b = 部.ボタン(ポーズの帯, { 字: p, 形: '小', 押す: function () { 今.ポーズ = p; 描く(); } }); b.disabled = !ある(今.服, p); if (p === 今.ポーズ) b.setAttribute('aria-current', 'true'); });
    if (描き) 描き.止める(); 舞台.innerHTML = '';
    var id = 動くid();
    描き = 道具.動く絵.出す(舞台, { 鍵: id, 静止画: 絵の名(), 作る: id ? function () { return 中身を読む(id); } : null });
    言.textContent = id ? '🎬 動く服（' + 今.服 + '・' + 今.ポーズ + '）' : '静止画（' + 今.服 + '）';
  }
  function 中身を読む(id) {
    return 道具.口.呼ぶ(道.動く服の中身, { id: id }).then(function (r) {
      var b64 = r && (r.b64 || r.文); if (!b64) return null;
      var s = atob(b64), u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
      return new Blob([u], { type: r.mime || 'video/mp4' });
    });
  }
  function 動く服を読む(押した) {
    読んだ = true;
    道具.口.呼ぶ(道.動く服の一覧, {}).then(function (r) {
      if (!r || r.無) { if (押した) 道具.知らせ.出す('動く服は読めなかったよ（' + String(r && r.わけ || '') + '）'); return; }
      動く = {}; Object.keys(r).forEach(function (k) { if (k.charAt(0) !== '~' && r[k] && typeof r[k] === 'object') 動く[k] = r[k]; });
      描く();
      if (押した) 道具.知らせ.出す('動く服を読み直したよ');
    }, function () { if (押した) 道具.知らせ.出す('動く服は読めなかったよ'); });
  }
});
