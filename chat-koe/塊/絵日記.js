// 版3（12-18）: 宿を開いて7秒たったら、目録と新しい3日を裏で先に読む
// 絵日記（版2）: 今の宿の 絵日記（本館 v243）と同じ作り・同じ読み方で、新しい宿の窓に「読む」だけを出す塊。
// 顔は3つ: 家（ミニカレンダー・いちばん新しい日の札）→ 月（その月の日を表紙つきの札で並べる）→ 日（題・日付・天気や #タグ・本文・写真の列）。
// 書く・写真を足す・消す・さがす・動画を流す は まだ（宿の書く道を通したあとで足す）。
// 速さ: 目録と1日の字は この端末（しまう）の写しをまず出して、裏で宿に聞き直す（古いまま見せて、そっと新しくする）。
//   写しは小さく保つ: 目録は1日ぶんを縮めて置き、1日の字は 30日・15万字（約300KB）まで。超えたら長く見ていない日から消す。
// 写真は 絵の倉（道具.絵.取る）に頼む: 1回目は宿から切れ切れに読み、2回目からは端末の中からすぐ出す。
// 見本（🧪）のときは、しまう も 絵の倉 も別の棚（見本/）を使い、本物の写しとまぜない。
// 絵日記は人に見せないもの。中身は鍵つきの宿の口からだけ読む（GitHub の中には何も置かない）。
土台.塊を登録({ 名前: '絵日記', 版: 'v3', 道具: ['席', '画面', '口', '部品', '知らせ', '絵', 'しまう', '鍵'], 席: 'ページ', 聞く: [], 出す: [] }, function (道具) {
  var 部 = 道具.部品, 道 = 道具.道, 要 = 部.要, 蔵 = 道具.しまう;
  var 曜 = ['日', '月', '火', '水', '木', '金', '土'];
  var 一枚の上 = 24 * 1048576;          // 写真1枚の上限（切れ切れに読むとき）
  var 日の数の上 = 30, 字の上 = 150000;  // 1日の字の写し: 30日・15万字（UTF-16 で約300KB）まで
  var 升の字の上 = 120000;               // ミニカレンダーの小さな絵（宿が目録に添える data:）の写し
  var 聞き直す間 = 60000;                // 目録を裏で聞き直す間（見えたとき）
  var 印の色 = { '🔴': '#ffc9c2', '🟠': '#ffdcae', '🟡': '#fff09a', '🟢': '#cdeec0', '🔵': '#c6dcff', '🟣': '#e2cdf5', '🟤': '#e3cdb4' };

  // ---- 中の様子
  var 目録 = null, 升 = {}, 読んだ時 = 0, 読む中 = null, 目録の様子 = '', 見本だった = null;
  var 顔 = '', 今の月 = '', 今の日 = '', 月から = false, 世 = 0, ミニを出す = true;
  var 場 = {}; // いまの顔の部品（時・注・中・ミニ・名・本・副題・性）

  var 箱 = 道具.席.ページ({ 名前: '絵日記', 絵: '📔', 見えた: 見えた, 隠れた: function () { 幕を閉じる(); } });
  箱.classList.add('yb', 'nk');
  var 上 = 部.帯(箱), 中 = 部.中(箱);
  中.classList.add('nk-地');

  // ---- 小さな道具
  function 二(n) { return (n < 10 ? '0' : '') + n; }
  function 日の字(d) { return d.getFullYear() + '-' + 二(d.getMonth() + 1) + '-' + 二(d.getDate()); }
  function 今日() { return 日の字(new Date()); }
  function 日の題(日) { var d = new Date(+日.slice(0, 4), +日.slice(5, 7) - 1, +日.slice(8, 10)); return 日 + '（' + 曜[d.getDay()] + '）'; }
  function 添える題(行) { var t = String(行 && 行.題 || '').trim(); return t && !/^\d{4}-\d\d-\d\d$/.test(t) && t !== '（題なし）' ? t : ''; }
  function 動画か(名) { return /\.(mp4|mov|webm|m4v|3gp|mkv)$/i.test(String(名 || '')); }
  function 名の月(名, 日) { var s = String(名 || '').slice(0, 7); return /^\d{4}-\d\d$/.test(s) ? s : String(日 || 今日()).slice(0, 7); }
  function 日々() { return Object.keys(目録 && 目録.日 || {}).filter(function (d) { return /^\d{4}-\d\d-\d\d$/.test(d); }).sort(); }
  function 行の(日) { return 目録 && 目録.日 && 目録.日[日] || null; }
  function 表紙(行) { return 行 ? String(行.表紙 || 行.写真 && 行.写真[0] || '') : ''; }
  function 升の絵(日) { var 行 = 行の(日); if (!行) return ''; var 全 = (行.写真 || []).filter(Boolean), 絵 = 全.filter(function (n) { return !動画か(n); }); return 行.表紙 && !動画か(行.表紙) ? String(行.表紙) : 絵.length ? String(絵[0]) : 表紙(行); }
  function 空に(e) { while (e.firstChild) e.removeChild(e.firstChild); }
  function わけ(e) { return String(e && (e.わけ || e.message || e.err) || e || 'つながらない').slice(0, 60); }
  function 見本か() { try { return !!(道具.鍵 && 道具.鍵.見本か && 道具.鍵.見本か()); } catch (e) { return false; } }
  function 棚() { return 見本か() ? '見本/' : ''; }
  function 呼ぶ(d道, データ) {
    return 道具.口.呼ぶ(d道, データ || {}).then(function (r) { if (!r || r.無 || r.まちがい || r.err) throw (r || { わけ: '返事が空' }); return r; });
  }

  // ---- 端末の写し（しまう）: 目録
  function 行を縮める(x) {
    x = x || {}; var y = {};
    if (x.題) y.題 = String(x.題).slice(0, 80);
    if (Array.isArray(x.写真) && x.写真.length) y.写真 = x.写真.slice(0, 60).map(String);
    if (x.表紙) y.表紙 = String(x.表紙);
    if (x.初め) y.初め = String(x.初め).slice(0, 40);
    if (x.天気) y.天気 = String(x.天気).slice(0, 20);
    if (x.気分) y.気分 = String(x.気分).slice(0, 20);
    if (Array.isArray(x.タグ) && x.タグ.length) y.タグ = x.タグ.slice(0, 4).map(String);
    if (x.更新) y.更新 = x.更新;
    return y;
  }
  function 升を受ける(m) {
    升 = {};
    if (m && typeof m === 'object') Object.keys(m).forEach(function (日) { var x = m[日]; if (x && typeof x.u === 'string' && /^data:image\//.test(x.u) && x.u.length < 20000) 升[日] = { 名: String(x.名 || ''), u: x.u }; });
  }
  function 升を控える() {
    var o = {}, 計 = 0;
    Object.keys(升).sort().reverse().slice(0, 62).forEach(function (日) { var n = 升[日].u.length; if (計 + n > 升の字の上) return; 計 += n; o[日] = 升[日]; });
    return o;
  }
  function 目録を出す() {
    var m = 蔵.読む(棚() + '目録', null);
    if (!m || !m.日 || typeof m.日 !== 'object') return false;
    目録 = { 日: m.日, at: String(m.at || '') }; 升を受ける(m.升);
    return true;
  }
  function 目録をしまう() {
    if (!目録) return;
    var 縮 = {}; Object.keys(目録.日).forEach(function (d) { 縮[d] = 行を縮める(目録.日[d]); });
    var o = { 日: 縮, at: 目録.at, 升: 升を控える(), 置いた: Date.now() };
    if (!蔵.書く(棚() + '目録', o)) { o.升 = {}; if (!蔵.書く(棚() + '目録', o)) { 日の写しを減らす(0, ''); 蔵.書く(棚() + '目録', o); } }
  }
  function 目録の印() { return 目録 ? JSON.stringify([目録.at, 目録.日]) : ''; }

  // ---- 端末の写し（しまう）: 1日の字。札 = {日: {見た, 字}}。長く見ていない日から消す
  function 日の札() { var 札 = 蔵.読む(棚() + '日の札', {}); return 札 && typeof 札 === 'object' ? 札 : {}; }
  function 日の写し(日) {
    var 札 = 日の札(); if (!札[日]) return null;
    var m = 蔵.読む(棚() + '日/' + 日, null);
    return m && typeof m.文 === 'string' ? m : null;
  }
  function 見た印(日) { var 札 = 日の札(); if (札[日]) { 札[日].見た = Date.now(); 蔵.書く(棚() + '日の札', 札); } }
  // 数が 上 を超えるか、字が 字の上 を超えるあいだ、古いものから消す（残す日 は消さない）
  function 日の写しを減らす(上, 残す, 札) {
    札 = 札 || 日の札();
    var 鍵々 = Object.keys(札).sort(function (a, b) { return (+札[a].見た || 0) - (+札[b].見た || 0); });
    var 計 = 鍵々.reduce(function (s, k) { return s + (+札[k].字 || 0); }, 0);
    for (var i = 0; i < 鍵々.length && (Object.keys(札).length > 上 || 計 > 字の上); i++) {
      var k = 鍵々[i]; if (k === 残す) continue;
      計 -= +札[k].字 || 0; delete 札[k]; 蔵.書く(棚() + '日/' + k, null);
    }
    蔵.書く(棚() + '日の札', 札);
    return 札;
  }
  function 日をしまう(日, 文, 更新) {
    文 = String(文 || ''); if (文.length > 字の上) return;
    var 札 = 日の札(); 札[日] = { 見た: Date.now(), 字: 文.length };
    札 = 日の写しを減らす(日の数の上, 日, 札);
    if (!蔵.書く(棚() + '日/' + 日, { 文: 文, 更新: String(更新 || '') })) {
      札 = 日の写しを減らす(Math.floor(日の数の上 / 2), 日, 札); // 端末がいっぱい: 半分にしてもう1回
      if (!蔵.書く(棚() + '日/' + 日, { 文: 文, 更新: String(更新 || '') })) { delete 札[日]; }
    }
    蔵.書く(棚() + '日の札', 札);
  }

  // ---- 宿に聞く: 目録（写しがあれば裏で）
  function 目録を読む() {
    if (読む中) return 読む中;
    var 見 = 見本か();
    読む中 = 呼ぶ(道.絵日記の目録, {}).then(function (r) {
      if (!r.目録 || typeof r.目録.日 !== 'object') throw { わけ: '目録が空' };
      if (見 !== 見本か()) return false;
      var 前 = 目録の印();
      目録 = { 日: r.目録.日 || {}, at: String(r.at || '') }; 升を受ける(r.升);
      読んだ時 = Date.now(); 目録の様子 = '';
      目録をしまう();
      return 目録の印() !== 前;
    }).then(function (変わった) {
      読む中 = null; 帯の字();
      if (変わった) 描き直す();
      setTimeout(先読み, 600);
      return true;
    }, function (e) {
      読む中 = null; 目録の様子 = 'つながらない（' + わけ(e) + '）'; 帯の字();
      if (目録 && 場.注 && (顔 === '家' || 顔 === '月')) 場.注.textContent = '目録がうまく読めなかったよ（' + わけ(e) + '）（いまは前に読んだ目録）';
      throw e;
    });
    帯の字();
    return 読む中;
  }
  // 版3（12-18 ケンジ「開いた瞬間から先に読んでおく」）: 宿を開いて少したったら、窓を開かなくても目録と新しい3日を裏で読む（15分以内に読んでいたら読まない）
  setTimeout(function () { if (道具.鍵.使える() && (!読んだ時 || Date.now() - 読んだ時 > 15 * 60000)) { try { var p = 目録を読む(); if (p && p.catch) p.catch(function () { }); } catch (e) { } } }, 7000);
  // いちばん新しい3日のうち、写しがない日を先に読んでおく
  var 先読み中 = false;
  function 先読み() {
    if (先読み中 || !目録) return; 先読み中 = true;
    var 並 = 日々().reverse().filter(function (d) { return !日の写し(d); }).slice(0, 3);
    (function 次(k) {
      if (k >= 並.length) { 先読み中 = false; return; }
      呼ぶ(道.絵日記の1日, { 日: 並[k] }).then(function (r) { if (typeof r.文 === 'string') 日をしまう(並[k], r.文, r.更新); 次(k + 1); }, function () { 先読み中 = false; });
    })(0);
  }

  // ---- 写真: 宿から切れ切れに来る（{b64, mime, 次}）。つないで Blob にする。宿へは一度に2枚まで
  var 待ち列 = [], 走る = 0;
  function 順に(仕事, 先に) {
    return new Promise(function (ok, ng) { (先に ? 待ち列.unshift : 待ち列.push).call(待ち列, { 仕事: 仕事, ok: ok, ng: ng }); 回す(); });
  }
  function 回す() {
    while (走る < 2 && 待ち列.length) (function (x) {
      走る++;
      Promise.resolve().then(x.仕事).then(function (v) { 走る--; x.ok(v); 回す(); }, function (e) { 走る--; x.ng(e); 回す(); });
    })(待ち列.shift());
  }
  function 写真を読む(月, 名) {
    var かけら = [], 型 = '', 来た = 0;
    function 次(始め) {
      return 道具.口.呼ぶ(道.絵日記の写真, { 月: 月, 名: 名, 始め: 始め }).then(function (r) {
        if (!r || r.無 || typeof r.b64 !== 'string') return null;
        var s = atob(r.b64), u = new Uint8Array(s.length); for (var k = 0; k < s.length; k++) u[k] = s.charCodeAt(k);
        かけら.push(u); 型 = r.mime || 型; 来た += u.length;
        if (来た > 一枚の上) return null;
        if (r.次 != null && +r.次 > 始め) return 次(+r.次);
        return new Blob(かけら, { type: 型 || 'image/jpeg' });
      });
    }
    return 次(0);
  }
  function 絵の鍵(名, 日) { return 棚() + '絵日記/' + 名の月(名, 日) + '/' + 名; }
  // 絵を取る: 読む = 'しない'（端末にある時だけ）・'後'（列のうしろ）・'先'（列の前）
  function 絵を取る(名, 日, 読む) {
    var 月 = 名の月(名, 日);
    return 道具.絵.取る(絵の鍵(名, 日), function () { return 読む === 'しない' ? null : 順に(function () { return 写真を読む(月, 名); }, 読む === '先'); });
  }
  // 見えるところに来たら読む（IntersectionObserver がない所では、すぐ）
  var 見張り = null;
  try { if (window.IntersectionObserver) 見張り = new IntersectionObserver(function (並) { 並.forEach(function (x) { if (x.isIntersecting && x.target.__読む) { var f = x.target.__読む; x.target.__読む = null; 見張り.unobserve(x.target); f(); } }); }, { root: 中, rootMargin: '300px 0px' }); } catch (e) { 見張り = null; }
  function 見えたら(el, f) { if (見張り) { el.__読む = f; 見張り.observe(el); } else f(); }
  // img に絵をはめる。小さな絵（升）があれば先にそれを出す
  function 絵をはめる(img, 名, 日, o) {
    o = o || {};
    var 自分 = 世;
    if (o.升 && 升[日] && 升[日].名 === 名) { img.src = 升[日].u; img.hidden = false; if (o.升だけ) return; }
    // 隠れた img は見張れないので、見えている親（札・升）を見張る。本文の写真はすぐ読む
    var 読む = function () {
      絵を取る(名, 日, o.読む || '後').then(function (u) {
        if (世 !== 自分 && !img.isConnected) return;
        if (u) { img.src = u; img.hidden = false; if (o.できた) o.できた(); }
        else if (!img.src) { img.hidden = true; if (o.だめ) o.だめ(); }
      }, function () { if (!img.src) { img.hidden = true; if (o.だめ) o.だめ(); } });
    };
    if (o.すぐ || !img.parentNode) 読む(); else 見えたら(img.parentNode, 読む);
  }

  // ---- 顔を替える（上の帯と中を作り直す）
  function 顔替え(名) {
    世++; 顔 = 名; 場 = {}; 幕を閉じる();
    空に(上); 空に(中); 中.scrollTop = 0;
    if (見張り) { try { 見張り.disconnect(); } catch (e) { } }
    箱.setAttribute('data-顔', 名);
    return 中;
  }
  function 題の板(親, 字) { return 要('div', 'nk-題', 親, 字); }
  function 帯の字() {
    if (!場.時) return;
    場.時.textContent = 読む中 ? '読みこみ中…' : 目録 && 目録.at ? String(目録.at).slice(5, 16).replace('-', '/') + ' の目録' + (読んだ時 ? '' : '（前に読んだ写し）') : 目録の様子 || '';
  }
  function 描き直す() {
    if (顔 === '家') 家の中を描く();
    else if (顔 === '月') { 月の中を描く(); }
    else if (顔 === '日' && 場.副題) { var t = 添える題(行の(今の日)); if (t && !場.副題.textContent) { 場.副題.textContent = t; 場.副題.hidden = false; } }
    ミニを描く();
  }
  // 目録がまだない（写しもない）ときは、部品の読みこみ（読んでいるよ… ／ 🔄 もう一度）を出す
  function 目録を待つ(親) {
    if (目録) return false;
    var 自分 = 世;
    部.読みこみ(親, function () { return 目録を読む(); }, function () { if (世 === 自分 && 目録 && 親.querySelector('.部-読みこみ')) 描き直す(); }).読む();
    return true;
  }

  // ---- 家: ミニカレンダーと、いちばん新しい日の札
  function 家を描く() {
    var 紙 = 顔替え('家'); 月から = false;
    if (!今の月) 今の月 = 今日().slice(0, 7);
    部.ボタン(上, { 絵: '🗓', 形: '丸', 題: 'ミニカレンダー', 押す: function () { ミニを出す = !ミニを出す; 場.ミニ.hidden = !ミニを出す; ミニを描く(); } });
    場.時 = 部.様子(上, ''); 場.時.classList.add('nk-時');
    題の板(紙, '📔 絵日記');
    場.ミニ = 要('div', 'nk-ミニ', 紙); 場.ミニ.hidden = !ミニを出す;
    場.注 = 要('div', 'nk-注', 紙);
    場.中 = 要('div', 'nk-家', 紙);
    帯の字(); 家の中を描く(); ミニを描く();
  }
  function 家の中を描く() {
    if (顔 !== '家' || !場.中) return;
    var 箱2 = 場.中; 空に(箱2);
    if (目録を待つ(箱2)) return;
    var 新 = 日々().pop();
    if (新) 新しい日の札(箱2, 新);
    else 部.空(箱2, 'まだ日記がないよ');
    要('p', 'nk-小', 箱2, '🗓 月のボタンで、日のカレンダーがその月に切りかわるよ（同じ月をもう一度押すと、その月の一覧へ。日の升を押すと、その日の日記へ）');
  }
  // いちばん新しい日の札（左に表紙、右に 日・題・日付と天気とタグ・書き出し）。形は部品のタイルを借りる
  function 新しい日の札(親, 日) {
    var 行 = 行の(日) || {};
    var b = 部.タイル(親, { 絵: '📔', 字: '', 押す: function () { 日を開く(日); } });
    b.classList.add('nk-札'); b.setAttribute('data-日', 日);
    表紙を置く(b, 升の絵(日), 日);
    var s = b.querySelector('.部-タイルの字'); s.textContent = 日の題(日);
    if (添える題(行)) 要('small', 'nk-札の題', s, 添える題(行));
    要('small', '', s, 日.replace(/-/g, '/') + (行.天気 ? ' ・ ' + 行.天気 : '') + ((行.タグ || []).length ? ' ・ #' + 行.タグ.slice(0, 4).join(' #') : ''));
    if (行.初め) 要('small', '', s, String(行.初め).slice(0, 60));
    return b;
  }
  // 札の表紙: 📔 の上に絵を重ね、読めたら絵だけにする
  function 表紙を置く(b, 名, 日) {
    if (!名) return;
    var 絵の字 = b.querySelector('.部-タイルの絵');
    var img = 要('img', 'nk-表紙', null); img.alt = ''; img.decoding = 'async'; img.hidden = true;
    b.insertBefore(img, b.firstChild);
    if (動画か(名)) { 要('i', 'nk-動', b, '▶'); }
    絵をはめる(img, 名, 日, { 升: true, 読む: 動画か(名) ? 'しない' : '後', できた: function () { if (絵の字) 絵の字.hidden = true; } });
    if (img.src && 絵の字) 絵の字.hidden = true;
  }

  // ---- ミニカレンダー（年 ‹ › ・12か月・その月の日の升）
  function ミニを描く() {
    if (!場.ミニ || 場.ミニ.hidden) return;
    var 窓 = 場.ミニ; 空に(窓);
    var 全 = 日々(), 今月 = 今日().slice(0, 7), 年 = +今の月.slice(0, 4);
    var 最古 = 全.length ? +全[0].slice(0, 4) : 年, 今年 = +今月.slice(0, 4); if (最古 > 年) 最古 = 年; if (今年 < 年) 今年 = 年;
    var 帯 = 要('div', 'nk-ミニ年', 窓);
    var 前 = 部.ボタン(帯, { 絵: '‹', 形: '丸', 題: '前の年', 押す: function () { ミニの年(-1); } }); if (年 <= 最古) 前.disabled = true;
    要('b', '', 帯, 年 + '年');
    var 後 = 部.ボタン(帯, { 絵: '›', 形: '丸', 題: '次の年', 押す: function () { ミニの年(1); } }); if (年 >= 今年) 後.disabled = true;
    var 数 = {}; 全.forEach(function (d) { 数[d.slice(0, 7)] = (数[d.slice(0, 7)] || 0) + 1; });
    var 月々 = 要('div', 'nk-ミニ月', 窓);
    for (var m = 1; m <= 12; m++) (function (m) {
      var 月 = 年 + '-' + 二(m), b = 要('button', '', 月々); b.type = 'button'; b.setAttribute('data-月', 月);
      b.appendChild(document.createTextNode(m + '月'));
      if (数[月]) { b.setAttribute('data-ある', ''); 要('small', '', b, 数[月] + '日'); }
      if (月 === 今月) b.setAttribute('data-今', '');
      if (月 === 今の月) b.setAttribute('aria-current', 'true');
      if (月 > 今月) b.disabled = true;
      else b.onclick = function () {
        if (月 === 今の月 && 顔 === '家') { 月を描く(月); return; }
        今の月 = 月; if (顔 === '月') 月の中を描く(); ミニを描く();
      };
    })(m);
    var y = +今の月.slice(0, 4), mo = +今の月.slice(5, 7) - 1, 一日 = new Date(y, mo, 1).getDay(), 末 = new Date(y, mo + 1, 0).getDate();
    var 盤 = 要('div', 'nk-ミニ日', 窓);
    曜.forEach(function (w) { 要('div', '', 盤, w); });
    for (var k = 0; k < 一日; k++) 要('div', '', 盤);
    for (var d = 1; d <= 末; d++) (function (日, n) {
      var b = 要('button', '', 盤); b.type = 'button'; b.setAttribute('data-日', 日);
      var 名 = 升の絵(日);
      if (名 && !動画か(名)) {
        var img = 要('img', '', b); img.alt = ''; img.hidden = true;
        // 升は小さいので、宿の小さな絵（升）か、端末にもうある絵だけを使う（升のために宿から写真を読まない）
        絵をはめる(img, 名, 日, { 升: true, 升だけ: !!(升[日] && 升[日].名 === 名), 読む: 'しない', できた: function () { b.setAttribute('data-絵', ''); } });
        if (img.src) b.setAttribute('data-絵', '');
      }
      要('span', 'nk-日の字', b, String(n));
      if (日 === 今日()) b.setAttribute('data-今日', '');
      if (行の(日)) { b.setAttribute('data-ある', ''); b.setAttribute('aria-label', 日の題(日) + ' 日記あり'); b.onclick = function () { 日を開く(日); }; }
      else b.disabled = true;
    })(今の月 + '-' + 二(d), d);
    部.ボタン(窓, { 字: 'とじる', 絵: '✖', 形: '小', 押す: function () { ミニを出す = false; 窓.hidden = true; } });
  }
  function ミニの年(n) {
    var 新 = (+今の月.slice(0, 4) + n) + '-' + 今の月.slice(5, 7), 今月 = 今日().slice(0, 7);
    今の月 = 新 > 今月 ? 今月 : 新;
    if (顔 === '月') 月の中を描く();
    ミニを描く();
  }

  // ---- 月: その月の日を、表紙つきの札で新しい順に
  function 月を描く(月) {
    if (月) 今の月 = 月;
    var 紙 = 顔替え('月'); 月から = true;
    部.ボタン(上, { 字: 'もどる', 絵: '📔', 形: '戻る', 押す: 家を描く });
    部.ボタン(上, { 字: '古', 絵: '‹', 形: '小', 題: '古い月へ', 押す: function () { 月を動かす(-1); } });
    部.ボタン(上, { 字: '新', 絵: '›', 形: '小', 題: '新しい月へ', 押す: function () { 月を動かす(1); } });
    部.ボタン(上, { 絵: '🗓', 形: '丸', 題: 'ミニカレンダー', 押す: function () { 場.ミニ.hidden = !場.ミニ.hidden; ミニを描く(); } });
    題の板(紙, '📔 絵日記');
    場.名 = 要('div', 'nk-月の名', 紙);
    場.ミニ = 要('div', 'nk-ミニ', 紙); 場.ミニ.hidden = true;
    場.注 = 要('div', 'nk-注', 紙);
    場.中 = 要('div', '', 紙);
    月の中を描く();
  }
  function 月を動かす(n) {
    var d = new Date(+今の月.slice(0, 4), +今の月.slice(5, 7) - 1 + n, 1);
    今の月 = d.getFullYear() + '-' + 二(d.getMonth() + 1);
    月の中を描く(); ミニを描く();
  }
  function 月の中を描く() {
    if (顔 !== '月' || !場.中) return;
    var 月 = 今の月, 並 = 日々().filter(function (d) { return d.slice(0, 7) === 月; }).reverse();
    場.名.textContent = 月.slice(0, 4) + '年' + (+月.slice(5, 7)) + '月（' + 並.length + ' 日）';
    var 箱2 = 場.中; 空に(箱2);
    if (目録を待つ(箱2)) return;
    if (!並.length) { 部.空(箱2, 'この月の日記はまだないよ'); return; }
    var 板 = 部.タイルたち(箱2); 板.classList.add('nk-月の板');
    並.forEach(function (日) {
      var 行 = 行の(日) || {};
      var b = 部.タイル(板, { 絵: '📔', 字: '', 押す: function () { 日を開く(日); } });
      b.classList.add('nk-月の札'); b.setAttribute('data-日', 日);
      表紙を置く(b, 升の絵(日), 日);
      var s = b.querySelector('.部-タイルの字'); s.textContent = 日の題(日);
      if (添える題(行)) 要('small', 'nk-札の題', s, 添える題(行));
      if (行.初め) 要('small', '', s, String(行.初め).slice(0, 40));
      if ((行.写真 || []).length > 1) 要('em', 'nk-枚', b, '📷' + 行.写真.length);
      b.setAttribute('aria-label', 日の題(日) + ' 日記あり');
    });
  }

  // ---- 日: 題・副題・日付・天気や #タグ・本文（写真はその場所に）
  function 日を開く(日) {
    var 紙 = 顔替え('日'); 今の日 = 日; 今の月 = 日.slice(0, 7);
    var 行 = 行の(日) || {}, 自分 = 世;
    部.ボタン(上, { 字: 'もどる', 絵: '📔', 形: '戻る', 押す: function () { if (月から) 月を描く(); else 家を描く(); } });
    場.時 = 部.様子(上, ''); 場.時.classList.add('nk-時');
    題の板(紙, 日の題(日));
    場.副題 = 要('div', 'nk-副題', 紙, 添える題(行)); 場.副題.hidden = !場.副題.textContent;
    要('div', 'nk-小 nk-日付', 紙, 日.replace(/-/g, '/'));
    場.注 = 要('div', 'nk-注', 紙);
    場.性 = 要('div', 'nk-性', 紙);
    場.本 = 要('div', 'nk-本文', 紙);
    var 写し = 日の写し(日), 描いた = null;
    function 描く(文) {
      if (世 !== 自分 || 文 === 描いた) return;
      描いた = 文; 本文を描く(日, 文);
    }
    if (写し) { 描く(写し.文); 見た印(日); }
    // 目録の更新と写しの更新が同じで、目録がいま読んだものなら、聞き直さない
    if (写し && 行.更新 && 読んだ時 && String(写し.更新) === String(行.更新)) return;
    var 始め = Date.now();
    if (!写し) {
      // 写しがないとき: 先に目録の写真だけ並べておき、字は部品の読みこみで待つ
      var 先の絵 = (行.写真 || []).filter(Boolean);
      if (先の絵.length) { var 仮 = 要('div', 'nk-文', 場.本); 絵の列(仮, 先の絵, 日); }
      部.読みこみ(場.本, function () { return 呼ぶ(道.絵日記の1日, { 日: 日 }); }, function (親, r) {
        if (世 !== 自分) return;
        var 文 = typeof r.文 === 'string' ? r.文 : '';
        日をしまう(日, 文, r.更新);
        if (!文.trim()) { 空に(場.本); 部.空(場.本, 'この日は字がないよ'); return; }
        描く(文); 場.時.textContent = '⏱ ' + ((Date.now() - 始め) / 1000).toFixed(1) + '秒で開いたよ';
      }).読む();
      return;
    }
    場.時.textContent = '新しくしているよ…';
    呼ぶ(道.絵日記の1日, { 日: 日 }).then(function (r) {
      if (typeof r.文 !== 'string') throw { わけ: '字がない' };
      日をしまう(日, r.文, r.更新);
      if (世 !== 自分) return;
      場.時.textContent = r.文 === 写し.文 ? '' : '新しくしたよ';
      描く(r.文);
    }, function (e) {
      if (世 !== 自分) return;
      場.時.textContent = '前に読んだ写し（' + わけ(e) + '）';
    });
  }
  function 本文を描く(日, 文) {
    var h = 頭(文);
    空に(場.性); 空に(場.本);
    if (h.title && h.title !== 日 && !/^\d{4}-\d\d-\d\d$/.test(String(h.title).trim())) { 場.副題.textContent = String(h.title); 場.副題.hidden = false; }
    [h.weather && '天気 ' + h.weather, h.mood && '気分 ' + h.mood].concat(並び(h.tags).map(function (x) { return '#' + x; })).filter(Boolean).forEach(function (x) { 要('span', '', 場.性, x); });
    場.性.hidden = !場.性.firstChild;
    var 本 = 本文だけ(文);
    if (!本.trim()) { 部.空(場.本, 'この日は字がないよ'); return; }
    md(場.本, 本, 日);
    絵の数を付ける(場.本);
  }

  // ---- 文の読み方（今の宿の nikMd と同じ決まり。書きかえはしない）
  function 本文だけ(t) { return String(t || '').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').replace(/^---\n[\s\S]*?\n---\n?/, ''); }
  function 頭(t) {
    var m = /^---\n([\s\S]*?)\n---/.exec(String(t || '').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n')), o = {};
    if (!m) return o;
    var 鍵 = '', 下 = null;
    m[1].split('\n').forEach(function (l) {
      var y = /^\s+-\s*(.*)$/.exec(l);
      if (y && 下) { 下.push(y[1].trim()); o[鍵] = '[' + 下.join(', ') + ']'; return; }
      var x = /^([A-Za-z]+):\s*(.*)$/.exec(l); 下 = null;
      if (x) { 鍵 = x[1]; o[鍵] = x[2].trim(); if (!o[鍵]) 下 = []; }
    });
    return o;
  }
  function 並び(s) { var m = /^\[(.*)\]$/.exec(String(s || '').trim()); return (m ? m[1] : String(s || '')).split(',').map(function (x) { return x.trim().replace(/^["']|["']$/g, ''); }).filter(Boolean); }
  function 升目(l) { return l.replace(/^\s*\|/, '').replace(/\|\s*$/, '').split('|').map(function (c) { return c.trim(); }); }
  function 空きの数(空数, 前の絵か, 次の絵か) { 空数 = +空数 || 0; if (前の絵か && 次の絵か) return 空数; return 空数 >= 2 ? 空数 - 1 : 0; }
  var 絵だけの行 = /^\s*(!\[\[[^\]]+\]\]\s*)+$/;
  function md(親, 本文, 日) {
    var 箱2 = 要('div', 'nk-文', 親), 行 = String(本文 || '').split('\n'), i = 0;
    while (i < 行.length) {
      var l = 行[i];
      if (/^\s*$/.test(l)) {
        var 空数 = 0; while (i < 行.length && /^\s*$/.test(行[i])) { 空数++; i++; }
        var 前 = 箱2.lastChild, 前の絵か = !!(前 && 前.classList && 前.classList.contains('nk-絵たち')), 次の絵か = i < 行.length && 絵だけの行.test(行[i]);
        for (var k = 0, 空き = 空きの数(空数, 前の絵か, 次の絵か); k < 空き; k++) 要('p', 'nk-空き', 箱2, '\u00a0');
        continue;
      }
      if (絵だけの行.test(l)) {
        var 名々 = [];
        while (i < 行.length && 絵だけの行.test(行[i])) { 行[i].replace(/!\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g, function (_, n) { 名々.push(n.trim()); return ''; }); i++; }
        絵の列(箱2, 名々, 日);
        continue;
      }
      if (/^\s*```/.test(l)) { var c = []; i++; while (i < 行.length && !/^\s*```/.test(行[i])) c.push(行[i++]); i++; 要('pre', '', 箱2, c.join('\n')); continue; }
      var h = /^(#{1,6})\s+(.*)$/.exec(l);
      if (h) { 飾り(要(h[1].length <= 2 ? 'h4' : 'h5', '', 箱2), h[2], 日); i++; continue; }
      if (/^\s*([-*_])\1{2,}\s*$/.test(l)) { 要('hr', '', 箱2); i++; continue; }
      if (/^\s*\|/.test(l)) {
        var 横 = 要('div', 'nk-横', 箱2), tb = 要('table', '', 横), 見出し行 = true;
        横.setAttribute('data-払いなし', '');
        while (i < 行.length && /^\s*\|/.test(行[i])) {
          var r = 行[i++]; if (/^\s*\|[\s:|-]+\|?\s*$/.test(r)) continue;
          var tr = 要('tr', '', tb); 升目(r).forEach(function (x) { 飾り(要(見出し行 ? 'th' : 'td', '', tr), x, 日); }); 見出し行 = false;
        }
        continue;
      }
      if (/^\s*>/.test(l)) { var q = []; while (i < 行.length && /^\s*>/.test(行[i])) q.push(行[i++].replace(/^\s*>\s?/, '')); 飾り(要('blockquote', '', 箱2), q.join(' '), 日); continue; }
      var 順 = /^\s*\d+[.)]\s+/.test(l);
      if (順 || /^\s*[-*]\s+/.test(l)) {
        var ul = 要(順 ? 'ol' : 'ul', '', 箱2), 型 = 順 ? /^\s*\d+[.)]\s+/ : /^\s*[-*]\s+/;
        while (i < 行.length && 型.test(行[i])) { 飾り(要('li', '', ul), 行[i].replace(型, '').replace(/^\[[ xX]\]\s*/, function (m) { return /[xX]/.test(m) ? '☑ ' : '☐ '; }), 日); i++; }
        continue;
      }
      var p = [];
      while (i < 行.length && !/^\s*$/.test(行[i]) && !/^\s*(```|#{1,6}\s|\||>|[-*]\s|\d+[.)]\s)/.test(行[i]) && !絵だけの行.test(行[i])) p.push(行[i++]);
      if (!p.length) p.push(行[i++]);
      var 段 = 要('p', '', 箱2);
      p.forEach(function (x, k) { if (k) 要('br', '', 段); 飾り(段, x, 日); });
    }
    return 箱2;
  }
  // 行の中の飾り: ![[絵]]・[[つなぎ]]・==印==・**太字**・~~消し~~・`符`・[字](先)
  function 飾り(親, 文, 日) {
    String(文 == null ? '' : 文).split(/(!\[\[[^\]]+\]\]|\[\[[^\]]+\]\]|==[^=]+==|\*\*[^*]+\*\*|~~[^~]+~~|`[^`]+`|!?\[[^\]]*\]\([^)]*\))/).forEach(function (p) {
      if (!p) return;
      var m;
      if ((m = /^!\[\[([^\]|]+)(?:\|[^\]]*)?\]\]$/.exec(p))) { 絵の列(親, [m[1].trim()], 日, true); return; }
      if ((m = /^\[\[([^\]|]+)(?:\|([^\]]*))?\]\]$/.exec(p))) {
        var 先 = m[1].trim(), s = 要('span', 'nk-つなぎ', 親, '🔗 ' + (m[2] || 先).trim());
        var 先の日 = (/^(\d{4}-\d\d-\d\d)/.exec(先) || [])[1];
        if (先の日 && 行の(先の日)) { s.setAttribute('role', 'link'); s.tabIndex = 0; s.setAttribute('data-先', 先の日); s.onclick = function () { 日を開く(先の日); }; }
        return;
      }
      if (/^==[^=]+==$/.test(p)) {
        var 中2 = p.slice(2, -2), 色 = '🟡', 色頭 = /^(🔴|🟠|🟡|🟢|🔵|🟣|🟤)/.exec(中2);
        if (色頭) { 色 = 色頭[1]; 中2 = 中2.slice(色頭[1].length); }
        var mk = 要('mark', '', 親); mk.setAttribute('data-色', 色); mk.style.background = 印の色[色]; 飾り(mk, 中2, 日); return;
      }
      if (/^!?\[[^\]]*\]\([^)]*\)$/.test(p)) { 親.appendChild(document.createTextNode(p.replace(/^!?\[([^\]]*)\].*$/, '$1'))); return; }
      if (/^\*\*[^*]+\*\*$/.test(p)) 要('b', '', 親, p.slice(2, -2));
      else if (/^~~[^~]+~~$/.test(p)) 要('s', '', 親, p.slice(2, -2));
      else if (/^`[^`]+`$/.test(p)) 要('code', '', 親, p.slice(1, -1));
      else 親.appendChild(document.createTextNode(p));
    });
    return 親;
  }
  // 写真の列: 続いた写真は1つの列にして、横にめくる（今の宿と同じ）
  function 絵の列(親, 名々, 日, 行の中) {
    var 列 = 要(行の中 ? 'span' : 'div', 'nk-絵たち', 親);
    列.setAttribute('data-払いなし', '');
    名々.forEach(function (名) { 絵の札(列, 名, 日); });
    return 列;
  }
  function 絵の札(列, 名, 日) {
    var 札 = 要('span', 'nk-絵', 列, null); 札.setAttribute('data-絵', 名); 札.title = 名;
    var 仮 = 要('span', 'nk-絵の仮', 札, 動画か(名) ? '🎞️' : '🖼️');
    if (動画か(名)) { 要('i', '', 札, '▶'); 札.onclick = function () { 道具.知らせ.出す('🎬 動画は、今は宿の絵日記で見てね'); }; return 札; }
    var img = 要('img', '', 札); img.alt = ''; img.decoding = 'async'; img.loading = 'lazy'; img.hidden = true;
    絵をはめる(img, 名, 日, { 読む: '先', すぐ: true, できた: function () { 仮.hidden = true; }, だめ: function () { 仮.textContent = '🖼️ 読めなかったよ'; } });
    札.onclick = function () { if (img.src) 大きく(列, 名); };
    return 札;
  }
  // 2枚以上の列には「写真 1 / 3 ← 横にめくる」を付ける
  function 絵の数を付ける(親) {
    Array.prototype.forEach.call(親.querySelectorAll('div.nk-絵たち'), function (列) {
      var 数 = 列.querySelectorAll('.nk-絵').length; if (数 < 2) return;
      var 字 = 要('p', 'nk-絵の数', null);
      function 書く() { var n = 列.clientWidth ? Math.round(列.scrollLeft / 列.clientWidth) + 1 : 1; 字.textContent = '写真 ' + Math.min(数, Math.max(1, n)) + ' / ' + 数 + '　← 横にめくる'; }
      書く(); 列.addEventListener('scroll', 書く, { passive: true });
      列.parentNode.insertBefore(字, 列.nextSibling);
    });
  }

  // ---- 大きく見る（その日の写真を ‹ › でめくる。ふわっと出さない）
  var 幕 = null;
  function 大きく(列, 名) {
    幕を閉じる();
    var 全 = Array.prototype.slice.call(場.本.querySelectorAll('.nk-絵[data-絵]')).map(function (e) { return e.getAttribute('data-絵'); }).filter(function (n) { return !動画か(n); });
    var i = Math.max(0, 全.indexOf(名)), 日 = 今の日;
    幕 = 要('div', 'nk-幕', 箱); 幕.setAttribute('data-払いなし', ''); 幕.setAttribute('role', 'dialog');
    var img = 要('img', '', 幕); img.alt = '';
    var 下 = 要('div', 'nk-幕の帯', 幕);
    var 前 = 部.ボタン(下, { 絵: '‹', 形: '丸', 題: '前の写真', 押す: function () { 見せる(i - 1); } });
    var 字 = 要('span', 'nk-幕の字', 下, '');
    var 次 = 部.ボタン(下, { 絵: '›', 形: '丸', 題: '次の写真', 押す: function () { 見せる(i + 1); } });
    部.ボタン(下, { 字: 'とじる', 絵: '✖', 形: '小', 押す: 幕を閉じる });
    function 見せる(k) {
      if (k < 0 || k >= 全.length) return; i = k;
      字.textContent = (i + 1) + ' / ' + 全.length; 前.disabled = i <= 0; 次.disabled = i >= 全.length - 1;
      img.removeAttribute('src');
      絵を取る(全[i], 日, '先').then(function (u) { if (幕 && u) img.src = u; });
    }
    見せる(i);
  }
  function 幕を閉じる() { if (幕 && 幕.parentNode) 幕.parentNode.removeChild(幕); 幕 = null; }
  document.addEventListener('keydown', function (e) { if (幕 && e.key === 'Escape') 幕を閉じる(); });

  // ---- 見えたとき: 写しをすぐ出し、裏で聞き直す
  function 見えた() {
    var 見 = 見本か();
    if (見本だった !== null && 見 !== 見本だった) { 目録 = null; 升 = {}; 読んだ時 = 0; 顔 = ''; 今の月 = ''; }
    見本だった = 見;
    if (!目録) 目録を出す();
    if (!顔) 家を描く();
    if (!読む中 && Date.now() - 読んだ時 > 聞き直す間) 目録を読む().catch(function () { });
  }
});
