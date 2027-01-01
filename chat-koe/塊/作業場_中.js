// 版25（12-28 頼まれた事: 何でも作れる1つのワークスペースに）: 一覧は まとまりの札（塊/作業場の入口.js）。所の名 組/<鍵>。品の ‹ は 開いた所へ
// 版23（12-28 頼まれた事: 作る品も作業場の中にまとめる）: 「いっしょに作る」の組に 作る品そのものが並ぶ（＋ の先の札は無くした）。下に 続きから
// 版14（12-25）: 1通を2万字に収める（途中の口で後ろ＝頼みの言葉が切れていた）。書いている途中でも、できた案・できたふせんから出す
// 版13（12-25）: 3案くらべ。1つの頼みに 向きのちがう3つを1通でもらって、押すたびに その場で入れかえる
// 版22（12-26 けんじ「一緒に作る画面、エディタに入れちゃって」）: 一覧に「いっしょに作る」の組（紙・表・スライド・note）。押すと 同じ窓の 紙の部屋へ（塊/いっしょに書く_中.js）。外枠・案の札・顔の列は 塊/編集の枠.js へ、↶ の列は 塊/作業場の案.js へ出して、紙と同じ物を使う
// 版21（12-25 けんじ「漫画の編集を吹き出し もたせたら嬉しいな！」）: 漫画に吹き出しを足せる（形を選ぶ → 空いた所に入る → そのまま書く → 指で動かす・つまみで大きさ・しっぽは人へ）。形は コマ.足し（描くのは 塊/四コマ.js、操作は 塊/漫画の編集.js、倉の型は yado-hasshin.js）
// 版20（12-25 けんじ「作業場と発信を行き来する 作りがあんまり良くないんだ」「中身はいっそう 発信の中で完結させよう」）: この画面を2か所に差しこむ形に。サイト・名刺は 作業場、Xの1本（文・漫画・画像）は 📣 発信の窓の中（塊/発信.js が 編集を差しこむ で呼ぶ・役 '漫'）。写しは作らず、直しは両方に効く。行き来の合図と、戻り先を覚える仕組みは無くした
// 版19（12-25 けんじ「3案出なかったし、もう1回お願いしたらもう戻せないよって言われちゃった」）: 直した所ごとに 元・何回目の案・自分で直した形を全部残す（塊/作業場の案.js）。案は 頼んだ時の形の上で読む。足りない案は宿が頼み直す
// 版18（12-25 けんじ「作業場のツイートを編集するところ、プラス ボタンで画像入れられるようにしたい！」）: Xの下書きにも ＋ で画像。漫画と合わせて4枚まで、並べかえ・外す。中身は 塊/漫画の編集.js の 写、しまうのは 発信.js と 門の yado-hasshin.js
// 版17（12-25 けんじ）: 下の段を2段に（上 = 手で直す道具、下 = 頼む言葉と だれに）。3案はいつもの形（🎲 は無し。1つに決まる頼みは1つ）。漫画の吹き出しの種類を絵で選ぶ
// 版16（12-25 けんじ「1つ前に戻る手段がないんだ」）: ‹ は来た所へ（発信の「直す」からなら発信へ）。場所 を持って、木の枠の ‹・払う戻る とも同じ道
// 版15（12-25 けんじ、通話）: 🎨／✍ と ⇄ を無くした（話 = いつも '両'。前のふせんと頼みの デ・内 はそのまま動く）。文は もう一度押すと チャットと同じ欄で書く（改行は改行、決めるのは送信ボタン）。書いている間もパレット。∨ は同じ所に出したまま。直した所の印と 📍。長押しで まとめて選ぶ⇔全部はずす。下のすきまを無くした
// 版12（12-25 けんじ「あとふせんってまとめて送るみたいな感じ？」）: まとめて頼むと、本当に1通で届く（返事は1枚ずつ入る）
// 版11（12-25 けんじ「プラスのとこには画像や動画を入れるボタン。押して画像を選ぶと、ページにおける。AIちゃん経由せずね」「サイズぐらいは自分で変えて」）: ＋ で画像を置く・角を引いて大きさ（塊/作業場の絵.js）
// 版10（12-25 けんじ「Xの漫画あるじゃん？　そこも開けるようにしたいね」）: Xの下書き1本を 同じ外枠で開く（塊/作業場の漫画.js）。漫か() の分かれ道だけ この中に置く
// 版6（12-25 けんじ「右上の４つのメニューを下に、入力欄はチャットと同じデザイン、配置」「入力欄は一個、送信先を打ち分けるスタイルで」）: 上は品の名と項目の札の1段だけ。道具は下の1段。欄はチャットと同じ部品（塊/入力欄.js）。
//   送るボタンの顔が送り先。文をもう一度押すと 自分で書く形（送るボタンは ✓）。✏ の間は、選んだ文が欄に入り、打つそばからページが変わる
// 版5（12-25 けんじ「他の直しと同じで、その場でやって貰えたら嬉しい」「動いてる間に他のとこ見れるし」「ページの中身全て読んでる？毎回？」）: 手紙は ページの地図＋押した所の塊（HTML・CSS・動き）だけ。足りない所は席が名前で取りよせる（《見せて: 名》を宿が足して送り直す）。
//   動きの直しは、見えない所で1回さわってみてから入れる。止まったら わけを付けて1回だけ直してもらう。作りきれない大きな頼みは 帳に「預かり」で残す。できた印は、見ている所をじゃませず、押すとその場所へ
// 版4（12-25 けんじ「文言を直接かきかえたり、ブロック？を消せるように」「中のサイトの幅ももうちょい大きく」「極力開くのや変更を早く」「複数の塊を選べるとか」「プレビューモード」）:
//   直しは 開いたままのページに その場で当てる（塊/作業場の当て方.js）。↶ ↷ と 変えた順の一覧。文は もう一度押すと直に打てる。塊を 消す・複製・上下。同じ形をまとめて。▶ で完成した形だけ
// 版3（12-25 けんじ「パソコンから繋がらない」）: まず門の写しで すぐ出して、裏で新しい形を聞く。新しい形が聞けない時は 門の写しで開く。読めない時は わけに 道・秒・何を を小さく添える
// 作業場の画面（版2）2026-12-25 セツナ。塊/作業場.js が、窓を初めて開いた時に読む
//  家 … 品のタイル（マスコットメニューと同じ並べ方）。仕上がりの数・ふせん・届いた直し
//  品 … 上に項目の札、まん中に本物のページ、下に「🎨 デザイン／✍ 内容」。押した所を 自分で直す（その場で変わる）か、言って直してもらう
//  直しは必ず 見えない所で1回開いてみてから出す（ページがこわれる直しは入れない）。前と後は指1本で見くらべられる
//  文を替えるのは 入れかえる() の1か所だけ。前の形はここで残し、少し待って保管庫へ 差 だけ送る
window.作業場の中 = function (道具, 台, 設) {
  var 部 = 道具.部品, 蔵 = 道具.しまう, 直 = window.文書の直し, 芯 = window.作業場の芯, 当 = window.作業場の当て方, 納 = window.作業場の納め, 案 = window.作業場の案, 絵具 = window.作業場の絵, 試具 = window.作業場のお試し, 漫 = null, 漫役 = 設.役 === '漫', 鍵尾 = 漫役 ? '/漫' : '', 根 = 'v:資料室', 頭道 = ['作業場'], 要 = 部.要;
  function 印を作る(頭) { return 頭 + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); }
  function 短く(s, n) { s = String(道具.入力.場所の見せ字(String(s || ''))).replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n) + '…' : s; }
  function わけ(e) { return String(e && (e.わけ || e.まちがい || e.message) || e || 'つながらない').slice(0, 80); }
  function 時刻(ms) { var d = new Date(ms); return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + d.getHours() + ':' + ('0' + d.getMinutes()).slice(-2); }
  function 知(t) { 道具.知らせ.出す(t); }
  var 話名 = { デ: 'デザイン', 内: '内容', 両: '' }, 話絵 = { デ: '🎨', 内: '✍️', 両: '💬' };

  // ================= 覚えと保管庫
  // この画面は2か所に差しこむ: 作業場（サイト・名刺）と 📣 発信（役 '漫'。Xの1本の文・漫画・画像）。12-25 けんじ「中身はいっそう 発信の中で完結させよう」
  // 頼み・書きかけ・開いている物 は役ごとに分けて覚える（前に1つに入っていた分は、ここで分ける）
  (function () {
    var 頼 = 蔵.読む('頼み', []), 書 = 蔵.読む('書きかけ', null) || {}, 今 = 蔵.読む('今', null), 漫分 = (Array.isArray(頼) ? 頼 : []).filter(function (r) { return r && r.漫; }), 漫書 = Object.keys(書).filter(function (k) { return /^漫-/.test(k); });
    if (漫分.length) { 蔵.書く('頼み/漫', (蔵.読む('頼み/漫', null) || []).concat(漫分)); 蔵.書く('頼み', 頼.filter(function (r) { return r && !r.漫; })); } if (漫書.length) { var w = 蔵.読む('書きかけ/漫', null) || {}; 漫書.forEach(function (k) { w[k] = 書[k]; delete 書[k]; }); 蔵.書く('書きかけ/漫', w); 蔵.書く('書きかけ', 書); } if (今 && /^漫-/.test(今.品)) 蔵.書く('今', null);
  })();
  var 計画 = String(蔵.読む('計画', '') || ''), 計画々 = [], 品々 = [], 帳 = {}, 帳同 = '', 帳版 = '', 届々 = [], 塊本々 = [], 頼み = 蔵.読む('頼み' + 鍵尾, []); if (!Array.isArray(頼み)) 頼み = [];
  var チラ名 = 'チラシ', チラ棚 = false, 前計画 = '', 本々 = [], チラ係 = null, チラ幅 = '合', 読み計 = ''; // 🪧 チラシ（塊/作業場のチラシ.js）は 自分の計画「チラシ」の棚に置く。サイトの仕上がりの数には混ぜない
  var 見えてる = false, 読み中 = false, 読めない = '', 読めない細 = '';
  function 一度呼ぶ(道, d, o) { return 道具.口.呼ぶ(道具.道[道], d, Object.assign({ ms: 60000 }, o)).then(function (r) { if (!r || r.無 || r.まちがい || r.道がない) throw r || {}; return r; }).catch(function (e) { if (e && e.測り && !e.所) try { e.所 = 道; } catch (x) { } throw e; }); }
  // 新しく: 宿まで聞きに行く（遅い）。線が切れた・時間切れ・宿の不調なら、門の写しで開く（書く時は 版 で合わせるので、写しから直しても よその直しは消えない）
  function 呼ぶ(道, d, o) { o = o || {}; if (!o.新しく) return 一度呼ぶ(道, d, o); return 一度呼ぶ(道, d, Object.assign({ ms: 25000 }, o)).catch(function (e) { if (!e || !/^(圏外|時間切れ|不調|混雑)$/.test(e.種 || '')) throw e; return 一度呼ぶ(道, d, {}).then(function (r) { r.写しで = e; return r; }, function () { throw e; }); }); }
  function わけの細(e) { var m = e && e.測り; return m ? (m.通り === '直' ? '直の道' : m.通り === '線' ? '線の道' : '門の道') + '・' + m.秒 + '秒・' + (e.所 || '') : ''; }
  function 棚の道(x) { return 頭道.concat([計画]).concat(x || []); }
  function 写しを読む() { var c = 蔵.読む('写し/' + 計画, null) || {}; 本々 = Array.isArray(c.本々) ? c.本々 : []; 品々 = Array.isArray(c.品々) ? c.品々 : []; 帳 = c.帳 && typeof c.帳 === 'object' ? c.帳 : {}; 帳同 = String(c.帳同 || ''); 帳版 = String(c.帳版 || ''); 届々 = Array.isArray(c.届々) ? c.届々 : []; 塊本々 = Array.isArray(c.塊本々) ? c.塊本々 : []; 札の版 = c.札の版 || {}; }
  function 写しを書く() { if (計画) 蔵.書く('写し/' + 計画, { 品々: 品々, 本々: 計画 === チラ名 ? 本々 : [], 帳: 帳, 帳同: 帳同, 帳版: 帳版, 届々: 届々, 塊本々: 塊本々, 札の版: 札の版 }); }
  var 札の版 = {};
  // 預かりと骨組みの要点（塊/作業場の預かり.js）: 進み = 係が書く紙・要点 = 骨組みの帳から機械が作る紙・送り = 裏の手紙がどこまで届いたか（この端末）
  var 預係 = window.作業場の預かり, 進み = {}, 進み版 = '', 要点 = 蔵.読む('要点', null) || { 更新: '', 行: [] }, 送り = 蔵.読む('預かりの送り', null) || {}, 預針 = 0;
  function 頼みを覚える() { 頼み = 頼み.filter(function (r) { return r.状 === '待ち' || r.状 === '順' || r.状 === '届' || Date.now() - r.時 < 2 * 864e5; }).slice(-30); 蔵.書く('頼み' + 鍵尾, 頼み); }

  function 読み直す() { // この端末にまだ何も無い時は、門の写しで先に出してから 新しい形を聞く
    if (読み中) return Promise.resolve(); 読み中 = true; 読み計 = 計画; 読めない = 読めない細 = ''; if (!今品) 家を描く();
    var 済 = function (e) { if (e) { 読めない = わけ(e); 読めない細 = わけの細(e); } 読み中 = false; if (読み計 !== 計画 && (読み計 === チラ名 || 計画 === チラ名)) { 読み直す(); return; } if (今品) { 今品 = 品を探す(今品.id) || 今品; 項々を描く(); 下を描く(); if (表面) 表を描く(); } else { var 待 = 開待 && 計画 === チラ名 ? チラを探す(開待) : null; if (待) { 開待 = ''; 品を開く(待); return; } 家を描く(); setTimeout(先に読む, 400); } };
    return (品々.length ? 読む(true) : 読む(false).then(function () { if (!今品) 家を描く(); return 読む(true); }, function () { return 読む(true); })).then(function () { 済(); }, function (e) { 済(e || {}); });
  }
  function 読む(新) {
    var 新しく = { 新しく: 新 };
    return 呼ぶ('書庫の棚', { 根: 根, 道: 頭道 }).then(function (r) {
      計画々 = (r.中 || []).filter(function (x) { return x.種 === '棚'; }).map(function (x) { return x.名; }); チラ棚 = 計画々.indexOf(チラ名) >= 0; 計画々 = 計画々.filter(function (n) { return n !== チラ名; }); 要点を読む((r.中 || []).filter(function (x) { return x.名 === 預係.要点の名; })[0]);
      if (計画 === チラ名) { if (!チラ棚) { 本々 = []; return; } } else if (計画々.indexOf(計画) < 0) { 計画 = 計画々[0] || ''; 蔵.書く('計画', 計画); 写しを読む(); } if (!計画) return;
      var この = 計画; return 呼ぶ('書庫の棚', { 根: 根, 道: 棚の道() }, 新しく).then(function (r2) {
        if (この !== 計画) return; var 本 = (r2.中 || []).filter(function (x) { return x.種 === '本'; });
        if (この === チラ名) 本々 = 本.map(function (x) { return { 名: x.名, 更新: x.更新 }; }); 塊本々 = 本.filter(function (x) { return /^塊_.+\.md$/.test(x.名); }).map(function (x) { return x.名; });
        届々 = 本.filter(function (x) { return /^直し_[^_]+_.*\.md$/.test(x.名); }).map(function (x) { return { 名: x.名, 品: /^直し_([^_]+)_/.exec(x.名)[1] }; });
        進みを読む(本.filter(function (x) { return x.名 === 預係.進みの名; })[0], 新);
        var 札 = 本.filter(function (x) { return /^品_.*\.md$/.test(x.名); }), 待 = 札.map(function (x) {
          var 前 = 札の版[x.名]; if (前 && 前.更新 === x.更新 && 前.品々) return 前; return 呼ぶ('書庫の本', { 根: 根, 道: 棚の道([x.名]) }, 新しく).then(function (r3) { return { 更新: x.更新, 品々: 芯.札を読む(r3.文) }; }, function (e) { if (前) return 前; throw e; });
        });
        var 帳が = 本.some(function (x) { return x.名 === '帳.md'; }) ? 呼ぶ('書庫の本', { 根: 根, 道: 棚の道(['帳.md']), 版: 帳版 }, 新しく) : Promise.resolve({ 文: '', 版: '' });
        return Promise.all([Promise.all(待), 帳が]).then(function (a) {
          if (この !== 計画) return; var 古 = 品々; 札の版 = {}; 品々 = []; a[0].forEach(function (y, i) { 札の版[札[i].名] = y; y.品々 = y.品々.map(function (n) { var o = 古.filter(function (z) { return z.id === n.id; })[0]; if (!o || o === n) return n; Object.keys(o).forEach(function (k) { delete o[k]; }); return Object.assign(o, n); }); 品々 = 品々.concat(y.品々); }); if (この === チラ名) 品々 = 品々.concat(古.filter(function (o) { return !品々.some(function (n) { return n.id === o.id; }) && Date.now() - parseInt(o.id.slice(1, -3), 36) < 36e5; })); /* いま作ったばかりのチラシは、棚に出るまで 手元の札で */ /* 開いている品は 同じ物のまま中身だけ新しくする（途中の仕事が迷子にならない） */
          if (a[1].同じ !== true) { 帳同 = String(a[1].文 || ''); 帳版 = String(a[1].版 || ''); 帳 = 芯.帳を合わせる(芯.帳を読む(帳同), 帳); } 写しを書く(); if (新 && !r2.写しで) 帳をしまう(); else if (新) throw r2.写しで; /* 少し前の写しの棚では 帳を書かない（もうある帳を もう1つ作らないため） */
        });
      });
    });
  }
  function 要点を読む(x) { // 変わった時だけ、裏で。無くても困らない（付かないだけ）
    if (!x || x.更新 === 要点.更新) return; 呼ぶ('書庫の本', { 根: 根, 道: 頭道.concat([x.名]) }).then(function (r) { 要点 = { 更新: x.更新, 行: 預係.要点を読む(r.文) }; 蔵.書く('要点', 要点); }, function () { });
  }
  function 進みを読む(x, 新) {
    if (!x) { 進み = {}; 進み版 = ''; return; } var この = 計画; if (進み版 === この + x.更新) return; 呼ぶ('書庫の本', { 根: 根, 道: 棚の道([x.名]) }, { 新しく: 新 }).then(function (r) { if (この !== 計画) return; 進み版 = r.写しで ? '' : この + x.更新; 進み = 預係.進みを読む(r.文); Object.keys(進み).forEach(function (k) { if (/^コツ\//.test(k) && 帳[k] && !帳[k].消) 帳を変える(k, { 消: true }); }); 預けを描き直す(); }, function () { });
  }
  function 預け々(品) { return Object.keys(帳).filter(function (k) { return k.indexOf('預/' + (品 ? 品 + '/' : '')) === 0 && !帳[k].消; }).map(function (k) { var a = k.split('/'), id = a.pop(); return { 鍵: k, id: id, 品: a.slice(1).join('/'), 預: 帳[k], 様: 預係.様子(帳[k], 進み[id], 送り[id], Date.now()) }; }).sort(function (a, b) { return (a.預.初 || a.預.時) - (b.預.初 || b.預.時); }); }
  function 預けを描き直す() { if (!見えてる) return; if (今品) { if (表面) 表を描く(); } else 家を描く(); 預けを待つ(); }
  // 預けた物が残っていて、この窓を見ている間だけ、90秒に1回 進みと届いた直しを見に行く
  function 預けを待つ() { clearTimeout(預針); if (漫役 || !見えてる || !預け々().length) return; 預針 = setTimeout(function () { if (見えてる && !document.hidden && !読み中 && !頼み.some(function (r) { return r.状 === '待ち'; }) && !欄書) 読む(true).then(function () { if (今品) { 溜まりを見る(); if (表面) 表を描く(); } else 家を描く(); }, function () { }).then(預けを待つ); else 預けを待つ(); }, 90e3); }
  function 預けを送る(y) { // 裏の手紙1通。様子は 合図 裏の手紙の様子 で戻る（作業場.js → 預かりの様子）
    var x = 品を探す(y.品) || {}; 送りを覚える(y.id, '送っている');
    道具.掲示板.出す(道具.合図.答えを送る, { 文: 預係.手紙({ id: y.id, 計画: 計画, 品名: x.名 || y.品, 項名: y.預.項名, 言: y.預.言, 見: y.預.見 }), 件: 1, 裏: true, 件名: 預係.件名(計画, y.品, y.id), 版: 1 });
  }
  function 送りを覚える(id, 様) { 送り[id] = 様; var ks = Object.keys(送り); if (ks.length > 60) delete 送り[ks[0]]; 蔵.書く('預かりの送り', 送り); }
  function 預かりの様子(d) { var c = 預係.件を読む(d && d.件); if (!c) return; 送りを覚える(c.id, d.様子); var k = '預/' + c.品 + '/' + c.id; if (c.計画 === 計画 && 帳[k] && !帳[k].消 && /^(届けた|貯めた|受けとった)$/.test(d.様子)) 帳を変える(k, Object.assign({}, 帳[k], { 送: d.様子 })); 預けを描き直す(); }
  function 預けの行(台, y, 品名も) {
    var e = 要('div', 'sg-ふ', 台), 列 = 要('span', '', e); e.setAttribute('data-預', y.id); e.setAttribute('data-段', y.様.段); 要('b', '', 列, y.様.絵 + ' ' + y.様.字); 要('span', 'sg-小', 列, (品名も ? '「' + ((品を探す(y.品) || {}).名 || y.品) + '」 ' : '') + 短く(y.預.言, 60)).style.display = 'block';
    if (y.様.段 === '落') 部.ボタン(e, { 字: 'もう一度送る', 押す: function () { 預けを送る(y); 預けを描き直す(); } });
    else if (品名も) 部.ボタン(e, { 字: '開く', 押す: function () { var x = 品を探す(y.品); if (x) 品を開く(x); } });
    部.ボタン(e, { 字: '✕', 題: y.様.段 === '済' ? '片づける' : 'やめる', 押す: function () { 帳を変える(y.鍵, { 消: true }); 預けを描き直す(); } });
  }
  function 預けの組を描く() { var a = 預け々(); if (!a.length) return; 要('div', 'sg-組', 家面, '📥 預けた直し').setAttribute('data-預けの組', ''); a.forEach(function (y) { 預けの行(家面, y, true); }); }
  // まだ開いていない品のページを、一覧を見ている間に1枚ずつ先に読んでおく（門の写しから。保管庫へは聞きに行かない）
  var 先中 = false; function 先に読む() { if (漫役) return;
    if (先中 || 今品 || !見えてる || document.hidden) return; var この = 計画, 列 = 品々.filter(function (x) { return x.本 && x.種 !== '項目だけ' && !手元[この + '/' + x.id]; }); 先中 = true;
    (function 次() { var x = 列.shift(); if (!x || 今品 || この !== 計画 || !見えてる) { 先中 = false; return; } var k = この + '/' + x.id; Promise.resolve(蔵.奥を読む('紙/' + k)).catch(function () { return null; }).then(function (c) { if (c && typeof c.文 === 'string') { if (!手元[k]) 手元[k] = c; return; } return 呼ぶ('書庫の本', { 根: 根, 道: 棚の道([x.本]) }).then(function (r) { var h = r.途中 ? null : 芯.ほどく(r.文); if (h && !手元[k] && この === 計画) 手元[k] = { id: x.id, 文: h.中, 同: h.中, 生: r.文, 版: r.版 || '', 歩み: [], 歩: 0, 始め: Date.now(), 位: 0 }; }); }).then(次, 次); })();
  }
  function 品を探す(id) { if (漫 && /^漫-/.test(id)) return 漫.品を(id); return 品々.filter(function (x) { return x.id === id; })[0]; }
  // ---- 帳（仕上がりの印・ふせん）: 変えた時はすぐ端末へ、少し待って保管庫へ。別の端末の行とは 新しい方で合わせる
  var 帳針 = 0, 帳中 = false;
  function 帳を変える(鍵, 値) { 帳[鍵] = Object.assign({ 鍵: 鍵 }, 値, { 時: Date.now() }); if (設.帳が変わった) 設.帳が変わった(鍵, 帳[鍵]); 写しを書く(); clearTimeout(帳針); 帳針 = setTimeout(帳をしまう, 2500); }
  function 帳をしまう(回) {
    clearTimeout(帳針); if (帳中 || !計画) return; var 出 = 芯.帳を書く(帳), この = 計画; if (芯.帳を書く(芯.帳を読む(帳同)) === 出) return; 帳中 = true;
    var 済 = 帳同 ? 呼ぶ('文書を直す', { 根: 根, 道: 棚の道(['帳.md']), 版: 帳版, 直し: 直.差(帳同, 出) }, { 一度だけ: true }) : 呼ぶ('文書を作る', { 題: '帳', 文: 出, 印: 印を作る('sagyouba'), 根: 根, 段: 棚の道() }, { 一度だけ: true });
    済.then(function (r) { 帳中 = false; if (この !== 計画) return; if (typeof r.文 === 'string') { 帳同 = r.文; 帳 = 芯.帳を合わせる(芯.帳を読む(r.文), 帳); } else 帳同 = 出; 帳版 = r.版 || ''; 写しを書く(); if ((typeof r.文 === 'string' || 芯.帳を書く(帳) !== 帳同) && (+回 || 0) < 3) 帳をしまう((+回 || 0) + 1); }, function () { 帳中 = false; 帳針 = setTimeout(帳をしまう, 60e3); });
  }
  function 済か(品, 項, 話) { var x = 帳['仕/' + 品 + '/' + 項 + '/' + 話]; return !!(x && x.済); }
  function 済を替える(項, 話) { var b = !済か(今品.id, 項, 話); var 紋 = b && 項紋(項); 帳を変える('仕/' + 今品.id + '/' + 項 + '/' + 話, 紋 ? { 済: b, 紋: 紋[話] } : { 済: b }); var c = 数える(今品); if (b && c.済 === c.全) 知('🎉 「' + 今品.名 + '」が全部仕上がったよ' + (今品.公開 && !仕残り().length ? '。▶ の画面の下から サイトに出せるよ' : '')); }
  // 公開するページは、印を付けた時の形も覚える。あとで直すと その項目の印だけ外れて（外）、元の形に戻せば印も戻る。ほかの項目の印は そのまま
  function 項紋(項) { return 今品 && 今品.公開 && 頁か() && P && R && 項の番[項] >= 0 ? 芯.項の指紋(P.文, R, 項の番[項]) : null; }
  var 印針 = 0; function 印をあとで見る() { clearTimeout(印針); if (今品 && 今品.公開) 印針 = setTimeout(印を見直す, 700); }
  function 印を見直す() {
    if (!今品 || !今品.公開 || !P) return; var 変 = false; 項目々(今品).forEach(function (x) {
      var 列 = ['デ', '内'].map(function (k) { return ['仕/' + 今品.id + '/' + x.id + '/' + k, k]; }).filter(function (a) { var y = 帳[a[0]]; return y && (y.済 || y.外); }); if (!列.length) return; var 紋 = 項紋(x.id); if (!紋) return;
      列.forEach(function (a) { var y = 帳[a[0]], z = 紋[a[1]]; if (y.済 && !y.紋) 帳を変える(a[0], { 済: true, 紋: z }); else if (y.済 && y.紋 !== z) 帳を変える(a[0], { 済: false, 外: true, 紋: y.紋 }); else if (!y.済 && y.外 && y.紋 === z) 帳を変える(a[0], { 済: true, 紋: z }); else return; 変 = true; });
    });
    if (!変) return; 項々を描く(); 覗の公開を描く(); if (表面 && !表面.__前) 表を描く(); if (!覗) 下を描く();
  }
  // サイトの全ページで、まだ印がそろっていない項目 → [{品, id, 名, 外: 直して外れただけ}]
  function 仕残り() { var 出 = []; 公開の品々().forEach(function (q) { var a = 項目々(q); if (!a.length) 出.push({ 品: q, id: '', 名: 'まだ開いていないページ' }); a.forEach(function (x) { var 残 = ['デ', '内'].map(function (k) { return 帳['仕/' + q.id + '/' + x.id + '/' + k] || {}; }).filter(function (y) { return !y.済; }); if (残.length) 出.push({ 品: q, id: x.id, 名: x.名, 外: 残.every(function (y) { return y.外; }) }); }); }); return 出; }
  function 外れを仕上げる() { 仕残り().forEach(function (x) { if (x.外) ['デ', '内'].forEach(function (k) { var 鍵 = '仕/' + x.品.id + '/' + x.id + '/' + k; if (!(帳[鍵] || {}).済) 帳を変える(鍵, { 済: true }); }); }); 印を見直す(); }
  function 項へ行く(x) { if (覗) 覗く(false); if (今品 === x.品) { if (x.id) 項を選ぶ(x.id); return; } 声中 = '組/サイト'; 漫へ(x.品); var 回 = 0; (function 待() { if (今品 === x.品) { if (x.id) 項を選ぶ(x.id); } else if (回++ < 40) setTimeout(待, 60); })(); }
  function 残りを見せる(元, 済んだら) {
    var a = 仕残り(), 外数 = a.filter(function (x) { return x.外; }).length, 前 = '', 候 = 外数 ? [{ 名: '直した' + 外数 + 'つを 仕上げにする', 字: '✓', 全: true }] : [];
    a.forEach(function (x) { if (前 !== x.品.id) { 前 = x.品.id; 候.push({ 見出し: x.品.名 }); } 候.push({ 名: x.名 + (x.外 ? '（直した）' : ''), 字: x.外 ? '✏' : '☐', 行: x }); });
    部.選ぶ札(元, { 題: '仕上げの印が まだの所', 候補: 候, 選んだ: function (n, x) { if (x.全) { 外れを仕上げる(); 済んだら(); } else 項へ行く(x.行); } });
  }
  function ふせん々(品, 項) { return Object.keys(帳).filter(function (k) { return k.indexOf('ふ/' + 品 + '/') === 0 && !帳[k].消 && (項 == null || 帳[k].項 === 項); }).map(function (k) { return 帳[k]; }).sort(function (a, b) { return a.時 - b.時; }); }
  function 項目々(品) { // 品の札にある項目 → 無ければページから拾った分（覚え）→ けんじが足した分
    var 出 = Array.isArray(品.項目) && 品.項目.length ? 品.項目.slice() : (蔵.読む('拾った/' + 品.id, []) || []).slice();
    Object.keys(帳).forEach(function (k) { if (k.indexOf('項/' + 品.id + '/') === 0 && !帳[k].消) 出.push({ id: k.split('/')[2], 名: 帳[k].名, 所: 帳[k].所 }); }); return 出;
  }
  function 入口か(x) { return x.種 === '項目だけ' && x.開く === '発信'; } // 押すと 📣 発信 が開くだけの品（中身も仕上がりも、発信の側にある）
  function 数える(品) { if (入口か(品)) return { 全: 0, 済: 0 }; var a = 項目々(品), 済 = 0; a.forEach(function (x) { if (済か(品.id, x.id, 'デ')) 済++; if (済か(品.id, x.id, '内')) 済++; }); return { 全: a.length * 2, 済: 済 }; }
  function 届いた分(品) { return 届々.filter(function (x) { return x.品 === 品.id && !帳['直/' + x.名]; }); }

  // ================= 家
  var 家面 = 要('div', 'sg-家', 台), 品面 = 要('div', '', 台); 品面.style.cssText = 'display:flex;flex-direction:column;flex:1 1 0;min-height:0'; 品面.hidden = true;
  var しまい開 = false, 声中 = ''; // 一覧のかわりに出している1枚: '公開' = サイトに入れる（塊/作業場の公開.js）
  // 一覧の家 = 棚（塊/作業場の棚.js）。＋ 新しく は 組/新しく（前の家 = 何を作る？ の札）
  function 棚を描く() {
    var 形 = '棚' + JSON.stringify([預け々().map(function (y) { return [y.id, y.様.段]; }), 道具.入力.指した絵('作業場').length]); 家面.hidden = false; 品面.hidden = true; 品面.style.display = 'none';
    if (形 === 家の形 && 家の所 === '' && 家面.firstChild) 棚.見えた(); else { 家の形 = 形; 家の所 = ''; 家面.textContent = ''; あずかりの絵(家面); 預けの組を描く(); 棚.描く(家面); } if (見えてる) 設.家に来た(); 二段を塗る();
  }
  function 家を描く() {
    if (漫役) return;
    if (声中 === チラ名) { 家の形 = ''; if (!家面.querySelector('[data-チラシ]')) { 家面.textContent = ''; チラ().面(要('div', '', 家面)); 家面.scrollTop = 0; } else チラ().描き直す(); 家面.hidden = false; 品面.hidden = true; 品面.style.display = 'none'; return; }
    if (声中 && !組か(声中)) { 家の形 = ''; if (!家面.querySelector('[data-' + 声中 + ']')) { 家面.textContent = ''; var 台紙 = 要('div', '', 家面), 帰る = function () { そこへ(親(声中)); }; window.作業場の公開(道具, 台紙, 公開の借(帰る)); 家面.scrollTop = 0; } 家面.hidden = false; 品面.hidden = true; 品面.style.display = 'none'; return; }
    if (!声中) { 棚を描く(); return; } 二段を塗る(); var 新 = 声中 === '組/新しく', 前巻 = 家面.scrollTop, 同所 = 家の所 === 声中, 形 = 入口.形(新 ? '' : 声中); 家面.hidden = false; 品面.hidden = true; 品面.style.display = 'none'; if (形 === 家の形 && 同所 && 家面.firstChild) return;
    家の形 = 形; 家の所 = 声中; 家面.textContent = ''; if (新) { var 新頭 = 要('div', 'sg-題', 家面); 部.ボタン(新頭, { 字: '‹ 作業場', 形: '小', 押す: function () { そこへ(''); } }); 要('span', '', 新頭, '＋ 新しく'); 入口.家(家面); 家面.scrollTop = 同所 ? 前巻 : 0; return; } if (声中 && 入口.組(声中.slice(2), 家面)) { 家面.scrollTop = 同所 ? 前巻 : 0; return; }
    声中 = 家の所 = ''; var t = 要('div', 'sg-題', 家面); 要('span', '', t, '作業場'); 部.ボタン(t, { 絵: '🔄', 形: '小', 題: '新しくする', 押す: 読み直す });
    あずかりの絵(家面);
    入口.家(家面); 家面.scrollTop = 同所 ? 前巻 : 0; if (見えてる) 設.家に来た();
  }
  // ---- 一覧（家と まとまりの1枚）は 塊/作業場の入口.js が描く。ここは 品の持ち主として 様子と道だけ貸す
  var 家の形 = '', 家の所 = ''; function 組か(k) { return /^組\//.test(k); }
  function あずかりの絵(台) { var 付 = 道具.入力.指した絵('作業場').length; if (付) 要('div', 'sg-小', 台, '📚 書庫の絵を ' + 付 + '枚あずかっているよ。直すページを開くと、頼む欄に付いているよ').setAttribute('data-絵の場所', ''); }
  function 品の様(x) { var c = 数える(x), 届 = 届いた分(x).length + 頼み.filter(function (r) { return r.品 === x.id && r.計画 === 計画 && r.状 === '届'; }).length; return { 全: c.全, 済: c.済, 届: 届, ふ: ふせん々(x.id).length, 小: c.全 && c.済 === c.全 ? '✅ 仕上がり' : c.全 ? c.済 + ' / ' + c.全 : 入口か(x) ? '📣 発信で開く' : 'これから' }; }
  function 品の文を(x) { var k = 計画 + '/' + x.id; return (手元[k] ? Promise.resolve(手元[k]) : Promise.resolve(蔵.奥を読む('紙/' + k)).catch(function () { return null; })).then(function (c) { if (c && typeof c.文 === 'string') return c.文; return 呼ぶ('書庫の本', { 根: 根, 道: 棚の道([x.本]) }).then(function (r) { var h = r.途中 ? null : 芯.ほどく(r.文); return h ? h.中 : null; }); }); }
  var 入口 = 漫役 ? null : window.作業場の入口(道具, {
    紙: 設.紙, 行く: function (k) { if (/^部屋\//.test(k)) 設.部屋へ(k.slice(3)); else そこへ(k); }, 絵: function (所) { 道具.掲示板.出す(道具.合図.絵を開く, { 所: 所 }); }, 窓: function (n) { 道具.画面.板から開く(n, 640); }, 描き直す: function () { if (!今品 && 見えてる) 家を描く(); },
    品々: function () { return 計画 === チラ名 ? [] : 品々; }, 様: 品の様, 開く: 品を開く, 文: 品の文を, 絵を: function (x, 道) { return 絵係.読む(x, 道); }, 開いた: function (所) { return 設.足あと()[所] || 0; },
    残り: function (a) { return 仕残り().filter(function (y) { return a.indexOf(y.品) >= 0; }).length; }, 公開: function (d) { return 道具.口.公開(d); }, 知らせの組: 預けの組を描く,
    チラ々: function () { var c = 蔵.読む('写し/' + チラ名, null), a = c && Array.isArray(c.品々) ? c.品々.slice() : []; return a.filter(function (x) { return x && x.id && !x.しまう; }).map(function (x) { return { id: x.id, 名: x.名, 絵: x.絵, チラ: true }; }).reverse(); },
    空の字: function () { return 読み中 && !品々.length ? '保管庫からサイトを出しているよ…' : 読めない ? '保管庫が読めなかったよ（' + 読めない + '）。🔄 でもう一度' : 計画 ? 'まだサイトが無いよ。下の ＋ で足してね' : '保管庫に「作業場」の棚がまだ無いよ。セツナに頼んでね'; }, 足の形: function () { return [しまい開, 計画, 計画々.length, 読み中, 読めない, 読めない細, 預け々().map(function (y) { return [y.id, y.様.段]; }), 道具.入力.指した絵('作業場').length]; },
    サイトの頭: function (頭, 台) {
      あずかりの絵(台);
      if (計画々.length > 1) 部.ボタン(頭, { 字: 'ほか', 形: '小', 題: 'ほかの作業場', 押す: function () { 部.選ぶ札(頭, { 題: 'どの作業場？', 所: 'まん中', 候補: 計画々.map(function (n) { return { 名: n, 今: n === 計画 }; }), 選んだ: function (n) { 計画 = n; 蔵.書く('計画', n); 写しを読む(); 家を描く(); 読み直す(); } }); } });
      部.ボタン(頭, { 絵: '🔄', 形: '小', 題: '新しくする', 押す: 読み直す }); if (品々.length && (読めない || 読み中)) 要('div', 'sg-小', 台, 読めない ? '今は端末の写しだよ（' + 読めない + (読めない細 ? '・' + 読めない細 : '') + '）' : '新しいか見ているよ…'); else if (読めない細 && !読み中) 要('div', 'sg-小', 台, '（' + 読めない細 + '）').setAttribute('data-細', '');
    },
    サイトの足: function () { 預けの組を描く(); var 棚中 = 品々.filter(function (x) { return x.しまう; }); if (計画 && !(読み中 && !品々.length)) 足すボ(); if (!棚中.length) return; 部.ボタン(家面.lastChild, { 絵: '🗄', 字: しまい開 ? 'しまった品をとじる' : 'しまった品（' + 棚中.length + '）', 押す: function () { しまい開 = !しまい開; 家を描く(); } }); if (!しまい開) return; 要('div', 'sg-組', 家面, 'しまった品'); var 並 = 要('div', 'sg-品々', 家面); 並.setAttribute('data-眺める', ''); 棚中.forEach(function (x) { var b = 要('button', 'sg-品', 並); b.type = 'button'; b.setAttribute('data-品', x.id); 要('b', '', b, x.絵 || '📄'); 要('span', '', b, x.名); 要('small', '', b, 品の様(x).小); b.onclick = function () { 品を開く(x); }; }); }
  });
  var 棚 = 漫役 ? null : window.作業場の棚(道具, {
    紙: 設.紙, 行く: function (k) { if (/^部屋\//.test(k)) 設.部屋へ(k.slice(3)); else そこへ(k); }, 窓: function (n) { 道具.画面.板から開く(n, 640); }, 品々: function () { return 計画 === チラ名 ? [] : 品々; }, サイト々: 入口.サイト々, 見た目: 入口.見た目, 開く: 品を開く, いま: function () { return ['今', '今/漫'].map(function (k) { var x = 蔵.読む(k, null); return x && x.品 ? 棚の名(x.計画, x.品) || '頁/' + x.品 : ''; }).concat(設.紙 && 設.紙.渡す物 && 設.紙.渡す物.鍵 ? 設.紙.渡す物.鍵() : '').filter(Boolean); }, 開いた: function (所) { return 設.足あと()[所] || 0; },
    チラ々: function () { var c = 蔵.読む('写し/' + チラ名, null), a = c && Array.isArray(c.品々) ? c.品々 : []; return a.filter(function (x) { return x && x.id; }); }, 漫画を開く: function (id) { 漫へ(漫.番で(+id)); }, 塗り直す: function () { 二段を塗る(); }, 読み直す: 読み直す,
    出す: function (a) { 道具.掲示板.出す(道具.合図.共有を開く, { 品々: a }); }, チラの絵たち: function (t, 読) { var h = 芯.ほどく(t); if (!h) throw { わけ: 'チラシの紙が読めなかったよ' }; return チラ().絵たち(h.中, 読); }
  });
  // 棚の鍵（チラシ・漫画）。ページは サイトの束に入るので、棚が 頁 の番で当てる
  function 棚の名(計, id) { var m = /^漫-(.+)$/.exec(id); return m ? '漫画/' + m[1] : 計 === チラ名 ? 'チラシ/' + String(id).slice(-4) : ''; }
  function 棚の間() { return !!棚 && 見えてる && !今品 && 声中 === ''; }
  // ---- 公開: 品の札に 公開: { 道: 外での頁の道, 置き場: 名 } がある品だけ。中身は 塊/作業場の公開.js
  function 公開の品々() { return 品々.filter(function (x) { return x.公開 && x.公開.道 && x.本 && !x.しまう; }); }
  function 公開の借(帰る) {
    return { 戻る: 帰る, 残り: function () { return 仕残り().length; }, 残りを見せる: 残りを見せる, 頁々: function () { return 公開の品々().map(function (x) { return { 品: x, 名: x.名, 道: x.公開.道 }; }); }, 置き場の名: function () { return (公開の品々()[0] || { 公開: {} }).公開.置き場 || ''; },
      文を: function (x) { // まだ棚に入っていない直しがあれば その形、無ければ 保管庫のいちばん新しい形
        var k = 計画 + '/' + x.id; return (手元[k] ? Promise.resolve(手元[k]) : Promise.resolve(蔵.奥を読む('紙/' + k)).catch(function () { return null; })).then(function (c) { if (c && typeof c.文 === 'string' && c.文 !== c.同) return c.文; return 呼ぶ('書庫の本', { 根: 根, 道: 棚の道([x.本]) }, { 新しく: true }).then(function (r) { var h = 芯.ほどく(r.文); if (!h || r.途中 || r.写しで) throw { わけ: '「' + x.名 + '」の新しい形が読めない' }; return h.中; }); }); },
      絵を: function (x, 道) { var m = /(?:^|\/)(img\/oki-[^\/]+)$/.exec(道); return 絵係.読む(m ? x : { 絵棚: x.絵棚 }, m ? m[1] : 道); } };
  }
  function 家を見せる(紙へ) { // null・false = 一覧が出ていれば描き直すだけ、'作る'・true = 紙のまとまり（作る品と 前の紙）を出す
    if (紙へ) { if (今どこ() !== '組/紙') そこへ('組/紙'); else 家を描く(); return; } if (!今品) 家を描く();
  }
  function 足すボ() { var 列 = 要('div', 'sg-列', 家面); 列.style.marginTop = '18px'; 部.ボタン(列, { 絵: '＋', 字: '品を足す', 押す: function () { 部.選ぶ札(列, { 題: '何を足す？', 所: 'まん中', 左: true, 候補: [{ 名: '新しいページ', 字: '📄', 種: 'ページ' }, { 名: '項目だけの品（ページなし）', 字: '🗂', 種: '項目だけ' }], 選んだ: function (n, x) { 道具.画面.字を聞く('名前は？', '', function (名) { 名 = String(名 || '').replace(/[\\/:*?"<>|`]/g, ' ').trim().slice(0, 30); if (名) 品を足す(名, x.種); }); } }); } }); }
  function 品を足す(名, 種, そのまま) { // そのまま = 開かずに、足した品を返す（つなぎ先の「新しいページ」）
    var id = 印を作る('h').toLowerCase(), x = { id: id, 名: 名, 絵: 種 === 'ページ' ? '📄' : '🗂', 種: 種, 組: '足した品' }; if (!そのまま) 知('「' + 名 + '」を作っているよ…');
    if (種 === '項目だけ') x.項目 = [{ id: 'k1', 名: 'はじめの項目' }]; else x.本 = 名 + '_' + id.slice(-4) + '.md';
    var 頁 = '<!DOCTYPE html>\n<html lang="ja">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>' + 名.replace(/[&<]/g, '') + '</title>\n<style>\n:root{--ink:#26221c;--main:#2348c7;--paper:#fffdf7}\n*{box-sizing:border-box}\nbody{margin:0;background:var(--paper);color:var(--ink);font:16px/1.8 "Hiragino Sans","Noto Sans JP",sans-serif}\nsection{max-width:720px;margin:0 auto;padding:40px 20px}\nh1{font-size:32px;line-height:1.35;margin:0 0 12px}\nh2{font-size:24px;line-height:1.4;margin:0 0 10px}\n</style>\n</head>\n<body>\n<main>\n<section class="top">\n<h1>' + 名.replace(/[&<]/g, '') + '</h1>\n<p>ここに、ひとことで言うと何かを書きます。</p>\n</section>\n<section class="naka">\n<h2>中身</h2>\n<p>ここに、伝えたいことを書きます。</p>\n</section>\n<section class="end">\n<h2>終わりに</h2>\n<p>ここに、してほしいことを書きます。</p>\n</section>\n</main>\n</body>\n</html>';
    return (x.本 ? 呼ぶ('文書を作る', { 題: x.本.replace(/\.md$/, ''), 文: 芯.包む(頁), 印: id + 'p', 根: 根, 段: 棚の道() }, { 一度だけ: true }).then(function (r) { x.本 = r.名; }) : Promise.resolve()).then(function () {
      return 呼ぶ('文書を作る', { 題: '品_' + 名 + '_' + id.slice(-4), 文: '# 品の札\n\n```json\n' + JSON.stringify([x], null, 1) + '\n```\n', 印: id + 'f', 根: 根, 段: 棚の道() }, { 一度だけ: true });
    }).then(function (r) { 札の版[r.名] = { 更新: r.更新, 品々: [x] }; 品々.push(x); 写しを書く(); if (そのまま) return x; 家を描く(); 品を開く(x); }).catch(function (e) { if (そのまま) throw e; 知('作れなかったよ（' + わけ(e) + '）'); });
  }

  // ================= 品: 形
  var 今品 = null, P = null, 手元 = {}, R = null, 話 = '両', 今項 = '', 選 = null, 様 = '選ぶ', 幅 = { ス: 'ス', パ: 'パ', 合: '合' }[蔵.読む('幅2', '合')] || '合', 覗 = false, 面替え = '', 結 = null, 項の番 = {}, 書きかけ = 蔵.読む('書きかけ' + 鍵尾, null) || {};
  // 外枠（上の帯・まん中・下の2段・打つ欄）は 塊/編集の枠.js。いっしょに作る（紙・note）も同じ物を使う
  var 表面 = null, 枠 = window.編集の枠(道具, 品面, { 名前: '作業場', 棚の絵: function () { 棚の絵を付ける(); }, 閉じる: function () { 閉じる(); }, 歩: function (向) { 歩を動かす(向); }, 書いてる: function () { return !!欄書; }, 荷物: { 絵だけ: true, 足す札: function () { return チラか() ? [{ 字: '🔤 文字・素材・描いた絵', 押す: 絵を足す }] : []; }, 手: [{ 字: '📄 紙に貼る', 押す: 紙に貼る }, { 字: '👀 これを見て直して', 押す: function () { 入.送る(); } }] }, 送る: 欄から, 覗く: function (b) { 覗く(b); }, 幅を替える: 幅を替える, ほか: ほか, ふせん: function () { 表を出す(); }, 畳んだ: function () { 面替え = ''; 下を描く(); }, 相手: 誰, 選んだ子: function (n) { 蔵.書く('直す子', n); 下を描く(); }, 畳: { 読む: function () { return !!蔵.読む('畳', 0); }, 書く: function (b) { 蔵.書く('畳', b ? 1 : 0); } } });
  var 帯 = 枠.帯, 戻る札 = 枠.戻る札, 名字 = 枠.名字, 項列 = 枠.項列, 様字 = 枠.様字, 見 = 枠.見, 見札 = 枠.見札, 見幕 = 枠.見幕, 下 = 枠.下, 上段 = 枠.上段, 流 = 枠.流, 案流 = 枠.案流, 戻ボ = 枠.戻ボ, 進ボ = 枠.進ボ, 入 = 枠.入, 欄 = 枠.欄, 足ボ = 枠.足ボ, 覗ボ = 枠.覗ボ, 幅ボ = 枠.幅ボ, 他ボ = 枠.他ボ, ふボ = 枠.ふボ, 送ボ = 枠.送ボ, 札を見せる = 枠.札を見せる, 顔の絵 = 枠.顔の絵, 幕 = 枠.幕;
  送ボ.onclick = function () { if (欄書 && !入.忙しいか()) 書きを決める(); else 入.送る(); };
  欄.addEventListener('input', function () { if (欄書) { 欄書.変 = 欄.value !== 欄書.元; if (漫か()) 漫.試し書き(欄.value); else if (今窓) 今窓.送る({ 打つ: 欄.value }); } else if (今品) 書きかけを(今品.id, 欄.value); });
  欄.addEventListener('keydown', function (e) { if (e.key === 'Escape' && 欄書 && !e.isComposing) { e.preventDefault(); 書くのをやめる(); } });
  // 宿の欄を借りて書いている時も Esc でやめる（やめると元の字に戻る）
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && 宿欄 && 欄書 && !欄書.済 && !e.isComposing && !e.defaultPrevented && e.target.closest && e.target.closest('.土台-話す .nyu-欄')) { e.preventDefault(); 書くのをやめる(); } });
  function 絵つきか(t) { return 道具.入力.絵の場所(t).length > 0; }
  // 付けた絵を見せて頼む: 絵はページの絵と同じ棚にしまい、頼みには置き場を書く（作る係は そこから絵に戻して見る。預かり.js）。漫画や項目だけの品はチャットへ、絵ごと渡す
  function 絵の物(x) { return 道具.荷物.b64から(x.b64, x.型); }
  function 見せて頼む(t, 品, 先) {
    var この = 今品; 書きかけを(この.id, ''); if (先 !== 'ふ' && (!頁か() || 漫か())) { 話して渡す(t, 今項, 話, 品); return; } 札を見せる('🖼 絵を渡しているよ…');
    Promise.all(品.map(function (x) { return 絵係.物を置く(絵の物(x)); })).then(function (l) {
      if (今品 !== この) throw { わけ: '別の物が開いたよ' }; 見札.hidden = true; t = 道具.入力.場所を足す(t, l.map(function (o) { return { 名: o.名.replace(/^img\//, ''), 段: 棚の道(['img']) }; })); if (先 === 'ふ') ふせんを貼る(t); else 頼む(t);
    }).catch(function (e) { 見札.hidden = true; if (今品 === この && !欄の値()) { if (!宿か()) 書きかけを(この.id, t); 欄入れる(t); } else 書きかけを(この.id, t); 荷を返す(品); 知('絵を渡せなかったよ（' + String(e && (e.わけ || e.message) || e).slice(0, 60) + '）。字と絵は残してあるよ'); });
  }
  function 末の番() { var 体 = -1, 出 = -1; R.要.forEach(function (y, i) { if (y.名 === 'body') 体 = i; else if (/^(section|main|article|div)$/.test(y.名) && y.親 === 体 && 体 >= 0) 出 = i; }); return 出 >= 0 ? 出 : 体; } // 📥 で 置く所を選んでいない時
  function 紙に貼る(品, 空に, 末) { // 付けた絵を、開いている物に置く。置けない時は欄に残す
    if (!今品 || !P || 漫.比べ中()) { 知('紙が開いてから、もう一度押してね'); return; } var この = 今品, 物 = 品.map(絵の物);
    function 順に(する, 列) { return (列 || 物).reduce(function (前, b) { return 前.then(function () { if (今品 === この) return する(b); }); }, Promise.resolve()).catch(function (e) { 見札.hidden = true; if (今品 === この) 荷を返す(品); 知('貼れなかったよ（' + String(e && (e.わけ || e.message) || e).slice(0, 60) + '）'); }); }
    function 始め() { 空に(); 札を見せる('🖼 画像を小さくしているよ…'); }
    function 聞く(替, 足) { if (物.length > 1) { 足(); return; } 部.選ぶ札(足ボ, { 題: '選んでいる絵を', 候補: [{ 名: '入れかえる', 字: '🔁' }, { 名: '残して、新しく貼る', 字: '⬇' }], 選んだ: function (n) { if (n === '入れかえる') 替(); else 足(); } }); }
    欄決().then(function () {
      if (漫か()) { if (!漫.準備()) return; if (漫.空き() < 物.length) { 知('X は 1つの投稿に4枚までだよ（漫画も1枚に数える）。減らしてからね'); return; } 始め(); 順に(function (b) { return 絵具.写に(b).then(function (o) { return 漫.写を足す(o); }).then(function (ok) { 見札.hidden = true; if (ok) 札を見せる('📎 投稿に付けたよ'); }); }); return; }
      if (チラか()) { var e = 選の絵(), 貼 = function () { 始め(); 順に(function (b) { return 絵係.物を置く(b).then(function (x) { 見札.hidden = true; return チラ().絵を足す(x, ''); }); }); }; if (!e) { 貼(); return; } 聞く(function () { 始め(); 順に(function (b) { return 絵係.物を置く(b).then(function (x) { 見札.hidden = true; return e.替える(x.名, x.w, x.h); }); }); }, 貼); return; }
      if (!R || !今窓 || !頁か()) { 知('ここには紙がないから貼れないよ。「これを見て直して」なら渡せるよ'); return; }
      var 番 = 選の番(), 項番 = 番 < 0 && 今項 && 項の番[今項] >= 0 ? 項の番[今項] : -1; if (番 < 0 && 項番 < 0 && 末) { 項番 = 末の番(); if (項番 >= 0) 知('いちばん下の まとまりに入れたよ。置く所を押してから入れると、そこに入るよ'); } if (番 < 0 && 項番 < 0) { 知('貼りたい所を、先にページで押してね。絵は残してあるよ'); return; }
      function 置(替) { return function () { 始め(); 順に(function (b) { return 絵を選ぶ(番 >= 0 ? 番 : 項番, 番 < 0, 替, b); }, 番 >= 0 ? 物.slice().reverse() : 物); }; }
      if (番 >= 0 && 選.名 === 'img' && !選.多 && !選.生) 聞く(置(true), 置(false)); else 置(false)();
    });
  }
  function 欄から(t, 品, 先) { if (!今品) return false; if (!欄書 && /^🖼 書庫の絵 /.test(t) && 絵つきか(t)) { 知('この絵で どうしてほしいか、ひとこと書いてね'); 欄へ(); return false; } if (欄書 && 先 !== 'ふ') { 書きを決める(); return false; } if (品 && 品.length) { if (!t || 絵つきか(t) && /^🖼 書庫の絵 /.test(t)) { 知('この絵を見て どうしてほしいか、ひとこと書いてね'); 欄へ(); return false; } 見せて頼む(t, 品, 先); return true; } if (先 === 'ふ') { ふせんを貼る(t); 書きかけを(今品.id, ''); return true; } 書きかけを(今品.id, ''); if (チラか() && チラ().話から(t, 道具.入力.絵の場所(t), 選の絵())) return true; 頼む(t); return true; }
  function 選の絵() { var i = 選 && 選.名 === 'img' && !選.多 ? 選の番() : -1, m = i < 0 ? null : /\ssrc="([^"]+)"/.exec(P.文.slice(R.要[i].始, R.要[i].内始 || R.要[i].開終)); return m ? { 名: m[1], 替える: 絵を替える } : null; } // チラシで選んでいる絵
  function 書きかけを(id, 字) { if (字) 書きかけ[id] = 字; else delete 書きかけ[id]; 蔵.書く('書きかけ' + 鍵尾, 書きかけ); }
  function 欄を替える() { if (続) { if (欄書) 欄書.変 = false; return; } if (宿か()) { var 控 = 宿の控え; 宿の控え = null; if (欄書) 宿欄.入れる(控 || ''); 欄書 = null; return; } 欄書 = null; 入.入れる(今品 ? 書きかけ[今品.id] || '' : ''); } // 書きかけは品ごと。別の品へ持ちこさない。自分で書き終えたら、頼みの書きかけに戻る

  function 誰() { var n = 蔵.読む('直す子', ''); return n && 道具.人柄.雑談(n) ? n : 設.相手(); }
  function 送り先を描く() {
    枠.送り先(!!欄書, 誰()); var 書 = !!欄書;
    ふボ.disabled = 書; var n = ふせん々(今品.id).length, 印 = ふボ.querySelector('.nyu-横の印'); 印.textContent = n; 印.hidden = !n;
  }
  // ---- 自分で書く: 選んだ文をもう一度押すと（または ✏ 直に書く）、その文が欄に入り、打つそばからページに出る。改行は欄の改行のまま、決めるのは送信ボタン（12-25 けんじ「チャットの画面だと送信ボタンがそのまま決定」「同じ部品使うのはどう？」）
  // 続 = 書いている途中で 大きさなどを替えた時。字はそこで1度しまい、替えたあと 同じ欄のまま続きを書く（欄の字にも キーボードにも触らない）
  var 欄書 = null, 決待 = [], 続 = null;
  function 続けて(する) {
    if (!欄書 || 漫か() || !今窓) return する(); if (!続) 続 = { 数: 0, 窓: 今窓 }; var z = 続; z.数++; return Promise.resolve(する()).catch(function () { }).then(function () { if (--z.数 || 続 !== z) return; 続きを書く(); setTimeout(function () { if (続 === z && !z.数) { 続 = null; 欄を替える(); 下を描く(); } }, 1500); });
  }
  function 続きを書く() { if (続 && !続.数 && 今窓 === 続.窓) 今窓.送る({ 欄書き: true }); }
  function 漫か() { return !!(今品 && 今品.種 === '漫画'); }
  // ---- 漫画は 宿の入力欄1本と 道具の2段（塊/道具の2段.js）で直す（12-30 頼まれた事）。宿欄 = 宿の入力欄を さわる口 {値, 入れる, 焦点, 荷を戻す, うすい字}（土台とチャットが渡す）
  var 二 = null, 宿欄 = null, 宿の控え = null, 名のってる = false, 列替え = '';
  function 漫の間() { return 漫か() && 見えてる && !覗; }
  function 二の間() { return 頁か() && 見えてる && !覗; } // 下の欄1本と道具2段で直す所（漫画・チラシ・サイト）
  function 宿か() { return !!宿欄 && 頁か(); }
  var 丸ごと = false; // 何も選ばずに「ぜんぶを選ぶ」・項目を押した時。この印がある間だけ、下の欄の言葉を ページへの頼みとして受ける
  function 欄の値() { return 宿か() ? 宿欄.値() : 欄.value; }
  function 欄入れる(t) { if (宿か()) 宿欄.入れる(t); else 入.入れる(t); }
  function 欄へ() { if (宿か()) 宿欄.焦点(); else 欄.focus(); }
  var 持ち = null; // 📤 の「サイトに置く」で持って来た絵。宿の欄がまだ来ていない時だけ あずかる
  function 荷を返す(品) { if (宿か()) 宿欄.荷を戻す(品); else 入.荷を戻す(品); }
  // 宿の欄に絵を付けた時に 絵の横へ出る手（紙に貼る・見て直して）。字を書いている間と漫画では出さない
  function 付けた絵の手() { return !頁か() || 欄書 || !P ? [] : [{ 字: '📄 紙に貼る', 押す: 紙に貼る }, { 字: '👀 これを見て直して', 押す: function (l, 空に) { if (!選 && !丸ごと) 頁ぜんぶ(); if (名のり口.受ける(宿欄.値(), l) === true) { 空に(); 宿欄.入れる(''); } } }]; }
  function 変を見る() { if (欄書 && 宿か() && !欄書.済) 欄書.変 = 宿欄.値() !== 欄書.元; return !!欄書 && 欄書.変; }
  function うすい字を渡す() { if (宿欄) 宿欄.うすい字(!二の間() ? '' : 欄書 ? 'ここに字を書いてね' : 漫か() && 選 && 選.漫 && 選.漫.うすい字 || (選 || 丸ごと ? 'どうする？' : '')); }
  var 名のり口 = { 欄だけ: true, 外へ: false, できる事: function () { return []; }, 見ている: function () { return { 画面: 漫か() ? '作業場の漫画' : チラか() ? '作業場のチラシ' : '作業場のサイト', 選び: 選 ? 選.字 : '' }; },
    欄を渡す: function (q) { if (q && 持ち) { q.荷を足す(持ち); 持ち = null; } if (!q && 宿欄 && 欄書) { 変を見る(); var t = 宿欄.値(); 宿欄.入れる(宿の控え || ''); 宿の控え = null; 入.入れる(t); } 宿欄 = q || null; if (q && q.荷の手) q.荷の手(付けた絵の手); if (q && q.変わった時) q.変わった時(function (t) { if (!欄書 || 欄書.済 || !漫か() && !今窓) return; 欄.value = t; 欄書.変 = t !== 欄書.元; if (漫か()) 漫.試し書き(t); else 今窓.送る({ 打つ: t }); }); if (q && 欄書) { 宿の控え = q.値(); q.入れる(欄.value); } else if (q && 頁か() && 書きかけ[今品.id] && !q.値()) { q.入れる(書きかけ[今品.id]); 書きかけを(今品.id, ''); } うすい字を渡す(); },
    // 宿の欄で送った言葉。true = 受けた／'待って' = 欄に残す／false = ふだんの話へ
    受ける: function (t, 荷) {
      t = String(t || ''); 荷 = 荷 || []; if (!二の間() || !P || !(選 || 欄書 || 丸ごと)) return false;
      if (欄書) { if (荷.length) { 知('字を書いている間は、絵は付けられないよ'); return '待って'; } 欄.value = t; if (漫か()) { 書き終える(t); return true; } 欄書.変 = t !== 欄書.元; 今窓.送る({ 打つ: t }); 欄書.済 = true; /* 送ったあと欄は空になる。その空を ページへ写さない */ 書きを決める(); return true; }
      if (!荷.length && 漫か() && 漫.欄を受ける(t)) return true;
      if (荷.some(function (x) { return !/^image\//.test(x.型 || ''); })) { 知('ここで渡せるのは 絵だけだよ。ほかの物は、✕ で外してから送ってね'); return '待って'; }
      return 欄から(t, 荷) ? true : '待って';
    } };
  function 書き終える(t) { var q = 欄書, 控 = 宿の控え; 欄書 = null; 宿の控え = null; setTimeout(function () { if (控 && 宿欄 && !宿欄.値()) 宿欄.入れる(控); }, 0); if (t === q.元) { 漫.書き終わり(); 下を描く(); return; } Promise.resolve(q.替える(t)).then(function (ok) { if (ok === false) { if (宿欄 && !宿欄.値()) 宿欄.入れる(t); 知('入らなかった字は、下の欄に残したよ'); } else 札を見せる('✏ 書きかえたよ'); 下を描く(); }); }
  function 漫を渡す() { return !漫か() || !P ? null : 漫.絵にする().then(function (q) { return fetch(q && q.e || 'data:,').then(function (r) { return r.blob(); }).then(function (b) { var 物 = P.文; try { 物 = JSON.parse(物); } catch (e) { 物 = {}; } return { 題: 今品.名, 文: 物.文 || '', 絵: q ? [b] : [], 印: 今品.id }; }); }); } // 帯の 📤
  function 漫外す() { if (選 && 選.漫 && 選.漫.種 === '全') 漫選んだ(null); else 漫.外す(); }
  // 右上の 📤 に、いま開いている物を言う（出す = 今()／入れる = する(物)）。中身が替わった時だけ言い直す
  var 渡の鍵 = null;
  function 塊を荷に(b, i, 名) { return new Promise(function (ok, ng) { var r = new FileReader(); r.onload = function () { ok({ b64: String(r.result).split(',')[1], 型: b.type || 'image/png', 名前: (名 || '絵') + (i ? '_' + (i + 1) : '') }); }; r.onerror = function () { ng({ わけ: '絵が読めなかったよ' }); }; r.readAsDataURL(b); }); }
  function 入れ物(物) { if (!物.絵.length) return Promise.reject({ わけ: '絵が無いから、ここには入れられないよ' }); return Promise.all(物.絵.map(function (b, i) { return 塊を荷に(b, i, 物.題); })).then(function (品) { 紙に貼る(品, function () { }, true); }); }
  function 渡の口() {
    if (棚の間()) return { 鍵: '棚', 口: { 無い: '棚の物を長押しで選んでから、押してね', 品々: 棚.選んだ, 今: function () { return null; } } };
    if (!見えてる || 覗 || !今品 || !頁か()) return { 鍵: '', 口: null };
    var この = 今品, 漫 = 漫か(), チ = チラか(), 鍵 = 漫 ? '漫画/' + この.漫 : チ ? 'チラシ/' + この.id.slice(-4) : 'サイト/品/' + この.id;
    return { 鍵: 鍵, 口: { 無い: '紙が開いてから、もう一度押してね', 鍵: 鍵, 入れる: { 種: 漫 ? ['絵', 'チラシ'] : ['絵', '漫画', 'チラシ'], する: 入れ物 }, 今: 漫 ? 漫を渡す : function () {
      if (!P || 今品 !== この) return null; if (チ) return チラ().絵たち(P.文).then(function (l) { return { 題: この.名, 文: '', 絵: l, 印: この.id }; });
      return { 題: この.名, 文: '', 絵: [], 品: [new File([P.文], この.名.replace(/[\\/:*?"<>|]+/g, ' ') + '.html', { type: 'text/html' })], 印: この.id };
    } } };
  }
  function 渡すを合わせる() { if (!設.渡す物) return; var q = 渡の口(); if (q.鍵 === 渡の鍵) return; 渡の鍵 = q.鍵; 設.渡す物(q.口); }
  function 名のりを合わせる() { 渡すを合わせる(); var b = 二の間(); if (b !== 名のってる) { 名のってる = b; var 有 = 設.名のりが変わった ? 設.名のりが変わった(b ? 名のり口 : null) : false; 品面.toggleAttribute('data-自分の欄', b && !有); } うすい字を渡す(); }
  function 二段を塗る() {
    var b = 二の間(), 棚中 = 棚の間(); if (棚 && !棚中) 棚.声を閉じる(); if (!二) { var 頁 = (b || 棚中) && 品面.closest('.土台-ページ'); if (頁) 二 = window.道具の2段(道具, 頁, { 名: '道具', 歩: function (向) { if (棚の間()) 棚.歩く(向); else 歩を動かす(向); }, 外す: function () { if (棚の間()) 棚.外す(); else 外す(); }, 題を押した: function (錨) { if (棚の間()) window.作業場の移る(錨); else 移る札(錨); } }); }
    品面.toggleAttribute('data-二段中', 頁か()); 名のりを合わせる(); if (!二) return; 二.見せる(b || 棚中); if (棚中) { var 戻進 = 棚.戻せる(); 二.歩(戻進[0], 戻進[1]); 二.題('🗄 作業場', ''); 二.塗る(棚.塗り()); return; } if (!b) return; if (!漫か()) { 頁の二段(); return; }
    二.歩(!!(P && P.歩), !!(P && P.歩 < P.歩み.length)); 二.題((今品.絵 || '🎞') + ' ' + 今品.名, 様字.textContent); if (!P) { 二.塗る({ 鍵: '待', 案内: '漫画を出しているよ…' }); return; }
    var 鍵 = [今品.id, 選 ? 選.字 : '', 面替え, 列替え, 欄書 ? '書' : ''].join('/'), 戻る = { 絵: '🧰', 字: '道具へ', 題: '道具に戻る', 押す: function () { 列替え = ''; 下を描く(); } };
    if (列替え === '言') { 二.塗る({ 鍵: 鍵, 名: 選 && 選.漫.名, 並び: [戻る].concat(漫の言葉.map(function (t) { return { 字: t, 押す: function () { var 前 = 欄の値().trim(); 欄入れる(前 ? 前 + '。' + t : t); if (!選) 漫ぜんぶ(); 列替え = ''; 下を描く(); 欄へ(); } }; })) }); return; }
    if (列替え === '子') { 二.塗る({ 鍵: 鍵, 印を見せる: true, 名: 選 && 選.漫.名, 並び: [戻る].concat(枠.子々().map(function (n) { return { 字: n, 題: n + 'に頼む', 描く: function (c) { 枠.顔を写す(c, n); }, 印: 誰() === n, 押す: function () { 蔵.書く('直す子', n); 列替え = ''; 下を描く(); 札を見せる(n + 'に頼むよ'); } }; })) }); return; }
    var 共 = [{ 絵: '💡', 字: '早い言葉', 押す: function () { 列替え = '言'; 下を描く(); } }, { 絵: '🙋', 字: '直す人', 題: '直す人（いまは ' + 誰() + '）', 押す: function () { 列替え = '子'; 下を描く(); } }, 前の案の品()], 尾 = [{ 絵: '▶', 題: 'プレビュー（完成した形だけ見る）', 押す: function () { 欄決().then(function () { 覗く(true); }); } }, { 絵: '📌', 題: 'ふせん（何も書かずに押すと、ふせんと仕上がりの表）', 押す: function () { var t = 欄書 ? '' : 欄の値().trim(); if (t) { ふせんを貼る(t); 欄入れる(''); } else 表を出す(); } }, { 絵: '➕', 字: '画像', 題: '画像を投稿に付ける', 押す: 絵を足す }, { 絵: '⋯', 題: 'ほか', 押す: ほか }];
    if (欄書) { var 書 = 漫.二段の(選.漫, '', function () { }); 二.塗る({ 鍵: 鍵, 名: 選.漫.名, 小: 書.小, 大: 書.大, 並び: [{ 絵: '✓', 字: '閉じる', 題: '直した字で閉じる', 主: true, 押す: function () { 欄決().then(下を描く); } }] }); return; }
    if (!選) { 二.塗る({ 鍵: 鍵, 案内: '絵・せりふ・コマを押してね', 並び: 尾.concat([漫.足せるか() && { 絵: '💬', 字: '吹き出しを足す', 押す: function () { if (漫.まん中を選ぶ()) { 面替え = '吹き出しを足す'; 下を描く(); } } }, { 絵: '🎞', 字: 'ぜんぶを選ぶ', 題: '漫画ぜんぶのことを頼む', 押す: 漫ぜんぶ }], 共) }); return; }
    var v = 漫.二段の(選.漫, 面替え, function (k) { 面替え = k; 下を描く(); }); v.鍵 = 鍵; v.名 = 選.漫.名;
    if (!v.印を見せる) { if (選.漫.直書き) v.並び.splice(v.書く所 || 0, 0, { 絵: '✏', 字: 選.漫.種 === '文' || 選.漫.種 === '題' ? '直に書く' : 'せりふ', 題: '直に書く', 押す: 直に書く }); v.並び = v.並び.concat(共, 尾); } 二.塗る(v);
  }
  var 漫の言葉 = ['オチを強くして', 'せりふを短くして', '表情をもっと大げさに', '構図に動きを付けて', 'はじめての人にも分かるようにして'];
  // ---- チラシとサイトの2段。選んだ物ごとの道具は 塊/チラシの手.js・塊/サイトの手.js、ここは どちらでも同じ所（字を書く・色・早い言葉・直す人・名札）だけ
  var 手々 = {}, 下板 = null;
  function 題の字() { return チラか() ? '🪧 ' + チラ().名は(今品) : (今品.絵 || (漫か() ? '🎞' : '🌐')) + ' ' + 今品.名; }
  function 頁の手() { var k = チラか() ? 'チラシ' : 'サイト'; return 手々[k] || (手々[k] = (k === 'チラシ' ? window.チラシの手 : window.サイトの手)(手の口())); }
  function 手を閉じる() { Object.keys(手々).forEach(function (k) { 手々[k].閉じた(); }); }
  function 手の口() {
    if (!下板) 下板 = window.下の板(道具, 品面);
    return { 道具: 道具, 部: 部, 要: 要, 芯: 芯, 当: 当, 知: 知, 札: 札を見せる, 板: 下板, 絵係: 絵係, チラ: チラ,
      今: function () { return { P: P, R: R, 選: 選, 番: 選の番(), 箱番: 箱番(), 品: 今品, 欄書: !!欄書, 今項: 今項 }; },
      替える: function (作, 訳, o) { o = o || {}; var この = 今品; return 続けて(function () { return 直列 = 直列.then(欄決から).then(function () {
        if (!P || !R || 今品 !== この) return false; var r = 作(P, R), 新 = r && typeof r === 'object' ? r.文 : r; if (typeof 新 !== 'string' || 新 === P.文) return false;
        var 渡 = { 守る: true, まとめる: o.まとめる }; if (r && typeof r.選番 === 'number') 渡.選番 = r.選番; else 渡.選始 = (R.要[選の番()] || {}).始;
        return 入れかえる(新, 訳, 渡).then(function (y) { if (y && y.こわれた) 知('その直しだとページがこわれるので、入れてないよ'); return y; });
      }).catch(function (e) { 知('直せなかったよ（' + わけ(e) + '）'); return false; }); }); },
      見た目を: function (決, 値, 訳) { if (typeof 値 !== 'function') { 見た目を(決, 値, 訳); return; } if (チラか()) 紙に(決, 値, 訳); else 形を(function (自) { var x = {}; x[決] = 値(自[決]); return x; }, 訳, '見/' + 決); },
      倍に: 倍に, 紙に: 紙に, 形を: 形を, 間を: 間を, 中の間を: 中の間を, 丸を: 丸を, 最初にそろえる: 最初にそろえる, 幅に: 幅に, 直に書く: 直に書く, 書くのをやめる: 書くのをやめる, 外す: 外す, ぜんぶ: 頁ぜんぶ,
      色の段: function (k) { 面替え = k; 下を描く(); }, 塊を: 塊を, 覗く: function () { 欄決().then(function () { 覗く(true); }); }, ほか: function (錨) { ほか(錨); },
      送る: function (x) { if (今窓) 今窓.送る(x); }, 描き直す: function () { 二段を塗る(); }, 絵を足す: 絵を足す, 絵を選ぶ: 絵を選ぶ, 仕上げか: 仕上げか, 仕上げる: 仕上げる,
      品々: function () { return 品々; }, 開く: 漫へ, 公開の品々: 公開の品々, 前の案: 前の案の品, 行き先の品: 行き先の品, 頁を足す: 頁を足す,
      チラシの: { 絵を替える: 絵を替える, 箱を: 箱を, 箱の倍: 箱の倍, 回す: 回す, 重なり: 重なり, 箱を消す: 箱を消す, 箱を増やす: 箱を増やす, 倍の行: 倍の行 } };
  }
  // つなぎ先に選べる 仲間のページ: 公開の道が無い物も、本の名（◯◯.html）で行き来できる
  function 行き先の品(u) { u = String(u || '').replace(/[?#].*$/, ''); if (!u || /^[a-z][a-z0-9+.-]*:|^\/\//i.test(u)) return null; try { u = decodeURIComponent(u); } catch (e) { } u = u.replace(/^\.\//, ''); return 品々.filter(function (x) { return x.本 && !x.公開 && x.本.replace(/\.md$/, '.html') === u; })[0] || null; }
  function 頁を足す(名) { 名 = String(名 || '').replace(/[\\/:*?"<>|`]/g, ' ').trim().slice(0, 30); return 名 ? 品を足す(名, 'ページ', true) : Promise.reject({ わけ: '名前が無い' }); }
  function 頁ぜんぶ() { 外す(); 丸ごと = true; 今項 = ''; 選 = null; 面替え = ''; 項々を描く(); 下を描く(); }
  function 名札の字() { return 選 ? 選.多 ? 選.多.length + 'こ' : 選.字 ? 短く(選.字, 26) : 絵の名(選.名) : 丸ごと ? 今項 ? 項名(今項) : チラか() ? 'チラシぜんぶ' : 'ページぜんぶ' : ''; }
  function 頁の言葉() { return チラか() ? ['もっと目立たせて', 'もっと短くして', 'やさしい言い方にして'] : ['もっと目立たせて', 'すっきりさせて', 'もっと短くして', 'やさしい言い方にして', 'かわいくして', '余白を整えて', '押したくなる言い方にして', '人柄が伝わるようにして', '高級感を出して', '固い言葉をやめて']; }
  function 頁のほかの手(錨) { // ⋯ の頭に足す、下の欄の頼みにかかわる物
    return [{ 名: '早い言葉から選ぶ', 字: '💡', 押す: function () { 列替え = '言'; 下を描く(); } }, { 名: '直す人（いまは ' + 誰() + '）', 字: '🙋', 押す: function () { 列替え = '子'; 下を描く(); } }, { 名: 'ふせんと仕上がりの表', 字: '📌', 押す: function () { var t = 欄書 ? '' : 欄の値().trim(); if (t) { ふせんを貼る(t); 欄入れる(''); } else 表を出す(); } }];
  }
  function 頁の二段() {
    二.歩(!!(P && P.歩), !!(P && P.歩 < P.歩み.length)); 二.題(題の字(), 様字.textContent); if (!P || !R) { 二.塗る({ 鍵: '待', 案内: 'ページを出しているよ…' }); return; }
    var 名 = 名札の字(), 鍵 = [今品.id, 名, 面替え, 列替え, 欄書 ? '書' : ''].join('/'), 戻る = { 絵: '🧰', 字: '道具へ', 題: '道具に戻る', 押す: function () { 列替え = 面替え = ''; 下を描く(); } };
    var 小 = 選 && { 題: '字を小さく', 押す: function () { 倍に('font-size', 1 / 1.1, '字の大きさ'); } }, 大 = 選 && { 題: '字を大きく', 押す: function () { 倍に('font-size', 1.1, '字の大きさ'); } };
    if (列替え === '言') { 二.塗る({ 鍵: 鍵, 名: 名, 並び: [戻る].concat(頁の言葉().map(function (t) { return { 字: t, 押す: function () { var 前 = 欄の値().trim(); 欄入れる(前 ? 前 + '。' + t : t); if (!選 && !丸ごと) 頁ぜんぶ(); 列替え = ''; 下を描く(); 欄へ(); } }; })) }); return; }
    if (列替え === '子') { 二.塗る({ 鍵: 鍵, 印を見せる: true, 名: 名, 並び: [戻る].concat(枠.子々().map(function (n) { return { 字: n, 題: n + 'に頼む', 描く: function (c) { 枠.顔を写す(c, n); }, 印: 誰() === n, 押す: function () { 蔵.書く('直す子', n); 列替え = ''; 下を描く(); 札を見せる(n + 'に頼むよ'); } }; })) }); return; }
    if (選 && (面替え === '色' || 面替え === '地')) { var 決 = 面替え === '色' ? 'color' : 'background', 訳 = 面替え === '色' ? '字の色' : '下の色';
      二.塗る({ 鍵: 鍵, 名: 名, 小: 小, 大: 大, 並び: [戻る].concat((選.色々 || P.色々 || []).concat([{ 名: '', 色: '#ffffff' }]).map(function (c) { return { 題: 訳 + ' ' + (c.名 || c.色), 描く: function (k) { 色を写す(k, c.色); }, 押す: function () { 見た目を(決, c.名 ? 'var(' + c.名 + ')' : c.色, 訳); } }; }), [{ 絵: '🎨', 字: '好きな色', 押す: function (b) { 色を聞く(b, function (v) { 見た目を(決, v, 訳); }); } }, { 字: '元の色', 押す: function () { 見た目を(決, null, 訳); } }]) }); return; }
    if (選 && 面替え === '字') { 二.塗る({ 鍵: 鍵, 名: 名, 案内: '下の札で、1行ずつ直せるよ', 並び: [戻る] }); return; }
    if (欄書) { var 寄 = function (v, 絵, 字) { return { 絵: 絵, 題: 字 + 'にそろえる', 印: !!(選 && 選.形 && (選.形.揃 === v || v === 'left' && 選.形.揃 === 'start')), 押す: function () { 見た目を('text-align', v, '字のそろえ'); } }; };
      二.塗る({ 鍵: 鍵, 名: 名, 小: 小, 大: 大, 並び: [{ 絵: '✓', 字: '決める', 題: '書いた字に決める', 主: true, 押す: 書きを決める }, { 絵: '✕', 字: 'やめる', 題: '書くのをやめて、元に戻す', 押す: 書くのをやめる }, 寄('left', '⇤', '左'), 寄('center', '↔', 'まん中'), 寄('right', '⇥', '右'), { 絵: 'B', 題: '太字', 印: !!(選 && 選.形 && +選.形.太 >= 600), 押す: function () { 見た目を('font-weight', +選.形.太 >= 600 ? '400' : '700', '字の太さ'); } }, { 絵: '🎨', 字: '色', 題: '字の色', 押す: function () { 面替え = '色'; 下を描く(); } }] }); return; }
    var v = 頁の手().塗り(); v.鍵 = 鍵 + '/' + (v.面 || ''); if (!v.名) v.名 = 名; if (!選 && !丸ごと) { v.並び = (v.並び || []).concat([{ 絵: '☑', 字: 'ぜんぶを選ぶ', 題: 'ぜんぶのことを頼む', 押す: 頁ぜんぶ }]); }
    v.並び = (v.並び || []).filter(Boolean); 二.塗る(v);
  }
  function 色を写す(k, 色) { k.width = k.height = 36; var c = k.getContext('2d'), 値 = /^var\(/.test(色) ? '#888' : 色; c.fillStyle = 値; c.fillRect(0, 0, 36, 36); c.strokeStyle = '#0004'; c.strokeRect(.5, .5, 35, 35); }
  function 色を聞く(錨, する) { var i = 要('input', '', 錨); i.type = 'color'; i.setAttribute('aria-label', '好きな色'); i.style.cssText = 'position:absolute;width:1px;height:1px;opacity:0'; i.onclick = function (e) { e.stopPropagation(); }; i.onchange = function () { する(i.value); i.remove(); }; i.click(); }
  function 頁の移る札(元) { var チ = チラか(), この = 今品; window.作業場の移る(元, [{ 字: '✎', 名: '名前を変える', 押す: function () { 道具.画面.字を聞く(チ ? 'チラシの名前は？' : 'ページの名前は？', チ ? チラ().名は(この) : この.名, function (名) { 名 = String(名 || '').replace(/[\\/:*?"<>|`]/g, ' ').trim().slice(0, 40); if (!名) return; 帳を変える('名/' + この.id, { 名: 名 }); if (!チ) この.名 = 名; 帯を描く(); }); } }, { 字: チ ? '🪧' : '🌐', 名: チ ? 'ほかのチラシ' : 'ほかのページ', 押す: function () { var l = (チ ? 品々 : 品々.filter(function (x) { return x.種 !== '項目だけ' && !入口か(x); })).filter(function (x) { return !(帳['片/' + x.id] || {}).片; }), 字 = function (x) { return (チ ? チラ().名は(x) : x.名); }; 部.選ぶ札(元, { 題: チ ? 'ほかのチラシへ移る' : 'ほかのページへ移る', 候補: l.map(function (x, i) { return { 名: (i + 1) + '　' + 字(x), 字: x === 今品 ? '✓' : チ ? '🪧' : x.絵 || '📄' }; }), 選んだ: function (n) { var x = l[parseInt(n, 10) - 1]; if (x && x !== 今品) 漫へ(x); } }); } }]); }
  function 漫ぜんぶ() { 漫.外す(); 選 = { 漫: { 名: '漫画ぜんぶ', 操作: [], 種: '全', 直書き: null }, 名: '漫画', 字: '漫画ぜんぶ', sg: -1 }; 面替え = ''; 下を描く(); }
  // 帯の題を押した時: ほかの漫画の縦の一覧と、題を直す
  // 題を押す = ほかの画面の縦の一覧。下に この漫画だけの手（題を直す・ほかの漫画）
  function 移る札(元) { if (!漫か()) { 頁の移る札(元); return; } window.作業場の移る(元, (P && 漫.足せるか() ? [{ 字: '✎', 名: '題を直す', 押す: function () { 欄決().then(function () { 漫.選ぶ({ 種: '題' }); setTimeout(直に書く, 30); }); } }] : []).concat([{ 字: '📚', 名: 'ほかの漫画', 押す: function () { ほかの漫画(元); } }]), '漫'); }
  function ほかの漫画(元) {
    var l = 漫.列(), 字 = function (x) { var n = (x.小 || '').match(/^\d+本目|^OKずみ/); return (n ? n[0] + '　' : '') + x.名; };
    部.選ぶ札(元, { 題: 'ほかの漫画へ移る', 候補: l.map(function (x) { return { 名: 字(x), 字: x === 今品 ? '✓' : x.絵 || '🎞' }; }), 選んだ: function (n) {
      var x = l.filter(function (x) { return 字(x) === n; })[0]; if (x && x !== 今品) 漫へ(x);
    } });
  }
  function 直に書く() {
    if (欄書 || !選 || 覗) { if (欄書) 欄へ(); return; } if (漫か()) { var 直書 = 選.漫.直書き; if (直書) { 欄の字(直書.値); 欄書.替える = 直書.替える; } else 知('ここは字が無い所だよ'); return; }
    if (選.書型 && 今窓) 今窓.送る({ 欄書き: true }); else if (字があるか()) { 面替え = '字'; 下を描く(); } else 知('ここは直に書けない所だよ。下に書いて頼んでね');
  }
  function 欄の字(t, 型) { if (typeof t !== 'string') return; if (続) { if (続.数) return; 続 = null; 欄書 = { 元: t, 変: false, 型: 型 || '' }; if (欄の値() !== t) { 欄書.変 = true; 今窓.送る({ 打つ: 欄の値() }); } 下を描く(); return; } 欄書 = { 元: t, 変: false, 型: 型 || '' }; if (宿か()) { 宿の控え = 宿欄.値(); 宿欄.入れる(t); 下を描く(); 宿欄.焦点(); return; } 入.入れる(t); 下を描く(); 欄.focus(); try { 欄.setSelectionRange(t.length, t.length); } catch (e) { } }
  function 欄決(やめ) { if (欄書 && 漫か()) { 変を見る(); var q = 欄書, t = 欄の値(); 欄を替える(); if (やめ || !q.変) 漫.書き終わり(); return やめ || !q.変 ? Promise.resolve() : Promise.resolve(q.替える(t)).then(function (ok) { if (ok === false && 今品 && !欄の値()) { if (!宿か()) 書きかけを(今品.id, t); 欄入れる(t); 知('入らなかった字は、下の欄に残したよ'); } }); } if (!欄書 || !今窓) return Promise.resolve(); return new Promise(function (ok) { 決待.push(ok); 今窓.送る({ 書き終える: やめ ? 'やめる' : true }); setTimeout(ok, 1500); }); }
  function 欄決済(遅) { var a = 決待; 決待 = []; if (a.length) setTimeout(function () { a.forEach(function (f) { f(); }); }, 遅 ? 50 : 0); }
  function 外す() { if (!漫か() && 丸ごと) { 丸ごと = false; 今項 = ''; 項々を描く(); 下を描く(); } if (漫か()) 漫外す(); else if (今窓) 今窓.送る({ 外す: true }); }
  function 書くのをやめる() { var 漫 = 漫か(); 欄決(true).then(function () { if (漫) 下を描く(); }); }
  function 書きを決める() {
    if (漫か() && 欄書.変) { var q = 欄書; q.替える(欄.value).then(function (ok) { if (!ok) return; if (欄書 === q) 欄を替える(); 下を描く(); 札を見せる('✏ 書きかえたよ'); }); return; }
    var 変 = 欄書.変, 改 = 欄書.型 === '台本' && /\n/.test((欄書.済 ? 欄.value : 欄の値()).trim()); 欄決().then(function () { if (漫か()) 下を描く(); if (改) 知('ここは動く所の字だから、改行は入れられなかったよ。改行も入れたい時は、下に書いて頼んでね'); else if (変) 札を見せる('✏ 書きかえたよ'); });
  }
  function 頁か() { return !!(今品 && 今品.種 !== '項目だけ'); }

  var 幅の順 = ['合', 'ス', 'パ'], 幅の字 = { 合: ['↔', '窓に合わせる'], ス: ['📱', 'スマホの幅'], パ: ['💻', 'パソコンの幅'] };
  function 広いか() { return (見.clientWidth || 台.clientWidth || 0) > 480; }
  function 今の幅() { return 幅 === '合' && !広いか() ? 'ス' : 幅; }
  function 幅を替える() { if (チラか()) { チラ幅 = { 合: 'ス', ス: 'パ', パ: '合' }[チラ幅]; 帯を描く(); 寸を合わせる(); 札を見せる(チラの字[チラ幅].join(' ')); return; } var 列 = 広いか() ? 幅の順 : ['ス', 'パ']; 幅 = 列[(列.indexOf(今の幅()) + 1) % 列.length]; 蔵.書く('幅2', 幅); 帯を描く(); 寸を合わせる(); 札を見せる(幅の字[幅].join(' ')); }
  function 帯を描く() {
    枠.戻る札を合わせる();
    if (!今品) return; 名字.textContent = (今品.絵 ? 今品.絵 + ' ' : '') + (漫か() && 漫.列().indexOf(今品) >= 0 ? '' : 今品.名); 覗ボ.hidden = !頁か(); 幅ボ.hidden = !頁か() || 漫か() || !広いか(); 幅ボ.firstChild.textContent = 幅の字[今の幅()][0]; 幅ボ.title = 'ページの幅: ' + 幅の字[今の幅()][1]; 名字.style.maxWidth = チラか() ? 'none' : ''; if (チラか()) { 名字.textContent = '🪧 ' + チラ().名は(今品); 幅ボ.hidden = false; 幅ボ.firstChild.textContent = チラの字[チラ幅][0]; 幅ボ.title = '見え方: ' + チラの字[チラ幅][1]; }
    戻ボ.disabled = !P || !P.歩; 進ボ.disabled = !P || P.歩 >= P.歩み.length; 戻ボ.hidden = !頁か() || (戻ボ.disabled && !広いか()); 進ボ.hidden = !頁か() || (進ボ.disabled && !広いか()); // せまい時は、押せる時だけ出して 道具に場所をゆずる
    様字.textContent = !P ? '' : P.しまい中 ? 'しまい中…' : P.文 !== P.同 ? (P.しまえない ? '端末だけ' : '') : '';
    if (二 && 二の間()) { 二.題(題の字(), 様字.textContent); 二.歩(!!(P && P.歩), !!(P && P.歩 < P.歩み.length)); }
  }
  // ---- プレビュー: 枠も板も消して、完成した形だけ。お試しもリンクも動く
  var 覗帯 = 要('div', 'sg-覗帯', 品面); 覗帯.hidden = true; 部.ボタン(覗帯, { 絵: '✏', 字: '編集に戻る', 形: '送る', 押す: function () { 覗く(false); } });
  var 覗幅 = 要('span', 'sg-覗幅', 覗帯), 覗公 = 要('span', 'sg-覗公', 覗帯); // サイトに出すボタン: 全部の項目に印がそろうと、同じ所の「仕上げ あと○つ」と入れかわる（12-27 けんじ）
  function 覗の公開を描く() { 覗公.textContent = ''; if (!覗 || !今品 || !今品.公開 || !公開の品々().length) return; var n = 仕残り().length, b = 部.ボタン(覗公, n ? { 字: '仕上げ あと' + n + 'つ', 形: '小', 押す: function () { 残りを見せる(b, 覗の公開を描く); } } : { 絵: '🌐', 字: 'サイトに出す', 形: '小', 押す: function () { そこへ('公開'); } }); b.setAttribute(n ? 'data-残り' : 'data-出す', n || ''); }
  function 覗の幅を描く() { 覗の公開を描く(); 覗幅.textContent = ''; if (漫か()) return; if (チラか()) { ['合', 'ス', 'パ'].forEach(function (k) { var b = 部.ボタン(覗幅, { 絵: チラの字[k][0], 形: '小', 題: チラの字[k][1], 押す: function () { チラ幅 = k; 覗の幅を描く(); 寸を合わせる(); } }); b.setAttribute('aria-pressed', チラ幅 === k ? 'true' : 'false'); }); var 出ボ = 部.ボタン(覗公, { 絵: '🖨', 字: '印刷・保存', 形: '小', 押す: function () { チラ().出す札(出ボ); } }); return; } (広いか() ? 幅の順 : ['ス', 'パ']).forEach(function (k) { var b = 部.ボタン(覗幅, { 絵: 幅の字[k][0], 形: '小', 題: 幅の字[k][1], 押す: function () { 幅 = k; 蔵.書く('幅2', k); 覗の幅を描く(); 寸を合わせる(); 札を見せる(幅の字[k].join(' ')); } }); b.setAttribute('aria-pressed', 今の幅() === k ? 'true' : 'false'); }); }
  function 覗く(b) { if (b === 覗 || (b && !頁か())) return; 覗 = b; if (b) { 表を閉じる(); 前を片づける(); } 帯.hidden = 下.hidden = b; 項々を描く(); 入.マを止める(); 覗帯.hidden = !b; if (b) 覗の幅を描く(); else { 覗の公開を描く(); 帯を描く(); } 様 = b ? '触る' : '選ぶ'; if (漫か()) 漫.プレビュー(b); if (今窓) { if (b) 今窓.送る({ 外す: true }); 今窓.送る({ 様: 様 }); } if (!b) { 下を描く(); if (今窓 && 今窓.動いた) ページを出す(); } 二段を塗る(); 寸を合わせる(); }
  function 項々を描く() {
    項列.textContent = ''; if (!今品) return; if (漫か()) { 項列.hidden = true; return; } var a = 項目々(今品); 項列.hidden = 覗 || !頁か() || !a.length;
    a.forEach(function (x) { var d = 済か(今品.id, x.id, 'デ'), n = 済か(今品.id, x.id, '内'), b = 要('button', 'sg-項', 項列, x.名); b.type = 'button'; b.setAttribute('aria-pressed', 今項 === x.id ? 'true' : 'false'); b.setAttribute('data-項', x.id); if (d && n) b.setAttribute('data-済', ''); 要('i', '', b, d && n ? '✓✓' : d ? '🎨✓' : n ? '✍✓' : ''); b.onclick = function () { 項を選ぶ(x.id); }; });
  }
  function 項を選ぶ(id) { 今項 = id; 丸ごと = true; 選 = null; 面替え = ''; 項々を描く(); 下を描く(); var b = 項列.querySelector('[data-項="' + id + '"]'); if (b) 項列.scrollLeft = b.offsetLeft - (項列.clientWidth - b.offsetWidth) / 2; if (今窓) 今窓.送る({ 項目へ: id }); }
  function 項名(id) { var x = 今品 && 項目々(今品).filter(function (y) { return y.id === id; })[0]; return x ? x.名 : ''; }

  // ================= 🪧 チラシ: 面と 型・素材・出す は 塊/作業場のチラシ.js。ここは 作業場の同じ窓・同じ直し方へのつなぎ
  var チラの字 = { 合: ['↔', '幅に合わせる'], ス: ['🔍', '大きく'], パ: ['⛶', '1枚ぜんぶ'] };
  function チラか() { return !!(今品 && 今品.形 === 'チラシ'); }
  function 計画へ(n) { if (計画 === n) return; if (帳針) 帳をしまう(); 計画 = n; 写しを読む(); 読めない = 読めない細 = ''; }
  function チラ() {
    return チラ係 || (チラ係 = window.作業場のチラシ.作る({ 道具: 道具, 蔵: 蔵, 呼ぶ: 呼ぶ, 根: 根, 段: 頭道.concat([チラ名]), 知: 知, 戻る: function () { そこへ('組/スライド'); }, 上へ: function () { 家面.scrollTop = 0; }, 品々: function () { return 計画 === チラ名 ? 品々 : []; }, 本々: function () { return 計画 === チラ名 ? 本々 : []; },
      様子: function () { return 読めない ? '保管庫が読めなかったよ（' + 読めない + '）。🔄 でもう一度' : ''; }, 読み直す: 読み直す, 開く: 品を開く, 足した: チラを足した, 絵を読む: function (名) { return 絵係.読む({}, 名).then(function (b) { if (!b) throw { わけ: '絵が読めない' }; return b; }); }, 絵の鍵: function (名) { return '作業場/' + 頭道.concat([チラ名], 名.split('/')).join('/') + '@1'; },
      頼む: function (t) { if (今品) 頼む(t); }, 書庫の絵: function (x) { var 作 = x.段[0] === '@作品箱'; return 呼ぶ('書庫の絵', { 根: 作 ? 'w:now' : 根, 道: x.段.slice(作 ? 1 : 0).concat([x.名]) }, { ms: 90000 }).then(function (r) { return r && typeof r.b64 === 'string' ? 道具.荷物.b64から(r.b64, r.型 || r.mime || 'image/webp') : null; }); },
      絵を置く: function (b, 枚) { return 絵係.物を置く(b, 枚); }, 端末の絵: function () { return new Promise(function (ok) { 絵係.選ぶ(function (o) { 見札.hidden = true; ok(o); }, function () { 札を見せる('🖼 画像を小さくしているよ…'); }); }); }, 重ね先: function () { 台.style.position = 'relative'; return 台; }, 今: チラの今, 入れる: function (新, 訳) { var a = P.文, i = 0; while (i < a.length && a.charAt(i) === 新.charAt(i)) i++; var r2 = 芯.読む(新), n = -1; r2.要.forEach(function (x, k) { if (x.始 <= i && i < x.開終) n = k; }); if (n >= 0 && r2.要[n + 1] && r2.要[n + 1].親 === n && r2.要[n + 1].名 === 'p') n++; /* 足した文字は、すぐ書きかえられるように 行の方を選ぶ */ 直列 = 直列.then(function () { return 入れかえる(新, 訳, { 選番: n }); }); },
      帳: function (k) { return 帳[k]; }, 帳を変える: 帳を変える }));
  }
  function チラの今() { if (!P) return {}; var 高 = window.チラシの手.紙の寸(P.文).h, 窓高 = 今窓 ? 今窓.枠.offsetHeight : 600, 目 = (P.位 || 0) + 窓高 / 2, 頁 = 選 && 選.置 ? 選.置.頁 : Math.max(0, Math.floor(目 / (高 + 16))); return { 品: 今品, 文: P.文, 頁: 頁, 中: Math.max(120, Math.min(高 - 120, 目 - 頁 * (高 + 16))) }; }
  function チラへ(k) { // 'チラシ'・'チラシ#型'・'チラシ/品/<id>'・それ以外（作業場の一覧など へ戻る）
    var 元 = String(k).split('#')[0].split('/'), 端 = String(k).split('#')[1] || ''; return 欄決().then(function () {
      if (元[0] !== チラ名) { if (今品) 閉じる(true); 声中 = ''; 計画へ(前計画 || String(蔵.読む('計画', '') || '')); 家を描く(); 読み直す(); if (k) そこへ(k); return; }
      if (声中 !== チラ名) { if (今品) 閉じる(true); 前計画 = 計画; 声中 = チラ名; 計画へ(チラ名); 読み直す(); } if (覗 && 端 !== '覗') 覗く(false); if (表面 && !表面.__置 && 端 !== '表') 表を閉じる();
      var x = 元[1] === '品' ? チラを探す(元[2]) : null; if (元[1] === '品' && !x) 開待 = 元[2]; if (x) { if (今品 !== x) 品を開く(x); return; } if (今品) 閉じる(true); else { 家を描く(); if (端 !== '型' && チラ().型か()) チラ().面(null, ''); }
    });
  }
  var 開待 = ''; function チラを探す(k) { return 品を探す(k) || 品々.filter(function (x) { return x.id.slice(-4) === k; })[0]; } // 書庫の棚からは 終わりの4字で来る。まだ一覧が届いていなければ、届いてから開く
  function チラを足した(x, 文) { // 端末に置いて すぐ開く。保管庫へは 裏で（届くまで何度でも）
    var 生 = 芯.包む(文), p = { id: x.id, 文: 文, 同: 文, 生: 生, 版: '', 歩み: [], 歩: 0, 始め: Date.now(), 位: 0, 作中: true }; 品々.push(x); 手元[チラ名 + '/' + x.id] = p; 紙を覚える(p); 写しを書く(); 品を開く(x);
    チラ().書く('品_' + x.名 + '_' + x.id.slice(-4), '# 品の札\n\n```json\n' + JSON.stringify([x], null, 1) + '\n```\n', x.id + 'f', {}); チラ().書く(x.本.replace(/\.md$/, ''), 生, x.id + 'p', {}).then(function (r) { p.作中 = false; if (r.名) x.本 = r.名; p.版 = r.版 || ''; 紙を覚える(p); if (p.文 !== p.同) あとでしまう(p); });
  }
  function チラのほか() {
    部.選ぶ札(他ボ, { 題: チラ().名は(今品), 候補: 頁のほかの手().concat([{ 名: '名前を変える', 字: '✏' }, { 名: '変えた順（前の形）', 字: '🕘' }, { 名: '保管庫の新しい形を読む', 字: '🔄' }, { 名: 'このチラシを片づける', 字: '🗄' }]), 選んだ: function (n, x) {
      if (x && x.押す) { x.押す(); return; }
      if (/^変えた/.test(n)) 前の形(); else if (/^保管庫/.test(n)) 品を開く(今品); else if (/片づける$/.test(n)) { var x = 今品; 閉じる(true); 帳を変える('片/' + x.id, { 片: true }); 家を描く(); 部.選ぶ札(家面, { 題: '一覧から外したよ（消していないよ）', 所: 'まん中', 候補: [{ 名: '元に戻す', 字: '↶' }, { 名: 'このままでいい', 字: '✓' }], 選んだ: function (m) { if (/^元/.test(m)) { 帳を変える('片/' + x.id, { 片: false }); 家を描く(); } } }); }
      else 道具.画面.字を聞く('チラシの名前は？', チラ().名は(今品), function (名) { 名 = String(名 || '').replace(/[\\/:*?"<>|`]/g, ' ').trim().slice(0, 40); if (名) { 帳を変える('名/' + 今品.id, { 名: 名 }); 帯を描く(); } });
    } });
  }
  // 紙は いつも A4 の幅で並べ、窓に合わせて縮めて見せる。大きく の時は 枠の中が縦にも横にも動く
  function チラの寸を(f) { var w = 見.clientWidth || 360, h = 見.clientHeight || 480, 寸 = window.チラシの手.紙の寸(P ? P.文 : ''), W = 寸.w, H = 寸.h, 合 = Math.min(1, w / W), s = チラ幅 === 'パ' ? Math.min(1.2, w / W, h / H) : チラ幅 === 'ス' ? Math.max(1, 合 * 1.5) : 合, 枠W = チラ幅 === 'パ' ? W : Math.max(W, Math.ceil(w / s)); if (チラ幅 === 'ス') 枠W = Math.ceil(w / s); f.style.width = 枠W + 'px'; f.style.height = Math.ceil(h / s) + 'px'; f.style.transform = s === 1 ? 'none' : 'scale(' + s + ')'; f.style.left = Math.max(0, Math.round((w - 枠W * s) / 2)) + 'px'; }
  // 指で動かした・大きさを変えた（ページの中では もう動いている）
  function 置いた(z) { 続けて(function () { 直列 = 直列.then(欄決から).then(function () { var x = R && R.要[z.sg]; if (!x) return; return 入れかえる(芯.見た目を替える(P.文, x, z.決), z.大 ? '大きさ' : '置く所', { まとめる: z.鍵 ? '置/' + z.sg : undefined, 守る: true, 選始: (R.要[選の番()] || {}).始 }); }).catch(function () { }); return 直列; }); }
  // 選んだ所の中で、その決めを自分で持っている札ぜんぶに。字は 行と 色ちがいの字が別の札なので、まとめて替えないと 一部だけ残る
  function 紙の的(決) {
    var 出 = [], 上 = 決 === 'background' || 決 === 'border-radius'; (選.多 || [選]).forEach(function (y) { var 番 = y.sg, x = R.要[番]; if (!x) return; if (上) { var z = 番; while (z >= 0 && !/(^|\s)oki(\s|$)/.test(類は(z))) z = R.要[z].親; 出.push(z < 0 ? 番 : z); return; } var 中 = []; R.要.forEach(function (e, i) { if (e.始 >= x.始 && e.終 <= x.終 && (決 in 芯.自分の決め(P.文, e))) 中.push(i); }); if (!中.length && /^(text-align|line-height)$/.test(決)) { var u = 番; while (u >= 0 && !/^(p|td)$/.test(R.要[u].名)) u = R.要[u].親; if (u >= 0) 中 = [u]; } 出 = 出.concat(中.length ? 中 : [番]); });
    return 出.filter(function (n, i, a) { return a.indexOf(n) === i; }).sort(function (a, b) { return b - a; });
  }
  function 類は(番) { var a = R.要[番].属.filter(function (y) { return y.名 === 'class'; })[0]; return a ? String(P.文.slice(a.始, a.終)).replace(/^class\s*=\s*["']?|["']$/g, '') : ''; }
  function 紙に(決, 作, 訳) { return 続けて(function () { return 直列 = 直列.then(欄決から).then(function () { if (!選 || !P || !R) return; var h = P.文; 紙の的(決).forEach(function (i) { var 今 = 芯.自分の決め(P.文, R.要[i]), v = 作(今[決] || (決 === 'font-size' ? 選.形.字 : undefined)), o = {}; if (v === undefined || v === null && 決 === 'font-size') return; o[決] = v; if (決 === 'background') o['background-color'] = null; h = 芯.見た目を替える(h, R.要[i], o); }); var 前長 = h.length; if (決 === 'font-family') h = 書体の札を(h); return 入れかえる(h, 訳, { まとめる: '紙/' + 決 + 選の番(), 守る: true, 選始: (R.要[選の番()] || {}).始 + h.length - 前長 }); }).catch(function () { }); }); }
  function 書体の札を(h) { var u = window.紙の頁.書体の口(window.紙の頁.使う書体(h)).replace(/&/g, '&amp;'), 札 = '<link rel="stylesheet" href="' + u + '">'; if (!u) return h; return /<link rel="stylesheet" href="https:\/\/fonts\.googleapis[^>]*>/.test(h) ? h.replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis[^>]*>/, 札) : h.replace(/<style/, 札 + '\n<style'); }
  function 箱番() { return 選 && 選.置 ? 選.置.sg : -1; }
  function 箱を(作, 訳) { return 続けて(function () { return 直列 = 直列.then(欄決から).then(function () { var i = 箱番(); if (i < 0 || !P || !R || !R.要[i]) return; return 入れかえる(芯.見た目を替える(P.文, R.要[i], 作(芯.自分の決め(P.文, R.要[i]))), 訳, { まとめる: '箱/' + 訳 + i, 守る: true, 選始: (R.要[選の番()] || {}).始 }); }).catch(function () { }); }); }
  function 箱の倍(n) { 箱を(function (自) { var w = parseFloat(自.width) || 選.置.w, h = parseFloat(自.height) || 選.置.h, x = parseFloat(自.left) || 0, y = parseFloat(自.top) || 0; return { width: +(w * n).toFixed(1) + 'px', height: +(h * n).toFixed(1) + 'px', left: +(x - w * (n - 1) / 2).toFixed(1) + 'px', top: +(y - h * (n - 1) / 2).toFixed(1) + 'px' }; }, '大きさ'); }
  function 回す(度, 裏) { 箱を(function (自) { var t = 自.transform || '', r = +((/rotate\((-?[\d.]+)deg\)/.exec(t) || [0, 0])[1]) + 度, s = /scaleX\(-1\)/.test(t) !== !!裏, 新 = (r % 360 ? 'rotate(' + r % 360 + 'deg)' : '') + (s ? ' scaleX(-1)' : ''); return { transform: 新.trim() || null }; }, 裏 ? '左右の向き' : '傾き'); }
  function 重なり(前) { 続けて(function () { return 直列 = 直列.then(欄決から).then(function () { var i = 箱番(); if (i < 0 || !R.要[i]) return; var x = R.要[i], 親 = R.要[x.親], 札 = P.文.slice(x.始, x.終), 抜 = P.文.slice(0, x.始) + P.文.slice(x.終), 所 = 前 ? 親.内終 - 札.length : 親.開終, h = 抜.slice(0, 所) + 札 + 抜.slice(所), r2 = 芯.読む(h), n = -1; r2.要.forEach(function (e, k) { if (e.始 === 所 && n < 0) n = k; }); 面残 = 面替え; return 入れかえる(h, 前 ? 'いちばん前へ' : 'いちばん後ろへ', { 選番: n }); }).catch(function () { }); }); }
  function 箱を消す() { var i = 箱番(), 一人 = i >= 0 && 選.名 !== 'img' && R.要.filter(function (e) { return e.親 === i; }).length <= 1; 続けて(function () { return 直列 = 直列.then(欄決から).then(function () { var k = 一人 || 選の番() < 0 ? i : 選の番(); if (k < 0 || !R.要[k]) return; return 入れかえる(当.消す(P.文, R.要[k]), '消した').then(function (y) { if (y === true) { 知('消したよ。↶ で戻せるよ'); if (今窓) 今窓.送る({ 外す: true }); } }); }).catch(function () { }); }); }
  function 箱を増やす() { 続けて(function () { return 直列 = 直列.then(欄決から).then(function () { var i = 箱番(); if (i < 0) return; var x = R.要[i], 札 = P.文.slice(x.始, x.終), h = P.文.slice(0, x.終) + 札 + P.文.slice(x.終), r2 = 芯.読む(h), n = -1; r2.要.forEach(function (e, k) { if (e.始 === x.終 && n < 0) n = k; }); if (n < 0) return; var 自 = 芯.自分の決め(h, r2.要[n]); h = 芯.見た目を替える(h, r2.要[n], { left: (parseFloat(自.left) || 0) + 24 + 'px', top: (parseFloat(自.top) || 0) + 24 + 'px' }); return 入れかえる(h, '複製した', { 選番: n }); }).catch(function () { }); }); }
  function 絵を替える(名, w, h) { 続けて(function () { return 直列 = 直列.then(欄決から).then(function () { var i = 選の番(); if (i < 0) return; var 自 = 芯.自分の決め(P.文, R.要[i]), t = 自['object-fit'] || !parseFloat(自.width) ? P.文 : 芯.見た目を替える(P.文, R.要[i], { height: +(parseFloat(自.width) * h / w).toFixed(1) + 'px' }); return 入れかえる(絵具.替える(t, 芯.読む(t), i, 名, w, h), '絵を入れかえた', { 選番: i }); }).catch(function () { }); }); }
  // 下の1段に並べる物の一覧は ここだけ（並べ方は 骨組みの部品「ボタンの列」。出るのは多くて4つ、奥 と 危 は ⋯ の中。続 = 押しても ⋯ を開いたままにする物）
  function 紙の並び() {
    function 品(絵, 字, 題, 押す, 足) { var o = { 絵: 絵, 字: 字, 題: 題 || 字, 押す: 押す }, k; for (k in (足 || {})) o[k] = 足[k]; return o; } var 奥 = { 奥: true }, 続 = { 奥: true, 続: true };
    function 中から(題, 並) { return function (b) { 部.選ぶ札(b, { 題: 題, 候補: 並.map(function (x) { return { 字: x[0], 名: x[1] }; }), 選んだ: function (n) { 並.forEach(function (x) { if (x[1] === n) x[2](); }); } }); }; } function 寄(v) { return function () { 見た目を('text-align', v, '寄せ方'); }; }
    if (!選) return [品('🖨', '印刷・保存', '', function (b) { チラ().出す札(b); }, { 主: true }), 品('🔤', '文字', '文字を足す', function () { チラ().文字を足す(); }), 品('🖼', '絵', '絵を足す', function (b) { チラ().足す札(b, null); }), 品('🧩', '型にする', '', function () { チラ().型にする(); })];
    var 絵か = 選.名 === 'img', 図か = 選.名 === 'svg', 字か = !絵か && !図か && !!選.字, 箱か = 箱番() >= 0, 前案 = 前の案の品(), 出 = [];
    if (選.書型 && 字か) 出.push(品('✏', '書く', '字を書きかえる', 直に書く, { 主: true })); if (絵か) 出.push(品('🔁', '入れかえる', '', function (b) { var e = 選の絵(); チラ().足す札(b, 絵を替える, e && e.名); }, { 主: true }));
    if (字か) 出.push(品('A−', '小さく', '字を小さく', function () { 倍に('font-size', 1 / 1.1, '字の大きさ'); }), 品('A＋', '大きく', '字を大きく', function () { 倍に('font-size', 1.1, '字の大きさ'); }), 品('🎨', '色', '字の色', function () { 面替え = '色'; 下を描く(); }));
    else if (箱か) 出.push(品('➖', '小さく', '', function () { 箱の倍(1 / 1.1); }), 品('➕', '大きく', '', function () { 箱の倍(1.1); }));
    if (前案) 出.push(品('🕘', '前の案', 前案.題, 前案.押す, 奥));
    if (字か) 出 = 出.concat([品('🅰', '書体', '', function (b) { チラ().用意().then(function () { 部.選ぶ札(b, { 題: 'どの字にする？', 候補: window.紙の頁.書体々.map(function (x) { return { 名: x.名, 書: x.書体 }; }), 選んだ: function (n, x) { 紙に('font-family', function () { return window.紙の頁.書体の列(x.書); }, '書体'); } }); }); }, 奥), 品('𝗕', '太さ', '', function () { 見た目を('font-weight', +選.形.太 >= 600 ? '400' : '700', '字の太さ'); }, 続),
      品('☰', '寄せ方・行', '寄せ方と行の間', 中から('寄せ方と行の間', [['⇤', '左に寄せる', 寄('left')], ['↔', 'まん中に寄せる', 寄('center')], ['⇥', '右に寄せる', 寄('right')], ['↕', '行を広く', function () { 倍の行(1.1); }], ['⇕', '行を狭く', function () { 倍の行(1 / 1.1); }]]), 続)]);
    if (!絵か && !図か) 出.push(品('🟨', '下の色', '', function () { 面替え = '地'; 下を描く(); }, 奥));
    if (箱か) 出 = 出.concat([品('⧉', '複製', '', 箱を増やす, 奥), 品('⬆', '重ね方・向き', '', 中から('重ね方と向き', [['⬆', 'いちばん前へ', function () { 重なり(true); }], ['⬇', 'いちばん後ろへ', function () { 重なり(false); }], ['↺', '左にかたむける', function () { 回す(-5); }], ['↻', '右にかたむける', function () { 回す(5); }]].concat(絵か || 図か ? [['⇋', '左右を逆に', function () { 回す(0, true); }]] : [])), 続)], 絵か ? [品('⭕', 'まるく切る', 'まるく切りぬく', function () { 箱を(function (自) { return 自['border-radius'] === '50%' ? { 'border-radius': null, 'object-fit': null } : { 'border-radius': '50%', 'object-fit': 'cover', height: parseFloat(自.width) + 'px' }; }, 'まるく切りぬき'); }, 続)] : []);
    if (選.上へ && 箱番() !== 選の番()) 出.push(品('⤢', 'まわりごと', 'ひとつ外側の囲みを選ぶ', function () { 今窓.送る({ 親へ: true }); }, 奥)); return 出.concat([品('✕', '選ばない', '選ぶのをやめる', 外す, 奥), 品('🗑', '消す', '', 箱を消す, { 危: true })]);
  }
  function 字の品々() { return [{ 字: 'A−', 題: '字を小さく', 押す: function () { 倍に('font-size', 1 / 1.1, '字の大きさ'); } }, { 字: 'A＋', 題: '字を大きく', 押す: function () { 倍に('font-size', 1.1, '字の大きさ'); } }, { 絵: '🎨', 題: '字の色', 押す: function () { 面替え = '色'; 下を描く(); } }]; }
  function 並べて描く(列, 品々) { 品々.forEach(function (x) { var o = { 題: x.題, 押す: function () { x.押す(b); } }; if (x.絵) o.絵 = x.絵; if (x.字) o.字 = x.字; var b = 部.ボタン(列, o); }); }
  function 字の道具(列) { if (面替え === '色') 見た目の道具(列); else 並べて描く(列, 字の品々()); }
  function 紙の道具(列) {
    if (選 && (面替え === '色' || 面替え === '地')) { 見た目の道具(列); return; } var 続く = 面替え === '紙ほか';
    var ボ = window.ボタンの列.作る(紙の並び().map(function (x) { var o = {}, k; for (k in x) o[k] = x[k]; o.押す = function (ev) { var b = ev.currentTarget; 面替え = x.続 ? '紙ほか' : ''; x.押す(b.getClientRects().length ? b : ボ.箱); }; return o; }), { 名: 選 ? '選んだ所の直し方' : 'このチラシにする事' });
    ボ.箱.style.cssText = 'flex:1 1 100%;width:100%;--ボタンの高さ:48px'; ボ.箱.lastChild.style.cssText = 'max-height:34vh;overflow-y:auto'; 列.appendChild(ボ.箱); if (選 && 続く) ボ.開く(true); }
  function 倍の行(n) { 紙に('line-height', function (今) { return parseFloat(今) ? String(+(parseFloat(今) * n).toFixed(2)) : null; }, '行の間'); }

  // ================= 品を開く・閉じる
  function 品を開く(x) {
    if (入口か(x)) { 設.部屋へ(x.開く); return; }
    var 替 = 今品 !== x; 今品 = x; if (!漫役) 設.足あと((計画 === チラ名 ? 'チラシ/' : '') + '品/' + x.id); if (window.棚の跡 && 棚の名(計画, x.id)) window.棚の跡(棚の名(計画, x.id)); if (替 || 欄書) 欄を替える(); 枠.流の位(0); P = null; R = null; 選 = null; 結 = null; 結列 = []; 紙試 = {}; 面替え = 列替え = ''; 丸ごと = false; 手を閉じる(); 様 = '選ぶ'; 今項 = ''; 項の番 = {}; if (覗) { 覗 = false; 帯.hidden = 下.hidden = false; 覗帯.hidden = true; } 窓を片づける(); 家面.hidden = true; 品面.hidden = false; 品面.style.display = 'flex'; 表を閉じる(); 帯を描く(); 項々を描く(); 項列.scrollLeft = 0; 見.hidden = !頁か(); 蔵.書く('今' + 鍵尾, { 計画: 計画, 品: x.id, 時: Date.now() }); if (漫か()) 最漫 = x.id; 戻る札.title = 漫役 ? '発信の一覧へ' : '品の一覧へ'; 戻る札.setAttribute('aria-label', 戻る札.title);
    if (漫か()) { 漫を開く(x); return; } if (!頁か()) { 今項 = (項目々(x)[0] || {}).id || ''; 表を出す(true); 下を描く(); return; }
    下を描く(); 幕('ページを出しているよ…'); var この = x;
    var 端 = 手元[計画 + '/' + x.id] ? Promise.resolve(手元[計画 + '/' + x.id]) : Promise.resolve(蔵.奥を読む('紙/' + 計画 + '/' + x.id)).catch(function () { return null; });
    端.then(function (c) {
      if (今品 !== この) return; if (c && typeof c.文 === 'string') { P = 歩みを持たせる(c); P.しまい中 = false; 手元[計画 + '/' + x.id] = P; 鎖を開く(); ページを出す(); }
      function 聞く(新) { if (P && P.作中) return Promise.resolve(); return 呼ぶ('書庫の本', { 根: 根, 道: 棚の道([x.本]), 版: P ? P.版 : '' }, { 新しく: 新 }).then(function (r) {
        if (今品 !== この) return; if (r.写しで) 知('今は少し前の写しで開いているよ（' + わけ(r.写しで) + '）'); if (r.同じ === true) { 溜まりを見る(); return; } var h = 芯.ほどく(r.文); if (!h || r.途中) throw { わけ: 'ページの元の形が読めない' };
        if (!P) { P = { id: x.id, 文: h.中, 同: h.中, 生: r.文, 版: r.版 || '', 歩み: [], 歩: 0, 始め: Date.now(), 位: 0 }; 手元[計画 + '/' + x.id] = P; 鎖を開く(); ページを出す(); }
        else if (r.文 !== P.生 && !(+String(r.版).split(':')[0] < +String(P.版).split(':')[0])) よその形を受ける(P, r.文, r.版);
        紙を覚える(P); 溜まりを見る();
      }); }
      return P ? 聞く(true) : 聞く(false).catch(function () { }).then(function () { return 今品 === この ? 聞く(true) : null; }); // はじめての端末: 門の写しで先に見せて、裏で新しい形を聞く
    }).catch(function (e) { if (今品 !== この) return; if (P) { 知('今は端末の写しで開いているよ（' + わけ(e) + '）'); 溜まりを見る(); } else { 幕('ページが読めなかったよ（' + わけ(e) + '）' + わけの細(e)); 部.ボタン(見幕, { 絵: '🔄', 字: 'もう一度', 押す: function () { 品を開く(この); } }); } });
  }
  var 最漫 = '';
  function 今どこ() { if (声中 === チラ名) return チラ名 + (今品 ? '/品/' + 今品.id + (覗 ? '#覗' : 表面 && !表面.__置 ? '#表' : '') : チラ().型か() ? '#型' : ''); return !今品 ? 声中 : (漫か() ? '漫' : '品/' + 今品.id) + (覗 ? '#覗' : 表面 && !表面.__置 ? '#表' : ''); }
  function そこへ(k) {
    k = String(k || ''); if (k === '声' && !漫役) { var 声へ = function () { 声中 = ''; 家を描く(); 棚.しぼへ('声'); 道具.知らせ.出す('押すと鳴るよ。3つを順に聞ける'); }; if (今品) 欄決().then(function () { 閉じる(true); 声へ(); }); else 声へ(); return; } // 🎙 声は 棚の作品（塊/棚の声.js）
    if (k === 今どこ()) return; if (/^チラシ/.test(k) || 声中 === チラ名) { チラへ(k); return; } if (!漫役 && (!k || k === '公開' || 組か(k))) { var 行 = function () { 声中 = k; 家を描く(); }; if (今品) 欄決().then(function () { 閉じる(true); 行(); }); else 行(); return; } if (声中 && !組か(声中)) 声中 = ''; var 元 = k.split('#')[0], 端 = k.split('#')[1] || '', 今元 = 今どこ().split('#')[0]; if (元 && 元 === 今元) { if (覗 && 端 !== '覗') 覗く(false); if (表面 && !表面.__置 && 端 !== '表') { 表を閉じる(); if (!頁か()) 表を出す(true); } if (端 === '覗') 覗く(true); else if (端 === '表') 表を出す(); return; }
    if (覗) 覗く(false); var x = !元 ? null : 元 === '漫' ? 品を探す(最漫) : 品を探す(元.slice(2)); if (x) { 漫へ(x); if (端 === '覗' && x.公開) (function 待(回) { if (今品 === x && 頁か()) 覗く(true); else if (回 < 40) setTimeout(function () { 待(回 + 1); }, 60); })(0); return; } if (!今品) { if (!漫役) 家を描く(); return; } 欄決().then(function () { 閉じる(true); });
  }
  // ‹ の行き先。品は 開いた所（まとまりの1枚か 家）へ
  function 親(k) { k = String(k || ''); return /^チラシ\//.test(k) ? 'チラシ' : k === 'チラシ' ? '組/スライド' : k === '公開' ? '組/サイト' : 組か(k) ? '' : 組か(声中) ? 声中 : ''; }
  function 閉じる(家まで) { 続 = null; if (家まで !== true) 家まで = false; 入.マを止める(); if (変を見る()) { 欄決().then(function () { 閉じる(家まで); }); return; } if (P) { 比べを終える(); 紙を覚える(P); 紙をしまう(P); } if (宿か()) 欄を替える(); 手を閉じる(); 今品 = null; 欄を替える(); P = null; 二段を塗る(); 窓を片づける(); 表を閉じる(); 蔵.書く('今' + 鍵尾, null); if (漫役) 設.戻る(); else 家を描く(); }
  // ---- 漫画（Xの下書き1本）。ページと同じ外枠で、まん中だけ 塊/作業場の漫画.js の台になる
  function 紙鍵(id) { return /^漫-/.test(id) ? '紙/漫/' + id : '紙/' + 計画 + '/' + id; }
  function 漫へ(x) { 入.マを止める(); 欄決().then(function () { if (P) { 比べを終える(); 紙を覚える(P); 紙をしまう(P); } P = null; 品を開く(x); }); }
  function 比べを終える() { if (漫 && 漫.比べ中()) { 見札.hidden = true; if (P.文 !== P.同) あとでしまう(P); return 漫.入れる(P.文); } return Promise.resolve(); }
  function 漫を開く(x) {
    var この = 番窓, k = 紙鍵(x.id), だめ = function (e) {
      if (この !== 番窓) return; if (P && 漫.準備() && !/もうない/.test(わけ(e))) { 幕(''); 知('今は端末の写しで開いているよ（' + わけ(e) + '）'); 下を描く(); 溜まりを見る(); return; }
      P = null; 下を描く(); 幕(/もうない/.test(わけ(e)) ? 'その下書きはもう無いよ（出したか、しまったか）' : '下書きが読めなかったよ（' + わけ(e) + '）'); 部.ボタン(見幕, { 字: '‹ 発信の一覧へ', 押す: 閉じる }); if (!/もうない/.test(わけ(e))) 部.ボタン(見幕, { 絵: '🔄', 字: 'もう一度', 押す: function () { 品を開く(x); } });
    };
    下を描く(); 幕('漫画を出しているよ…'); if (!漫.ある()) { だめ({ わけ: '📣 発信 が入っていないよ' }); return; }
    if (!漫.列().length) 漫.一覧().then(function () { if (この === 番窓) { 帯を描く(); 項々を描く(); } }, function () { });
    var 元 = 漫.元を(x), 端 = 手元[k] ? Promise.resolve(手元[k]) : Promise.resolve(蔵.奥を読む(k)).catch(function () { return null; }); 元.catch(function () { });
    Promise.all([端, 漫.開く(x)]).then(function (a) {
      if (この !== 番窓 || !a[1]) return; var c = a[0]; if (!c || typeof c.文 !== 'string') return; P = 歩みを持たせる(c); P.しまい中 = false; 手元[k] = P; return 漫.入れる(P.文).then(function () { if (この === 番窓) { 幕(''); 鎖を開く(); 下を描く(); } });
    }).then(function () { return 元; }).then(function (s) {
      if (この !== 番窓) return; if (!P) { P = { id: x.id, 文: s, 同: s, 生: s, 版: '', 歩み: [], 歩: 0, 始め: Date.now(), 位: 0 }; 手元[k] = P; 鎖を開く(); return 漫.入れる(s); }
      if (s === P.同) { if (P.文 !== P.同) あとでしまう(P); return; } var 残 = P.文 !== P.同; if (s === P.文) { P.同 = P.生 = s; return; } 歩む(P, s, 'よそで直した形'); P.同 = P.生 = s; 知(残 ? '📣 の下書きが先に直されていたので、そちらの形にしたよ。こちらの形は ↶ で戻せるよ' : '📣 の新しい形に合わせたよ'); return 漫.入れる(s);
    }).then(function () { if (この !== 番窓 || !P) return; 幕(''); 紙を覚える(P); 帯を描く(); 下を描く(); if (/^OKずみ/.test(x.小 || '')) 知('これは もう並んでいる下書き。直すと OK の印が外れるから、終わったら 一覧でもう一度OKしてね'); 溜まりを見る(); }).catch(だめ);
  }
  function 漫選んだ(札) {
    var 前 = 選; 選 = 札 ? { 漫: 札, 名: '漫画', 字: 札.全名 || 札.名, sg: -1 } : null; if (!選 || !前 || 前.字 !== 選.字) { 面替え = ''; if (選 && 結 && !飛中) 結.畳 = !(結.鎖 && 結.鎖.場 === 漫の場(札 && 漫.選())); }
    列替え = ''; if (欄書) { 変を見る(); if (選 && 前 && 前.字 === 選.字 && 選.漫.直書き) 欄書.替える = 選.漫.直書き.替える; else { var q = 欄書, t = 欄の値(); 欄を替える(); if (q.変) { q.替える(t); return; } } }
    下を描く();
  }
  function 漫変わった(前, 後, 名) { if (!P) return; 歩む(P, 後, 名); 紙を覚える(P); あとでしまう(P); 帯を描く(); 二段を塗る(); }
  function 間に合わせる(p) { return Promise.race([p, new Promise(function (ok, ng) { setTimeout(function () { ng({ わけ: '返事が来ない' }); }, 90e3); })]); } // 電波が切れたまま「しまい中…」が残らないように
  function 漫をしまう(p) { // 📣 の同じ場所へ。漫画が変わっていれば 絵も描き直して一緒に
    if (!漫.出ている(p.id) || 漫.比べ中()) { p.しまえない = true; return; } var 出 = p.文, 頼 = p.頼々 || []; p.しまい中 = true; p.頼々 = []; 帯を描く();
    間に合わせる(漫.しまう(+p.id.slice(2), 頼)).then(function () { p.しまい中 = p.しまえない = false; p.同 = p.生 = 出; 紙を覚える(p); 帯を描く(); if (p.文 !== p.同) あとでしまう(p); }, function (e) {
      p.しまい中 = false; p.しまえない = true; p.頼々 = 頼.concat(p.頼々); 紙を覚える(p); 帯を描く(); 知('📣 にまだ入っていないよ（' + わけ(e) + '）。' + (P === p ? '少しあとに もう一度やるね' : 'もう一度開くと入るよ')); setTimeout(function () { if (P === p) 紙をしまう(p); }, 60e3);
    });
  }
  function 漫の返事を入れる(r) {
    var x = 漫.当てる(r.返文.replace(ひとつ印, ''), 元の文は(r), r.選控); r.秒 = Math.max(1, Math.round((Date.now() - (r.初め || r.出した || r.時)) / 1000));
    if (!x.中身) {
      if (!x.形あり && x.ひと) { 終える(r, { r: r, 返: 短く(x.ひと, 400), 話だけ: true }); return; }
      if (!r.直し直し && !/変わった所/.test(x.わけ)) { r.直し直し = true; r.返文 = ''; 手紙を出す(r, false, '宿: さっきの返事は「' + x.わけ + '」で入れられなかった。形の JSON だけを、決めた形でもう一度返して'); return; }
      終える(r, { r: r, 困: true, 返: x.ひと, 注: x.わけ }); return;
    }
    (P.頼々 = P.頼々 || []).push(短く(r.言, 120)); 立てる(r, 元の文は(r), [{ 名: '', ひと: x.ひと || '直したよ', 文: x.中身 }], { 単: true, 注: x.足りない && x.足りない.length ? '足りない絵: ' + x.足りない.join('・') : '' }).then(function (V) { if (!V) { 終える(r, { r: r, 困: true, 返: x.ひと, 注: '絵が描けない形だったので、入れてないよ' }); return; } 終える(r, V); });
  }
  function 紙を覚える(p) { 蔵.奥へ(紙鍵(p.id), { id: p.id, 文: p.文, 同: p.同, 生: p.生, 版: p.版, 歩み: p.歩み, 歩: p.歩, 始め: p.始め, 位: p.位, 控え: p.控え, しまった時: p.しまった時, 頼々: p.頼々 }); }
  // ---- 歩み: 変えるたびの 差 を1列に。歩 = いま何番目までの形か。↶ のあとに別の直しをしても、先の分は消さずに列へ残す
  var 歩む = 案.歩む, 歩みを持たせる = 案.歩みを持たせる; // 塊/作業場の案.js（いっしょに作る の紙も同じ物を使う）
  function 歩を動かす(向) {
    if (欄書) { var 変 = 欄書.変; 欄決(true).then(function () { if (!変) 歩を動かす(向); }); return; }
    var p = P; if (!p || 結待ち) return; if (向 < 0 ? !p.歩 : p.歩 >= p.歩み.length) return; var d = p.歩み[向 < 0 ? p.歩 - 1 : p.歩], 新 = 向 < 0 ? 案.戻る(p.文, d) : 案.進む(p.文, d);
    入れかえる(新, '', { 歩: 向 }).then(function (y) { if (y === true) 札を見せる((向 < 0 ? '↶ ' : '↷ ') + 短く(d.わけ, 18)); });
  }
  // ---- 保管庫へ: 差だけ。よそで変わっていたら、新しい形に私の差を当て直す（ぶつかった所は よその形を残し、こちらの形は 前の形 に）
  var しまい針 = 0;
  function あとでしまう(p) { clearTimeout(しまい針); しまい針 = setTimeout(function () { 紙をしまう(p); }, 4000); }
  function 外(p) { return 芯.ほどく(p.生) || {}; }
  function 紙をしまう(p, 回) {
    if (!p || p.しまい中 || p.文 === p.同) return; if (/^漫-/.test(p.id)) { 漫をしまう(p); return; } var x = 品を探す(p.id) || (今品 && 今品.id === p.id ? 今品 : null); if (!x || !x.本 || p.作中) return; var 出 = p.文, 生 = 芯.包む(出, 外(p)), 続 = p.控え && Date.now() - (p.しまった時 || 0) < 30 * 60e3 ? p.控え : ''; p.しまい中 = true; 帯を描く();
    呼ぶ('文書を直す', { 根: 根, 道: 棚の道([x.本]), 版: p.版, 直し: 直.差(p.生, 生), 続き: 続 }, { 一度だけ: true }).then(function (r) {
      p.しまい中 = false; p.しまえない = false; if (!Array.isArray(r.結果)) throw r;
      if (r.書かない) { if (r.文 === 生) { p.生 = 生; p.同 = 出; p.版 = r.版 || ''; } else { よその形を受ける(p, String(r.文 || ''), r.版); if ((+回 || 0) < 2) { 紙をしまう(p, (+回 || 0) + 1); return; } } }
      else { if (r.控え) p.控え = r.控え; p.しまった時 = Date.now(); p.版 = r.版 || ''; if (typeof r.文 === 'string' && r.文 !== 生) { p.同 = 出; p.生 = 生; よその形を受ける(p, r.文, r.版); } else { p.生 = 生; p.同 = 出; } }
      紙を覚える(p); 帯を描く(); if (p.文 !== p.同) あとでしまう(p);
    }).catch(function () { p.しまい中 = false; p.しまえない = true; 紙を覚える(p); 帯を描く(); setTimeout(function () { 紙をしまう(p); }, 60e3); });
  }
  function よその形を受ける(p, 生, 版) {
    var h = 芯.ほどく(生); if (!h) return; var 自 = p.文 === p.同 ? [] : 直.差(p.同, p.文), 新 = h.中, 落 = 0; if (自.length) { var o = 直.当てる(h.中, 自, { 目安: 0, 済みは飛ばす: true }); 新 = o.文; 落 = o.結果.filter(function (y) { return !y.ok && y.わけ !== '済み'; }).length; }
    if (新 !== p.文) 歩む(p, 新, 'よそで直した形'); p.同 = h.中; p.生 = 生; p.版 = 版 || ''; 紙を覚える(p); if (p === P) { ページを出す(); 知(落 ? '保管庫のページが先に直されていたよ。' + 落 + 'か所はぶつかったので、そちらを残したよ（こちらの形は ⋯ の 🕘 にあるよ）' : '保管庫の新しい形に合わせたよ'); }
  }

  // ================= 窓（ページの枠）。新しい形は 見えない所で開いて、こわれていないのを見てから 入れかえる
  var 今窓 = null, 前窓 = null, 番窓 = 0;
  function 窓を作る(h, r) {
    var 合 = 印を作る('m'), f = document.createElement('iframe'), 項 = 項目々(今品).filter(function (x) { return x.所; }), 品 = 今品, W = { 枠: f, 誤: [], h: h };
    f.setAttribute('sandbox', 'allow-scripts'); f.title = 今品.名; f.setAttribute('data-裏', ''); f.setAttribute('referrerpolicy', 'no-referrer');
    var 字 = 芯.印付き(h, r), 係 = '<script>(' + String(window.作業場の指).replace(/<\/script/gi, '<\\/script') + ')(' + JSON.stringify(合) + ',' + JSON.stringify(項).replace(/</g, '\\u003c') + ',' + String(window.指の払い).replace(/<\/script/gi, '<\\/script') + ')</scr' + 'ipt>'; f.srcdoc = /<head[^>]*>/i.test(字) ? 字.replace(/<head[^>]*>/i, function (m) { return m + 係; }) : 係 + 字;
    W.送る = function (x) { x.作業場へ = 合; try { f.contentWindow.postMessage(x, '*'); } catch (e) { } };
    W.準備 = new Promise(function (ok) {
      var 針 = setTimeout(ok, 7000);
      W.聞く = function (e) {
        if (e.source !== f.contentWindow || !e.data || e.data.作業場 !== 合) return; var d = e.data; if (d.誤) W.誤 = d.誤;
        if (d.準備) { clearTimeout(針); W.項の番 = d.項の番 || {}; ok(); }
        if (d.絵を) 絵を渡す(品, d.絵を, W); if (typeof d.お試しを === 'string') 試係.頁(品, d.お試しを, String(d.題 || '')).then(function (r) { W.送る({ お試し: d.お試しを, 頁: r.頁 }); }); if (d.試した && W.試済) W.試済();
        if (W !== 今窓) return;
        if (typeof d.位 === 'number' && P) P.位 = d.位;
        if (typeof d.幅 === 'number') 幅に(d.幅); if (d.置) 置いた(d.置); if (d.外) 外へ(d.外); if (d.もと && 品.見本) 外へ(品.見本);
        if (d.払 && 道具.画面.払う) { var 払値 = d.値; if (d.払 === '始' && 払値) { var 四角 = f.getBoundingClientRect(), 倍 = 四角.width / (f.offsetWidth || 1); 払値 = { x: 四角.left + 払値.x * 倍, y: 四角.top + 払値.y * 倍, 手: 払値.手, 速: 払値.速 }; } 道具.画面.払う(d.払, 見, 払値); }
        if ('選' in d) 選んだ(d.選, d.静か);
        if ('当てた' in d) { if (d.だめ) { 今窓.文 = null; ページを出す(); } else if (d.項の番) 項の番 = d.項の番; 印をあとで見る(); }
        if ('欄字' in d) 欄の字(d.欄字, d.型); if (d.直に) 直に書く(); if ('直所' in d) 印の数(d.直所); if (d.まとめ終) 札を見せる('全部はずしたよ'); if ('書いた' in d) 書いた(d.書いた); if (d.鍵) 鍵で(d.鍵); if (今品 && !漫か()) 頁の手().受けた(d);
      };
      window.addEventListener('message', W.聞く);
    });
    W.消す = function () { window.removeEventListener('message', W.聞く); f.remove(); };
    見.appendChild(f); 寸を(f); return W;
  }
  function 窓を片づける() { 番窓++; [今窓, 前窓].forEach(function (w) { if (w) w.消す(); }); 今窓 = 前窓 = null; 漫.閉じる(); Array.prototype.slice.call(見.querySelectorAll('iframe')).forEach(function (f) { f.remove(); }); 見札.hidden = true; 幕(''); }
  // 窓に合わせる = 窓が広ければサイトも広がる。スマホの幅 = 広い窓では 1.35倍まで大きく見せる。パソコンの幅 = 1280 か、それより広い窓ならその幅
  function 寸を(f) { if (チラか()) { チラの寸を(f); return; } var w = 見.clientWidth || 360, h = 見.clientHeight || 480, k = 今の幅(), 広 = 広いか(), W = k === 'パ' ? Math.max(1280, w) : k === '合' ? w : 広 ? 400 : Math.max(w, 360), s = k === 'ス' && 広 ? Math.min(1.35, w / W, Math.max(1, h / 700)) : Math.min(1, w / W); f.style.width = W + 'px'; f.style.height = Math.ceil(h / s) + 'px'; f.style.transform = s === 1 ? 'none' : 'scale(' + s + ')'; f.style.left = Math.max(0, Math.round((w - W * s) / 2)) + 'px'; }
  function 寸を合わせる() { 漫.幅が変わった(); Array.prototype.forEach.call(見.querySelectorAll('iframe'), 寸を); }
  漫 = window.作業場の漫画({ 蔵: 蔵, 見: 見, 知: 知, 要: 要, 部: 部, 選んだ: 漫選んだ, 変わった: 漫変わった, 書いて: function () { 面替え = ''; setTimeout(function () { if (漫か() && 選 && 選.漫.直書き && !欄書) 直に書く(); }, 30); }, 予定: 設.予定, 一覧へ: function () { 閉じる(); }, 覗: function () { return 覗; }, 板: function () { return 下板 || (下板 = window.下の板(道具, 品面)); } });
  var 前広 = null; function 広さが変わった() { 寸を合わせる(); var b = 広いか(); if (b !== 前広) { 前広 = b; if (今品) { 帯を描く(); if (覗) 覗の幅を描く(); 下を描く(); } } }
  if (window.ResizeObserver) new ResizeObserver(広さが変わった).observe(見); else window.addEventListener('resize', 寸を合わせる);
  var 絵係 = 絵具.作る({ 蔵: 蔵, 呼ぶ: 呼ぶ, 根: 根, 棚の道: 棚の道, 計画: function () { return 計画; }, 知: 知 });
  var 試係 = 試具.作る({ 蔵: 蔵, 呼ぶ: 呼ぶ, 根: 根, 棚の道: 棚の道, 計画: function () { return 計画; } }); // ページの中のお試し
  var 見た絵 = {}, 納面 = 納.面({ 道具: 道具, 今: function () { return { 品: 今品, 文: P.文, R: R, 番: 選の番() }; }, 呼ぶ: 呼ぶ, 根: 根, 棚の道: 棚の道, 塊本: function () { return 塊本々; }, 足した: function (n) { if (塊本々.indexOf(n) < 0) 塊本々.push(n); 写しを書く(); }, 入れかえる: 入れかえる, 知: 知, 幕: 幕, 絵を読む: function (品, n) { return 絵係.読む(品, n); }, 絵の名々: function () { return Object.keys(見た絵[今品.id] || {}); }, 印: 印を作る }); // ⋯ の 書き出す・塊をしまう・塊を置く
  var 絵の様 = {}; // 3つずつ。無い絵は、その開きの間はもう聞かない
  var 絵列 = [], 絵中 = 0;
  function 絵を渡す(品, 名, W) {
    var 段 = 絵具.正す(品, decodeURIComponent(名)).split('/').filter(Boolean); if (!段.length) return; (見た絵[品.id] = 見た絵[品.id] || {})[decodeURIComponent(名)] = 1; var 道 = 絵具.置き名.test(decodeURIComponent(名)) ? 棚の道(段) : 棚の道((品.絵棚 || []).concat(段)), k = '作業場/' + 道.join('/') + '@' + (品.絵の版 || 1); if (絵の様[k]) return;
    絵列.push(function () { return Promise.resolve(道具.絵.取る(k, function () { return 絵係.読む(品, decodeURIComponent(名)); })).then(function (u) { if (!u) { 絵の様[k] = 1; return; } return fetch(u).then(function (r) { return r.blob(); }).then(function (b) { W.送る({ 絵: b, 名: 名 }); }); }).catch(function (e) { if (/無い|見つから/.test(わけ(e))) 絵の様[k] = 1; }); });
    (function 回す() { while (絵中 < 3 && 絵列.length) { 絵中++; 絵列.shift()().then(function () { 絵中--; 回す(); }); } })();
  }
  function 絵々(h) { var 出 = [], m, 型 = /(?:\.\.\/)*img\/[\w.-]+\.(?:webp|png|jpe?g|svg|gif)/g; while ((m = 型.exec(h))) if (出.indexOf(m[0]) < 0) 出.push(m[0]); return 出; }

  // 今の文を窓に出す。返す: 出せたか（新しい窓でだけ誤りが出た時は 出さない）
  function ページを出す(o) {
    o = o || {}; if (!P || !今品 || !頁か()) return Promise.resolve(false); var h = o.文 != null ? o.文 : P.文, r = 芯.読む(h), 番 = ++番窓, この = 今品, 前の誤 = 今窓 ? 今窓.誤.length : 99;
    if (!チラか() && !(Array.isArray(今品.項目) && 今品.項目.length)) { var 拾 = 芯.項目を拾う(h, r); if (JSON.stringify(拾) !== JSON.stringify(蔵.読む('拾った/' + 今品.id, null))) { 蔵.書く('拾った/' + 今品.id, 拾); 項々を描く(); } }
    var W = 窓を作る(h, r); if (!今窓) { 幕('ページを出しているよ…'); W.枠.removeAttribute('data-裏'); W.早 = true; }
    return W.準備.then(function () {
      if (番 !== 番窓 || 今品 !== この) { W.消す(); return false; }
      if (o.守る && W.誤.length > 前の誤) { var 誤 = W.誤[0]; W.消す(); return { こわれた: 誤 }; }
      幕(''); R = r; W.文 = h; 項の番 = W.項の番 || {}; 印をあとで見る(); var 古 = 今窓; 今窓 = W; if (欄書 && 続) 続.窓 = W; else if (欄書) { 欄を替える(); 欄決済(); } W.送る({ 様: 様 }); if (今項) W.送る({ 項目へ: 今項, 静か: true }); W.送る({ 位: P.位 || 0 });
      if (typeof o.選始 === 'number') { var k = 芯.始まりで(r, o.選始); W.送る({ 選び直す: k, 生: o.生 || null }); if (k < 0) 選 = null; } else if (選) 選 = null;
      setTimeout(function () { if (今窓 !== W) return; W.枠.removeAttribute('data-裏'); if (古) 古.消す(); if (前窓 && !o.前を残す) { 前窓.消す(); 前窓 = null; } 溜まりを見る(); }, W.早 ? 0 : 60); 下を描く(); return true;
    });
  }
  // 同じサイトの ほかのページへの行き先は、作業場の中の その品を開く（▶ で見ていた時は ▶ のまま）
  function 仲間の品(u) { var 直 = 行き先の品(u); if (直) return 直; var 元 = 今品 && 今品.公開 && 今品.公開.道; if (!元 || /^[a-z][a-z0-9+.-]*:|^\/\//i.test(u)) return null; u = u.replace(/[?#].*$/, ''); if (!u) return null; var 段 = 元.split('/').slice(0, -1); u.split('/').forEach(function (s) { if (s === '..') 段.pop(); else if (s && s !== '.') 段.push(s); }); if (/\/$/.test(u) || /(^|\/)\.\.?$/.test(u)) 段.push('index.html'); var 道 = 段.join('/'); return 公開の品々().filter(function (x) { return x.公開.道 === 道; })[0] || null; }
  function 外へ(u) { var 仲 = 仲間の品(u); if (仲) { var 覗き = 覗; if (覗) 覗く(false); if (仲 !== 今品) 漫へ(仲); if (覗き) setTimeout(function () { if (今品 === 仲) 覗く(true); }, 60); return; } if (/^https:\/\//.test(u)) 道具.画面.確かめる('外のページを開く？\n' + 短く(u, 80), function () { 道具.小窓.外で開く(u); }); else 知('この先は、公開したあとに開けるようになる所だよ'); }
  function 選んだ(x, 静か) {
    選 = x; if (!静か) 列替え = ''; if (x) { 丸ごと = false; if (x.色々) P.色々 = x.色々; else if (P.色々) x.色々 = P.色々; if (今窓) { 今窓.送る({ 書ける: 書けるか(x) }); 続きを書く(); } if (x.項 && x.項 !== 今項) { 今項 = x.項; 項々を描く(); } } if (!静か) { 面替え = 面残; 面残 = ''; if (結 && x) 結.畳 = true; } 下を描く();
  }
  function 選の番() { return 選 && 選.sg >= 0 && R && R.要[選.sg] ? 選.sg : -1; }

  // ================= 文を替える ただ1つの所
  var 当て番 = 0;
  function 入れかえる(新, 訳, o) { // o = {選始, 生, まとめる, 守る, 係（愛莉たちの直し）, 歩（↶↷）, 済（ページはもう変わっている）, 選番（当てたあとに選ぶ番）, もしも（あとで こわれていると分かった時）}
    o = o || {}; var p = P; if (!p || 新 === p.文) return Promise.resolve(false); if (漫か()) { 見札.hidden = true; var 元文 = p.文; if (o.歩) { p.歩 += o.歩; p.文 = 新; } else 歩む(p, 新, 訳, o.まとめる); 帯を描く(); return 漫.入れる(新).then(function () { 紙を覚える(p); あとでしまう(p); return true; }, function () { if (P === p && p.文 === 新) { 歩む(p, 元文, '描けない形だったので戻した'); 漫.入れる(元文).catch(function () { }); 紙を覚える(p); 帯を描く(); } return { こわれた: '絵が描けない形' }; }); } var 新R = 芯.読む(新), 旧R = R; if (o.守る && 新R.乱れ > 芯.読む(p.文).乱れ) return Promise.resolve({ こわれた: 'しるしの閉じ忘れ' });
    var 元の文 = p.文; function 決まり() { if (o.歩) { p.歩 += o.歩; p.文 = 新; } else 歩む(p, 新, 訳, o.まとめる); 紙を覚える(p); あとでしまう(p); 帯を描く(); if (チラか() && window.チラシの手.紙の寸(元の文).形 !== window.チラシの手.紙の寸(新).形) 寸を合わせる(); }
    // その場で: 開いたままのページに差だけ当てる（速い）。並びが変わる 係の直しは、こわれていないかを見てから
    var 手 = 今窓 && 旧R && 今窓.文 === p.文 && !(o.済 && o.生字) ? 当.当て方(p.文, 旧R, 新, 新R) : null; if (手 && o.係 && 手.骨) 手 = null;
    if (手 && !(o.済 && 手.骨)) {
      番窓++; Array.prototype.slice.call(見.querySelectorAll('iframe')).forEach(function (f) { if (f !== 今窓.枠 && !(前窓 && f === 前窓.枠) && f.__試 !== 1) f.remove(); }); 決まり(); R = 新R; 今窓.文 = 新; 当て番++; if (!o.済 || 手.番) 今窓.送る({ 当てる: { 印: 当て番, 手: o.済 ? [] : 手.手, 番: 手.番, 選: o.選番 } });
      if (手.骨) あとで試す(p, 新, o.もしも); return Promise.resolve(true);
    }
    var 前の文 = p.文; if (o.済) { 決まり(); return ページを出す({ 選始: o.選始, 生: o.生 }); }
    return ページを出す({ 文: 新, 守る: o.守る, 選始: o.選始, 生: o.生 }).then(function (r) {
      if (r !== true) { if (r === false && p === P && 番窓) return false; return r; } if (p.文 !== 前の文) return false; 決まり(); return true;
    });
  }
  // 塊を消した・動かした時は、開き直してもページの動き（script）が止まらないかを、見えない所で1回試す
  var 試針 = 0; function あとで試す(p, 文, もしも) {
    clearTimeout(試針); 試針 = setTimeout(function () { if (P !== p || p.文 !== 文 || !今品) return; var 前の誤 = 今窓 ? 今窓.誤.length : 0, W = 窓を作る(文, 芯.読む(文)); W.枠.__試 = 1; W.準備.then(function () { var 誤 = W.誤.slice(); W.消す(); if (P !== p || p.文 !== 文 || 誤.length <= 前の誤) return; if (もしも) もしも(); else { 歩を動かす(-1); 知('そのままだと、開き直した時にページの動きが止まるので、戻したよ'); } }); }, 900);
  }
  var 直列 = Promise.resolve(); function 欄決から() { return 欄決(); }
  function 直に(作, 訳, まとめる) { return 続けて(function () { return 直に中(作, 訳, まとめる); }); }
  function 直に中(作, 訳, まとめる) { // 自分で直す: 続けて押しても順番に。作(要素) → 新しい文
    var 前 = 選; return 直列 = 直列.then(欄決から).then(function () { var 番 = 選の番(); if (番 < 0 || !P) return; var x = R.要[番], 新 = 作(x); if (新 == null || 新 === P.文) return; return 入れかえる(新, 訳, { 選始: x.始, 生: 前 && 前.生 ? 前 : null, まとめる: まとめる, 守る: true }).then(function (r) { if (r && r.こわれた) 知('その直しだとページがこわれるので、入れてないよ'); }); }).catch(function () { });
  }

  // ================= 下の段
  function 下を描く() {
    if (!今品 || 覗) { 二段を塗る(); return; } 上段.textContent = ''; var 畳 = 枠.畳を塗る(); 覗ボ.hidden = !頁か(); 送り先を描く();
    待ちを描く(); 結を描く();
    // 今どこを指しているかは 打つ欄のうすい字に出す（段を1つ使わない。ピンクの枠と合わせて分かる）
    var 所名 = 選 && 選.多 ? 選.多.length + 'こ' : 選 ? (選.字 ? '「' + 短く(選.字, 26) + '」' : 絵の名(選.名)) : 今項 ? '「' + 短く(項名(今項), 20) + '」' : '';
    欄.placeholder = 所名 ? 所名 + 'をどうする？' : 頁か() ? '👆 直したい所を押してね' : '項目を選んでね'; 欄.setAttribute('aria-label', 欄書 ? '選んだ文を書きかえる' : 所名 ? 所名 + 'を、どうしたいか' : 'どうしたいか');
    足ボ.hidden = !頁か(); 足ボ.title = 漫か() ? '画像を投稿に付ける' : '画像をページに置く'; 足ボ.setAttribute('aria-label', 足ボ.title); 帯を描く(); 下.toggleAttribute('data-札', !!上段.firstChild); 二段を塗る(); if (漫か()) return; if (二 && 二の間()) { 流.textContent = ''; if (選 && 面替え === '字') { 言葉の道具(流); 下.toggleAttribute('data-札', !!上段.firstChild); } return; } if (畳) return; 案流.textContent = ''; if (!欄書 && P || !頁か()) { 早い言葉(案流); 顔々(案流); 枠.案流を戻す(); }
    流.textContent = ''; 流.toggleAttribute('data-眺める', (面替え === '色' || 面替え === '地')); /* 色は選ぶ物なので ぜんぶ見せる */ if (欄書) { // 書いている間も、文字の大きさなどを替えられる（12-25 けんじ「文字編集の時もね、これ文字のサイズ変更とかのパレットが出る感じがいいな」）
      if (面替え !== '色' && 面替え !== '地') 部.ボタン(流, { 絵: '✕', 字: 'やめる', 題: '書くのをやめて、元に戻す', 押す: 書くのをやめる });
      if (チラか()) 字の道具(流); else if (選) 見た目の道具(流); 枠.流を戻す(); 下.toggleAttribute('data-札', !!上段.firstChild); return; }
    // まん中の1段（横に送る）: ✕ ⤢ → 自分で直す道具 → 仕上がり → 早い言葉 → 直す人
    if (チラか()) { 紙の道具(流); 枠.流を戻す(); return; }
    var 選中 = 選 && 頁か(); if (選中 && 面替え) { (面替え === '塊' ? 塊の道具 : 面替え === '字' ? 言葉の道具 : 見た目の道具)(流); 流.scrollLeft = 0; return; }
    // 選んだ所の道具は 部品「ボタンの列」（12-28 画面の決め方: 出すのは多くて4つと⋯・横に流して隠さない・いちばん押す1つだけ広く）。細かい見た目は「見た目」、並べかえと消すは「動かす」を押した先
    if (選中) {
      if ((選.多 || 選.まとめ) && !二の間()) 要('span', 'sg-複', 上段, '☑ ' + (選.多 ? 選.多.length : 1) + 'こ・長押しで全部はずす');
      var 絵か = 選.名 === 'img' && !選.多 && !選.生 && 選の番() >= 0, 替え可 = 形を替えられるか(); if (!絵か && !替え可) 要('span', 'sg-小', 上段, '👇 動く所だから、下に書いて頼んでね');
      列を((絵か ? 絵の並び() : [!選.多 && (選.書型 || 字があるか()) && { 絵: '✏', 字: '直に書く', 主: true, 押す: 直に書く }, 替え可 && 面へ('見', '🎨', '見た目', '字の大きさ・色・余白・角')]).concat([塊の番々().length && 面へ('塊', '🧱', '動かす', '動かす・消す'),
        選.群 && 選.群.数 > 1 && (!選.多 || 選.揃) && { 絵: '⧈', 字: '同じ形 ' + 選.群.数 + 'こ', 題: '同じ形を全部選ぶ', 印: !!選.揃, 押す: function () { 今窓.送る({ 同じ形: true }); } }, 前の案の品(), 今項 && { 絵: 仕上げか() ? '✓' : '☐', 字: '仕上がり', 題: '「' + 項名(今項) + '」が仕上がった', 奥: true, 印: 仕上げか(), 押す: 仕上げる },
        !選.多 && !選.まとめ && { 絵: '✕', 字: 'はずす', 奥: true, 押す: 外す }, !選.多 && 選.上へ && まわりの品()])); 下.toggleAttribute('data-札', !!上段.firstChild);
    } else if (今項) { var 済 = 仕上げか(), g = 要('button', 'sg-仕', 流, (済 ? '✓ ' : '☐ ') + '仕上がり'); g.type = 'button'; g.title = '「' + 項名(今項) + '」が仕上がった'; g.setAttribute('aria-pressed', 済 ? 'true' : 'false'); g.onclick = 仕上げる; }
    枠.流を戻す();
  }
  function 仕上げか() { return 済か(今品.id, 今項, 'デ') && 済か(今品.id, 今項, '内'); }
  function 仕上げる() { var 済 = 仕上げか(); ['デ', '内'].forEach(function (k) { if (済か(今品.id, 今項, k) === 済) 済を替える(今項, k); }); 項々を描く(); 下を描く(); if (表面) 表を描く(); }
  // 「⋯」は初めは閉じている。同じ所を続けて直している間だけ（余白を何度か広げるなど）、描き直しても開いたまま
  var 列の開 = false, 列の所 = '';
  function 列を(並び) { var 所 = [面替え, 欄書 ? '書' : '', 選 ? 選.名 + 選.字 : ''].join('/'); if (所 !== 列の所) { 列の所 = 所; 列の開 = false; } 並び = 並び.filter(Boolean); if (並び.length) 流.appendChild(window.ボタンの列.作る(並び, { 名: '選んだ所を手で直す', 開: 列の開, 開いた: function (v) { 列の開 = v; } }).箱); }
  function 面へ(面, 絵, 字, 題) { return { 絵: 絵, 字: 字, 題: 題, 押す: function () { 面替え = 面; 下を描く(); } }; }
  function 戻る口(列) { 部.ボタン(列, { 字: '‹', 題: '戻る', 押す: function () { 面替え = ''; 下を描く(); } }); }
  function 顔々(列) { if (頁か()) 枠.顔々(列); }
  function 押さえ(b) { ['pointerdown', 'mousedown'].forEach(function (n) { b.addEventListener(n, function (e) { e.preventDefault(); }); }); return b; } // 書いている字から 指の居場所を取らない
  function 絵の名(t) { return { img: '絵', svg: '絵', section: 'この区切り', button: 'ボタン', a: 'ボタン', iframe: 'お試し' }[t] || 'この囲み'; }
  // 手本に見せる絵は 場所で渡すので、作品箱の絵だけ（中身は動かさない）
  var 絵板 = null;
  function 棚の絵を付ける() { 絵板 = 絵板 || window.棚から足す(道具, 品面); 絵板.開く({ 鍵: '見せる絵', 題: '見せる絵', 種: ['絵'], だけ: function (x) { return x.元 === '箱'; }, 付いた: function (x) { return 道具.入力.指した絵('作業場').some(function (y) { return y.名 === x.本名 && (y.段 || []).join('/') === x.段.join('/'); }); }, する: function (x) { 道具.入力.絵を指す('作業場', [{ 名: x.本名, 段: x.段 }]); } }); }
  function 早い言葉(列) {
    部.ボタン(列, { 絵: '🖼', 字: '棚の絵を見せる', 題: '元にしたい絵を 棚から選んで付ける', 押す: 棚の絵を付ける });
    (チラか() ? ['もっと目立たせて', 'もっと短くして', 'やさしい言い方にして'] : 頁か() ? ['もっと目立たせて', 'すっきりさせて', 'もっと短くして', 'やさしい言い方にして', 'かわいくして', '余白を整えて', '押したくなる言い方にして', '人柄が伝わるようにして', '高級感を出して', '固い言葉をやめて'] : ['絵柄をそろえたい', 'オチを強くしたい', '構図を変えたい', '短くしたい', '色を足したい', '言い方を変えたい']).forEach(function (t) { 部.ボタン(列, { 字: t, 押す: function () { 入.入れる(欄.value.trim() ? 欄.value.trim() + '。' + t : t); 書きかけを(今品.id, 欄.value); 欄.focus(); } }); });
  }
  // ---- 画像: ＋ で選ぶ → この端末で縮める → 選んだ所のすぐ下（絵を選んでいれば 入れかえもできる）。AI は通さない
  function 写を足す() { // X の投稿に付ける画像（ページに置く時と同じ＋・同じ選び方）
    if (!P || !漫.準備() || 漫.比べ中()) return; if (漫.空き() < 1) { 知('X は 1つの投稿に4枚までだよ（漫画も1枚に数える）。1枚外してからね'); return; }
    var この = 今品; 絵係.選ぶ(function (o) { 見札.hidden = true; if (!o || 今品 !== この) return; 漫.写を足す(o).then(function (ok) { if (ok) 札を見せる('📎 投稿に付けたよ'); }); }, function () { 札を見せる('🖼 画像を小さくしているよ…'); }, true);
  }
  function 絵を足す() {
    if (漫か()) { 欄決().then(写を足す); return; } if (チラか()) { 欄決().then(function () { var e = 選の絵(); チラ().足す札(足ボ, e && e.替える, e && e.名); }); return; }
    if (!P || !R || !今窓 || !頁か() || 漫か()) return; 欄決().then(function () {
      var 番 = 選の番(), 項番 = 番 < 0 && 今項 && 項の番[今項] >= 0 ? 項の番[今項] : -1; if (番 < 0 && 項番 < 0) { 知('置きたい所を、先にページで押してね'); return; }
      if (番 >= 0 && 選.名 === 'img' && !選.多 && !選.生) { 部.選ぶ札(足ボ, { 題: 'この絵を', 候補: [{ 名: '入れかえる', 字: '🔁' }, { 名: '残して、すぐ下に置く', 字: '⬇' }], 選んだ: function (n) { 絵を選ぶ(番, false, n === '入れかえる'); } }); return; }
      if (番 >= 0) 絵を選ぶ(番, false, false); else 絵を選ぶ(項番, true, false);
    });
  }
  function 絵を選ぶ(番, 中か, 替か, 物) { // 物 = もう手元にある絵（欄に付けた物）。無ければ端末から選ぶ
    var この = 今品, 控 = { 始: R.要[番].始, 手: { 札: P.文.slice(R.要[番].始, R.要[番].開終).slice(0, 300), 字: '' } };
    function できた(o) {
      if (!o || 今品 !== この || !P || !R) { 見札.hidden = true; return; } var k = 場を探す(控); if (k < 0) { 知('置く所が見つからなくなったよ。もう一度 押してからね'); return; }
      if (!中か && !替か) k = 絵具.置く所(R, k); var h = 替か ? 絵具.替える(P.文, R, k, o.名, o.w, o.h) : 絵具.入れる(P.文, R, k, 中か, o.名, o.w, o.h);
      return 直列 = 直列.then(function () { return 入れかえる(h, 替か ? '画像を入れかえた' : '画像を置いた', { 選番: 替か ? k : k + 当.数(R, k) }); }).then(function (y) { if (y === true) 知(替か ? '入れかえたよ。↶ で戻せるよ' : '置いたよ。ピンクの角を引くと大きさが変わるよ。🧱 で上下に動かせるよ'); });
    }
    if (物) return 絵係.物を置く(物).then(できた); 絵係.選ぶ(できた, function () { 札を見せる('🖼 画像を小さくしているよ…'); });
  }
  function 幅に(n) { 形を(function () { return { width: Math.max(5, Math.min(100, Math.round(n))) + '%', 'max-width': '100%', height: 'auto' }; }, '絵の大きさ', '見/幅'); }
  function 絵の並び() {
    var 今幅 = 選.幅 || 100;
    return [{ 絵: '🖼', 字: '入れかえる', 主: true, 押す: function () { 絵を選ぶ(選の番(), false, true); } }, { 絵: '➕', 字: '大きく', 押す: function () { 幅に(今幅 + 10); } }, { 絵: '➖', 字: '小さく', 押す: function () { 幅に(今幅 - 10); } },
      { 絵: '⭕', 字: 'まるく切りぬく', 奥: true, 押す: function () { 形を(function (自) { return 自['border-radius'] === '50%' ? { 'aspect-ratio': null, 'object-fit': null, 'border-radius': null } : { 'aspect-ratio': '1 / 1', 'object-fit': 'cover', 'border-radius': '50%', height: 'auto' }; }, 'まるく切りぬき', ''); } }]
      .concat([['⇤', '左', '0px', 'auto'], ['↔', 'まん中', 'auto', 'auto'], ['⇥', '右', 'auto', '0px']].map(function (x) { return { 絵: x[0], 字: x[1], 題: x[1] + 'に寄せる', 奥: true, 押す: function () { 形を(function () { return { display: 'block', 'margin-left': x[2], 'margin-right': x[3] }; }, '寄せ方', '見/寄'); } }; }), 間の品(), [{ 絵: '◜', 字: '丸く', 題: '角を丸く', 奥: true, 続けて: true, 押す: function () { 丸を(4); } }]);
  }
  function 間の品() { return [{ 絵: '↧', 字: '上をあける', 奥: true, 続けて: true, 押す: function () { 間を(8); } }, { 絵: '↥', 字: '上をつめる', 奥: true, 続けて: true, 押す: function () { 間を(-8); } }]; }
  function 見た目の道具(列) {
    if (!形を替えられるか()) { 要('span', '', 列, '👇 動く所だから、下に書いて頼んでね'); return; }
    if (面替え === '色' || 面替え === '地') {
      var 決 = 面替え === '色' ? 'color' : 'background'; 部.ボタン(列, { 字: '‹', 題: '戻る', 押す: function () { 面替え = 欄書 || チラか() ? '' : '見'; 下を描く(); } });
      (選.色々 || P.色々 || []).concat([{ 名: '', 色: '#ffffff' }]).forEach(function (c) { var b = 要('button', 'sg-色', 列); b.type = 'button'; b.style.background = c.色; b.setAttribute('aria-label', c.名 || c.色); b.onclick = function () { 見た目を(決, c.名 ? 'var(' + c.名 + ')' : c.色, 面替え === '色' ? '字の色' : '下の色'); }; });
      var i = 要('input', 'sg-色選', 列); i.type = 'color'; i.setAttribute('aria-label', '好きな色'); i.onchange = function () { 見た目を(決, i.value, '色'); }; 部.ボタン(列, { 字: '元の色', 押す: function () { 見た目を(決, null, '色'); } }); return;
    }
    if (!欄書) 戻る口(列);
    列を([選.多 && !選.揃 && { 絵: '📏', 字: '1つ目にそろえる', 題: '最初の1つにそろえる', 押す: 最初にそろえる }, { 絵: 'A−', 字: '小さく', 題: '字を小さく', 押す: function () { 倍に('font-size', 1 / 1.1, '字の大きさ'); } }, { 絵: 'A＋', 字: '大きく', 題: '字を大きく', 押す: function () { 倍に('font-size', 1.1, '字の大きさ'); } },
      { 絵: 'B', 字: '太さ', 押す: function () { 見た目を('font-weight', +選.形.太 >= 700 ? '400' : '900', '字の太さ'); } }, 面へ('色', '🎨', '字の色'), Object.assign(面へ('地', '▩', '下の色'), { 奥: true })]
      .concat([['left', '⇤', '左'], ['center', '↔', 'まん中'], ['right', '⇥', '右']].map(function (x) { return { 絵: x[1], 字: x[2], 題: x[2] + 'に寄せる', 奥: true, 押す: function () { 見た目を('text-align', x[0], '寄せ方'); } }; }), 間の品(),
        [{ 絵: '⊞', 字: '中を広く', 題: '枠の中の余白を広く', 奥: true, 続けて: true, 押す: function () { 中の間を(4); } }, { 絵: '⊟', 字: '中を狭く', 題: '枠の中の余白を狭く', 奥: true, 続けて: true, 押す: function () { 中の間を(-4); } }, { 絵: '◜', 字: '丸く', 題: '角を丸く', 奥: true, 続けて: true, 押す: function () { 丸を(4); } }, { 絵: '◸', 字: '角ばらせる', 奥: true, 続けて: true, 押す: function () { 丸を(-4); } }]));
  }
  // どこへ書くか: 1つだけ = その要素の style ／ 同じ形ぜんぶ・動く所 = そろえた決まり（style の1か所）／ いくつか = それぞれの style（1回の ↶ で全部戻る）
  function 形を替えられるか() { return !!選 && (選.多 ? 選.揃 || 選.多.some(function (x) { return x.sg >= 0; }) : (!選.生 && 選の番() >= 0) || !!(選.群 && 選.群.選び)); }
  function 決まりでか() { return !!(選.群 && 選.群.選び) && (選.揃 || (!選.多 && (選.生 || 選の番() < 0))); }
  function 形を(作, 訳, 印) { return 続けて(function () { return 形を中(作, 訳, 印); }); }
  function 形を中(作, 訳, 印) { // 作(今の決め, その所の様子) → 変える決め
    if (!選) return; if (決まりでか()) { var g = 選.群, 様 = 選; return 直列 = 直列.then(欄決から).then(function () { if (!P || !R) return; var 変 = 作(当.決まりの今(P.文, R, g.選び), 様), h = 当.決まりを替える(P.文, R, g.選び, g.強, 変), R2 = 芯.読む(h), 決 = {}; Object.keys(変).forEach(function (k) { 決[k] = null; });
        (g.印々 || []).slice().sort(function (a, b) { return b - a; }).forEach(function (i) { var x = R2.要[i], 自 = x && x.名 !== 'style' ? 芯.自分の決め(h, x) : {}; if (Object.keys(決).some(function (k) { return k in 自; })) h = 芯.見た目を替える(h, x, 決); }); return 入れかえる(h, 訳 + '（同じ形 ' + g.数 + 'こ）', { まとめる: 印 + g.選び, 守る: true }); }).catch(function () { }); }
    if (選.多) { var 多 = 選.多.filter(function (x) { return x.sg >= 0; }).sort(function (a, b) { return b.sg - a.sg; }), 抜 = 選.多.length - 多.length; 直列 = 直列.then(欄決から).then(function () { if (!P || !R) return; var h = P.文; 多.forEach(function (x) { var e = R.要[x.sg]; if (e) h = 芯.見た目を替える(h, e, 作(芯.自分の決め(P.文, e), x)); }); return 入れかえる(h, 訳 + '（' + 多.length + 'こ）', { まとめる: 印 + 多.length, 守る: true }); }).then(function (y) { if (y === true && 抜) 知('動く所 ' + 抜 + 'こは、「同じ形」でまとめて替えてね'); }).catch(function () { }); return; }
    var 様2 = 選; return 直に(function (x) { return 芯.見た目を替える(P.文, x, 作(芯.自分の決め(P.文, x), 様2)); }, 訳, 印);
  }
  function 見た目を(決, 値, 訳) { if (チラか()) { 紙に(決, function () { return 値; }, 訳); return; } 形を(function () { var o = {}; o[決] = 値; if (決 === 'background') o['background-color'] = null; return o; }, 訳, '見/' + 決); }
  function 倍に(決, 倍, 訳) { if (チラか()) { 紙に(決, function (今) { return parseFloat(今) ? +(parseFloat(今) * 倍).toFixed(1) + 'px' : null; }, 訳); return; } 形を(function (自, 様) { var 元 = 様.元 ? 様.元[決] : '', 今 = 自[決], o = {}; if (今 && 元 === 今) 元 = ''; o[決] = 芯.倍にする(今, 元, 倍); return o; }, 訳, '見/' + 決); }
  function 間を(px) { 形を(function (自, 様) { var 元 = 様.元 && 様.元['margin-top'] || '', 今 = 自['margin-top'] || '', m = /^calc\((.+) \+ (-?\d+)px\)$/.exec(今), 土 = m ? m[1] : 今 || (/^[^ ]+$/.test(元) && !/auto/.test(元) ? 元 : 元.split(' ')[0]) || '0px', n = (m ? +m[2] : 0) + px; if (/^calc/.test(土) && !m) 土 = (様.形 ? 様.形.上 : 様.上) + 'px'; if (/auto|var/.test(土)) 土 = '0px'; if (土 === '0') 土 = '0px'; return { 'margin-top': n ? 'calc(' + 土 + ' + ' + n + 'px)' : 土 === '0px' ? null : 土 }; }, '上の間', '見/間'); }
  function 中の間を(px) { 形を(function (自, 様) { var 今 = 自.padding && /^[\d.px ]+$/.test(自.padding) ? 自.padding.split(/ +/).map(parseFloat) : null, 四 = 今 ? (今.length === 4 ? 今 : [今[0], 今[1] == null ? 今[0] : 今[1], 今[2] == null ? 今[0] : 今[2], 今[3] == null ? (今[1] == null ? 今[0] : 今[1]) : 今[3]]) : (様.形 ? 様.形.中 : 様.中) || [0, 0, 0, 0]; return { padding: 四.map(function (n) { return Math.max(0, n + px) + 'px'; }).join(' ') }; }, '中の余白', '見/中'); }
  function 丸を(px) { 形を(function (自, 様) { var n = parseFloat(自['border-radius'] || (選.形 || {}).角) || 0; if (n > 60) n = 60; return { 'border-radius': Math.max(0, n + px) + 'px' }; }, '角の丸み', '見/丸'); }
  function 最初にそろえる() { // 選んだ順の1つ目の、字の大きさ・太さ・余白・上の間 に
    var 先 = 選.多[0], 元 = 先.sg >= 0 && R.要[先.sg] ? 芯.自分の決め(P.文, R.要[先.sg]) : {}, o = { 'font-size': 元['font-size'] || 先.元['font-size'] || null, 'font-weight': 元['font-weight'] || 先.元['font-weight'] || null, padding: 先.中.map(function (n) { return n + 'px'; }).join(' '), 'margin-top': 先.上 + 'px' }; ['color', 'background', 'background-color', 'border-radius', 'text-align'].forEach(function (k) { if (元[k]) o[k] = 元[k]; });
    形を(function (自, 様) { return 様 === 先 ? {} : o; }, '最初の1つにそろえた', '見/揃');
  }

  // ---- 塊（ブロック）: 消す・複製・上下。まとめて選んでいる時は まとめて
  function 塊の番々() { if (!選 || !R) return []; var a = 選.多 ? 選.多.map(function (x) { return x.sg; }) : 選.生 ? [] : [選の番()]; return a.filter(function (i) { return i >= 0 && R.要[i] && !/^(html|body)$/.test(R.要[i].名); }).sort(function (x, y) { return x - y; }); }
  var 面残 = '';
  function まわりの品() { return { 絵: '⤢', 字: 'まわりごと', 題: 'ひとつ外側の囲みを選ぶ', 奥: true, 押す: function () { 面残 = 面替え; 今窓.送る({ 親へ: true }); } }; } // 文だけでなく、入っているカードごと動かす・消す時に（上の段からは外した。12-25）
  function 塊の道具(列) {
    戻る口(列); if (!塊の番々().length) { 要('span', '', 列, 'ここは動く所だから、下に書いて頼んでね'); return; }
    var 品 = function (絵, 字, o) { return Object.assign({ 絵: 絵, 字: 字, 押す: function () { 塊を(字); } }, o || {}); }; 列を([!選.多 && 品('⬆', '上へ'), !選.多 && 品('⬇', '下へ'), 品('⧉', '複製'), !選.多 && 選.上へ && まわりの品(), 品('🗑', '消す', { 危: true })]);
  }
  function 塊を(何) {
    直列 = 直列.then(欄決から).then(function () {
      var 番々 = 塊の番々(); if (!番々.length || !P) { if (選) 知('ここは動く所だから、下に書いて頼んでね'); return; } var 名 = 選.多 ? 番々.length + 'こ' : '「' + (短く(選.字, 12) || 絵の名(選.名)) + '」', i = 番々[0], h = P.文;
      if (何 === '消す') { 番々.slice().reverse().forEach(function (k) { h = 当.消す(h, R.要[k]); }); var 隠 = P.文; 番々.slice().reverse().forEach(function (k) { 隠 = 芯.見た目を替える(隠, R.要[k], { display: 'none' }); }); 面替え = ''; return 入れかえる(h, 名 + 'を消した', { もしも: function () { 歩を動かす(-1); 直列 = 直列.then(function () { return 入れかえる(隠, 名 + 'を見えなくした', {}); }); } }).then(function (y) { if (y === true) { 知('消したよ。↶ で戻せるよ'); if (今窓) 今窓.送る({ 外す: true }); } }); }
      if (何 === '複製') { 番々.slice().reverse().forEach(function (k) { var r2 = 芯.読む(h); h = r2.要[k].属.some(function (a) { return a.名 === 'data-塊'; }) ? 納.もう1つ(h, r2, k).文 : 当.複製(h, r2, k); }); return 入れかえる(h, 名 + 'を複製した', { 選番: 番々.length === 1 ? i + 当.数(R, i) : undefined }); }
      var 向 = 何 === '上へ' ? -1 : 1, 隣 = 当.兄弟(R, i, 向); h = 当.動かす(h, R, i, 向); if (h == null) { 知(向 < 0 ? 'この囲みの中では いちばん上だよ。⤢ で外側を選ぶと、囲みごと動かせるよ' : 'この囲みの中では いちばん下だよ。⤢ で外側を選ぶと、囲みごと動かせるよ'); return; }
      return 入れかえる(h, 名 + 'を' + 何, { 選番: 向 < 0 ? 隣 : i + 当.数(R, 隣) });
    }).catch(function () { });
  }
  function 鍵で(k) { if (k === '戻る') 歩を動かす(-1); else if (k === '進む') 歩を動かす(1); else 塊を(k); }
  台.addEventListener('keydown', function (e) { if (!今品 || 覗 || !(e.ctrlKey || e.metaKey) || /^(TEXTAREA|INPUT|SELECT)$/.test(e.target.tagName)) return; var k = /^z$/i.test(e.key) ? (e.shiftKey ? 1 : -1) : /^y$/i.test(e.key) ? 1 : 0; if (k) { e.preventDefault(); 歩を動かす(k); } });

  // ---- 文の直書き: 指（iframe の中）が書いた物を、元の字へ
  function 書けるか(x) { // 指へ返す型: 元の字のまま / 動いてから出した字（script の中で1か所に決まる時だけ）/ 書けない
    if (!x.直書 || !P || !R || x.多) return ''; var 番 = 選の番(); if (番 < 0) return ''; var 元 = 芯.字々(P.文, R, 番).map(function (t) { return 芯.詰(t.字); }), 型 = '';
    if (x.直書 === 'html' && !x.生 && x.字々.every(function (t) { return 元.indexOf(芯.詰(t)) >= 0; })) 型 = 'html'; else if (x.字々.length && x.字々.every(function (t) { return !!台本の所(t, 番); })) 型 = '台本'; x.書型 = 型; return 型;
  }
  function 台本の所(t, 番) { return 芯.字々(P.文, R, 番).filter(function (y) { return 芯.詰(y.字) === 芯.詰(t); })[0] || 芯.台本の字(P.文, R, t); }
  function 書いた(d) {
    var 済 = function () { 下を描く(); 欄決済(true); 溜まりを見る(); }; 欄を替える(); if (!d || !P || !R) { 下を描く(); 欄決済(); return; } var 番 = 選の番(), h = P.文, 訳 = '「' + 短く(選 && 選.字, 12) + '」の字';
    if (d.木) { if (R.要[d.sg]) { try { h = 当.木を字に(P.文, R, d.sg, d.木); } catch (e) { h = P.文; } } 入れかえる(h, 訳, { 済: true, 選始: (R.要[d.sg] || {}).始 }).then(function (y) { if (y === false) ページを出す(); 済(); }); return; }
    var 変 = [], だめ = !!d.増; d.旧.forEach(function (t, i) { if (t === d.新[i]) return; var 旧字 = t.replace(/^\s+|\s+$/g, ''), 所 = 台本の所(旧字, 番); if (!所) だめ = true; else 変.push([所, d.新[i].replace(/^\s+|\s+$/g, '')]); }); if (だめ) { 知('その書きかえは直に入れられなかったよ。下に書いて頼んでね'); ページを出す(); 済(); return; }
    変.sort(function (a, b) { return b[0].始 - a[0].始; }).forEach(function (y) { h = 芯.字を替える(h, y[0], y[1]); }); 入れかえる(h, 訳, { 済: true, 生字: true, 選始: 番 >= 0 ? R.要[番].始 : undefined, 生: 選 && 選.生 ? { 名: 選.名, 字: 芯.詰(d.新.join('')) } : null }).then(済);
  }
  // 言葉: 元の字のままの行と、ページが動いてから出した行（script の中の1か所に決まる時だけ）を、行ごとの欄で直す
  function 直せる字() {
    var 番 = 選の番(); if (番 < 0) return []; var 元 = 選.生 ? [] : 芯.字々(P.文, R, 番), 使 = {}, 出 = 元.map(function (t) { 使[芯.詰(t.字)] = 1; return { 所: t, 字: t.字 }; });
    (選.字々 || []).forEach(function (t) { if (使[芯.詰(t)]) return; 使[芯.詰(t)] = 1; var s = null; if (選.生) s = 芯.字々(P.文, R, 番).filter(function (y) { return 芯.詰(y.字) === 芯.詰(t); })[0]; s = s || 芯.台本の字(P.文, R, t); 出.push({ 所: s, 字: t }); }); return 出.slice(0, 16);
  }
  function 字があるか() { return 直せる字().some(function (t) { return t.所; }); }
  function 言葉の道具(列) {
    if (選の番() < 0) return; 部.ボタン(列, { 字: '‹', 題: '戻る', 押す: function () { 面替え = ''; 下を描く(); } }); 要('span', '', 列, '✏ この中の字');
    var 箱 = 要('div', 'sg-字ら', 上段), ら = 直せる字(), 欄々 = []; if (!ら.length) 要('div', 'sg-小', 箱, 'ここには直せる字が無いよ。別の所を押すか、下に書いて頼んでね');
    ら.forEach(function (t) { var e = 要('textarea', '', 箱); e.value = t.字; e.rows = Math.min(5, Math.ceil(t.字.length / 22) || 1); e.setAttribute('data-マイクあり', ''); if (!t.所) { e.disabled = true; e.title = 'ここは自分では直せない所。下に書いて頼んでね'; } 欄々.push([e, t]); });
    var 下列 = 要('div', 'sg-列', 箱); 要('span', 'sg-小', 下列, ''); 部.ボタン(下列, { 字: 'やめる', 押す: function () { 面替え = ''; 下を描く(); } });
    部.ボタン(下列, { 字: 'これにする', 絵: '✓', 形: '送る', 押す: function () {
      var 変 = 欄々.filter(function (y) { return y[1].所 && y[0].value !== y[1].字; }).sort(function (a, b) { return b[1].所.始 - a[1].所.始; }); 面替え = ''; if (!変.length) { 下を描く(); return; }
      直に(function () { var h = P.文; 変.forEach(function (y) { h = 芯.字を替える(h, y[1].所, y[0].value); }); return h; }, '字を直した'); 下を描く();
    } });
  }

  // ================= ふせん・表
  function 手がかり() { var 番 = 選の番(); return 番 < 0 ? null : { 類: 選.類 || '', 所: 選.所 || '', 札: P.文.slice(R.要[番].始, R.要[番].開終).slice(0, 300), 字: 短く(選.字, 80), 名: 選.名, 生: !!選.生 }; }
  function ふせんを貼る(t) { var id = 印を作る('f'); 帳を変える('ふ/' + 今品.id + '/' + id, { 項: 今項, 話: 話, 言: t.slice(0, 絵つきか(t) ? 4000 : 1000), 手: 漫か() ? (選 ? { 漫: 漫.選(), 字: 選.字 } : null) : 手がかり() }); 知('📌 貼ったよ。もう一度 📌 を押すと、まとめて頼めるよ'); 下を描く(); if (表面) 表を描く(); }
  function 表を出す(置) { if (!表面) { 表面 = 要('div', 'sg-表'); if (置) { 表面.style.cssText = 'position:static;flex:1 1 0;min-height:0'; 品面.insertBefore(表面, 下); } else 品面.appendChild(表面); 表面.__置 = !!置; } 品面.style.position = 'relative'; 表を描く(); }
  function 表を閉じる() { if (表面) { 表面.remove(); 表面 = null; } }
  function 表を描く() {
    if (!表面 || !今品) return; var 前巻 = (表面.querySelector('.sg-表中') || {}).scrollTop || 0; 表面.textContent = ''; if (!表面.__置) { var t = 要('div', 'sg-帯', 表面); 部.ボタン(t, { 字: '‹ ページ', 形: '小', 押す: 表を閉じる }); 要('div', 'sg-名', t, 漫か() ? 'ふせん' : '仕上がりの表'); }
    var 中 = 要('div', 'sg-表中', 表面), c = 数える(今品), 全ふ = ふせん々(今品.id); if (今品.説明) 要('div', 'sg-記', 中, 今品.説明); if (今品.開く && 道具.画面.品がある(今品.開く)) { var o = 要('div', 'sg-列', 中); o.style.cssText = 'max-width:760px;margin:0 auto 10px'; 部.ボタン(o, { 絵: '📣', 字: '「' + 今品.開く + '」を開く', 押す: function () { 道具.画面.ページを見せる(今品.開く); } }); }
    var 頭 = 要('div', 'sg-列', 中); 頭.style.cssText = 'max-width:760px;margin:0 auto 8px'; 要('span', '', 頭, 漫か() ? '📌 ふせん ' + 全ふ.length + '枚' : '仕上がり ' + c.済 + ' / ' + c.全); if (全ふ.length > 1 && 頁か()) 部.ボタン(頭, { 絵: '➤', 字: 'ふせん' + 全ふ.length + '枚をまとめて頼む', 押す: function () { まとめて頼む(全ふ); if (!表面.__置) 表を閉じる(); } });
    if (預け々(今品.id).length) { var 預台 = 要('div', '', 中); 預台.style.cssText = 'max-width:760px;margin:0 auto 8px'; 預け々(今品.id).forEach(function (y) { 預けの行(預台, y, false); }); }
    項目々(今品).concat([{ id: '', 名: 漫か() ? 'この下書き' : 'ページ全体', 全: true }]).forEach(function (x) {
      var ふ = ふせん々(今品.id, x.id); if (x.全 && !ふ.length) return; var g = 要('div', 'sg-行', 中); if (表面.__置 && 今項 === x.id) g.setAttribute('data-今', '');
      var n = 要('button', 'sg-行名', g, x.名); n.type = 'button'; if (x.説明) 要('small', '', n, x.説明); n.onclick = function () { if (表面.__置) { 今項 = x.id; 表を描く(); 下を描く(); } else { 表を閉じる(); if (x.id) 項を選ぶ(x.id); } };
      if (!x.全) { var 二 = 要('div', 'sg-二', g); ['デ', '内'].forEach(function (k) { var 済 = 済か(今品.id, x.id, k), b = 要('button', 'sg-仕', 二, (済 ? '✓ ' : '☐ ') + 話絵[k] + ' ' + 話名[k]); b.type = 'button'; b.setAttribute('aria-pressed', 済 ? 'true' : 'false'); b.onclick = function () { 済を替える(x.id, k); 項々を描く(); 表を描く(); 下を描く(); }; }); }
      ふ.forEach(function (f) { var e = 要('div', 'sg-ふ', g); 要('span', '', e, (漫か() ? '🎞' : 話絵[f.話]) + ' ' + 道具.入力.場所の見せ字(f.言) + (f.手 && f.手.字 ? '（「' + 短く(f.手.字, 14) + '」）' : '')); 部.ボタン(e, { 字: 頁か() ? '頼む' : '話す', 押す: function () { ふせんで頼む(f); if (表面 && !表面.__置) 表を閉じる(); } }); 部.ボタン(e, { 字: '✕', 題: 'はがす', 押す: function () { 帳を変える(f.鍵, { 消: true }); 表を描く(); 下を描く(); } }); });
    });
    中.scrollTop = 前巻;
  }

  // ================= 頼む: ひとつずつ（前の直しが入ってから、次の1通を作る。元の字がずれない）
  function 頼む(t) {
    if (!頁か() || 漫か() && 絵つきか(t)) { 話して渡す(t, 今項, 話); return; } if (!P) return; if (漫か()) { 漫に頼む(t, 漫.選(), 選 && 選.漫.種 !== '全' ? 選.字 : ''); return; }
    var 番 = 選の番(), r = { id: 印を作る('r'), 計画: 計画, 品: 今品.id, 言: t.slice(0, 絵つきか(t) ? 5000 : 2000), 話: 話, 項: 今項, 手: 手がかり(), 見: 選 ? 見え方(選) : '', 字々: 選 && 選.生 ? 選.字々 : [], 多: 選 && 選.多 ? 選.多.map(function (x) { return { 札: x.sg >= 0 ? P.文.slice(R.要[x.sg].始, Math.min(R.要[x.sg].終, R.要[x.sg].始 + 500)) : '', 字: x.字, 名: x.名 }; }).slice(0, 12) : null, 群: 選 && 選.揃 ? { 選び: 選.群.選び, 数: 選.群.数 } : null, 始: 番 >= 0 ? R.要[番].始 : -1, 生: !!(選 && 選.生), 類: 選 ? 選.類 : '', 名: 選 ? 選.名 : '', 選字: 選 ? 選.字 : '', 子: 誰(), 時: Date.now(), 状: '順', 三: 案.三つか(t) }; if (絵つきか(t)) r.三 = false; 頼み.push(r); 頼みを覚える(); if (絵つきか(t)) { 預ける(r, ''); return; } 次を出す(); 下を描く();
  }
  function 見え方(x) { return '<' + x.名 + '>' + (x.字 ? '「' + 短く(x.字, 120) + '」' : '') + ' 字の大きさ ' + x.形.字 + '・太さ ' + x.形.太 + '・色 ' + x.形.色 + '・寄せ ' + x.形.揃; }
  function 漫に頼む(t, 選控, 選名) { 比べを終える(); 頼み.push({ id: 印を作る('r'), 計画: 計画, 品: 今品.id, 漫: true, 言: t.slice(0, 2000), 話: '', 項: '', 選控: 選控 || null, 選字: 選名, 子: 誰(), 時: Date.now(), 状: '順', 三: 案.三つか(t) }); 頼みを覚える(); 次を出す(); 下を描く(); }
  function 札から(f) { return { id: 印を作る('r'), 計画: 計画, 品: 今品.id, 言: f.言, 話: f.話, 項: f.項, 手: f.手, 見: f.手 && f.手.字 ? '「' + f.手.字 + '」' : '', 字々: f.手 && f.手.生 ? [f.手.字] : [], 始: -1, 生: !!(f.手 && f.手.生), 類: f.手 ? f.手.類 : '', 名: f.手 ? f.手.名 : '', 選字: f.手 ? f.手.字 : '', 子: 誰(), 時: Date.now(), 状: '順', ふ: f.鍵 }; }
  // ふせんをまとめて: 同じ塊の元の字を何度も送らないよう、6枚までを1通に。返事は《ふせんn》ごとに分けて、1枚ずつ入れる（前を見る・戻す も1枚ずつ）
  function まとめて頼む(列) {
    if (漫か() || !頁か() || !P || !R || 列.length < 2 || (!芯.塊々(P.文, R).length && P.文.length > 4000 * 列.length)) { 列.forEach(function (f) { ふせんで頼む(f); }); return; }
    for (var i = 0; i < 列.length; i += 6) { var 組 = 列.slice(i, i + 6); if (組.length < 2) { ふせんで頼む(組[0]); continue; } 頼み.push({ id: 印を作る('r'), 計画: 計画, 品: 今品.id, 言: 'ふせん' + 組.length + '枚', 話: '', 項: '', 始: -1, まとめ: 組.map(札から), 子: 誰(), 時: Date.now(), 状: '順' }); 組.forEach(function (f) { 帳を変える(f.鍵, { 項: f.項, 話: f.話, 言: f.言, 手: f.手, 消: true }); }); }
    頼みを覚える(); 次を出す(); 下を描く();
  }
  // 1通に入りきらない時は、入る枚数で分けて、残りを次の1通に（元の字を削って送るより、直しが確か）
  function 入る分だけ(r) {
    var 残 = []; while (r.まとめ.length > 1 && まとめの手紙(r, true) > 芯.一通の上限) 残.unshift(r.まとめ.pop()); if (!残.length) return; r.言 = 'ふせん' + r.まとめ.length + '枚';
    var 次 = 残.length > 1 ? { id: 印を作る('r'), 計画: r.計画, 品: r.品, 言: 'ふせん' + 残.length + '枚', 話: '', 項: '', 始: -1, まとめ: 残, 子: r.子, 時: Date.now(), 状: '順' } : 残[0]; 頼み.splice(頼み.indexOf(r) + 1, 0, 次);
  }
  function まとめの手紙(r, 測る) {
    var 塊名 = [], 札々 = r.まとめ.map(function (s, i) { var 番 = 場を探す(s), k = 番 >= 0 ? 芯.塊は(P.文, R, 番) : s.項 && 項の番[s.項] >= 0 ? 芯.塊は(P.文, R, 項の番[s.項]) : null; if (k && 塊名.indexOf(k.名) < 0) 塊名.push(k.名); return '《ふせん' + (i + 1) + '》' + (s.話 === '内' ? '✍' : s.話 === 'デ' ? '🎨' : '💬') + ' ' + s.言 + '\n　所: ' + (k ? '塊「' + k.名 + '」' : s.項 ? '項目「' + 項名(s.項) + '」' : 'ページ全体') + (番 >= 0 ? 'の ' + P.文.slice(R.要[番].始, Math.min(R.要[番].終, R.要[番].始 + 700)).replace(/\n\s*/g, ' ') : '') + (s.選字 ? '（画面では「' + 短く(s.選字, 60) + '」）' : ''); });
    var 種 = r.まとめ.every(function (s) { return s.話 === r.まとめ[0].話; }) ? r.まとめ[0].話 : '両'; return 芯.手紙(P.文, R, { 測る: 測る, 名: 今品.名, 話: 種, 言: 札々.join('\n\n'), 札々: 札々, 子: r.子, 口調: 道具.人柄.雑談(r.子) || '', 項名: '', 番: -1, 項番: -1, 字々: [], 追: 塊名, 項目: 項目々(今品).filter(function (x) { return x.所; }), 幅: 幅 === 'ス' ? 'スマホ（約400px）' : 'パソコン（1280px）', 全: !塊名.length, 絵々: 絵々(P.文) });
  }
  function ふせんに分ける(字) { var 部々 = {}, a = String(字).split(/《ふせん\s*([0-9０-９]+)》/); for (var i = 1; i < a.length; i += 2) 部々[+a[i].replace(/[０-９]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 65248); })] = a[i + 1].trim(); return 部々; }
  function まとめを分ける(r) { // 返事の無い札は、1枚ずつ頼み直す
    var 部々 = ふせんに分ける(r.返文), 先 = r.先 || 0;
    var 子 = r.まとめ.slice(先).map(function (s, i) { var t = 部々[先 + i + 1]; return Object.assign(s, { 子: r.子, 状: t ? '届' : '順', 返文: t || '', 出した: r.出した, 初め: t ? r.初め : 0, 時: Date.now() }); }); 頼み.splice.apply(頼み, [頼み.indexOf(r), 1].concat(子)); 頼みを覚える(); 下を描く(); 溜まりを見る();
  }
  function ふせんで頼む(f) {
    if (!頁か() || 漫か() && 絵つきか(f.言)) { 話して渡す(f.言, f.項, f.話); return; } if (漫か()) { 帳を変える(f.鍵, { 項: f.項, 話: f.話, 言: f.言, 手: f.手, 消: true }); 漫に頼む(f.言, f.手 && f.手.漫, f.手 ? f.手.字 : ''); return; } var 札r = 札から(f); 頼み.push(札r); 帳を変える(f.鍵, { 項: f.項, 話: f.話, 言: f.言, 手: f.手, 消: true }); 頼みを覚える(); if (絵つきか(f.言)) { 預ける(札r, ''); return; } 次を出す(); 下を描く();
  }
  function 話して渡す(t, 項, k, 品) { 道具.掲示板.出す(道具.合図.チャットへ渡す, { 文: '作業場「' + 計画 + '」の「' + 今品.名 + '」' + (項 ? 'の「' + 項名(項) + '」' : '') + (話名[k] ? 'の' + 話名[k] : '') + 'の話。\n' + t, 品: 品 }); }
  function この品の(状) { return 頼み.filter(function (r) { return 今品 && (r.漫 || r.計画 === 計画) && r.品 === 今品.id && (!状 || 状.indexOf(r.状) >= 0); }); }
  function 場を探す(r) { // 今の文での場所。押した時のまま → 手がかりの札と字 → 項目
    if (r.始 >= 0) { var k = 芯.始まりで(R, r.始); if (k >= 0 && (!r.手 || P.文.slice(R.要[k].始, R.要[k].開終).slice(0, 300) === r.手.札)) return k; }
    if (r.手) { var 似 = []; R.要.forEach(function (x, i) { if (P.文.slice(x.始, x.開終).slice(0, 300) === r.手.札) 似.push(i); }); if (似.length > 1 && r.手.字) { var 絞 = 似.filter(function (i) { return 芯.詰(芯.字々(P.文, R, i).map(function (t) { return t.字; }).join('')).replace(/\s/g, '').indexOf(r.手.字.replace(/[\s…]/g, '').slice(0, 20)) >= 0; }); if (絞.length) 似 = 絞; } if (似.length) return 似[0]; }
    return -1;
  }
  function 形あり() { return !!P && 鎖係.済(紙鍵(P.id)) && (漫か() ? 漫.準備() && 漫.出ている(今品.id) : !!R); }
  function 次を出す() {
    if (!今品 || !形あり() || 結待ち) return; if (この品の(['待ち', '届']).length) return; var r = この品の(['順'])[0]; if (!r) return; 手紙を出す(r, false);
  }
  function 手紙を出す(r, 全, 前の返事) { // 便 = 同じ頼みの何通目か（返事の行と合わせる）
    if (r.まとめ) 入る分だけ(r); var 足 = r.三 && 鎖係.段を(r.id), 基 = 足 ? 足.段.前 : P.文, 基R = 基 === P.文 ? R : 芯.読む(基); // 足 = 足りない案を頼み直す時。案を入れる前の形を見せる
    var 番 = r.漫 || r.まとめ ? -1 : 足 ? 芯.始まりで(基R, r.番の始) : 場を探す(r); if (!足 && !r.まとめ) 元を覚える(r, 番); r.番の始 = 番 >= 0 ? 基R.要[番].始 : -1; r.状 = '待ち'; r.出した = Date.now(); r.初め = r.初め || r.出した; r.途中 = ''; r.全 = !!全; r.便 = (r.便 || 0) + 1;
    var 文 = r.まとめ ? まとめの手紙(r) : r.漫 ? 漫.手紙({ 元: 基, 選: r.選控, 選名: r.選字, 言: r.言, 子: r.子, 口調: 道具.人柄.雑談(r.子) || '', 前の返事: 前の返事, 三: r.三 ? 芯.三案の決まり : '' }) : 芯.手紙(基, 基R, { 三: r.三, 名: 今品.名, 話: r.話, 言: r.言, 子: r.子, 口調: 道具.人柄.雑談(r.子) || '', 項名: 項名(r.項), 番: 番, 項番: 項の番[r.項] >= 0 ? 項の番[r.項] : -1, 生: r.生, 見: r.見, 字々: r.字々, 類: r.類, 追: r.追, 項目: 項目々(今品).filter(function (x) { return x.所; }), 幅: 幅 === 'ス' ? 'スマホ（約400px）' : 'パソコン（1280px）', 全: 全, 前の返事: 前の返事, 絵々: 絵々(P.文), 多: r.多, 群: r.群 });
    var 足し = 預係.手紙に足す(要点.行, r.まとめ ? r.まとめ.map(function (s) { return s.言; }).join('\n') : r.言, r.漫 ? 'manga' : 'web'); if (足し && 文.length + 足し.length <= 芯.一通の上限) { var 言所 = 文.lastIndexOf('\n\n■ けんじの言葉'); 文 = 言所 > 0 ? 文.slice(0, 言所) + 足し + 文.slice(言所) : 文 + 足し; } // 作る・足す頼みにだけ。小さい直しは 足し が空で、手紙は1字も変わらない
    r.字数 = 文.length; 頼みを覚える(); 道具.掲示板.出す(道具.合図.文書の手紙, { 行: '文書:sg-' + r.品 + ':' + r.id + ':' + r.便, 文: 文 }); 下を描く();
  }
  function 返事(d) {
    var m = /^文書:sg-([^:]+):([^:]+)(?::(.+))?$/.exec(String(d.行)), r = m && 頼み.filter(function (x) { return x.id === m[2]; })[0]; if (!r || r.状 !== '待ち' || (r.便 ? m[3] !== String(r.便) : !!m[3] !== !!r.全)) return;
    if (d.文 == null || d.状態 === '待ち') { if (d.途中) { r.途中 = String(d.途中).split('\n')[0]; 待ちの字を替える(); var 切 = String(d.途中).indexOf('\n\n'); if (切 > 0 && (r.三 || r.まとめ)) 早く出す(r, String(d.途中).slice(切 + 2)); } return; }
    if (d.だれ === '知らせ') { if (r.先) { r.まとめ.splice(0, r.先); r.先 = 0; } if (r.三 && 鎖係.段を(r.id)) { r.状 = '済'; 頼みを覚える(); 下を描く(); 次を出す(); return; } r.状 = 'だめ'; r.返 = String(d.文).slice(0, 200); 頼みを覚える(); if (今品 && 今品.id === r.品) { if (結) 結列.unshift(結); 結 = { r: r, 困: true, 返: r.返 }; 下を描く(); } else 知('❄️ 作業場の頼みが届かなかったよ'); return; }
    var 抜 = 預係.コツを抜く(d.文); if (抜.コツ) 帳を変える('コツ/' + r.id, Object.assign({ 品: r.品 }, 抜.コツ)); r.返文 = 抜.文; r.状 = '届'; 頼みを覚える(); if (今品 && 今品.id === r.品 && (r.漫 || r.計画 === 計画) && 形あり()) 溜まりを見る(); else { 知('❄️ 「' + ((品を探す(r.品) || {}).名 || '作業場') + '」に直しが届いたよ'); if (!今品 && 見えてる) 家を描く(); } if (今品 && !見えてる) 知('❄️ 「' + 今品.名 + '」に直しが届いたよ');
  }
  // 届いている直しを1つ入れる（前の直しの 〇 を待たない。いつでも戻せる）
  //   作る係から届いた紙も同じ。前は「結 が無い時だけ」で、預けた札が出たままだと 開き直すまで入らなかった（12-28）。開いている間に試すのは 1枚1回（入らない紙で くり返さない）
  var 結待ち = false, 紙試 = {};
  function 溜まりを見る() {
    if (!今品 || !形あり() || 結待ち || (欄書 && 欄書.変)) return; var r = この品の(['届'])[0]; if (r && 欄書) { 欄決().then(溜まりを見る); return; } if (r) { 入れる(r); return; }
    var 紙 = !漫か() && 届いた分(今品).filter(function (x) { return !紙試[x.名]; }).sort(function (a, b) { return 待った紙か(b.名) - 待った紙か(a.名); })[0]; if (紙) { 結待ち = true; 紙試[紙.名] = 1; var この = 今品; 呼ぶ('書庫の本', { 根: 根, 道: 棚の道([紙.名]) }).then(function (x) { 結待ち = false; if (今品 !== この) return; var y = 芯.届いた紙(x.文); if (y.頼み) Object.keys(帳).forEach(function (k) { if (/^預\//.test(k) && k.slice(-y.頼み.length) === y.頼み && !帳[k].消) 帳を変える(k, Object.assign({}, 帳[k], { 消: true })); }); 入れる({ id: 印を作る('t'), 品: 今品.id, 計画: 計画, 言: y.ひとこと || '届いた直し', 話: '', 項: '', 子: y.だれ, 時: Date.now(), 出した: Date.now(), 返文: (y.ひとこと || '直しを届けたよ') + '\n' + y.体, 紙: 紙.名, 番の始: -1 }); }, function () { 結待ち = false; delete 紙試[紙.名]; }); return; } 次を出す();
  }
  var ないと言う = /貼って|見せて|見えな|見当たらな|途中で切れ|届いていな|足りな|無理|できない|できなく|scriptが/i;
  // ---- 直した所ごとの鎖（塊/作業場の案.js）: 元 → 1回目の案 → 2回目の案 … を全部残して、どれを押しても その形になる
  //   12-25 けんじ「3案出なかったし、もう1回お願いしたらもう戻せないよって言われちゃった」。前は いまの形に案を当てて読んでいたので、1つ目を先に入れると 漫画の残りの案が落ちていた。戻すのも、同じ所を2回直すと断っていた
  var 鎖係 = 案.係(蔵), 元文々 = {}, ひとつ印 = /^\s*《ひとつ》\s*/;
  function 漫の場(a) { return JSON.stringify(a || null); }
  function 鎖を開く() { // 前に開いた時の案も、そのまま続きから
    var p = P, k = 紙鍵(p.id); if (鎖係.済(k)) return; Promise.all([鎖係.開く(k)].concat(この品の(['待ち', '届']).map(function (r) { return Promise.resolve(蔵.奥を読む('元/' + r.id)).then(function (t) { if (typeof t === 'string') 元文々[r.id] = t; }, function () { }); }))).then(function () {
      if (P !== p) return; if (!結) { var 末 = 鎖係.列().filter(function (C) { return !C.閉 && Date.now() - (C.時 || 0) < 3 * 864e5; }).sort(function (a, b) { return b.時 - a.時; })[0]; if (末) { 結 = 札に(末); 結.畳 = true; } } 下を描く(); 溜まりを見る(); });
  }
  function 今の始(C) { return C.始 >= 0 ? 案.ずれ(C.後, P.文, C.始) : -1; }
  function 同じ所の鎖(r, 番) { // 同じ所を前にも直していれば、その鎖
    案々を合わせ直す(); return 鎖係.列().filter(function (C) { return C.段.length < 40 && (r.漫 ? C.場 === 漫の場(r.選控) : C.場 === ページの場(r, 番) && (番 < 0 || 今の始(C) === R.要[番].始)); }).pop() || null;
  }
  function ページの場(r, 番) { return 番 < 0 ? '項/' + (r.項 || '') : r.生 ? '生/' + (r.名 || '') : '所'; }
  function 案々を合わせ直す() { 鎖係.列().forEach(function (C) { 案.合わせ直す(C, P.文); }); }
  function 元を覚える(r, 番) { var C = r.紙 ? null : 同じ所の鎖(r, 番); r.鎖 = C ? C.id : ''; r.親 = C ? C.今 : null; 元文々[r.id] = P.文; Promise.resolve(蔵.奥へ('元/' + r.id, P.文)).catch(function () { }); }
  function 元の文は(r) { return typeof 元文々[r.id] === 'string' ? 元文々[r.id] : P.文; }
  // 新しい段をつないで、いちばん上の案へ行く。→ 札（入れられなければ null）
  function 立てる(r, 前, 三, o) {
    var C = r.鎖 && 鎖係.探す(r.鎖) || null, 新 = !C; 結待ち = true; if (!C) C = 鎖係.足す({ id: 印を作る('k'), 漫: !!r.漫, 場: r.漫 ? 漫の場(r.選控) : ページの場(r, r.番の始), 始: r.番の始 >= 0 ? r.番の始 : -1, 後: 前, 段: [], 時: Date.now() });
    var 旧今 = C.今, 番 = 案.つなぐ(C, Object.assign({ id: r.id, 言: 短く(r.言, 60), 子: r.子, 項: r.項, 選控: r.選控 || null, 選字: r.選字, 見: r.生 ? { 名: r.名, 字: r.選字 } : null, 秒: r.秒, 前: 前, 親: r.親, 三: 三 }, o || {})), V = 札に(C); V.r = r;
    return 案へ(V, { 段: 番, 案: 0 }, true).then(function (y) { 結待ち = false; if (y === true) { C.閉 = false; 鎖係.覚える(); return V; } C.段.splice(番, 1); if (旧今) C.今 = 旧今; if (新) 鎖係.列().splice(鎖係.列().indexOf(C), 1); return null; }, function () { 結待ち = false; return null; });
  }
  function 札に(C) { return C.札 || (C.札 = { 鎖: C }); }
  function 札を合わせる(V) { // 札に出す字を、今いる案から
    var C = V.鎖, k = C.段[C.今.段], f = 案.形は(C, C.今), 末 = C.段[C.段.length - 1]; if (!V.r) V.r = { id: 末.id, 子: 末.子, 言: 末.言, 項: 末.項, 漫: C.漫, 選控: 末.選控, 選字: 末.選字, 秒: 末.秒 }; V.三 = C.段.length > 1 || k.三.length > 1 || !k.単; V.返 = f ? f.ひと : C.今.段 ? '頼む前の形だよ' : '元の形だよ'; V.数 = V.三 ? 0 : k.数 || 1; V.注 = k.注 || ''; V.見 = k.見; V.始 = C.始; if (V.後 !== C.後 || V.今段 !== k) { V.後 = C.後; V.今段 = k; V.前 = 案.前の形(C); if (V.前 === V.後) { V.直数 = 0; V.直訳 = ''; V.直の後 = null; } }
  }
  function 待つか(k) { return 頼み.some(function (r) { return r.id === k.id && (r.状 === '待ち' || r.状 === '順' || r.状 === '届'); }); }
  function 案の数(k) { return k.三.filter(function (f) { return !f.手; }).length; }
  // ---- 返事の《案n》を、頼んだ時の形に別々に当てて読む
  function 案々(r, 前, 字々) {
    return 字々.map(function (t) {
      var ひと, 文; if (r.漫) { var y = 漫.当てる(t, 前, r.選控); ひと = y.ひと; 文 = y.中身; } else { var x = 直.読み解く(t), o = x.直し.length ? 直.当てる(前, x.直し, { 目安: r.番の始 >= 0 ? r.番の始 : 0 }) : null; ひと = x.ひとこと; 文 = o && o.結果.every(function (z) { return z.ok; }) ? o.文 : null; }
      var m = /^[「【]?(.{1,10}?)[」】]?\s*[:：／。、\n]\s*([\s\S]*)$/.exec(ひと || ''); return 文 && 文 !== 前 ? { 名: m ? m[1] : '', ひと: (m && m[2].trim()) || ひと || '', 文: 文 } : null;
    }).filter(Boolean);
  }
  function 案を足す(k, 列) { var 前数 = k.三.length; 列.forEach(function (x) { if (案の数(k) < 3 && !k.三.some(function (y) { return y.文 === x.文; })) { k.三.push(x); } }); return k.三.length > 前数; }
  function 三案を入れる(r) { // → true = ここで受けとった
    var 所 = 鎖係.段を(r.id), 一つ = ひとつ印.test(r.返文), 部 = 案.案に分ける(r.返文); r.秒 = Math.max(1, Math.round((Date.now() - (r.初め || r.出した || r.時)) / 1000));
    if (!所) {
      if (一つ && !部.length) { r.三 = false; r.返文 = r.返文.replace(ひとつ印, ''); return false; } if (!部.length && (r.漫 ? /《漫画》/ : /《新》/).test(r.返文)) 部 = [r.返文]; if (!部.length) return false; // 話だけの返事
      var 前 = 元の文は(r), 列 = 案々(r, 前, 部); if (!列.length) { if (!r.漫 && !r.全) { r.返文 = ''; 手紙を出す(r, true, '宿: さっきの《元》は、今の字のどこにも合わなかった。下の字から一字もかえずに写して'); return true; } r.三 = false; r.返文 = 部[0]; return false; }
      if (r.漫) (P.頼々 = P.頼々 || []).push(短く(r.言, 120)); 立てる(r, 前, 列).then(function (V) { if (!V) { 終える(r, { r: r, 困: true, 返: '', 注: r.漫 ? '絵が描けない形だったので、入れてないよ' : 'この直しを入れるとページがこわれるので、入れてないよ' }); return; } 案の終わり(r, 一つ); }); return true;
    }
    if (!部.length && !一つ && (r.漫 ? /《漫画》/ : /《新》/).test(r.返文)) 部 = [r.返文]; 案を足す(所.段, 案々(r, 所.段.前, 部)); 鎖係.覚える(); 案の終わり(r, 一つ); return true;
  }
  // 3つに足りなければ、足りない分だけ頼み直す（2回まで）
  function 案の終わり(r, 一つ) {
    var 所 = 鎖係.段を(r.id), k = 所.段, 足りない = 3 - 案の数(k); r.返文 = '';
    if (足りない > 0 && !一つ && (r.足 || 0) < 2) { r.足 = (r.足 || 0) + 1; 手紙を出す(r, false, 'あなた: ' + k.三.filter(function (f) { return !f.手; }).map(function (f, i) { return '《案' + (i + 1) + '》' + (f.名 || '') + (f.ひと ? '（' + 短く(f.ひと, 60) + '）' : ''); }).join('、') + ' を届けた\n宿: 案があと' + 足りない + 'つ足りない。上の案とは向きのちがう物を、' + (足りない > 1 ? '《案2》《案3》' : '《案3》') + ' だけ返して。どれも、下の今の字（案を入れる前の形）から作って。もう1つに決まる頼みなら、《ひとつ》とだけ返して'); 終えたら(r); return; }
    if (足りない > 0 && !一つ) k.注 = 'ちがう案は、これ以上は出なかったよ'; 終える(r, 札に(所.鎖));
  }
  function 終えたら(r) { var V = 札に(鎖係.段を(r.id).鎖); V.r = r; 札を出す(V, r); 下を描く(); }
  // ---- 書いている途中でも、できた分から出す（12-25）: 3案は 1つ目ができた所で見せて、残りはあとから並ぶ。まとめたふせんは、できた1枚ずつ入れる
  function 早く出す(r, 体) {
    if (!今品 || 今品.id !== r.品 || !形あり() || 結待ち || (欄書 && 欄書.変) || !(r.漫 || r.計画 === 計画)) return;
    if (r.三) {
      var 字々 = 案.案に分ける(体 + '…').slice(0, -1); if (!字々.length) return; var 所 = 鎖係.段を(r.id); if (所) { if (案を足す(所.段, 案々(r, 所.段.前, 字々))) { 鎖係.覚える(); 下を描く(); } return; }
      if (結 && !(結.鎖 && 結.鎖.id === r.鎖)) return; var 前 = 元の文は(r), 列 = 案々(r, 前, 字々); if (!列.length) return; if (r.漫) (P.頼々 = P.頼々 || []).push(短く(r.言, 120));
      立てる(r, 前, 列).then(function (V) { if (V && P) { 札を出す(V, r); 下を描く(); } if (r.状 === '届') 溜まりを見る(); });
    } else if (r.まとめ) {
      var 部 = ふせんに分ける(体), 番 = Object.keys(部).map(Number).sort(function (a, b) { return a - b; }), 出 = false; 番.pop();
      while (番.indexOf((r.先 || 0) + 1) >= 0 && (r.先 || 0) < r.まとめ.length - 1) { var n = r.先 || 0; 頼み.splice(頼み.indexOf(r), 0, Object.assign(r.まとめ[n], { 子: r.子, 状: '届', 返文: 部[n + 1], 出した: r.出した, 初め: r.初め, 時: Date.now() })); r.先 = n + 1; 出 = true; }
      if (出) { 頼みを覚える(); 溜まりを見る(); }
    }
  }
  function 案へ(V, 先, 初) { // 行き先の案へ。よその直しは残す。同じ所を自分で直していた分は「自分で」の案として残るので、断らない
    var C = V.鎖, p = P; if (!p) return Promise.resolve(false); 比べを終える(); 札を合わせる(V); var y = 案.移る(C, p.文, 先), 新 = y.文, k = C.段[先.段], f = 案.形は(C, 先), 名 = f && f.名 ? '（' + f.名 + '）' : '', 元 = p.文;
    var 動 = !漫か() && f && 芯.台本だけ(元) !== 芯.台本だけ(新); return (動 ? 動きを試す(新, C.始, V.r) : Promise.resolve(null)).then(function (誤) {
      if (誤 || p !== P || p.文 !== 元) { if (誤) f.だめ = true; return false; } if (新 === p.文) return true; return 入れかえる(新, !f ? (C.今.段 ? '頼む前の形' : '直す前の形') : f.手 ? '自分で直した形' : k.単 ? (k.子 || '愛莉') + 'の直し（' + 短く(k.言, 16) + '）' : (k.子 || '愛莉') + 'の' + (先.段 ? (先.段 + 1) + '回目の' : '') + '案' + (先.案 + 1) + 名, { 選始: 選 && !漫か() ? 今の選始(新, 元) : -1, 生: 選 && 選.生 ? 選 : null, 守る: true, 係: true });
    }).then(function (z) { if (z === true) { y.残す(); 案.着いた(C, 先, 新); 札を合わせる(V); 鎖係.覚える(); } else if (f && 初 && k.三[先.案 + 1]) { f.だめ = true; return 案へ(V, { 段: 先.段, 案: 先.案 + 1 }, true); } else if (!初) 知(f && f.だめ ? 'この案は動かすと止まる所があるので、入れてないよ' : 'この形は入れられなかったよ'); 下を描く(); return z; });
  }
  function 三案を描く(V, 箱) { 枠.案の札(箱, V.鎖, { 待つか: 待つか, 直の: function (列) { 直のボタン(V, 列); }, 注: V.注 || V.直訳 || (V.直数 ? '' : '押すと、その場で入れかわるよ'), 押す: function (先) { 案を押す(V, 先); }, 決める: function () { 結を閉じる(V); } }); }
  function 案を押す(V, 先) { // 入れかわっている途中に押した分も、最後の1つは やる
    if (結待ち) { V.次押 = 先; return; } V.次押 = null; if (案.同(V.鎖.今, 先) && P.文 === V.鎖.後) return; 結待ち = true; function 済() { 結待ち = false; var 次 = V.次押; if (次) 案を押す(V, 次); else 溜まりを見る(); } 案へ(V, 先).then(済, 済);
  }
  function 選の鎖() { // いま選んでいる所に、前の案が残っていれば
    if (!選 || !P || !鎖係.済(紙鍵(P.id))) return null; var 番 = 選の番(); return 鎖係.列().filter(function (C) { return C.漫 ? C.場 === 漫の場(漫.選()) : 番 >= 0 && C.場 === (選.生 ? '生/' + (選.名 || '') : '所') && 今の始(C) === R.要[番].始; }).pop() || null;
  }
  function 前の案の品() { var C = 選の鎖(); if (!C || 結 && 結.鎖 === C && !結.畳) return null; return { 絵: '🕘', 字: '前の案', 題: 'この所の、前の形と案を出す', 押す: function () { var V = 札に(C); C.閉 = V.閉 = false; C.時 = Date.now(); 鎖係.覚える(); 結列 = 結列.filter(function (x) { return x !== V; }); if (結 && 結 !== V) 結列.unshift(結); 結 = V; V.畳 = false; 下を描く(); } }; }
  function 入れる(r) {
    if (r.漫 && r.三 && 三案を入れる(r)) return; if (r.漫) { 漫の返事を入れる(r); return; } if (r.まとめ) { まとめを分ける(r); return; } if (r.三 && !r.紙 && 三案を入れる(r)) return;
    var x = 直.読み解く(r.返文), 見せて = /《見せて[:：]\s*([^》]+)》/.exec(r.返文), 預 = /《預かり》/.test(r.返文); x.ひとこと = x.ひとこと.replace(/《見せて[^》]*》|《預かり》|《ひとつ》/g, '').trim(); r.秒 = Math.max(1, Math.round((Date.now() - (r.初め || r.出した || r.時)) / 1000));
    if (!x.直し.length && !r.紙) {
      if (見せて && (r.追回 || 0) < 2) { r.追回 = (r.追回 || 0) + 1; r.追 = (r.追 || []).concat(見せて[1].split(/[、,，\s]+/)).filter(function (t, i, a) { return t && a.indexOf(t) === i; }).slice(0, 16); r.返文 = ''; 手紙を出す(r, false, 'あなた: 《見せて: ' + 見せて[1].trim() + '》\n宿: 足して送り直したよ。これで最後まで作りきって'); return; }
      if (!r.全 && !預 && (x.全文ほしい || 見せて || ないと言う.test(x.ひとこと))) { var 前 = x.ひとこと; r.返文 = ''; 手紙を出す(r, true, (前 ? 'あなた: ' + 短く(前, 300) + '\n' : '') + '宿: ページを丸ごと付けたよ（けんじは元の字を持っていないので、けんじには聞かない）。これで最後まで作りきって'); return; }
      if (預 || 見せて || (r.全 && ないと言う.test(x.ひとこと))) { 預ける(r, x.ひとこと); return; }
    }
    if (!x.直し.length) { 終える(r, { r: r, 返: x.ひとこと || '直す所は無さそうだよ', 話だけ: true }); return; }
    var 今番 = r.紙 ? -1 : 場を探す(r); if (今番 >= 0) r.番の始 = R.要[今番].始; if (!r.紙) { var 鎖C = 同じ所の鎖(r, 今番); r.鎖 = 鎖C ? 鎖C.id : ''; r.親 = 鎖C ? 鎖C.今 : null; } // 待っている間に別の所を直していたら、場所がずれている
    var o = 直.当てる(P.文, x.直し, { 目安: r.番の始 >= 0 ? r.番の始 : 0, 済みは飛ばす: !!r.紙 }), 済み = o.結果.filter(function (y) { return y.わけ === '済み'; }).length, 入 = o.結果.filter(function (y) { return y.ok; }), 落 = o.結果.length - 入.length - 済み;
    if (r.紙 && 済み && !入.length) { 帳を変える('直/' + r.紙, { 済: true }); 結待ち = false; 溜まりを見る(); return; } // もう入っている紙は、もう一度 入れない
    if (!入.length) { if (!r.全 && !r.紙) { r.返文 = ''; 手紙を出す(r, true, '宿: さっきの《元》は、今の字のどこにも合わなかった。下の字から一字もかえずに写して'); return; } 終える(r, { r: r, 困: true, 返: x.ひとこと, 注: '入れる場所が見つからなかったよ' }); return; }
    var 所 = { 始: r.番の始 >= 0 ? r.番の始 : -1 }, 始 = 所.始; if (始 >= 0) 入.slice().sort(function (a, b) { return a.旧始 - b.旧始; }).forEach(function (y) { if (y.旧終 <= 所.始) 始 += y.新.length - (y.旧終 - y.旧始); else if (y.旧始 <= 所.始 && y.旧終 > 所.始) 始 = y.始; });
    var 前の文 = P.文, 動き = 芯.台本だけ(前の文) !== 芯.台本だけ(o.文), 注 = []; if (落) 注.push(落 + 'か所は入れる場所が見つからなかった'); if (!動き && r.話 === 'デ' && 芯.言葉だけ(前の文) !== 芯.言葉だけ(o.文)) 注.push('言葉も少し変わっているよ'); if (!動き && r.話 === '内' && 芯.見た目だけ(前の文) !== 芯.見た目だけ(o.文)) 注.push('見た目も少し変わっているよ');
    結待ち = true; (動き ? 動きを試す(o.文, 始, r) : Promise.resolve(null)).then(function (誤) { if (P && P.文 !== 前の文) return false; return 誤 ? { こわれた: 誤 } : 入れかえる(o.文, (r.子 || '愛莉') + 'の直し（' + 短く(r.言, 16) + '）', { 選始: 選 ? 今の選始(o.文, 前の文) : -1, 生: 選 && 選.生 ? 選 : null, 守る: true, 係: true }); }).then(function (y) {
      結待ち = false; if (y === true) { if (r.紙) 帳を変える('直/' + r.紙, { 済: true }); /* 入れたら すぐ印（「これでいく」を押さずに開き直すと、同じ紙が何度も入っていた） */ var 段物 = { id: r.id, 言: 短く(r.言, 60), 子: r.子, 項: r.項, 選字: r.選字, 秒: r.秒, 前: 前の文, 親: r.親, 単: true, 数: 入.length, 注: 注.join('。'), 見: r.生 ? { 名: r.名, 字: r.選字 } : null, 三: [{ 名: '', ひと: x.ひとこと || '直したよ', 文: o.文 }] }, C = r.鎖 && 鎖係.探す(r.鎖) || 鎖係.足す({ id: 印を作る('k'), 漫: false, 場: r.紙 ? '紙/' + r.紙 : ページの場(r, r.番の始), 始: r.番の始 >= 0 ? r.番の始 : -1, 後: 前の文, 段: [] }); 案.着いた(C, C.今 || { 段: 0, 案: -1 }, 前の文); 案.着いた(C, { 段: 案.つなぐ(C, 段物), 案: 0 }, o.文); if (始 >= 0) C.始 = 始; C.閉 = false; 鎖係.覚える(); var V = 札に(C); V.r = r; 終える(r, V); return; }
      if (y && y.こわれた) {
        if (!r.紙 && !r.直し直し && 今品 && P) { r.直し直し = true; var 体 = r.返文; r.返文 = ''; 手紙を出す(r, false, 'あなた:\n' + 体.slice(0, 6000) + '\n宿: それを入れて動かしたら「' + 短く(y.こわれた, 120) + '」で止まったので、まだ入れていない（下の字は入れる前のまま）。わけを直して、もう一度 全部の《直し》を返して'); return; }
        終える(r, { r: r, 困: true, 返: x.ひとこと, 注: 'この直しを入れるとページがこわれるので、入れてないよ（' + 短く(y.こわれた, 50) + '）' }); return; } r.状 = '届'; if (r.紙) delete 紙試[r.紙]; 頼みを覚える(); // 途中で別の品へ行った・その間に自分で直した: もう一度 今の文に当てる
      if (今品 && 今品.id === r.品 && P && P.文 !== 前の文) 溜まりを見る();
    }, function () { 結待ち = false; });
  }
  // 頼んだあとに別の所を見ている時、いま選んでいる所を選んだままにする
  function 今の選始(新, 旧) { var 番 = 選の番(); if (番 < 0) return -1; var a = R.要[番].始, 札 = 旧.slice(a, R.要[番].開終), p = 新.indexOf(札), 近 = -1; while (p >= 0) { if (近 < 0 || Math.abs(p - a) < Math.abs(近 - a)) 近 = p; p = 新.indexOf(札, p + 1); } return 近; }
  function 動きを試す(文, 始, r) { // 見えない窓で開いて、押した所を1回さわる。新しく出たまちがいの字を返す（無ければ null）
    var r2 = 芯.読む(文), 前の誤 = 今窓 ? 今窓.誤.slice() : [], この = 今品, W = 窓を作る(文, r2); W.枠.__試 = 1; function 新しい誤() { return W.誤.filter(function (t) { return 前の誤.indexOf(t) < 0; })[0] || null; }
    return W.準備.then(function () { if (今品 !== この || 新しい誤()) return; return new Promise(function (ok) { W.試済 = ok; setTimeout(ok, 1500); W.送る({ 試す: { 番: 始 >= 0 ? 芯.始まりで(r2, 始) : -1, 生: r.生 && r.名 ? { 名: r.名, 字: r.選字 || '' } : null } }); }); }).then(function () { var e = 新しい誤(); W.消す(); return e; });
  }
  // その場で作りきれない頼み: 帳に「預かり」で残す。作る係が直しの紙（頼み: <id>）を置くと、同じ場所に「前を見る／戻す／これでいく」で届く
  //   預けたら その場で話す係の列へ入る（裏の手紙）。進みは 一覧の「預けた直し」と 仕上がりの表に出る
  function 預ける(r, 返) { var 預鍵 = '預/' + r.品 + '/' + r.id; 帳を変える(預鍵, { 初: Date.now(), 言: r.言, 話: r.話, 項: r.項, 項名: 項名(r.項), 手: r.手, 見: r.見, 子: r.子, 返: 短く(返, 300) }); 預けを送る({ id: r.id, 品: r.品, 預: 帳[預鍵] }); 終える(r, { r: r, 返: (返 ? 返 + '\n' : '') + (絵つきか(r.言) ? '元の絵を開いて作って、ここに届けるね' : '作って、ここに届けるね') + '。できたらお知らせも出すよ。進みは ‹ の一覧の「預けた直し」で見られるよ', 話だけ: true }); 預けを待つ(); }
  function 終える(r, k) {
    r.状 = k.困 ? 'だめ' : '済'; r.返文 = ''; if (r.紙) k.紙 = r.紙; 頼みを覚える(); 札を出す(k, r); 下を描く(); 次を出す(); if (この品の(['届']).length) setTimeout(溜まりを見る, 80); // 前の返事を見ている間・よそを見ている間は、小さな印だけ
  }
  function 札を出す(k, r) {
    if (k.鎖) { 札を合わせる(k); k.閉 = false; } if (r.紙 && 待った紙か(r.紙)) { 届きを前に(k); return; } var 他所 = r.漫 ? !!選 && k.前 != null && 漫の場(漫.選()) !== 漫の場(r.選控) : 選 && k.前 != null && !(選.sg >= 0 && R && R.要[選.sg] && (R.要[選.sg].始 === k.始 || (k.見 && 選.字 === k.見.字)));
    if (結 === k) { k.畳 = !!他所; return; } if (結列.indexOf(k) >= 0) return; if (結 && 結.鎖 && !k.鎖 && 結.鎖.id === r.鎖) { 結列.unshift(結); 結 = k; return; } if (結 || 他所) { k.畳 = true; k.新 = true; } if (結) 結列.push(k); else { 結 = k; if (!他所) k.畳 = false; }
  }
  var 結列 = [];
  // お知らせの「作業場で見る」から来た時: その品を開き、届いた直しの札（前を見る・戻す・これでいく）を いちばん前に出す。前からの札は後ろに並べる
  var 届待 = null;
  function 待った紙か(名) { return !!(届待 && 届待.頼み) && 名.slice(-(届待.頼み.length + 4)) === '_' + 届待.頼み + '.md'; }
  function 届きを前に(k) { 届待 = null; 結列 = 結列.filter(function (x) { return x !== k; }); if (結 && 結 !== k) 結列.unshift(結); 結 = k; 結へ飛ぶ(k); }
  function 届きを見る(d) {
    var q = 届待 = { 計画: String(d.計画 || ''), 品: String(d.品 || ''), 頼み: String(d.頼み || '') }; 初 = false; 見えてる = true;
    return 欄決().then(function () {
      if (覗) 覗く(false); 表を閉じる(); if (今品 && 今品.id === q.品 && 計画 === q.計画) return;
      if (q.計画 === チラ名) return チラへ(チラ名 + '/品/' + q.品);
      if (今品) 閉じる(true); 声中 = '組/サイト'; 計画へ(q.計画); var x = 品を探す(q.品); if (x) 品を開く(x); else 家を描く();
    }).then(function () { return 読む(true); }).then(function () {
      if (届待 !== q) return; if (!今品) { var x = 品を探す(q.品); if (!x) { 届待 = null; 家を描く(); 知('その品が見つからなかったよ。🔄 でもう一度'); return; } 品を開く(x); } 届きを出す(q, 0);
    }, function (e) { if (届待 === q) { 届待 = null; if (!今品) 家を描く(); 知('届いた直しを読めなかったよ（' + わけ(e) + '）'); } });
  }
  function 届きを出す(q, 回) {
    if (届待 !== q) return; if (!今品 || 今品.id !== q.品 || 回 > 80) { 届待 = null; return; } var また = function () { setTimeout(function () { 届きを出す(q, 回 + 1); }, 300); };
    if (!形あり() || 結待ち) { また(); return; } var 紙 = 届いた分(今品).filter(function (x) { return 待った紙か(x.名); })[0];
    if (紙) { if (!q.試) { q.試 = 1; delete 紙試[紙.名]; } 溜まりを見る(); また(); return; }
    var C = 鎖係.列().filter(function (c) { return /^紙\//.test(String(c.場)) && 待った紙か(String(c.場)); })[0]; if (C) { var V = 札に(C); 札を合わせる(V); C.閉 = V.閉 = false; C.時 = Date.now(); 鎖係.覚える(); 届きを前に(V); return; } // もう入れてある物も、札を出し直す
    届待 = null; 知('「' + 短く((進み[q.頼み] || {}).一行 || 'お願いの直し', 40) + '」は、もうこのページに入っているよ');
  }
  function 結へ飛ぶ(k) { k.畳 = false; k.新 = false; var 番 = P && R && k.始 >= 0 ? 芯.始まりで(R, P.文 === k.後 ? k.始 : 近い始(k)) : -1; if (番 >= 0 && 今窓) 今窓.送る({ 選び直す: 番, 生: k.見, 見せる: true }); else if (k.r && k.r.漫) 漫.選ぶ(k.r.選控); else if (k.r && k.r.項) 項を選ぶ(k.r.項); k.畳 = false; 下を描く(); }
  function 近い始(k) { var x = 芯.読む(k.後), i = 芯.始まりで(x, k.始); if (i < 0) return -1; var 札 = k.後.slice(k.始, x.要[i].開終), p = P.文.indexOf(札), 近 = -1; while (p >= 0) { if (近 < 0 || Math.abs(p - k.始) < Math.abs(近 - k.始)) 近 = p; p = P.文.indexOf(札, p + 1); } return 近; }

  // ---- 待ちと結果の札
  function 待ちを描く() {
    var a = この品の(['待ち', '順', '届']); if (!a.length) return; var r = a[0], 列 = 要('div', 'sg-列', 上段); 要('i', 'sg-回', 列); var s = 要('span', 'sg-待字', 列); s.__r = r; s.__残 = a.length - 1; 待ちの字を替える();
    部.ボタン(列, { 字: 'やめる', 形: '小', 押す: function () { r.状 = 'やめた'; 頼みを覚える(); 下を描く(); 次を出す(); } });
    if (!針) 針 = setInterval(function () { if (!上段.querySelector('.sg-待字')) { clearInterval(針); 針 = 0; return; } 待ちの字を替える(); }, 1000);
  }
  var 針 = 0;
  function 待ちの字を替える() { var s = 上段.querySelector('.sg-待字'); if (!s || !s.__r) return; var r = s.__r, 秒 = Math.round((Date.now() - (r.初め || r.出した || r.時)) / 1000); s.textContent = (話絵[r.話] || '') + '「' + 短く(r.言, 22) + '」 ' + (r.途中 ? 短く(r.途中.replace(/愛莉/g, r.子).replace(/（[\d分秒]+）/g, ''), 30) : r.子 + 'が直しているよ') + '（' + (秒 < 60 ? 秒 + '秒' : Math.floor(秒 / 60) + '分' + 秒 % 60 + '秒') + (s.__残 ? '・あと' + s.__残 + 'つ' : '') + '）'; }
  // ---- 直した所の印: 前の形と今の形の差から、変わった所を見つけて、ページに緑の印を付ける（12-25 けんじ「どこが直ったかがわかんないから、そこを直しで見れるようにしたい」）
  function 直所(前, 後) { // → { 印: [要の番], 選び: [style で変わった形], 動: 動きが変わった, 全: ページ全体の決まり }
    var R2 = 芯.読む(後), 出 = { 印: [], 選び: [], 動: false, 全: false }; function 足す(列, v) { if (列.indexOf(v) < 0) 列.push(v); }
    直.当てる(前, 直.差(前, 後), { 厳しく: true }).結果.forEach(function (x) {
      if (!x.ok) return; var p = 0, z = 0, 長 = Math.min(x.元.length, x.新.length); while (p < 長 && x.元.charAt(p) === x.新.charAt(p)) p++; while (z < 長 - p && x.元.charAt(x.元.length - 1 - z) === x.新.charAt(x.新.length - 1 - z)) z++;
      var 始 = x.始 + p, 終 = Math.max(始, x.終 - z), 中 = -1; while (終 > 始 && /\s/.test(後.charAt(始))) 始++; while (終 > 始 && /\s/.test(後.charAt(終 - 1))) 終--; R2.要.forEach(function (e, i) { if (e.始 <= 始 && e.終 >= 終 && (中 < 0 || e.始 >= R2.要[中].始)) 中 = i; }); if (中 < 0) return; var e = R2.要[中];
      if (e.名 === 'style') { var 見つ = false; 後.slice(e.開終, e.内終).replace(/([^{}]+)\{([^{}]*)\}/g, function (m, s, d, 位) { var a = e.開終 + 位; if (a + m.length < 始 || a > 終) return m; s = s.replace(/\/\*[\s\S]*?\*\//g, '').trim(); if (!s || /^(from|to|[\d.]+%)/.test(s) || s.charAt(0) === '@') return m; 見つ = true; if (/^(:root|html|body)\b/.test(s)) 出.全 = true; else 足す(出.選び, s); return m; }); if (!見つ) 出.全 = true; return; }
      if (e.名 === 'script') { 出.動 = true; var 塊 = 芯.塊は(後, R2, 中); if (塊) 足す(出.印, 塊.番); return; }
      var 子 = R2.要.map(function (y, i) { return i; }).filter(function (i) { return R2.要[i].親 === 中 && R2.要[i].始 < 終 && R2.要[i].終 > 始 && !/^(script|style)$/.test(R2.要[i].名); }), 自 = R2.文々.some(function (t) { return t.親 === 中 && t.始 < 終 && t.終 > 始 && /\S/.test(後.slice(Math.max(t.始, 始), Math.min(t.終, 終))); });
      if (子.length && !自 && 始 >= e.開終) 子.slice(0, 12).forEach(function (i) { 足す(出.印, i); }); else if (/^(html|body)$/.test(e.名)) 出.全 = true; else 足す(出.印, 中);
    }); return 出;
  }
  function 漫の直所(前, 後) { // 変わった所を 押した時と同じ形で
    var a = JSON.parse(前), b = JSON.parse(後), 出 = [], 同 = function (x, y) { return JSON.stringify(x || null) === JSON.stringify(y || null); }; if (a.文 !== b.文) 出.push({ 種: '文' }); if (!b.場面) return 出; var A = a.場面 || {}; if (A.題 !== b.場面.題) 出.push({ 種: '題' });
    (b.場面.コマ || []).forEach(function (k, i) { if (!同((A.コマ || [])[i], k)) 出.push({ 種: 'コマ', コマ: i }); }); if (!b.場面.コマ) (b.場面.言 || []).forEach(function (k, i) { if (!同((A.言 || [])[i], k)) 出.push({ 種: '言', 何: i }); }); return 出;
  }
  var 印主 = null, 飛中 = false; // 印主 = いまページに出している印の もと
  function 印を合わせる() {
    var k = 結 && 結.前 != null && !結.困 && 結.前 !== 結.後 ? 結 : null; if (漫か()) { if (k && k.直の後 !== k.後) { k.直の後 = k.後; k.直 = 0; k.直数 = 漫の直所(k.前, k.後).length; } return; }
    if (!今窓 || !P) return; if (!k) { if (印主) { 印主 = null; 今窓.送る({ 直し印: null }); } return; } if (印主 && 印主.k === k && 印主.後 === k.後 && 印主.窓 === 今窓) return; if (P.文 !== k.後 || 今窓.文 !== undefined && !今窓.枠.isConnected) return;
    印主 = { k: k, 後: k.後, 窓: 今窓 }; var d = 直所(k.前, k.後); k.直 = 0; k.直数 = 0; k.直訳 = d.全 ? 'ページ全体の決まりも変わったよ' : ''; 今窓.送る({ 直し印: d, 飛ぶ: !k.畳 });
  }
  function 印の数(n) { if (!結 || !印主 || 印主.k !== 結 || 結.直数 === n) return; 結.直数 = n; 下を描く(); }
  function 直した所へ(k) {
    if (!k.直数) return; var i = k.直 % k.直数; k.直 = i + 1; if (漫か()) { 飛中 = true; 漫.選ぶ(漫の直所(k.前, k.後)[i]); 飛中 = false; var e = 見.querySelector('.mg-囲'); if (e) e.scrollIntoView({ block: 'center', behavior: 'smooth' }); } else if (今窓) 今窓.送る({ 直へ: i });
    札を見せる('📍 ' + (i + 1) + ' / ' + k.直数);
  }
  function 直のボタン(k, 列) { if (k.直数) 部.ボタン(列, { 絵: '📍', 字: '直した所 ' + k.直数 + 'か所', 題: '押すたびに、次の直した所へ飛ぶ', 押す: function () { 直した所へ(k); } }); }
  function 結を描く() {
    if (結 && 結.鎖 && P && !結待ち) { 案.合わせ直す(結.鎖, P.文); 札を合わせる(結); } 印を合わせる(); if (!結) return; var k = 結; var 箱 = 要('div', 'sg-返', 上段), 列 = 要('div', 'sg-列', 箱); if (k.困) 箱.setAttribute('data-困', ''); var im = 要('img', '', 列); im.src = '絵/' + (k.r.子 || '愛莉') + '/顔.webp?v=3'; im.alt = k.r.子 || '愛莉'; 要('span', '', 列, (k.返 || '') + (k.数 ? '（' + k.数 + 'か所' + (k.紙 ? '' : '・' + k.r.秒 + '秒') + '）' : '') + (k.注 && !k.三 ? '\n' + k.注 : ''));
    if (結列.length) 要('small', 'sg-小', 列, 'あと' + 結列.length); if (k.畳 && k.前 != null) { 箱.setAttribute('data-畳', '');  部.ボタン(列, { 字: '見る', 形: '小', 題: '直した所へ飛ぶ', 押す: function () { 結へ飛ぶ(k); } }); 部.ボタン(列, { 字: '✓', 形: '小', 題: 'これでいく', 押す: function () { 結を閉じる(k); } }); return; }
    if (k.三) { 三案を描く(k, 箱); return; } if (k.直数 || k.直訳) { var 直列 = 要('div', 'sg-列', 箱); 直のボタン(k, 直列); if (k.直訳) 要('span', 'sg-小', 直列, k.直訳); }
    var 押 = 要('div', 'sg-列', 箱); if (k.前 != null) {
      var b = 部.ボタン(押, { 字: '前を見る', 絵: '👀', 押す: function () { 見くらべる(k, b); } }); b.classList.add('sg-くら'); 部.ボタン(押, { 絵: '↩', 字: '戻す', 押す: function () { 結を戻す(k); } }); 部.ボタン(押, { 絵: '✓', 字: 'これでいく', 形: '送る', 押す: function () { 結を閉じる(k); 知(漫か() ? 'いいね。📣 の下書きも この形になるよ' : 'いいね。項目が仕上がったら「仕上がり」を押してね'); } });
    } else { if (k.困 && !k.紙) 部.ボタン(押, { 絵: '🔄', 字: 'もう一度頼む', 押す: function () { 結 = 結列.shift() || null; k.r.状 = '順'; k.r.全 = false; k.r.追回 = 0; k.r.直し直し = false; k.r.初め = 0; k.r.足 = 0; 頼みを覚える(); 次を出す(); 下を描く(); } }); 要('span', '', 押); 部.ボタン(押, { 字: '閉じる', 押す: function () { 結を閉じる(k); } }); }
  }
  function 結を閉じる(k) { k.閉 = true; if (k.鎖) { k.鎖.閉 = true; 鎖係.覚える(); } if (漫か()) 比べを終える(); if (k.紙) 帳を変える('直/' + k.紙, { 済: true }); if (前窓) { 前窓.消す(); 前窓 = null; } if (今窓) 今窓.枠.removeAttribute('data-裏'); 見札.hidden = true; if (結 === k) 結 = 結列.shift() || null; 下を描く(); 溜まりを見る(); }
  function 結を戻す(k) { if (!P || 結待ち) return; 結待ち = true; (k.鎖 ? 案へ(k, { 段: 0, 案: -1 }) : 入れかえる(案.合わせる(漫か(), k.後, P.文, k.前).文, '直しを戻した')).then(function (y) { 結待ち = false; if (y === true) { 知('元に戻したよ'); 結を閉じる(k); } }, function () { 結待ち = false; }); } // あとから別の直しをしていたら、この直しだけを逆に当てる
  function 前を片づける() { if (漫か()) 比べを終える(); if (前窓) { 前窓.消す(); 前窓 = null; } if (今窓) 今窓.枠.removeAttribute('data-裏'); 見札.hidden = true; }
  function 見くらべる(k, b) {
    if (漫か()) { var 前へ = !漫.比べ中(); if (前へ) { 漫.比べる(k.前); 見札.textContent = '前の形'; 見札.hidden = false; } else 比べを終える(); b.lastChild.textContent = 前へ ? '後を見る' : '前を見る'; b.setAttribute('aria-pressed', 前へ ? 'true' : 'false'); return; }
    if (前窓 && !前窓.枠.hasAttribute('data-裏')) { 前窓.枠.setAttribute('data-裏', ''); if (今窓) 今窓.枠.removeAttribute('data-裏'); 見札.hidden = true; b.lastChild.textContent = '前を見る'; b.setAttribute('aria-pressed', 'false'); return; }
    function 出す() { if (!前窓) return; 前窓.送る({ 様: '触る' }); if (今項) 前窓.送る({ 項目へ: 今項, 静か: true }); 前窓.送る({ 位: P.位 || 0 }); 前窓.枠.removeAttribute('data-裏'); if (今窓) 今窓.枠.setAttribute('data-裏', ''); 見札.textContent = '前の形'; 見札.hidden = false; b.lastChild.textContent = '後を見る'; b.setAttribute('aria-pressed', 'true'); }
    if (前窓) { 出す(); return; } var W = 前窓 = 窓を作る(k.前, 芯.読む(k.前)); W.準備.then(function () { if (前窓 === W) setTimeout(出す, 80); });
  }

  // ================= ほか
  function ほか(元) {
    元 = 元 && 元.nodeType ? 元 : 他ボ;
    if (チラか()) { チラのほか(); return; }
    var 候 = []; if (頁か() && !漫か()) 候 = 候.concat(頁のほかの手()); if (頁か()) 候 = 候.concat([{ 名: '変えた順（前の形）', 字: '🕘' }, { 名: '保管庫の新しい形を読む', 字: '🔄' }]); if (頁か()) { 候.push({ 名: '1枚のページに書き出す（保存だけ）', 字: '💾' }); if (選の番() >= 0 && 芯.塊は(P.文, R, 選の番())) 候.push({ 名: 'この塊を棚にしまう', 字: '🧩' }); 候.push({ 名: '棚の塊をここに置く', 字: '🧩' }); } if (今品.見本) 候.push({ 名: 'もとのページを開く', 字: '🔗' }); if (頁か() && 選) 候.push({ 名: '押した所を、新しい項目にする', 字: '＋' }); if (!頁か()) 候.push({ 名: '項目を足す', 字: '＋' }); 候.push({ 名: '使い方', 字: '❔' });
    if (漫か()) 候 = [{ 名: '変えた順（前の形）', 字: '🕘' }, { 名: '保管庫の新しい形を読む', 字: '🔄' }, { 名: '使い方', 字: '❔' }];
    部.選ぶ札(元, { 題: 今品.名, 候補: 候, 選んだ: function (n, x) { if (x && x.押す) { x.押す(); return; }
      if (n === '変えた順（前の形）') 前の形(); else if (n === 'もとのページを開く') 道具.小窓.外で開く(今品.見本); else if (n === '保管庫の新しい形を読む') 品を開く(今品);
      else if (n === '使い方') 使い方(); else if (/^1枚の/.test(n)) 欄決から().then(納面.書き出す); else if (n === 'この塊を棚にしまう') 納面.しまう(); else if (n === '棚の塊をここに置く') setTimeout(function () { 納面.選んで置く(他ボ); }, 60);
      else 道具.画面.字を聞く('項目の名前は？', 選 ? 短く(選.字, 16) : '', function (名) { 名 = String(名 || '').trim().slice(0, 30); if (!名) return; var id = 印を作る('j'); 帳を変える('項/' + 今品.id + '/' + id, { 名: 名, 所: 選 ? 選.所 : '' }); 今項 = id; if (頁か()) ページを出す(); 項々を描く(); if (表面) 表を描く(); 下を描く(); });
    } });
  }
  function 使い方() {
    表を閉じる(); 表面 = 要('div', 'sg-表', 品面); 品面.style.position = 'relative'; 表面.__前 = true; var t = 要('div', 'sg-帯', 表面); 部.ボタン(t, { 字: '‹ 戻る', 形: '小', 押す: function () { 表を閉じる(); if (!頁か()) 表を出す(true); } }); 要('div', 'sg-名', t, '使い方'); var 中 = 要('div', 'sg-表中', 表面);
    (漫か() ? [['👆', '押して選ぶ', '人・せりふ・コマを押すと ピンクの枠が付く。もう一度押すと やめる。長押しすると まとめて選べる。引っぱると 動く。'], ['➤', '言って直してもらう', '選んだまま、下の宿の欄に書いて送ると、直す人（🙋）が その場で直すよ。名札の ✕ で外すと、いつもの話に戻る。'], ['✏', '自分で書く', '✏ を押すと、その字が下の欄に入る。➤ か ✓ で決まり、✕ やめる で元に戻る。'], ['↩', 'やり直し', '↩ で1つ戻り、↪ で戻したのを やり直す。漫画ごとに覚えていて、宿を開き直しても使えるよ。保存は いつも自動。'], ['🎞', 'ほかの漫画へ', '題を押すと 一覧が出る。題は ✎ で直せるよ。']] : [['👆', '直したい所を押す', 'ピンクの枠が付いた所が「ここ」。まとまりごと選びたい時は、その囲みの 何も書いていない所を押すか、🧱 の中の「まわりごと」。'], ['➤', '言って直してもらう', '右下の丸が、いまの送り先。下に書くか 🎤 で話して押すと、その子が直すよ。動きの直しも、その場で。待っている間は ほかの所を見ても頼んでもいいよ。'], ['✏', '自分で書く', '選んだ文をもう一度押すと、その文が下の欄に入って、打つそばからページが変わる。改行もそのまま入るよ。右下の ✓ で決まり、✕ で元に戻る。漫画のせりふも同じだよ。'], ['🙂', '直す人をえらぶ', '道具の段の顔を押すと、送り先がその子に替わるよ。'], ['🎲', '3案くらべ', '頼むと、向きのちがう案が3つ届く。押すたびにその場で入れかわるから、気に入った所で決めてね。答えが1つに決まる直し（誤字や「消して」など）は1つだけ。「1つでいい」「3つ見せて」と書けば、そのとおりになるよ。'], ['🧩', '塊と、1枚への書き出し', 'ページは塊の集まり。塊の中を押して ⋯ の「この塊を棚にしまう」で取っておくと、ほかの品にも置ける（色はその品に合う）。💾 は、絵も字も動きも入った1枚のファイルにして、この端末に保存するよ。外には出ない。'], ['🖼', '画像を置く', '置きたい所を押して、下の ＋ で画像を選ぶ。その場で置けるよ。ピンクの角を引くと大きさが変わる。撮った場所などの覚えは消してから置くよ。'], ['🧱', '動かす・消す・複製', '枠ごと 上へ・下へ・複製・消す。消しても ↶ で戻るよ。'], ['📏', 'いくつも選ぶ', '長押しすると、まとめて選ぶ形になって、押した所がどんどん足される。もう一度長押しすると、全部はずれて いつもの形に戻るよ。パソコンは Shift を押しながらでも足せる。「同じ形」で、同じ見た目をいっぺんに選べるよ。'], ['🎞', 'Xの漫画', '「Xの漫画」から下書きを開くと、人や吹き出しを押して動かしたり、表情や構図を替えたりできるよ。直したら 📣 の同じ場所が替わる。出すのは 📣 の「まとめてOK」だけ。'], ['📍', '直した所の印', '頼んだ直しが入ると、変わった所に緑の印が付く。「📍 直した所」を押すと、順に飛べるよ。「これでいく」で消えるよ。'], ['↶', '戻す・やり直す', '変えるたびに覚えているよ。⋯ の 🕘 から、好きな時の形へ1回で。'], ['🌐', 'サイトに入れる', '公開するページだけに出るよ。変わった所と、見せない言葉が無いかを機械が見て、0か所の時だけ押せる。'], ['▶', 'プレビュー', '枠も板も消して、完成した形だけ。スマホとパソコンの幅も替えられるよ。'], ['📌', 'ふせん', '書いて 📌 を押すと、貼っておける。何も書かずに押すと、ふせんと仕上がりの表が開くよ。'], ['☑', '仕上がり', '項目ごとに、デザインと内容の仕上がりを付ける。全部そろったら運用開始。'], ['⌨', 'パソコンの近道', 'Ctrl+Enter 送る・Ctrl+Z 戻す・Ctrl+Y やり直す・Delete 消す・Ctrl+D 複製・Alt+↑↓ 動かす']]).forEach(function (x) { var g = 要('div', 'sg-記', 中); 要('b', '', g, x[0] + ' ' + x[1]); 要('div', '', g, x[2]); });
  }
  function 前の形() {
    var p = P; if (!p) return; 表を閉じる(); 表面 = 要('div', 'sg-表', 品面); 品面.style.position = 'relative'; var t = 要('div', 'sg-帯', 表面); 部.ボタン(t, { 字: '‹ ページ', 形: '小', 押す: 表を閉じる }); 要('div', 'sg-名', t, '変えた順（押すと、その時の形に）'); var 中 = 要('div', 'sg-表中', 表面), 列 = 部.一覧(中); 表面.__前 = true;
    function 行(絵, 題, 時, n) { 部.行(列, { 絵: n === p.歩 ? '📍' : 絵, 題: 題 + (n === p.歩 ? '（今ここ）' : ''), 横: 時刻(時), 押す: function () { 表を閉じる(); if (n === p.歩) return; var 前 = p.文, 新 = p.文, k; for (k = p.歩; k > n; k--) 新 = 案.戻る(新, p.歩み[k - 1]); for (k = p.歩; k < n; k++) 新 = 案.進む(新, p.歩み[k]); 入れかえる(新, '', { 歩: n - p.歩 }).then(function (y) { if (y === true) { 結 = { r: { 子: 設.相手(), 秒: 0 }, 返: '「' + 題 + '」の時の形にしたよ', 前: 前, 後: 新, 歩で: true }; 下を描く(); } }); } }); }
    for (var i = p.歩み.length; i > 0; i--) 行('🕘', p.歩み[i - 1].わけ, p.歩み[i - 1].時, i); 行('🌱', p.切れた ? 'いちばん古い控え' : '開いた時の形', p.始め || Date.now(), 0);
  }
  var 表の元 = 表を描く; 表を描く = function () { if (表面 && 表面.__前) return; 表の元(); };

  写しを読む(); var 初 = true;
  return {
    棚: 棚, 公開のサイト: function (台, 外) { 入口.公開のサイト(台, 外, 計画 === チラ名 ? function () { var c = 蔵.読む('写し/' + (前計画 || String(蔵.読む('計画', '') || '')), null); return c && Array.isArray(c.品々) ? c.品々 : []; } : null); if (!品々.length && 計画 !== チラ名) return 読み直す().then(function () { 入口.公開のサイト(台, 外); }); },
    開け: function (番) { if (!(+番 > 0)) return; 初 = false; 見えてる = true; if (覗) 覗く(false); 表を閉じる(); var x = 漫.番で(+番); if (今品 === x && P) { 寸を合わせる(); return; } 漫へ(x); }, 今どこ: 今どこ, 親: 親, 届きを見る: 届きを見る, 元の所: function () { return 今どこ().split('#')[0]; }, そこへ: そこへ, 絵を持って来た: function (fs) { if (宿欄) 宿欄.荷を足す(fs); else 持ち = [].concat(持ち || [], [].slice.call(fs)); if (今品) { if (覗) 覗く(false); if (宿か()) 宿欄.焦点(); } else if (声中 !== '組/サイト') そこへ('組/サイト'); 道具.知らせ.出す(今品 ? '絵を欄に付けたよ。置く所を押して「紙に貼る」だよ' : '絵を欄に付けたよ。直したいページを開いてね'); }, 絵が付いた: function () { if (チラか() && チラ().書庫から付いた(道具.入力.指した絵('作業場'))) { 道具.入力.絵を指す('作業場', null); return; } if (今品) { if (覗) 覗く(false); 欄.focus(); } else if (声中 === '組/サイト') 家を描く(); else そこへ('組/サイト'); }, 預かりの様子: 預かりの様子, 帳を受ける: function (鍵, 値) { if (!帳[鍵] || (帳[鍵].時 || 0) < 値.時) { 帳[鍵] = 値; if (今品 && !覗) 下を描く(); } },
    見えた: function () { setTimeout(預けを待つ, 1200);
      見えてる = true; if (漫役) { if (初) { 初 = false; 読み直す(); } if (今品) { 下を描く(); 寸を合わせる(); 溜まりを見る(); } return; }
      絵係.片づける(); 入口.並べ直す(); if (初) { 初 = false; 家を描く(); var 前 = 蔵.読む('今', null); if (!声中 && 前 && 前.計画 === チラ名) { チラへ('チラシ/品/' + 前.品); return; } var x = !声中 && 前 && 前.計画 === 計画 && 品を探す(前.品); if (x) { 声中 = '組/サイト'; /* 前に開いていたページの ‹ は サイト一覧へ */ 品を開く(x); } 読み直す(); } else if (今品) { 寸を合わせる(); 溜まりを見る(); } else { 家を描く(); 読み直す(); }
    },
    隠れた: function () { 入.マを止める(); var p = P, 決 = 欄決(); 見えてる = false; 二段を塗る(); 決.then(function () { if (p) { 紙を覚える(p); 紙をしまう(p); } }); if (帳針) 帳をしまう(); },
    家を見せる: 家を見せる, 返事: 返事, 相手が替わった: function () { if (今品 && !覗) 送り先を描く(); }
  };
};
