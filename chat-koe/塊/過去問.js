// 過去問 版4（12-27）: 門から渡された 試験の紙と 問いの束で、現在地を知る → 弱い所を学ぶ → 本番の通し、まで進む窓
//  ・どの試験でも同じ。ここが知っているのは 進め方だけで、試験の名も 問いも 説明も この置き場には無い（門の棚 = 口.めくる図 → /_mekuru の 棚 問い が 本人にだけ渡す）。試験を足す = 紙1つと束を置くだけ。ここは直さない
//  ・紙（名 = shiken-…）= { 種: '試験', 題, 分野: [{名, 満, 基準?}], 合格?: { 形: '合計', 率 }, 本番: { 分, 字? }, 日に, 測, 印?: ['ア'…], 単元: [{鍵, 名, 分, 学?: { 文, 要: [[確か, 字]…], 源 }}], 回: [{名, 題}], 出どころ, 元, 断り }
//  ・束（名 = 回の名）= { 題, 分野, 出どころ, 問: [{番, 分, 単, 札, 前?, 文, 図?: [{種: '絵'|'表'|'字', …}], 肢[いくつでも], 答[番…], 数, 説: [[確か, 字]…], 源: [[鍵, 条]…], 改?（これから変わる）, 今?（その年と 今とで 決まりがちがう）, コツ?, 自作? }] }。紙の無い束は、その束だけの試験として出す
//  ・記録 = しまう.そろえて '記録' { 回の名: { 問: { 番: [回, 正解した回, 日の番号, 秒, 続けて正解, 選んだ番] }, 日: { 日の番号: [解いた, 正解] } }, 紙の名: { 通: [[回の名, 日, [分野の点…], 秒]], 学: { 単元: 日 } } }。版1の記録は そのまま使う
//  ・現在地 = どの単元も 測 問ずつ解いた時に決まる（もう解いた問いも数える）。1日の問い = まちがえた問い・間をあけた復習 → いちばん点がのびる単元の まだの問い
土台.塊を登録({ 名前: '過去問', 版: 'v4', 道具: ['席', '画面', '部品', '口', 'しまう'], 席: 'ページ', 聞く: [], 出す: [] }, function (道具) {
  var 部 = 道具.部品, 口 = 道具.口, し = 道具.しまう, 棚 = [], 紙々 = {}, 験 = null, 面 = '', 途 = null, 通 = null, 後 = null, 聞き中 = false, 聞いた時 = 0, 計る = 0, 見えてる = false, 針 = 0;
  var 箱 = 道具.席.ページ({ 名前: '過去問', 絵: '✏️', 見えた: 見えた, 隠れた: function () { 止める(); 見えてる = false; }, 場所: {
    今: function () { return 面; }, へ: function (k) { if (k === '問' && 途) 問いへ(); else if (k === '通' && 通) 通しへ(); else 初めへ(); }, 親: function (k) { return k ? '' : null; } } });
  function 要(t, c, 親, 字) { var e = document.createElement(t); if (c) e.className = c; if (字 != null) e.textContent = 字; if (親) 親.appendChild(e); return e; }
  var 根 = 要('div', 'kq', 箱); // 窓の枠は 箱の中身を 送る板へ移す。だから描くのは いつも この中だけ（箱を空にすると 窓の帯まで消える）
  function 今日() { var d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 864e5); }
  function 秒の字(s) { s = Math.round(s); return s >= 60 ? Math.floor(s / 60) + '分' + (s % 60 ? s % 60 + '秒' : '') : s + '秒'; }
  function 写す(x) { return JSON.parse(JSON.stringify(x)); }

  // ---------- 記録
  function 帳() { var x = し.そろえて読む('記録', null); return x && typeof x === 'object' ? x : {}; }
  function 得(q, 本) { var x = (本 || 帳())[q.回]; return x && x.問 && x.問[q.番] || null; }
  function 残す(列, 前後) { // 列 = [{q, 正, 秒, 選}]
    var 全 = 写す(帳()), t = 今日(); 列.forEach(function (z) {
      var x = 全[z.q.回] || (全[z.q.回] = {}), 問 = x.問 || (x.問 = {}), 日 = x.日 || (x.日 = {}), 前 = 問[z.q.番] || [0, 0, 0, 0, 0, ''], d = 日[t] || [0, 0];
      問[z.q.番] = [前[0] + 1, 前[1] + (z.正 ? 1 : 0), t, z.秒, z.正 ? 前[4] + 1 : 0, z.選.join('')]; 日[t] = [d[0] + 1, d[1] + (z.正 ? 1 : 0)];
      Object.keys(日).sort(function (a, b) { return a - b; }).slice(0, -120).forEach(function (k) { delete 日[k]; });
    }); if (前後) 前後(全); し.そろえて書く('記録', 全);
  }
  function 紙に残す(fn) { var 全 = 写す(帳()), x = 全[験.名] || (全[験.名] = {}); fn(x); し.そろえて書く('記録', 全); }
  function まぐれにする(q) { var 全 = 写す(帳()), r = 得(q, 全); if (!r) return; r[4] = 0; し.そろえて書く('記録', 全); } // 次の日に もう一度出る
  function 日々() { var 全 = 帳(), 和 = {}; 験.回.forEach(function (k) { var d = 全[k.名] && 全[k.名].日 || {}; Object.keys(d).forEach(function (t) { var x = 和[t] || (和[t] = [0, 0]); x[0] += d[t][0]; x[1] += d[t][1]; }); }); return 和; }

  // ---------- 見立て
  function 数える(列, 本) { var n = 0, 取 = 0, 秒 = 0; 列.forEach(function (q) { var x = 得(q, 本); if (!x) return; n++; 秒 += x[3]; if (x[4] > 0) 取++; }); return { 総: 列.length, 解: n, 取: 取, 率: n ? 取 / n : 0, 秒: n ? 秒 / n : 0 }; }
  function 分野の見立て(本) { return 験.分野.map(function (f, i) { var x = 数える(験.問.filter(function (q) { return q.分 === i; }), 本); x.名 = f.名; x.線 = 験.合計 ? null : f.基準 ? f.基準 / f.満 : null; return x; }); }
  function 単元の見立て(本) {
    var 野 = 分野の見立て(本), 総 = 験.問.length || 1; return 験.単元.map(function (u) {
      var x = 数える(u.問, 本), 要る = Math.min(験.測, u.今の問.length); x.u = u; x.足り = Math.max(0, 要る - x.解); x.印 = !x.総 ? '無' : x.足り ? 'まだ' : x.率 >= 0.8 ? 'できる' : x.率 >= 0.5 ? 'あやしい' : 'これから';
      var f = 野[u.分]; x.重 = (1 - (x.取 + 1) / (x.解 + 2)) * (x.総 / 総) * (f && f.線 !== null && f.解 && f.率 < f.線 ? 1.3 : 1); return x; // のびしろ × 本番で出る割合。基準に届いていない分野は 少し先に
    });
  }
  function のびる順(見) { return 見.filter(function (x) { return x.総; }).sort(function (a, b) { return b.重 - a.重; }); }
  var 間 = [1, 1, 3, 7, 21, 45];
  function まちがい() { var 本 = 帳(); return 験.今の問.filter(function (q) { var x = 得(q, 本); return x && x[4] === 0; }).sort(function (a, b) { return 得(a, 本)[2] - 得(b, 本)[2]; }); }
  function くじ(列) { var 種 = 今日() * 7919; function k(q) { var x = Math.sin(種 + q.番 * 12.9898 + q.年 * 78.233) * 43758.5453; return x - Math.floor(x); } return 列.slice().sort(function (a, b) { return k(a) - k(b); }); }
  function 測る列() { // 現在地に足りない分。単元を1問ずつ順に回す（途中でやめても、広く見えている）
    var 本 = 帳(), 山 = 単元の見立て(本).map(function (x) { return くじ(x.u.今の問.filter(function (q) { return !得(q, 本); })).slice(0, x.足り); }), 出 = [], i = 0; while (山.some(function (m) { return m[i]; })) { 山.forEach(function (m) { if (m[i]) 出.push(m[i].id); }); i++; } return 出;
  }
  function 選ぶ(数) { // 今日の問い。頭に 学ぶ単元の説明（'学:鍵'）が付くことがある
    var 本 = 帳(), t = 今日(), 順 = のびる順(単元の見立て(本)), 出 = [], 直 = [], 復 = [];
    function 入れる(q) { if (q && 出.length < 数 && 出.indexOf(q.id) < 0) 出.push(q.id); }
    function 古い(a, b) { return 得(a, 本)[2] - 得(b, 本)[2]; }
    験.今の問.forEach(function (q) { var x = 得(q, 本); if (!x || t <= x[2]) return; if (x[4] === 0) 直.push(q); else if (t - x[2] >= 間[Math.min(x[4], 5)]) 復.push(q); }); 直.sort(古い); 復.sort(古い);
    var 前の上 = Math.floor(数 * 0.4); 直.slice(0, 前の上).forEach(入れる); 復.slice(0, Math.max(出.length < 前の上 ? 前の上 - 出.length : 0, 0)).forEach(入れる); // やり直しと復習は 4割まで。残りは 新しい問いで のばす
    var 的 = 順.filter(function (x) { return x.u.今の問.some(function (q) { return !得(q, 本); }); })[0] || 順[0]; 順.sort(function (a, b) { return (b === 的) - (a === 的); });
    順.forEach(function (x) { くじ(x.u.今の問.filter(function (q) { return !得(q, 本); })).forEach(入れる); }); 直.forEach(入れる); 復.forEach(入れる);
    if (的) 的.u.今の問.concat(験.今の問).filter(function (q) { return 得(q, 本); }).sort(function (a, b) { return 得(a, 本)[4] - 得(b, 本)[4] || 古い(a, b); }).forEach(入れる);
    if (的 && 的.u.学 && 出.some(function (id) { return 問い(id).単 === 的.u.鍵; })) { var 学 = 帳()[験.名], 前 = 学 && 学.学 && 学.学[的.u.鍵]; if (!前 || (的.印 !== 'できる' && t - 前 >= 7)) 出.unshift('学:' + 的.u.鍵); }
    return 出;
  }
  function 問い(id) { return 験.引[id] || null; }
  function 単元(鍵) { return 験.単元.filter(function (u) { return u.鍵 === 鍵; })[0]; }
  function 日に() { return Math.max(1, Math.min(20, +験.日に || 5)); }

  // ---------- 面1: 初め
  function 掃く(新面) { 止める(); clearInterval(針); 根.innerHTML = ''; if (根.parentNode) 根.parentNode.scrollTop = 0; 面 = 新面; return 要('div', 'kq-中', 根); }
  function 札(親, 題) { var s = 要('section', 'kq-札', 親); if (題) 要('h3', '', s, 題); return s; }
  function 広(b) { b.classList.add('kq-広'); return b; }
  function 初めへ() {
    if (後) { var f = 後; 後 = null; f(); } if (!験) return; var 中 = 掃く(''), 本 = 帳(), 見 = 単元の見立て(本), 誤 = まちがい(), 日 = 日々(), t = 今日(), 今 = 日[t] || [0, 0], 続 = 0, 残り = 見.reduce(function (a, x) { return a + x.足り; }, 0); for (var d = 日[t] ? t : t - 1; 日[d]; d--) 続++;
    var 名々 = 試験の列(); if (名々.length > 1) { var 帯 = 部.札たち(中, 名々, null); 帯.選ぶ(験.名); 帯.帯.addEventListener('click', function (e) { var i = Array.prototype.indexOf.call(帯.帯.children, e.target.closest('button')); if (i >= 0 && 名々[i].名 !== 験.名) 試験を開く(名々[i].名); }); }
    var 頭 = 要('div', 'kq-頭', 中); 要('b', '', 頭, 験.正 || 験.題 || ''); 要('span', '', 頭, (今[0] ? '今日 ' + 今[0] + '問' : '今日は まだ') + (続 > 1 ? '・' + 続 + '日つづいてる' : ''));
    var 済み通し = ((本[験.名] || {}).通 || []), 道 = 要('ol', 'kq-道', 中), ここ = 残り ? 0 : 見.every(function (x) { return x.印 === 'できる' || x.印 === '無'; }) || 済み通し.length ? 2 : 1; ['現在地を知る', '弱い所を学ぶ', '本番の通し'].forEach(function (s, i) { var l = 要('li', '', 道, s); if (i === ここ) l.setAttribute('aria-current', 'step'); if (i < ここ) l.setAttribute('data-済', '1'); });
    var 続き = 途 && 途.番 < 途.列.length, 残数 = 続き ? 途.列.slice(途.番).filter(問い).length : 0, 主;
    if (通) 主 = [ '通しの つづきから（' + Object.keys(通.答).length + ' / ' + 通.列.length + '）', 通しへ]; else if (続き) 主 = ['つづきから（あと' + 残数 + '問）', 問いへ];
    else if (残り) 主 = ['現在地チェック（' + (今[0] || Object.keys(日).length ? 'あと' : '') + 残り + '問）', function () { 始める(測る列(), '現在地'); }]; else 主 = [今[0] ? 'もう' + 日に() + '問' : '今日の' + 日に() + '問', function () { 始める(選ぶ(日に()), '今日'); }];
    部.ボタン(中, { 絵: 残り && !続き && !通 ? '🧭' : '✏️', 字: 主[0], 形: '大', 押す: 主[1] }).classList.add('kq-主');
    if (残り && !続き && !通) 要('p', 'kq-薄', 中, '全部の所から少しずつ解いて、できる所と これからの所を見つけるよ。いつやめても つづきからで、もう解いた問いも数えてある');
    if (誤.length && !続き && !通) 広(部.ボタン(中, { 絵: '🔁', 字: 'まちがい直し（' + 誤.length + '問）', 押す: function () { 始める(誤.slice(0, 日に()).map(function (q) { return q.id; }), '直し'); } }));
    var 力 = 札(中, 'いまの現在地'), 野 = 分野の見立て(本); if (験.合計) ものさし(力, Object.assign(数える(験.問, 本), { 名: '全体', 線: 験.合計 })); 
    野.forEach(function (x, i) { if (!(験.分野.length === 1 && 験.合計)) ものさし(力, x); var l = 要('div', 'kq-単々', 力); 見.forEach(function (y) { if (y.u.分 !== i || !y.総) return; var b = 要('button', 'kq-単', l); b.type = 'button'; b.setAttribute('data-印', y.印); 要('span', '', b, y.u.名); 要('small', '', b, y.解 ? y.取 + ' / ' + y.解 : ''); 要('em', '', b, y.印); b.onclick = function () { 学ぶへ(y.u.鍵); }; }); });
    要('p', 'kq-薄', 力, (野.some(function (x) { return x.線 !== null; }) || 験.合計 ? '赤い線が 合格の目安。' : '') + '最後に解いた時の 正解の割合だよ。単元を押すと、説明と その所だけの問い');
    if (!残り) { var 次 = 札(中, '次にやる所'), 頭2 = のびる順(見).slice(0, 2).filter(function (x) { return x.印 !== 'できる'; }); 要('p', 'kq-文', 次, (頭2.length ? '「' + 頭2.map(function (x) { return x.u.名; }).join('」と「') + '」が、いちばん点がのびる所。ここから多めに出すね' : 'どの単元も できてる。本番の通しで、時間もためしてみよう') + (誤.length ? '。まちがえた問いは、次の日からまた出るよ' : '')); }
    var 年 = 札(中, '年度ごと・本番の通し'); 験.回.forEach(function (k) {
      var x = 数える(k.問, 本), g = 要('div', 'kq-年', 年), 左 = 要('div', '', g), 点 = 済み通し.filter(function (z) { return z[0] === k.名; }).slice(-1)[0]; 要('b', '', 左, k.題); 要('small', '', 左, x.総 + '問のうち ' + x.解 + '問解いた' + (点 ? '・通し ' + 点[2].reduce(function (a, b) { return a + b; }, 0) + '点' : ''));
      部.ボタン(g, { 字: 日に() + '問', 押す: function () { 始める(年から(k, 日に()), k.題); } }); 部.ボタン(g, { 字: '通し', 押す: function () { 通しの前(k); } });
    });
    var 足 = 要('details', 'kq-足', 中); 要('summary', '', 足, 'この問いの元と 決まり'); 要('p', '', 足, 験.断り || ''); (験.元 || []).forEach(function (x) { つなぎ(要('p', '', 足), x[0], x[1]); }); 要('p', '', 足, 'ほかの試験も ここに並べられるよ。チャットで「〇〇の試験を作りたい」と言ってね');
  }
  function 年から(k, 数) { var 本 = 帳(), 新 = k.問.filter(function (q) { return !得(q, 本); }), 後 = k.問.filter(function (q) { return 得(q, 本); }).sort(function (a, b) { var x = 得(a, 本), y = 得(b, 本); return x[4] - y[4] || x[2] - y[2]; }); return 新.concat(後).slice(0, 数).map(function (q) { return q.id; }); }
  function ものさし(親, x) {
    var g = 要('div', 'kq-力', 親), 上 = 要('div', 'kq-力の字', g), 分 = Math.round(x.率 * 100), 線 = x.線 === null ? null : Math.round(x.線 * 100); 要('span', '', 上, x.名); 要('b', '', 上, (x.解 ? 分 + '%' : 'まだ') + (線 === null ? '' : ' / 目安' + 線 + '%'));
    var 棒 = 要('div', 'kq-棒', g); 棒.setAttribute('role', 'img'); 棒.setAttribute('aria-label', x.名 + ' 解いた' + x.解 + '問のうち 正解' + x.取 + '問' + (線 === null ? '' : '、合格の目安 ' + 線 + '%')); 要('i', 'kq-取', 棒).style.width = 分 + '%'; if (線 !== null) 要('i', 'kq-線', 棒).style.left = 線 + '%';
    要('div', 'kq-薄', g, x.総 + '問のうち ' + x.解 + '問解いた' + (x.解 ? '・1問 平均' + 秒の字(x.秒) : ''));
  }
  function つなぎ(親, 字, 道) { if (!/^https:\/\//.test(道 || '')) return 要('span', '', 親, 字); var a = 要('a', '', 親, 字); a.href = 道; a.target = '_blank'; a.rel = 'noopener noreferrer'; return a; }
  function 出どころ(親, 源, 出, 無い時) {
    var 元 = 要('details', 'kq-足', 親), 前 = null; 要('summary', '', 元, '出どころ'); if (!源 || !源.length) 要('p', '', 元, 無い時); (源 || []).forEach(function (s) { var x = 出[s[0]], c; if (x) { c = 要('p', '', 元); つなぎ(c, x[0], x[1]); if (s[1]) c.appendChild(document.createTextNode(' ' + s[1])); 前 = c; } else if (前) 前.appendChild(document.createTextNode('・' + s[1])); else 要('p', '', 元, s[1]); });
  }
  function 確かな字(親, 印, 名, x) { var p = 要(印, 名, 親, x[1]); if (!x[0]) p.appendChild(要('mark', '', null, '未確認')); return p; }

  // ---------- 面2: 学ぶ（単元の説明）
  function 学を描く(中, u) {
    var x = 単元の見立て(帳()).filter(function (y) { return y.u === u; })[0], 頭 = 要('div', 'kq-頭', 中); 要('b', '', 頭, u.名); 要('span', '', 頭, 験.分野[u.分].名 + (x.解 ? '・' + x.解 + '問中 ' + x.取 + '問 正解' : ''));
    if (u.学) { var s = 札(中, ''); if (u.学.文) 要('p', 'kq-文', s, u.学.文); var l = 要('ul', 'kq-要', s); (u.学.要 || []).forEach(function (y) { 確かな字(l, 'li', '', y); }); 出どころ(中, u.学.源, 験.出, 'この説明は、公式の資料でまだ確かめていないよ'); }
    else 要('p', 'kq-薄', 中, 'この単元の説明は まだ無いよ。問いの解説で見ていこう');
  }
  function 学んだ(u) { if (u.学) 紙に残す(function (x) { (x.学 || (x.学 = {}))[u.鍵] = 今日(); }); }
  function 学ぶへ(鍵) {
    var u = 単元(鍵); if (!u) return 初めへ(); var 中 = 掃く('学'); 学を描く(中, u); var 下 = 要('div', 'kq-下', 中); 部.ボタン(下, { 字: '戻る', 形: '普', 押す: 初めへ });
    部.ボタン(下, { 字: 'この単元を' + Math.min(日に(), u.問.length) + '問', 形: '送る', 押す: function () { 学んだ(u); 始める(年から({ 問: くじ(u.今の問.length ? u.今の問 : u.問) }, 日に()), u.名); } });
  }

  // ---------- 面3: 問い
  function 始める(列, 何) { if (!列.length) return; 途 = { 験: 験.名, 何: 何, 列: 列, 番: 0, 結: [], 秒: 0 }; 途をしまう(); 問いへ(); }
  function 途をしまう() { し.書く('途中', 途); }
  function 計り() { return 面 === '問' ? 途 && !途.済 ? 途 : null : 面 === '通' ? 通 : null; }
  function 動かす() { if (!計る && 見えてる && !document.hidden && 計り()) 計る = Date.now(); }
  function 止める() { if (!計る) return; var x = 計り(), 足 = (Date.now() - 計る) / 1000; 計る = 0; if (!x) return; x.秒 = 面 === '問' ? Math.min(900, (x.秒 || 0) + 足) : (x.秒 || 0) + 足; if (面 === '問') 途をしまう(); else 通をしまう(); }
  document.addEventListener('visibilitychange', function () { if (document.hidden) 止める(); else 動かす(); });
  // 問い1つ分の紙。どの面も これで描く。返り = { 選, 決まり(): 選び終えたか, 明かす(z): 答えと解説を出す }
  function 問いを描く(中, q, 選, 変わった) {
    var 紙 = 要('div', 'kq-問', 中); if (q.自作) 要('mark', '', 紙, '自作の問い'); if (q.今) 要('mark', '', 紙, q.年の題 + 'の決まりで答えてね'); if (q.前) 要('p', 'kq-前', 紙, q.前); 要('p', '', 紙, q.文); (q.図 || []).forEach(function (z) { 図を描く(紙, z); });
    var 列 = 要('div', 'kq-肢々', 中), 言 = 要('p', 'kq-薄', 中); 言.setAttribute('aria-live', 'polite');
    var ボ = q.肢.map(function (s, i) { var b = 要('button', 'kq-肢', 列); b.type = 'button'; 要('i', '', b, 印(i)); if (s && s.種) 図を描く(要('span', '', b), s); else 要('span', '', b, s); b.onclick = function () { 押す(i + 1); }; return b; });
    function 印(i) { return 験.印 && 験.印[i] || String(i + 1); }
    function 押す(n) { var i = 選.indexOf(n), 多 = ''; if (i >= 0) 選.splice(i, 1); else if (q.数 === 1) 選.splice(0, 1, n); else if (選.length >= q.数) 多 = 'もう' + q.数 + 'つ選んだよ。替える時は、先に1つ外してね'; else 選.push(n); 描く(多); 変わった(); }
    function 描く(多) { ボ.forEach(function (b, i) { b.setAttribute('aria-pressed', String(選.indexOf(i + 1) >= 0)); }); var 残 = q.数 - 選.length; 言.textContent = 多 || (残 ? (選.length ? 'あと' + 残 + 'つ' : q.数 + 'つ選んでね') : 'これでよければ、下のボタンへ'); }
    描く(); return { 選: 選, 決まり: function () { return 選.length === q.数; }, 明かす: function (z) {
      言.remove(); 中.setAttribute('data-済', z.正 ? '正' : '誤'); var 結 = 要('div', 'kq-結'); 中.insertBefore(結, 列); 要('b', '', 結, z.正 ? '⭕ 正解' : z.合 && q.数 > 1 ? '🔺 おしい（' + q.数 + 'つのうち' + z.合 + 'つ合ってる）' : z.選.length ? '❌ ざんねん' : '－ 答えなかった問い'); 要('span', '', 結, z.秒 ? 秒の字(z.秒) : '');
      if (q.今) 中.insertBefore(要('p', 'kq-改', null, '⚠ 今の決まり: ' + q.今), 列); if (q.改) 中.insertBefore(要('p', 'kq-改', null, '⚠ ' + q.改), 列);
      ボ.forEach(function (b, i) {
        var 丸 = q.答.indexOf(i + 1) >= 0, 選んだ = z.選.indexOf(i + 1) >= 0; b.disabled = true; b.setAttribute('aria-pressed', String(選んだ)); b.setAttribute('data-丸', 丸 ? '1' : '0');
        var 印 = 要('em', '', null, 丸 ? '○' : '×'); if (選んだ) 要('small', '', 印, '選んだ'); b.insertBefore(印, b.children[1]); if (q.説[i]) 列.insertBefore(確かな字(null, 'p', 'kq-説', q.説[i]), b.nextSibling);
      });
      if (q.コツ) 要('p', 'kq-コツ', 列, '💡 ' + q.コツ); 出どころ(列, q.源, q.出, 'この問いの解説は、公式の資料でまだ確かめていないよ');
    } };
  }
  function 図を描く(親, z) { // 絵は 束に入った絵だけ（よその住所は読まない）
    if (z.種 === '絵' && /^data:image\/(png|jpeg|webp);base64,/.test(z.元 || '')) { var g = 要('img', 'kq-絵', 親); g.alt = z.字 || '問いの図'; g.src = z.元; g.onclick = function () { 部.大きく見る({ 取る: function () { return z.元; } }); }; if (親.classList.contains('kq-問')) 要('p', 'kq-薄', 親, '図を押すと 大きくなるよ'); }
    else if (z.種 === '表') { var 枠 = 要('div', 'kq-表', 親), t = 要('table', '', 枠); (z.行 || []).forEach(function (r, i) { var tr = 要('tr', '', t); r.forEach(function (c) { 要(i || z.頭 === false ? 'td' : 'th', '', tr, c); }); }); } else if (z.種 === '字') 要('pre', 'kq-字', 親, z.文);
  }
  function 採る(q, 選) { var 合 = 選.filter(function (n) { return q.答.indexOf(n) >= 0; }).length; return { 選: 選.slice().sort(), 合: 合, 正: 合 === q.数 && 選.length === q.数 }; }
  function 問いへ() {
    if (!途) return 初めへ(); var id = 途.列[途.番], 学 = /^学:(.+)$/.exec(id || ''), u = 学 && 単元(学[1]), q = 問い(id); if (!u && !q) { if (途.番 < 途.列.length) { 途.番++; return 問いへ(); } 途 = null; 途をしまう(); return 初めへ(); }
    var 中 = 掃く('問'), 下; if (u) { 学を描く(中, u); 下 = 要('div', 'kq-下', 中); 部.ボタン(下, { 字: '問いへ進む', 形: '送る', 押す: function () { 学んだ(u); 次へ(); } }); return; }
    var 問の列 = 途.列.filter(問い), 頭 = 要('div', 'kq-頭', 中); 要('b', '', 頭, (問の列.indexOf(id) + 1) + ' / ' + 問の列.length); 要('span', '', 頭, 単元(q.単).名 + '・' + (q.年の題 ? q.年の題 + ' ' : '') + '問' + q.番);
    var 紙 = 問いを描く(中, q, 途.済 ? 途.済.選.slice() : [], function () { 決.disabled = !紙.決まり(); }); 下 = 要('div', 'kq-下', 中);
    var 決 = 部.ボタン(下, { 字: '答え合わせ', 形: '送る', 押す: function () { 止める(); var z = 採る(q, 紙.選); z.秒 = Math.max(1, Math.round(途.秒)); 残す([{ q: q, 正: z.正, 秒: z.秒, 選: z.選 }]); 途.済 = z; 途.結.push({ id: id, 正: z.正, 秒: z.秒 }); 途をしまう(); 答え(); } }); 決.disabled = true;
    function 答え() {
      var z = 途.済, 結 = 途.結[途.結.length - 1]; 決.remove(); 紙.明かす(z);
      if (z.正) { var ま = 部.ボタン(下, { 字: 'まぐれだった', 形: '普', 押す: function () { まぐれにする(q); 結.まぐれ = true; 途をしまう(); 済ま(); } }); if (結.まぐれ) 済ま(); }
      function 済ま() { ま.disabled = true; ま.textContent = 'また出すね'; }
      部.ボタン(下, { 字: 途.番 + 1 < 途.列.length ? '次へ' : '終わり', 形: '送る', 押す: 次へ });
    }
    if (途.済) 答え(); else 動かす();
  }
  function 次へ() { 途.番++; 途.済 = null; 途.秒 = 0; 途をしまう(); if (途.番 < 途.列.length) 問いへ(); else 終わり(); }

  // ---------- 面4: 終わり
  function 行々(親, 結) { 結.forEach(function (x) { var q = 問い(x.id), r = 要('button', 'kq-行', 親); r.type = 'button'; 要('i', '', r, x.正 ? '⭕' : '❌'); 要('span', '', r, q.札 + (x.まぐれ ? '（まぐれ）' : '')); 要('small', '', r, x.秒 ? 秒の字(x.秒) : ''); r.onclick = function () { 見直す(結, x); }; }); }
  function 見直す(結, x) { // 終わった問いを、答えと解説つきで もう一度見る（記録は増えない）
    var q = 問い(x.id), 中 = 掃く('見'), r = 得(q), 選 = (r && r[5] || '').split('').map(Number).filter(Boolean), z = 採る(q, 選), 頭 = 要('div', 'kq-頭', 中); z.秒 = x.秒; 要('b', '', 頭, q.札); 要('span', '', 頭, (q.年の題 ? q.年の題 + ' ' : '') + '問' + q.番); 問いを描く(中, q, 選, function () { }).明かす(z);
    var 下 = 要('div', 'kq-下', 中), i = 結.indexOf(x); 部.ボタン(下, { 字: 'おしまい', 形: '普', 押す: 初めへ }); if (結[i + 1]) 部.ボタン(下, { 字: '次を見る', 形: '送る', 押す: function () { 見直す(結, 結[i + 1]); } });
  }
  function 終わり() {
    var 結 = 途.結.slice(), 何 = 途.何, 中 = 掃く('結'), 正 = 結.filter(function (x) { return x.正; }).length, 計 = 結.reduce(function (a, x) { return a + x.秒; }, 0); 途 = null; 途をしまう(); if (!結.length) return 初めへ();
    var 大 = 要('div', 'kq-終', 中); 要('b', '', 大, 何 === '現在地' ? '🧭 現在地が分かったよ' : 結.length + '問中 ' + 正 + '問 正解'); 要('span', '', 大, (何 === '現在地' ? 結.length + '問中 ' + 正 + '問 正解・' : '') + '1問 平均' + 秒の字(計 / 結.length));
    if (何 === '現在地') { var 見 = 単元の見立て(帳()); [['できる', 'できてる所'], ['あやしい', 'あやしい所'], ['これから', 'これからの所']].forEach(function (k) { var l = 見.filter(function (x) { return x.印 === k[0]; }); if (!l.length) return; var s = 札(中, k[1]), g = 要('div', 'kq-題々', s); l.forEach(function (x) { 要('span', '', g, x.u.名); }); }); 要('p', 'kq-薄', 中, '次からは、点がいちばんのびる所の説明を読んで、似た問いを解くよ'); }
    行々(札(中, '押すと 答えと解説が見られるよ'), 結);
    var 下 = 要('div', 'kq-下', 中); 部.ボタン(下, { 字: 'もう' + 日に() + '問', 押す: function () { 始める(選ぶ(日に()), '今日'); } }); 部.ボタン(下, { 字: 'おしまい', 形: '送る', 押す: 初めへ });
  }

  // ---------- 面5: 本番の通し（答えは終わるまで出さない。時間は この面を開いている間だけ数える）
  function 通をしまう() { し.書く('通し途中', 通); }
  function 通しの前(k) {
    var 中 = 掃く('前'), s = 札(中, k.題 + ' 本番の通し'); 要('p', 'kq-文', s, k.問.length + '問・' + 験.分 + '分。答えと解説は、最後に まとめて出るよ。時間は この画面を開いている間だけ数えて、途中でやめても つづきからできる'); if (験.通の字) 要('p', 'kq-薄', s, 験.通の字); if (通) 要('p', 'kq-薄', s, '途中の通しがあるよ。新しく始めると、前の通しの答えは消える');
    var 下 = 要('div', 'kq-下', 中); 部.ボタン(下, { 字: '戻る', 形: '普', 押す: 初めへ }); 部.ボタン(下, { 字: '始める', 形: '送る', 押す: function () { 通 = { 験: 験.名, 回: k.名, 列: k.問.map(function (q) { return q.id; }), 答: {}, 番: 0, 秒: 0 }; 通をしまう(); 通しへ(); } });
  }
  function 通しへ() {
    if (!通) return 初めへ(); if (通.番 >= 通.列.length) return 通しの終わり前(); var q = 問い(通.列[通.番]); if (!q) { 通.番++; return 通しへ(); }
    var 中 = 掃く('通'), 頭 = 要('div', 'kq-頭', 中); 要('b', '', 頭, (通.番 + 1) + ' / ' + 通.列.length); var 時 = 要('span', '', 頭); function 時計() { var 残 = 験.分 * 60 - (通.秒 + (計る ? (Date.now() - 計る) / 1000 : 0)); 時.textContent = 残 > 0 ? 'のこり ' + Math.ceil(残 / 60) + '分' : '時間は過ぎたよ（' + Math.ceil(-残 / 60) + '分）'; } 
    var 紙 = 問いを描く(中, q, (通.答[q.id] || []).slice(), function () { if (紙.選.length) 通.答[q.id] = 紙.選.slice(); else delete 通.答[q.id]; 通をしまう(); 字(); }), 下 = 要('div', 'kq-下', 中);
    if (通.番) 部.ボタン(下, { 字: '前へ', 形: '普', 押す: function () { 通.番--; 通をしまう(); 通しへ(); } }); var 次 = 部.ボタン(下, { 字: '次へ', 形: '送る', 押す: function () { 通.番++; 通をしまう(); 通しへ(); } }); function 字() { 次.textContent = 紙.決まり() ? '次へ' : 'あとで答える'; } 字(); 動かす(); 時計(); 針 = setInterval(時計, 5000);
  }
  function 通しの終わり前() {
    var 中 = 掃く('前'), 空 = 通.列.filter(function (id) { return (通.答[id] || []).length !== 問い(id).数; }), s = 札(中, 'さいごまで来たよ'); 要('p', 'kq-文', s, 空.length ? 'まだ選び終えていない問いが ' + 空.length + '問あるよ。押すと そこへ戻れる' : '全部 選び終えてるよ'); if (空.length) { var g = 要('div', 'kq-題々', s); 空.forEach(function (id) { var b = 要('button', '', g, '問' + 問い(id).番); b.type = 'button'; b.onclick = function () { 通.番 = 通.列.indexOf(id); 通しへ(); }; }); }
    var 下 = 要('div', 'kq-下', 中); 部.ボタン(下, { 字: '前へ', 形: '普', 押す: function () { 通.番 = 通.列.length - 1; 通しへ(); } }); 部.ボタン(下, { 字: '採点する', 形: '送る', 押す: 採点 });
  }
  function 採点() {
    var 均 = Math.max(1, Math.round(通.秒 / 通.列.length)), 結 = 通.列.map(function (id) { var q = 問い(id), z = 採る(q, 通.答[id] || []); return { q: q, id: id, 正: z.正, 選: z.選, 秒: 均 }; }), 点 = 験.分野.map(function (_, i) { return 結.filter(function (x) { return x.q.分 === i && x.正; }).length; }), 秒 = Math.round(通.秒), 名 = 通.回, 回 = 験.回.filter(function (k) { return k.名 === 名; })[0], 正 = 点.reduce(function (a, b) { return a + b; }, 0);
    残す(結, function (全) { var x = 全[験.名] || (全[験.名] = {}); x.通 = (x.通 || []).concat([[名, 今日(), 点, 秒]]).slice(-30); }); 通 = null; 通をしまう(); var 中 = 掃く('結'), 線 = 回.分野.map(function (f) { return f.基準; }), 合 = 験.合計 ? 正 / 結.length >= 験.合計 : 線.every(function (k, i) { return !k || 点[i] >= k; }), 大 = 要('div', 'kq-終', 中);
    要('b', '', 大, 結.length + '問中 ' + 正 + '問 正解'); 要('span', '', 大, (合 ? '🎉 合格の目安をこえたよ' : '合格の目安まで もう少し') + '・' + 秒の字(秒)); var s = 札(中, '分野ごと'); 回.分野.forEach(function (f, i) { var r = 要('div', 'kq-行', s); 要('span', '', r, f.名); 要('b', '', r, 点[i] + ' / ' + f.満 + (!験.合計 && f.基準 ? '（合格点 ' + f.基準 + '）' : '')); });
    行々(札(中, '押すと 答えと解説が見られるよ'), 結.map(function (x) { return { id: x.id, 正: x.正 }; })); var 下 = 要('div', 'kq-下', 中); 部.ボタン(下, { 字: 'おしまい', 形: '送る', 押す: 初めへ });
  }

  // ---------- 棚から: 紙と束を組んで 験 にする
  function 組む(名, 紙, 束々) { // 束々 = [{名, 題, 中}]
    var 測 = +紙.測 || 2, x = { 名: 名, 題: 紙.題, 正: 紙.正, 分野: 紙.分野, 合計: 紙.合格 && 紙.合格.形 === '合計' ? 紙.合格.率 : 0, 分: 紙.本番 && 紙.本番.分 || 120, 通の字: 紙.本番 && 紙.本番.字 || '', 日に: 紙.日に, 測: 測, 印: 紙.印, 出: 紙.出どころ || {}, 元: 紙.元 || [], 断り: 紙.断り, 引: {}, 問: [] };
    x.単元 = (紙.単元 && 紙.単元.length ? 紙.単元 : 紙.分野.map(function (f, i) { return { 鍵: 'f' + i, 名: f.名, 分: i }; })).map(function (u) { return Object.assign({}, u, { 問: [], 今の問: [] }); }); var 引 = {}; x.単元.forEach(function (u) { 引[u.鍵] = u; });
    x.回 = 束々.map(function (b, 年) { var 問 = b.中.問.map(function (q) { var u = 引[q.単] || x.単元.filter(function (y) { return y.分 === q.分; })[0] || x.単元[0], z = Object.assign({}, q, { 回: b.名, 年: 年, 年の題: 束々.length > 1 || q.今 ? b.題 : '', id: b.名 + '/' + q.番, 単: u.鍵, 出: Object.assign({}, x.出, b.中.出どころ) }); u.問.push(z); if (!q.今) u.今の問.push(z); x.問.push(z); x.引[z.id] = z; return z; }); return { 名: b.名, 題: b.題, 問: 問, 分野: b.中.分野 || 紙.分野 }; });
    x.今の問 = x.問.filter(function (q) { return !q.今; }); return x; // 今の決まりと答えがちがう問いは 毎日の問いに出さない。年度ごとと 通しでだけ出る
  }
  function 途をもらう() {
    var t = し.読む('途中', null), y = し.読む('通し途中', null); if (t && t.束 && Array.isArray(t.列)) { t = Object.assign({}, t, { 験: 験.引[t.束 + '/' + t.列[0]] ? 験.名 : '', 列: t.列.map(function (n) { return t.束 + '/' + n; }), 結: (t.結 || []).filter(Boolean).map(function (r) { return { id: t.束 + '/' + r.番, 正: r.正, 秒: r.秒, まぐれ: r.まぐれ }; }) }); delete t.束; } // 版1の途中
    途 = t && t.験 === 験.名 && t.列.some(問い) && (t.結 || []).every(function (r) { return 問い(r.id); }) ? t : null; 通 = y && y.験 === 験.名 && y.列.every(問い) ? y : null;
  }
  function 開ける(r) { try { return r && r.中 ? { 版: r.版, 中: JSON.parse(r.中) } : null; } catch (e) { return null; } }
  function 棚の版(n) { var x = 棚.filter(function (y) { return y.名 === n; })[0]; return x ? x.版 : ''; }
  function もらう(n) { // 端末の写し。版がちがう時だけ 門に聞く
    return Promise.resolve(し.奥を読む('束/' + n)).catch(function () { return null; }).then(function (c) { if (c && c.中 && c.版 === 棚の版(n)) return 開ける(c); return 口.めくる図({ 読む: n, 版: '' }).then(function (r) { if (!r || !r.中) return 開ける(c); し.奥へ('束/' + n, r); return 開ける(r); }, function (e) { if (c && c.中) return 開ける(c); throw e; }); });
  }
  function 試験の列() { // 紙が先。どの紙にも入っていない束は、束だけで1つの試験
    var 中 = {}, 出 = []; 棚.forEach(function (x) { var k = 紙々[x.名]; if (k) { 出.push({ 名: x.名, 字: k.題 }); (k.回 || []).forEach(function (r) { 中[r.名] = 1; }); } }); 出.sort(function (a, b) { return (+紙々[a.名].順 || 99) - (+紙々[b.名].順 || 99); }); 棚.forEach(function (x) { if (!紙々[x.名] && !/^shiken-/.test(x.名) && !中[x.名]) 出.push({ 名: x.名, 字: x.題 }); }); return 出;
  }
  function 試験を開く(n) {
    var 紙 = 紙々[n], 列 = 紙 ? (紙.回 || []).filter(function (r) { return 棚の版(r.名); }) : [{ 名: n, 題: '' }], 印 = n + '|' + 棚の版(n) + '|' + 列.map(function (r) { return r.名 + 棚の版(r.名); }).join(); if (験 && 験.印の字 === 印) return Promise.resolve();
    return Promise.all(列.map(function (r) { return もらう(r.名).catch(function () { return null; }).then(function (b) { return b && Array.isArray(b.中.問) ? { 名: r.名, 題: r.題, 中: b.中 } : null; }); })).then(function (l) {
      l = l.filter(Boolean); if (!l.length) throw new Error('問いが まだ届いていない'); var 新 = 組む(n, 紙 || l[0].中, l); if (!紙) 新.正 = l[0].中.題; 新.印の字 = l.length === 列.length ? 印 : ''; 
      function 替える() { 験 = 新; し.書く('前に見た', n); 途をもらう(); } if (験 && 験.名 === n && 面) { 後 = 替える; return; } 替える(); 初めへ(); // 解いている途中は 取りかえない（初めに戻った時に替わる）
    });
  }
  function 受ける(r) {
    if (!r || !Array.isArray(r.図)) return Promise.resolve(); 棚 = r.図; し.書く('一覧', 棚);
    return Promise.all(棚.filter(function (x) { return /^shiken-/.test(x.名); }).map(function (x) { return もらう(x.名).then(function (k) { if (k && k.中.種 === '試験') 紙々[x.名] = k.中; }).catch(function () { }); })).then(function () {
      var l = 試験の列(), 前 = 験 ? 験.名 : し.読む('前に見た', ''), n = l.some(function (x) { return x.名 === 前; }) ? 前 : (l.filter(function (x) { return 紙々[x.名] && 紙々[x.名].回.some(function (k) { return k.名 === 前; }); })[0] || l[0] || {}).名; return n ? 試験を開く(n) : undefined;
    });
  }
  function 箱を見る(続き, 回) { return 口.めくる図(続き ? { 箱: true, 続き: true } : { 箱: true }).then(function (r) { return r && r.残 && 回 > 1 ? 箱を見る(true, 回 - 1) : 受ける(r); }); } // 一度に取りきれない時は 続けて聞く。画面は 全部そろってから替える
  function 言う(字) { if (験) return; 根.innerHTML = ''; 部.空(根, 字); }
  function 見えた() {
    見えてる = true; if (験) { if (!面) 初めへ(); else 動かす(); }
    else { 棚 = し.読む('一覧', []); if (!Array.isArray(棚)) 棚 = []; 言う('読みこみ中…'); }
    if (聞き中 || Date.now() - 聞いた時 < 60e3) return; 聞き中 = true;
    (験 || !棚.length ? Promise.resolve() : 受ける({ 図: 棚 }).catch(function () { })).then(function () { return 口.めくる図({ 一覧: true }); }).then(受ける).then(function () { return 箱を見る(false, 3); }).then(function () { 聞いた時 = Date.now(); 言う('問いは まだ届いていないよ'); }).catch(function () { 言う('問いを読めなかったよ。少しおいて、もう一度開いてね'); }).then(function () { 聞き中 = false; });
  }
  if (し.そろったら) し.そろったら(function (k) { if (k.indexOf('記録') >= 0 && 験 && !面 && 見えてる) 初めへ(); }); // ほかの入口で解いた分が届いた
});
