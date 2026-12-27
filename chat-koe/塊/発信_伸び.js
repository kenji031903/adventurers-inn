// 発信の 📈 伸び（版1）2026-12-28 セツナ。塊/発信_中.js が、札を初めて開いた時に読む
// けんじ「インプレッションとかフォローフォロワーとかのサマリー、エンゲージに繋がる要素が全てわかる、分かりやすいアナリティクスページが欲しい」
//  ・X の数を自動で取る道は有料なので、本人の画面の写真（か 書き出したファイル・手）から入れる。読むのと しまうのは 門の yado-nobi.js。見て「この数で入れる」を押すまで しまわない
//  ・何が伸びたか・次の一手 は 計る（決まりだけ。AI なし）。数が少ない間は 言い切らず、「まだ数が少ない」と あと何本で くらべられるかを出す
//  ・見えていない数は「まだ」。0 とは分ける
//  借 = 塊/発信_書く.js と同じ
(function (根) {
  var 日ms = 864e5, 名々 = { 見: '表示', 好: 'いいね', 返: '返信', 広: 'リポスト', 栞: 'ブックマーク', プ: 'プロフィールを見た', リ: 'リンクを押した', 開: 'くわしく開いた', 追: 'そこからフォロー' }, 順 = Object.keys(名々);
  var くらべる本 = 10, 組の本 = 4, 勝ち = 1.5; // 全部で10本・1組4本そろって、1.5倍ちがって はじめて「伸びた」と言う
  function 中央(a) { a = a.slice().sort(function (x, y) { return x - y; }); var n = a.length; return !n ? null : n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2; }
  function 日本(t) { return new Date(t + 9 * 36e5); }
  function 時の組(t) { if (!t) return ''; var h = 日本(t).getUTCHours(); return h >= 5 && h < 10 ? '朝（5〜10時）' : h >= 10 && h < 15 ? '昼（10〜15時）' : h >= 15 && h < 19 ? '夕方（15〜19時）' : '夜（19〜5時）'; }
  function 長の組(文) { var n = Array.from(String(文 || '').replace(/\s/g, '')).length; return n <= 40 ? '短い（40字まで）' : n <= 90 ? 'ふつう（41〜90字）' : '長い（91字から）'; }
  function 目の組(x) { if (/人間/.test(x.目)) return '人の目線'; if (x.目 === 'AI') return 'AIの目線'; return /うちの人間/.test(x.文) ? 'AIの目線' : /うちのAI|AI(?:に|が|は|と|の)/.test(x.文) ? '人の目線' : 'そのほか'; }
  // 物 = 門の 伸びを見る。返すのは 画面に出す数の全部
  function 計る(物, 今) {
    var 品 = 物.品.map(function (x) {
      var 最 = {}, 時 = 0, 日 = ''; x.数.forEach(function (r) { 順.forEach(function (k) { if (r[2][k] != null) 最[k] = r[2][k]; }); if (r[2].見 != null) { 時 = r[1]; } 日 = r[0]; });
      var 知 = ['好', '返', '広', '栞'].filter(function (k) { return 最[k] != null; }), 反 = 知.length ? 知.reduce(function (s, k) { return s + 最[k]; }, 0) : null; return Object.assign({}, x, { 最: 最, 測: 時, 測日: 日, 反: 反, 率: 反 != null && 最.見 > 0 ? 反 / 最.見 : null, 若い: !!(x.出る && 時 && 時 - x.出る < 20 * 36e5) }); });
    var 有 = 品.filter(function (x) { return x.最.見 != null; }), 比 = 有.filter(function (x) { return !x.若い; }), 足 = function (列, k) { var a = 列.filter(function (x) { return x.最[k] != null; }); return a.length ? a.reduce(function (s, x) { return s + x.最[k]; }, 0) : null; };
    var 人 = (物.人 || []).map(function (r) { return { 日: r[0], 時: r[1], 中: r[2].中, フ: r[2].フ }; }), 一番 = function (k) { var a = 人.filter(function (r) { return r[k] != null; }), 終 = a[a.length - 1]; if (!終) return null; var 前 = a.filter(function (r) { return Date.parse(終.日) - Date.parse(r.日) >= 7 * 日ms; }).pop() || (a.length > 1 ? a[0] : null); return { 数: 終[k], 日: 終.日, 差: 前 ? 終[k] - 前[k] : null, 前の日: 前 ? 前.日 : '' }; };
    var 率の = 有.filter(function (x) { return x.率 != null; }), 見合 = 率の.reduce(function (s, x) { return s + x.最.見; }, 0), 反合 = 率の.reduce(function (s, x) { return s + x.反; }, 0);
    var 組々 = [['形', '形', function (x) { return x.形; }], ['目', 'だれの目線か', function (x) { return x.外 && !x.目 ? 目の組(x) : 目の組(x); }], ['時', '出した時間', function (x) { return 時の組(x.出る); }], ['長', '文の長さ', function (x) { return 長の組(x.文); }]].map(function (g) {
      var 箱 = {}; 比.forEach(function (x) { var k = g[2](x); if (k) (箱[k] = 箱[k] || []).push(x); }); var 行 = Object.keys(箱).map(function (k) { var a = 箱[k], v = a.reduce(function (s, x) { return s + x.最.見; }, 0), r = a.filter(function (x) { return x.反 != null; }); return { 名: k, 本: a.length, 中央: 中央(a.map(function (x) { return x.最.見; })), 率: v ? r.reduce(function (s, x) { return s + x.反; }, 0) / v : null }; }).sort(function (p, q) { return q.中央 - p.中央 || q.本 - p.本; });
      var 足り = 行.filter(function (r) { return r.本 >= 組の本; }), 一 = 足り[0], 二 = 足り[1], 倍 = 一 && 二 ? 一.中央 / Math.max(1, 二.中央) : 0; return { 鍵: g[0], 題: g[1], 行: 行, 言える: 比.length >= くらべる本 && 倍 >= 勝ち, 勝: 一, 負: 二, 倍: 倍 };
    });
    var 出 = { 品: 品, 有: 有, 比: 比, 人: 人, フ: 一番('フ'), 中: 一番('中'), 見: 足(有, '見'), 反: 率の.length ? 反合 : null, 率: 見合 ? 反合 / 見合 : null, プ: 足(有, 'プ'), リ: 足(有, 'リ'), 追: 足(有, '追'), 内: ['好', '返', '広', '栞'].map(function (k) { return [名々[k], 足(有, k)]; }), 組々: 組々, 足りる: 比.length >= くらべる本, あと: Math.max(0, くらべる本 - 比.length), 測: Math.max.apply(null, [0].concat(品.map(function (x) { return x.測; }), 人.map(function (r) { return r.時; }))) };
    出.手 = 次の一手(出, 今); return 出;
  }
  // 次の一手: 上から見て 当たった物を2つまで。わけは いま見えている数だけから言う
  function 次の一手(a, 今) {
    var 手 = [], 足す = function (題, わけ, 先) { if (手.length < 2) 手.push({ 題: 題, わけ: わけ, 先: 先 || '' }); }, 宿の = a.品.filter(function (x) { return !x.外; }), 出 = function (名) { return 宿の.filter(function (x) { return x.形 === 名; }).length; };
    if (!a.有.length) { 足す('まず、いまの数を1枚の写真で入れる', 'Xのプロフィールの画面を1枚渡すだけで、フォロワーと投稿ごとの数が入るよ', '写真'); return 手; }
    if (a.測 && 今 - a.測 > 7 * 日ms) 足す('数を新しくする', 'いちばん新しい数が ' + Math.floor((今 - a.測) / 日ms) + '日前のままだよ', '写真');
    if (!a.足りる) {
      var 少 = ['漫画', '絵つき', '文だけ'].map(function (n) { return [n, 出(n)]; }).sort(function (p, q) { return p[1] - q[1]; })[0]; 足す('次は「' + 少[0] + '」を1本', 'いまは くらべる材料を集める時。「' + 少[0] + '」は まだ' + 少[1] + '本で、これがそろうと 何が伸びるかを言えるようになるよ', '書く');
      if (a.フ && a.フ.数 < 50) 足す('近い話題の人の投稿に、1日1〜2回 返事をする', 'フォロワーが ' + a.フ.数 + '人の間は、投稿だけだと見てくれる人が増えにくいの。返事は、相手の所で名前を見てもらえるよ'); return 手;
    }
    var 良 = a.組々.filter(function (g) { return g.言える; }).sort(function (p, q) { return q.倍 - p.倍; })[0]; if (良) 足す('次の1週間は「' + 良.勝.名 + '」を1本ふやす', '「' + 良.負.名 + '」の ' + (Math.round(良.倍 * 10) / 10) + '倍 見られているよ（まん中の数で ' + 良.勝.中央 + ' と ' + 良.負.中央 + '）', '書く');
    if (a.プ >= 20 && a.フ && a.フ.差 != null && a.フ.差 <= a.プ * 0.02) 足す('固定した投稿と、自己紹介の1行目を見直す', 'プロフィールまで ' + a.プ + '回 来てくれたのに、フォローは ' + (a.フ.差 > 0 ? '+' : '') + a.フ.差 + '。来た人が最初に見る所だよ');
    var 返 = a.内[1][1]; if (返 != null && 返 < a.比.length * 0.1) 足す('ひとこと返したくなる終わり方を1本ためす', a.比.length + '本で 返信は ' + 返 + '。ぼやきで終わると「うちも」と返しやすいよ', '書く');
    if (!手.length) 足す('いまの形のまま、本数を続ける', 'まだ 大きな差は出ていないよ。もう10本たまったら もう一度くらべよう', '書く'); return 手;
  }
  // 書き出したファイル（CSV）→ 投稿の列。見出しは 英語の新しい形・前の形・日本語のどれでも
  function 表を読む(t) { var 行 = [], 列 = [], 字 = '', 中 = false; t = String(t).replace(/^\uFEFF/, ''); for (var i = 0; i < t.length; i++) { var c = t[i]; if (中) { if (c === '"') { if (t[i + 1] === '"') { 字 += '"'; i++; } else 中 = false; } else 字 += c; } else if (c === '"') 中 = true; else if (c === ',') { 列.push(字); 字 = ''; } else if (c === '\n' || c === '\r') { if (字 || 列.length) { 列.push(字); 行.push(列); 列 = []; 字 = ''; } } else 字 += c; } if (字 || 列.length) { 列.push(字); 行.push(列); } return 行; }
  var 見出し = { 文: /^(post|tweet) text$|^ポストの?(本文|テキスト)|^ツイート本文/i, リンク: /^(post link|tweet permalink|post permalink)$|リンク$/i, 時: /^(date|time)$|^日付|^時間/i, 見: /^impressions$|^インプレッション/i, 好: /^likes$|^いいね/i, 返: /^replies$|^返信/i, 広: /^(reposts|retweets)$|^リポスト$|^リツイート$/i, 栞: /^bookmarks$|^ブックマーク/i, プ: /^(profile visits|user profile clicks)$|^プロフィール/i, リ: /^url clicks$|^URLの?クリック/i, 開: /^detail expands$|^詳細/i, 追: /^(new follows|follows)$|^新しいフォロー/i };
  function ファイルを読む(t) { var 行 = 表を読む(t), 頭 = 行[0] || [], 所 = {}; Object.keys(見出し).forEach(function (k) { 頭.forEach(function (h, i) { if (所[k] == null && 見出し[k].test(h.trim())) 所[k] = i; }); }); if (所.見 == null || 所.文 == null && 所.リンク == null) return null; return 行.slice(1).map(function (r) { var v = {}; 順.forEach(function (k) { if (所[k] != null && r[所[k]] !== '' && r[所[k]] != null) v[k] = Number(String(r[所[k]]).replace(/,/g, '')); }); return { 文: 所.文 != null ? r[所.文] || '' : '', リンク: 所.リンク != null ? String(r[所.リンク] || '').trim() : '', 時: 所.時 != null ? Date.parse(r[所.時]) || 0 : 0, v: v }; }).filter(function (x) { return Object.keys(x.v).length; }); }

  function 作る(借) {
    var 要 = 借.要, 部 = 借.部, 台 = null, 物 = null, 計 = null, 忙 = false, 並べ = '新しい', 選 = null, 渡 = null;
    function 知(t) { 借.道具.知らせ.出す(t); }
    if (!document.getElementById('hb-形')) {
      var st = 要('style'); st.id = 'hb-形';
      st.textContent = '.hb-札々{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin:0 0 12px}@media(min-width:620px){.hb-札々{grid-template-columns:repeat(4,1fr)}}.hb-札{border:1px solid var(--枠);border-radius:var(--角);background:var(--面);color:var(--文字);padding:10px 12px;min-width:0}.hb-札>span{display:block;font-size:13px}.hb-札>b{display:block;font-size:30px;line-height:1.25;font-weight:700}.hb-札>small{display:block;font-size:12.5px;line-height:1.5;opacity:.8}' +
        '.hb-手{border-width:2px;border-color:var(--差し色)}.hb-手 b{display:block;font-size:17px;line-height:1.5}.hb-手 p{margin:4px 0 0;font-size:14px;line-height:1.65}.hb-手>div+div{border-top:1px solid var(--枠);margin-top:12px;padding-top:12px}.hb-柱{display:flex;align-items:flex-end;gap:2px;height:132px;border-bottom:1px solid var(--枠);margin:6px 0 0}.hb-柱>button{flex:1 1 0;max-width:44px;min-width:0;height:100%;padding:0;border:0;background:none;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;color:var(--文字)}.hb-柱 i{display:block;width:min(100%,24px);min-height:2px;border-radius:4px 4px 0 0;background:var(--差し色);opacity:.72}.hb-柱 button[aria-pressed=true] i{opacity:1}.hb-柱 small{font-size:12px;line-height:1.3}' +
        '.hb-下{font-size:13.5px;line-height:1.6;margin:8px 0 0;min-height:3.2em}.hb-組{margin:0 0 14px}.hb-組>b{display:block;margin:0 0 4px}.hb-行{display:grid;grid-template-columns:9.6em 1fr auto;gap:8px;align-items:center;font-size:13.5px;padding:3px 0}.hb-行>i{display:block;height:12px;border-radius:0 4px 4px 0;background:var(--差し色);min-width:2px}.hb-行[data-薄]>i{opacity:.42}.hb-行>span:last-child{font-variant-numeric:tabular-nums;text-align:right}' +
        '.hb-投{border:1px solid var(--枠);border-radius:var(--角);background:var(--面);color:var(--文字);margin:0 0 8px;padding:10px 12px}.hb-投>button{display:block;width:100%;text-align:left;border:0;background:none;color:inherit;padding:0;font:inherit;min-height:44px}.hb-投の文{display:block;font-size:15px;line-height:1.55;overflow-wrap:anywhere}.hb-投の数{display:flex;flex-wrap:wrap;gap:2px 14px;font-size:13.5px;margin-top:4px;font-variant-numeric:tabular-nums}.hb-数々{display:grid;grid-template-columns:repeat(auto-fill,minmax(8.2em,1fr));gap:8px;margin:10px 0 0}.hb-数々 label{font-size:13px;display:block}.hb .hb-数々 input{width:100%;box-sizing:border-box;font-size:16px;min-height:44px;padding:4px 8px;border:1px solid var(--枠);border-radius:8px;background:var(--面);color:var(--文字)}.hb-対{margin:0 0 12px;padding:0 0 12px;border-bottom:1px solid var(--枠)}.hb-対 select{width:100%!important;margin-top:6px;min-height:44px!important}.hb-線{display:block;width:100%;height:96px}.hb-端{display:flex;justify-content:space-between;font-size:12.5px}';
      document.head.appendChild(st);
    }
    function 数字(n) { return n == null ? 'まだ' : n >= 10000 ? (Math.round(n / 1000) / 10) + '万' : Number(n).toLocaleString('ja-JP'); }
    function 割(x) { return x == null ? 'まだ' : (Math.round(x * 1000) / 10) + '%'; }
    function 短日(s) { var m = /-(\d\d)-(\d\d)$/.exec(s); return m ? +m[1] + '/' + +m[2] : ''; }
    function 頭文(x, n) { var t = String(x.文 || '').replace(/\s+/g, ' '); return t.length > n ? t.slice(0, n) + '…' : t; }
    function 読む() { return 借.頼む({ 伸び: { 見る: true } }).then(function (r) { 物 = r; 計 = 計る(r, r.今 || Date.now()); 描き直す(); }, function (e) { if (!物) { 台.textContent = ''; 部.空(台, 借.わけ字(e)); 部.ボタン(台, { 絵: '🔄', 字: 'もう一度', 押す: 読む }); } else 知(借.わけ字(e)); }); }
    // ---------- 入れる口
    function 入れ口(親) {
      var c = 要('div', 'hs-札', 親), 選ぶ = 要('input', '', c); 選ぶ.type = 'file'; 選ぶ.accept = 'image/*,.csv,text/csv'; 選ぶ.multiple = true; 選ぶ.hidden = true; 選ぶ.onchange = function () { var f = [].slice.call(選ぶ.files); 選ぶ.value = ''; 渡された(f); };
      var b = 部.ボタン(c, { 絵: '📷', 字: 'Xの画面の写真から数を入れる', 形: '送る', 押す: function () { if (!忙) 選ぶ.click(); } }); b.style.width = '100%'; b.style.minHeight = '52px'; b.disabled = 忙; 入れ口.押す = function () { if (!忙) 選ぶ.click(); };
      要('p', 'hs-小', c, 計.測 ? 'いまの数は ' + 借.日(計.測) + ' に入れた分' : 'まだ1回も入れていないよ');
      var d = 要('details', '', c); d.style.margin = '4px 0 0'; 要('summary', '', d, 'どの画面を撮ればいい？'); var o = 要('ol', 'hs-順', d); 要('li', '', o, 'Xで自分のプロフィールを開いて、投稿が2〜3本見える所でスクショを1枚。フォロワーと、投稿ごとの表示・いいね・返信・リポストが入るよ'); 要('li', '', o, 'もっと見たい時は、投稿の下の棒グラフの印を押した画面も1枚。出ていれば、プロフィールを見た数・リンクを押した数も入るよ'); 要('li', '', o, 'パソコンのXで書き出したファイル（CSV）も、同じボタンから入れられるよ');
      要('p', 'hs-小', d, '写真は数を読む時に1回だけ、Googleの無料のAIに見せるよ（いちばん上の時計の段は切ってから）。DMや通知の画面は渡さないでね。写真は残さず、しまうのは数だけ'); 部.ボタン(d, { 絵: '✏', 字: '手で入れる', 形: '小', 押す: function () { 渡 = { 人: {}, 列: 計.品.filter(function (x) { return !x.外; }).slice(0, 8).map(function (x) { return { k: x.k, 文: x.文, v: {} }; }), 手: true }; 描き直す(); } });
    }
    function 写真を小さく(f) { return new Promise(function (ok, ng) { var u = URL.createObjectURL(f), im = new Image(); im.onload = function () { var w = im.naturalWidth, h = im.naturalHeight, 切 = h / w > 1.6 ? Math.round(h * 0.03) : 0, s = Math.min(1, 1800 / (h - 切), 1400 / w), c = document.createElement('canvas'); c.width = Math.round(w * s); c.height = Math.round((h - 切) * s); c.getContext('2d').drawImage(im, 0, 切, w, h - 切, 0, 0, c.width, c.height); URL.revokeObjectURL(u); ok(c.toDataURL('image/jpeg', 0.88)); }; im.onerror = function () { URL.revokeObjectURL(u); ng({ わけ: 'この写真は開けなかったよ。スクショ（PNG・JPEG）で試してね' }); }; im.src = u; }); }
    function 渡された(列) {
      if (!列.length || 忙) return; 忙 = true; 描き直す(); var 溜 = { 人: {}, 列: [] }, だめ = [], n = 0, 多 = 列.length > 8; 列 = 列.slice(0, 8); 知('数を読んでいるよ…');
      function 混ぜる(r) { Object.assign(溜.人, r.人 || {}); (r.列 || []).forEach(function (x) { var 前 = 溜.列.filter(function (y) { return x.k ? y.k === x.k : x.文 && y.文 === x.文; })[0]; if (前) Object.assign(前.v, x.v); else 溜.列.push(x); }); }
      列.reduce(function (p, f) { return p.then(function () { n++; if (列.length > 1) 知(n + '枚目を読んでいるよ…'); if (/\.csv$/i.test(f.name || '') || /csv/.test(f.type || '')) return f.text().then(function (t) { var a = ファイルを読む(t); if (!a || !a.length) throw { わけ: 'このファイルからは、投稿ごとの数が見つからなかったよ' }; return 借.頼む({ 伸び: { 合わせる: a.slice(0, 300) } }); }).then(混ぜる); return 写真を小さく(f).then(function (e) { return 借.頼む({ 伸び: { 読む: { 絵: e } } }); }).then(混ぜる); }).then(null, function (e) { だめ.push(借.わけ字(e)); }); }, Promise.resolve())
        .then(function () { 忙 = false; if (溜.列.length || Object.keys(溜.人).length) { 渡 = 溜; if (だめ.length) 知(だめ[0]); else if (多) 知('1回に8枚まで。先の8枚を読んだよ'); } else 知(だめ[0] || '数が見つからなかったよ'); 描き直す(); if (渡) try { 台.scrollIntoView({ block: 'start' }); } catch (e) { } });
    }
    function 数の欄(親, 名, 値, 変) { var l = 要('label', '', 親, 名), i = 要('input', '', l); i.type = 'number'; i.min = 0; i.inputMode = 'numeric'; if (値 != null) i.value = 値; i.oninput = function () { 変(i.value === '' ? null : Math.max(0, Math.round(+i.value))); }; }
    function 確かめ(親) { // 読んだ数を、しまう前に見て直す
      var c = 要('div', 'hs-札', 親); 要('b', '', c, 渡.手 ? '分かる数だけ入れてね' : 'この数で合ってる？'); 要('p', 'hs-小', c, '押して直せるよ。空の所は「まだ」のまま'); var g = 要('div', 'hb-数々', c); g.style.margin = '10px 0 14px'; 数の欄(g, 'フォロワー', 渡.人.フ, function (n) { 渡.人.フ = n; }); 数の欄(g, 'フォロー中', 渡.人.中, function (n) { 渡.人.中 = n; });
      渡.列.slice(0, 40).forEach(function (x, i) {
        var d = 要('div', 'hb-対', c), 投 = 計.品.filter(function (p) { return p.k === x.k; })[0]; 要('span', 'hb-投の文', d, 投 ? 頭文(投, 46) : x.文 ? '「' + 頭文(x, 40) + '」' : 'この画面の投稿');
        if (!渡.手 && (!投 || x.選べる)) { x.選べる = true; var s = 要('select', '', d), 足す = function (v, t) { var o = 要('option', '', s, t); o.value = v; }; s.setAttribute('aria-label', 'どの投稿の数か'); 足す('', x.文 ? '宿の外で出した投稿として入れる' : 'どの投稿の数か選んでね'); 計.品.slice(0, 60).forEach(function (p) { 足す(p.k, (p.出る ? 借.日(p.出る) + ' ' : '') + 頭文(p, 24)); }); 足す('-', '入れない'); s.value = x.捨 ? '-' : x.k || ''; s.onchange = function () { x.捨 = s.value === '-'; x.k = x.捨 ? '' : s.value; }; }
        var q = 要('div', 'hb-数々', d); 順.filter(function (k) { return 渡.手 ? /見|好|返|広|栞|プ/.test(k) : x.v[k] != null || /見|好|返|広/.test(k); }).forEach(function (k) { 数の欄(q, 名々[k], x.v[k], function (n) { x.v[k] = n; }); });
      });
      if (渡.列.length > 40) 要('p', 'hs-小', c, 'ほか' + (渡.列.length - 40) + '本も一緒に入るよ'); var 押 = 要('div', 'hs-押す', c), b = 部.ボタン(押, { 絵: '✅', 字: 'この数で入れる', 形: '送る', 押す: function () { しまう(b); } }); 部.ボタン(押, { 字: 'やめる', 押す: function () { 渡 = null; 描き直す(); } });
    }
    function しまう(b) {
      var 数か = function (v) { return Object.keys(v).some(function (k) { return v[k] != null; }); }, 列 = 渡.列.filter(function (x) { return !x.捨 && 数か(x.v); }); if (列.some(function (x) { return !x.k && !x.文; })) return 知('どの投稿の数か、選んでね'); b.disabled = true;
      借.頼む({ 伸び: { 入れる: { 人: 渡.人, 列: 列.map(function (x) { return x.k ? { k: x.k, v: x.v } : { 外: { 文: x.文, リンク: x.リンク || '', 時: x.時 || 0 }, v: x.v }; }) } } }).then(function (r) { 渡 = null; 知(r.数 ? '数を入れたよ' : '前と同じ数だったよ'); return 読む(); }, function (e) { b.disabled = false; 知(借.わけ字(e)); });
    }
    // ---------- 見せる
    function 札(親, 名, 数, 小) { var c = 要('div', 'hb-札', 親); 要('span', '', c, 名); 要('b', '', c, 数); 要('small', '', c, 小 || ''); }
    function 差の字(p) { return p.差 == null ? '次に入れると 増え方が出るよ' : (p.差 > 0 ? '▲ +' + p.差 : p.差 < 0 ? '▼ ' + p.差 : '±0') + '（' + 短日(p.前の日) + 'から）'; }
    function 描き直す() {
      if (!台) return; if (!計) { 台.textContent = ''; 部.様子(台, '数を出しているよ…'); return; } 台.textContent = ''; if (渡) return 確かめ(台); var a = 計;
      var g = 要('div', 'hb-札々', 台); 札(g, 'フォロワー', a.フ ? 数字(a.フ.数) : 'まだ', a.フ ? 差の字(a.フ) : 'プロフィールの写真で入るよ'); 札(g, '表示された数', 数字(a.見), a.有.length ? a.有.length + '本の合計' : ''); 札(g, '反応', 数字(a.反), a.率 != null ? '表示の ' + 割(a.率) : 'いいね・返信・リポスト・ブックマーク'); 札(g, 'プロフィールを見た', 数字(a.プ), a.プ == null ? '投稿のくわしい画面の写真で入るよ' : 'フォロー中 ' + (a.中 ? 数字(a.中.数) : 'まだ'));
      if (a.プ == null && a.中) 要('p', 'hs-小', 台, 'フォロー中 ' + 数字(a.中.数) + (a.中.差 ? '（' + 差の字(a.中) + '）' : '')).style.margin = '-4px 0 12px';
      部.見出し(台, '次の一手'); var 手 = 要('div', 'hs-札 hb-手', 台); a.手.forEach(function (t) { var d = 要('div', '', 手); 要('b', '', d, t.題); 要('p', '', d, t.わけ); if (t.先) 部.ボタン(要('div', 'hs-押す', d), t.先 === '書く' ? { 絵: '✍', 字: '書く', 形: '小', 押す: function () { 借.移る('書く'); } } : { 絵: '📷', 字: '写真を渡す', 形: '小', 押す: function () { 入れ口.押す(); } }); });
      入れ口(台);
      if (a.有.length) {
        部.見出し(台, '何が伸びた？'); var c = 要('div', 'hs-札', 台); 要('p', 'hs-小', c, a.足りる ? '棒は、1本あたりの表示（まん中の数）。' + 組の本 + '本以上そろって ' + 勝ち + '倍ちがう時だけ「伸びた」と言うよ' : '⏳ まだ数が少ないよ。あと' + a.あと + '本 数がそろうと くらべられるの。下は いまのところの様子').style.margin = '0 0 12px';
        a.組々.forEach(function (q) { if (!q.行.length) return; var d = 要('div', 'hb-組', c), 大 = Math.max.apply(null, q.行.map(function (r) { return r.中央; }).concat(1)); 要('b', '', d, q.題 + (q.言える ? '　👑 ' + q.勝.名 : '')); q.行.forEach(function (r) { var e = 要('div', 'hb-行', d); if (!a.足りる || r.本 < 組の本) e.setAttribute('data-薄', ''); 要('span', '', e, r.名); 要('i', '', e).style.width = Math.max(1, r.中央 / 大 * 100) + '%'; 要('span', '', e, 数字(Math.round(r.中央)) + '（' + r.本 + '本' + (r.率 ? '・反応' + 割(r.率) : '') + '）'); }); if (a.足りる && !q.言える) 要('div', 'hs-小', d, 'まだ はっきりした差は出ていないよ'); });
        if (!a.比.length) 要('p', 'hs-小', c, '出してから1日たった投稿だけを くらべるよ。あしたの数を入れると ここに出るの'); 部.見出し(台, '投稿ごとの表示'); 柱(a);
        var 反札 = 要('div', 'hs-札', 台), 大 = Math.max.apply(null, a.内.map(function (r) { return r[1] || 0; }).concat(1)); 要('b', '', 反札, '反応と、その先'); a.内.concat([['プロフィールを見た', a.プ], ['リンクを押した', a.リ], ['そこからフォロー', a.追]]).forEach(function (r) { var e = 要('div', 'hb-行', 反札); 要('span', '', e, r[0]); 要('i', '', e).style.cssText = 'width:' + Math.min(100, (r[1] || 0) / 大 * 100) + '%;visibility:' + (r[1] ? 'visible' : 'hidden'); 要('span', '', e, 数字(r[1])); });
      }
      var フ列 = a.人.filter(function (r) { return r.フ != null; }); if (フ列.length > 1) { 部.見出し(台, 'フォロワーの動き'); 線(フ列); } 投稿の列(a);
    }
    function 柱(a) {
      var 列 = a.有.slice().sort(function (p, q) { return p.出る - q.出る; }).slice(-14), 大 = Math.max.apply(null, 列.map(function (x) { return x.最.見; }).concat(1)), c = 要('div', 'hs-札', 台), g = 要('div', 'hb-柱', c), 下 = 要('p', 'hb-下', c), 最 = 列.filter(function (x) { return x.最.見 === 大; })[0]; g.setAttribute('role', 'group'); g.setAttribute('aria-label', '投稿ごとの表示。左が古い');
      function 言う(x) { 下.textContent = (x.出る ? 借.日(x.出る) + '　' : '') + '表示 ' + 数字(x.最.見) + (x.反 != null ? '・反応 ' + x.反 : '') + (x.若い ? '（出して1日たつ前の数）' : '') + '\n' + 頭文(x, 44); 下.style.whiteSpace = 'pre-line'; [].forEach.call(g.children, function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-k') === x.k)); }); }
      列.forEach(function (x) { var b = 要('button', '', g); b.type = 'button'; b.setAttribute('data-k', x.k); b.setAttribute('aria-label', 頭文(x, 20) + ' 表示 ' + x.最.見); if (x === 最 || x === 列[列.length - 1]) 要('small', '', b, 数字(x.最.見)); 要('i', '', b).style.height = Math.round(x.最.見 / 大 * 108) + 'px'; b.onclick = function () { 言う(x); }; b.onmouseenter = function () { 言う(x); }; }); 言う(列[列.length - 1]);
    }
    function 線(列) { var c = 要('div', 'hs-札', 台), N = 'http://www.w3.org/2000/svg', s = document.createElementNS(N, 'svg'), p = document.createElementNS(N, 'polyline'), 始 = Date.parse(列[0].日), 幅 = Date.parse(列[列.length - 1].日) - 始 || 1, 小 = Math.min.apply(null, 列.map(function (r) { return r.フ; })), 大 = Math.max.apply(null, 列.map(function (r) { return r.フ; })), 開 = 大 - 小 || 1; s.setAttribute('viewBox', '0 0 300 96'); s.setAttribute('preserveAspectRatio', 'none'); s.setAttribute('class', 'hb-線'); s.setAttribute('role', 'img'); s.setAttribute('aria-label', 'フォロワー ' + 列[0].フ + ' から ' + 列[列.length - 1].フ); p.setAttribute('points', 列.map(function (r) { return (4 + 292 * (Date.parse(r.日) - 始) / 幅).toFixed(1) + ',' + (88 - 80 * (r.フ - 小) / 開).toFixed(1); }).join(' ')); p.setAttribute('fill', 'none'); p.setAttribute('stroke', 'currentColor'); p.setAttribute('stroke-width', '2'); p.setAttribute('vector-effect', 'non-scaling-stroke'); p.setAttribute('stroke-linejoin', 'round'); s.appendChild(p); c.appendChild(s); var d = 要('div', 'hb-端', c); 要('span', '', d, 短日(列[0].日) + '　' + 列[0].フ + '人'); 要('span', '', d, 短日(列[列.length - 1].日) + '　' + 列[列.length - 1].フ + '人'); }
    function 投稿の列(a) {
      部.見出し(台, '投稿ごと'); if (!a.品.length) return 部.空(台, 'まだ X に出た投稿がないよ'); var 段 = 要('div', 'hs-段', 台), s = 要('select', '', 段); s.setAttribute('aria-label', '並べ方'); ['新しい', '表示が多い', '反応が多い'].forEach(function (n) { var o = 要('option', '', s, n + '順'); o.value = n; }); s.value = 並べ; s.onchange = function () { 並べ = s.value; 列を(); }; var 箱 = 要('div', '', 台);
      function 列を() {
        箱.textContent = ''; var 値 = function (x) { return 並べ === '新しい' ? x.出る : 並べ === '表示が多い' ? (x.最.見 == null ? -1 : x.最.見) : (x.反 == null ? -1 : x.反); }; a.品.slice().sort(function (p, q) { return 値(q) - 値(p); }).slice(0, 60).forEach(function (x) {
          var c = 要('div', 'hb-投', 箱), b = 要('button', '', c); b.type = 'button'; b.setAttribute('aria-expanded', String(選 === x.k)); 要('span', 'hb-投の文', b, 頭文(x, 60)); var d = 要('span', 'hb-投の数', b); 要('span', '', d, (x.出る ? 借.日(x.出る) : '') + (x.形 ? '・' + x.形 : x.外 ? '・宿の外から' : '')); if (x.最.見 == null) 要('span', '', d, '数は まだ'); else [['👁', x.最.見], ['♥', x.最.好], ['💬', x.最.返], ['🔁', x.最.広]].forEach(function (r) { if (r[1] != null) 要('span', '', d, r[0] + ' ' + 数字(r[1])); });
          b.onclick = function () { 選 = 選 === x.k ? null : x.k; 列を(); }; if (選 !== x.k) return;
          var g = 要('div', 'hb-数々', c); 順.forEach(function (k) { var e = 要('div', '', g); 要('div', 'hs-小', e, 名々[k]).style.margin = '0'; 要('b', '', e, 数字(x.最[k])); }); if (x.率 != null) { var e = 要('div', '', g); 要('div', 'hs-小', e, '反応の割合').style.margin = '0'; 要('b', '', e, 割(x.率)); }
          if (x.測日) 要('p', 'hs-小', c, 短日(x.測日) + ' に入れた数'); var 押 = 要('div', 'hs-押す', c); 部.ボタン(押, { 絵: '✏', 字: '数を直す', 形: '小', 押す: function () { 渡 = { 人: {}, 手: true, 列: [{ k: x.k, 文: x.文, v: Object.assign({}, x.最) }] }; 描き直す(); try { 台.scrollIntoView({ block: 'start' }); } catch (e) { } } }); if (/^https:\/\//.test(x.リンク)) { var l = 要('a', '', 押, 'Xで見る'); l.href = x.リンク; l.target = '_blank'; l.rel = 'noopener noreferrer'; l.style.alignSelf = 'center'; }
          if (x.測日) 部.ボタン(押, { 絵: '🗑', 字: 'この日の数を消す', 形: '小', 押す: function (ev) { ev.currentTarget.disabled = true; 借.頼む({ 伸び: { 外す: { k: x.k, 日: x.測日 } } }).then(function () { 知('消したよ'); return 読む(); }, function (e) { 知(借.わけ字(e)); }); } });
        });
      }
      列を();
    }
    return { 描く: function (親) { 親.textContent = ''; 台 = 要('div', 'hb', 親); 描き直す(); return 読む(); } };
  }
  if (typeof module === 'object' && module.exports) module.exports = { 計る: 計る, ファイルを読む: ファイルを読む }; else { 根.発信の伸び = 作る; 作る.計る = 計る; }
})(typeof window === 'object' ? window : this);
