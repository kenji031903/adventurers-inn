// 石ころ（版7 12-23 ケンジ「マスターパスワードのところ、指紋認証かパターン認証を」）: 小窓の中でも 指紋で開ける（小窓アプリ v3.4 から。古い小窓ではパターンのまま）。
// 石ころ（版6 12-23 ケンジ「石ころ開く速さもうちょっとだけ速くしたいかも」）: 長かったのは 鍵の計算（約0.3秒）でも描く時間でもなく、押してから箱（暗号のまま）を宿へ取りに行く往復（数秒）。
//   ・宿を開いて落ち着いたら、箱を裏で先に取っておく（メモリの中だけ。端末にはしまわない）。押した時は待たずに鍵の画面、新しい箱はそのあと裏で確かめて入れかえる（打っている字は消さない）。
//   ・まだ取れていない時に押しても、前に箱を見た端末なら 鍵の画面を先に出す。打ち終わる方が早ければ、箱が着きしだい開ける。
//   ・手元の箱が古くて（ほかの端末でパスワードを替えた）開かない時は、新しい箱を待ってもう一度試す。PBKDF2 の回数は変えていない。
// 石ころ（版5 続き ケンジ「見本の石ころに戻すっていうボタンはなくていい」）: 本物につないだら見本へ戻す入口は出さない。登録がまだの端末には、一覧と鍵の画面に 指紋・パターンの登録への案内を出す。
// 石ころ（版5 12-23 ケンジ「しまえなかったっていうのも出た」の続き）: しまえなかった書きかけは、そのあと ✕・画面が隠れた・時間切れ で鍵が閉じても失わない。
//   閉じる時に 欄の字を その鍵で封じて（暗号のまま メモリの中だけ。端末にも宿にも書かない）、次に鍵で開いた時に 同じ欄を出す。大きい分（1回2万字ごえ）は 門が新しい口へ回す（yado-hibi.js の 大きい時だけ）。
// 石ころ（版4 12-23 ケンジ「別の認証方法を足したいな。毎回パスワードよりかは…指紋無理なら、パターンとかそういう系がいいかも」）: 開け方を2つ足した。マスターパスワードは いつでも使える。
//   ・指紋（WebAuthn の PRF。前の宿の石ころ v10 と同じ形）: 端末の指紋が出す秘密で 鍵を包み、包んだ物だけを ふくろの 指 に預ける（サーバーの 指を預ける・指を外す）。登録した端末だけにボタンが出る。
//   ・パターン（3×3・5つ以上）: 包んだ鍵は この端末だけ。宿のサーバーには置かない（組み合わせが少なく、総当たりされるため）。
//     包みは二重: パターンから作った鍵（PBKDF2 60万回）＋ この端末から取り出せない鍵（IndexedDB の CryptoKey）。先に回数を減らしてから試し、5回ちがったら包みごと消す。
//   ・登録には マスターパスワードが要る（開いた鍵は取り出せない形で持っているため）。生の鍵は包んだらすぐ 0 で消す。塩が変わった（パスワードを替えた）ら、どちらも登録し直し。
//   ・小窓（WebView）には WebAuthn が無いので、小窓アプリの指紋を借りる（12-23。古い小窓では パターンだけ）。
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
土台.塊を登録({ 名前: '石ころ', 版: 'v9', 道具: ['席', '画面', '部品', 'しまう', '知らせ', '小窓', '口'], 席: 'ページ', 聞く: [], 出す: [] }, function (道具) {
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
    指を預ける: function (x) { return 見本の指(function (指) { return 指.filter(function (y) { return y.id !== x.id; }).concat([x]).slice(-6); }); },
    指を外す: function (x) { return 見本の指(function (指) { return 指.filter(function (y) { return y.id !== x.id; }); }); },
    消す: function () { 道具.しまう.書く('見本のふくろ', null); return Promise.resolve(); }
  };
  function 見本の指(する) { var f = 道具.しまう.読む('見本のふくろ', null); if (!f) return Promise.reject(new Error('ふくろがないよ')); f.指 = する(f.指 || []); 道具.しまう.書く('見本のふくろ', f); return Promise.resolve({ 数: f.指.length }); }
  var 本物の口 = {
    読む: function () { return 道具.口.呼ぶ(道.ふくろを読む, {}).then(function (r) { if (r && r.無) throw new Error(r.わけ || '読めなかった'); return r && r.有 ? r.ふくろ : null; }); },
    作る: function (f) { return 道具.口.呼ぶ(道.ふくろを作る, { 反復: f.反復, 塩: f.塩, 確かめ: f.確かめ, 本: f.本 }).then(function (r) { if (r && r.無) throw new Error(r.わけ || '作れなかった'); return { 版: r && r.版 || 1 }; }); },
    書く: function (x) { return 道具.口.呼ぶ(道.ふくろを書く, { 前の版: x.前の版, 本: x.本 }).then(function (r) { if (r && r.無) throw new Error(r.わけ || '書けなかった'); return r && r.ぶつかった ? { ぶつかった: true } : { 版: r && r.版 || x.前の版 + 1 }; }); },
    指を預ける: function (x) { return 道具.口.呼ぶ(道.指を預ける, x).then(function (r) { if (r && r.無) throw new Error(r.わけ || '預けられなかった'); return r; }); },
    指を外す: function (x) { return 道具.口.呼ぶ(道.指を外す, { id: x.id }).then(function (r) { if (r && r.無) throw new Error(r.わけ || '外せなかった'); return r; }); }
  };
  function 本物か() { return 道具.しまう.読む('本物につなぐ', false) === true; }
  function 口() { return 本物か() ? 本物の口 : 見本の口; }
  var 鍵 = null, 本 = null, ふくろ = null, 読めた = false, 読み中 = null, 最後 = 0, 選び = 'すべて', 探す字 = '', 写した = null;
  // 窓: '開'・'小'・'閉'。開けておく: 見えていなくても鍵を開けておく、その始めの時刻（0 = 開けておかない）。面: いま出している画面の名（書きかけ = 直す の欄）
  var 窓 = '閉', 開けておく = 0, 面 = '', しまい中 = 0, しまう列 = Promise.resolve(), 書いた番 = 0, 閉じ待ち = null;
  // 書き残り: しまえなかった欄の字を取る口（直す の画面が出ている間だけ）。封じた残り: 鍵を閉じる時に その鍵で封じた物 { 塩, 箱 }
  var 書き残り = null, 封じた残り = null, 次は開け方 = false, 鍵の札 = null; // 鍵の札: 出している鍵の画面の { 印, 欄, 言う, 開け中 }。次は開け方: 鍵の画面で「指紋・パターンで開けるようにする」を押した。開いたら すぐ登録の画面へ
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
    if (わけ === '戻った') { 窓 = '戻'; 最後 = Date.now(); return; } // ‹・払って戻った: 進んで帰れるように、鍵はそのまま（5分・画面が隠れたら 今までどおり閉じる）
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
  function 開けてよいか() { return 窓 === '小' || (窓 === '開' || 窓 === '戻') && !document.hidden; }
  // まだ: しまっている途中に頼まれた時、終わったあとも閉じてよいかを見る口（もう開き直していたら閉じない）
  function 閉じる(わけ, まだ) {
    if (!鍵) return;
    if (しまい中) { 閉じ待ち = { わけ: わけ, まだ: まだ }; return; }
    var 残 = 面 === '直す' && 書き残り ? JSON.stringify(書き残り()) : ''; if (残) { 封じた残り = { 塩: ふくろ.塩, 箱: 封じる(鍵, 残) }; 封じた残り.箱.catch(function () { }); }
    鍵を持つ(null); 本 = null; 開けておく = 0; if (写した) 写すを消す();
    if (わけ) 道具.知らせ.出す('🪨 ' + わけ + (残 ? '。しまえなかった分は、次に開いた時に出すね' : ''));
    描く();
  }
  // 鍵を持っている間は、新しい版への自動の読み直しを待ってもらう（読み直すと、開いた中身も書きかけも消えるため）
  function 鍵を持つ(k) { 鍵 = k; if (k || 封じた残り) document.documentElement.setAttribute('data-読み直し待ち', '石ころ'); else document.documentElement.removeAttribute('data-読み直し待ち'); }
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
  // 箱がまだ手元に無くても 鍵の画面を先に出してよいか（この端末で 本物の箱を見たことがある）
  function 箱の印() { if (本物か() && 道具.しまう.読む('箱を見た', false) !== !!ふくろ) 道具.しまう.書く('箱を見た', !!ふくろ); }
  function 仮で出せる() { return 本物か() && !!暗 && (道具.しまう.読む('箱を見た', false) === true || !!道具.しまう.読む(所('絵がら'), null)); }
  function 読み直す() {
    if (!読めた && !鍵 && 面 !== '鍵') { if (仮で出せる()) { ふくろ = null; 中.innerHTML = ''; 鍵の部屋(); } else { 面 = ''; 中.innerHTML = ''; 部.空(中, '……'); } }
    if (読み中) return 読み中;
    様を書く();
    var 番 = 書いた番, 前口 = 口();
    読み中 = 前口.読む().then(function (f) {
      読み中 = null; if (前口 !== 口()) return 読み直す(); // 読んでいる間に つなぎ先を替えた
      if (鍵) return 合わせる(f, 番);
      ふくろ = f; 読めた = true; 箱の印();
      if (面 !== '鍵' || !f) return 描く();
      鍵を描き直す();
    }, function (e) {
      読み中 = null; if (鍵) return; // 開いている間は、読めなくても画面はそのまま（しまう時にまた確かめる）
      var わけ = 'つながらなかったよ。あとでもう一度ね（' + (e && e.message || '') + '）';
      if (面 === '鍵' && 鍵の札) { if (!読めた && !鍵の札.開け中) 鍵の札.言う(わけ); return; } // 鍵の画面と打っている字は残す。「開く」を押すと また取りに行く
      読めた = false; 面 = ''; 中.innerHTML = '';
      部.空(中, わけ);
      部.ボタン(中, { 字: 'もう一度', 絵: '🔄', 押す: 読み直す });
    });
    return 読み中;
  }
  // 手元の箱。まだ無ければ、着くのを待つ（着いていなければ取りに行く）
  function 箱を待つ() {
    if (読めた && ふくろ) return Promise.resolve(ふくろ);
    return Promise.resolve(読み直す()).then(function () { if (!読めた || !ふくろ) throw 前に出す('つながらなかったよ。もう一度ね'); return ふくろ; });
  }
  function 前に出す(t) { var e = new Error(t); e.つながり = true; return e; }
  // 新しい箱が着いた時: 出ている物（指紋・パターンの有無と案内）が変わる時だけ描き直し、打っている字は移す。開けている途中なら、終わってから
  function 鍵の印() { var a = この端末の指(), b = パターン.読む(); return JSON.stringify([a.ids, a.わけ, b.有, b.わけ || '']); }
  function 鍵を描き直す() {
    var x = 鍵の札; if (!x || x.開け中) return; if (x.印 === 鍵の印()) return;
    var 字 = x.欄.value, 今 = document.activeElement === x.欄, 始 = x.欄.selectionStart, 終 = x.欄.selectionEnd;
    描く(); if (!鍵の札 || !字 && !今) return;
    鍵の札.欄.value = 字; if (今) { 鍵の札.欄.focus({ preventScroll: true }); try { 鍵の札.欄.setSelectionRange(始, 終); } catch (e) { } }
  }
  // 開いている間に ほかの端末で新しくなっていたら、本とふくろを一緒に入れかえる。書きかけの欄は触らない（しまう時に新しい本へかける）
  function 合わせる(f, 番) {
    if (!f || !鍵 || しまい中 || 番 !== 書いた番 || (f.版 || 0) === (ふくろ.版 || 0) && f.塩 === ふくろ.塩) return;
    if (f.塩 !== ふくろ.塩) { if (面 !== '直す') { 閉じる('ほかの端末でマスターパスワードが変わったので、鍵を閉じたよ'); ふくろ = f; 描く(); } return; }
    var k = 鍵;
    return 開ける(k, f.本).then(function (t) { if (鍵 !== k || しまい中 || 番 !== 書いた番) return; 本 = そろえる(JSON.parse(t)); ふくろ = f; if (面 === '一覧') 描く(); }, function () { });
  }
  function つなぎを替える(本物) { 封じた残り = null; 道具.しまう.書く('本物につなぐ', !!本物); 鍵を持つ(null); 本 = null; ふくろ = null; 読めた = false; 面 = ''; 鍵の札 = null; 読み直す(); }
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
    if (本物か()) return; // 一度つないだら 見本へは戻さない（ケンジ 12-23「見本の石ころに戻すっていうボタンはなくていい」）
    部.ボタン(親, { 字: '本物の石ころにつなぐ（パソコンとスマホで同じ中身）', 絵: '🔗', 形: '小', 押す: function (ev) {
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
        return 口().作る(f).then(function (r) { f.版 = r.版; ふくろ = f; 読めた = true; 箱の印(); if (開けてよいか()) { 鍵を持つ(k0); if (窓 === '小') 開けておく = Date.now(); } else 本 = null; 最後 = Date.now(); a.value = ''; b.value = ''; 描く(); });
      }).catch(function (e) { 言.textContent = '作れなかったよ（' + (e && e.message || e) + '）'; });
    } });
    つなぎの札(中);
  }
  function 鍵の部屋() {
    面 = '鍵';
    要('div', 'is-石', 中, '🪨');
    var 指 = この端末の指(), 絵 = パターン.読む(), 言 = 部.様子(中, 指.わけ || 絵.わけ || '');
    var 札 = 鍵の札 = { 印: JSON.stringify([指.ids, 指.わけ, 絵.有, 絵.わけ || '']), 欄: null, 言う: だめ, 開け中: 0 };
    // 開けている間は 画面を描き直さない。終わったら、待たせていた描き直しをする
    function 開けて(p) { 札.開け中++; var 終 = function () { 札.開け中--; if (鍵の札 === 札 && 面 === '鍵' && 読めた && ふくろ) { var t = 言.textContent; 鍵を描き直す(); if (鍵の札 !== 札) 鍵の札.言う(t); } }; return p.then(終, 終); }
    function 待ちの字() { だめ(読めた ? '開けているよ…' : '開けているよ…（宿から箱を取っているところ）'); }
    function 開いた(k, f, 文) { 窓を開ける(k, f, 文); }
    function だめ(わけ) { 言.textContent = わけ; }
    if (指.ids.length) 部.ボタン(中, { 字: '指紋で開く', 絵: '👆', 形: '送る', 押す: function (ev) {
      var f, b = ev.currentTarget; b.disabled = true; だめ('指紋を確かめているよ…');
      開けて(指紋.値(指.ids).then(function (x) { if (!読めた) 待ちの字(); return 箱を待つ().then(function (g) { f = g; return x; }); }).then(function (x) {
        var 使 = (f.指 || []).filter(function (y) { return y.id === x.id; })[0]; if (!使) throw new Error('この指紋は預けていないよ');
        return 指紋.鍵(x.値).then(function (w) { return 開ける生(w, 使); });
      }).then(使う鍵).then(function (k) { return 見えるまで().then(function () { return 中を開ける(k, f, 開いた); }); }).catch(function (e) { b.disabled = false; だめ('指紋では開けなかったよ（' + 指紋.わけ(e) + '）。下のマスターパスワードでも開けるよ'); }));
    } });
    if (絵.有) {
      要('div', 'is-案内', 中, 'パターンをなぞって開く');
      var 板 = 絵がらの板(中, function (並) {
        var f; 板.止める(true); 待ちの字();
        開けて(箱を待つ().then(function (g) { f = g; return パターン.開く(並); }).then(function (生) { return 使う鍵(生); }).then(function (k) { return 中を開ける(k, f, 開いた); }).catch(function (e) {
          板.止める(false); だめ(e && e.message || 'ちがうみたい'); if (e && e.消えた) { var t = e.message; 描く(); var y = 中.querySelector('.部-様子'); if (y) y.textContent = t; }
        }));
      });
    }
    var p = 部.欄(中, { 字: 'マスターパスワード', 型: 'password' });
    札.欄 = p;
    function 試す(字, f, できた) {
      return 鍵を作る(字, b64から(f.塩), f.反復 || 反復).then(function (k) { return 中を開ける(k, f, できた); }).catch(function (e) {
        // 手元の箱が古いだけかもしれない: 新しい箱を待って、塩が変わっていたら もう一度
        return Promise.resolve(読み中).then(function () { if (鍵 || !ふくろ || ふくろ.塩 === f.塩) throw e; return 試す(字, ふくろ, できた); });
      });
    }
    function 開く() {
      if (札.開け中) return; 待ちの字();
      var 字 = p.value; 開けて(箱を待つ().then(function (f) { return 試す(字, f, function (k, f, 文) { p.value = ''; 開いた(k, f, 文); if (次は開け方) { 次は開け方 = false; if (鍵 === k && 面 === '一覧') 開け方(字); } }); })
        .catch(function (e) { if (e && e.つながり) { だめ(e.message); return; } だめ('ちがうみたい。もう一度ね'); p.value = ''; p.focus(); }));
    }
    p.onkeydown = function (e) { if (e.key === 'Enter') 開く(); };
    部.ボタン(中, { 字: '開く', 絵: '🔓', 形: 指.ids.length ? '普' : '送る', 押す: 開く });
    if (!指.ids.length && !絵.有) { 部.ボタン(要('div', 'is-案内', 中), { 字: '指紋・パターンで開けるようにする', 形: '小', 絵: '👆', 押す: function () { 次は開け方 = true; だめ('先にマスターパスワードで1回開けてね。開いたら、すぐ登録の画面を出すよ'); p.focus(); } }); }
    if (!本物か()) 部.ボタン(中, { 字: '見本の石ころを作り直す', 絵: '🧹', 形: '危', 押す: function (ev) {
      var b = ev.currentTarget; if (b.dataset.もう一度) { 見本の口.消す().then(function () { ふくろ = null; 描く(); }); } else { b.dataset.もう一度 = '1'; b.lastChild.textContent = 'もう一度押すと消すよ'; }
    } });
    つなぎの札(中);
  }
  // どの開け方でも、確かめの文 → 本 の順に開ける。ちがう鍵なら だめ になる
  function 中を開ける(k, f, できた) {
    return 開ける(k, f.確かめ).then(function (t) {
      if (t !== 確かめの文 && t !== 古い確かめ) throw new Error('ちがうみたい');
      return 開ける(k, f.本).then(function (s) { できた(k, f, s); });
    });
  }
  function 窓を開ける(k, f, 文) {
    if (鍵) return;
    if (!開けてよいか()) { if (面 === '鍵') 描く(); return; } // 開けている間に、窓が閉じた・画面が隠れた
    var 新 = ふくろ; 鍵を持つ(k); 本 = そろえる(JSON.parse(文)); ふくろ = f; 最後 = Date.now(); if (窓 === '小') 開けておく = 最後; 描く(); 残りを出す(k, f); if (新 !== f) 合わせる(新, 書いた番);
  }
  // しまえなかった書きかけを、同じ鍵で開けて 欄に戻す。開ける前にまた閉じたら、封じたまま持っておく
  function 残りを出す(k, f) {
    var z = 封じた残り; if (!z) return; 封じた残り = null; if (z.塩 !== f.塩) return;
    z.箱.then(function (c) { return 開ける(k, c); }).then(function (t) {
      if (鍵 !== k) { 封じた残り = z; 鍵を持つ(鍵); return; }
      if (面 === '直す') return; var v = JSON.parse(t); 直す(番で(v.id)(本), v);
    }, function () { 道具.知らせ.出す('🪨 しまえなかった分を戻せなかったよ'); });
  }
  // 指紋の札が宿の上に出ている間は「画面が隠れた」になる端末がある。もどるまで少し待つ
  function 見えるまで() { return new Promise(function (ok) { var 始 = Date.now(); (function 見る() { if (!document.hidden || Date.now() - 始 > 4000) ok(); else setTimeout(見る, 100); })(); }); }

  // ---- 開け方（版4）: 指紋・パターン
  function 生の鍵(マスター, 塩, 回) { return 暗.importKey('raw', new TextEncoder().encode(マスター), 'PBKDF2', false, ['deriveBits']).then(function (元) { return 暗.deriveBits({ name: 'PBKDF2', salt: 塩, iterations: 回, hash: 'SHA-256' }, 元, 256); }).then(function (b) { return new Uint8Array(b); }); }
  function 使う鍵(生) { return 暗.importKey('raw', 生, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']).then(function (k) { 生.fill(0); return k; }); }
  function 封じる生(k, 生) { var iv = crypto.getRandomValues(new Uint8Array(12)); return 暗.encrypt({ name: 'AES-GCM', iv: iv }, k, 生).then(function (c) { return { iv: b64へ(iv), 暗: b64へ(c) }; }); }
  function 開ける生(k, x) { return 暗.decrypt({ name: 'AES-GCM', iv: b64から(x.iv) }, k, b64から(x.暗)).then(function (b) { return new Uint8Array(b); }); }
  function 所(名) { return 名 + (本物か() ? '-本物' : '-見本'); }
  function この端末の指() {
    var 覚 = 道具.しまう.読む(所('この端末の指'), []) || [], 有 = (ふくろ && ふくろ.指 || []).map(function (x) { return x.id; }), ids = 覚.filter(function (id) { return 有.indexOf(id) >= 0; });
    if (!ふくろ) return { ids: 指紋.ある() ? 覚 : [], わけ: '' }; // 箱がまだ着いていない
    if (覚.length && !ids.length) { 道具.しまう.書く(所('この端末の指'), []); return { ids: [], わけ: '指紋は登録し直しになったよ（パスワードが変わったか、外したため）' }; }
    return { ids: 指紋.ある() ? ids : [], わけ: '' };
  }
  var 指紋 = (function () {
    var PRFの塩 = new TextEncoder().encode('ishikoro-prf-v1');
    // 小窓の中（12-23）: WebView には WebAuthn が無いので、小窓アプリの指紋を借りる（道具.小窓.指紋。秘密は端末の安全な所の中だけ）。あとの包み方は同じ
    function 小窓の様子() { return String(道具.小窓.指紋の様子() || ''); }
    function 小窓の物(id) { return /^kb_/.test(id); }
    function ある() { return 小窓の様子() === 'ok' || !!(window.PublicKeyCredential && navigator.credentials && navigator.credentials.create && navigator.credentials.get); }
    function 使えるか() { if (小窓の様子() === 'ok') return Promise.resolve(true); try { return ある() && PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable ? PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable().then(function (v) { return v === true; }, function () { return false; }) : Promise.resolve(false); } catch (e) { return Promise.resolve(false); } }
    function 名へ(buf) { return b64へ(buf).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
    function 名から(s) { return b64から(s.replace(/-/g, '+').replace(/_/g, '/')); }
    function 値(ids) {
      if (小窓の様子() === 'ok') { var 小 = ids.filter(小窓の物)[0]; if (!小) return Promise.reject(new Error('この小窓では登録していないよ')); return 道具.小窓.指紋(false, 小).catch(function (e) { if (e.消えた) 道具.しまう.書く(所('この端末の指'), []); throw e; }); }
      return navigator.credentials.get({ publicKey: { challenge: crypto.getRandomValues(new Uint8Array(32)), allowCredentials: ids.map(function (id) { return { type: 'public-key', id: 名から(id), transports: ['internal'] }; }), userVerification: 'required', timeout: 60000, extensions: { prf: { eval: { first: PRFの塩 } } } } }).then(function (c) {
        var e = c.getClientExtensionResults(), v = e.prf && e.prf.results && e.prf.results.first; if (!v) throw new Error('対応していない'); return { id: 名へ(c.rawId), 値: v };
      });
    }
    function 作る(名) {
      if (小窓の様子() === 'ok') return 道具.小窓.指紋(true, 'kb_' + 名へ(crypto.getRandomValues(new Uint8Array(18))));
      return navigator.credentials.create({ publicKey: { challenge: crypto.getRandomValues(new Uint8Array(32)), rp: { name: '冒険者の宿' }, user: { id: crypto.getRandomValues(new Uint8Array(16)), name: '石ころ（' + 名 + '）', displayName: '石ころ（' + 名 + '）' },
        pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }], authenticatorSelection: { authenticatorAttachment: 'platform', residentKey: 'preferred', userVerification: 'required' }, timeout: 60000, extensions: { prf: { eval: { first: PRFの塩 } } } } }).then(function (c) {
        var p = c.getClientExtensionResults().prf, id = 名へ(c.rawId); if (!p || !(p.enabled || p.results)) throw new Error('対応していない');
        return p.results && p.results.first ? { id: id, 値: p.results.first } : 値([id]); // 登録の時に値を出さない端末は、もう1回 指を当ててもらう
      });
    }
    function 鍵(v) { return 暗.importKey('raw', v, 'HKDF', false, ['deriveKey']).then(function (元) { return 暗.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt: new Uint8Array(32), info: new TextEncoder().encode('ishikoro-wrap') }, 元, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']); }); }
    function わけ(e) { var n = e && e.name; return n === 'NotAllowedError' ? 'やめたか、時間がたったみたい' : n === 'InvalidStateError' ? 'もう登録してあるよ' : /対応していない/.test(e && e.message) || n === 'NotSupportedError' ? 'この端末の指紋は、鍵を開ける形に対応していない。パターンを使ってね' : String(e && e.message || e || ''); }
    function 忘れさせる(id) { if (小窓の物(id)) { 道具.小窓.指紋を忘れる(id); return; } try { if (PublicKeyCredential.signalUnknownCredential) PublicKeyCredential.signalUnknownCredential({ rpId: location.hostname, credentialId: id }).catch(function () { }); } catch (e) { } }
    return { ある: ある, 使えるか: 使えるか, 値: 値, 作る: 作る, 鍵: 鍵, わけ: わけ, 忘れさせる: 忘れさせる, 小窓の様子: 小窓の様子 };
  })();
  var パターン = (function () {
    var 回数 = 5, 少なくとも = 5;
    function 棚(する) { // この端末から取り出せない鍵の置き場
      return new Promise(function (ok, ng) {
        var q = indexedDB.open('ishikoro-kagi', 1); q.onupgradeneeded = function () { q.result.createObjectStore('鍵'); }; q.onerror = function () { ng(q.error); };
        q.onsuccess = function () { var d = q.result, t = d.transaction('鍵', 'readwrite'), r = する(t.objectStore('鍵')); t.oncomplete = function () { d.close(); ok(r && r.result); }; t.onerror = t.onabort = function () { d.close(); ng(t.error); }; };
      });
    }
    function 消す() { var 名 = 所('絵がら'); 道具.しまう.書く(名, null); return 棚(function (s) { return s.delete(名); }).catch(function () { }); }
    function 読む() {
      var x = 道具.しまう.読む(所('絵がら'), null); if (!x) return { 有: false };
      if (ふくろ && x.塩 !== ふくろ.塩) { 消す(); return { 有: false, わけ: 'マスターパスワードが変わったので、パターンは登録し直してね' }; }
      if (!(x.残り > 0)) { 消す(); return { 有: false }; }
      return { 有: true, 中: x };
    }
    function 絵の鍵(並, 塩, 回) { return 鍵を作る('絵がら:' + 並.join('-'), 塩, 回); }
    function 登録(並, 生) {
      var 名 = 所('絵がら'), 塩 = crypto.getRandomValues(new Uint8Array(16)), 元の塩 = ふくろ.塩;
      return 暗.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']).then(function (端) {
        return 棚(function (s) { return s.put(端, 名); }).then(function () { return 絵の鍵(並, 塩, 反復); }).then(function (k) { return 封じる生(k, 生); }).then(function (内) { return 封じる(端, JSON.stringify(内)); });
      }).then(function (外) {
        生.fill(0); 道具.しまう.書く(名, { 型: 1, 塩: 元の塩, 絵塩: b64へ(塩), 反復: 反復, iv: 外.iv, 暗: 外.暗, 残り: 回数 });
        var y = 道具.しまう.読む(名, null); if (!y || y.暗 !== 外.暗) { 消す(); throw new Error('この端末にしまえなかった'); }
      });
    }
    // 先に回数を減らしてから試す（途中で宿を閉じても、試した分は減っている）
    function 開く(並) {
      var 名 = 所('絵がら'), r = 読む(); if (!r.有) return Promise.reject(消えた('パターンはもう無いよ。マスターパスワードで開いてね'));
      var x = r.中; x.残り--; 道具.しまう.書く(名, x);
      return 棚(function (s) { return s.get(名); }).then(function (端) { if (!端) throw 0; return 開ける(端, x); }).then(JSON.parse).catch(function () { 消す(); throw 消えた('この端末のパターンが読めなくなったよ。マスターパスワードで開いて、登録し直してね'); })
        .then(function (内) { return 絵の鍵(並, b64から(x.絵塩), x.反復).then(function (k) { return 開ける生(k, 内); }).then(function (生) { x.残り = 回数; 道具.しまう.書く(名, x); return 生; }, function () {
          if (x.残り > 0) throw new Error('ちがうみたい。あと' + x.残り + '回'); 消す(); throw 消えた('5回ちがったので、パターンを消したよ。マスターパスワードで開いてね');
        }); });
    }
    function 消えた(t) { var e = new Error(t); e.消えた = true; return e; }
    return { 読む: 読む, 登録: 登録, 開く: 開く, 消す: 消す, 少なくとも: 少なくとも };
  })();
  // なぞる板（3×3）。まん中を飛びこしたら、間の点も入る（Android と同じ）。済んだ(並び [0..8])
  function 絵がらの板(親, 済んだ) {
    var 板 = 要('div', 'is-板', 親), 線 = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), 道筋 = document.createElementNS('http://www.w3.org/2000/svg', 'polyline'), 点 = [], 並 = [], 引き = false, 止 = false, 前 = null, 針 = null;
    板.setAttribute('role', 'application'); 板.setAttribute('aria-label', 'パターン。点をなぞる'); 板.setAttribute('data-払いなし', '');
    線.setAttribute('viewBox', '0 0 300 300'); 線.appendChild(道筋); 板.appendChild(線);
    for (var i = 0; i < 9; i++) 点.push(要('span', 'is-点', 板));
    function 中心(n) { return [50 + 100 * (n % 3), 50 + 100 * Math.floor(n / 3)]; }
    function 塗る(先) { 点.forEach(function (e, n) { e.toggleAttribute('data-済', 並.indexOf(n) >= 0); }); 道筋.setAttribute('points', 並.map(中心).concat(先 ? [先] : []).map(function (p) { return p.join(','); }).join(' ')); }
    function 消す() { clearTimeout(針); 並 = []; 塗る(); }
    function 足す(n) { if (並.indexOf(n) >= 0) return; var 前n = 並[並.length - 1]; if (前n != null) { var x = 前n % 3 + n % 3, y = Math.floor(前n / 3) + Math.floor(n / 3), 間 = y / 2 * 3 + x / 2; if (x % 2 === 0 && y % 2 === 0 && 並.indexOf(間) < 0) 並.push(間); } 並.push(n); }
    function 当てる(p) { for (var n = 0; n < 9; n++) { var c = 中心(n); if (Math.hypot(p[0] - c[0], p[1] - c[1]) < 32) 足す(n); } }
    function 所を(ev) { var r = 板.getBoundingClientRect(); return [(ev.clientX - r.left) / r.width * 300, (ev.clientY - r.top) / r.height * 300]; }
    板.addEventListener('pointerdown', function (ev) { if (止 || ev.button > 0) return; ev.preventDefault(); 消す(); 引き = true; 前 = 所を(ev); try { 板.setPointerCapture(ev.pointerId); } catch (e) { } 当てる(前); 塗る(前); });
    板.addEventListener('pointermove', function (ev) { if (!引き) return; ev.preventDefault(); var p = 所を(ev), n = Math.ceil(Math.hypot(p[0] - 前[0], p[1] - 前[1]) / 12) || 1; for (var i = 1; i <= n; i++) 当てる([前[0] + (p[0] - 前[0]) * i / n, 前[1] + (p[1] - 前[1]) * i / n]); 前 = p; 塗る(p); });
    function 離す(やめ) { if (!引き) return; 引き = false; var r = 並.slice(); 塗る(); 針 = setTimeout(消す, 500); if (!やめ && r.length > 1) 済んだ(r); }
    板.addEventListener('pointerup', function () { 離す(false); }); 板.addEventListener('pointercancel', function () { 離す(true); });
    板.止める = function (b) { 止 = b; 板.toggleAttribute('data-止', b); };
    return 板;
  }
  // 登録などの間（指紋の札が出ている間も）は鍵を閉じない。終わって まだ隠れていたら閉じる
  function 預かる(p) { しまい中++; var 終 = function () { return 見えるまで().then(function () { しまい終わり(true); }); }; return p.then(function (v) { return 終().then(function () { return v; }); }, function (e) { return 終().then(function () { throw e; }); }); }
  // 先の字: 鍵の画面から続けて来た時の マスターパスワード（もう一度打たなくてよいように 欄へ入れるだけ。画面を離れると欄ごと消える）
  function 開け方(先の字) {
    面 = '開け方'; 中.innerHTML = '';
    var 上 = 部.帯(中); 部.ボタン(上, { 字: '戻る', 絵: '←', 形: '戻る', 押す: 描く });
    部.見出し(中, '🔓 開け方'); 部.様子(中, 'マスターパスワードは、いつでもそのまま使えるよ。指紋とパターンは、この端末で登録した分だけこの端末で使えるよ');
    var p = 部.欄(中, { 字: 'マスターパスワード（登録する時だけ）', 型: 'password' }), 言 = 部.様子(中, 先の字 ? 'マスターパスワードは入れてあるよ。下で登録してね' : ''); if (先の字) p.value = 先の字;
    function 確かめて(する) { // 入れてもらった合言葉から 生の鍵 を作り直し、合っているか確かめてから渡す
      if (!p.value) { 言.textContent = '先に、上の欄へマスターパスワードを入れてね'; p.focus(); return Promise.resolve(false); }
      言.textContent = '確かめているよ…'; var f = ふくろ, 写;
      return 預かる(生の鍵(p.value, b64から(f.塩), f.反復 || 反復).then(function (生) {
        写 = 生.slice(); return 使う鍵(生).then(function (k) { return 開ける(k, f.確かめ); }).then(function (t) { if (t !== 確かめの文 && t !== 古い確かめ) throw 0; }).catch(function () { 写.fill(0); throw new Error('マスターパスワードがちがうみたい'); });
      }).then(function () { return する(写); })).then(function () { p.value = ''; return true; }, function (e) { if (写) 写.fill(0); 言.textContent = '登録できなかったよ（' + 指紋.わけ(e) + '）'; return false; });
    }
    var c1 = 部.カード(中, { 題: '👆 指紋' }), c2 = 部.カード(中, { 題: '⬡ パターン' });
    var 有 = この端末の指().ids, 指 = ふくろ.指 || [];
    var 指言 = 部.様子(c1, 有.length ? 'この端末は登録してあるよ' : '確かめているよ…');
    指紋.使えるか().then(function (b) {
      if (!指言.isConnected || 有.length) return;
      if (!b) { 指言.textContent = window.YadoKomado ? (指紋.小窓の様子() === 'none' ? 'スマホに指紋の登録がないよ。スマホの設定で登録するか、下のパターンを使ってね' : 指紋.小窓の様子() ? 'このスマホの指紋は、鍵を守れる形に対応していないよ。下のパターンを使ってね' : '小窓を新しい版にすると、小窓の中でも指紋が使えるよ。いまは下のパターンを使ってね') : 'この端末・このブラウザでは指紋が使えないよ。下のパターンを使ってね'; return; }
      指言.textContent = '端末の指紋（画面のロック）で開けるようにするよ';
      部.ボタン(c1, { 字: '指紋を登録', 絵: '👆', 押す: function (ev) {
        var b = ev.currentTarget; b.disabled = true; var 名 = window.YadoKomado ? 'スマホの小窓' : /Android|iPhone|iPad/.test(navigator.userAgent) ? 'スマホ' : 'パソコン';
        確かめて(function (生) {
          言.textContent = '端末の案内にそって、指を当ててね';
          return 指紋.作る(名).then(function (x) { return 指紋.鍵(x.値).then(function (w) { return 封じる生(w, 生); }).then(function (包) {
            生.fill(0); 言.textContent = 'しまっているよ…'; var y = { id: x.id, 名: 名, iv: 包.iv, 暗: 包.暗 };
            return 口().指を預ける(y).then(function () { ふくろ.指 = (ふくろ.指 || []).filter(function (z) { return z.id !== y.id; }).concat([y]).slice(-6); 道具.しまう.書く(所('この端末の指'), [y.id]); });
          }); });
        }).then(function (ok) { b.disabled = false; if (ok) { 道具.知らせ.出す('👆 指紋を登録したよ'); if (面 === '開け方') 開け方(); } });
      } });
    });
    指.forEach(function (x) {
      部.行(c1, { 絵: '👆', 題: (x.名 || '端末') + (有.indexOf(x.id) >= 0 ? '（この端末）' : ''), 横: '押すと外す', 押す: function (r) {
        if (!r.dataset.もう一度) { r.dataset.もう一度 = '1'; 言.textContent = 'もう一度押すと、その端末の指紋を外すよ'; return; }
        r.disabled = true; 預かる(口().指を外す({ id: x.id })).then(function () { ふくろ.指 = (ふくろ.指 || []).filter(function (y) { return y.id !== x.id; }); 指紋.忘れさせる(x.id); 道具.知らせ.出す('指紋を外したよ'); if (面 === '開け方') 開け方(); }, function (e) { r.disabled = false; 言.textContent = '外せなかったよ（' + わけの字(e) + '）'; });
      } });
    });
    if (パターン.読む().有) {
      部.様子(c2, 'この端末は登録してあるよ。5回ちがうと消えて、マスターパスワードに戻るよ');
      部.ボタン(c2, { 字: 'パターンを消す', 絵: '🗑', 形: '危', 押す: function () { パターン.消す().then(function () { 道具.知らせ.出す('パターンを消したよ'); if (面 === '開け方') 開け方(); }); } });
    } else {
      var 絵言 = 部.様子(c2, パターン.少なくとも + 'つ以上の点をなぞる形。この端末だけで使えるよ');
      部.ボタン(c2, { 字: 'パターンを決める', 絵: '⬡', 押す: function (ev) {
        if (!p.value) { 言.textContent = '先に、上の欄へマスターパスワードを入れてね'; p.focus(); return; }
        ev.currentTarget.remove(); var 一 = null; 絵言.textContent = 'なぞってね（' + パターン.少なくとも + 'つ以上）';
        var 板 = 絵がらの板(c2, function (並) {
          if (並.length < パターン.少なくとも) { 絵言.textContent = '短いよ。' + パターン.少なくとも + 'つ以上つないでね'; return; }
          if (!一) { 一 = 並.join('-'); 絵言.textContent = 'もう一度、同じ形をなぞってね'; return; }
          if (一 !== 並.join('-')) { 一 = null; 絵言.textContent = '1回目とちがうよ。はじめからなぞってね'; return; }
          板.止める(true); 絵言.textContent = ''; 確かめて(function (生) { return パターン.登録(並, 生); }).then(function (ok) { if (ok) { 道具.知らせ.出す('⬡ パターンを登録したよ'); if (面 === '開け方') 開け方(); } else { 一 = null; 板.止める(false); 絵言.textContent = 'なぞってね（' + パターン.少なくとも + 'つ以上）'; } });
        });
        板.scrollIntoView({ block: 'nearest' });
      } });
    }
  }
  function 種たち() { var s = {}; 本.項目.forEach(function (x) { if (x.カテゴリー) s[x.カテゴリー] = 1; }); return Object.keys(s).sort(); }
  function 一覧() {
    面 = '一覧';
    var 上 = 部.帯(中);
    var q = 部.欄(上, { 字: '', 印: '🔍 さがす', 値: 探す字 }); q.oninput = function () { 探す字 = q.value; 並べる(); }; q.onfocus = function () { 部.さがす用意(function () { if (探す字.trim()) 並べる(); }); };
    部.ボタン(上, { 字: '足す', 絵: '＋', 形: '小', 押す: function () { 直す(null); } });
    部.ボタン(上, { 字: '開け方', 絵: '🔓', 形: '小', 押す: function () { 開け方(); } });
    部.ボタン(上, { 字: '閉じる', 絵: '🔒', 形: '小', 押す: function () { 閉じる('鍵を閉じたよ'); } });
    if (!この端末の指().ids.length && !パターン.読む().有) 部.ボタン(要('div', 'is-案内', 中), { 字: '指紋・パターンで開けるようにする', 形: '小', 絵: '👆', 押す: function () { 開け方(); } });
    var 札 = 部.札たち(中, [{ 名: 'すべて' }, { 名: '★' }].concat(種たち().map(function (n) { return { 名: n }; })), function (n) { 選び = n; 並べる(); });
    var l = 部.一覧(中);
    function 並べる() {
      l.innerHTML = '';
      var 字 = 探す字.trim(), 合 = 字 && 部.さがす(字, 本.項目, function (x) { return [x.タイトル, x.ID, x.URL, x.メモ].join(' '); }).map(function (r) { return r.x; });
      var 並 = 本.項目.filter(function (x) {
        if (選び === '★' && !x.星) return false;
        if (選び !== 'すべて' && 選び !== '★' && x.カテゴリー !== 選び) return false;
        return !字 || 合.indexOf(x) >= 0;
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
  // 残: しまえなかった書きかけ { id, 値 }（鍵を閉じて開き直した時）
  function 直す(x, 残) {
    面 = '直す'; 中.innerHTML = ''; 書き残り = null;
    var 新 = !x, id = x ? x.id : 残 ? 残.id : 'i' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); x = x || {};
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
      var 値 = 欄の値(); 書き残り = null;
      待たせる(true); 言.textContent = 'しまっているよ…（数秒かかるよ）';
      変える(function (b) {
        var y = 番で(id)(b); if (!y) { y = { id: id }; b.項目.push(y); }
        Object.keys(値).forEach(function (k) { y[k] = 値[k]; });
      }).then(function () { 道具.知らせ.出す('しまったよ'); if (し.isConnected) 見る(id); }, function (e) {
        if (し.isConnected) 書き残り = 控える; 待たせる(false); 言.textContent = 'まだしまえていないよ（' + e.message + '）。書いた分はここに残してあるから、もう一度「しまう」を押してね';
      });
    } });
    function 欄の値() { var o = {}; Object.keys(欄).forEach(function (k) { o[k] = 欄[k].value.trim(); }); return o; }
    function 控える() { return { id: id, 値: 欄の値() }; }
    if (残) { Object.keys(欄).forEach(function (k) { if (残.値[k] != null) 欄[k].value = 残.値[k]; }); 書き残り = 控える; 言.textContent = 'まだしまえていない分だよ。もう一度「しまう」を押してね'; }
    // しまっている間は、同じ物を何度も押せない・途中で書きかえられないように
    function 待たせる(b) { し.disabled = やめ.disabled = b; Object.keys(欄).forEach(function (k) { 欄[k].readOnly = b; }); }
  }
  様を書く();
  // 版9（12-29）: 石ころが見えている間、下の入力欄に打った字は この端末から出さない（話す係にも 外の係にも・@名前 でも・📥 でも）。止めるのは 入力欄 の 止める。先に は 万一そこを通った時の受け
  var 出さないわけ = '🪨 石ころを開いている間は、打った字をどこにも送らないよ。話す時は、石ころを閉じるか小さくしてね';
  if (道具.画面.名のる) 道具.画面.名のる({ 端末だけ: true, 外へ: false, 出さない: 出さないわけ, 見ている: function () { return { 画面: '石ころ', 選び: '' }; }, できる事: function () { return []; }, 先に: function () { return { 事: { 名: '送らない', する: function () { return { 字: 出さないわけ, だめ: true }; } }, 値: '' }; } });
  // 先に取っておく: 宿が開いて落ち着いてから（始まりを重くしない）。見えていない間は取らず、見えた時に
  var 先に = 4000;
  function 先に取る() {
    if (読めた || 読み中 || 鍵 || !本物か()) return;
    if (document.hidden) { document.addEventListener('visibilitychange', function 見えたら() { if (document.hidden) return; document.removeEventListener('visibilitychange', 見えたら); setTimeout(先に取る, 1500); }); return; }
    読み直す();
  }
  setTimeout(function () { if (window.requestIdleCallback) requestIdleCallback(先に取る, { timeout: 5000 }); else 先に取る(); }, 先に);
});
