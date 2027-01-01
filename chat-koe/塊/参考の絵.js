// 参考の絵（版1）2026-12-28: 「言葉＋参考の絵」で描く時の、ただ1つの部品。「絵」の窓・チラシ・ほかの塊が 後読み係.読む('塊/参考の絵.js', '参考の絵') で借りる
//   ・参考の絵.描く(道具, { 文, 参考: [Blob か data: の字 …4枚まで], 手本, 形, 絵柄 }) → Promise<{ 絵: 'data:…', 残り }>。だめなら { わけ, 参考の番?, 種? } を投げる
//   ・参考の絵.画風を替える(道具, 絵(Blob), 絵柄) → 同じ形。言葉は要らない・縦横は元のまま
//   ・参考の絵.欄(親, 道具, { 棚から(受け), 変わった() }) → 参考を集める所（写真・撮る・貼る・リンク・棚・書庫・宿の子）。{ 足す(files), リンク(字), 貼る(ev), 小窓の貼り(), 空に(), 数(), 渡す() → Promise<{参考, 手本}>, だめな番(i, わけ) }
//   ・参考の絵.切る(道具, 絵(Blob)) → Promise<Blob か null>。枠を指で動かして切り抜く板
//   ・参考の絵.リンクから(道具, 字) → Promise<Blob>。絵の住所でも、ページの住所（代表の絵）でも
//   ・参考の絵.出を(Blob, { 種: '写真'|'貼りつけ'|'リンク'|'棚'|'書庫'|'描いた絵', 元, メモ, 印 }) → 同じ Blob。その絵の出どころを覚えて、描く時に門へ渡す（門が「描いた時の覚え」に残し、返事の 印 で引ける）
//   描くのも検めるのも 門の /_e（yado-e.js・yado-sankou.js）の1か所。渡すのは 長い辺504の JPEG に描き直した物（撮った場所などの覚えは消える）。本物の人の写真・ほかの作品のキャラは 門が断る
(function (g) {
  var 上限 = 4, 子たち = { セツナ: '絵/セツナ/顔_元の色.webp', 愛莉: '絵/愛莉/顔.webp?v=3', ミスト: '絵/ミスト/顔.webp', 奈央: '絵/奈央/顔.webp' }, 子の分 = 2;
  var 画風々 = [['水彩', '🎨 水彩'], ['絵本', '📖 絵本'], ['やわらか', '🌸 やわらかいイラスト'], ['アニメ', '✨ アニメ'], ['線画', '✒ 線画'], ['和風', '🎐 和風'], ['切り絵', '✂ 切り絵']];
  var 形 = '.sn{display:flex;flex-direction:column;gap:8px}.sn-並{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.sn-並:empty{display:none}.sn-品{position:relative;min-width:0}.sn-品 img{display:block;width:100%;aspect-ratio:1;object-fit:cover;border-radius:var(--角);border:2px solid var(--枠);background:#fff}.sn-品[data-状=だめ] img{border-color:var(--危ない);opacity:.55}.sn-品[data-状=よい] img{border-color:var(--良い)}' +
    '.sn-番{position:absolute;left:4px;top:4px;min-width:24px;height:24px;padding:0 6px;border-radius:12px;background:#222d;color:#fff;font-size:13px;font-weight:700;line-height:24px;text-align:center}.sn-外す{position:absolute;right:-6px;top:-8px;width:44px;height:44px;border:0;background:none;padding:0;font:inherit;cursor:pointer}.sn-外す b{display:block;width:26px;height:26px;margin:9px;border-radius:13px;background:#222d;color:#fff;font-size:14px;line-height:26px;text-align:center}' +
    '.sn-様{font-size:12px;line-height:1.35;text-align:center;margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sn-わけ{display:flex;gap:8px;align-items:center;font-size:13px;line-height:1.5;padding:8px 10px;border:1px solid var(--危ない);border-radius:var(--角)}.sn-わけ>span{flex:1 1 0;min-width:0}.sn-足し{display:flex;gap:6px;align-items:flex-end}.sn-足し>.部-欄{flex:1 1 0;min-width:0;margin:0}.sn [hidden]{display:none!important}' +
    '.sk2{position:fixed;inset:0;z-index:99995;background:#000c;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px;box-sizing:border-box}.sk2-場{position:relative;line-height:0;touch-action:none;user-select:none;-webkit-user-select:none;overflow:hidden}.sk2-場 img{display:block;max-width:calc(100vw - 32px);max-height:calc(100dvh - 190px);pointer-events:none}.sk2-枠{position:absolute;box-sizing:border-box;border:2px solid #fff;box-shadow:0 0 0 9999px #0008;cursor:move;touch-action:none}.sk2-角{position:absolute;width:44px;height:44px;touch-action:none}.sk2-角::after{content:"";position:absolute;inset:12px;background:#fff;border:2px solid #333;border-radius:4px}.sk2-文{color:#fff;font-size:14px;line-height:1.5;text-align:center}.sk2-下{width:min(420px,100%)}';
  function 要(t, c, 親, 字) { var e = document.createElement(t); if (c) e.className = c; if (字 != null) e.textContent = 字; if (親) 親.appendChild(e); if (t === 'button') e.type = 'button'; return e; }
  function 見た目() { if (!document.getElementById('sn-形')) 要('style', '', document.head, 形).id = 'sn-形'; }
  function わけ字(e) {
    var m = String(e && (e.わけ || e.message) || e || '');
    return /門がない/.test(m) ? '絵を描けるのは、いつもの宿（本人確認のある住所）だけだよ' : /本人確認/.test(m) ? '本人確認が切れたみたい。宿を開き直してね' : /Failed to fetch|Load failed|NetworkError/i.test(m) ? '電波が届かないみたい' : m || 'うまくいかなかった';
  }
  var 出々 = new WeakMap(); function 出を(b, 出) { if (b instanceof Blob && 出 && !出々.has(b)) 出々.set(b, 出); return b; } function 出は(b) { return b instanceof Blob && 出々.get(b) || null; }
  function 塊に(x) { if (x instanceof Blob) return Promise.resolve(x); var m = /^data:([^;,]+);base64,/.exec(String(x)); if (!m) return fetch(String(x)).then(function (r) { return r.blob(); }); try { var t = atob(String(x).slice(m[0].length)), a = new Uint8Array(t.length); for (var i = 0; i < t.length; i++) a[i] = t.charCodeAt(i); return Promise.resolve(new Blob([a], { type: m[1] })); } catch (e) { return Promise.reject(new Error('絵として読めなかった')); } }
  function 軽く(道具, 絵) { return 塊に(絵).then(function (b) { return 道具.荷物.縮める(b, { 型: 'image/jpeg', 段: [[504, 0.92], [504, 0.75]], 重さ: 270000, 下地: true }); }).then(function (r) { return 道具.荷物.b64にする(r.blob).then(function (b) { return { 字: 'data:image/jpeg;base64,' + b, 幅: r.幅, 高さ: r.高さ, 出: 出は(絵) }; }); }); }
  function 送る(道具, q) { return 道具.口.絵を描く({ 描く: q }).then(function (r) { if (!r || !r.絵) throw { わけ: r && r.だめ ? (r.参考の番 != null ? r.だめ : 'それは描けないの（' + r.だめ + '）。言い方を変えてみてね') : r && r.わけ || '返事が読めない', 参考の番: r && r.参考の番, 種: r && r.種, 残り: r && r.残り }; return r; }); }
  function 描く(道具, q) { return Promise.all((q.参考 || []).slice(0, 上限).map(function (x) { return x && x.字 ? x : 軽く(道具, x); })).then(function (列) { return 送る(道具, { 文: q.文 || '', 手本: q.手本 || '', 形: q.形 || 'たて', 絵柄: q.絵柄 || 'おまかせ', 参考: 列.map(function (x) { return x.字; }), 出どころ: 列.map(function (x) { return x.出 || null; }), 比: 列[0] && 列[0].幅 / 列[0].高さ }); }); }
  function 画風を替える(道具, 絵, 絵柄) { return 軽く(道具, 絵).then(function (x) { return 送る(道具, { 画風だけ: true, 絵柄: 絵柄, 参考: [x.字], 出どころ: [x.出], 形: 'もと', 比: x.幅 / x.高さ }); }); }
  function 住所か(t) { t = String(t || '').trim(); var m = /https?:\/\/[^\s<>"'、。）)]+/i.exec(t); return m ? m[0] : ''; }
  function リンクから(道具, 字) {
    var u = 住所か(字); if (/^data:image\/(png|jpeg|webp|gif);base64,/.test(String(字 || '').trim())) return 塊に(String(字).trim()); if (!u) return Promise.reject({ わけ: 'https:// で始まるリンクを入れてね' });
    return 道具.口.絵を描く({ リンク: u }).then(function (r) { if (!r || !r.blob) throw r || { わけ: '返事が読めない' }; return 出を(r.blob, { 種: 'リンク', 元: u }); });
  }
  function 貼り物(cd) { var a = []; if (!cd) return a; [].slice.call(cd.items || []).forEach(function (x) { if (x.kind === 'file') { var f = x.getAsFile(); if (f) a.push(f); } }); if (!a.length) a = [].slice.call(cd.files || []); return a.filter(function (f) { return /^image\//.test(f.type); }); }

  // 「貼る」のボタン: いまコピーしてある物を読む → { 絵: Blob } か { リンク: 字 }。小窓のアプリでは アプリが渡す
  function コピーを読む(道具) {
    if (道具.小窓 && 道具.小窓.画像を貼れる && 道具.小窓.画像を貼れる()) { var x = 道具.小窓.貼る画像(); return x && x.b64 ? Promise.resolve({ 絵: 出を(道具.荷物.b64から(x.b64, x.型), { 種: '貼りつけ' }) }) : Promise.reject({ わけ: x && x.わけ || 'コピーした画像が見つからなかったよ' }); }
    var だめ = { わけ: 'ボタンからは読めなかったの。書く欄を長押しして 貼りつけてね（パソコンは Ctrl+V）' }; if (!navigator.clipboard || !navigator.clipboard.read) return Promise.reject(だめ);
    return navigator.clipboard.read().then(null, function () { throw だめ; }).then(function (列) {
      var 絵 = null, 字 = null; 列.forEach(function (c) { var t = c.types.filter(function (t) { return /^image\//.test(t); })[0]; if (t && !絵) 絵 = c.getType(t); else if (c.types.indexOf('text/plain') >= 0 && !字) 字 = c.getType('text/plain'); });
      if (絵) return 絵.then(function (b) { return { 絵: 出を(b, { 種: '貼りつけ' }) }; }); if (!字) throw { わけ: 'コピーした画像が見つからなかったよ' };
      return 字.then(function (b) { return b.text(); }).then(function (t) { if (!住所か(t)) throw { わけ: 'コピーした物は、絵でも リンクでも なかったよ' }; return { リンク: t }; });
    });
  }

  // ---------- 切り抜き（枠を指で動かす・角を引く）
  function 切る(道具, 絵, 文) {
    見た目(); return new Promise(function (ok) {
      var 済 = false, u = URL.createObjectURL(絵), 幕 = 要('div', 'sk2', document.body), 枠値 = { x: 0.08, y: 0.08, w: 0.84, h: 0.84 }, 引 = null, 小 = 0.06; 幕.setAttribute('role', 'dialog'); 幕.setAttribute('aria-label', '切り抜く'); 幕.setAttribute('data-払いなし', '');
      function 終(r) { if (済) return; 済 = true; document.removeEventListener('keydown', 鍵, true); 幕.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 1000); ok(r); }
      function 鍵(e) { if (e.key === 'Escape') { e.stopPropagation(); 終(null); } } document.addEventListener('keydown', 鍵, true);
      要('div', 'sk2-文', 幕, 文 || '使う所だけを枠に入れてね。角を引くと大きさが変わるよ');
      var 場 = 要('div', 'sk2-場', 幕), i = 要('img', '', 場), 枠 = 要('div', 'sk2-枠', 場); i.alt = '切り抜く絵'; i.src = u; i.onerror = function () { 道具.知らせ.出す('絵が開けなかったよ'); 終(null); };
      [['左上', 'left:-22px;top:-22px'], ['右上', 'right:-22px;top:-22px'], ['左下', 'left:-22px;bottom:-22px'], ['右下', 'right:-22px;bottom:-22px']].forEach(function (x) { var k = 要('div', 'sk2-角', 枠); k.setAttribute('data-角', x[0]); k.style.cssText = x[1]; });
      function 置く() { 枠.style.left = 枠値.x * 100 + '%'; 枠.style.top = 枠値.y * 100 + '%'; 枠.style.width = 枠値.w * 100 + '%'; 枠.style.height = 枠値.h * 100 + '%'; } 置く();
      function 間(v, a, b) { return Math.max(a, Math.min(b, v)); }
      枠.addEventListener('pointerdown', function (e) { var r = 場.getBoundingClientRect(); if (!r.width) return; 引 = { id: e.pointerId, 角: e.target.getAttribute('data-角') || '', x: e.clientX, y: e.clientY, W: r.width, H: r.height, f: Object.assign({}, 枠値) }; try { 枠.setPointerCapture(e.pointerId); } catch (x) { } e.preventDefault(); });
      枠.addEventListener('pointermove', function (e) {
        if (!引 || e.pointerId !== 引.id) return; var dx = (e.clientX - 引.x) / 引.W, dy = (e.clientY - 引.y) / 引.H, o = 引.f, n = Object.assign({}, o);
        if (!引.角) { n.x = 間(o.x + dx, 0, 1 - o.w); n.y = 間(o.y + dy, 0, 1 - o.h); }
        else { if (/左/.test(引.角)) { n.x = 間(o.x + dx, 0, o.x + o.w - 小); n.w = o.x + o.w - n.x; } else n.w = 間(o.w + dx, 小, 1 - o.x); if (/上/.test(引.角)) { n.y = 間(o.y + dy, 0, o.y + o.h - 小); n.h = o.y + o.h - n.y; } else n.h = 間(o.h + dy, 小, 1 - o.y); }
        枠値 = n; 置く(); e.preventDefault();
      });
      ['pointerup', 'pointercancel'].forEach(function (t) { 枠.addEventListener(t, function (e) { if (引 && e.pointerId === 引.id) 引 = null; }); });
      var 下 = 要('div', 'sk2-下', 幕), 列 = g.ボタンの列.作る([{ 絵: '✂', 字: '切り抜く', 主: true, 押す: function () {
        try {
          var W = i.naturalWidth, H = i.naturalHeight, sx = Math.round(枠値.x * W), sy = Math.round(枠値.y * H), sw = Math.max(1, Math.min(W - sx, Math.round(枠値.w * W))), sh = Math.max(1, Math.min(H - sy, Math.round(枠値.h * H))), s = Math.min(1, 1920 / Math.max(sw, sh)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(sw * s)); c.height = Math.max(1, Math.round(sh * s));
          var q = c.getContext('2d'); q.fillStyle = '#fff'; q.fillRect(0, 0, c.width, c.height); q.drawImage(i, sx, sy, sw, sh, 0, 0, c.width, c.height); c.toBlob(function (b) { if (!b) 道具.知らせ.出す('切り抜けなかったよ'); 終(b || null); }, 'image/jpeg', 0.92);
        } catch (e) { 道具.知らせ.出す('切り抜けなかったよ'); 終(null); }
      } }, { 字: 'やめる', 押す: function () { 終(null); } }], { 名: '切り抜き' }); 下.appendChild(列.箱);
    });
  }

  // ---------- 参考を集める所
  function 欄(親, 道具, 借) {
    借 = 借 || {}; 見た目(); var 部 = 道具.部品, 箱 = 要('div', 'sn', 親), 並 = 要('div', 'sn-並', 箱), 困 = 要('div', '', 箱), 列箱 = 要('div', '', 箱), 足 = 要('div', 'sn-足し', 箱), 品々 = [], 次の番 = 1; 足.hidden = true;
    var 取り = 道具.荷物.欄(箱, function (fs) { 足す(fs); });
    var リ欄 = 部.欄(足, { 字: '絵か ページのリンク', 型: 'url', 印: 'https://…' }), リボ = 部.ボタン(足, { 字: '入れる', 形: '送る', 押す: function () { var t = リ欄.value; if (!t.trim()) return; リンク(t).then(function (済) { if (済) { リ欄.value = ''; 足.hidden = true; } }); } });
    リ欄.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); リボ.click(); } });
    function 使った() { return 品々.reduce(function (n, x) { return n + (x.子 ? 子の分 : 1); }, 0); }
    function 入るか(n) { if (使った() + n <= 上限) return true; 道具.知らせ.出す('参考の絵は ' + 上限 + '枚までだよ' + (品々.some(function (x) { return x.子; }) ? '（宿の子は 2枚分）' : '')); return false; }
    function 塗る() {
      並.textContent = ''; 困.textContent = ''; var n = 0;
      品々.forEach(function (x) {
        var 番 = x.子 ? 0 : ++n, d = 要('div', 'sn-品', 並), i = 要('img', '', d); d.setAttribute('data-状', x.状); i.src = x.見せ || ''; i.alt = x.子 || 番 + '枚目'; 要('b', 'sn-番', d, x.子 || String(番));
        var け = 要('button', 'sn-外す', d); 要('b', '', け, '✕'); け.setAttribute('aria-label', (x.子 || 番 + '枚目') + ' を外す'); け.onclick = function () { 外す(x); };
        要('div', 'sn-様', d, x.状 === '読み中' ? '読んでいるよ…' : x.状 === '見ている' ? '見ているよ…' : x.状 === 'だめ' ? '使えない' : x.状 === '不明' ? '描く時に見るよ' : x.子 ? '宿の子' : '使えるよ');
        if (x.状 === '不明') { var w2 = 要('div', 'sn-わけ', 困); 要('span', '', w2, 番 + '枚目は まだ見られていないの（' + x.わけ + '）'); 部.ボタン(w2, { 絵: '🔄', 字: 'もう一度', 形: '小', 押す: function () { 用意(x); } }); }
        if (x.状 === 'だめ') { var w = 要('div', 'sn-わけ', 困); w.setAttribute('role', 'alert'); 要('span', '', w, 番 + '枚目: ' + x.わけ); if (x.元) 部.ボタン(w, { 絵: '✂', 字: '切り取る', 形: '小', 押す: function () { 切る(道具, x.元, '使いたい所だけを枠に入れてね').then(function (b) { if (b) 替える(x, b); }); } }); }
      });
      ボ.直す('写真', { 使えない: 使った() >= 上限 }); if (借.変わった) 借.変わった();
    }
    function 外す(x) { 品々 = 品々.filter(function (y) { return y !== x; }); if (x.見せ && /^blob:/.test(x.見せ)) URL.revokeObjectURL(x.見せ); 塗る(); }
    function 替える(x, b) { 出を(b, 出は(x.元)); if (x.見せ && /^blob:/.test(x.見せ)) URL.revokeObjectURL(x.見せ); x.元 = b; x.見せ = URL.createObjectURL(b); x.送 = null; x.回 = 次の番++; 用意(x); }
    function 用意(x) { // 縮めて、使える絵かを先に見てもらう（描く時は 門が覚えた答えを使うので 待たない）
      var 回 = x.回; x.状 = '読み中'; x.わけ = ''; 塗る();
      x.約 = 軽く(道具, x.元).then(function (r) { if (x.回 !== 回) return; x.送 = r; x.状 = '見ている'; 塗る(); return 道具.口.絵を描く({ 参考を見る: r.字 }).then(function (a) { if (x.回 !== 回) return; if (a && a.済) x.状 = 'よい'; else if (a && a.だめ) { x.状 = 'だめ'; x.わけ = a.だめ; } else throw a; }); })
        .then(null, function (e) { if (x.回 !== 回) return; x.状 = x.送 ? '不明' : 'だめ'; x.わけ = x.送 ? わけ字(e) : '絵として読めなかったよ'; }).then(function () { if (品々.indexOf(x) >= 0) 塗る(); });
      return x.約;
    }
    function 入れる(b, 棚鍵) { if (!入るか(1)) return false; var x = { 棚: 棚鍵 || '', 回: 次の番++, 元: b, 見せ: URL.createObjectURL(b), 状: '読み中' }; 品々.push(x); 用意(x); return true; }
    function 足す(fs, 種) { [].slice.call(fs || []).forEach(function (f, i, 全) { if (使った() >= 上限) { if (i === 全.length - 1) 入るか(1); return; } 道具.荷物.受けとる([f])[0].then(function (b) { if (!道具.荷物.絵か(b)) throw new Error('絵ではないみたい'); 入れる(出を(b, { 種: 種 || '写真' })); }, null).then(null, function (e) { 道具.知らせ.出す('読めなかったよ（' + わけ字(e).slice(0, 50) + '）'); }); }); }
    function リンク(t) { if (!入るか(1)) return Promise.resolve(false); リボ.disabled = true; リボ.lastChild.textContent = '取りに行っているよ…'; return リンクから(道具, t).then(function (b) { return 入れる(b); }, function (e) { 道具.知らせ.出す('🔗 ' + わけ字(e)); return false; }).then(function (r) { リボ.disabled = false; リボ.lastChild.textContent = '入れる'; return r; }); }
    function 貼るボ() { コピーを読む(道具).then(function (x) { if (x.絵) 入れる(x.絵); else リンク(x.リンク); }, function (e) { 道具.知らせ.出す('📋 ' + わけ字(e)); }); }
    function 貼る(ev) { // 欄や窓への貼りつけ。絵なら受けとって true
      var fs = 貼り物(ev.clipboardData); if (fs.length) { ev.preventDefault(); 足す(fs, '貼りつけ'); return true; }
      var t = ev.clipboardData ? ev.clipboardData.getData('text') : ''; if (/^\s*https?:\/\/\S+\s*$/i.test(t)) { ev.preventDefault(); リンク(t); return true; } return false;
    }
    // 棚の絵: 押すと入り、もう一度押すと外れる（塊/棚から足す.js）
    var 棚板 = null;
    function 棚を開く() { 棚板 = 棚板 || g.棚から足す(道具, 借.棚の所); 棚板.開く({ 鍵: '参考', 題: '参考の絵', 種: ['絵', '漫画', 'チラシ'], 付いた: function (x) { return 品々.some(function (y) { return y.棚 === x.鍵; }); }, する: function (x, 読む) { var 有 = 品々.filter(function (y) { return y.棚 === x.鍵; })[0]; if (有) { 外す(有); return; } if (!入るか(1)) return; return 読む().then(function (物) { var b = (物.絵 || [])[0]; if (!b) throw { わけ: 'この物には 絵が無いよ' }; 入れる(出を(b, { 種: '棚' }), x.鍵); }); } }); }
    function 子を選ぶ(元) { 部.選ぶ札(元 || 列箱, { 題: '宿の子を手本に（2枚分）', 候補: Object.keys(子たち).map(function (n) { return { 名: n, 絵: 子たち[n] }; }), 選んだ: function (n) { 品々 = 品々.filter(function (x) { return !x.子; }); if (!入るか(子の分)) return 塗る(); 品々.unshift({ 子: n, 見せ: 子たち[n], 状: 'よい' }); 塗る(); } }); }
    var 列 = [{ id: '写真', 絵: '📷', 字: '写真', 押す: function () { if (入るか(1)) 取り.開く({ 型: 'image/*', 複数: true, 最多: Math.max(1, 上限 - 使った()) }); } }, { 絵: '📋', 字: '貼る', 押す: 貼るボ }, { 絵: '🔗', 字: 'リンク', 押す: function () { 足.hidden = !足.hidden; if (!足.hidden) リ欄.focus(); } }];
    if (借.棚の所) 列.push({ 絵: '🖼', 字: '棚', 題: '棚の絵から選ぶ（★・棚・アーカイブ）', 押す: 棚を開く }); else if (借.棚から) 列.push({ 絵: '🖼', 字: '棚', 押す: function () { if (入るか(1)) 借.棚から(); } }); 列.push({ 絵: '📸', 字: 'いま撮る', 奥: true, 押す: function () { if (入るか(1)) 取り.開く({ 型: 'image/*', 撮る: 'environment' }); } });
    if (借.書庫から) 列.push({ 絵: '📚', 字: '書庫の絵', 奥: true, 押す: function () { if (入るか(1)) 借.書庫から(); } }); 列.push({ 絵: '🧝', 字: '宿の子', 奥: true, 押す: function () { 子を選ぶ(); } });
    var ボ = g.ボタンの列.作る(列, { 名: '参考の絵を足す' }); 列箱.appendChild(ボ.箱); 塗る();
    // 並びを控える・戻す（1本の入力欄の「元に戻す」）。外した物の 見せ は消えているので 作り直す
    function 戻す(控) { var 前 = 品々; 前.forEach(function (x) { if (控.indexOf(x) < 0 && /^blob:/.test(x.見せ || '')) URL.revokeObjectURL(x.見せ); }); 控.forEach(function (x) { if (前.indexOf(x) < 0 && x.元) x.見せ = URL.createObjectURL(x.元); }); 品々 = 控.slice(); 塗る(); }
    return { 控える: function () { return 品々.slice(); }, 戻す: 戻す, 箱: 箱, 足す: 足す, 入れる: 入れる, リンク: リンク, 貼る: 貼る, 空に: function () { 品々.slice().forEach(外す); }, 数: function () { return 品々.length; }, 空き: function () { return 上限 - 使った(); }, だめがある: function () { return 品々.some(function (x) { return x.状 === 'だめ'; }); },
      渡す: function () { return Promise.all(品々.map(function (x) { return x.送 || x.子 ? null : x.約; })).then(function () { return { 参考: 品々.filter(function (x) { return x.送; }).map(function (x) { return x.送; }), 手本: (品々.filter(function (x) { return x.子; })[0] || {}).子 || '' }; }); },
      だめな番: function (i, わけ) { var x = 品々.filter(function (y) { return y.送; })[i]; if (x) { x.状 = 'だめ'; x.わけ = わけ; 塗る(); } } };
  }
  g.参考の絵 = { 出を: 出を, 出は: 出は, 上限: 上限, 画風々: 画風々, 描く: 描く, 画風を替える: 画風を替える, 欄: 欄, 切る: 切る, リンクから: リンクから, 住所か: 住所か, 貼り物: 貼り物, コピーを読む: コピーを読む, わけ字: わけ字 };
})(window);
