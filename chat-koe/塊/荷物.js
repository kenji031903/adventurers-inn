// ⚠ 機械が写した物。ここを直さない。本物は骨組みの棚の部品「荷物」（版 ec6ecb3453）。直すのも新しくするのも骨組みで: node dasu.js 取りこむ
(function (世) {
var 土台 = { 部品を置く: function (札, 作り) {
  var 借り = {}; (札.借りる || []).forEach(function (n) { Object.defineProperty(借り, n, { get: function () { return typeof module === 'object' && module.exports ? require('./' + n + '.js') : 世[n]; } }); });
  var 道具 = { 借り: 借り }, 物 = 作り(道具);
  if (typeof module === 'object' && module.exports) module.exports = 物; else 世[札.名前] = 物;
} };
// ==== ここから 部品の中身（そのまま） ====
// 荷物（棚）: 写真や書類をたくさん送る。軽くして1つずつ
//   多すぎる時は 減らす の板をその場で出す。受けとりきる(files) は 読めた物と読めなかった名前に分けて返す。縮める の決まりに 下地・次の型・切る（真ん中の正方形）。送り直しは土台の 送り箱 1つに任せる
//   写真・動画・ファイルを「選ぶ → 手元に写す → 型を見分ける → 縮める → 分けて上げる → だめなら預かって送り直す」ただ1つの所。
//   画面ごとの違い（長辺・画質・重さ・形）は 決まり として渡してもらう。画面の塊は、選ぶ欄も FileReader も canvas も自分で持たない。
//   ・手元に写す: 選んだらすぐ中身を読みきって、この端末の記憶に置く。Android の小窓は、選ぶ画面が閉じると写真を読む許しが消えることがあるので、
//     「題を書いてから、しまう」のように後で読むと読めない。読めない時は そこで分かる
//   ・届ける: 上げid の荷を置き場へ運ぶ。もう着いた切れは送らない。落ちたら投げる（呼ぶ側の手紙が、間をあけてまた 届ける を呼ぶ）
//   常に回るもの（ループ・監視）は無い
// 使い方: 借り.荷物.作る(道具)。道具 … 口{ 呼ぶ }、道{ 荷の上げ口 }、荷物{ 預ける }
// 売り物に: 使ってよい（素材なし・うちで書いた物）
土台.部品を置く({ 名前: '荷物', 役: '写真や書類をたくさん送る。軽くして1つずつ', 道具: [] }, function () {
  var 言 = { 箱の名: '荷物', 先: '送り先' }; // 作品ごとのちがいは ここへ渡す: 決める({ … })
  function 決める(o) { Object.assign(言, o); }
  function 作る(道具) {
  // ---------------- 置き場（ここだけが 荷をどこへ置くか を知っている）
  var 置き場 = {
    一つの上限: 5 * 1024 * 1024, // 宿のサーバーが1つの荷として受ける大きさ（HONKAN_DRAWER_FILE_MAX）。越えると全部上げた後に断られる
    切れ: 3145728,               // 1切れの生の大きさ（b64 で 4194304 字。HONKAN_UP_PIECE_MAX と同じ）
    着いた切れ: function (id, 全) { return 道具.口.呼ぶ(道具.道.荷の上げ口, { 上げid: id, 全部: 全 }, { ms: 30000 }).then(function (r) { return r && Array.isArray(r.受けた) ? r.受けた : []; }); },
    置く: function (id, 荷, 番, 全, b64) { return 道具.口.呼ぶ(道具.道.荷の上げ口, { 上げid: id, 名前: String(荷.名前 || '写真').slice(0, 40), 型: 荷.型, 番: 番, 全部: 全, b64: b64 }, { ms: 180000 }); }
  };

  // ---------------- 選ぶ・手元に写す・見分ける
  // 選ぶ欄は画面につないだまま待つ（宙に浮いた欄は、選んでいる間にブラウザに片づけられて 選んだ知らせが来ないことがある）
  // 欄(親, 受け) → { 開く({型, 複数, 撮る, 最多}), 欄 }。選んだら 受け(files)。同じ欄を何度でも使う
  function 欄(親, 受け) {
    var i = document.createElement('input'), 最多 = 50; i.type = 'file'; i.hidden = true; i.multiple = true; i.setAttribute('aria-hidden', 'true'); i.tabIndex = -1;
    i.addEventListener('change', function () {
      var fs = Array.prototype.slice.call(i.files || []), 上 = 最多; i.value = ''; if (!fs.length) return;
      if (fs.length <= 上) 受け(fs); else 減らす(fs, 上).then(function (残) { if (残 && 残.length) 受け(残); }); // 多すぎる時は引っこめず、その場で減らしてもらう
    });
    親.appendChild(i);
    return { 欄: i, 開く: function (o) {
      o = o || {}; 最多 = o.最多 || 50; i.multiple = !!o.複数;
      if (o.型) i.accept = String(o.型); else i.removeAttribute('accept');
      if (o.撮る) i.setAttribute('capture', String(o.撮る)); else i.removeAttribute('capture');
      i.click();
    } };
  }
  function 読む(blob, 形) {
    return new Promise(function (ok, ng) { var r = new FileReader(); r.onload = function () { ok(r.result); }; r.onerror = function () { ng(new Error('この端末が中身を渡してくれなかった')); }; r[形 === 'b64' ? 'readAsDataURL' : 'readAsArrayBuffer'](blob); });
  }
  function b64にする(blob) { return 読む(blob, 'b64').then(function (u) { u = String(u || ''); return u.slice(u.indexOf(',') + 1); }); }
  function b64から(b64, 型) { var t = atob(b64), a = new Uint8Array(t.length); for (var i = 0; i < t.length; i++) a[i] = t.charCodeAt(i); return new Blob([a], { type: 型 || 'application/octet-stream' }); }
  // 頭の数バイト → [型, 拡張子]。小窓の選ぶ画面は 名前が数字だけ・型が空 で渡すことがある
  var 頭々 = [[/^\xFF\xD8\xFF/, 'image/jpeg', '.jpg'], [/^\x89PNG/, 'image/png', '.png'], [/^RIFF[\s\S]{4}WEBP/, 'image/webp', '.webp'], [/^GIF8/, 'image/gif', '.gif'], [/^[\s\S]{4}ftyp(heic|heix|mif1|msf1|heim|heis)/, 'image/heic', '.heic'], [/^[\s\S]{4}ftypavif/, 'image/avif', '.avif'], [/^BM/, 'image/bmp', '.bmp'],
    [/^[\s\S]{4}ftypqt/, 'video/quicktime', '.mov'], [/^[\s\S]{4}ftyp/, 'video/mp4', '.mp4'], [/^\x1A\x45\xDF\xA3/, 'video/webm', '.webm']];
  function 見分ける(buf) { var u = new Uint8Array(buf, 0, Math.min(16, buf.byteLength)), h = ''; for (var i = 0; i < u.length; i++) h += String.fromCharCode(u[i]); return 頭々.filter(function (x) { return x[0].test(h); })[0] || null; }
  function 絵か(f) { return /^image\//.test((f && f.type) || '') || (!(f && f.type) && /\.(png|jpe?g|webp|gif|heic|heif|avif|bmp)$/i.test((f && f.name) || '')); }
  function 動画か(f) { return /^video\//.test((f && f.type) || ''); }
  var 写す上限 = 64 * 1024 * 1024; // これより重い物は写さない（どのみち置けない）
  function 写す(f) {
    if (!f || typeof f.slice !== 'function') return Promise.reject(new Error('中身がない'));
    var 大 = f.size > 写す上限;
    return 読む(大 ? f.slice(0, 16) : f).then(function (buf) {
      if (!大 && f.size && buf.byteLength !== f.size) throw new Error('途中までしか読めなかった');
      var 空 = !f.type || f.type === 'application/octet-stream', m = 空 ? 見分ける(buf) : null, 名 = String(f.name || (m ? '写真' : 'ファイル')), 型 = f.type || '';
      if (m) { 型 = m[1]; if (!/\.[A-Za-z0-9]{2,5}$/.test(名)) 名 += m[2]; }
      try { return new File([大 ? f : buf], 名, { type: 型, lastModified: f.lastModified || Date.now() }); } catch (e) { return f; }
    });
  }
  // 受けとる(files) → 1つずつの Promise の並び（読めた物から先へ進めるように）
  //   一度に読むのは2つまで。読んだ中身は File にして渡すので、置き場所はブラウザに任せる（記憶に抱えこまない）
  var 読み今 = 0, 読み列 = [];
  function 順に写す(f) {
    return new Promise(function (ok, ng) { function 始め() { 読み今++; 写す(f).then(ok, ng).then(function () { 読み今--; var n = 読み列.shift(); if (n) n(); }); } if (読み今 < 2) 始め(); else 読み列.push(始め); });
  }
  function 受けとる(fs) { return Array.prototype.slice.call(fs || []).map(順に写す); }
  function 受けとりきる(fs) {
    fs = Array.prototype.slice.call(fs || []); var 良 = [], だめ = [];
    return Promise.all(受けとる(fs).map(function (p, i) { return p.then(function (f) { 良[i] = f; }, function (e) { だめ.push({ 名: String(fs[i] && fs[i].name || 'ファイル'), わけ: String(e && e.message || e) }); }); })).then(function () { return { 品: 良.filter(Boolean), だめ: だめ }; });
  }

  //   選んだ物を並べた板を出す。押すとはずれる・もう一度押すと戻る。数が収まるまで「入れる」は押せない。→ 残した物（やめたら null）
  function 減らす(fs, 上) {
    return new Promise(function (ok) {
      function 要(札, 組, 親, 字) { var e = document.createElement(札); e.className = 組; if (字) e.textContent = 字; if (親) 親.appendChild(e); return e; }
      function 手(親, 字, 形, f) { var b = 要('button', '部-ボ', 親); b.type = 'button'; b.setAttribute('data-形', 形); 要('span', '部-ボの字', b, 字); b.onclick = f; return b; }
      var 幕 = 要('div', 'nm-幕', document.body), 紙 = 要('div', 'nm-紙', 幕); 紙.setAttribute('role', 'dialog'); 紙.setAttribute('aria-modal', 'true');
      var 題 = 要('div', 'nm-題', 紙, 上 + '枚までしか入れられないよ。枚数を減らしてみてね'), 数 = 要('div', 'nm-数', 紙); 紙.setAttribute('aria-label', 題.textContent); 数.setAttribute('aria-live', 'polite');
      要('div', 'nm-訳', 紙, '写真を押すとはずれるよ。もう一度押すと戻るよ');
      var 並び = 要('div', 'nm-並び', 紙), 下 = 要('div', 'nm-下', 紙), 終 = false, 網 = [];
      var 品 = fs.map(function (f, i) {
        var b = 要('button', 'nm-品', 並び), im = 要('img', 'nm-絵', b); b.type = 'button'; im.alt = ''; im.hidden = true; 要('span', 'nm-名', b, String(f.name || (i + 1) + '枚目'));
        var x = { f: f, 札: b, 絵: im, 残: true }; b.onclick = function () { x.残 = !x.残; 数える(); }; return x;
      });
      手(下, 'やめる', '普', function () { 閉じる(null); });
      var まとめ = 手(下, '', '普', function () { var n = 残り().length - 上; for (var i = 品.length - 1; i >= 0 && n > 0; i--) if (品[i].残) { 品[i].残 = false; n--; } 数える(); }), 入 = 手(下, '入れる', '送る', function () { if (残り().length > 上) return; 閉じる(残り().map(function (x) { return x.写し || x.f; })); });
      まとめ.setAttribute('data-nm', 'まとめ'); 入.setAttribute('data-nm', '入れる');
      function 残り() { return 品.filter(function (x) { return x.残; }); }
      function 数える() {
        var n = 残り().length, 多 = n - 上;
        品.forEach(function (x) { x.札.setAttribute('aria-pressed', x.残 ? 'true' : 'false'); });
        数.textContent = 多 > 0 ? '今 ' + n + '枚。あと ' + 多 + '枚 はずしてね' : n + '枚 入るよ'; 数.setAttribute('data-多い', 多 > 0 ? '1' : '');
        入.disabled = 多 > 0 || !n; まとめ.hidden = 多 <= 0; まとめ.firstChild.textContent = '後ろの ' + 多 + '枚をはずす';
      }
      function 鍵(e) { if (e.key === 'Escape') { e.stopPropagation(); 閉じる(null); } }
      function 閉じる(r) { if (終) return; 終 = true; document.removeEventListener('keydown', 鍵, true); 幕.remove(); 網.forEach(function (u) { URL.revokeObjectURL(u); }); ok(r); }
      document.addEventListener('keydown', 鍵, true); 数える();
      // 選んでいる間に読む許しが切れても困らないよう、先に全部を手元に写し、写せた物から小さい絵を出す
      受けとる(fs).forEach(function (p, i) {
        p.then(function (f) { 品[i].写し = f; if (終 || !絵か(f)) return; return 小さい絵(f).then(function (b) { if (終 || !b) return; var u = URL.createObjectURL(b); 網.push(u); 品[i].絵.src = u; 品[i].絵.hidden = false; }); }).catch(function () { });
      });
    });
  }
  var 小列 = Promise.resolve();
  function 小さい絵(f) { // 1枚ずつ（大きい写真を同時にいくつも開かない）
    var p = 小列.then(function () { return 絵を開く(f, 240).then(function (開) { return 描き出す(開, 240, 'image/jpeg', 0.6, { 切る: true }).then(function (r) { 開.閉じる(); return r && r.blob; }); }); });
    小列 = p.catch(function () { }); return p;
  }

  // ---------------- 縮める（決まりは画面が渡す）
  function 絵を開く(f, 長辺) {
    function 包む(b) { return { 絵: b, w: b.width, h: b.height, 閉じる: function () { try { b.close(); } catch (e) { } } }; }
    // 大きすぎて丸ごと開けない写真は、縮めながら開く → だめなら img で開く
    if (typeof createImageBitmap === 'function') return createImageBitmap(f).then(包む, function () { return createImageBitmap(f, { resizeWidth: 長辺 || 2560, resizeQuality: 'medium' }).then(包む, function () { return imgで開く(f); }); });
    return imgで開く(f);
  }
  // 開けなかったわけを分けて言う: 中身を読めない（スマホが渡してくれない）のか、このブラウザが知らない形なのか
  function わけを見る(f) {
    return 読む(f.slice(0, 16)).then(function (buf) { var m = 見分ける(buf); return m && m[1] === 'image/heic' ? 'HEIC という形なので、このブラウザでは開けない' : m ? '絵として開けない' : '写真の形ではない'; }, function () { return 'スマホが写真を渡してくれなかった。もう一度選んでね'; });
  }
  function imgで開く(f) {
    return new Promise(function (ok, ng) { var u = URL.createObjectURL(f), im = new Image(); im.onload = function () { ok({ 絵: im, w: im.naturalWidth, h: im.naturalHeight, 閉じる: function () { URL.revokeObjectURL(u); } }); }; im.onerror = function () { URL.revokeObjectURL(u); わけを見る(f).then(function (w) { ng(new Error(w)); }); }; im.src = u; });
  }
  function 描き出す(開, 長辺, 型, 画質, 決) {
    var 辺 = Math.min(開.w, 開.h), 元 = 決 && 決.切る ? { x: (開.w - 辺) / 2, y: (開.h - 辺) / 2, w: 辺, h: 辺 } : { x: 0, y: 0, w: 開.w, h: 開.h };
    var k = Math.min(1, 長辺 / Math.max(元.w, 元.h, 1)), c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(元.w * k)); c.height = Math.max(1, Math.round(元.h * k)); var w = c.width, h = c.height;
    var g = c.getContext('2d'); if (型 === 'image/jpeg' || (決 && 決.下地)) { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); }
    g.drawImage(開.絵, 元.x, 元.y, 元.w, 元.h, 0, 0, w, h);
    return new Promise(function (ok) { c.toBlob(function (b) { c.width = c.height = 0; ok(b && b.type === 型 ? { blob: b, 幅: w, 高さ: h } : null); }, 型, 画質); });
  }
  // 決まり { 型, 次の型（型 を作れない端末で使う）, 段: [[長辺, 画質]…], 重さ, 小: [長辺, 画質], 下地: 透けた所を白に, 切る: 真ん中の正方形 } → { blob, 幅, 高さ, 小: b64 }
  //   段の上から順に描いて、重さ に収まった所で止める（どれも越えたら いちばん軽い物）。小 は一覧に出す小さい絵（JPEG）
  function 縮める(f, 決まり) {
    決まり = 決まり || {}; var 段 = 決まり.段 || [[2560, 0.9]], 型 = 決まり.型 || 'image/jpeg', 重さ = 決まり.重さ || Infinity;
    return 絵を開く(f, 段[0][0]).then(function (開) {
      var 良 = null;
      function 次(i) {
        if (i >= 段.length) return Promise.resolve(良);
        return 描き出す(開, 段[i][0], 型, 段[i][1], 決まり).then(function (r) { if (!r) return 良; if (!良 || r.blob.size < 良.blob.size) 良 = r; return 良.blob.size <= 重さ ? 良 : 次(i + 1); });
      }
      return 次(0).then(function (r) { if (r || !決まり.次の型) return r; 型 = 決まり.次の型; return 次(0); }).then(function (r) {
        if (!r) throw new Error('この端末ではこの形（' + 型.replace('image/', '') + '）の絵を作れない');
        return (決まり.小 ? 描き出す(開, 決まり.小[0], 'image/jpeg', 決まり.小[1]) : Promise.resolve(null)).then(function (s) { return s ? b64にする(s.blob) : ''; }).then(function (s) { r.小 = s; return r; });
      }).then(function (r) { 開.閉じる(); return r; }, function (e) { 開.閉じる(); throw e; });
    });
  }
  // 動画から 数 まいの絵（AI は動画を見られないので）。読めない端末なら 空
  function こま(f, 数) {
    数 = 数 || 3;
    return new Promise(function (ok) {
      var u = URL.createObjectURL(f), v = document.createElement('video'), 出 = [], 済 = false, i = 0;
      function 終わる() { if (済) return; 済 = true; clearTimeout(t); v.removeAttribute('src'); try { v.load(); } catch (e) { } URL.revokeObjectURL(u); ok(出); }
      function 所() { return v.duration * (i + 0.5) / 数; }
      var t = setTimeout(終わる, 15000);
      v.muted = true; v.playsInline = true; v.preload = 'auto'; v.onerror = 終わる;
      v.onloadedmetadata = function () {
        if (!v.videoWidth) { 終わる(); return; }
        if (v.duration === Infinity) { v.ondurationchange = function () { if (v.duration > 0 && v.duration !== Infinity) { v.ondurationchange = null; v.currentTime = 所(); } }; v.currentTime = 1e7; return; } // 録ったままの webm は長さが書いていない
        if (!(v.duration > 0)) { 終わる(); return; }
        v.currentTime = 所();
      };
      v.onseeked = function () {
        if (v.duration === Infinity || v.ondurationchange) return;
        var k = Math.min(1, 720 / Math.max(v.videoWidth, v.videoHeight)), c = document.createElement('canvas'); c.width = Math.round(v.videoWidth * k); c.height = Math.round(v.videoHeight * k);
        try { c.getContext('2d').drawImage(v, 0, 0, c.width, c.height); var d = c.toDataURL('image/jpeg', 0.7); if (/^data:image\/jpeg/.test(d)) 出.push(d.slice(d.indexOf(',') + 1)); } catch (e) { }
        c.width = c.height = 0; i++; if (i < 数) v.currentTime = 所(); else 終わる();
      };
      v.src = u;
    });
  }

  // ---------------- 端末の倉（預かった荷。画面を閉じても残る）。使えない端末では この開いている間だけ
  var 覚え = {}, 倉 = null, 置く日 = 7 * 864e5;
  function 倉を開く() {
    if (倉) return 倉;
    return 倉 = new Promise(function (ok) {
      try {
        var q = indexedDB.open(言.箱の名, 1);
        q.onupgradeneeded = function () { q.result.createObjectStore('荷', { keyPath: 'id' }); };
        q.onsuccess = function () { ok(q.result); 片づける(q.result); }; q.onerror = function () { ok(null); }; q.onblocked = function () { ok(null); };
      } catch (e) { ok(null); }
    });
  }
  function 倉で(様, する) {
    return 倉を開く().then(function (db) { return db ? new Promise(function (ok) { try { var t = db.transaction('荷', 様), q = する(t.objectStore('荷')); t.oncomplete = function () { ok(q ? q.result : true); }; t.onerror = t.onabort = function () { ok(null); }; } catch (e) { ok(null); } }) : null; });
  }
  function 片づける(db) {
    try { var s = db.transaction('荷', 'readwrite').objectStore('荷'), 前 = Date.now() - 置く日; s.openCursor().onsuccess = function (e) { var c = e.target.result; if (!c) return; if ((c.value.時 || 0) < 前) c.delete(); c.continue(); }; } catch (e) { }
  }
  function 控える(荷) { 覚え[荷.id] = 荷; return 倉で('readwrite', function (s) { return s.put(荷); }); }
  function 探す(id) { return 覚え[id] ? Promise.resolve(覚え[id]) : 倉で('readonly', function (s) { return s.get(id); }).then(function (r) { if (r) 覚え[id] = r; return r || null; }); }

  function idを作る() {
    var 字 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789', a = new Uint8Array(24), s = ''; crypto.getRandomValues(a);
    for (var i = 0; i < a.length; i++) s += 字.charAt(a[i] % 字.length); return s;
  }
  // 預ける({名前, 型, blob か b64}) → 上げid（すぐ返る）
  function 預ける(x) {
    var b = x.blob || b64から(x.b64, x.型);
    if (b.size > 置き場.一つの上限) throw new Error('大きすぎる（1つ' + Math.floor(置き場.一つの上限 / 1048576) + 'MBまで）');
    var 荷 = { id: idを作る(), 名前: String(x.名前 || '写真'), 型: x.型 || b.type || 'application/octet-stream', blob: b, 大きさ: b.size, 時: Date.now(), 済: false };
    控える(荷); return 荷.id;
  }
  var 運び中 = {}, 席 = 3, 今 = 0, 列 = [];
  function 席を取る() { return new Promise(function (ok) { if (今 < 席) { 今++; ok(); } else 列.push(ok); }); }
  function 席を返す() { var n = 列.shift(); if (n) n(); else 今--; }
  function 消えた(わけ) { var e = new Error(わけ); e.はじいた = true; return e; }
  function 届ける(id, 進み) {
    if (運び中[id]) return 運び中[id];
    var p = 席を取る().then(function () { return 探す(id); }).then(function (荷) {
      if (!荷) throw 消えた('付けた写真が、この端末から消えてしまった');
      if (荷.済) return id;
      var 全 = Math.max(1, Math.ceil(荷.大きさ / 置き場.切れ));
      var 直し = 0;
      function 一切れ(番, 着) {
        if (番 >= 全) return Promise.resolve();
        if (着.indexOf(番) >= 0 && 番 < 全 - 1) return 一切れ(番 + 1, 着); // 最後の切れは、宿が1つにつなぐ合図でもあるので いつも送る
        return b64にする(荷.blob.slice(番 * 置き場.切れ, Math.min(荷.大きさ, (番 + 1) * 置き場.切れ))).then(function (b) { return 置き場.置く(id, 荷, 番, 全, b); }).then(function (r) {
          if (!r || r.わけ || r.まちがい) { var わ = String(r && (r.わけ || r.まちがい) || '返事が空'); throw /大きすぎ/.test(わ) ? 消えた(言.先 + 'が受けなかった: ' + わ) : new Error(言.先 + 'が荷を受けなかった: ' + わ); }
          if (進み) 進み((番 + 1) / 全);
          if (番 === 全 - 1 && !r.揃った) { if (直し++ < 2) return 置き場.着いた切れ(id, 全).then(function (a) { return 一切れ(0, a); }); throw new Error(言.先 + 'で荷がそろわなかった'); }
          return 一切れ(番 + 1, 着);
        });
      }
      // 前に落ちたことがある荷だけ、どこまで着いたかを先に聞く（初めての荷で呼ぶ数を増やさない）
      return (荷.落ちた && 全 > 1 ? 置き場.着いた切れ(id, 全) : Promise.resolve([])).then(function (着) { return 一切れ(0, 着); }).then(function () {
        荷.済 = true; 荷.blob = null; 控える(荷); return id;
      }, function (e) { 荷.落ちた = true; 控える(荷); throw e; });
    }).then(function (r) { 席を返す(); delete 運び中[id]; return r; }, function (e) { 席を返す(); delete 運び中[id]; throw e; });
    return 運び中[id] = p;
  }
  // 荷々を全部届ける。進み(0〜1)
  function 全部届ける(ids, 進み) {
    var 割 = ids.map(function () { return 0; });
    return Promise.all(ids.map(function (id, i) { return 届ける(id, function (p) { 割[i] = p; if (進み) 進み(割.reduce(function (a, b) { return a + b; }, 0) / 割.length); }); }));
  }

  道具.荷物.預ける(Object.freeze({
    欄: 欄, 受けとる: 受けとる, 受けとりきる: 受けとりきる, 写す: 写す, 絵か: 絵か, 動画か: 動画か, 絵を開く: 絵を開く, 縮める: 縮める, こま: こま, b64にする: b64にする, b64から: b64から,
    荷を預ける: 預ける, 届ける: 届ける, 全部届ける: 全部届ける, 一つの上限: function () { return 置き場.一つの上限; }
  }));
  }
  return { 作る: 作る, 決める: 決める };
});
// ==== ここまで ====
})(typeof window === 'object' ? window : this);
// つなぎ（部品表.json に書いてある、この作品だけの分。物 = 上の部品）
(function (物) {
物.決める({ 箱の名: '宿の荷物', 先: '宿' }); 土台.塊を登録({ 名前: '荷物', 版: 'v3', 道具: ['荷物', '口'], 席: 'なし', 聞く: [], 出す: [] }, function (道具) { 物.作る(道具); });
})(typeof module === 'object' && module.exports ? module.exports : window.荷物);
