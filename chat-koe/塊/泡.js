// 泡（版7: 読み上げの追い。読んでいる文を吹き出しの中で光らせる（読み上げを追う）。12-19 頼み12-4 / 頼み12-3 愛莉の泡の字を16pxに・待ち中の字を濃く（飾り.css）
// 泡（版6: 書庫への札を 本の札(親, 文) として貸す（円卓の間の吹き出しも同じ札）。12-19 ケンジ「愛理からだけじゃなく刹那からも貼ってもらって、二人の作ったものどっちも飛べる」）
// 泡（版5: 12-19 ケンジ「愛莉からファイルをもらうとき、書庫を開き直すのがめんどう。チャットから書庫の中に飛びたい」: 文の中の本（[[名]]・資料室/…/名.md・紙「名」・[名](ドライブの道)）を 📄 札にして泡の下に並べる。押すと 書庫で開く を出す（開くのは 知識の書庫 の1か所）
// 泡（版4: 12-18 泡に data-名（話し手の名）。セツナの行を色で分ける）
// 泡（版3: 12-18 ケンジ「貼った画像をタップしたらアップで」）: 泡の絵を押すと 部品.大きく見る で全画面。o.大 [大きい絵の URL] があればそれを、なければ小さい絵を出す。同じ泡の絵は左右に払って前後
// 泡（版2: o.荷 [{名前,型}] と o.絵 [小さい絵の URL] で、付けた写真・ファイルを泡の上に並べる。絵はこの端末の今だけ。ないときは 🖼 名前 の札）
// 泡（版1）: 話の吹き出しは、この塊1つが作る（横）。チャットも声で話すも、ここから借りる
土台.塊を登録({ 名前: '泡', 版: 'v7', 道具: ['泡', '声', '部品', '掲示板'], 席: 'なし', 聞く: [], 出す: ['書庫で開く'] }, function (道具) {
  var 自分 = 'けんじ';
  function 時の字(ms) { var d = new Date(ms || Date.now()); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  // 版5: 文の中の本を拾う。段（棚の並び）が分かれば添える。分からなければ名前だけ（書庫が探す）
  function 本を拾う(文) {
    var 出 = [], 見た = {};
    function 足(名, 段) {
      名 = String(名 || '').trim().replace(/^["'「『]|["'」』]$/g, ''); if (!名 || 名.length > 80) return;
      if (/\.(png|jpe?g|webp|gif|svg|mp4|webm|mp3)$/i.test(名)) return;
      if (!/\.md$/i.test(名)) 名 += '.md';
      var k = (段 || []).join('/') + '/' + 名; if (見た[k]) return; 見た[k] = 1; 出.push(段 && 段.length ? { 名: 名, 段: 段 } : { 名: 名 });
    }
    function 道から(道) { var a = String(道).split(/\s*(?:\/|›|>)\s*/).filter(Boolean); if (a[0] === '資料室') a.shift(); if (!a.length) return; var 名 = a.pop(); 足(名, a); }
    String(文 || '').replace(/\[\[([^\]|#]+)[^\]]*\]\]/g, function (_, x) { x = x.trim(); if (/[\/›]/.test(x)) 道から(x); else 足(x); return ''; })
      .replace(/\[([^\]]+)\]\((https?:\/\/(?:drive|docs)\.google\.com[^)\s]*)\)/g, function (_, 名) { 足(名); return ''; })
      .replace(/資料室\s*(?:\/|›)\s*[^\s「」()（）、。]+?\.md/g, function (x) { 道から(x); return ''; })
      .replace(/(?:紙|ファイル|資料|本|メモ)\s*「([^」\n]{2,60})」/g, function (_, 名) { 足(名); return ''; });
    return 出.slice(0, 6);
  }
  // 版6: 書庫への札（📄）を作るのはここ1か所。チャットの泡も、円卓の間の吹き出しも、これを借りる（中身は載せず、押すと書庫のその本へ）
  function 本の札(親, 文) {
    var 本たち = 本を拾う(文); if (!本たち.length) return null;
    var 札列 = document.createElement('div'); 札列.className = 'awa-本たち';
    本たち.forEach(function (x) {
      var c = document.createElement('button'); c.type = 'button'; c.className = 'awa-本';
      c.textContent = '📄 ' + x.名.replace(/\.md$/i, ''); c.setAttribute('aria-label', '書庫で開く: ' + c.textContent.slice(3));
      c.onclick = function (ev) { ev.stopPropagation(); 道具.掲示板.出す('書庫で開く', x); };
      札列.appendChild(c);
    });
    親.appendChild(札列); return 札列;
  }
  // 版7: 読み上げの追い（12-19 頼み12-4「声がどこを読んでいるか、吹き出しの中で目で追いたい」）。
  //   読みはじめたら、その泡の文を「。！？」と改行で .awa-区 に分け、今読んでいる1文に data-今、読み終えた文に data-読んだ を付ける（色は 骨組み.css）。
  //   進みの元は 声の口の 鳴りを聞く（円卓の間 = 会議.js と同じ）: 宿の声 = 1片が鳴りはじめるごとに次の文 / 端末の声 = 区切り（字の位置）。
  //   区切りが来ない端末は、長さで割った時間で進める（見積もり）。読み終えたら元の1つの文に戻す（泡の textContent は変わらない）
  function 文に分ける(t) { var a = String(t || '').match(/[^。！？!?\n]+[。！？!?]*\n*|\n+/g); return a && a.length ? a : [String(t || '')]; }
  var 追い = null, 聞き外し = null, 終い針 = 0;
  function 追いを畳む(本) { if (!本) return; 本.removeAttribute('data-読み中'); if (本.querySelector('.awa-区')) 本.textContent = 本.textContent; }
  function 追いをやめる() {
    clearTimeout(終い針);
    if (追い) { clearTimeout(追い.針); 追いを畳む(追い.本); }
    追い = null; if (聞き外し) { 聞き外し(); 聞き外し = null; }
  }
  function 本を探す(文) {
    var t = String(文 || '').trim(); if (!t) return null;
    var l = document.querySelectorAll('.awa[data-だれ="相手"] .awa-文');
    for (var i = l.length - 1; i >= 0; i--) if (l[i].textContent.trim() === t) return l[i];
    return null;
  }
  function 光らせる(状, i) {
    if (追い !== 状 || i === 状.今 || i >= 状.文々.length) return; 状.今 = i;
    状.本.setAttribute('data-読み中', '');
    状.文々.forEach(function (e, j) { e.toggleAttribute('data-読んだ', j < i); e.toggleAttribute('data-今', j === i); });
  }
  function 消灯(状) { 状.今 = -1; if (!状.本) return; 状.本.removeAttribute('data-読み中'); 状.文々.forEach(function (e) { e.removeAttribute('data-今'); e.removeAttribute('data-読んだ'); }); }
  function 時で進める(状, 秒) { // 区切りが来ない端末の代わり: 長さに比べて進める（見積もり）
    clearTimeout(状.針); var 全 = Math.max(1, 状.字数), 始 = Date.now();
    (function 回() { if (追い !== 状 || 状.区切りあり) return; var 位 = (Date.now() - 始) / 1000 / Math.max(0.5, 秒) * 全, i = 0; 状.頭.forEach(function (h, j) { if (位 >= h) i = j; }); 光らせる(状, i); 状.針 = setTimeout(回, 250); })();
  }
  function 鳴りが来た(状, e) {
    if (追い !== 状) return;
    状.鳴った++; clearTimeout(終い針);
    if (!状.本 || !状.本.isConnected) {
      var t = typeof 状.対象 === 'function' ? 状.対象() : 状.対象, 本 = t && t.nodeType ? t : 本を探す(t);
      if (!本) return; // 泡がまだ描かれていない: 次の1片で、また探す
      状.本 = 本; var 元 = 本.textContent; 本.textContent = ''; 状.文々 = []; 状.頭 = []; 状.字数 = 0;
      文に分ける(元).forEach(function (x) { var s = document.createElement('span'); s.className = 'awa-区'; s.textContent = x; 本.appendChild(s); 状.文々.push(s); 状.頭.push(状.字数); 状.字数 += x.length; });
    }
    if (!状.文々.length || !状.本.contains(状.文々[0])) return; // 文を変えられた
    if (!状.済み待ち) { 状.済み待ち = true; 道具.声.済んだら(function () { 状.済み待ち = false; if (追い !== 状) return; clearTimeout(状.針); 消灯(状); 終い針 = setTimeout(function () { if (追い === 状) 追いをやめる(); }, 5000); }); }
    if (e.区切り != null) { 状.区切りあり = true; var i = 0; 状.頭.forEach(function (h, j) { if (e.区切り >= h) i = j; }); 光らせる(状, i); return; }
    if (e.種類 === '端末') { 光らせる(状, 0); 時で進める(状, e.秒); return; }
    光らせる(状, Math.min(状.鳴った - 1, 状.文々.length - 1)); // 宿の声: 1片が鳴るごとに次の文
  }
  // 対象 = 泡の本文の要素 / 文（その文の泡を、あとから探す）/ 文を返す関数（返事の文がまだ来ていないとき）。読みはじめる前に呼ぶ
  function 読み上げを追う(対象) {
    追いをやめる();
    var 状 = 追い = { 対象: 対象, 本: null, 文々: [], 頭: [], 字数: 0, 今: -1, 鳴った: 0, 区切りあり: false, 針: 0, 済み待ち: false };
    聞き外し = 道具.声.鳴りを聞く(function (e) { 鳴りが来た(状, e); });
    終い針 = setTimeout(function () { if (追い === 状 && !状.鳴った) 追いをやめる(); }, 60000); // 鳴らなかったら外す
    return 追いをやめる;
  }
  function 足す(列, だれ, 文, o) {
    o = o || {};
    var 泡 = document.createElement('div');
    泡.className = 'awa';
    泡.setAttribute('data-だれ', だれ === 自分 ? '自分' : だれ === '知らせ' ? '知らせ' : '相手');
    泡.setAttribute('data-名', String(だれ || '')); // 版4: 話し手ごとの色（セツナ・愛莉…）は CSS で
    if (o.id) 泡.setAttribute('data-id', o.id);
    if (だれ !== 自分 && だれ !== '知らせ') { var 名 = document.createElement('div'); 名.className = 'awa-名'; 名.textContent = だれ; 泡.appendChild(名); }
    if (Array.isArray(o.荷) && o.荷.length) {
      var 荷 = document.createElement('div'); 荷.className = 'awa-荷'; var 見る絵 = [];
      荷.addEventListener('click', function (ev) { var t = ev.target; if (!t || t.className !== 'awa-荷の絵') return; ev.stopPropagation(); 道具.部品.大きく見る({ 数: 見る絵.length, 始め: +t.getAttribute('data-番') || 0, 取る: function (k) { return 見る絵[k]; } }); });
      o.荷.forEach(function (x, i) {
        var u = o.絵 && o.絵[i];
        if (u) { var im = document.createElement('img'); im.className = 'awa-荷の絵'; im.alt = String(x.名前 || ''); im.src = u; im.setAttribute('data-番', 見る絵.length); 見る絵.push((o.大 && o.大[i]) || u); 荷.appendChild(im); }
        else { var c = document.createElement('span'); c.className = 'awa-荷の札'; c.textContent = (/^image\//.test(x.型 || '') ? '🖼 ' : '📎 ') + String(x.名前 || ''); 荷.appendChild(c); }
      });
      泡.appendChild(荷);
    }
    var 本 = document.createElement('div'); 本.className = 'awa-文'; 本.textContent = 文; 泡.appendChild(本); if (!文 && o.荷 && o.荷.length) 本.hidden = true;
    if (だれ !== '知らせ') 本の札(泡, 文);
    var 下 = document.createElement('div'); 下.className = 'awa-下';
    if (だれ !== 自分 && だれ !== '知らせ') {
      var b = document.createElement('button'); b.className = 'awa-声'; b.textContent = '🔊 もう一度';
      b.onclick = function () { var 文 = 本.textContent; 道具.声.止める(); 読み上げを追う(本); 道具.声.読む(文); };
      下.appendChild(b);
    }
    var 時 = document.createElement('span'); 時.className = 'awa-時'; 時.textContent = 時の字(o.時); 下.appendChild(時);
    泡.appendChild(下);
    if (o.待ち) 泡.setAttribute('data-待ち', '1');
    列.appendChild(泡);
    return {
      el: 泡,
      文を変える: function (t) { 本.textContent = t; },
      待ち: function (b) { if (b) 泡.setAttribute('data-待ち', '1'); else 泡.removeAttribute('data-待ち'); }
    };
  }
  道具.泡.預ける(Object.freeze({ 足す: 足す, 本の札: 本の札, 読み上げを追う: 読み上げを追う, 追いをやめる: 追いをやめる }));
});
