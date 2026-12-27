// 三人の部屋 版1（12-23 けんじ「おれと愛莉とセツナ3人の部屋欲しいな！アイリとセツナのやり取りだけはそこにだして個別のチャットには出さない感じにしたい」）
// ・ここは「どの行がこの部屋の物か」「手紙の見出し」「だれが答えるか」だけを決める。面・送る・待つ は チャット が今までの道のまま使う（お金のかかる道は足していない）
// ・記録は消さず、部屋も移さない。行の 間（あいだ）で行き先だけを変える:
//     手紙 = セツナ → 愛莉（パソコンの写しで入った セツナ の行）。印は要らない
//     '返し' = 愛莉 → セツナ の返事（この部屋だけ） / '両' = 返しだけど けんじへの返事もまざっていそう（個別にも残す）
//     '三人' = けんじがこの部屋で書いた言葉と その返事（この部屋だけ） / '皆' = この部屋と個別の手紙に 1つの返事でまとめて返った分（どちらにも出す）
// ・返しの見分け: パソコンの 帳面へ.js は1つの番を「言葉・返事」と続けて書き、時刻ms を1ずつずらす。返事のちょうど1つ前が 【セツナ】の手紙なら 返し。文の中身では決めない
//   その手紙の前に、まだ返事をもらっていない けんじの言葉があれば '両'（見のがさない方）
// ・自動で返し合う道は無い: ここから手紙が出るのは けんじが送った時だけ。写しで来た行からは何も送らない
土台.塊を登録({ 名前: '三人の部屋', 版: 'v2', 道具: ['三人', '泡'], 席: 'なし', 聞く: [], 出す: [] }, function (道具) {
  var 部屋 = '三人', いる子 = ['愛莉', 'セツナ'];
  var 印の形 = /^\s*(?:【\s*✨?\s*セツナ[^】\n]{0,24}】|\[\s*✨?\s*セツナ[^\]\n]{0,24}\])/;

  // ---------- どの行か
  function 手紙か(x) { return !!x && x.だれ === 'セツナ' && x.道 === '写し' && (x.部屋 || '開発') === '開発' && !x.鈴 && !x.間; }
  function 部屋に出る(x) { return !!x && (!!x.間 || 手紙か(x)); }
  function 個別に出ない(x) { return !!x && (x.間 === '三人' || x.間 === '返し' || 手紙か(x)); }
  function 二人の(x) { return !!x && (x.間 === '返し' || x.間 === '両' || 手紙か(x)); }

  // ---------- 写しの鍵（部屋名|時刻ms|だれ|文の頭40字）から、愛莉の返事が だれへの返事かを見る
  function 鍵を割る(k) { var m = /^([^|]*)\|(\d+)\|([^|]*)\|([\s\S]*)$/.exec(String(k || '')); return m ? { 部屋: m[1], ms: +m[2], だれ: m[3], 文: m[4] } : null; }
  function 証し(鍵々) {
    var 手 = {}, 言 = {};
    (Array.isArray(鍵々) ? 鍵々 : []).forEach(function (k) { var y = 鍵を割る(k); if (!y || y.部屋 !== '開発') return; if (y.だれ === 'セツナ' || 印の形.test(y.文)) 手[y.ms] = 1; else if (y.だれ === 'けんじ') 言[y.ms] = 1; });
    return { 手: 手, 言: 言 };
  }
  // 行々 = 話の帳の全部（時の順）。返り値 '' は「けんじへの返事か、分からない」＝個別のまま
  function 返しか(鍵, 証, 行々) {
    var y = 鍵を割る(鍵); if (!y || y.部屋 !== '開発' || y.だれ !== '愛莉' || 印の形.test(y.文) || !証.手[y.ms - 1]) return '';
    if (証.言[y.ms - 2]) return '両'; // 同じ番で けんじの手紙もまとめて受けている
    // 手紙の前に、パソコンやスマホのクロードで打った けんじの言葉が、返事をもらわないまま残っているか（宿から送った分は 返事に番号が付くので数えない）
    var 宿の = {}; (行々 || []).forEach(function (x) { if (x.だれ === 'けんじ' && x.道 !== '写し' && !x.写し) 宿の[詰(x.文)] = 1; });
    for (var i = (行々 || []).length - 1; i >= 0; i--) {
      var x = 行々[i]; if ((+x.時 || 0) >= y.ms - 1 || (x.部屋 || '開発') !== '開発' || x.状態 === '待ち') continue;
      if (x.途 && y.ms - (+x.時 || 0) <= 864e5) continue; // 仕事の途中に先に返した分は 返事が済んだと数えない（終わりの報告が 個別から消えないように）
      if (x.だれ === '愛莉' || y.ms - (+x.時 || 0) > 864e5) return '返し';
      if (x.だれ === 'けんじ' && !宿の[詰(x.文)] && !x.間) return '両';
    }
    return '返し';
  }
  function 詰(t) { return String(t || '').replace(/\s+/g, '').slice(0, 40); }

  // ---------- 見出し（1〜2行）と、けんじの番
  function さっぱり(t) { return String(t || '').replace(/\*\*/g, '').replace(/\[([^\]\n]{1,80})\]\([^)\n]*\)/g, '$1').replace(/`/g, '').replace(/[ \t　]+/g, ' ').trim(); }
  function 切る(t, n) { t = String(t || '').replace(/\s+/g, ' ').trim(); return t.length > n ? t.slice(0, n - 1).replace(/[、。・\s]+$/, '') + '…' : t; }
  var なし = /^[\s\-・*]*(?:(?:今|いま|新しく|特に|とくに|まだ|この[^。\n]{0,12}で)は?[、,\s]*)?(?:なし|無し|ない(?:よ|の|です)?(?:[。♪♡\s]|$)|ありません)/;
  // 愛莉の返しの中に、けんじの返事や手が要る所があれば その文。無ければ ''
  function 番(文) {
    var t = さっぱり(文), m = /(?:^|\n)[^\n]{0,6}けんじの番[^\S\n]*[:：]?[^\S\n]*\n?([\s\S]*)$/.exec(t);
    if (m) { var 段 = m[1].split(/\n\s*\n(?=\S)/), 中 = 段[0].trim(); if (なし.test(中)) return ''; if (中) return (段[1] && 中.length < 40 && /[?？]/.test(段[1]) ? 中 + ' ' + 段[1] : 中).trim(); }
    var 問 = t.split('\n').filter(function (l) { return /[?？]/.test(l) && !/セツナ/.test(l); }).map(function (l) { return l.replace(/^[\s\-・*]+/, ''); });
    return 問.join(' ').trim();
  }
  function 見出し(x) {
    var t = さっぱり(x && x.文), 愛 = !!x && x.だれ === '愛莉', 題 = '', 次 = '', m;
    if ((m = /^【([^】\n]{2,90})】/.exec(t)) && m[1].length >= 10) 題 = m[1];
    else {
      if (m) t = t.slice(m[0].length).trim(); // 短い題（【手紙の口】など）は、すぐ後ろの文まで見せる
      var 頭 = t.replace(/^(?:愛[莉理]|セツナ|けんじ)(?:へ)?[、。,\s]+/, '').split('\n').filter(function (l) { return l.trim() && !/^(?:やったこと|次|手順|けんじの番)\s*[:：]?\s*$/.test(l.trim()); }).map(function (l) { return l.replace(/^\s*[-・*]\s*|^やったこと\s*[:：]\s*/, ''); })[0] || '', 文々 = 頭.match(/[^。！？!?♪♡]+[。！？!?♪♡]*/g) || [頭];
      題 = 文々[0]; for (var i = 1; i < 文々.length && ((題 + 文々[i]).length <= 44 || 題.length < 12); i++) 題 += 文々[i];
      if (m) 題 = m[1] + ': ' + 題;
    }
    if (!愛) { // セツナの手紙: 何を頼んだかを、中の見出しから2つまで
      var 節 = t.split('\n').slice(1).map(function (l) { var k = /^\s*(?:■+\s*\d*|#{1,4}\s*(?:\d+[.．])?|【\d】)\s*(\S.*)$/.exec(l); return k ? k[1] : ''; }).filter(Boolean);
      if (!節.length) 節 = t.split('\n').slice(1).map(function (l) { var k = /^\s*(?:\d+[.．]|[①-⑨])\s*(\S.*)$/.exec(l); return k && !/^(?:node|git|cd|npm|[\w-]+ を)\s*/.test(k[1]) ? k[1] : ''; }).filter(Boolean);
      次 = 節.slice(0, 2).map(function (s) { return '・' + 切る(s, 節.length > 1 ? 20 : 40); }).join(' ') + (節.length > 2 ? ' ほか' + (節.length - 2) + 'つ' : '');
    }
    var 番の = 愛 ? 番(x.文) : '', 問い = 番の && (番の.match(/[^。！？!?\n]*[？?]/) || [])[0], 短 = 切る(題, 60) + (番の ? '\n🙋 けんじの番: ' + 切る(問い && 番の.length > 80 ? 問い : 番の, 80) : 次 ? '\n' + 次 : '');
    return { 文: 短, 番: 番の, たたむ: t.length > 110 || (t.match(/\n/g) || []).length > 2 };
  }

  // ---------- 宛先なしの時に、だれが答えるか（1人。2人を呼んでいたら2人とも）
  var 愛の名 = /愛[莉理]|あいり|アイリ/, セの名 = /セツナ|刹那|せつな(?!い|く|さ)/;
  function 振り分け(文, 番待ち) {
    var t = String(文 || ''), 引 = /^＞ ([^「\n]{1,6})「/.exec(t); if (引 && いる子.indexOf(引[1]) >= 0) return [引[1]]; // ↩ で返した相手
    t = t.replace(/^＞ [^\n]*\n/, '');
    if (/(?:2|２|二)人とも|ふたりとも|(?:2|２|二)人(?:は|に|で)|みんな(?:は|、|に)/.test(t)) return いる子.slice();
    var 愛 = 愛の名.test(t), セ = セの名.test(t), 呼 = /^\s*(?:(?:ねえ|ねぇ|ねー|おーい|あのさ)+[、,\s]*)?(愛[莉理]|あいり|アイリ|セツナ|刹那|せつな)(?:と(愛[莉理]|あいり|アイリ|セツナ|刹那|せつな))?(?:[、,。！!？?\s〜～ー]|は|って|$)/.exec(t);
    if (呼) return 呼[2] ? いる子.slice() : [セの名.test(呼[1]) ? 'セツナ' : '愛莉']; // 頭で名前を呼んだ
    if (番待ち) return ['愛莉']; // 愛莉が けんじの番 を待っている → その返事
    if (愛 !== セ) return [愛 ? '愛莉' : 'セツナ'];
    var パ = /パソコン|PC|机|頼み\s*\d|保管庫|書庫|ドライブ|GAS|GitHub|リポ|切り抜き|動かし|走らせ|入れて|起こし/i.test(t), 設 = /設計|見た目|デザイン|レイアウト|画面|並び|配置|どう思う|意見|相談|アイデア|案/.test(t);
    return [設 && !パ ? 'セツナ' : '愛莉'];
  }

  // ---------- 渡す前の話（この部屋の新しい8つ。手紙は見出しだけ、返事は300字まで）
  function 前の話(行々) {
    return 行々.filter(function (x) { return 部屋に出る(x) && x.だれ !== '知らせ' && (x.文 || x.荷) && x.状態 !== '待ち'; }).slice(-8).map(function (x) {
      return { だれ: x.だれ, 文: (二人の(x) ? (x.だれ === 'セツナ' ? '（愛莉への手紙）' : '（セツナへの返事）') + 見出し(x).文 : 切る(x.文, 300)) + (x.荷 && x.荷.length ? '\n📎 ' + x.荷.map(function (y) { return y.名前; }).join('・') : '') };
    });
  }
  // 愛莉が最後に出した けんじの番（そのあと けんじがこの部屋で何も言っていない時だけ）
  function 番待ち(行々) {
    for (var i = 行々.length - 1, 見た = 0; i >= 0 && 見た < 12; i--) { var x = 行々[i]; if (!部屋に出る(x) || x.だれ === '知らせ' || x.状態 === '待ち') continue; if (x.だれ === 'けんじ') return ''; 見た++; if (二人の(x) && x.だれ === '愛莉') { var b = 番(x.文); if (b) return b; } }
    return '';
  }

  // ---------- たたむ: 泡の字を見出しにして、下に「全文を見る」。押すと全文、もう一度でたたむ
  var 開いた = {};
  function たたむ(泡, 行) {
    if (!泡 || !泡.el) return; var 前 = 泡.el.querySelector('.sn-全文'); if (前) 前.remove();
    var 見 = 見出し(行), 文の = 泡.el.querySelector('.awa-文'); if (!見.たたむ || !文の) { 泡.el.removeAttribute('data-たたみ'); return; }
    var b = document.createElement('button'); b.type = 'button'; b.className = 'sn-全文';
    function 描く() { var 開 = !!開いた[行.id]; 泡.文を変える(開 ? 行.文 : 見.文, {}); 泡.el.setAttribute('data-たたみ', 開 ? '開' : '閉'); b.textContent = 開 ? '▴ たたむ' : '▾ 全文を見る'; b.setAttribute('aria-expanded', 開 ? 'true' : 'false'); }
    b.onclick = function (ev) {
      ev.stopPropagation(); 開いた[行.id] = !開いた[行.id]; 描く();
      if (!開いた[行.id]) { var 列 = 泡.el.parentNode; if (列 && 泡.el.getBoundingClientRect().top < 列.getBoundingClientRect().top) 列.scrollTop += 泡.el.getBoundingClientRect().top - 列.getBoundingClientRect().top - 8; } // 長い手紙の下で たたんだ時に、置いていかれない
    };
    描く(); 文の.parentNode.insertBefore(b, 文の.nextSibling);
  }
  function 顔(大きさ) { var e = document.createElement('span'); e.className = 'sn-顔'; いる子.forEach(function (n) { e.appendChild(道具.泡.顔の丸(n, { 大きさ: Math.round(大きさ * 0.68) })); }); e.style.setProperty('--組の大きさ', 大きさ + 'px'); return e; }

  道具.三人.預ける(Object.freeze({ 手紙か: 手紙か, 部屋に出る: 部屋に出る, 個別に出ない: 個別に出ない, 二人の: 二人の, 証し: 証し, 返しか: 返しか, 番: 番, 見出し: 見出し, 振り分け: 振り分け, 前の話: 前の話, 番待ち: 番待ち, たたむ: たたむ, 顔: 顔 }));
});
