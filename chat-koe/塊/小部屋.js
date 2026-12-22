// 小部屋 版6（12-22 ケンジ「立ち絵は3」）: セツナの止まった絵を 立ち_褐色 に（前の 立ち.webp は残してある）
// 小部屋 版5（12-19 ケンジ「もう少しキャラが滑らかに動いて、背景はきゃんばとかで描く感じ。既にある部屋で何とかなるなら使いまわしてもいい」）:
//   背景は広間の絵を使い回して1枚にした（絵/広間/kb_部屋.webp：広間の殻・本棚・ソファ・灯・机・鉢・敷物。窓の向こうは kb_空.webp がゆっくり流れる）。
//   2人は広間と同じ動く服（セツナ・愛莉の星空ドレスの 立つ/歩く/座る/寝る）。歩く絵が出てから動き出す（スーッと滑らない）。
//   動画の入れ替えは広間と同じ: 新しい絵が出るまで前を残し、出た瞬間に前を消す（二重にもすき間にもならない）。動画が無い時はこれまでの絵と CSS の動き
// 小部屋 版4（12-19 ケンジ「上のとこはもうちょい動いてると嬉しい・クオリティも上げたい・キャラは大きく・飛び出してるとこは直して」）:
//   進捗の帯の中で、2人が気ままに歩く（行き先へ歩いて、着いたら座る・打つ・のび・手をふる）。位置は % なので帯の幅に合う。はみ出しは CSS で切る。
//   動きは CSS だけ（次の行き先を数秒ごとに決めるだけ。帯が見えない時は止まる）
// 小部屋 版3（12-19 ケンジ「作業部屋の様子はタブの中に」）: 📋 進捗のタブの上の帯に置かれる（チャットには出さない）。そこでは丸めない・押しても何もしない
// 小部屋 版2（12-19）: 押すと 📋 進捗。丸めるのは右上の –。あなたの番の数を赤い印で
// 小部屋（版1 12-19 ケンジ「チャットの中に、小さいマスコットが動いてたり休憩してたりの状態が見れる小さな窓」「どうぶつの森みたいな」「愛莉とせつながいるといいかな」）
//   チャットのすみに浮く小さな部屋。愛莉とセツナが住んでいて、愛莉の様子で家具と動きが変わる。列は増やさない（チャットの上に重ねる）。
//   様子の元は2つ:
//    ① 宿の道 愛莉の様子（愛莉の Claude Code のフックが置く {状態, 一行, 時}。サーバーにまだ無い間は聞かない）＝ 愛莉への頼み34
//    ② チャットの返事待ち（チャットが 様子('愛莉', '作業中', '返事を考え中') を言う）
//   状態: 作業中（机でパソコン）・けんじ待ち（前に出て手をふる・？）・休憩中（ソファでお茶）・おやすみ（ソファで寝る）・つながってない（灰色）
//   セツナはいつも気ままに歩いたり座ったり（愛莉が休憩中ならとなりに座る）。動きは CSS だけ（動画は使わない＝軽い）。押すと小さく丸める
//   絵は今は立ち絵を小さく使う。ちびの絵ができたら 絵 の2行を替えるだけ
土台.塊を登録({ 名前: '小部屋', 版: 'v6', 道具: ['小部屋', '口', '鍵', 'しまう', '画面', '掲示板', '動く絵'], 席: 'なし', 聞く: ['進捗の数'], 出す: [] }, function (道具) {
  var 蔵 = 道具.しまう;
  var 絵 = { 愛莉: '絵/愛莉_ちび.webp', セツナ: '絵/セツナ/立ち_褐色.webp' };
  var 字 = { 作業中: '作業中', けんじ待ち: 'ケンジ待ち', 休憩中: '休憩中', おやすみ: 'おやすみ', つながってない: 'つながってない' };
  var 席 = null, 部屋 = null, 一行 = null, 様 = { 状態: '休憩中', 一行: '', 元: '' }, 手元 = { 状態: '', 一行: '' }, 宿の = null;
  var 聞く針 = 0, 道がない = false, しくじり = 0, 印 = null, 数 = { あなたの番: 0, 作業中: 0 };
  function 要(t, c, 親, s) { var e = document.createElement(t); if (c) e.className = c; if (s != null) e.textContent = s; if (親) 親.appendChild(e); return e; }

  function 作る() {
    部屋 = 要('div', 'kb-部屋', 席); 部屋.setAttribute('role', 'button'); 部屋.setAttribute('tabindex', '0');
    要('div', 'kb-空', 部屋); 要('div', 'kb-地', 部屋); // 版5: 窓の向こうの空（流れる）と、広間の絵の部屋
    要('div', 'kb-家具 kb-机', 部屋, '💻');
    ['愛莉', 'セツナ'].forEach(function (n) {
      var c = 要('div', 'kb-子', 部屋); c.setAttribute('data-だれ', n);
      var 体 = 要('div', 'kb-体', c), 向 = 要('div', 'kb-向き', 体), im = 要('img', 'kb-絵', 向); im.alt = n; im.decoding = 'async'; im.draggable = false; im.src = 絵[n];
      c.動箱 = 要('div', 'kb-動箱', 向); c.古い = [];
      要('span', 'kb-吹', c);
    });
    一行 = 要('div', 'kb-一行', 部屋);
    // 版2（12-19 ケンジ「愛莉の進捗が見れれば不安が減る」）: 押すと 📋 進捗 が開く。丸めるのは右上の小さな – （丸めた後は押すと開く）。あなたの番の数を赤い印で
    印 = 要('span', 'kb-数', 部屋); 印.hidden = true;
    var 丸め = 要('button', 'kb-丸め', 部屋, '–'); 丸め.type = 'button'; 丸め.setAttribute('aria-label', '小さく丸める');
    丸め.onclick = function (e) { e.stopPropagation(); 席.setAttribute('data-丸', ''); 蔵.書く('丸める', true); };
    部屋.onclick = function () {
      if (席.hasAttribute('data-丸')) { 席.removeAttribute('data-丸'); 蔵.書く('丸める', false); return; }
      if (席.closest('[data-ページ="進捗"]')) return; // 版3: 進捗のタブの上の帯にいる時は、押しても何もしない（もう進捗の中）
      try { 道具.画面.ページを見せる('進捗'); } catch (e) { }
    };
    部屋.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); 部屋.onclick(); } };
    if (蔵.読む('丸める', false) && !席.closest('[data-ページ="進捗"]')) 席.setAttribute('data-丸', '');
    描く(); 動かす();
  }
  // ---- 版4: 気ままに歩く。居場所は帯の幅の %（左から）
  var 場 = { ソファ: 15, 窓: 40, 棚: 12, 前: 50, 机: 74, 木: 92 }, 動く針 = 0, 前の状態 = '';
  function 子(n) { return 部屋 && 部屋.querySelector('[data-だれ="' + n + '"]'); }
  // 動く服（広間と同じ）。ポーズ: 歩く・座る・寝る、それ以外は 立つ
  var 服 = { セツナ: 'gh:セツナ_', 愛莉: 'gh:愛莉_星空ドレス_' };
  function ポーズに(動き) { return 動き === '歩く' || 動き === '座る' || 動き === '寝る' ? 動き : '立つ'; }
  function 着せる(c, n, ポ, 出たら) {
    if (c.今ポ === ポ) { if (出たら) 出たら(); return; }
    c.今ポ = ポ; clearInterval(c.見張り);
    if (c.層) c.古い.push([c.描き, c.層]);
    function 前を消す() { c.古い.forEach(function (q) { try { if (q[0]) q[0].止める(); } catch (e) { } if (q[1] && q[1].parentNode) q[1].parentNode.removeChild(q[1]); }); c.古い = []; }
    var 層 = 要('div', 'kb-動層', c.動箱); 層.setAttribute('data-ポ', ポ); c.層 = 層;
    var 描き = null; try { 描き = 道具.動く絵.出す(層, { 鍵: 服[n] + ポ + '.webm' }); } catch (e) { }
    c.描き = 描き; var 回 = 0;
    c.見張り = setInterval(function () {
      if (c.層 !== 層) { clearInterval(c.見張り); return; }
      var cv = 層.querySelector('canvas');
      if (cv && cv.style.visibility !== 'hidden') { clearInterval(c.見張り); 前を消す(); c.setAttribute('data-動く', ''); if (出たら) 出たら(); }
      else if (++回 > 12) { clearInterval(c.見張り); if (出たら) 出たら(); } // 1.2秒で出なければ待たずに動く（前の絵のまま）
    }, 100);
  }
  function 行く(n, x, 着いたら, 床) {
    var c = 子(n); if (!c) return 0;
    var 今 = parseFloat(c.style.left); if (isNaN(今)) 今 = n === '愛莉' ? 場.机 : 場.前;
    var 遠さ = Math.abs(x - 今), 秒 = Math.max(0.6, 遠さ * 0.11), 着 = 着いたら || '立つ';
    clearTimeout(c.着く);
    if (遠さ < 1) { c.setAttribute('data-動き', 着); 着せる(c, n, ポーズに(着)); return 0; }
    c.toggleAttribute('data-左', x < 今);
    c.setAttribute('data-動き', '歩く');
    着せる(c, n, '歩く', function () { // 歩く絵が出てから動き出す（スーッと滑らない）
      c.style.transitionDuration = 秒 + 's'; c.style.left = x + '%'; c.style.bottom = (床 == null ? 10 : 床) + '%';
      c.着く = setTimeout(function () { c.setAttribute('data-動き', 着); 着せる(c, n, ポーズに(着)); }, 秒 * 1000);
    });
    return 秒;
  }
  function くじ(a) { return a[Math.floor(Math.random() * a.length)]; }
  function 間(a, b) { return a + Math.random() * (b - a); }
  function 一手() {
    var s = 様.状態, 変わった = s !== 前の状態; 前の状態 = s;
    // 愛莉: 様子に合わせる
    if (s === '作業中') { if (変わった || Math.random() < 0.75) 行く('愛莉', 場.机 - 7, '座る', 18); else 行く('愛莉', くじ([場.棚 + 8, 場.窓]), 'のび'); }
    else if (s === 'けんじ待ち') 行く('愛莉', 場.前, '手をふる');
    else if (s === 'おやすみ') 行く('愛莉', 場.ソファ, '寝る', 16);
    else if (s === 'つながってない') 行く('愛莉', 場.机 - 7, '立つ');
    else if (Math.random() < 0.45) 行く('愛莉', 場.ソファ + 2, '座る', 14); else 行く('愛莉', 間(18, 70), くじ(['立つ', 'のび']));
    // セツナ: 気まま（愛莉が休むならとなりに座ることも）
    var r = Math.random();
    if ((s === '休憩中' || s === 'おやすみ') && r < 0.35) 行く('セツナ', 場.ソファ + 9, '座る', 14);
    else if (r < 0.2) 行く('セツナ', 間(30, 60), 'ゆれる');
    else if (s === '作業中' && r < 0.35) 行く('セツナ', 場.机 + 8, '立つ');
    else 行く('セツナ', 間(8, 92), くじ(['立つ', '立つ', 'のび']));
  }
  function 動かす() {
    clearTimeout(動く針);
    var 見える = 部屋 && 部屋.isConnected && !document.hidden && !席.closest('[hidden]');
    if (見える) 一手();
    動く針 = setTimeout(動かす, 見える ? 間(5000, 9000) : 4000);
  }
  // 宿の様子（①）があればそれ、なければチャットの返事待ち（②）
  function 決める() {
    var 宿 = 宿の && 宿の.状態 ? 宿の : null;
    if (宿 && 宿.状態 === '作業中' && 宿.時 && Date.now() - 宿.時 > 30 * 60000) 宿 = { 状態: 'つながってない', 一行: 'パソコンとつながってないかも' };
    if (手元.状態 && (!宿 || 宿.状態 === '休憩中' || 宿.状態 === 'おやすみ')) 様 = { 状態: 手元.状態, 一行: 手元.一行, 元: 'チャット' };
    else if (宿) 様 = { 状態: 字[宿.状態] ? 宿.状態 : '作業中', 一行: String(宿.一行 || '').slice(0, 40), 元: '宿' };
    else 様 = { 状態: '休憩中', 一行: '', 元: '' };
  }
  function 描く() {
    if (!部屋) return; 決める();
    部屋.setAttribute('data-状態', 様.状態);
    部屋.setAttribute('aria-label', '愛莉の様子: ' + 字[様.状態] + (様.一行 ? '・' + 様.一行 : '') + '（押すと進捗）' + (数.あなたの番 ? '・ケンジの番 ' + 数.あなたの番 : ''));
    一行.textContent = 字[様.状態] + (様.一行 ? '・' + 様.一行 : '');
    var 吹 = { 作業中: '…', けんじ待ち: '？', 休憩中: '☕', おやすみ: '💤', つながってない: '' };
    部屋.querySelector('[data-だれ="愛莉"] .kb-吹').textContent = 吹[様.状態] || '';
    if (前の状態 && 前の状態 !== 様.状態) 一手(); // 様子が変わったらすぐ動く
  }
  // ① 宿に聞く（チャットが見えている間だけ。道が無いと分かったら聞かない）
  function 聞く() {
    clearTimeout(聞く針);
    if (道がない || !席 || !席.isConnected || document.hidden || !道具.鍵.使える() || !道具.道.愛莉の様子) return;
    var 箱 = 席.closest('[data-ページ]'); if (箱 && 箱.hidden) { 聞く針 = setTimeout(聞く, 20000); return; }
    道具.口.呼ぶ(道具.道.愛莉の様子, {}, { ms: 15000 }).then(function (r) {
      if (r && r.状態) { 宿の = { 状態: String(r.状態), 一行: String(r.一行 || ''), 時: +r.時 || 0 }; 描く(); }
      else if (r && (r.無 || r.済 === false)) 道がない = true;
      しくじり = 0;
    }, function (e) { しくじり++; if (e && /無い|ない|unknown|404/i.test(String(e.message || e))) 道がない = true; }).then(function () { if (!道がない) 聞く針 = setTimeout(聞く, しくじり >= 3 ? 300000 : 20000); }); // 3回続けてだめなら5分に1回
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) { 聞く(); if (部屋) 動かす(); } });
  道具.掲示板.聞く(道具.合図.進捗の数, function (d) {
    数 = { あなたの番: +(d && d.あなたの番) || 0, 作業中: +(d && d.作業中) || 0 };
    if (印) { 印.hidden = !数.あなたの番; 印.textContent = 数.あなたの番 > 9 ? '9+' : String(数.あなたの番); }
    描く();
  });

  道具.小部屋.預ける({
    置く: function (箱) { if (!箱 || 席 === 箱) return; 席 = 箱; 席.classList.add('kb'); 作る(); setTimeout(聞く, 1500); },
    // 様子(だれ, 状態, 一行): チャットの返事待ちから。状態 '' で手元の様子をやめる
    様子: function (だれ, 状態, 一行字) { if (だれ !== '愛莉') return; 手元 = { 状態: 字[状態] ? 状態 : '', 一行: String(一行字 || '').slice(0, 40) }; 描く(); }
  });
});
