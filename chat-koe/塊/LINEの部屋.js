// LINEの部屋 版1（12-22 ケンジ「特定の人だけ宿のチャットにラインを映すことってできる？ 通知で把握した文章をそのままうつすだけで。俺にとって大事な人だけをチャットに追加する感じ」）
// ・小窓 v2.8 が LINE の通知を読み、ケンジが選んだ人の分だけをスマホの箱にしまう（写真・アルバム・返事は LINE の中）。ここは それを部屋の形で見せるだけ。
// ・相手の人の私的な言葉なので、話の帳（愛莉たちの記録）・手紙・ひとりごと・お知らせ には 1文字も渡さない。読み上げに渡すのは 名前だけ（版2）。
//   版3（12-23 けんじ「名前も入れちゃっていいよ」）: 選んだ人の名前の入った「〇〇さんからLINEが来てるよ」だけは、けんじのパソコンの声のソフトで作ってもらい、この端末に覚える（覚えた声 の塊。AI・記録・話の帳 には渡さない）。文の中身は今までどおり どこにも渡さない。
//   この塊は 合図を1つも出さず、AI の道も借りない。チャットに貸すのは「一覧の1行」と「面」だけ（チャットは文を受けとらない）。
// ・スマホ（小窓）は 橋から直に読む。パソコンは 宿の門 /_line から読む（道具.口.LINEの帳。この塊だけが呼べる）。手元には残さず、開くたびに読む。
土台.塊を登録({ 名前: 'LINEの部屋', 版: 'v5', 道具: ['LINE', '覚えた声', '小窓', '部品', '設定', 'しまう', '口', '泡', '画面', '知らせ', '声', 'マイク'], 席: 'なし', 聞く: [], 出す: [] }, function (道具) {
  var 部 = 道具.部品, 窓 = 道具.小窓, 作る = 部.要;
  var 部屋々 = {}, 文々 = {}, 顔々 = {}, 今の人 = '', 聞き手 = [], もう無い = {};
  var 門 = { から: 0, 針: 0, 中: false, 前: 0, 部屋: {}, わけ: '' };
  var 既読 = 道具.しまう.そろえて読む('既読', {}); if (!既読 || typeof 既読 !== 'object') 既読 = {};
  var 外した = 道具.しまう.読む('外した', {}); if (!外した || typeof 外した !== 'object') 外した = {}; // このスマホで部屋を消した時（門の分が消えるまでの間、戻って見えないように）

  function 橋がある() { return 窓.LINEが使える(); }
  function 様子() { return 橋がある() ? 窓.LINEの様子() || {} : {}; }
  function 門を読む() { return 道具.口.門がある() && !(橋がある() && 様子().where === 'phone'); }
  function 足し合わせる(列) { var 変 = 0; (列 || []).forEach(function (x) { if (!x || !x.部屋 || !x.id) return; var m = 文々[x.部屋] || (文々[x.部屋] = {}); if (!m[x.id]) { m[x.id] = x; 変++; } }); return 変; }
  function 列に(id) { var m = 文々[id] || {}; return Object.keys(m).map(function (k) { return m[k]; }).sort(function (a, b) { return a.時 - b.時 || (a.id < b.id ? -1 : 1); }); }
  function 変わった() { 聞き手.forEach(function (f) { try { f(); } catch (e) { } }); if (今の人 && 面.isConnected) 描く(false); }

  // ---------- 読む
  function スマホから() {
    if (!橋がある()) return;
    var r = 窓.LINEを読む('', ''); if (!r || !Array.isArray(r.部屋々)) return;
    var 新 = {}; r.部屋々.forEach(function (x) { 新[x.id] = x; if (外した[x.id]) { delete 外した[x.id]; 道具.しまう.書く('外した', 外した); } });
    部屋をそろえる(新, 門.部屋); 足し合わせる(r.行々);
  }
  function 部屋をそろえる(スマホの, 門の) {
    var 新 = {};
    Object.keys(門の || {}).forEach(function (id) { if (!(外した[id] && (+門の[id].選んだ時 || 0) <= 外した[id])) 新[id] = 門の[id]; });
    Object.keys(スマホの || {}).forEach(function (id) { 新[id] = スマホの[id]; });
    Object.keys(部屋々).forEach(function (id) { if (!新[id]) { delete 文々[id]; delete 顔々[id]; if (今の人 === id) 今の人 = '選ぶ'; } });
    部屋々 = 新;
  }
  var スマホの部屋 = function () { var o = {}; if (橋がある()) { var r = 窓.LINEを読む('', ''); (r && r.部屋々 || []).forEach(function (x) { o[x.id] = x; }); } return o; };
  function 門から() {
    if (門.中 || !門を読む()) return Promise.resolve(); 門.中 = true; 門.前 = Date.now();
    return 道具.口.LINEの帳({ 読む: true, から: 門.から }).then(function (r) {
      門.中 = false; 門.わけ = '';
      if (+r.今) 門.から = +r.今 - 1000;
      if (r.変わりなし) return;
      var 新 = {}; (r.部屋々 || []).forEach(function (x) { 新[x.id] = x; }); 門.部屋 = 新;
      if (橋がある() && r.消した && Object.keys(r.消した).length) 窓.LINEが消えた(r.消した); // パソコンで消した部屋は、スマホの箱からも消す
      部屋をそろえる(スマホの部屋(), 新); 足し合わせる((r.行々 || []).filter(function (x) { return 部屋々[x.部屋]; }));
      変わった();
    }, function (e) { 門.中 = false; 門.わけ = String(e && e.message || e); });
  }
  // 小窓からの「変わったよ」（中身は来ない。ここから取りに行く）
  窓.LINEの知らせ(function () { スマホから(); 来たかを見る(); 変わった(); if (document.querySelector('.li-声の段')) return; if (今の人 === '選ぶ') 描く(true); 段を描く(); }); // 読みを直している途中は 選ぶ画面を描き直さない
  // 門を見に行くのは、チャットを見ている間だけ。パソコンで部屋がある時は1分に1回、スマホや まだ部屋がない時は10分に1回。変わっていなければ門は倉を読まない
  function 見ている() { return !document.hidden && document.documentElement.hasAttribute('data-話す') && 道具.画面.今() === 'チャット'; }
  setInterval(function () { if (!見ている()) return; var 間 = !橋がある() && Object.keys(部屋々).length ? 60000 : 600000; if (Date.now() - 門.前 > 間 - 5000 && 道具.口.動いたか('LINE', 門.前)) 門から(); }, 60000);
  道具.口.知らせを聞く('LINE', function () { if (見ている() && (Object.keys(部屋々).length || !橋がある())) setTimeout(門から, 300); }); // 版4: 届いたら 倉から知らせが来る（1分待たない）
  document.addEventListener('visibilitychange', function () { if (document.hidden) { 既読をしまう(true); return; } スマホから(); 変わった(); if (今の人 === '選ぶ' || 段が見える()) { 描く(true); 段を描く(); } if (Date.now() - 門.前 > 20000 && (Object.keys(部屋々).length || Date.now() - 門.前 > 600000) && 道具.口.動いたか('LINE', 門.前)) 門から(); });
  setTimeout(function () { スマホから(); 変わった(); 門から(); }, 1200);

  // ---------- 来たよ（版2 12-23 けんじ「〇〇さんからLINEが来てるよ、とか読み上げてくれたの。選んだ人だけ」「以外の人は LINE が来てるよって感じ」）
  //   名前の一覧（橋の lineNames。文は入っていない）の「最後に来た時」が進んだら言う。小窓は、選んでいない人の2通目からは知らせてこないので、20秒ごとにも見る
  //   （スマホの中を見るだけで電波は使わない。小窓を閉じて宿が休んでいる間も見る）。宿を開いた時にもう来ていた分・自分が返した分・10分より前の分は言わない。
  //   続けて来た時は、同じ人は2分・名前なしは5分のあいだ1回だけ。内容を隠す設定の LINE は、だれからか分からないので名前なし
  var 来た印 = null, 隠しの印 = 0, 言った時 = {}, たまり = null, 見た回 = 0;
  function 隠しの時() { return +様子().hidden || 0; }
  function 来たかを見る() {
    if (!橋がある()) return;
    var L = 窓.LINEの名前たち(), 初め = !来た印; 声を頼む(L); var 今 = Date.now(); if (初め) { 来た印 = {}; 隠しの印 = 隠しの時(); }
    L.forEach(function (x) {
      if (!x || !x.id) return; var t = +x.t || 0, 前 = 来た印[x.id]; 来た印[x.id] = Math.max(t, 前 || 0);
      if (初め || !(t > (前 || 0)) || 今 - t > 10 * 60e3) return;
      if (x.on) { var 行 = 列に(x.id), 末 = 行[行.length - 1]; if (末 && 末.自) return; if (見ている() && 今の人 === x.id) return; }
      来たよ(x.on ? 'n:' + x.id : 'だれか', x.on ? 声の名(x) : '');
    });
    if (初め || ++見た回 % 3 || !(隠しの印 || !L.length)) return;
    var h = 隠しの時(); if (h > 隠しの印) { 隠しの印 = h; if (今 - h < 10 * 60e3) 来たよ('だれか', ''); }
  }
  function 呼び名(x) {
    var n = String(x.name || '').replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE00}-\u{FE0F}\u{200D}\u{20E3}\u{E0020}-\u{E007F}]/gu, '').replace(/[*_#<>`|~\[\]♡♥☆★♪]/g, '').replace(/\s+/g, ' ').trim().slice(0, 24);
    if (!n || n === '名前なし') return '';
    return x.group || /(?:さん|ちゃん|くん|君|様|さま|先生|殿)$/.test(n) ? n : n + 'さん';
  }
  // 版3: 出ているマスコットの子の声で言う（作って覚えるのは 覚えた声 の塊）。選んである人の分は先に作っておく。読みは、聞いてちがっていたら 選ぶ画面の 🔊 で直せる
  var 読み々 = 道具.しまう.読む('読み', {}); if (!読み々 || typeof 読み々 !== 'object') 読み々 = {};
  var 名なしの文 = 'ラインが来てるよ'; // 声のソフトが「エルアイエヌイー」と読まないように カナで渡す
  function 声の名(x) { return 読み々[x.id] || 呼び名(x); }
  function 声の文(名) { return 名 + 'からラインが来てるよ'; }
  function 声を頼む(L) { 道具.覚えた声.頼む('LINE', [{ 文: 名なしの文, みんな: true }].concat(L.filter(function (x) { return x && x.on && 声の名(x); }).map(function (x) { return { 文: 声の文(声の名(x)) }; }))); }
  function 来たよ(鍵, 名) {
    if (道具.しまう.共に読む('音:LINE', true) === false) return;
    if (Date.now() - (言った時[鍵] || 0) < (鍵 === 'だれか' ? 5 : 2) * 60e3) return; 言った時[鍵] = Date.now();
    if (たまり) { if (名 && たまり.indexOf(名) < 0) たまり.push(名); return; }
    たまり = 名 ? [名] : []; var 始 = Date.now();
    (function 言う() { // 3秒ためて1つに。返事を読んでいる途中・録音中なら、終わってから（3分まで）
      setTimeout(function () {
        if (Date.now() - 始 > 180e3) { たまり = null; return; }
        if (道具.マイク.持ち主() || 道具.声.鳴っているか() || 道具.声.待ち()) return 言う();
        var 名々 = たまり; たまり = null;
        道具.覚えた声.言う(名々.slice(0, 3).map(声の文), 名なしの文, (名々.length > 2 ? 名々.slice(0, 2).join('と') + 'たちから' : 名々.length ? 名々.join('と') + 'から' : '') + 'LINEが来てるよ');
      }, 3000);
    })();
  }
  setTimeout(来たかを見る, 1300); 道具.画面.毎(20000, 来たかを見る, { 隠れても: true });

  // ---------- 既読（この宿の中の印。LINE の既読とは別物で、相手には何も出ない）
  function 未読の数(id) { var t = +既読[id] || 0; return 列に(id).filter(function (x) { return !x.自 && x.時 > t; }).length; }
  var 既読の針 = 0, 既読の変え = false;
  function 既読をしまう(今すぐ) { if (!既読の変え) return; clearTimeout(既読の針); var f = function () { 既読の変え = false; 道具.しまう.そろえて書く('既読', 既読); }; if (今すぐ) f(); else 既読の針 = setTimeout(f, 15000); }
  function 読んだ(id) { var L = 列に(id), t = L.length ? L[L.length - 1].時 : 0; if (t > (+既読[id] || 0)) { 既読[id] = t; 既読の変え = true; 既読をしまう(false); return true; } return false; }
  道具.しまう.そろったら(function (鍵々) { if (鍵々.indexOf('既読') < 0) return; var g = 道具.しまう.そろえて読む('既読', {}) || {}; Object.keys(g).forEach(function (k) { if ((+g[k] || 0) > (+既読[k] || 0)) 既読[k] = +g[k]; }); 聞き手.forEach(function (f) { f(); }); });

  // ---------- 形
  function 二 (n) { return ('0' + n).slice(-2); }
  function 時分(t) { var d = new Date(t); return d.getHours() + ':' + 二(d.getMinutes()); }
  function 日の字(t) { var d = new Date(t), 今 = new Date(), 頭 = function (x) { return new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime(); }, 差 = Math.round((頭(今) - 頭(d)) / 864e5); return 差 === 0 ? '今日' : 差 === 1 ? '昨日' : (d.getMonth() + 1) + '月' + d.getDate() + '日（' + '日月火水木金土'.charAt(d.getDay()) + '）'; }
  function いつ(t) { if (!t) return ''; var 差 = 日の字(t); return 差 === '今日' ? 時分(t) : 差 === '昨日' ? 差 : (new Date(t).getMonth() + 1) + '/' + new Date(t).getDate(); }
  function 顔(id, 名, 大きさ) {
    var s = document.createElement('span'); s.className = '顔の丸 li-顔'; s.style.setProperty('--顔の大きさ', 大きさ + 'px');
    if (顔々[id] === undefined && 橋がある()) 顔々[id] = 窓.LINEの顔(id);
    if (顔々[id]) { var im = document.createElement('img'); im.alt = ''; im.src = 顔々[id]; s.appendChild(im); } else s.textContent = Array.from(String(名 || '?'))[0] || '?';
    return s;
  }
  // 一覧の1行（チャットの部屋の行と同じ骨。名の横に LINE の札）
  function 行(id, 今か, 押す) {
    var h = 部屋々[id], L = 列に(id), 末 = L[L.length - 1], 数 = 未読の数(id);
    var b = document.createElement('button'); b.type = 'button'; b.className = 'ch-部屋の行 li-行'; if (今か) b.setAttribute('aria-current', 'true');
    b.appendChild(顔(id, h.名, 40));
    var 体 = 作る('span', 'ch-部屋の体', b), 上 = 作る('span', 'ch-部屋の上', 体);
    作る('span', 'ch-部屋の名', 上, h.名); 作る('span', 'li-札', 上, 'LINE'); 作る('span', 'ch-部屋の時', 上, 末 ? いつ(末.時) : '');
    var 下 = 作る('span', 'ch-部屋の下', 体); 作る('span', 'ch-部屋の一', 下, 末 ? (末.自 ? 'あなた: ' : h.組 && 末.だれ ? 末.だれ + ': ' : '') + String(末.文).replace(/\s+/g, ' ').slice(0, 60) : '次に LINE が来たら、ここに出るよ');
    if (数) 作る('span', 'ch-部屋の数', 下, 数 > 99 ? '99+' : String(数));
    b.onclick = 押す; return b;
  }
  function 入口(押す) { // 一覧のいちばん下の「＋ LINE の人を選ぶ」。小窓だけ（通知を読めるのはスマホなので）
    var b = document.createElement('button'); b.type = 'button'; b.className = 'li-入口'; b.textContent = '＋ LINE の人を選ぶ'; b.onclick = 押す; return b;
  }

  // ---------- 面（右の話の所に出す）
  var 面 = document.createElement('section'); 面.className = 'li-面';
  var 頭 = 作る('div', 'li-頭', 面), 列 = 作る('div', 'li-列', 面), 足 = 作る('div', 'li-足', 面), 戻る先 = null;
  function もう一度で(b, 字, する) { // 消すボタンは2回押し（1回目で字が変わり、4秒で戻る）
    var 元 = b.textContent, 針 = 0; b.onclick = function () { if (b.hasAttribute('data-本当')) { clearTimeout(針); する(); return; } b.setAttribute('data-本当', ''); b.textContent = 字; 針 = setTimeout(function () { b.removeAttribute('data-本当'); b.textContent = 元; }, 4000); };
  }
  function 丸ボ(親, 字, 組, 押す) { var b = 作る('button', 'li-ボ ' + (組 || ''), 親, 字); b.type = 'button'; if (押す) b.onclick = 押す; return b; }
  function 消す(id) {
    if (!部屋々[id]) return;
    if (橋がある() && スマホの部屋()[id]) { 外した[id] = Date.now(); 道具.しまう.書く('外した', 外した); 窓.LINEを外す(id); 片づけ(id); }
    else 道具.口.LINEの帳({ 部屋を消す: id }).then(function () { 片づけ(id); }, function (e) { 道具.知らせ.出す('消せなかった（' + (e && e.message || e) + '）。もう一度押してみてね'); });
  }
  function 片づけ(id) { delete 部屋々[id]; delete 門.部屋[id]; delete 文々[id]; delete 顔々[id]; if (今の人 === id && 戻る先) 戻る先(); 変わった(); 段を描く(); if (今の人 === '選ぶ') 描く(true); }

  // 開き直したら 読んでいた続きから（チャットと同じ 泡 の 続き）
  var 続 = 道具.泡.続き({ 列: function () { return 列; }, 鍵: function () { return 今の人; }, 見え: function () { return !!今の人 && 今の人 !== '選ぶ' && 列.clientHeight > 0 && 見ている(); }, しまう: 道具.しまう, 選び: '.li-文[data-id]' });
  document.addEventListener('visibilitychange', function () { if (!今の人 || 今の人 === '選ぶ') return; if (document.hidden) 続.覚える(); else 続.見え直した(); });
  window.addEventListener('pagehide', function () { if (今の人 && 今の人 !== '選ぶ') 続.覚える(); });
  function 描く(下へ, 開く) {
    if (今の人 === '選ぶ') return !下へ && 面.querySelector('.li-声の段') ? undefined : 選ぶを描く();
    var id = 今の人, h = 部屋々[id]; if (!h) return;
    var 下にいる = 下へ || 列.scrollHeight - 列.scrollTop - 列.clientHeight < 80, 前の上 = 列.scrollTop, 前の丈 = 列.scrollHeight;
    頭.textContent = ''; 列.textContent = ''; 足.textContent = '';
    頭.appendChild(顔(id, h.名, 34)); var 名 = 作る('div', 'li-名', 頭); 作る('b', '', 名, h.名); 作る('small', '', 名, 'LINE の通知の写し' + (h.組 ? '・グループ' : ''));
    var 消しボ = 丸ボ(頭, '🗑', 'li-消す'); 消しボ.setAttribute('aria-label', 'この部屋を消す'); 消しボ.title = 'この部屋を消す（宿の中の写しだけ。LINE はそのまま）'; もう一度で(消しボ, '写しを全部消す？', function () { 消す(id); });
    var L = 列に(id), 前の日 = '';
    if (L.length >= 60 && !もう無い[id]) 丸ボ(列, '前の話を見る', 'li-前', function () { 前を読む(id, L[0].時); });
    else 作る('p', 'li-断り', 列, 'スマホの通知で読めた文だけが出るよ。写真・スタンプ・自分が LINE で送った文は LINE で見てね。30日たつと消えるよ。');
    L.forEach(function (x) {
      var 日 = 日の字(x.時); if (日 !== 前の日) { 作る('div', 'li-日', 列, 日); 前の日 = 日; }
      var r = 作る('div', 'li-文', 列); r.setAttribute('data-id', String(x.時 || '')); if (x.自) r.setAttribute('data-自', '');
      if (h.組 && !x.自 && x.だれ) 作る('span', 'li-だれ', r, x.だれ);
      var 泡 = 作る('div', 'li-泡', r); if (x.種) { 泡.setAttribute('data-種', x.種); 泡.textContent = x.文; } else 道具.泡.字を置く(泡, x.文);
      作る('time', 'li-時', r, 時分(x.時));
    });
    if (!L.length) 作る('div', 'li-空', 列, 'まだ文はないよ。次に LINE が来たら、ここに出るからね');
    if (戻る先) 丸ボ(足, '‹ 戻る', 'li-戻る', 戻る先);
    if (橋がある()) 丸ボ(足, 'LINE で開く・返事する', 'li-開く', function () { 窓.LINEを開く(id); });
    else 作る('span', 'li-足の字', 足, '返事は、スマホの LINE でね');
    if (開く) 続.戻す(); else if (下にいる) { if (!続.来た()) 列.scrollTop = 列.scrollHeight; } else 列.scrollTop = 前の上 + (列.scrollHeight - 前の丈 > 0 && 前の上 < 40 ? 列.scrollHeight - 前の丈 : 0);
    if (見ている() && 列.clientHeight > 0 && 下にいる && 読んだ(id)) 聞き手.forEach(function (f) { f(); });
  }
  列.addEventListener('scroll', function () { if (今の人 && 今の人 !== '選ぶ' && 列.scrollHeight - 列.scrollTop - 列.clientHeight < 80 && 見ている() && 読んだ(今の人)) 聞き手.forEach(function (f) { f(); }); }, { passive: true });
  function 前を読む(id, t) {
    function 済(列々) { if (!足し合わせる((列々 || []).filter(function (x) { return x.部屋 === id; }))) もう無い[id] = true; 列.scrollTop = 0; 描く(false); }
    if (橋がある()) { var r = 窓.LINEを読む(id, String(t)); 済(r && r.行々); if (!もう無い[id]) return; }
    if (門を読む()) 道具.口.LINEの帳({ 部屋: id, 前: t }).then(function (r) { delete もう無い[id]; 済(r.行々); }, function () { });
  }

  // ---------- 選ぶ画面（面と ⚙ 設定の「LINE」の段で同じ物を使う）
  function 選ぶを描く() {
    頭.textContent = ''; 列.textContent = ''; 足.textContent = '';
    var 名 = 作る('div', 'li-名', 頭); 作る('b', '', 名, 'LINE の人を選ぶ'); 作る('small', '', 名, '選んだ人の LINE だけが、チャットに並ぶよ');
    選ぶの中(列); if (戻る先) 丸ボ(足, '‹ 戻る', 'li-戻る', 戻る先);
  }
  function 選ぶの中(箱) {
    箱.textContent = ''; var v = 様子();
    if (!橋がある()) {
      作る('p', 'li-説明', 箱, 窓.ある() ? 'LINE を映すには、小窓 v2.8 がいるよ。⚙ 設定 → 📲 小窓を入れる から新しくしてね。' : '人を選ぶのは、スマホの小窓（v2.8）でね。選んだ人の部屋は、このパソコンのチャットにも出るよ。');
      Object.keys(部屋々).forEach(function (id) { 選ぶ行(箱, { id: id, name: 部屋々[id].名, group: 部屋々[id].組, on: true, t: 0 }); }); return;
    }
    if (!v.allowed) {
      作る('p', 'li-説明', 箱, 'まず、小窓に「通知を読む許可」を出してね。小窓が読むのは LINE の通知だけで、しまうのは選んだ人の文だけ。');
      var 手 = 作る('ol', 'li-手順', 箱);
      作る('li', '', 手, '下の「許可の画面を開く」を押して、小窓のスイッチを入れる → 「許可」。');
      作る('li', '', 手, '「制限付き設定」と出て入れられない時: 「小窓のアプリ情報を開く」を押す → 右上の ⋮ → 「制限付き設定を許可」 → 1 に戻る。');
      丸ボ(箱, '1. 許可の画面を開く', 'li-大', function () { 窓.LINEの許可(); });
      丸ボ(箱, '2. 小窓のアプリ情報を開く', 'li-大 li-薄', function () { 窓.小窓の設定(); });
      return;
    }
    if (v.err) 作る('p', 'li-困り', 箱, 'パソコンへ届けるのが止まっているよ（' + v.err + '）。' + (/本人確認/.test(v.err) ? '小窓で宿を開き直して本人確認を通すと、' : 'つながると、') + 'ためた ' + (v.waiting || 0) + ' 通が自分で出ていくよ。スマホでは読めるよ。');
    if (v.hidden && Date.now() - v.hidden < 3 * 864e5) 作る('p', 'li-困り', 箱, '中身を隠した LINE の通知が来ているよ（だれからか分からない）。LINE の 設定 → 通知 で、メッセージの内容を出すようにすると映せるよ。');
    var 名々 = 窓.LINEの名前たち() || [], 選んだ = 名々.filter(function (x) { return x.on; }), ほか = 名々.filter(function (x) { return !x.on; });
    if (選んだ.length) { 作る('h4', 'li-見出し', 箱, '映している人'); 選んだ.forEach(function (x) { 選ぶ行(箱, x); }); }
    作る('h4', 'li-見出し', 箱, '最近 LINE が来た人');
    if (!ほか.length) 作る('p', 'li-説明', 箱, 選んだ.length ? 'ほかの人は、LINE が1通来るとここに名前が出るよ。' : '選びたい人から LINE が1通来ると、ここに名前が出るよ（通知を切っている人は出ない）。');
    ほか.forEach(function (x) { 選ぶ行(箱, x); });
    作る('h4', 'li-見出し', 箱, '置き場');
    部.スイッチ(箱, { 字: 'パソコンの宿でも読む（宿の門にも置く）', 値: v.where !== 'phone', 変わる: function (b) { 窓.LINEの置き場(b ? 'inn' : 'phone'); 門.から = 0; 門.部屋 = {}; スマホから(); 変わった(); } });
    作る('p', 'li-説明', 箱, '切ると、文はこのスマホの中だけになって、宿の門に置いた分は消えるよ。選んでいない人は、名前だけをスマホの中に30日おぼえて、文は残さないよ。');
  }
  function 選ぶ行(箱, x) {
    var r = 作る('div', 'li-選ぶ行', 箱); r.appendChild(顔(x.id, x.name, 36));
    var 体 = 作る('div', 'li-選ぶ体', r); 作る('b', '', 体, x.name + (x.group ? '（グループ）' : '')); if (x.t) 作る('small', '', 体, '最後に来たのは ' + 日の字(x.t) + ' ' + 時分(x.t));
    if (x.on && 橋がある()) 丸ボ(r, '🔊', 'li-薄 li-声', function () { 声の段(r, x); }).setAttribute('aria-label', x.name + ' の声を聞く・読みを直す');
    if (x.on) もう一度で(丸ボ(r, '外す', 'li-薄'), '写しも消す？', function () { 消す(x.id); });
    else 丸ボ(r, '映す', '', function () { if (窓.LINEを選ぶ(x.id)) { delete 外した[x.id]; 道具.しまう.書く('外した', 外した); スマホから(); 変わった(); 選ぶの中(箱); } });
  }
  // 🔊: 来た時の声を聞く・読みを直す（選んだ人の行の下に開く）
  function 声の段(行の, x) {
    var 次 = 行の.nextSibling; if (次 && 次.className === 'li-声の段') { 次.remove(); return; }
    var 段 = document.createElement('div'); 段.className = 'li-声の段'; 行の.parentNode.insertBefore(段, 次);
    作る('label', '', 段, '読み（ちがっていたら ひらがなで直してね）'); var 欄 = document.createElement('input'); 欄.type = 'text'; 欄.maxLength = 30; 欄.value = 声の名(x); 欄.setAttribute('aria-label', '名前の読み'); 段.appendChild(欄);
    var 並 = 作る('div', 'li-声の並', 段), 今 = 作る('small', '', 段, ''), 中 = false;
    function 鳴らす(作り直す) {
      if (中) return; var 名 = 欄.value.trim().slice(0, 30), 元 = 呼び名(x); if (!名) 名 = 欄.value = 元;
      if (!名) { 今.textContent = '読みを入れてね'; return; }
      if (名 === 元) delete 読み々[x.id]; else 読み々[x.id] = 名; 道具.しまう.書く('読み', 読み々); 声を頼む(窓.LINEの名前たち());
      中 = true; 今.textContent = 道具.覚えた声.今の子() + 'の声を用意してるよ…';
      道具.覚えた声.聞く(声の文(名), 作り直す).then(function (r) { 中 = false; 今.textContent = r === 'ok' ? '🔊 この声をスマホに覚えたよ' : 'パソコンの声が来なかったよ。パソコンが起きたら、自分で作っておくね'; });
    }
    丸ボ(並, '▶ 聞く', '', function () { 鳴らす(false); }); 丸ボ(並, '作り直す', 'li-薄', function () { 鳴らす(true); });
  }
  var 段 = 道具.設定.置く({ 名前: 'LINE', 絵: '💚', 見えた: function () { 段を描く(true); } });
  function 段が見える() { return !!(段 && 段.isConnected && 段.clientHeight > 0); }
  function 段を描く(必ず) { if (必ず || 段が見える()) 選ぶの中(段); }

  道具.LINE.預ける(Object.freeze({
    面: function () { return 面; },
    部屋たち: function () { return Object.keys(部屋々).map(function (id) { var L = 列に(id); return { id: id, 時: L.length ? L[L.length - 1].時 : +部屋々[id].選んだ時 || 0 }; }); }, // チャットに渡すのは id と時だけ（文は渡さない）
    行: 行, 入口: 入口, 入口がいる: function () { return 橋がある(); },
    名: function (id) { return id === '選ぶ' ? 'LINE の人を選ぶ' : 部屋々[id] ? 部屋々[id].名 : 'LINE'; },
    未読: function () { return Object.keys(部屋々).reduce(function (n, id) { return n + 未読の数(id); }, 0); },
    見せる: function (id, 戻る) { if (今の人 && 今の人 !== '選ぶ') 続.覚える(); 今の人 = id; 戻る先 = 戻る || null; 描く(true, true); if (id !== '選ぶ' && !橋がある() && Date.now() - 門.前 > 20000) 門から(); },
    しまう: function () { if (今の人 && 今の人 !== '選ぶ') 続.覚える(); 今の人 = ''; 頭.textContent = 列.textContent = 足.textContent = ''; },
    変わったら: function (f) { if (typeof f === 'function') 聞き手.push(f); }
  }));
});
