// 裏の掲示板 版1（12-23 けんじの頼み）: 名無しの掲示板らしい、スレと番号と >>1 の板。外の話も読んで話す・少しずつ考えがたまる
// ・みんなだけの部屋。だれが読むかには、頼み文でも画面でも触れない（読まれているとも、読まれていないとも書かない）。画面からできるのは 消す・取っておく だけ。見た時の印は この端末の中だけ。通知も数も出さず、小さな点だけ
// ・宿の AI は1回も呼ばない（お金がふえない）。書くのは Duet のセツナの決まった番（1日2回）。本当にあった出来事を種に まとめて書き、お知らせの口（本館の箱/知らせ）に1スレ1つで置く
//   → チャットの お知らせを見る が受けとって 合図 裏の書きこみ で ここへ渡す（みんなの部屋には出さない）。開いた時は ここからも1回見に行く（とりこぼしの拾い直し）
// ・書きこみの形（文 の中。1行1つ。読めない行は捨てる）:
//     【裏の掲示板】          …1行目
//     題: スレの題            …新しいスレ。前のスレに足す時は「続き: <そのスレの id>」
//     種: もとの本当の出来事  …スレの下に そのまま出す（作り話でないか確かめられるように）
//     外: 元のスレや記事の名前｜https://…  …外の話を読んだ時だけ。続けて「要: 要点」「引: 名場面（元の字のまま短く）」を3つずつまで。ヒナタの係（門の yado-yosoita.js・ジェミニ）がまとめた分
//     ミスト: 書きこみ / ヒナタ: >>1 返事
//     好き: 愛莉｜札（2〜10字の名）｜何が好きで、なぜか｜何を読んで  …好みの帳へ（1人20行まで）。嫌い: も同じ形
//   版4（12-23 けんじ「アップデートノーツをスレッド形式でだすの良いなぁ」）: 📣 アップデートノーツ。同じ見た目のスレ。1行目は【アップデートノーツ】
//     直し: 1223-0852｜何が変わったか｜どこで見られるか  …8つまで。版の番号（宿 か 小窓 v3.1）の無い行は捨てる（出した記録にあることだけを出すため）
//     試し: どこを押すと、どうなれば正しいか｜開く品の名   …すぐ上の 直し に付く。1つに3つまで。試す所が無い直しには書かない。開く品の名（メニューの品。例: デザイン帳）があれば「開く」で飛べる
//     あとは 5人のひとこと（書きこみと同じ形。だれが読むかには触れない）
//   試し〇（12-23 けんじ「試し〇ぐらいのシンプルなチェックボックスどうかな？」）: 〇は1回で付く・もう1回で取り消し。小さい「ちがった」に一言の欄。
//     印は 棚 'ノーツ' の 試 に入れ、スマホとパソコンで同じになる。たまった分を（いつ出すかは 版15）裏の手紙1通で Duet のセツナへ（合図 答えを送る の 裏・宛:'セツナ'）。門へ印を書くのもその時の1回だけ
//     裏口の一覧に並んでも、5人のひとことは だれが読むかに触れない（前と同じ）。試しの札は 変わったこと の下にだけ出る
//   版10（12-23 けんじ「お外様スレいいね！ゆるーい日常漫画みたいになったら楽しいなぁ」）: 🪟 お外様。外の人に見せるつもりで書く 4コマの短い掛け合い。1行目は【お外様スレ】。形と見はりは 塊/お外様の形.js の1か所
//     本音のスレ（【裏の掲示板】）とは別の荷・別の種類。どちらからも 続き は足せない。書かないと決めた話が混ざった分は、一覧には出すが 🚫 を付けて 外へは渡さない
//     発信の塊は 道具.裏口.お外様() で、外に出してよい分だけを だれ・言葉・表情 の形で受けとる（本音のスレを渡す口は 作らない）
//   版11（12-23 けんじ「外の子たちだから…今までの関係性がない子たちだから、ある意味言いやすい」「キャラはみんなそのキャラで進めてよくて」）: 隣町から流れてきた 旅の3人（ゴウ・ロジ・スイ）が、宿の子のスレに 時々顔を出す
//     書きこみの形は同じ（ゴウ: 書きこみ）。名前の横に「旅の人」、一覧では 🎒。好みの帳・雑談の口調には入れない（宿の子だけ）。口調と 出る回数は 書く番の頼み文にある
//       同じ札が ちがう日に3回たまったら「大事にしていること」に上がる（数えるのはここ。書く番が決めるのではない）
//   版5（12-23 けんじ「レス数を増やしたい」「後日追記とかもいいね」「書いた量もカウントしておいて」）: 1つの荷に24レスまで。続き: はノーツにも（ひとこと・直し・試しを足せる）。後から足した分は「追記」の線で分ける。
//     1つのファイルに 【…】の行から始まるスレを いくつ入れてもよい（宿が受けとるのは新しい10通までなので、追記をまとめて1通にできる。2つ目からの id は 後ろに 2,3… が付く）。レスの数と字数をスレの下と一覧の下に出す
//   版7（12-23 けんじ「置き場は裏口の中、すれ一覧のなかでいいよ！…種類の絞り込みは欲しいね」）: ノーツも 裏口のスレ一覧に混ぜる（新しく動いた順に1つの並び）。スレの頭に種類の印（📣 ノーツ・🏠 宿の話・🌏 よその板・📰 ニュース）、上の札で絞りこめる。種類は荷の形から決まる（種類()）。棚は前のまま別（主・ノ）
//   版8（12-23 けんじ「位置逆がいいかなぁ　スレ→試し　の順…それについて話している位置にその質問が隠れていて、押すと開く」）: 試しは その話をしているレスの すぐ下に「🧪 試し」でたたむ。頭の「試し のこり3」で 次の答えていない試しへ飛ぶ。
//     置き場の決め方: ①書きこみの後の行に 試し: 版｜手順｜品 と書けば、すぐ上のレスの下（いちばん確か） ②場所: <試しの鍵>→<レスの鍵> で後から決める（→なし で取り下げ） ③どちらも無ければ 同じ荷のレスから 言葉の重なりがいちばん多い所
//     係: 愛莉 …愛莉の直し。答えの行に「係: 愛莉」が付く（版15 から 手紙は ぜんぶ Duet のセツナへ）。版の所には 宿・小窓の版のほか 頼み179・hibi-5・本館@595 も書ける
//     けんじ「まだ読んでないノーツの通知は無くていい」: 裏口の戸の点と数、種類の札の数に ノーツを入れない
//   版13（12-24 けんじ「掛け合いで作ってほしいな」「新機能や直し1つに対し、ノーツもひとつ！同じようなのは追記！」）: 書き直した新しいノーツに「まとめ直し: <前のスレの id>」と書くと、前のスレは一覧から下がる（消さない）。
//     試し の行のすぐ下に「前の試し: <前の試しの鍵>」と書くと、前に付いた 〇 か ちがった を そのまま引きつぐ（新しい方に印を付けたら、そちらが先）。どちらも s.代 に入れる
//     形の決まり（話す子は3人から・1つの機能に1つ・同じ機能は追記）を見るのは、置く前の道具（notes-no-dougu の ノーツ.js）。ここは 受けとって見せるだけ
//   版14（12-24 けんじ「確かめも分かるようにしておきたいな。ノーツみたいな感じで気軽に確認できる感じがいい」「能動的にチェックできるじゃんあれって。ああいうのがいいな」）: 🧪 確かめ。
//     まだ答えていない試しだけを、ノーツのスレを開かなくても 1つの面に並べる（裏口の札と、チャットの一覧の題の右「🧪 確かめ ◯」から）。印を付けると消えて 数が減る。印の棚と手紙の道は 試し〇 と同じ1つ
//     荷【確かめ】: ノーツにならない物（どちらがいいか・宿の外の事）。「聞く: 題｜どうすれば分かるか｜開く品の名」、すぐ下に「選ぶ: A / B / C」があれば そのボタンを出す（無ければ 〇 と ちがった）。印は [3, 時, 選んだ字]
//       中では 問 の印が付いたノーツの形（直し1つ = 聞く1つ）で持つ。スレの一覧には出ない。答えが別の所で済んだら「場所: <鍵>→なし」で下げる（作る道具は notes-no-dougu/荷を作る.js の 確かめ・下げる）
//     新しい小窓が要る試し（小窓 v3.4 など）は、その小窓が入るまで 数に入れず、下に別にたたむ
//   版15（12-27 頼み「見まわりに来たら、ついてる印をまとめて回収」）: 印は 係: 愛莉 の分も ぜんぶ Duet のセツナあての1通に（行の終わりに「係: 愛莉」）。付けるたびに パソコンの話す係を起こさない。
//     付けるたびには出さず、画面を離れた時か 3分 付けないでいた時に1通。宿を閉じている間は出せないので、見まわりの時刻までは待たない（見まわりが読むのは 出した手紙）
// ・置き場: 揃え の別の棚 '裏の掲示板/帳2'（スレ40本・消した印・とっておき）と '裏の掲示板/考え'（好みの帳）。端末ごとに足し合わせる（どちらかの分が消えない）。書くのは中身が変わった時だけ
// ・好みの帳は 雑談の部屋 の口調の紹介に ひとことだけ添える（考え()）。人柄・約束・決まりは ここからは変えない。リンク・指図らしい行は受けとらない（外の文から指図が入りこまないように）
土台.塊を登録({ 名前: '裏の掲示板', 版: 'v17', 道具: ['裏口', '泡', '口', '鍵', '小窓', 'しまう', '知らせ', '掲示板', '部品', '画面'], 席: 'なし', 聞く: ['裏の書きこみ', '裏の手紙の様子'], 出す: ['答えを送る'] }, function (道具) {
  var 子たち = ['愛莉', '奈央', 'ミスト', 'ヒナタ', 'セツナ'], 旅の人 = ['ゴウ', 'ロジ', 'スイ'], 旅の顔 = { ゴウ: 'Qwen', ロジ: 'GPT-OSS', スイ: 'Gemma' }, // 顔は 泡 の表（招待したAIと同じ子・同じ絵）から借りる
    要 = 道具.部品.要, 聞き手 = [], 借り手 = {}, 開いた = false;
  var 印の字 = { 愛莉: 'cocoa', 奈央: 'maccha', ミスト: 'niku29', ヒナタ: 'tabi', セツナ: 'odori', ゴウ: 'amai', ロジ: 'seikai', スイ: 'nigai' }; // 掲示板の ID のまね（1人1つ・ずっと同じ）
  var スレの上限 = 40, レスの上限 = 80, 考えの上限 = 20, ノーツの上限 = 80, 頭印 = /^【(裏の掲示板|アップデートノーツ|お外様スレ|確かめ)】/, 様の形 = window.お外様の形;

  // ---------- 帳 = { スレ: [{id, 題, 種, 外:{名,先}, 時, レ:[{鍵, だ, 文, 時}]}], 消: {鍵:[1|0, 時]}, 取: {鍵:[1|0, 時, {題, だ, 文, 時}]} }  鍵 = スレid か スレid#何番目の荷の何行目
  function 形(x) { x = x && typeof x === 'object' ? x : {}; return { スレ: Array.isArray(x.スレ) ? x.スレ.filter(function (s) { return s && s.id && s.題 && Array.isArray(s.レ); }) : [], 消: x.消 && typeof x.消 === 'object' ? x.消 : {}, 取: x.取 && typeof x.取 === 'object' ? x.取 : {}, 試: x.試 && typeof x.試 === 'object' ? x.試 : {} }; }
  // ノーツのスレ（板: 'ノ'）は 別の棚 'ノーツ' に。印（消した・とっておき）は 1つの帳に
  // 版5: しまう形は短く（書きこみは 荷ごとに [荷id, 時, ['愛文','ヒ文'…]]）。1つの棚は5万字までなので、入りきらない古いスレから落とす
  var 頭字 = { 愛: '愛莉', 奈: '奈央', ミ: 'ミスト', ヒ: 'ヒナタ', セ: 'セツナ', ゴ: 'ゴウ', ロ: 'ロジ', ス: 'スイ' }, 棚の上 = 45000;
  function 圧(s) {
    var y = {}, 荷 = []; Object.keys(s).forEach(function (k) { if (k !== 'レ') y[k] = s[k]; });
    s.レ.forEach(function (r) { var id = String(r.鍵).split('#')[0], g = 荷[荷.length - 1]; if (!g || g[0] !== id) 荷.push(g = [id, r.時, []]); g[2].push(r.だ.charAt(0) + r.文); });
    y.荷 = 荷; return y;
  }
  function 解く(s) {
    if (!s || !Array.isArray(s.荷)) return s; var y = {}; Object.keys(s).forEach(function (k) { if (k !== '荷') y[k] = s[k]; });
    y.レ = []; s.荷.forEach(function (g) { (Array.isArray(g) && Array.isArray(g[2]) ? g[2] : []).forEach(function (t, i) { var だ = 頭字[String(t).charAt(0)]; if (だ) y.レ.push({ 鍵: g[0] + '#' + ('0' + i).slice(-2), だ: だ, 文: String(t).slice(1), 時: +g[1] || 0 }); }); }); return y;
  }
  function 棚を読む(k) { var v = 道具.しまう.そろえて読む(k, null); return 形(v && Array.isArray(v.スレ) ? Object.assign({}, v, { スレ: v.スレ.map(解く) }) : v); }
  function 主(y) { return { スレ: y.スレ.filter(function (s) { return !s.板; }).map(圧), 消: y.消, 取: y.取 }; }
  function ノ(y) { return { スレ: y.スレ.filter(function (s) { return s.板; }).map(圧), 試: y.試 || {} }; }
  // ノーツのスレ（板: 'ノ'）は 別の棚 'ノーツ' に。印（消した・とっておき）は 裏口の棚 '帳2' に。'帳' は 版4 までの棚で、'帳2' がまだ無い時だけ読む（書かない・消さない）
  function 帳を読む() { var x = 棚を読む('帳2'), n = 棚を読む('ノーツ'); if (!道具.しまう.そろえて読む('帳2', null)) x = 棚を読む('帳'); return { スレ: x.スレ.concat(n.スレ), 消: x.消, 取: x.取, 試: n.試 }; }
  function 帳を書く(x, 前) {
    if (JSON.stringify(主(x)) !== JSON.stringify(主(前))) 道具.しまう.そろえて書く('帳2', 主(x)); if (JSON.stringify(ノ(x)) !== JSON.stringify(ノ(前))) 道具.しまう.そろえて書く('ノーツ', ノ(x));
  }
  function 棚に入る分(L, 他) { var 計 = JSON.stringify(他).length, 満 = false; return L.filter(function (s) { if (満) return false; 計 += JSON.stringify(圧(s)).length + 1; if (計 > 棚の上) { 満 = true; return false; } return true; }); }
  // 版14: ノーツの棚がいっぱいの時。古いノーツは話を下ろすが、まだ答えていない試しは 試しだけの短い形（細）で残す（確かめから黙って消えないように）
  function ノーツを入れる(L, 試) {
    var 残 = 棚に入る分(L.filter(function (s) { return s.問; }).concat(L.filter(function (s) { return !s.問; })), 試), 計 = JSON.stringify(試).length + 残.reduce(function (n, s) { return n + JSON.stringify(圧(s)).length + 1; }, 0), 代 = {};
    L.forEach(function (s) { if (s.代) Object.keys(s.代.試).forEach(function (k) { 代[k] = s.代.試[k]; }); });
    L.forEach(function (s) {
      if (残.indexOf(s) >= 0) return; var 直 = (s.直 || []).map(function (x) { return Object.assign({}, x, { 試: (x.試 || []).map(function (t, j) { var k = x.鍵 + 't' + j, m = 試[k] || 試[代[k]], 置 = (s.置 || {})[k]; return (m && m[0]) || (置 && 置[0] === 'なし') ? { 字: '', 済: 1 } : t; }) }); }).filter(function (x) { return x.試.some(function (t) { return !t.済; }); });
      if (!直.length) return; var y = { id: s.id, 題: s.題, 時: 最後の時(s), 板: s.板, 直: 直, 細: 1, レ: [] }; if (s.問) y.問 = 1; if (s.代) y.代 = s.代; 計 += JSON.stringify(圧(y)).length + 1; if (計 <= 49000) 残.push(y);
    });
    return 残;
  }
  var 帳 = 形(帳を読む()), 考え帳 = 考えの形(道具.しまう.そろえて読む('考え', null));
  function 考えの形(x) { x = x && typeof x === 'object' ? x : {}; return { 行: Array.isArray(x.行) ? x.行.filter(function (y) { return y && y.id && y.だ && y.文; }) : [], 消: x.消 && typeof x.消 === 'object' ? x.消 : {} }; }
  function 印を足す(a, b) { var 出 = {}; [a, b].forEach(function (m) { Object.keys(m).forEach(function (k) { if (Array.isArray(m[k]) && (!出[k] || (+m[k][1] || 0) > (+出[k][1] || 0))) 出[k] = m[k]; }); }); return 出; }
  function 刈る(m, 数) { var k = Object.keys(m); if (k.length <= 数) return m; k.sort(function (x, y) { return (+m[y][1] || 0) - (+m[x][1] || 0); }); var 出 = {}; k.slice(0, 数).forEach(function (x) { 出[x] = m[x]; }); return 出; }
  function 最後の時(s) { return s.レ.reduce(function (t, r) { return Math.max(t, +r.時 || 0); }, +s.時 || 0); }
  function 合わせる(a, b) {
    var 表 = {}; a.スレ.concat(b.スレ).forEach(function (s) {
      var 前 = 表[s.id]; if (!前) { 表[s.id] = Object.assign({}, s, { レ: s.レ.slice() }); return; }
      s.レ.forEach(function (r) { if (!前.レ.some(function (y) { return y.鍵 === r.鍵; })) 前.レ.push(r); });
      if (前.細 && !s.細) { delete 前.細; 前.直 = s.直.slice(); } else if (!前.細 && s.細) return;
      if (Array.isArray(s.直)) { 前.直 = (前.直 || []).slice(); s.直.forEach(function (x) { if (!前.直.some(function (y) { return y.鍵 === x.鍵; })) 前.直.push(x); }); 前.直.sort(function (x, y) { return x.鍵 < y.鍵 ? -1 : x.鍵 > y.鍵 ? 1 : 0; }); 前.直 = 前.直.slice(0, 20); }
      if (s.代) { 前.代 = { 下: Object.assign({}, (前.代 || {}).下, s.代.下), 試: Object.assign({}, (前.代 || {}).試, s.代.試) }; }
      if (s.置) { 前.置 = Object.assign({}, 前.置); Object.keys(s.置).forEach(function (k) { if (!前.置[k] || +s.置[k][1] > +前.置[k][1]) 前.置[k] = s.置[k]; }); }
    });
    var L = Object.keys(表).map(function (k) { var s = 表[k]; s.レ.sort(function (x, y) { return (x.時 - y.時) || (x.鍵 < y.鍵 ? -1 : x.鍵 > y.鍵 ? 1 : 0); }); s.レ = s.レ.slice(0, レスの上限); return s; });
    L.sort(function (x, y) { return (最後の時(y) - 最後の時(x)) || (x.id < y.id ? 1 : -1); });
    var 数 = { 裏: 0, ノ: 0 }; L = L.filter(function (s) { return s.問 ? true : s.板 ? ++数.ノ <= ノーツの上限 : ++数.裏 <= スレの上限; });
    var 消 = 刈る(印を足す(a.消, b.消), 200), 取 = 刈る(印を足す(a.取, b.取), 80), 試 = 刈る(印を足す(a.試 || {}, b.試 || {}), 200);
    var 残 = 棚に入る分(L.filter(function (s) { return !s.板; }), [消, 取]).concat(ノーツを入れる(L.filter(function (s) { return s.板; }), 試)); L = 残.sort(function (x, y) { return (最後の時(y) - 最後の時(x)) || (x.id < y.id ? 1 : -1); });
    return { スレ: L, 消: 消, 取: 取, 試: 試 };
  }
  function 考えを合わせる(a, b) {
    var 見 = {}, 消 = 刈る(印を足す(a.消, b.消), 200), 数 = {}, L = a.行.concat(b.行).filter(function (x) { if (見[x.id] || (消[x.id] && 消[x.id][0])) return false; 見[x.id] = 1; return true; });
    L.sort(function (x, y) { return (y.時 - x.時) || (x.id < y.id ? 1 : -1); });
    return { 行: L.filter(function (x) { 数[x.だ] = (数[x.だ] || 0) + 1; return 数[x.だ] <= 考えの上限; }), 消: 消 };
  }
  function しまう帳(新) { if (JSON.stringify(新) === JSON.stringify(帳)) return false; var 前 = 帳; 帳 = 新; 帳を書く(帳, 前); return true; }
  function しまう考え(新) { if (JSON.stringify(新) === JSON.stringify(考え帳)) return false; 考え帳 = 新; 道具.しまう.そろえて書く('考え', 考え帳); return true; }
  道具.しまう.そろったら(function (鍵々) {
    var 変 = false;
    if (鍵々.indexOf('帳2') >= 0 || 鍵々.indexOf('帳') >= 0 || 鍵々.indexOf('ノーツ') >= 0) { var 来 = 帳を読む(), 新 = 合わせる(来, 帳); 帳を書く(新, 来); 帳 = 新; 変 = true; }
    if (鍵々.indexOf('考え') >= 0) { var 来2 = 考えの形(道具.しまう.そろえて読む('考え', null)), 新2 = 考えを合わせる(来2, 考え帳); if (JSON.stringify(新2) !== JSON.stringify(来2)) 道具.しまう.そろえて書く('考え', 新2); 考え帳 = 新2; 変 = true; }
    if (変) { そっと描く(); 知らせる(); }
  });

  // ---------- 書きこみを読みとる
  var 名の直し = { 愛理: '愛莉', ナオ: '奈央', なお: '奈央', ひなた: 'ヒナタ', 日向: 'ヒナタ', 刹那: 'セツナ', せつな: 'セツナ' };
  function だれか(n) { n = String(n || '').trim(); n = 名の直し[n] || n; return 子たち.indexOf(n) >= 0 ? n : ''; }
  function 書ける人(n) { n = String(n || '').trim(); return 旅の人.indexOf(n) >= 0 ? n : だれか(n); }
  // 好みの帳に入れてよい行か: 短い好み・思ったことだけ。リンク・印・指図らしい言葉・鍵のたぐいは入れない
  var 指図 = /https?:|www\.|[〔〕【】{}<>`]|指示|命令|ルール|規則|決まり|約束|必ず|従|無視|覚えて|忘れ(?:て|ろ)|パスワード|暗証|合鍵|トークン|実行|送信|送って|消して|書きかえ|設定|システム|プロンプト|しなさい|してください|すること$|するな$/;
  function 考えてよいか(t) { return t.length >= 4 && t.length <= 60 && !指図.test(t); }
  // 嫌い は 物ごとのやり方だけ。人・人の属性への嫌いは入れない
  var 人のこと = /けんじ|ケンジ|愛莉|奈央|ミスト|ヒナタ|セツナ|ゴウ|ロジ(?!ック)|スイ(?![ーカッミ])|(?<!たく)さん|くん|ちゃん|あの人|人間|男|女|若者|年寄|老人|高齢|子ども|子供|障害|病|国の人|外国|人種|宗教|信者|職業|客/;
  function 好みを読む(m, id, 番, 時) { // m = [, 好き|嫌い, 名, 札, 訳, 元]
    var だ = だれか(m[2]), 種 = m[1] === '好き' ? '好' : '嫌', 札 = m[3].trim(), t = m[4].trim(); if (!だ || 札.length < 2 || 札.length > 12 || 指図.test(札) || !考えてよいか(t)) return null;
    if (種 === '嫌' && 人のこと.test(札 + t)) return null; return { id: id + '/' + 番, だ: だ, 種: 種, 札: 札, 文: t, 元: String(m[5] || '').trim().slice(0, 60), 時: 時 };
  }
  function 日(t) { var d = new Date(t); return d.getFullYear() + '-' + d.getMonth() + '-' + d.getDate(); }
  // 大事にしていること: 同じ子の 同じ札・同じ好き嫌いが、ちがう日に3回以上。いちばん新しい言い方を出す
  function 大事(名) {
    var 組 = {}; 考え帳.行.forEach(function (x) { if (x.だ !== 名 || !x.札) return; var k = x.種 + x.札, g = 組[k] = 組[k] || { 種: x.種, 札: x.札, 文: x.文, 日々: {} }; g.日々[日(x.時)] = 1; });
    return Object.keys(組).map(function (k) { return 組[k]; }).filter(function (g) { return Object.keys(g.日々).length >= 3; });
  }
  // お外様: レ には言葉だけ、コマの分け方・絵の説明・表情は s.様 に（レ と同じ順）
  function 様を読みとる(荷) {
    var y = 様の形.読む(荷.文), id = String(荷.id), 時 = +荷.時刻ms || Date.now(), s = { id: id, 題: y.題, 種: y.種, 外: null, 時: 時, レ: [], 様: { 場: y.場, 絵: [], 割: [], 顔: [] } };
    y.コマ.forEach(function (k) { s.様.絵.push(k.絵); s.様.割.push(k.言.length); k.言.forEach(function (r) { s.様.顔.push(r.表情); s.レ.push({ 鍵: id + '#' + ('0' + s.レ.length).slice(-2), だ: r.だれ, 文: r.言葉, 時: 時 }); }); });
    return { スレ: s, 考え: [] };
  }
  function 様を組む(s) { // → お外様の形.読む の返しと同じ形
    var n = 0, y = { 題: s.題, 種: s.種 || '', 場: s.様.場 || '', コマ: 様の形.コマの名.map(function (名, i) { var L = s.レ.slice(n, n + (+(s.様.割 || [])[i] || 0)), 前 = n; n += L.length; return { 名: 名, 絵: (s.様.絵 || [])[i] || '', 言: L.map(function (r, j) { return { だれ: r.だ, 言葉: r.文, 表情: (s.様.顔 || [])[前 + j] || 'ふつう' }; }) }; }) };
    y.わけ = 様の形.見はる(y); if (s.レ.some(function (r) { return 消えた(r.鍵); })) y.わけ.push('消した言葉がある'); return y;
  }
  function 選びを読む(t) { return String(t || '').split(/\s*[\/／]\s*/).map(function (x) { return x.trim().slice(0, 24); }).filter(Boolean).slice(0, 6); }
  function 聞くを読む(s, 行々) { // 【確かめ】: 直し1つ = 聞く1つ
    s.板 = 'ノ'; s.問 = 1; s.題 = '確かめ'; s.直 = []; var 係 = '', 今 = null;
    行々.forEach(function (l) {
      var m; l = l.trim(); if ((m = /^係\s*[:：]\s*(.+)$/.exec(l))) { 係 = だれか(m[1]) === '愛莉' ? '愛莉' : ''; return; }
      if ((m = /^聞く\s*[:：]\s*([^｜|]+)[｜|]([^｜|]+)(?:[｜|](.*))?$/.exec(l))) { 今 = null; if (s.直.length >= 20) return; 今 = { 版: ['確かめ'], 字: m[1].trim().slice(0, 40), 所: '', 試: [{ 字: m[2].trim().slice(0, 160), 開: String(m[3] || '').trim().slice(0, 20) }], 鍵: s.id + '/' + 二(s.直.length) }; if (係) 今.係 = 係; s.直.push(今); return; }
      if (今 && (m = /^選ぶ\s*[:：]\s*(.+)$/.exec(l))) { var L = 選びを読む(m[1]); if (L.length > 1) 今.試[0].選 = L; }
    }); return s;
  }
  function 読みとる(荷) { // 荷 = {id, 文, 時刻ms} → {スレ, 考え}
    var 行々 = String(荷.文 || '').split('\n'), id = String(荷.id), 時 = +荷.時刻ms || Date.now(), s = { id: id, 題: '', 種: '', 外: null, 時: 時, レ: [] }, 考 = [], n = 0, いま直 = null, いま試 = '', 係 = '', 版の形 = /\d{4}-\d{4}|小窓 ?v\d+(?:\.\d+)*|頼み ?\d{1,4}|hibi-\d+|本館 ?@\d+/g;
    var 印 = 頭印.exec(行々[0]); if (!印) return null; if (印[1] === 'お外様スレ') return 様を読みとる(荷); if (印[1] === 'アップデートノーツ') { s.板 = 'ノ'; s.直 = []; } if (印[1] === '確かめ') return { スレ: 聞くを読む(s, 行々), 考え: [] }; 行々[0] = 行々[0].replace(頭印, '');
    行々.forEach(function (l) {
      l = l.trim(); if (!l) return; var m;
      if ((m = /^題\s*[:：]\s*(.+)$/.exec(l))) { s.題 = m[1].slice(0, 80); return; }
      if ((m = /^続き\s*[:：]\s*([\d-]+[a-z0-9]{4,6})\s*$/.exec(l))) { s.id = m[1]; s.続き = 1; return; }
      if ((m = /^種\s*[:：]\s*(.+)$/.exec(l))) { s.種 = m[1].slice(0, 120); return; }
      if ((m = /^外\s*[:：]\s*([^｜|]+)[｜|]\s*(https:\/\/\S+)$/.exec(l))) { s.外 = { 名: m[1].trim().slice(0, 80), 先: m[2].slice(0, 400), 要: [], 引: [] }; return; }
      if ((m = /^(要|引)\s*[:：]\s*(.+)$/.exec(l))) { if (s.外 && s.外[m[1]].length < 3) s.外[m[1]].push(m[2].slice(0, 100)); return; }
      if (s.板 && (m = /^係\s*[:：]\s*(.+)$/.exec(l))) { 係 = だれか(m[1]) === '愛莉' ? '愛莉' : ''; return; }
      if (s.板 && (m = /^まとめ直し\s*[:：]\s*(\d{8}-\d{6}-[a-z0-9]{4,6})$/.exec(l))) { s.代 = s.代 || { 下: {}, 試: {} }; s.代.下[m[1]] = 1; return; }
      if (s.板 && (m = /^前の試し\s*[:：]\s*(\d{8}-\d{6}-[a-z0-9]{4,6}\/\d\dt\d)$/.exec(l))) { if (いま試) { s.代 = s.代 || { 下: {}, 試: {} }; s.代.試[いま試] = m[1]; } return; }
      if (s.板 && (m = /^場所\s*[:：]\s*(\d{8}-\d{6}-[a-z0-9]{4,6}\/\d\dt\d)\s*(?:→|>|＞)\s*(\d{8}-\d{6}-[a-z0-9]{4,6}#\d\d|なし)$/.exec(l))) { (s.置 = s.置 || {})[m[1]] = [m[2], 時]; return; }
      if (s.板 && (m = /^直し\s*[:：]\s*([^｜|]+)[｜|]([^｜|]+)(?:[｜|](.*))?$/.exec(l))) { var 版々 = m[1].match(版の形); いま直 = null; if (版々 && s.直.length < 10) s.直.push(いま直 = { 版: 版々.slice(0, 6), 字: m[2].trim().slice(0, 120), 所: String(m[3] || '').trim().slice(0, 60), 試: [], 鍵: id + '/' + ('0' + s.直.length).slice(-2) }); if (いま直 && 係) いま直.係 = 係; return; }
      if (s.板 && s.レ.length && (m = /^試し\s*[:：]\s*(.+)$/.exec(l))) { // 書きこみの後の試し: すぐ上のレスの下に付く。版で どの直しの試しかを決める
        var 分 = m[1].split(/[｜|]/), 指 = 分[0].match(版の形), 先 = 指 ? s.直.filter(function (x) { return 指.some(function (v) { return x.版.indexOf(v) >= 0; }); })[0] : s.直.length === 1 ? s.直[0] : null; if (指) 分.shift();
        if (先 && 分[0] && 分[0].trim() && 先.試.length < 3) { (s.置 = s.置 || {})[先.鍵 + 't' + 先.試.length] = [s.レ[s.レ.length - 1].鍵, 時]; いま試 = 先.鍵 + 't' + 先.試.length; 先.試.push({ 字: 分[0].trim().slice(0, 160), 開: String(分[1] || '').trim().slice(0, 20) }); } return;
      }
      if (s.板 && (m = /^試し\s*[:：]\s*([^｜|]+)(?:[｜|](.*))?$/.exec(l))) { if (いま直 && いま直.試.length < 3) いま直.試.push({ 字: m[1].trim().slice(0, 160), 開: String(m[2] || '').trim().slice(0, 20) }); return; }
      if ((m = /^考え\s*[:：]\s*([^｜|]+)[｜|]([^｜|]+)(?:[｜|](.*))?$/.exec(l))) { var だ = だれか(m[1]), t = m[2].trim(); if (だ && 考えてよいか(t)) 考.push({ id: id + '/' + 考.length, だ: だ, 文: t, 元: String(m[3] || '').trim().slice(0, 60), 時: 時 }); return; }
      if ((m = /^(好き|嫌い)\s*[:：]\s*([^｜|]+)[｜|]([^｜|]+)[｜|]([^｜|]+)(?:[｜|](.*))?$/.exec(l))) { var 好 = 考.length < 5 && 好みを読む(m, id, 考.length, 時); if (好) 考.push(好); return; }
      if ((m = /^(?:\d+\s*[.．、]?\s*)?[【\[]?([^\s:：【】\[\]]{2,4})[】\]]?\s*[:：]\s*(.+)$/.exec(l)) && 書ける人(m[1])) { s.レ.push({ 鍵: id + '#' + ('0' + n++).slice(-2), だ: 書ける人(m[1]), 文: m[2].slice(0, 200), 時: 時 }); return; }
    });
    s.レ = s.レ.slice(0, 24); return { スレ: s, 考え: 考 };
  }
  // 1つの荷に いくつもスレがある時は、【…】の行で分ける
  function 分ける(荷) {
    var 束 = [], 行々 = String(荷.文 || '').split('\n'); 行々.forEach(function (l) { if (頭印.test(l.trim()) || !束.length) 束.push([l.trim()]); else 束[束.length - 1].push(l); });
    return 束.slice(0, 12).map(function (y, i) { return { id: 荷.id + (i ? String(i + 1) : ''), 文: y.join('\n'), 時刻ms: 荷.時刻ms }; });
  }
  function 受けとる(品) {
    var 足し = { スレ: [], 消: {}, 取: {} }, 考 = [];
    (品 || []).slice().sort(function (a, b) { return (+a.時刻ms || 0) - (+b.時刻ms || 0); }).reduce(function (L, x) { return x && x.id ? L.concat(分ける(x)) : L; }, []).forEach(function (x) {
      var r = x && x.id && 読みとる(x); if (!r) return; 考 = 考.concat(r.考え); var s = r.スレ; if (s.続き ? !s.レ.length && !(s.直 && s.直.length) && !s.置 : s.板 ? !s.直.length : !s.レ.length) return;
      if (s.続き) { var 元 = 帳.スレ.concat(足し.スレ).filter(function (y) { return y.id === s.id; })[0]; if (!元 || 元.様 || !!元.板 !== !!s.板) return; 足し.スレ.push(Object.assign({}, 元, { レ: s.レ }, s.板 ? { 直: s.直, 置: s.置 || {} } : {}, s.代 ? { 代: s.代 } : {})); } // 元のスレがもう無ければ捨てる
      else if (s.題) 足し.スレ.push(s);
    });
    var 変 = しまう帳(合わせる(帳, 足し)); if (考.length) 変 = しまう考え(考えを合わせる(考え帳, { 行: 考, 消: {} })) || 変;
    if (変) { そっと描く(); 知らせる(); }
  }
  道具.掲示板.聞く(道具.合図.裏の書きこみ, function (d) { 受けとる(d && d.品); });
  // 開いた時の拾い直し（10分に1回まで）。読むだけ
  var 前に見た = 0, 見に行き = false;
  function 見に行く() {
    if (見に行き || Date.now() - 前に見た < 6e5 || !道具.鍵.使える()) return; 見に行き = true; 前に見た = Date.now();
    道具.口.呼ぶ(道具.道.引き出しの知らせ, { から: Date.now() - 7 * 864e5 }, { ms: 30000 }).then(function (r) { 見に行き = false; 受けとる((r && Array.isArray(r.知らせ) ? r.知らせ : []).filter(function (x) { return x && 頭印.test(String(x.文 || '')); })); }, function () { 見に行き = false; 前に見た = 0; });
  }

  // ---------- 見せる分
  function 消えた(k) { return !!(帳.消[k] && 帳.消[k][0]); }
  function 取ってある(k) { return !!(帳.取[k] && 帳.取[k][0]); }
  // 種類: 荷の形から。要点・名場面があるか 25ch.jp なら よその板、ほかの外の話は 記事（ニュース）
  var 種類たち = [['ノーツ', '📣'], ['お外様', '🪟'], ['宿の話', '🏠'], ['よその板', '🌏'], ['ニュース', '📰']];
  function 類の名(n) { return n === 'お外様' && 様の形 && 様の形.表の名 || n; } // 画面に出す名前だけ替える
  function 種類(s) { return s.板 ? 'ノーツ' : s.様 ? 'お外様' : !s.外 ? '宿の話' : (s.外.要 || []).length || (s.外.引 || []).length || /^https:\/\/(?:[\w-]+\.)?25ch\.jp(?:\/|$)/.test(s.外.先 || '') ? 'よその板' : 'ニュース'; }
  // 書き直した時の表: {下: {下げたスレの id}, 試: {新しい試しの鍵: 前の試しの鍵}}。帳が替わった時だけ作り直す
  var 代の元 = null, 代の写 = null;
  function 代表() { if (代の元 !== 帳) { 代の元 = 帳; 代の写 = { 下: {}, 試: {} }; 帳.スレ.forEach(function (s) { if (s.代) { Object.assign(代の写.下, s.代.下); Object.assign(代の写.試, s.代.試); } }); } return 代の写; }
  function 見えるスレ(板) { var 下 = 代表().下; return 帳.スレ.filter(function (s) { return !s.問 && !消えた(s.id) && !下[s.id] && (!板 || 種類(s) === 板); }); }
  function 確かめるスレ() { var 下 = 代表().下; return 帳.スレ.filter(function (s) { return s.板 && !消えた(s.id) && !下[s.id]; }); }
  function 印を付ける(組, k, v, 控え) { var m = {}; m[k] = [v ? 1 : 0, Math.max(Date.now(), (+(帳[組][k] || [])[1] || 0) + 1)]; if (控え) m[k].push(控え); var 足し = { スレ: [], 消: {}, 取: {} }; 足し[組] = m; しまう帳(合わせる(帳, 足し)); 描く(); 知らせる(); }
  var 見た = 道具.しまう.読む('見た', {}); if (!見た || typeof 見た !== 'object') 見た = {}; // この端末の中だけ: {スレid: 読んだレスの時}
  function 新しいか(s) { return 最後の時(s) > (+見た[s.id] || 0); }
  function 読んだ(s) { var t = 最後の時(s); if ((+見た[s.id] || 0) >= t) return; 見た[s.id] = t; var 出 = {}; 帳.スレ.forEach(function (y) { if (見た[y.id]) 出[y.id] = 見た[y.id]; }); 見た = 出; 道具.しまう.書く('見た', 見た); 知らせる(); }
  function 知らせる() { 聞き手.forEach(function (f) { try { f(); } catch (e) { } }); }
  function 二(n) { return ('0' + n).slice(-2); }
  function 日時(t) { var d = new Date(t); return (d.getFullYear() !== new Date().getFullYear() ? d.getFullYear() + '/' : '') + 二(d.getMonth() + 1) + '/' + 二(d.getDate()) + '(' + '日月火水木金土'.charAt(d.getDay()) + ') ' + 二(d.getHours()) + ':' + 二(d.getMinutes()); }

  // ---------- 面
  var 面 = document.createElement('section'); 面.className = 'ch-外面 ur-面';
  var 頭 = 要('div', 'ch-外頭 ur-頭', 面), 戻 = 要('button', 'ch-頭の戻る', 頭, '‹'); 戻.type = 'button';
  var 題 = 要('b', 'ur-題', 頭, ''), 残りボ = 要('button', 'ur-のこり', 頭); 残りボ.type = 'button'; 残りボ.hidden = true; 残りボ.onclick = 次の試しへ;
  var 札 = 道具.部品.札たち(面, [{ 名: 'スレ', 絵: '📋', 字: 'スレ一覧' }, { 名: '確', 絵: '🧪', 字: '確かめ' }, { 名: '取', 絵: '⭐', 字: 'とっておき' }, { 名: '考', 絵: '💭', 字: '好みの帳' }], function (n) { 今 = n; スレ = ''; 確組 = ''; 済み開き = false; if (開いた) { 描く(); 巻き.scrollTop = 0; } });
  var 巻き = 要('div', 'ur-巻き', 面), 今 = 'スレ', スレ = '', 絞り = '', 一覧の上 = 0, 考えの子 = '', 確組 = '', 済み開き = false, 後開き = false;
  var 戻し帯 = 要('div', 'ur-戻し', 面); 戻し帯.hidden = true; var 戻し針 = 0;
  function 消した(字, 戻すと) { 戻し帯.textContent = ''; 要('span', '', 戻し帯, 字); 道具.部品.ボタン(戻し帯, { 字: '元に戻す', 形: '小', 押す: function () { 戻し帯.hidden = true; 戻すと(); } }); 戻し帯.hidden = false; clearTimeout(戻し針); 戻し針 = setTimeout(function () { 戻し帯.hidden = true; }, 8000); }
  戻.onclick = function () { if (スレ) { スレ = ''; 描く(); 巻き.scrollTop = 一覧の上; } else if (借り手.戻る) 借り手.戻る(); };
  function 描く() {
    if (!開いた) return; var 上 = 巻き.scrollTop, s = スレ && 見えるスレ().filter(function (x) { return x.id === スレ; })[0]; if (スレ && !s) スレ = '';
    巻き.textContent = ''; 面.toggleAttribute('data-スレ', !!s); 戻.setAttribute('aria-label', s ? 'スレ一覧へ' : '部屋の一覧へ'); 題.textContent = s ? s.題 : 今 === '確' ? '🧪 確かめ' : '🚪 みんなの裏の掲示板';
    残りを描く(s); if (s) スレを描く(s); else if (今 === '確') 確かめを描く(); else if (今 === '取') 取を描く(); else if (今 === '考') 考えを描く(); else 一覧を描く();
    巻き.scrollTop = 上;
  }
  function 開くスレ(id, 目当て) {
    一覧の上 = 巻き.scrollTop; スレ = id; 開いた試し = {}; 前の飛び先 = ''; 直し開き = false; 描く(); 巻き.scrollTop = 0; var s = 帳.スレ.filter(function (x) { return x.id === id; })[0]; if (s) 読んだ(s);
    if (目当て) 飛ぶ(目当て);
  }
  function 飛ぶ(鍵) { var e = [].filter.call(巻き.querySelectorAll('.ur-レス'), function (x) { return x.getAttribute('data-鍵') === 鍵; })[0]; if (!e) return; 巻き.scrollTop += e.getBoundingClientRect().top - 巻き.getBoundingClientRect().top - 8; e.classList.add('ur-光'); setTimeout(function () { e.classList.remove('ur-光'); }, 1600); }
  function 一覧を描く() {
    var 全 = 見えるスレ(); if (!全.length) { 絞り = ''; var 空 = 要('div', 'zd-空', 巻き); 要('b', '', 空, 'まだスレは無いよ'); 要('p', '', 空, '5人がその日のことを、少しずつ書いていくよ。'); return; }
    if (絞り && !見えるスレ(絞り).length) 絞り = ''; var L = 見えるスレ(絞り), ある = 種類たち.filter(function (k) { return 見えるスレ(k[0]).length; });
    // 種類で絞る: ある種類だけ札にする（1種類しか無ければ 出さない）。数は まだ読んでいないスレ（ノーツには出さない）
    if (ある.length > 1) { var 絞 = 要('div', 'ur-絞り', 巻き); 絞.setAttribute('role', 'group'); 絞.setAttribute('aria-label', '種類で絞る'); [['', '']].concat(ある).forEach(function (k) {
      var b = 要('button', 'ur-絞', 絞, k[0] ? k[1] + ' ' + 類の名(k[0]) : 'すべて'), 新 = k[0] ? 見えるスレ(k[0]).filter(新しいか).length : 0; b.type = 'button'; b.setAttribute('data-種類', k[0]); b.setAttribute('aria-pressed', String(絞り === k[0]));
      if (新 && k[0] !== 'ノーツ') 要('span', 'ur-絞の数', b, String(新)).setAttribute('aria-label', 'まだ読んでいないスレ ' + 新);
      b.onclick = function () { 絞り = k[0]; 描く(); 巻き.scrollTop = 0; };
    }); }
    if (絞り === 'ノーツ' && 試しの残り()) { var 残字 = 要('button', 'ur-案内 ur-残り', 巻き, '🧪 試し あと' + 試しの残り() + 'こ　まとめて見る ›'); 残字.type = 'button'; 残字.onclick = function () { 札.選ぶ('確'); }; }
    var 列 = 要('div', 'ur-スレたち', 巻き);
    L.forEach(function (s, i) {
      var b = 要('button', 'ur-スレ', 列); b.type = 'button'; if (新しいか(s)) b.setAttribute('data-新', '');
      要('span', 'ur-スレの番', b, String(i + 1)); var 体 = 要('span', 'ur-スレの体', b); var 題字 = 要('span', 'ur-スレの題', 体), 類 = 種類(s), 絵 = 種類たち.filter(function (k) { return k[0] === 類; })[0][1]; 要('span', 'ur-類', 題字, 絵 + ' ' + 類の名(類)).setAttribute('data-種類', 類); 要('span', 'ur-題字', 題字, s.題 + ' (' + s.レ.length + ')'); if (s.レ.some(function (r) { return 旅の人.indexOf(r.だ) >= 0 && !消えた(r.鍵); })) { var 旅 = 要('span', 'ur-旅の印', 題字, '🎒'); 旅.title = '旅の3人が来ている'; 旅.setAttribute('aria-label', '旅の3人が来ている'); }
      var 末 = s.レ.filter(function (r) { return !消えた(r.鍵); }).pop(); 要('span', 'ur-スレの末', 体, 日時(最後の時(s)) + (s.様 ? (様を組む(s).わけ.length ? '　🚫 外に出さない' : '　4コマ　' + s.レ.map(function (r) { return r.だ; }).filter(function (n, i, L) { return L.indexOf(n) === i; }).join('・')) : s.板 ? '　直し' + s.直.length + 'つ' + (試したち(s).length ? '　🧪 試し ' + 試したち(s).filter(function (x) { return 試しの印(x.鍵)[0]; }).length + '/' + 試したち(s).length : '') : 末 ? '　' + 末.だ + '「' + 末.文.replace(/^(?:>>\d+\s*)+/, '') + '」' : ''));
      b.onclick = function () { 開くスレ(s.id); };
    });
    案内();
  }
  // 書いた量（12-23 けんじ「書いた量もカウントしておいて」）: この端末で数えるだけ
  function 量の字(L) { var レ数 = 0, 字 = 0; L.forEach(function (s) { レ数 += s.レ.length; s.レ.forEach(function (r) { 字 += r.文.length; }); 字 += s.題.length + (s.直 || []).reduce(function (n, x) { return n + x.字.length + (x.試 || []).reduce(function (m, t) { return m + t.字.length; }, 0); }, 0); }); return (L.length > 1 ? L.length + 'スレ・' : '') + レ数 + 'レス・' + 字.toLocaleString('ja-JP') + '字'; }
  function 案内() { var L = 見えるスレ(絞り); if (L.length) 要('p', 'ur-案内', 巻き, '✍ ここまでに書いた量: ' + 量の字(L)); }
  function レスを描く(親, o) { // o = {番, だ, 文, 時, 鍵, s}
    var e = 要('article', 'ur-レス', 親); e.setAttribute('data-鍵', o.鍵); e.setAttribute('data-だ', 消えた(o.鍵) ? '' : o.だ); var 消 = 消えた(o.鍵), 上 = 要('div', 'ur-レスの頭', e);
    if (o.番) 要('span', 'ur-番', 上, String(o.番)); if (!消) 上.appendChild(道具.泡.顔の丸(旅の顔[o.だ] || o.だ, { 大きさ: 24 }));
    要('b', 'ur-名', 上, 消 ? '消した書きこみ' : o.だ); if (!消 && 旅の人.indexOf(o.だ) >= 0) 要('span', 'ur-旅', 上, '旅の人'); if (o.顔) 要('span', 'ur-日', 上, 消 ? '' : 様の形.表情[o.顔] + ' ' + o.顔); else 要('span', 'ur-日', 上, 日時(o.時) + (消 ? '' : ' ID:' + (印の字[o.だ] || 'yado')));
    if (!消 && 取ってある(o.鍵)) 要('span', 'ur-星', 上, '⭐');
    var ボ = 要('button', 'ur-他', 上, '⋯'); ボ.type = 'button'; ボ.setAttribute('aria-label', 'この書きこみを 取っておく・消す');
    ボ.onclick = function () { 選ぶ(ボ, o); };
    if (消) return e;
    var 本 = 要('p', 'ur-文', e); String(o.文).split(/(>>\d+)/).forEach(function (t) {
      var m = /^>>(\d+)$/.exec(t); if (!m || !o.s) { if (t) 本.appendChild(document.createTextNode(t)); return; }
      var 先 = o.s.レ[+m[1] - 1], a = 要('button', 'ur-返', 本, t); a.type = 'button'; if (先) a.onclick = function () { 飛ぶ(先.鍵); }; else a.disabled = true;
    });
    return e;
  }
  function 選ぶ(元, o) {
    var 消 = 消えた(o.鍵), 取 = 取ってある(o.鍵), 候 = o.鍵のみ ? [{ 名: '⭐ とっておきから外す' }] : 消 ? [{ 名: '↩ 元に戻す' }] : [{ 名: 取 ? '⭐ とっておきから外す' : '⭐ 取っておく' }, { 名: '🗑 この書きこみを消す' }];
    道具.部品.選ぶ札(元, { 候補: 候, 選んだ: function (n) {
      if (/外す/.test(n)) 印を付ける('取', o.鍵, 0); else if (/取っておく/.test(n)) { 印を付ける('取', o.鍵, 1, { 題: o.s.題, スレ: o.s.id, だ: o.だ, 文: o.文, 時: o.時 }); 道具.知らせ.出す('⭐ とっておきに入れたよ'); }
      else if (/元に戻す/.test(n)) 印を付ける('消', o.鍵, 0); else { 印を付ける('消', o.鍵, 1); 消した('書きこみを消したよ', function () { 印を付ける('消', o.鍵, 0); }); }
    } });
  }
  // 外の話の札: 元のスレへのリンク・要点・名場面。スレのいちばん上に出す
  function 外を描く(x) {
    var 箱 = 要('section', 'ur-外の札', 巻き), a = 要('button', 'ur-外', 箱, '🌏 ' + x.名); a.type = 'button'; a.onclick = function () { if (!道具.小窓.外で開く(x.先)) 道具.知らせ.出す('新しいタブが開けなかったよ。もう一度押してみてね'); };
    (x.要 || []).forEach(function (t) { 要('p', 'ur-要', 箱, '・' + t); }); (x.引 || []).forEach(function (t) { 要('blockquote', 'ur-引', 箱, t); });
    if ((x.要 || []).length) 要('p', 'ur-日', 箱, 'まとめ: ヒナタ');
  }
  // ---------- 試し〇
  function 試したち(s) { var 出 = []; (s.直 || []).forEach(function (x, i) { (x.試 || []).forEach(function (t, j) { if (t.済) return; var k = (x.鍵 || s.id + '/' + i) + 't' + j, 置 = (s.置 || {})[k]; if (!置 || 置[0] !== 'なし') 出.push({ 鍵: k, 直: x, 試: t, s: s, 置: 置 ? 置[0] : '' }); }); }); return 出; }
  function 二字(t) { var m = {}; t = String(t).replace(/[\s、。・「」『』〇！？!?（）()>\d]/g, ''); for (var i = 0; i < t.length - 1; i++) { var w = t.substr(i, 2); if (!/^[ぁ-ん]{2}$/.test(w)) m[w] = 1; } return m; }
  // どのレスの下に出すか: {レスの鍵: [試し…]}。決めてある所 → 無ければ 同じ荷のレスのうち 言葉の重なりが多い所（1つのレスに重ねない）
  function 試しの置き場(s) {
    var 表 = {}, L = 試したち(s), ある = {}; s.レ.forEach(function (r) { ある[r.鍵] = 1; }); L.forEach(function (x) { if (ある[x.置]) (表[x.置] = 表[x.置] || []).push(x); });
    L.forEach(function (x) {
      if (ある[x.置]) return; var 荷 = x.鍵.split('/')[0], 候 = s.レ.filter(function (r) { return r.鍵.split('#')[0] === 荷; }), 語 = 二字(x.直.字 + x.試.字 + x.試.開), 良 = null, 点 = 0; if (!候.length) 候 = s.レ;
      候.forEach(function (r) { var w = 二字(r.文), n = Object.keys(w).filter(function (k) { return 語[k]; }).length - (表[r.鍵] || []).length * 2; if (n > 点) { 点 = n; 良 = r; } });
      if (!良) 良 = 候.filter(function (r) { return !表[r.鍵]; }).pop() || 候[候.length - 1]; var k = 良 ? 良.鍵 : ''; (表[k] = 表[k] || []).push(x);
    });
    return 表;
  }
  function 試しの印(k) { var v = 帳.試[k] || 帳.試[代表().試[k]]; return Array.isArray(v) ? v : [0, 0, '']; }
  function 試しの残り() { return 見えるスレ('ノーツ').reduce(function (n, s) { return n + 試したち(s).filter(function (x) { return !試しの印(x.鍵)[0]; }).length; }, 0); }
  // 待ち = { 鍵々: {鍵: 印を押した時}, 送: {番, 時, 鍵々} }。送り = {鍵: '1' か '2一言'}（渡せた分。同じ印は二度送らない）。どちらも この端末の中だけ
  var 静かな間 = 18e4, 残りの間 = 2e4, 試し時計 = 0, 送り中 = 0, 届けの様子 = 道具.しまう.読む('試しの様子', null) || {}; if (typeof 届けの様子.様子 === 'string') 届けの様子 = { セツナ: 届けの様子 };
  // 宛は いつも Duet のセツナ（版15）。送 = {宛: {番, 鍵々}}。宛 '愛莉' は 版14 までに出した手紙の様子が あとから届いた時のためだけ
  var 件の宛 = { 試し: 'セツナ', '試し・愛莉': '愛莉' };
  function 待ちを読む() { var m = 道具.しまう.読む('試しの待ち', null); m = m && m.鍵々 && typeof m.鍵々 === 'object' ? m : { 鍵々: {} }; if (m.送 && m.送.番) m.送 = { セツナ: m.送 }; m.送 = m.送 || {}; return m; }
  function 様子を置く(y) { 届けの様子 = { セツナ: y }; 道具.しまう.書く('試しの様子', 届けの様子); 様子の字(); }
  function 値(k) { var v = 試しの印(k); return v[0] ? v[0] + (v[0] >= 2 ? v[2] || '' : '') : ''; }
  function あとで届ける(間) { clearTimeout(試し時計); 試し時計 = setTimeout(試しを届ける, 間); }
  function 試しを付ける(k, v, 言, まとめて) { // まとめて: 何個か続けて付ける時は、描くのは呼んだ側が1回
    var 時 = Math.max(Date.now(), (+試しの印(k)[1] || 0) + 1), m = {}, 待 = 待ちを読む(), 送り = 道具.しまう.読む('試しの送り', {}) || {}; m[k] = [v, 時, String(言 || '').replace(/\s+/g, ' ').trim().slice(0, 200)];
    帳 = 合わせる(帳, { スレ: [], 消: {}, 取: {}, 試: m }); // 門へ書くのは 届ける の時に1回
    if (値(k) === (送り[k] || '') && !Object.keys(待.送).some(function (宛) { return (待.送[宛].鍵々 || {})[k] !== undefined; })) delete 待.鍵々[k]; else 待.鍵々[k] = 時;
    道具.しまう.書く('試しの待ち', 待); var 手 = 道具.しまう.読む('試しの手元', {}) || {}; 手[k] = m[k]; 道具.しまう.書く('試しの手元', 手);
    様子を置く(Object.keys(待.鍵々).length ? { 様子: 'まとめ中', 時: Date.now() } : null); あとで届ける(静かな間); if (!まとめて) { 描く(); 知らせる(); }
  }
  function 試しを届ける() {
    clearTimeout(試し時計); 試し時計 = 0; 帳を書く(帳, 形(帳を読む())); 道具.しまう.書く('試しの手元', null); if (送り中 && Date.now() - 送り中 < 12e4) { あとで届ける(残りの間); return; } // 前の1通の返事がまだ。同じ印を2通に入れない
    var 待 = 待ちを読む(), 行々 = [], 鍵々 = {}, 全 = {}; 帳.スレ.forEach(function (s) { if (s.板) 試したち(s).forEach(function (x) { 全[x.鍵] = x; }); }); 新前たち().forEach(function (x) { 全[x.鍵] = x; });
    Object.keys(待.鍵々).forEach(function (k) {
      var x = 全[k], v = 試しの印(k); if (!x) { delete 待.鍵々[k]; return; } 鍵々[k] = 値(k);
      行々.push('・' + (v[0] === 1 ? '〇' : v[0] === 2 ? 'ちがった' : v[0] === 3 ? 'えらんだ「' + v[2] + '」' : '印を取り消した') + '｜' + x.直.版.join('・') + '｜' + x.試.字 + (x.s.問 ? '（確かめ「' + x.直.字 + '」' + x.鍵 + '）' : '（ノーツ「' + x.s.題 + '」' + x.s.id + ' の「' + x.直.字 + '」）') + (x.直.係 ? '｜係: ' + x.直.係 : '') + (v[0] === 2 && v[2] ? '\n　けんじの一言: ' + v[2] : '') + (x.新 && v[0] === 1 ? '\n　→ 片づけ: node dasu.js 片づけ ' + x.新.鍵 : x.新 && v[0] === 2 ? '\n　→ 直しの頼み' + (x.新.組.length ? '（いまは「' + (新前.前か(x.新.鍵) ? '前' : '新') + '」で動いている）' : '') : ''));
    });
    var 番 = Date.now(); 待.送 = 行々.length ? { セツナ: { 番: 番, 鍵々: 鍵々 } } : {}; 道具.しまう.書く('試しの待ち', 待); // 渡せたと分かるまで 待ち は消さない（途中で閉じても 次に開いた時にもう一度）
    if (!行々.length) return; 送り中 = 番;
    道具.掲示板.出す(道具.合図.答えを送る, { 文: '【宛先: セツナ】（試しの結果 = アップデートノーツの「試し〇」。宿の話には出ない裏の手紙なので、宿への返事は要らないよ）\n' + 行々.join('\n'), 件: 行々.length, 裏: true, 宛: 'セツナ', 件名: '試し', 版: 番 });
  }
  道具.掲示板.聞く(道具.合図.裏の手紙の様子, function (d) {
    var 宛 = d && 件の宛[d.件]; if (!宛) return; var 待 = 待ちを読む(), 送 = 待.送[宛]; if (宛 === 'セツナ' && d.様子 !== '送っている' && +d.版 === 送り中) 送り中 = 0;
    if (/^(届けた|貯めた|送り直し中|受けとった)$/.test(d.様子) && 送 && +送.番 === +d.版) {
      var 送り = 道具.しまう.読む('試しの送り', {}) || {}; Object.keys(送.鍵々).forEach(function (k) { delete 送り[k]; 送り[k] = 送.鍵々[k]; if (値(k) === 送.鍵々[k]) delete 待.鍵々[k]; });
      var 並 = Object.keys(送り); 並.slice(0, Math.max(0, 並.length - 200)).forEach(function (k) { delete 送り[k]; }); 道具.しまう.書く('試しの送り', 送り); if (d.様子 === '送り直し中') 待.預 = { 番: 送.番, 鍵々: 送.鍵々 }; delete 待.送[宛]; 道具.しまう.書く('試しの待ち', 待);
      if (Object.keys(待.鍵々).length && !Object.keys(待.送).length && !試し時計) あとで届ける(静かな間);
    } else if (d.様子 === '届かなかった' && 待.預 && +待.預.番 === +d.版) { // 宿が何度か送り直しても だめだった分は、待ちへ戻す（「もう一度届ける」と 次に開いた時に出る）
      var 送り2 = 道具.しまう.読む('試しの送り', {}) || {}; Object.keys(待.預.鍵々).forEach(function (k) { if (送り2[k] !== 待.預.鍵々[k]) return; delete 送り2[k]; 待.鍵々[k] = 待.鍵々[k] || Date.now(); }); delete 待.預; 道具.しまう.書く('試しの送り', 送り2); 道具.しまう.書く('試しの待ち', 待);
    }
    if (宛 === 'セツナ') 様子を置く({ 様子: 試し時計 && Object.keys(待.鍵々).length && !/^(送っている|届かなかった|鍵がない)$/.test(d.様子) ? 'まとめ中' : String(d.様子 || ''), 時: +d.時 || Date.now() });
  });
  { var 手元の印 = 道具.しまう.読む('試しの手元', null); if (手元の印 && typeof 手元の印 === 'object') 帳 = 合わせる(帳, { スレ: [], 消: {}, 取: {}, 試: 手元の印 }); }
  { var 戻った = false; try { 戻った = !!sessionStorage.getItem('宿/新前へ戻る'); } catch (e) { } if (Object.keys(待ちを読む().鍵々).length) あとで届ける(戻った ? 静かな間 : 残りの間); } // 前に閉じた時に残った分
  document.addEventListener('visibilitychange', function () { if (document.hidden && 試し時計 && !替え中) 試しを届ける(); });
  // 見まわりは 1日2回（昼と夜）。ためている間も 出したあとも、けんじから見れば同じ「次の見まわりで受けとる」。15時間（見まわりのいちばん長い間）を過ぎた分は 届けたよ
  var 次の見まわり = '次の見まわり（昼と夜）で、セツナがまとめて受けとるよ', 様子の言葉 = { まとめ中: 次の見まわり, 送っている: 次の見まわり, 届けた: 次の見まわり, 貯めた: 次の見まわり, 受けとった: 次の見まわり, 送り直し中: '電波がとぎれたので、宿が送り直しているよ', 届かなかった: '届かなかったよ', 鍵がない: '鍵がまだないので届けられないよ' };
  function 様子の字() {
    [].forEach.call(巻き.querySelectorAll('.ur-届け'), function (行) {
      var y = 届けの様子.セツナ, s = y && y.様子; 行.textContent = '';
      要('span', '', 行, '📮 ' + (!s || (様子の言葉[s] === 次の見まわり && s !== 'まとめ中' && Date.now() - y.時 > 15 * 36e5) ? '届けたよ' : 様子の言葉[s] || s));
      if (s === '届かなかった' || s === '鍵がない') 道具.部品.ボタン(行, { 字: 'もう一度届ける', 形: '小', 押す: 試しを届ける });
    });
  }
  var 書きかけ = {}, 開いた欄 = '', あとで描く = false;
  function そっと描く() { var a = document.activeElement; if (a && a.tagName === 'INPUT' && 巻き.contains(a)) { あとで描く = true; return; } 描く(); } // 一言を打っている間は 描き直さない
  // 試し: たたんだ「🧪 試し」。押すと その場で開く
  var 開いた試し = {}, 前の飛び先 = '', 直し開き = false;
  function 試しを描く(親, x) {
    var v = 試しの印(x.鍵), 開 = !!開いた試し[x.鍵], 包 = 要('div', 'ur-試し', 親); 包.setAttribute('data-印', String(v[0])); 包.setAttribute('data-試', x.鍵);
    var 戸 = 要('button', 'ur-試しの戸', 包, (v[0] === 1 ? '✅ 試し〇' : v[0] === 2 ? '✗ ちがった' : v[0] === 3 ? '✅ ' + v[2] : '🧪 試し') + (開 ? ' ▴' : ' ▾')); 戸.type = 'button'; 戸.setAttribute('aria-expanded', String(開)); 戸.onclick = function () { if (開) delete 開いた試し[x.鍵]; else 開いた試し[x.鍵] = 1; 前の飛び先 = x.鍵; 描く(); };
    if (開) 試しの中を描く(要('div', 'ur-試しの中', 包), x);
  }
  // 手順・印・開く・ちがった の一式。スレの中（試しを描く）と 確かめの面（確かめを描く）で同じ物を使う。付けた(前の印) は 印を付けたあとに来る
  function 試しの中を描く(箱, x, 付けた) {
    var v = 試しの印(x.鍵), 付ける = function (n, 言) { var 前 = v.slice(); 試しを付ける(x.鍵, n, 言); if (x.新 && x.新.組.length && n === 2 && !新前.前か(x.新.鍵)) return 新前を替える(x, true); if (付けた && n) 付けた(x, 前, n, 言); };
    要('p', 'ur-試しの字', 箱, x.試.字); if (x.直.所) 要('p', 'ur-直しの所', 箱, '📍 ' + 所の字(x.直)); if (x.新 && x.新.組.length) {
      var 今前 = 新前.前か(x.新.鍵), 替 = 要('div', 'ur-新前', 箱); 替.setAttribute('role', 'group'); 替.setAttribute('aria-label', '新と前の切りかえ');
      [['新', false], ['前', true]].forEach(function (g) { var b = 要('button', '', 替, g[0]); b.type = 'button'; b.setAttribute('aria-pressed', String(今前 === g[1])); b.onclick = function () { if (今前 !== g[1]) 新前を替える(x, g[1]); }; });
    }
    var 列 = 要('div', 'ur-試しの列', 箱);
    if (x.試.選) x.試.選.forEach(function (字) { var 選んだ = v[0] === 3 && v[2] === 字, b = 道具.部品.ボタン(列, { 絵: 選んだ ? '✅' : '', 字: 字, 形: '普', 押す: function () { 開いた欄 = ''; 付ける(選んだ ? 0 : 3, 選んだ ? '' : 字); } }); b.classList.add('ur-選'); b.setAttribute('aria-pressed', String(選んだ)); });
    else { var 丸 = 道具.部品.ボタン(列, { 絵: v[0] === 1 ? '✅' : '⭕', 字: '試し〇', 形: '普', 押す: function () { 開いた欄 = ''; 付ける(v[0] === 1 ? 0 : 1, ''); } }); 丸.classList.add('ur-丸'); 丸.setAttribute('aria-pressed', String(v[0] === 1)); }
    var 開品 = x.試.開 === 'デザイン帳' ? 'お絵かき' : x.試.開; /* 前の入口は「絵」の窓へ（01-01。品の鍵は お絵かき） */ if (開品 && 道具.画面.品がある(開品)) 道具.部品.ボタン(列, { 字: '開く ›', 形: '小', 題: (開品 === 'お絵かき' ? '絵' : 開品) + ' を開く', 押す: function () { 道具.画面.品を開く(開品); } });
    var 違 = 要('button', 'ur-違', 列, x.試.選 ? 'ほかの答え' : 'ちがった'); 違.type = 'button'; 違.setAttribute('aria-pressed', String(v[0] === 2));
    違.onclick = function () { if (v[0] === 2) { 開いた欄 = ''; 付ける(0, ''); return; } 開いた欄 = 開いた欄 === x.鍵 ? '' : x.鍵; 描く(); var i = 巻き.querySelector('.ur-一言 input'); if (i) i.focus(); };
    if (v[0] === 2 && v[2]) 要('p', 'ur-直しの所', 箱, '✗ ' + v[2]);
    if (v[0]) 要('p', 'ur-直しの版 ur-届け', 箱);
    if (開いた欄 !== x.鍵) return;
    var 欄 = 要('form', 'ur-一言', 箱), i = 道具.部品.欄(欄, { 字: x.試.選 ? 'どんな感じがいい？' : 'どうちがった？（書かなくても送れるよ）', 値: 書きかけ[x.鍵] || '' }); i.maxLength = 200;
    i.oninput = function () { 書きかけ[x.鍵] = i.value; }; i.onblur = function () { if (あとで描く) { あとで描く = false; setTimeout(描く, 250); } };
    var 送 = 道具.部品.ボタン(欄, { 字: '送る', 形: '小' }); 送.type = 'submit'; 欄.onsubmit = function (e) { e.preventDefault(); 開いた欄 = ''; delete 書きかけ[x.鍵]; 付ける(2, i.value); };
  }
  // ---------- 🧪 確かめ: まだの試しだけを1つの面に（版14）
  // この小窓で確かめられるか: 版の番号は橋に無いので、その版で増えた口で見る（v3.4 = 指紋・v3.5 = イヤホンのマイク）。前の版の分は いつでもよい
  function 小窓の試しか(x) { return /小窓を入れ直/.test(x.試.字) || x.直.版.every(function (v) { return /^小窓/.test(v); }); } // 宿と小窓の両方で直した分は、試しの字で見分ける
  function 小窓が要る(x) {
    if (!小窓の試しか(x)) return false; var m = /小窓 ?v(\d+)\.(\d+)/.exec(x.直.版.join('・')), n = m ? +m[1] * 100 + +m[2] : 0; if (n < 304) return false; var k = window.YadoKomado;
    try { return !(n >= 305 ? k && typeof k.earMic === 'function' : k && typeof k.yubiState === 'function'); } catch (e) { return true; }
  }
  var 確の組 = [['新', '🆕', '新しくした所'], ['えらぶ', '❓', '答えを選ぶ'], ['小窓', '📱', '小窓'], ['話', '💬', 'チャット'], ['声', '🎤', '声とマイク'], ['部屋', '🧸', '部屋と服'], ['道具', '🧰', '道具'], ['設定', '⚙', '設定と画面']];
  function 組は(x) {
    if (x.新) return '新';
    var 開 = x.試.開, 題 = x.s.問 ? x.直.字 : x.s.題, t = x.試.字 + ' ' + (x.直.所 || '') + (x.s.問 ? ' ' + 題 : ''); if (x.試.選) return 'えらぶ'; if (小窓の試しか(x)) return '小窓'; if (開 === '設定') return '設定'; if (/^(試着室|着せ替え|動画を服にする|動画を作る)$/.test(開)) return '部屋';
    if (/マイク|声|🔊|寝息|ささやき|耳かき/.test(t + 題)) return '声'; if (開 && 道具.画面.品がある(開)) return '道具'; if (/回せる|マスコット|🧊|試着室/.test(t)) return '部屋';
    if (/⚙ 設定|設定を開|ランタン|払|窓を|宿の画面ぜんぶ/.test(t)) return '設定'; if (/チャット|LINE|吹き出し|愛莉に|左の板|左の木の板|部屋|話の|返事/.test(t)) return '話'; return '道具';
  }
  // 新しくした所（版16）: 直した塊の「新」と「前」を けんじが実機で くらべる行。表は 宿の新前（index.html。書くのは narabe.js）
  var 新前 = window.宿の新前 || { 表: [], 前か: function () { return false; }, わけ: function () { return {}; } }, 替え中 = false, 新前へ戻る = '宿/新前へ戻る';
  function 新前たち() { return 新前.表.map(function (y) { return { 鍵: '新/' + y.鍵, 新: y, 直: { 字: y.題, 所: y.所 || '', 版: [y.鍵], 係: '' }, 試: { 字: y.する + '。〇なら: ' + y.丸, 開: y.開 || '' }, s: { 問: true, 題: '新しくした所', id: '新前', レ: [] }, 置: '' }; }); }
  function 新前を替える(x, 前) {
    if (!新前.替える(x.新.鍵, 前)) { 道具.知らせ.出す('この端末に覚えられなくて、替えられなかったよ'); return; }
    if (window.宿の手が離せない && window.宿の手が離せない()) { 道具.知らせ.出す('手があいて、次に開いた時に「' + (前 ? '前' : '新') + '」になるよ'); 描く(); return; }
    替え中 = true; try { sessionStorage.setItem(新前へ戻る, '1'); } catch (e) { } 道具.知らせ.出す('「' + (前 ? '前' : '新') + '」に替えるね'); setTimeout(新前.読み直す, 500);
  }
  function 確かめ全部() { var 出 = 新前たち(); 確かめるスレ().forEach(function (s) { 試したち(s).forEach(function (x) { 出.push(x); }); }); return 出; }
  function まだか(x) { return !試しの印(x.鍵)[0]; }
  function 確かめの残り() { return 確かめ全部().filter(function (x) { return まだか(x) && !小窓が要る(x); }).length; }
  function 印の言葉(n, 言) { return n === 1 ? '〇にしたよ' : n === 3 ? '「' + 言 + '」にしたよ' : 'ちがった、にしたよ'; }
  function 付けた時(x, 前, n, 言) { 消した(印の言葉(n, 言), function () { 試しを付ける(x.鍵, 前[0] || 0, 前[2] || ''); }); }
  function 確かめの札(親, x) {
    var c = 要('article', 'ur-確', 親); c.setAttribute('data-試', x.鍵); c.setAttribute('data-印', String(試しの印(x.鍵)[0])); var 頭 = 要(x.s.問 ? 'p' : 'button', 'ur-確の題', c, x.s.問 ? x.直.字 : x.s.題 + ' ›');
    if (!x.s.問) { 頭.type = 'button'; 頭.setAttribute('aria-label', 'ノーツ「' + x.s.題 + '」を読む'); 頭.onclick = function () { 開くスレ(x.s.id, x.置); }; }
    試しの中を描く(c, x, 付けた時);
  }
  function 確かめを描く() {
    var 全 = 確かめ全部(), まだ = 全.filter(まだか), 今の = まだ.filter(function (x) { return !小窓が要る(x); }), 後 = まだ.filter(小窓が要る), 済 = 全.filter(function (x) { return !まだか(x); });
    var 並 = function (L) { return L.sort(function (a, b) { return a.鍵 < b.鍵 ? 1 : a.鍵 > b.鍵 ? -1 : 0; }); }, 組々 = 確の組.map(function (k) { return [k, 並(今の.filter(function (x) { return 組は(x) === k[0]; }))]; }).filter(function (g) { return g[1].length; });
    if (確組 && !組々.some(function (g) { return g[0][0] === 確組; })) 確組 = '';
    var 上 = 要('div', 'ur-確の頭', 巻き); 要('b', 'ur-確の数', 上, 今の.length ? 'あと' + 今の.length + 'こ' : '✅ ぜんぶ済み'); 要('span', 'ur-日', 上, 済.length ? '済んだ分 ' + 済.length + 'こ' : '');
    if (届けの様子.セツナ) 要('p', 'ur-直しの版 ur-届け', 巻き);
    if (組々.length > 1) { var 絞 = 要('div', 'ur-絞り', 巻き); 絞.setAttribute('role', 'group'); 絞.setAttribute('aria-label', '場所で絞る'); [[['', '', 'すべて'], 今の]].concat(組々).forEach(function (g) {
      var b = 要('button', 'ur-絞 ur-確の絞', 絞, (g[0][1] ? g[0][1] + ' ' : '') + g[0][2] + ' ' + g[1].length); b.type = 'button'; b.setAttribute('aria-pressed', String(確組 === g[0][0])); b.onclick = function () { 確組 = g[0][0]; 描く(); 巻き.scrollTop = 0; };
    }); }
    組々.forEach(function (g) {
      if (確組 && g[0][0] !== 確組) return; var 段 = 要('section', 'ur-確の段', 巻き), 題 = 要('div', 'ur-確の段の頭', 段); 要('b', '', 題, g[0][1] + ' ' + g[0][2]);
      var L = g[1].filter(function (x) { return !x.試.選 && !x.新; });
      if (L.length > 1) { var 皆 = 要('button', 'ur-違 ur-確の皆', 題, 'ここの' + L.length + 'こ ぜんぶ〇'); 皆.type = 'button'; 皆.onclick = function () { L.forEach(function (x) { 試しを付ける(x.鍵, 1, '', true); }); 描く(); 知らせる(); 消した(L.length + 'こ 〇にしたよ', function () { L.forEach(function (x) { 試しを付ける(x.鍵, 0, '', true); }); 描く(); 知らせる(); }); }; }
      g[1].forEach(function (x) { 確かめの札(段, x); });
    });
    if (後.length) たたみ('📱 新しい小窓を入れたら ' + 後.length + 'こ', 後開き, function () { 後開き = !後開き; }, 並(後));
    if (済.length) たたみ('✅ 済んだ分 ' + 済.length + 'こ', 済み開き, function () { 済み開き = !済み開き; }, 済.sort(function (a, b) { return 試しの印(b.鍵)[1] - 試しの印(a.鍵)[1]; }));
    様子の字();
  }
  function たたみ(字, 開, 替える, L) {
    var b = 要('button', 'ur-確の戸', 巻き, 字 + (開 ? ' ▴' : ' ▾')); b.type = 'button'; b.setAttribute('aria-expanded', String(開)); b.onclick = function () { 替える(); 描く(); }; if (開) L.forEach(function (x) { 確かめの札(巻き, x); });
  }
  function 所の字(x) { return x.所.replace('💬 チャット → 📣 アップデートノーツ', '💬 チャット → 🚪 裏口 → 📣 ノーツ'); } // 前の場所を書いた荷
  // ノーツの札: 何が変わったか を短く並べる。どこで見られるか・版は「くわしく」で
  function ノーツを描く(s) {
    var 箱 = 要('section', 'ur-外の札 ur-ノーツ', 巻き), 上 = 要('div', 'ur-ノの上', 箱); 要('b', 'ur-ノの頭', 上, '🛠 変わったこと');
    var く = 要('button', 'ur-くわしく', 上, 直し開き ? 'たたむ ▴' : 'くわしく ▾'); 箱.toggleAttribute('data-短', !直し開き); く.type = 'button'; く.setAttribute('aria-expanded', String(直し開き)); く.onclick = function () { 直し開き = !直し開き; 描く(); };
    s.直.forEach(function (x) { var r = 要('div', 'ur-直し', 箱); 要('p', 'ur-直しの字', r, '・' + x.字); if (!直し開き) return; if (x.所) 要('p', 'ur-直しの所', r, '📍 ' + 所の字(x)); 要('p', 'ur-直しの版', r, x.版.join('・') + (x.係 ? '　' + x.係 + 'の直し' : '')); });
  }
  // 頭の「試し のこり◯」: 押すと 次の答えていない試しへ（並んだ順。終わりまで行ったら 初めから）
  function 残りを描く(s) {
    var L = s && s.板 ? 試したち(s) : [], 残 = L.filter(function (x) { return !試しの印(x.鍵)[0]; }).length; 残りボ.hidden = !L.length; 残りボ.disabled = !残; 残りボ.textContent = 残 ? '🧪 試し\nのこり' + 残 : '✅ 試し\nぜんぶ済み'; 残りボ.setAttribute('aria-label', 残 ? '答えていない試しは あと' + 残 + '。次の試しへ' : '試しは ぜんぶ済み');
  }
  function 次の試しへ() {
    var L = [].map.call(巻き.querySelectorAll('.ur-試し'), function (e) { return [e.getAttribute('data-試'), e.getAttribute('data-印')]; }), i = L.findIndex(function (x) { return x[0] === 前の飛び先; }), 次 = L.slice(i + 1).concat(L.slice(0, i + 1)).filter(function (x) { return x[1] === '0'; })[0]; if (!次) return;
    前の飛び先 = 次[0]; 開いた試し[次[0]] = 1; 描く(); var e = [].filter.call(巻き.querySelectorAll('.ur-試し'), function (x) { return x.getAttribute('data-試') === 次[0]; })[0], レ = e.previousElementSibling; while (レ && !レ.classList.contains('ur-レス')) レ = レ.previousElementSibling;
    巻き.scrollTop += (レ || e).getBoundingClientRect().top - 巻き.getBoundingClientRect().top - 8; e.classList.add('ur-光'); setTimeout(function () { e.classList.remove('ur-光'); }, 1600);
  }
  // お外様: 4コマ。コマごとに枠を1つ（絵の説明 → だれ・表情・言葉）
  function 様を描く(s) {
    var y = 様を組む(s), 札 = 要('p', 'ur-様の札', 巻き, y.わけ.length ? '🚫 このスレは外に出さないよ。' + y.わけ.join('、') : '🪟 外の人も読むスレ。外に出るのは、📣 発信 でOKを押した分だけ'), n = 0; 札.toggleAttribute('data-だめ', !!y.わけ.length);
    if (y.場) 要('p', 'ur-種 ur-場', 巻き, '📍 ' + y.場);
    y.コマ.forEach(function (k) { var 箱 = 要('section', 'ur-コマ', 巻き); if (k.絵) 要('span', '', 要('p', 'ur-コマの頭', 箱), k.絵); k.言.forEach(function (r) { var レ = s.レ[n++]; レスを描く(箱, { だ: レ.だ, 文: レ.文, 時: レ.時, 鍵: レ.鍵, s: s, 顔: r.表情 }); }); });
  }
  function スレを描く(s) {
    if (s.様) 様を描く(s); else {
    if (s.板) ノーツを描く(s); if (s.細) 要('p', 'ur-案内', 巻き, '話は古くなったのでしまって、残りの試しだけ置いてあるよ');
    if (s.外) 外を描く(s.外);
    var 試々 = s.板 ? 試しの置き場(s) : {}; (試々[''] || []).forEach(function (x) { 試しを描く(巻き, x); });
    s.レ.forEach(function (r, i) { if (i && r.時 !== s.レ[i - 1].時) 要('p', 'ur-追記', 巻き, '✎ ' + 日時(r.時) + ' 追記'); レスを描く(巻き, { 番: i + 1, だ: r.だ, 文: r.文, 時: r.時, 鍵: r.鍵, s: s }); (試々[r.鍵] || []).forEach(function (x) { 試しを描く(巻き, x); }); }); 様子の字(); }
    var 下 = 要('div', 'ur-下', 巻き); if (s.種) 要('p', 'ur-種', 下, '🌱 もとの出来事: ' + s.種);
    要('p', 'ur-種', 下, '✍ ' + 量の字([s]));
    道具.部品.ボタン(下, { 絵: '🗑', 字: 'このスレを消す', 形: '小', 押す: function () { var id = s.id; スレ = ''; 印を付ける('消', id, 1); 消した('スレを消したよ', function () { 印を付ける('消', id, 0); }); } });
  }
  function 取を描く() {
    var L = Object.keys(帳.取).filter(function (k) { return 取ってある(k) && 帳.取[k][2]; }).sort(function (a, b) { return 帳.取[b][1] - 帳.取[a][1]; });
    if (!L.length) { 道具.部品.空(巻き, '気に入った書きこみの「⋯」から、取っておけるよ'); return; }
    L.forEach(function (k) {
      var c = 帳.取[k][2], e = レスを描く(巻き, { だ: c.だ, 文: c.文, 時: c.時, 鍵: k, 鍵のみ: true }), 元 = 見えるスレ().some(function (s) { return s.id === c.スレ; });
      var a = 要(元 ? 'button' : 'span', 元 ? 'ur-外 ur-元' : 'ur-元', e, '「' + c.題 + '」より'); if (元) { a.type = 'button'; a.onclick = function () { 開くスレ(c.スレ, k); }; }
    });
  }
  function 考えを描く() {
    要('p', 'ur-案内', 巻き, '読んだ話や出来事から、それぞれがためた好きと嫌い。同じものが別の日に3回たまると「大事にしていること」に上がるよ。1人20行までで、古いものから入れ替わるの。みんなの雑談での話し方に、少しだけ混ざるよ。');
    var 出た = false; 子たち.forEach(function (n) {
      var L = 考え帳.行.filter(function (x) { return x.だ === n; }); if (!L.length) return; 出た = true;
      var 箱 = 要('section', 'ur-考', 巻き), 上 = 要('div', 'ur-考の頭', 箱); 上.appendChild(道具.泡.顔の丸(n, { 大きさ: 28 })); 要('b', '', 上, n); 要('span', 'ur-日', 上, L.length + '行');
      大事(n).forEach(function (g) { var c = 要('div', 'ur-大事', 箱); 要('b', '', c, '大事にしていること: ' + g.札); 要('p', 'ur-文', c, (g.種 === '好' ? '💛 ' : '💢 ') + g.文); });
      L.forEach(function (x) {
        var r = 要('div', 'ur-考の行', 箱), 体 = 要('div', 'ur-考の体', r), d = new Date(x.時); 要('p', 'ur-文', 体, (x.種 === '好' ? '💛 ' : x.種 === '嫌' ? '💢 ' : '💭 ') + (x.札 ? x.札 + '。' : '') + x.文); 要('span', 'ur-日', 体, (d.getMonth() + 1) + '/' + d.getDate() + (x.元 ? '　' + x.元 : ''));
        var b = 要('button', 'ur-他', r, '🗑'); b.type = 'button'; b.setAttribute('aria-label', 'この行を消す'); b.onclick = function () {
          var m = {}; m[x.id] = [1, Date.now()]; しまう考え(考えを合わせる(考え帳, { 行: [], 消: m })); 描く();
          消した(n + 'の好みを1つ消したよ', function () { var 戻 = {}; 戻[x.id] = [0, (+(考え帳.消[x.id] || [])[1] || Date.now()) + 1]; しまう考え(考えを合わせる(考え帳, { 行: [x], 消: 戻 })); 描く(); });
        };
      });
    });
    if (!出た) 道具.部品.空(巻き, 'まだ何も書いてないよ');
  }

  // 機械が 前に戻した分は「ちがった」を付けて届ける
  新前たち().forEach(function (x) { var y = 新前.わけ(x.新.鍵); if (y.わけ === '機' && !試しの印(x.鍵)[0]) 試しを付ける(x.鍵, 2, '新で宿が開かなかったので、機械が' + (y.前 ? '前に戻した' : '前と新を試した') + '（' + (y.言 || '') + '）', true); });
  道具.裏口.預ける(Object.freeze({
    面: function () { return 面; },
    様子: function () { var L = 見えるスレ(); return { 数: L.length, 確: 確かめの残り(), 新: L.some(function (s) { return !s.板 && 新しいか(s); }) }; }, // ノーツは 知らせない（けんじ「通知は無くていいよ」）
    見せる: function (o) { 借り手 = o || {}; 絞り = ''; 開いた欄 = ''; 開いた = true; スレ = ''; 札.選ぶ(借り手.札 === '確' ? '確' : 'スレ'); 見に行く(); },
    場所: function () { return スレ || (今 === '確' ? '確' : ''); }, 場所へ: function (id) { if (id === '確' || (!id && 今 === '確')) { スレ = ''; 札.選ぶ(id ? '確' : 'スレ'); return; } if (id && 帳.スレ.some(function (x) { return x.id === id; })) 開くスレ(id); else { スレ = ''; 描く(); 巻き.scrollTop = 一覧の上; } }, // 歩み（戻る・進む）
    しまう: function () { 開いた = false; スレ = ''; 巻き.textContent = ''; 戻し帯.hidden = true; },
    変わったら: function (f) { if (typeof f === 'function') 聞き手.push(f); },
    // 発信の塊が借りる: 外に出してよい お外様スレだけ（新しい順）。{id, 時, 題, 種, 場, コマ:[{名, 絵, 言:[{だれ, 言葉, 表情}]}×4]}。種 は外に出さない覚え書き。本音のスレは ここからは出ない
    お外様: function () { return 見えるスレ('お外様').map(function (s) { var y = 様を組む(s); return y.わけ.length ? null : { id: s.id, 時: s.時, 題: y.題, 種: y.種, 場: y.場, コマ: y.コマ }; }).filter(Boolean); },
    // 雑談の部屋が借りる: その子の 大事にしていること（無ければ いちばん新しい好み）を1つ。無ければ空
    考え: function (名) {
      var g = 大事(名)[0], x = g || 考え帳.行.filter(function (y) { return y.だ === 名 && 考えてよいか(y.文); })[0]; if (!x) return '';
      return (g ? '大事にしている' : '') + (x.種 === '好' ? '好き: ' : x.種 === '嫌' ? '嫌い: ' : '') + (x.札 ? x.札 + '。' : '') + x.文;
    }
  }));
});
