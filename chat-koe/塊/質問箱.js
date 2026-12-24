// 質問箱 版9（12-19 ケンジ「質問は進捗で塊ごとにまとめて送る」）: 進捗が送った答えは 質問に答える {送った} で来る。ストックには入れず、済みにするだけ
// 質問箱 版8（12-19 ケンジ「質問箱のタブを進捗に」）: メニューの窓へ。宿を待つのは60秒。進捗から答えた質問は、こちらで読めていなくても答えられる
// 質問箱 版7（12-19 ケンジ「愛莉が質問に入れたって言うんだけど、映らない」）: 聞き直された同じ文の質問を前の済みで隠さない・宿から何件来たか/わけを出す・答え済みを ↩ で戻せる
// 質問箱 版6（12-19 ケンジ「中止する」）: 答えずに閉じる。ストックで愛莉に「中止」と届く
// 版4（12-18 ケンジ「質問が来たら入力欄の上にボタン。押してもすぐは送らず溜めて、言葉も足して1回で送る」）:
//   案のある質問と試しを 合図 質問の札 でチャットへ知らせる。チャットで押すと 合図 質問に答える が来て、ここの 答える（1か所）で📥ストックへ。どちらで答えても両方から消える
// 版3（12-18 ケンジ・試しの絵その3）: 質問箱を「今やること」の1列にする。前の宿の5つの札（質問箱・試し・やるべきこと・宿のタスク・目標100）はやめて、
//   どこから来たものも同じ列に、小さな出どころの札（質問・試し・愛莉から・俺のタスク・セツナ）を付けて並べる。
//  ・すぐ済むものから3つだけ見せる。残りは「あと◯件」の下にたたむ。くじ引きはしない
//  ・目標100 は3つに入れない。上に「🎯 今の目標」を留めて、押すと目標100の棚が開き、いつでも差し替えられる。棚は下のリンクからも開く
//  ・分かれていく大きな仕事は、親の1行の中に小さな仕事をたたむ（親の印: 頼みの 親 ／ 題の頭の【〇〇】／ 質問の 組）
//  ・1週間さわらなかったものは、下の 💤 寝かせ箱 へ。押すと起きて列に戻る
//  ・✓ で完了、左へスワイプで中止。どちらも 📜 実績 に残る。ボタンは増やさない
//  ・愛莉の質問と試しは、行の中の案を押すと答えが 📥 ストックに入り、行が消える（チャットの 📮 まとめて送る で1通で届く）
//  ・行ごとの書く欄はない。行を長押しすると、その名前が札になってチャットの欄の上にくっつく（入力欄の 話題を付ける）。そのまま話せば、そのタスクの相談
//  ・セツナからの頼み: ドライブの マイドライブ直下「セツナからの頼み.json」を宿のサーバーが読む（道 セツナの頼み）。✓ と中止は「セツナからの頼み_宿の印.json」に足す（道 セツナの頼みに印）。
//    サーバーの道ができるまでは、セツナの行は出ない（読めなかったら静かに飛ばす）。印は端末にためて、道ができたら送る
//  ・速さ: 出どころごとに前回の中身を端末に置き、開いた瞬間にそれで描く。4つの出どころは同時に読み、届いた順に描き直す
土台.塊を登録({ 名前: '質問箱', 版: 'v12', 道具: ['席', '口', '入力', 'しまう', '知らせ', '鍵', '画面', '掲示板', '部品', '話'], 席: 'ページ', 聞く: ['質問に答える'], 出す: ['やることを話す'] }, function (道具) {
  var 箱 = 道具.席.ページ({ 名前: '質問箱', 絵: '❓', 見えた: function () { if (描き残し) 描く(); if (Date.now() - 全部読んだ時 > 30e3) 読む(); }, 隠れた: function () { } });
  var 蔵 = 道具.しまう;
  function 要(t, c, 親, 字) { var e = document.createElement(t); if (c) e.className = c; if (字 != null) e.textContent = 字; if (親) 親.appendChild(e); return e; }
  function 蔵物(名, 既) { var v = 蔵.読む(名, 既); return v && typeof v === 'object' ? v : 既; }

  // ---------------- 形
  var 頭 = 要('div', 'ya-頭', 箱);
  var 目標b = 要('button', 'ya-目標', 頭); 目標b.setAttribute('data-ya-目標', '');
  var 再 = 要('button', 'ya-再', 頭, '🔄'); 再.setAttribute('aria-label', '読み直す');
  var 列 = 要('div', 'ya-列', 箱);
  var 様子 = 要('div', 'ya-様子', null);
  var 棚 = 要('div', 'ya-棚', 箱); 棚.hidden = true; 棚.setAttribute('role', 'dialog'); 棚.setAttribute('aria-label', '目標100の棚');

  // ---------------- 端末に置くもの
  var 源 = 蔵物('源', {});                 // 出どころ → 前回の中身
  var 済 = 蔵物('済', {});                 // 鍵 → 時（完了・中止・答えた。列に二度と出さない）
  var 触 = 蔵物('触', {});                 // 鍵 → 最後にさわった時（はじめて見た時もここ）
  var 実績 = 蔵.読む('実績', []); if (!Array.isArray(実績)) 実績 = [];
  var 印待ち = 蔵.読む('セツナの印待ち', []); if (!Array.isArray(印待ち)) 印待ち = [];
  var 開いた親 = {}, あとを開く = false, 寝かせを開く = false;
  function 書く() { 蔵.書く('済', 済); 蔵.書く('触', 触); 蔵.書く('実績', 実績.slice(-300)); 蔵.書く('セツナの印待ち', 印待ち); }
  var 週 = 7 * 864e5;

  // ---------------- 出どころ（4つを同時に読む）
  var 読んだ時 = 0, 全部読んだ時 = 0, 読み中 = 0, 読めない = {}, 質問の便り = null, 済も見る = false; // 版7: 宿から質問が何件来たか・わけ（出ないときに見せる）
  function 小さな印(t) { var h = 0; t = String(t || ''); for (var i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  function 試しか(q) { var 案 = Array.isArray(q.案) ? q.案 : []; return q.種類 === '試し' || /^試し・/.test(String(q.組 || '')) || (案.length === 2 && /⭕/.test(案[0].字 || '') && /❌/.test(案[1].字 || '')); }
  var 読み方 = {
    質問: [function () { return 道具.道.引き出しの質問; }, function (r) { 質問の便り = { 時: Date.now(), 数: Array.isArray(r.質問) ? r.質問.length : -1, わけ: String(r.帳面のわけ || r.わけ || '') }; return Array.isArray(r.質問) ? r.質問.filter(function (q) { return q && q.文; }) : []; }],
    愛莉から: [function () { return 道具.道.クエスト; }, function (r) { return Array.isArray(r.todos) ? r.todos.filter(function (t) { return typeof t === 'string' && t.trim(); }).slice(0, 50) : []; }],
    俺のタスク: [function () { return 道具.道.やることの一覧; }, function (r) { return Array.isArray(r.やること) ? r.やること.slice(0, 80) : []; }],
    セツナ: [function () { return 道具.道.セツナの頼み; }, function (r) { return { 頼み: Array.isArray(r.頼み) ? r.頼み : (Array.isArray(r.tasks) ? r.tasks : []), 印: Array.isArray(r.印) ? r.印 : [] }; }]
  };
  function 読む(質問だけ) {
    質問だけ = 質問だけ === true && 箱.hidden;
    if (!道具.鍵.使える()) { 様子.textContent = 'この端末に鍵がまだないよ（⚙ 設定 → つながり）'; 描く(); return; }
    読んだ時 = Date.now(); if (!質問だけ) 全部読んだ時 = 読んだ時;
    (質問だけ ? ['質問'] : Object.keys(読み方)).forEach(function (名) {
      var m = 読み方[名]; 読み中++; 様子.textContent = '読んでるよ…';
      道具.口.呼ぶ(m[0](), {}, { ms: 60000 }).then(function (r) {
        if (r && r.わけ && Object.keys(r).every(function (k) { return k === 'わけ' || k === '元のわけ' || k === '無'; })) throw r; // 版12: わけ だけの返事は「0件」ではない
        delete 読めない[名]; var v = m[1](r || {}); 源[名] = v; 蔵.書く('源', 源);
        if (名 === '質問') 試しを知らせる(v);
        if (名 === 'セツナ') 印を送る();
      }).catch(function (e) { 読めない[名] = 道具.部品.わけ(e) || '返事が空'; if (名 === '質問') 質問の便り = { 時: Date.now(), 数: -1, わけ: '宿から質問を受け取れなかった（' + 読めない[名] + '）' }; }).then(function () { 読み中--; if (!読み中) 様子.textContent = ''; 描く(); });
    });
  }
  var 見た試し = 蔵.読む('見た試し', []); if (!Array.isArray(見た試し)) 見た試し = [];
  function 試しを知らせる(qs) {
    var 新 = qs.filter(function (q) { return 試しか(q) && !済[鍵の質問(q)] && 見た試し.indexOf(鍵の質問(q)) < 0; });
    if (!新.length) return;
    道具.知らせ.出す('🧪 試しが ' + 新.length + ' つ届いたよ（💬 チャットのいちばん上から見られるよ）');
    見た試し = 見た試し.concat(新.map(鍵の質問)).slice(-200); 蔵.書く('見た試し', 見た試し);
  }
  function 鍵の質問(q) { return '質/' + [q.元 || '', q.組 || '', q.Q || '', 小さな印(q.文)].join('/'); }

  // ---------------- 1つの列にそろえる。行: {鍵, 元, 題, 文, 分, 期日, 親, 案, 生}
  function 行たち() {
    var 全 = [];
    (源.質問 || []).forEach(function (q) {
      var 試 = 試しか(q), 組 = String(q.組 || '').replace(/^試し・/, '');
      全.push({ 鍵: 鍵の質問(q), 元: 試 ? '試し' : '質問', 題: String(q.文), 文: q.理由 ? String(q.理由) : '', 分: 試 ? 3 : 1, 親: 組, 親は組: true,
        案: 試 ? [{ 字: '⭕', 文: 'できた' }, { 字: '❌', 文: 'まだ' }] : (Array.isArray(q.案) ? q.案 : []), 生: q });
    });
    (源.愛莉から || []).forEach(function (t) { 全.push({ 鍵: '愛/' + 小さな印(t), 元: '愛莉から', 題: t, 分: 10, 生: t }); });
    (源.俺のタスク || []).forEach(function (t) { if (t && t.題) 全.push({ 鍵: '俺/' + (t.id || 小さな印(t.題)), 元: '俺のタスク', 題: String(t.題), 分: 15, 期日: t.期日 || '', 生: t }); });
    var セ = 源.セツナ || {}, セ済 = {};
    (セ.印 || []).forEach(function (m) { if (m && m.id) セ済[m.id] = 1; });
    (セ.頼み || []).forEach(function (t) {
      if (!t) return; var id = String(t.id || ''), 題 = String(t.題 || t.title || ''), 状 = String(t.状態 || t.status || 'open');
      if (!id || !題 || セ済[id] || !/^(open|開|やる)/.test(状)) return;
      全.push({ 鍵: 'セ/' + id, 元: 'セツナ', 題: 題, 文: String(t.メモ || t.note || ''), 分: Number(t.分 || t.minutes) || 5, 期日: String(t.期日 || t.due || ''), 親: String(t.親 || t.parent || ''), 生: t });
    });
    var 今 = Date.now(), 変 = false;
    // 版5（12-18 ケンジ「もう済んだ質問にまた答えてた」）: ほかの端末で答えて送った質問も、チャットの行に答えがあれば済みにする
    // 版7（12-19 ケンジ「愛莉が質問に入れたって言うんだけど、映らない」）: 同じ文の質問を聞き直されたら、前の「済み」で隠さない
    //   ・宿が質問に 時（入れた時）を付けていて、それが済みより新しければ出し直す
    //   ・チャットの答えで済みにするのは、その質問をはじめて見た後に送った答えだけ
    全.forEach(function (x) { var 入れた = +((x.生 && (x.生.時 || x.生.at || x.生.作った)) ? new Date(x.生.時 || x.生.at || x.生.作った).getTime() : 0) || 0; if (済[x.鍵] && 入れた && 入れた > 済[x.鍵]) { delete 済[x.鍵]; 触[x.鍵] = 今; 変 = true; } });
    var 送った行 = []; try { 送った行 = 道具.話.全部().filter(function (y) { return y && y.だれ === 'けんじ' && /❓|🧪/.test(y.文 || ''); }).slice(-200); } catch (e) { }
    全.forEach(function (x) {
      if (!送った行.length || !(x.元 === '質問' || x.元 === '試し') || 済[x.鍵]) return;
      var 見た = 触[x.鍵] || 今, 頭 = '「' + x.題.replace(/\s+/g, '').slice(0, 30);
      if (送った行.some(function (y) { return (+y.時 || 0) >= 見た - 60000 && String(y.文).replace(/\s+/g, '').indexOf(頭) >= 0; })) { 済[x.鍵] = 今; 変 = true; }
    });
    全 = 全.filter(function (x) { return !済[x.鍵]; });
    全.forEach(function (x) {
      if (!触[x.鍵]) { 触[x.鍵] = 今; 変 = true; }
      if (!x.親) { var m = /^【([^】]{1,20})】\s*(.+)$/.exec(x.題); if (m) { x.親 = m[1]; x.題 = m[2]; } }
    });
    if (変) { 蔵.書く('触', 触); 蔵.書く('済', 済); }
    var 数 = {}; 全.forEach(function (x) { if (x.親) 数[x.元 + '|' + x.親] = (数[x.元 + '|' + x.親] || 0) + 1; });
    全.forEach(function (x) { if (x.親 && x.親は組 && 数[x.元 + '|' + x.親] < 2) x.親 = ''; }); // 質問の組は2つ以上のときだけ親に
    return 全;
  }
  function 並べる(a) {
    return a.sort(function (x, y) { return (x.分 - y.分) || String(x.期日 || '9').localeCompare(String(y.期日 || '9')) || ((触[x.鍵] || 0) - (触[y.鍵] || 0)); });
  }

  // ---------------- 描く
  // 版11（12-23 夜 けんじ「重さと速さ」）: 窓が見えていない間は 形を作らず、開いた時に描く。裏での読み直しは 知らせを出す 質問 だけ（ほかの3つは 開いた時に読む）
  var 描き残し = false;
  function 読めないわけ() { return 読めない.俺のタスク || 読めない.愛莉から || 読めない.セツナ || ''; } // 版12（12-24）: 読めなかった時に「ないよ。ひと休みしよ」と言わない
  function 描く() {
    if (箱.hidden) { 描き残し = true; 行たち(); return; }
    描き残し = false; 目標を描く();
    var 全 = 行たち(), 今 = Date.now(), 起き = [], 寝 = [], 問い起き = [], 問い寝 = [];
    全.forEach(function (x) { var 問 = x.元 === '質問' || x.元 === '試し', 古 = 今 - (触[x.鍵] || 今) > 週; (問 ? (古 ? 問い寝 : 問い起き) : (古 ? 寝 : 起き)).push(x); });
    var 問い = 並べる(問い起き).concat(並べる(問い寝)); // 版5: 質問と試しは1問ずつのカード（部品.問いのカード）。列には並べない
    var 束 = [], 親表 = {}; // 親の行は、中で一番すぐ済む子の分で並ぶ
    並べる(起き).forEach(function (x) {
      if (!x.親) { 束.push({ 行: x }); return; }
      var k = x.元 + '|' + x.親;
      if (!親表[k]) { 親表[k] = { 親: x.親, 元: x.元, 子: [] }; 束.push(親表[k]); }
      親表[k].子.push(x);
    });
    列.textContent = '';
    if (問い.length) 問いを描く(問い);
    要('div', 'ya-見出し', 列, '今やること');
    if (!束.length) 要('div', 'ya-空', 列, 道具.鍵.使える() ? (読み中 ? '読んでるよ…' : 読めないわけ() ? 道具.部品.読めない(読めないわけ(), 0, '今やること') : (問い.length ? 'ほかに今やることは、ないよ' : '今やることは、ないよ。ひと休みしよ')) : 'この端末に鍵がまだないよ（⚙ 設定 → つながり）');
    束.slice(0, 3).forEach(function (b) { 列.appendChild(束を描く(b)); });
    if (束.length > 3) {
      var あと = 要('button', 'ya-あと', 列, (あとを開く ? '▴ たたむ' : '▾ あと' + (束.length - 3) + '件')); あと.setAttribute('data-ya-あと', '');
      あと.onclick = function () { あとを開く = !あとを開く; 描く(); };
      if (あとを開く) 束.slice(3).forEach(function (b) { 列.appendChild(束を描く(b)); });
    }
    if (寝.length) {
      var 寝b = 要('button', 'ya-寝かせ', 列, '💤 寝かせ箱（' + 寝.length + '）' + (寝かせを開く ? ' ▴' : ' ▾')); 寝b.setAttribute('data-ya-寝かせ', '');
      寝b.onclick = function () { 寝かせを開く = !寝かせを開く; 描く(); };
      if (寝かせを開く) 並べる(寝).forEach(function (x) { var r = 行を描く(x); r.setAttribute('data-寝', ''); 列.appendChild(r); });
    }
    // 版7: 質問が1つも出ていないときは、宿から何件来たか・わけを1行で。答え済みで隠したものは ↩ で見て戻せる
    var 隠れ = (源.質問 || []).filter(function (q) { return 済[鍵の質問(q)]; });
    if (!問い.length && 質問の便り && 道具.鍵.使える()) {
      var b = 質問の便り, 字 = b.数 < 0 ? b.わけ || '宿から質問を受け取れなかった' : '宿から質問 ' + b.数 + ' 件' + (隠れ.length ? '（答え済み ' + 隠れ.length + '）' : '') + (b.わけ ? '・' + b.わけ : '');
      要('div', 'ya-便り', 列, '📮 ' + 字 + '・' + new Date(b.時).toTimeString().slice(0, 5));
    }
    if (隠れ.length) {
      var 済b = 要('button', 'ya-寝かせ', 列, '↩ 答え済みの質問（' + 隠れ.length + '）' + (済も見る ? ' ▴' : ' ▾')); 済b.setAttribute('data-ya-済み', '');
      済b.onclick = function () { 済も見る = !済も見る; 描く(); };
      if (済も見る) 隠れ.slice(-20).reverse().forEach(function (q) {
        var k = 鍵の質問(q), r2 = 要('div', 'ya-行 ya-済み行', 列), 上2 = 要('div', 'ya-上', r2);
        要('span', 'ya-題', 上2, String(q.文).slice(0, 120));
        要('button', 'ya-案', r2, '↩ 質問箱に戻す').onclick = function () { delete 済[k]; 触[k] = Date.now(); 書く(); 前の札 = ''; 描く(); };
      });
    }
    if (様子.textContent) 列.appendChild(様子);
    var 下 = 要('div', 'ya-下', 列);
    要('button', 'ya-リンク', 下, '🎯 目標100の棚').onclick = 棚を開く;
    要('button', 'ya-リンク', 下, '📜 実績（' + 実績.length + '）').onclick = 実績を見せる;
    札を知らせる(問い);
  }
  // 版4: 案のある質問・試しをチャットの欄の上へ（同じ中身なら出し直さない）
  var 前の札 = '', 札の針 = 0;
  function 見せ字(a) { return String(a.字 || '') + (a.文 ? ' ' + a.文 : ''); }
  function 札にする(x) { return { 鍵: x.鍵, 元: x.元, 題: x.題.slice(0, 400), 文: String(x.文 || '').slice(0, 300), 案: (x.案 || []).slice(0, 6).map(function (a) { return { 字: String(a.字 || ''), 文: String(a.文 || ''), おすすめ: !!a.おすすめ }; }) }; }
  function あとにする(x) { 触[x.鍵] = Date.now(); 書く(); 前の札 = ''; 描く(); }
  function 問いを描く(問い) {
    var x = 問い[0], カ = 道具.部品.問いのカード(列, {
      札: 札にする(x), 番: 1, 数: 問い.length, たたむ: !!蔵.読む('問いをたたむ', false),
      答える: function (i, a) { 答える(x, a, 見せ字(a), カ); },
      あとで: 問い.length > 1 ? function () { あとにする(x); } : null,
      中止: function () { 中止する(x, カ); },
      書く: function () { 話題にする(x); 道具.知らせ.出す('チャットの欄の上に札を出したよ。言葉で答えてね'); },
      たたんだ: function (b) { 蔵.書く('問いをたたむ', b); 描く(); }
    });
    カ.setAttribute('data-ya-行', x.鍵);
  }
  // 版4→5: 一番上の1問をチャットの欄の上へ（質問箱と同じ 部品.問いのカード で描く。同じ中身なら出し直さない）
  function 札を知らせる() { } // 版9: チャットの欄の上には出さない（質問は 📋 進捗 で）
  道具.掲示板.聞く(道具.合図.質問に答える, function (d) {
    if (!d || !d.鍵) return;
    var x = 行たち().filter(function (y) { return y.鍵 === d.鍵; })[0];
    // 版8: 進捗から答えた時、こちらが質問をまだ読めていなくても、届いた質問（d.生）で答えられるように
    if (!x && d.生 && d.生.文) { var q = d.生, 試 = 試しか(q); x = { 鍵: d.鍵, 元: 試 ? '試し' : '質問', 題: String(q.文), 文: q.理由 ? String(q.理由) : '', 案: 試 ? [{ 字: '⭕', 文: 'できた' }, { 字: '❌', 文: 'まだ' }] : (Array.isArray(q.案) ? q.案 : []), 生: q }; }
    if (!x) { 前の札 = ''; 描く(); return; }
    if (d.送った) { 記す(x, '答えた'); 前の札 = ''; 描く(); return; } // 版9: 進捗からもう送った
    if (d.あとで) return あとにする(x);
    if (d.中止) return 中止する(x, 列.querySelector('[data-ya-行="' + (window.CSS && CSS.escape ? CSS.escape(x.鍵) : x.鍵) + '"]'));
    if (d.書く) return 話題にする(x);
    var a = +d.番 >= 0 ? (x.案 && x.案[+d.番]) : (d.案 && d.案.字 ? { 字: String(d.案.字), 文: String(d.案.文 || '') } : null);
    if (!a) { 前の札 = ''; 描く(); return; }
    答える(x, a, 見せ字(a), 列.querySelector('[data-ya-行="' + (window.CSS && CSS.escape ? CSS.escape(x.鍵) : x.鍵) + '"]'));
  });
  function 束を描く(b) {
    if (b.行) return 行を描く(b.行);
    var k = b.元 + '|' + b.親, 開 = !!開いた親[k];
    var 親 = 要('div', 'ya-親'); 親.setAttribute('data-開', 開 ? '1' : '0');
    var 頭b = 要('button', 'ya-親の頭', 親); 頭b.setAttribute('aria-expanded', 開 ? 'true' : 'false');
    要('span', 'ya-元', 頭b, b.元).setAttribute('data-元', b.元);
    要('span', 'ya-題', 頭b, b.親);
    要('span', 'ya-数', 頭b, (開 ? '▴ ' : '▸ ') + b.子.length + '件');
    頭b.onclick = function () { 開いた親[k] = !開; b.子.forEach(function (x) { 触[x.鍵] = Date.now(); }); 書く(); 描く(); };
    if (開) b.子.forEach(function (x) { 親.appendChild(行を描く(x, true)); });
    return 親;
  }
  function 行を描く(x, 子) {
    var 行 = 要('div', 'ya-行' + (子 ? ' ya-子' : '')); 行.setAttribute('data-ya-行', x.鍵); 行.setAttribute('data-元', x.元);
    var 上 = 要('div', 'ya-上', 行);
    if (!(x.元 === '質問' || x.元 === '試し')) {
      var c = 要('button', 'ya-印', 上); c.setAttribute('role', 'checkbox'); c.setAttribute('aria-checked', 'false'); c.setAttribute('aria-label', '済んだ: ' + x.題);
      c.onclick = function (ev) { ev.stopPropagation(); 終える(x, '完了', 行); };
    }
    要('span', 'ya-元', 上, x.元).setAttribute('data-元', x.元);
    要('span', 'ya-題', 上, x.題);
    if (x.期日) 要('span', 'ya-期日', 上, String(x.期日).slice(5, 10).replace('-', '/'));
    if (x.文) 要('div', 'ya-文', 行, x.文);
    if (x.案 && x.案.length) {
      var 並 = 要('div', 'ya-案たち', 行);
      x.案.forEach(function (a) {
        var 見せ = String(a.字 || '') + (a.文 ? ' ' + a.文 : '');
        要('button', 'ya-案', 並, (a.おすすめ ? '⭐ ' : '') + 見せ).onclick = function (ev) { ev.stopPropagation(); 答える(x, a, 見せ, 行); };
      });
    }
    手ざわり(行, x);
    return 行;
  }

  // ---------------- 長押し（話題の札）と左スワイプ（中止）
  function 手ざわり(行, x) {
    var 始 = null, 長 = 0, 動いた = false;
    行.addEventListener('pointerdown', function (e) {
      if (e.button) return; 始 = { x: e.clientX, y: e.clientY }; 動いた = false;
      clearTimeout(長); 長 = setTimeout(function () { if (始 && !動いた) { 始 = null; 話題にする(x); } }, 550);
    });
    行.addEventListener('pointermove', function (e) {
      if (!始) return; var dx = e.clientX - 始.x, dy = e.clientY - 始.y;
      if (Math.abs(dx) > 8 || Math.abs(dy) > 8) { 動いた = true; clearTimeout(長); }
      if (dx < 0 && Math.abs(dx) > Math.abs(dy)) { 行.style.transform = 'translateX(' + Math.max(dx, -140) + 'px)'; 行.setAttribute('data-払い中', dx < -70 ? '中止' : ''); }
    });
    function 離す(e) {
      clearTimeout(長); if (!始) return; var dx = e.clientX - 始.x, dy = e.clientY - 始.y; 始 = null;
      行.style.transform = ''; 行.removeAttribute('data-払い中');
      if (dx < -70 && Math.abs(dx) > Math.abs(dy) * 1.5) 終える(x, '中止', 行);
      else if (行.hasAttribute('data-寝') && !動いた) { 触[x.鍵] = Date.now(); 書く(); 描く(); }
    }
    行.addEventListener('pointerup', 離す);
    行.addEventListener('pointercancel', function () { clearTimeout(長); 始 = null; 行.style.transform = ''; 行.removeAttribute('data-払い中'); });
    行.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  }
  function 話題にする(x) {
    触[x.鍵] = Date.now(); 書く();
    道具.掲示板.出す(道具.合図.やることを話す, { 題: x.元 + '・' + x.題.slice(0, 60), 元: x.元 });
  }

  // ---------------- 終える（✓完了・スワイプ中止）と答える
  function 記す(x, 結果) {
    済[x.鍵] = Date.now(); 実績.push({ 題: x.題, 元: x.元, 結果: 結果, 時: Date.now() });
    var ks = Object.keys(済); if (ks.length > 600) ks.sort(function (a, b) { return 済[a] - 済[b]; }).slice(0, ks.length - 600).forEach(function (k) { delete 済[k]; });
    delete 触[x.鍵]; 書く();
  }
  function 消える(行, f) { if (!行) { f(); return; } 行.setAttribute('data-消える', ''); setTimeout(f, 220); }
  function 終える(x, 結果, 行) {
    記す(x, 結果);
    if (x.元 === '俺のタスク' && 結果 === '完了' && x.生 && x.生.id) {
      道具.口.呼ぶ(道具.道.やることを済ませる, { id: x.生.id, リスト: x.生.リスト }, { ms: 30000 }).then(null, function () {
        delete 済[x.鍵]; 実績.pop(); 書く(); 描く(); 道具.知らせ.出す('「' + x.題.slice(0, 20) + '」を済みにできなかったよ。もう一度押してみて');
      });
    }
    if (x.元 === 'セツナ' && x.生 && x.生.id) { 印待ち.push({ id: String(x.生.id), 結果: 結果, 時: new Date().toISOString() }); 書く(); 印を送る(); }
    if (x.元 === '愛莉から') 道具.入力.ためる((結果 === '完了' ? '✅ やったよ：' : '🚫 やめたよ：') + x.題, true);
    if (x.元 === '質問' || x.元 === '試し') 道具.入力.ためる('🚫 答えないでおくね：' + x.題.slice(0, 80), true);
    道具.知らせ.出す((結果 === '完了' ? '✅ ' : '🚫 中止：') + x.題.slice(0, 24));
    消える(行, 描く);
  }
  function 答える(x, a, 見せ, 行) {
    var 題 = (x.元 === '試し' ? '🧪 ' : '❓ ') + (x.生.組 || '') + (x.生.Q ? ' ' + x.生.Q : '');
    if (!道具.入力.ためる(題 + '「' + x.題.slice(0, 120) + '」→ ' + 見せ, true)) { 道具.知らせ.出す('📥 ストックがいっぱい。先に 📮 まとめて送ってね'); return; }
    記す(x, x.元 === '試し' ? (/⭕/.test(a.字) ? '試し⭕' : '試し❌') : '答えた');
    消える(行, 描く);
    if (x.元 === '試し' && /❌/.test(a.字)) { 道具.知らせ.出す('どこがまだか、チャットに書いてね'); 話題にする(x); }
    else 道具.知らせ.出す('📥 ストックに入れたよ。📮 まとめて送る で届くよ');
  }
  // 12-19 ケンジ「中止する」: 答えずに閉じる。愛莉には ストック（📮まとめて送る）で「中止（もう要らない）」と届く。答えと同じ道なので数が増えても1回で済む
  function 中止する(x, 行) {
    var 題 = (x.元 === '試し' ? '🧪 ' : '❓ ') + (x.生.組 || '') + (x.生.Q ? ' ' + x.生.Q : '');
    if (!道具.入力.ためる(題 + '「' + x.題.slice(0, 120) + '」→ 🚫 中止（もう要らない。この問いは閉じてね）', true)) { 道具.知らせ.出す('📥 ストックがいっぱい。先に 📮 まとめて送ってね'); return; }
    記す(x, '中止'); 前の札 = '';
    消える(行, 描く);
    道具.知らせ.出す('🚫 中止にしたよ。📮 まとめて送る で愛莉にも届くよ');
  }
  function 印を送る() {
    if (!印待ち.length || !道具.鍵.使える()) return;
    var 送る分 = 印待ち.slice();
    道具.口.呼ぶ(道具.道.セツナの頼みに印, { 印: 送る分 }, { ms: 25000 }).then(function () {
      印待ち = 印待ち.filter(function (m) { return 送る分.indexOf(m) < 0; }); 書く();
    }, function () { });
  }

  // ---------------- 🎯 今の目標と 目標100の棚（中身は 目標100.json。元の宿の100個。達成の印と今の目標は端末に置く）
  var 目標 = null, 目標の印 = 蔵物('目標の印', {}), 今の目標 = 蔵.読む('今の目標', null);
  function 目標を描く() {
    目標b.textContent = '';
    要('span', 'ya-目標の印', 目標b, '🎯 今の目標');
    要('span', 'ya-目標の名', 目標b, 今の目標 && 今の目標.名 ? 今の目標.名 : 'えらぶ');
  }
  目標b.onclick = 棚を開く;
  function 目標を読む() {
    if (目標) return Promise.resolve(目標);
    return fetch('目標100.json', { cache: 'force-cache' }).then(function (r) { return r.json(); }).then(function (a) { 目標 = Array.isArray(a) ? a : []; return 目標; });
  }
  function 棚の帯(題) {
    棚.hidden = false; 棚.textContent = '';
    var 帯 = 要('div', 'ya-棚の帯', 棚); 要('span', 'ya-棚の題', 帯, 題);
    var 閉 = 道具.部品.ボタン(帯, { 絵: '✕', 形: '丸', 題: 'とじる', 押す: function () { 棚.hidden = true; } }); 閉.classList.add('ya-棚の閉'); 閉.setAttribute('aria-label', 'とじる'); // 版10: 閉じるは 部品のボタン
    return 要('div', 'ya-棚の中', 棚);
  }
  function 棚を開く() {
    var 中 = 棚の帯('🎯 目標100の棚'); 中.textContent = '読んでるよ…';
    目標を読む().then(function (a) {
      中.textContent = '';
      要('div', 'ya-棚の注', 中, '押すと「今の目標」になるよ。□ で達成');
      a.slice().sort(function (x, y) { return (目標の印[x.id] ? 1 : 0) - (目標の印[y.id] ? 1 : 0) || String(x.期日).localeCompare(String(y.期日)); }).forEach(function (g) {
        var r = 要('div', 'ya-棚の行', 中);
        if (今の目標 && 今の目標.id === g.id) r.setAttribute('data-今', '');
        if (目標の印[g.id]) r.setAttribute('data-済', '');
        var c = 要('button', 'ya-印', r); c.setAttribute('role', 'checkbox'); c.setAttribute('aria-checked', 目標の印[g.id] ? 'true' : 'false'); c.setAttribute('aria-label', '達成: ' + g.名);
        c.onclick = function () {
          if (目標の印[g.id]) delete 目標の印[g.id]; else { 目標の印[g.id] = Date.now(); 実績.push({ 題: g.名, 元: '目標100', 結果: '達成', 時: Date.now() }); 書く(); }
          蔵.書く('目標の印', 目標の印); 棚を開く();
        };
        var b = 要('button', 'ya-棚の名', r);
        要('span', '', b, g.名); 要('small', '', b, '★'.repeat(Math.max(0, Math.min(5, g.星 || 0))) + '　' + String(g.期日 || '').slice(0, 7).replace('-', '/'));
        b.onclick = function () { 今の目標 = { id: g.id, 名: g.名 }; 蔵.書く('今の目標', 今の目標); 目標を描く(); 棚.hidden = true; 道具.知らせ.出す('🎯 今の目標：' + g.名); };
      });
    }, function () { 中.textContent = '目標100の棚が読めなかったよ'; });
  }
  function 実績を見せる() {
    var 中 = 棚の帯('📜 実績');
    if (!実績.length) 要('div', 'ya-空', 中, 'まだ何もないよ');
    実績.slice().reverse().slice(0, 150).forEach(function (m) {
      var d = new Date(m.時), r = 要('div', 'ya-実績', 中); r.setAttribute('data-結果', m.結果);
      要('span', 'ya-実績の印', r, m.結果 === '中止' ? '🚫' : m.結果 === '達成' ? '🎯' : '✅');
      要('span', 'ya-題', r, m.題); 要('small', '', r, (d.getMonth() + 1) + '/' + d.getDate() + '・' + m.元);
    });
  }

  再.onclick = 読む;
  描く();
  setInterval(function () { if (!document.hidden && 道具.鍵.使える()) 読む(true); }, 120e3);
  setTimeout(function () { if (道具.鍵.使える()) 読む(true); }, 1500);
});
