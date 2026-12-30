// 知識の書庫 版33（12-28 頼まれた事: 書庫にチラシの棚を）: 🪧 チラシ を「形で分けた棚」の1つに。作業場で作った分が自動で並ぶ（元は 資料室/作業場/チラシ/ の1か所。写しは作らない）。新着・🔍 にも並び、押すと作業場の直す面が開く。小さな絵は 塊/チラシの小図.js
// 知識の書庫 版32（12-28 けんじ「めくるページは書庫に統合しようかな 作ったものの形式の違いってだけだし」）: 📐 めくる図 を 作品箱の「形で分けた棚」の1つに（イラスト・動画・音 のとなり）。新着のカード・🔍 にも同じように並び、押すと ここでそのままめくれる。
//   図は ドライブの棚ではなく 門の倉にある。一覧と 1枚を出す所は 塊/めくる図.js の 図の本（借りるだけ）。段は ['@作品箱', 'めくる図']、種は '図'
// 知識の書庫 版31（12-28 けんじ「検索で引くと読み込みが少し時間がかかるね」「縦長になっちゃってるのが気になる」「動画もサムネイル出るようにしてほしい」）:
//   索引（約1.4万件の名前の一覧）は 端末に写しを置いて、すぐ探せる。宿へは「前と同じ？」だけを聞き、変わった所だけを足す（前は 検索を開くたびに 約1.7MB をまるごと取り直していた）
//   さがした結果は 名前の下に置き場（長い道は まん中を … に）。動画の枠は 中身の1枚（ドライブが作る小さな絵。それを返せない口の間は 動画の頭から この端末で1枚作る。どちらも端末に置く）
// 知識の書庫 版29（12-27 けんじ「画像が並んでるところから長押しでまとめて選択ができるようにしたくて、選択したものを渡す」）: 絵を長押し → 選ぶ形（押すたびに 選ぶ・外す）。下の帯から 💬 チャット か ❄️ 作業場 へ渡す。
//   渡すのは絵の中身ではなく置き場（道具.入力.絵を指す。盆と手紙の形は 塊 入力欄 の1か所）。絵の出る所はどこも 選べる(要素, 段, 名) の1つだけ。棚を替えても選びは残る（別の棚の絵も一緒に渡せる）
// 知識の書庫 版28（12-27 けんじ「この作りってさ、もうまんま知識の書庫の本じゃん。知識の書庫のファイルの形式もこれに揃える？」）: 本を めくる図と同じ 木の枠の中の 罫線の紙で読む。長い本は見出しごとに紙を分けて 左右にめくる、短い本は1枚。
//   ファイル（.md）は変えない。紙に分けるのは 塊/本の紙.js、めくる動きは 塊/紙めくり.js（どちらも 書庫を初めて見た時に読む）。上の「縦読み / めくる」で 前の形と切りかえ（端末が覚える）
//   本の中の何枚目かは、その間だけ覚える: 戻る・縦との切りかえ・新しい版が届いた時は 読んでいた所のまま。棚から開き直した時は 今までどおり頭から
// 知識の書庫 版27（12-27 けんじ「愛莉からの画像が読み込めなくなっちゃった」）: 今しがたの返事の絵が まだドライブに無い時は、待って 届いたら出す（大きく見る の 待つ・札の小さな絵の取り直し）。「無い」と言われた絵は 門の写しを通さずに もう1回聞く
// 知識の書庫 版26（12-26 けんじ「画像とか開いた時に表示までがちょっと遅いから 極力早くしたい」）: 絵を押して大きく見る時、大きい絵が端末に無ければ もう持っている小さな絵をすぐ出し、届いたら入れかえる。前後の1枚ずつの大きい絵は裏で先に読む（通信の節約中はしない）
// 知識の書庫 版25（12-26 けんじ「イラストで並んでた…全部読み込みされなくて サムネイルが一部しか表示されないのを直したい」「初回の読み込みも早くしたい」）:
//   わけ: 小さな枠にも 元の大きな絵（1枚300KBほど）を 宿に1枚ずつ聞いていた（5つずつ順に）。待ちの列は 後から見えた枠が先に入る形で、見えている枠が後回しになり空のまま残っていた。
//   今: 小さな枠（__小だけ）は 宿の道 書庫の小絵（日々の口 hibi-11）で、見えている枠だけを 上から18枚ずつ1回で聞く（ドライブが作る小さな絵・1枚30KBほど）。絵の倉に置くので2回目からは宿を呼ばない。
//   読めなかった枠と 口が古い間は 前の道（木の絵）で1枚ずつ。はじめて開く形の棚は、門の索引で先に並べてから 棚をたどった物に替える。名前の後ろに「のコピー」が付いた絵も絵として出す
// 知識の書庫 版24（12-26 けんじ「作品箱に画像やイラストを入れる棚を足して」「作品形式が何か、で別れてる方が見やすい」「最近のとこ…俺が見る必要が無いものは非表示がいいな」）:
//   🖼 作品箱 のいちばん上に 形で分けた棚（イラスト・動画・音）。作品箱を開くと 形の棚 → 新着の作品（3つの棚の奥まで・新しい順）→ 作ったもののページ → 作品ごとの棚。
//   形の棚の中は Google フォトの形（けんじ「分け方細かいねぇ」「グーグルフォトみたいな感じで日付で別れていて、下にスクロールできる」）:
//   中の細かい棚（画風など）は見せず、奥の絵まで全部を 日付ごとに区切って新しい順に並べる。下へ巻くと続きが出る。絵と動画は ‹ › で前後に見られる。
//   🆕 最近 は けんじが見る物だけ: 資料室の文（.md・pdf・表など）と、作品箱の絵・動画・音。部品（.bas .py .txt など）・チャットの控え・頼み文・下書きの棚は隠す（消さない。いちばん下の「隠している物も見る」で見られる）
// 知識の書庫 版23（12-24 けんじ「作ったものは宿からアクセスできるようにしておいて」）: 🖼 作品箱 のいちばん上に「作ったもののページ」。下の表に1行足せば並ぶ。ここに書くのは名前とリンクだけ（ページの中身・絵は この公開の置き場に入れない）。開くのは端末のブラウザ（小窓の中だと claude.ai のサインインで止まるため）
// 知識の書庫 版20（12-23 夜 けんじ「書庫は左側のメニューに」）: チャットの左のメニューから窓で開く。話の中のリンクからも 板から開く（せまい画面では話を閉じて前へ・‹ で話へもどる）
// 知識の書庫 版17（12-23 けんじ「読み込みもっと早くできたりする？」）: 押してからの待ちは、ほとんどが宿のサーバーとドライブの往復。だから返事が届いた時（か見えた時）に 書庫を先に で先に受け取り、この端末（絵の倉）に置く。
//   押したら端末の絵をすぐ出し、裏で 版 を聞いて、作り直されていたら その場で新しくする（10分に1回まで。変わっていなければ中身は送られない）。先読みは3つずつ・1日150まで・通信の節約中はしない
// 知識の書庫 版16（12-23 けんじ「リンクを押しても宿では出てこない」）: 置き場の分かる絵・動画は、書庫へ移らず 今の画面の上に大きく開く（同じ返事の絵は ‹ › で前後）。
//   動画は 日々の口 hibi-6 の 書庫の動画 で宿の中に流す。開けない物は、わけと次の手（もう一度・棚を見る・ドライブで見る・名前で探す）を出す。名前だけの絵は、索引に無くても ありそうな棚を聞いて探す
// 知識の書庫 版15（12-23）: ＋ 新しく作る に 表・スライド
// 知識の書庫 版14（12-23 けんじ「読めるだけじゃなく編集できるように。イメージは作成。新着はカードで並んでて、書庫の一覧もあって、新しく作るボタンも」）:
//   🆕 最近 の顔を表紙に: ＋ 新しく作る／書きかけの紙／新着のカード（中身の頭が小さく見える。棚の奥の新しい紙も、門の索引から）／書庫の一覧。
//   紙を作る・直すのは いっしょに書く の窓だけ（ここは合図を出すだけ）。中身の頭は この端末に60枚まで覚え、変わった紙だけ読み直す
// 知識の書庫 版13（12-23 セツナ。けんじ「約束を追加してみたけど指示書に見当たらなくて」）: 📜 指示書の棚のいちばん上に「けんじとの約束」の行を出す。
//   約束の正は ⚙ 設定の 📜 愛莉との約束（愛莉の保管庫の .claude/けんじとの約束.md はその写し）。二重に持たず、押すとその段を開く
// 知識の書庫 版9（12-22 けんじ「一緒に見ながら編集できる仕組みを宿にも」）: 本を開いた時の ✏ いっしょに直す（いっしょに書く の窓へ。書庫は今までどおり読むだけ）
// 知識の書庫 版8（12-22 ケンジの下絵「書庫: 上に最近できた物」）: 🆕 最近 の札（作品箱と資料室のいちばん上の棚から、新しく変わった順に10こ）。Duet の形ではチャットの板のタブになる（土台 v40）
// 知識の書庫（版3: 12-19 ケンジ「チャットから書庫に飛んだら見つからない」: 絵も名前で当てる・写しになければ宿に聞き直して探す・近い棚から先に・棚の絵を押すと大きく見る）
// 知識の書庫 版5（12-20 ケンジ「宿の中から作品箱にも。入口は知識の書庫に統一して、宿の中でリンクを貼れるように」）: 札に 🖼 作品箱 を足した（宿の道の根 'w:now'）。
//   段の頭が '@作品箱' なら作品箱の棚（書庫で開く {段:['@作品箱',…]} で宿のどこからでも開ける）。音・絵はその場で、動画などはドライブの自分のファイルを開く。
//   宿のサーバーが作品箱を開けていない間は、ドライブで名前を探して開く（IDは持たない）
// 知識の書庫 版4（12-19 ケンジ「声の試しが入ってる書庫のリンク」）: 音（.wav .mp3 .m4a .ogg）はその場で聞ける紙で開く。書庫で開く {棚: true} は棚を開く
// 知識の書庫（版2: 12-19 ケンジ「チャットから書庫の中に飛びたい」: 書庫で開く を聞いて、ページを出してその本を開く。段がなければ 棚の目録（読んだ棚の本の名→段。この端末の しまう）で引き、なければ棚を上から探す（棚は3つずつ同時に、60棚まで。探した棚も目録に入る）。指示書の名前も見る）
// 知識の書庫（版1）2026-12-17 セツナ: 宿の部屋の「📚 知識の書庫」の1行を、自分の塊に分けたもの（宿の部屋.js の頭の決まりのとおり）。
// 札は2つ: 🗄 資料室（保管庫 AIクエスト3 の 資料室 を棚ごとにたどって .md を読む）・📜 指示書（前からの指示書の棚。押すと読める）。
// 読むだけ。道は本館にもうある 知識の書庫 の 木の中・木を読む・木の絵・一覧・読む（v243 の書庫と同じ道。ドライブの ID は持たない。根は名前 'v:資料室'）。
// 本の Markdown は ![[絵]] と ![](道) の絵も出す。絵は「見えるところに来たら」だけ宿に聞く（IntersectionObserver）。
//   宿が小さな絵をくれるなら（木の絵 {小さく:true} → {小さく:true}）先に小さく出して、見えている間に大きい絵へ替える。くれない宿なら1回で終わる。
//   絵は 絵の倉（道具.絵）に置くので、2回目からは宿を呼ばない。本の字と棚の一覧は しまう に写して、先に出してから裏で新しくする。
// 見本（🧪）のときは しまう も 絵の倉 も 見本/ の棚を使う（本物の写しとまぜない）。
土台.塊を登録({ 名前: '知識の書庫', 版: 'v36', 道具: ['席', '画面', '口', '部品', '知らせ', '絵', 'しまう', '鍵', '掲示板', '小窓', '設定', '入力'], 席: 'ページ', 聞く: ['書庫で開く', '書庫を先に', '本をしまった', '書庫の絵を選ぶ'], 出す: ['絵を開く', '作業場を開く', '個別へ渡す', '一緒に直す', '紙を出して', '書きかけを聞く', '作る札を出して'] }, function (道具) {
  var 部 = 道具.部品, 道 = 道具.道, 要 = 部.要, 蔵 = 道具.しまう;
  var 根 = 'v:資料室', 作品箱の印 = '@作品箱';
  // 版5: 段の頭が '@作品箱' なら 作品箱（宿の道の根 'w:now'）。それ以外は資料室
  function 作品か(段) { return Array.isArray(段) && 段[0] === 作品箱の印; }
  // 版24: 形で分けた作品の棚（作品箱のいちばん上のフォルダ。中身は愛莉たちが置く）。名前を変える時はここだけ
  var 形の棚 = [['イラスト', '🎨'], ['動画', '🎞'], ['音', '🔊']];
  function 形の棚の名か(n) { return 形の棚.some(function (f) { return f[0] === n; }); }
  function 形の棚か(段) { return 作品か(段) && 段.length >= 2 && 形の棚の名か(段[1]); }
  // 版24: 🆕 最近 に出す物。資料室は けんじに見せる文の棚、作品箱は 作品（絵・動画・声）の棚（保管庫の地図と同じ分け方）
  var 文の形 = /\.(md|pdf|docx?|xlsx?|xlsm|pptx?|odt|ods|odp)$/i, 隠す名 = /^チャットの控え|頼み文|^[._]/, 隠す棚 = ['チャットの控え', '旧保管庫の記録', '下書き', '試し'];
  function 作品の形か(名) { return /\.(png|jpe?g|webp|gif|avif|mp4|webm|mov|m4v|wav|mp3|m4a|ogg|aac)$/i.test(String(名 || '')); }
  // 版32: 図の棚（門の倉の めくる図）。並びの1つは {名: 題, 種: '図', 図: 図の名, 更新}
  var 図の段 = [作品箱の印, 'めくる図'], 図面 = null, 図 = window.図の本(道具, function () { 索引に図を入れる(); 図が変わった(); });
  function 図の棚か(段) { return 作品か(段) && 段.length === 2 && 段[1] === 図の段[1]; }
  function 図たち() { return 見本か() ? [] : 図.並().map(function (x) { return { x: { 名: String(x.題), 種: '図', 図: x.名, 更新: +x.時 ? new Date(+x.時 + 9 * 36e5).toISOString().slice(0, 16).replace('T', ' ') : '' }, 段: 図の段.slice() }; }); }
  // 版33: チラシの棚。元は 作業場が 資料室/作業場/チラシ/ に置く 品_<名>_<4字>.md と 頁 <名>_<4字>.md。名を変えた・片づけた は そこの 帳.md
  var チラ段 = [作品箱の印, 'チラシ'], チラ元 = ['作業場', 'チラシ'], チラ生 = [], チラ帳 = {}, チラ絵 = null;
  function チラの棚か(段) { return 作品か(段) && 段.length === 2 && 段[1] === チラ段[1]; }
  function 生チラか(段) { return 段.length >= 2 && 段[0] === チラ元[0] && 段[1] === チラ元[1]; }
  function チラを覚える(生, 帳) { if (見本か()) return; if (生) チラ生 = 生.map(function (x) { return { 名: String(x.名), 更新: x.更新 || '' }; }).filter(function (x) { return /_\w{4}\.md$/.test(x.名); }); if (帳) チラ帳 = 帳; 蔵.書く('チラシの棚', { 生: チラ生, 帳: チラ帳 }); }
  (function () { var c = 蔵.読む('チラシの棚', null); if (c && Array.isArray(c.生)) { チラ生 = c.生; チラ帳 = c.帳 || {}; } })();
  function チラたち(片も) { // 片も = 片づけた物も（作業場の棚の「アーカイブ」に出す）
    if (見本か()) return []; var 頁 = {}; チラ生.forEach(function (x) { if (!/^(品|型|絵|直し)_/.test(x.名)) 頁[x.名.slice(-7, -3)] = x; });
    return チラ生.map(function (x) { var m = /^品_(.+)_(\w{4})\.md$/.exec(x.名), p = m && 頁[m[2]], 帳 = m && チラ帳[m[2]] || {}; if (!p || (帳.片 && !片も)) return null; return { x: { 片: !!帳.片 || undefined, 名: 帳.名 || m[1], 種: 'チラシ', 図: m[2], 本: p.名, 更新: p.更新 || x.更新 }, 段: チラ段.slice() }; }).filter(Boolean).sort(新しい順);
  }
  function チラを開く(印) { 道具.掲示板.出す(道具.合図.作業場を開く, { 所: 'チラシ' + (印 ? '/品/' + 印 : '') }); }
  function チラの絵を(窓, y) {
    要('span', 'sk-札の印', 窓, '🪧'); if (!チラ絵) チラ絵 = 後読み係.読む('塊/チラシの小図.js', 'チラシの小図').then(function () { return window.チラシの小図.作る({ 蔵: 蔵, 本: function (名) { return 呼ぶ(道.書庫の本, 宛(チラ元.concat([名]))).then(function (r) { return String(r.文 || ''); }); }, 絵: チラの貼り絵 }); }, function (e) { チラ絵 = null; throw e; });
    チラ絵.then(function (k) { return k.出す({ 印: y.x.図, 本: y.x.本, 更新: y.x.更新 }, function () { return 窓.isConnected; }); }).then(function (u) { if (!u || !窓.isConnected) return; 空に(窓); var im = 要('img', '', 窓); im.alt = ''; im.src = u; im.style.cssText = 'width:100%;height:100%;object-fit:cover;object-position:top'; }, function () { });
  }
  function チラの貼り絵(名) { // 作業場で置いた絵は 字の紙に分けてある。もとからある絵は そのまま
    return 後読み係.読む('塊/作業場の絵.js', '作業場の絵').then(function () { var 具 = window.作業場の絵, m = 具.置き名.exec(名); if (!m) return 宿から絵(チラ元.concat(名.split('/'))).then(function (r) { if (!r.b) throw { わけ: '絵が無い' }; return r.b; });
      var 列 = []; for (var i = 1; i <= +m[2]; i++) 列.push(呼ぶ(道.書庫の本, 宛(チラ元.concat(['絵_' + m[1] + '_' + i + '.md']))).then(function (r) { return 具.紙から(r.文); })); return Promise.all(列).then(function (a) { var t = atob(a.join('')), u = new Uint8Array(t.length); for (var i = 0; i < t.length; i++) u[i] = t.charCodeAt(i); return new Blob([u], { type: 具.名の型[m[3]] }); }); });
  }
  var チラの置き場 = null;
  function チラの棚を描く(わけの字) {
    var 紙 = チラの置き場, 前 = 紙.querySelector('.sk-チラシの棚'); if (前) 前.remove(); var 台 = 要('div', 'sk-チラシの棚', 紙), 並 = チラたち();
    部.ボタン(台, { 絵: '＋', 字: 'チラシを作る', 形: '小', 押す: function () { チラを開く(''); } }).style.margin = '4px 0 10px';
    if (並.length) { var 盤 = 要('div', 'sk-札たち', 台); 並.forEach(function (y) { 新着の札(盤, y, true); }); } else 部.空(台, わけの字 || (見本か() ? '見本の宿には、チラシは入っていないよ' : '読みこみ中…'));
  }
  function チラを読む(新) {
    return 呼ぶ(道.書庫の棚, 宛(チラ元), 新 ? { 新しく: true } : undefined).then(function (r) {
      var 中身 = Array.isArray(r.中) ? r.中 : []; チラを覚える(中身.filter(function (x) { return x.種 === '本'; })); if (!中身.some(function (x) { return x.名 === '帳.md'; })) return チラを覚える(null, {});
      return 呼ぶ(道.書庫の本, 宛(チラ元.concat(['帳.md'])), 新 ? { 新しく: true } : undefined).then(function (b) { var 帳 = {}; String(b.文 || '').split('\n').forEach(function (l) { if (l.charAt(0) !== '{') return; try { var o = JSON.parse(l), m = /^(名|片)\/(.+)$/.exec(o.鍵 || ''); if (m && !o.消) { var k = m[2].slice(-4); 帳[k] = 帳[k] || {}; if (m[1] === '名') 帳[k].名 = o.名; else 帳[k].片 = !!o.片; } } catch (e) { } }); チラを覚える(null, 帳); });
    });
  }
  function チラの棚を読む(新) {
    if (見本か()) return; var 自分 = 世, 前 = JSON.stringify(チラたち());
    チラを読む(新).then(function () { return ''; }, function (e) { return e && e.無 ? '' : '棚を読めなかったよ。🔄 でもう一度ね'; }).then(function (字) { 索引に図を入れる(); if (世 === 自分 && (JSON.stringify(チラたち()) !== 前 || !チラたち().length)) チラの棚を描く(字 || 'まだ無いよ。作業場で作ると、ここに並ぶよ'); });
  }
  function 題で図(名) { var k = 形(名); return 図たち().filter(function (y) { return 形(y.x.名) === k; })[0] || null; }
  function 新しい順(p, q) { return String(q.x.更新 || '').localeCompare(String(p.x.更新 || '')); }
  function 図が変わった() { if (顔 === '棚' && 図の棚か(今の段)) 図の棚を描く(); else { 表紙の時 = 0; if (顔 === '最近' && 表紙を読む && !中.scrollTop) { 表紙の時 = Date.now(); 表紙を読む.読む(); } } }
  function 見る物か(y) {
    if (y.x.種 === '図' || y.x.種 === 'チラシ') return true; if (生チラか(y.段 || [])) return false; // 版33: チラシの元の紙は 出さない（棚の札だけ）
    var 名 = String(y.x.名 || ''), 段 = y.段 || [];
    if (隠す名.test(名) || 段.some(function (s) { return 隠す棚.indexOf(s) >= 0; })) return false;
    return 作品か(段) ? 作品の形か(名) || /\.(pdf|docx?|xlsx?|pptx?)$/i.test(名) : 文の形.test(名) || 作品の形か(名);
  }
  function 宛(全道, 足す) { var o = 作品か(全道) ? { 根: 'w:now', 道: 全道.slice(1) } : { 根: 根, 道: 全道 }; if (足す) for (var k in 足す) o[k] = 足す[k]; return o; }
  function ドライブで探す(名) { var n = String(名 || '').replace(/\.[A-Za-z0-9]{2,5}$/, ''); if (!道具.小窓.外で開く('https://drive.google.com/drive/search?q=' + encodeURIComponent('title:"' + n + '"'))) 道具.知らせ.出す('ドライブで「' + n + '」を探してね'); }
  // 近道（棚の名前の道すじだけ。ID は持たない）。⭐ で足したものは この端末の しまう に
  var 決まりの近道 = []; // 近道は ☆ でこの端末にだけ覚える（フォルダの名前を公開のファイルに書かない）
  // 作ったもののページ（版23）: [絵, 名前, リンク]。足すときは1行足す
  var 作ったもの = [
    ['🌿', '福祉の事務を軽くする', 'https://claude.ai/artifact/PaHfcqfBH5YSWfwTuioRSj'],
    ['🏮', '冒険者の宿', 'https://claude.ai/artifact/HAeomnzEyTXb24Z5ecq3wr'],
    ['📖', 'レシピ帳', 'https://claude.ai/artifact/VEUwHQB6TnDyB3PpJWA6FZ'],
    ['💯', '100の目標リスト', 'https://claude.ai/artifact/7nEfN77rrX8Dh1eaNNpQgK'],
    ['📷', '写真の日記', 'https://claude.ai/artifact/3YtGYwzRhnTJMYcHEzwZea'],
    ['🔎', 'ファイル探し', 'https://claude.ai/artifact/Ruaejacjr9q982EAfcjhFu']
  ];
  function 作ったものを置く(親) {
    部.見出し(親, '作ったもののページ'); var 一 = 部.一覧(親); 一.setAttribute('data-作ったもの', '');
    作ったもの.forEach(function (x) { 部.行(一, { 絵: x[0], 題: x[1], 横: '↗', 押す: function () { if (!道具.小窓.外で開く(x[2])) 道具.知らせ.出す('開けなかったよ。もう一度押してね'); } }); });
  }
  // 版24: 根々（作品箱の棚の段の並び）の下の紙を全部、新しい順に。棚は 宿に聞いて奥へたどり（40棚まで・4つずつ）、たどれなかった所は門の索引で足す。
  //   中の棚の分け方（画風など）は見る側に出さないので、ここで平らにする。全部読めなければ null
  function 作品を集める(根々, 新) {
    var 出 = [], 見た = {}, 待ち = 根々.map(function (b) { return b.slice(); }), 読んだ = 0, 届いた = 0, 上限 = 40;
    function 足す(y) { var k = y.段.concat([y.x.名]).join('/'); if (見た[k] || /^[._]/.test(y.x.名) || !y.x.更新) return; 見た[k] = true; 出.push(y); }
    function 一つ() {
      if (!待ち.length || 読んだ >= 上限) return Promise.resolve(); var 段 = 待ち.shift(); 読んだ++;
      return ((!新 && 先の棚[棚の鍵(段)]) || 呼ぶ(道.書庫の棚, 宛(段), 新 ? { 新しく: true } : undefined)).then(function (r) {
        届いた++; (Array.isArray(r.中) ? r.中 : []).forEach(function (x) { if (x.種 === '棚') { if (!/^[._]/.test(x.名)) 待ち.push(段.concat([x.名])); } else 足す({ x: { 名: x.名, 種: x.種, 更新: x.更新, 網: x.網 }, 段: 段 }); });
      }, function () { }).then(一つ);
    }
    function 下か(段) { return 根々.some(function (b) { return 段.length >= b.length && b.every(function (x, i) { return 段[i] === x; }); }); }
    var 奥 = 見本か() ? Promise.resolve([]) : 索引を読む().then(function (ix) { return (ix || []).filter(function (x) { return x.種 !== '棚' && 下か(x.段); }); }, function () { return []; });
    return Promise.all([一つ(), 一つ(), 一つ(), 一つ(), 奥]).then(function (a) {
      a[4].forEach(function (x) { 足す({ x: { 名: x.名, 種: x.種 === '本' ? '本' : '物', 更新: x.更新 }, 段: x.段 }); });
      if (!届いた && !a[4].length) return null;
      return 出.sort(function (p, q) { return String(q.x.更新).localeCompare(String(p.x.更新)); });
    });
  }
  // 版24: 形の棚の中 = 写真の一覧（Google フォトの形）。日付で区切って新しい順。はじめに60枚、下へ巻くと60枚ずつ足す
  function 日の字(更新) { var m = /^(\d{4})-(\d\d)-(\d\d)/.exec(String(更新 || '')); if (!m) return '日付なし'; var d = new Date(+m[1], +m[2] - 1, +m[3]), 今 = new Date(Date.now() + 9 * 36e5), 今日 = 今.toISOString().slice(0, 10), 昨 = new Date(Date.now() + 9 * 36e5 - 864e5).toISOString().slice(0, 10), k = m[1] + '-' + m[2] + '-' + m[3]; if (k === 今日) return '今日'; if (k === 昨) return '昨日'; return (m[1] !== 今日.slice(0, 4) ? m[1] + '年' : '') + (+m[2]) + '月' + (+m[3]) + '日（' + '日月火水木金土'[d.getDay()] + '）'; }
  function 写真の一覧(親, 段) {
    var 箱 = 要('div', 'sk-写真の一覧', 親), 自分 = 世, 鍵 = 棚() + '写真の一覧/' + 段.slice(1).join('/'), 描いた = '', 前 = 蔵.読む(鍵, null);
    function 描く(並) {
      var 字 = JSON.stringify(並); if (世 !== 自分 || 字 === 描いた) return; 描いた = 字; 空に(箱);
      if (!並.length) { 部.空(箱, 'まだ何も入っていないよ。愛莉たちが作った物は、ここに入るよ'); return; }
      要('p', 'sk-注 sk-写真の数', 箱, 並.length + (並.length >= 600 ? 'こ以上' : 'こ') + '・新しい順');
      var 媒 = 並.filter(function (y) { return 絵か(y.x.名) || 動画か(y.x.名); }), 見る並 = 媒.map(function (y) { return { 段: y.段, 名: y.x.名 }; });
      var 出した = 0, 今の日 = '', 盤 = null, 下 = 要('div', 'sk-写真の下', 箱), 針 = null;
      function 次() {
        並.slice(出した, 出した + 60).forEach(function (y) {
          var 日 = 日の字(y.x.更新); if (日 !== 今の日) { 今の日 = 日; 箱.insertBefore(要('h4', 'sk-写真の日', 箱, 日), 下); 盤 = 要('div', 'sk-写真', 箱); 箱.insertBefore(盤, 下); }
          var c = 要('button', 'sk-写真の1', 盤), 名 = y.x.名, i = 媒.indexOf(y); c.type = 'button'; c.setAttribute('data-名', 名); c.setAttribute('aria-label', 名.replace(/\.[A-Za-z0-9]{2,5}$/, '')); c.title = 名; 選べる(c, y.段, 名);
          if (絵か(名) || 動画か(名)) { var e = 絵の札(c, 名, y.段); e.onclick = null; e.__小だけ = true; e.__版 = y.x.更新; }
          else 要('span', 'sk-写真の印', c, 音か(名) ? '🔊' : '📎');
          if (!絵か(名)) 要('span', 'sk-写真の名', c, 名.replace(/\.[A-Za-z0-9]{2,5}$/, ''));
          c.onclick = i >= 0 ? function () { 並べて見る(見る並, i); } : 音か(名) ? function () { 音を開く(y.段, 名); } : function () { 外の紙(y.x, y.段); };
        });
        出した = Math.min(並.length, 出した + 60);
        if (出した >= 並.length && 針) { try { 針.disconnect(); } catch (e) { } 下.remove(); }
      }
      次();
      if (出した < 並.length) { 下.textContent = 'もっと下へ…'; try { 針 = new IntersectionObserver(function (a) { if (a.some(function (x) { return x.isIntersecting; }) && 世 === 自分) 次(); }, { root: 中, rootMargin: '400px 0px' }); 針.observe(下); } catch (e) { var b = 部.ボタン(下, { 字: 'もっと見る', 形: '小', 押す: function () { 次(); } }); } }
      else 下.remove();
    }
    if (Array.isArray(前)) 描く(前); else 要('p', 'sk-注', 箱, '読んでいるよ…');
    function 取る(新) {
      // 版25: はじめて開く時は、門の索引（1回で届く）の分を先に並べる。棚をたどり終えたら そちらに替える
      if (!Array.isArray(前) && !新 && !見本か()) 索引を読む().then(function (ix) {
        if (世 !== 自分 || Array.isArray(前)) return; var 見た = {};
        var 並 = (ix || []).filter(function (x) { var k = x.段.concat([x.名]).join('/'); if (x.種 === '棚' || !x.更新 || /^[._]/.test(x.名) || 見た[k] || x.段.length < 段.length || !段.every(function (s, i) { return x.段[i] === s; })) return false; 見た[k] = 1; return true; })
          .map(function (x) { return { x: { 名: x.名, 種: x.種 === '本' ? '本' : '物', 更新: x.更新 }, 段: x.段 }; }).sort(function (p, q) { return String(q.x.更新).localeCompare(String(p.x.更新)); });
        if (並.length && !Array.isArray(前)) 描く(並.slice(0, 600));
      }, function () { });
      作品を集める([段], 新).then(function (並) {
        if (世 !== 自分) return;
        if (!並) { if (!Array.isArray(前) && !描いた) { 空に(箱); 要('p', 'sk-注', 箱, '読めなかったよ。🔄 でもう一度ね'); } return; }
        並 = 並.slice(0, 600); 蔵.書く(鍵, 並); 前 = 並; 描く(並);
      });
    }
    取る(false); return 取る;
  }
  // 版24: 作品箱の表紙 = 形の棚（イラスト・動画・音） → 新着の作品（形の棚の奥まで） → 作ったもののページ → 作品ごとの棚
  function 作品箱の表紙(親) {
    部.見出し(親, '形で分けた棚'); var 盤 = 部.タイルたち(親); 盤.setAttribute('data-形の棚', '');
    形の棚.forEach(function (f) { var 段 = [作品箱の印, f[0]]; 触れたら棚(部.タイル(盤, { 絵: f[1], 字: f[0], 押す: function () { 棚を開く(段); } }), 段); });
    部.タイル(盤, { 絵: '🪧', 字: チラ段[1], 押す: function () { 棚を開く(チラ段.slice()); } }); // 版33
    部.タイル(盤, { 絵: '📐', 字: 図の段[1], 押す: function () { 棚を開く(図の段.slice()); } }); // 版32
    var 読み直す = 作品の新着(親, []);
    作ったものを置く(親);
    部.見出し(親, '作品ごとの棚');
    return 読み直す;
  }
  // 版24: 新着の作品。基 = [] なら 形の棚 3つぜんぶ、[@作品箱, 画像, …] ならその棚の下ぜんぶ。直下は棚を聞き、奥は門の索引から。新しい順
  function 作品の新着(親, 基) {
    部.見出し(親, 基.length ? '新着' : '新着の作品');
    var 箱 = 要('div', 'sk-作品の新着', 親), 自分 = 世, 鍵 = 棚() + '作品の新着/' + (基.length ? 基.slice(1).join('/') : '*'), 描いた = '';
    var 根々 = 基.length ? [基] : 形の棚.map(function (f) { return [作品箱の印, f[0]]; });
    function 描く(並) {
      var 字 = JSON.stringify(並); if (世 !== 自分 || 字 === 描いた) return; 描いた = 字; 空に(箱);
      if (!並.length) { 部.空(箱, 基.length ? 'まだ何も入っていないよ。愛莉たちが作った物は、ここに入るよ' : 'まだ作品は入っていないよ'); return; }
      var 媒 = 並.filter(function (y) { return 絵か(y.x.名) || 動画か(y.x.名); }), 見る並 = 媒.map(function (y) { return { 段: y.段, 名: y.x.名 }; });
      var 盤 = 要('div', 'sk-札たち', 箱), 初 = 中.clientWidth >= 600 ? 12 : 8;
      function 足す(a) { a.forEach(function (y) { var c = 新着の札(盤, y), i = 媒.indexOf(y); if (i >= 0) c.onclick = function () { 並べて見る(見る並, i); }; }); }
      足す(並.slice(0, 初));
      if (並.length > 初) { var も = 部.ボタン(箱, { 字: 'もっと見る（あと ' + (並.length - 初) + '）', 形: '小', 押す: function () { も.remove(); 足す(並.slice(初)); } }); も.classList.add('sk-もっと'); }
    }
    var 前 = 蔵.読む(鍵, null); if (Array.isArray(前)) 描く(前); else 要('p', 'sk-注', 箱, '読んでいるよ…');
    function 取る(新) {
    作品を集める(根々, 新).then(function (並) {
      if (世 !== 自分) return;
      if (!並) { if (!Array.isArray(前)) { 空に(箱); 要('p', 'sk-注', 箱, '読めなかったよ。🔄 でもう一度ね'); } return; }
      if (!基.length) 並 = 並.concat(図たち(), チラたち()).sort(新しい順); 並 = 並.slice(0, 120); 蔵.書く(鍵, 並); 前 = 並; 描く(並);
    });
    }
    取る(false); return 取る;
  }
  var 世 = 0, 顔 = '', 今の段 = null, 見本だった = null, 幕 = null;

  var 箱 = 道具.席.ページ({ 名前: '知識の書庫', 絵: '📚', 見えた: 見えた, 隠れた: function () { 幕を閉じる(); 選び終える(); }, 初めへ: 初めへ, 場所: { 今: function () { return JSON.stringify(居所) + (本面 && 本面.目次か() ? '#目次' : 図面 && 図面.所() ? '#' + 図面.所() : ''); }, 親: function (k) { var m = /^(\["図",.*\])#(\d[\d-]*)$/.exec(k); return m ? m[1] + (/-/.test(m[2]) ? ('#' + m[2].replace(/-\d+$/, '')).replace(/^#0$/, '') : '') : null; }, へ: function (k) {
    var 図へ = /^(\["図",.*\])(?:#(\d[\d-]*))?$/.exec(k || ''); if (図へ) { if (図面 && 図へ[1] === JSON.stringify(居所)) 図面.へ(図へ[2]); else 居所へ(図へ[1], 図へ[2]); return; } // 版32: # の後ろ = 図の中のどの紙か
    var 元 = String(k || '').replace(/#目次$/, ''); if (本面 && 元 === JSON.stringify(居所)) 本面.目次(元 !== k); else 居所へ(元); } } });
  // 歩み（戻る・進む。順は土台が覚える）: いま開いている棚・本と、そこへ行く口
  var 居所 = ['最近'];
  function 札の印(名) { Array.prototype.forEach.call(札.帯.children, function (b) { if (b.textContent.indexOf(名) >= 0) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); }); }
  function 居所へ(k, 図の所) {
    var a = []; try { a = JSON.parse(k) || []; } catch (e) { }
    var 札名 = a[0] === '図' ? (a[2] ? '最近' : '作品箱') : a[0] === '最近' ? '最近' : a[0] === '指示書' || (a[0] === '本' && a[1].指示書) ? '指示書' : a[0] === '本' && a[1].表紙 ? '最近' : a[0] === '検索' ? '' : 作品か((a[0] === '本' ? a[1].段 : a[1]) || []) ? '作品箱' : '資料室';
    if (札名) 札の印(札名);
    if (a[0] === '棚') 棚を開く(a[1]); else if (a[0] === '図') 図を開く(a[1], !!a[2], 図の所); else if (a[0] === '本') 本を開く(a[1], true); else if (a[0] === '指示書') 指示書を描く(); else if (a[0] === '検索') 検索の顔(''); else if (a[0] === '音') 音を開く(a[1], a[2]); else if (a[0] === 'ほか') 開けない顔(a[1], a[2]); else 最近を描く(true);
  }
  // 版12（12-23 けんじ「資料室もね。ホームに戻るてきなかんじ」）: 下の「書庫」= 初めの全体（🆕 最近）。棚の奥・本・しぼりこみ・検索から1回で。次に 資料室・作品箱 を押した時も いちばん上の棚から
  function 初めへ() { 今の段 = null; 蔵.書く(棚() + '今の段', []); if (顔 !== '最近') 札.選ぶ('最近'); else 見えた(); return 中; }
  箱.classList.add('yb', 'sk');
  部.様子(箱, '読む・新しく作る・いっしょに直す');
  var 札 = 部.札たち(箱, [{ 名: '最近', 絵: '🆕' }, { 名: '資料室', 絵: '🗄' }, { 名: '作品箱', 絵: '🖼' }, { 名: '指示書', 絵: '📜' }], function (n) { 蔵.書く('札', n); if (n === '指示書') { 指示書を描く(); return; } if (n === '最近') { 最近を描く(); return; } var 前 = 今の段 || 蔵.読む(棚() + '今の段', []) || []; if (n === '作品箱') 棚を開く(作品か(前) ? 前 : [作品箱の印]); else 棚を開く(作品か(前) ? [] : 前); });
  var 上 = 部.帯(箱), 中 = 部.中(箱);

  // ---- 版29: 長押しでまとめて選ぶ → 場所で渡す
  var 選 = null, 選の上限 = 12, 直前 = null, 選帯 = 要('div', 'sk-選び帯', 箱); 選帯.hidden = true; 選帯.setAttribute('data-払いなし', '');
  function 選の番(段, 名) { var k = 段.concat([名]).join('/'); for (var i = 0; i < 選.並.length; i++) if (選.並[i].段.concat([選.並[i].名]).join('/') === k) return i; return -1; }
  function 選べる(c, 段, 名) {
    if (!絵か(名)) return c; c.__絵 = { 段: 段.slice(), 名: String(名) }; c.setAttribute('data-選べる', '');
    部.長押し(c, function () { 直前 = c; if (!選) 選び始める(''); if (選の番(c.__絵.段, c.__絵.名) < 0) 選びを替える(c); if (navigator.vibrate) try { navigator.vibrate(12); } catch (e) { } });
    if (選) 印を塗る(c); return c;
  }
  function 印を塗る(c) { var i = 選 ? 選の番(c.__絵.段, c.__絵.名) : -1; if (i >= 0) c.setAttribute('data-選', i + 1); else c.removeAttribute('data-選'); if (選) c.setAttribute('aria-pressed', i >= 0 ? 'true' : 'false'); else c.removeAttribute('aria-pressed'); }
  function 選びを塗る() { 箱.toggleAttribute('data-選び中', !!選); Array.prototype.forEach.call(中.querySelectorAll('[data-選べる]'), 印を塗る); 選帯を描く(); }
  function 選び始める(宛) { 選 = { 並: [], 宛: 宛 || '' }; 選びを塗る(); }
  function 選び終える() { if (!選) return; 選 = null; 直前 = null; 選びを塗る(); }
  function 選びを替える(c) {
    var i = 選の番(c.__絵.段, c.__絵.名); if (i >= 0) 選.並.splice(i, 1); else if (選.並.length >= 選の上限) { 道具.知らせ.出す('1回に' + 選の上限 + '枚までだよ'); return; } else 選.並.push(c.__絵);
    if (!選.並.length && !選.宛) { 選び終える(); return; } 選びを塗る();
  }
  function 選帯を描く() {
    空に(選帯); 選帯.hidden = !選; if (!選) return; var n = 選.並.length;
    部.ボタン(選帯, { 絵: '✕', 形: '丸', 題: '選ぶのをやめる', 押す: 選び終える }); 要('span', 'sk-選びの数', 選帯, n ? n + '枚' : '渡す絵を押してね');
    [['チャット', '💬', 'チャットへ'], ['作業場', '❄️', '作業場へ'], ['絵', '🎨', '参考にして描く']].forEach(function (x) { if (選.宛 && 選.宛 !== x[0]) return; var b = 部.ボタン(選帯, { 絵: x[1], 字: x[2], 押す: function () { 渡す(x[0]); } }); b.disabled = !n || (x[0] === '絵' && n > 4); b.setAttribute('data-渡す', x[0]); });
  }
  function 渡す(宛) {
    if (!選 || !選.並.length) return; var 並 = 選.並.slice(); if (宛 === '絵') return 絵へ(並); 選び終える(); 道具.入力.絵を指す(宛, 並);
    if (宛 === '作業場') { 道具.画面.確認をやめる(); 道具.掲示板.出す(道具.合図.作業場を開く, { 絵: true }); 道具.知らせ.出す('❄️ ' + 並.length + '枚を 頼む欄に付けたよ'); } else 道具.掲示板.出す(道具.合図.個別へ渡す, { 絵: 並.length }); // だれの欄に付けるかは チャットが決める
  }
  function 絵へ(並) { // 12-28: 「絵」の参考に。こちらは場所でなく 絵の中身を渡す（4枚まで）
    道具.知らせ.出す('🎨 絵を用意しているよ…'); Promise.all(並.map(function (x) { return 絵を持つ(x.段, x.名); })).then(function (列) { var 所々 = 並.map(function (x) { return x.段.concat([x.名]).join('/'); }).filter(function (_, i) { return 列[i]; }); 列 = 列.filter(Boolean); if (!列.length) throw 0; 選び終える(); 道具.掲示板.出す(道具.合図.絵を開く, { 所: '描く', 参考: 列, 出どころ: 所々 }); }).then(null, function () { 道具.知らせ.出す('絵を読めなかったよ。少し待って もう一度ね'); });
  }
  // 選んでいる間は、絵を押しても開かずに 選ぶ・外す（長押しした指を離した分は数えない）
  中.addEventListener('pointerdown', function () { 直前 = null; }, true);
  中.addEventListener('click', function (e) {
    if (!選) return; var c = e.target.closest && e.target.closest('[data-選べる]'), 絵でない = !c && e.target.closest && e.target.closest('.sk-写真の1,.sk-札'); if (!c && !絵でない) return;
    e.preventDefault(); e.stopPropagation(); if (!c) { 道具.知らせ.出す('渡せるのは絵だけだよ'); return; } if (直前 === c) { 直前 = null; return; } 選びを替える(c);
  }, true);
  道具.掲示板.聞く(道具.合図.書庫の絵を選ぶ, function (d) { 道具.画面.板から開く('知識の書庫', 640); 棚を開く([作品箱の印, 'イラスト']); 選び始める(d && (d.宛 === '作業場' || d.宛 === '絵') ? d.宛 : 'チャット'); });

  // ---- 小さな道具
  function 空に(e) { while (e.firstChild) e.removeChild(e.firstChild); }
  function 見本か() { try { return !!道具.鍵.見本か(); } catch (e) { return false; } }
  function 棚() { return 見本か() ? '見本/' : ''; }
  function わけ(e) { return String(e && (e.わけ || e.message || e.err) || e || 'つながらない').slice(0, 60); }
  function 呼ぶ(d道, データ, o) { return 道具.口.呼ぶ(d道, データ || {}, o).then(function (r) { if (!r || r.無 || r.まちがい || r.err || わけだけ(r)) throw (r || { わけ: '返事が空' }); return r; }); }
  function わけだけ(r) { return !!r.わけ && Object.keys(r).every(function (k) { return k === 'わけ' || k === '混雑'; }); } // 宿まで届かなかった返事を「この棚は空」と見せない（12-23）
  function 顔替え(名) { 世++; 顔 = 名; 本面をしまう(); if (図面) { 図面.片づける(); 図面 = null; 箱.removeAttribute('data-形'); } 幕を閉じる(); 空に(上); 空に(中); 中.scrollTop = 0; 見張りを作る(); 箱.setAttribute('data-顔', 名); return 要('div', 'sk-紙', 中); }
  function 時(t) { return String(t || '').slice(5, 16).replace('-', '/'); }
  function 並べ(a, b) { return String(a.名).localeCompare(String(b.名), 'ja', { numeric: true }); }

  // ---- 🗄 資料室の棚（段 = 資料室の下の棚の名前の並び）
  function 近道() { var x = 蔵.読む(棚() + '近道', null); return Array.isArray(x) ? x : 決まりの近道; }
  function 近道か(段) { var k = 段.join('/'); return 近道().some(function (x) { return x.段.join('/') === k; }); }
  function 星(段) {
    var 今 = 近道(), k = 段.join('/');
    蔵.書く(棚() + '近道', 近道か(段) ? 今.filter(function (x) { return x.段.join('/') !== k; }) : 今.concat([{ 名: '⭐ ' + 段[段.length - 1], 段: 段 }]));
    棚を開く(段);
  }
  // 版22（12-24 けんじ「書庫とかいろいろ、読み込みをとにかく極力早く」）: 棚の札に指が触れた時に聞きはじめ、押したらその返事をそのまま使う（指を離すまでの分だけ早い）。
  //   門へ行く回数は増やさない: 前に開いた棚（写しがすぐ出る）は先に聞かない。巻くために触れただけの分は 写しにしまうので、次に開く時は聞かずに出る
  var 先の棚 = {};
  function 棚の鍵(段) { return '写し/' + 棚() + '棚/' + 段.join('/'); }
  function 棚を先に(段) {
    var k = 棚の鍵(段); if (先の棚[k] || 蔵.読む(k, null)) return;
    var p = 先の棚[k] = 呼ぶ(道.書庫の棚, 宛(段)); function 済() { delete 先の棚[k]; }
    p.then(function (r) { if (r && Array.isArray(r.中) && JSON.stringify(r).length < 150000 && !蔵.読む(k, null)) 蔵.書く(k, { 時: Date.now(), d: r, 版: r.版 || '' }); }).then(済, 済);
  }
  function 触れたら棚(e, 段) { e.addEventListener('pointerdown', function () { 棚を先に(段); }, { passive: true }); }
  function 棚を開く(段) {
    var 紙 = 顔替え('棚'); 居所 = ['棚', 段]; 今の段 = 段; 蔵.書く(棚() + '今の段', 段);
    var 作 = 作品か(段), 見段 = 作 ? 段.slice(1) : 段, 頭 = 作 ? [作品箱の印] : []; 札の印(作 ? '作品箱' : '資料室'); // 版32: 話のリンクや メニューから 棚へ来た時も、上の札を合わせる
    if (見段.length) 部.ボタン(上, { 字: 'もどる', 絵: '⬆', 形: '戻る', 押す: function () { 棚を開く(段.slice(0, -1)); } });
    var 読 = null, 新着を読み直す = null;
    部.ボタン(上, { 絵: '🔄', 形: '丸', 題: '読み直す', 押す: function () { if (読) 読.読む(true); if (新着を読み直す) 新着を読み直す(true); } });
    if (見段.length) 部.ボタン(上, { 絵: 近道か(段) ? '★' : '☆', 形: '丸', 題: '近道に置く・外す', 押す: function () { 星(段); } });
    部.ボタン(上, { 絵: '🔍', 形: '丸', 題: '書庫の中を名前で探す', 押す: function () { 検索の顔(''); } });
    if (作 && !図の棚か(段) && !チラの棚か(段)) 部.ボタン(上, { 絵: '☁', 形: '丸', 題: 'ドライブで開く', 押す: function () { ドライブで探す(見段.length ? 見段[見段.length - 1] : '作品箱'); } });
    var 道すじ = 要('div', 'sk-道', 紙);
    [作 ? '作品箱' : '資料室'].concat(見段).forEach(function (n, i) { var b = 要('button', '', 道すじ, (i ? '› ' : 作 ? '🖼 ' : '🗄 ') + n); b.type = 'button'; b.onclick = function () { 棚を開く(頭.concat(見段.slice(0, i))); }; });
    if (図の棚か(段)) { 図の置き場 = 紙; 図の棚を描く(); 読 = { 読む: 図の棚を読む }; 図の棚を読む(); return; } // 版32
    if (チラの棚か(段)) { チラの置き場 = 紙; チラの棚を描く(); 読 = { 読む: チラの棚を読む }; チラの棚を読む(); return; } // 版33
    if (!段.length) {
      var 近 = 要('div', 'sk-近道', 紙);
      近道().forEach(function (x) { var b = 部.ボタン(近, { 字: x.名, 形: '小', 押す: function () { 棚を開く(x.段.slice()); } }); b.title = x.段.join(' / '); });
    }
    if (作 && !見段.length) 新着を読み直す = 作品箱の表紙(紙);
    else if (形の棚か(段)) 新着を読み直す = 写真の一覧(紙, 段); // 版24: 形の棚の中は 写真の一覧（中の細かい棚は見せない）
    var 絞り = 要('input', 'sk-絞り', 紙); 絞り.type = 'search'; 絞り.placeholder = '名前でしぼる'; 絞り.hidden = true;
    読 = 部.読みこみ(紙, function (前の版) { return (先の棚[棚の鍵(段)] || 呼ぶ(道.書庫の棚, 宛(段, 前の版 ? { 版: 前の版 } : null))).catch(function (e) { if (作) throw { わけ: '作品箱はまだ宿のサーバーが開けていないよ。☁ でドライブから見てね（' + わけ(e) + '）' }; throw e; }); }, function (親, r) {
      var 並 = Array.isArray(r.中) ? r.中 : [];
      目録に入れる(段, 並);
      if (作 && !見段.length) 並 = 並.filter(function (x) { return !(x.種 === '棚' && 形の棚の名か(x.名)); }); // 版24: 形の棚は上のタイルに出した
      if (形の棚か(段)) return; // 版24: 中の棚と紙は、上の写真の一覧に平らにして出した
      if (!並.length) { 部.空(親, 'この棚は空だよ'); return; }
      var 一 = 部.一覧(親), 行々 = [];
      並.filter(function (x) { return x.種 === '棚'; }).sort(並べ).concat(並.filter(function (x) { return x.種 !== '棚'; }).sort(並べ)).forEach(function (x) {
        var 本か = x.種 === '本';
        var 行 = 部.行(一, { 絵: x.種 === '棚' ? '📁' : 本か ? '📄' : 絵か(x.名) ? '🖼' : 音か(x.名) ? '🔊' : /\.(mp4|webm|mov|m4v)$/i.test(x.名) ? '🎞' : '・', 題: 本か ? String(x.名).replace(/\.md$/i, '') : x.名, 横: 時(x.更新), 押す: x.種 === '棚' ? function () { 棚を開く(段.concat([x.名])); } : 本か ? function () { 本を開く({ 段: 段, 名: x.名 }); } : 絵か(x.名) ? function () { 絵を開く(段, x.名); } : 音か(x.名) ? function () { 音を開く(段, x.名); } : function () { 外の紙(x, 段); } });
        行.setAttribute('data-名', x.名); 行々.push(行); 選べる(行, 段, x.名);
        if (x.種 === '棚') 触れたら棚(行, 段.concat([x.名]));
        if (本か) 行.addEventListener('pointerdown', function () { 先に読む(段, x.名); }, { passive: true });
      });
      // 版7: 棚を開いたら、新しい本から6冊まで裏で先に読んでおく（押したときはもう手元にある）。版22: 1冊ずつ待たずに2冊ずつ（数は同じ）
      var 先々 = 並.filter(function (x) { return x.種 === '本' && !蔵.読む(本の鍵(段, x.名), null); }).sort(function (a, b) { return String(b.更新 || '').localeCompare(String(a.更新 || '')); }).slice(0, 6);
      function 次の本() { var x = 先々.shift(); return x ? 蔵.奥を読む(本の鍵(段, x.名)).then(function (w) { return 奥で足りる(w, x.更新) ? null : 先に読む(段, x.名); }).then(次の本) : null; }
      次の本(); 次の本();
      if (r.多い) 要('p', 'sk-注', 親, 'この棚は多いので、宿が途中まで返したよ');
      絞り.hidden = 行々.length < 15;
      絞り.onfocus = function () { 部.さがす用意(絞り.oninput); }; 絞り.oninput = function () { var q = 絞り.value.trim(), 残る = q ? 部.さがす(q, 行々, function (e) { return e.getAttribute('data-名'); }).map(function (r) { return r.x; }) : 行々; 行々.forEach(function (e) { e.hidden = 残る.indexOf(e) < 0; }); };
      絞り.oninput();
    }, { 写し: { しまう: 蔵, 名: function () { return 棚() + '棚/' + 段.join('/'); } } });
    読.読む();
  }

  // ---- 版32: 📐 めくる図 の棚と、1枚を開いた所
  var 図の置き場 = null;
  function 図の棚を描く(わけの字) {
    var 紙 = 図の置き場, 前 = 紙.querySelector('.sk-図の棚'); if (前) 前.remove(); var 台 = 要('div', 'sk-図の棚', 紙), 並 = 図たち();
    if (並.length) { var 盤 = 要('div', 'sk-札たち', 台); 並.forEach(function (y) { 新着の札(盤, y, true); }); } else 部.空(台, わけの字 || (見本か() ? '見本の宿には、図は入っていないよ' : '読みこみ中…'));
  }
  function 図の棚を読む() {
    if (見本か()) return; var 自分 = 世;
    図.新しく(true).then(function () { return 'まだ図が届いていないよ'; }, function () { return '図の棚を読めなかったよ。🔄 でもう一度ね'; }).then(function (字) { if (世 === 自分 && !図.並().length) 図の棚を描く(字); });
  }
  function 図を開く(名, 表紙, 所) {
    var x = 図.引く(名), 紙 = 顔替え('図'); 居所 = ['図', 名].concat(表紙 ? [1] : []); 箱.setAttribute('data-形', '図');
    部.ボタン(上, { 字: 'もどる', 絵: '📚', 形: '戻る', 押す: function () { if (表紙) 最近を描く(true); else 棚を開く(図の段.slice()); } }); 部.様子(上, x ? '📐 ' + x.題 : '');
    var 言葉 = null; 図面 = 図.出す(紙, 名, { 所: 所, 言う: function (字, もう一度) { if (言葉) { 言葉.remove(); 言葉 = null; } if (!字) return; 言葉 = 要('div', '', 紙); 部.空(言葉, 字); if (もう一度) 部.ボタン(言葉, { 字: 'もう一度', 絵: '🔄', 形: '小', 押す: もう一度 }); } });
  }

  // ---- 🆕 最近 = 表紙（版14。前は版8の行の一覧）
  var しまった本 = [], 書きかけの箱 = null, 表紙を読む = null, 表紙の時 = 0, 表紙の上 = 0; // カードから開いた本・絵の「もどる」で、同じ所へ帰る
  function 最近を描く(同じ所へ) {
    var 帰る所 = 同じ所へ === true ? 表紙の上 : 0, 紙 = 顔替え('最近', 居所 = ['最近']), 広 = 中.clientWidth >= 600;
    var 作るボ = 部.ボタン(上, { 字: '新しく作る', 絵: '＋', 押す: 新しく作る }); 作るボ.classList.add('sk-作る');
    部.ボタン(上, { 絵: '🔍', 形: '丸', 題: '書庫の中を名前で探す', 押す: function () { 検索の顔(''); } });
    部.ボタン(上, { 絵: '🔄', 形: '丸', 題: '読み直す', 押す: function () { 読.読む(true); } });
    書きかけの箱 = 要('div', '', 紙); 書きかけを描く();
    var 読 = 部.読みこみ(紙, function () {
      function 一つ(段) { return 呼ぶ(道.書庫の棚, 宛(段)).then(function (r) { 目録に入れる(段, r.中); return (Array.isArray(r.中) ? r.中 : []).map(function (x) { return { x: { 名: x.名, 種: x.種, 更新: x.更新, 網: x.網 }, 段: 段 }; }); }, function (e) { だめ.push(e); return []; }); }
      var だめ = [];
      return Promise.all([一つ([作品箱の印]), 一つ([]), 奥の新着()]).then(function (a) {
        if (だめ.length === 2 && !a[2].length && !図たち().length) throw だめ[1];
        var 見た = {}, 並 = しまった本.concat(図たち(), チラたち(), a[0], a[1], a[2]).filter(function (y) { var k = y.段.concat([y.x.名]).join('/'); if (y.x.種 === '棚' || !y.x.更新 || 見た[k]) return false; return 見た[k] = true; });
        並.sort(function (p, q) { return String(q.x.更新).localeCompare(String(p.x.更新)); });
        var 見 = 並.filter(見る物か), 隠 = 並.filter(function (y) { return !見る物か(y); }); // 版24: けんじが見なくていい物は隠す（消さない）
        return { 並: 見.slice(0, 24), 隠: 隠.slice(0, 24), 隠数: 隠.length, 棚: a[1].filter(function (y) { return y.x.種 === '棚'; }).map(function (y) { return y.x.名; }) };
      });
    }, function (親, r) {
      var 並 = (r.並 || []).filter(function (y) { return y.x && y.x.更新 && y.x.種 !== '棚'; }), 初 = 広 ? 8 : 6;
      部.見出し(親, '新着');
      if (!並.length) 部.空(親, 'まだ新しい紙はないよ');
      else {
        var 盤 = 要('div', 'sk-札たち', 親), 足す = function (a) { a.forEach(function (y) { 新着の札(盤, y); }); }; 足す(並.slice(0, 初));
        if (並.length > 初) { var もっと = 部.ボタン(親, { 字: 'もっと見る', 形: '小', 押す: function () { もっと.remove(); 足す(並.slice(初)); } }); もっと.classList.add('sk-もっと'); }
      }
      隠した物の札(親, (r.隠 || []).filter(function (y) { return y.x && y.x.更新 && y.x.種 !== '棚'; }), +r.隠数 || 0);
      部.見出し(親, '書庫の一覧');
      var 盤2 = 部.タイルたち(親);
      function 棚へ(札名, 段) { return function () { 今の段 = 段; 蔵.書く(棚() + '今の段', 段); 札.選ぶ(札名); }; }
      触れたら棚(部.タイル(盤2, { 絵: '🗄', 字: '資料室ぜんぶ', 押す: 棚へ('資料室', []) }), []); 触れたら棚(部.タイル(盤2, { 絵: '🖼', 字: '作品箱', 押す: 棚へ('作品箱', [作品箱の印]) }), [作品箱の印]);
      形の棚.forEach(function (f) { var 段 = [作品箱の印, f[0]]; 触れたら棚(部.タイル(盤2, { 絵: f[1], 字: f[0], 押す: 棚へ('作品箱', 段) }), 段); }); // 版24
      部.タイル(盤2, { 絵: '🪧', 字: チラ段[1], 押す: 棚へ('作品箱', チラ段.slice()) }); // 版33
      部.タイル(盤2, { 絵: '📐', 字: 図の段[1], 押す: 棚へ('作品箱', 図の段.slice()) }); // 版32
      部.タイル(盤2, { 絵: '📜', 字: '指示書', 押す: function () { 札.選ぶ('指示書'); } });
      近道().forEach(function (x) { 触れたら棚(部.タイル(盤2, { 絵: '⭐', 字: String(x.名).replace(/^⭐\s*/, ''), 押す: 棚へ(作品か(x.段) ? '作品箱' : '資料室', x.段.slice()) }), x.段.slice()); });
      (r.棚 || []).slice().sort(function (a, b) { return a.localeCompare(b, 'ja', { numeric: true }); }).forEach(function (n) { 触れたら棚(部.タイル(盤2, { 絵: '📁', 字: n, 押す: 棚へ('資料室', [n]) }), [n]); });
      if (帰る所) { 中.scrollTop = 帰る所; 帰る所 = 0; }
    }, { 写し: { しまう: 蔵, 名: function () { return 棚() + '最近'; } } });
    表紙を読む = 読; 表紙の時 = Date.now(); 読.読む();
  }
  // 書きかけ: いっしょに書く の新しい紙（書庫の写しを開いただけの紙は出さない）。書庫へ戻るたびに描き直す
  function 書きかけを描く() {
    var 箱2 = 書きかけの箱; if (!箱2) return; 空に(箱2);
    道具.掲示板.出す(道具.合図.書きかけを聞く, { いくつ: 12, 受ける: function (並) {
      並 = (並 || []).filter(function (p) { return !p.本 || p.直した; }).slice(0, 6); if (!並.length) return;
      部.見出し(箱2, '書きかけ'); var 列 = 要('div', 'sk-横札', 箱2);
      並.forEach(function (p) { var c = 札を作る(列, { 名: p.名, 横: 日時の字(p.時) + (p.本 ? '・本の直し' : ''), 押す: function () { 道具.掲示板.出す(道具.合図.紙を出して, { id: p.id }); } }); 小見を描く(c.窓, p.文); });
    } });
  }
  // 棚の奥の新しい紙: 門の索引（3時間に1回作り直す名前の帳）の新しい方から40。読めなければ いちばん上の棚の分だけで出す
  function 奥の新着() {
    if (見本か()) return Promise.resolve([]);
    return 道具.口.門の帳({ 索引: true, 新着: 100 }).then(function (r) { // 版24: 隠す物を除いても足りるように 40→100（門の上限）
      return (r && Array.isArray(r.本) ? r.本 : []).filter(function (x) { return x && x[3] !== '棚' && x[4]; }).sort(function (a, b) { return String(b[4]).localeCompare(String(a[4])); }).slice(0, 100)
        .map(function (x) { return { x: { 名: String(x[2]), 種: x[3] === '本' ? '本' : '物', 更新: x[4] }, 段: (x[0] === '作品箱' ? [作品箱の印] : []).concat(x[1] ? String(x[1]).split('/') : []) }; });
    }).catch(function () { return []; });
  }
  // 版18: 作る品は 作業場の「いっしょに作る」の組に並ぶ（チャットの「いっしょに作る」と同じ所が開く）
  function 新しく作る() { var d = { 出た: false }; 道具.掲示板.出す(道具.合図.作る札を出して, d); if (!d.出た) 道具.知らせ.出す('作る机が読めなかったよ。宿を開き直してみてね'); }
  function 日時の字(ms) { var d = new Date(+ms || 0); return ('0' + (d.getMonth() + 1)).slice(-2) + '/' + ('0' + d.getDate()).slice(-2) + ' ' + ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  // カード1枚: 上に中身の頭（窓）、下に名前と横の字
  function 札を作る(親, o) {
    var c = 要('button', 'sk-札', 親), 題 = String(o.名).replace(/\.md$/i, ''); c.type = 'button'; c.setAttribute('data-名', o.名); c.setAttribute('aria-label', 題);
    c.窓 = 要('span', 'sk-札の窓', c); c.窓.setAttribute('aria-hidden', 'true'); 要('span', 'sk-札の題', c, 題); 要('span', 'sk-札の横', c, o.横 || ''); c.onclick = o.押す; return c;
  }
  function 小見を描く(窓, 文) { 空に(窓); var 紙 = 要('span', 'sk-小見', 窓); 文 = String(文 || ''); if (文.trim()) md(紙, 文, null); else 要('span', 'sk-注', 紙, '（まだ白い紙）'); }
  function 新着の札(盤, y, 棚から) {
    var x = y.x, 段 = y.段, 図か = x.種 === '図', チか = x.種 === 'チラシ', 本か = !図か && !チか && (x.種 === '本' || /\.md$/i.test(x.名)), 見 = 作品か(段) ? ['作品箱'].concat(段.slice(1)) : ['資料室'].concat(段);
    var c = 札を作る(盤, { 名: x.名, 横: 棚から ? 時(x.更新) : 時(x.更新) + '・' + 見[見.length - 1], 押す: function () {
      if (チか) { チラを開く(x.図); return; }
      if (図か) { if (顔 === '最近') 表紙の上 = 中.scrollTop; 図を開く(x.図, 顔 === '最近'); return; }
      表紙の上 = 中.scrollTop;
      if (本か) 本を開く({ 段: 段, 名: x.名, 表紙: true }); else if (絵か(x.名)) 絵を開く(段, x.名); else if (音か(x.名)) 音を開く(段, x.名); else 外の紙(x, 段);
    } });
    if (チか) { チラの絵を(c.窓, y); return c; } if (図か) { 要('span', 'sk-札の印', c.窓, '📐'); return c; }
    if (本か) { 小見(c.窓, 段, x); c.addEventListener('pointerdown', function () { 先に読む(段, x.名); }, { passive: true }); }
    else if (絵か(x.名) || 動画か(x.名)) { var e = 絵の札(c.窓, x.名, 段); e.onclick = null; e.__小だけ = true; e.__版 = x.更新; }
    else 要('span', 'sk-札の印', c.窓, 音か(x.名) ? '🔊' : '📎');
    return 選べる(c, 段, x.名);
  }
  // 版24: 隠している物（部品・チャットの控えなど）。消してはいないので、押せば同じカードで見られる
  function 隠した物の札(親, 並, 数) {
    if (!数) return;
    var 箱 = 要('div', 'sk-隠した', 親); 要('p', 'sk-注', 箱, '部品やチャットの控えなど、見なくていい物 ' + (数 > 99 ? '99こ以上' : 数 + 'こ') + 'は隠しているよ');
    var b = 部.ボタン(箱, { 字: '隠している物も見る', 形: '小', 押す: function () { b.remove(); var 盤 = 要('div', 'sk-札たち', 箱); 並.forEach(function (y) { 新着の札(盤, y); }); } }); b.classList.add('sk-もっと');
  }
  // 本の頭（はじめの700字）: 更新の時が同じなら覚えた字のまま。ちがう時だけ、カードが見えてから本を読む（読んだ本はしまうので、押すとすぐ開く）
  function 小見(窓, 段, x) {
    var 名 = 棚() + '小見', 鍵 = 段.concat([x.名]).join('/'), 帳 = 蔵.読む(名, null), 前 = 帳 && typeof 帳 === 'object' && 帳[鍵], 自分 = 世;
    if (前) 小見を描く(窓, 前.字); if (前 && 前.更新 === x.更新) return;
    窓.__出す = function () {
      順に(function () { return 先に読む(段, x.名).then(function (r) { if (r && typeof r.文 === 'string') return r.文; var 写 = 蔵.読む(本の鍵(段, x.名), null); return 写 && typeof 写.文 === 'string' ? 写.文 : null; }); }).then(function (文) {
        if (世 !== 自分) return; if (文 == null) { if (!前) { 空に(窓); 要('span', 'sk-札の印', 窓, '📄'); } return; }
        var 字 = 文.slice(0, 700), 今 = 蔵.読む(名, null); 今 = 今 && typeof 今 === 'object' ? 今 : {}; delete 今[鍵]; 今[鍵] = { 更新: x.更新, 字: 字 };
        Object.keys(今).slice(0, -60).forEach(function (k) { delete 今[k]; }); 蔵.書く(名, 今); 小見を描く(窓, 字);
      });
    };
    if (見張り) 見張り.observe(窓); else 窓.__出す();
  }

  // ---- 📜 指示書の棚（前の 宿の部屋 と同じ 書庫の一覧。押すと 書庫の指示書 で読む）
  function 指示書を描く() {
    var 紙 = 顔替え('指示書'); 居所 = ['指示書'];
    部.読みこみ(紙, function () { return 呼ぶ(道.書庫の一覧, {}); }, function (親, r) {
      var 並 = Array.isArray(r.指示書) ? r.指示書 : [];
      var 一 = 部.一覧(親);
      // 版13: けんじとの約束は指示書の1章の中身。正は ⚙ 📜 なので、押すとそこを開く（写しは作らない）
      部.行(一, { 絵: '📜', 題: 'けんじとの約束（愛莉が必ず守る。⚙ 設定の 📜 で見る・直す）', 押す: function () { 道具.設定.開く('愛莉との約束'); } });
      if (!並.length) { 部.空(親, 'ほかの指示書は、まだ何もないよ'); return; }
      並.forEach(function (x) { 部.行(一, { 絵: '📜', 題: x.名 || x.名前 || x.道, 横: 時(x.更新), 押す: x.道 ? function () { 本を開く({ 指示書: x.道, 名: x.名 || x.道 }); } : null }); });
      (r.指示書の見えない || []).forEach(function (n) { 要('p', 'sk-注', 親, '見えなかった: ' + n); });
    }, { 写し: { しまう: 蔵, 名: function () { return 棚() + '指示書の一覧'; } } }).読む();
  }

  // ---- 本を開く: 源 = {段, 名}（資料室）か {指示書: '@指示書/…', 名}。字は しまう の写しを先に出し、裏で聞き直す（同じ版なら宿は中身を送らない）
  // 版7（12-21 ケンジ「書庫の中身が開く速さも早くしたい」）: 本の先読み。棚を開いたとき・行に指が触れたときに読み始める
  var 先読み = {};
  function 本の鍵(段, 名) { return 棚() + '本/' + 段.concat([名]).join('/'); }
  // 版22: 奥の棚の写しが、棚に書いてある更新の時より後に読んだ物なら、先読みでは聞かない（押した時は奥からすぐ出る）
  function 奥で足りる(w, 更新) { var t = Date.parse(String(更新 || '').slice(0, 16).replace(' ', 'T') + ':00+09:00'); return !!(w && w.時 && t && w.時 > t + 120000); }
  function 先に読む(段, 名) {
    var 鍵 = 本の鍵(段, 名), 写 = 蔵.読む(鍵, null);
    if (先読み[鍵]) return 先読み[鍵];
    if (写 && 写.時 && Date.now() - 写.時 < 3 * 60e3) return Promise.resolve(null);
    var p = (写 ? Promise.resolve(写) : 蔵.奥を読む(鍵)).then(function (w) { 写 = w; return 呼ぶ(道.書庫の本, 宛(段.concat([名]), { 版: 写 && 写.版 || '' })); }).then(function (r) {
      if (r.同じ && 写) { 写.時 = Date.now(); 本をしまう(鍵, 写); return r; }
      if (typeof r.文 === 'string') 本をしまう(鍵, { 文: r.文, 版: String(r.版 || ''), 途中: !!r.途中, 時: Date.now() });
      return r;
    });
    先読み[鍵] = p; p.then(function () { }, function () { }).then(function () { setTimeout(function () { delete 先読み[鍵]; }, 30000); });
    return p.catch(function () { return null; });
  }
  // ---- 版28: 本の紙（めくって読む形）。部品は 書庫を初めて見た時に読んでおく。読めなければ 前の縦の形のまま読める
  var 本面 = null, 本の部品 = null, 読んだ所 = {}; // 読んだ所 = 今開いている間の「何枚目」（本の鍵 → 所）
  function 本面をしまう() { if (本面) { 読んだ所[本面.鍵] = 本面.所(); 本面.片づける(); 本面 = null; } 箱.removeAttribute('data-形'); }
  function 本の部品を読む() {
    return 本の部品 || (本の部品 = 後読み係.みな([['塊/紙めくり.js', '紙めくり'], ['塊/本の紙.js', '本の紙']]).catch(function (e) { 本の部品 = null; throw e; }));
  }
  function 縦に読むか() { return 蔵.読む('読み方', '本') === '縦'; }
  // 絵の縦横（一度見た絵は覚えて、次から ちょうどの置き場を取る。300枚まで）
  function 絵の形(鍵, 形) { var x = 蔵.読む('絵の形', null); if (!x || typeof x !== 'object') x = {}; if (!形) return x[鍵]; if (x[鍵] && x[鍵].join() === 形.join()) return; var ks = Object.keys(x); if (ks.length > 300) ks.slice(0, 80).forEach(function (k) { delete x[k]; }); x[鍵] = 形; 蔵.書く('絵の形', x); }
  function 本を開く(源, 続き) {
    var 紙 = 顔替え('本'), 自分 = 世, 描いた = null; 居所 = ['本', { 段: 源.段, 名: 源.名, 指示書: 源.指示書, 表紙: 源.表紙 }];
    部.ボタン(上, { 字: 'もどる', 絵: '📚', 形: '戻る', 押す: function () { if (源.指示書) 指示書を描く(); else if (源.表紙) 最近を描く(true); else 棚を開く(源.段); } });
    if (源.段 && /\.md$/i.test(源.名)) 部.ボタン(上, { 字: 'いっしょに直す', 絵: '✏', 形: '小', 押す: function () { // 版9
      if (!写) { 道具.知らせ.出す('まだ読んでいるよ。本が出てから押してね'); return; }
      道具.掲示板.出す(道具.合図.一緒に直す, { 名: 源.名, 段: 源.段.slice(), 文: 写.文, 版: 写.版, 途中: !!写.途中 });
    } });
    var 形ボ = 部.ボタン(上, { 字: 縦に読むか() ? 'めくる' : '縦読み', 絵: 縦に読むか() ? '📖' : '📜', 形: '小', 押す: function () { var 縦 = 縦に読むか(); if (縦) { var 頭々 = 本.querySelectorAll('.sk-文>h4,.sk-文>h5'), n = -1, 上辺 = 中.getBoundingClientRect().top + 60; Array.prototype.forEach.call(頭々, function (h, i) { if (h.getBoundingClientRect().top < 上辺) n = i; }); 読んだ所[鍵] = n < 0 ? null : { 見: n, 章: 頭々[n].textContent, 進: 0 }; } 蔵.書く('読み方', 縦 ? '本' : '縦'); 本を開く(源, true); } }); 形ボ.classList.add('sk-読み方');
    var 様 = 部.様子(上, '');
    要('div', 'sk-題', 紙, String(源.名).replace(/\.md$/i, ''));
    if (源.段) 要('div', 'sk-道 sk-小', 紙, ['資料室'].concat(源.段).join(' › '));
    var 本 = 要('div', 'sk-本', 紙), 鍵 = 棚() + '本/' + (源.指示書 || 源.段.concat([源.名]).join('/'));
    var 写 = 蔵.読む(鍵, null); if (!写 || typeof 写.文 !== 'string') 写 = null;
    function 描く(文, 途中) {
      if (世 !== 自分 || 文 === 描いた) return;
      描いた = 文;
      if (文.trim() && !縦に読むか()) { if (window.本の紙 && window.紙めくり) { 紙で描く(文, 途中); return; } 本の部品を読む().then(function () { if (世 === 自分 && 描いた === 文) 紙で描く(文, 途中); }, function () { if (世 === 自分 && 描いた === 文) 縦で描く(文, 途中); }); return; }
      縦で描く(文, 途中);
    }
    function 縦で描く(文, 途中) {
      本面をしまう(); 空に(本); 見張りを作る();
      if (!文.trim()) { 部.空(本, 'この本は空だよ'); return; }
      md(本, 文, 源.段 || null);
      if (途中) 要('p', 'sk-注', 本, '長いので途中まで');
      var 前 = 続き && 縦に読むか() && 読んだ所[鍵], 頭 = 前 && 本.querySelectorAll('.sk-文>h4,.sk-文>h5')[前.見]; 続き = false; if (頭 && !中.scrollTop) 中.scrollTop = Math.max(0, 頭.getBoundingClientRect().top - 中.getBoundingClientRect().top - 8);
    }
    function 紙で描く(文, 途中) {
      if (本面) { 本面.替える(文, 途中); return; }
      空に(本); 見張りを作る(); 箱.setAttribute('data-形', '本');
      try {
        本面 = window.本の紙(道具, 本, { 題: String(源.名).replace(/\.md$/i, ''), 道の字: 源.段 ? (作品か(源.段) ? ['作品箱'].concat(源.段.slice(1)) : ['資料室'].concat(源.段)).join(' › ') : '', 文: 文, 途中: 途中, 描く: function (親, t) { md(親, t, 源.段 || null); }, 絵の形: function (名, 形) { return 絵の形((源.段 || []).concat([名]).join('/'), 形); }, 所: 続き ? 読んだ所[鍵] : null });
        本面.鍵 = 鍵;
      } catch (e) { 本面 = null; 箱.removeAttribute('data-形'); 縦で描く(文, 途中); setTimeout(function () { throw e; }); } // 紙にできない時も 読めるように
    }
    function 読む() {
      様.textContent = 写 ? '新しくしているよ…' : '読んでいるよ…';
      var p = 源.指示書 ? 呼ぶ(道.書庫の指示書, { 道: 源.指示書 }) : 先読み[鍵] || 呼ぶ(道.書庫の本, 宛(源.段.concat([源.名]), { 版: 写 && 写.版 || '' }));
      p.then(function (r) {
        if (世 !== 自分) return;
        様.textContent = '';
        if (r.同じ && 写) { 写.時 = Date.now(); 本をしまう(鍵, 写); 本の札(鍵); return; }
        var 文 = typeof r.文 === 'string' ? r.文 : '';
        写 = { 文: 文, 版: String(r.版 || ''), 途中: !!r.途中, 時: Date.now() }; 本をしまう(鍵, 写);
        描く(文, r.途中);
      }, function (e) {
        if (世 !== 自分) return;
        様.textContent = 写 ? '前に読んだ写し（' + わけ(e) + '）' : '';
        if (!写) { 本面をしまう(); 空に(本); 要('span', 'sk-注', 本, '読めなかったよ（' + わけ(e) + '）'); 部.ボタン(本, { 字: 'もう一度', 絵: '🔄', 形: '小', 押す: 読む }); if (源.段) 次の手(本, 源.名, 源.段, true); }
      });
    }
    if (写) { 描く(写.文, 写.途中); 本の札(鍵); }
    if (写) { if (!(写.時 && Date.now() - 写.時 < 3 * 60e3)) 読む(); } // 版7: 3分以内に読んだ写しなら聞き直さない
    else 蔵.奥を読む(鍵).then(function (w) { if (世 !== 自分) return; if (w && typeof w.文 === 'string' && !写) { 写 = w; 描く(w.文, w.途中); 本の札(鍵); } 読む(); });

  }
  // 本の写し: 40冊・1冊10万字まで。長く開いていない本から消す
  function 本の札(鍵) { var 札 = 蔵.読む(棚() + '本の札', {}) || {}; 札[鍵] = Date.now(); 蔵.書く(棚() + '本の札', 札); return 札; }
  function 本をしまう(鍵, 写) {
    蔵.奥へ(鍵, 写); if (写.文.length > 100000) return; // 版22: 奥の棚にも置く（手前は40冊まで。前に一度読んだ本は、奥から出してすぐ見せる）
    var 札 = 本の札(鍵), 並 = Object.keys(札).sort(function (a, b) { return 札[a] - 札[b]; });
    while (並.length > 40) { var k = 並.shift(), 前 = 蔵.読む(k, null); delete 札[k]; if (前) 蔵.奥へ(k, 前); 蔵.書く(k, null); }
    蔵.書く(棚() + '本の札', 札);
    if (!蔵.書く(鍵, 写)) { 並.slice(0, 20).forEach(function (k) { delete 札[k]; 蔵.書く(k, null); }); 蔵.書く(棚() + '本の札', 札); 蔵.書く(鍵, 写); }
  }

  // ---- 文の読み方（絵日記の読み方と同じ決まりの、小さい版。書きかえはしない）
  var 絵の名 = /\.(png|jpe?g|gif|webp|avif|svg)$/i;
  function md(親, 文, 段) {
    var 箱2 = 要('div', 'sk-文', 親), 行 = String(文 || '').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').replace(/^---\n[\s\S]*?\n---\n?/, '').split('\n'), i = 0;
    var 区切り = /^\s*(```|#{1,6}\s|\||>|[-*+]\s|\d+[.)]\s)/;
    while (i < 行.length) {
      var l = 行[i], h;
      if (/^\s*$/.test(l)) { i++; continue; }
      if (/^\s*```/.test(l)) { var c = []; i++; while (i < 行.length && !/^\s*```/.test(行[i])) c.push(行[i++]); i++; 要('pre', '', 箱2, c.join('\n')); continue; }
      if ((h = /^(#{1,6})\s+(.*)$/.exec(l))) { 飾り(要(h[1].length <= 2 ? 'h4' : 'h5', '', 箱2), h[2], 段); i++; continue; }
      if (/^\s*([-*_])\s*\1\s*\1[\s\-*_]*$/.test(l)) { 要('hr', '', 箱2); i++; continue; }
      if (/^\s*\|/.test(l)) {
        var 横 = 要('div', 'sk-横', 箱2), tb = 要('table', '', 横), 頭 = true;
        while (i < 行.length && /^\s*\|/.test(行[i])) {
          var r = 行[i++]; if (/^\s*\|[\s:|-]+\|?\s*$/.test(r)) continue;
          var tr = 要('tr', '', tb); r.replace(/^\s*\|/, '').replace(/\|\s*$/, '').split('|').forEach(function (x) { 飾り(要(頭 ? 'th' : 'td', '', tr), x.trim(), 段); }); 頭 = false;
        }
        continue;
      }
      if (/^\s*>/.test(l)) { var q = []; while (i < 行.length && /^\s*>/.test(行[i])) q.push(行[i++].replace(/^\s*>\s?(\[![^\]]*\]\s*)?/, '')); 飾り(要('blockquote', '', 箱2), q.join(' '), 段); continue; }
      var 順 = /^\s*\d+[.)]\s+/.test(l);
      if (順 || /^\s*[-*+]\s+/.test(l)) {
        var ul = 要(順 ? 'ol' : 'ul', '', 箱2), 型 = 順 ? /^\s*\d+[.)]\s+/ : /^\s*[-*+]\s+/;
        while (i < 行.length && 型.test(行[i])) { 飾り(要('li', '', ul), 行[i++].replace(型, '').replace(/^\[([ xX])\]\s*/, function (m, x) { return x === ' ' ? '☐ ' : '☑ '; }), 段); }
        continue;
      }
      var p = []; while (i < 行.length && !/^\s*$/.test(行[i]) && (!p.length || !区切り.test(行[i]))) p.push(行[i++]);
      var 段落 = 要('p', '', 箱2); p.forEach(function (x, k) { if (k) 要('br', '', 段落); 飾り(段落, x, 段); });
    }
  }
  // 行の中（![[絵]]・[[つなぎ]]・**太** など）は 部品.文の飾り（宿じゅう1つ）。ここは 絵と つなぎ の出し方だけ
  function 飾り(親, 文, 段) {
    部.文の飾り(親, 文, {
      絵: function (e, 名) { 絵の札(e, 名, 段); },
      つなぎ: function (e, 先, 見せる) {
        var t = 要('span', 'sk-つなぎ', e, '🔗 ' + 見せる);
        if (段) { t.setAttribute('role', 'link'); t.tabIndex = 0; t.onclick = function () { 本を開く({ 段: 段, 名: /\.md$/i.test(先) ? 先.split('/').pop() : 先.split('/').pop() + '.md' }); }; }
      }
    });
  }

  // ---- 絵: 見えたら読む。宿へは一度に5つまで（版9 12-22。前は2つ）（小さな絵を先に）
  var 見張り = null, 待ち列 = [], 走る = 0;
  function 見張りを作る() {
    if (見張り) { try { 見張り.disconnect(); } catch (e) { } }
    見張り = null; 待ち列 = [];
    try { if (window.IntersectionObserver) 見張り = new IntersectionObserver(function (並) { 並.forEach(function (x) { var e = x.target; e.__見えて = x.isIntersecting; if (!x.isIntersecting) return; if (e.__出す) { 見張り.unobserve(e); e.__出す(); } else 絵を出す(e); }); }, { root: 中, rootMargin: '300px 0px' }); } catch (e) { 見張り = null; }
  }
  function 順に(仕事, 先に) { return new Promise(function (ok, ng) { 待ち列[先に ? 'unshift' : 'push']({ 仕事: 仕事, ok: ok, ng: ng, 世: 世 }); 回す(); }); }
  function 回す() {
    while (走る < 5 && 待ち列.length) (function (x) {
      if (x.世 !== 世) { x.ok(null); return; }
      走る++; Promise.resolve().then(x.仕事).then(function (v) { 走る--; x.ok(v); 回す(); }, function (e) { 走る--; x.ng(e); 回す(); });
    })(待ち列.shift());
  }
  function 全() { var x = 蔵.読む(棚() + '絵は1つ', null); return x && typeof x === 'object' ? x : {}; }
  function 全にする(k) { var x = 全(), 鍵々 = Object.keys(x); if (鍵々.length > 2000) x = {}; x[k] = 1; 蔵.書く(棚() + '絵は1つ', x); }
  function 絵の鍵(絵道) { return 棚() + '書庫/' + 絵道.join('/'); }
  function 絵を読む(絵道, 小, e) {
    return 順に(function () {
      if (e && 見張り && (!e.isConnected || !e.__見えて)) throw { 見えない: true }; // 版25: 待つ間に見えなくなった枠は読まない（また見えたら入る）
      if (動画か(絵道[絵道.length - 1])) return 動画の一枚(絵道.slice(0, -1), 絵道[絵道.length - 1]); // 版31: 動画を 絵の道では読まない
      return 呼ぶ(道.書庫の絵, 宛(絵道, 小 ? { 小さく: true } : null), { ms: 90000 }).then(function (r) {
        if (typeof r.b64 !== 'string') return null;
        if (小 && !r.小さく) 全にする(絵の鍵(絵道)); // 小さな絵をくれない宿: 来たのが大きい絵
        var s = atob(r.b64), u = new Uint8Array(s.length); for (var k = 0; k < s.length; k++) u[k] = s.charCodeAt(k);
        return new Blob([u], { type: r.型 || r.mime || 'image/webp' });
      });
    }, 小 && !e); // 版25: 小さな枠（e あり）は 見えた順（上から）。前は 後から見えた枠が先だった
  }
  function 何もしない() { return null; }
  // ---- 版25: 小さな枠の絵を まとめて読む（宿の道 書庫の小絵。見えている枠だけ・上から18枚ずつ・2つまで同時に）
  var 束待ち = [], 束走る = 0, 束休み = 0, 束の針 = 0, 束の数 = 18, 小絵の大きさ = 400;
  function 全から外す(k) { var x = 全(); if (x[k]) { delete x[k]; 蔵.書く(棚() + '絵は1つ', x); } }
  function 字を塊に(s) { var m = /^data:(image\/[a-z+]+);base64,(.+)$/.exec(s || ''); if (!m) return null; var t = atob(m[2]), a = new Uint8Array(t.length); for (var i = 0; i < t.length; i++) a[i] = t.charCodeAt(i); return new Blob([a], { type: m[1] }); }
  function 束に入れる(e) {
    if (e.__束中) return; e.__束中 = true; var k = 絵の鍵(e.__道), 自分 = 世;
    道具.絵.取る(k, 何もしない).then(function (u) { return u ? [u, '大'] : 道具.絵.取る(k + '#小', 何もしない).then(function (u2) { return u2 ? [u2, 全()[k] ? '大' : '小'] : null; }); }).then(function (x) {
      if (世 !== 自分) { e.__束中 = false; return; }
      if (x) { e.__束中 = false; if (!e.__段階) はめる(e, x[0], x[1]); return; }
      束待ち.push(e); 束を回す();
    }, function () { e.__束中 = false; e.__束済 = true; 絵を出す(e); });
  }
  function 束を回す() { if (!束の針) 束の針 = setTimeout(function () { 束の針 = 0; 束を送る(); }, 40); }
  function 束を送る() {
    while (束走る < 2 && 束待ち.length) {
      束待ち = 束待ち.filter(function (e) { var ok = e.isConnected && e.__世 === 世 && !e.__段階 && (!見張り || e.__見えて); if (!ok) e.__束中 = false; return ok; }); // 見えなくなった枠は外す（また見えたら入る）
      if (!束待ち.length) return;
      束待ち.sort(function (a, b) { return a.compareDocumentPosition(b) & 4 ? -1 : 1; }); // 画面の上から
      var 根1 = 宛(束待ち[0].__道).根, 組 = [], 残 = [];
      束待ち.forEach(function (e) { if (組.length < 束の数 && 宛(e.__道).根 === 根1) 組.push(e); else 残.push(e); });
      束待ち = 残; 一束(根1, 組);
    }
  }
  function 一束(根1, 組) {
    束走る++; var 自分 = 世, 字々 = 組.map(function (e) { return 宛(e.__道).道.join('/') + (e.__版 ? '|' + String(e.__版) : ''); });
    var 前へ = function (e) { e.__束中 = false; e.__束済 = true; if (世 === 自分 && e.isConnected) 絵を出す(e); };
    呼ぶ(道.書庫の小絵, { 根: 根1, 道々: 字々, 大きさ: 小絵の大きさ }, { ms: 45000 }).then(function (r) {
      var 絵々 = r && r.絵 && typeof r.絵 === 'object' ? r.絵 : null; if (!絵々) throw r;
      return Promise.all(組.map(function (e, i) {
        var b = 字を塊に(絵々[字々[i]]), k = 絵の鍵(e.__道); if (!b) { 前へ(e); return null; }
        全から外す(k);
        return 道具.絵.取る(k + '#小', function () { return b; }).then(function (u) { e.__束中 = false; if (!u) { 前へ(e); return; } if (世 === 自分 && !e.__段階) はめる(e, u, '小'); }, function () { 前へ(e); });
      }));
    }).then(null, function (r) {
      束休み = Date.now() + (r && (r.道がない || r.まちがい) ? 600e3 : 60e3); // 口が古い（hibi-11 より前）か 止まっている: しばらくは 前の道で1枚ずつ
      組.forEach(前へ);
    }).then(function () { 束走る--; 束を回す(); });
  }
  function 絵の札(親, 名, 段) {
    var e = 要('span', 'sk-絵', 親); e.setAttribute('data-絵', 名);
    var 動 = 動画か(名), 仮 = 要('span', 'sk-絵の仮', e, 動 ? '🎞' : '🖼 ' + 名); if (動) e.setAttribute('data-動画', '');
    if (!段) return e; // 指示書の本の絵は、まだ読む道がない
    var img = 要('img', '', e); img.alt = 名; img.decoding = 'async'; img.hidden = true;
    e.__道 = 段.concat([名]); e.__仮 = 仮; e.__世 = 世; if (動) 触れたら動画(e.parentNode && e.parentNode.closest && e.parentNode.closest('.sk-写真の1,.sk-札') || e, 段, 名);
    e.onclick = function () { if (!img.hidden) 大きく(e.__道); };
    if (見張り) 見張り.observe(e); else 絵を出す(e);
    return e;
  }
  function はめる(e, u, 段階) { var img = e.querySelector('img'); img.src = u; img.hidden = false; e.__仮.hidden = true; e.__段階 = 段階; e.setAttribute('data-段階', 段階); if (e.hasAttribute('data-動画')) 枠の動画を先に(e); if (段階 === '大' && 見張り) 見張り.unobserve(e); }
  function 絵を出す(e) {
    if (e.__段階 === '大' || e.__読み中 || (e.__小だけ && e.__段階)) return;
    if (e.__小だけ && !e.__束済 && 見張り && Date.now() >= 束休み) { 束に入れる(e); return; } // 版25: 小さな枠は まとめて
    var 自分 = 世, 絵道 = e.__道, k = 絵の鍵(絵道); e.__読み中 = true;
    var 大を読む = function () {
      if (世 !== 自分 || (見張り && !e.__見えて)) return null; // 見えなくなった: 次に見えたら
      return 道具.絵.取る(k, function () { return 絵を読む(絵道, false); }).then(function (u) { if (u && 世 === 自分) はめる(e, u, '大'); });
    };
    (e.__段階 ? Promise.resolve(null) : 道具.絵.取る(k, 何もしない)).then(function (u) {
      if (u) { はめる(e, u, '大'); return; }
      if (e.__段階 === '小') return 大を読む();
      return 道具.絵.取る(k + '#小', function () { return 絵を読む(絵道, true, e.__小だけ ? e : null); }).then(function (u2) {
        if (世 !== 自分) return;
        if (u2) はめる(e, u2, 全()[k] ? '大' : '小');
        else if (!e.__段階) { 読めない枠(e); return; }
        if (e.__段階 === '小' && !e.__小だけ) return 大を読む();
      });
    }).then(function () { e.__読み中 = false; }, function (x) { e.__読み中 = false; if (x && x.見えない) return; if (!e.__段階) 読めない枠(e); });
  }
  function 読めない枠(e) { if (!e.hasAttribute('data-動画')) e.__仮.textContent = '🖼 ' + e.getAttribute('data-絵') + '（読めなかったよ）'; } // 動画は フィルムの絵のまま（押せば流せる）
  // 大きく見る（押した絵だけ。小さな絵しかなければ、大きい絵を先に読む）
  function 大きく(絵道) { // 全画面で見る形は 部品.大きく見る（宿じゅう1つ）
    幕を閉じる();
    var k = 絵の鍵(絵道), 自分 = 世;
    幕 = 部.大きく見る({ 保存: function () { return { 名: 絵道[絵道.length - 1] }; }, 取る: function () { return (全()[k] ? 道具.絵.取る(k + '#小', 何もしない) : 道具.絵.取る(k, function () { return 絵を読む(絵道, false); })).then(function (u) { return 世 === 自分 ? u : ''; }); }, 閉じた: function () { 幕 = null; } });
  }
  function 幕を閉じる() { var m = 幕; 幕 = null; if (m) m.閉じる(); }

  // ---- 見えたとき: 前の顔のまま（はじめてなら、前に選んだ札）
  function 見えた() {
    if (!見本か()) setTimeout(function () { (window.requestIdleCallback || setTimeout)(function () { 索引を読む(); }); }, 1200); // 版31: 🔍 を押す前に 端末の写しを起こしておく
    if (!見本か()) 図.新しく(false).catch(function () { }); // 版32: 新しく届いた図を 新着と検索へ
    if (!縦に読むか()) (window.requestIdleCallback || setTimeout)(function () { 本の部品を読む().catch(function () { }); });
    var 見 = 見本か();
    if (見本だった !== null && 見 !== 見本だった) { 顔 = ''; 今の段 = null; }
    見本だった = 見;
    if (顔 === '最近') { 書きかけを描く(); if (Date.now() - 表紙の時 > 3 * 60e3) { 表紙の時 = Date.now(); 表紙を読む.読む(); } }
    if (!顔) { var 前の札 = 蔵.読む('札', '最近'); 札.選ぶ(['指示書', '最近', '作品箱'].indexOf(前の札) >= 0 ? 前の札 : '資料室'); }
  }

  // ---- 版2: 📄 札から開く（書庫で開く {名, 段?}）
  function 形(n) { return String(n || '').normalize('NFKC').replace(/\.(md|png|jpe?g|webp|gif|svg|txt|pdf|html?)$/i, '').replace(/[\s_　・（）()「」]/g, '').toLowerCase(); }
  function 目録() { var x = 蔵.読む(棚() + '棚の目録', null); return x && typeof x === 'object' ? x : {}; }
  function 目録に入れる(段, 並) {
    var m = 目録(), 変 = false;
    (並 || []).forEach(function (x) { if (x.種 === '棚') return; var k = 形(x.名), v = { 段: 段.slice(), 名: x.名, 種: x.種 }; if (!m[k] || m[k].段.join('/') !== v.段.join('/')) { m[k] = v; 変 = true; } });
    var ks = Object.keys(m); if (ks.length > 3000) { ks.slice(0, ks.length - 3000).forEach(function (k) { delete m[k]; }); 変 = true; }
    if (変) 蔵.書く(棚() + '棚の目録', m);
  }
  function 指示書で引く(名) {
    var w = 蔵.読む('写し/' + 棚() + '指示書の一覧', null), x = w && w.d, 並 = x && (x.指示書 || x.並 || (Array.isArray(x) ? x : null)) || [], k = 形(名);
    for (var i = 0; i < 並.length; i++) if (形(並[i].名 || 並[i].名前) === k || 形(String(並[i].道 || '').split('/').pop()) === k) return 並[i];
    return null;
  }
  // 版3（12-19 ケンジ「チャットから書庫に飛んだら見つからないって」）: 
  //   ・本（.md）だけでなく絵など どの形の紙も名前で当てる（拡張子は見ない）。絵は 大きく見る で開く
  //   ・1回目は端末の写しで速く探し、なければ 2回目は宿に聞き直して探す（新しく置かれた紙は写しにないため）
  //   ・名前の近い棚（セツナ・愛莉・絵・机・できた…）から先に見る。見る棚は 1回目60・2回目160 まで
  function 絵か(名) { return /\.(png|jpe?g|webp|gif)(\s*(のコピー|\(\d+\)))?$/i.test(String(名 || '')); } // 版25: ドライブで写した絵（「… のコピー」「…(1)」）も絵
  function 動画か(名) { return /\.(mp4|webm|mov|m4v)$/i.test(String(名 || '')); }
  function 紙を開く(段, x) { if (x.種 === 'チラシ') チラを開く(x.図); else if (x.種 === '図') 図を開く(x.図); else if (x.種 === '本' || /\.md$/i.test(x.名)) 本を開く({ 段: 段, 名: x.名 }); else if (絵か(x.名) || 動画か(x.名)) 絵を開く(段, x.名); else if (音か(x.名)) 音を開く(段, x.名); else 開けない顔(段, x.名); }
  // 版4: 音の紙（宿の道 書庫の絵 は中身を b64 で返す。音もそのまま鳴らす）
  // 版5: 宿で開けない紙（動画など）: 宿の道が自分のファイルの場所（網）をくれたらそれを、なければドライブで名前を探す
  function 外の紙(x, 段) { if (段 && 動画か(x.名)) { 絵を開く(段, x.名); return; } var u = String(x && x.網 || ''); if (/^https:\/\/(drive|docs)\.google\.com\//.test(u) && 道具.小窓.外で開く(u)) return; ドライブで探す(x && x.名); }
  function 音か(名) { return /\.(wav|mp3|m4a|ogg|aac)$/i.test(String(名 || '')); }
  function 音を開く(段, 名) {
    var 紙 = 顔替え('音'), 自分 = 世; 居所 = ['音', 段, 名];
    部.ボタン(上, { 字: 'もどる', 絵: '📚', 形: '戻る', 押す: function () { 棚を開く(段); } });
    要('div', 'sk-題', 紙, '🔊 ' + 名);
    要('div', 'sk-道 sk-小', 紙, (作品か(段) ? ['作品箱'].concat(段.slice(1)) : ['資料室'].concat(段)).join(' › '));
    var 様 = 要('p', 'sk-注', 紙, '音を読んでいるよ…');
    呼ぶ(道.書庫の絵, 宛(段.concat([名])), { ms: 90000 }).then(function (r) {
      if (世 !== 自分) return;
      if (!r || !r.b64) { 様.textContent = '音を読めなかったよ' + (r && (r.わけ || r.まちがい) ? '（' + String(r.わけ || r.まちがい).slice(0, 60) + '）' : ''); 次の手(紙, 名, 段); return; }
      様.remove();
      var 型 = r.型 && /^audio\//.test(r.型) ? r.型 : 'audio/' + 名.split('.').pop().toLowerCase().replace('m4a', 'mp4').replace('mp3', 'mpeg');
      var a = 要('audio', 'sk-音', 紙); a.controls = true; a.preload = 'auto'; a.src = 'data:' + 型 + ';base64,' + r.b64;
    }, function (e) { if (世 !== 自分) return; 様.textContent = '宿では鳴らせなかったよ（' + String(e && (e.わけ || e.message) || e).slice(0, 60) + '）'; 次の手(紙, 名, 段); });
  }
  // 版17: 絵を1枚持つ。端末にあればすぐ・無ければ宿から（先読みの途中なら、それを待つだけ）。{ 鍵: [版, 確かめた時] } は この端末の 絵の版 に
  function 絵の版() { var x = 蔵.読む(棚() + '絵の版', null); return x && typeof x === 'object' ? x : {}; }
  function 版を記す(k, 版, 時) { var x = 絵の版(), ks = Object.keys(x); if (ks.length > 400) ks.slice(0, 100).forEach(function (y) { delete x[y]; }); delete x[k]; x[k] = [String(版 || ''), 時]; 蔵.書く(棚() + '絵の版', x); }
  function 宿から絵(絵道, 版, 新) {
    return 呼ぶ(道.書庫の絵, 宛(絵道, 版 ? { 版: 版 } : null), { ms: 90000, 新しく: !!新 }).then(function (r) {
      if (typeof r.b64 !== 'string') return { 同じ: !!r.同じ };
      var s = atob(r.b64), u = new Uint8Array(s.length); for (var k = 0; k < s.length; k++) u[k] = s.charCodeAt(k); return { b: new Blob([u], { type: r.型 || 'image/png' }), 版: r.版 };
    });
  }
  function 絵を持つ(段, 名, 新) {
    var 絵道 = 段.concat([名]), k = 絵の鍵(絵道);
    if (新) return 宿から絵(絵道, '', true).then(function (r) { if (!r.b) return ''; 版を記す(k, r.版, Date.now()); return 道具.絵.しまう(k, r.b); });
    return 道具.絵.取る(k, function () { return 宿から絵(絵道).catch(function (e) { if (e && e.無) return 宿から絵(絵道, '', true); throw e; }).then(function (r) { if (r.b) 版を記す(k, r.版, 0); return r.b || null; }); }).then(function (u) { return u || 道具.絵.取る(k + '#小', 何もしない).then(function (u2) { return u2 || u; }, function () { return u; }); }); // 版25: 大きい絵が読めない時は 小さな絵で。確かめた時 0: 門の写しから来たのかもしれないので、開いた時に1回確かめる
  }
  // 端末の絵が古くないか、裏で聞く。変わっていれば取りかえて、新しい場所を渡す
  function 絵を確かめる(段, 名, 変わった) {
    var 絵道 = 段.concat([名]), k = 絵の鍵(絵道), 前 = 絵の版()[k] || ['', 0]; if (Date.now() - 前[1] < 10 * 60e3) return;
    版を記す(k, 前[0], Date.now());
    宿から絵(絵道, 前[0], true).then(function (r) { if (!r.b || (前[0] && r.版 === 前[0])) return; 版を記す(k, r.版, Date.now()); return 道具.絵.しまう(k, r.b).then(変わった); }, function () { 版を記す(k, 前[0], 0); });
  }
  // 先読み: 泡の札（置き場の分かる絵と本）を、押される前に受け取る。来た(番, URL) は 札の小さな絵のため
  var 先の列 = [], 先の数 = 0, 先のだめ = {}; // だめだった物は5分は先読みしない（押した時はいつでも聞く）
  function 先に(仕事) { 先の列.push(仕事); 先を回す(); }
  function 先を回す() { while (先の数 < 3 && 先の列.length) { 先の数++; Promise.resolve().then(先の列.shift()).then(null, function () { }).then(function () { 先の数--; 先を回す(); }); } }
  function 先読みしてよいか() {
    try { if (navigator.connection && navigator.connection.saveData) return false; } catch (e) { }
    var 日 = new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10), x = 蔵.読む('先読みの数', null); if (!x || x[0] !== 日) x = [日, 0]; if (x[1] >= 150) return false; x[1]++; 蔵.書く('先読みの数', x); return true;
  }
  道具.掲示板.聞く('書庫を先に', function (d) {
    (d && Array.isArray(d.並) ? d.並 : []).slice(0, 18).forEach(function (x, 番) {
      if (!x || !Array.isArray(x.段) || x.棚) return; var 段 = x.段.map(String), 名 = String(x.名), 渡す = function (u) { if (u && typeof d.来た === 'function') d.来た(番, u); };
      if (絵か(名)) (d.小 ? 道具.絵.あるなら(絵の鍵(段.concat([名]))).then(function (u) { return u || 道具.絵.あるなら(絵の鍵(段.concat([名])) + '#小'); }) : 道具.絵.あるなら(絵の鍵(段.concat([名])))).then(function (u) { if (u) { 渡す(u); return; } var k = 絵の鍵(段.concat([名])); if (待っている[k]) { 待っている[k].push(渡す); return; } if (Date.now() - (先のだめ[k] || 0) < 5 * 60e3) return; 先に(function () { return 先読みしてよいか() ? 絵を持つ(段, 名).then(渡す, function (e) { 先のだめ[k] = Date.now(); if (若いか(d.時) && まだ無いか(e)) 届くのを待つ(段, 名, 渡す, 0); }) : null; }); });
      else if (/\.md$/i.test(名) && !蔵.読む(本の鍵(段, 名), null)) 先に(function () { return 先読みしてよいか() ? 先に読む(段, 名) : null; });
    });
  });
  // 版27（12-27 けんじ「愛莉からの画像が読み込めなくなっちゃった」）: 話す係が今しがた作った絵は、パソコンからドライブへ上がるまで 宿からは「無い」（数分〜数十分おくれる）。
  //   返事が新しい間（1時間）は「開けなかった」と言わずに待ち、届いたら そのまま出す。札の小さな絵も、あとで取り直す（45秒・2分・5分・10分・20分）
  function 若いか(時) { return +時 > 0 && Date.now() - 時 < 60 * 60e3; }
  function まだ無いか(e) { return !!(e && e.無 && /無い/.test(String(e.わけ || ''))); }
  var 待ちの間 = [45e3, 120e3, 300e3, 600e3, 1200e3], 待っている = {};
  //   待っている[鍵] = 届いたら絵を渡す先（泡は描き直される事があるので、あとから来た札も ここに並ぶ）
  function 届くのを待つ(段, 名, 渡す, 回) {
    var k = 絵の鍵(段.concat([名]));
    if (!回) { if (待っている[k]) { 待っている[k].push(渡す); return; } 待っている[k] = [渡す]; }
    if (回 >= 待ちの間.length) { delete 待っている[k]; return; }
    setTimeout(function () {
      絵を持つ(段, 名, true).then(function (u) {
        if (!u) return 届くのを待つ(段, 名, null, 回 + 1);
        var 先々 = 待っている[k] || []; delete 待っている[k]; delete 先のだめ[k]; 先々.slice(-8).forEach(function (f) { try { f(u); } catch (e) { } });
      }, function (e) { if (まだ無いか(e)) 届くのを待つ(段, 名, null, 回 + 1); else delete 待っている[k]; });
    }, 待ちの間[回]);
  }
  // 版16: 並 = [{名, 段}]（絵と動画）を、始め の1枚から大きく見る。今の画面の上に出すだけで、書庫のページへは移らない
  function 絵を開く(段, 名) { 並べて見る([{ 段: 段, 名: 名 }], 0); }
  function 並べて見る(並, 始め, 若い) {
    var 待った = {};
    // 版25: 開いた絵の前後1枚ずつの 大きい絵を、裏で先に読んでおく（‹ › ですぐ出る。通信の節約中はしない）
    var 先に読んだ = {};
    function 先に読む(i) {
      try { if (navigator.connection && navigator.connection.saveData) return; } catch (e) { }
      [i + 1, i - 1].forEach(function (j) { var y = 並[j]; if (!y || 先に読んだ[j] || !絵か(y.名) && !動画か(y.名)) return; 先に読んだ[j] = 1; setTimeout(function () { if (!見) return; if (動画か(y.名)) 動画を先に(y.段, y.名); else 絵を持つ(y.段, y.名).then(null, function () { }); }, 動画か(並[i].名) ? 2500 : 400); }); // 動画を見ている時は、その動画の読みこみを じゃましないように少しあとで
    }
    var 見 = 部.大きく見る({ 数: 並.length, 始め: 始め,
      保存: function (i) { var x = 並[i]; return 動画か(x.名) ? { 名: x.名, 取る: function (進み) { return 動画をまるごと(x.段, x.名, 進み); } } : { 名: x.名 }; },
      取る: function (i, 新) {
        var x = 並[i], 大 = function () { return 絵を持つ(x.段, x.名, 新).then(function (u) { if (u && !新) 絵を確かめる(x.段, x.名, function (u2) { if (見) 見.差しかえる(i, u2); }); return u; }); };
        先に読む(i); if (新 || !絵か(x.名)) return 大();
        // 版25（12-26 けんじ「画像とか開いた時に表示までがちょっと遅い」）: 大きい絵が端末に無ければ、もう持っている小さな絵をすぐ出し、大きい絵が届いたら入れかえる
        var k = 絵の鍵(x.段.concat([x.名]));
        return 道具.絵.あるなら(k).then(function (u) { if (u) { 絵を確かめる(x.段, x.名, function (u2) { if (見) 見.差しかえる(i, u2); }); return u; }
          return 道具.絵.あるなら(k + '#小').then(function (s) { if (!s) return 大(); 大().then(function (u2) { if (u2 && u2 !== s && 見) 見.差しかえる(i, u2); }, function () { }); return s; }); }, 大);
      },
      動: function (i, 新) { return 動画か(並[i].名) ? function (v, 見) { return 動画を流す(v, 並[i].段, 並[i].名, 見, 新); } : null; },
      待つ: function (i, e) { if (!若い || !絵か(並[i].名) || !まだ無いか(e)) return null; 待った[i] = (待った[i] || 0) + 1; return 待った[i] > 45 ? null : { 字: 'パソコンから、まだ届いていないみたい。届いたら ここに出すね（20秒ごとに見に行くよ）', ms: 20000 }; },
      だめ: function (i) { var x = 並[i]; return (作品か(x.段) && x.段.length < 2 ? [] : [{ 字: '棚を見る', 絵: '📁', 押す: function (閉じる) { 閉じる(); setTimeout(function () { 道具.画面.板から開く('知識の書庫', 640); 棚を開く(x.段); }, 150); } }]).concat([{ 字: 'ドライブで見る', 絵: '☁', 押す: function () { ドライブで探す(x.名); } }]); } });
  }
  // 動画を流す: はじめの切れで 版 が分かってから流す（同じ名で作り直した動画を、端末にしまった前の物と取りちがえない）。返すのは やめる()
  // 版19: 頭の切れは 流す時と 保存する時で同じ物を使う（10分）。同じ鍵になるので、見ている途中の動画は その続きから保存できる
  var 動画の長 = 1048576, 動画の頭 = {};
  function 動画の切れ(段, 名, 始め, 長さ) {
      return 呼ぶ(道.書庫の動画, 宛(段.concat([名]), { 始め: 始め, 長さ: 長さ }), { ms: 90000 }).then(function (r) {
        if (typeof r.b64 !== 'string') throw { わけ: '読めなかった' };
        var s = atob(r.b64), u = new Uint8Array(s.length); for (var k = 0; k < s.length; k++) u[k] = s.charCodeAt(k);
        return { u: u, 全体: +r.全体 || 0, 型: r.mime || 'video/mp4', 版: String(r.版 || '') };
      }, function (e) { throw e && e.道がない ? { わけ: '宿の中で流す道が、まだ通っていないよ' } : e; });
  }
  // 版31（12-28 けんじ「秘密の部屋の動画の読み込みが速いのね…そういうのうまく使えないかな」）: 流す部品は前から同じ（絵の倉 の 流して見る）。遅かったのは その手前で、押すたびに 頭の1切れ（宿とドライブの1往復）を待ってから流し始めていた。
  //   今: ①端末にもうある動画は 待たずに流し、作り直されていないかは 裏で聞く（ちがえば その場で新しい方に） ②棚で見えている動画と 指が触れた動画は、押す前に 頭を読んでおく
  function 動画の鍵(段, 名, 版) { return 棚() + '書庫の動画/' + 段.concat([名]).join('/') + '#' + 版; }
  function 動画の版() { var x = 蔵.読む('動画の版', null); return x && typeof x === 'object' ? x : {}; }
  function 動画の版を記す(道, 版) { var x = 動画の版(); if (x[道] === 版) return; delete x[道]; Object.keys(x).slice(0, -200).forEach(function (k) { delete x[k]; }); x[道] = 版; 蔵.書く('動画の版', x); }
  function 端末の動画(段, 名) { var 版 = 動画の版()[棚() + 段.concat([名]).join('/')]; return 版 ? 道具.絵.あるなら(動画の鍵(段, 名, 版)).then(function (u) { return u ? 動画の鍵(段, 名, 版) : ''; }) : Promise.resolve(''); }
  // 先に読む: 4MB までは1本ぜんぶ（倉に置く）、大きい物は頭の1切れだけ。棚の分は1本ずつ・見えている物を6本まで・通信の節約中と携帯の電波では しない。触れた = 指が触れた物（いつでも）
  var 動画の先 = [], 動画の先中 = false, 動画の先数 = 0, 動画の先世 = -1;
  function 動画を先に(段, 名) { return 端末の動画(段, 名).then(function (k) { if (k) return null; return 動画の元(段, 名, true).then(function (m) { return m.o.大きさ <= 4 * 1048576 ? 道具.絵.まるごと(m.鍵, m.o) : null; }); }).catch(function () { return null; }); }
  function 触れたら動画(e, 段, 名) { e.addEventListener('pointerdown', function () { 動画を先に(段, 名); }, { passive: true }); }
  function 枠の動画を先に(e) {
    try { var c = navigator.connection; if (c && (c.saveData || c.type === 'cellular')) return; } catch (x) { }
    if (動画の先世 !== 世) { 動画の先世 = 世; 動画の先 = []; 動画の先数 = 0; } 動画の先.push(e); setTimeout(動画の先を回す, 500);
  }
  function 動画の先を回す() {
    if (動画の先中) return; var e = null; while (動画の先.length && !e) { e = 動画の先.shift(); if (!e.isConnected || e.__世 !== 世 || (見張り && e.__見えて === false)) e = null; } if (!e || 動画の先数 >= 6 || !先読みしてよいか()) return;
    動画の先中 = true; 動画の先数++; 動画を先に(e.__道.slice(0, -1), e.__道[e.__道.length - 1]).then(function () { 動画の先中 = false; 動画の先を回す(); });
  }
  function 動画の元(段, 名, 覚えで) {
    var 道 = 棚() + 段.concat([名]).join('/'), 前 = 動画の頭[道];
    if (!覚えで || !前 || Date.now() - 前.時 > 600e3) {
      delete 動画の頭[道]; Object.keys(動画の頭).slice(0, -7).forEach(function (k) { delete 動画の頭[k]; }); // 頭（1MBずつ）を覚えておくのは 8本まで
      前 = 動画の頭[道] = { 約: 動画の切れ(段, 名, 0, 動画の長), 時: Date.now() }; 前.約.then(function (頭) { 動画の版を記す(道, 頭.版); }, function () { if (動画の頭[道] === 前) delete 動画の頭[道]; });
    }
    return 前.約.then(function (頭) {
      return { 鍵: 動画の鍵(段, 名, 頭.版), o: { 切れ: 動画の長, 型: 頭.型, 大きさ: 頭.全体, 上: 300 * 1048576, 読む: function (始め, 長さ) { return 始め === 0 && 長さ === 動画の長 ? Promise.resolve(頭) : 動画の切れ(段, 名, 始め, 長さ); } } };
    });
  }
  // 版31: 動画の中の1枚（小さな枠の絵）。ドライブの小さな絵が来なかった時だけ。4MB までは1本ぜんぶ読んで倉に置く（押した時に すぐ流れる）、大きい物は頭の1MB だけ。通信の節約中はしない
  function 動画の一枚(段, 名) {
    try { if (navigator.connection && navigator.connection.saveData) return null; } catch (e) { }
    return 動画の元(段, 名, true).then(function (m) {
      if (m.o.大きさ <= 4 * 1048576) return 道具.絵.まるごと(m.鍵, m.o).then(function (u) { return 一枚を撮る(u); });
      return m.o.読む(0, 動画の長).then(function (頭) { var u = URL.createObjectURL(new Blob([頭.u], { type: m.o.型 })); function 済() { URL.revokeObjectURL(u); } var p = 一枚を撮る(u); p.then(済, 済); return p; });
    });
  }
  function 一枚を撮る(u) {
    return new Promise(function (ok, ng) {
      var v = document.createElement('video'), 終 = false, 針 = 0; v.muted = true; v.playsInline = true; v.preload = 'auto'; v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.className = 'sk-撮る'; 箱.appendChild(v);
      function 片づけ() { 終 = true; clearTimeout(針); try { v.pause(); v.removeAttribute('src'); v.load(); } catch (e) { } v.remove(); }
      function 撮る() {
        if (終 || !v.videoWidth || v.readyState < 2) return; var 比 = Math.min(1, 小絵の大きさ / Math.max(v.videoWidth, v.videoHeight)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(v.videoWidth * 比)); c.height = Math.max(1, Math.round(v.videoHeight * 比));
        try { var x = c.getContext('2d'); x.fillStyle = '#eee7da'; x.fillRect(0, 0, c.width, c.height); x.drawImage(v, 0, 0, c.width, c.height); c.toBlob(function (b) { 片づけ(); if (b) ok(b); else ng({ わけ: '撮れなかった' }); }, 'image/webp', 0.82); 終 = true; } catch (e) { 片づけ(); ng(e); }
      }
      v.onloadeddata = function () { var 長 = isFinite(v.duration) && v.duration > 0 ? v.duration : 1, t = Math.min(1, 長 / 4); v.onseeked = 撮る; try { v.currentTime = t; } catch (e) { 撮る(); } setTimeout(撮る, 2500); }; // はじめの1枚は まっ暗なことがあるので 少し先
      v.onerror = function () { if (!終) { 片づけ(); ng({ わけ: '開けない形' }); } };
      針 = setTimeout(function () { 撮る(); if (!終) { 片づけ(); ng({ わけ: '時間がかかりすぎた' }); } }, 9000);
      v.src = u; try { v.load(); } catch (e) { }
    });
  }
  function 動画をまるごと(段, 名, 進み) { return 動画の元(段, 名, true).then(function (m) { if (m.o.大きさ > m.o.上) throw { わけ: '300MB より大きいので、宿からは保存できないよ。☁ ドライブからなら落とせるよ' }; return 道具.絵.まるごと(m.鍵, Object.assign(m.o, { 進み: 進み })); }); }
  function 動画を流す(v, 段, 名, 見, 新) { // 新 = もう一度 を押した時（端末の写しも 覚えた頭も使わない）
    var やめた = false, 止 = null;
    function 流す(鍵, o) { if (止) 止(); 止 = 道具.絵.流して見る(v, 鍵, Object.assign(o, { 進み: 見.進み, 出た: 見.出た, 誤り: function (e) { 見.誤り(e && e.message === '大きすぎる' ? { わけ: '300MB より大きい' } : e); } })); }
    (新 ? Promise.resolve('') : 端末の動画(段, 名)).then(function (k) {
      if (やめた) return null; if (k) 流す(k, { 読む: function () { return Promise.reject(new Error('端末に無い')); } });
      return 動画の元(段, 名, !新).then(function (m) { if (!やめた && m.鍵 !== k) 流す(m.鍵, m.o); }, function (e) { if (!k) throw e; }); // 端末の分を流している間は、聞けなくても そのまま
    }).catch(function (e) { if (!やめた) 見.誤り(e); });
    return function () { やめた = true; if (止) 止(); };
  }
  // 宿の中では開けない紙（pdf・txt・csv など）: 行き止まりにせず、次の手を出す
  function 開けない顔(段, 名) {
    var 紙 = 顔替え('ほか'); 居所 = ['ほか', 段, 名]; 部.ボタン(上, { 字: 'もどる', 絵: '📚', 形: '戻る', 押す: function () { 棚を開く(段); } });
    要('div', 'sk-題', 紙, '📎 ' + 名); 要('div', 'sk-道 sk-小', 紙, (作品か(段) ? ['作品箱'].concat(段.slice(1)) : ['資料室'].concat(段)).join(' › ')); 要('p', 'sk-注', 紙, 'この形の紙は、宿の中ではまだ開けないよ。ドライブなら見られるよ'); 次の手(紙, 名, 段);
  }
  function 次の手(親, 名, 段, 探すも) {
    var 帯 = 部.帯(親); 帯.classList.add('sk-次の手'); 部.ボタン(帯, { 字: 'ドライブで見る', 絵: '☁', 押す: function () { ドライブで探す(名); } });
    if (段) 部.ボタン(帯, { 字: '棚を見る', 絵: '📁', 押す: function () { 棚を開く(段); } }); if (探すも) 部.ボタン(帯, { 字: '名前で探す', 絵: '🔍', 押す: function () { 検索の顔(String(名).replace(/\.[A-Za-z0-9]{2,5}$/, '')); } });
  }
  // 版6（12-21 ケンジ「書庫の検索を早くしたい」）: 宿の門が5分ごとに作る 書庫の索引（全部の棚と紙の名前）から一瞬で探す。
  //   索引がまだ無い所（見本・github.io・作りかけ）は、今までどおり棚を聞いて回る
  //   版31: 索引 = 新しい順に並べた行。元（門から来た形）は 端末の奥の棚に字で置く。索引を読む(true) は 門と合わせ終わるまで待つ
  var 索引 = null, 索引の元 = null, 索引の時 = 0, 索引待ち = null, 索引の手元 = null, 索引を見る人 = [];
  function 索引の置き場() { return 棚() + '書庫の索引'; }
  function 索引を据える(元) {
    索引の元 = 元; 索引 = 元.本.map(function (x) { return { 段: (x[0] === '作品箱' ? [作品箱の印] : []).concat(x[1] ? String(x[1]).split('/') : []), 名: String(x[2]), 種: x[3], 更新: x[4] || '', 形: '', 字: '' }; }).filter(チラを抜く()).concat(図の行())
      .sort(function (a, b) { return a.更新 < b.更新 ? 1 : a.更新 > b.更新 ? -1 : 0; });
    索引を温める(索引, 0);
  }
  // 版32: 図と その棚も 同じ一覧に入れる（門の索引は ドライブの物だけなので、ここで足す。端末の写しには入れない）
  // 版33: 索引に来た チラシの元の紙は 抜いて覚え、札の形で入れ直す（🔍 でコードの紙が出ない）
  function チラを抜く() { var 生 = []; setTimeout(function () { if (生.length) { チラを覚える(生); 索引に図を入れる(); } }, 0); return function (x) { if (!生チラか(x.段)) return true; if (x.段.length === 2 && x.種 !== '棚') 生.push(x); return false; }; }
  function 図の行() { var 並 = 図たち(), チ = チラたち().map(function (y) { return { 段: y.段, 名: y.x.名, 種: 'チラシ', 図: y.x.図, 更新: y.x.更新, 形: '', 字: '' }; }); if (チ.length) チ.push({ 段: [作品箱の印], 名: チラ段[1], 種: '棚', 図: '棚', 更新: チ[0].更新, 形: '', 字: '' }); return チ.concat(並.length ? 並.map(function (y) { return { 段: y.段, 名: y.x.名, 種: '図', 図: y.x.図, 更新: y.x.更新, 形: '', 字: '' }; }).concat([{ 段: [作品箱の印], 名: 図の段[1], 種: '棚', 図: '棚', 更新: 並[0].x.更新, 形: '', 字: '' }]) : []); }
  function 索引に図を入れる() { if (!索引) return; 索引 = 索引.filter(function (x) { return !x.図; }).concat(図の行()).sort(function (a, b) { return a.更新 < b.更新 ? 1 : a.更新 > b.更新 ? -1 : 0; }); 索引を見る人 = 索引を見る人.filter(function (f) { return f() !== false; }); }
  // 打つ前の手すきの間に、比べる形（全角半角や記号をそろえた字）を 1000行ずつ作っておく。間に合わなかった行は さがす時に作る
  function 索引を温める(列, i) { (window.requestIdleCallback || setTimeout)(function () { if (列 !== 索引) return; var 終 = Math.min(列.length, i + 1000); for (; i < 終; i++) 形を作る(列[i]); if (i < 列.length) 索引を温める(列, i); }); }
  function 形を作る(x) { if (!x.字) { x.形 = 形(x.名); x.字 = (作品か(x.段) ? x.段.slice(1) : x.段).concat([x.名]).join(' ').normalize('NFKC').toLowerCase() || ' '; } return x; }
  function 手元の索引() {
    if (索引) return Promise.resolve(索引);
    return 索引の手元 || (索引の手元 = 蔵.奥を読む(索引の置き場()).then(function (s) { var o = null; try { o = typeof s === 'string' ? JSON.parse(s) : null; } catch (e) { o = null; } if (!索引 && o && o.時 && Array.isArray(o.本) && o.本.length) 索引を据える(o); return 索引; }));
  }
  function 索引に足す(本, 差) { // 差 = [{足: 行々, 消: [[根, 棚, 名]…]}…]。同じ名の行は ぜんぶ入れかえる
    差.forEach(function (d) { var 外 = {}; function 鍵(x) { return x[0] + '\n' + x[1] + '\n' + x[2]; } (d.消 || []).concat(d.足 || []).forEach(function (x) { 外[鍵(x)] = 1; }); 本 = 本.filter(function (x) { return !外[鍵(x)]; }).concat(d.足 || []); });
    return 本;
  }
  function 索引を合わせる() {
    if (索引待ち) return 索引待ち;
    var 元 = 索引の元, 聞く = 元 ? 道具.口.門の帳({ 索引: true, 軽く: true, 版: 元.時 }) : Promise.resolve({ まるごと: true });
    索引待ち = 聞く.then(function (r) { return r && r.まるごと ? 道具.口.門の帳({ 索引: true, 大きい: true }) : r; }).then(function (r) {
      var 新 = r && 元 && Array.isArray(r.差) ? { 時: r.時, 本: 索引に足す(元.本, r.差) } : r && Array.isArray(r.本) && r.本.length ? { 時: r.時 || 0, 本: r.本 } : null;
      if (新 || (r && r.同じ)) 索引の時 = Date.now(); if (!新) return;
      索引を据える(新); if (新.時) 蔵.奥へ(索引の置き場(), JSON.stringify(新)); 索引を見る人 = 索引を見る人.filter(function (f) { return f() !== false; });
    }).then(null, function () { }).then(function () { 索引待ち = null; return 索引; });
    return 索引待ち;
  }
  function 索引を読む(合わせて) {
    if (見本か()) return Promise.resolve(null);
    return 手元の索引().then(function (x) { if (x && Date.now() - 索引の時 < 5 * 60e3) return x; var p = 索引を合わせる(); return x && !合わせて ? x : p; });
  }
  var 近い数 = 0;
  function 索引で引く(語, 近いも) {
    近い数 = 0;
    var k = 形(語), 語々 = String(語 || '').normalize('NFKC').toLowerCase().split(/[\s　]+/).map(形).filter(Boolean);
    if (!索引 || !k) return [];
    var 出 = [], 残 = [];
    for (var i = 0; i < 索引.length; i++) {
      var x = 形を作る(索引[i]), 点 = x.形 === k ? 3 : x.形.indexOf(k) === 0 ? 2 : x.形.indexOf(k) >= 0 ? 1 : 語々.length > 1 && 語々.every(function (w) { return x.形.indexOf(w) >= 0 || 形(x.段.join('')).indexOf(w) >= 0; }) ? 0.5 : 0;
      if (点) 出.push({ x: x, 点: 点 + (x.種 === '棚' ? 0.1 : 0), 番: i }); else 残.push(x);
    }
    出 = 出.sort(function (a, b) { return b.点 - a.点 || a.番 - b.番; }).map(function (o) { return o.x; }); // 索引は新しい順なので、同じ点は番の順
    if (!近いも) return 出;
    // 版30（12-27）: 名前に字のまま入る物の下に、言いかえ（写真 と 画像 など）や 棚の名と合わせて合う物を 新しい順で
    var 近 = 部.さがす(語, 残, function (x) { return x.字; }).map(function (r) { return r.x; });
    近い数 = 近.length; return 出.concat(近);
  }
  // 置き場の道を短く: はじめと、終わりの2つ（どの棚かは終わりで分かる）。押すまで全部は要らないので、全部は title に
  function 道を短く(見) { return (見.length > 3 ? [見[0], '…'].concat(見.slice(-2)) : 見).join(' › '); }
  function 索引の行(一, x) {
    var 見 = 作品か(x.段) ? ['作品箱'].concat(x.段.slice(1)) : ['資料室'].concat(x.段);
    var 行 = 部.行(一, { 絵: x.種 === '棚' ? '📁' : x.種 === '図' ? '📐' : x.種 === 'チラシ' ? '🪧' : 絵か(x.名) ? '🖼' : 音か(x.名) ? '🎵' : 動画か(x.名) ? '🎞' : '📄', 題: String(x.名).replace(/\.md$/i, ''), 下: 道を短く(見),
      押す: function () { if (x.種 === '棚') 棚を開く(x.段.concat([x.名])); else 紙を開く(x.段, { 名: x.名, 種: x.種 === '本' || x.図 ? x.種 : '紙', 図: x.図 }); } }); 行.title = 見.join(' › '); if (x.種 !== '棚' && !x.図) 選べる(行, x.段, x.名);
  }
  function 検索の顔(はじめ, 足す) {
    var 紙 = 顔替え('検索'), 自分 = 世; 居所 = ['検索'];
    部.ボタン(上, { 字: 'もどる', 絵: '📚', 形: '戻る', 押す: function () { 棚を開く(今の段 || []); } });
    var 欄 = 要('input', 'sk-検索の欄', 紙); 欄.type = 'search'; 欄.placeholder = '名前で探す（資料室と作品箱）'; 欄.value = はじめ || ''; 欄.setAttribute('enterkeyhint', 'search');
    var 様 = 要('p', 'sk-注', 紙, '索引を読んでいるよ…'); if (足す) 足す(紙); var 一 = 部.一覧(紙), 時計 = 0, 並んだ = null;
    function 並べる(出) { if (並んだ && 並んだ.length === 出.length && 並んだ.every(function (x, i) { return x.名 === 出[i].名 && x.段.join('/') === 出[i].段.join('/'); })) return; 並んだ = 出; 空に(一); 出.forEach(function (x) { 索引の行(一, x); }); } // 同じ結果なら描き直さない（見ている所が動かない）
    function 出す() {
      if (世 !== 自分) return false;
      if (!索引) { 並べる([]); 様.textContent = 'まだ索引ができていないよ。宿が少しずつ作っているので、しばらくしてからもう一度ね'; return; }
      var 語 = 欄.value.trim();
      if (!語) { 並べる([]); 様.textContent = '棚と紙 ' + 索引.length + ' 件から探せるよ'; return; }
      var 出 = 索引で引く(語, true);
      様.textContent = 出.length ? 出.length + ' 件' + (近い数 ? '（近い言葉で ' + 近い数 + ' 件）' : '') + (出.length > 80 ? '（上の80件）' : '') : '「' + 語 + '」は見つからなかったよ';
      並べる(出.slice(0, 80));
    }
    欄.oninput = function () { clearTimeout(時計); 時計 = setTimeout(出す, 120); };
    索引を見る人.push(出す); // 裏で新しい索引が届いたら、打ってある言葉で もう一度
    索引を読む().then(出す); 部.さがす用意(function () { if (欄.value.trim()) 出す(); });
    setTimeout(function () { try { 欄.focus(); } catch (e) { } }, 50);
  }
  // 版16: 資料室の絵は 索引（.md と棚だけ）に入らない。名前だけの時は、絵のありそうな棚（名前に 絵・写真… か、絵の名の言葉が入る棚）を新しい順に8つまで、4つずつ宿に聞く
  function ありそうな棚で(名, ix, まだ) {
    var 語 = String(名).replace(/\.[A-Za-z0-9]{2,5}$/, '').split(/[\s_　・\-()（）]+/).map(形).filter(function (w) { return w.length > 1; });
    var 棚々 = ix.filter(function (x) { return x.種 === '棚'; }).map(function (x) { var k = 形(x.段.concat([x.名]).join('')); return { 段: x.段.concat([x.名]), 更新: String(x.更新), 点: (/絵|画像|写真|画面|スクショ|素材/.test(x.名) ? 2 : 0) + 語.filter(function (w) { return k.indexOf(w) >= 0; }).length }; }).filter(function (x) { return x.点; })
      .sort(function (a, b) { return b.点 - a.点 || b.更新.localeCompare(a.更新); }).slice(0, 8);
    function 組(i) {
      if (i >= 棚々.length || !まだ()) return Promise.resolve(null);
      return Promise.all(棚々.slice(i, i + 4).map(function (x) { return 呼ぶ(道.書庫の絵, 宛(x.段.concat([名]), { 小さく: true }), { ms: 40000 }).then(function (r) { return r.b64 ? x.段 : null; }, function () { return null; }); })).then(function (a) { return a.filter(Boolean)[0] || 組(i + 4); });
    }
    return 組(0);
  }
  function 探して開く(名) {
    if (!見本か()) {
      var 紙0 = 顔替え('探す'), 自0 = 世; 要('p', 'sk-注', 紙0, '書庫の索引で探しているよ…');
      var 合わせた = false; function 見る(ix) {
        if (世 !== 自0) return;
        if (!ix) return 古い探し方(名);
        var 引く = function () { return 索引で引く(名).filter(function (x) { return x.種 !== '棚'; }); }, 出 = 引く();
        if (!(出.length && 出[0].形 === 形(名)) && 索引待ち && !合わせた) { 合わせた = true; 索引待ち.then(見る); return; } // 手元の写しに無い: 門と合わせてから もう一度
        if (出.length && 出[0].形 === 形(名)) { 紙を開く(出[0].段, { 名: 出[0].名, 種: 出[0].種 === '本' || 出[0].図 ? 出[0].種 : '紙', 図: 出[0].図 }); return; }
        // 名前どおりの紙が索引に無い: 近い名前を一瞬で出し、新しく置いた紙のために「宿に聞き直す」も置く
        var 手 = function () { 検索の顔(String(名).replace(/\.md$/i, ''), function (紙) { if (/\.md$/i.test(名)) 部.ボタン(紙, { 字: '宿に聞き直して探す（新しく置いた紙）', 絵: '🔄', 押す: function () { 古い探し方(名); } }); 部.ボタン(紙, { 字: 'ドライブで探す', 絵: '☁', 押す: function () { ドライブで探す(名); } }); }); };
        if (!絵か(名)) { 手(); return; }
        ありそうな棚で(名, ix, function () { return 世 === 自0; }).then(function (段) { if (世 !== 自0) return; if (段) { 最近を描く(true); 絵を開く(段, 名); } else 手(); });
      }
      索引を読む().then(見る);
      return;
    }
    古い探し方(名);
  }
  function 古い探し方(名) {
    居所 = ['検索']; var 紙 = 顔替え('探す'), 自分 = 世, k = 形(名), 語 = k.split(/[_\-]/).filter(function (w) { return w.length >= 2; });
    部.ボタン(上, { 字: 'もどる', 絵: '📚', 形: '戻る', 押す: function () { 棚を開く(今の段 || []); } });
    要('div', 'sk-題', 紙, String(名).replace(/\.md$/i, ''));
    var 様 = 要('p', 'sk-注', 紙, '書庫の中を探しているよ…');
    var 近い = [], 近い印 = {}, 済 = false;
    function 点(段) { var t = 形(段.join('/')), n = 0; ['セツナ', '愛莉', 'あいり', '絵', '机', 'でき', '作品', '立ち絵', 'inbox', '受け'].forEach(function (w) { if (t.indexOf(形(w)) >= 0) n += 2; }); 語.forEach(function (w) { if (t.indexOf(w) >= 0) n += 3; }); return n; }
    function 一回(新しく, 上限, 次へ) {
      var 待ち = [[]], 見た = 0, 走る = 0, 終えた = false;
      function 終わる() { if (終えた) return; 終えた = true; 次へ(見た); }
      function 次() {
        if (済 || 世 !== 自分) return;
        待ち.sort(function (a, b) { return 点(b) - 点(a); });
        while (走る < 4 && 待ち.length && 見た < 上限) {
          var 段 = 待ち.shift(); 見た++; 走る++;
          (function (段) {
            var 写名 = '写し/' + 棚() + '棚/' + 段.join('/'), 写 = 新しく ? null : 蔵.読む(写名, null), 先 = 写 && 写.d && Array.isArray(写.d.中) ? Promise.resolve(写.d) : 呼ぶ(道.書庫の棚, 宛(段));
            先.then(function (r) {
              var 並 = Array.isArray(r.中) ? r.中 : []; 目録に入れる(段, 並);
              if (!写) 蔵.書く(写名, { 時: Date.now(), d: r });
              for (var i = 0; i < 並.length; i++) {
                var x = 並[i];
                if (x.種 !== '棚' && 形(x.名) === k) { 済 = true; if (世 === 自分) 紙を開く(段, x); return; }
                if (x.種 !== '棚' && (形(x.名).indexOf(k) >= 0 || k.indexOf(形(x.名)) >= 0 || 語.filter(function (w) { return 形(x.名).indexOf(w) >= 0; }).length >= 2)) { var 印 = 段.join('/') + '/' + x.名; if (!近い印[印]) { 近い印[印] = 1; 近い.push({ 段: 段, 名: x.名, 種: x.種 }); } }
                if (x.種 === '棚') 待ち.push(段.concat([x.名]));
              }
            }, function () { }).then(function () { 走る--; if (!済) 様.textContent = '書庫の中を探しているよ…（' + (新しく ? '宿に聞き直して ' : '') + 見た + '棚）'; 次(); });
          })(段);
        }
        if (!走る && (!待ち.length || 見た >= 上限)) 終わる();
      }
      次();
    }
    一回(false, 60, function () {
      if (済 || 世 !== 自分) return;
      一回(true, 160, function (見た) {
        if (済 || 世 !== 自分) return; 済 = true;
        様.textContent = '書庫の中に「' + String(名).replace(/\.md$/i, '') + '」は見つからなかったよ（宿に聞き直して ' + 見た + '棚を見た）';
        次の手(紙, 名, null);
        if (近い.length) { 要('p', 'sk-小', 紙, '名前の近い紙'); var 一 = 部.一覧(紙); 近い.slice(0, 8).forEach(function (x) { 部.行(一, { 絵: 絵か(x.名) ? '🖼' : '📄', 題: String(x.名).replace(/\.md$/i, ''), 横: x.段.join(' › '), 押す: function () { 紙を開く(x.段, x); } }); }); }
      });
    });
  }
  // 版14: いっしょに書く が書庫の本に書いた: この端末の写しを合わせ、次に表紙を見せる時に読み直す（宿の写しが古くても、書いた字を先に出す）
  道具.掲示板.聞く(道具.合図.本をしまった, function (d) {
    if (!d || typeof d.文 !== 'string') return; var 鍵 = 本の鍵(d.段, d.名), 今 = new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 16).replace('T', ' ');
    本をしまう(鍵, { 文: d.文, 版: String(d.版 || ''), 途中: false, 時: Date.now() }); 目録に入れる(d.段, [{ 名: d.名, 種: '本' }]);
    しまった本 = しまった本.filter(function (y) { return y.段.concat([y.x.名]).join('/') !== d.段.concat([d.名]).join('/'); }).concat([{ x: { 名: d.名, 種: '本', 更新: 今 }, 段: d.段.slice() }]).slice(-20); 表紙の時 = 0;
  });
  道具.掲示板.聞く('書庫で開く', function (d) {
    if (!d || !d.名) return;
    var 見る = function (x) { return x && !x.棚 && Array.isArray(x.段) && (絵か(x.名) || 動画か(x.名)); };
    if (見る(d)) { // 版16: 絵と動画は、今の画面（チャットなど）の上でそのまま大きく
      var 並 = (Array.isArray(d.仲間) ? d.仲間.filter(見る) : []).map(function (x) { return { 名: String(x.名), 段: x.段.map(String) }; }), 番 = 並.map(function (x) { return x.段.concat([x.名]).join('/'); }).indexOf(d.段.concat([d.名]).join('/'));
      if (番 < 0) { 並 = [{ 名: String(d.名), 段: d.段.map(String) }]; 番 = 0; }
      並べて見る(並, 番, 若いか(d.時)); return;
    }
    道具.画面.板から開く('知識の書庫', 640);
    if (d.棚 && Array.isArray(d.段)) { 棚を開く(d.段.map(String)); return; } // 版4: 📁 札は棚を開く
    var 名 = String(d.名), その図 = !Array.isArray(d.段) || !d.段.length || 図の棚か(d.段.map(String)) ? 題で図(名) : null;
    if (Array.isArray(d.段) && 図の棚か(d.段.map(String))) { if (その図) 図を開く(その図.x.図); else 棚を開く(図の段.slice()); return; } // 版32
    if (Array.isArray(d.段) && d.段.length && 音か(名)) { 音を開く(d.段.map(String), 名); return; }
    if (Array.isArray(d.段) && d.段.length && /\.(txt|html?|json|csv|pdf)$/i.test(名)) { 開けない顔(d.段.map(String), 名); return; }
    if (Array.isArray(d.段) && d.段.length) { 本を開く({ 段: d.段.map(String), 名: /\.md$/i.test(名) ? 名 : 名 + '.md' }); return; }
    var 見 = 目録()[形(名)]; if (見) { 紙を開く(見.段, { 名: 見.名, 種: 見.種 || '本' }); return; }
    var 指 = 指示書で引く(名); if (指 && 指.道) { 本を開く({ 指示書: 指.道, 名: 指.名 || 指.道 }); return; }
    if (その図) { 図を開く(その図.x.図); return; }
    探して開く(名);
  });
  // 版35: 作業場の棚（塊/作業場の棚.js）に貸す口。集める・小さい絵・開く だけ。棚の紙は どこも動かさない
  var 小絵待ち = [], 小絵針 = 0;
  function 小絵の束() {
    小絵針 = 0; var 頭 = 小絵待ち[0]; if (!頭) return; var 根1 = 宛(頭.道).根, 組 = [], 残 = [];
    小絵待ち.forEach(function (e) { if (組.length < 束の数 && 宛(e.道).根 === 根1) 組.push(e); else 残.push(e); }); 小絵待ち = 残; if (残.length) 小絵針 = setTimeout(小絵の束, 30);
    var 字々 = 組.map(function (e) { return 宛(e.道).道.join('/') + (e.版 ? '|' + e.版 : ''); });
    呼ぶ(道.書庫の小絵, { 根: 根1, 道々: 字々, 大きさ: 小絵の大きさ }, { ms: 45000 }).then(function (r) { 組.forEach(function (e, i) { var b = 字を塊に(r && r.絵 && r.絵[字々[i]]); if (b) e.ok(b); else e.ng({ わけ: '小さい絵が無い' }); }); }, function (r) { 組.forEach(function (e) { e.ng(r); }); });
  }
  window.書庫の作品 = {
    さがす: function () { 道具.画面.板から開く('知識の書庫', 640); 検索の顔(''); },
    図たち: 図たち, チラたち: チラたち, チラを読む: function (新) { return 見本か() ? Promise.resolve() : チラを読む(新); }, チラの絵を: チラの絵を, 作ったもの: 作ったもの, 絵か: 絵か, 動画か: 動画か, 音か: 音か,
    図を新しく: function () { return 見本か() ? Promise.resolve() : 図.新しく(false); },
    集める: function (新) { return 作品を集める(形の棚.map(function (f) { return [作品箱の印, f[0]]; }), 新); },
    小絵: function (段, 名, 更新) { var 道1 = 段.concat([名]); return 道具.絵.取る(絵の鍵(道1) + '#小', function () { return new Promise(function (ok, ng) { 小絵待ち.push({ 道: 道1, 版: String(更新 || ''), ok: ok, ng: ng }); if (!小絵針) 小絵針 = setTimeout(小絵の束, 30); }); }); },
    動画の絵: function (段, 名) { return Promise.resolve(動画の一枚(段, 名)); },
    本: function (段, 新) { return 呼ぶ(道.書庫の本, 宛(段), 新 ? { 新しく: true } : undefined); },
    開く: function (y) { if (y.x.種 !== 'チラシ') 道具.画面.板から開く('知識の書庫', 640); 紙を開く(y.段, y.x); },
    並べて見る: 並べて見る, 絵: function (段, 名) { return 絵を持つ(段, 名); }, 動画: function (段, 名) { return 動画をまるごと(段, 名); }, // 作業場の棚の 📤 へ、大きいまま
    音: function (段, 名) { return 呼ぶ(道.書庫の絵, 宛(段.concat([名])), { ms: 90000 }).then(function (r) { return r.b64 ? window.字の絵を物に('data:' + (r.型 || 'audio/mpeg') + ';base64,' + r.b64) : null; }); },
    チラの文: function (y) { return 呼ぶ(道.書庫の本, 宛(チラ元.concat([y.x.本]))).then(function (r) { return String(r.文 || ''); }); }, チラの貼り絵: チラの貼り絵,
    棚を開く: function (段) { 道具.画面.板から開く('知識の書庫', 640); if (段) 棚を開く(段); }
  };
});
