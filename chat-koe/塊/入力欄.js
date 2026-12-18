// 版5（12-18 ケンジ「声で話すはチャットの●ボタンに。入力欄がマイクに切り替わればいい」）: o.会話 があれば ● を出す。押すと欄と帯を隠して 会場 を貸す。
//   会場に何を描くかは借り手（声で話す）が決め、終わったら 戻す を呼ぶ。欄はこのまま（下書きも消えない）
// 入力欄（版2）: 書く欄はこの塊1つが作る（横）。どのページの欄も、ここの 作る から生まれる
// 版2: 📥 ストック（宿の 引き出しに貯める と同じ。1つ4000字まで、20個まで貯めて、まとめて1回で送る）。
//   送るたびに愛莉が指示書を読み直すので、まとめて1回にすると、その分のトークンが浮く。o.貯める が真のページだけに出る
// 🎤 は 道具.マイク を「録る形」で借りる（止めるまで全部録って、字にして欄に足す）
土台.塊を登録({ 名前: '入力欄', 版: 'v5', 道具: ['入力', 'マイク', 'しまう', '知らせ'], 席: 'なし', 聞く: [], 出す: [] }, function (道具) {
  function 作る(箱, o) {
    o = o || {};
    var 枠 = document.createElement('div'); 枠.className = 'nyu';
    var 欄 = document.createElement('textarea'); 欄.className = 'nyu-欄'; 欄.rows = 1; 欄.placeholder = o.置き文 || '話す';
    var 帯 = document.createElement('div'); 帯.className = 'nyu-帯';
    var マ = document.createElement('button'); マ.className = 'nyu-マ'; マ.textContent = '🎤'; マ.setAttribute('aria-label', '声で書く');
    var 状 = document.createElement('span'); 状.className = 'nyu-状';
    var 送 = document.createElement('button'); 送.className = 'nyu-送'; 送.textContent = '➤'; 送.setAttribute('aria-label', '送る');
    帯.appendChild(マ); 帯.appendChild(状); 帯.appendChild(送);
    var 会 = null, 会場 = null, 会中 = false;
    if (typeof o.会話 === 'function') {
      会 = document.createElement('button'); 会.className = 'nyu-会'; 会.textContent = '●'; 会.setAttribute('aria-label', '声で話す');
      帯.insertBefore(会, マ);
      会場 = document.createElement('div'); 会場.className = 'nyu-会場'; 会場.hidden = true;
      会.onclick = function () { 会話を始める({}); };
    }
    function 会話を始める(追加) {
      if (!会 || 会中) return false;
      if (マの今) マを止める(true);
      会中 = true; 枠.setAttribute('data-会話', '1'); 会場.hidden = false;
      o.会話(会場, function 戻す() { 会中 = false; 枠.removeAttribute('data-会話'); 会場.hidden = true; 会場.textContent = ''; }, 追加 || {});
      return true;
    }
    var 貯 = o.貯める ? 貯めを作る(枠, 帯, 送, o) : null;
    var 仮 = document.createElement('div'); 仮.className = '土台-仮'; 仮.hidden = true; // 話している間の灰色の字（マイクの口の 仮の字）
    枠.appendChild(欄); 枠.appendChild(仮); 枠.appendChild(帯); if (会場) 枠.appendChild(会場); 箱.appendChild(枠);
    var 仮秒 = document.createElement('div'); 仮秒.className = '土台-仮の秒'; 仮秒.hidden = true; 枠.insertBefore(仮秒, 帯);
    function 仮を見せる(t, 秒) { 仮.textContent = t || ''; 仮.hidden = !t; 仮秒.textContent = t && 秒 ? 秒.文 : ''; 仮秒.hidden = !(t && 秒); }
    if (貯) 枠.insertBefore(貯.棚, 欄);
    var 下書きの鍵 = '下書き-' + String(o.名前 || 'ふつう');
    欄.value = 道具.しまう.読む(下書きの鍵, '') || '';
    function 高さ() { 欄.style.height = 'auto'; 欄.style.height = Math.min(欄.scrollHeight, Math.round(window.innerHeight * 0.4)) + 'px'; }
    欄.addEventListener('input', function () { 高さ(); 道具.しまう.書く(下書きの鍵, 欄.value); });
    // スマホは Enter で改行、パソコンは Ctrl+Enter で送る
    欄.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' && (ev.ctrlKey || ev.metaKey) && !ev.isComposing) { ev.preventDefault(); 送る(); } });
    function 送る() {
      var v = 欄.value.trim(); if (!v) return;
      if (マの今) マを止める(true);
      欄.value = ''; 道具.しまう.書く(下書きの鍵, ''); 高さ();
      if (typeof o.送る === 'function') o.送る(v);
    }
    送.onclick = 送る;
    if (貯) 貯.ためるを押した = function () {
      var v = 欄.value.trim(); if (!v) { 貯.開け閉め(); return; }
      if (貯.足す(v)) { 欄.value = ''; 道具.しまう.書く(下書きの鍵, ''); 高さ(); }
    };
    var マの今 = null, 字待ち = 0;
    function 見た目() { マ.setAttribute('data-光る', マの今 ? '1' : '0'); マ.textContent = マの今 ? '■' : '🎤'; 状.textContent = マの今 ? '🔴 録ってるよ' : 字待ち ? '字にしてるよ…' : ''; }
    function マを止める(送らず) { var m = マの今; マの今 = null; if (m) m.止める(!送らず); 見た目(); }
    マ.onclick = function () {
      if (マの今) { マを止める(false); return; }
      道具.マイク.借りる({
        いつも録る: true, 最長ms: 85000,
        仮の字: function (文, 番, 秒) { 仮を見せる(文, 秒); },
        送りはじめ: function () { 字待ち++; 見た目(); },
        字になった: function (文, わけ) {
          字待ち = Math.max(0, 字待ち - 1); 仮を見せる('');
          if (文) { 欄.value += (欄.value && !/\s$/.test(欄.value) ? ' ' : '') + 文; 高さ(); 道具.しまう.書く(下書きの鍵, 欄.value); }
          else if (わけ) 道具.知らせ.出す('字にできなかったよ（' + わけ + '）');
          見た目();
        },
        長すぎ: function () { 道具.知らせ.出す('85秒になったので、区切って字にするね'); },
        取られた: function () { マの今 = null; 見た目(); }
      }).then(function (m) { マの今 = m; 見た目(); }, function (e) { 道具.知らせ.出す('マイクが開けなかったよ（' + (e && (e.name || e.message) || e) + '）'); });
    };
    高さ(); 見た目();
    return { 欄: 欄, 送る: 送る, 貯め: 貯 ? 貯.外の口 : null, 入れる: function (t) { 欄.value = t; 高さ(); }, マを止める: function () { マを止める(true); }, 会話を始める: 会話を始める };
  }
  // ---- 📥 ストック（棚）。中身は しまう に残るので、閉じても消えない
  var 貯めの最多 = 20, 貯めの字の上限 = 4000;
  function 貯めを作る(枠, 帯, 送, o) {
    var 鍵 = '貯め-' + String(o.名前 || 'ふつう');
    var 品 = 道具.しまう.読む(鍵, []); if (!Array.isArray(品)) 品 = [];
    var ボ = document.createElement('button'); ボ.className = 'nyu-貯'; ボ.setAttribute('aria-label', 'ストックに入れる');
    帯.insertBefore(ボ, 送);
    var 棚 = document.createElement('div'); 棚.className = 'nyu-棚'; 棚.hidden = true;
    var 並び = document.createElement('div'); 並び.className = 'nyu-棚の並び'; 棚.appendChild(並び);
    var 下 = document.createElement('div'); 下.className = 'nyu-棚の下'; 棚.appendChild(下);
    var まとめ = document.createElement('button'); まとめ.className = 'nyu-まとめ'; 下.appendChild(まとめ);
    var 閉 = document.createElement('button'); 閉.className = 'nyu-棚の閉'; 閉.textContent = '閉じる'; 下.appendChild(閉);
    var 口 = { 棚: 棚, 足す: 足す, 開け閉め: function () { 棚.hidden = !棚.hidden || !品.length; 描く(); }, ためるを押した: null };
    ボ.onclick = function () { if (口.ためるを押した) 口.ためるを押した(); };
    閉.onclick = function () { 棚.hidden = true; };
    まとめ.onclick = function () {
      if (!品.length) return;
      var 送る品 = 品.slice(); 品 = []; 書く(); 棚.hidden = true;
      var 文 = 送る品.map(function (x, i) { return (i + 1) + '. ' + x.字; }).join('\n\n');
      if (typeof o.まとめて送る === 'function') o.まとめて送る(送る品.map(function (x) { return x.字; }), 文);
      else if (typeof o.送る === 'function') o.送る(文);
    };
    function 書く() { 道具.しまう.書く(鍵, 品); 描く(); }
    function 足す(t) {
      if (品.length >= 貯めの最多) { 道具.知らせ.出す('ストックは' + 貯めの最多 + '個までだよ。先にまとめて送ってね'); 棚.hidden = false; 描く(); return false; }
      if (t.length > 貯めの字の上限) { 道具.知らせ.出す('1つ' + 貯めの字の上限 + '字までだよ'); return false; }
      品.push({ 字: t, 時: Date.now() }); 書く(); 道具.知らせ.出す('📥 ストックに入れたよ（' + 品.length + '/' + 貯めの最多 + '）');
      return true;
    }
    function 描く() {
      ボ.textContent = 品.length ? '📥' + 品.length : '📥'; ボ.setAttribute('data-ある', 品.length ? '1' : '0');
      まとめ.textContent = '📤 まとめて送る（' + 品.length + '）'; まとめ.disabled = !品.length;
      並び.textContent = '';
      品.forEach(function (x, i) {
        var 行 = document.createElement('div'); 行.className = 'nyu-棚の品';
        var 字 = document.createElement('span'); 字.className = 'nyu-棚の字'; 字.textContent = (i + 1) + '. ' + x.字;
        var 消 = document.createElement('button'); 消.className = 'nyu-棚の消'; 消.textContent = '✕'; 消.setAttribute('aria-label', (i + 1) + '番を消す');
        消.onclick = function () { 品.splice(i, 1); 書く(); if (!品.length) 棚.hidden = true; };
        行.appendChild(字); 行.appendChild(消); 並び.appendChild(行);
      });
    }
    描く();
    口.外の口 = { 数: function () { return 品.length; }, 足す: 足す };
    return 口;
  }
  道具.入力.預ける(Object.freeze({ 版: 'v4', 作る: 作る }));
});
