// ⚠ 機械が写した物。ここを直さない。本物は骨組みの棚の部品「作業場の絵」（版 e978448dc5）。直すのも新しくするのも骨組みで: node dasu.js 取りこむ
(function (世) {
var 土台 = { 部品を置く: function (札, 作り) {
  var 借り = {}; (札.借りる || []).forEach(function (n) { Object.defineProperty(借り, n, { get: function () { return typeof module === 'object' && module.exports ? require('./' + n + '.js') : 世[n]; } }); });
  var 道具 = { 借り: 借り }, 物 = 作り(道具);
  if (typeof module === 'object' && module.exports) module.exports = 物; else 世[札.名前] = 物;
} };
// ==== ここから 部品の中身（そのまま） ====
// 作業場の絵（棚）: 頁に絵を置く
//  ＋ で選んだ画像を、この端末で縮めて（撮った場所などの覚えも、描き直すので消える）、その場でページに置く。裏で 保管庫の計画の棚に 字の紙としてしまう
//  ・新しい口は作らない: 絵の中身を 紙 `絵_oki-<印>-<枚数>_<何枚目>.md`（1枚 9万6千字まで）に分けて 文書を作る でしまい、書庫の本 で読む。ページの中の住所は img/oki-<印>-<枚数>.webp
//  ・しまい終わるまでは 端末の奥に控えがあり、次に開いた時に続きをしまう。同じ計画の品なら、どのページからでも同じ住所で出る
//  借 = { 蔵, 呼ぶ, 根, 棚の道(段), 計画(), 絵, 知 }
// 売り物に: 使ってよい（素材なし・うちで書いた物）
土台.部品を置く({ 名前: '作業場の絵', 役: '頁に絵を置く', 道具: [] }, function () {
  var 型の名 = { 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/png': 'png', 'image/gif': 'gif' }, 名の型 = { webp: 'image/webp', jpg: 'image/jpeg', png: 'image/png', gif: 'image/gif' };
  var 一枚 = 96000, 上限 = 3 * 一枚 * 3 / 4, 置き名 = /^img\/(oki-[a-z0-9]+-(\d))\.(webp|jpg|png|gif)$/;
  function 字に(b) { return new Promise(function (ok, ng) { var f = new FileReader(); f.onload = function () { ok(String(f.result).split(',')[1] || ''); }; f.onerror = ng; f.readAsDataURL(b); }); }
  function 物に(字, 型) { var s = atob(字), u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return new Blob([u], { type: 型 }); }
  function 分ける(字) { var a = []; for (var i = 0; i < 字.length; i += 一枚) a.push(字.slice(i, i + 一枚)); return a; }
  function 紙に(字, 名, i, n) { return '# ページに置いた絵（' + 名 + ' ' + i + '/' + n + '）\n\n作業場が読む字です。消すと、この絵がページから消えます。\n\n```\n' + 字 + '\n```\n'; }
  function 紙から(文) { var m = /```\n([A-Za-z0-9+\/=\s]+?)\n```/.exec(String(文 || '')); return m ? m[1].replace(/\s+/g, '') : ''; }
  function 開く(f) { // 小窓から来た物は 型が付いていないことがあるので、開けるかどうかだけで見る。向きは写真の覚えに合わせる
    function 札で() { return new Promise(function (ok, ng) { var u = URL.createObjectURL(f), im = new Image(); im.onload = function () { ok({ 絵: im, w: im.naturalWidth, h: im.naturalHeight, 済: function () { URL.revokeObjectURL(u); } }); }; im.onerror = function () { URL.revokeObjectURL(u); ng({ わけ: 'この形の画像は開けなかったよ。写真か、PNG・JPEG・WebP で試してね' }); }; im.src = u; }); }
    return 札で();
  }
  // 大きさと質を少しずつ下げて、3枚の紙に収まるいちばんきれいな形に
  // X の投稿に付ける画像: 長い辺 2048 までの JPEG に描き直す（撮った場所などの覚えは消える）。門が受けとるのは 1枚80万字まで
  var 写の上限 = 8e5; function 写に(f) {
    return 開く(f).then(function (o) {
      if (!o.w || !o.h) { o.済(); throw { わけ: '大きさの分からない画像だったよ' }; } var c = document.createElement('canvas'), 段 = [[2048, .88], [2048, .8], [1800, .8], [1600, .78], [1400, .76], [1200, .72], [1000, .7]], 長 = Math.max(o.w, o.h);
      return (function 次(i) {
        var s = Math.min(1, 段[i][0] / 長), g = c.getContext('2d'); c.width = Math.max(1, Math.round(o.w * s)); c.height = Math.max(1, Math.round(o.h * s)); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(o.絵, 0, 0, c.width, c.height); var e = c.toDataURL('image/jpeg', 段[i][1]);
        if (e.length <= 写の上限) { o.済(); return crypto.subtle.digest('SHA-256', new TextEncoder().encode(e)).then(function (h) { return { e: e, w: c.width, h: c.height, 印: Array.from(new Uint8Array(h).slice(0, 16), function (b) { return ('0' + b.toString(16)).slice(-2); }).join('') }; }); } if (i + 1 < 段.length) return 次(i + 1); o.済(); throw { わけ: '画像が大きすぎて、小さくしきれなかったよ' };
      })(0);
    });
  }
  function 縮める(f, 枚) { var 上限 = (枚 || 3) * 一枚 * 3 / 4; // 枚 = 分けてよい紙の数（ふつう3。頁まるごとの下じきなどは 9まで増やせる）
    return 開く(f).then(function (o) {
      if (!o.w || !o.h) { o.済(); throw { わけ: '大きさの分からない画像だったよ' }; } var c = document.createElement('canvas'), 段 = [[1600, .86], [1600, .78], [1400, .76], [1200, .74], [1000, .72], [900, .62], [700, .6], [500, .55]], 長 = Math.max(o.w, o.h);
      if (/gif$/.test(f.type || '') && f.size <= 上限) { o.済(); return { 物: f, w: o.w, h: o.h, 型: 'image/gif' }; }
      return (function 次(i) {
        var s = Math.min(1, 段[i][0] / 長); c.width = Math.max(1, Math.round(o.w * s)); c.height = Math.max(1, Math.round(o.h * s)); c.getContext('2d').drawImage(o.絵, 0, 0, c.width, c.height);
        return new Promise(function (ok) { c.toBlob(ok, 'image/webp', 段[i][1]); }).then(function (b) { if (b && b.type !== 'image/webp') return new Promise(function (ok) { c.toBlob(ok, 'image/jpeg', 段[i][1]); }); return b; }).then(function (b) {
          if (b && b.size <= 上限) { o.済(); return { 物: b, w: c.width, h: c.height, 型: b.type }; } if (i + 1 < 段.length) return 次(i + 1); o.済(); throw { わけ: '画像が大きすぎて、小さくしきれなかったよ' };
        });
      })(0);
    });
  }
  // ---- ページのどこに置くか。文やボタンの中には入れず、いちばん近い かたまり のすぐ下へ
  function 置く所(R, 番) { var 中 = /^(a|b|i|em|strong|small|span|mark|u|s|sub|sup|button|label|summary|code|time|svg|use|path)$/, 親 = /^(p|h[1-6]|a|button|label|summary|li|dt|dd|figure|picture|tr|td|th|tbody|thead|table|ul|ol|dl|select)$/; while (R.要[番].親 >= 0 && (中.test(R.要[番].名) || 親.test(R.要[R.要[番].親].名))) 番 = R.要[番].親; return 番; }
  function 字の絵(名, w, h) { return '<img src="' + 名 + '" alt="" width="' + w + '" height="' + h + '" style="display:block;width:' + (w < 600 ? 'auto' : '100%') + ';max-width:100%;height:auto;margin:16px auto 0">'; }
  function 入れる(h, R, 番, 中か, 名, w, 高) { var x = R.要[番], i = 中か ? x.内終 : x.終; return h.slice(0, i) + '\n' + 字の絵(名, w, 高) + h.slice(i); }
  function 替える(h, R, 番, 名, w, 高) { // 今ある絵の住所だけを入れかえる。形（幅・丸み）は そのまま
    var x = R.要[番], 出 = h.slice(x.始, x.開終), 有 = false; x.属.slice().sort(function (a, b) { return b.始 - a.始; }).forEach(function (a) { var s = a.始 - x.始, e = a.終 - x.始, 新 = a.名 === 'src' ? 'src="' + 名 + '"' : a.名 === 'width' ? 'width="' + w + '"' : a.名 === 'height' ? 'height="' + 高 + '"' : a.名 === 'srcset' || a.名 === 'sizes' ? '' : null; if (a.名 === 'src') 有 = true; if (新 != null) 出 = 出.slice(0, s) + 新 + 出.slice(e); });
    if (!有) 出 = 出.replace(/^<img/i, '<img src="' + 名 + '"'); return h.slice(0, x.始) + 出 + h.slice(x.開終);
  }
  // ページに書いた絵の道 → 棚の道。1つ下の棚に出るページ（品の札の 公開.道 が nakama/index.html など）は、そこから数える（../img/a.webp → img/a.webp）。自分で置いた絵の名は そのまま。棚の外へ出る道は 空
  function 正す(品, 名) { if (置き名.test(名)) return 名; var 道 = 品 && 品.公開 && 品.公開.道 || '', 段 = 道.split('/').slice(0, -1); return 名.split('/').every(function (s) { if (s === '..') return !!段.length && (段.pop(), true); if (s && s !== '.') 段.push(s); return true; }) ? 段.join('/') : ''; }
  function 作る(借) {
    var 蔵 = 借.蔵, 手元 = {}, 中 = false, 選口 = null;
    function 待ち() { var a = 蔵.読む('絵の待ち', []); return Array.isArray(a) ? a : []; }
    function 本(名, i) { var m = 置き名.exec(名); return '絵_' + m[1] + '_' + i + '.md'; }
    function 覚え(計, 名) { return '置いた絵/' + 計 + '/' + 名; }
    // 中身を読む: 置いた絵 → 端末の控えか 保管庫の紙。もとからある絵 → 書庫の絵。無ければ null
    function 読む(品, 名) {
      var m = 置き名.exec(名), 計 = 借.計画(); if (!m) return 借.呼ぶ('書庫の絵', { 根: 借.根, 道: 借.棚の道((品.絵棚 || []).concat(正す(品, 名).split('/').filter(Boolean))) }, { ms: 90000 }).then(function (r) { return typeof r.b64 === 'string' ? 物に(r.b64, r.型 || r.mime || 'image/webp') : null; });
      if (手元[計 + '/' + 名]) return Promise.resolve(手元[計 + '/' + 名]); return Promise.resolve(蔵.奥を読む(覚え(計, 名))).catch(function () { return null; }).then(function (字) {
        if (typeof 字 === 'string' && 字) return 字; var 列 = []; for (var i = 1; i <= +m[2]; i++) 列.push(借.呼ぶ('書庫の本', { 根: 借.根, 道: 借.棚の道([本(名, i)]) }, { ms: 60000 }).then(function (r) { var t = 紙から(r.文); if (!t || r.途中) throw { わけ: '絵の紙が読めない' }; return t; })); return Promise.all(列).then(function (a) { return a.join(''); });
      }).then(function (字) { return 物に(字, 名の型[m[3]]); });
    }
    // 裏でしまう。1枚の絵の紙を順に（途中で切れたら、次に開いた時に続きから）
    function 片づける() {
      if (中) return; var x = 待ち()[0]; if (!x) return; 中 = true; Promise.resolve(蔵.奥を読む(覚え(x.計, x.名))).then(function (字) {
        if (!字) return true; var a = 分ける(字), 段 = 借.棚の道(); if (段[段.length - 1] !== x.計) 段[段.length - 1] = x.計;
        return (function 次(i) { if (i >= a.length) return true; return 借.呼ぶ('文書を作る', { 題: 本(x.名, i + 1).replace(/\.md$/, ''), 文: 紙に(a[i], x.名, i + 1, a.length), 印: x.名.replace(/\W/g, '') + 'n' + (i + 1), 根: 借.根, 段: 段 }, { 一度だけ: true }).then(function () { x.済 = i + 1; /* 前の回が届いていて（2）が付いても、読むのは番号なしの方 */ 蔵.書く('絵の待ち', 待ち().map(function (y) { return y.名 === x.名 ? x : y; })); return 次(i + 1); }); })(x.済 || 0);
      }).then(function () { 蔵.書く('絵の待ち', 待ち().filter(function (y) { return y.名 !== x.名; })); 中 = false; if (借.しまった) 借.しまった(); 片づける(); }, function () { 中 = false; setTimeout(片づける, 60e3); });
    }
    // 絵の中身（端末から選んだ物・描いた絵・ファイルから抜いた絵）→ 縮めて手元に置き、裏でしまう → { 名, w, h, 重 }
    function 物を置く(f, 枚) {
      return 縮める(f, Math.min(9, 枚 || 3)).then(function (o) { return 字に(o.物).then(function (字) {
        var 名 = 'img/oki-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5) + '-' + 分ける(字).length + '.' + (型の名[o.型] || 'webp'), 計 = 借.計画(); 手元[計 + '/' + 名] = o.物;
        return Promise.resolve(蔵.奥へ(覚え(計, 名), 字)).then(function () { 蔵.書く('絵の待ち', 待ち().concat([{ 名: 名, 計: 計, 済: 0 }])); 片づける(); return { 名: 名, w: o.w, h: o.h, 重: o.物.size }; });
      }); });
    }
    return {
      物を置く: 物を置く, 読む: 読む, 片づける: 片づける, 待つ数: function () { return 待ち().length; }, 置いた名か: function (名) { return 置き名.test(名); },
      // 端末から選ぶ → できた({名, w, h})。中身は先に手元へ置くので、その場で見える
      選ぶ: function (できた, はじめ, 写か) { // 写か = X の投稿に付ける（{印, e, w, h}。棚にはしまわない）
        if (選口) 選口.remove(); 選口 = document.createElement('input'); 選口.type = 'file'; 選口.accept = 'image/*'; 選口.style.display = 'none'; 選口.className = 'sg-絵口'; document.body.appendChild(選口);
        選口.onchange = function () {
          var f = 選口.files && 選口.files[0], 口 = 選口; if (!f) return; if (/^video\//.test(f.type || '')) { 借.知('動画は、まだ置けないよ。画像を選んでね'); return; } if (はじめ) はじめ();
          if (写か) { if (/gif$/.test(f.type || '')) 借.知('動く画像は、止まった絵になるよ'); 写に(f).then(できた).catch(function (e) { できた(null); 借.知(String(e && (e.わけ || e.message) || 'この画像は付けられなかったよ').slice(0, 90)); }).then(function () { 口.remove(); }); return; }
          物を置く(f).then(できた).catch(function (e) { できた(null); 借.知(String(e && (e.わけ || e.message) || 'この画像は置けなかったよ').slice(0, 90)); }).then(function () { 口.remove(); });
        };
        選口.click();
      }
    };
  }
  var 口 = { 作る: 作る, 写に: 写に, 置く所: 置く所, 入れる: 入れる, 替える: 替える, 字の絵: 字の絵, 分ける: 分ける, 紙に: 紙に, 紙から: 紙から, 置き名: 置き名, 名の型: 名の型, 正す: 正す };
  return 口;
});
// ==== ここまで ====
})(typeof window === 'object' ? window : this);
