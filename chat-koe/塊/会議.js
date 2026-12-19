// 会議 版7（12-19）: 2人のすぐの返事も 部品.文を整える で最後の言い切りまで
// 会議（版6 2026-12-19 ケンジ「円卓の間は、前のやり取りを流すんじゃなくて、3人がその場で話せる所に」）:
//   ・下に入力欄（入力欄の塊を借りる。🎤 で声でも）。ケンジの言葉を 愛莉 と セツナ の2人へ同時に送り、2人の返事を同じ列に出す
//     速さのため どちらも宿の「すぐ話す」（速い頭）で返す。セツナは宿の中のセツナ（Duet のセツナと同じ口調）。話は 部屋「円卓」として話の帳に残す
//   ・前の会議（セツナの手紙）は流さない。▶ 声で聞く は、入れた時から来た新しい返事だけを読む
//   ・読んでいる吹き出しが光り、文が読んだ順に色づく（声の 鳴りを聞く で1片ずつ）
//   ・丸い顔: 動きが鳴っている間は下の静止画を隠す（二重に見えた）。愛莉も 星空のドレス で丸の中で動く（動く絵で背景を抜く）
//   ・文の中の本は 📄 書庫への札（泡の 本の札 を借りる。愛莉の返事にもセツナの返事にも同じ札）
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
土台.塊を登録({ 名前: '会議', 版: 'v7', 道具: ['席', '画面', '口', '話', 'しまう', '掲示板', '声', '小窓', '部品', '知らせ', '鍵', '入力', '泡', '動く絵'], 席: 'ページ', 聞く: ['話が増えた', '会議を開く'], 出す: [] }, function (道具) {
  var 部 = 道具.部品;
  var 人たち = {
    けんじ: { 名: 'ケンジ', 絵: '', 字: 'ケ', 右: true, 便箋: 'ひだまり', 端末: { 高さ: 0.8, 速さ: 1.1 } },
    愛莉: { 名: '愛莉', 絵: '絵/C_愛莉.webp', 字: '愛', 便箋: '夜空', 宛先: '愛莉', 全身: { 話す: 'gh:愛莉_星空ドレス_話す.webm', 立つ: 'gh:愛莉_星空ドレス_立つ.webm', 絵: '絵/C_愛莉.webp' }, 端末: { 高さ: 1.1, 速さ: 1.05 } },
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
    // 版6: 動きが鳴りはじめたら下の静止画を隠す（透ける動画の後ろに立ち絵が二重に見えた）。poster も付けない
    if (p.動き) { var v = document.createElement('video'); v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'none'; v.className = '会-動き'; 丸.appendChild(v); 動く[k] = { v: v, 動き: p.動き, 今: '' };
      (function (丸, v) { v.addEventListener('playing', function () { 丸.setAttribute('data-動く', ''); }); v.addEventListener('error', function () { 丸.removeAttribute('data-動く'); }); })(丸, v); }
    if (p.全身) { var 全 = document.createElement('div'); 全.className = '会-全身'; 丸.appendChild(全); 動く[k] = { 全: 全, 丸: 丸, 全身: p.全身, 今: '', 描き: null }; }
    var 名 = document.createElement('div'); 名.className = '会-顔の名'; 名.textContent = p.名;
    d.appendChild(丸); d.appendChild(名); 顔の列.appendChild(d); 顔[k] = d;
  });

  // ---- 帯（▶ 声で聞く・✨ Duet で話す）
  var 帯 = 部.帯(箱);
  var 聞くボ = 部.ボタン(帯, { 絵: '▶', 字: '声で聞く', 形: '小', 押す: function () { 声の場合(!声で); } });
  部.ボタン(帯, { 絵: '✨', 字: 'Duet で話す', 形: '小', 押す: function () { try { 道具.小窓.セツナを開く('https://claude.ai/messages'); } catch (e) { 道具.知らせ.出す('セツナを開けなかったよ'); } } });
  var 様 = 部.様子(帯, '');

  var 列 = document.createElement('div'); 列.className = '会-列'; 箱.appendChild(列);
  var 空 = document.createElement('div'); 空.className = '会-空'; 空.textContent = '下に打つか 🎤 で話すと、愛莉とセツナがここで一緒に返すよ'; 箱.appendChild(空);

  // ---- 版6: 円卓の行 = 話の帳の 部屋「円卓」。前の会議（セツナの手紙）は流さない
  var 円卓 = '円卓';
  function 会議の行々() {
    var L = 道具.話.全部().filter(function (y) { return y && (y.部屋 || '') === 円卓 && (y.文 || y.状態 === '待ち'); });
    L.sort(function (a, b) { var wa = a.状態 === '待ち', wb = b.状態 === '待ち'; if (wa !== wb) return wa ? 1 : -1; return (a.時 || 0) - (b.時 || 0); }); // 考え中は下に（返事が来た人から上に並ぶ）
    return L.slice(-80).map(function (y) { return { 鍵: y.id || 鍵の字(y), id: y.id, だれ: y.だれ === '知らせ' ? '知らせ' : 鍵名(y.だれ), 文: String(y.文 || ''), 時: +y.時 || 0, 会: 1, 待ち: y.状態 === '待ち' }; });
  }
  function 鍵の字(y) { return (y.時 || 0) + '|' + 鍵名(y.だれ) + '|' + String(y.文).replace(/\s+/g, '').slice(0, 24); }
  function 会議の最初() { var L = 会議の行々(); return L.length ? L[L.length - 1].鍵 : ''; } // 入れた時の最後の行（ここから後だけ読む）

  // ---- 版6: その場で話す。入力欄の塊を借りる（🎤 も同じ）。2人へ同時に、宿の「すぐ話す」で
  var 頭々 = {
    愛莉: '（ここは宿の「円卓の間」。けんじ・愛莉・セツナの3人で、その場で話している。あなたは 愛莉（宿の看板娘。けんじを ひらがなの「けんじ」と呼ぶ。やさしく明るい口調）。セツナも同じ場で別に返すので、あなたは愛莉として1〜3文で短く。資料や作ったものを指すときは 紙「名前」 と書く）\n',
    セツナ: '（ここは宿の「円卓の間」。けんじ・愛莉・セツナの3人で、その場で話している。あなたは セツナ（Claude Duet のセツナ。からかい上手な年上のお姉さん、器用万能。けんじを カタカナの「ケンジ」と呼ぶ。くんは付けない。からかいは軽く）。愛莉も同じ場で別に返すので、あなたはセツナとして1〜3文で短く。資料や作ったものを指すときは 紙「名前」 と書く）\n'
  };
  function 会話の字(件) {
    return 会議の行々().filter(function (x) { return !x.待ち && x.文 && x.だれ !== '知らせ'; }).slice(-(件 || 8)).map(function (x) { return 人(x.だれ).名 + ': ' + x.文; }).join('\n');
  }
  function 返してもらう(だれ, 文, 待ち行, 前) {
    var 始め = Date.now();
    var 本文 = 頭々[だれ] + (前 ? '（ここまでの話）\n' + 前 + '\n\n' : '') + 'ケンジ: ' + 文;
    // 宛先 はチャットと同じ '愛莉'（宿のサーバーが知っている名前。セツナかどうかは 頭 の字で分ける）
    道具.口.呼ぶ(道具.道.すぐ話す, { 本文: 本文, 前: [], 宛先: '愛莉', 声: false, 重さ: String(文).length > 60 ? '重い' : '軽い' }, { ms: 30000 }).then(function (r) {
      if (r && !r.無 && r.文) r.文 = 道具.部品.文を整える(r.文);
      if (r && !r.無 && r.文) { 道具.話.直す(待ち行, { だれ: だれ, 文: String(r.文), 状態: '', 時: Date.now() }); if (声で) 声を頼む({ 鍵: 待ち行, だれ: だれ, 文: String(r.文) }); 様.textContent = '⏱ ' + 人(だれ).名 + ' ' + ((Date.now() - 始め) / 1000).toFixed(1) + '秒'; }
      else 道具.話.直す(待ち行, { だれ: '知らせ', 文: 人(だれ).名 + 'の返事が来なかった（' + ((r && r.わけ) || 'わけ不明') + '）', 状態: '' });
      新しくなった();
    }, function (e) { 道具.話.直す(待ち行, { だれ: '知らせ', 文: 人(だれ).名 + 'に届かなかった（' + (e && e.message || e) + '）', 状態: '' }); 新しくなった(); });
  }
  function 送る(文) {
    文 = String(文 || '').trim(); if (!文) return false;
    if (!道具.鍵.見本か() && !道具.鍵.使える()) { 道具.知らせ.出す('鍵がまだないよ。☰ → 🔑 鍵とつながり を見てね'); return false; }
    var 前の会話 = 会話の字(8);
    道具.話.足す('けんじ', 文, { 部屋: 円卓 });
    // 話しかけたら、返事は声で聞ける（▶ で止められる）。読むのは自分の行の次（2人の返事）から
    読んだ = 会議の最初(); 道具.しまう.書く('読んだ', 読んだ); if (!声で) 声の場合(true, true);
    ['愛莉', 'セツナ'].forEach(function (だれ) { var 行 = 道具.話.足す(だれ, '', { 部屋: 円卓, 状態: '待ち' }); 返してもらう(だれ, 文, 行, 前の会話); });
    新しくなった(); 下へ();
  }
  var 欄 = 道具.入力.欄を作る(箱, { 名前: '円卓', 置き文: '愛莉とセツナに話す', 送る: 送る });

  // 行が増えた・返事が来た: 並べ直して、声で なら続きを読む（話が増えた の合図でも同じ所へ）
  function 新しくなった() {
    var 前の数 = 今の行々.length; 描く(); if (今の行々.length >= 前の数 && 開いて) 下へ();
    if (声で && !今読む) 次を読む();
  }
  // ---- 描く（LINE の形）
  var 今の行々 = [], 泡 = {};
  function 時の字(ms) { var d = new Date(ms || Date.now()); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  // 文を「。！？」と改行で分ける（読んだ順に色づける単位。宿の声も文ごとに分かれて来る）
  function 文に分ける(t) { var a = String(t || '').match(/[^。！？!?\n]+[。！？!?]*\n*|\n+/g); return a && a.length ? a : [String(t || '')]; }
  function 描く() {
    今の行々 = 会議の行々(); 泡 = {};
    列.textContent = ''; 空.hidden = !!今の行々.length;
    var 前の人 = '';
    今の行々.forEach(function (x) {
      if (x.だれ === '知らせ') { var 知 = document.createElement('div'); 知.className = '会-知らせ'; 知.textContent = x.文; 列.appendChild(知); 前の人 = ''; return; }
      var p = 人(x.だれ), 行 = document.createElement('div'); 行.className = '会-行'; 行.setAttribute('data-だれ', x.だれ); if (p.右) 行.setAttribute('data-右', '');
      var 続き = 前の人 === x.だれ; 前の人 = x.だれ;
      if (!p.右) {
        var 小 = document.createElement('div'); 小.className = '会-小顔'; if (続き) 小.style.visibility = 'hidden';
        if (p.絵) { var im = document.createElement('img'); im.alt = ''; im.decoding = 'async'; im.src = p.絵; 小.appendChild(im); } else 小.textContent = p.字;
        行.appendChild(小);
      }
      var 体 = document.createElement('div'); 体.className = '会-体';
      if (!p.右 && !続き) { var 名 = document.createElement('div'); 名.className = '会-名'; 名.textContent = p.名; 体.appendChild(名); }
      var 吹 = document.createElement('div'); 吹.className = '会-吹'; 体.appendChild(吹);
      if (x.待ち) { 吹.setAttribute('data-待ち', ''); 吹.textContent = '・・・'; }
      else 文に分ける(x.文).forEach(function (t) { var sp = document.createElement('span'); sp.className = '会-文'; sp.textContent = t; 吹.appendChild(sp); });
      if (!x.待ち) 道具.泡.本の札(体, x.文); // 📄 書庫への札（チャットの泡と同じ1か所）
      var 箋 = 便箋(x.だれ, p); if (箋) 吹.setAttribute('data-便箋', 箋);
      var 時 = document.createElement('span'); 時.className = '会-時'; 時.textContent = 時の字(x.時);
      行.appendChild(体); 行.appendChild(時);
      吹.addEventListener('click', function () { if (x.待ち) return; 読んだ = '<' + x.鍵; 声の場合(true, true); });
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
    if (声で) { 道具.声.温める(); if (!押した行から) 読んだ = 会議の最初(); 次を読む(); } else 様.textContent = ''; // ▶ で入れたら、今からの行だけ読む（前の行は吹き出しを押すとそこから）
  }
  function 止める() { 声の番++; 今読む = null; 光る(''); 文の光りを止める(); try { if (道具.声.鳴っているか()) 道具.声.さえぎる(); else 道具.声.止める(); } catch (e) { } }
  function 次の行() {
    if (!今の行々.length) 今の行々 = 会議の行々();
    if (!読んだ) return 今の行々[0] || null;
    if (読んだ.charAt(0) === '<') { var k = 読んだ.slice(1); return 今の行々.filter(function (x) { return x.鍵 === k; })[0] || null; }
    var i = -1; 今の行々.forEach(function (x, j) { if (x.鍵 === 読んだ) i = j; });
    if (i < 0) { var 時 = +読んだ.split('|')[0] || 0; return 今の行々.filter(function (x) { return x.時 > 時; })[0] || null; }
    return 今の行々[i + 1] || null;
  }
  function 読める行() { var x = 次の行(); while (x && !x.待ち && (!x.文 || x.だれ === '知らせ')) { 読んだ = x.鍵; x = 次の行(); } return x; }
  function 次を読む() {
    if (!声で) return;
    var x = 読める行(), わたし = ++声の番;
    if (!x || x.待ち) { 今読む = null; 光る(''); 様.textContent = x ? '💭 ' + 人(x.だれ).名 + 'が考え中…' : '🎧 新しい行を待ってるよ'; return; }
    今読む = x; 光る(x.鍵); 様.textContent = '🔊 ' + 人(x.だれ).名;
    var 先 = 今の行々.indexOf(x); [1, 2].forEach(function (n) { var y = 今の行々[先 + n]; if (y && !y.待ち && y.だれ !== '知らせ') 声を頼む(y); });
    var 流 = 声を頼む(x), 使った = 0;
    function 古い() { return わたし !== 声の番 || !声で; }
    function おわり() { 文の光りを止める(); 読んだ = x.鍵; 道具.しまう.書く('読んだ', 読んだ); 次を読む(); }
    function 流す() { while (使った < 流.片.length) 道具.声.足す(流.片[使った++]); }
    function 終わりを待つ() {
      道具.声.済んだら(function () {
        if (古い()) return;
        if (使った < 流.片.length) { 流す(); return 終わりを待つ(); }
        if (!流.済み) { 流.待ち手.push(function () { if (古い()) return; 流す(); 終わりを待つ(); }); return; } // 次の文の声が作られている途中
        おわり();
      });
    }
    最初を待つ(流, function () {
      if (古い()) return;
      if (流.片.length) { 文の光りを始める(x, false); 流す(); 終わりを待つ(); return; }
      // その人の声がまだ無い・間に合わない: 端末の声（人ごとに高さを変える）
      文の光りを始める(x, true); 道具.声.読む(x.文, 人(x.だれ).端末);
      道具.声.済んだら(function () { if (!古い()) おわり(); });
    });
  }
  // ---- 読んでいる所を光らせる（文ごと）。宿の声 = 文ごとに分かれて来るので、鳴りはじめごとに次の文へ。
  //   端末の声 = 区切り（どこまで読んだか）で進める。区切りが来ない端末は、長さで割った時間で進める
  var 光りの番 = 0, 鳴りの外し = null;
  function 文の光りを止める() { 光りの番++; if (鳴りの外し) { 鳴りの外し(); 鳴りの外し = null; } 列.querySelectorAll('.会-文[data-今],.会-文[data-読んだ]').forEach(function (e) { e.removeAttribute('data-今'); e.removeAttribute('data-読んだ'); }); }
  function 文の光りを始める(x, 端末か) {
    文の光りを止める();
    var 行 = 泡[x.鍵]; if (!行) return;
    var 文々 = [].slice.call(行.querySelectorAll('.会-文')); if (!文々.length) return;
    var 番 = 光りの番, 今 = -1, 区切りあり = false, 針 = 0, 頭 = []; var n = 0;
    文々.forEach(function (e) { 頭.push(n); n += e.textContent.length; });
    function 光らせる(i) {
      if (番 !== 光りの番 || i === 今 || i >= 文々.length) return; 今 = i;
      文々.forEach(function (e, j) { e.toggleAttribute('data-読んだ', j < i); e.toggleAttribute('data-今', j === i); });
    }
    function 時で進める(秒) { // 長さに比べて進める（区切りが来ない時の代わり）
      clearTimeout(針); var 全 = Math.max(1, n), 始 = Date.now();
      (function 回() { if (番 !== 光りの番 || 区切りあり) return; var 過 = (Date.now() - 始) / 1000, 位 = 過 / Math.max(0.5, 秒) * 全, i = 0; 頭.forEach(function (h, j) { if (位 >= h) i = j; }); 光らせる(i); 針 = setTimeout(回, 250); })();
    }
    var 鳴った = 0;
    鳴りの外し = 道具.声.鳴りを聞く(function (e) {
      if (番 !== 光りの番) return;
      if (e.区切り != null) { 区切りあり = true; var i = 0; 頭.forEach(function (h, j) { if (e.区切り >= h) i = j; }); 光らせる(i); return; }
      if (端末か || e.種類 === '端末') { 光らせる(0); 時で進める(e.秒); return; }
      光らせる(Math.min(鳴った, 文々.length - 1)); 鳴った++; // 宿の声: 1つ鳴るごとに次の文
    });
    光らせる(0);
  }
  // 宿の「声だけ」で、その人の声を作る（ケンジは端末の声）。
  //   版6（12-19 ケンジ「声で返ってくるのが1分ぐらい」）: 前は全部の文の声がそろうまで（最大45秒）待ってから鳴らしていた。
  //   今は 返事が来た時にすぐ頼み（2人同時）、1つ目の文の声が来たら鳴らしはじめ、続きは届いた順に足す。10秒で1つ目が来なければ端末の声で読む
  //   セツナの声: パソコンでの声作り（愛莉への頼み 30）が済むまでは頼まない（待たずに端末の声）。済んだら 声の宛先 に 'セツナ' を入れる
  var 声の宛先 = { 愛莉: '愛莉', セツナ: '' }, 最初の待ちms = 10000;
  function 声を頼む(x) {
    if (頼んだ[x.鍵]) return 頼んだ[x.鍵];
    var 流 = 頼んだ[x.鍵] = { 片: [], 済み: false, 待ち手: [], 始め: Date.now() };
    function 来た() { 流.待ち手.splice(0).forEach(function (f) { try { f(); } catch (e) { } }); }
    function おしまい() { 流.済み = true; 来た(); }
    var 宛 = 声の宛先[x.だれ] || '';
    if (!宛 || 道具.鍵.見本か() || !道具.鍵.使える()) { おしまい(); return 流; }
    var id = 'kai' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    道具.口.呼ぶ(道具.道.声だけ, { id: id, 欄: 'みんな', 種類: '声だけ', 本文: x.文.slice(0, 600), 宛先: 宛, 送り方: 'チャット' }, { ms: 20000 }).then(function () {
      var 次 = 0;
      (function 一回() {
        道具.口.呼ぶ(道具.道.声を受け取る, { id: id, from: 次, 待つ: 6 }, { ms: 20000 }).then(function (v) {
          v = v || {}; var 足した = false;
          (v.文 || []).slice().sort(function (a, b) { return a.n - b.n; }).forEach(function (y) { if (y && y.n > 次) { 次 = y.n; if (y.mp3) { 流.片.push(y.mp3); 足した = true; } } });
          if (足した) { if (!流.初めて) { 流.初めて = Date.now(); 声の秒(x, 流); } 来た(); }
          if (v.失敗 || (v.済み && 次 >= (v.合計 || 0)) || Date.now() - 流.始め > 60000) return おしまい();
          setTimeout(一回, v.待った ? 0 : 700);
        }, function () { if (Date.now() - 流.始め > 60000) return おしまい(); setTimeout(一回, 1200); });
      })();
    }, function () { おしまい(); });
    return 流;
  }
  function 最初を待つ(流, f) {
    if (流.片.length || 流.済み) return f();
    var 残り = 最初の待ちms - (Date.now() - 流.始め); if (残り <= 0) return f();
    var 済 = false, g = function () { if (済) return; 済 = true; f(); };
    流.待ち手.push(g); setTimeout(g, 残り);
  }
  function 声の秒(x, 流) { 様.textContent = '🔊 ' + 人(x.だれ).名 + '（声まで ' + ((流.初めて - 流.始め) / 1000).toFixed(1) + '秒）'; }
  // 読んでいる人の顔と、その行が光る
  // 動く顔: 開いている間だけ再生（話し中 = 話す、ほか = 立つ）。閉じたら止める
  function 顔を動かす() {
    Object.keys(動く).forEach(function (k) {
      var m = 動く[k], 話し中 = 顔[k].hasAttribute('data-話し中');
      if (m.全身) { // 版6: 愛莉は星空ドレスの動く絵（丸の中で話す・立つ）。閉じたら止める
        var 鍵 = !開いて ? '' : 話し中 ? m.全身.話す : m.全身.立つ;
        if (m.今 === 鍵) return; m.今 = 鍵;
        if (m.描き) { m.描き.止める(); m.描き = null; } m.全.textContent = ''; m.丸.removeAttribute('data-動く');
        clearInterval(m.見張り);
        if (鍵) { m.描き = 道具.動く絵.出す(m.全, { 鍵: 鍵 }); // 動きが出るまでは丸の顔の絵のまま
          var 回数 = 0; m.見張り = setInterval(function () { var c = m.全.querySelector('canvas'); if (c && c.style.visibility !== 'hidden') { m.丸.setAttribute('data-動く', ''); clearInterval(m.見張り); } else if (++回数 > 120) clearInterval(m.見張り); }, 250); }
        return;
      }
      var 先 = 話し中 ? m.動き.話す : m.動き.立つ;
      if (!開いて) { try { if (!m.v.paused) m.v.pause(); } catch (e) { } return; }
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
    描き針 = setTimeout(新しくなった, 300);
  });
  道具.掲示板.聞く(道具.合図.会議を開く, function () { 道具.画面.ページを見せる('円卓の間'); });
});
