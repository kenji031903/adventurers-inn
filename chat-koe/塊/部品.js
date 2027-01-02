// 部品 版32（2027-01-02）: 選ぶ札 の候補に 映（動画の住所。音なしでくり返す）
// 部品 版31（2027-01-01）: 文の飾り に 字のそろえ（<span align>）と 字の形（<bdi class>）
// 部品 版30（12-28）: 文の飾り に 字の色（<font color>）と 重ねた印（太字の中のペンなど）
// 部品 版29（12-28 けんじ「縦長になっちゃってるのが気になる」）: 行 に o.下（題の下にもう1段。置き場の道など長い字）。横 は 幅の半分まで（長い横が 題を1字ずつ縦に折っていた）
// 部品 版28（12-27 けんじ「検索は一つの塊で、複数の場所で使い回せる」「入り口ごとに変える」）: さがす と さがす用意。当て方の賢さは 塊/さがす芯.js（骨組みの置き場の本物を機械が写した物）に1つだけ。画面はここから借りて、見せ方だけを自分で決める
//   芯は 起動では読まない。さがす欄に触れた時に初めて読む。届く前と 読めない時は、前と同じ「字が入っているか」で探す（探せなくはならない）
// 部品 版26（12-27）: 大きく見る に o.待つ(番, わけ) → {字, ms}。まだ届いていない絵は「開けなかった」と言わずに その字を出し、静かに聞き直して 届いたら出す
// 部品 版25（12-25 けんじ「字を選んでいて枠の外へ出ると閉じちゃう」）: 組を開く の「外を押すと閉じる」は 土台の 枠の外を押したか で決める
// 部品 版24（12-24 けんじ「宿全体を見てみて」）: わけ（まちがいを短い言葉に）と 読めない（読めなかった時の1文。前に見た分があれば いつの分か）を1か所に。「無い」と「読めなかった」を まちがえない形
// 部品 版22（12-23 けんじ「グループは他のやつと同じ見た目で、アイコンがちょっとずれて被る感じ」）: 重ね絵（グループの印）と 組を開く（中のボタンを、押した所に出す札）。メニューとチャットの左の板が借りる
// 部品 版20（12-23 けんじ「入ってるアプリから選ぶ、字が薄透明でめっちゃ見づらい」）: アプリ選び（スマホに入っているアプリの一覧・絞りこみ・絵・印）を1か所に。メニューの 📲 と 🔔 が借りる。字は白い紙に濃い茶
// 部品 版19（12-23 けんじ「マイクボタンって同じ機能なんだけど、部品違いがいろんなところにある。色は浮かないように」）: マイク（声で書くボタン）の形をここ1か所に。形と大きさは宿じゅう同じ、色はその画面のボタンの色
// 部品 版15（12-23）: 文を整える は 】 で終わる返事も言い切りと見る（【約束の候補: …】で終わる早い返事が削られて、📜 の札が出なかった）
// 部品 版12（12-22）: 文の飾り（Markdown の行の中: **太**・==印==・~~消し~~・`符`・[[つなぎ]]・![[絵]]）を1か所に。知識の書庫 と いっしょに書く が借りる
// 部品 版11（12-19）: 選ぶ札（押したものの近くに小さな選びの札。チャットの顔の服えらびなど。外を押すと閉じる）
// 部品 版10（12-19）: 文を整える（切れた返事を最後の言い切りまでに）
// 部品 版9（12-19）: 問いのカードに o.中止（🚫 中止する・書く／あとでと同じ列）
// 部品（版8: 12-19 ケンジ「開くのは爆速で、更新もすぐ終わる感じ。絵日記とか他のも全部」: 読みこみ（写しを持つ画面みな）で、1分以内の写しは聞き直さない・前の版を呼ぶ側に渡し、宿が {同じ:true} と返せば中身を受けとらず写しのまま）
// 部品（版6: 12-18 ケンジ「つまんでというよりはゲージみたいなので。小さくするとつかめなくなる」）: 大きさゲージ（画面の下に固定の帯。品の大きさに関係なく同じ大きさでつかめる）と 長押し を1か所に。
// 部品（版6: 大きく見る に o.ボタン（左上に並ぶ。絵日記の 🗑 消す））
// 部品（版4: 12-18 ケンジ「1回目も複数同時に読む・2回目からは前の分をすぐ・新しい分だけ足す」）: 読みこみ は 中身が変わっていなければ描き直さない（ちらつかない・読んでいる所がずれない）。
//   写しを持つ読みこみは、開いてしばらくしてから 裏でまとめて（3つずつ同時に）読んでおく。窓を開いたときは写しがすぐ出る。15分以内に読んだものは読まない。
// 部品（版3: 中身を描くで JSON をそのまま出さない・読みこみは前に読んだ分をすぐ出す）
// 部品（版2: 欄 を足した。書く欄はどの塊もここで作る）: ボタン・札（タブ）・一覧・カード・タイル・スイッチ・読みこみの形を、たった1か所で作る塊（横の仕組み）。
// どのページの「戻る」も「送る」も「木の札」も、ここで作るので同じ形になる。形を直すときは、ここと 骨組み.css の 部-* だけを直す。
// ほかの塊は 道具.部品.ボタン(...) のように借りるだけ（部品を直書きで作らない）。
土台.塊を登録({ 名前: '部品', 版: 'v34', 道具: ['画面', '部品', '小窓', '知らせ'], 席: 'なし', 聞く: [], 出す: [] }, function (道具) {
  function 要(t, c, 親, 字) { var e = document.createElement(t); if (c) e.className = c; if (字 != null) e.textContent = 字; if (親) 親.appendChild(e); return e; }
  var 形の名 = { 普: 1, 丸: 1, 送る: 1, 戻る: 1, 小: 1, 大: 1, 危: 1, 札: 1 };
  // ボタン: o = {字, 絵, 形, 押す, 題}
  function ボタン(親, o) {
    o = o || {};
    var b = 要('button', '部-ボ', 親); b.type = 'button';
    // 丸 は絵だけのボタンの形。字があるのに 丸 を頼まれたら いつもの形にする（44px の丸に字が押しこまれて「書」「く」に割れた。12-22 ケンジ「同じ書くボタンなのに丸くなっちゃってたりする…結構嫌なんだ」）
    b.setAttribute('data-形', !形の名[o.形] || (o.形 === '丸' && o.字) ? '普' : o.形);
    if (o.絵) 要('span', '部-ボの絵', b, o.絵);
    if (o.字) 要('span', '部-ボの字', b, o.字);
    if (o.題) b.title = o.題;
    if (o.押す) b.onclick = function (ev) { o.押す(ev); };
    return b;
  }
  // マイク: 声で書くボタン。o = {題, 押す, 肌}。録っている間は 声を付ける が data-録る を立て、■ に替わる
  //   絵は線の絵で、色は字の色（currentColor）。だからどの画面でも、となりのボタンと同じ色になる。肌 を渡すと 部-ボ の代わりにその名の色（チャットの欄・欄のすみ）
  //   押しても欄から目を離さない（スマホでキーボードが閉じない・字がカーソルの所に入る）
  function マイク(親, o) {
    o = o || {};
    var b = 要('button', '宿マ ' + (o.肌 || '部-ボ'), 親); b.type = 'button'; b.setAttribute('data-形', '丸'); b.setAttribute('data-マイクなし', ''); b.title = o.題 || '声で書く'; b.setAttribute('aria-label', o.題 || '声で書く');
    b.innerHTML = '<svg class="宿マ-絵" viewBox="0 0 24 24" aria-hidden="true"><rect x="8.7" y="2.6" width="6.6" height="11.6" rx="3.3" fill="currentColor"/><path d="M5.4 11.2a6.6 6.6 0 0 0 13.2 0M12 17.8v3.4M8.6 21.2h6.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><svg class="宿マ-止" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2.4" fill="currentColor"/></svg>';
    b.addEventListener('pointerdown', function (e) { e.preventDefault(); }); b.addEventListener('mousedown', function (e) { e.preventDefault(); });
    if (o.押す) b.addEventListener('click', function (ev) { o.押す(ev); });
    return b;
  }
  function 見出し(親, 字) { return 要('h3', '部-見出し', 親, 字); }
  function 帯(親) { return 要('div', '部-帯', 親); }
  function 中(親) { return 要('div', '部-中', 親); }
  function 空(親, 字) { return 要('div', '部-空', 親, 字); }
  function 様子(親, 字) { return 要('span', '部-様子', 親, 字 || ''); }
  // 札たち（木の札のタブ）: 並び = [{名, 絵, 字}]。選ぶ(名) を呼ぶと札が光り、選んだ(名) が来る。字 は見せる名（無ければ 名）
  //   版16（12-23 けんじ「タブのサイズが全部違って分かりづらい。木の板のタブの部品に合わせたい」）: o.形 = '板' で、下のタブ（チャット・進捗・書庫）と同じ木の板の札。
  //   絵が上・名が下・ぜんぶ同じ大きさ。狭い所は2段、広い所は1段。形は 骨組み.css の 板札（下のタブと同じ1つの決まり）
  //   版27（12-27）: o.形 = '重ね' で、窓の題のすぐ下に付く見出しの札（重ねたボタンの切りかえ）。中身の札とまちがえないように 形も名も別。並びに 画像・外（よそで開く物 ↗）も書ける
  function 札たち(親, 並び, 選んだ, o) {
    var 板 = !!(o && o.形 === '板'), 重 = !!(o && o.形 === '重ね'), 帯 = 要('nav', 板 ? '板札たち' : 重 ? '重札たち' : '部-札たち', 親), 札 = {};
    if (!(o && o.選び)) 帯.setAttribute('data-札払い', ''); // 01-02 左右に払うと となりの札へ（動きは 土台.js の払い）。o.選び = 画面の切りかえでなく ただの選ぶ物（払いを付けない）
    if (板) { 帯.style.setProperty('--板の数', 並び.length); 帯.style.setProperty('--板の半分', Math.ceil(並び.length / 2)); }
    並び.forEach(function (x) {
      var b = 要('button', 板 ? '板札' : 重 ? '重札' : '部-札', 帯, 板 || 重 ? null : (x.絵 ? x.絵 + ' ' : '') + (x.字 || x.名)); b.type = 'button';
      if (重) { if (x.画像) { var i = 要('img', '重札-画像', b); i.src = x.画像; i.alt = ''; } else 要('b', '重札-絵', b, x.絵 || '・'); 要('span', '重札-名', b, x.字 || x.名); if (x.外) 要('span', '重札-外', b, '↗'); b.setAttribute('data-札', x.名); }
      if (x.外) b.setAttribute('data-外', '');
      if (板) { 要('b', '土台-札の絵', b, x.絵 || '・'); 要('span', '土台-札の名', b, x.字 || x.名); }
      b.onclick = function () { if (x.外) 選んだ(x.名); else 選ぶ(x.名); }; 札[x.名] = b; // 外 = よそで開く物（アプリ・リンク）: 押しても、選んだ印は動かさない
    });
    function 光らせる(名) { Object.keys(札).forEach(function (k) { if (k === 名) 札[k].setAttribute('aria-current', 'page'); else 札[k].removeAttribute('aria-current'); }); }
    function 選ぶ(名) { 光らせる(名); if (選んだ) 選んだ(名); }
    return { 帯: 帯, 選ぶ: 選ぶ, 光らせる: 光らせる };
  }
  function 一覧(親) { return 要('div', '部-一覧', 親); }
  // 行: o = {絵, 題, 横, 下, 押す, 済}。横 = 日付など短い物（長い時は 幅の半分で … になる）。置き場の道のような長い字は 下（題の下にもう1段）へ
  function 行(親, o) {
    var r = 要(o.押す ? 'button' : 'div', '部-行', 親); if (o.押す) { r.type = 'button'; r.onclick = function () { o.押す(r); }; }
    if (o.済) r.setAttribute('data-済', '1');
    要('span', '部-行の絵', r, o.絵 || '・'); var 題 = 要('span', '部-行の題', r, o.題 == null ? '' : String(o.題)); if (o.下) 要('span', '部-行の下', 題, String(o.下)); if (o.横) 要('span', '部-行の横', r, String(o.横));
    return r;
  }
  // カード: o = {題, 文, 絵}
  function カード(親, o) {
    var c = 要('section', '部-カード', 親);
    if (o.題) 要('h4', '部-カードの題', c, (o.絵 ? o.絵 + ' ' : '') + o.題);
    if (o.文 != null) 要('div', '部-カードの文', c, String(o.文));
    return c;
  }
  function タイルたち(親) { return 要('div', '部-タイルたち', 親); }
  // 重ね絵（版22）: グループの印。中の先頭2つの絵を、少しずらして重ねる（12-23 けんじ「2個並ぶんじゃなくて、ちょっとずれて被るぐらい」）。1つしか無い時は、後ろに白紙の札を敷く
  //   品々 = [{絵, 画像}]。大きさは字の大きさ（em）で決まる。先頭が手前（右下）、2つ目が後ろ（左上）
  function 重ね絵(親, 品々) {
    var e = 要('span', '部-重ね', 親); e.setAttribute('aria-hidden', 'true'); 品々 = 品々 || [];
    [品々[1], 品々[0]].forEach(function (p, n) {
      var c = 要('span', '部-重ねの絵', e); c.setAttribute('data-面', n ? '手前' : '後ろ');
      if (!p) c.setAttribute('data-空', ''); else if (p.画像) { var i = 要('img', '', c); i.src = p.画像; i.alt = ''; } else c.textContent = Array.from(String(p.絵 || '・')).slice(0, 4).join('');
    });
    return e;
  }
  // 組を開く（版22）: グループの中のボタンを、押した所（元）に重ねて出す札。親 = 札を置く箱（メニューの板）か document.body。外を押す・Esc で閉じる。
  //   o = {名, 品々:[{鍵, 名前, 絵, 画像, 押す}], 初めて（開く動きを付ける）, 閉じた()}。出てすぐの0.35秒は押したを受けない（続けて2回さわった指で、中のボタンが開かないように）
  function 組を開く(親, 元, o) {
    var 幕 = 要('div', '部-組の幕', 親), 札 = 要('div', '部-組の札', 幕), 出た = Date.now(), 外 = 親 === document.body; if (外) 幕.setAttribute('data-外', '');
    幕.setAttribute('data-払いなし', ''); 札.setAttribute('role', 'dialog'); 札.setAttribute('aria-label', 'グループ ' + (o.名 || '')); if (o.初めて !== false) 札.setAttribute('data-初', '');
    要('div', '部-組の名', 札, o.名 || 'グループ'); var 閉 = 要('button', '部-組の閉', 札, '✕'); 閉.type = 'button'; 閉.setAttribute('aria-label', 'グループを閉じる'); 閉.onclick = function () { 閉じる(); }; var 並 = タイルたち(札);
    (o.品々 || []).forEach(function (p) { タイル(並, { 絵: String(p.絵).slice(0, 4), 画像: p.画像 || '', 字: p.名前, 押す: function () { if (o.初めて !== false && Date.now() - 出た < 350) return; if (外) 閉じる(); p.押す(); } }).setAttribute('data-品', p.鍵 || ''); });
    var 地 = 幕.getBoundingClientRect(), r = 元.getBoundingClientRect(), 高 = 札.offsetHeight, 幅 = 札.offsetWidth;
    札.style.top = Math.max(8, Math.min(地.height - 高 - 8, r.top - 地.top)) + 'px'; 札.style.left = Math.max(8, Math.min(地.width - 幅 - 8, r.left - 地.left + r.width / 2 - 幅 / 2)) + 'px';
    function 閉じる() { document.removeEventListener('keydown', 鍵, true); if (幕.parentNode) 幕.parentNode.removeChild(幕); if (o.閉じた) { var f = o.閉じた; o.閉じた = null; f(); } }
    function 鍵(e) { if (!幕.isConnected) { document.removeEventListener('keydown', 鍵, true); return; } if (e.key === 'Escape') { e.stopPropagation(); 閉じる(); } }
    幕.addEventListener('click', function (e) { if (道具.画面.枠の外を押したか(e, 幕) && Date.now() - 出た >= 350) 閉じる(); }); document.addEventListener('keydown', 鍵, true);
    return { 閉じる: 閉じる };
  }
  // タイル: o = {絵, 画像, 重ね（グループ: 中の品々）, 字, 押す}
  function タイル(親, o) {
    var b = 要('button', '部-タイル', 親); b.type = 'button';
    if (o.重ね) 重ね絵(b, o.重ね); else if (o.画像) { var i = 要('img', '部-タイルの画像', b); i.src = o.画像; i.alt = ''; i.loading = 'lazy'; }
    else 要('span', '部-タイルの絵', b, o.絵 || '・');
    要('span', '部-タイルの字', b, o.字 || '');
    if (o.押す) b.onclick = function () { o.押す(b); };
    return b;
  }
  // スイッチ: o = {字, 値, 変わる}
  function スイッチ(親, o) {
    var l = 要('label', '部-スイッチ', 親); var i = 要('input', '', l); i.type = 'checkbox'; i.checked = !!o.値;
    要('span', '部-スイッチの字', l, o.字 || '');
    i.onchange = function () { if (o.変わる) o.変わる(i.checked); };
    return i;
  }
  // 欄: 札つきの書く欄。o = {字, 型, 値, 複数, 印}。返すのは input / textarea（.value で読む）
  function 欄(親, o) {
    o = o || {};
    var l = 要('label', '部-欄', 親); 要('span', '部-欄の字', l, o.字 || '');
    var i = 要(o.複数 ? 'textarea' : 'input', '部-欄の中', l);
    if (!o.複数) i.type = o.型 || 'text'; else i.rows = 3;
    if (o.値 != null) i.value = o.値;
    i.autocomplete = o.型 === 'password' ? 'new-password' : 'off'; i.spellcheck = false;
    i.setAttribute('autocapitalize', 'off'); i.setAttribute('autocorrect', 'off');
    if (o.印) i.placeholder = o.印;
    return i;
  }
  // 中身を描く: 宿の返事（形が部屋ごとにちがう）を、そのまま読みやすく並べる。配列は一覧、物はカード、字は字
  function 名らしい(x) { if (!x || typeof x !== 'object') return String(x); var k = ['題', '名前', '名', 'タイトル', 'title', 'name', '文', '本文', 'text', 'id']; for (var i = 0; i < k.length; i++) if (x[k[i]] != null && typeof x[k[i]] !== 'object') return String(x[k[i]]); return ''; }
  function 横らしい(x) { if (!x || typeof x !== 'object') return ''; var k = ['時', '日', '日付', '更新', '値', '数', 'date', 'at', '状態']; for (var i = 0; i < k.length; i++) if (x[k[i]] != null && typeof x[k[i]] !== 'object') return String(x[k[i]]).slice(0, 24); return ''; }
  var 隠す鍵 = { 済: 1, 無: 1, ok: 1, 鍵: 1 };
  function 中身を描く(親, d, o, 深さ) {
    o = o || {}; 深さ = 深さ || 0;
    if (d == null || d === '') return 空(親, o.空 || 'まだ何もないよ');
    if (typeof d !== 'object') return 要('div', '部-文', 親, String(d));
    if (Array.isArray(d)) {
      if (!d.length) return 空(親, o.空 || 'まだ何もないよ');
      var l = 一覧(親);
      d.slice(0, o.いくつ || 60).forEach(function (x) {
        if (x && typeof x === 'object' && 深さ < 1 && Object.keys(x).some(function (k) { return x[k] && typeof x[k] === 'object'; })) { var c = カード(l, { 題: 名らしい(x) || '・' }); 中身を描く(c, 残り(x), o, 深さ + 1); }
        else 行(l, { 絵: o.絵 || '・', 題: 名らしい(x) || 平らに(x).slice(0, 120), 横: 横らしい(x), 押す: o.押す ? function () { o.押す(x); } : null });
      });
      return l;
    }
    var 箱 = 要('div', '部-中身', 親);
    Object.keys(d).filter(function (k) { return !隠す鍵[k]; }).forEach(function (k) {
      var v = d[k];
      if (v && typeof v === 'object' && 深さ < 2) { var c = カード(箱, { 題: k }); 中身を描く(c, v, o, 深さ + 1); }
      else { var r = 要('div', '部-対', 箱); 要('span', '部-対の名', r, k); 要('span', '部-対の値', r, v && typeof v === 'object' ? 平らに(v).slice(0, 160) : typeof v === 'number' ? 数(v) : String(v)); }
    });
    return 箱;
  }
  // 平らに: 中が字や数だけのものは「名 値 · 名 値」の一行に（JSON のまま出さない）
  function 平らに(v) {
    if (v == null) return '';
    if (typeof v !== 'object') return String(v);
    if (Array.isArray(v)) return v.map(平らに).join('、');
    return Object.keys(v).filter(function (k) { return !隠す鍵[k]; }).map(function (k) { var x = v[k]; return (typeof x === 'object' && x) ? k + ' ' + 平らに(x) : k + ' ' + (typeof x === 'number' ? 数(x) : String(x)); }).join(' · ');
  }
  function 数(n) { return Math.abs(n) >= 1000 ? n.toLocaleString('ja-JP') : String(n); }
  function 残り(x) { var y = {}; Object.keys(x).forEach(function (k) { if (['題', '名前', '名', 'タイトル', 'title', 'name'].indexOf(k) < 0) y[k] = x[k]; }); return y; }
  // わけ: 口や門のまちがい（Error か {わけ}）を、見せてよい短い字に。言葉そのものは 土台 の わけの言葉 が決める
  function わけの字(e) { return String(e && (e.わけ || e.message || e.err) || (typeof e === 'string' ? e : '') || '').replace(/\s+/g, ' ').slice(0, 60); }
  // 読めない: 前 = 前に見た分があれば その時刻（分からなければ true）、無ければ 0。何 = 「日記」など（なくてよい）
  function 読めない(e, 前, 何) {
    var w = わけの字(e), わ = w ? '（' + w + '）' : '', t = 前 && 前 !== true ? new Date(+前) : null;
    if (前) return '前に見た分' + (t && !isNaN(t) ? '（' + (t.toDateString() === new Date().toDateString() ? '' : (t.getMonth() + 1) + '/' + t.getDate() + ' ') + t.getHours() + ':' + ('0' + t.getMinutes()).slice(-2) + '）' : '') + 'を出しているよ。新しくできなかったの' + わ;
    return (何 ? 何 + 'を' : '') + '読めなかったよ' + わ + '。消えたわけじゃないよ';
  }
  // 読みこみ: 呼ぶ() → Promise。読んでいる・読めなかった（🔄 もう一度）・描く を、どの部屋でも同じ形で出す
  // o.写し = { しまう: 呼んだ塊の 道具.しまう, 名: '…' } を渡すと、前に読んだ分をすぐ出して、裏で新しくする（2回目からは待たない）
  var 先の列 = [], 先の札 = 0;
  function 読みこみ(親, 呼ぶ, 描く, o) {
    var 様 = 要('div', '部-読みこみ', 親), 中身 = 要('div', '部-読んだ', 親), 写し = o && o.写し, 出した = false, 出した字 = '';
    function 写しの名() { return '写し/' + (typeof 写し.名 === 'function' ? 写し.名() : 写し.名); }
    function 良いか(r) { return !(r && (r.無 || r.まちがい || r.err)); }
    function しまう(r, t) { if (!写し) return; try { if (t.length < 150000) 写し.しまう.書く(写しの名(), { 時: Date.now(), d: r, 版: r && r.版 || '' }); } catch (e) { } }
    function 巻き() { var n = 中身; while (n && n !== document.body) { if (n.scrollHeight > n.clientHeight + 4 && n.scrollTop) return n; n = n.parentNode; } return null; }
    function 出す(r, t) { var 巻 = 巻き(), 上 = 巻 ? 巻.scrollTop : 0; 中身.innerHTML = ''; 描く(中身, r); 出した = true; 出した字 = t; if (巻) 巻.scrollTop = 上; }
    function 読む() {
      var 強く = arguments.length > 0; // 🔄 で押されたとき（押す は ev を渡す）は必ず聞き直す
      var w = 写し ? 写し.しまう.読む(写しの名(), null) : null;
      if (写し && !出した) { if (w && w.d) { try { 中身.innerHTML = ''; 描く(中身, w.d); 出した = true; 出した字 = JSON.stringify(w.d); } catch (e) { } } }
      // 版8: 1分以内に読んだ写しなら聞き直さない（開くのは一瞬）。宿が 版 を返すなら、次は 前の版 を渡して「同じ」なら中身を受けとらない（変わった分だけ）
      if (!強く && 出した && w && w.時 && Date.now() - w.時 < 60000) { 様.hidden = true; return Promise.resolve(); }
      様.textContent = 出した ? '新しくしているよ…' : '読んでいるよ…'; 様.hidden = false;
      var 前の版 = w && (w.版 || (w.d && w.d.版)) || '';
      return Promise.resolve(前の版).then(呼ぶ).then(function (r) {
        if (r && r.同じ === true && 出した && w) { 様.hidden = true; try { 写し.しまう.書く(写しの名(), { 時: Date.now(), d: w.d, 版: r.版 || 前の版 }); } catch (e) { } return; }
        if (!良いか(r)) throw r;
        var t = ''; try { t = JSON.stringify(r); } catch (e) { }
        様.hidden = true;
        if (!(出した && t && t === 出した字)) 出す(r, t); // 変わっていなければ そのまま（ちらつかない）
        しまう(r, t);
      }, function (e) {
        様.innerHTML = ''; 要('span', '', 様, 読めない(e, 出した ? w && w.時 || true : 0));
        ボタン(様, { 字: 'もう一度', 絵: '🔄', 形: '小', 押す: 読む });
      });
    }
    // 裏で温める: 画面には触らず、写しだけ新しくする（開いたときに すぐ出るように）
    function 温める() {
      if (!写し || 出した) return Promise.resolve();
      var w = 写し.しまう.読む(写しの名(), null); if (w && w.時 && Date.now() - w.時 < 15 * 60000) return Promise.resolve();
      return Promise.resolve().then(呼ぶ).then(function (r) { if (良いか(r)) { var t = ''; try { t = JSON.stringify(r); } catch (e) { } しまう(r, t); } }, function () { });
    }
    if (写し && !(o && o.先に読まない)) { 先の列.push(温める); if (!先の札) 先の札 = setTimeout(まとめて温める, 6000); }
    return { 読む: 読む, 中身: 中身 };
  }
  function まとめて温める() {
    var 列 = 先の列.slice(); 先の列 = []; 先の札 = 0;
    function 一つ() { var f = 列.shift(); if (f) return f().then(一つ); }
    return Promise.all([一つ(), 一つ(), 一つ()]);
  }
  // ---- 大きく見る（版5: 12-18 ケンジ「チャットの画像をタップしたらアップで」）: 絵を全画面で見る形は、宿じゅうでここ1つ（チャット・書庫・絵日記が借りる）。
  //   o: {数, 始め, 取る(i) → URL か Promise, 字(i)?, 閉じた()?, だめ(i)?, 動(i)?}。2本指で広げる・ダブルタップで2.5倍・広げたら1本指で動かす・
  //   広げていなければ左右に払って前後・外側をタップ／✖／スマホの戻る で閉じる。返すのは {閉じる}
  function 大きく見る(o) {
    o = o || {}; var 数 = Math.max(1, +o.数 || 1), i = Math.max(0, Math.min(数 - 1, +o.始め || 0)), 開 = true, 世 = 0;
    var 幕 = document.createElement('div'); 幕.className = '部-見る'; 幕.setAttribute('role', 'dialog'); 幕.setAttribute('data-払いなし', '');
    var img = document.createElement('img'); img.alt = ''; img.draggable = false; 幕.appendChild(img);
    var 閉 = ボタン(幕, { 字: 'とじる', 絵: '✖', 形: '小', 押す: function () { 閉じる(); } }); 閉.classList.add('部-見る-閉');
    // 版6: o.ボタン = [{字, 絵, 押す(今の番, 閉じる)}]。左上に並ぶ（絵日記の 🗑 消す など）
    (o.ボタン || []).forEach(function (x) { var b = ボタン(幕, { 字: x.字, 絵: x.絵, 形: '小', 押す: function () { x.押す(i, 閉じる); } }); b.classList.add('部-見る-他'); });
    // 版23（12-23 けんじ「これ、動画とか写真とかダウンロードできるようにできるかな」）: o.保存(i) → {名, 取る(進み)?} か null。左上に「💾 保存」。取る が無ければ 見せている絵そのもの。
    //   しまう所は 道具.小窓.端末に保存 の1つ（小窓・ブラウザのちがいは そこだけが知っている）。閉じても裏で続け、終わったら知らせる
    var 保 = null, 保の字 = null, 保中 = false, 知 = null, 知の針 = 0;
    if (typeof o.保存 === 'function') { 保 = ボタン(幕, { 字: '保存', 絵: '💾', 形: '小', 押す: function () { 保存する(i); } }); 保.classList.add('部-見る-他'); 保.setAttribute('data-保存', ''); 保の字 = 保.lastChild; }
    function 知る(字, だめ) { if (!開) return 道具.知らせ.出す((だめ ? '' : '💾 ') + 字); if (!知) { 知 = 要('div', '部-見る-知', 幕); 知.setAttribute('role', 'status'); } 知.textContent = 字; 知.hidden = false; clearTimeout(知の針); 知の針 = setTimeout(function () { 知.hidden = true; }, 6000); }
    function 保存する(k) {
      if (保中) return; var x = null; try { x = o.保存(k); } catch (e) { } if (!x) return 知る('これは保存できないよ', true);
      保中 = true; 保.setAttribute('aria-busy', 'true'); function 割(p) { 保の字.textContent = Math.round(p * 100) + '%'; } 割(0);
      function 済(字) { 保中 = false; 保.removeAttribute('aria-busy'); 保の字.textContent = 字; }
      Promise.resolve().then(function () { return x.取る ? x.取る(function (p) { 割(p * 0.8); }) : o.取る(k); }).then(function (中) { 割(0.8); return 道具.小窓.端末に保存({ 名: x.名, 中: 中, 進み: function (p) { 割(0.8 + p * 0.2); } }); })
        .then(function (r) { 済('保存'); 知る(r.字); }, function (e) { 済('保存'); 知る('保存できなかったよ（' + (わけの字(e) || 'わけは分からない') + '）', true); });
    }
    var 前 = null, 次 = null, 字 = null;
    if (数 > 1) {
      var 下 = document.createElement('div'); 下.className = '部-見る-帯'; 幕.appendChild(下);
      前 = ボタン(下, { 絵: '‹', 形: '丸', 題: '前', 押す: function () { 見せる(i - 1); } });
      字 = document.createElement('span'); 字.className = '部-見る-字'; 下.appendChild(字);
      次 = ボタン(下, { 絵: '›', 形: '丸', 題: '次', 押す: function () { 見せる(i + 1); } });
    }
    document.body.appendChild(幕);
    var 履歴 = false; try { history.pushState({ 部見る: 1 }, ''); 履歴 = true; } catch (e) { }
    function 戻った() { 閉じる(true); }
    function 鍵(e) { if (e.key === 'Escape') 閉じる(); else if (e.key === 'ArrowLeft') 見せる(i - 1); else if (e.key === 'ArrowRight') 見せる(i + 1); }
    window.addEventListener('popstate', 戻った); document.addEventListener('keydown', 鍵);
    function 閉じる(戻りから) {
      if (!開) return; 開 = false; 世++; clearTimeout(様時計); 動を外す();
      window.removeEventListener('popstate', 戻った); document.removeEventListener('keydown', 鍵);
      if (幕.parentNode) 幕.parentNode.removeChild(幕);
      if (履歴 && !戻りから) try { history.back(); } catch (e) { }
      if (typeof o.閉じた === 'function') try { o.閉じた(); } catch (e) { }
    }
    var s = 1, tx = 0, ty = 0;
    function 当てる() { img.style.transform = Math.abs(s - 1) > 0.001 ? 'translate(' + tx + 'px,' + ty + 'px) scale(' + s + ')' : ''; if (s > 1.001) 幕.setAttribute('data-拡', ''); else 幕.removeAttribute('data-拡'); }
    function 元に() { s = 1; tx = 0; ty = 0; 当てる(); }
    // 版17（12-23 けんじ「リンクを押しても宿では出てこない」）: 読んでいる間は「読んでいるよ」、開けなければ わけ と次の手を絵の所に出す（黙って真っ暗にしない）。動画もここで流せる
    //   o.取る(i, 聞き直し) が だめ（reject か空）なら わけ と「もう一度」。o.だめ(i) → [{字, 絵, 押す(閉じる)}] で次の手を足す。o.動(i) が function (video, {進み, 出た, 誤り}) → やめる() を返せば、その番は動画
    var 様 = document.createElement('div'); 様.className = '部-見る-様'; 様.hidden = true; 幕.appendChild(様); var 動 = null, 様時計 = 0;
    function 様を(字, 手々) { clearTimeout(様時計); 様.textContent = ''; 様.hidden = !字; if (!字) return; 要('p', '部-見る-わけ', 様, 字); (手々 || []).forEach(function (x) { ボタン(様, { 字: x.字, 絵: x.絵, 押す: function () { x.押す(閉じる); } }); }); }
    function 動を外す() { var m = 動; 動 = null; if (m) { if (m.やめる) try { m.やめる(); } catch (e) { } if (m.v.parentNode) m.v.parentNode.removeChild(m.v); } }
    function だめ(k, 自分, e) {
      if (!開 || 世 !== 自分) return; img.removeAttribute('src'); 動を外す(); var w = わけの字(e), 足し = []; try { 足し = typeof o.だめ === 'function' && o.だめ(k) || []; } catch (x) { }
      var 手 = [{ 字: 'もう一度', 絵: '🔄', 押す: function () { 見せる(k, true); } }].concat(足し), 待 = null; try { 待 = typeof o.待つ === 'function' ? o.待つ(k, e) : null; } catch (x) { }
      // 版26: o.待つ(k, わけ) → {字, ms} なら「開けなかった」と言わずに その字を出し、ms あとに 静かに聞き直す（まだ届いていない絵を、届いたら そのまま出す）
      if (待 && 待.ms > 0) { 様を(待.字 || '届くのを待っているよ…', 手); 様時計 = setTimeout(function () { if (開 && 世 === 自分) 静かに取る(k, 自分); }, 待.ms); return; }
      様を('開けなかったよ' + (w ? '（' + w + '）' : ''), 手);
    }
    function 静かに取る(k, 自分) {
      Promise.resolve().then(function () { return o.取る(k, true); }).then(function (u) { if (!開 || 世 !== 自分) return; if (u) img.src = u; else だめ(k, 自分, null); }, function (e) { だめ(k, 自分, e); });
    }
    function 見せる(k, 聞き直し) {
      if (k < 0 || k >= 数) return; i = k; 元に(); var 自分 = ++世, 流す = typeof o.動 === 'function' ? o.動(k, 聞き直し) : null;
      if (字) { 字.textContent = o.字 ? o.字(i) : (i + 1) + ' / ' + 数; 前.disabled = i <= 0; 次.disabled = i >= 数 - 1; }
      img.removeAttribute('src'); img.hidden = !!流す; 動を外す(); 様を(''); 様時計 = setTimeout(function () { if (開 && 世 === 自分) 様を('読んでいるよ…'); }, 60);
      if (流す) {
        var v = document.createElement('video'); v.className = '部-見る-動'; v.controls = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.hidden = true; 幕.insertBefore(v, img); var m = 動 = { v: v, やめる: null };
        v.addEventListener('loadeddata', function () { if (動 === m) { v.hidden = false; 様を(''); } });
        m.やめる = 流す(v, { 進み: function (p) { if (動 === m && v.hidden && !様.hidden) 様を('読んでいるよ… ' + Math.round(p * 100) + '%'); }, 出た: function () { }, 誤り: function (e) { if (動 === m) だめ(k, 自分, e); } });
        return;
      }
      img.onload = function () { if (世 === 自分) 様を(''); }; img.onerror = function () { if (img.getAttribute('src')) だめ(k, 自分, { わけ: '絵の形を読めない' }); };
      Promise.resolve().then(function () { return typeof o.取る === 'function' ? o.取る(i, 聞き直し) : ''; }).then(function (u) { if (!開 || 世 !== 自分) return; if (u) img.src = u; else だめ(k, 自分, null); }, function (e) { だめ(k, 自分, e); });
    }
    // 指（Pointer Events だけ。動かすのは transform だけ＝軽い）
    var 指 = {}, 始 = null, 前のタップ = 0;
    // 版33: 端で重くなる・払うと すべって止まる・広げすぎは少しだけ（数は 手ざわりの表）。手ざわりが無い画面では 前のまま
    var 手 = window.手ざわり, 跡 = [], 広げた = false;
    function 幅外() { return { x: Math.max(0, (img.offsetWidth * s - 幕.clientWidth) / 2), y: Math.max(0, (img.offsetHeight * s - 幕.clientHeight) / 2) }; }
    function 挟(v, 幅) { return Math.max(-幅, Math.min(幅, v)); }
    function つかみ直す() { if (!手 || !img.style.transition) return; var m = new DOMMatrix(getComputedStyle(img).transform); img.style.transition = ''; s = m.a; tx = m.e; ty = m.f; 当てる(); }
    function 収める(払う) { // 指が全部離れた時。行き先を 絵の端までに収めて、そこへ すべる
      if (!手 || s <= 1.001) { if (s < 1) 元に(); return; }
      var 秒 = 手.表.すべって止まる.すべり秒数, 強 = 手.強さを読む('すべって止まる'), a = 跡[0], b = 跡[跡.length - 1], 間 = a && b ? (b.t - a.t) / 1000 : 0, 速 = 払う && 間 > 0.01 && Date.now() - b.t < 60 ? 秒 * 強 / 間 : 0;
      s = Math.min(5, s); var 外 = 幅外(), x = 挟(tx + (速 ? (b.x - a.x) * 速 : 0), 外.x), y = 挟(ty + (速 ? (b.y - a.y) * 速 : 0), 外.y);
      img.style.transition = 強 ? 'transform ' + 秒 + 's cubic-bezier(.16,.84,.3,1)' : ''; tx = x; ty = y; 当てる();
    }
    img.addEventListener('transitionend', function () { img.style.transition = ''; });
    function 指々() { return Object.keys(指).map(function (k) { return 指[k]; }); }
    function 中() { var r = 幕.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }
    function 形を取る() {
      var p = 指々(); if (!p.length) return null;
      if (p.length >= 2) return { 二: true, d: Math.max(1, Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y)), cx: (p[0].x + p[1].x) / 2, cy: (p[0].y + p[1].y) / 2, s: s, tx: tx, ty: ty };
      return { 二: false, x: p[0].x, y: p[0].y, s: s, tx: tx, ty: ty, 時: Date.now(), 動: 0 };
    }
    幕.addEventListener('pointerdown', function (e) { if (e.target.closest && e.target.closest('button,video,.部-見る-様')) return; つかみ直す(); 跡 = []; 指[e.pointerId] = { x: e.clientX, y: e.clientY, 的: e.target }; 始 = 形を取る(); });
    幕.addEventListener('pointermove', function (e) {
      var f = 指[e.pointerId]; if (!f || !始) return; f.x = e.clientX; f.y = e.clientY;
      var p = 指々(), c = 中();
      if (始.二 && p.length >= 2) {
        広げた = true;
        var d = Math.max(1, Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y)), cx = (p[0].x + p[1].x) / 2, cy = (p[0].y + p[1].y) / 2;
        var ns = 手 ? 手.広げ(始.s * d / 始.d, 1, 5) : Math.max(1, Math.min(5, 始.s * d / 始.d)), k = ns / 始.s;
        tx = cx - c.x - (始.cx - c.x - 始.tx) * k; ty = cy - c.y - (始.cy - c.y - 始.ty) * k; s = ns; if (s <= 1.001) { tx = 0; ty = 0; } 当てる();
      } else if (!始.二) {
        var dx = f.x - 始.x, dy = f.y - 始.y; 始.動 = Math.max(始.動, Math.abs(dx) + Math.abs(dy));
        if (s > 1.001) { tx = 始.tx + dx; ty = 始.ty + dy; if (手) { var 外 = 幅外(); tx = 手.端(tx, -外.x, 外.x); ty = 手.端(ty, -外.y, 外.y); 跡.push({ x: f.x, y: f.y, t: Date.now() }); while (跡.length > 2 && 跡[跡.length - 1].t - 跡[0].t > 80) 跡.shift(); } 当てる(); }
      }
    });
    function 離す(e) {
      var f = 指[e.pointerId]; if (!f) return; delete 指[e.pointerId];
      if (始 && !始.二 && !指々().length) {
        var dx = f.x - 始.x, dy = f.y - 始.y;
        if (s <= 1.001 && 数 > 1 && Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) 見せる(i + (dx < 0 ? 1 : -1));
        else if (始.動 < 10 && Date.now() - 始.時 < 350) {
          if (f.的 === img) { var 今 = Date.now(); if (今 - 前のタップ < 320) { 前のタップ = 0; if (s > 1.001) 元に(); else { var c = 中(); s = 2.5; tx = (c.x - f.x) * 1.5; ty = (c.y - f.y) * 1.5; if (手) { var 外 = 幅外(); tx = 挟(tx, 外.x); ty = 挟(ty, 外.y); } 当てる(); } } else 前のタップ = 今; }
          else if (s <= 1.001) 閉じる();
        }
      }
      if (!指々().length && 始 && (広げた || 始.動 >= 10)) { 収める(!始.二); 広げた = false; }
      始 = 形を取る();
    }
    幕.addEventListener('pointerup', 離す); 幕.addEventListener('pointercancel', 離す);
    見せる(i);
    // 差しかえる(k, URL): 見ている途中で新しい絵が届いた時、その番を見ていれば そのまま新しくする（版18）
    return { 閉じる: function () { 閉じる(); }, 差しかえる: function (k, u) { if (開 && k === i && u && !動 && img.getAttribute('src')) img.src = u; } };
  }
  // ---- 大きさゲージ（版6）: o = {名, 値, 最小, 最大, もと, 変わる(v, 終わった), 閉じた(v)}。宿じゅうで1つだけ（新しく開くと前のは閉じる）。
  //   帯は画面の下に固定（チャットの板より上）。－／＋ は 5% ずつ・スライダーは大きなつまみ・↺ でもとに（1倍）・✓ で閉じる。返すのは {閉じる, 帯}
  var 今のゲージ = null;
  function 大きさゲージ(o) {
    o = o || {}; if (今のゲージ) 今のゲージ.閉じる();
    var 最小 = +o.最小 || 0.5, 最大 = +o.最大 || 2, もと = +o.もと || 1, v = 挟む(+o.値 || もと), 開 = true;
    function 挟む(x) { return Math.round(Math.min(最大, Math.max(最小, +x || もと)) * 100) / 100; }
    var 帯 = 要('div', '部-ゲージ', document.body); 帯.setAttribute('role', 'group'); 帯.setAttribute('aria-label', (o.名 || '') + 'の大きさ'); 帯.setAttribute('data-払いなし', '');
    要('b', '部-ゲージの名', 帯, o.名 || '大きさ');
    var 減 = ボタン(帯, { 絵: '－', 形: '丸', 題: '小さく', 押す: function () { 出す(v - 0.05, true); } });
    var 棒 = 要('input', '部-ゲージの棒', 帯); 棒.type = 'range'; 棒.min = String(最小); 棒.max = String(最大); 棒.step = '0.01'; 棒.value = String(v); 棒.setAttribute('aria-label', (o.名 || '') + 'の大きさ');
    var 増 = ボタン(帯, { 絵: '＋', 形: '丸', 題: '大きく', 押す: function () { 出す(v + 0.05, true); } });
    var 字 = 要('span', '部-ゲージの字', 帯, Math.round(v * 100) + '%');
    ボタン(帯, { 絵: '↺', 字: 'もとに', 形: '小', 押す: function () { 出す(もと, true); } }).setAttribute('data-ゲージもと', '');
    ボタン(帯, { 絵: '✓', 字: '閉じる', 形: '小', 押す: function () { 閉じる(); } }).setAttribute('data-ゲージ閉じる', '');
    function 出す(nv, 終) {
      if (!開) return; v = 挟む(nv); 棒.value = String(v); 字.textContent = Math.round(v * 100) + '%';
      減.disabled = v <= 最小; 増.disabled = v >= 最大;
      if (typeof o.変わる === 'function') try { o.変わる(v, !!終); } catch (e) { }
    }
    棒.addEventListener('input', function () { 出す(棒.value, false); });
    棒.addEventListener('change', function () { 出す(棒.value, true); });
    function 鍵(e) { if (e.key === 'Escape') 閉じる(); }
    document.addEventListener('keydown', 鍵);
    function 閉じる() {
      if (!開) return; 開 = false; document.removeEventListener('keydown', 鍵);
      if (帯.parentNode) 帯.parentNode.removeChild(帯); if (今のゲージ === 口) 今のゲージ = null;
      if (typeof o.閉じた === 'function') try { o.閉じた(v); } catch (e) { }
    }
    減.disabled = v <= 最小; 増.disabled = v >= 最大;
    var 口 = { 閉じる: 閉じる, 帯: 帯 }; 今のゲージ = 口;
    return 口;
  }
  // ---- 長押し（版6）: el を 550ms 動かさずに押すと f(ev)。f が false を返したら「自分のではない」（その後の押したも消さない）。
  //   それ以外は、指を離したときの click を1回だけ消す（長押しのあとにメニューやベッドが開かないように）。2本目の指・10px 動く・離すで やめ
  // 版11: 選ぶ札。o = {題, 候補:[{名, 字?, 絵?, 今?, 印?, 小?}], 選んだ(名)}。1度に1枚だけ
  // 版14（12-23 ケンジ「秘密の部屋であっても…なるべく同じ部品で。その代わりちょっと色合いを変える」）: 
  //   所: 'まん中' … いつも画面の同じ所に出る。外側は1枚の幕で受けるので、下のものに押したが届かない。出た直後の0.35秒は押したを受けない（開いた指の続きで選ばれない・閉じない）
  //   色: '夜' … 色合いだけ替える。　残す: 選んでも閉じない（返りの 候補を替える・様子 で書きかえる）。　閉じた(): 閉じた時に1回
  var 開いた札 = null, 札の後 = null;
  function 札を閉じる() {
    if (!開いた札) return; var 後 = 札の後; 開いた札.remove(); if (開いた札.地) 開いた札.地.remove(); 開いた札 = null; 札の後 = null;
    document.removeEventListener('pointerdown', 外で閉じる, true); document.removeEventListener('keydown', 鍵で閉じる, true);
    if (後) try { 後(); } catch (e) { }
  }
  function 外で閉じる(e) { if (開いた札 && !開いた札.地 && !開いた札.contains(e.target)) 札を閉じる(); }
  function 鍵で閉じる(e) { if (e.key === 'Escape') 札を閉じる(); }
  function 選ぶ札(元, o) {
    札を閉じる(); o = o || {};
    var 中央 = o.所 === 'まん中', 出た時 = 中央 ? Infinity : 0, 押した時 = 0, 地 = 中央 ? 要('div', '部-選びの地', document.body) : null;
    var 札 = 要('div', '部-選び', document.body); 札.地 = 地; 札.setAttribute('role', 'dialog'); if (o.題) { 要('div', '部-選びの題', 札, o.題); 札.setAttribute('aria-label', o.題); }
    if (o.色) 札.setAttribute('data-色', o.色); if (o.左) 札.setAttribute('data-左', ''); if (中央) 札.setAttribute('data-所', 'まん中');
    var 列 = 要('div', '部-選びの列', 札), 様 = null;
    if (中央) { // 押し始めが 画面に出てから0.35秒より後の押しただけを受ける（端末が重くて出るのが遅れても、待ちきれずにもう1度押した指で閉じない）
      requestAnimationFrame(function () { requestAnimationFrame(function () { 出た時 = performance.now(); }); });
      [地, 札].forEach(function (e) { e.addEventListener('pointerdown', function (ev) { 押した時 = ev.timeStamp; }, true); });
      札.addEventListener('click', function (ev) { if (ev.detail && 押した時 - 出た時 < 350) { ev.stopPropagation(); ev.preventDefault(); } }, true);
      地.addEventListener('click', function (ev) { ev.stopPropagation(); if (押した時 - 出た時 >= 350) 札を閉じる(); });
    }
    function 候補を替える(a) {
      Array.prototype.forEach.call(列.querySelectorAll('video'), function (v) { v.pause(); v.removeAttribute('src'); v.load(); }); 列.textContent = '';
      (a || []).forEach(function (x) {
        if (x.見出し) { 要('div', '部-選びの見出し', 列, x.見出し); return; } // 版19: 候補の間の小さな見出し
        if (x.映) { var 映 = 要('video', '部-選びの映', 列); 映.muted = 映.loop = 映.playsInline = 映.autoplay = true; 映.setAttribute('playsinline', ''); 映.src = x.映; return; }
        var b = 要('button', '部-選びの品' + (x.小 ? ' 部-選びの小' : ''), 列); b.type = 'button'; if (x.今) b.setAttribute('aria-pressed', 'true');
        if (x.印) Object.keys(x.印).forEach(function (k) { b.setAttribute(k, x.印[k]); });
        if (x.絵) { var im = 要('img', '', b); im.alt = ''; im.src = x.絵; } else if (x.字) 要('span', '部-選びの字', b, x.字);
        要('span', '部-選びの名', b, x.名);
        b.onclick = function (ev) { ev.stopPropagation(); if (!o.残す || x.閉じる) 札を閉じる(); if (o.選んだ) o.選んだ(x.名, x); };
      });
    }
    候補を替える(o.候補);
    if (!中央) {
      var r = 元 && 元.getBoundingClientRect ? 元.getBoundingClientRect() : { left: 20, bottom: 80, top: 80 };
      var w = Math.min(260, innerWidth - 16); 札.style.width = w + 'px';
      札.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left)) + 'px';
      var 下に = r.bottom + 6, 高 = 札.offsetHeight || 160;
      札.style.top = (下に + 高 > innerHeight - 8 ? Math.max(8, r.top - 6 - 高) : 下に) + 'px';
    }
    開いた札 = 札; 札の後 = o.閉じた || null;
    setTimeout(function () { if (開いた札 === 札) { document.addEventListener('pointerdown', 外で閉じる, true); document.addEventListener('keydown', 鍵で閉じる, true); } }, 0);
    return { 閉じる: function () { if (開いた札 === 札) 札を閉じる(); }, 開いているか: function () { return 開いた札 === 札; }, 候補を替える: 候補を替える, 様子: function (t) { if (!様) 様 = 要('div', '部-選びの様子', 札); 様.textContent = t; } };
  }
  function 長押し(el, f, ms) {
    var 時 = 0, 始 = null, 消す = false;
    function やめ() { clearTimeout(時); 時 = 0; 始 = null; }
    el.addEventListener('pointerdown', function (e) {
      消す = false; if (始 || (e.button && e.button > 0)) { やめ(); return; }
      始 = { x: e.clientX, y: e.clientY };
      var ev = e; 時 = setTimeout(function () { 時 = 0; 始 = null; var r; try { r = f(ev); } catch (x) { r = false; } 消す = r !== false; }, ms || 550);
    }, true);
    el.addEventListener('pointermove', function (e) { if (始 && Math.abs(e.clientX - 始.x) + Math.abs(e.clientY - 始.y) > 10) やめ(); }, true);
    el.addEventListener('pointerup', やめ, true); el.addEventListener('pointercancel', やめ, true);
    el.addEventListener('click', function (e) { if (消す) { 消す = false; e.stopPropagation(); e.preventDefault(); } }, true);
    el.addEventListener('contextmenu', function (e) { if (始 || 消す) e.preventDefault(); }, true);
    return { やめる: やめ };
  }

  // ---- 問いのカード（版7・12-18 ケンジ「質問箱が見づらい。一番楽な形で。選択肢が必ず出る。前の宿の感じ。ずっと居座られるのは嫌、たためる。横スクロールでページが動くのは困る」）
  //   1問だけを大きく見せる。全文が読める。答えは縦に並ぶボタン（横に流れない）。案のない質問にも「✏ 書いて答える／🤷 わからない」が必ず出る。
  //   質問箱のページとチャットの欄の上の2か所から、この1か所で描く。o = {札:{題,元,文,案}, 番, 数, たたむ:bool, 答える(i, 案), あとで(), 書く(), たたんだ(bool)}
  var 案がない時 = [{ 字: '🤷', 文: 'わからない・まかせる' }];
  function 問いのカード(親, o) {
    var x = o.札 || {}, 箱 = 要('div', '部-問'); 箱.setAttribute('data-払いなし', ''); 箱.setAttribute('data-元', x.元 || '質問');
    if (o.たたむ) 箱.setAttribute('data-たたみ', '');
    var 頭 = 要('button', '部-問の頭', 箱); 頭.setAttribute('aria-expanded', o.たたむ ? 'false' : 'true');
    要('span', '部-問の印', 頭, x.元 === '試し' ? '🧪' : '❓');
    要('span', '部-問の見出し', 頭, o.たたむ ? String(x.題 || '') : (x.元 === '試し' ? '試してみて' : '質問') + (o.数 > 1 ? '  ' + (o.番 || 1) + ' / ' + o.数 : ''));
    if (o.たたむ && o.数 > 1) 要('span', '部-問の数', 頭, o.数 + '件');
    要('span', '部-問の開閉', 頭, o.たたむ ? '▸' : '▾ たたむ');
    頭.onclick = function () { if (o.たたんだ) o.たたんだ(!o.たたむ); };
    if (!o.たたむ) {
      var 中 = 要('div', '部-問の中', 箱);
      要('div', '部-問の題', 中, String(x.題 || ''));
      if (x.文) 要('div', '部-問の訳', 中, String(x.文));
      var 並 = 要('div', '部-問の案たち', 中), 案 = Array.isArray(x.案) && x.案.length ? x.案 : null;
      (案 || 案がない時).forEach(function (a, i) {
        var b = 要('button', '部-問の案', 並); if (a.おすすめ) b.setAttribute('data-おすすめ', '');
        要('span', '部-問の字', b, String(a.字 || ''));
        if (a.文) 要('span', '部-問の文', b, String(a.文));
        if (a.おすすめ) 要('span', '部-問のおすすめ', b, 'おすすめ');
        b.onclick = function () { if (o.答える) o.答える(案 ? i : -1, a); };
      });
      var 下 = 要('div', '部-問の下', 中);
      要('button', '部-問の小', 下, '✏ 書いて答える').onclick = function () { if (o.書く) o.書く(); };
      if (o.数 > 1 || o.あとで) 要('button', '部-問の小', 下, '⏭ あとで').onclick = function () { if (o.あとで) o.あとで(); };
      // 12-19 ケンジ「書く、あとでの右に 中止する。古くていらないの多いから」: 同じ列の3つ目（答えずに閉じる・愛莉にも中止と届く）
      if (o.中止) { var 止 = 要('button', '部-問の小', 下, '🚫 中止する'); 止.setAttribute('data-中止', ''); 止.onclick = function () { o.中止(); }; }
    }
    if (親) 親.appendChild(箱);
    return 箱;
  }
  // 版10（12-19 ケンジ「早い返事が途中でぶつ切りになる」）: 返事の文の終わりが文の途中で切れていたら、最後の言い切った所までにそろえる（チャットも円卓も借りる）
  //   文を整える(文) → 文。言い切りで終わっていれば そのまま。切れていて、前に言い切った所が20字より後にあれば そこまで
  function 文を整える(文) {
    var t = String(文 == null ? '' : 文).replace(/\s+$/, '');
    if (!t) return t;
    if (/[。．.！!？?♪♡」』）)】…〜~ｗwー]$/.test(t) || /[\uD800-\uDFFF]$/.test(t)) return t;
    var 最後 = -1, re = /[。！？!?♪」』】\n]/g, m;
    while ((m = re.exec(t))) 最後 = m.index;
    return 最後 >= 20 ? t.slice(0, 最後 + 1).replace(/\s+$/, '') : t;
  }
  // ---- 文の飾り（版12。知識の書庫から移した）: 行の中の Markdown を親の中に並べる。o = {字(親,字)?, 絵(親,名)?, つなぎ(親,先,見せる字)?}。無ければ字のまま
  var 絵の名 = /\.(png|jpe?g|gif|webp|avif|svg)$/i;
  function 文の飾り(親, 文, o) {
    o = o || {}; var 字 = o.字 || function (e, s) { e.appendChild(document.createTextNode(s)); };
    String(文 == null ? '' : 文).split(/(!\[\[[^\]]+\]\]|!\[[^\]]*\]\([^)]+\)|\[\[[^\]]+\]\]|\[[^\]]*\]\([^)]*\)|<font color="(?:red|blue|green)">[\s\S]*?<\/font>|<span align="(?:center|right)">[\s\S]*?<\/span>|<bdi class="\w+">[\s\S]*?<\/bdi>|\*\*[^*]+\*\*|==[^=]+==|~~[^~]+~~|`[^`]+`)/).forEach(function (s) {
      if (!s) return;
      var m, 名;
      if ((m = /^!\[\[([^\]|#]+)[^\]]*\]\]$/.exec(s)) || (m = /^!\[[^\]]*\]\(([^)\s]+)[^)]*\)$/.exec(s))) {
        名 = m[1].trim(); try { 名 = decodeURIComponent(名); } catch (e) { }
        名 = 名.split('/').pop();
        if (絵の名.test(名)) { if (o.絵) o.絵(親, 名); else 要('span', '', 親, '🖼 ' + 名); return; }
        s = '[[' + 名 + ']]';
      }
      if ((m = /^\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]*))?\]\]$/.exec(s))) { var 先 = m[1].trim(), 見 = (m[2] || 先).trim(); if (o.つなぎ) o.つなぎ(親, 先, 見); else 字(親, 見); return; }
      if (/^\[[^\]]*\]\([^)]*\)$/.test(s)) { 字(親, s.replace(/^\[([^\]]*)\].*$/, '$1')); return; }
      if ((m = /^<(?:span align|bdi class)="(\w+)">([\s\S]*)<\/(span|bdi)>$/.exec(s))) { var 面 = 要('span', '', 親); if (m[3] === 'span') { 面.style.display = 'block'; 面.style.textAlign = m[1]; } else if (window.字の面) window.字の面(面, m[1]); 文の飾り(面, m[2], o); return; } // 字のそろえと 字の形（紙で付けた物）
      if ((m = /^<font color="(\w+)">([\s\S]*)<\/font>$/.exec(s))) { var 色 = 要('span', '', 親); 色.style.color = { red: '#c81e1e', blue: '#1d57c4', green: '#0f7a43' }[m[1]]; 文の飾り(色, m[2], o); } // 字の色（いっしょに作る の紙で付けた物）。飾りは重なっていてもよい
      else if (/^\*\*[^*]+\*\*$/.test(s)) 文の飾り(要('b', '', 親), s.slice(2, -2), o);
      else if (/^==[^=]+==$/.test(s)) 文の飾り(要('mark', '', 親), s.slice(2, -2), o);
      else if (/^~~[^~]+~~$/.test(s)) 文の飾り(要('s', '', 親), s.slice(2, -2), o);
      else if (/^`[^`]+`$/.test(s)) 字(要('code', '', 親), s.slice(1, -1));
      else 字(親, s);
    });
  }
  // アプリ選び: o = {一覧: [{label, pkg}], 押す(ap), 印(pkg) → 右に出す字（無ければ ''）, 絵(pkg) → data:URL, 絞り, 絞った(字)}。絵は見えた行の分だけもらう（全部いちどにもらうと開くのが遅い）
  function 正す(t) { return String(t || '').normalize('NFKC').toLowerCase().replace(/[\s・_-]/g, '').replace(/[\u30a1-\u30f6]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0x60); }); }
  function アプリ選び(親, o) {
    var 絞 = 要('input', '部-アプリ絞り', 親); 絞.type = 'search'; 絞.placeholder = '🔍 名前の一部で絞る（例: クラウド）'; 絞.value = o.絞り || ''; 絞.setAttribute('aria-label', 'アプリを名前で絞る');
    var 表 = 要('div', '部-アプリ表', 親), 見張り = null;
    function 絵を入れる(b) { var d = ''; try { d = o.絵 ? o.絵(b.getAttribute('data-pkg')) : ''; } catch (e) { } if (d) { var i = 要('img', '', null); i.alt = ''; i.src = d; b.firstChild.textContent = ''; b.firstChild.appendChild(i); } }
    if (window.IntersectionObserver) 見張り = new IntersectionObserver(function (L) { L.forEach(function (x) { if (x.isIntersecting) { 見張り.unobserve(x.target); 絵を入れる(x.target); } }); }, { root: 表, rootMargin: '120px' });
    function 並べる() {
      if (見張り) 見張り.disconnect(); 表.textContent = ''; var q = 正す(絞.value), n = 0;
      (o.一覧 || []).forEach(function (ap) {
        if (q && 正す(ap.label).indexOf(q) < 0 && ap.pkg.toLowerCase().indexOf(q) < 0) return; n++;
        var b = 要('button', '部-アプリ', 表); b.type = 'button'; b.setAttribute('data-pkg', ap.pkg); 要('span', '部-アプリの絵', b, '📱');
        var 体 = 要('span', '部-アプリの体', b); 要('span', '部-アプリの名', 体, ap.label); 要('span', '部-アプリのパ', 体, ap.pkg);
        var 印 = o.印 ? o.印(ap.pkg) : null; if (印 != null) { 要('span', '部-アプリの印', b, 印); b.setAttribute('aria-pressed', 印 ? 'true' : 'false'); }
        b.onclick = function () { o.押す(ap); if (o.印 && b.isConnected) { var s = o.印(ap.pkg); b.lastChild.textContent = s; b.setAttribute('aria-pressed', s ? 'true' : 'false'); } };
        if (見張り) 見張り.observe(b);
      });
      if (!n) 要('div', '部-アプリ無し', 表, '見つからないよ');
    }
    絞.oninput = function () { if (o.絞った) o.絞った(絞.value); 並べる(); };
    並べる(); return { 並べる: 並べる };
  }
  // 宿だけの言いかえ（みんなの表は 芯の中）。置き場は公開なので、宿の子の呼び名だけ。人の名や仕事の言葉は書かない
  var 宿の言いかえ = [['愛莉', '愛理', '愛梨', 'アイリ', 'あいり'], ['セツナ', '刹那', 'せつな'], ['ひなた', 'ヒナタ', 'ジェミニ', 'Gemini'], ['奈央', 'ナオ']], 芯待ち = null;
  // さがす欄に触れた時に呼ぶ。そろった() は、芯が あとから届いた時だけ呼ばれる（もう打ってあれば描き直す）
  function さがす用意(そろった) {
    if (window.さがす芯) return;
    if (!芯待ち) 芯待ち = 後読み係.読む('塊/さがす芯.js', 'さがす芯').then(function () { return true; }, function () { 芯待ち = null; return false; });
    芯待ち.then(function (可) { if (可 && そろった) そろった(); });
  }
  // 列（新しい順で渡す）から q に合う物 → [{ x, 段, 所 }]。段 5 = 打った字のまま、3 から下 = 言いかえや 離れた言葉で合う「近い」物
  function さがす(q, 列, 字は) {
    if (window.さがす芯) return window.さがす芯.引く(q, 列, 字は, { 表: 宿の言いかえ });
    var 小 = String(q || '').trim().toLowerCase(); return 小 ? 列.map(function (x) { return { x: x, 段: 5, 所: String(字は(x)).toLowerCase().indexOf(小) }; }).filter(function (r) { return r.所 >= 0; }) : [];
  }
  function さがす言葉(q) { return window.さがす芯 ? window.さがす芯.組にする(window.さがす芯.切る([q], 宿の言いかえ), 宿の言いかえ) : []; }
  道具.部品.預ける({ さがす: さがす, さがす用意: さがす用意, さがす言葉: さがす言葉, アプリ選び: アプリ選び, 文の飾り: 文の飾り, 選ぶ札: 選ぶ札, 文を整える: 文を整える, 問いのカード: 問いのカード, 大きさゲージ: 大きさゲージ, 長押し: 長押し, 大きく見る: 大きく見る, ボタン: ボタン, マイク: マイク, 見出し: 見出し, 帯: 帯, 中: 中, 空: 空, 様子: 様子, 札たち: 札たち, 一覧: 一覧, 行: 行, カード: カード, タイルたち: タイルたち, タイル: タイル, 重ね絵: 重ね絵, 組を開く: 組を開く, スイッチ: スイッチ, 欄: 欄, 中身を描く: 中身を描く, 読みこみ: 読みこみ, わけ: わけの字, 読めない: 読めない, 要: 要 });
});
