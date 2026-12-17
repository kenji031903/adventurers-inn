// 質問箱（版1）: パソコンの愛莉が「けんじに聞きたいこと」と「🧪 試してほしいこと」を出す箱。宿の 引き出し の 質問箱 と同じ中身を読む
//  ・読む: 根幹/引き出しの質問（宿と同じ道。質問は 元/組/Q/文/案/理由、試しは 案が ⭕/❌ か 種類 '試し' か 組が「試し・」で始まる）
//  ・答える: 案のボタンを押すか、✏️ で言葉を書く。言葉の欄は 入力欄 の塊から借りる（マイクも同じ1つ）
//  ・送る: 選んだ答えを 📮 でまとめて1回で送る（宿の 引き出しの答え と同じ形 {組, Q, 字|言葉}）。答えた文は話の帳にも残す
//  ・🧪 試し: 作り終えると愛莉が試しを出す。⭕ できた／❌ まだ（どこがまだかを書ける）。新しい試しが来たら知らせる
土台.塊を登録({ 名前: '質問箱', 版: 'v1', 道具: ['席', '口', '入力', '話', 'しまう', '知らせ', '鍵', '画面'], 席: 'ページ', 聞く: [], 出す: [] }, function (道具) {
  var 箱 = 道具.席.ページ({ 名前: '質問箱', 絵: '❓', 見えた: function () { if (Date.now() - 読んだ時 > 30e3) 読む(); }, 隠れた: function () { } });
  var 帯 = document.createElement('div'); 帯.className = 'sk-帯'; 箱.appendChild(帯);
  var 再 = document.createElement('button'); 再.className = 'sk-ボ'; 再.textContent = '🔄'; 再.setAttribute('aria-label', '読み直す'); 帯.appendChild(再);
  var 様子 = document.createElement('span'); 様子.className = 'sk-様子'; 帯.appendChild(様子);
  var 送 = document.createElement('button'); 送.className = 'sk-ボ sk-送'; 帯.appendChild(送);
  var 列 = document.createElement('div'); 列.className = 'sk-列'; 箱.appendChild(列);
  var 言葉の先 = null; // ✏️ を押した質問
  var 言葉の札 = document.createElement('div'); 言葉の札.className = 'sk-言葉の札'; 言葉の札.hidden = true; 箱.appendChild(言葉の札);
  var 欄 = 道具.入力.欄を作る(箱, { 名前: '質問箱', 置き文: '✏️ を押した質問に、言葉で答える', 送る: function (v) {
    if (!言葉の先) { 道具.知らせ.出す('先に、答えたい質問の ✏️ を押してね'); 欄.入れる(v); return; }
    var q = 言葉の先; 言葉の先 = null; 言葉の札.hidden = true;
    選ぶ(q, 試しか(q) ? { 言葉: '❌ まだ: ' + v } : { 言葉: v }, (試しか(q) ? '❌ ' : '✏️ ') + v);
  } });

  var 質問 = [], 読んだ時 = 0, 読み中 = false;
  var 選び = 道具.しまう.読む('選び', {}); if (!選び || typeof 選び !== 'object') 選び = {}; // 鍵 → {答え, 見せ}（送るまで残す）
  var 答えた = 道具.しまう.読む('答えた', {}); if (!答えた || typeof 答えた !== 'object') 答えた = {};
  var 見た試し = 道具.しまう.読む('見た試し', []); if (!Array.isArray(見た試し)) 見た試し = [];
  function 今日() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  var 今日は出さない = 道具.しまう.読む('今日は出さない', {}); if (!今日は出さない || 今日は出さない.日 !== 今日()) 今日は出さない = { 日: 今日(), 鍵: [] };
  function 小さな印(t) { var h = 0; t = String(t || ''); for (var i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  function 鍵(q) { return [q.元 || '', q.組 || '', q.Q || '', 小さな印(q.文)].join('/'); }
  function 試しか(q) { var 案 = Array.isArray(q.案) ? q.案 : []; return q.種類 === '試し' || /^試し・/.test(String(q.組 || '')) || (案.length === 2 && /⭕/.test(案[0].字 || '') && /❌/.test(案[1].字 || '')); }
  function 書く() { 道具.しまう.書く('選び', 選び); 道具.しまう.書く('答えた', 答えた); 道具.しまう.書く('今日は出さない', 今日は出さない); }

  function 読む() {
    if (読み中) return;
    if (!道具.鍵.使える()) { 様子.textContent = '鍵がまだないよ（☰ → 🔑）'; return; }
    読み中 = true; 様子.textContent = '読んでるよ…';
    道具.口.呼ぶ(道具.道.引き出しの質問, {}, { ms: 20000 }).then(function (r) {
      読み中 = false; 読んだ時 = Date.now(); r = r || {};
      質問 = Array.isArray(r.質問) ? r.質問.filter(function (q) { return q && q.文; }) : [];
      var 新しい試し = 質問.filter(function (q) { return 試しか(q) && !答えた[鍵(q)] && 見た試し.indexOf(鍵(q)) < 0; });
      if (新しい試し.length) {
        道具.知らせ.出す('🧪 試しが ' + 新しい試し.length + ' つ届いたよ（❓ 質問箱）');
        見た試し = 見た試し.concat(新しい試し.map(鍵)).slice(-200); 道具.しまう.書く('見た試し', 見た試し);
      }
      描く();
    }, function (e) { 読み中 = false; 様子.textContent = '読めなかった（' + (e && e.message || e) + '）'; });
  }
  function 選ぶ(q, 中, 見せ) {
    var k = 鍵(q);
    if (選び[k] && 選び[k].見せ === 見せ) delete 選び[k]; // もう一度押すと取り消し
    else 選び[k] = { 答え: Object.assign({ 組: q.組, Q: q.Q }, 中), 見せ: 見せ, 題: String(q.組 || '') + (q.Q ? ' ' + q.Q : ''), 文: String(q.文 || '').slice(0, 120) };
    書く(); 描く();
  }
  function 描く() {
    var 出す = 質問.filter(function (q) { var k = 鍵(q); return !答えた[k] && 今日は出さない.鍵.indexOf(k) < 0; });
    出す.sort(function (a, b) { return (試しか(b) ? 1 : 0) - (試しか(a) ? 1 : 0); }); // 試しを上に
    var n = Object.keys(選び).length;
    送.textContent = '📮 答えを送る（' + n + '）'; 送.disabled = !n;
    様子.textContent = 出す.length ? '質問 ' + 出す.length : (質問.length ? '' : 'いまは質問なし');
    列.textContent = '';
    if (!出す.length) { var 空 = document.createElement('div'); 空.className = 'sk-空'; 空.textContent = '愛莉からの質問は、いまはないよ。'; 列.appendChild(空); }
    出す.forEach(function (q) {
      var k = 鍵(q), 試 = 試しか(q), 札 = document.createElement('div'); 札.className = 'sk-札'; 札.setAttribute('data-試し', 試 ? '1' : '0');
      if (選び[k]) 札.setAttribute('data-選んだ', '1');
      var 題 = document.createElement('div'); 題.className = 'sk-題'; 題.textContent = (試 ? '🧪 けんじの試し ' : '❓ ') + String(q.組 || '').replace(/^試し・/, '') + (q.Q ? ' ' + q.Q : ''); 札.appendChild(題);
      var 文 = document.createElement('div'); 文.className = 'sk-文'; 文.textContent = String(q.文); 札.appendChild(文);
      if (q.理由) { var 理 = document.createElement('div'); 理.className = 'sk-理由'; 理.textContent = String(q.理由); 札.appendChild(理); }
      var 並 = document.createElement('div'); 並.className = 'sk-並び'; 札.appendChild(並);
      var 案 = 試 ? [{ 字: '⭕', 文: 'できた' }, { 字: '❌', 文: 'まだ' }] : (Array.isArray(q.案) ? q.案 : []);
      案.forEach(function (a) {
        var b = document.createElement('button'); b.className = 'sk-案';
        var 見せ = String(a.字 || '') + (a.文 ? ' ' + a.文 : '');
        b.textContent = (a.おすすめ ? '⭐ ' : '') + 見せ;
        if (選び[k] && 選び[k].見せ === 見せ) b.setAttribute('aria-pressed', 'true');
        b.onclick = function () {
          if (試 && /❌/.test(a.字)) { // ❌ は「どこがまだ」を書けるように欄へ
            選ぶ(q, { 字: '❌' }, 見せ);
            言葉の先 = q; 言葉の札.hidden = false; 言葉の札.textContent = '❌ どこがまだ？（書かずに 📮 でもいいよ）: ' + String(q.文).slice(0, 40); 欄.欄.focus();
            return;
          }
          選ぶ(q, { 字: a.字 }, 見せ);
        };
        並.appendChild(b);
      });
      var 書 = document.createElement('button'); 書.className = 'sk-小'; 書.textContent = '✏️ 言葉で';
      書.onclick = function () { 言葉の先 = q; 言葉の札.hidden = false; 言葉の札.textContent = '✏️ ' + String(q.文).slice(0, 60); 欄.欄.focus(); };
      var 隠 = document.createElement('button'); 隠.className = 'sk-小'; 隠.textContent = '🙈 今日は出さない';
      隠.onclick = function () { 今日は出さない.鍵.push(k); delete 選び[k]; 書く(); 描く(); };
      並.appendChild(書); 並.appendChild(隠);
      if (選び[k]) { var 選 = document.createElement('div'); 選.className = 'sk-選んだ'; 選.textContent = '📥 ' + 選び[k].見せ + '（📮 で送る）'; 札.appendChild(選); }
      列.appendChild(札);
    });
  }
  // 📮 まとめて1回で送る。宿の 根幹/引き出しの答え をそのまま預けられないときは、同じ中身を字にしてパソコンの愛莉へ送る
  送.onclick = function () {
    var ks = Object.keys(選び); if (!ks.length) return;
    var 答え = ks.map(function (k) { return 選び[k].答え; });
    var 見せ = ks.map(function (k, i) { return (i + 1) + '. ' + 選び[k].題 + '「' + 選び[k].文 + '」→ ' + 選び[k].見せ; }).join('\n');
    送.disabled = true;
    function 済んだ(本文たち) {
      ks.forEach(function (k) { 答えた[k] = Date.now(); delete 選び[k]; });
      var 古い = Object.keys(答えた); while (古い.length > 200) delete 答えた[古い.shift()];
      書く(); 描く();
      道具.話.足す('けんじ', '📮 質問箱の答え\n' + (本文たち && 本文たち.length ? 本文たち.join('\n') : 見せ), { 道: 'パソコン' });
      道具.知らせ.出す('答えを送ったよ');
    }
    function 字で送る() {
      return 道具.口.預ける(道具.頼み.引き出しで話す, { 本文: '（質問箱の答え）\n' + 見せ, 声: false, 荷物: [], 前: [], 装い: 'ふだん', 口調: 'いつもの愛莉', 居る子: '愛莉', 窓: 'チャット' }, { ms: 30000 });
    }
    道具.口.預ける(道具.頼み.引き出しの答え, { 答え: 答え, 装い: 'ふだん' }, { ms: 30000 }).then(function (r) {
      r = r || {}; if (r.はじいた || r.無) return 字で送る().then(function (r2) { if (r2 && r2.はじいた) throw new Error(String(r2.はじいた)); 済んだ(null); });
      var a = r.答え && typeof r.答え === 'object' ? r.答え : r;
      済んだ(Array.isArray(a.本文たち) ? a.本文たち : null);
    }).catch(function (e) { 送.disabled = false; 道具.知らせ.出す('届かなかった。もう一度押してね（' + (e && e.message || e) + '）'); });
  };
  再.onclick = 読む;
  描く();
  // 開いていて見えている間は、2分ごとに新しい質問と試しを見る
  setInterval(function () { if (!document.hidden && 道具.鍵.使える()) 読む(); }, 120e3);
  setTimeout(function () { if (道具.鍵.使える()) 読む(); }, 1500);
});
