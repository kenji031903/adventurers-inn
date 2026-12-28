// 話の帳 版28（12-28 頼まれた事: 預けた直しが戻ったのが分かる）: 差し込む行に 作業場（計画・品・頼み）を残す。札「📬 作業場で見る」の行き先
// 話の帳 版26（12-27 日曜の点検で見つけた）: 書いてすぐ宿を閉じた話が、倉へ届かないまま この端末だけに残ることがあった。「まだ届けていない」の印は 倉に断られた時しか端末に残しておらず、送る前（1.5秒・倉がお休みの間は最長5分）に閉じると消えていた。行をしまう時に 印も一緒にしまう（送っている途中の分も）
// 話の帳 版25（12-26 けんじ「俺が送った画像も残るようにしたい」）: けんじの行の 荷 に 鍵（送った絵の表示用の控えを引く名）を残す。絵そのものは持たない（塊 チャットの絵 が 端末と門の棚に置く）
// 話の帳 版24（12-26 けんじ「宿のチャットに画像出てない」）: 写しで入る行に 画（返事に付いた絵の 鍵と名前。6つまで）を残す。絵そのものは持たない
// 話の帳 版23（12-25 けんじ「《全文ください》」「これなにー？」）: 作業場・いっしょに作る・下書きあての返事が、パソコンの会話の写しとして もう一度届いた分も 表に出さない。
//   見分けは ①《全文ください》だけの行・《直し》の形 ②同じ字が 文書の返事 として窓にも着いた（前後30分。印 窓 を付けて ほかの端末でも隠れる）。けんじの言葉には当てない
// 話の帳 版21（12-25）: もう手元に無い行（上限で押し出された分など）の「まだ出していない」の印を外す。残っていると、出す物が無いのに 1.7秒おきに いつまでも倉へ聞き続けていた（12-24 の本物の数で見つけた。1日 約5万通）
// 話の帳 版20（12-24）: 様子（門の帳を まだ一度も受け取れていない時の わけ）。新しい端末で つながらない時に、一覧が「まだ話していないよ」と言わないため
// 話の帳 版19（12-24 けんじ「門を通るのは なるべく一回」）: 倉から「話が変わったよ」と知らせが来た時だけ合わせる（線が無い時は 今までどおり45秒ごと）。届けられなかった行の印を 端末に残し、閉じても 次に開いた時に送る
// 話の帳 版18（12-23 夜 けんじ「重さと速さ。徹底的に」）: 裏の行か の見分けを行ごとに覚える（全部() を呼ぶたびに 千行の字を見直していた）。端末へのしまいは 手のあいた時に（画面を隠す・閉じる時はすぐ）
// 話の帳 版16（12-23 既読）: 行に 元（けんじのどの言葉への待ち・返事か）と 早（受けとっただけの早い返事）。けんじの行の 読（だれが いつ読んだか）は、ほかの端末の行と合わせても消さない
// 話の帳 版15（12-23 招待したAI）: 部屋 '招待/名前' の行は別に数えて300まで（仕事の話の500行を押し出さない）。同じ短い言葉でも id がちがえば別の行
// 話の帳 版14（12-23 3人の部屋）: 行に 間（3人の部屋の行の印。塊/三人の部屋.js）を持たせる。「あなたは話す係の愛莉」の立て直しの決まり文句も裏の行に
// 話の帳 版13（12-23）: 下書き（《下書き》の返事）も表に出さない
// 話の帳 版12（12-22）: 「文書:」の行の直しは帳に入れず、合図 文書の返事 で いっしょに書く の窓へ。文書の手紙と直しの写しは表に出さない
// 話の帳 版11（12-22 夜 けんじ「自動クリアの前後の引き継ぎの文を出さないで。裏で動く仕組みは表に出ない方が読みやすい」）: 裏の行（会話の引き継ぎ・作業係・裏のコマンド・机の知らせ・愛莉を自動で立て直す決まり文句）は、
//   新しくは入れず、もう入っている分は消さずに隠す。隠すのは 全部()・前() の出口1か所なので、画面・一覧・さがす・未読・AI に渡す前の話 のどれにも出ない
// 話の帳 版10（12-22 雑談のお願い）: 差し込む行に 頼み（予定・やること・メモを入れる前の札の中身）を持たせる
// 話の帳 版9（12-22 雑談の部屋）: 部屋:'雑談' の行は別に数えて200まで（雑談がふえても、仕事の話の500行を押し出さない）。雑談では同じ短い言葉（おはよう・うん）を何人も言うので、id がちがえば別の行として受ける
// 話の帳 版8（12-22 愛莉のお願い）: 写しで入る行にも 声id（パソコンが先に作った返事の声の id）を残す
// 話の帳（版7: 12-22 ケンジ「パソコンとスマホで履歴が合わない」: 正本は 宿の門（Cloudflare の倉）。どの入口もそこへ出し・そこから受け、端末の中は控え。初めの1回は手元の行を全部出して合わせる（消さない・id と中身で重ねない）。門のない所（github.io・見本）は今までどおり端末だけ）
// 話の帳（版5: 12-19 行に 宛先（みんなの部屋で誰あてか）。チャットの個別の窓はこれで見分ける）
// 話の帳（版4: 差し込む。宿の写し（パソコンの愛莉の会話・スマホのクロードで打った分も）を時の順に入れる。行の上限は500）
// 話の帳（版3: 行に 荷（付けた写真・ファイルの 名前と型 だけ。中身はしまわない）。前の話には 📎 名前 だけ渡すので、AI の文脈を汚さない）
// 話の帳（版2: 行に 部屋（開発・株・副業・日常・API）をしまう。前の話は同じ部屋だけ。部屋のない古い行は 開発）
// 話の帳（版1）: チャットも声で話すも、話はここ1か所にしまう（横）。ほかの塊は 道具.話 から借りる
// 話の帳（版6: 12-21 差し込む行にも 宛先・鈴（セツナの帳の手紙 id）を持たせる。どの入口でも同じセツナの話を出すため）
土台.塊を登録({ 名前: '話の帳', 版: 'v28', 道具: ['話', 'しまう', '掲示板', '口'], 席: 'なし', 聞く: [], 出す: ['話が増えた', '文書の返事'] }, function (道具) {
  var 上限 = 500, 雑談の上限 = 200, 招待の上限 = 300, 裏の上限 = 200; // 裏の行は別に数える（本当の話の500行を押し出さない）
  // 裏の行か: パソコンの愛莉の会話の写しに混ざる、仕組みの文。写しで入った行（道 '写し'）だけを見る。けんじが宿で打った言葉には当てない
  var 裏の知らせ = /^📨 /, 裏の頼み = /^\s*(?:(?:（返事の形[^）]*）\s*)?【文書の窓】|あなたは(?:メイン|話す係)の愛莉(?:（このチャットの名前は|が裏で建てた)|（自動[）・]|続き。\s*node 塊\/|<task-notification|\[SYSTEM NOTIFICATION|This session is being continued)/, 裏の英語 = /which you asked to be notified about,\s*is idle now|automated notice|not a message from a person/i;
  var 裏の控え = new WeakMap(); // 行 → [文, だれ, 道, 部屋, 裏か]。どれかが変われば見直す
  function 裏の行か(x) {
    if (!x) return false; var c = 裏の控え.get(x); if (c && c[0] === x.文 && c[1] === x.だれ && c[2] === x.道 && c[3] === x.部屋 && !x.窓 === !c[5]) return c[4];
    var r = 裏を見る(x); 裏の控え.set(x, [x.文, x.だれ, x.道, x.部屋, r, x.窓]); return r;
  }
  function 裏を見る(x) {
    if ( x.道 !== '写し' || x.部屋 === '雑談' || /^招待\//.test(String(x.部屋 || ''))) return false;
    if (x.窓 && x.だれ !== 'けんじ') return true;
    var t = String(x.文 || '');
    return x.だれ === '知らせ' ? 裏の知らせ.test(t) : x.だれ === 'けんじ' ? 裏の頼み.test(t) : x.だれ === '愛莉' || x.だれ === 'セツナ' ? (裏の英語.test(t) && t.length < 1200) || /《元》[\s\S]*《新》|《下書き》|^\s*《全文ください》\s*$/.test(t) || /(?:^|\n)《全文ください》\s*$/.test(t) && t.length < 200 : false; // 《元》《新》= 文書の窓への直し、《下書き》= 紙の下書き（どちらも窓の方に出る）
  }
  // 窓に着いた返事の控え（この端末）: 写しとの着く順は どちらが先でもよい
  var 窓の返事 = 道具.しまう.読む('窓の返事', []); if (!Array.isArray(窓の返事)) 窓の返事 = [];
  function 字の印(t) { for (var h = 5381, i = 0; i < t.length; i++) h = (h * 33 ^ t.charCodeAt(i)) >>> 0; return t.length + ':' + h.toString(36); } // 字そのものは控えない
  function 窓のか(x) { var t = 中身(x); return !!t && x.道 === '写し' && (x.だれ === '愛莉' || x.だれ === 'セツナ') && 窓の返事.some(function (y) { return y[1] === 字の印(t) && Math.abs((+x.時 || 0) - y[0]) < 18e5; }); }
  function 窓に着いた(文) {
    var t = 中身({ 文: 文 }); if (!t) return; 窓の返事 = 窓の返事.concat([[Date.now(), 字の印(t)]]).slice(-60); 道具.しまう.書く('窓の返事', 窓の返事); var 消 = [];
    行々.forEach(function (x) { if (x.窓 || 裏の行か(x) || !窓のか(x)) return; x.窓 = true; x.更 = Math.max(Date.now(), (+x.更 || 0) + 1); 出したい(x.id); 消.push(x.id); }); if (消.length) { 書く(); 道具.掲示板.出す(道具.合図.話が増えた, { まとめて: true, 部屋たち: [], 消えた: 消 }); }
  }
  function 表の(L) { return L.filter(function (x) { return !裏の行か(x); }); }
  function 招待か(x) { return /^招待\//.test(String(x.部屋 || '')); }
  function 切る(L) { var 仕 = 0, 雑 = 0, 招 = 0, 裏 = 0, 出 = []; for (var i = L.length - 1; i >= 0; i--) if (L[i].部屋 === '雑談' ? ++雑 <= 雑談の上限 : L[i].問 && !L[i].答 ? true : 招待か(L[i]) ? ++招 <= 招待の上限 : 裏の行か(L[i]) ? ++裏 <= 裏の上限 : ++仕 <= 上限) 出.unshift(L[i]); return 出; }
  var 行々 = 道具.しまう.読む('行々', []);
  if (!Array.isArray(行々)) 行々 = [];
  var 書く時計 = null;
  var 書き残し = false; // 話は合わせて数十万字。字にしてしまうのは重いので、返事を出したり描いたりする合間に
  function 今書く() { clearTimeout(書く時計); if (!書き残し) return; 書き残し = false; 道具.しまう.書く('行々', 切る(行々)); if (合.残しあり || Object.keys(合.出し待ち).length) 残しを書く(); }
  function 書く() { 書き残し = true; clearTimeout(書く時計); 書く時計 = setTimeout(function () { if (typeof requestIdleCallback === 'function') requestIdleCallback(今書く, { timeout: 800 }); else 今書く(); }, 200); }
  document.addEventListener('visibilitychange', function () { if (document.hidden) 今書く(); }); window.addEventListener('pagehide', 今書く);
  // ---- 版7: 門の正本と合わせる
  var 合 = { から: +道具.しまう.読む('門から', 0) || 0, 出し待ち: {}, 出し中: {}, 針: 0, 中: false, 前: 0, もう一度: false, 全部出す: !道具.しまう.読む('門と合わせた', false), 休み: 0, 失敗: 0, わけ: '' };
  function わけを変える(w) { if (合.わけ === w) return; 合.わけ = w; 道具.掲示板.出す(道具.合図.話が増えた, { まとめて: true, 部屋たち: [], 門から: true }); }
  (道具.しまう.読む('出し残し', []) || []).forEach(function (id) { 合.出し待ち[id] = 1; }); // 前に届けられないまま閉じた分
  function 残しを書く() { var L = Object.keys(Object.assign({}, 合.出し中, 合.出し待ち)).slice(-800); 道具.しまう.書く('出し残し', L); 合.残しあり = !!L.length; }
  合.残しあり = !!Object.keys(合.出し待ち).length;
  function 中身(x) { return String(x && x.文 || '').trim(); }
  function 同じ行か(a, b) { // id がちがっても、同じ部屋・同じ文・10分以内なら同じ話（写しやお知らせを2つの入口が別々に入れた分）
    if (a.部屋 === '雑談' || 招待か(a)) return false;
    var t = 中身(a); return !!t && t === 中身(b) && (a.部屋 || '開発') === (b.部屋 || '開発') && Math.abs((+a.時 || 0) - (+b.時 || 0)) < 600000;
  }
  function 出したい(id) { 合.出し待ち[id] = 1; 予約(1500); }
  function 予約(ms) { clearTimeout(合.針); 合.針 = setTimeout(合わせる, ms); }
  function 受け入れる(来た) {
    var 変わった = 0, 見える変わり = 0, 部屋たち = {}, 文で = {};
    行々.forEach(function (x, i) { var k = 中身(x); if (k) (文で[k] = 文で[k] || []).push(x); });
    来た.forEach(function (x) {
      if (!x || typeof x.id !== 'string' || typeof x.だれ !== 'string') return;
      var 前 = -1; for (var i = 行々.length - 1; i >= 0; i--) if (行々[i].id === x.id) { 前 = i; break; }
      if (前 >= 0) {
        var y = 行々[前]; if (Math.max(+x.更 || 0, +x.時 || 0) <= Math.max(+y.更 || 0, +y.時 || 0) || JSON.stringify(x) === JSON.stringify(y)) return;
        if (y.読 && typeof y.読 === 'object') x.読 = Object.assign({}, x.読, y.読); // 版16: 一度付いた既読は消さない
        行々[前] = x;
      } else {
        if ((文で[中身(x)] || []).some(function (y) { return 同じ行か(x, y); })) return;
        行々.push(x); var k = 中身(x); if (k) (文で[k] = 文で[k] || []).push(x);
      }
      変わった++; if (裏の行か(x)) return; 見える変わり++; 部屋たち[String(x.部屋 || '開発')] = 1;
    });
    if (!変わった) return 0;
    行々 = 行々.map(function (x, i) { return [x, i]; }).sort(function (a, b) { return ((a[0].時 || 0) - (b[0].時 || 0)) || (a[1] - b[1]); }).map(function (a) { return a[0]; });
    if (行々.length > 上限) 行々 = 切る(行々); 書く();
    if (見える変わり) 道具.掲示板.出す(道具.合図.話が増えた, { まとめて: true, 部屋たち: Object.keys(部屋たち), 門から: true }); // 裏の行だけなら 画面も「新しい」の数も動かさない
    return 変わった;
  }
  function 合わせる() {
    clearTimeout(合.針);
    if (合.中) { 合.もう一度 = true; return; }
    if (Date.now() < 合.休み) { 予約(Math.max(3000, 合.休み - Date.now())); return; }
    var 始め = Date.now();
    // 版18: 初めの1回の「全部出す」は、全部に印を付けて 250行ずつ減らしていく（前は 毎回 頭の250行から出し直していて、手元の話が250行をこえる端末では 1.5秒おきに いつまでも送り続けていた）
    if (合.全部出す && !合.全部に印) { 合.全部に印 = true; 行々.forEach(function (x) { 合.出し待ち[x.id] = 1; }); }
    var 有る = {}; 行々.forEach(function (x) { 有る[x.id] = 1; }); Object.keys(合.出し待ち).forEach(function (id) { if (!有る[id]) { delete 合.出し待ち[id]; 合.残しあり = true; } }); // 版21: 送りようのない印は外す（下で 端末の控えも書き直す）
    var 出す = 行々.filter(function (x) { return 合.出し待ち[x.id]; });
    var 今回 = 出す.slice(0, 250), 残り = 出す.length - 今回.length, 出した = {};
    今回.forEach(function (x) { 出した[x.id] = 1; delete 合.出し待ち[x.id]; });
    合.中 = true; 合.出し中 = 出した;
    道具.口.門の帳({ 話: { 出す: 今回, から: 合.から } }).then(function (r) {
      合.中 = false; 合.出し中 = {}; 合.失敗 = 0; 合.前 = 始め;
      if (!r || !Array.isArray(r.行々)) throw new Error('形');
      if (合.全部出す && 残り <= 0) { 合.全部出す = false; 道具.しまう.書く('門と合わせた', true); }
      受け入れる(r.行々); わけを変える('');
      if (+r.今) { 合.から = +r.今 - 3000; 道具.しまう.書く('門から', 合.から); }
      if (合.残しあり) 残しを書く();
      if (Object.keys(合.出し待ち).length || 合.もう一度) 予約(1500); 合.もう一度 = false;
    }).catch(function (e) {
      合.中 = false; 合.出し中 = {}; 合.もう一度 = false; Object.keys(出した).forEach(function (id) { 合.出し待ち[id] = 1; });
      if (/門がない/.test(String(e && e.message || e))) { 合.休み = Date.now() + 864e5; return; } // github.io・見本: 端末だけで動く
      if (!合.から) わけを変える(e && e.種 ? String(e.message) : '宿の返事が、うまく読めなかったみたい');
      残しを書く();
      合.失敗++; 合.休み = Date.now() + Math.min(300000, 5000 * Math.pow(2, 合.失敗));
    });
  }
  // 倉から知らせが来たら合わせる。線が無い間は45秒ごと・戻ってきたらすぐ。隠れている間は呼ばない
  function 要るなら(ms) { if (!document.hidden && (Object.keys(合.出し待ち).length || 道具.口.動いたか('話', 合.前))) { if (ms) 予約(ms); else 合わせる(); } }
  道具.口.知らせを聞く('話', function () { 要るなら(120); });
  setInterval(function () { 要るなら(0); }, 45000); // 12-22 門の倉の読み取りを減らす（20秒→45秒。変わっていなければ門は読まない）
  document.addEventListener('visibilitychange', function () { 要るなら(300); });
  予約(800);

  道具.話.預ける(Object.freeze({
    足す: function (だれ, 文, o, 出し手) {
      o = o || {};
      var 行 = { id: 'w' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), だれ: String(だれ), 文: String(文 || ''), 時: Date.now(), 道: o.道 || '', 状態: o.状態 || '', 手紙: o.手紙 || '', 裏: !!o.裏, 部屋: o.部屋 ? String(o.部屋) : '' };
      if (Array.isArray(o.宛先) && o.宛先.length) 行.宛先 = o.宛先.slice(0, 6).map(String); // 版: みんなの部屋で誰あての行か（個別の窓はこれで見分ける）
      if (Array.isArray(o.荷) && o.荷.length) 行.荷 = o.荷.slice(0, 6).map(function (x) { var y = { 名前: String(x && x.名前 || '').slice(0, 60), 型: String(x && x.型 || '').slice(0, 60) }; if (x && /^k[0-9a-z]{11}\.(png|jpe?g|webp)$/.test(String(x.鍵 || ''))) y.鍵 = String(x.鍵); return y; }); // 版25: 鍵 = 送った絵の表示用の控え（塊 チャットの絵）を引く名。絵そのものは持たない
      if (o.間) 行.間 = String(o.間);
      if (o.元) 行.元 = String(o.元); if (o.早) 行.早 = true; if (o.頼み && typeof o.頼み === 'object') 行.頼み = o.頼み; // v22: お願いの札（声で話した時）
      行.更 = 行.時;
      行々.push(行); if (行々.length > 上限) 行々 = 切る(行々); 書く(); 出したい(行.id);
      道具.掲示板.出す(道具.合図.話が増えた, { 行: 行, 出し手: 出し手 || '' });
      return 行.id;
    },
    直す: function (id, 変え) {
      if (/^文書:/.test(String(id))) { if (変え && 変え.文 && 変え.だれ !== '知らせ' && 変え.状態 !== '待ち') 窓に着いた(変え.文); 道具.掲示板.出す(道具.合図.文書の返事, Object.assign({ 行: String(id) }, 変え || {})); return true; } // 版12: 文書の窓の頼みは 帳に書かない（門への書きこみも増えない）
      for (var i = 行々.length - 1; i >= 0; i--) if (行々[i].id === id) { Object.keys(変え || {}).forEach(function (k) { 行々[i][k] = 変え[k]; }); 行々[i].更 = Math.max(Date.now(), (+行々[i].更 || 0) + 1); 書く(); 出したい(id); 道具.掲示板.出す(道具.合図.話が増えた, { 行: 行々[i], 直した: true }); return true; }
      return false;
    },
    // AI に渡す前の話（宿の ch前の話 と同じ形: {だれ, 文}）。知らせの行は入れない
    前: function (件, 部屋) { return 表の(行々).filter(function (x) { return x.だれ !== '知らせ' && (x.文 || x.荷) && x.状態 !== '待ち' && (!部屋 || (x.部屋 || '開発') === 部屋); }).slice(-(件 || 12)).map(function (x) { return { だれ: x.だれ, 文: x.文 + (x.荷 && x.荷.length ? '\n📎 ' + x.荷.map(function (y) { return y.名前; }).join('・') : '') }; }); },
    // 写しの行をまとめて入れる: [{だれ, 文, 時, 部屋, 写し}] → 時の順に並べ直し、合図は1回だけ
    差し込む: function (新) {
      新 = (Array.isArray(新) ? 新 : []).filter(function (x) { return x && x.文 && !裏の行か({ 道: '写し', だれ: String(x.だれ), 文: x.文, 部屋: x.部屋 }) && !窓のか({ 道: '写し', だれ: String(x.だれ), 文: x.文, 時: x.時 }); }); // 裏の行は入れない（門への書きこみも減る）
      if (!新.length) return 0;
      var 入れた = [];
      新.forEach(function (x) { 行々.push({ id: 'w' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), だれ: String(x.だれ), 文: String(x.文), 時: +x.時 || Date.now(), 道: '写し', 状態: '', 手紙: '', 裏: false, 部屋: String(x.部屋 || ''), 写し: String(x.写し || '') }); if (x.頼み && typeof x.頼み === 'object') 行々[行々.length - 1].頼み = x.頼み; if (Array.isArray(x.宛先) && x.宛先.length) 行々[行々.length - 1].宛先 = x.宛先.slice(0, 6).map(String); if (x.鈴) 行々[行々.length - 1].鈴 = String(x.鈴); if (x.間) 行々[行々.length - 1].間 = String(x.間); if (x.所) 行々[行々.length - 1].所 = String(x.所).slice(0, 8); if (x.途) 行々[行々.length - 1].途 = 1; if (x.作業場) 行々[行々.length - 1].作業場 = { 計画: String(x.作業場.計画), 品: String(x.作業場.品), 頼み: String(x.作業場.頼み) }; if (x.声id) 行々[行々.length - 1].声id = String(x.声id).slice(0, 80); if (Array.isArray(x.画) && x.画.length) 行々[行々.length - 1].画 = x.画.slice(0, 6).map(function (g) { return { 鍵: String(g.鍵), 名: String(g.名 || g.鍵).slice(0, 60) }; }); });
      行々.slice(-新.length).forEach(function (y) { y.更 = y.時; 入れた.push(y.id); });
      行々 = 行々.map(function (x, i) { return [x, i]; }).sort(function (a, b) { return ((a[0].時 || 0) - (b[0].時 || 0)) || (a[1] - b[1]); }).map(function (a) { return a[0]; });
      if (行々.length > 上限) 行々 = 切る(行々); 書く(); 入れた.forEach(出したい);
      道具.掲示板.出す(道具.合図.話が増えた, { まとめて: true, 部屋たち: 新.map(function (x) { return String(x.部屋 || '開発'); }) });
      return 新.length;
    },
    // 版17（12-23）: id の決まった行を置く（質問の返事）。もう同じ id があれば何もしない。更 は 行の時のまま＝ほかの端末で答えた分（更 が新しい）を 上書きしない
    置く: function (新) {
      新 = (Array.isArray(新) ? 新 : []).filter(function (x) { return x && /^[0-9A-Za-z_-]{6,40}$/.test(String(x.id)) && x.文 && !行々.some(function (y) { return y.id === x.id; }); }); if (!新.length) return 0;
      var 部屋たち = {}; 新.forEach(function (x) { var y = Object.assign({ 状態: '', 手紙: '', 裏: false }, x); y.時 = +y.時 || Date.now(); y.更 = y.時; 行々.push(y); 出したい(y.id); 部屋たち[String(y.部屋 || '開発')] = 1; });
      行々 = 行々.map(function (x, i) { return [x, i]; }).sort(function (a, b) { return ((a[0].時 || 0) - (b[0].時 || 0)) || (a[1] - b[1]); }).map(function (a) { return a[0]; });
      if (行々.length > 上限) 行々 = 切る(行々); 書く();
      道具.掲示板.出す(道具.合図.話が増えた, { まとめて: true, 部屋たち: Object.keys(部屋たち) }); return 新.length;
    },
    様子: function () { return { わけ: 合.わけ }; },
    全部: function () { return 表の(行々); }
  }));
});
