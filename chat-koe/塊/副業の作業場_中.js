// 「副業の作業場」の画面の中身（版1）2027-01-02。塊/副業の作業場.js が、部屋を初めて開いた時に読む
//  ・一覧 = いま集中する1件を大きく・ほかの仕事・終わった仕事。1件 = 見つける・決める・作る・渡す のうち、押した段の物だけ
//  ・しまう所: 端末に全部（帳）。宿のそろえる口には 新しい順に入る分だけ（送る限り）。届いた分とは作品ごとに新しい方で混ぜ、どちらかにしか無い作品は減らさない
//  ・下の欄の言葉は 塊/副業の頼み.js が機械で読む。当たらなければ いつもの話す相手へ（外の係へは渡さない。見ている の字にも 金額・依頼の中身を入れない）
//  ・「今回はやめる」は消さずに やめた仕事 へ。宿からは何も送らない（カレンダーだけは、押した時に いつもの口で1回）
window.副業の作業場の中 = function (道具, 親) {
  var 部 = 道具.部品, 要 = 部.要, 蔵 = 道具.しまう, 算 = window.副業の頼み, 段々 = 算.段々, 送る限り = 180000;
  var 品々 = 算.混ぜる(蔵.読む('帳', []), 宿の分()), 今id = '', 面名 = '見つける', 見えて = false, 手々 = [], 戻した = [], 針 = 0, 暦中 = '', 足し中 = '', 好み開 = false, やめ開 = false, 言った = {};
  function 知(t) { 道具.知らせ.出す(t); }
  function 今日() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function 円(n) { return Number(n || 0).toLocaleString('ja-JP') + '円'; }
  function 日の字(d) { return d ? +d.slice(5, 7) + '月' + +d.slice(8, 10) + '日' : ''; }
  function あと(d) { var n = 算.何日先(d, 今日()); return n < 0 ? '過ぎているよ' : n === 0 ? '今日' : 'あと' + n + '日'; }
  function 品(id) { return 品々.filter(function (o) { return o.id === id; })[0] || null; }

  // ---------- しまう
  function 宿の分() { var r = 蔵.そろえて読む('帳', null); return r && Array.isArray(r.品) ? r.品 : []; }
  function 宿へ() { clearTimeout(針); 針 = 0; var 来 = 宿の分(), 前 = JSON.stringify(来), 出; 品々 = 算.混ぜる(品々, 来); 蔵.書く('帳', 品々); 出 = 算.絞る(品々, 送る限り); if (JSON.stringify(出) !== 前) 蔵.そろえて書く('帳', { 品: 出 }); }
  function しまう(o) { o.時 = Math.max(Date.now(), (o.時 || 0) + 1); 蔵.書く('帳', 品々); clearTimeout(針); 針 = setTimeout(宿へ, 900); }
  function 届いた() { var 前 = JSON.stringify(品々); 宿へ(); if (見えて && JSON.stringify(品々) !== 前 && !(document.activeElement && 場.contains(document.activeElement) && /^(TEXTAREA|INPUT)$/.test(document.activeElement.tagName))) 塗る(); }
  蔵.そろったら(function (鍵々) { if (鍵々.indexOf('帳') >= 0) 届いた(); });
  window.addEventListener('pagehide', function () { if (針) 宿へ(); });

  // ---------- 1つ直す（↩ ↪ で行き来できる）
  function 直す(o, fn, 言) { var 前 = JSON.stringify(o); fn(o); if (JSON.stringify(o) === 前) { 塗る(); return 前; } しまう(o); 手々.push({ id: o.id, 前: 前, 後: JSON.stringify(o) }); if (手々.length > 60) 手々.shift(); 戻した = []; 塗る(); if (言) 知(言); return 前; }
  function 入れかえる(id, 文) { var o = 品(id); if (!o) return; var 新 = JSON.parse(文), 時 = o.時; Object.keys(o).forEach(function (k) { delete o[k]; }); Object.keys(新).forEach(function (k) { o[k] = 新[k]; }); o.時 = 時; しまう(o); }
  function 効く(列) { var x = 列[列.length - 1]; return x && (!今id || x.id === 今id) ? x : null; }
  function 歩く(向) { var x = 効く(向 < 0 ? 手々 : 戻した); if (!x) return; (向 < 0 ? 手々 : 戻した).pop(); (向 < 0 ? 戻した : 手々).push(x); 入れかえる(x.id, 向 < 0 ? x.前 : x.後); 塗る(); }

  // ---------- 形
  if (!document.getElementById('fk-形')) { var st = 要('style', '', document.head,
    '.fk-場{--面:#fffaf0;--枠:#c6a263;--文字:#3a2413;--薄い文字:#7a5c38;--差し色:#d8447a;--差し色の上の字:#fff;--角:14px;background:#fffdf8;color:var(--文字);flex:1 1 0;min-height:0;overflow:auto;padding:10px 12px 24px;box-sizing:border-box;overscroll-behavior:contain}.fk-場>*{max-width:640px;margin:0 auto 9px;box-sizing:border-box}' +
    '.fk-札{border:1px solid var(--枠);border-radius:var(--角);background:var(--面);color:var(--文字);box-shadow:var(--光);padding:13px}.fk-札 h4{margin:0;font-weight:700;font-size:18px;line-height:1.45;overflow-wrap:anywhere}.fk-札 p{margin:4px 0 0;font-size:15px;line-height:1.65;overflow-wrap:anywhere;white-space:pre-wrap}.fk-札 small{display:block;font-size:13px;line-height:1.5;color:var(--薄い文字);overflow-wrap:anywhere}' +
    '.fk-進{display:grid;grid-template-columns:repeat(4,1fr);gap:4px 6px;margin:10px 0 0;padding:0;list-style:none;font-size:12px;text-align:center}.fk-進>li::before{content:"";display:block;height:7px;border-radius:4px;background:#e3d2a8;margin-bottom:3px}.fk-進>li[data-済]::before{background:#7fa65a}.fk-進>li[aria-current]{font-weight:700}.fk-進>li[aria-current]::before{background:var(--差し色)}' +
    '.fk-場 button{font:inherit;color:var(--文字);cursor:pointer;min-width:0;min-height:44px;box-sizing:border-box}.fk-大{display:block;width:100%;min-height:50px!important;border:0;border-radius:var(--角);background:var(--差し色);color:var(--差し色の上の字)!important;font-size:16px!important;font-weight:700!important;padding:8px 12px}.fk-札>.fk-大{margin-top:12px}.fk-大[data-まだ]{background:#d9c9b0;color:#5a4a36!important}' +
    '.fk-題{margin:16px auto 7px!important;font-size:15px;font-weight:700}.fk-行{display:flex;flex-direction:column;justify-content:center;gap:2px;width:100%;text-align:left;border:1px solid var(--枠);border-radius:var(--角);background:var(--面);padding:10px 13px}.fk-行>b{font-size:16px;line-height:1.45;overflow-wrap:anywhere}.fk-行>span{font-size:13px;color:var(--薄い文字)}' +
    '.fk-二{display:grid;grid-template-columns:1fr 1fr;gap:8px}.fk-二.fk-四{grid-template-columns:repeat(4,1fr)}.fk-二.fk-三{grid-template-columns:repeat(3,1fr)}.fk-押{border:1px solid var(--枠);border-bottom-width:3px;border-radius:12px;background:#f5e3b8;padding:6px 8px;font-size:15px!important;line-height:1.35}.fk-押[aria-pressed=true]{border-color:var(--差し色);box-shadow:inset 0 0 0 1px var(--差し色);font-weight:700}.fk-押>small{display:block;font-size:12px;color:var(--薄い文字)}.fk-押:disabled{opacity:.6;cursor:default}' +
    '.fk-表{margin:0}.fk-表>div{display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px solid #eadfc4;font-size:15px;line-height:1.5}.fk-表>div:last-child{border-bottom:0}.fk-表 dt{flex:none}.fk-表 dd{margin:0;font-weight:700;text-align:right;overflow-wrap:anywhere}' +
    '.fk-文{display:block;width:100%;min-height:150px;border:1px solid var(--枠);border-radius:var(--角);background:var(--面);color:var(--文字);font:inherit;font-size:16px;line-height:1.7;padding:12px;resize:none;overflow:hidden}' +
    '.fk-済{display:flex;align-items:center;gap:10px;width:100%;text-align:left;border:1px solid var(--枠);border-radius:var(--角);background:var(--面);padding:8px 10px;margin:0 0 8px;font-size:15px!important;line-height:1.45}.fk-済>i{flex:none;width:44px;height:44px;box-sizing:border-box;border:1px solid var(--枠);border-bottom-width:3px;border-radius:10px;background:#f5e3b8;display:grid;place-items:center;font-style:normal;font-weight:700}.fk-済[aria-pressed=true]>i{background:#7fa65a;border-color:#7fa65a;color:#fff}.fk-済>span{min-width:0;overflow-wrap:anywhere}.fk-済[aria-pressed=true]>span{color:var(--薄い文字)}' +
    '.fk-足{display:flex;gap:8px;margin-top:6px}.fk-足>input{flex:1 1 0;min-width:0;height:44px;box-sizing:border-box;border:1px solid var(--枠);border-radius:12px;background:var(--面);color:var(--文字);font:inherit;font-size:16px;padding:0 12px}.fk-小{margin:0;font-size:13px;line-height:1.6;color:var(--薄い文字)}.fk-繋{display:inline-flex;align-items:center;min-height:44px;color:var(--差し色);font-size:15px}' +
    '@media(max-width:360px){.fk-二.fk-四{grid-template-columns:1fr 1fr}}'); st.id = 'fk-形'; }
  親.textContent = ''; var 場 = 要('div', 'fk-場', 親), 頁 = 親.closest('.土台-ページ'), 部屋箱 = 親.closest('[data-部屋]') || 親, 二 = null;
  function 段具() { if (!二) { 頁 = 頁 || 親.closest('.土台-ページ'); if (頁) 二 = window.道具の2段(道具, 頁, { 名: '副業の作業場の道具', 歩: 歩く, 外す: function () { へ(''); }, 題を押した: function (錨) { if (window.作業場の移る) window.作業場の移る(錨); } }); } return 二; }
  function 押(p, 字, する, 組, 小) { var b = 要('button', 組 || 'fk-押', p, 字); b.type = 'button'; b.onclick = する; if (小) 要('small', '', b, 小); return b; }
  function 題(字) { var h = 要('h3', 'fk-題', 場, 字); return h; }
  function 進み(p, o) { var u = 要('ol', 'fk-進', p); 段々.forEach(function (t, i) { var li = 要('li', '', u, t); if (i < o.段 || o.終) li.setAttribute('data-済', ''); else if (i === Math.min(o.段, 3)) li.setAttribute('aria-current', 'step'); }); }
  function 所字(o) { return 段々[Math.min(o.段, 3)] + 'ところ'; }

  // ---------- 一覧
  function 好み々() { try { return typeof window.困りごとの好み === 'function' ? window.困りごとの好み() : []; } catch (e) { return []; } }
  function 依頼々() { try { return typeof window.困りごとの依頼 === 'function' ? window.困りごとの依頼() : []; } catch (e) { return []; } } // まだ無い口。応募の数つきの依頼が来た時だけ 知らせる
  function 一覧() {
    var 生 = 品々.filter(function (o) { return !o.終 && !o.やめ; }), 集 = 算.集中(生), ほか = 生.filter(function (o) { return o !== 集; }), 終 = 品々.filter(function (o) { return o.終 && !o.やめ; }), やめ = 品々.filter(function (o) { return o.やめ; });
    if (!生.length) { var 空 = 要('div', 'fk-札', 場); 要('h4', '', 空, 終.length ? '次の1件を選ぼう' : '最初の1件を選ぼう'); 要('p', '', 空, '困りごと帳のカードで「これで作る」を押すと、ここに1件の仕事として入るよ。値段を決める所から、渡す所まで、順に進められるよ。'); 押(空, '🌱 カードを分ける', カードへ, 'fk-大'); }
    if (集) { var c = 要('div', 'fk-札 fk-主', 場); c.setAttribute('data-集', 集.id); 要('small', '', c, 'いま集中する1件'); 要('h4', '', c, 集.名); 要('p', '', c, 所字(集) + (集.締 ? '　締切 ' + 日の字(集.締) + '（' + あと(集.締) + '）' : '') + (集.値 ? '　' + 円(集.値) : '')); 進み(c, 集); 押(c, '続きから始める', function () { へ(集.id); }, 'fk-大'); }
    var 攻 = 算.攻めの候補(依頼々(), 好み々()).filter(function (c) { return !品々.some(function (o) { return o.カード === String(c.id); }); });
    if (攻.length) { 題('応募が少ない依頼'); 攻.forEach(function (c) { var b = 押(場, '', function () { へ(カードから(c)); }, 'fk-行'); 要('b', '', b, c.題); 要('span', '', b, '応募 ' + c.応募 + '人　' + c.種類); }); if (!言った[攻[0].id]) { 言った[攻[0].id] = 1; 知('好きで、できそうな依頼があるよ（応募 ' + 攻[0].応募 + '人）'); } }
    function 並(列) { 列.forEach(function (o) { var b = 押(場, '', function () { へ(o.id); }, 'fk-行'); b.setAttribute('data-品', o.id); 要('b', '', b, (o.終 ? '✓ ' : '') + o.名); 要('span', '', b, o.終 ? 円(o.値) + (o.金 ? '' : '　お金はまだ') : 所字(o) + (o.動 ? '　' + o.動 : '')); }); }
    if (ほか.length) { 題(集 ? 'ほかの仕事' : 'これからの仕事'); 並(ほか); }
    if (終.length) { 題('終わった仕事　合わせて ' + 円(終.reduce(function (a, o) { return a + (o.金 ? o.値 || 0 : 0); }, 0))); 並(終); }
    if (やめ.length) { var b = 押(場, (やめ開 ? '▾' : '▸') + ' やめた仕事 ' + やめ.length, function () { やめ開 = !やめ開; 塗る(); }); b.setAttribute('aria-expanded', String(やめ開)); if (やめ開) 並(やめ); }
    if (好み開) { 題('カードで分かった好み'); var h = 好み々(), d = 要('div', 'fk-札', 場); if (!h.length) 要('p', '', d, 'まだ無いよ。困りごと帳でカードを分けると、ここにたまるよ。'); else 表(d, h.slice(0, 12).map(function (x) { return [x.種類, [x.やってみたい ? 'やってみたい' : '', x.できそう ? 'できそう' : ''].filter(Boolean).join('・') || 'まだ']; })); }
  }
  function カードへ() { 道具.掲示板.出す(道具.合図.作業場を開く, { 所: '部屋/困りごと' }); }
  function 表(p, 行々) { var d = 要('dl', 'fk-表', p); 行々.forEach(function (x) { var r = 要('div', '', d); 要('dt', '', r, x[0]); 要('dd', '', r, x[1]); }); }

  // ---------- 1件
  function 元へ(p, o) { if (!o.元) return; var a = 要('a', 'fk-繋', p, '↗ 元のページを開く'); a.href = o.元; a.target = '_blank'; a.rel = 'noopener noreferrer'; }
  function 印の列(o, 鍵, 足す題) {
    var d = 要('div', '', 場);
    o[鍵].forEach(function (x, i) { var b = 押(d, '', function () { var 済 = !x[1]; 直す(o, function (q) { q[鍵][i][1] = 済 ? 1 : 0; }, 済 ? '「' + x[0] + '」、できたね' : ''); }, 'fk-済'); b.setAttribute('aria-pressed', String(!!x[1])); 要('i', '', b, x[1] ? '✓' : ''); 要('span', '', b, x[0]); });
    if (足し中 === 鍵) { var f = 要('form', 'fk-足', d), n = 要('input', '', f), k = 要('button', 'fk-押', f, '足す'); n.maxLength = 60; n.setAttribute('aria-label', 足す題); f.onsubmit = function (e) { e.preventDefault(); var t = n.value.trim(); 足し中 = ''; if (t) 直す(o, function (q) { q[鍵].push([t, 0]); }); else 塗る(); }; setTimeout(function () { n.focus(); }, 30); }
    else { var b2 = 押(d, '', function () { 足し中 = 鍵; 塗る(); }, 'fk-済'); 要('i', '', b2, '＋'); 要('span', '', b2, 足す題); }
  }
  function 写す(文, 言) { var だめ = function () { 知('コピーできなかったよ。文を長押しして選んでね'); return false; }; try { return navigator.clipboard.writeText(文).then(function () { 知(言); return true; }, だめ); } catch (e) { return Promise.resolve(だめ()); } }
  function 進める(o, 段, 名, 言) { 面名 = 名; 直す(o, function (q) { q.段 = Math.max(q.段, 段); }, 言); 場.scrollTop = 0; }
  function 面を(名) { 面名 = 名; 足し中 = ''; 塗る(); 場.scrollTop = 0; }

  var 描き = {
    見つける: function (o) {
      var d = 要('div', 'fk-札', 場); 要('small', '', d, '困りごと帳のカードから' + (o.種類 ? '　' + o.種類 : '')); if (o.題 !== o.名) 要('p', '', d, o.題).style.fontWeight = '700'; 要('p', '', d, o.中身 || (o.題 === o.名 ? 'くわしい中身は、まだ無いよ。' : '')); 元へ(d, o);
      押(場, '次は、決める', function () { 面を('決める'); }, 'fk-大');
    },
    決める: function (o) {
      var k = 算.好みの(好み々(), o.種類), d = 要('div', 'fk-札', 場);
      表(d, [['やってみたい', k ? (k.やってみたい ? 'はい' : 'まだ') : '—'], ['できそう', k ? (k.できそう ? 'はい' : 'まだ') : '—'], ['応募した人', typeof o.応募 === 'number' ? o.応募 + '人' : o.元 ? '元のページで見てね' : 'まだ依頼は無い'], ['値段', o.値 ? 円(o.値) : 'まだ'], ['かかる時間', o.間 ? o.間 + '時間くらい' : 'まだ'], ['1時間あたり', o.値 && o.間 ? 円(Math.round(o.値 / o.間)) : '—']]);
      var g = 要('div', 'fk-二', 場); [['値段 −1,000', '値', -1000], ['値段 ＋1,000', '値', 1000], ['時間 −1', '間', -1], ['時間 ＋1', '間', 1]].forEach(function (x) { 押(g, x[0], function () { 直す(o, function (q) { q[x[1]] = Math.max(0, (q[x[1]] || 0) + x[2]); }); }); });
      題('どう動く？'); var h = 要('div', 'fk-二', 場);
      [['待ち', '作品を出して待つ', '待ちにしたよ。作品を1つ作ろう'], ['攻め', '応募する', '攻めにしたよ。応募の文を見てね']].forEach(function (x) { var b = 押(h, x[0], function () { 面名 = '作る'; 直す(o, function (q) { q.動 = x[0]; q.段 = Math.max(q.段, 2); }, x[2]); 場.scrollTop = 0; }, 'fk-押', x[1]); b.setAttribute('aria-pressed', String(o.動 === x[0])); });
      if (!o.終) 押(場, o.やめ ? 'もう一度やる' : '今回はやめる', function () { var や = !o.やめ; 直す(o, function (q) { q.やめ = や ? 1 : 0; }, や ? 'やめた仕事に移したよ。↩ で戻せるよ' : '戻したよ'); if (や) へ(''); }).style.cssText = 'display:block;width:100%';
    },
    作る: function (o) {
      var 動 = o.動 || '待ち', 攻 = 動 === '攻め', 済 = o.やる.filter(function (x) { return x[1]; }).length, 前 = null; 題(攻 ? '応募の文（下書き）' : 'Xとサイトの文（下書き）');
      var t = 要('textarea', 'fk-文', 場); t.value = o.文々[動] || ''; t.maxLength = 3000; t.setAttribute('aria-label', '下書きの文'); function 高() { t.style.height = 'auto'; t.style.height = t.scrollHeight + 2 + 'px'; }
      t.onfocus = function () { 前 = JSON.stringify(o); }; t.oninput = function () { o.文々[動] = t.value; しまう(o); 高(); }; t.onchange = function () { if (前 && 前 !== JSON.stringify(o)) { 手々.push({ id: o.id, 前: 前, 後: JSON.stringify(o) }); 戻した = []; 歩み直す(); } 前 = JSON.stringify(o); }; 高(); setTimeout(高, 60);
      題('やること　' + 済 + '/' + o.やる.length); 印の列(o, 'やる', 'やることを足す');
      題('使う作品'); var g = 要('div', 'fk-二 fk-三', 場); 押(g, '📄 紙', function () { 道具.掲示板.出す(道具.合図.作業場を開く, { 所: '組/紙', 続き: true }); }); 押(g, '🎨 絵', function () { 道具.掲示板.出す(道具.合図.絵を開く, { 所: '棚' }); }); 押(g, '🌐 サイト', function () { 道具.掲示板.出す(道具.合図.作業場を開く, { 所: '組/サイト', 続き: true }); });
      var 下 = 要('div', 'fk-二', 場); 下.style.marginTop = '16px';
      if (攻) { 押(下, '文をコピー', function () { 写す(o.文々[動], 'コピーしたよ。送るのは、元のページで自分でね'); }); 押(下, '受かった。渡すへ', function () { 進める(o, 3, '渡す', 'やったね！ 締切を入れておこう'); }); if (o.元) { var w = 要('div', '', 場); 元へ(w, o); } }
      else { 押(下, 'Xの下書きへ', function () { 写す(o.文々[動], 'コピーしたよ。文の所に貼ってね').then(function (b) { if (b) 道具.掲示板.出す(道具.合図.作業場を開く, { 所: '部屋/書く', 続き: true }); }); }); 押(下, '声がかかった。渡すへ', function () { 進める(o, 3, '渡す', 'やったね！ 締切を入れておこう'); }); }
    },
    渡す: function (o) {
      var d = 要('div', 'fk-札', 場), そろ = o.渡.every(function (x) { return x[1]; }) && o.金; 表(d, [['締切', o.締 ? 日の字(o.締) + '（' + あと(o.締) + '）' : '下の欄に「締切は1月10日」と打ってね'], ['値段', o.値 ? 円(o.値) : 'まだ'], ['お金', o.金 ? '入った' : 'まだ']]);
      題('渡す物'); 印の列(o, '渡', '渡す物を足す');
      var g = 要('div', 'fk-二', 場), 入 = o.暦 && o.暦 === o.締, b = 押(g, 暦中 === o.id ? '入れているよ…' : 入 ? '✓ カレンダーに入れた' : 'カレンダーに入れる', function () { 暦へ(o); }); b.disabled = 暦中 === o.id || !!入;
      b = 押(g, o.金 ? '✓ お金が入った' : 'お金が入った', function () { 直す(o, function (q) { q.金 = q.金 ? 0 : 1; }); }); b.setAttribute('aria-pressed', String(!!o.金));
      if (o.終) 押(場, 'もう一度ひらく', function () { 直す(o, function (q) { q.終 = 0; }, '続きの仕事に戻したよ'); }).style.cssText = 'display:block;width:100%';
      else { b = 押(場, そろ ? 'おしまいにする' : '渡す物とお金がそろったら、おしまい', function () { if (!そろ) return 知('まだ残っているよ'); 直す(o, function (q) { q.終 = 1; q.段 = 3; }, 'おつかれさま！ 1件できたね'); へ(''); }, 'fk-大'); if (!そろ) b.setAttribute('data-まだ', ''); }
    }
  };

  // ---------- 締切を いつものカレンダーへ（もうある口。押した時に1回だけ）
  function 暦へ(o) {
    if (!o.締) return 知('先に締切を教えてね。下の欄に「締切は1月10日」で入るよ'); if (暦中) return; 暦中 = o.id; 塗る();
    var 日 = o.締, 名 = '締切: ' + o.名, 暦;
    道具.口.呼ぶ(道具.道.暦の始め, { 月: 日.slice(0, 7), 隠す: [] }, { ms: 30000 }).then(function (r) {
      暦 = (r && r.暦 || []).filter(function (c) { return c.id && c.主; })[0]; if (!暦) throw { わけ: 'いつものカレンダーが見つからないよ' };
      var 予 = r.月の予定 && r.月の予定.予定 && r.月の予定.予定[暦.id], ある = (予 && 予[日] || []).some(function (x) { return x.題 === 名; }); if (ある) return 'ある';
      return 道具.口.呼ぶ(道具.道.予定を入れる, { 題: 名, 日: 日, 始め: '', 終わり: '', 場所: '', 暦: String(暦.id) }, { ms: 30000 }).then(function (r2) { if (!r2 || r2.無 || r2.済 === false) throw r2 || {}; 道具.掲示板.出す(道具.合図.暦に入った, { 品: [{ 種: '予定', 題: 名, 日: 日, 始め: '', 終わり: '', 場所: '', 暦: String(暦.id) }] }); return ''; });
    }).then(function (r) { 暦中 = ''; var q = 品(o.id); if (q) { q.暦 = 日; しまう(q); } 塗る(); 知(r ? 'もうカレンダーに入っているよ' : 日の字(日) + 'の締切を、カレンダーに入れたよ'); }, function (e) { 暦中 = ''; 塗る(); 知((e && e.わけ) || 'カレンダーに入れられなかったよ。もう一度押してね'); });
  }

  // ---------- 塗る
  function 歩み直す() { if (二) 二.歩(!!効く(手々), !!効く(戻した)); }
  function 塗る() {
    var o = 品(今id), 上 = 場.scrollTop; if (!o) 今id = ''; 場.textContent = ''; if (!見えて) return;
    if (o) { var c = 要('div', 'fk-札', 場); 要('h4', '', c, o.名); 進み(c, o); 描き[面名](o); } else 一覧();
    場.scrollTop = 上; if (!段具()) return;
    if (o) 二.塗る({ 鍵: '件', 並び: 段々.map(function (n, i) { return { 絵: i < o.段 || o.終 ? '✓' : ['🔍', '⚖', '🛠', '📦'][i], 字: n, 題: n + 'を見る', 印: 面名 === n, 押す: function () { 面を(n); } }; }), 名: 'この1件だけ' });
    else 二.塗る({ 鍵: '一覧', 並び: [{ 絵: '🌱', 字: 'カード', 題: '困りごと帳でカードを分ける', 押す: カードへ }, { 絵: '💗', 字: '好みを見る', 題: 'カードで分かった好みを見る', 印: 好み開, 押す: function () { 好み開 = !好み開; 塗る(); if (好み開) 場.scrollTop = 場.scrollHeight; } }] });
    二.題('💼 副業の作業場', ''); 歩み直す();
  }
  function へ(id) { var o = 品(id); 今id = o ? o.id : ''; 足し中 = ''; if (o) 面名 = 段々[Math.min(o.段, 3)]; 塗る(); 場.scrollTop = 0; }
  function カードから(カード) { var r = 算.初め(カード, 品々, Date.now()); if (r.新) { 品々.unshift(r.品); しまう(r.品); } else if (r.品.やめ) { r.品.やめ = 0; しまう(r.品); } return r.品.id; }

  // ---------- 下の欄の言葉
  var 当て = {
    値段: function (o, v) { o.値 = v; return '値段を ' + 円(v) + ' にしたよ'; }, 値段だけ: function (o, v) { o.値 = Math.max(0, (o.値 || 0) + v); return '値段を ' + 円(o.値) + ' にしたよ'; },
    締切: function (o, v) { o.締 = v; return v ? '締切を ' + 日の字(v) + ' にしたよ' : '締切を外したよ'; }, 時間: function (o, v) { o.間 = v; return 'かかる時間を ' + v + '時間 にしたよ'; },
    短く: function (o) { var k = o.動 || '待ち', s = 算.短く(o.文々[k]); if (s === (o.文々[k] || '').trim()) return 'もう1文だけだよ'; o.文々[k] = s; 面名 = '作る'; return '文を短くしたよ'; },
    文: function (o, v) { o.文々[o.動 || '待ち'] = v; 面名 = '作る'; return '文を直したよ'; }, 置きかえ: function (o, v) { var k = o.動 || '待ち', s = o.文々[k] || ''; if (s.indexOf(v[0]) < 0) return '「' + v[0] + '」は、文の中に見つからなかったよ'; o.文々[k] = s.split(v[0]).join(v[1]); 面名 = '作る'; return '文を直したよ'; },
    名前: function (o, v) { if (v) o.名 = v; return '名前を直したよ'; }, お金: function (o) { o.金 = 1; 面名 = '渡す'; return 'お金が入った、にしたよ'; }, 動き: function (o, v) { o.動 = v; o.段 = Math.max(o.段, 2); return v + 'にしたよ'; },
    やること: function (o, v) { o.やる.push([v, 0]); 面名 = '作る'; return 'やることに足したよ'; }, 渡す物: function (o, v) { o.渡.push([v, 0]); 面名 = '渡す'; return '渡す物に足したよ'; }
  };
  var 直 = { 名: '仕事を直す', 言葉: [], する: function (r) { var o = 品(今id); if (!o) return { 字: '先に、どの仕事かを1つ開いてね', だめ: true }; var 言 = [], 前 = 直す(o, function (q) { r.事.forEach(function (x) { 言.push(当て[x.名](q, x.値)); }); }), 変 = 前 !== JSON.stringify(o), 字 = 言.join('。') + (r.残.length ? '。「' + r.残.join('、').slice(0, 30) + '」は分からなかったよ' : ''); return 変 ? { 字: 字, 前: { id: o.id, 文: 前 } } : { 字: 字 }; }, 戻す: function (前) { 入れかえる(前.id, 前.文); 手々 = 手々.filter(function (x) { return x.id !== 前.id; }); 戻した = []; 塗る(); } };
  var 開 = { 名: '仕事を開く', 言葉: [], する: function (id) { へ(id); return { 字: '「' + 品(id).名 + '」を開いたよ' }; } };
  function 名で(文) { var t = 算.そろえる(文).replace(/\s/g, ''), m = /^(.+?)(?:の仕事)?(?:の続き)?(?:を|が)?(?:開いて|ひらいて|見せて|出して|やる|やりたい|する)?[。！!]?$/.exec(t), k = m && m[1]; if (!k || k.length < 2) return null; var 当 = 品々.filter(function (o) { var n = 算.そろえる(o.名).replace(/\s/g, ''); return !o.やめ && (n === k || (k.length >= 3 && n.indexOf(k) >= 0)); }); return 当.length === 1 ? 当[0].id : null; }
  function 先に(文) { if (!今id) { var id = 名で(文); if (id) return { 事: 開, 値: id }; } var r = 算.読む(文, 今日()); return r.事.length ? { 事: 直, 値: r } : null; }
  var 事々 = [直, 開, { 名: '一覧', 言葉: ['一覧', '一覧へ', '一覧を見せて', '一覧に戻って'], する: function () { へ(''); return { 字: '一覧に戻ったよ' }; } }].concat(段々.map(function (n) { return { 名: n, 言葉: [n, n + 'へ', n + 'を見せて', n + 'を開いて'], する: function () { if (!今id) return { 字: '先に、どの仕事かを1つ開いてね', だめ: true }; 面を(n); return { 字: n + 'を開いたよ' }; } }; }));

  return {
    今: function () { return 今id; }, へ: へ, カードから: カードから,
    見えた: function () { 見えて = true; 塗る(); if (段具()) { 部屋箱.setAttribute('data-二段中', ''); 二.見せる(true); } 届いた(); },
    隠れた: function () { 見えて = false; if (二) 二.見せる(false); 部屋箱.removeAttribute('data-二段中'); if (針) 宿へ(); },
    名のり: { 見ている: function () { return { 画面: '副業の作業場', 選び: 今id ? '1件を開いている・' + 面名 + 'の面' : '一覧' }; }, できる事: function () { return 事々; }, 先に: 先に, 外へ: false }
  };
};
