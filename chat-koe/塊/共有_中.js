// 共有の中身（塊/共有.js が 初めて押した時に読む）。板 = 部品 共有の板。ここは 何を渡すか・どこへ送るか だけを決める
//  ・発信（X・インスタ・note）は 門の その場のためる（yado-kaku.js）へ。下書きと「ためた物」に入るだけで、外へは出ない
//  ・すぐ使う: 端末の共有（navigator.share）は押した同じ時に呼ぶ。小窓アプリには まだ橋が無いので出さない（要る口は honegumi の 部屋/宿/塊/共有.md に書いてある）
window.共有の中 = function (道具) {
  var 絵の上 = 10, 名字 = { X: 'X', IG: 'インスタ', note: 'note' }, 切り = { アイコン: [400, 400, 'image/png'], バナー: [1500, 500, 'image/png'], ココナラ用: [1220, 1016, 'image/png'] }, 用意中 = 0;
  function 絵たち(物) { return 物 && 物.絵 || []; }
  function 残り(上) { return function (文, 物) { return { 残り: 上 - Array.from(文).length, わけ: Array.from(文).length > 上 ? '長すぎるよ。短くしてね' : 空か(文, 物) || (絵たち(物).length > 絵の上 ? '絵は' + 絵の上 + '枚までだよ' : '') }; }; }
  function 空か(文, 物) { return !文.trim() && !絵たち(物).length ? '文か絵を入れてね' : ''; }
  function Xを見る(文, 物) { var 残 = Math.floor((280 - window.Xの重さ(文.trim())) / 2); return { 残り: 残, わけ: 残 < 0 ? 'X には長すぎるよ。短くしてね' : 空か(文, 物) || (絵たち(物).length > 4 ? 'X は絵が4枚までだよ' : '') }; }
  // 住所の字（data: も）→ Blob
  function 塊に(x) {
    if (typeof x !== 'string') return Promise.resolve(x); var 物 = window.字の絵を物に(x); if (物) return Promise.resolve(物);
    return fetch(x).then(function (r) { if (!r.ok) throw { わけ: '絵が読めなかったよ' }; return r.blob(); });
  }
  function 名は(物, 足, 型) { return (String(物.題 || '宿の絵').replace(/[\\/:*?"<>|`\s]+/g, ' ').trim().slice(0, 40) || '宿の絵') + 足 + ({ 'image/jpeg': '.jpg', 'image/webp': '.webp', 'image/gif': '.gif' }[型] || '.png'); }
  function 紙たち(物) { return 絵たち(物).map(function (b, i) { return new File([b], 名は(物, 物.絵.length > 1 ? '_' + (i + 1) : '', b.type), { type: b.type || 'image/png' }); }); }
  function 渡せる(物) { var f = 紙たち(物); return !!navigator.share && !道具.小窓.ある() && (!f.length || !!(navigator.canShare && navigator.canShare({ files: f }))); }
  function 端末へ(物, 文) { var o = {}, f = 紙たち(物); if (文.trim()) o.text = 文; if (f.length) o.files = f; return navigator.share(o).then(function () { return { 字: '' }; }, function (e) { if (e && e.name === 'AbortError') return { 字: '' }; throw { わけ: '端末の共有が開けなかったよ' }; }); }
  function 順に(列, f) { return 列.reduce(function (q, x) { return q.then(function () { return f(x); }); }, Promise.resolve()); }
  function 保存(列) { var 終 = null; return 順に(列, function (f) { return 道具.小窓.端末に保存({ 名: f.name, 中: f }).then(function (r) { 終 = r; }); }).then(function () { return { 字: 列.length > 1 ? 列.length + '枚 保存したよ' : 終 && 終.字 || '保存したよ' }; }); }
  // 真ん中を切って、決まった大きさに（伸ばして ゆがめない）
  function 切る(b, w, h, 型) {
    return createImageBitmap(b).then(function (g) {
      var c = document.createElement('canvas'), k = Math.max(w / g.width, h / g.height), x = c.getContext('2d'); c.width = w; c.height = h; x.imageSmoothingQuality = 'high'; x.drawImage(g, (w - g.width * k) / 2, (h - g.height * k) / 2, g.width * k, g.height * k); if (g.close) g.close();
      return new Promise(function (ok, ng) { c.toBlob(function (o) { if (o) ok(o); else ng({ わけ: '絵にできなかったよ' }); }, 型); });
    });
  }
  function 切って(名) { var s = 切り[名]; return { id: 名, 絵: { アイコン: '🙂', バナー: '🏞', ココナラ用: '🥥' }[名], 字: 名, 奥: true, 使える: function (物) { return !!絵たち(物).length; }, 押す: function (物) { return 順に2(物, function (b, i) { return 切る(b, s[0], s[1], s[2]).then(function (o) { return new File([o], 名は(物, '_' + 名 + (物.絵.length > 1 ? i + 1 : ''), s[2]), { type: s[2] }); }); }).then(保存).then(function (r) { return { 字: s[0] + '×' + s[1] + ' に、真ん中を切って保存したよ' }; }); } }; }
  function 順に2(物, f) { var a = []; return 順に(絵たち(物).map(function (b, i) { return [b, i]; }), function (x) { return f(x[0], x[1]).then(function (o) { a.push(o); }); }).then(function () { return a; }); }
  function 絵あり(物) { return !!絵たち(物).length; }
  var 板 = window.共有の板.作る({
    発信: [{ id: 'X', 字: 'X', 見る: Xを見る }, { id: 'IG', 字: 'インスタ', 見る: 残り(2200) }, { id: 'note', 字: 'note', 見る: 残り(20000) }],
    ためる: function (d) {
      var 写 = []; return 順に(絵たち(d.物), function (b) { return window.作業場の絵.写に(b).then(function (o) { 写.push({ e: o.e }); }); }).then(function () { return 道具.口.発信({ その場: { する: 'ためる', 鍵: d.鍵, 先: d.先, 題: d.物.題 || '', 文: d.文, 写: 写 } }); }).then(function (r) {
        if (!r || r.わけ && !r.済) throw r || {}; return { 字: d.先.map(function (x) { return 名字[x]; }).join('・') + ' の下書きにためたよ。📣 発信 の「今週の分」で見られるよ', 気: r.気 || [] };
      }).catch(function (e) { var m = String(e && (e.わけ || e.message) || ''); throw { わけ: /門がない/.test(m) ? 'ためるのは、いつもの宿（本人確認のある住所）だけで動くよ' : /Failed to fetch|Load failed|NetworkError/i.test(m) ? '電波が届かないみたい。もう一度押しても、2つにはならないよ' : m || 'ためられなかったよ' }; });
    },
    すぐ: [
      { id: 'LINE', 絵: '💬', 字: 'LINE', 押す: function (物, 文) {
        if (!絵あり(物)) { if (!文.trim()) throw { わけ: '文がまだ空だよ' }; 道具.小窓.アプリで開く('https://line.me/R/share?text=' + encodeURIComponent(文)); return { 字: 'LINE を開いたよ。送る相手を選んでね' }; }
        if (渡せる(物)) return 端末へ(物, 文); return 保存(紙たち(物)).then(function () { return { 字: '絵を保存したよ。LINE を開いて、写真から付けてね' }; });
      } },
      { id: 'アプリ', 絵: '📤', 字: 'アプリ', 使える: 渡せる, 押す: 端末へ },
      { id: '保存', 絵: '💾', 字: '保存', 使える: 絵あり, 押す: function (物) { return 保存(紙たち(物)); } },
      { id: 'サイト', 絵: '🌐', 字: 'サイトに置く', 使える: 絵あり, 押す: function (物) { 道具.掲示板.出す(道具.合図.作業場を開く, { 貼: 紙たち(物) }); 板.閉じる(); return { 字: '' }; } },
      { id: '写す', 絵: '📋', 字: '文を写す', 奥: true, 押す: function (物, 文) { if (!文.trim()) throw { わけ: '文がまだ空だよ' }; return 道具.小窓.写す(文).then(function (b) { if (!b) throw { わけ: '写せなかったよ' }; return { 字: '文を写したよ' }; }); } },
      切って('アイコン'), 切って('バナー'), 切って('ココナラ用')
    ]
  });
  document.body.appendChild(板.箱);
  return {
    塊に: 塊に, 紙たち: 紙たち, // 塊/出し入れ.js が使う
    開く: function (d) {
      var q = d.物 ? null : 道具.画面.今の渡す物(), 番 = ++用意中, 無い = q && q.口.無い || 'まだ渡す物が無いよ';
      if (!d.物 && !q) return 道具.知らせ.出す('この画面には、渡す物がまだ無いよ');
      Promise.resolve().then(function () { return d.物 || q.口.今(); }).then(function (m) {
        if (!m || !(String(m.文 || '').trim() || (m.絵 || []).length)) throw { わけ: 無い };
        return Promise.all((m.絵 || []).map(塊に)).then(function (絵) { if (番 === 用意中) 板.開く({ 題: m.題 || '', 文: m.文 || '', 絵: 絵, 印: m.印 }, { 先: d.先 || [], 文: d.文 || '' }); });
      }).catch(function (e) { 道具.知らせ.出す(e && e.わけ || '渡す物が読めなかったよ。もう一度押してね'); });
    }, 閉じる: 板.閉じる
  };
};
