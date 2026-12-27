// 過去問 版1（12-27）: 門から渡された 問いの束を、1日5問から解く窓
//  ・ここが知っているのは「問いを出す・答え合わせ・残す・次を選ぶ」ことだけ。問いの中身も 題も この置き場には無く、門の棚（口.めくる図 → /_mekuru の 棚 問い）が 本人にだけ渡す
//  ・束 = { 題, 日に, 分野:[{名, 満, 基準}], 出どころ:{鍵:[名, 住所]}, 元:[[名, 住所]], 断り, 問:[{番, 分, 札, 文, 肢[5], 答[番…], 数, 説:[[確か 1/0, 字]…], 源:[[鍵, 条]…], 改?, コツ?}] }
//  ・記録は この塊の しまう.そろえて（どの入口でも同じ）。形 = { 束の名: { 問: { 番: [回, 正解した回, 日の番号, 秒, 続けて正解, 選んだ番] }, 日: { 日の番号: [解いた, 正解] } } }
//  ・次に出す物: まちがえた問い（次の日から）→ 間をあけた復習（1・3・7・21・45日）→ まだの問い。分野ごとに基準があるので、基準から遠い分野を 5問のうち3〜4問にする
土台.塊を登録({ 名前: '過去問', 版: 'v1', 道具: ['席', '画面', '部品', '口', 'しまう'], 席: 'ページ', 聞く: [], 出す: [] }, function (道具) {
  var 部 = 道具.部品, 口 = 道具.口, し = 道具.しまう, 束々 = [], 名 = '', 束 = null, 面 = '', 途 = null, 聞き中 = false, 聞いた時 = 0, 計る = 0, 見えてる = false;
  var 箱 = 道具.席.ページ({ 名前: '過去問', 絵: '✏️', 見えた: 見えた, 隠れた: function () { 止める(); 見えてる = false; }, 場所: {
    今: function () { return 面; }, へ: function (k) { if (k === '問' && 途 && 途.列.length) 問いへ(); else 初めへ(); }, 親: function (k) { return k ? '' : null; } } });
  function 要(t, c, 親, 字) { var e = document.createElement(t); if (c) e.className = c; if (字 != null) e.textContent = 字; if (親) 親.appendChild(e); return e; }
  var 根 = 要('div', 'kq', 箱); // 窓の枠は 箱の中身を 送る板へ移す。だから描くのは いつも この中だけ（箱を空にすると 窓の帯まで消える）
  function 今日() { var d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 864e5); }
  function 秒の字(s) { s = Math.round(s); return s >= 60 ? Math.floor(s / 60) + '分' + (s % 60 ? s % 60 + '秒' : '') : s + '秒'; }

  // ---------- 記録
  function 帳() { var x = し.そろえて読む('記録', null); return x && typeof x === 'object' ? x : {}; }
  function 記() { var x = 帳()[名] || {}; return { 問: x.問 || {}, 日: x.日 || {} }; }
  function 残す(q, 正, 秒, 選) {
    var 全 = JSON.parse(JSON.stringify(帳())), x = 全[名] || (全[名] = {}), 問 = x.問 || (x.問 = {}), 日 = x.日 || (x.日 = {}), 前 = 問[q.番] || [0, 0, 0, 0, 0, ''], t = 今日(), d = 日[t] || [0, 0];
    問[q.番] = [前[0] + 1, 前[1] + (正 ? 1 : 0), t, 秒, 正 ? 前[4] + 1 : 0, 選.join('')]; 日[t] = [d[0] + 1, d[1] + (正 ? 1 : 0)];
    Object.keys(日).sort(function (a, b) { return a - b; }).slice(0, -120).forEach(function (k) { delete 日[k]; }); し.そろえて書く('記録', 全);
  }
  function まぐれにする(q) { var 全 = JSON.parse(JSON.stringify(帳())), r = 全[名] && 全[名].問 && 全[名].問[q.番]; if (!r) return; r[4] = 0; し.そろえて書く('記録', 全); } // 次の日に もう一度出る

  // ---------- 見立て: 分野ごとの 今の力（最後に正解した問いの数）と、基準までの遠さ
  function 見立て() {
    var r = 記(); return 束.分野.map(function (f, i) {
      var 解 = 0, 取 = 0, 秒 = 0; 束.問.forEach(function (q) { var x = r.問[q.番]; if (q.分 !== i || !x) return; 解++; 秒 += x[3]; if (x[4] > 0) 取++; });
      return { 名: f.名, 満: f.満, 基準: f.基準, 解: 解, 取: 取, 秒: 解 ? 秒 / 解 : 0, 差: 解 >= 3 ? 取 / 解 - f.基準 / f.満 : null };
    });
  }
  function 弱い(見) { // → [弱い順の分野の番, 5問のうち 弱い方に出す数]
    var 番 = 見.map(function (_, i) { return i; }), わか = 見.every(function (x) { return x.差 !== null; });
    番.sort(function (a, b) { return わか ? 見[a].差 - 見[b].差 : 見[a].解 / 見[a].満 - 見[b].解 / 見[b].満 || 見[b].満 - 見[a].満; });
    return { 順: 番, わか: わか, 多め: わか && 番.length > 1 && 見[番[1]].差 - 見[番[0]].差 > 0.2 ? 0.8 : 0.6 };
  }
  var 間 = [1, 1, 3, 7, 21, 45];
  function まちがい() { var r = 記(); return 束.問.filter(function (q) { var x = r.問[q.番]; return x && x[4] === 0; }).sort(function (a, b) { return r.問[a.番][2] - r.問[b.番][2]; }); }
  function 選ぶ(数) {
    var r = 記(), t = 今日(), 見 = 見立て(), 弱 = 弱い(見), 種 = t * 7919;
    function くじ(n) { var x = Math.sin(種 + n * 12.9898) * 43758.5453; return x - Math.floor(x); }
    var 山 = 束.分野.map(function (_, i) {
      var 直 = [], 復 = [], 新 = [], 他 = []; 束.問.forEach(function (q) { if (q.分 !== i) return; var x = r.問[q.番]; if (!x) 新.push(q); else if (x[4] === 0 && t > x[2]) 直.push(q); else if (x[4] > 0 && t - x[2] >= 間[Math.min(x[4], 5)]) 復.push(q); else 他.push(q); });
      function 古い(a, b) { return r.問[a.番][2] - r.問[b.番][2]; } 直.sort(古い); 復.sort(古い); 他.sort(function (a, b) { return r.問[a.番][4] - r.問[b.番][4] || 古い(a, b); }); 新.sort(function (a, b) { return くじ(a.番) - くじ(b.番); });
      return { 直: 直.length, 前: 直.concat(復), 新: 新, 他: 他 };
    });
    var 出 = []; // やり直しは 分野ごとの枠の6割まで（枠が1つなら まちがい → まだの問い の順）。片方の分野のまちがいで 全部が埋まらないように。まだの問いが無ければ いくつでも
    弱.順.forEach(function (i, n) {
      var 枠 = 弱.順.length < 2 ? 数 : n === 0 ? Math.round(数 * 弱.多め) : 数 - 出.length, m = 山[i], 前の上 = 枠 === 1 ? Math.min(1, m.直) : Math.ceil(枠 * 0.6), 前数 = 0;
      while (枠-- > 0) { var q = m.前.length && (前数 < 前の上 || !m.新.length) ? (前数++, { q: m.前.shift() }) : m.新.length ? { q: m.新.shift() } : m.他.length ? { q: m.他.shift() } : null; if (!q) break; 出.push(q); }
    });
    弱.順.forEach(function (i) { var m = 山[i], 残 = m.前.concat(m.新, m.他); while (出.length < 数 && 残.length) 出.push({ q: 残.shift() }); });
    return 出.map(function (x) { return x.q.番; });
  }
  function 問い(番) { return 束.問.filter(function (q) { return q.番 === 番; })[0]; }

  // ---------- 面1: 初め
  function 掃く(新面) { 止める(); 根.innerHTML = ''; if (根.parentNode) 根.parentNode.scrollTop = 0; 面 = 新面; var 中 = 要('div', 'kq-中', 根); return 中; }
  function 初めへ() {
    if (!束) return; var 中 = 掃く(''), 見 = 見立て(), 弱 = 弱い(見), r = 記(), 誤 = まちがい(), 今 = r.日[今日()] || [0, 0], 続 = 0, t = 今日(); for (var d = r.日[t] ? t : t - 1; r.日[d]; d--) 続++;
    if (束々.length > 1) { var 札 = 部.札たち(中, 束々.map(function (x) { return { 名: x.名, 字: x.題 }; }), null); 札.選ぶ(名); 札.帯.addEventListener('click', function (e) { var i = Array.prototype.indexOf.call(札.帯.children, e.target.closest('button')); if (i >= 0 && 束々[i].名 !== 名) 束を開く(束々[i].名); }); }
    var 頭 = 要('div', 'kq-頭', 中); 要('b', '', 頭, 束.題 || ''); 要('span', '', 頭, (今[0] ? '今日 ' + 今[0] + '問' : '今日は まだ') + (続 > 1 ? '・' + 続 + '日つづいてる' : ''));
    var 続き = 途 && 途.列.length && 途.番 < 途.列.length;
    部.ボタン(中, { 絵: '✏️', 字: 続き ? 'つづきから（あと' + (途.列.length - 途.番) + '問）' : 今[0] ? 'もう' + 日に() + '問' : '今日の' + 日に() + '問', 形: '大', 押す: function () { if (!続き) 始める(選ぶ(日に()), '今日'); else 問いへ(); } }).classList.add('kq-主');
    if (誤.length) 部.ボタン(中, { 絵: '🔁', 字: 'まちがい直し（' + 誤.length + '問）', 押す: function () { 始める(誤.slice(0, 日に()).map(function (q) { return q.番; }), '直し'); } }).classList.add('kq-広');
    var 力 = 要('section', 'kq-札', 中); 要('h3', '', 力, 'いまの力'); 見.forEach(function (x) { ものさし(力, x); });
    要('p', 'kq-薄', 力, '線が基準。' + (見.length > 1 ? 'どちらも線をこえると合格の形。' : '') + '最後に正解した問いだけを数えているよ');
    var 次 = 要('section', 'kq-札', 中); 要('h3', '', 次, '次にやる所'); 要('p', 'kq-文', 次, 次の字(見, 弱, 誤));
    if (誤.length) { var l = 要('div', 'kq-題々', 次); 誤.slice(0, 8).forEach(function (q) { 要('span', '', l, q.札); }); }
    var 足 = 要('details', 'kq-足', 中); 要('summary', '', 足, 'この問いの元と 決まり'); 要('p', '', 足, 束.断り || ''); (束.元 || []).forEach(function (x) { つなぎ(要('p', '', 足), x[0], x[1]); });
  }
  function 日に() { return Math.max(1, Math.min(20, +束.日に || 5)); }
  function ものさし(親, x) {
    var g = 要('div', 'kq-力', 親), 上 = 要('div', 'kq-力の字', g); 要('span', '', 上, x.名); 要('b', '', 上, x.取 + ' / 基準' + x.基準);
    var 棒 = 要('div', 'kq-棒', g); 棒.setAttribute('role', 'img'); 棒.setAttribute('aria-label', x.名 + ' ' + x.満 + '問のうち 解いた ' + x.解 + '、正解 ' + x.取 + '、基準 ' + x.基準);
    要('i', 'kq-解', 棒).style.width = x.解 / x.満 * 100 + '%'; 要('i', 'kq-取', 棒).style.width = x.取 / x.満 * 100 + '%'; 要('i', 'kq-線', 棒).style.left = x.基準 / x.満 * 100 + '%';
    要('div', 'kq-薄', g, x.満 + '問のうち ' + x.解 + '問解いた' + (x.解 ? '・1問 平均' + 秒の字(x.秒) : ''));
  }
  function 次の字(見, 弱, 誤) {
    var 解 = 見.reduce(function (a, x) { return a + x.解; }, 0); if (!解) return 'まずは' + 日に() + '問。解いた分から、弱い所が見えてくるよ';
    var w = 見[弱.順[0]], 字 = []; if (弱.わか && 見.length > 1) 字.push(w.差 < 0 ? '「' + w.名 + '」が基準まで遠いから、多めに出すね' : 'どちらも基準をこえるペース。このままいこう');
    else if (見.length > 1) 字.push('「' + w.名 + '」が まだ少ないから、多めに出すね'); if (誤.length) 字.push('まちがえた問いは、次の日からまた出るよ'); return 字.join('。');
  }
  function つなぎ(親, 字, 道) { if (!/^https:\/\//.test(道 || '')) return 要('span', '', 親, 字); var a = 要('a', '', 親, 字); a.href = 道; a.target = '_blank'; a.rel = 'noopener noreferrer'; return a; }

  // ---------- 面2: 問い
  function 始める(列, 何) { if (!列.length) return; 途 = { 束: 名, 何: 何, 列: 列, 番: 0, 結: [], 秒: 0 }; 途をしまう(); 問いへ(); }
  function 途をしまう() { し.書く('途中', 途); }
  function 動かす() { if (!計る && 見えてる && !document.hidden && 面 === '問' && 途 && !途.済) 計る = Date.now(); }
  function 止める() { if (!計る) return; if (途) 途.秒 = Math.min(900, (途.秒 || 0) + (Date.now() - 計る) / 1000); 計る = 0; if (途) 途をしまう(); }
  document.addEventListener('visibilitychange', function () { if (document.hidden) 止める(); else 動かす(); });
  function 問いへ() {
    var q = 途 && 問い(途.列[途.番]); if (!q) { 途 = null; 途をしまう(); return 初めへ(); }
    var 中 = 掃く('問'), 選 = 途.済 ? 途.済.選.slice() : [], 頭 = 要('div', 'kq-頭', 中); 要('b', '', 頭, (途.番 + 1) + ' / ' + 途.列.length); 要('span', '', 頭, 束.分野[q.分].名 + '・問' + q.番);
    要('p', 'kq-問', 中, q.文); var 列 = 要('div', 'kq-肢々', 中), 言 = 要('p', 'kq-薄', 中, q.数 + 'つ選んでね'); 言.setAttribute('aria-live', 'polite');
    var ボ = q.肢.map(function (s, i) { var b = 要('button', 'kq-肢', 列); b.type = 'button'; 要('i', '', b, String(i + 1)); 要('span', '', b, s); b.setAttribute('aria-pressed', 'false'); b.onclick = function () { 押す(i + 1); }; return b; });
    var 下 = 要('div', 'kq-下', 中), 決 = 部.ボタン(下, { 字: '答え合わせ', 形: '送る', 押す: function () { 止める(); var 合 = 選.filter(function (n) { return q.答.indexOf(n) >= 0; }).length, 正 = 合 === q.数, 秒 = Math.max(1, Math.round(途.秒)); 残す(q, 正, 秒, 選.sort()); 途.済 = { 選: 選, 正: 正, 合: 合, 秒: 秒 }; 途.結[途.番] = { 番: q.番, 正: 正, 秒: 秒 }; 途をしまう(); 答えを出す(); } });
    function 押す(n) { if (途.済) return; var i = 選.indexOf(n); if (i >= 0) 選.splice(i, 1); else if (選.length >= q.数) { 言.textContent = 'もう' + q.数 + 'つ選んだよ。替える時は、先に1つ外してね'; return; } else 選.push(n); 描く(); }
    function 描く() { ボ.forEach(function (b, i) { b.setAttribute('aria-pressed', String(選.indexOf(i + 1) >= 0)); }); 決.disabled = 選.length !== q.数; var 残 = q.数 - 選.length; 言.textContent = 残 ? (選.length ? 'あと' + 残 + 'つ' : q.数 + 'つ選んでね') : 'これでよければ「答え合わせ」'; }
    function 答えを出す() {
      var z = 途.済; 言.remove(); 決.remove(); 中.setAttribute('data-済', z.正 ? '正' : '誤');
      var 結 = 要('div', 'kq-結'); 中.insertBefore(結, 列); 要('b', '', 結, z.正 ? '⭕ 正解' : z.合 ? '🔺 おしい（' + q.数 + 'つのうち' + z.合 + 'つ合ってる）' : '❌ ざんねん'); 要('span', '', 結, 秒の字(z.秒));
      if (q.改) 中.insertBefore(要('p', 'kq-改', null, '⚠ ' + q.改), 列);
      ボ.forEach(function (b, i) {
        var 丸 = q.答.indexOf(i + 1) >= 0, 選んだ = z.選.indexOf(i + 1) >= 0, 説 = q.説[i]; b.disabled = true; b.setAttribute('aria-pressed', String(選んだ)); b.setAttribute('data-丸', 丸 ? '1' : '0');
        var 印 = 要('em', '', b, 丸 ? '○' : '×'); if (選んだ) 要('small', '', 印, '選んだ'); b.insertBefore(印, b.lastChild === 印 ? b.children[1] : null);
        var p = 要('p', 'kq-説', null, 説[1]); if (!説[0]) p.appendChild(要('mark', '', null, '未確認')); 列.insertBefore(p, b.nextSibling);
      });
      if (q.コツ) 要('p', 'kq-コツ', 列, '💡 ' + q.コツ);
      var 元 = 要('details', 'kq-足', 列); 要('summary', '', 元, '出どころ'); if (!q.源.length) 要('p', '', 元, 'この問いの解説は、公式の資料でまだ確かめていないよ');
      var 前 = null; q.源.forEach(function (s) { var x = 束.出どころ[s[0]], c = 要('p', '', 元); if (x) { つなぎ(c, x[0], x[1]); if (s[1]) c.appendChild(document.createTextNode(' ' + s[1])); 前 = c; } else if (前) { 前.appendChild(document.createTextNode('・' + s[1])); c.remove(); } else c.textContent = s[1]; });
      if (z.正) { var ま = 部.ボタン(下, { 字: 'まぐれだった', 形: '普', 押す: function () { まぐれにする(q); 途.結[途.番].まぐれ = true; 途をしまう(); ま.disabled = true; ま.textContent = 'また出すね'; } }); if (途.結[途.番].まぐれ) { ま.disabled = true; ま.textContent = 'また出すね'; } }
      部.ボタン(下, { 字: 途.番 + 1 < 途.列.length ? '次へ' : '終わり', 形: '送る', 押す: function () { 途.番++; 途.済 = null; 途.秒 = 0; 途をしまう(); if (途.番 < 途.列.length) 問いへ(); else 終わり(); } });
    }
    if (途.済) 答えを出す(); else { 描く(); 動かす(); }
  }

  // ---------- 面3: 終わり
  function 終わり() {
    var 結 = 途.結.slice(), 中 = 掃く('結'), 正 = 結.filter(function (x) { return x.正; }).length, 計 = 結.reduce(function (a, x) { return a + x.秒; }, 0), 見 = 見立て(); 途 = null; 途をしまう();
    var 大 = 要('div', 'kq-終', 中); 要('b', '', 大, 結.length + '問中 ' + 正 + '問 正解'); 要('span', '', 大, '1問 平均' + 秒の字(計 / 結.length));
    var l = 要('section', 'kq-札', 中); 結.forEach(function (x) { var q = 問い(x.番), r = 要('div', 'kq-行', l); 要('i', '', r, x.正 ? '⭕' : '❌'); 要('span', '', r, q.札 + (x.まぐれ ? '（まぐれ）' : '')); 要('small', '', r, 秒の字(x.秒)); });
    var 力 = 要('section', 'kq-札', 中); 要('h3', '', 力, 'いまの力'); 見.forEach(function (x) { ものさし(力, x); }); 要('p', 'kq-文', 力, 次の字(見, 弱い(見), まちがい()));
    var 下 = 要('div', 'kq-下', 中); 部.ボタン(下, { 字: 'もう' + 日に() + '問', 押す: function () { 始める(選ぶ(日に()), '今日'); } }); 部.ボタン(下, { 字: 'おしまい', 形: '送る', 押す: 初めへ });
  }

  // ---------- 門から束をもらう: 端末の写し → 裏で版を聞く
  function 写し(n) { return Promise.resolve(し.奥を読む('束/' + n)).catch(function () { return null; }); }
  function 載せる(p) { var x = null; try { x = JSON.parse(p.中); } catch (e) { } if (!x || !Array.isArray(x.問) || !Array.isArray(x.分野)) return false; 名 = p.名; 束 = x; 束.版 = p.版; var t = し.読む('途中', null); 途 = t && t.束 === 名 && Array.isArray(t.列) && t.列.every(問い) ? t : null; return true; }
  function 束を開く(n) {
    し.書く('前に見た', n); var x = 束々.filter(function (y) { return y.名 === n; })[0];
    return 写し(n).then(function (c) {
      if (c && c.中 && !(束 && 名 === n) && 載せる(c)) 初めへ(); if (c && c.中 && x && x.版 === c.版) return;
      return 口.めくる図({ 読む: n, 版: c && c.中 ? c.版 : '' }).then(function (r) { if (!r || !r.中) return; し.奥へ('束/' + n, r); if (束 && 名 === n && 面) return; if (載せる(r)) 初めへ(); }); // 解いている途中の束は 取りかえない（次に開いた時）
    });
  }
  function 受ける(r) { if (!r || !Array.isArray(r.図)) return Promise.resolve(); 束々 = r.図; し.書く('一覧', 束々); var 前 = 名 || し.読む('前に見た', ''), n = 束々.some(function (x) { return x.名 === 前; }) ? 前 : 束々[0] && 束々[0].名; return n ? 束を開く(n) : Promise.resolve(); }
  function 言う(字) { if (束) return; 根.innerHTML = ''; 部.空(根, 字); }
  function 見えた() {
    見えてる = true; if (束) { if (!面) 初めへ(); else 動かす(); }
    else { 束々 = し.読む('一覧', []); if (!Array.isArray(束々)) 束々 = []; 言う('読みこみ中…'); }
    if (聞き中 || Date.now() - 聞いた時 < 60e3) return; 聞き中 = true;
    (束 || !束々.length ? Promise.resolve() : 受ける({ 図: 束々 }).catch(function () { })).then(function () { return 口.めくる図({ 一覧: true }); }).then(受ける).then(function () { return 口.めくる図({ 箱: true }); }).then(受ける).then(function () { 聞いた時 = Date.now(); 言う('まだ問いが届いていないよ'); }).catch(function () { 言う('問いを読めなかったよ。少しおいて、もう一度開いてね'); }).then(function () { 聞き中 = false; });
  }
  if (し.そろったら) し.そろったら(function (k) { if (k.indexOf('記録') >= 0 && 束 && !面 && 見えてる) 初めへ(); }); // ほかの入口で解いた分が届いた
});
