// ボイスメモ 版10（01-02 頼まれた事: 録音の抜け）: 📱 は黙っても止めない。📱 の耳が切れたら、ここまでの字を残して 宿の録音へ切りかえて続ける。1回ごとに 耳の記録 を出す
// ボイスメモ 版7 2026-12-22: 字にできなかった片は端末の控え（IndexedDB）へ。閉じても宿が自分でやり直して入れる。ほかの画面の声もここの「あとで字にした声」に入る
// ボイスメモ 版6 2026-12-22 セツナ（ケンジ「混んでて字にできない が続く。別の道で」）: 門が Groq の混みを Cloudflare の AI に切りかえる。どの道で字にしたかを片の横に小さく出す。
//   両方だめだった片は、待つ秒（門が返す）のあとに自分でやり直す（3回まで。この画面を開いている間）。だめなら 🔁 で
// ボイスメモ 版5 2026-12-21 セツナ（ケンジ「混んでいる でよく字にできない。無理な時はシステムのを使う形に」）: 字にするサーバーが「混んでいる」と返したら、
//   その場で 📱 スマホの文字起こし（小窓は Android の音声認識・Chrome は Google の聞きとり）に自動で切りかえて録り続ける。📱 ボタンで最初からそちらでも録れる。
//   スマホの文字起こしは字だけ残る（音は残らない）。混んで字にできなかった片は、これまでどおり 🔁 でやり直せる
// ボイスメモ 版4（12-19）: 見せる名を ボイスメモ に（書く が メモ になったので。鍵は メモ のまま）
// ボイスメモ（版1）: どれだけ話しても途切れないレコーダー。
// マイクは 道具.マイク を「いつも録る形」で借り、20秒を過ぎたら次の短い黙りで区切る（30秒で必ず区切る）。録りは止めずに続く。
// 区切った片は1つずつ 根幹/聞きとり で字にして、順番どおりに並べる。字にできなかった片は音を手もとに残し、🔁 でやり直せる。
// メモは しまう に少しずつ残すので、途中で閉じても字になった分は消えない。💬 で愛莉に渡す（掲示板の合図 チャットへ渡す）。
土台.塊を登録({ 名前: 'ボイスメモ', 版: 'v10', 道具: ['席', '画面', 'マイク', 'しまう', '知らせ', '掲示板', '鍵'], 席: 'ページ', 聞く: [], 出す: ['チャットへ渡す', '耳の記録'] }, function (道具) {
  var 箱 = 道具.席.ページ({ 名前: 'メモ', 見出し: 'ボイスメモ', 絵: '🎙', 見えた: function () { 描く(); } });
  箱.classList.add('vm');
  var 上 = 要('div', 'vm-上', 箱);
  var 録 = 要('button', 'vm-録', 上);
  var 端 = 要('button', 'vm-小', 上, '📱 スマホの文字起こしで録る'); 端.hidden = !(道具.マイク.端末で聞ける && 道具.マイク.端末で聞ける());
  var 時 = 要('div', 'vm-時', 上, '0:00');
  var 状 = 要('div', 'vm-状', 上);
  var 絵 = 要('canvas', 'vm-波', 上); 絵.width = 640; 絵.height = 48;
  var 今の箱 = 要('div', 'vm-今', 箱);
  var 帯 = 要('div', 'vm-帯', 箱);
  var 写 = 要('button', 'vm-ボ', 帯, '📋 写す'), 渡 = 要('button', 'vm-ボ', 帯, '💬 愛莉に渡す'), 新 = 要('button', 'vm-ボ', 帯, '＋ 新しいメモ');
  var 前の見出し = 要('div', 'vm-見出し', 箱, '前のメモ');
  var 前の列 = 要('div', 'vm-前', 箱);
  function 要(t, c, 親, 字) { var e = document.createElement(t); if (c) e.className = c; if (字 != null) e.textContent = 字; if (親) 親.appendChild(e); return e; }

  var メモ = 道具.しまう.読む('メモ', []); if (!Array.isArray(メモ)) メモ = [];
  var 端末中 = false, 今 = null, 器 = null, 録り中 = false, 始め = 0, 時計 = null, 波 = [], 音の片 = {}; // 音の片: 字にできなかった片の音（この画面の中だけ）
  function しまう() { 道具.しまう.書く('メモ', メモ.slice(-30)); }
  function 新しいメモ() { 今 = { id: 'm' + Date.now().toString(36), 始め: Date.now(), 片: [] }; メモ.push(今); しまう(); 描く(); }
  function 全文(m) { return (m.片 || []).slice().sort(function (a, b) { return a.番 - b.番; }).map(function (p) { return p.文 || ''; }).filter(Boolean).join('\n'); }
  function 日付(t) { var d = new Date(t); return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + d.getHours() + ':' + ('0' + d.getMinutes()).slice(-2); }
  function 時を書く() { var s = Math.floor((Date.now() - 始め) / 1000); 時.textContent = Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }

  function 描く() {
    録.textContent = 録り中 ? '■ 止める' : '● 録る'; 録.classList.toggle('on', 録り中);
    if (!録り中) 状.textContent = 今 && 今.片.length ? 'メモに足していくよ。止めても、ここに残るよ' : '押したら、あとは話すだけ。どれだけ長くても途切れないよ';
    今の箱.innerHTML = '';
    if (!今 || !今.片.length) { 要('div', 'vm-空', 今の箱, 'ここに字が並ぶよ'); }
    else 今.片.slice().sort(function (a, b) { return a.番 - b.番; }).forEach(function (p) {
      var 行 = 要('div', 'vm-行', 今の箱); 行.setAttribute('data-状態', p.状態 || '');
      if (p.状態 === '中' && p.仮) 要('span', 'vm-行の字 土台-仮', 行, p.仮);
      else 要('span', 'vm-行の字', 行, p.状態 === '中' ? '✍ 字にしてる…' : p.状態 === 'だめ' ? '⚠ 字にできなかった（' + (p.わけ || '') + '）' + (p.次 ? '　' + p.次 : '') : p.文);
      if (!p.状態 && p.道) 要('span', 'vm-道', 行, 道の印(p.道)).title = p.道 + ' で字にしたよ';
      if (p.状態 === 'だめ' && 音の片[今.id + ':' + p.番]) { var b = 要('button', 'vm-小', 行, '🔁 やり直す'); b.onclick = function () { やり直す(今, p); }; }
    });
    if (録り中 && 仮文) { var 仮行 = 要('div', 'vm-行', 今の箱); 要('span', 'vm-行の字 土台-仮', 仮行, 仮文); if (仮秒) 要('div', '土台-仮の秒', 仮行, 仮秒.文); }
    今の箱.scrollTop = 今の箱.scrollHeight;
    前の列.innerHTML = '';
    var 前 = メモ.filter(function (m) { return m !== 今 && m.片 && m.片.length; }).slice(-15).reverse();
    前の見出し.hidden = !前.length;
    前.forEach(function (m) {
      var d = 要('details', 'vm-古', 前の列); 要('summary', '', d, '🗒 ' + 日付(m.始め) + '・' + (全文(m).slice(0, 24) || '（字なし）'));
      要('div', 'vm-古の字', d, 全文(m));
      var 並 = 要('div', 'vm-帯', d);
      要('button', 'vm-小', 並, '💬 愛莉に渡す').onclick = function () { 渡す(m); };
      要('button', 'vm-小', 並, '📋 写す').onclick = function () { 写す(m); };
      要('button', 'vm-小', 並, '🗑 消す').onclick = function () { メモ = メモ.filter(function (x) { return x !== m; }); しまう(); 描く(); };
    });
  }
  function 片を置く(m, 番, 変え) {
    var p = m.片.filter(function (x) { return x.番 === 番; })[0];
    if (!p) { p = { 番: 番 }; m.片.push(p); }
    Object.keys(変え).forEach(function (k) { p[k] = 変え[k]; });
    しまう(); if (m === 今) 描く();
  }
  function 道の印(道) { return 道 === 'Cloudflare' ? '☁' : 道 === 'Groq' ? '⚡' : 道 === 'スマホ' ? '📱' : 道 ? '🏠' : ''; }
  // 版7（12-22）: 字にできなかった片の声は 端末の控え（IndexedDB）に残す。閉じても、次に開いた時に宿が自分でやり直して、ここに入れる
  function あとで(m, 番) {
    var k = m.id + ':' + 番, p = m.片.filter(function (y) { return y.番 === 番; })[0]; if (!p || !音の片[k]) return;
    if (!p.控え && 道具.マイク.控える) p.控え = 道具.マイク.控える(音の片[k], k);
    片を置く(m, 番, { 次: '⏳ 声は残したよ。あとで自分で字にして、ここに入れるよ' });
  }
  function 控えが字に(x, 文, r) {
    var 鍵 = String(x.鍵 || ''), m = null, 番 = 0;
    if (x.持ち主 === 'ボイスメモ') { var a = 鍵.split(':'); m = メモ.filter(function (y) { return y.id === a[0]; })[0]; 番 = +a[1]; }
    if (m && m.片.some(function (y) { return y.番 === 番 && y.状態 !== ''; })) { delete 音の片[鍵]; 片を置く(m, 番, { 状態: '', 文: 文, 道: r && r.道 || '', 次: '', 控え: '' }); }
    else {
      // 入力欄など、元の画面がもう無い声は「あとで字にした声」のメモに入れる
      var 先 = メモ.filter(function (y) { return y.あとで && Date.now() - y.始め < 864e5; })[0];
      if (!先) { 先 = { id: 'm' + Date.now().toString(36), 始め: Date.now(), 片: [], あとで: true }; メモ.push(先); }
      var n = 先.片.reduce(function (a2, p) { return Math.max(a2, p.番); }, 0) + 1;
      片を置く(先, n, { 状態: '', 文: 文, 道: r && r.道 || '' });
    }
    しまう(); 描く(); 道具.知らせ.出す('🎙 前に字にできなかった声を字にして、ボイスメモに入れたよ');
    return true;
  }
  if (道具.マイク.控えの受け手) { 道具.マイク.控えの受け手(控えが字に); 道具.マイク.控えの受け手(控えが字に, true); }
  function やり直す(m, p) {
    var k = m.id + ':' + p.番, wav = 音の片[k]; if (!wav) return;
    片を置く(m, p.番, { 状態: '中', わけ: '' });
    道具.マイク.字にする(wav).then(function (x) {
      if (x.文) { delete 音の片[k]; if (p.控え && 道具.マイク.控えから消す) 道具.マイク.控えから消す(p.控え); 片を置く(m, p.番, { 状態: '', 文: x.文, 道: x.道 || '', 次: '', 控え: '' }); } else { 片を置く(m, p.番, { 状態: 'だめ', わけ: x.わけ || '字が空' }); あとで(m, p.番); }
    }, function (e) { 片を置く(m, p.番, { 状態: 'だめ', わけ: String(e && e.message || e) }); });
  }
  // 番は器ごとに1から数えるので、録りを始めるたびに足し前をずらす
  var 足し前 = 0, 仮文 = '', 仮秒 = null, 切りかえ = [], 開き番 = 0;
  function 記(id, 品) { var d = { id: id }; Object.keys(品).forEach(function (k) { d[k] = 品[k]; }); try { 道具.掲示板.出す(道具.合図.耳の記録, d); } catch (e) { } }
  function 録る() {
    if (!道具.鍵.使える()) { 状.textContent = '鍵がまだないよ。⚙ 設定 → 🔌 つながり を見てね'; return; }
    if (!今) 新しいメモ();
    var m = 今, 前 = 足し前 = m.片.reduce(function (a, p) { return Math.max(a, p.番); }, 0);
    状.textContent = 'マイクを開いてるよ…'; var 私 = ++開き番, 続き = 録り中;
    道具.マイク.借りる({
      いつも録る: true, 区切りms: 20000, 最長ms: 30000,
      大きさ: function (v) { 波.push(v); if (波.length > 120) 波.shift(); },
      届き: function (b, わけ) { if (録り中) 状.textContent = b ? '🔴 録ってるよ' : '🔇 ' + わけ; }, 途切れた: function (わけ) { 止める(true); if (わけ) 状.textContent = '🎤 ' + わけ; }, // v9（12-23）: 音が来ていない時に黙ったままにしない
      片ができた: function (wav, 秒, 番) { 音の片[m.id + ':' + (前 + 番)] = wav; },
      仮の字: function (文, 番, 秒) { 仮文 = 文; 仮秒 = 秒; if (m === 今) 描く(); },
      送りはじめ: function (秒, 番) { var t = 仮文; 仮文 = ''; 片を置く(m, 前 + 番, { 状態: '中', 秒: Math.round(秒), 仮: t }); 記(m.id + ':' + (前 + 番), { 所: 'ボイスメモ', 時: Date.now(), 秒: Math.round(秒), 耳: '宿の録音' }); },
      字になった: function (文, わけ, 番, x) {
        var n = 前 + 番; x = x || {}; 記(m.id + ':' + n, 文 ? { 字: Date.now(), 字数: 文.length, 文: 文 } : { 落: わけ ? '字にできない（声は残した）: ' + わけ : '声ではなさそう' });
        if (文) { delete 音の片[m.id + ':' + n]; 片を置く(m, n, { 状態: '', 文: 文, 道: x.道 || '' }); }
        else if (わけ) { 片を置く(m, n, { 状態: 'だめ', わけ: わけ }); if (x.混雑 || /429|rate|limit|上限|多すぎ|混んで/i.test(わけ)) { 端末へ(m, true); } あとで(m, n); }
        else { delete 音の片[m.id + ':' + n]; m.片 = m.片.filter(function (x) { return x.番 !== n; }); しまう(); if (m === 今) 描く(); } // 黙っていただけ
      },
      取られた: function () { 止める(false); 道具.知らせ.出す('ほかのページがマイクを使ったので、メモを止めたよ'); }
    }).then(function (k) {
      if (私 !== 開き番) { try { k.止める(false); } catch (e) { } return; }
      器 = k; if (!続き) 始め = Date.now(); 録り中 = true; clearInterval(時計); 時計 = setInterval(時を書く, 500); 時を書く();
      道具.画面.起こしておく(true); 状.textContent = '🔴 録ってるよ。画面は消えないようにしてあるよ'; 描く();
    }, function (e) { if (私 !== 開き番) return; if (続き) 止める(false); 状.textContent = 'マイクが開けなかったよ（' + (e && (e.name || e.message) || e) + '）'; });
  }
  // 📱 スマホの文字起こしで録る（混んだ時の自動の切りかえ・📱 ボタン）
  function 端末へ(m, 混んだ) {
    if (端末中 || !道具.マイク.端末で聞ける || !道具.マイク.端末で聞ける() || (混んだ && !録り中)) return;
    if (!道具.鍵.使える() && !混んだ) { 状.textContent = '鍵がまだないよ。⚙ 設定 → 🔌 つながり を見てね'; return; }
    if (!m) { if (!今) 新しいメモ(); m = 今; }
    端末中 = true; var 旧 = 器; 器 = null; if (旧) try { 旧.止める(true); } catch (e) { }
    道具.マイク.端末で聞く({
      続ける: true,
      届き: function (b, わけ, 強い) { if (端末中 && (b || 強い)) 状.textContent = b ? '📱 スマホの文字起こしで録ってるよ（字だけ残るよ）' : '🔇 ' + わけ; },
      字になった: function (t) { var n = m.片.reduce(function (a, p) { return Math.max(a, p.番); }, 0) + 1; 仮文 = ''; 片を置く(m, n, { 状態: '', 文: t, 端末: true, 道: 'スマホ' }); 記(m.id + ':' + n, { 所: 'ボイスメモ', 時: Date.now(), 字: Date.now(), 字数: t.length, 文: t, 耳: 'スマホの文字起こし' }); },
      仮の字: function (t) { 仮文 = t; 仮秒 = null; if (m === 今) 描く(); },
      おわり: function (w) {
        if (!端末中) return; 端末中 = false; 器 = null; var 今時 = Date.now(), t = 仮文; 仮文 = '';
        if (t) 片を置く(m, m.片.reduce(function (a, p) { return Math.max(a, p.番); }, 0) + 1, { 状態: '', 文: t, 端末: true, 道: 'スマホ' });
        記(m.id + ':止' + 今時, { 所: 'ボイスメモ', 時: 今時, 落: 'スマホの文字起こしが切れた: ' + (w || 'わけ不明'), 耳: 'スマホの文字起こし' });
        切りかえ = 切りかえ.filter(function (x) { return 今時 - x < 60000; }); 切りかえ.push(今時);
        if (録り中 && m === 今 && 切りかえ.length <= 3 && 道具.鍵.使える() && !/許可/.test(w || '')) { 録る(); return; } // 止めずに 宿の録音で続ける
        止める(false); 状.textContent = '📱 スマホの文字起こしが止まったよ（' + (w || 'わけ不明') + '）。もう一度 ● で録れるよ'; },
      取られた: function () { 端末中 = false; 器 = null; 止める(false); 道具.知らせ.出す('ほかのページがマイクを使ったので、メモを止めたよ'); }
    }).then(function (k) {
      器 = k;
      if (!録り中) { 録り中 = true; 始め = Date.now(); clearInterval(時計); 時計 = setInterval(時を書く, 500); 時を書く(); 道具.画面.起こしておく(true); }
      描く(); 状.textContent = 混んだ ? 'Groq も Cloudflare の AI も混んでいたので、📱 スマホの文字起こしに切りかえたよ（字にできなかった片は、あとで自分でやり直すよ）。このまま話してね（字だけ残るよ）' : '📱 スマホの文字起こしで録ってるよ（字だけ残るよ）';
    }, function (e) { 端末中 = false; 止める(false); 状.textContent = '📱 スマホの文字起こしが開けなかったよ（' + (e && (e.message || e.name) || e) + '）'; });
  }
  端.onclick = function () { if (!録り中) 端末へ(null, false); };
  function 止める(送る) {
    端末中 = false; 開き番++;
    if (器) 器.止める(送る !== false); 器 = null; 録り中 = false; clearInterval(時計); 道具.画面.起こしておく(false); 描く();
  }
  録.onclick = function () { 録り中 ? 止める(true) : 録る(); };
  function 写す(m) {
    var t = 全文(m); if (!t) return;
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { 道具.知らせ.出す('メモを写したよ'); }, function () { 道具.知らせ.出す('写せなかったよ'); });
  }
  function 渡す(m) {
    var t = 全文(m); if (!t) { 道具.知らせ.出す('まだ字がないよ'); return; }
    if ((m.片 || []).some(function (p) { return p.状態 === '中'; })) { 道具.知らせ.出す('まだ字にしてる片があるよ。少し待ってね'); return; }
    道具.掲示板.出す(道具.合図.チャットへ渡す, { 文: 'ボイスメモ（' + 日付(m.始め) + '）:\n' + t });
  }
  写.onclick = function () { if (今) 写す(今); };
  渡.onclick = function () { if (今) 渡す(今); };
  新.onclick = function () { if (録り中) 止める(true); 新しいメモ(); };
  (function 波を描く() {
    var c = 絵.getContext('2d'), w = 絵.width, h = 絵.height; c.clearRect(0, 0, w, h);
    c.fillStyle = 録り中 ? '#d24a3a' : '#9a8462';
    for (var i = 0; i < 波.length; i++) { var bh = Math.max(2, 波[i] * h); c.fillRect(i * (w / 120), (h - bh) / 2, w / 120 - 1, bh); }
    if (録り中 && !document.hidden) requestAnimationFrame(波を描く); else setTimeout(波を描く, 600); // 12-23 重さ: 録っていない間も1秒に60回描いていて、宿じゅうで電池を使っていた
  })();
  今 = メモ.length ? メモ[メモ.length - 1] : null;
  // 前に閉じたとき「字にしてる」のまま残った片は、音がないのでだめにしておく
  メモ.forEach(function (m) { (m.片 || []).forEach(function (p) { if (p.状態 === '中') { p.状態 = 'だめ'; p.わけ = '途中で閉じた'; } }); });
  描く();
});
