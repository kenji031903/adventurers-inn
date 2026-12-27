// 鍵とつながり 版25（12-27 けんじ「設定のつながる一覧にも載ってるのかな」）: 🌐 サイトに出す（GitHub）の行。通るか・最後に通った時・鍵はあと何日（30日を切ったら黄）。つなぎ直すは 作業場の「サイトの準備」へ
// 鍵とつながり 版23（12-24 けんじ「無料の回数使い切っちゃう作りだとちょっと困りそう」）: 今日の使った分を 読む・書く・門・倉 の4本の棒で（無料の枠の何割か・きのうの分も）。倉が止まっている間は 端末に控えた最後の数を出す。くわしく の空の白い箱を出さない
// 鍵とつながり 版17（12-23 けんじ「Cloudflare の1日の上限に引っかからないように」）: 門の倉の行を ぜんぶの倉の合計に。内わけ・休んでいる物・門が受けた呼び出しの数
// 鍵とつながり 版16（12-22 夜 ケンジ「鍵2つ入れた」）: つながりの画面に、AI の鍵が本当に通るか（お金のかからない型の一覧で確かめる）と、ヒナタ（Gemini）の今日の回数を出す
// 鍵とつながり 版15（12-22 夜）: 門の倉の行に、門が直に呼んだ AI の今週の額と今日の回数
// 鍵とつながり 版14（12-22 夜）: 門の倉の行に、門から宿のサーバー（Google）を呼んだ今日の数（Google の UrlFetch は1日2万回まで）
// 鍵とつながり 版13（12-22）: 🖌 絵を描く口 の行（きょう描ける残りの枚数）
// 鍵とつながり 版10（12-22）: 🔊 子の声 の行が チャットの「パソコンの声が来なかった」記しも見る
// 鍵とつながり（版9 12-22 ケンジ「接続はクロードみたいに設定にコネクト画面」: 段を 🔌 つながり にした。宿が頼る17か所を 🟢🟡🔴 で並べ、最後に通った時・止まったわけ・つなぎ直す・全部確かめる。切れが続くと自分でつなぎ直し、だめなら1回知らせて ⚙ に赤い点。鍵と速さは下の くわしく に畳んだ）
// 鍵とつながり（版8 12-18 ケンジ「鍵がちがうって」: 🔎 鍵の印（頭6字と字の数）を見せる。古い宿と新しい宿で同じ鍵か見くらべられる）
// 鍵とつながり（版7 12-18 ケンジ「新しい住所で見本のまま」: 🚪 宿の門を試す。門の答え（番号とわけ）を見せ、鍵が届いたらしまって開き直す。鍵の中身は見せない）
// 鍵とつながり（版6 12-18 ケンジ「パソコンで宿を開けない」: 📋 鍵を写す を足した。Cloudflare の秘密 YADO_KEY に一度しまえば、どの端末も宿の門から鍵をもらう）
// 鍵とつながり（版5: ⚙ 設定の1段に）
// 鍵とつながり（版4: 灰色の字の秒を出すかの切りかえ）
// 鍵とつながり（版3: ⏱ 速さを測る を足した。宿への往復とAIの返事を別々に秒で見せる）
// 鍵とつながり（版2: 見本で試す 入/切 を足した）: 鍵があるか・どこから来たかだけを見せる（鍵そのものは見せない）。☰ のメニューに置く
土台.塊を登録({ 名前: '鍵とつながり', 版: 'v25', 道具: ['鍵', '口', '知らせ', '掲示板', 'マイク', '設定', '小窓'], 席: 'なし', 聞く: ['鍵が変わった', '見本が変わった'], 出す: ['作業場を開く'] }, function (道具) {
  // 版5: 自分の窓をやめて、⚙ 設定の窓の1段になった（設定は1つ）。段が見えるたびに描き直す
  var 段 = 道具.設定.置く({ 名前: 'つながり', 絵: '🔌', 見えた: 開く }), 窓 = null;
  // ================= 版9: 🔌 つながり（12-22 ケンジ「接続はクロードみたいに設定にコネクト画面があると分かりやすい。繋がっている物、切れてる物が一目でわかるし、手動ですぐにつなぎ直せる」）
  //   ふだんの呼びの結果（土台の つながりの帳）をそのまま見せる。確かめの呼びは、この段を開いた時・押した時・切れが続いた時だけ
  var 状の絵 = { 緑: '🟢', 黄: '🟡', 赤: '🔴', 無: '⚪' };
  var 試した = {}; // 鍵 → { 状, 字, 時 }
  function 今の月() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2); }
  function 呼んで(道, d, o) { return 道具.口.呼ぶ(道, d || {}, Object.assign({ ms: 25000, 一度だけ: false }, o || {})); }
  function 分前(t) { if (!t) return ''; var s = Math.round((Date.now() - t) / 1000); if (s < 60) return 'さっき'; if (s < 3600) return Math.round(s / 60) + '分前'; if (s < 86400) return Math.round(s / 3600) + '時間前'; return Math.round(s / 86400) + '日前'; }
  // ふつうの言葉に直す（わけの中身は消さずに添える）
  // v11（12-22 ケンジ「6つ切れてる」）: 門の倉が Cloudflare の無料の1日の上限に当たった時は、どの行も同じわけ。1つにまとめて、直し方の手順は出さない
  function 倉がいっぱいか(m) { return /Exceeded allowed rows|Durable Objects free tier|exceeded.*(rows|limit)|無料の分を使い切|朝9時に(自分で)?戻る/i.test(String(m || '')); }
  var 倉の字 = '宿の門の倉が、今日の無料の分（Cloudflare）を使い切ってお休み中だよ。毎朝9時に自分で戻るよ（遅い日は9時半ごろ）。それまで話は端末にためておいて、戻ったら送るよ。ログインや開き直しでは直らないので、何もしなくて大丈夫';
  function わけを言う(m) {
    m = String(m || '');
    if (倉がいっぱいか(m)) return '門の倉が今日の上限で止まっているよ（朝9時に戻る）';
    if (/本人確認/.test(m)) return '宿の門の本人確認（メールの番号）が切れたよ';
    if (/門で止まった/.test(m)) return '宿の門（Cloudflare）の中で止まったよ: ' + m.replace(/^サーバー \d+（?/, '').replace(/）$/, '');
    if (/宿 \d+|宿（GAS）へつながらない/.test(m)) return '本館（GAS）が困った返事をしたよ: ' + m;
    if (/^サーバー 5\d\d/.test(m)) return 'サーバーが止まったよ（' + m + '）';
    if (/口につながらない|つながらない（電波/.test(m)) return '門まで届かなかったよ（電波か、本人確認の切れ）';
    if (/時間切れ/.test(m)) return '返事が遅すぎて待ちきれなかったよ';
    if (/まだ通していない/.test(m)) return '本館の許可の表にこの道がまだないよ（愛莉の作業）';
    if (/鍵がまだない/.test(m)) return 'この端末に鍵がないよ';
    if (/門がない/.test(m)) return 'いまの入口には門がないよ（古い入口か見本）';
    return m;
  }
  function 帳から(名々) {
    var 帳 = 道具.口.つながり(), ok = 0, ng = null, 切れ = 0;
    名々.forEach(function (n) { var x = 帳[n]; if (!x) return; if (x.ok > ok) ok = x.ok; 切れ += +x.切れて送り直し || 0; if (x.まちがい時 && (!ng || x.まちがい時 > ng.時)) ng = { 時: x.まちがい時, わけ: x.まちがい, 続けて: x.続けて }; });
    if (!ok && !ng) return null;
    var 切れ字 = 切れ ? '（開いてから ' + 切れ + ' 回、門まで届かずに送り直したよ）' : ''; // v19: 線が切れても送り直しで通った数
    if (ng && ng.時 > ok) return { 状: '赤', 字: わけを言う(ng.わけ) + 切れ字, 時: ng.時, 続けて: ng.続けて, ok: ok };
    return { 状: '緑', 字: 'つながっているよ' + 切れ字, 時: ok, ok: ok };
  }
  function 道々(前) { return Object.keys(道具.道).filter(function (k) { return k.indexOf(前) === 0; }); }
  var 行々 = [
    { 鍵: '門', 名: '🚪 宿の門（Cloudflare）', 見る: ['本人確認', '話の帳', '揃え', '門の共', '答えの帳'],
      試す: function () {
        if (!道具.口.門がある()) return Promise.resolve({ 状: '黄', 字: 'いまの入口には門がないよ（古い入口か見本）。宿は門の住所から開いてね' });
        // v19: 門まで届かなかった時（Failed to fetch）を「通っている」と言わない
        return fetch('/_key', { credentials: 'same-origin', cache: 'no-store', redirect: 'manual' }).then(function () { return 道具.口.本人確認を見る(); }, function () { return null; }).then(function (切れ) {
          if (切れ === null) return { 状: '赤', 字: '門まで届かなかったよ（線が切れた。電波か、門が答えない）' };
          return 切れ ? { 状: '赤', 字: 'メールの番号の本人確認が切れたよ' } : { 状: '緑', 字: '本人確認も通っているよ' };
        });
      },
      直す: function () { location.reload(); return Promise.resolve(); }, 直す字: '開き直す',
      手順: '押すと宿を開き直すよ。Cloudflare の画面が出たら、① メールアドレス（いつもの Gmail）を入れて「Send me a code」 → ② Gmail に届いた6けたの番号を入れる → 宿に戻る。番号のメールが来ない時は迷惑メールも見てね。毎回聞かれる時は、Cloudflare の kenji-mail の Session Duration を「1 month」に。' },
    { 鍵: '鍵', 名: '🔑 宿の鍵', 見る: [],
      試す: function () { return Promise.resolve(道具.鍵.ある() ? { 状: '緑', 字: '鍵はあるよ（' + 道具.鍵.出どころ() + 'から）' } : 道具.鍵.見本か() ? { 状: '無', 字: 'いまは見本で動いているよ（鍵はいらない）' } : { 状: '赤', 字: 'この端末に鍵がないよ' }); },
      直す: function () { return 道具.鍵.門に聞く(); }, 直す字: '門から鍵をもらう', 手順: '門から鍵をもらい直すよ。だめな時は下の「🔑 鍵と速さ（くわしく）」の手順で。' },
    { 鍵: '本館', 名: '🏯 本館（GAS）', 見る: ['引き出しを見る', '預けた手紙', '温め'],
      試す: function () { return 呼んで(道具.道.引き出しを見る, { ids: [] }).then(function (r) { 試した.見張り = { 状: r && r.起きてる === false ? '黄' : r && r.起きてる ? '緑' : '無', 字: r && r.起きてる === false ? '寝てるみたい（パソコンが閉じているか、見張りが止まっている）' : r && r.起きてる ? '起きてるよ' : '様子が分からなかったよ', 時: Date.now() }; return { 状: '緑', 字: 'つながっているよ' }; }); },
      直す字: 'つなぎ直す', 手順: '本館が寝ていたら、呼ぶと起きるよ。何度もだめな時は、本館（GAS）のほうの止まりなので愛莉に見てもらうね。' },
    { 鍵: '見張り', 名: '🧑‍💻 パソコンの愛莉（見張り）', 見る: [], 借り: '本館',
      手順: 'パソコンを開いて、愛莉（Claude Code）の見張りが動いているか見てね。宿からは起こせないよ。' },
    { 鍵: 'チャット', 名: '💬 チャットの返事', 見る: ['すぐ話す', '引き出しの写し', '引き出しの履歴', '預けた手紙'],
      手順: 'チャットで1通送ると確かめられるよ（確かめのためにAIは呼ばないね）。' },
    { 鍵: '話の帳', 名: '🔁 話の帳（パソコンとスマホの履歴）', 見る: ['話の帳'],
      試す: function () { return 道具.口.門の帳({ 話: { 出す: [], から: Date.now() } }).then(function () { return { 状: '緑', 字: '門の帳とつながっているよ' }; }); },
      直す字: 'つなぎ直す' },
    { 鍵: '揃え', 名: '🎛 決めの揃え（服・メニューの並び）', 見る: ['揃え', '門の共'],
      試す: function () { return 道具.口.門の帳({ 共: { 読む: [] } }).then(function () { return { 状: '緑', 字: 'つながっているよ' }; }); }, 直す字: 'つなぎ直す' },
    { 鍵: '量', 名: '📈 Max のメーター', 見る: [],
      試す: function () {
        return 道具.口.門の帳({ 共: { 読む: ['量'] } }).then(function (r) {
          var x = r && r.値 && r.値.量, t = x && +(x.値 && x.値.時刻ms || x.時) || 0;
          if (!t) return { 状: '黄', 字: 'まだ数が届いていないよ（パソコンの愛莉が送る数）' };
          var h = (Date.now() - t) / 36e5;
          return { 状: h < 3 ? '緑' : h < 24 ? '黄' : '赤', 字: (h < 3 ? '新しい数だよ' : 'パソコンの愛莉から新しい数が来ていないよ') + '（' + 分前(t) + 'の数）' };
        });
      }, 手順: '数はパソコンの愛莉が送ってくるよ。古いままなら、パソコンが閉じているか見張りが止まっているかも。' },
    { 鍵: '進捗', 名: '❓ 愛莉の質問', 見る: ['引き出しの質問', '答えの帳'],
      試す: function () { return 呼んで(道具.道.引き出しの質問, {}, { 新しく: true }).then(function () { return { 状: '緑', 字: 'つながっているよ' }; }); }, 直す字: 'つなぎ直す' },
    // 12-22（まとめ役から）: パソコンの Google ドライブの同期が 0:03 から止まり、進捗が夜中のままだった。「つながっている」でも中身が古いことがある。
    //   帳面（ログ.jsonl）のいちばん新しい行の時刻を見て、見張りは起きているのに1時間より古ければ 🟡
    { 鍵: '同期', 名: '🗂 パソコンのドライブの同期', 見る: [],
      試す: function () {
        function 時(v) { if (typeof v === 'number') return v < 1e11 ? v * 1000 : v; var t = Date.parse(String(v || '').replace(/\//g, '-').replace(' ', 'T')); return isNaN(t) ? 0 : t; }
        var 見張り = 試した.見張り && Date.now() - 試した.見張り.時 < 120000 ? Promise.resolve() : 行々.filter(function (x) { return x.鍵 === '本館'; })[0].試す().then(function (r) { r.時 = Date.now(); 試した.本館 = r; }, function () { });
        // v11: 本館が 進捗の行 をまだ通していない時は、愛莉の様子（パソコンのフックがドライブに置く）の時刻で見る
        var 帳面 = 呼んで(道具.道.進捗の行, {}, { 新しく: true }).then(null, function (e) {
          if (!/まだ通していない/.test(String(e && e.message || e)) || !道具.道.愛莉の様子) throw e;
          return 呼んで(道具.道.愛莉の様子, {}, { 新しく: true }).then(function (y) { return { 最後: y && y.時 }; }, function () { return { 無し: true }; });
        });
        return Promise.all([帳面, 見張り]).then(function (a) {
          var r = a[0] || {}, 最 = 時(r.更新 || r.最後 || 0);
          if (r.無し) return { 状: '無', 字: '確かめる道が本館にまだないよ（愛莉に足してもらう頼みを出したよ）' };
          (Array.isArray(r.行) ? r.行 : []).forEach(function (y) { var t = 時(y && (y.時 || y.at)); if (t > 最 && t <= Date.now() + 6e5) 最 = t; });
          if (!最) return { 状: '無', 字: '帳面（ログ）の行がまだ読めないよ' };
          var 起きてる = 試した.見張り && 試した.見張り.状 === '緑', h = (Date.now() - 最) / 36e5;
          if (h < 1) return { 状: '緑', 字: '帳面は新しいよ（最後の行は' + 分前(最) + '）' };
          if (起きてる) return { 状: '黄', 字: '見張りは起きているのに、帳面の最後の行が' + 分前(最) + 'のまま。パソコンのドライブが上げていないかも' };
          return { 状: '無', 字: '帳面の最後の行は' + 分前(最) + '（見張りが寝ているので、静かなだけかも）' };
        });
      },
      直す字: 'もう一度確かめる',
      手順: 'パソコンで: ① 画面の右下の ∧（隠れているアイコン）を押す → ② Google ドライブのアイコン（三角の絵）を押す → ③ 同期が「一時停止」なら「同期を再開」。④ それでも動かない時は、同じメニューの ⚙ →「終了」で閉じて、スタートメニューから「Google Drive」を開き直す。数分たって、ここの「もう一度確かめる」で 🟢 になれば直ったよ。' },
    { 鍵: '暦', 名: '📅 Google カレンダー', 見る: 道々('予定').concat(['暦の始め', '月の予定', 'やることの一覧', 'やることを済ませる', 'やることを足す']),
      試す: function () { return 呼んで(道具.道.暦の始め, { 月: 今の月(), 隠す: [] }, { 新しく: true, ms: 30000 }).then(function (r) { var n = r && Array.isArray(r.暦) ? r.暦.length : 0; return { 状: '緑', 字: 'つながっているよ' + (n ? '（カレンダー ' + n + ' 個）' : '') }; }); },
      直す字: 'つなぎ直す', 手順: '何度もだめな時は、本館（GAS）の Google カレンダーの許可が切れているかも。その時は愛莉に見てもらうね。' },
    { 鍵: '書庫', 名: '📚 知識の書庫（ドライブ）', 見る: 道々('書庫の'),
      試す: function () { return 呼んで(道具.道.書庫の一覧, {}, { 新しく: true }).then(function () { return { 状: '緑', 字: 'つながっているよ' }; }); }, 直す字: 'つなぎ直す' },
    { 鍵: '絵日記', 名: '📔 絵日記', 見る: 道々('絵日記').concat(['写真を日記へ']),
      試す: function () { return 呼んで(道具.道.絵日記の目録, {}, { 新しく: true }).then(function () { return { 状: '緑', 字: 'つながっているよ' }; }); }, 直す字: 'つなぎ直す' },
    { 鍵: '知らせ', 名: '🔔 お知らせの口', 見る: ['引き出しの知らせ'],
      試す: function () { return 呼んで(道具.道.引き出しの知らせ, { から: Date.now() }).then(function () { return { 状: '緑', 字: 'つながっているよ' }; }); }, 直す字: 'つなぎ直す' },
    { 鍵: '聞きとり', 名: '🎤 聞きとり（声を字に）', 見る: ['聞きとり（門）', '聞きとり'], 手順: '🎤 で一度しゃべると確かめられるよ。' },
    { 鍵: '調べ物', 名: '🔎 ヒナタの調べ物', 見る: ['調べ物'], 手順: '雑談の部屋で「この近くに中華ない？」のように聞くと確かめられるよ。' },
    { 鍵: '招待', 名: '📨 招待したAI', 見る: ['招待したAI'], 手順: 'チャットの一覧で ゴウ や スイ に話しかけると確かめられるよ。無料の分を使い切った日は、朝9時に戻るよ。' },
    { 鍵: '絵', 名: '🖌 絵を描く口', 見る: ['絵を描く口'],
      試す: function () { return 道具.口.絵を描く({ 様子: true }).then(function (r) { return r.残り == null ? { 状: '黄', 字: '枚数を数える所が止まっているよ（朝9時に戻る）' } : { 状: '緑', 字: 'きょうはあと ' + r.残り + '枚くらい描けるよ' }; }); }, 直す字: 'もう一度確かめる' },
    { 鍵: '公開', 名: '🌐 サイトに出す（GitHub）', 見る: [], // 門の返事は だめな時も 200 で来るので、つながりの帳では見分けない。最後に通った時は 門の倉が覚える
      試す: function () {
        return 道具.口.公開({ つながり: true }).then(function (r) {
          if (!r.鍵) return { 状: '無', 字: '鍵はまだ置いていないよ（作業場の「サイトの準備」で置くと、直したページを自分で出せる）', 直せる: true };
          if (!r.通る) return { 状: '赤', 字: r.わけ || 'GitHub が通してくれないよ', ok: r.前に通った || 0 };
          var 日 = r.期限 ? Math.ceil((r.期限 - Date.now()) / 864e5) : null, d = r.期限 && new Date(r.期限), 字 = 日 == null ? '（期限なし）' : '。鍵はあと' + 日 + '日（' + d.getFullYear() + '年' + (d.getMonth() + 1) + '月' + d.getDate() + '日まで）';
          return 日 != null && 日 < 30 ? { 状: '黄', 字: 'まだつながっているけど、鍵がもうすぐ切れるよ' + 字 } : { 状: '緑', 字: 'つながっているよ' + 字 };
        });
      },
      直す: function () { 道具.掲示板.出す(道具.合図.作業場を開く, { 所: '公開' }); return Promise.resolve(); }, 直す字: 'つなぎ直す',
      手順: '「つなぎ直す」を押すと、作業場の「サイトの準備」が開くよ。鍵を貼る所が出たら、書いてある順に作って貼ってね。出ない時は「🔑 鍵を貼り替える」から。' },
    { 鍵: '声', 名: '🔊 子の声', 見る: ['子の声', '声を受け取る', '声だけ', '声を起こす', '声で話す', 'みんなと声で'], 手順: '声はパソコンで作って届くよ。来ない時はスマホの声で読むね。' },
    { 鍵: '送り箱', 名: '📤 送り箱（絵日記の写真など）', 見る: [],
      試す: function () { return 道具.口.送り箱の様子().then(function (m) { return m.だめ ? { 状: '赤', 字: '送れなかった物が ' + m.だめ + ' 件あるよ' } : m.待ち ? { 状: '黄', 字: '送り待ちが ' + m.待ち + ' 件（順に送っているよ）' } : { 状: '緑', 字: '送り残しはないよ' }; }); },
      直す: function () { return 道具.口.送り箱を今すぐ(); }, 直す字: '今すぐ送る' },
    { 鍵: '小窓', 名: '📱 小窓', 見る: [],
      試す: function () { return Promise.resolve(道具.小窓.ある() ? { 状: '緑', 字: '小窓の中で開いているよ' } : { 状: '無', 字: 'いまはブラウザで開いているよ' }); } }
  ];
  function 行の様子(行) {
    if (行.借り) return 試した[行.鍵] || { 状: '無', 字: '確かめると分かるよ' };
    var p = 帳から(行.見る), t = 試した[行.鍵];
    if (t && (!p || t.時 >= (p.時 || 0))) return t;
    return p || t || { 状: '無', 字: 行.試す ? 'まだ確かめていないよ' : 'まだ使っていないよ' };
  }
  function 行を試す(行) {
    var 先 = 行.借り ? 行々.filter(function (x) { return x.鍵 === 行.借り; })[0] : 行;
    if (!先 || !先.試す) return Promise.resolve();
    return 先.試す().then(function (r) { r.時 = Date.now(); 試した[先.鍵] = r; }, function (e) { var m = String(e && (e.message || e.わけ) || e); 試した[先.鍵] = { 状: /門がない/.test(m) ? '無' : '赤', 字: わけを言う(m), 時: Date.now() }; });
  }
  function 全部試す() { return Promise.all(行々.filter(function (x) { return x.試す; }).map(行を試す)); }
  function 赤の数() { return 行々.filter(function (x) { return 行の様子(x).状 === '赤'; }).length; }
  function 点を置く() { document.documentElement.classList.toggle('土台-つながり切れ', 赤の数() > 0); }
  // ---- 今日の使った分（版23）
  var 種の名 = { 話: 'チャットの話', 手紙: '手紙と返事', 鈴: 'セツナの呼び鈴', 写し: '本館の写し', 索引: '書庫の索引', 共: '決めとメーター', 答え: '質問の答え', 株: '株の帳', 注文: '株の注文', 予約: '株の予約', AI: 'AI の数え', 絵: '絵', 発信: '発信', 秘密: '秘密の部屋', 保存: '保存', 招待: '招待した AI', 数: '数える手間', 他: 'その他' };
  function 大きい数(n) { n = +n || 0; return n >= 10000 ? (n / 10000).toFixed(n >= 1e6 ? 0 : 1).replace(/\.0$/, '') + '万' : Math.round(n).toLocaleString(); }
  function 割(n, 上) { var p = (+n || 0) / 上 * 100; return p > 0 && p < 1 ? '1%より下' : Math.round(p) + '%'; }
  function 内わけの字(o, 名々) { return Object.keys(o || {}).filter(function (k) { return o[k] >= 1; }).slice(0, 5).map(function (k) { return ((名々 || {})[k] || k) + ' ' + 大きい数(o[k]); }).join('・'); }
  function 使った分を描く(表, r, 満) {
    if (r && typeof r.書いた行 !== 'number') r = null;
    var 今日 = new Date().toISOString().slice(0, 10), 控え = 道具.口.倉の枠(), 上 = (r && r.上) || { 書: 100000, 読: 5000000, 門: 100000, 倉: 100000 };
    if (控え && 控え.日 !== 今日) 控え = null;
    var 今の = r && !r.不明 ? { 読: r.読んだ行, 書: r.書いた行, 門: r.門を呼んだ, 倉: r.倉を呼んだ } : 控え, 切 = !!(満 || (r && r.枠切れ)), 昨 = r && r.きのう;
    var e = 表.querySelector('.kg-倉の数') || document.createElement('div'); e.className = 'kg-説 kg-倉の数'; e.innerHTML = '';
    function 行(字, 親, 種) { var d = document.createElement('div'); d.className = 種 || 'kg-枠字'; d.textContent = 字; (親 || e).appendChild(d); return d; }
    行('🏪 今日の使った分（無料の枠・毎朝9時に 0 へ戻る）', e, 'kg-枠頭');
    if (切) 行('⛔ 今日の分を使い切ったので、朝9時までお休み中', e);
    if (!今の) { 行(切 ? 'この端末には、今日の数がまだ控えてないよ。9時に戻ったら出るよ' : 'いまは数を聞けなかったよ。少ししてからもう一度開いてね', e); 表.appendChild(e); return; }
    [['読', '📖 読む', '行'], ['書', '✏️ 書く', '行'], ['門', '🚪 門を通る', '回'], ['倉', '🗄 倉を呼ぶ', '回']].forEach(function (x) {
      var n = +今の[x[0]] || 0, p = Math.min(100, n / 上[x[0]] * 100), b = document.createElement('div'); b.className = 'kg-枠'; b.setAttribute('data-段', p >= 92 ? '赤' : p >= 50 ? '黄' : '緑'); e.appendChild(b);
      行(x[1], b, 'kg-枠名'); var 溝 = 行('', b, 'kg-枠溝'), 中 = 行('', 溝, 'kg-枠中'); 中.style.width = Math.max(n ? 1.5 : 0, p).toFixed(1) + '%';
      行(割(n, 上[x[0]]), b, 'kg-枠割');
      行(大きい数(n) + ' / ' + 大きい数(上[x[0]]) + x[2] + (昨 && 昨[x[0]] !== undefined && !昨.前の数え方 ? '（きのうは ' + 割(昨[x[0]], 上[x[0]]) + '）' : ''), b, 'kg-枠数');
    });
    if (!(r && !r.不明)) { 行('※ ' + new Date(今の.時).toLocaleTimeString('ja-JP', { hour: 'numeric', minute: '2-digit' }) + ' に この端末が控えた数だよ', e); }
    if (r && !切 && +r.段) 行(['', '半分をこえたので、写し・絵・発信 は休んでいるよ', '7割5分をこえたので、LINE・メーターも休んで、チャットと手紙を先にしているよ', '枠ぎりぎりなので、チャットと手紙だけにしているよ'][+r.段] || '', e);
    if (r) {
      var 詳 = document.createElement('details'), 頭 = document.createElement('summary'); 頭.textContent = '何に使ったか（くわしく）'; 詳.appendChild(頭); 詳.className = 'kg-枠詳'; e.appendChild(詳);
      var 読わ = 内わけの字(r.読みの内わけ, 種の名), 書わ = 内わけの字(r.内わけ, 種の名);
      if (読わ) 行('📖 読む: ' + 読わ, 詳); if (書わ) 行('✏️ 書く: ' + 書わ, 詳);
      if (typeof r.宿を呼んだ === 'number') 行('📞 門から宿のサーバー（Google）: 今日 ' + r.宿を呼んだ.toLocaleString() + ' 回（1日2万回まで）', 詳);
      var A = r.門のAI;
      if (A && A.今日の回数) 行('🤖 門が直に呼んだ AI: 今週 $' + (+A.週の額 || 0).toFixed(2) + '（上限 $' + A.週の上限 + '）・今日 ' + A.今日の回数 + ' 回' + (A.強 ? '。うち Sonnet（重い話）: 今週 ' + A.強.数 + ' 回・$' + (+A.強.額 || 0).toFixed(3) + '・返事まで 平均 ' + (+A.強.秒 || 0).toFixed(1) + '秒' : ''), 詳);
      if (A && A.ジェミニの今日) 行('🍊 ヒナタ（Gemini・無料の枠）: 今日 ' + A.ジェミニの今日 + ' 回（' + A.ジェミニの上限 + ' 回まで）', 詳);
      if (r.鍵の様子) 行('🔑 AI の鍵: Anthropic ' + (typeof r.鍵の様子.Anthropic === 'string' ? r.鍵の様子.Anthropic : '？') + '・Gemini ' + (typeof r.鍵の様子.Gemini === 'string' ? r.鍵の様子.Gemini : '？'), 詳);
      行(道具.口.線か() ? '🔗 いまは倉と1本の線でつながっているよ（門を通るのは開いた時の1回）' : '🔗 いまは線なしで、1回ずつ門を通っているよ', 詳);
    }
    表.appendChild(e);
  }
  function つながりを描く(箱) {
    箱.innerHTML = '';
    var 頭 = document.createElement('div'); 頭.className = 'kg-頭'; 箱.appendChild(頭);
    var 数 = document.createElement('b'); 頭.appendChild(数);
    var 全 = document.createElement('button'); 全.type = 'button'; 全.textContent = '🔄 全部確かめる'; 頭.appendChild(全);
    var 窓 = document.createElement('div'); 窓.className = 'kg-説'; 箱.appendChild(窓); // v19: どの窓で確かめたか（アプリとして入れた宿か、ブラウザのタブか、小窓か）
    try { 窓.textContent = 'この窓: ' + (window.YadoKomado ? '小窓' : (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone ? 'アプリとして入れた宿' : 'ブラウザのタブ') + '・' + (/Android|iPhone|iPad/.test(navigator.userAgent) ? 'スマホ' : 'パソコン') + '・宿 ' + (土台.版 || '') ; } catch (e) { }
    var 表 = document.createElement('div'); 表.className = 'kg-表'; 箱.appendChild(表);
    function 描く() {
      表.innerHTML = '';
      var 赤 = 0, 緑 = 0, 倉で = 行々.filter(function (行) { var m = 行の様子(行); return m.状 === '赤' && /門の倉が今日の上限/.test(m.字); });
      if (倉で.length) { var 倉r = document.createElement('div'); 倉r.className = 'kg-行 kg-黄 kg-倉'; 表.appendChild(倉r); var 倉頭 = document.createElement('div'); 倉頭.className = 'kg-行名'; 倉頭.textContent = '🟡 🏪 門の倉が今日はいっぱい（' + 倉で.length + ' つがこのせい）'; 倉r.appendChild(倉頭); var 倉字 = document.createElement('div'); 倉字.className = 'kg-行字'; 倉字.textContent = 倉の字; 倉r.appendChild(倉字); }
      行々.forEach(function (行) {
        var m = 行の様子(行); if (m.状 === '赤' && 倉で.indexOf(行) >= 0) { return; } if (m.状 === '赤') 赤++; if (m.状 === '緑') 緑++;
        var r = document.createElement('div'); r.className = 'kg-行 kg-' + m.状; 表.appendChild(r);
        var 上 = document.createElement('div'); 上.className = 'kg-行頭'; r.appendChild(上);
        var 名 = document.createElement('span'); 名.className = 'kg-行名'; 名.textContent = 状の絵[m.状] + ' ' + 行.名; 上.appendChild(名);
        if (行.試す || 行.直す || 行.借り) {
          var b = document.createElement('button'); b.type = 'button'; b.className = 'kg-直す';
          b.textContent = m.状 === '赤' || m.状 === '黄' || m.直せる ? (行.直す字 || 'もう一度確かめる') : '確かめる';
          b.onclick = function () {
            b.disabled = true; b.textContent = '…';
            var p = (m.状 === '赤' || m.状 === '黄' || m.直せる) && 行.直す ? 行.直す().then(function () { return 行を試す(行); }, function (e) { 試した[行.鍵] = { 状: '赤', 字: わけを言う(e && e.message || e), 時: Date.now() }; }) : 行を試す(行);
            p.then(描く, 描く);
          };
          上.appendChild(b);
        }
        var 字 = document.createElement('div'); 字.className = 'kg-行字';
        字.textContent = m.字 + (m.時 ? '（' + 分前(m.時) + '）' : '') + (m.状 === '赤' && m.ok ? '　最後に通ったのは ' + 分前(m.ok) : '');
        r.appendChild(字);
        if ((m.状 === '赤' || m.状 === '黄') && 行.手順 && !/門の倉が今日の上限/.test(m.字)) { var 手 = document.createElement('div'); 手.className = 'kg-手順'; 手.textContent = '👉 ' + 行.手順; r.appendChild(手); }
      });
      数.textContent = (赤 ? '🔴 ' + 赤 + ' つ切れているよ' : '🟢 ' + 緑 + ' つつながっているよ') + (倉で.length ? '・🟡 門の倉が今日いっぱい（朝9時に戻る）' : '');
      // 版23: 今日の使った分。倉に聞けない時（使い切って止まっている間）は、この端末が控えた最後の数
      if (道具.口.門がある()) 道具.口.門の帳({ 倉の数: true }).then(function (r) { 使った分を描く(表, r); }, function (e) { 使った分を描く(表, null, 倉がいっぱいか(e && e.message)); });
      点を置く();
    }
    全.onclick = function () { 全.disabled = true; 全.textContent = '確かめているよ…'; 全部試す().then(function () { 全.disabled = false; 全.textContent = '🔄 全部確かめる'; 描く(); }); };
    描く();
    // 開いた時は軽い物だけ確かめる（本館・門・揃え・メーター・送り箱・小窓・鍵）
    Promise.all(行々.filter(function (x) { return ['門', '鍵', '本館', '揃え', '量', '同期', '送り箱', '小窓', '公開'].indexOf(x.鍵) >= 0; }).map(行を試す)).then(描く);
    return 描く;
  }
  // 見張り: 1分ごとに つながりの帳を見る。同じ所が2回続けて止まったら、軽い物は1回だけ自分でつなぎ直し、それでもだめなら1回だけ知らせる（1時間に1回まで）と ⚙ に赤い点
  var 知らせた = {}, 直した = {};
  setInterval(function () {
    if (document.hidden) return;
    行々.forEach(function (行) {
      if (行.借り || !行.見る.length) return;
      var p = 帳から(行.見る); if (!p || p.状 !== '赤' || (p.続けて || 0) < 2) return;
      var 自分で = ['本館', '話の帳', '揃え', '進捗'].indexOf(行.鍵) >= 0;
      if (自分で && Date.now() - (直した[行.鍵] || 0) > 5 * 60000) { 直した[行.鍵] = Date.now(); 行を試す(行).then(点を置く); return; }
      if (Date.now() - (知らせた[行.鍵] || 0) > 36e5) { 知らせた[行.鍵] = Date.now(); 道具.知らせ.出す('🔌 ' + 行.名.replace(/^\S+ /, '') + 'につながらないよ（⚙ 設定 → 🔌 つながり で見られるよ）'); }
    });
    点を置く();
  }, 60000);

  function 開く() {
    段.innerHTML = '';
    var 外 = document.createElement('div'); 外.className = 'kg-中'; 段.appendChild(外); 窓 = 外;
    var 表箱 = document.createElement('div'); 外.appendChild(表箱); つながりを描く(表箱);
    var 詳 = document.createElement('details'); 詳.className = 'kg-詳'; var 詳頭 = document.createElement('summary'); 詳頭.textContent = '🔑 鍵と速さ（くわしく）'; 詳.appendChild(詳頭); 外.appendChild(詳);
    var 中 = document.createElement('div'); 詳.appendChild(中);
    var 今 = document.createElement('p'); 中.appendChild(今);
    var 見本 = document.createElement('button'); 
    function 描く() {
      今.textContent = (道具.鍵.ある() ? '✅ 鍵はあるよ（' + 道具.鍵.出どころ() + 'から）。中身は見せないよ' : '❌ 鍵がまだないよ')
        + (道具.鍵.見本か() ? '\n🧪 いまは見本で動いてるよ（返事は作りものの見本）' : '');
      見本.textContent = 道具.鍵.見本の入切() ? '🧪 見本で試す: 入（押すと切る）' : '🧪 見本で試す: 切（押すと入る）';
    }
    今.style.whiteSpace = 'pre-line';
    描く();
    var 印 = document.createElement('p'); 印.className = 'kg-説'; 中.appendChild(印);
    道具.鍵.印().then(function (x) { 印.textContent = x ? '🔎 鍵の印: ' + x + '（古い宿と新しい宿でこれが同じなら、同じ鍵）' : ''; }, function () { });
    見本.onclick = function () { 道具.鍵.見本にする(!道具.鍵.見本の入切()); 描く(); };
    var 試 = document.createElement('button'); 試.textContent = '📡 宿とつながるか試す'; 中.appendChild(試);
    var 結 = document.createElement('p'); 中.appendChild(結);
    試.onclick = function () {
      結.textContent = '試しているよ…';
      道具.口.呼ぶ(道具.道.引き出しを見る, { ids: [] }, { ms: 20000 }).then(function (r) {
        結.textContent = '✅ つながったよ' + (r && typeof r.起きてる === 'boolean' ? '（パソコンの愛莉は ' + (r.起きてる ? '起きてる' : '寝てる') + '）' : '');
      }, function (e) { 結.textContent = '❌ つながらなかった（' + (e && e.message || e) + '）'; });
    };
    var 測 = document.createElement('button'); 測.textContent = '⏱ 速さを測る'; 中.appendChild(測);
    var 秒札 = document.createElement('label'); 秒札.className = 'kg-説'; var 秒箱 = document.createElement('input'); 秒箱.type = 'checkbox';
    秒箱.checked = 道具.マイク.秒を出すか(); 秒箱.onchange = function () { 道具.マイク.秒を出すか(秒箱.checked); };
    秒札.appendChild(秒箱); 秒札.appendChild(document.createTextNode(' 灰色の字の下に、出るまでの秒を出す')); 中.appendChild(秒札);
    var 測結 = document.createElement('div'); 測結.className = 'kg-説'; 測結.style.whiteSpace = 'pre-line'; 測結.hidden = true; 中.appendChild(測結);
    // 宿への往復（軽い道）を3回 → AIのすぐの返事を1回。1回目と2回目の差が「冷えていた分」、AI と往復の差が「AIと宿の中の処理」
    測.onclick = function () {
      測.disabled = true; 測結.hidden = false; 測結.textContent = '測っているよ…（15秒ほど）';
      var 秒 = [], 始め;
      function 一回(道, d) { 始め = Date.now(); return 道具.口.呼ぶ(道, d, { ms: 40000 }).then(function (r) { 秒.push((Date.now() - 始め) / 1000); return r; }); }
      一回(道具.道.引き出しを見る, { ids: [] })
        .then(function () { return 一回(道具.道.引き出しを見る, { ids: [] }); })
        .then(function () { return 一回(道具.道.引き出しを見る, { ids: [] }); })
        .then(function () { return 一回(道具.道.すぐ話す, { 本文: '（速さの試し。「はい」とだけ返して）', 前: [], 宛先: '愛莉', 声: false }); })
        .then(function () {
          var 温 = Math.min(秒[1], 秒[2]), f = function (x) { return x.toFixed(1) + '秒'; };
          測結.textContent = '1回目の往復: ' + f(秒[0]) + '（冷えていた分 約' + f(Math.max(0, 秒[0] - 温)) + '）\n'
            + '温まった往復: ' + f(温) + '（鍵の確かめ＋行き帰り）\n'
            + 'AIのすぐの返事: ' + f(秒[3]) + '（そのうち AIと宿の中の処理 約' + f(Math.max(0, 秒[3] - 温)) + '）\n'
            + 'AIへの試しは1回だけ（ほんの少しだけ API を使うよ）';
        }, function (e) { 測結.textContent = '測れなかった（' + (e && e.message || e) + '）。そこまでの秒: ' + 秒.map(function (x) { return x.toFixed(1); }).join(' / '); })
        .then(function () { 測.disabled = false; });
    };
    中.appendChild(見本);
    if (!/github\.io$/.test(location.hostname)) {
      var 門 = document.createElement('button'); 門.textContent = '🚪 宿の門を試す（鍵をもらう）'; 中.appendChild(門);
      var 門結 = document.createElement('p'); 門結.className = 'kg-説'; 門結.style.whiteSpace = 'pre-line'; 中.appendChild(門結);
      門.onclick = function () {
        門結.textContent = '門に聞いているよ…';
        道具.鍵.門に聞く().then(function (r) { 門結.textContent = r; if (/^✅/.test(r)) setTimeout(function () { location.reload(); }, 900); }, function (e) { 門結.textContent = '❌ 門につながらない（' + (e && e.message || e) + '）'; });
      };
    }
    if (道具.鍵.ある()) {
      var 写 = document.createElement('button'); 写.textContent = '📋 鍵を写す（Cloudflare にしまう用）'; 中.appendChild(写);
      var 写結 = document.createElement('p'); 写結.className = 'kg-説'; 中.appendChild(写結);
      写.onclick = function () { 道具.鍵.写す().then(function () { 写結.textContent = '写したよ（画面には出してない）。Cloudflare の YADO_KEY に貼ったら、ほかのアプリには貼らないでね'; }, function (e) { 写結.textContent = '写せなかった（' + (e && e.message || e) + '）'; }); };
    }
    var 説 = document.createElement('div'); 説.className = 'kg-説';
    説.innerHTML = '<b>新しい住所（Cloudflare）では、鍵は宿の門から自動でもらうよ。</b>Cloudflare の秘密 YADO_KEY にしまってあれば、パソコンでもスマホでも、開いただけで本物になる。<br><br><b>鍵は画面に出ない作りだよ。</b>宿のスマホ版がこの端末にしまった鍵を、この窓がそのまま使うの。<br>'
      + 'まだないときは、<b>Android の Chrome</b> で:<br>'
      + '1. 宿の本館（GAS のページ）を開く<br>2. ☰ → ⚙ 設定<br>3. 「④ 困ったとき・新しい版」の <b>📲 スマホ版に鍵</b><br>'
      + '4. 出てきた窓の <b>スマホ版を開く</b>（小窓アプリなら <b>小窓アプリで開く</b>）<br>5. この窓を開き直す<br>'
      + '<small>📲 はパソコンや小窓アプリの中では出ないよ。スマホ版で ⚙ → 🔑 端末の鍵 でも作れるよ。</small>';
    中.appendChild(説);
    var 消 = document.createElement('button'); 消.textContent = 'この窓だけの鍵を消す'; 消.className = 'kg-控え'; 中.appendChild(消);
    消.onclick = function () { 道具.鍵.消す(); 描く(); };
  }
  道具.掲示板.聞く(道具.合図.鍵が変わった, function () { if (窓) 開く(); });
  道具.掲示板.聞く(道具.合図.見本が変わった, function () { if (窓) 開く(); });
});
