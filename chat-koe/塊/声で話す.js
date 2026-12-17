// 声で話す（版4: さえぎり＝愛莉が話していても、ケンジが話しはじめたら止まって聞く。相づち＝話の区切りで「うん」）
// 声で話す（版3: 返事までの秒を出す）
// 声で話す（版2: 見本でも動く・黙りの区切りを短くして速く返す）: Claude Duet の会話のように、ボタン1つで話しつづける。黙ると区切って字にし、愛莉が字と声で返す
// マイクは 道具.マイク を「会話の形」で借りる。声は 道具.声 が鳴らす（鳴っている間、土台がマイクを休ませる）
// 道は 宿のハンズフリーと同じ: 根幹/聞きとり → 根幹/AIに話す(ハンズフリー/話す) → 根幹/声を受け取る（パソコンの見張りが1文ずつ声にする）
// 声が来ないときは、スマホの声で読む（切りかえは しまう に残す）
土台.塊を登録({ 名前: '声で話す', 版: 'v6', 道具: ['席', '画面', '口', 'マイク', '声', '泡', '話', 'しまう', '知らせ', '掲示板', '鍵'], 席: 'ページ', 聞く: ['話が増えた'], 出す: [] }, function (道具) {
  var 開いた = false, 器 = null, 中 = false, 待ち = [], 番 = 0, 波 = [];
  var 箱 = 道具.席.ページ({ 名前: '声で話す', 絵: '🎧', 見えた: function () { 列.scrollTop = 列.scrollHeight; } });
  箱.classList.add('ks');
  var 列 = document.createElement('div'); 列.className = 'ks-列'; 箱.appendChild(列);
  var 絵 = document.createElement('canvas'); 絵.className = 'ks-波'; 絵.width = 640; 絵.height = 80; 箱.appendChild(絵);
  var 状 = document.createElement('div'); 状.className = 'ks-状'; 箱.appendChild(状);
  var 大 = document.createElement('button'); 大.className = 'ks-大'; 箱.appendChild(大);
  var 選び = document.createElement('label'); 選び.className = 'ks-選び';
  var 代わり = document.createElement('input'); 代わり.type = 'checkbox'; 代わり.checked = 道具.しまう.読む('スマホの声', true) !== false;
  代わり.onchange = function () { 道具.しまう.書く('スマホの声', 代わり.checked); };
  選び.appendChild(代わり); 選び.appendChild(document.createTextNode(' パソコンの声が来ないときは、スマホの声で読む'));
  箱.appendChild(選び);
  var 選び2 = document.createElement('label'); 選び2.className = 'ks-選び';
  var 相づち = document.createElement('input'); 相づち.type = 'checkbox'; 相づち.checked = 道具.しまう.読む('相づち', true) !== false;
  相づち.onchange = function () { 道具.しまう.書く('相づち', 相づち.checked); };
  選び2.appendChild(相づち); 選び2.appendChild(document.createTextNode(' 話の区切りで「うん」と相づちを打つ'));
  箱.appendChild(選び2);
  var 泡々 = {};
  function 描く行(行) { if (行.状態 === '待ち') return; var 前 = 泡々[行.id]; if (前) { 前.文を変える(行.文); return; } 泡々[行.id] = 道具.泡.足す(列, 行.だれ, 行.文, { id: 行.id, 時: 行.時 }); }
  道具.話.全部().slice(-30).forEach(描く行);
  道具.掲示板.聞く(道具.合図.話が増えた, function (d) { if (d && d.行) { 描く行(d.行); 列.scrollTop = 列.scrollHeight; } });

  var 前の秒 = '';
  function 言う(s) { 状.textContent = s + (前の秒 && /^🎧|^🔊/.test(s) ? '（前の返事まで ' + 前の秒 + '秒）' : ''); }
  function 見た目() { 大.classList.toggle('on', 開いた); 大.textContent = 開いた ? '■ 会話をやめる' : '🎧 話しはじめる'; if (!開いた) 言う('押したら、あとは話すだけ。黙ると区切って愛莉に渡すよ'); }
  大.onclick = function () { 開いた ? 閉じる() : 開く(); };
  見た目();

  // 波の絵
  (function 描く() {
    var c = 絵.getContext('2d'), w = 絵.width, h = 絵.height; c.clearRect(0, 0, w, h);
    c.fillStyle = 開いた ? '#e0a95a' : '#5a4632';
    var n = 波.length; for (var i = 0; i < n; i++) { var v = 波[i], bh = Math.max(2, v * h); c.fillRect(i * (w / 120), (h - bh) / 2, w / 120 - 1, bh); }
    requestAnimationFrame(描く);
  })();

  function 開く() {
    if (!道具.鍵.使える()) { 言う('鍵がまだないよ。☰ → 🔑 鍵とつながり を見てね'); return; }
    道具.声.温める(); // スマホは、押した瞬間でないと音を鳴らせないので、ここで音の場を起こしておく
    言う('マイクを開いてるよ…');
    道具.マイク.借りる({
      黙りms: 950, 最長ms: 25000,
      // さえぎり: 愛莉の声が鳴っていても、ケンジが話しはじめたら土台が声を止めて録りはじめる。ここでは今の返事の続きを捨てる
      さえぎる: function () { 番++; 中 = false; 言う('🟢 聞いてるよ…（さえぎったよ）'); },
      相づち: function () { return 相づち.checked ? (Math.random() < 0.6 ? 'うん' : 'うんうん') : ''; },
      大きさ: function (v) { 波.push(v); if (波.length > 120) 波.shift(); },
      聞き始め: function () { 言う('🟢 聞いてるよ…'); },
      仮の字: function (文, 番, 秒) { 言う('🗣 ' + 文 + (秒 ? '\n' + 秒.文 : '')); },
      送りはじめ: function () { 言う('✍ 字にしてるよ…'); },
      字になった: function (文, わけ) {
        if (!文) { if (わけ) 言う('字にできなかったよ（' + わけ + '）'); else 言う('🎧 聞いてるよ。話してね'); return; }
        話を送る(文);
      },
      取られた: function () { 開いた = false; 器 = null; 見た目(); }
    }).then(function (m) { 器 = m; 開いた = true; 見た目(); 言う('🎧 聞いてるよ。話してね'); 起こす(); },
      function (e) { 言う('マイクが開けなかったよ（' + (e && (e.name || e.message) || e) + '）'); });
  }
  function 閉じる() { 番++; 道具.声.止める(); if (器) 器.止める(false); 器 = null; 開いた = false; 中 = false; 待ち = []; 見た目(); }
  function 起こす() { 道具.口.呼ぶ(道具.道.声を起こす, {}, { ms: 15000 }).catch(function () { }); } // パソコンの見張りに「声を作る用意を」と伝える

  function 声idを作る() { var d = new Date(Date.now() + 9 * 3600e3), z = function (n) { return ('0' + n).slice(-2); }; return d.getUTCFullYear() + z(d.getUTCMonth() + 1) + z(d.getUTCDate()) + '-' + z(d.getUTCHours()) + z(d.getUTCMinutes()) + z(d.getUTCSeconds()) + '-' + (Math.random().toString(36).slice(2, 6) + '0000').slice(0, 4); }

  function 話を送る(本文) {
    if (中) { 待ち.push(本文); return; }
    中 = true; var わたし = ++番, 声id = 声idを作る(), 前 = 道具.話.前(8), t0 = Date.now();
    道具.話.足す('けんじ', 本文, { 道: '声' });
    言う('💭 愛莉が考えてるよ…');
    道具.口.呼ぶ(道具.道.声で話す, { 本文: 本文, 前: 前, 宛先: '愛莉', みんな: false, 声: true, 声id: 声id, 相づち済み: false }, { ms: 90000 }).then(function (r) {
      if (わたし !== 番) return;
      if (!r || r.無 || !r.文) { 道具.話.足す('知らせ', '返事が来なかったよ（' + ((r && (r.わけ || r.まちがい)) || 'わけ不明') + '）'); return; }
      道具.話.足す(r.だれ || '愛莉', String(r.文), { 道: '声' });
      前の秒 = ((Date.now() - t0) / 1000).toFixed(1); 言う('⏱ 返事まで ' + 前の秒 + '秒');
      if (r.声id) return 声を待つ(String(r.声id), わたし, String(r.文));
      if (代わり.checked) 道具.声.読む(String(r.文));
    }).catch(function (e) { 道具.話.足す('知らせ', '返事を頼めなかったよ（' + (e && e.message || e) + '）'); })
      .then(function () {
        if (わたし !== 番) return;
        道具.声.済んだら(function () {
          中 = false; var 次 = 待ち.splice(0).join('。');
          if (次 && 開いた) 話を送る(次); else if (開いた) 言う('🎧 聞いてるよ。話してね');
        });
      });
  }
  // 声を受け取る を、済むまでくり返す。1文ずつ来たそばから鳴らす
  function 声を待つ(id, わたし, 全文) {
    var 次 = 0, 始め = Date.now(), 鳴った = false, しくじり = 0;
    return new Promise(function (おしまい) {
      function 一回() {
        if (わたし !== 番) return おしまい();
        道具.口.呼ぶ(道具.道.声を受け取る, { id: id, from: 次, 待つ: 6 }, { ms: 20000 }).then(function (v) {
          v = v || {}; しくじり = 0;
          (v.文 || []).slice().sort(function (a, b) { return a.n - b.n; }).forEach(function (x) {
            if (!x || x.n <= 次) return; 次 = x.n; if (x.mp3) { 鳴った = true; 言う('🔊 愛莉が話してるよ'); 道具.声.足す(x.mp3); }
          });
          if (v.済み && 次 >= (v.合計 || 0) && (鳴った || v.合計 > 0)) return おしまい();
          if (v.失敗) { if (!鳴った && 代わり.checked) 道具.声.読む(全文); return おしまい(); }
          var 経 = Date.now() - 始め;
          if (!鳴った && 経 > 12000) { if (代わり.checked) { 言う('パソコンの声が来ないので、スマホの声で読むね'); 道具.声.読む(全文); } return おしまい(); }
          if (経 > 90000) return おしまい();
          setTimeout(一回, v.待った ? 0 : 800);
        }, function () { if (++しくじり > 3) { if (!鳴った && 代わり.checked) 道具.声.読む(全文); return おしまい(); } setTimeout(一回, 1000); });
      }
      一回();
    });
  }
});
