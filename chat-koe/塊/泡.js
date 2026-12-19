// 泡（版9: 12-19 ケンジ「LINEみたいにアイコンにしたい。ほぼLINEの使い勝手」: 相手の泡は左に丸い顔・上に名前・時刻は泡の外の下すみ。同じ人が続くと顔と名前は1回だけ。
//   顔は静止画。書いている途中の泡と 🔊 で読んでいる泡だけ 短い動き（顔_話す.webm）を流す（重さ: 動くのは1度に その泡だけ・画面の外や隠れたら止める）。顔の置き場はここ1か所
// 泡（版8: 12-19 ケンジ「添付ファイルから書庫に飛べない」: [名]() や [名](C:/…/名.txt)、ふつうの道 …/名.md も 📄 札に。.txt など 拡張子はそのまま。絵も札に）
// 泡（版7: [[名]] は 【名】 で見せる・あとから字が届いた泡でも 📄 札を作り直す（12-19 ケンジ「パソコンだと札が出ない」））
// 泡（版6: 書庫への札を 本の札(親, 文) として貸す（円卓の間の吹き出しも同じ札）。12-19 ケンジ「愛理からだけじゃなく刹那からも貼ってもらって、二人の作ったものどっちも飛べる」）
// 泡（版5: 12-19 ケンジ「愛莉からファイルをもらうとき、書庫を開き直すのがめんどう。チャットから書庫の中に飛びたい」: 文の中の本（[[名]]・資料室/…/名.md・紙「名」・[名](ドライブの道)）を 📄 札にして泡の下に並べる。押すと 書庫で開く を出す（開くのは 知識の書庫 の1か所）
// 泡（版4: 12-18 泡に data-名（話し手の名）。セツナの行を色で分ける）
// 泡（版3: 12-18 ケンジ「貼った画像をタップしたらアップで」）: 泡の絵を押すと 部品.大きく見る で全画面。o.大 [大きい絵の URL] があればそれを、なければ小さい絵を出す。同じ泡の絵は左右に払って前後
// 泡（版2: o.荷 [{名前,型}] と o.絵 [小さい絵の URL] で、付けた写真・ファイルを泡の上に並べる。絵はこの端末の今だけ。ないときは 🖼 名前 の札）
// 泡（版1）: 話の吹き出しは、この塊1つが作る（横）。チャットも声で話すも、ここから借りる
土台.塊を登録({ 名前: '泡', 版: 'v9', 道具: ['泡', '声', '部品', '掲示板'], 席: 'なし', 聞く: [], 出す: ['書庫で開く'] }, function (道具) {
  var 自分 = 'けんじ';
  function 時の字(ms) { var d = new Date(ms || Date.now()); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  // 版5: 文の中の本を拾う。段（棚の並び）が分かれば添える。分からなければ名前だけ（書庫が探す）
  function 本を拾う(文) {
    var 出 = [], 見た = {};
    function 足(名, 段) {
      名 = String(名 || '').trim().replace(/^["'「『]|["'」』]$/g, ''); if (!名 || 名.length > 80) return;
      名 = 名.split(/[\\\/]/).pop(); if (!名) return; // 版8: C:/… や …\… の道は 名前だけ
      if (/\.(mp4|webm|mp3|wav|m4a)$/i.test(名)) return;
      if (!/\.(md|txt|html?|json|csv|pdf|png|jpe?g|webp|gif)$/i.test(名)) 名 += '.md';
      var k = (段 || []).join('/') + '/' + 名; if (見た[k]) return; 見た[k] = 1; 出.push(段 && 段.length ? { 名: 名, 段: 段 } : { 名: 名 });
    }
    function 道から(道) { var a = String(道).split(/\s*(?:\/|›|>)\s*/).filter(Boolean); if (a[0] === '資料室') a.shift(); if (!a.length) return; var 名 = a.pop(); 足(名, a); }
    String(文 || '').replace(/\[\[([^\]|#]+)[^\]]*\]\]/g, function (_, x) { x = x.trim(); if (/[\/›]/.test(x)) 道から(x); else 足(x); return ''; })
      .replace(/\[([^\]]+)\]\((https?:\/\/(?:drive|docs)\.google\.com[^)\s]*)\)/g, function (_, 名) { 足(名); return ''; })
      // 版8（12-19 ケンジ「添付ファイルから書庫に飛べない。書き方が違う」）: [名]() ・[名](C:/…/名.txt) ・[名](./…) も 名前で札に（http の外の道）
      .replace(/\[([^\]\n]{1,80})\]\((?!https?:)([^)\n]*)\)/g, function (_, 名, 道) { var 末 = String(道 || '').split(/[\\\/]/).pop(); 足(/\.[a-z0-9]{2,5}$/i.test(末) ? 末 : 名); return ''; })
      .replace(/(?:[A-Za-z]:)?[\\\/](?:[^\s「」()（）\\\/]+[\\\/])*[^\s「」()（）\\\/]+\.(?:md|txt)(?=[\s、。」）)]|$)/g, function (x) { 足(x); return ''; })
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
  // 版7（12-19 ケンジ「[[ ]] の表記、【】の方が見やすい」）: 文の中の [[名]]（[[段/名|別名]] も）は 【名】 で見せる。札は下に今までどおり
  function 見せ字(文) { return String(文 == null ? '' : 文).replace(/\[([^\]\n]{1,80})\]\((?!https?:)[^)\n]*\)/g, '【$1】').replace(/\[\[([^\]|#]+)(?:[#|][^\]]*)?\]\]/g, function (_, x) { x = x.trim().split(/\s*(?:\/|›)\s*/).pop().replace(/\.md$/i, ''); return '【' + x + '】'; }); }
  // 版9: 顔の表（チャットの丸い顔はここだけで決める）。動 = 話しているときだけ流す短い動き
  var 顔の表 = {
    愛莉: { 絵: '絵/愛莉/顔.webp', 動: '絵/愛莉/顔_話す.webm' },
    セツナ: { 絵: '絵/セツナ/顔.webp', 動: '絵/セツナ/顔_話す.webm' },
    ミスト: { 絵: '絵/ミスト/顔.webp' }, 奈央: { 絵: '絵/奈央/顔.webp' }, ヒナタ: { 絵: '絵/ヒナタ/顔.webp' }
  };
  function 顔を作る(だれ) {
    var f = 顔の表[だれ], 丸 = document.createElement('span'); 丸.className = 'awa-顔'; 丸.setAttribute('aria-hidden', 'true');
    if (f) { var im = document.createElement('img'); im.alt = ''; im.src = f.絵; im.loading = 'lazy'; im.decoding = 'async'; 丸.appendChild(im); }
    else 丸.textContent = String(だれ || '?').slice(0, 1);
    return 丸;
  }
  // 動きは1度に1つの泡だけ（重さを抑える）。止めると静止画に戻る
  var 動いてる = null, 動き止め = 0;
  function 動かす(行, だれ, ms) {
    var f = 顔の表[だれ]; if (!f || !f.動 || document.hidden) return;
    var 丸 = 行.querySelector('.awa-顔'); if (!丸) return;
    if (動いてる && 動いてる !== 丸) 止める(動いてる);
    clearTimeout(動き止め); if (ms) 動き止め = setTimeout(function () { 止める(丸); }, ms);
    if (丸.querySelector('video')) return;
    var v = document.createElement('video'); v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); v.preload = 'auto'; v.src = f.動;
    v.addEventListener('playing', function () { 丸.setAttribute('data-動く', '1'); });
    丸.appendChild(v); 動いてる = 丸;
    try { var p = v.play(); if (p && p.catch) p.catch(function () { 止める(丸); }); } catch (e) { 止める(丸); }
  }
  function 止める(丸) { if (!丸) return; var v = 丸.querySelector('video'); if (v) { try { v.pause(); } catch (e) { } v.removeAttribute('src'); v.remove(); } 丸.removeAttribute('data-動く'); if (動いてる === 丸) 動いてる = null; }
  document.addEventListener('visibilitychange', function () { if (document.hidden && 動いてる) 止める(動いてる); });
  function 足す(列, だれ, 文, o) {
    o = o || {};
    var 種 = だれ === 自分 ? '自分' : だれ === '知らせ' ? '知らせ' : '相手';
    var 行 = document.createElement('div'); 行.className = 'awa-行';
    行.setAttribute('data-だれ', 種); 行.setAttribute('data-名', String(だれ || ''));
    var 前 = 列.lastElementChild, 今ms = o.時 || Date.now();
    var 続き = 種 === '相手' && 前 && 前.classList && 前.classList.contains('awa-行') && 前.getAttribute('data-名') === String(だれ) && Math.abs(今ms - (+前.getAttribute('data-ms') || 0)) < 10 * 60e3;
    行.setAttribute('data-ms', String(今ms)); if (続き) 行.setAttribute('data-続き', '1');
    var 泡 = document.createElement('div');
    泡.className = 'awa';
    泡.setAttribute('data-だれ', 種);
    泡.setAttribute('data-名', String(だれ || '')); // 版4: 話し手ごとの色（セツナ・愛莉…）は CSS で
    if (o.id) 泡.setAttribute('data-id', o.id);
    var 体 = 行, 並び = 行;
    if (種 === '相手') {
      行.appendChild(続き ? (function () { var e = document.createElement('span'); e.className = 'awa-顔 awa-顔の空き'; return e; })() : 顔を作る(だれ));
      体 = document.createElement('div'); 体.className = 'awa-体'; 行.appendChild(体);
      if (!続き) { var 名 = document.createElement('div'); 名.className = 'awa-名'; 名.textContent = だれ; 体.appendChild(名); }
    }
    if (種 !== '知らせ') { 並び = document.createElement('div'); 並び.className = 'awa-並び'; 体.appendChild(並び); }
    並び.appendChild(泡);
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
    var 本 = document.createElement('div'); 本.className = 'awa-文'; 本.textContent = 見せ字(文); 泡.appendChild(本); if (!文 && o.荷 && o.荷.length) 本.hidden = true;
    var 札列 = だれ !== '知らせ' ? 本の札(泡, 文) : null;
    // 版9: 時刻と 🔊 は泡の外（LINE のように泡の横の下すみ）
    var 下 = document.createElement('div'); 下.className = 'awa-下';
    if (種 === '相手') {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'awa-声'; b.textContent = '🔊'; b.setAttribute('aria-label', 'もう一度読む');
      b.onclick = function () { 道具.声.止める(); 道具.声.読む(本.textContent); 動かす(行, だれ, Math.min(20000, 1500 + 本.textContent.length * 130)); };
      下.appendChild(b);
    }
    var 時 = document.createElement('span'); 時.className = 'awa-時'; 時.textContent = 時の字(o.時); 下.appendChild(時);
    if (種 === '知らせ') 泡.appendChild(下); else 並び.appendChild(下);
    function 待ちにする(b) { var 前は = 行.hasAttribute('data-待ち'); if (b) { 泡.setAttribute('data-待ち', '1'); 行.setAttribute('data-待ち', '1'); 動かす(行, だれ, 0); } else { 泡.removeAttribute('data-待ち'); 行.removeAttribute('data-待ち'); var 丸 = 行.querySelector('.awa-顔'); if (丸 && 丸.querySelector('video')) 止める(丸); if (前は && 種 === '相手') 動かす(行, だれ, 3500); } } // 返事が届いた瞬間だけ少し話す
    列.appendChild(行);
    if (o.待ち) 待ちにする(true);
    return {
      el: 行,
      // 版7（12-19 ケンジ「スマホだと見えるのに、パソコンだと札が出ない」）: あとから字が届いた泡（考え中→返事・流れてくる返事）でも札を作り直す
      文を変える: function (t) {
        本.textContent = 見せ字(t); if (t) 本.hidden = false;
        if (だれ === '知らせ') return;
        if (札列 && 札列.parentNode) 札列.parentNode.removeChild(札列);
        札列 = 本の札(泡, t); if (札列 && 下.parentNode === 泡) 泡.insertBefore(札列, 下);
      },
      待ち: 待ちにする
    };
  }
  道具.泡.預ける(Object.freeze({ 足す: 足す, 本の札: 本の札 }));
});
