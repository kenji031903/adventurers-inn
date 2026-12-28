// ⚠ 機械が写した物。ここを直さない。本物は骨組みの棚の部品「型の棚」（版 b52c03bdf6）。直すのも新しくするのも骨組みで: node dasu.js 取りこむ
(function (世) {
var 土台 = { 部品を置く: function (札, 作り) {
  var 借り = {}; (札.借りる || []).forEach(function (n) { Object.defineProperty(借り, n, { get: function () { return typeof module === 'object' && module.exports ? require('./' + n + '.js') : 世[n]; } }); });
  var 道具 = { 借り: 借り, 時: { 今: function () { return Date.now(); }, あとで: function (f, ms) { var 針 = setTimeout(f, ms); return function () { clearTimeout(針); }; }, また来たら: function (f) { if (世.addEventListener) 世.addEventListener('online', f); if (世.document) 世.document.addEventListener('visibilitychange', function () { if (!世.document.hidden) f(); }); } } }, 物 = 作り(道具);
  if (typeof module === 'object' && module.exports) module.exports = 物; else 世[札.名前] = 物;
} };
// ==== ここから 部品の中身（そのまま） ====
// 型の棚（棚）: 出来た物の形を「型」にしまい、次からは 変える所だけ入れて作る。漫画・チラシ・文書など、中身の種類は問わない
//  ・型 = { id, 名, 中身, 欄, 前, 図, 時, 初 }。中身 = 変えない所（{{日時}} のような穴のある文字、または JSON にできる物）。前 = 前に入れた値。初 = はじめから入っている型
//  ・欄 = 変える所 [{ 名, 形: '字'|'長い字'|'日付'|'絵', 例, 所 }]。文字の中身は 穴 {{名}} に、物の中身は 所（'コマ.0.言.1.言葉'。何か所でも配列で）に入る
//  ・使い方: var 棚 = 借り.型の棚.作る({ 読む: () => 前にしまった物, 書く: (物) => しまう, 初め: [型…], 上: 45000 })
//      棚.並び()／一つ(id)／足す({ 名, 中身, 欄, 図 })／直す(id, { 名… })／外す(id) → 戻す手続き／使う(id, 値) → 出来た中身／聞く(f)／読み直す()
//      初め は 関数でもよい（あとから増える型。倉のファイルなど）。はじめから入っている型は、変えた所だけを しまう（中身が大きくても 棚がいっぱいにならない）
//      足す・直す は、しまえない時 { わけ } を返す（だまって消えない）
//  ・抜く(中身, 欄) = 出来た物から 変える所の値を抜いて { 中身, 値 }／はめる(中身, 欄, 値) = 穴に入れる。文字の中身は HTML として安全な字にして入れる（生: true の欄を作る道は無い）
//  ・画面: 棚を見せる(棚, 箱, { 選んだ(型), 今の形() → { 名, 中身, 欄, 図 } か null, 図を描く(canvas, 型), 知らせ(文) })／記入(棚, 箱, id, { 出来た(中身, 値), 絵を選ぶ(欄, 今) → Promise, 絵を見せる(箱, 値), 値: { 名: はじめの値 }, 押す字 })。欄に 隠: true があると 紙には出さず 値だけ入る。欄を（）= 欄をまとめて入れ直す は 返り値の 入れる({ 名: 値 })
// 売り物に: 使ってよい（素材なし・うちで書いた物）
土台.部品を置く({ 名前: '型の棚', 役: '出来た物の形を型にしまい、次からは変える所だけ入れて作る（漫画・チラシなど）', 道具: ['時'] }, function (道具) {
  function 写す(o) { return o === undefined ? undefined : JSON.parse(JSON.stringify(o)); }
  function 所々(q) { return q.所 == null ? [] : [].concat(q.所); }
  function 道(所) { return String(所).split('.').filter(Boolean); }
  function 危ない(k) { return k === '__proto__' || k === 'constructor' || k === 'prototype'; }
  function 取る(o, 所) { return 道(所).reduce(function (x, k) { return x == null || 危ない(k) || !Object.prototype.hasOwnProperty.call(x, k) ? undefined : x[k]; }, o); }
  function 置く(o, 所, v) { // 道が途中で切れていたら 何もしない（型を直したあとに 前の欄が残っていても こわれない）
    var l = 道(所), x = o, i; if (!l.length || l.some(危ない)) return false; for (i = 0; i < l.length - 1; i++) { x = x == null ? null : x[l[i]]; if (x == null || typeof x !== 'object') return false; } x[l[l.length - 1]] = v; return true;
  }
  function 安全(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
  var 絵の道 = /^(?:data:image\/(?:png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+|https:\/\/[^\s"'<>]+|blob:[^\s"'<>]+|(?:\.{0,2}\/)?[^\s"'<>:]+)$/;
  function 曜(t) { var m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(t || '')); if (!m) return String(t == null ? '' : t); var 月 = +m[2], 日 = +m[3], 年 = +m[1] - (月 < 3 ? 1 : 0), 曜日 = (年 + (年 >> 2) - Math.floor(年 / 100) + Math.floor(年 / 400) + [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4][月 - 1] + 日) % 7; return 月 + '月' + 日 + '日（' + '日月火水木金土'.charAt(曜日) + '）'; }
  function 値の字(q, v) { v = v == null ? '' : v; return q.形 === '日付' ? 曜(v) : String(v); }
  function はめる(中身, 欄, 値) {
    値 = 値 || {}; 欄 = 欄 || [];
    if (typeof 中身 === 'string') {
      var 表 = {}; 欄.forEach(function (q) { 表['名:' + q.名] = q; });
      return 中身.replace(/\{\{\s*([^{}]+?)\s*\}\}/g, function (元, n) { var q = 表['名:' + n]; if (!q) return 元; var v = 値の字(q, 値[n]); if (q.形 === '絵') return 絵の道.test(v) ? 安全(v) : ''; return 安全(v).replace(/\r?\n/g, '<br>'); });
    }
    var o = 写す(中身); 欄.forEach(function (q) { if (値[q.名] === undefined) return; var v = q.形 === '日付' ? 曜(値[q.名]) : 写す(値[q.名]); 所々(q).forEach(function (s) { 置く(o, s, v); }); }); return o;
  }
  function 抜く(中身, 欄) { // 物の中身だけ。文字の中身は、穴を自分で書いてから渡す
    var o = 写す(中身), 値 = {}; if (typeof o === 'string') return { 中身: o, 値: 値 }; (欄 || []).forEach(function (q) { 所々(q).forEach(function (s, i) { var v = 取る(o, s); if (v === undefined) return; if (i === 0 || 値[q.名] === undefined) 値[q.名] = v; 置く(o, s, typeof v === 'string' ? '' : null); }); }); return { 中身: o, 値: 値 };
  }
  function 穴々(文) { var 出 = [], m, re = /\{\{\s*([^{}]+?)\s*\}\}/g; while ((m = re.exec(String(文)))) if (出.indexOf(m[1]) < 0) 出.push(m[1]); return 出; }

  function 作る(決) {
    var 上 = 決.上 || 45000, 初め = 初めを(), 聞き = [], 番 = 0, 今 = 決.今 || 道具.時.今;
    // しまう形 = { 型: { id: 型 か { 消: 時 } } }。消した印を残すので、ほかの端末の古い写しから よみがえらない
    function 初めを() { var l = typeof 決.初め === 'function' ? 決.初め() : 決.初め; return (l || []).map(function (k) { return Object.assign({ 欄: [], 時: 0 }, 写す(k), { 初: true }); }); }
    function 出す() { 初め = 初めを(); var x = 決.読む(); return x && typeof x === 'object' && x.型 && typeof x.型 === 'object' ? 写す(x) : { 型: {} }; }
    var 物 = 出す();
    function 新しい時() { return Math.max(今(), Object.keys(物.型).reduce(function (n, k) { return Math.max(n, +物.型[k].時 || 0, +物.型[k].消 || 0); }, 0) + 1); }
    function しまう(次) {
      var 印 = Object.keys(次.型).filter(function (k) { return 次.型[k].消; }).sort(function (a, b) { return 次.型[b].消 - 次.型[a].消; }); 印.slice(40).forEach(function (k) { delete 次.型[k]; });
      if (JSON.stringify(次).length > 上) return { わけ: '型の棚が いっぱいだよ。使わない型を外すと、しまえるよ' };
      var r; try { r = 決.書く(写す(次)); } catch (e) { r = false; } if (r === false) return { わけ: 'この端末に しまえなかったよ' }; 物 = 次; 聞き.forEach(function (f) { f(); }); return null;
    }
    function 自分の(id) { var k = Object.prototype.hasOwnProperty.call(物.型, id) ? 物.型[id] : null; return k; }
    function 一つ(id) { var k = 自分の(id), 初 = 初め.filter(function (x) { return x.id === id; })[0]; if (k && k.消) return null; if (k) return 写す(初 ? Object.assign({}, 初, k) : k); return 初 ? 写す(初) : null; }
    function 並び() { // 使ったのが新しい順。はじめから入っている型は、使うまで うしろ
      var ids = Object.keys(物.型); 初め.forEach(function (k) { if (ids.indexOf(k.id) < 0) ids.push(k.id); });
      return ids.map(一つ).filter(Boolean).sort(function (a, b) { return (b.時 || 0) - (a.時 || 0); });
    }
    function 名を(名, 除) { 名 = String(名 || '').replace(/\s+/g, ' ').trim().slice(0, 24) || '名のない型'; var ある = 並び().filter(function (k) { return k.id !== 除; }).map(function (k) { return k.名; }), 出 = 名, n = 2; while (ある.indexOf(出) >= 0) 出 = 名 + ' ' + n++; return 出; }
    function 欄を(l) { var 見 = {}; return (Array.isArray(l) ? l : []).filter(function (q) { var n = q && String(q.名 || '').trim(); if (!n || 見['名:' + n]) return false; 見['名:' + n] = 1; return true; }).map(写す); }
    function 替えた(id, k) { // はじめから入っている型は、元とちがう所だけ
      var 次 = 写す(物), 初 = k.消 ? null : 初め.filter(function (x) { return x.id === id; })[0]; if (初) { var 差 = {}; Object.keys(k).forEach(function (n) { if (n === 'id' || n === '時' || JSON.stringify(k[n]) !== JSON.stringify(初[n])) 差[n] = k[n]; }); k = 差; } 次.型[id] = k; return しまう(次);
    }
    return {
      並び: 並び, 一つ: 一つ, 聞く: function (f) { 聞き.push(f); return function () { 聞き = 聞き.filter(function (x) { return x !== f; }); }; },
      読み直す: function () { 物 = 出す(); 聞き.forEach(function (f) { f(); }); },
      足す: function (o) {
        物 = 出す(); if (!o || o.中身 == null) return { わけ: '型にする中身が無いよ' }; var t = 新しい時(), id = 'k' + t.toString(36) + (番++).toString(36), k = { id: id, 名: 名を(o.名), 中身: 写す(o.中身), 欄: 欄を(o.欄), 時: t }; if (o.図 != null) k.図 = 写す(o.図); if (o.前) k.前 = 写す(o.前);
        return 替えた(id, k) || 一つ(id);
      },
      直す: function (id, o) { 物 = 出す(); var k = 一つ(id); if (!k) return { わけ: 'その型は もう無いよ' }; ['中身', '図', '前'].forEach(function (n) { if (o[n] !== undefined) k[n] = 写す(o[n]); }); if (o.名 !== undefined) k.名 = 名を(o.名, id); if (o.欄) k.欄 = 欄を(o.欄); k.時 = 新しい時(); return 替えた(id, k) || 一つ(id); },
      外す: function (id) { 物 = 出す(); var 前 = 自分の(id), 有 = 一つ(id); if (!有) return null; var わ = 替えた(id, { 消: 新しい時() }); if (わ) return null; return function () { 物 = 出す(); var 次 = 写す(物); if (前 && !前.消) 次.型[id] = Object.assign(写す(前), { 時: 新しい時() }); else delete 次.型[id]; return しまう(次) || 一つ(id); }; },
      // 値を入れて作る。入れた値は 次に開いた時の はじめの字になる（絵は重いので、印や住所だけ覚える）
      使う: function (id, 値) {
        物 = 出す(); var k = 一つ(id); if (!k) return null; 値 = 値 || {}; var 前 = Object.assign({}, k.前), 全 = {}; k.欄.forEach(function (q) { var v = 値[q.名] !== undefined ? 値[q.名] : 前[q.名] !== undefined ? 前[q.名] : q.例; if (v !== undefined) { 全[q.名] = v; if (値[q.名] !== undefined && String(v).length < 2000) 前[q.名] = v; } });
        k.時 = 新しい時(); if (Object.keys(前).length) k.前 = 前; 替えた(id, k); return はめる(k.中身, k.欄, 全);
      }
    };
  }

  // ---------- 画面。色と角は 置いた側の変数（--面・--文字・--枠・--差し色）に合う
  var 形 = '.kt-棚{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:10px}.kt-型{position:relative;min-width:0}.kt-型>button:first-child,.kt-足す{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:6px;width:100%;min-height:96px;padding:8px;border:1px solid var(--枠,#ccc);border-radius:10px;background:var(--面,#fff);color:var(--文字,#222);font:inherit;font-size:13px;line-height:1.35;cursor:pointer;box-sizing:border-box}.kt-型 canvas{width:100%;height:auto;max-height:150px;object-fit:contain;display:block}.kt-型 span,.kt-足す span{overflow-wrap:anywhere}.kt-足す{border-style:dashed;justify-content:center}.kt-足す b{font-size:22px;line-height:1}' +
    '.kt-他{position:absolute;top:0;right:0;width:44px;height:44px;border:0;background:none;color:var(--文字,#222);font-size:20px;cursor:pointer;text-shadow:0 0 4px var(--面,#fff),0 0 4px var(--面,#fff)}.kt-聞{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px;border:1px solid var(--枠,#ccc);border-radius:10px;background:var(--面,#fff);color:var(--文字,#222)}.kt-聞 input{flex:1 1 150px;min-width:0}.kt input,.kt textarea{font:inherit;font-size:16px;padding:9px 10px;min-height:44px;border:1px solid var(--枠,#ccc);border-radius:8px;background:var(--面,#fff);color:var(--文字,#222);box-sizing:border-box;width:100%}.kt-聞 button,.kt-作る,.kt-絵{font:inherit;min-height:44px;padding:8px 14px;border:1px solid var(--枠,#ccc);border-radius:8px;background:var(--面,#fff);color:var(--文字,#222);cursor:pointer}.kt-作る{font-weight:700;border:2px solid var(--差し色,#b5651d)}.kt-記{display:flex;flex-direction:column;gap:12px}.kt-記 label{display:flex;flex-direction:column;gap:4px;font-size:14px}.kt-絵{display:flex;align-items:center;gap:10px}.kt-絵見{display:inline-flex}.kt-記 textarea{min-height:5.5em;resize:vertical;line-height:1.6}.kt-小{font-size:13px;opacity:.8;margin:0}';
  function 要(親, t, c, 字) { var e = document.createElement(t); if (c) e.className = c; if (字 != null) e.textContent = 字; if (t === 'button') e.type = 'button'; if (親) 親.appendChild(e); return e; }
  function 形を() { if (document.getElementById('kt-形')) return; var s = 要(document.head, 'style'); s.id = 'kt-形'; s.textContent = 形; }
  // 型を並べる。押すと 選んだ(型)。今の形 があれば「この形をしまう」の1枚が付く
  function 棚を見せる(棚, 箱, 外) {
    外 = 外 || {}; 形を(); var 根 = 要(箱, 'div', 'kt kt-棚'), 開 = '', 止 = 棚.聞く(描く), 知 = 外.知らせ || function () { };
    function 図(親, k) { if (!外.図を描く) return; var c = 要(親, 'canvas'); c.setAttribute('aria-hidden', 'true'); try { 外.図を描く(c, k); } catch (e) { c.remove(); } }
    function 聞く欄(名, 押, する) { var d = 要(根, 'div', 'kt-聞'), i = 要(d, 'input'); i.value = 名; i.maxLength = 24; i.setAttribute('aria-label', '型の名前'); var 決 = function () { var r = する(i.value); if (r && r.わけ) return 知(r.わけ); 開 = ''; 描く(); if (r && r.名) 知('「' + r.名 + '」を 型の棚にしまったよ'); }; 要(d, 'button', '', 押).onclick = 決; i.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) 決(); }); return d; }
    function 描く() {
      根.textContent = '';
      if (外.今の形) { var 足 = 要(根, 'button', 'kt-足す'); 要(足, 'b', '', '＋'); 要(足, 'span', '', 'この形を型にしまう'); 足.setAttribute('aria-expanded', String(開 === '＋')); 足.onclick = function () { 開 = 開 === '＋' ? '' : '＋'; 描く(); }; if (開 === '＋') { var 今形 = 外.今の形(); if (!今形) { 開 = ''; 知('まだ しまえる形がないよ'); } else 聞く欄(今形.名 || '', 'しまう', function (名) { return 棚.足す(Object.assign({}, 外.今の形(), { 名: 名 })); }); } }
      棚.並び().filter(外.合う || function () { return true; }).forEach(function (k) {
        var d = 要(根, 'div', 'kt-型'), b = 要(d, 'button'); d.setAttribute('data-型', k.id); 図(b, k); 要(b, 'span', '', k.名); b.onclick = function () { if (外.選んだ) 外.選んだ(k); };
        var 他 = 要(d, 'button', 'kt-他', '⋯'); 他.setAttribute('aria-label', k.名 + 'の名前を変える・外す'); 他.setAttribute('aria-expanded', String(開 === k.id)); 他.onclick = function () { 開 = 開 === k.id ? '' : k.id; 描く(); };
        if (開 !== k.id) return; var l = 聞く欄(k.名, '名前を変える', function (名) { var r = 棚.直す(k.id, { 名: 名 }); return r.わけ ? r : null; }); 要(l, 'button', '', '棚から外す').onclick = function () { 開 = ''; var 戻す = 棚.外す(k.id); if (戻す) { 戻し = { 名: k.名, する: 戻す }; 描く(); } };
      });
      if (戻し) { var m = 要(根, 'div', 'kt-聞'); 要(m, 'span', '', '「' + 戻し.名 + '」を外したよ'); 要(m, 'button', '', '元に戻す').onclick = function () { var f = 戻し.する; 戻し = null; f(); 描く(); }; }
    }
    var 戻し = null; 描く(); return { 描く: 描く, 閉じる: function () { 止(); 根.remove(); } };
  }
  // 変える所だけの紙。前に入れた値が はじめから入っている
  function 記入(棚, 箱, id, 外) {
    外 = 外 || {}; 形を(); var k = 棚.一つ(id); if (!k) return null; var 根 = 要(箱, 'form', 'kt kt-記'), 値 = {}, 欄々 = {}; 根.setAttribute('novalidate', '');
    k.欄.forEach(function (q) {
      var 渡 = 外.値 && 外.値[q.名] !== undefined, 初 = 渡 ? 外.値[q.名] : k.前 && k.前[q.名] !== undefined ? k.前[q.名] : q.例 == null ? '' : q.例; 値[q.名] = 初; if (q.隠) return; var l = 要(根, q.形 === '絵' ? 'div' : 'label'); 要(l, 'span', '', q.名);
      if (q.形 === '絵') {
        var b = 要(l, 'button', 'kt-絵'), 塗る = 欄々[q.名] = function () { b.textContent = ''; if (外.絵を見せる && 値[q.名]) 外.絵を見せる(要(b, 'span', 'kt-絵見'), 値[q.名], q); 要(b, 'span', '', 値[q.名] ? '替える' : '🖼 絵を選ぶ'); }; b.setAttribute('aria-label', q.名 + 'の絵を選ぶ'); 塗る();
        b.onclick = function () { if (外.絵を選ぶ) Promise.resolve(外.絵を選ぶ(q, 値[q.名])).then(function (v) { if (v == null) return; 値[q.名] = v; 塗る(); 変わった(q.名); }); }; return;
      }
      var i = 要(l, q.形 === '長い字' ? 'textarea' : 'input'); if (q.形 === '日付') i.type = 'date'; i.value = 初; if (q.例 && q.形 !== '日付') i.placeholder = q.例; 欄々[q.名] = function () { i.value = 値[q.名]; }; i.addEventListener('input', function () { 値[q.名] = i.value; 変わった(q.名); });
    });
    if (!k.欄.length) 要(根, 'p', 'kt-小', 'この型は 変える所が決まっていないよ。このまま使えるよ');
    function 変わった(名) { if (外.変わった) 外.変わった(はめる(k.中身, k.欄, 値), 値, 名); }
    var 作 = 要(根, 'button', 'kt-作る', 外.押す字 || 'この型で作る'); function する(e) { if (e && e.preventDefault) e.preventDefault(); var 出 = 棚.使う(id, 値); if (外.出来た) 外.出来た(出, 写す(値)); } 作.onclick = する; 根.addEventListener('submit', する);
    return { 値: function () { return 写す(値); }, 入れる: function (新) { Object.keys(新).forEach(function (n) { if (!(n in 値)) return; 値[n] = 新[n]; if (欄々[n]) 欄々[n](); }); 変わった(); }, 見る: function () { return はめる(k.中身, k.欄, 値); }, 閉じる: function () { 根.remove(); } };
  }
  return { 作る: 作る, はめる: はめる, 抜く: 抜く, 穴々: 穴々, 棚を見せる: 棚を見せる, 記入: 記入 };
});
// ==== ここまで ====
})(typeof window === 'object' ? window : this);
