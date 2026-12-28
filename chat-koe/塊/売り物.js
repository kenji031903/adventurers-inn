// 売り物（版1）2026-12-28。棚の絵に付ける「売り物の紙」の、ただ1つの部品。「絵」の棚（塊/お絵かき_棚.js）と 📣 発信の 🛒 売る（塊/発信_売る.js）が借りる
//  ・絵は 棚の1か所だけ。紙（題・キーワード・説明・確かめた事・どこへ出したか）は 門の倉（yado-urimono.js）に 棚の番号で付く。だから どの端末でも同じ
//  ・売り物.読む(道具, 新しく) → [紙]　・売り物.ある(id) → 紙 か null　・売り物.紙の面(道具, 親, 品, 絵を, 外) → 題とキーワードを書いて 確かめる面
//  ・売り物.仕上げる(絵, 紙, 所, 言語) → Blob（売り場の大きさの JPEG。題・キーワード・生成AIの印を書きこむ）　・売り物.出した(道具, ids, 所, 日)
//  ・売り場へは 何も送らない。機械が見る所の決まりは 塊/売り物の検め.js
window.売り物 = (function () {
  var 帳 = null, 約 = null; function 検() { return window.売り物の検め; }
  function 要(t, c, 親, 字) { var e = document.createElement(t); if (c) e.className = c; if (字 != null) e.textContent = 字; if (親) 親.appendChild(e); if (t === 'button') e.type = 'button'; return e; }
  function 見た目() {
    if (document.getElementById('um-形')) return; 要('style', '', document.head, '.um{display:flex;flex-direction:column;gap:10px;padding:12px;border:1px solid var(--枠);border-radius:var(--角);background:var(--面);color:var(--文字)}.um [hidden]{display:none!important}.um-頭{margin:0;font-size:16px;font-weight:700}.um-文{margin:0;font-size:14px;line-height:1.6}.um-小{margin:0;font-size:13px;line-height:1.5;color:var(--薄い文字)}.um .部-欄{margin:0}.um textarea,.um input{width:100%;box-sizing:border-box;font-size:16px}.um textarea{min-height:5em;line-height:1.6;resize:vertical}' +
      '.um-数{font-size:12px;color:var(--薄い文字);text-align:right;margin:-6px 0 0}.um-数[data-過]{color:var(--危ない);font-weight:700}.um-検{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}.um-検>li{display:flex;gap:8px;align-items:center;font-size:14px;line-height:1.5;padding:8px 10px;border-radius:var(--角);border:1px solid var(--枠)}.um-検>li[data-状=止]{border-color:var(--危ない)}.um-検>li[data-状=確かめ]{border-color:var(--差し色)}.um-検>li>span{flex:1 1 0;min-width:0;overflow-wrap:anywhere}.um-検 b{display:block}' +
      '.um-所々{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:0}.um-所々>span{padding:6px 4px;border:1px solid var(--枠);border-radius:var(--角);font-size:13px;line-height:1.4;text-align:center}.um-所々>span[data-可="1"]{border-color:var(--良い,#2c7a4b);font-weight:700}.um summary{min-height:40px;padding:8px 0;font-weight:700;font-size:14px;cursor:pointer;box-sizing:border-box}').id = 'um-形';
  }
  function わけ字(e) { return window.参考の絵 ? window.参考の絵.わけ字(e) : String(e && (e.わけ || e.message) || 'うまくいかなかった'); }
  function 頼む(道具, d) { return 道具.口.絵を描く({ 売り物: d }).then(function (r) { if (!r || r.だめ || (r.わけ && !r.品)) throw { わけ: r && (r.だめ || r.わけ) || '返事が読めない' }; return r; }); }
  function 読む(道具, 新) { if (帳 && !新) return Promise.resolve(物の列()); return 約 || (約 = 頼む(道具, { 一覧: true }).then(function (r) { 約 = null; if (!Array.isArray(r.品)) throw { わけ: '返事が読めない' }; 帳 = {}; r.品.forEach(function (x) { 帳[x.id] = x; }); 並 = r.品.map(function (x) { return x.id; }); return 物の列(); }, function (e) { 約 = null; throw e; })); }
  var 並 = []; function 物の列() { return 並.map(function (id) { return 帳[id]; }).filter(Boolean); }
  function 置いた(x) { 帳 = 帳 || {}; if (!帳[x.id]) 並.unshift(x.id); 帳[x.id] = x; return x; }

  // ---------- 絵を見る（大きさと 形の要約。似た絵を見つける 64の点）
  function 開く(b) { return new Promise(function (ok, ng) { var u = URL.createObjectURL(b), i = new Image(); i.onload = function () { ok(i); setTimeout(function () { URL.revokeObjectURL(u); }, 30e3); }; i.onerror = function () { URL.revokeObjectURL(u); ng({ わけ: '絵が開けなかった' }); }; i.src = u; }); }
  function 板(w, h, 地) { var c = document.createElement('canvas'); c.width = w; c.height = h; var g = c.getContext('2d'); if (地) { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); } g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; return { c: c, g: g }; }
  function 絵を見る(b) {
    return 開く(b).then(function (i) {
      var p = 板(9, 8, true); p.g.drawImage(i, 0, 0, 9, 8); var d = p.g.getImageData(0, 0, 9, 8).data, 印 = ''; function 明(x, y) { var k = (y * 9 + x) * 4; return d[k] * 3 + d[k + 1] * 6 + d[k + 2]; }
      for (var y = 0; y < 8; y++) for (var x = 0; x < 8; x += 4) { var n = 0; for (var k = 0; k < 4; k++) n = n * 2 + (明(x + k, y) > 明(x + k + 1, y) ? 1 : 0); 印 += n.toString(16); }
      var W = i.naturalWidth, H = i.naturalHeight, s = Math.min(1, 504 / Math.max(W, H)), q = 板(Math.max(1, Math.round(W * s)), Math.max(1, Math.round(H * s)), true); q.g.drawImage(i, 0, 0, q.c.width, q.c.height);
      return { 幅: W, 高さ: H, 印: 印, 小: q.c.toDataURL('image/jpeg', 0.85) };
    });
  }
  // ---------- 描いた時の記録。参考にした絵が 宿で描いた物なら、その前の記録まで さかのぼる（もとの もとに よその絵があれば 見つける）
  function 元を読む(道具, 印) {
    if (!印) return Promise.resolve(null); var 見た = {}, 頭 = null, よそ = [], 手 = [], 模 = [], 主 = null;
    function 段(印々, 深) {
      印々 = 印々.filter(function (k, i) { return k && !見た[k] && 印々.indexOf(k) === i; }); if (!印々.length) return Promise.resolve(); if (深 > 6) { よそ.push({ 種: 'さかのぼりきれなかった絵' }); return Promise.resolve(); } 印々.forEach(function (k) { 見た[k] = 1; });
      return 道具.口.絵を描く({ 覚えを読む: 印々 }).then(function (r) {
        if (!r || !r.覚え) throw r || { わけ: '返事が読めない' }; var 次 = [];
        印々.forEach(function (k) { var x = r.覚え[k]; if (!x) { if (k !== 印) よそ.push({ 種: '描いた時の記録が無い絵' }); return; } if (k === 印) 頭 = x; 模.push(x.模型 || ''); if (x.手本 && 手.indexOf(x.手本) < 0) 手.push(x.手本); if (!主 && x.言葉 && !/^この絵のまま、細かい所まで/.test(x.言葉)) 主 = x; /* 大きく描き直しただけの絵は、もとの言葉で見る */
          (x.参考 || []).forEach(function (q) { q = q || {}; if ((q.種 === '描いた絵' || q.種 === '棚') && q.印) 次.push(q.印); else よそ.push({ 種: q.種 || '', 元: String(q.元 || '').slice(0, 120), メモ: String(q.メモ || '').slice(0, 60) }); }); });
        return 段(次, 深 + 1);
      });
    }
    return 段([印], 0).then(function () { if (!頭) return null; var 悪 = 模.filter(function (m) { return !/flux-2-klein-4b$|animagine-xl-4/.test(m); })[0]; return { 模型: 悪 != null ? 悪 || 'わからない' : 頭.模型, 時: 頭.時, 言葉: String((主 || 頭).言葉 || '').slice(0, 300), 英: String((主 || {}).英 || '').slice(0, 900), 画風: 頭.画風 || '', 手本: 手.join('・'), 参考: よそ.slice(0, 8) }; });
  }

  // ---------- 売り場の大きさの JPEG に
  function 仕上げる(b, 紙, 所, 言語) {
    return 開く(b).then(function (i) {
      var k = 検().大きさ(i.naturalWidth, i.naturalHeight, 所); if (!k) throw { わけ: '絵が小さすぎる' };
      if (k.倍 === 1 && b.type === 'image/jpeg') return b; var p = 板(k.幅, k.高さ, true); p.g.drawImage(i, 0, 0, k.幅, k.高さ);
      return new Promise(function (ok, ng) { p.c.toBlob(function (x) { x ? ok(x) : ng({ わけ: '絵を作れなかった' }); }, 'image/jpeg', 0.95); });
    }).then(function (x) { return x.arrayBuffer(); }).then(function (a) { return new Blob([検().書きこむ(new Uint8Array(a), 紙, 言語)], { type: 'image/jpeg' }); });
  }

  // ---------- 題とキーワードを書いて 確かめる面
  //  品 = { id, 題, 印 }、絵を() → Promise<Blob>、外 = { 外した(), 変わった(), 大きく(紙) }
  function 紙の面(道具, 親, 品, 絵を, 外) {
    見た目(); 外 = 外 || {}; var 部 = 道具.部品, 箱 = 要('section', 'um', 親), 紙 = null, 見 = null, 忙 = '', 注意 = '', 針 = 0, 汚 = false, 欄 = {}, 検箱 = null, 列 = null, 英開 = false; 箱.setAttribute('aria-label', '売り物の紙');
    function 生き() { return 箱.isConnected; }
    function 始める() {
      箱.textContent = ''; 要('p', 'um-文', 箱, '🛒 売り物の紙を出しているよ…').setAttribute('role', 'status');
      Promise.all([読む(道具), 絵を().then(絵を見る)]).then(function (a) {
        見 = a[1]; var 前 = 帳[品.id]; if (前) { 紙 = JSON.parse(JSON.stringify(前)); 紙.幅 = 見.幅; 紙.高さ = 見.高さ; 紙.印 = 見.印; return false; }
        return 元を読む(道具, 品.印).then(function (元) { 紙 = { id: 品.id, 題: { ja: '', en: '' }, 語: { ja: [], en: [] }, 説明: '', 分け: 0, 元: 元, 確: {}, 幅: 見.幅, 高さ: 見.高さ, 印: 見.印, 出した: {} }; return true; });
      }).then(function (新) { if (!生き()) return; 描く(); if (新) 案を作る(); }, function (e) { if (!生き()) return; 箱.textContent = ''; 要('p', 'um-文', 箱, '売り物の紙を出せなかったよ（' + わけ字(e) + '）').setAttribute('role', 'alert'); 部.ボタン(箱, { 絵: '🔄', 字: 'もう一度', 押す: 始める }); });
    }
    function 書いた物() { 紙.題 = { ja: 欄.題.value.trim(), en: 欄.英題.value.trim() }; 紙.語 = { ja: 検().語に(欄.語.value), en: 検().語に(欄.英語.value) }; 紙.説明 = 欄.説.value.trim(); 紙.分け = +欄.分.value || 0; }
    function 送る() { clearTimeout(針); 汚 = false; var 中 = Object.assign({}, 紙); delete 中.id; delete 中.出した; return 頼む(道具, { 置く: { id: 品.id, 中: 中 } }).then(function (r) { 置いた(r.品); 紙.出した = r.品.出した || {}; if (外.変わった) 外.変わった(); return r; }, function (e) { 汚 = true; throw e; }); }
    function 変えた() { 書いた物(); 数を(); 検めを描く(); 汚 = true; clearTimeout(針); 針 = setTimeout(function () { 送る().then(null, function (e) { 注意 = 'まだ しまえていないよ（' + わけ字(e) + '）'; 検めを描く(); }); }, 1500); } // 書いた物は 少し待って ひとりでに しまう
    function 進める(字, f) { if (忙) return Promise.resolve(); 忙 = 字; 注意 = ''; 塗る(); return f().then(function () { 忙 = ''; }, function (e) { 忙 = ''; 注意 = わけ字(e); }).then(function () { if (!生き() || !紙) return; 塗る(); }); }
    function 名を見る() { var t = 検().全部の字(紙); if (!t || 紙.名見 && 紙.名見.印 === 検().字の印(t)) return Promise.resolve(); return 頼む(道具, { 名を見る: t }).then(function (r) { 紙.名見 = { 印: 検().字の印(t), 名: r.名 || [] }; }, function (e) { 注意 = '入れない言葉を まだ見られていないよ（' + わけ字(e) + '）。少しして「しまう」を もう一度 押してね'; }); }
    function 案を作る() {
      return 進める('絵を見て、題とキーワードを考えているよ…', function () {
        return 頼む(道具, { 案: { 絵: 見.小, 言葉: 紙.元 && 紙.元.言葉 || 品.題 || '', 英: 紙.元 && 紙.元.英 || '' } }).then(function (r) { 紙.題 = r.題; 紙.語 = r.語; 紙.説明 = r.説明; 紙.分け = r.分け || 0; if (生き()) { 欄へ(); } return 名を見る(); }).then(送る);
      });
    }
    function しまう() { 書いた物(); return 進める('しまっているよ…', function () { return 名を見る().then(function () { var 前 = 注意; return 送る().then(function () { 道具.知らせ.出す('🛒 しまったよ'); if (前) setTimeout(function () { if (生き()) { 注意 = 前; 塗る(); } }, 0); }); }); }); }
    function 外す() { return 進める('外しているよ…', function () { return 頼む(道具, { 外す: 品.id }).then(function () { clearTimeout(針); 汚 = false; if (帳) delete 帳[品.id]; 道具.知らせ.出す('売り物から外したよ。絵は棚にあるよ'); 紙 = null; if (外.変わった) 外.変わった(); if (外.外した) 外.外した(); }); }); }
    function 欄へ() { 欄.題.value = 紙.題.ja || ''; 欄.英題.value = 紙.題.en || ''; 欄.語.value = (紙.語.ja || []).join('、'); 欄.英語.value = (紙.語.en || []).join(', '); 欄.説.value = 紙.説明 || ''; 欄.分.value = String(紙.分け || 0); 数を(); }
    function 数を() { [['題数', 欄.題.value.trim().length, 70, '字'], ['語数', 検().語に(欄.語.value).length, 49, '個'], ['英題数', 欄.英題.value.trim().length, 70, '字'], ['英語数', 検().語に(欄.英語.value).length, 49, '個']].forEach(function (x) { var e = 欄[x[0]]; e.textContent = x[1] + ' / ' + x[2] + x[3]; if (x[1] > x[2]) e.setAttribute('data-過', ''); else e.removeAttribute('data-過'); }); }
    function 描く() {
      箱.textContent = ''; 要('h3', 'um-頭', 箱, '🛒 売り物の紙'); 欄.様 = 要('p', 'um-文', 箱); 欄.様.setAttribute('role', 'status');
      欄.題 = 部.欄(箱, { 字: '題（見えた物を そのまま）', 印: '例: 窓口で相談する高齢の女性と職員' }); 欄.題数 = 要('p', 'um-数', 箱); 欄.語 = 部.欄(箱, { 字: 'キーワード（大事な順に「、」で区切る）', 複数: true }); 欄.語数 = 要('p', 'um-数', 箱); 欄.説 = 部.欄(箱, { 字: '説明（SUZURI と BOOTH で使うよ）', 複数: true });
      var 分 = 要('label', '部-欄', 箱); 要('span', '部-欄の字', 分, '分け（Adobe Stock で使うよ）'); 欄.分 = 要('select', '部-欄の中', 分); ['まだ'].concat(検().分け々).forEach(function (t, i) { var o = 要('option', '', 欄.分, t); o.value = i; }); 欄.分.onchange = 変えた;
      var d = 要('details', '', 箱); d.open = 英開; d.ontoggle = function () { 英開 = d.open; }; 要('summary', '', d, '英語の題とキーワード'); 欄.英題 = 部.欄(d, { 字: '題（英語）' }); 欄.英題数 = 要('p', 'um-数', d); 欄.英語 = 部.欄(d, { 字: 'キーワード（英語）', 複数: true }); 欄.英語数 = 要('p', 'um-数', d);
      欄.説.maxLength = 400; [欄.題, 欄.語, 欄.説, 欄.英題, 欄.英語].forEach(function (e) { e.addEventListener('input', 変えた); }); 検箱 = 要('div', '', 箱); 検箱.style.cssText = 'display:flex;flex-direction:column;gap:8px'; 列 = window.ボタンの列.作る(並び(), { 名: '売り物の紙にする事' }); 箱.appendChild(列.箱); 欄へ(); 塗る();
    }
    function 並び() { var 小 = 紙 && !検().大きさ(紙.幅, 紙.高さ, 'adobe'); return [{ 絵: '💾', 字: 'しまう', 主: true, 使えない: !!忙, 押す: しまう }, { 絵: '✨', 字: '案を作り直す', 使えない: !!忙, 押す: 案を作る }].concat(小 && 外.大きく ? [{ 絵: '🔍', 字: '大きく描く', 使えない: !!忙, 押す: function () { 外.大きく(紙); } }] : [], [{ 絵: '🗑', 字: '売り物から外す', 危: true, 使えない: !!忙, 押す: 外す }]); }
    function 塗る() { 欄.様.textContent = 忙 || ''; 欄.様.hidden = !忙; [欄.題, 欄.語, 欄.説, 欄.英題, 欄.英語].forEach(function (e) { e.readOnly = !!忙; }); 列.塗る(並び()); 検めを描く(); }
    function 検めを描く() {
      検箱.textContent = ''; if (注意) 要('p', 'um-文', 検箱, '⚠ ' + 注意).setAttribute('role', 'alert'); if (忙) return; var 皆 = 物の列(), 結 = 検().検める(紙, 'adobe', 皆), 悪 = 結.filter(function (x) { return x.状 !== 'よし'; }), 良 = 結.filter(function (x) { return x.状 === 'よし'; });
      var 所 = 要('p', 'um-所々', 検箱); Object.keys(検().所々).forEach(function (k) { var S = 検().所々[k], 可 = 検().出せる(検().検める(紙, k, 皆)), e = 要('span', '', 所, S.絵 + ' ' + S.名); 要('br', '', e); e.appendChild(document.createTextNode((紙.出した || {})[k] ? '📮 出した' : 可 ? '✅ 出せる' : 'あと少し')); e.setAttribute('data-可', 可 ? 1 : 0); });
      if (悪.length) { var u = 要('ul', 'um-検', 検箱); 悪.forEach(function (x) { var l = 要('li', '', u); l.setAttribute('data-状', x.状); var s = 要('span', '', l); 要('b', '', s, (x.状 === '止' ? '⛔ ' : '❓ ') + x.名); s.appendChild(document.createTextNode(x.わけ)); if (x.状 === '確かめ') 部.ボタン(l, { 字: '確かめた', 形: '小', 押す: function () { 確(x.鍵, true); } }); }); }
      var d = 要('details', '', 検箱); 要('summary', '', d, '✅ だいじょうぶな所 ' + 良.length + 'つ'); var v = 要('ul', 'um-検', d); 良.forEach(function (x) { var l = 要('li', '', v), s = 要('span', '', l); 要('b', '', s, x.名); s.appendChild(document.createTextNode(x.わけ)); if (x.人が見た) 部.ボタン(l, { 字: '確かめ直す', 形: '小', 押す: function () { 確(x.鍵, false); } }); });
    }
    function 確(鍵, 値) { 紙.確 = 紙.確 || {}; if (値) 紙.確[鍵] = new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10); else delete 紙.確[鍵]; 検めを描く(); 送る().then(null, function (e) { 注意 = 'まだ しまえていないよ（' + わけ字(e) + '）'; if (生き()) 検めを描く(); }); }
    始める();
    return { 箱: 箱, 終わる: function () { clearTimeout(針); if (汚 && 紙) 送る().then(null, function (e) { 道具.知らせ.出す('売り物の紙を しまえなかったよ（' + わけ字(e).slice(0, 50) + '）'); }); } };
  }
  return {
    読む: 読む, ある: function (id) { return 帳 && 帳[id] || null; }, 読めた: function () { return !!帳; }, 列: 物の列, 紙の面: 紙の面, 仕上げる: 仕上げる, わけ字: わけ字, 見た目: 見た目,
    外す: function (道具, id) { return 頼む(道具, { 外す: id }).then(function () { if (帳) delete 帳[id]; }); },
    出した: function (道具, ids, 所, 日) { return 頼む(道具, { 出した: { ids: ids, 所: 所, 日: 日 || '' } }).then(function (r) { (r.済 || []).forEach(function (id) { var x = 帳 && 帳[id]; if (!x) return; x.出した = x.出した || {}; if (日) x.出した[所] = 日; else delete x.出した[所]; }); return r; }); }
  };
})();
