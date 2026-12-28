// デザイン帳 版16（12-28）: 描いた絵は 1辺1920まで そのまま置く（売り物の大きさ）
// デザイン帳 版15（12-28 頼まれた事: お絵かきと1つにする）: 画面は「絵」（塊/お絵かき）の 🖼 棚 へ移った。ここに残るのは2つだけ:
//   ①メニューの入口（押すと「絵」の棚が開く。前からの場所・木札・ノーツの「開く」も そのまま効く）
//   ②しまってある絵の口（window.絵の棚の口）: 目録・小さい絵・大きい絵・足す・直す・組・切り抜き・還す。置き場は前と同じ 宿の道＋ドライブ（中身は1つも動かしていない）
//   ・読む道は 1.5秒・4秒 おいて読み直す。だめなら わけ を投げる（「空」と見せない）　・足す は、電波や宿の不調で落ちたら 送り箱が預かって送り直す（届いているかを毎回 先に聞くので 二重にならない。前の版で預かった分も同じ手で届く）
//   ・目録・小さい絵・見た大きい絵は 端末にも控える（次からすぐ出る。60枚まで）
土台.塊を登録({ 名前: 'デザイン帳', 版: 'v16', 道具: ['席', '画面', '口', '荷物', '知らせ', '掲示板', 'しまう'], 席: 'メニュー', 聞く: [], 出す: ['絵を開く', '絵の棚が変わった'] }, function (道具) {
  道具.席.メニュー({ 名前: 'デザイン帳', 絵: '🖼', 押す: function () { 道具.掲示板.出す(道具.合図.絵を開く, { 所: '棚' }); } });
  var 道 = 道具.道, 荷 = 道具.荷物, 読み直す間 = [1500, 4000];
  function 投げる(わけ, 種) { var e = new Error(わけ || '返事が空'); if (種) e.種 = 種; throw e; }
  function 確かめる(r) { if (!r || typeof r !== 'object') 投げる('返事が空'); if (r.無 || (r.わけ && Object.keys(r).every(function (k) { return k === 'わけ' || k === '混雑'; }))) 投げる(r.わけ); return r; }
  function 読む(札, d, 鍵, ms) {
    var n = 0;
    return (function 一度() {
      return 道具.口.呼ぶ(札, d, ms ? { ms: ms } : undefined).then(function (r) { if (r && !r.無 && Object.prototype.hasOwnProperty.call(r, 鍵) && r[鍵]) return r; 投げる(r && r.わけ); })
        .catch(function (e) { if (n >= 読み直す間.length || /本人確認|鍵がまだない/.test(String(e && e.message))) throw e; var 待 = 読み直す間[n++]; return new Promise(function (ok) { setTimeout(ok, 待); }).then(一度); });
    })();
  }
  // ---- 端末の控え（字は しまう・絵は Cache Storage。使えない端末では その回だけ）
  var 蔵名 = '宿の蔵/絵の棚', 頭 = 'https://e-no-tana.invalid/', 手元 = {};
  function 蔵() { try { return window.caches ? caches.open(蔵名).catch(function () { return null; }) : Promise.resolve(null); } catch (e) { return Promise.resolve(null); } }
  function 蔵から(k) { return 蔵().then(function (c) { return c ? c.match(頭 + encodeURIComponent(k)).then(function (r) { return r ? r.blob() : null; }) : null; }).catch(function () { return null; }); }
  function 蔵へ(k, b) { return 蔵().then(function (c) { return c ? c.put(頭 + encodeURIComponent(k), new Response(b, { headers: { 'content-type': b.type || 'image/jpeg' } })) : null; }).catch(function () { }); }
  function 蔵を片づける(ある) { // 棚に無い絵の控えと、大きい絵の60枚より古い分を消す
    return 蔵().then(function (c) { return c ? c.keys().then(function (列) {
      var 大 = []; 列.forEach(function (q) { var k = decodeURIComponent(q.url.slice(頭.length)); if (!ある[k.slice(2)]) c.delete(q); else if (k[0] === '大') 大.push(q); });
      大.slice(0, Math.max(0, 大.length - 60)).forEach(function (q) { c.delete(q); });
    }) : null; }).catch(function () { });
  }
  function 住所(b) { return URL.createObjectURL(b); }
  function 目録() { return 読む(道.デザイン帳の目録, {}, '品').then(function (r) { if (!Array.isArray(r.品)) 投げる('返事の形がちがう'); if (r.品.length) { 道具.しまう.書く('目録', r.品.slice(0, 400)); var あ = {}; r.品.forEach(function (p) { あ[p.id] = 1; }); 蔵を片づける(あ); } return r.品; }); }
  function 前の目録() { var a = 道具.しまう.読む('目録', []); return Array.isArray(a) ? a : []; }
  function 覚える(p) { var a = 前の目録().filter(function (x) { return x.id !== p.id; }); a.unshift(p); 道具.しまう.書く('目録', a.slice(0, 400)); }
  // 小さい絵(ids) → { id: 住所 か '無' }。端末にある分は すぐ・無い分は まとめて1回で
  function 小さい絵(ids) {
    var 出 = {}; return Promise.all(ids.map(function (id) { if (手元['小/' + id]) { 出[id] = 手元['小/' + id]; return null; } return 蔵から('小/' + id).then(function (b) { if (b) 出[id] = 手元['小/' + id] = 住所(b); }); })).then(function () {
      var 要 = ids.filter(function (id) { return !出[id]; }); if (!要.length) return 出;
      return 読む(道.デザイン帳の小さい絵, { ids: 要 }, '絵').then(function (r) {
        要.forEach(function (id) { var x = r.絵[id], b64 = x && (x.b64 || (typeof x === 'string' ? x : '')); if (!b64) { 出[id] = '無'; return; } try { var b = 荷.b64から(b64, x.mime || 'image/jpeg'); 出[id] = 手元['小/' + id] = 住所(b); 蔵へ('小/' + id, b); } catch (e) { 出[id] = '無'; } }); return 出;
      });
    });
  }
  function 大きい絵(id) { // → Blob
    return 蔵から('大/' + id).then(function (b) { return b || 読む(道.デザイン帳の絵, { id: id }, 'b64', 120e3).then(function (r) { var b = 荷.b64から(r.b64, r.mime || 'image/jpeg'); 蔵へ('大/' + id, b); return b; }); });
  }
  // ---- しまう
  function 軽く(blob, 質, 大) { return 荷.縮める(blob, { 型: 'image/jpeg', 段: 大 ? [[1920, 0.93], [1920, 0.85], [1600, 0.85]] : [[1600, 質 || 0.85], [1600, 0.6]], /* 大 = 描いた絵（1辺1920まで描ける。売り物にもできるように 大きいまま置く） */ 重さ: 39e5, 下地: true, 小: [320, 0.7] }).then(function (r) { return 荷.b64にする(r.blob).then(function (b) { return { b64: b, 小b64: r.小 }; }); }); }
  var 手 = '送り直す', 待ち = 6.5 * 60e3, 間 = [60, 120, 300, 300, 600, 1800], 預かる種 = { 圏外: 1, 時間切れ: 1, 不調: 1, 混雑: 1, 枠: 1, 本人確認: 1 };
  function まだ動いているかも(e, 始) { return !!e && (e.種 === '時間切れ' || Date.now() - 始 > 20e3); }
  function 着いたか(d) { // 新しい方の6枚に、送る物と同じ小さい絵があるか
    var 小 = String(d.小b64 || ''), 聞く = function (札, x, 鍵) { return 道具.口.呼ぶ(札, x, { 新しく: true }).then(function (r) { if (!r || r.無 || !r[鍵]) 投げる('届いたかを宿に聞けなかった'); return r[鍵]; }); }; if (!小) return Promise.reject(new Error('小さい絵が無いので 届いたかを見分けられない'));
    return 聞く(道.デザイン帳の目録, {}, '品').then(function (列) { var 新 = 列.slice(0, 6); if (!新.length) return null; return 聞く(道.デザイン帳の小さい絵, { ids: 新.map(function (x) { return x.id; }) }, '絵').then(function (g) { return 新.filter(function (x) { var e = g[x.id]; return String(e && e.b64 || e || '') === 小; }).map(function (x) { return { 品: x }; })[0] || null; }); });
  }
  道具.口.送り箱に手を置く(手, {
    する: function (q) {
      if (Date.now() < (+q.待つまで || 0)) throw new Error('前の送りが終わるのを待っている');
      return 着いたか(q.中).then(function (着) { var 今 = Date.now(); return 着 || 道具.口.呼ぶ(道.デザイン帳に足す, q.中, { ms: 180e3, 一度だけ: true }).then(function (r) { try { return 確かめる(r); } catch (e) { e.送り直さない = true; throw e; } }, function (e) { if (まだ動いているかも(e, 今)) q.待つまで = Date.now() + 待ち; throw e; }); });
    },
    届いた: function (q, r) { 道具.知らせ.出す('🖼 預かっていた「' + q.見せる名 + '」が 棚に届いたよ'); if (r && r.品) 覚える(r.品); 道具.掲示板.出す(道具.合図.絵の棚が変わった, {}); },
    だめ: function (q, わけ, 最後) { if (最後) 道具.知らせ.出す('🖼 「' + q.見せる名 + '」は送れなかったよ（' + わけ + '）。もう一度入れてね'); }
  });
  // 足す(blob, { 題, メモ, 組, 質, 印, 大 }) → { 品 } か { 預かった: true }。宿が断った物は わけ を投げる
  // 描いた時の覚え（門の倉）との つなぎ: 印だけを メモの終わりに置く（宿の道は 決まった欄しか持たないので）。画面には見せず、メモを直しても残す
  var 印の形 = /\n?〔描いた印 ([0-9a-z]{8,24})〕\s*$/; function 覚えの印(メモ) { return (印の形.exec(String(メモ || '')) || [])[1] || ''; } function 印なし(メモ) { return String(メモ || '').replace(印の形, ''); } function 印つき(メモ, 印) { 印 = 印 || 覚えの印(メモ); メモ = 印なし(メモ); return 印 ? メモ.slice(0, 360) + '\n〔描いた印 ' + 印 + '〕' : メモ.slice(0, 400); }
  function 足す(blob, o) {
    o = o || {}; return 軽く(blob, o.質, o.大).then(function (x) {
      var d = { b64: x.b64, 小b64: x.小b64, mime: 'image/jpeg', 題: String(o.題 || '').slice(0, 40), メモ: 印つき(o.メモ, o.印), 組: String(o.組 || '').slice(0, 20) }, 始 = Date.now();
      return 道具.口.呼ぶ(道.デザイン帳に足す, d, { ms: 180e3, 一度だけ: true }).then(function (r) { 確かめる(r); if (r.品 && r.品.id) { 手元['小/' + r.品.id] = 'data:image/jpeg;base64,' + x.小b64; 覚える(r.品); } return r; }, function (e) {
        if (!e || !預かる種[e.種]) throw e; var 名 = d.題 || '写真';
        return 道具.口.順に送る(道.デザイン帳に足す, [{ 手: 手, データ: { する: '足す', 中: d, 始: 始, 待つまで: まだ動いているかも(e, 始) ? Date.now() + 待ち : 0, 見せる名: 名 }, 名: 名, 間: 間, 期限: 3 * 24 * 3600e3, 次: Date.now() + 20e3 }], { 題: '🖼 棚' }).then(function () { return { 預かった: true, わけ: e.message }; }, function () { throw e; });
      });
    });
  }
  window.絵の棚の口 = Object.freeze({
    目録: 目録, 前の目録: 前の目録, 小さい絵: 小さい絵, 大きい絵: 大きい絵, 足す: 足す, 覚えの印: 覚えの印, 印なし: 印なし, 印つき: 印つき,
    直す: function (id, x) { return 道具.口.呼ぶ(道.デザイン帳を直す, { id: id, 題: String(x.題 || '').slice(0, 40), メモ: 印つき(x.メモ), 組: String(x.組 || '').replace(/\s+/g, ' ').trim().slice(0, 20) }).then(確かめる); },
    組にする: function (ids, 組) { return 道具.口.呼ぶ(道.デザイン帳の組, { ids: ids, 組: String(組 || '').replace(/\s+/g, ' ').trim().slice(0, 20) }).then(確かめる); },
    還す: function (id) { return 道具.口.呼ぶ(道.デザイン帳を還す, { id: id }).then(確かめる); },
    切り抜く: function (id, blob, 元を還す, 大) { return 軽く(blob, 0, 大).then(function (x) { return 道具.口.呼ぶ(道.デザイン帳の切り抜き, { id: id, b64: x.b64, 小b64: x.小b64, 元を還す: !!元を還す }, { ms: 180e3 }).then(確かめる).then(function (r) { if (r.品 && r.品.id) 手元['小/' + r.品.id] = 'data:image/jpeg;base64,' + x.小b64; return r; }); }); }
  });
});
