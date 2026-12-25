// 宿の広間 版26（12-22 ケンジ「タップされた時に出る固定の言葉は先に入れておけば再生するだけ」）: さわった時のひとことを、その子の声で言う（音がまだ無いセリフは字だけ。端末の声は使わない）
// 宿の広間 版25: 板で部屋が隠れている間は手をふるのを待ち、部屋が見えて立ち止まっている時に手をふる（スマホ）
// 宿の広間 版24: セツナのはじめの立ち位置を手前の空いた所に（ヒナタの後ろで、手をふる姿が隠れていた）
// 宿の広間 版23（12-22 ケンジ「どっちも実装しちゃおうか！」）: セツナの新しいポーズの絵2枚。手をふる＝宿を開いた時・しばらくぶりにもどった時・「ただいま」の時。からかう＝立ち止まっている時にたまに。
//   絵は出す時に初めて読む（はじめの読みこみは重くしない）。出している間だけ動く姿を隠し、歩く・話す・座る・止まる・着替えるで すぐもどす（動画には触らない）
// 宿の広間 版27（12-22 ケンジ「たまに立ち絵が出る。もうモーションになってるから立ち絵はいらない」）: ひとりでに出る 手をふる・からかう の止まった絵をやめた（試着室の セツナ → 立ち絵 で選べる）。
//   動画を待つ間の絵は、立ち絵ではなく 立つ動きの1こま目。動きが読めない時は前の動きのまま
// 宿の広間 版22（12-22 ケンジ「立ち絵も元の肌の色でもいいかなぁ」）: セツナの止まった絵を 立ち_元の色 に（動く姿とそろう。3番の 立ち_褐色.webp は残してある）
// 宿の広間 版21 2026-12-22 セツナ（ケンジ「立ち絵は3」）: セツナの止まった絵を 立ち_褐色 に（前の 立ち.webp は残してある・形の比は同じ）
// 宿の広間 版19 2026-12-19 セツナ（ケンジ「愛莉が二重になってる」）: 動きが続けて替わった時に残っていた前の層を、まとめて消す
// 宿の広間 版18 2026-12-19 セツナ（ケンジ「動き出しにスーッとスライド」「切り替えで2重」）: 歩くの動きが出てから歩きだす。新しい動きが出るまで前の動きを残して、出たら前を消す
// 宿の広間 版17 2026-12-19 セツナ（ケンジ「モーションにしてても絵がスライドして動く。移動する時は歩くモーション、寝るとか座るも」「刹那もとりあえず実装しちゃおう」）:
//   動く服（ポーズごとの動画）を着ている子は、歩く間は 歩く、座る間は 座る、話す間は 話す、ほかは 立つ の動く絵に切り替える（左へ行く時は裏返す）。
//   軽さ: 画面に見えている子だけ動かす（スマホは半分の部屋）。隠れている・軽くする・秘密の部屋の間は止まった絵（今までの 一枚）。
//   セツナも広間に入れた（5人目。セツナの動き5つ＝立つ・歩く・座る・寝る・話す）
// 宿の広間 版16 2026-12-18 セツナ（ケンジ「刹那の部屋は、キッチンから入るようにしようか。愛理と同じ手順で」）: 窓を開けて・暗くして・キッチンを3回 → 合図「秘密の入口」{主:'セツナ'}。キッチンが右へずれて床の扉が出る
// 宿の広間 版15（12-18 ケンジ「ゲージみたいので大きさ。キャラの大きさも変えたい」）: 家具を動かす間に家具やキャラを動かさずに押す・ふだんは長押し → 大きさゲージ（部品）。
//   家具は 幅・高さ と足の四角（当たり判定）に倍をかける（部屋ごと品ごと）。キャラは 姿の箱の scale にかける（立つ・歩く・座る・寝る・話す、影と印も一緒）。
//   キャラの大きさは しまう の「共に」'大きさ/子/<名>'（秘密の部屋の愛莉と同じ値）。秘密の部屋が開いている間は 広間の4人は止まり、マスコットは浮いた方にもどる
// 宿の広間 版15 2026-12-18 セツナ（ケンジ「前の宿にあったショップを戻して」）: 合図「ショップの置き物」で、ショップで買って置いたラグ・観葉植物の絵を替え、家具（ソファ・本棚・ランプ・テレビ・サイドテーブル）を家具表に足して描く
// 宿の広間 版14（12-18 ケンジ「家具を上にも動かしたい」「スクリーンは押したらその場で再生」「ダブルタップで大きい小さい」）:
//   家具は床・壁・天井のどこでも置ける（壁に掛けた家具は歩く道を塞がない）。幕は紐について動く。ブラウザでも幕の上で YouTube を流す（前の動画の続き）。幕を2回押すと大きく／もとに
// 版13 2026-12-18 セツナ（ケンジ「スクリーンの紐が天井から降りてて、押すと YouTube。前の宿の仕組みで」）: v243 の 1階案17 と同じ。右の部屋の天井の引きひも（家具 cord・役 スクリーン）を押すと
//   幕が降りてきて、小窓アプリが幕の上に YouTube の窓を重ねる（前に見ていた動画を止めた秒から）。ブラウザでは幕に「YouTube を開く」。テレビの橋と続きの秒は 小窓の橋 が持つ
// 宿の広間 版12（12-18）: チャットの板の幅は 道具.画面.話すの幅 から読む（パソコンではケンジが幅を変えられる）
// 宿の広間（版8: みんなの会話。暮らしの台本の塊から来る手順（合図「台本で暮らす」）で動き、会話（合図「台本で言う」）を吹き出しで言う。台本のない子はいつもの流れのまま）
// 宿の広間（版7: みんなが一人ずつ好きな時に動く。動きだす時を3秒以上ずらす（v243 の 待ちを決める）・4割はただ歩く・また動く時もずらす）
// 宿の広間（版6: すれちがう時の前後の入れかわりに 12px のあそび（経験の帳 lu-075 の ちらつき））
// 宿の広間（版5: 窓の戸は横に縮めて開く（立体の回しは ちらつく）・大きい殻の絵は ほどき終えてから替える）
// 宿の広間（版1）2026-12-17 セツナ: 今の宿の1階（1階案17）の部屋を、新しい宿のいちばん後ろ（背景）に描く塊。
//  ・部屋の絵・家具・4人（愛莉・ミスト・奈央・ヒナタ）が部屋を自由に歩く。上の大きな窓は2回押すと2枚のガラス戸が開き、外の景色が流れる。もう2回で閉じる。
//  ・軽さがいちばん: 歩くのは CSS の transition（道の1区切りごとに1回）で、毎フレームの JS はない。キャンバスも使わない。
//    空（窓の外の景色）は本館と同じく いつも流れる（版9）。画面が隠れている間（document.hidden）と html[data-軽く] の間は、みんな止まる。
//  ・背景はほかの物の邪魔をしない（さわれるのは窓・押せる家具・4人だけ）。窓が開いているかは しまう に覚える。
// 版2 2026-12-17 セツナ: 1階案17（v243）と同じ「明かり」と「秘密の本棚」を足した。
//  ・ランプを押すと部屋の明かりを落とす（もう1回で戻す）。窓を開けて・明かりを落として・本棚を3回（1秒以内ずつ）押すと 合図「秘密の入口」を出す。
//  ・合図「秘密の本棚が開く」が来たら、本棚が左へずれて床の扉が出る（60秒で戻る）。扉を押すと 合図「秘密の扉を開けた」を出す。
// 版4 2026-12-18 セツナ: 元の宿（1階案17）と同じ「床の影」「床の映り」を家具と4人に付けた（ベタっと見えないように）。
//  窓が開いている間は花びらが舞う。動かした家具は奥ほど小さく。横になぞるのは部屋の床のどこからでも（指はタッチの合図で見る）。
//  部屋の絵は小さい方を先に出して、大きい方が届いたら差しかえる（開くのを速く）。
// 版3 2026-12-18 セツナ: v243（1階案17 v54）と同じ「2部屋つなぎ」・手前のぼけた観葉植物・マスコットが部屋に入る・家具の役 にした。
//  ・部屋は 幅1664（832 の部屋が左右に2つ。壁・窓・床は1枚つながり）。スマホは半分（1部屋）ずつ見せて、横になぞると左右が入れかわる。
//    パソコン（横 640 以上で横長）は2部屋を1画面で見せる。🏮 話す板を開いている間は、板のぶん左に寄せる（右が縦の板・左が部屋）。
//  ・家具は ⚙ 設定の「🛋 広間」から動かせる（左右の部屋をまたいで自由に。置けない所は赤、まんなかの線をまたぐと黄色）。置き場は しまう。
//  ・左手前と右手前に、ぼかした観葉植物（絵そのものがぼけている。CSS のぼかしは使わない）。軽くする では出さない。
//  ・マスコットの子（合図「マスコットの子」）は、部屋が見えている間は部屋の子になる: 下の入口から歩いて入ってきて、
//    合図「部屋のマスコット {いる:true}」でマスコットの塊に浮いている体を隠させる。さわるとメニュー。部屋が隠れたら返す（同じ子が2人出ない）。
//  ・家具を押した時に何をするかは 家具の役 の塊の表（家具の id で引く）。明かりと本棚は部屋の中のことなので、ここがする。
// 宿の広間 版32 2026-12-23 セツナ（ケンジ「宿のメインのみんなの部屋もこのスタイルに…試しで作ってみてほしい」「イラストのきれいさ＋ぐりぐり回せる3D」）:
//   🧊 指で回せる部屋（試作）。今までの部屋はそのまま残し、右上の 🧊 か ⚙ 広間 で行き来する。どちらにしたかは端末に覚える。
//   動き・会話・家具の役・着せ替えは 今までのものを1つも作り直さず、置く所だけを 立体の部屋（床と壁4枚・いつもこちらを向く板）に替える（下の「立」）。家具を動かす間とスクリーンは 今までの部屋のまま
// 宿の広間 版34 2026-12-23 セツナ（ケンジ「窓明けっ放しのままだったり、ミストが常に点滅してたり、重すぎたり」「家具もこのスタイルに合わせて描き直しでいいよっ」）
//   ・窓: あけたことを端末に覚えない。部屋を切りかえた時と、あけて3分たった時に閉まる。花びらは あけてから25秒でやむ（前は あいている間ずっと12枚が舞い、部屋ぜんぶを1秒60回描き直していた）
//   ・回せる部屋の子: 見えている子はみんな動く（版47。一度に2人まで・6秒ずつ順番に なのは ひかえめ の時だけ）。回している間はみんな止まる。動画は 動く絵 の 布 で出す
//   ・回せる部屋の家具: 部屋の絵と同じ描き方の絵（絵/広間/立体/）。棚とカウンターは据えつけの箱（こちらを向かない）、敷物は床の絵と1枚に。動かしていない家具は この部屋に合う場所（立の席）に置き、歩く道・行き先も そこに合わせる
土台.塊を登録({ 名前: '宿の広間', 版: 'v50', 道具: ['立体', '人柄', '画面', 'しまう', '掲示板', '家具の役', '設定', '部品', '動く絵', '小窓'], 席: 'なし', 聞く: ['秘密の本棚が開く', 'マスコットの子', '台本で暮らす', '台本で言う', '着替えた', 'ショップの置き物'], 出す: ['秘密の入口', '秘密の扉を開けた', '部屋のマスコット'] }, function (道具) {
  'use strict';
  // 一つ窓（小窓の浮く窓に機能を1つだけ出す形）では部屋を描かない（マスコットと同じ。軽くするため）
  if (道具.画面.一つ窓か && 道具.画面.一つ窓か()) return;

  var 元 = '絵/広間/';
  var W = 1664, 部屋幅 = 832, H = 1848;
  var 歩く速さ = 112;   // 部屋の px / 秒（遠近の倍をかける）。宿の SPEED 150 × 走りの上限 0.75
  function 流れの刻み(幅) { return 'steps(' + Math.round(幅 / .4) + ')'; } // 12-23 重さ: 空は1秒に3px しか動かないのに、1秒に60回描き直していた。0.4px ずつ（1秒に8回）進める。見た目は同じ
  var 流れの速さ = 3.2; // 空の流れ（部屋の px / 秒）。宿と同じ
  var html = document.documentElement;

  // ---------------- 形（1階案17 v54 の fif計算: 2部屋で1枚の壁・窓）
  var 壁 = [942.4, 938.6, 935.2, 932, 929.2, 926.7, 924.4, 922.5, 920.9, 919.5, 918.5, 917.7, 917.2, 917.1, 917.2, 917.7, 918.5, 919.5, 920.9, 922.5, 924.4, 926.7, 929.2, 932, 935.2, 938.6, 942.4];
  var 窓の上 = [74, 72, 69, 67, 64, 62, 61, 59, 58, 57, 56, 55, 54, 54, 55, 55, 56, 57, 58, 59, 61, 63, 65, 67, 69, 72, 74];
  var 窓の下 = [860, 856, 853, 850, 847, 845, 843, 841, 839, 838, 837, 837, 836, 836, 836, 837, 837, 838, 839, 841, 843, 845, 848, 850, 853, 856, 860];
  function 表のy(表, x) { x = Math.max(0, Math.min(W, x)); var i = Math.min(25, Math.floor(x / 64)), u = (x - i * 64) / 64; return 表[i] + (表[i + 1] - 表[i]) * u; }
  function 壁のy(x) { return 表のy(壁, x); }
  function yo(x, y) { var y2 = y > 942.4 ? 760 + (y - 942.4) / 0.6 : 760, u = (x - 832) / 832, w = y2 <= 760 ? 1 : Math.max(0, 1 - (y2 - 760) / 456); return y2 + 20 * (1 - u * u) * w; }
  function 倍(x, y) { return Math.pow(Math.max(0, 258 + (yo(x, y) - 760) * 0.6) / 258, 0.5); } // 宿の scS（遠いほど小さい）
  function zOf(y) { return Math.round(y * 2 + 10); }
  var 入口 = { x: 416, y: 1860 }, 入口の高さ = 230; // 下の入口（v243 の 入口）。ここでは子が大きく、歩くにつれてふつうの大きさになる
  // 家具表: [id, 絵, x, y(下), w, h, z, 奥行き, 足の幅]（v243 の家具表。rug2・sofa2 は右の部屋）
  var 家具表 = [
    ['rug', 'f17_rug.webp', 262, 1497, 500, 154, 100, 0, 0],
    ['shelf', 'f17_shelf.webp', 708, 1290, 221, 247, null, 26, 190],
    ['lamp', 'f17_lamp.webp', 356, 944.5, 63, 215, null, 12, 40],
    ['plantT', 'f17_plant.webp', 752, 955.7, 144, 205, null, 18, 90],
    ['island', 'f17_island.webp', 637, 1051.4, 374, 134, null, 34, 330],
    ['sofa', 'f17_sofa.webp', 252, 1363.9, 392, 170, null, 34, 330],
    ['table', 'f17_table.webp', 262, 1453.9, 440, 161, null, 24, 370],
    ['plant', 'f17_plant.webp', 755, 1513.2, 138, 197, null, 18, 90],
    ['pend1', 'f17_pendant.webp', 215, 204.7, 76, 200, 9000, 0, 0],
    ['pend2', 'f17_pendant.webp', 640, 205.8, 76, 200, 9000, 0, 0],
    ['rug2', 'f17_rug.webp', 1248, 1497, 500, 154, 100, 0, 0],
    ['sofa2', 'f17_sofa.webp', 1248, 1363.9, 392, 170, null, 34, 330],
    ['cord', 'f17_cord.svg', 1588, 720, 44, 190, 8, 0, 0]
  ];
  var 家具 = {}; 家具表.forEach(function (f) { 家具[f[0]] = f; });
  // 置き場（⚙ 広間 で動かした所）。ない家具は家具表のまま
  var 置き場 = 道具.しまう.読む('家具の置き場', {}) || {};
  // 回せる部屋（🧊）だけの置き場（部屋の点）と、家具の絵・大きさ（床の px。箱は 奥 つき）。ケンジが自分で動かした家具は、動かした所のまま
  var 立 = null, 立の席 = { table: [262, 1530], shelf: [1146, 962], island: [607, 1052], plantT: [92, 978], lamp: [1470, 978] };
  var 立の品 = {
    shelf: { 画: '棚', 幅: 216, 高: 279, 奥: 62 }, island: { 画: 'カウンター', 幅: 400, 高: 122, 奥: 104 }, sofa: { 画: 'ソファ', 幅: 336, 高: 244, 奥: 132, 組: 'ソファ' }, sofa2: { 画: 'ソファ', 幅: 336, 高: 244, 奥: 132, 組: 'ソファ' },
    table: { 画: '机', 幅: 306, 高: 112, 奥: 150, 組: '机' }, plant: { 画: '植木', 幅: 122, 高: 173 }, plantT: { 画: '植木', 幅: 158, 高: 224 }, lamp: { 画: 'スタンド', 幅: 94, 高: 320 },
    pend1: { 画: 'ランタン', 幅: 78, 高: 306 }, pend2: { 画: 'ランタン', 幅: 78, 高: 306 }, rug: { 画: '敷物', 幅: 470, 高: 338 }, rug2: { 画: '敷物', 幅: 470, 高: 338 }
  };
  // 版38（ケンジ「机とソファーが角度によって回転するからところによっては ソファーの背もたれ側に机があったりとか」）: ソファと机も据えつけ。同じ1枚の絵を部品に分け、のばして作った面を組む
  //   [絵, 向, 幅, 高, x, y, z, ほか]。原点は足もとのまん中、前（座る側）が ＋y
  var 立の組 = {
    ソファ: [['ソ_前', '前', 336, 122, 0, 66, 0], ['ソ_座', '上', 262, 118, 0, 7, 84], ['ソ_背', '前', 336, 160, 0, -52, 84], ['ソ_後', '後', 336, 244, 0, -66, 0], ['ソ_肘', '上', 300, 14, 0, -59, 191],
      ['ソ_肘', '上', 38, 118, -149, 7, 122], ['ソ_肘', '上', 38, 118, 149, 7, 122], ['ソ_内', '右', 118, 38, -130, 7, 84], ['ソ_内', '左', 118, 38, 130, 7, 84],
      ['ソ_横', '右', 132, 122, 168, 0, 0, { 暗: .16 }], ['ソ_横', '左', 132, 122, -168, 0, 0], ['ソ_肘', '右', 14, 86, 168, -59, 121, { 暗: .3 }], ['ソ_肘', '左', 14, 86, -168, -59, 121, { 暗: .2 }]],
    机: [['机_上', '上', 306, 150, 0, 0, 112], ['机_縁', '前', 306, 16, 0, 75, 96], ['机_縁', '後', 306, 16, 0, -75, 96], ['机_縁', '右', 150, 16, 153, 0, 96, { 暗: .16 }], ['机_縁', '左', 150, 16, -153, 0, 96],
      ['机_脚', '前', 276, 96, 0, 62, 0, { 両: true }], ['机_脚', '後', 276, 96, 0, -62, 0, { 両: true }], ['机_脚横', '右', 124, 96, 138, 0, 0, { 両: true, 暗: .16 }], ['机_脚横', '左', 124, 96, -138, 0, 0, { 両: true }], ['机_ろうそく', '見', 37, 77, -4, 22, 112]]
  };
  function 立の面(組) { return 立の組[組].map(function (m) { var o = m[7] || {}; return { 画: 立の画 + m[0] + '.webp', 向: m[1], 幅: m[2], 高: m[3], x: m[4], y: m[5], z: m[6], 両: o.両, 暗: o.暗 }; }); }
  // 版35（ケンジ「本棚の右のライトが埋もれてたり」）: 回せる部屋に入る時に、床の家具どうしが めりこんでいないかを見て、めりこむ分だけ小さいものから横へずらす。
  //   今までの部屋で自分で置いた所が、奥行きのある部屋では 棚やソファの中になることがあった。置き場（しまってある所）は変えない
  var 立の足 = { shelf: [226, 76], island: [408, 116], sofa: [336, 134], sofa2: [336, 134], table: [306, 150], lamp: [100, 100], plant: [104, 104], plantT: [132, 132] };
  function 立の所を決める() {
    立.所 = null; var 済 = [], 所 = {}, 順 = Object.keys(立の足).filter(function (id) { return 家具[id] && (立の絵か(id) || 床にあるか(id)) && 床にあるか(id); });
    function 重み(id) { return (/lamp|plant/.test(id) ? 2 : 0) + (置き場[id] ? 0 : 1); } 順.sort(function (a, b) { return 重み(a) - 重み(b); });
    順.forEach(function (id) {
      var p = 位置(id), k = 大(id), w = 立の足[id][0] * k / 2, d = 立の足[id][1] * k / 2, x0 = p.x / W * 1370, y0 = (p.y - 930) / .8;
      function 中(x, y) { return { x: Math.max(w + 6, Math.min(1364 - w, x)), y: Math.max(d + 4, Math.min(990 - d, y)) }; }
      function 空(q) { return 済.every(function (o) { return Math.abs(q.x - o.x) >= w + o.w + 4 || Math.abs(q.y - o.y) >= d + o.d + 4; }); }
      var よ = 中(x0, y0); if (!空(よ)) { 探す: for (var r = 14; r < 300; r += 14) for (var 横 = 0; 横 < 2; 横++) { var q1 = 中(x0 + (横 ? -r : r), y0); if (空(q1)) { よ = q1; break 探す; } } // まず横へ（棚の前をふさがない）
        if (!空(よ)) 探す2: for (r = 14; r < 620; r += 14) for (var a = 0; a < 24; a++) { var q = 中(x0 + Math.cos(a * Math.PI / 12) * r, y0 + Math.sin(a * Math.PI / 12) * r); if (空(q)) { よ = q; break 探す2; } } }
      済.push({ x: よ.x, y: よ.y, w: w, d: d }); 所[id] = よ;
    });
    立.所 = 所;
  }
  function 立の絵か(id) { return !!立の品[id] && 家具[id][1].indexOf('/') < 0; } // 自分で替えた家具の絵は、替えた絵のまま
  function 位置(id) { var p = 置き場[id], f = 家具[id]; if (立 && 立.所 && 立.所[id]) return { x: 立.所[id].x / 1370 * W, y: 930 + 立.所[id].y * .8 }; if (立 && !p && 立の席[id]) return { x: 立の席[id][0], y: 立の席[id][1] }; return p && isFinite(p[0]) && isFinite(p[1]) ? { x: +p[0], y: +p[1] } : { x: f[2], y: f[3] }; }
  function 吊りか(id) { return id.indexOf('pend') === 0 || id === 'cord'; }
  var 家具の大 = 道具.しまう.読む('家具の大きさ', {}) || {}; // 版15: 大きさゲージの倍（品ごと）
  function 大(id) { var k = +家具の大[id]; return k > 0.2 && k < 5 ? k : 1; }
  function 足の四角(id, x, y, 余) { var f = 家具[id], k = 大(id), fw = (f[8] || f[4]) * k, 箱 = 立 && 立の絵か(id) && 立の品[id].奥 ? 立の品[id] : null; if (箱) { var 半 = 箱.幅 * k * .6072, 厚 = 箱.奥 * k * .4; return [x - 半 - 余, y - 厚 - (余 ? 2 : 0), x + 半 + 余, y + 厚 + (余 ? 2 : 0)]; } return [x - fw / 2 - 余, y - f[7] * k - (余 ? 2 : 0), x + fw / 2 + 余, y + (余 ? 2 : 0)]; }
  // 版11（12-18 ケンジ「家具に被らないように・すれ違う感じで」）: 塞ぎは2つ。歩く道は 体の幅ぶん広げた塞ぎ（足の点だけでなく体が家具にかからない）で探し、
  //   通れないときだけ 狭い塞ぎ（これまでの 8px）で探し直す。それでも道がなければ、まっすぐ突っ切らずにその場にいる（家具の隙間で詰まらない）。
  //   子どうしはぶつからない（当たり判定なし）。すれ違うときは 重なり（奥行きの順）で前後が決まるだけ＝詰まらない
  var 塞ぎ = [], 塞ぎ広 = [], 塞ぎ狭 = [], 体の余白 = 22;
  function 床にあるか(id) { var p = 位置(id); return !吊りか(id) && p.y >= 壁のy(p.x) + 4; } // 版14: 壁に掛けた家具は歩く道を塞がない
  function 塞ぎを作る() {
    var fs = 家具表.filter(function (f) { return f[7] > 0 && 床にあるか(f[0]); });
    塞ぎ狭 = fs.map(function (f) { var p = 位置(f[0]); return 足の四角(f[0], p.x, p.y, 立 ? 2 : 8); });
    塞ぎ広 = fs.map(function (f) { var p = 位置(f[0]), r = 足の四角(f[0], p.x, p.y, 立 ? 34 : 体の余白); r[1] -= 6; r[3] += 8; return r; });
    塞ぎ = 塞ぎ広; if (立) 立.図 = {};
  }
  塞ぎを作る();
  // ---- 版45（12-23 けんじ「みんなキャラがさ、家具に若干干渉しやすい」）: 回せる部屋の 歩ける所。
  //   子の絵は いつも見る人のほうを向くので、部屋を回すと 足もとを中心に 絵の幅の半分だけ どの向きへも張り出す。だから 家具（と壁）から、その子の服の幅の半分より近い所へは 行かせない・止まらせない。
  //   ・余り(x, y, 半) … 床の点（px）が あとどれだけ離れているか（0 より下は 重なる）。　・立の図(半) … 20px の升目に1回だけ計算して、家具が動くまで使う（続きの広い所だけを 行き先にする。せまいすき間は 外れる）
  var 升 = 20;
  function 床へ(p) { return { x: p.x / W * 立W, y: (p.y - 立の頭) / 立の奥行き * 立D }; }
  function 床から(x, y) { return { x: x / 立W * W, y: 立の頭 + y / 立D * 立の奥行き }; }
  function 立の四角() {
    if (立.図.四角) return 立.図.四角;
    return 立.図.四角 = 家具表.filter(function (f) { return f[7] > 0 && 床にあるか(f[0]); }).map(function (f) {
      var id = f[0], k = 大(id), q = 床へ(位置(id)), 品 = 立の絵か(id) ? 立の品[id] : null;
      return 品 && 品.奥 ? { id: id, x: q.x, y: q.y, w: 品.幅 * k / 2, d: 品.奥 * k / 2 } : { id: id, x: q.x, y: q.y, w: 0, d: 0, 丸: Math.min(70, (品 ? 品.幅 * .28 : f[8] * .4) * k) }; // 植木・ランプは 子と同じ向きの1枚の絵なので、鉢の太さだけ
    });
  }
  function 余り(x, y, 半, 抜き) {
    var m = Math.min(x, 立W - x, y, 立D - y) - 半;
    立の四角().forEach(function (b) { if (b.id === 抜き) return; var dx = Math.max(0, Math.abs(x - b.x) - b.w), dy = Math.max(0, Math.abs(y - b.y) - b.d); m = Math.min(m, Math.sqrt(dx * dx + dy * dy) - (b.丸 ? b.丸 + 半 * .7 : 半)); });
    return m;
  }
  // その子の絵の幅の半分（床の px）。動く絵が出ていれば その縦横の比で、まだなら 止まった絵の幅で
  function 体の半(c) {
    var 半 = 0, g = c.幅 || {}; ['立つ', '歩く'].forEach(function (n) { 半 = Math.max(半, g[n] || 0); });
    return ((半 || (parseFloat(c.体.style.width) || 100) / 2) * 立の倍 * (c.大 || 1)) + 5;
  }
  // 版49（12-24 重さ）: 家具までの遠さは 子の大きさによらないので、1回だけ測って みんなで使う（前は 5人ぶん・ゆるめるたびに 全部の升を測り直していた。答えは同じ）
  function 立の遠さ(横, 縦) {
    if (立.図.遠さ) return 立.図.遠さ; var 数 = 横 * 縦, 角 = new Float64Array(数), 丸 = [], 四 = [];
    立の四角().forEach(function (b) { if (b.丸) 丸.push({ x: b.x, y: b.y, w: b.w, d: b.d, 丸: b.丸, 距: new Float64Array(数) }); else 四.push(b); });
    function 距離(b, x, y) { var dx = Math.max(0, Math.abs(x - b.x) - b.w), dy = Math.max(0, Math.abs(y - b.y) - b.d); return Math.sqrt(dx * dx + dy * dy); }
    for (var i = 0; i < 数; i++) { var x = (i % 横 + .5) * 升, y = (Math.floor(i / 横) + .5) * 升, m = Math.min(x, 立W - x, y, 立D - y), k; for (k = 0; k < 四.length; k++) m = Math.min(m, 距離(四[k], x, y)); 角[i] = m; for (k = 0; k < 丸.length; k++) 丸[k].距[i] = 距離(丸[k], x, y); }
    return 立.図.遠さ = { 角: 角, 丸: 丸 };
  }
  function 立の図(半) {
    半 = Math.ceil(半 / 4) * 4; if (立.図[半]) return 立.図[半];
    var 横 = Math.floor(立W / 升), 縦 = Math.floor(立D / 升), 図 = null, 元半 = 半, 遠 = 立の遠さ(横, 縦);
    for (var 回 = 0; 回 < 5; 回++, 半 *= .88) { // 家具が多くて 行ける所がせまい時は、少しずつゆるめる
      var 値 = new Float32Array(横 * 縦), 組 = new Int16Array(横 * 縦), 多 = 0, 主 = 0, 番 = 0;
      for (var i = 0; i < 値.length; i++) { var 余 = 遠.角[i] - 半; for (var 丸番 = 0; 丸番 < 遠.丸.length; 丸番++) 余 = Math.min(余, 遠.丸[丸番].距[i] - (遠.丸[丸番].丸 + 半 * .7)); 値[i] = 余; }
      for (i = 0; i < 値.length; i++) { if (値[i] < 0 || 組[i]) continue; var 山 = [i], 数 = 0; 組[i] = ++番; while (山.length) { var n = 山.pop(), gx = n % 横, gy = Math.floor(n / 横); 数++; [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var x = gx + d[0], y = gy + d[1], m = y * 横 + x; if (x >= 0 && y >= 0 && x < 横 && y < 縦 && !組[m] && 値[m] >= 0) { 組[m] = 番; 山.push(m); } }); } if (数 > 多) { 多 = 数; 主 = 番; } }
      図 = { 半: 半, 横: 横, 縦: 縦, 値: 値, 所: [] }; for (i = 0; i < 値.length; i++) if (組[i] === 主 && 主 && 値[i] >= 10) 図.所.push(i); // 通れても ぎりぎりの すき間には止まらない
      if (多 > 値.length * .16) break;
    }
    return 立.図[元半] = 図;
  }
  function 升の点(図, n) { return { x: (n % 図.横 + .5) * 升, y: (Math.floor(n / 図.横) + .5) * 升 }; }
  // いちばん近い 止まってよい所（床の px）。避 = ほかの子から離れる
  function 立の空き(c, x, y, 避, 限) {
    var 図 = 立の図(c ? 体の半(c) : 56), best = null, bd = 1e9;
    図.所.forEach(function (n) { var p = 升の点(図, n), d = Math.sqrt((p.x - x) * (p.x - x) + (p.y - y) * (p.y - y)); if (d >= bd || 限 && d > 限) return; if (避) d += 混み(c, p) * 3; if (d < bd) { bd = d; best = p; } });
    return best && !(限 && bd > 限 * 1.5) ? best : null;
  }
  // ほかの子（いる所と、向かっている所）に どれだけ近すぎるか（px。0 なら あいている）
  function 混み(c, p) {
    var 多 = 0; 子表.forEach(function (d) { if (d === c || d.隠 || !d.板) return; var q = 床へ(d), 要る = (体の半(c) + 体の半(d)) * .95, 今 = Math.sqrt((q.x - p.x) * (q.x - p.x) + (q.y - p.y) * (q.y - p.y)); if (d.先) 今 = Math.min(今, Math.sqrt((d.先.x - p.x) * (d.先.x - p.x) + (d.先.y - p.y) * (d.先.y - p.y))); 多 = Math.max(多, 要る - 今); });
    return 多;
  }
  // 当てもなく歩く先: 止まってよい所から、ほかの子と離れた所を選ぶ
  function 立のぶらぶら(c) {
    var 図 = 立の図(体の半(c)), 今 = 床へ(c), best = null, 点 = 1e9; if (!図.所.length) return 今;
    for (var i = 0; i < 14; i++) { var p = 升の点(図, 図.所[Math.floor(Math.random() * 図.所.length)]), 悪 = 混み(c, p) * 4 + (Math.abs(p.x - 今.x) + Math.abs(p.y - 今.y) < 160 ? 60 : 0); if (悪 < 点) { 点 = 悪; best = p; if (悪 <= 0) break; } }
    return best;
  }
  // 用のある家具の前: 横に3つの立ち位置から、空いている所
  function 立の用(c, 名) {
    var id = 場所の家具[名], b = 立の四角().filter(function (q) { return q.id === id; })[0], 半 = 立の図(体の半(c)).半, 案 = [], best = null, 点 = 1e9;
    if (b) [-.55, 0, .55].forEach(function (u) { 案.push({ x: b.x + b.w * u, y: b.y + b.d + 半 + 16 }); });
    else if (名 === '窓') [.2, .5, .8].forEach(function (u) { 案.push({ x: 立W * u, y: 半 + 16 }); }); else 案.push(床へ(場所の点(名)));
    案.forEach(function (a) { var p = 立の空き(c, a.x, a.y, true, 150); if (!p) return; var 悪 = 混み(c, p) * 4 + Math.abs(p.x - a.x) + Math.abs(p.y - a.y) + Math.random() * 30; if (悪 < 点) { 点 = 悪; best = p; } });
    return best;
  }
  // 道: 家具から離れた升を通る。どうしても近くを通る所は 長さを多く数えるので、すぐ離れる（ソファから立った時・押された所がせまい時）。抜き = 座りに行くソファ
  function 立の道(c, p0, p1, 抜き) {
    var 図 = 立の図(体の半(c)), 横 = 図.横, 縦 = 図.縦, 半 = 図.半, a = 床へ(p0), b = 床へ(p1);
    function 余(x, y) { return 余り(x, y, 半, 抜き); }
    function 重(m) { return m >= 0 ? 1 : m < 8 - 半 ? 60 : 1 - m / 半 * 9; }
    function 線(x0, y0, x1, y1) { var d = Math.sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0)), n = Math.max(1, Math.ceil(d / 12)), 計 = 0; for (var i = 0; i < n; i++) 計 += 重(余(x0 + (x1 - x0) * (i + .5) / n, y0 + (y1 - y0) * (i + .5) / n)) * d / n; return 計; }
    var 直 = Math.sqrt((b.x - a.x) * (b.x - a.x) + (b.y - a.y) * (b.y - a.y)); if (線(a.x, a.y, b.x, b.y) <= 直 * 1.001) return [p1];
    function 番(p) { return Math.max(0, Math.min(縦 - 1, Math.floor(p.y / 升))) * 横 + Math.max(0, Math.min(横 - 1, Math.floor(p.x / 升))); }
    var 始 = 番(a), 終 = 番(b), 距 = {}, 前 = {}, 開 = [始], 閉 = {}, 値 = {}; 距[始] = 0;
    function 値を(n) { if (値[n] == null) { var p = 升の点(図, n); 値[n] = 重(抜き ? 余(p.x, p.y) : 図.値[n]); } return 値[n]; }
    while (開.length) {
      var bi = 0, bf = 1e9; for (var i = 0; i < 開.length; i++) { var q = 升の点(図, 開[i]), f = 距[開[i]] + Math.sqrt((q.x - b.x) * (q.x - b.x) + (q.y - b.y) * (q.y - b.y)); if (f < bf) { bf = f; bi = i; } }
      var n = 開.splice(bi, 1)[0]; if (n === 終) break; 閉[n] = 1; var gx = n % 横, gy = Math.floor(n / 横);
      for (var ey = -1; ey <= 1; ey++) for (var ex = -1; ex <= 1; ex++) {
        var nx = gx + ex, ny = gy + ey, m = ny * 横 + nx; if (!ex && !ey || nx < 0 || ny < 0 || nx >= 横 || ny >= 縦 || 閉[m]) continue;
        var nd = 距[n] + (ex && ey ? 1.414 : 1) * 升 * (値を(n) + 値を(m)) / 2; if (距[m] === undefined || nd < 距[m]) { 距[m] = nd; 前[m] = n; if (開.indexOf(m) < 0) 開.push(m); }
      }
    }
    var 点 = [], k = 終; while (k !== 始 && k !== undefined) { 点.unshift(升の点(図, k)); k = 前[k]; } if (!点.length) return [p1]; 点[点.length - 1] = b; 点.unshift(a);
    // 間引く: まっすぐ行っても 家具に近づかない所は 1本に
    var 積 = [0]; for (i = 1; i < 点.length; i++) 積[i] = 積[i - 1] + 線(点[i - 1].x, 点[i - 1].y, 点[i].x, 点[i].y);
    var 出 = [], j = 0; while (j < 点.length - 1) { var e = 点.length - 1; while (e > j + 1 && 線(点[j].x, 点[j].y, 点[e].x, 点[e].y) > (積[e] - 積[j]) * 1.01 + 1) e--; 出.push(e === 点.length - 1 ? p1 : 床から(点[e].x, 点[e].y)); j = e; }
    return 出;
  }
  function 塞がり(x, y) { for (var i = 0; i < 塞ぎ.length; i++) { var r = 塞ぎ[i]; if (x >= r[0] && x <= r[2] && y >= r[1] && y <= r[3]) return true; } return false; }
  function 見通し(x0, y0, x1, y1) { var d = Math.sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0)), n = Math.max(1, Math.ceil(d / 6)); for (var i = 0; i <= n; i++) if (塞がり(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n)) return false; return true; }
  function 近い空き(x, y, c) {
    if (立) { var f3 = 床へ({ x: x, y: y }), 図3 = 立の図(c ? 体の半(c) : 56), q3 = 余り(f3.x, f3.y, 図3.半) >= 8 ? f3 : 立の空き(c, f3.x, f3.y); return q3 ? 床から(q3.x, q3.y) : { x: x, y: y }; }
    if (!塞がり(x, y)) return { x: x, y: y };
    var best = null, bd = 1e9;
    for (var dy = -80; dy <= 80; dy += 4) for (var dx = -140; dx <= 140; dx += 4) {
      var px = x + dx, py = y + dy;
      if (px < 52 || px > W - 52 || py < 壁のy(px) + 8 || py > H - 6 || 塞がり(px, py)) continue;
      var d = dx * dx + dy * dy; if (d < bd) { bd = d; best = { x: px, y: py }; }
    }
    return best || { x: x, y: y };
  }
  // 道: まっすぐ見通せればそのまま。だめなら 12px の升目で A*（宿の fif道 と同じ）して、見通せる点だけに間引く
  var 格 = 12, 上端 = 700, 列 = Math.ceil(W / 格), 行 = Math.ceil((H - 上端) / 格);
  function 道(x0, y0, x1, y1, c) {
    if (立 && c) return 立の道(c, { x: x0, y: y0 }, { x: x1, y: y1 });
    塞ぎ = 塞ぎ広; var r = 道を探す(x0, y0, x1, y1);
    if (!r) { 塞ぎ = 塞ぎ狭; r = 道を探す(x0, y0, x1, y1); }
    塞ぎ = 塞ぎ広;
    return r || [];
  }
  function 道を探す(x0, y0, x1, y1) {
    var g = 近い空き(x1, y1); x1 = g.x; y1 = g.y;
    if (見通し(x0, y0, x1, y1)) return [{ x: x1, y: y1 }];
    function 番(x, y) { return Math.max(0, Math.min(行 - 1, Math.floor((y - 上端) / 格))) * 列 + Math.max(0, Math.min(列 - 1, Math.floor(x / 格))); }
    function 中x(n) { return n % 列 * 格 + 格 / 2; }
    function 中y(n) { return 上端 + Math.floor(n / 列) * 格 + 格 / 2; }
    function h(n) { var a = 中x(n) - x1, b = 中y(n) - y1; return Math.sqrt(a * a + b * b); }
    var 始 = 番(x0, y0), 終 = 番(x1, y1), 距 = {}, 前 = {}, 開 = [始], 閉 = {}, 見つけた = false, 回 = 0;
    距[始] = 0;
    while (開.length && 回++ < 20000) {
      var bi = 0, bf = 1e9, i;
      for (i = 0; i < 開.length; i++) { var f = 距[開[i]] + h(開[i]); if (f < bf) { bf = f; bi = i; } }
      var n = 開.splice(bi, 1)[0];
      if (n === 終) { 見つけた = true; break; }
      閉[n] = 1;
      var gx = n % 列, gy = Math.floor(n / 列);
      for (var ey = -1; ey <= 1; ey++) for (var ex = -1; ex <= 1; ex++) {
        if (!ex && !ey) continue;
        var nx = gx + ex, ny = gy + ey; if (nx < 0 || ny < 0 || nx >= 列 || ny >= 行) continue;
        var m = ny * 列 + nx; if (閉[m]) continue;
        var cx = 中x(m), cy = 中y(m);
        if (m !== 終 && (塞がり(cx, cy) || cx < 40 || cx > W - 40 || cy < 壁のy(cx) + 4)) continue;
        if (ex && ey && (塞がり(中x(gy * 列 + nx), 中y(gy * 列 + nx)) || 塞がり(中x(ny * 列 + gx), 中y(ny * 列 + gx)))) continue;
        var nd = 距[n] + (ex && ey ? 1.414 : 1) * 格;
        if (距[m] === undefined || nd < 距[m]) { 距[m] = nd; 前[m] = n; if (開.indexOf(m) < 0) 開.push(m); }
      }
    }
    if (!見つけた) return null;
    var 点 = [], k = 終; while (k !== 始 && k !== undefined) { 点.unshift({ x: 中x(k), y: 中y(k) }); k = 前[k]; }
    if (!点.length) return null;
    点[点.length - 1] = { x: x1, y: y1 };
    var 出 = [], px = x0, py = y0, j = 0;
    while (j < 点.length) { var q = 点.length - 1; while (q > j && !見通し(px, py, 点[q].x, 点[q].y)) q--; 出.push(点[q]); px = 点[q].x; py = 点[q].y; j = q + 1; }
    return 出;
  }
  // 歩いて行く所（宿の 場所表）。家具に付いている所は、家具を動かすと一緒に動く
  var 場所表 = { キッチン: { x: 637, y: 1095 }, 本棚: { x: 708, y: 1345 }, ソファ: { x: 252, y: 1388 }, 窓: { x: 380, y: 985 }, テーブル席1: { x: 150, y: 1500 }, テーブル席2: { x: 370, y: 1500 }, ラグ: { x: 262, y: 1560 }, ソファ2: { x: 1248, y: 1388 }, ラグ2: { x: 1248, y: 1560 } };
  var 場所の家具 = { キッチン: 'island', 本棚: 'shelf', ソファ: 'sofa', テーブル席1: 'table', テーブル席2: 'table', ラグ: 'rug', ソファ2: 'sofa2', ラグ2: 'rug2' };
  function 場所の点(名) { var p = 場所表[名], id = 場所の家具[名]; if (!id) return p; var q = 位置(id), f = 家具[id]; return { x: p.x + q.x - f[2], y: p.y + q.y - f[3] }; }
  var 席の組 = { テーブル席: ['テーブル席1', 'テーブル席2'] };
  var 流れ表 = {
    コーヒー: [{ 行: 'キッチン' }, { しぐさ: '☕', 秒: 3.5 }, { 行: 'ソファ' }, { 座る: true, しぐさ: '☕', 秒: 9 }],
    本: [{ 行: '本棚' }, { しぐさ: '📖', 秒: 3 }, { 行: 'ソファ' }, { 座る: true, しぐさ: '📖', 秒: 10 }],
    料理: [{ 行: 'キッチン' }, { しぐさ: '🍳', 秒: 5 }, { 行: 'テーブル席' }, { 座る: true, しぐさ: '🍽', 秒: 12 }],
    窓: [{ 行: '窓' }, { しぐさ: '✨', 秒: 5 }],
    ひと休み: [{ 行: 'ソファ' }, { 座る: true, 秒: 8 }],
    右のソファ: [{ 行: 'ソファ2' }, { 座る: true, 秒: 10 }],
    ぶらぶら: [{ 行: '' }]
  };
  function 流れの重さ(時) {
    var w = { コーヒー: 2, 本: 2, 料理: 2, 窓: 1, ひと休み: 1, 右のソファ: 2, ぶらぶら: 0 };
    if (時 >= 7 && 時 < 9 || 時 >= 12 && 時 < 13 || 時 >= 18 && 時 < 20) w.料理 *= 3;
    if (時 >= 5 && 時 < 10) { w.本 *= 2; w.コーヒー *= 2; }
    return w;
  }
  // 4人: 宿の 子表（はじめの場所・影の幅）と身長。言うこと（さわると吹き出し）
  // 12-22: 広間で話す言葉と ただいま は 人柄 の塊から借りる（1か所）
  function 人の言(n) { try { return 道具.人柄.広間(n) || ['…']; } catch (e) { return ['…']; } }
  var 子表 = [
    { 名: '愛莉', 絵: 'f17_c_airi.webp', 比: 347 / 477, 影: 87, x: 180, y: 1392, 身: 1, 言: 人の言('愛莉') },
    { 名: 'ミスト', 絵: 'f17_c_mist.webp', 比: 353 / 503, 影: 84, x: 300, y: 1390, 身: 163 / 154, 言: 人の言('ミスト') },
    { 名: '奈央', 絵: 'f17_c_nao.webp', 比: 303 / 510, 影: 71, x: 640, y: 980, 身: 171 / 154, 言: 人の言('奈央') },
    { 名: 'セツナ', 絵: '絵/動き2_セツナ_立つ.webp', 比: 540 / 945, 影: 62, x: 690, y: 1590, 身: 168 / 154, 言: 人の言('セツナ'), 既定組: 'セツナ' },
    { 名: 'ヒナタ', 絵: 'f17_c_hinata.webp', 比: 197 / 538, 影: 43, x: 590, y: 1478.5, 身: 174 / 154, 言: 人の言('ヒナタ') }
  ];
  var ただいま = {}; ['愛莉', 'ミスト', '奈央', 'ヒナタ', 'セツナ'].forEach(function (n) { try { ただいま[n] = 道具.人柄.ただいま(n) || 'ただいま'; } catch (e) { ただいま[n] = 'ただいま'; } });

  // ---------------- 組み立て
  function 作る(tag, cls, 親) { var e = document.createElement(tag); if (cls) e.className = cls; if (親) 親.appendChild(e); return e; }
  function 絵(ファイル, cls, 親) { var i = 作る('img', cls, 親); i.alt = ''; i.draggable = false; i.decoding = 'async'; i.src = ファイル.indexOf('/') >= 0 ? ファイル : 元 + ファイル; return i; } // 版15: '絵/ショップ/…' のように場所ごと来た絵はそのまま
  function 置く(e, l, t, w, h, z) { var s = e.style; s.left = l + 'px'; s.top = t + 'px'; if (w != null) { s.width = w + 'px'; s.height = h + 'px'; } if (z != null) s.zIndex = z; }
  function 軽いか() { return html.hasAttribute('data-軽く'); }
  // 背景の層（土台がまだ持っていなければ、自分で後ろに1枚置く）
  var 背 = typeof 道具.画面.背景 === 'function' ? 道具.画面.背景() : (function () {
    var d = document.createElement('div'); d.className = '広-仮の背景';
    d.style.cssText = 'position:fixed;left:0;top:0;right:0;bottom:0;z-index:-1;pointer-events:none;overflow:hidden';
    document.body.insertBefore(d, document.body.firstChild); return d;
  })();
  var 根 = 作る('div', '広-根', 背);
  根.setAttribute('data-室', '0');
  var 舞台 = 作る('div', '広-舞台', 根);
  // 空（窓の外）: 景色の帯を2枚つないで横に流す。止まっている間は animation-play-state で止めるだけ（位置はそのまま）
  var 空 = 作る('div', '広-空', 舞台);
  var 軌 = 作る('div', '広-軌', 空);
  var 帯の幅 = Math.round(1719 * 818 / 409);
  for (var i = 0; i < 2; i++) { var 景 = 絵('f17_sky_scenery_s.webp', '広-景', 軌); 景.style.width = 帯の幅 + 'px'; }
  軌.style.setProperty('--p', 帯の幅 + 'px'); 軌.style.animationDuration = Math.round(帯の幅 / 流れの速さ) + 's'; 軌.style.animationTimingFunction = 流れの刻み(帯の幅);
  作る('div', '広-空色', 空);
  // 部屋の殻（2部屋で1枚。窓のところだけ透けている）。軽くする のときは半分の大きさの絵
  var 殻 = 絵('f17_shell_2room_s.webp', '広-殻', 舞台);
  if (!軽いか()) setTimeout(function () { var 大 = new Image(); 大.decoding = 'async'; 大.src = 元 + 'f17_shell_2room.webp'; var 替える = function () { if (!軽いか()) 殻.src = 大.src; }; if (大.decode) 大.decode().then(替える, function () { }); else 大.onload = 替える; }, 600); // 絵をほどき終えてから替える（ほどく間に一瞬消えて ちらつく のを防ぐ）
  // 窓のガラス戸4枚（形は窓の上・窓の下の線で切る）と、2回押す所
  var 窓 = 作る('div', '広-窓', 舞台);
  function 戸を作る(左, ox) {
    var d = 作る('div', '広-戸 ' + (左 ? '広-戸左' : '広-戸右'), 窓); 置く(d, ox, 50, 416, 816);
    var 点 = [], j;
    for (j = 0; j <= 13; j++) 点.push([j * 32, 表のy(窓の上, ox + j * 32) - 50]);
    for (j = 13; j >= 0; j--) 点.push([j * 32, 表のy(窓の下, ox + j * 32) - 50]);
    d.style.clipPath = 'polygon(' + 点.map(function (p) { return p[0] + 'px ' + p[1] + 'px'; }).join(',') + ')';
    return d;
  }
  [0, 416, 832, 1248].forEach(function (ox, n) { 戸を作る(n % 2 === 0, ox); });
  var 的 = 作る('div', '広-窓の的', 舞台); 置く(的, 0, 54, W, 806);
  // 家具（役は 家具の役 の表から。家具の id で引くので、家具を動かしても役は一緒）
  var 家具の絵 = {}, 家具の影 = {}, 家具の映 = {}, 配置中 = false, 持 = null;
  function 役(id) { try { return 道具.家具の役.役(id); } catch (e) { return null; } }
  function 家具の絵を作る(f) {
    // 床に置く物は、元の宿と同じ「床の影」と「床の映り（上下さかさ・下へ薄く）」を後ろに敷く（敷物・吊り物はなし）
    if (f[0].indexOf('rug') !== 0 && !吊りか(f[0])) { 家具の影[f[0]] = 作る('div', '広-床影', 舞台); 家具の映[f[0]] = 絵(f[1], '広-映', 舞台); 家具の影[f[0]].setAttribute('data-影の家具', f[0]); 家具の映[f[0]].setAttribute('data-影の家具', f[0]); }
    var e = 絵(f[1], '広-家', 舞台); e.setAttribute('data-家具', f[0]); 家具の絵[f[0]] = e;
    var r = 役(f[0]); if (r) { e.classList.add('広-押せる'); e.setAttribute('aria-label', r.名); }
    e.addEventListener('click', function (ev) { ev.stopPropagation(); if (!配置中) 家具を押した(f[0]); });
    e.addEventListener('pointerdown', function (ev) { if (配置中) 持ちあげる(f[0], ev); });
  }
  家具表.forEach(家具の絵を作る);
  // 版15 ショップの置き物（合図「ショップの置き物」{元, ラグ, 観葉植物, 家具:[{id, 絵}]}）: 買って置いた品を部屋に出す
  //  ・ラグ・観葉植物は、部屋のラグ（rug・rug2）と観葉植物（plant・plantT）の絵を替える（ラグは幅、植物は高さをそのままに、絵の縦横の比で）
  //  ・家具は 家具表 に 'shop_'+id で足して描く（はじめは右の部屋。⚙ 広間 の 🪑 で動かせて、置き場に覚える）。しまったら消す
  var 店の家具 = { // [幅, 高さ, 奥行き, 足の幅, はじめの x, y]（部屋の大きさに合わせた。ソファ・本棚・ランプは f17 の家具と同じ大きさ）
    sofaW: [392, 170, 34, 330, 1060, 1220], sofaG: [392, 170, 34, 330, 1440, 1220], sofaP: [392, 170, 34, 330, 1248, 1120],
    shelf2: [221, 246, 26, 190, 960, 1000], shelfG: [221, 246, 26, 190, 1540, 1000], lamp2: [63, 215, 12, 40, 880, 1150], lampP: [63, 215, 12, 40, 1620, 1150],
    tv: [300, 211, 24, 260, 1248, 990], side1: [200, 73, 20, 170, 1560, 1470]
  };
  var 替えた絵 = {}; // id → 元の [絵, 幅, 高さ]
  function 絵を替える(ids, 場所, 幅のまま) {
    ids.forEach(function (id) {
      var f = 家具[id]; if (!f) return;
      if (!替えた絵[id]) 替えた絵[id] = [f[1], f[4], f[5]];
      var 元の = 替えた絵[id];
      if (!場所) { f[1] = 元の[0]; f[4] = 元の[1]; f[5] = 元の[2]; delete 替えた絵[id]; return 描き替え(id); }
      var im = new Image(); im.decoding = 'async';
      im.onload = function () { var r = im.naturalHeight / Math.max(1, im.naturalWidth); f[1] = 場所; if (幅のまま) { f[4] = 元の[1]; f[5] = Math.round(元の[1] * r); } else { f[5] = 元の[2]; f[4] = Math.round(元の[2] / r); } 描き替え(id); };
      im.src = 場所;
    });
    function 描き替え(id) { var f = 家具[id], src = f[1].indexOf('/') >= 0 ? f[1] : 元 + f[1]; 家具の絵[id].src = src; if (家具の映[id]) 家具の映[id].src = src; 家具を描く(id); }
  }
  道具.掲示板.聞く(道具.合図.ショップの置き物, function (d) {
    d = d || {}; var 元の場所 = String(d.元 || '');
    function 場所(x) { return x ? 元の場所 + String(x) : ''; }
    絵を替える(['rug', 'rug2'], 場所(d.ラグ), true);
    絵を替える(['plant', 'plantT'], 場所(d.観葉植物), false);
    var 来た = {};
    (Array.isArray(d.家具) ? d.家具 : []).forEach(function (x) {
      var 大 = x && 店の家具[x.id]; if (!大) return;
      var id = 'shop_' + x.id; 来た[id] = 1; if (家具[id]) return;
      var f = [id, 場所(x.絵), 大[4], 大[5], 大[0], 大[1], null, 大[2], 大[3]];
      家具表.push(f); 家具[id] = f; 家具の絵を作る(f);
    });
    家具表.slice().forEach(function (f) {
      if (f[0].indexOf('shop_') !== 0 || 来た[f[0]]) return;
      [家具の絵, 家具の影, 家具の映].forEach(function (t) { if (t[f[0]]) { t[f[0]].remove(); delete t[f[0]]; } });
      家具表.splice(家具表.indexOf(f), 1); delete 家具[f[0]]; if (立 && 立.家[f[0]]) { 立の家具を外す(f[0]); }
    });
    家具が変わった();
  });
  // 花びら（1階案17 の fif-花群 と同じ: 窓が開いている間だけ、窓の前に22枚。CSS の animation だけ）
  var 花群 = 作る('div', '広-花群', 舞台);
  for (var hn = 0; hn < 22; hn++) { var 花 = 作る('div', '広-花', 花群), 長 = 8 + Math.random() * 5; 花.style.left = ((hn + Math.random()) / 22) * (W + 100) - 50 + 'px'; 花.style.top = 50 + Math.random() * 330 + 'px'; 花.style.animationDuration = 長 + 's'; 花.style.animationDelay = -Math.random() * 長 + 's'; }
  // 明かり（1階案17 の fif-暗 と同じ: 部屋ぜんぶに薄い影を1枚かける）
  var 影の幕 = 作る('div', '広-暗', 舞台); 置く(影の幕, 0, 0, W, H, 9400);
  var 暗い = !!道具.しまう.読む('暗い', false);
  function 明かりを描く() { if (暗い) 根.setAttribute('data-暗', ''); else 根.removeAttribute('data-暗'); }
  明かりを描く();
  // 手前のぼけた観葉植物（v243 の fif-前景: 左は左右反転・右はそのまま。絵そのものがぼけている）
  var 前幅 = 360, 前高 = Math.round(前幅 * 808 / 569), 前左 = -120 - 21;
  var 前景 = [絵('f17_plant_blur.webp', '広-前景 広-前景左', 舞台), 絵('f17_plant_blur.webp', '広-前景 広-前景右', 舞台)];
  置く(前景[0], 前左, H - 前高 * 0.62 - 21, 前幅 + 42, 前高 + 42, 9500);
  置く(前景[1], W - (前左 + 前幅 + 42), H - 前高 * 0.62 - 21, 前幅 + 42, 前高 + 42, 9500);
  // 秘密の本棚（1階案17 の 本棚を数える と同じ: 1秒以内に3回。窓が開いていて暗いときだけ）
  var 棚の履歴 = [], 台所の履歴 = [], ずれ中 = false, 戻す時計 = null, 扉の主 = '愛莉';
  家具の絵.island.setAttribute('data-台所', '');
  家具の絵.shelf.setAttribute('data-本棚', '');
  var 床扉 = 作る('div', '広-床扉', 舞台); 床扉.setAttribute('data-秘密の扉', '');
  // 立: 版32: 🧊 の部屋にいる間だけ {場, 家, …}
  function 家具を描く(id) {
    if (立) 立の家具(id);
    var f = 家具[id], p = 位置(id), z = f[6] != null ? f[6] : zOf(p.y);
    // 動かした家具は、はじめの場所との遠近の比で大きさを変える（奥ほど小さく）。吊り物はそのまま
    var k = (吊りか(id) ? 1 : Math.max(0.6, Math.min(1.4, 倍(p.x, p.y) / 倍(f[2], f[3])))) * 大(id), w = Math.round(f[4] * k), h = Math.round(f[5] * k);
    置く(家具の絵[id], p.x - w / 2, p.y - h, w, h, z);
    if (家具の影[id]) { var 床 = 床にあるか(id); 家具の影[id].style.display = 家具の映[id].style.display = 床 ? '' : 'none'; var sw = w * 1.1, sh = w * 0.26; 置く(家具の影[id], p.x - sw / 2, p.y + w * 0.027 - sh / 2, sw, sh, z - 1); 置く(家具の映[id], p.x - w / 2, p.y - 1, w, h, z - 1); }
    if (id === (扉の主 === 'セツナ' ? 'island' : 'shelf')) 置く(床扉, p.x - 96, p.y - 26, 192, 64, zOf(p.y) - 2);
  }
  家具表.forEach(function (f) { 家具を描く(f[0]); });
  function 家具を押した(id) {
    var r = '';
    try { r = 道具.家具の役.押す(id, '宿の広間'); } catch (e) { r = ''; }
    if (r === '明かり') { 暗い = !暗い; 明かりを描く(); 道具.しまう.書く('暗い', 暗い); }
    else if (r === 'スクリーン') スクリーンを降ろす();
    else if (r === '本棚') {
      var 今 = Date.now();
      if (棚の履歴.length && 今 - 棚の履歴[棚の履歴.length - 1] > 1000) 棚の履歴 = [];
      棚の履歴.push(今); if (棚の履歴.length < 3) return;
      棚の履歴 = []; if (窓あき && 暗い) 道具.掲示板.出す(道具.合図.秘密の入口, { から: '宿の広間', 主: '愛莉' });
    }
    else if (r === '台所') { // 版16: セツナの部屋の入口（本棚と同じ手順）
      var 今2 = Date.now();
      if (台所の履歴.length && 今2 - 台所の履歴[台所の履歴.length - 1] > 1000) 台所の履歴 = [];
      台所の履歴.push(今2); if (台所の履歴.length < 3) return;
      台所の履歴 = []; if (窓あき && 暗い) 道具.掲示板.出す(道具.合図.秘密の入口, { から: '宿の広間', 主: 'セツナ' });
    }
  }
  // ---- スクリーン（v243 の fif-幕 と同じ形・同じ動き: 降りるとき少し弾む。動くのは CSS の transform だけ）
  var 幕 = 作る('div', '広-幕', 舞台);
  function 幕の場所() { var p = 位置('cord'); 置く(幕, Math.max(0, Math.min(W - 760, p.x - 720)), Math.max(-200, Math.min(H - 702, p.y - 670)), 760, 702, 8); } // 版14: 幕は紐について動く
  幕の場所();
  幕.innerHTML = '<div class="幕-暗"></div><div class="幕-影"></div><div class="幕-縄" style="left:80px"></div><div class="幕-縄" style="left:676px"></div><div class="幕-金" style="left:82px"></div><div class="幕-金" style="left:678px"></div><div class="幕-棒"></div><div class="幕-布"></div><div class="幕-面"><div class="幕-選ぶ"><button type="button" class="幕-貼る">📋 コピーした動画を流す</button><div class="幕-欄の列"><input class="幕-欄" type="url" inputmode="url" placeholder="YouTube のリンクを貼る" aria-label="YouTube のリンク"><button type="button" class="幕-流す">▶</button></div><button type="button" class="幕-外">YouTube で探す</button></div></div><button type="button" class="幕-替">別の動画</button><button type="button" class="幕-閉">とじる</button>';
  var 面 = 幕.querySelector('.幕-面'), テレビ中 = false, 追う時計 = null, 前の枠 = null, 降り待ち = null;
  幕.addEventListener('click', function (ev) { ev.stopPropagation(); });
  function 面の枠() { var r = 面.getBoundingClientRect(); return { l: r.left, t: r.top, w: r.width, h: r.height }; }
  function 幕を上げる() { 埋めを外す(); 根.removeAttribute('data-大'); 面.style.transform = ''; 幕.style.zIndex = '8'; clearTimeout(降り待ち); clearInterval(追う時計); 追う時計 = null; 前の枠 = null; 根.removeAttribute('data-幕'); 根.removeAttribute('data-上映'); 根.removeAttribute('data-外'); }
  function 追う() { // 部屋を左右に替えたり向きを変えたら、アプリの窓も幕について動く
    var r = 面の枠(), p = 前の枠; if (p && Math.abs(r.l - p.l) < 0.5 && Math.abs(r.t - p.t) < 0.5 && Math.abs(r.w - p.w) < 0.5 && Math.abs(r.h - p.h) < 0.5) return;
    前の枠 = r; 道具.小窓.テレビを動かす(r);
  }
  function テレビの知らせ(種) {
    if (種 === 'opened') { テレビ中 = true; 根.setAttribute('data-上映', ''); 前の枠 = null; 追う(); clearInterval(追う時計); 追う時計 = setInterval(追う, 400); }
    else if (種 === 'closed' || 種 === 'error') { テレビ中 = false; 幕を上げる(); }
  }
  function スクリーンを降ろす() {
    if (立) 立の並べ();
    if (根.hasAttribute('data-幕')) return;
    根.setAttribute('data-幕', '');
    降り待ち = setTimeout(function () { // 幕が降りきってから（1.6秒の弾み）
      if (!根.hasAttribute('data-幕')) return;
      var r = 面の枠();
      if (道具.小窓.テレビがある() && r.w > 20 && r.h > 12) { if (!道具.小窓.テレビを開く(r, テレビの知らせ)) 幕を上げる(); }
      else ウェブで流す(); // 版14: ブラウザでも幕の上でそのまま流す（前に見ていた動画の続きから）
    }, 1700);
  }
  function スクリーンを閉じる() { if (テレビ中) { 道具.小窓.テレビを閉じる(); テレビ中 = false; } 幕を上げる(); }
  幕.querySelector('.幕-閉').addEventListener('click', スクリーンを閉じる);
  // ---- 版14（12-18 ケンジ「押したらその場で再生がいい。今は外で開いちゃう」）: ブラウザでは幕の面に YouTube の埋めこみを置いて流す。
  //   流す動画は 小窓の橋 が覚えている「前に見ていた動画と秒」（小窓アプリと同じ表）。覚えがなければ、コピーしたリンクか貼ったリンクで流す。
  //   見ている間は秒を 小窓の橋 に返して覚える（次は続きから）。埋めこみを止めている動画（エラー 101・150）だけ、外の YouTube で続きを開く
  var 埋め = null, 埋めのID = '', 埋めの時計 = null;
  function 埋めを外す() { clearInterval(埋めの時計); 埋めの時計 = null; if (埋め) { 埋め.remove(); 埋め = null; } 埋めのID = ''; 根.removeAttribute('data-埋め'); }
  function ウェブで流す() { var 前 = 道具.小窓.前の動画(); if (前 && 前.id) 埋めで流す(前.id, 前.秒); else 選ぶを出す(''); }
  function 選ぶを出す(字) { 埋めを外す(); 根.setAttribute('data-外', ''); 根.setAttribute('data-上映', ''); var b = 幕.querySelector('.幕-貼る'); b.textContent = 字 || '📋 コピーした動画を流す'; }
  function 埋めで流す(id, 秒) {
    埋めを外す(); 根.removeAttribute('data-外'); 根.setAttribute('data-上映', ''); 根.setAttribute('data-埋め', '');
    埋めのID = id; 秒 = Math.max(0, Math.floor(+秒 || 0));
    埋め = document.createElement('iframe'); 埋め.className = '幕-埋め';
    埋め.src = 'https://www.youtube.com/embed/' + id + '?autoplay=1&playsinline=1&rel=0&enablejsapi=1&start=' + 秒 + '&origin=' + encodeURIComponent(location.origin);
    埋め.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; 埋め.setAttribute('allowfullscreen', ''); 埋め.referrerPolicy = 'strict-origin-when-cross-origin'; 埋め.title = 'YouTube';
    埋め.addEventListener('load', function () { try { 埋め.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), 'https://www.youtube.com'); } catch (e) { } });
    面.appendChild(埋め);
  }
  var 埋めの秒 = 0, 埋めの総 = 0, 書いた時 = 0;
  window.addEventListener('message', function (ev) {
    if (!埋め || ev.source !== 埋め.contentWindow || !/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(ev.origin)) return;
    var d; try { d = typeof ev.data === 'string' ? JSON.parse(ev.data) : ev.data; } catch (e) { return; }
    if (!d || typeof d !== 'object') return;
    if (d.event === 'onError') { var 今のID = 埋めのID, 秒 = Math.floor(埋めの秒); 埋めを外す(); 選ぶを出す(''); 外の続き = 'https://m.youtube.com/watch?v=' + 今のID + (秒 > 0 ? '&t=' + 秒 + 's' : ''); 幕.querySelector('.幕-外').textContent = 'この動画は埋めこみ不可。YouTube で続きを開く'; return; }
    var i = d.info; if (d.event !== 'infoDelivery' || !i || typeof i !== 'object') return;
    if (typeof i.duration === 'number' && i.duration > 0) 埋めの総 = i.duration;
    if (typeof i.currentTime === 'number') { 埋めの秒 = i.currentTime; var 今 = Date.now(); if (今 - 書いた時 > 5000) { 書いた時 = 今; 道具.小窓.動画の位置(埋めのID, 埋めの秒, 埋めの総); } }
  });
  var 外の続き = '';
  幕.querySelector('.幕-外').addEventListener('click', function () { 道具.小窓.外で開く(外の続き || 'https://www.youtube.com/'); 外の続き = ''; this.textContent = 'YouTube で探す'; 幕を上げる(); });
  function リンクで流す(字) { var id = 道具.小窓.動画ID(字); if (id) { 外の続き = ''; 幕.querySelector('.幕-外').textContent = 'YouTube で探す'; 埋めで流す(id, 道具.小窓.動画ID && (道具.小窓.前の動画() || {}).id === id ? (道具.小窓.前の動画() || {}).秒 : 0); return true; } return false; }
  幕.querySelector('.幕-貼る').addEventListener('click', function () {
    var b = this;
    if (!navigator.clipboard || !navigator.clipboard.readText) { b.textContent = '下の欄に貼ってね'; return; }
    navigator.clipboard.readText().then(function (t) { if (!リンクで流す(t)) b.textContent = 'コピーに YouTube のリンクがないよ'; }, function () { b.textContent = '下の欄に貼ってね'; });
  });
  var 欄 = 幕.querySelector('.幕-欄');
  function 欄で流す() { if (!リンクで流す(欄.value)) { 欄.value = ''; 欄.placeholder = 'YouTube のリンクじゃないみたい'; } else 欄.value = ''; }
  幕.querySelector('.幕-流す').addEventListener('click', 欄で流す);
  欄.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); 欄で流す(); } });
  幕.querySelector('.幕-替').addEventListener('click', function () { if (テレビ中) { 道具.小窓.テレビを閉じる(); テレビ中 = false; } 選ぶを出す(''); });
  // 版14（ケンジ「ダブルタップで大きい小さい」）: 幕（枠・布・棒）を2回すばやく押すと、面が画面いっぱいに大きくなる／もとにもどる。小窓のテレビも 追う で一緒に動く
  var 幕の前押し = 0;
  幕.addEventListener('pointerup', function (ev) {
    if (ev.target.closest('button, input, iframe')) return;
    var 今 = Date.now(); if (今 - 幕の前押し < 320) { 幕の前押し = 0; 大きさを替える(); } else 幕の前押し = 今;
  });
  function 大きさを替える() {
    if (根.hasAttribute('data-大')) { 根.removeAttribute('data-大'); 面.style.transform = ''; 幕.style.zIndex = '8'; return; }
    面.style.transform = ''; var r = 面.getBoundingClientRect(), vw = window.innerWidth, vh = window.innerHeight;
    if (r.width < 4) return;
    var s = Math.min(vw * 0.96 / r.width, vh * 0.9 / r.height), k = r.width / 720; // k: 舞台の縮み（面の中の px → 画面の px）
    var dx = (vw / 2 - (r.left + r.width / 2)) / k, dy = (vh / 2 - (r.top + r.height / 2)) / k;
    根.setAttribute('data-大', ''); 幕.style.zIndex = '9700'; 面.style.transform = 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px) scale(' + s.toFixed(3) + ')';
  }
  window.addEventListener('pagehide', function () { if (テレビ中) スクリーンを閉じる(); });
  function 本棚をずらす(開く, 主) {
    ずれ中 = 開く; clearTimeout(戻す時計);
    if (開く) { 扉の主 = 主 === 'セツナ' ? 'セツナ' : '愛莉'; 家具を描く(扉の主 === 'セツナ' ? 'island' : 'shelf'); 根.setAttribute(扉の主 === 'セツナ' ? 'data-台所ずれ' : 'data-棚ずれ', ''); 戻す時計 = setTimeout(function () { 本棚をずらす(false); }, 60000); }
    else { 根.removeAttribute('data-棚ずれ'); 根.removeAttribute('data-台所ずれ'); 床扉.removeAttribute('data-開'); }
    if (立) 立のずれ(開く);
  }
  道具.掲示板.聞く(道具.合図.秘密の本棚が開く, function (d) { 本棚をずらす(true, d && d.主); });
  床扉.addEventListener('click', function (ev) {
    ev.stopPropagation(); if (!ずれ中 || 床扉.hasAttribute('data-開')) return;
    床扉.setAttribute('data-開', '');
    var 誰 = 扉の主; setTimeout(function () { 本棚をずらす(false); 道具.掲示板.出す(道具.合図.秘密の扉を開けた, { から: '宿の広間', 主: 誰 }); }, 450);
  });
  // 4人: 足もとが (x,y) の0の大きさの箱を transform で動かす。中の絵は 倍1 の大きさで置き、箱の scale で遠近を出す
  function 子の大きさを読む(c) { var v = +道具.しまう.共に読む('大きさ/子/' + c.名, 1); c.大 = v > 0.2 && v < 5 ? v : 1; }
  子表.forEach(function (c, n) {
    c.番 = n; c.hm = 1; 子の大きさを読む(c);
    var h0 = Math.round(150 * c.身), w0 = Math.round(h0 * c.比);
    c.e = 作る('div', '広-子', 舞台); c.e.setAttribute('data-だれ', c.名);
    var 影 = 作る('div', '広-影', c.e); var sw = c.影 * c.身 * 1.1, sh = sw * 0.24; 置く(影, -sw / 2, -sh / 2, sw, sh);
    c.映 = 絵(c.絵, '広-映 広-子映', c.e); 置く(c.映, -w0 / 2, -1, w0, h0);
    c.動箱 = 作る('div', '広-動箱', c.e); 置く(c.動箱, -w0 / 2, -h0, w0, h0); // 版17: 動く服の動き（立つ・歩く・座る・話す）
    c.体 = 絵(c.絵, '広-体', c.e); 置く(c.体, -w0 / 2, -h0, w0, h0); c.体.setAttribute('aria-label', c.名);
    try { new MutationObserver(function () { if (c.映.src !== c.体.src) c.映.src = c.体.src; }).observe(c.体, { attributes: true, attributeFilter: ['src'] }); } catch (e) { }
    c.印 = 作る('div', '広-しぐさ', c.e); c.印.style.bottom = (h0 + 8) + 'px'; c.印.hidden = true;
    // マスコットの子（部屋の役）をさわるとメニュー（浮いているマスコットをさわった時と同じ）。ほかの子は ひとこと
    // 版13（ケンジ「キャラがマスコットに被ってメニューが開けない」）: 重なった所を押したら、下にマスコットの子がいればそちらが先（メニュー）。
    //   ほかの子は ひとこと言って「選んだ子」になる。床を押すとその子がそこへ歩く（v243 と同じ。マスコットの前からどかせる）
    c.体.addEventListener('click', function (ev) {
      ev.stopPropagation();
      if (配置中) { 子のゲージ(c); return; }
      if (c.役 || マスコットが下に(ev.clientX, ev.clientY)) { 選ぶ(null); 話す(c.役 ? c : 子を探す(役の名) || c); 道具.画面.メニューを開く(true); return; } // 版46（12-23 けんじ「声が再生されないー！」）: マスコットの子は メニューを開くだけで、ひとことを言っていなかった
      選ぶ(選んだ子 === c ? null : c); 話す(c);
    });
  });
  var 選んだ子 = null;
  function 選ぶ(c) { 選んだ子 = c; 子表.forEach(function (d) { if (d === c) d.e.setAttribute('data-選', ''); else d.e.removeAttribute('data-選'); }); }
  function マスコットが下に(x, y) {
    var m = 子表.filter(function (d) { return d.役; })[0]; if (!m || !document.elementsFromPoint) return false;
    return document.elementsFromPoint(x, y).indexOf(m.体) >= 0;
  }
  舞台.addEventListener('click', function (ev) { // 選んだ子を、押した床へ歩かせる
    if (!選んだ子 || 配置中) return;
    var r = 舞台.getBoundingClientRect(), k = r.width / W; if (!k) return;
    var x = (ev.clientX - r.left) / k, y = (ev.clientY - r.top) / k;
    if (y < 壁のy(x) + 8) return;
    var c = 選んだ子; 選ぶ(null); if (c.話し中) 話しおわり(c);
    その場で止める(c); しぐさ(c, ''); c.座 = false; 席を立つ(c); 放す(c);
    歩く(c, 寄せる(x, y, c), function () { 待つ(c, 6 + Math.random() * 6, function () { 次の行い(c); }); });
  });
  var 吹 = 作る('div', '広-吹', 根); 吹.hidden = true;

  // ---------------- 見せ方（1階案17 の fif配置）
  //  スマホ: 1部屋（幅 832）を画面いっぱいに。室 0 = 左・1 = 右。横になぞると入れかわる
  //  パソコン（横 640 以上・横長）: 2部屋を1画面で。🏮 話す板が開いていれば、板のぶん左に寄せる（板が広すぎるときは板の下）
  //  家具を動かす間: 2部屋ぜんぶを画面に入れる
  var 室 = 0, 始まった = false, 並べ待ち = null;
  var 配置 = { k: 1, x0: 0, ty: 0, vw: 1, vh: 1, 見幅: 1, 広い: false, 覆う: false };
  function 並べる() {
    if (立) { 立の並べ(); return; }
    var vw = 根.clientWidth || window.innerWidth || 360, vh = 根.clientHeight || window.innerHeight || 640;
    var 話す板 = html.hasAttribute('data-話す'), 広い = vw >= 640 && vw >= vh * 0.9, k, x0, ty, 見幅 = vw, 覆う = 話す板 && !広い;
    if (配置中) { k = Math.min(vw / W, vh / H); x0 = (vw - W * k) / 2; ty = (vh - H * k) / 2; }
    else if (広い) {
      var 板 = 話す板 ? 道具.画面.右の幅() : 0, rw = vw - 板; // 版50（12-25）: 全画面で チャットのとなりに窓が並ぶ時は、その左（画面の左半分）に部屋を描く
      if (rw < 240) { rw = vw; 覆う = 話す板; }
      k = Math.max(rw / W, vh / 1650);
      var hv = Math.min(H, vh / k), y0 = hv >= 1480 ? 0 : Math.max(0, Math.min(H - hv, Math.min(1480 - hv, 250)));
      x0 = rw / 2 - W / 2 * k; ty = -y0 * k; 見幅 = rw;
    } else {
      k = Math.max(vw / 部屋幅, vh / H);
      var vhh = Math.min(H, vh / k), y1 = vhh < 900 ? Math.max(0, Math.min(H - vhh, Math.round(1230 - vhh / 2))) : 0;
      x0 = Math.round((vw - 部屋幅 * k) / 2) - 室 * 部屋幅 * k; ty = -y1 * k;
    }
    var 前の広い = 配置.広い;
    配置 = { k: k, x0: x0, ty: ty, vw: vw, vh: vh, 見幅: 見幅, 広い: 広い, 覆う: 覆う };
    if (広い) 根.setAttribute('data-広い', ''); else 根.removeAttribute('data-広い');
    舞台.style.transform = 'translate(' + x0.toFixed(1) + 'px,' + ty.toFixed(1) + 'px) scale(' + k.toFixed(5) + ')';
    if (前の広い !== 広い && 始まった) みんなを見る部屋へ();
  }
  window.addEventListener('resize', function () { clearTimeout(並べ待ち); 並べ待ち = setTimeout(function () { 並べる(); 役を見直す(false); }, 120); });
  並べる();
  // 画面に見えている床（部屋の座標）。歩く先はなるべくこの中から選ぶ
  function 見える床() {
    if (立) return { 左: 70, 右: W - 70, 上: 965, 下: 1690 };
    var p = 配置, 左 = -p.x0 / p.k, 右 = (p.見幅 - p.x0) / p.k, 上 = -p.ty / p.k, 下 = (p.vh - p.ty) / p.k;
    return { 左: Math.max(60, 左 + 50), 右: Math.min(W - 60, 右 - 50), 上: Math.max(930, 上 + 160), 下: Math.min(1700, 下 - 30) };
  }
  function 寄せる(x, y, c) {
    if (立) return 近い空き(x, y, c);
    var v = 見える床();
    if (v.左 < v.右) x = Math.max(v.左, Math.min(v.右, x));
    y = Math.max(壁のy(x) + 8, Math.min(H - 6, y));
    if (v.上 < v.下) y = Math.max(v.上, Math.min(v.下, y));
    return 近い空き(x, y);
  }
  // スマホで左右を入れかえる（横になぞる。v243 の fif横になぞった と同じ: 60px 以上・縦の1.5倍より横・0.8秒以内）
  function 室を替える(n) {
    n = n ? 1 : 0; if (立 || n === 室 || 配置.広い || 配置中) return;
    室 = n; 根.setAttribute('data-室', String(n));
    if (!軽いか()) { 舞台.style.transition = 'transform .32s cubic-bezier(.22,.8,.3,1)'; setTimeout(function () { 舞台.style.transition = ''; }, 360); }
    並べる(); みんなを見る部屋へ();
  }
  // なぞりは部屋の床のどこからでも（床は押せない層なので、指は document で見る）。窓・メニュー・板の上から始めたのは数えない。
  // スマホはタッチの合図で見る（ブラウザが指を取ると pointerup が来ないので）。マウスは pointer
  var 押し始め = null, 指の今 = null;
  function 部屋の上か(t) { return !!t && (t === document.body || t === html || 根.contains(t)); }
  function 始め(x, y, t) { 押し始め = 部屋の上か(t) && !配置中 ? { x: x, y: y, 時: Date.now() } : null; 指の今 = null; }
  function 終わり(x, y) {
    var s = 押し始め; 押し始め = null; if (!s || 持 || 配置中) return;
    var dx = x - s.x, dy = y - s.y;
    if (Date.now() - s.時 > 800 || Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    室を替える(dx < 0 ? 1 : 0);
  }
  document.addEventListener('touchstart', function (ev) { if (ev.touches.length !== 1) { 押し始め = null; return; } var p = ev.touches[0]; 始め(p.clientX, p.clientY, ev.target); }, { passive: true, capture: true });
  document.addEventListener('touchmove', function (ev) { var p = ev.touches[0]; if (p) 指の今 = { x: p.clientX, y: p.clientY }; }, { passive: true, capture: true });
  document.addEventListener('touchend', function (ev) { var p = ev.changedTouches[0]; if (p) 終わり(p.clientX, p.clientY); }, { passive: true, capture: true });
  document.addEventListener('touchcancel', function () { if (指の今) 終わり(指の今.x, 指の今.y); else 押し始め = null; }, { passive: true, capture: true });
  document.addEventListener('pointerdown', function (ev) { if (ev.pointerType !== 'touch') 始め(ev.clientX || 0, ev.clientY || 0, ev.target); }, true);
  document.addEventListener('pointerup', function (ev) { if (ev.pointerType !== 'touch') 終わり(ev.clientX || 0, ev.clientY || 0); }, true);
  // 見ていない部屋にいる子は、見ている部屋のはしへ移して、中へ歩かせる（v243 の fifみんなを見る部屋へ）
  function みんなを見る部屋へ() {
    if (配置.広い) return;
    var 縁 = 室 === 0 ? 部屋幅 - 70 : 部屋幅 + 70, 向 = 室 === 0 ? -1 : 1;
    子表.forEach(function (c) {
      if (Math.floor(c.x / 部屋幅) === 室) return;
      その場で止める(c); しぐさ(c, ''); c.座 = false; 席を立つ(c);
      var p = 近い空き(縁, c.y); c.x = p.x; c.y = p.y; 動かす(c, c.x, c.y, 0); 重なり(c, c.y);
      if (止まるか() || c.話し中 || 配置中) { var q = 近い空き(縁 + 向 * 200, c.y); c.x = q.x; c.y = q.y; 動かす(c, c.x, c.y, 0); c.再開 = function () { 次の行い(c); }; return; }
      歩く(c, { x: 縁 + 向 * (150 + Math.random() * 260), y: c.y + (Math.random() - 0.5) * 80 }, function () { 待つ(c, 2 + Math.random() * 3, function () { 次の行い(c); }); });
    });
  }

  // ---------------- 窓（2回押すと開く・閉じる）
  var 窓あき = false, 花の針 = 0, 窓の針 = 0;
  function 窓を描く() { clearTimeout(花の針); clearTimeout(窓の針); 根.removeAttribute('data-花やむ'); 戸を動かす(); if (!窓あき) { 根.removeAttribute('data-開'); return; } 根.setAttribute('data-開', ''); 花の針 = setTimeout(function () { 根.setAttribute('data-花やむ', ''); }, 25000); 窓の針 = setTimeout(窓を閉める, 180000); }
  function 窓を切る() { 窓あき = !窓あき; 窓を描く(); }
  function 窓を閉める() { if (窓あき) 窓を切る(); }
  var 前の押し = { 時: 0, x: 0, y: 0 };
  的.addEventListener('click', function (ev) {
    if (配置中) return;
    var 今 = Date.now(), x = ev.clientX || 0, y = ev.clientY || 0;
    if (今 - 前の押し.時 < 420 && Math.abs(x - 前の押し.x) + Math.abs(y - 前の押し.y) < 48) { 前の押し.時 = 0; 窓を切る(); return; }
    前の押し = { 時: 今, x: x, y: y };
  });
  窓を描く();

  // ---------------- 朝・昼・夕方・夜（空に薄い色を重ねるだけ）
  function 時の色() {
    var 時 = new Date().getHours(), v = 時 >= 16 && 時 < 19 ? '夕' : (時 >= 19 || 時 < 6) ? '夜' : '';
    var 前の時 = 根.getAttribute('data-時') || ''; if (v) 根.setAttribute('data-時', v); else 根.removeAttribute('data-時'); if (v !== 前の時 && 立) 立.壁の絵.forEach(function (b) { b.空(); });
  }
  時の色(); setInterval(function () { if (!document.hidden) 時の色(); }, 5 * 60 * 1000);

  // ---------------- 止まる時（隠れている・軽くする）
  // 版36（12-23 けんじ「スマホのバッテリー消費が急激に上がった」）: 後ろ … チャット・窓・ページが部屋をほとんど隠している間は、外の景色・歩き・動く絵を止めて待つ（消さないので、閉じればその場で続きから動く）
  //   前は、スマホでチャットを開いている間も 後ろで全員が動き続けていた。小窓の中（部屋は出ない）では 動画も手放す
  var 後ろ = false;
  function 隠しているか(e) { if (!e || e.hidden || !e.offsetParent && getComputedStyle(e).position !== 'fixed') return false; var r = e.getBoundingClientRect(), w = window.innerWidth, h = window.innerHeight; return (Math.min(r.right, w) - Math.max(r.left, 0)) * (Math.min(r.bottom, h) - Math.max(r.top, 0)) >= w * h * .8 && Math.min(r.right, w) - Math.max(r.left, 0) >= w * .9; }
  function 後ろか() {
    if (html.hasAttribute('data-小窓')) return true; if (document.hidden) return 後ろ;
    if (!根.offsetParent || html.getAttribute('data-並び窓') === '覆') return true;
    if (html.hasAttribute('data-話す') && 隠しているか(document.querySelector('.土台-話す'))) return true;
    var a = document.querySelectorAll('[data-窓]:not([hidden])'); for (var i = 0; i < a.length; i++) if (隠しているか(a[i])) return true;
    return false;
  }
  function 後ろを見る() { var b = 後ろか(); if (b === 後ろ) return; 後ろ = b; 動きの番(); if (b) みんな止まる(false); else みんな動く(); }
  // 版40（12-23 けんじ「小窓開くとこんな感じでキレイに開かないときある」。写真では チャットの板の白い地が上の4分の1しか無く、下に部屋が透けていた）:
  //   わけ: スマホの WebView が絵を置ける量には上限があり、回せる部屋の層（床・壁・家具の面）と チャットの板を合わせると こえる。こえた分は描かれず、透ける・ちらつく。
  //   直し: 板に隠れた所の部屋を切り落とす（板の左のすき間から見える所は そのまま本物）。隠れた分の置き場が すぐ板に回る。秘密の部屋の間は、下のみんなの部屋を ぜんぶおろす
  var 切った = '';
  function 切り落とす() {
    var v = '', 板 = document.querySelector('.土台-話す');
    if (html.hasAttribute('data-秘密')) v = '全';
    else if (html.hasAttribute('data-話す') && 板 && 板.offsetWidth && 板.offsetHeight >= window.innerHeight * .8) { var 左 = Math.max(0, Math.ceil(板.getBoundingClientRect().left) + 3); if (左 < window.innerWidth - 8) v = 'inset(0 ' + (window.innerWidth - 左) + 'px 0 0)'; }
    if (v === 切った) return; 切った = v; 根.style.clipPath = v === '全' ? '' : v; if (v === '全') 根.setAttribute('data-おろす', ''); else 根.removeAttribute('data-おろす');
  }
  // 開く動きの間は、板の左はしを追って切る（部屋と板の両方を まるごと持つ瞬間を作らない）。1こま遅れても 板の下に残るだけで すき間は出ない。閉じる時は 先に部屋をもどす
  function 切りながら開く() { var 終 = performance.now() + 520; (function 追う() { 切り落とす(); if (performance.now() < 終 && html.hasAttribute('data-話す')) requestAnimationFrame(追う); })(); }
  // 版42: 窓（設定・書く など。上と下に部屋がのぞく）は 切り落とせないので、窓に すっぽり隠れた物（家具の面・子・影・下に重なった窓）だけを伏せる。見える所は1つも変えない
  //   窓が動く・閉じる・小さくなる時は、画面に出る前に（MutationObserver は描く前に来る）起こす。落ち着いたら伏せ直す
  var 伏せた = [], 伏せの枠 = '', 伏せの針 = 0;
  function 開いた窓() { return Array.prototype.filter.call(document.querySelectorAll('.土台-窓置き>[data-窓]:not([hidden])'), 隠しているか).sort(function (a, b) { return (+b.style.zIndex || 0) - (+a.style.zIndex || 0); }); }
  function 枠の字(a) { return a.map(function (e) { var r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map(Math.round).join() + '/' + e.style.zIndex; }).join('|'); }
  function 起こす() { 伏せの枠 = ''; 伏せた.splice(0).forEach(function (e) { e.removeAttribute('data-伏'); }); }
  function 伏せる() {
    if (document.hidden) return; var 窓 = html.hasAttribute('data-小窓') ? [] : 開いた窓(), k = 枠の字(窓); if (k === 伏せの枠) return; 起こす(); if (!窓.length) return; 伏せの枠 = k;
    var w = 窓[0].getBoundingClientRect(), 幅 = window.innerWidth, 高 = window.innerHeight, 中 = function (r) { return r.right <= 0 || r.left >= 幅 || r.bottom <= 0 || r.top >= 高 || (Math.max(0, r.left) >= w.left - 1 && Math.min(幅, r.right) <= w.right + 1 && r.top >= w.top && r.bottom <= w.bottom); };
    var 物 = 窓.slice(1).filter(function (e) { return 中(e.getBoundingClientRect()); });
    根.querySelectorAll('.立-面,.立-影,.立-箱影,img,canvas,.広-影').forEach(function (e) { if (e.matches('.立-壁絵,.立-床絵,.立-床続き')) return; var r = e.getBoundingClientRect(); if (r.width >= 1 && r.height >= 1 && 中(r)) 物.push(e); });
    物.forEach(function (e) { e.setAttribute('data-伏', ''); }); 伏せた = 物;
  }
  function 窓が変わった() { if (伏せの枠 && 枠の字(開いた窓()) !== 伏せの枠) 起こす(); clearTimeout(伏せの針); 伏せの針 = setTimeout(伏せる, 260); }
  setTimeout(function () { var o = document.querySelector('.土台-窓置き'); if (o && typeof MutationObserver === 'function') new MutationObserver(function (l) { if (l.some(function (m) { return m.target.parentNode === o || m.type === 'childList'; })) 窓が変わった(); }).observe(o, { attributes: true, attributeFilter: ['hidden', 'style'], subtree: true }); }, 0);
  function 止まるか() { return 後ろ || 消すか(); }
  function 消すか() { return document.hidden || 軽いか() || html.hasAttribute('data-秘密') || 調整中 || html.hasAttribute('data-小窓'); } // 版15: 秘密の部屋の間・ゲージの間も止まる
  // 版37（ケンジ「スマホのバッテリー消費が急激に上がった」）: 触っていない間も休む（隠れている間は 版36 の 後ろ）。休む間は 最後の絵のまま（止まった絵には替えない）
  //   版47（12-23 けんじ「モーションもちょっと再生されなくなっちゃった」）: 見ている間は止めない。下の 静・眠 は ひかえめ（電池20％から・自分で選んだ時）だけ。ふだんは 30分さわらなければ休む（つけっぱなしのパソコン）。
  //     電池は、画面を消した時・チャットや小窓で隠れた時に止まることで守る
  //   静 = 30秒さわっていない（空は止まり、新しく歩きださず、動くのは1人ずつ）。眠 = 3分さわっていない（ぜんぶ止まる。触ればすぐ起きる）
  var 静 = false, 眠 = false, 触った時 = Date.now();
  // 版48: 節電は中身ごと（塊/節電.js）。data-ひかえめ = 効いている物: 子（2人ずつ）・空（景色を止める）・早（30秒と3分で休む）
  function 節電(k) { return (' ' + (html.getAttribute('data-ひかえめ') || '') + ' ').indexOf(' ' + k + ' ') >= 0; }
  function 休むか() { return 止まるか() || 眠; }
  function 休みを見る() {
    if (document.hidden) return; if (話し手) 触った時 = Date.now(); var 控 = 節電('早'), 前 = 休むか(), 前静 = 静, 秒 = (Date.now() - 触った時) / 1000; 静 = 控 && 秒 > 30; 眠 = 秒 > (控 ? 180 : 1800);
    var 今 = 休むか(); if (前 !== 今) { if (今) みんな止まる(false); else みんな動く(); } else if (前静 && !静 && !今) みんな動く(); if (前 !== 今 || 立) 動きの番(); 空を進める();
  }
  ['pointerdown', 'keydown'].forEach(function (k) { window.addEventListener(k, function () { var 起 = 静 || 眠; 触った時 = Date.now(); if (起) 休みを見る(); }, { passive: true, capture: true }); });
  // 回せる部屋の刻み（ここ1つだけ）: 子の絵・歩き・空の流れを 同じ瞬間にまとめて動かす＝画面を描くのは その回数だけ。
  //   話す・歩く子がいれば1秒24回、立つ・座るだけなら12回、だれも動かなければ 空のために4回。前は それぞれが別々に動いて、合わせて1秒60回 部屋ぜんぶを描いていた
  var 刻みの針 = 0, 写す = null, 空の時 = 0;
  function 空を進める() { if (!刻みの針 && 立 && 写す && !document.hidden) 刻みの針 = setTimeout(function () { requestAnimationFrame(刻む); }, 1); }
  function 刻む() {
    刻みの針 = 0; if (!立 || !写す || document.hidden || html.hasAttribute('data-秘密')) return; // 秘密の部屋の間は、あちらの刻みが持つ
    var 今 = performance.now(), 歩 = 立.場.進める(), 絵 = 写す(), 休 = 休むか(), 流 = !休 && !静 && !節電('空') && 立.空;
    子表.forEach(function (c) { var 弾 = c.e.hasAttribute('data-歩') && !c.e.hasAttribute('data-動く') && !休; if (弾 || c.弾んだ) { c.弾んだ = 弾; c.体.style.transform = 弾 ? 'translateY(' + (-3.2 * Math.abs(Math.sin(今 / 190))).toFixed(1) + 'px)' : ''; if (弾) 歩 = true; } });
    if (流 && 今 - 空の時 >= 240) { 空の時 = 今; if (!立.回し中 && Math.cos(立.場.見方().角 * Math.PI / 180) > -.1) { 流.x += 流れの速さ / 4; 流.空(); } }
    if (歩 || 絵 || 流) 刻みの針 = setTimeout(function () { requestAnimationFrame(刻む); }, 歩 || 絵 === 2 ? 33 : 絵 ? 74 : 242);
  }
  function 止めの印() { if (休むか()) 根.setAttribute('data-止', ''); else 根.removeAttribute('data-止'); }

  // ---------------- 歩く（1区切り = transition 1回。毎フレームの JS はない）
  function 動かす(c, x, y, 秒) {
    if (立 && c.板) { var q = 立の点(x, y); 立.場.動かす(c.板, q.x, q.y, 秒); if (秒 > 0) 空を進める(); c.e.style.transition = 'none'; c.e.style.transform = 'scale(' + (立の倍 * (c.大 || 1)).toFixed(3) + ')'; return; }
    var S = 倍(x, y) * (c.hm || 1) * (c.大 || 1);
    c.e.style.transition = 秒 > 0 ? 'transform ' + 秒.toFixed(2) + 's steps(' + Math.max(1, Math.round(秒 * 30)) + ')' : 'none'; // 版36: 1秒30こま（前は画面の速さ＝60〜120回で描き替えていた。絵のほうは1秒24こま）
    c.e.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) scale(' + S.toFixed(3) + ')';
  }
  // 経験の帳 lu-075: すれちがう子どうしで前後が行ったり来たりすると ちらつく。歩く間は 12px より動いた時だけ前後を変える（止まる時・置く時は すぐ変える）
  function 重なり(c, y, 歩き) { if (歩き && c.zy != null && Math.abs(y - c.zy) < 12) return; c.zy = y; c.e.style.zIndex = Math.round(Math.floor(y / 6) * 12 + 10 + c.番 * 2); }
  // v243 の fif待ちを決める: 待っている子どうしで、動きだす時が3秒より近くならないように選ぶ（みんな一度に動きださない）
  function 待ちを決める(c, 基, 幅) {
    var 今 = Date.now(), v = 基;
    for (var k = 0; k < 8; k++) {
      v = 基 + Math.random() * 幅;
      var 当たる = 子表.some(function (d) { return d !== c && d.動きだす && Math.abs(d.動きだす - (今 + v * 1000)) < 3000; });
      if (!当たる) break;
    }
    c.動きだす = 今 + v * 1000;
    return v;
  }
  function 待つ(c, 秒, 次) {
    clearTimeout(c.時計);
    c.時計 = setTimeout(function () { c.時計 = null; if (休むか() || c.話し中 || 配置中) { c.再開 = 次; return; } 次(); }, 秒 * 1000);
  }
  // hm0: 入口から入るときの大きさの倍（歩くにつれて 1 にもどる。v243 の hm）
  // 版38: 回せる部屋では、ソファに ちゃんと座る（席は1つのソファに2つ。食事の席も、机の前のソファ）。足が床につく座り方の子は ソファのすぐ前、床に座る形のセツナは 座面の上
  var 席の家具 = { ソファ: 'sofa', ソファ2: 'sofa2', テーブル席1: 'sofa', テーブル席2: 'sofa' };
  function 席に着く(c, 済, だめ) {
    var 名 = 立 && c.席名 || Object.keys(取った).filter(function (k) { return 取った[k] === c && 席の家具[k]; })[0], id = 名 && 席の家具[名];
    c.席名 = ''; だめ = だめ || 済; if (!立) return 済(); if (!(c.組 && c.組['座る'] && c.組['座る'].動く)) return だめ(); // 座る絵のない子は、ソファの上に立ってしまうので 座らない
    // 版45: ソファがふさがっていたら もう1つのソファへ。どちらもだめなら 床では座らず、少し歩いて立つ
    function 空席(id) { return id && 家具[id] && 立の絵か(id) && 床にあるか(id) ? [0, 1].filter(function (n) { return !子表.some(function (d) { return d !== c && d.席 && d.席.名 === id + n; }); }) : []; }
    if (!空席(id).length) id = id === 'sofa' ? 'sofa2' : 'sofa'; var 空き = 空席(id); if (!空き.length) return だめ();
    var p = 位置(id), k = 大(id), 座標 = function (n) { return { x: p.x + (n ? 64 : -64) * k * W / 立W, y: p.y + 73 * k * 立の奥行き / 立D }; };
    空き.sort(function (a, b) { return Math.abs(座標(a).x - c.x) - Math.abs(座標(b).x - c.x); }); var q = 座標(空き[0]), 席 = { 名: id + 空き[0], 前y: q.y };
    var 路 = 立の道(c, c, q, id), 前 = 床へ(q); if (余り(前.x, 前.y, 体の半(c), id) < -体の半(c) * .7) return だめ(); // ソファの前が ほかの家具でふさがっている
    c.席 = 席; 歩く(c, { x: q.x, y: q.y, 路: 路 }, function () {
      if (!立) return 済(); c.席 = 席; if (!c.板) return 済(); 席.上 = true; if (c.板.影) c.板.影.style.opacity = 0;
      if (c.名 === 'セツナ') c.板.style.setProperty('--立-z', 84 * k + 'px');
      else { c.板.setAttribute('data-座', ''); c.板.style.setProperty('--立-座', 50 * k + 'px'); c.板.style.setProperty('--立-前', 40 * k + 'px'); } // 版45: 座面の上に腰かける。正面から見る時は 足がソファの前へ、横から見る時は ひじ掛けの向こうに座って見える（骨組み.css の 立-板[data-座]）
      c.y = p.y + 22 * k * 立の奥行き / 立D; 動かす(c, c.x, c.y, 0); c.先 = 床へ(c);
      済();
    });
  }
  function 席を立つ(c) {
    c.e.removeAttribute('data-座'); var 席 = c.席; c.席 = null; if (c.板) { c.板.style.removeProperty('--立-前'); c.板.style.removeProperty('--立-座'); c.板.removeAttribute('data-座'); } if (!席 || !席.上) return;
    if (c.板) { c.板.style.removeProperty('--立-z'); if (c.板.影) c.板.影.style.opacity = ''; } c.y = 席.前y; 動かす(c, c.x, c.y, 0);
  }
  function 歩く(c, 行き, 次, hm0) {
    c.座 = false; var 予約 = 行き.路 && c.席; 席を立つ(c); if (予約) c.席 = 予約; var 点 = 行き.路 ? 行き : 寄せる(行き.x, 行き.y, c), 路 = 行き.路 || 道(c.x, c.y, 点.x, 点.y, c), 片 = [], px = c.x, py = c.y, 全 = 0, 済 = 0;
    if (立) c.先 = 床へ(点);
    // 奥行きの順（z）が途中で変わるよう、縦に 40px より長い区切りは割る
    路.forEach(function (p) {
      var n = 立 ? 1 : Math.max(1, Math.ceil(Math.abs(p.y - py) / 40));
      for (var i = 1; i <= n; i++) 片.push({ x: px + (p.x - px) * i / n, y: py + (p.y - py) * i / n });
      全 += Math.sqrt((p.x - px) * (p.x - px) + (p.y - py) * (p.y - py)); px = p.x; py = p.y;
    });
    // 版18（ケンジ「モーションが始まる前に移動するから、スーッてスライドしてる」）: 歩くの動きが出てから足を出す（最大1.5秒待つ）
    var 待った = false, 歩番 = c.歩番 = (c.歩番 || 0) + 1;
    function 歩きだす() { if (待った || 歩番 !== c.歩番) return; 待った = true; c.動いたら = null; 一歩(0); }
    if (c.組 && c.組['歩く'] && c.組['歩く'].動く && !止まるか() && 見えるか(c)) {
      c.e.setAttribute('data-歩', ''); // 歩くの動きに替える合図（姿の動き が見る）
      if (c.今ポ === '歩く' && c.動いた) 歩きだす(); else { c.動いたら = 歩きだす; setTimeout(歩きだす, 1500); }
    } else 歩きだす(); // 歩く動きがない子は すぐ（今までどおり）
    function 一歩(i) {
      if (i >= 片.length) { c.e.removeAttribute('data-歩'); if (c.hm !== 1) { c.hm = 1; 動かす(c, c.x, c.y, 0); } 次(); return; }
      var a = { x: c.x, y: c.y }, b = 片[i], 長 = Math.sqrt((b.x - a.x) * (b.x - a.x) + (b.y - a.y) * (b.y - a.y));
      if (長 < 1) { 一歩(i + 1); return; }
      済 += 長;
      if (hm0) { var u = Math.min(1, 済 / Math.max(1, 全)); c.hm = hm0 + (1 - hm0) * u * u * (3 - 2 * u); }
      var 秒 = 長 / (歩く速さ * 倍((a.x + b.x) / 2, (a.y + b.y) / 2));
      c.e.setAttribute('data-歩', ''); 重なり(c, (a.y + b.y) / 2, true);
      var 横 = b.x - a.x; if (立) { var 角 = 立.場.見方().角 * Math.PI / 180; 横 = (b.x - a.x) * 立W / W * Math.cos(角) - (b.y - a.y) * 立D / 立の奥行き * Math.sin(角); }
      if (横 < -0.5) c.e.setAttribute('data-向き', '逆'); else if (横 > 0.5) c.e.removeAttribute('data-向き');
      動かす(c, b.x, b.y, 秒); c.x = b.x; c.y = b.y;
      待つ(c, 秒, function () { 一歩(i + 1); });
    }
  }
  // その場で止める（今いる所を読んで、そこに置き直す）
  function その場で止める(c) {
    clearTimeout(c.時計); c.時計 = null; c.歩番 = (c.歩番 || 0) + 1; c.動いたら = null;
    var 今 = 今の位置(c); if (今) { c.x = 今.x; c.y = 今.y; }
    動かす(c, c.x, c.y, 0); 重なり(c, c.y); c.e.removeAttribute('data-歩');
  }
  function 今の位置(c) {
    if (立 && c.板) { var p = 立.場.板の今(c.板); return { x: p.x * W, y: 立の頭 + p.y * 立の奥行き }; }
    try {
      var t = getComputedStyle(c.e).transform || '', m = /matrix\(([^)]+)\)/.exec(t);
      if (m) { var v = m[1].split(',').map(Number); if (isFinite(v[4]) && isFinite(v[5])) return { x: v[4], y: v[5] }; }
      m = /translate\(\s*([-\d.]+)px\s*,\s*([-\d.]+)px/.exec(t || c.e.style.transform);
      if (m) return { x: +m[1], y: +m[2] };
    } catch (e) { }
    return null;
  }
  // 行き先を取る（同じ所にもう誰かいれば、となりにずらす）
  var 取った = {};
  function 放す(c) { Object.keys(取った).forEach(function (k) { if (取った[k] === c) delete 取った[k]; }); }
  function 行き先(c, 名) {
    if (立) { var 用 = 名 && (席の組[名] ? 席の組[名] : [名]).filter(function (k) { return !取った[k] || 取った[k] === c; })[0], q3 = 用 && 立の用(c, 用) || 立のぶらぶら(c), r3 = 床から(q3.x, q3.y); return { x: r3.x, y: r3.y, 名: 用 || '' }; }
    if (!名) { // 当てもなく歩くときは、マスコットの子のそば（重なってメニューを隠す所）には止まらない
      var v = 見える床(), m = c.役 ? null : 子表.filter(function (d) { return d.役; })[0], q;
      for (var t = 0; t < 6; t++) { q = { x: v.左 + Math.random() * Math.max(1, v.右 - v.左), y: v.上 + Math.random() * Math.max(1, v.下 - v.上), 名: '' }; if (!m || Math.abs(q.x - m.x) > 150 || Math.abs(q.y - m.y) > 110) break; }
      return q;
    }
    var 候補 = 席の組[名] ? 席の組[名].slice().sort(function () { return Math.random() - 0.5; }) : [名];
    for (var i = 0; i < 候補.length; i++) if (!取った[候補[i]] || 取った[候補[i]] === c) { var q = 場所の点(候補[i]); return { x: q.x, y: q.y, 名: 候補[i] }; }
    var p = 場所の点(候補[0]), 側 = Math.random() < 0.5 ? -1 : 1;
    return { x: p.x + 側 * (80 + Math.random() * 30), y: p.y + 10, 名: '' };
  }
  // 流れの部屋（最初に行く所の部屋）。スマホでは見ている部屋の流れだけを選ぶ（v243 と同じ）
  function 流れの室(名) {
    var 手 = 流れ表[名];
    for (var i = 0; i < 手.length; i++) if (手[i].行) { var n = 席の組[手[i].行] ? 席の組[手[i].行][0] : 手[i].行; return Math.floor(場所の点(n).x / 部屋幅); }
    return -1;
  }
  function 流れを選ぶ() {
    var w = 流れの重さ(new Date().getHours()), 合計 = 0, k;
    if (!配置.広い) for (k in w) { var r0 = 流れの室(k); if (r0 >= 0 && r0 !== 室) w[k] = 0; }
    for (k in w) 合計 += w[k];
    if (Math.random() < 0.4 || !合計) return 'ぶらぶら'; // v243 と同じ: 4割は好きな所へ歩くだけ、6割は流れ（コーヒー・本…）
    var r = Math.random() * 合計; for (k in w) { r -= w[k]; if (r <= 0 && w[k] > 0) return k; } return 'ぶらぶら';
  }
  function しぐさ(c, 字) { c.印.textContent = 字 || ''; c.印.hidden = !字; }
  function 次の行い(c) {
    c.再開 = null;
    if (休むか() || 立 && 静 || c.話し中 || 配置中) { c.再開 = function () { 次の行い(c); }; return; }
    var 手 = c.台本 && c.台本.length ? 台本の手(c.台本) : 流れ表[流れを選ぶ()], i = 0;
    c.台本 = null;
    放す(c);
    (function 次() {
      if (i >= 手.length) {
        しぐさ(c, ''); if (!立 || !c.席) { c.座 = false; 席を立つ(c); } // 版45: 回せる部屋では、次に歩きだすまで ソファに座ったまま（ソファのすぐ前に立ちつくさない）
        待つ(c, 待ちを決める(c, 4, 8) * (立 && !c.席 ? 2 : 1), function () { 次の行い(c); }); return;
      }
      var s = 手[i++];
      if (s.点) { 放す(c); しぐさ(c, ''); 歩く(c, s.点, 次); }
      else if (s.行 != null && 立 && 席の家具[(席の組[s.行] || [s.行])[0]] && 手[i] && 手[i].座る) { var 席名 = (席の組[s.行] || [s.行]).filter(function (k) { return !取った[k] || 取った[k] === c; })[0] || (席の組[s.行] || [s.行])[0]; 放す(c); if (!取った[席名]) 取った[席名] = c; c.席名 = 席名; しぐさ(c, ''); 次(); } // 座りに行く時は、まっすぐ席へ
      else if (s.行 != null) { var p = 行き先(c, s.行); 放す(c); if (p.名) 取った[p.名] = c; しぐさ(c, ''); 歩く(c, p, 次); }
      else if (s.言) { 台本の吹(c, s.言, s.間); 待つ(c, s.間 / 1000, 次); }
      else if (s.待) 待つ(c, s.待, 次);
      else if (s.座る) 席に着く(c, function () { c.座 = true; c.e.setAttribute('data-座', ''); しぐさ(c, s.しぐさ); 待つ(c, s.秒, 次); }, function () { 歩く(c, 行き先(c, ''), function () { しぐさ(c, s.しぐさ); 待つ(c, Math.min(6, s.秒), 次); }); });
      else { しぐさ(c, s.しぐさ); 待つ(c, s.秒, 次); }
    })();
  }

  // ---------------- さわると ひとこと（そのあいだは足を止める）
  var 吹の時計 = null, 話し手 = null;
  function 吹を出す(c, 文) {
    吹.textContent = ''; var b = 作る('b', '', 吹); b.textContent = c.名; 吹.appendChild(document.createTextNode(文)); 吹.hidden = false;
    var r = c.体.getBoundingClientRect(), w = 吹.offsetWidth || 200, h = 吹.offsetHeight || 48, vw = 配置.vw;
    吹.style.left = Math.round(Math.max(8, Math.min(vw - w - 8, (r.left + r.right) / 2 - w / 2))) + 'px';
    吹.style.top = Math.round(Math.max(8, r.top - h - 6)) + 'px';
  }
  function 話す(c) {
    if (話し手 && 話し手 !== c) 話しおわり(話し手);
    その場で止める(c); c.話し中 = true; c.e.setAttribute('data-話', ''); 話し手 = c;
    吹を出す(c, 道具.人柄.さわった(c.名)); // 言葉を選んで その子の声で言うのは 人柄 の1か所
    clearTimeout(吹の時計); 吹の時計 = setTimeout(function () { 話しおわり(c); }, 3800);
  }
  function 話しおわり(c) {
    c.話し中 = false; c.e.removeAttribute('data-話'); if (話し手 === c) { 話し手 = null; 吹.hidden = true; clearTimeout(吹の時計); }
    if (c.再開 || !c.時計) { c.再開 = null; 待つ(c, 1.2, function () { 次の行い(c); }); }
  }

  // ---------------- マスコットの子（v243 の 部屋のマスコット）
  //  部屋が見えている間は、マスコットの子が部屋の子になる（マスコットの塊は浮いている体を隠す）。見えていない間は部屋から外す。
  //  見えるようになった時（開いた・🏮 板を閉じた・画面にもどった）は、下の入口から歩いて入ってくる。軽くする では歩かずにその場に出る
  var 役の名 = '', 知らせた = '', 起きた時 = Date.now(), 帰り時 = 0;
  function 子を探す(名) { for (var j = 0; j < 子表.length; j++) if (子表[j].名 === 名) return 子表[j]; return null; }
  function 部屋が見えるか() { return !document.hidden && !配置中 && !配置.覆う && !html.hasAttribute('data-秘密'); }
  function 役を見直す(入る) {
    var c = 子を探す(役の名), 出す = !!c && 部屋が見えるか();
    子表.forEach(function (d) {
      var 前 = d.役; d.役 = d === c && 出す; d.隠 = d === c && !出す;
      if (d.隠) d.e.setAttribute('data-隠', ''); else d.e.removeAttribute('data-隠');
      if (d.役) d.e.setAttribute('data-役', ''); else d.e.removeAttribute('data-役');
      if (d.役 && (!前 || 入る)) 入ってくる(d);
    });
    var 印 = 出す ? c.名 : '';
    if (印 === 知らせた) return; 知らせた = 印;
    道具.掲示板.出す(道具.合図.部屋のマスコット, { いる: 出す, だれ: 印 });
  }
  function 入ってくる(c) {
    if (c.話し中) { c.話し中 = false; if (話し手 === c) { 話し手 = null; 吹.hidden = true; } }
    その場で止める(c); しぐさ(c, ''); c.座 = false; 席を立つ(c); 放す(c);
    var 左 = 配置.広い ? 0 : 室 * 部屋幅;
    if (止まるか()) { var p = 寄せる(左 + 416, 1450, c); c.x = p.x; c.y = p.y; c.hm = 1; 動かす(c, c.x, c.y, 0); 重なり(c, c.y); c.再開 = function () { 次の行い(c); }; return; }
    c.x = 左 + 入口.x; c.y = 入口.y; var hm0 = 入口の高さ / (150 * c.身 * 倍(c.x, c.y));
    c.hm = hm0; 動かす(c, c.x, c.y, 0); 重なり(c, c.y); c.e.setAttribute('data-入る', '');
    歩く(c, { x: 左 + 130 + Math.random() * (部屋幅 - 260), y: 1300 + Math.random() * 300 }, function () {
      c.e.removeAttribute('data-入る');
      var 今 = Date.now();
      if (今 - 起きた時 > 3000 && 今 - 帰り時 > 30000 && !話し手) { 帰り時 = 今; 吹を出す(c, ただいま[c.名] || 'ただいま'); clearTimeout(吹の時計); 吹の時計 = setTimeout(function () { 吹.hidden = true; }, 2200); }
      待つ(c, 3 + Math.random() * 4, function () { 次の行い(c); });
    }, hm0);
  }
  // ---------------- みんなの会話（暮らしの台本の塊が決めた手順と会話を、ここで動き・吹き出しにする）
  //  手順の 行 は宿の場所の名前（テーブル は テーブル席）か [x, y]（部屋の点。床の中に寄せる）。言 はその子の吹き出し。
  function 台本の手(列) {
    return 列.map(function (s) {
      if (s.行 != null) {
        if (Array.isArray(s.行)) { var x = Math.max(52, Math.min(W - 52, +s.行[0])), y = Math.max(壁のy(x) + 8, Math.min(H - 6, +s.行[1])); return { 点: 立 ? { x: x, y: y } : 近い空き(x, y) }; }
        var 名 = s.行 === 'テーブル' ? 'テーブル席' : s.行; return { 行: 場所表[名] || 席の組[名] ? 名 : '' };
      }
      return s;
    });
  }
  function 見えている子か(c) { if (!c || c.隠 || document.hidden || 配置中 || html.hasAttribute('data-秘密')) return false; var r = c.体.getBoundingClientRect(); return r.right > 0 && r.left < 配置.vw && r.bottom > 0; }
  var 台本の吹の時計 = null, 台本の話し手 = null, 吹の番 = 0; // 名前は 幕の 追う() と別に（同じ名前だと、幕でアプリを映した時に 追う が数になって止まる）
  function 台本の吹(c, 文, 間) {
    if (話し手 && 話し手 !== c || !見えている子か(c)) return; // ケンジがさわって話している間は、会話の吹き出しを出さない
    吹を出す(c, 文); 台本の話し手 = c; clearTimeout(吹の時計); clearTimeout(台本の吹の時計);
    var 終わり = Date.now() + (間 || 3000);
    var 追番 = ++吹の番, 前の所 = '';
    (function 追いかける() { // 歩いている子の上に吹き出しをついていかせる（出ている間だけ）
      if (追番 !== 吹の番 || 台本の話し手 !== c || 吹.hidden || html.hasAttribute('data-秘密')) return;
      var r = c.体.getBoundingClientRect(), w = 吹.offsetWidth || 200, h = 吹.offsetHeight || 48;
      var 左 = Math.round(Math.max(8, Math.min(配置.vw - w - 8, (r.left + r.right) / 2 - w / 2))) + 'px', 上 = Math.round(Math.max(8, r.top - h - 6)) + 'px', 同じ = 前の所 === 左 + 上;
      if (!同じ) { 前の所 = 左 + 上; 吹.style.left = 左; 吹.style.top = 上; }
      if (Date.now() < 終わり) { if (同じ) setTimeout(追いかける, 120); else requestAnimationFrame(追いかける); } // 動いていない間は1秒に8回だけ見る
    })();
    台本の吹の時計 = setTimeout(function () { if (台本の話し手 === c && !話し手) 吹.hidden = true; 台本の話し手 = null; }, 間 || 3000);
  }
  道具.掲示板.聞く(道具.合図.台本で暮らす, function (d) {
    var c = 子を探す(String(d && d.だれ || '')); if (!c || !Array.isArray(d.手順) || !d.手順.length) return;
    c.台本 = d.手順.slice(0, 12);
    if (c.話し中 || 配置中 || 休むか() || c.e.hasAttribute('data-入る')) { c.再開 = function () { 次の行い(c); }; return; } // 今の用が済んだら台本へ
    その場で止める(c); しぐさ(c, ''); c.座 = false; 席を立つ(c); 放す(c);
    待つ(c, 0.5 + Math.random() * 3, function () { 次の行い(c); }); // 4人が同じ瞬間に動きださないように少しずらす
  });
  道具.掲示板.聞く(道具.合図.台本で言う, function (d) { var c = 子を探す(String(d && d.だれ || '')); if (c && d.文) 台本の吹(c, String(d.文).slice(0, 60), Math.min(9000, Math.max(2500, +d.間 || 3000))); });

  // 版10（12-18 ケンジ「キャラを着せ替えたら、マスコットだけじゃなくてみんなの部屋でも変わる。3人それぞれ。端末ごとの保存」）
  //   試着室の 合図「着替えた」を聞いて、その子の部屋の姿を替える。服は子ごとに しまう（版28 12-22: スマホで着せてもパソコンの部屋は前の服のままだったので、そろえて〜 で入口をまたいで同じに）。
  //   動く服は動画を回さず、動く絵 の 一枚（背景を抜いた止まった絵）を出す＝部屋は軽いまま
  function 姿を置く(c, url, 比) {
    var 先 = new Image(); 先.decoding = 'async';
    先.onload = function () {
      var h0 = Math.round(150 * c.身), r = 比 || (先.naturalWidth && 先.naturalHeight ? 先.naturalWidth / 先.naturalHeight : c.比), w0 = Math.round(h0 * r);
      置く(c.体, -w0 / 2, -h0, w0, h0); 置く(c.映, -w0 / 2, -1, w0, h0); c.体.src = 先.src;
    };
    先.src = url;
  }
  // 版17: 動く服の組（ポーズ → {動く, 絵}）。セツナは着替えなくても自分の動き
  var セツナ組 = 道具.動く絵.組('セツナ');
  function 組を決める(c, 服) {
    服 = 道具.動く絵.整える(服, c.名);
    var g = 服 && 服.ポーズ; c.組 = g && Object.keys(g).some(function (k) { return g[k] && g[k].動く; }) ? g : (!服 && c.既定組 === 'セツナ' ? セツナ組 : null);
    c.今ポ = null; c.幅 = {}; 姿の動き(c);
  }
  function 見えるか(c) { if (立) return true; var v = 見える床(); return c.x > v.左 - 140 && c.x < v.右 + 140; }
  function 姿の動き(c) {
    if (立 && c.板 && c.板.影) c.板.影.hidden = !!c.隠;
    var g = c.組, ポ = !g || 消すか() || c.隠 || !見えるか(c) ? '' : c.話し中 ? '話す' : c.e.hasAttribute('data-歩') ? '歩く' : c.座 ? '座る' : '立つ';
    if (ポ && !(g[ポ] && g[ポ].動く)) ポ = g['立つ'] && g['立つ'].動く ? '立つ' : '';
    if (ポ === c.今ポ) return; c.今ポ = ポ;
    // 版18・19（ケンジ「切り替わる時に微妙に2重になる」「愛莉が二重になってる」）・版31（12-22「なんかすごいことになってる」）:
    //   見せるのは いつも1つだけ。入れ替えは 動く絵 の 重ねない台 に任せる（前は6秒で見切っていて、それより遅く届いた動画が 止まった絵の上に重なっていた）
    if (!c.台) c.台 = 道具.動く絵.重ねない台(c.動箱, c.e, '広-動層', function () { return !!立; });
    c.動いた = false;
    if (!ポ) { c.台.空に(); return; }
    動きの番(); c.台.替える(ポ, g[ポ].動く, function () { c.動いた = true; 幅を見る(c, ポ); 空を進める(); var f = c.動いたら; c.動いたら = null; if (f) f(); });
  }
  // 版45: 出た絵の縦横の比から、この服の広がり（まん中から はしまで。舞台の px）
  function 幅を見る(c, ポ) { var e = c.動箱.querySelector('[data-ポ="' + ポ + '"] .動-絵') || c.動箱.querySelector('.動-絵'), w = e && (e.videoWidth || e.width), h = e && (e.videoHeight || e.height); if (w > 2 && h > 2) (c.幅 = c.幅 || {})[ポ] = 150 * c.身 * w / h / 2; }
  function みんなの動き() { 子表.forEach(姿の動き); 動きの番(); }
  // 版47: いま動いていい子。ふだんは 画面に見えている子みんな（前は 回せる部屋では2人までで、写真を撮ろうと待つ間に ほかの子が固まっていた）。
  //   ひかえめ の時だけ: 話す・歩く は3人まで、立つ・座る は合わせて2人になるまで6秒ずつ順番に。回している間は みんな休み（指についてくるのを先に）
  function 動きの番() {
    var 控 = 節電('子') || 静, 動く = [], 選ぶ = !!立 || 控;
    if (選ぶ && !休むか() && !(立 && 立.回し中)) {
      var 幅 = window.innerWidth, 待 = []; 子表.forEach(function (c) { if (!c.台 || !c.今ポ || c.隠) return; var r = c.e.getBoundingClientRect(); if (r.left < -40 || r.left > 幅 + 40) return; if (!控 || c.今ポ === '話す' || c.今ポ === '歩く') 動く.push(c); else 待.push(c); });
      if (控) {
        動く.sort(function (a, b) { return (b.話し中 ? 1 : 0) - (a.話し中 ? 1 : 0); }); 動く = 動く.slice(0, 静 ? 2 : 3);
        for (var n = Math.floor(Date.now() / 6000), i = 0; i < 待.length && 動く.length < (静 ? 1 : 2); i++) 動く.push(待[(n + i) % 待.length]);
      }
    }
    子表.forEach(function (c) { var 休 = 休むか() || 選ぶ && 動く.indexOf(c) < 0; if (c.台 && c.休 !== 休) { c.休 = 休; c.台.休む(休); } });
    空を進める();
  }
  子表.forEach(function (c) { try { new MutationObserver(function () { 姿の動き(c); }).observe(c.e, { attributes: true, attributeFilter: ['data-歩', 'data-座', 'data-話', 'data-隠'] }); } catch (e) { } });
  // 版19（ケンジ「愛莉が二重。マスコットが重なってる？」）: 部屋のマスコットの知らせは 6秒ごとに言い直す（取りこぼしても浮いている体が残らない）
  var 言い直し = 0;
  setInterval(function () { if (!document.hidden) { 切り落とす(); 伏せる(); 後ろを見る(); 休みを見る(); } みんなの動き(); if (++言い直し % 4 === 0) { 知らせた = null; 役を見直す(false); } }, 1500); // 部屋を替えた・隠れた・軽くした を拾う（比べるだけ）
  function 姿を替える(c, 服) {
    服 = 道具.動く絵.整える(服, c.名); // 版30: 出さないことにした動きを抜く
    組を決める(c, 服);
    var 立 = 服 && 服.ポーズ && 服.ポーズ['立つ'] || null;
    var 静 = (立 && 立.絵) || (服 && 服.絵) || '', 動 = (立 && 立.動く) || (服 && 服.動く) || null;
    var いつもの絵 = !静 || /\/C_[^\/]*\.webp$/.test(静);
    if (!服 || (いつもの絵 && !動)) { if (c.体.src.indexOf(c.絵) < 0) 姿を置く(c, c.絵.indexOf('/') >= 0 ? c.絵 : 元 + c.絵, c.比); return; }
    if (!動) { 姿を置く(c, 静); return; }
    道具.動く絵.一枚(動).then(function (u) { if (u) 姿を置く(c, u); else if (!いつもの絵) 姿を置く(c, 静); });
  }
  道具.掲示板.聞く(道具.合図.着替えた, function (d) {
    var c = d && 子を探す(String(d.子 || '')); if (!c) return;
    var 服 = d.絵 ? { 絵: d.絵, 動く: d.動く || null, ポーズ: d.ポーズ || null } : null;
    道具.しまう.そろえて書く('服/' + c.名, 服); 姿を替える(c, 服);
  });
  function 今の服(c) { return 道具.しまう.そろえて読む('服/' + c.名, 道具.しまう.読む('服/' + c.名, null)) || null; }
  子表.forEach(function (c) { var 服 = 今の服(c); if (服) 姿を替える(c, 服); else 組を決める(c, null); });
  道具.しまう.そろったら(function (鍵々) { 子表.forEach(function (c) { if (鍵々.indexOf('服/' + c.名) >= 0) 姿を替える(c, 今の服(c)); }); });
  道具.掲示板.聞く(道具.合図.マスコットの子, function (d) { var n = String(d && d.子 || ''); if (n === 役の名) return; 役の名 = n; 役を見直す(true); });

  // ---------------- 家具を動かす（v243 の 家具の配置 を小さくしたもの。⚙ 設定の「🛋 広間」から）
  //  2部屋ぜんぶを画面に入れ、まんなかに点線。家具を指で動かす。置けない所（はみ出す・床の外・ほかの家具に重なる）は赤で、離すと元の所へ。
  //  まんなかの線をまたぐと黄色（置けるが、スマホでは半分ずつしか見えない）。置いた所はすぐ しまう に残す。
  var 線 = 作る('div', '広-線', 舞台); 置く(線, 部屋幅 - 2, 0, 0, H);
  var 枠 = 作る('div', '広-枠', 舞台); 枠.hidden = true;
  var 配置の帯 = 作る('div', '広-配置の帯', 根);
  var 配置の字 = 作る('span', '広-配置の字', 配置の帯);
  var おわる = 作る('button', '広-配置のボ', 配置の帯); おわる.type = 'button'; おわる.textContent = '✓ おわる';
  おわる.addEventListener('click', function (ev) { ev.stopPropagation(); 配置する(false); });
  function 置けるか(id, x, y) {
    var f = 家具[id], w = f[4] * 大(id);
    if (x - w / 2 < 8 || x + w / 2 > W - 8) return { ok: false, わけ: 'はしからはみ出す' };
    // 版14（ケンジ「家具を上にも動かしたい。置き方に謎の制限がある」）: 床・壁・天井のどこでも置ける。部屋の絵からはみ出すときだけだめ
    if (y - f[5] * 大(id) < -40 || y > H - 4) return { ok: false, わけ: '部屋の外' };
    var 線上 = x - w / 2 < 部屋幅 && x + w / 2 > 部屋幅;
    if (f[7] > 0 && !吊りか(id) && y >= 壁のy(x) + 4) {
      var a = 足の四角(id, x, y, 0);
      for (var j = 0; j < 家具表.length; j++) {
        var o = 家具表[j][0]; if (o === id || 家具表[j][7] <= 0 || !床にあるか(o)) continue;
        var q = 位置(o), b = 足の四角(o, q.x, q.y, 0);
        if (a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1]) return { ok: false, わけ: 'ほかの家具に重なる' };
      }
    }
    return { ok: true, わけ: '', 線: 線上 };
  }
  function 持ちあげる(id, ev) {
    ev.stopPropagation(); if (ev.preventDefault) ev.preventDefault();
    var p = 位置(id); 持 = { id: id, x0: p.x, y0: p.y, x: p.x, y: p.y, sx: ev.clientX || 0, sy: ev.clientY || 0, ok: true };
    try { 根.setPointerCapture(ev.pointerId); } catch (e) { }
    枠を描く();
  }
  function 枠を描く() {
    var f = 家具[持.id], j = 置けるか(持.id, 持.x, 持.y), fw = f[4] * 大(持.id), fh = f[5] * 大(持.id); 持.ok = j.ok;
    置く(家具の絵[持.id], 持.x - fw / 2, 持.y - fh, fw, fh, 9600);
    枠.hidden = false; 置く(枠, 持.x - fw / 2, 持.y - fh, fw, fh, 9601);
    枠.setAttribute('data-だめ', j.ok ? '0' : '1'); 枠.setAttribute('data-線', j.ok && j.線 ? '1' : '0');
    配置の字.textContent = !j.ok ? j.わけ : !吊りか(持.id) && 持.y < 壁のy(持.x) + 4 ? '壁に掛けるよ（みんなは通れる）' : j.線 ? 'まんなかの線をまたいでるよ（スマホは半分ずつ見える）' : 'ここに置けるよ';
  }
  根.addEventListener('pointermove', function (ev) {
    if (!持) return; var k = 配置.k || 1, dx = (ev.clientX || 0) - 持.sx, dy = (ev.clientY || 0) - 持.sy;
    if (!持.動いた && Math.abs(dx) + Math.abs(dy) < 6) return; // 版15: 少しの動きは「押した」（離すと大きさゲージ）
    持.動いた = true; 持.x = 持.x0 + dx / k; 持.y = 持.y0 + dy / k;
    枠を描く();
  });
  function 離す() {
    if (!持) return; var m = 持; 持 = null; 枠.hidden = true;
    if (!m.動いた) { 家具を描く(m.id); 家具のゲージ(m.id); return; }
    if (m.ok && (m.x !== m.x0 || m.y !== m.y0)) { 置き場[m.id] = [Math.round(m.x * 10) / 10, Math.round(m.y * 10) / 10]; 道具.しまう.書く('家具の置き場', 置き場); 配置の字.textContent = '置いたよ'; }
    else if (!m.ok) 配置の字.textContent = '置けないので、もどしたよ';
    家具が変わった();
  }
  根.addEventListener('pointerup', 離す); 根.addEventListener('pointercancel', 離す);
  function 家具が変わった() {
    幕の場所();
    塞ぎを作る(); 家具表.forEach(function (f) { 家具を描く(f[0]); });
    子表.forEach(function (c) { var p = 近い空き(c.x, c.y, c); if (p.x !== c.x || p.y !== c.y) { c.x = p.x; c.y = p.y; 動かす(c, c.x, c.y, 0); 重なり(c, c.y); } });
  }
  function 配置する(入) {
    入 = !!入; if (入 === 配置中) return;
    if (入 && 立) 立体をやめる(); // 家具を動かすのは 今までの部屋で（2部屋ぜんぶが平らに見える方が置きやすい）
    配置中 = 入; 持 = null; 枠.hidden = true;
    if (入) { 本棚をずらす(false); 根.setAttribute('data-配置', ''); 子表.forEach(function (c) { その場で止める(c); しぐさ(c, ''); }); 吹.hidden = true; 配置の字.textContent = '家具を指で動かしてね'; }
    else 根.removeAttribute('data-配置');
    並べる(); 役を見直す(false);
    if (!入) { if (立にするか()) 立体にする(); みんなを見る部屋へ(); みんな動く(); }
  }
  // ---- 大きさゲージ（版15）: 家具は品ごと（この部屋の しまう）、キャラは宿じゅう同じ「共に」'大きさ/子/<名>'。ゲージの間はその子は止まる
  var 家具の名 = { rug: '敷物', shelf: '本棚', lamp: 'ランプ', plantT: '観葉植物（奥）', island: 'キッチン', sofa: 'ソファ', table: 'テーブル', plant: '観葉植物', pend1: '吊り明かり', pend2: '吊り明かり', rug2: '敷物（右）', sofa2: 'ソファ（右）', cord: 'スクリーンの紐' };
  var 調整中 = null;
  function 家具のゲージ(id) {
    var e = 家具の絵[id]; e.setAttribute('data-調整', '');
    道具.部品.大きさゲージ({ 名: (家具の名[id] || id) + 'の大きさ', 値: 大(id), 最小: .4, 最大: 2.5,
      変わる: function (v, 終) { 家具の大[id] = v; 家具を描く(id); if (終) { 道具.しまう.書く('家具の大きさ', 家具の大); 家具が変わった(); } },
      閉じた: function () { e.removeAttribute('data-調整'); 道具.しまう.書く('家具の大きさ', 家具の大); 家具が変わった(); } });
  }
  function 子のゲージ(c) {
    if (話し手 === c) 話しおわり(c);
    その場で止める(c); しぐさ(c, ''); if (!c.再開) c.再開 = function () { 次の行い(c); };
    調整中 = c; c.体.setAttribute('data-調整', '');
    道具.部品.大きさゲージ({ 名: c.名 + '（部屋の中の姿と動きぜんぶ）', 値: c.大 || 1, 最小: .5, 最大: 2,
      変わる: function (v, 終) { c.大 = v; 動かす(c, c.x, c.y, 0); if (終) 道具.しまう.共に書く('大きさ/子/' + c.名, v); },
      閉じた: function (v) { 道具.しまう.共に書く('大きさ/子/' + c.名, v); c.体.removeAttribute('data-調整'); 調整中 = null; みんな動く(); } });
  }
  // 配置の外: 部屋の上を長押し（キャラ・家具。家具は押せない絵でも、押した所の絵を家具表の形で探す）
  function 押した家具(x, y) {
    var r = 舞台.getBoundingClientRect(), k = r.width / W; if (!k) return null;
    var px = (x - r.left) / k, py = (y - r.top) / k, 上 = null, 上z = -1;
    家具表.forEach(function (f) {
      var e = 家具の絵[f[0]], l = parseFloat(e.style.left), t = parseFloat(e.style.top), w = parseFloat(e.style.width), h = parseFloat(e.style.height), z = +e.style.zIndex || 0;
      if (px >= l && px <= l + w && py >= t && py <= t + h && z > 上z) { 上 = f[0]; 上z = z; }
    });
    return 上;
  }
  道具.部品.長押し(document, function (ev) {
    var t = ev.target; if (配置中 || html.hasAttribute('data-秘密') || !部屋の上か(t)) return false;
    var 体 = t.closest && t.closest('.広-体'); if (体) { var c = 子表.filter(function (d) { return d.体 === 体; })[0]; if (c) { 子のゲージ(c); return; } }
    if (立) { var 板 = t.closest && t.closest('.広3-家'); if (!板) return false; 家具のゲージ(板.getAttribute('data-家具')); return; }
    var id = 押した家具(ev.clientX || 0, ev.clientY || 0); if (!id) return false;
    家具のゲージ(id);
  });
  var 段 = 道具.設定.置く({ 名前: '広間', 絵: '🛋' });
  道具.部品.ボタン(段, { 絵: '🪑', 字: '家具を動かす（左右の部屋をつなげて並べる）', 押す: function () { 道具.画面.ホームへ(); 配置する(true); } });
  道具.部品.ボタン(段, { 絵: '↺', 字: '家具をはじめの並びにもどす', 押す: function () { 置き場 = {}; 道具.しまう.書く('家具の置き場', 置き場); 家具が変わった(); } });
  道具.部品.ボタン(段, { 絵: '↺', 字: '家具の大きさをもとにもどす', 押す: function () { 家具の大 = {}; 道具.しまう.書く('家具の大きさ', 家具の大); 家具が変わった(); } });
  道具.部品.空(段, '大きさ: 家具を動かす間に、家具やキャラを動かさずに押すか、ふだんは長押しすると、下に大きさのゲージが出るよ。キャラの大きさは秘密の部屋の愛莉とも同じ。押せる家具: テーブル＝4人と声で話す・ランプ＝明かり・観葉植物（すばやく5回）＝石ころ。役は家具に付いているので、動かしても同じ。スマホは左右の部屋を横になぞって行き来するよ。');

  // ---------------- 始める・止める・また動く
  子表.forEach(function (c) { var p = 近い空き(c.x, c.y, c); c.x = p.x; c.y = p.y; 動かす(c, c.x, c.y, 0); 重なり(c, c.y); });
  function みんな動く() {
    止めの印(); if (休むか() || 配置中) return;
    // また動くときも、ひとりずつ間をあけて（板を閉じた・画面にもどった時に4人が一度に歩きださない）
    子表.forEach(function (c) { if (c.話し中) return; var f = c.再開; c.再開 = null; if (!f && c.時計) return; 待つ(c, 待ちを決める(c, 0.4, 7), f || function () { 次の行い(c); }); });
  }
  function みんな止まる(今すぐ) {
    止めの印();
    // 軽くする: その場で立ち止まる（しぐさも消す）。隠れただけなら、いまの1区切りを歩き終えたら止まる（見えていない間は描かれないので重くない）
    if (今すぐ) 子表.forEach(function (c) { その場で止める(c); しぐさ(c, ''); c.座 = false; 席を立つ(c); if (c.hm !== 1) { c.hm = 1; 動かす(c, c.x, c.y, 0); } c.再開 = function () { 次の行い(c); }; });
  }
  var 隠れた時 = 0;
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { 隠れた時 = Date.now(); みんな止まる(false); 役を見直す(false); }
    else { みんな動く(); 役を見直す(Date.now() - 隠れた時 > 2000); }
  });
  try {
    new MutationObserver(function (l) {
      var 軽 = l.some(function (m) { return m.attributeName === 'data-軽く'; }), 話 = l.some(function (m) { return m.attributeName === 'data-話す' || m.attributeName === 'data-並び窓'; }), 秘 = l.some(function (m) { return m.attributeName === 'data-秘密'; });
      if (軽) { if (軽いか()) みんな止まる(true); else みんな動く(); }
      if (秘 && 立 && !html.hasAttribute('data-秘密')) 写す = 道具.動く絵.写しを任せる(true, 空を進める); // 秘密の部屋が持っていた刻みを、もどしてもらう
      if (秘) { 役を見直す(false); if (html.hasAttribute('data-秘密')) みんな止まる(false); else { 子表.forEach(function (c) { var 前 = c.大; 子の大きさを読む(c); if (前 !== c.大) 動かす(c, c.x, c.y, 0); }); みんな動く(); } }
      if (話) { 並べる(); 役を見直す(false); }
      if (話 || 秘) 切りながら開く();
      setTimeout(後ろを見る, 480); if (後ろ && !html.hasAttribute('data-話す')) 後ろを見る(); // 板が出きってから止める。閉じる時は すぐ動く
    }).observe(html, { attributes: true, attributeFilter: ['data-軽く', 'data-ひかえめ', 'data-話す', 'data-並び窓', 'data-秘密', 'data-小窓'] });
  } catch (e) { }
  // ---------------- 🧊 指で回せる部屋（版32 試作）
  //  壁の絵: 窓の壁（奥・手前）と 暖炉の壁（左）と 扉の壁（右）は、ケンジの Canva で描いた絵を切って貼ったもの（絵/広間/立体/）。窓の所は透けていて、後ろに今までの空の絵が流れる。床は窓の壁の腰板から板を切り出して敷いた。
  //  家具・敷物・吊り明かり・5人は 今までの部屋と同じ絵。部屋の点 (x, y) → 床の割合 は 立の点 だけが知っている
  var 立W = 1370, 立D = 1000, 立H = 771, 立の頭 = 930, 立の奥行き = 800, 立の倍 = 1.36, 立の画 = 元 + '立体/';
  function 立にするか() { return 道具.しまう.読む('立体', '0') === '1' && !!道具.立体; }
  function 立の点(x, y) { return { x: Math.max(.02, Math.min(.98, x / W)), y: Math.max(.025, Math.min(.975, (y - 立の頭) / 立の奥行き)) }; }
  function 立の並べ() {
    var vw = 根.clientWidth || window.innerWidth || 360, vh = 根.clientHeight || window.innerHeight || 640, 話す板 = html.hasAttribute('data-話す'), 広い = vw >= 640 && vw >= vh * .9, 板 = 話す板 && 広い ? 道具.画面.右の幅() : 0;
    if (vw - 板 < 240) 板 = 0;
    // スクリーン（幕）は 舞台 の中の物なので、幕が画面のまん中に来るように舞台を置く
    var k = Math.min((vw - 板) * .96 / 760, vh * .7 / 702), l = parseFloat(幕.style.left) || 0, t = parseFloat(幕.style.top) || 0;
    配置 = { k: k, x0: (vw - 板 - 760 * k) / 2 - l * k, ty: Math.max(40, vh * .12) - t * k, vw: vw, vh: vh, 見幅: vw - 板, 広い: true, 覆う: 話す板 && !板 };
    舞台.style.transform = 'translate(' + 配置.x0.toFixed(1) + 'px,' + 配置.ty.toFixed(1) + 'px) scale(' + k.toFixed(5) + ')';
    立.場.根.style.right = 板 + 'px'; 立.場.合わせる();
  }
  // 版34・43: 大きな絵（床・壁・窓の外）は、読めたら1回だけ描いて、その1枚を回す。描く仕事は 立体の部屋 の 床を貼る・壁を貼る（秘密の部屋と同じ部品）
  function 画布(cls, 親, w, h) { var c = 作る('canvas', cls, 親); c.width = w; c.height = h; return c; }
  function 床を描く(続き) { if (立) 立.場.床を貼る({ 画: 立の画 + '床.webp', 続き: 続き, 端: '#1c1009', 物: Object.keys(立.床の物).map(function (k) { return 立.床の物[k]; }) }); }
  function 立の家具を外す(id) { var h = 立.家[id]; if (!h) return; if (h.板) { if (h.板.影) h.板.影.remove(); h.板.remove(); } delete 立.家[id]; }
  function 押せるように(e, id) { e.setAttribute('data-家具', id); var r = 役(id); if (r) { e.classList.add('広-押せる'); e.setAttribute('aria-label', r.名); } e.addEventListener('click', function (ev) { ev.stopPropagation(); 家具を押した(id); }); }
  function 立の家具(id) {
    var f = 家具[id], p = 位置(id), 品 = 立の絵か(id) ? 立の品[id] : null, src = 品 ? 立の画 + 品.画 + '.webp' : f[1].indexOf('/') >= 0 ? f[1] : 元 + f[1], h = 立.家[id], 倍率 = 大(id), k = 倍率 * 立の倍;
    if (h && h.src !== src && (品 && 品.奥 || h.箱)) { 立の家具を外す(id); h = null; }
    if (id.indexOf('rug') === 0) { // 敷物は床の絵と同じ1枚の中に寝かせる
      var q0 = 立の点(p.x, p.y - 40), w0 = 品 ? 品.幅 * 倍率 : f[4] * 倍率 * .92, d0 = 品 ? 品.高 * 倍率 : w0 * .72; 立.床の物[id] = { src: src, x: q0.x * 立W - w0 / 2, y: q0.y * 立D - d0 / 2, w: w0, h: d0 }; 床を描く(); return;
    }
    if (品 && 品.奥) { // 棚・カウンター: 据えつけの箱
      var qh = 立の点(p.x, p.y);
      if (!h) {
        h = 立.家[id] = { 箱: true, src: src, 板: 立.場.箱を置く({ x: qh.x, y: qh.y, 幅: 品.幅, 奥: 品.奥, 高: 品.高, 面たち: 品.組 && 立の面(品.組), 前: src, 横: 立の画 + '板.webp', 後: 立の画 + '板.webp', 上: 立の画 + (id === 'island' ? '天板.webp' : '板.webp') }) };
        h.板.classList.add('広3-家'); 押せるように(h.板, id);
        if (id === 'island') { var つ = 道具.立体.絵布('立-面 広3-つぼ', h.板, 立の画 + 'つぼ.webp', 品.幅, 71); つ.style.cssText = 'left:' + (-品.幅 / 2) + 'px;top:' + (-14 - 71) + 'px;width:' + 品.幅 + 'px;height:71px;transform:translateZ(' + 品.高 + 'px) rotateX(-90deg)'; }
      }
      h.板.style.scale = 倍率 === 1 ? '' : 倍率 + ' ' + 倍率 + ' ' + 倍率; 立.場.動かす(h.板, qh.x, qh.y, 0); return;
    }
    // 大きさ: 今までの部屋の絵は奥ほど小さく描いてあるので、その倍で割って「そばで見た大きさ」にそろえる
    var 吊 = 吊りか(id), 床の上 = 床にあるか(id), 遠 = 吊 ? 1 : 倍(f[2], f[3]), w = 品 ? 品.幅 * 倍率 : f[4] * k / 遠 * (吊 ? .6 : 1), 高 = 品 ? 品.高 * 倍率 : f[5] * k / 遠 * (吊 ? .6 : 1);
    if (id === 'lamp' && !品) { w *= .85; 高 *= .85; }
    var 壁掛 = !吊 && !床の上 || id === 'cord', q = 立の点(p.x, 吊 && id !== 'cord' ? 1330 : 壁掛 ? 0 : p.y), z = id === 'cord' || 壁掛 ? Math.max(0, (壁のy(p.x) - p.y) * .84) : 吊 ? 立H - 高 : 0;
    if (h && h.浮き !== (z > 0)) { 立の家具を外す(id); h = null; }
    if (!h) {
      var i = 作る('span', '広3-家'); 押せるように(i, id);
      h = 立.家[id] = { img: i, 浮き: z > 0, 板: 立.場.置く(i, { x: q.x, y: q.y, 高さ: 高, 幅: w, z: z || 0 }) }; h.板.寄らない = !!役(id); // 続けて押す役（植木の5回など）が、寄る動きに取られないように
    }
    if (h.src !== src) { h.img.textContent = ''; 道具.立体.絵布('', h.img, src, w, 高); h.src = src; }
    h.板.立.style.height = 高.toFixed(1) + 'px'; h.板.立.style.width = w.toFixed(1) + 'px'; if (z) h.板.style.setProperty('--立-z', z.toFixed(1) + 'px');
    if (h.板.影) h.板.影.style.width = (w * 1.08).toFixed(1) + 'px';
    立.場.動かす(h.板, q.x, q.y, 0);
  }
  // 秘密の入口: 本棚（キッチン）の板が横へずれて、床の扉が出る
  function 立のずれ(開く) {
    ['shelf', 'island'].forEach(function (id) { if (立.家[id]) 立の家具(id); });
    if (立.扉) { 立.扉.remove(); 立.扉 = null; } if (!開く) return;
    var id = 扉の主 === 'セツナ' ? 'island' : 'shelf', p = 位置(id), q = 立の点(p.x, p.y), 横 = id === 'island' ? .32 : .17;
    立.場.動かす(立.家[id].板, Math.max(.08, Math.min(.92, q.x + 横)), q.y, .9);
    var d = 立.扉 = 作る('div', '広3-扉', 立.場.床); d.style.left = (q.x * 立W - 80) + 'px'; d.style.top = (q.y * 立D - 60) + 'px';
    d.addEventListener('click', function (ev) { ev.stopPropagation(); d.setAttribute('data-開', ''); 床扉.click(); });
  }
  // 版43（ケンジ「窓の外が全部同じ景色なのと、奥行き出せる？」）: 窓の外は 向きごとに違う（奥=山と流れる雲・左=谷の村・手前=野原と大きな山）。部屋を回すと、遠い山は大きく・すぐ外の木は小さく 窓枠とずれる。窓枠の厚みも見える
  var 戸の所 = { 奥: [[185, 258, 226, 386], [671, 247, 260, 397], [1191, 258, 226, 386]], 左: [[55, 235, 205, 352], [909, 235, 206, 352]] }, 戸の今 = 0, 戸の番 = 0, 窓の押し = -9999;
  var 空の色 = { 夕: 'rgba(255,150,90,.30)', 夜: 'rgba(22,30,78,.62)' }, 窓の外 = { 奥: ['../f17_sky_scenery_s.webp', '景_木立.webp'], 左: ['景_村.webp', '景_花垣.webp'], 手前: ['景_野原.webp', '景_木立.webp'] };
  function 立の壁(名, 画) {
    var 外 = 窓の外[名], 板 = 立.場.壁を貼る(名, { 画: 立の画 + 画, 火: 名 === '左', 窓: 外 && 戸の所[名 === '左' ? '左' : '奥'], 景色: 外 && { 遠: 立の画 + 外[0], 近: 立の画 + 外[1], 流れる: 名 === '奥' }, 開: function () { return 戸の今; }, 色: function () { return 空の色[根.getAttribute('data-時')]; }, 押す: 外 && 窓を押した });
    立.場.壁[名].classList.add('広3-壁'); 立.壁の絵.push(板); if (名 === '奥') { 板.x = Date.now() / 1000 * 流れの速さ % 1e4; 立.空 = 板; }
  }
  function 戸を動かす() {
    var 先 = 窓あき ? 1 : 0, 番 = ++戸の番; if (!立) { 戸の今 = 先; return; } var 前 = 戸の今, t0 = performance.now();
    (function 一こま() { if (番 !== 戸の番) return; var u = Math.min(1, (performance.now() - t0) / 420), e2 = 1 - Math.pow(1 - u, 3); 戸の今 = 前 + (先 - 前) * e2; if (立) 立.壁の絵.forEach(function (b) { if (b.戸.length) { b.描く(); b.空(); } }); if (u < 1) requestAnimationFrame(一こま); })();
  }
  // 回せる部屋の窓: 1回押せばあく・もう1回で閉まる。前からの「続けて2回」で押しても、同じように1回ぶん（0.7秒の間の次の押しは数えない）
  function 窓を押した(e) { var 今 = e && e.timeStamp || performance.now(); if (今 - 窓の押し < 700) return; 窓の押し = 今; 窓を切る(); }
  function 立体にする() {
    if (立 || !道具.立体 || 配置中) return; 窓を閉める();
    子表.forEach(function (c) { その場で止める(c); });
    var 初角 = -14, 狭 = (根.clientWidth || window.innerWidth) < 640, 初 = 狭 ? 2.6 : 1.45, 見 = 道具.しまう.読む('立体の見方', null) || {};
    var 場 = 道具.立体.作る(根, { 幅: 立W, 奥: 立D, 高さ: 立H, 角: isFinite(見.角) ? 見.角 : 初角, 傾き: isFinite(見.傾き) ? 見.傾き : 66, 寄り: isFinite(見.寄り) ? 見.寄り : 初, はじめの寄り: 初, 変わった: function (v) { 道具.しまう.書く('立体の見方', v); }, 回し中: function (b) { if (立) { 立.回し中 = b; 動きの番(); 空を進める(); } }, 外の刻み: true }); 写す = 道具.動く絵.写しを任せる(true, 空を進める);
    立 = { 場: 場, 家: {}, 扉: null, 壁の絵: [] }; 根.insertBefore(場.根, 舞台); 根.setAttribute('data-立体', '');
    立.床の物 = {}; 床を描く(立の画 + '床_続き.webp'); 立の所を決める(); 塞ぎを作る(); // 床の絵と敷物は、重ねる板を分けずに1枚で描く
    立の壁('奥', '壁_窓.webp'); 立の壁('手前', '壁_窓.webp'); 立の壁('左', '壁_暖炉.webp'); 立の壁('右', '壁_扉.webp');
    家具表.forEach(function (f) { 立の家具(f[0]); });
    子表.forEach(function (c) {
      var q = 立の点(c.x, c.y); c.板 = 場.置く(c.e, { x: q.x, y: q.y, 高さ: 1, 幅: Math.round(c.影 * c.身 * 1.5) }); c.板.影.hidden = !!c.隠; c.hm = 1; 動かす(c, c.x, c.y, 0);
      if (塞がり(c.x, c.y)) { var 空き = 近い空き(c.x, c.y, c); c.x = 空き.x; c.y = 空き.y; 動かす(c, c.x, c.y, 0); }
      c.今ポ = null; 姿の動き(c); if (!c.再開 && !c.時計) c.再開 = function () { 次の行い(c); };
    });
    場.床.addEventListener('click', function (ev) { // 選んだ子を、押した床へ歩かせる
      if (!選んだ子 || ev.target !== 場.床) return; var c = 選んだ子, x = ev.offsetX / 立W * W, y = 立の頭 + ev.offsetY / 立D * 立の奥行き; 選ぶ(null); if (c.話し中) 話しおわり(c);
      その場で止める(c); しぐさ(c, ''); c.座 = false; 席を立つ(c); 放す(c);
      歩く(c, 寄せる(x, y, c), function () { 待つ(c, 6 + Math.random() * 6, function () { 次の行い(c); }); });
    });
    立.空気 = 作る('div', '広3-空気', 根); 根.insertBefore(立.空気, 舞台);
    var 花3 = 作る('div', '広-花群', 立.空気); for (var n = 0; n < 12; n++) { var h = 作る('div', '広-花', 花3), 長 = 8 + Math.random() * 5; h.style.left = (n / 12 * 105) + '%'; h.style.top = (Math.random() * 40) + '%'; h.style.animationDuration = 長 + 's'; h.style.animationDelay = -Math.random() * 長 + 's'; }
    作る('div', '広3-暗', 立.空気); var ふち = 画布('広3-ふち', 立.空気, 54, 120), ふx = ふち.getContext('2d'); [[0, 0, 9, 0], [54, 0, -9, 0], [0, 0, 0, 9], [0, 120, 0, -9]].forEach(function (q) { var g = ふx.createLinearGradient(q[0], q[1], q[0] + q[2], q[1] + q[3]); g.addColorStop(0, 'rgba(18,6,0,.3)'); g.addColorStop(1, 'rgba(18,6,0,0)'); ふx.fillStyle = g; ふx.fillRect(0, 0, 54, 120); });
    並べる(); 札3を描く(); if (始まった) みんな動く();
  }
  function 立体をやめる() {
    if (!立) return; 窓を閉める(); 子表.forEach(function (c) { その場で止める(c); });
    var 前 = 立; 子表.forEach(function (c) { 席を立つ(c); 舞台.appendChild(c.e); c.板 = null; }); 立 = null;
    道具.動く絵.写しを任せる(false); 写す = null; clearTimeout(刻みの針); 刻みの針 = 0;
    前.場.消す(); 前.空気.remove(); 根.removeAttribute('data-立体');
    塞ぎを作る(); 並べる(); 子表.forEach(function (c) { if (塞がり(c.x, c.y)) { var 空き = 近い空き(c.x, c.y, c); c.x = 空き.x; c.y = 空き.y; } 動かす(c, c.x, c.y, 0); 重なり(c, c.y); c.今ポ = null; 姿の動き(c); if (!c.再開 && !c.時計) c.再開 = function () { 次の行い(c); }; });
    札3を描く(); if (!配置中) { みんなを見る部屋へ(); みんな動く(); }
  }
  function 立体を切る() { if (配置中) return; 道具.画面.ホームへ(); 道具.しまう.書く('立体', 立 ? '0' : '1'); if (立) 立体をやめる(); else 立体にする(); }
  // 版44（12-23 けんじ「PCから開けないや」）: パソコンは チャットを開いたまま宿が始まるので、右上の 🧊 が板の下に隠れていた。板の左へよけて、広い画面では名前も出す（骨組み.css の 広3-札）
  var 札3 = 作る('div', '広3-札', 根), 札3の戻す = 作る('button', '', 札3), 札3の替 = 作る('button', '', 札3);
  札3の戻す.type = 札3の替.type = 'button'; 札3の戻す.textContent = '⌖'; 札3の戻す.setAttribute('aria-label', '目線を元に戻す'); 札3の替.setAttribute('data-広3-替', '');
  札3の戻す.addEventListener('click', function (ev) { ev.stopPropagation(); if (立) { 立.場.回す(-14); 立.場.戻す(); } });
  札3の替.addEventListener('click', function (ev) { ev.stopPropagation(); 立体を切る(); });
  function 札3を描く() { 札3の戻す.hidden = !立; 札3の替.textContent = 立 ? '🖼' : '🧊'; 作る('span', '', 札3の替).textContent = 立 ? '絵の部屋' : '回せる部屋'; 札3の替.setAttribute('aria-label', 立 ? '今までの部屋にもどす' : '回せる部屋にする'); }
  札3を描く(); if (!道具.立体) 札3.hidden = true;
  道具.部品.ボタン(段, { 絵: '🧊', 字: '指で回せる部屋と、今までの部屋を切りかえる（試作）', 押す: function () { 道具.画面.ホームへ(); 立体を切る(); } });
  止めの印(); 始まった = true;
  if (立にするか()) 立体にする();
  // はじめは少しずつずらして歩きだす（4人が同時に動かない）。マスコットの子は、合図が来たら入口から入ってくる（その時この待ちは消える）
  子表.forEach(function (c, n) { 待つ(c, 待ちを決める(c, 1.5 + n * 3, 3), function () { 次の行い(c); }); });
});
