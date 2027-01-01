// 版2（01-02）: ↩ 戻す・↪ やり直す（文・目線・4コマ・絵を いっしょに1つずつ。続けて打った字は1つにまとめる。出した後は空から）
// 発信の ✍ 書く（版1）2026-12-28 セツナ。塊/発信_中.js が、札を初めて開いた時に読む
// けんじ「発信からツイート作れるようにできないかな」「完全手動でも出せるようにしてね」
//  ・芯は手動: 文（字か声）＋絵（4枚まで）＋4コマ（せりふを自分で書ける）→ 確かめの面（全文・絵・出す先）→ すぐ出す／列に並べる／下書きに置く。ここまで AI は使わない
//  ・🎲 案と 🎞 せりふの下書き は、押した時だけ無料のAIに頼む。だめでも、書いた文はそのまま出せる
//  ・出すのは門（yado-kaku.js）だけ。確かめの面で見えている物を そのまま送り、門がもう一度くらべる。鍵は1つの文に1つ（二度押し・電波切れでも 二重に出ない）
//  借 = { 道具, 要, 部, 頼む(d), わけ字(e), 重さ(文), 日(ms), 読む(), 移る(札の名), 口は('X') }
window.発信の書く = function (借) {
  var 要 = 借.要, 部 = 借.部, 道具 = 借.道具, 蔵 = 道具.しまう, 上限 = 280;
  var 主 = 'うちの人間', 子々 = ['愛莉', '奈央', 'ミスト', 'ヒナタ', 'セツナ'], 表情々 = ['わらう', 'にこ', 'にやり', 'ウインク', 'あっかんべー', '高笑い', '鼻で笑う', '悪だくみ', 'ジト目', 'いーっ', 'おこる', 'おどろく', 'きょとん', 'こまる', 'かんがえる', 'てれる', 'なく', 'ねむい'];
  function 鍵を作る() { return window.crypto && crypto.randomUUID ? crypto.randomUUID() : 'k' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12); }
  function 新() { return { 文: '', 目: '', 漫: null, 前: null, 鍵: 鍵を作る() }; }
  var 今 = 蔵.読む('その場', null) || 新(), 写 = [], 漫絵 = null, 案 = null, しまい針 = 0, 忙 = false, 欄 = null, 声 = null, 台 = null, 所 = {};
  if (!今.鍵) 今.鍵 = 鍵を作る();
  function しまう(打) { 覚える(打); clearTimeout(しまい針); しまい針 = setTimeout(function () { 蔵.書く('その場', 今.文 || 今.漫 ? 今 : null); }, 300); }
  function 知(t) { 道具.知らせ.出す(t); }
  // ---------- ↩ ↪ 変わるたび、変わる前の形を積む。打 = 打っている欄の名（同じ欄を続けて打つ間は1つ）。絵は字が長いので 参照のまま持つ
  var 前々 = [], 先々 = [], 元形 = 形(), 打時 = 0, 打始 = 0, 打欄 = '';
  function 形() { return { 字: JSON.stringify([今.文, 今.目, 今.漫, 今.前]), 写: 写.slice() }; }
  function 覚える(打) {
    var f = 形(), t = Date.now(); if (f.字 === 元形.字 && f.写.length === 元形.写.length && f.写.every(function (w, i) { return w === 元形.写[i]; })) return;
    if (!(打 && 打 === 打欄 && t - 打時 < 800 && t - 打始 < 5000 && 前々.length)) { 前々.push(元形); if (前々.length > 60) 前々.shift(); 打始 = t; }
    打時 = t; 打欄 = 打 || ''; 先々 = []; 元形 = f; 歩の灯();
  }
  function 歩の灯() { if (!所.歩) return; 所.歩[0].disabled = 忙 || !前々.length; 所.歩[1].disabled = 忙 || !先々.length; }
  function 歩(向) {
    if (忙) return; if (声) 声.捨てる(); 今.文 = 欄.value; 覚える(); var 出 = 向 < 0 ? 前々 : 先々, f = 出.pop(); if (!f) return 歩の灯(); (向 < 0 ? 先々 : 前々).push(元形); 元形 = f; 打欄 = '';
    var 漫前 = JSON.stringify(今.漫), a = JSON.parse(f.字); 今.文 = a[0]; 今.目 = a[1]; 今.漫 = a[2]; 今.前 = a[3]; 写 = f.写.slice(); 欄.value = 今.文; しまう(); 写の段(); if (JSON.stringify(今.漫) !== 漫前) 漫の段(); 数える();
  }
  if (!document.getElementById('hw-形')) {
    var st = 要('style'); st.id = 'hw-形';
    st.textContent = '.hw-帯{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0 0}.hw .hw-帯>button{min-height:44px}.hw-帯>b{margin:0 24px 0 auto;font-size:15px;font-variant-numeric:tabular-nums}.hw-帯>b[data-過]{color:var(--危ない)}.hw textarea.hw-文{min-height:9.5em;line-height:1.7;resize:vertical}' +
      '.hw-写々{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 0}.hw-写々:empty{display:none}.hw-写{position:relative;width:92px;height:92px;border:1px solid var(--枠);border-radius:8px;overflow:hidden}.hw-写 img{width:100%;height:100%;object-fit:cover;display:block}.hw-写 button{position:absolute;top:0;right:0;width:44px;height:44px;border:0;background:none;color:#fff;font-size:18px;text-shadow:0 0 4px #000,0 0 4px #000}' +
      '.hw-出す{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:14px 0 0}.hw-出す>.部-ボ{min-height:52px;justify-content:center}.hw-出す>.hw-広{grid-column:1/-1}.hw-漫 canvas{display:block;width:min(100%,250px);margin:0 auto 10px;border:1px solid var(--枠);border-radius:6px}.hw-コ{border-top:1px solid var(--枠);padding:10px 0}.hw-コ>b{display:block;margin:0 0 6px}' +
      '.hw-言{display:grid;grid-template-columns:1fr 1fr 44px;gap:6px;margin:0 0 8px}.hw-言 textarea{grid-column:1/-1;min-height:3.2em}.hw .hw-言 select{width:100%;min-width:0;min-height:44px}.hw-言 button{border:1px solid var(--枠);border-radius:8px;background:var(--面);color:var(--文字);min-height:44px}' +
      '.hw-選{display:block;width:100%;text-align:left;padding:10px 12px;margin:0 0 8px;min-height:48px;border:1px solid var(--枠);border-radius:var(--角);background:var(--面);color:var(--文字);font-size:15px}.hw-選[aria-pressed=true]{border:2px solid var(--差し色);font-weight:700}.hw-済{font-size:17px;font-weight:700;margin:0 0 6px}.hw [data-隠]{display:none!important}';
    document.head.appendChild(st);
  }
  // ---------- 4コマ: 自分で書いた せりふ → 場面 → 絵。人と吹き出しの場所は よこ漫画.起こす が決める（細かい場所は、下書きに置いて「直す」で動かせる）
  function 白紙() { return { 題: '', コマ: [0, 1, 2, 3].map(function (i) { return { せりふ: i % 2 ? [{ だれ: '愛莉', 表情: 'にこ', 言葉: '' }] : [{ だれ: 主, 言葉: '' }, { だれ: '愛莉', 表情: 'にこ', 言葉: '' }] }; }) }; }
  function 起こす元(m) {
    return { 題: m.題 || 'うちのAI', 作り話: true, コマ: m.コマ.map(function (k) { var 出 = [], 言 = []; k.せりふ.forEach(function (r) { var t = String(r.言葉 || '').trim(); if (t) 言.push(r.だれ === 主 ? { だれ: 主, 言葉: t } : { だれ: r.だれ, 言葉: t, 表情: r.表情 || 'にこ' }); else if (r.だれ !== 主) 出.push({ だれ: r.だれ, 表情: r.表情 || 'にこ' }); }); 言 = 言.slice(0, 4); return { せりふ: 言, 出る: 出.filter(function (q) { return !言.some(function (r) { return r.だれ === q.だれ; }); }) }; }) };
  }
  var 描番 = 0, 描針 = 0; function 漫を描く(待) {
    clearTimeout(描針); 漫絵 = null; if (!今.漫 || !所.漫板) return; var 番 = ++描番; 描針 = setTimeout(function () {
      var 元 = 起こす元(今.漫); window.四コマを用意(JSON.stringify(元)).then(function (四) {
        if (番 !== 描番) return; var b; try { b = window.よこ漫画.起こす(元); } catch (e) { 所.漫様.textContent = String(e.message || e).replace(/（だまって.*$/, '。だれか1人、AIを入れてね'); return; }
        var c = document.createElement('canvas'); return 四.場面を描く(c, b).then(function () { if (番 !== 描番) return; 所.漫板.width = c.width; 所.漫板.height = c.height; 所.漫板.getContext('2d').drawImage(c, 0, 0); 漫絵 = { 場面: b, 絵: { e: c.toDataURL('image/jpeg', 0.88), 替: 四.替わりの字(b), 版: 四.版 } }; var 気 = window.場面の形.見る(b); 所.漫様.textContent = 気.length ? '気になる所: ' + 気.join('・') : ''; });
      }).then(null, function (e) { if (番 === 描番) 所.漫様.textContent = e && e.わけ || '絵を描けなかったよ。電波を見て、もう一度さわってね'; try { console.warn('[発信] ✍ 4コマ', e); } catch (x) { } });
    }, 待 || 0);
  }
  function 漫の段() {
    var 箱 = 所.漫; 箱.textContent = ''; 所.漫板 = null; if (!今.漫) { 描番++; 漫絵 = null; return; } var c = 要('div', 'hs-札 hw-漫', 箱), m = 今.漫, h = 要('div', 'hs-頭', c); 要('b', '', h, '🎞 4コマ'); 要('span', '', h, '絵は宿が描くよ');
    所.漫板 = 要('canvas', '', c); 所.漫板.setAttribute('role', 'img'); 所.漫板.setAttribute('aria-label', '4コマの見本'); 所.漫板.width = 1080; 所.漫板.height = 700; 所.漫様 = 要('div', 'hs-小', c, '絵を描いているよ…');
    var 題 = 部.欄(c, { 字: '題', 値: m.題, 印: 'うちのAI' }); 題.maxLength = 20; 題.oninput = function () { m.題 = 題.value; しまう('題'); 漫を描く(700); };
    m.コマ.forEach(function (k, i) {
      var d = 要('div', 'hw-コ', c); 要('b', '', d, (i + 1) + 'コマ目'); k.せりふ.forEach(function (r, n) {
        var g = 要('div', 'hw-言', d), 誰 = 要('select', '', g), 顔 = 要('select', '', g), 消 = 要('button', '', g, '✕'), t = 要('textarea', '部-欄の中', g); 誰.setAttribute('aria-label', (i + 1) + 'コマ目の話す人'); 顔.setAttribute('aria-label', '表情'); 消.type = 'button'; 消.setAttribute('aria-label', 'このせりふを消す'); [主].concat(子々).forEach(function (x) { var o = 要('option', '', 誰, x); o.value = x; }); 誰.value = r.だれ; 表情々.forEach(function (x) { var o = 要('option', '', 顔, x); o.value = x; }); 顔.value = r.表情 || 'にこ'; 顔.disabled = r.だれ === 主; t.value = r.言葉; t.rows = 2; t.maxLength = 30; t.placeholder = r.だれ === 主 ? '声だけ（絵には出ない）' : 'せりふ。空なら だまって立つよ'; t.setAttribute('aria-label', 'せりふ');
        誰.onchange = function () { r.だれ = 誰.value; if (r.だれ !== 主 && !r.表情) r.表情 = 'にこ'; しまう(); 漫の段(); }; 顔.onchange = function () { r.表情 = 顔.value; しまう(); 漫を描く(); }; t.oninput = function () { r.言葉 = t.value; しまう('言' + i + '-' + n); 漫を描く(700); }; 消.onclick = function () { k.せりふ.splice(n, 1); しまう(); 漫の段(); };
      });
      if (k.せりふ.length < 3) 部.ボタン(d, { 絵: '➕', 字: 'せりふ', 形: '小', 押す: function () { k.せりふ.push({ だれ: '愛莉', 表情: 'にこ', 言葉: '' }); しまう(); 漫の段(); } });
    });
    部.ボタン(要('div', 'hs-押す', c), { 絵: '🗑', 字: '4コマを外す', 形: '小', 押す: function () { 今.漫 = null; しまう(); 漫の段(); 数える(); } }); 漫を描く();
  }
  // ---------- 絵
  function 写の段() { 所.写.textContent = ''; 写.forEach(function (w, i) { var b = 要('div', 'hw-写', 所.写), m = 要('img', '', b), x = 要('button', '', b, '✕'); m.src = w.e; m.alt = (i + 1) + '枚目'; if (w.元) { m.title = '押すと開いて直せるよ'; m.style.cursor = 'pointer'; m.onclick = function () { 元を開く(w); }; } x.type = 'button'; x.setAttribute('aria-label', (i + 1) + '枚目を外す'); x.onclick = function () { 写.splice(i, 1); 覚える(); 写の段(); 数える(); }; }); }
  function 空き() { return 4 - 写.length - (今.漫 ? 1 : 0); }
  // 📥 棚から付けた絵は 元の鍵を覚える。押すと開き、直して戻ると 直した形に差しかえる（門にためた後の下書きは そのまま）
  function 元の品(w) { return window.作業場の棚を出す().then(function (棚) { var x = 棚.みな().filter(function (y) { return y.鍵 === w.元; })[0]; if (!x) throw { わけ: '元の作品が見つからないよ' }; return { 棚: 棚, 品: x }; }); }
  function 元を開く(w) { 元の品(w).then(function (q) { 道具.掲示板.出す(道具.合図.作業場を開く, { 品: q.品.鍵 }); 知('直して戻ると、ここの絵も替わるよ'); }).then(null, function (e) { 知(e && e.わけ || '開けなかったよ'); }); }
  function 見直す() {
    var 見 = 写.filter(function (w) { return w.元; }); if (!見.length) return Promise.resolve(0); var 覚え = {}, 替 = 0;
    return 後読み係.読む('塊/作業場の絵.js', '作業場の絵').then(function (絵) { return 見.reduce(function (p, w) { return p.then(function () { return 覚え[w.元] || (覚え[w.元] = 元の品(w).then(function (q) { return q.棚.物に(q.品); })); }).then(function (物) { var b = 物.絵[w.番]; return b && 絵.写に(b); }).then(function (n) { var i = 写.indexOf(w); if (!n || i < 0 || n.印 === w.印) return; n.元 = w.元; n.番 = w.番; 写[i] = n; 替++; }).then(null, function () { }); }, Promise.resolve()); }).then(function () { if (替) { 元形 = 形(); 写の段(); 数える(); 知('直した形に替えたよ'); } return 替; });
  }
  function 絵を足す(列, 鍵々) { // 縮め方は 作業場の絵 の 写に（Xの投稿の画像はどこからでも同じ形）
    列 = [].slice.call(列 || []).filter(function (f) { return !/^video|^audio/.test(f.type || ''); }); if (!列.length) return; if (空き() <= 0) return 知('X は 1つの投稿に4枚までだよ（4コマも1枚）'); if (列.length > 空き()) 知('4枚までだから、先の' + 空き() + '枚だけ付けたよ'); 列 = 列.slice(0, 空き());
    return 後読み係.読む('塊/作業場の絵.js', '作業場の絵').then(function (絵) { return 列.reduce(function (p, f, i) { return p.then(function () { return 絵.写に(f).then(function (w) { if (鍵々 && 鍵々[i]) { w.元 = 鍵々[i]; w.番 = 鍵々.slice(0, i).filter(function (k) { return k === 鍵々[i]; }).length; } if (!写.some(function (q) { return q.印 === w.印; }) && 空き() > 0) 写.push(w); 写の段(); 数える(); }); }); }, Promise.resolve()); }).then(function () { 覚える(); }, function (e) { 覚える(); throw e; }).then(null, function (e) { 知(借.わけ字(e) || '画像を読めなかったよ'); });
  }
  // ---------- 字の数
  function 数える() { if (!所.数) return; var 残 = Math.floor((上限 - 借.重さ(欄.value.trim())) / 2), 過 = 残 < 0; 所.数.textContent = 過 ? -残 + '字 多い' : 'あと ' + 残 + '字'; if (過) 所.数.setAttribute('data-過', ''); else 所.数.removeAttribute('data-過'); var 無 = !欄.value.trim() || 過; 所.押々.forEach(function (b) { b.disabled = 無 || 忙; }); 所.案々.forEach(function (b) { b.disabled = 欄.value.trim().length < 4 || 忙; }); 所.戻.hidden = 今.前 == null; 歩の灯(); }
  function 文を(t) { 欄.value = t; 今.文 = t; しまう(); 数える(); }
  // ---------- 案（頼んだ時だけ AI）
  function 案を頼む(形) {
    if (忙) return; 忙 = true; 数える(); 所.案.textContent = ''; var 様 = 部.様子(所.案, 形 ? 'せりふを書いているよ…（1分くらいまで）' : '案を書いているよ…（1分くらいまで）');
    声を待つ().then(function () { return 借.頼む({ 案: { 文: 欄.value.trim(), 形: 形 || '' } }); }).then(function (r) { 忙 = false; 様.remove(); if (r.漫画) { 今.漫 = { 題: r.漫画.題, コマ: r.漫画.コマ }; if (r.漫画.文) { 今.前 = 欄.value; 文を(r.漫画.文); } しまう(); 漫の段(); 数える(); 知('4コマの下書きができたよ。せりふは自由に直してね'); 所.漫.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); return; } 案 = r.案; 案の段(); 数える(); }, function (e) { 忙 = false; 所.案.textContent = ''; 要('div', 'hs-気', 所.案, 借.わけ字(e)); 数える(); });
  }
  function 案の段() { 所.案.textContent = ''; (案 || []).forEach(function (x) { var c = 要('div', 'hs-札', 所.案); 要('span', 'hs-印', 要('div', 'hs-頭', c), x.目 === '人間' ? '👤 自分の目線' : x.目 === '短く' ? '✂ ひとことで' : '🤖 AIの目線' + (x.だれ ? '（' + x.だれ + '）' : '')); 要('p', 'hs-文', c, x.文); (x.気 || []).forEach(function (t) { 要('div', 'hs-気', c, '気になる所: ' + t); }); 部.ボタン(要('div', 'hs-押す', c), { 絵: '👆', 字: 'これを使う', 形: '小', 押す: function () { if (今.前 == null) 今.前 = 欄.value; 今.目 = x.目; 文を(x.文); 知('上に入れたよ。このまま直せるよ'); 欄.scrollIntoView({ block: 'center', behavior: 'smooth' }); } }); }); }
  function 声を待つ() { return Promise.resolve(声 && 声.待つ ? 声.待つ(8000) : null).then(function () { 今.文 = 欄.value; }, function () { 今.文 = 欄.value; }); }
  // ---------- 確かめ → 出す
  function 荷(する) { var o = { 鍵: 今.鍵, する: する, 文: 欄.value.trim(), 写: 写.map(function (w) { return { e: w.e }; }), 目: 今.目 }; if (今.漫 && 漫絵) { o.場面 = 漫絵.場面; o.絵 = 漫絵.絵; } return o; }
  function 確かめる(道) { // 道 = 'すぐ' | '並べる' | '下書き'
    if (忙) return; 忙 = true; 数える(); 声を待つ().then(function () {
      if (!欄.value.trim()) throw { わけ: '文がまだ空だよ' }; if (今.漫 && !漫絵) throw { わけ: '4コマの絵がまだできていないよ。少し待って、もう一度押してね' }; var o = 荷('見る'); return 借.頼む({ その場: o }).then(function (r) { 忙 = false; 数える(); if (道 === '下書き') return 送る(o, r, '下書き', {}, null); 面へ(o, r, 道); });
    }).then(null, function (e) { 忙 = false; 数える(); 知(借.わけ字(e)); });
  }
  function 面を替える(確か) { [所.書, 所.確].forEach(function (e, i) { if ((i === 1) === 確か) e.removeAttribute('data-隠'); else e.setAttribute('data-隠', ''); }); try { 台.scrollIntoView({ block: 'start' }); } catch (e) { } }
  function 面へ(o, r, 道) {
    var 箱 = 所.確; 箱.textContent = ''; 面を替える(true); var c = 要('div', 'hs-札', 箱), h = 要('div', 'hs-頭', c); 要('b', '', h, 'この内容で出すよ'); 要('span', 'hs-印 hs-先', h, r.口 ? 'X @' + r.口.名 : 'X（まだつながっていない）');
    要('p', 'hs-文', c, r.中.文); (o.絵 ? [o.絵] : []).concat(o.写).forEach(function (w, i) { var m = 要('img', 'hs-写', c); m.src = w.e; m.alt = w.替 || (i + 1) + '枚目'; }); 要('div', 'hs-数', c, 'あと ' + Math.floor((上限 - 借.重さ(r.中.文)) / 2) + '字'); (r.気 || []).forEach(function (t) { 要('div', 'hs-気', c, '気になる所: ' + t); });
    var だめ = !r.口 ? (r.異常 || 'まだ X につながっていないよ') + '。📣 発信 の ⋯ → ⚙ 決め の「つなぐ」で つなぐと出せるよ' : r.止 ? '全部止めているよ。📣 発信 の ⋯ → ⚙ 決め から動かすと出せるよ' : 道 === '並べる' && !r.次 ? '出す時間がまだないよ（📣 発信 の ⋯ → ⚙ 決め）' : '', 先頭 = true, b;
    if (だめ) 要('div', 'hs-気', 箱, だめ);
    if (道 === '並べる' && !だめ && r.並び) { var 選々 = [[true, '次の時間に出す　' + 借.日(r.次), 'もう並んでいる分は、1つずつ後ろへずれるよ'], [false, 'いちばん後ろに並べる　' + (r.後ろ ? 借.日(r.後ろ) : 'まだ先'), '']].map(function (x) { var e = 要('button', 'hw-選', 箱, x[1]); e.type = 'button'; if (x[2]) 要('div', 'hs-小', e, x[2]); e.onclick = function () { 先頭 = x[0]; 塗る(); }; return [e, x[0]]; }); var 塗る = function () { 選々.forEach(function (x) { x[0].setAttribute('aria-pressed', String(x[1] === 先頭)); }); if (b) b.querySelector('.部-ボの字').textContent = 名(); }; }
    function 名() { return 道 === 'すぐ' ? '今すぐ @' + (r.口 ? r.口.名 : '') + ' に出す' : (先頭 ? 借.日(r.次) : r.後ろ ? 借.日(r.後ろ) : '後ろ') + ' に @' + (r.口 ? r.口.名 : '') + ' へ出す'; }
    var g = 要('div', 'hw-出す', 箱); b = 部.ボタン(g, { 絵: 道 === 'すぐ' ? '🚀' : '⏰', 字: 名(), 形: '送る', 押す: function () { 送る(o, r, 道, { 先頭: 先頭 }, b); } }); b.classList.add('hw-広'); b.disabled = !!だめ; if (塗る) 塗る();
    部.ボタン(g, { 字: '‹ もどって直す', 押す: function () { 面を替える(false); } }).classList.add('hw-広');
  }
  function 送る(o, r, 道, 足, b) {
    if (忙) return; 忙 = true; if (b) b.disabled = true; if (道 === 'すぐ') 知('X に渡しているよ…'); return 借.頼む({ その場: Object.assign({}, o, 足, { する: 道, 中: r.中, 口: r.口 ? r.口.id : '' }) }).then(function (a) {
      忙 = false; var 状 = a.状, t = 状 === '要確かめ' ? ['出たかどうか、はっきりしなかったよ', 'もう一度は押さないでね。X を見て、📣 発信 の ⏰ 並び で「出ていた／出ていなかった」を教えてね'] : 状 === '下書き' ? ['下書きに置いたよ', '📣 発信 の「今週の分」のいちばん上にあるよ。絵や4コマの細かい直しは、そこの「直す」でできるの'] : 状 === '並び' ? ['並べたよ', '📣 発信 の ⏰ 並び で、いつ出るか見られるよ。やめる時もそこで'] : /渡し中|渡した/.test(状) ? ['X に渡したよ', (a.出る ? 借.日(a.出る) + ' ごろに出るよ。' : '') + '出たら 📣 発信 の ⏰ 並び に「出たもの」として載るよ'] : 状 === '出た' ? ['もう X に出ているよ', '📣 発信 の ⏰ 並び の「出たもの」から見られるよ'] : ['受けとったよ', '📣 発信 の ⏰ 並び を見てね'];
      今 = 新(); 写 = []; 漫絵 = null; 案 = null; 前々 = []; 先々 = []; 元形 = 形(); 蔵.書く('その場', null); 描く(台.parentNode, t, 状 === '下書き' ? '今週' : '並び'); 借.読む();
    }, function (e) { 忙 = false; if (b) b.disabled = false; 知(借.わけ字(e)); });
  }
  function 描く(親, 済, 先) {
    if (済) setTimeout(function () { try { 台.scrollIntoView({ block: 'center' }); 台.firstChild.scrollIntoView({ block: 'center' }); } catch (e) { } }, 60);
    if (声 && 声.捨てる) try { 声.捨てる(); } catch (e) { } 声 = null; 親.textContent = ''; 台 = 要('div', 'hw', 親); 所 = { 押々: [], 案々: [] };
    if (済) { var s = 要('div', 'hs-札', 台); 要('p', 'hw-済', s, '✅ ' + 済[0]); 要('div', '', s, 済[1]); 部.ボタン(要('div', 'hs-押す', s), { 字: 先 === '今週' ? '📣 今週の分を見る' : '📣 並びを見る', 形: '小', 押す: function () { 借.移る(先); } }); }
    var 書 = 所.書 = 要('div', '', 台); 所.確 = 要('div', '', 台); 所.確.setAttribute('data-隠', '');
    欄 = 部.欄(書, { 字: 'X に出す文', 複数: true, 印: '思いついたことを、そのまま書いてね', 値: 今.文 }); 欄.classList.add('hw-文'); 欄.setAttribute('data-マイクあり', ''); 欄.oninput = function () { 今.文 = 欄.value; しまう('文'); 数える(); };
    欄.addEventListener('paste', function (e) { var f = [].slice.call(e.clipboardData && e.clipboardData.files || []).filter(function (x) { return /^image\//.test(x.type); }); if (f.length) { e.preventDefault(); 絵を足す(f); } });
    var 帯 = 要('div', 'hw-帯', 書), マ = 部.マイク(帯, { 押す: function () { if (!声) 声 = 道具.入力.声を付ける(欄, マ, { 変わった: function () { 今.文 = 欄.value; しまう('声'); 数える(); } }); 声.押す(); } }), 選 = 要('input', '', 書); 選.type = 'file'; 選.accept = 'image/*'; 選.multiple = true; 選.hidden = true; 選.onchange = function () { 絵を足す(選.files); 選.value = ''; };
    部.ボタン(帯, { 絵: '🖼', 字: '絵', 形: '小', 押す: function () { if (空き() <= 0) return 知('X は 1つの投稿に4枚までだよ（4コマも1枚）'); 選.click(); } }); 部.ボタン(帯, { 絵: '🎞', 字: '4コマ', 形: '小', 押す: function () { if (今.漫) return 所.漫.scrollIntoView({ block: 'start', behavior: 'smooth' }); if (空き() <= 0) return 知('X は 1つの投稿に4枚までだよ（4コマも1枚）'); 今.漫 = 白紙(); しまう(); 漫の段(); } }); 所.歩 = [['↩', '1つ戻す', -1], ['↪', 'やり直す', 1]].map(function (x) { var b = 部.ボタン(帯, { 絵: x[0], 形: '丸', 題: x[1], 押す: function () { 歩(x[2]); } }); b.setAttribute('aria-label', x[1]); return b; }); 所.数 = 要('b', '', 帯); 所.数.setAttribute('aria-live', 'polite');
    所.写 = 要('div', 'hw-写々', 書); 所.漫 = 要('div', '', 書); 所.漫.style.marginTop = '10px';
    var g = 要('div', 'hw-出す', 書); 所.押々.push(部.ボタン(g, { 絵: '🚀', 字: 'すぐ出す', 形: '送る', 押す: function () { 確かめる('すぐ'); } }), 部.ボタン(g, { 絵: '⏰', 字: '列に並べる', 形: '送る', 押す: function () { 確かめる('並べる'); } }), 部.ボタン(g, { 絵: '💾', 字: '下書きに置く', 押す: function () { 確かめる('下書き'); } })); 所.押々[2].classList.add('hw-広'); 要('p', 'hs-小', 書, '「すぐ出す」も「列に並べる」も、次の面で全部見てから出るよ');
    部.見出し(書, '案がほしい時だけ'); var a = 要('div', 'hs-押す', 書); a.style.marginTop = '0'; 所.案々.push(部.ボタン(a, { 絵: '🎲', 字: 'この文から案を3つ', 押す: function () { 案を頼む(''); } }), 部.ボタン(a, { 絵: '🎞', 字: '4コマのせりふを書いてもらう', 押す: function () { if (空き() <= 0 && !今.漫) return 知('X は 1つの投稿に4枚までだよ（4コマも1枚）'); 案を頼む('4コマ'); } })); 所.戻 = 部.ボタン(a, { 絵: '↶', 字: '自分の文に戻す', 押す: function () { var t = 今.前; 今.前 = null; 今.目 = ''; 文を(t || ''); } });
    要('p', 'hs-小', 書, '無料のAIに渡るのは、上の文だけ。仕事や人の話は渡さないよ'); 所.案 = 要('div', '', 書); 所.案.style.marginTop = '10px'; 写の段(); 漫の段(); 案の段(); 数える();
  }
  return { 絵を足す: 絵を足す, 見直す: 見直す, 描く: 描く, 渡す: function () { var 文 = 欄 ? 欄.value : 今.文 || '', 絵 = 写.map(function (w) { return w.e; }).concat(今.漫 && 漫絵 ? [漫絵.絵.e] : []); return 文.trim() || 絵.length ? { 題: '書いた文', 文: 文, 絵: 絵, 印: 今.鍵 } : null; }, 書きかけ: function () { return !!(今.文 || 今.漫 || 写.length); } };
};
