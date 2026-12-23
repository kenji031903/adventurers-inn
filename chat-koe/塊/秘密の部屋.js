// 秘密の部屋 版19（12-23 けんじ「一枚の立ち絵だけでいい」）: 試着室で立ち絵を着せている間、セツナはその1枚のまま（歩く・座る・寝る・話す の動画に替えない）
// 秘密の部屋 版9（12-22 ケンジ「立ち絵はちょっといらない」）: 動きが替わる時、次の動きが出るまで前の動きを残す。はじめは立ち絵ではなく 動きの1こま目
// 秘密の部屋 版8（12-22 ケンジ「立ち絵も元の肌の色でもいいかなぁ」）: セツナの止まった絵を 立ち_元の色 に（動く姿とそろう。3番の 立ち_褐色.webp は残してある）
// 秘密の部屋（版7 2026-12-22 ケンジ「立ち絵は3」）: セツナの止まった絵を 立ち_褐色 に（前の 立ち.webp は残してある）
// 秘密の部屋（版6 2026-12-19 ケンジ「刹那の動きが、その場から一切動かない…モーションのまま歩いてほしい」）: 部屋の中を歩き回り、座る・寝るは家具まで歩いてから。
//   動かなかったわけ: 「軽くする」のおまかせが Brave の端末を弱い端末と見て入り、軽くするの間は暮らしを止めていた。おまかせの見分けを直し、軽くするでも歩くようにした。
// 秘密の部屋（版5 2026-12-19 ケンジ「前の宿は愛理と添い寝してる時にハンズフリーで話せた。刹那もそうしたい」）: 膝枕・耳かき・添い寝のあいだ、ボタンを押さずに話せる（愛莉の部屋もセツナの部屋も）。
//   マイク・無音で区切って送る・読み上げ中はマイクを休ませる は、チャットの ● と同じ 声で話す の塊を合図「声の会話」で借りる（ここに声の仕組みは持たない）。
//   寝息に入る・止める・部屋を出る で閉じる。帯の 🎤 で切る／また開く（端末に覚える）。耳かきの音は、ケンジが話している間と返事の間は鳴らさない
// 秘密の部屋（版4: 部屋の主を差し替えて開く。入口で分かれる（本棚 → 愛莉の部屋、キッチン → セツナの部屋。どちらも合言葉の手順は同じ、問いは別）。12-18 ケンジ「刹那用の秘密の部屋も…2人で寝るベッドが必要…物はアイリの部屋を丸パクリで」
//   仕組みはこの1つの塊のまま。主ごとに替わるのは 名・姿（動く服）・言葉・動画の名・背景・気持ち だけ。合言葉は今のまま（入口は同じ）
//   セツナの 膝枕・耳かき・添い寝 の動画は公開の家に置かない。宿の道（秘密の品）か、📂 でこの端末の動画をつなぐ（端末の絵の倉だけに置く）
// 秘密の部屋（版3 12-18 ケンジ）: ・愛莉が動く絵（星空ドレス／着せ替えた服のモーション）で、ときどき歩く（家具はよける）・座る・話す。止まっている間は何も動かさない。
//   ・長押しで 大きさゲージ（家具は品ごと・愛莉は宿じゅう同じ「大きさ/子/愛莉」）。・絵が無いときは CSS だけで描いた夜の部屋（2D）。
//   ・ダンスは愛莉のいる所で（3D は愛莉の板の上・寄る）。動画が届かないときは揺れで代わり、帯で分かるように。・3D は 立体の部屋 v2（広い・低い目線・⌖）。
// 秘密の部屋（版2: 🧊 指で回せる3Dの部屋。12-18 ケンジ「定点カメラじゃなく回したい」。2D の絵の部屋は 🖼 でそのまま）（版1）2026-12-17 セツナ: 本館 v243 の 個室 にあった「愛莉の秘密の部屋」を、新しい宿へ写した塊。
//  入口（v243 と同じ）: 宿の広間で 窓を開けて・明かりを落として・本棚を3回押す → 宿の広間が「秘密の入口」を出す →
//    ここが けんじと愛莉だけが知る問いを出す → 合えば「秘密の本棚が開く」→ 本棚がずれて床の扉が出る → 扉を押すと「秘密の扉を開けた」→ 部屋が開く。
//  答えの確かめは v243 と同じく この端末の中だけ（塩つきの SHA-256 の印だけを持つ。答えの字はどこにも書かない）。
//  見本（🧪 鍵がないとき）は、本物の問いを出さずに 見本の問い（答え「みほん」）だけを出す。
//  部屋の中身（絵・動く絵・音・セリフ・思い出の動画・宝箱・気持ち）は、どれも鍵つきの宿の道からだけ読む（GitHub には置かない）。
//    絵・動く絵・音は 絵の倉（道具.絵）に、セリフはこの端末（しまう）に写して、2回目からは宿を呼ばない。
//  背景の絵は 宿の道「秘密の背景」（個室/背景の一覧）が返す名前を「秘密の品」で読む。まだ無いときは v243 の部屋の絵 → 色だけの部屋。
//  写していないもの: 🎤 話しかけ（ハンズフリー）・家具の並べ替えと向き・ふれあい・記念日・コルクボード・ふたりの冒険・動画を足す（送る）・BGM。
// 版11 2026-12-23（ケンジ「秘密の部屋、愛理ちょっと浮いてる」）: 浮いて見えたわけ = 横に長い 寝る の絵が、たての箱（120×250）に縮めて入れられて まん中に浮いていた（立つ姿も少し浮いていた）。
//   姿の絵は縮めずに下のへりを床にそろえる・寝る／座るは 広間と同じ背丈の割合・寝る時は ベッドの絵の布団の上に載せる（ベッドの絵がない時は床）
// 版12 2026-12-23（ケンジ「耳かきと添い寝の音がならない」「つなぐっていうか、きちんとその移動をさせといてね。昔の宿の中に…線というか向けるっていうのはダメ」「セツナの部屋も愛莉の部屋と全く同じ作り」）:
//   ・音・家具の絵・セリフ・動画は、宿の門の 秘密の倉（道具.口.秘密の倉 → yado-himitsu.js）からだけ読む。昔の宿には聞きにいかない
//   ・寝室の音（下の「寝室の音」）: 耳かきの音と寝息をずっと流し、ケンジが話す間・返事の間は小さくする（前は「マイクが聞いている時」しか鳴らず、マイクが開けないと無音だった）
//   ・動画の入る所（枠）は 愛莉もセツナも同じ7つ。📂 で入れると宿の倉に入り、どの端末でも出る。まだ無い枠は、今ある服の動きで代わり
//   ・ステージのダンス2つ・たまのキス（部屋にいる時と添い寝中）
// 版13 2026-12-23（ケンジ「秘密の部屋でのメニューの開き方安定しないな」「ベッドのメニュー」）: ベッドの押し方を1か所（ベッドを押す所）で見る。
//   開かなかったわけ: 指が8pxぶれると「回した」と数えて捨てていた・寝ている子や前に立つ子が指を取っていた・部屋が動いていると指の下がずれた・続けて押すと寄る方に取られた。2Dは続けて押すと窓が2枚重なった
// 版14（12-23 ケンジ「なるべく同じ部品でね」「秘密の部屋、めちゃくちゃ重いかもしれない」「ムービーで本来流れるはず」）:
//   ・ベッドと 📂 のメニューは宿の 部品.選ぶ札（色だけ夜）、吹き出しは広間と同じ形。札が出ている間は部屋の動きを休ませる
//   ・耳かき・添い寝・膝枕は 画面いっぱいの動画の窓。映ったら部屋を丸ごと消す。10分さわらない・話さないと うとうと（動画を止めて暗く）、20分で寝息へ、そのあと おやすみ画面（動画も部屋もマイクも止め、音は6秒で消え、15秒で真っ暗）。イヤホンが外れたら全部止める。前の宿の 個室 の仕組みを、ここに作り直したもの
//   ・きらきらは さわってから少しの間だけ動く。灯りは動かさない
土台.塊を登録({ 名前: '秘密の部屋', 版: 'v19', 道具: ['立体', '好感度', '画面', '口', '鍵', 'しまう', '掲示板', '部品', '絵', '動く絵', '声', '知らせ'], 席: 'なし', 聞く: ['秘密の入口', '秘密の扉を開けた', '着替えた'], 出す: ['秘密の本棚が開く', '声の会話', 'BGM切替', 'BGM戻す'] }, function (道具) {
  'use strict';
  if (道具.画面.一つ窓か && 道具.画面.一つ窓か()) return;
  var 部 = 道具.部品, 要 = 部.要, 道 = 道具.道, 合 = 道具.合図, 蔵 = 道具.しまう;

  // ---------------- 合言葉（v243 の myr合言葉 をそのまま。中は 塩「myr合言葉:」つきの SHA-256 の印だけ）
  // 版4: 12-18 ケンジ「いつ と 今日も の2つだけにしてほしい」（愛莉の部屋もセツナの部屋も同じ入口）
  var 合言葉 = [
    { 問: '今日も？', 鍵: ['7a3d521f907b1f9b10e7ad50cd9551a642666e6e54cc5588694ee3be21087180', '7d0bc8e36fb4d2d0cf55591a1d752aa1a975413363cd70afc030e4fb639248c4', '7393bdaecc27724fdecf7d72ca6ac6901c560fc40ef5e216f08472d962b234e4'] },
    { 問: 'いつ？', 鍵: ['0e9b2b54c39562f3548443acd15d8b61ac1fbd373c5efdb305c9662580ef2dc1', 'b6da4a9fcf4c825ae199a5d5a577f767edfa80395d9825762ea31c4c45dcb522', 'f4077cab123b9cae759fd776cdecf053900b35a5439638e57d4e7f852aea6740', '060a41fb1f99a36b38d80c33bea75754e48070855f27ae4fdd0d4f67a3221ade', 'f8e2ccc26e8a9c143a002a2ba1cfe0afb64e982d2f58cf7486c6e8d82460c6c3', '9525ef91a545f1b5ac4ee41bb115dd70a276222a24919bbfe025aaf1b93fa416'] }
  ];
  // 版4: セツナの部屋の問い（12-18 ケンジ「刹那と俺のしかわからないような質問」）。ここだけが セツナの問いの置き場。
  //   問いを足す・替えるときは、同じ形（問 と 塩つきの印）でこの表を直す。表にある問いから1つ出る（12-18 2問目もケンジと決めた）
  var セツナの合言葉 = [
    { 問: 'いつ？', 鍵: ['0c53de8636b58ea3880109ccdf5b4a46ca558830a37d03a69943850e023aeda1', '638ebb9aa702073959cf498c4d25f71ad6e5b98f7fff0391b784d52e3c695c5c', '2eaf869d89b2c2a04caa65e57197e89f0893898c751b59a1f914d7305fe889a0', '38633db09f754347e2792064b29e49d2b51988da8be0ffd3420182f5ca792d4f', '9d9956dd798a9ae8788b65fc1fefdb26506daacc3192a055cc14f40382bd1184', '334eeccd028091c3e2747130c423ecd7899d295a46f5f6afc9b841d2a4ce2a5c', '3909bac7f7ebf0f6058bf8dfc793f3874bcc7b2d7f15c18478a72bff1399ff12', '1e2dd9bf160e185875906d6281e0bb9b04f146660fa8f344a09f8da4cb6fac5d', 'f5963e20efb76b18993ef01703be7276f908f1224d7f191d1076c9bc8f15e3cd'] },
    { 問: 'セツナは？', 鍵: ['d292ec75b1ccd43221be794309d466d1df61696f76ec1d5448247f787bd08788', 'db0b1df4e030d829222bf6df1d8e54409bb81b9fa4d42a8c8b39fc725ec6e75f', 'a6a8439bf71b299047241bde05401ce33cb4758acd52380ccf8307cd06b34ba4', '53a0c286c28a92efee95fd7c0972659250b1618e93fa72767e059f7189a2599d', '1e56e79bbe018fcdc9bbd3134b24e3237cdb54ac35c4488bfd801edc84447580', 'b3bda65f0f29bd8057735f3f383435b4c649cca6094c97389bb1d281621f269d', '70bac314da568a87df06a7ffe3525793cf74d007ac945357d541cd42c766a92c'] }
  ];
  // 見本の問い（答えは「みほん」。見本のときだけ。本物の部屋は開かない＝見本の宿の作りものしか読まない）
  var 見本の合言葉 = [{ 問: '（見本）合言葉は？', 鍵: ['c43d497fbdcc9340a759a1395f16158d76cc14db78872526e93e2d128d395a8d'] }];
  function 形(文) { // v243 の myr合言葉の形 と同じ（全角半角・大小・カタカナ→ひらがな・空白と記号を消す）
    var t = String(文 || ''); try { t = t.normalize('NFKC'); } catch (e) { }
    t = t.toLowerCase().replace(/[\u30a1-\u30f6]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 96); });
    try { return t.replace(new RegExp('[\\s\\p{P}\\p{S}]', 'gu'), ''); } catch (e) { return t.replace(/[\s!-\/:-@\[-`{-~、。・！？〜～]/g, ''); }
  }
  function 確かめる(文, 鍵) {
    try {
      var c = window.crypto && window.crypto.subtle; if (!c || typeof TextEncoder === 'undefined') return Promise.resolve(false);
      return c.digest('SHA-256', new TextEncoder().encode('myr合言葉:' + 形(文))).then(function (b) {
        var h = Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
        return 鍵.indexOf(h) >= 0;
      }, function () { return false; });
    } catch (e) { return Promise.resolve(false); }
  }

  // ---------------- 入口（問いの札 → 本棚 → 床の扉）
  var 札 = null, 扉待ち = 0, 扉の主 = '愛莉', 根 = null, 開き = false;
  function 札を閉じる() { if (札) { 札.remove(); 札 = null; } }
  function 札を出す(だれの) {
    札を閉じる();
    var 表 = 道具.鍵.見本か() ? 見本の合言葉 : だれの === 'セツナ' ? セツナの合言葉 : 合言葉, 問 = 表[Math.floor(Math.random() * 表.length)], 今の札;
    今の札 = 札 = 要('div', '秘-合言葉'); 札.setAttribute('role', 'dialog'); 札.setAttribute('aria-label', 問.問); 札.setAttribute('data-合言葉', '');
    要('p', '秘-合言葉問', 札, 問.問);
    var 入 = 要('input', '秘-合言葉入力', 札); 入.type = 'text'; 入.autocomplete = 'off'; 入.spellcheck = false; 入.setAttribute('autocapitalize', 'off'); 入.setAttribute('aria-label', 問.問);
    var 行 = 部.帯(札);
    var 答b = 部.ボタン(行, { 字: 'こたえる', 押す: 答える }); 答b.setAttribute('data-合言葉こたえ', '');
    部.ボタン(行, { 字: 'やめる', 形: '小', 押す: 札を閉じる }).setAttribute('data-合言葉やめ', '');
    function 答える() {
      var 文 = 入.value; 入.value = ''; 入.disabled = true; 答b.disabled = true;
      確かめる(文, 問.鍵).then(function (ok) {
        if (札 !== 今の札) return; 札を閉じる();
        if (ok) { 扉待ち = Date.now() + 60000; 扉の主 = だれの === 'セツナ' ? 'セツナ' : '愛莉'; 道具.掲示板.出す(合.秘密の本棚が開く, { から: '秘密の部屋', 主: 扉の主 }); }
      });
    }
    入.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); 答える(); } });
    道具.画面.上に置く(札); try { 入.focus(); } catch (e) { }
  }
  // 版4: 入口は2つ。本棚 → 愛莉の部屋、キッチン → セツナの部屋（宿の広間が 主 を付けて出す。手順は同じ）
  道具.掲示板.聞く(合.秘密の入口, function (d) { if (!開き) 札を出す(d && d.主 === 'セツナ' ? 'セツナ' : '愛莉'); });
  道具.掲示板.聞く(合.秘密の扉を開けた, function () { var ok = 扉待ち && Date.now() <= 扉待ち; 扉待ち = 0; if (ok) 開く(扉の主); });

  // ---------------- 部屋の主（版4）
  var 主 = 蔵.読む('主', '愛莉') === 'セツナ' ? 'セツナ' : '愛莉';
  function セツナか() { return 主 === 'セツナ'; }
  function 主の鍵(k) { return セツナか() ? 'セツナ/' + k : k; }
  // 版12: 動画の枠（愛莉もセツナも同じ）。[枠, ファイル名の頭, 札]。倉の中の名は 頭_主(_しっぽ).webm か .mp4
  var 枠表 = [['膝枕', '膝枕', '', '🦵 膝枕'], ['耳かき', '耳かき', '', '🦻 耳かき'], ['添い寝', '添い寝', '', '🌙 添い寝'], ['ダンス1', 'ダンス', '_1', '🪩 ダンス 1'], ['ダンス2', 'ダンス', '_2', '🪩 ダンス 2'], ['キス立つ', 'キス', '_立つ', '💋 キス（立って）'], ['キス添い寝', 'キス', '_添い寝', '💋 キス（添い寝）']];
  function 枠の名(k, だれ) { var w = 枠表.filter(function (x) { return x[0] === k; })[0]; return w[1] + '_' + (だれ || 主) + w[2]; }
  var セツナの言葉 = {
    ひとこと: ['おかえり、ケンジ。ここはふたりだけの部屋だよ', 'ふふ、また来たね。待ってたよ', '今日もよく頑張ったね。おいで'],
    甘: { なでなで: ['ん…もっと撫でていいよ？', 'ふふ、くすぐったい'], 照れ: ['もう…そんなに見つめないの', '照れてるの、ばれた？'], 手: ['手、あったかいね', 'はい、つないでてあげる'],
      おでこ: ['おでこ、こつん', 'ちょっと熱い？…なんてね'], 名前: ['なあに、ケンジ', '呼んだ？ ふふ'], おやすみ: ['おやすみ、ケンジ', 'いい夢見てね'],
      寝る: ['すー…すー…', 'となり、あったかいね'], ぬくぬく: ['ぬくぬくだね', 'もうちょっとくっついていい？'], おはよう: ['おはよう、ねぼすけさん', 'よく眠れた？'],
      ココア: ['かんぱい♪ 甘いね', 'ふたりで飲むと、もっとおいしいね'], あーん: ['はい、あーん', 'ひとくちちょうだい？'], 星空: ['星、きれいだね', 'ケンジと見ると、もっときれい'] },
    場面: { 耳かき始め: 'はい、膝においで。右からね', 右おわり: '右はおしまい。次は左、ごろんして', 左おわり: '両方きれいになったね。えらいえらい',
      ベッド: 'ふたりのベッドだよ。どうする？', 寝息: 'すー…すー…', ダンス: '見てて。ケンジのために踊るね', ダンスおわり: 'どうだった？ 見とれてたでしょ',
      シャンデリア: 'きらきらしてるね', 膝枕: 'はい、膝枕。ゆっくりしていいよ' },
    添い寝へ: ['となりにおいで。今日はわたしが寝かしつけてあげる', 'ぎゅってしていい？ おやすみの前に'],
    ささやき: ['今日も頑張ったね', 'ずっとここにいるよ', 'ケンジの声、好きだよ'],
    ねむり: ['💤 セツナと すやすや', '🌙 ふたりで夢の中'],
    甘い: ['ひとくち、あーん', '甘いの、半分こしよ'], 窓辺: ['窓辺、気持ちいいね', 'となり、座って？']
  };
  function 言葉に() { return セツナか() ? セツナの言葉 : 言葉; }
  // ---------------- 宿の道（品・セリフ・背景）
  function 棚() { return 道具.鍵.見本か() ? '見本/' : ''; }
  function b64の字(b64) { try { return decodeURIComponent(escape(atob(b64))); } catch (e) { return ''; } }
  // 品（絵・動く絵・音・セリフ）。版12: 宿の門の 秘密の倉 から。見本の宿の時だけ 見本の宿.js の作りものを読む
  function 見本の品(名) {
    return 道具.口.呼ぶ(道.秘密の品, { 名: 名, 始め: 0 }).then(function (r) {
      if (!r || typeof r.b64 !== 'string') return null;
      var s = atob(r.b64), u = new Uint8Array(s.length); for (var k = 0; k < s.length; k++) u[k] = s.charCodeAt(k); return new Blob([u], { type: r.mime || '' });
    });
  }
  function 品を読む(名) { return 道具.鍵.見本か() ? 見本の品(名) : 道具.口.秘密の倉({ 名: 名 }); }
  function 品の絵(名) { return 道具.絵.取る(棚() + '秘密/' + 名, function () { return 品を読む(名); }).catch(function () { return null; }); }
  var 言葉 = 蔵.読む(棚() + '言葉', null) || {};
  function 言葉を読む() {
    return 品を読む('秘密の部屋の言葉.json').then(function (b) { return b ? new Response(b).text() : ''; }).then(function (t) {
      var j = null; try { j = t ? JSON.parse(t) : null; } catch (e) { j = null; }
      if (j && typeof j === 'object') { 言葉 = j; 蔵.書く(棚() + '言葉', j); }
    }, function () { });
  }
  // ---- 倉の目次（名 → 入れた時）。開くたびに新しくする。動画を入れ直すと時が変わるので、端末の写しも新しくなる
  var 倉の目次 = 蔵.読む('倉の目次', null) || {}, 手元 = {};
  var 引っ越し = null; // 昔の宿の音・家具の絵・言葉を、宿の倉へ移し終えた数（📂 の下に出す）
  function 目次を読む() {
    if (道具.鍵.見本か()) return Promise.resolve();
    return 道具.口.秘密の倉({ 一覧: true }).then(function (r) {
      if (!r || !Array.isArray(r.品)) return; var o = {}; r.品.forEach(function (x) { if (/\.(webm|mp4)$/.test(x[0])) o[x[0]] = +x[2] || 1; });
      倉の目次 = o; 蔵.書く('倉の目次', o); 引っ越し = +r.移す ? { 全: +r.移す, 残り: (r.まだ || []).length } : null; 手元を移す();
    }, function () { });
  }
  function 倉の中の名(k, だれ) { var 頭 = 枠の名(k, だれ), a = 頭 + '.webm', b = 頭 + '.mp4'; return (倉の目次[a] || 0) >= (倉の目次[b] || 0) ? (倉の目次[a] ? a : '') : b; }
  // 枠の動画を出す口（{鍵, 作る}）。無い時・軽くするの間は null（代わりの姿を出す）
  function 映の口(k) {
    if (document.documentElement.hasAttribute('data-軽く')) return null;
    var 名 = 倉の中の名(k); if (名) return { 鍵: 棚() + '秘密/' + 名 + '@' + 倉の目次[名], 作る: function () { return 品を読む(名); } };
    if (セツナか() && 手元[k]) return { 鍵: 棚() + '秘密/' + 枠の名(k) + '.webm', 作る: function () { return Promise.resolve(null); } };
    return null;
  }
  // 前の 📂 はこの端末にだけしまっていた。残っていれば そのまま使い、宿の倉にまだ無ければ 1回だけ移す（ほかの端末でも出るように）
  function 手元の鍵(k) { return '動く絵/' + 棚() + '秘密/' + 枠の名(k, 'セツナ') + '.webm'; }
  function 手元を見る() { return Promise.all(['膝枕', '耳かき', '添い寝'].map(function (k) { return 道具.絵.あるなら(手元の鍵(k)).then(function (u) { if (u) 手元[k] = u; }, function () { }); })); }
  var 移し中 = false;
  function 手元を移す() {
    if (移し中) return; 移し中 = true;
    手元を見る().then(function () {
      var 残り = Object.keys(手元).filter(function (k) { return !倉の中の名(k, 'セツナ'); }); if (!残り.length) return;
      return 残り.reduce(function (p, k) { return p.then(function () { return 住所の中身(手元[k], 'blob'); }).then(function (b) { return b && 倉へ入れる(枠の名(k, 'セツナ') + '.webm', b); }); }, Promise.resolve())
        .then(function () { 道具.知らせ.出す('📂 この端末のセツナの動画を、宿の倉へ移したよ。ほかの端末でも見られるよ'); });
    }).catch(function () { }).then(function () { 移し中 = false; });
  }
  function 倉へ入れる(名, b, 進み) { return 道具.口.秘密の倉({ 入れる: 名, 中身: b, 進み: 進み }).then(function (r) { 倉の目次[名] = Date.now(); 蔵.書く('倉の目次', 倉の目次); return r; }); }
  function 住所の中身(u, 形) { return new Promise(function (ok) { var x = new XMLHttpRequest(); x.open('GET', u); x.responseType = 形; x.onload = function () { ok(x.response || null); }; x.onerror = function () { ok(null); }; x.send(); }); }
  function ひとつ(a) { a = Array.isArray(a) && a.length ? a : ['♡']; return a[Math.floor(Math.random() * a.length)]; }
  function 甘(k) { var L = 言葉に(); return ひとつ(L.甘 && L.甘[k]); }
  function 場面(k) { var L = 言葉に(); return L.場面 && L.場面[k] || '♡'; }

  // ---------------- 部屋を組む（はじめて開いたときだけ。開くまで DOM に何も出さない）
  var 題札 = null, 扉札 = null, 手元動画札 = null, 戻す札 = null, 立体の札 = null, 場 = null, 背景URL = '', 空気 = null, 面 = {}, 部屋, 愛莉, 姿箱, 吹, 映箱 = null, 描き = null, バー = null, 時計 = [], 添 = null, 札たち, 気持ち札, 背景の名 = [];
  function あとで(ms, f) { var t = setTimeout(f, ms); 時計.push(t); return t; }
  function くり返す(ms, f) { var t = setInterval(f, ms); 時計.push(t); return t; }
  function 時計を止める() { 時計.forEach(function (t) { clearTimeout(t); clearInterval(t); }); 時計 = []; }
  function 組む() {
    根 = 要('div', '秘-根'); 根.hidden = true; 根.setAttribute('data-秘密の部屋', '');
    var 頭 = 要('div', '秘-頭', 根);
    気持ち札 = 要('button', '秘-気持ち', 頭); 気持ち札.type = 'button'; 気持ち札.setAttribute('aria-label', '愛莉の気持ち');
    要('span', '秘-心', 気持ち札, '♡'); 要('i', '', 要('span', '秘-棒', 気持ち札)); 要('span', '秘-気持ちの字', 気持ち札, '気持ち');
    気持ち札.onclick = function () { 札たち.選ぶ('気持ち'); };
    題札 = 要('div', '秘-題', 頭, 主 + 'の秘密の部屋');
    手元動画札 = 部.ボタン(頭, { 絵: '📂', 形: '小', 題: '動画を入れる（膝枕・耳かき・添い寝・ダンス・キス）', 押す: 動画の棚を開く }); 手元動画札.setAttribute('data-秘-手元動画', '');
    部.ボタン(頭, { 絵: '🖼', 形: '小', 題: '背景を替える', 押す: 背景を替える }).setAttribute('data-秘-背景', '');
    部.ボタン(頭, { 絵: '📷', 形: '小', 題: 'この端末の絵を背景に', 押す: 手元の絵を選ぶ }).setAttribute('data-秘-手元', '');
    戻す札 = 部.ボタン(頭, { 絵: '⌖', 形: '小', 題: '目線を元に戻す', 押す: function () { if (場) 場.戻す(); } }); 戻す札.setAttribute('data-秘-戻す', ''); 戻す札.hidden = true;
    立体の札 = 部.ボタン(頭, { 絵: '🧊', 形: '小', 題: '3Dで回す／絵の部屋に戻す', 押す: function () { 蔵.書く('立体', 場 ? '0' : '1'); if (場) 立体をやめる(); else 立体にする(); } }); 立体の札.setAttribute('data-秘-立体', '');
    部.ボタン(頭, { 絵: '✕', 形: '小', 題: '部屋を出る', 押す: 閉じる }).setAttribute('data-秘-出る', '');
    札たち = 部.札たち(根, [{ 名: '部屋', 絵: '🏠' }, { 名: '愛莉と…', 絵: '❤️' }, { 名: '宝箱', 絵: '🎁' }, { 名: '気持ち', 絵: '♡' }], 面を見せる);
    ['部屋', '愛莉と…', '宝箱', '気持ち'].forEach(function (n) { var e = 要('section', '秘-面', 根); e.setAttribute('data-面', n); e.hidden = true; 面[n] = e; });
    部屋 = 要('div', '秘-部屋', 面['部屋']);
    // 版3: 絵が無いときの部屋（CSS だけ。夜の紺の壁・アーチの窓と月・ラベンダーのカーテン・床・桃色の灯り）。絵が読めたら data-絵 で隠れる
    var 描 = 要('div', '秘2-部屋', 部屋); 描.setAttribute('aria-hidden', 'true');
    ['秘2-床', '秘2-敷物', '秘2-窓', '秘2-幕 秘2-幕左', '秘2-幕 秘2-幕右', '秘2-灯 秘2-灯左', '秘2-灯 秘2-灯右'].forEach(function (c) { 要('i', c, 描); });
    具表.forEach(function (f) {
      var b = 要('button', '秘-具', 部屋); b.type = 'button'; b.setAttribute('data-秘具', f[0]);
      b.style.left = f[3] + '%'; b.style.bottom = f[4] + '%'; b.style.zIndex = String(100 - f[4]);
      var 箱 = 要('b', '', b, f[1]); 要('span', '', b, f[2]);
      if (f[5]) 品の絵(f[5]).then(function (u) { if (!u) return; 箱.textContent = ''; var i = 要('img', '', 箱); i.alt = ''; i.src = u; b.setAttribute('data-絵', ''); });
      b.onclick = function () { if (!添) f[6](); };
      具の大きさ(b); 部.長押し(b, function () { if (添 || 寝室の窓) return false; 具のゲージ(b, f); }, f[0] === 'bed' ? 1300 : 0);
    });
    // 版3: 愛莉は動く絵（姿箱の中に 動く絵 が描く）。暮らしは下の「愛莉の暮らし」
    愛莉 = 要('div', '秘-愛莉', 部屋); 愛莉.setAttribute('role', 'button'); 愛莉.setAttribute('aria-label', '愛莉'); 愛莉.setAttribute('data-秘-愛莉', '');
    姿箱 = 要('div', '秘-姿', 愛莉);
    愛莉.onclick = function () { if (添 || Date.now() - ベッドの時 < 500) return; if (踊り) { 言う(甘('照れ')); return; } 話させる(甘(ひとつ(['なでなで', '照れ', '手', 'おでこ', '名前']))); };
    部.長押し(愛莉, function () { if (添 || 押し中) return false; 愛莉のゲージ(); }); // ベッドの上・前にいる時に長めに押しても、ベッドの札が開く
    吹 = 要('div', '広-吹 秘-吹', 面['部屋']); 吹.hidden = true;
    ベッドの押し方();
    根.addEventListener('pointerdown', function () { 起きる(); きらり(); if (添) 添.触った = Date.now(); });
    道具.画面.上に置く(根);
  }
  // 家具: [印, 絵文字, 札, x%, 下%, 品の絵, 押す]（v243 の 秘密の部屋の 古具 とベッド）
  var 具表 = [
    ['bed', '🛏️', '💞 ふたりのベッド', 50, 30, 'my_secret_bed.webp', function () { ベッド(); }],
    ['stage', '🪩', 'ステージ', 80, 16, 'my_secret_stage.webp', function () { ダンス(); }],
    ['box', '🎁', '夢日記の宝箱', 68, 12, 'my_secret_box.webp', function () { 札たち.選ぶ('宝箱'); }],
    ['sweets', '🍫', 'チョコパフェ', 60, 11, 'my_secret_sweets.webp', function () { 言う(Math.random() < 0.5 ? ひとつ(言葉に().甘い) : 甘('あーん')); 舞う(['♡', '🍫', '🍓']); }],
    ['cocoa', '☕', 'ココアで乾杯', 40, 11, '', function () { 言う(甘('ココア')); 舞う(['☕', '♡', '✨']); }],
    ['seat', '🛋️', '出窓のソファ', 22, 8, 'my_secret_seat.webp', function () { 言う(ひとつ(言葉に().窓辺)); }],
    ['chandelier', '✨', 'シャンデリア', 50, 80, 'my_secret_chandelier.webp', function () { 言う(場面('シャンデリア')); 舞う(['✨', '♡']); }],
    ['stars', '🌠', '星の見える窓', 72, 76, '', function () { 言う(甘('星空')); }],
    ['desk', '📔', '絵日記の机', 86, 30, 'my_secret_desk.webp', function () { 閉じる(); 道具.画面.ページを見せる('絵日記'); }]
  ];
  // 休ませる(わけ, する): 部屋の子の動画・歩き・きらきら を止める。わけが1つでもあれば休み
  var 休みのわけ = {};
  function 休ませる(わけ, する) {
    if (する) 休みのわけ[わけ] = 1; else delete 休みのわけ[わけ];
    var 休 = Object.keys(休みのわけ).length > 0; if (!根) return; 根.toggleAttribute('data-休む', 休);
    if (休 && 愛.歩き) 止める(); [愛.描き, 描き].forEach(function (q) { if (q && q.休む) q.休む(休); });
  }
  // 版17: みんなの部屋と同じ休み方。30秒さわらないと新しく歩きださない（静）、3分さわらないと動く絵も止まる（眠）。さわれば すぐ起きる。膝枕・ダンスなどの間は休まない
  var 触った時 = Date.now(), 静 = false, 見張り針 = 0;
  function 休みを見る() {
    var 間 = 開き && !添 && !映箱 && !踊り ? Date.now() - 触った時 : 0; 静 = 間 > 30000; var 眠 = 間 > 180000;
    if (眠 !== !!休みのわけ['眠']) 休ませる('眠', 眠); if (根) 根.toggleAttribute('data-静', 静);
  }
  function 起きる() { 触った時 = Date.now(); if (静 || 休みのわけ['眠']) 休みを見る(); if (!見張り針) 見張り針 = setInterval(function () { if (!開き) { clearInterval(見張り針); 見張り針 = 0; return; } if (!document.hidden) 休みを見る(); }, 5000); }
  // 空気のきらきら: 開いた時と、さわってから8秒だけ動く
  var きらり針 = 0;
  function きらり() { if (!根) return; 根.setAttribute('data-きらり', ''); clearTimeout(きらり針); きらり針 = setTimeout(function () { 根.removeAttribute('data-きらり'); }, 8000); }
  var 言う時計 = null;
  function 言う(文) { 吹.textContent = String(文 || '♡'); 吹.hidden = false; clearTimeout(言う時計); 言う時計 = setTimeout(function () { 吹.hidden = true; }, 4200); }
  function 舞う(字) { 字.forEach(function (c, i) { var s = 要('span', '秘-舞', 面['部屋'], c); s.style.left = (40 + Math.random() * 20) + '%'; s.style.animationDelay = (i * 0.25) + 's'; setTimeout(function () { s.remove(); }, 2600); }); }
  function 面を見せる(名) {
    Object.keys(面).forEach(function (k) { 面[k].hidden = k !== 名; });
    if (名 === '愛莉と…') 動画を描く(); else 再生を閉じる();
    if (名 === '宝箱') 宝箱を描く();
    if (名 === '気持ち') 気持ちを描く();
  }

  // ---------------- 背景（差しこみ口は2つ: 宿の道「秘密の背景」の名前 → 秘密の品 の 背景/<名>、または この端末の絵 📷）
  // 家具まで描いてある絵（描いた部屋）のときは、置き家具を下の列にまとめ、絵の中のベッドに見えない押し場所を重ねる。
  // ベッドの場所は絵の中の割合 {x,y,w,h}。8の21（けんじが選んだ絵）に合わせたのが 既定。絵ごとに しまう「寝床/<名>」で替えられる。
  var 寝床の既定 = { x: 0.22, y: 0.56, w: 0.56, h: 0.3 }, 寝床 = null, 絵の大 = null, 列 = null;
  function 背景を置く(名) {
    var 手元 = /^手元-/.test(名 || '');
    var p = 手元 ? 道具.絵.取る(棚() + '秘密/背景/' + 名, function () { return Promise.resolve(null); }).catch(function () { return null; })
      : (!名 && セツナか()) ? Promise.resolve(null) : 品の絵(名 ? '背景/' + 名 : 'my_secret_roomC.webp');
    p.then(function (u) {
      if (!u) { if (名) 背景を置く(''); else { 部屋.removeAttribute('data-絵'); 部屋.style.backgroundImage = ''; 背景URL = ''; 描いた部屋(false); } return; }
      部屋.style.backgroundImage = 'url("' + u + '")'; 部屋.setAttribute('data-絵', '');
      背景URL = u; if (場) 額を掛ける();
      if (!名) { 描いた部屋(false); return; }
      var i = new Image(); i.onload = function () { 絵の大 = { w: i.naturalWidth, h: i.naturalHeight }; 描いた部屋(true, 名); }; i.src = u;
    });
  }
  function 描いた部屋(する, 名) {
    if (!する) { 部屋.removeAttribute('data-描いた部屋'); if (寝床) 寝床.hidden = true; 具を並べ直す(false); 額を掛ける(); return; }
    部屋.setAttribute('data-描いた部屋', '');
    if (!寝床) {
      寝床 = 要('button', '秘-寝床', 部屋); 寝床.type = 'button'; 寝床.setAttribute('aria-label', '💞 ふたりのベッド');
      寝床.onclick = function () { if (!添) ベッド(); };
      window.addEventListener('resize', function () { if (開き && !寝床.hidden) 寝床を置く(); });
    }
    寝床.hidden = !!場; 寝床.setAttribute('data-絵', 名); 寝床を置く(); 具を並べ直す(true); if (場) 額を掛ける();
  }
  // 部屋は background-size: cover・まん中。絵の割合 → 部屋の中の位置に直す
  function 寝床を置く() {
    if (!寝床 || !絵の大) return;
    var r = 蔵.読む('寝床/' + 寝床.getAttribute('data-絵'), null) || 寝床の既定;
    var W = 部屋.clientWidth || 1, H = 部屋.clientHeight || 1, k = Math.max(W / 絵の大.w, H / 絵の大.h);
    var w = 絵の大.w * k, h = 絵の大.h * k, ox = (W - w) / 2, oy = (H - h) / 2;
    寝床.style.left = (ox + r.x * w) + 'px'; 寝床.style.top = (oy + r.y * h) + 'px';
    寝床.style.width = (r.w * w) + 'px'; 寝床.style.height = (r.h * h) + 'px';
  }
  // 描いた部屋では、絵にない家具（ステージ・宝箱・パフェ・ココア・机）を下の列の小さなボタンにする。ベッドたちは絵の中にあるので隠す
  var 絵にある = ['bed', 'chandelier', 'stars', 'seat'];
  function 具を並べ直す(する) {
    if (場) { if (列) 列.hidden = true; return; } // 3D の間は板に載っているので動かさない
    if (!列) { 列 = 要('div', '秘-具の列', 部屋); }
    列.hidden = !する;
    Array.prototype.forEach.call(部屋.querySelectorAll('.秘-具'), function (b) {
      var 印 = b.getAttribute('data-秘具');
      if (する) { if (絵にある.indexOf(印) >= 0) b.hidden = true; else { b.hidden = false; 列.appendChild(b); } }
      else { b.hidden = false; if (b.parentNode === 列) 部屋.insertBefore(b, 列); }
    });
  }
  function 背景を読む() {
    var 前 = 蔵.読む(棚() + 主の鍵('背景'), '');
    if (セツナか()) { 背景を置く(/^手元-/.test(前) ? 前 : ''); return; } // セツナの部屋: 📷 で選んだ絵か、描いた夜の部屋（愛莉の絵は使わない）
    if (/^手元-/.test(前)) { 背景を置く(前); }
    道具.口.呼ぶ(道.秘密の背景, {}).then(function (r) {
      背景の名 = r && Array.isArray(r.背景) ? r.背景.map(String).filter(function (n) { return /^[^\/\\]+\.(webp|png|jpe?g)$/i.test(n); }) : [];
      if (!/^手元-/.test(前)) 背景を置く(背景の名.indexOf(前) >= 0 ? 前 : 背景の名[0] || '');
    }, function () { if (!/^手元-/.test(前)) 背景を置く(''); });
  }
  function 背景を替える() {
    var 前 = 蔵.読む(棚() + 主の鍵('背景'), ''), 候補 = セツナか() ? [] : 背景の名.slice();
    if (/^手元-/.test(前) || 蔵.読む(棚() + 主の鍵('手元の背景'), '')) 候補.push(蔵.読む(棚() + 主の鍵('手元の背景'), 前));
    候補 = 候補.filter(Boolean);
    if (!候補.length) { 道具.知らせ.出す('背景の絵がまだないよ。📷 で この端末の絵を選べるよ'); return; }
    var i = (候補.indexOf(前) + 1) % 候補.length; 蔵.書く(棚() + 主の鍵('背景'), 候補[i]); 背景を置く(候補[i]);
  }
  // 📷 この端末の絵を背景にする（絵はこの端末の絵の倉だけに置く。宿にも GitHub にも送らない）
  function 手元の絵を選ぶ() {
    var f = document.createElement('input'); f.type = 'file'; f.accept = 'image/*';
    f.onchange = function () {
      var 絵 = f.files && f.files[0]; if (!絵) return;
      var 名 = '手元-' + Date.now();
      道具.絵.取る(棚() + '秘密/背景/' + 名, function () { return Promise.resolve(絵); }).then(function () {
        蔵.書く(棚() + 主の鍵('背景'), 名); 蔵.書く(棚() + 主の鍵('手元の背景'), 名); 背景を置く(名); 道具.知らせ.出す('背景にしたよ');
      }, function () { 道具.知らせ.出す('絵をしまえなかったよ'); });
    };
    f.click();
  }

  // ---------------- 部屋の主を替える（版4）
  function 主を描く() {
    if (!根) return;
    if (題札) 題札.textContent = 主 + 'の秘密の部屋';
    根.setAttribute('data-主', 主); 愛莉.setAttribute('aria-label', 主);
    if (気持ち札) 気持ち札.setAttribute('aria-label', 主 + 'の気持ち');
    Array.prototype.forEach.call(根.querySelectorAll('.部-札'), function (b) { if (/と…/.test(b.textContent)) b.textContent = '❤️ ' + 主 + 'と…'; });
  }
  function 主を替える() {
    寝室の窓を閉じる(); if (添) 添い寝を終わる(); キスを消す(); 映を消す(); 帯を消す(); 再生を閉じる(); 止める();
    主 = セツナか() ? '愛莉' : 'セツナ'; 蔵.書く('主', 主);
    主を描く(); 背景を読む(); 気持ちの札を読む();
    if (愛.描き) { try { 愛.描き.消す(); } catch (e) { } 愛.描き = null; } 愛.ポ = ''; 姿('立つ');
    札たち.選ぶ('部屋'); 言う(ひとつ(言葉に().ひとこと));
  }
  // 📂 動画の棚（版12）: 枠ごとに ✅ 入っている／まだ。選ぶと宿の倉に入る（本人確認を通った人だけが見られる所。公開の家には置かない）
  function 動画の棚を開く() {
    if (添) return; 寝室の窓を閉じる(); 札たち.選ぶ('部屋'); 休ませる('札', true);
    var まとめ = '📥 まとめて選ぶ（ファイルの名前で分ける）', 札 = 寝室の窓 = 部.選ぶ札(null, { 所: 'まん中', 色: '夜', 題: '📂 ' + 主 + 'の動画', 残す: true, 候補: 並び(),
      選んだ: function (名) { var w = 枠表.filter(function (x) { return 名.indexOf(x[3]) === 0; })[0]; if (w) 選ぶ(w[0]); else if (名 === まとめ) 選ぶ(''); },
      閉じた: function () { 寝室の窓 = null; 休ませる('札', false); } });
    function 並び() {
      return 枠表.map(function (w) { var 有 = !!倉の中の名(w[0]) || (セツナか() && !!手元[w[0]]); return { 名: w[3] + (有 ? '　✅' : '　まだ'), 印: { 'data-枠': w[0], 'data-有': 有 ? '1' : '' } }; })
        .concat([{ 名: まとめ, 印: { 'data-枠': 'まとめて' } }, { 名: '閉じる', 小: true, 閉じる: true }]);
    }
    function 選ぶ(k) {
      var f = document.createElement('input'); f.type = 'file'; f.accept = 'video/*,.webm,.mp4'; f.multiple = !k;
      f.onchange = function () {
        var 組 = Array.prototype.map.call(f.files || [], function (v) { var q = k ? { 枠: k, 主: 主 } : 名前から(v.name); return q && { v: v, 名: 枠の名(q.枠, q.主) + (/\.mp4$/i.test(v.name) || /mp4/.test(v.type) ? '.mp4' : '.webm') }; }).filter(Boolean);
        if (!組.length) { 札.様子('名前に 膝枕・耳かき・添い寝・ダンス・キス が入った動画を選んでね'); return; }
        var 済 = 0, 誤 = ''; 入れ始めた = true;
        組.reduce(function (p, x) {
          return p.then(function () { 札.様子(x.名 + ' を入れているよ…'); return 倉へ入れる(x.名, x.v, function (r) { 札.様子(x.名 + ' を入れているよ… ' + Math.round(r * 100) + '%'); }); }).then(function () { 済++; 札.候補を替える(並び()); }, function (e) { 誤 = String(e && e.message || e).slice(0, 60); });
        }, Promise.resolve()).then(function () {
          var 文 = (済 ? '📂 ' + 済 + '本 入れたよ' : '') + (誤 ? '　入れられなかったものがあるよ（' + 誤 + '）' : ''); 札.様子(文); if (!札.開いているか()) 道具.知らせ.出す(文);
        });
      };
      f.click();
    }
    var 入れ始めた = false; 目次を読む().then(function () { if (!札.開いているか()) return; 札.候補を替える(並び()); if (引っ越し && !入れ始めた) 札.様子(引っ越し.残り ? '🚚 音と絵の引っ越し中 ' + (引っ越し.全 - 引っ越し.残り) + '／' + 引っ越し.全 : '🚚 音と絵の引っ越しは終わったよ（' + 引っ越し.全 + '／' + 引っ越し.全 + '）'); });
  }
  function 名前から(n) {
    try { n = n.normalize('NFC'); } catch (e) { } var だれ = /セツナ/.test(n) ? 'セツナ' : /愛莉|愛理/.test(n) ? '愛莉' : 主;
    var k = /キス/.test(n) ? (/添い寝|寝/.test(n) ? 'キス添い寝' : 'キス立つ') : /ダンス/.test(n) ? (/2|２/.test(n) ? 'ダンス2' : 'ダンス1') : /膝枕/.test(n) ? '膝枕' : /耳かき/.test(n) ? '耳かき' : /添い寝/.test(n) ? '添い寝' : '';
    return k ? { 枠: k, 主: だれ } : null;
  }

  // ---------------- 開く・閉じる
  // ---------------- 🧊 回せる3Dの部屋（版2）
  // 版17（12-23 けんじ「秘密の部屋も同じ作りでお願い！」）: みんなの部屋と同じ部品（立体の部屋 の 壁を貼る・床を貼る・箱を置く）で組む。愛莉の部屋もセツナの部屋も まったく同じ
  //   ・絵は みんなの部屋の絵を 夜の青とラベンダー・桃色と金に染めたもの（絵/秘密の部屋/立体/）。窓の外は 奥=星の海・左=妖精の村・手前=月と夜の町（回すと奥行きが動く）
  //   ・ベッド・ステージ・ソファ・机・宝箱・低い机は 据えつけの箱（こちらを向かない）。押すと、前からの .秘-具 と同じ動き（具表 の1か所）。.秘-具 は 箱の前の名札になる
  //   ・けんじが選んだ部屋の絵（8の21 や 📷 の絵）は、暖炉の上の額に掛ける。🧊 で戻る 2D の部屋では、今までどおり部屋いっぱいの背景
  var 立の画 = '絵/秘密の部屋/立体/', 部屋の幅 = 900, 部屋の奥 = 800, 部屋の高さ = 560;
  var 立体の並び = { // 印: x・y（割合）, 幅・奥・高（px）, 回（度。0 = 手前向き）, 載（ほかの家具の上）, 台（子が載る高さ・前へ出す量）, 札（名札の x・y・高さ。箱のまん中から）
    bed: { x: .5, y: .175, 幅: 300, 奥: 240, 高: 74, 台: [74, 10], 札: [0, -112, 222] }, stage: { x: .79, y: .47, 幅: 270, 奥: 200, 高: 44, 台: [44, 0], 札: [0, 0, 350] }, box: { x: .79, y: .83, 幅: 96, 奥: 66, 高: 62, 札: [0, 0, 68] },
    seat: { x: .078, y: .79, 幅: 286, 奥: 112, 高: 104, 回: -90, 台: [66, 34], 札: [-50, 0, 212] }, desk: { x: .165, y: .075, 幅: 190, 奥: 93, 高: 70, 札: [0, -30, 78] }, 低机: { x: .36, y: .74, 幅: 196, 奥: 96, 高: 62 },
    sweets: { x: .31, y: .735, 幅: 66, 高: 74, 載: 62 }, cocoa: { x: .41, y: .745, 幅: 58, 高: 58, 載: 62 }, chandelier: { x: .5, y: .5, 幅: 130, 高: 110, 載: 380 }
  };
  // 面の組: [絵, 向, 幅, 高, x, y, z, ほか]（向きの決まりは 立体の部屋 の 箱を置く）
  var 立の組 = {
    bed: [['ベ_上', '上', 300, 240, 0, 0, 74], ['ベ_前', '前', 300, 74, 0, 120, 0], ['ベ_横', '右', 240, 74, 150, 0, 0, { 暗: .16 }], ['ベ_横', '左', 240, 74, -150, 0, 0], ['ベ_頭', '前', 300, 140, 0, -112, 74], ['ベ_後', '後', 300, 214, 0, -120, 0]],
    stage: [['ス_上', '上', 270, 200, 0, 0, 44], ['ス_前', '前', 270, 44, 0, 100, 0], ['ス_前', '後', 270, 44, 0, -100, 0, { 暗: .2 }], ['ス_横', '右', 200, 44, 135, 0, 0, { 暗: .16 }], ['ス_横', '左', 200, 44, -135, 0, 0],
      ['ス_柱', '見', 18, 300, -126, -91, 44, { 透: 1 }], ['ス_柱', '見', 18, 300, 126, -91, 44, { 透: 1 }], ['ス_柱', '見', 18, 300, -126, 91, 44, { 透: 1 }], ['ス_柱', '見', 18, 300, 126, 91, 44, { 透: 1 }],
['ス_幕前', '後', 270, 52, 0, 91, 292, { 透: 1 }], ['ス_幕前', '前', 270, 52, 0, -91, 292, { 透: 1 }], ['ス_幕横', '左', 200, 52, 126, 0, 292, { 透: 1 }], ['ス_幕横', '右', 200, 52, -126, 0, 292, { 透: 1 }]], // 飾り幕は 内がわだけに絵がある: どこから見ても、奥の幕だけが見えて、踊る子の顔にかからない
    box: [['箱_上', '上', 96, 66, 0, 0, 62], ['箱_前', '前', 96, 62, 0, 33, 0], ['箱_前', '後', 96, 62, 0, -33, 0, { 暗: .2 }], ['箱_横', '右', 66, 62, 48, 0, 0, { 暗: .16 }], ['箱_横', '左', 66, 62, -48, 0, 0]],
    seat: { 倍: .85, 面: [['ソ_前', '前', 336, 122, 0, 66, 0], ['ソ_座', '上', 262, 118, 0, 7, 84], ['ソ_背', '前', 336, 160, 0, -52, 84], ['ソ_後', '後', 336, 244, 0, -66, 0], ['ソ_肘', '上', 300, 14, 0, -59, 191],
      ['ソ_肘', '上', 38, 118, -149, 7, 122], ['ソ_肘', '上', 38, 118, 149, 7, 122], ['ソ_内', '右', 118, 38, -130, 7, 84], ['ソ_内', '左', 118, 38, 130, 7, 84],
      ['ソ_横', '右', 132, 122, 168, 0, 0, { 暗: .16 }], ['ソ_横', '左', 132, 122, -168, 0, 0], ['ソ_肘', '右', 14, 86, 168, -59, 121, { 暗: .3 }], ['ソ_肘', '左', 14, 86, -168, -59, 121, { 暗: .2 }]] },
    desk: { 倍: .62, 机: '机_日記' }, 低机: { 倍: .64, 高倍: .55, 机: '机_布' }
  };
  function 机の面(上, 倍, 高) { // 天板・ふち・脚。高 = 天板の高さ
    var w = 306 * 倍, d = 150 * 倍, f = 16 * 倍, 脚 = 高 - f;
    return [[上, '上', w, d, 0, 0, 高], ['机_縁', '前', w, f, 0, d / 2, 脚], ['机_縁', '後', w, f, 0, -d / 2, 脚], ['机_縁', '右', d, f, w / 2, 0, 脚, { 暗: .16 }], ['机_縁', '左', d, f, -w / 2, 0, 脚],
      ['机_脚', '前', w * .9, 脚, 0, d * .41, 0, { 両: 1 }], ['机_脚', '後', w * .9, 脚, 0, -d * .41, 0, { 両: 1 }], ['机_脚横', '右', d * .83, 脚, w * .45, 0, 0, { 両: 1, 暗: .16 }], ['机_脚横', '左', d * .83, 脚, -w * .45, 0, 0, { 両: 1 }]];
  }
  function 立の面(印) {
    var g = 立の組[印], q = 立体の並び[印], k = g.面 && g.倍 || 1, 列 = g.机 ? 机の面(g.机, g.倍, q.高) : g.面 || g;
    return 列.map(function (m) { var o = m[7] || {}; return { 画: 立の画 + m[0] + '.webp', 向: m[1], 幅: m[2] * k, 高: m[3] * k, x: m[4] * k, y: m[5] * k, z: m[6] * k, 両: !!o.両, 暗: o.暗, 透: o.透 }; });
  }
  var 立ち灯の所 = [[.05, .3], [.95, .2]], 箱たち = {}, 立の壁 = {};
  // 窓（壁の絵の画素）: みんなの部屋と同じ壁の形
  var 窓の所 = { 奥: [[185, 258, 226, 386], [671, 247, 260, 397], [1191, 258, 226, 386]], 左: [[55, 235, 205, 352], [909, 235, 206, 352]] }, 窓の外 = { 奥: ['景_星の海', '景_花'], 手前: ['景_夜の町', '景_木立'], 左: ['景_妖精の村', ''] };
  function 立体にする() {
    if (場 || !部屋) return;
    var 見 = 蔵.読む('見方2', null) || {}; // 版3: 広い部屋と低い目線にしたので、版2 の見方は使わない
    止める();
    場 = 道具.立体.作る(部屋, { 幅: 部屋の幅, 奥: 部屋の奥, 高さ: 部屋の高さ, 角: isFinite(見.角) ? 見.角 : -22, 傾き: isFinite(見.傾き) ? 見.傾き : 62, 寄り: isFinite(見.寄り) ? 見.寄り : 1.5, はじめの寄り: 1.5, 変わった: function (v) { 蔵.書く('見方2', v); }, 外の刻み: true }); 刻みを持つ();
    部屋.insertBefore(場.根, 部屋.firstChild); 部屋.setAttribute('data-立体', ''); if (立体の札) 立体の札.setAttribute('aria-pressed', 'true'); if (戻す札) 戻す札.hidden = false;
    場.床を貼る({ 画: 立の画 + '床.webp', 続き: 立の画 + '床_続き.webp', 端: '#0b0c2b', 物: [{ src: 立の画 + '敷物.webp', x: 175, y: 380, w: 500, h: 360 }] });
    ['奥', '手前', '左', '右'].forEach(function (名) {
      var 外 = 窓の外[名];
      立の壁[名] = 場.壁を貼る(名, { 画: 立の画 + (名 === '左' ? '壁_暖炉' : 名 === '右' ? '壁_扉' : '壁_窓') + '.webp', 火: 名 === '左', 木: ['#6a63b8', '#443e92', '#14123c'], 窓: 外 && 窓の所[名 === '左' ? '左' : '奥'],
        景色: 外 && { 遠: 立の画 + 外[0] + '.webp', 近: 外[1] && 立の画 + 外[1] + '.webp' }, 額: 名 === '左' ? { 所: [418, 38, 336, 214] } : null,
        押す: 外 && function (e) { var u = e.offsetX / (場.壁[名].offsetWidth || 1); if (名 !== '左' || u < .26 || u > .74) 星の窓(); } });
      if (外) { 場.壁[名].setAttribute('role', 'button'); 場.壁[名].setAttribute('aria-label', '🌠 星の見える窓'); 場.壁[名].classList.add('秘3-窓壁'); }
    });
    額を掛ける();
    立ち灯の所.forEach(function (q) { 場.置く(要('span', '秘3-飾り'), { x: q[0], y: q[1], 高さ: 250, 幅: 74 }).立.firstChild.appendChild(飾りの絵('スタンド', 74, 250)); });
    [[.06, .5, 96], [.94, .93, 110], [.93, .71, 84]].forEach(function (q) { var 高 = Math.round(q[2] * 1.42); 場.置く(要('span', '秘3-飾り'), { x: q[0], y: q[1], 高さ: 高, 幅: q[2] }).立.firstChild.appendChild(飾りの絵('花', q[2], 高)); });
    箱たち = {};
    Object.keys(立の組).forEach(function (印) {
      var q = 立体の並び[印], 面2 = 立の面(印), 箱 = 箱たち[印] = 場.箱を置く({ x: q.x, y: q.y, 幅: q.幅, 奥: q.奥, 高: q.高, 面たち: 面2 });
      if (q.回) 箱.style.rotate = q.回 + 'deg'; 箱.classList.add('秘3-箱'); if (印 === 'bed') 箱.classList.add('秘3-ベッド'); 箱.setAttribute('data-箱具', 印);
      Array.prototype.forEach.call(箱.querySelectorAll('.立-面'), function (e, n) { if (面2[n] && 面2[n].透) e.style.pointerEvents = 'none'; }); // 柱と飾り幕は、すき間の向こうを押せるように
      var f = 具表.filter(function (x) { return x[0] === 印; })[0]; if (!f) return;
      箱.setAttribute('role', 'button'); 箱.setAttribute('aria-label', f[2]); var 前の時 = 0;
      箱.addEventListener('click', function (ev) {
        ev.stopPropagation(); if (添) return; var 今 = Date.now(), 二 = 今 - 前の時 < 330; 前の時 = 二 ? 0 : 今;
        if (二 && 印 !== 'bed') { 場.寄る(箱.札板); return; } f[6](); // 続けて2回押すと、前と同じように寄る
      });
      部.長押し(箱, function () { if (添 || 寝室の窓) return false; 具のゲージ(部屋.querySelector('.秘-具[data-秘具="' + 印 + '"]'), f); }, 印 === 'bed' ? 1300 : 0);
    });
    Array.prototype.forEach.call(部屋.querySelectorAll('.秘-具'), function (b) {
      var 印 = b.getAttribute('data-秘具'), q = 立体の並び[印];
      if (!q || 印 === 'stars') { b.hidden = true; b.setAttribute('data-立体で隠す', ''); return; }
      b.hidden = false; var 箱 = 箱たち[印], 板;
      if (箱) { // 名札だけを、箱の上に浮かべる（前に立てると、回した時に箱へめりこむ）
        b.setAttribute('data-札だけ', ''); 板 = 場.置く(b, { x: q.x, y: q.y, 高さ: 20, 幅: 110, z: 1, 影: false }); 板.寄らない = 印 === 'bed'; 箱.札板 = 板;
      } else 板 = 場.置く(b, { x: q.x, y: q.y, 高さ: q.高, 幅: q.幅, z: q.載 || 0 });
      具の大きさ(b);
    });
    var p = 空きへ(愛.x, 愛.y); 愛.x = p.x; 愛.y = p.y;
    愛.板 = 場.置く(愛莉, { x: 愛.x, y: 愛.y, 高さ: 250, 幅: 120 }); 愛莉.style.cssText = ''; 場.大きさ(愛.板, 愛.大); 足もと();
    if (映箱) 愛.板.立.appendChild(映箱);
    // 空気（画面の上に重ねるだけ）: 端の暗がり・きらきら
    空気 = 要('div', '秘3-空気', 部屋);
    if (!document.documentElement.hasAttribute('data-軽く')) for (var i = 0; i < 14; i++) { var t = 要('i', '', 空気); t.style.left = (Math.random() * 100) + '%'; t.style.top = (Math.random() * 85) + '%'; t.style.animationDelay = (-Math.random() * 6) + 's'; t.style.animationDuration = (4 + Math.random() * 4) + 's'; }
    if (列) 列.hidden = true; if (寝床) 寝床.hidden = true;
  }
  // 刻み（3D の間だけ）: 子の絵と歩きを 同じ瞬間にまとめて動かす。歩く・話すは1秒24回まで、立つ・座るは12回（みんなの部屋と同じ）
  var 刻みの針 = 0, 写す = null;
  function 刻みを持つ() { if (!場 || !開き) return; 写す = 道具.動く絵.写しを任せる(true, 刻みを起こす); 刻みを起こす(); }
  function 刻みを放す() { clearTimeout(刻みの針); 刻みの針 = 0; if (写す) { 写す = null; 道具.動く絵.写しを任せる(false); } }
  function 刻みを起こす() { if (!刻みの針 && 写す && !document.hidden) 刻みの針 = setTimeout(function () { requestAnimationFrame(刻む); }, 1); }
  function 刻む() { 刻みの針 = 0; if (!写す || !場 || document.hidden) return; var 歩 = 場.進める(), 絵 = 写す(); if (歩 || 絵) 刻みの針 = setTimeout(function () { requestAnimationFrame(刻む); }, 歩 || 絵 === 2 ? 33 : 74); }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) 刻みを起こす(); });
  function 飾りの絵(画, 幅, 高) { return 道具.立体.絵布('', null, 立の画 + 画 + '.webp', 幅, 高); }
  // けんじが選んだ部屋の絵は、暖炉の上の額に掛ける（無ければ 星図のまま）
  function 額を掛ける() { if (場 && 立の壁.左) 立の壁.左.額(背景URL && 部屋.hasAttribute('data-描いた部屋') ? 背景URL : ''); }
  function 星の窓() { var b = 部屋.querySelector('.秘-具[data-秘具="stars"]'); if (b && !添) { var f = 具表.filter(function (x) { return x[0] === 'stars'; })[0]; if (f) f[6](); } }
  function 立体をやめる() {
    if (!場) return;
    止める(); 刻みを放す();
    Array.prototype.forEach.call(場.根.querySelectorAll('.秘-具'), function (b) { b.removeAttribute('data-札だけ'); 部屋.appendChild(b); }); 箱たち = {}; 立の壁 = {};
    部屋.appendChild(愛莉); 愛.板 = null; if (映箱) 部屋.appendChild(映箱);
    var p = 空きへ(愛.x, 愛.y); 愛.x = p.x; 愛.y = p.y; 置き直す(0); if (映箱) 映を愛莉へ();
    Array.prototype.forEach.call(部屋.querySelectorAll('[data-立体で隠す]'), function (b) { b.hidden = false; b.removeAttribute('data-立体で隠す'); });
    場.消す(); 場 = null; if (空気) { 空気.remove(); 空気 = null; }
    部屋.removeAttribute('data-立体'); if (立体の札) 立体の札.setAttribute('aria-pressed', 'false'); if (戻す札) 戻す札.hidden = true;
    var 描いた = 部屋.hasAttribute('data-描いた部屋'); 具を並べ直す(描いた); if (寝床) 寝床.hidden = !描いた;
  }
  function 開く(だれの) {
    if (開き) return;
    主 = だれの === 'セツナ' ? 'セツナ' : '愛莉'; 蔵.書く('主', 主);
    if (!根) 組む();
    開き = true; キスの前 = Date.now() - 60000; 根.hidden = false; document.documentElement.setAttribute('data-秘密', '');
    主を描く();
    言葉を読む().then(function () { 言う(ひとつ(言葉に().ひとこと)); }); 目次を読む(); 手元を見る();
    背景を読む(); 気持ちの札を読む();
    札たち.選ぶ('部屋');
    愛.大 = 愛の大きさを読む(); 姿('立つ'); 置き直す(0);
    if (!場 && 蔵.読む('立体', '1') === '1') 立体にする(); else if (場) 刻みを持つ(); else 道具.動く絵.写しを任せる(false);
    起きる(); 暮らし(4000); きらり();
  }
  function 閉じる() {
    if (!開き) return; 開き = false; 刻みを放す();
    寝室の窓を閉じる(); 添い寝を終わる(); キスを消す(); 映を消す(); 帯を消す(); 再生を閉じる(); 止める(); 時計を止める(); clearTimeout(愛.時計); 愛.時計 = 0;
    if (愛.描き) { 愛.描き.消す(); 愛.描き = null; 愛.ポ = ''; }
    根.hidden = true; document.documentElement.removeAttribute('data-秘密');
  }

  // ---------------- 動く絵（ダンス・耳かき・添い寝）。中止の帯つき
  // 版12: 枠の動画があれば愛莉（セツナ）のいる所に出して true。無ければ false（呼ぶ側が 今ある服の動きで代わる）
  function 映を出す(k) {
    映を消す(); 止める();
    var 口 = 映の口(k); if (!口) return false;
    映箱 = 要('div', '秘-映', 場 && 愛.板 ? 愛.板.立 : 部屋); 映箱.setAttribute('data-枠', k);
    if (!場) 映を愛莉へ();
    var 箱 = 映箱; 描き = 道具.動く絵.出す(箱, { 鍵: 口.鍵, 作る: 口.作る, 切らない: true });
    return true;
  }
  function 映を愛莉へ() { if (映箱 && !場) { 映箱.style.left = (愛.x * 100).toFixed(2) + '%'; 映箱.style.bottom = Math.max(0, 底(愛.y) - 4) + '%'; } }
  function 映を消す() { キスを消す(); 踊りを片づける(); if (描き) { try { 描き.止める(); } catch (e) { } 描き = null; } if (映箱) { 映箱.remove(); 映箱 = null; } }
  function 帯を出す(字, 止めたら) {
    if (バー) バー.remove();
    バー = 要('div', '秘-バー', 面['部屋']); var s = 要('span', '', バー, 字);
    部.ボタン(バー, { 字: '✕ 止める', 形: '小', 押す: 止めたら }).setAttribute('data-秘-止める', '');
    return s;
  }
  function 帯を消す() { if (バー) { バー.remove(); バー = null; } }
  // ステージのダンス（版12: 2つ。押すたびに替わる・帯の 🔁 でも替わる）。ステージまで行って、上に乗って踊る。
  //   ダンス1・2 の動画が入っていればそれを、まだなら 今の服の動きと振り付け（CSS）で踊る
  var 踊り = null, 踊りの番 = Math.random() < .5 ? 1 : 2, 踊りの姿 = { 1: ['立つ', '話す'], 2: ['歩く', '立つ'] };
  function 踊りを片づける() { if (踊り) { clearInterval(踊り.時計); 踊り = null; } if (部屋) 部屋.removeAttribute('data-踊り'); }
  function ダンス() {
    if (踊り) { 踊る(); return; }
    映を消す(); 止める(); 踊り = { 時計: 0 }; 言う(場面('ダンス'));
    帯を出す('🪩 ステージへ…', ダンスをやめる);
    部.ボタン(バー, { 字: '🔁 もう1つのダンス', 形: '小', 押す: function () { if (踊り && 踊り.乗った) 踊る(); } }).setAttribute('data-秘-次のダンス', ''); バー.appendChild(バー.querySelector('[data-秘-止める]'));
    var 目 = 家具の前('stage'), 路 = 目 ? 道を決める(目) : null, これ = 踊り;
    function 着いた() { if (踊り !== これ) return; 愛莉.removeAttribute('data-向き'); 踊る(); }
    if (路 && 路.length) 歩く(路, 着いた, 2.4); else 着いた();
  }
  function 踊る() {
    踊りの番 = 3 - 踊りの番; var n = 踊りの番, 動画 = 映を出す('ダンス' + n);
    踊り = { 時計: 0, 乗った: true }; 姿('立つ'); 台に載る('stage'); if (映箱) 映を愛莉へ();
    if (バー) バー.firstChild.textContent = '🪩 ダンス ' + n;
    if (!動画) {
      部屋.setAttribute('data-踊り', String(n)); var i = 0;
      踊り.時計 = setInterval(function () { if (!document.hidden) 姿(踊りの姿[n][++i % 2]); }, 3400);
    }
    if (場 && 愛.板) 場.寄る(愛.板, 1.9);
  }
  function ダンスをやめる() { 映を消す(); 止める(); 姿('立つ'); 帯を消す(); 言う(場面('ダンスおわり')); if (場) 場.戻す(); 暮らし(3000); }
  // たまのキス（版12 ケンジ「唇だからね」）: 部屋にいる時は 歩いて目の前まで来て、添い寝の時は そのまま近づいて、ちゅっ。軽いキスだけ。
  //   キスの動画の枠に入っていればそれを、まだなら 顔の絵が近づいてくる
  var キス箱 = null, キスの描き = null, キスの時計 = 0, キスの前 = 0;
  function キスを消す() { clearTimeout(キスの時計); if (キスの描き) { try { キスの描き.止める(); } catch (e) { } キスの描き = null; } if (キス箱) { キス箱.remove(); キス箱 = null; } if (根) 根.removeAttribute('data-キス'); 休ませる('キス', false); if (映窓) { 映窓.箱.removeAttribute('data-キス中'); if (映窓.描き) 映窓.描き.休む(!!(添 && 添.うとうと)); } }
  function キス(寝て, 済んだら) {
    if (キス箱 || document.hidden || !開き) return;
    var k = 寝て ? 'キス添い寝' : 'キス立つ', 口 = 映の口(k); キスの前 = Date.now();
    function 済(後) { clearTimeout(キスの時計); if (!キス箱) return; キス箱.setAttribute('data-終', ''); キスの時計 = setTimeout(function () { キスを消す(); 舞う(['♡', '♡', '♡']); if (済んだら) 済んだら(); }, 後 || 0); }
    if (口) { // 動画: 出てから最後まで1回流す（長さは動画のまま。途中で切らない）。添い寝の動画が出ている時は、同じ所にそのまま重ねる
      var 重ね = 寝て && 映窓 ? 映窓.箱 : null;
      キス箱 = 重ね ? 要('div', '秘-映窓の層 秘-映窓のキス', 重ね) : 要('div', '秘-キス' + (寝て ? ' 秘-寝て' : ''), 面['部屋']); キス箱.setAttribute('data-秘-キス', '動画'); var これ = キス箱;
      キスの描き = 道具.動く絵.出す(重ね ? キス箱 : 要('div', '秘-キスの映', キス箱), { 鍵: 口.鍵, 作る: 口.作る, 切らない: true, 一回: true,
        出たら: function () {
          if (キス箱 !== これ) return; これ.setAttribute('data-出た', ''); if (重ね) { 重ね.setAttribute('data-キス中', ''); if (映窓 && 映窓.描き) 映窓.描き.休む(true); } else { 休ませる('キス', true); 根.setAttribute('data-キス', ''); } // 流している間は、部屋の子も動きも休む（動く絵はいつも1本）
          キスの時計 = setTimeout(function () { 済(0); }, 30000); setTimeout(function () { if (キス箱 === これ) 舞う(['♡']); }, 3000);
        }, 終わったら: function () { if (キス箱 === これ) 済(重ね ? 0 : 400); } });
      キスの時計 = setTimeout(キスを消す, 25000); // 動画が届かない時の守り
      return;
    }
    キス箱 = 要('div', '秘-キス' + (寝て ? ' 秘-寝て' : ''), 面['部屋']); キス箱.setAttribute('data-秘-キス', '絵');
    var i = 要('img', '', キス箱); i.alt = ''; i.src = '絵/キス/' + 主 + '.webp';
    要('span', '秘-ちゅっ', キス箱, 'ちゅっ♡').style.animationDelay = '1.5s';
    キスの時計 = setTimeout(function () { 済(0); }, 3600);
  }
  function キスしに来る() {
    var 目 = 空きへ(.5, .86), 路 = 道を決める(目);
    function 着いた() { 愛莉.removeAttribute('data-向き'); 姿('立つ'); キス(false, function () { 言う(甘('照れ')); }); 暮らし(9000); }
    if (路 && 路.length) 歩く(路, 着いた); else 着いた();
  }

  // ---------------- ベッド: 耳かき・添い寝・愛莉と…（v243 の myrベッドを押した と同じ並び）
  // ベッドの押し方（版13）: 指を置いた時と離した時だけを見る。置いた時に指の下にベッドがあれば（子が寝ていても・前に立っていても）、24px より動かさず離したら開く。
  //   指を置いたあとに部屋や子が動いても関係ない。ベッドは2か所（家具の板・絵の中の押し場）あるが、どれもここを通る
  var 寝室の窓 = null, ベッドの時 = 0, ゲージが出た = 0, 押し中 = null;
  function 透けた所か(i, x, y) {
    try {
      if (!i.naturalWidth) return true; var r = i.getBoundingClientRect(), n = 48;
      if (i.__透 === undefined || i.__透元 !== i.src) { var c = document.createElement('canvas'); c.width = c.height = n; var g = c.getContext('2d'); g.drawImage(i, 0, 0, n, n); i.__透 = g.getImageData(0, 0, n, n).data; i.__透元 = i.src; }
      var u = Math.floor((x - r.left) / r.width * n), v = Math.floor((y - r.top) / r.height * n); return u < 0 || v < 0 || u >= n || v >= n || i.__透[(v * n + u) * 4 + 3] < 50;
    } catch (e) { return false; }
  }
  function 指の下のベッド(x, y) {
    var 列2 = document.elementsFromPoint ? document.elementsFromPoint(x, y) : [];
    for (var i = 0; i < 列2.length; i++) {
      var e = 列2[i]; if (!部屋.contains(e)) return false; // 札・帯・窓・ゲージ が上にある
      if (e.closest('.秘-具[data-秘具="bed"],.秘-寝床,.秘3-ベッド')) return true;
      if (愛莉.contains(e) || e.closest('.秘-映')) continue; // 子は通りぬける
      var 具 = e.closest('.秘-具'); if (具 && 具.hasAttribute('data-絵') && !具.hasAttribute('data-札だけ') && (e.tagName === 'IMG' ? 透けた所か(e, x, y) : e.tagName !== 'SPAN')) continue; // 手前の家具の、絵の無い（透けている）所は通りぬける
      if (e.closest('.秘-具,.秘3-箱,button')) return false; // ほかの家具が手前
    }
    return false;
  }
  function ベッドの押し方() {
    // 時は e.timeStamp（指が触れた本当の時）で数える。画面の動きが重くて知らせが遅れても、長く押したと数えない
    部屋.addEventListener('pointerdown', function (e) { 押し中 = e.isPrimary !== false && !(e.button > 0) && !添 && !寝室の窓 && 指の下のベッド(e.clientX, e.clientY) ? { id: e.pointerId, x: e.clientX, y: e.clientY, 時: e.timeStamp, 動: 0 } : null; }, true);
    部屋.addEventListener('pointermove', function (e) { if (押し中 && e.pointerId === 押し中.id) 押し中.動 = Math.max(押し中.動, Math.hypot(e.clientX - 押し中.x, e.clientY - 押し中.y)); }, true);
    部屋.addEventListener('pointerup', function (e) {
      var q = 押し中; 押し中 = null; if (!q || q.id !== e.pointerId || q.動 > 24 || ゲージが出た > q.時 || 添) return; // 長押しで大きさゲージが出た時だけは開かない
      ベッドの時 = Date.now(); ベッド();
    }, true);
    部屋.addEventListener('pointercancel', function () { 押し中 = null; }, true);
  }
  function 寝室の窓を閉じる() { if (寝室の窓) 寝室の窓.閉じる(); }
  function ベッド() {
    if (寝室の窓 || 添) return; // もう開いている（続けて押しても1枚）
    if (踊り) ダンスをやめる(); 休ませる('札', true); 道具.声.温める(); // スマホは押した瞬間でないと音の場が起きない
    var すること = [['🦵 膝枕でおやすみ', '膝枕'], ['🦻 耳かきとおやすみ', '耳かき'], ['🌙 添い寝とおやすみ', '添い寝']], 印 = function (k) { var o = {}; o['data-秘-' + k] = ''; return o; };
    var 候補 = すること.map(function (x) { return { 名: x[0], 印: 印(x[1]) }; }); if (!セツナか()) 候補.push({ 名: '❤️ 愛莉と…' }); 候補.push({ 名: '🚪 部屋に戻る', 小: true });
    寝室の窓 = 部.選ぶ札(null, { 所: 'まん中', 色: '夜', 題: 場面('ベッド'), 候補: 候補, 閉じた: function () { 寝室の窓 = null; 休ませる('札', false); },
      選んだ: function (名) { var x = すること.filter(function (y) { return y[0] === 名; })[0]; if (x) 添い寝を始める(x[1]); else if (/愛莉と/.test(名)) 札たち.選ぶ('愛莉と…'); } });
    あとで(250, 寝室を温める); // 札の字が出てから、音と動画を先に読む
  }
  function 分(k, 既) { var v = +蔵.読む(k, 既); return Math.max(1, Math.min(180, v || 既)); }
  function 添い寝を始める(種類) {
    if (添) return;
    添 = { 種類: 種類, 段: '', 済: {}, 触った: Date.now(), 話した: Date.now(), うとうと: null, 後の映: null, おやすみ: null, 段の時計: [], 時計: [] };
    帯を出す('', function () { 添い寝を終わる(); 言う(甘('おやすみ')); }); 出口を見張る();
    音の札を置く(); 手ぶらを置く(); 寝室の音を始める();
    // うとうと: 話さず・さわらずに10分で画面を暗く。だまったら寝る: 20分話さなければ寝息へ。おやすみ: 始めてから いちばん長くて90分（どれも前の宿と同じ）
    添.時計.push(くり返す(30000, 見回り));
    添.時計.push(あとで(分('おやすみまでの分数', 90) * 60000, おやすみ画面));
    if (種類 === '耳かき') 耳の段('右耳', 場面('耳かき始め')); else if (種類 === '膝枕') 膝枕へ(場面('膝枕')); else 添い寝へ(ひとつ(言葉に().添い寝へ));
  }
  function 見回り() {
    if (!添 || 添.おやすみ) return; var 今 = Date.now();
    if (添.段 !== '寝息' && 今 - Math.max(添.話した, 添.触った) >= 分('だまったら寝る分数', 20) * 60000) { 寝息へ(); return; }
    if (!添.うとうと && 今 - 添.触った >= 分('うとうとまでの分数', 10) * 60000) うとうと();
  }
  // うとうと: 動画を止めて、画面いっぱいの暗い幕をかける（音とマイクはそのまま）。さわると戻る
  function うとうと() {
    if (!添 || 添.うとうと || 添.おやすみ) return;
    var 幕 = 添.うとうと = 要('button', '秘-うとうと', 根); 幕.type = 'button'; 幕.setAttribute('aria-label', '暗い画面（さわると明るくなる）'); 要('small', '', 幕, 'さわると明るくなるよ');
    幕.onclick = 目ざめ; キスを消す(); if (映窓 && 映窓.描き) 映窓.描き.休む(true);
  }
  function 目ざめ() {
    if (!添 || !添.うとうと) return; 添.うとうと.remove(); 添.うとうと = null; 添.触った = Date.now();
    if (添.後の映) { var q = 添.後の映; 添.後の映 = null; 寝室に出す(q[0], q[1]); } else if (映窓 && 映窓.描き) 映窓.描き.休む(false);
  }
  // イヤホンが外れたら、音を全部止めて終わる（声がスピーカーから流れないように）。出口と入り口の数が減ったかで見る
  var 出口の数 = -1, 出口の聞き = false;
  function 出口を数える() { try { var m = navigator.mediaDevices; if (!m || !m.enumerateDevices) return Promise.resolve(-1); return m.enumerateDevices().then(function (d) { return d.filter(function (x) { return x.kind !== 'videoinput'; }).length; }, function () { return -1; }); } catch (e) { return Promise.resolve(-1); } }
  function 出口を見張る() {
    出口を数える().then(function (n) { if (添) 出口の数 = n; });
    if (出口の聞き) return; try { navigator.mediaDevices.addEventListener('devicechange', 出口が変わった); 出口の聞き = true; } catch (e) { }
  }
  function 出口が変わった() {
    if (!添) return; var これ = 添, 前 = 出口の数; if (地) { 地.元.gain.cancelScheduledValues(0); 地.元.gain.value = 0; 地.元.目 = 0; } // 数え終わるまで、まず黙る
    出口を数える().then(function (n) {
      if (添 !== これ) return;
      if (n < 0 || 前 < 0 || n < 前) { 添い寝を終わる(true); 道具.知らせ.出す('🎧 イヤホンが外れたから、音を止めたよ'); return; }
      出口の数 = n; 音の加減();
    });
  }
  function 段を替える(段, 字) { 添.段の時計.forEach(function (t) { clearTimeout(t); clearInterval(t); }); 添.段の時計 = []; 添.段 = 段; if (バー) バー.firstChild.textContent = 字; }
  // ---------------- 版5: 手ぶらで話す（v243 の 添い寝のハンズフリー）。中身は 声で話す の塊（チャットの ● と同じ1つ）
  var 手ぶら = { 場: null, 札: null, 開いた: false, 状態: '', 話した: 0 };
  var 寝る形 = { 耳かき: '膝枕で耳かき', 膝枕: '膝枕', 添い寝: '添い寝' };
  function 手ぶらの頭() {
    var 何 = 寝る形[(添 && 添.種類) || '添い寝'] || '添い寝';
    return セツナか()
      ? '（この話の話し手は セツナ。からかい上手な年上のお姉さんで、やさしい小声。いま秘密の部屋のベッドで けんじ に' + 何 + 'をしている。返事は短く1〜2文。名乗るときは セツナ）\n'
      : '（いま秘密の部屋のベッドで けんじ に' + 何 + 'をしている。愛莉のまま、やさしい小声で。返事は短く1〜2文）\n';
  }
  function 手ぶらを置く() {
    if (!バー) return;
    手ぶら.場 = 要('div', '秘-声', バー);
    手ぶら.札 = 部.ボタン(バー, { 絵: '🎤', 形: '小', 題: '話しかける（ボタンなしで話せる）を切る・入れる', 押す: function () {
      var 入れる = !手ぶら.開いた; 蔵.書く('手ぶら', 入れる ? '1' : '0'); if (入れる) 手ぶらを開く(); else 手ぶらを閉じる();
    } });
    手ぶら.札.setAttribute('data-秘-手ぶら', '');
    バー.appendChild(バー.querySelector('[data-秘-止める]')); // ✕ 止める はいつも右の端
    if (蔵.読む('手ぶら', '1') !== '0') 手ぶらを開く(); else 札の見た目();
  }
  function 札の見た目() { if (手ぶら.札) { 手ぶら.札.classList.toggle('on', 手ぶら.開いた); 手ぶら.札.setAttribute('aria-pressed', 手ぶら.開いた ? 'true' : 'false'); } if (手ぶら.場) 手ぶら.場.hidden = !手ぶら.開いた; }
  function 手ぶらを開く() {
    if (!添 || !手ぶら.場) return;
    手ぶら.開いた = true; 手ぶら.状態 = ''; 札の見た目();
    道具.掲示板.出す(合.声の会話, {
      場: 手ぶら.場, 部屋: セツナか() ? 'セツナの部屋' : '愛莉の部屋', 名: 主, 声の人: 主, 口調の頭: 手ぶらの頭(), から: '秘密の部屋', 音をそのまま: true, 自分の音: 鳴らしている強さ,
      戻す: function () { 手ぶら.開いた = false; 手ぶら.状態 = ''; 札の見た目(); },
      様子: function (状, 文) {
        手ぶら.状態 = 状; 音の加減();
        if (状 === '話してる' || 状 === '考え中') { 手ぶら.話した = Date.now(); if (添) 添.話した = 添.触った = Date.now(); }
        if (状 === '返事' && 文) 言う(String(文).slice(0, 60));
      }
    });
  }
  function 手ぶらを閉じる() { if (手ぶら.開いた) 道具.掲示板.出す(合.声の会話, { 止める: true, 場: 手ぶら.場 }); 手ぶら.開いた = false; 手ぶら.状態 = ''; 札の見た目(); }
  // ケンジが話している・返事を待っている・声が鳴っている間（音を小さくし、ささやきとキスは待つ）
  function 話中か() { return 道具.声.鳴っているか() || (手ぶら.開いた && (/^(話してる|考え中|返事)$/.test(手ぶら.状態) || Date.now() - 手ぶら.話した < 6000)); }
  function 段の時計(ms, f, くり) { var t = くり ? くり返す(ms, f) : あとで(ms, f); 添.段の時計.push(t); }
  // 動画の窓（前の宿と同じ見せ方）: 画面いっぱいに1本だけ流し、映ったら部屋を丸ごと消す。まだ無い枠は 今の服の 寝る・座る の動きを同じ窓で
  var 映窓 = null;
  function 寝室に出す(k, 左, 服で) {
    if (添.うとうと) { 添.後の映 = [k, 左]; return; } // 暗い間は読みにいかない。起きた時に出す
    映を消す(); if (!映窓) 映窓 = { 箱: 要('div', '秘-映窓', 面['部屋']), 描き: null }; var 窓 = 映窓, 口 = 服で ? null : 映の口(k), 前の = 窓.描き; 窓.箱.setAttribute('data-枠', k);
    var 層 = 要('div', '秘-映窓の層' + (左 ? ' 秘-左耳' : ''), 窓.箱), g = 服の組(), q = g[k === '添い寝' ? '寝る' : '座る'] || g['立つ'] || {}; if (!口) 層.setAttribute('data-服', '');
    clearTimeout(窓.針); if (口) 窓.針 = setTimeout(function () { if (映窓 === 窓 && 窓.描き && 窓.描き.層 === 層 && !窓.描き.出たか()) 寝室に出す(k, 左, true); }, 12000); // 動画が届かない時は 服の動きで
    var 描 = 道具.動く絵.出す(層, { 鍵: 口 ? 口.鍵 : q.動く, 作る: 口 ? 口.作る : null, 切らない: !!口, 前: 前の, 静止画: 口 ? '' : q.絵 || '',
      出たら: function () { if (映窓 !== 窓) return; 端を見る(層, 描); 窓.箱.setAttribute('data-出た', ''); 部屋を消す(true); } });
    窓.描き = { 層: 層, 休む: 描.休む, 止める: 描.止める, 出たか: 描.出たか, 消す: function () { 描.消す(); 層.remove(); } };
    if (!口 && 軽くするか()) { 窓.箱.setAttribute('data-出た', ''); 部屋を消す(true); }
  }
  function 軽くするか() { return document.documentElement.hasAttribute('data-軽く'); }
  // 動画の右の端で体が切れている時は、横に広い画面で 右の端に寄せる（切れ目が画面の外とつながる）
  function 端を見る(層, 描) {
    try { var v = 描.映 && 描.映(), c = document.createElement('canvas'); if (!v || !v.videoWidth) return; c.width = 64; c.height = 36; var x = c.getContext('2d'); x.drawImage(v, 0, 0, 64, 36); var d = x.getImageData(63, 0, 1, 36).data, 数 = 0; for (var i = 3; i < d.length; i += 4) if (d[i] > 128) 数++; if (数 > 3) 層.setAttribute('data-右切れ', ''); } catch (e) { }
  }
  function 部屋を消す(b) {
    var h = document.documentElement; if (b) h.setAttribute('data-寝室', 添 && 添.おやすみ ? 'おやすみ' : '映'); else h.removeAttribute('data-寝室');
    部屋.style.display = b ? 'none' : ''; 休ませる('窓', b); if (!b && 場) 場.合わせる(); }
  function 映窓を消す() { if (!映窓) return; var w = 映窓; 映窓 = null; clearTimeout(w.針); if (w.描き) w.描き.消す(); w.箱.remove(); }
  function 耳の段(耳, 文) {
    段を替える(耳, '🦻 膝枕で耳かき中（' + (耳 === '右耳' ? '右' : '左') + '）…');
    寝室に出す('耳かき', 耳 === '左耳'); 言う(文); 音の段('耳', 耳 === '左耳');
    段の時計(25000, function () { if (話中か()) return; 言う(ひとつ(言葉に().ささやき)); ささやく(耳 === '左耳'); }, true);
    段の時計(分('耳かき分数', 15) * 60000, function () {
      添.済[耳] = true; var 次 = 耳 === '右耳' ? '左耳' : '右耳';
      if (!添.済[次]) 耳の段(次, 場面(耳 === '右耳' ? '右おわり' : '左おわり')); else 添い寝へ(ひとつ(言葉に().添い寝へ));
    });
  }
  function 添い寝へ(文) {
    段を替える('添い寝', '🌙 添い寝中…');
    寝室に出す('添い寝'); 言う(文); 音の段('息');
    段の時計(40000, function () { if (話中か()) return; 言う(甘(Math.random() < 0.5 ? '寝る' : 'ぬくぬく')); if (Math.random() < .3) ささやく(false); }, true);
    段の時計(45000, function () { if (Math.random() < .4 && Date.now() - キスの前 > 60000 && !話中か() && !添.うとうと) キス(true, function () { 言う(甘('照れ')); }); }, true);
    段の時計(分('添い寝分数', 20) * 60000, 寝息へ);
  }
  function 膝枕へ(文) {
    段を替える('膝枕', '🦵 膝枕中…');
    寝室に出す('膝枕'); 言う(文 === '♡' ? 'おいで。膝、貸してあげる' : 文); 音の段('息');
    段の時計(40000, function () { if (!話中か()) 言う(ひとつ(言葉に().ささやき)); }, true);
    段の時計(分('膝枕分数', 20) * 60000, 寝息へ);
  }
  function 寝息へ() {
    if (!添 || 添.段 === '寝息' || 添.おやすみ) return;
    段を替える('寝息', '💤 すやすや…'); 言う(場面('寝息')); 手ぶらを閉じる(); キスを消す(); うとうと();
    音の段('寝息');
    段の時計(分('寝息分数', 2) * 60000, おやすみ画面);
  }
  // おやすみ画面: 動画も部屋もマイクも止め、音は6秒で消え、15秒で真っ暗。部屋は起きるまで出さない
  function おやすみ画面() {
    if (!添 || 添.おやすみ) return;
    添.段の時計.concat(添.時計).forEach(function (t) { clearTimeout(t); clearInterval(t); }); 添.段の時計 = []; 添.時計 = [];
    var 幕 = 添.おやすみ = 要('button', '秘-おやすみ', 根, ''); 幕.type = 'button';
    要('span', '', 幕, ひとつ(言葉に().ねむり)); 要('small', '', 幕, 'さわると起きるよ');
    幕.onclick = function () { 添い寝を終わる(); 言う(甘('おはよう')); };
    部屋を消す(true); 手ぶらを閉じる(); 手ぶら.札 = null; 手ぶら.場 = null; 音の札 = null; キスを消す(); 映窓を消す(); 帯を消す(); if (添.うとうと) { 添.うとうと.remove(); 添.うとうと = null; } 添.後の映 = null; 吹.hidden = true;
    寝室の音を止める(6, true); try { 道具.声.止める(); } catch (e) { }
    添.時計.push(あとで(15000, function () { 幕.setAttribute('data-真っ暗', ''); }));
  }
  function 添い寝を終わる(すぐ) {
    if (!添) return; var x = 添;
    手ぶらを閉じる(); 手ぶら.札 = null; 手ぶら.場 = null; 音の札 = null;
    x.段の時計.concat(x.時計).forEach(function (t) { clearTimeout(t); clearInterval(t); }); 添 = null; [x.うとうと, x.おやすみ].forEach(function (e) { if (e) e.remove(); });
    if (地) 寝室の音を止める(すぐ === true ? 0 : .4); else if (x.おやすみ) 道具.掲示板.出す(合.BGM戻す, {});
    キスを消す(); 映窓を消す(); 映を消す(); 帯を消す(); 部屋を消す(false); 止める(); if (場) 場.戻す(); 暮らし(4000);
    try { 道具.声.止める(); } catch (e) { }
  }
  // ---------------- 寝室の音（版12。昔の宿の 耳かき・寝息・ささやき と同じ鳴り方）
  //  ・耳かき: 手前6割・奥4割の20秒の音を、0.4秒重ねて途切れずに。左耳は左右を入れ替える　・寝息: 1息ずつ、間をあけて　・ささやき: たまに（愛莉だけ）
  //  ・声の列（道具.声）とは別の道で鳴らすので、マイクを休ませない。話している間・返事の間は耳かきを小さく、寝息は止める
  //  ・愛莉の声の寝息とささやきは セツナの部屋では鳴らさない（セツナは 息の音 だけの すぅ・ふぅ）
  var 音の表 = {}, 地 = null, 音の札 = null, 音なしと言った = false;
  function 息の名() { return セツナか() ? [1, 2, 3].map(function (n) { return ['寝息_すぅ_' + n + '.mp3', '寝息_ふぅ_' + n + '.mp3']; }) : [1, 2, 3].map(function (n) { return ['寝息_声_v3_' + n + '.mp3']; }); }
  function 音の中身(名) {
    if (音の表[名]) return 音の表[名];
    var c = 道具.声.音の場(); if (!c) return Promise.resolve(null);
    var p = 音の表[名] = 品の絵(名).then(function (u) { return u ? 住所の中身(u, 'arraybuffer') : null; })
      .then(function (b) { return b && b.byteLength ? new Promise(function (ok) { c.decodeAudioData(b, ok, function () { ok(null); }); }) : null; }).catch(function () { return null; })
      .then(function (b) { if (!b) delete 音の表[名]; return b; });
    return p;
  }
  // ベッドの札を開いた時に、鳴らしそうな音と動画を先に読む
  function 寝室を温める() {
    if (道具.鍵.見本か()) return;
    ['耳かき_手前.mp3', '耳かき_奥.mp3'].concat([].concat.apply([], 息の名())).forEach(音の中身);
    ['耳かき', '添い寝', '膝枕', 'キス添い寝'].forEach(function (k) { var 口 = 映の口(k); if (口) 道具.動く絵.先に読む(口.鍵, 口.作る); });
  }
  function 音を出すか() { return 蔵.読む('寝室の音', '1') !== '0'; }
  function 音の札を置く() {
    音の札 = 部.ボタン(バー, { 絵: '🔊', 形: '小', 題: '耳かき・寝息の音を消す・出す', 押す: function () { 蔵.書く('寝室の音', 音を出すか() ? '0' : '1'); 音の札を描く(); 音の加減(); } });
    音の札.setAttribute('data-秘-音', ''); 音の札を描く();
  }
  function 音の札を描く() { if (音の札) { 音の札.textContent = 音を出すか() ? '🔊' : '🔇'; 音の札.setAttribute('aria-pressed', 音を出すか() ? 'true' : 'false'); } }
  function 寝室の音を始める() {
    寝室の音を止める(); var c = 道具.声.音の場(); if (!c) return;
    function 弁(v, 先) { var g = c.createGain(); g.gain.value = v; g.connect(先); return g; }
    var 元 = 弁(1, c.destination); 地 = { c: c, 元: 元, 耳: 弁(0, 元), 息: 弁(0, 元), 番: 0, 段: '', 鳴り: [], 針: [] };
    try { var 高1 = c.createBiquadFilter(), 高2 = c.createBiquadFilter(), 見 = c.createAnalyser(); 高1.type = 高2.type = 'highpass'; 高1.frequency.value = 高2.frequency.value = 1100; 見.fftSize = 2048; 元.connect(高1); 高1.connect(高2); 高2.connect(見); 地.見 = 見; 地.見の箱 = new Float32Array(2048); } catch (e) { }
    地.時計 = setInterval(音の加減, 1000); 音の加減();
  }
  // いま鳴らしている音の、声と重なる高い所（1100Hz より上）の強さ。マイクに回りこんだ分を声と取り違えないため
  function 鳴らしている強さ() {
    if (!地 || !地.見) return 0; var a = 地.見の箱; 地.見.getFloatTimeDomainData(a); var 和 = 0; for (var i = 0; i < a.length; i++) 和 += a[i] * a[i]; return Math.sqrt(和 / a.length) * 2.6;
  }
  function 音の加減() {
    if (!地) return; var 話 = 話中か(), 聞 = 手ぶら.開いた && 手ぶら.状態 === '聞く', 出 = 音を出すか() ? 1 : 0; 曲を替える(出 === 1);
    地.元の目 = 出; 地.耳の目 = 話 ? .2 : 聞 ? .45 : 1; 地.息の目 = 話 ? 0 : 地.段 === '寝息' || 聞 ? .6 : .9;
    [[地.元, 地.元の目], [地.耳, 地.耳の目], [地.息, 地.息の目]].forEach(function (x) { if (x[0].目 === x[1]) return; x[0].目 = x[1]; x[0].gain.setTargetAtTime(x[1], 地.c.currentTime, .18); });
    if (地.c.state === 'suspended') 道具.声.音の場();
  }
  // うしろの静かな曲（昔の宿のベッドの曲）は BGM の塊に頼む。終わったら部屋の曲に戻す
  function 曲を替える(出) {
    if (地.曲 === 出) return; 地.曲 = 出; var 今の = 地;
    if (!出) { 道具.掲示板.出す(合.BGM切替, { 止める: true, 秒: .5 }); return; }
    品の絵('耳かきBGM_1.mp3').then(function (u) { if (u && !道具.鍵.見本か() && 地 === 今の && 地.曲) 道具.掲示板.出す(合.BGM切替, { 曲: u, 音量: .12, 秒: 2, くりかえす: true }); });
  }
  // 1つ鳴らす → 長さ（秒）。端はやわらかく（ふち 秒）
  function 一音(b, 先, ふち, 逆) {
    var c = 地.c, s = c.createBufferSource(), g = c.createGain(), t = c.currentTime + .02, L = b.duration; s.buffer = b; s.connect(g);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + ふち); g.gain.setValueAtTime(1, Math.max(t + ふち, t + L - ふち)); g.gain.linearRampToValueAtTime(0, t + L);
    if (逆 && b.numberOfChannels > 1) { var 分け = c.createChannelSplitter(2), 合わせ = c.createChannelMerger(2); g.connect(分け); 分け.connect(合わせ, 0, 1); 分け.connect(合わせ, 1, 0); 合わせ.connect(先); } else g.connect(先);
    var q = { s: s, g: g }, 場所 = 地; 地.鳴り.push(q); s.onended = function () { 場所.鳴り = 場所.鳴り.filter(function (x) { return x !== q; }); }; s.start(t); return L;
  }
  function 音の針(秒, f) { var 番 = 地.番; 地.針.push(setTimeout(function () { if (地 && 地.番 === 番) f(); }, Math.max(0, 秒 * 1000))); }
  function 音を黙らせる(秒) { 地.番++; 地.針.forEach(clearTimeout); 地.針 = []; 地.鳴り.forEach(function (q) { var t = 地.c.currentTime; try { q.g.gain.cancelScheduledValues(t); q.g.gain.setTargetAtTime(0, t, 秒 / 3); q.s.stop(t + 秒 + .1); } catch (e) { } }); }
  function 音の段(段, 左) {
    if (!地) return; 音を黙らせる(.5); 地.段 = 段; 音の加減(); var 番 = 地.番, 今の = 地;
    function まだ() { return 地 === 今の && 地.番 === 番; }
    function 届かない() { if (!まだ()) return; if (!音なしと言った && !道具.鍵.見本か()) { 音なしと言った = true; 道具.知らせ.出す('🔇 音がまだ届かないよ。電波を見てみてね（自動でもう一度読むよ）'); } 音の針(15, 段 === '耳' ? 耳の輪 : 息の輪); }
    function 耳の輪() {
      音の中身(Math.random() < .6 ? '耳かき_手前.mp3' : '耳かき_奥.mp3').then(function (b) { if (!まだ()) return; if (!b) return 届かない(); 音の針(一音(b, 地.耳, .4, 左) - .4, 耳の輪); });
    }
    function 息の輪() {
      var 名 = ひとつ(息の名());
      Promise.all(名.map(音の中身)).then(function (bs) {
        if (!まだ()) return; if (!bs[0]) return 届かない(); var 長 = 0;
        bs.forEach(function (b, i) { if (!b) return; if (!i) 長 = 一音(b, 地.息, .06); else { var 後 = 長 + .15; 音の針(後, function () { 一音(b, 地.息, .06); }); 長 = 後 + b.duration; } });
        音の針(長 + (.6 + Math.random() * .6) * (段 === '寝息' ? 1.4 : 1), 息の輪);
      });
    }
    if (段 === '耳') 耳の輪(); else 息の輪();
  }
  function ささやく(左) {
    if (!地 || セツナか() || 話中か()) return; var 番 = 地.番;
    音の中身(左 ? 'ささやき_左.mp3' : 'ささやき.mp3').then(function (b) { if (b && 地 && 地.番 === 番 && !話中か()) 一音(b, 地.息, .05); });
  }
  // 秒 かけて消す。寝たまま なら曲も止めたまま（起きた時に戻す）
  function 寝室の音を止める(秒, 寝たまま) {
    if (!地) return; var x = 地, 長 = 秒 == null ? .4 : 秒; 音を黙らせる(長); clearInterval(x.時計); 地 = null;
    if (寝たまま) 道具.掲示板.出す(合.BGM切替, { 止める: true, 秒: 長 }); else 道具.掲示板.出す(合.BGM戻す, {});
    if (!長) try { x.元.gain.cancelScheduledValues(0); x.元.gain.value = 0; } catch (e) { }
    setTimeout(function () { try { x.元.disconnect(); } catch (e) { } }, 長 * 1000 + 500);
  }

  // ---------------- 愛莉の暮らし（版3 12-18 ケンジ「モーションいけるようにしたい。自由に動いてくれてると嬉しい」）
  //  ・姿は 動く絵（宿の家の 絵/動く服 から）。着せ替え（合図「着替えた」の愛莉）に動く服があればその服、無ければ星空ドレス。
  //  ・ときどき 歩く（家具の足もとはよける）・座る・話す。歩くのは CSS の transition（1区切りに1回）で、毎フレームの JS はない。
  //    次の行いは setTimeout だけ。閉じている・隠れている・添い寝やダンス中・ゲージ中は動かない（版6: 軽くする でも歩く。歩きは1区切りに1回の transition で軽いので）。
  //  ・場所は 2D でも 3D でも 割合 (x 横, y 奥0→手前1)。2D は 下% = 30 - y×24（奥ほど小さく）、3D は 立体の部屋の床の割合。
  var 星空 = 道具.動く絵.組('愛莉', '星空ドレス');
  var 愛 = { 服: 蔵.読む('愛莉の服', null), ポ: '', 描き: null, x: .38, y: .5, 大: 1, 板: null, 時計: 0, 歩き: null, 歩き時計: 0, 調整: false };
  function 愛の大きさを読む() { var v = +蔵.共に読む('大きさ/子/愛莉', 1); return v > 0.2 && v < 5 ? v : 1; }
  var セツナ組 = 道具.動く絵.組('セツナ');
  function 服の組() { if (セツナか()) { var 止 = 道具.動く絵.着た絵('セツナ'); return 止 ? { 立つ: { 絵: 止 } } : セツナ組; } var p = 愛.服 && 愛.服.ポーズ; if (p && Object.keys(p).some(function (k) { return p[k] && p[k].動く; })) return p; return 星空; }
  function 出せる(ポ) { var g = 服の組(); return !!(g[ポ] && g[ポ].動く); }
  function 姿(ポ) {
    if (!姿箱) return;
    if (!出せる(ポ)) ポ = '立つ';
    if (愛.ポ === ポ && 愛.描き) return;
    愛.ポ = ポ; 愛莉.setAttribute('data-ポーズ', ポ);
    var g = 服の組(), q = g[ポ] || g['立つ'] || {}, 層 = 要('div', '秘-姿層', 姿箱), 描 = null, 前の = 愛.描き; 層.setAttribute('data-ポ', ポ);
    描 = 道具.動く絵.出す(層, { 鍵: q.動く, 布: (場 || 開き && 蔵.読む('立体', '1') === '1') && !(document.documentElement.hasAttribute('data-軽く')) && '全', 速い: ポ === '歩く' || ポ === '話す', 静止画: q.絵 || (!セツナか() && 愛.服 && 愛.服.絵) || '絵/C_愛莉.webp', 前: 前の, 出たら: function () { if (愛.層 === 層) 足もと(); } });
    // 層ごと消す（動きごとに背丈の割合がちがうので、絵を層に包む）
    愛.層 = 層; 愛.描き = { 止める: 描.止める, 出たか: 描.出たか, 休む: 描.休む, 消す: function () { 描.消す(); 層.remove(); } }; if (Object.keys(休みのわけ).length) 描.休む(true);
    if (!前の || !q.動く || 描.出たか() || document.documentElement.hasAttribute('data-軽く')) 足もと();
  }
  // 足もと: 床に着ける。寝る時に着いた所がベッドなら布団の上、踊る時はステージの上に載せる
  var 寝台 = null; // 台（bed・stage）に載っている間 {印, x, y（載る前にいた所）}
  var 影の幅 = { 寝る: 250, 座る: 130 };
  function 足もと() {
    if (!場 || !愛.板) return;
    var 載 = 寝台 && (寝台.印 !== 'bed' || 愛.ポ === '寝る') && 箱たち[寝台.印] ? 立体の並び[寝台.印].台 : null, k = 載 ? +具の大[寝台.印] || 1 : 1, st = 愛.板.style;
    st.setProperty('--立-z', 載 ? 載[0] * k + 'px' : '0px'); st.setProperty('--立-前', 載 ? 載[1] * k + 'px' : '0px'); // 台の上は、部屋の本当の高さで載せる（回しても傾けてもずれない）
    場.姿勢(愛.板, { 影: 影の幅[愛.ポ] || 0 }); if (愛.板.影) 愛.板.影.style.visibility = 載 ? 'hidden' : '';
  }
  function 台の板(印) { return 場 && 箱たち[印] && 立体の並び[印].台 ? 箱たち[印] : null; }
  function ベッドの板() { return 台の板('bed'); }
  function 台に載る(印) { if (!台の板(印)) return false; var q = 立体の並び[印]; 寝台 = { 印: 印, x: 愛.x, y: 愛.y }; 愛.x = q.x; 愛.y = q.y; 置き直す(0); 足もと(); return true; }
  道具.掲示板.聞く(合.着替えた, function (d) {
    if (d && d.子 === 'セツナ' && 開き && セツナか()) { var 前ポ = 愛.ポ || '立つ'; 愛.ポ = ''; 姿(前ポ); return; }
    if (!d || d.子 !== '愛莉') return;
    愛.服 = d.絵 ? { 絵: d.絵, 動く: d.動く || null, ポーズ: d.ポーズ || null } : null; 蔵.書く('愛莉の服', 愛.服);
    if (開き && !セツナか()) { var ポ = 愛.ポ || '立つ'; 愛.ポ = ''; 姿(ポ); }
  });
  function 底(y) { return 30 - y * 24; }
  // 家具の足もと（割合）。2D は 具表 の 下% から、3D は 立体の並び から。描いた部屋（絵に家具がある）の 2D は よけない
  // 版18（12-23 けんじ「みんなキャラがさ、家具に若干干渉しやすい」）: 3D では、絵がいつも見る人のほうを向くので どの向きから見ても服のはしが家具に入らないように、絵の幅の半分だけ離れる（みんなの部屋と同じ考え）。
  //   倍 = どうしても道がない時に 少しゆるめる
  var 体の幅 = {};
  function 体の半() { var e = 愛.層 && (愛.層.querySelector('.動-絵') || セツナか() && 愛.層.querySelector('.動-静止')), 名 = (セツナか() ? 'セツナ' : '愛莉'); if (e && (愛.ポ === '立つ' || 愛.ポ === '歩く') && e.offsetWidth > 20) 体の幅[名] = e.offsetWidth / 2; return Math.min(110, (体の幅[名] || 60) * (愛.大 || 1) + 5); }
  function 塞ぎ(倍) {
    var r = [], 半 = 場 ? 体の半() * (倍 || 1) : 0;
    if (場) {
      Object.keys(箱たち).forEach(function (印) {
        var q = 立体の並び[印], k = +具の大[印] || 1, 横 = q.回 ? q.奥 : q.幅, 縦 = q.回 ? q.幅 : q.奥; // 部屋の中の足もとの四角（子の幅の分だけ広げる）
        r.push([q.x - (横 * k / 2 + 半) / 部屋の幅, q.y - (縦 * k / 2 + 半) / 部屋の奥, q.x + (横 * k / 2 + 半) / 部屋の幅, q.y + (縦 * k / 2 + 半) / 部屋の奥]);
      });
      立ち灯の所.forEach(function (q) { r.push([q[0] - .05, q[1] - .06, q[0] + .05, q[1] + .06]); });
    } else if (部屋.hasAttribute('data-描いた部屋')) {
      // 絵に描いてあるベッド（寝床の押し場）の前だけを歩く
      if (寝床 && !寝床.hidden && 部屋.clientHeight) {
        var H = 部屋.clientHeight, W = 部屋.clientWidth || 1, l = parseFloat(寝床.style.left) || 0, t = parseFloat(寝床.style.top) || 0, w = parseFloat(寝床.style.width) || 0, h = parseFloat(寝床.style.height) || 0;
        r.push([l / W, (30 - 100 * (1 - t / H)) / 24, (l + w) / W, (30 - 100 * (1 - (t + h) / H)) / 24 + .03]);
      }
    } else {
      具表.forEach(function (f) {
        if (f[4] > 30) return; var k = 具の大[f[0]] || 1, hw = (f[0] === 'bed' ? .13 : .05) * k, y = (30 - f[4]) / 24;
        r.push([f[3] / 100 - hw, y - .12 * k, f[3] / 100 + hw, y + .04]);
      });
    }
    return r;
  }
  function 床の範囲() { return 場 ? [.1, .3, .9, .88] : [.14, .08, .86, 1]; }
  function 塞がり(x, y, r) { for (var i = 0; i < r.length; i++) if (x >= r[i][0] && x <= r[i][2] && y >= r[i][1] && y <= r[i][3]) return true; return false; }
  function 通れる(a, b, r) { var n = Math.max(2, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / .02)); for (var i = 1; i <= n; i++) if (塞がり(a.x + (b.x - a.x) * i / n, a.y + (b.y - a.y) * i / n, r)) return false; return true; }
  function 空きへ(x, y) {
    var r = 塞ぎ(), f = 床の範囲(); x = Math.min(f[2], Math.max(f[0], x)); y = Math.min(f[3], Math.max(f[1], y));
    if (!塞がり(x, y, r)) return { x: x, y: y };
    for (var d = .03; d < .6; d += .03) for (var a = 0; a < 8; a++) { var px = x + Math.cos(a * Math.PI / 4) * d, py = y + Math.sin(a * Math.PI / 4) * d; if (px >= f[0] && px <= f[2] && py >= f[1] && py <= f[3] && !塞がり(px, py, r)) return { x: px, y: py }; }
    return { x: x, y: y };
  }
  // 行く道: まっすぐ通れる所を10回まで探す。だめなら 角を1つ曲がる道（横→奥 か 奥→横）。それもだめなら歩かない
  //   版6: 目（行き先）を渡すと、そこへの道（家具の前まで歩いてから座る・寝る）
  function 道を決める(目) {
    if (!場) return 道をさがす(目, 1); var 路 = null; [1, .8, .62, .45].some(function (倍) { 路 = 道をさがす(目, 倍); return !!路; }); return 路;
  }
  function 道をさがす(目, 倍) {
    var r = 塞ぎ(倍), f = 床の範囲(), 今 = { x: 愛.x, y: 愛.y };
    for (var t = 0; t < (目 ? 1 : 10); t++) {
      var g = 目 || { x: f[0] + Math.random() * (f[2] - f[0]), y: f[1] + Math.random() * (f[3] - f[1]) };
      if (目 && Math.hypot(g.x - 今.x, g.y - 今.y) < .03) return [];
      if (塞がり(g.x, g.y, r) || Math.hypot(g.x - 今.x, g.y - 今.y) < .12) continue;
      if (通れる(今, g, r)) return [g];
      var 角 = [{ x: g.x, y: 今.y }, { x: 今.x, y: g.y }];
      for (var j = 0; j < 2; j++) if (!塞がり(角[j].x, 角[j].y, r) && 通れる(今, 角[j], r) && 通れる(角[j], g, r)) return [角[j], g];
    }
    return null;
  }
  // 家具の前（割合）。3D は 立体の並び、2D は 具表 から。絵に描いた部屋の 2D はベッドだけ（寝床の押し場の前）
  function 家具の前(印) {
    var k = 具の大[印] || 1;
    if (場) { var q = 立体の並び[印 === 'sweets' || 印 === 'cocoa' ? '低机' : 印]; if (!q || !q.奥) return null; return q.回 ? 空きへ(q.x + (q.奥 * k / 2 + 体の半() + 8) / 部屋の幅, q.y) : 空きへ(q.x, q.y + (q.奥 * k / 2 + 体の半() + 8) / 部屋の奥); }
    if (部屋.hasAttribute('data-描いた部屋')) { if (印 !== 'bed' || !寝床 || 寝床.hidden) return null; var b = 塞ぎ()[0]; return b ? 空きへ((b[0] + b[2]) / 2, b[3] + .03) : null; }
    var f = 具表.filter(function (x) { return x[0] === 印; })[0]; if (!f || f[4] > 30) return null;
    return 空きへ(f[3] / 100, (30 - f[4]) / 24 + .06 * k);
  }
  // 家具まで歩いて、着いたらそのしぐさ（座る・寝る）。道がなければその場で
  function 家具へ行って(印, ポ, ms) {
    var 目 = 家具の前(印), 路 = 目 ? 道を決める(目) : null;
    function 着いた() {
      愛莉.removeAttribute('data-向き');
      if (印 === 'bed' && ポ === '寝る' || 印 === 'seat' && ポ === '座る') 台に載る(印); // ソファは みんなの部屋と同じように、座面に座る
      姿(ポ); 足もと(); 暮らし(ms);
    }
    if (路 && 路.length) 歩く(路, 着いた); else 着いた();
  }
  function 今の場所() {
    if (場 && 愛.板) return 場.板の今(愛.板);
    var m = 愛.歩き; if (!m) return { x: 愛.x, y: 愛.y };
    var u = Math.min(1, (Date.now() - m.t0) / m.ms); return { x: m.x0 + (m.x1 - m.x0) * u, y: m.y0 + (m.y1 - m.y0) * u };
  }
  function 置き直す(秒) {
    if (!愛莉) return;
    if (場 && 愛.板) { 場.動かす(愛.板, 愛.x, 愛.y, 秒); if (秒 > 0) 刻みを起こす(); return; }
    var s = 愛莉.style, b = 底(愛.y), k = (1 + (.5 - 愛.y) * -.25) * 愛.大, 軽 = document.documentElement.hasAttribute('data-軽く');
    s.transition = 秒 > 0 ? ['left', 'bottom', 'transform'].map(function (n) { return n + ' ' + 秒.toFixed(2) + 's linear'; }).join(',') : 'none';
    s.left = (愛.x * 100).toFixed(2) + '%'; s.bottom = b.toFixed(2) + '%'; s.zIndex = String(Math.round(100 - b));
    s.transform = 'translateX(-50%) scale(' + k.toFixed(3) + ')';
  }
  // 止める: 歩いている途中なら、今いる所で止める（transition の途中は計算で出す）
  function 止める() {
    clearTimeout(愛.歩き時計); 愛.歩き時計 = 0;
    if (愛.歩き || (場 && 愛.板 && 愛.板.動き)) { var p = 今の場所(); 愛.x = p.x; 愛.y = p.y; 愛.歩き = null; 置き直す(0); }
    if (愛.ポ === '歩く') 姿('立つ');
    ベッドを出る();
  }
  // ベッドの上から、寝る前に立っていた所へ
  function ベッドを出る() { if (!寝台) return; 愛.x = 寝台.x; 愛.y = 寝台.y; 寝台 = null; if (愛.ポ !== '立つ') 姿('立つ'); 足もと(); 置き直す(0); }
  function 歩く(路, 次, 倍) {
    var i = 0;
    (function 一つ() {
      if (i >= 路.length || !開き) { 愛.歩き = null; 次(); return; }
      var g = 路[i++], 今 = { x: 愛.x, y: 愛.y }, dx = g.x - 今.x, dy = g.y - 今.y;
      var 秒 = 場 ? Math.hypot(dx * 部屋の幅, dy * 部屋の奥) / 85 : Math.hypot(dx, dy * .5) / .075;
      秒 = Math.max(.4, 秒 / (倍 || 1));
      // 向き: 画面の上で左へ行くなら 裏返す（3D は回した角度で画面の左右を出す）
      var 画面dx = dx; if (場) { var a = 場.見方().角 * Math.PI / 180; 画面dx = dx * 部屋の幅 * Math.cos(a) - dy * 部屋の奥 * Math.sin(a); }
      if (画面dx < 0) 愛莉.setAttribute('data-向き', '逆'); else 愛莉.removeAttribute('data-向き');
      姿('歩く');
      愛.歩き = { x0: 今.x, y0: 今.y, x1: g.x, y1: g.y, t0: Date.now(), ms: 秒 * 1000 };
      愛.x = g.x; 愛.y = g.y; 置き直す(秒);
      愛.歩き時計 = setTimeout(一つ, 秒 * 1000 + 30);
    })();
  }
  function 休むか() { return !開き || !!休みのわけ['眠'] || document.hidden || !!添 || !!映箱 || !!踊り || 愛.調整 || !!札 || !!寝室の窓 || !!キス箱 || !面['部屋'] || 面['部屋'].hidden; }
  function 暮らし(ms) { clearTimeout(愛.時計); 愛.時計 = setTimeout(暮らしの一歩, ms == null ? 6000 + Math.random() * 9000 : ms); }
  function 暮らしの一歩() {
    愛.時計 = 0;
    if (休むか()) { 暮らし(12000); return; }
    if (愛.ポ && 愛.ポ !== '立つ') { if (寝台) ベッドを出る(); else 姿('立つ'); 暮らし(); return; }
    if (Math.random() < .09 && !静 && Date.now() - キスの前 > 150000) { キスしに来る(); return; }
    var 案 = [];
    if (出せる('歩く') && !静) 案.push('歩く', '歩く', '歩く');
    if (出せる('座る') && !静) 案.push('座る', '座る');
    if (出せる('寝る') && !静) 案.push('寝る');
    if (出せる('話す')) 案.push('話す');
    var ポ = 案[Math.floor(Math.random() * 案.length)] || '';
    if (ポ === '歩く') { var 路 = 道を決める(); if (路) { 歩く(路, function () { 姿('立つ'); 暮らし(2000 + Math.random() * 5000); }); return; } }
    // 版6: 座る・寝るは 家具まで歩いてから（ソファ・ココア・パフェの席で座る、ベッドで寝る）
    if (ポ === '座る') { 家具へ行って(['seat', 'seat', 'cocoa', 'sweets'][Math.floor(Math.random() * 4)], '座る', 8000 + Math.random() * 7000); return; }
    if (ポ === '寝る') { 家具へ行って('bed', '寝る', 10000 + Math.random() * 8000); return; }
    if (ポ === '話す') { 話させる(ひとつ(言葉に().ひとこと)); return; }
    暮らし();
  }
  function 話させる(文) { 止める(); 姿('話す'); 言う(文); 暮らし(3600); }
  // ---------------- 大きさゲージ（版3: 長押し）。愛莉は宿じゅう同じ「大きさ/子/愛莉」（広間の愛莉も同じ大きさ）、家具はこの部屋の品ごと
  var 具の大 = 蔵.読む('具の大きさ', {}) || {};
  function 具の大きさ(b) {
    var k = +具の大[b.getAttribute('data-秘具')] || 1; b.style.setProperty('--具-大', String(k));
    if (!場) return; var 印 = b.getAttribute('data-秘具'), q = 立体の並び[印], 箱 = 箱たち[印], 板 = b.closest('.立-板');
    if (!箱) { if (板) 場.大きさ(板, k); return; }
    箱.style.scale = k === 1 ? '' : k + ' ' + k + ' ' + k; if (板) { 場.動かす(板, q.x + (q.札[0] * k / 部屋の幅), q.y + q.札[1] * k / 部屋の奥, 0); 板.style.setProperty('--立-z', q.札[2] * k + 'px'); }
    if (寝台 && 寝台.印 === 印) 足もと();
  }
  function 調整の印(el, 入) { if (入) el.setAttribute('data-調整', ''); else el.removeAttribute('data-調整'); }
  function 具のゲージ(b, f) {
    ゲージが出た = performance.now();
    調整の印(b, true);
    部.大きさゲージ({ 名: f[2], 値: +具の大[f[0]] || 1, 最小: .4, 最大: 2.5,
      変わる: function (v, 終) { 具の大[f[0]] = v; 具の大きさ(b); if (終) 蔵.書く('具の大きさ', 具の大); },
      閉じた: function () { 調整の印(b, false); 蔵.書く('具の大きさ', 具の大); } });
  }
  function 愛莉のゲージ() {
    止める(); 愛.調整 = true; 調整の印(愛莉, true);
    部.大きさゲージ({ 名: '愛莉（部屋の中の姿と動きぜんぶ）', 値: 愛.大, 最小: .5, 最大: 2,
      変わる: function (v, 終) { 愛.大 = v; if (場 && 愛.板) 場.大きさ(愛.板, v); else 置き直す(0); if (終) 蔵.共に書く('大きさ/子/愛莉', v); },
      閉じた: function (v) { 蔵.共に書く('大きさ/子/愛莉', v); 愛.調整 = false; 調整の印(愛莉, false); 暮らし(3000); } });
  }

  // ---------------- ❤️ 愛莉と…（ふたりの思い出の動画。v243 の 愛莉と…❤️）
  var 動 = { 一覧: null, 再生: null };
  function 動画を描く() {
    var 箱 = 面['愛莉と…']; 箱.textContent = '';
    if (セツナか()) { 部.見出し(箱, '❤️ セツナと…'); 部.空(箱, 'セツナとの思い出は、これから一緒に増やそうね'); return; }
    部.見出し(箱, '❤️ 愛莉と…');
    var 様 = 部.様子(箱, ''), 列 = 部.一覧(箱);
    動.箱 = 要('div', '秘-再生の場', 箱);
    function 並べる() {
      列.textContent = '';
      if (!動.一覧 || !動.一覧.length) { 部.空(列, 動.一覧 ? 'まだ動画がないよ' : '読んでいるよ…'); return; }
      動.一覧.forEach(function (v, i) {
        var r = 要('div', '秘-動', 列); r.setAttribute('data-動', v.id);
        部.ボタン(r, { 絵: '▶', 形: '小', 題: '見る', 押す: function () { 再生する(v); } }).setAttribute('data-動見る', '');
        var 入 = 要('input', '秘-動の題', r); 入.value = v.題; 入.maxLength = 80; 入.setAttribute('aria-label', '動画の題');
        入.onchange = function () { 題をしまう(v, 入); };
        部.ボタン(r, { 絵: '↑', 形: '小', 押す: function () { 並びを変える(i, -1); } }).disabled = i === 0;
        部.ボタン(r, { 絵: '↓', 形: '小', 押す: function () { 並びを変える(i, 1); } }).disabled = i === 動.一覧.length - 1;
      });
    }
    動.並べる = 並べる;
    if (!動.一覧) 動.一覧 = 蔵.読む(棚() + '動画の一覧', null);
    並べる();
    道具.口.呼ぶ(道.秘密の動画の一覧, {}).then(function (r) {
      var a = r && Array.isArray(r.動画) ? r.動画 : null;
      if (!a) { 様.textContent = r && r.わけ || '読めなかったよ'; return; }
      動.一覧 = a.filter(function (x) { return x && x.id; }).map(function (x) { return { id: String(x.id), 題: String(x.題 || '（名前なし）').slice(0, 80), 大きさ: +x.大きさ || 0, mime: String(x.mime || '') }; });
      蔵.書く(棚() + '動画の一覧', 動.一覧); 様.textContent = ''; 並べる();
    }, function (e) { 様.textContent = '読めなかったよ（' + String(e && e.message || e).slice(0, 40) + '）'; });
  }
  function 題をしまう(v, 入) {
    var 新 = String(入.value || '').replace(/\s+/g, ' ').trim().slice(0, 80), 前 = v.題;
    if (!新 || 新 === 前) { 入.value = 前; return; }
    v.題 = 新;
    道具.口.呼ぶ(道.秘密の動画の題, { id: v.id, 題: 新 }).then(function (r) {
      if (!r || !r.済) throw r; if (r.題) v.題 = String(r.題); 蔵.書く(棚() + '動画の一覧', 動.一覧);
    }).catch(function () { v.題 = 前; 入.value = 前; 道具.知らせ.出す('題をしまえなかったよ'); });
  }
  function 並びを変える(i, d) {
    var a = 動.一覧, j = i + d; if (!a || j < 0 || j >= a.length) return;
    var 前 = a.slice(), t = a[i]; a[i] = a[j]; a[j] = t; 動.並べる();
    道具.口.呼ぶ(道.秘密の動画の並び, { 並び: a.map(function (v) { return v.id; }) }).then(function (r) {
      if (!r || !r.済) throw r; 蔵.書く(棚() + '動画の一覧', a);
    }).catch(function () { 動.一覧 = 前; 動.並べる(); 道具.知らせ.出す('並びをしまえなかったよ'); });
  }
  // 動画の1切れを読む: {id, 始め, 長さ} → {b64, mime, 全体}。版10（12-22 ケンジ「動画の読み込みの速さ」）: 切れを順番に待たずに4本ずつ同時に読み、
  //   はじめの切れが届いたらすぐ見られる（絵の倉 の 流して見る）。全部読めたら端末にしまうので、次からはすぐ
  function 動画の切れ(v) {
    return function (始め, 長さ) {
      return 道具.口.呼ぶ(道.秘密の動画を読む, { id: v.id, 始め: 始め, 長さ: 長さ }, { ms: 90000 }).then(function (r) {
        if (!r || r.無 || r.隠す || typeof r.b64 !== 'string') throw new Error(r && r.わけ || '読めなかった');
        var s = atob(r.b64), u = new Uint8Array(s.length); for (var k = 0; k < s.length; k++) u[k] = s.charCodeAt(k);
        return { u: u, 全体: +r.全体 || v.大きさ || 0, 型: r.mime || v.mime || 'video/mp4' };
      });
    };
  }
  function 再生する(v) {
    再生を閉じる();
    var 場 = 要('div', '秘-再生', 動.箱), 頭 = 部.帯(場); 要('b', '', 頭, v.題);
    部.ボタン(頭, { 絵: '✕', 形: '小', 題: '閉じる', 押す: 再生を閉じる });
    var 様 = 部.様子(場, '読んでいるよ…'), 番 = {}; 動.再生 = 番; 番.場 = 場;
    var vd = 要('video', '秘-動画', 場), 出た = false; vd.controls = true; vd.playsInline = true; vd.setAttribute('playsinline', ''); vd.style.display = 'none';
    番.やめる = 道具.絵.流して見る(vd, 棚() + '秘密/動画/' + v.id, { 読む: 動画の切れ(v), 型: v.mime || 'video/mp4', 大きさ: v.大きさ, 上: 400 * 1048576,
      進み: function (p) { if (動.再生 === 番 && !出た) 様.textContent = '読んでいるよ… ' + Math.round(p * 100) + '%'; },
      出た: function () { 出た = true; 様.textContent = ''; }, 誤り: function (e) { if (動.再生 === 番) 様.textContent = '読めなかったよ（' + String(e && e.message || e).slice(0, 40) + '）'; } });
    vd.addEventListener('loadedmetadata', function () { vd.style.display = ''; });
  }
  function 再生を閉じる() { var 番 = 動.再生; 動.再生 = null; if (番 && 番.場) { if (番.やめる) 番.やめる(); 番.場.remove(); } }

  // ---------------- 🎁 夢日記の宝箱（個室/宝箱 → {日記:[{日, 文}]}）
  function 宝箱を描く() {
    var 箱 = 面['宝箱']; 箱.textContent = ''; 部.見出し(箱, '🎁 夢日記の宝箱');
    部.読みこみ(箱, function () { return 道具.口.呼ぶ(道.宝箱, {}); }, function (中, r) {
      var a = (r && Array.isArray(r.日記) ? r.日記 : []).filter(function (x) { return x && /^\d{4}-\d\d-\d\d$/.test(String(x.日)) && x.文; })
        .sort(function (x, y) { return x.日 < y.日 ? 1 : -1; });
      if (!a.length) { 部.空(中, r && r.わけ || 'まだ、しまってある夢がないみたい'); return; }
      a.forEach(function (x) { 部.カード(中, { 題: String(x.日), 文: String(x.文).slice(0, 4000) }); });
    }).読む();
  }

  // ---------------- ♡ 気持ち（好感度の塊が1か所で持つ。愛莉もセツナも同じ形）
  function 気持ちの札を読む() { 道具.好感度.札に描く(気持ち札, 主); }
  function 気持ちを描く() { var 箱 = 面['気持ち']; 箱.textContent = ''; 道具.好感度.描く(箱, 主); }
});
