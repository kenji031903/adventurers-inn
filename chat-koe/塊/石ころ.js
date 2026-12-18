// 石ころ（版2 12-18 ケンジ「鍵がパソコンとスマホで同期するように。暗号化してね」）:
//   ふくろ（暗号の箱）を 本物の石ころ（宿のサーバーの 石ころ/ふくろを読む・書く・作る）につなげるようにした。今の宿の石ころと同じ形
//   （PBKDF2 60万回 → AES-GCM・確かめの文・項目の名前 タイトル/ID/パスワード/カテゴリー/メモ）なので、今の宿・パソコン・スマホで同じふくろを使う。
//   サーバーに行くのは暗号のままの箱だけ。マスターパスワードと開いた中身は、この端末のメモリから外に出ない。
//   つなぐのは ケンジが石ころの中の「🔗 本物の石ころにつなぐ」を押したときだけ（押すまでは今までどおり この端末の見本）。
//   ほかの端末と同時に書いたら（版が合わない）、新しい方を読み直して、同じ直しをもう一度かける（今の宿と同じ）。
// 石ころ（版1・見本）: パスワードをしまう石。今の宿の石ころと同じ作り（マスターパスワード → PBKDF2 60万回 → AES-GCM）で、
// 鍵は端末の中で作り、宿にもこの端末にも「開いた中身」は置かない。閉じると鍵を忘れる。
// 決まり: 画面が隠れた・窓を閉じた・5分さわらない で閉じる。写したパスワードは30秒で消す。
土台.塊を登録({ 名前: '石ころ', 版: 'v2', 道具: ['席', '画面', '部品', 'しまう', '知らせ', '小窓', '口'], 席: 'ページ', 聞く: [], 出す: [] }, function (道具) {
  var 部 = 道具.部品, 要 = 部.要, 暗 = window.crypto && crypto.subtle, 道 = 道具.道;
  var 反復 = 600000, 閉じるまで = 5 * 60e3, 消すまで = 30e3, 確かめの文 = 'いしころの確かめ', 古い確かめ = '石ころの確かめ';
  // ふくろの口: どちらも Promise。読む() → ふくろ|null、作る(f) → {版}、書く({前の版, 本}) → {版} か {ぶつかった}
  var 見本の口 = {
    読む: function () { return Promise.resolve(道具.しまう.読む('見本のふくろ', null)); },
    作る: function (f) { f.版 = 1; 道具.しまう.書く('見本のふくろ', f); return Promise.resolve({ 版: 1 }); },
    書く: function (x) {
      var f = 道具.しまう.読む('見本のふくろ', null); if (!f) return Promise.reject(new Error('ふくろがないよ'));
      if ((f.版 || 0) !== x.前の版) return Promise.resolve({ ぶつかった: true });
      f.本 = x.本; f.版 = (f.版 || 0) + 1; 道具.しまう.書く('見本のふくろ', f); return Promise.resolve({ 版: f.版 });
    },
    消す: function () { 道具.しまう.書く('見本のふくろ', null); return Promise.resolve(); }
  };
  var 本物の口 = {
    読む: function () { return 道具.口.呼ぶ(道.ふくろを読む, {}).then(function (r) { if (r && r.無) throw new Error(r.わけ || '読めなかった'); return r && r.有 ? r.ふくろ : null; }); },
    作る: function (f) { return 道具.口.呼ぶ(道.ふくろを作る, { 反復: f.反復, 塩: f.塩, 確かめ: f.確かめ, 本: f.本 }).then(function (r) { if (r && r.無) throw new Error(r.わけ || '作れなかった'); return { 版: r && r.版 || 1 }; }); },
    書く: function (x) { return 道具.口.呼ぶ(道.ふくろを書く, { 前の版: x.前の版, 本: x.本 }).then(function (r) { if (r && r.無) throw new Error(r.わけ || '書けなかった'); return r && r.ぶつかった ? { ぶつかった: true } : { 版: r && r.版 || x.前の版 + 1 }; }); }
  };
  function 本物か() { return 道具.しまう.読む('本物につなぐ', false) === true; }
  function 口() { return 本物か() ? 本物の口 : 見本の口; }
  var 鍵 = null, 本 = null, ふくろ = null, 読めた = false, 読み中 = null, 最後 = 0, 選び = 'すべて', 探す字 = '', 写した = null;
  var 箱 = 道具.席.ページ({ 名前: '石ころ', 絵: '🪨', 見えた: function () { 読み直す(); }, 隠れた: function () { 閉じる('窓を閉じたので、鍵を閉じたよ'); } });
  箱.classList.add('yb', 'is');
  var 様 = 部.様子(箱, '');
  var 中 = 部.中(箱);
  中.addEventListener('pointerdown', function () { 最後 = Date.now(); }, true);
  中.addEventListener('keydown', function () { 最後 = Date.now(); }, true);
  document.addEventListener('visibilitychange', function () { if (document.hidden) 閉じる('画面が隠れたので、鍵を閉じたよ'); });
  setInterval(function () { if (鍵 && Date.now() - 最後 > 閉じるまで) 閉じる('しばらくさわらなかったので、鍵を閉じたよ'); }, 15000);
  function 様を書く() { 様.textContent = 本物か() ? '🔗 本物の石ころ（宿のふくろ）。パソコンとスマホで同じ中身。暗号のままサーバーに置いているよ' : '🧪 見本の石ころ。この端末の中だけで、本物の石ころにはつながっていないよ'; }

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
  // 今の宿の項目の名前にそろえる（版1の見本の 名前/パス/種 も読めるように）。知らない名前の欄はそのまま残す（今の宿が使う欄を消さない）
  function そろえる(b) {
    if (!b || typeof b !== 'object') b = {}; if (!Array.isArray(b.項目)) b.項目 = [];
    b.項目.forEach(function (x) {
      if (x.名前 != null && x.タイトル == null) { x.タイトル = x.名前; } delete x.名前;
      if (x.パス != null && x.パスワード == null) { x.パスワード = x.パス; } delete x.パス;
      if (x.種 != null && x.カテゴリー == null) { x.カテゴリー = x.種; } delete x.種;
    });
    return b;
  }
  function 読み直す() {
    if (読み中) return 読み中;
    if (!読めた) { 中.innerHTML = ''; 部.空(中, '……'); }
    様を書く();
    読み中 = 口().読む().then(function (f) { ふくろ = f; 読めた = true; 読み中 = null; if (!鍵) 描く(); }, function (e) {
      読み中 = null; 読めた = false; 中.innerHTML = '';
      部.空(中, 'つながらなかったよ。あとでもう一度ね（' + (e && e.message || '') + '）');
      部.ボタン(中, { 字: 'もう一度', 絵: '🔄', 押す: 読み直す });
      if (本物か()) 部.ボタン(中, { 字: '見本にもどす', 絵: '🧪', 形: '小', 押す: function () { つなぎを替える(false); } });
    });
    return 読み中;
  }
  function つなぎを替える(本物) { 道具.しまう.書く('本物につなぐ', !!本物); 鍵 = null; 本 = null; ふくろ = null; 読めた = false; 読み直す(); }
  // 直す: する(本) を本にかけて、封じて書く。ほかの端末とぶつかったら、新しいふくろを読み直して もう一度だけかける
  function 変える(する) {
    function 試す(回) {
      する(本);
      return 封じる(鍵, JSON.stringify(本)).then(function (c) {
        return 口().書く({ 前の版: ふくろ.版 || 0, 本: c }).then(function (r) {
          if (r.ぶつかった) {
            if (回 >= 1) throw new Error('ほかの端末と重なったよ。もう一度ね');
            return 口().読む().then(function (f) { ふくろ = f; return 開ける(鍵, f.本); }).then(function (t) { 本 = そろえる(JSON.parse(t)); return 試す(回 + 1); });
          }
          ふくろ.本 = c; ふくろ.版 = r.版;
        });
      });
    }
    var 元 = JSON.stringify(本);
    return 試す(0).catch(function (e) { try { 本 = JSON.parse(元); } catch (e2) { } 道具.知らせ.出す('🪨 しまえなかったよ（' + (e && e.message || '') + '）'); throw e; });
  }
  function 番で(id) { return function (b) { for (var i = 0; i < b.項目.length; i++) if (b.項目[i].id === id) return b.項目[i]; return null; }; }

  // ---- 画面
  function 描く() {
    中.innerHTML = ''; 様を書く();
    if (!暗) return 部.空(中, 'このブラウザでは暗号が使えないので、石ころは開けないよ');
    if (!読めた) { 読み直す(); return; }
    if (!ふくろ) return 初めて();
    if (!鍵) return 鍵の部屋();
    一覧();
  }
  function つなぎの札(親) {
    if (本物か()) 部.ボタン(親, { 字: '見本の石ころにもどす', 絵: '🧪', 形: '小', 押す: function () { つなぎを替える(false); } });
    else 部.ボタン(親, { 字: '本物の石ころにつなぐ（パソコンとスマホで同じ中身）', 絵: '🔗', 形: '小', 押す: function (ev) {
      var b = ev.currentTarget; if (!b.dataset.もう一度) { b.dataset.もう一度 = '1'; b.lastChild.textContent = '今の宿の石ころのふくろを使うよ。もう一度押すとつなぐ'; return; }
      つなぎを替える(true);
    } });
  }
  function 初めて() {
    部.見出し(中, '🪨 石ころを作る');
    部.様子(中, 'マスターパスワードを決めてね。これは どこにもしまわないから、忘れると開けなくなるよ' + (本物か() ? '' : '（見本なので、ためしの字でいいよ）'));
    var a = 部.欄(中, { 字: 'マスターパスワード（8字以上）', 型: 'password' }), b = 部.欄(中, { 字: 'もう一度', 型: 'password' });
    var 言 = 部.様子(中, '');
    部.ボタン(中, { 字: '作る', 絵: '🪨', 形: '送る', 押す: function () {
      if (a.value.length < 8) { 言.textContent = '8字以上にしてね'; return; }
      if (a.value !== b.value) { 言.textContent = '2つがちがうよ'; return; }
      言.textContent = '鍵を作っているよ…';
      var 塩 = crypto.getRandomValues(new Uint8Array(16)), k0;
      鍵を作る(a.value, 塩, 反復).then(function (k) {
        k0 = k;
        本 = { 項目: 本物か() ? [] : [
          { id: 'm1', タイトル: '（見本）宿のメール', ID: 'yado@example.com', パスワード: 作る字(16), URL: 'https://example.com/', カテゴリー: '見本', メモ: '見本の項目だよ', 星: true },
          { id: 'm2', タイトル: '（見本）ココナラ', ID: 'kenji', パスワード: 作る字(16), URL: 'https://coconala.com/', カテゴリー: '仕事', メモ: '' }] };
        return Promise.all([封じる(k, 確かめの文), 封じる(k, JSON.stringify(本))]);
      }).then(function (x) {
        var f = { 反復: 反復, 塩: b64へ(塩), 確かめ: x[0], 本: x[1], 指: [] };
        return 口().作る(f).then(function (r) { f.版 = r.版; ふくろ = f; 読めた = true; 鍵 = k0; 最後 = Date.now(); a.value = ''; b.value = ''; 描く(); });
      }).catch(function (e) { 言.textContent = '作れなかったよ（' + (e && e.message || e) + '）'; });
    } });
    つなぎの札(中);
  }
  function 鍵の部屋() {
    要('div', 'is-石', 中, '🪨');
    var p = 部.欄(中, { 字: 'マスターパスワード', 型: 'password' });
    var 言 = 部.様子(中, '');
    function 開く() {
      var f = ふくろ; 言.textContent = '開けているよ…';
      鍵を作る(p.value, b64から(f.塩), f.反復 || 反復).then(function (k) {
        return 開ける(k, f.確かめ).then(function (t) {
          if (t !== 確かめの文 && t !== 古い確かめ) throw 0;
          return 開ける(k, f.本).then(function (s) { 鍵 = k; 本 = そろえる(JSON.parse(s)); 最後 = Date.now(); p.value = ''; 描く(); });
        });
      }).catch(function () { 言.textContent = 'ちがうみたい。もう一度ね'; p.value = ''; p.focus(); });
    }
    p.onkeydown = function (e) { if (e.key === 'Enter') 開く(); };
    部.ボタン(中, { 字: '開く', 絵: '🔓', 形: '送る', 押す: 開く });
    if (!本物か()) 部.ボタン(中, { 字: '見本の石ころを作り直す', 絵: '🧹', 形: '危', 押す: function (ev) {
      var b = ev.currentTarget; if (b.dataset.もう一度) { 見本の口.消す().then(function () { ふくろ = null; 描く(); }); } else { b.dataset.もう一度 = '1'; b.lastChild.textContent = 'もう一度押すと消すよ'; }
    } });
    つなぎの札(中);
  }
  function 種たち() { var s = {}; 本.項目.forEach(function (x) { if (x.カテゴリー) s[x.カテゴリー] = 1; }); return Object.keys(s).sort(); }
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
        if (選び !== 'すべて' && 選び !== '★' && x.カテゴリー !== 選び) return false;
        return !字 || [x.タイトル, x.ID, x.URL, x.メモ].join(' ').toLowerCase().indexOf(字) >= 0;
      }).sort(function (a, b) { return (b.星 ? 1 : 0) - (a.星 ? 1 : 0) || String(a.タイトル).localeCompare(String(b.タイトル), 'ja'); });
      if (!並.length) return 部.空(l, 字 ? '見つからなかったよ' : 'まだ何もないよ');
      並.forEach(function (x) { 部.行(l, { 絵: x.星 ? '★' : '🔑', 題: x.タイトル, 横: x.カテゴリー || '', 押す: function () { 見る(x.id); } }); });
    }
    札.選ぶ(種たち().indexOf(選び) >= 0 || 選び === '★' ? 選び : 'すべて');
  }
  function 見る(id) {
    var x = 番で(id)(本); if (!x) return 描く();
    中.innerHTML = '';
    var 上 = 部.帯(中);
    部.ボタン(上, { 字: '戻る', 絵: '←', 形: '戻る', 押す: 描く });
    部.ボタン(上, { 字: x.星 ? '★ お気に入り' : '☆ お気に入り', 形: '小', 押す: function () { var 星 = !x.星; 変える(function (b) { var y = 番で(id)(b); if (y) y.星 = 星; }).then(function () { 見る(id); }, function () { }); } });
    部.見出し(中, x.タイトル);
    var c = 部.カード(中, {});
    function 対(名, 値, 写せる, 隠す) {
      if (!値) return;
      var r = 要('div', '部-対', c); 要('span', '部-対の名', r, 名);
      var v = 要('span', '部-対の値', r, 隠す ? '●●●●●●●●' : 値);
      if (隠す) 部.ボタン(r, { 絵: '👁', 形: '小', 題: '見る', 押す: function () { v.textContent = v.textContent === 値 ? '●●●●●●●●' : 値; } });
      if (写せる) 部.ボタン(r, { 絵: '📋', 形: '小', 題: '写す', 押す: function () { 写す(値, 名); } });
    }
    対('ID', x.ID, true); 対('パスワード', x.パスワード, true, true); 対('URL', x.URL); 対('カテゴリー', x.カテゴリー); 対('メモ', x.メモ);
    var 下 = 部.帯(中);
    if (/^https:\/\//.test(x.URL || '')) 部.ボタン(下, { 字: 'サイトを開く', 絵: '🌐', 押す: function () { 道具.小窓.外で開く(x.URL); } });
    部.ボタン(下, { 字: '直す', 絵: '✏️', 押す: function () { 直す(x); } });
    部.ボタン(下, { 字: '消す', 絵: '🗑', 形: '危', 押す: function (ev) {
      var b = ev.currentTarget; if (!b.dataset.もう一度) { b.dataset.もう一度 = '1'; b.lastChild.textContent = 'もう一度押すと消すよ'; return; }
      変える(function (b2) { b2.項目 = b2.項目.filter(function (y) { return y.id !== id; }); }).then(描く, function () { });
    } });
  }
  function 直す(x) {
    中.innerHTML = '';
    var 新 = !x, id = x ? x.id : 'i' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); x = x || {};
    部.見出し(中, 新 ? '＋ 新しい項目' : '✏️ ' + x.タイトル);
    var 欄 = {
      タイトル: 部.欄(中, { 字: '名前', 値: x.タイトル }), ID: 部.欄(中, { 字: 'ID', 値: x.ID }),
      パスワード: 部.欄(中, { 字: 'パスワード', 型: 'password', 値: x.パスワード }),
      URL: 部.欄(中, { 字: 'URL', 型: 'url', 値: x.URL }), カテゴリー: 部.欄(中, { 字: 'カテゴリー', 値: x.カテゴリー }),
      メモ: 部.欄(中, { 字: 'メモ', 複数: true, 値: x.メモ })
    };
    部.ボタン(中, { 字: 'パスワードを作る', 絵: '🎲', 形: '小', 押す: function () { 欄.パスワード.value = 作る字(16); 欄.パスワード.type = 'text'; } });
    var 下 = 部.帯(中);
    部.ボタン(下, { 字: 'やめる', 押す: function () { 新 ? 描く() : 見る(id); } });
    部.ボタン(下, { 字: 'しまう', 絵: '🪨', 形: '送る', 押す: function () {
      if (!欄.タイトル.value.trim()) { 道具.知らせ.出す('名前を入れてね'); return; }
      var 値 = {}; Object.keys(欄).forEach(function (k) { 値[k] = 欄[k].value.trim(); });
      変える(function (b) {
        var y = 番で(id)(b); if (!y) { y = { id: id }; b.項目.push(y); }
        Object.keys(値).forEach(function (k) { y[k] = 値[k]; });
      }).then(function () { 道具.知らせ.出す('しまったよ'); 見る(id); }, function () { });
    } });
  }
  様を書く();
});
