// コマに描く（版1）2026-12-28
//  漫画の編集で 🖌 を押すと下から出る板。言葉で頼む → 候補が並ぶ → 押すと そのコマに入る（入れ方と描き方は 塊/コマの絵.js、押した後の歩み ↶ は 塊/漫画の編集.js）
//  ・道は2つ・入口は1つ: ⚡ すぐ描く（門の お絵かき。数秒）／ 🏠 仕上げで描く（家のパソコンの、今の漫画と同じ絵の型。1枚 1分ほど。起きている時だけ）
//  ・コマに描く({ 鍵, 題, だれ, 範囲, 選べる範囲, 空(範囲), 口, 部, 入れる({ 印, e, 範囲, だれ }), 知 })。候補と書きかけは 閉じても この画面を開いている間は残る。頼みの言葉は 場面にも記録にも書かない
(function (g) {
  var 控え = {}, 開 = null, 五 = ['セツナ', '愛莉', '奈央', 'ミスト', 'ヒナタ'], 見せ名 = { ヒナタ: 'ひなた' }, 例 = ['ほおづえをついて、あきれた顔', '腰に手を当てて、どや顔', '机につっぷして、ぐったり', '指をさして、大声でつっこむ', 'うしろを向いて、ちらっと見る'];
  var 形 = '.kk{position:fixed;inset:0;z-index:99990;background:#0007;display:flex;align-items:flex-end;justify-content:center}.kk-箱{box-sizing:border-box;width:min(680px,100%);max-height:min(88%,760px);overflow-y:auto;overscroll-behavior:contain;background:var(--面,#fff);color:var(--文字,#222);border-radius:16px 16px 0 0;padding:12px 14px calc(14px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:10px;font-size:15px}@media(min-width:700px){.kk{align-items:center}.kk-箱{border-radius:16px}}' +
    '.kk-箱>*{flex:none}.kk-頭{display:flex;align-items:center;gap:8px;font-weight:700}.kk-頭>span{flex:1 1 0;min-width:0}.kk-列{display:flex;flex-wrap:wrap;gap:6px}.kk-子{display:flex;flex-direction:column;align-items:center;gap:2px;flex:1 1 52px;max-width:84px;min-width:0;padding:5px 2px;border:1px solid var(--枠,#ccc);border-radius:10px;background:none;color:inherit;font:inherit;font-size:12px;cursor:pointer}.kk-子 img,.kk-子 i{width:44px;height:44px;border-radius:50%;object-fit:cover;object-position:50% 12%;background:#fff;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:22px}.kk [aria-pressed=true]{outline:3px solid #e0457b;outline-offset:-1px}' +
    '.kk textarea{width:100%;box-sizing:border-box}.kk-道{display:grid;grid-template-columns:1fr 1fr;gap:8px}.kk-道>button{min-height:56px;padding:6px 8px;border:1px solid var(--枠,#ccc);border-radius:12px;background:var(--差し色2,#f3ead9);color:inherit;font:inherit;font-weight:700;line-height:1.35;cursor:pointer}.kk-道>button:disabled{opacity:.5;cursor:default}.kk-道 small{display:block;font-weight:400;font-size:12px}.kk-今{font-size:13px;line-height:1.55;min-height:1.5em}' +
    '.kk-候{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}.kk-候>button{position:relative;padding:0;border:2px solid var(--枠,#ccc);border-radius:8px;overflow:hidden;background:#fff;cursor:pointer;color:#222;font:inherit}.kk-候 img{display:block;width:100%;aspect-ratio:var(--比,2);object-fit:cover;object-position:50% 30%}.kk-候 b{position:absolute;left:4px;bottom:4px;padding:1px 7px;border-radius:9px;background:#222c;color:#fff;font-size:11px;font-weight:700}';
  function 要(t, c, 親, 字) { var e = document.createElement(t); if (c) e.className = c; if (字 != null) e.textContent = 字; if (親) 親.appendChild(e); if (t === 'button') e.type = 'button'; return e; }
  function わけ字(e) { var m = String(e && (e.わけ || e.message) || e || ''); return /門がない/.test(m) ? '絵を描けるのは、いつもの宿だけだよ' : /Failed to fetch|Load failed|NetworkError/i.test(m) ? '電波が届かないみたい' : m || 'うまくいかなかった'; }
  function 縮める(e) { // コマに入れる大きさに描き直す（長い辺1344まで）
    return new Promise(function (ok, ng) { var i = new Image(); i.onerror = function () { ng(new Error('絵が開けない')); }; i.onload = function () { var s = Math.min(1, 1344 / Math.max(i.naturalWidth, i.naturalHeight)), c = document.createElement('canvas'), 質 = [0.9, 0.8, 0.7, 0.55], 出 = ''; c.width = Math.round(i.naturalWidth * s); c.height = Math.round(i.naturalHeight * s); var q = c.getContext('2d'); q.fillStyle = '#fff'; q.fillRect(0, 0, c.width, c.height); q.drawImage(i, 0, 0, c.width, c.height); for (var n = 0; n < 質.length; n++) { 出 = c.toDataURL('image/jpeg', 質[n]); if (出.length < 7.5e5) break; } ok(出); }; i.src = e; });
  }
  function 開く(借) {
    if (開) 開.閉じる(); if (!document.getElementById('kk-形')) { var st = 要('style', '', document.head, 形); st.id = 'kk-形'; }
    var K = 控え[借.鍵] || (控え[借.鍵] = { 文: '', 候: [], 描中: 0, 仕: null, 言: '' }), だれ = 借.だれ, 範囲 = 借.範囲, 口 = 借.口, 済 = false, 残 = null, 家 = null;
    if (K.だれ != null && 借.だれ == null) だれ = K.だれ;
    var 板 = 要('div', 'kk', document.body), 箱 = 要('div', 'kk-箱', 板); 板.setAttribute('data-払いなし', ''); 箱.setAttribute('role', 'dialog'); 箱.setAttribute('aria-label', 借.題);
    板.addEventListener('pointerdown', function (e) { if (e.target === 板) 閉じる(); }); function 鍵(e) { if (e.key === 'Escape' && !document.querySelector('.土台-選ぶ板')) { e.stopPropagation(); 閉じる(); } } document.addEventListener('keydown', 鍵, true);
    var 頭 = 要('div', 'kk-頭', 箱); 要('span', '', 頭, '🖌 ' + 借.題); 借.部.ボタン(頭, { 字: '✕', 形: '小', 題: '閉じる', 押す: 閉じる });
    var 子列 = 要('div', 'kk-列', 箱), 子札 = {}; 子列.setAttribute('role', 'group'); 子列.setAttribute('aria-label', 'だれを描く？');
    五.concat('').forEach(function (n) { var b = 要('button', 'kk-子', 子列); if (n) { var i = 要('img', '', b); i.alt = ''; i.src = '絵/手本/漫画/' + encodeURIComponent(n) + '_1.png'; } else 要('i', '', b, '🏞'); 要('span', '', b, n ? 見せ名[n] || n : '人なし'); b.onclick = function () { だれ = K.だれ = n; 塗る(); }; 子札[n] = b; });
    var 欄 = 借.部.欄(箱, { 字: 'どんな絵にする？（表情・しぐさ・場所を ふつうの言葉で）', 複数: true, 値: K.文, 印: '例: ' + 例[0] }); 欄.maxLength = 200; 欄.addEventListener('input', function () { K.文 = 欄.value; 塗る(); });
    var 例列 = 要('div', 'kk-列 kk-例', 箱); 例.forEach(function (t) { 借.部.ボタン(例列, { 字: t, 形: '小', 押す: function () { 欄.value = K.文 = t; 塗る(); } }); });
    var 範列 = 要('div', 'kk-列', 箱), 範札 = {}; 範列.setAttribute('role', 'group'); 範列.setAttribute('aria-label', '絵を入れる所'); [['全体', '▭ コマぜんぶ'], ['左', '◧ 左だけ'], ['右', '◨ 右だけ']].forEach(function (x) { 範札[x[0]] = 借.部.ボタン(範列, { 字: x[1], 形: '小', 押す: function () { 範囲 = x[0]; 塗る(); } }); });
    var 道 = 要('div', 'kk-道', 箱), 早 = 要('button', '', 道), 仕 = 要('button', '', 道), 今 = 要('div', 'kk-今', 箱), 候 = 要('div', 'kk-候', 箱); 今.setAttribute('role', 'status');
    早.textContent = '⚡ すぐ描く'; var 早小 = 要('small', '', 早, '3枚・数秒'); 仕.textContent = '🏠 仕上げで描く'; var 仕小 = 要('small', '', 仕, '起きているか見ているよ…');
    function 塗る() {
      if (済) return; var 文あり = !!欄.value.trim(); Object.keys(子札).forEach(function (n) { 子札[n].setAttribute('aria-pressed', String(n === だれ)); }); Object.keys(範札).forEach(function (n) { 範札[n].setAttribute('aria-pressed', String(n === 範囲)); });
      早.disabled = !文あり || K.描中 > 0 || 残 === 0; 早小.textContent = 残 === 0 ? 'きょうの分は使い切り（朝9時に戻る）' : 残 == null ? '3枚・数秒' : '3枚・数秒（きょうは あと' + 残 + '枚）';
      仕.disabled = !文あり || !だれ || !!K.仕 || 家 !== 'できる'; 仕小.textContent = !だれ ? '5人の絵だけ描けるよ' : 家 === 'できる' ? '今の漫画と同じ絵の型・2枚' : 家 == null ? '起きているか見ているよ…' : 家 === '寝ている' ? 'パソコンが寝ているよ' : 家 === '閉じている' ? 'パソコンの絵の道具が閉じているよ' : 家 === 'まだ無い' ? 'パソコンの支度がまだだよ' : 家;
      今.textContent = K.言; 候.style.setProperty('--比', 借.比(範囲)); 候.textContent = ''; K.候.slice().reverse().forEach(function (x) { var b = 要('button', '', 候), i = 要('img', '', b); i.src = x.e; i.alt = x.道 + 'の候補'; 要('b', '', b, x.道 + ' ' + x.秒 + '秒'); b.setAttribute('aria-label', x.道 + 'の絵を コマに入れる'); b.onclick = function () { 入れる(x, b); }; });
    }
    function 言う(t) { K.言 = t; if (開 && 開.鍵 === 借.鍵) 開.塗る(); }
    function 足す(道名, e, 秒) { K.候.push({ 道: 道名, e: e, 秒: 秒 }); if (K.候.length > 12) K.候.shift(); }
    // ---- ⚡ はじめの1枚が出てから、残りの2枚を同時に（言葉を見るのは1回だけで済む）
    function すぐ() {
      var q = { 文: 欄.value.trim(), 手本: だれ, 形: 借.形(範囲), 空: 借.空(範囲) }, 種 = Math.floor(Math.random() * 1e9), 数 = 0, 困 = ''; K.描中 = 3; 言う('⚡ 描いているよ…');
      function 一枚(n) { return 口.すぐ(Object.assign({ 種: 種 + n * 977 }, q)).then(function (r) { if (r && r.残り != null) 残 = r.残り; if (!r || !r.絵) throw { わけ: r && r.だめ ? 'それは描けないの（' + r.だめ + '）。言い方を変えてみてね' : r && r.わけ || '返事が読めない', 終: r && (r.だめ || r.いっぱい) }; 数++; 足す('⚡', r.絵, r.秒); 言う(数 < 3 && K.描中 > 1 ? '⚡ ' + 数 + '枚できたよ。続きを描いているよ…' : K.言); }).then(function () { K.描中--; }, function (e) { K.描中--; 困 = わけ字(e); if (e && e.終) throw e; }); }
      一枚(0).then(function () { return Promise.all([一枚(1), 一枚(2)]); }).then(null, function () { }).then(function () { K.描中 = 0; 言う(数 ? '気に入った絵を押すと、コマに入るよ。' + (数 < 3 && 困 ? '（' + (3 - 数) + '枚は描けなかった: ' + 困 + '）' : '') : '描けなかったよ。' + 困); });
    }
    // ---- 🏠 パソコンへ頼む。板を閉じても 待っていて、できたら知らせる
    function 仕上げ() {
      var 始 = Date.now(), 出た = {}, 数 = 0, 失 = 0; K.仕 = '頼み中'; 言う('🏠 パソコンに頼んでいるよ…');
      function 終わり(t) { K.仕 = null; 言う(t); if (!(開 && 開.鍵 === 借.鍵) && 数) 借.知('🏠 仕上げの絵が' + 数 + '枚できたよ。もう一度 🖌 を押すと並んでいるよ'); }
      function 見に(id) {
        if (Date.now() - 始 > 20 * 60e3) return 終わり('🏠 時間がかかりすぎたので、待つのをやめたよ'); return 口.仕上がり(id).then(function (r) {
          失 = 0; var 新 = (r.絵 || []).filter(function (x) { return !出た[x.鍵]; }); return 新.reduce(function (p, x) { return p.then(function () { return 口.仕上げの絵(id, x.鍵); }).then(function (a) { if (a && a.絵) { 出た[x.鍵] = 1; 数++; 足す('🏠', a.絵, x.秒); } }); }, Promise.resolve()).then(function () {
            if (r.済 && (r.絵 || []).every(function (x) { return 出た[x.鍵]; })) return 終わり(数 ? '🏠 ' + 数 + '枚できたよ。押すと、コマに入るよ。' + (r.わけ ? '（' + r.わけ + '）' : '') : '🏠 描けなかったよ（' + (r.わけ || 'わけは分からない') + '）');
            言う(r.状 === '待ち' ? (r.前 ? '🏠 順番を待っているよ（前に' + r.前 + 'つ）' : '🏠 パソコンが受けとるのを待っているよ') : '🏠 描いているよ… ' + (数 ? 数 + '枚できた・' : '') + Math.round((Date.now() - 始) / 1000) + '秒'); setTimeout(function () { 見に(id); }, 4000); });
        }).then(null, function (e) { if (++失 > 8) return 終わり('🏠 ' + わけ字(e)); setTimeout(function () { 見に(id); }, 5000); });
      }
      口.仕上げ({ 文: 欄.value.trim(), 手本: だれ, 形: 借.形(範囲), 枚: 2 }).then(function (r) { if (r && r.様子) 家 = r.様子; if (!r || !r.id) return 終わり(r && r.だめ ? 'それは描けないの（' + r.だめ + '）。言い方を変えてみてね' : '🏠 ' + (r && r.わけ || '頼めなかったよ')); K.仕 = r.id; 見に(r.id); }, function (e) { 終わり('🏠 ' + わけ字(e)); });
    }
    function 入れる(x, b) { if (b.disabled) return; [].forEach.call(候.children, function (c) { c.disabled = true; }); 今.textContent = 'コマに入れているよ…'; 縮める(x.e).then(function (e) { return 口.置く(e).then(function (r) { if (!r || !r.印) throw r; return 借.入れる({ 印: r.印, e: e, 範囲: 範囲, だれ: だれ }); }); }).then(function () { K.言 = '入れたよ。ほかの絵に替えるのも、押すだけだよ'; 閉じる(); 借.知('🖌 コマに入れたよ。↶ か「元の絵に戻す」で戻せるよ'); }, function (e) { 塗る(); 今.textContent = 'コマに入れられなかったよ（' + わけ字(e) + '）'; }); }
    function 閉じる() { if (済) return; 済 = true; document.removeEventListener('keydown', 鍵, true); 板.remove(); 開 = null; }
    早.onclick = すぐ; 仕.onclick = 仕上げ; 開 = { 鍵: 借.鍵, 塗る: 塗る, 閉じる: 閉じる }; 塗る();
    口.様子().then(function (r) { if (r && r.残り != null) { 残 = Math.floor(r.残り); 塗る(); } }, function (e) { K.言 = わけ字(e); 塗る(); }); 口.仕上げの様子().then(function (r) { 家 = r && r.様子 || '今は使えない'; 塗る(); }, function () { 家 = '今は つながらないよ'; 塗る(); });
    return 開;
  }
  // 窓を開かずに 1案だけ（漫画の編集から）。q = { 口, 文, 手本, 形, 空 } → { 印, e }。仕上げ一案 は パソコンで1枚（できるまで待つ）
  function 一案に(絵, 口) { return 縮める(絵).then(function (e) { return 口.置く(e).then(function (p) { if (!p || !p.印) throw p || {}; return { 印: p.印, e: e }; }); }); }
  function 断り(r) { return { わけ: r && r.だめ ? 'それは描けないの（' + r.だめ + '）。言い方を変えてみてね' : r && r.わけ || '返事が読めない' }; }
  function 一案(q) { return q.口.すぐ({ 種: Math.floor(Math.random() * 1e9), 文: q.文, 手本: q.手本, 形: q.形, 空: q.空 }).then(function (r) { if (!r || !r.絵) throw 断り(r); return 一案に(r.絵, q.口); }).then(null, function (e) { throw { わけ: わけ字(e) }; }); }
  function 仕上げ一案(q) {
    var 始 = Date.now(), 失 = 0; function 待つ(id) { return new Promise(function (ok) { setTimeout(ok, 4000); }).then(function () { return q.口.仕上がり(id); }).then(function (r) { 失 = 0; var x = (r.絵 || [])[0]; if (x) return q.口.仕上げの絵(id, x.鍵).then(function (a) { if (!a || !a.絵) throw { 止: 1, わけ: 'できた絵が読めない' }; return a.絵; }); if (r.済) throw { 止: 1, わけ: r.わけ || 'わけは分からない' }; return null; }).then(null, function (e) { if (e && e.止 || ++失 > 8) throw e; return null; }).then(function (e) { if (e) return e; if (Date.now() - 始 > 20 * 60e3) throw { わけ: '時間がかかりすぎたので、待つのをやめたよ' }; return 待つ(id); }); }
    return q.口.仕上げ({ 文: q.文, 手本: q.手本, 形: q.形, 枚: 1 }).then(function (r) { if (!r || !r.id) throw 断り(r); return 待つ(r.id); }).then(function (e) { return 一案に(e, q.口); }).then(null, function (e) { throw { わけ: わけ字(e) }; });
  }
  g.コマに描く = 開く; g.コマに描く.一案 = 一案; g.コマに描く.仕上げ一案 = 仕上げ一案; g.コマに描く.閉じる = function () { if (開) 開.閉じる(); };
})(window);
