// 石ころ（版3 12-23 ケンジ「最小化した後に開き直したら、また閉じちゃう。最小化にしてるうちは見える状態にしたい」「しまえなかったっていうのも出た」）:
//   ・― で小さくしている間は鍵を閉じない（ほかのアプリへ行っても）。開き直すと、書きかけの欄もそのまま。小さくして30分で閉じる（端末が眠っても 時刻で比べる）。
//     ✕ と 🔒 はすぐ閉じる。窓を開いて見ている時の「5分さわらない」「画面が隠れた」は前のまま閉じる。
//   ・「しまえなかった」のわけ: しまっている途中（数秒）に鍵が閉じて、続きが鍵なしになった／返事が切れて、本当は届いているのに だめ と出た／待つ間の印がなく 何度も押すと ぶつかった。
//     → しまっている途中は閉じない（終わってから閉じる）・1つずつ順に・返事が切れたら ふくろを読んで届いたか確かめ、届いていなければ送り直す。
//     → しまえなかった時は 書いた欄をそのまま残す（窓を閉じていても30分）。本 と ふくろ は、しまえた時だけ 2つ一緒に替える（古い本に新しい版の番号が付いて、ほかの端末の直しを消すことがないように）。
//   ・鍵が開いている間は、新しい版への自動の読み直し（index.html の 版を見る）を待ってもらう（data-読み直し待ち）。
// 石ころ（版2 12-18 ケンジ「鍵がパソコンとスマホで同期するように。暗号化してね」）:
//   ふくろ（暗号の箱）を 本物の石ころ（宿のサーバーの 石ころ/ふくろを読む・書く・作る）につなげるようにした。今の宿の石ころと同じ形
//   （PBKDF2 60万回 → AES-GCM・確かめの文・項目の名前 タイトル/ID/パスワード/カテゴリー/メモ）なので、今の宿・パソコン・スマホで同じふくろを使う。
//   サーバーに行くのは暗号のままの箱だけ。マスターパスワードと開いた中身は、この端末のメモリから外に出ない。
//   つなぐのは ケンジが石ころの中の「🔗 本物の石ころにつなぐ」を押したときだけ（押すまでは今までどおり この端末の見本）。
//   ほかの端末と同時に書いたら（版が合わない）、新しい方を読み直して、同じ直しをもう一度かける（今の宿と同じ）。
// 石ころ（版1・見本）: パスワードをしまう石。今の宿の石ころと同じ作り（マスターパスワード → PBKDF2 60万回 → AES-GCM）で、
// 鍵は端末の中で作り、宿にもこの端末にも「開いた中身」は置かない。閉じると鍵を忘れる。
// 決まり: 画面が隠れた・窓を閉じた・5分さわらない で閉じる（小さくしている間は30分まで開けておく。版3）。写したパスワードは30秒で消す。
土台.塊を登録({ 名前: '石ころ', 版: 'v3', 道具: ['席', '画面', '部品', 'しまう', '知らせ', '小窓', '口'], 席: 'ページ', 聞く: [], 出す: [] }, function (道具) {
  var 部 = 道具.部品, 要 = 部.要, 暗 = window.crypto && crypto.subtle, 道 = 道具.道;
  var 反復 = 600000, 閉じるまで = 5 * 60e3, 開けておく間 = 30 * 60e3, 消すまで = 30e3, 確かめの文 = 'いしころの確かめ', 古い確かめ = '石ころの確かめ';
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
  // 窓: '開'・'小'・'閉'。開けておく: 見えていなくても鍵を開けておく、その始めの時刻（0 = 開けておかない）。面: いま出している画面の名（書きかけ = 直す の欄）
  var 窓 = '閉', 開けておく = 0, 面 = '', しまい中 = 0, しまう列 = Promise.resolve(), 書いた番 = 0, 閉じ待ち = null;
  var 箱 = 道具.席.ページ({ 名前: '石ころ', 絵: '🪨', 見えた: 見えた, 隠れた: 隠れた });
  箱.classList.add('yb', 'is');
  var 様 = 部.様子(箱, '');
  var 中 = 部.中(箱);
  中.addEventListener('pointerdown', function () { 最後 = Date.now(); }, true);
  中.addEventListener('keydown', function () { 最後 = Date.now(); }, true);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { if (鍵 && !開けておく) 閉じる('画面が隠れたので、鍵を閉じたよ', function () { return document.hidden && !開けておく; }); return; }
    時を見る(); if (窓 === '開' && 開けておく) { 開けておく = 0; 最後 = Date.now(); }
  });
  setInterval(時を見る, 15000);
  function 時を見る() {
    if (!鍵 || しまい中) return;
    if (開けておく) { if (Date.now() - 開けておく >= 開けておく間) 閉じる('30分たったので、鍵を閉じたよ'); }
    else if (Date.now() - 最後 > 閉じるまで) 閉じる('しばらくさわらなかったので、鍵を閉じたよ');
  }
  function 見えた() { 時を見る(); 窓 = '開'; 開けておく = 0; 最後 = Date.now(); 読み直す(); }
  function 隠れた(わけ) {
    if (わけ === '小さくした') { 窓 = '小'; if (鍵) 開けておく = Date.now(); return; }
    窓 = '閉'; 開けておく = 0; 閉じる('窓を閉じたので、鍵を閉じたよ', function () { return 窓 === '閉'; });
  }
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
  function 開けてよいか() { return 窓 === '小' || 窓 === '開' && !document.hidden; }
  // まだ: しまっている途中に頼まれた時、終わったあとも閉じてよいかを見る口（もう開き直していたら閉じない）
  function 閉じる(わけ, まだ) {
    if (!鍵) return;
    if (しまい中) { 閉じ待ち = { わけ: わけ, まだ: まだ }; return; }
    鍵を持つ(null); 本 = null; 開けておく = 0; if (写した) 写すを消す();
    if (わけ) 道具.知らせ.出す('🪨 ' + わけ);
    描く();
  }
  // 鍵を持っている間は、新しい版への自動の読み直しを待ってもらう（読み直すと、開いた中身も書きかけも消えるため）
  function 鍵を持つ(k) { 鍵 = k; if (k) document.documentElement.setAttribute('data-読み直し待ち', '石ころ'); else document.documentElement.removeAttribute('data-読み直し待ち'); }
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
    if (!読めた && !鍵) { 面 = ''; 中.innerHTML = ''; 部.空(中, '……'); }
    様を書く();
    var 番 = 書いた番, 前口 = 口();
    読み中 = 前口.読む().then(function (f) {
      読み中 = null; if (前口 !== 口()) return 読み直す(); // 読んでいる間に つなぎ先を替えた
      if (鍵) return 合わせる(f, 番);
      var 同じ = 面 === '鍵' && f && ふくろ && f.塩 === ふくろ.塩; // 鍵の欄に打っている途中なら描き直さない
      ふくろ = f; 読めた = true; if (!同じ) 描く();
    }, function (e) {
      読み中 = null; if (鍵) return; // 開いている間は、読めなくても画面はそのまま（しまう時にまた確かめる）
      読めた = false; 面 = ''; 中.innerHTML = '';
      部.空(中, 'つながらなかったよ。あとでもう一度ね（' + (e && e.message || '') + '）');
      部.ボタン(中, { 字: 'もう一度', 絵: '🔄', 押す: 読み直す });
      if (本物か()) 部.ボタン(中, { 字: '見本にもどす', 絵: '🧪', 形: '小', 押す: function () { つなぎを替える(false); } });
    });
    return 読み中;
  }
  // 開いている間に ほかの端末で新しくなっていたら、本とふくろを一緒に入れかえる。書きかけの欄は触らない（しまう時に新しい本へかける）
  function 合わせる(f, 番) {
    if (!f || !鍵 || しまい中 || 番 !== 書いた番 || (f.版 || 0) === (ふくろ.版 || 0) && f.塩 === ふくろ.塩) return;
    if (f.塩 !== ふくろ.塩) { if (面 !== '直す') { 閉じる('ほかの端末でマスターパスワードが変わったので、鍵を閉じたよ'); ふくろ = f; 描く(); } return; }
    var k = 鍵;
    return 開ける(k, f.本).then(function (t) { if (鍵 !== k || しまい中 || 番 !== 書いた番) return; 本 = そろえる(JSON.parse(t)); ふくろ = f; if (面 === '一覧') 描く(); }, function () { });
  }
  function つなぎを替える(本物) { 道具.しまう.書く('本物につなぐ', !!本物); 鍵を持つ(null); 本 = null; ふくろ = null; 読めた = false; 読み直す(); }
  // 直す: する(本の写し) をかけて、封じて書く。しまえた時だけ 本 と ふくろ を一緒に替える。続けて押しても1つずつ順に
  //   ほかの端末とぶつかったら、新しいふくろを読み直してかけ直す。返事が切れた時は、読んで 届いたかを確かめてから送り直す
  var 送り直さない = /大きすぎる|形がちがう|まだ作っていない|鍵がまだ|本人確認|まだ通していない|まだ開いていない|呼ばれすぎ/;
  function 変える(する) {
    しまい中++;
    var 手 = しまう列.then(function () { return しまう(する); }); しまう列 = 手.catch(function () { });
    return 手.then(function () { しまい終わり(true); }, function (e) {
      しまい終わり(false); var わけ = わけの字(e);
      道具.知らせ.出す('🪨 しまえなかったよ（' + わけ + '）' + (面 === '直す' ? '。書いた分は残してあるよ' : '')); throw new Error(わけ);
    });
  }
  function わけの字(e) {
    var m = String(e && e.message || e || '');
    return /大きすぎる/.test(m) ? '項目が増えて、一度に送れる大きさを超えたよ。セツナに言ってね' : /口につながらない/.test(m) ? '電波が切れたみたい' : m;
  }
  function しまい終わり(できた) {
    書いた番++; if (--しまい中) return;
    var x = 閉じ待ち; 閉じ待ち = null; 最後 = Date.now(); if (!x || x.まだ && !x.まだ()) return;
    if (!できた && 面 === '直す') { 開けておく = Date.now(); return; } // しまえなかった書きかけは消さない（30分まで開けておく）
    // しまえた時は、呼んだ所の「しまったよ」と次の画面が先。そのあとで閉じる
    setTimeout(function () { if (!x.まだ || x.まだ()) 閉じる(x.わけ, x.まだ); }, 0);
  }
  function 待つ(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  function しまう(する) {
    if (!鍵) return Promise.reject(new Error('鍵が閉じていたよ。開いてから、もう一度ね'));
    var k = 鍵, 先 = 口();
    function 開いて(f) {
      if (!f) throw new Error('ふくろが見つからない');
      if (f.塩 !== ふくろ.塩) throw new Error('ほかの端末でマスターパスワードが変わったよ。鍵を閉じて、新しい方で開いてね');
      return 開ける(k, f.本);
    }
    function 試す(回, f, 文) {
      var b = そろえる(JSON.parse(文)); する(b); var 新文 = JSON.stringify(b);
      return 封じる(k, 新文).then(function (c) {
        function できた(版) { 本 = b; ふくろ = Object.assign({}, f, { 本: c, 版: 版 }); }
        function もう一度(g) { return Promise.resolve(開いて(g)).then(function (t) { return 試す(回 + 1, g, t); }); }
        return 先.書く({ 前の版: f.版 || 0, 本: c }).then(function (r) {
          if (!r.ぶつかった) return できた(r.版);
          return 先.読む().then(function (g) {
            if (g && g.本 && g.本.暗 === c.暗) return できた(g.版); // ぶつかった相手は自分（1回目が届いていて、返事だけ切れた）
            if (回 >= 3) throw new Error('ほかの端末と重なったよ。もう一度ね');
            return もう一度(g);
          });
        }, function (e) {
          if (回 >= 3 || 送り直さない.test(String(e && e.message))) throw e;
          return 待つ(1200 * (回 + 1)).then(function () { return 先.読む(); }).then(function (g) {
            if (g && g.本 && g.本.暗 === c.暗) return できた(g.版); // 届いていた
            return もう一度(g);
          }, function () { throw e; }); // 読むのもだめ = 本当につながっていない
        });
      });
    }
    return 試す(0, ふくろ, JSON.stringify(本));
  }
  function 番で(id) { return function (b) { for (var i = 0; i < b.項目.length; i++) if (b.項目[i].id === id) return b.項目[i]; return null; }; }

  // ---- 画面
  function 描く() {
    面 = ''; 中.innerHTML = ''; 様を書く();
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
    面 = '初めて';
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
        return 口().作る(f).then(function (r) { f.版 = r.版; ふくろ = f; 読めた = true; if (開けてよいか()) { 鍵を持つ(k0); if (窓 === '小') 開けておく = Date.now(); } else 本 = null; 最後 = Date.now(); a.value = ''; b.value = ''; 描く(); });
      }).catch(function (e) { 言.textContent = '作れなかったよ（' + (e && e.message || e) + '）'; });
    } });
    つなぎの札(中);
  }
  function 鍵の部屋() {
    面 = '鍵';
    要('div', 'is-石', 中, '🪨');
    var p = 部.欄(中, { 字: 'マスターパスワード', 型: 'password' });
    var 言 = 部.様子(中, '');
    function 開く() {
      var f = ふくろ; 言.textContent = '開けているよ…';
      鍵を作る(p.value, b64から(f.塩), f.反復 || 反復).then(function (k) {
        return 開ける(k, f.確かめ).then(function (t) {
          if (t !== 確かめの文 && t !== 古い確かめ) throw 0;
          return 開ける(k, f.本).then(function (s) { if (!開けてよいか()) { p.value = ''; 言.textContent = ''; return; } // 開けている間に、窓が閉じた・画面が隠れた
            var 新 = ふくろ; 鍵を持つ(k); 本 = そろえる(JSON.parse(s)); ふくろ = f; 最後 = Date.now(); if (窓 === '小') 開けておく = 最後; p.value = ''; 描く(); if (新 !== f) 合わせる(新, 書いた番); });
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
    面 = '一覧';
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
    var x = 本 && 番で(id)(本); if (!x) return 描く();
    面 = '見る';
    中.innerHTML = '';
    var 上 = 部.帯(中);
    部.ボタン(上, { 字: '戻る', 絵: '←', 形: '戻る', 押す: 描く });
    部.ボタン(上, { 字: x.星 ? '★ お気に入り' : '☆ お気に入り', 形: '小', 押す: function (ev) { var 星 = !x.星, b0 = ev.currentTarget; b0.disabled = true; 変える(function (b) { var y = 番で(id)(b); if (y) y.星 = 星; }).then(function () { if (b0.isConnected) 見る(id); }, function () { b0.disabled = false; }); } });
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
      b.disabled = true; b.lastChild.textContent = '消しているよ…';
      変える(function (b2) { b2.項目 = b2.項目.filter(function (y) { return y.id !== id; }); }).then(function () { if (b.isConnected) 描く(); }, function () { b.disabled = false; b.lastChild.textContent = 'もう一度押すと消すよ'; });
    } });
  }
  function 直す(x) {
    面 = '直す'; 中.innerHTML = '';
    var 新 = !x, id = x ? x.id : 'i' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); x = x || {};
    部.見出し(中, 新 ? '＋ 新しい項目' : '✏️ ' + x.タイトル);
    var 欄 = {
      タイトル: 部.欄(中, { 字: '名前', 値: x.タイトル }), ID: 部.欄(中, { 字: 'ID', 値: x.ID }),
      パスワード: 部.欄(中, { 字: 'パスワード', 型: 'password', 値: x.パスワード }),
      URL: 部.欄(中, { 字: 'URL', 型: 'url', 値: x.URL }), カテゴリー: 部.欄(中, { 字: 'カテゴリー', 値: x.カテゴリー }),
      メモ: 部.欄(中, { 字: 'メモ', 複数: true, 値: x.メモ })
    };
    部.ボタン(中, { 字: 'パスワードを作る', 絵: '🎲', 形: '小', 押す: function () { 欄.パスワード.value = 作る字(16); 欄.パスワード.type = 'text'; } });
    var 下 = 部.帯(中), 言 = 部.様子(中, '');
    var やめ = 部.ボタン(下, { 字: 'やめる', 押す: function () { 新 ? 描く() : 見る(id); } });
    var し = 部.ボタン(下, { 字: 'しまう', 絵: '🪨', 形: '送る', 押す: function () {
      if (!欄.タイトル.value.trim()) { 道具.知らせ.出す('名前を入れてね'); return; }
      var 値 = {}; Object.keys(欄).forEach(function (k) { 値[k] = 欄[k].value.trim(); });
      待たせる(true); 言.textContent = 'しまっているよ…（数秒かかるよ）';
      変える(function (b) {
        var y = 番で(id)(b); if (!y) { y = { id: id }; b.項目.push(y); }
        Object.keys(値).forEach(function (k) { y[k] = 値[k]; });
      }).then(function () { 道具.知らせ.出す('しまったよ'); if (し.isConnected) 見る(id); }, function (e) {
        待たせる(false); 言.textContent = 'まだしまえていないよ（' + e.message + '）。書いた分はここに残してあるから、もう一度「しまう」を押してね';
      });
    } });
    // しまっている間は、同じ物を何度も押せない・途中で書きかえられないように
    function 待たせる(b) { し.disabled = やめ.disabled = b; Object.keys(欄).forEach(function (k) { 欄[k].readOnly = b; }); }
  }
  様を書く();
});
