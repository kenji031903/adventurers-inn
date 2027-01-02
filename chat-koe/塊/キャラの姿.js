// キャラの姿（版1・01-01 完成図の段2: キャラクターの画面。性格・プリセット・服・声の4つの札と、話の中身で変わる顔）
//  ・使う所: 塊/キャラクタープレビュー_中.js だけ。性格を書く・話す・本物に入れる は あちらの働きのまま、ここは まわりの面と 道具の2段を受け持つ
//  ・覚え = 揃う覚え '姿' { 子: { 服: 画風, 顔: 表情, 今: プリセットの鍵, 声: 'ささやき'|'', 並び: [{ 鍵, 名, 服, 顔, 足し | 性格 | 素, 声, 声々 }], 捨: { '画風/表情': 時 } } }
//  ・プリセットを替えると 服・性格（書きかけに入る。本物は「✅ 本物に入れる」だけ）・声の見本の決め が まとめて替わる。替える前に、書きかけと声の決めを 元のプリセットへ覚えるので 無くならない
//  ・服の 🗑 は 印だけ（絵のファイルは消さない。「ゴミ箱」から いつでも戻せる）。漫画の表情の一覧も 同じ印を見る（window.キャラの服。塊/キャラクタープレビュー.js）
//  ・顔は 送った言葉から 下の 気分々 を上から順に見て決める（AIは使わない）
window.キャラの姿 = function (道具, 親, 借) {
  var 部 = 道具.部品, 要 = 部.要, 蔵 = 道具.しまう, 正 = window.正装の顔;
  var 気分々 = [['こまる', /(疲|つかれ|つら|しんど|悲|かなし|さみし|だめ|失敗|落ち込)/], ['ねむい', /(眠|ねむ|おやすみ|寝)/], ['てれる', /(かわい|好き|すき|きれい|似合)/], ['おこる', /(怒|むか|ひど|ずる|食べちゃ|ばか)/], ['おどろく', /(びっくり|驚|まじ|えっ|すごい|当た)/], ['かんがえる', /(どう思|どっち|相談|なんで|悩|[？?])/], ['にやり', /(ふふ|にや|ないしょ|秘密)/]];
  var 組々 = [['カラー', 'いまの絵'], ['カラー漫画', 'カラー漫画'], ['白黒漫画', '白黒漫画']];
  var 声行 = [['うれしい', /^喜ぶ/], ['おこる', /^怒る/], ['かなしい', /^哀しい/], ['たのしい', /^楽しい/], ['ささやき', /^ささやき「おやすみ/]];
  var 面 = '性格', 組見 = '', 片 = false, 箱見 = false, 人選 = false, 気 = {}, 歩み = {}, 二 = null, 部屋箱 = null, 見えて = false, 宿欄 = null, 表 = null, 棚声 = null, 読声 = null;
  if (!document.getElementById('ks-形')) {
    var st = document.createElement('style'); st.id = 'ks-形';
    st.textContent = '.kp[data-姿]{--ks-枠:#c6a263;--ks-地:#fffaf0;--ks-桃:#d8447a;background:#fffdf8;color:#3a2a18}.kp[data-姿]>.kp-子たち,.kp[data-姿]>.kp-切,.kp[data-姿] .kp-話>.kp-帯,.kp[data-姿] .kp-話>.kp-問{display:none}.kp[data-借欄] .kp-面>.nyu{display:none}.kp[data-姿] .kp-体{border-top:0}.kp[data-姿] .kp-列{background:none}' +
      '.kp[data-姿="プリセット"]>.kp-体,.kp[data-姿="服"]>.kp-体,.kp[data-姿="声"]>.kp-体,.kp[data-姿="性格"]>.ks-面,.kp[data-姿="直し"]>.ks-面{display:none}' +
      '.ks-面{flex:1 1 0;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:10px;display:grid;gap:9px;align-content:start;font-size:16px;line-height:1.6}' +
      '.ks-顔箱{flex:none;display:flex;gap:10px;align-items:center;padding:10px;background:#fffdf8}.ks-顔箱>img{flex:none;width:104px;height:104px;box-sizing:border-box;object-fit:cover;object-position:top;border-radius:14px;border:1px solid var(--ks-枠);background:#fff}.ks-文{flex:1;min-width:0;text-align:left;font:inherit;font-size:14px;line-height:1.6;color:inherit;padding:13px;border:1px solid var(--ks-枠);border-radius:14px;background:var(--ks-地);cursor:pointer}.ks-文>span{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:4;overflow:hidden;white-space:pre-wrap;overflow-wrap:anywhere}' +
      '.kp[data-姿] .kp-はじめ{align-self:flex-start;text-align:left;margin:0;background:#fff;border:1px solid #dcc596;border-radius:14px;padding:7px 12px;max-width:80%;color:#3a2a18;font-size:16px;line-height:1.6}.kp[data-姿] .kp-列{padding-left:10px;padding-right:10px}' +
      '.ks-行{display:flex;gap:8px;align-items:center;background:var(--ks-地);border:1px solid var(--ks-枠);border-radius:12px;padding:8px 10px;min-width:0}.ks-行>span{flex:1;min-width:0;overflow-wrap:anywhere}.ks-行>span>b{display:block;font-weight:600}.ks-行 small{display:block;color:#7a5a38;font-size:13px;line-height:1.5}.ks-行[data-今]{border-color:var(--ks-桃);box-shadow:0 0 0 2px var(--ks-桃)}.ks-行>img{flex:none;width:62px;height:62px;border-radius:10px;background:#fff;object-fit:cover;object-position:top}' +
      '.ks-ボ{flex:none;min-height:44px;padding:6px 12px;border:1px solid #c6a263;border-bottom-width:3px;border-radius:10px;background:#f4e0b4;color:#4a3218;font:inherit;font-size:14px;line-height:1.3;cursor:pointer}.ks-ボ[data-今]{border-color:var(--ks-桃);color:#a8265a;font-weight:700}' +
      '.ks-組{background:var(--ks-地);border:1px solid var(--ks-枠);border-radius:12px;padding:8px 9px 9px;min-width:0;cursor:pointer}.ks-組[data-今]{border-color:var(--ks-桃);box-shadow:0 0 0 1px var(--ks-桃)}.ks-頭{display:flex;align-items:center;gap:8px;margin-bottom:7px}.ks-頭>b{flex:1;min-width:0;font-weight:600}.ks-頭 small{color:#7a5a38;font-weight:400;margin-left:8px}' +
      '.ks-四{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px}.ks-三{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(112px,30%),1fr));gap:8px}.ks-四 img,.ks-三 img{display:block;width:100%;aspect-ratio:1;box-sizing:border-box;object-fit:cover;object-position:top;border-radius:8px;border:1px solid #dcc596;background:#fff}' +
      '.ks-枚{position:relative;min-width:0}.ks-枚>button:first-child{display:block;width:100%;padding:0;border:0;border-radius:8px;background:#fff;cursor:pointer}.ks-枚[data-今] img{border-color:var(--ks-桃);box-shadow:0 0 0 2px var(--ks-桃)}.ks-✕{position:absolute;top:0;right:0;width:44px;height:44px;padding:0;border:0;background:none;cursor:pointer}.ks-✕::before{content:"✕";position:absolute;top:4px;right:4px;width:26px;height:26px;line-height:26px;border-radius:50%;background:#a3271f;color:#fff;font-size:15px}.ks-言{margin:0;color:#7a5a38;font-size:14px;line-height:1.6}';
    document.head.appendChild(st);
  }
  var 台 = 要('div', 'ks-面', 親), 顔箱 = 要('div', 'ks-顔箱'), 顔絵 = 要('img', '', 顔箱), 性文 = 要('button', 'ks-文', 顔箱), 性字 = 要('span', '', 性文);
  性文.type = 'button'; 性文.title = '押すと、性格を直せるよ'; 性文.onclick = function () { 面へ('直し'); }; 顔絵.alt = ''; 借.話面.insertBefore(顔箱, 借.話面.firstChild);
  function 知(t) { 道具.知らせ.出す(t); }
  function 整(t) { return String(t || '').trim(); }
  function ボ(箱, 字, 押す, 今) { var b = 要('button', 'ks-ボ', 箱, 字); b.type = 'button'; if (今) b.setAttribute('data-今', ''); b.onclick = function (e) { e.stopPropagation(); 押す(b); }; return b; }

  // ---------- 覚え
  function 初め() { return [{ 鍵: 'ふだん', 名: 'ふだん', 顔: 'わらう', 素: 1, 声: '' }, { 鍵: '仕事', 名: '仕事モード', 顔: 'かんがえる', 足し: 'まじめに短く話す。まず答え、それから理由。', 声: 'ひかえめ' }, { 鍵: '夜', 名: '静かな夜', 顔: 'ねむい', 足し: '小さな声で、ゆっくり話す。明日の話はしない。', 声: 'ささやき' }]; }
  function 全() { var a = 蔵.そろえて読む('姿', null); return a && typeof a === 'object' ? a : {}; }
  function 姿(n) { var x = 全()[n || 借.子()] || {}; return { 服: x.服 || 'カラー', 顔: x.顔 || 'わらう', 今: x.今 == null ? 'ふだん' : x.今, 声: x.声 || '', 並び: Array.isArray(x.並び) && x.並び.length ? x.並び : 初め(), 捨: x.捨 && typeof x.捨 === 'object' ? x.捨 : {} }; }
  function しまう(s) { var a = Object.assign({}, 全()); a[借.子()] = s; 蔵.そろえて書く('姿', a); }
  // ↩ ↪: 姿・書きかけ・声の決めを まとめて控える
  function 道のり() { var n = 借.子(); return 歩み[n] = 歩み[n] || { 前: [], 後: [] }; }
  function 写し() { return JSON.stringify({ 姿: 姿(), 書: 借.書きかけ() || null, 声: 棚声 ? 声の写し() : null }); }
  function 控える() { var w = 道のり(); w.前.push(写し()); if (w.前.length > 30) w.前.shift(); w.後 = []; }
  function 歩く(向) {
    if (面 === '直し') { 借.直し歩(向); 塗る(); return; }
    var w = 道のり(), 元 = 向 < 0 ? w.前 : w.後, 先 = 向 < 0 ? w.後 : w.前; if (!元.length) return; 先.push(写し()); var x = JSON.parse(元.pop()); しまう(x.姿); 借.書きかけを(x.書); 声を戻す(x.声); delete 気[借.子()]; 描く();
  }

  // ---------- 絵
  function 表の(n, 柄) { return 正 && (柄 === 'カラー' ? 正.一枚 : 正.絵柄々[柄] || {})[n] || {}; }
  function 道(n, 柄, h) { var x = 表の(n, 柄)[h]; return x ? '絵/漫画/' + 正.絵の道(n, h, 柄).split('/').map(encodeURIComponent).join('/') + '.webp?v=' + (x.版 || 1) : ''; }
  function 枚々(n, 柄, 捨) { return Object.keys(表の(n, 柄)).filter(function (h) { return !/^ギザ/.test(h) && !捨[柄 + '/' + h]; }); }
  function 服々(n, s) { return 組々.map(function (q) { return { 柄: q[0], 名: q[1], 絵: 枚々(n, q[0], s.捨) }; }).filter(function (q) { return q.絵.length; }); }
  // 表情の絵: 選んだ画風から先に、その表情 → 近い表情。無ければ わらう
  function 顔の道(n, s, 表情, 服) {
    var 並 = 服々(n, Object.assign({}, s)), 先 = 服 || s.服; 並.sort(function (a, b) { return (b.柄 === 先) - (a.柄 === 先); });
    for (var h = 表情 || 'わらう', 回 = 0; 回 < 2; 回++, h = 'わらう') for (var i = 0; i < 並.length; i++) { var q = 並[i], 近 = q.絵.indexOf(h) >= 0 ? h : 正.一枚の名(n, h, q.柄); if (q.絵.indexOf(近) >= 0) return 道(n, q.柄, 近); }
    return 並.length ? 道(n, 並[0].柄, 並[0].絵[0]) : '';
  }
  var 前絵 = ''; function 顔を描く() {
    var n = 借.子(), s = 姿(), p = 顔の道(n, s, 気[n] || s.顔); 性字.textContent = 整(借.書().性格) || '（まだ からっぽ）'; if (p === 前絵) return; var 初 = !前絵; 前絵 = p; 顔絵.hidden = !p; if (p) 顔絵.src = p; 顔絵.setAttribute('data-表情', 気[n] || s.顔);
    if (!初 && 顔絵.animate && !(window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches)) 顔絵.animate([{ transform: 'scale(.9)' }, { transform: 'scale(1.07)' }, { transform: 'scale(1)' }], { duration: 260, easing: 'ease-out' });
  }
  // 返事が届いたら、返事の気持ちの顔に（声と同じ 気持ちの表 = 声/気持ちの声.js の 顔）。ふつうの返事・読めない時は 送った言葉の顔のまま
  function 返した(t, だれ) { var k = window.気持ちの声, h = ''; if (!k || !k.顔 || だれ !== 借.子()) return; try { h = k.読む(String(t)).気持ち; h = h === 'ふつう' ? '' : k.顔[h]; } catch (e) { } if (h) { 気[だれ] = h; 顔を描く(); } }
  function 話した(t) { var g = 気分々.filter(function (x) { return x[1].test(t); })[0]; 気[借.子()] = g ? g[0] : 'わらう'; 顔を描く(); }

  // ---------- プリセット
  function 文は(p) { var 本 = 整(借.本().性格); return p.性格 != null ? p.性格 : p.足し ? 本 + '\n' + p.足し : 本; }
  // 声の決めの写し（この画面の5つの気持ちの分だけ。棚のほかの声は さわらない）
  function 声の写し() { var k = 決め々(), 出 = {}; 声行.forEach(function (_, i) { var v = 声の品(i); if (v) 出[v.名] = Object.prototype.hasOwnProperty.call(k, v.名) ? k[v.名] : null; }); return 出; }
  function 声を戻す(x) { if (!棚声 || !x) return; var k = Object.assign({}, 決め々()); Object.keys(x).forEach(function (名) { if (x[名] == null) delete k[名]; else k[名] = x[名]; }); 棚声.決め々を(k); }
  function 今の声(i) { var v = 声の品(i), j = v && 棚声 ? 棚声.決め(v) : -1; return j >= 0 ? v.音[j].字 : ''; }
  function 今の(s) { return s.並び.filter(function (p) { return p.鍵 === s.今; })[0] || null; }
  function 声の字(p) { if (借.子() !== '愛莉') return 'ふだんの声'; var v = 声の品(0); return p.声 || p.声々 && v && p.声々[v.名] || (p.鍵 === 姿().今 ? 今の声(0) : v && v.決め) || 'たっぷり'; }
  function 決め々() { return 棚声 ? 棚声.決め々() : {}; }
  // 替える前に: いまの書きかけと 声の決めを、いまのプリセットへ覚える
  function 覚える(s) { var p = 今の(s); if (!p) return; var t = 整(借.書().性格), q = Object.assign({}, p); delete q.性格; if (t && t !== 整(文は(q))) q.性格 = t; if (棚声 && 表 && 借.子() === '愛莉') q.声々 = 声の写し(); s.並び = s.並び.map(function (x) { return x === p ? q : x; }); }
  function これに(鍵) {
    声の用意().then(function () {
      var s = 姿(), p = s.並び.filter(function (x) { return x.鍵 === 鍵; })[0]; if (!p || s.今 === 鍵) return; var t = 文は(p); if (t.length > 借.長.性格) { 知('性格の文が長いから、この姿の一言が入りきらないよ。先に「性格を直す」で短くしてね'); return; }
      控える(); 覚える(s); s.今 = 鍵; s.顔 = p.顔 || 'わらう'; if (p.服) s.服 = p.服; s.声 = p.声 === 'ささやき' ? p.声 : ''; 借.控える(); 借.書く({ 性格: t }); delete 気[借.子()];
      if (棚声 && 借.子() === '愛莉') { if (p.声々) 声を戻す(p.声々); else if (p.声 && p.声 !== 'ささやき') { var k = Object.assign({}, 決め々()); [0, 1, 2, 3].forEach(function (i) { var v = 声の品(i); if (v && v.音.some(function (x) { return x.字 === p.声; })) k[v.名] = p.声; }); 棚声.決め々を(k); } }
      しまう(s); 描く(); 知('「' + p.名 + '」にしたよ。服、性格、声がまとめて替わった');
    });
  }
  function 今をしまう() {
    声の用意().then(function () {
      var s = 姿(), 名 = '新しい姿', i = 2; while (s.並び.some(function (p) { return p.名 === 名; })) 名 = '新しい姿 ' + i++; if (s.並び.length >= 30) { 知('姿は30こまで。いらない物を 🗑 で外してね'); return; }
      控える(); 覚える(s); var 声1 = s.声 || 今の声(0) || 'たっぷり', p = { 鍵: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), 名: 名, 服: s.服, 顔: 気[借.子()] || s.顔, 性格: 整(借.書().性格), 声: 声1 }; if (棚声 && 表 && 借.子() === '愛莉') p.声々 = 声の写し();
      s.並び = s.並び.concat([p]); s.今 = p.鍵; しまう(s); 描く(); 台.scrollTop = 台.scrollHeight; 知('いまの服、性格、声を「' + 名 + '」にしまったよ');
    });
  }
  function プ消す(鍵) { var s = 姿(); if (s.並び.length < 2) { 知('最後の1つは消せないよ'); return; } 控える(); s.並び = s.並び.filter(function (p) { return p.鍵 !== 鍵; }); if (s.今 === 鍵) s.今 = ''; しまう(s); 描く(); 知('消したよ。↩ で戻せる'); }
  function プを描く() {
    var s = 姿(), n = 借.子(); s.並び.forEach(function (p) {
      var 今 = p.鍵 === s.今, r = 要('div', 'ks-行', 台), im = 要('img', '', r), 中 = 要('span', '', r), t = (今 ? 整(借.書().性格) : 整(文は(p))), 見 = p.足し && p.性格 == null && !(今 && t !== 整(文は(p))) ? p.足し : t.replace(/\s+/g, ' '); r.setAttribute('data-プ', p.鍵); if (今) r.setAttribute('data-今', '');
      im.alt = ''; im.src = 顔の道(n, s, 今 ? s.顔 : p.顔, 今 ? s.服 : p.服); 要('b', '', 中, p.名); 要('small', '', 中, 見.length > 26 ? 見.slice(0, 26) + '…' : 見); 要('small', '', 中, '声: ' + 声の字(p));
      if (片) ボ(r, '🗑', function () { プ消す(p.鍵); }).setAttribute('aria-label', p.名 + 'を消す'); else ボ(r, 今 ? 'いまこれ' : 'これにする', function () { これに(p.鍵); }, 今);
    });
  }

  // ---------- 服
  function 着る(柄, h) { var s = 姿(); 控える(); s.服 = 柄; s.顔 = h; delete 気[借.子()]; しまう(s); 描く(); 知('着替えたよ'); }
  function 組にする(柄, 名) { var s = 姿(); if (s.服 === 柄) return; 控える(); s.服 = 柄; しまう(s); 描く(); 知('「' + 名 + '」のセットにしたよ。漫画の表情も、この画風が先に並ぶ'); }
  function 捨てる(柄, hs) {
    var n = 借.子(), s = 姿(), 全枚 = 服々(n, s).reduce(function (a, q) { return a + q.絵.length; }, 0); if (全枚 <= hs.length) { 知('絵が全部なくなるから、これは消せないよ'); return; }
    控える(); s.捨 = Object.assign({}, s.捨); hs.forEach(function (h) { s.捨[柄 + '/' + h] = Date.now(); }); var 残 = 服々(n, s); if (!残.some(function (q) { return q.柄 === s.服; })) s.服 = 残[0].柄; if (!残.some(function (q) { return q.柄 === 組見; })) 組見 = ''; しまう(s); 描く(); 知(hs.length + '枚をゴミ箱へ。↩ で戻せるよ');
  }
  function 捨て々(s) { return Object.keys(s.捨).map(function (k) { var i = k.indexOf('/'); return { 鍵: k, 柄: k.slice(0, i), h: k.slice(i + 1) }; }).filter(function (x) { return 道(借.子(), x.柄, x.h); }); }
  function 戻す(ks) { var s = 姿(); 控える(); s.捨 = Object.assign({}, s.捨); ks.forEach(function (k) { delete s.捨[k]; }); しまう(s); if (!捨て々(s).length) 箱見 = false; 描く(); 知(ks.length + '枚を戻したよ'); }
  function 一枚(箱, 柄, h, 題, 押す) { var e = 要('div', 'ks-枚', 箱), b = 要('button', '', e), im = 要('img', '', b); b.type = 'button'; b.title = 題; b.setAttribute('aria-label', h + '（' + 題 + '）'); im.alt = ''; im.loading = 'lazy'; im.src = 道(借.子(), 柄, h); b.onclick = 押す; return e; }
  function 服を描く() {
    var n = 借.子(), s = 姿(), 並 = 服々(n, s), 見 = 並.filter(function (q) { return q.柄 === 組見; })[0];
    if (箱見) { var 捨 = 捨て々(s); 要('p', 'ks-言', 台, 捨.length ? 'ゴミ箱の絵だよ。押すと元の所へ戻る' : 'ゴミ箱は からっぽだよ'); var g0 = 要('div', 'ks-三', 台); 捨.forEach(function (x) { 一枚(g0, x.柄, x.h, '戻す', function () { 戻す([x.鍵]); }); }); return; }
    if (見) {
      var g = 要('div', 'ks-三', 台); 見.絵.forEach(function (h) { var e = 一枚(g, 見.柄, h, '着る', function () { if (片) 捨てる(見.柄, [h]); else 着る(見.柄, h); }); if (s.服 === 見.柄 && s.顔 === h) e.setAttribute('data-今', ''); if (片) { var x = 要('button', 'ks-✕', e); x.type = 'button'; x.setAttribute('aria-label', h + 'をゴミ箱へ'); x.onclick = function () { 捨てる(見.柄, [h]); }; } }); return;
    }
    並.forEach(function (q) {
      var 今 = s.服 === q.柄, c = 要('div', 'ks-組', 台), 頭 = 要('div', 'ks-頭', c), b = 要('b', '', 頭, q.名), 四 = 要('div', 'ks-四', c); c.setAttribute('data-組', q.柄); if (今) c.setAttribute('data-今', ''); 要('small', '', b, q.絵.length + '枚');
      if (片) ボ(頭, '🗑 セットごと', function () { 捨てる(q.柄, q.絵); }); else ボ(頭, 今 ? '着ている' : 'これにする', function () { 組にする(q.柄, q.名); }, 今);
      q.絵.slice(0, 4).forEach(function (h) { var im = 要('img', '', 四); im.alt = ''; im.src = 道(n, q.柄, h); });
      c.tabIndex = 0; c.setAttribute('role', 'button'); c.setAttribute('aria-label', q.名 + 'の中を見る'); c.onclick = function () { 組見 = q.柄; 描く(); 台.scrollTop = 0; }; c.onkeydown = function (e) { if (e.target === c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); c.click(); } };
    });
  }

  // ---------- 声（音は 声/見本 の物。鳴らす・決める は 塊/棚の声.js と同じ1つの決め）
  function 声の用意() {
    if (表) return Promise.resolve(表);
    if (!棚声) 棚声 = window.棚の声(道具, { 変わった: function () { }, 決まった: function () { }, 板: function () { return null; } });
    return 読声 = 読声 || fetch('声/見本/一覧.json', { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error('一覧が無い'); return r.json(); }).then(function (j) { 表 = j.見本 || []; 棚声.品々(表); return 表; }).catch(function () { 読声 = null; return []; });
  }
  function 声の品(i) { return (表 || []).filter(function (v) { return v && v.名 && 声行[i][1].test(v.名); })[0] || null; }
  function 声を描く() {
    var n = 借.子(); if (n !== '愛莉') { 要('p', 'ks-言', 台, n + 'の読みくらべは、まだ作っていないよ。いまの声は、ここで聞ける'); var r0 = 要('div', 'ks-行', 台); 要('span', '', r0, 'ふだんの声'); ボ(r0, '▶ 聞く', function () { 道具.人柄.声で言う(n, '今日もおつかれさま。', { 割りこむ: true }); }); return; }
    if (!表) { 要('p', 'ks-言', 台, '声を出しているよ…'); 声の用意().then(function (a) { if (面 === '声' && a.length) 描く(); else if (面 === '声') { 台.textContent = ''; 要('p', 'ks-言', 台, '声の一覧が読めなかったよ'); ボ(台, '🔄 もう一度', 描く); } }); return; }
    var s = 姿(); 声行.forEach(function (x, i) {
      var v = 声の品(i); if (!v) return; var r = 要('div', 'ks-行', 台); r.setAttribute('data-声', x[0]); 要('span', '', r, x[0]); var 決 = 棚声.決め(v), 二つ = v.音.map(function (o, j) { return { o: o, j: j }; }).filter(function (y) { return y.o.字 === 'ひかえめ' || y.o.字 === 'たっぷり'; });
      (二つ.length ? 二つ : v.音.map(function (o, j) { return { o: o, j: j }; })).forEach(function (y) {
        var 字 = y.o.字.replace(/^F(さ\d)? /, ''); ボ(r, '▶ ' + 字, function () { 控える(); var s2 = 姿(); s2.声 = i === 4 ? 'ささやき' : ''; しまう(s2); 棚声.聞かせる(v, y.j, '「' + x[0] + '」は' + 字 + 'の声にしたよ。押すと鳴って、押した方に決まる'); 棚声.決める(v, y.o.字); 描く(); }, 決 === y.j);
      }); if (!二つ.length) { r.style.flexWrap = 'wrap'; }
    });
    要('p', 'ks-言', 台, 'ここで決まるのは声の見本だよ。チャットの声は、まだ今までどおり');
  }

  // ---------- 道具の2段
  function 面へ(k) { if (面 !== k) { 片 = false; 組見 = ''; 箱見 = false; if (棚声 && 面 === '声') 棚声.止める(); } 人選 = false; 面 = k; if (k === '直し') 借.内の面('書'); else if (k === '性格') 借.内の面('話'); 描く(); 台.scrollTop = 0; }
  function 内から(k) { var 次 = k === '書' ? '直し' : '性格'; if (面 === 次) return; 面 = 次; 片 = false; 人選 = false; 描く(); }
  function 右側() {
    if (面 === '性格') return [{ 字: '性格を直す', 押す: function () { 面へ('直し'); } }, { 絵: '💬', 字: '例の言葉', 題: '決まった問いを送る', 押す: function (錨) { 部.選ぶ札(錨, { 題: 'どれを話しかける？', 候補: 借.問い.map(function (t) { return { 名: t, t: t }; }), 選んだ: function (_, x) { 借.送る(x.t); } }); } }, { 絵: '👀', 字: 'くらべる', 題: '今の性格の返事も並べる', 印: 借.くらべ(), 押す: function () { 借.くらべる(); 塗る(); } }, { 絵: '🔁', 字: 'もう一度', 題: 'さっきの言葉を、いまの性格でもう一度', 押す: 借.もう一度 }, { 絵: '🧠', 字: 借.頭の名(), 題: '返事の頭をえらぶ', 押す: function (錨) { 借.頭を選ぶ(錨); } }, { 絵: '🧹', 字: 'はじめから', 題: '話をはじめから', 押す: function () { delete 気[借.子()]; 借.掃く(); 顔を描く(); } }];
    if (面 === 'プリセット') return [{ 絵: '＋', 字: '今の姿 をしまう', 押す: 今をしまう }];
    if (面 === '服') {
      var 捨 = 捨て々(姿()); return [組見 || 箱見 ? { 絵: '‹', 字: 'セットへ', 押す: function () { 組見 = ''; 箱見 = false; 描く(); } } : null, 片 && 捨.length && !箱見 ? { 絵: '🗑', 字: 'ゴミ箱（' + 捨.length + '）', 押す: function () { 箱見 = true; 描く(); } } : null, 箱見 && 捨.length ? { 絵: '↩', 字: '全部戻す', 押す: function () { 戻す(捨.map(function (x) { return x.鍵; })); } } : null,
        { 字: '動画から作る', 押す: function () { 借.行く('部屋/服'); } }, { 字: '新しい服', 押す: function () { var t = 借.子() + 'の新しい服を1着作って。どんな服か: '; 道具.掲示板.出す(道具.合図.個別へ渡す, { 子: '愛莉', 文: t }); 知('チャットに書き出しを置いたよ。どんな服かを続けて書いて送ってね'); } }, { 絵: '🪞', 字: '試着室', 押す: function () { 道具.画面.板から開く('試着室', 640); } }];
    }
    if (面 === '声') return [{ 絵: '🗣', 字: '聞きくらべ中の声へ', 押す: function () { 借.行く('声'); } }];
    return [];
  }
  function 塗る() {
    if (!二 || !見えて) return; var n = 借.子(), w = 道のり(), 並;
    二.題('🎭 ' + n); if (面 === '直し') 二.歩(借.戻せるか(), 借.進めるか()); else 二.歩(w.前.length, w.後.length);
    if (人選) 並 = 借.子たち.map(function (m) { var s = 姿(m), p = 顔の道(m, s, s.顔); return { 絵道: p || undefined, 絵: p ? '' : '🎭', 字: m + (借.変えたか(m) ? ' ✏' : ''), 題: m + 'にする', 印: m === n, 押す: function () { 人選 = false; 借.子にする(m); } }; }).concat([{ 絵: '‹', 字: 'もどる', 題: '人を選ぶのをやめる', 押す: function () { 人選 = false; 塗る(); } }]);
    else 並 = ['性格', 'プリセット', '服', '声'].map(function (k) { return { 字: k, 印: 面 === k || (面 === '直し' && k === '性格'), 押す: function () { 面へ(k); } }; }).concat(右側().filter(Boolean));
    var 可 = 面 === 'プリセット' || 面 === '服'; 二.塗る({ 鍵: 人選 ? '人' : 面, 並び: 並, 消す: 可 && { 題: 片 ? '片づけを終わる' : '片づける', 押す: function () { 片 = !片; if (!片) 箱見 = false; 描く(); } } });
    if (消ボ) 消ボ.setAttribute('aria-pressed', 片 ? 'true' : 'false');
  }
  function 描く() {
    親.setAttribute('data-姿', 面); 顔を描く(); 台.textContent = ''; if (面 === 'プリセット') { プを描く(); if (!表 && 借.子() === '愛莉') 声の用意().then(function (a) { if (a.length && 面 === 'プリセット') 描く(); }); } else if (面 === '服') 服を描く(); else if (面 === '声') 声を描く(); 塗る(); 薄い字();
  }
  function 薄い字() { if (宿欄) 宿欄.うすい字(面 === '直し' ? '直したい事を書いてね' : 借.子() + 'に話しかける'); }

  // ---------- 宿の入力欄
  var 口 = { 欄だけ: true, 外へ: false, できる事: function () { return []; }, 見ている: function () { return { 画面: 'キャラクター', 選び: '' }; },
    欄を渡す: function (q) { 宿欄 = q || null; 親.toggleAttribute('data-借欄', !!q); if (q && q.荷の手) q.荷の手(function () { return []; }); 薄い字(); },
    受ける: function (t, 荷) { if (!見えて) return false; if (荷 && 荷.length) { 知('ここでは絵は渡せないよ。絵を外して送ってね'); return '待って'; } t = 整(t); if (!t) return false; if (面 === '直し') return 借.言葉で直す(t) === false ? '待って' : true; if (面 !== '性格') 面へ('性格'); return 借.送る(t) === false ? '待って' : true; } };
  var 消ボ = null; function 二を() {
    if (!二) { var 頁 = 親.closest('.土台-ページ'); 部屋箱 = 親.closest('[data-部屋]'); if (!頁) return; 二 = window.道具の2段(道具, 頁, { 名: 'キャラクターの道具', 歩: 歩く, 外す: function () { }, 題を押した: function (錨) { 人選 = !document.querySelector('.ur-板'); 塗る(); if (window.作業場の移る) window.作業場の移る(錨); } }); var 下々 = 二.箱.querySelectorAll('.d2-下>.d2-ボ'); 下々[2].style.display = 下々[3].style.display = 'none'; 消ボ = 下々[4]; } // 小・大は この画面では使わない
    if (部屋箱) 部屋箱.setAttribute('data-二段中', ''); 二.見せる(true);
  }
  return {
    名のり: 口, 描く: 描く, 塗る: 塗る, 印: function () { 顔を描く(); if (面 === '直し' || 面 === '性格') 塗る(); }, 話した: 話した, 返した: 返した, 内から: 内から, 面へ: 面へ,
    欄へ: function (t) { if (!宿欄) return false; if (!宿欄.値()) 宿欄.入れる(t); return true; },
    子が替わった: function () { 組見 = ''; 片 = 箱見 = 人選 = false; 前絵 = ''; if (棚声) 棚声.止める(); 描く(); },
    見えた: function () { 見えて = true; 二を(); 描く(); },
    隠れた: function () { 見えて = false; 人選 = false; if (棚声) 棚声.止める(); if (二) 二.見せる(false); if (部屋箱) 部屋箱.removeAttribute('data-二段中'); }
  };
};
