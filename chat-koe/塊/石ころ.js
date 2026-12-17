// 石ころ（版1・見本）: パスワードをしまう石。今の宿の石ころと同じ作り（マスターパスワード → PBKDF2 60万回 → AES-GCM）で、
// 鍵は端末の中で作り、宿にもこの端末にも「開いた中身」は置かない。閉じると鍵を忘れる。
// いまは見本: ふくろ（暗号の箱）は この端末の中だけ。本物の石ころ（宿のふくろ）にはつながない。
// 本物につなぐときは、ふくろを読む・書く の2つを 宿の道 に足して、下の ふくろの口 だけを差し替える。
// 決まり: 画面が隠れた・窓を閉じた・5分さわらない で閉じる。写したパスワードは30秒で消す。
土台.塊を登録({ 名前: '石ころ', 版: 'v1', 道具: ['席', '画面', '部品', 'しまう', '知らせ', '小窓'], 席: 'ページ', 聞く: [], 出す: [] }, function (道具) {
  var 部 = 道具.部品, 要 = 部.要, 暗 = window.crypto && crypto.subtle;
  var 反復 = 600000, 閉じるまで = 5 * 60e3, 消すまで = 30e3;
  // ふくろの口（いまは端末の中の見本）
  var ふくろの口 = {
    読む: function () { return 道具.しまう.読む('見本のふくろ', null); },
    書く: function (f) { return 道具.しまう.書く('見本のふくろ', f); }
  };
  var 鍵 = null, 本 = null, 最後 = 0, 選び = 'すべて', 探す字 = '', 写した = null;
  var 箱 = 道具.席.ページ({ 名前: '石ころ', 絵: '🪨', 見えた: 描く, 隠れた: function () { 閉じる('窓を閉じたので、鍵を閉じたよ'); } });
  箱.classList.add('yb', 'is');
  部.様子(箱, '🧪 見本の石ころ。この端末の中だけで、本物の石ころにはつながっていないよ');
  var 中 = 部.中(箱);
  中.addEventListener('pointerdown', function () { 最後 = Date.now(); }, true);
  中.addEventListener('keydown', function () { 最後 = Date.now(); }, true);
  document.addEventListener('visibilitychange', function () { if (document.hidden) 閉じる('画面が隠れたので、鍵を閉じたよ'); });
  setInterval(function () { if (鍵 && Date.now() - 最後 > 閉じるまで) 閉じる('しばらくさわらなかったので、鍵を閉じたよ'); }, 15000);

  // ---- 暗号（今の宿の石ころと同じ形）
  function b64へ(buf) { var u = new Uint8Array(buf), t = ''; for (var i = 0; i < u.length; i += 32768) t += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(t); }
  function b64から(s) { var t = atob(s), u = new Uint8Array(t.length); for (var i = 0; i < t.length; i++) u[i] = t.charCodeAt(i); return u; }
  function 鍵を作る(マスター, 塩, 回) {
    return 暗.importKey('raw', new TextEncoder().encode(マスター), 'PBKDF2', false, ['deriveKey']).then(function (元) {
      return 暗.deriveKey({ name: 'PBKDF2', salt: 塩, iterations: 回, hash: 'SHA-256' }, 元, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
    });
  }
  function 封じる(k, 文) { var iv = crypto.getRandomValues(new Uint8Array(12)); return 暗.encrypt({ name: 'AES-GCM', iv: iv }, k, new TextEncoder().encode(文)).then(function (c) { return { iv: b64へ(iv), 暗: b64へ(c) }; }); }
  function 開ける(k, x) { return 暗.decrypt({ name: 'AES-GCM', iv: b64から(x.iv) }, k, b64から(x.暗)).then(function (p) { return new TextDecoder().decode(p); }); }
  function しまい直す() {
    var f = ふくろの口.読む();
    return 封じる(鍵, JSON.stringify(本)).then(function (c) { f.本 = c; f.版 = (f.版 || 0) + 1; ふくろの口.書く(f); });
  }
  function 閉じる(わけ) {
    if (!鍵) return;
    鍵 = null; 本 = null; if (写した) 写すを消す();
    if (わけ) 道具.知らせ.出す('🪨 ' + わけ);
    描く();
  }
  function 写すを消す() { clearTimeout(写した); 写した = null; try { 道具.小窓.写す(''); } catch (e) { } }
  function 写す(値, 何) {
    if (!値) return;
    道具.小窓.写す(値); 道具.知らせ.出す(何 + 'を写したよ（30秒で消すね）');
    clearTimeout(写した); 写した = setTimeout(写すを消す, 消すまで);
  }
  function 作る字(n) { var 字 = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!#$%&*+-=?@_', u = crypto.getRandomValues(new Uint32Array(n || 16)), t = ''; for (var i = 0; i < u.length; i++) t += 字[u[i] % 字.length]; return t; }

  // ---- 画面
  function 描く() {
    中.innerHTML = '';
    if (!暗) return 部.空(中, 'このブラウザでは暗号が使えないので、石ころは開けないよ');
    var f = ふくろの口.読む();
    if (!f) return 初めて();
    if (!鍵) return 鍵の部屋();
    一覧();
  }
  function 初めて() {
    部.見出し(中, '🪨 石ころを作る');
    部.様子(中, 'マスターパスワードを決めてね。これは どこにもしまわないから、忘れると開けなくなるよ（見本なので、ためしの字でいいよ）');
    var a = 部.欄(中, { 字: 'マスターパスワード（8字以上）', 型: 'password' }), b = 部.欄(中, { 字: 'もう一度', 型: 'password' });
    var 言 = 部.様子(中, '');
    部.ボタン(中, { 字: '作る', 絵: '🪨', 形: '送る', 押す: function () {
      if (a.value.length < 8) { 言.textContent = '8字以上にしてね'; return; }
      if (a.value !== b.value) { 言.textContent = '2つがちがうよ'; return; }
      言.textContent = '鍵を作っているよ…';
      var 塩 = crypto.getRandomValues(new Uint8Array(16));
      鍵を作る(a.value, 塩, 反復).then(function (k) {
        鍵 = k; 最後 = Date.now();
        本 = { 項目: [
          { id: 'm1', 名前: '（見本）宿のメール', ID: 'yado@example.com', パス: 作る字(16), URL: 'https://example.com/', 種: '見本', メモ: '見本の項目だよ', 星: true },
          { id: 'm2', 名前: '（見本）ココナラ', ID: 'kenji', パス: 作る字(16), URL: 'https://coconala.com/', 種: '仕事', メモ: '' }] };
        return Promise.all([封じる(k, '石ころの確かめ'), 封じる(k, JSON.stringify(本))]);
      }).then(function (x) {
        ふくろの口.書く({ 反復: 反復, 塩: b64へ(塩), 確かめ: x[0], 本: x[1], 版: 1 });
        描く();
      }, function (e) { 言.textContent = '作れなかったよ（' + (e && e.message || e) + '）'; });
    } });
  }
  function 鍵の部屋() {
    要('div', 'is-石', 中, '🪨');
    var p = 部.欄(中, { 字: 'マスターパスワード', 型: 'password' });
    var 言 = 部.様子(中, '');
    function 開く() {
      var f = ふくろの口.読む(); 言.textContent = '開けているよ…';
      鍵を作る(p.value, b64から(f.塩), f.反復 || 反復).then(function (k) {
        return 開ける(k, f.確かめ).then(function (t) {
          if (t !== '石ころの確かめ') throw 0;
          return 開ける(k, f.本).then(function (s) { 鍵 = k; 本 = JSON.parse(s); if (!Array.isArray(本.項目)) 本.項目 = []; 最後 = Date.now(); 描く(); });
        });
      }).catch(function () { 言.textContent = 'ちがうみたい。もう一度ね'; p.value = ''; p.focus(); });
    }
    p.onkeydown = function (e) { if (e.key === 'Enter') 開く(); };
    部.ボタン(中, { 字: '開く', 絵: '🔓', 形: '送る', 押す: 開く });
    部.ボタン(中, { 字: '見本の石ころを作り直す', 絵: '🧹', 形: '危', 押す: function (ev) {
      var b = ev.currentTarget; if (b.dataset.もう一度) { ふくろの口.書く(null); 描く(); } else { b.dataset.もう一度 = '1'; b.lastChild.textContent = 'もう一度押すと消すよ'; }
    } });
  }
  function 種たち() { var s = {}; 本.項目.forEach(function (x) { if (x.種) s[x.種] = 1; }); return Object.keys(s).sort(); }
  function 一覧() {
    var 上 = 部.帯(中);
    var q = 部.欄(上, { 字: '', 印: '🔍 さがす', 値: 探す字 }); q.oninput = function () { 探す字 = q.value; 並べる(); };
    部.ボタン(上, { 字: '足す', 絵: '＋', 形: '小', 押す: function () { 直す(null); } });
    部.ボタン(上, { 字: '閉じる', 絵: '🔒', 形: '小', 押す: function () { 閉じる('鍵を閉じたよ'); } });
    var 札 = 部.札たち(中, [{ 名: 'すべて' }, { 名: '★' }].concat(種たち().map(function (n) { return { 名: n }; })), function (n) { 選び = n; 並べる(); });
    var l = 部.一覧(中);
    function 並べる() {
      l.innerHTML = '';
      var 字 = 探す字.trim().toLowerCase();
      var 並 = 本.項目.filter(function (x) {
        if (選び === '★' && !x.星) return false;
        if (選び !== 'すべて' && 選び !== '★' && x.種 !== 選び) return false;
        return !字 || [x.名前, x.ID, x.URL, x.メモ].join(' ').toLowerCase().indexOf(字) >= 0;
      }).sort(function (a, b) { return (b.星 ? 1 : 0) - (a.星 ? 1 : 0) || String(a.名前).localeCompare(String(b.名前), 'ja'); });
      if (!並.length) return 部.空(l, 字 ? '見つからなかったよ' : 'まだ何もないよ');
      並.forEach(function (x) { 部.行(l, { 絵: x.星 ? '★' : '🔑', 題: x.名前, 横: x.種 || '', 押す: function () { 見る(x); } }); });
    }
    札.選ぶ(種たち().indexOf(選び) >= 0 || 選び === '★' ? 選び : 'すべて');
  }
  function 見る(x) {
    中.innerHTML = '';
    var 上 = 部.帯(中);
    部.ボタン(上, { 字: '戻る', 絵: '←', 形: '戻る', 押す: 描く });
    部.ボタン(上, { 字: x.星 ? '★ お気に入り' : '☆ お気に入り', 形: '小', 押す: function () { x.星 = !x.星; しまい直す().then(function () { 見る(x); }); } });
    部.見出し(中, x.名前);
    var c = 部.カード(中, {});
    function 対(名, 値, 写せる, 隠す) {
      if (!値) return;
      var r = 要('div', '部-対', c); 要('span', '部-対の名', r, 名);
      var v = 要('span', '部-対の値', r, 隠す ? '●●●●●●●●' : 値);
      if (隠す) 部.ボタン(r, { 絵: '👁', 形: '小', 題: '見る', 押す: function () { v.textContent = v.textContent === 値 ? '●●●●●●●●' : 値; } });
      if (写せる) 部.ボタン(r, { 絵: '📋', 形: '小', 題: '写す', 押す: function () { 写す(値, 名); } });
    }
    対('ID', x.ID, true); 対('パスワード', x.パス, true, true); 対('URL', x.URL); 対('カテゴリー', x.種); 対('メモ', x.メモ);
    var 下 = 部.帯(中);
    if (/^https:\/\//.test(x.URL || '')) 部.ボタン(下, { 字: 'サイトを開く', 絵: '🌐', 押す: function () { 道具.小窓.外で開く(x.URL); } });
    部.ボタン(下, { 字: '直す', 絵: '✏️', 押す: function () { 直す(x); } });
    部.ボタン(下, { 字: '消す', 絵: '🗑', 形: '危', 押す: function (ev) {
      var b = ev.currentTarget; if (!b.dataset.もう一度) { b.dataset.もう一度 = '1'; b.lastChild.textContent = 'もう一度押すと消すよ'; return; }
      本.項目 = 本.項目.filter(function (y) { return y !== x; }); しまい直す().then(描く);
    } });
  }
  function 直す(x) {
    中.innerHTML = '';
    var 新 = !x; x = x || { id: 'i' + Date.now().toString(36) };
    部.見出し(中, 新 ? '＋ 新しい項目' : '✏️ ' + x.名前);
    var 欄 = {
      名前: 部.欄(中, { 字: '名前', 値: x.名前 }), ID: 部.欄(中, { 字: 'ID', 値: x.ID }),
      パス: 部.欄(中, { 字: 'パスワード', 型: 'password', 値: x.パス }),
      URL: 部.欄(中, { 字: 'URL', 型: 'url', 値: x.URL }), 種: 部.欄(中, { 字: 'カテゴリー', 値: x.種 }),
      メモ: 部.欄(中, { 字: 'メモ', 複数: true, 値: x.メモ })
    };
    部.ボタン(中, { 字: 'パスワードを作る', 絵: '🎲', 形: '小', 押す: function () { 欄.パス.value = 作る字(16); 欄.パス.type = 'text'; } });
    var 下 = 部.帯(中);
    部.ボタン(下, { 字: 'やめる', 押す: function () { 新 ? 描く() : 見る(x); } });
    部.ボタン(下, { 字: 'しまう', 絵: '🪨', 形: '送る', 押す: function () {
      if (!欄.名前.value.trim()) { 道具.知らせ.出す('名前を入れてね'); return; }
      Object.keys(欄).forEach(function (k) { x[k] = 欄[k].value.trim(); });
      if (新) 本.項目.push(x);
      しまい直す().then(function () { 道具.知らせ.出す('しまったよ'); 見る(x); });
    } });
  }
  描く();
});
