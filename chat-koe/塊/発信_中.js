// 発信の画面の中身（版2）2026-12-23 セツナ。塊/発信.js が、窓を初めて開いた時に読む
//  版2（12-23 けんじ「AIとの日常を発信する感じでXでやろう」「簡略化して、どんな手順で投稿する感じになるか」）: 1週間分が全文で並び、いらないものを外して「まとめてOK」1回。ふだんは X だけ
//  📅 今週の分 … 1日1〜5本（⚙ で決める）の7日分。直す・あとに回す・いらない → まとめてOK。下に、その先にためている分
//  ✍ 書く … 思いついた時に自分で書いて出す（手動。案は頼んだ時だけ）。📈 伸び … 表示・反応・フォロワーと、何が伸びたか（12-28）
//  （01-01 完成図の4番）作業場の窓の中の部屋に。下の札は 書く・今週・並び・伸び・売る、⋯ に サイト・好み・決め。今週 と 並び は別の面、今週の札は小さく（文を押すと全文）、まとめてOK は 札のすぐ上
//  ⏰ 並び … OK したものが、いつ出るか。やめる・上へ・下へ・出たもの
//  ⚙ 決め … つなぐ（鍵を貼る）・時間・全部止める。ふだん触らない分は「くわしい決め」にたたむ
// 決まり: 押した時に画面に見えている 文・絵・出す先 を、そのまま門へ渡す（門が同じ物かを確かめる）。1つでもちがえば1本も並ばない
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
window.発信の中 = function (道具, 親, 外) {
  var 部 = 道具.部品, 上限 = 280, 曜 = ['日', '月', '火', '水', '木', '金', '土'], 先名 = { X: 'X', IG: 'インスタ' };
  function 要(t, c, 親, 字) { var e = document.createElement(t); if (c) e.className = c; if (字 != null) e.textContent = 字; if (親) 親.appendChild(e); return e; }
  if (!document.getElementById('hs-形')) {
    var st = 要('style'); st.id = 'hs-形';
    st.textContent = '.hs-巻{flex:1 1 0;min-height:0;overflow:auto;padding:12px 12px 20px;box-sizing:border-box}.hs-下{flex:none;padding:6px;border-top:1px solid var(--枠);background:var(--面)}.hs-下>.hs-決{padding:0 0 6px}.hs-下>.hs-決:empty{display:none}.hs{max-width:680px;margin:0 auto}.hs [hidden]{display:none!important}.hs-札{border:1px solid var(--枠);border-radius:var(--角);background:var(--面);color:var(--文字);padding:12px;margin:0 0 12px}' +
      '.hs-頭{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:13px;margin-bottom:8px}.hs-印{border:1px solid var(--枠);border-radius:999px;padding:2px 10px}.hs-先{font-weight:700;background:var(--差し色);color:var(--差し色の上の字);border-color:transparent}' +
      '.hs-文{white-space:pre-wrap;overflow-wrap:anywhere;font-size:16px;line-height:1.75;margin:0}.hs-数{font-size:12px;text-align:right;opacity:.75;margin-top:4px}.hs-気{font-size:13px;margin:8px 0 0;padding:6px 10px;border-left:4px solid var(--差し色)}' +
      '.hs-絵列{display:flex;gap:8px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 0 10px;padding-bottom:6px}.hs-絵列 canvas{flex:0 0 auto;width:min(68vw,250px);aspect-ratio:4/5;border-radius:8px;scroll-snap-align:start;border:1px solid var(--枠)}' +
      '.hs-押す{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.hs textarea,.hs input[type=text],.hs input[type=time],.hs select{width:100%;box-sizing:border-box;font-size:16px}.hs input[type=time],.hs select{width:auto;min-height:40px;padding:4px 8px;border:1px solid var(--枠);border-radius:8px;background:var(--面);color:var(--文字)}' +
      '.hs-本,.hs-週本{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin:0 0 12px}.hs-週本{grid-template-columns:repeat(4,1fr)}.hs-本>.部-ボ,.hs-週本>.部-ボ{min-width:0;min-height:44px;justify-content:center}.hs-下 .ボ列-ボ[aria-pressed=true]{border:2px solid #e0457b;font-weight:700}.hs-本>.部-ボ[aria-pressed=true],.hs-週本>.部-ボ[aria-pressed=true]{background:var(--差し色);color:var(--面);border-color:var(--差し色);font-weight:700}.hs-小{margin:4px 0 0;font-size:13px;line-height:1.6}.hs-段{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 8px}.hs-帯:empty{display:none}.hs-帯{padding:10px 12px;border-radius:var(--角);border:2px solid var(--差し色);background:var(--面);color:var(--文字);margin:0 0 12px;font-size:14px;line-height:1.6}.hs .部-見出し{margin:16px 0 8px}' +
      '.hs-小札 .hs-文{cursor:pointer}.hs-小札[data-開="0"] .hs-文{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden}.hs-小札[data-開="0"] .hs-写{display:inline-block;width:54px;height:54px;object-fit:cover;margin:8px 6px 0 0}.hs-小札[data-開="0"] .hs-数{display:none}.hs-小札 .hs-押す{margin-top:8px}' +
      '.hs-日{font-weight:700;font-size:15px}.hs-写{display:block;max-width:100%;max-height:70vh;margin:10px auto 0;border-radius:8px;border:1px solid var(--枠)}.hs-決{padding:10px 0}.hs-決 button{width:100%;min-height:52px;font-size:16px}.hs details{margin:16px 0}.hs summary{cursor:pointer;padding:10px 0;font-weight:700;min-height:28px}.hs a{color:inherit;text-decoration:underline}.hs-順{margin:0 0 8px;padding-left:1.4em;line-height:1.9;font-size:15px}.hs-量{display:grid;grid-template-columns:5.5em 1fr 3em 3em;gap:8px;align-items:center;margin-top:8px;font-size:14px}.hs-棒{height:12px;border-radius:99px;background:var(--差し色2);overflow:hidden}.hs-棒>i{display:block;height:100%;background:var(--差し色)}.hs-好{display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--枠)}.hs-好>span{flex:1;min-width:0;overflow-wrap:anywhere;line-height:1.5}.hs-好>small{flex:none;opacity:.75}.hs-前{opacity:.7}';
    document.head.appendChild(st);
  }
  var 巻箱 = 要('div', 'hs-巻', 親), 台 = 要('div', 'hs', 巻箱), 帯 = 要('div', 'hs-帯', 台), 今 = '今週', 物 = null, 見本 = false, 順 = [], 絵々の = {}, 箱見た = 0;
  var 覚 = 道具.しまう, 奥の = {}; // ✍ 書く（置き場は 作業場の「Xに書く」）・📈 伸び・🛒 売る（塊/発信_売る.js）の中身は、札を初めて開いた時に読む（塊/発信_書く.js・塊/発信_伸び.js）
  // 出しておくのは 書く・今週・並び・伸び・売る の5つ（幅が足りなければ 後ろから ⋯ へ）。サイト・好み・決め は ⋯ の中（選んでいる間は ⋯ を開いたまま）。✍ 書く は 隣の部屋（部屋/書く）へ移るだけ
  var 面々 = [['書く', '✍'], ['今週', '📅'], ['並び', '⏰'], ['伸び', '📈'], ['売る', '🛒'], ['サイト', '🌐', 1], ['好み', '📖', 1], ['決め', '⚙', 1]], 札 = window.ボタンの列.作る(札の並び(), { 名: '発信の面', 多くて: 5 }), 下 = 要('div', 'hs-下', 親), 決所 = 要('div', 'hs-決', 下); 下.appendChild(札.箱);
  function 札の並び() { return 面々.map(function (x) { return { id: x[0], 字: x[0], 絵: x[1], 印: 今 === x[0], 奥: !!x[2], 続けて: !!x[2], 押す: function () { 選ぶ(x[0]); } }; }); }
  function 選ぶ(n) { if (n === '書く') return 外.開く('部屋/書く'); if (n !== 今) 巻箱.scrollTop = 0; 今 = n; 札.塗る(札の並び()); 札.開く(面々.some(function (x) { return x[0] === n && x[2]; })); if (![].some.call(札.箱.querySelectorAll('.ボ列-ボ'), function (b) { return b.offsetParent && b.textContent.indexOf(n) >= 0; })) 札.開く(true); /* 細くて ⋯ に入った札を選んだ時も、選んだ印が見えるように */ 描き直す(true); }
  var 場 = 要('div', '', 台);
  function わけ字(e) { var m = String(e && (e.わけ || e.message) || e || ''); return /門がない/.test(m) ? 'これは、いつもの宿（本人確認のある住所）だけで動くよ' : /本人確認/.test(m) ? '本人確認が切れたみたい。宿を開き直してね' : /Failed to fetch|Load failed|NetworkError/i.test(m) ? '電波が届かないみたい' : /Exceeded|rows written/i.test(m) ? '宿の倉の今日の無料の分がいっぱい。朝9時に戻るよ' : m; }
  function 頼む(d) { if (見本) return Promise.reject({ わけ: 'これは見本だから、押しても何も起きないよ' }); return 道具.口.発信(d).then(function (r) { if (r && r.わけ && !r.id) throw r; return r; }); }
  function する(d, ok, b) { if (b) b.disabled = true; return 頼む(d).then(function (r) { if (ok) 道具.知らせ.出す(typeof ok === 'function' ? ok(r) : ok); return 読む(); }, function (e) { if (b) b.disabled = false; 道具.知らせ.出す(わけ字(e)); }); }
  var 読めず = ''; function だめ面() { 描いた面 = ''; 場.textContent = 決所.textContent = ''; 部.空(場, 読めず); 部.ボタン(場, { 字: 'もう一度', 絵: '🔄', 押す: 読む }); } // 発信の門が読めなくても、🌐 サイト は開ける
  function 読む() { return 道具.口.発信({ 様子: true }).then(function (r) { if (!r || !r.決め) throw r; 見本 = false; 物 = r; 描き直す(); }, function (e) { if (/門がない/.test(String(e && e.message))) { 見本 = true; 物 = 見本の物(); return 描き直す(); } if (!物) { 読めず = わけ字(e); if (今 !== 'サイト') だめ面(); } else 道具.知らせ.出す(わけ字(e)); }); }
  function 口は(先) { return 物.決め.口 && !物.決め.口の異常 ? 物.決め.口[先] : null; }
  function 日(t) { var d = new Date(t + 9 * 36e5); return (d.getUTCMonth() + 1) + '/' + d.getUTCDate() + '（' + 曜[d.getUTCDay()] + '）' + ('0' + d.getUTCHours()).slice(-2) + ':' + ('0' + d.getUTCMinutes()).slice(-2); }
  var 重さ = window.Xの重さ; // 数え方は 塊/共有.js に1つ（共有の板と同じ）
  function 並び数(先) { return 物.並び.filter(function (x) { return x.先 === 先 && !x.絵待ち; }).length; }
  function 次の枠(先) { var 列 = (物.次 && 物.次[先]) || [], n = 並び数(先); return 列[n] || 0; }
  function 帯を塗る() {
    var k = 物.決め, 字 = ''; if (見本) 字 = '👀 見本だよ。本物の下書きは、いつもの宿で開いてね'; else if (k.止) 字 = '⏸ 全部止めているよ。⋯ の ⚙ 決め から動かせるよ'; else if (k.口の異常) 字 = '⚠ ' + k.口の異常 + '。直るまで何も出さないよ。⋯ の ⚙ 決め の「つなぐ」を押してね'; else if (!k.口) 字 = 'まだ X につながっていないよ。読むのと直すのは今でもできるの。出すのは、⋯ の ⚙ 決め でつないでから';
    var 待 = 物.途中.filter(function (x) { return /要確かめ|出ない/.test(x.状); }).length; if (!字 && 待) 字 = '⏰ 並び に、見てほしいものが' + 待 + '本あるよ'; 帯.textContent = 字; 帯.hidden = !字;
  }
  var 描いた面 = '', 高針 = 0; function 描き直す(押した) { // 同じ面を描き直す時は、見ていた所から動かさない（絵が出そろうまで 高さを残しておく）
    if (!物 && 今 !== 'サイト') { if (読めず) だめ面(); return; } if (物) 帯を塗る(); if (描いた面 === 今 && 奥か(今) && 押した !== true) return; /* 書いている途中の面は、読み直しで作りかえない */ if (描いた面 === 今) { 場.style.minHeight = 場.offsetHeight + 'px'; clearTimeout(高針); 高針 = setTimeout(function () { 場.style.minHeight = ''; }, 1500); } else 場.style.minHeight = ''; 描いた面 = 今; 場.textContent = ''; 決所.textContent = ''; ({ 今週: 今週面, 並び: 並び面, サイト: サイト面, 好み: 好み面, 決め: 決め面, 伸び: 奥の面, 売る: 奥の面 })[今](); }
  function 奥か(n) { return n === '伸び' || n === '売る' || n === 'サイト'; }
  // 🌐 公開しているサイト。ここは見るだけ（中身・並べ方は 塊/作業場の入口.js の1か所。写しは作らない）
  function サイト面() {
    var 箱 = 要('div', '', 場); 部.様子(箱, '出しているよ…'); window.作業場のサイト(箱, { 開く: function () { 外.開く('組/サイト'); } }).then(null, function () { if (!箱.isConnected) return; 箱.textContent = ''; 部.空(箱, '読みこめなかったよ'); 部.ボタン(箱, { 絵: '🔄', 字: 'もう一度', 押す: function () { 描き直す(true); } }); });
  }
  function 移る(n) { if (n === '書く') return 外.開く('部屋/書く'); 外.窓へ(); 選ぶ(n === '今週' ? '今週' : '並び'); }
  function 奥を(名) {
    if (奥の[名]) return Promise.resolve(奥の[名]);
    return (名 === '書く' ? 後読み係.読む('塊/発信_書く.js', '発信の書く') : 名 === '売る' ? 後読み係.みな(['塊/ボタンの列.js', '塊/売り物の検め.js', '塊/売り物.js', ['塊/発信_売る.js', '発信の売る']]).then(function (l) { return l[3]; }) : 後読み係.みな(['塊/数の形.js', '塊/線の絵.js', ['塊/発信_伸び.js', '発信の伸び']]).then(function (l) { return l[2]; })).then(function (作る) { return 奥の[名] = 奥の[名] || 作る({ 道具: 道具, 要: 要, 部: 部, 頼む: 頼む, わけ字: わけ字, 重さ: 重さ, 日: 日, 読む: 読む, 移る: 移る }); });
  }
  function 奥の面() {
    var 名 = 今, 箱 = 要('div', '', 場); if (奥の[名]) return 奥の[名].描く(箱); 部.様子(箱, '出しているよ…');
    奥を(名).then(function () { if (今 === 名 && 箱.isConnected) 奥の[名].描く(箱); }, function () { if (今 !== 名) return; 箱.textContent = ''; 部.空(箱, '読みこめなかったよ'); 部.ボタン(箱, { 絵: '🔄', 字: 'もう一度', 押す: function () { 描き直す(true); } }); });
  }
  function たたみ(親, 字, 開く) { var d = 要('details', '', 親); 要('summary', '', d, 字); d.open = !!開く; return d; }
  function 使う(先) { return (物.決め.使う || ['X']).indexOf(先) >= 0; }
  // ---------- 1本を見せる
  function 角の名(k) { return k === 'お外様スレ' && window.お外様の形 && window.お外様の形.表の名 || k; }
  function 頭を(箱, x, 右) { var h = 要('div', 'hs-頭', 箱); 要('span', 'hs-印 hs-先', h, 先名[x.先] + (口は(x.先) ? ' @' + 口は(x.先).名 : '')); if (x.角) 要('span', 'hs-印', h, 角の名(x.角)); if (右) 要('span', '', h, 右); }
  function 中を(箱, x) {
    var 絵々 = [];
    if (x.先 === 'IG') { var 列 = 要('div', 'hs-絵列', 箱); for (var n = 0; n <= x.中.枚.length; n++) { var c = 要('canvas', '', 列); c.setAttribute('role', 'img'); c.setAttribute('aria-label', n ? x.中.枚[n - 1].頭 + '。' + x.中.枚[n - 1].文 : x.中.表紙); 絵々.push(c); } var 塗 = function () { 絵々.forEach(function (c, i) { window.発信の絵.描く(c, x, i, 口は('IG') ? 口は('IG').名 : ''); }); }; 塗(); 字体を待つ().then(塗); }
    要('p', 'hs-文', 箱, x.中.文); if (x.先 === 'X' && x.中.絵) 付いた絵(箱, x); if (x.中.場面) 要('div', 'hs-数', 箱, '🎨 「' + x.中.場面.題 + '」の絵を描いているよ'); if (x.先 === 'X') 要('div', 'hs-数', 箱, 'あと ' + Math.floor((上限 - 重さ(x.中.文)) / 2) + '字');
    if (x.絵待ち) 要('div', 'hs-気', 箱, '🖼 漫画の絵がまだ付いていないよ。付くまで、X には出ないの'); (x.気 || []).forEach(function (t) { 要('div', 'hs-気', 箱, '気になる所: ' + t); }); return 絵々;
  }
  // 付いてきた絵（一場面・4コマ）。門から1回だけ読む。出るまでは まとめてOK を押せない
  function 付いた絵(箱, x) {
    var 場 = 要('div', '', 箱), 鍵 = x.id + ':' + x.中.絵.map(function (q) { return q.印; }).join(); function 出す(e) { 場.textContent = ''; x.中.絵.forEach(function (q, i) { if (!/^data:image\/jpeg;base64,/.test(e[i] || '')) { 要('div', 'hs-気', 場, '絵が読めなかったよ'); return; } var m = 要('img', 'hs-写', 場); m.alt = q.替 || ''; m.src = e[i]; }); }
    if (絵々の[鍵]) return 出す(絵々の[鍵]); 要('div', 'hs-数', 場, '絵を出しているよ…');
    (見本 ? Promise.resolve({ 絵: [見本の絵()] }) : 頼む({ 絵を見る: x.id })).then(function (r) { 絵々の[鍵] = r.絵 || []; 出す(絵々の[鍵]); }, function (e) { 場.textContent = ''; 要('div', 'hs-気', 場, '絵が読めなかったよ（' + わけ字(e) + '）'); });
  }
  function 絵が出た(x) { if (x.中.場面 || x.絵待ち) return false; if (!x.中.絵) return true; var e = 絵々の[x.id + ':' + x.中.絵.map(function (q) { return q.印; }).join()]; return !!(e && x.中.絵.every(function (q, i) { return e[i]; })); }
  var 待ち字体 = null; function 字体を待つ() { return 待ち字体 || (待ち字体 = Promise.race([Promise.resolve(document.fonts && document.fonts.load ? document.fonts.load('700 64px "Kaisei Decol"', '道具') : 0).then(null, function () { }), new Promise(function (ok) { setTimeout(ok, 4000); })])); }
  // X の文と漫画と画像は、この窓の中に重なる編集で直す（塊/発信.js の 直す）。戻ると、直した形が同じ場所に入っている
  function 予定(id) { // その1本が いつ出るか（編集のいちばん上に出す）
    if (!物) return ''; var 並 = 物.並び.filter(function (x) { return x.id === id; })[0]; if (並) return '⏰ OKずみ。' + (並.出る ? 日(並.出る) + ' に出るよ。' : '') + '直すとOKが外れるよ'; var i = Xの列().findIndex(function (x) { return x.id === id; }), 枠 = (物.次 && 物.次.X || []).slice(並び数('X'))[i]; return i < 0 ? '' : '📅 ' + (i + 1) + '本目' + (i < 週の本() && 枠 ? '・' + 日(枠) + ' に出る予定' : '・まだ先の分');
  }
  function 直しへ(x) { if (見本) return 道具.知らせ.出す('見本だから直せないよ。いつもの宿で開いてね'); 外.直す(x.id); }
  function 直す欄(箱, x) { // インスタの分だけ
    箱.textContent = ''; 頭を(箱, x); var 欄 = {};
    欄.表紙 = 部.欄(箱, { 字: '表紙（18字くらいまで）', 値: x.中.表紙 }); 欄.枚 = x.中.枚.map(function (y, i) { return { 頭: 部.欄(箱, { 字: (i + 1) + '枚目の見出し', 値: y.頭 }), 文: 部.欄(箱, { 字: (i + 1) + '枚目の文', 複数: true, 値: y.文 }) }; });
    欄.文 = 部.欄(箱, { 字: 'インスタの文', 複数: true, 値: x.中.文 }); 欄.文.rows = 12;
    var 押 = 要('div', 'hs-押す', 箱); 部.ボタン(押, { 絵: '💾', 字: '直したのをしまう', 形: '送る', 押す: function (ev) { する({ 直す: { id: x.id, 中: { 表紙: 欄.表紙.value, 枚: 欄.枚.map(function (y) { return { 頭: y.頭.value, 文: y.文.value }; }), 文: 欄.文.value } } }, 'しまったよ', ev && ev.currentTarget); } }); 部.ボタン(押, { 字: 'やめる', 押す: 描き直す });
  }
  // ---------- 📅 今週の分（X を7日分まとめて）
  function Xの列() { var 列 = 物.下書き.filter(function (x) { return x.先 === 'X' && !x.絵待ち; }); 順.forEach(function (o) { var i = 列.findIndex(function (x) { return x.id === o.id; }); if (i < 0) return; var x = 列.splice(i, 1)[0]; if (o.先に) 列.unshift(x); else 列.push(x); }); return 列; }
  function 短い日(t) { return 日(t).replace(/ ?\d\d:\d\d$/, ''); }
  function 週の本() { return Math.max(7, (物.決め.予定.X || []).length); } // 1週間に出る数（1日2本なら14）
  function 今週面() {
    var 週数 = 週の本(), 全 = Xの列(), 週 = 全.slice(0, 週数), 先 = 口は('X'), 枠々 = (物.次 && 物.次.X || []).slice(並び数('X'));
    if (!週.length) 部.空(場, 物.並び.length ? '見る分は もうないよ。OK した分は ⏰ 並び にあるよ' : '見る分はまだないよ。できたら、ここに1週間分が並ぶよ');
    else {
      要('p', '', 場, (物.本数 ? '1日' + 物.本数 + '本、' : '') + 週.length + '本ぶん。いらないものを外して、下の「まとめてOK」を1回押すだけだよ。文を押すと 全部読めるよ');
      週.forEach(function (x, i) {
        var c = 要('div', 'hs-札 hs-小札', 場), h = 要('div', 'hs-頭', c); 要('span', 'hs-日', h, (i + 1) + '本目' + (枠々[i] ? '　' + 日(枠々[i]) : '')); if (x.角) 要('span', 'hs-印', h, 角の名(x.角)); if (x.わけ) 要('div', 'hs-気', c, x.わけ); 中を(c, x); 小さく(c, x); var 押 = 要('div', 'hs-押す', c);
        部.ボタン(押, { 絵: '✏', 字: '直す', 形: '小', 押す: function () { 直しへ(x); } });
        if (全.length > 週数) 部.ボタン(押, { 絵: '↓', 字: 'あとに回す', 形: '小', 押す: function () { 順 = 順.filter(function (o) { return o.id !== x.id; }).concat({ id: x.id }); 描き直す(); } });
        部.ボタン(押, { 絵: '🗑', 字: 'いらない', 形: '小', 押す: function (ev) { する({ 捨てる: x.id }, 'しまったよ。いちばん下の「いらないにしたもの」から戻せるよ', ev && ev.currentTarget); } });
      });
      var 長 = 週.some(function (x) { return 重さ(x.中.文) > 上限; }), 出せる = 先 && 枠々.length >= 週.length && !長, k = 決所;
      var b = 部.ボタン(k, { 絵: '✅', 字: !先 ? '⋯ の ⚙ 決め でつないだら、まとめてOK できるよ' : 長 ? '長すぎるものがあるよ。「直す」で短くしてね' : !出せる ? '出す時間がたりないよ（⋯ の ⚙ 決め）' : 'この' + 週.length + '本でまとめてOK（' + 短い日(枠々[0]) + 'から、@' + 先.名 + ' へ）', 形: '送る', 押す: function () { まとめて(週, 枠々, b); } }); b.disabled = !出せる;
    }
    var 後 = 全.slice(週数); if (後.length) { var d = たたみ(場, 'その先にためている分　' + 後.length + '本'); 後.forEach(function (x) { var c = 要('div', 'hs-札', d); if (x.角) 要('span', 'hs-印', 要('div', 'hs-頭', c), 角の名(x.角)); 中を(c, x); var 押 = 要('div', 'hs-押す', c); 部.ボタン(押, { 絵: '↑', 字: '今週に入れる', 形: '小', 押す: function () { 順 = 順.filter(function (o) { return o.id !== x.id; }).concat({ id: x.id, 先に: true }); 描き直す(); 道具.知らせ.出す('今週のいちばん上に入れたよ'); } }); 部.ボタン(押, { 絵: '✏', 字: '直す', 形: '小', 押す: function () { 直しへ(x); } }); 部.ボタン(押, { 絵: '🗑', 字: 'いらない', 形: '小', 押す: function (ev) { する({ 捨てる: x.id }, 'しまったよ', ev && ev.currentTarget); } }); }); }
    var 絵待 = 物.下書き.filter(function (x) { return x.絵待ち; }); if (絵待.length) { var w = たたみ(場, '🖼 漫画の絵を待っているもの　' + 絵待.length + '本', true); 絵待.forEach(function (x) { var c = 要('div', 'hs-札', w); if (x.角) 要('span', 'hs-印', 要('div', 'hs-頭', c), 角の名(x.角)); 中を(c, x); var 押 = 要('div', 'hs-押す', c); 部.ボタン(押, { 絵: '✏', 字: '直す', 形: '小', 押す: function () { 直しへ(x); } }); 部.ボタン(押, { 絵: '🗑', 字: 'いらない', 形: '小', 押す: function (ev) { する({ 捨てる: x.id }, 'しまったよ', ev && ev.currentTarget); } }); }); }
    if (使う('IG')) { 部.見出し(場, 'インスタの下書き'); 物.下書き.filter(function (x) { return x.先 === 'IG'; }).forEach(インスタの1本); }
    捨てた面();
  }
  // 小さい札: 文は3行・絵は小さく。文を押すと全文に（開いた札は、描き直しても開いたまま）
  var 開札 = {}; function 小さく(c, x) { var p = c.querySelector('.hs-文'); function 塗る() { c.setAttribute('data-開', 開札[x.id] ? '1' : '0'); p.setAttribute('aria-expanded', String(!!開札[x.id])); } p.setAttribute('role', 'button'); p.tabIndex = 0; p.title = '押すと 全文と3行が替わるよ'; p.onclick = function () { 開札[x.id] = !開札[x.id]; 塗る(); }; p.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); p.onclick(); } }; 塗る(); }
  // 📥 ためた物（12-29 共有の板から。インスタ・note の分）。宿からは出さない。写して・保存して、自分で出したら しまう
  var ためた列 = null; function ためた物(箱) {
    if (見本) return; if (ためた列) 塗るため(箱); 道具.口.発信({ その場: { する: 'ためた物' } }).then(function (r) { if (!r || !r.ある) return; ためた列 = r; if (箱.isConnected) 塗るため(箱); }, function () { });
  }
  function 塗るため(箱) {
    var 開 = 箱.querySelector('details'), しまい開 = !!(開 && 開.open); 箱.textContent = ''; if (!ためた列.ある.length && !ためた列.しまった.length) return; 部.見出し(箱, '📥 ためた物（インスタ・note）'); if (!ためた列.ある.length) 要('p', 'hs-小', 箱, 'いまは空だよ');
    function 一つ(親, x, へ) {
      var c = 要('div', 'hs-札', 親), h = 要('div', 'hs-頭', c); 要('span', 'hs-印 hs-先', h, 先名[x.先] || x.先); 要('span', '', h, (x.題 ? x.題 + '　' : '') + 日(x.時) + (x.枚 ? '　絵' + x.枚 + '枚' : '')); (x.気 || []).forEach(function (k) { 要('div', 'hs-気', c, k); }); if (x.文) 要('p', 'hs-文', c, x.文); var 押 = 要('div', 'hs-押す', c);
      if (へ === 'しまった') { if (x.文) 部.ボタン(押, { 絵: '📋', 字: '文を写す', 形: '小', 押す: function () { 道具.小窓.写す(x.文).then(function (b) { 道具.知らせ.出す(b ? '文を写したよ' : '写せなかったよ'); }); } }); if (x.枚) 部.ボタン(押, { 絵: '💾', 字: '絵を保存', 形: '小', 押す: function (ev) { 絵を保存(x, ev && ev.currentTarget); } }); }
      部.ボタン(押, { 絵: へ === 'しまった' ? '🗂' : '↩', 字: へ === 'しまった' ? 'しまう' : '戻す', 形: '小', 押す: function (ev) { var b = ev && ev.currentTarget; if (b) b.disabled = true; 頼む({ その場: { する: 'ためた状', id: x.id, へ: へ } }).then(function () { ためた物(箱); }, function (e) { if (b) b.disabled = false; 道具.知らせ.出す(わけ字(e)); }); } });
    }
    ためた列.ある.forEach(function (x) { 一つ(箱, x, 'しまった'); }); if (ためた列.しまった.length) { var d = たたみ(箱, 'しまった物　' + ためた列.しまった.length + '本', しまい開); ためた列.しまった.forEach(function (x) { 一つ(d, x, 'ある'); }); }
  }
  function 絵を保存(x, b) {
    if (b) b.disabled = true; 頼む({ その場: { する: 'ためた絵', id: x.id } }).then(function (r) { return (r.絵 || []).reduce(function (q, e, i) { return q.then(function () { return 道具.小窓.端末に保存({ 名: (String(x.題 || '宿の絵').replace(/[\\/:*?"<>|]/g, ' ').trim() || '宿の絵') + (r.絵.length > 1 ? '_' + (i + 1) : '') + '.jpg', 中: window.字の絵を物に(e) || e }); }); }, Promise.resolve()).then(function () { 道具.知らせ.出す((r.絵 || []).length + '枚 保存したよ'); }); })
      .catch(function (e) { 道具.知らせ.出す(わけ字(e)); }).then(function () { if (b) b.disabled = false; });
  }
  function まとめて(週, 枠々, b) { // 画面に見えている物を、そのまま渡す
    if (b.disabled) return; if (!週.every(絵が出た)) return 道具.知らせ.出す('絵がまだ出ていないよ。出るまで少し待ってね');
    する({ まとめて: { 口: 口は('X').id, 品: 週.map(function (x) { return { id: x.id, 中: x.中 }; }) } }, function () { 順 = []; 今 = '並び'; 巻箱.scrollTop = 0; 札.塗る(札の並び()); return 週.length + '本ならべたよ。' + 日(枠々[0]) + ' から1本ずつ出るよ'; }, b);
  }
  function インスタの1本(x) {
    var c = 要('div', 'hs-札', 場), 先 = 口は(x.先), 枠 = 次の枠(x.先), 出せる = !見本 && 先 && 枠; 頭を(c, x); if (x.わけ) 要('div', 'hs-気', c, x.わけ); var 絵々 = 中を(c, x), 押 = 要('div', 'hs-押す', c);
    var b = 部.ボタン(押, { 絵: '✅', 字: 先 && 枠 ? 先名[x.先] + ' @' + 先.名 + ' に出す（' + 日(枠) + '）' : 先 ? '出す時間がまだないよ（⋯ の ⚙ 決め）' : 'つないだら出せるよ', 形: '送る', 押す: function () { 出す(x, 絵々, b); } }); b.disabled = !出せる;
    部.ボタン(押, { 絵: '✏', 字: '直す', 押す: function () { 直す欄(c, x); } }); 部.ボタン(押, { 絵: '🗑', 字: 'いらない', 押す: function (ev) { する({ 捨てる: x.id }, 'しまったよ。いちばん下の「いらないにしたもの」から戻せるよ', ev && ev.currentTarget); } });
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
    部.見出し(場, 'これから出るもの').setAttribute('data-段', '並び'); if (!物.並び.length) 部.空(場, 'まだ並んでいないよ。📅 今週 で「まとめてOK」を押すと、ここに並ぶよ'); var 番 = { X: 0, IG: 0 };
    物.並び.forEach(function (x) {
      var 枠 = x.絵待ち ? 0 : ((物.次 || {})[x.先] || [])[番[x.先]++], c = 要('div', 'hs-札', 場); 頭を(c, x, x.絵待ち ? '絵が付くまで待ち' : 枠 ? 日(枠) : '時間がまだ'); 中を(c, x); var 押 = 要('div', 'hs-押す', c);
      部.ボタン(押, { 字: '⬆ 先に', 形: '小', 押す: function (ev) { する({ 順: x.id, 上: true }, '', ev && ev.currentTarget); } }); 部.ボタン(押, { 字: '⬇ 後に', 形: '小', 押す: function (ev) { する({ 順: x.id }, '', ev && ev.currentTarget); } }); 部.ボタン(押, { 字: '出すのをやめる', 形: '小', 押す: function (ev) { する({ やめる: x.id }, '下書きに戻したよ', ev && ev.currentTarget); } });
    });
    部.見出し(場, '出たもの'); if (!物.出た.length) 部.空(場, 'まだないよ'); 物.出た.forEach(function (x) { var c = 要('div', 'hs-札', 場); 頭を(c, x, x.出る ? 日(x.出る) : ''); 要('p', 'hs-文', c, (x.中.表紙 ? x.中.表紙 + '\n' : '') + x.中.文); if (/^https:\/\//.test(x.リンク)) { var a = 要('a', '', c, '出たものを見る'); a.href = x.リンク; a.target = '_blank'; a.rel = 'noopener noreferrer'; } });
    ためた物(要('div', '', 場));
  }
  function 捨てた面() {
    if (物.捨てた && 物.捨てた.length) { 部.見出し(場, 'いらないにしたもの（30日で消える）'); 物.捨てた.forEach(function (x) { var c = 要('div', 'hs-札', 場); 頭を(c, x); 要('p', 'hs-文', c, (x.中.表紙 ? x.中.表紙 + '\n' : '') + x.中.文.slice(0, 80)); 部.ボタン(要('div', 'hs-押す', c), { 字: '戻す', 形: '小', 押す: function (ev) { する({ 戻す: x.id }, '下書きに戻したよ', ev && ev.currentTarget); } }); }); }
  }
  // ---------- 📖 好み（12-25 けんじ「おれが手直ししたものを…覚えてくれる感じ」「書き直したものを学んで、俺の完成に近づいて欲しい」）
  //  直した前と後は 門が組でしまう。帳の行は、別々の直し3つで見えたものだけ入る（けんじは いつでも足せる・消せる）
  function 好み面() {
    var 面 = 要('div', '', 場); 部.様子(面, '読んでいるよ…');
    (見本 ? Promise.resolve(見本の学び()) : 頼む({ 学び: true })).then(function (a) {
      if (今 !== '好み' || !面.isConnected) return; 面.textContent = ''; var 帳 = a.帳;
      部.見出し(面, '直しの量'); var c = 要('div', 'hs-札', 面);
      if (!a.違い.length) 要('p', 'hs-文', c, 'まだないよ。OK した分から、直した量を週ごとに1つの数で残すの'); else { 要('div', '', c, '0 なら、そのまま出せたってこと。小さくなるほど、けんじの完成に近づいているよ'); a.違い.slice(-6).forEach(function (w) { var d = 要('div', 'hs-量', c); 要('span', '', d, Number(w.週.slice(5, 7)) + '/' + Number(w.週.slice(8)) + ' の週'); var b = 要('i', '', 要('span', 'hs-棒', d)); b.style.width = Math.max(2, w.違い) + '%'; 要('b', '', d, w.違い + '%'); 要('small', '', d, w.本 + '本'); }); }
      部.見出し(面, '好みの帳'); c = 要('div', 'hs-札', 面); 要('div', '', c, '毎週の下書きは、書く前にここを読むよ。同じ直し方が3本で見えたら、1行ふえるの');
      帳.行.forEach(function (x) { var d = 要('div', 'hs-好', c); 要('span', '', d, x.行); 要('small', '', d, x.自分 ? 'けんじ' : x.数 + '本で見えた'); 部.ボタン(d, { 絵: '🗑', 字: '消す', 形: '小', 押す: function (ev) { 帳を変える({ 消す: x.行 }, '消したよ。もう入れないね', ev); } }); });
      if (!帳.行.length) 要('p', 'hs-数', c, 'まだ1行もないよ');
      var 欄 = 部.欄(c, { 字: '自分で1行足す', 印: '例: オチは、突っ込みより気の抜けた一言がいい' }); 部.ボタン(要('div', 'hs-押す', c), { 絵: '➕', 字: '足す', 形: '小', 押す: function (ev) { 帳を変える({ 足す: 欄.value }, '足したよ', ev); } });
      if (帳.候.length) { var d1 = たたみ(面, 'まだ様子見　' + 帳.候.length + '行'); 帳.候.forEach(function (x) { var d = 要('div', 'hs-好', d1); 要('span', '', d, x.行); 要('small', '', d, x.元.length + '本'); 部.ボタン(d, { 絵: '➕', 字: '入れる', 形: '小', 押す: function (ev) { 帳を変える({ 足す: x.行 }, '入れたよ', ev); } }); 部.ボタン(d, { 絵: '🗑', 字: 'ちがう', 形: '小', 押す: function (ev) { 帳を変える({ 消す: x.行 }, '消したよ。もう入れないね', ev); } }); }); }
      var d2 = たたみ(面, '直した前と後　' + a.組.length + '本'); if (!a.組.length) 部.空(d2, 'まだないよ。📅 今週 の「直す」で直すと、前と後がここに残るよ');
      a.組.forEach(function (x) { var k = 要('div', 'hs-札', d2), h = 要('div', 'hs-頭', k); if (x.型) 要('span', 'hs-印', h, x.型); 要('span', '', h, x.違い + '%'); if (x.前.文 !== x.後.文) { 要('div', 'hs-数', k, '前').style.textAlign = 'left'; 要('p', 'hs-文 hs-前', k, x.前.文); 要('div', 'hs-数', k, '後').style.textAlign = 'left'; 要('p', 'hs-文', k, x.後.文); } if (JSON.stringify(x.前.場面) !== JSON.stringify(x.後.場面)) 要('div', 'hs-気', k, '絵も直した「' + ((x.後.場面 || {}).題 || '') + '」'); x.頼み.forEach(function (t) { 要('div', 'hs-気', k, '頼んだ言葉: ' + t); }); });
    }, function (e) { if (今 !== '好み') return; 面.textContent = ''; 部.空(面, わけ字(e)); });
  }
  function 帳を変える(d, ok, ev) { var b = ev && ev.currentTarget; if (b) b.disabled = true; 頼む({ 好み: d }).then(function () { 道具.知らせ.出す(ok); 描き直す(); }, function (e) { if (b) b.disabled = false; 道具.知らせ.出す(わけ字(e)); }); }
  function 見本の学び() { return { 違い: [{ 週: '2027-01-22', 本: 7, 違い: 41 }, { 週: '2027-01-29', 本: 7, 違い: 28 }, { 週: '2027-02-05', 本: 6, 違い: 17 }], 帳: { 行: [{ 行: 'だれの話かを、最初の1行で言う', 数: 4 }, { 行: '説明は1文だけ足す', 自分: true }], 候: [{ 行: 'オチのあとに何も足さない', 元: [1, 2] }], 消: [] }, 組: [{ id: 1, 型: 'うちの人間いじり', 違い: 22, 頼み: ['もっとあわてた感じに'], 前: { 文: '見本の前の文。' }, 後: { 文: '見本の、直したあとの文。' } }] }; }
  // ---------- 題材（くわしい決め の中）
  function 題材面(場) {
    var c = 要('div', 'hs-札', 場), 欄 = 部.欄(c, { 字: '作った時にあったことを1つ（自分の言葉で、2文くらい）', 複数: true, 印: '例: 色を選べるようにしたら、毎日開くのが少し楽しみになった' }), 段 = 要('div', 'hs-段', c), 選 = 要('select', '', 段); 選.setAttribute('aria-label', '角度'); ['うちの子たち', '作って直す', 'AIへの頼み方', '宿の一場面'].forEach(function (k) { var o = 要('option', '', 選, k); o.value = k; });
    部.ボタン(段, { 絵: '➕', 字: '題材に足す', 形: '送る', 押す: function (ev) { する({ 題材: { 事実: 欄.value, 角: 選.value } }, '足したよ', ev && ev.currentTarget); } });
    部.様子(場, '書いてあることだけを使って文にするよ。仕事の相手や勤め先のことは書かないでね');
    物.題材.slice().reverse().forEach(function (x) { var k = 要('div', 'hs-札', 場), h = 要('div', 'hs-頭', k); 要('b', '', h, x.題); 要('span', 'hs-印', h, 角の名(x.角)); if (x.元 === '宿の話') 要('span', 'hs-印', h, '宿の話から'); if (x.X || x.IG) 要('span', '', h, (x.X ? 'X ' : '') + (x.IG ? 'インスタ ' : '') + 'で使った'); 要('p', 'hs-文', k, x.事実); var 押 = 要('div', 'hs-押す', k); 部.ボタン(押, { 絵: '🎲', 字: 'X を書く', 形: '小', 押す: function (ev) { 書かせる({ 先: 'X', 題材: x.id }, ev && ev.currentTarget); } }); if (使う('IG')) 部.ボタン(押, { 絵: '🎲', 字: 'インスタを書く', 形: '小', 押す: function (ev) { 書かせる({ 先: 'IG', 題材: x.id }, ev && ev.currentTarget); } }); 部.ボタン(押, { 絵: '🗑', 字: '消す', 形: '小', 押す: function (ev) { する({ 題材を消す: x.id }, '消したよ', ev && ev.currentTarget); } }); });
  }
  // ---------- ⚙ 決め
  function 決め面() {
    var k = 物.決め, 先 = 口は('X'); 部.見出し(場, 'つながり'); var c = 要('div', 'hs-札', 場), 多 = 要('div', '', c);
    if (先) { 要('p', 'hs-文', c, '✅ X の @' + 先.名 + ' につながっているよ'); if (使う('IG')) 要('div', '', c, 'インスタ: ' + (口は('IG') ? '@' + 口は('IG').名 : 'まだ')); 部.ボタン(要('div', 'hs-押す', c), { 絵: '🔌', 字: 'つなぎ直す', 形: '小', 押す: function (ev) { つなぐ({ つなぐ: true }, 多, ev && ev.currentTarget); } }); }
    var 箱 = 先 ? たたみ(c, '鍵を入れ直す') : c;
    if (物.鍵あり && !先) { 要('p', 'hs-文', 箱, '鍵は入っているよ。下を押すとつながるよ'); 部.ボタン(要('div', 'hs-押す', 箱), { 絵: '🔌', 字: 'つなぐ', 形: '送る', 押す: function (ev) { つなぐ({ つなぐ: true }, 多, ev && ev.currentTarget); } }); 箱 = たたみ(c, '鍵を入れ直す'); }
    var ol = 要('ol', 'hs-順', 箱), l1 = 要('li', '', ol), a = 要('a', '', l1, 'Buffer の鍵のページ'); a.href = 'https://publish.buffer.com/settings/api'; a.target = '_blank'; a.rel = 'noopener noreferrer'; l1.appendChild(document.createTextNode(' を開いて、鍵を作ってコピー（許し＝Scopes を選ぶ所が出たら、posts・account・assets の read と write に印）')); 要('li', '', ol, '下に貼って「つなぐ」を押す');
    var 鍵欄 = 部.欄(箱, { 字: 'Buffer の鍵', 型: 'password', 印: 'ここに貼る' }); 部.ボタン(要('div', 'hs-押す', 箱), { 絵: '🔌', 字: 'つなぐ', 形: '送る', 押す: function (ev) { var v = 鍵欄.value.trim(); if (!v) return 道具.知らせ.出す('鍵を貼ってから押してね'); つなぐ({ 鍵: v }, 多, ev && ev.currentTarget, function () { 鍵欄.value = ''; }); } });
    部.様子(箱, '鍵は暗号にして宿の倉だけに置くよ。画面には二度と出さないの');
    if (物.本数) 本数の札(k);
    if (k.漫画週 != null) 漫画の札(k);
    部.スイッチ(要('div', 'hs-札', 場), { 字: '⏸ 出すのを全部止める', 値: !!k.止, 変わる: function (v) { する({ 止める: v }, v ? '全部止めたよ' : '動かしたよ'); } });
    var 本 = 場; 場 = たたみ(本, 'くわしい決め（ふだんは触らなくていいよ）', くわしい); 場.addEventListener('toggle', function () { くわしい = this.open; }); くわしい面(k); 場 = 本;
  }
  // 1日に出す本数（1〜5）と時間。数を押すと時間の案が並ぶだけで、💾 を押すまで変わらない
  function 本数の札(k) {
    部.見出し(場, '1日に出す本数と時間'); var c = 要('div', 'hs-札', 場), 数 = 要('div', 'hs-本', c), 時 = 要('div', 'hs-段', c), 話 = 要('p', 'hs-小', c), 今の = 物.本数の案[物.本数 - 1] || ['20:00'], 刻 = 今の.slice(), 釦 = [];
    数.setAttribute('role', 'group'); 数.setAttribute('aria-label', '1日に出す本数');
    [1, 2, 3, 4, 5].forEach(function (n) { var b = 部.ボタン(数, { 字: n + '本', 形: '小', 押す: function () { 刻 = (物.本数の案[n - 1] || []).slice(); 描(); } }); 釦.push(b); });
    var 押 = 要('div', 'hs-押す', c), 決 = 部.ボタン(押, { 絵: '💾', 字: 'これにする', 形: '送る', 押す: function (ev) {
      var 並 = 刻.slice().sort(); if (並.some(function (t, i) { return !t || t === 並[i - 1]; })) return 道具.知らせ.出す('同じ時間が2つあるか、空の時間があるよ');
      var X = []; [0, 1, 2, 3, 4, 5, 6].forEach(function (d) { 並.forEach(function (t) { X.push([d, t]); }); }); する({ 予定: { X: X, IG: k.予定.IG } }, '1日' + 並.length + '本にしたよ', ev && ev.currentTarget); } });
    function 描() {
      釦.forEach(function (b, i) { b.setAttribute('aria-pressed', i + 1 === 刻.length ? 'true' : 'false'); }); 時.textContent = '';
      刻.forEach(function (t, i) { var ti = 要('input', '', 時); ti.type = 'time'; ti.value = t; ti.setAttribute('aria-label', (i + 1) + '本目の時間'); ti.oninput = function () { 刻[i] = ti.value; 決を(); }; });
      var ある = Xだけ(物.並び).length + Xだけ(物.下書き).length, 日数 = Math.ceil(ある / 刻.length); 話.textContent = ある ? 'いまある' + ある + '本（並び' + Xだけ(物.並び).length + '・下書き' + Xだけ(物.下書き).length + '）で、' + 日数 + '日分になるよ' : 'いまある下書きは0本だよ'; 決を();
    }
    function 決を() { 決.disabled = 刻.slice().sort().join() === 今の.slice().sort().join(); }
    描(); 揺らぎ(c, k, 今の.length === 1 ? 今の[0] : '');
  }
  // 毎週の漫画（12-29）: 週に何本（0〜7）と お休み。押したら すぐ決まる。作るのは下書きまで
  function 漫画の札(k) {
    部.見出し(場, '毎週の漫画'); var c = 要('div', 'hs-札', 場), 数 = 要('div', 'hs-週本', c); 数.setAttribute('role', 'group'); 数.setAttribute('aria-label', '漫画を週に何本');
    [0, 1, 2, 3, 4, 5, 6, 7].forEach(function (n) { 部.ボタン(数, { 字: n + '本', 形: '小', 押す: function (ev) { if (n !== k.漫画週) する({ 毎週の漫画: { 週: n } }, n ? '漫画は週に' + n + '本にしたよ' : '漫画は作らないようにしたよ', ev && ev.currentTarget); } }).setAttribute('aria-pressed', n === k.漫画週 ? 'true' : 'false'); });
    部.スイッチ(c, { 字: '😴 お休み', 値: !!k.漫画休み, 変わる: function (v) { する({ 毎週の漫画: { 休み: v } }, v ? 'お休みにしたよ。戻すまで作らないよ' : '次の金曜から、また作るよ'); } });
    要('p', 'hs-小', c, k.漫画休み ? 'お休み中だよ。本数は覚えているよ' : k.漫画週 ? '金曜の朝に' + k.漫画週 + '本作って、下書きに入れるよ。出るのは まとめてOK を押した分だけ' : '0本なので、漫画は作らないよ');
  }
  function Xだけ(列) { return 列.filter(function (x) { return x.先 === 'X'; }); }
  // 揺らぎ: 決めた時間の 30分前〜1時間後 のどこか。その日の本当の時刻は ⏰ 並び と 今週の分 に出る
  function 揺らぎ(親, k, 刻) { var p = 刻 && 刻.split(':').map(Number), 字 = p ? [-30, 60].map(function (d) { var m = Math.max(0, Math.min(1439, p[0] * 60 + p[1] + d)); return Math.floor(m / 60) + ':' + ('0' + m % 60).slice(-2); }).join('〜') + ' の間で' : '決めた時間の 30分前〜1時間後で'; 部.スイッチ(親, { 字: '🎲 出す時間を、日ごとに少しずらす（' + 字 + '）', 値: !!k.揺, 変わる: function (v) { する({ 揺: v }, v ? 'あしたから、日ごとにずらすよ。本当の時刻は ⏰ 並び に出るよ' : 'あしたから、決めた時間ちょうどに出すよ'); } }); }
  var くわしい = false;
  function くわしい面(k) {
    部.見出し(場, '出す曜日と時間'); var t = 要('div', 'hs-札', 場), 予 = JSON.parse(JSON.stringify(k.予定)); var 描 = function () {
      t.textContent = ''; ['X', 'IG'].filter(使う).forEach(function (s) { 要('b', '', t, 先名[s]); (予[s] || []).forEach(function (w, i) { var d = 要('div', 'hs-段', t), a = 要('select', '', d), b = 要('input', '', d); a.setAttribute('aria-label', 先名[s] + 'の曜日'); 曜.forEach(function (n, j) { var o = 要('option', '', a, n + '曜'); o.value = j; }); a.value = w[0]; a.onchange = function () { w[0] = +a.value; }; b.type = 'time'; b.value = w[1]; b.setAttribute('aria-label', 先名[s] + 'の時間'); b.onchange = function () { w[1] = b.value; }; 部.ボタン(d, { 字: '外す', 形: '小', 押す: function () { 予[s].splice(i, 1); 描(); } }); }); 部.ボタン(要('div', 'hs-段', t), { 絵: '➕', 字: 先名[s] + 'の時間を足す', 形: '小', 押す: function () { (予[s] = 予[s] || []).push([1, '20:00']); 描(); } }); });
      部.ボタン(要('div', 'hs-押す', t), { 絵: '💾', 字: 'この時間にする', 形: '送る', 押す: function (ev) { する({ 予定: 予 }, '変えたよ', ev && ev.currentTarget); } }); if (!物.本数) 揺らぎ(t, k, ''); }; 描();
    部.見出し(場, '動き'); var m = 要('div', 'hs-札', 場); 部.スイッチ(m, { 字: '毎朝、宿でも題材から下書きを足す（ふだんは、週1回まとめて届くよ）', 値: !!k.自動, 変わる: function (v) { する({ 自動: v }, v ? '足すようにしたよ' : '足すのをやめたよ'); } }); 部.スイッチ(m, { 字: 'インスタも使う', 値: 使う('IG'), 変わる: function (v) { する({ 使う: v ? ['X', 'IG'] : ['X'] }, v ? 'インスタの画面も出したよ' : 'インスタは引っこめたよ。下書きは消えていないよ'); } }); if (k.記録) 要('div', 'hs-数', m, '前の朝: ' + k.記録);
    部.見出し(場, '狙い（書く AI がいつも読む）'); var n = 要('div', 'hs-札', 場), 狙 = 部.欄(n, { 字: 'だれに・何を・どんな調子で', 複数: true, 値: k.狙い }); 狙.rows = 8; 部.ボタン(要('div', 'hs-押す', n), { 絵: '💾', 字: 'しまう', 押す: function (ev) { する({ 狙い: 狙.value }, 'しまったよ', ev && ev.currentTarget); } });
    部.見出し(場, '束を貼る'); var z = 要('div', 'hs-札', 場), 束 = 部.欄(z, { 字: 'もらった束を、そのまま貼る', 複数: true }); 部.ボタン(要('div', 'hs-押す', z), { 絵: '📥', 字: '入れる', 押す: function (ev) { する({ 束: 束.value }, function (r) { return '下書き' + r.下書き + '本と、題材' + r.題材 + '個を入れたよ'; }, ev && ev.currentTarget); } });
    部.見出し(場, '題材'); 題材面(場);
  }
  function つなぐ(d, 多, b, 済) {
    if (b) b.disabled = true; 頼む(d).then(function (r) { if (済) 済();
      var 残 = Object.keys(r.多 || {}); if (残.length) { if (b) b.disabled = false; 多.textContent = ''; 残.forEach(function (s) { 要('div', '', 多, 先名[s] + ' が2つ以上あるよ。どれに出す？'); var g = 要('div', 'hs-押す', 多); r.多[s].forEach(function (x) { 部.ボタン(g, { 字: '@' + x.名, 押す: function (ev) { var o = {}; o[s] = x.id; つなぐ({ つなぐ: o }, 多, ev && ev.currentTarget); } }); }); }); return; }
      道具.知らせ.出す(Object.keys(r.口 || {}).length ? 'つながったよ: ' + Object.keys(r.口).map(function (s) { return 先名[s] + ' @' + r.口[s].名; }).join('・') + ((r.切れ || []).length ? '（' + r.切れ.map(function (s) { return 先名[s]; }).join('と') + 'は切れているよ。Buffer でつなぎ直してね）' : '') : '鍵は通ったよ。でも Buffer に、X がまだつながっていないみたい'); 読む();
    }, function (e) { if (b) b.disabled = false; 道具.知らせ.出す(わけ字(e)); });
  }
  function 見本の絵() { var c = document.createElement('canvas'); c.width = 640; c.height = 400; var g = c.getContext('2d'); g.fillStyle = '#3a2f2a'; g.fillRect(0, 0, 640, 400); g.fillStyle = '#f2c66d'; g.font = '700 40px sans-serif'; g.fillText('見本の絵', 230, 215); return c.toDataURL('image/jpeg', 0.9); }
  function 見本の物() { var 今 = Date.now(), 始 = Math.floor((今 + 9 * 36e5) / 864e5) * 864e5 + 11 * 36e5, 枠 = [], 下 = [], 角 = ['うちの子たち', '作って直す', 'AIへの頼み方', '宿の一場面']; if (始 < 今) 始 += 864e5; for (var i = 0; i < 30; i++) 枠.push(始 + i * 864e5); for (i = 0; i < 10; i++) 下.push({ id: 100 - i, 先: 'X', 状: '下書き', 角: 角[i % 4], 中: { 文: '見本の' + (i + 1) + '本目だよ。\nここに、出す文の全部が並ぶの。\n\n読んで、いらないものは外してね。' }, 気: [], 題: 0 }); 下[3].中.絵 = [{ 印: 'mihon', 替: '見本の絵' }];
    return { 今: 今, 鍵あり: true, 本数: 1, 本数の案: [['20:00'], ['12:10', '20:00'], ['07:40', '12:10', '20:00'], ['07:40', '12:10', '17:20', '20:00'], ['07:40', '12:10', '17:20', '20:00', '22:10']], 決め: { 使う: ['X'], 予定: { X: [0, 1, 2, 3, 4, 5, 6].map(function (n) { return [n, '20:00']; }), IG: [[0, '20:00']] }, 口: { X: { id: 'mihon', 名: 'mihon' } }, 狙い: '見本', 自動: false, 止: false, 漫画週: 3, 漫画休み: false }, 次: { X: 枠, IG: [] }, 並び: [], 途中: [], 出た: [], 捨てた: [], 題材: [{ id: 1, 題: '見本の題材', 事実: 'ボタンの形をそろえた。', 角: '作って直す' }], 下書き: 下 }; }
  // 毎週の束が ドライブに届いていれば取りこむ（開いた時に見る。2分に1回まで）
  function 箱を見る() { // 発信の箱（ドライブ）から。1回に1切れ（漫画なら2〜4本）ずつ、残りのある間 続けて取りこむ。閉じても入れた分は残り、次に開いた時に続きから
    if (見本 || !物 || Date.now() - 箱見た < 120e3) return; 箱見た = Date.now(); var 数 = 0, 替 = 0, 言った = false;
    function 次(回) { return 道具.口.発信({ 箱: true }).then(function (r) { r = r || {}; 数 += r.数 || 0; 替 += r.替えた || 0; if (r.わけ && !物.下書き.length && !r.残り) 帯に(r.わけ);
      if (!r.残り || 回 > 39) return; if (r.全部 > 1 && r.所 < r.全部) { 言った = true; 帯.textContent = '届いた下書きを取りこんでいるよ（' + r.全部 + '本のうち ' + r.所 + '本）'; 帯.hidden = false; } return 次(回 + 1); }); }
    次(1).then(null, function () { }).then(function () { if (言った) { 帯.textContent = ''; 帯.hidden = true; } if (数 || 替) { 道具.知らせ.出す(数 ? '新しい下書きが' + 数 + '本届いたよ' : '下書きを' + 替 + '本、新しくしたよ'); return 読む(); } }).then(null, function () { }).then(場面を絵に).then(四コマを足す); }
  // 文だけで届いた場面（グループチャット風・掲示板風・縦4コマ）を、この画面で絵にして付ける。描けたら門が場面を絵に替えるので、1度だけ
  var 場面中 = false;
  function 場面を絵に() {
    var 列 = 物.下書き.filter(function (x) { return x.先 === 'X' && x.中.場面; }).slice(0, 12); if (!列.length || 場面中) return; 場面中 = true; var だめ = []; // 1本が描けなくても 残りは描く
    return 四コマの部品(JSON.stringify(列.map(function (x) { return x.中.場面; }))).then(function (四) { return 列.reduce(function (p, x) { return p.then(function () { var b = x.中.場面, c = document.createElement('canvas'), 気 = window.場面の形.見る(b); return 四.場面を描く(c, b).then(function () { if ((c.画の無い || []).length) throw { わけ: 'コマの絵が' + c.画の無い.length + '枚 読めないよ' }; return 頼む({ 場面の絵: { id: x.id, 絵: c.toDataURL('image/jpeg', 0.88), 替: 四.替わりの字(b), 気: 気, 構図: c.構図, 版: 四.版 } }); }).then(null, function (e) { だめ.push(e); }); }); }, Promise.resolve()); }).then(function () { if (!だめ.length) { 場面中 = false; return 読む(); } if (だめ.length < 列.length) Promise.resolve(読む()).then(null, function () { }); throw だめ[0]; }).then(null, function (e) { 場面中 = false; try { console.warn('[発信] 場面', e); } catch (x) { } 帯.textContent = '絵を描けなかったものがあるよ。' + (e && e.わけ || 'もう一度開いてみてね'); 帯.hidden = false; });
  }
  // 裏口の 🪟 お外様（外に見せるつもりの4コマ）のうち、まだ来ていない分を絵にして、下書きに足す。1回に2本まで
  // 型は2つを1本ずつ交代で: 縦4コマ → 掲示板風 → …（塊/四コマ.js）
  // 12-26 けんじ「宿のことや何の直しをしたかを知らないと楽しめないから内輪ネタっぽくなっちゃう」→ お外様（宿の小さな話）からは もう足さない。読むのは今までどおり裏口で
  var 描き中 = false, お外様も = false;
  function 四コマを足す() {
    var 全 = []; try { 全 = 道具.裏口.お外様() || []; } catch (e) { return; } if (描き中) return; var 済 = 物.決め.四コマ済 || [];
    // 前の描き方の絵のまま下書きにいる分は、同じ場所のまま描き直す（版 = 塊/四コマ.js の 版）。けんじが直したものは さわらない
    var 古 = 物.下書き.filter(function (x) { return x.先 === 'X' && x.角 === 'お外様スレ' && !x.直した && x.中.絵 && x.中.絵.some(function (q) { return !(q.版 >= 4); }); }).map(function (x) { return { x: x, y: 全.filter(function (y) { return x.中.文.split('\n')[0] === '「' + y.題 + '」'; })[0] }; }).filter(function (o) { return o.y; }).slice(0, 6);
    var 列 = お外様も ? 全.filter(function (y) { return 済.indexOf(y.id) < 0; }).slice(0, 2) : []; if (!列.length && !古.length) return; 描き中 = true;
    return 四コマの部品().then(function (四) {
      function 絵に(y, 板) { var c = document.createElement('canvas'); return (板 ? 四.掲示板(c, y) : 四.描く(c, y)).then(function () { return { 文: '「' + y.題 + '」\n' + (四.作り話か(y) ? 'うちのAIたちの、ゆるい作り話。' : '宿で本当にあった小さな話から。'), 絵: c.toDataURL('image/jpeg', 0.88), 替: 四.替わりの字(y, 板), 版: 四.版 }; }); }
      var 直 = 0; return 古.reduce(function (p, o) { return p.then(function () { return 絵に(o.y, /^掲示板/.test((o.x.中.絵[0] || {}).替 || '')).then(function (e) { e.id = o.x.id; return 頼む({ 四コマの絵: e }); }).then(function (r) { 直 += r.付いた || 0; }); }); }, Promise.resolve())
        .then(function () { return 列.reduce(function (p, y) { return p.then(function (n) { return 絵に(y, (済.length + n) % 2 === 1).then(function (e) { e.id = y.id; return 頼む({ 四コマ: e }); }).then(function (r) { return n + (r.下書き || 0); }); }); }, Promise.resolve(0)); }).then(function (n) { return [n, 直]; });
    }).then(function (a) { 描き中 = false; if (a[0]) 道具.知らせ.出す('4コマが' + a[0] + '本届いたよ'); if (a[0] || a[1]) return 読む(); }, function (e) { 描き中 = false; if (e && e.わけ) { 帯.textContent = '4コマを描けなかったよ。' + e.わけ; 帯.hidden = false; } try { console.warn('[発信] 四コマ', e); } catch (x) { } });
  }
  function 四コマの部品(足す字) { var 全 = 足す字 || ''; try { 全 += JSON.stringify(道具.裏口.お外様()); } catch (e) { } return window.四コマを用意(全); } // 読みこみは 塊/発信.js の1か所
  function 帯に(t) { 帯.textContent = '新しい分を取りに行けなかったよ（' + t + '）。もう一度開いてみてね'; 帯.hidden = false; }
  描き直す(true);
  return { 予定: 予定,
    // ✍ 書く は 作業場の部屋の中（塊/発信.js が場所を借りる）。つながっているか（見本か）を先に決めてから出す
    書く所: function (親) { var 箱 = 要('div', '', 要('div', 'hs', 親)); 部.様子(箱, '出しているよ…'); return Promise.all([奥を('書く'), 物 ? null : 読む()]).then(function () { 奥の.書く.描く(箱); }); },
    絵を足す: function (列, 鍵々) { return 奥の.書く.絵を足す(列, 鍵々); }, 見直す: function () { return 奥の.書く ? 奥の.書く.見直す() : null; },
    渡す: function () { return 奥の.書く ? 奥の.書く.渡す() : null; },
    見えた: function () { if (!物 && 今 !== 'サイト') { 場.textContent = ''; 部.様子(場, '読んでいるよ…'); } 読む().then(箱を見る); if (今 === '売る' && 奥の.売る) 奥の.売る.見えた(); } };
};
