// 会議（版5: 12-19 ケンジ「3人別の色に（俺は黄色・愛莉は紺・セツナは水色）」「可愛い便箋みたいに」: 吹き出しに 便箋（data-便箋）。模様は CSS の1かたまりずつで、足せる・人ごとに替えられる）
// 会議（版4: セツナの顔が動く。話している間は「話す」、ほかは「立つ」の動き。開いている間だけ再生）
// 会議（版3: 見える名前は「円卓の間」。ケンジ「宿の会議だね。3人でさ、話せる場所」。塊の名前と合図はそのまま）
// 会議（版2: 空のときは、愛莉の会話の写しがいつまで届いているかを出す）
// 会議（版1）2026-12-18 セツナ（ケンジ「愛理と刹那がチャットしてるのを、二人ともの声で聞けたらいい」「俺が打ったものと刹那が打ったものの色分け」
//   「俺が出るのは黄色で、愛理と刹那は白みたいな、ラインみたいな感じ」「3人でビデオ通話してるみたいに」）
//  ・セツナ（Claude Duet）は愛莉の会話（パソコンの Claude Code）に書きこむ。その行は 引き出しの写し で宿に来て、チャットが話し手「セツナ」の行にする
//  ・この塊は 話の帳 の 開発 の行から「会議」（セツナの行から始まり、20分あくまでの一続き）を拾って、LINE の形で並べる
//      ケンジ = 右の黄色、愛莉・セツナ = 左の白（小さな顔と名前つき）
//  ・上に3人の顔（ビデオ通話の形）。▶ 声で聞く で1行ずつ読み上げ、読んでいる人の顔が光る
//      愛莉 = 宿の「声だけ」（愛莉の声）、セツナ = 宿の「声だけ」の セツナ の声（宿に無ければ端末の声を高めに）、ケンジ = 端末の声を低めに
//  ・声は次の2行ぶんを先に頼んでおく（往復を待たない）。作った声はこの窓が開いている間だけ覚える
//  ・✨ Duet で話す = セツナ（Claude Duet）を宿の上に開く（前のチャットの ✨ と同じ）
土台.塊を登録({ 名前: '会議', 版: 'v5', 道具: ['席', '画面', '口', '話', 'しまう', '掲示板', '声', '小窓', '部品', '知らせ', '鍵'], 席: 'ページ', 聞く: ['話が増えた', '会議を開く'], 出す: [] }, function (道具) {
  var 部 = 道具.部品;
  var 人たち = {
    けんじ: { 名: 'ケンジ', 絵: '', 字: 'ケ', 右: true, 便箋: 'ひだまり', 端末: { 高さ: 0.8, 速さ: 1.1 } },
    愛莉: { 名: '愛莉', 絵: '絵/C_愛莉.webp', 字: '愛', 便箋: '夜空', 宛先: '愛莉', 端末: { 高さ: 1.1, 速さ: 1.05 } },
    セツナ: { 名: 'セツナ', 絵: '絵/セツナ/顔.webp', 便箋: '水辺', 動き: { 話す: '絵/セツナ/顔_話す.webm', 立つ: '絵/セツナ/顔_立つ.webm' }, 字: '✨', 宛先: 'セツナ', 端末: { 高さ: 1.35,速さ: 1.08 } }
  };
  // 版5: 便箋（吹き出しの紙）。人ごとの決まり（人たち の 便箋）を、この端末の 共/便箋/<だれ> で替えられる。模様は 骨組み.css の [data-便箋=名]
  function 便箋(だれ, p) { var k = String(だれ || ''); var 替 = 道具.しまう.共に読む('便箋/' + k, ''); return 替 || p.便箋 || ''; }
  function 人(だれ) { return 人たち[だれ] || (だれ === 'けんじ' ? 人たち.けんじ : 人たち.愛莉); }
  function 鍵名(だれ) { return だれ === 'けんじ' || だれ === 'セツナ' ? だれ : '愛莉'; }

  var 箱 = 道具.席.ページ({ 名前: '円卓の間', 絵: '🎙', 見えた: function () { 開いて = true; 描く(); 下へ(); 顔を動かす(); }, 隠れた: function () { 開いて = false; 顔を動かす(); } });
  箱.classList.add('会-箱');
  var 開いて = false;

  // ---- 3人の顔（ビデオ通話の形）
  var 顔の列 = document.createElement('div'); 顔の列.className = '会-顔たち'; 箱.appendChild(顔の列);
  var 顔 = {}, 動く = {};
  ['けんじ', '愛莉', 'セツナ'].forEach(function (k) {
    var p = 人たち[k], d = document.createElement('div'); d.className = '会-顔'; d.setAttribute('data-だれ', k);
    var 丸 = document.createElement('div'); 丸.className = '会-丸';
    if (p.絵) { var im = document.createElement('img'); im.alt = ''; im.decoding = 'async'; im.src = p.絵; 丸.appendChild(im); } else 丸.textContent = p.字;
    if (p.動き) { var v = document.createElement('video'); v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'none'; v.poster = p.絵; v.className = '会-動き'; 丸.appendChild(v); 動く[k] = { v: v, 動き: p.動き, 今: '' }; }
    var 名 = document.createElement('div'); 名.className = '会-顔の名'; 名.textContent = p.名;
    d.appendChild(丸); d.appendChild(名); 顔の列.appendChild(d); 顔[k] = d;
  });

  // ---- 帯（▶ 声で聞く・⏮ はじめから・✨ Duet で話す）
  var 帯 = 部.帯(箱);
  var 聞くボ = 部.ボタン(帯, { 絵: '▶', 字: '声で聞く', 形: '小', 押す: function () { 声の場合(!声で); } });
  部.ボタン(帯, { 絵: '⏮', 字: 'はじめから', 形: '小', 押す: function () { 読んだ = 会議の最初(); 道具.しまう.書く('読んだ', 読んだ); 描く(); if (声で) { 止める(); 次を読む(); } } });
  部.ボタン(帯, { 絵: '✨', 字: 'Duet で話す', 形: '小', 押す: function () { try { 道具.小窓.セツナを開く('https://claude.ai/messages'); } catch (e) { 道具.知らせ.出す('セツナを開けなかったよ'); } } });
  var 様 = 部.様子(帯, '');

  var 列 = document.createElement('div'); 列.className = '会-列'; 箱.appendChild(列);
  var 空 = document.createElement('div'); 空.className = '会-空'; 空.textContent = 'セツナと愛莉の話はまだないよ。セツナが愛莉に【セツナ】を頭に付けて書くと、ここに並ぶの'; 箱.appendChild(空);
  var 空の様 = document.createElement('div'); 空の様.className = '会-空の様'; 空.appendChild(空の様); // 版2: 愛莉の会話の写しがいつまで来ているか（空のわけを見分ける）

  // ---- 会議の行を拾う: 開発 の行で、セツナの行から始まり、前の行から20分あくまでの一続き
  var あき = 20 * 60e3;
  function 会議の行々() {
    var L = 道具.話.全部().filter(function (y) { return y && y.文 && (y.部屋 || '開発') === '開発' && y.だれ !== '知らせ' && !y.状態; });
    L.sort(function (a, b) { return (a.時 || 0) - (b.時 || 0); });
    var 出 = [], 中 = false, 最後 = 0, 番 = 0;
    L.forEach(function (y) {
      var t = +y.時 || 0;
      if (中 && t - 最後 > あき) 中 = false;
      if (!中 && y.だれ === 'セツナ') { 中 = true; 番++; }
      if (!中) return;
      最後 = t; 出.push({ 鍵: 鍵の字(y), だれ: 鍵名(y.だれ), 文: String(y.文), 時: t, 会: 番 });
    });
    return 出;
  }
  function 鍵の字(y) { return (y.時 || 0) + '|' + 鍵名(y.だれ) + '|' + String(y.文).replace(/\s+/g, '').slice(0, 24); }
  function 会議の最初() { var L = 会議の行々(); if (!L.length) return ''; var 最後の会 = L[L.length - 1].会; var f = L.filter(function (x) { return x.会 === 最後の会; })[0]; return f ? '<' + f.鍵 : ''; }

  // ---- 描く（LINE の形）
  var 今の行々 = [], 泡 = {};
  function 時の字(ms) { var d = new Date(ms || Date.now()); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  function 描く() {
    今の行々 = 会議の行々(); 泡 = {};
    列.textContent = ''; 空.hidden = !!今の行々.length;
    if (!今の行々.length) { var 写 = 道具.話.全部().filter(function (y) { return y && y.道 === '写し' && (y.部屋 || '開発') === '開発'; }); var 終 = 写.length ? 写[写.length - 1].時 : 0; 空の様.textContent = 終 ? '愛莉の会話の写しは ' + (new Date(終).getMonth() + 1) + '/' + new Date(終).getDate() + ' ' + 時の字(終) + ' まで届いてるよ' : '愛莉の会話の写しは、まだこの端末に届いてないよ'; }
    var 前の会 = 0, 前の人 = '';
    今の行々.forEach(function (x) {
      if (x.会 !== 前の会) { var 仕 = document.createElement('div'); 仕.className = '会-仕切り'; var d = new Date(x.時); 仕.textContent = (d.getMonth() + 1) + '/' + d.getDate() + ' ' + 時の字(x.時) + ' の円卓'; 列.appendChild(仕); 前の会 = x.会; 前の人 = ''; }
      var p = 人(x.だれ), 行 = document.createElement('div'); 行.className = '会-行'; 行.setAttribute('data-だれ', x.だれ); if (p.右) 行.setAttribute('data-右', '');
      var 続き = 前の人 === x.だれ; 前の人 = x.だれ;
      if (!p.右) {
        var 小 = document.createElement('div'); 小.className = '会-小顔'; if (続き) 小.style.visibility = 'hidden';
        if (p.絵) { var im = document.createElement('img'); im.alt = ''; im.decoding = 'async'; im.src = p.絵; 小.appendChild(im); } else 小.textContent = p.字;
        行.appendChild(小);
      }
      var 体 = document.createElement('div'); 体.className = '会-体';
      if (!p.右 && !続き) { var 名 = document.createElement('div'); 名.className = '会-名'; 名.textContent = p.名; 体.appendChild(名); }
      var 吹 = document.createElement('div'); 吹.className = '会-吹'; 吹.textContent = x.文; 体.appendChild(吹);
      var 箋 = 便箋(x.だれ, p); if (箋) 吹.setAttribute('data-便箋', 箋);
      var 時 = document.createElement('span'); 時.className = '会-時'; 時.textContent = 時の字(x.時);
      行.appendChild(体); 行.appendChild(時);
      吹.addEventListener('click', function () { 読んだ = '<' + x.鍵; 声の場合(true, true); });
      列.appendChild(行); 泡[x.鍵] = 行;
    });
    光る(今読む ? 今読む.鍵 : '');
  }
  function 下へ() { requestAnimationFrame(function () { 列.scrollTop = 列.scrollHeight; }); }

  // ---- 声で聞く
  //   読んだ = 最後に読み終えた行の鍵（'<鍵' はその行から読みはじめる印）。端末に覚えるので、開き直しても続きから
  var 声で = false, 読んだ = 道具.しまう.読む('読んだ', ''), 今読む = null, 声の番 = 0, 作った = {}, 頼んだ = {};
  function 声の場合(b, 押した行から) {
    声で = !!b; 聞くボ.querySelector('.部-ボの絵') && (聞くボ.querySelector('.部-ボの絵').textContent = 声で ? '⏸' : '▶');
    聞くボ.setAttribute('aria-pressed', 声で ? 'true' : 'false'); 箱.toggleAttribute('data-声で', 声で);
    止める();
    if (声で) { 道具.声.温める(); if (!押した行から && !読んだ) 読んだ = 会議の最初(); 次を読む(); } else 様.textContent = '';
  }
  function 止める() { 声の番++; 今読む = null; 光る(''); try { if (道具.声.鳴っているか()) 道具.声.さえぎる(); else 道具.声.止める(); } catch (e) { } }
  function 次の行() {
    if (!今の行々.length) 今の行々 = 会議の行々();
    if (!読んだ) return 今の行々[0] || null;
    if (読んだ.charAt(0) === '<') { var k = 読んだ.slice(1); return 今の行々.filter(function (x) { return x.鍵 === k; })[0] || null; }
    var i = -1; 今の行々.forEach(function (x, j) { if (x.鍵 === 読んだ) i = j; });
    if (i < 0) { var 時 = +読んだ.split('|')[0] || 0; return 今の行々.filter(function (x) { return x.時 > 時; })[0] || null; }
    return 今の行々[i + 1] || null;
  }
  function 次を読む() {
    if (!声で) return;
    var x = 次の行(), わたし = ++声の番;
    if (!x) { 今読む = null; 光る(''); 様.textContent = '🎧 新しい行を待ってるよ'; return; }
    今読む = x; 光る(x.鍵); 様.textContent = '🔊 ' + 人(x.だれ).名;
    var 先 = 今の行々.indexOf(x); [1, 2].forEach(function (n) { var y = 今の行々[先 + n]; if (y) 声を頼む(y); });
    声を得る(x).then(function (b64) {
      if (わたし !== 声の番 || !声で) return;
      if (b64) 道具.声.足す(b64); else 道具.声.読む(x.文, 人(x.だれ).端末);
      道具.声.済んだら(function () {
        if (わたし !== 声の番 || !声で) return;
        読んだ = x.鍵; 道具.しまう.書く('読んだ', 読んだ); 次を読む();
      });
    });
  }
  // 宿の「声だけ」で、その人の声を作る（ケンジは端末の声）。宿に道が無い・セツナの声がまだ無いときは '' で端末の声
  function 声を頼む(x) {
    if (頼んだ[x.鍵]) return 頼んだ[x.鍵];
    var p = 人(x.だれ);
    if (!p.宛先 || 道具.鍵.見本か() || !道具.鍵.使える()) return (頼んだ[x.鍵] = Promise.resolve(''));
    var id = 'kai' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), 始め = Date.now(), 集め = [];
    頼んだ[x.鍵] = new Promise(function (おしまい) {
      道具.口.呼ぶ(道具.道.声だけ, { id: id, 欄: 'みんな', 種類: '声だけ', 本文: x.文.slice(0, 600), 宛先: p.宛先, 送り方: 'チャット' }, { ms: 20000 }).then(function () {
        var 次 = 0;
        (function 一回() {
          道具.口.呼ぶ(道具.道.声を受け取る, { id: id, from: 次, 待つ: 6 }, { ms: 20000 }).then(function (v) {
            v = v || {};
            (v.文 || []).slice().sort(function (a, b) { return a.n - b.n; }).forEach(function (y) { if (y && y.n > 次) { 次 = y.n; if (y.mp3) 集め.push(y.mp3); } });
            if (v.失敗) return おしまい(集め.length ? 集め : '');
            if (v.済み && 次 >= (v.合計 || 0) && (集め.length || v.合計 > 0)) return おしまい(集め);
            if (Date.now() - 始め > 45000) return おしまい(集め.length ? 集め : '');
            setTimeout(一回, v.待った ? 0 : 900);
          }, function () { if (Date.now() - 始め > 45000) return おしまい(''); setTimeout(一回, 1500); });
        })();
      }, function () { おしまい(''); });
    });
    return 頼んだ[x.鍵];
  }
  function 声を得る(x) {
    return 声を頼む(x).then(function (r) {
      if (Array.isArray(r) && r.length) { r.slice(1).forEach(function (b) { 道具.声.足す(b); }); return r[0]; } // 文が分かれて来たら続けて鳴らす
      return '';
    });
  }
  // 読んでいる人の顔と、その行が光る
  // 動く顔: 開いている間だけ再生（話し中 = 話す、ほか = 立つ）。閉じたら止める
  function 顔を動かす() {
    Object.keys(動く).forEach(function (k) {
      var m = 動く[k], 話し中 = 顔[k].hasAttribute('data-話し中'), 先 = 話し中 ? m.動き.話す : m.動き.立つ;
      if (!開いて) { try { m.v.pause(); } catch (e) { } return; }
      if (m.今 !== 先) { m.今 = 先; m.v.src = 先; }
      try { var r = m.v.play(); if (r && r.catch) r.catch(function () { }); } catch (e) { }
    });
  }
  function 光る(鍵) {
    光る中(鍵); 顔を動かす();
  }
  function 光る中(鍵) {
    Object.keys(顔).forEach(function (k) { 顔[k].removeAttribute('data-話し中'); });
    Object.keys(泡).forEach(function (k) { 泡[k].removeAttribute('data-読み中'); });
    if (!鍵 || !今読む) return;
    if (顔[今読む.だれ]) 顔[今読む.だれ].setAttribute('data-話し中', '');
    var 行 = 泡[鍵]; if (行) { 行.setAttribute('data-読み中', ''); if (開いて) 行.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  }

  // ---- 新しい行が来たら（チャットが 写し を差しこむ）並べ直す。声で なら続きを読む
  var 描き針 = 0;
  道具.掲示板.聞く(道具.合図.話が増えた, function () {
    clearTimeout(描き針);
    描き針 = setTimeout(function () {
      var 前の数 = 今の行々.length; 描く(); if (今の行々.length > 前の数 && 開いて) 下へ();
      if (声で && !今読む) 次を読む();
    }, 300);
  });
  道具.掲示板.聞く(道具.合図.会議を開く, function () { 道具.画面.ページを見せる('円卓の間'); });
});
