/**
 * 土台（チャットと声の新しい窓）版3 2026-12-17 セツナ
 * 版3: 配線を固くした。つなぎは全部 配線.js（配線の台帳）の1か所。塊は名前の字を直書きせず、台帳の札（道具.道・道具.合図・道具.頼み）を使う。
 *      台帳にない名前は、その場で止めて画面の上の ⚠ 配線 に出す。起動のときに 帳面・台帳・荷札 を照らし合わせる。
 *      窓の枠の塊がいれば、台帳で 窓: true の塊（マスコットのメニューの中身）を画面の中の窓で開く。ほかは左右に払って切りかえるタブ
 * 版2: 骨組み（飾りなし）と飾りを分けた。飾りは 飾り の塊が 道具.飾り で掛ける・外す（宿を作ったときと同じ順: まず骨組み、その上に飾り）
 *      鍵がないときは 見本の宿 の塊が預けた見本の口で動く（偽の返事で、触り心地だけ確かめられる）
 * 宿の 根幹.js と同じ作り。
 *  縦: この土台がパソコン。塊は 土台.塊を登録(荷札, 始める) で差しこむ USB の機器。
 *      塊は荷札に書いた「道具」だけを受けとる（書いていない道具はもらえない）。
 *      塊どうしは直接呼ばず、掲示板の合図（聞く・出す）でだけ話す。何を動かすかは 帳面.js が決める。
 *  横: 同じ働きは1か所だけ。
 *      ・GAS とつながるのは 道具.口 だけ（fetch はこのファイルの中だけ）
 *      ・鍵と口の URL を読むのは 道具.鍵 だけ
 *      ・マイクを開けるのは 道具.マイク だけ（持ち主は1つ）
 *      ・声を鳴らすのは 道具.声 だけ（鳴っている間はマイクを休ませる）
 *      ・入力欄・泡・話の帳は、それぞれの塊が1つだけ作って土台に預け、ほかの塊はそこから借りる
 */
(function () {
  'use strict';
  var 版 = 'v166'; // v166（01-02）: 札のある画面は 左右に払うと となりの札へ（端の次は反対の端）。木札を押すと 木札の所から広がって開く。しまう・閉じるは その場で消える。 v165（01-02）: 秘密の倉の動画の名を替える口。 v164（01-02）: スマホの文字起こしが 途中で切れても その場で聞き直す・続ける（黙っていても止めない）を足した。 v163（01-01）: 1枚の窓に面が2つある物は、メニュー・題の一覧で押した面が出る（ホワイトボード → カレンダー）。 v162（01-01）: 困りごと帳の口（門の /_komari）。 v161（01-01）: 棚の印も 鍵ごとに別の棚へ（片づけで印が増えても、ほかの揃える物を止めない）。 v160（12-30）: 仕事の進み（チャットが貸す・工事と定時が借りる）。 v159（12-30）: 名のりの 欄だけ（受ける・欄を渡す）= 選んだ物への言葉を 宿の入力欄1本で受ける。v158（12-29）: 道具.画面.出さない窓（名のりに 出さない: わけ のある窓が見えている間は、その わけ を返す。下の入力欄が字を止めるため）。 v157（12-29）: 揃え の 漫画の部屋/絵の札。 v156（12-29）: 右上の「共有」（道具.画面.渡す物・今の渡す物）。渡す物のある窓だけ、帯の決まった所に印が出る。 v155（12-29）: 重さの切り分け（道具.重さ・左の「いま重い」）と、音が「鳴っている」のまま残る所の直し（声の口.作り直す・残ったまま）。 v153（12-28）: 確認モードの帯は どの窓でも付く・その場で広がる・どこにでも置ける・丸にたためる（道具.画面.確認を広げる・確認に印）。 v152（12-28）: 1本の入力欄（道具.画面.名のる・名のり・欄のつまみ、口.打ち分け）。 v151（12-28）: 引っこし先に キャラクタープレビュー・動画を服にする（作業場の中の部屋へ）。 v150（12-28）: 口.絵を描く に リンク（参考の絵を 絵のまま受けとる）。 v149（12-28）: 揃え に 型の棚の行を2つ（漫画・チラシ）。 v148（12-28）: 重さの控え（本物の端末で重くなった時に、その時の様子だけを 朝の見まわりへ）。 v147（12-28）: めくる図 の窓は 知識の書庫 の棚へ（図の棚の口を 書庫に・#窓=めくる図 は書庫で開く）。 v146（12-28）: 門の帳 の 大きい（1MBをこえる答えは 線でなく 門の道で）。 v145（12-28）: 使う時に読む口 後読み係。 v144（12-28）: 画面に 確認へ（確認モードを ボタンから。土台の芯は 確認へ の1つ）。 v143（12-28）: 録る器と声の控えを 骨組みの部品（塊/録音.js・塊/音の控え.js）へ。動きは同じ。 v142（12-27）: 部品に さがす・さがす用意・さがす言葉（検索の芯を 画面から借りる口）。 v141（12-27）: 道具.入力 に 絵の場所（書庫の絵を 置き場で渡す部品。中身は 塊 入力欄）。 v140（12-27）: 確認モード（チャットから窓を開いた時、下に入力欄だけ残す）。 v139（12-27）: 道具 今日の予定（朝の一枚が 予定の時刻だけを貸す）。 v138（12-27）: 口.公開 の {つながり:true} を 鍵とつながり にも（⚙ つながり の サイトに出す の行）。 v137（12-27）: 重ね（1つのボタンに重ねた物の窓に、上の札）。 v136（12-27）: 手紙は 出したすぐ後に閉じても最後まで送る（keepalive）。 v135（12-27）: 口.公開（作業場 → 門の /_koukai）。 v134（12-27）: 画面.払う（塊が自分で見分けた払いで 戻る・進む。切り離した枠の中の指も、宿の払いと同じ動き・同じ印）。 v133（12-27）: 声と音は 元栓.js に聞いてから鳴らす（家の外・時間割・すぐ黙らせる・今日は鳴らす）。線をつないだ時に 門から 家かどうかを受けとる。 v132（12-27）: ● の会話で けんじが話している間は、返事の声を 20秒まで待たせる（前は6秒）。 v131（12-27）: チャットを開いたまま窓を出すと、どの道からでも チャットが引っこんで 窓がすぐ見える（話をどける の1か所）。 v130（12-27）: 聞きとりの手がかり（よく出る言葉と直前の字を 声と一緒に門へ渡し、同じ音の字を話の流れに合う方で出す）。 v129（12-27）: 字の頭・終わりで矢印を押し続けても、カーソルが欄から出ない（矢の守り）・木札（ランタン）はカーソルを受けない・‹ を続けて2回押した指で、下から出た品が開かない。 v128（12-26）: 好感度 の口に 歩み（いまの一言で 数えが進んだか。チャットが 特別なハートに使う）。 v127（12-26）: ● の会話は、返事の声の上でも録って けんじの声と宿の声を見分ける・話している間と返事待ちの間は 新しい版でも読み直さない。 v126（12-26）: 口.チャットの絵（門の /_chate。チャットに出す絵の控えを置く・読む）。 v125（12-26）: 窓が引っこした品（いっしょに作る → 作業場の中）も、前の名の 一つ窓 で開ける。 v124（12-26）: ランタンのよけは、置ける高さの中だけで選ぶ（上のはしを選ぶと窓の ✕ に重なった）。 v123（12-25 夜）: 戻る・進むの帳面を チャットと うしろの画面で 別々に。スマホの戻るボタンも同じ道。左の板の下は「メニュー」。 v122（12-25 夜）: 窓の ‹ が、窓の中の「1つ上の所」を知っている時は そこへ（場所.親）。 v121（12-25 夜）: 人柄.性格 ほか・棚 人柄/書きかえ と キャラクタープレビュー/下書き。 v120（12-25 夜）: 拡大した画面半分でも チャットの幅を変えられる・窓とチャットは半分ずつ・その割合を覚える。 v119（12-25 夕）: 口.お土産（門の /_omiyage。お出かけ だけ）・人柄.お出かけ・棚 お出かけ/帳。 v118（12-25 夜）: 道具 小物（立体の小物）。 v117（12-25 けんじ「パソコンから繋がらない」）: 門が1度 404 を返すと、窓を閉じるまで門を通らず宿へ直に行き続けていた → 1分で門へ戻る・直がだめなら すぐ門へ戻ってもう1回。つながらない時のわけに 道と秒（e.測り）。🎤 の近道も同じに、1度の失敗では1分だけ休む。 v116（12-25 夕）: 窓の席（パソコンでチャットの左に窓を置く所を、画面の幅からここ1か所で決める）・右の幅。 v115（12-25）: 道具 お願い（予定・やること・メモの札）。 v114（12-25 昼）: 枠の外を押したか（字を選んで枠の外で離しても閉じない）・パソコンで となりに窓がある時の ‹ は その窓か部屋の中だけを戻す。 v113（12-25）: 選ぶ板が 影の箱の中の欄（100の目標・占い・株）でも出る・年から選べる・確かめと字を聞く板・日付を打つ間は change を預かる。 v112（12-25）: 早い返事 の窓口。 v111: マイクに イヤホンの耳（小窓 v3.5 から、ワイヤレスイヤホンのマイクへ替える）・聞きとりの あやしい・開く前に止めた時の片づけ。 v110（12-24）: 端末でのつまずき（配線のまちがい・止まった所）を 1種1回だけ門へ知らせ、毎朝の見まわりが読む。 v109（12-24）: スマホの文字起こしが黙ってしまった時は、宿が自分で聞き直す。灰色のまま消えていた字も入れる。 v108（12-24）: ランタンが 窓のボタンや字の上に乗る時は 空いている高さへよける（1度でも引いて置いた所は変えない）。 v107（12-24）: 線の中を 宿（Google）への くり返しの聞きものも通す（写し・お知らせ・質問・暮らしの台本）。 v106（12-24 けんじ「宿全体を見てみて」）: わけの言葉（つながらない・枠切れ・時間切れ・不調を ふつうの言葉に、宿じゅうで1か所）。端末の覚える場所がいっぱいの時に、読み直せる写しを空けて しまい直す。 v105（12-24 けんじ「門を通るときって、なるべく一回のほうがいいのかな」）: 線（門の倉と1本でつなぎっぱなし。話・手紙・メーター・決めの揃え は みんなその中を通り、変わった時は倉から知らせが来る）。さわっていない間は見回りをのばす。 v104（12-24 朝 けんじ「読み込みをとにかく極力早く」）: 一度読んだ字を端末にずっと置く 奥の棚（しまう.奥を読む・奥へ）。 v103（12-24）: 覚えた声 に 音（鳴らさずに借りる。秘密の部屋のささやき）。 v102（12-23 夜 けんじ「重さと速さ。徹底的に」）: 板を開く時の並べ直しを1回に。部品の住所は 宿の住所(f)（変わった部品だけ読み直す）。 v101: 小窓 に 指紋（石ころ。小窓アプリの指紋を借りる）。 v100: 歩み（右へ払うと戻る・左へ払うと進む。宿の画面ぜんぶ・順は1か所）。ページの 場所 {今, へ}。タブを払う動きは外した。 v99: 品 覚えた声（決まった言い方を その子の声で1回だけ作って覚える）。 v98: 軽く を 節電 の塊にも（data-ひかえめ は 効いている物の名）。 v97: 左の板に グループ（重ね絵・押すとその場で開く）。 v96: チャットの左の木の板を ✏ で編集（えらぶ・並び順は メニュー の塊が持つ。どの品も置ける）。 v95: 書庫を左のメニューへ・進捗のタブを外した（下の棒は タブが2つ以上の時だけ）。品 質問・話.置く。左の品も話の中のリンクも 板から開く 1つに。 v94: 小窓 に 端末に保存・絵 に まるごと（💾 保存）。 v93: 揃え に メニュー/グループ（別の棚）。 v92: 声の口: 音の出口が止まって「鳴り終わり」が来ない時、うしろの声が ずっと待たされていた → 見張って先へ進む。 v91: 画面.板から開く・ページの 押したら（窓の前に選ぶ札を出す品）。 v90: 品 アプリの知らせ（🔔 の盤）。小窓の通知の口を、選んだアプリの形に。 v89: 左のメニューから メモ を外した（ホワイトボードに1つ）。電波なしで開き直せるように 宿の殻を控える。 v88: マイクに 届き（音が本当に来ているか。来ていない時は わけ）と、前の片づけを待ってから開く形。 v87: 部品 に マイク（声で書くボタンの形）。 v86: 人柄 に さわった・メニューを開く が 開いたかを返す。 v85: 品 動く絵 に 着た絵（試着室で着せた止まった絵）。 v84: 木札（右のランタンと、しまった窓のタブの、同じ部品。形・引いて動かす・場所の覚えを1つに）。 v83: 口.呼ぶ の o.読まれた と 口.お客に話す の2つ目（門の先で AI が考え始めた瞬間に1回呼ぶ。既読に使う）。 v82: 窓を閉じた・小さくした の わけ を 塊の 隠れた にも渡す（石ころが、小さくしている間は鍵を閉じないため）。 v81: 絵に しまう（作り直された絵を取りかえる）。 v80: チャットの左のメニューに 🌅 朝の一枚。 v79: 品 招待 に 呼び名・候補・候補から・紹介（ゴウ・ロジ・スイ）。 v78: 品 招待 と 口.お客に話す（招待したAI。門の /_shoutai）。 v77: 裏口 に お外様（外に見せるスレのうち 外に出してよい分。発信の塊が借りる）。 v76: 品 三人（3人の部屋の決まり）。 v75: チャットから開いた窓を ✕ で閉じたら、チャットも閉じたまま（12-23 けんじ「ウィンドウ閉じたらチャットも開かず閉じたままでいい」）。‹ 戻る は今までどおりチャットへ。 v74: 立体の口に 絵布・影布・絵を読む。 v73: 動く絵の口に 写しを任せる。 v72: 宿の休み（小窓を閉じている間は休む）・ひかえめ。 v71: 揃え の別の棚に 裏の掲示板の 帳2（短い形）。 v70: 揃え の別の棚に アップデートノーツ。画面.品を開く（メニューの品を名前で開く・ノーツの「開く」）。 v69: 門の帳に届かなかった時は1回だけ送り直す（つながりの画面にも数を出す）。 v68: 灯は置いた所に居る（キーボードの無い高さで覚える・縦と横は別）。 v67: チャットの形をスマホとパソコンで1つに（下のタブ3つ・一覧の左に左棒）。下のタブは「初めの全体に戻る」ボタン（ページの 初めへ）。 v66: 道具 裏口（裏の掲示板）と、揃え の別の棚に その帳と考えの帳。 v65: 円卓の会議の記録を 揃え の別の棚に。 v64: 口に 株の知らせ（門の /_kabu）。v63: 左の品（いっしょに書く・ホワイトボード・メモ）を、狭い画面では チャットの一覧の左に いつも置く。下の棒（タブ3つ）は出したまま。☰・右への払い・重ねて出す仕掛けはやめた（12-23 けんじ「チャットのページにくっついてるような感じで大丈夫」）。広い画面は前のまま。 v62: マイクに 音をそのまま（エコー消しを切る開き方。秘密の部屋のベッドだけ）。 v61: 動く絵 に 服の帳（帳を読む・帳の一覧・服を決める）。 v60: 左のメニュー（Duet の形）。タブと 左の品（いっしょに書く・ホワイトボード・メモ）を1本の棒に。広い画面はいつも左、狭い画面は ☰ か右への払いで出て、選ぶと引っこむ（12-22 けんじ「スマホもあの感じにできる？」）。 v59: 口に 秘密の倉（秘密の部屋の音・絵・動画は門の /_himitsu から。12-23 ケンジ「きちんとその移動をさせといてね」）。 v58: 口に 発信 を足した（門の /_hasshin）。 v57: 揃え を固くした（大きい決めは門でも別の行・同じ端末の2つの窓・まとめて書く・門を読めたか。12-22 ケンジ「マスコットメニューってパソコンとスマホ同じにできるかな」）。 v56: 絵 の品に あるなら・集める・流して見る。 v55: 揃え を小窓から今すぐ見に行く口（__ykSync）。 v54: 部品に 文の飾り を足した。 v53: 動く絵 の品に 外した・整える。 v52: 動く絵 の品を足した（服の表・組・いつもの・止め絵）。 v51: 送り箱に塊の送り方（手）を置ける・品ごとの間と期限と先。口.手紙（門の手紙の口 /_tegami・チャットだけ）。画面.毎（土台の1つの時計・隠れている間は止める）。 v50: 荷物（写真・動画・ファイルの部品は1つ）を貸し借りできるように。 v49: 口.絵を描く（宿で絵を描く所は門の /_e 1つ）。 v48: 口.調べる（ヒナタの調べ物・門の /_shirabe）。 v47: 雑談 と 円卓 を貸し借りできる（12-22 雑談の部屋・円卓をチャットの一覧に）。 v46: ゲーム3つ（ミストの伝説・星降りの陣・カードの塔）はメニューに出さず、ファミコンの棚から開く。 v45: v45（12-22 ケンジ）: メニューの名前を ホワイトボード・カレンダー に。キーボード・質問箱・できたもの・ボイスメモ・つながる先・地図 はメニューに出さない（中身は消さない。地図は宿の帳から、ボイスメモはメモから開く）。窓に ‹ 戻る（1つ前の窓へ・無ければメニューへ）。 v44: v44: 灰色の字（仮）は確定の片を優先して数を絞る（1分に仮3回・全部で7回まで、確定を待つ間は出さない、Groq が休みの間は出さない）。仮は門で Cloudflare に回さない。字にできなかった声は IndexedDB に残し、次に開いた時も自分でやり直す（30こ・3日まで）。 v43: v43: 声を字にする道に 道（Groq／Cloudflare／宿のサーバー）と 待つ秒 を添える。Cloudflare の時は灰色の字を6秒ごとに。 v42: 小窓の口に アプリが選べる・アプリの一覧・アプリの名前・アプリの絵（小窓 v2.7）。 v41: 今のタブの札をもう一度押すと そのページの もう一度()（チャットは部屋の一覧へ。小窓には戻るボタンがない）。板の題をページごとに（道具.画面.題を置く）。Duet の形では題は今のページの名（前は いつも 💬 愛莉）。 v40: v40: Duet の形（チャット・進捗・書庫を 左の棒（広い画面）／下の棒（狭い画面・小窓）で切りかえ。書庫もタブに。板は広め）。しまう '並び' = 'duet' | '前'、?並び=前 で1回だけ前の形。⚙ 宿のこと で戻せる（12-22 ケンジ「チャットのタブをデュエットと合わせたい」→下絵に「作ってみて」）。 v39: v39: 選ぶ板を 時（input time）と 日（input date）にも。小窓の浮いた窓では Android の時計と暦の窓も開かない（12-22 ケンジ「小窓で時間設定のプルダウンが出ない」の本当のわけ）。 v38: v38: つながりの帳（道ごと・門の帳・揃え・聞きとり・本人確認の 最後に通った時／止まった時とわけ）を 道具.口.つながり() で見せる。門が返す わけ を サーバー 500 の横に添える（12-22 ケンジ「接続はクロードみたいに設定にコネクト画面」）。 v37: v37: 門の本人確認（Cloudflare Access）が切れて 口につながらない 時に見分けて「押して本人確認し直す」帯を出す（12-22 ケンジ「カレンダーが読めない・本人確認で止められた」）。 v36: v36: しまう.そろえて読む/そろえて書く/そろったら（装い・メニューの決めを 門 の共 '揃え' で入口をまたいで同じに。12-22 ケンジ「着せ替えが版が上がるたびに元に戻る」）。 v35: v35: 道具.人柄（子らの口調を1か所）。 v34: v34: 送り箱（道具.口.順に送る）: 宿へ1つずつ・失敗した分だけ送り直し・閉じても続きから・同じ物は二重に送らない（12-22 ケンジ「絵日記に20枚送ったら送れなかった」）。 v33: v33: 版の札に入口（門・小窓・古い入口）を出す。github.io で開いたら 門の入口へ案内（12-22 ケンジ「パソコンとスマホで合わない」）。 v32: 道具.マイク.端末で聞く（スマホの文字起こし。小窓は Android の音声認識・Chrome は Web Speech）。 v31: 最初のひと押しで音を起こす（Chrome は押すまで声も曲も鳴らせない。押した時に音の場を起こし、端末の声も空で1回読んで鍵を外す）。 v30: 小窓では声を Android の声（YadoKomado.speak）で読む。 v29: v29: 本物の宿では鍵がなくても見本にしない（🔌 つながっていない札）。 // v28: 道具.泡.顔の丸（丸い顔の部品を ほかの塊も借りる）。 v27: 道具.泡.顔の絵(だれ)（チャットと同じ顔・同じ服を ほかの塊も借りる）。 v26: 部品の名に 選ぶ札（チャットの顔の服えらび）。 v25: 道具.口.門の帳({記す:[{鍵,答}]}|{読む:true})（宿の門の答えの帳・進捗の片付けをどの端末でもすぐ）。 v24: 道具.入力.上げる荷（1通に入らない写真をドライブへ直接・チャットが使う）。 v23: 宿の道は 門の倉（/_saki）を通す（鍵は門が足す・読む道は写しをすぐ）。 v22: 部品.問いのカード・横に流れる所ではタブを払わない。 v21: 声.読む(文, {高さ, 速さ})（会議で話し手ごとに声を分ける）。 v20: 道具.入力.縮める（写真の縮め方を入力欄の1か所から借りる）。 v19: ページが自分の札を持てる（o.札）。チャットのタブを1段に。 v18: 🏮 話す板の頭に版を出す（経験の帳 L-142）。v17: 上の茶色い帯をなくした（部屋の天井と吊りランプが見える。まちがいの札だけ浮かぶ）・ブラウザの全画面は設定で入れた時だけ。v16: 右のランタンを今の宿と同じ形と大きさ（32×60・中の灯は 22×32）。v15: メニューの品の表は土台、並べ方（⭐📱⚙ の札・✏）は メニュー の塊が預けた口。v14: 🏮 話す板（タブはランタンから開く板の中）・いちばん後ろの背景の層
  var 台帳 = window.配線の台帳 || { 宿の道: {}, 預ける頼み: {}, 合図: {}, 塊: {} };
  // 12-19（ケンジ「スマホのキーボードが出たらマイクボタン隠れちゃう」）: キーボードの高さを --鍵盤 に入れる。
  //   ブラウザによってはキーボードが画面に重なるだけで、下に置いた入力欄とボタンが隠れる。見えている高さ（visualViewport）から測って、話す板と窓をその上で終わらせる
  (function () {
    var vv = window.visualViewport; if (!vv) return;
    var 前 = -1;
    function 合わせる() {
      var 下 = Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop));
      if (下 < 80) 下 = 0; // 細いずれ（帯の出入り）は無視
      if (下 === 前) return; 前 = 下;
      document.documentElement.style.setProperty('--鍵盤', 下 + 'px');
      document.documentElement.toggleAttribute('data-鍵盤', 下 > 0);
    }
    vv.addEventListener('resize', 合わせる); vv.addEventListener('scroll', 合わせる); 合わせる();
  })();
  // v114（12-25 けんじ「文章をカーソルで範囲を選択中に、カーソルがチャットの枠からはみ出たら閉じちゃう」）: 「枠の外を押すと閉じる」の外かどうかを決める、宿で1か所。
  //   ブラウザは、枠の中で押し始めて外で離すと、2つを包む親（＝枠の外）を押したと知らせる。だから 押し始めた所と 離した所の 両方が外の時だけ true
  var 枠の外を押したか = (function () {
    var 始 = null, 終 = null;
    window.addEventListener('pointerdown', function (e) { 始 = e.target; 終 = null; }, true);
    window.addEventListener('pointerup', function (e) { 終 = e.target; }, true);
    return function (e, 幕) {
      function 外(t) { return typeof 幕 === 'function' ? 幕(t) : t === 幕; }
      return 外(e.target) && (!e.isTrusted || [始, 終].every(function (t) { return !t || !t.isConnected || 外(t); }));
    };
  })();
  // v129（12-27「左矢印を押し続けると最後にランタンにカーソルが合わさって、キーボードが下がっちゃう」）: 矢の守り
  //   スマホのブラウザは、字の頭で ← を押しても行き先が無いと、カーソルを となりのボタン（ランタンなど）へ移す。→ キーボードが下がり、続けて空白や Enter を押すと そのボタンが押される。
  //   字の頭での ←↑ と、終わりでの →↓ は、ここで止める（どの塊の欄にも効く。影の箱の中の欄も）。欄が自分で矢印を使う時（defaultPrevented）と 変換中は さわらない
  window.addEventListener('keydown', function (e) {
    var 前へ = e.key === 'ArrowLeft' || e.key === 'ArrowUp'; if ((!前へ && e.key !== 'ArrowRight' && e.key !== 'ArrowDown') || e.defaultPrevented || e.isComposing || e.ctrlKey || e.metaKey || e.altKey) return;
    var t = e.composedPath ? e.composedPath()[0] : e.target, 端 = false; if (!t || t.nodeType !== 1) return;
    if (t.tagName === 'TEXTAREA' || t.tagName === 'INPUT') {
      var 始 = null, 終, 向; try { 始 = t.selectionStart; 終 = t.selectionEnd; 向 = t.selectionDirection; } catch (x) { } if (始 == null) return; // 日付・数・ゲージの欄は 矢印で値を変える
      端 = 前へ ? 始 === 0 && (終 === 0 || (e.shiftKey && 向 === 'backward')) : 終 === t.value.length && (始 === 終 || (e.shiftKey && 向 !== 'backward'));
    } else if (t.isContentEditable) {
      var 選 = (t.getRootNode().getSelection ? t.getRootNode() : window).getSelection(), n = 選 && 選.focusNode, o = 選 ? 選.focusOffset : 0; if (!n || !t.contains(n) || (!選.isCollapsed && !e.shiftKey) || (前へ ? o > 0 : o < (n.nodeType === 3 ? n.data.length : n.childNodes.length))) return;
      var r = document.createRange(); r.selectNodeContents(t); if (前へ) r.setEnd(n, o); else r.setStart(n, o); 端 = !r.toString() && !r.cloneContents().querySelector('img,video,br,hr,input');
    }
    if (端) e.preventDefault();
  });
  var 道具の名前 = ['画面', '席', '口', '鍵', 'しまう', '掲示板', 'マイク', '声', '入力', '泡', '話', '知らせ', '飾り', '部品', '小窓', '設定', '絵', '動く絵', '好感度', '家具の役', '立体', '小物', '小部屋', '人柄', 'LINE', '荷物', '雑談', '円卓', '裏口', '三人', '招待', 'アプリの知らせ', '質問', '覚えた声', '早い返事', 'お願い', '預かり', '元栓', '音の札', '今日の予定', '仕事の進み', '重さ'];
  var 席の決まり = ['ページ', 'メニュー', 'なし'];
  // 合図の辞書: 塊が聞く・出す合図は台帳にあるものだけ（宿の 合図の辞書 と同じ考え）
  var 合図の辞書 = {}; Object.keys(台帳.合図).forEach(function (k) { 合図の辞書[k] = 1; });
  // 宿（殻.js）と同じ JSON の口。宿のスマホ版がこの端末にしまった値があれば、そちらを使う
  var 既定のAPI = 'https://script.google.com/macros/s/AKfycbxYLTt4rW874cOe9fReXd-GO3NuACL07eBIiEW2XL6VKWusxZy8Boz-bEhydjR9RAtAMw/exec';

  var 登録 = {}, 開いた = false, 動いている = [], まちがい = [], 聞き手 = {}, 預かり = {};
  function 記録(どこ, e, 塊) { まちがい.push({ どこ: どこ, わけ: String(e && e.message || e).slice(0, 160), 塊: 塊 || '' }); if (まちがい.length > 30) まちがい.shift(); try { console.warn('[土台]', どこ, 塊 || '', e); } catch (x) { } 警告を描く(); つまずきをためる(どこ, e && e.message || e, 塊 || ''); }
  // ⚠ 配線: まちがいがあれば上の帯に出す。押すと中身が見える（気づかないまま動き続けないように）
  function 警告を描く() {
    var b = 画面 && 画面.警告; if (!b) return;
    b.hidden = !まちがい.length; b.textContent = '⚠ 配線 ' + まちがい.length;
  }
  // v110（12-24 けんじ「直すとこまでやってほしい」）: 端末でつまずいた所を、毎朝の見まわり（門の yado-mimawari.js）が読めるように 門へ知らせる。
  //   20秒ためて1回・同じ物は この版で1回だけ・電波や本人確認のせいの物は送らない。中身は「どの塊の どこで 何と言って止まったか」だけ（話や書いた字は入れない）。石ころと秘密の部屋は 塊の名だけ
  var つまずきの待ち = [], つまずきの針 = 0;
  function つまずきをためる(どこ, わけ, 塊) {
    try {
      わけ = String(わけ || ''); if (!わけ || /つながらない|届かなかった|圏外|本人確認|朝9時|時間切れ|混んで|Failed to fetch|NetworkError|Load failed|abort|ResizeObserver|Script error/i.test(わけ)) return;
      if (/^(石ころ|秘密の部屋)$/.test(塊)) { わけ = '（中身は出さない）'; どこ = ''; }
      var v = String(window.宿の版 || ''), 済 = しまう読む('つまずき', null), k = [塊, どこ, わけ].join('|').slice(0, 240); if (!済 || 済.版 !== v || !済.済) 済 = { 版: v, 済: {} };
      if (済.済[k] || Object.keys(済.済).length >= 20) return; 済.済[k] = 1; しまう書く('つまずき', 済);
      つまずきの待ち.push({ どこ: String(どこ || '').slice(0, 40), わけ: わけ.slice(0, 160), 塊: 塊 || '' });
      if (!つまずきの針) つまずきの針 = setTimeout(function () { つまずきの針 = 0; var 列 = つまずきの待ち.splice(0, 8); if (列.length && 倉を使う(鍵の口._読む())) 門の帳を呼ぶ({ つまずき: { 版: v, 列: 列 } }, '揃え').catch(function () { }); }, 20000);
    } catch (e) { }
  }
  window.addEventListener('error', function (e) { if (e && e.message && /\/chat-koe\/.*\.js/.test(decodeURI(String(e.filename || '')))) つまずきをためる(decodeURI(String(e.filename)).replace(/^.*\/|\?.*$/g, '') + ':' + (e.lineno || 0), e.message, ''); });
  // v148 重さの控え（12-28。手元の試しでは出ない重さを、本物の端末で見つけるため）: 見えている間だけ、10秒ごとに「画面が止まっていた長さ」と「1こまの秒」を見る。
  //   30秒続けて重い時だけ、その時の様子（窓の名・会話・音・動く絵の数・時間を食った働きの名）を つまずき と同じ道で1つ残す。話や書いた字は入れない。秘密の部屋と石ころでは測らない。1回開くごとに3つまで
  var 重さの控え = function () { return null; }; // 重さの控え(いつ) → その前10秒の {割, 多}（長い処理を数えられない端末は null）
  (function () {
    var 手列 = [], 種 = typeof PerformanceObserver === 'function' && PerformanceObserver.supportedEntryTypes || [], 型 = 種.indexOf('long-animation-frame') >= 0 ? 'long-animation-frame' : 種.indexOf('longtask') >= 0 ? 'longtask' : '', 詰 = 0, 働 = {}, 続 = 0, 出 = 0, 次 = 90e3; if (!型) return;
    try { new PerformanceObserver(function (l) { l.getEntries().forEach(function (e) { 詰 += e.duration; var 片 = []; 手列.push({ t: e.startTime + e.duration, d: e.duration, s: 片 }); while (手列.length > 400 || (手列.length && 手列[0].t < e.startTime - 15000)) 手列.shift(); (e.scripts || []).forEach(function (s) { var f = String(s.sourceURL || '').replace(/\?.*$/, '').split('/').pop(); try { f = decodeURIComponent(f); } catch (x) { } var k = (s.sourceFunctionName || (/^https?:/.test(s.invoker || '') ? '' : String(s.invoker || '').slice(0, 40)) || s.invokerType || '') + '@' + f + (s.sourceFunctionName || !(s.sourceCharPosition >= 0) ? '' : '#' + s.sourceCharPosition); 働[k] = (働[k] || 0) + s.duration; 片.push([k, s.duration]); }); }); }).observe({ type: 型 }); } catch (e) { return; }
    重さの控え = function (いつ) {
      var 和 = 0, 組 = {}; 手列.forEach(function (x) { if (x.t > いつ || x.t < いつ - 10000) return; 和 += x.d; x.s.forEach(function (p) { 組[p[0]] = (組[p[0]] || 0) + p[1]; }); });
      return { 割: Math.min(1, 和 / 10000), 多: Object.keys(組).sort(function (a, b) { return 組[b] - 組[a]; }).slice(0, 4).map(function (k) { return k + ' ' + Math.round(組[k]) + 'ms'; }) };
    };
    function こま(fn) { var 始 = 0, n = 0; requestAnimationFrame(function 回(t) { if (!始) 始 = t; if (n++ < 12) return requestAnimationFrame(回); fn((t - 始) / 12); }); }
    function 様子(割, ms) {
      var w = 上の窓(), 多 = Object.keys(働).sort(function (a, b) { return 働[b] - 働[a]; }).slice(0, 2), 音 = 声の口.音の場の様();
      return '止まり' + Math.round(割 * 10) * 10 + '%・1こま' + Math.round(ms / 10) * 10 + 'ms・窓 ' + (w ? w.名 : 'なし') + (画面.話す && !画面.話す.hidden ? '・チャット' : 確認中() ? '・確認' : '') + '・マイク ' + (マイクの口.持ち主() || 'なし') + '・音 ' + (声の口.鳴っているか() ? '鳴' : 音) + '・動 ' + document.getAnimations().filter(function (a) { return a.playState === 'running'; }).length + '・多 ' + (多.join(' ') || 'なし');
    }
    setInterval(function () {
      var 割 = Math.min(1, 詰 / 10000), 見えない = document.hidden || document.documentElement.hasAttribute('data-秘密') || /石ころ/.test((上の窓() || {}).名 || ''), 今 = performance.now(); 詰 = 0;
      if (見えない || 出 >= 3 || 今 < 次) { 続 = 0; 働 = {}; return; }
      こま(function (ms) { try { if (document.hidden || (割 < .35 && ms < 50)) { 続 = 0; 働 = {}; return; } if (++続 < 3) return; つまずきをためる('重さ', 様子(割, ms), ''); 出++; 続 = 0; 働 = {}; 次 = performance.now() + 300e3; } catch (e) { 出 = 3; } });
    }, 10000);
  })();
  // ---------------- 重さの口（v155 12-29 重さの切り分け）: 「いま重い」の板が測る所と、1つずつ止めて試すスイッチ
  //   スイッチは この頁の間だけ（しまわない）・1つずつ。効かせるのは 土台（灯・動き・帯）と、聞き手の塊（三十・節電・立体）
  //   残すのは 数と種類だけ。打った字・押したキーの名・画面の字は 控えない。秘密の部屋と石ころでは 種類と窓の名だけ
  var 重さの口 = (function () {
    var 今鍵 = '', 聞き手 = [], 操作 = [], 押した時 = 0, 板 = null, 前の焦点 = null, 束 = [], 元の作り = window.createImageBitmap;
    if (元の作り && typeof WeakRef === 'function') window.createImageBitmap = function () { // 生きている絵の束を数えるだけ（中身は さわらない）
      var p = 元の作り.apply(window, arguments); p.then(function (b) { if (束.length > 600) 掃く(); 束.push(new WeakRef(b)); }, function () { }); return p;
    };
    function 掃く() { 束 = 束.filter(function (r) { var b = r.deref(); return b && b.width > 0; }); return 束.length; }
    function 窓の名() { try { return String((上の窓() || {}).名 || ''); } catch (e) { return ''; } }
    function 控えた(種, 的) {
      if (板 && 的 && 板.contains(的)) return;
      var 窓 = 窓の名(), 今 = performance.now(), 前 = 操作[操作.length - 1], 品 = '';
      if (!document.documentElement.hasAttribute('data-秘密') && !/石ころ/.test(窓) && 種 === 'さわる') { var b = 的 && 的.closest && 的.closest('button'); if (b) 品 = String(b.getAttribute('data-品') || b.getAttribute('class') || '').trim().split(/\s+/)[0].slice(0, 24); }
      if (前 && 前.種 === 種 && 前.品 === 品 && 前.窓 === 窓) { 前.t = 今; return; }
      操作.push({ 種: 種, 品: 品, 窓: 窓, t: 今 }); if (操作.length > 6) 操作.shift();
    }
    var 前の巻 = 0;
    document.addEventListener('pointerdown', function (e) { 控えた('さわる', e.target); }, { capture: true, passive: true });
    document.addEventListener('keydown', function (e) { 控えた('打つ', e.target); }, { capture: true, passive: true });
    document.addEventListener('scroll', function (e) { var t = performance.now(); if (t - 前の巻 < 500) return; 前の巻 = t; 控えた('すべらす', e.target.nodeType === 1 ? e.target : null); }, { capture: true, passive: true });
    function 入(鍵) { return 今鍵 === 鍵; }
    function 切る(鍵, する) {
      if (する && 今鍵 && 今鍵 !== 鍵) 切る(今鍵, false); if (!する && 今鍵 !== 鍵) return '';
      今鍵 = する ? 鍵 : ''; var あと = '';
      聞き手.forEach(function (f) { try { var r = f(鍵, !!する); if (r) あと = r; } catch (e) { 記録('重さ', e, 鍵); } });
      if (鍵 === '動き') document.documentElement.toggleAttribute('data-重-動き', !!する);
      if (鍵 === '帯' && する && 確認中()) 確認する(false);
      if (鍵 === '灯' && !する) 灯よけ.予約(50, true);
      return あと;
    }
    // 開いた影（shadowRoot）の中も数える
    function みな(根, 箱) {
      var l = 根.querySelectorAll('*'); 箱.数 += l.length;
      for (var i = 0; i < l.length; i++) { var x = l[i]; if (x.tagName === 'CANVAS') 箱.布.push(x); else if (x.tagName === 'VIDEO') 箱.動.push(x); if (x.shadowRoot) みな(x.shadowRoot, 箱); }
      return 箱;
    }
    function 呼び元() {
      var 行 = String(new Error().stack || '').split('\n').filter(function (s) { return /:\d+:\d+/.test(s); })[2] || '', m = /(?:at\s+)?(?:(.*?)[\s@]\(?)?([^\s()@]+?):\d+:\d+\)?\s*$/.exec(行.trim()); if (!m) return '名なし';
      var f = m[2].replace(/\?.*$/, '').split('/').pop(); try { f = decodeURIComponent(f); } catch (e) { }
      return (String(m[1] || '').replace(/^at\s*/, '').split('.').pop() || '名なし') + '@' + f;
    }
    // 1秒だけ rAF を包んで、だれが毎コマ動いているかと、コマの間を数える。どの道でも必ず元に戻す
    function こまを見る() {
      return new Promise(function (f) {
        var 元 = window.requestAnimationFrame, 回 = {}, 始 = 0, 前 = 0, n = 0, 長 = 0, 済 = false;
        function 包み(fn) { var k = 呼び元(); 回[k] = (回[k] || 0) + 1; return 元.call(window, fn); }
        function 終わる() {
          if (済) return; 済 = true; clearTimeout(針); if (window.requestAnimationFrame === 包み) window.requestAnimationFrame = 元;
          f({ コマ: n ? (前 - 始) / n : null, 長コマ: n ? 長 : null, 持ち主: Object.keys(回).sort(function (a, b) { return 回[b] - 回[a]; }).slice(0, 5).map(function (k) { return { 名: k, 回: 回[k] }; }) });
        }
        var 針 = setTimeout(終わる, 3000); window.requestAnimationFrame = 包み;
        元.call(window, function 次の(t) { if (済) return; if (!始) 始 = t; else { n++; 長 = Math.max(長, t - 前); } 前 = t; if (t - 始 >= 1000) return 終わる(); 元.call(window, 次の); });
      });
    }
    function 電池() {
      try { var x = 預かり.小窓 && 預かり.小窓.電池 && 預かり.小窓.電池(); if (x && x.量 != null) return Promise.resolve({ 量: x.量, 充電: !!x.充電 }); } catch (e) { }
      if (!navigator.getBattery) return Promise.resolve(null);
      return Promise.race([navigator.getBattery().then(function (b) { return { 量: Math.round(b.level * 100), 充電: b.charging }; }, function () { return null; }), new Promise(function (f) { setTimeout(f, 800, null); })]);
    }
    function 測る() {
      var いつ = 押した時 || performance.now(); 押した時 = 0;
      var 詰 = 重さの控え(いつ), 列 = 操作.map(function (x) { return { 種: x.種, 品: x.品, 窓: x.窓, 前: Math.max(0, Math.round((いつ - x.t) / 1000)) }; });
      return Promise.all([こまを見る(), 電池()]).then(function (r) {
        var 箱 = みな(document, { 数: 0, 布: [], 動: [] }), 記 = performance.memory;
        return {
          コマ: r[0].コマ, 長コマ: r[0].長コマ, 持ち主: r[0].持ち主, 止まり: 詰 ? 詰.割 : null, 多: 詰 ? 詰.多 : [], 要素: 箱.数,
          画布: { 数: 箱.布.length, 百万画素: Math.round(箱.布.reduce(function (a, c) { return a + c.width * c.height; }, 0) / 1e5) / 10 },
          動画: { 全: 箱.動.length, 動: 箱.動.filter(function (v) { return !v.paused && !v.ended; }).length }, 絵束: 掃く(),
          動き: document.getAnimations ? document.getAnimations().filter(function (a) { return a.playState === 'running'; }).length : 0,
          記憶: 記 ? Math.round(記.usedJSHeapSize / 1048576) : null, 電池: r[1], 開いて: Math.round(performance.now() / 60000), 窓: 窓の名() || (document.documentElement.hasAttribute('data-秘密') ? '秘密の部屋' : 'なし'),
          会話: 画面.話す && !画面.話す.hidden ? 'チャット' : 確認中() ? '確認' : 'なし',
          音: { 場: 声の口.音の場の様(), 鳴り中: 声の口.鳴っているか(), 待ち: 声の口.待ち(), 種類: 声の口.今の種類() }, 操作: 列
        };
      });
    }
    function 音を作り直す() { 声の口.作り直す(); return new Promise(function (f) { setTimeout(function () { f(声の口.音の場の様()); }, 600); }); }
    // まとめて1通だけ、パソコンの話す係へ。鍵の無い端末（見本）では送らない
    function 送る(文, 数) {
      if (!鍵の口.ある()) return false;
      合図を出す('答えを送る', { 文: String(文), 件: 数 || 1, 裏: true, 宛: 'セツナ', 件名: '重さ', 版: Date.now() }, '土台'); return true;
    }
    function 閉じる() { if (!板) return; 板.remove(); 板 = null; document.removeEventListener('keydown', 逃げる, true); try { if (前の焦点) 前の焦点.focus({ preventScroll: true }); } catch (e) { } 前の焦点 = null; }
    function 逃げる(e) { if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); 閉じる(); } }
    function 開く() {
      if (板) return; 押した時 = performance.now(); 前の焦点 = document.activeElement;
      板 = 要素('div', '土台-重さ', document.body); 板.setAttribute('role', 'dialog'); 板.setAttribute('aria-label', '重さを調べる'); document.addEventListener('keydown', 逃げる, true);
      var 台 = 要素('div', '', 板, '開いているよ…'), わたし = 板;
      (function 読む() {
        window.後読み係.みな([['塊/重さ_中.js', '重さの中']]).then(function () { if (板 !== わたし) return; 台.textContent = ''; window.重さの中.作る({ 重さ: 口 }, 台, 閉じる).見えた(); }).catch(function (e) {
          if (板 !== わたし) return; 記録('重さ', e, '板'); 台.textContent = 'うまく開けなかったよ。'; var も = 要素('button', '', 台, 'もう一度'), 消 = 要素('button', '', 台, '✕ 閉じる'); も.type = 消.type = 'button'; も.onclick = function () { 台.textContent = '開いているよ…'; 読む(); }; 消.onclick = 閉じる;
        });
      })();
    }
    var 口 = Object.freeze({ 今: function () { return 今鍵; }, 入: 入, 切る: 切る, 変わったら: function (f) { 聞き手.push(f); }, 測る: 測る, 音を作り直す: 音を作り直す, 送る: 送る, 読み直す: function () { location.reload(); }, 開く: 開く });
    return 口;
  })();
  // ---------------- 台帳の札（名前の打ちまちがいを、その場で止める）
  function 固い札(中, 何) {
    中 = Object.freeze(中); if (typeof Proxy !== 'function') return 中;
    return new Proxy(中, { get: function (t, k) {
      if (typeof k !== 'string' || k in t || k === 'toJSON' || k === 'then') return t[k];
      var e = new Error(何 + 'にない名前「' + k + '」（配線.js の台帳を見てね）'); 記録('配線', e); throw e;
    } });
  }
  var 道の札 = {}, 頼みの札 = {}, 合図の札 = {};
  Object.keys(台帳.宿の道).forEach(function (n) { var v = 台帳.宿の道[n]; 道の札[n] = Object.freeze({ 名: n, 塊: v[0], すること: v[1], AI: !!v[2] }); });
  Object.keys(台帳.預ける頼み).forEach(function (n) { 頼みの札[n] = Object.freeze({ 名: n, すること: 台帳.預ける頼み[n] }); });
  Object.keys(台帳.合図).forEach(function (n) { 合図の札[n] = n; });
  var 固い道 = 固い札(道の札, '台帳の 宿の道 '), 固い頼み = 固い札(頼みの札, '台帳の 預ける頼み '), 固い合図 = 固い札(合図の札, '台帳の 合図 ');
  function 台帳の塊(名) { return 台帳.塊[名] || null; }
  function 道を確かめる(名, 道) {
    if (!道 || 道の札[道.名] !== 道) throw new Error('台帳の道の札ではない（字で書かずに 道具.道.○○ を使ってね）');
    var t = 台帳の塊(名); if (!t || t.道.indexOf(道.名) < 0) throw new Error('台帳の「' + 名 + '」の道に「' + 道.名 + '」がない');
  }
  function $(id) { return document.getElementById(id); }
  function 要素(tag, cls, 親, 字) { var el = document.createElement(tag); if (cls) el.className = cls; if (字 != null) el.textContent = 字; if (親) 親.appendChild(el); return el; }

  // ---------------- しまう（この端末の中だけ）
  var 頭 = 'チャットと声/';
  // v33: どの入口で開いているか。門（Cloudflare）だけが 話の帳・使用量・鍵 を入口をまたいで合わせられる
  var 門の入口 = 'https://yado-k7m3q9.kenji031903.workers.dev/chat-koe/';
  function 入口の名() {
    if (window.YadoKomado) return '・小窓';
    if (/github\.io$/.test(location.hostname)) return '・古い入口';
    if (/workers\.dev$/.test(location.hostname)) return '・門';
    return '・' + location.hostname;
  }
  function 古い入口なら案内() {
    if (!/github\.io$/.test(location.hostname) || window.YadoKomado) return;
    var b = document.createElement('a'); b.className = '土台-古い入口'; b.href = 門の入口 + location.search + location.hash;
    b.textContent = '⚠ ここは古い入口（GitHub）だよ。履歴や数がスマホと合わないので、押して 宿の門（Cloudflare）の宿を開いてね。開いたらブックマークし直してね';
    b.style.cssText = 'position:fixed;left:8px;right:8px;top:8px;z-index:99999;display:block;padding:10px 12px;border-radius:10px;background:#7a2b12;color:#fff4e0;font:14px/1.5 sans-serif;text-decoration:none;box-shadow:0 4px 14px #0008';
    document.body.appendChild(b);
  }
  function しまう読む(k, 既定) { try { var v = localStorage.getItem(頭 + k); return v == null ? 既定 : JSON.parse(v); } catch (e) { return 既定; } }
  // v106: 端末の覚える場所（約5MB）がいっぱいだと、書きかけやメモが 黙って しまわれないままになっていた。読み直せば戻る物（部品.読みこみ の写し）だけを空けて しまい直し、それでもだめなら 1回知らせる
  var しまえない時 = 0;
  function しまう書く(k, v) {
    var t; try { t = JSON.stringify(v); localStorage.setItem(頭 + k, t); return true; } catch (e) { if (t === undefined) return false; }
    if (!/\/写し\//.test(k)) {
      try { Object.keys(localStorage).filter(function (x) { return x.indexOf(頭) === 0 && /\/写し\//.test(x); }).forEach(function (x) { localStorage.removeItem(x); }); localStorage.setItem(頭 + k, t); return true; } catch (e) { }
      if (Date.now() - しまえない時 > 6e5) { しまえない時 = Date.now(); setTimeout(function () { try { 知らせを出す('この端末の覚える場所がいっぱいで、しまえない物があるよ。いらない写真やサイトのデータを消して、もう一度開いてね'); } catch (e) { } }, 0); }
    }
    return false;
  }

  // ---------------- 奥の棚（v104 12-24 けんじ「読み込みをとにかく極力早く」）: しまう（localStorage、数メガまで）に置ききれない 一度読んだ字を、端末の IndexedDB に置く。
  //   塊は 道具.しまう.奥を読む(k) → Promise（無ければ null）と 奥へ(k, v)。2000個をこえたら古い順に消す。使えない端末では いつも無いのと同じ。秘密の品は置かない
  var 奥の棚 = (function () {
    var DB = null, 上 = 2000, 見た = false;
    function 開く() { return DB || (DB = new Promise(function (ok) { try { var r = indexedDB.open('宿の奥の棚', 1); r.onupgradeneeded = function () { r.result.createObjectStore('字', { keyPath: 'k' }).createIndex('t', 't'); }; r.onsuccess = function () { ok(r.result); }; r.onerror = r.onblocked = function () { ok(null); }; } catch (e) { ok(null); } })); }
    function 減らす() { if (見た) return; 見た = true; setTimeout(function () { 開く().then(function (db) { if (!db) return; var s = db.transaction('字', 'readwrite').objectStore('字'), q = s.count(); q.onsuccess = function () { var 余 = q.result - 上; if (余 > 0) s.index('t').openKeyCursor().onsuccess = function (e) { var c = e.target.result; if (c && 余-- > 0) { s.delete(c.primaryKey); c.continue(); } }; }; }).catch(function () { }); }, 20000); }
    return {
      読む: function (k) { return 開く().then(function (db) { return db ? new Promise(function (ok) { var q = db.transaction('字').objectStore('字').get(k); q.onsuccess = function () { ok(q.result ? q.result.v : null); }; q.onerror = function () { ok(null); }; }) : null; }).catch(function () { return null; }); },
      書く: function (k, v) { return 開く().then(function (db) { if (!db) return; 減らす(); var s = db.transaction('字', 'readwrite').objectStore('字'); if (v == null) s.delete(k); else s.put({ k: k, v: v, t: Date.now() }); }).catch(function () { }); }
    };
  })();

  // ---------------- 鍵（ここだけが鍵と口の URL を読む。鍵は画面にも記録にも出さない）
  var 鍵の口 = (function () {
    function 宿の設定() { try { return JSON.parse(localStorage.getItem('honkan-shell/設定') || '{}') || {}; } catch (e) { return {}; } }
    function 入れ物の鍵() { try { var c = window.本館の入れ物; return c && typeof c.鍵 === 'function' ? String(c.鍵() || '') : ''; } catch (e) { return ''; } }
    function 入れ物のAPI() { try { var c = window.本館の入れ物; return c && c.API ? String(c.API) : ''; } catch (e) { return ''; } }
    // #鍵=… で来たら、しまって URL から消す（宿のスマホ版と同じやり方）
    try {
      var h = /^#鍵=(.+)$/.exec(decodeURIComponent(location.hash || ''));
      if (h) { しまう書く('鍵', h[1].trim()); history.replaceState(null, '', location.pathname + location.search); }
    } catch (e) { }
    // 12-18 ケンジ「パソコンで宿を開けない」: 鍵がない端末は、宿の門（Cloudflare の /_key。Access を通った人にだけ答える）からもらう。
    //   鍵の置き場は Cloudflare の秘密1つ。もらったらこの端末にしまって、1回だけ開き直す（もらう前は見本で動いている）。github.io や小窓では呼ばない
    function 門からもらう() {
      try {
        // 12-18 版: 門からもらった鍵も、開くたびに門に聞き直す（Cloudflare で YADO_KEY を直せば、どの端末も次に開いた時に新しい鍵になる）
        var 前 = 読む(), 門の鍵 = 前.鍵 && しまう読む('鍵の出どころ', '') === '宿の門';
        if ((前.鍵 && !門の鍵) || location.protocol !== 'https:' || /github\.io$/.test(location.hostname) || typeof fetch !== 'function') return;
        fetch('/_key', { credentials: 'same-origin', cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
          var k = j && typeof j.鍵 === 'string' ? j.鍵.trim() : ''; if (k.length < 16) return;
          var 今 = 読む();
          if (門の鍵) { if (しまう読む('鍵の出どころ', '') === '宿の門' && 今.鍵 !== k) { しまう書く('鍵', k); 合図を出す('鍵が変わった', {}, '土台'); } return; }
          if (今.鍵) return;
          しまう書く('鍵', k); しまう書く('鍵の出どころ', '宿の門'); try { 見本の印(); } catch (e) { }
          try { if (!sessionStorage.getItem('門で開き直した')) { sessionStorage.setItem('門で開き直した', '1'); location.reload(); return; } } catch (e) { }
          合図を出す('鍵が変わった', {}, '土台');
        }).catch(function () { });
      } catch (e) { }
    }
    function 読む() {
      var s = 宿の設定(), 自分 = しまう読む('鍵', ''), 入 = 入れ物の鍵();
      var 鍵 = 自分 || 入 || (typeof s.鍵 === 'string' ? s.鍵 : '');
      var 出どころ = 自分 ? (しまう読む('鍵の出どころ', '') === '宿の門' ? '宿の門（Cloudflare）' : 'この窓') : 入 ? '小窓アプリ' : s.鍵 ? '宿のスマホ版' : '';
      var API = しまう読む('API', '') || 入れ物のAPI() || s.API || 既定のAPI;
      return { 鍵: 鍵, API: API, 出どころ: 出どころ };
    }
    return {
      ある: function () { return !!読む().鍵; },
      出どころ: function () { return 読む().出どころ; },
      しまう: function (k) { k = String(k || '').trim(); if (k.length < 16) return false; しまう書く('鍵', k); 合図を出す('鍵が変わった', {}, '土台'); return true; },
      // Cloudflare の秘密にしまう用: 鍵を画面に出さずに写す（貼るのはケンジが Cloudflare の画面で）
      // 鍵の印: 鍵そのものは見せず、SHA-256 の頭6字と字の数だけ。2つの宿で同じ鍵か見くらべる用
      印: function () { var k = 読む().鍵; if (!k) return Promise.resolve(''); if (!window.crypto || !crypto.subtle) return Promise.resolve(k.length + '字');
        return crypto.subtle.digest('SHA-256', new TextEncoder().encode(k)).then(function (b) { return Array.prototype.map.call(new Uint8Array(b).slice(0, 3), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('') + '・' + k.length + '字'; }); },
      写す: function () { var k = 読む().鍵; if (!k || !navigator.clipboard) return Promise.reject(new Error(k ? '写せない' : '鍵がない')); return navigator.clipboard.writeText(k); },
      門からもらう: 門からもらう,
      // 🚪 の試し: 門の答えを文で返す（鍵の中身は返さない）。届いたらこの端末にしまう
      門に聞く: function () {
        return fetch('/_key', { credentials: 'same-origin', cache: 'no-store' }).then(function (r) {
          var 型 = r.headers.get('content-type') || '';
          if (!/json/.test(型)) return '❌ 門の答えが鍵の形じゃない（' + r.status + '・' + (型 || '型なし') + '）。門がまだ立っていないか、ログインの画面が出たよ。宿を開き直してみて';
          return r.json().then(function (j) {
            var k = j && typeof j.鍵 === 'string' ? j.鍵.trim() : '';
            if (r.ok && k.length >= 16) { しまう書く('鍵', k); しまう書く('鍵の出どころ', '宿の門'); 合図を出す('鍵が変わった', {}, '土台'); return '✅ 門から鍵が届いたよ（中身は見せない）。開き直すね'; }
            if (r.status === 404) return '❌ 門は立ってるけど、Cloudflare に YADO_KEY がまだないよ（名前の字・Secret で Deploy したか見てね）';
            if (r.status === 403) return '❌ 門がログインの印を確かめられなかった（403）。セツナに見せてね';
            return '❌ 門の答え: ' + r.status + ' ' + ((j && j.わけ) || '') + (r.ok ? '（鍵が短すぎる: ' + k.length + '字）' : '');
          });
        });
      },
      消す: function () { try { localStorage.removeItem(頭 + '鍵'); localStorage.removeItem(頭 + '鍵の出どころ'); } catch (e) { } 合図を出す('鍵が変わった', {}, '土台'); 見本の印(); },
      // 見本: 見本の宿が口を預けていて、鍵がないか「見本で試す」が入っているとき
      // 12-21 ケンジ「オフラインのとき石ころや見本の画面になるのは嫌」: 本物の宿（Cloudflare）では、鍵がなくても勝手に見本にしない。
      //   見本になるのは「見本で試す」を入れたときと、github.io などの見本の家だけ。鍵がないときは上に 🔌 の札を出す（見本の印）
      見本か: function () { return !!預かり.見本 && (しまう読む('見本', false) === true || (!読む().鍵 && !本物の家())); },
      見本にする: function (b) { しまう書く('見本', !!b); 合図を出す('見本が変わった', { 見本: !!b }, '土台'); },
      見本の入切: function () { return しまう読む('見本', false) === true; },
      _読む: 読む // 口だけが使う
    };
  })();

  // ---------------- 送り箱（v34）: たくさんの写真などを 宿へ1つずつ送る待ち列。端末の IndexedDB に置くので、閉じても次に開いた時に続きから。
  //   失敗した分は 5秒・20秒・1分・3分・5分 おいて送り直し（6回でだめ）。送り終えた物の鍵は覚えて、同じ物は二重に入れない
  var 送り箱 = (function () {
    var 箱名 = '宿の送り箱', DB = null, 手元 = [], 動き = false, 針 = 0, 組の手 = {}, 間 = [5, 20, 60, 180, 300, 300];
    // v50（12-22 夜 チャットの手紙もここ1つで送り直す）: 品に 手（塊が置いた送り方の名）があれば、宿の道ではなく その手の する(データ) で送る。
    //   手は 塊が開くたびに置き直す（閉じても箱に残った品は、次に開いて手が置かれたら続きから）。品ごとの 間（秒の並び）・期限（ms）・先（大きいほど先）も持てる。
    //   する が e.送り直さない のまちがいを投げたら、すぐ だめ。届いた(データ, 返事) と だめ(データ, わけ, 最後か, 次の秒) は品ごとに すぐ呼ぶ
    var 手たち = {};
    function 開く() {
      if (DB) return DB;
      DB = new Promise(function (ok, ng) {
        try { var r = indexedDB.open(箱名, 1); r.onupgradeneeded = function () { r.result.createObjectStore('品', { keyPath: 'id' }); }; r.onsuccess = function () { ok(r.result); }; r.onerror = function () { ng(r.error); }; } catch (e) { ng(e); }
      }).catch(function () { return null; }); // 使えない端末は 手元（この窓の間だけ）
      return DB;
    }
    function 全部() { return 開く().then(function (db) { if (!db) return 手元.slice(); return new Promise(function (ok) { var q = db.transaction('品').objectStore('品').getAll(); q.onsuccess = function () { ok(q.result || []); }; q.onerror = function () { ok([]); }; }); }); }
    function 置く(x) { return 開く().then(function (db) { if (!db) { 手元 = 手元.filter(function (y) { return y.id !== x.id; }).concat([x]); return; } return new Promise(function (ok) { var t = db.transaction('品', 'readwrite'); t.objectStore('品').put(x); t.oncomplete = ok; t.onerror = ok; }); }); }
    function 除く(id) { return 開く().then(function (db) { if (!db) { 手元 = 手元.filter(function (y) { return y.id !== id; }); return; } return new Promise(function (ok) { var t = db.transaction('品', 'readwrite'); t.objectStore('品').delete(id); t.oncomplete = ok; t.onerror = ok; }); }); }
    function 済みの鍵() { var a = しまう読む('送り箱/済み', []); return Array.isArray(a) ? a : []; }
    function 済みに(鍵) { if (!鍵) return; var a = 済みの鍵(); a.push(鍵); しまう書く('送り箱/済み', a.slice(-3000)); }
    function 組の様子(組, 列) { var m = 列.filter(function (x) { return x.組 === 組; }); return m; }
    function 知らせる(組, 様) { var h = 組の手[組]; if (h && h.進み) try { h.進み(様); } catch (e) { } }
    function 回す() {
      if (動き) return; 動き = true; clearTimeout(針);
      全部().then(function (列) {
        var 今 = Date.now(), 待ち = 列.filter(function (x) { return x.状 === '待ち' && (!x.手 || 手たち[x.手]); }).sort(function (a, b) { return (b.先 || 0) - (a.先 || 0) || a.時 - b.時; });
        var x = 待ち.filter(function (y) { return (y.次 || 0) <= 今; })[0];
        if (!x) { 動き = false; var 近 = 待ち.reduce(function (m, y) { return Math.min(m, y.次 || 今); }, Infinity); if (近 < Infinity) 針 = setTimeout(回す, Math.max(1000, 近 - 今)); return; }
        var 道 = 道の札[x.道名], 手 = x.手 ? 手たち[x.手] : null;
        if (!道 && !手) { x.状 = 'だめ'; x.わけ = '道がもうない'; return 置く(x).then(終える); }
        var 呼ぶ = 手 ? Promise.resolve().then(function () { return 手.する(x.データ, x); }) : 口を呼ぶ(道.塊, 道.すること, x.データ, { ms: 120000, 道名: 道.名, AI: 道.AI });
        return 呼ぶ.then(function (r) {
          if (!手 && (!r || r.無 || r.済 === false)) throw r || { わけ: '返事が空' };
          x.状 = '済'; x.返事 = 手 ? null : r; 済みに(x.鍵); if (手 && 手.届いた) try { 手.届いた(x.データ, r); } catch (e) { }
          return 置く(x);
        }, function (e) {
          var 並び = Array.isArray(x.間) && x.間.length ? x.間 : 間, 期限 = x.期限 ? x.時 + x.期限 : 0;
          x.試し = (x.試し || 0) + 1; x.わけ = String(e && (e.わけ || e.message) || e || '').slice(0, 160);
          var 最後 = !!(e && e.送り直さない) || (期限 ? Date.now() >= 期限 : x.試し >= 並び.length);
          var 秒 = 並び[Math.min(x.試し - 1, 並び.length - 1)];
          if (最後) x.状 = 'だめ'; else x.次 = Date.now() + 秒 * 1000;
          if (手 && 手.だめ) try { 手.だめ(x.データ, x.わけ, 最後, 秒, x.試し, e); } catch (e2) { }
          return 置く(x);
        }).then(終える);
        function 終える() {
          return 全部().then(function (列2) {
            var m = 組の様子(x.組, 列2), 済 = m.filter(function (y) { return y.状 === '済'; }), だめ = m.filter(function (y) { return y.状 === 'だめ'; }), 残り = m.length - 済.length - だめ.length;
            var 様 = { 組: x.組, 全: m.length, 済: 済.length, だめ: だめ.map(function (y) { return { 鍵: y.鍵, 名: y.名, わけ: y.わけ }; }), 送り直し中: m.filter(function (y) { return y.状 === '待ち' && y.試し; }).length, 終わり: !残り, 今の: { 鍵: x.鍵, 名: x.名, 状: x.状, 返事: x.返事, わけ: x.わけ } };
            知らせる(x.組, 様);
            if (!残り) {
              var h = 組の手[x.組]; delete 組の手[x.組];
              if (x.手) { /* 手の品は 届いた・だめ で塊が自分で知らせる */ }
              else if (h && h.済んだ) try { h.済んだ(様); } catch (e) { }
              else 知らせを出す((h && h.題 || x.題 || '📤') + ' ' + 様.済 + '/' + 様.全 + ' 送ったよ' + (様.だめ.length ? '（送れなかった ' + 様.だめ.length + '）' : ''));
              return Promise.all(m.map(function (y) { return 除く(y.id); }));
            }
          }).then(function () { 動き = false; 回す(); }, function () { 動き = false; 針 = setTimeout(回す, 5000); });
        }
      }).catch(function () { 動き = false; 針 = setTimeout(回す, 5000); });
    }
    // 入れる(塊名, 道, [{データ, 鍵, 名}], {題, 進み(様), 済んだ(様)}) → { 組, 入れた, 重なり }
    function 入れる(塊名, 道, 品々, o) {
      o = o || {}; 道を確かめる(塊名, 道);
      var 組 = 'g' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), 済み = 済みの鍵(), 時 = Date.now();
      return 全部().then(function (列) {
        var 待ちの鍵 = {}; 列.forEach(function (y) { if (y.状 === '待ち' && y.鍵) 待ちの鍵[y.鍵] = 1; });
        var 入れ = [], 重なり = 0;
        品々.forEach(function (q, i) { if (q.鍵 && (済み.indexOf(q.鍵) >= 0 || 待ちの鍵[q.鍵])) { 重なり++; return; } if (q.鍵) 待ちの鍵[q.鍵] = 1; 入れ.push(Object.assign({ 手: q.手 ? 塊名 + '/' + String(q.手) : '', 間: Array.isArray(q.間) ? q.間.slice(0, 20) : null, 期限: +q.期限 || 0, 先: +q.先 || 0, 次: +q.次 || 0, 試し: +q.試し || 0 }, { id: 組 + '-' + i, 組: 組, 塊: 塊名, 道名: 道.名, データ: q.データ, 鍵: q.鍵 || '', 名: String(q.名 || ''), 題: o.題 || '', 時: 時 + i, 状: '待ち', 試し: +q.試し || 0 })); });
        if (入れ.length) 組の手[組] = o;
        return Promise.all(入れ.map(置く)).then(function () { 回す(); return { 組: 組, 入れた: 入れ.length, 重なり: 重なり }; });
      });
    }
    // 開いた時: 前の窓で送り残した分があれば続きから
    setTimeout(function () { 全部().then(function (列) { var n = 列.filter(function (x) { return x.状 === '待ち' && !組の手[x.組]; }).length; if (n) { 知らせを出す('📤 前に送り残した ' + n + ' 件を続けて送るね'); 今すぐ(); } else if (列.length) 回す(); }); }, 4000);
    window.addEventListener('online', function () { 今すぐ(); }); // 12-22: 電波がもどったら、次の番（長いと30分）を待たずにすぐ送る
    // v38: 様子（待ち・だめの数）と、今すぐ回す（つながりの つなぎ直す から。待ちの次を今にする）
    function 様子() { return 全部().then(function (列) { return { 待ち: 列.filter(function (x) { return x.状 === '待ち'; }).length, だめ: 列.filter(function (x) { return x.状 === 'だめ'; }).length }; }); }
    function 今すぐ() { return 全部().then(function (列) { return Promise.all(列.filter(function (x) { return x.状 === '待ち'; }).map(function (x) { x.次 = 0; return 置く(x); })); }).then(function () { 回す(); }); }
    function 手を置く(手名, h) { if (!手名 || !h || typeof h.する !== 'function') return; 手たち[手名] = h; clearTimeout(針); setTimeout(回す, 300); }
    return { 入れる: 入れる, 様子: 様子, 今すぐ: 今すぐ, 手を置く: 手を置く };
  })();

  // ---------------- 時計（v50 12-22 夜）: 塊ごとに setInterval を持たず、ここの1つの時計で回す。隠れている間は止める（o.隠れても で回す）。
  //   道具.画面.毎(ms, fn, {隠れても}) → { 今すぐ(), やめる() }。fn は前の分が終わるまで重ねない（Promise を返せば待つ）
  // ---------------- 宿の休み（v72 12-23 けんじ「スマホのバッテリー消費が急激に上がった」）: 小窓のアプリは、小窓を閉じている間も宿を1日じゅう動かしたまま持っている。
  //   その間も 宿は4秒に1回くらい門へ聞きに行っていて、電波と頭が休めなかった。何も出していない間は「画面が隠れている」ことにして、みんなの見張りを まとめて止める。
  //   ときどき（はじめの10分は1分おき、あとは3分おき）7秒だけ起きて、返事やお知らせを まとめて見る。開けば その場で起きる。
  //   返事を待っている間・声や録音の間・通話の間は 休まない（用事。塊は 道具.小窓.用事(fn) で足せる）
  var 宿の休み = (function () {
    var 元 = null, 元2 = null, 休み中 = false, 閉じた時 = 0, 針 = null, 用事たち = [], 出ていない = null;
    try { 元 = Object.getOwnPropertyDescriptor(Document.prototype, 'hidden').get; 元2 = Object.getOwnPropertyDescriptor(Document.prototype, 'visibilityState').get;
      Object.defineProperty(document, 'hidden', { configurable: true, get: function () { return 休み中 || 元.call(document); } });
      Object.defineProperty(document, 'visibilityState', { configurable: true, get: function () { return 休み中 ? 'hidden' : 元2.call(document); } }); } catch (e) { 元 = null; }
    function 替える(b) { if (休み中 === b) return; 休み中 = b; if (元.call(document)) return; try { document.dispatchEvent(new Event('visibilitychange')); } catch (e) { 記録('宿の休み', e, '土台'); } }
    function 用がある() { return Object.keys(起こし手).length > 0 || !!マイクの口.持ち主() || 声の口.鳴っているか() || 用事たち.some(function (f) { try { return !!f(); } catch (e) { return false; } }); }
    function 次(ms) { clearTimeout(針); 針 = setTimeout(回す, ms); }
    function 回す() {
      if (!出ていない || !出ていない()) { 起きる(); return; }
      if (用がある()) { 替える(false); return 次(10000); }
      if (休み中) { 替える(false); return 次(7000); } // 7秒だけ起きて、まとめて見る
      替える(true); 次(Date.now() - 閉じた時 < 10 * 60e3 ? 53000 : 173000);
    }
    function 起きる() { clearTimeout(針); 針 = null; if (元) 替える(false); }
    // v126（12-26 けんじ「ランタンを閉じると会話も止まっちゃう。送った言葉も返答が来ない」）: 新しい版が出ると index.html がその場で読み直す（3分ごとと、さわった時 = 灯で閉じた時 にも見る）。話している最中・録音中・返事待ちの時も読み直していて、会話も返事も消えていた。
    //   手が離せない間（マイクを使っている・声が鳴っている・用事）は 読み直しを待ってもらう。空いたら 次に見た時に読み直す
    window.宿の手が離せない = function () { return !!マイクの口.持ち主() || 声の口.鳴っているか() || 用事たち.some(function (f) { try { return !!f(); } catch (e) { return false; } }); };
    return {
      用事: function (f) { if (typeof f === 'function') 用事たち.push(f); },
      // 小窓の橋から: 何も出ていない（閉じた）→ 20秒たったら休む。出ていないか() が false になったら起きる
      閉じた: function (出ていないか) { setTimeout(function () { try { if (出ていないか()) マイクの口.離す(); } catch (e) { } }, 1200); if (!元) return; 出ていない = 出ていないか; if (針) return; 閉じた時 = Date.now(); 次(20000); },
      起きる: 起きる, 中か: function () { return 休み中; }, 閉じ中か: function () { return !!針; } // 小窓を閉じている（休みと7秒起きるのをくり返している）
    };
  })();
  // さわってから何ミリ秒か（v105）: 開いたまま置いてある画面は、見回りの間をのばす
  var さわった時 = Date.now(); ['pointerdown', 'keydown', 'wheel', 'touchmove'].forEach(function (e) { window.addEventListener(e, function () { さわった時 = Date.now(); }, { capture: true, passive: true }); });
  function さわってから() { return Date.now() - さわった時; }
  var 時計 = (function () {
    var 仕事 = [], 針 = null;
    function 回す() {
      var 今 = Date.now(), 隠れ = document.hidden;
      仕事.forEach(function (j) {
        if (j.中 || (隠れ && !j.隠れても)) return;
        var 間 = typeof j.ms === 'function' ? j.ms() : j.ms; if (今 - j.前 < 間) return;
        j.前 = 今; j.中 = true;
        var p; try { p = j.fn(); } catch (e) { 記録('時計', e, j.塊); }
        if (p && typeof p.then === 'function') p.then(function () { j.中 = false; }, function () { j.中 = false; }); else j.中 = false;
      });
    }
    function 足す(塊名, ms, fn, o) {
      var j = { 塊: 塊名, ms: ms, fn: fn, 前: 0, 中: false, 隠れても: !!(o && o.隠れても) }; 仕事.push(j);
      if (!針) { 針 = setInterval(回す, 1000); document.addEventListener('visibilitychange', function () { if (!document.hidden) 回す(); }); }
      return { 今すぐ: function () { j.前 = 0; 回す(); }, やめる: function () { 仕事 = 仕事.filter(function (x) { return x !== j; }); } };
    }
    return { 足す: 足す };
  })();

  // ---------------- 揃え（v36・v57）: 入口（小窓・パソコン・スマホのブラウザ）をまたいで同じにしたい決め（装い・メニューなど）。
  //   端末には 揃え = { 塊/鍵: {値, 時} } を置き、門の倉の共 '揃え' と鍵ごとに 時 の新しい方で合わせる（開いた時・戻った時・3分ごと・書いた2秒あと）
  //   v57: 大きい決め（別の棚）は、門でも1つずつ別の行に置く（'揃え' の行は全部で5万字まで。混ざらないので、ほかの決めと同時に書いても消えない）。
  //        同じ端末に窓が2つあっても（小窓の浮く窓と まるごとの宿）、しまう前に もう片方の新しい分を取りこむ。門を読めたかは 様子() で分かる
  var 揃え = (function () {
    var 別の棚 = ['人柄/書きかえ', 'キャラクタープレビュー/下書き', 'お出かけ/帳', 'メニュー/ひとつ', 'メニュー/グループ', 'メニュー/左の板', 'メニュー/控え-スマホ', 'メニュー/控え-パソコン', 'メニュー/控え-スマホのブラウザ', '帽子の会議/記録', '裏の掲示板/帳', '裏の掲示板/考え', '裏の掲示板/ノーツ', '裏の掲示板/帳2', '過去問/記録', '発信/漫画の型', '漫画の部屋/絵の札', '作業場/チラシの型', '作業場/棚の印', '副業の作業場/帳']; // v65: 円卓の会議の記録（門が1回に読むのは20こまで。揃え も1つに数える）
    var 地 = 読み出す(), 針 = 0, 中 = false, 聞き = [], 休み = 0, あとで = false, 読めた = 0, 読めた時 = [], 待たせ中 = false, 合わせた時 = 0, 知らせの針 = 0;
    function 読み出す() { var x = しまう読む('揃え', {}); return x && typeof x === 'object' ? x : {}; }
    function 別か(k) { return 別の棚.indexOf(k) >= 0; }
    // もう片方の窓がしまった新しい分を取りこむ → 変わった鍵
    function 取りこむ() {
      var x = 読み出す(), 変 = [];
      Object.keys(x).forEach(function (k) { if (x[k] && typeof x[k] === 'object' && (!地[k] || (+x[k].時 || 0) > (+地[k].時 || 0))) { 地[k] = x[k]; 変.push(k); } });
      return 変;
    }
    function 置く(書いた) { // しまう前に取りこむ。もう片方の窓が変えた分は、すぐあとで塊に伝える（いま書いた鍵は伝えない）
      var 変 = 取りこむ().filter(function (k) { return k !== 書いた; }); しまう書く('揃え', 地);
      if (変.length) setTimeout(function () { 伝える(変); }, 0);
    }
    function 伝える(変わった) {
      if (変わった.length) 聞き.forEach(function (h) { var 自 = 変わった.filter(function (k) { return k.indexOf(h.塊 + '/') === 0; }).map(function (k) { return k.slice(h.塊.length + 1); }); if (自.length) try { h.fn(自); } catch (e) { 記録('揃え', e, h.塊); } });
    }
    function 門へ(d) {
      if (!倉を使う(鍵の口._読む())) return Promise.reject(new Error('門がない'));
      return 門の帳を呼ぶ(d, '揃え');
    }
    function 合わせる(出す) {
      var 出したい = 出す === true || !!針; clearTimeout(針); 針 = 0; 待たせ中 = false; // 待たせていた分があれば、ここで止めても忘れない
      if (中) { あとで = あとで || 出したい; return; }
      if (Date.now() < 休み) { if (出したい && 休み - Date.now() < 6e5) 針 = setTimeout(function () { 合わせる(true); }, 休み - Date.now() + 500); return; }
      中 = true; var 始め = Date.now();
      門へ({ 共: { 読む: ['揃え'].concat(別の棚.map(function (k) { return '揃え:' + k; })) } }).then(function (r) {
        if (!r || !r.値 || typeof r.値 !== 'object') throw new Error('門の答えの形がちがう'); // 読めていないのに「門は空」と思って上書きしない
        var g = r.値.揃え && r.値.揃え.値; if (!g || typeof g !== 'object') g = {};
        var 門の = {}; Object.keys(g).forEach(function (k) { if (!別か(k)) 門の[k] = g[k]; });
        別の棚.forEach(function (k) { var x = r.値['揃え:' + k]; if (x && x.値) 門の[k] = x; });
        var 変わった = 取りこむ(), 書く = {}, 上へ = false;
        // 前は1枚の紙に いっしょに入っていた物を、別の棚へ移す（新しい方だけ。紙の分は そのまま残る）
        別の棚.forEach(function (k) { var y = g[k], x = 門の[k]; if (!y || typeof y !== 'object' || x && (+x.時 || 0) >= (+y.時 || 0) || 地[k] && (+地[k].時 || 0) >= (+y.時 || 0)) return; 地[k] = { 値: y.値, 時: +y.時 || 0 }; if (変わった.indexOf(k) < 0) 変わった.push(k); });
        Object.keys(門の).forEach(function (k) { var x = 門の[k]; if (!x || typeof x !== 'object') return; var y = 地[k]; if (!y || (+x.時 || 0) > (+y.時 || 0)) { 地[k] = { 値: x.値, 時: +x.時 || 0 }; if (変わった.indexOf(k) < 0) 変わった.push(k); } });
        Object.keys(地).forEach(function (k) { var x = 門の[k]; if (x && (+地[k].時 || 0) <= (+x.時 || 0)) return; if (別か(k)) 書く['揃え:' + k] = { 値: 地[k].値, 時: +地[k].時 || 1 }; else 上へ = true; });
        if (変わった.length) { 置く(); 伝える(変わった); }
        if (!読めた) { 読めた = Date.now(); 読めた時.splice(0).forEach(function (fn) { try { fn(); } catch (e) { 記録('揃え', e); } }); }
        if (上へ) { var 小 = {}; Object.keys(地).forEach(function (k) { if (!別か(k)) 小[k] = 地[k]; }); if (Object.keys(小).length) 書く.揃え = { 値: 小, 時: Date.now() }; }
        if (Object.keys(書く).length) return 門へ({ 共: { 書く: 書く, 読む: [] } });
      }).then(function () { 合わせた時 = 始め; 終わる(); }, function (e) { if (/門がない/.test(String(e && e.message))) 休み = Date.now() + 864e5; else 休み = Date.now() + 30000; 終わる(); });
    }
    function 終わる() { 中 = false; if (あとで) { あとで = false; if (!針) 針 = setTimeout(function () { 合わせる(true); }, 2000); } }
    setTimeout(function () { 合わせる(); }, 1200);
    // v55（12-22 ケンジ「設定で替えたら小窓もその場で」）: 小窓がさわられた時・画面がついた時・しまう／出す時に、待たずに見に行く口（8秒に1回まで）
    var 前に見た = 0; if (window.YadoKomado) window.__ykSync = function () { if (Date.now() - 前に見た < 8000) return false; 前に見た = Date.now(); 合わせる(); return true; };
    function 変わったなら() { if (!document.hidden && !宿の休み.閉じ中か() && 線.動いたか('共', 合わせた時)) 合わせる(); } // v105: 線がつながっていて、何も変わっていなければ聞かない
    setInterval(変わったなら, 180000);
    document.addEventListener('visibilitychange', 変わったなら);
    setTimeout(function () { 線.聞く('共', function (k) { if (k && !/^揃え/.test(k)) return; clearTimeout(知らせの針); 知らせの針 = setTimeout(function () { if (!document.hidden && 線.動いたか('共', 合わせた時)) 合わせる(); }, 1200); }); }, 0); // 線 はこの下で作る
    window.addEventListener('storage', function (e) { if (e.key === 頭 + '揃え' && e.newValue) 伝える(取りこむ()); }); // 同じ端末のもう片方の窓が変えた
    return {
      読む: function (塊, k, d) {
        var x = 地[塊 + '/' + k]; if (x) return x.値 === undefined ? d : x.値;
        if (d !== undefined && d !== null) { 地[塊 + '/' + k] = { 値: d, 時: 1 }; 置く(); clearTimeout(針); 針 = setTimeout(function () { 合わせる(true); }, 3000); } // 前の端末だけの値を、いちばん古い時で出す（門にある方が勝つ）
        return d;
      },
      // 待つ = この間に続けて書いた分は1回にまとめて門へ（端末にはすぐしまう）。時は必ず前より後（端末どうしの時計がずれていても、あとの編集が勝つ）
      書く: function (塊, k, v, 待つ) {
        k = 塊 + '/' + k; var もう = 読み出す()[k];
        地[k] = { 値: v, 時: Math.max(Date.now(), (+(地[k] || {}).時 || 0) + 1, (+(もう || {}).時 || 0) + 1) }; 置く(k); clearTimeout(針); 待たせ中 = 待つ > 2000; 針 = setTimeout(function () { 合わせる(true); }, +待つ || 2000); return true;
      },
      聞く: function (塊, fn) { 聞き.push({ 塊: 塊, fn: fn }); },
      様子: function () { return !倉を使う(鍵の口._読む()) ? '門なし' : 読めた ? '読めた' : 'まだ'; },
      読めたら: function (fn) { if (読めた) fn(); else 読めた時.push(fn); },
      聞き直す: function () { 伝える(取りこむ()); 合わせる(); },
      急ぐ: function () { if (待たせ中) 合わせる(true); } // メニューを閉じた時など、まとめて待たせていた分をすぐ門へ
    };
  })();

  // ---------------- 本人確認（v37）: 宿の門は Cloudflare Access の後ろ。印（セッション）が切れると、門の道は Access の入口へ回されて
  //   画面からは「つながらない」としか見えない。/_key を回さずに聞いて、回されたら切れていると分かる。帯を押すと開き直して本人確認へ
  var 本人確認 = { 見た: 0, 切れ: false, 帯: null };
  function 本人確認を見る() {
    if (Date.now() - 本人確認.見た < 15000) return Promise.resolve(本人確認.切れ);
    本人確認.見た = Date.now();
    return fetch('/_key', { credentials: 'same-origin', cache: 'no-store', redirect: 'manual' }).then(function (r) {
      本人確認.切れ = r.type === 'opaqueredirect' || r.status === 401 || r.status === 403 || (r.status >= 300 && r.status < 400);
      つながりを記す('本人確認', 本人確認.切れ ? '切れた' : 'ok');
      if (本人確認.切れ) 本人確認の帯(); return 本人確認.切れ;
    }, function () { return false; }); // 電波が無いだけ
  }
  function 本人確認の帯() {
    if (本人確認.帯 && 本人確認.帯.isConnected) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = '土台-本人確認';
    b.textContent = '🔑 宿の本人確認が切れたよ。ここを押すと開き直して、メールの番号で入り直せるよ（入るまで予定や話は前の分のまま）';
    b.style.cssText = 'position:fixed;left:8px;right:8px;top:8px;z-index:99999;display:block;padding:12px 14px;border:0;border-radius:12px;background:#7a2b12;color:#fff4e0;font:15px/1.5 sans-serif;text-align:left;box-shadow:0 4px 14px #0008;cursor:pointer';
    b.onclick = function () { location.reload(); };
    document.body.appendChild(b); 本人確認.帯 = b;
  }

  // ---------------- 選ぶ板（v112）: 選び（select）・日付・時間 と、確かめ（はい／やめる）・字を1つ聞く板。宿じゅうで ここ1か所
  //   小窓の浮いた窓の中では、端末が別の窓で出す物（選びの一覧・日付や時間の板・confirm / prompt / alert）が開かない（12-22 ケンジ「小窓で時間設定のプルダウンが出ない」）。
  //   小窓では、どの塊の欄を押しても この板を出して、選んだら値を入れて input と change を鳴らす（塊は今までどおり ふつうの欄を使うだけ）。スマホの Chrome とパソコンは 端末の物のまま
  //   v112（12-25 ケンジ「入力欄が打てないとかプルダウン選べないページがある。100の目標の日付指定」）:
  //     ①前の宿から来た塊（100の目標・占い・株・デザイン帳…）は 影の箱（shadow root）の中にいるので、外から見ると押した物が「器」に化けて、板が出なかった → 押した本当の欄（composedPath の先頭）を見る
  //     ②パソコンで日付を打つと、1字ごとに change が鳴って画面が描き直され、欄が消えて続きが打てなかった → 打っている間の change は、欄を出る・Enter まで預かる（どの塊にも効く。見張る(根)）
  var 選ぶ板 = (function () {
    var 小窓 = !!window.YadoKomado, 板 = null, やめた = null;
    var 的 = 'select, input[type=time], input[type=date]';
    function 要(t, c, 親, 字) { var e = document.createElement(t); if (c) e.className = c; if (字 != null) e.textContent = 字; if (親) 親.appendChild(e); return e; }
    function ボ(親, 字, f, 濃) { var b = 要('button', '選板-ボ', 親, 字); b.type = 'button'; if (濃) b.setAttribute('data-今', ''); b.onclick = f; return b; }
    function 本物(e) { var p = e.composedPath ? e.composedPath()[0] : e.target; return p && p.closest ? p : e.target; }
    function 欄は(e) { var p = 本物(e); return p && p.closest ? p.closest(的) : null; }
    function 使えない(x) { return !x || x.disabled || x.readOnly || x.multiple || (x.tagName === 'SELECT' && x.size > 1); }
    function 閉じる() { if (!板) return false; var f = やめた; やめた = null; 板.remove(); 板 = null; document.removeEventListener('keydown', 鍵, true); if (f) f(); return true; }
    function 鍵(e) { if (e.key === 'Escape' && 板) { e.preventDefault(); e.stopPropagation(); 閉じる(); } }
    function 出す(題, 種) {
      閉じる(); var a = document.activeElement; while (a && a.shadowRoot && a.shadowRoot.activeElement) a = a.shadowRoot.activeElement; if (a && a !== document.body && a.blur) a.blur(); // 出ているキーボードをしまう
      板 = 要('div', '土台-選ぶ板'); 板.setAttribute('data-種', 種); 板.setAttribute('data-払いなし', '');
      var 箱 = 要('div', '選板-箱', 板), 頭 = 要('div', '選板-頭', 箱, 題 || ' '); 箱.setAttribute('role', 'dialog'); 箱.setAttribute('aria-label', 題 || '選ぶ'); 頭.id = '選板-題';
      板.addEventListener('click', function (e) { if (枠の外を押したか(e, 板)) 閉じる(); });
      document.addEventListener('keydown', 鍵, true); document.body.appendChild(板); return 箱;
    }
    function 題は(x) { var l = x.labels && x.labels[0], t = x.getAttribute('aria-label') || ''; if (!t && l) t = [].map.call(l.childNodes, function (n) { return n.contains && n.contains(x) ? '' : n.nodeType === 3 || /^(SPAN|B)$/.test(n.nodeName) ? n.textContent : ''; }).join(' '); return t.replace(/\s+/g, ' ').trim().slice(0, 40); }
    function 鳴らす(el) { el.dispatchEvent(new Event('input', { bubbles: true, composed: true })); el.dispatchEvent(new Event('change', { bubbles: true })); }
    function 二(n) { return ('0' + n).slice(-2); }
    function 開く(x) { if (x.tagName === 'SELECT') 一覧を開く(x); else if (x.type === 'time') 時を開く(x); else 日を開く(x); }
    function 一覧を開く(sel) {
      var 箱 = 出す(題は(sel) || '選んでね', '一覧'), 列 = 要('div', '選板-列', 箱), 今の = null, 組 = null;
      [].forEach.call(sel.options, function (o, i) {
        if (o.hidden) return;
        var g = o.parentNode && o.parentNode.tagName === 'OPTGROUP' ? o.parentNode : null; if (g !== 組) { 組 = g; if (g) 要('div', '選板-組', 列, g.label); }
        var b = ボ(列, o.textContent, function () { sel.selectedIndex = i; 閉じる(); 鳴らす(sel); }, i === sel.selectedIndex); b.disabled = o.disabled || !!(g && g.disabled); if (i === sel.selectedIndex) 今の = b;
      });
      if (今の) 今の.scrollIntoView({ block: 'center' });
    }
    function 足もと(箱, el, 右) {
      var 下 = 要('div', '選板-下', 箱);
      if (!el.required) ボ(下, '消す', function () { el.value = ''; 閉じる(); 鳴らす(el); }); else 要('span', '', 下);
      右(下);
    }
    function 時を開く(el) {
      var m = /^(\d{1,2}):(\d{2})/.exec(el.value || ''), 時 = m ? +m[1] : 9, 分 = m ? +m[2] : 0, 箱 = 出す(題は(el) || '時間', '時'), 見 = 要('div', '選板-見', 箱), 列々 = 要('div', '選板-時分', 箱);
      function 見せ() { 見.textContent = 二(時) + ':' + 二(分); }
      function 列(数々, 今, f) {
        var c = 要('div', '選板-数', 列々), 印 = null;
        数々.forEach(function (n) { var b = ボ(c, 二(n), function () { if (印) 印.removeAttribute('data-今'); 印 = b; b.setAttribute('data-今', ''); f(n); 見せ(); }, n === 今); if (n === 今) 印 = b; });
        if (印) c.scrollTop = 印.offsetTop - c.offsetTop - c.clientHeight / 2 + 20;
      }
      var 分々 = []; for (var i = 0; i < 60; i += 5) 分々.push(i); if (分々.indexOf(分) < 0) { 分々.push(分); 分々.sort(function (a, b) { return a - b; }); }
      列(Array.from({ length: 24 }, function (_, i) { return i; }), 時, function (n) { 時 = n; }); 列(分々, 分, function (n) { 分 = n; }); 見せ();
      足もと(箱, el, function (下) { ボ(下, 'これにする', function () { el.value = 二(時) + ':' + 二(分); 閉じる(); 鳴らす(el); }, true); });
    }
    // 日: 月の表。まん中の「◯年◯月」を押すと 年 → 月 と選べる（生年月日のような遠い日も3回で行ける）
    function 日を開く(el) {
      var 今日 = new Date(), 今日字 = 今日.getFullYear() + '-' + 二(今日.getMonth() + 1) + '-' + 二(今日.getDate()), 限 = /^(\d{4})-(\d{2})-(\d{2})$/, 下限 = 限.test(el.min) ? el.min : '', 上限 = 限.test(el.max) ? el.max : '';
      var v = 限.exec(el.value || '') || 限.exec(下限 && 今日字 < 下限 ? 下限 : 上限 && 今日字 > 上限 ? 上限 : 今日字), 年 = +v[1], 月 = +v[2] - 1, 面 = '日';
      var 箱 = 出す(題は(el) || '日付', '日'), 頭 = 要('div', '選板-月', 箱), 前 = ボ(頭, '‹', function () { ずらす(-1); }), 題 = ボ(頭, '', function () { 面 = 面 === '日' ? '年' : '日'; 描く(); }), 次 = ボ(頭, '›', function () { ずらす(1); }), 表 = 要('div', '選板-表', 箱);
      前.setAttribute('aria-label', '前の月'); 次.setAttribute('aria-label', '次の月');
      function ずらす(n) { var d = new Date(年, 月 + n, 1); d.setFullYear(年 + Math.floor((月 + n) / 12)); 年 = d.getFullYear(); 月 = d.getMonth(); 描く(); }
      function 描く() {
        表.textContent = ''; 表.setAttribute('data-面', 面); 前.style.visibility = 次.style.visibility = 面 === '日' ? '' : 'hidden';
        題.textContent = 面 === '年' ? '何年？' : 面 === '月' ? 年 + '年の 何月？' : 年 + '年' + (月 + 1) + '月 ▾';
        if (面 === '年') {
          var 頭年 = Math.min(年, 下限 ? +下限.slice(0, 4) : 今日.getFullYear() - 100), 尾年 = Math.max(年, Math.min(上限 ? +上限.slice(0, 4) : 9999, 今日.getFullYear() + 50)), 印 = null;
          for (var y = 頭年; y <= 尾年; y++) (function (y) { var b = ボ(表, y + '年', function () { 年 = y; 面 = '月'; 描く(); }, y === 年); if (y === 年) 印 = b; })(y);
          if (印) 表.scrollTop = 印.offsetTop - 表.offsetTop - 表.clientHeight / 2 + 20; return;
        }
        if (面 === '月') { for (var k = 0; k < 12; k++) (function (k) { ボ(表, (k + 1) + '月', function () { 月 = k; 面 = '日'; 描く(); }, k === 月); })(k); return; }
        '日月火水木金土'.split('').forEach(function (w, i) { var d = 要('div', '選板-曜', 表, w); d.setAttribute('data-曜', i); });
        var 初 = new Date(年, 月, 1).getDay(), 日数 = new Date(年, 月 + 1, 0).getDate();
        for (var i = 0; i < 初; i++) 要('div', '', 表);
        for (var d = 1; d <= 日数; d++) (function (d) {
          var k = 年 + '-' + 二(月 + 1) + '-' + 二(d), b = ボ(表, String(d), function () { el.value = k; 閉じる(); 鳴らす(el); }, k === el.value);
          b.disabled = !!((下限 && k < 下限) || (上限 && k > 上限)); if (k === 今日字) b.setAttribute('data-今日', '');
        })(d);
      }
      描く();
      足もと(箱, el, function (下) { ボ(下, '今日', function () { 年 = 今日.getFullYear(); 月 = 今日.getMonth(); 面 = '日'; 描く(); }); });
    }
    // 確かめ・字を聞く・知らせ: 小窓では この板、ほかは今までどおり端末の物（confirm / prompt / alert）
    function 確かめる(文, はい) {
      if (!小窓) { var r = window.confirm(文); if (r && はい) はい(); return Promise.resolve(r); }
      return new Promise(function (ok) {
        var 箱 = 出す('確かめ', '聞く'); 要('div', '選板-文', 箱, 文); var 下 = 要('div', '選板-下', 箱); やめた = function () { ok(false); };
        ボ(下, 'やめる', 閉じる); ボ(下, 'はい', function () { やめた = null; 閉じる(); if (はい) はい(); ok(true); }, true);
      });
    }
    function 字を聞く(文, 値, 決めた) {
      if (!小窓) { var r = window.prompt(文, 値); if (r != null && 決めた) 決めた(r); return; }
      var 箱 = 出す(文, '聞く'), 欄 = 要('input', '選板-欄', 箱), 下 = 要('div', '選板-下', 箱); 欄.type = 'text'; 欄.value = 値 || ''; 欄.enterKeyHint = 'done'; 欄.setAttribute('aria-label', 文);
      function 決める() { var x = 欄.value; 閉じる(); if (決めた) 決めた(x); }
      欄.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); 決める(); } });
      ボ(下, 'やめる', 閉じる); ボ(下, 'これにする', 決める, true); 欄.focus(); 欄.select();
    }
    function 知らせる(文) {
      if (!小窓) { window.alert(文); return; }
      var 箱 = 出す('お知らせ', '聞く'); 要('div', '選板-文', 箱, 文); var 下 = 要('div', '選板-下', 箱); 要('span', '', 下); ボ(下, 'わかった', 閉じる, true);
    }
    if (小窓) {
      var 止めて開く = function (e) { var x = 欄は(e); if (使えない(x)) return; e.preventDefault(); e.stopPropagation(); if (e.type !== 'mousedown') 開く(x); }, 触 = null;
      document.addEventListener('mousedown', 止めて開く, true);
      document.addEventListener('touchstart', function (e) { var x = 欄は(e), t = e.touches[0]; 触 = x && t ? { x: x, 横: t.clientX, 縦: t.clientY } : null; }, { capture: true, passive: true });
      document.addEventListener('touchend', function (e) {
        var x = 欄は(e), t = e.changedTouches && e.changedTouches[0], 前 = 触; 触 = null;
        if (使えない(x) || !前 || 前.x !== x || !t || Math.abs(t.clientX - 前.横) > 12 || Math.abs(t.clientY - 前.縦) > 12) return; // 払った時は開かない
        e.preventDefault(); 開く(x);
      }, { capture: true, passive: false });
      document.addEventListener('click', 止めて開く, true);
      document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && 欄は(e)) 止めて開く(e); }, true);
    }
    // 打っている途中の日付と時間: 1字ごとの change を預かり、欄を出る・Enter・ページを離れる時に1回だけ渡す。暦から選んだ時は すぐ渡す（今までどおり）
    function 見張る(根) {
      var 打 = null, 待 = null, 押し中 = false, 次で = false;
      function 日か(e) { var t = 本物(e); return t && t.tagName === 'INPUT' && (t.type === 'date' || t.type === 'time') ? t : null; }
      function 渡す() { var t = 待; 待 = null; 打 = null; 次で = false; if (t) t.dispatchEvent(new Event('change', { bubbles: true })); }
      根.addEventListener('focusin', function (e) { var t = 日か(e); if (t && t.type === 'date' && !t.max) t.max = '9999-12-31'; }, true); // 年を4けた打ったら月へ進む（上限が無いと Chrome は6けた待つ）
      根.addEventListener('keydown', function (e) { var t = 日か(e); if (!t || e.key === 'Tab') return; if (e.key === 'Enter') { if (待 === t) 渡す(); } else if (!e.ctrlKey && !e.metaKey && !e.altKey) 打 = t; }, true);
      根.addEventListener('pointerdown', function (e) { if (日か(e)) 打 = null; }, true);
      根.addEventListener('change', function (e) { var t = 日か(e); if (!t || !e.isTrusted) return; if (打 !== t) { if (待 === t) 待 = null; return; } 待 = t; e.stopImmediatePropagation(); }, true);
      根.addEventListener('focusout', function (e) { var t = 日か(e); if (!t) return; 打 = null; if (待 !== t) return; if (押し中) 次で = true; else 渡す(); }, true);
      // ほかの所を押して欄を出た時は、その「押した」が届く直前に渡す（先に描き直すと、押したボタンが消えて効かない）
      window.addEventListener('pointerdown', function () { 押し中 = true; }, true);
      ['pointerup', 'pointercancel'].forEach(function (n) { window.addEventListener(n, function () { 押し中 = false; if (次で) setTimeout(function () { if (次で) 渡す(); }, 60); }, true); });
      window.addEventListener('click', function () { if (次で) 渡す(); }, true);
      window.addEventListener('pagehide', function () { if (待) 渡す(); });
    }
    // 欄を直して、そのまま次の欄を押した時: 前の欄の change で画面が描き直されると、いま押した欄が消えて、打てない・一覧がすぐ閉じる（100の目標の数・株の下げの理由）。
    //   押した欄が消えていたら、描き直されてできた同じ欄を見つけて、そこへ入り直す（選びは一覧も開き直す）
    function 欄たち(根) { return [].slice.call(根.querySelectorAll('input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=file]), textarea, select')); }
    function 札は(x) { return [x.tagName, x.type, x.getAttribute('data-f'), x.getAttribute('data-kmh'), x.getAttribute('aria-label'), x.name, x.placeholder].join('|'); }
    var 押した欄 = null, 下げている = false; window.addEventListener('mouseup', function () { 下げている = false; }, true);
    window.addEventListener('mousedown', function (e) {
      var x = 本物(e); 押した欄 = null; 下げている = true; if (e.button > 0 || !x || !x.matches || !x.matches('input, textarea, select')) return;
      var 根 = x.getRootNode(), 札 = 札は(x), 同 = 欄たち(根).filter(function (y) { return 札は(y) === 札; }), 私 = 押した欄 = { x: x, 根: 根, 札: 札, 番: 同.indexOf(x) }; if (私.番 < 0) { 押した欄 = null; return; }
      [0, 60, 200, 500].forEach(function (ms) { setTimeout(function () { 拾う(私); }, ms); }); // 描き直しは、その場のことも、返事を待って少しあとのこともある
    }, true);
    window.addEventListener('click', function () { var 私 = 押した欄; if (私) setTimeout(function () { 拾う(私); }, 0); }, true);
    function 拾う(私) {
      if (押した欄 !== 私 || 私.x.isConnected) return; 押した欄 = null; if (私.根.activeElement && 私.根.activeElement !== document.body && 私.根.activeElement.matches('input, textarea, select')) return; // もう別の欄にいる
      var y = 欄たち(私.根).filter(function (z) { return 札は(z) === 私.札; })[私.番]; if (!y || y.disabled) return;
      try { y.focus({ preventScroll: true }); if (/^(text|search|url|tel|password|textarea)$/.test(y.type)) y.setSelectionRange(y.value.length, y.value.length); } catch (e) { }
      if (小窓 || !y.showPicker || !(y.tagName === 'SELECT' || (木札.指か() && /^(date|time)$/.test(y.type)))) return;
      function 開() { try { if (y.isConnected) y.showPicker(); } catch (e) { console.debug('選ぶ板: 一覧を開き直せない ' + e.name); } }
      if (下げている) window.addEventListener('mouseup', function () { setTimeout(開, 30); }, { capture: true, once: true }); else setTimeout(開, 30); // 指やボタンを離したあとに開く（押している間に開くと、離した時に閉じる）
    }
    見張る(document);
    return Object.freeze({ 見張る: 見張る, 閉じる: 閉じる, 開いているか: function () { return !!板; }, 確かめる: 確かめる, 字を聞く: 字を聞く, 知らせる: 知らせる });
  })();

  // ---------------- つながりの帳（v38）: 道・門の帳・揃え・聞きとり・本人確認ごとに、最後に通った時と止まった時とわけを持つ（設定の 🔌 つながり が読む）
  var つながりの帳 = {};
  function つながりを記す(名, 結果) {
    var x = つながりの帳[名] || (つながりの帳[名] = { 名: 名, 回: 0, 続けて: 0 });
    x.回++;
    if (結果 === 'ok') { x.ok = Date.now(); x.続けて = 0; }
    else { x.まちがい = String(結果 || '').slice(0, 200); x.まちがい時 = Date.now(); x.続けて++; }
  }
  // 門の帳（/_kotae）を呼ぶ、ただ1つの所。わけ を添えて、つながりの帳に記す
  // v69（12-23 ケンジ「PCでアプリにしたら、つながりが4つダメ」）: 門まで届かなかった時（Failed to fetch・返事が来る前に線が切れた）は、1.2秒あとに1回だけ もう一度送る。
  //   門の帳（/_kotae）への書きこみは どれも同じ id か鍵で上書きするので、2回届いても増えない。2回目も届かなければ、今までどおり つながらない と記す
  // v105: 話の帳・メーター・手紙は、つながっている 線 の中を通す（門の呼びに数えられない）。線が無い・切れた時は 今までどおり1つずつ門へ（同じ中身を2回送っても増えない物だけが ここを通る）
  //   d.大きい = 答えが1MBをこえる物（書庫の索引をまるごと）。線は縮めずに送り ほかの便も待たせるので、縮めて送られる 門の道で取る
  function 門の帳を呼ぶ(d, 名, 道, 読まれた) {
    var 体 = JSON.stringify(d || {}), 線の道 = 読まれた || (d && d.大きい) ? '' : !道 || 道 === '/_kotae' ? '帳' : 道 === '/_tegami' ? '手紙' : '';
    if (!線の道 || 体.length > 60000) return 門へ1つ送る(体, 名, 道, 読まれた);
    return 線.送る(線の道, 体).then(function (r) {
      if (r.s !== 200) { var w = (r.答 && r.答.わけ) || '', e = new Error('門 ' + r.s + (w ? '（' + String(w).slice(0, 100) + '）' : '')); つながりを記す(名, e.message); throw わけを直す(e); }
      つながりを記す(名, 'ok'); return 答えのわけを直す(r.答);
    }, function () { return 門へ1つ送る(体, 名, 道, 読まれた); }).then(function (j) { 枠を控える(j); return j; });
  }
  // 倉の今日の使った分（話の帳の返事に付いてくる）。倉が止まっている間も つながりの画面に出せるように 端末に控える
  var 枠の控え時 = 0;
  function 枠を控える(j) { var x = j && j.枠; if (!x || x.不明 || Date.now() - 枠の控え時 < 60e3) return; 枠の控え時 = Date.now(); しまう書く('倉の枠', x); }
  function 門へ1つ送る(体, 名, 道, 読まれた) {
    function 送る() { return fetch((道 || '/_kotae') + (読まれた ? '?読=1' : ''), { method: 'POST', credentials: 'same-origin', cache: 'no-store', redirect: 'manual', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, keepalive: 道 === '/_tegami' && 体.length < 18000, body: 体 }); } // v136: 手紙は、出したすぐ後に宿を閉じても 端末が最後まで送る（keepalive は 64KB まで）
    return 送る().catch(function (e) {
      // 送り直すのは門の帳（/_kotae）だけ。絵を描く・発信・調べ物・株は、2回届くと2回動くので送り直さない
      if ((道 && 道 !== '/_kotae') || !/Failed to fetch|NetworkError|Load failed/i.test(String(e && e.message || e)) || (typeof navigator !== 'undefined' && navigator.onLine === false)) throw e;
      var x = つながりの帳[名] || (つながりの帳[名] = { 名: 名, 回: 0, 続けて: 0 }); x.切れて送り直し = (x.切れて送り直し || 0) + 1; x.切れた時 = Date.now();
      return new Promise(function (ok) { setTimeout(ok, 1200); }).then(送る);
    })
      .then(function (r) {
        if (r.type === 'opaqueredirect' || (r.status >= 300 && r.status < 400)) throw new Error('本人確認が切れた');
        if (!r.ok) return r.text().then(function (t) { var w = ''; try { w = (JSON.parse(t) || {}).わけ || ''; } catch (e) { } throw new Error('門 ' + r.status + (w ? '（' + String(w).slice(0, 100) + '）' : '')); });
        if (読まれた && r.headers.get('x-yonda')) try { 読まれた(); } catch (e) { 記録('読まれた', e, '土台'); }
        return r.json();
      })
      .then(function (j) { if (j && j.門の番号) throw new Error('門 ' + j.門の番号 + (j.わけ ? '（' + String(j.わけ).slice(0, 100) + '）' : '')); return j; })
      .then(function (j) { つながりを記す(名, 'ok'); return 答えのわけを直す(j); }, function (e) { var m = String(e && e.message || e); つながりを記す(名, /Failed to fetch|NetworkError|Load failed/i.test(m) ? 'つながらない（電波か本人確認）' : m); if (/本人確認/.test(m)) 本人確認を見る(); throw わけを直す(e); });
  }
  // ---------------- 線（v105・v107）: 開いたら1回だけ門を通って、倉と WebSocket でつなぎっぱなしにする。
  //   送る(道, 体の字) → { s: 番号, 答 }。つながっていなければ すぐ断る（呼んだ側が今までの道で送る）。開いた直後は 0.7秒だけ つながるのを待つ
  //   聞く(種, fn): 倉からの知らせ（話・鈴・共・手紙・答え・LINE）。切れてつなぎ直した時も1回呼ぶ（その間の分を見のがさない）
  //   動いたか(種, 前に見た時): 線がつながったまま、その種の知らせも来ていなければ false＝聞きに行かなくていい（10分に1回は念のため true）
  var 線 = (function () {
    var 家値 = null, 家待ち = [], 無理の時 = 0; // v133: つないだ時に 門が「覚えた家のネットワークからか」を1通返す（知: '家'）。線が生きている間だけ信じる
    var ws = null, 通 = false, 番 = 0, 待ち = {}, 聞き手 = [], 失敗 = 0, 次 = 0, 針 = 0, 隠れ針 = 0, 生 = 0, つないだ時 = 0, 前にも = false, 知った = {}, 開くの待ち = [], 使えない = typeof WebSocket !== 'function';
    function 使う() { return !使えない && 倉を使う(鍵の口._読む()); }
    function 予約(ms) { clearTimeout(針); 針 = setTimeout(つなぐ, ms); }
    function 待たせた分を(ok) { 開くの待ち.splice(0).forEach(function (f) { f(ok); }); }
    function 配る(種, 値) { 知った[種] = Date.now(); 聞き手.forEach(function (h) { if (h.種 === 種) try { h.fn(値); } catch (e) { 記録('線', e, '土台'); } }); }
    function つなぐ(無理) {
      無理 = 無理 === true && Date.now() - 無理の時 > (失敗 > 1 ? 20000 : 1000); if (無理) 無理の時 = Date.now(); // 無理 = 声を鳴らす前に家かを確かめる時。隠れていても・待ち時間の途中でも つなぐ
      clearTimeout(針); if (ws || !使う() || (!無理 && (document.hidden || Date.now() < 次))) { if (!ws && !document.hidden && 使う()) 予約(Math.max(500, 次 - Date.now())); return; }
      var w; try { w = new WebSocket('wss://' + location.host + '/_sen'); } catch (e) { 使えない = true; return; }
      ws = w; var 開いた = false, 切り = setTimeout(function () { if (!開いた) try { w.close(); } catch (e) { } }, 8000);
      w.onopen = function () { if (ws !== w) return; 開いた = 通 = true; clearTimeout(切り); 失敗 = 0; 生 = つないだ時 = Date.now(); つながりを記す('線', 'ok'); 待たせた分を(true); if (前にも) ['話', '鈴', '共', '手紙', '答え', 'LINE'].forEach(function (k) { 配る(k); }); 前にも = true; if (document.hidden) { clearTimeout(隠れ針); 隠れ針 = setTimeout(function () { if (document.hidden) 捨てる(); }, 300e3); } };
      w.onmessage = function (e) {
        if (ws !== w) return; 生 = Date.now(); if (e.data === '!') return; var j; try { j = JSON.parse(e.data); } catch (x) { return; }
        if (j.知 === '家') { 家値 = j.値 || {}; window.元栓.家を知る(家値); 家待ち.splice(0).forEach(function (f) { f(); }); return; } if (j.知) return 配る(j.知, j.値); var y = 待ち[j.n]; if (y) { delete 待ち[j.n]; clearTimeout(y.針); y.ok({ s: j.s, 答: j.答 }); }
      };
      w.onclose = function (e) { clearTimeout(切り); if (ws === w) 切れた(開いた, e && e.code); };
      w.onerror = function () { };
    }
    function 切れた(開いた, 番号) {
      ws = null; 通 = false; if (家値) { 家値 = null; window.元栓.家を知る(null); } if (!開いた) 家待ち.splice(0).forEach(function (f) { f(); }); var y = 待ち; 待ち = {}; Object.keys(y).forEach(function (k) { clearTimeout(y[k].針); y[k].ng(new Error('線が切れた')); }); 待たせた分を(false);
      if (!開いた) 失敗++; if (番号 === 4401) 本人確認を見る();
      次 = Date.now() + (開いた ? 1500 : Math.min(600e3, 3000 * Math.pow(3, 失敗))); if (!document.hidden) 予約(次 - Date.now());
    }
    function 捨てる() { var w = ws; if (!w) return; 切れた(true); try { w.close(); } catch (e) { } }
    function 送る(道, 体, 待つms) { // 待つms = 宿（Google）まで行く物。遅いだけで 線が切れたとは見ない
      if (通 && ws.readyState === 1) return new Promise(function (ok, ng) {
        var n = ++番, 静か = Date.now() - 生 > 70e3; // しばらく何も来ていない線は 切れているかもしれないので、短く待って 今までの道へ
        待ち[n] = { ok: ok, ng: ng, 針: setTimeout(function () { if (!待ち[n]) return; delete 待ち[n]; ng(new Error('線の返事が来ない')); if (ws && !待つms && Date.now() - 生 > 5000) 捨てる(); }, 静か ? 4000 : 待つms || 20000) };
        try { ws.send('{"n":' + n + ',"道":' + JSON.stringify(道) + ',"体":' + 体 + '}'); } catch (e) { clearTimeout(待ち[n].針); delete 待ち[n]; ng(e); 捨てる(); }
      });
      if (!使う() || document.hidden || 失敗 > 1) return Promise.reject(new Error('線がない')); if (!ws) つなぐ(); if (!ws) return Promise.reject(new Error('線がない'));
      return new Promise(function (ok) { 開くの待ち.push(ok); setTimeout(function () { ok(false); }, 700); }).then(function (よし) { if (!よし || !通) throw new Error('線がない'); return 送る(道, 体); });
    }
    // 生きているかの確かめ（倉は起きない）。隠れて5分たったら切る（小窓を閉じている間の 休み は、3分おきに起きるので つないだまま）
    setInterval(function () { if (document.hidden || !通) return; if (Date.now() - 生 > 100e3) return 捨てる(); if (Date.now() - 生 > 40e3) try { ws.send('?'); } catch (e) { 捨てる(); } }, 15000);
    document.addEventListener('visibilitychange', function () {
      clearTimeout(隠れ針); if (document.hidden) { 隠れ針 = setTimeout(function () { if (document.hidden) 捨てる(); }, 300e3); return; }
      if (通 && Date.now() - 生 > 20e3) { try { ws.send('?'); } catch (e) { return 捨てる(); } var t = Date.now(); setTimeout(function () { if (通 && 生 < t && !document.hidden) 捨てる(); }, 5000); } else if (!ws) { 失敗 = Math.min(失敗, 1); 次 = Math.min(次, Date.now()); つなぐ(); }
    });
    function 家を確かめる(無理) { // 線が生きていて、家かどうかの答えを持っている所まで
      if (!使う()) return Promise.resolve(); if (通 && 家値 && Date.now() - 生 < 4000) return Promise.resolve();
      return new Promise(function (ok) {
        if (通 && 家値) { var t = Date.now(), w = ws; try { ws.send('?'); } catch (e) { 捨てる(); } var 見 = setInterval(function () { if (通 && ws === w && 生 >= t) { clearInterval(見); window.元栓.家を知る(家値); ok(); } else if (Date.now() - t > 2500 || ws !== w) { clearInterval(見); if (ws === w) 捨てる(); 待つ(); } }, 60); return; }
        待つ(); function 待つ() { 家待ち.push(ok); setTimeout(ok, 6000); if (!ws) つなぐ(無理); if (!ws) ok(); }
      });
    }
    window.元栓.確かめ手を預ける({ ある: function () { return !鍵の口.見本か() && location.protocol === 'https:' && !/github\.io$/.test(location.hostname); }, 新しいか: function () { return 通 && !!家値 && Date.now() - 生 < 5000; }, 確かめる: 家を確かめる, 疑う: function () { 生 = Math.min(生, Date.now() - 30000); }, 切る: 捨てる });
    window.addEventListener('online', function () { 失敗 = 0; 次 = 0; つなぐ(); });
    setTimeout(つなぐ, 0);
    return {
      送る: 送る, 聞く: function (種, fn) { 聞き手.push({ 種: 種, fn: fn }); }, 通か: function () { return 通; },
      動いたか: function (種, 前) { return !通 || !(前 > 0) || (知った[種] || 0) >= 前 || つないだ時 > 前 || Date.now() - 前 > 600e3; }
    };
  })();
  // 秘密の倉: 中身はそのままの形（b64 にしない）で受け渡す
  function 秘密の倉を呼ぶ(d) {
    function 一度(問, 体, 形) {
      return fetch('/_himitsu?' + 問, { method: 体 ? 'POST' : 'GET', credentials: 'same-origin', cache: 'no-store', redirect: 'manual', headers: 体 ? { 'Content-Type': 'application/octet-stream' } : {}, body: 体 || undefined }).then(function (r) {
        if (r.type === 'opaqueredirect' || (r.status >= 300 && r.status < 400)) throw new Error('本人確認が切れた');
        if (r.status === 404 && !体 && 形 === 'blob') return null;
        if (!r.ok) return r.text().then(function (t) { var w = ''; try { w = (JSON.parse(t) || {}).わけ || ''; } catch (e) { } var e2 = new Error('門 ' + r.status + (w ? '（' + String(w).slice(0, 60) + '）' : '')); e2.だめ = r.status >= 400 && r.status < 500; throw e2; });
        return r[形]().then(function (x) { if (形 === 'blob' && +r.headers.get('x-ookisa') && x.size !== +r.headers.get('x-ookisa')) throw new Error('途中で切れた'); return x; });
      });
    }
    function 呼ぶ(問, 体, 形) { return 一度(問, 体, 形).catch(function (e) { if (e.だめ || /本人確認/.test(e.message)) throw e; return new Promise(function (ok) { setTimeout(ok, 1500); }).then(function () { return 一度(問, 体, 形); }); }); }
    var 答;
    if (d.一覧) 答 = 呼ぶ('一覧=1', null, 'json');
    else if (d.名を替える) 答 = 呼ぶ('名=' + encodeURIComponent(d.名を替える) + '&新しい名=' + encodeURIComponent(d.新しい名 || ''), new Blob(['1']), 'json');
    else if (d.入れる) {
      var b = d.中身, 幅 = 1400000, 全 = Math.max(1, Math.ceil((b && b.size || 0) / 幅)), 代 = (Date.now().toString(36) + Math.random().toString(36).slice(2, 8)).slice(0, 18), i = 0;
      if (!b || !b.size) return Promise.reject(new Error('中身がない')); if (b.size > 40e6) return Promise.reject(new Error('大きすぎる（1本 40MB まで）'));
      答 = (function 次() {
        return 呼ぶ('名=' + encodeURIComponent(d.入れる) + '&代=' + 代 + '&番=' + i + '&全=' + 全, b.slice(i * 幅, (i + 1) * 幅), 'json').then(function (r) {
          i++; if (d.進み) try { d.進み(i / 全); } catch (e) { }
          if (i < 全) return 次(); if (!r || !r.揃った) throw new Error('入れきれなかった'); return r;
        });
      })();
    } else 答 = 呼ぶ('名=' + encodeURIComponent(d.名 || ''), null, 'blob');
    return 答.then(function (x) { つながりを記す('秘密の倉', 'ok'); return x; }, function (e) { つながりを記す('秘密の倉', String(e && e.message || e)); throw わけを直す(e); });
  }
  // ---------------- わけの言葉（v106 12-24 けんじ「宿全体を見てみて」）: つながらない・枠切れ・時間切れ・本人確認・宿の不調 を、宿じゅうで同じ ふつうの言葉にする、ただ1つの所。
  //   口（/_saki）も 門の帳（/_kotae ほか）も、投げるまちがいは ここを通る。e.message = 見せる言葉、e.種 = 見分ける名（圏外・枠・時間切れ・本人確認・混雑・不調）、e.元 = 生の字。
  //   生の字は つながりの帳 に残る（⚙ つながり が読む）。日本語のわけ（大きすぎる・呼ばれすぎ・まだ通していない など）は そのまま通す
  var わけの表 = [
    ['枠', /Exceeded allowed|free tier|rows (?:read|written)|倉の書きこみが今日の無料の分|今日は書きこみが多い/i, '宿の倉が 今日の無料の分を使い切ったので、お休み中。朝9時に自分で戻るよ'], // yado-gate.js の 満ちた字 と同じ言葉
    ['本人確認', /本人確認/, '本人確認が切れたよ。上の帯を押して入り直してね'],
    ['圏外', /^口につながらない$|Failed to fetch|NetworkError|Load failed/i, ''],
    ['時間切れ', /^時間切れ$|timed? ?out|AbortError/i, '時間切れ。宿の返事が遅くて、待ちきれなかったよ'],
    ['混雑', /too many|rate.?limit|quota/i, '宿のサーバーが混んでいるみたい'],
    ['不調', /^(?:サーバー|門|宿) \d{3}|^口がまだ開いていない$|error code|<html/i, '']
  ];
  function わけの言葉(生) {
    var m = String(生 == null ? '' : 生), x = null; for (var i = 0; i < わけの表.length && !x; i++) if (わけの表[i][1].test(m)) x = わけの表[i];
    var 番 = /^(?:サーバー|門|宿) (\d{3})/.exec(m), 中 = 番 && /^(?:サーバー|門) \d{3}（([\s\S]*)）$/.exec(m);
    if (中 && /[ぁ-んァ-ヶ一-龠]/.test(中[1]) && !/[A-Za-z]+ [A-Za-z]+ [A-Za-z]+|Error|<\w/.test(中[1]) && !/本人確認/.test(中[1])) return { 種: /朝9時に/.test(中[1]) ? '枠' : '断り', 字: 中[1] }; // 門が ふつうの言葉で わけ を言っている（お休み中・大きすぎる など）なら、そのまま
    if (!x) return { 種: '', 字: /[ぁ-んァ-ヶ一-龠]/.test(m) || !m ? m : '宿の中で つまずいたみたい（' + m.slice(0, 30) + '）' };
    if (x[0] === '圏外') return { 種: '圏外', 字: typeof navigator !== 'undefined' && navigator.onLine === false ? '電波が届いていないみたい' : '宿につながらないみたい。電波が弱いのかも' };
    if (x[0] === '不調') {
      return { 種: '不調', 字: '宿のサーバーが、今うまく動いていないみたい' + (番 ? '・番号 ' + 番[1] : '') };
    }
    return { 種: x[0], 字: x[2] };
  }
  function わけを直す(e) {
    var 生 = String(e && e.message || e || ''); if (e && e.元 !== undefined) return e; var w = わけの言葉(生);
    if (!(e instanceof Error)) e = new Error(生);
    e.元 = 生; e.種 = w.種; try { e.message = w.字; } catch (x) { } return e;
  }
  // 宿が 200 で {わけ: 生の字} を返した時（日々の口・本館の中のまちがい）も 同じ言葉に
  function 答えのわけを直す(j) { /* 元のわけ は数えない印にする（「わけ だけの返事か」を鍵の数で見る塊がある） */ if (j && typeof j === 'object' && typeof j.わけ === 'string' && j.わけ) { var w = わけの言葉(j.わけ); if (w.字 !== j.わけ) { Object.defineProperty(j, '元のわけ', { value: j.わけ, enumerable: false }); j.わけ = w.字; } } return j; }

  // ---------------- 口（GAS とつながるのはここだけ）
  // つながらなかった（電波・宿の寝起き）ときは、1回だけ 1.2秒おいて呼び直す（読む道も頼む道も。宿の手紙は重ね印で2通にならない）
  function 口を呼ぶ(塊名, すること, データ, o) {
    o = o || {};
    return 口を一度呼ぶ(塊名, すること, データ, o).catch(function (e) {
      if (o.一度だけ || String(e && (e.元 || e.message)) !== '口につながらない') throw e;
      return new Promise(function (ok) { setTimeout(ok, 1200); }).then(function () { return 口を一度呼ぶ(塊名, すること, データ, o); });
    });
  }
  function 口を一度呼ぶ(塊名, すること, データ, o) {
    if (鍵の口.見本か() && o.読まれた) setTimeout(o.読まれた, 300);
    if (鍵の口.見本か()) return new Promise(function (ok, ng) { try { ok(預かり.見本(o.道名 || 塊名 + '/' + すること, データ, o)); } catch (e) { ng(e); } });
    var k = 鍵の口._読む();
    if (!k.鍵) return Promise.reject(new Error('鍵がまだない'));
    var 組 = 塊名 + '/' + すること, 体;
    if (o.AI) 体 = { 鍵: k.鍵, 塊: '根幹', すること: 'AIに話す', データ: { 塊: 塊名, すること: すること, データ: データ == null ? null : データ }, id: null };
    else 体 = { 鍵: k.鍵, 塊: 塊名, すること: すること, データ: データ == null ? null : データ, id: null };
    var ms = o.ms || 60000, 止め = typeof AbortController === 'function' ? new AbortController() : null, 時計 = null;
    if (止め) 時計 = setTimeout(function () { 止め.abort(); }, ms);
    var 測り = { 道: o.道名 || 組, 始め: Date.now(), 間: 前の呼び ? Date.now() - 前の呼び : null }; 前の呼び = Date.now();
    function 測りおわり(結果) { 測り.秒 = +((Date.now() - 測り.始め) / 1000).toFixed(2); 測り.結果 = 結果; つながりを記す(測り.道, 結果); 速さの記録.push(測り); if (速さの記録.length > 30) 速さの記録.shift(); }
    // 版23（12-19 ケンジ「Cloudflare に渡して早くなるものは全部」）: 宿の門の倉を通す（門が鍵を足して宿を呼ぶ。読む道は写しをすぐ返して裏で新しくする）。
    //   門にまだ倉が無い（404/405）時は 宿へ直に。v117: 直に行くのは1分だけ。直の道でこけたら（会社の回線など Google へ直に行けない所）すぐ門へ戻る
    function 直に() { 測り.通り = '直'; return fetch(k.API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(体), redirect: 'follow', signal: 止め ? 止め.signal : undefined }).then(null, function (e) { if (!e || e.name !== 'AbortError') 倉なし = 0; throw e; }); }
    var 倉で = 倉を使う(k);
    // v107: くり返し聞く軽い物（写し・お知らせ・質問・暮らしの台本）は、つながっている線の中を通す（門を通らない）。線が無い・だめな時は 今までの道
    var 線で行く = 倉で && 線の組[組] && !o.AI && !o.新しく && !o.読まれた && 線.通か();
    function 門で() { 測り.通り = '門'; return fetch('/_saki?塊=' + encodeURIComponent(塊名) + '&する=' + encodeURIComponent(すること) + (o.AI ? '&AI=1' : '') + (o.新しく ? '&新=1' : '') + (o.読まれた ? '&読=1' : ''),
          { method: 'POST', credentials: 'same-origin', cache: 'no-store', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(データ == null ? null : データ), signal: 止め ? 止め.signal : undefined })
          .then(function (r) {
            if (r.status === 404 || r.status === 405) { 倉なし = Date.now(); 測り.倉 = 'なし'; return 直に(); }
            測り.倉 = r.headers.get('x-kura') || ''; if (o.読まれた && r.headers.get('x-yonda')) try { o.読まれた(); } catch (e) { 記録('読まれた', e, '土台'); } return r;
          }); }
    var 出す = 線で行く ? 線.送る('宿', JSON.stringify({ 塊: 塊名, する: すること, データ: データ == null ? null : データ }), ms).then(function (r) { if (r.s === 404 || r.s === 413) return 門で(); 測り.倉 = '線'; var 字 = JSON.stringify(r.答); return { ok: r.s === 200, status: r.s, text: function () { return Promise.resolve(字); } }; }, 門で)
      : 倉で ? 門で()
      : 直に();
    return 出す
      .then(function (r) {
        // v38: 門は止まった所を わけ に書いて返す（「門で止まった（倉: …）」「宿 502」など）。数字だけにせず添える
        if (!r.ok) return r.text().then(function (t) { var w = ''; try { w = (JSON.parse(t) || {}).わけ || ''; } catch (e) { } throw new Error('サーバー ' + r.status + (w ? '（' + String(w).slice(0, 100) + '）' : '')); }, function () { throw new Error('サーバー ' + r.status); });
        return r.text();
      })
      .then(function (t) { var j; try { j = JSON.parse(t); } catch (e) { throw new Error('口がまだ開いていない'); } if (j && j.門の番号) throw new Error('サーバー ' + j.門の番号 + (j.わけ ? '（' + String(j.わけ).slice(0, 100) + '）' : '')); if (j && j.まちがい) throw new Error(String(j.まちがい) === '鍵がちがう' && 組 !== '根幹/引き出しを見る' ? '宿のサーバーがこの道をまだ通していない（鍵は合っていても出る）' : String(j.まちがい)); return j; },
        function (e) {
          if (e && e.name === 'AbortError') throw new Error('時間切れ'); var m = e && e.message;
          if (/^サーバー \d+/.test(String(m))) throw new Error(m);
          // v37: 門の道で つながらない時は、本人確認（Access）が切れて よその入口へ回されていないかを確かめる
          if (!倉で) throw new Error('口につながらない');
          return 本人確認を見る().then(function (切れ) { throw new Error(切れ ? '本人確認が切れた（上の帯を押してね）' : '口につながらない'); });
        })
      .then(function (j) { clearTimeout(時計); 測りおわり('ok'); return 答えのわけを直す(j); }, function (e) { clearTimeout(時計); 測りおわり(String(e && e.message || e)); e = わけを直す(e); try { e.測り = { 通り: 測り.通り || '線', 秒: 測り.秒, 倉: 測り.倉 || '' }; } catch (x) { } throw e; });
  }
  var 倉なし = 0, 直の間ms = 60e3, 線の組 = { '根幹/引き出しの写し': 1, '根幹/引き出しの知らせ': 1, '根幹/引き出しの質問': 1, '暮らしの台本/印': 1, '暮らしの台本/もらう': 1 }; // 門の 線で通す組 と同じ
  function 倉を使う(k) {
    return !(倉なし && Date.now() - 倉なし < 直の間ms) && !鍵の口.見本か() && location.protocol === 'https:' && !/github\.io$/.test(location.hostname) && typeof fetch === 'function'
      && k.API === 既定のAPI; // 12-19: 鍵をどこから入れた窓でも、門には門の鍵があるので門を通す（PC で直に宿を呼んで時間切れになっていた）
  }
  // 速さの記録: 宿への呼びごとに「何秒かかったか」と「前の呼びから何秒あいたか」（あくと宿が冷える）を残す
  var 速さの記録 = [], 前の呼び = 0, 温めの間ms = 90 * 1000;
  var 門の耳なし = 0, 門のわけ = ''; // 12-19: 近道を使えないわけ（灰色の字の秒に添える。404 = Cloudflare に GROQ_KEY がない）
  function 門の耳を使う() { return !(門の耳なし && Date.now() - 門の耳なし < 直の間ms) && !鍵の口.見本か() && location.protocol === 'https:' && !/github\.io$/.test(location.hostname) && typeof fetch === 'function'; }
  // 温め: しばらく呼んでいないとき、軽い道（引き出しを見る）を1回だけ呼んで、宿のサーバーと鍵の確かめを起こしておく。
  // 字を打ちはじめた時・画面にもどった時に土台が呼ぶ（塊は何もしなくてよい）
  function 温める(わけ) {
    if (鍵の口.見本か() || !鍵の口.ある() || Date.now() - 前の呼び < 温めの間ms) return;
    var d = 道の札.引き出しを見る; 口を呼ぶ(d.塊, d.すること, { ids: [] }, { ms: 20000, 道名: '温め（' + わけ + '）' }).catch(function () { });
  }

  // ---------------- 掲示板（合図）
  function 合図を出す(合図, データ, 出し手) {
    (聞き手[合図] || []).slice().forEach(function (h) { try { h.fn(データ, 出し手); } catch (e) { 記録('合図「' + 合図 + '」', e, h.塊); } });
  }

  // ---------------- 知らせ（下に出る小さな帯）
  var 知らせの帯 = null, 知らせの時計 = null;
  function 知らせを出す(文, 押す) { // 押す: 帯を押した時にする事（無ければ 消えるだけ）
    if (!知らせの帯) 知らせの帯 = 要素('div', '土台-知らせ', document.body);
    知らせの帯.textContent = String(文); 知らせの帯.hidden = false;
    clearTimeout(知らせの時計); 知らせの時計 = setTimeout(function () { 知らせの帯.hidden = true; }, Math.min(14000, Math.max(押す ? 12000 : 3200, String(文).length * 90))); // 長い知らせ（マイクの直し方など）は長めに。押すと消える
    知らせの帯.onclick = function () { 知らせの帯.hidden = true; if (押す) 押す(); };
  }

  // ---------------- 声（鳴らすのはここだけ。鳴っている間はマイクを休ませる）
  var 声の口 = (function () {
    var はず = 0, ac = null, 列 = [], 鳴り中 = false, 起こし = null, 終わったら = [], 今の音 = null, 今の種類 = '', 相づち中 = false, 相づちの番 = 0;
    function 場() { if (!ac) { var AC = window.AudioContext || window.webkitAudioContext; if (AC) ac = new AC(); } if (ac && ac.state === 'suspended' && !止め中) ac.resume(); return ac; }
    // v133（12-27 けんじ「家から出たらオフになるとか…安全策」）: 鳴らしてよいかは 元栓.js だけが決める。ここは 鳴らす直前に聞き、だめなら その声を捨てる（字の返事は そのまま出る）
    //   許 = けんじが 🔊 や ▶ を押して「鳴らす」と答えた物（決まりの外で、その分だけ鳴る）。止め中 = 家の線が切れて 確かめ直している間（8秒まで。家と分かれば続きから、だめなら捨てる）
    var 栓 = window.元栓, 止め中 = false, 聞き中 = false, 今の品 = null, 戻す品 = null;
    function 許しを片づける() { if (ac) 栓.通す(ac, false); 栓.端末を通す(false); }
    function 一時止める() { if (止め中 || !鳴り中 || (今の品 && 今の品.許)) return; 止め中 = true; if (今の種類 === '音') { try { ac.suspend(); } catch (e) { } } else { 戻す品 = 今の品; clearTimeout(端末の時計); window.__ykSpoke = null; 番目++; 端末を止める(); } }
    function 続きから() { if (!止め中) return; 止め中 = false; var x = 戻す品; 戻す品 = null; if (x) { 列.unshift(x); 次(); } else 場(); }
    var 番目 = 0; // 端末の声を途中で止めた時に、止めた分の「終わり」で 次へ進まないように
    function 次へ() { var n = ++番目; return function () { if (n === 番目) 次(); }; }
    栓.変わったら(function (今) {
      if (今.鳴る) return 続きから(); if (今の品 && 今の品.許 && 今.種 !== '止') return;
      if (栓.待て中()) return 一時止める(); 止め中 = false; 戻す品 = null; if (鳴り中) { さえぎる(); 栓.黙った('声'); if (ac && ac.state === 'suspended') try { ac.resume(); } catch (e) { } }
    });
    栓.鳴っている間は(function () { return 鳴り中; });
    // v126（12-26 けんじ「途中で遮って俺が話したりもする。会話みたいに途中でも送れるようにしたい」）: 返事の声はここを通す。けんじが話しはじめたら まず小さくし（小さく）、けんじの言葉と分かったら止める（さえぎる）
    //   大きさ(): いま鳴っている声の大きさ。マイクがこれとくらべて、スピーカーから回りこんだ宿の声を けんじの声と取りちがえない。スマホの声（字）は大きさが分からないので 決まった数
    var 出口 = null, 目 = null, 目の箱 = new Float32Array(2048), 小 = false, 小針 = 0, 譲り = 0, 譲り始め = 0;
    function 出口へ(a) { if (!出口 || 出口.context !== a) { 出口 = a.createGain(); 出口.connect(a.destination); 目 = a.createAnalyser(); 目.fftSize = 2048; 出口.connect(目); 小 = false; } return 出口; }
    function 小さく(b, ms) { clearTimeout(小針); if (b && 今の種類 !== '音') return false; if (出口 && 小 !== !!b) { 小 = !!b; try { 出口.gain.setTargetAtTime(b ? .12 : 1, 出口.context.currentTime, b ? .03 : .12); } catch (e) { 出口.gain.value = b ? .12 : 1; } } if (b) 小針 = setTimeout(function () { 小さく(false); }, ms || 9000); return true; }
    function 大きさ() { if (!鳴り中) return 0; if (今の種類 !== '音') return .1; if (!目) return 0; 目.getFloatTimeDomainData(目の箱); var 和 = 0; for (var i = 0; i < 目の箱.length; i += 2) 和 += 目の箱[i] * 目の箱[i]; return Math.sqrt(和 / (目の箱.length / 2)); }
    // 鳴りはじめ（12-19 円卓の間「どこを読んでいるか」）: 1片が鳴りはじめたら、長さ（秒）を聞き手に言う。端末の声は 字の区切り も言う
    var 鳴り聞き = [];
    function 鳴りはじめを言う(秒, x) { 鳴り聞き.forEach(function (f) { try { f({ 秒: +秒 || 0, 種類: x && x.字だけ ? '端末' : '宿' }); } catch (e) { } }); }
    function 区切りを言う(i, 全) { 鳴り聞き.forEach(function (f) { try { f({ 区切り: +i || 0, 全: +全 || 0 }); } catch (e) { } }); }
    // 12-21 小窓（Android の WebView）には speechSynthesis が無く、スマホの声が無音だった。小窓の橋に speak があれば そちら（Android の声）で読む
    var 端末の番 = 0, 端末の時計 = null;
    function 小窓の声() { var b = window.YadoKomado; return b && typeof b.speak === 'function' ? b : null; }
    function 小窓で読む(文, 高さ, 速さ, おわり) {
      var b = 小窓の声(), 印 = String(++端末の番), 済 = false;
      function 済む() { if (済) return; 済 = true; clearTimeout(端末の時計); if (window.__ykSpoke === 受け) window.__ykSpoke = null; おわり(); }
      var 受け = function (t) { if (String(t) === 印) 済む(); };
      window.__ykSpoke = 受け;
      clearTimeout(端末の時計); 端末の時計 = setTimeout(済む, 3000 + String(文).length * 260); // 終わりの知らせが来ない時の守り
      try { b.speak(String(文), 高さ || 1, 速さ || 1.05, 印); } catch (e) { 済む(); }
    }
    function 端末を止める() { try { speechSynthesis.cancel(); } catch (e) { } var b = 小窓の声(); if (b && typeof b.stopSpeak === 'function') try { b.stopSpeak(); } catch (e) { } }
    // v88（12-23 けんじ「マスコットの子が喋っちゃってた可能性はある。最優先でマイクを取れる？」）: 字を入れるマイクが開いている間は鳴らさずに待たせ、閉じたら読む（1分より古い物は捨てる）
    function 続ける() { var t = Date.now(); 列 = 列.filter(function (x) { return t - x.時 < 60000; }); if (!鳴り中) 次(); }
    // 12-23: 音の出口が眠ったり取られたりすると onended が来ず、「鳴っている」のまま うしろの返事が1つも鳴らなくなる。長さを過ぎても終わらなければ起こし直し、だめなら新しい出口で先へ
    function 終わりを見張る(s, 秒) {
      var 残り = 10; setTimeout(function 見る() {
        if (今の音 !== s) return; if (止め中) { setTimeout(見る, 1500); return; }
        if (ac && ac.state !== 'running' && 残り-- > 0) { try { ac.resume(); } catch (e) { } setTimeout(見る, 3000); return; }
        if (ac && ac.state === 'running' && 残り === 10) { 残り = 0; setTimeout(見る, 1500); return; }
        今の音 = null; s.onended = null; try { s.stop(); } catch (e) { }
        if (ac && ac.state !== 'running') { try { ac.close(); } catch (e) { } ac = null; 列 = []; }
        次();
      }, 秒 * 1000 + 2000);
    }
    function 次() {
      if (止め中 || 聞き中) return; if (マイクの口.書き取り中()) { 鳴り中 = false; return; }
      if (列.length && !列[0].許) { // 鳴らす直前に 元栓へ聞く。すぐ分からない時（家の線を確かめ中）は 答えが来てから もう一度ここへ
        var 返 = null; 聞き中 = true; 栓.確かめて(function (よい) { 聞き中 = false; if (!よい) { 列 = 列.filter(function (x) { return x.許; }); 栓.黙った('声'); } if (返 === 'あと') 次(); else 返 = 'すぐ'; });
        if (!返) { 返 = 'あと'; return; }
      }
      var a = 場(); if (今の品 && 今の品.許 && !(列[0] && 列[0].許)) 許しを片づける(); if (!列.length) 今の品 = null;
      if (!a || !列.length) { 鳴り中 = false; clearTimeout(起こし); 起こし = setTimeout(function () { if (!鳴り中) { マイクの口._休む(false); 合図を出す('声が鳴りおわり', {}, '土台'); 終わったら.splice(0).forEach(function (f) { try { f(); } catch (e) { } }); } }, 800); return; }
      // けんじが話している途中（● の会話）なら、返事の声は 話し終わるまで待つ（20秒まで。言葉にかぶせない。12-27 まで6秒だったので、長く話すと途中で鳴った）
      clearTimeout(譲り); if (!鳴り中 && マイクの口.話し中()) { if (!譲り始め) 譲り始め = Date.now(); if (Date.now() - 譲り始め < 20000) { 譲り = setTimeout(function () { if (!鳴り中 && 列.length) 次(); }, 150); return; } } 譲り始め = 0;
      if (!鳴り中) { 合図を出す('声が鳴りはじめ', {}, '土台'); 小さく(false); }
      鳴り中 = true; clearTimeout(起こし); マイクの口._休む(true);
      var x = 今の品 = 列.shift(); if (x.許) { 栓.通す(a, true); 栓.端末を通す(true); }
      if (x.字だけ) { // スマホの声で読む（パソコンの声が来ないときの代わり）。v21: 高さ・速さ（会議でセツナとケンジを分ける）
        今の種類 = '字';
        if (小窓の声()) { 小窓で読む(x.字だけ, x.高さ, x.速さ, 次へ()); 鳴りはじめを言う(x.字だけ.length / 7.5 / (x.速さ || 1.05), x); return; }
        try { var u = new SpeechSynthesisUtterance(x.字だけ); u.lang = 'ja-JP'; u.rate = x.速さ || 1.05; if (x.高さ) u.pitch = x.高さ; u.onend = u.onerror = 次へ(); u.onboundary = function (ev) { 区切りを言う(ev && ev.charIndex, x.字だけ.length); }; speechSynthesis.speak(u); 鳴りはじめを言う(x.字だけ.length / 7.5 / (x.速さ || 1.05), x); } catch (e) { 次(); }
        return;
      }
      今の種類 = '音'; はず = Date.now() + 9000;
      var b; try { b = atob(x.b64); } catch (e) { return 次(); } var u8 = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u8[i] = b.charCodeAt(i);
      // v155: 音のほどきが返ってこない端末で「鳴っている」のまま残らないように 8秒で次へ。さえぎった後に遅れて返った古い音は鳴らさない（番目 で見分ける）
      var わ = ++番目, 済んだ = false, 針 = setTimeout(function 待 () { if (済んだ || わ !== 番目) return; if (止め中) { 針 = setTimeout(待, 1500); return; } 済んだ = true; 次(); }, 8000);
      a.decodeAudioData(u8.buffer, function (buf) {
        if (済んだ || わ !== 番目 || !鳴り中) return; 済んだ = true; clearTimeout(針); // 鳴らす前に さえぎられた
        はず = Date.now() + (buf.duration || 0) * 1000 + 5000;
        var s = a.createBufferSource(); s.buffer = buf; s.connect(出口へ(a)); s.onended = function () { if (今の音 === s) 今の音 = null; 次(); }; 今の音 = s; s.start(); 終わりを見張る(s, buf.duration || 0); 鳴りはじめを言う(buf.duration || 0, x);
      }, function () { if (済んだ || わ !== 番目) return; 済んだ = true; clearTimeout(針); 次(); });
    }
    // v155: 残ったまま = 終わるはずの時を過ぎても「鳴っている」のまま。作り直す = 列も音の場も捨てて、新しい場にする（さわって押した時と、重さの板だけが呼ぶ）
    function 残ったまま() { return 鳴り中 && 今の種類 === '音' && !止め中 && Date.now() > はず; }
    function 作り直す() {
      さえぎる(); 番目++; 止め中 = 聞き中 = 鳴り中 = 相づち中 = false; 戻す品 = 今の品 = 今の音 = null; 列 = []; 今の種類 = '';
      var 前 = ac; ac = null; if (前) try { 前.close(); } catch (e) { } var a = 場(); return a ? a.state : 'なし';
    }
    // さえぎり: ケンジが話しはじめたら、鳴っている声も、この先の声も、すぐ全部やめる（マイクの口だけが呼ぶ）
    function さえぎる() {
      if (!鳴り中 && !列.length) return false;
      番目++; 止め中 = false; 戻す品 = null; if (今の品 && 今の品.許) 許しを片づける(); 今の品 = null;
      列 = []; clearTimeout(起こし); clearTimeout(譲り); 譲り始め = 0; 小さく(false);
      var s = 今の音; 今の音 = null; if (s) { s.onended = null; try { s.stop(); } catch (e) { } }
      clearTimeout(端末の時計); window.__ykSpoke = null; 端末を止める();
      鳴り中 = false; 今の種類 = ''; マイクの口._休む(false);
      合図を出す('声が鳴りおわり', { さえぎり: true }, '土台');
      終わったら.splice(0).forEach(function (f) { try { f(); } catch (e) { } });
      return true;
    }
    // 相づち: マイクを休ませずに、短く「うん」と鳴らす。鳴っている間はマイクの口が自分の声を数えない
    // 相づちの音: 愛莉の声で先に作った短い音（うん・うんうん・へえ…）。あれば端末の声より先にこれを鳴らす。続けて同じのは鳴らさない
    var 相づちの音 = [], 前の相づち = [];
    function 相づちを置く(list) {
      相づちの音 = (list || []).filter(function (x) { return x && x.b64; }).map(function (x) { return { 文: String(x.文 || ''), b64: String(x.b64), buf: null }; });
    }
    function 相づちを選ぶ() {
      var n = 相づちの音.length; if (!n) return null;
      var 候補 = []; for (var i = 0; i < n; i++) if (前の相づち.indexOf(i) < 0) 候補.push(i);
      if (!候補.length) 候補 = [0];
      var i2 = 候補[Math.floor(Math.random() * 候補.length)];
      前の相づち.push(i2); if (前の相づち.length > Math.min(3, n - 1)) 前の相づち.shift();
      return 相づちの音[i2];
    }
    function 相づち(文, おわり) {
      if (鳴り中 || 相づち中 || !栓.よし()) return false;
      var わたし = ++相づちの番; 相づち中 = true;
      function 済む() { if (わたし !== 相づちの番) return; 相づち中 = false; if (おわり) try { おわり(); } catch (e) { } }
      setTimeout(済む, 2500); // 終わりの知らせが来ない端末のため
      var x = 相づちを選ぶ(), a = x && 場();
      if (x && a) {
        var 鳴らす = function (buf) { if (わたし !== 相づちの番 || 鳴り中) return 済む(); var g = a.createGain(); g.gain.value = 0.85; var s = a.createBufferSource(); s.buffer = buf; s.connect(g); g.connect(a.destination); s.onended = 済む; s.start(); };
        if (x.buf) 鳴らす(x.buf);
        else { try { var b = atob(x.b64), u8 = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u8[i] = b.charCodeAt(i); a.decodeAudioData(u8.buffer, function (buf) { x.buf = buf; 鳴らす(buf); }, 済む); } catch (e) { 済む(); } }
        return true;
      }
      if (小窓の声()) { try { 小窓の声().speak(String(文 || 'うん'), 1.1, 1.15, 'aizuchi'); } catch (e) { } return true; } // 相づちは短いので 終わりは2.5秒の守りにまかせる
      if (!window.speechSynthesis) { 済む(); return false; }
      try { var u = new SpeechSynthesisUtterance(文 || 'うん'); u.lang = 'ja-JP'; u.rate = 1.15; u.volume = 0.8; u.onend = 済む; u.onerror = 済む; speechSynthesis.speak(u); }
      catch (e) { 済む(); return false; }
      return true;
    }
    return {
      温める: function () { 場(); },
      足す: function (b64) { if (!b64) return; 列.push({ b64: String(b64), 時: Date.now(), 許: 栓.許し中() }); if (!鳴り中) 次(); },
      読む: function (文, o) { if (!文) return; o = o || {}; 列.push({ 時: Date.now(), 許: 栓.許し中(), 字だけ: String(文), 高さ: +o.高さ || 0, 速さ: +o.速さ || 0 }); if (!鳴り中) 次(); },
      鳴っているか: function () { return 鳴り中; },
      待ち: function () { return 列.length; }, // 12-22: まだ鳴りはじめていない片の数（決まったセリフを替える時に、うしろの返事の声を捨てないため）
      止める: function () { 列 = []; clearTimeout(端末の時計); window.__ykSpoke = null; 端末を止める(); if (鳴り中 && 今の種類 === '字' && 小窓の声()) 次(); }, // v127: 小窓の声は 止めると終わりの知らせが来ないので、ここで終わりにする（鳴り中のまま残って、あとの声が鳴らなくなっていた）
      さえぎる: さえぎる, 続ける: 続ける, 小さく: 小さく, 大きさ: 大きさ, _音量: function () { return 出口 ? 出口.gain.value : 1; },
      相づち: 相づち,
      相づちを置く: 相づちを置く,
      相づちの数: function () { return 相づちの音.length; },
      相づち中か: function () { return 相づち中; },
      今の種類: function () { return 今の種類; },
      鳴りを聞く: function (f) { if (typeof f === 'function') 鳴り聞き.push(f); return function () { 鳴り聞き = 鳴り聞き.filter(function (g) { return g !== f; }); }; },
      済んだら: function (f) { if (!鳴り中 && !列.length) { try { f(); } catch (e) { } } else 終わったら.push(f); },
      音の場の様: function () { return ac ? ac.state : 'なし'; }, 音の場: 場, 作り直す: 作り直す, 残ったまま: 残ったまま, 聞いてから: 栓.聞いてから // v133 (する, やめた): けんじが自分で押して聞く物（▶・🔊）は これを通す。黙っている間は1回だけ確かめる
    };
  })();

  // ---------------- マイク（開けるのはここだけ。持ち主は1つ）
  // 録る形: 止めるまで全部録る（チャット欄の 🎤）。会話の形: 黙ると区切る（🎧 声で話す）
  // 声の頭を落とさないよう、マイクは開けたまま直前1秒を持っておく。字にするのは 根幹/聞きとり（宿と同じ Groq whisper の道）
  // ---------------- 声の控え（v44）: 字にできなかった声を端末に残し、字になったら消す。働きは 骨組みの部品「音の控え」（塊/音の控え.js。機械が写した物）。ここは つなぐだけ
  var 声の控え = (function () {
    var 本 = null;
    function 控え() { return 本 || (本 = window.音の控え.作る({ 箱名: '宿の声の控え', 表: '声', 字に: function (wav) { return マイクの口.字にする(wav); }, 忙しい: function () { return !!(マイクの口.持ち主() || マイクの口._数え().確定の中); } })); }
    function 渡す(名) { return function (a, b, c) { return 控え()[名](a, b, c); }; }
    return { 始める: 控え, 控える: 渡す('控える'), 消す: 渡す('消す'), 受け手: 渡す('受け手'), 数: 渡す('数'), 今すぐ: 渡す('今すぐ') };
  })();

  var マイクの口 = (function () {
    var 今 = null; // {持ち主, 器, o}
    // 灰色の字の秒を出すか（鍵とつながり の画面で切りかえる。どの欄でも同じ）
    var 仮の秒を出すか = しまう読む('灰色の字の秒', true) !== false;
    // 宿のサーバーだけの往復の目安: 聞きとり以外の軽い道（引き出しを見る・温め）の、最近の秒のまんなか
    function 宿の往復の目安() {
      var a = 速さの記録.filter(function (m) { return m.結果 === 'ok' && /引き出しを見る|温め/.test(m.道) && m.秒 != null; }).slice(-5).map(function (m) { return m.秒; }).sort(function (x, y) { return x - y; });
      return a.length ? a[Math.floor(a.length / 2)] : null;
    }
    var 休み = false;
    // v88（12-23 けんじ「押すと赤くは光るんだけど、録音がされない」）: 開いたのに音が来ない道がいくつもあり、どれも黙ったまま聞き続けていた。
    //   どの聞き方でも o.届き(b, わけ, 強い) を呼ぶ: b=false は音が来ていない（強い=true は確か。false は「まだ何も聞こえない」だけで、黙って考えているだけかもしれない）・b=true で戻った
    //   前に止めた聞き方の片づけ（録る器・スマホの認識）は少しあとまで続くので、すぐ次を始めるとぶつかって無音になる。空くまで待つ() を通してから開く
    var 止めた時刻 = 0, 片づけms = 0;
    function 片づけを数える(ms) { 止めた時刻 = Date.now(); 片づけms = ms; setTimeout(function () { if (!書き取り中()) 声の口.続ける(); }, 500); }
    function 書き取り中() { return !!(今 && (今.端末 || 今.o.いつも録る)); } // 字を入れるために聞いている（声で話す＝会話の形 は入らない）
    // 握ったままにしない: 小窓の認識は 宿が listenStop を言うまで回り続ける。宿のページが変わる・閉じると、だれも止めずに残って、キーボードの音声入力まで録れなくなっていた
    //   ①ページを離れる時 ②開いた時（前のページの残り）③小窓を閉じた時・20秒より長く隠れた時 に、必ず離す。話した字は欄に入れてから
    function 離す() { var m = 今; if (!m || !書き取り中() || m.持ち主 === 'ボイスメモ') return; if (m.o.途切れた) { try { m.o.途切れた(''); } catch (e) { } } if (今 === m) { 今 = null; try { m.器.止める(true); } catch (e) { } if (m.o.取られた) try { m.o.取られた(); } catch (e) { } } }
    function 残りを離す() { try { var b = window.YadoKomado; if (b && typeof b.listenStop === 'function') b.listenStop(); } catch (e) { } }
    setTimeout(残りを離す, 0);
    window.addEventListener('pagehide', function () { var m = 今; if (m) try { m.器.止める(false); } catch (e) { } 残りを離す(); });
    var 隠れ針 = 0; document.addEventListener('visibilitychange', function () { clearTimeout(隠れ針); if (document.hidden) 隠れ針 = setTimeout(function () { if (document.hidden) 離す(); }, 20000); });
    function 空くまで待つ() { var 残 = 止めた時刻 + 片づけms - Date.now(); return 残 > 0 ? new Promise(function (ok) { setTimeout(ok, 残); }) : null; }
    function 小窓のマイクの様子() { try { var b = window.YadoKomado; if (b && typeof b.micState === 'function') return JSON.parse(b.micState()) || {}; } catch (e) { } return {}; } // 小窓 v3.4 から {call, silenced, fg}
    function 届かないわけ(自分で録る) { // 自分で録る = ● の会話。宿が録るだけでも スマホは「通話中」の形になるので、その時は 通話のせいにしない
      var m = 小窓のマイクの様子();
      if (m.call && !自分で録る) return '通話中で、マイクがそっちに使われているみたい。通話を切るかミュートしてから、もう一度押してね';
      if (m.silenced) return 'ほかのアプリがマイクを使っているみたい。そっちを止めてから、もう一度押してね';
      if (m.fg === false) return '小窓がうしろで動き直していて、マイクを使えないみたい。小窓のアプリを一度開いてから、もう一度押してね';
      return '声が届いていないよ。通話など、ほかのアプリがマイクを使っているかも';
    }
    // マイクの許可（1219-0049）: どの画面で借りても同じ所を通る。断られたら、どこを押せば直るかを一行で返す
    function 小窓に隠れてもらう() { try { var k = 預かり.小窓; if (k && typeof k.一時隠れる === 'function') k.一時隠れる(10000); } catch (e) { } }
    function マイクの許可() {
      try { var k = 預かり.小窓; if (k && typeof k.マイクの許可 === 'function') { var a = k.マイクの許可(); if (a === false) return Promise.resolve('アプリになし'); } } catch (e) { }
      if (!navigator.permissions || !navigator.permissions.query) return Promise.resolve('わからない');
      return navigator.permissions.query({ name: 'microphone' }).then(function (r) { return r.state === 'granted' ? '許可' : r.state === 'denied' ? '拒否' : 'まだ'; }, function () { return 'わからない'; });
    }
    function マイクの直し方() {
      if (window.YadoKomado) return 'スマホの 設定 → アプリ → 小窓 → 権限 → マイク を「アプリの使用中のみ許可」にしてね';
      var 名 = navigator.brave ? 'Brave' : /SamsungBrowser/.test(navigator.userAgent) ? 'Samsung Internet' : /Chrome/.test(navigator.userAgent) ? 'Chrome' : 'ブラウザ';
      return '① スマホの 設定 → アプリ → ' + 名 + ' → 権限 → マイク を「アプリの使用中のみ許可」　② 宿のアドレス欄の左の印 → 権限 → マイク を許可。「オーバーレイを検出」と出るときは、小窓を一度止めてから許可してね（一度許可すれば次からは聞かれない）';
    }
    function マイクのわけ(e) {
      var n = e && e.name || '';
      if (n === 'NotAllowedError' || n === 'PermissionDeniedError' || n === 'SecurityError') {
        try { var k = 預かり.小窓; if (k && typeof k.マイクを頼む === 'function') k.マイクを頼む(); } catch (x) { }
        var m = new Error('🎤 マイクの許可がないよ。' + マイクの直し方()); m.name = ''; m.元の名 = n; m.許可なし = true;
        return m;
      }
      if (n === 'NotFoundError') return new Error('🎤 マイクが見つからないよ');
      if (n === 'NotReadableError' || n === 'AbortError') return new Error('🎤 ほかのアプリがマイクを使ってるみたい（通話中かも）。通話を切ってからもう一度押してね');
      return e;
    }
    // 録る器（v143）: 録音・区切り・仮の字・さえぎりは 骨組みの部品「録音」（塊/録音.js。機械が写した物。直すのは骨組みで）。ここは宿とのつなぎだけ
    function 器を作る(o) {
      // 12-24（けんじ「イヤホンなしだったらいいんだけど、イヤホンありだと、こんな感じになっちゃう」）: 小窓の WebView は、ワイヤレスイヤホンをつないでいても 離れたスマホ本体のマイクで録る。
      //   小窓 v3.5 からの橋（earMic）で イヤホンのマイクへ替え、終わったら返す。マイクを開いたあとに頼む（先に頼むと、開く時に WebView がスマホのマイクへ戻してしまう）
      var 耳名 = '';
      function イヤホンの耳(b) { try { var k = window.YadoKomado; if (!k || typeof k.earMic !== 'function' || (!b && !耳名)) return; var 名 = String(k.earMic(!!b) || ''); 耳名 = b ? 名 : ''; } catch (e) { } }
      var 器 = window.録音.作る(o, {
        字に: function (wav, 仮, 前) { return wavを字に(wav, 仮, 前).then(function (x) { if (仮 && x && x.道 === 'Cloudflare') x.仮の間ms = 6000; return x; }); }, // v43: 別の道の間は灰色の字を少なく（Cloudflare の1日の無料の分を残す）
        仮を送れるか: 仮を送れるか, 仮を休む: 仮を休む, 鳴り: 声の口, // v44: 確定の片が先。1分の数がいっぱい・確定を待っている・Groq が休みの時は灰色の字を出さない
        休みか: function () { return 休み; }, 休みをとく: function () { 休み = false; },
        開いた: function () { イヤホンの耳(true); }, 閉じた: function () { イヤホンの耳(false); 片づけを数える(300); },
        届かないわけ: function () { return 届かないわけ(true); }, 仮の秒: 仮の秒, 文: { 切れた: 'マイクが切れたよ。もう一度押してね', 先に止めた: '開く前に止めたよ' }
      });
      return Object.assign({}, 器, { 耳: function () { return 耳名; } });
    }
    function 仮の秒(秒, x) {
      秒.宿の分 = 宿の往復の目安();
      秒.文 = '話しはじめの字が灰色になるまで約' + (秒.待ち + 秒.用意 + 秒.往復).toFixed(1) + '秒（ためる' + 秒.待ち.toFixed(1) + '・音' + 秒.録った.toFixed(1) + '秒ぶん・用意' + 秒.用意.toFixed(1) + '・送って戻る' + 秒.往復.toFixed(1)
        + (x.門 ? '＝門の近道（' + (x.道 === 'Cloudflare' ? 'Groq が混んでいたので Cloudflare の AI' : 'Groq') + '）' : 門のわけ ? '＝近道なし: ' + 門のわけ + '・宿のサーバーで' : 秒.宿の分 != null ? '＝宿のサーバー' + Math.min(秒.宿の分, 秒.往復).toFixed(1) + '＋聞きとり' + Math.max(0, 秒.往復 - 秒.宿の分).toFixed(1) : '') + '）';
      return 仮の秒を出すか ? 秒 : null;
    }
    // 声の片を字にする道はここだけ（根幹/聞きとり）。ボイスメモのやり直しもここを通す
    // 12-18 聞きとりの近道: Cloudflare の住所では、宿の門の /_listen（Groq へ直に）を先に使う。GAS を通る往復（約4秒）がなくなる。
    //   門に GROQ_KEY がない・通れないときは、この開きの間は今の道（根幹/聞きとり）だけを使う
    // v44: 聞きとりの数（1分の窓）。Groq の無料の枠は1分10回。確定の片を先に通し、灰色の字（仮）は 仮3回・全部7回 まで、確定を待つ間と Groq の休みの間は出さない
    var 送った = [], 確定の中 = 0, 仮の休み = 0;
    function 窓の数(仮だけ) { var t = Date.now() - 60000; 送った = 送った.filter(function (x) { return x.t > t; }); return 送った.filter(function (x) { return !仮だけ || x.仮; }).length; }
    function 仮を送れるか() { return 確定の中 === 0 && Date.now() >= 仮の休み && 窓の数(true) < 3 && 窓の数(false) < 7; }
    function 仮を休む(秒) { 仮の休み = Math.max(仮の休み, Date.now() + Math.max(10, Math.min(600, +秒 || 30)) * 1000); }
    // 聞きとりの手がかり（v130・12-27）: 同じ音の字は音だけでは決まらないので、最近の会話によく出る言葉（端末の中で数える。塊/聞きとりの手がかり.js）と、この録りで直前に話した分の終わりを、声と一緒に門へ渡す。
    //   門（yado-mimi.js）が 手本に組む。言葉は 30分おきに 手のあいた時に数え直す。数えられない時（古いブラウザ・話の帳がまだ無い）は 空のままで、門の決まった語だけが効く
    var 手がかりの語 = [], 手がかりの時 = 0, 手がかりの中 = false;
    function 手がかりを数える() {
      if (手がかりの中 || Date.now() - 手がかりの時 < 18e5) return; 手がかりの中 = true;
      window.後読み係.読む('塊/聞きとりの手がかり.js', '聞きとりの手がかり').then(function () {
        (typeof requestIdleCallback === 'function' ? function (g) { requestIdleCallback(g, { timeout: 4000 }); } : function (g) { setTimeout(g, 200); })(function () {
          try {
            var 今の = Date.now(), 名々 = {}; Object.keys(登録).forEach(function (n) { 名々[n] = 1; });
            var 行 = (預かり.話 ? 預かり.話.全部() : []).filter(function (x) { return x && x.文 && x.だれ !== '知らせ' && 今の - (+x.時 || 0) < 14 * 864e5 && !/^招待\//.test(String(x.部屋 || '')); }).slice(-250);
            if (行.length) { 手がかりの語 = window.聞きとりの手がかり.選ぶ(行, 今の, 名々, 130); 手がかりの時 = 今の; }
          } catch (e) { 手がかりの時 = Date.now(); }
          手がかりの中 = false;
        });
      }).catch(function () { 手がかりの中 = false; 手がかりの時 = Date.now() - 15e5; }); // 読めなければ5分後にもう一度
    }
    setTimeout(手がかりを数える, 12000);
    function 手がかりの札(前) { return encodeURIComponent(JSON.stringify({ 語: 手がかりの語, 前: String(前 || '').slice(-60) })); }
    function wavを字に(wav, 仮, 前) {
      送った.push({ t: Date.now(), 仮: !!仮 });
      if (仮) return 字に一度(wav, true, 前);
      確定の中++;
      return 字に一度(wav, false, 前).then(function (x) { 確定の中 = Math.max(0, 確定の中 - 1); return x; }, function (e) { 確定の中 = Math.max(0, 確定の中 - 1); throw e; });
    }
    function 字に一度(wav, 仮, 前) {
      if (門の耳を使う()) return 門で字に(wav, 仮, 前).then(null, function (e) { 門の耳なし = Date.now(); /* v117: 1度の失敗で 窓を閉じるまで遅い道、にしない */ 門のわけ = /404/.test(String(e && e.message)) ? 'Cloudflare に GROQ_KEY がまだない' : String(e && e.message || e).slice(0, 40); return GASで字に(wav); });
      return GASで字に(wav);
    }
    function 門で字に(wav, 仮, 前) {
      var 止め = typeof AbortController === 'function' ? new AbortController() : null, 時計 = 止め ? setTimeout(function () { 止め.abort(); }, 15000) : null, 始め = Date.now();
      return fetch('/_listen', { method: 'POST', credentials: 'same-origin', cache: 'no-store', headers: Object.assign({ 'Content-Type': 'audio/wav', 'X-Tegakari': 手がかりの札(前) }, 仮 ? { 'X-Kari': '1' } : {}), body: wav, signal: 止め ? 止め.signal : undefined }).then(function (r) {
        clearTimeout(時計);
        if (!/json/.test(r.headers.get('content-type') || '') || !r.ok) throw new Error('門 ' + r.status);
        return r.json();
      }).then(function (j) {
        if (j && j.わけ && !j.混雑) throw new Error(String(j.わけ)); // 鍵が使えない などは今の道でもう一度
        速さの記録.push({ 道: '聞きとり（門）', 始め: 始め, 秒: +((Date.now() - 始め) / 1000).toFixed(2), 結果: 'ok' }); if (速さの記録.length > 30) 速さの記録.shift();
        つながりを記す('聞きとり（門）', 'ok');
        return { 文: j && typeof j.文 === 'string' ? j.文.trim() : '', わけ: j && j.わけ || '', 門: true, あやしい: !!(j && j.あやしい), 道: j && j.道 || (j && j.わけ ? '' : 'Groq'), 混雑: !!(j && j.混雑), 待つ秒: j && +j.待つ秒 || 0 };
      }).catch(function (e) { つながりを記す('聞きとり（門）', String(e && e.message || e)); throw e; });
    }
    function GASで字に(wav) {
      return new Promise(function (ok, ng) {
        var fr = new FileReader();
        fr.onerror = function () { ng(new Error('音を読めなかった')); };
        fr.onload = function () {
          var b64 = String(fr.result).split(',')[1] || '';
          口を呼ぶ(道の札.聞きとり.塊, 道の札.聞きとり.すること, { b64: b64, mime: 'audio/wav', 道: 'チャットと声' }, { ms: 45000, 道名: '聞きとり' }).then(function (j) {
            ok({ 文: j && typeof j.文 === 'string' ? j.文.trim() : '', わけ: j && (j.わけ || j.まちがい) || '', 道: '宿のサーバー', 混雑: /429|混んで|上限|rate|limit/i.test(String(j && (j.わけ || j.まちがい) || '')) });
          }, ng);
        };
        fr.readAsDataURL(wav);
      });
    }
    return {
      // 借りる: 前の持ち主からは取り上げる（宿の マイク.持ち主 と同じ考え）
      借りる: function (持ち主, o) {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return Promise.reject(new Error('このブラウザではマイクが使えないみたい'));
        // 許可の窓が出る前に、小窓アプリのランタン（重ねて表示）に少し隠れてもらう。Android は重なりがあると「オーバーレイを検出」で許可を押せない（橋が古いときは何もしない）
        小窓に隠れてもらう();
        if (今) { var 前 = 今; 今 = null; try { 前.器.止める(false); } catch (e) { } if (前.o.取られた) try { 前.o.取られた(); } catch (e) { } }
        var 器 = 器を作る(o || {}), 私 = { 持ち主: 持ち主, 器: 器, o: o || {} };
        手がかりを数える();
        今 = 私; if (o && o.いつも録る) 声の口.さえぎる(); // 話しはじめる時は、鳴っている声を止める（宿の声を録ってしまわないように）
        return Promise.resolve(空くまで待つ()).then(function () { if (今 !== 私) throw new Error('ほかの所がマイクを使ったよ'); return 器.始める(); }).then(function () {
          return { 止める: function (送る) { if (今 === 私) 今 = null; 器.止める(!!送る); }, 区切る: function () { }, 消音: function (b) { 器.消音(!!b); }, 耳: 器.耳 };
        }, function (e) { if (今 === 私) 今 = null; throw マイクのわけ(e); });
      },
      持ち主: function () { return 今 ? 今.持ち主 : ''; }, 書き取り中: 書き取り中, 離す: 離す,
      許可: マイクの許可, 直し方: マイクの直し方,
      秒を出すか: function (b) { if (b !== undefined) { 仮の秒を出すか = !!b; しまう書く('灰色の字の秒', 仮の秒を出すか); } return 仮の秒を出すか; },
      字にする: function (wav) { return wavを字に(wav, false); },
      控える: 声の控え.控える, 控えから消す: 声の控え.消す, 控えの受け手: 声の控え.受け手, 控えの数: 声の控え.数, 控えを今すぐ: 声の控え.今すぐ,
      _数え: function () { return { 一分: 窓の数(false), 仮: 窓の数(true), 確定の中: 確定の中, 仮の休みまで: Math.max(0, 仮の休み - Date.now()) }; },
      // v32（12-21 ケンジ「ボイスメモが 混んでいる でよく字にできない」）: スマホの文字起こし。小窓は Android の音声認識（橋の listenStart）、
      //   Chrome は Web Speech（Google の聞きとり）。サーバーを通さないので混まない。録った音は残らない（字だけ）。止めるまで続け、黙って切れたら すぐ聞き直す
      端末で聞ける: 端末の耳,
      端末で聞く: function (持ち主, o) {
        o = o || {}; var 種 = 端末の耳(); if (!種) return Promise.reject(new Error('この入口には スマホの文字起こしがないみたい'));
        if (今) { var 前 = 今; 今 = null; try { 前.器.止める(false); } catch (e) { } if (前.o.取られた) try { 前.o.取られた(); } catch (e) { } }
        var 止めた = false, 私 = null, 始 = Date.now(), 聞こえた = 0, 目 = [], 目の時 = 0, 届かず = '', 見る針 = 0;
        // v109（12-24 けんじ「ずっとオンにしてると3、4分ぐらいで、急に声を拾ってくれなくなった。押し直したらまた拾ってくれる」「抜けがないように」）:
        //   スマホの文字起こしは、始めたまま何も返さなくなることがある（終わりの知らせも来ない）。何も来ない時は、宿が自分で押し直す（立て直す）。だめが続く時だけ わけの札を出す
        //   灰色のまま 決まりの字にならずに 次の聞きとりへ移った時は、その灰色を捨てずに欄へ入れる（灰）
        var 灰 = '', 灰の時 = 0, 生き時 = Date.now(), 平値 = 0, 平の時 = 0, 立て時 = 0, 立て回 = 0, 声目 = 0, 始め直す = null;
        function 灰を入れる() { var t = 灰; 灰 = ''; if (t && o.字になった) try { o.字になった(t); } catch (e) { } }
        function 立て直す(t) { 立て時 = t; 立て回++; 声目 = 0; 目 = []; 灰を入れる(); try { 始め直す(); } catch (e) { } つながりを記す('スマホの文字起こし', '黙ったので聞き直した（' + 立て回 + '）'); }
        声の口.さえぎる();
        function 字(t, 決まり) { t = String(t || '').trim(); if (!t) return; var 今の = Date.now(); if (灰 && !決まり && 別の話か(灰, t, 今の - 灰の時)) 灰を入れる(); 灰 = 決まり ? '' : t; 灰の時 = 聞こえた = 生き時 = 今の; 立て回 = 声目 = 0; 届け(''); if (o.大きさ) o.大きさ(.8, true); try { if (決まり) { if (o.字になった) o.字になった(t); } else if (o.仮の字) o.仮の字(t); } catch (e) { } }
        // 灰色の字が、続きではなく 次の聞きとりの頭になったか: 半分より短くなって、頭の字もちがう
        function 別の話か(前, 次, 間) { return 間 > 600 && 次.length * 2 < 前.length && 前.slice(0, 2) !== 次.slice(0, 2) && 前.indexOf(次) < 0; }
        function おわり(わけ) { if (止めた) return; 止めた = true; clearInterval(見る針); 片づけを数える(700); if (今 === 私) 今 = null; if (o.おわり) try { o.おわり(String(わけ || '')); } catch (e) { } }
        function 届け(種) { if (種 === 届かず) return; 届かず = 種; if (o.届き) try { o.届き(!種, 種 === '強' ? 届かないわけ() : 種 === '長' ? 届かないわけ() : 種 ? 'まだ声が字になっていないよ（話す前なら、そのままで大丈夫）' : '', 種 === '強' || 種 === '長'); } catch (e) { } }
        // 音の目もり（小窓 v3.4 から。0.1秒に1回）: 動いていれば マイクは生きている。まったく動かない・来ないなら 届いていない
        function 目もり(v) { var t = Date.now(); 目の時 = 生き時 = t; if (!平の時 || Math.abs(v - 平値) >= .15) { 平値 = v; 平の時 = t; } if (v > 3) 声目++; 目.push([t, +v || 0]); while (目.length && t - 目[0][0] > 4000) 目.shift(); if (o.大きさ) o.大きさ(Math.max(0, Math.min(1, (v + 1) / 9)), v > 2); }
        function 見る() {
          if (止めた) return; var t = Date.now(); if (document.hidden) { 始 = 生き時 = t; 目の時 = 目の時 && t; 目 = []; return; }
          if (目の時) { // 目もりのある小窓: 黙って考えているだけなら何も言わない
            var 並 = 目.map(function (x) { return x[1]; }), 平 = 目.length > 8 && t - 目[0][0] > 3000 && Math.max.apply(null, 並) - Math.min.apply(null, 並) < .15;
            // 12-27（けんじ「しばらく話すと、話し始めのわずかな時間を聞き取ってくれない」）: 静かなだけで目もりが動かないスマホでは、考えている間も4.5秒ごとにマイクをつかみ直し、その瞬間の声を落としていた。
            //   一度でも聞こえたあとの 平ら は、12秒続くまで待つ（ほかのアプリに取られた無音は 下の silenced ですぐ分かる）。目もりが来ない時は 今までどおり すぐ
            if (平 && 聞こえた && t - Math.max(平の時, 立て時) < 12000 && !小窓のマイクの様子().silenced) 平 = false;
            var だまり = t - 目の時 > 4000 || 平;
            var 様 = だまり ? 小窓のマイクの様子() : {}; if (!だまり) 立て回 = 0; else if (始め直す && 立て回 < 3 && !様.call && !様.silenced) { if (t - Math.max(始, 立て時) > 4500) 立て直す(t); if (立て回 < 2) だまり = false; } // まず黙って2回 聞き直す。それでも来なければ 札（通話やほかのアプリが持っている時は、聞き直しても取れないので すぐ札）
            if (!だまり && 始め直す && 声目 > 60 && t - Math.max(始, 聞こえた, 立て時) > 12000) 立て直す(t); // 声は入っているのに 12秒たっても1字も来ない
            届け(だまり ? '強' : ''); if (!o.続ける && 聞こえた && t - 聞こえた > 180000) return おわり('しばらく静かだったから止めたよ'); if (届かず && t - Math.max(始, 聞こえた) > 90000) おわり('声が届かないままだったから、いったん止めたよ'); return;
          }
          if (始め直す && t - Math.max(始, 生き時, 立て時) > (聞こえた ? 20000 : 10000)) 立て直す(t); // 目もりの無い聞き方: 20秒なにも来なければ 聞き直す（黙っているだけでも害はない）
          if (聞こえた || o.続ける) { if (!o.続ける && t - 聞こえた > 180000) おわり('しばらく静かだったから止めたよ'); return; } // 一度でも字になったら、あとの黙りは 考えているだけ と見る。3分で離す
          var 経 = t - 始; if (経 > 60000) return おわり('何も聞こえないままだったから、いったん止めたよ。もう一度押してね'); 届け(経 > 18000 ? '長' : 経 > 7000 ? '弱' : '');
        }
        見る針 = setInterval(見る, 500);
        var 器, 待ち = 空くまで待つ();
        function 始める(f) { if (!待ち) return f(); 待ち.then(function () { if (!止めた) { 始 = Date.now(); try { f(); } catch (e) { おわり(String(e && e.message || e)); } } }); }
        if (種 === '小窓') {
          var b = window.YadoKomado;
          try {
            始める(function () { // 受け口は始める時に置く（前の聞きとりの遅れた知らせを、新しい方のものと取り違えない）
              window.__ykHeard = function (t, 決まり) { if (!止めた) 字(t, !!決まり); };
              // 01-02 頼まれた事: 録音の抜け。アプリの耳が切れても、許可が無い・黙り切り（続ける の時は除く）・すぐ切れるのが続く 時のほかは、その場で聞き直す
              var 継いだ時 = 0, 続け切れ = 0, 継ぎ = 0;
              window.__ykListenEnd = function (わけ) {
                if (止めた) return; var w = String(わけ || '止まった'), 様 = 小窓のマイクの様子() || {};
                if (/許可|音声認識がない/.test(w) || 様.call || (/しばらく声が聞こえなかった/.test(w) && !o.続ける) || ++継ぎ > 400) return おわり(w);
                続け切れ = Date.now() - 継いだ時 < 3000 ? 続け切れ + 1 : 0; if (続け切れ >= 4) return おわり(w);
                灰を入れる(); つながりを記す('スマホの文字起こし', '切れたので聞き直した（' + w.slice(0, 40) + '）');
                (function また() { setTimeout(function () { if (止めた) return; if (document.hidden) return また(); 継いだ時 = 生き時 = Date.now(); try { b.listenStart('ja-JP'); } catch (e) { おわり(String(e && e.message || e)); } }, document.hidden ? 700 : 続け切れ * 500); })();
              };
              window.__ykLevel = function (v) { if (!止めた) 目もり(+v); };
              b.listenStart('ja-JP');
              始め直す = function () { b.listenStart('ja-JP'); }; // 小窓は 始めるたびに 前の聞きとりを片づけてから作り直す
            });
          } catch (e) { clearInterval(見る針); return Promise.reject(e); }
          器 = { 止める: function () { 止めた = true; clearInterval(見る針); 片づけを数える(700); try { b.listenStop(); } catch (e) { } } };
        } else {
          var SR = window.SpeechRecognition || window.webkitSpeechRecognition, r = null, 回 = 0, 起きた時 = 0;
          var 耳を作る = function () {
            var 私の = r = new SR(); function よそ() { return 止めた || r !== 私の; } // 聞き直したあとに来る 前の耳の遅れた知らせは聞かない
            r.lang = 'ja-JP'; r.continuous = true; r.interimResults = true;
            r.onresult = function (e) { if (よそ()) return; for (var i = e.resultIndex; i < e.results.length; i++) { var x = e.results[i]; 字(x[0] && x[0].transcript, x.isFinal); } };
            r.onaudiostart = r.onsoundstart = function () { if (!よそ()) 生き時 = Date.now(); };
            r.onstart = function () { if (!よそ()) 生き時 = 起きた時 = Date.now(); };
            r.onspeechstart = function () { if (よそ()) return; 生き時 = Date.now(); if (o.大きさ) o.大きさ(.5, true); };
            r.onerror = function (e) { if (よそ()) return; var w = e && e.error || ''; if (/not-allowed|service-not-allowed|audio-capture|network|language-not-supported/.test(w) && !document.hidden) おわり({ 'audio-capture': 'マイクの音をとれなかったよ。ほかのアプリが使っているかも', network: 'スマホの文字起こしにつながらなかったよ', 'not-allowed': 'マイクの許可がないよ。' + マイクの直し方() }[w] || w); };
            r.onend = function () {
              if (よそ()) return; 生き時 = Date.now(); 灰を入れる(); if (++回 > 400) return おわり('長すぎた');
              // 12-27: 切れたら その場で次を聞く（前は0.25秒あけていて、話し始めが抜けた）。始めてすぐ切れた時と、すぐには始められない時だけ 0.25秒あける。画面を離れている間は待ち、戻ったら続きから
              if (!document.hidden && 生き時 - 起きた時 > 1000) try { 私の.start(); return; } catch (e) { }
              (function また() { setTimeout(function () { if (よそ()) return; if (document.hidden) return また(); try { 私の.start(); } catch (e) { おわり(String(e && e.message || e)); } }, document.hidden ? 700 : 250); })();
            };
            return r;
          };
          耳を作る();
          始め直す = function () { var 前の = r; r = null; try { 前の.abort ? 前の.abort() : 前の.stop(); } catch (e) { } setTimeout(function () { if (止めた || r) return; try { 耳を作る().start(); } catch (e) { おわり(String(e && e.message || e)); } }, 400); };
          try { 始める(function () { r.start(); }); } catch (e) { clearInterval(見る針); return Promise.reject(e); }
          器 = { 止める: function () { 止めた = true; clearInterval(見る針); 片づけを数える(300); try { r.stop(); } catch (e) { } } };
        }
        私 = { 持ち主: 持ち主, 器: 器, o: o, 端末: true }; 今 = 私;
        return Promise.resolve({ 止める: function () { if (今 === 私) 今 = null; 器.止める(); }, 種: 種 });
      },
      話し中: function () { try { return !!(今 && 今.器 && 今.器.話し中 && 今.器.話し中()); } catch (e) { return false; } },
      _休む: function (b) { 休み = !!b; }
    };
    function 端末の耳() { var b = window.YadoKomado; if (b && typeof b.listenStart === 'function') return '小窓'; if (window.SpeechRecognition || window.webkitSpeechRecognition) return 'ブラウザ'; return ''; }
  })();

  // ---------------- 画面と席（上の帯にページの札、☰ にメニュー）
  var 画面 = { 帯: null, 中: null, メニュー: null, ページ: {}, 今: '' };
  function 枠を作る(root) {
    root.innerHTML = '';
    画面.背景 = 要素('div', '土台-背景', root); // いちばん後ろ（宿の広間が描く）
    var 上 = 要素('header', '土台-上', root);
    var 上の行 = 要素('div', '土台-上の行', 上);
    要素('div', '土台-題', 上の行, '🏮 冒険者の宿・愛莉');
    画面.印 = 要素('span', '土台-印', 上の行); 画面.印.hidden = true;
    画面.印.onclick = function () { if (!画面.印.hasAttribute('data-切れ')) return; if (navigator.onLine === false) return; location.reload(); };
    window.addEventListener('online', function () { 鍵の口.門からもらう(); 見本の印(); });
    window.addEventListener('offline', function () { 見本の印(); });
    if (window.宿の版) 要素('span', '土台-版', 上の行, '版 ' + window.宿の版 + 入口の名());
    古い入口なら案内();
    画面.警告 = 要素('button', '土台-警告', 上の行); 画面.警告.hidden = true;
    画面.警告.onclick = function () { 選ぶ板.知らせる('配線のまちがい\n\n' + まちがい.map(function (m) { return '・' + (m.塊 ? '[' + m.塊 + '] ' : '') + m.どこ + ': ' + m.わけ; }).join('\n')); };
    var 三 = 要素('button', '土台-三', 上の行, '☰'); 三.setAttribute('aria-label', 'メニュー');
    // 🏮 話す: 右のランタンから開く板（チャット・声・質問箱…のタブはこの中）。閉じると部屋が見える
    画面.話す = 要素('div', '土台-話す', root); 画面.話す.hidden = true;
    var 話す頭 = 要素('div', '土台-話す頭', 画面.話す);
    画面.題 = 要素('div', '土台-話す題', 話す頭, '💬 愛莉');
    if (window.宿の版) 要素('span', '土台-版', 話す頭, '版 ' + window.宿の版 + 入口の名()); // 経験の帳 L-142: 見えている版で、直ったかを確かめる
    var 閉 = 要素('button', '土台-話す閉', 話す頭, '✕'); 閉.setAttribute('aria-label', '閉じる'); 閉.onclick = function () { 話すを開く(false); };
    画面.帯 = 要素('nav', '土台-札たち', 画面.話す);
    // 12-18 ケンジ「チャット引っ込めて、窓とどうしても被る」: 広い画面では、チャットの板の左のへりを引いて幅を変えられる（端末に覚える）。
    //   へりを2回押すと いちばん細く／元の幅。幅を知りたい塊は 道具.画面.話すの幅() の1か所から読む（横）
    (function () {
      var 縁 = 要素('div', '土台-話す縁', 画面.話す); 縁.setAttribute('aria-hidden', 'true'); 縁.title = '引くと、チャットの幅が変わる（2回押すと元の幅）';
      var 押し = null, 待ち = 0;
      function 知らせる() { if (待ち) return; 待ち = requestAnimationFrame(function () { 待ち = 0; try { window.dispatchEvent(new Event('resize')); } catch (e) { } }); }
      // v120: 窓と並んでいる時は 割合を、チャットだけの時は px を変える（別々に覚える）
      function 幅にする(w, 覚える) { if (並んでいるか()) 話す.割[並ぶ形()] = +(並ぶ幅の挟み(w) / window.innerWidth).toFixed(4); else 話す.幅 = 話す幅の挟み(w); 話す幅を塗る(); 知らせる(); if (覚える) 幅を覚える(); }
      function 幅を覚える() { if (並んでいるか()) しまう書く('並ぶ割-' + 並ぶ形(), 話す.割[並ぶ形()]); else しまう書く(幅の鍵, 話すの幅()); }
      縁.addEventListener('pointerdown', function (e) { if (e.button > 0) return; e.preventDefault(); 押し = { x: e.clientX, 元: 話すの幅() }; 話す.動いた = false; 縁.setAttribute('data-引き', '1'); try { 縁.setPointerCapture(e.pointerId); } catch (x) { } });
      縁.addEventListener('pointermove', function (e) { if (!押し || (!話す.動いた && Math.abs(e.clientX - 押し.x) < 3)) return; 話す.動いた = true; 幅にする(押し.元 - (e.clientX - 押し.x), false); });
      function 離した() { if (!押し) return; 押し = null; 縁.removeAttribute('data-引き'); if (話す.動いた) 幅を覚える(); }
      縁.addEventListener('pointerup', 離した); 縁.addEventListener('pointercancel', 離した);
      縁.addEventListener('dblclick', function () { if (並んでいるか()) { 話す.割[並ぶ形()] = 0; 話す幅を塗る(); 知らせる(); 幅を覚える(); return; } var 今 = 話すの幅(); if (今 > 話す幅.細い + 20) { しまう書く(幅の鍵 + '前', 今); 幅にする(話す幅.細い, true); } else 幅にする(しまう読む(幅の鍵 + '前', 話す幅.既定), true); });
      window.addEventListener('resize', function () { if (!押し) 話す幅を塗る(); });
      話す幅を塗る();
    })();
    画面.灯 = 要素('button', '土台-灯', root); 画面.灯.setAttribute('aria-label', 'チャットを開く'); 画面.灯.setAttribute('data-払いなし', '1');
    画面.灯.innerHTML = '<svg viewBox="0 0 22 32" aria-hidden="true"><path d="M8 2.5h6M11 2.5v3" stroke="#f6e7c4" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M4.5 6.5h13l-1.5 3h-10z" fill="#3b2412" stroke="#f6e7c4" stroke-width=".8"/><rect x="5" y="9.5" width="12" height="14" rx="3" fill="#ffd27a" stroke="#3b2412" stroke-width="1.6"/><ellipse cx="11" cy="16.5" rx="3.6" ry="5" fill="#fff3c4"/><path d="M11 12.6c2 2.1 2 4.4 0 6.3c-2-1.9-2-4.2 0-6.3z" fill="#f08a24"/><path d="M8.3 9.8v13.4M13.7 9.8v13.4" stroke="#3b2412" stroke-width=".9"/><path d="M6 23.5h10l1.5 3h-13z" fill="#3b2412" stroke="#f6e7c4" stroke-width=".8"/></svg>';
    // ランタンは 木札（下の 木札にする。しまった窓のタブと同じ部品）。場所は しまう '灯のy'・'灯のy横'
    木札にする(画面.灯, { 名: '灯', 端: '右', はじめ: 0.44, 読む: function (向) { return しまう読む(向 === '横' ? '灯のy横' : '灯のy', null); }, 書く: function (向, y) { しまう書く(向 === '横' ? '灯のy横' : '灯のy', y); },
      置いた: function (y) { 画面.灯.dispatchEvent(new CustomEvent('置いた', { detail: y })); }, 押す: function () { 話すを開く(画面.話す.hidden); } });
    // 12-18 ケンジ: チャットを開いている間、チャットの外の余白（宿の部屋）をさわったら閉じる。ランタン・窓・札・メニュー・浮いている子は別
    root.addEventListener('click', function (e) {
      if (!画面.話す || 画面.話す.hidden) return;
      if (document.documentElement.getAttribute('data-並び窓') === '分') return; // v116: 左に宿・右に窓とチャットを並べている間は、宿の部屋を押しても閉じない（みんなを見ながら使う形。閉じるのは ✕ とランタン）
      if (枠の外を押したか(e, function (t) { return t === root || t === document.body || !!(画面.背景 && 画面.背景.contains(t)); })) 話すを開く(false);
    });
    画面.メニュー = 要素('div', '土台-メニュー', root); 画面.メニュー.hidden = true;
    三.onclick = function () { メニューを開く(); };
    // メニューの外をさわると閉じる（☰・メニューの中・宿の上に浮かぶもの・木札 は除く。木札は、引いて動かしている途中で小窓が閉じないように。押した時は 木札の側で閉じる）
    document.addEventListener('pointerdown', function (e) { var t = e.target; if (画面.メニュー.hidden || 画面.メニュー.contains(t) || 三.contains(t) || (t.closest && t.closest('.木札')) || (画面.上 && 画面.上.contains(t))) return; メニューを開く(false); }, true);
    // 開いた直後の押しは数えない（マスコットを指で離した瞬間に開くので、その指の「押した」がメニューの中に落ちる）。品も帯も、メニューの中は全部ここ1か所で止める
    画面.メニュー.addEventListener('click', function (e) { if (Date.now() - メニューを開いた時 < 450) { e.stopPropagation(); e.preventDefault(); } }, true);
    画面.中 = 要素('main', '土台-中', 画面.話す);
    画面.左棒 = 要素('nav', '土台-左棒', 画面.話す); 画面.左棒.setAttribute('aria-label', '左のメニュー');
    画面.窓置き = 要素('div', '土台-窓置き', root);
    画面.上 = 要素('div', '土台-浮き', root);
    警告を描く();
  }
  var 話す = { 閉じ時計: 0, 割: {} };
  // ---------------- 木札（v84 12-23 けんじ「最小化したタブも木に。ずっと木でサイズも変わらず」「このタブも動かせるように。ランタンと同じ部品にできる？」）
  //   右のランタンと、左のしまった窓のタブは、これ1つから作る。形と色は 骨組み.css・飾り.css の .木札（小窓アプリは WoodTab.java が同じ数字で描く）
  //   上下に引いて動かせる。少ししか動かなければ「押した」。覚えるのは キーボードの無い高さの何割（8〜92%）で、縦と横は別々。
  //   キーボードに隠れる時だけ見える所まで上げ、閉じたら覚えた所へ戻す（v67 12-23 けんじ「移動した位置になるようにしたいな」）
  //   o = { 名: 側を覚える鍵, 端: '左'|'右'（はじめの側）, はじめ: 何割, 読む(向き), 書く(向き, 何割), 押す(), 置いた(何割) }
  //   01-02 左右どちらの端にも付く。引くと指に付いて動き、離すと近い端へ。側は 1枚ずつ・縦と横で別に しまう '木札の側' に覚え、まだの札は「いつも付く側」（しまう 'tabSide'）、それも無ければ o.端
  //     ほかの札の上へ引くと場所を入れかえる。高さの覚えが重なった札は、見える所だけ となりへずらす（覚えは変えない）
  var 木札 = { 全高: {}, 全部: [], 指の端末: null, 後: null };
  // 手ざわりの数は ここだけ（引き始め px・投げ ms・止まったと見る ms・端のゴム・着く時・しまう時・札の間 px）
  木札.手 = { 引き始め: 8, 横へ移る: 24, 投げ: 160, 止まり: 70, ならし: 40, ゴム: 60, ゴムの伸び: 110, 着く: 320, 着く形: 'cubic-bezier(.2,1.35,.45,1)', しまう: 230, しまう形: 'cubic-bezier(.3,.7,.3,1)', 間: 66, 開く: 300, 開く形: 'cubic-bezier(.2,.8,.3,1)', 札替え: 240, 札の割: .5 }; // 開く = 木札から窓へ広がる ／ 札替え・札の割 = 左右の払いで となりの札へ（幅の何割で替わるか）
  木札.ゴム = function (v, 下, 上) { var g = 木札.手; return v < 下 ? 下 - (下 - v) * g.ゴム / (下 - v + g.ゴムの伸び) : v > 上 ? 上 + (v - 上) * g.ゴム / (v - 上 + g.ゴムの伸び) : v; };
  木札.動かすか = function () { return !document.documentElement.hasAttribute('data-軽く') && !重さの口.入('動き') && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); };
  木札.側か = function (v) { return v === '左' || v === '右' ? v : ''; };
  木札.いつも = function () { return 木札.側か(しまう読む('tabSide', null)); };
  木札.いつもにする = function (側, 残す) { if (!木札.側か(側)) return false; しまう書く('tabSide', 側); if (!残す) { しまう書く('木札の側', {}); 木札.全部.forEach(function (x) { x.側を忘れる(); }); } 木札.置き直す(); return true; }; // 1枚ずつの側は消す。高さはそのまま
  木札.指か = function () { if (木札.指の端末 === null) 木札.指の端末 = !!window.YadoKomado || !!(window.matchMedia && matchMedia('(pointer:coarse)').matches); return 木札.指の端末; };
  木札.全高さ = function () { var h = innerHeight || 640; if (!木札.指か()) return h; return (木札.全高[innerWidth] = Math.max(木札.全高[innerWidth] || 0, h)); };
  木札.見える下 = function () { var vv = window.visualViewport, h = innerHeight || 640; return 木札.指か() && vv && (vv.scale || 1) < 1.05 ? Math.min(h, vv.height + vv.offsetTop) : h; };
  木札.挟む = function (y) { return +Math.min(0.92, Math.max(0.08, y)).toFixed(4); };
  木札.置き直す = function () { 木札.全部 = 木札.全部.filter(function (x) { return x.b.isConnected; }); 木札.全部.forEach(function (x) { x.置く(); }); 木札.ほどく(); };
  木札.知らせる = function () { try { window.dispatchEvent(new Event('木札が動いた')); } catch (e) { } };
  // 札の中心が下がれる所まで。その側の端に 窓の帯（‹ や ✕）がある間は、帯の上で止める（覚えは変えない。ランタンには使わない）
  木札.底 = function (側) {
    var 下 = 木札.見える下(), 底 = 下 - 38;
    Array.prototype.forEach.call(document.querySelectorAll('.土台-ページ[data-窓]:not([hidden])>.wk-帯'), function (e) { var r = e.getBoundingClientRect(); if (r.height && r.top > 下 / 2 && (側 === '左' ? r.left < 32 : r.right > innerWidth - 32)) 底 = Math.min(底, r.top - 34); });
    return 底;
  };
  // その側で、ほかの札に重ならない いちばん近い中心（px）。塞 = もう置いてある中心の並び
  木札.空き = function (望む, 塞, 側) {
    var 間 = 木札.手.間, 上 = 38, 下 = Math.max(上, 側 ? 木札.底(側) : 木札.見える下() - 38), 良 = null;
    function よい(y) { return y >= 上 && y <= 下 && !塞.some(function (t) { return Math.abs(t - y) < 62; }); }
    if (側) 望む = Math.min(望む, 下);
    if (!塞.some(function (t) { return Math.abs(t - 望む) < 62; })) return 望む;
    塞.forEach(function (t) { [t - 間, t + 間].forEach(function (y) { if (よい(y) && (良 == null || Math.abs(y - 望む) < Math.abs(良 - 望む))) 良 = y; }); });
    return 良 == null ? 望む : 良;
  };
  木札.ほどく = function () { // 灯 → 今置いた札 → ほか の順に場所を取る
    ['左', '右'].forEach(function (側) {
      var 塞 = []; 木札.全部.filter(function (x) { return x.b.isConnected && !x.b.hidden && !x.b.hasAttribute('data-畳') && !x.仮か() && x.側() === 側; }).sort(function (a, b) { return 順(a) - 順(b); }).forEach(function (x) { var y = x.中(), z = 木札.空き(y, 塞, x.b === 画面.灯 ? '' : 側); x.ずらす(z); 塞.push(z); });
    });
    function 順(x) { return x.b === 画面.灯 ? 0 : x.b === 木札.後 ? 1 : 2; }
    木札.知らせる();
  };
  function 木札にする(b, o) {
    var 押し = null, 引いた時 = 0, 覚え = {}, 覚え側 = {}, 仮 = null, 見せ = null, 鍵 = o.名 || ''; // 仮 = まだ だれも置いていない間だけの、よけた高さ（覚えない）・見せ = 並べて見せる間だけの中心 px（覚えない）
    ['縦', '横'].forEach(function (k) { var v = o.読む(k); if (typeof v === 'number' && isFinite(v)) 覚え[k] = 木札.挟む(v); });
    (function () { var t = 鍵 && (しまう読む('木札の側', {}) || {})[鍵]; if (t) ['縦', '横'].forEach(function (k) { if (木札.側か(t[k])) 覚え側[k] = t[k]; }); })();
    function 向き() { return innerWidth > 木札.全高さ() ? '横' : '縦'; }
    function 今の覚え() { var v = 覚え[向き()]; if (v == null) v = 覚え.縦; return v == null ? (仮 == null ? 木札.挟む(o.はじめ) : 仮) : v; }
    function 今の側() { return 覚え側[向き()] || 覚え側.縦 || 木札.いつも() || o.端; }
    function 側を覚える(側) { 覚え側[向き()] = 側; if (!鍵) return; var t = しまう読む('木札の側', {}) || {}; t[鍵] = { 縦: 覚え側.縦, 横: 覚え側.横 }; しまう書く('木札の側', t); }
    function 端を塗る() { var 側 = 今の側(); if (b.getAttribute('data-端') !== 側) b.setAttribute('data-端', 側); }
    function 見える中(中) { return Math.max(30, Math.min(中, 木札.見える下() - 38)); }
    function 帯の上で(中) { return 鍵 === '灯' ? 見える中(中) : Math.max(30, Math.min(中, 木札.底(今の側()))); }
    function 塗る(中) { 中 = 見える中(中); b.style.top = Math.round(中 - 30) + 'px'; var y = (中 / 木札.全高さ()).toFixed(4); if (b.getAttribute('data-y') !== y) b.setAttribute('data-y', y); return 中; }
    function 置く() { if (押し && 押し.動いた) return; 端を塗る(); 塗る(帯の上で(見せ == null ? 今の覚え() * 木札.全高さ() : 見せ)); }
    function 置き直す() { 置く(); 木札.ほどく(); }
    function 覚える(y) { var k = 向き(); y = 木札.挟む(y); 覚え[k] = y; o.書く(k, y); return y; }
    function なめらかに() { b.setAttribute('data-よけ', '1'); clearTimeout(b.よけ針); b.よけ針 = setTimeout(function () { b.removeAttribute('data-よけ'); }, 400); }
    b.classList.add('木札'); 端を塗る();
    b.よける = function (y) { if (押し || 覚え[向き()] != null || 覚え.縦 != null) return false; y = y == null ? null : 木札.挟む(y); if (y === 仮) return true; 仮 = y; 置き直す(); return true; }; // 置いた所があれば 何もしない（false）
    b.高さにする = function (y, 全) { if (+全 > 100) 木札.全高[innerWidth] = +全; if (y != null && isFinite(+y)) 覚える(+y); 置き直す(); if (+全 > 100) 木札.置き直す(); }; // 小窓のアプリが持つ高さに合わせる（小窓の橋）
    b.高さ = function () { var r = { 縦: 覚え.縦 == null ? 木札.挟む(o.はじめ) : 覚え.縦 }; if (覚え.横 != null) r.横 = 覚え.横; return r; };
    b.側にする = function (側) { if (!木札.側か(側) || 押し && 押し.動いた) return false; if (覚え側[向き()] !== 側) 側を覚える(側); 置き直す(); return true; };
    b.側 = function () { var r = { 縦: 覚え側.縦 || 木札.いつも() || o.端 }; if (覚え側.横) r.横 = 覚え側.横; return r; };
    b.見せる所 = function (中) { 見せ = 中; なめらかに(); 置く(); }; // 並べて見せる間だけ（null で覚えた所へ）
    var 自 = { b: b, 置く: 置く, 側: 今の側, 仮か: function () { return 見せ != null || !!(押し && 押し.動いた); }, 中: function () { return 帯の上で(今の覚え() * 木札.全高さ()); }, 側を忘れる: function () { 覚え側 = {}; }, 覚える: 覚える,
      ずらす: function (中) { if (!(押し && 押し.動いた)) 塗る(中); }, よけて: function (中) { なめらかに(); 塗る(中); } };
    // 引いている札の下に来た、ほかの札（ランタンは動かさない）
    function 下の札(側, 中, 近) { return 木札.全部.filter(function (x) { return x !== 自 && x.b !== 画面.灯 && x.b.isConnected && !x.b.hasAttribute('data-畳') && !x.仮か() && x.側() === 側 && Math.abs(x.中() - 中) < 近; }).sort(function (a, b) { return Math.abs(a.中() - 中) - Math.abs(b.中() - 中); })[0] || null; }
    function よけを戻す() { if (押し && 押し.相手) { 押し.相手.よけて(押し.相手.中()); 押し.相手 = null; } }
    b.addEventListener('pointerdown', function (e) { if (e.button > 0) return; var r = b.getBoundingClientRect(); 押し = { x: e.clientX, y: e.clientY, 左: r.left, 元: r.top + r.height / 2, 元側: 今の側(), 動いた: false, 相手: null, 前x: e.clientX, 時: e.timeStamp, 速: 0 }; try { b.setPointerCapture(e.pointerId); } catch (x) { } });
    b.addEventListener('pointermove', function (e) {
      if (!押し) return; var dx = e.clientX - 押し.x, dy = e.clientY - 押し.y, 全 = 木札.全高さ(), 手 = 木札.手;
      if (!押し.動いた && Math.abs(dy) < 手.引き始め && Math.abs(dx) < 手.引き始め) return;
      var dt = Math.max(1, e.timeStamp - 押し.時), a = Math.min(1, dt / 手.ならし); 押し.速 = 押し.速 * (1 - a) + (e.clientX - 押し.前x) / dt * a; 押し.前x = e.clientX; 押し.時 = e.timeStamp;
      押し.動いた = true; b.setAttribute('data-引き', '1'); var 望む = 押し.元 + dy; 押し.今 = 塗る(Math.min(全 * 0.92, Math.max(全 * 0.08, 望む)));
      押し.x今 = 木札.ゴム(押し.左 + dx, 0, innerWidth - 32); b.style.transform = 'translate(' + (押し.x今 - 押し.左).toFixed(1) + 'px,' + (木札.ゴム(望む, 全 * 0.08, 全 * 0.92) - Math.min(全 * 0.92, Math.max(全 * 0.08, 望む))).toFixed(1) + 'px)';
      var 側 = 押し.x今 + 16 < innerWidth / 2 ? '左' : '右', t = b !== 画面.灯 && 側 === 押し.元側 ? 下の札(側, 押し.今, 30) : null;
      if (t !== 押し.相手) { よけを戻す(); if (t) { 押し.相手 = t; t.よけて(押し.元); } }
    });
    function 離した(e) {
      var p = 押し; if (!p) return; b.removeAttribute('data-引き'); if (!p.動いた) { 押し = null; return; }
      引いた時 = Date.now(); var 手 = 木札.手, dx = e.clientX - p.x, 速 = e.type === 'pointercancel' || e.timeStamp - p.時 > 手.止まり ? 0 : p.速, 着 = p.x今 + 16 + 速 * 手.投げ, 側 = Math.abs(dx) < 手.横へ移る ? p.元側 : 着 < innerWidth / 2 ? '左' : '右', 全 = 木札.全高さ(), 前 = b.getBoundingClientRect(), t = b !== 画面.灯 && 側 === p.元側 ? 下の札(側, p.今, 30) : null, y = p.今;
      押し = null; 見せ = null;
      if (t) { y = t.中(); t.覚える(p.元 / 全); } // 入れかえ
      else { var 塞 = 木札.全部.filter(function (x) { return x !== 自 && x.b.isConnected && !x.b.hasAttribute('data-畳') && (b !== 画面.灯 || x.b === 画面.灯) && x.側() === 側; }).map(function (x) { return x.中(); }); y = 木札.空き(y, 塞, b === 画面.灯 ? '' : 側); }
      if (側 !== p.元側) 側を覚える(側);
      木札.後 = b; y = 覚える(y / 全); b.style.transform = ''; 木札.置き直す();
      var 後 = b.getBoundingClientRect(); if (b.animate && 木札.動かすか() && (Math.abs(前.left - 後.left) > 1 || Math.abs(前.top - 後.top) > 1)) b.animate([{ transform: 'translate(' + (前.left - 後.left) + 'px,' + (前.top - 後.top) + 'px)' }, { transform: 'none' }], { duration: 手.着く, easing: 手.着く形 });
      b.setAttribute('data-y', y.toFixed(4)); if (o.置いた) o.置いた(y); if (側 !== p.元側) b.dispatchEvent(new CustomEvent('側を替えた', { detail: 側 }));
    }
    b.addEventListener('pointerup', 離した); b.addEventListener('pointercancel', 離した);
    b.addEventListener('click', function () { if (Date.now() - 引いた時 < 400) return; if (画面.メニュー && !画面.メニュー.hidden) メニューを開く(false); o.押す(); });
    b.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    b.tabIndex = -1; b.addEventListener('focus', function () { b.blur(); }); // v129: 木札はカーソルを受けない（押したあと 空白や Enter で もう1度押したことにならない・矢印で止まらない）
    if (!木札.聞いた) { 木札.聞いた = true; window.addEventListener('resize', 木札.置き直す); if (window.visualViewport) window.visualViewport.addEventListener('resize', 木札.置き直す); }
    木札.全部.push(自); 置き直す();
    return b;
  }
  // ---------------- ランタンのよけ（v108 12-24 けんじ「宿全体を見てみて」）: 窓のボタンや字の上に ランタンが乗っていたら、空いている高さへ よける
  //   ・よけるのは、まだ1度も引いて動かしていない時だけ（置いた所・小窓のアプリが持つ所は変えない）。チャットの板・メニューが開いている間も動かさない
  //   ・今の所が空いていれば動かない（ちょこちょこ動かない）。窓を開けた時と閉じた時は、いつもの高さから考え直す
  //   ・v158 12-29 軽く: 見る点は 13px おきの段で使い回し・いつもの高さに近い所から順に見て 空きが見つかったら終わり・6ms ごとに手を離す（番が変わったら途中でやめる）。よりよい所が無かった時は 15秒 探し直さない
  var 灯よけ = { 針: 0, はじめから: false, 番: 0, 無: null };
  灯よけ.重さ = function (x, y) { // この点の下に 押す物があれば 10、字があれば 4
    var e = document.elementFromPoint(x, y); if (e && 画面.灯.contains(e)) { var L = document.elementsFromPoint(x, y); e = null; for (var i = 0; i < L.length && !e; i++) if (!画面.灯.contains(L[i])) e = L[i]; }
    while (e && e.shadowRoot) { var 奥 = e.shadowRoot.elementFromPoint(x, y); if (!奥 || 奥 === e) break; e = 奥; }
    if (!e || !e.closest) return 0; if (e.closest('button,a,input,textarea,select,label,summary,[role="button"],.wk-角')) return 10;
    for (var c = e.firstChild; c; c = c.nextSibling) if (c.nodeType === 3 && c.nodeValue.trim()) { var g = document.createRange(); g.selectNodeContents(c); var 箱々 = g.getClientRects(); for (var j = 0; j < 箱々.length; j++) if (x >= 箱々[j].left - 3 && x <= 箱々[j].right + 3 && y >= 箱々[j].top - 6 && y <= 箱々[j].bottom + 6) return 4; }
    return 0;
  };
  灯よけ.点 = function (中, 段々) { var s = 0; [-26, -13, 0, 13, 26].forEach(function (d) { var y = 中 + d, v = 段々 && 段々[y]; if (v == null) { v = 0; [6, 18, 30].forEach(function (x) { v += 灯よけ.重さ(画面.灯.getAttribute('data-端') === '左' ? x : innerWidth - x, y); }); if (段々) 段々[y] = v; } s += v; }); return s; };
  灯よけ.見る = function () {
    if (重さの口.入('灯')) return;
    var b = 画面.灯, 新 = 灯よけ.はじめから; 灯よけ.はじめから = false; if (!b || !b.isConnected || document.hidden || !画面.話す.hidden || (画面.メニュー && !画面.メニュー.hidden)) return;
    if (木札.見える下() < 木札.全高さ() - 120 || !b.よける(新 ? null : +b.getAttribute('data-y'))) return; // キーボードが出ている間は そのまま
    var 全 = 木札.全高さ(), r = b.getBoundingClientRect(), 今 = r.top + r.height / 2, 良 = 今, 点 = 灯よけ.点(今); if (!点) return;
    var w = 上の窓(), 印 = [w ? w.名 : '', innerWidth, 全, Math.round(今), 点].join(), 時 = performance.now(), 番 = ++灯よけ.番; if (!新 && 灯よけ.無 && 灯よけ.無.印 === 印 && 時 - 灯よけ.無.時 < 15000) return;
    var 列 = [], 段々 = {}, i = 0; for (var y = Math.ceil(全 * 0.08); y <= 全 * 0.92; y += 13) 列.push(y); // 木札.挟む が置ける所だけを見る（外を選ぶと、挟まれて ✕ の上に戻る）
    列.sort(function (a, b) { return Math.abs(a - 全 * 0.44) - Math.abs(b - 全 * 0.44); });
    (function 続き() {
      if (番 !== 灯よけ.番 || !b.isConnected || document.hidden || !画面.話す.hidden) return;
      for (var 始 = performance.now(); i < 列.length && 点; i++) { if (performance.now() - 始 > 6) return void setTimeout(続き, 16); var t = 灯よけ.点(列[i], 段々); if (t < 点) { 点 = t; 良 = 列[i]; } }
      灯よけ.無 = 良 === 今 ? { 印: 印, 時: performance.now() } : null; if (良 === 今) return;
      b.setAttribute('data-よけ', '1'); b.よける(良 / 全); clearTimeout(灯よけ.印); 灯よけ.印 = setTimeout(function () { b.removeAttribute('data-よけ'); }, 400);
    })();
  };
  灯よけ.予約 = function (ms, 新) { if (重さの口.入('灯')) return; if (新) 灯よけ.はじめから = true; 灯よけ.番++; clearTimeout(灯よけ.針); 灯よけ.針 = setTimeout(function () { try { 灯よけ.見る(); } catch (e) { } }, ms); };
  灯よけ.窓が変わった = function () { 灯よけ.予約(600, true); setTimeout(function () { 灯よけ.予約(0); }, 2200); }; // 2回目は 中身が後から届いた分
  document.addEventListener('scroll', function () { 灯よけ.予約(500); }, { capture: true, passive: true });
  document.addEventListener('click', function () { 灯よけ.予約(700); }, true);
  // チャットの板の幅（px）。狭い画面はいつもどおり 右から 600px まで（ランタンの分だけ残す）。広い画面（900px〜）は覚えた幅（はじめは 440px）
  // v40: 並び（Duet の形か前の形か）。?並び=前 / ?並び=duet はこの窓だけ。決めは しまう '並び'
  var 並び = (function () { var m = /[?&]並び=(前|duet)/.exec(decodeURIComponent(location.search || '')); var v = m ? m[1] : しまう読む('並び', 'duet'); return v === '前' ? '前' : 'duet'; })();
  document.documentElement.setAttribute('data-並び', 並び);
  var 棒の名 = { 知識の書庫: '書庫' };
  var タブで開く塊 = []; // v84（12-23 けんじ「書庫は左側のメニューに入れちゃおうかな」「進捗はもういらない」）: 書庫も 左のメニューから窓で開く。タブは チャットだけなので 下の棒は出さない
  var 話す幅 = 並び === 'duet' ? { 広い: 900, 細い: 360, 既定: 820, 最大: 1200, 割: 0.8 } : { 広い: 900, 細い: 340, 既定: 440, 最大: 600, 割: 0.6 };
  var 幅の鍵 = 並び === 'duet' ? '話す幅2' : '話す幅';
  function 話す幅の挟み(w) { var vw = window.innerWidth || 360; w = +w; if (!isFinite(w)) w = 話す幅.既定; return Math.round(Math.max(話す幅.細い, Math.min(話す幅.最大, vw * 話す幅.割, w))); }
  // v120（12-25 夜 けんじ「チャットがサイズ変えられなくなって見づらい」「宿のウィンドウの中が半分になる感じ」「チャット欄はPCだと出る幅がいじれるかんじ。前みたいに」）:
  //   わけ: ブラウザを 110% に拡大すると、画面半分の宿は 960 → 873px になり、「900px から広い画面」の決めを下回って、幅は 600px に固定・へりは消える・窓とも並ばない、になっていた。
  //   直し: マウスで使う画面は 640px から 広い画面に数える（スマホ・小窓・横にしたスマホは今までどおり）。幅は2つを別々に覚える: チャットだけの時の幅（px・前からの物）と、窓と並んでいる時の割合（はじめは半分ずつ）
  var マウス = window.matchMedia ? matchMedia('(hover:hover) and (pointer:fine)') : { matches: false };
  function 小さく使う所か() { return document.documentElement.hasAttribute('data-小窓') || (window.innerHeight || 0) < 500; }
  function 幅をいじれるか() { var vw = window.innerWidth || 360; return vw >= 話す幅.広い || (vw >= 640 && マウス.matches && !小さく使う所か()); }
  function 並べられるか() { return !一つ窓 && 幅をいじれるか() && !小さく使う所か(); }
  function 並んでいるか() { return 並べられるか() && !!上の窓(); }
  // 窓と並んでいる時のチャットの幅。画面半分（1400 より狭い）= 宿の半分、全画面 = 右半分のそのまた半分。引いて変えた割合は 半分・全画面で別に覚える。窓には 320 を必ず残す
  function 並ぶ形() { return (window.innerWidth || 0) >= 1400 ? '全' : '半'; }
  function 並ぶ幅の挟み(w) { var vw = window.innerWidth || 640; return Math.round(Math.max(Math.min(360, vw - 320), Math.min(vw - 320, w))); }
  function 並ぶ幅() { var vw = window.innerWidth || 640, 形 = 並ぶ形(), 割 = 話す.割[形]; if (割 === undefined) 割 = 話す.割[形] = +しまう読む('並ぶ割-' + 形, 0) || 0; return 並ぶ幅の挟み(割 ? vw * 割 : 形 === '全' ? Math.max(380, vw / 4) : vw / 2); }
  function 話すの幅() { var vw = window.innerWidth || 360; if (!幅をいじれるか()) return Math.min(600, vw - 32); return 並んでいるか() ? 並ぶ幅() : 話す幅の挟み(話す.幅 != null ? 話す.幅 : しまう読む(幅の鍵, 話す幅.既定)); }
  // v116（12-25 けんじ「大きくしてる窓が チャットに被る。自動で左の残り枠に」「フルで使うときは、右半分にチャットとウィンドウ、左半分は宿の中」）:
  //   チャットを開いている間に 窓を置いてよい所（席）は ここ1か所で決める。窓は 窓の枠 が、宿の部屋は 宿の広間 が、同じここから読む。返り値 = { 左, 右（画面の px）, 分（左に宿を見せるか）} か、並べない時は null
  //   画面半分: チャットの左の残り全部。全画面: 画面のまん中からチャットまで（窓に 380 は残す。左の宿が 360 より狭くなるなら 宿は出さない）。スマホ・小窓・横にしたスマホ は 並べない（今までどおり）
  function 窓の席() {
    if (!画面.話す || 画面.話す.hidden || !並べられるか()) return null;
    var vw = window.innerWidth, 空 = vw - 並ぶ幅(), 左 = 並ぶ形() === '全' ? Math.min(Math.round(vw / 2), 空 - 380) : 0; if (左 < 360) 左 = 0;
    return { 左: 左, 右: 空, 分: 左 > 0 };
  }
  // チャットと窓が 画面の右でふさいでいる幅（px）。宿の部屋は この左に描く
  function 右の幅() { if (画面.話す.hidden) return 0; var s = 窓の席(); return s && s.分 && 上の窓() ? window.innerWidth - s.左 : 話すの幅(); }
  // html の data-並び窓: 分 = 左に宿・右に窓とチャット ／ 覆 = 窓とチャットで宿が見えない（部屋の動きを休ませる） ／ 無し
  function 並びを塗る() {
    var d = document.documentElement, s = 窓の席(), w = s && 上の窓(), v = '';
    if (w) v = Object.keys(画面.ページ).some(function (k) { var q = 画面.ページ[k]; return q.窓 && q.窓.状態() === '開き' && q.箱.getAttribute('data-席') === '覆'; }) ? '覆' : s.分 ? '分' : '';
    if (v) { if (d.getAttribute('data-並び窓') !== v) d.setAttribute('data-並び窓', v); } else d.removeAttribute('data-並び窓');
    d.style.setProperty('--右の幅', (画面.話す.hidden ? 話すの幅() : 右の幅()) + 'px');
  }
  // 窓が開く・閉じる・小さくなる でも幅が変わるので、変わったら resize を1回出して、幅を見ている物（窓・部屋・チャットの中）に並べ直してもらう
  function 話す幅を塗る() {
    var d = document.documentElement, w = 話すの幅(), 前 = 話す.塗った; d.toggleAttribute('data-幅いじれる', 幅をいじれるか()); 話す.塗った = w; if (前 !== w) d.style.setProperty('--話す幅', w + 'px'); 並びを塗る();
    if (前 && 前 !== w && !話す.知らせ待ち) 話す.知らせ待ち = requestAnimationFrame(function () { 話す.知らせ待ち = 0; try { window.dispatchEvent(new Event('resize')); } catch (e) { } });
  }
  // ---------------- 左のメニュー（v63）。左の品はメニューの品の表から鍵で引く（名前も押した時の動きも マスコットメニューと同じ物）。ボタンは1組だけで、置き場が替わる
  //   v67（12-23 けんじ「パソコンの…チャット画面はスマホと同じ見た目にしようか」）: 幅で形を分けない。いつも 下の棒にタブ3つ、チャットの一覧の左に この細い棒（左棒）。一覧が見えていない間とほかのページでは出さない
  //   要る幅: 板の横に この幅が空いているか 窓の席（v116）があれば 窓をそこに収める。空いていなければ、板を閉じて窓を見せ、窓の ‹ 戻る で板にもどる（✕ は閉じるだけ）
  var 左の品 = [{ 鍵: '朝の作戦会議/朝の作戦会議', 頁: '朝の作戦会議', 要る幅: 640 }, { 鍵: 'いっしょに書く/いっしょに書く', 頁: 'いっしょに書く', 絵: '✍️', 要る幅: 640 }, { 鍵: '仕事道具/ボード', 頁: '仕事道具', 要る幅: 640 }, { 鍵: '知識の書庫/知識の書庫', 頁: '知識の書庫', 名: '書庫', 絵: '📚', 要る幅: 640, 初めから: true }];
  // v96（12-23 けんじ「このチャットの木の板に縦に並ぶメニュー、自分で編集できるようにしたいな。マスコットメニューみたいにさ」）: 上の表は 初めの並びと、短い名・開き方だけ。
  //   何をどの順で出すかは メニュー の塊（左の板）が持ち、端末どうしでそろえる。ここは並べて押すだけ。下の ✏ は、全部外しても残る
  var 左 = { 押し中: false, 幅: 0, 歩み: false, 時: 0, 形: '' }, 左の表 = {}; 左の品.forEach(function (x) { 左の表[x.鍵] = x; });
  // ページが 道具.画面.左に据える(true) と言った時（チャットの一覧が見えている）時だけ 左棒を出す
  function 据えを塗る() {
    if (並び !== 'duet' || !画面.左棒) return;
    var q = 画面.ページ[画面.今]; document.documentElement.toggleAttribute('data-据え', !!(q && q.据え));
  }
  function 左の品を置く() {
    if (並び !== 'duet' || !画面.左棒) return;
    var 口 = 預かり.メニュー && 預かり.メニュー.左の板, 初め = 左の品.map(function (x) { return x.鍵; }), 品々 = null;
    if (口) try { 品々 = 口.品々(品のうつし(), 初め); } catch (e) { 記録('左の板', e, 'メニュー'); 口 = null; }
    if (!品々) 品々 = 初め.map(function (k) { return メニューの品々.filter(function (y) { return y.鍵 === k; })[0]; }).filter(Boolean);
    左.押す = {}; 品々.forEach(function (q) { 左.押す[q.鍵] = q; if (q.組) q.中.forEach(function (m) { if (!左.押す[m.鍵]) 左.押す[m.鍵] = m; }); });
    var 形 = JSON.stringify([!!口, 品々.map(function (q) { return [q.鍵, q.名前, q.絵, (q.画像 || '').length, q.組 ? q.中.concat(q.印絵 || []).map(function (m) { return [m.鍵, m.名前, m.絵, (m.画像 || '').length]; }) : 0, q.重 ? 1 : 0]; })]); if (形 === 左.形) { 据えを塗る(); return; } 左.形 = 形; // 同じなら描き直さない（送った位置を残す）
    var 前 = 画面.左棒.querySelector('.土台-左の中'), 上 = 前 ? 前.scrollTop : 0; 画面.左棒.textContent = '';
    var 中 = 要素('div', '土台-左の中', 画面.左棒);
    品々.forEach(function (q) {
      var x = 左の表[q.鍵] || {}, b = 要素('button', '土台-左の品', 中); b.type = 'button'; b.setAttribute('data-品', q.鍵); b.setAttribute('aria-label', q.組 ? (q.重 ? '' : 'グループ ') + q.名前 + '（' + q.中.length + 'こ）' : x.名 || q.名前);
      if (q.組) 預かり.部品.重ね絵(b, q.印絵 || q.中); else if (q.画像) { var i = 要素('img', '土台-左の画像', b); i.src = q.画像; i.alt = ''; } else 要素('b', '土台-札の絵', b, x.絵 || q.絵);
      要素('span', '土台-札の名', b, (x.名 || q.名前).replace(/^(いっしょに|ホワイト)(?=.)/, '$1\u200b')); // 折る所
      b.onclick = function () {
        if (!q.組) { 左の品を押す(q.鍵); return; }
        if (q.重) { var 出 = 重ねの品(q.組); if (出) { 左の品を押す(出.鍵); 重ねの面へ(出); } return; } // 1つに重ねたボタン: 決めた物の窓が開いて、残りは窓の上の札
        // グループ: 押した所で開いて、中の品は 左の板にじかに置いたのと同じ道で開く
        預かり.部品.組を開く(document.body, b, { 名: q.名前, 品々: q.中.map(function (m) { return { 鍵: m.鍵, 名前: m.名前, 絵: m.絵, 画像: m.画像, 押す: function () { 左の品を押す(m.鍵); } }; }) });
      };
    });
    中.scrollTop = 上;
    // v123（12-25 夜 けんじ「チャットの縦メニューにマスコットメニューを開くボタンつけてほしい。いまの編集ボタンのあるとこね。編集自体はマスコットメニューの編集の中にあればいいかな」）: 開くのは マスコットメニューそのもの（2つ目は作らない）
    var 重 = 要素('button', '土台-左の重さ', 画面.左棒); 重.type = 'button'; 要素('b', '土台-札の絵', 重, '🐢'); 要素('span', '土台-札の名', 重, 'いま重い'); 重.setAttribute('aria-label', '重さを調べる板を開く'); 重.onclick = function () { 重さの口.開く(); };
    var 開 = 要素('button', '土台-左のメニュー', 画面.左棒); 開.type = 'button'; 要素('b', '土台-札の絵', 開, '☰'); 要素('span', '土台-札の名', 開, 'メニュー'); 開.setAttribute('aria-label', 'マスコットメニューを開く'); 開.onclick = function () { メニューを開く(true); 左.から = true; };
    据えを塗る();
  }
  // 窓の品は 板から開く（せまい画面では板を閉じて前へ・‹ で板へもどる）。ほかの品は マスコットメニューで押したのと同じ（あとから窓を開く品も、窓を見せる で同じ道に合わせる）
  function 左の品を押す(鍵) {
    var q = 左.押す[鍵], x = 左の表[鍵] || {}, 切 = 鍵.indexOf('/'), 頁 = x.頁 || 鍵.slice(切 + 1), p = 画面.ページ[頁]; if (!q) return;
    if (p && (!窓で開くか(p) || (!x.頁 && p.塊 !== 鍵.slice(0, 切)))) p = null;
    if (!p || p.札が先) { 左.時 = Date.now(); q.押す(); return; } // 札が先: 先に選ぶ札が出る品（いっしょに作る）は、選んでから 板から開く
    板から開く(頁, x.要る幅, q.押す);
    if (p.初めへ && x.初めから) { var 巻 = p.初めへ(); if (巻) 巻.scrollTop = 0; }
  }
  // v84・v95: 板（チャット）の左の品・話の中のリンク（📄 など）・選んだ物の窓を前へ出す。せまい画面では板を閉じて、窓の ‹ 戻る で 元の板へもどる（左の品と同じ）。広い画面では 板の横に収める
  //   v131: 板を閉じる・‹ で話へもどる・板の横に収める は、窓が出る所（窓を見せる）が どの道でも同じにする。ここが足すのは 要る幅 と「もう出ている窓でも 小さくせず 前へ」だけ
  function 板から開く(名, 幅, 押す, 所) { // 所 = 窓の中の面（カレンダー = ''）
    if (!画面.ページ[名]) { if (押す) 押す(); return false; }
    左.押し中 = true; 左.幅 = 幅; try { if (押す) 押す(); else ページを見せる(名); if (所 !== undefined) 重ねの面へ({ 頁: 名, 所: 所 }); } finally { 左.押し中 = false; 左.幅 = 0; }
    return true;
  }
  // v131（12-27 けんじ「チャットから書庫とかを開くと、チャットの方が上に被っちゃってる。開きつつチャットが閉じるみたいな感じがいい」「チャットは常に一番上」）:
  //   チャットの段はいつも いちばん上のまま。窓が出る時に チャットがかぶさる幅なら、開くのと同時に チャットをどける。もう一度チャットを開けば 窓の上に出る（話は見ていた所から・書きかけも残る）。左右に並ぶ時は どけない
  //   どけ方は 話をどける の1か所。今のページが 確認（入力欄だけ残す形）を持っていれば それを下に残し、無ければ 全部どける
  function 窓にかぶさるか(幅) { return !画面.話す.hidden && !窓の席() && window.innerWidth - 話すの幅() < (幅 || 640); }
  function 話をどける(p, 幅) { if (!窓にかぶさるか(幅)) return false; 話すを開く(false); 確認する(true); p.左から = true; return true; } // 左から = 窓の初めの ‹ で 元の話へもどる
  // v140（12-27 けんじ「下に入力欄だけ残る形にしたい。窓を見ながら、そのまま話しかけられるように」）: 確認モード。印は html の data-確認 だけ（チャットは hidden のまま = data-話す を読む塊には「閉じている」と見える）
  //   同じ入力欄を そのまま下に見せるだけなので（骨組み.css）、書きかけ・🎤・● は切れない。帯の高さは測って --確認 に入れ、窓置きが その上で終わる
  //   消えるのは: チャットを開いた時・窓が1つも無くなった時・ホーム。v153 から、開いている窓が1つでもあれば（名のらない窓・広い画面でも）いつも付く
  var 確認 = { 高さ: 104, 針: 0 };
  // v152（12-28 頼まれた事: どの画面でも使える1本の入力欄）: 名のり = 窓が「いま見ている物・できる事・外へ出してよいか」を渡す口 {見ている(), できる事(), 外へ}。名のった窓がいちばん上で チャットが閉じている間は、広い画面でも 入力欄を1本だけ出す
  //   名のらない窓でも帯は出る（打った言葉は いつもの相手へ）。打った言葉を どうするかは チャット が決める
  function 名のる窓() { var q = 上の窓(); return q && q.名のり ? q : null; }
  // v153: 窓がある間は いつも帯を出す。確認.避け = 自分の欄で頼む窓へ移った印（その窓が上にいる間だけ出さない。別の窓へ移る・チャットを開くと解ける）
  // v159（12-30 頼まれた事: 直す画面の欄は 宿の入力欄1本）: 名のりに 欄だけ: true がある窓は、選んだ物への言葉を 宿の欄から受ける。いちばん上の窓が替わるたびに その口を チャット へ渡す
  //   帯の「さいきんの返事」の行と ⠿ は、その間だけ しまう（窓の道具が すぐ上に並ぶため）。丸・上・途中に置いた欄も その間だけ 下へ
  function 受ける口() { var q = !一つ窓 && 上の窓(), 口 = q && q.名のり && q.名のり.欄だけ ? q.名のり : null; return 口 && 画面.話す && !(!画面.話す.hidden && !(並べられるか() && 話すの幅() < window.innerWidth)) ? 口 : null; }
  function 口を知らせる() {
    var 口 = 受ける口(); if (口 === (確認.受 || null)) return; var 前 = 確認.受; 確認.受 = 口;
    Object.keys(画面.ページ).forEach(function (k) { var p = 画面.ページ[k]; if (p.確認 && p.確認.名のり) try { p.確認.名のり(口); } catch (e) { 記録('確認', e, k); } });
    document.documentElement.toggleAttribute('data-確認-名札', !!口); if (!確認.つまみ) return;
    if (口) { 確認.避け = null; if (!前) { if (確認.丸い) { 確認.丸戻 = true; 丸にする(false, true); } if (確認.所 && 確認.所 !== '下') { 確認.所戻 = true; 欄の所('下', true); } } }
    else { if (確認.所戻) { 確認.所戻 = false; 欄の所(); } if (確認.丸戻) { 確認.丸戻 = false; 丸にする(true, true); } }
    確認を測る();
  }
  function 名のりを見る() {
    口を知らせる();
    if (一つ窓 || !画面.話す || !画面.話す.hidden) return; var q = 上の窓(), 名 = q ? q.名 : '', 避 = 確認.避け;
    if (名 !== 確認.窓名) { 確認.窓名 = 名; 確認を広げる(false); }
    if (避) { if (!避.へ && 名 && 名 !== 避.から) 避.へ = 名; else if (!名 || (避.へ && 名 !== 避.へ) || (!避.へ && Date.now() > 避.まで)) 避 = 確認.避け = null; }
    if (q && !避 && !確認中()) 確認する(true); else if (!q && 確認中() && !確認.手 && !確認.針) 確認を見直す(60);
  }
  function 確認をやめる() { if (!確認中()) return; var q = 上の窓(); 確認.避け = { から: q ? q.名 : '', へ: '', まで: Date.now() + 3000 }; 確認する(false); }
  // 入力欄の置き場（この端末だけの覚え）: 左の ⠿ を引くと どこにでも置ける。上の端・下の端に置くと 窓を縮めて並び、途中に置くと 窓に重なる。軽く押すと 上 ⇄ 下。キーボードが出ている間は いつも その上（骨組み.css）
  //   途中の場所は {x, y} = 動ける幅のうちの割合（0〜1）で覚える。だから 向きや幅が変わっても 画面の中に戻る。丸の場所も同じ
  function 挟む(v, 下, 上) { return Math.max(下, Math.min(Math.max(下, 上), v)); }
  function 途中か() { return !!確認.所 && typeof 確認.所 === 'object'; }
  function 重ねるか() { return (途中か() || 確認.丸い) && !document.documentElement.hasAttribute('data-鍵盤'); } // 窓を縮めない形
  function 割りで置く(e, 所, w, h) { var W = window.innerWidth - w, H = window.innerHeight - h; e.style.setProperty('--置x', Math.round(挟む((+所.x || 0) * W, 0, W)) + 'px'); e.style.setProperty('--置y', Math.round(挟む((+所.y || 0) * H, 0, H)) + 'px'); }
  function 割りにする(x, y, w, h) { var W = window.innerWidth - w, H = window.innerHeight - h; return { x: W > 0 ? 挟む(x / W, 0, 1) : 0, y: H > 0 ? 挟む(y / H, 0, 1) : 0 }; }
  function 浮く幅() { return Math.min(window.innerWidth - 16, 560); }
  function 置き直す() { // 画面の中へ戻す（幅や高さが変わるたび）
    if (!確認.つまみ) return; var t = 画面.話す; t.style.setProperty('--浮く幅', 浮く幅() + 'px'); if (途中か()) 割りで置く(t, 確認.所, 浮く幅(), t.offsetHeight || 確認.高さ);
    割りで置く(確認.丸, 確認.丸所, 52, 52); 広さを塗る();
  }
  function 欄の所(新, 覚えず) {
    var d = document.documentElement, つ = 確認.つまみ; if (新 === undefined) 新 = しまう読む('欄の所', '下'); else if (!覚えず) しまう書く('欄の所', 新); if (!新 || (新 !== '上' && typeof 新 !== 'object')) 新 = '下';
    確認.所 = 新; if (新 === '下') d.removeAttribute('data-欄の所'); else d.setAttribute('data-欄の所', 新 === '上' ? '上' : '途');
    つ.textContent = 新 === '上' ? '⠿↓' : '⠿'; つ.title = 新 === '下' ? '入力欄を上へ。引くと 好きな所へ' : '元の場所（下）へもどす。引くと 好きな所へ'; つ.setAttribute('aria-label', つ.title);
    置き直す(); 確認を測る(); try { window.dispatchEvent(new Event('resize')); } catch (e) { }
  }
  // 引いて動かす（⠿ と 丸で同じ）: 6px 動いたら引き始め。o = {始める(), 動く(x, y), 置く(), やめる(), 押す()}。x, y は 引く物の左上
  function 引けるようにする(つ, 板, o) {
    var 元 = null, 動 = false, 済 = 0; つ.type = 'button'; つ.setAttribute('data-払いなし', '');
    function 終わる(置く) { 元 = null; if (!動) return; 動 = false; 済 = Date.now(); 板.removeAttribute('data-動かし中'); if (置く) o.置く(); else o.やめる(); }
    つ.addEventListener('pointerdown', function (e) { if (e.button) return; var r = 板.getBoundingClientRect(); 元 = { x: e.clientX, y: e.clientY, dx: e.clientX - r.left, dy: e.clientY - r.top }; try { つ.setPointerCapture(e.pointerId); } catch (x) { } });
    つ.addEventListener('pointermove', function (e) {
      if (!元) return; if (!動) { if (Math.abs(e.clientX - 元.x) + Math.abs(e.clientY - 元.y) < 6) return; 動 = true; 板.setAttribute('data-動かし中', ''); o.始める(); }
      o.動く(e.clientX - 元.dx, e.clientY - 元.dy);
    });
    つ.addEventListener('pointerup', function () { 終わる(true); }); つ.addEventListener('pointercancel', function () { 終わる(false); }); つ.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    つ.onclick = function () { if (Date.now() - 済 > 400) o.押す(); };
  }
  function 欄から離れる() { var a = document.activeElement; if (a && 画面.話す.contains(a)) try { a.blur(); } catch (e) { } }
  function つまみを付ける() {
    var d = document.documentElement, t = 画面.話す, つ = 確認.つまみ = 要素('button', '土台-欄つまみ', t), 前の所;
    引けるようにする(つ, t, {
      始める: function () { 前の所 = 確認.所; 欄から離れる(); 確認を広げる(false); d.setAttribute('data-欄の所', '途'); },
      動く: function (x, y) { 確認.所 = 割りにする(x, y, 浮く幅(), t.offsetHeight); 置き直す(); },
      置く: function () { var r = t.getBoundingClientRect(); 欄の所(r.top < 28 ? '上' : r.bottom > window.innerHeight - 28 ? '下' : 確認.所); },
      やめる: function () { 欄の所(前の所); },
      押す: function () { 欄の所(確認.所 === '下' ? '上' : '下'); }
    });
    // 横の小さいボタン2つ: チャットを全部開く・丸にたたむ
    var 横 = 要素('div', '土台-欄の横', t), 全 = 要素('button', '', 横, '💬'), 畳 = 要素('button', '', 横, '–');
    [[全, 'チャットを全部開く', 全部開く], [畳, '小さい丸にたたむ', function () { 丸にする(true); }]].forEach(function (x) { x[0].type = 'button'; x[0].title = x[1]; x[0].setAttribute('aria-label', x[1]); x[0].onclick = x[2]; });
    確認.丸 = 要素('button', '土台-欄丸', t.parentNode, '💬'); 確認.丸所 = しまう読む('欄の丸の所', null) || { x: 1, y: .8 }; 確認に印(false);
    引けるようにする(確認.丸, 確認.丸, { 始める: function () { 前の所 = 確認.丸所; }, 動く: function (x, y) { 確認.丸所 = 割りにする(x, y, 52, 52); 置き直す(); }, 置く: function () { しまう書く('欄の丸の所', 確認.丸所); }, やめる: function () { 確認.丸所 = 前の所; 置き直す(); }, 押す: function () { 丸にする(false); } });
    欄の所(); 丸にする(しまう読む('欄の丸', false) === true, true);
  }
  function 確認の口() { var p = 画面.ページ[画面.今]; return p && !p.窓で && p.確認 || null; }
  function 口へ(何, v) { var 口 = 確認の口(); if (口 && 口[何]) try { 口[何](v); return true; } catch (e) { 記録('確認', e, 画面.今); } return false; }
  function 全部開く() { if (!口へ('全部')) 話すを開く(true); }
  // 丸: 帯を見えなくするだけ（書きかけ・🎤 は そのまま）。新しい返事が来たら 印を付ける
  function 丸にする(b, 覚えず) {
    確認.丸い = !!b; if (!覚えず) しまう書く('欄の丸', !!b); if (b) { 確認を広げる(false); 欄から離れる(); }
    document.documentElement.toggleAttribute('data-欄の丸', !!b); 確認に印(false); 置き直す(); 確認を測る();
  }
  function 確認に印(b) { if (!確認.丸) return; b = !!b && 確認.丸い; 確認.丸.toggleAttribute('data-新', b); 確認.丸.title = b ? '新しい返事があるよ。押すと開く' : '入力欄を出す。引くと動く'; 確認.丸.setAttribute('aria-label', 確認.丸.title); }
  // その場で広げる: 帯の上（上に置いた時は下）に さいきんのやりとりを出す。窓に重ねるだけで、帯の高さ（--確認）は変えない
  function 確認を広げる(b) {
    var d = document.documentElement; b = !!b && 確認中() && !確認.丸い; if (b === d.hasAttribute('data-確認-広')) return b;
    if (b) { d.setAttribute('data-確認-広', '上'); 広さを塗る(); } else d.removeAttribute('data-確認-広'); 口へ('広がった', b); return b;
  }
  function 広さを塗る() {
    var d = document.documentElement; if (!d.hasAttribute('data-確認-広')) return; var r = 画面.話す.getBoundingClientRect(), 鍵 = parseInt(d.style.getPropertyValue('--鍵盤')) || 0, H = window.innerHeight - 鍵, 上 = r.top - 36, 下 = H - r.bottom - 8, 向 = 上 >= 下 ? '上' : '下';
    if (d.getAttribute('data-確認-広') !== 向) d.setAttribute('data-確認-広', 向); 画面.話す.style.setProperty('--広がり', Math.round(Math.max(90, Math.min(H * .5, 460, Math.max(上, 下)))) + 'px');
  }
  function 確認中() { return document.documentElement.hasAttribute('data-確認'); }
  function 確認の高さ(h) {
    if (確認.塗った === h) return; 確認.塗った = h; var d = document.documentElement; if (h === null) d.style.removeProperty('--確認'); else d.style.setProperty('--確認', h + 'px');
    if (!確認.知らせ待ち) 確認.知らせ待ち = requestAnimationFrame(function () { 確認.知らせ待ち = 0; try { window.dispatchEvent(new Event('resize')); } catch (e) { } }); // 窓に、縮んだ広さで置き直してもらう
  }
  function 確認を測る() { if (!確認中() || 画面.話す.hasAttribute('data-閉じ中')) return; var h = 画面.話す.offsetHeight; if (h) 確認.高さ = h; if (!画面.話す.hasAttribute('data-動かし中')) 確認の高さ(重ねるか() ? 0 : h); 置き直す(); }
  function 確認する(b) {
    var d = document.documentElement, p = 画面.ページ[画面.今], 口 = p && !p.窓で && p.確認; clearTimeout(確認.針); 確認.針 = 0;
    if (b && 重さの口.入('帯')) b = false;
    if (b) try { b = !!口 && 口.今() !== false && !d.hasAttribute('data-秘密') && typeof ResizeObserver === 'function'; } catch (e) { b = false; 記録('確認', e, p.塊); }
    if (b) 確認を見直す(500); // 窓が開かなかった時
    if (!b) { 確認.手 = false; 確認を広げる(false); }
    if (!!b === 確認中()) return;
    d.toggleAttribute('data-確認', !!b); 確認の高さ(!b ? null : 重ねるか() ? 0 : 確認.高さ);
    if (b && !確認.目) { つまみを付ける(); 確認.目 = new ResizeObserver(確認を測る); 確認.目.observe(画面.話す); window.addEventListener('resize', function () { 置き直す(); if (確認中() && !確認.手 && 並べられるか() && !上の窓()) 確認する(false); }); }
    if (口 && 口.変わった) try { 口.変わった(!!b); } catch (e) { 記録('確認', e, p.塊); }
  }
  function 確認を見直す(待つ) { clearTimeout(確認.針); 確認.針 = setTimeout(function () { 確認.針 = 0; if (確認中() && !確認.手 && !上の窓()) 確認する(false); }, 待つ); } // 窓から窓へ替わる間は 出したまま
  // v144（12-28 けんじ「確認モードはチャットのボタンにしたい。窓を開いたら自動でなるのも今のまま」）: チャットのボタンから入る口。手 = 自分で押した印（窓が無くても・左右に並ぶ広さでも、チャットを開くまで残る）
  function 確認へ() {
    if (!画面.話す || 画面.話す.hidden) return false;
    話すを開く(false); 確認する(true); if (確認中()) { 確認.手 = true; 丸にする(false); return true; }
    話すを開く(true); return false; // 入力欄だけ残せない部屋・使えない端末では、チャットを開いたままに戻す
  }
  function 話すを開く(b) {
    b = !!b; if (b) 確認.避け = null; if (画面.話す && 確認中()) 確認する(false); if (!画面.話す || 画面.話す.hidden === !b) return;
    // ぬるっと開く（12-18 ケンジ「すっとじゃなくて、開くような動き」）: 開く時は 出る の動き、閉じる時は しまう の動きが終わってから消す
    clearTimeout(話す.閉じ時計); 画面.話す.removeAttribute('data-閉じ中');
    if (!b && !document.documentElement.hasAttribute('data-軽く') && !重さの口.入('動き')) { 画面.話す.setAttribute('data-閉じ中', ''); 話す.閉じ時計 = setTimeout(function () { 画面.話す.removeAttribute('data-閉じ中'); }, 340); }
    // ランタンも同じ時計・同じ曲がり方で動かす（12-18 ケンジ「ランタンが追い付いてない」）。right は一度に変え、見た目は transform の動きで追わせる
    //   v102: 前の動きを消して並べ直すのは 板を出す前に（あとだと、板の中を2回 並べ直していた）
    var 前の動き = 画面.灯.hasAttribute('data-動き'); clearTimeout(話す.灯時計); 画面.灯.removeAttribute('data-動き'); if (前の動き) void 画面.灯.offsetWidth;
    画面.話す.hidden = !b;
    if (!document.documentElement.hasAttribute('data-軽く') && !重さの口.入('動き')) { 画面.灯.setAttribute('data-動き', b ? '開' : '閉'); 話す.灯時計 = setTimeout(function () { 画面.灯.removeAttribute('data-動き'); }, b ? 440 : 340); }
    if (b) document.documentElement.setAttribute('data-話す', ''); else document.documentElement.removeAttribute('data-話す');
    話す幅を塗る();
    画面.灯.setAttribute('aria-label', b ? 'チャットを閉じる' : 'チャットを開く');
    しまう書く('話す', b);
    var p = 画面.ページ[画面.今];
    if (p && !p.窓で) { if (b) { if (p.見えた) try { p.見えた(); } catch (e) { 記録('見えた', e, p.塊); } } else if (p.隠れた) try { p.隠れた(); } catch (e) { 記録('隠れた', e, p.塊); } }
  }
  var 起動中 = true;
  // 全画面（12-18 ケンジ: 全画面の帯は出さない）。今の宿は requestFullscreen を一度も呼ばない。帯なしの全画面は2つの道だけ:
  // ① スマホの小窓アプリ（KomadoActivity が状態バーと下のボタンを自分で隠す） ② ホーム画面に入れた宿（manifest の display: fullscreen）
  // ブラウザのタブで requestFullscreen を呼ぶと、Chrome は必ず「全画面表示を終了するには」の帯を出すので、ここでは呼ばない。
  var 入れる口 = null;
  function 入ったか() { return !!(window.matchMedia && matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches) || /YadoKomado|; wv\)/.test(navigator.userAgent); }
  function 全画面にする() {
    var d = document.documentElement;
    try { if (しまう読む('設定/全画面', false) === true) しまう書く('設定/全画面', false); } catch (e) { } // 前の版の「ブラウザで全画面」の名残を消す
    if (入ったか()) d.setAttribute('data-全画面', '');
    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); 入れる口 = e; });
    window.addEventListener('appinstalled', function () { 入れる口 = null; });
    // ホーム画面に入れるための見張り役（つながっている時は古い画面を出さない。宿の玄関の sw.js より、この場所ではこちらが勝つ）
    if (!一つ窓 && navigator.serviceWorker && location.protocol === 'https:') {
      var 見張りを入れる = function () { try { navigator.serviceWorker.register('sw.js', { scope: './' }).then(殻を控える, function () { }); } catch (e) { } };
      if (document.readyState === 'complete') 見張りを入れる(); else window.addEventListener('load', 見張りを入れる);
    }
  }
  // v84（12-23 けんじ「オフラインのメモも必要」）: 電波なしで開き直しても宿が開くように、いま開けた版の殻（この頁と JS・CSS だけ。話や字は入れない）を sw.js に1回だけ控えてもらう。
  //   使うのは 頁が取れなかった時だけ。つながっている時は いつも今までどおり新しい版を取りに行く
  function 殻を控える() {
    setTimeout(function () {
      if (navigator.onLine === false || !window.宿の版) return;
      var 品 = [].slice.call(document.querySelectorAll('script[src],link[rel="stylesheet"][href]')).map(function (e) { return e.src || e.href; }).filter(function (u) { return u.indexOf(location.origin + location.pathname.replace(/[^\/]*$/, '')) === 0 && !/[?&]r=/.test(u); });
      navigator.serviceWorker.ready.then(function (r) { if (r.active) r.active.postMessage({ 殻: String(window.宿の版), 品: 品 }); }, function () { });
    }, 8000);
  }
  var アプリの口 = {
    入ったか: 入ったか,
    できるか: function () { return !!入れる口; },
    入れる: function () { var e = 入れる口; if (!e) return Promise.resolve('できない'); 入れる口 = null; try { e.prompt(); return e.userChoice.then(function (c) { return c && c.outcome === 'accepted' ? '入れた' : 'やめた'; }, function () { return 'やめた'; }); } catch (x) { return Promise.resolve('できない'); } }
  };
  // 台帳で 窓: true の塊（マスコットのメニューの中身）は、メニューから窓で開く。ほかは上の札で切りかえるタブ（左右に払っても切りかわる）
  // どのページもメニューの品になる（窓のページはメニューのタイルが札。タブのページは 🏮 の札とメニューの品の2つの入口）
  // 12-19: o.見出し（見せる名）。鍵・ページの名は o.名前 のまま（メニューの並びや開いた窓の覚えを崩さずに名前だけ替える。書く → メモ）
  // v45: メニューの名前の替え（鍵はそのまま）と、メニューに出さない品（ページは残すので、ほかの所から開ける）
  var 品の替え = { '仕事道具/仕事道具': { 見出し: 'カレンダー', 絵: '📅' }, '仕事道具/ボード': { 見出し: 'ホワイトボード', 絵: '📝' } };
  var 出さない品 = ['キーボード/キーボード', '質問箱/質問箱', 'できたもの/できたもの', 'ボイスメモ/メモ', 'つながる先/つながる先', '地図/地図', 'ミストの伝説/ミストの伝説', '星降りの陣/星降りの陣', 'カードの塔/カードの塔'];
  function 替えた(塊名, o) { var x = 品の替え[塊名 + '/' + o.名前]; if (!x) return o; var y = {}; Object.keys(o).forEach(function (k) { y[k] = o[k]; }); y.見出し = x.見出し; y.絵 = x.絵 || o.絵; return y; }
  function ページを置く(塊名, o) {
    o = 替えた(塊名, o);
    var 窓で = !!(台帳の塊(塊名) || {}).窓 && タブで開く塊.indexOf(塊名) < 0;
    var 品 = 品を足す(塊名, o, function () { if (o.押したら && !一つ窓) o.押したら(); else ページを見せる(o.名前); }, !窓で);
    // 12-18 ケンジ「タブが2段は場所だけ取る」: ページが自分の札（o.札 = 要素）を持ってくれば、その札がタブの席に入る（チャットの MAX/API/セツナ）。押すとそのページへ
    var 札 = 窓で ? 品.札 : (o.札 && o.札.nodeType === 1 ? 画面.帯.appendChild(o.札) : 要素('button', '土台-札', 画面.帯, o.絵 + ' ' + (o.見出し || o.名前)));
    if (!窓で && o.札 && o.札.nodeType === 1) { 札.classList.add('土台-札の席'); 札.setAttribute('data-ページ札', o.名前); }
    if (!窓で) { 札.setAttribute('data-ページ名', o.名前); if (!(o.札 && o.札.nodeType === 1)) { 札.textContent = ''; 要素('b', '土台-札の絵', 札, o.絵 || '・'); 要素('span', '土台-札の名', 札, (並び === 'duet' && 棒の名[o.名前]) || o.見出し || o.名前); } }
    var 箱 = 要素('section', '土台-ページ', 窓で ? 画面.窓置き : 画面.中); 箱.hidden = true; 箱.setAttribute('data-ページ', o.名前);
    品.頁 = 窓で && !o.押したら ? o.名前 : ''; 品.所 = o.所;
    画面.ページ[o.名前] = { 名: o.名前, 見出し: o.見出し || o.名前, 絵: o.絵, 札: 札, 箱: 箱, 見えた: o.見えた, 隠れた: o.隠れた, 札が先: !!o.押したら, もう一度: o.もう一度, 初めへ: o.初めへ, 場所: o.場所, 確認: o.確認, 塊: 塊名, 窓で: 窓で, 題: '' };
    if (!窓で) 札.onclick = function () {
      if (Date.now() - メニューを開いた時 < 450) return;
      タブを選ぶ(o.名前);
    };
    return 箱;
  }
  // v67（12-23 けんじ「そのボタンを押すと全体に戻るように…ホームに戻るてきなかんじ。テニスのセットポジションみたいなね」）: 下のタブは どれも「初めの全体に戻る」ボタン。
  //   同じタブを押しても、ほかのタブから来ても（払って移っても）、ページの 初めへ() で いちばん初めの全体の画面へ1回で。初めへ は 流れる所（いちばん上へ戻す物）を返す。もう全体にいれば 上まで流れるだけ
  //   しぼりこみ・検索は初めの形に。書きかけの字は消さない（どちらも 各ページの 初めへ の約束）。知らせや ほかの塊から ページを見せる で来た時は、今までどおり その場所のまま
  function タブを選ぶ(名) {
    var q = 画面.ページ[名], 同じ = 画面.今 === 名 && !画面.話す.hidden; if (!q) return;
    if (!同じ) ページを見せる(名);
    try {
      if (!q.初めへ) { if (同じ && q.もう一度) q.もう一度(); return; } // v41
      var 巻 = q.初めへ(); if (巻 && 巻.scrollTop) { if (同じ && !document.documentElement.hasAttribute('data-軽く')) 巻.scrollTo({ top: 0, behavior: 'smooth' }); else 巻.scrollTop = 0; }
    } catch (e) { 記録('初めへ', e, q.塊); }
  }
  // v41: 板の題。ページが置いた題（チャットは開いている部屋の名）か、Duet の形ではページの名。前の形は今までどおり 💬 愛莉
  function 題を塗る() {
    if (!画面.題) return; var p = 画面.ページ[画面.今];
    画面.題.textContent = p && p.題 ? p.題 : 並び === 'duet' && p ? (p.絵 || '') + ' ' + (棒の名[p.名] || p.見出し) : '💬 愛莉';
  }
  // 窓で開くのは台帳で 窓: true の塊だけ（メニューの中身）。ほかはタブ
  function 窓で開くか(p) { return !!預かり.窓の枠 && p.窓で; }
  function タブたち() { // v60: 払って移る順は、棒に見えている並び（CSS の order）と同じに。前は塊が始まった順で、チャットで右へ払うと 右どなりの進捗へ行っていた
    return Object.keys(画面.ページ).filter(function (k) { return !画面.ページ[k].窓で; }).map(function (k, i) { return [k, +getComputedStyle(画面.ページ[k].札).order || 0, i]; }).sort(function (a, b) { return a[1] - b[1] || a[2] - b[2]; }).map(function (x) { return x[0]; });
  }
  // ================= 歩み（v100 12-23 夜 けんじ「宿全体に広げる」「左へ払うと進む。右へ払うと戻る」）: 画面の移り変わりを ここ1か所で覚える =================
  //   v123（12-25 夜 けんじ「書庫とか開いてる状態で左上の戻りボタンを押すと書庫の方に行っちゃう」「チャットの中の戻るボタンも 横スワイプで戻るも進むも、全部チャットの中だけのことだよ！」）:
  //     わけ = 「チャットのどこ＋窓のどこ」を1つの画面として、1本の列に覚えていた。チャットを開く前にさわった窓が「1つ前」になっていた
  //     いまは帳面を2冊に分ける。話 = チャットの板の中だけ ／ 奥 = うしろ（宿の部屋と窓ぜんぶ）。‹・払う・送り・マウスのボタンは、さわった物が どちらの中にあるか（持ち主）で帳面を選び、もう片方には手を出さない
  //     新しい窓を足しても 奥 に入るだけなので、チャットと混ざらない
  //   ・話の1画面 = { 頁, 面: 板の中のどこ（一覧・部屋・スレ…）}。奥の1画面 = { 窓: いちばん上の窓, 所: その窓の中のどこ（書庫の棚・本…）}。各塊は 今どこか と そこへ行く口 = ページの 場所 {今, へ} を持つだけ。順は持たない
  //   ・右へ払う = ‹ を押したのと同じ道: 1つ前へ（来た道が無ければ その画面の ‹ = 親へ。その時も 進む で帰れるように 来た所を先に残す）。左へ払う = 戻った分だけ先へ。無ければ何も起きない（チャットは 一覧で止まる）
  //   ・✕ は閉じるだけ。窓は宿の部屋へ「進んだ」と数えるので、宿の部屋で右へ払うと 閉じた窓へ戻れる（小さくした窓も同じ）。チャットは開き閉めを数えない
  //   ・チャットから開いて、チャットを閉じて前へ出た窓（p.左から）だけは、その窓の初めで ‹ を押すと 元の話へもどる
  //   ・始めないところ: 字を打つ欄・字を選んでいる時・横に流れる所・自分で指を使う所（touch-action:none・canvas・data-払いなし）・画面のはし（スマホ自身の「戻る」）
  //   ・送っていた位置は 送った物ごとに覚えて、もどった時に合わせる。打ちかけの字は どの画面も隠すだけなので消えない
  function 帳面() { return { 列: [], 今: -1, 親へ: 0, 直し中: 0 }; }
  var 歩み = { 向き: { 右: '戻', 左: '進' }, はし: 24, 話: 帳面(), 奥: 帳面(), 押した: 0, 針: 0, 針2: 0, 起きた: false };
  // v158: 打った字を端末の外へ出さない窓（名のりに 出さない: わけ）が見えている間は、その わけ。左右に並べた時・ほかの窓の後ろに一部だけ見えている時も。チャットが上にかぶさって まったく見えない時は ''
  function 見えている窓か(q) {
    var r = q.箱.getBoundingClientRect(), x1 = Math.max(0, r.left), y1 = Math.max(0, r.top), w = Math.min(window.innerWidth, r.right) - x1, h = Math.min(window.innerHeight, r.bottom) - y1; if (w <= 0 || h <= 0) return false;
    for (var i = 1; i < 6; i++) for (var j = 1; j < 6; j++) { if (q.箱.contains(document.elementFromPoint(x1 + w * i / 6, y1 + h * j / 6))) return true; }
    return false;
  }
  function 出さない窓() {
    var 上 = 上の窓(), わけ = '';
    Object.keys(画面.ページ).forEach(function (k) { var q = 画面.ページ[k]; if (わけ || !q.窓 || !q.名のり || !q.名のり.出さない || q.窓.状態() !== '開き') return; if ((q === 上 && 画面.話す.hidden) || 見えている窓か(q)) わけ = q.名のり.出さない; });
    return わけ;
  }
  function 上の窓() { var 上 = null, z = -1; Object.keys(画面.ページ).forEach(function (k) { var q = 画面.ページ[k]; if (!q.窓 || q.窓.状態() !== '開き') return; var n = +q.箱.style.zIndex || 0; if (n >= z) { z = n; 上 = q; } }); return 上; }
  function 場所は(p) { try { return p && p.場所 ? String(p.場所.今()) : ''; } catch (e) { return ''; } }
  function 今の画面(冊) { // 話は、チャットが閉じている間は null
    if (冊 === '話') { if (画面.話す.hidden) return null; var 頁 = 画面.ページ[画面.今]; return { 頁: 頁 ? 頁.名 : '', 面: 場所は(頁), 据え: document.documentElement.hasAttribute('data-据え'), 名: 画面.題 ? 画面.題.textContent : '' }; }
    var w = 上の窓(); return { 窓: w ? w.名 : '', 所: 場所は(w), 名: w ? (w.見出し || w.名) : '宿の部屋' };
  }
  function 同じ画面(a, b) { return !!a && !!b && a.頁 === b.頁 && a.面 === b.面 && a.窓 === b.窓 && a.所 === b.所; }
  // さわった物の持ち主: チャットの板の中なら 話、それ以外（窓・宿の部屋）は 奥
  function 持ち主(t) { return t && t.closest && !画面.話す.hidden && t.closest('.土台-話す') ? '話' : '奥'; } // 確認モードの帯の上は 奥（見えている窓）
  function 歩みを見る() { if (!歩み.起きた || 一つ窓) return; 帳面を見る('話'); 帳面を見る('奥'); 段を合わせる(); 重ねの光(上の窓()); 名のりを見る(); }
  function 帳面を見る(冊) {
    var y = 歩み[冊], s = 今の画面(冊), 前 = y.列[y.今]; if (!s || (前 && 同じ画面(前, s))) return;
    if (前 && Date.now() < y.直し中) { s.巻 = 前.巻; y.列[y.今] = s; return; } // 戻った・進んだ先で 中身が落ち着くまで
    if (前 && Date.now() < y.親へ) { y.親へ = 0; if (y.今 > 0 && 同じ画面(y.列[y.今 - 1], s)) y.今--; else y.列.splice(y.今, 0, s); return; } // ‹ で親へ: 来た所は「進む」に残る
    if (前 && y.今 > 0 && /#/.test(前.所 || 前.面 || '') && 同じ画面(y.列[y.今 - 1], s)) { y.今--; return; } // 上に重ねた面（プレビュー・表）を自分で閉じた時は、戻ったのと同じ（次の ‹ で また開かない）
    y.列 = y.列.slice(0, y.今 + 1).concat([s]).slice(-60); y.今 = y.列.length - 1;
  }
  // 途中の形（板を閉じて窓を開く、の間など）を数えないように、動きがおさまってから1回見る
  function 歩みをあとで見る() { clearTimeout(歩み.針); 歩み.針 = setTimeout(歩みを見る, 70); clearTimeout(歩み.針2); 歩み.針2 = setTimeout(歩みを見る, 500); }
  function 巻きを合わせる(s) {
    if (!s.巻) return; var 印 = 歩み.巻き番 = (歩み.巻き番 || 0) + 1, 残 = []; s.巻.forEach(function (上, el) { 残.push([el, 上]); });
    [0, 60, 200, 500, 1000, 1600].forEach(function (ms) { setTimeout(function () {
      if (印 !== 歩み.巻き番) return; 残 = 残.filter(function (x) { var el = x[0]; if (!el.isConnected) return false; var 下 = el.scrollHeight - el.clientHeight, 目 = x[1] < 0 ? 下 : x[1]; if (Math.abs(el.scrollTop - 目) > 2) el.scrollTop = 目; return ms < 500 || 下 + 2 < 目; });
    }, ms); });
  }
  function 画面を出す(冊, s, 向) {
    var y = 歩み[冊], p, el = null; y.直し中 = Date.now() + 700; y.親へ = 0;
    try {
      if (冊 === '話') {
        if (画面.今 !== s.頁) ページを見せる(s.頁); p = 画面.ページ[s.頁]; if (p && p.場所 && 場所は(p) !== s.面) p.場所.へ(s.面); el = 画面.中;
      } else {
        var 前 = 上の窓(); if (前 && 前.名 !== s.窓) { 窓の道 = 窓の道.filter(function (n) { return n !== 前.名; }); if (前.窓.隠す) 前.窓.隠す(); else 前.窓.閉じる(); }
        if (s.窓 && (p = 画面.ページ[s.窓])) {
          var 出ている = p.窓 && p.窓.状態() === '開き'; if (!出ている || !p.窓.いちばん上か()) { 左.歩み = true; try { 窓を見せる(p); } finally { 左.歩み = false; } }
          if (!画面.話す.hidden && p.窓 && p.窓.収める) p.窓.収める(); if (p.場所 && 場所は(p) !== s.所) p.場所.へ(s.所); el = p.箱;
        }
      }
    } catch (e) { 記録('歩み', e); }
    巻きを合わせる(s);
    if (向 && el && !document.documentElement.hasAttribute('data-軽く')) { el.setAttribute('data-歩み', 向); setTimeout(function () { el.removeAttribute('data-歩み'); }, 260); }
    歩みをあとで見る();
  }
  // その画面の ‹（見えている物だけ）。中の「もどる」（書庫の本など）が先、無ければ 頭の ‹
  function 見える戻る(冊) {
    var w = 冊 === '奥' ? 上の窓() : null, 根 = 冊 === '話' ? (画面.話す.hidden ? null : 画面.中) : w && w.箱; if (!根) return null;
    var 皆 = Array.prototype.filter.call(根.querySelectorAll('.部-ボ, .ch-頭の戻る, .wk-戻る'), function (e) { return e.offsetParent && !e.disabled && (中のもどるか(e) || !e.classList.contains('部-ボ')); });
    return 皆.filter(中のもどるか)[0] || 皆[0] || null;
  }
  function 中のもどるか(e) { return e.classList.contains('部-ボ') && /(もどる|戻る|^‹\s*紙)$/.test(String(e.textContent).trim()); }
  // 場所 を持たない窓（石ころ・絵日記 など）は、来た道より先に 中の「もどる」を押す
  function 中のもどる(冊) { var w = 冊 === '奥' ? 上の窓() : null, b = w && !w.場所 ? 見える戻る(冊) : null; return b && 中のもどるか(b) ? b : null; }
  function となりの画面(冊, 差) { var y = 歩み[冊], x = y.列[y.今 + 差]; return x && (!x.窓 || 画面.ページ[x.窓]) ? x : null; }
  // 戻る先。null = 覚えた道では戻さず、その画面の ‹ にまかせる（窓を閉じて宿の部屋だけになる時は メニューへ、チャットから開いた窓は 元の話へ）
  function 前の画面(冊) {
    var x = となりの画面(冊, -1), s = 今の画面(冊); if (!x || !s) return null;
    if (冊 === '話') { var 頁 = 画面.ページ[s.頁]; if (頁 && 頁.場所 && 頁.場所.根 && 頁.場所.根()) return null; } // 部屋の一覧が チャットのいちばん初め
    if (冊 === '話') return x.据え && !s.据え && 見える戻る(冊) ? null : x; // 一覧が横に並んでいた時の「前の部屋」は、一覧が無い今の形では 一覧へ
    if (s.窓 && (!x.窓 || (x.窓 !== s.窓 && 画面.ページ[s.窓].左から))) return null;
    return x;
  }
  function ボを押す(b) { 歩み.素通し = true; try { b.click(); } finally { 歩み.素通し = false; } }
  // 押し = ‹ のボタンから（来た道が使える時だけ true）。払いの時は、道が無ければ ‹ を押す。端末 = スマホの戻るボタン
  function 一つ戻る(冊, 押し, 端末) {
    歩みを見る(); var y = 歩み[冊], x = 前の画面(冊), 内 = 押し ? null : 中のもどる(冊); if (内) { ボを押す(内); y.親へ = 0; return true; }
    // 開き直した時など、来た道が無くても、窓の中に1つ上の所（場所.親。1本の編集 → 一覧）があれば そこへ。窓ごと閉じたり、ほかの窓へ飛んだりしない
    var 窓の = 冊 === '奥' ? 上の窓() : null, 親 = 窓の && 窓の.場所 && 窓の.場所.親 ? 窓の.場所.親(場所は(窓の)) : null;
    if (typeof 親 === 'string' && !(x && x.窓 === 窓の.名)) { y.親へ = Date.now() + 650; 窓の.場所.へ(親); 歩みをあとで見る(); return true; }
    if (x) { y.今--; 画面を出す(冊, x, '右'); return true; }
    if (押し) return false;
    var b = 見える戻る(冊), w = 冊 === '奥' ? 上の窓() : null;
    if (端末 && w && !w.左から && b && b.classList.contains('wk-戻る') && !前の窓(w)) { y.親へ = Date.now() + 650; if (w.窓.隠す) w.窓.隠す(); else w.窓.閉じる(); 歩みをあとで見る(); return true; } // スマホの戻る: 初めの所では メニューを出さずに 窓を閉じる
    if (b) { ボを押す(b); return true; }
    return false;
  }
  function 一つ進む(冊) { 歩みを見る(); var x = となりの画面(冊, 1); if (!x || !今の画面(冊)) return false; 歩み[冊].今++; 画面を出す(冊, x, '左'); return true; }
  // ---- スマホの戻るボタン: 上に出ている物から1つずつ。チャットが出ていれば チャットの中だけ → 一覧まで戻ったら チャットを閉じる。無ければ うしろの窓。何も無ければ false（宿から出る）
  function 戻る物があるか() { return !画面.メニュー.hidden || !画面.話す.hidden || !!上の窓(); }
  function 端末で戻る() {
    var 絵 = document.querySelector('.部-見る .部-見る-閉'); if (絵) { 絵.click(); return true; } // 大きく見ている絵が いちばん上
    if (選ぶ板.閉じる()) return true; if (!画面.メニュー.hidden) { メニューを開く(false); return true; }
    if (!画面.話す.hidden) { if (!一つ戻る('話', false, true)) 話すを開く(false); 歩みをあとで見る(); return true; }
    return 一つ戻る('奥', false, true);
  }
  // 小窓の外（まるごとの宿・ホーム画面に入れた宿・スマホのブラウザ）では、戻るボタンは ブラウザの「前のページ」になる。戻る物がある間だけ、同じ住所の段を いくつか積んでおき、1つ降りるたびに 端末で戻る を呼ぶ。戻る物が無くなったら 段を片づける（次の戻るで ふつうに宿から出る）
  var 段 = { 数: 4, 深: 0, 片づけ中: 0, 使う: false };
  function 段を合わせる() {
    if (!段.使う || Date.now() - 段.片づけ中 < 1200) return; if (段.片づけ中) { 段.片づけ中 = 0; 段.深 = +(history.state || {}).宿の段 || 0; } // 片づけの知らせが来なかった時は、本当の深さを読み直して もう一度
    try {
      if (戻る物があるか()) { while (段.深 < 段.数) { history.pushState({ 宿の段: 段.深 + 1 }, ''); 段.深++; } }
      else if (段.深 && (history.state || {}).宿の段 === 段.深) { 段.片づけ中 = Date.now(); history.go(-段.深); }
    } catch (e) { 段.使う = false; 記録('段', e); }
  }
  function 段を始める() {
    段.使う = !!(window.matchMedia && matchMedia('(pointer:coarse)').matches); if (!段.使う) return; 段.深 = +(history.state || {}).宿の段 || 0;
    window.addEventListener('popstate', function (e) {
      var n = +(e.state || {}).宿の段 || 0, 前 = 段.深; if ((e.state || {}).部見る) return; 段.深 = n;
      if (段.片づけ中) { 段.片づけ中 = 0; 段を合わせる(); return; }
      if (n >= 前) return; 端末で戻る(); setTimeout(段を合わせる, 700); // n === 前 は 絵を大きく見る札などが 自分の段を片づけただけ
    });
  }
  function 横に流れる中(t, 外) {
    for (var e = t; e && e !== 外 && e.nodeType === 1; e = e.parentNode) {
      if (e.scrollWidth > e.clientWidth + 2) { var ox = getComputedStyle(e).overflowX; if (ox === 'auto' || ox === 'scroll') return true; }
    }
    return false;
  }
  function 払えない所か(t) {
    if (!t || !t.closest || t.closest('[data-払いなし], input, textarea, select, canvas, iframe, video, [contenteditable="true"], .土台-左のメニュー, .土台-左の重さ')) return true;
    if (t.closest('.土台-メニュー') ? !札を探す(t) : !t.closest('.土台-話す, [data-窓], .土台-背景')) return true; // メニューは 札の払いだけ
    // 札・幕・知らせなど、画面の上に重なった物
    try { var 選 = window.getSelection && getSelection(); if (選 && !選.isCollapsed && String(選)) return true; } catch (e) { }
    for (var e = t; e && e.nodeType === 1 && e !== document.body; e = e.parentNode) if (getComputedStyle(e).touchAction === 'none') return true;
    return 横に流れる中(t, document.body);
  }
  // ---- 札の払い（01-02）: 部品の 札たち がある画面では、左右の払いは となりの札へ（端の次は 反対の端）。戻るは ‹ と端末の戻る
  function 見えるか(e) { return !!(e && e.getClientRects && e.getClientRects().length); }
  function 弟たち(e) { var 出 = []; while ((e = e.nextElementSibling)) if (見えるか(e) && !/^(STYLE|SCRIPT)$/.test(e.tagName)) 出.push(e); return 出; }
  // t のいる所から上へ見て、いちばん近い札の列と、その下の中身を返す
  function 札を探す(t) {
    for (var e = t; e && e.nodeType === 1 && e !== document.body; e = e.parentElement) {
      for (var s = e; s; s = s.previousElementSibling) {
        var 帯 = s.matches('[data-札払い]') ? s : [].filter.call(s.children, function (c) { return c.matches('[data-札払い]'); })[0];
        if (!帯 || !見えるか(帯) || 札の並び(帯).length < 2 || !帯.querySelector('[aria-current]')) continue;
        var 箱 = s.parentElement, 枠の中 = 箱 && 箱.hasAttribute('data-窓') && 箱.querySelector('.wk-中'), 中身 = 枠の中 ? [枠の中] : (s === 帯 ? [] : 弟たち(帯)).concat(弟たち(s)); // 窓の上の段の札なら 窓の中身だけ（帯の ‹ などは動かさない）
        if (中身.length) return { 帯: 帯, 中身: 中身 };
      }
      if (e.matches('[data-窓], .土台-話す, .土台-メニュー')) return null;
    }
    return null;
  }
  function 札の並び(帯) { return [].filter.call(帯.children, function (b) { return b.tagName === 'BUTTON' && !b.disabled && !b.hasAttribute('data-外') && 見えるか(b); }); }
  function となりの札(帯, 手) { // 手 = 指の向き（右 1・左 -1）
    var 並 = 札の並び(帯), i = 並.findIndex(function (b) { return b.hasAttribute('aria-current'); }); if (i < 0) i = 手 < 0 ? -1 : 0; return 並[(i - 手 + 並.length) % 並.length];
  }
  function 札の名(b) { return (b.getAttribute('data-札') || b.textContent || '').trim(); }
  function 札を見せる(帯) { var b = 帯.querySelector('[aria-current]'); if (b && 帯.scrollWidth > 帯.clientWidth + 2) 帯.scrollLeft += b.getBoundingClientRect().left + b.offsetWidth / 2 - 帯.getBoundingClientRect().left - 帯.clientWidth / 2; }
  function 札へ替える(帯, 次) { // 押したのと同じ道で替え、描き直された後の 列と中身を返す
    var 名 = 札の名(次), 場 = 帯.closest('[data-窓], .土台-話す, .土台-メニュー') || document; ボを押す(次);
    var 後 = 帯.isConnected ? 帯 : [].filter.call(場.querySelectorAll('[data-札払い]'), function (x) { return 見えるか(x) && 札の並び(x).some(function (b) { return 札の名(b) === 名; }); })[0];
    if (!後) return null; 札を見せる(後); return 札を探す(後) || null;
  }
  function 歩みを始める() {
    if (歩み.起きた) return; if (一つ窓) { 歩み.起きた = true; 払いを付ける(); return; } 歩み.起きた = true; 段を始める(); 歩みを見る();
    document.addEventListener('click', function (e) {
      歩み.押した = Date.now(); var b = e.target && e.target.closest && e.target.closest('.部-ボ, .ch-頭の戻る, .wk-戻る'); if (b && ((b.classList.contains('部-ボ') && !中のもどるか(b)) || !b.closest('.土台-話す, [data-窓]'))) b = null; var 冊 = 持ち主(b), 戻押 = 歩み.戻押;
      // v129（12-27「チャットから戻ろうとしたら カレンダーが開いた」）: ‹ を押して一覧が出ると、同じ所に左のメニューのいちばん上の品が来る。続けて2回押した指で それが開かないように、‹ のすぐあと 同じ所への押しは（‹ でなければ）受けない
      if (e.isTrusted && !b && 戻押 && e.detail && e.timeStamp - 戻押.時 < 700 && Math.abs(e.clientX - 戻押.x) + Math.abs(e.clientY - 戻押.y) < 48) { e.preventDefault(); e.stopImmediatePropagation(); return; }
      if (e.isTrusted) 歩み.戻押 = b && e.detail ? { 時: e.timeStamp, x: e.clientX, y: e.clientY } : null;
      if (b && !歩み.素通し && !中のもどるか(b) && 一つ戻る(冊, true)) { e.preventDefault(); e.stopImmediatePropagation(); return; }
      if (b) 歩み[冊].親へ = Date.now() + 650; else if (e.isTrusted) 歩み.話.直し中 = 歩み.奥.直し中 = 0;
      歩みをあとで見る();
    }, true);
    document.addEventListener('scroll', function (e) {
      var el = e.target, y = 歩み[持ち主(el)], s = y.列[y.今]; if (!s || !el || el.nodeType !== 1 || Date.now() - 歩み.押した < 700 || Date.now() < y.直し中 || (el.classList && el.classList.contains('ch-列'))) return; // チャットの列は 読んでいた泡を自分で覚えている
      if (!s.巻) s.巻 = new Map(); s.巻.set(el, el.scrollHeight - el.scrollTop - el.clientHeight < 4 ? -1 : el.scrollTop); if (s.巻.size > 12) s.巻.delete(s.巻.keys().next().value);
    }, { capture: true, passive: true });
    ['touchstart', 'wheel'].forEach(function (n) { document.addEventListener(n, function () { 歩み.巻き番 = (歩み.巻き番 || 0) + 1; }, { capture: true, passive: true }); }); // 自分で送り始めたら 位置合わせはやめる
    setInterval(function () { if (!document.hidden) 歩みを見る(); }, 1500); // 押さずに変わった分（知らせから開いた など）
    払いを付ける();
  }
  // ---- 指: 横だと分かったら 画面が指について動き、はなした所で決まる（途中で戻せば やめる）
  function 払いを付ける() {
    var 払 = null, 印 = 要素('div', '土台-歩みの印', document.body); 印.hidden = true; 印.setAttribute('aria-hidden', 'true'); var 矢 = 要素('b', '', 印), 名 = 要素('span', '', 印);
    function しきい() { return Math.min(96, window.innerWidth * 0.26); }
    function 動かす物(冊, 先) { // 板の中だけ変わるなら 中だけ、窓ごと変わるなら 窓ごと
      if (冊 === '話') return 画面.中; var w = 上の窓(); return !w ? null : 先 && 先.窓 === w.名 ? w.箱.querySelector('.wk-中') : w.箱;
    }
    function 片づける(el) { if (el) { el.style.transition = ''; el.style.transform = ''; el.style.opacity = ''; el.removeAttribute('data-払い中'); } 印.hidden = true; 印.removeAttribute('data-決'); }
    function やめる() { var p = 払; 払 = null; if (!p || !p.横) return; if (p.札) { 札を戻す(p); return; } var el = p.el; if (el) { el.style.transition = 'transform .18s ease-out'; el.style.transform = 'translateX(0)'; } 印.hidden = true; setTimeout(function () { if (!払) 片づける(el); }, 190); }
    // 札の払い: 中身（いくつかの板）をいっしょに動かす。動いている間だけ、外の箱が横に流れないようにする
    function 札を動かす(中身, px, 時, 形) { 中身.forEach(function (e) { e.style.transition = 時 ? 'transform ' + 時 + 'ms ' + 形 : 'none'; e.style.transform = px ? 'translateX(' + px + 'px)' : 'translateX(0)'; }); }
    function 札を始める(中身) { 中身.forEach(function (e) { e.setAttribute('data-払い中', ''); }); var 箱 = 中身[0].parentElement; if (箱 && !箱.hasAttribute('data-札の外')) 箱.setAttribute('data-札の外', ''); }
    function 札を片づける(中身) { 中身.forEach(片づける); var 箱 = 中身[0] && 中身[0].parentElement; if (箱) 箱.removeAttribute('data-札の外'); }
    function 札を戻す(p) { 印.hidden = true; 札を動かす(p.札.中身, 0, 180, 'ease-out'); setTimeout(function () { 札を片づける(p.札.中身); }, 190); }
    function 札へ(札, 手, 済) { // 手の向きへ流して 替え、反対側から入って 落ち着く
      var g = 木札.手, 幅 = Math.min(札.中身[0].clientWidth || 420, 420), 流 = 済 ? 90 : 130;
      if (!木札.動かすか()) { 札を片づける(札.中身); 札へ替える(札.帯, となりの札(札.帯, 手)); return; }
      札を始める(札.中身); 札を動かす(札.中身, 手 * 幅, 流, 'ease-in');
      setTimeout(function () {
        var 次 = となりの札(札.帯, 手); 札を片づける(札.中身); if (!札.帯.isConnected || !次) return;
        var 新 = 札へ替える(札.帯, 次); if (!新) return; 札を始める(新.中身); 札を動かす(新.中身, -手 * 幅 * .6, 0); void 新.中身[0].offsetWidth; 札を動かす(新.中身, 0, g.札替え, g.着く形);
        setTimeout(function () { if (!払 || !払.札 || 払.札.中身[0] !== 新.中身[0]) 札を片づける(新.中身); }, g.札替え + 20);
      }, 流);
    }
    // 横へ動くと決まった所から: 行き先を見て、あれば印を出す（無ければ false）
    function 横に(p, 手) {
      var 札 = p.元 && p.元.nodeType === 1 ? 札を探す(p.元) : null;
      if (札) { p.手 = 手; p.札 = 札; p.横 = true; 札を始める(札.中身); 矢.textContent = 手 > 0 ? '‹' : '›'; 名.textContent = 札の名(となりの札(札.帯, 手)); 印.setAttribute('data-側', 手 > 0 ? '左' : '右'); 印.hidden = false; return true; }
      if (一つ窓 && !p.外 || p.元 && p.元.closest && p.元.closest('.土台-メニュー')) return false; 歩みを見る(); p.手 = 手; p.向 = 歩み.向き[手 > 0 ? '右' : '左']; var 戻 = p.向 === '戻', w = 上の窓(), 先 = 一つ窓 ? (戻 && w && w.場所 && w.場所.親 && typeof w.場所.親(場所は(w)) === 'string' ? { 窓: w.名, 名: 'もどる' } : null) : 戻 ? 前の画面(p.冊) : となりの画面(p.冊, 1);
      if (!一つ窓 && 戻 && 中のもどる(p.冊)) 先 = { 窓: w.名, 名: 'もどる' };
      if (!先 && (一つ窓 || !(戻 && 見える戻る(p.冊)))) return false;
      p.横 = true; p.el = 動かす物(p.冊, 先); if (p.el) p.el.setAttribute('data-払い中', '');
      矢.textContent = 手 > 0 ? '‹' : '›'; 名.textContent = 先 ? 先.名 : ''; 印.setAttribute('data-側', 手 > 0 ? '左' : '右'); 印.hidden = false; return true;
    }
    function 進める(p, dx) {
      p.dx = dx; p.跡.push([Date.now(), dx]); if (p.跡.length > 6) p.跡.shift();
      var 進 = Math.max(0, dx * p.手), 決 = 進 > (p.速 ? 36 : p.札 ? 札の境(p) : しきい()); if (p.札) 札を動かす(p.札.中身, 進 * p.手, 0); else if (p.el) p.el.style.transform = 'translateX(' + 進 * p.手 + 'px)';
      印.style.opacity = String(Math.min(1, 進 / 50)); if (決) 印.setAttribute('data-決', ''); else 印.removeAttribute('data-決');
    }
    function 札の境(p) { return (p.札.中身[0].clientWidth || window.innerWidth) * 木札.手.札の割; }
    function 離す() {
      var p = 払; if (!p) return; if (!p.横) { 払 = null; return; }
      var 進 = p.dx * p.手, a = p.跡[0], z = p.跡[p.跡.length - 1], 速 = a && z && z[0] > a[0] ? (z[1] - a[1]) * p.手 / (z[0] - a[0]) : 0;
      if (p.速 ? !(進 > 36 && 速 > 0.3 && Date.now() - p.時 < 700 && Date.now() - z[0] < 200) : !(速 > -0.15 && (進 > (p.札 ? 札の境(p) : しきい()) || (進 > 36 && 速 > 0.45 && !(p.札 && Date.now() - z[0] > 木札.手.止まり + 30))))) { やめる(); return; } // 速 = 中身も横に動く所から始めた払い。シュッと払った時だけ
      if (p.札) { 払 = null; 印.hidden = true; 印.removeAttribute('data-決'); 札へ(p.札, p.手, true); return; }
      払 = null; var el = p.el, 軽 = document.documentElement.hasAttribute('data-軽く'), 行 = function () { 片づける(el); if (p.向 === '戻') 一つ戻る(p.冊); else 一つ進む(p.冊); };
      印.hidden = true; if (!el || 軽) { 行(); return; }
      el.style.transition = 'transform .14s ease-in, opacity .14s ease-in'; el.style.transform = 'translateX(' + p.手 * Math.min(window.innerWidth, 420) + 'px)'; el.style.opacity = '.3'; setTimeout(行, 140);
    }
    // 塊が自分で見分けた払い（塊/指の払い.js。切り離した枠の中の指も ここへ来る）。段 = 始 {x, y, 手, 速} → 動 横の動き → 終 か や。el = さわった物の居場所
    var 外針 = 0; 歩み.払う = function (段, el, v) {
      clearTimeout(外針); if (段 === '始') {
        if (払 && 払.横) { if (払.札) 札を片づける(払.札.中身); else 片づける(払.el); } 払 = null; if (!el || !v || v.x < 歩み.はし || v.x > window.innerWidth - 歩み.はし) return; var p = { x: v.x, y: v.y, 時: Date.now(), 横: false, dx: 0, 跡: [], 冊: 持ち主(el), 元: el, 速: !!v.速, 外: true }; if (!横に(p, v.手 > 0 ? 1 : -1)) return; 払 = p;
      } else if (!払 || !払.外) return; else if (段 === '動') 進める(払, +v || 0); else if (段 === '終') { 離す(); return; } else { やめる(); return; }
      外針 = setTimeout(function () { if (払 && 払.外) やめる(); }, 6000); // 中の枠が消えて 終わりの知らせが来なかった時
    };
    document.addEventListener('touchstart', function (e) {
      if (e.target.closest && e.target.closest('[data-払い="係"]')) return; if (払 && 払.横) { やめる(); return; } 払 = null; if (e.touches.length !== 1) return; var t = e.touches[0], W = window.innerWidth;
      if (t.clientX < 歩み.はし || t.clientX > W - 歩み.はし || 払えない所か(e.target)) return;
      払 = { x: t.clientX, y: t.clientY, 時: Date.now(), 横: false, dx: 0, 跡: [], 冊: 持ち主(e.target), 元: e.target }; // 1つの窓だけの小窓では、札の払いだけ（横に が見分ける）
    }, { passive: true });
    document.addEventListener('touchmove', function (e) {
      var p = 払; if (!p || p.外) return; if (e.touches.length !== 1) { やめる(); return; } var t = e.touches[0], dx = t.clientX - p.x, dy = t.clientY - p.y;
      if (!p.横) {
        if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
        if (Math.abs(dx) < Math.abs(dy) * 1.4 || Date.now() - p.時 > 600) { 払 = null; return; } // 縦に送る・長押し
        if (!横に(p, dx > 0 ? 1 : -1)) { 払 = null; return; }
      }
      進める(p, dx); if (e.cancelable) e.preventDefault();
    }, { passive: false });
    document.addEventListener('touchend', function () { if (払 && !払.外) 離す(); }, { passive: true });
    document.addEventListener('touchcancel', function () { if (払 && !払.外) やめる(); }, { passive: true });
    // パソコン: マウスの 戻る・進む ボタンと、板をなでる横の送り（トラックパッド）。ブラウザ自身の「前のページへ」にはしない
    if (!一つ窓) ['mousedown', 'mouseup', 'auxclick'].forEach(function (n) { window.addEventListener(n, function (e) { if (e.button !== 3 && e.button !== 4) return; e.preventDefault(); if (n !== 'mouseup') return; var 冊 = 持ち主(e.target); if (e.button === 3) 一つ戻る(冊); else 一つ進む(冊); }); });
    var 輪 = { 和: 0, 時: 0, 休: 0 };
    document.addEventListener('wheel', function (e) {
      if (e.ctrlKey || Math.abs(e.deltaX) < 4 || Math.abs(e.deltaX) < Math.abs(e.deltaY) * 2) return; var 今 = Date.now(); if (今 - 輪.時 > 250) { 輪.和 = 0; 輪.可 = !払えない所か(e.target); } 輪.時 = 今; if (!輪.可) return;
      if (今 < 輪.休) { 輪.休 = 今 + 250; return; } 輪.和 += e.deltaX; if (Math.abs(輪.和) < 160) return; var 手 = 輪.和 < 0 ? '右' : '左'; 輪.和 = 0; 輪.休 = 今 + 500; var 札 = 札を探す(e.target); if (札) { 札へ(札, 手 === '右' ? 1 : -1); return; } if (一つ窓 || e.target.closest('.土台-メニュー')) return; if (歩み.向き[手] === '戻') 一つ戻る(持ち主(e.target)); else 一つ進む(持ち主(e.target));
    }, { passive: true });
  }
  function 小窓に閉じてと言う() { try { if (預かり.小窓 && 預かり.小窓.閉じる) 預かり.小窓.閉じる(); } catch (e) { } }
  function 開いた窓を覚える() { しまう書く('開いた窓', Object.keys(画面.ページ).filter(function (k) { var q = 画面.ページ[k]; return q.窓 && q.窓.状態() !== '閉じ'; })); }
  // v45: 窓の道（開いた順）。‹ 戻る で、この窓を閉じて1つ前の窓へ。前が無ければメニューを開く
  var 窓の道 = [];
  function 前の窓(p) { return 画面.ページ[窓の道.filter(function (n) { var y = 画面.ページ[n]; return n !== p.名 && y && y.窓 && y.窓.状態() !== '閉じ'; }).pop()]; } // ✕ で閉じた窓は 前の窓に数えない
  function 窓で戻る(p) { // 来た道（歩み）があれば、ここへは来ない（‹ を押した時に 歩み が先に受ける）
    窓の道 = 窓の道.filter(function (n) { return n !== p.名; });
    if (p.左から) { try { (p.窓.隠す || p.窓.閉じる)(); } catch (e) { } p.左から = false; 話すを開く(true); return; } // v60: 左のメニューから開いた窓は ‹ でチャットへもどる（v75: ✕ は閉じるだけ。チャットも閉じたまま）
    try { (p.窓.隠す || p.窓.閉じる)(); } catch (e) { }
    var q = 前の窓(p);
    if (q && q.窓) { if (q.窓.状態() === '開き') q.窓.前へ(); else q.窓.開く(); }
    else if (画面.話す.hidden) メニューを開く(true); // v114: となりにチャットが見えていれば、メニューは出さない
  }
  // ================= 重ね（v137 12-27。いくつかのボタンを1つにまとめる）=================
  //   メニュー の塊で「1つのボタンに重ねた」グループの物は、どの窓にも 題のすぐ下に 札（中の物ぜんぶ）が付く。何をどの順で重ねたかは メニュー の塊だけが持ち、ここは毎回それを見て描く（窓の側には覚えないので、開き直し・戻る・進む・別の道から開いた時も同じ）
  //   札で替えると、前の窓を隠して 次の窓を同じ場所・同じ大きさで出す。歩み（‹ 戻る）では 重ねた物ぜんぶで1つの画面に数える（札を何回替えても、‹ 1回で 重ねる前の所へ）
  function 重ねたち() { var 口 = 預かり.メニュー; if (一つ窓 || !口 || typeof 口.重ねたち !== 'function') return []; try { return 口.重ねたち(品のうつし()); } catch (e) { 記録('重ね', e, 'メニュー'); return []; } }
  function 重ねの今(品々, p) { var 窓の = 品々.filter(function (x) { return x.頁 === p.名; }), 所 = 窓の.length > 1 ? 場所は(p) : ''; return 窓の.filter(function (x) { return (x.所 || '') === 所; })[0] || 窓の[0] || null; }
  // 重ねたボタンを押した時に開く物: もう出ている（小さくした）窓があれば それ、無ければ 最初に開くと決めた物
  function 重ねの品(id) {
    var g = 重ねたち().filter(function (x) { return x.id === id; })[0]; if (!g) return null;
    var 出 = null, z = -1; g.品々.forEach(function (x) { var q = x.頁 && 画面.ページ[x.頁]; if (!q || !q.窓 || q.窓.状態() === '閉じ') return; var n = q.窓.状態() === '開き' ? +q.箱.style.zIndex || 0 : 0; if (n > z) { z = n; 出 = q; } });
    var x = 出 ? 重ねの今(g.品々, 出) : g.品々.filter(function (y) { return y.鍵 === g.初; })[0]; if (x) 画面.ページ[x.頁].重 = id; return x && { 鍵: x.鍵, 頁: x.頁, 所: 出 ? undefined : x.所, 押す: x.押す };
  }
  function 重ねの面へ(x) { var q = 画面.ページ[x.頁]; if (x.所 !== undefined && q && q.場所 && 場所は(q) !== x.所) q.場所.へ(x.所); } // 1枚の窓に面が2つある物（カレンダーとホワイトボード）
  function 重ねを開く(id) { var x = 重ねの品(id); if (!x || x.押す() === false) return false; 重ねの面へ(x); return true; }
  function 重ねを塗る(p) {
    if (!p || !p.窓 || !p.窓.上の段) return; var 段 = p.窓.上の段(), 皆 = 重ねたち().filter(function (g) { return g.品々.some(function (x) { return x.頁 === p.名; }); }), g = 皆.filter(function (x) { return x.id === p.重; })[0] || 皆[0];
    var 形 = g ? JSON.stringify([g.id, g.品々.map(function (x) { return [x.鍵, x.名前, x.絵, (x.画像 || '').length]; })]) : ''; p.重ね = g ? { id: g.id, 品々: g.品々, 札: p.重ね && p.重ねた形 === 形 ? p.重ね.札 : null } : null;
    if (p.重ねた形 !== 形) { p.重ねた形 = 形; 段.textContent = ''; 段.hidden = !g; if (g) p.重ね.札 = 預かり.部品.札たち(段, g.品々.map(function (x) { return { 名: x.鍵, 字: x.名前, 絵: x.絵, 画像: x.画像, 外: !x.頁 }; }), function (鍵) { 重ねで替える(p, 鍵); }, { 形: '重ね' }); }
    重ねの光(p);
  }
  function 重ねの光(p) {
    if (!p || !p.重ね) return; var x = 重ねの今(p.重ね.品々, p), 帯 = p.重ね.札.帯; if (!x || p.重ね.光 === x.鍵) return; p.重ね.光 = x.鍵; p.重ね.札.光らせる(x.鍵);
    var b = 帯.querySelector('[aria-current]'); if (b && 帯.scrollWidth > 帯.clientWidth) 帯.scrollLeft = b.offsetLeft - (帯.clientWidth - b.offsetWidth) / 2; // 多い時は、今の札が見える所まで送る
  }
  function 重ねを塗り直す() { Object.keys(画面.ページ).forEach(function (k) { 重ねを塗る(画面.ページ[k]); }); }
  function 重ねで替える(p, 鍵) {
    var 重 = p.重ね, x = 重 && 重.品々.filter(function (y) { return y.鍵 === 鍵; })[0]; if (!x) return;
    if (!x.頁) { x.押す(); return; } // アプリ・リンク・選ぶ札が先に出る物: いつものボタンと同じ
    var q = 画面.ページ[x.頁], y = 歩み.奥; if (重ねの今(重.品々, p) === x) return;
    歩みを見る(); y.列 = y.列.slice(0, y.今 + 1); while (y.列.length && 重.品々.some(function (m) { return m.頁 && m.頁 === y.列[y.列.length - 1].窓; })) y.列.pop(); y.今 = y.列.length - 1; y.直し中 = y.親へ = 0;
    if (q !== p) {
      var 写し = p.窓.形を写す(); 窓の道 = 窓の道.filter(function (n) { return n !== p.名; }); if (q.窓 && q.窓.状態() === '開き') q.窓.隠す(); p.窓.隠す();
      左.歩み = true; try { 窓を見せる(q, 写し); } finally { 左.歩み = false; } q.左から = p.左から; q.重 = 重.id; 重ねを塗る(q);
    }
    重ねの面へ(x); 重ねの光(q); 歩みをあとで見る();
  }
  function 窓を見せる(p, 写し) {
    // 左.押し中 = 板から開く・左.時 = 左の板で押した品が 少しあとに窓を開いた・左.歩み = 戻る／進む で出す（チャットには手を出さない）
    var 話 = !画面.話す.hidden, 後で = !左.押し中 && 左.時 && Date.now() - 左.時 < 1500 && 話, 前へ; if (後で) 左.時 = 0;
    if (!p.窓) p.窓 = 預かり.窓の枠.着せる(p.箱, {
      名前: p.見出し || p.名, 絵: p.絵, 戻る: function () { 窓で戻る(p); }, 置いた: 話す幅を塗る, 札を押した: function () { 話をどける(p); }, 共有: function () { 合図を出す('共有を開く', {}, '土台'); },
      見えた: function () { p.札.setAttribute('aria-current', 'page'); 灯よけ.窓が変わった(); 開いた窓を覚える(); if (p.見えた) try { p.見えた(); } catch (e) { 記録('見えた', e, p.塊); } 合図を出す('ページが変わった', { 名前: p.名 }, '土台'); },
      隠れた: function (わけ) { p.札.removeAttribute('aria-current'); 話す幅を塗る(); if (確認中()) 確認を見直す(60); 灯よけ.窓が変わった(); if (一つ窓 === p.名) { 小窓に閉じてと言う(); } else 開いた窓を覚える(); if (p.隠れた) try { p.隠れた(わけ); } catch (e) { 記録('隠れた', e, p.塊); } if (わけ === '閉じた') p.左から = false; }
    });
    if (p.窓.共有を見せる) p.窓.共有を見せる(!!p.渡す物); if (p.窓.赤く) p.窓.赤く(!!起こし手[p.塊]);
    重ねを塗る(p); if (写し) p.窓.継ぐ(写し);
    if (!左.歩み) p.左から = false;
    前へ = (!左.歩み && 話をどける(p, 左.幅)) || 左.歩み || 左.押し中 || 後で;
    if (p.窓.いちばん上か() && !前へ) p.窓.最小化(); else { 窓の道 = 窓の道.filter(function (n) { return n !== p.名; }).concat([p.名]).slice(-12); if (p.窓.状態() === '開き') p.窓.前へ(); else p.窓.開く(); }
    if (話 && !左.歩み && !画面.話す.hidden && p.窓.収める) p.窓.収める(); // 並べる席は無いが 横に空きがある画面: 板の横に収める
    return true;
  }
  function ページを見せる(名) {
    var p = 画面.ページ[名]; if (!p) return false;
    if (窓で開くか(p)) return 窓を見せる(p);
    var 前 = 画面.ページ[画面.今];
    if (前 && 前 !== p) { 前.箱.hidden = true; 前.札.removeAttribute('aria-current'); if (前.隠れた) try { 前.隠れた(); } catch (e) { 記録('隠れた', e, 前.塊); } }
    画面.今 = 名; p.箱.hidden = false; p.札.setAttribute('aria-current', 'page'); 題を塗る(); 据えを塗る();
    しまう書く('最後のページ', 名);
    if (!起動中 && 画面.話す.hidden) { 話すを開く(true); 合図を出す('ページが変わった', { 名前: 名 }, '土台'); return true; }
    if (画面.話す.hidden) return true; // 閉じた板の中のページは、開いた時に 見えた を呼ぶ
    if (p.見えた) try { p.見えた(); } catch (e) { 記録('見えた', e, p.塊); }
    合図を出す('ページが変わった', { 名前: 名 }, '土台');
    return true;
  }
  // ---------------- メニュー（マスコットからも ☰ からも、同じ1つのメニューを開く）
  // 縦: 品の表（どの塊が何を置いたか = 鍵・名前・絵・分類・押す）は土台が1か所で持つ。
  //     並べ方（⭐ よく使う・📱 アプリ・⚙ 設定 の札、✏ で中身と並び順、自分のボタン）は メニュー の塊が預けた口が描く。
  //     口がいなければ、今までどおりタイルを1面に並べる（品の札 = 土台-メニューの品）。
  var メニューの品々 = [], メニューを開いた時 = 0;
  function 品の押し(塊名, 押す) {
    return function () { if (Date.now() - メニューを開いた時 < 450) return false; if (左.から && !画面.話す.hidden) 左.時 = Date.now(); メニューを開く(false); try { 押す(); } catch (e) { 記録('メニュー', e, 塊名); } return true; };
  }
  function 品を足す(塊名, o, 押す, 札なし) {
    o = 替えた(塊名, o);
    var 品 = { 鍵: 塊名 + '/' + String(o.名前), 名前: String(o.見出し || o.名前), 絵: String(o.絵 || '・'), 分類: o.分類 === '設定' || (台帳の塊(塊名) || {}).分類 === '設定' ? '設定' : '道具', 押す: 品の押し(塊名, 押す), 札: null, 頁: o.頁 || '', 所: o.所 }, 元押し = 品.押す;
    品.押す = function () { var r = 元押し(); if (r !== false && 品.頁) 重ねの面へ(品); return r; }; // 頁・所 = 押すと開く窓と、その中の面（分かる物だけ）
    if (!札なし) { var b = 品.札 = 要素('button', '土台-メニューの品', 画面.メニュー); 要素('span', '土台-品の絵', b, 品.絵); 要素('span', '土台-品の名', b, 品.名前); b.onclick = 品.押す; }
    if (出さない品.indexOf(品.鍵) < 0) メニューの品々.push(品); else if (品.札) 品.札.hidden = true;
    if (!画面.メニュー.hidden) メニューを描く(false);
    if (左.形) 左の品を置く(); // 起き終わったあとに増えた品
    return 品;
  }
  // v70: ノーツの「開く」。メニューの品を 名前で探して、押したのと同じことをする（開くだけ。無い名は何もしない）
  function 品を探す(名) { return メニューの品々.filter(function (p) { return p.鍵.split('/')[1] === String(名); })[0] || null; }
  function 品を開く(名) {
    var p = 品を探す(名); return p ? p.押す() !== false : false; // 開いた物がチャットの下に隠れないようにするのは 窓を見せる の側（v131）
  }
  function メニューに置く(塊名, o) { return 品を足す(塊名, o, o.押す).札; }
  var ホームの品 = { 鍵: '土台/ホーム', 名前: 'ホーム', 絵: '🏠', 分類: '道具', 押す: 品の押し('土台', function () { if (window.__ykHome && window.__ykHome()) return; ホームへ(); }) }; // 小窓の中では、まるごとの宿を開く
  function 品のうつし() { return [ホームの品].concat(メニューの品々).map(function (p) { return Object.freeze({ 鍵: p.鍵, 名前: p.名前, 絵: p.絵, 分類: p.分類, 頁: p.頁 && 画面.ページ[p.頁] && 窓で開くか(画面.ページ[p.頁]) ? p.頁 : '', 所: p.所, 押す: p.押す }); }); }
  function メニューを描く(開けた) { if (!預かり.メニュー) return; try { 画面.メニュー.setAttribute('data-板', '1'); 預かり.メニュー.描く(画面.メニュー, 品のうつし(), !!開けた); } catch (e) { 記録('メニュー', e, 'メニュー'); } }
  function メニューを開く(b) {
    if (!画面.メニュー) return;
    var 開ける = b === undefined ? 画面.メニュー.hidden : !!b;
    左.から = false; // チャットの縦メニューの ☰ から開いた時だけ true（押した品の窓は、左の板の品と同じに 板から開く = ‹ で元の話へ）
    if (開ける && 画面.メニュー.hidden) { メニューを開いた時 = Date.now(); メニューを描く(true); }
    if (!開ける && !画面.メニュー.hidden) 揃え.急ぐ(); // v57: 閉じたら、編集した分をまとめて門へ
    画面.メニュー.hidden = !開ける; if (開ける) document.documentElement.setAttribute('data-メニュー', ''); else document.documentElement.removeAttribute('data-メニュー'); // 小窓で、木札をメニューより手前に出す印（骨組み.css）
    return 開ける;
  }
  // ホーム: メニュー・🏮 話す板・開いている窓を閉じて、宿の部屋だけにする
  function ホームへ(札は残す) { // 札は残す === true: 小さくしてある窓は閉じない（小窓の戻るボタン。v84）
    メニューを開く(false); 話すを開く(false);
    Object.keys(画面.ページ).forEach(function (k) { var q = 画面.ページ[k]; q.左から = false; try { if (q.窓 && q.窓.状態() !== '閉じ' && !(札は残す === true && q.窓.状態() === '小')) q.窓.閉じる(); } catch (e) { 記録('ホーム', e, q.塊); } });
  }

  function みなしまう() {
    木札.手.すぐ = true; setTimeout(function () { 木札.手.すぐ = false; }, 0); // 01-02: みんなしまう時は 飛ぶ板を出さず その場で消す
    var r = { 名: [], 話す: !!画面.話す && !画面.話す.hidden }; メニューを開く(false); 話すを開く(false);
    Object.keys(画面.ページ).forEach(function (k) { var q = 画面.ページ[k]; q.左から = false; try { if (q.窓 && q.窓.状態() === '開き') { q.窓.最小化(); r.名.push(q.見出し || q.名); } } catch (e) { 記録('しまう', e, q.塊); } });
    return r;
  }

  // ---------------- 画面を消さない（長い録音のあいだ。持ち主ごとに数える）
  var 起こし手 = {}, 起こしの錠 = null;
  function 赤い印(持ち主) { Object.keys(画面.ページ || {}).forEach(function (k) { var q = 画面.ページ[k]; if (q.塊 === 持ち主 && q.窓 && q.窓.赤く) q.窓.赤く(!!起こし手[持ち主]); }); } // 録っている間の窓のタブに 赤い印
  function 起こしておく(持ち主, b) {
    if (b) 起こし手[持ち主] = 1; else delete 起こし手[持ち主]; 赤い印(持ち主);
    var 要る = Object.keys(起こし手).length > 0;
    try {
      if (要る && !起こしの錠 && navigator.wakeLock) navigator.wakeLock.request('screen').then(function (l) { 起こしの錠 = l; l.addEventListener('release', function () { 起こしの錠 = null; }); }, function () { });
      if (!要る && 起こしの錠) { 起こしの錠.release(); 起こしの錠 = null; }
    } catch (e) { }
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden && Object.keys(起こし手).length) 起こしておく(Object.keys(起こし手)[0], true); });

  // ---------------- 飾り（骨組みの上に掛ける見た目。外すと骨組みだけになる）
  var 飾りの口 = {
    掛ける: function (href) {
      var l = document.getElementById('土台-飾り');
      if (!l) { l = document.createElement('link'); l.id = '土台-飾り'; l.rel = 'stylesheet'; document.head.appendChild(l); }
      l.href = window.宿の住所 && String(href).indexOf('?') < 0 ? window.宿の住所(String(href)) : String(href) + (window.宿の版 ? (String(href).indexOf('?') < 0 ? '?' : '&') + 'v=' + encodeURIComponent(window.宿の版) : ''); l.disabled = false; document.documentElement.setAttribute('data-飾り', 'あり');
    },
    外す: function () { var l = document.getElementById('土台-飾り'); if (l) l.disabled = true; document.documentElement.setAttribute('data-飾り', 'なし'); },
    掛かっているか: function () { return document.documentElement.getAttribute('data-飾り') === 'あり'; },
    // 着せ替えの色: 骨組み.css の変数（--床 --面 --文字 …）を上から置く。外すと骨組みの色にもどる
    色を置く: function (変数, 名) { var st = document.documentElement.style; 色の口.外す(); Object.keys(変数 || {}).forEach(function (k) { if (/^--/.test(k)) { st.setProperty(k, String(変数[k])); 色の口.置いた.push(k); } }); document.documentElement.setAttribute('data-着せ替え', 名 || '色'); },
    色を外す: function () { 色の口.外す(); document.documentElement.removeAttribute('data-着せ替え'); },
    // 軽くする（ちらつき直しの教え）: 動きを止め、飾りの層を隠す。入れたかどうかは html の data-軽く だけで見る
    軽く: function (b, ひかえめ) { var h = document.documentElement; if (b) h.setAttribute('data-軽く', '1'); else h.removeAttribute('data-軽く'); if (!b && ひかえめ) h.setAttribute('data-ひかえめ', String(ひかえめ)); else h.removeAttribute('data-ひかえめ'); }
  };
  var 色の口 = { 置いた: [], 外す: function () { var st = document.documentElement.style; 色の口.置いた.forEach(function (k) { st.removeProperty(k); }); 色の口.置いた = []; } };
  function 本物の家() { return location.protocol === 'https:' && !/github\.io$/.test(location.hostname); }
  function 見本の印() {
    if (!画面.印) return;
    var b = 鍵の口.見本か(), 切れ = !b && !鍵の口.ある() && 本物の家();
    画面.印.hidden = !b && !切れ;
    画面.印.textContent = b ? '🧪 見本' : 切れ ? (navigator.onLine === false ? '🔌 電波がないみたい（つながったら自動で戻るよ）' : '🔌 宿の鍵をもらえていないよ。押すと開き直す') : '';
    if (切れ) 画面.印.setAttribute('data-切れ', ''); else 画面.印.removeAttribute('data-切れ');
  }

  // ---------------- 道具箱: 荷札の 道具 に書いたものだけを渡す（宿の 道具箱を作る と同じ）
  function 道具箱を作る(塊) {
    var 名 = 塊.名前, 荷 = 塊.荷札;
    var 全部 = {
      画面: { 確かめる: 選ぶ板.確かめる, 字を聞く: 選ぶ板.字を聞く, 毎: function (ms, fn, o) { return 時計.足す(名, ms, fn, o); }, ページを見せる: ページを見せる, 品がある: function (名) { return !!品を探す(名); }, 品を開く: 品を開く, 払う: function (段, el, v) { if (歩み.払う) 歩み.払う(段, el, v); }, 今: function () { return 画面.今; }, 要素: 要素, 起こしておく: function (b) { 起こしておく(名, b); },
        // 宿の上に浮かぶもの（マスコット）を置く・メニューを開く。どちらも土台の画面の1か所だけ
        枠の外を押したか: 枠の外を押したか, // v114 (click の出来事, 幕 か 外かを答える関数): 押し始めも離した所も枠の外なら true。「外を押すと閉じる」物は みなこれで決める
        一つ窓か: function () { return !!一つ窓; },
        アプリ: アプリの口,
        背景: function () { return 画面.背景; },
        話すを開く: function (b) { 話すを開く(b === undefined ? 画面.話す.hidden : b); },
        話すの幅: function () { return 話すの幅(); },
        窓の席: 窓の席, 右の幅: 右の幅, // v116: 窓を置いてよい所・チャットと窓がふさいでいる右の幅
        確認へ: 確認へ, // v144: チャットを 最新の返事1行と入力欄だけに たたむ。できたら true
        // v152: 口 = {見ている(): {画面, 選び}, できる事(): [{名, 言葉, 値, する(値), 戻す(前)}], 外へ: true なら ひなたに読み分けてもらってよい}。消す・送る・公開・お金は できる事に入れない。無しを渡すと やめる
        名のる: function (口) { Object.keys(画面.ページ).forEach(function (k) { var q = 画面.ページ[k]; if (q.塊 === 名 && q.窓で) q.名のり = 口 || null; }); 名のりを見る(); },
        欄を借りられる: function () { return !一つ窓 && !!画面.話す; }, // v159: 宿の入力欄が ある画面か（1つの窓だけで開いた時は 無い）
        // v156: 口 = {今(): {題, 文, 絵:[Blob か 住所], 印} か null（Promise 可）, 無い: '渡す物が無い時の ひとこと'}。無しを渡すと 右上の「共有」が消える
        渡す物: function (口) { Object.keys(画面.ページ).forEach(function (k) { var q = 画面.ページ[k]; if (q.塊 !== 名 || !q.窓で) return; q.渡す物 = 口 || null; if (q.窓 && q.窓.共有を見せる) q.窓.共有を見せる(!!口); }); },
        今の渡す物: function () { var q = 上の窓(); return q && q.渡す物 ? { 頁: q.名, 見出し: q.見出し || q.名, 口: q.渡す物 } : null; },
        今の頁: function () { var q = 確認中() && 上の窓(); return q ? q.名 : ''; }, // v154: 確認モードで見ている窓の名（名のらない窓でも）
        出さない窓: 出さない窓, // v158: 字を外へ出さない窓が見えていれば その わけ（無ければ ''）
        名のり: function () { var q = 確認中() && 名のる窓(); return q ? { 頁: q.名, 口: q.名のり } : null; },
        確認を広げる: function (b) { return 確認を広げる(b === undefined ? !document.documentElement.hasAttribute('data-確認-広') : b); }, // v153: 帯の所で さいきんのやりとりを出す・しまう
        確認に印: 確認に印, // v153: 丸にたたんでいる時の 新しい返事の印
        確認をやめる: 確認をやめる, // v141: 確認モードの帯を下げる（自分の欄で頼む窓へ移る時。欄が2つ並ばないように）
        板から開く: 板から開く, // v84 (ページの名, 要る幅)
        // v40: 並び（'duet' | '前'）を読む・決める（決めたら開き直す）
        並び: function (新) { if (新 === 'duet' || 新 === '前') { しまう書く('並び', 新); setTimeout(function () { location.reload(); }, 300); } return 並び; },
        題を置く: function (文) { var p = 画面.ページ[画面.今] && 画面.ページ[画面.今].塊 === 名 ? 画面.ページ[画面.今] : null; Object.keys(画面.ページ).forEach(function (k) { var q = 画面.ページ[k]; if (q.塊 === 名 && !q.窓で) q.題 = String(文 || ''); }); 題を塗る(); },
        左に据える: function (b) { Object.keys(画面.ページ).forEach(function (k) { var q = 画面.ページ[k]; if (q.塊 === 名 && !q.窓で) q.据え = !!b; }); 据えを塗る(); }, // v63: 今の面が チャットの一覧なら true（その左に 左の品の棒を並べる）
        札を探す: function (ページ名) { var p = 画面.ページ[ページ名]; return p && !p.窓で ? p.札 : null; }, // チャットの板の幅（px）。開いているかは html の data-話す
        木札にする: function (b, o) { return 木札にする(b, o); }, // 右のランタンと同じ木の札にする（しまった窓のタブ）
        木札の手: 木札.手, 木札を動かすか: 木札.動かすか, // 手ざわりの数・動きを見せてよいか
        木札をほどく: 木札.ほどく, 木札の空き: function (側, 中) { return 木札.空き(中, 木札.全部.filter(function (x) { return x.b.isConnected && !x.b.hidden && !x.b.hasAttribute('data-畳') && x.側() === 側; }).map(function (x) { return (parseFloat(x.b.style.top) || 0) + 30; }), 側); }, 木札の底: 木札.底, // 重なりをほどく・その側で空いている いちばん近い中心 px
        いつもの側: function (側, 残す) { if (側 !== undefined) 木札.いつもにする(側, 残す); return 木札.いつも(); }, // '左'|'右' を渡すと決める（1枚ずつの側は消える。2つ目が true なら残す）。まだ決めていなければ ''
        みなしまう: みなしまう, // 01-02: 開いている窓をみんなタブに・チャットとメニューを閉じる。返り値 { 名: [しまった窓], 話す: チャットが開いていたか }
        上に置く: function (el) { if (画面.上) 画面.上.appendChild(el); return el; },
        メニューを開く: function (b) { return メニューを開く(b); }, // 返り値 = 開いたか
        ホームへ: ホームへ, 端末で戻る: 端末で戻る,
        // メニューの並べ方は メニュー の塊だけが預ける。口 = { 描く(箱, 品々, 開けた) }（開けた = いま開いたところ）
        メニューを預ける: function (口) { if (預け手か(名, 'メニュー') && 口 && typeof 口.描く === 'function') 預かり.メニュー = 口; },
        左の板を塗る: function () { if (左.形) 左の品を置く(); 重ねを塗り直す(); }, 重ねを開く: 重ねを開く, // メニュー の塊が、左の板の決めを変えた・ほかの端末から届いた時
        窓の枠を預ける: function (口) { if (預け手か(名, '窓') && 口 && typeof 口.着せる === 'function') 預かり.窓の枠 = 口; } },
      席: {
        ページ: function (o) { if (荷.席 !== 'ページ') throw new Error('荷札の席が ページ ではない'); return ページを置く(名, o); },
        メニュー: function (o) { if (荷.席 !== 'メニュー' && 荷.席 !== 'ページ') throw new Error('荷札の席にメニューがない'); return メニューに置く(名, o); }
      },
      口: {
        家: function (d) { if (名 !== '音の元栓') { var e = new Error('家の道を呼べるのは 音の元栓 だけ'); 記録('配線', e, 名); return Promise.reject(e); } return 線.送る('家', JSON.stringify(d || {})).then(function (r) { if (!r || r.s !== 200) throw new Error(r && r.答 && r.答.わけ || '門が答えない'); return r.答; }); }, // v133: 線の中だけ（門の呼びは増えない）
        // 宿を呼ぶのは台帳の道の札だけ: 道具.口.呼ぶ(道具.道.引き出しを見る, データ, {ms})
        呼ぶ: function (道, データ, o) {
          try { 道を確かめる(名, 道); } catch (e) { 記録('配線', e, 名); return Promise.reject(e); }
          o = Object.assign({}, o || {}, { AI: 道.AI, 道名: 道.名 });
          return 口を呼ぶ(道.塊, 道.すること, データ, o).catch(function (e) { e.塊 = 名; throw e; });
        },
        // v34: 送り箱。たくさんを1つずつ・失敗した分だけ送り直し・閉じても続きから: 道具.口.順に送る(道具.道.○○, [{データ, 鍵, 名}], {題, 進み, 済んだ})
        順に送る: function (道, 品々, o) { return 送り箱.入れる(名, 道, Array.isArray(品々) ? 品々 : [], o); },
        // v50: 送り箱に「送り方」を置く（名はその塊の中だけ）。品 {手: 名, データ, 鍵, 間, 期限, 先} を 順に送る で入れると、この する で送る
        送り箱に手を置く: function (手名, h) { 送り箱.手を置く(名 + '/' + 手名, h); return 名 + '/' + 手名; },
        // v50: 門の手紙の口（/_tegami）。古い GAS を通さず、宿の手紙と返事を門の倉で受け渡す。呼べるのは チャット だけ
        手紙: function (データ) {
          if (名 !== 'チャット') { var e = new Error('手紙の口を呼べるのは チャット だけ'); 記録('配線', e, 名); return Promise.reject(e); }
          if (!倉を使う(鍵の口._読む())) return Promise.reject(new Error('門がない'));
          return 門の帳を呼ぶ(データ || {}, '手紙の口', '/_tegami');
        },
        // v25: 宿の門の答えの帳（Cloudflare の倉）。門が無い所（github.io・見本）では断る
        門の帳: function (データ) {
          if (!倉を使う(鍵の口._読む())) return Promise.reject(new Error('門がない'));
          var d = データ || {};
          return 門の帳を呼ぶ(d, d.話 ? '話の帳' : d.共 ? '門の共' : '答えの帳');
        },
        // 12-22 ヒナタの調べ物（門の /_shirabe）。{種:'近く', 探す, 緯, 経|町} か {種:'ネット', 文}。呼べるのは 雑談の部屋 だけ
        調べる: function (データ) {
          if (名 !== '雑談の部屋') { var e = new Error('調べ物は 雑談の部屋 だけ'); 記録('配線', e, 名); return Promise.reject(e); }
          if (!倉を使う(鍵の口._読む())) return Promise.reject(new Error('門がない'));
          return Promise.race([門の帳を呼ぶ(データ || {}, '調べ物', '/_shirabe'), new Promise(function (ok, ng) { setTimeout(function () { ng(new Error('時間がかかりすぎた')); }, 70000); })]);
        },
        // v152: 1本の入力欄の読み分け（門の /_uchiwake）。{文, 画面, 選び, 事:[{名, 値}]} → {名, 値}｜{無:true}。呼べるのは チャット と 動画 だけ
        打ち分け: function (データ) {
          if (名 !== 'チャット' && 名 !== '動画') { var e = new Error('打ち分けの口を呼べるのは チャット と 動画 だけ'); 記録('配線', e, 名); return Promise.reject(e); }
          if (!倉を使う(鍵の口._読む())) return Promise.reject(new Error('門がない'));
          return Promise.race([門の帳を呼ぶ(データ || {}, '打ち分け', '/_uchiwake'), new Promise(function (ok, ng) { setTimeout(function () { ng(new Error('時間がかかりすぎた')); }, 9000); })]);
        },
        // v116: 出かけた子のお土産（門の /_omiyage）。{日, だれ:[{名, 種}]} → {品:{名:品}, まだ:[名], わけ:{名:わけ}}。呼べるのは お出かけ だけ
        お土産: function (データ) {
          if (名 !== 'お出かけ') { var e = new Error('お土産の口を呼べるのは お出かけ だけ'); 記録('配線', e, 名); return Promise.reject(e); }
          if (!倉を使う(鍵の口._読む())) return Promise.reject(new Error('門がない'));
          return Promise.race([門の帳を呼ぶ(データ || {}, 'お土産', '/_omiyage'), new Promise(function (ok, ng) { setTimeout(function () { ng(new Error('時間がかかりすぎた')); }, 80000); })]);
        },
        // v162（2027-01-01）: 困りごと帳（門の /_komari）。{する:'見る'｜'印'｜'作る'｜'Xへ'｜'拾う', …}。呼べるのは 困りごと帳 だけ
        困りごと: function (データ) {
          if (名 !== '困りごと帳') { var e = new Error('困りごとの口を呼べるのは 困りごと帳 だけ'); 記録('配線', e, 名); return Promise.reject(e); }
          if (!倉を使う(鍵の口._読む())) return Promise.reject(new Error('門がない'));
          return Promise.race([門の帳を呼ぶ(データ || {}, '困りごと', '/_komari'), new Promise(function (ok, ng) { setTimeout(function () { ng(new Error('時間がかかりすぎた')); }, 110000); })]);
        },
        // v126（12-26）: チャットの絵の棚（門の /_chate。Cloudflare の無料の分）。{置く:[{鍵, 種:'小'|'大', 型, b64}]}｜{読む:[鍵…], 種}。呼ぶのは 塊 チャットの絵 だけ。同じ鍵は上書きしないので、2回届いても増えない
        チャットの絵: function (データ) {
          if (名 !== 'チャットの絵') { var e = new Error('チャットの絵の棚を呼べるのは チャットの絵 だけ'); 記録('配線', e, 名); return Promise.reject(e); }
          if (!倉を使う(鍵の口._読む())) return Promise.reject(new Error('門がない'));
          return Promise.race([門の帳を呼ぶ(データ || {}, 'チャットの絵', '/_chate'), new Promise(function (ok, ng) { setTimeout(function () { ng(new Error('時間がかかりすぎた')); }, 45000); })]);
        },
        // 12-27 公開用の置き場へ入れる（門の /_koukai）。{様子:true}｜{鍵}｜{見る:{頁}}｜{入れる:{頁, 絵}}｜{つながり:true}。呼べるのは 作業場 だけ（鍵が通るかを聞く つながり は 鍵とつながり も）
        公開: function (データ) {
          if (名 === '鍵とつながり') データ = { つながり: true }; else if (名 !== '作業場') { var e = new Error('公開の口を呼べるのは 作業場 だけ'); 記録('配線', e, 名); return Promise.reject(e); }
          if (!倉を使う(鍵の口._読む())) return Promise.reject(new Error('門がない'));
          return Promise.race([門の帳を呼ぶ(データ || {}, '公開', '/_koukai'), new Promise(function (ok, ng) { setTimeout(function () { ng(new Error('時間がかかりすぎた')); }, 110000); })]);
        },
        // 12-27 めくって読む図の棚（門の /_mekuru）。{一覧:true}｜{読む:名, 版}｜{箱:true}。呼べるのは 知識の書庫（12-28 めくる図 は書庫の棚になった）と、棚 '問い' を読む 過去問 だけ
        めくる図: function (データ) {
          if (名 === '過去問') データ = Object.assign({}, データ, { 棚: '問い' }); else if (名 !== '知識の書庫') { var e = new Error('図の棚を呼べるのは 知識の書庫 と 過去問 だけ'); 記録('配線', e, 名); return Promise.reject(e); }
          if (!倉を使う(鍵の口._読む())) return Promise.reject(new Error('門がない'));
          return Promise.race([門の帳を呼ぶ(データ || {}, 'めくる図', '/_mekuru'), new Promise(function (ok, ng) { setTimeout(function () { ng(new Error('時間がかかりすぎた')); }, 60000); })]);
        },
        // 12-22 絵を描く口（門の /_e。Cloudflare の無料の分）。{様子:true}｜{描く:{文, 手本, 形, 絵柄, 種}}｜{残す:{絵, 小, 文, 手本, 形}}｜{棚:true, 前}｜{見る:id}｜{消す:id}。どの塊もここから頼む
        //   12-28: {描く:{…, 参考:[絵の字…4枚まで], 画風だけ, 比}}｜{参考を見る:絵の字}｜{リンク:住所} → {blob, 所}（絵そのものが流れてくる）。ふつうは 塊/参考の絵.js から使う
        絵を描く: function (データ) {
          if (!倉を使う(鍵の口._読む())) return Promise.reject(new Error('門がない'));
          if (データ && データ.リンク) return fetch('/_e', { method: 'POST', credentials: 'same-origin', cache: 'no-store', redirect: 'manual', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ リンク: String(データ.リンク) }) }).then(function (r) {
            if (r.type === 'opaqueredirect' || (r.status >= 300 && r.status < 400)) throw new Error('本人確認が切れた');
            if (/^image\//.test(r.headers.get('content-type') || '')) return r.blob().then(function (b) { return { blob: b, 所: decodeURIComponent(r.headers.get('x-tokoro') || '') }; }, function () { throw new Error('絵を最後まで読めなかったよ（大きすぎるかも）。スクショを撮って 貼ってみてね'); });
            return r.json().then(function (j) { return j; }, function () { throw new Error('門 ' + r.status); });
          });
          return Promise.race([門の帳を呼ぶ(データ || {}, '絵を描く口', '/_e'), new Promise(function (ok, ng) { setTimeout(function () { ng(new Error('時間がかかりすぎた')); }, 110000); })]);
        },
        // v78: 招待したAI（門の /_shoutai。無料の枠だけ）。{子, 場, 本文, 前} → {文, 残り} か {わけ}｜{様子:true}。外の会社の AI へ話が出る所なので、呼べるのは 招待の部屋 だけ
        お客に話す: function (データ, 読まれた) {
          if (名 !== '招待の部屋') { var e = new Error('招待したAIに話せるのは 招待の部屋 だけ'); 記録('配線', e, 名); return Promise.reject(e); }
          if (!倉を使う(鍵の口._読む())) return Promise.reject(new Error('門がない'));
          return Promise.race([門の帳を呼ぶ(データ || {}, '招待したAI', '/_shoutai', typeof 読まれた === 'function' ? 読まれた : null), new Promise(function (ok, ng) { setTimeout(function () { ng(new Error('時間がかかりすぎた')); }, 100000); })]);
        },
        // v58: X とインスタの発信（門の /_hasshin）。呼べるのは 発信 だけ
        //   v156: 共有 は「下書きにためる」の1つだけ通す（並べる・いま出す・決めを変える は 今までどおり 発信 の画面だけ）
        発信: function (データ) {
          if (名 !== '発信' && !(名 === '共有' && データ && Object.keys(データ).join() === 'その場' && データ.その場 && データ.その場.する === 'ためる')) { var e = new Error('発信の口を呼べるのは 発信 だけ'); 記録('配線', e, 名); return Promise.reject(e); }
          if (!倉を使う(鍵の口._読む())) return Promise.reject(new Error('門がない'));
          return Promise.race([門の帳を呼ぶ(データ || {}, '発信の口', '/_hasshin'), new Promise(function (ok, ng) { setTimeout(function () { ng(new Error('時間がかかりすぎた')); }, 150000); })]);
        },
        // v64: 株の「動いた理由」（門の /_kabu）。{見る: [[日, 前の日, 番号, 率]…], 名} か {探す: [日, 前の日, 番号, 率], 名}。呼べるのは 株の見張り だけ
        株の知らせ: function (データ) {
          if (名 !== '株の見張り') { var e = new Error('株の知らせを聞けるのは 株の見張り だけ'); 記録('配線', e, 名); return Promise.reject(e); }
          if (!倉を使う(鍵の口._読む())) return Promise.reject(new Error('見本では見に行かない'));
          return Promise.race([門の帳を呼ぶ(データ || {}, '株の知らせ', '/_kabu'), new Promise(function (ok, ng) { setTimeout(function () { ng(new Error('時間がかかりすぎた')); }, 70000); })]);
        },
        // 12-23 秘密の倉（門の /_himitsu。本人確認を通った人だけ）。{名} → Blob か null（まだ無い）｜{一覧: true} → {品, 移す, まだ}｜{入れる: 名, 中身: Blob, 進み}（1.4MB ずつ）｜{名を替える: 今の名, 新しい名}。呼べるのは 秘密の部屋 だけ
        秘密の倉: function (d) {
          if (名 !== '秘密の部屋') { var e = new Error('秘密の倉を読めるのは 秘密の部屋 だけ'); 記録('配線', e, 名); return Promise.reject(e); }
          if (!倉を使う(鍵の口._読む())) return Promise.reject(new Error('門がない'));
          return 秘密の倉を呼ぶ(d || {});
        },
        // 12-22 選んだ人の LINE（門の /_line）。相手の人の私的な言葉なので、呼べるのは LINEの部屋 の塊だけ
        LINEの帳: function (データ) {
          if (名 !== 'LINEの部屋') { var e = new Error('LINEの帳を読めるのは LINEの部屋 だけ'); 記録('配線', e, 名); return Promise.reject(e); }
          if (!倉を使う(鍵の口._読む())) return Promise.reject(new Error('門がない'));
          return 門の帳を呼ぶ(データ || {}, 'LINEの帳', '/_line');
        },
        // パソコンの愛莉に頼みを預ける: 道具.口.預ける(道具.頼み.引き出しで話す, 荷札, {id, ms})
        預ける: function (頼み, データ, o) {
          o = o || {};
          try {
            if (!頼み || 頼みの札[頼み.名] !== 頼み) throw new Error('台帳の頼みの札ではない（道具.頼み.○○ を使ってね）');
            var t = 台帳の塊(名); if (!t || t.頼み.indexOf(頼み.名) < 0) throw new Error('台帳の「' + 名 + '」の頼みに「' + 頼み.名 + '」がない');
            道を確かめる(名, 道の札.預けた手紙);
          } catch (e) { 記録('配線', e, 名); return Promise.reject(e); }
          var id = o.id || ('p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10));
          return 口を呼ぶ('根幹', '預けた手紙', { id: id, 塊: '根幹', すること: 頼み.すること, データ: データ }, { ms: o.ms || 30000, 道名: '預けた手紙' }).catch(function (e) { e.塊 = 名; throw e; });
        },
        速さ: function () { return 速さの記録.map(function (r) { return Object.assign({}, r); }); },
        // v38: つながりの帳（設定の 🔌 つながり が読む）。本人確認を確かめる（15秒に1回まで）。送り箱に残っている数
        つながり: function () { var o = {}; Object.keys(つながりの帳).forEach(function (k) { o[k] = Object.assign({}, つながりの帳[k]); }); return o; },
        本人確認を見る: function () { 本人確認.見た = 0; return 本人確認を見る(); },
        門がある: function () { return 倉を使う(鍵の口._読む()); },
        // v105: 倉からの知らせ（種: 話・鈴・共・手紙・答え・LINE）。動いたか(種, 前に見た時) が false なら 聞きに行かなくていい
        知らせを聞く: function (種, fn) { 線.聞く(種, function (v) { try { fn(v); } catch (e) { 記録('線', e, 名); } }); },
        わけに: function (e) { return わけを直す(e); }, // v160: 口を通らずに読んだ物（宿の中の紙）の まちがいも、同じ言葉にする
        動いたか: function (種, 前) { return 線.動いたか(種, 前); },
        線か: function () { return 線.通か(); },
        さわってから: さわってから, 閉じ中か: 宿の休み.閉じ中か, // さわってから何ミリ秒か・小窓を閉じている間か（置きっぱなしの間は 見回りの間をのばすため）
        倉の枠: function () { return しまう読む('倉の枠', null); },
        記す: function (名前, 結果) { つながりを記す(String(名前 || 名).slice(0, 40), 結果 === 'ok' ? 'ok' : String(結果 || '').slice(0, 200)); }, // v41: 塊が自分の様子を つながりの帳 に残す（子の声 など）
        送り箱の様子: function () { return 送り箱.様子(); },
        送り箱を今すぐ: function () { return 送り箱.今すぐ(); },
        温める: function () { 温める(名); },
        見本を預ける: function (fn) { if (預け手か(名, '見本') && typeof fn === 'function') { 預かり.見本 = fn; 見本の印(); } }
      },
      鍵: {
        ある: 鍵の口.ある, 出どころ: 鍵の口.出どころ, しまう: 鍵の口.しまう, 消す: 鍵の口.消す, 写す: 鍵の口.写す, 門に聞く: 鍵の口.門に聞く, 印: 鍵の口.印,
        見本か: 鍵の口.見本か, 見本の入切: 鍵の口.見本の入切,
        見本にする: function (b) { 鍵の口.見本にする(b); 見本の印(); },
        使える: function () { return 鍵の口.ある() || 鍵の口.見本か(); }
      },
      // 見た目を変えるのは 着せ替え の塊だけ（ほかの塊が持っても何も起きない）
      飾り: { 掛ける: function (href) { if (名 === '着せ替え') 飾りの口.掛ける(href); }, 外す: function () { if (名 === '着せ替え') 飾りの口.外す(); }, 掛かっているか: 飾りの口.掛かっているか,
        色を置く: function (v, n) { if (名 === '着せ替え') 飾りの口.色を置く(v, n); }, 色を外す: function () { if (名 === '着せ替え') 飾りの口.色を外す(); },
        軽く: function (b, ひ) { if (名 === '節電') 飾りの口.軽く(b, ひ); } },
      // 部品（ボタン・札・一覧…）は 部品 の塊だけが預け、ほかは同じ形を借りる
      部品: 部品の窓口(名),
      // 小窓（スマホのアプリ）の橋は 小窓の橋 の塊だけが触る。ほかは同じ名前で借りる。橋がない（ふつうのブラウザ）ときも止まらない
      小窓: 小窓の窓口(名),
      // 設定は ⚙ の窓1つだけ（設定 の塊が持つ）。ほかの塊は 道具.設定.置く({名前, 絵, 見えた}) で自分の段（箱）をもらい、その中に描く
      設定: 窓口(名, '設定', ['置く', '開く']),
      絵: 窓口(名, '絵', ['取る', 'しまう', 'あるなら', '集める', '流して見る', 'まるごと', '様子', '空にする']),
      動く絵: 窓口(名, '動く絵', ['出す', '重ねない台', '先に読む', '一枚', '服の表', '名の頭', '組', 'いつもの', '止め絵', '着た絵', '外した', '整える', '帳を読む', '帳の一覧', '服を決める', '写しを任せる']),
      好感度: 窓口(名, '好感度', ['読む', '足す', '描く', '札に描く', '歩み']),
      家具の役: 窓口(名, '家具の役', ['役', '押す']),
      立体: 窓口(名, '立体', ['作る', '絵布', '影布', '焼く', '絵を読む']),
      小物: 窓口(名, '小物', ['飾る', '足す', '絵', 'ゆらす', '使える', '種類', '印の品', '大きさ', '数']), // 12-25 立体の小物（火・食べもの・食器・本・あかり・花）。回せる部屋に飾る・1枚の絵にする
      小部屋: 窓口(名, '小部屋', ['置く', '様子']),
      覚えた声: 窓口(名, '覚えた声', ['言う', '頼む', 'あるか', '音', '聞く', '今の子', '変わったら', '話し方', '話し方がある', '話し方を替える']), // 12-23 お知らせの声（LINEの部屋・アプリの知らせ が借りる）
      アプリの知らせ: 窓口(名, 'アプリの知らせ', ['描く', 'はじめから', '鳴るか']), // 12-23 🔔 の盤の中身（メニューが借りる）
      LINE: 窓口(名, 'LINE', ['面', '部屋たち', '行', '入口', '入口がいる', '名', '未読', '見せる', 'しまう', '変わったら']), // 12-22 選んだ人の LINE の部屋（チャットが一覧の行と面を借りる。文は渡らない）
      荷物: 窓口(名, '荷物', ['欄', '受けとる', '受けとりきる', '写す', '絵か', '動画か', '絵を開く', '縮める', 'こま', 'b64にする', 'b64から', '荷を預ける', '届ける', '全部届ける', '一つの上限']), // v50: 写真・動画・ファイルを 選ぶ・縮める・上げる・預かって送り直す ただ1つの所（荷物 の塊が貸す）
      三人: 窓口(名, '三人', ['手紙か', '部屋に出る', '個別に出ない', '二人の', '証し', '返しか', '番', '見出し', '振り分け', '前の話', '番待ち', 'たたむ', '顔']), // v76: 3人の部屋の決まり（三人の部屋 の塊が貸す）
      雑談: 窓口(名, '雑談', ['面', '様子', '見せる', 'しまう', '変わったら']), // v47: 雑談の部屋（チャットが一覧の行と面を借りる）
      円卓: 窓口(名, '円卓', ['面', '様子', '見せる', 'しまう', '変わったら', '場所', '場所へ']), // v47: 円卓の会議（帽子の会議が貸す。メニューの窓と同じ物）
      裏口: 窓口(名, '裏口', ['面', '様子', '見せる', 'しまう', '変わったら', '考え', 'お外様', '場所', '場所へ']), // v66: 裏の掲示板（チャットが一覧のいちばん下の入口と面を借りる。雑談の部屋は 考え だけ）
      招待: 窓口(名, '招待', ['面', '子たち', '部屋か', '呼ばれた', '呼び名', '候補', '候補から', '紹介', '聞く', '今', '様子たち', '見せる', 'しまう', '変わったら']), // v78: 招待したAI（チャットが一覧の行と面を、雑談と円卓が 聞く を借りる）
      質問: 窓口(名, '質問', ['借りる', '描く', '数', '次', '届きが変わった', '読む', '答える所へ']), // v95: 愛莉や作業机の質問に チャットの吹き出しの中で答える（質問の返事 の塊が貸す）
      人柄: 窓口(名, '人柄', ['頭', '紹介', '雑談', 'ひとりごと', '広間', 'ただいま', '子たち', 'さわった', '声で言う', '音を流す', 'セリフたち', '声の様子', '受けとり', '早い', '声を先に読む', 'お出かけ', '性格', '性格を入れる', '前の性格', '柄', '柄々', '性格の決まり', '性格の長さ']), // v35: 子らの口調は 人柄 の塊1か所
      お願い: 窓口(名, 'お願い', ['頼みか', '頼みらしい', '開いた札', '続きか', '聞く', '拾う', '品の字', '札', '書き方', '添え書き']), // v115: 予定・やること・メモの頼みを 札にして 押したら入れる（チャット・声で話す・招待の部屋・雑談の部屋 が借りる）
      預かり: 窓口(名, '預かり', ['書き方', '拾う', '渡す', '受ける', '行か']), // v154: その場でできない頼みを話す係へ渡し、頼んだ画面に返す（預かり の塊が貸す。チャット・雑談・招待が借りる）
      早い返事: 窓口(名, '早い返事', ['選ぶ', '場面', '鳴らす', '先に読む', 'できる']), // v112: 送った言葉に合う 先に作った ひとことを選んで すぐ鳴らす（AIなし。チャットが借りる）
      // 共に読む・共に書く（12-18）: 塊をまたいで同じ値を使うもの（キャラの大きさ '大きさ/子/<名>' など）。鍵は '共/' の下
      しまう: { 読む: function (k, d) { return しまう読む(名 + '/' + k, d); }, 書く: function (k, v) { return しまう書く(名 + '/' + k, v); }, 奥を読む: function (k) { return 奥の棚.読む(名 + '/' + k); }, 奥へ: function (k, v) { return 奥の棚.書く(名 + '/' + k, v); }, 共に読む: function (k, d) { return しまう読む('共/' + k, d); }, 共に書く: function (k, v) { return しまう書く('共/' + k, v); },
        // v36: そろえて読む・そろえて書く: 入口をまたいで同じにする決め（門の共 '揃え'）。初めは前の端末の値（d）を種にする。そろったら(fn(鍵々)): ほかの入口の決めが届いた時
        そろえて読む: function (k, d) { return 揃え.読む(名, String(k), d); }, そろえて書く: function (k, v, 待つ) { return 揃え.書く(名, String(k), v, 待つ); }, そろえの様子: function () { return 揃え.様子(); }, そろえが読めたら: function (fn) { if (typeof fn === 'function') 揃え.読めたら(fn); }, そろえ直す: function (今すぐ) { if (今すぐ) 揃え.急ぐ(); else 揃え.聞き直す(); }, そろったら: function (fn) { if (typeof fn === 'function') 揃え.聞く(名, fn); } },
      掲示板: {
        聞く: function (合図, fn) { if ((荷.聞く || []).indexOf(合図) < 0) throw new Error('荷札の「聞く」にない合図: ' + 合図); (聞き手[合図] = 聞き手[合図] || []).push({ 塊: 名, fn: fn }); },
        出す: function (合図, データ) { if ((荷.出す || []).indexOf(合図) < 0) throw new Error('荷札の「出す」にない合図: ' + 合図); 合図を出す(合図, データ, 名); }
      },
      マイク: { 借りる: function (o) { return マイクの口.借りる(名, o); }, 持ち主: マイクの口.持ち主, 許可: マイクの口.許可, 直し方: マイクの口.直し方, 字にする: マイクの口.字にする, 秒を出すか: マイクの口.秒を出すか, 端末で聞ける: マイクの口.端末で聞ける, 端末で聞く: function (o) { return マイクの口.端末で聞く(名, o); }, 控える: function (wav, 鍵) { return マイクの口.控える(wav, 名, 鍵); }, 控えから消す: マイクの口.控えから消す, 控えの受け手: function (fn, みんな) { マイクの口.控えの受け手(みんな ? '*' : 名, fn); }, 控えの数: マイクの口.控えの数, 控えを今すぐ: マイクの口.控えを今すぐ },
      声: 声の口,
      重さ: 重さの口, // v155: 重さの切り分け（いま入れているスイッチ・測る）
      元栓: window.元栓, // v133: 鳴らしてよいかの ただ1つの決め（元栓.js）。塊が 声の口・BGM のほかで鳴らす時は 聞いてから・変わったら を使う
      仕事の進み: 窓口(名, '仕事の進み', ['読む', '変わったら', '行く', '質問へ']), // v160: いま待っている手紙の進み（チャットの泡と同じ記録。工事と定時 が借りる）
      今日の予定: 窓口(名, '今日の予定', ['読む', '変わったら']), // v139: きょうの予定の「時刻だけ」（朝の一枚 が貸す。音の元栓が借りる。題は渡らない）
      音の札: 窓口(名, '音の札', ['描く', '印']), // v133: 🔊 の盤の中身（メニューが借りる）
      知らせ: { 出す: 知らせを出す },
      // 横の預け場所: 入力欄・泡・話の帳は、その塊だけが預け、ほかは借りる
      入力: { 預ける: function (口) { if (預け手か(名, '入力')) 預かり.入力 = 口; }, 欄を作る: function (箱, o) { if (!預かり.入力) throw new Error('入力欄の塊がいない'); return 預かり.入力.作る(箱, o); }, ためる: function (t, 静か, 荷々) { return !!(預かり.入力 && 預かり.入力.ためる && 預かり.入力.ためる(t, 静か, 荷々)); }, 貯めの数: function () { return 預かり.入力 && 預かり.入力.貯めの数 ? 預かり.入力.貯めの数() : 0; },
        // v141: 絵の場所。絵を指す(欄の名, [{名, 段}]) → 盆の数・指した絵(欄の名) → 並・絵の場所(文) → 文に付いた並・場所の見せ字(文) → 道を出さない短い字
        絵を指す: function (名, 並) { return 預かり.入力 && 預かり.入力.絵を指す ? 預かり.入力.絵を指す(名, 並) : 0; }, 指した絵: function (名) { return 預かり.入力 && 預かり.入力.盆の品 ? 預かり.入力.盆の品(名) : []; },
        場所を足す: function (文, 並) { return 預かり.入力 && 預かり.入力.場所を足す ? 預かり.入力.場所を足す(文, 並) : 文; }, // 文の後ろに 絵の置き場を書き足す
        絵の場所: function (文) { return 預かり.入力 && 預かり.入力.絵の場所 ? 預かり.入力.絵の場所(文) : []; }, 場所の見せ字: function (文) { return 預かり.入力 && 預かり.入力.場所の見せ字 ? 預かり.入力.場所の見せ字(文) : 文; },
        // v20: 写真の縮め方も入力欄の1か所（チャットの ＋ も絵日記の 📷 も同じ）。縮める(ファイル, '絵日記'|'') → {名前, 型, b64, 絵, 撮, 日?, 想い出の名?}
        縮める: function (f, 先) { if (!預かり.入力 || !預かり.入力.縮める) return Promise.reject(new Error('入力欄の塊がいない')); return 預かり.入力.縮める(f, 先); },
        // 12-19: どの欄にも宿の 🎤（話しているそばから灰色の字）。声を付ける(欄, ボタン, o) → {押す, 止める}。形は入力欄の1か所
        声を付ける: function (欄, ボ, o) { if (!預かり.入力 || !預かり.入力.声を付ける) throw new Error('入力欄の塊がいない'); return 預かり.入力.声を付ける(欄, ボ, o); } },
      泡: { 預ける: function (口) { if (預け手か(名, '泡')) 預かり.泡 = 口; }, 足す: function (列, だれ, 文, o) { if (!預かり.泡) throw new Error('泡の塊がいない'); return 預かり.泡.足す(列, だれ, 文, o); }, 上へ足す: function (列, 品, 一つ, まだ, 仕上げ) { if (預かり.泡) 預かり.泡.上へ足す(列, 品, 一つ, まだ, 仕上げ); }, 続き: function (o) { if (預かり.泡 && 預かり.泡.続き) return 預かり.泡.続き(o); var 無 = function () { }; return { 覚える: 無, 戻す: function () { var e = o.列(); e.scrollTop = e.scrollHeight; }, 要る: function () { return ''; }, 触れた: 無, 来た: function () { return false; }, 見え直した: 無 }; }, 字を置く: function (本, 文) { if (預かり.泡 && 預かり.泡.字を置く) 預かり.泡.字を置く(本, 文); else 本.textContent = String(文 == null ? '' : 文); }, 本の札: function (親, 文) { if (!預かり.泡 || !預かり.泡.本の札) return null; return 預かり.泡.本の札(親, 文); }, 顔の絵: function (だれ) { return 預かり.泡 && 預かり.泡.顔の絵 ? 預かり.泡.顔の絵(だれ) : ''; }, 顔の丸: function (だれ, o) { if (!預かり.泡 || !預かり.泡.顔の丸) { var s = document.createElement('span'); s.className = '顔の丸'; s.textContent = String(だれ || '?').slice(0, 1); return s; } return 預かり.泡.顔の丸(だれ, o); } },
      話: {
        預ける: function (口) { if (預け手か(名, '話')) 預かり.話 = 口; },
        足す: function (だれ, 文, o) { return 預かり.話 ? 預かり.話.足す(だれ, 文, o, 名) : null; },
        前: function (件, 部屋) { return 預かり.話 ? 預かり.話.前(件, 部屋) : []; },
        差し込む: function (新) { return 預かり.話 && 預かり.話.差し込む ? 預かり.話.差し込む(新) : 0; },
        様子: function () { return 預かり.話 && 預かり.話.様子 ? 預かり.話.様子() : { わけ: '' }; },
        置く: function (新) { return 預かり.話 && 預かり.話.置く ? 預かり.話.置く(新) : 0; }, // v84: id の決まった行（質問の返事）
        全部: function () { return 預かり.話 ? 預かり.話.全部() : []; },
        直す: function (id, 変え) { return 預かり.話 ? 預かり.話.直す(id, 変え) : false; }
      }
    };
    var 箱 = {};
    (荷.道具 || []).forEach(function (n) { if (全部[n]) 箱[n] = 全部[n]; });
    // 台帳の札はどの塊にも渡す（名前の表だけ。呼んでいいかは 口 が台帳で確かめる）
    箱.道 = 固い道; 箱.頼み = 固い頼み; 箱.合図 = 固い合図;
    return Object.freeze(箱);
  }

  var 部品の名 = ['さがす', 'さがす用意', 'さがす言葉', 'アプリ選び', '文の飾り', '選ぶ札', '文を整える', '問いのカード', '大きさゲージ', '長押し', '大きく見る', 'ボタン', 'マイク', '見出し', '帯', '中', '空', '様子', '札たち', '一覧', '行', 'カード', 'タイルたち', 'タイル', '重ね絵', '組を開く', 'スイッチ', '欄', '中身を描く', '読みこみ', 'わけ', '読めない', '要'];
  function 部品の窓口(名) {
    var 口 = { 預ける: function (x) { if (預け手か(名, '部品') && x) 預かり.部品 = x; } };
    部品の名.forEach(function (n) { 口[n] = function () { if (!預かり.部品 || typeof 預かり.部品[n] !== 'function') throw new Error('部品の塊に「' + n + '」がない'); return 預かり.部品[n].apply(null, arguments); }; });
    return Object.freeze(口);
  }
  var 小窓の名 = ['ある', '設定を読む', '設定を書く', '設定ぜんぶ', '外で開く', 'アプリで開く', 'アプリを探す', 'アプリが選べる', 'アプリの一覧', 'アプリの名前', 'アプリの絵', 'セツナを開く', '小窓の設定', 'モード', '写す', '吹き出し', '閉じる', '電池', '通知が選べる', '通知の様子', '通知を読む', '通知のアプリを足す', '通知のアプリを外す', '通知を片づける', '通知を開く', '通知の許可を開く', '知らせが来たら', '通話中', 'テレビがある', 'テレビを開く', 'テレビを動かす', 'テレビを閉じる', '前の動画', '動画の位置', '動画ID', '一時隠れる', 'マイクの許可', 'マイクを頼む', 'LINEが使える', 'LINEの様子', 'LINEの名前たち', 'LINEを読む', 'LINEの顔', 'LINEを選ぶ', 'LINEを外す', 'LINEの置き場', 'LINEが消えた', 'LINEを開く', 'LINEの許可', 'LINEの知らせ', '端末に保存', '指紋の様子', '指紋', '指紋を忘れる'];
  function 小窓の窓口(名) {
    var 口 = { 預ける: function (x) { if (預け手か(名, '小窓') && x) 預かり.小窓 = x; }, 用事: 宿の休み.用事 };
    if (名 === '小窓の橋') 口.休み = { 閉じた: 宿の休み.閉じた, 起きる: 宿の休み.起きる, 中か: 宿の休み.中か };
    小窓の名.forEach(function (n) { 口[n] = function () { if (!預かり.小窓 || typeof 預かり.小窓[n] !== 'function') throw new Error('小窓の橋の塊に「' + n + '」がない'); return 預かり.小窓[n].apply(null, arguments); }; });
    return Object.freeze(口);
  }
  function 窓口(名, 品, 名々) {
    var 口 = { 預ける: function (x) { if (預け手か(名, 品) && x) 預かり[品] = x; } };
    名々.forEach(function (n) { 口[n] = function () { if (!預かり[品] || typeof 預かり[品][n] !== 'function') throw new Error(品 + 'の塊に「' + n + '」がない'); return 預かり[品][n].apply(null, arguments); }; });
    return Object.freeze(口);
  }
  function 預け手か(名, 品) { var t = 台帳の塊(名); var ok = !!t && t.預ける === 品; if (!ok) 記録('配線', new Error('台帳では「' + 品 + '」を預ける塊ではない'), 名); return ok; }
  // 起動の照らし合わせ: 帳面・台帳・荷札
  function 配線を照らす(動く名) {
    function 同じ(a, b) { a = (a || []).slice().sort(); b = (b || []).slice().sort(); return a.join('|') === b.join('|'); }
    var 預け先 = {};
    動く名.forEach(function (n) { var t = 台帳の塊(n); if (t && t.預ける) 預け先[t.預ける] = n; });
    var 借り手の品 = { 入力: '入力', 泡: '泡', 話: '話', 部品: '部品', 小窓: '小窓', 設定: '設定', 絵: '絵', 動く絵: '動く絵', 好感度: '好感度', 家具の役: '家具の役', 立体: '立体', 小物: '小物', 小部屋: '小部屋', 人柄: '人柄', LINE: 'LINE', アプリの知らせ: 'アプリの知らせ', 覚えた声: '覚えた声', 雑談: '雑談', 円卓: '円卓', 裏口: '裏口', 三人: '三人', 招待: '招待', 荷物: '荷物', 質問: '質問', 早い返事: '早い返事', お願い: 'お願い', 預かり: '預かり', 音の札: '音の札', 今日の予定: '今日の予定', 仕事の進み: '仕事の進み' };
    var 出し = {}, 聞き = {};
    動く名.forEach(function (n) {
      var t = 台帳の塊(n), 荷 = 登録[n] && 登録[n].荷札;
      if (!t) { 記録('照らし合わせ', new Error('台帳にない塊'), n); return; }
      if (!荷) return;
      if (t.席 !== 荷.席) 記録('照らし合わせ', new Error('席が台帳とちがう（台帳 ' + t.席 + '・荷札 ' + 荷.席 + '）'), n);
      if (!同じ(t.道具, 荷.道具)) 記録('照らし合わせ', new Error('道具が台帳とちがう（台帳 ' + t.道具.join('・') + '／荷札 ' + 荷.道具.join('・') + '）'), n);
      if (!同じ(t.聞く, 荷.聞く)) 記録('照らし合わせ', new Error('聞く合図が台帳とちがう'), n);
      if (!同じ(t.出す, 荷.出す)) 記録('照らし合わせ', new Error('出す合図が台帳とちがう'), n);
      t.道.forEach(function (d) { if (!道の札[d]) 記録('照らし合わせ', new Error('台帳の 宿の道 にない道「' + d + '」'), n); });
      t.頼み.forEach(function (d) { if (!頼みの札[d]) 記録('照らし合わせ', new Error('台帳の 預ける頼み にない頼み「' + d + '」'), n); });
      荷.道具.forEach(function (d) { var 品 = 借り手の品[d]; if (品 && !預け先[品]) 記録('照らし合わせ', new Error('「' + d + '」を借りるのに、預ける塊が帳面にいない'), n); });
      t.出す.forEach(function (g) { 出し[g] = 1; }); t.聞く.forEach(function (g) { 聞き[g] = 1; });
    });
    Object.keys(出し).forEach(function (g) { if (!聞き[g]) 記録('照らし合わせ', new Error('合図「' + g + '」を出す塊はいるが、聞く塊がいない')); });
    Object.keys(聞き).forEach(function (g) { if (!出し[g] && ['鍵が変わった', '見本が変わった', 'ページが変わった', '声が鳴りはじめ', '声が鳴りおわり'].indexOf(g) < 0) 記録('照らし合わせ', new Error('合図「' + g + '」を聞く塊はいるが、出す塊がいない')); });
  }
  function 荷札を確かめる(荷) {
    if (!荷 || typeof 荷 !== 'object') return '荷札がない';
    if (!/^[^\s:]{1,20}$/.test(String(荷.名前 || ''))) return '名前がない';
    if (!/^v\d+$/.test(String(荷.版 || ''))) return '版の形がちがう';
    if (!Array.isArray(荷.道具)) return '道具がない';
    var 知らない = 荷.道具.filter(function (n) { return 道具の名前.indexOf(n) < 0; });
    if (知らない.length) return '知らない道具: ' + 知らない.join('・');
    if (席の決まり.indexOf(荷.席) < 0) return '席の形がちがう';
    var 合図 = (荷.聞く || []).concat(荷.出す || []).filter(function (n) { return !合図の辞書[n]; });
    if (合図.length) return '辞書にない合図: ' + 合図.join('・');
    return '';
  }
  function 塊を登録(荷札, 始める) {
    try {
      if (開いた) throw new Error('土台が開いたあとには登録できない');
      var わけ = 荷札を確かめる(荷札); if (わけ) throw new Error(わけ);
      if (登録[荷札.名前]) throw new Error('同じ名前の塊が2つある');
      if (typeof 始める !== 'function') throw new Error('始める がない');
      登録[荷札.名前] = { 荷札: Object.freeze(JSON.parse(JSON.stringify(荷札))), 始める: 始める };
    } catch (e) { 記録('塊の登録', e, 荷札 && 荷札.名前); }
  }
  // 一つ窓: アドレスに #窓=知識の書庫 のように付けて開くと、その窓1つだけを画面いっぱいに出す（上の帯・札・マスコットは出さない）。
  // 小窓の浮く窓（ほかのアプリの上）で宿の機能を1つ呼ぶための形。✕ や ― を押すと、小窓に「閉じて」と伝える
  var 一つ窓 = '';
  function 一つ窓の名() {
    var m = /(?:^|[#?&])窓=([^&#]+)/.exec(decodeURIComponent(String(location.hash || '') + '&' + String(location.search || '')));
    return m ? m[1].trim().slice(0, 20) : '';
  }
  function 開く(帳面, root) {
    if (開いた) return; 開いた = true;
    var 前の名 = ''; try { 一つ窓 = 一つ窓の名(); } catch (e) { 一つ窓 = ''; } var 引っこし = { いっしょに書く: '作業場', キャラクタープレビュー: '作業場', 動画を服にする: '作業場', めくる図: '知識の書庫' }[一つ窓]; if (引っこし) { 前の名 = 一つ窓; 一つ窓 = 引っこし; } // 前の窓の名で開かれたら、引っこし先で その品を押す
    if (一つ窓) document.documentElement.setAttribute('data-一つ窓', 一つ窓);
    枠を作る(root || document.body);
    try { 声の控え.始める(); } catch (e) { 記録('配線', e, '音の控え'); }
    鍵の口.門からもらう();
    (帳面 || []).forEach(function (行) {
      var m = /^\s*([^:\s]+)\s*:\s*(v\d+)\s*$/.exec(String(行));
      if (!m) { 記録('帳面', new Error('行の形がちがう: ' + 行)); return; }
      var r = 登録[m[1]]; if (!r) { 記録('帳面', new Error('塊が見つからない'), m[1]); return; }
      if (r.荷札.版 !== m[2]) 記録('帳面', new Error('帳面の版と荷札の版がちがう'), m[1]);
      var 塊 = { 名前: r.荷札.名前, 版: r.荷札.版, 荷札: r.荷札 };
      動いている.push({ 名前: 塊.名前, 版: 塊.版 });
      try { r.始める(道具箱を作る(塊)); } catch (e) { 記録('始める', e, 塊.名前); }
    });
    左の品を置く();
    document.documentElement.toggleAttribute('data-一枚', 並び === 'duet' && タブたち().length < 2); // v84: タブが1つだけなら 下の棒は出さない
    if (!window.配線の台帳) 記録('照らし合わせ', new Error('配線.js が読まれていない'));
    配線を照らす(動いている.map(function (x) { return x.名前; }));
    // 最初に見せるページは、全部の塊が始まってから決める（途中で 見えた を呼ばない）
    var 最後 = しまう読む('最後のページ', ''), 名々 = Object.keys(画面.ページ);
    var タ = タブたち();
    if (一つ窓 && 画面.ページ[一つ窓]) { ページを見せる(一つ窓); if (前の名) setTimeout(function () { 品を開く(前の名); }, 500); }
    else {
      if (一つ窓) { 記録('一つ窓', new Error('そのページはない: ' + 一つ窓)); 一つ窓 = ''; document.documentElement.removeAttribute('data-一つ窓'); }
      if (タ.length) ページを見せる(最後 && タ.indexOf(最後) >= 0 ? 最後 : タ[0]);
      if (預かり.窓の枠) (しまう読む('開いた窓', []) || []).forEach(function (k) { if (画面.ページ[k] && 画面.ページ[k].窓で) ページを見せる(k); });
      else if (!タ.length && 名々.length) ページを見せる(名々[0]);
    }
    起動中 = false; setTimeout(歩みを始める, 600);
    全画面にする();
    if (!一つ窓 && しまう読む('話す', false)) 話すを開く(true);
    見本の印();
    document.documentElement.setAttribute('data-土台', '開いた');
    // 温めは土台が1か所で: 開いた時・画面にもどった時・字を打ちはじめた時（どのページの欄でも同じ）
    温める('開いた');
    // 見えている間は4分ごとに温め直す（宿のサーバーは数分あくと冷えて、次の1回が7秒ほど遅くなる）。温めは90秒以内に呼んでいたら何もしない
    setInterval(function () { if (!document.hidden && !宿の休み.閉じ中か() && さわってから() < 10 * 60e3) 温める('見張り'); }, 4 * 60 * 1000); // v105: 置きっぱなし・小窓を閉じている間は温めない
    document.addEventListener('visibilitychange', function () { if (!document.hidden && !宿の休み.閉じ中か()) 温める('もどった'); });
    document.addEventListener('focusin', function (ev) { var t = ev.target; if (t && (t.tagName === 'TEXTAREA' || t.tagName === 'INPUT')) 温める('打ちはじめ'); });
    document.addEventListener('input', function () { 温める('打っている'); }, true);
    // v31（12-21 ケンジ「宿で音が出ない」）: Chrome は人が押すまで音を鳴らせない（あとで来た返事の読み上げも黙る）。
    //   どこかを押した時に1回、音の場（AudioContext）を起こし、端末の声を空で読んで鍵を外す。小窓（Android の声）は要らない
    var 音を起こした = false;
    function 音を起こす() {
      try { 声の口.温める(); } catch (e) { }
      if (音を起こした) return; 音を起こした = true;
      var b = window.YadoKomado; if (b && typeof b.speak === 'function') return;
      try { if (window.speechSynthesis) { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } } catch (e) { }
    }
    document.addEventListener('pointerdown', 音を起こす, true);
    document.addEventListener('keydown', 音を起こす, true);
    字の用意();
  }
  // v96（12-23 夜 けんじ「重さと速さ」）: 宿の字（Kaisei Decol）は 漢字が120ほどの束に分かれていて、画面に出てから束が届くたびに 並べ直していた（チャットを開くと5回）。
  //   まだ見えていないうちに、これから出る字の束を先に取っておく（一度取った束は端末に残る）。そのあと、閉じている板を 画面に出さずに1回だけ並べて、字の形を用意する（最初に開く時の重さの ほとんどが これ）
  function 字の用意() {
    var f = document.fonts, 隙 = typeof requestIdleCallback === 'function' ? function (g) { requestIdleCallback(g, { timeout: 3000 }); } : function (g) { setTimeout(g, 300); }; if (!f || typeof f.load !== 'function') return;
    function 取る(e) {
      var 有 = {}, t = ''; String(e && e.textContent || '').split('').forEach(function (c) { if (c > '\u2000' && !有[c]) { 有[c] = 1; t += c; } });
      return t ? Promise.all(['400', '700'].map(function (w) { return f.load(w + ' 16px "Kaisei Decol"', t).catch(function () { }); })) : Promise.resolve();
    }
    // 出す → 並べる → しまう を1つの仕事の中でするので、画面には何も出ない。見る = 並べておく面（一覧・話）。長くふさがないよう、中の行は4つずつ
    function 板を並べる(見る, 行の形, 数, 済んだら) {
      var 行々 = [].slice.call(画面.話す.querySelectorAll(行の形)).slice(-数), i = -4;
      (function 次() {
        var 板 = 画面.話す, 箱 = 板.querySelector('[data-見る]'); if (!板.hidden || document.hidden || !箱) return;
        var 前 = 箱.getAttribute('data-見る'), 今の = i < 0 ? [] : 行々.slice(i, i + 4); i += 4; 行々.forEach(function (r) { if (今の.indexOf(r) < 0) r.style.display = 'none'; });
        板.style.visibility = 'hidden'; 板.style.animation = 'none'; 箱.setAttribute('data-見る', 見る); 板.hidden = false;
        try { void 板.offsetHeight; } finally { 板.hidden = true; 箱.setAttribute('data-見る', 前); 板.style.visibility = ''; 板.style.animation = ''; 行々.forEach(function (r) { r.style.display = ''; }); }
        if (i < 行々.length) 隙(次); else if (済んだら) 隙(済んだら);
      })();
    }
    (function 待つ(n) {
      if (!f.size) { if (n < 40) setTimeout(function () { 待つ(n + 1); }, n < 10 ? 100 : 1000); return; }
      隙(function () { 取る(画面.話す).then(function () { 隙(function () { 板を並べる('一覧', '.ch-一覧の中>*', 16, function () { 板を並べる('話', '.ch-列>.awa-行', 24); }); }); }); setTimeout(function () { 隙(function () { 取る(document.body); }); }, 4000); });
    })(0);
  }
  function 様子() { return { 版: 版, 開いた: 開いた, 塊: 動いている.slice(), まちがい: まちがい.slice(), マイク: マイクの口.持ち主(), 鍵: 鍵の口.ある() ? 鍵の口.出どころ() : 'なし', 見本: 鍵の口.見本か(), 飾り: 飾りの口.掛かっているか(), 速さ: 速さの記録.slice(-10) }; }

  // 使う時に ファイルを読む口。どの塊も ここだけを通る（同じ物は1回・しくじったら次に読み直す）。中身は 骨組みの部品（塊/後読み.js）
  var 後 = null; function 後の口() { return 後 || (後 = window.後読み.作る({ 住所: window.宿の住所 || String })); }
  window.後読み係 = Object.freeze({ 読む: function (道, 名) { return 後の口().読む(道, 名); }, みな: function (列) { return 後の口().みな(列); } });

  window.土台 = Object.freeze({ 版: 版, 塊を登録: 塊を登録, 開く: 開く, 様子: 様子, 選ぶ板: 選ぶ板 });
})();
