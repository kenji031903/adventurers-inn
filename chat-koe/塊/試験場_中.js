// 試験場の中身の画面（版1）。塊/試験場.js が、窓を初めて開いた時に読む
//  ・計る = 表の元（パソコンの1枚）と クラウドの行 から、画面に出す数を全部作る（決まりだけ。AI なし）。分からない数は 0 にせず null のまま「—」
//  ・ドルは定価での目安（月ぎめなので、払う額ではない）。週の枠は 同じ間に動いていた別の話の分も入る
(function (根) {
  var 鍵 = '試験場', 雲の鍵 = '試験場のクラウド', 割の名 = ['初めて', '読み返し', '書く'];
  function 数か(v) { return typeof v === 'number' && isFinite(v); }
  function 足す(列, f) { var a = 列.map(f).filter(数か); return a.length ? a.reduce(function (s, x) { return s + x; }, 0) : null; }
  // 期 = '今週' か '全部'
  function 計る(元, 雲, 期, 並べ) {
    元 = 元 || { 行々: [] }; var 週初 = 元.週 && 元.週.戻 ? 元.週.戻 - 7 * 864e5 : 0, 内 = function (r) { return 期 !== '今週' || r.終 > 週初; };
    var 合 = (期 === '今週' ? 元.今週 : 元.全体) || null, 外 = 元.外 && 元.外[期 === '今週' ? '今週' : '全体'] || null, 雲々 = (雲 || []).filter(function (r) { return r && !r.外した; });
    var 行 = (元.行々 || []).map(function (r) { return Object.assign({ 場: 'パソコン' }, r); }).concat(雲々.map(function (r) { return Object.assign({}, r, { 場: 'クラウド' }); })).filter(内);
    行.sort(並べ === '高い' ? function (a, b) { return (b.ドル || 0) - (a.ドル || 0) || b.終 - a.終; } : function (a, b) { return b.終 - a.終; });
    return { 週: 元.週 || null, 合: 合, 外: 外, 外の枠: 元.外 && 元.外.枠 || null, 雲: { 数: 雲々.filter(内).length, ドル: 足す(雲々.filter(内), function (r) { return r.ドル; }), 重: 足す(雲々.filter(内), function (r) { return r.重; }) }, 行: 行, 時: 元.時 || 0 };
  }
  // 打ちこんだ字 → 1行。だめなら { わけ }
  function 雲の行(d, 今) {
    var 読む = function (s) { s = String(s == null ? '' : s).normalize('NFKC').replace(/[,$%万\s]/g, ''); return s === '' ? null : /^\d+(\.\d+)?$/.test(s) ? +s : NaN; }, 題 = String(d.題 || '').trim().slice(0, 40), ドル = 読む(d.ドル), 重 = 読む(d.重), 割 = [d.初, d.返, d.書].map(読む), 試 = 読む(d.試);
    if (!題) return { わけ: '仕事の題を入れてね' }; if ([ドル, 重, 試].concat(割).some(function (x) { return x !== null && isNaN(x); })) return { わけ: '数の所は 数字だけで入れてね' };
    if (ドル === null && 重 === null) return { わけ: 'ドルか重さの、どちらか1つは入れてね' };
    var 有 = 割.filter(function (x) { return x !== null; }).length; if (有 && 有 < 3) return { わけ: '3つの割合は、入れるなら3つとも入れてね' }; if (有 && Math.abs(割[0] + 割[1] + 割[2] - 100) > 2) return { わけ: '3つの割合は、足して100になるように入れてね' };
    if (試 !== null && 試 > 100) return { わけ: '試しの割合は100までだよ' };
    return { 行: { id: 今.toString(36), 題: 題, 終: 今, ドル: ドル, 重: 重, 割: 有 ? 割 : null, 試: 試 } };
  }

  function 作る(道具, 台) {
    var 部 = 道具.部品, 要 = 部.要, 形 = 根.数の形, 元 = 道具.しまう.読む('元', null), 雲 = 道具.しまう.読む('雲', []), 期 = '今週', 並べ = '新しい', 開 = {}, 打つ = false, 前 = 0, 状 = '', 書き中 = false;
    if (!document.getElementById('sk-形')) {
      var st = 要('style'); st.id = 'sk-形';
      st.textContent = '.sk-札{border:1px solid var(--枠);border-radius:var(--角);background:var(--面);color:var(--文字);padding:12px 14px;margin:0 0 10px;min-width:0}.sk-札 h3{margin:0 0 6px;font-size:15px}.sk-大{font-size:34px;font-weight:700;line-height:1.2;font-variant-numeric:tabular-nums}.sk-添え書き{font-size:13px;line-height:1.6;margin:4px 0 0;opacity:.82}' +
        '.sk-棒{display:flex;height:12px;border-radius:6px;overflow:hidden;background:var(--枠);margin:8px 0 4px}.sk-棒>i{display:block;height:100%;background:var(--差し色)}.sk-棒>i+i{opacity:.55}.sk-棒>i+i+i{opacity:.25}.sk-棒[data-細]{height:7px;margin:6px 0 2px}.sk-割{display:flex;flex-wrap:wrap;gap:2px 14px;font-size:14px}.sk-割>span::before{content:"";display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px;background:var(--差し色)}.sk-割>span:nth-child(2)::before{opacity:.55}.sk-割>span:nth-child(3)::before{opacity:.25}' +
        '.sk-組{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:0 0 10px}.sk-組>.sk-札{margin:0}.sk-組 .sk-大{font-size:25px}@media(min-width:620px){.sk-組{grid-template-columns:repeat(4,minmax(0,1fr))}}' +
        '.sk-押{display:block;width:100%;text-align:left;font:inherit;color:inherit;background:none;border:0;padding:0;margin:0;min-height:44px;cursor:pointer}.sk-行の題{display:block;font-size:15px;line-height:1.5;font-weight:600;overflow-wrap:anywhere}.sk-行の数{display:flex;flex-wrap:wrap;gap:2px 14px;font-size:14px;margin-top:3px;font-variant-numeric:tabular-nums}.sk-詳{display:grid;grid-template-columns:auto 1fr;gap:3px 14px;margin:8px 0 0;padding-top:8px;border-top:1px solid var(--枠);font-size:14px;line-height:1.55}.sk-詳>span:nth-child(odd){opacity:.8}' +
        '.sk-欄{display:block;font-size:14px;margin:0 0 8px}.sk-欄>input{display:block;box-sizing:border-box;width:100%;min-height:44px;font:inherit;font-size:16px;padding:6px 10px;margin-top:3px;border:1px solid var(--枠);border-radius:var(--角);background:var(--面);color:var(--文字)}.sk-三{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.sk-頭{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:14px 0 8px}.sk-頭>h3{margin:0;font-size:16px}';
      document.head.appendChild(st);
    }
    function 円(v) { return 数か(v) ? '$' + (v >= 100 ? 形.数(v) : (Math.round(v * 10) / 10)) : '—'; }
    function 分(v) { return 形.割合(数か(v) ? v / 100 : null); }
    function 時(ms) { if (!ms) return '—'; var d = new Date(ms); return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + d.getHours() + ':' + ('0' + d.getMinutes()).slice(-2); }
    function 棒(親, 割, 細) { var b = 要('div', 'sk-棒', 親); if (細) b.setAttribute('data-細', ''); b.setAttribute('aria-hidden', 'true'); 割.forEach(function (v) { 要('i', '', b).style.width = Math.max(0, Math.min(100, v)) + '%'; }); }
    function 割の字(親, 割) { var d = 要('div', 'sk-割', 親); 割.forEach(function (v, i) { 要('span', '', d, 割の名[i] + ' ' + 分(v)); }); }
    function 札(親, 名, 大, 小) { var c = 要('div', 'sk-札', 親); 要('h3', '', c, 名); 要('div', 'sk-大', c, 大); if (小) 要('div', 'sk-添え書き', c, 小); return c; }
    function 外の字(o) { if (!o) return '頼んでいない'; var 済 = (o.そのまま || 0) + (o.直した || 0) + (o.使わず || 0); return o.頼 + '回' + (済 ? '・そのまま使えた ' + (o.そのまま || 0) + '回' : ''); }

    function 描く() {
      台.textContent = ''; var a = 計る(元, 雲, 期, 並べ);
      if (!元) { 部.空(台, 状 || 'まだ数が届いていないよ。パソコンで仕事が1つ済むと ここに並ぶよ'); if (状) 部.ボタン(台, { 絵: '🔄', 字: 'もう一度', 押す: 読む }); }
      else if (状) 要('div', 'sk-添え書き', 台, 状);
      if (a.週) { var w = 札(台, '週の枠', 分(a.週.使), (a.週.戻 && a.週.戻 <= Date.now() ? 時(a.週.戻) + ' に戻った。次の仕事が済むと 新しい数になるよ' : 時(a.週.戻) + ' に戻る') + '・' + 時(a.週.測) + ' に測った数'); var b = 要('div', 'sk-棒'); 要('i', '', b).style.width = Math.min(100, a.週.使) + '%'; w.insertBefore(b, w.lastChild); }
      if (元) 部.札たち(台, [{ 名: '今週' }, { 名: '全部' }], function (n) { if (n !== 期) { 期 = n; 描く(); } }, { 選び: true }).光らせる(期);
      if (a.合) {
        var c = 要('div', 'sk-札', 台); 要('h3', '', c, 'どこに使ったか（話す係）'); 棒(c, a.合.割); 割の字(c, a.合.割);
        var g = 要('div', 'sk-組', 台); 札(g, '話す係', 円(a.合.ドル), '仕事 ' + 形.数(a.合.数) + 'こ'); 札(g, '作業係', 円(a.合.係), 'パソコンの中の係'); 札(g, 'クラウドの係', a.雲.ドル == null && a.雲.重 != null ? 形.数(a.雲.重 * 1e4, true) : 円(a.雲.ドル), a.雲.数 ? '打ちこんだ ' + a.雲.数 + 'こ' : 'まだ入れていない'); 札(g, '試しの割合', 分(a.合.試), '話す係の分のうち');
        要('div', 'sk-添え書き', 台, 'ドルは定価での目安。けんじが払う額ではないよ');
      }
      if (元 && a.外) {
        var o = a.外, h = 要('div', 'sk-札', 台); 要('h3', '', h, '外の係（ひなた）'); var t = 要('div', 'sk-詳', h); t.style.border = '0'; t.style.margin = t.style.padding = '0';
        [['頼んだ', 形.数(o.頼) + '回' + (o.だめ ? '（だめ ' + o.だめ + '）' : '')], ['そのまま使えた', o.そのまま + '回' + (o.直した || o.使わず ? '（直した ' + o.直した + '・使わず ' + o.使わず + '）' : '') + (o.まだ ? '・印なし ' + o.まだ : '')],
          ['通った道', Object.keys(o.路 || {}).map(function (k) { return k + ' ' + o.路[k]; }).join('・') || '—'], ['週の枠', a.外の枠 ? (a.外の枠.戻 && a.外の枠.戻 <= Date.now() ? '戻った' : 分(a.外の枠.使)) + '（' + 時(a.外の枠.測) + ' に測った）' : 'まだ測っていない']].forEach(function (r) { 要('span', '', t, r[0]); 要('span', '', t, r[1]); });
        要('div', 'sk-添え書き', h, '週の枠は、ひなたがパソコンで仕事を終えた時だけ測るよ。仕事が無い間と、無料の口を使った時は動かないよ');
      }
      var 頭 = 要('div', 'sk-頭', 台); 要('h3', '', 頭, '仕事ごと'); 部.ボタン(頭, { 絵: '＋', 字: 'クラウドの分', 形: '小', 押す: function () { 打つ = !打つ; 描く(); if (打つ) { var i = 台.querySelector('.sk-欄>input'); if (i) i.focus(); } } });
      if (打つ) 入れ口(台);
      if (a.行.length > 1) 部.札たち(台, [{ 名: '新しい' }, { 名: '高い' }], function (n) { if (n !== 並べ) { 並べ = n; 描く(); } }, { 選び: true }).光らせる(並べ);
      a.行.forEach(function (r) { 仕事(台, r); }); if (元 && !a.行.length) 部.空(台, 'この間に済んだ仕事は まだ無いよ');
    }
    function 仕事(親, r) {
      var k = r.場 + (r.番 || r.id), 箱 = 要('div', 'sk-札 sk-行', 親), b = 要('button', 'sk-押', 箱); b.type = 'button'; b.setAttribute('aria-expanded', String(!!開[k])); b.onclick = function () { 開[k] = !開[k]; var 新 = 仕事(親, r); 親.insertBefore(新, 箱); 親.removeChild(箱); 新.firstChild.focus(); };
      要('span', 'sk-行の題', b, r.題); var n = 要('span', 'sk-行の数', b); 要('span', '', n, 時(r.終).split(' ')[0]); 要('b', '', n, 数か(r.ドル) ? 円(r.ドル) : 数か(r.重) ? '重さ ' + 形.数(r.重 * 1e4, true) : '—'); 要('span', '', n, '試し ' + 分(r.試)); if (r.週) 要('span', '', n, '週 ' + r.週[0] + '→' + r.週[1] + '%'); if (r.場 === 'クラウド') 要('span', '', n, '☁ クラウド');
      if (r.割) 棒(b, r.割, true); if (!開[k]) return 箱;
      if (r.割) 割の字(箱, r.割); var t = 要('div', 'sk-詳', 箱), 足 = function (名, 字) { 要('span', '', t, 名); 要('span', '', t, 字); };
      if (r.場 === 'クラウド') { 足('係', 'クラウド（打ちこんだ数）'); if (数か(r.重)) 足('重さ', 形.数(r.重 * 1e4, true)); 足('入れた日', 時(r.終)); 部.ボタン(箱, { 絵: '✖', 字: '表から外す', 形: '小', 押す: function () { 雲を書く(function (列) { return 列.map(function (x) { return x.id === r.id ? Object.assign({}, x, { 外した: true }) : x; }); }, '表から外したよ'); } }); return 箱; }
      足('番号', '頼み' + r.番); 足('話す係', 円(r.話)); 足('作業係', 円(r.係)); 足('手の数', 形.数(r.手)); 足('まとめ直し', r.圧 ? r.圧 + '回（' + 形.数(r.実線, true) + 'で起きた）' : 'なし'); 足('決めた線', r.設線 ? 形.数(r.設線, true) : '記録なし'); 足('外の係', 外の字(r.外)); 足('けんじに回した', r.実 == null ? '記録なし' : r.実 + 'つ'); 足('モデル', r.型);
      return 箱;
    }
    function 入れ口(親) {
      var c = 要('div', 'sk-札', 親), 値 = {}, 欄 = function (親, 鍵, 名, 数の) { var l = 要('label', 'sk-欄', 親, 名), i = 要('input', '', l); if (数の) i.inputMode = 'decimal'; i.autocomplete = 'off'; i.oninput = function () { 値[鍵] = i.value; }; };
      欄(c, '題', '仕事の題'); var g = 要('div', 'sk-三', c); 欄(g, 'ドル', 'ドル', 1); 欄(g, '重', '重さ（万）', 1); 欄(g, '試', '試し %', 1); var h = 要('div', 'sk-三', c); 欄(h, '初', '初めて %', 1); 欄(h, '返', '読み返し %', 1); 欄(h, '書', '書く %', 1);
      要('div', 'sk-添え書き', c, '題と、ドルか重さがあれば入るよ。分からない所は空のままで'); var 言 = 要('div', 'sk-添え書き', c, ''); 言.setAttribute('role', 'status');
      部.ボタン(c, { 絵: '✔', 字: '表に入れる', 形: '送る', 押す: function () { var r = 雲の行(値, Date.now()); if (r.わけ) { 言.textContent = r.わけ; return; } 雲を書く(function (列) { return 列.concat([r.行]); }, '表に入れたよ', function (e) { 言.textContent = e; }); } });
    }
    // 書く前に いちばん新しい列を読み直す（別の端末で足した行を消さない）
    function 雲を書く(変え, 済, だめ) {
      if (書き中) return; 書き中 = true; var 新; 道具.口.門の帳({ 共: { 読む: [雲の鍵] } }).then(function (r) { if (!r || !r.値) throw r; var v = r.値[雲の鍵]; 新 = 変え(v && v.値 && v.値.行々 || []).slice(-150); var 書 = {}; 書[雲の鍵] = { 値: { 行々: 新 }, 時: Math.max(Date.now(), (v && +v.時 || 0) + 1) }; return 道具.口.門の帳({ 共: { 書く: 書, 読む: [雲の鍵] } }); })
        .then(function (r) { var v = r && r.値 && r.値[雲の鍵]; if (!v || JSON.stringify(v.値.行々) !== JSON.stringify(新)) throw r; 書き中 = false; 雲 = 新; 道具.しまう.書く('雲', 雲); 打つ = false; 描く(); 道具.知らせ.出す(済); }, function () { throw 0; }).catch(function () { 書き中 = false; var t = '入れられなかったよ。電波を見て、もう一度押してね'; if (だめ) だめ(t); else 道具.知らせ.出す(t); });
    }
    function 読む() {
      if (!道具.口.門の帳) { 状 = 'この宿は門につながっていないよ'; 描く(); return Promise.resolve(); } 前 = Date.now();
      return 道具.口.門の帳({ 共: { 読む: [鍵, 雲の鍵] } }).then(function (r) { if (!r || !r.値) throw r; var m = r.値[鍵], k = r.値[雲の鍵]; if (m && m.値 && m.値.形 === '試験場1') { 元 = m.値; 道具.しまう.書く('元', 元); } if (k && k.値) { 雲 = k.値.行々 || []; 道具.しまう.書く('雲', 雲); } 状 = ''; if (!打つ) 描く(); }).catch(function () { 前 = 0; 状 = 元 ? '今は読めなかったよ。前に見た数を出しているよ' : '読めなかったよ'; if (!打つ) 描く(); });
    }
    return { 見えた: function () { if (!台.firstChild) 描く(); if (Date.now() - 前 > 60000) 読む(); } };
  }
  var 物 = { 計る: 計る, 雲の行: 雲の行, 作る: 作る }; if (typeof module === 'object' && module.exports) module.exports = 物; else 根.試験場の中 = 物;
})(typeof window === 'object' ? window : this);
