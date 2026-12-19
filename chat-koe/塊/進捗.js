// 進捗（版1 2026-12-19 セツナ（ケンジ「デュエットは作業の進捗が見れるのいいね。宿にも欲しい」「デュエットと全く同じ感じで」））
//   Duet のタスクの画面と同じ形: 「あなたの番」（数の印つき・いちばん上）・「作業中」・「止まってる」・「済み」。
//   1行 = 題・今の状態・一行の更新。作業中は手順を ✓（済んだ）・✱（今）・○（まだ）で見せる。押すと詳しい画面（手順・更新の履歴・元の札・質問）。
//   中身は宿の道 お願い事（愛莉の頼みの帳面: 札・状 ⏳📮✅・クエスト・要約・最後・質問）と 引き出しの質問 と 愛莉の様子。
//   どれも 門の倉の写しから すぐ出る。愛莉が お願い事 に 手順・履歴・机・止まり を足したら、そのまま出る（無ければ 最後 の1行で）。
//   数（あなたの番・作業中）は合図「進捗の数」でチャットのすみの小部屋へ（小部屋を押すとここが開く）。
土台.塊を登録({ 名前: '進捗', 版: 'v1', 道具: ['席', '画面', '口', '部品', '知らせ', 'しまう', '掲示板'], 席: 'ページ', 聞く: [], 出す: ['進捗の数'] }, function (道具) {
  var 部 = 道具.部品, 道 = 道具.道, 要 = 部.要;
  var 今 = null, 開いた鍵 = '', 済みを開く = false, 読んだ時 = 0, 針 = 0;
  var 箱 = 道具.席.ページ({ 名前: '進捗', 絵: '📋', 見えた: function () { if (!読んだ時 || Date.now() - 読んだ時 > 20000) 読む(); 回す(); } });
  箱.classList.add('shk');
  var 頭 = 要('div', 'shk-頭', 箱), 頭字 = 要('div', 'shk-頭字', 頭, '進捗'), 様 = 要('div', 'shk-様', 頭, '');
  var 戻 = 部.ボタン(頭, { 絵: '←', 形: '丸', 題: '一覧にもどる', 押す: function () { 開いた鍵 = ''; 描く(); } }); 戻.classList.add('shk-戻'); 戻.hidden = true;
  部.ボタン(頭, { 絵: '🔄', 形: '丸', 題: '読み直す', 押す: function () { 読む(true); } }).classList.add('shk-読');
  var 愛莉の行 = 要('div', 'shk-愛莉', 箱); 愛莉の行.hidden = true;
  var 地 = 要('div', 'shk-地', 箱);

  function 文(x) { return String(x == null ? '' : x); }
  function 短く(s, n) { s = 文(s).replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1) + '…' : s; }
  function 日の形(d) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(文(d)); return m ? +m[2] + '/' + +m[3] : 文(d); }
  function 済みか(x) { return x.状 === '✅' || x.状 === 'やめた' || x.状 === '済み' || x.状 === '完了'; }
  function 止まりか(x) { return !!x.止まり || x.状 === '止まった' || x.状 === '⛔'; }
  function 番か(x) { return x.状 === '📮' || x.状 === '答え待ち' || x.状 === '鍵待ち' || (Array.isArray(x.質問) && x.質問.length > 0 && !済みか(x)); }
  function 題(x) { return 短く(x.要約 || x.題 || x.札 || '（名前なし）', 80); }
  function 状の字(x) { return 済みか(x) ? (x.状 === 'やめた' ? 'やめた' : '済み') : 番か(x) ? 'あなたの番' : 止まりか(x) ? '止まってる' : '作業中'; }
  // 手順: 愛莉が足した 手順:[{字, 印:'✓'|'✱'|'○'}] があればそれ。無ければ 最後 の1行を ✱ で
  function 手順(x) {
    if (Array.isArray(x.手順) && x.手順.length) return x.手順.map(function (s) { return typeof s === 'string' ? { 字: s, 印: '○' } : { 字: 文(s.字 || s.文), 印: /✓|済/.test(文(s.印)) ? '✓' : /✱|今/.test(文(s.印)) ? '✱' : '○' }; });
    return x.最後 && !済みか(x) ? [{ 字: 短く(x.最後, 70), 印: '✱' }] : [];
  }

  function 読む(強く) {
    clearTimeout(針); 様.textContent = 今 ? '新しくしているよ…' : '読んでいるよ…';
    var o = 強く ? { ms: 30000, 新しく: true } : { ms: 30000 };
    function 安全(p) { return p.then(function (r) { return r; }, function (e) { return { __まちがい: 文(e && (e.わけ || e.message) || e) }; }); }
    return Promise.all([
      安全(道具.口.呼ぶ(道.お願い事, {}, o)),
      道.引き出しの質問 ? 安全(道具.口.呼ぶ(道.引き出しの質問, {}, o)) : Promise.resolve(null),
      道.愛莉の様子 ? 安全(道具.口.呼ぶ(道.愛莉の様子, {}, { ms: 15000 })) : Promise.resolve(null)
    ]).then(function (rs) {
      var 願 = rs[0] || {}, 問 = rs[1] || {}, 様子 = rs[2] || {};
      var 札 = Array.isArray(願.札) ? 願.札 : [];
      var 質問 = Array.isArray(問.質問) ? 問.質問.filter(function (q) { return q && q.文; }) : [];
      if (願.__まちがい && !札.length && !質問.length) { 様.textContent = '読めなかった（' + 願.__まちがい + '）'; if (!今) 描く(); return; }
      今 = { 札: 札, 質問: 質問, 様子: 様子 && 様子.状態 ? 様子 : null };
      道具.しまう.書く('写し', { 時: Date.now(), d: 今 });
      読んだ時 = Date.now(); 様.textContent = new Date().toTimeString().slice(0, 5) + ' に読んだよ';
      描く();
    });
  }
  function 回す() { clearTimeout(針); 針 = setTimeout(function () { if (!箱.closest('[hidden]') && !document.hidden) 読む(); else 回す(); }, 30000); }

  // 札にまだ結びついていない質問は、それぞれ「あなたの番」の1行にする（同じ組・番号の札があればそっちに入れる）
  function 並べ() {
    var 札 = (今 && 今.札 || []).slice(), 質問 = (今 && 今.質問 || []);
    var 番号の札 = {}; 札.forEach(function (x) { var m = /(\d{2,5})/.exec(文(x.札)); if (m) 番号の札[m[1]] = x; });
    var ひとり = [];
    質問.forEach(function (q) {
      var m = /Q?(\d{2,5})/.exec(文(q.組 || q.Q || q.元)), x = m && 番号の札[m[1]];
      if (x) { x.質問 = Array.isArray(x.質問) ? x.質問 : []; if (!x.質問.some(function (y) { return 文(y.文) === 文(q.文); })) x.質問.push(q); }
      else ひとり.push({ 鍵: 'q|' + 文(q.組) + '|' + 文(q.Q), 札: 文(q.Q || q.組 || '質問'), 要約: q.文, 状: '📮', 質問: [q], 元: q.元, クエスト: q.クエスト || '', 問いだけ: true });
    });
    var 全部 = ひとり.concat(札);
    return {
      番: 全部.filter(function (x) { return !済みか(x) && 番か(x); }),
      作業中: 全部.filter(function (x) { return !済みか(x) && !番か(x) && !止まりか(x); }),
      止まり: 全部.filter(function (x) { return !済みか(x) && !番か(x) && 止まりか(x); }),
      済み: 全部.filter(済みか).sort(function (a, b) { return 文(b.日).localeCompare(文(a.日)); }),
      全部: 全部
    };
  }
  function 鍵(x) { return 文(x.鍵 || x.札 || x.要約); }

  function 描く() {
    地.textContent = ''; 戻.hidden = !開いた鍵; 頭字.textContent = '進捗';
    var 分 = 並べ();
    道具.掲示板.出す(道具.合図.進捗の数, { あなたの番: 分.番.length, 作業中: 分.作業中.length });
    // 愛莉の今（小部屋と同じ 愛莉の様子）
    var s = 今 && 今.様子;
    愛莉の行.hidden = !s || !!開いた鍵;
    if (s) 愛莉の行.textContent = '👧 愛莉は今 ' + ({ 作業中: '作業中', けんじ待ち: 'ケンジ待ち', 休憩中: '休憩中', おやすみ: 'おやすみ' }[s.状態] || 文(s.状態)) + (s.一行 ? '・' + 短く(s.一行, 60) : '');
    if (開いた鍵) { var x = 分.全部.filter(function (y) { return 鍵(y) === 開いた鍵; })[0]; if (x) return 詳しく(x); 開いた鍵 = ''; 戻.hidden = true; }
    if (!今) { 部.空(地, '読んでいるよ…'); return; }
    if (!分.全部.length) { 部.空(地, 'まだ頼みが無いよ'); return; }
    段(地, 'あなたの番', 分.番, { 印: true });
    段(地, '作業中', 分.作業中, {});
    段(地, '止まってる', 分.止まり, {});
    var 済 = 段(地, '済み', 済みを開く ? 分.済み.slice(0, 40) : [], { 数: 分.済み.length, たたむ: true });
    if (済) 済.onclick = function () { 済みを開く = !済みを開く; 描く(); };
  }
  function 段(親, 名, 列, o) {
    var n = o.数 != null ? o.数 : 列.length; if (!n) return null;
    var h = 要('button', 'shk-段の頭', 親); h.type = 'button';
    要('span', 'shk-段の名', h, 名);
    var c = 要('span', 'shk-数' + (o.印 ? ' shk-数-印' : ''), h, String(n));
    if (o.たたむ) 要('span', 'shk-たたみ', h, 済みを開く ? '▾' : '▸'); else h.disabled = true;
    var l = 要('div', 'shk-列', 親);
    列.forEach(function (x) { 一行(l, x); });
    return o.たたむ ? h : null;
  }
  function 一行(l, x) {
    var r = 要('button', 'shk-行', l); r.type = 'button'; r.setAttribute('data-状', 状の字(x));
    var 印 = 要('span', 'shk-印', r, 済みか(x) ? '✓' : 番か(x) ? '●' : 止まりか(x) ? '⏸' : '✱');
    var 体 = 要('span', 'shk-体', r);
    要('span', 'shk-題', 体, 題(x));
    var 下 = [状の字(x)]; if (x.クエスト && !/本館/.test(x.クエスト)) 下.push(短く(x.クエスト, 16)); if (x.札 && !x.問いだけ) 下.push(短く(x.札, 14)); if (x.日) 下.push(日の形(x.日));
    if (Array.isArray(x.質問) && x.質問.length && !済みか(x)) 下.push('❓' + x.質問.length);
    要('span', 'shk-下', 体, 下.join(' · '));
    if (!済みか(x)) {
      var 手 = 手順(x);
      if (手.length > 1) { var ul = 要('span', 'shk-手', 体); 手.slice(0, 5).forEach(function (s) { 要('span', 'shk-手の行', ul, s.印 + ' ' + 短く(s.字, 46)).setAttribute('data-印', s.印); }); }
      else if (手.length) 要('span', 'shk-一行', 体, 短く(手[0].字, 80));
    }
    要('span', 'shk-矢', r, '›');
    r.onclick = function () { 開いた鍵 = 鍵(x); 描く(); 箱.scrollTop = 0; };
  }
  function 詳しく(x) {
    頭字.textContent = 状の字(x);
    var 紙 = 要('div', 'shk-紙', 地);
    要('h3', 'shk-紙の題', 紙, 文(x.要約 || x.題 || x.札));
    var 札 = 要('div', 'shk-札たち', 紙);
    [x.札 && !x.問いだけ ? '🏷 ' + x.札 : '', x.クエスト ? '🗺 ' + x.クエスト : '', x.机 ? '🪑 ' + x.机 + 'の机' : '', x.日 ? '📅 ' + 日の形(x.日) : ''].filter(Boolean).forEach(function (t) { 要('span', 'shk-札', 札, t); });
    var 手 = 手順(x);
    if (手.length) { 要('div', 'shk-小見出し', 紙, '手順'); var ul = 要('div', 'shk-手 shk-手-全部', 紙); 手.forEach(function (s) { 要('div', 'shk-手の行', ul, s.印 + ' ' + s.字).setAttribute('data-印', s.印); }); }
    if (Array.isArray(x.質問) && x.質問.length) {
      要('div', 'shk-小見出し', 紙, 'ケンジに聞いていること');
      x.質問.forEach(function (q) {
        var d = 要('div', 'shk-問い', 紙); 要('div', 'shk-問いの文', d, 文(q.文));
        if (Array.isArray(q.案) && q.案.length) q.案.slice(0, 4).forEach(function (a, i) { 要('div', 'shk-案', d, (i + 1) + '. ' + 文(a.字 || a.文 || a)); });
      });
      要('div', 'shk-薄い', 紙, 'チャットの ❓ 質問箱 から答えられるよ');
    }
    if (x.最後) { 要('div', 'shk-小見出し', 紙, 'さいごの更新'); 要('div', 'shk-文', 紙, 文(x.最後)); }
    if (Array.isArray(x.履歴) && x.履歴.length) {
      要('div', 'shk-小見出し', 紙, '更新の履歴');
      var h = 要('div', 'shk-履歴', 紙);
      x.履歴.slice().reverse().slice(0, 30).forEach(function (e) { var li = 要('div', 'shk-履歴の行', h); 要('span', 'shk-時', li, typeof e === 'string' ? '' : 日の形(e.時 || e.日時 || '')); 要('span', '', li, typeof e === 'string' ? e : 文(e.文 || e.本文)); });
    }
    if (x.元) { 要('div', 'shk-小見出し', 紙, 'もとの頼み'); 要('div', 'shk-文 shk-薄い', 紙, 短く(x.元, 600)); }
    if (Array.isArray(x.ファイル) && x.ファイル.length) { 要('div', 'shk-小見出し', 紙, '関係するもの'); x.ファイル.slice(0, 8).forEach(function (f) { 要('div', 'shk-札', 紙, '📄 ' + 文(f.名 || f)); }); }
  }

  // 前に読んだ写しを先に出す（開くのは一瞬）。数は少したってから読んで小部屋へ
  var w = 道具.しまう.読む('写し', null); if (w && w.d) { 今 = w.d; 描く(); 様.textContent = '前に読んだ分（新しくするね）'; }
  setTimeout(function () { 読む(); }, 4000);
  setInterval(function () { if (!document.hidden && (!読んだ時 || Date.now() - 読んだ時 > 300000)) 読む(); }, 60000);
});
