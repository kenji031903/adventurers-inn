// ⚠ 機械が写した物。ここを直さない。本物は骨組みの棚の部品「キーボード」（版 c29b042b9d）。直すのも新しくするのも骨組みで: node dasu.js 取りこむ
(function (世) {
var 土台 = { 部品を置く: function (札, 作り) {
  var 借り = {}; (札.借りる || []).forEach(function (n) { Object.defineProperty(借り, n, { get: function () { return typeof module === 'object' && module.exports ? require('./' + n + '.js') : 世[n]; } }); });
  var 道具 = { 借り: 借り }, 物 = 作り(道具);
  if (typeof module === 'object' && module.exports) module.exports = 物; else 世[札.名前] = 物;
} };
// ==== ここから 部品の中身（そのまま） ====
// キーボード（棚）: 配列の試し
//  ・12キーのフリック（あ＝真ん中、い＝左、う＝上、え＝右、お＝下）。同じキーを続けて押すと あ→い→う… と回る
//  ・フリックの軽さ（何px動いたらフリックか）、左寄せ／真ん中／右寄せ、幅、キーの高さ を ⚙ で変えられて、しまう に覚える
//  ・書く欄・🎤・➤ は 入力欄 の塊から借りる（横）。マイクはチャットやメモと同じ1つ。➤ はチャットへ渡す、📋 は写す
//  ・変換はまだ（かなとカナだけ）。変換を決めるのは次の版
// 使い方: 借り.キーボード.作る(道具)。道具 … 席{ ページ }、入力{ 欄を作る }、掲示板{ 出す }、合図{ チャットへ渡す }、知らせ{ 出す }、しまう{ 読む・書く }
// 売り物に: 使ってよい（素材なし・うちで書いた物）
土台.部品を置く({ 名前: 'キーボード', 役: '配列の試し', 道具: [] }, function () {
  function 作る(道具) {
  var 箱 = 道具.席.ページ({ 名前: 'キーボード', 絵: '⌨' });
  箱.classList.add('kb');
  function 要(t, c, 親, 字) { var e = document.createElement(t); if (c) e.className = c; if (字 != null) e.textContent = 字; if (親) 親.appendChild(e); return e; }

  // 書く欄（入力欄の塊のもの）。スマホの元のキーボードは出さない（inputmode=none）
  道具.入力.欄を作る(箱, { 名前: 'キーボード', 置き文: 'ここに字が入るよ。➤ でチャットへ', 送る: function (v) { 道具.掲示板.出す(道具.合図.チャットへ渡す, { 文: v }); 道具.知らせ.出す('チャットへ渡したよ'); } });
  var 欄 = 箱.querySelector('.nyu-欄'); 欄.setAttribute('inputmode', 'none');
  var 帯 = 要('div', 'kb-帯', 箱);
  var 写 = 要('button', 'kb-小', 帯, '📋 写す'), 消 = 要('button', 'kb-小', 帯, '🗑 消す'), 設 = 要('button', 'kb-小', 帯, '⚙ 合わせる');
  var 設定の場 = 要('div', 'kb-設定', 箱); 設定の場.hidden = true;
  var 盤 = 要('div', 'kb-盤', 箱); 盤.setAttribute('data-払いなし', '1'); var 吹き = 要('div', 'kb-吹き', document.body); 吹き.hidden = true;

  // ---- 好み（この端末に覚える）
  var 既定 = { 寄せ: '右', 幅: 82, 軽さ: 14, 高さ: 52, 震え: true };
  var 好み = Object.assign({}, 既定, 道具.しまう.読む('好み', {}) || {});
  function 好みを書く() { 道具.しまう.書く('好み', 好み); 並べ方(); }
  function 並べ方() {
    盤.style.width = 好み.幅 + '%';
    盤.style.marginLeft = 好み.寄せ === '左' ? '0' : 'auto'; 盤.style.marginRight = 好み.寄せ === '右' ? '0' : 'auto';
    盤.style.setProperty('--kb-高さ', 好み.高さ + 'px');
  }

  // ---- キー（真ん中・左・上・右・下）
  var 行々 = [
    [{ 字: 'あいうえお' }, { 字: 'かきくけこ' }, { 字: 'さしすせそ' }, { 役: '消す', 名: '⌫' }],
    [{ 字: 'たちつてと' }, { 字: 'なにぬねの' }, { 字: 'はひふへほ' }, { 役: '空白', 名: '空白' }],
    [{ 字: 'まみむめも' }, { 字: ['や', '（', 'ゆ', '）', 'よ'] }, { 字: 'らりるれろ' }, { 役: 'カナ', 名: 'カナ' }],
    [{ 役: '小', 名: '゛゜小' }, { 字: ['わ', 'を', 'ん', 'ー', '〜'] }, { 字: ['、', '。', '？', '！', '…'] }, { 役: '改行', 名: '改行' }]
  ];
  var 回し = ['かが', 'きぎ', 'くぐ', 'けげ', 'こご', 'さざ', 'しじ', 'すず', 'せぜ', 'そぞ', 'ただ', 'ちぢ', 'つっづ', 'てで', 'とど',
    'はばぱ', 'ひびぴ', 'ふぶぷ', 'へべぺ', 'ほぼぽ', 'あぁ', 'いぃ', 'うぅゔ', 'えぇ', 'おぉ', 'やゃ', 'ゆゅ', 'よょ', 'わゎ'];
  var カナ = false, 前の押し = null;
  function 片仮名(c) { return c.replace(/[ぁ-ゖ]/g, function (x) { return String.fromCharCode(x.charCodeAt(0) + 0x60); }); }
  function 平仮名(c) { return c.replace(/[ァ-ヶ]/g, function (x) { return String.fromCharCode(x.charCodeAt(0) - 0x60); }); }

  function 書きかえる(入れる, 前を消す) {
    var s = 欄.selectionStart, e = 欄.selectionEnd, v = 欄.value;
    if (s == null) { s = e = v.length; }
    if (前を消す && s === e && s > 0) s -= 前を消す;
    欄.value = v.slice(0, s) + 入れる + v.slice(e);
    var p = s + 入れる.length; 欄.selectionStart = 欄.selectionEnd = p;
    欄.dispatchEvent(new Event('input', { bubbles: true }));
  }
  function 前の字() { var p = 欄.selectionStart == null ? 欄.value.length : 欄.selectionStart; return p > 0 ? 欄.value.charAt(p - 1) : ''; }
  function 押した(キー, 向き) {
    if (好み.震え && navigator.vibrate) try { navigator.vibrate(8); } catch (e) { }
    if (キー.役) {
      前の押し = null;
      if (キー.役 === '消す') 書きかえる('', 1);
      else if (キー.役 === '空白') 書きかえる('　');
      else if (キー.役 === '改行') 書きかえる('\n');
      else if (キー.役 === 'カナ') { カナ = !カナ; 描く(); }
      else if (キー.役 === '小') {
        var c = 前の字(), h = 平仮名(c), 組 = 回し.filter(function (r) { return r.indexOf(h) >= 0; })[0];
        if (組) { var n = 組.charAt((組.indexOf(h) + 1) % 組.length); 書きかえる(c === h ? n : 片仮名(n), 1); }
      }
      return;
    }
    var 字 = キー.字, 今 = Date.now();
    // 同じキーを続けてタップ（1秒以内）すると、前の字を次の字に回す（ガラケー打ち）
    if (向き === 0 && 前の押し && 前の押し.キー === キー && 今 - 前の押し.時 < 1000) {
      var i = (前の押し.番 + 1) % 字.length; 前の押し = { キー: キー, 番: i, 時: 今 };
      書きかえる(カナ ? 片仮名(字[i]) : 字[i], 1); return;
    }
    var c2 = 字[向き] || 字[0]; 前の押し = 向き === 0 ? { キー: キー, 番: 0, 時: 今 } : null;
    書きかえる(カナ ? 片仮名(c2) : c2);
  }

  // ---- フリックの見分け: 好み.軽さ px より動いたらフリック。いちばん大きく動いた向きを取る
  function 向きを見る(dx, dy) {
    if (Math.hypot(dx, dy) < 好み.軽さ) return 0;
    if (Math.abs(dx) > Math.abs(dy)) return dx < 0 ? 1 : 3;
    return dy < 0 ? 2 : 4;
  }
  function 吹きを出す(el, キー, 向き) {
    if (!キー.字) return;
    var r = el.getBoundingClientRect(), c = キー.字[向き] || キー.字[0];
    吹き.textContent = カナ ? 片仮名(c) : c; 吹き.hidden = false;
    吹き.style.left = (r.left + r.width / 2) + 'px'; 吹き.style.top = (r.top - 8) + 'px';
  }
  function キーを作る(キー, 行) {
    var b = 要('button', 'kb-キー', 行); b.type = 'button';
    if (キー.役) b.setAttribute('data-役', キー.役);
    var 押し = null;
    b.addEventListener('pointerdown', function (ev) {
      ev.preventDefault(); 押し = { x: ev.clientX, y: ev.clientY, 向き: 0 };
      try { b.setPointerCapture(ev.pointerId); } catch (e) { }
      b.setAttribute('data-押し', '1'); 吹きを出す(b, キー, 0);
      if (キー.役 === '消す') { 押し.連打 = setTimeout(function 連() { 書きかえる('', 1); 押し && (押し.連打 = setTimeout(連, 70)); }, 420); }
    });
    b.addEventListener('pointermove', function (ev) {
      if (!押し) return; var w = 向きを見る(ev.clientX - 押し.x, ev.clientY - 押し.y);
      if (w !== 押し.向き) { 押し.向き = w; 吹きを出す(b, キー, w); }
    });
    function おわり(ev, 取りやめ) {
      if (!押し) return; clearTimeout(押し.連打);
      var w = 押し.向き, 連打した = 押し.連打 === undefined ? false : false; 押し = null;
      b.removeAttribute('data-押し'); 吹き.hidden = true;
      if (!取りやめ) 押した(キー, w);
    }
    b.addEventListener('pointerup', function (ev) { おわり(ev, false); });
    b.addEventListener('pointercancel', function (ev) { おわり(ev, true); });
    b._キー = キー;
    return b;
  }
  function 描く() {
    盤.textContent = '';
    行々.forEach(function (r) {
      var 行 = 要('div', 'kb-行', 盤);
      r.forEach(function (k) {
        var b = キーを作る(k, 行);
        if (k.役) b.textContent = k.役 === 'カナ' ? (カナ ? 'かな' : 'カナ') : k.名;
        else {
          var 字 = k.字, 見 = function (c) { return カナ ? 片仮名(c) : c; };
          要('span', 'kb-真', b, 見(字[0]));
          要('span', 'kb-左', b, 見(字[1] || '')); 要('span', 'kb-上', b, 見(字[2] || ''));
          要('span', 'kb-右', b, 見(字[3] || '')); 要('span', 'kb-下', b, 見(字[4] || ''));
        }
      });
    });
    並べ方();
  }

  // ---- ⚙ 合わせる
  function 設定を描く() {
    設定の場.textContent = '';
    var 寄 = 要('div', 'kb-設定の行', 設定の場); 要('span', '', 寄, '寄せ');
    ['左', '真ん中', '右'].forEach(function (x) {
      var b = 要('button', 'kb-小', 寄, x); b.setAttribute('aria-pressed', String(好み.寄せ === x));
      b.onclick = function () { 好み.寄せ = x; 好みを書く(); 設定を描く(); };
    });
    function つまみ(名, 鍵, 下, 上, 単位, 説) {
      var 行 = 要('label', 'kb-設定の行', 設定の場); 要('span', '', 行, 名);
      var r = 要('input', '', 行); r.type = 'range'; r.min = 下; r.max = 上; r.value = 好み[鍵];
      var 値 = 要('span', 'kb-値', 行, 好み[鍵] + 単位);
      r.oninput = function () { 好み[鍵] = +r.value; 値.textContent = r.value + 単位; 好みを書く(); };
      if (説) 要('small', 'kb-説', 設定の場, 説);
    }
    つまみ('幅', '幅', 55, 100, '%', '右手だけなら、右寄せで幅を細くすると左の列（え・ち）に親指が届きやすいよ');
    つまみ('フリックの軽さ', '軽さ', 6, 40, 'px', '小さいほど軽い（少し動かしただけでフリックになる）');
    つまみ('キーの高さ', '高さ', 38, 72, 'px');
    var 震 = 要('label', 'kb-設定の行', 設定の場); var cb = 要('input', '', 震); cb.type = 'checkbox'; cb.checked = 好み.震え; 要('span', '', 震, '押したらブルッとする');
    cb.onchange = function () { 好み.震え = cb.checked; 好みを書く(); };
    var 戻 = 要('button', 'kb-小', 設定の場, '最初の形にもどす'); 戻.onclick = function () { 好み = Object.assign({}, 既定); 好みを書く(); 設定を描く(); };
  }
  設.onclick = function () { 設定の場.hidden = !設定の場.hidden; if (!設定の場.hidden) 設定を描く(); };
  写.onclick = function () {
    var v = 欄.value; if (!v) return 道具.知らせ.出す('まだ字がないよ');
    (navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(v) : Promise.reject()).then(function () { 道具.知らせ.出す('写したよ。ほかのアプリに貼れるよ'); },
      function () { 欄.select(); try { document.execCommand('copy'); 道具.知らせ.出す('写したよ'); } catch (e) { 道具.知らせ.出す('写せなかった'); } });
  };
  消.onclick = function () { 欄.value = ''; 欄.dispatchEvent(new Event('input', { bubbles: true })); 前の押し = null; };
  描く();
  }
  return { 作る: 作る };
});
// ==== ここまで ====
})(typeof window === 'object' ? window : this);
// つなぎ（部品表.json に書いてある、この作品だけの分。物 = 上の部品）
(function (物) {
土台.塊を登録({ 名前: 'キーボード', 版: 'v3', 道具: ['席', '画面', '入力', 'しまう', '知らせ', '掲示板'], 席: 'ページ', 聞く: [], 出す: ['チャットへ渡す'] }, function (道具) { 物.作る(道具); });
})(typeof module === 'object' && module.exports ? module.exports : window.キーボード);
