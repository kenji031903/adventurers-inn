// ⚠ 機械が写した物。ここを直さない。本物は骨組みの棚の部品「話の面」（版 6ca66ddf5f）。直すのも新しくするのも骨組みで: node dasu.js 取りこむ
(function (世) {
var 土台 = { 部品を置く: function (札, 作り) {
  var 借り = {}; (札.借りる || []).forEach(function (n) { Object.defineProperty(借り, n, { get: function () { return typeof module === 'object' && module.exports ? require('./' + n + '.js') : 世[n]; } }); });
  var 道具 = { 借り: 借り, 時: { 今: function () { return Date.now(); }, あとで: function (f, ms) { var 針 = setTimeout(f, ms); return function () { clearTimeout(針); }; }, また来たら: function (f) { if (世.addEventListener) 世.addEventListener('online', f); if (世.document) 世.document.addEventListener('visibilitychange', function () { if (!世.document.hidden) f(); }); } } }, 物 = 作り(道具);
  if (typeof module === 'object' && module.exports) module.exports = 物; else 世[札.名前] = 物;
} };
// ==== ここから 部品の中身（そのまま） ====
// 話の面（棚）: 会話の列の動き。下にいる時だけ付いていく・離れていたら「↓ 新着 3」・足りない泡だけ足す・送信中/既読/届いてない・既読を端末をまたいで覚える
//   var 話 = 借り.話の面.作る({ 面: 箱, 列: 列の箱, 様: 知らせの帯, 前に: 書く欄の要素, 鍵: function () { return 開いた ? '部屋A' : ''; }, 行々: function (鍵) { return [{ id, だれ, 文, 時, 読 }]; }, 泡: function (親, x) { … return { el, 届き }; }, … })
//   話.描く(全部, 目当ての行) … 開いた時は true、増えた時は無しで／話.様子を描く() … 送る・返った・だめだった の後／話.しまう(閉じる) … 面を閉じる時／話.覚える() … ほかの部屋へ替える前／話.未読(鍵)／話.見えている()
//   渡す物（外）:
//     鍵 … 今開いている部屋の名（閉じていれば ''）　行々 … その部屋の行を 古い順で　自分 … 自分の名（既読・届きを付ける行）
//     泡(親, x) … 泡を1つ足して { el, 届き(様) } を返す。el には data-id と 類.泡 を付ける　空(箱, 鍵) … 1行も無い時の中身　飾る(鍵) … 列の下に いつも置く物（無くてよい）
//     様子(鍵) … { 中: 答えを待っているか, わけ: だめだった時の字, 待: まだ返事のない自分の行, 断り: 届いたうえでの断りか, やり直せる: false なら ✕ だけ }　もう一度(鍵)　わけを消す(鍵)
//     続 … 読んでいた所を覚える物 { 要る, 戻す, 来た, 触れた, 覚える, 見え直した }（無ければ いつも下から）　上へ足す … 古い泡を手のあいた時に足す物（無ければ まとめて足す）
//     見え() … 画面として見えているか　しまう … { そろえて読む, そろえて書く, そろったら }　部屋々 … 部屋がいくつもある時の 名の列（既読を部屋ごとに持つ）　知らせる() … 未読が変わった
// 売り物に: 使ってよい（素材なし・うちで書いた物）
土台.部品を置く({ 名前: '話の面', 役: '会話の列（付いていく・新着・既読・送り直し）の動き', 道具: ['時'] }, function (道具) {
  function 作る(o) {
    var 面 = o.面, 列 = o.列, 様 = o.様, 今 = 道具.時.今, 類 = Object.assign({ 最新へ: 'ch-最新へ', 空: 'zd-空', もう一度: 'zd-もう一度', 見つけた: 'ch-見つけた', 泡: 'awa' }, o.類);
    var 言 = Object.assign({ 読: '読んだ', 送: '送信中', 不: '届いてないよ', まだ: 'まだ返事をもらっていないよ', もう一度送る: 'もう一度送る' }, o.言葉), 古い = o.古い || 60000, 自分 = o.自分;
    var 続 = o.続 || { 要る: function () { return ''; }, 戻す: function () { 列.scrollTop = 列.scrollHeight; }, 来た: function () { return false; }, 触れた: 無, 覚える: 無, 見え直した: 無 }, 新着 = 0, 出した = {}, 針 = 0;
    function 無() { }
    function 要(名, 類名, 親, 字) { var e = document.createElement(名); if (類名) e.className = 類名; if (字 != null) e.textContent = 字; if (親) 親.appendChild(e); return e; }
    // ---------- いちばん下か・「最新へ」のボタン
    var 最新ボ = 要('button', 類.最新へ); 最新ボ.type = 'button'; 最新ボ.hidden = true; 最新ボ.setAttribute('aria-label', 'いちばん新しい話へ'); 面.insertBefore(最新ボ, o.前に || null);
    function 残り() { return 列.scrollHeight - 列.scrollTop - 列.clientHeight; }
    function 近いか() { return 残り() < 120; }
    function 下へ() { 列.scrollTop = 列.scrollHeight; }
    function 最新ボを描く() {
      var 遠い = 列.clientHeight > 0 && 残り() > 160; if (!遠い) 新着 = 0;
      最新ボ.hidden = !遠い; if (!遠い) return; 最新ボ.textContent = 新着 ? '↓ 新着 ' + 新着 : '↓ 最新へ'; 最新ボ.toggleAttribute('data-新着', !!新着);
      最新ボ.style.bottom = Math.max(8, 面.getBoundingClientRect().bottom - 列.getBoundingClientRect().bottom + 12) + 'px';
    }
    最新ボ.onclick = function () { 新着 = 0; 続.触れた(); try { 列.scrollTo({ top: 列.scrollHeight, behavior: 'smooth' }); } catch (e) { 下へ(); } 最新ボ.hidden = true; };
    列.addEventListener('scroll', function () { if (!針) 針 = requestAnimationFrame(function () { 針 = 0; 最新ボを描く(); 読んだ(); }); }, { passive: true });
    // ---------- 足りない泡だけを足す。順が変わった（ほかの端末から前の時刻の行が来た）時だけ全部描き直す
    function 足す(x, 仮) { 出した[x.id] = o.泡(仮 || 列, x); }
    function 描く(全部, 目当て) {
      var 鍵 = o.鍵(); if (!鍵) return;
      var L = o.行々(鍵), 近い = 近いか(), 上 = 列.scrollTop, 名 = L.map(function (x) { return x.id; }), 番 = function (id) { return id ? 名.indexOf(id) : -1; };
      var 今の = 全部 ? [] : [].map.call(列.querySelectorAll('.' + 類.泡 + '[data-id]'), function (e) { return e.getAttribute('data-id'); }), 頭の = 今の.length ? 番(今の[0]) : -1, 要る = 全部 && !目当て ? 続.要る() : '', j = 番(要る);
      L = L.slice(頭の >= 0 ? 頭の : 全部 && 目当て ? 0 : j >= 0 && L.length - j <= 300 ? Math.max(0, Math.min(j - 10, L.length - 120)) : -120); 名 = L.map(function (x) { return x.id; });
      if (全部 || 今の.some(function (id, i) { return 名[i] !== id; })) { 列.textContent = ''; 出した = {}; 今の = []; }
      var 空 = 列.querySelector('.' + 類.空); if (!L.length) { if (!空 && o.空) o.空(要('div', 類.空, 列), 鍵); } else if (空) 空.remove();
      var 足す分 = L.slice(今の.length), 足した; // 開いた時は下の24だけ先に。上の古い分は 手のあいた時に
      if (o.上へ足す && 全部 && !目当て && 足す分.length > 30 && (j < 0 || 番(要る) >= L.length - 24)) { var 古 = 足す分.splice(0, 足す分.length - 24), 出 = 出した; o.上へ足す(列, 古, function (仮, x) { 足す(x, 仮); }, function () { return 出した === 出; }, function () { 届きを描く(鍵, o.様子(鍵)); }); }
      足す分.forEach(function (x) { 足す(x); }); 足した = 足す分.length;
      様子を描く(); var 的 = 目当て && 出した[目当て];
      if (的) { 続.触れた(); 列.scrollTop += 的.el.getBoundingClientRect().top - 列.getBoundingClientRect().top - 8; 的.el.classList.add(類.見つけた); 道具.時.あとで(function () { 的.el.classList.remove(類.見つけた); }, 2200); }
      else if (全部) 続.戻す();
      else if (足した && L[L.length - 1].だれ === 自分) { 続.触れた(); 下へ(); }
      else if (近い) { if (!足した || !続.来た()) 下へ(); }
      else { 列.scrollTop = 上; if (足した && 今の.length) 新着 += 足した; }
      最新ボを描く(); 読んだ();
    }
    // ---------- 自分の言葉1つずつの 送信中・既読・届いてない。だめだった時、下の帯は出さずに 言葉の下へ
    function 遅いか(s) { var 後 = s.待[s.待.length - 1]; return !s.中 && !!後 && 今() - (後.時 || 0) > 古い; }
    function 届きを描く(鍵, s) {
      var L = o.行々(鍵), 末 = L.length - 1, 待ちの = {}, 不 = false, 後 = s.待[s.待.length - 1], 遅 = 遅いか(s); while (末 >= 0 && L[末].だれ === 自分) 末--; s.待.forEach(function (x) { 待ちの[x.id] = 1; });
      L.forEach(function (x, i) {
        if (x.だれ !== 自分 || !出した[x.id]) return; var 様 = null, 待 = 待ちの[x.id];
        if (x.読 || (i < 末 && !待)) 様 = { 種: '読', 字: 言.読 };
        else if (待 && s.中) 様 = { 種: '送', 字: 言.送 };
        else if (待 && x.id === 後.id && (s.わけ || 遅) && !s.断り) { 不 = true; 様 = { 種: '', 字: '', 下: { 種: '不', 字: 言.不 + (s.わけ ? '（' + (o.わけの字 ? o.わけの字(s.わけ) : s.わけ) + '）' : ''), 押す字: 言.もう一度送る, 押す: function () { o.もう一度(鍵); } } }; }
        出した[x.id].届き(様);
      });
      return 不;
    }
    function 様子を描く() {
      var 鍵 = o.鍵(); if (!鍵) return; var s = o.様子(鍵), 近い = 近いか(), 不 = 届きを描く(鍵, s); if (近い) 下へ();
      if (o.飾る) { o.飾る(鍵); if (近い) 下へ(); }
      様.textContent = ''; 様.hidden = 不 || !(s.わけ || 遅いか(s)); if (様.hidden) return;
      要('span', '', 様, s.わけ || 言.まだ); var b = 要('button', 類.もう一度, 様); b.type = 'button';
      if (!s.中 && s.待.length && s.やり直せる !== false) { b.textContent = '🔁 もう一度'; b.onclick = function () { o.もう一度(鍵); }; }
      else { b.textContent = '✕'; b.setAttribute('aria-label', '閉じる'); b.onclick = function () { o.わけを消す(鍵); 様.hidden = true; }; }
    }
    // ---------- 既読と未読（端末をまたいで同じ。変わった時だけ15秒まとめて書く）。部屋が1つなら 数1つ、いくつもあれば { 部屋: 数 }
    var 組 = o.部屋々, 既読 = 読み出す(), 止める = null, 変え = false;
    function 読み出す() { var v = o.しまう.そろえて読む('既読', 組 ? {} : 0); return 組 ? (v && typeof v === 'object' ? v : {}) : +v || 0; }
    function どこまで(鍵) { return 組 ? +既読[鍵] || 0 : 既読; }
    function 見えている() { return !!o.鍵() && 面.isConnected && 列.clientHeight > 0 && !document.hidden && o.見え(); }
    function 既読をしまう(今すぐ) { if (!変え) return; if (止める) 止める(); var f = function () { 変え = false; o.しまう.そろえて書く('既読', 既読); }; if (今すぐ) f(); else 止める = 道具.時.あとで(f, 15000); }
    function 読んだ() { if (!見えている() || !近いか()) return; var 鍵 = o.鍵(), L = o.行々(鍵), t = L.length ? L[L.length - 1].時 || 0 : 0; if (t > どこまで(鍵)) { if (組) 既読[鍵] = t; else 既読 = t; 変え = true; 既読をしまう(false); o.知らせる(); } }
    o.しまう.そろったら(function (鍵々) {
      if (鍵々.indexOf('既読') < 0) return; var g = 読み出す(), 変 = false;
      if (組) 組.forEach(function (n) { if (+g[n] > (+既読[n] || 0)) { 既読[n] = +g[n]; 変 = true; } }); else if (g > 既読) { 既読 = g; 変 = true; }
      if (変) o.知らせる();
    });
    document.addEventListener('visibilitychange', function () { var 開 = !!o.鍵(); if (document.hidden) { if (開) 続.覚える(); 既読をしまう(true); } else { if (開) 続.見え直した(); 読んだ(); } });
    window.addEventListener('pagehide', function () { if (o.鍵()) 続.覚える(); 既読をしまう(true); });
    if (typeof ResizeObserver === 'function') new ResizeObserver(function () { 最新ボを描く(); 読んだ(); }).observe(列);
    return {
      描く: 描く, 様子を描く: 様子を描く, 見えている: 見えている, 新着なし: function () { 新着 = 0; },
      未読: function (鍵) { return o.行々(鍵).filter(function (x) { return x.だれ !== 自分 && (x.時 || 0) > どこまで(鍵); }).length; },
      覚える: function () { if (o.鍵()) 続.覚える(); }, しまう: function (閉じる) { if (o.鍵()) 続.覚える(); 閉じる(); 列.textContent = ''; 出した = {}; 既読をしまう(true); }
    };
  }
  return { 作る: 作る };
});
// ==== ここまで ====
})(typeof window === 'object' ? window : this);
