// マスコット（版20 12-23 けんじ「設定から大きさを変えたのにそのまま」）: ここの「大きさ」は宿の中の子だけに効き、小窓（ほかのアプリの上）の子には伝わっていなかった（小窓の大きさは別の値だった）。
//   大きさは1つの値にする: 決めるのは 大きさを決める() だけ、変わったら合図「マスコットの大きさ」。小窓の橋が小窓アプリへ写し、2本の指・小窓の段で変えた分は同じ合図で戻ってくる。最後に変えた方が残る
// マスコット（版19 12-22 夜 けんじ「マスコットのことを一緒に書くような動きに」）: 今の子の名前だけを伝える合図「今の子」を足した（1つ窓でも出す。いっしょに書く が聞く）
// マスコット（版18 12-22 ケンジ「設定でセツナに替えても、小窓の子が元のまま」）: ここで替えた子は宿の中だけに効いて、小窓へは伝えていなかった。合図「マスコットの子」に 押した・選んだ・服 を付け、小窓の橋 が小窓の子も替える
// マスコット（版15 12-22 ケンジ「セツナを選択肢に」）: 子に セツナ を足した（いつもの姿が動く姿）。動きが替わる時は、次の動きが出るまで前の動きを残す（立ち絵をはさまない）
// マスコット（版14 12-22 ケンジ「愛理のマスコットの声もシステムの声で流れちゃってる」）: ひとりごとは、先に作ったその子の声（人柄 の 声で言う）で鳴らす。端末の声は、その音がまだ無い時だけ
// マスコット（版11 2026-12-21 セツナ（ケンジ「つぶやきの音が出ない」）: ときどきの ひとりごとを声でも言う（⚙ 小窓の段の 💭 ひとりごとを声でも言う ＝ 共/音:ひとりごと）。開いた直後の1回は声なし）
// マスコット（版8 12-18: メニューを持つのは ⚙ 設定で選んだ子だけ。試着室でほかの子に着せてもマスコットは替わらず、服はその子ごとに覚える）
// マスコット（版7 2026-12-18 セツナ: 部屋に入る。v243 と同じく、同じ子が2人出ない。合図「マスコットの子」で広間に今の子を伝え、
//   広間が「部屋のマスコット {いる}」と返したら、浮いている体を隠す（その子は広間の中を歩いていて、さわるとメニュー）。いない間はいつもどおり浮く）
// マスコット（版6: ⚙ に「💭 ときどき ひとりごと」の入り切り。今の宿の つぶやき）
// マスコット（版5: 大きさを ⚙ で変えられる・試着室の服に歩く・寝るなどがあれば、自分で歩いたり寝転んだりする（見ている間だけ・軽くするでは動かない））
// マスコット（版4: 試着室の「着替えた」を聞いて、服の絵か動く服を着る。版3: 子を替えるのは ⚙ 設定の段・一つ窓では宿の中に出ない）: 宿の上にいる、ちびの子。指で動かせて、さわるとメニュー（宿の機能が並ぶタイル）が開く。
// メニューは土台の1つだけ（☰ と同じもの）。入口が2つあるだけで、中身を2か所に作らない（横の仕組み）。
// 子は 愛莉・ミスト・奈央・ヒナタ。絵は今の宿のマスコットの絵（絵/ に写したもの）。いる場所・子は しまう に残す。
土台.塊を登録({ 名前: 'マスコット', 版: 'v25', 道具: ['人柄', '画面', '席', 'しまう', '知らせ', '設定', '部品', '掲示板', '動く絵', '声', '覚えた声'], 席: 'メニュー', 聞く: ['着替えた', '部屋のマスコット', 'マスコットの大きさ', 'マスコットをさわった'], 出す: ['マスコットの子', '今の子', 'マスコットの大きさ'] }, function (道具) {
  // 版12（12-22）: ひとりごとは 人柄 の塊から借りる（1か所）
  var 子たち = {}; ['愛莉', 'ミスト', '奈央', 'ヒナタ', 'セツナ'].forEach(function (n) { try { 子たち[n] = 道具.人柄.ひとりごと(n) || 道具.人柄.広間(n) || ['…']; } catch (e) { 子たち[n] = ['…']; } });
  var 名前々 = Object.keys(子たち);
  var 動き = null;
  var 体 = null, 居場所 = null, 置く = function () { }, 元へ = function () { };
  var 子 = 道具.しまう.そろえて読む('子', 道具.しまう.読む('子', '愛莉')); if (!子たち[子]) 子 = '愛莉';
  // 版8: 子を替えるのは ⚙ 設定の 🎀 マスコット だけ。前の版は試着室で別の子に着せるとマスコットまで替わっていたので、
  //  設定で選んだ印がなければ 愛莉 にもどす（その子の服は '服-子' に残す）
  var 旧服 = 道具.しまう.そろえて読む('服', 道具.しまう.読む('服', null));
  if (道具.しまう.そろえて読む('子は設定で', 道具.しまう.読む('子は設定で', false)) !== true && 子 !== '愛莉') { if (旧服) 道具.しまう.そろえて書く('服-' + 子, 旧服); 子 = '愛莉'; 道具.しまう.そろえて書く('子', 子); 旧服 = null; 道具.しまう.そろえて書く('服', null); }
  // 版13（12-22 ケンジ「着せ替えが反映されない・版が上がるたびに元に戻る」）: 前は 服 を 子 より先に読んでいて（'服-undefined'）、開くたびに いつもの服に戻っていた。
  //   子を決めてから読む。決め（子・服・大きさ・動き方）は しまう.そろえて〜 で 門の共に置き、小窓・パソコン・スマホで同じにする
  var 服 = 道具.しまう.そろえて読む('服-' + 子, 道具.しまう.読む('服-' + 子, null)) || 旧服 || null; // 服 = {絵, 動く}（試着室で選んだもの。子ごとに '服-子' に覚える）
  // 一つ窓（小窓の浮く窓で機能を1つだけ出す）のときは、宿の中のマスコットは出さない（小窓の愛莉がいるので。軽くするためにも）
  var 浮く = !道具.画面.一つ窓か();
  // 子を替えるのは ⚙ 設定の「マスコット」の段（設定は1つの窓だけ）
  var 段 = 道具.設定.置く({ 名前: 'マスコット', 絵: '🎀', 見えた: 印 });
  var 並び = 道具.部品.タイルたち(段), 札 = {};
  名前々.forEach(function (n) { 札[n] = 道具.部品.タイル(並び, { 画像: '絵/' + n + '_ちび.webp', 字: n, 押す: function () { 子 = n; 道具.しまう.そろえて書く('子', 子); 道具.しまう.そろえて書く('子は設定で', true); 服 = 道具.しまう.そろえて読む('服-' + n, 道具.しまう.読む('服-' + n, null)); 道具.しまう.そろえて書く('服', 服); if (浮く) { 着る(); 話す(); } 子を知らせる(true); 今の子を言う(); 印(); 道具.知らせ.出す(子 + ' になったよ'); } }); });
  function 印() { if (声の行) 声の様子を描く(); Object.keys(札).forEach(function (k) { if (k === 子) 札[k].setAttribute('aria-current', 'true'); else 札[k].removeAttribute('aria-current'); }); }
  道具.部品.ボタン(段, { 字: '試着室で服を選ぶ', 絵: '🪞', 押す: function () { 道具.画面.ページを見せる('試着室'); } });
  var 大 = Number(道具.しまう.そろえて読む('大きさ', 道具.しまう.読む('大きさ', 1))) || 1;
  var 大札 = document.createElement('label'); 大札.className = 'kg-説 ma-大きさ'; 大札.appendChild(document.createTextNode('大きさ '));
  var 大棒 = document.createElement('input'); 大棒.type = 'range'; 大棒.min = '0.7'; 大棒.max = String(大の上()); 大棒.step = '0.05'; 大棒.value = String(大); 大棒.setAttribute('aria-label', 'マスコットの大きさ');
  var 大字 = document.createElement('span'); 大字.textContent = Math.round(大 * 100) + '%';
  大札.appendChild(大棒); 大札.appendChild(大字); 段.appendChild(大札);
  // 版20: 大きさの上（立った高さが画面の半分まで・4倍まで。小窓アプリの2本の指と同じ決まり）
  function 大の上() { return Math.max(1, Math.min(4, Math.floor(Math.max(window.innerHeight, (window.screen || {}).height || 0) * 0.5 / 104 * 20) / 20)); }
  function 大を描く() { if (大 > Number(大棒.max)) 大棒.max = String(大); 大棒.value = String(大); 大字.textContent = Math.round(大 * 100) + '%'; }
  // 足もとの真ん中を動かさずに、宿の中の子の大きさだけ替える（隠れている時は、出た時に 元へ が置き直す）
  function 大を当てる() {
    if (!体) return; var w = 体.offsetWidth, cx = 体.offsetLeft + w / 2, 下 = 体.offsetTop + 体.offsetHeight; 体.style.setProperty('--ma-大', 大);
    if (w) 置く(cx - 体.offsetWidth / 2, 下 - 体.offsetHeight); else 元へ();
  }
  // から: '宿'（ここのつまみ・ほかの入口）か '小窓'（2本の指・小窓の段）。途中 = つまみを引いている間（しまわない）
  function 大きさを決める(v, から, 途中) {
    v = Math.round(Math.max(0.5, Math.min(5, Number(v) || 1)) * 100) / 100; var 同じ = v === 大; 大 = v; 大を描く(); if (!同じ) 大を当てる();
    if (!途中 && Number(道具.しまう.そろえて読む('大きさ', null)) !== 大) { 道具.しまう.そろえて書く('大きさ', 大); if (居場所 && 体 && 体.offsetWidth) 道具.しまう.書く('居場所', 居場所); }
    if (から !== '小窓') 道具.掲示板.出す(道具.合図.マスコットの大きさ, { 大きさ: 大, から: 'マスコット', 途中: !!途中 });
  }
  大棒.oninput = function () { 大きさを決める(大棒.value, '宿', true); };
  大棒.onchange = function () { 大きさを決める(大棒.value, '宿'); };
  道具.掲示板.聞く(道具.合図.マスコットの大きさ, function (d) { if (d && d.から === '小窓') 大きさを決める(d.大きさ, '小窓'); });
  setTimeout(function () { 道具.掲示板.出す(道具.合図.マスコットの大きさ, { 大きさ: 大, から: 'マスコット', 初め: true }); }, 0);
  var 暮らす = 道具.部品.スイッチ(段, { 字: '歩いたり寝転んだり、自分で動く（動く服のとき）', 値: 道具.しまう.そろえて読む('暮らす', 道具.しまう.読む('暮らす', true)) !== false, 変わる: function (b) { 道具.しまう.そろえて書く('暮らす', b); } });
  var 逆 = 道具.部品.スイッチ(段, { 字: '歩く向きが逆のとき、ここを入れる', 値: 道具.しまう.そろえて読む('向き逆', 道具.しまう.読む('向き逆', false)) === true, 変わる: function (b) { 道具.しまう.そろえて書く('向き逆', b); } });
  // 版6: 今の宿の「💭 つぶやき」。だれも話しかけていないときの ひとりごと（切ると黙っている）
  var ひとりごと = 道具.部品.スイッチ(段, { 字: '💭 ときどき ひとりごとを言う', 値: 道具.しまう.そろえて読む('ひとりごと', 道具.しまう.読む('ひとりごと', true)) !== false, 変わる: function (b) { 道具.しまう.そろえて書く('ひとりごと', b); if (!b && 吹) 吹.hidden = true; } });
  // 版14: 決まったセリフの声がそろっているか（足りない物はここで分かる）
  var 声の行 = document.createElement('p'); 声の行.className = 'kg-説 ma-声の様子'; 段.appendChild(声の行);
  function 声の様子を描く() {
    道具.人柄.声の様子().then(function (v) {
      声の行.textContent = '🔊 セリフの声 ' + v.ある + '/' + v.全 + '（' + Object.keys(v.子ごと).map(function (n) { return n + ' ' + v.子ごと[n].ある + '/' + v.子ごと[n].全; }).join('・') + '）' + (v.無い.length ? '。まだ無いのは端末の声で言うよ（部屋の子は字だけ）' : '') + (v.クレジット.length ? '　声: ' + v.クレジット.join('、') : '');
      声の行.title = v.無い.map(function (x) { return x.名 + '「' + x.文 + '」'; }).join('\n');
    }).catch(function () { });
  }
  道具.部品.空(段, '宿の上の子をさわるとメニュー、指で引くと動かせるよ。ここで替えると、小窓（ほかのアプリの上）の子も一緒に替わるよ。大きさも同じ。小窓だけ別の子にしたい時は「小窓」の段で。');
  // 声の見本（12-22 けんじ「ちょっと高い・イントネーションが機械っぽい」）: ⚙ の 🔊 声の見本 で、今の声と見本を続けて聞きくらべる。
  //   中身は 声/見本/一覧.json（見本を片づける時は この段ごと消す）。押すと鳴るだけで、宿の声は変わらない
  var 見本の段 = 道具.設定.置く({ 名前: '声の見本', 絵: '🔊', 見えた: 見本を描く }), 見本の中 = 道具.部品.中(見本の段), 見本を読んだ = false;
  // 12-24: 読ませる字を替えた見本は、宿を開いたら裏で先に作っておく（段を開いた時に すぐ鳴る）。測る = 並べずに、書き方で音がどう変わるかを見るだけの物
  setTimeout(function () {
    fetch('声/見本/一覧.json').then(function (r) { return r.ok ? r.json() : { 見本: [] }; }).then(function (j) { 道具.覚えた声.頼む('見本', j.見本.reduce(function (l, v) { return l.concat(v.音.filter(function (x) { return x.読み; }).map(function (x) { return { 文: x.読み, 子: x.子 }; })); }, (j.測る || []).map(function (x) { return { 文: x.読み, 子: x.子 }; }))); }).catch(function () { });
  }, 4000);
  function 見本を描く() {
    if (見本を読んだ) return; 見本を読んだ = true; 見本の中.textContent = '読みこみ中…';
    fetch('声/見本/一覧.json', { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error(String(r.status)); return r.json(); }).then(function (j) {
      見本の中.textContent = ''; 道具.部品.空(見本の中, 'セリフを押すと鳴るよ。聞くだけで、宿の声は変わらないよ。');
      j.見本.forEach(function (v) {
        道具.部品.見出し(見本の中, v.名); var p = document.createElement('p'); p.className = 'kg-説'; p.textContent = v.ちがい; 見本の中.appendChild(p);
        v.音.forEach(function (x) {
          var 札 = 道具.部品.ボタン(見本の中, { 字: x.字 || x.文, 絵: '▶', 押す: x.列 ? function () {
            道具.人柄.音を流す(x.列.map(function (f) { return /^\.\.\//.test(f) ? f.slice(3) : '見本/' + f; }), { 割りこむ: true }).then(function (r) {
              if (r === 'ない') 道具.知らせ.出す('音を読めなかったよ。もう一度押してみてね'); else if (r === 'だまる' && 道具.声.鳴っているか() === false) 道具.知らせ.出す('いまは鳴らせないみたい（マイクを使っていたら止めてね）');
            });
          } : function () { // 12-24: 読ませる字だけ替えた声（画面に出る字は今のまま）。初めの1回はパソコンに作ってもらう
            if (札.disabled) return; 札.disabled = true; var 字 = 札.querySelector('.部-ボの字'); 字.textContent = '作ってるよ…'; if (道具.声.鳴っているか()) 道具.声.さえぎる();
            道具.覚えた声.聞く(x.読み, false, x.子).then(function (r) { 札.disabled = false; 字.textContent = x.字; if (r !== 'ok') 道具.知らせ.出す('パソコンから声が来なかったよ。パソコンを起こして、もう一度押してみてね'); });
          } });
        });
      });
    }).catch(function () { 見本を読んだ = false; 見本の中.textContent = '見本を読めなかったよ。ほかの札を押してから、もう一度開いてね。'; });
  }
  // 版13: ほかの入口で替えた 子・服・大きさ が門から届いたら、ここでも着替える
  道具.しまう.そろったら(function () {
    var 新子 = 道具.しまう.そろえて読む('子', 子); if (子たち[新子]) 子 = 新子;
    服 = 道具.しまう.そろえて読む('服-' + 子, null) || null;
    大きさを決める(道具.しまう.そろえて読む('大きさ', 大), '宿');
    印(); 今の子を言う();
    if (!浮く || !体) return;
    今のポーズ = ''; 着る(); 子を知らせる();
  });
  function 今の子を言う() { 道具.掲示板.出す(道具.合図.今の子, { 子: 子 }); }
  setTimeout(今の子を言う, 0);
  // 版21（12-23 けんじ「声が再生されないー！」）: マスコットは さわってもメニューが開くだけで、声の仕組みを通っていなかった。小窓の子をさわった時（橋が知らせる）も、その子の声で言う
  道具.掲示板.聞く(道具.合図.マスコットをさわった, function (d) {
    var 名 = d && 子たち[d.子] ? d.子 : 子, 始 = Date.now();
    (function 見えたら() { if (!document.hidden) return void 道具.人柄.さわった(名); if (Date.now() - 始 < 2500) setTimeout(見えたら, 100); })(); // 小窓は、宿が開き終えてから窓が見える
  });
  if (!浮く) return;
  居場所 = 道具.しまう.読む('居場所', null);
  体 = document.createElement('div'); 体.className = 'ma-子'; 体.setAttribute('data-払いなし', '1'); 体.style.setProperty('--ma-大', 大);
  var 絵 = document.createElement('img'); 絵.alt = ''; 体.appendChild(絵);
  var 吹 = document.createElement('div'); 吹.className = 'ma-ひとこと'; 吹.hidden = true;
  道具.画面.上に置く(体); 道具.画面.上に置く(吹);
  function 今の服() { return 服 && 服.絵 ? 道具.動く絵.整える(服, 子) : 道具.動く絵.いつもの(子); }
  function 絵を(二) { if (今の服()) return; 絵.src = '絵/' + 子 + '_ちび' + (二 ? '2' : '') + '.webp'; }
  // 着る: 服がなければちび。服の絵があればそれ。動く服は 動く絵 に頼む（軽くするのときは 動く絵 が静止画だけにする）
  function 着る(ポ) {
    var 服 = 今の服(), 前 = 動き; 動き = null;
    if (!服) { if (前) 前.消す(); 絵.hidden = false; return 絵を(false); }
    var 組 = (ポ && 服.ポーズ && 服.ポーズ[ポ]) || { 絵: 服.絵, 動く: 服.動く };
    絵.src = 組.絵 || 服.絵; 絵.hidden = false;
    if (!組.動く && 前) 前.消す();
    if (組.動く) {
      絵.hidden = true;
      var id = 組.動く;
      動き = 道具.動く絵.出す(体, { 鍵: id, 静止画: 服.絵, 前: 前 }); // 中身は 動く絵 が読む（宿の家にあれば家から）
    }
  }
  道具.掲示板.聞く(道具.合図.着替えた, function (d) {
    if (!d) return;
    var 新 = d.絵 ? { 絵: d.絵, 動く: d.動く || null, ポーズ: d.ポーズ || null } : null;
    // ほかの子に着せたときは、その子の服として覚えるだけ（マスコットの子は替えない。替えるのは ⚙ 設定の 🎀 マスコット）
    if (子たち[d.子] && d.子 !== 子) { 道具.しまう.そろえて書く('服-' + d.子, 新); return; } // 12-18: ほかの子の服は みんなの部屋の子が着る（広間の塊）
    服 = 新; 道具.しまう.そろえて書く('服', 服); 道具.しまう.そろえて書く('服-' + 子, 服); 今のポーズ = ''; 着る();
  });
  // 版7: 広間に今の子を伝える（全部の塊が始まってから1回・子が替わるたび）。広間がその子を「部屋のマスコット」にしたら、浮いている体を隠す
  var 部屋に = false;
  function 子を知らせる(押した) { if (浮く) 道具.掲示板.出す(道具.合図.マスコットの子, { 子: 子, 押した: 押した === true, 選んだ: 道具.しまう.そろえて読む('子は設定で', false) === true, 服: 服 && 服.絵 ? { 絵: 服.絵, 動く: 服.動く || '' } : null }); }
  setTimeout(function () { 子を知らせる(); }, 0);
  道具.掲示板.聞く(道具.合図.部屋のマスコット, function (d) {
    部屋に = !!(d && d.いる && (d.だれ === 子 || d.代わり === true)); // 版25: その子がお出かけ中で、ほかの子がメニューの役を代わっている時も隠す
    if (部屋に) { 体.setAttribute('data-部屋', ''); 吹.hidden = true; } else 体.removeAttribute('data-部屋');
  });
  置く = function (x, y) {
    var w = window.innerWidth, h = window.innerHeight, 幅 = 体.offsetWidth || 88, 高 = 体.offsetHeight || 88;
    x = Math.max(0, Math.min(w - 幅, x)); y = Math.max(40, Math.min(h - 高 - 8, y));
    体.style.left = x + 'px'; 体.style.top = y + 'px'; 居場所 = { x: x / w, y: y / h };
  };
  元へ = function () { var w = window.innerWidth, h = window.innerHeight; if (居場所) 置く(居場所.x * w, 居場所.y * h); else 置く(w - 100, h - 200); }
  着る(); 元へ();
  window.addEventListener('resize', 元へ);
  // 指で動かす。少ししか動かなければ「さわった」＝メニュー
  var 押し = null;
  体.addEventListener('pointerdown', function (e) { 押し = { x: e.clientX, y: e.clientY, l: 体.offsetLeft, t: 体.offsetTop, 動いた: false }; try { 体.setPointerCapture(e.pointerId); } catch (x) { } });
  体.addEventListener('pointermove', function (e) {
    if (!押し) return; var dx = e.clientX - 押し.x, dy = e.clientY - 押し.y;
    if (!押し.動いた && Math.abs(dx) + Math.abs(dy) < 8) return;
    押し.動いた = true; 置く(押し.l + dx, 押し.t + dy); 吹.hidden = true;
  });
  体.addEventListener('pointerup', function () {
    if (!押し) return; var 動いた = 押し.動いた; 押し = null;
    if (動いた) { 道具.しまう.書く('居場所', 居場所); return; }
    跳ねる(); if (道具.画面.メニューを開く()) 話す(道具.人柄.さわった(子)); // 開いた時だけ言う（もう一度さわって閉じる時は黙る）
  });
  体.addEventListener('pointercancel', function () { 押し = null; });
  function 跳ねる() { 体.removeAttribute('data-跳ね'); void 体.offsetWidth; 体.setAttribute('data-跳ね', '1'); }
  // ときどき ひとこと（見ているときだけ。しつこくしない）
  var 消す = null;
  var 子の声 = { 愛莉: { 高さ: 1.1, 速さ: 1.05 }, ミスト: { 高さ: 0.95, 速さ: 1.02 }, 奈央: { 高さ: 1.2, 速さ: 1.0 }, ヒナタ: { 高さ: 0.85, 速さ: 1.1 }, セツナ: { 高さ: 1.35, 速さ: 1.08 } };
  function 話す(文, 声も) {
    if (部屋に) return;
    文 = 文 || (function (l) { return l[Math.floor(Math.random() * l.length)]; })(子たち[子]);
    if (声も && 道具.しまう.共に読む('音:ひとりごとの声', false) === true && !道具.声.鳴っているか()) {
      var だれ = 子, 言 = 文;
      try { 道具.人柄.声で言う(だれ, 言).then(function (r) { if (r === 'ない' && !道具.声.鳴っているか()) 道具.声.読む(言, 子の声[だれ] || {}); }); } catch (e) { }
    }
    吹.textContent = 文; 吹.hidden = false; 絵を(true); 跳ねる();
    var r = 体.getBoundingClientRect(); 吹.style.left = Math.max(6, Math.min(window.innerWidth - 230, r.left - 70)) + 'px'; 吹.style.top = Math.max(6, r.top - 44) + 'px';
    clearTimeout(消す); 消す = setTimeout(function () { 吹.hidden = true; 絵を(false); }, 4500);
  }
  // 版22（12-23 けんじ「つぶやきはあんまりなくていいかな、独り言か」）: 前は1〜2分に1回と、宿を開くたびに言っていた。前の一言から30分は言わず、そのあと ふとした時に1回だけ（だいたい40分に1回）。
  //   声は 初めから切（⚙ 小窓の段の 💭 で入れられる。前の「入」は使わない）。さわった時の声は そのまま
  if (!(+道具.しまう.読む('前のひとりごと', 0) > 0)) 道具.しまう.書く('前のひとりごと', Date.now());
  setInterval(function () {
    if (!ひとりごと.checked || 部屋に || document.hidden || Date.now() - (+道具.しまう.読む('前のひとりごと', 0) || 0) < 30 * 60e3 || Math.random() >= 0.08) return;
    道具.しまう.書く('前のひとりごと', Date.now()); 話す(null, true);
  }, 45000);
  // 暮らし: 見ているときだけ、ときどき歩く・寝転ぶ・座る（服にそのポーズがあるときだけ）。指で触ったら立つにもどる
  var 今のポーズ = '', 暮らしの時計 = null;
  function 出せる() { var p = (今の服() || {}).ポーズ; return p ? Object.keys(p).filter(function (k) { return p[k] && p[k].動く; }) : []; }
  function 立つ() { 体.style.transition = ''; 体.removeAttribute('data-向き'); if (今のポーズ) { 今のポーズ = ''; 着る(); } }
  function 次の暮らし() { clearTimeout(暮らしの時計); 暮らしの時計 = setTimeout(暮らしの一歩, 18000 + Math.random() * 22000); }
  function 暮らしの一歩() {
    次の暮らし();
    if (部屋に || document.hidden || 押し || !暮らす.checked || document.documentElement.hasAttribute('data-軽く') || document.documentElement.hasAttribute('data-話す')) return;
    var p = 出せる(); if (!p.length) return;
    var 案 = p.filter(function (k) { return k !== '立つ' && k !== '話す'; }); if (!案.length) return;
    var ポ = 案[Math.floor(Math.random() * 案.length)];
    if (ポ === '歩く') {
      var w = window.innerWidth, 今x = 体.offsetLeft, 幅 = 体.offsetWidth, 行き = Math.max(4, Math.min(w - 幅 - 4, 今x + (Math.random() < 0.5 ? -1 : 1) * (80 + Math.random() * w * 0.4)));
      var 左へ = 行き < 今x, 逆さ = 逆.checked; 今のポーズ = '歩く'; 着る('歩く');
      if (左へ !== 逆さ) 体.setAttribute('data-向き', '逆'); else 体.removeAttribute('data-向き');
      var 秒 = Math.abs(行き - 今x) / 45;
      requestAnimationFrame(function () { 体.style.transition = 'left ' + 秒.toFixed(1) + 's linear'; 体.style.left = 行き + 'px'; });
      setTimeout(function () { if (今のポーズ !== '歩く') return; 居場所 = { x: 体.offsetLeft / window.innerWidth, y: 体.offsetTop / window.innerHeight }; 道具.しまう.書く('居場所', 居場所); 立つ(); }, 秒 * 1000 + 100);
    } else {
      今のポーズ = ポ; 着る(ポ);
      setTimeout(function () { if (今のポーズ === ポ) 立つ(); }, 9000 + Math.random() * 9000);
    }
  }
  体.addEventListener('pointerdown', function () { if (今のポーズ) { 体.style.left = 体.offsetLeft + 'px'; 立つ(); } }, true);
  次の暮らし();
});
