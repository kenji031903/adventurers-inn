// 部品（版4: 12-18 ケンジ「1回目も複数同時に読む・2回目からは前の分をすぐ・新しい分だけ足す」）: 読みこみ は 中身が変わっていなければ描き直さない（ちらつかない・読んでいる所がずれない）。
//   写しを持つ読みこみは、開いてしばらくしてから 裏でまとめて（3つずつ同時に）読んでおく。窓を開いたときは写しがすぐ出る。15分以内に読んだものは読まない。
// 部品（版3: 中身を描くで JSON をそのまま出さない・読みこみは前に読んだ分をすぐ出す）
// 部品（版2: 欄 を足した。書く欄はどの塊もここで作る）: ボタン・札（タブ）・一覧・カード・タイル・スイッチ・読みこみの形を、たった1か所で作る塊（横の仕組み）。
// どのページの「戻る」も「送る」も「木の札」も、ここで作るので同じ形になる。形を直すときは、ここと 骨組み.css の 部-* だけを直す。
// ほかの塊は 道具.部品.ボタン(...) のように借りるだけ（部品を直書きで作らない）。
土台.塊を登録({ 名前: '部品', 版: 'v4', 道具: ['部品'], 席: 'なし', 聞く: [], 出す: [] }, function (道具) {
  function 要(t, c, 親, 字) { var e = document.createElement(t); if (c) e.className = c; if (字 != null) e.textContent = 字; if (親) 親.appendChild(e); return e; }
  var 形の名 = { 普: 1, 丸: 1, 送る: 1, 戻る: 1, 小: 1, 大: 1, 危: 1, 札: 1 };
  // ボタン: o = {字, 絵, 形, 押す, 題}
  function ボタン(親, o) {
    o = o || {};
    var b = 要('button', '部-ボ', 親); b.type = 'button';
    b.setAttribute('data-形', 形の名[o.形] ? o.形 : '普');
    if (o.絵) 要('span', '部-ボの絵', b, o.絵);
    if (o.字) 要('span', '部-ボの字', b, o.字);
    if (o.題) b.title = o.題;
    if (o.押す) b.onclick = function (ev) { o.押す(ev); };
    return b;
  }
  function 見出し(親, 字) { return 要('h3', '部-見出し', 親, 字); }
  function 帯(親) { return 要('div', '部-帯', 親); }
  function 中(親) { return 要('div', '部-中', 親); }
  function 空(親, 字) { return 要('div', '部-空', 親, 字); }
  function 様子(親, 字) { return 要('span', '部-様子', 親, 字 || ''); }
  // 札たち（木の札のタブ）: 並び = [{名, 絵}]。選ぶ(名) を呼ぶと札が光り、o.選んだ(名) が来る
  function 札たち(親, 並び, 選んだ) {
    var 帯 = 要('nav', '部-札たち', 親), 札 = {};
    並び.forEach(function (x) {
      var b = 要('button', '部-札', 帯, (x.絵 ? x.絵 + ' ' : '') + x.名); b.type = 'button';
      b.onclick = function () { 選ぶ(x.名); }; 札[x.名] = b;
    });
    function 選ぶ(名) { Object.keys(札).forEach(function (k) { if (k === 名) 札[k].setAttribute('aria-current', 'page'); else 札[k].removeAttribute('aria-current'); }); if (選んだ) 選んだ(名); }
    return { 帯: 帯, 選ぶ: 選ぶ };
  }
  function 一覧(親) { return 要('div', '部-一覧', 親); }
  // 行: o = {絵, 題, 横, 押す, 済}
  function 行(親, o) {
    var r = 要(o.押す ? 'button' : 'div', '部-行', 親); if (o.押す) { r.type = 'button'; r.onclick = function () { o.押す(r); }; }
    if (o.済) r.setAttribute('data-済', '1');
    要('span', '部-行の絵', r, o.絵 || '・'); 要('span', '部-行の題', r, o.題 == null ? '' : String(o.題)); if (o.横) 要('span', '部-行の横', r, String(o.横));
    return r;
  }
  // カード: o = {題, 文, 絵}
  function カード(親, o) {
    var c = 要('section', '部-カード', 親);
    if (o.題) 要('h4', '部-カードの題', c, (o.絵 ? o.絵 + ' ' : '') + o.題);
    if (o.文 != null) 要('div', '部-カードの文', c, String(o.文));
    return c;
  }
  function タイルたち(親) { return 要('div', '部-タイルたち', 親); }
  // タイル: o = {絵, 画像, 字, 押す}
  function タイル(親, o) {
    var b = 要('button', '部-タイル', 親); b.type = 'button';
    if (o.画像) { var i = 要('img', '部-タイルの画像', b); i.src = o.画像; i.alt = ''; i.loading = 'lazy'; }
    else 要('span', '部-タイルの絵', b, o.絵 || '・');
    要('span', '部-タイルの字', b, o.字 || '');
    if (o.押す) b.onclick = function () { o.押す(b); };
    return b;
  }
  // スイッチ: o = {字, 値, 変わる}
  function スイッチ(親, o) {
    var l = 要('label', '部-スイッチ', 親); var i = 要('input', '', l); i.type = 'checkbox'; i.checked = !!o.値;
    要('span', '部-スイッチの字', l, o.字 || '');
    i.onchange = function () { if (o.変わる) o.変わる(i.checked); };
    return i;
  }
  // 欄: 札つきの書く欄。o = {字, 型, 値, 複数, 印}。返すのは input / textarea（.value で読む）
  function 欄(親, o) {
    o = o || {};
    var l = 要('label', '部-欄', 親); 要('span', '部-欄の字', l, o.字 || '');
    var i = 要(o.複数 ? 'textarea' : 'input', '部-欄の中', l);
    if (!o.複数) i.type = o.型 || 'text'; else i.rows = 3;
    if (o.値 != null) i.value = o.値;
    i.autocomplete = o.型 === 'password' ? 'new-password' : 'off'; i.spellcheck = false;
    i.setAttribute('autocapitalize', 'off'); i.setAttribute('autocorrect', 'off');
    if (o.印) i.placeholder = o.印;
    return i;
  }
  // 中身を描く: 宿の返事（形が部屋ごとにちがう）を、そのまま読みやすく並べる。配列は一覧、物はカード、字は字
  function 名らしい(x) { if (!x || typeof x !== 'object') return String(x); var k = ['題', '名前', '名', 'タイトル', 'title', 'name', '文', '本文', 'text', 'id']; for (var i = 0; i < k.length; i++) if (x[k[i]] != null && typeof x[k[i]] !== 'object') return String(x[k[i]]); return ''; }
  function 横らしい(x) { if (!x || typeof x !== 'object') return ''; var k = ['時', '日', '日付', '更新', '値', '数', 'date', 'at', '状態']; for (var i = 0; i < k.length; i++) if (x[k[i]] != null && typeof x[k[i]] !== 'object') return String(x[k[i]]).slice(0, 24); return ''; }
  var 隠す鍵 = { 済: 1, 無: 1, ok: 1, 鍵: 1 };
  function 中身を描く(親, d, o, 深さ) {
    o = o || {}; 深さ = 深さ || 0;
    if (d == null || d === '') return 空(親, o.空 || 'まだ何もないよ');
    if (typeof d !== 'object') return 要('div', '部-文', 親, String(d));
    if (Array.isArray(d)) {
      if (!d.length) return 空(親, o.空 || 'まだ何もないよ');
      var l = 一覧(親);
      d.slice(0, o.いくつ || 60).forEach(function (x) {
        if (x && typeof x === 'object' && 深さ < 1 && Object.keys(x).some(function (k) { return x[k] && typeof x[k] === 'object'; })) { var c = カード(l, { 題: 名らしい(x) || '・' }); 中身を描く(c, 残り(x), o, 深さ + 1); }
        else 行(l, { 絵: o.絵 || '・', 題: 名らしい(x) || 平らに(x).slice(0, 120), 横: 横らしい(x), 押す: o.押す ? function () { o.押す(x); } : null });
      });
      return l;
    }
    var 箱 = 要('div', '部-中身', 親);
    Object.keys(d).filter(function (k) { return !隠す鍵[k]; }).forEach(function (k) {
      var v = d[k];
      if (v && typeof v === 'object' && 深さ < 2) { var c = カード(箱, { 題: k }); 中身を描く(c, v, o, 深さ + 1); }
      else { var r = 要('div', '部-対', 箱); 要('span', '部-対の名', r, k); 要('span', '部-対の値', r, v && typeof v === 'object' ? 平らに(v).slice(0, 160) : typeof v === 'number' ? 数(v) : String(v)); }
    });
    return 箱;
  }
  // 平らに: 中が字や数だけのものは「名 値 · 名 値」の一行に（JSON のまま出さない）
  function 平らに(v) {
    if (v == null) return '';
    if (typeof v !== 'object') return String(v);
    if (Array.isArray(v)) return v.map(平らに).join('、');
    return Object.keys(v).filter(function (k) { return !隠す鍵[k]; }).map(function (k) { var x = v[k]; return (typeof x === 'object' && x) ? k + ' ' + 平らに(x) : k + ' ' + (typeof x === 'number' ? 数(x) : String(x)); }).join(' · ');
  }
  function 数(n) { return Math.abs(n) >= 1000 ? n.toLocaleString('ja-JP') : String(n); }
  function 残り(x) { var y = {}; Object.keys(x).forEach(function (k) { if (['題', '名前', '名', 'タイトル', 'title', 'name'].indexOf(k) < 0) y[k] = x[k]; }); return y; }
  // 読みこみ: 呼ぶ() → Promise。読んでいる・読めなかった（🔄 もう一度）・描く を、どの部屋でも同じ形で出す
  // o.写し = { しまう: 呼んだ塊の 道具.しまう, 名: '…' } を渡すと、前に読んだ分をすぐ出して、裏で新しくする（2回目からは待たない）
  var 先の列 = [], 先の札 = 0;
  function 読みこみ(親, 呼ぶ, 描く, o) {
    var 様 = 要('div', '部-読みこみ', 親), 中身 = 要('div', '部-読んだ', 親), 写し = o && o.写し, 出した = false, 出した字 = '';
    function 写しの名() { return '写し/' + (typeof 写し.名 === 'function' ? 写し.名() : 写し.名); }
    function 良いか(r) { return !(r && (r.無 || r.まちがい || r.err)); }
    function しまう(r, t) { if (!写し) return; try { if (t.length < 150000) 写し.しまう.書く(写しの名(), { 時: Date.now(), d: r }); } catch (e) { } }
    function 巻き() { var n = 中身; while (n && n !== document.body) { if (n.scrollHeight > n.clientHeight + 4 && n.scrollTop) return n; n = n.parentNode; } return null; }
    function 出す(r, t) { var 巻 = 巻き(), 上 = 巻 ? 巻.scrollTop : 0; 中身.innerHTML = ''; 描く(中身, r); 出した = true; 出した字 = t; if (巻) 巻.scrollTop = 上; }
    function 読む() {
      if (写し && !出した) { var w = 写し.しまう.読む(写しの名(), null); if (w && w.d) { try { 中身.innerHTML = ''; 描く(中身, w.d); 出した = true; 出した字 = JSON.stringify(w.d); } catch (e) { } } }
      様.textContent = 出した ? '新しくしているよ…' : '読んでいるよ…'; 様.hidden = false;
      return Promise.resolve().then(呼ぶ).then(function (r) {
        if (!良いか(r)) throw r;
        var t = ''; try { t = JSON.stringify(r); } catch (e) { }
        様.hidden = true;
        if (!(出した && t && t === 出した字)) 出す(r, t); // 変わっていなければ そのまま（ちらつかない）
        しまう(r, t);
      }, function (e) {
        様.innerHTML = ''; 要('span', '', 様, (出した ? '新しくできなかったよ（前に読んだ分を出してるね・' : '読めなかったよ（') + String(e && (e.わけ || e.message || e.err) || e || '').slice(0, 60) + '）');
        ボタン(様, { 字: 'もう一度', 絵: '🔄', 形: '小', 押す: 読む });
      });
    }
    // 裏で温める: 画面には触らず、写しだけ新しくする（開いたときに すぐ出るように）
    function 温める() {
      if (!写し || 出した) return Promise.resolve();
      var w = 写し.しまう.読む(写しの名(), null); if (w && w.時 && Date.now() - w.時 < 15 * 60000) return Promise.resolve();
      return Promise.resolve().then(呼ぶ).then(function (r) { if (良いか(r)) { var t = ''; try { t = JSON.stringify(r); } catch (e) { } しまう(r, t); } }, function () { });
    }
    if (写し && !(o && o.先に読まない)) { 先の列.push(温める); if (!先の札) 先の札 = setTimeout(まとめて温める, 6000); }
    return { 読む: 読む, 中身: 中身 };
  }
  function まとめて温める() {
    var 列 = 先の列.slice(); 先の列 = []; 先の札 = 0;
    function 一つ() { var f = 列.shift(); if (f) return f().then(一つ); }
    return Promise.all([一つ(), 一つ(), 一つ()]);
  }
  道具.部品.預ける({ ボタン: ボタン, 見出し: 見出し, 帯: 帯, 中: 中, 空: 空, 様子: 様子, 札たち: 札たち, 一覧: 一覧, 行: 行, カード: カード, タイルたち: タイルたち, タイル: タイル, スイッチ: スイッチ, 欄: 欄, 中身を描く: 中身を描く, 読みこみ: 読みこみ, 要: 要 });
});
