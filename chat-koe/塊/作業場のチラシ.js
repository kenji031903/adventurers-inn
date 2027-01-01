// 作業場のチラシ（版2: ファイル（パワポ・ワード・エクセル・PDF）から紙を起こして、そのまま型にできる。読むのは 塊/チラシの読みこみ.js）
// 作業場のチラシ（版1）2026-12-28 セツナ（頼まれた事: 作業場でチラシを作る。型を選んで、変える所だけ入れて、印刷まで）
//  作業場の一覧の「🪧 チラシを作る」から開く1枚と、チラシを直している時の ならではの事（文字・絵を足す、型にする、印刷・保存）を持つ
//  ・紙は A4 の頁（塊/紙の頁.js の形）。直す・戻す・頼む・しまう は 作業場のページと同じ道（塊/作業場_中.js）。ここは 新しい口を作らない
//  ・元は 保管庫の 資料室/作業場/チラシ/ だけ: チラシ = 品_….md と頁、型 = 型_….md、素材 = 素材.md（一覧）と img/。中身（名・連絡先・絵）は このリポに書かない。ここにあるのは 空の形だけ
//  ・型の棚（塊/型の棚.js）が しまう・選ぶ・名を変える・外す・変える所の記入 を持つ。棚の行には 変えた所だけが入る（作業場/チラシの型）
//  ・月の型: 型の札に 月: { 第, 曜, 替: {'年-月': '年-月-日'}, まで, 内容: [12か月分] } があると、日にち・年間予定・絵・題の色を 選んだ月から機械が入れる（AIは使わない）
//  借 = { 道具, 蔵, 呼ぶ, 根, 段, 知, 品々(), 本々(), 様子() → 字, 読み直す, 開く(品), 足した(品, 文), 絵を読む(名) → Promise(Blob), 絵の鍵(名), 端末の絵() → Promise, 重ね先(), 今() → { 品, 文, 頁 }, 入れる(新, 訳, 選番), 帳(鍵), 帳を変える(鍵, 値) }
window.作業場のチラシ = (function () {
  // ---------- 月の計算（年・月の数だけ。端末の時の設定に左右されない）
  function 二(n) { return ('0' + n).slice(-2); }
  function 曜は(年, 月, 日) { return new Date(Date.UTC(年, 月 - 1, 日)).getUTCDay(); }
  function 第曜(年, 月, 第, 曜) { return 1 + (曜 - 曜は(年, 月, 1) + 7) % 7 + (第 - 1) * 7; }
  function 次の月(a) { return a.月 === 12 ? { 年: a.年 + 1, 月: 1 } : { 年: a.年, 月: a.月 + 1 }; }
  function 開催日(決, 年, 月) { var 替 = /^(\d+)-(\d+)-(\d+)$/.exec((決.替 || {})[年 + '-' + 二(月)] || ''), 日 = 替 ? +替[3] : 第曜(年, 月, 決.第, 決.曜); return { 年: 年, 月: 月, 日: 日, 替: !!替, 未: !!決.まで && 年 + '-' + 二(月) > 決.まで }; }
  function 日の字(d) { return d.月 + '月' + d.日 + '日(' + '日月火水木金土'.charAt(曜は(d.年, d.月, d.日)) + ')'; }
  function 年度(d) { return (d.月 < 4 ? d.年 - 1 : d.年) - 2018; }
  function これから(決, 今, 数) { var a = { 年: 今.getFullYear(), 月: 今.getMonth() + 1 }, 出 = []; for (var i = 0; 出.length < 数 && i < 14; i++) { var d = 開催日(決, a.年, a.月); if (i || d.日 > 今.getDate()) 出.push(d); a = 次の月(a); } return 出; }
  function 予定(決, d) { var 出 = [], a = { 年: d.年, 月: d.月 }; for (;;) { 出.push(開催日(決, a.年, a.月)); if (a.月 === 3) return 出; a = 次の月(a); } }
  function 季節(月) { return 月 >= 3 && 月 <= 5 ? '春' : 月 >= 6 && 月 <= 8 ? '夏' : 月 >= 9 && 月 <= 11 ? '秋' : '冬'; }
  function 選び(素, 所, 月) { var 列 = (素 && 素.絵 || []).filter(function (x) { return x.所 === 所; }), 出 = null; [月 + '月', 季節(月), '通年'].some(function (時) { 出 = 列.filter(function (x) { return x.時 === 時; })[0] || null; return 出; }); return 出; }
  function 月の値(k, d, 素) { // → { 値, 無い: [素材の無い所] }
    var 決 = k.月, 無い = [], 値 = { 開催日: '令和' + (d.年 - 2018) + '年' + 日の字(d), 年度: String(年度(d)), 年間予定: 予定(決, d).map(function (x) { return x.月 + '月' + x.日 + '日' + (x.替 ? ' 赤' : ''); }).join('\n') }, 背 = null, 合う = {};
    if (決.内容 && 決.内容[d.月 - 1]) 値.内容 = 決.内容[d.月 - 1];
    k.欄.forEach(function (q) { if (q.形 !== '絵' || !q.所) return; var x = 選び(素, q.所, d.月); if (q.所 === '背景') { 背 = x; 合う = x && x.合う || {}; } 値[q.名] = x ? x.絵 : ''; if (!x) 無い.push(q.名); });
    k.欄.forEach(function (q) { if (q.形 === '絵' && 合う[q.所]) { 値[q.名] = 合う[q.所]; 無い = 無い.filter(function (n) { return n !== q.名; }); } }); if (背) Object.assign(値, 色の値(背)); return { 値: 値, 無い: 無い };
  }
  function 色の値(x) { return x && x.字色 ? { 題の色: x.字色, 副題の色: x.副色 || x.字色 } : {}; }
  function 題に(k, d, 値) { var 表 = d ? { 和年: d.年 - 2018, 年: d.年, 月: d.月, 日: d.日 } : {}; return String(k.題 || k.名).replace(/\{\{\s*([^{}]+?)\s*\}\}/g, function (_, n) { return 表[n] != null ? 表[n] : 値[n] || ''; }).replace(/[\\/:*?"<>|`]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 40) || 'チラシ'; }
  // 穴に入れたあとの仕上げ: くり返しの行（data-kuri）を1行ずつに。おわりに「赤」と書いた行は赤い字
  function 仕上げ(h) {
    return h.replace(/<p data-kuri="([^"]*)" style="([^"]*)">([\s\S]*?)<\/p>/g, function (_, 名, 形, 中) { return 中.split('<br>').filter(function (t) { return t.trim(); }).map(function (t) { var 赤 = /[\s　]*[（(]?赤[)）]?\s*$/.test(t); return '<p data-kuri="' + 名 + '" style="' + (赤 ? 形.replace(/(^|;)\s*color:[^;]*/, '$1color:#ff0000') : 形) + '">' + t.replace(/[\s　]*[（(]?赤[)）]?\s*$/, '') + '</p>'; }).join(''); })
      .replace(/<img[^>]*\ssrc=""[^>]*>\n?/g, '').replace(/(--[^:;"{}]+):(?=;|")/g, '$1:#222222');
  }
  // 出来たチラシ → 型。印（data-ana・data-kuri）のある所は そのまま穴に戻し、選んだ行も穴にする
  function 行々(d) { return Array.prototype.slice.call(d.querySelectorAll('.ji p,.hyo td p')).filter(function (p) { return p.textContent.trim() && !p.querySelector('[data-ana]') && !p.hasAttribute('data-kuri'); }).map(function (p) { var t = p.textContent.replace(/\s+$/, ''), m = /^\s*([^：:]{1,8})[：:]\s*(\S[\s\S]*)$/.exec(t), 値 = m ? m[2] : t.trim(); return { p: p, 頭: m ? m[1].trim() : '', 値: 値, 字: t.trim(), 印: /日時|日にち|日付|期日|内容|テーマ|月号/.test(m ? m[1] : '') || /\d{1,2}\s*[\/月]\s*\d{1,2}|第\s*\d+\s*回|令和\s*\d|20\d\d年/.test(t) }; }); }
  function 型の形(h, 選, 元) { // 選 = 穴にする行の番の列
    var d = new DOMParser().parseFromString(h, 'text/html'), 欄 = [], 有 = {}; function 名を(n) { n = String(n || '').replace(/[{}\s]+/g, '').slice(0, 10) || '変える所'; var 出 = n, i = 2; while (有[出]) 出 = n + i++; 有[出] = 1; return 出; }
    Array.prototype.forEach.call(d.querySelectorAll('[data-ana]'), function (e) { var n = e.getAttribute('data-ana'), 絵か = e.tagName === 'IMG', 前 = 有[n]; if (!前) { 有[n] = 1; 欄.push(絵か ? { 名: n, 形: '絵', 所: n, 例: e.getAttribute('src') } : { 名: n, 形: '字', 例: e.textContent }); } if (絵か) e.setAttribute('src', '{{' + n + '}}'); else e.textContent = '{{' + n + '}}'; });
    var 組 = {}; Array.prototype.slice.call(d.querySelectorAll('p[data-kuri]')).forEach(function (p) { var n = p.getAttribute('data-kuri'), 赤 = /color:\s*(#ff0000|red|rgb\(255,\s*0,\s*0\))/i.test(p.getAttribute('style') || ''), 字 = p.textContent.trim() + (赤 ? ' 赤' : ''); if (組[n]) { 組[n].例 += '\n' + 字; if (!赤 && 組[n].赤) { 組[n].p.setAttribute('style', p.getAttribute('style')); 組[n].赤 = false; } p.remove(); return; } 有[n] = 1; 組[n] = { p: p, 例: 字, 赤: 赤 }; p.textContent = '{{' + n + '}}'; }); Object.keys(組).forEach(function (n) { 欄.push({ 名: n, 形: '長い字', 例: 組[n].例 }); });
    行々(d).filter(function (_, i) { return 選.indexOf(i) >= 0; }).forEach(function (x) { var n = 名を(x.頭 || x.値.slice(0, 8)), 先 = x.p.querySelector('span[style]'), s = d.createElement('span'); s.setAttribute('data-ana', n); s.textContent = '{{' + n + '}}'; if (先 && 先.textContent.indexOf(x.値.slice(0, 4)) >= 0) s.setAttribute('style', 先.getAttribute('style')); 欄.push({ 名: n, 形: /\n/.test(x.値) || x.値.length > 40 ? '長い字' : '字', 例: x.値 }); x.p.textContent = x.頭 ? x.字.slice(0, x.字.length - x.値.length) : ''; x.p.appendChild(s); });
    var 文 = '<!DOCTYPE html>\n' + d.documentElement.outerHTML; if (元 && 元.欄) { 文 = 文.replace(/(<section[^>]*data-ana-形[^>]*style="[^"]*)--題:[^;"]*;--副:[^;"]*/, '$1--題:{{題の色}};--副:{{副題の色}}'); 欄 = 欄.map(function (q) { var o = 元.欄.filter(function (y) { return y.名 === q.名; })[0]; return o ? Object.assign({}, o, { 例: q.例 }) : q; }).sort(function (a, b) { function 順(q) { for (var i = 0; i < 元.欄.length; i++) if (元.欄[i].名 === q.名) return i; return 99; } return 順(a) - 順(b); }).concat(元.欄.filter(function (o) { return o.隠 && !有[o.名]; })); }
    欄.forEach(function (q) { if (q.形 === '絵' && !/^img\//.test(q.例 || '')) delete q.例; }); return { 中身: 文, 欄: 欄 };
  }

  function 作る(借) {
    var 道具 = 借.道具, 部 = 道具.部品, 要 = 部.要, 蔵 = 借.蔵, 知 = 借.知, 型々 = [], 素 = null, 棚 = null, 用 = null, 読んだ = {}, 今型 = '', 台 = null, 書き中 = false, 手元型 = []; // 手元型 = いま作った型（棚の一覧に出るまで ここから）
    if (!document.getElementById('cr-形')) { var st = 要('style', '', document.head); st.id = 'cr-形'; st.textContent = '.cr-注{border:1px solid var(--枠);border-radius:10px;padding:8px 10px;margin:8px 0;background:#fff7dc;color:#4a3a1a;font-size:13px;line-height:1.5}.cr-描{display:flex;flex-direction:column;gap:10px;max-width:560px;margin:0 auto}.cr-描列{display:flex;gap:8px}.cr-描列>*{flex:1 1 0;min-height:48px}.cr-描出{display:flex;flex-direction:column;gap:8px}.cr-描見{text-align:center}.cr-描見 canvas{max-width:100%;max-height:46vh;border-radius:8px;background:repeating-conic-gradient(#e9e4da 0 25%,#fff 0 50%) 0 0/18px 18px}.cr-待{padding:22px 10px;text-align:center;border:1px dashed var(--枠);border-radius:10px}.cr-二{display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start}.cr-二>.cr-見{flex:0 0 auto;width:min(46%,250px);margin:0 auto}.cr-二>.cr-記{flex:1 1 280px;min-width:0}.cr-記 .kt-記{display:grid;grid-template-columns:1fr 1fr;gap:12px 10px;align-items:start}.cr-記 .kt-記>label,.cr-記 .kt-記>p,.cr-記 .kt-作る{grid-column:1/-1}.cr-記 .kt-絵{width:100%;padding:6px 8px;margin-top:4px}.cr-記 .kt-作る{position:sticky;bottom:6px;z-index:2;min-height:50px;font-size:16px;background:var(--差し色);color:var(--差し色の上の字);box-shadow:0 2px 8px #0003}.cr-見 canvas{width:100%;height:auto;display:block;border:1px solid var(--枠);background:#fff}.cr-月{display:grid;grid-template-columns:repeat(auto-fit,minmax(118px,1fr));gap:8px;margin:0 0 14px}.cr-月 button{min-height:44px;font:inherit;font-size:14px;border:1px solid var(--枠);border-radius:10px;background:var(--面);color:var(--文字);cursor:pointer}.cr-月 button[aria-pressed="true"]{border:2px solid var(--差し色);font-weight:700}.cr-所{display:flex;flex-wrap:wrap;gap:6px;margin:0 auto 10px;max-width:760px}.cr-所 button[aria-pressed="true"]{outline:2px solid var(--差し色);outline-offset:-2px}.cr-素{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:8px;max-width:760px;margin:0 auto}.cr-素>button{display:flex;flex-direction:column;align-items:center;gap:4px;padding:6px 4px;border:1px solid var(--枠);border-radius:10px;background:#fff;color:#222;font:inherit;font-size:12px;line-height:1.3;cursor:pointer}.cr-図{display:block;background-repeat:no-repeat;flex:none}.cr-名{width:100%;box-sizing:border-box;font:inherit;font-size:16px;min-height:44px;padding:8px 10px;border:1px solid var(--枠);border-radius:8px;background:var(--面);color:var(--文字)}.cr-行{display:flex;gap:10px;align-items:center;min-height:44px;padding:6px 10px;border:1px solid var(--枠);border-radius:10px;margin:0 0 6px;cursor:pointer;font-size:14px;line-height:1.45}.cr-行 input{width:22px;height:22px;flex:none}.cr-行 span{min-width:0;overflow-wrap:anywhere}.cr-中{max-width:760px;margin:0 auto}.sg-品>.cr-小図{width:60px;height:84px;object-fit:cover;object-position:top;border:1px solid var(--枠);background:#fff}.kt-型 canvas{border:1px solid var(--枠);background:#fff}'; }
    function 紙() { return window.紙の頁; }
    function 用意() { return 用 || (用 = 後読み係.みな(['塊/型の棚.js', '塊/紙の頁.js']).then(function () { 棚 = window.型の棚.作る({ 初め: 初め, 読む: function () { return 蔵.そろえて読む('チラシの型', null); }, 書く: function (x) { return 蔵.そろえて書く('チラシの型', x); } }); 蔵.そろったら(function (ks) { if (ks.indexOf('チラシの型') >= 0) 棚.読み直す(); }); }).catch(function (e) { 用 = null; throw e; })); }
    function 初め() { return 型々.concat([{ id: 'kami-shiro', 名: '白い紙', 絵: '📄', 題: '{{題}}', 欄: [{ 名: '題', 形: '字', 例: 'おたのしみ会' }], 中身: 紙().白い紙({ 題: '{{題}}' }) }]); }
    function 札から(文) { var m = /```json\n([\s\S]*?)\n```/.exec(String(文 || '')); try { return m ? JSON.parse(m[1]) : null; } catch (e) { return null; } }

    // ---------- 保管庫の型と素材。前に読んだ物は 端末の奥から先に出して、変わった分だけ読む
    function 一本(x) { // x = { 名, 更新 }
      if (読んだ[x.名] && 読んだ[x.名].更新 === x.更新) return Promise.resolve(読んだ[x.名].中); return Promise.resolve(蔵.奥を読む('チラシの札/' + x.名)).catch(function () { return null; }).then(function (c) { if (c && c.更新 === x.更新 && c.中) { 読んだ[x.名] = c; return c.中; } return 借.呼ぶ('書庫の本', { 根: 借.根, 道: 借.段.concat([x.名]) }).then(function (r) { var o = r.途中 ? null : 札から(r.文); if (!o) throw { わけ: '型が読めない' }; 読んだ[x.名] = { 更新: x.更新, 中: o }; 蔵.奥へ('チラシの札/' + x.名, 読んだ[x.名]); return o; }, function (e) { if (c && c.中) return c.中; throw e; }); });
    }
    var 読み針 = 0; function 棚を読む() { // 一覧が届くたびに。変わっていなければ 何も読まない
      var 本 = 借.本々(), 番 = ++読み針; return 用意().then(function () { return Promise.all([Promise.all(本.filter(function (x) { return /^型_.*\.md$/.test(x.名); }).map(function (x) { return 一本(x).then(null, function () { return null; }); })), 素材を読む()]); }).then(function (a) { if (番 !== 読み針) return; var 前 = JSON.stringify(型々.map(function (k) { return [k.id, k.名]; })); 型々 = a[0].filter(function (k) { return k && k.id && typeof k.中身 === 'string'; }).concat(手元型, 書き待ち().filter(function (y) { return y.型; }).map(function (y) { return y.型; })); var 見 = {}; 型々 = 型々.filter(function (k) { if (見[k.id]) return false; 見[k.id] = 1; return true; }); if (JSON.stringify(型々.map(function (k) { return [k.id, k.名]; })) !== 前) 棚.読み直す(); });
    }
    function 素材を読む() { var x = 借.本々().filter(function (y) { return y.名 === '素材.md'; })[0]; if (!x) return Promise.resolve(素); return 一本(x).then(function (o) { 素 = o; return o; }, function () { return 素; }); }
    // 書く物は まず端末に控えて、届くまで何度でも。同じ印なので 二重には出来ない
    function 書き待ち() { var a = 蔵.読む('チラシの待ち', []); return Array.isArray(a) ? a : []; }
    function 書く(題, 文, 印, 荷) { 蔵.書く('チラシの待ち', 書き待ち().filter(function (y) { return y.印 !== 印; }).concat([Object.assign({ 題: 題, 印: 印 }, 荷)])); return Promise.resolve(蔵.奥へ('チラシの控え/' + 印, 文)).then(function () { return new Promise(function (ok) { 済々[印] = ok; 流す(); }); }); }
    var 済々 = {}; function 流す() {
      if (書き中) return; var x = 書き待ち()[0]; if (!x) return; 書き中 = true; Promise.resolve(蔵.奥を読む('チラシの控え/' + x.印)).then(function (文) { if (typeof 文 !== 'string') return null; return 借.呼ぶ('文書を作る', { 題: x.題, 文: 文, 印: x.印, 根: 借.根, 段: 借.段 }, { 一度だけ: true }); }).then(function (r) { 蔵.書く('チラシの待ち', 書き待ち().filter(function (y) { return y.印 !== x.印; })); 書き中 = false; if (済々[x.印]) { 済々[x.印](r || {}); delete 済々[x.印]; } 流す(); }, function () { 書き中 = false; setTimeout(流す, 60e3); });
    }

    // ---------- 1枚目の面: 型から作る・作ったチラシ
    function 図を描く(c, k) { var g = c.getContext('2d'); c.width = 210; c.height = 297; g.fillStyle = '#fff'; g.fillRect(0, 0, 210, 297); if (!k.図) { g.fillStyle = '#e8c9a8'; g.fillRect(35, 40, 140, 22); g.fillStyle = '#ddd'; [200, 222, 244].forEach(function (y) { g.fillRect(35, y, 140, 8); }); return; } 絵の住所(k.図).then(function (u) { if (!u) return; var im = new Image(); im.onload = function () { g.drawImage(im, 0, 0, 210, 297); }; im.src = u; }); }
    function 絵の住所(名) { return /^(data|blob):/.test(名) ? Promise.resolve(名) : Promise.resolve(道具.絵.取る(借.絵の鍵(名), function () { return 借.絵を読む(名); })).catch(function () { return null; }); }
    function 面(場, 中型) {
      if (場) 台 = 場; if (中型 != null) 今型 = 中型; if (!台) return; 台.textContent = ''; 台.setAttribute('data-チラシ', ''); 流す(); if (今型 && 棚 && 棚.一つ(今型)) { 作る面(棚.一つ(今型)); return; }
      var t = 要('div', 'sg-題', 台); 部.ボタン(t, { 字: '‹', 形: '小', 題: '作業場の一覧へ', 押す: 借.戻る }); 要('span', '', t, '🪧 チラシ'); 部.ボタン(t, { 絵: '🔄', 形: '小', 題: '新しくする', 押す: 借.読み直す });
      要('div', 'sg-組', 台, '型から作る'); var 型台 = 要('div', '', 台), 様 = 借.様子(), この = 台; if (様) 要('div', 'sg-小', 台, 様); if (!棚) 要('div', 'sg-小', 型台, '型を出しているよ…');
      var 読列 = 要('div', '', 台); 読列.style.margin = '10px 0 4px'; 部.ボタン(読列, { 絵: '📂', 字: 'ファイルから型を作る', 題: 'パワポ・ワード・エクセル・PDF から型を作る', 押す: ファイルから }); 要('div', 'sg-小', 読列, 'パワポ・ワード・エクセル・PDF を選ぶと、直せる紙になるよ');
      var 作 = 借.品々().filter(function (x) { return !(借.帳('片/' + x.id) || {}).片; }).sort(function (a, b) { return a.id < b.id ? 1 : -1; }); if (作.length) { 要('div', 'sg-組', 台, '作ったチラシ'); var 並 = 要('div', 'sg-品々', 台); 並.setAttribute('data-眺める', ''); 作.forEach(function (x) { var b = 要('button', 'sg-品', 並), 図 = 要('b', '', b, x.絵 || '🪧'); b.type = 'button'; b.setAttribute('data-品', x.id); 要('span', '', b, 名は(x)); b.onclick = function () { 借.開く(x); }; Promise.resolve(蔵.奥を読む('チラシの図/' + x.id)).then(function (u) { if (!u || !図.isConnected) return; var im = 要('img', 'cr-小図'); im.alt = ''; im.src = u; 図.replaceWith(im); }, function () { }); }); }
      棚を読む().then(function () { if (この !== 台 || 今型 || !型台.isConnected) return; 型台.textContent = ''; window.型の棚.棚を見せる(棚, 型台, { 知らせ: 知, 図を描く: 図を描く, 選んだ: function (k) { 今型 = k.id; 面(); 借.上へ(); } }); }, function (e) { if (型台.isConnected) 型台.textContent = '型が読めなかったよ。🔄 でもう一度'; });
    }
    // ファイル → 紙 → 開いて、そのまま「型にする」の面へ。くずれていそうな所は かならず先に見せる
    var 読み中 = false; function ファイルから() {
      if (読み中) return; 後読み係.読む('塊/チラシの読みこみ.js', 'チラシの読みこみ').then(function () { return window.チラシの読みこみ.選ぶ(); }).then(function (f) {
        if (!f) return; 読み中 = true; 知('「' + String(f.name).slice(0, 30) + '」を読んでいるよ…'); return window.チラシの読みこみ.読む(f, { 絵を置く: 借.絵を置く }).then(function (r) {
          var id = 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), x = { id: id, 名: r.名, 絵: '🪧', 種: 'ページ', 形: 'チラシ', 本: r.名 + '_' + id.slice(-4) + '.md' }; 図を覚える(id, r.文); 借.足した(x, r.文);
          (function 待つ(回) { var 今 = 借.今(); if (今.品 && 今.品.id === id && 今.文) 型にする({ 注: r.注, 元: r.元 }); else if (回 < 60) setTimeout(function () { 待つ(回 + 1); }, 100); })(0);
        });
      }).then(function () { 読み中 = false; }, function (e) { 読み中 = false; 知(String(e && (e.わけ || e.message) || 'このファイルは読めなかったよ').slice(0, 90)); });
    }
    function 名は(x) { return (借.帳('名/' + x.id) || {}).名 || x.名; }
    function 作る面(k) {
      var t = 要('div', 'sg-題', 台), この = 台; 部.ボタン(t, { 字: '‹', 形: '小', 題: '型を選び直す', 押す: function () { 今型 = ''; 面(); } }); 要('span', '', t, k.名); var 注 = 要('div', 'sg-小'), 二 = 要('div', 'cr-二'), 見 = 要('div', 'cr-見', 二), c = 要('canvas', '', 見), 記 = 要('div', 'cr-記', 二), 日々 = k.月 ? これから(k.月, new Date(), 4) : [], 日 = 日々[0] || null, 紙面 = null, 針 = 0, 番 = 0; c.width = 794; c.height = 1123; c.setAttribute('role', 'img'); c.setAttribute('aria-label', '出来上がりの見本');
      var 月台 = 日 ? 要('div', 'cr-月', 台) : null; if (月台) 日々.forEach(function (d, i) { var b = 要('button', '', 月台, 日の字(d)); b.type = 'button'; b.setAttribute('aria-pressed', String(!i)); b.onclick = function () { 日 = d; Array.prototype.forEach.call(月台.children, function (x) { x.setAttribute('aria-pressed', String(x === b)); }); 紙面.入れる(値を()); }; });
      台.appendChild(注); 台.appendChild(二);
      function 値を() { if (!日) return null; var r = 月の値(k, 日, 素); 注.textContent = [日.未 ? 日.月 + '月からの祝日の振りかえは まだ入っていないよ。日にちを確かめてね' : '', r.無い.length ? 日.月 + '月に合う ' + r.無い.join('・') + ' がまだ無いよ。無しで作るか、下で選んでね' : ''].filter(Boolean).join('。'); return r.値; }
      function 見本() { clearTimeout(針); 針 = setTimeout(function () { var n = ++番; 紙().絵にする(仕上げ(紙面.見る()), { 倍: 1, 絵を読む: 絵を, 書体を読む: 書体を }).then(function (a) { if (n !== 番 || !a[0]) return; c.width = a[0].width; c.height = a[0].height; c.getContext('2d').drawImage(a[0], 0, 0); c.setAttribute('data-出た', n); }, function () { }); }, 300); }
      紙面 = window.型の棚.記入(棚, 記, k.id, { 値: 値を(), 押す字: 'この内容で作る', 絵を見せる: function (箱, v) { 小さく見せる(箱, v); }, 絵を選ぶ: function (q) { return 素材を選ぶ({ 所: q.所 || '', 端末も: true }).then(function (x) { return x ? x.絵 : null; }); },
        変わった: function (h, v, 名) { var q = k.欄.filter(function (y) { return y.名 === 名; })[0], x = q && q.所 === '背景' && 素材の(v[名]); if (x && x.字色) { 紙面.入れる(Object.assign({}, 色の値(x), 飾りも(k, x))); return; } 見本(); },
        出来た: function (h, v) { var id = 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), 名 = 題に(k, 日, v), 文 = 仕上げ(h).replace(/<title>[^<]*<\/title>/, '<title>' + 名.replace(/[&<]/g, '') + '</title>'), x = { id: id, 名: 名, 絵: k.絵 || '🪧', 種: 'ページ', 形: 'チラシ', 型: k.id, 本: 名 + '_' + id.slice(-4) + '.md' }; try { 蔵.奥へ('チラシの図/' + id, 小図(c)); } catch (e) { } 今型 = ''; 面(); setTimeout(function () { 借.足した(x, 文); }, 130); /* 歩み（‹ で戻る道）に「型の面」を残さない */ } }); 見本();
    }
    function 飾りも(k, x) { var o = {}; k.欄.forEach(function (q) { if (x.合う && q.形 === '絵' && x.合う[q.所]) o[q.名] = x.合う[q.所]; }); return o; }
    function 小図(c) { var d = document.createElement('canvas'); d.width = 210; d.height = 297; var g = d.getContext('2d'), 倍 = Math.min(210 / c.width, 297 / c.height), w = c.width * 倍, v = c.height * 倍; g.fillStyle = '#ece6da'; g.fillRect(0, 0, 210, 297); g.drawImage(c, (210 - w) / 2, (297 - v) / 2, w, v); /* 横の紙も つぶさない */ return d.toDataURL('image/jpeg', .8); }
    function 絵を(名) { return 借.絵を読む(名); } function 書体を(u) { return fetch(u); }

    // ---------- 素材: 一覧の絵1枚（縮図）から切り出して並べる
    function 素材の(名) { return (素 && 素.絵 || []).filter(function (x) { return x.絵 === 名; })[0] || null; }
    function 縮図(箱, i, 大) { var s = 要('span', 'cr-図', 箱), 倍 = 大 / 素.升; s.style.cssText = 'width:' + 大 + 'px;height:' + 大 + 'px;background-size:' + 素.列 * 大 + 'px auto;background-position:' + -(i % 素.列) * 大 + 'px ' + -Math.floor(i / 素.列) * 大 + 'px'; 絵の住所(素.縮図).then(function (u) { if (u) s.style.backgroundImage = 'url("' + u + '")'; }); return s; }
    function 小さく見せる(箱, 名) { var i = (素 && 素.絵 || []).indexOf(素材の(名)); if (i >= 0) { 縮図(箱, i, 56); return; } 絵の住所(名).then(function (u) { if (!u) return; var im = 要('img', '', 箱); im.alt = ''; im.src = u; im.style.cssText = 'width:56px;height:56px;object-fit:contain'; }); }
    function 重ねる(題, やめた) { var 面 = 要('div', 'sg-表', 借.重ね先()), 台 = 面.setAttribute('data-板の台', ''), t = 要('div', 'sg-帯', 面); function 閉() { 面.remove(); } 部.ボタン(t, { 字: '‹ 戻る', 形: '小', 押す: function () { 閉(); if (やめた) やめた(); } }); 要('div', 'sg-名', t, 題); return { 中: 要('div', 'sg-表中', 面), 閉: 閉 }; }
    function 素材を選ぶ(o) { return 素材を読む().then(function () { return new Promise(function (ok) {
      var r = 重ねる('絵を選ぶ', function () { ok(null); }), 全 = 素 && 素.絵 || [], 所々 = 全.map(function (x) { return x.所; }).filter(function (x, i, a) { return a.indexOf(x) === i; }), 所 = 所々.indexOf(o.所) >= 0 ? o.所 : 所々[0] || '', 札 = 要('div', 'cr-所', r.中), 並 = 要('div', 'cr-素', r.中);
      if (o.端末も) 部.ボタン(札, { 絵: '📱', 字: 'この端末の画像', 形: '小', 押す: function () { 借.端末の絵().then(function (x) { if (!x) return; r.閉(); ok({ 絵: x.名, w: x.w, h: x.h }); }); } });
      function 描く() { Array.prototype.forEach.call(札.querySelectorAll('[data-所]'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-所') === 所)); }); 並.textContent = ''; 全.forEach(function (x, i) { if (x.所 !== 所) return; var b = 要('button', '', 並); b.type = 'button'; b.setAttribute('data-素材', x.絵); 縮図(b, i, 96); 要('span', '', b, x.時 + ' ' + x.名); b.onclick = function () { r.閉(); ok(x); }; }); }
      所々.forEach(function (n) { var b = 部.ボタン(札, { 字: n, 形: '小', 押す: function () { 所 = n; 描く(); } }); b.setAttribute('data-所', n); }); if (!全.length) 要('div', 'sg-小', r.中, '素材の一覧が まだ無いよ。この端末の画像なら使えるよ'); 描く();
    }); }); }

    // ---------- 直している時: 足す・型にする・出す
    function 末に(物) { var 今 = 借.今(), n = 今.文.split('</section>').length - 1, k = Math.min(今.頁, n - 1), i = -1; for (var j = 0; j <= k; j++) i = 今.文.indexOf('</section>', i + 1); return i < 0 ? 今.文 : 今.文.slice(0, i) + 紙().物の字(物, { 絵の名: function () { return 物.住; } }) + 今.文.slice(i); }
    function 文字を足す(字) { 用意().then(function () { var 今 = 借.今(), 横 = /size:\s*A4 landscape/.test(今.文), 手 = window.チラシの手; 借.入れる(末に({ 種: '字', x: ((横 ? 1123 : 794) - 400) / 2, y: 今.中 - 35, w: 400, h: 70, 余: [4, 8, 4, 8], 縦: '中', 段: [{ 揃: 'center', 行: 1.1, 走: [{ 字: typeof 字 === 'string' && 字 || 'ここに文字', 大: 44, 色: 手 && 手.字の色 ? 手.字の色(今.文, 今.頁) : '#222222', 太: true, 書体: 'Kosugi Maru' }] }] }), '文字を足した', true); }); }
    function 絵を足す(x, 所) { return 用意().then(function () { var 今 = 借.今(), 高 = /size:\s*A4 landscape/.test(今.文) ? 794 : 1123, 幅 = 1917 - 高, 倍 = Math.min(1, (x.所 === '背景' || x.所 === '飾り線' ? 794 : 280) / x.w, (x.所 === '背景縦' ? 1123 : 700) / x.h), w = x.w * 倍, h = x.h * 倍; 借.入れる(末に({ 種: '絵', x: /左/.test(所) ? 24 : /右/.test(所) ? 幅 - w - 24 : (幅 - w) / 2, y: /上/.test(所) ? 24 : /下/.test(所) ? 高 - h - 24 : Math.max(0, 今.中 - h / 2), w: w, h: h, 住: x.絵 || x.名, 名: '' }), '絵を足した', true); }); }
    // 絵を描く・画風を変える（塊/チラシに描く.js。描く道は「絵」の窓と同じ1つ）
    var 描面 = null; function 描く係() { return 後読み係.みな(['塊/参考の絵.js', '塊/チラシに描く.js']).then(function () { return window.チラシに描く; }); }
    function 絵を描く(o) { return 描く係().then(function (k) { 描面 = k.開く({ 道具: 道具, 蔵: 蔵, 知: 知, 重ねる: 重ねる, 絵を置く: 借.絵を置く, 書庫の絵: 書庫の絵, 貼る: function (x, 所) { 絵を足す(x, 所); } }, o); return 描面; }, function () { 知('描く道具が読めなかったよ。電波のいい所で もう一度ね'); }); }
    function 書庫の絵(段々) { return Promise.all(段々.map(function (x) { return 借.書庫の絵(x).then(function (b) { return b && window.参考の絵 ? window.参考の絵.出を(b, { 種: '書庫', 元: x.段.concat([x.名]).join('/') }) : b; }, function () { return null; }); })); }
    // 話の欄から: 絵の頼みなら ここで受けて true。選 = 選んでいる絵 { 名, 替える }（無ければ null）
    function 話から(t, 段々, 選) {
      var k = window.チラシに描く; if (!k) { if (!/描|画|絵|イラスト|貼|風に|タッチ/.test(t)) return false; 描く係().then(function () { if (!話から(t, 段々, 選)) 借.頼む(t); }, function () { 借.頼む(t); }); return true; }
      var r = k.読み取る(t, !!段々.length, !!選); if (!r) return false;
      if (r.そのまま) { 知('書庫の絵を貼っているよ…'); 書庫の絵(段々).then(function (l) { return l.filter(Boolean).reduce(function (前, b) { return 前.then(function () { return 借.絵を置く(b); }).then(function (x) { return 絵を足す(x, r.所); }); }, Promise.resolve()).then(function () { if (l.some(function (b) { return !b; })) 知('読めなかった絵があるよ。もう一度ね'); }); }).catch(function (e) { 知('貼れなかったよ（' + String(e && (e.わけ || e.message) || e).slice(0, 60) + '）'); }); return true; }
      var o = { 文: r.文, 風: r.風, 所: r.所, 段々: 段々, すぐ: !!(r.文 || r.風) }; if (選 && !段々.length) { 借.絵を読む(選.名).then(function (b) { o.参考 = [b]; o.替える = 選.替える; return 絵を描く(o); }).catch(function () { 知('この絵が読めなかったよ。もう一度ね'); }); return true; } 絵を描く(o); return true;
    }
    function 足す札(元, 替える, 名) { // 替える = 絵を選んでいる時だけ来る。true なら 選んだ絵と入れかえ
      部.選ぶ札(元, { 題: 替える ? 'どの絵に替える？' : '何を足す？', 候補: (替える ? [] : [{ 名: '文字', 字: '🔤' }]).concat([{ 名: '素材の絵', 字: '🎨' }, { 名: 'この端末の画像', 字: '📱' }, { 名: 替える ? 'この絵の画風を替える' : '絵を描く', 字: '🖌' }]), 選んだ: function (n) { if (n === '文字') { 文字を足す(); return; } if (n === '絵を描く') { 絵を描く({}); return; } if (n === 'この絵の画風を替える') { 借.絵を読む(名).then(function (b) { return 絵を描く({ 参考: [b], 替える: 替える }); }).catch(function () { 知('この絵が読めなかったよ。もう一度ね'); }); return; } (n === '素材の絵' ? 素材を選ぶ({}) : 借.端末の絵()).then(function (x) { if (!x) return; if (替える) 替える(x.絵 || x.名, x.w, x.h); else 絵を足す(x); }); } });
    }
    function 型にする(読) { 読 = 読 && 読.注 ? 読 : null; // 読 = ファイルから起こしたばかりの時 { 注, 元 }
      用意().then(function () {
        var 今 = 借.今(), d = new DOMParser().parseFromString(今.文, 'text/html'), a = 行々(d), 印付 = Array.prototype.map.call(d.querySelectorAll('[data-ana],[data-kuri]'), function (e) { return e.getAttribute('data-ana') || e.getAttribute('data-kuri'); }).filter(function (x, i, l) { return l.indexOf(x) === i; }), 元 = 印付.length ? 棚.一つ(今.品.型) : null, r = 重ねる('型にする'), 中 = 要('div', 'cr-中', r.中), i = 要('input', 'cr-名', 中), 箱々 = [];
        i.value = (元 ? 元.名 : 名は(今.品).replace(/^R\d+\.\d+\.\d+\s*/, '')).slice(0, 24); i.maxLength = 24; i.setAttribute('aria-label', '型の名前'); if (読) { var 注台 = 要('div', 'cr-注', 中); 要('b', '', 注台, 読.元 + 'から紙にしたよ。' + (読.注.length ? 'くずれているかもしれない所:' : '')); 読.注.forEach(function (t) { 要('div', '', 注台, '・' + t); }); 要('div', 'sg-小', 注台, '先に見て直したい時は「‹ 戻る」。直してから 🧩 型にする を押せばいいよ'); } 要('div', 'sg-組', 中, '毎回変える所に ✓'); if (印付.length) 要('div', 'sg-小', 中, '前の型で変えた所（' + 印付.join('・') + '）は、そのまま変えられるよ');
        a.forEach(function (x, n) { var l = 要('label', 'cr-行', 中), b = 要('input', '', l); b.type = 'checkbox'; b.checked = x.印 && !印付.length; 要('span', '', l, x.字.slice(0, 80)); 箱々[n] = b; });
        var 列 = 要('div', 'sg-列', 中); 列.style.margin = '12px 0'; 部.ボタン(列, { 絵: '🧩', 字: '型の棚にしまう', 形: '送る', 押す: function () {
          var 名 = i.value.replace(/[\\/:*?"<>|`]/g, ' ').trim() || 'チラシの型', id = 't' + Date.now().toString(36); var f = 型の形(今.文, 箱々.map(function (b, n) { return b.checked ? n : -1; }), 元); r.閉(); 知('型にしているよ…');
          紙().絵にする(今.文, { 倍: .5, 絵を読む: 絵を, 書体を読む: 書体を }).then(function (c) { return c[0] ? 小図(c[0]) : ''; }, function () { return ''; }).then(function (図) { var k = { id: id, 名: 名, 絵: 今.品.絵 || '🪧', 題: 元 && 元.題 || 名, 欄: f.欄, 中身: f.中身, 図: 図 }; if (元 && 元.月) k.月 = 元.月; 手元型.unshift(k); 型々 = [k].concat(型々); 棚.読み直す(); 書く('型_' + 名 + '_' + id.slice(-4), '# チラシの型\n\n作業場が読む字です。\n\n```json\n' + JSON.stringify(k) + '\n```\n', id + 'k', { 型: Object.assign({}, k) }).then(function () { }); 知('「' + 名 + '」を型にしたよ。🪧 チラシ の一番上にあるよ'); });
        } });
      });
    }
    var 出し方 = [{ 名: '印刷する', 字: '🖨' }, { 名: 'PDFで保存', 字: '📄' }, { 名: '画像で保存', 字: '🖼' }, { 名: 'パワポで保存', 字: '📊' }];
    function 出す札(元) { 部.選ぶ札(元, { 題: 'どうやって出す？', 候補: 出し方.concat([{ 名: '型にする', 字: '🧩' }]), 選んだ: function (n) { if (n === '型にする') 型にする(); else 出す(n); } }); }
    function 出す(n) {
      var 今 = 借.今(), 名 = 名は(今.品); 知(n === '印刷する' ? '印刷の用意をしているよ…' : '作っているよ…'); return 用意().then(function () {
        if (n === '印刷する' && !(matchMedia('(pointer:coarse)').matches || 道具.小窓.ある())) return 刷る(今.文); if (n === 'パワポで保存') return パワポ(今.文).then(function (u) { return 保存(名 + '.pptx', u, 'application/vnd.openxmlformats-officedocument.presentationml.presentation'); });
        return 紙().絵にする(今.文, { 倍: n === '画像で保存' ? 2 : 3, 絵を読む: 絵を, 書体を読む: 書体を }).then(function (c) {
          var 欠 = (c.書体が欠けた ? '手書きなどの書体が読めなくて、ふつうの字で出たよ。' : '') + (c.欠けた絵.length ? '読めなかった絵が ' + c.欠けた絵.length + '枚あるよ。' : ''); try { 蔵.奥へ('チラシの図/' + 今.品.id, 小図(c[0])); } catch (e) { }
          return Promise.all(Array.prototype.map.call(c, function (x) { return new Promise(function (ok, ng) { x.toBlob(function (b) { if (b) ok(b); else ng(new Error('絵にできなかった')); }, 'image/jpeg', .92); }); })).then(function (l) {
            if (n === '画像で保存') return l.reduce(function (p, b, i) { return p.then(function () { return 保存(名 + (l.length > 1 ? ' ' + (i + 1) + '枚目' : '') + '.jpg', b, 'image/jpeg', i < l.length - 1 ? null : 欠); }); }, Promise.resolve());
            var 横 = c[0].width > c[0].height; return Promise.all([後読み係.読む('塊/紙の道具.js', '紙の道具')].concat(l.map(function (b) { return b.arrayBuffer(); }))).then(function (z) { return 保存(名 + '.pdf', window.紙の道具.PDFにする(z.slice(1).map(function (q, i) { return { 中身: new Uint8Array(q), w: c[i].width, h: c[i].height }; }), 横 ? { 幅mm: 297, 高mm: 210 } : { 幅mm: 210, 高mm: 297 }), 'application/pdf', 欠 + (n === '印刷する' ? 'PDF を開いて、そこから印刷してね。' : '')); });
          });
        });
      }).catch(function (e) { 知('出せなかったよ（' + String(e && (e.わけ || e.message) || e).slice(0, 60) + '）'); });
    }
    function 保存(名, 中, 型, 添) { return 道具.小窓.端末に保存({ 名: 名, 中: 中 instanceof Blob ? 中 : new Blob([中], { type: 型 }) }).then(function (s) { if (添 !== null) 知((s && s.字 ? s.字 : '「' + 名 + '」を保存したよ') + (添 ? '。' + 添 : '')); }); }
    // 台本の動かない枠に ほんとうの頁を並べる（絵は中に入れる）
    function 並べる(h, 許, する) {
      var d = new DOMParser().parseFromString(h, 'text/html'); Array.prototype.forEach.call(d.querySelectorAll('script'), function (e) { e.remove(); });
      return Promise.all(Array.prototype.map.call(d.querySelectorAll('img'), function (e) { var s = e.getAttribute('src') || ''; if (/^data:/.test(s)) return null; return 借.絵を読む(s).then(function (b) { return new Promise(function (ok, ng) { var f = new FileReader(); f.onload = function () { e.setAttribute('data-moto', s); e.setAttribute('src', f.result); ok(); }; f.onerror = ng; f.readAsDataURL(b); }); }).catch(function () { e.remove(); }); })).then(function () { return new Promise(function (ok, ng) {
        var f = document.createElement('iframe'); f.setAttribute('sandbox', 許); f.setAttribute('aria-hidden', 'true'); f.tabIndex = -1; f.style.cssText = 'position:fixed;left:-3000px;top:0;width:794px;height:1123px;border:0'; f.onload = function () { var w = f.contentWindow, 名々 = 紙().使う書体(h); Promise.race([Promise.all(名々.map(function (n) { return w.document.fonts.load('30px "' + n + '"', 'あ漢1').catch(function () { }); })).then(function () { return w.document.fonts.ready; }), new Promise(function (y) { setTimeout(y, 8000); })]).then(function () { return する(f); }).then(ok, ng); }; f.srcdoc = '<!DOCTYPE html>' + d.documentElement.outerHTML; document.body.appendChild(f);
      }); });
    }
    function 刷る(h) { return 並べる(h, 'allow-same-origin allow-modals', function (f) { f.contentWindow.focus(); f.contentWindow.print(); setTimeout(function () { f.remove(); }, 120e3); }); }
    function パワポ(h) { return 後読み係.読む('塊/紙の道具.js', '紙の道具').then(function () { return 並べる(h, 'allow-same-origin', function (f) { return 紙().頁から(f.contentDocument, 紙の絵).then(function (k) { f.remove(); return window.紙の道具.パワポにする(k); }, function (e) { f.remove(); throw e; }); }); }); }
    function 紙の絵(名) { return 借.絵を読む(名).then(function (b) { if (/png|jpeg|gif/.test(b.type)) return b; return createImageBitmap(b).then(function (m) { var c = document.createElement('canvas'), g = c.getContext('2d'), 透 = false; c.width = m.width; c.height = m.height; g.drawImage(m, 0, 0); var p = g.getImageData(0, 0, c.width, c.height).data; for (var i = 3; i < p.length; i += 40) if (p[i] < 250) { 透 = true; break; } return new Promise(function (ok) { c.toBlob(ok, 透 ? 'image/png' : 'image/jpeg', .92); }); }); }).then(function (b) { return b.arrayBuffer().then(function (u) { return { 型: b.type, 中身: new Uint8Array(u) }; }); }); }
    function 図を覚える(id, h) { 用意().then(function () { return 紙().絵にする(h, { 倍: .5, 絵を読む: 絵を, 書体を読む: 書体を }); }).then(function (c) { if (c[0]) 蔵.奥へ('チラシの図/' + id, 小図(c[0])); }, function () { }); }
    function 絵たち(h, 読) { return 用意().then(function () { return 紙().絵にする(h, { 倍: 2, 絵を読む: 読 || 絵を, 書体を読む: 書体を }); }).then(function (l) { return Promise.all(l.map(function (c) { return new Promise(function (ok, ng) { c.toBlob(function (b) { if (b) ok(b); else ng({ わけ: '絵にできなかったよ' }); }, 'image/jpeg', .92); }); })); }); } // 1頁 = 1枚
    return { 絵たち: 絵たち, 面: 面, 描き直す: function () { if (台 && 台.isConnected && !今型) 面(); }, 型か: function () { return 今型; }, 用意: 用意, 書く: 書く, 書き待ち: 書き待ち, 足す札: 足す札, 絵を足す: 絵を足す, 話から: 話から, 書庫から付いた: function (段々) { if (!描面 || !描面.開いているか()) return false; 描面.書庫から(段々); return true; }, 文字を足す: 文字を足す, 出す札: 出す札, 出す: 出す, 型にする: 型にする, 素材を選ぶ: 素材を選ぶ, 図を覚える: 図を覚える, 名は: 名は };
  }
  return { 作る: 作る, 開催日: 開催日, これから: これから, 予定: 予定, 月の値: 月の値, 日の字: 日の字, 仕上げ: 仕上げ, 型の形: 型の形, 行々: 行々, 題に: 題に };
})();
