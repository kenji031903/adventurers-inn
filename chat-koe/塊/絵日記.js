// 版18（12-27 けんじ「画像が上にあって 文字の部分だけ編集できるような」「キーボードの上の2つのボタンと その間の余白を消したい」）: 写真は上に残し、字だけ紙の上でそのまま書く。下の帯は無くし、釦は上の帯へ（書く＝今見ている写真・📷・⚙️＝日付やタグも入った全文）
// 版17（12-27 けんじ「知識の書庫みたいに 写真1枚ごとにペラってめくれる感じで、下の文章も画像とか動画ごとに書けるように」）: 1日の画面を 木の枠の中の罫線の紙に。写真・動画1つに紙1枚
//   ・めくる動きは 塊/紙めくり.js（書庫の本と同じ1つ）。読めない時は 紙を縦に並べて出す
//   ・その写真だけの字は、日記の文の中に  %%文:写真の名%%  字  %%文おわり%%  と残す（Obsidian では印は見えない）。印の外の字（今までの日記）は 全部1枚目に出す。写真が消えた字も1枚目に出す（失くさない）
//   ・動画は 紙の中で流す（絵の倉 の 流して見る）
// 版12（12-23 けんじ「しまうの結構時間かかるから…すぐしまった後戻れるようにして、裏でこうしまう動きをする」「写真…全部写るようにしたい」）:
//   ・しまう は端末に置いてすぐ戻り、宿へは裏で送る（土台の 送り箱。だめなら間をあけて送り直し・閉じても次に開いた時に続きから）。だめだった時だけ知らせる
//     送る前に宿の今の文を読み、増えたのが写真の行だけなら 両方を合わせる。字がほかで変わっていたら 今までどおり上書きせず別の写しに残す
//   ・写真を置き終えたら 宿の文を読み直して、名前が抜けていたら入れ直す。前に抜けた分は その日の画面で「日記に戻す」
// 版11（12-23 けんじ「日記の（マイクの）ボタンは、写真の左側とかにあればいいかな」）: 🎤 は宿じゅう同じ形（部品.マイク・入力欄の 声を付ける）で 写真 のすぐ左。その場で直す欄にも。
//   話しているそばから灰色の字。しまう・もどる を押した時に まだ字になっていない声があれば、字になるのを待ってから（前は待たずに失っていた）
// 版10（12-22 ケンジ「写真の部品は1つに」）: 写真を選ぶ・読むのは 荷物 の塊から借りる。選んだらすぐ全部を手元に写す（小窓では、選ぶ画面が閉じると写真を読めなくなる）
//   一度に50枚まで。5枚そろうごとに送り箱へ入れるので、途中で閉じても入った分は続きから・残りは選び直せば重ならない。「撮る」は外した（ケンジ「撮るボタンはなくていいよ」）
// 版8（12-22 ケンジ「20枚くらい送ったら送れなかった」）: 写真は全部縮めてから 送り箱（土台）へ。1枚ずつ・失敗した分だけ送り直し・閉じても続きから・二重にしない・進みを出す
// 版6（12-19 ケンジ）: 家の上の題の板と下の説明を消す・カレンダーを広く（四角い升・月は6列）・写真の列に小さな ‹ ›・日記のない日を押すとその日を書く（デイリーノート）
// 版5（12-18 ケンジ「今日一日は今日一日のノート。写真は独立してスワイプ」「上写真の方が好き」）: 1日1ページ。写真は上に1本の列（撮った順・横にめくる・書いた時だけ下に一言）、下に字。字だけの日は写真の場所なし。
//   📋 貼る: 写真を貼ると その日へすぐ置く（縮めて・日時の名・AIは通さない）。書く欄では欄の中へ
// 版4（12-18 ケンジ「前の宿の絵日記はかなりよく作られてた。編集ボタンとか。絵日記に写真を入れる」）: 今の宿（v243）の 書く 側を入れた。
//   ✏️ 書く（その日の日記を書く・直す。下書きは端末に・📄 ひな形・🏷️ タグ・🔗 リンク・🎤 声・日付を押すと日を動かす）
//   1日の画面: 字を押すと その塊だけ その場で直す（💾 しまう／✖ やめる）・＋ ここに書く・下に 📷 写真を足す／💾 保存
//   📷 写真: スマホの写真を選ぶ → 入力欄の 縮める（長辺2560・WebP 0.85・撮った日時は Exif から）を借りる（チャットの ＋ と同じ1か所）
//     家と1日の 📷 は 撮った日の日記の下へ（写真を日記へ。今の宿の 写真を足す と同じ）。書く画面の 📷 はその日の文の中へ（時刻の順・なければ書いている所）
//   🗑 写真を消す: 大きく見る の左上。ゴミ箱へ入れて、文からも外す。🔍 さがす。目録は裏で「近くを見る」（20時間に1回 作り直し）で新しい分だけ足す
//   写真は 小さい絵（サムネ）を先に出し、本文の写真はそのあと元の絵に置きかえる。どちらも 絵の倉 に置くので2回目からは端末からすぐ
//   動画を流す・飾って書く（記号を隠す書き方）・ひな形を直す・小窓の橋で元の日記へ書き戻す・着せ替え は まだ（報告に書いた）
// 版3（12-18）: 宿を開いて7秒たったら、目録と新しい3日を裏で先に読む
// 絵日記（版2）: 今の宿の 絵日記（本館 v243）と同じ作り・同じ読み方で、新しい宿の窓に「読む」だけを出す塊。
// 顔は3つ: 家（ミニカレンダー・いちばん新しい日の札）→ 月（その月の日を表紙つきの札で並べる）→ 日（題・日付・天気や #タグ・本文・写真の列）。
// 書く・写真を足す・消す・さがす・動画を流す は まだ（宿の書く道を通したあとで足す）。
// 速さ: 目録と1日の字は この端末（しまう）の写しをまず出して、裏で宿に聞き直す（古いまま見せて、そっと新しくする）。
//   写しは小さく保つ: 目録は1日ぶんを縮めて置き、1日の字は 30日・15万字（約300KB）まで。超えたら長く見ていない日から消す。
// 写真は 絵の倉（道具.絵.取る）に頼む: 1回目は宿から切れ切れに読み、2回目からは端末の中からすぐ出す。
// 見本（🧪）のときは、しまう も 絵の倉 も別の棚（見本/）を使い、本物の写しとまぜない。
// 絵日記は人に見せないもの。中身は鍵つきの宿の口からだけ読む（GitHub の中には何も置かない）。
土台.塊を登録({ 名前: '絵日記', 版: 'v23', 道具: ['席', '画面', '口', '部品', '知らせ', '絵', 'しまう', '鍵', '入力', '荷物'], 席: 'ページ', 聞く: [], 出す: [] }, function (道具) {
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

  var 箱 = 道具.席.ページ({ 名前: '絵日記', 絵: '📔', 見えた: 見えた, 隠れた: function () { 幕を閉じる(); 動画を止める(); if (場.去る) try { 場.去る(); } catch (e) { } マイクを止める(); } });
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
  function 呼ぶ(d道, データ, o) {
    return 道具.口.呼ぶ(d道, データ || {}, o).then(function (r) { if (!r || r.無 || r.まちがい || r.err) throw (r || { わけ: '返事が空' }); return r; });
  }

  // ---- 端末の写し（しまう）: 目録
  function 行を縮める(x) {
    x = x || {}; var y = {};
    if (x.題) y.題 = String(x.題).slice(0, 80);
    if (Array.isArray(x.写真) && x.写真.length) y.写真 = x.写真.slice(0, 60).map(String);
    if (x.表紙) y.表紙 = String(x.表紙);
    if (x.初め) y.初め = 印を除く(x.初め).slice(0, 40);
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
    var 待 = しまい待ち(日); if (待) return { 文: 待.文, 更新: 待.前, 待ち: true }; // 版12: 裏でしまっている間は、新しい文を見せる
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
      計 -= +札[k].字 || 0; delete 札[k]; var 前 = 蔵.読む(棚() + '日/' + k, null); if (前) 蔵.奥へ(棚() + '日/' + k, 前); 蔵.書く(棚() + '日/' + k, null);
    }
    蔵.書く(棚() + '日の札', 札);
    return 札;
  }
  function 日をしまう(日, 文, 更新) {
    文 = String(文 || ''); 蔵.奥へ(棚() + '日/' + 日, { 文: 文, 更新: String(更新 || '') }); // 版14: 奥の棚にも置く（手前は30日まで）
    if (文.length > 字の上) return;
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
      待ちの日々().forEach(仮の行);
      読んだ時 = Date.now(); 目録の様子 = '';
      目録をしまう();
      return 目録の印() !== 前;
    }).then(function (変わった) {
      読む中 = null; 帯の字();
      if (変わった) 描き直す();
      setTimeout(先読み, 600);
      if (読んだ時 && 顔) 見回る(); // ほかで書かれた新しい日だけ足す（1分に1回まで）
      return true;
    }, function (e) {
      読む中 = null; 目録の様子 = わけ(e); 帯の字();
      if (目録 && 場.注 && (顔 === '家' || 顔 === '月')) 場.注.textContent = '目録がうまく読めなかったよ（' + わけ(e) + '）（いまは前に読んだ目録）';
      throw e;
    });
    帯の字();
    return 読む中;
  }
  // 版3（12-18 ケンジ「開いた瞬間から先に読んでおく」）: 宿を開いて少したったら、窓を開かなくても目録と新しい3日を裏で読む（15分以内に読んでいたら読まない）
  setTimeout(function () { if (道具.鍵.使える() && (!読んだ時 || Date.now() - 読んだ時 > 15 * 60000)) { try { var p = 目録を読む(); if (p && p.catch) p.catch(function () { }); } catch (e) { } } }, 7000);
  // いちばん新しい3日のうち、写しがない日を先に読んでおく
  // 版14（12-24 けんじ「読み込みをとにかく極力早く」）: 日の札に指が触れた時に読みはじめ、押したらその返事をそのまま使う（指を離すまでの分だけ早い）。前に読んだ日は写しがすぐ出るので 先に聞かない（門へ行く回数は増やさない）
  var 先読み中 = false, 先の日 = {};
  function 日を先に(日) {
    if (先の日[日]) return 先の日[日];
    var 写 = 日の写し(日), 行 = 行の(日) || {}; if (写 && (写.待ち || (行.更新 && String(写.更新) === String(行.更新)))) return Promise.resolve(null);
    var 番 = しまい数[日] || 0, p = 日を取る(日, 行).then(function (r) { if (typeof r.文 === 'string' && (しまい数[日] || 0) === 番 && !しまい待ち(日)) 日をしまう(日, r.文, r.更新); return r; });
    先の日[日] = p; p.then(null, なにも).then(function () { setTimeout(function () { if (先の日[日] === p) delete 先の日[日]; }, 5000); });
    return p;
  }
  // 前に読んだ日が奥の棚にあって、目録の更新の時と同じなら、宿に聞かない（目録をこの窓で読んだ時だけ。手前の写しと同じ決め）
  function 日を取る(日, 行) {
    var 奥 = 行.更新 && 読んだ時 ? 蔵.奥を読む(棚() + '日/' + 日) : Promise.resolve(null);
    return 奥.then(function (w) { return w && typeof w.文 === 'string' && String(w.更新) === String(行.更新) ? w : 呼ぶ(道.絵日記の1日, { 日: 日 }); });
  }
  function 日々を先に(並, 済んだら) {
    並 = 並.filter(function (d) { return !日の写し(d); }).slice(0, 3); var 残 = 2;
    function 次() { var d = 並.shift(); if (!d) { if (!--残 && 済んだら) 済んだら(); return; } 日を先に(d).then(次, function () { 並 = []; 次(); }); } 次(); 次();
  }
  function 触れたら(b, 日) { b.addEventListener('pointerdown', function () { 日を先に(日).then(null, なにも); }, { passive: true }); }
  function 先読み() {
    if (先読み中 || !目録) return; 先読み中 = true;
    日々を先に(日々().reverse().slice(0, 3), function () { 先読み中 = false; 絵の先読み(); });
  }

  // 版9: いちばん新しい日の表紙も先に読んでおく（開いた時に最初に見える1枚だけ。通信を使いすぎない）
  function 絵の先読み() { var 日 = 日々().slice(-1)[0], 名 = 日 && 升の絵(日); if (名 && !動画か(名)) 絵を取る(String(名), 日, '後').catch(function () { }); }

  // ---- 写真: 宿から切れ切れに来る（{b64, mime, 次}）。つないで Blob にする。宿へは一度に5枚まで
  var 待ち列 = [], 走る = 0;
  function 順に(仕事, 先に) {
    return new Promise(function (ok, ng) { (先に ? 待ち列.unshift : 待ち列.push).call(待ち列, { 仕事: 仕事, ok: ok, ng: ng }); 回す(); });
  }
  function 回す() {
    while (走る < 5 && 待ち列.length) (function (x) {
      走る++;
      Promise.resolve().then(x.仕事).then(function (v) { 走る--; x.ok(v); 回す(); }, function (e) { 走る--; x.ng(e); 回す(); });
    })(待ち列.shift());
  }
  // 版9（12-22 ケンジ「写真の読み込みの速さ」）: 大きい写真は 1.25MB ずつ3本同時に読む（絵の倉 の 集める）。長さ を渡すと 宿は置き場所を覚えていて、棚を探し直さずに すぐ読める。
  //   1切れが門の倉に入る大きさ（1.9MB まで）なので、ほかの端末で開いた時は宿まで行かずに門から来る。写真も一度に5枚まで（前は2枚ずつ・2MBを順番に）
  function 写真を読む(月, 名) {
    return 道具.絵.集める({ 切れ: 1310720, 同時: 3, 上: 一枚の上, 型: 'image/jpeg', 読む: 写真の切れ(月, 名) }).約.catch(function (e) { if (e && e.わけ) return null; throw e; });
  }
  function 写真の切れ(月, 名) {
    return function (始め, 長さ) {
      return 道具.口.呼ぶ(道.絵日記の写真, { 月: 月, 名: 名, 始め: 始め, 長さ: 長さ }).then(function (r) {
        if (!r || r.無 || typeof r.b64 !== 'string') throw { わけ: r && r.わけ || '見つからない' };
        var s = atob(r.b64), u = new Uint8Array(s.length); for (var k = 0; k < s.length; k++) u[k] = s.charCodeAt(k);
        return { u: u, 全体: r.全体, 型: r.mime };
      });
    };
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
  // ---- 小さい絵（サムネ）: 月ごとに 8枚ずつまとめて宿に聞く（列の前に入れる）。絵の倉に 絵日記小/ で置くので、2回目からは端末からすぐ
  var 小の待ち = {}, 小の針 = 0, 小なし = false, 小ない名 = {};
  function 小の鍵(名, 日) { return 棚() + '絵日記小/' + 名の月(名, 日) + '/' + 名; }
  function 小さく取る(名, 日) {
    var 月 = 名の月(名, 日);
    return 道具.絵.取る(小の鍵(名, 日), function () {
      if (小なし || 小ない名[名]) return null;
      return new Promise(function (ok) { (小の待ち[月] = 小の待ち[月] || []).push({ 名: 名, ok: ok }); if (!小の針) 小の針 = setTimeout(小を流す, 30); });
    });
  }
  function 小を流す() {
    小の針 = 0; var 表 = 小の待ち; 小の待ち = {};
    Object.keys(表).forEach(function (月) {
      for (var k = 0; k < 表[月].length; k += 8) (function (組) {
        function 無し() { 組.forEach(function (x) { x.ok(null); }); }
        順に(function () { return 小なし ? null : 道具.口.呼ぶ(道.絵日記の小さな絵, { 月: 月, 名たち: 組.map(function (x) { return x.名; }) }); }, true).then(function (r) {
          if (!r || r.無 || !r.絵 || typeof r.絵 !== 'object') { if (r && r.無) 小なし = true; 無し(); return; } // 道がまだ通っていなければ、この間は元の絵だけ
          組.forEach(function (x) { var u = r.絵[x.名]; if (typeof u === 'string' && /^data:image\//.test(u)) x.ok(字を絵に(u)); else { 小ない名[x.名] = 1; x.ok(null); } });
        }, 無し);
      })(表[月].slice(k, k + 8));
    });
  }
  function 字を絵に(u) { var i = u.indexOf(','), 型 = u.slice(5, u.indexOf(';')) || 'image/jpeg', b = atob(u.slice(i + 1)), a = new Uint8Array(b.length); for (var k = 0; k < b.length; k++) a[k] = b.charCodeAt(k); return new Blob([a], { type: 型 }); }
  // img に絵をはめる: 升（目録の小さな絵）→ 小さい絵 → 元の絵 の順に、来たものから出す（元の絵が来たら小さい絵では上書きしない）
  //   o.読む: 元の絵を 'しない'（端末にある時だけ）・'後'・'先'・'なければ'（小さい絵がないときだけ読む）
  function 絵をはめる(img, 名, 日, o) {
    o = o || {};
    var 自分 = 世, 大 = false;
    if (o.升 && 升[日] && 升[日].名 === 名) { img.src = 升[日].u; img.hidden = false; if (o.升だけ) return; }
    function 置く(u, 大きい) { if ((世 !== 自分 && !img.isConnected) || 大) return; if (大きい) 大 = true; img.src = u; img.hidden = false; if (o.できた) o.できた(); }
    function だめ() { if (!img.getAttribute('src')) { img.hidden = true; if (o.だめ) o.だめ(); } }
    // 隠れた img は見張れないので、見えている親（札・升）を見張る。本文の写真はすぐ読む
    var 読む = function () {
      var 元 = o.読む || '後';
      var 小 = 動画か(名) ? Promise.resolve(null) : 小さく取る(名, 日).then(null, function () { return null; });
      小.then(function (u) { if (u) 置く(u, false); });
      var 大p = 元 === 'なければ' ? 小.then(function (u) { return u ? null : 絵を取る(名, 日, '後'); }) : 絵を取る(名, 日, 元);
      大p.then(function (u) { if (u) 置く(u, true); else 小.then(function (x) { if (!x) だめ(); }); }, function () { 小.then(function (x) { if (!x) だめ(); }); });
    };
    if (o.すぐ || !img.parentNode) 読む(); else 見えたら(img.parentNode, 読む);
  }

  // ---- 顔を替える（上の帯と中を作り直す）
  function 顔替え(名) {
    if (場.去る) { try { 場.去る(); } catch (e) { } } // 書く画面なら下書きを残す
    マイクを止める(); 板を閉じる();
    if (場.下 && 場.下.parentNode) 場.下.parentNode.removeChild(場.下); // 下の木の帯（書く・1日）
    世++; 顔 = 名; 場 = {}; 幕を閉じる(); 動画を止める();
    空に(上); 空に(中); 中.scrollTop = 0;
    if (見張り) { try { 見張り.disconnect(); } catch (e) { } }
    箱.setAttribute('data-顔', 名);
    return 中;
  }
  function 題の板(親, 字) { return 要('div', 'nk-題', 親, 字); }
  function 帯の字() {
    if (!場.時 || 顔 === '日' || 顔 === '書く') return; // その日の画面では「裏でしまっているよ」などを消さない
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
    // 今の宿と同じ並び: ✏️ 今日を書く・📷 写真を足す・🔍 さがす・🗓 暦
    部.ボタン(上, { 絵: '✏️', 形: '丸', 題: '今日を書く', 押す: function () { 書く(今日()); } }).setAttribute('data-nk', '今日を書く');
    部.ボタン(上, { 絵: '📷', 形: '丸', 題: '写真を足す（撮った日の日記へ）', 押す: function () { 写真を選ぶ(function (fs) { 写真を日記へ足す(fs, 場.注); }); } }).setAttribute('data-nk', '写真を足す');
    部.ボタン(上, { 絵: '🔍', 形: '丸', 題: 'さがす', 押す: さがす板 }).setAttribute('data-nk', 'さがす');
    部.ボタン(上, { 絵: '🗓', 形: '丸', 題: 'ミニカレンダー', 押す: function () { ミニを出す = !ミニを出す; 場.ミニ.hidden = !ミニを出す; ミニを描く(); } });
    場.時 = 部.様子(上, ''); 場.時.classList.add('nk-時');
    場.ミニ = 要('div', 'nk-ミニ', 紙); 場.ミニ.hidden = !ミニを出す;
    場.注 = 要('div', 'nk-注', 紙); 場.注.setAttribute('aria-live', 'polite');
    場.中 = 要('div', 'nk-家', 紙);
    帯の字(); 家の中を描く(); ミニを描く();
  }
  function 家の中を描く() {
    if (顔 !== '家' || !場.中) return;
    var 箱2 = 場.中; 空に(箱2);
    if (目録を待つ(箱2)) return;
    var 新 = 日々().pop();
    if (新) 新しい日の札(箱2, 新);
    else 部.空(箱2, 'まだ日記がないよ。✏️ で今日を書いてね');
    // この端末の下書き（しまう前のもの）
    var 下 = Object.keys(下書きの札()).sort().reverse();
    if (下.length) { var 下箱 = 部.一覧(箱2); 下箱.classList.add('nk-下書き'); 下.slice(0, 10).forEach(function (日) { 部.行(下箱, { 絵: '✏️', 題: 日の題(日) + ' の下書き', 横: 'つづける', 押す: function () { 書く(日); } }); }); }
    // 🔍 さがした日
    if (探した) {
      要('p', 'nk-小', 箱2, '🔍「' + 探した.言葉 + '」の日: ' + (探した.近い ? '近い言葉で ' : '') + (探した.日々.length ? 探した.日々.length + ' 日' : '見つからなかったよ'));
      var 探 = 部.一覧(箱2); 探.setAttribute('data-nk', 'さがした');
      探した.日々.slice(0, 60).forEach(function (日) { 部.行(探, { 絵: '📔', 題: 日の題(日), 横: 添える題(行の(日)), 押す: function () { 日を開く(日); } }); });
      部.ボタン(箱2, { 字: 'さがすのをやめる', 絵: '✖', 形: '小', 押す: function () { 探した = null; 家の中を描く(); } });
    }
  }
  // いちばん新しい日の札（左に表紙、右に 日・題・日付と天気とタグ・書き出し）。形は部品のタイルを借りる
  function 新しい日の札(親, 日) {
    var 行 = 行の(日) || {};
    var b = 部.タイル(親, { 絵: '📔', 字: '', 押す: function () { 日を開く(日); } });
    b.classList.add('nk-札'); b.setAttribute('data-日', 日); 触れたら(b, 日);
    表紙を置く(b, 升の絵(日), 日);
    var s = b.querySelector('.部-タイルの字'); s.textContent = 日の題(日);
    if (添える題(行)) 要('small', 'nk-札の題', s, 添える題(行));
    要('small', '', s, 日.replace(/-/g, '/') + (行.天気 ? ' ・ ' + 行.天気 : '') + ((行.タグ || []).length ? ' ・ #' + 行.タグ.slice(0, 4).join(' #') : ''));
    if (行.初め) 要('small', '', s, 印を除く(行.初め).slice(0, 60));
    return b;
  }
  // 札の表紙: 📔 の上に絵を重ね、読めたら絵だけにする
  function 表紙を置く(b, 名, 日) {
    if (!名) return;
    var 絵の字 = b.querySelector('.部-タイルの絵');
    var img = 要('img', 'nk-表紙', null); img.alt = ''; img.decoding = 'async'; img.hidden = true;
    b.insertBefore(img, b.firstChild);
    if (動画か(名)) { 要('i', 'nk-動', b, '▶'); }
    絵をはめる(img, 名, 日, { 升: true, 読む: 動画か(名) ? 'しない' : 'なければ', できた: function () { if (絵の字) 絵の字.hidden = true; } });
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
      // 版6（12-19 ケンジ「日を触るとその日の日記を作れるように。デイリーノートみたいに」）: ある日は開く、ない日はその日の ✏️ 書く へ（未来の日は押せない）
      if (行の(日)) { b.setAttribute('data-ある', ''); b.setAttribute('aria-label', 日の題(日) + ' 日記あり'); b.onclick = function () { 日を開く(日); }; 触れたら(b, 日); }
      else if (日 <= 今日()) { b.setAttribute('data-書ける', ''); b.setAttribute('aria-label', 日の題(日) + ' の日記を書く'); b.title = 'この日の日記を書く'; b.onclick = function () { 書く(日); }; }
      else b.disabled = true;
    })(今の月 + '-' + 二(d), d);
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
    if (!並.length) { 部.空(箱2, 作り直し中 ? '目録を作り直しているよ…（日記は消えていないよ）' : 'この月の日記はまだないよ'); if (月 === 今月()) 空なら作り直す(); return; }
    var 板 = 部.タイルたち(箱2); 板.classList.add('nk-月の板');
    並.forEach(function (日) {
      var 行 = 行の(日) || {};
      var b = 部.タイル(板, { 絵: '📔', 字: '', 押す: function () { 日を開く(日); } });
      b.classList.add('nk-月の札'); b.setAttribute('data-日', 日); 触れたら(b, 日);
      表紙を置く(b, 升の絵(日), 日);
      var s = b.querySelector('.部-タイルの字'); s.textContent = 日の題(日);
      if (添える題(行)) 要('small', 'nk-札の題', s, 添える題(行));
      if (行.初め) 要('small', '', s, 印を除く(行.初め).slice(0, 40));
      if ((行.写真 || []).length > 1) 要('em', 'nk-枚', b, '📷' + 行.写真.length);
      b.setAttribute('aria-label', 日の題(日) + ' 日記あり');
    });
  }

  // ---- 日: 題・副題・日付・天気や #タグ・本文（写真はその場所に）
  function 日を開く(日) {
    var 紙 = 顔替え('日'); 今の日 = 日; 今の月 = 日.slice(0, 7);
    var 行 = 行の(日) || {}, 自分 = 世;
    部.ボタン(上, { 字: 'もどる', 絵: '📔', 形: '戻る', 押す: function () { 離れる(function () { if (月から) 月を描く(); else 家を描く(); }); } });
    部.ボタン(上, { 字: '書く', 絵: '✏️', 形: '戻る', 題: '今見ている写真の字を書く・直す', 押す: function () { ここに書く(場.枚[場.今番]); } }).setAttribute('data-nk', '書く');
    部.ボタン(上, { 絵: '📷', 形: '丸', 題: '写真を足す（撮った日の日記の下に）', 押す: function () { 離れる(function () { if (場.直し) 直しをとじる(); 写真を選ぶ(function (fs) { 写真を日記へ足す(fs, 場.注); }); }); } }).setAttribute('data-nk', '日の写真');
    部.ボタン(上, { 絵: '⚙️', 形: '丸', 題: 'タグ・日付・1日の全文を直す', 押す: function () { 離れる(function () { 書く(日); }); } }).setAttribute('data-nk', '全文を書く');
    場.時 = 部.様子(上, ''); 場.時.classList.add('nk-時');
    場.注 = 要('div', 'nk-注', 紙);
    場.欠 = 要('div', 'nk-注', 紙); 場.欠.hidden = true; 場.欠.setAttribute('data-nk', '抜けた写真');
    紙の枠を置く(紙, 日);
    場.副題 = 要('div', 'nk-副題', null, 添える題(行)); 場.副題.hidden = !場.副題.textContent;
    場.性 = 要('div', 'nk-性', null); 場.性.hidden = true;
    場.本 = 要('div', 'nk-本文', null);
    追を出す(false); 枚を並べる(日, (行.写真 || []).filter(Boolean), {});
    めくりを始める();
    var 写し = 日の写し(日), 描いた = null;
    var 開いた番 = しまい数[日] || 0; // 版12: 読んでいる間に しまった時は、後から来た前の文で上書きしない
    function 描く(文, 更新) {
      if (世 !== 自分 || (しまい数[日] || 0) !== 開いた番) return;
      場.更新 = 更新 == null ? '' : String(更新);
      if (文 === 描いた || 場.直し) return;
      描いた = 文; 場.全 = 場.元文 = 文; 追を出す(true); 本文を描く(日, 文);
    }
    if (写し) { 描く(写し.文, 写し.更新); 見た印(日); }
    if (写し && 写し.待ち) { しまいの字(日); return; } // しまい終わるまで、宿の前の文は読まない
    // 目録の更新と写しの更新が同じで、目録がいま読んだものなら、聞き直さない
    if (写し && 行.更新 && 読んだ時 && String(写し.更新) === String(行.更新)) { 抜けた写真を見る(日); return; }
    var 始め = Date.now();
    if (!写し) {
      // 写しがないとき: 目録の写真はもう並んでいるので、字だけ部品の読みこみで待つ
      部.読みこみ(場.本, function () { return 先の日[日] || 日を取る(日, 行); }, function (親, r) {
        if (世 !== 自分) return;
        var 文 = typeof r.文 === 'string' ? r.文 : '';
        日をしまう(日, 文, r.更新);
        if ((しまい数[日] || 0) !== 開いた番) return;
        if (!文.trim()) { 空に(場.本); if (!場.枚[0].名) 部.空(場.本, 'この日は字がないよ'); 場.全 = 場.元文 = ''; 場.更新 = String(r.更新 || ''); 追を出す(true); return; }
        描く(文, r.更新); 場.時.textContent = '⏱ ' + ((Date.now() - 始め) / 1000).toFixed(1) + '秒で開いたよ'; 抜けた写真を見る(日);
      }).読む();
      return;
    }
    場.時.textContent = '新しくしているよ…';
    (先の日[日] || 呼ぶ(道.絵日記の1日, { 日: 日 })).then(function (r) {
      if (!r || typeof r.文 !== 'string') throw { わけ: '字がない' };
      if ((しまい数[日] || 0) !== 開いた番) return;
      日をしまう(日, r.文, r.更新);
      if (世 !== 自分) return;
      場.時.textContent = r.文 === 写し.文 ? '' : '新しくしたよ';
      描く(r.文, r.更新); 抜けた写真を見る(日);
    }, function (e) {
      if (世 !== 自分) return;
      場.時.textContent = '前に読んだ写し（' + わけ(e) + '）';
    });
  }
  // ---- 版17: 紙の枠と、写真1つに紙1枚
  var 集め = null;
  function 紙の部品を読む() {
    return 後読み係.読む('塊/紙めくり.js', '紙めくり');
  }
  function 紙の枠を置く(親, 日) {
    場.面 = 要('div', 'nk-めくり', 親); 場.面.setAttribute('data-縦', '');
    var 面 = 要('div', 'men', 要('div', 'nk-枠 kiwaku', 場.面)), 帯 = 要('header', 'obi', 面);
    function 矢(向, d, 名) { var b = 要('button', 'ya', 帯); b.type = 'button'; b.disabled = true; b.setAttribute('aria-label', 名); b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>'; b.onclick = function () { 離れる(function () { if (場.直し) 直しをとじる(); 枚へ(向); }); }; return b; }
    場.前へ = 矢(-1, 'M15 5l-7 7 7 7', '前の写真へ');
    var 行 = 要('span', 'gyo', 要('div', 'ue', 帯)); 要('b', '', 行, 日の題(日)); 場.数 = 要('i', 'nk-枚の数', 行); 場.数.setAttribute('aria-live', 'polite');
    場.次へ = 矢(1, 'M9 5l7 7-7 7', '次の写真へ');
    場.上絵 = 要('div', 'ba nk-上の絵', 面);
    // 版4: 字の塊を押すと、その塊だけ その場で直す
    場.上絵.addEventListener('click', function (e) {
      if (場.全 == null || 場.直し || !e.target.closest) return;
      if (e.target.closest('.nk-絵, .nk-つなぎ, a, button, textarea, .nk-直す')) return;
      var el = e.target.closest('.nk-文 > *'); if (!el || !el.__行) return;
      var 塊 = el.parentNode, 丸 = 塊.__塊; if (丸) el = 塊; // 版18: その写真の字は、まるごと1つの欄で
      var r = document.caretRangeFromPoint && document.caretRangeFromPoint(e.clientX, e.clientY), 点 = r && r.startContainer.nodeType === 3 ? { 字: r.startContainer.data, 何字: r.startOffset } : null;
      直しを開く(el, (丸 || el.__行)[0], (丸 || el.__行)[1], { 枚: 場.枚.filter(function (y) { return y.m.contains(el); })[0], 点: 点 });
    });
  }
  function 追を出す(出す) { if (出す) 場.面.removeAttribute('data-追なし'); else 場.面.setAttribute('data-追なし', ''); }
  function めくりを始める() { var 私 = 場; if (window.紙めくり) めくりを付ける(私); else 紙の部品を読む().then(function () { if (場 === 私) めくりを付ける(私); }, なにも); }
  function めくりを付ける(私) {
    if (私.め) return;
    if (!document.getElementById('nk-紙の形')) { var st = document.createElement('style'); st.id = 'nk-紙の形'; st.textContent = 紙めくり.形 + '.nk-めくり{' + 紙めくり.木の色 + '}'; document.head.insertBefore(st, document.head.firstChild); }
    私.面.removeAttribute('data-縦'); var 所 = 私.上絵;
    私.め = 紙めくり.作る(所, {
      となり: function (向) { var y = 場 === 私 && !私.直し && 私.枚[私.今番 + 向]; return y ? y.m : null; },
      めくる: 枚へ, 静か: function () { return document.documentElement.hasAttribute('data-軽く'); },
      譲る: function (向) { return !私.直し && (向 < 0 ? 私.今番 === 0 : 私.枚.length === 1); } // 1枚目で右へ払う = 宿の「戻る」。写真が1枚の日は 何も横取りしない
    });
    所.addEventListener('touchmove', function (e) { if (私.め.指の番()) e.stopPropagation(); }, { passive: true });
    function 測る() { if (!所.clientWidth || !所.clientHeight) return; 私.め.測る(); var d = 私.め.大きさ(), 行 = d.行 > 8 ? d.行 : 30; 所.style.setProperty('--絵の行', Math.max(私.直し ? 3 : 5, Math.floor(d.高 * (私.直し ? 0.4 : 0.55) / 行))); if (私.直し) 私.直し.見せる(); }
    私.測る = 測る; 測る(); if (window.ResizeObserver) { var 見 = new ResizeObserver(function () { if (!所.isConnected) return 見.disconnect(); 測る(); }); 見.observe(所); }
    私.枚.forEach(function (y) { y.m.inert = true; }); 枚を見せる(私.今番);
  }
  function 枚の帯() { var n = 場.枚.length; 場.数.textContent = n > 1 ? (場.今番 + 1) + ' / ' + n : ''; 場.前へ.disabled = 場.今番 <= 0; 場.次へ.disabled = 場.今番 >= n - 1; }
  function 枚を見せる(番) { 場.今番 = 番; 場.今名 = 場.枚[番].名; if (場.め) 場.め.見せる(場.枚[番].m); 枚の帯(); }
  function 枚へ(向, 途中) {
    if (!場.め || 場.直し) return; 場.め.止める(); var y = 場.枚[場.今番 + 向], 私 = 場; if (!y) return;
    動画を止める(); y.m.querySelector('.maki').scrollTop = 0; 場.今番 += 向; 場.今名 = y.名; 枚の帯();
    場.め.動かす(y.m, 向, 途中, function () { var a = document.activeElement; if (a && 私.上絵.contains(a)) y.m.querySelector('.maki').focus({ preventScroll: true }); });
  }
  document.addEventListener('keydown', function (e) {
    var 向 = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 }[e.key], t = e.target; if (!向 || 顔 !== '日' || !場.め || 場.直し || 幕 || 板) return;
    if (e.altKey || e.ctrlKey || e.metaKey || e.isComposing || e.defaultPrevented || t && t !== document.body && !箱.contains(t) || t && t.closest && t.closest('input,textarea,select,video,[contenteditable="true"]')) return;
    var r = 場.上絵.getBoundingClientRect(), 上の = r.width && document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); if (!上の || !場.上絵.contains(上の)) return;
    e.preventDefault(); 枚へ(向);
  });
  function 時の印(名) { var m = /(\d{4})-?(\d\d)-?(\d\d)[_ T-]?(\d\d)?(\d\d)?(\d\d)?/.exec(String(名 || '')); return m ? m.slice(1).map(function (x) { return x || '00'; }).join('') : ''; }
  // 写真（撮った順）を1つずつ紙にする。写真の無い日は 字だけの紙が1枚。今見ている写真の紙は そのまま
  function 枚を並べる(日, 名々, 添え) {
    var 見た = {}, 並 = [], 古 = 場.枚 || [], 前名 = 場.今名, 前番 = 場.今番 || 0, 高さ = 古.length ? 古[前番].m.querySelector('.maki').scrollTop : 0;
    名々.forEach(function (n, k) { n = String(n || '').trim(); if (n && !見た[n]) { 見た[n] = 1; 並.push({ 名: n, 印: 時の印(n), k: k }); } });
    並.sort(function (a, b) { if (a.印 && b.印 && a.印 !== b.印) return a.印 < b.印 ? -1 : 1; return a.k - b.k; });
    if (場.め) 場.め.止める(); 動画を止める();
    場.枚 = (並.length ? 並 : [{ 名: '' }]).map(function (x, i) {
      var m = 要('div', 'mai', null), 巻 = 要('div', 'maki', 要('div', 'hira', m)), 紙 = 要('div', 'kei nk-紙', 巻), y = { 名: x.名, m: m, 字: null };
      巻.tabIndex = -1; m.inert = !!場.め;
      if (x.名) { var 札 = 絵の札(要('div', 'nk-枚の絵', 紙), x.名, 日); if (添え[x.名]) 要('span', 'nk-絵の言葉', 札, 添え[x.名]); }
      if (!i) { 紙.appendChild(場.副題); 紙.appendChild(場.性); 紙.appendChild(場.本); y.字 = 場.本; } else y.字 = 要('div', 'nk-枚の字', 紙);
      var 追 = 部.ボタン(紙, { 字: 'ここに書く', 絵: '＋', 形: '小', 押す: function () { ここに書く(y); } }); 追.classList.add('nk-追記'); 追.setAttribute('data-nk', 'ここに書く');
      場.上絵.appendChild(m); return y;
    });
    古.forEach(function (y) { y.m.remove(); });
    var 番 = 前名 ? 場.枚.map(function (y) { return y.名; }).indexOf(前名) : -1, 同じ = 番 >= 0 || !前名 && 古.length;
    枚を見せる(番 >= 0 ? 番 : Math.min(前番, 場.枚.length - 1)); if (同じ && 高さ) 場.枚[場.今番].m.querySelector('.maki').scrollTop = 高さ;
  }
  function 本文を描く(日, 文) {
    var h = 頭(文), 目の絵 = ((行の(日) || {}).写真 || []).filter(Boolean);
    空に(場.性); 空に(場.本);
    if (h.title && h.title !== 日 && !/^\d{4}-\d\d-\d\d$/.test(String(h.title).trim())) { 場.副題.textContent = String(h.title); 場.副題.hidden = false; }
    [h.weather && '天気 ' + h.weather, h.mood && '気分 ' + h.mood].concat(並び(h.tags).map(function (x) { return '#' + x; })).filter(Boolean).forEach(function (x) { 要('span', '', 場.性, x); });
    場.性.hidden = !場.性.firstChild;
    var 本 = 本文だけ(文), 行々 = 本.split('\n'), 塊 = 字の塊たち(行々), 外 = [], k = 0;
    塊.forEach(function (x) { if (x.始 > k) 外.push([k, x.始]); k = x.終 + 1; }); if (k < 行々.length) 外.push([k, 行々.length]);
    集め = { 名: [], 添え: {} };
    var 今まで = md(null, 本, 日, 外); 塊.forEach(function (x) { x.字 = md(null, 本, 日, [[x.始 + 1, x.終]]); x.字.__塊 = [x.始 + 1, x.終]; });
    var 名々 = 集め.名.concat(目の絵), 添え = 集め.添え; 集め = null;
    枚を並べる(日, 名々, 添え);
    if (今まで.textContent.trim() || 今まで.querySelector('hr,table,pre')) 場.本.appendChild(今まで);
    塊.forEach(function (x) { x.枚 = 場.枚.filter(function (y) { return y.名 === x.名; })[0]; if (!x.枚) 場.本.appendChild(x.字); }); // 写真が無くなった字は1枚目に
    塊.forEach(function (x) { if (x.枚) { x.枚.字.appendChild(x.字); x.枚.塊 = x.字; x.枚.m.querySelector('.nk-追記').hidden = true; } });
    if (!場.本.firstChild && !場.枚[0].名) 部.空(場.本, 'この日は字がないよ');
  }

  // ---- その写真だけの字の印（日記の文の中に残す形）
  var 文の印 = /^%%文:(.+?)%%\s*$/, 文の終 = /^%%文おわり%%\s*$/;
  function 印を除く(t) { return String(t || '').replace(/%%文(?:おわり(?:%%)?|:[^%]*(?:%%|$))/g, ' ').replace(/\s+/g, ' ').trim(); }
  function 字の塊たち(行々) { // [{名, 始: 印の行, 終: おわりの行}]。閉じていない印は 塊にしない（中の字は 今までの字として出る）
    var 出 = [], 開 = null;
    行々.forEach(function (l, i) { var m = 文の印.exec(l); if (m) { 開 = { 名: m[1].trim(), 始: i }; return; } if (開 && 文の終.test(l)) { 開.終 = i; 出.push(開); 開 = null; } });
    return 出;
  }
  // 名 の写真の行のすぐ下に、字の塊を足す（文に写真の行が無ければ それも足す）
  function 字の塊を足す(全, 名, 字) {
    function 探す(行々) { for (var i = 0; i < 行々.length; i++) { var re = /!\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g, m; while ((m = re.exec(行々[i]))) if (m[1].trim() === 名) return i; } return -1; }
    var 頭 = 頭の字(全), 行々 = 全.slice(頭.length).split('\n'), i = 探す(行々);
    if (i < 0) { 全 = 時順に入れる(全, 名) || 全.replace(/\s*$/, '\n\n') + '![[' + 名 + ']]\n'; 行々 = 全.slice(頭.length).split('\n'); i = 探す(行々); }
    var 位 = i + 1; if (!絵だけの行.test(行々[i])) while (位 < 行々.length && 行々[位].trim()) 位++;
    字の塊たち(行々).forEach(function (b) { if (位 > b.始 && 位 <= b.終) 位 = b.終 + 1; });
    var 足 = ['%%文:' + 名 + '%%'].concat(字.split('\n'), ['%%文おわり%%']); if (行々[位] && 行々[位].trim()) 足.push('');
    return 頭 + 行々.slice(0, 位).concat(足, 行々.slice(位)).join('\n');
  }
  function 空の塊を外す(行々) { // 字が無くなった塊は 印ごと外す
    字の塊たち(行々).reverse().forEach(function (b) { if (!行々.slice(b.始 + 1, b.終).join('').trim()) 行々.splice(b.始, b.終 - b.始 + 1); }); return 行々;
  }
  // ✏️ 書く・＋ ここに書く: その写真の字を まるごと その場で。まだ無ければ 新しく。写真の無い日は いちばん下へ
  function ここに書く(y) {
    if (場.全 == null) { 道具.知らせ.出す('いま日記を読んでいるよ。少しだけ待ってね'); return; }
    var 全 = そろえる(場.全), 行々 = 全.slice(頭の字(全).length).split('\n'), b = y.名 ? 字の塊たち(行々).filter(function (x) { return x.名 === y.名; }).pop() : null, n;
    if (y.名 && !b) return 直しを開く(null, 0, 0, { 枚: y, 新: y.名 });
    if (b) return 直しを開く(y.塊, b.始 + 1, b.終, { 枚: y });
    n = 行々.join('\n').replace(/\s+$/, '').split('\n').length;
    直しを開く(null, n, n, { 枚: y });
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
  function md(親, 本文, 日, 範囲) {
    var 箱2 = 要('div', 'nk-文', 親), 全行 = String(本文 || '').split('\n'), 行 = 全行, i = 0;
    // 版4: 字の塊ごとに 本文の何行目から何行目か（__行）を付ける（押してその塊だけ直す）
    (範囲 || [[0, 全行.length]]).forEach(function (r) { 行 = 全行.slice(0, r[1]); i = r[0]; 回す(); }); // 範囲 = [[何行目から, 何行目の前まで]]
    function 回す() { while (i < 行.length) {
      var 始 = i, 数 = 箱2.childNodes.length; 一塊();
      for (var c2 = 数; c2 < 箱2.childNodes.length; c2++) { var el = 箱2.childNodes[c2]; if (el.nodeType === 1 && !el.classList.contains('nk-空き') && !el.classList.contains('nk-絵たち')) el.__行 = [始, i]; }
    } }
    function 一塊() {
      var l = 行[i];
      if (文の印.test(l) || 文の終.test(l)) { i++; return; }
      if (/^\s*$/.test(l)) {
        var 空数 = 0; while (i < 行.length && /^\s*$/.test(行[i])) { 空数++; i++; }
        if (集め && (!箱2.lastChild || i >= 行.length || 絵だけの行.test(行[i]))) return; // 写真を上へ寄せたあとの すき間は詰める
        var 前 = 箱2.lastChild, 前の絵か = !!(前 && 前.classList && 前.classList.contains('nk-絵たち')), 次の絵か = i < 行.length && 絵だけの行.test(行[i]);
        for (var k = 0, 空き = 空きの数(空数, 前の絵か, 次の絵か); k < 空き; k++) 要('p', 'nk-空き', 箱2, '\u00a0');
        return;
      }
      if (絵だけの行.test(l)) {
        var 名々 = [], 添え = {};
        while (i < 行.length && 絵だけの行.test(行[i])) { 行[i].replace(/!\[\[([^\]|]+)(?:\|([^\]]*))?\]\]/g, function (_, n, t) { 名々.push(n.trim()); if (t && !/^\d+(x\d+)?$/.test(t.trim())) 添え[n.trim()] = t.trim(); return ''; }); i++; }
        if (集め) { 集め.名 = 集め.名.concat(名々); Object.keys(添え).forEach(function (k) { 集め.添え[k] = 添え[k]; }); return; }
        絵の列(箱2, 名々, 日);
        return;
      }
      if (/^\s*```/.test(l)) { var c = []; i++; while (i < 行.length && !/^\s*```/.test(行[i])) c.push(行[i++]); i++; 要('pre', '', 箱2, c.join('\n')); return; }
      var h = /^(#{1,6})\s+(.*)$/.exec(l);
      if (h) { 飾り(要(h[1].length <= 2 ? 'h4' : 'h5', '', 箱2), h[2], 日); i++; return; }
      if (/^\s*([-*_])\1{2,}\s*$/.test(l)) { 要('hr', '', 箱2); i++; return; }
      if (/^\s*\|/.test(l)) {
        var 横 = 要('div', 'nk-横', 箱2), tb = 要('table', '', 横), 見出し行 = true;
        横.setAttribute('data-払いなし', '');
        while (i < 行.length && /^\s*\|/.test(行[i])) {
          var r = 行[i++]; if (/^\s*\|[\s:|-]+\|?\s*$/.test(r)) return;
          var tr = 要('tr', '', tb); 升目(r).forEach(function (x) { 飾り(要(見出し行 ? 'th' : 'td', '', tr), x, 日); }); 見出し行 = false;
        }
        return;
      }
      if (/^\s*>/.test(l)) { var q = []; while (i < 行.length && /^\s*>/.test(行[i])) q.push(行[i++].replace(/^\s*>\s?/, '')); 飾り(要('blockquote', '', 箱2), q.join(' '), 日); return; }
      var 順 = /^\s*\d+[.)]\s+/.test(l);
      if (順 || /^\s*[-*]\s+/.test(l)) {
        var ul = 要(順 ? 'ol' : 'ul', '', 箱2), 型 = 順 ? /^\s*\d+[.)]\s+/ : /^\s*[-*]\s+/;
        while (i < 行.length && 型.test(行[i])) { 飾り(要('li', '', ul), 行[i].replace(型, '').replace(/^\[[ xX]\]\s*/, function (m) { return /[xX]/.test(m) ? '☑ ' : '☐ '; }), 日); i++; }
        return;
      }
      var p = [];
      while (i < 行.length && !/^\s*$/.test(行[i]) && !/^\s*(```|#{1,6}\s|\||>|[-*]\s|\d+[.)]\s)/.test(行[i]) && !絵だけの行.test(行[i]) && !文の印.test(行[i]) && !文の終.test(行[i])) p.push(行[i++]);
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
      if ((m = /^!\[\[([^\]|]+)(?:\|[^\]]*)?\]\]$/.exec(p))) { if (集め) { 集め.名.push(m[1].trim()); return; } 絵の列(親, [m[1].trim()], 日, true); return; }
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
    if (動画か(名)) { 要('i', '', 札, '▶'); 札.onclick = function () { if (!札.querySelector('video')) 動画を流す(札, 名, 日); }; return 札; }
    var img = 要('img', '', 札); img.alt = ''; img.decoding = 'async'; img.loading = 'lazy'; img.hidden = true;
    絵をはめる(img, 名, 日, { 読む: '先', すぐ: true, できた: function () { 仮.hidden = true; }, だめ: function () { 仮.textContent = '🖼️ 読めなかったよ'; } });
    札.onclick = function () { if (img.src) 大きく(列, 名); };
    return 札;
  }
  // 動画: 押したら その場で流す。届いた分から見られて、2回目からは端末の中から（絵の倉）。紙をめくる・閉じると止まる
  var 流し = null;
  function 動画を止める() { var x = 流し; 流し = null; if (!x) return; x.止める(); x.v.remove(); x.仮.textContent = '🎞️'; x.仮.hidden = false; }
  function 動画を流す(札, 名, 日) { // 鍵の「書庫の動画/」は 絵の倉で動画の棚に入る印（写真の棚を押し出さない）
    動画を止める(); var 仮 = 札.querySelector('.nk-絵の仮'), v = 要('video', 'nk-動画', 札), 月 = 名の月(名, 日), 私 = 流し = { v: v, 仮: 仮, 止める: なにも };
    v.controls = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('data-払いなし', ''); v.hidden = true; 仮.textContent = '読んでいるよ…';
    v.addEventListener('pointerdown', function (e) { if (e.clientY > v.getBoundingClientRect().bottom - 80) e.stopPropagation(); }); // 下の帯（進み具合）を動かす時は めくらない
    v.addEventListener('loadedmetadata', function () { v.hidden = false; 仮.hidden = true; });
    私.止める = 道具.絵.流して見る(v, 棚() + '書庫の動画/絵日記/' + 月 + '/' + 名, { 読む: 写真の切れ(月, 名), 型: 'video/mp4', 上: 300 * 1048576,
      進み: function (p) { if (流し === 私 && v.hidden) 仮.textContent = '読んでいるよ… ' + Math.round(p * 100) + '%'; },
      誤り: function (e) { if (流し !== 私) return; 動画を止める(); 仮.textContent = '読めなかったよ（' + (e && e.message === '大きすぎる' ? '300MB より大きい' : わけ(e)) + '）'; } });
  }
  // 2枚以上の列には「写真 1 / 3 ← 横にめくる」を付ける
  function 絵の数を付ける(親) {
    Array.prototype.forEach.call(親.querySelectorAll('div.nk-絵たち'), function (列) {
      var 数 = 列.querySelectorAll('.nk-絵').length; if (数 < 2) return;
      var 字 = 要('p', 'nk-絵の数', null);
      function 書く() { var n = 列.clientWidth ? Math.round(列.scrollLeft / 列.clientWidth) + 1 : 1; 字.textContent = '写真 ' + Math.min(数, Math.max(1, n)) + ' / ' + 数 + '　← 横にめくる'; }
      書く(); 列.addEventListener('scroll', 書く, { passive: true });
      列.parentNode.insertBefore(字, 列.nextSibling);
      // 版6（12-19 ケンジ「パソコンでもめくれるように小さい矢印」）: 列を枠に入れ、左右に小さな ‹ › を重ねる（1枚ぶん動かす）
      var 枠 = 要('div', 'nk-絵の枠', null); 列.parentNode.insertBefore(枠, 列); 枠.appendChild(列);
      function 矢(向き) {
        var b = 要('button', 'nk-絵の矢', 枠, 向き < 0 ? '‹' : '›'); b.type = 'button'; b.setAttribute('data-向き', 向き < 0 ? '前' : '次');
        b.setAttribute('aria-label', 向き < 0 ? '前の写真' : '次の写真');
        b.onclick = function (e) { e.stopPropagation(); var w = 列.clientWidth || 1, n = Math.round(列.scrollLeft / w) + 向き; n = Math.max(0, Math.min(数 - 1, n)); if (列.scrollTo) 列.scrollTo({ left: n * w, behavior: 'smooth' }); else 列.scrollLeft = n * w; };
        return b;
      }
      var 前 = 矢(-1), 次 = 矢(1);
      function 矢を合わす() { var w = 列.clientWidth || 1, n = Math.round(列.scrollLeft / w); 前.disabled = n <= 0; 次.disabled = n >= 数 - 1; }
      矢を合わす(); 列.addEventListener('scroll', 矢を合わす, { passive: true });
    });
  }

  // ======== 版4: 書く・直す・写真（今の宿 v243 の 書く 側と同じ使い心地）
  function なにも() { }
  // ---- 問い（窓の中に重ねる小さな紙。今の宿の 小窓 と同じ役）: ボタン = [{字, 絵, 形, 押す}]。中(紙) で欄などを足せる
  var 板 = null;
  function 板を閉じる() { var b = 板; 板 = null; if (b && b.parentNode) b.parentNode.removeChild(b); }
  function 問う(題, 文, ボタン, 中身) {
    板を閉じる();
    var 幕2 = 要('div', 'nk-問い', 箱), 紙 = 要('div', 'nk-問いの紙', 幕2);
    幕2.setAttribute('role', 'dialog'); 幕2.setAttribute('data-払いなし', '');
    幕2.onclick = function (e) { if (道具.画面.枠の外を押したか(e, 幕2)) 板を閉じる(); };
    要('div', 'nk-問いの題', 紙, 題);
    if (文) 要('p', 'nk-問いの文', 紙, 文);
    var 値 = 中身 ? 中身(紙) : null;
    var 帯2 = 要('div', 'nk-問いの帯', 紙);
    (ボタン && ボタン.length ? ボタン : [{ 字: 'とじる' }]).forEach(function (x) {
      部.ボタン(帯2, { 字: x.字, 絵: x.絵, 形: x.形 || '普', 押す: function () { 板を閉じる(); if (x.押す) x.押す(値); } });
    });
    板 = 幕2;
    return 紙;
  }

  // ---- 下書き（この端末だけ。しまったら消す）
  function 下書きの札() { var o = 蔵.読む(棚() + '下書きの札', {}); return o && typeof o === 'object' ? o : {}; }
  function 下書きを読む(日) { var x = 蔵.読む(棚() + '下書き/' + 日, null); return x && typeof x.文 === 'string' ? x : null; }
  function 下書きを置く(日, x) {
    var 札 = 下書きの札();
    if (x) { 蔵.書く(棚() + '下書き/' + 日, x); 札[日] = Date.now(); } else { 蔵.書く(棚() + '下書き/' + 日, null); delete 札[日]; }
    蔵.書く(棚() + '下書きの札', 札);
  }
  // 版22（12-29 頼まれた事: 下の1本の入力欄の言葉は、日記の書きかけへ）: 書く欄がまだ読めていない間の字は この端末に預かり、読めたら後ろに足す
  function 預かり字(日, 字) { var 鍵 = 棚() + '書き足し/' + 日; if (字 === undefined) return String(蔵.読む(鍵, '') || ''); 蔵.書く(鍵, 字 || null); return String(蔵.読む(鍵, '') || '') === (字 || ''); }
  function 後ろへ(今, 字) { 今 = String(今).replace(/\s+$/, ''); return (今 ? 今 + '\n' : '') + 字 + '\n'; }
  function 後ろを抜く(今, 字) { var t = String(今).replace(/\s+$/, ''); return t.slice(-字.length) === 字 ? t.slice(0, -字.length).replace(/\s+$/, '') + '\n' : null; } // 後ろがその字でなければ null（書き変えた後は さわらない）
  function 写しを捨てる(日) { 蔵.奥へ(棚() + '日/' + 日, null); var 札 = 日の札(); delete 札[日]; 蔵.書く(棚() + '日/' + 日, null); 蔵.書く(棚() + '日の札', 札); }

  // ---- 文の頭（--- の間）を直す: 今の宿の 頭を直す・並びに足す と同じ
  function 頭を直す(文, 鍵, 直す) {
    文 = String(文 || '');
    var m = /^---\n([\s\S]*?)\n---/.exec(文);
    if (!m) return '---\n' + 鍵 + ': ' + 直す('') + '\n---\n' + 文;
    var 元 = m[1].split('\n'), 出 = [], 見つけた = false, 型 = new RegExp('^' + 鍵 + ':\\s*(.*)$');
    for (var i = 0; i < 元.length; i++) {
      var x = 型.exec(元[i]); if (!x) { 出.push(元[i]); continue; }
      var 値 = x[1].trim();
      if (!値) { var 下 = []; while (i + 1 < 元.length && /^\s+-\s*/.test(元[i + 1])) 下.push(元[++i].replace(/^\s+-\s*/, '').trim()); if (下.length) 値 = '[' + 下.join(', ') + ']'; }
      見つけた = true; 出.push(鍵 + ': ' + 直す(値));
    }
    if (!見つけた) 出.push(鍵 + ': ' + 直す(''));
    return '---\n' + 出.join('\n') + '\n---' + 文.slice(m[0].length);
  }
  function 並びに足す(s, x) { var a = 並び(s); if (a.indexOf(x) < 0) a.push(x); return '[' + a.join(', ') + ']'; }
  function そろえる(t) { return String(t || '').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n'); }
  function 頭の字(全) { var m = /^---\n[\s\S]*?\n---\n?/.exec(全); return m ? m[0] : ''; }
  // 写真の行を入れる: 名が 日_時分秒 なら、ほかの写真の行と時刻の順に（今の宿の 時順に入れる）。入れられなければ null
  function 時順に入れる(文, 名) {
    var 全 = そろえる(文), 頭 = 頭の字(全), 行々 = 全.slice(頭.length).split('\n'), 行 = '![[' + 名 + ']]';
    var k = /^(\d{4}-\d\d-\d\d_\d{6})/.exec(String(名 || '')); if (!k) return null;
    var 印 = [], i;
    for (i = 0; i < 行々.length; i++) { var x = /^!\[\[(\d{4}-\d\d-\d\d_\d{6})[^\]\n|#]*\]\]\s*$/.exec(行々[i]); if (x) 印.push({ i: i, k: x[1] }); }
    if (!印.length) return null;
    if (行々.some(function (l) { return l.replace(/\s+$/, '') === 行; })) return 全;
    var 位置 = 印[印.length - 1].i + 1;
    for (i = 0; i < 印.length; i++) if (印[i].k > k[1]) { 位置 = 印[i].i; break; }
    字の塊たち(行々).forEach(function (b) { if (位置 >= b.始 && 位置 <= b.終) 位置 = b.終 + 1; }); // 写真とその字の間・字の中には 入れない
    var 新 = 行々.slice(0, 位置), 後 = 行々.slice(位置);
    if (新.length && 新[新.length - 1].trim() !== '') 新.push('');
    新.push(行);
    if (!後.length || 後[0].trim() !== '') 新.push('');
    return 頭 + 新.concat(後).join('\n');
  }
  function 入れる字(前, 名) { var 先 = ''; if (前.length && !/\n$/.test(前)) 先 = '\n\n'; else if (前.length && !/\n\n$/.test(前)) 先 = '\n'; return 先 + '![[' + 名 + ']]\n\n'; }
  // 書いている欄へ写真を入れる（時刻の順か、書いている所）。frontmatter の photos・cover も直す（今の宿と同じ）
  function 欄へ写真(欄, 名, 頭も) {
    var 時順 = 頭も ? 時順に入れる(欄.value, 名) : null;
    if (時順 != null) 欄.value = 時順;
    else {
      var 位 = typeof 欄.selectionStart === 'number' ? 欄.selectionStart : 欄.value.length, 字 = 入れる字(欄.value.slice(0, 位), 名);
      欄.value = 欄.value.slice(0, 位) + 字 + 欄.value.slice(位);
      try { 欄.setSelectionRange(位 + 字.length, 位 + 字.length); } catch (e) { }
    }
    if (頭も) { var v = 頭を直す(欄.value, 'photos', function (s) { return 並びに足す(s, 名); }); 欄.value = 頭を直す(v, 'cover', function (s) { return s.trim() || 名; }); }
    try { 欄.dispatchEvent(new Event('input')); } catch (e) { }
  }
  // 写真を消したとき: 文から その行と photos・cover を外す（今の宿の 写真の行を外す）
  function 写真の行を外す(文, 名) {
    var 全 = そろえる(文), 頭 = 頭の字(全), 行々 = 全.slice(頭.length).split('\n'), 出 = [], 跡 = -1, 外した = 0;
    var 印 = /^!\[\[([^\]\n|#]+)(?:[|#][^\]\n]*)?\]\]\s*$/;
    行々.forEach(function (l) {
      var x = 印.exec(l);
      if (x && x[1] === 名) { 外した++; if (出.length && 出[出.length - 1].trim() === '') 跡 = 出.length; return; }
      if (跡 === 出.length && l.trim() === '') { 跡 = -1; return; }
      出.push(l);
    });
    if (!外した && !/^(photos|cover):/m.test(頭)) return 全;
    if (頭 && /^photos:/m.test(頭)) 頭 = 頭を直す(頭, 'photos', function (s) { return '[' + 並び(s).filter(function (n) { return n !== 名; }).join(', ') + ']'; });
    if (頭 && /^cover:/m.test(頭)) 頭 = 頭を直す(頭, 'cover', function (s) { return s.trim() === 名 ? '' : s; });
    return 頭 + 出.join('\n');
  }
  function よく使うタグ() {
    var 数 = {};
    日々().forEach(function (d) { ((行の(d) || {}).タグ || []).forEach(function (t) { 数[t] = (数[t] || 0) + 1; }); });
    return Object.keys(数).sort(function (a, b) { return 数[b] - 数[a] || a.localeCompare(b, 'ja'); }).slice(0, 12);
  }
  var 既定のひな形 = '---\ndate: {{date}}\ntitle: {{date}}\ntags: [日記]\nweather: \nmood: \nphotos: []\ncover: \n---\n## {{date}}\n天気: \n\n### きょうの一枚\n\n\n### ひとこと\n\n';
  function 日付を入れる(t, 日) { var d = new Date(); return String(t || '').replace(/\{\{date\}\}/g, 日).replace(/\{\{time\}\}/g, 二(d.getHours()) + ':' + 二(d.getMinutes())); }
  function ひな形たち() { var a = 蔵.読む(棚() + 'ひな形', null); return Array.isArray(a) && a.length ? a : [{ 名: 'いつもの', 文: 既定のひな形 }]; }
  function ひな形を読む() {
    return 呼ぶ(道.絵日記のひな形, {}).then(function (r) {
      var a = (Array.isArray(r.ひな形) ? r.ひな形 : []).filter(function (x) { return x && typeof x.文 === 'string'; }).slice(0, 20).map(function (x) { return { 名: String(x.名 || 'ひな形').slice(0, 40), 文: x.文.slice(0, 4000) }; });
      if (a.length) 蔵.書く(棚() + 'ひな形', a);
      return ひな形たち();
    }, function () { return ひな形たち(); });
  }

  // ---- 宿へしまう（絵日記を書く）。ぶつかったら上書きせず、宿が別の写しに残す（今の宿と同じ）
  function しまう形(日, 文) { return 頭を直す(頭を直す(そろえる(文), 'tags', function (s) { return 並びに足す(s, '日記'); }), 'title', function () { return 日; }); }
  function 宿へしまう(日, 文) { // 端末に置けない時だけ使う（いつもは 裏でしまう）
    文 = しまう形(日, 文);
    var 前 = 場.更新 != null && 今の日 === 日 ? 場.更新 : ((日の写し(日) || {}).更新 || (行の(日) || {}).更新 || '');
    return 呼ぶ(道.絵日記を書く, { 日: 日, 文: 文, 前の更新: 前 }, { ms: 60000 }).then(function (r) {
      下書きを置く(日, null);
      if (r.ぶつかった) { 両方残した(日, r.名); return { 文: null }; }
      if (r.同じ) 道具.知らせ.出す('📔 変わっていなかったよ');
      else {
        var 更 = String((r.行 && r.行.更新) || r.更新 || '');
        if (r.行) { if (!目録) 目録 = { 日: {}, at: '' }; 目録.日[日] = r.行; 目録をしまう(); } else 目録を読む().catch(なにも);
        日をしまう(日, 文, 更); if (今の日 === 日) 場.更新 = 更;
        道具.知らせ.出す('📔 ' + 日.replace(/-/g, '/') + ' をしまったよ');
      }
      return { 文: 文 };
    });
  }

  // ---- 裏でしまう（版12）: 文を端末の しまい待ち に置いたら、画面はすぐ先へ。宿へは 送り箱（土台）が裏で送る
  //   しまい待ち/日 = {文, 元文（書き始めた時の文）, 前（書き始めた時の更新）, 番, 時}。同じ日を続けてしまったら 新しい文に置きかわり、宿へはいちばん新しい文だけが届く
  var しまい数 = {}, 確かめ済み = {};
  function 待ちの札() { var o = 蔵.読む(棚() + 'しまい待ちの札', {}); return o && typeof o === 'object' ? o : {}; }
  function 待ちの日々() { return Object.keys(待ちの札()).filter(しまい待ち); }
  function しまい待ち(日) { var x = 蔵.読む(棚() + 'しまい待ち/' + 日, null); return x && typeof x.文 === 'string' && x.番 ? x : null; }
  function 待ちを置く(日, x) {
    var 札 = 待ちの札(); if (x) 札[日] = 1; else delete 札[日];
    var ok = 蔵.書く(棚() + 'しまい待ち/' + 日, x || null); if (!ok && x) return false;
    return 蔵.書く(棚() + 'しまい待ちの札', 札);
  }
  function 写真の名(文) { var a = []; String(文 || '').replace(/!\[\[([^\]|#\n]+)/g, function (_, n) { a.push(n.trim()); return ''; }); return a; }
  function 字だけ(文) { return 本文だけ(文).split('\n').filter(function (l) { return l.trim() && !絵だけの行.test(l); }).join('\n'); }
  function 写真を足した文(文, 名々) {
    var ある = 写真の名(文);
    名々.slice().sort().forEach(function (名) { if (ある.indexOf(名) >= 0) return; ある.push(名); 文 = 時順に入れる(文, 名) || 文.replace(/\s*$/, '') + '\n\n![[' + 名 + ']]\n'; });
    return 文;
  }
  // 宿の今の文が、書き始めた時の文に 写真の行が増えただけか（＝ 書いた字とぶつかっていない）
  function 写真だけ増えた(元文, 今文, 前) {
    if (!前 && !字だけ(今文)) return true; // 新しい日に、写真だけ先に入っていた
    return 頭の字(そろえる(元文)) === 頭の字(そろえる(今文)) && 字だけ(元文) === 字だけ(今文);
  }
  // 裏でしまう → しまう形の文（端末に置けなければ null。呼ぶ側は 宿へしまう で待つ）
  function 裏でしまう(日, 文, 元文, 前) {
    文 = しまう形(日, 文); 元文 = そろえる(元文);
    var 待 = しまい待ち(日);
    if (文 === (待 ? 待.文 : 元文) && (待 || 行の(日))) { 下書きを置く(日, null); 道具.知らせ.出す('📔 変わっていなかったよ'); return 文; }
    var x = { 文: 文, 元文: 元文, 前: 待 ? 待.前 : String(前 == null ? '' : 前), 番: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), 時: Date.now() };
    if (!待ちを置く(日, x)) { 日の写しを減らす(0, ''); if (!待ちを置く(日, x)) { if (待) 待ちを置く(日, 待); else 待ちを置く(日, null); return null; } }
    しまい数[日] = (しまい数[日] || 0) + 1;
    var 今名 = 写真の名(文), 外 = 外した写真(); 写真の名(元文).forEach(function (n) { if (今名.indexOf(n) < 0) 外[n] = 1; }); 今名.forEach(function (n) { delete 外[n]; }); 外した写真を置く(外);
    下書きを置く(日, null); 仮の行(日); 目録をしまう(); 送りに出す(日, x.番);
    return 文;
  }
  function しまっておく(日, 文, 元文, 前) { var t = 裏でしまう(日, 文, 元文, 前); return t != null ? { 文: t } : 宿へしまう(日, 文); }
  // しまい終わるまでの 目録の行（暦の印・札・題）
  function 仮の行(日) {
    var 待 = しまい待ち(日); if (!待) return; if (!目録) { if (!目録を出す()) return; }
    var h = 頭(待.文), 絵 = 写真の名(待.文), 前 = 目録.日[日] || {};
    目録.日[日] = Object.assign({}, 前, { 題: 前.題 || 日, 写真: 絵, 表紙: 絵.indexOf(前.表紙) >= 0 ? 前.表紙 : 絵.filter(function (n) { return !動画か(n); })[0] || 絵[0] || '', タグ: 並び(h.tags), 天気: h.weather || '', 気分: h.mood || '', 初め: 字だけ(待.文).replace(/^#{1,6}\s+/gm, '').replace(/\s+/g, ' ').slice(0, 80) });
  }
  function 送りに出す(日, 番) {
    return 道具.口.順に送る(道.絵日記を書く, [{ 手: 'しまう', データ: { 日: 日, 棚: 棚() }, 鍵: 'しまう|' + 棚() + 日 + '|' + 番, 名: 日, 間: [2, 5, 15, 60, 180, 300, 600], 期限: 7 * 864e5, 先: 5 }], { 題: '📔 絵日記' }).catch(なにも);
  }
  function 残りを送る() { 待ちの日々().forEach(function (日) { var x = しまい待ち(日); if (x.止まった) { delete x.止まった; delete x.知らせた; 待ちを置く(日, x); } 送りに出す(日, x.番); }); } // 送り箱に もうあれば重ならない
  function 送れない(わけ, 止め) { var e = new Error(わけ); e.送り直さない = !!止め; return e; }
  道具.口.送り箱に手を置く('しまう', {
    する: function (d) {
      if (d.棚 !== 棚()) { if (d.棚) return Promise.resolve({ 済: true }); return Promise.reject(送れない('見本の間')); } // 見本の文は本物へ送らない・本物の文は見本の間は待つ
      var 日 = d.日, 待 = しまい待ち(日); if (!待) return Promise.resolve({ 済: true }); // 新しい文と一緒に もう届いた
      var 番 = 待.番, 元の文 = 待.文, 文 = 待.文, 前 = 待.前;
      return 呼ぶ(道.絵日記の1日, { 日: 日 }, { 新しく: true }).then(null, function (e) { if (e && e.無 && !e.わけ) return { 文: '', 更新: '', ない: true }; throw e; }).then(function (r) {
        if (typeof r.文 !== 'string') throw 送れない('宿の今の文が読めない');
        var 今 = String(r.更新 || '');
        if (!r.ない && そろえる(r.文) === 文) return { 同じ: true, 更新: 今 };
        if (!r.ない && 今 !== String(前 || '') && 写真だけ増えた(待.元文, r.文, 前)) {
          var 前名 = 写真の名(待.元文); 文 = 写真を足した文(文, 写真の名(r.文).filter(function (n) { return 前名.indexOf(n) < 0; })); 前 = 今;
          var q = しまい待ち(日); if (q && q.番 === 番) 待ちを置く(日, Object.assign({}, q, { 文: 文, 元文: r.文, 前: 前 }));
        }
        return 呼ぶ(道.絵日記を書く, { 日: 日, 文: 文, 前の更新: 前 }, { ms: 60000 });
      }).then(function (r) { しまい終えた(日, 番, 元の文, 文, 前, r); return { 済: true }; }, function (e) {
        throw 送れない(わけ(e), !!(e && e.無 && /長すぎる|日の形ではない/.test(String(e.わけ || ''))));
      });
    },
    だめ: function (d, わ, 最後, 秒, 試し) {
      if (d.棚 !== 棚()) return; var 待 = しまい待ち(d.日); if (!待) return;
      待.だめ = わ; if (最後) 待.止まった = 1;
      if ((最後 || 試し >= 3) && !待.知らせた) { 待.知らせた = 1; 道具.知らせ.出す('📔 ' + d.日.slice(5).replace('-', '/') + ' の日記が、まだ棚に入っていないよ（' + わ + '）。文はこの端末に残っているよ' + (最後 ? '。絵日記のその日を開いて「もう一度しまう」を押してね' : '。つながったら、また自分でしまうね')); }
      待ちを置く(d.日, 待); しまいの字(d.日);
    }
  });
  function しまい終えた(日, 番, 元の文, 文, 前, r) {
    var q = しまい待ち(日), 最新 = !q || q.番 === 番; // 送っている間に また しまっていたら、その分は次の番で送る
    if (r.ぶつかった) { if (最新) { 待ちを置く(日, null); しまい数[日] = (しまい数[日] || 0) + 1; } 両方残した(日, r.名); return; }
    var 更 = String((r.行 && r.行.更新) || r.更新 || 前 || '');
    if (最新) 待ちを置く(日, null);
    if (r.行) { if (!目録) 目録 = { 日: {}, at: '' }; 目録.日[日] = r.行; } if (!最新) 仮の行(日);
    if (r.行) 目録をしまう(); else 目録を読む().catch(なにも);
    if (!最新) return;
    日をしまう(日, 文, 更);
    if (今の日 !== 日 || (顔 !== '日' && 顔 !== '書く')) return;
    if (場.元文 === 文 || 場.元文 === 元の文 && 文 === 元の文) 場.更新 = 更;
    else if (顔 === '日' && !場.直し && 場.全 === 元の文) { 場.全 = 場.元文 = 文; 場.更新 = 更; 本文を描く(日, 文); } // 写真を合わせた
    しまいの字(日, true);
  }
  function しまい終わり(日) { // しまい待ちが無くなるまで（1分まで）
    var 始 = Date.now(); return new Promise(function (ok) { (function 見る() { if (!しまい待ち(日)) return ok(true); if (Date.now() - 始 > 60000) return ok(false); setTimeout(見る, 400); })(); });
  }
  function しまいの字(日, 済) {
    if (顔 !== '日' || 今の日 !== 日 || !場.時) return;
    var 待 = しまい待ち(日); 場.時.textContent = 待 ? (待.だめ ? 'まだ棚に入っていないよ' : '裏でしまっているよ…') : 済 ? '棚に入ったよ' : '';
    if (場.再) { 場.再.remove(); 場.再 = null; }
    if (待 && 待.止まった) 場.再 = 部.ボタン(上, { 字: 'もう一度しまう', 絵: '💾', 形: '小', 押す: function () { var x = しまい待ち(日); if (!x) return; delete x.止まった; delete x.だめ; delete x.知らせた; x.番 = Date.now().toString(36); 待ちを置く(日, x); 送りに出す(日, x.番); しまいの字(日); } });
  }
  // ほかの所と ぶつかった時: 上書きせず、宿が別の写しに残した。絵日記を開いていなければ、次に開いた時に見せる
  function 両方残した(日, 名) {
    写しを捨てる(日); 目録を読む().catch(なにも);
    var 並 = 蔵.読む(棚() + 'ぶつかり', []); 並 = (Array.isArray(並) ? 並 : []).concat([[日, String(名 || '写し')]]).slice(-5); 蔵.書く(棚() + 'ぶつかり', 並);
    if (顔 === '日' && 今の日 === 日 && !場.直し) 日を開く(日);
    if (箱.isConnected && 箱.getClientRects().length && 顔 !== '書く' && !場.直し) ぶつかりを見せる(); else 道具.知らせ.出す('📔 ' + 日.slice(5).replace('-', '/') + ' は、ほかの所でも書かれていたので 両方残したよ。絵日記を開くと くわしく出るよ');
  }
  function ぶつかりを見せる() {
    var 並 = 蔵.読む(棚() + 'ぶつかり', []); if (!Array.isArray(並) || !並.length) return; 蔵.書く(棚() + 'ぶつかり', []);
    問う('両方とも残したよ', 'ほかの所で ' + 並.map(function (x) { return String(x[0]).replace(/-/g, '/'); }).join('・') + ' が新しく書かれていたよ。上書きはせずに、いま書いた文を「' + 並.map(function (x) { return x[1]; }).join('」「') + '」として別に残したよ。Obsidian で見くらべてね', [{ 字: 'わかった' }]);
  }
  setTimeout(残りを送る, 3500); // 宿を開き直した時に、残りを送る

  // ---- 抜けた写真（版12）: 写真は棚にあるのに、日記の文に名前が残っていないことがある
  function 外した写真() { var o = 蔵.読む(棚() + '外した写真', {}); return o && typeof o === 'object' ? o : {}; } // 自分で外した・消した写真は、戻そうとしない
  function 外した写真を置く(o) { var k = Object.keys(o); if (k.length > 500) k.slice(0, k.length - 500).forEach(function (n) { delete o[n]; }); 蔵.書く(棚() + '外した写真', o); }
  function 棚にある(名々, 日) { // 棚に本当にある写真だけ（1文字ぶんだけ読んで確かめる）
    return Promise.all(名々.map(function (名) {
      return 順に(function () { return 道具.口.呼ぶ(道.絵日記の写真, { 月: 名の月(名, 日), 名: 名, 始め: 0, 長さ: 1 }); }).then(function (r) { return r && !r.無 && typeof r.b64 === 'string' ? 名 : ''; }, function () { return ''; });
    })).then(function (a) { return a.filter(Boolean); });
  }
  // 置き終えた写真の名前が、日記の文に全部あるか。抜けていたら入れ直す → 入れ直した日 {日: 枚数}
  function 写真がそろうまで(日名, 残し) {
    var 直した = {}, 前から = {}; Object.keys(残し).forEach(function (k) { var x = 残し[k]; (前から[x[0]] = 前から[x[0]] || []).push(x[1]); });
    var 日々2 = Object.keys(日名).concat(Object.keys(前から).filter(function (d) { return !日名[d]; }));
    return Promise.all(日々2.map(function (日) {
      var 新 = 日名[日] || [], 古 = 前から[日] || [];
      return (function 読む(n) {
        return 呼ぶ(道.絵日記の1日, { 日: 日 }, { 新しく: true }).then(function (r) {
          var ある = 写真の名(r.文); // 読めた文が空・置いた写真が1枚も無い時は、読みそこねかもしれないので 読み直す（それでもだめなら触らない）
          if (typeof r.文 !== 'string' || !r.文.trim() || 新.length && !新.some(function (x) { return ある.indexOf(x) >= 0; })) { if (n >= 3) return null; return new Promise(function (ok) { setTimeout(ok, 2500); }).then(function () { return 読む(n + 1); }); }
          var 欠 = 新.filter(function (x) { return ある.indexOf(x) < 0; }), 古欠 = 古.filter(function (x) { return ある.indexOf(x) < 0; });
          return 棚にある(古欠, 日).then(function (a) {
            欠 = 欠.concat(a); if (!欠.length || しまい待ち(日)) return;
            if (裏でしまう(日, 写真を足した文(r.文, 欠), r.文, r.更新) != null) { 直した[日] = 欠.length; 道具.知らせ.出す('📷 ' + 日.slice(5).replace('-', '/') + ' の写真 ' + 欠.length + '枚が日記から抜けていたので、入れ直したよ'); }
          });
        });
      })(1).catch(なにも);
    })).then(function () { return 直した; });
  }
  // その日を開いた時: この端末から置いた写真（絵の倉に写しがある）で、日記の文に無いもの
  function 抜けた写真を見る(日) {
    if (顔 !== '日' || 今の日 !== 日 || 場.全 == null || !場.欠) return;
    var 自分 = 世, 頭字 = 棚() + '絵日記/' + 日.slice(0, 7) + '/', 鍵々 = (道具.絵.様子(頭字 + 日 + '_') || {}).鍵たち || [];
    var ある = 写真の名(場.全).concat((行の(日) || {}).写真 || []), 外 = 外した写真(), 候 = 鍵々.map(function (k) { return k.slice(頭字.length); }).filter(function (n) { return /^\d{4}-\d\d-\d\d_\d{6}\.webp$/.test(n) && ある.indexOf(n) < 0 && !外[n]; }).sort().slice(0, 60);
    if (!候.length) return;
    (確かめ済み[候.join()] || (確かめ済み[候.join()] = 棚にある(候, 日))).then(function (欠) {
      if (世 !== 自分 || !欠.length || 場.全 == null) return;
      空に(場.欠); 場.欠.hidden = false; 要('div', '', 場.欠, '📷 この日の写真が あと' + 欠.length + '枚、棚にあるのに日記から抜けているよ');
      部.ボタン(場.欠, { 字: '日記に戻す', 絵: '📷', 形: '送る', 押す: function () {
        if (場.直し) { 道具.知らせ.出す('先に、直しているところを しまってね'); return; }
        var t = 裏でしまう(日, 写真を足した文(場.全, 欠), 場.全, 場.更新); if (t == null) { 道具.知らせ.出す('端末がいっぱいで戻せなかったよ'); return; }
        場.欠.hidden = true; 場.全 = 場.元文 = t; 本文を描く(日, t); しまいの字(日); 道具.知らせ.出す('📷 ' + 欠.length + '枚を日記に戻したよ');
      } }).setAttribute('data-nk', '写真を戻す');
      部.ボタン(場.欠, { 字: 'このままでいい', 形: '小', 押す: function () { var o = 外した写真(); 欠.forEach(function (n) { o[n] = 1; }); 外した写真を置く(o); 場.欠.hidden = true; } });
    });
  }

  // ---- 写真を選ぶ → 入力欄の 縮める（長辺2560・WebP 0.85・撮った日時）を1枚ずつ
  //   選ぶ・手元に写すは 荷物 の塊（ただ1つの所）。選んだらすぐ全部を読んでおくので、後の方の写真が「読めない」にならない
  var 選ぶ欄 = null, 選んだ後 = null, 一度の写真 = 50; // 12-22 ケンジ「50枚とかまとめて入れる時もある」。越えたら 荷物 がその場で減らす板を出す
  function 写真を選ぶ(手) {
    if (!選ぶ欄) 選ぶ欄 = 道具.荷物.欄(document.body, function (fs) { 写真を受けとる(fs, 選んだ後); });
    選んだ後 = 手; 選ぶ欄.開く({ 型: 'image/*', 複数: true, 最多: 一度の写真 });
  }
  function 写真を受けとる(fs, 手) {
    道具.荷物.受けとりきる(fs).then(function (r) {
      if (r.だめ.length) 道具.知らせ.出す('📷 読めなかった写真があるよ: ' + r.だめ.slice(0, 3).map(function (x) { return x.名; }).join('・') + '（' + r.だめ[0].わけ + '）');
      if (r.品.length && 手) 手(r.品);
    });
  }
  function 縮めて送る(fs, 注, 一枚) {
    var 済 = 0, だめ = [], 全 = fs.length;
    function 進み() { if (注) 注.textContent = '📷 ' + 済 + '/' + 全 + ' 枚 送ったよ…'; }
    進み();
    return fs.reduce(function (p, f) {
      return p.then(function () {
        return 道具.入力.縮める(f, '絵日記').then(function (x) {
          if (!x || !x.b64) { だめ.push(f.name || '写真'); return; }
          return 一枚(x).then(function (名) { if (名) 済++; else だめ.push(f.name || '写真'); 進み(); });
        }).catch(function (e) { だめ.push((f.name || '写真') + '（' + わけ(e) + '）'); });
      });
    }, Promise.resolve()).then(function () {
      var t = '📷 ' + 済 + '枚 置いたよ' + (だめ.length ? '（置けなかった: ' + だめ.slice(0, 3).join('・') + '）' : '');
      if (注) 注.textContent = t; 道具.知らせ.出す(t);
      return 済;
    });
  }
  // 版8（12-22 ケンジ「20枚くらい送ったら送れなかった。まとめて送れるようにして」）: まず全部を端末で縮め（撮った日時は Exif から）、
  //   土台の送り箱へ並べる。1枚ずつ送り、失敗した分だけ送り直し・閉じても続きから・同じ写真は二重に入れない。「12/20」と進みを出す
  //   版10: 縮めたら5枚ずつ送り箱へ入れる（全部縮め終わるのを待たない）。50枚でも手元に抱えるのは少しで、途中で閉じても入った分は残る
  function 縮めて並べる(fs, 注, 日を決める, 後) {
    var 全 = fs.length, 縮 = 0, 済 = 0, 重 = 0, だめ = [], 日たち = {}, 日名 = {}, 残し = {}, 溜 = [], 組々 = [], 縮め終 = false, 告げた = false, 答える;
    var 待 = new Promise(function (ok) { 答える = ok; });
    function 字(t) { if (注) 注.textContent = t; }
    function 様子() {
      var 直 = 組々.reduce(function (n, g) { return n + g.直; }, 0);
      字('📷 ' + 済 + '/' + 全 + ' 枚置いたよ…' + (縮 < 全 ? '（用意 ' + 縮 + '/' + 全 + '）' : '') + (直 ? '（' + 直 + ' 枚は送り直し中）' : ''));
    }
    function 組を出す() {
      if (!溜.length) return Promise.resolve();
      var 品々 = 溜, 控 = {}, g = { 終: false, 直: 0 }; 溜 = []; 組々.push(g);
      品々.forEach(function (q) { q.鍵 = '日記|' + q.想 + '|' + q.x.b64.length; 控[q.鍵] = q; 残し[q.鍵] = [q.日, q.想 + '.webp']; });
      return 道具.口.順に送る(道.写真を日記へ, 品々.map(function (q) { return { データ: { 日: q.日, 想い出の名: q.想, b64: q.x.b64 }, 鍵: q.鍵, 名: q.x.名前 || q.想 }; }), {
        題: '📷 絵日記',
        進み: function (様) {
          var q = 控[様.今の.鍵]; g.直 = 様.送り直し中;
          if (q && 様.今の.状 === '済') { 済++; 日たち[q.日] = 1; var 名 = String(様.今の.返事 && 様.今の.返事.名 || q.想 + '.webp'); (日名[q.日] = 日名[q.日] || []).push(名); delete 残し[様.今の.鍵]; 控える(名, q.日, q.x); delete 控[様.今の.鍵]; }
          様子();
        },
        済んだ: function (様) { 様.だめ.forEach(function (y) { delete 残し[y.鍵]; }); だめ = だめ.concat(様.だめ.map(function (y) { return y.名 + '（' + y.わけ + '）'; })); g.終 = true; g.直 = 0; 終わりか(); }
      }).then(function (r) { 重 += r.重なり; if (!r.入れた) { g.終 = true; 終わりか(); } }, function (e) { だめ.push(品々.length + '枚（' + わけ(e) + '）'); g.終 = true; 終わりか(); });
    }
    function 終わりか() {
      if (告げた || !縮め終 || 組々.some(function (g) { return !g.終; })) return; 告げた = true;
      var t = 済 ? '📷 ' + 済 + '枚 置いたよ' : だめ.length ? '📷 置けなかったよ' : '📷 どれももう送ってあったよ';
      if (だめ.length) t += '（置けなかった ' + だめ.length + ': ' + だめ.slice(0, 3).join('・') + '）'; if (重 && (済 || だめ.length)) t += '（' + 重 + '枚はもう入っているので飛ばしたよ）';
      字(t); 道具.知らせ.出す(t);
      後(済, 日たち); // 画面は待たせない。抜けの確かめは裏で
      写真がそろうまで(日名, 残し).then(function (直した) { if (直した[今の日] && 顔 === '日' && !場.直し) 日を開く(今の日); 答える(済); });
    }
    様子();
    fs.reduce(function (p, f) {
      return p.then(function () {
        return 道具.入力.縮める(f, '絵日記').then(function (x) {
          縮++; 様子(); if (!x || !x.b64) { だめ.push(f.name || '写真'); return; }
          var 日 = 日を決める(x), 想 = 日 === x.日 ? x.想い出の名 : 日 + String(x.想い出の名 || '').slice(10); 溜.push({ x: x, 日: 日, 想: 想 });
          if (溜.length >= 5) return 組を出す();
        }, function (e) { 縮++; 様子(); だめ.push((f.name || '写真') + '（' + わけ(e) + '）'); });
      });
    }, Promise.resolve()).then(組を出す).then(function () { 縮め終 = true; 終わりか(); });
    return 待;
  }
  // 送った写真は、その場で 絵の倉 にも置く（もう一度 宿から読まない）
  function 控える(名, 日, x) {
    try { 道具.絵.取る(絵の鍵(名, 日), function () { return 字を絵に('data:' + (x.型 || 'image/webp') + ';base64,' + x.b64); }).catch(なにも); } catch (e) { }
    if (x.絵) try { 道具.絵.取る(小の鍵(名, 日), function () { return 字を絵に(x.絵); }).catch(なにも); } catch (e) { }
  }
  // 家・1日の 📷: 撮った日の日記の下へ（今の宿の 写真を足す＝想い出へ貼る。チャットの 📔 絵日記へ と同じ道）
  (window.受け取る画面 = window.受け取る画面 || []).push({ 名: '絵日記', 絵: '📔', 字: '絵日記に', 頁: '絵日記', 種: ['絵'], 渡す: function (物) { // 今日の日記の下へ
    道具.画面.板から開く('絵日記', 640); return 写真を日記へ足す(物.絵.map(function (b, i) { return new File([b], (物.題 || '絵').replace(/[\\/:*?"<>|\n]+/g, ' ').slice(0, 40) + '_' + (i + 1) + '.' + ((b.type || '').split('/')[1] || 'png').replace('jpeg', 'jpg'), { type: b.type || 'image/png', lastModified: Date.now() }); }));
  } });
  function 写真を日記へ足す(fs, 注) {
    return 縮めて並べる(fs.slice().sort(function (a, b) { return (a.lastModified || 0) - (b.lastModified || 0); }), 注, function (x) { return x.日; }, function (済, 日たち) {
      Object.keys(日たち).forEach(function (日) { if (!しまい待ち(日)) 写しを捨てる(日); });
      if (!済) return;
      var 自分 = 世, 並 = Object.keys(日たち).sort();
      目録を読む().catch(なにも).then(function () {
        if (世 !== 自分) return;
        if (顔 === '日' && 日たち[今の日]) 日を開く(今の日);
        else if (並.length === 1 && 顔 === '家') 日を開く(並[0]);
      });
    });
  }
  // 版5: 写真を貼る → その日へすぐ置く（日記の日ページ）／書く欄なら欄の中へ／家なら撮った日へ
  function 貼った絵(e) {
    var 品 = e.clipboardData && e.clipboardData.items, fs = [];
    for (var k = 0; 品 && k < 品.length; k++) if (品[k].kind === 'file' && /^image\//.test(品[k].type)) { var f = 品[k].getAsFile(); if (f) fs.push(f); }
    if (!fs.length) return;
    var 欄 = e.target && e.target.closest ? e.target.closest('textarea') : null;
    e.preventDefault();
    if (欄 && 今の日) { 欄へ写真を足す(fs, 今の日, 欄, 場.注, false); return; }
    if (顔 === '日' && 今の日) { その日へ置く(fs, 今の日); return; }
    写真を日記へ足す(fs, 場.注);
  }
  箱.addEventListener('paste', 貼った絵);
  function その日へ置く(fs, 日) {
    var 自分 = 世;
    return 縮めて並べる(fs, 場.注, function () { return 日; }, function (済) { if (!しまい待ち(日)) 写しを捨てる(日); if (済) 目録を読む().catch(なにも).then(function () { if (世 === 自分 && 顔 === '日' && 今の日 === 日) 日を開く(日); }); });
  }
  // 書く画面・直す欄の 📷: その日の写真の箱に置いて、欄の中へ入れる（絵日記の写真を置く＝今の宿の 一度に置く）
  function 欄へ写真を足す(fs, 日, 欄, 注, 頭も) {
    return 縮めて送る(fs, 注, function (x) {
      var 拡 = /webp/.test(x.型) ? 'webp' : /png/.test(x.型) ? 'png' : 'jpg';
      return 呼ぶ(道.絵日記の写真を置く, { 日: 日, 拡張子: 拡, mime: x.型, b64: x.b64, 小: String(x.絵 || '').replace(/^data:[^,]*,/, ''), 想い出の名: 日 + String(x.想い出の名 || '').slice(10) }, { ms: 90000 }).then(function (r) {
        if (!r.済 || !r.名) return '';
        var 名 = String(r.名); 控える(名, 日, x);
        if (欄.isConnected) 欄へ写真(欄, 名, 頭も);
        return 名;
      }, function (e) { 道具.知らせ.出す('📷 ' + わけ(e)); return ''; });
    });
  }

  // ---- 🎤 声（形は 部品.マイク、聞いて字を入れるのは 入力欄の 声を付ける。ここは 置き場と、しまう前に待つことだけ）
  var 声 = null;
  function マイクを止める() { if (声) 声.止める(); }
  function マイクを置く(列, 欄, 仮) {
    欄.setAttribute('data-マイクあり', '');
    var 私 = null, マ = 部.マイク(列, { 押す: function () { if (欄.disabled) return; if (!私) 私 = 道具.入力.声を付ける(欄, マ, { 仮: 仮 }); 声 = 私; 私.押す(); } });
    return マ;
  }
  // まだ字になっていない声があれば、止めて 字になるのを待ってから 次 へ。12秒待っても来なければ そのまま進む（あとから来た字は メモ に入る）
  function 声を待って(次) {
    if (!声 || !声.忙しいか()) { 次(); return; }
    var 自分 = 世; if (場.注) 場.注.textContent = '🎤 声を字にしているよ…'; 声.止める();
    声.待つ(12000).then(function () { if (世 !== 自分) return; if (場.注) 場.注.textContent = ''; 声 = null; 次(); });
  }

  // ---- 🔍 さがす
  var 探した = null;
  function 日記で引く(言) { return 呼ぶ(道.絵日記をさがす, { 言葉: 言 }, { ms: 60000 }).then(function (r) { return (Array.isArray(r.日々) ? r.日々 : []).filter(function (d) { return /^\d{4}-\d\d-\d\d$/.test(d); }); }); }
  // 版19（12-27）: 打った字のままで1日も無い時だけ、言葉に切って 言いかえも聞く（多くて6回）。言葉が2つ以上なら、全部がある日だけ
  function 近い日を引く(言葉) {
    var 組 = 部.さがす言葉(言葉).slice(0, 3), 各 = 組.length > 1 ? 2 : 4, 問 = 組.map(function (g) { return [g.元].concat(g.見る.filter(function (w) { return w !== g.元 && w.toLowerCase() !== g.元.toLowerCase(); })).slice(0, 各); });
    if (!組.length || (組.length === 1 && 問[0].length < 2 && 問[0][0] === 言葉)) return Promise.resolve({ 日々: [] });
    return Promise.all(問.map(function (列) { return Promise.all(列.filter(function (w) { return w !== 言葉; }).map(日記で引く)).then(function (a) { var 有 = {}; a.forEach(function (日々) { 日々.forEach(function (d) { 有[d] = 1; }); }); return 有; }); })).then(function (列) {
      return { 近い: true, 日々: Object.keys(列[0]).filter(function (d) { return 列.every(function (有) { return 有[d]; }); }) };
    });
  }
  function さがす板() {
    部.さがす用意();
    問う('🔍 さがす', '日記の中の言葉で さがすよ', [
      { 字: 'さがす', 絵: '🔍', 形: '送る', 押す: function (欄) {
        var 言葉 = String(欄.value || '').trim(); if (!言葉) return;
        if (場.注) 場.注.textContent = '🔍 さがしているよ…';
        日記で引く(言葉).then(function (日々) { return 日々.length ? { 日々: 日々 } : 近い日を引く(言葉); }).then(function (r) {
          探した = { 言葉: 言葉, 日々: r.日々.sort().reverse(), 近い: !!r.近い && r.日々.length > 0 };
          if (顔 !== '家') 家を描く(); else { 場.注.textContent = ''; 家の中を描く(); }
        }, function (e) { if (場.注) 場.注.textContent = 'さがせなかったよ（' + わけ(e) + '）'; });
      } },
      { 字: 'やめる' }
    ], function (紙) { var 欄 = 部.欄(紙, { 字: '言葉', 値: 探した ? 探した.言葉 : '' }); setTimeout(function () { try { 欄.focus(); } catch (e) { } }, 30); 欄.onkeydown = function (e) { if (e.key === 'Enter') 紙.querySelector('.nk-問いの帯 button').click(); }; return 欄; });
  }

  // 版7（12-21 ケンジ「前は見えていた絵日記が まだないよ になった。引っ越しで読む場所がずれたはず」）: 今月が空に見えたら、
  //   保管庫の写真と文から目録を作り直す（目録づくり 強く。日記そのものは読むだけで消さない）。6時間に1回まで。作り直したら読み直す
  var 作り直し中 = false;
  function 今月() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2); }
  function 空なら作り直す() {
    if (作り直し中 || 見本か()) return;
    var 前 = +蔵.読む(棚() + '空で作り直した', 0) || 0; if (Date.now() - 前 < 6 * 3600000) return;
    作り直し中 = true; 蔵.書く(棚() + '空で作り直した', Date.now()); 月の中を描く();
    (function 回す(n) {
      呼ぶ(道.絵日記の目録づくり, { 強く: true }, { ms: 300000 }).then(function (r) {
        if (r && r.途中 && n < 8) return 回す(n + 1);
        作り直し中 = false; 蔵.書く(棚() + '作り直した', Date.now()); 読んだ時 = 0;
        目録を読む().then(function () { 月の中を描く(); }, function () { 月の中を描く(); });
      }, function (e) { 作り直し中 = false; 月の中を描く(); 道具.知らせ.出す('絵日記の目録を作り直せなかったよ（' + わけ(e) + '）'); });
    })(0);
  }
  // ---- 目録を新しく保つ: 1分に1回まで「近くを見る」（ほかで書かれた新しい日だけ足す）・20時間に1回「目録づくり」
  var 見回った = 0;
  function 見回る() {
    if (Date.now() - 見回った < 60000) return; 見回った = Date.now();
    var 作り = +蔵.読む(棚() + '作り直した', 0) || 0, 強く = Date.now() - 作り > 20 * 3600000;
    (強く ? 呼ぶ(道.絵日記の目録づくり, { 強く: false }, { ms: 120000 }) : 呼ぶ(道.絵日記の近く, {}, { ms: 30000 })).then(function (r) {
      if (強く) 蔵.書く(棚() + '作り直した', Date.now());
      if (+r.読んだ > 0) { 読んだ時 = 0; 目録を読む().catch(なにも); }
    }, なにも);
  }

  // ---- 1日の画面の その場で直す（字の塊を押す → その塊の字だけ直す）
  function 直しの欄(親, 原) {
    var ta = 要('textarea', 'nk-編 nk-直しの欄', 親); ta.value = 原; ta.spellcheck = false;
    ta.setAttribute('data-nk', '直す欄'); ta.setAttribute('aria-label', 'ここを直す'); ta.placeholder = 'ここに書いてね';
    ta.伸ばす = function () { var 巻 = ta.closest('.maki'), 上 = 巻 && 巻.scrollTop; ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 'px'; if (巻) 巻.scrollTop = 上; }; // 字の分だけ伸びる（巻くのは紙だけ）
    ta.addEventListener('input', ta.伸ばす);
    return ta;
  }
  function 直しを開く(el, 始, 終, 所) { // 所 = { 枚: どの紙か, 新: まだ字の無い写真の名, 点: 押した所の字 }
    if (!場.全 && 場.全 !== '') return;
    if (場.直し) { if (場.直し.ta.value !== 場.直し.原) { 道具.知らせ.出す('いま直しているところを先にしまってね'); 場.直し.ta.focus(); return; } 直しをとじる(); }
    var 全 = そろえる(場.全), 頭 = 頭の字(全), 行々 = 全.slice(頭.length).split('\n');
    var 原 = 行々.slice(始, 終).join('\n'), 日 = 今の日, 自分 = 世;
    var 箱2 = 要('div', 'nk-直す', null), ta = 直しの欄(箱2, 原), 下 = 要('div', 'nk-直しの帯', 箱2);
    部.ボタン(下, { 字: 'やめる', 絵: '✖', 形: '小', 押す: function () { 直しをとじる(); } });
    マイクを置く(下, ta, null); // 🎤 は しまう のすぐ左（どの画面の欄とも同じ並び）
    部.ボタン(下, { 字: 'しまう', 絵: '💾', 形: '送る', 押す: 直しをしまう }).setAttribute('data-nk', '直しをしまう');
    if (el) { el.parentNode.insertBefore(箱2, el); el.hidden = true; } else 所.枚.字.appendChild(箱2);
    追を出す(false);
    // 終わりに書いている時は、キーボードが出て紙が低くなっても 欄の下まで見せる
    function 見せる() { ta.伸ばす(); var 巻 = ta.closest('.maki'), d = 巻 && 箱2.getBoundingClientRect().bottom - 巻.getBoundingClientRect().bottom; if (d > 0 && ta.selectionEnd === ta.value.length) 巻.scrollTop += d + 4; }
    場.直し = { 箱: 箱2, ta: ta, el: el, 原: 原, 始: 始, 終: 終, 頭: 頭, 行々: 行々, 見せる: 見せる };
    場.面.setAttribute('data-直し', '');
    var 点 = 所.点, 位 = 点 && 点.字.trim() ? 原.indexOf(点.字.trim()) : -1; 位 = 位 < 0 ? 原.length : Math.min(原.length, 位 + Math.max(0, 点.何字 - 点.字.search(/\S/)));
    try { ta.focus({ preventScroll: true }); ta.setSelectionRange(位, 位); } catch (e) { }
    if (場.測る) 場.測る(); else 見せる();
    function 直しをしまう() { 声を待って(直しをしまう今); }
    function 直しをしまう今() {
      var 直 = 場.直し; if (!直 || 世 !== 自分) return;
      var 新 = そろえる(直.ta.value).replace(/\s+$/, '');
      if (新 === 直.原.replace(/\s+$/, '')) { 道具.知らせ.出す('📔 変わっていなかったよ'); 直しをとじる(); return; }
      var 行2 = 直.行々.slice(0, 直.始).concat(新 ? 新.split('\n') : [], 直.行々.slice(直.終));
      if (直.el == null && 新 && 直.始 > 0 && 行2[直.始 - 1].trim() !== '' && !文の印.test(行2[直.始 - 1])) 行2.splice(直.始, 0, ''); // ＋ ここに書く: 前と1行あける
      var 新文 = 所.新 ? 字の塊を足す(直.頭 + 直.行々.join('\n'), 所.新, 新) : 直.頭 + 空の塊を外す(行2).join('\n');
      var 置いた = 裏でしまう(日, 新文, 場.全, 場.更新);
      if (置いた != null) { 場.注.textContent = ''; 場.直し = null; 直しの形を戻す(); 場.全 = 場.元文 = 置いた; 追を出す(true); 本文を描く(日, 置いた); しまいの字(日); return; }
      場.注.textContent = 'しまっているよ…';
      宿へしまう(日, 新文).then(function (r) {
        if (世 !== 自分) return; 場.注.textContent = '';
        if (r.文 != null) { 場.直し = null; 直しの形を戻す(); 場.全 = r.文; 追を出す(true); 本文を描く(日, r.文); } else 日を開く(日);
      }, function (e) { if (世 === 自分) 場.注.textContent = 'しまえなかったよ（' + わけ(e) + '）。直した字はまだ欄にあるよ'; });
    }
  }
  function 直しの形を戻す() { 場.面.removeAttribute('data-直し'); if (場.測る) 場.測る(); }
  function 直しをとじる() {
    if (声) { 声.捨てる(); 声 = null; }
    var 直 = 場.直し; 場.直し = null; if (!直) return;
    if (直.箱.parentNode) 直.箱.parentNode.removeChild(直.箱);
    if (直.el) 直.el.hidden = false;
    if (場.面) { 直しの形を戻す(); 追を出す(true); }
  }
  // 直しているところがあれば、出る前に聞く（今の宿と同じ）
  function 離れる(行く) { if (場.直し) 声を待って(function () { 離れる今(行く); }); else 行く(); }
  function 離れる今(行く) {
    var 直 = 場.直し;
    if (!直 || 直.ta.value === 直.原) { 行く(); return; }
    問う('しまわずに出る？', '直したところが、まだしまわれていないよ', [
      { 字: 'しまう', 絵: '💾', 形: '送る', 押す: function () { var b = 直.箱.querySelector('[data-nk="直しをしまう"]'); if (b) b.click(); } },
      { 字: '直したのを捨てて出る', 押す: function () { 直しをとじる(); 行く(); } },
      { 字: '直しつづける', 形: '小' }
    ]);
  }

  // ---- ✏️ 書く（その日の日記を書く・直す）
  function 書く(日, 静か) { // 静か = 下の入力欄から来た（カーソルを取らない）
    var 紙 = 顔替え('書く'); 今の日 = 日; 今の月 = 日.slice(0, 7);
    var 自分 = 世, 書 = { 元: null, 前のひな形: null };
    var 戻 = 部.ボタン(上, { 字: 'もどる', 絵: '✖', 形: '戻る', 押す: もどる板 }); 戻.setAttribute('data-nk', '書くをもどる');
    var 日ボ = 部.ボタン(上, { 字: 日.replace(/-/g, '/'), 絵: '📅', 形: '小', 題: '日を動かす', 押す: 日を動かす板 });
    部.ボタン(上, { 字: 'ひな形', 絵: '📄', 形: '小', 題: 'ひな形を替える', 押す: ひな形の板 });
    場.時 = 部.様子(上, ''); 場.時.classList.add('nk-時');
    題の板(紙, '✏️ ' + 日の題(日));
    場.注 = 要('div', 'nk-注', 紙); 場.注.setAttribute('aria-live', 'polite');
    var ed = 要('textarea', 'nk-編 nk-書く欄', 紙); ed.spellcheck = false; ed.disabled = true; ed.value = '読んでいるよ…';
    ed.setAttribute('data-nk', '書く欄'); ed.setAttribute('aria-label', '日記を書く');
    var 下 = 要('div', 'nk-下', 箱); 場.下 = 下;
    var 仮 = 要('div', '土台-仮 nk-仮', 下); 仮.hidden = true; // 話しているそばからの灰色の字（下の帯の上。キーボードが出ていても見える）
    部.ボタン(下, { 字: '写真', 絵: '📷', 形: '小', 押す: function () { 写真を選ぶ(function (fs) { 欄へ写真を足す(fs, 日, ed, 場.注, true); }); } }).setAttribute('data-nk', '書くの写真');
    部.ボタン(下, { 字: 'タグ', 絵: '🏷️', 形: '小', 押す: タグの板 });
    部.ボタン(下, { 字: 'リンク', 絵: '🔗', 形: '小', 押す: リンクの板 });
    var 送り = 要('span', 'nk-送り', 下); マイクを置く(送り, ed, 仮); // 🎤 は しまう のすぐ左。どの画面の欄とも同じ並びで、右はしが しまう（🎤 を左はしに置くと、窓の角の つまみ がかぶって押せない）
    var 保 = 部.ボタン(送り, { 字: 'しまう', 絵: '💾', 形: '送る', 押す: function () { しまう(); } }); 保.setAttribute('data-nk', '書くをしまう');
    var 針 = 0;
    function 下書きを残す() { clearTimeout(針); 針 = 0; if (書.元 == null || ed.disabled) return; if (ed.value === 書.元) 下書きを置く(日, null); else 下書きを置く(日, { 文: ed.value, 元: 書.元, 更新: 場.更新 == null ? '' : 場.更新, 時: Date.now() }); }
    ed.addEventListener('input', function () { clearTimeout(針); 針 = setTimeout(下書きを残す, 800); });
    場.去る = 下書きを残す;
    function 字を替える(新) { ed.value = 新; ed.dispatchEvent(new Event('input')); 下書きを残す(); ed.scrollTop = ed.scrollHeight; }
    場.足す = function (字) { if (書.元 == null || ed.disabled) return false; 字を替える(後ろへ(ed.value, 字)); return true; };
    場.抜く = function (字) { var 新 = 書.元 == null || ed.disabled ? null : 後ろを抜く(ed.value, 字); if (新 == null) return false; 字を替える(新.trim() === 書.元.trim() ? 書.元 : 新); return true; };
    function 始める(文, 元, 更新) {
      if (世 !== 自分) return;
      書.元 = 場.元文 = 元 == null ? 文 : 元; 場.更新 = 更新 == null ? '' : 更新;
      ed.value = 文; ed.disabled = false;
      if (!静か) try { ed.focus(); ed.setSelectionRange(ed.value.length, ed.value.length); } catch (e) { }
      var 預 = 預かり字(日); if (預 && 場.足す(預)) 預かり字(日, '');
    }
    // 読み方: 下書き → 端末の写し → 宿の1日。日記がない日は ひな形
    var 下書き = 下書きを読む(日), 写し = 日の写し(日);
    if (下書き) { 始める(下書き.文, 下書き.元, 下書き.更新); 場.時.textContent = '📝 下書きの続き'; }
    else if (写し && 写し.文) 始める(写し.文, null, 写し.更新);
    var 開いた番 = しまい数[日] || 0;
    if (!下書き && !(写し && 写し.待ち)) {
      呼ぶ(道.絵日記の1日, { 日: 日 }).then(function (r) {
        if (世 !== 自分 || (しまい数[日] || 0) !== 開いた番) return;
        var 文 = typeof r.文 === 'string' ? r.文 : '';
        if (文.trim()) { 日をしまう(日, 文, r.更新); if (ed.disabled || ed.value === 書.元) 始める(文, null, r.更新); return; }
        if (ed.disabled) { var 型 = 日付を入れる(ひな形たち()[0].文, 日); 書.前のひな形 = 型; 始める(型, 型, ''); 場.時.textContent = '📄 ひな形から'; }
      }, function (e) {
        if (世 !== 自分) return;
        if (ed.disabled) { if (行の(日)) { ed.value = '読めなかったよ（' + わけ(e) + '）'; return; } var 型 = 日付を入れる(ひな形たち()[0].文, 日); 書.前のひな形 = 型; 始める(型, 型, ''); }
        場.時.textContent = '前に読んだ写し（' + わけ(e) + '）';
      });
    }
    ひな形を読む().catch(なにも); // 次のために控える
    function 書き終える() { if (世 !== 自分) return; if (行の(日)) 日を開く(日); else 家を描く(); }
    function しまう(もどる) { 声を待って(function () { しまう今(もどる); }); }
    function しまう今(もどる) {
      if (書.元 == null || ed.disabled) return;
      if (裏でしまう(日, ed.value, 書.元, 場.更新) != null) { 書.元 = ed.value; if (もどる !== false) 書き終える(); return; } // 版12: 端末に置けたら、すぐ戻る
      保.disabled = true; 場.注.textContent = 'しまっているよ…';
      宿へしまう(日, ed.value).then(function (r) {
        if (世 !== 自分) return; 保.disabled = false; 場.注.textContent = '';
        書.元 = ed.value; // ぶつかったときも、宿が別の写しに残したので下書きは要らない
        if (もどる !== false) 書き終える();
      }, function (e) {
        if (世 !== 自分) return; 保.disabled = false;
        下書きを残す(); 場.注.textContent = 'しまえなかったよ（' + わけ(e) + '）。文はこの端末に下書きで残っているよ';
      });
    }
    function もどる板() { 声を待って(もどる板今); }
    function もどる板今() {
      if (書.元 == null || ed.disabled || ed.value === 書.元) { 下書きを置く(日, null); 書き終える(); return; }
      問う('しまわずにもどる？', '書いたところが、まだ棚にしまわれていないよ', [
        { 字: 'しまってもどる', 絵: '💾', 形: '送る', 押す: function () { しまう(); } },
        { 字: '下書きのままもどる', 押す: function () { 下書きを残す(); 書き終える(); } },
        { 字: '下書きを捨ててもどる', 形: '小', 押す: function () { 書.元 = ed.value; 下書きを置く(日, null); 書き終える(); } },
        { 字: '書きつづける', 形: '小' }
      ]);
    }
    function ひな形の板() {
      ひな形を読む().then(function (並) {
        if (世 !== 自分) return;
        問う('📄 ひな形', '書いた字は ひな形 に置きかわるよ', 並.map(function (x) {
          return { 字: x.名, 押す: function () {
            var 新 = 日付を入れる(x.文, 日);
            if (!ed.value.trim() || ed.value === 書.前のひな形) { ed.value = 新; 書.前のひな形 = 新; ed.dispatchEvent(new Event('input')); return; }
            問う('置きかえる？', '今の字は消えて「' + x.名 + '」になるよ', [{ 字: '置きかえる', 形: '危', 押す: function () { ed.value = 新; 書.前のひな形 = 新; ed.dispatchEvent(new Event('input')); } }, { 字: 'やめる', 形: '小' }]);
          } };
        }).concat([{ 字: 'やめる', 形: '小' }]));
      });
    }
    function タグの板() {
      var 今 = 並び(頭(ed.value).tags);
      問う('🏷️ タグ', '押すと この日の tags に足すよ', [
        { 字: '足す', 形: '送る', 押す: function (欄) { var t = String(欄.value || '').trim().replace(/^#/, ''); if (t) タグを足す(t); } },
        { 字: 'とじる', 形: '小' }
      ], function (紙) {
        var 並 = 要('div', 'nk-タグたち', 紙);
        よく使うタグ().forEach(function (t) { var b = 部.ボタン(並, { 字: '#' + t, 形: '小', 押す: function () { タグを足す(t); b.setAttribute('data-済', '1'); } }); if (今.indexOf(t) >= 0) b.setAttribute('data-済', '1'); });
        return 部.欄(紙, { 字: '新しいタグ' });
      });
    }
    function タグを足す(t) { if (ed.disabled) return; ed.value = 頭を直す(ed.value, 'tags', function (s) { return 並びに足す(s, t); }); ed.dispatchEvent(new Event('input')); 道具.知らせ.出す('🏷️ #' + t + ' を足したよ'); }
    function リンクの板() {
      問う('🔗 リンク', 'ほかの日へのつなぎ [[日付]] を、書いている所に入れるよ', [
        { 字: '入れる', 形: '送る', 押す: function (欄) { if (/^\d{4}-\d\d-\d\d$/.test(欄.value)) 字を入れる('[[' + 欄.value + ']]'); } },
        { 字: 'とじる', 形: '小' }
      ], function (紙) {
        var 並 = 要('div', 'nk-タグたち', 紙);
        日々().reverse().filter(function (d) { return d !== 日; }).slice(0, 6).forEach(function (d) { 部.ボタン(並, { 字: d.slice(5).replace('-', '/'), 形: '小', 押す: function () { 板を閉じる(); 字を入れる('[[' + d + ']]'); } }); });
        var 欄 = 部.欄(紙, { 字: '日付', 型: 'date' }); 欄.value = 日; return 欄;
      });
    }
    function 字を入れる(s) { if (ed.disabled) return; var 位 = typeof ed.selectionStart === 'number' ? ed.selectionStart : ed.value.length; ed.value = ed.value.slice(0, 位) + s + ed.value.slice(位); try { ed.focus(); ed.setSelectionRange(位 + s.length, 位 + s.length); } catch (e) { } ed.dispatchEvent(new Event('input')); }
    function 日を動かす板() {
      if (ed.disabled) return;
      問う('📅 日を動かす', 'この日記を ほかの日へ動かすよ（写真の名前はそのまま）', [
        { 字: '動かす', 形: '送る', 押す: function (欄) { 動かす(String(欄.value || '')); } },
        { 字: 'やめる', 形: '小' }
      ], function (紙) { var 欄 = 部.欄(紙, { 字: '動かす先', 型: 'date' }); 欄.value = 日; return 欄; });
    }
    function 動かす(先) {
      if (!/^\d{4}-\d\d-\d\d$/.test(先) || 先 === 日) return;
      if (行の(先)) { 問う('その日にはもう日記があるよ', 先.replace(/-/g, '/') + ' の日記と重なるので動かさなかったよ', [{ 字: 'わかった' }]); return; }
      // 頭の date・title と見出しの日付だけ替える（写真の名前は替えない）
      var 文 = ed.value.split('\n').map(function (l) { return /^(date|title):|^#{1,6}\s/.test(l) && l.indexOf('![[') < 0 ? l.split(日).join(先) : l; }).join('\n');
      if (!行の(日)) { 下書きを置く(日, null); 下書きを置く(先, { 文: 文, 元: '', 更新: '', 時: Date.now() }); 書.元 = ed.value; 書く(先); return; } // まだしまっていない日は、書く日を替えるだけ
      if (しまい待ち(日)) { // 裏でしまっている途中なら、終わってから動かす
        場.注.textContent = '先に棚へしまい終えるね…';
        しまい終わり(日).then(function (済) { if (世 !== 自分) return; if (済) 動かす(先); else 場.注.textContent = 'まだ棚にしまえていないので、動かせなかったよ。文は残っているよ'; });
        return;
      }
      場.注.textContent = '動かしているよ…';
      呼ぶ(道.絵日記の日を動かす, { 元: 日, 先: 先, 文: 文, 前の更新: 場.更新 || '' }, { ms: 60000 }).then(function (r) {
        if (世 !== 自分) return;
        if (目録) { delete 目録.日[日]; if (r.行) 目録.日[先] = r.行; 目録をしまう(); }
        写しを捨てる(日); 下書きを置く(日, null); 日をしまう(先, 文, String((r.行 && r.行.更新) || r.更新 || ''));
        if (!r.行) 目録を読む().catch(なにも);
        道具.知らせ.出す('📅 ' + 先.replace(/-/g, '/') + ' へ動かしたよ'); 書.元 = ed.value; 書く(先);
      }, function (e) { if (世 === 自分) 場.注.textContent = '動かせなかったよ（' + わけ(e) + '）'; });
    }
    return ed;
  }
  // ---- 🗑 写真を消す（大きく見る の左上）: ゴミ箱へ入れて、文からも外す
  function 写真を消す(名, 日, 閉じる) {
    問う('🗑 この写真を消す？', 名 + '\nゴミ箱へ入れて、日記の文からも外すよ（ゴミ箱から7日は戻せる）', [
      { 字: '消す', 絵: '🗑', 形: '危', 押す: function () {
        if (閉じる) 閉じる();
        var 自分 = 世; if (場.注) 場.注.textContent = '🗑 消しているよ…';
        呼ぶ(道.絵日記の写真を消す, { 月: 名の月(名, 日), 名: 名 }, { ms: 60000 }).then(function () {
          var 全 = 場.全 != null && 今の日 === 日 ? 場.全 : (日の写し(日) || {}).文;
          if (全 == null) return 呼ぶ(道.絵日記の1日, { 日: 日 }, { 新しく: true }).then(function (r) { return しまっておく(日, 写真の行を外す(r.文 || '', 名), r.文 || '', r.更新); });
          return しまっておく(日, 写真の行を外す(全, 名), 全, 今の日 === 日 && 場.更新 != null ? 場.更新 : (日の写し(日) || {}).更新);
        }).then(function (r) {
          if (世 !== 自分) return; if (場.注) 場.注.textContent = '';
          道具.知らせ.出す('🗑 写真を消したよ');
          if (r && r.文 != null && 顔 === '日') { 場.全 = 場.元文 = r.文; 本文を描く(日, r.文); しまいの字(日); } else if (顔 === '日') 日を開く(日);
        }, function (e) { if (世 === 自分 && 場.注) 場.注.textContent = '消せなかったよ（' + わけ(e) + '）'; });
      } },
      { 字: 'やめる', 形: '小' }
    ]);
  }

  // ---- 大きく見る（その日の写真を ‹ › でめくる。ふわっと出さない）
  var 幕 = null;
  function 大きく(列, 名) { // 全画面で見る形は 部品.大きく見る（宿じゅう1つ）。左右に払って前後の写真
    幕を閉じる();
    var 全 = Array.prototype.slice.call((場.上絵 ? 場.上絵.querySelectorAll('.nk-絵[data-絵]') : []).length ? 場.上絵.querySelectorAll('.nk-絵[data-絵]') : 場.本.querySelectorAll('.nk-絵[data-絵]')).map(function (e) { return e.getAttribute('data-絵'); }).filter(function (n) { return !動画か(n); });
    var 日 = 今の日;
    幕 = 部.大きく見る({ 数: 全.length, 始め: Math.max(0, 全.indexOf(名)), 取る: function (i) { return 絵を取る(全[i], 日, '先'); }, 保存: function (i) { return { 名: 全[i] }; }, 閉じた: function () { 幕 = null; },
      ボタン: [{ 字: '消す', 絵: '🗑', 押す: function (i, 閉じる) { 写真を消す(全[i], 日, 閉じる); } }] });
  }
  function 幕を閉じる() { var m = 幕; 幕 = null; if (m) m.閉じる(); }

  // ---- 見えたとき: 写しをすぐ出し、裏で聞き直す
  function 見えた() {
    var 見 = 見本か();
    if (見本だった !== null && 見 !== 見本だった) { 目録 = null; 升 = {}; 読んだ時 = 0; 顔 = ''; 今の月 = ''; 小なし = false; 小ない名 = {}; 探した = null; 見回った = 0; }
    見本だった = 見;
    if (!目録) 目録を出す();
    紙の部品を読む().catch(なにも); // めくる部品を先に
    if (!顔) 家を描く();
    ぶつかりを見せる(); 残りを送る();
    if (!読む中 && Date.now() - 読んだ時 > 聞き直す間) 目録を読む().catch(function () { });
  }

  // ---- 1本の入力欄（土台の 名のる）。打った言葉は どれも この端末の書きかけの後ろへ足すだけ。端末だけ: true = 読み分けの係にも 話す係にも渡さない（話す時は 頭に @名前）
  function 入力欄から(文) {
    var 字 = String(文).replace(/^\s+|\s+$/g, ''), 直 = 場.直し; if (!字) return { 字: '', だめ: true };
    if (直) { 直.ta.value = 後ろへ(直.ta.value, 字).replace(/\n$/, ''); 直.見せる(); return { 字: '直している所の後ろに足したよ（まだ しまっていないよ）', 前: { 日: 今の日, 字: 字, 直: 直 } }; }
    var 日 = 顔 === '日' || 顔 === '書く' ? 今の日 : 今日(); if (顔 !== '書く') 書く(日, true);
    if (場.足す(字)) return { 字: 日.slice(5).replace('-', '/') + ' の日記の後ろに足したよ（まだ しまっていないよ）', 前: { 日: 日, 字: 字 } };
    var 前の = 預かり字(日); if (!預かり字(日, 前の ? 前の + '\n' + 字 : 字)) return { 字: '足せなかったよ。字は下の欄に残してあるよ', だめ: true };
    return { 字: 日.slice(5).replace('-', '/') + ' の日記を読んでいるよ。読めたら後ろに足すね', 前: { 日: 日, 字: 字 } };
  }
  function 足しを戻す(前) {
    if (前.直) { var 新 = 場.直し === 前.直 ? 後ろを抜く(前.直.ta.value, 前.字) : null; if (新 == null) throw new Error('もう変わっている'); 前.直.ta.value = 新.trim() === 前.直.原.trim() ? 前.直.原 : 新.replace(/\n$/, ''); 前.直.見せる(); return; }
    var 預 = 預かり字(前.日), 残 = 預 && 後ろを抜く(預, 前.字); if (typeof 残 === 'string' && 預) { 預かり字(前.日, 残.trim()); return; }
    if (顔 !== '書く' || 今の日 !== 前.日 || !場.抜く(前.字)) throw new Error('もう変わっている');
  }
  var 足す事 = { 名: '日記に足す', 言葉: [], 値: '字', する: 入力欄から, 戻す: 足しを戻す };
  if (道具.画面.名のる) 道具.画面.名のる({ 端末だけ: true, 外へ: false, 見ている: function () { return { 画面: '絵日記', 選び: '' }; }, できる事: function () { return [足す事]; }, 先に: function (文) { return { 事: 足す事, 値: 文 }; } });
});
