// 発信の画面の中身（版1）2026-12-23 セツナ。塊/発信.js が、窓を初めて開いた時に読む
//  ✏️ 下書き … 全文（インスタは絵も）と出す先を見て「出す」。直す・別の言い方・いらない
//  ⏰ 並び … 出す を押したものが、いつ・どの順に出るか。やめる・上へ・下へ
//  💡 題材 … 自動で書く時の材料。自分で1行足せる
//  ⚙ 決め … つなぐ・曜日と時間・自動・全部止める・狙い・束を貼る
// 決まり: 「出す」を押した時に画面に見えている 文・絵・出す先 を、そのまま門へ渡す（門が同じ物かを確かめる）
window.発信の絵 = (function () { // 字のカードを描く所はここ1か所（インスタの絵。1080×1350 の JPEG）
  var 色々 = { // 着せ替えの色
    '現場×道具': { 地: '#e6f2ea', 帯: '#2f6b57', 字: '#1f3d33', 差: '#f0a24a', 名: 'ミント' }, 'AIの裏話': { 地: '#1f2547', 帯: '#f2c66d', 字: '#f5f1e6', 差: '#8fb7ff', 名: '夜空' },
    '失敗談': { 地: '#f4e7da', 帯: '#6b3f2a', 字: '#3d2418', 差: '#d9825b', 名: 'チョコレート' }, 'これからのAI': { 地: '#fbf6e9', 帯: '#a0463c', 字: '#3a2f2a', 差: '#3f7f7a', 名: '生成り' } };
  // 日本語の折り返し: 文節らしい切れ目で折る（ひらがなだけの切れはしと 。、」 は前に付ける）。見出しは 、 で折る
  function 節に(文) { var 列 = []; try { 列 = Array.from(new Intl.Segmenter('ja', { granularity: 'word' }).segment(文)).map(function (x) { return x.segment; }); } catch (e) { 列 = 文.split(''); } var 出 = []; 列.forEach(function (w) { var 前 = 出[出.length - 1]; if (前 && !/[、。！？]$/.test(前) && (/^[ぁ-んー。、！？」』）…]+$/.test(w) || /[「『（]$/.test(前) || (/[0-9]$/.test(前) && !/^[「『（]/.test(w)))) 出[出.length - 1] += w; else 出.push(w); }); return 出; }
  function 折る(g, 文, 幅, 見出し) {
    var 出 = []; String(文).split('\n').forEach(function (段) {
      if (見出し && 段.indexOf('、') > 0) { var 片 = 段.split(/(、)/), 組 = []; for (var i = 0; i < 片.length; i += 2) if (片[i]) 組.push(片[i] + (片[i + 1] || '')); if (組.length <= 3 && 組.every(function (t) { return g.measureText(t).width <= 幅; })) { 出 = 出.concat(組); return; } }
      var 行 = ''; 節に(段).forEach(function (w) { if (行 && g.measureText(行 + w).width > 幅) { 出.push(行); 行 = ''; } while (g.measureText(w).width > 幅) { var n = 1; while (g.measureText(w.slice(0, n + 1)).width <= 幅) n++; 出.push(w.slice(0, n)); w = w.slice(n); } 行 += w; }); if (行) 出.push(行);
    }); return 出;
  }
  function 角丸(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function 合わせる(g, 文, 幅, 高, 大, 小, 太, 字体, 見出し) { for (var s = 大; s >= 小; s -= 4) { g.font = 太 + ' ' + s + 'px ' + 字体; var L = 折る(g, 文, 幅, 見出し); if (L.length * s * 1.42 <= 高) return { s: s, L: L }; } g.font = 太 + ' ' + 小 + 'px ' + 字体; return { s: 小, L: 折る(g, 文, 幅, 見出し) }; }
  // c = canvas、品 = {中, 角}、n = 0 が表紙
  function 描く(c, 品, n, 名) {
    var W = 1080, H = 1350; c.width = W; c.height = H; var g = c.getContext('2d'), k = 色々[品.角] || 色々['現場×道具'], 総 = 品.中.枚.length + 1, 明 = '"Kaisei Decol","Hiragino Mincho ProN","Noto Serif JP",serif', 普 = '"Hiragino Sans","Noto Sans JP","Yu Gothic",sans-serif';
    g.fillStyle = k.地; g.fillRect(0, 0, W, H); g.textBaseline = 'top'; g.textAlign = 'left';
    g.globalAlpha = 0.5; g.fillStyle = k.差; [[930, 170, 120], [1010, 330, 46], [120, 1210, 80]].forEach(function (p) { g.beginPath(); g.arc(p[0], p[1], p[2], 0, 7); g.globalAlpha = 0.16; g.fill(); }); g.globalAlpha = 1;
    if (n === 0) {
      var a = 合わせる(g, 品.中.表紙, W - 192, 700, 132, 64, '700', 明, true), h = a.L.length * a.s * 1.42, y = Math.round((H - h) / 2) - 20; g.fillStyle = k.帯; g.fillRect(96, y - 84, 96, 12); g.fillStyle = k.字; a.L.forEach(function (t, i) { g.fillText(t, 96, y + i * a.s * 1.42); });
      if (総 > 1) { g.fillStyle = k.帯; g.font = '700 38px ' + 普; g.textAlign = 'right'; g.fillText('めくる →', W - 96, H - 150); g.textAlign = 'left'; }
    } else {
      var x = 品.中.枚[n - 1], b = 合わせる(g, x.頭, W - 192, 330, 84, 52, '700', 明, true), 頭高 = b.L.length * b.s * 1.42, d = 合わせる(g, x.文, W - 192, 520, 58, 40, '400', 普), y0 = Math.max(150, Math.round((H - (170 + 頭高 + 112 + d.L.length * d.s * 1.6)) / 2) - 40);
      g.font = '700 84px ' + 明; g.fillStyle = k.帯; 角丸(g, 96, y0, 104, 104, 52); g.fill(); g.fillStyle = k.地; g.font = '700 56px ' + 普; g.textAlign = 'center'; g.fillText(String(n), 148, y0 + 24); g.textAlign = 'left';
      g.font = '700 ' + b.s + 'px ' + 明; g.fillStyle = k.字; b.L.forEach(function (t, i) { g.fillText(t, 96, y0 + 170 + i * b.s * 1.42); }); var 下 = y0 + 170 + 頭高 + 56;
      g.fillStyle = k.差; g.fillRect(96, 下, 72, 8); g.font = '400 ' + d.s + 'px ' + 普; g.fillStyle = k.字; d.L.forEach(function (t, i) { g.fillText(t, 96, 下 + 56 + i * d.s * 1.6); });
    }
    g.font = '400 32px ' + 普; g.fillStyle = k.字; g.globalAlpha = 0.72; if (名) g.fillText('@' + 名, 96, H - 146); g.globalAlpha = 1;
    for (var i = 0; i < 総; i++) { g.globalAlpha = i === n ? 1 : 0.3; g.fillStyle = k.帯; g.beginPath(); g.arc(W / 2 + (i - (総 - 1) / 2) * 34, H - 66, 8, 0, 7); g.fill(); } g.globalAlpha = 1;
  }
  return { 描く: 描く, 色々: 色々 };
})();
window.発信の中 = function (道具, 親) {
  var 部 = 道具.部品, 上限 = 280, 曜 = ['日', '月', '火', '水', '木', '金', '土'], 先名 = { X: 'X', IG: 'インスタ' };
  function 要(t, c, 親, 字) { var e = document.createElement(t); if (c) e.className = c; if (字 != null) e.textContent = 字; if (親) 親.appendChild(e); return e; }
  if (!document.getElementById('hs-形')) {
    var st = 要('style'); st.id = 'hs-形';
    st.textContent = '.hs{max-width:680px;margin:0 auto}.hs [hidden]{display:none!important}.hs-札{border:1px solid var(--枠);border-radius:var(--角);background:var(--面);color:var(--文字);padding:12px;margin:0 0 12px}' +
      '.hs-頭{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:13px;margin-bottom:8px}.hs-印{border:1px solid var(--枠);border-radius:999px;padding:2px 10px}.hs-先{font-weight:700;background:var(--差し色);color:var(--差し色の上の字);border-color:transparent}' +
      '.hs-文{white-space:pre-wrap;overflow-wrap:anywhere;font-size:16px;line-height:1.75;margin:0}.hs-数{font-size:12px;text-align:right;opacity:.75;margin-top:4px}.hs-気{font-size:13px;margin:8px 0 0;padding:6px 10px;border-left:4px solid var(--差し色)}' +
      '.hs-絵列{display:flex;gap:8px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 0 10px;padding-bottom:6px}.hs-絵列 canvas{flex:0 0 auto;width:min(68vw,250px);aspect-ratio:4/5;border-radius:8px;scroll-snap-align:start;border:1px solid var(--枠)}' +
      '.hs-押す{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.hs textarea,.hs input[type=text],.hs input[type=time],.hs select{width:100%;box-sizing:border-box;font-size:16px}.hs input[type=time],.hs select{width:auto;min-height:40px;padding:4px 8px;border:1px solid var(--枠);border-radius:8px;background:var(--面);color:var(--文字)}' +
      '.hs-段{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 8px}.hs-帯{padding:10px 12px;border-radius:var(--角);border:2px solid var(--差し色);background:var(--面);color:var(--文字);margin:0 0 12px;font-size:14px;line-height:1.6}.hs .部-見出し{margin:16px 0 8px}';
    document.head.appendChild(st);
  }
  var 台 = 要('div', 'hs', 親), 帯 = 要('div', 'hs-帯', 台), 今 = '下書き', 物 = null, 見本 = false, しぼり = '';
  var 札 = 部.札たち(台, [{ 名: '下書き', 絵: '✏️' }, { 名: '並び', 絵: '⏰' }, { 名: '題材', 絵: '💡' }, { 名: '決め', 絵: '⚙' }], function (n) { 今 = n; 描き直す(); });
  var 場 = 要('div', '', 台);
  function わけ字(e) { var m = String(e && (e.わけ || e.message) || e || ''); return /門がない/.test(m) ? 'これは、いつもの宿（本人確認のある住所）だけで動くよ' : /本人確認/.test(m) ? '本人確認が切れたみたい。宿を開き直してね' : /Failed to fetch|Load failed|NetworkError/i.test(m) ? '電波が届かないみたい' : /Exceeded|rows written/i.test(m) ? '宿の倉の今日の無料の分がいっぱい。朝9時に戻るよ' : m; }
  function 頼む(d) { if (見本) return Promise.reject({ わけ: 'これは見本だから、押しても何も起きないよ' }); return 道具.口.発信(d).then(function (r) { if (r && r.わけ && !r.id) throw r; return r; }); }
  function する(d, ok, b) { if (b) b.disabled = true; return 頼む(d).then(function (r) { if (ok) 道具.知らせ.出す(typeof ok === 'function' ? ok(r) : ok); return 読む(); }, function (e) { if (b) b.disabled = false; 道具.知らせ.出す(わけ字(e)); }); }
  function 読む() { return 道具.口.発信({ 様子: true }).then(function (r) { if (!r || !r.決め) throw r; 見本 = false; 物 = r; 描き直す(); }, function (e) { if (/門がない/.test(String(e && e.message))) { 見本 = true; 物 = 見本の物(); return 描き直す(); } if (!物) { 場.textContent = ''; 部.空(場, わけ字(e)); 部.ボタン(場, { 字: 'もう一度', 絵: '🔄', 押す: 読む }); } else 道具.知らせ.出す(わけ字(e)); }); }
  function 口は(先) { return 物.決め.口 && !物.決め.口の異常 ? 物.決め.口[先] : null; }
  function 日(t) { var d = new Date(t + 9 * 36e5); return (d.getUTCMonth() + 1) + '/' + d.getUTCDate() + '（' + 曜[d.getUTCDay()] + '）' + ('0' + d.getUTCHours()).slice(-2) + ':' + ('0' + d.getUTCMinutes()).slice(-2); }
  function 重さ(文) { var n = 0; Array.from(String(文 || '').replace(/https?:\/\/\S+/g, function () { n += 23; return ''; })).forEach(function (c) { var p = c.codePointAt(0); if (p === 0x200D || p === 0xFE0F) return; n += p <= 0x10FF || (p >= 0x2000 && p <= 0x200D) || (p >= 0x2010 && p <= 0x201F) || (p >= 0x2032 && p <= 0x2037) ? 1 : 2; }); return n; }
  function 次の枠(先) { var 列 = (物.次 && 物.次[先]) || [], n = 物.並び.filter(function (x) { return x.先 === 先; }).length; return 列[n] || 0; }
  function 帯を塗る() {
    var k = 物.決め, 字 = ''; if (見本) 字 = '👀 見本だよ。本物の下書きは、いつもの宿で開いてね'; else if (k.止) 字 = '⏸ 全部止めているよ。⚙ から動かせるよ'; else if (k.口の異常) 字 = '⚠ ' + k.口の異常 + '。直るまで何も出さないよ。⚙ の「つなぐ」を押してね'; else if (!k.狙い && !物.下書き.length) 字 = 'はじめに ⚙ の「束を貼る」で、狙いと下書きを入れてね'; else if (!k.口) 字 = 'まだ X にもインスタにもつながっていないよ。直すのと選ぶのは今でもできるの。出すのは、⚙ でつないでから';
    var 待 = 物.途中.filter(function (x) { return /要確かめ|出ない/.test(x.状); }).length; if (!字 && 待) 字 = '⏰ 並び に、見てほしいものが' + 待 + '本あるよ'; 帯.textContent = 字; 帯.hidden = !字;
  }
  function 描き直す() { if (!物) return; 帯を塗る(); 場.textContent = ''; ({ 下書き: 下書き面, 並び: 並び面, 題材: 題材面, 決め: 決め面 })[今](); }
  // ---------- 1本を見せる
  function 頭を(箱, x, 右) { var h = 要('div', 'hs-頭', 箱); 要('span', 'hs-印 hs-先', h, 先名[x.先] + (口は(x.先) ? ' @' + 口は(x.先).名 : '')); if (x.角) 要('span', 'hs-印', h, x.角); if (右) 要('span', '', h, 右); }
  function 中を(箱, x) {
    var 絵々 = [];
    if (x.先 === 'IG') { var 列 = 要('div', 'hs-絵列', 箱); for (var n = 0; n <= x.中.枚.length; n++) { var c = 要('canvas', '', 列); c.setAttribute('role', 'img'); c.setAttribute('aria-label', n ? x.中.枚[n - 1].頭 + '。' + x.中.枚[n - 1].文 : x.中.表紙); 絵々.push(c); } var 塗 = function () { 絵々.forEach(function (c, i) { window.発信の絵.描く(c, x, i, 口は('IG') ? 口は('IG').名 : ''); }); }; 塗(); 字体を待つ().then(塗); }
    要('p', 'hs-文', 箱, x.中.文); if (x.先 === 'X') 要('div', 'hs-数', 箱, 'あと ' + Math.floor((上限 - 重さ(x.中.文)) / 2) + '字');
    (x.気 || []).forEach(function (t) { 要('div', 'hs-気', 箱, '気になる所: ' + t); }); return 絵々;
  }
  var 待ち字体 = null; function 字体を待つ() { return 待ち字体 || (待ち字体 = Promise.race([Promise.resolve(document.fonts && document.fonts.load ? document.fonts.load('700 64px "Kaisei Decol"', '道具') : 0).then(null, function () { }), new Promise(function (ok) { setTimeout(ok, 4000); })])); }
  function 直す欄(箱, x) {
    箱.textContent = ''; 頭を(箱, x); var 欄 = {}, 数 = null;
    if (x.先 === 'IG') { 欄.表紙 = 部.欄(箱, { 字: '表紙（18字くらいまで）', 値: x.中.表紙 }); 欄.枚 = x.中.枚.map(function (y, i) { return { 頭: 部.欄(箱, { 字: (i + 1) + '枚目の見出し', 値: y.頭 }), 文: 部.欄(箱, { 字: (i + 1) + '枚目の文', 複数: true, 値: y.文 }) }; }); }
    欄.文 = 部.欄(箱, { 字: x.先 === 'X' ? 'X の文' : 'インスタの文', 複数: true, 値: x.中.文 }); 欄.文.rows = x.先 === 'X' ? 7 : 12;
    if (x.先 === 'X') { 数 = 要('div', 'hs-数', 箱); var 数える = function () { var あ = Math.floor((上限 - 重さ(欄.文.value)) / 2); 数.textContent = あ < 0 ? -あ + '字 長いよ' : 'あと ' + あ + '字'; }; 欄.文.addEventListener('input', 数える); 数える(); }
    var 押 = 要('div', 'hs-押す', 箱); 部.ボタン(押, { 絵: '💾', 字: '直したのをしまう', 形: '送る', 押す: function (ev) { var 中 = x.先 === 'X' ? { 文: 欄.文.value } : { 表紙: 欄.表紙.value, 枚: 欄.枚.map(function (y) { return { 頭: y.頭.value, 文: y.文.value }; }), 文: 欄.文.value }; する({ 直す: { id: x.id, 中: 中 } }, 'しまったよ。次に書く時の手本にもするね', ev && ev.currentTarget); } }); 部.ボタン(押, { 字: 'やめる', 押す: 描き直す });
  }
  // ---------- ✏️ 下書き
  function 下書き面() {
    var 押 = 要('div', 'hs-段', 場); [['', '全部'], ['X', 'X'], ['IG', 'インスタ']].forEach(function (s) { var b = 部.ボタン(押, { 字: s[1] + ' ' + 物.下書き.filter(function (x) { return !s[0] || x.先 === s[0]; }).length, 形: '小', 押す: function () { しぼり = s[0]; 描き直す(); } }); b.setAttribute('aria-pressed', String(しぼり === s[0])); });
    部.ボタン(押, { 絵: '🎲', 字: '今すぐ1本書く', 形: '小', 押す: function (ev) { 書かせる({ 先: しぼり || 'X' }, ev && ev.currentTarget); } });
    var 列 = 物.下書き.filter(function (x) { return !しぼり || x.先 === しぼり; }); if (!列.length) 部.空(場, 'いま見る下書きはないよ。朝9時すぎに、題材から自動で足しておくね');
    列.forEach(function (x) {
      var c = 要('div', 'hs-札', 場), 先 = 口は(x.先), 枠 = 次の枠(x.先), 出せる = !見本 && 先 && 枠 && (x.先 !== 'X' || 重さ(x.中.文) <= 上限); 頭を(c, x); if (x.わけ) 要('div', 'hs-気', c, x.わけ); var 絵々 = 中を(c, x), 押 = 要('div', 'hs-押す', c);
      var b = 部.ボタン(押, { 絵: '✅', 字: 先 && 枠 ? 先名[x.先] + ' @' + 先.名 + ' に出す（' + 日(枠) + '）' : 先 ? '出す時間がまだないよ（⚙）' : 'つないだら出せるよ', 形: '送る', 押す: function () { 出す(x, 絵々, b); } }); b.disabled = !出せる;
      部.ボタン(押, { 絵: '✏', 字: '直す', 押す: function () { 直す欄(c, x); } });
      if (x.題) 部.ボタン(押, { 絵: '🎲', 字: '別の言い方', 押す: function (ev) { 書かせる({ 先: x.先, 題材: x.題 }, ev && ev.currentTarget); } });
      部.ボタン(押, { 絵: '🗑', 字: 'いらない', 押す: function (ev) { する({ 捨てる: x.id }, 'しまったよ。⏰ 並び のいちばん下から戻せるよ', ev && ev.currentTarget); } });
    });
  }
  function 書かせる(d, b) { if (b) b.disabled = true; 道具.知らせ.出す('書いているよ…（1分くらいまで）'); 頼む({ 作る: d }).then(function () { 道具.知らせ.出す('新しい下書きができたよ'); 読む(); }, function (e) { if (b) b.disabled = false; 道具.知らせ.出す(わけ字(e)); }); }
  function 出す(x, 絵々, b) { // 画面に見えている物を、そのまま渡す
    if (b.disabled) return; var 枠 = 次の枠(x.先), 絵 = [];
    try { 絵 = 絵々.map(function (c) { return c.toDataURL('image/jpeg', 0.9); }); } catch (e) { return 道具.知らせ.出す('絵を作れなかったよ'); }
    する({ 出す: { id: x.id, 中: x.中, 口: 口は(x.先).id, 絵: 絵 } }, function () { return '並べたよ。' + 日(枠) + ' に ' + 先名[x.先] + ' へ出るよ'; }, b);
  }
  // ---------- ⏰ 並び
  function 並び面() {
    var 状字 = { 渡し中: '渡しているところ', 渡した: '予約ずみ', 出ない: '出なかった', 要確かめ: '出たか分からない' };
    物.途中.forEach(function (x) {
      var c = 要('div', 'hs-札', 場); 頭を(c, x, 状字[x.状] + (x.出る ? '・' + 日(x.出る) : '')); 要('p', 'hs-文', c, (x.中.表紙 ? x.中.表紙 + '\n' : '') + x.中.文.slice(0, 120)); if (x.わけ) 要('div', 'hs-気', c, x.わけ); var 押 = 要('div', 'hs-押す', c);
      if (x.状 === '要確かめ') { 要('div', '', c, 先名[x.先] + ' を見て、出ていたかを教えてね'); 部.ボタン(押, { 字: '出ていた', 押す: function (ev) { する({ 確かめた: x.id, 出ていた: true }, '出た、にしたよ', ev && ev.currentTarget); } }); 部.ボタン(押, { 字: '出ていなかった', 押す: function (ev) { する({ 確かめた: x.id, 出ていた: false }, '下書きに戻したよ', ev && ev.currentTarget); } }); }
      if (x.状 === '出ない') { 部.ボタン(押, { 絵: '✏', 字: '下書きに戻す', 押す: function (ev) { する({ 戻す: x.id }, '下書きに戻したよ', ev && ev.currentTarget); } }); 部.ボタン(押, { 絵: '🗑', 字: 'いらない', 押す: function (ev) { する({ 捨てる: x.id }, 'しまったよ', ev && ev.currentTarget); } }); }
    });
    部.見出し(場, 'これから出るもの'); if (!物.並び.length) 部.空(場, 'まだないよ。✏️ 下書き で「出す」を押すと、ここに並ぶよ'); var 番 = { X: 0, IG: 0 };
    物.並び.forEach(function (x) {
      var 枠 = ((物.次 || {})[x.先] || [])[番[x.先]++], c = 要('div', 'hs-札', 場); 頭を(c, x, 枠 ? 日(枠) : '時間がまだ'); 中を(c, x); var 押 = 要('div', 'hs-押す', c);
      部.ボタン(押, { 字: '⬆ 先に', 形: '小', 押す: function (ev) { する({ 順: x.id, 上: true }, '', ev && ev.currentTarget); } }); 部.ボタン(押, { 字: '⬇ 後に', 形: '小', 押す: function (ev) { する({ 順: x.id }, '', ev && ev.currentTarget); } }); 部.ボタン(押, { 字: '出すのをやめる', 形: '小', 押す: function (ev) { する({ やめる: x.id }, '下書きに戻したよ', ev && ev.currentTarget); } });
    });
    部.見出し(場, '出たもの'); if (!物.出た.length) 部.空(場, 'まだないよ'); 物.出た.forEach(function (x) { var c = 要('div', 'hs-札', 場); 頭を(c, x, x.出る ? 日(x.出る) : ''); 要('p', 'hs-文', c, (x.中.表紙 ? x.中.表紙 + '\n' : '') + x.中.文); if (/^https:\/\//.test(x.リンク)) { var a = 要('a', '', c, '出たものを見る'); a.href = x.リンク; a.target = '_blank'; a.rel = 'noopener noreferrer'; } });
    if (物.捨てた && 物.捨てた.length) { 部.見出し(場, 'いらないにしたもの（30日で消える）'); 物.捨てた.forEach(function (x) { var c = 要('div', 'hs-札', 場); 頭を(c, x); 要('p', 'hs-文', c, (x.中.表紙 ? x.中.表紙 + '\n' : '') + x.中.文.slice(0, 80)); 部.ボタン(要('div', 'hs-押す', c), { 字: '戻す', 形: '小', 押す: function (ev) { する({ 戻す: x.id }, '下書きに戻したよ', ev && ev.currentTarget); } }); }); }
  }
  // ---------- 💡 題材
  function 題材面() {
    var c = 要('div', 'hs-札', 場), 欄 = 部.欄(c, { 字: '作った時にあったことを1つ（自分の言葉で、2文くらい）', 複数: true, 印: '例: 色を選べるようにしたら、毎日開くのが少し楽しみになった' }), 段 = 要('div', 'hs-段', c), 選 = 要('select', '', 段); 選.setAttribute('aria-label', '角度'); Object.keys(window.発信の絵.色々).forEach(function (k) { var o = 要('option', '', 選, k); o.value = k; });
    部.ボタン(段, { 絵: '➕', 字: '題材に足す', 形: '送る', 押す: function (ev) { する({ 題材: { 事実: 欄.value, 角: 選.value } }, '足したよ。次の朝の下書きに使うね', ev && ev.currentTarget); } });
    部.様子(場, '書いてあることだけを使って文にするよ。仕事の相手や勤め先のことは書かないでね');
    物.題材.slice().reverse().forEach(function (x) { var k = 要('div', 'hs-札', 場), h = 要('div', 'hs-頭', k); 要('b', '', h, x.題); 要('span', 'hs-印', h, x.角); if (x.元 === '宿の話') 要('span', 'hs-印', h, '宿の話から'); if (x.X || x.IG) 要('span', '', h, (x.X ? 'X ' : '') + (x.IG ? 'インスタ ' : '') + 'で使った'); 要('p', 'hs-文', k, x.事実); var 押 = 要('div', 'hs-押す', k); 部.ボタン(押, { 絵: '🎲', 字: 'X を書く', 形: '小', 押す: function (ev) { 書かせる({ 先: 'X', 題材: x.id }, ev && ev.currentTarget); } }); 部.ボタン(押, { 絵: '🎲', 字: 'インスタを書く', 形: '小', 押す: function (ev) { 書かせる({ 先: 'IG', 題材: x.id }, ev && ev.currentTarget); } }); 部.ボタン(押, { 絵: '🗑', 字: '消す', 形: '小', 押す: function (ev) { する({ 題材を消す: x.id }, '消したよ', ev && ev.currentTarget); } }); });
  }
  // ---------- ⚙ 決め
  function 決め面() {
    var k = 物.決め; 部.見出し(場, 'つながり'); var c = 要('div', 'hs-札', 場); ['X', 'IG'].forEach(function (s) { 要('div', '', c, 先名[s] + ': ' + (k.口 && k.口[s] ? '@' + k.口[s].名 : 'まだ')); }); if (!物.鍵あり) 要('div', 'hs-気', c, 'Buffer の鍵がまだ入っていないよ'); var 押 = 要('div', 'hs-押す', c), 多 = 要('div', '', c);
    部.ボタン(押, { 絵: '🔌', 字: 'つなぐ', 形: '送る', 押す: function (ev) { つなぐ(true, 多, ev && ev.currentTarget); } });
    部.見出し(場, '出す曜日と時間'); var t = 要('div', 'hs-札', 場), 予 = JSON.parse(JSON.stringify(k.予定)); var 描 = function () {
      t.textContent = ''; ['X', 'IG'].forEach(function (s) { 要('b', '', t, 先名[s]); (予[s] || []).forEach(function (w, i) { var d = 要('div', 'hs-段', t), a = 要('select', '', d), b = 要('input', '', d); a.setAttribute('aria-label', 先名[s] + 'の曜日'); 曜.forEach(function (n, j) { var o = 要('option', '', a, n + '曜'); o.value = j; }); a.value = w[0]; a.onchange = function () { w[0] = +a.value; }; b.type = 'time'; b.value = w[1]; b.setAttribute('aria-label', 先名[s] + 'の時間'); b.onchange = function () { w[1] = b.value; }; 部.ボタン(d, { 字: '外す', 形: '小', 押す: function () { 予[s].splice(i, 1); 描(); } }); }); 部.ボタン(要('div', 'hs-段', t), { 絵: '➕', 字: 先名[s] + 'の時間を足す', 形: '小', 押す: function () { (予[s] = 予[s] || []).push([1, '20:00']); 描(); } }); });
      部.ボタン(要('div', 'hs-押す', t), { 絵: '💾', 字: 'この時間にする', 形: '送る', 押す: function (ev) { する({ 予定: 予 }, '変えたよ', ev && ev.currentTarget); } }); }; 描();
    部.見出し(場, '動き'); var m = 要('div', 'hs-札', 場); 部.スイッチ(m, { 字: '毎朝、下書きを自動で足す', 値: !!k.自動, 変わる: function (v) { する({ 自動: v }, v ? '足すようにしたよ' : '足すのをやめたよ'); } }); 部.スイッチ(m, { 字: '⏸ 出すのを全部止める', 値: !!k.止, 変わる: function (v) { する({ 止める: v }, v ? '全部止めたよ' : '動かしたよ'); } }); if (k.記録) 要('div', 'hs-数', m, '前の朝: ' + k.記録);
    部.見出し(場, '狙い（書く AI がいつも読む）'); var n = 要('div', 'hs-札', 場), 狙 = 部.欄(n, { 字: 'だれに・何を・どんな調子で', 複数: true, 値: k.狙い }); 狙.rows = 8; 部.ボタン(要('div', 'hs-押す', n), { 絵: '💾', 字: 'しまう', 押す: function (ev) { する({ 狙い: 狙.value }, 'しまったよ', ev && ev.currentTarget); } });
    部.見出し(場, '束を貼る'); var z = 要('div', 'hs-札', 場), 束 = 部.欄(z, { 字: 'もらった束を、そのまま貼る', 複数: true }); 部.ボタン(要('div', 'hs-押す', z), { 絵: '📥', 字: '入れる', 押す: function (ev) { する({ 束: 束.value }, function (r) { return '下書き' + r.下書き + '本と、題材' + r.題材 + '個を入れたよ'; }, ev && ev.currentTarget); } });
  }
  function つなぐ(d, 多, b) {
    if (b) b.disabled = true; 頼む({ つなぐ: d }).then(function (r) {
      var 残 = Object.keys(r.多 || {}); if (残.length) { if (b) b.disabled = false; 多.textContent = ''; 残.forEach(function (s) { 要('div', '', 多, 先名[s] + ' が2つ以上あるよ。どれに出す？'); var g = 要('div', 'hs-押す', 多); r.多[s].forEach(function (x) { 部.ボタン(g, { 字: '@' + x.名, 押す: function (ev) { var o = {}; o[s] = x.id; つなぐ(o, 多, ev && ev.currentTarget); } }); }); }); return; }
      道具.知らせ.出す(Object.keys(r.口).length ? 'つながったよ: ' + Object.keys(r.口).map(function (s) { return 先名[s] + ' @' + r.口[s].名; }).join('・') + ((r.切れ || []).length ? '（' + r.切れ.map(function (s) { return 先名[s]; }).join('と') + 'は切れているよ。Buffer でつなぎ直してね）' : '') : 'Buffer に、X もインスタもまだつながっていないみたい'); 読む();
    }, function (e) { if (b) b.disabled = false; 道具.知らせ.出す(わけ字(e)); });
  }
  function 見本の物() { var 今 = Date.now(), x = function (id, 先, 角, 中) { return { id: id, 先: 先, 状: '下書き', 角: 角, 中: 中, 気: [], 題: 0 }; }; return { 今: 今, 鍵あり: false, 決め: { 予定: { X: [[2, '20:00']], IG: [[0, '20:00']] }, 口: null, 狙い: '見本', 自動: true, 止: false }, 次: { X: [], IG: [] }, 並び: [], 途中: [], 出た: [], 捨てた: [], 題材: [{ id: 1, 題: '見本の題材', 事実: 'ボタンの形をそろえた。', 角: '現場×道具' }], 下書き: [x(1, 'X', '失敗談', { 文: '見本の文だよ。\nここに下書きが並ぶよ。' })].concat(Object.keys(window.発信の絵.色々).map(function (k, i) { return x(10 + i, 'IG', k, { 表紙: '押す所は、1つでいい', 枚: [{ 頭: 'ボタンを減らす', 文: '使う人が迷わないように、いちばん使う所だけを残しました。' }, { 頭: '動画を入れる', 文: '説明する人がいなくても、画面の中で使い方が分かる形にします。' }], 文: '見本の文だよ。' }); })) }; }
  札.選ぶ('下書き');
  return { 見えた: function () { if (!物) { 場.textContent = ''; 部.様子(場, '読んでいるよ…'); } 読む(); } };
};
