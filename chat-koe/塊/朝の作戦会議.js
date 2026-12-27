// 朝の一枚（版4: 12-23 けんじ「朝の一枚は宿のやつね。もうちょい豪華にしたいな。で、チャットの中のメニューの一つに入れようかな」）:
//   前の宿の「朝の一枚」と「作戦会議」の2枚を、豪華な1枚にまとめた。入口は チャットの左のメニューの 🌅（土台の 左の品）と、前からのマスコットメニュー。
//   ・名前は 朝の一枚 と見せる。塊・ページの鍵は 朝の作戦会議 のまま（メニューの並びや覚えた窓の形を崩さない）
//   ・前の宿の「朝の一枚」は パソコンの夜の番が書く 朝の一枚.md を読む物で、12-18 から書かれていない。だから もらうのをやめて、宿がいま持っている本物から ここで組む:
//     今日の作戦（天気・警報・予定・あーちゃん・タスク・期限）／進捗の行（きのうから今朝までに できたこと）／絵日記の目録（あの日の1枚）
//   ・AI は呼ばない・門の倉にも書かない（お金も書きこみも増えない）。新しい絵も足さない（空は広間の窓の景色、人は立ち絵の使い回し）。ずっと動く飾りは置かない
//   ・書くのは1つだけ: タスクの □ を押した時の やることを済ませる（4秒は もどす で取り消せる）
// 宿の返事（朝の作戦会議/今日）の形: {date, at, weather{icon,place,label,now,max,min,pop,parts[{t,icon,label,temp,pop}],tomorrow},
//   alert{place, warn[{n,lv}], tc[{no,name,where,risk,strong,hpa,wind,course,speed,say}], eq[{at,where,maxi}]},
//   events[{t,all,s,e,k,場}], mine{tomorrow{day,events,go,back}}, partner{today,tomorrow}, tasks{items[{l,id,t,due,g}],total,err}, dues[{day,t}], 隠す, err}
// 読みこみ・もう一度・ボタンは 部品 から借りる（横の仕組み）。見た目は 骨組み.css の as-* だけ。
// 版7（12-24）: 裏で先に読んだ後（宿を開いて6秒〜5分）に開くと、真っ白のままだった。まだ描いていなければ 必ず描く
// 版8（12-24 けんじ「直すとこまでやってほしい」）: 当番のひとことの下に「宿の様子」の1行。毎朝の見まわり（門の yado-mimawari.js、AIなし）の結果を読むだけ:
//   直したよ（見まわり/直した帳.json。直した係が書く）→ けんじの手がいる → いま見ている → 宿は元気 → 見まわりがまだ（10時をすぎても来ない日だけ）。読めない時は 何も出さない（元気とは言わない）
// 版9（12-27 夜 けんじ「予定が終わったら声を出す、できる？ 朝の1枚にも 何時に始まって何時に終わりって出してもらってるから、それをベースに」）: 読んだ予定の「時刻だけ」を 今日の予定 として貸す（音の元栓が借りる）。題・場所・だれとの予定かは 渡さない
土台.塊を登録({ 名前: '朝の作戦会議', 版: 'v9', 道具: ['席', '画面', '口', '部品', '知らせ', 'しまう', '絵', '鍵', '掲示板', '動く絵', '今日の予定'], 席: 'ページ', 聞く: ['質問の数', '暦に入った'], 出す: [] }, function (道具) {
  var 部 = 道具.部品, 道 = 道具.道, 要 = 部.要, 蔵 = 道具.しまう;
  var 当番たち = ['愛莉', 'ミスト', '奈央', 'ヒナタ', 'セツナ'];
  var 立ち絵 = { 愛莉: '絵/C_愛莉.webp', ミスト: '絵/C_ミスト.webp', 奈央: '絵/C_奈央.webp', ヒナタ: '絵/C_ヒナタ.webp', セツナ: '絵/セツナ/ポーズ_手をふる.webp' };
  var 曜 = '日月火水木金土', 分 = null, 読んだ時 = 0, もっと = false, 今の針 = 0, 塗り直す = [], 見えている = false;
  var 宿の分 = null, 日記の分 = null, 番の数 = null, 横の時 = 0;
  // 宿と同じ「日」: 朝6時（日本）で日が変わる
  function 今日() { return new Date(Date.now() + 3 * 36e5).toISOString().slice(0, 10); }
  function 日付(s) { var m = /^\d{4}-(\d{2})-(\d{2})/.exec(String(s || '')); return m ? +m[1] + '/' + +m[2] : String(s || ''); }
  // ---------------- 宿の様子の1行
  var 様子の分 = null, 様子の時 = 0, 様子の箱 = null;
  function 直した行(帳) { return ((帳 && Array.isArray(帳.列)) ? 帳.列 : []).filter(function (x) { return x && x.文 && +x.時 && Date.now() - x.時 < 30 * 36e5 && x.時 <= Date.now() + 6e5; }).sort(function (a, b) { return b.時 - a.時; }); }
  function 様子の字(y) {
    if (!y) return null; var 札 = y.札, 直 = 直した行(y.帳), 暦 = new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10), けさ = 札 && 札.日 === 暦, 時 = けさ && 札.時 ? new Date(札.時 + 9 * 36e5).toISOString().slice(11, 16).replace(/^0/, '') : '';
    if (けさ && 札.様子 === '手がいる') return ['🙋', 'けんじの手がいる所があるよ: ' + ((札.手 || []).join('・') || '宿') + '。くわしくは セツナが話すね', '手'];
    if (直.length) return ['🔧', '直したよ: ' + 直.slice(0, 2).map(function (x) { return String(x.文).slice(0, 60); }).join('／') + (直.length > 2 ? ' ほか' + (直.length - 2) + 'こ' : ''), '直'];
    if (けさ && 札.様子 === '見ている') return ['🔍', '気になる所を見つけたから、セツナが見ているよ', '見'];
    if (けさ && 札.様子 === '元気') return ['🏠', '宿は元気だよ（' + 時 + ' に見まわったよ）', '元気'];
    return y.札を読めた && 日本().時 >= 10 ? ['💤', 'けさの見まわりが、まだ来ていないよ', 'まだ'] : null;
  }
  function 様子を塗る() { if (!様子の箱) return; var x = 様子の字(様子の分); 様子の箱.hidden = !x; if (!x) return; 様子の箱.setAttribute('data-様', x[2]); 様子の箱.textContent = ''; 要('span', '', 様子の箱, x[0]); 要('span', '', 様子の箱, x[1]); }
  function 様子を読む() { // 5分に1回まで。線があれば線で（門の呼びは増えない）
    if (Date.now() - 様子の時 < 300000 || 見本か()) return; 様子の時 = Date.now(); var y = { 札: null, 札を読めた: false, 帳: null };
    Promise.all([
      道具.口.門がある() ? 道具.口.門の帳({ 共: { 読む: ['見まわり'] } }).then(function (r) { if (!r || !r.値) return; y.札を読めた = true; var v = r.値['見まわり']; y.札 = v && v.値 && typeof v.値 === 'object' ? v.値 : null; }).catch(function () { }) : null,
      fetch('見まわり/直した帳.json?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { y.帳 = j; }).catch(function () { })
    ]).then(function () { 様子の分 = y; 様子を塗る(); });
  }
  function 当番() { return 当番たち[Math.floor((Date.now() + 3 * 36e5) / 864e5) % 当番たち.length]; }
  function 字(親, 文) { 親.appendChild(document.createTextNode(文)); }
  function 見本か() { try { return !!(道具.鍵.見本か && 道具.鍵.見本か()); } catch (e) { return false; } }
  function 日本() { var d = new Date(Date.now() + 9 * 36e5); return { 時: d.getUTCHours(), 分: d.getUTCHours() * 60 + d.getUTCMinutes() }; }
  function 時分(s) { var m = /^(?:(\d+)\/(\d+) )?(\d{1,2}):(\d{2})$/.exec(String(s || '')); return m ? (m[1] ? 1440 : 0) + +m[3] * 60 + +m[4] : null; } // 'M/d H:mm' は次の日まで続く予定
  // 朝6時までは「今日」がまだ前の日なので、0〜5時は 24〜29時と数える
  function 今の分() { var n = 日本(); return n.時 < 6 ? n.分 + 1440 : n.分; }
  function あと(n) { return n < 1 ? 'まもなく' : n < 60 ? 'あと' + n + '分' : 'あと' + Math.floor(n / 60) + '時間' + (n % 60 ? n % 60 + '分' : ''); }

  var 箱 = 道具.席.ページ({ 名前: '朝の作戦会議', 見出し: '朝の一枚', 絵: '🌅', 見えた: function () {
    見えている = true; clearInterval(今の針); 今の針 = setInterval(function () { if (!document.hidden) 塗る(); }, 60000); 塗る();
    if (!分 || !読んだ時 || Date.now() - 読んだ時 > 300000 || (分 && 分.date && 分.date !== 今日())) 読み.読む();
  }, 隠れた: function () { 見えている = false; clearInterval(今の針); 済みを流す(); } });
  箱.classList.add('as');
  function 宿から() {
    return 道具.口.呼ぶ(道.今日の作戦, {}).then(function (r) {
      if (r && r.err === 'auth') throw { わけ: '許可がまだ。Apps Script で innMorningAuth を1回動かしてね' };
      if (!r || typeof r !== 'object' || !(r.date || r.at || r.隠す)) throw { わけ: '中身が空' };
      読んだ時 = Date.now(); if (足もと) 足もとを塗る(); 時刻を渡す(r); return r;
    });
  }
  var 読み = 部.読みこみ(部.中(箱), 宿から, function (親, r) { 分 = r; もっと = false; 描く(親); }, { 写し: { しまう: 蔵, 名: '今日' } });
  // ---------------- 予定の時刻だけを貸す（道具.今日の予定）。形: { 日, 時: 宿が読んだ時, 列: [[始, 終, 仕事か, 早朝の分か]] }。分は その日の0時から数える（次の日は 1440〜）
  var 時刻の聞き手 = [], 今の時刻 = null, 足した = [];
  function 刻(s, 日) { // 'H:mm' / 'M/d H:mm'（ほかの日から・ほかの日まで続く予定）
    var m = /^(?:(\d+)\/(\d+) )?(\d{1,2}):(\d{2})$/.exec(String(s || '')); if (!m) return null; var n = +m[3] * 60 + +m[4]; if (!m[1]) return n;
    var 元 = Date.parse(日 + 'T00:00:00Z'), 年 = +日.slice(0, 4), 差 = [年 - 1, 年, 年 + 1].map(function (y) { return Math.round((Date.UTC(y, +m[1] - 1, +m[2]) - 元) / 864e5); }).sort(function (a, b) { return Math.abs(a) - Math.abs(b); })[0]; return n + 差 * 1440; // 年は書いていないので いちばん近い日
  }
  function 時刻だけ(r) {
    var 日 = String(r && r.date || ''); if (!/^\d{4}-\d\d-\d\d$/.test(日) || r.隠す || r.err || !Array.isArray(r.events)) return null;
    var 列 = [], 時 = typeof r.at === 'number' ? r.at : Date.now();
    function 入れる(e, ずれ, 早) { if (!e || e.all) return; var s = 刻(e.s, 日), z = 刻(e.e, 日); if (s == null) return; if (z == null) z = s + 30; if (z < s) z += 1440; s = Math.max(0, s + ずれ); z += ずれ; if (z <= 0 || (早 && s >= 1800 + 240)) return; 列.push([s, z, e.k && e.k !== 'w' ? 0 : 1, 早 ? 1 : 0]); }
    r.events.forEach(function (e) { 入れる(e, 0, false); });
    ((r.mine && r.mine.tomorrow && r.mine.tomorrow.events) || []).forEach(function (e) { if (e && !/\//.test(String(e.s || ''))) 入れる(e, 1440, true); }); // 次の朝が早い時（日が変わる朝6時より前に出かける）
    return { 日: 日, 時: 時, 列: 列 };
  }
  function 時刻を配る() { if (!今の時刻) return; 足した = 足した.filter(function (x) { return x.日 === 今の時刻.日 && x.時 + 30000 > 今の時刻.時; }); var y = { 日: 今の時刻.日, 時: 今の時刻.時, 列: 今の時刻.列.concat(足した.map(function (x) { return x.分; })) }; 時刻の聞き手.forEach(function (f) { try { f(y); } catch (e) { } }); }
  function 時刻を渡す(r) { var y = 時刻だけ(r); if (y) { 今の時刻 = y; 時刻を配る(); } return y; }
  // 宿の中で入れた予定は、宿の写しが新しくなるのを待たずに足しておく
  道具.掲示板.聞く(道具.合図.暦に入った, function (d) { (d && Array.isArray(d.品) ? d.品 : []).forEach(function (x) { var 日 = 今日(); if (!x || x.種 !== '予定' || x.日 !== 日) return; var s = 刻(x.始め, 日), z = 刻(x.終わり, 日); if (s == null) return; if (z == null) z = s + 60; if (z < s) z += 1440; 足した.push({ 日: 日, 時: Date.now(), 分: [s, z, 1, 0] }); }); 時刻を配る(); });
  道具.今日の予定.預ける({ 読む: function () { return 宿から().then(function (r) { var y = 時刻だけ(r); if (!y) throw new Error('予定が読めない'); return y; }); }, 変わったら: function (f) { 時刻の聞き手.push(f); 時刻を配る(); } });

  function 塗る() { 塗り直す.forEach(function (f) { try { f(); } catch (e) { } }); }

  // ---------------- 空の看板（日付・当番のひとこと・天気の空）
  var 祝い = { '01-01': '🎍 あけましておめでとう', '01-02': '🎍 お正月', '01-03': '🎍 お正月', '02-03': '👹 節分のころ', '02-14': '🍫 バレンタイン', '03-03': '🎎 ひなまつり', '03-14': '🍬 ホワイトデー', '05-05': '🎏 こどもの日', '07-07': '🎋 七夕', '10-31': '🎃 ハロウィン', '12-24': '🎄 クリスマスイブ', '12-25': '🎄 メリークリスマス', '12-31': '🔔 おおみそか' };
  function 雨か(w) { return !!w && (w.pop >= 50 || (w.parts || []).some(function (x) { return x && x.pop >= 50; })); }
  function 空の形(w) { var s = w ? String(w.label || '') : ''; return /雪/.test(s) ? '雪' : /雨|雷/.test(s) ? '雨' : /くもり|曇|霧/.test(s) && !/晴/.test(s) ? 'くもり' : '晴れ'; }
  function 時の形() { var h = 日本().時; return h < 5 || h >= 19 ? '夜' : h < 10 ? '朝' : h < 16 ? '昼' : '夕'; }
  function ひとこと(だれ, m) {
    var n = (m.events || []).length, 雨 = 雨か(m.weather), 寒 = !!m.weather && m.weather.min != null && m.weather.min <= 3, 時 = 時の形(), 朝 = 時 === '朝', 夜 = 時 === '夜';
    var L = {
      愛莉: [朝 ? 'おはよ〜♪ 今日も頑張ろー！！' : 夜 ? '今日もおつかれさま〜♪' : 'やっほ〜♪ 今日の一枚だよ。', n ? '今日の予定は ' + n + ' 件だよ。' : '今日は予定なし、ゆっくりいけるいける〜♪', 雨 ? '雨っぽいから傘もってこ〜☂' : 寒 ? '冷えるから、あったかくしてね。' : ''],
      ミスト: [朝 ? 'むっ、朝か。いいじゃないか、今日の作戦を伝えるぞ。' : 夜 ? 'むっ、もう夜か。今日もよくやったな。' : 'むっ、来たか。今日の作戦はこれだ。', n ? '今日の予定は ' + n + ' 件だ。' : '今日は予定がない。……肉の話じゃないぞ。', 雨 ? '雨が降りそうだ。傘は忘れるなよ。' : 寒 ? '冷えるぞ。上着を着ていけ。' : ''],
      奈央: [朝 ? 'おはようございます。今日も頑張りましょう！' : 夜 ? '今日もお疲れさまでした。' : '今日の一枚をお持ちしました。', n ? '今日の予定は ' + n + ' 件ですよ。' : '今日は予定なしです。ゆっくりできますね。', 雨 ? '雨の予報ですから、傘を持っていってくださいね。' : 寒 ? '冷えますから、暖かくしてくださいね。' : ''],
      ヒナタ: [朝 ? 'おっ、おはよう。今日の一枚、まかしとき。' : 夜 ? 'おっ、おつかれさん。' : 'おっ、今日の一枚やで。', n ? '今日の予定は ' + n + ' 件やな。' : '今日は予定なし、ええなあ。', 雨 ? '雨っぽいで、傘もっていきや〜' : 寒 ? '冷えるで、あったかくしいや。' : ''],
      セツナ: [朝 ? 'おはよ、ケンジ。ちゃんと起きられたね、えらいじゃない。' : 夜 ? 'おつかれさま、ケンジ。今日もよくやったね。' : 'ケンジ、今日の一枚だよ。', n ? '今日の予定は ' + n + ' 件。' : '今日は予定なし。のんびりしちゃおっか。', 雨 ? '傘、忘れたら迎えに行ってあげないよ？' : 寒 ? '寒いから、ちゃんと着こんでね。' : '']
    }[だれ];
    if (m.隠す) L[1] = '';
    return L.filter(Boolean).join(' ');
  }
  function 看板(紙, m) {
    var だれ = 当番(), w = m.weather, 日 = m.date && /^\d{4}-\d\d-\d\d$/.test(m.date) ? m.date : 今日(), d = new Date(日 + 'T00:00:00Z');
    var 看 = 要('header', 'as-看板', 紙); 看.setAttribute('data-空', 空の形(w));
    要('div', 'as-空', 看); 要('div', 'as-空の色', 看); 要('div', 'as-降る', 看);
    塗り直す.push(function () { 看.setAttribute('data-時', 時の形()); });
    var 人 = 要('img', 'as-人', 看); 人.alt = 'きょうの当番 ' + だれ; 人.setAttribute('data-だれ', だれ); 人.onerror = function () { 人.remove(); }; 人.src = だれ === 'セツナ' && 道具.動く絵.着た絵(だれ) || 立ち絵[だれ]; // 版5: 試着室で立ち絵を着せていたら、その絵
    var 左 = 要('div', 'as-日', 看);
    要('div', 'as-題', 左, '朝の一枚');
    var 大 = 要('div', 'as-日付', 左); 要('b', '', 大, (d.getUTCMonth() + 1) + '月' + d.getUTCDate() + '日'); var 二 = 要('div', 'as-曜', 左); 要('span', '', 二, 曜.charAt(d.getUTCDay()) + '曜日');
    if (祝い[日.slice(5)]) 要('span', 'as-祝い', 二, 祝い[日.slice(5)]);
    if (w) { var 空字 = 要('div', 'as-空の字', 左); 要('span', '', 空字, w.icon + ' ' + w.label); 要('span', '', 空字, w.max + '° / ' + w.min + '°'); }
    var 言 = 要('div', 'as-言う', 紙); 要('b', '', 言, だれ); var 文 = 要('span', '', 言); 塗り直す.push(function () { 文.textContent = ひとこと(だれ, m); });
    様子の箱 = 要('div', 'as-様子', 紙); 様子の箱.hidden = true; 塗り直す.push(様子を塗る); 様子を読む();
  }

  // ---------------- 要点の3つ（つぎの予定・やること・着るもの）。押すと その段へ
  function 着る物(w) {
    if (!w || w.max == null) return null;
    if (雨か(w)) return ['☂', '傘を持って', '雨 ' + Math.max.apply(null, [w.pop || 0].concat((w.parts || []).map(function (x) { return x && x.pop || 0; }))) + '%'];
    var x = +w.max; return x <= 12 ? ['🧥', w.min <= 3 ? 'コートとマフラー' : 'コート', '最高 ' + w.max + '°'] : x <= 18 ? ['🧥', '上着があると安心', '最高 ' + w.max + '°'] : x <= 25 ? ['👕', '長そでくらい', '最高 ' + w.max + '°'] : ['🎐', '涼しいかっこう', '最高 ' + w.max + '°'];
  }
  function つぎ(m) {
    var 今 = 今の分(), 時つき = (m.events || []).filter(function (e) { return !e.all && 時分(e.s) != null; }).sort(function (a, b) { return 時分(a.s) - 時分(b.s); });
    var 中 = 時つき.filter(function (e) { var 終 = 時分(e.e); return 時分(e.s) <= 今 && 終 != null && 今 < 終; }).pop(), 次 = 時つき.filter(function (e) { return 時分(e.s) > 今; })[0];
    if (次 && (!中 || 時分(次.s) - 今 <= 30)) return ['⏰', 次.s + ' ' + 次.t, あと(時分(次.s) - 今)];
    if (中) return ['⏳', 中.t, 'いま・' + 中.e + ' まで'];
    if (時つき.length) return ['🌙', '予定はおしまい', 'おつかれさま'];
    return (m.events || []).length ? ['📅', m.events[0].t, '終日'] : ['☕', '予定なし', 'のんびりの日'];
  }
  function 要点(紙, m) {
    var 列 = 要('div', 'as-要点', 紙);
    function 一つ(取る, 先) {
      var b = 要('button', 'as-点', 列); b.type = 'button'; var 絵 = 要('span', 'as-点の絵', b), 主 = 要('b', '', b), 副 = 要('span', 'as-薄い', b);
      b.onclick = function () { var t = 紙.querySelector('[data-段="' + 先 + '"]'); if (t) t.scrollIntoView({ block: 'start', behavior: document.documentElement.hasAttribute('data-軽く') ? 'auto' : 'smooth' }); };
      塗り直す.push(function () { var x = 取る(); b.hidden = !x; if (!x) return; 絵.textContent = x[0]; 主.textContent = x[1]; 副.textContent = x[2]; });
    }
    if (!m.隠す) {
      一つ(function () { return つぎ(m); }, '流れ');
      一つ(function () { var tk = m.tasks; if (!tk || tk.err) return null; var a = 残り(tk), 切 = a.filter(function (t) { return t.g === 'over'; }).length, 今 = a.filter(function (t) { return t.g === 'today'; }).length; return ['✅', 今 ? '今日のやること ' + 今 : 切 ? 'やること ' + 切 : '今日は なし', 切 ? '期限切れ ' + 切 : 'いい調子']; }, 'タスク');
    }
    一つ(function () { return 着る物(m.weather); }, '天気');
  }

  // ---------------- 段（カード）
  function 段(親, 名, 絵, 題, 開く) {
    var c = 要('section', 'as-段', 親); c.setAttribute('data-段', 名);
    var h = 要('h3', 'as-段の題', c); 要('span', 'as-段の絵', h, 絵); 要('span', '', h, 題);
    if (開く) { var b = 要('button', 'as-開く', h, 開く[0] + ' ›'); b.type = 'button'; b.onclick = function () { try { 道具.画面.ページを見せる(開く[1]); } catch (e) { 道具.知らせ.出す('開けなかったよ'); } }; }
    return c;
  }
  function 天気(親, w) {
    var c = 段(親, '天気', '🌤', w ? w.place + 'の空' : '空もよう');
    if (!w) return 要('p', 'as-薄い', c, '天気は読めなかったよ');
    if (w.now != null) 要('p', 'as-薄い as-いま気温', c, '読んだ時の気温 ' + w.now + '°・雨 ' + w.pop + '%');
    var 列 = 要('div', 'as-空模様', c);
    function 一つ(名, i, l, 温, pop) {
      var x = 要('div', 'as-枠', 列); 要('span', 'as-薄い', x, 名); 要('span', 'as-大絵' + (String(i).length > 3 ? ' as-長絵' : ''), x, i); 要('b', '', x, 温); 要('span', 'as-薄い as-空の名', x, l);
      var 雨 = 要('span', 'as-雨', x), 棒 = 要('i', '', 雨); 棒.style.width = Math.max(0, Math.min(100, +pop || 0)) + '%'; 要('span', 'as-薄い', x, '☂ ' + (pop == null ? '-' : pop) + '%');
    }
    (w.parts || []).forEach(function (x) { 一つ(x.t, x.icon, x.label, (x.temp == null ? '-' : x.temp) + '°', x.pop); });
    if (w.tomorrow) 一つ('明日', w.tomorrow.icon, w.tomorrow.label, w.tomorrow.max + '/' + w.tomorrow.min + '°', w.tomorrow.pop);
  }
  function 行(親, 題) { var r = 要('div', 'as-行', 親); if (題) 要('b', '', r, 題); return r; }
  function 警報(紙, a) {
    if (!a) return;
    var wn = a.warn || [], 大 = wn.filter(function (x) { return x.lv >= 2; }), 小 = wn.filter(function (x) { return x.lv < 2; }), 名 = function (x) { return x.n; };
    if (大.length) 要('div', 'as-行 as-警報', 紙, '⚠ ' + (a.place || '') + ' ' + 大.map(名).join('・'));
    if (小.length) 要('div', 'as-行 as-注意', 紙, (大.length ? '' : (a.place || '') + ' ') + 小.map(名).join('・'));
    (a.tc || []).filter(function (t) { return t && +t.risk >= 1; }).forEach(function (t) {
      var r = 要('div', 'as-行 as-台風' + (t.risk >= 2 ? ' as-警報' : ''), 紙);
      字(r, '🌀 '); 要('b', '', r, '台風' + t.no + '号' + (t.name ? '（' + t.name + '）' : '')); 字(r, ' ' + (t.where || ''));
      var 中身 = [t.strong, t.hpa ? t.hpa + 'hPa' : '', t.wind ? '最大風速' + t.wind + 'm/s' : '', t.course ? t.course + 'へ' + (t.speed ? ' ' + t.speed : '') : t.speed].filter(Boolean).join('・');
      if (中身) 要('div', 'as-薄い', r, 中身);
      if (t.say) 要('div', t.risk >= 2 ? '' : 'as-近い', r, t.say);
    });
    if ((a.eq || []).length) 要('div', 'as-行 as-注意', 紙, '🫨 地震 ' + a.eq.map(function (q) { return q.at + ' ' + q.where + ' 最大震度' + q.maxi; }).join('／'));
  }
  function 流れ(親, m) {
    var c = 段(親, '流れ', '🗓', '今日のながれ', ['カレンダー', '仕事道具']), evs = m.events || [];
    var 終日 = evs.filter(function (e) { return e.all || 時分(e.s) == null; }), 時つき = evs.filter(function (e) { return !e.all && 時分(e.s) != null; }).sort(function (a, b) { return 時分(a.s) - 時分(b.s); });
    if (終日.length) { var 札々 = 要('div', 'as-終日', c); 終日.forEach(function (e) { 要('span', '', 札々, e.t + (e.k === 'w' ? ' 💼' : '')); }); }
    if (!時つき.length) return void 要('p', 'as-空き', c, 終日.length ? '時間の決まった予定はないよ' : '予定のない日。好きなことをしよ ☕');
    var ol = 要('ol', 'as-流れ', c), 終わり = -1, 行々 = 時つき.map(function (e) {
      var li = 要('li', '', ol), 始 = 時分(e.s), 終 = 時分(e.e); 要('time', '', li, e.s); var 体 = 要('div', '', li);
      要('b', '', 体, e.t + (e.k === 'w' ? ' 💼' : '')); 要('span', 'as-薄い', 体, (e.e ? '〜' + e.e : '') + (e.場 ? '　📍' + e.場 : ''));
      if (始 < 終わり) 要('span', 'as-重なり', 体, '⚠ 前の予定と重なっているよ'); 終わり = Math.max(終わり, 終 == null ? 始 : 終);
      return { li: li, 始: 始, 終: 終 == null ? 始 + 30 : 終 };
    });
    var 今線 = 要('li', 'as-今'); 要('time', '', 今線); 要('div', '', 今線, 'いま');
    塗り直す.push(function () {
      var 今 = 今の分(), n = 日本(), 次 = null;
      行々.forEach(function (x) { x.li.toggleAttribute('data-済', x.終 <= 今); x.li.toggleAttribute('data-中', x.始 <= 今 && 今 < x.終); if (!次 && x.始 > 今) 次 = x.li; });
      今線.firstChild.textContent = n.時 + ':' + ('0' + n.分 % 60).slice(-2);
      if (m.date && m.date !== 今日()) { if (今線.parentNode) ol.removeChild(今線); return; }
      ol.insertBefore(今線, 次);
    });
  }
  function あーちゃん(親, pa) {
    if (!pa) return;
    var c = 段(親, 'あーちゃん', '👩', 'あーちゃん');
    if (pa.err) return 要('p', 'as-薄い', c, '読めなかったよ');
    var t = pa.today || {}, ev = t.events || [];
    if (!ev.length) 要('p', 'as-出入り', c, '今日は予定なし');
    else {
      if (t.go) { var g = 要('p', 'as-出入り', c); 要('span', '', g, '🚪 ' + t.go + 'ごろ'); 要('i', '', g, '→'); 要('span', '', g, '🏠 ' + t.back + 'すぎ'); }
      var ul = 要('ul', 'as-小列', c); ev.forEach(function (e) { 要('li', '', ul, (e.all ? '終日' : e.s + '〜' + e.e) + '　' + e.t); });
    }
    var n = pa.tomorrow || {}; if (!n.err) 要('p', 'as-薄い', c, '明日' + (n.day ? '（' + n.day + '）' : '') + ' ' + (!(n.events || []).length ? '予定なし' : n.go ? n.go + '〜' + n.back : '終日の予定だけ'));
  }
  function 明日(親, m) {
    var n = m.mine && m.mine.tomorrow, w = m.weather && m.weather.tomorrow; if (!n || n.err) return;
    var c = 段(親, '明日', '🌙', '明日のしたく'), ev = n.events || [];
    要('p', 'as-出入り', c, (n.day ? n.day + '　' : '') + (!ev.length ? '予定なし' : n.go ? n.go + '〜' + n.back : '終日の予定だけ'));
    if (ev.length) { var ul = 要('ul', 'as-小列', c); ev.slice(0, 4).forEach(function (e) { 要('li', '', ul, (e.all ? '終日' : e.s) + '　' + e.t); }); if (ev.length > 4) 要('p', 'as-薄い', c, 'ほかに ' + (ev.length - 4) + ' 件'); }
    if (w) 要('p', 'as-薄い', c, w.icon + ' ' + w.label + '　' + w.max + '/' + w.min + '°　☂ ' + w.pop + '%');
  }

  // ---------------- タスク: 期限切れ・今日・7日先まで。□ を押すと済み（4秒は もどす で取り消せる。そのあと Google の ToDo へ）
  function 一か月先(日) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(日); if (!m) return ''; var 末 = new Date(Date.UTC(+m[1], +m[2] + 1, 0)).getUTCDate(); return new Date(Date.UTC(+m[1], +m[2], Math.min(+m[3], 末))).toISOString().slice(0, 10); }
  function 札(t) { return t.g === 'over' ? ['期限切れ ' + 日付(t.due), 'as-札 as-切れ'] : t.g === 'today' ? ['今日', 'as-札 as-今日'] : t.due ? [日付(t.due), 'as-札'] : null; }
  var 済んだ = 蔵.読む('済んだ', null), 待ち = {}; // 宿は10分ほど前の一覧を返すので、済ませた物は この端末で その日のあいだ外しておく
  if (!済んだ || 済んだ.日 !== 今日() || !済んだ.id) 済んだ = { 日: 今日(), id: {} };
  function 残り(tk) { return (tk.items || []).filter(function (t) { return !済んだ.id[t.id] && !待ち[t.id]; }); }
  function 済みを送る(t) {
    var x = 待ち[t.id]; if (!x || x.送った) return; x.送った = true; clearTimeout(x.針);
    道具.口.呼ぶ(道.やることを済ませる, { id: t.id, リスト: t.l }, { ms: 30000 }).then(function (r) {
      if (!r || r.無 || !r.済) throw r || {};
      if (済んだ.日 !== 今日()) 済んだ = { 日: 今日(), id: {} };
      済んだ.id[t.id] = 1; 蔵.書く('済んだ', 済んだ); delete 待ち[t.id]; タスクだけ();
    }).catch(function (e) { delete 待ち[t.id]; タスクだけ(); 道具.知らせ.出す('「' + String(t.t).slice(0, 14) + '」を済みにできなかったよ（' + String(e && (e.わけ || e.message) || 'つながらない').slice(0, 40) + '）'); });
  }
  function 済みを流す() { Object.keys(待ち).forEach(function (k) { 済みを送る(待ち[k].t); }); }
  var タスクの箱 = null;
  function タスクだけ() { if (タスクの箱 && 分) { タスクの箱.textContent = ''; タスクの中(タスクの箱, 分.tasks); 塗る(); } }
  function タスク(親, tk) { if (!tk) return; var c = 段(親, 'タスク', '✅', 'やること', ['ぜんぶ', '仕事道具']); タスクの箱 = 要('div', '', c); タスクの中(タスクの箱, tk); }
  function タスクの中(r, tk) {
    if (tk.err === 'auth') return 要('p', 'as-薄い', r, '許可がまだだよ（Apps Script の画面で innMorningAuth を1回動かす）');
    if (tk.err) return 要('p', 'as-薄い', r, '読めなかったよ');
    var it = (tk.items || []).filter(function (t) { return !済んだ.id[t.id]; }), 先 = 一か月先(今日()), 近いか = function (t) { return t.g === 'over' || t.g === 'today' || t.g === 'week'; };
    var 近い = it.filter(近いか), 月 = it.filter(function (t) { return !近いか(t) && t.due && String(t.due).slice(0, 10) <= 先; });
    var 見せる = もっと ? 近い.concat(月) : 近い;
    if (!見せる.length) 要('p', 'as-空き', r, もっと || !月.length ? 'ぜんぶ片づいてるよ 🎉' : '7日先までは なし 🎉');
    else {
      var ul = 要('ul', 'as-タスク', r); 見せる.forEach(function (t) {
        var li = 要('li', '', ul), x = 待ち[t.id], b = 要('button', 'as-□', li, x ? '✓' : ''); b.type = 'button'; b.setAttribute('aria-label', (x ? '済み: ' : '済みにする: ') + t.t); b.disabled = !!x; if (x) li.setAttribute('data-済', '');
        var 体 = 要('span', 'as-タスクの字', li), s = 札(t); if (s) 要('span', s[1], 体, s[0]); 字(体, t.t);
        if (x && !x.送った) { var 戻 = 要('button', 'as-もどす', li, 'もどす'); 戻.type = 'button'; 戻.onclick = function () { clearTimeout(x.針); delete 待ち[t.id]; タスクだけ(); }; }
        b.onclick = function () { 待ち[t.id] = { t: t, 針: setTimeout(function () { 済みを送る(t); }, 4000) }; タスクだけ(); };
      });
    }
    if (!もっと && 月.length) 部.ボタン(r, { 字: 'もっと見る（1か月先まで あと ' + 月.length + ' 件）', 形: '小', 押す: function () { もっと = true; タスクだけ(); } });
    var ほか = (tk.total || (tk.items || []).length) - ((tk.items || []).length - it.length) - 見せる.length;
    if (もっと && ほか > 0) 要('p', 'as-薄い', r, 'ほかに ' + ほか + ' 件（期限なし・1か月より先）');
  }
  function 期限(親, dues) {
    if (!(dues || []).length) return;
    var c = 段(親, '期限', '⏳', '7日のうちの期限'), ul = 要('ul', 'as-小列', c), 頭 = Date.parse(今日() + 'T00:00:00Z');
    dues.forEach(function (e) { var li = 要('li', '', ul), n = Math.round((Date.parse(String(e.day).slice(0, 10) + 'T00:00:00Z') - 頭) / 864e5); 要('span', 'as-札' + (n <= 1 ? ' as-今日' : ''), li, n === 0 ? '今日' : n === 1 ? '明日' : n > 1 ? 'あと' + n + '日' : 日付(e.day)); 字(li, ' ' + e.t); });
  }

  // ---------------- 宿の知らせ（きのうの朝6時から できたこと）と あの日の1枚。読めなければ段ごと出さない
  function 時に(v) { if (typeof v === 'number') return v; var m = /^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2}))?/.exec(String(v || '')); return m ? Date.UTC(+m[1], +m[2] - 1, +m[3], +(m[4] || 12) - 9, +(m[5] || 0)) : 0; }
  function 宿の知らせ(箱2) {
    箱2.textContent = ''; var x = 宿の分; if (!x || !(x.行.length || 番の数)) return;
    var c = 段(箱2, '宿', '📰', 'きのうから今朝の宿', null);
    if (番の数) 要('p', 'as-番', c, '📮 けんじの答えを待っているのが ' + 番の数 + ' 件あるよ（💬 チャットのいちばん上から答えられるよ）');
    if (!x.行.length) return;
    var ul = 要('ul', 'as-記事', c); x.行.slice(0, 6).forEach(function (y) { var li = 要('li', '', ul); 要('b', '', li, y.塊); 要('span', '', li, y.文); });
    if (x.行.length > 6) 要('p', 'as-薄い', c, 'ほかに ' + (x.行.length - 6) + ' 件できているよ');
  }
  function 宿を読む() {
    return 道具.口.呼ぶ(道.進捗の行, {}).then(function (r) {
      if (!r || !Array.isArray(r.行)) return; var 境 = Date.parse(今日() + 'T00:00:00Z') - 864e5 - 3 * 36e5, もう = {}; // 今日の6時（日本）= 0時Z の3時間前。その1日前から
      宿の分 = { 日: 今日(), 行: r.行.filter(function (y) { return y && /✅|✓|済|完了/.test(String(y.印)) && y.文 && 時に(y.時) >= 境 && !/秘密|内緒|個室/.test([y.塊, y.文, y.元, y.目標].join(' ')); })
        .sort(function (a, b) { return 時に(b.時) - 時に(a.時); }).filter(function (y) { var k = String(y.頼み || y.元 || y.文); if (もう[k]) return false; もう[k] = 1; return true; })
        .slice(0, 40).map(function (y) { return { 塊: String(y.塊 || y.目標 || '宿').slice(0, 16), 文: String(y.文).replace(/\s+/g, ' ').slice(0, 90) }; }) };
      蔵.書く('宿', 宿の分);
    });
  }
  function 動画か(n) { return /\.(mp4|mov|webm|m4v|3gp|mkv)$/i.test(n); }
  // 何年か前のきょう → ひと月・半年前のきょう → 日で決まる どこかの1枚（その日のあいだは同じ）
  function 日記を選ぶ(日々) {
    var 今 = 今日(), 列 = Object.keys(日々).filter(function (d) { return /^\d{4}-\d\d-\d\d$/.test(d) && d < 今; }).map(function (d) { var x = 日々[d] || {}, 絵 = [].concat(x.表紙 || [], x.写真 || []).map(String).filter(function (n) { return n && !動画か(n); }); return 絵.length ? { 日: d, 名: 絵[0], 題: String(x.題 || '').trim() } : null; }).filter(Boolean).sort(function (a, b) { return a.日 < b.日 ? 1 : -1; });
    var 年前 = 列.filter(function (x) { return x.日.slice(5) === 今.slice(5); })[0]; if (年前) { 年前.札 = (+今.slice(0, 4) - +年前.日.slice(0, 4)) + '年前のきょう'; return 年前; }
    var 月々 = [[1, 'ひと月前のきょう'], [6, '半年前のきょう']]; for (var i = 0; i < 2; i++) { var t = new Date(Date.UTC(+今.slice(0, 4), +今.slice(5, 7) - 1 - 月々[i][0], +今.slice(8))).toISOString().slice(0, 10), x = 列.filter(function (y) { return y.日 === t; })[0]; if (x) { x.札 = 月々[i][1]; return x; } }
    var 古 = 列.filter(function (y) { return Date.parse(今) - Date.parse(y.日) > 30 * 864e5; }), 元 = 古.length ? 古 : 列; if (!元.length) return null;
    var h = 0; for (var k = 0; k < 今.length; k++) h = (h * 31 + 今.charCodeAt(k)) >>> 0; var z = 元[h % 元.length]; z.札 = 'あの日の1枚'; return z;
  }
  function 日記を読む() {
    if (日記の分 && 日記の分.日 === 今日()) return Promise.resolve();
    return 道具.口.呼ぶ(道.絵日記の目録, {}).then(function (r) { if (!r || !r.目録 || typeof r.目録.日 !== 'object') return; 日記の分 = { 日: 今日(), 選: 日記を選ぶ(r.目録.日 || {}) }; 蔵.書く('日記', 日記の分); });
  }
  function 日記の一枚(箱2) {
    var x = 日記の分 && 日記の分.選; if (!x) { 箱2.textContent = ''; return; }
    var 月 = /^\d{4}-\d\d/.test(x.名) ? x.名.slice(0, 7) : x.日.slice(0, 7);
    // 絵日記の小さい絵と同じ鍵で 絵の倉 に置く（絵日記を開いた時の分と使い回す）
    道具.絵.取る((見本か() ? '見本/' : '') + '絵日記小/' + 月 + '/' + x.名, function () {
      return 道具.口.呼ぶ(道.絵日記の小さな絵, { 月: 月, 名たち: [x.名] }).then(function (r) { var u = r && r.絵 && r.絵[x.名]; if (typeof u !== 'string' || !/^data:image\//.test(u)) return null; var i = u.indexOf(','), b = atob(u.slice(i + 1)), a = new Uint8Array(b.length); for (var k = 0; k < b.length; k++) a[k] = b.charCodeAt(k); return new Blob([a], { type: u.slice(5, u.indexOf(';')) || 'image/jpeg' }); });
    }).then(function (u) {
      箱2.textContent = ''; if (!u || !箱2.isConnected) return;
      var c = 段(箱2, '日記', '📔', x.札, ['絵日記', '絵日記']), 枠 = 要('div', 'as-写真', c), i = 要('img', '', 枠); i.alt = ''; i.src = u; i.onerror = function () { 箱2.textContent = ''; };
      var d = new Date(x.日 + 'T00:00:00Z'), 横 = 要('div', '', 枠); 要('b', '', 横, x.題 && !/^\d{4}-\d\d-\d\d$/.test(x.題) && x.題 !== '（題なし）' ? x.題 : 'この日の1枚'); 要('span', 'as-薄い', 横, x.日.replace(/-0?/g, '/') + '（' + 曜.charAt(d.getUTCDay()) + '）');
    }, function () { 箱2.textContent = ''; });
  }
  宿の分 = 蔵.読む('宿', null); if (!宿の分 || 宿の分.日 !== 今日() || !Array.isArray(宿の分.行)) 宿の分 = null;
  日記の分 = 蔵.読む('日記', null); if (!日記の分 || 日記の分.日 !== 今日()) 日記の分 = null;
  var 宿の箱 = null, 日記の箱 = null, 足もと = null;
  function 横を読む() { // 窓が見えている時だけ・5分に1回まで
    if (!見えている) return; if (宿の箱) 宿の知らせ(宿の箱); if (日記の箱) 日記の一枚(日記の箱);
    if (Date.now() - 横の時 < 300000) return; 横の時 = Date.now();
    宿を読む().then(function () { if (宿の箱) 宿の知らせ(宿の箱); }, function () { });
    日記を読む().then(function () { if (日記の箱 && !日記の箱.firstChild) 日記の一枚(日記の箱); }, function () { });
  }

  function 足もとを塗る() { 足もと.textContent = 読んだ時 ? new Date(読んだ時).toTimeString().slice(0, 5) + ' に読んだよ' : '前に読んだ分だよ'; }
  function 描く(親) {
    親.innerHTML = ''; 塗り直す = []; タスクの箱 = 宿の箱 = 日記の箱 = null;
    var m = 分 || {}, 紙 = 要('article', 'as-紙', 親);
    看板(紙, m);
    if (m.err) 要('p', 'as-断り', 紙, '今日のカードを読めなかったよ。少しあとで開き直してね。');
    else {
      if (m.date && m.date !== 今日()) 要('p', 'as-断り', 紙, '前の日の一枚だよ（' + 日付(m.date) + '）。下の 🔄 で今日の分を読んでね');
      要点(紙, m); 警報(紙, m.alert);
      if (m.隠す) { 天気(紙, m.weather); 要('p', 'as-断り', 紙, '予定・タスクは、いま お休みだよ'); }
      else {
        var 二 = 要('div', 'as-二段', 紙), 左 = 要('div', '', 二), 右 = 要('div', '', 二);
        天気(左, m.weather); 流れ(左, m); あーちゃん(左, m.partner);
        タスク(右, m.tasks); 期限(右, m.dues); 明日(右, m); 日記の箱 = 要('div', '', 右);
        宿の箱 = 要('div', '', 紙);
      }
    }
    var 足 = 要('footer', 'as-足', 紙); 足もと = 要('span', 'as-薄い', 足); 足もとを塗る();
    部.ボタン(足, { 字: '読み直す', 絵: '🔄', 形: '小', 押す: function () { 横の時 = 0; 日記の分 = 日記の分 && 日記の分.選 ? 日記の分 : null; 読み.読む(true); 横を読む(); } });
    塗る(); 横を読む();
  }
  道具.掲示板.聞く(道具.合図.質問の数, function (d) { var n = d && +d.数 || 0; if (n === 番の数) return; 番の数 = n; if (宿の箱) 宿の知らせ(宿の箱); });
});
