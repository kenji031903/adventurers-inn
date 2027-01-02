// 小窓の橋（版13 12-21 最小化した窓の札を小窓へ。版12 12-21 セツナ: ホームでまるごとの宿へ・マスコットはチャットの間だけ隠す。版11: メニューだけの間は小窓に知らせる（マスコットを出したまま）。版10 12-20: 全画面で読みこんでも小窓の仕組みが入る。版9: 新しい小窓 v1。橋に komadoMode があるときは重ね窓の中の透明な宿。__ykOpen で開き、全部閉じたら close と lanternAt でアプリへ返す）
// 小窓の橋（版8: マイクの許可。一時隠れる(ms)=hideOverlay・マイクの許可=micAllowed・マイクを頼む=askMic。まだない橋では何もしない（愛莉への頼み 31）)
// 小窓の橋（版7: ブラウザの幕でも流せるよう 前の動画・動画の位置・動画ID を出す）
// 小窓の橋（版6: スクリーンのテレビ。v243 の 1階案17 と同じ橋 tvAvailable/tvOpen/tvMove/tvClose。アプリは __ykTv(種,値)・__ykTvResume(url) を呼ぶ。見ていた動画と秒をここで覚え、次は続きから）
// 小窓の橋（版4: 通知の一覧・通知を開く・通知の許可 を足した。小窓の NotiService の橋 notiList / openNoti / notiAllowed）
// 小窓の橋（版3: ⚙ 設定に「小窓」の段。版2: 閉じる を足した）: スマホの 小窓 アプリ（愛莉の APK）の橋 YadoKomado を触るのは、宿の中でこの塊だけ（横の仕組み）。
// ほかの塊は 道具.小窓.○○ で借りる。ふつうのブラウザには橋がないので、そのときはブラウザでできる代わりをする（止まらない）。
// 橋の名前は 1659続き_橋の一覧（保管庫）と KomadoActivity.java の Hashi を読んで合わせた。新しい呼び方が要るときは、ここに1行足すだけ。
土台.塊を登録({ 名前: '小窓の橋', 版: 'v38', 道具: ['小窓', '画面', '部品', '設定', 'しまう', '掲示板', '動く絵'], 席: 'なし', 聞く: ['着替えた', 'マスコットの子', '服がふえた', 'マスコットの大きさ'], 出す: ['マスコットの大きさ', 'マスコットをさわった'] }, function (道具) {
  function 橋() { var b = window.YadoKomado; return b && typeof b === 'object' ? b : null; }
  function 呼ぶ(名, 引数) { var b = 橋(); if (!b || typeof b[名] !== 'function') return undefined; try { return b[名].apply(b, 引数 || []); } catch (e) { return undefined; } }
  function 読む(s, 既) { if (s == null) return 既; try { return JSON.parse(s); } catch (e) { return s; } }
  function LINE(名, 引数) { return window.__ykLineKey ? 呼ぶ(名, [String(window.__ykLineKey)].concat(引数)) : undefined; }
  var 知らせの聞き手 = [];
  function タブで(url) { var w = window.open(url, '_blank', 'noopener'); return w !== null; }
  var 口 = {
    ある: function () { return !!橋(); },
    設定を読む: function (k, 既) { return 読む(呼ぶ('getSetting', [String(k)]), 既); },
    設定を書く: function (k, v) { return 呼ぶ('setSetting', [String(k), JSON.stringify(v)]) !== undefined; },
    設定ぜんぶ: function () { return 読む(呼ぶ('getSettings'), {}) || {}; },
    // 外で開く: 小窓では Chrome（なければ端末の開き方）、ブラウザでは新しいタブ
    外で開く: function (url) { url = String(url || ''); if (!/^https:\/\//.test(url)) return false; if (橋()) { if (呼ぶ('openChrome', [url]) !== undefined) return true; if (呼ぶ('openOutside', [url]) !== undefined) return true; } return タブで(url); },
    // アプリで開く: LINE などのアプリのリンク。小窓は端末に渡す。ブラウザはそのまま開く
    アプリで開く: function (url) { url = String(url || ''); if (橋() && 呼ぶ('openOutside', [url]) !== undefined) return true; return タブで(url); },
    アプリを探す: function (q) { return 読む(呼ぶ('findApp', [String(q || '')]), []); },
    // 版19（12-22 小窓 v2.7）: 入っているアプリの一覧 [{label,pkg}]・パッケージ名からアプリの名前と絵（96px の data:image/png）。まだない小窓では null・''
    アプリが選べる: function () { var b = 橋(); return !!(b && typeof b.listApps === 'function'); },
    アプリの一覧: function () { var a = 読む(呼ぶ('listApps'), null); return Array.isArray(a) ? a.filter(function (x) { return x && /^[A-Za-z][\w]*(\.[A-Za-z][\w]*)+$/.test(String(x.pkg || '')); }).map(function (x) { return { label: String(x.label || x.pkg).slice(0, 40), pkg: String(x.pkg) }; }) : null; },
    アプリの名前: function (pkg) { var v = 呼ぶ('appLabel', [String(pkg || '')]); return typeof v === 'string' ? v.trim().slice(0, 40) : ''; },
    アプリの絵: function (pkg) { var v = 呼ぶ('appIcon', [String(pkg || '')]); return typeof v === 'string' && /^data:image\/png;base64,[A-Za-z0-9+\/=]+$/.test(v) && v.length < 60000 ? v : ''; },
    セツナを開く: function (url) {
      var a = window.宿のアプリ; if (a && typeof a.セツナを開く === 'function') { try { a.セツナを開く(url); return 'アプリの上'; } catch (e) { } }
      if (橋() && 呼ぶ('openOutside', [url]) !== undefined) return 'アプリ';
      return タブで(url) ? 'タブ' : '';
    },
    // 版17（12-21 ケンジ「小窓から画像を貼れない」）: 浮いている窓の WebView は、コピーした画像を貼りつけで渡してくれない。小窓 v2.6 の clipImage で読む
    画像を貼れる: function () { var b = 橋(); return !!(b && typeof b.clipImage === 'function'); },
    貼る画像: function () { var t = 呼ぶ('clipImage'); if (!t) return null; try { var j = JSON.parse(t); return j && j.b64 ? { 型: String(j.type || 'image/png'), b64: String(j.b64), 名前: String(j.name || 'コピーした画像') } : (j && j.わけ ? { わけ: String(j.わけ) } : null); } catch (e) { return null; } },
    小窓の設定: function () { return 呼ぶ('openSettings') !== undefined; },
    モード: function (v) { return v === undefined ? 呼ぶ('modeNow') : 呼ぶ('mode', [String(v)]); },
    写す: function (t) {
      if (橋() && 呼ぶ('copy', [String(t)]) !== undefined) return Promise.resolve(true);
      return navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(String(t)).then(function () { return true; }, function () { return false; }) : Promise.resolve(false);
    },
    // 電池（12-23 小窓 v3.4 の ecoState）: {量, 充電}。まだない小窓・ブラウザでは null
    電池: function () { var v = 読む(呼ぶ('ecoState'), null); return v && +v.level > 0 ? { 量: +v.level, 充電: v.charging === true } : null; },
    // 閉じる: 一つ窓（小窓の浮く窓）で ✕ を押したとき。小窓を後ろへ下げる
    閉じる: function () { return 呼ぶ('close') !== undefined; },
    // 🔔 知らせるアプリ（12-23 小窓 v3.4 の NotiBox）。使うのは アプリの知らせ の塊だけ。LINE と同じ合言葉を1つ目に付ける。中身はスマホの中だけ
    通知が選べる: function () { var b = 橋(); return !!(b && typeof b.notiState === 'function' && window.__ykLineKey); },
    通知の様子: function () { var v = 読む(LINE('notiState', []) || null, null) || {}; return { allowed: v.allowed === true, apps: (Array.isArray(v.apps) ? v.apps : []).map(function (x) { return { pkg: String(x.pkg), label: String(x.label || x.pkg).slice(0, 40) }; }) }; },
    通知を読む: function () { var a = 読む(LINE('notiRead', []) || null, []); return (Array.isArray(a) ? a : []).map(function (x) { return { id: String(x.id), pkg: String(x.pkg || ''), app: String(x.app || ''), title: String(x.title || ''), text: String(x.text || ''), when: +x.when || 0 }; }); },
    通知のアプリを足す: function (pkg) { return LINE('notiPick', [String(pkg)]) === true; },
    通知のアプリを外す: function (pkg) { return LINE('notiDrop', [String(pkg)]) === true; },
    通知を片づける: function () { return LINE('notiClear', []) === true; },
    通知を開く: function (id) { return LINE('notiOpen', [String(id)]) === true; },
    通知の許可を開く: function () { return LINE('lineAccess', []) === true; },
    // 知らせが来たら(fn): 選んだアプリか LINE の通知が届いた時 fn({pkg, app, 鳴らす, 部屋, 選んだ})。題・文・人の名前は入らない。何人でも聞ける。
    //   鳴らす = 声を出してよいか（マナーモード・おやすみ・通話中・音なしの通知・出しっぱなしの通知は false）。LINE（pkg が jp.naver.line.android）は 部屋の印 と、選んだ人か も。中身だけ替わった時は fn(null)
    知らせが来たら: function (fn) { if (typeof fn !== 'function') return false; 知らせの聞き手.push(fn); window.__ykKita = function (e) { 知らせの聞き手.forEach(function (f) { try { f(e || null); } catch (x) { } }); }; return true; },
    // 版8: マイクの許可。宿が許可を求める直前に、アプリのランタン（重ねて表示）に ms だけ隠れてもらう（Android の「オーバーレイを検出」よけ）
    一時隠れる: function (ms) { return 呼ぶ('hideOverlay', [Math.max(1000, Math.min(30000, +ms || 8000))]) !== undefined; },
    マイクの許可: function () { var v = 呼ぶ('micAllowed'); return v === undefined ? null : !!v; },
    マイクを頼む: function () { return 呼ぶ('askMic') !== undefined; },
    // 版20（12-22 小窓 v2.8）: 選んだ人の LINE。使うのは LINEの部屋 の塊だけ。橋の line… は、宿の頁だけに渡された合言葉（__ykLineKey）を1つ目に付けないと空を返す
    LINEが使える: function () { var b = 橋(); return !!(b && typeof b.lineState === 'function' && window.__ykLineKey); },
    LINEの様子: function () { return 読む(LINE('lineState', []) || null, null); },
    LINEの名前たち: function () { var a = 読む(LINE('lineNames', []) || null, []); return Array.isArray(a) ? a : []; },
    LINEを読む: function (部屋, 前) { return 読む(LINE('lineRead', [String(部屋 || ''), String(前 || '')]) || null, null); },
    LINEの顔: function (id) { var v = LINE('lineFace', [String(id)]); return typeof v === 'string' && /^data:image\/png;base64,[A-Za-z0-9+\/=]+$/.test(v) ? v : ''; },
    LINEを選ぶ: function (id) { return LINE('linePick', [String(id)]) === true; },
    LINEを外す: function (id) { return LINE('lineDrop', [String(id)]) === true; },
    LINEの置き場: function (v) { return LINE('lineWhere', [v === 'phone' ? 'phone' : 'inn']) === true; },
    LINEが消えた: function (印) { return LINE('lineGone', [JSON.stringify(印 || {})]) === true; },
    LINEを開く: function (id) { return LINE('lineOpen', [String(id)]) === true; },
    LINEの許可: function () { return LINE('lineAccess', []) === true; },
    LINEの知らせ: function (fn) { window.__ykLine = typeof fn === 'function' ? function () { try { fn(); } catch (e) { } } : null; return true; },
    // 版34（12-23 石ころの指紋）: 使うのは 石ころ の塊だけ。合言葉は LINE と同じ。様子: 'ok'・'none'（端末に指紋の登録なし）・'no'（使えない端末）・''（まだない小窓）
    指紋の様子: function () { var b = 橋(); return b && typeof b.yubiState === 'function' ? String(LINE('yubiState', []) || '') : ''; },
    // 指紋(作るか, id) → { id, 値 }（32バイト）。だめな時は Error（わけ つき。端末の鍵が消えていた時は 消えた: true）
    指紋: function (作る, id) { return new Promise(function (ok, ng) {
      var 番 = 1 + Math.floor(Math.random() * 1e9), 時計 = setTimeout(function () { 終(); ng(new Error('時間がたったみたい')); }, 120e3);
      function 終() { clearTimeout(時計); if (window.__ykYubi === 受け) window.__ykYubi = null; }
      function 受け(n, 様, 誰, 値) {
        if (n !== 番) return; 終(); if (様 === 'ok' && 誰 === id && 値) { var t = atob(値), u = new Uint8Array(t.length); for (var i = 0; i < t.length; i++) u[i] = t.charCodeAt(i); return ok({ id: id, 値: u }); }
        var e = new Error(様 === 'gone' ? '端末の指紋の登録が変わったので、この登録は使えなくなったよ。登録し直してね' : 様 === 'lock' ? '何度もちがったので、端末が指紋を止めているよ。少し待ってね' : 様 === 'none' ? 'スマホに指紋の登録がないよ' : 様 === 'stop' ? 'やめたか、時間がたったみたい' : 'この端末の指紋は使えなかったよ'); e.消えた = 様 === 'gone'; ng(e);
      }
      window.__ykYubi = 受け; if (LINE(作る ? 'yubiMake' : 'yubiOpen', [String(id), 番]) !== true) { 終(); ng(new Error('指紋の札を出せなかったよ。もう一度ね')); }
    }); },
    指紋を忘れる: function (id) { return LINE('yubiForget', [String(id)]) === true; },
    吹き出し: function (だれ, 文) { return 呼ぶ('say', [String(だれ || '愛莉'), String(文 || '')]) !== undefined; },
    // 通話の帯（版5）: 声で話している間、アプリが通知に「通話終了・ミュート」を出す（橋の callState。まだない橋では何もしない）。押されたら __ykCall('hangup'|'mute') で戻る
    通話中: function (b, 名, 消音中, 受け) { window.__ykCall = b && typeof 受け === 'function' ? function (a) { try { 受け(String(a)); } catch (e) { } } : null; return 呼ぶ('callState', [!!b, String(名 || '愛莉'), !!消音中]) !== undefined; }
  };
  // 版32（12-23 けんじ「これ、動画とか写真とかダウンロードできるようにできるかな」）: 端末に保存。宿じゅうの「💾 保存」はここ1つ。
  //   端末に保存({名, 中: Blob か 住所, 進み(割合)?}) → Promise<{所: '写真'|'動画'|'ダウンロード'|'ブラウザ', 字}>。だめな時は {わけ}
  //   ・次の小窓から: 橋の saveBegin / saveChunk / saveEnd に切れごとに渡す（合言葉 __ykLineKey を持つ宿の頁だけ）。写真は 写真アプリ、動画は 動画の「冒険者の宿」へ
  //   ・それより前の小窓: 門の /_hozon に2時間だけ預けて、その住所を端末の「ダウンロード」に渡す（小窓の入れ直しは要らない）　・ブラウザ: ふつうのダウンロード
  var 保存中 = 0, 型の表 = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif', avif: 'image/avif', svg: 'image/svg+xml', heic: 'image/heic', mp4: 'video/mp4', m4v: 'video/mp4', webm: 'video/webm', mov: 'video/quicktime', mp3: 'audio/mpeg', wav: 'audio/wav', m4a: 'audio/mp4', pdf: 'application/pdf', txt: 'text/plain' };
  道具.小窓.用事(function () { return 保存中 > 0; });
  function 名と型(名, 型) {
    名 = String(名 || '').split(/[\/]/).pop().replace(/[\u0000-\u001f\u007f:*?"<>|]/g, '').replace(/^[.\s]+/, '').trim() || '宿の物'; 型 = String(型 || '').split(';')[0].toLowerCase();
    var m = /\.([A-Za-z0-9]{2,5})$/.exec(名), 尾 = m ? m[1].toLowerCase() : '', 尾の型 = 型の表[尾] || ''; if (!型 || 型 === 'application/octet-stream') 型 = 尾の型 || 'application/octet-stream';
    // 名の終わりと中身の形がちがう時は、中身に合わせる（送る時に jpg へ直した HEIC など。ちがうままだと写真アプリが開けない）
    if (尾の型 !== 型 && (尾の型 || !尾)) { var 新 = Object.keys(型の表).filter(function (k) { return 型の表[k] === 型; })[0]; if (新) 名 = (尾 ? 名.slice(0, -尾.length - 1) : 名) + '.' + 新; }
    if (名.length > 90) { var d = 名.lastIndexOf('.'); 名 = d > 0 && 名.length - d < 7 ? 名.slice(0, 84) + 名.slice(d) : 名.slice(0, 90); }
    return { 名: 名, 型: 型 };
  }
  function 休む(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  function 押して落とす(url, 名) { var a = document.createElement('a'); a.href = url; a.download = 名; a.rel = 'noopener'; a.style.display = 'none'; document.body.appendChild(a); a.click(); a.remove(); }
  function 字にする(b) { return new Promise(function (ok, ng) { var r = new FileReader(); r.onload = function () { ok(String(r.result).split(',')[1] || ''); }; r.onerror = function () { ng({ わけ: '中身を読めない' }); }; r.readAsDataURL(b); }); }
  // 橋で書く。返事の頭が ! なら わけ。null を返したら、この端末では橋が使えない（門の道へ）
  function 橋で保存(b, 名, 型, 進み) {
    if (!橋() || typeof 橋().saveBegin !== 'function' || !window.__ykLineKey) return Promise.resolve(null);
    var 幅 = 786432, 番 = LINE('saveBegin', [名, 型, String(b.size)]), 位 = 0;
    if (typeof 番 !== 'string' || !番) return Promise.resolve(null); if (番.charAt(0) === '!') return Promise.reject({ わけ: 番.slice(1) });
    function やめる(e) { LINE('saveDrop', [番]); throw e; }
    function 次() {
      if (位 >= b.size) { var r = LINE('saveEnd', [番]); if (typeof r !== 'string' || !r || r.charAt(0) === '!') throw { わけ: r ? r.slice(1) : '書き終われなかった' }; return { 所: r }; }
      return 字にする(b.slice(位, 位 + 幅)).then(function (t) { var r = LINE('saveChunk', [番, String(位), t]); if (r !== '') throw { わけ: typeof r === 'string' && r ? r.slice(1) : '途中で止まった' }; 位 = Math.min(b.size, 位 + 幅); 進み(位 / b.size); return 休む(0).then(次); });
    }
    return Promise.resolve().then(次).catch(やめる);
  }
  // 門に2時間だけ預けて、端末の「ダウンロード」に渡す（3切れずつ。切れごとに3回まで送り直す）
  function 門で保存(b, 名, 型, 進み) {
    if (location.protocol !== 'https:' && !/^(localhost|127\.)/.test(location.hostname) || /github\.io$/.test(location.hostname)) return Promise.reject({ わけ: '次の小窓から使えるよ' });
    if (b.size > 200e6) return Promise.reject({ わけ: '今の小窓では200MBまで。次の小窓からは もっと大きい物も入るよ' });
    var 幅 = 1500000, 全 = Math.ceil(b.size / 幅), 次番 = 0, 済 = 0, u = new Uint8Array(16); crypto.getRandomValues(u);
    var 代 = Array.prototype.map.call(u, function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
    function 送る(i, 回) {
      return fetch('/_hozon?代=' + 代 + '&番=' + i + '&全=' + 全 + '&型=' + encodeURIComponent(型), { method: 'POST', credentials: 'same-origin', cache: 'no-store', redirect: 'manual', headers: { 'Content-Type': 'application/octet-stream' }, body: b.slice(i * 幅, (i + 1) * 幅) }).then(function (r) {
        if (r.type === 'opaqueredirect') throw { わけ: '本人確認が切れた。宿を開き直してね', 止: true };
        if (r.status === 404 || r.status === 405) throw { わけ: '次の小窓から使えるよ', 止: true };
        if (!r.ok) return r.json().then(null, function () { return {}; }).then(function (j) { throw { わけ: String(j.わけ || '門 ' + r.status).slice(0, 80), 止: r.status < 500 || r.status === 507 }; });
      }).catch(function (e) { if (e && e.止 || 回 >= 2) throw e && e.わけ ? e : { わけ: '電波が切れたみたい' }; return 休む(1200 * (回 + 1)).then(function () { return 送る(i, 回 + 1); }); });
    }
    function 一本() { if (次番 >= 全) return; return 送る(次番++, 0).then(function () { 済++; 進み(済 / 全); return 一本(); }); }
    return Promise.resolve(一本()).then(function () { return Promise.all([一本(), 一本(), 一本()]); }).then(function () { 押して落とす(location.origin + '/_hozon/' + 代 + '/' + encodeURIComponent(名), 名); return { 所: 'ダウンロード', 渡した: true }; }); // 1切れ目が置けてから、残りを3本で
  }
  口.端末に保存 = function (o) {
    var 進み = function (p) { if (o.進み) try { o.進み(Math.max(0, Math.min(1, p))); } catch (e) { } };
    保存中++;
    return Promise.resolve(o.中).then(function (x) { if (x instanceof Blob) return x; if (!x) throw { わけ: 'まだ読めていないよ' }; return fetch(String(x)).then(function (r) { if (!r.ok) throw { わけ: '中身を読めなかった' }; return r.blob(); }, function () { throw { わけ: '中身を読めなかった' }; }); }).then(function (b) {
      if (!b.size) throw { わけ: '中身が空っぽ' }; var k = 名と型(o.名, o.型 || b.type);
      if (!橋()) { var u = URL.createObjectURL(b); 押して落とす(u, k.名); setTimeout(function () { URL.revokeObjectURL(u); }, 120000); 進み(1); return { 所: 'ブラウザ', 字: '「' + k.名 + '」を保存したよ（ダウンロードの中）' }; }
      return 橋で保存(b, k.名, k.型, 進み).then(function (r) { return r || 門で保存(b, k.名, k.型, 進み); }).then(function (r) { r.字 = r.渡した ? '端末のダウンロードに渡したよ。終わるとお知らせが出るよ' : r.所 === 'ダウンロード' ? '端末のダウンロードの「冒険者の宿」に保存したよ' : r.所 + 'の「冒険者の宿」に保存したよ'; return r; });
    }).then(function (r) { 保存中--; return r; }, function (e) { 保存中--; throw e && e.わけ ? e : { わけ: String(e && e.message || e).slice(0, 60) }; });
  };
  道具.小窓.預ける(口);

  // ---- スクリーンのテレビ（v243 と同じ）: アプリが幕の上に YouTube の窓を重ねる。動画ごとの続きの秒は ここで覚える（50本まで）
  var 位置表 = {}, 前の動画 = '', テレビの受け = null;
  (function () { var 記 = 道具.しまう.読む('再生位置', null); if (記 && 記.表 && typeof 記.表 === 'object') { 位置表 = 記.表; 前の動画 = typeof 記.前 === 'string' ? 記.前 : ''; } })();
  function 動画ID(u) { var m = /[?&]v=([\w-]{11})/.exec(String(u || '')) || /youtu\.be\/([\w-]{11})/.exec(String(u || '')) || /\/(?:shorts|embed|live)\/([\w-]{11})/.exec(String(u || '')); return m ? m[1] : ''; }
  function 位置を書く() { 道具.しまう.書く('再生位置', { 表: 位置表, 前: 前の動画 }); }
  function 位置を覚える(id, 秒, 総) {
    if (!id || !(秒 >= 0)) return;
    if (秒 < 5 || (総 > 0 && (秒 >= 総 * 0.97 || 総 - 秒 <= 10))) { delete 位置表[id]; if (前の動画 === id) 前の動画 = ''; 位置を書く(); return; } // 見はじめ・見おわりは覚えない
    位置表[id] = [Math.floor(秒), Math.floor(総 > 0 ? 総 : 0), Date.now()]; 前の動画 = id;
    var ks = Object.keys(位置表); if (ks.length > 50) ks.sort(function (a, b) { return 位置表[a][2] - 位置表[b][2]; }).slice(0, ks.length - 50).forEach(function (k) { delete 位置表[k]; });
    位置を書く();
  }
  function 続きの秒(id) { var r = 位置表[id]; return r ? r[0] : 0; }
  function 行き先() { var s = 前の動画 ? 続きの秒(前の動画) : 0; return 前の動画 && s > 0 ? 'https://m.youtube.com/watch?v=' + 前の動画 + '&t=' + s + 's' : 'https://www.youtube.com/'; }
  window.__ykTv = function (種, 値) {
    種 = String(種);
    if (種 === 'pos') { var 欄 = String(値 == null ? '' : 値).split('\t'); 位置を覚える(動画ID(欄[0]), parseFloat(欄[1]), parseFloat(欄[2])); return; }
    if (テレビの受け) try { テレビの受け(種, 値); } catch (e) { }
  };
  window.__ykTvResume = function (url) { return 続きの秒(動画ID(url)); };
  var 置き = {
    テレビがある: function () { var b = 橋(); try { return !!(b && typeof b.tvAvailable === 'function' && b.tvAvailable()); } catch (e) { return false; } },
    // 開く: r は画面の px {l,t,w,h}。受け(種,値) に opened・closed・fs・error が返る。前に見ていた動画を止めた秒から
    テレビを開く: function (r, 受け) { テレビの受け = typeof 受け === 'function' ? 受け : null; return 呼ぶ('tvOpen', [r.l, r.t, r.w, r.h, 行き先()]) !== undefined; },
    テレビを動かす: function (r) { 呼ぶ('tvMove', [r.l, r.t, r.w, r.h]); },
    テレビを閉じる: function () { 呼ぶ('tvClose'); },
    // 版7: ブラウザでも幕の上で流す（埋めこみの再生）ための口。続きの秒は同じ表で覚える（横: 動画の覚えはここだけ）
    前の動画: function () { return 前の動画 ? { id: 前の動画, 秒: 続きの秒(前の動画) } : null; },
    動画の位置: function (id, 秒, 総) { 位置を覚える(String(id || ''), +秒, +総); },
    動画ID: function (u) { u = String(u || '').trim(); return /^[\w-]{11}$/.test(u) ? u : 動画ID(u); }
  };
  Object.keys(置き).forEach(function (k) { 口[k] = 置き[k]; });
  // ⚙ 設定の「小窓」の段: 小窓アプリの設定も、宿の設定の窓1つから変える（鍵は橋の一覧の getSetting / setSetting）
  var 部 = 道具.部品;
  var 段 = 道具.設定.置く({ 名前: '小窓', 絵: '📱', 見えた: 小窓の段を描く });
  var 入切 = [['hanashi', '🗨 おしゃべり'], ['handsFree', '🎙 ハンズフリー']]; // 版37（12-27）: イヤホンのときだけ鳴らす は外した（前の小窓の札で、今の小窓アプリは読んでいない＝入れても効いていなかった）。外で黙らせるのは ⚙ 設定 → 声 → 鳴らす決まり
  // 版16（12-21 ケンジ「宿で音が出ない。設定では鳴る様にしてあるはず」）: 🎵 BGM・🔊 声で読む・💭 ひとりごと は、前は小窓アプリの設定に書くだけで
  //   宿のどこも読んでいなかった。宿じゅうの入り切り（しまう 共/音:BGM・音:読む・音:ひとりごと）にして、BGM・チャット・マスコットが読む。
  //   ブラウザ（Chrome）でもこの段に出す。小窓では、アプリに覚えていた入り切りを開いた時に1回うつす（決めた物が宿でも効く）
  var 音の入切 = [['BGM', 'bgm', '🎵 BGM（部屋の曲）'], ['読む', 'voice', '🔊 返事を声で読む'], ['LINE', '', '💚 LINEが来たら 声で知らせる（選んだ人は名前も。中身は読まない）'], ['ひとりごとの声', '', '💭 ひとりごとを声でも言う', false], ['さわった', '', '👆 マスコットやみんなを さわった時に、声で言う']];
  if (橋()) { var 前の小窓 = 口.設定ぜんぶ() || {}; 音の入切.forEach(function (x) { var v = x[1] ? 前の小窓[x[1]] : null; if (v === 'true' || v === 'false') v = v === 'true'; if (typeof v === 'boolean' && 道具.しまう.共に読む('音:' + x[0], null) === null) 道具.しまう.共に書く('音:' + x[0], v); }); }
  function 音の段(段) {
    部.見出し(段, '音');
    音の入切.forEach(function (x) { 部.スイッチ(段, { 字: x[2], 値: 道具.しまう.共に読む('音:' + x[0], x[3] !== false) !== false, 変わる: function (b) { 道具.しまう.共に書く('音:' + x[0], b); if (橋() && x[1]) 道具.小窓.設定を書く(x[1], b); } }); });
    部.空(段, '音はこの入口（' + (橋() ? '小窓' : 'このブラウザ') + '）だけの決まり。ブラウザは、宿のどこかを1回押すと鳴りはじめるよ。家の外や決めた時間に全部黙らせるのは、上の「声」の札の「鳴らす決まり」で。');
  }
  var 動く子たち = [['止まった絵', ''], ['愛莉・星空ドレス', '愛莉_星空ドレス_'], ['愛莉・スタークウェーサー', '愛莉_スタークウェーサー_'], ['奈央・メイド服', '奈央_メイド服_'], ['セツナ', 'セツナ_'], ['ミスト・アオザイ', 'ミスト_アオザイ_']];
  // 版24（12-23）: 服の帳で増えた服も、浮かぶ子に選べる（小窓アプリの入れ直しはいらない。動画は名の頭から取りに行く）
  var 初めの子たち = 動く子たち.length;
  function 増えた服を足す() {
    動く子たち.length = 初めの子たち; var 表 = 道具.動く絵.服の表();
    Object.keys(表).forEach(function (子) { Object.keys(表[子]).forEach(function (服) { var 頭 = 道具.動く絵.名の頭(子, 服); if (!動く子たち.some(function (x) { return x[1] === 頭; })) 動く子たち.push([子 + '・' + 服, 頭]); }); });
  }
  setTimeout(増えた服を足す, 0); 道具.掲示板.聞く(道具.合図.服がふえた, function () { 増えた服を足す(); if (段 && 段.childNodes.length) 小窓の段を描く(); });
  // 版21（12-22 ケンジ「セツナを選択肢に」「立ち絵は選んだ時だけ」）: 浮かぶ子に セツナ。子を選ぶと、その子の動く姿で出す（止まった絵 を選べば止まる）。
  //   動画を待つ間に小窓が出す絵も、立ち絵ではなく その服の動きの1こま目にする（小窓アプリの入れ直しはいらない）
  var 子の動き = { 愛莉: '愛莉_星空ドレス_', 奈央: '奈央_メイド服_', ミスト: 'ミスト_アオザイ_', セツナ: 'セツナ_' };
  function 待つ絵(鍵) { return 鍵 ? 道具.動く絵.止め絵('gh:' + 鍵 + '立つ.webm') || 道具.動く絵.止め絵('gh:' + 鍵 + '歩く.webm') : ''; }
  // 版22（12-22 最低限の試し）: 子を替えてもどすと、選んだ服（スタークウェーサーなど）が はじめの服になっていた。最後に選んだ服を子ごとに覚える
  function 覚えた服(n) { var o = 道具.しまう.読む('子の服', {}) || {}; return 動く子たち.some(function (x) { return x[1] && x[1] === o[n]; }) ? o[n] : 子の動き[n] || ''; }
  function 服を覚える(鍵) { if (!鍵) return; var o = 道具.しまう.読む('子の服', {}) || {}; o[鍵.split('_')[0]] = 鍵; 道具.しまう.書く('子の服', o); }
  function 動く子にする(鍵) {
    服を覚える(鍵);
    口.設定を書く('mascotImage', 待つ絵(鍵));
    口.設定を書く('mascotMotion', 鍵);
  }
  // 前の版で動く子を選んである小窓は、待つ間の絵がほかの子の立ち絵のままなので、開いた時に1回そろえる
  if (橋()) setTimeout(function () { if (口.設定を読む('mascotMotion', '') === 'ミスト_騎士の服-2_') 動く子にする('ミスト_騎士の服_'); /* 1つにまとめた騎士の服へ */ var k = 口.設定を読む('mascotMotion', '') || '', 絵 = 口.設定を読む('mascotImage', '') || ''; if (!k || !動く子たち.some(function (x) { return x[1] === k; })) return; if (口.設定を読む('mascot', '') !== k.split('_')[0]) 口.設定を書く('mascot', k.split('_')[0]); if (絵 !== 待つ絵(k)) 口.設定を書く('mascotImage', 待つ絵(k)); }, 3000);
  // 版15（12-21 ケンジ「着替えも小窓に反映されない」）: 試着室の「この服を着せる」（合図 着替えた）を、小窓の浮いている子にも着せる。
  //   小窓の子と同じ子に着せたときだけ。動く服がある服なら動く子に、ない服なら その服の絵（止まった絵）に。いつもの服なら ちびの絵に戻す
  道具.掲示板.聞く(道具.合図.着替えた, function (d) {
    if (!橋() || !d || !d.子) return;
    var m = /試着2?_([^_\/]+)_(.+)_[^_\/]+\.webp$/.exec(String(d.絵 || '')), 服 = m ? m[2] : 'いつもの';
    var 鍵 = 服 === 'いつもの' ? (d.子 === 'セツナ' ? 'セツナ_' : '') : d.子 + '_' + 服 + '_';
    // 版18（12-22 ケンジ「着せ替えが反映されない」）: 動く服（星空ドレスなど）は 絵 がいつもの絵のまま来るので、動く の名（gh:愛莉_星空ドレス_立つ.webm）から子と服を読む
    var 動の名 = /^gh:([^\/?#%]+_)[^_\/?#%]+\.\w+$/.exec(String(d.動く || ''));
    if (動の名 && 動く子たち.some(function (x) { return x[1] === 動の名[1]; })) 鍵 = 動の名[1];
    var 動く = 動く子たち.some(function (x) { return x[1] && x[1] === 鍵; });
    if (d.子 !== (口.設定を読む('mascot', '愛莉') || '愛莉')) { if (動く) 服を覚える(鍵); return; } // ほかの子の服は覚えておくだけ
    if (動く) return 動く子にする(鍵);
    口.設定を書く('mascotMotion', '');
    口.設定を書く('mascotImage', 服 !== 'いつもの' && /^絵\/[^\/?#%]+\.webp$/.test(String(d.絵 || '')) ? String(d.絵) : '');
  });
  // 版23（12-22 ケンジ「設定でセツナに替えたら、小窓もその瞬間に替わってほしい」）: 宿のマスコットの子（⚙ 🎀 マスコット・試着室）を、小窓の浮いている子にも写す。
  //   ・小窓の中で押した時はその場で。ブラウザやほかの入口で替えた時は、門の共（揃え）が届いた時（3分ごと・小窓をさわった時・しまう／出す時）
  //   ・写すのは宿の側が替わった時だけ（印で見る）。だから「小窓」の段で小窓だけ別の子にした物は、宿の子を替えるまでそのまま
  道具.掲示板.聞く(道具.合図.マスコットの子, function (d) {
    var n = String(d && d.子 || ''); if (!橋() || ['愛莉', 'ミスト', '奈央', 'ヒナタ', 'セツナ'].indexOf(n) < 0) return;
    var 服 = d.服 || {}, 動の名 = /^gh:([^\/?#%]+_)[^_\/?#%]+\.\w+$/.exec(String(服.動く || '')), 鍵 = 動の名 && 動く子たち.some(function (x) { return x[1] === 動の名[1]; }) ? 動の名[1] : '';
    var 静 = !鍵 && /^絵\/試着2?_[^\/?#%]+\.webp$/.test(String(服.絵 || '')) ? String(服.絵) : '';
    var 印 = n + '|' + (鍵 || 静), 前 = 道具.しまう.読む('写した子', null);
    if (!d.押した && (前 === 印 || (前 === null && !d.選んだ))) { if (前 === null) 道具.しまう.書く('写した子', 印); return; }
    道具.しまう.書く('写した子', 印);
    var 今の子 = 口.設定を読む('mascot', '愛莉') || '愛莉';
    if (今の子 !== n) 口.設定を書く('mascot', n);
    if (静) { 口.設定を書く('mascotMotion', ''); 口.設定を書く('mascotImage', 静); }
    else if (鍵 || 今の子 !== n || d.押した) { 鍵 = 鍵 || 覚えた服(n); if ((口.設定を読む('mascotMotion', '') || '') !== 鍵 || 口.設定を読む('mascotImage', '') !== 待つ絵(鍵)) 動く子にする(鍵); }
    if (段 && 段.childNodes.length) 小窓の段を描く();
  });
  // 版25（12-23 けんじ「設定から大きさを変えたのにそのまま」）: 🎀 マスコットの大きさと、小窓アプリの大きさ（mascotScale）を、同じ1つの値にする。
  //   宿で変えた → 小窓アプリへ（つまみを引いている間も、その場で）。小窓の段・2本の指（アプリが __ykOokisa を呼ぶ）で変えた → 宿へ
  //   どちらが新しいかは、前に合わせた値（合わせた大きさ）から動いた方。両方動いていたら、指で変えた小窓の方
  var 大の時 = 0, 大の針 = 0;
  function 近い(a, b) { return Math.abs(a - b) < 0.006; }
  function 小窓の大きさ() { return Number(口.設定を読む('mascotScale', 1)) || 1; }
  function 小窓へ大きさ(v, 途中) {
    clearTimeout(大の針); var 待ち = 大の時 + 90 - Date.now();
    if (途中 && 待ち > 0) { 大の針 = setTimeout(function () { 小窓へ大きさ(v, true); }, 待ち); return; }
    大の時 = Date.now(); if (!近い(小窓の大きさ(), v)) 口.設定を書く('mascotScale', v);
    if (!途中) { 道具.しまう.書く('合わせた大きさ', v); if (段 && 段.childNodes.length) 小窓の段を描く(); }
  }
  function 宿へ大きさ(v) { 道具.しまう.書く('合わせた大きさ', v); 道具.掲示板.出す(道具.合図.マスコットの大きさ, { 大きさ: v, から: '小窓' }); if (段 && 段.childNodes.length) 小窓の段を描く(); }
  道具.掲示板.聞く(道具.合図.マスコットの大きさ, function (d) {
    if (!橋() || !d || d.から === '小窓') return; var 宿 = Number(d.大きさ) || 1;
    if (!d.初め) return 小窓へ大きさ(宿, d.途中);
    var 窓 = 小窓の大きさ(), 前 = Number(道具.しまう.読む('合わせた大きさ', null)) || 0;
    if (近い(窓, 宿)) { 道具.しまう.書く('合わせた大きさ', 宿); return; }
    if (前 ? !近い(窓, 前) : 近い(宿, 1)) 宿へ大きさ(窓); else 小窓へ大きさ(宿);
  });
  if (橋()) window.__ykOokisa = function (v) { v = Number(v); if (v > 0) 宿へ大きさ(v); };
  // 01-02: ランタンと しまった窓のタブが いつも付く側。同じ値を小窓アプリ（設定の鍵 tabSide）にも渡す
  function 側の段(段) {
    部.見出し(段, 'タブがいつも付く側');
    var 帯 = 部.帯(段), 今 = 道具.画面.いつもの側(); 帯.classList.add('小-側');
    ['左', '右'].forEach(function (側) { var b = 部.ボタン(帯, { 字: 側, 形: '小', 押す: function () { 道具.画面.いつもの側(側); if (橋()) 口.設定を書く('tabSide', 側); 小窓の段を描く(); } }); b.setAttribute('aria-pressed', String(今 === 側)); if (今 === 側) b.setAttribute('aria-current', 'true'); });
    部.空(段, 'ランタンも、しまった窓のタブも、みんなこの側へ寄るよ。高さはそのまま。1つだけ反対へ置きたい時は、指で引いて動かしてね。');
  }
  function 側を合わせる() { var v = 橋() ? 口.設定を読む('tabSide', '') : '', 前 = 道具.画面.いつもの側(); if ((v === '左' || v === '右') && v !== 前) 道具.画面.いつもの側(v, !前); } // アプリの側で替えた分。宿でまだ選んでいなければ、1枚ずつの側は残す
  側を合わせる();
  function 小窓の段を描く() {
    段.innerHTML = '';
    音の段(段);
    側の段(段);
    if (!橋()) { 部.空(段, '小窓アプリの中で開くと、ここで小窓の設定（浮かぶ子や大きさ）も変えられるよ。'); return; }
    var 今 = 道具.小窓.設定ぜんぶ() || {};
    部.見出し(段, '入れる・切る');
    入切.forEach(function (x) { 部.スイッチ(段, { 字: x[1], 値: !!今[x[0]], 変わる: function (b) { 道具.小窓.設定を書く(x[0], b); } }); });
    部.ボタン(段, { 字: '節電（マスコットの動きなど）', 絵: '🔋', 押す: function () { 道具.設定.開く('節電'); } });
    部.見出し(段, '浮かぶ子');
    var 子の帯 = 部.帯(段);
    ['愛莉', 'ミスト', '奈央', 'ヒナタ', 'セツナ'].forEach(function (n) { var b = 部.ボタン(子の帯, { 字: n, 形: '小', 押す: function () { 道具.小窓.設定を書く('mascot', n); 動く子にする(覚えた服(n)); 小窓の段を描く(); } }); if (今.mascot === n) b.setAttribute('aria-current', 'true'); });
    var 大の帯 = 部.帯(段); 部.様子(大の帯, '大きさ ' + Math.round((今.mascotScale || 1) * 100) + '%（🎀 マスコットの大きさと同じ）');
    [['小さく', -0.25], ['大きく', 0.25]].forEach(function (x) { 部.ボタン(大の帯, { 字: x[0], 形: '小', 押す: function () { var v = Math.max(0.7, Math.min(4, Math.round(((+今.mascotScale || 1) + x[1]) * 100) / 100)); 道具.小窓.設定を書く('mascotScale', v); 宿へ大きさ(v); } }); });
    // 版14（12-21 ケンジ「マスコットを動くモーションの子から選べるように。たまに歩いたり寝たり」）: 動く子（絵/動く服 の透明な動画）
    部.見出し(段, '動く子（ときどき歩く・座る・寝る）');
    var 動の帯 = 部.帯(段);
    動く子たち.forEach(function (x) {
      var b = 部.ボタン(動の帯, { 字: x[0], 形: '小', 押す: function () { if (x[1]) 道具.小窓.設定を書く('mascot', x[1].split('_')[0]); 動く子にする(x[1]); 小窓の段を描く(); } });
      if ((今.mascotMotion || '') === x[1]) b.setAttribute('aria-current', 'true');
    });
    部.見出し(段, 'スマホの許可');
    部.ボタン(段, { 字: '小窓の許可の画面を開く', 絵: '🔐', 押す: function () { 道具.小窓.小窓の設定(); } });
    部.空(段, 'マイク・通知・ほかのアプリの上に出す、の許可は、スマホの決まりで小窓の画面からしか出せないよ。');
  }
  // 小窓の浮かぶ愛莉を長押しすると、小窓は宿の __ykSettei() を呼ぶ（橋の一覧）。新しい宿では ⚙ 設定の「小窓」の段を開く
  if (橋()) window.__ykSettei = function () { 道具.設定.開く('小窓'); };

  // 版9: 新しい小窓（jp.kenji.komado2）の重ね窓。部屋・上の帯・浮く子は出さず（小窓が自分で描く）、ランタン・チャット・メニュー・窓だけを透明な宿で出す。
  //   アプリはランタンを押すと __ykOpen('話す', y)、マスコットを押すと __ykOpen('メニュー')。チャット・メニュー・窓が全部閉じたら close を呼ぶ（灯を動かした時は その場で lanternAt(y)）
  // 新しい小窓は宿を全画面のまま読みこむこともある。だから仕組みはいつも入れておき、
  // 透かす・閉じたら返すは data-小窓 が付いている間だけ（付け外しはアプリが行う）
  if (橋() && typeof 橋().komadoMode === 'function') {
    var 根 = document.documentElement; if (呼ぶ('komadoMode') === true) 根.setAttribute('data-小窓', '');
    var 灯 = function () { return document.querySelector('.土台-灯'); };
    var 開いている = function () {
      if (根.hasAttribute('data-話す')) return true;
      var m = document.querySelector('.土台-メニュー'); if (m && !m.hidden) return true;
      return !!document.querySelector('[data-窓]:not([hidden]),body>.部-選び'); // 版29: 選ぶ札（「何を作る？」など）だけが出ている間も 小窓は開いたまま
    };
    // 版27（12-23 電池）: 小窓を閉じている間は、宿を休ませる（土台の「宿の休み」）。開く・全画面になる（data-小窓 が外れる）時は その場で起こす
    var 出ていない = function () { return 根.hasAttribute('data-小窓') && !温め中 && !開いている(); }, 休みを見る = function () { if (出ていない()) 道具.小窓.休み.閉じた(出ていない); else 道具.小窓.休み.起きる(); };
    setInterval(休みを見る, 5000); try { new MutationObserver(休みを見る).observe(根, { attributes: true, attributeFilter: ['data-小窓', 'data-話す'] }); } catch (e) { }
    var 閉じ待ち = 0, 開けた時 = 0, 温め中 = false, 温め時計 = 0;
    // 今出しているもの: メニューだけのときは 'メニュー'（小窓はマスコットを出したままにする）、ほかは '他'
    var 前の種類 = '', 前のメニュー = false;
    var 種類を知らせる = function () {
      if (!根.hasAttribute('data-小窓')) return;
      var m = document.querySelector('.土台-メニュー'), メニュー = !!(m && !m.hidden);
      // チャットの間だけマスコットを隠す（宿の中と同じ）。メニューや窓の間は出したまま（ケンジ「メニューから押すと一瞬マスコットが消える」）
      var k = 根.hasAttribute('data-話す') ? '他' : 'メニュー';
      if (k !== 前の種類) { 前の種類 = k; 呼ぶ('panelKind', [k]); }
      if (メニュー) { // マスコットがメニューの後ろに隠れないように（出る動きが終わってから測る）
        var 測る = function () { if (m.hidden) return; var r = m.getBoundingClientRect(); 呼ぶ('menuRect', [String(r.top), String(r.bottom)]); };
        requestAnimationFrame(測る); setTimeout(測る, 450);
      } else if (前のメニュー) 呼ぶ('menuRect', ['-1', '-1']); // メニューが閉じたら、よけたマスコットを戻す
      前のメニュー = メニュー;
    };
    var 見張る = function () {
      種類を知らせる();
      clearTimeout(閉じ待ち);
      if (!根.hasAttribute('data-小窓')) return;
      閉じ待ち = setTimeout(function () {
        if (!根.hasAttribute('data-小窓') || 温め中) return;
        if (Date.now() - 開けた時 < 300) { 見張る(); return; }
        if (開いている()) return;
        呼ぶ('close');
      }, 360);
    };
    // 版13（12-21 ケンジ「最小化した窓の札、メニューを閉じると消える。ランタンと同じく常に出して」）: 左の札の一覧を小窓に渡す。小窓が閉じている間は小窓が自分で描く
    var 札を探す = function (名) { var a = document.querySelectorAll('.wk-左の札'); for (var i = 0; i < a.length; i++) if (a[i].title === 名) return a[i]; return null; };
    var 前の札 = '', 札の時計 = 0;
    var 札を知らせる = function () {
      clearTimeout(札の時計);
      札の時計 = setTimeout(function () {
        var 列 = Array.prototype.map.call(document.querySelectorAll('.wk-左の札'), function (b) { var e = b.querySelector('.wk-札の絵'); var h = b.高さ ? b.高さ() : { 縦: 0.4 }, o = { 名: b.title, 絵: e ? e.textContent : '🗔', y: h.縦 }; if (h.横 != null) o.横 = h.横; var 側 = b.側 ? b.側() : { 縦: '左' }; o.側 = 側.縦; if (側.横) o.横側 = 側.横; if (b.hasAttribute('data-赤')) o.赤 = true; return o; }); // y＝縦の時の何割・横＝横の時（まだ動かしていなければ無し）・側／横側＝'左'か'右'（同じ分け方）・赤＝録っている間だけ
        var j = JSON.stringify(列); if (j === 前の札) return; 前の札 = j; 呼ぶ('tabs', [j]);
      }, 120);
    };
    new MutationObserver(札を知らせる).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-y', 'data-端', 'data-赤'] });
    札を知らせる();
    new MutationObserver(見張る).observe(根, { attributes: true, attributeFilter: ['data-話す'] });
    new MutationObserver(見張る).observe(document.body, { attributes: true, subtree: true, attributeFilter: ['hidden'] });
    new MutationObserver(function (a) { if (a.some(function (x) { return Array.prototype.some.call(x.removedNodes, function (n) { return n.classList && n.classList.contains('部-選び'); }); })) 見張る(); }).observe(document.body, { childList: true });
    // 版26（12-23 けんじ「移動した位置になるように」）: 灯の高さは1つの値。宿の中で指で動かした時だけ、その場でアプリへ渡す
    //   （前は閉じるたびに宿の灯の高さを測って返していたので、⚙ を先に開いた時などに 古い高さへ戻ることがあった）
    //   側 = '左'|'右'（無ければ 側は今のまま。下の3つとも同じ）
    window.__ykAkari = function (y, 全, 側) { var l = 灯(); if (l && l.側にする && 側) l.側にする(側); if (l && l.高さにする && y != null) l.高さにする(y, 全); return true; };
    // 版29（12-23 けんじ「このタブも動かせるように」）: 小窓が閉じている間に、アプリの側でタブを引いて置いた。宿が覚えて、次に開いた時も同じ所に出す
    window.__ykFuda = function (名, y, 全, 側) { var b = 札を探す(String(名)); if (b && b.側にする && 側) b.側にする(側); if (b && b.高さにする) b.高さにする(y, 全); return !!b; };
    灯を待つ();
    function 灯を待つ() { var l = 灯(); if (l) l.addEventListener('置いた', function (e) { 呼ぶ('lanternAt', [String(e.detail)]); }), l.addEventListener('側を替えた', function (e) { if (typeof 橋().lanternSide === 'function') 呼ぶ('lanternSide', [e.detail]); }); else setTimeout(灯を待つ, 300); }
    // アプリが宿の外へ出る時（端末のホーム・ほかのアプリ）に呼ぶ口。開いている窓をみんなタブにし、チャットとメニューを閉じる。録音と会話は止めない
    //   ほかのアプリの上にタブを出す時も この口だけを使う: __ykShimau() の 名 と tabs の一覧で描き、押されたら __ykOpen('札:名', y, 全, 側)
    window.__ykShimau = function () { return 道具.画面.みなしまう(); };
    window.__ykOpen = function (何, y, 全, 側) {
      道具.小窓.休み.起きる(); 開けた時 = Date.now(); if (window.__ykSync) window.__ykSync(); // ほかの入口で替えた決めを、待たずに見に行く
      if (温め中) { clearTimeout(温め時計); 温め中 = false; 道具.画面.ホームへ(); } // 温めの途中で開かれたら、温めはやめる
      側を合わせる(); window.__ykAkari(y, 全, 側);
      if (typeof 何 === 'string' && 何.indexOf('札:') === 0) { var 札 = 札を探す(何.slice(2)); if (札) 札.click(); else 道具.画面.メニューを開く(true); return true; }
      if (何 === 'メニュー') { 道具.画面.メニューを開く(true); 道具.掲示板.出す(道具.合図.マスコットをさわった, { 子: String(口.設定を読む('mascot', '') || '') }); } // 版30: 浮かぶ子をさわった
      else if (!何 || 何 === '話す') 道具.画面.話すを開く(true);
      else 道具.画面.ページを見せる(String(何));
      return true;
    };
    // 温め: 宿を読みこんだあと、見えないまま一度チャットを開いて閉じる。1回目に開くときも速くなる
    window.__ykWarm = function () {
      if (!根.hasAttribute('data-小窓') || 根.hasAttribute('data-話す')) return false;
      道具.小窓.休み.起きる(); 温め中 = true; 道具.画面.話すを開く(true);
      温め時計 = setTimeout(function () { 道具.画面.ホームへ(); 温め時計 = setTimeout(function () { 温め中 = false; }, 900); }, 1500);
      return true;
    };
    // 小窓のメニューの「ホーム」: 重ね窓を閉じて、小窓のアプリで宿をまるごと開く（ケンジ「ホーム押しても宿に飛ばない」）
    window.__ykHome = function () { if (!根.hasAttribute('data-小窓') || typeof 橋().openFull !== 'function') return false; 道具.画面.ホームへ(); 呼ぶ('openFull'); return true; };
    // 版を知っている小窓（v3.6 から）の戻るボタン: 1つだけ戻る。true = 戻したので、小窓は開いたまま。false = もう戻る物が無い
    window.__ykBack1 = function () { return !!道具.画面.端末で戻る(); };
    // v3.5 までの小窓の戻るボタン（1回で小窓を閉じる作り）: 開いているもの（メニュー・チャット・窓）を全部閉じる → 見張りが close を呼ぶ
    window.__ykBack = function () { window.土台.選ぶ板.閉じる(); 道具.画面.ホームへ(true); return true; }; // 版29: 小さくしてある窓の札は残す（前は戻るボタンで札まで消えていた）
  }
});
