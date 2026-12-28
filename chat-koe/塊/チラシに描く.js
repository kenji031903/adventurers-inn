// チラシに描く（版1）2026-12-28 セツナ（頼まれた事: チラシの上で絵を描く・書庫の絵の画風を変えて貼る）
//  作業場のチラシの「🖌 絵を描く」の面。描くのも検めるのも 部品 塊/参考の絵.js（門の /_e の1か所）。ここは 頼む → 見る → 紙に貼る だけ
//  ・参考が1枚で 言葉が無い時は、その絵の画風だけを替える。言葉があれば、参考を見ながら描く
//  ・まわりが白い絵は、白を抜いて貼る（端からつながった白だけ。中の白は残す）
//  ・話の欄からも同じ道: 読み取る(文, 絵つき, 絵を選んでいるか) が { 文, 風, 所, そのまま } を返した時だけ、手紙を出さずにここへ来る
window.チラシに描く = (function () {
  var 風の語 = [['やわらか', /いらすと|イラスト風|やわらか|ゆるい|ゆるく|手描き|てがき|クリップアート/], ['水彩', /水彩/], ['絵本', /絵本/], ['アニメ', /アニメ|漫画風|マンガ風/], ['線画', /線画|ペン画|線だけ/], ['和風', /和風|浮世絵|版画|年賀状/], ['切り絵', /切り絵|貼り絵/]];
  var 貼る語 = /(?:、|。|\s)*(?:それを?|これを?)?(?:ここ|そこ|この所|(?:いちばん|一番)?(?:右|左)?(?:の)?(?:上|下)?(?:の(?:方|ほう|すみ|隅|角))?|(?:まん|真ん)中|空いてる所|あいてる所)(?:に|へ)(?:貼っ|はっ|置い|おい|入れ|足し|のせ|載せ)(?:て|といて|ておいて)?(?:ほしい|欲しい|くれる|ください|ね|よ)*[。！!？?～~\s]*$/;
  function 風は(t) { for (var i = 0; i < 風の語.length; i++) if (風の語[i][1].test(t)) return 風の語[i][0]; return ''; }
  function 所は(t) { var m = /(右|左)?(?:の)?(上|下)(?:の(?:方|ほう|すみ|隅|角))?(?:に|へ)/.exec(t); if (m) return (m[1] || '') + m[2]; m = /(右|左)(?:に|へ)(?:貼|は|置|お|入|足|の|載)/.exec(t); return m ? m[1] : /(?:まん|真ん)中/.test(t) ? '中' : ''; }
  // 話の欄の言葉 → 絵の頼みなら { 文, 風, 所, そのまま }。ちがえば null（いつもの手紙へ）
  function 読み取る(元, 絵つき, 絵を選び) {
    var t = String(元 || '').split(/\n*🖼 書庫の絵 \d+枚/)[0].trim(); if (!t) return null; var 風 = 風は(t), 替 = /画風|絵柄|タッチ|作風/.test(t) || !!風 && /風|に(?:し|変|替|か)/.test(t);
    var 描 = /描い|画い|書き起こ|生成|(?:絵|イラスト|カット|挿絵|さし絵)を?(?:、|\s)*(?:ひとつ|1つ|一つ|1枚|一枚)?(?:作っ|つくっ|かい)/.test(t), 貼 = 貼る語.test(t);
    if (!(絵つき ? 替 || 描 || 貼 : 絵を選び ? 替 || 描 : 描)) return null;
    var 文 = t.replace(貼る語, '').trim(); if (絵つき && !替 && !描) return { 文: '', 風: '', 所: 所は(t), そのまま: true };
    if (!絵つき && !絵を選び) return { 文: 文, 風: 風, 所: 所は(t) };
    var 残 = 文.replace(/(?:こ|そ)の(?:絵|画像|写真|イラスト)?|これ|それ|絵|画像|画風|絵柄|タッチ|作風|だけ|いらすとや?|イラスト|やわらかい?|ゆるい|ゆるく|手描き|てがき|クリップアート|水彩画?|絵本|アニメ|漫画|マンガ|線画|ペン画|和風|浮世絵|版画|年賀状|切り絵|貼り絵|風|っぽい|っぽく|みたい|感じ|変えて|替えて|かえて|描き直して|描いて|して|ほしい|欲しい|ください|[のをにでなはがとよね、。！!？?～~\s]/g, '');
    return { 文: 残.length > 2 ? 文 : '', 風: 風, 所: 所は(t) };
  }

  // 端からつながった白を抜く。c = canvas → 抜けた割合（0 = 端が白くないので 何もしない）
  function 白を抜く(c) {
    var w = c.width, h = c.height, g = c.getContext('2d'), d = g.getImageData(0, 0, w, h), a = d.data, 見 = new Uint8Array(w * h), 積 = [], 端 = 0, 端白 = 0, 数 = 0, i, x, y;
    function 白(k) { var r = a[k * 4], q = a[k * 4 + 1], b = a[k * 4 + 2]; return Math.min(r, q, b) >= 236 && Math.max(r, q, b) - Math.min(r, q, b) <= 14; }
    function 置(k) { if (!見[k] && 白(k)) { 見[k] = 1; 積.push(k); } }
    for (x = 0; x < w; x++) [x, (h - 1) * w + x].forEach(function (k) { 端++; if (白(k)) 端白++; }); for (y = 0; y < h; y++) [y * w, y * w + w - 1].forEach(function (k) { 端++; if (白(k)) 端白++; });
    if (端白 / 端 < 0.6) return 0;
    for (x = 0; x < w; x++) { 置(x); 置((h - 1) * w + x); } for (y = 0; y < h; y++) { 置(y * w); 置(y * w + w - 1); }
    while (積.length) { i = 積.pop(); 数++; x = i % w; if (x) 置(i - 1); if (x < w - 1) 置(i + 1); if (i >= w) 置(i - w); if (i < w * (h - 1)) 置(i + w); }
    for (i = 0; i < w * h; i++) {
      if (見[i]) { a[i * 4 + 3] = 0; continue; } x = i % w; // ふちの1粒は、白いほど うすく（白いふち取りを残さない）
      if ((x && 見[i - 1]) || (x < w - 1 && 見[i + 1]) || (i >= w && 見[i - w]) || (i < w * (h - 1) && 見[i + w])) a[i * 4 + 3] = Math.max(60, Math.min(255, (255 - Math.min(a[i * 4], a[i * 4 + 1], a[i * 4 + 2])) * 4));
    }
    g.putImageData(d, 0, 0); return 数 / (w * h);
  }
  function 絵に(b) { return new Promise(function (ok, ng) { var u = URL.createObjectURL(b), i = new Image(); i.onload = function () { var c = document.createElement('canvas'); c.width = i.naturalWidth; c.height = i.naturalHeight; c.getContext('2d').drawImage(i, 0, 0); URL.revokeObjectURL(u); ok(c); }; i.onerror = function () { URL.revokeObjectURL(u); ng({ わけ: '絵が開けなかったよ' }); }; i.src = u; }); }
  function 字から(道具, u) { var m = /^data:([^;,]+);base64,/.exec(u); return 道具.荷物.b64から(u.slice(m[0].length), m[1]); }

  // 借 = { 道具, 蔵, 知, 重ねる(題, やめた) → { 中, 閉 }, 絵を置く(Blob) → { 名, w, h }, 書庫の絵(段々) → [Blob], 貼る({ 名, w, h }, 所) }
  // o = { 文, 風, 所, 参考: [Blob], 段々, すぐ, 替える(名, w, h) }
  function 開く(借, o) {
    o = o || {}; var 道具 = 借.道具, 部 = 道具.部品, 要 = 部.要, 参 = window.参考の絵, 生きて = true, 面 = 借.重ねる(o.替える ? 'この絵を描き直す' : '絵を描く', function () { 生きて = false; }), 中 = 要('div', 'cr-描', 面.中), 描き中 = false, 風 = o.風 || 借.蔵.読む('絵の画風', 'やわらか'), 風々 = [['おまかせ', 'おまかせ（参考の絵のまま）']].concat(参.画風々);
    var 参台 = 要('div', '', 中), 欄箱 = 参.欄(参台, 道具, { 書庫から: function () { 道具.掲示板.出す(道具.合図.書庫の絵を選ぶ, { 宛: '作業場' }); }, 変わった: function () { if (描くボ) 塗る(); } });
    var 欄 = 部.欄(中, { 字: '何を描く？', 複数: true, 値: o.文 || '', 印: '例: 初日の出と富士山' }); 欄.maxLength = 300; 欄.addEventListener('input', 塗る); 欄.addEventListener('paste', function (e) { if (欄箱.貼る(e)) e.stopPropagation(); });
    var 列 = 要('div', 'cr-描列', 中), 風ボ = 部.ボタン(列, { 字: '画風', 押す: function () { 部.選ぶ札(風ボ, { 題: '画風', 候補: 風々.map(function (x) { return { 名: x[1], 鍵: x[0], 今: x[0] === 風 }; }), 選んだ: function (n, x) { 風 = x.鍵; 借.蔵.書く('絵の画風', 風); 塗る(); } }); } }), 描くボ = 部.ボタン(列, { 字: '🖌 描く', 形: '送る', 押す: 描く }), 出 = 要('div', 'cr-描出', 中);
    function だけか() { return 欄箱.数() === 1 && 欄箱.空き() === 参.上限 - 1 && !欄.value.trim(); } // 参考1枚（宿の子は2枚分なので 別）・言葉なし = 画風だけ替える
    function 塗る() { var だけ = だけか(); 風ボ.textContent = '🎨 ' + 風 + ' ▾'; 描くボ.textContent = だけ ? '🎨 画風を替える' : '🖌 描く'; 描くボ.disabled = 描き中 || 欄箱.だめがある() || (だけ ? 風 === 'おまかせ' : !欄.value.trim()); 欄.placeholder = 欄箱.数() ? '空のままなら、画風だけ替えるよ' : '例: 初日の出と富士山'; }
    function 描く() {
      if (描き中 || !生きて) return; var だけ = だけか(), 文 = 欄.value.trim(), 今風 = 風; if (!だけ && !文) return; 描き中 = true; 塗る(); 出.textContent = ''; var t0 = Date.now(), 待 = 要('div', 'cr-待', 出, '描いているよ…'), 時 = setInterval(function () { if (!待.isConnected) return clearInterval(時); 待.textContent = '描いているよ… ' + Math.round((Date.now() - t0) / 1000) + '秒'; }, 1000); 待.setAttribute('role', 'status');
      欄箱.渡す().then(function (x) { if (だけ) return 参.画風を替える(道具, 参.出を(字から(道具, x.参考[0].字), x.参考[0].出), 今風); return 参.描く(道具, { 文: 文, 参考: x.参考, 手本: x.手本, 形: x.参考.length ? 'もと' : 'しかく', 絵柄: 今風 }); }).then(function (r) { if (生きて) 見せる(字から(道具, r.絵)); }, function (e) {
        if (!生きて) return; if (e && e.参考の番 != null && e.種) 欄箱.だめな番(e.参考の番, e.わけ); 出.textContent = ''; 要('div', 'cr-注', 出, 参.わけ字(e));
      }).then(function () { clearInterval(時); 描き中 = false; if (生きて) 塗る(); });
    }
    function 見せる(b) {
      return 絵に(b).then(function (c) {
        出.textContent = ''; var 抜 = document.createElement('canvas'); 抜.width = c.width; 抜.height = c.height; 抜.getContext('2d').drawImage(c, 0, 0); var 割 = 白を抜く(抜), 抜くか = 割 > 0.03 && 割 < 0.97, 見 = 要('div', 'cr-描見', 出), 貼り中 = false;
        function 映す() { 見.textContent = ''; 見.appendChild(抜くか ? 抜 : c); } 映す();
        if (抜くか) { var l = 要('label', 'cr-行', 出), k = 要('input', '', l); k.type = 'checkbox'; k.checked = true; 要('span', '', l, 'まわりの白を抜く'); k.onchange = function () { 抜くか = k.checked; 映す(); }; }
        出.appendChild(window.ボタンの列.作る([{ 絵: '📌', 字: o.替える ? '入れかえる' : '紙に貼る', 主: true, 押す: function () {
          if (貼り中) return; 貼り中 = true; new Promise(function (ok) { (抜くか ? 抜 : c).toBlob(ok, 'image/png'); }).then(借.絵を置く).then(function (x) { 生きて = false; 面.閉(); if (o.替える) o.替える(x.名, x.w, x.h); else 借.貼る(x, o.所 || ''); }).catch(function (e) { 貼り中 = false; 借.知('貼れなかったよ（' + String(e && (e.わけ || e.message) || e).slice(0, 60) + '）'); });
        } }, { 絵: '🎲', 字: 'もう1枚', 押す: 描く }, { 絵: '✏', 字: '続きを直す', 押す: function () { 欄箱.空に(); 欄箱.入れる(参.出を(b, { 種: '描いた絵' })); 風 = 'おまかせ'; 欄.value = ''; 塗る(); 欄.placeholder = '例: 帽子を赤くして。ほかは そのまま'; 欄.focus(); } }], { 名: 'この絵にする事' }).箱);
        try { 見.scrollIntoView({ block: 'center' }); } catch (e) { }
      });
    }
    function 書庫から(段々) { return 借.書庫の絵(段々.slice(0, 欄箱.空き())).then(function (列) { 列.forEach(function (b) { if (b) 欄箱.入れる(b); }); if (列.some(function (b) { return !b; })) 借.知('読めなかった絵があるよ。電波のいい所で もう一度ね'); }); }
    (o.参考 || []).forEach(function (b) { 欄箱.入れる(b); }); 塗る();
    var 先 = o.段々 && o.段々.length ? 書庫から(o.段々) : Promise.resolve(); 先.then(function () { if (!生きて) return; 塗る(); if (o.すぐ && !描くボ.disabled) 描く(); });
    return { 開いているか: function () { return 生きて && 中.isConnected; }, 書庫から: 書庫から };
  }
  return { 開く: 開く, 読み取る: 読み取る, 白を抜く: 白を抜く };
})();
