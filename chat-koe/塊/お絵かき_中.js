// お絵かきの画面の中身（版1）2026-12-22 セツナ。塊/お絵かき.js が、窓を初めて開いた時に読む
//  🖌 描く … 手本の子・言葉・形・絵柄 → 門の /_e。描けた絵は「残す」を押すまで どこにも置かない
//  🖼 残した絵 … 門の倉に置いた絵（どの端末でも同じ）。押すと大きく・消すは2回押し
//  🔍 見くらべ … 手本・Canva・宿の口 で同じポーズを並べる（どれくらい似るかを自分の目で確かめる）
window.お絵かきの中 = function (道具, 親) {
  var 部 = 道具.部品, し = 道具.しまう;
  function 要(t, c, 親, 字) { var e = document.createElement(t); if (c) e.className = c; if (字 != null) e.textContent = 字; if (親) 親.appendChild(e); return e; }
  if (!document.getElementById('ek-形')) {
    var st = document.createElement('style'); st.id = 'ek-形';
    st.textContent = '.ek{max-width:760px;margin:0 auto}.ek [hidden]{display:none!important}.ek-列{display:flex;flex-wrap:wrap;gap:6px;margin:2px 0 8px}' +
      '.ek-子{display:flex;flex-direction:column;align-items:center;gap:3px;flex:1 1 56px;max-width:84px;min-width:0;min-height:84px;padding:6px 2px;border:1px solid var(--枠);border-radius:var(--角);background:var(--面);color:var(--文字);font-size:12px}' +
      '.ek-子 img,.ek-子 i{width:48px;height:48px;border-radius:50%;object-fit:cover;background:var(--差し色2);display:flex;align-items:center;justify-content:center;font-style:normal;font-size:24px}' +
      '.ek-子[aria-pressed=true],.ek .部-ボ[aria-pressed=true]{outline:3px solid var(--差し色);outline-offset:-1px;font-weight:700}' +
      '.ek-絵{display:block;max-width:100%;max-height:62vh;margin:6px auto;border-radius:var(--角);border:1px solid var(--枠);background:#fff}' +
      '.ek-棚{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:8px}.ek-品{padding:0;border:1px solid var(--枠);border-radius:var(--角);background:var(--面);color:var(--文字);overflow:hidden;font-size:12px;text-align:left}' +
      '.ek-品 img{display:block;width:100%;aspect-ratio:1;object-fit:cover;object-position:top;background:#fff}.ek-品 span{display:block;padding:4px 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '.ek-比{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:6px 0}.ek-比 figure{margin:0;text-align:center;font-size:12px}.ek-比 img,.ek-比 i{width:100%;aspect-ratio:3/4;object-fit:contain;background:#fff;border:1px solid var(--枠);border-radius:var(--角);display:flex;align-items:center;justify-content:center;font-style:normal;color:#666}' +
      '.ek .部-見出し{margin-top:12px}.ek textarea{width:100%;box-sizing:border-box}';
    document.head.appendChild(st);
  }
  var 台 = 要('div', 'ek', 親), 残り字 = 部.様子(台, ''), 今 = { 手本: し.読む('手本', 'セツナ'), 形: し.読む('形', 'たて'), 絵柄: し.読む('絵柄', 'おまかせ') }, 描き中 = false, 門あり = true;
  var 顔 = { セツナ: '絵/セツナ/顔_元の色.webp', 愛莉: '絵/愛莉/顔.webp?v=3', ミスト: '絵/ミスト/顔.webp', 奈央: '絵/奈央/顔.webp' };
  var 札 = 部.札たち(台, [{ 名: '描く', 絵: '🖌' }, { 名: '残した絵', 絵: '🖼' }], function (n) { 描く面.hidden = n !== '描く'; 棚面.hidden = n === '描く'; if (n !== '描く') 棚を読む(true); });
  var 描く面 = 要('div', '', 台), 棚面 = 要('div', '', 台);
  function わけ字(e) { var m = String(e && (e.わけ || e.message) || e || ''); return /門がない/.test(m) ? '絵を描けるのは、いつもの宿（本人確認のある住所）だけだよ' : /本人確認/.test(m) ? '本人確認が切れたみたい。宿を開き直してね' : /Failed to fetch|Load failed|NetworkError/i.test(m) ? '電波が届かないみたい' : m; }
  function 残りを出す(n) { if (n == null) return; 残り字.textContent = n > 0 ? 'きょうはあと ' + n + '枚くらい描けるよ（朝9時に戻る・お金はかからない）' : 'きょうの分は描き切ったよ。朝9時に戻るね'; }
  function 様子() { return 道具.口.絵を描く({ 様子: true }).then(function (r) { 門あり = true; if (r.残り == null) 残り字.textContent = '枚数を数える所が止まっているから、朝9時までは少しだけ描けるよ（残すのは9時から）'; else 残りを出す(r.残り); 押せるか(); }, function (e) { 門あり = !/門がない/.test(String(e && e.message)); 残り字.textContent = わけ字(e); 押せるか(); }); }

  // ---------- 描く
  部.見出し(描く面, 'だれを描く？');
  var 子列 = 要('div', 'ek-列', 描く面), 子札 = {};
  Object.keys(顔).concat(['']).forEach(function (n) {
    var b = 要('button', 'ek-子', 子列); b.type = 'button'; if (n) { var i = 要('img', '', b); i.src = 顔[n]; i.alt = ''; } else 要('i', '', b, '🏞'); 要('span', '', b, n || '人なし');
    b.onclick = function () { 今.手本 = n; し.書く('手本', n); 塗る(); }; 子札[n] = b;
  });
  var 欄 = 部.欄(描く面, { 字: '何を描く？（日本語でいいよ）', 複数: true, 値: し.読む('下書き', ''), 印: '例: 雪の夜、宿の前で手をふっている' }); 欄.maxLength = 200;
  欄.addEventListener('input', function () { し.書く('下書き', 欄.value); 押せるか(); });
  var 例列 = 要('div', 'ek-列', 描く面);
  var 例 = { 子: ['笑顔で手をふっている', 'お茶をいれている', '雪の夜、宿の前に立っている', '暖炉のそばで本を読んでいる'], 無: ['夜の宿、窓に明かり', '薬草の入ったガラスびん', '焼きたてのパンのかご', '朝の森の小道'] };
  function 選び(題, 鍵, 並び) { 部.見出し(描く面, 題); var 列 = 要('div', 'ek-列', 描く面), o = {}; 並び.forEach(function (n) { o[n[0]] = 部.ボタン(列, { 字: n[1], 形: '小', 押す: function () { 今[鍵] = n[0]; し.書く(鍵, n[0]); 塗る(); } }); }); return o; }
  var 形札 = 選び('形', '形', [['たて', '▯ たて'], ['よこ', '▭ よこ'], ['しかく', '□ しかく']]);
  var 柄札 = 選び('絵柄', '絵柄', [['おまかせ', '手本のまま'], ['水彩', '水彩'], ['絵本', '絵本'], ['線画', '線画'], ['小物', '小物だけ']]);
  var 描くボ = 部.ボタン(描く面, { 絵: '🖌', 字: '描く', 形: '大', 押す: function () { 描く(); } });
  var 出 = 要('div', '', 描く面);
  function 塗る() {
    Object.keys(子札).forEach(function (n) { 子札[n].setAttribute('aria-pressed', String(n === 今.手本)); });
    Object.keys(形札).forEach(function (n) { 形札[n].setAttribute('aria-pressed', String(n === 今.形)); });
    if (今.手本 && 今.絵柄 === '小物') 今.絵柄 = 'おまかせ';
    柄札.小物.hidden = !!今.手本; 柄札.おまかせ.lastChild.textContent = 今.手本 ? '手本のまま' : 'おまかせ';
    Object.keys(柄札).forEach(function (n) { 柄札[n].setAttribute('aria-pressed', String(n === 今.絵柄)); });
    例列.textContent = ''; (今.手本 ? 例.子 : 例.無).forEach(function (t) { 部.ボタン(例列, { 字: t, 形: '小', 押す: function () { 欄.value = t; し.書く('下書き', t); 押せるか(); } }); });
    押せるか();
  }
  function 押せるか() { 描くボ.disabled = 描き中 || !門あり || !欄.value.trim(); }
  function 頼む(q) { return 道具.口.絵を描く({ 描く: q }).then(function (r) { if (r && r.残り != null) 残りを出す(r.残り); if (!r || !r.絵) throw { わけ: r && r.だめ ? 'それは描けないの（' + r.だめ + '）。言い方を変えてみてね' : r && r.わけ || '返事が読めない' }; return r; }); }
  function 待ち字(箱) { var t0 = Date.now(), s = 部.様子(箱, '描いているよ…'), h = setInterval(function () { if (!s.isConnected) return clearInterval(h); s.textContent = '描いているよ… ' + Math.round((Date.now() - t0) / 1000) + '秒'; }, 1000); return function () { clearInterval(h); s.remove(); }; }
  function 描く() {
    if (描き中 || !欄.value.trim()) return; 描き中 = true; 押せるか(); 出.textContent = '';
    var q = { 文: 欄.value.trim(), 手本: 今.手本, 形: 今.形, 絵柄: 今.絵柄 }, 済 = 待ち字(出);
    頼む(q).then(function (r) { 済(); 見せる(q, r); }, function (e) { 済(); 部.空(出, わけ字(e)); }).then(function () { 描き中 = false; 押せるか(); });
  }
  function 見せる(q, r) {
    出.textContent = ''; var i = 要('img', 'ek-絵', 出); i.alt = q.文; i.onload = function () { try { i.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { } }; i.src = r.絵; i.onclick = function () { 部.大きく見る({ 数: 1, 取る: function () { return r.絵; }, 保存: function () { return { 名: 絵の名() }; } }); };
    var 帯 = 部.帯(出), 残 = 部.ボタン(帯, { 絵: '📌', 字: '残す', 形: '送る', 押す: function () {
      残.disabled = true; 縮める(r.絵).then(function (x) { return 道具.口.絵を描く({ 残す: { 絵: x.絵, 小: x.小, 文: q.文, 手本: q.手本, 形: q.形 } }); }).then(function (a) { if (!a || !a.id) throw a; 残.lastChild.textContent = '残したよ'; 棚の = null; 道具.知らせ.出す('🖼 残した絵 に入れたよ'); }, null).then(null, function (e) { 残.disabled = false; 道具.知らせ.出す('残せなかったよ（' + わけ字(e).slice(0, 60) + '）'); });
    } });
    部.ボタン(帯, { 絵: '🎲', 字: 'もう1枚', 押す: 描く }); 落とすボ(帯, function () { return r.絵; });
    部.ボタン(帯, { 絵: '🗑', 字: '捨てる', 押す: function () { 出.textContent = ''; } });
    部.様子(出, '「残す」を押すまでは、どこにもしまっていないよ');
  }
  function 絵の名() { return '宿の絵_' + new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 16).replace('T', '_').replace(':', ''); } // 終わりの形（.png など）は 端末に保存 が中身から付ける
  function 落とすボ(帯, 絵) { var b = 部.ボタン(帯, { 絵: '💾', 字: 'この端末に保存', 押す: function () { if (b.disabled) return; b.disabled = true; Promise.resolve(絵()).then(function (u) { return 道具.小窓.端末に保存({ 名: 絵の名(), 中: u }); }).then(function (r) { 道具.知らせ.出す('💾 ' + r.字); }, function (e) { 道具.知らせ.出す('保存できなかったよ（' + わけ字(e).slice(0, 60) + '）'); }).then(function () { b.disabled = false; }); } }); }
  // 残す前に軽くする（webp。使えない端末は jpeg）と、棚の小さな絵
  function 縮める(u) {
    return new Promise(function (ok, ng) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { ng(new Error('絵が読めない')); }; i.src = u; }).then(function (i) {
      function 出す(最, 質) { var k = Math.min(1, 最 / Math.max(i.naturalWidth, i.naturalHeight)), c = document.createElement('canvas'); c.width = Math.round(i.naturalWidth * k); c.height = Math.round(i.naturalHeight * k); var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(i, 0, 0, c.width, c.height); var d = c.toDataURL('image/webp', 質); return /^data:image\/webp/.test(d) ? d : c.toDataURL('image/jpeg', 質); }
      var 大 = 出す(1024, 0.9); if (大.length > 1.3e6) 大 = 出す(1024, 0.7); return { 絵: 大, 小: 出す(240, 0.7) };
    });
  }

  // ---------- 見くらべ（同じポーズを Canva の絵と並べる）
  部.見出し(描く面, 'どれくらい似る？');
  var 比箱 = 要('div', '', 描く面); 部.ボタン(比箱, { 絵: '🔍', 字: 'Canva の絵と見くらべる（1枚使う）', 押す: 比べる });
  function 比べる() {
    if (描き中 || !門あり) return; 描き中 = true; 押せるか(); 比箱.textContent = '';
    var 並 = 要('div', 'ek-比', 比箱), 宿の; [['手本', '絵/セツナ/立ち_元の色.webp'], ['Canva', '絵/セツナ/ポーズ_手をふる.webp'], ['宿の口', '']].forEach(function (x) { var f = 要('figure', '', 並); if (x[1]) { var i = 要('img', '', f); i.src = x[1]; i.alt = x[0]; } else 宿の = 要('i', '', f, '…'); 要('figcaption', '', f, x[0]); });
    var 済 = 待ち字(比箱);
    頼む({ 文: '正面を向いて立ち、右手をあげて、にっこり笑って手をふっている。全身。背景は白', 手本: 'セツナ', 形: 'たて', 絵柄: 'おまかせ' }).then(function (r) { 済(); var i = document.createElement('img'); i.src = r.絵; i.alt = '宿の口'; i.onclick = function () { 部.大きく見る({ 数: 1, 取る: function () { return r.絵; } }); }; 宿の.replaceWith(i); }, function (e) { 済(); 部.空(比箱, わけ字(e)); })
      .then(function () { 描き中 = false; 押せるか(); 部.ボタン(比箱, { 絵: '🔍', 字: 'もう一度見くらべる（1枚使う）', 形: '小', 押す: 比べる }); });
  }

  // ---------- 残した絵
  var 棚の = null, 続きがある = false, 絵の覚え = {}, 読む番 = 0;
  function 棚を読む(頭から) {
    if (頭から && 棚の) return 棚を描く();
    var 番 = ++読む番; if (頭から) { 棚面.textContent = ''; 部.様子(棚面, '読んでいるよ…'); }
    return 道具.口.絵を描く({ 棚: true, 前: 頭から || !棚の.length ? 0 : 棚の[棚の.length - 1].id }).then(function (r) { if (番 !== 読む番) return; if (!r || !Array.isArray(r.絵)) throw r; 棚の = (頭から ? [] : 棚の).concat(r.絵); 続きがある = !!r.続き; 棚を描く(); }).then(null, function (e) { if (番 !== 読む番) return; 棚面.textContent = ''; 部.空(棚面, '読めなかったよ（' + わけ字(e) + '）'); 部.ボタン(棚面, { 絵: '🔄', 字: 'もう一度', 押す: function () { 棚の = null; 棚を読む(true); } }); });
  }
  function 中身(id) { if (絵の覚え[id]) return Promise.resolve(絵の覚え[id]); return 道具.口.絵を描く({ 見る: id }).then(function (r) { if (!r || !r.絵) throw r; var k = Object.keys(絵の覚え); if (k.length > 12) delete 絵の覚え[k[0]]; return (絵の覚え[id] = r.絵); }); }
  function 棚を描く() {
    棚面.textContent = ''; if (!棚の.length) return 部.空(棚面, 'まだ1枚もないよ。描いた絵の「残す」を押すと、ここに並ぶよ');
    var g = 要('div', 'ek-棚', 棚面);
    棚の.forEach(function (x, n) { var b = 要('button', 'ek-品', g); b.type = 'button'; var i = 要('img', '', b); i.src = x.小; i.alt = ''; i.loading = 'lazy'; 要('span', '', b, (x.手本 ? x.手本 + '・' : '') + x.文); b.onclick = function () { 開く(n); }; });
    if (続きがある) 部.ボタン(棚面, { 字: 'もっと前の絵', 押す: function () { 棚を読む(false); } });
  }
  function 開く(n) {
    var 並び = 棚の.slice(), 消す番 = -1;
    部.大きく見る({ 数: 並び.length, 始め: n, 取る: function (i) { return 中身(並び[i].id).then(null, function (e) { 道具.知らせ.出す('絵が読めなかったよ（' + わけ字(e).slice(0, 50) + '）'); return 並び[i].小; }); }, 字: function (i) { return 並び[i].文.slice(0, 24) + '　' + (i + 1) + ' / ' + 並び.length; },
      ボタン: [{ 絵: '🗑', 字: '消す', 押す: function (i, 閉じる) {
        if (消す番 !== i) { 消す番 = i; 道具.知らせ.出す('もう一度 🗑 を押すと消えるよ（戻せないよ）'); setTimeout(function () { 消す番 = -1; }, 5000); return; }
        var id = 並び[i].id; 道具.口.絵を描く({ 消す: id }).then(function (r) { if (!r || !r.済) throw r; delete 絵の覚え[id]; 棚の = 棚の.filter(function (x) { return x.id !== id; }); 閉じる(); 棚を描く(); 道具.知らせ.出す('消したよ'); }).then(null, function (e) { 道具.知らせ.出す('消せなかったよ（' + わけ字(e).slice(0, 50) + '）'); });
      } }], 保存: function (i) { return { 名: 絵の名(), 取る: function () { return 中身(並び[i].id); } }; } });
  }
  札.選ぶ('描く'); 塗る();
  return { 見えた: 様子 };
};
