// 【今は使っていない】 12-23 けんじ「進捗はもういらない」で外した（帳面.js と index.html に無いので 動かない）。質問の返事は 塊/質問の返事.js。戻す時は 帳面・index・配線 に書き戻す
// 進捗（版17 2026-12-21 セツナ: 冒険者の宿・小窓・保管庫・副業 は いつも札を出す。動きがなければ「静か」）
// 進捗 版15（12-20 ケンジ「手順が理路整然と1分で示されてるのが分かりやすい。愛莉もこの形を目指したい」）:
//   愛莉と机が 作業係の塊の「手順」で書いた段（✓ 済み・✱ 今・○ まだ）を、頼みの中にチェックリストで出す。段がある頼みは、時の線を最後の3行だけにする。
// 進捗 版14（12-20）: 子の声の札は 作品箱/…/宿のモーション/<子>/声の見本 を指す（AIクエスト3 は使わない）
// 進捗 版13（12-20 ケンジ「セツナの声の📁宿に飛んでも声が無い」）: 宿のサーバーの書庫は資料室の棚に .md しか出さず、音も読めない。
//   質問の文から音の名前を拾って 🔊 札にする（『見本_<声の名>.wav』は案ごとに広げる）。宿で鳴らせないときは Google ドライブでその名前を探して開く（IDは持たない）。作品箱の札は 知識の書庫 の 🖼 作品箱 で開く
// 進捗 版12（12-20）: 宿の道の行と 引き出しの質問 で同じ質問が2回出ていたのを1回に（頼み93のあと）
// 進捗 版10（12-20 ケンジ「セツナや愛莉が小さい窓で見切れる。丸い窓のアイコン、同じ部品に」）: 行の顔は 泡 の 顔の丸（チャットと同じ）
// 進捗 版9（12-19 ケンジ「消したのに作業中のまま」）: 状態は中の行から決める。開いた行（⏳🧪❓⛔）が無ければ「済み」。
//   済みの目標は一覧の下の「✅ 済んだ目標 n」にたたむ（押すと開く）。最後の更新から1日たった済みの目標は出さない（前は「6時間以内の更新」も作業中に数えていた）
// 進捗 版8（12-19 ケンジ「進捗はケンジの番とか けんじにしてー」）: ケンジがすること・ケンジの行は、誰が けんじ／あなた／ユーザー などでも「ケンジ」にそろえる（緑の線・顔は「ケ」）
// 進捗 版7（12-19 ケンジ「愛莉と刹那、どっちが進めてるか色で分けたい。協働するとこは色半々」）:
//   行と質問カードの左に、誰の色の線（愛莉＝青・セツナ＝橙）。2人の行（誰: ['愛莉','セツナ'] か「愛莉・セツナ」）は線が半々で、顔も2つ
// 進捗 版6（12-19 ケンジ「いつまでも終わった者が残ってる。返答は即反映にできない？」）:
//   ・答え（中止も）を押した瞬間にカードは消える。下に「戻す」の帯が6秒だけ出る
//   ・その塊の答えは、最後に押してから8秒たつと自動で1通にまとめて開発の愛莉へ（続けて押せば1通にまとまる）。待たずに 📮 今すぐ送る もできる
//   ・送った答えは宿の門の「答えの帳」（Cloudflare）に記す。どの端末でもすぐに片付け済みとして隠す（宿のサーバーを待たない）。同じ鍵は1回だけ
// 進捗 版5（12-19 ケンジ「声の試しが入ってる書庫のリンクを置いて欲しい。概要の下だと溜まるから、質問の中に」）:
//   質問の中に 書庫の札（📄 本・🖼 絵・🔊 音・📁 棚）。答えたら質問と一緒に消えるので溜まらない。
//   札の元: 質問の 書庫: ['資料室/宿/〇〇.wav', {名, 段}] があればそれ。なければ 文と理由の中の「資料室/…」の道を拾う。
//   🔊 はその場で鳴らす（宿の道 書庫の絵 で音を読む・1度読んだら端末の今だけ覚える）。ほかは 書庫で開く（📁 は棚を開く）
// 進捗 版4（12-19 ケンジ「スクロールできない」「タブは他と同じ大きさで一番右」「質問は塊ごとにまとめて送る。チャットには出さない」「言葉で答えても質問が残る」）:
//   ・作業部屋はいつも上に見えたまま、下の 巻（.shk-巻）だけが巻く（スマホもPCも）
//   ・答えはすぐには送らず「下書き」（この端末にしまう）。ケンジの番は塊ごとにまとまり、塊ごとに 📮 まとめて送る（1通で 開発の愛莉へ・合図 答えを送る）。
//     送ったものは 質問に答える {送った} で質問箱にも済みと知らせる（ストックは使わない＝20通の上限にかからない）
//   ・言葉で答えるは form の送信（スマホの改行キーでも ➤ でも同じ）。➤ を押してもキーボードが閉じて場所がずれない
// 進捗（版3 2026-12-19 セツナ（ケンジ「目標ごと。タイトルは冒険者の宿、概要は冒険者の宿に関すること」「タイムラインは ✅セツナの画像を作った □アップロード中 くらい簡潔に」
//   「宿なら塊ごとに分けて折りたためるように。動いてないものは出なくていい」「作業部屋の様子はタブの中に。チャット画面の上に画像」））
//   ・チャットの上のタブ（前の ❓質問箱 の席）。いちばん上の帯に 作業部屋（愛莉とセツナ・小部屋の塊をここに置く）。チャットには部屋を出さない。
//   ・単位は「目標」（冒険者の宿・小窓・副業・保管庫…）。机や作業係の数とは切り離す。1目標 = 1枚。
//   ・一覧: 目標ごとの札（ケンジの番・作業中・止まってる・静か）・今の1行・何分前・作品の小さな絵。ケンジの番がある目標が上、数の印。
//   ・開くと: 題・概要1行 → いちばん上に「ケンジの番」（質問と確認。その頼みの元の一言つき。ここで答える）→ 塊ごとの折りたたみ
//     （動いている塊だけ開き、静かな塊は「ほか n」にまとめる）。塊の中は 頼みごとに「元の一言」1行＋タイムライン（✅ やった／⏳ 今／❓ ケンジ待ち／⛔ 止まり）。行の頭に誰の小さな顔。
//   中身は「進捗の1行」 {目標, 塊, 頼み, 元, 誰, 印, 文, 時, 案?, 作品?}。誰が書いても同じ形で、どこから来ても1枚に集まる:
//     ① 宿の道 進捗の行（愛莉の机が書く。門の倉の写しからすぐ出る）② 宿の家の 進捗/セツナ.json（このスレッドのセツナが書く）
//     ③ 今の 宿の道 お願い事・引き出しの質問 から作った行（①が来るまでのつなぎ）。
//   質問に答えると 合図「質問に答える」で質問箱の 答える（📥ストックへ・1か所）。
// 版20（12-23 けんじ「外の係を呼ばなかったわけを見たい」）: 愛莉の作業机が頼みを分けた形（外の係の束 → 作業係の束・それぞれの状）と、外の係に渡さないわけを、頼みの上に1〜2行で出す。
//   宿の道 進捗の行 の 行.仕分け { 答え: 分けた|外の係へ|自分で, わけ, 渡さない, 束:[{名,状,数}] } から。来ない時は何も出さない（前と同じ）
// 版2: Duet のタスクの形・頼みの中で答える。版1: 一覧と小部屋の数
土台.塊を登録({ 名前: '進捗', 版: 'v20', 道具: ['席', '画面', '口', '部品', '知らせ', 'しまう', '掲示板', '小部屋', '鍵', '泡', '小窓'], 席: 'ページ', 聞く: [], 出す: ['進捗の数', '質問に答える', 'やることを話す', '答えを送る', '書庫で開く'] }, function (道具) {
  var 部 = 道具.部品, 道 = 道具.道, 要 = 部.要, 蔵 = 道具.しまう;
  var 源 = 蔵.読む('源', null) || { 行: [], 願: [], 問: [], セ: [] }, 開いた目標 = '', 開いた塊 = {}, ほかを開く = false, 読んだ時 = 0, 針 = 0, まちがい = '';
  var 答えた = 蔵.読む('答えた', {}) || {}, 下書き = 蔵.読む('下書き', {}) || {};
  // タブの札は自分で持つ（ケンジの番の数を札に出す）
  var 札 = document.createElement('button'); 札.type = 'button'; 札.className = '土台-札 shk-札';
  要('span', 'shk-札の絵', 札, '📋'); 要('span', 'shk-札の名', 札, '進捗'); var 札数 = 要('span', 'shk-札の数', 札); 札数.hidden = true;
  var 箱 = 道具.席.ページ({ 名前: '進捗', 絵: '📋', 札: 札, 見えた: function () { if (!読んだ時 || Date.now() - 読んだ時 > 20000) 読む(); 回す(); }, 初めへ: 初めへ });
  // 版19（12-23 けんじ「全体に戻るように」）: 下の「進捗」= 初めの全体（目標の一覧）。たたみも初めの形に。書きかけの答えは 書きかけ・下書き に残る
  function 初めへ() { if (開いた目標 || 済みを見る || ほかを開く || Object.keys(開いた塊).length) { 開いた目標 = ''; 済みを見る = false; ほかを開く = false; 開いた塊 = {}; 描く(); } return 巻; }
  箱.classList.add('shk');
  var 部屋の席 = 要('div', 'shk-部屋', 箱);
  setTimeout(function () { try { 道具.小部屋.置く(部屋の席); } catch (e) { 部屋の席.hidden = true; } }, 0);
  var 巻 = 要('div', 'shk-巻', 箱); // 版4: 部屋は上に残し、ここだけ巻く
  var 頭 = 要('div', 'shk-頭', 巻);
  var 戻 = 部.ボタン(頭, { 絵: '←', 形: '丸', 題: '一覧にもどる', 押す: function () { 開いた目標 = ''; 描く(); 巻.scrollTop = 0; } }); 戻.classList.add('shk-戻'); 戻.hidden = true;
  var 頭字 = 要('div', 'shk-頭字', 頭, '進捗'), 様 = 要('div', 'shk-様', 頭, '');
  部.ボタン(頭, { 絵: '🔄', 形: '丸', 題: '読み直す', 押す: function () { 読む(true); } }).classList.add('shk-読');
  var 便り = 要('div', 'shk-便り', 巻); 便り.hidden = true;
  var 地 = 要('div', 'shk-地', 巻);

  function 文(x) { return String(x == null ? '' : x); }
  function 短く(s, n) { s = 文(s).replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1) + '…' : s; }
  function 時に(v) { if (v == null || v === '') return 0; if (typeof v === 'number') return v; var m = /^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2}))?/.exec(文(v)); return m ? new Date(+m[1], +m[2] - 1, +m[3], +(m[4] || 12), +(m[5] || 0)).getTime() : (Date.parse(v) || 0); }
  function 前(t) {
    if (!t) return '';
    var 分 = Math.round((Date.now() - t) / 60000);
    if (分 < 1) return 'いま'; if (分 < 60) return 分 + '分'; if (分 < 1440) return Math.round(分 / 60) + '時間';
    var d = new Date(t); return (d.getMonth() + 1) + '/' + d.getDate();
  }
  function 小さな印(t) { var h = 0; t = 文(t); for (var i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  function 鍵の質問(q) { return '質/' + [q.元 || '', q.組 || '', q.Q || '', 小さな印(q.文)].join('/'); } // 質問箱と同じ鍵（答えは質問箱の1か所へ）
  function 試しか(q) { var 案 = Array.isArray(q.案) ? q.案 : []; return q.種類 === '試し' || /^試し・/.test(文(q.組)) || (案.length === 2 && /⭕/.test(案[0].字 || '') && /❌/.test(案[1].字 || '')); }
  // 目標の名をそろえる（宿の帳面のクエスト名 → 短い目標名）。概要は1行
  var いつもの目標 = ['冒険者の宿', '小窓', '保管庫', '副業'];
  var 目標の名 = [[/宿.*小窓|小窓/, '小窓'], [/冒険者の宿|本館|宿2?$|^宿/, '冒険者の宿'], [/副業/, '副業'], [/保管庫|AIクエスト|指示書/, '保管庫'], [/株/, '株']];
  function 目標に(s) { s = 文(s).trim(); if (!s) return 'そのほか'; for (var i = 0; i < 目標の名.length; i++) if (目標の名[i][0].test(s)) return 目標の名[i][1]; return 短く(s, 16); }
  var 概要 = { 冒険者の宿: '冒険者の宿に関すること', 小窓: 'スマホの小窓アプリに関すること', 副業: '副業をはじめること', 保管庫: 'AIクエストの保管庫と指示書のこと', 株: '株の練習のこと', そのほか: 'そのほかの頼み' };

  // ---- 1行の形にそろえる {目標, 塊, 頼み, 元, 誰, 印, 文, 時, 案?, 問?, 作品?}
  function 印に(v) { v = 文(v); return /✅|✓|済|完了/.test(v) ? '✅' : /❓|📮|待ち|質問/.test(v) ? '❓' : /⛔|止/.test(v) ? '⛔' : /🧪|試し/.test(v) ? '🧪' : '⏳'; }
  function そろえる(r, 出) {
    if (!r || !(r.文 || r.問)) return null;
    return { 目標: 目標に(r.目標), 塊: 短く(r.塊 || 'そのほか', 16), 頼み: 文(r.頼み || r.番号 || ''), 元: 短く(r.元 || '', 120), 誰: Array.isArray(r.誰) ? r.誰.map(文).join('・') : 文(r.誰 || '愛莉'), 印: 印に(r.印), 文: 短く(r.文 || (r.問 && r.問.文) || '', 140), 時: 時に(r.時), 案: r.案, 問: r.問, 作品: Array.isArray(r.作品) ? r.作品 : null, 段: Array.isArray(r.段) && r.段.length ? r.段.slice(0, 8).map(function (x) { return 短く(x, 80); }) : null, 仕: 仕分けに(r.仕分け), 出: 出 };
  }
  // 版20: 作業机の仕分け。形がちがう物は捨てる（字は短く切る）
  function 仕分けに(x) {
    if (!x || typeof x !== 'object' || !/^(分けた|外の係へ|自分で)$/.test(文(x.答え))) return null;
    return { 答え: 文(x.答え), わけ: 短く(x.わけ, 80), 渡さない: 短く(x.渡さない, 120), 束: (Array.isArray(x.束) ? x.束 : []).slice(0, 4).map(function (b) { return { 名: 短く(b && b.名, 20), 状: 短く(b && b.状, 10), 数: Math.max(0, Math.min(99, +(b && b.数) || 0)) }; }).filter(function (b) { return b.名; }) };
  }
  // ③ つなぎ: お願い事の札と質問から行を作る（宿の道 進捗の行 が来たら、そちらが先）
  function つなぎの行(質問だけ) {
    var 行 = [], 番号の札 = {};
    (源.願 || []).forEach(function (x) {
      if (!x || 質問だけ) return; // 頼み93: 宿の道 進捗の行 が来ていても、質問（ケンジの番）は引き出しの質問から必ず出す
      var 済 = x.状 === '✅' || x.状 === 'やめた'; // 頼み94: 上のコメントが宣言を飲みこんでいた
      var t = 時に(x.更新 || x.日); if (済 && Date.now() - t > 3 * 864e5) return; // 済んだ頼みは3日まで
      var m = /(\d{2,5})/.exec(文(x.番号 || x.札)); if (m) 番号の札[m[1]] = x;
      if (x.最後 || x.要約) 行.push({ 目標: x.クエスト, 塊: x.塊 || 'そのほか', 頼み: m ? m[1] : '', 元: x.要約 || x.元, 誰: x.誰 || '愛莉', 印: 済 ? '✅' : x.状 === '📮' ? '❓' : '⏳', 文: x.最後 || x.要約, 時: t });
    });
    (源.問 || []).forEach(function (q) {
      if (!q || !q.文) return;
      var m = /(\d{2,5})/.exec(文(q.頼み || q.番号 || q.Q || q.組)), x = m && 番号の札[m[1]];
      行.push({ 目標: q.目標 || (x && x.クエスト) || q.クエスト || 文(q.組).replace(/^試し・/, ''), 塊: q.塊 || (x && x.塊) || 'そのほか', 頼み: m ? m[1] : '', 元: x ? (x.要約 || x.元) : (q.理由 || ''), 誰: q.元 || '愛莉', 印: '❓', 文: q.文, 時: 時に(q.時 || q.日) || Date.now(), 問: q });
    });
    return 行;
  }
  function 全部の行() {
    var 行 = [];
    (源.行 || []).forEach(function (r) { var y = そろえる(r, '宿'); if (y) 行.push(y); });
    (源.セ || []).forEach(function (r) { var y = そろえる(r, 'セツナ'); if (y) 行.push(y); });
    // 版12: 宿の道の行にもう同じ質問があれば、引き出しの質問からは足さない（同じ質問が2回・ケンジの番が2倍になっていた）
    var もうある質問 = {}; 行.forEach(function (y) { if (y.問) もうある質問[鍵の質問(y.問)] = 1; });
    つなぎの行((源.行 || []).length > 0).forEach(function (r) { var y = そろえる(r, 'つなぎ'); if (!y) return; if (y.問 && もうある質問[鍵の質問(y.問)]) return; if (y.問) もうある質問[鍵の質問(y.問)] = 1; 行.push(y); });
    // 答えた質問は ✅ に（「答えた」）
    行.forEach(function (y) { if (y.問 && 答えた[鍵の質問(y.問)]) { y.印 = '✅'; y.文 = 'けんじが答えた: ' + 短く(y.問.文, 60); y.時 = 答えた[鍵の質問(y.問)]; y.問 = null; } });
    return 行;
  }
  // 目標 → 塊 → 頼み にまとめる
  function まとめる() {
    var 目 = {};
    全部の行().forEach(function (y) {
      var g = 目[y.目標] || (目[y.目標] = { 名: y.目標, 塊: {}, 番: [], 最後: 0, 一行: '', 作品: null, 動く: false, 止まり: false });
      var k = g.塊[y.塊] || (g.塊[y.塊] = { 名: y.塊, 頼み: {}, 最後: 0, 動く: false });
      var 頼の鍵 = y.頼み || y.元 || '-', 頼 = k.頼み[頼の鍵] || (k.頼み[頼の鍵] = { 元: y.元, 頼み: y.頼み, 行: [] });
      if (!頼.元 && y.元) 頼.元 = y.元;
      頼.行.push(y);
      if (y.段 && (!頼.段時 || (y.時 || 0) >= 頼.段時)) { 頼.段 = y.段; 頼.段時 = y.時 || 1; } // 版15: いちばん新しい手順
      if (y.仕) 頼.仕 = y.仕; // 版20
      if (y.印 === '❓' && y.問) g.番.push(y);
      if (y.時 >= k.最後) k.最後 = y.時;
      if (y.時 >= g.最後) { g.最後 = y.時; g.一行 = (y.印 === '❓' ? 'けんじ待ち: ' : '') + y.文; }
      var 今動く = y.印 === '⏳' || y.印 === '❓' || y.印 === '🧪'; // 版9: 新しさでは数えない（済んだ行は動いていない）
      if (今動く) { k.動く = true; g.動く = true; }
      if (y.印 === '⛔') { g.止まり = true; k.動く = true; }
      if (y.作品 && y.作品.length) g.作品 = y.作品;
    });
    // 版17（12-21 ケンジ「進捗から小窓などが消えた」）: 大きな目標は、頼みが済んでも・古い行が消えても いつも札を出す（静か）。
    //   消えたわけ: 行は愛莉の頼みの帳面からだけ来て、済んだ頼みは2日で消え、済んだ目標も1日で隠していた。質問に答える（中止も）と ❓ が ✅ になり、ほかに動く頼みがない目標はそこで 済み → 1日後に消えていた
    いつもの目標.forEach(function (n) { if (!目[n]) 目[n] = { 名: n, 塊: {}, 番: [], 最後: 0, 一行: '', 作品: null, 動く: false, 止まり: false }; });
    var 列 = Object.keys(目).map(function (n) { return 目[n]; });
    列.forEach(function (g) { g.状 = g.番.length ? 'けんじの番' : g.動く ? '作業中' : g.止まり ? '止まってる' : いつもの目標.indexOf(g.名) >= 0 ? '静か' : '済み'; if (g.状 === '静か' && !g.一行) g.一行 = 'いま動いている頼みはないよ'; });
    列 = 列.filter(function (g) { return g.状 !== '済み' || Date.now() - g.最後 < 864e5; }); // 済んで1日たったら出さない（いつもの目標は 静か で残る）
    var 順 = { けんじの番: 0, 作業中: 1, 止まってる: 2, 静か: 3, 済み: 4 };
    列.sort(function (a, b) { return 順[a.状] - 順[b.状] || b.最後 - a.最後; });
    return 列;
  }

  function 読む(強く) {
    clearTimeout(針); 様.textContent = '読んでいるよ…';
    var o = 強く ? { ms: 60000, 新しく: true } : { ms: 60000 };
    function 安全(p) { return p.then(function (r) { return r; }, function (e) { return { __まちがい: 文(e && (e.わけ || e.message) || e) }; }); }
    return Promise.all([
      道.進捗の行 ? 安全(道具.口.呼ぶ(道.進捗の行, {}, o)) : Promise.resolve(null),
      安全(道具.口.呼ぶ(道.お願い事, {}, o)),
      道.引き出しの質問 ? 安全(道具.口.呼ぶ(道.引き出しの質問, {}, o)) : Promise.resolve(null),
      // 版18（12-22 門の倉の読み取りを減らす）: 答えの帳は 前に受けた時（門の時計）より後の分だけ
      Promise.resolve().then(function () { return 道具.口.門の帳({ 読む: true, から: +蔵.読む('答えのから', 0) || 0 }); }).then(function (r) {
        (r && Array.isArray(r.答え) ? r.答え : []).forEach(function (x) { if (x && x[0] && !答えた[x[0]]) 答えた[x[0]] = +x[2] || Date.now(); }); 蔵.書く('答えた', 答えた);
        if (r && +r.今) 蔵.書く('答えのから', +r.今 - 5000);
      }, function () { }),
      Promise.resolve().then(function () { return fetch('進捗/セツナ.json', { cache: 'no-store' }); }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
    ]).then(function (rs) {
      var 行 = rs[0] || {}, 願 = rs[1] || {}, 問 = rs[2] || {}, セ = rs[4];
      if (Array.isArray(行.行)) 源.行 = 行.行;
      if (Array.isArray(願.札)) 源.願 = 願.札;
      if (Array.isArray(問.質問)) 源.問 = 問.質問;
      if (セ && Array.isArray(セ.行)) 源.セ = セ.行;
      var わけ = [];
      // 版18: 読めた時を源ごとに覚え、読めなかった時は「何時の分を出しているか」を添える
      var 源の時 = 蔵.読む('源の時', {}) || {}, 今 = Date.now();
      if (Array.isArray(行.行)) 源の時.行 = 今; if (Array.isArray(願.札)) 源の時.願 = 今; if (Array.isArray(問.質問)) 源の時.問 = 今; 蔵.書く('源の時', 源の時);
      function いつの分(k) { var t = +源の時[k]; if (!t) return '（前に読めた分はまだないよ）'; var d = new Date(t); return '（' + (d.getMonth() + 1) + '/' + d.getDate() + ' ' + d.getHours() + ':' + ('0' + d.getMinutes()).slice(-2) + ' の分を出しているよ）'; }
      if (問.__まちがい) わけ.push('質問を読めなかった（' + 短く(問.__まちがい, 50) + '）' + いつの分('問'));
      else if (Array.isArray(問.質問) && !問.質問.length) わけ.push('宿の質問は今0件' + (問.帳面のわけ || 問.わけ ? '（' + 短く(問.帳面のわけ || 問.わけ, 50) + '）' : ''));
      if (願.__まちがい) わけ.push('頼みの帳面を読めなかった（' + 短く(願.__まちがい, 50) + '）' + いつの分('願'));
      まちがい = わけ.join('・');
      蔵.書く('源', 源); 読んだ時 = Date.now(); 様.textContent = new Date().toTimeString().slice(0, 5);
      if (打っている()) 描き待ち = true; else 描く(); // 打っている間は作り直さない（離れたら描く）
    });
  }
  function 回す() { clearTimeout(針); 針 = setTimeout(function () { if (!箱.closest('[hidden]') && !document.hidden) 読む(); else 回す(); }, 30000); }

  // 版7: 誰の色。2人なら「ふたり」（線は半々・顔は2つ）
  function 誰たち(誰) { return 文(誰).split(/\s*(?:・|\+|＋|、|,|と)\s*/).filter(Boolean).map(function (n) { return /^(?:けんじ|ケンジ|健司|あなた|ユーザー|user|自分|ご主人(?:様)?)$/i.test(n) ? 'けんじ' : n; }).slice(0, 2); }
  function 色の名(誰) { var a = 誰たち(誰); if (a.length > 1 && a.indexOf('愛莉') >= 0 && a.indexOf('セツナ') >= 0) return 'ふたり'; return a[0] === 'セツナ' ? 'セツナ' : a[0] === '愛莉' ? '愛莉' : a[0] === 'けんじ' ? 'けんじ' : 'ほか'; }
  function 顔の絵(親, 誰) {
    var a = 誰たち(誰); if (a.length > 1) { var w = 要('span', 'shk-顔たち', 親); a.forEach(function (n) { 一つの顔(w, n); }); return w; }
    return 一つの顔(親, a[0] || 文(誰));
  }
  function 一つの顔(親, 誰) { var s = 道具.泡.顔の丸(文(誰), { 大きさ: 22, 組: 'shk-顔' }); 親.appendChild(s); return s; } // 版10: 丸い顔は 泡 の部品（チャットと同じ顔・見切れない）

  // 版16（12-21 ケンジ「入力欄に打ってるとき勝手に閉じて、中身もカラになる」）: 30秒ごとの読み直しで一覧を作り直していたので、
  //   打っている欄も作り直されて字とキーボードが消えていた。打ちかけの字は 書きかけ にしまって作り直しても戻す。打っている間は作り直しを待つ
  var 書きかけ = {}, 描き待ち = false;
  function 打っている() { var a = document.activeElement; return !!(a && a.classList && a.classList.contains('shk-書く欄') && 地.contains(a)); }
  function 描く() {
    var 今の欄 = 打っている() ? document.activeElement.getAttribute('data-鍵') : null;
    描くだけ();
    if (今の欄 != null) { var e = Array.prototype.find.call(地.querySelectorAll('.shk-書く欄'), function (x) { return x.getAttribute('data-鍵') === 今の欄; }); if (e) { try { e.focus({ preventScroll: true }); e.setSelectionRange(e.value.length, e.value.length); } catch (er) { } } }
  }
  function 描くだけ() {
    地.textContent = ''; var 列 = まとめる();
    var 番の数 = 列.reduce(function (n, g) { return n + g.番.length; }, 0);
    道具.掲示板.出す(道具.合図.進捗の数, { あなたの番: 番の数, 作業中: 列.filter(function (g) { return g.状 === '作業中'; }).length });
    札数.hidden = !番の数; 札数.textContent = 番の数 > 9 ? '9+' : String(番の数);
    便り.hidden = !まちがい || !!開いた目標; 便り.textContent = '📮 ' + まちがい;
    戻.hidden = !開いた目標; 頭字.textContent = 開いた目標 ? '' : '進捗';
    if (開いた目標) { var g = 列.filter(function (x) { return x.名 === 開いた目標; })[0]; if (g) return 一枚(g); 開いた目標 = ''; 戻.hidden = true; 頭字.textContent = '進捗'; }
    if (!列.length) { 部.空(地, 読んだ時 ? 'いま進んでいる頼みはないよ' : '読んでいるよ…'); return; }
    var l = 要('div', 'shk-列', 地);
    var 済み = 列.filter(function (g) { return g.状 === '済み'; }), 開き = 列.filter(function (g) { return g.状 !== '済み'; });
    if (!開き.length) 部.空(l, 'いま進んでいる頼みはないよ');
    var 並べる = 開き.slice();
    if (済み.length) {
      var た = 要('button', 'shk-済みの札', l); た.type = 'button'; た.textContent = (済みを見る ? '▾ ' : '▸ ') + '✅ 済んだ目標 ' + 済み.length;
      た.onclick = function () { 済みを見る = !済みを見る; 描く(); };
      if (済みを見る) 並べる = 並べる.concat(済み);
    }
    l.appendChild(た || document.createTextNode('')); // 済みの札は 開いた目標の下
    並べる.forEach(function (g) {
      var r = 要('button', 'shk-行', l); r.type = 'button'; r.setAttribute('data-状', g.状);
      要('span', 'shk-輪', r).setAttribute('aria-hidden', 'true');
      var 体 = 要('span', 'shk-体', r);
      var 上 = 要('span', 'shk-上', 体); 要('span', 'shk-題', 上, g.名); 要('span', 'shk-前', 上, 前(g.最後));
      var 下 = 要('span', 'shk-下', 体); 要('span', 'shk-状', 下, g.状 + (g.番.length ? ' ' + g.番.length : '')); if (g.一行) 要('span', 'shk-一行', 下, ' · ' + 短く(g.一行, 80));
      var 作 = (g.作品 || []).filter(function (a) { return /^(https:\/\/|data:image\/)/.test(文(a && (a.絵 || a.小))); })[0];
      if (作) { var c = 要('span', 'shk-小絵', 体); var im = 要('img', '', c); im.alt = 文(作.名); im.loading = 'lazy'; im.src = 文(作.絵 || 作.小); }
      r.onclick = function () { 開いた目標 = g.名; 描く(); 巻.scrollTop = 0; };
      if (た && g.状 === '済み') l.appendChild(r); else if (た) l.insertBefore(r, た);
    });
  }
  var 済みを見る = false;
  function 一枚(g) {
    var 紙 = 要('div', 'shk-紙', 地);
    要('h3', 'shk-紙の題', 紙, g.名);
    要('div', 'shk-概要', 紙, 概要[g.名] || (g.名 + 'に関すること'));
    var 行 = 要('div', 'shk-状の行', 紙); 要('span', 'shk-状', 行, g.状).setAttribute('data-状', g.状); if (g.最後) 要('span', 'shk-薄い', 行, ' · ' + 前(g.最後) + (/分|時間/.test(前(g.最後)) ? '前に更新' : ''));
    var 話す = 要('button', 'shk-話す', 行, '💬 チャットで話す'); 話す.type = 'button';
    話す.onclick = function () { 道具.掲示板.出す(道具.合図.やることを話す, { 題: g.名, 元: '進捗' }); try { 道具.画面.ページを見せる('チャット'); } catch (e) { } };
    if (g.番.length) 番を描く(紙, g);
    if (g.作品 && g.作品.length) 品たち(紙, '作ったもの', g.作品);
    var 塊 = Object.keys(g.塊).map(function (n) { return g.塊[n]; }).sort(function (a, b) { return (b.動く - a.動く) || b.最後 - a.最後; });
    var 動く = 塊.filter(function (k) { return k.動く; }), 静か = 塊.filter(function (k) { return !k.動く; });
    if (!動く.length && 静か.length) { 動く = 静か.slice(0, 1); 静か = 静か.slice(1); }
    動く.forEach(function (k) { 塊を描く(紙, g, k, 開いた塊[g.名 + '/' + k.名] !== false); });
    if (静か.length) {
      var h = 要('button', 'shk-ほか', 紙, (ほかを開く ? '▾ ' : '▸ ') + 'ほか ' + 静か.length + '（' + 静か.map(function (k) { return k.名; }).slice(0, 4).join('・') + (静か.length > 4 ? '…' : '') + '）'); h.type = 'button';
      h.onclick = function () { ほかを開く = !ほかを開く; 描く(); };
      if (ほかを開く) 静か.forEach(function (k) { 塊を描く(紙, g, k, 開いた塊[g.名 + '/' + k.名] === true); });
    }
  }
  function 塊を描く(紙, g, k, 開) {
    var 鍵 = g.名 + '/' + k.名, 枠 = 要('div', 'shk-塊', 紙); 枠.setAttribute('data-開', 開 ? '1' : '0'); if (k.動く) 枠.setAttribute('data-動く', '');
    var h = 要('button', 'shk-塊の頭', 枠); h.type = 'button';
    要('span', 'shk-塊の矢', h, 開 ? '▾' : '▸'); 要('span', 'shk-塊の名', h, k.名); 要('span', 'shk-前', h, 前(k.最後));
    h.onclick = function () { 開いた塊[鍵] = !開; 描く(); };
    if (!開) return;
    Object.keys(k.頼み).map(function (n) { return k.頼み[n]; }).sort(function (a, b) { return 最新(b) - 最新(a); }).forEach(function (頼) {
      var d = 要('div', 'shk-頼み', 枠);
      if (頼.元) 要('div', 'shk-元', d, '「' + 短く(頼.元, 70) + '」' + (頼.頼み ? ' #' + 頼.頼み : ''));
      if (頼.仕) 仕分けを描く(d, 頼.仕); // 版20: 外の係の束 → 作業係の束 と、渡さないわけ
      if (頼.段) 段を描く(d, 頼.段); // 版15: 手順のチェックリスト
      var tl = 要('div', 'shk-線', d);
      頼.行.slice().sort(function (a, b) { return a.時 - b.時; }).slice(頼.段 ? -3 : -12).forEach(function (y) {
        var li = 要('div', 'shk-点', tl); li.setAttribute('data-印', y.印); li.setAttribute('data-誰', 色の名(y.誰));
        要('span', 'shk-点の印', li, y.印);
        顔の絵(li, y.誰);
        var b = 要('span', 'shk-点の体', li); 要('span', 'shk-点の文', b, y.文); var t = 前(y.時); if (t) 要('span', 'shk-点の時', b, t);
      });
    });
  }
  // 版20: 作業机の仕分け。「🧺 外の係の束 済み（2）→ 作業係の束 待つ（1）」と、外の係に渡さないわけ
  function 仕分けを描く(親, x) {
    var d = 要('div', 'shk-仕分け', 親); d.setAttribute('data-答え', x.答え);
    var 上 = 要('div', 'shk-仕分けの束', d); 要('span', 'shk-仕分けの印', 上, '🧺');
    if (x.答え === '分けた' && x.束.length) x.束.forEach(function (b, i) {
      if (i) 要('span', 'shk-仕分けの矢', 上, '→');
      var s = 要('span', 'shk-仕分けの一つ', 上, b.名 + ' ' + (b.状 || '') + (b.数 ? '（' + b.数 + '）' : '')); s.setAttribute('data-状', b.状 || '');
    });
    else 要('span', 'shk-仕分けの一つ', 上, x.答え === '外の係へ' ? '外の係へ渡した' : '外の係に渡さず、作業机でした');
    var わけ = x.渡さない || (x.答え === '自分で' ? x.わけ : '');
    if (わけ) 要('div', 'shk-仕分けのわけ', d, '外の係に渡さないわけ: ' + わけ);
  }
  // 版15: 手順（✓ 済み・✱ 今・○ まだ）。済んだ段の「: 分かったこと」は薄く添える
  function 段を描く(親, 段たち) {
    var ol = 要('ol', 'shk-段たち', 親); ol.setAttribute('aria-label', '手順');
    段たち.forEach(function (x) {
      var m = /^\s*([✓✱○])\s*/.exec(x), 印 = m ? m[1] : '○', 字 = m ? x.slice(m[0].length) : x;
      var i = 字.search(/[:：]/), 名 = i > 0 ? 字.slice(0, i) : 字, 足 = i > 0 ? 字.slice(i + 1).trim() : '';
      var li = 要('li', 'shk-段', ol); li.setAttribute('data-印', 印);
      要('span', 'shk-段の印', li, 印 === '✓' ? '✓' : 印 === '✱' ? '●' : '○');
      var b = 要('span', 'shk-段の体', li); 要('span', 'shk-段の名', b, 名); if (足) 要('span', 'shk-段の足', b, 足);
    });
  }
  function 最新(頼) { return 頼.行.reduce(function (m, y) { return Math.max(m, y.時 || 0); }, 0); }
  function 品たち(紙, 名, 列) {
    要('div', 'shk-小見出し', 紙, 名);
    var 並 = 要('div', 'shk-品たち', 紙);
    列.slice(0, 12).forEach(function (a) {
      var 道 = 文(a && (a.道 || a.url)), c = 要(/^https:\/\//.test(道) ? 'a' : 'div', 'shk-品', 並);
      if (c.tagName === 'A') { c.href = 道; c.target = '_blank'; c.rel = 'noopener'; }
      var 絵 = 文(a && (a.絵 || a.小)), 枠 = 要('span', 'shk-品の絵', c);
      if (/^(https:\/\/|data:image\/)/.test(絵)) { var im = 要('img', '', 枠); im.alt = ''; im.loading = 'lazy'; im.src = 絵; }
      else 枠.textContent = '📄';
      要('span', 'shk-品の名', c, 短く(typeof a === 'string' ? a : a.名, 40));
    });
  }
  // ---- 版5: 質問の中の書庫の札
  var 作品箱の印 = '@作品箱';
  var 音の形 = /\.(wav|mp3|m4a|ogg|aac)$/i, 絵の形 = /\.(png|jpe?g|webp|gif)$/i, 音の控え = {};
  function 道を分ける(t) {
    var a = 文(t).replace(/\\/g, '/').split(/\s*(?:\/|›|>)\s*/).filter(Boolean);
    var 作 = false;
    while (a.length && /^(obsidian|AIクエスト\d*|資料室|作品箱|マイドライブ|My Drive)$/i.test(a[0])) { if (a[0] === '作品箱') 作 = true; a.shift(); }
    if (!a.length) return null;
    if (作) { var 末0 = a[a.length - 1], 棚0 = !/\.[A-Za-z0-9]{2,5}$/.test(末0); return { 作品箱: true, 棚: 棚0, 名: 末0, 段: 棚0 ? a : a.slice(0, -1) }; }
    var 末 = a[a.length - 1];
    if (/\.[A-Za-z0-9]{2,5}$/.test(末)) return { 名: 末, 段: a.slice(0, -1) };
    return { 棚: true, 名: 末, 段: a };
  }
  function 書庫の札(q) {
    var 出 = [], 見た = {};
    function 足(x) { if (!x || !x.名) return; var k = (x.段 || []).join('/') + '/' + x.名 + (x.棚 ? '/' : ''); if (見た[k]) return; 見た[k] = 1; 出.push(x); }
    (Array.isArray(q.書庫) ? q.書庫 : q.書庫 ? [q.書庫] : []).forEach(function (v) {
      if (typeof v === 'string') 足(道を分ける(v));
      else if (v && v.名) 足({ 名: 文(v.名), 段: Array.isArray(v.段) ? v.段.map(文) : (道を分ける(v.段 || '') || {}).段 || [], 棚: !!v.棚 });
    });
    var 全 = 文(q.文 + ' ' + (q.理由 || '')).replace(/\\([_<>＜＞])/g, '$1'), 棚の段 = [];
    if (!出.length) 全.replace(/(?:AIクエスト\d\s*\/\s*)?資料室\s*\/\s*[^\s「」()（）、。<＜]+/g, function (x) { var y = 道を分ける(x.replace(/[\/]+$/, '')); if (y && y.棚) 棚の段 = y.段; 足(y); return ''; });
    // 版13: 音の名前（宿の書庫の棚には音が出ないので、名前ごとに 🔊 札にして先に並べる）
    var 音たち = [], 音を足す = function (n) { n = 文(n).trim(); if (n && 音たち.indexOf(n) < 0) 音たち.push(n); };
    全.replace(/([^\s「」()（）、。\/<＜>＞]+)_[<＜][^>＞]{1,16}[>＞]\.(wav|mp3|m4a|ogg|aac)/gi, function (x, 頭, 尾) {
      (Array.isArray(q.案) ? q.案 : []).forEach(function (a) { var n = 文(a.文 || a.字).split(/[（(\s・]/)[0]; if (n) 音を足す(頭 + '_' + n + '.' + 尾); }); return '';
    });
    全.replace(/[^\s「」()（）、。\/<＜>＞]+\.(wav|mp3|m4a|ogg|aac)/gi, function (x) { 音を足す(x); return ''; });
    // 版14（12-20 ケンジ: AIクエスト3 は消す・声は作品箱）: 子の声・音は 作品箱/クエストの見える化/宿のモーション/<子>/声の見本 を指す（地図の置き場の決まり）。
    //   そのときは資料室の 📁 札のかわりに、その棚の 📁 札を1つ出す
    var 子 = '', 音札 = 音たち.map(function (n) {
      var m = /^(セツナ|愛莉|愛理|ミスト|奈央|ナオ|ヒナタ)/.exec(n), c = m ? ({ 愛理: '愛莉', ナオ: '奈央' }[m[1]] || m[1]) : '';
      if (c && /声|音/.test(n)) { 子 = 子 || c; return { 名: n, 段: [作品箱の印, 'クエストの見える化', '宿のモーション', c, '声の見本'] }; }
      return { 名: n, 段: 棚の段.slice() };
    });
    if (子) 出 = 出.filter(function (x) { return !(x.棚 && !x.作品箱 && 棚の段.length && x.段.join('/') === 棚の段.join('/')); }).concat([{ 作品箱: true, 棚: true, 名: '声の見本', 段: ['クエストの見える化', '宿のモーション', 子, '声の見本'] }]);
    return 音札.concat(出).slice(0, 8);
  }
  function 札たちを描く(c, q) {
    var 列 = 書庫の札(q); if (!列.length) return;
    var 並 = 要('div', 'shk-札列', c);
    列.forEach(function (x) {
      var 音 = 音の形.test(x.名), 絵 = 絵の形.test(x.名);
      var b = 要('button', 'shk-書庫札', 並, (x.棚 ? '📁 ' : 音 ? '🔊 ' : 絵 ? '🖼 ' : '📄 ') + x.名.replace(/\.md$/i, '')); b.type = 'button';
      b.title = '書庫: ' + (x.段 || []).concat(x.棚 ? [] : [x.名]).join(' › ');
      if (x.作品箱) { b.title = '作品箱: ' + x.段.concat(x.棚 ? [] : [x.名]).join(' › '); b.onclick = function () { 道具.掲示板.出す(道具.合図.書庫で開く, { 名: x.名, 段: ['@作品箱'].concat(x.段), 棚: !!x.棚 }); }; return; } // 版13: 作品箱も書庫から開く（入口は1つ）
      if (音) b.onclick = function () { if (音は宿で無理 || !道.書庫の絵) ドライブで探す(x.名); else 鳴らす(b, x); };
      else b.onclick = function () { 道具.掲示板.出す(道具.合図.書庫で開く, x.棚 ? { 名: x.名, 段: x.段, 棚: true } : (x.段 && x.段.length ? { 名: x.名, 段: x.段 } : { 名: x.名 })); };
    });
  }
  var 今の音 = null, 音は宿で無理 = false;
  // 版13: 宿の書庫で見られないもの（音・作品箱）は Google ドライブで名前を探して開く（自分のドライブの検索。IDは持たない）
  function ドライブで探す(名, 知らせ) {
    var 探す名 = String(名 || '').replace(/\.[A-Za-z0-9]{2,5}$/, '');
    if (知らせ) 道具.知らせ.出す(知らせ);
    if (!道具.小窓.外で開く('https://drive.google.com/drive/search?q=' + encodeURIComponent('title:"' + 探す名 + '"'))) 道具.知らせ.出す('ドライブで「' + 探す名 + '」を探してね');
  }
  function 鳴らす(b, x) {
    var k = x.段.join('/') + '/' + x.名;
    if (今の音 && 今の音.k === k && !今の音.a.paused) { 今の音.a.pause(); b.removeAttribute('data-鳴る'); return; }
    if (今の音) { try { 今の音.a.pause(); } catch (e) { } if (今の音.b) 今の音.b.removeAttribute('data-鳴る'); }
    var 元字 = b.textContent; b.setAttribute('data-読む', ''); b.textContent = '⏳ ' + x.名;
    var p = 音の控え[k] ? Promise.resolve(音の控え[k]) : 道具.口.呼ぶ(道.書庫の絵, x.段[0] === 作品箱の印 ? { 根: 'w:now', 道: x.段.slice(1).concat([x.名]) } : { 根: 'v:資料室', 道: x.段.concat([x.名]) }, { ms: 90000 }).then(function (r) {
      if (!r || !r.b64) throw new Error(文(r && (r.わけ || r.まちがい)) || '音を読めなかった');
      return (音の控え[k] = 'data:' + (r.型 && /^audio\//.test(r.型) ? r.型 : 'audio/' + x.名.split('.').pop().toLowerCase().replace('m4a', 'mp4').replace('mp3', 'mpeg')) + ';base64,' + r.b64);
    });
    p.then(function (u) {
      b.removeAttribute('data-読む'); b.textContent = 元字;
      var a = new Audio(u); 今の音 = { k: k, a: a, b: b }; b.setAttribute('data-鳴る', '');
      a.onended = function () { b.removeAttribute('data-鳴る'); };
      var 再 = a.play(); if (再 && 再.catch) 再.catch(function () { b.removeAttribute('data-鳴る'); });
    }, function (e) {
      b.removeAttribute('data-読む'); b.textContent = 元字;
      var わけ = 短く(e && (e.わけ || e.message) || e, 40);
      if (/絵でない|音でない|png/.test(わけ)) 音は宿で無理 = true;
      ドライブで探す(x.名, '🔊 ' + x.名 + ' は宿では鳴らせなかったので、ドライブで開くね');
    });
  }
  // 版4: ケンジの番を塊ごとに。答えは下書き → 塊ごとに 📮 まとめて送る（1通）
  function 番を描く(紙, g) {
    var 残 = g.番.filter(function (y) { return !下書き[鍵の質問(y.問)]; });
    要('div', 'shk-小見出し shk-番の見出し', 紙, 'けんじの番・' + 残.length);
    var 組 = {}, 順 = [];
    g.番.forEach(function (y) { if (!組[y.塊]) { 組[y.塊] = []; 順.push(y.塊); } 組[y.塊].push(y); });
    順.forEach(function (k) {
      var 列 = 組[k], 待 = 列.filter(function (y) { return 下書き[鍵の質問(y.問)]; }), 今の = 列.filter(function (y) { return !下書き[鍵の質問(y.問)]; });
      var 枠 = 要('div', 'shk-番の塊', 紙);
      if (順.length > 1 || k !== 'そのほか') 要('div', 'shk-番の塊名', 枠, k + '・' + 今の.length);
      今の.forEach(function (y) { 問いのカード(枠, y); });
      if (待.length) {
        var 行 = 要('div', 'shk-送り待ち', 枠);
        要('span', 'shk-送り待ちの字', 行, '📮 ' + 待.length + '件の答えを、このあと愛莉にまとめて送るよ');
        var b = 要('button', 'shk-小ボ', 行, '今すぐ送る'); b.type = 'button';
        b.onclick = function () { 送る(g.名, k); };
      }
    });
  }
  // 版6: 塊ごとの自動送り（最後の答えから8秒）
  var 予約 = {};
  function 予約する(目標, 塊) { var n = 目標 + '/' + 塊; clearTimeout(予約[n]); 予約[n] = setTimeout(function () { delete 予約[n]; 送る(目標, 塊); }, 8000); }
  function 送る(目標, 塊) {
    clearTimeout(予約[目標 + '/' + 塊]); delete 予約[目標 + '/' + 塊];
    var g = まとめる().filter(function (x) { return x.名 === 目標; })[0]; if (!g) return;
    まとめて送る(g, 塊, g.番.filter(function (y) { return y.塊 === 塊 && 下書き[鍵の質問(y.問)]; }));
  }
  // 版6: 押した直後の「戻す」帯（6秒）
  var 戻し帯 = null, 戻し針 = 0;
  function 戻せる(k, 字, 目標, 塊) {
    if (!戻し帯) { 戻し帯 = 要('div', 'shk-戻す帯', 箱); }
    戻し帯.textContent = ''; 戻し帯.hidden = false;
    要('span', 'shk-戻す字', 戻し帯, '✏️ ' + 短く(字, 30));
    var b = 要('button', 'shk-戻すボ', 戻し帯, '戻す'); b.type = 'button';
    b.onclick = function () { delete 下書き[k]; 蔵.書く('下書き', 下書き); 戻し帯.hidden = true; clearTimeout(戻し針); var 残る = まとめる().some(function (g) { return g.名 === 目標 && g.番.some(function (y) { return y.塊 === 塊 && 下書き[鍵の質問(y.問)]; }); }); if (!残る) { clearTimeout(予約[目標 + '/' + 塊]); delete 予約[目標 + '/' + 塊]; } 描く(); };
    clearTimeout(戻し針); 戻し針 = setTimeout(function () { 戻し帯.hidden = true; }, 6000);
  }
  function 見出し(q) { return (試しか(q) ? '🧪 ' : '❓ ') + 文(q.組 || '') + (q.Q ? ' ' + q.Q : ''); }
  function まとめて送る(g, k, 列) {
    if (!列.length) return;
    if (!道具.鍵.使える()) { 道具.知らせ.出す('鍵がまだないよ（☰ → 🔑）'); return; }
    var 字 = '【進捗から・' + g.名 + '／' + k + ' の答え ' + 列.length + '件】\n' + 列.map(function (y, i) {
      var d = 下書き[鍵の質問(y.問)]; return (i + 1) + '. ' + 見出し(y.問) + '「' + 短く(y.問.文, 120) + '」→ ' + d.字;
    }).join('\n');
    道具.掲示板.出す(道具.合図.答えを送る, { 文: 字, 件: 列.length });
    var 今 = Date.now();
    var 記す = [];
    列.forEach(function (y) { var k2 = 鍵の質問(y.問); 道具.掲示板.出す(道具.合図.質問に答える, { 鍵: k2, 送った: true, 生: y.問 }); 答えた[k2] = 今; 記す.push({ 鍵: k2, 答: 短く(下書き[k2].字, 120) }); delete 下書き[k2]; });
    try { 道具.口.門の帳({ 記す: 記す }).catch(function () { }); } catch (e) { } // 版6: 門の答えの帳（ほかの端末でもすぐ隠れる）
    蔵.書く('答えた', 答えた); 蔵.書く('下書き', 下書き);
    道具.知らせ.出す('📮 ' + k + 'の答え ' + 列.length + '件を愛莉に送ったよ');
    描く();
  }
  function 問いのカード(親, y) {
    var q = y.問, k = 鍵の質問(q), 試 = 試しか(q), c = 要('div', 'shk-問い', 親), 下 = 下書き[k];
    c.setAttribute('data-誰', 色の名(y.誰));
    if (下) c.setAttribute('data-下書き', '');
    // 版5（12-19 ケンジ「質問カードの上の薄グレーはいらない。質問文の下の理由もなくてもいい」）: 元の引用は出さない。理由は「わけ」を押した時だけ
    var 上 = 要('div', 'shk-問いの上', c); 顔の絵(上, y.誰); 要('div', 'shk-問いの文', 上, (試 ? '🧪 ' : '') + 文(q.文));
    札たちを描く(c, q); // 版5: 下書きの間も聞き直せる
    function 置く(字, 番) { 下書き[k] = { 字: 字, 番: 番, 時: Date.now() }; 蔵.書く('下書き', 下書き); 予約する(y.目標, y.塊); 戻せる(k, 字, y.目標, y.塊); 描く(); }
    if (下) {
      var 答 = 要('div', 'shk-下書き', c); 要('span', 'shk-下書きの字', 答, '✏️ ' + 下.字);
      var 直 = 要('button', 'shk-小ボ', 答, '直す'); 直.type = 'button';
      直.onclick = function () { delete 下書き[k]; 蔵.書く('下書き', 下書き); 描く(); };
      return;
    }
    if (q.理由) {
      var わけ = 要('button', 'shk-わけ', c, 'わけ ▸'); わけ.type = 'button';
      var 理 = 要('div', 'shk-薄い shk-理由', c, 短く(q.理由, 300)); 理.hidden = true;
      わけ.onclick = function () { 理.hidden = !理.hidden; わけ.textContent = 理.hidden ? 'わけ ▸' : 'わけ ▾'; };
    }
    var 案 = 試 ? [{ 字: '⭕', 文: 'できた' }, { 字: '❌', 文: 'まだ' }] : (Array.isArray(q.案) ? q.案 : []);
    var 並 = 要('div', 'shk-案たち', c);
    案.slice(0, 6).forEach(function (a, i) {
      var b = 要('button', 'shk-案' + (a.おすすめ ? ' shk-おすすめ' : ''), 並, 文(a.字) + (a.文 ? ' ' + a.文 : '')); b.type = 'button';
      b.onclick = function () { 置く(文(a.字) + (a.文 ? ' ' + a.文 : ''), i); };
    });
    // 言葉で答える: form の送信で受ける（スマホの改行キー＝送信。keydown の Enter はスマホで来ないことがある）
    var 書 = 要('form', 'shk-書く', c), 欄 = 要('input', 'shk-書く欄', 書); 欄.type = 'text'; 欄.placeholder = '言葉で答える'; 欄.setAttribute('aria-label', 'この質問に言葉で答える'); 欄.setAttribute('enterkeyhint', 'done'); 欄.autocomplete = 'off';
    欄.setAttribute('data-鍵', k); 欄.value = 書きかけ[k] || '';
    欄.addEventListener('input', function () { if (欄.value) 書きかけ[k] = 欄.value; else delete 書きかけ[k]; });
    var 送 = 要('button', 'shk-書く送', 書, '✓'); 送.type = 'submit'; 送.setAttribute('aria-label', 'この答えにする');
    送.addEventListener('mousedown', function (e) { e.preventDefault(); }); // 押してもキーボードが閉じず、場所がずれない
    書.onsubmit = function (e) { e.preventDefault(); var v = 欄.value.trim(); if (!v) { 欄.focus(); return; } try { 欄.blur(); } catch (er) { } delete 書きかけ[k]; 置く(v, -1); };
    var 下段 = 要('div', 'shk-問いの下', c);
    var 中 = 要('button', 'shk-小ボ', 下段, '🚫 中止'); 中.type = 'button'; 中.onclick = function () { 置く('🚫 中止（もう要らない。この問いは閉じてね）', -2); };
  }

  地.addEventListener('focusout', function () { if (!描き待ち) return; setTimeout(function () { if (描き待ち && !打っている()) { 描き待ち = false; 描く(); } }, 300); });
  描く();
  setTimeout(function () { 読む(); }, 4000);
  setInterval(function () { if (!document.hidden && (!読んだ時 || Date.now() - 読んだ時 > 300000)) 読む(); }, 60000);
});
