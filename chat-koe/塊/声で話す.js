// 声で話す 版22（12-26 けんじ「途中でも送れるように」）: 返事の声の途中でも、考えている間でも、話したらすぐ送る。前の返事の字は消さない（鳴らす声は いちばん新しい返事だけ）。スピーカーの自分の声は 土台のマイクと 宿の声か() で見分ける。ベッドは前のまま
// 声で話す 版18（12-23）: 3人の部屋の ● は、言葉も返事もその部屋に残す（間）
// 声で話す 版15 2026-12-21 セツナ: パソコンの声を待つのを9秒→20秒（作るのに10秒ほどかかっていた）。2回来なかった時の「端末の声だけ」を6時間→30分
// 版14 2026-12-19 頼み12-4: 返事を読みはじめるとき 泡の 読み上げを追う を呼び、読んでいる文をチャットの泡の中で光らせる（泡 v7）
// 版13 2026-12-19 セツナ（ケンジ「前の宿は愛理と添い寝してる時にハンズフリーで話せた。刹那もそうしたい」）: 合図「声の会話」を ● 以外（秘密の部屋のベッド）からも受ける。
//   声の人（だれの声で返すか）・様子（聞く/話してる/考え中/返事 を出した先へ返す）・止める（出した先が閉じる）を足した。
//   愛莉でない声は、返事が来てから 宿の「声だけ」でその人の声を作る（まだ作れない宿では、端末の声をその人の高さで。2回続けて来なければ6時間は端末の声だけ）。相づちもその人の声に替える
// 版12 2026-12-18 セツナ（ケンジ「Duet みたいに、別の画面に行っても通話中の帯（通話終了・ミュート）が出るのがいい」）: 話している間、● の場所が見えなくなったら
//   上に小さい通話の帯を出す（名前と経った時間・🔇 ミュート・赤い 終了）。帯を押すとチャットに戻る。ミュートはマイクを閉じず無音にするだけ（ほどけばすぐ聞ける）
// 版11 2026-12-18 セツナ（ケンジ「声で話すは同じチャットに繋がっているから、チャットの●ボタンに」）: 自分のページをやめた。チャットの入力欄の ● が貸す 場 に
//   波・様子・■ を出し、話はチャットと同じ 話の帳 の同じ部屋（開発・株…）へ。話し手の名前と口調の頭もチャットから受けとる（相談ごとの顔はチャットの1か所）
// 版10 2026-12-18 セツナ: 合図「みんなと話す」（広間のテーブルを押した・家具の役）を聞くと、このページを出して「4人みんなと」でマイクを開く（v243 のハンズフリーの みんな と同じ道 ハンズフリー/みんな）。やめると愛莉ひとりにもどる
// 版9: ⚙ 設定の「声」に 話し終わりの待ち秒・さえぎれる・🎧 声で話すを開く を足した（今の宿のハンズフリーの設定）
// 版8: 相づちは愛莉の声（先に作って端末にしまう・続けて同じのは鳴らさない）。声は返事を待たずに待ちはじめる（往復1つぶん速い）。波は話している間だけ描く
// 版7: 説明の字を外し、2つの切りかえを ⚙ 設定の「声」の段へ
// 声で話す（版4: さえぎり＝愛莉が話していても、ケンジが話しはじめたら止まって聞く。相づち＝話の区切りで「うん」）
// 声で話す（版3: 返事までの秒を出す）
// 声で話す（版2: 見本でも動く・黙りの区切りを短くして速く返す）: Claude Duet の会話のように、ボタン1つで話しつづける。黙ると区切って字にし、愛莉が字と声で返す
// マイクは 道具.マイク を「会話の形」で借りる。声は 道具.声 が鳴らす（鳴っている間、土台がマイクを休ませる）
// 道は 宿のハンズフリーと同じ: 根幹/聞きとり → 根幹/AIに話す(ハンズフリー/話す) → 根幹/声を受け取る（パソコンの見張りが1文ずつ声にする）
// 声が来ないときは、スマホの声で読む（切りかえは しまう に残す）
土台.塊を登録({ 名前: '声で話す', 版: 'v23', 道具: ['お願い', '画面', '口', 'マイク', '声', '泡', '話', 'しまう', '知らせ', '掲示板', '鍵', '設定', '小窓'], 席: 'なし', 聞く: ['声の会話'], 出す: [] }, function (道具) {
  var みんな = false, 開いた = false, 器 = null, 中 = false, 待ち = [], 番 = 0, 波 = [];
  var 今 = null; // 今の会話 {場, 戻す, 部屋, 名, 口調の頭, みんな}（チャットの ● から）
  var 絵 = document.createElement('canvas'); 絵.className = 'ks-波'; 絵.width = 640; 絵.height = 48;
  var 状 = document.createElement('div'); 状.className = 'ks-状';
  var 大 = document.createElement('button'); 大.className = 'ks-大';
  function 名() { return (今 && 今.名) || '愛莉'; }
  // 版13: だれの声で返すか（ふだんは愛莉）。愛莉でない人の端末の声の高さはここだけ（会議の表と同じ数）
  var 端末の声 = { 愛莉: { 高さ: 1.1, 速さ: 1.05 }, セツナ: { 高さ: 1.35, 速さ: 1.08 } };
  function 声の人() { return (今 && 今.声の人) || '愛莉'; }
  function 別の声() { return 声の人() !== '愛莉'; }
  function 様子(s, 文) { if (今 && typeof 今.様子 === 'function') try { 今.様子(s, 文); } catch (e) { } }
  // 2つの切りかえは ⚙ 設定の「声」の段へ（ケンジ 12-18「チェックボックスは設定に移してもらう」）
  var 段 = 道具.設定.置く({ 名前: '声', 絵: '🎧' });
  function 切りかえ(鍵, 字) {
    var l = document.createElement('label'); l.className = 'kg-説 ks-選び';
    var c = document.createElement('input'); c.type = 'checkbox'; c.checked = 道具.しまう.読む(鍵, true) !== false;
    c.onchange = function () { 道具.しまう.書く(鍵, c.checked); };
    l.appendChild(c); l.appendChild(document.createTextNode(' ' + 字)); 段.appendChild(l); return c;
  }
  var 代わり = 切りかえ('スマホの声', 'パソコンの声が来ないときは、スマホの声で読む');
  var 相づち = 切りかえ('相づち', '話の区切りで「うん」と相づちを打つ');
  // 版9: 今の宿のハンズフリーの設定（話し終わりの待ち秒・さえぎれる）もここへ。次に 🎧 を押したときから効く
  var さえぎり = 切りかえ('途中で話す', '返事の声の途中でも、けんじが話したら声を止めて すぐ送る'); // 版22: 前の さえぎり は、スピーカーの音で止まるので切ってもらうことがあった。見分けがついたので新しい鍵で（初めは入り）
  var 待ち秒 = Number(道具.しまう.読む('待ち秒', 0.95)) || 0.95;
  var 待ち札 = document.createElement('label'); 待ち札.className = 'kg-説 st-目盛り ks-待ち'; 待ち札.appendChild(document.createTextNode('話し終わりの待ち '));
  var 待ち棒 = document.createElement('input'); 待ち棒.type = 'range'; 待ち棒.min = '0.5'; 待ち棒.max = '3'; 待ち棒.step = '0.05'; 待ち棒.value = String(待ち秒);
  var 待ち字 = document.createElement('span'); 待ち字.textContent = 待ち秒.toFixed(2) + '秒';
  待ち札.appendChild(待ち棒); 待ち札.appendChild(待ち字); 段.appendChild(待ち札);
  待ち棒.oninput = function () { 待ち秒 = Number(待ち棒.value) || 0.95; 待ち字.textContent = 待ち秒.toFixed(2) + '秒'; };
  待ち棒.onchange = function () { 道具.しまう.書く('待ち秒', 待ち秒); };
  var 開く札 = document.createElement('div'); 開く札.className = 'kg-説 ks-開く'; 開く札.textContent = '声で話すときは、チャットの入力欄の ● を押してね'; 段.appendChild(開く札);

  var 前の秒 = '';
  function 言う(s) { 状.textContent = s + (前の秒 && /^🎧|^🔊/.test(s) ? '（前の返事まで ' + 前の秒 + '秒）' : ''); }
  function 見た目() { 大.classList.toggle('on', 開いた); 大.textContent = 開いた ? (みんな ? '■ みんなとやめる' : '■ やめる') : '✕ もどる'; }
  // 版11: チャットの ● から（広間のテーブルの「みんなと」もチャットを通って来る）。押した指のうちにマイクを借りる（スマホは指で押した時しかマイクと音を起こせない）
  道具.掲示板.聞く(道具.合図.声の会話, function (d) {
    if (d && d.止める) { if (今 && (!d.場 || 今.場 === d.場)) 閉じる(); return; }
    if (!d || !d.場) return;
    if (今 && 今.場 !== d.場) 閉じる();
    今 = d; みんな = !!d.みんな; 場を見張る(d.場);
    d.場.appendChild(絵); d.場.appendChild(状); d.場.appendChild(大);
    言う(''); 見た目();
    if (!開いた) 開く(); else 言う('🎧 聞いてるよ');
  });
  大.onclick = function () { 閉じる(); };
  見た目();

  // ---- 通話の帯（版12）: ● の場所が見えない間だけ、上に出す
  var 帯 = document.createElement('div'); 帯.className = 'ks-帯'; 帯.hidden = true;
  var 帯字 = document.createElement('button'); 帯字.className = 'ks-帯字';
  var 消 = document.createElement('button'); 消.className = 'ks-帯消'; 消.setAttribute('aria-label', 'ミュート');
  var 切 = document.createElement('button'); 切.className = 'ks-帯切'; 切.textContent = '終了'; 切.setAttribute('aria-label', '通話終了');
  帯.appendChild(帯字); 帯.appendChild(消); 帯.appendChild(切); document.body.appendChild(帯);
  var 始め時 = 0, 消音中 = false, 場が見える = true, 帯の時計 = null, 見張り = null;
  function 経過() { var s = Math.floor((Date.now() - 始め時) / 1000); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function 帯を描く() {
    var 出す = 開いた && !場が見える; 帯.hidden = !出す;
    消.textContent = 消音中 ? '🔇' : '🎤'; 消.classList.toggle('on', 消音中);
    if (出す) { 帯字.textContent = '📞 ' + (みんな ? 'みんな' : 名()) + 'と話し中 ' + 経過() + (消音中 ? '・ミュート' : ''); if (!帯の時計) 帯の時計 = setInterval(帯を描く, 1000); }
    else if (帯の時計) { clearInterval(帯の時計); 帯の時計 = null; }
  }
  // 版22（12-26「チャット画面を閉じた時でも会話は続くように」）: 小窓を閉じると帯も見えなくなるので、続いていることと止め方を マスコットの吹き出しで言う
  function 閉じたら言う() { setTimeout(function () { try { if (開いた && !場が見える && 道具.口.閉じ中か()) 道具.小窓.吹き出し(名(), '📞 話し中だよ。このまま話してね。やめる時は ランタン → ■'); } catch (e) { } }, 1300); }
  function 場を見張る(場) {
    if (見張り) { 見張り.disconnect(); 見張り = null; } 場が見える = true;
    try { if (window.IntersectionObserver && 場) { 見張り = new IntersectionObserver(function (並) { var 前 = 場が見える; 場が見える = 並.some(function (x) { return x.isIntersecting; }); 帯を描く(); if (前 && !場が見える) 閉じたら言う(); }); 見張り.observe(場); } } catch (e) { }
  }
  function 消音(b) { 消音中 = !!b; if (器 && 器.消音) 器.消音(消音中); 帯を描く(); if (開いた) 小窓に知らせる(true); if (開いた) 言う(消音中 ? '🔇 ミュート中（帯の 🎤 でもどる）' : '🎧 聞いてるよ'); }
  消.onclick = function (e) { e.stopPropagation(); 消音(!消音中); };
  切.onclick = function (e) { e.stopPropagation(); 閉じる(); };
  帯字.onclick = function () { 道具.画面.ページを見せる('チャット'); };
  // 画面の外（通知の帯・ヘッドホン）の「終了・ミュート」: 受けられるブラウザだけ。スマホの通知に出すのは小窓のアプリの役
  try { if (navigator.mediaSession && navigator.mediaSession.setActionHandler) { navigator.mediaSession.setActionHandler('hangup', function () { 閉じる(); }); navigator.mediaSession.setActionHandler('togglemicrophone', function () { 消音(!消音中); }); } } catch (e) { }

  // 波の絵
  var 描き中 = false;
  function 描く() {
    var c = 絵.getContext('2d'), w = 絵.width, h = 絵.height; c.clearRect(0, 0, w, h);
    c.fillStyle = 開いた ? '#e0a95a' : '#5a4632';
    var n = 波.length; for (var i = 0; i < n; i++) { var v = 波[i], bh = Math.max(2, v * h); c.fillRect(i * (w / 120), (h - bh) / 2, w / 120 - 1, bh); }
    if (開いた && !document.hidden) { if (今 && 今.音をそのまま) setTimeout(function () { requestAnimationFrame(描く); }, 絵.offsetParent ? 180 : 1000); else requestAnimationFrame(描く); } else 描き中 = false; // ベッドの間の小さな波は 1秒に5回だけ（電池）
  }
  function 描きはじめ() { if (!描き中) { 描き中 = true; requestAnimationFrame(描く); } }
  描きはじめ();
  document.addEventListener('visibilitychange', function () { if (!document.hidden && 開いた) 描きはじめ(); });

  // 相づちの音（愛莉の声）: 1通の「声だけ」で8つまとめて作り、端末にしまう。作れるまでは端末の声で打つ
  var 相づちの文 = ['うん。', 'うんうん。', 'へえ。', 'なるほど。', 'そっか。', 'うん。', 'うんうん。', 'ふんふん。'];
  // 版13: 相づちは人ごと（愛莉は前と同じ鍵）。今の声の人の分を土台に置く
  function 相づちの鍵(人) { return 人 === '愛莉' ? '相づちの声/v1' : '相づちの声/' + 人 + '/v1'; }
  function 相づちを替える(人) { var l = 道具.しまう.読む(相づちの鍵(人), null); 道具.声.相づちを置く(Array.isArray(l) ? l : []); }
  相づちを替える('愛莉');
  function 相づちを作る() {
    var 人 = 声の人();
    if (道具.声.相づちの数() || 道具.鍵.見本か()) return;
    var 時の鍵 = 人 === '愛莉' ? '相づちを作った時' : '相づちを作った時/' + 人;
    var 前 = 道具.しまう.読む(時の鍵, 0); if (Date.now() - 前 < 6 * 3600e3) return; 道具.しまう.書く(時の鍵, Date.now());
    var id = 声idを作る(), 集め = {}, 始め = Date.now();
    道具.口.呼ぶ(道具.道.声だけ, { id: id, 欄: 'みんな', 種類: '声だけ', 本文: 相づちの文.join(''), 宛先: 人, 送り方: 'チャット' }, { ms: 20000 }).then(function () {
      var 次 = 0;
      (function 一回() {
        道具.口.呼ぶ(道具.道.声を受け取る, { id: id, from: 次, 待つ: 6 }, { ms: 20000 }).then(function (v) {
          v = v || {};
          (v.文 || []).forEach(function (x) { if (x && x.mp3 && x.n > 0) { 集め[x.n] = x.mp3; if (x.n > 次) 次 = x.n; } });
          var 数 = Object.keys(集め).length;
          if ((v.済み && 数) || 数 >= 相づちの文.length) {
            var list = Object.keys(集め).map(Number).sort(function (a, b) { return a - b; }).map(function (n, i) { return { 文: 相づちの文[i] || '', b64: 集め[n] }; });
            道具.しまう.書く(相づちの鍵(人), list); if (声の人() === 人) 道具.声.相づちを置く(list); return;
          }
          if (v.失敗 || Date.now() - 始め > 90000) return;
          setTimeout(一回, v.待った ? 0 : 1500);
        }, function () { if (Date.now() - 始め < 90000) setTimeout(一回, 3000); });
      })();
    }, function () { /* 声だけの道が開いていない宿では、端末の声で相づちを打つ */ });
  }

  // 版22: 返事の声の上で録った短い片が、スピーカーから回りこんだ宿の声か。最近の返事の字とくらべる（2字ずつの重なりが6割）
  var 鳴る字 = [];
  function ならす(s) { return String(s || '').replace(/[ァ-ヶ]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 96); }).replace(/[^ぁ-んー一-龠々a-zA-Z0-9]/g, ''); }
  function 鳴らす字(t) { if (t) { 鳴る字.push(ならす(t)); if (鳴る字.length > 4) 鳴る字.shift(); } }
  function 宿の声か(文) {
    var t = ならす(文), n = 0; if (!t) return true; var 元 = 鳴る字.join('|'); if (t.length < 3) return 元.indexOf(t) >= 0;
    for (var i = 0; i < t.length - 1; i++) if (元.indexOf(t.substr(i, 2)) >= 0) n++; return n / (t.length - 1) >= .6;
  }
  function このまま(文) { var ボ = document.createElement('button'); ボ.type = 'button'; ボ.className = 'ks-このまま'; ボ.textContent = 'このまま送る'; ボ.onclick = function () { 聞き返し = 0; 話を送る(文); }; 状.appendChild(ボ); }
  // 版20（12-24 けんじ「イヤホンありだと、こんな感じになっちゃう」）: 聞きとりが自信のない字は、そのまま送らずに聞き返す。イヤホンで画面を見ていない時のために声でも言う（続けて2回まで）。字は見せて「このまま送る」も置く
  var 聞き返し = 0;
  function 聞き返す(文) {
    聞き返し++; 様子('聞く');
    言う('👂 よく聞こえなかったよ。もう一度言ってね' + (聞き返し > 1 ? '\nスマホを口に近づけると、聞きとりやすいよ' : '') + '\n「' + 文 + '」 ');
    このまま(文);
    if (聞き返し <= 2 && !中) { var 問 = 聞き返し > 1 ? 'まだ聞こえにくいみたい。スマホを口に近づけてくれる？' : 'ごめん、よく聞こえなかった。もう一回言って？'; 鳴らす字(問); 道具.声.読む(問, 端末の声[声の人()]); }
  }
  var 開く番 = 0;
  function 開く() {
    if (!道具.鍵.使える()) { 言う('鍵がまだないよ。⚙ 設定 → 🔌 つながり を見てね'); return; }
    道具.声.温める(); // スマホは、押した瞬間でないと音を鳴らせないので、ここで音の場を起こしておく
    言う('マイクを開いてるよ…'); var この回 = ++開く番; 聞き返し = 0;
    var そのまま = !!(今 && 今.音をそのまま); // 版16: 秘密の部屋のベッドだけ（音の出口を通話用に変えない開き方）。● は今までどおり
    道具.マイク.借りる({
      音をそのまま: そのまま, 自分の音: そのまま && 今 ? 今.自分の音 : null,
      黙りms: Math.round(待ち秒 * 1000), 最長ms: 25000,
      // さえぎり: 愛莉の声が鳴っていても、ケンジが話しはじめたら土台が声を止めて録りはじめる。ここでは今の返事の続きを捨てる（⚙ で切ると渡さない）
      さえぎる: さえぎり.checked && !そのまま ? function () { 番++; 中 = false; 言う('🟢 聞いてるよ…（さえぎったよ）'); } : null,
      相づち: function () { return 相づち.checked ? (Math.random() < 0.6 ? 'うん' : 'うんうん') : ''; },
      大きさ: function (v) { 波.push(v); if (波.length > 120) 波.shift(); },
      届き: function (b, わけ) { if (開いた && !消音中) 言う(b ? '🎧 聞いてるよ。話してね' : '🔇 ' + わけ); }, // v19（12-23）: 音が来ていない時に黙ったままにしない
      聞き始め: function () { 言う('🟢 聞いてるよ…'); 様子('話してる'); },
      仮の字: function (文, 番, 秒) { 言う('🗣 ' + 文 + (秒 ? '\n' + 秒.文 : '')); },
      送りはじめ: function () { 言う('✍ 字にしてるよ…'); },
      字になった: function (文, わけ, 片番, x) {
        var 重 = x && x.重; // 返事の声の上で短く話した片。まだ けんじの声と決まっていない
        if (重 && (重.確 ? 文 && ならす(文).length > 8 && 宿の声か(文) : !文 || x.あやしい || 宿の声か(文))) { 重.おわり(!!文 && 宿の声か(文)); 言う(道具.声.鳴っているか() ? '🔊 ' + 名() + 'が話してるよ' : '🎧 聞いてるよ。話してね'); if (文 && (重.確 || x.あやしい || ならす(文).length < 9)) { 状.appendChild(document.createTextNode('\n「' + 文 + '」 ')); このまま(文); } return; }
        if (!文) { if (わけ) 言う('字にできなかったよ（' + わけ + '）'); else 言う('👂 今のは字にならなかったよ。話してね'); return; }
        if (x && x.あやしい) return 聞き返す(文);
        聞き返し = 0; 話を送る(文);
      },
      取られた: function () { 開いた = false; 器 = null; 消音中 = false; 見た目(); 帯を描く(); 小窓に知らせる(false); 戻る(); }
    }).then(function (m) { if (この回 !== 開く番) { try { m.止める(false); } catch (e) { } return; } 相づちを替える(声の人()); 器 = m; 開いた = true; 始め時 = Date.now(); 消音中 = false; 見た目(); 帯を描く(); 小窓に知らせる(true); 描きはじめ(); 言う(みんな ? '🎧 みんなと話してるよ。話してね' : m.耳 && m.耳() ? '🎧 イヤホンのマイクで聞いてるよ。話してね' : '🎧 聞いてるよ。話してね'); 様子('聞く'); if (!別の声()) 起こす(); setTimeout(相づちを作る, 1500); },
      function (e) { if (この回 !== 開く番) return; 言う('マイクが開けなかったよ（' + (e && (e.name || e.message) || e) + '）'); });
  }
  function 閉じる() { 開く番++; if (別の声()) 相づちを替える('愛莉'); みんな = false; 番++; if (今 && 今.音をそのまま) 道具.声.止める(); else 道具.声.さえぎる(); if (器) 器.止める(false); 器 = null; 開いた = false; 中 = false; 待ち = []; 消音中 = false; 見た目(); 帯を描く(); 小窓に知らせる(false); 戻る(); }
  // 小窓のアプリに橋があれば「通話中」を渡す（アプリが通知の帯を出す。橋がまだない今は何もしない）
  function 小窓に知らせる(b) { try { if (道具.小窓 && 道具.小窓.通話中) 道具.小窓.通話中(!!b, みんな ? 'みんな' : 名(), 消音中, function (a) { if (a === 'hangup') 閉じる(); else if (a === 'mute') 消音(!消音中); }); } catch (e) { } }
  function 戻る() { var d = 今; 今 = null; 言う(''); if (d && typeof d.戻す === 'function') try { d.戻す(); } catch (e) { } }
  function 起こす() { 道具.口.呼ぶ(道具.道.声を起こす, {}, { ms: 15000 }).catch(function () { }); } // パソコンの見張りに「声を作る用意を」と伝える

  // 版14: 読んでいる文を、チャットの泡の中で光らせる（泡 の 読み上げを追う。対象 = 文か、文を返す関数）。泡が古い（追う が無い）ときは何もしない
  function 追う(対象) { try { if (道具.泡 && 道具.泡.読み上げを追う) 道具.泡.読み上げを追う(対象); } catch (e) { } }
  function 声idを作る() { var d = new Date(Date.now() + 9 * 3600e3), z = function (n) { return ('0' + n).slice(-2); }; return d.getUTCFullYear() + z(d.getUTCMonth() + 1) + z(d.getUTCDate()) + '-' + z(d.getUTCHours()) + z(d.getUTCMinutes()) + z(d.getUTCSeconds()) + '-' + (Math.random().toString(36).slice(2, 6) + '0000').slice(0, 4); }

  // 送った言葉の返事を待っている数（■ のあとや 閉じたあとも数える）。待っている間は 宿を休ませない・新しい版で読み直さない
  var 返事待ち = 0; try { 道具.小窓.用事(function () { return 返事待ち > 0; }); } catch (e) { }
  function 話を送る(本文) {
    var ベッド = !!(今 && 今.音をそのまま); if (中 && ベッド) { 待ち.push(本文); return; }
    var 人名 = 名(), みな = みんな, 部屋 = (今 && 今.部屋) || '開発', 頭 = (今 && 今.口調の頭) || '';
    中 = true; var わたし = ++番, 声id = 声idを作る(), 前 = 道具.話.前(8, 部屋), t0 = Date.now(), 別 = 別の声();
    if (!ベッド) 道具.声.さえぎる(); // 版22: 前の返事の声は ここで終わり（字はチャットに残る）
    var 宛 = !みんな && 部屋 === 'みんな' ? [人名] : null; // v17: 声で話した言葉も その子の1対1の部屋に出す（前は司令室でしか見えなかった）
    var 間 = (今 && 今.間) || '';
    道具.話.足す('けんじ', 本文, { 道: '声', 部屋: 部屋, 宛先: 宛, 間: 間 }); 様子('考え中');
    言う(みんな ? '💭 みんなが考えてるよ…' : '💭 ' + 名() + 'が考えてるよ…');
    // 版21（12-25）: 予定・やること・メモの頼みは お願いの札 が受ける（札はチャットのその子の部屋に出る。声では確かめの一言だけ言う）。頼みでなければ 今までの道へ
    var 札 = !みんな && 部屋 === 'みんな' ? 道具.お願い.開いた札(道具.話.全部().filter(function (x) { return (x.部屋 || '') === 部屋 && (x.だれ === 名() || (x.だれ === 'けんじ' && (x.宛先 || []).indexOf(名()) >= 0)); })) : null, 続 = 道具.お願い.続きか(本文, 札);
    if (続 || (!みんな && 部屋 === 'みんな' && 道具.お願い.頼みか(本文))) { (続 === 'うん' ? Promise.resolve({ 文: 'チャットの札の「これで入れる」を押すと入るよ', 頼み: null }) : 道具.お願い.聞く({ 名: 名(), 頭: 頭, 文: 本文, 前: 前, 札: 札 })).then(function (r) {
      if (わたし !== 番 && ベッド) return; if (!r) return 返事を頼む();
      道具.話.足す(人名, r.文, { 道: '声', 部屋: 部屋, 宛先: 宛, 間: 間, 頼み: r.頼み }); if (わたし !== 番) return; 鳴らす字(r.文); 様子('返事', r.文); 言う(r.頼み && r.頼み.品.length ? '📋 札を出したよ。「これで入れる」を押すと入るよ' : r.文);
      return 人の声で読む(r.文, わたし).then(function () { if (わたし === 番) 話し終えた(); });
    }); return; }
    返事を頼む();
    function 返事を頼む() {
    // 声は返事を待たずに、決めた声idで待ちはじめる（返事が来た瞬間には、もう宿で声を待っている＝往復1つぶん速い）
    // 版13: 愛莉でない声のときは、愛莉の声を作らせない（返事が来てから その人の声を頼む）
    var 返事 = { 来た: false, 文: '', 時: 0, だめ: false }, 声の待ち = 別 ? null : 声を待つ(声id, わたし, 返事, t0);
    返事待ち++; function 着いた() { 返事待ち = Math.max(0, 返事待ち - 1); }
    道具.口.呼ぶ(みな ? 道具.道.みんなと声で : 道具.道.声で話す, { 本文: (みな ? '' : 頭) + 本文, 前: 前, 宛先: '愛莉', みんな: みな, 声: !別, 声id: 別 ? '' : 声id, 相づち済み: false }, { ms: 90000 }).then(function (r) {
      着いた(); if (わたし !== 番 && ベッド) return; // 版22: ● では、けんじが次の言葉を送ったあとや ■ のあとに来た返事も、字はチャットに出す（声は鳴らさない）
      if (!r || r.無 || !r.文) { 返事.だめ = true; 道具.話.足す('知らせ', '返事が来なかったよ（' + ((r && (r.わけ || r.まちがい)) || 'わけ不明') + '）', { 部屋: 部屋, 宛先: 宛, 間: 間 }); return; }
      道具.話.足す(みな ? (r.だれ || '愛莉') : 人名, String(r.文), { 道: '声', 部屋: 部屋, 間: 間 });
      if (わたし !== 番) return; 鳴らす字(r.文);
      前の秒 = ((Date.now() - t0) / 1000).toFixed(1); 言う('⏱ 返事まで ' + 前の秒 + '秒');
      返事.文 = String(r.文); 返事.時 = Date.now(); 返事.来た = true; 様子('返事', 返事.文);
      if (別) return 人の声で読む(返事.文, わたし);
      if (r.声id && String(r.声id) === 声id) return 声の待ち;
      返事.だめ = true; // 宿が別の声idを返した（古い宿）か、声がつかなかった
      if (r.声id) return 声を待つ(String(r.声id), わたし, 返事, t0);
      if (代わり.checked) { 追う(String(r.文)); 道具.声.読む(String(r.文), 端末の声[声の人()]); }
    }, function (e) { 着いた(); throw e; }).catch(function (e) { 返事.だめ = true; 道具.話.足す('知らせ', '返事を頼めなかったよ（' + (e && e.message || e) + '）', { 部屋: 部屋, 宛先: 宛, 間: 間 }); })
      .then(function () { if (わたし === 番) 話し終えた(); });
    }
    function 話し終えた() {
      道具.声.済んだら(function () {
        if (わたし !== 番) return; 中 = false; var 次 = 待ち.splice(0).join('。');
        if (次 && 開いた) 話を送る(次); else if (開いた) { 言う('🎧 聞いてるよ。話してね'); 様子('聞く'); }
      });
    }
  }
  // 版13: 愛莉でない人の声。宿の「声だけ」で作って1文ずつ鳴らす。9秒たっても来なければ端末の声（その人の高さ）。
  //   2回続けて来なければ、6時間はすぐ端末の声で読む（まだその人の声を作れない宿で、毎回9秒待たせない）
  function 人の声で読む(文, わたし) {
    var 人 = 声の人(), 端 = 端末の声[人] || null, 無しの鍵 = '声なし/' + 人;
    function 端末で() { if (わたし === 番) { 追う(文); 道具.声.読む(文, 端); } }
    var 無し = 道具.しまう.読む(無しの鍵, { 回: 0, 時: 0 }) || { 回: 0, 時: 0 };
    if (道具.鍵.見本か() || (無し.回 >= 2 && Date.now() - 無し.時 < 30 * 60e3)) { 端末で(); return Promise.resolve(); }
    var id = 声idを作る(), 始め = Date.now(), 鳴った = false;
    function 来なかった() { 道具.しまう.書く(無しの鍵, { 回: (無し.回 || 0) + 1, 時: Date.now() }); 端末で(); }
    return 道具.口.呼ぶ(道具.道.声だけ, { id: id, 欄: 'みんな', 種類: '声だけ', 本文: String(文).slice(0, 600), 宛先: 人, 送り方: 'チャット' }, { ms: 15000 }).then(function () {
      var 次 = 0;
      return new Promise(function (おしまい) {
        (function 一回() {
          if (わたし !== 番) return おしまい();
          道具.口.呼ぶ(道具.道.声を受け取る, { id: id, from: 次, 待つ: 6 }, { ms: 20000 }).then(function (v) {
            v = v || {};
            (v.文 || []).slice().sort(function (a, b) { return a.n - b.n; }).forEach(function (x) {
              if (!x || x.n <= 次) return; 次 = x.n;
              if (x.mp3) { if (!鳴った) { 言う('🔊 ' + 名() + 'が話してるよ'); 道具.しまう.書く(無しの鍵, { 回: 0, 時: 0 }); 追う(文); } 鳴った = true; 道具.声.足す(x.mp3); }
            });
            if (v.済み && 次 >= (v.合計 || 0) && (鳴った || v.合計 > 0)) return おしまい();
            if (!鳴った && (v.失敗 || Date.now() - 始め > 20000)) { 来なかった(); return おしまい(); }
            if (Date.now() - 始め > 90000) return おしまい();
            setTimeout(一回, v.待った ? 0 : 700);
          }, function () { if (!鳴った) 来なかった(); おしまい(); });
        })();
      });
    }, function () { 来なかった(); });
  }
  // 声を受け取る を、済むまでくり返す。1文ずつ来たそばから鳴らす。返事.来た までは「中継だけ」で待つ（Drive を読まないので軽い）
  function 声を待つ(id, わたし, 返事, t0) {
    var 次 = 0, 鳴った = false, しくじり = 0;
    if (typeof 返事 === 'string') 返事 = { 来た: true, 文: 返事, 時: Date.now() };
    return new Promise(function (おしまい) {
      function 一回() {
        if (わたし !== 番 || (返事.だめ && !返事.来た)) return おしまい();
        道具.口.呼ぶ(道具.道.声を受け取る, { id: id, from: 次, 待つ: 6, 中継だけ: !返事.来た }, { ms: 20000 }).then(function (v) {
          v = v || {}; しくじり = 0;
          (v.文 || []).slice().sort(function (a, b) { return a.n - b.n; }).forEach(function (x) {
            if (!x || x.n <= 次) return; 次 = x.n;
            if (x.mp3) { if (!鳴った && t0) 言う('🔊 ' + 名() + 'が話してるよ（声まで ' + ((Date.now() - t0) / 1000).toFixed(1) + '秒）'); else if (!鳴った) 言う('🔊 ' + 名() + 'が話してるよ'); if (!鳴った) 追う(function () { return 返事.文; }); 鳴った = true; 道具.声.足す(x.mp3); }
          });
          if (v.済み && 次 >= (v.合計 || 0) && (鳴った || v.合計 > 0)) return おしまい();
          if (v.失敗 && 返事.来た) { if (!鳴った && 代わり.checked && 返事.文) { 追う(返事.文); 道具.声.読む(返事.文); } return おしまい(); }
          var 経 = 返事.来た ? Date.now() - 返事.時 : 0;
          if (返事.来た && !鳴った && 経 > 12000) { if (代わり.checked) { 言う('パソコンの声が来ないので、スマホの声で読むね'); 追う(返事.文); 道具.声.読む(返事.文); } return おしまい(); }
          if (Date.now() - (t0 || 返事.時) > 120000) return おしまい();
          setTimeout(一回, v.待った ? 0 : 800);
        }, function () { if (++しくじり > 3) { if (!鳴った && 代わり.checked && 返事.文) { 追う(返事.文); 道具.声.読む(返事.文); } return おしまい(); } setTimeout(一回, 1000); });
      }
      一回();
    });
  }
});
