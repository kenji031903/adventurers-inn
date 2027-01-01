// 「漫画を作る」の画面の中身（版1）2026-12-29。塊/漫画の部屋.js が、部屋を初めて開いた時に読む
//  ・作る = 選ぶ（初めは全部おまかせ）→ 案3つ（字だけ）→ 1つ選ぶと 場面 → 絵 → X の下書き
//  ・できた = 絵の付いた下書きの棚。いくつも選んで 共有。直すのは 作業場の漫画の編集。下書きの正本は 発信の倉の1つだけ（ここは並べるだけ）
//  ・日記から作った物は、絵の頼みにも 話の中身を渡さない（表情だけ）。ひなた（読み分け）にも 題やせりふを渡さない（外へ）
window.漫画の部屋の中 = function (道具, 親) {
  var 部 = 道具.部品, 要 = 部.要, 蔵 = 道具.しまう, 子々 = ['愛莉', '奈央', 'ミスト', 'ヒナタ', 'セツナ'];
  var 選々 = {
    型: { 名: '型', 列: 2, 並び: [['', 'おまかせ'], ['新', '新しく考えて'], ['縦', '縦4コマ'], ['横', '横書き4コマ'], ['掲示板', '掲示板'], ['グループ', 'グループチャット']] },
    画風: { 名: '画風', 列: 2, 並び: [['', 'おまかせ'], ['いつもの', 'いつもの'], ['白黒', '白黒'], ['カラー', 'カラー'], ['劇画', '劇画'], ['オチだけ劇画', 'オチだけ劇画']] },
    子: { 名: '出る子', 列: 3, 何人も: true, 並び: [['', 'おまかせ']].concat(子々.map(function (n) { return [n, n]; })) },
    ネタ: { 名: 'ネタ', 列: 3, 並び: [['', 'おまかせ'], ['ネタ帳', 'ネタ帳'], ['日記', '日記'], ['外', '外の掲示板'], ['季節', '季節や何の日'], ['自分', '自分で書く']] }
  };
  var 型の名 = { 縦: '縦4コマ', 横: '横書き4コマ', 掲示板: '掲示板', グループ: 'グループチャット' };
  var P = Object.assign({ 型: '', 画風: '', 描く: true, 子: [], ネタ: '', 文: '' }, 蔵.読む('選び', null) || {}), 案々 = 蔵.読む('案', null) || [], 待日記 = 蔵.読む('日記待ち', null), 覚え = 蔵.読む('覚え', {}) || {};
  var 今の面 = '作る', 考中 = false, 様 = '', 描列 = Promise.resolve(), 描数 = 0, 描様 = '', 棚 = null, 棚中 = null, 絵手 = {}, 絵待 = {}, 選 = [], 見えて = false, 所 = {}, 見張 = null;
  function 口() { var m = window.編集の品 && window.編集の品.漫画; if (!m || !m.作る口) throw { わけ: '発信の部屋が まだ読めていないよ。宿を開き直してね' }; return m; }
  function 知(t) { 道具.知らせ.出す(t); }
  function わけ(e, 他) { return (e && e.わけ) || 他; }
  function しまう選び() { 蔵.書く('選び', P); }

  if (!document.getElementById('mh-形')) { var st = 要('style', '', document.head, '.mh-場{flex:1 1 0;min-height:0;overflow:auto;padding:4px 12px 20px;box-sizing:border-box}.mh-格{display:grid;grid-auto-rows:1fr;gap:8px;margin:0 0 14px}.mh-格>button{min-width:0;min-height:46px;padding:6px 4px;font:inherit;font-size:15px;line-height:1.25;border:1px solid var(--枠);border-radius:var(--角);background:var(--面);color:var(--文字);cursor:pointer}.mh-格>button[aria-pressed=true]{background:var(--差し色);border-color:var(--差し色);color:var(--差し色の上の字);font-weight:700}.mh-名{margin:0 0 6px;font-size:14px;font-weight:700}.mh-入{width:100%}.mh-札{border:1px solid var(--枠);border-radius:var(--角);background:var(--面);color:var(--文字);padding:12px;margin:0 0 12px}.mh-札 h3{margin:0 0 4px;font-size:17px}.mh-小{font-size:13px;line-height:1.6;color:var(--薄い文字);margin:0 0 8px}.mh-話{margin:0 0 10px;padding:0;list-style:none;font-size:15px;line-height:1.6}.mh-話 li{margin:0 0 4px}.mh-話 b{font-size:13px;margin-right:6px}.mh-大{display:flex}.mh-大>button{flex:1 1 0;justify-content:center;min-height:48px}.mh-棚{display:grid;grid-template-columns:repeat(auto-fill,minmax(148px,1fr));gap:10px}.mh-棚>button{position:relative;min-width:0;padding:6px;font:inherit;text-align:left;border:2px solid var(--枠);border-radius:var(--角);background:var(--面);color:var(--文字);cursor:pointer}.mh-棚>button[aria-pressed=true]{border-color:var(--差し色)}.mh-棚 .mh-絵{display:block;width:100%;aspect-ratio:3/4;object-fit:contain;background:#fff;border-radius:6px}.mh-棚 span{display:block;font-size:13px;line-height:1.4;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-top:4px}.mh-棚 i{position:absolute;top:10px;right:10px;min-width:26px;height:26px;line-height:26px;text-align:center;font-style:normal;font-weight:700;border-radius:13px;background:var(--差し色);color:var(--差し色の上の字)}.mh-新{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.mh-新 img{width:128px;height:64px;object-fit:cover;border-radius:6px}.mh-列{flex:none;padding:6px 12px}'); st.id = 'mh-形'; }
  親.textContent = ''; var 札 = 部.札たち(親, [{ 名: '作る', 絵: '✏️' }, { 名: 'できた', 絵: '📚' }], function (n) { 今の面 = n; 塗る(); }), 列箱 = 要('div', 'mh-列', 親), 場 = 要('div', 'mh-場', 親);
  var 列 = window.ボタンの列.作る([], { 名: 'できた漫画', 多くて: 4 }); 列箱.appendChild(列.箱);

  // ================ 作る ================
  function 格子(名) {
    var s = 選々[名]; 要('p', 'mh-名', 場, s.名); var g = 要('div', 'mh-格', 場); g.style.gridTemplateColumns = 'repeat(' + s.列 + ',minmax(0,1fr))'; g.setAttribute('role', 'group'); g.setAttribute('aria-label', s.名);
    s.並び.forEach(function (x) { var b = 要('button', '', g, x[1]); b.type = 'button'; b.setAttribute('aria-pressed', 選んだか(名, x[0]) ? 'true' : 'false'); b.onclick = function () { 決める(名, x[0]); }; });
    return g;
  }
  function 選んだか(名, 値) { return 名 === '子' ? (値 ? P.子.indexOf(値) >= 0 : !P.子.length) : P[名] === 値; }
  function 決める(名, 値) {
    if (名 === '子') P.子 = !値 ? [] : P.子.indexOf(値) >= 0 ? P.子.filter(function (n) { return n !== 値; }) : 子々.filter(function (n) { return n === 値 || P.子.indexOf(n) >= 0; }); else P[名] = 値;
    if (/劇画/.test(P.画風) && (P.型 === '掲示板' || P.型 === 'グループ')) { if (名 === '型') P.画風 = ''; else P.型 = ''; 知('劇画は4コマだけだよ。もう片方は おまかせに戻したよ'); }
    しまう選び(); if (今の面 === '作る') { var y = 場.scrollTop; 塗る(); 場.scrollTop = y; if (名 === 'ネタ' && 値 === '自分' && 所.文) 所.文.focus(); }
  }
  function 作るを塗る() {
    格子('型'); 格子('画風'); var g = 要('div', 'mh-格', 場), t = 要('button', 'mh-入', g, (P.描く ? '✓ ' : '') + '合う絵がなければ新しく描く'); t.type = 'button'; t.setAttribute('aria-pressed', P.描く ? 'true' : 'false'); t.onclick = function () { P.描く = !P.描く; しまう選び(); var y = 場.scrollTop; 塗る(); 場.scrollTop = y; };
    格子('子'); 格子('ネタ'); 所.文 = null; if (P.ネタ === '自分') { 所.文 = 部.欄(場, { 字: 'どんな話？', 複数: true, 値: P.文, 印: '例: 名前を3回も聞きまちがえた' }); 所.文.maxLength = 400; 所.文.oninput = function () { P.文 = 所.文.value; しまう選び(); }; }
    if (P.ネタ === 'ネタ帳') { var n = 要('div', 'mh-新', 場); 所.帳 = 部.様子(n, 'ネタ帳を見ているよ…'); 部.ボタン(n, { 絵: '🧺', 字: 'いま集める', 形: '小', 押す: ネタを集める }); 帳を数える(); }
    var 大 = 要('div', 'mh-大', 場); 所.出す = 部.ボタン(大, { 絵: '💡', 字: 考中 ? '考えているよ…' : 案々.length ? '案をもう3つ' : '案を3つ出す', 形: '送る', 押す: 案を出す }); 所.出す.disabled = 考中;
    所.様 = 要('p', 'mh-小', 場, 様 || 描様); 所.様.setAttribute('role', 'status'); 所.案 = 要('div', '', 場); 案々.forEach(案の札);
  }
  function 帳を数える() { var q = 所.帳; try { 口().作る口({ する: 'ネタ' }).then(function (r) { q.textContent = r.ネタ.length ? 'ネタが ' + r.ネタ.length + 'こ あるよ' : 'まだ空だよ'; }, function (e) { q.textContent = わけ(e, '読めなかったよ'); }); } catch (e) { q.textContent = わけ(e, '読めなかったよ'); } }
  function ネタを集める() { var q = 所.帳; q.textContent = '宿の話から集めているよ…'; 口().作る口({ する: 'ネタ集め' }).then(function (r) { q.textContent = r.数 ? r.数 + 'こ 増えたよ' : r.わけ || '新しいネタは無かったよ'; }, function (e) { q.textContent = わけ(e, '集められなかったよ'); }); }
  function 案の札(a, i) {
    var c = 要('section', 'mh-札', 所.案); 要('h3', '', c, a.題); 要('p', 'mh-小', c, [型の名[a.型], a.画風 || '', a.仕掛け ? 'しかけ: ' + a.仕掛け : '', a.ねらい].filter(Boolean).join('・')); var u = 要('ol', 'mh-話', c);
    (a.言 || a.コマ.reduce(function (p, k, n) { return p.concat(k.せりふ.map(function (r, m) { return Object.assign({ 番: m ? '' : n + 1 }, r); })); }, [])).forEach(function (r) { var l = 要('li', '', u); 要('b', '', l, (r.番 ? r.番 + ' ' : '') + r.だれ); 要('span', '', l, String(r.言葉).replace(/\n/g, '')); });
    var b = 部.ボタン(c, { 絵: '🖌', 字: a.済 ? 'できたよ。もう1本描く' : a.描中 ? '描いているよ…' : 'これを描く', 形: '小', 押す: function () { 描く(a); } }); b.disabled = !!a.描中;
  }
  function 札の棚() { var v = 蔵.そろえて読む('絵の札', null); return Array.isArray(v) ? v : []; }
  function 頼む形() { return { 型: P.型 === '新' ? '' : P.型, 新: P.型 === '新', 画風: P.画風, 描く: P.描く, 子: P.子, ネタ: P.ネタ || 'おまかせ', 文: P.ネタ === '自分' ? P.文 : '', 札: 札の棚().slice(-40).map(function (s, i) { return { 番: i + 1, だれ: s.だれ, 向く: s.向く, 印: s.印 }; }) }; }
  function 様に(t) { 様 = t; if (所.様) 所.様.textContent = t || 描様; }
  function 案が来た(r, q, 日記) { // 番は 頼んだ時の札の番（待つ間に札が増えても ずれない）
    案々 = r.案.map(function (a) { a.画風 = a.画風 || P.画風 || ''; if (日記) a.日記 = true; (a.コマ || []).forEach(function (k) { var s = k.札 && q.札[k.札 - 1]; if (s) k.貼る = { 印: s.印, だれ: s.だれ }; delete k.札; if (日記) delete k.新; }); return a; }); 蔵.書く('案', 案々); 考中 = false; 様 = ''; if (今の面 === '作る') { 塗る(); if (見えて && 所.案.scrollIntoView) 所.案.scrollIntoView({ block: 'start' }); } if (!見えて) 知('💬 漫画の案が3つできたよ'); }
  function 案を出す() {
    if (考中) return; if (P.ネタ === '自分' && !P.文.trim()) { 様に('どんな話にしたいか、一言だけ書いてね'); if (所.文) 所.文.focus(); return; } var q = 頼む形(), 前; 考中 = true; 様 = q.ネタ === '日記' ? 'パソコンの子が日記を読んで考えるよ。届いたら ここに出るね' : '3つ考えているよ。30秒くらい…'; 塗る();
    try {
      if (q.ネタ === '日記') return 日記に頼む(q);
      口().作る口(Object.assign({ する: '案' }, q)).then(function (r) { 案が来た(r, q); if (q.ネタ !== '自分' && r.使) r.使.forEach(function (id) { 口().作る口({ する: 'ネタ状', id: id, へ: 'しまう' }).then(null, function () { }); }); }, だめ);
    } catch (e) { だめ(e); }
    function だめ(e) { 考中 = false; 様 = わけ(e, '案が出せなかったよ。電波を見て、もう一度押してね'); if (今の面 === '作る') 塗る(); }
  }
  // 日記: 中身は門にも無料のAIにも渡さない。頼みの形だけを門からもらい、パソコンのマスコットが 日記を読むだけで考える
  function 日記に頼む(q) {
    return 口().作る口(Object.assign({}, q, { する: '案の頼み' })).then(function (r) {
      待日記 = { 行: '文書:漫画-' + Date.now().toString(36), q: q, 時: Date.now() }; 蔵.書く('日記待ち', 待日記);
      道具.掲示板.出す(道具.合図.文書の手紙, { 行: 待日記.行, 文: '【漫画の案】冒険の書（日記）を読むだけで開いて、最近の中から 笑える小さな出来事を3つ選び、下の決まりで漫画の案を3つ考えてね。日記には何も書かない。日記の文はそのまま写さない。人の名・仕事・家族・体・お金の話は使わない。外の係（ほかのAI）には渡さない。返事は JSON だけ（前後に言葉を付けない）。\n\n' + r.頭 });
    }).then(null, function (e) { 考中 = false; 様 = わけ(e, '頼めなかったよ。もう一度押してね'); if (今の面 === '作る') 塗る(); });
  }
  function 返事(d) {
    if (!待日記 || d.行 !== 待日記.行) return; if (d.途中 || !d.文) { if (d.状態 && /だめ|失敗|止/.test(String(d.状態))) { 考中 = false; 待日記 = null; 蔵.書く('日記待ち', null); 様に('返事がもらえなかったよ。もう一度押してね'); if (今の面 === '作る') 塗る(); } return; }
    var q = 待日記.q, m = /\{[\s\S]*\}/.exec(d.文), 物 = null; try { 物 = JSON.parse(m[0]); } catch (e) { } 待日記 = null; 蔵.書く('日記待ち', null); if (!物) { 考中 = false; 様 = '案の形で返ってこなかったよ。もう一度押してね'; if (今の面 === '作る') 塗る(); return; }
    口().作る口(Object.assign({}, q, { する: '案を受ける', 物: 物 })).then(function (r) { 案が来た(r, q, true); }, function (e) { 考中 = false; 様 = わけ(e, '案を受けとれなかったよ'); if (今の面 === '作る') 塗る(); });
  }

  // ================ 案 → 場面 → 絵 → 下書き ================
  function 場面に(a) {
    var b; if (a.型 === '横') b = window.よこ漫画.起こす({ 題: a.題, 作り話: true, コマ: a.コマ.map(function (k) { return { 絵: k.絵, せりふ: k.せりふ }; }) });
    else if (a.型 === '縦') b = { 形: '四コマ', 題: a.題, 作り話: true, 場: '', コマ: a.コマ.map(function (k) { return { 絵: k.絵 || '', 言: k.せりふ.map(function (r) { return { だれ: r.だれ, 表情: r.表情, 言葉: r.言葉 }; }) }; }) };
    else { var 時 = new Date(2026, 0, 1, 18, 5 + Math.floor(Math.random() * 40)); b = { 形: a.型, 題: a.題, 作り話: true, 言: a.言.map(function (r, i) { var t = new Date(+時 + i * 6e4); return { だれ: r.だれ, 言葉: r.言葉, 表情: r.表情, 時: t.getHours() + ':' + ('0' + t.getMinutes()).slice(-2) }; }) }; }
    return b;
  }
  function 画風を当てる(b, 風) { delete b.色; if (風 === '白黒') b.色 = '白黒'; else if (風 === 'カラー') { b.絵柄 = {}; 子々.forEach(function (n) { b.絵柄[n] = 'カラー漫画'; }); } else if (風 === 'いつもの' && b.組 !== 'よこ') delete b.絵柄; }
  var 顔の字 = { おどろく: '目を大きく見ひらいて、ひどくおどろいた顔', おこる: '歯をくいしばって、はげしくおこった顔', なく: '大つぶの涙を流す顔', こまる: '冷や汗をかいて、追いつめられた顔', ジト目: '冷たい目でじっと見る顔', 高笑い: '胸をそらして大笑いする顔', 悪だくみ: '影の中で にやりと笑う顔', わらう: '力強く笑う顔' };
  function 絵の頼み(k, 劇, 秘) { var r = (k.言 || []).filter(function (q) { return q.だれ !== 'うちの人間'; })[0] || {}, 顔 = 顔の字[r.表情] || '「' + (r.表情 || 'きょとん') + '」の表情の顔'; return { だれ: r.だれ || '', 表情: r.表情 || '', 文: (秘 || !k.絵 ? '' : k.絵 + '。') + 顔 + (劇 ? '。顔を大きく、まわりに集中線と濃い影' : '') }; }
  function 縮める(e) { return new Promise(function (ok, ng) { var i = new Image(); i.onerror = function () { ng(new Error('絵が開けない')); }; i.onload = function () { var s = Math.min(1, 1344 / Math.max(i.naturalWidth, i.naturalHeight)), c = document.createElement('canvas'), 質 = [0.9, 0.8, 0.7, 0.55], 出 = ''; c.width = Math.round(i.naturalWidth * s); c.height = Math.round(i.naturalHeight * s); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); for (var n = 0; n < 質.length; n++) { 出 = c.toDataURL('image/jpeg', 質[n]); if (出.length < 7.5e5) break; } ok(出); }; i.src = e; }); }
  // コマ1つに新しい絵を描いて入れる → 描いた物の覚え
  function コマを描く(k, 劇, 秘) {
    var q = 絵の頼み(k, 劇, 秘), 手 = 口().描く口; if (!q.だれ) return Promise.reject({ わけ: 'このコマは、だれも出ていないから描けないの' });
    return 手.すぐ({ 文: q.文, 手本: q.だれ, 形: 'コマ', 画風: 劇 ? '劇画' : undefined }).then(function (r) { if (!r || !r.絵) throw { わけ: r && (r.だめ || r.わけ) || '絵が描けなかったよ', いっぱい: r && r.いっぱい }; return 縮める(r.絵); }).then(function (e) { return 手.置く(e).then(function (r) { if (!r || !r.印) throw r || {}; return window.コマの絵.覚える(r.印, e).then(function () { window.コマの絵.入れる(k, { 範囲: '全体', 印: r.印, だれ: q.だれ }); return { 印: r.印, だれ: q.だれ, 表情: q.表情, 画風: 劇 ? '劇画' : 'カラー', 向く: 秘 ? (q.表情 || '') + 'の顔' : (k.絵 || q.表情) }; }); }); });
  }
  function 絵に(b) { return window.四コマを用意(JSON.stringify(b)).then(function (四) { var c = document.createElement('canvas'); return 四.場面を描く(c, b).then(function () { if ((c.画の無い || []).length) throw { わけ: 'コマの絵が読めなかったよ。電波を見て、もう一度ためしてね' }; return { e: c.toDataURL('image/jpeg', 0.88), 替: 四.替わりの字(b), 版: 四.版 }; }); }); }
  function 描き様(t) { 描様 = t; if (所.様 && !様) 所.様.textContent = t; }
  function 順に(仕) { function 済み() { 描数--; if (!描数) 描き様(''); } 描数++; var p = 描列.then(仕).then(function (v) { 済み(); return v; }, function (e) { 済み(); throw e; }); 描列 = p.then(function () { }, function () { }); return p; }
  function 描く(a) {
    if (a.描中) return; a.描中 = true; if (今の面 === '作る') { var y = 場.scrollTop; 塗る(); 場.scrollTop = y; } var 新々 = [], 困 = '';
    順に(function () {
      描き様('「' + a.題 + '」を描いているよ…'); return window.四コマを用意('').then(function () {
        var b = 場面に(a), 風 = a.画風, 描き = []; 画風を当てる(b, 風); (b.コマ || []).forEach(function (k, i) { var m = a.コマ[i], 劇 = 風 === '劇画' || (風 === 'オチだけ劇画' && i === 3); if (劇) 描き.push([k, true]); else if (m.貼る) window.コマの絵.入れる(k, { 範囲: '全体', 印: m.貼る.印, だれ: m.貼る.だれ }); else if (m.新 && P.描く) 描き.push([k, false]); });
        return 描き.reduce(function (p, x, i) { return p.then(function () { if (困) return; 描き様('「' + a.題 + '」の新しい絵を描いているよ… ' + (i + 1) + '/' + 描き.length); return コマを描く(x[0], x[1], a.日記).then(function (n) { 新々.push(n); }, function (e) { 困 = わけ(e, '新しい絵が描けなかったよ'); }); }); }, Promise.resolve()).then(function () { return 絵に(b).then(function (絵) { return 置く(a, b, 絵); }); });
      });
    }).then(function (id) {
      a.描中 = false; a.済 = true; 蔵.書く('案', 案々); 覚え[id] = { 日記: a.日記 || undefined, 新: 新々, 時: Date.now() }; 覚えをしまう(); 棚 = null; 選 = [id]; 知(困 ? '「' + a.題 + '」ができたよ。ただ、' + 困 + '。そこは いつもの絵にしてあるよ' : '💬 「' + a.題 + '」ができたよ'); if (見えて && 今の面 === 'できた') 棚を出す(); else if (見えて && !描数) 札.選ぶ('できた'); else if (今の面 === '作る') 塗る();
    }, function (e) { a.描中 = false; try { console.warn('[漫画の部屋] 描く', e); } catch (x) { } if (今の面 === '作る') 塗る(); 知('「' + a.題 + '」は描けなかったよ。' + わけ(e, '電波を見て、もう一度押してね')); });
  }
  function 覚えをしまう() { var 鍵 = Object.keys(覚え).sort(function (a, b) { return 覚え[b].時 - 覚え[a].時; }); 鍵.slice(80).forEach(function (k) { if (!覚え[k].日記) delete 覚え[k]; }); 蔵.書く('覚え', 覚え); }
  function 置く(a, b, 絵) {
    var o = { 鍵: crypto.randomUUID(), 文: a.文 || a.題, 写: [], 場面: b, 絵: 絵, 目: 'AI' }, 作 = 口().下書きへ;
    return 作(Object.assign({ する: '見る' }, o)).then(function (r) { return 作(Object.assign({}, o, { する: '下書き', 中: r.中, 口: r.口 ? r.口.id : '' })); }).then(function (r) { if (!r || !r.id) throw r || {}; return r.id; });
  }

  // ================ できた ================
  function 棚を読む() { return 棚中 || (棚中 = Promise.resolve().then(function () { return 口().棚(); }).then(function (a) { 棚中 = null; 棚 = a; 選 = 選.filter(function (id) { return a.some(function (x) { return x.id === id; }); }); return a; }, function (e) { 棚中 = null; throw e; })); }
  function 絵を(x) { var 鍵 = x.id + ':' + x.印; if (絵手[鍵]) return Promise.resolve(絵手[鍵]); return 絵待[鍵] || (絵待[鍵] = 口().棚の絵(x.id).then(function (a) { delete 絵待[鍵]; if (!a.length) throw new Error('絵が無い'); 絵手[鍵] = a; return a; }, function (e) { delete 絵待[鍵]; throw e; })); }
  function 棚を出す() { 場.textContent = ''; 部.空(場, '出しているよ…'); 棚を読む().then(function () { if (今の面 === 'できた') 塗る(); }, function (e) { if (今の面 !== 'できた') return; 場.textContent = ''; 部.空(場, わけ(e, '棚が読めなかったよ')); 部.ボタン(場, { 字: 'もう一度', 絵: '🔄', 押す: 棚を出す }); }); }
  function 選ぶ(id) { var n = 選.indexOf(id); if (n >= 0) 選.splice(n, 1); else { 選.push(id); var x = 品(id); if (x) 絵を(x).then(null, function () { }); } 印を塗る(); }
  function 品(id) { return (棚 || []).filter(function (x) { return x.id === id; })[0]; }
  function 全部() { return !!棚 && 棚.length > 0 && 選.length === 棚.length; }
  function 全部選ぶ() { 選 = 全部() ? [] : (棚 || []).map(function (x) { return x.id; }); (棚 || []).forEach(function (x) { if (選.length) 絵を(x).then(null, function () { }); }); 印を塗る(); }
  function 直しへ() { 口().直す画面(選[0], function () { 棚 = null; 道具.掲示板.出す(道具.合図.作業場を開く, { 所: '部屋/漫画', 続き: true }); }); }
  function 印を塗る() {
    [].forEach.call(場.querySelectorAll('[data-漫]'), function (b) { var n = 選.indexOf(+b.getAttribute('data-漫')); b.setAttribute('aria-pressed', n >= 0 ? 'true' : 'false'); var i = b.querySelector('i'); i.hidden = n < 0; i.textContent = n + 1; });
    列.塗る([{ id: '全', 絵: '☑️', 字: 全部() ? '選ぶのをやめる' : '全部選ぶ', 押す: 全部選ぶ, 使えない: !(棚 && 棚.length) }, { id: '直', 絵: '🖌', 字: '直す', 押す: 直しへ, 使えない: 選.length !== 1 }, { id: '共', 絵: '📤', 字: '共有', 主: true, 押す: 共有へ, 使えない: !選.length }]); 新しい絵を聞く();
  }
  function 共有へ() { var a = 選.map(品).filter(Boolean); 列.直す('共', { 使えない: true }); Promise.all(a.map(絵を)).then(function () { 印を塗る(); 道具.掲示板.出す(道具.合図.共有を開く, {}); }, function () { 印を塗る(); 知('絵がまだ読めないよ。電波を見て、もう一度押してね'); }); }
  function 渡す() { if (今の面 !== 'できた') return null; var a = 選.map(品).filter(Boolean); if (!a.length || !a.every(function (x) { return 絵手[x.id + ':' + x.印]; })) return null; return { 題: a.length === 1 ? a[0].名 : '漫画' + a.length + '本', 文: a.map(function (x) { return x.文; }).join('\n\n'), 絵: a.reduce(function (p, x) { return p.concat(絵手[x.id + ':' + x.印]); }, []), 印: a.map(function (x) { return x.id + ':' + x.印; }).join(',') }; }
  function 渡せないわけ() { return 今の面 !== 'できた' || !選.length ? '先に「できた」で漫画を選んでね' : '絵を読んでいるよ。もう一度押してね'; }
  function できたを塗る() {
    if (!棚) return 棚を出す(); 所.新 = 要('div', '', 場); if (!棚.length) { 部.空(場, 'まだ無いよ。「作る」で1本作ってみてね'); 印を塗る(); return; } var g = 要('div', 'mh-棚', 場); if (見張) 見張.disconnect();
    見張 = window.IntersectionObserver ? new IntersectionObserver(function (a) { a.forEach(function (z) { if (z.isIntersecting) { 見張.unobserve(z.target); 出す(z.target); } }); }, { root: 場, rootMargin: '300px' }) : null;
    function 出す(b) { var x = 品(+b.getAttribute('data-漫')); if (x) 絵を(x).then(function (a) { b.querySelector('img').src = a[0]; }, function () { b.querySelector('img').alt = '絵が読めなかったよ'; }); }
    棚.forEach(function (x) { var b = 要('button', '', g); b.type = 'button'; b.setAttribute('data-漫', x.id); b.setAttribute('aria-label', x.名); var im = 要('img', 'mh-絵', b); im.alt = ''; 要('i', '', b).hidden = true; 要('span', '', b, x.名); 要('span', 'mh-小', b, x.小); b.onclick = function () { 選ぶ(x.id); }; if (見張) 見張.observe(b); else 出す(b); }); 印を塗る();
  }
  // 新しく描いた絵は、けんじが〇を押した物だけ 絵の札（使い回す棚）へ入る
  function 新しい絵を聞く() {
    var z = 所.新; if (!z) return; z.textContent = ''; if (選.length !== 1) return; var o = 覚え[選[0]], 残 = o && (o.新 || []).filter(function (n) { return !n.答; }); if (!残 || !残.length) return;
    var c = 要('section', 'mh-札', z); 要('p', 'mh-名', c, '新しく描いた絵。また使う？'); 残.forEach(function (n) { var r = 要('div', 'mh-新', c), i = 要('img', '', r); i.alt = n.だれ + 'の新しい絵'; window.コマの絵を読む(n.印).then(function (e) { i.src = e; }, function () { }); 部.ボタン(r, { 字: '〇 使う', 形: '小', 押す: function () { 答える(n, '〇'); } }); 部.ボタン(r, { 字: '✕ 使わない', 形: '小', 押す: function () { 答える(n, '✕'); } }); });
  }
  function 答える(n, 答) { n.答 = 答; 覚えをしまう(); if (答 === '〇') { var a = 札の棚().filter(function (s) { return s.印 !== n.印; }); a.push({ 印: n.印, だれ: n.だれ, 表情: n.表情, 画風: n.画風, 向く: n.向く }); 蔵.そろえて書く('絵の札', a.slice(-120)); 知('絵の札に入れたよ。次から似た場面で使うね'); } 新しい絵を聞く(); }

  // ================ 欄で直す（できた物の1本） ================
  function 的() { return 選.length === 1 ? 品(選[0]) : null; }
  function した(字, 前) { return 前 === undefined ? { 字: 字 } : { 字: 字, 前: 前 }; }
  // 変える(場面) → Promise。終わったら同じ下書きにしまう。返り = 元の中身（元に戻す に使う）
  function 一本を直す(id, 変える, 済字) { return 順に(function () { var m = 口(), 前; return m.開く(id).then(function (t) { 前 = t; var o = JSON.parse(t); if (!o.場面) throw { わけ: 'この1本は、絵だけなので直せないの' }; return window.四コマを用意(t).then(function () { return 変える(o.場面); }).then(function () { return しまい直す(id, o); }); }).then(function () { 知(済字); return 前; }); }).then(null, function (e) { 知(わけ(e, 'うまく直せなかったよ。もう一度ためしてね')); return null; }); }
  function しまい直す(id, o) { return 口().しまう(id, { 見る: function () { return JSON.stringify(o); }, 絵にする: function () { return 絵に(o.場面); } }, []).then(function () { 棚 = null; if (見えて && 今の面 === 'できた') 棚を出す(); }); }
  function 頼んだ(字, 約束) { return した(字, { 約束: 約束, id: 選[0] }); }
  function 戻す(前) { if (前.選び) { P = JSON.parse(前.選び); しまう選び(); if (今の面 === '作る') 塗る(); return; } if (!前.約束) return; 前.約束.then(function (t) { if (t) 順に(function () { return 口().開く(前.id).then(function () { return しまい直す(前.id, JSON.parse(t)); }); }).then(function () { 知('前の形に戻したよ'); }, function (e) { 知(わけ(e, '戻せなかったよ')); }); }); }
  function コマを劇画に(番) {
    var x = 的(); if (!x) return した('「できた」で、直したい漫画を1つ選んでから言ってね'); if (!x.コマあり) return した('それは4コマじゃないから、劇画にできないの'); var id = x.id, 秘 = !覚え[id] || !!覚え[id].日記, 描いた = null; // ほかの端末で作った物は 日記からか分からないので、話の中身を渡さない
    return 頼んだ(番 + 'コマ目を劇画に描き直しているよ。1分くらい待ってね', 一本を直す(id, function (b) { return コマを描く(b.コマ[番 - 1], true, 秘).then(function (n) { 描いた = n; }); }, 番 + 'コマ目を劇画にしたよ').then(function (t) { if (t && 描いた) { var o = 覚え[id] || (覚え[id] = { 新: [], 日記: true }); o.時 = Date.now(); o.新 = (o.新 || []).concat(描いた); 覚えをしまう(); 印を塗る(); } return t; }));
  }
  function コマを元に(番) { var x = 的(); if (!x || !x.コマあり) return した('「できた」で、直したい4コマを1つ選んでから言ってね'); return 頼んだ(番 + 'コマ目を元の絵に戻しているよ', 一本を直す(x.id, function (b) { delete b.コマ[番 - 1].画; }, 番 + 'コマ目を元の絵に戻したよ')); }
  function 色を(風) { var x = 的(); if (!x) return した('「できた」で、直したい漫画を1つ選んでから言ってね'); return 頼んだ(風 + 'に塗り直しているよ', 一本を直す(x.id, function (b) { 画風を当てる(b, 風); }, 風 + 'にしたよ')); }
  function 選び直す(名, 値, 見せ) { var 前 = JSON.stringify(P); if (今の面 !== '作る') 札.選ぶ('作る'); if (名 === '子') { P.子 = []; 値.forEach(function (n) { P.子.push(n); }); P.子 = 子々.filter(function (n) { return P.子.indexOf(n) >= 0; }); しまう選び(); 塗る(); } else 決める(名, 値); return した(選々[名].名 + 'を「' + 見せ + '」にしたよ', { 選び: 前 }); }
  function 値の(名, 尾) { var o = {}; 選々[名].並び.forEach(function (x) { if (x[0]) o[x[1]] = [x[1]].concat(尾.map(function (t) { return x[1] + t; })); }); return o; }
  function 値へ(名, 見せ) { return 選々[名].並び.filter(function (x) { return x[1] === 見せ; })[0]; }
  function 事(名, 言葉, する, 値) { return { 名: 名, 言葉: 言葉, 値: 値, する: する, 戻す: 戻す }; }
  var 事々 = [
    事('案を出す', ['案を出して', '案を3つ出して', '案を考えて', '漫画を考えて', '漫画を作って', '新しい漫画を作って', 'もう3つ出して', '別の案を出して'], function () { if (今の面 !== '作る') 札.選ぶ('作る'); 案を出す(); return した(考中 ? '考えるね。少し待ってね' : 様); }),
    事('型を選ぶ', ['型を選ぶ', '型を変えて'], function (v) { var x = 値へ('型', v); return x ? 選び直す('型', x[0], x[1]) : した('型の名前を言ってね。縦4コマ、横書き4コマ、掲示板、グループチャットがあるよ'); }, 値の('型', ['で', 'にして', 'で作って'])),
    事('ネタを選ぶ', ['ネタを選ぶ', 'ネタを変えて'], function (v) { var x = 値へ('ネタ', v); return x ? 選び直す('ネタ', x[0], x[1]) : した('ネタの名前を言ってね。ネタ帳、日記、外の掲示板、季節や何の日があるよ'); }, 値の('ネタ', ['から', 'から作って', 'で', 'にして'])),
    事('できたのを見る', ['できたのを見せて', 'できたのを見る', 'できた漫画を見せて', '棚を見せて'], function () { 札.選ぶ('できた'); return した('できたのを出したよ'); }),
    事('全部選ぶ', ['全部選んで', '全部選ぶ', '全部えらんで'], function () { if (今の面 !== 'できた') 札.選ぶ('できた'); if (!棚) return した('いま棚を出しているよ。もう一度言ってね'); if (!全部()) 全部選ぶ(); return した(選.length + '本 選んだよ'); })
  ];
  function 当(する) { return { 事: { 名: '漫画', する: する, 戻す: 戻す }, 値: '' }; }
  function 先に(文) {
    var s = String(文 || '').normalize('NFKC').replace(/[\s、。!！♪]/g, ''), m = /^(?:この漫画の|これの)?(最初|最後|オチ|[1-4一二三四])(?:つ目|番目)?の?(?:コマ)?(?:目)?(?:の絵)?(?:だけ|を|は)*(.+)$/.exec(s), 尾 = '(?:に)?(?:して|変えて|かえて|描いて|描き直して|直して|戻して|もどして|する)?(?:ください|ね|ほしい|くれる\\?|くれる)?$';
    if (m && (/コマ/.test(s) || /^(最初|最後|オチ)/.test(s))) { var 番 = m[1] === '最初' ? 1 : /最後|オチ/.test(m[1]) ? 4 : '一二三四'.indexOf(m[1]) + 1 || +m[1]; if (new RegExp('^劇画(?:風|調)?' + 尾).test(m[2])) return 当(function () { return コマを劇画に(番); }); if (new RegExp('^(?:元の絵|いつもの絵|元|いつもの)' + 尾).test(m[2])) return 当(function () { return コマを元に(番); }); }
    m = new RegExp('^(?:画風を?は?|これを?|この漫画を?|全部)?(白黒|カラー|いつもの|オチだけ劇画|劇画)(?:の画風|風|の絵)?(?:で作って|で)?' + 尾).exec(s); if (m) { var 風 = m[1]; return 当(function () { return 今の面 === 'できた' ? /劇画/.test(風) ? した('できた漫画は「3コマ目を劇画に」のように、コマごとに言ってね') : 色を(風) : 選び直す('画風', 風, 風); }); }
    m = new RegExp('^((?:(?:' + 子々.join('|') + ')(?:と|や|・)?)+)(?:で|だけ|を出して|だけ出して|の漫画|が出る)+(?:作って|にして|お願い)?$').exec(s); if (m) { var 人 = 子々.filter(function (n) { return m[1].indexOf(n) >= 0; }); return 当(function () { return 選び直す('子', 人, 人.join('と')); }); }
    if (/^(この|選んだ)?(漫画|これ|全部)?を?(消して|消す|削除して)(ください|ね)?$/.test(s)) return 当(function () { return した('消すのは 📣 発信 の画面のボタンからだよ'); }); return null;
  }
  // 題・せりふ・自分で書いた話を ひなたへ渡さない: 決まった言葉だけの短い頼みの時だけ通す
  function 外へ(文) { var s = String(文 || '').trim(); if (s.length > 40 || /[「」『』"“”]/.test(s)) return false; if (P.文 && P.文.trim() && s.indexOf(P.文.trim().slice(0, 6)) >= 0) return false; var 字々 = 案々.map(function (a) { return a.題; }).concat((棚 || []).map(function (x) { return x.名; })); return !字々.some(function (t) { return t && t.length > 1 && s.indexOf(t) >= 0; }) && !/日記/.test(s); }

  function 塗る() { 場.textContent = ''; 所 = {}; 列箱.hidden = 今の面 !== 'できた'; if (今の面 === '作る') 作るを塗る(); else できたを塗る(); }
  if (待日記) { if (Date.now() - 待日記.時 < 30 * 6e4) { 考中 = true; 様 = 'パソコンの子が日記を読んで考えているよ'; } else 待日記 = null; }
  案々.forEach(function (a) { delete a.描中; }); 蔵.そろったら(function () { }); 札.選ぶ('作る');
  return {
    見えた: function () { 見えて = true; if (考中 && 待日記 && Date.now() - 待日記.時 > 30 * 6e4) { 待日記 = null; 考中 = false; 様 = '日記の案が返ってこなかったよ。パソコンが起きている時に、もう一度押してね'; if (今の面 === '作る') 塗る(); } if (今の面 === 'できた') { 棚 = null; 棚を出す(); } }, 隠れた: function () { 見えて = false; },
    返事: 返事, 渡す: 渡す, 渡せないわけ: 渡せないわけ,
    名のり: { 見ている: function () { return { 画面: '漫画', 選び: 今の面 === '作る' ? '作る面' : 'できた面・' + 選.length + '本選んでいる' }; }, できる事: function () { return 事々; }, 先に: 先に, 外へ: 外へ }
  };
};
