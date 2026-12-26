// お出かけ 版2 2026-12-25 セツナ（けんじ「みんないつも宿にいるけど、たまに出かけるのはどうかな？帰ってきたらお土産を持ってくる！今進めてるタスクのアイデアとか、今日のニュース、面白い話、色々」「お土産を持ってる子は、吹き出しが常に出てる」）
//  ・だれが・いつ出かけて・いつ帰るかは、日付から計算で決まる（予定表）。どの端末で見ても同じで、門にも書かない。朝7時すぎ〜夜9時半まで・1日に多くて4人・いつも1人ずつ（宿に4人は残る）。夜はみんな宿にいる
//  ・中身は本物だけ。出かけた子の分を、その子が出かけたあとに 門の /_omiyage（yado-omiyage.js）が1つ取ってくる（1日 多くて4回・無料の枠）。同じ日の分は どの端末にも同じ物が来る。宿を開いていない日は取りに行かない
//    セツナのアイデアは、Duet のセツナが お知らせの口に置いた紙【お土産】から（下の 紙を読む）。紙が無い日は セツナは出かけない
//  ・見せるのは 宿の広間（扉・見送り・おかえり・持っている間の吹き出し）。ここは 合図「お出かけの様子」{子:{名:{外, 持つ, 時, 無い}}, 前:{名:1}} を出すだけ
//  ・受けとったお土産は 棚（門の共 'お出かけ/帳'）に残る。新しい順に60こまで。受けとらないまま その子が次に出かける時は、棚に「まだ見ていない」で入る（消えない）
//  ・出かけている子とのチャットは いつもどおり。止まるものは何もない
//  ・当たり: ときどき（当たりの割。はじめの1つは必ず）、話といっしょに 宿に飾れる小物を持って帰る。同じ物は2度来ない。だれが いつ見つけたかは 帳の 小 に残り、合図「お土産を飾る」で広間に出す。形は 塊/お土産の小物.js
//  ・版2（12-25 けんじ「ミストは副業系、ヒナタは世間の大きいニュース」「ヒナタは3つぐらいがいいかな」「ニュースを読んだみんなが一言」）: ヒナタは 束（ニュース3つ・それぞれに みんなの返す一言）。一言は門の AI が1回でまとめて書く。無い分・落ちた分は 人柄 の決まった言葉（つらい話には 静かな言葉だけ）
// お土産の種類を足す時: 下の 種々 に1行（絵・棚での名）と、門の yado-omiyage.js の 種々 に1つ、人柄 の 出かけ の 持つ に ひとこと。だれが持ってくるかは 担当 の1行
土台.塊を登録({ 名前: 'お出かけ', 版: 'v3', 道具: ['席', '画面', '口', '鍵', 'しまう', '部品', '知らせ', '掲示板', '人柄', '泡', '小窓', '小物'], 席: 'ページ', 聞く: ['お土産を受けとる', 'お土産が届いた'], 出す: ['お出かけの様子', 'お土産を飾る', '個別へ渡す', '暦に入った'] }, function (道具) {
  'use strict';
  var 要 = 道具.部品.要, 子たち = ['愛莉', 'ヒナタ', '奈央', 'ミスト', 'セツナ'];
  var 担当 = { 愛莉: '面白い話', ヒナタ: '大きいニュース', 奈央: '暮らしの小ネタ', ミスト: '副業', セツナ: 'アイデア' }; // だれが何を持ってくるか（替える時はここだけ）
  var 種々 = { 面白い話: { 絵: '🌊' }, 大きいニュース: { 絵: '📰' }, 副業: { 絵: '💼' }, ニュース: { 絵: '📰' }, 暮らしの小ネタ: { 絵: '🍵' }, 調べもの: { 絵: '🔍' }, アイデア: { 絵: '💡', 紙: true } }; // 紙: 門へは取りに行かず、届いた紙から
  var 枠々 = [[440, 25, 500, 25], [670, 20, 728, 14], [865, 45, 945, 40], [1022, 28, 1088, 24], [1165, 25, 1235, 35]]; // [出かける分, ゆれ, 帰る分, ゆれ]（朝・昼前・午後・夕方・夜）
  var 当たりの品 = ['星のランプ', '古い地図', '海の小瓶', '異国の茶器', 'ガラスの浮き玉', '羅針盤', '巻き貝', '小さな灯台', '砂時計', '木彫りのくじら'], 当たりの割 = .15; // 1日4人なので、2日に1つくらい
  var 分 = 60e3, 日の = 864e5, 棚の数 = 60, 帳の上 = 42000; // 門の共は1つ5万字まで。こえると黙って残らないので、その手前で古い方から軽くする

  // ---------- 予定表（日付から計算）
  function 二(n) { return ('0' + n).slice(-2); }
  function 日の字(t) { var d = new Date(t); return d.getFullYear() + '-' + 二(d.getMonth() + 1) + '-' + 二(d.getDate()); }
  function 日の初め(字) { var a = 字.split('-'); return new Date(+a[0], a[1] - 1, +a[2]).getTime(); }
  function くじ(字) { var h = 2166136261, i; for (i = 0; i < 字.length; i++) { h ^= 字.charCodeAt(i); h = Math.imul(h, 16777619); } return function () { h += 0x6D2B79F5; var t = Math.imul(h ^ h >>> 15, 1 | h); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  var 特別 = { '2026-12-25': [['ヒナタ', 1250, 1265], ['ミスト', 1270, 1285]] }; // 新しいお土産に替わった日だけ、夜にもう1回ずつ [だれ, 出かける分, 帰る分]
  var 表の覚え = {};
  function 予定表(日) { // → [{だれ, 種, 出, 帰, id}]（出かける順）
    if (表の覚え[日]) return 表の覚え[日]; var r = くじ('お出かけ' + 日), 初 = 日の初め(日), n = Math.round(初 / 日の), L = 子たち.slice(), i;
    for (i = L.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), x = L[i]; L[i] = L[j]; L[j] = x; }
    var 休 = 子たち[n % 子たち.length]; // 毎日ひとりは 1日宿にいる
    return 表の覚え[日] = L.map(function (名, k) { var w = 枠々[k]; return { だれ: 名, 種: 担当[名], 出: 初 + Math.round(w[0] + r() * w[1]) * 分, 帰: 初 + Math.round(w[2] + r() * w[3]) * 分, id: 日 + '/' + 名, 日: 日 }; }).filter(function (x) { return x.だれ !== 休; }).concat((特別[日] || []).map(function (y) { return { だれ: y[0], 種: 担当[y[0]], 出: 初 + y[1] * 分, 帰: 初 + y[2] * 分, id: 日 + '/' + y[0] + '/2', 日: 日 }; }));
  }
  function 旅々(今) { return 予定表(日の字(今 - 日の)).concat(予定表(日の字(今))); }

  // ---------- 帳 { 品: [{id, 日, だれ, 種, 題, 言:[…], 元:{名, 先}, 肉?, 時, 受}], 紙: [{id, だれ, 種, 題, 言, 元, 渡}] }  受 = 受けとった時（0 = 棚にあるが まだ見ていない）
  //        小: [{名, だれ, 日, 時, 飾}]  当たりで見つけた小物。時 = さいごに 飾る・しまう を押した時（新しい方が勝つ）
  function 形(x) { x = x && typeof x === 'object' ? x : {}; function 列(a) { return (Array.isArray(a) ? a : []).filter(function (y) { return y && y.id && y.題; }); } return { 品: 列(x.品), 紙: 列(x.紙), 済: Array.isArray(x.済) ? x.済 : [], 小: (Array.isArray(x.小) ? x.小 : []).filter(function (y) { return y && 当たりの品.indexOf(y.名) >= 0; }) }; }
  // 棚の古い束は みんなの一言をはずす。それでも大きければ 古い品から外す
  function 軽くする(o) {
    var 束の = 0; o.品 = o.品.map(function (x) { if (!x.束 || ++束の <= 7) return x; var y = Object.assign({}, x); y.束 = x.束.map(function (z) { return { 題: z.題, 元: z.元, 重: z.重, 古: 1 }; }); return y; });
    while (o.品.length > 8 && JSON.stringify(o).length > 帳の上) o.品.pop(); return o;
  }
  function 合わせる(a, b) {
    a = 形(a); b = 形(b); var 小 = {}; a.小.concat(b.小).forEach(function (x) { var y = 小[x.名]; if (!y) 小[x.名] = x; else { var 新 = (+x.時 || 0) > (+y.時 || 0) ? x : y, 古 = x.日 < y.日 ? x : y; 小[x.名] = { 名: x.名, だれ: 古.だれ, 日: 古.日, 時: 新.時, 飾: 新.飾 }; } });
    var 表 = {}, 済 = a.済.concat(b.済).filter(function (k, i, L) { return L.indexOf(k) === i; }).slice(-80), 紙 = {};
    a.品.concat(b.品).forEach(function (x) { var y = 表[x.id]; if (!y || (+x.受 || 0) > (+y.受 || 0)) 表[x.id] = x; });
    a.紙.concat(b.紙).forEach(function (x) { if (済.indexOf(x.id) < 0) 紙[x.id] = x; });
    return 軽くする({ 品: Object.keys(表).map(function (k) { return 表[k]; }).sort(function (x, y) { return y.時 - x.時; }).slice(0, 棚の数), 紙: Object.keys(紙).sort().map(function (k) { return 紙[k]; }).slice(-30), 済: 済, 小: Object.keys(小).map(function (k) { return 小[k]; }).sort(function (x, y) { return x.日 < y.日 ? -1 : x.日 > y.日 ? 1 : x.名 < y.名 ? -1 : 1; }) });
  }
  var 帳 = 形(道具.しまう.そろえて読む('帳', null));
  function しまう帳(新) { if (JSON.stringify(新) === JSON.stringify(帳)) return; 帳 = 新; 道具.しまう.そろえて書く('帳', 帳); 飾りを言う(); }
  道具.しまう.そろったら(function (鍵々) { if (鍵々.indexOf('帳') < 0) return; var 来 = 形(道具.しまう.そろえて読む('帳', null)), 新 = 合わせる(来, 帳); if (JSON.stringify(新) !== JSON.stringify(来)) 道具.しまう.そろえて書く('帳', 新); 帳 = 新; 飾りを言う(); 見回る(); if (見えている) 描く(); });
  var 言った飾り = '';
  function 飾りを言う() { var L = 帳.小.filter(function (x) { return x.飾; }).map(function (x) { return x.名; }), 印 = L.join(); if (印 === 言った飾り) return; 言った飾り = 印; 道具.掲示板.出す(道具.合図.お土産を飾る, { 品: L }); }
  function 棚の品(id) { return 帳.品.filter(function (x) { return x.id === id; })[0]; }

  // ---------- 紙【お土産】（Duet のセツナの番・ほかの係が お知らせの口に置く。1通に いくつでも。だれかが次のお出かけで1つずつ持って帰る）
  //   だれ: セツナ ／ 種: アイデア ／ 題: … ／ 言: ひとこと（2つまで） ／ 元: 名前｜https://… ／ やること: 押したら やることに入る題
  function 紙を読む(荷) {
    var 出 = [], 今 = null; String(荷.文 || '').replace(/^【お土産】\s*/, '').split('\n').forEach(function (l) {
      var m = /^\s*(だれ|種|題|言|元|やること)\s*[:：]\s*(.+?)\s*$/.exec(l); if (!m) return; var v = m[2];
      if (m[1] === 'だれ') { 今 = 子たち.indexOf(v) >= 0 ? { id: 荷.id + '-' + 出.length, だれ: v, 種: 担当[v], 題: '', 言: [] } : null; if (今) 出.push(今); return; } if (!今) return;
      if (m[1] === '種') { if (種々[v]) 今.種 = v; } else if (m[1] === '題') 今.題 = v.slice(0, 80); else if (m[1] === '言') { if (今.言.length < 2) 今.言.push(v.slice(0, 140)); } else if (m[1] === 'やること') 今.渡 = v.slice(0, 80);
      else { var u = /^([^｜|]+)[｜|]\s*(https:\/\/\S+)$/.exec(v); if (u) 今.元 = { 名: u[1].trim().slice(0, 40), 先: u[2].slice(0, 400) }; }
    });
    return 出.filter(function (x) { return x.題; }).slice(0, 10);
  }
  道具.掲示板.聞く(道具.合図.お土産が届いた, function (d) { var 新 = { 品: [], 紙: [], 済: [] }; (d && Array.isArray(d.品) ? d.品 : []).forEach(function (x) { 新.紙 = 新.紙.concat(紙を読む(x)); }); if (新.紙.length) { しまう帳(合わせる(帳, 新)); 見回る(); } });
  function 紙を選ぶ(旅) { return 帳.紙.filter(function (x) { return x.だれ === 旅.だれ; })[0] || null; } // いちばん古い紙から

  // ---------- 取ってくる。この端末の覚え 取った = {旅の id: 品 か {無: 1}}
  var 取った = 道具.しまう.読む('取った', {}) || {}, 頼み中 = false, 次に頼む = 0;
  function 覚える(id, x) { 取った[id] = x; var 今 = Date.now(), y = {}; Object.keys(取った).forEach(function (k) { if (今 - 日の初め(k.split('/')[0]) < 3 * 日の) y[k] = 取った[k]; }); 取った = y; 道具.しまう.書く('取った', 取った); }
  function 紙の旅か(旅) { return !!(種々[旅.種] || {}).紙; }
  function 中身(旅) { var x = 棚の品(旅.id) || 取った[旅.id]; if (x && !x.無) return x; var 紙 = 紙を選ぶ(旅); return 紙 && (紙の旅か(旅) || !x || x.無) ? Object.assign({}, 紙, { 紙: 紙.id }) : x && x.無 ? null : undefined; } // undefined = まだ分からない
  function 取りに行く(旅々) {
    var 今 = Date.now(), L = 旅々.filter(function (t) { return !紙の旅か(t) && 今 >= t.出 + 分 && !棚の品(t.id) && !取った[t.id]; }); if (!L.length || 頼み中 || 今 < 次に頼む || document.hidden) return;
    if (道具.鍵.見本か()) { L.forEach(function (t) { 覚える(t.id, 見本の品(t)); }); return 見回る(); }
    var 日 = L[L.length - 1].日, M = L.filter(function (t) { return t.日 === 日; }), 残 = L.length - M.length; 頼み中 = true; 次に頼む = 今 + 100e3;
    道具.口.お土産({ 日: 日, だれ: M.map(function (t) { return { 名: t.だれ, 種: t.種 }; }) }).then(function (r) {
      頼み中 = false; var y = r && r.品 || {}, だめ = r && r.わけ && typeof r.わけ === 'object' ? r.わけ : {}; M.forEach(function (t) { if (y[t.だれ] && y[t.だれ].題) 覚える(t.id, y[t.だれ]); else if (だめ[t.だれ]) 覚える(t.id, { 無: 1 }); });
      if (残) 次に頼む = Date.now() + 1000; 見回る();
    }, function (e) { 頼み中 = false; 次に頼む = Date.now() + (/門がない/.test(String(e && e.message)) ? 日の : 5 * 分); 見回る(); });
  }
  function 見本の品(t) { return { 種: t.種, 題: '（見本）' + t.種 + 'の題がここに出るよ', 言: ['見本の宿だから、本物の話はまだ入っていないよ'], 元: { 名: 'example.com', 先: 'https://example.com/' } }; }

  // ---------- いまの様子
  var 遅れの限 = 25 * 分, 早帰り = {}, 開いた時 = Date.now(), 前の留守 = 道具.しまう.読む('留守', null), 出した = '', 初め = true;
  // 1つの旅が いまどこか: '前'・'外'・'帰'
  function 所(t, 今) {
    if (今 < t.出 || 行かない(t)) return '前'; var 帰 = 早帰り[t.id] || t.帰, 物 = 中身(t);
    if (今 < 帰) return '外'; if (物 === undefined && 今 < 帰 + 遅れの限) return '外'; return '帰'; // まだ見つからない時は 少しだけ帰りがおそくなる
  }
  function 行かない(t) { return 紙の旅か(t) && !棚の品(t.id) && !取った[t.id] && !紙を選ぶ(t); }
  function 持っているか(t) { var x = 棚の品(t.id); return !x; }
  // この旅が当たりか（当たりなら 小物の名）。旅の id から決まるので どの端末でも同じ。まだ1つも無い時は、いま待っている子のうち いちばん先に帰った子が当たり
  function 当たり(t, L) {
    var 残 = 当たりの品.filter(function (n) { return !帳.小.some(function (x) { return x.名 === n; }); }), 今 = Date.now(); if (!残.length || t.日 < '2026-12-25') return '';
    var 初 = !帳.小.length && (L || 旅々(今)).filter(function (x) { return 所(x, 今) === '帰' && !棚の品(x.id) && 中身(x); })[0]; return くじ('当たり' + t.id)() < 当たりの割 || 初 && 初.id === t.id ? 残[帳.小.length ? Math.floor(くじ('品' + t.id)() * 残.length) : 0] : '';
  }
  function 小を足す(x) { return x.小 && !帳.小.some(function (y) { return y.名 === x.小; }) ? [{ 名: x.小, だれ: x.だれ, 日: x.日, 時: Date.now(), 飾: 1 }] : []; }
  function 見回る() {
    var 今 = Date.now(), L = 旅々(今), 子 = {}, 留守 = {};
    // 紙の子が帰った時: その紙を この旅の品にする（次の紙は 次の旅で）
    L.forEach(function (t) { if (今 >= t.出 && !棚の品(t.id) && (!取った[t.id] || 取った[t.id].無)) { var 紙 = 紙を選ぶ(t); if (紙 && (紙の旅か(t) || 取った[t.id])) 覚える(t.id, Object.assign({}, 紙, { 紙: 紙.id })); } });
    取りに行く(L);
    // 開いてすぐ（2分のうち）に もうすぐ帰る子がいれば、ちょうど帰ってくる所を見せる
    if (今 - 開いた時 < 2 * 分) L.forEach(function (t) { if (今 >= t.出 + 10 * 分 && 今 < t.帰 && t.帰 - 今 < 12 * 分 && 中身(t) && !早帰り[t.id]) 早帰り[t.id] = Math.max(今, 開いた時 + 9000); });
    var しまう物 = [];
    子たち.forEach(function (名) {
      var 旅 = L.filter(function (t) { return t.だれ === 名 && 所(t, 今) !== '前'; }), 後 = 旅[旅.length - 1], w = 子[名] = { 外: false, 持つ: '', 時: 0 };
      旅.slice(0, -1).forEach(function (t) { var x = 中身(t); if (x && !棚の品(t.id)) { var 控 = 品にする(t, x, 0), 小 = 当たり(t, L); if (小) 控.小 = 小; しまう物.push(控); } }); // 前のお土産を受けとらないまま、また出かけた
      if (!後) return; if (所(後, 今) === '外') { w.外 = true; 留守[名] = 1; w.時 = 後.出; return; }
      w.時 = 早帰り[後.id] || 後.帰; var x = 中身(後); if (!x) { w.無い = true; return; } if (持っているか(後)) { w.持つ = 道具.人柄.お出かけ(名, '持つ', 当たり(後, L) ? '当たり' : x.種); w.id = 後.id; }
    });
    if (しまう物.length) しまう帳(合わせる(帳, { 品: しまう物, 紙: [], 済: しまう物.map(function (x) { return x.紙; }).filter(Boolean) }));
    var 印 = JSON.stringify(子); if (印 !== 出した) { 出した = 印; 道具.掲示板.出す(道具.合図.お出かけの様子, { 子: 子, 前: 初め ? 前の留守 || いない前(L) : null }); 初め = false; if (見えている) 描く(); }
    if (!document.hidden) 道具.しまう.書く('留守', 留守);
  }
  // はじめて開いた端末: いちばん新しく帰った子だけ、帰ってくる所から見せる
  function いない前(L) { var 今 = Date.now(), t = L.filter(function (x) { return 所(x, 今) === '帰' && 今 - x.帰 < 6 * 60 * 分 && 中身(x); }).pop(), o = {}; if (t) o[t.だれ] = 1; return o; }
  function 品にする(t, x, 受) { var y = { id: t.id, 日: t.日, だれ: t.だれ, 種: x.種 || t.種, 題: x.題, 言: x.言 || [], 時: t.帰, 受: 受 }; ['元', '肉', '渡', '紙', '束'].forEach(function (k) { if (x[k]) y[k] = x[k]; }); return y; }

  // ---------- 受けとる
  function 受けとる(名) {
    var 今 = Date.now(), t = 旅々(今).filter(function (x) { return x.だれ === 名 && 所(x, 今) === '帰' && !棚の品(x.id) && 中身(x); }).pop();
    if (t) { var y = 品にする(t, 中身(t), 今), 小 = 当たり(t); if (小) y.小 = 小; しまう帳(合わせる(帳, { 品: [y], 紙: [], 済: y.紙 ? [y.紙] : [], 小: 小を足す(y) })); 開く品 = y.id; 今の新 = y.id; 見回る(); }
    道具.画面.ページを見せる('お出かけ'); 描く();
  }
  道具.掲示板.聞く(道具.合図.お土産を受けとる, function (d) { 受けとる(String(d && d.だれ || '')); });

  // ---------- 画面: 上に 開いたお土産、下に だれが出かけているか と 棚
  var 見えている = false, 開く品 = '', 今の新 = '';
  var 箱 = 道具.席.ページ({ 名前: 'お出かけ', 見出し: 'お土産の棚', 絵: '🚪', 見えた: function () { 見えている = true; 描く(); }, 隠れた: function () { 見えている = false; 開く品 = ''; 今の新 = ''; } });
  var 中 = 道具.部品.中(箱); 中.classList.add('od-中');
  function 時刻(t) { var d = new Date(t); return d.getHours() + ':' + 二(d.getMinutes()); }
  function 日にち(t) { var d = new Date(t), 今 = 日の字(Date.now()); return 日の字(t) === 今 ? '今日' : 日の字(t) === 日の字(Date.now() - 日の) ? 'きのう' : (d.getMonth() + 1) + '月' + d.getDate() + '日'; }
  function 外で開く(先) { if (!道具.小窓.外で開く(先)) 道具.知らせ.出す('新しいタブが開けなかったよ。もう一度押してみてね'); }
  function 描く() {
    if (!見えている) return; 中.textContent = ''; var x = 開く品 && 棚の品(開く品); if (x) 品を描く(x); else { 開く品 = ''; 様子を描く(); }
    棚を描く(x);
  }
  // ニュースの束: 1つずつ 題・ひとこと・みんなの一言・元の記事
  function 選ぶ言葉(名, z) { var L = 道具.人柄.お出かけ(名, '返す', z.重 ? '重い' : '軽い') || []; return L[Math.floor(くじ(名 + z.題)() * L.length)] || ''; }
  function 束を描く(x, c) {
    x.束.forEach(function (z, i) {
      var k = 要('div', 'od-紙 od-束', c); 要('span', 'od-種', k, '📰 ' + (i + 1) + 'つ目　もと: ' + z.元.名); 要('h3', 'od-題', k, z.題);
      if (!z.古) { var L = 要('ul', 'od-返', k); [x.だれ].concat(子たち.filter(function (n) { return n !== x.だれ; })).forEach(function (名) { var t = 名 === x.だれ ? z.言 || 選ぶ言葉(名, z) : z.返 && z.返[名] || 選ぶ言葉(名, z); if (!t) return; var r = 要('li', 'od-返の行', L); if (名 === x.だれ) r.setAttribute('data-主', ''); r.appendChild(道具.泡.顔の丸(名, { 大きさ: 30 })); var b = 要('div', 'od-返の言', r); 要('b', 'od-返の名', b, 名); 要('span', '', b, t); }); }
      var 帯 = 要('div', 'od-帯', k); 道具.部品.ボタン(帯, { 絵: '🔗', 字: 'つづきを読む', 押す: function () { 外で開く(z.元.先); } });
      道具.部品.ボタン(帯, { 絵: '💬', 字: x.だれ + 'と話す', 押す: function () { 道具.掲示板.出す(道具.合図.個別へ渡す, { 子: x.だれ, 文: 'ニュースの「' + z.題 + '」（' + z.元.先 + '）の話なんだけど、' }); } });
    });
  }
  function 品を描く(x) {
    var c = 要('article', 'od-品', 中), 頭 = 要('div', 'od-品の頭', c); 頭.appendChild(道具.泡.顔の丸(x.だれ, { 大きさ: 52 }));
    var 右 = 要('div', 'od-品の言', 頭); 要('b', 'od-だれ', 右, x.だれ + 'のお土産'); (x.言.length ? x.言 : [道具.人柄.お出かけ(x.だれ, '持つ', x.種)]).forEach(function (t) { 要('p', 'od-ひとこと', 右, t); });
    var 持 = x.小 && 帳.小.filter(function (y) { return y.名 === x.小; })[0]; if (持) 小物を描く(持, c, true);
    if (x.束) return 束を描く(x, c);
    var 紙 = 要('div', 'od-紙', c); 要('span', 'od-種', 紙, (種々[x.種] || { 絵: '🎁' }).絵 + ' ' + x.種 + '　' + 日にち(x.時)); 要('h3', 'od-題', 紙, x.題); if (x.元) 要('p', 'od-元', 紙, 'もと: ' + x.元.名);
    if (x.肉) { var 肉 = 要('div', 'od-紙 od-肉', c); 要('span', 'od-種', 肉, '🍖 なぜかついてきた肉の話'); 要('h3', 'od-題', 肉, x.肉.名); 要('p', 'od-元', 肉, x.肉.文); var a = 要('button', 'od-つづき', 肉, 'もと: ' + x.肉.元 + ' ›'); a.type = 'button'; a.onclick = function () { 外で開く(x.肉.先); }; }
    var 帯 = 要('div', 'od-帯', c); if (x.元) 道具.部品.ボタン(帯, { 絵: '🔗', 字: 'つづきを読む', 押す: function () { 外で開く(x.元.先); } });
    道具.部品.ボタン(帯, { 絵: '💬', 字: x.だれ + 'と話す', 押す: function () { 道具.掲示板.出す(道具.合図.個別へ渡す, { 子: x.だれ, 文: 'お土産の「' + x.題 + '」' + (x.元 ? '（' + x.元.先 + '）' : '') + 'の話なんだけど、' }); } });
    if (x.渡) { var b = 道具.部品.ボタン(帯, { 絵: '✅', 字: x.渡した ? 'やることに入れたよ' : 'やることに入れる', 押す: function () { if (x.渡した || b.disabled) return; b.disabled = true; 道具.口.呼ぶ(道具.道.やることを足す, { 題: x.渡, 期日: '' }, { ms: 30000 }).then(function (r) { if (!r || r.済 === false) throw new Error('入らなかった'); 道具.掲示板.出す(道具.合図.暦に入った, { 品: [{ 種: 'やること', 題: x.渡, 日: '', id: r.id || '' }] }); x.渡した = 1; 道具.しまう.そろえて書く('帳', 帳); 道具.知らせ.出す('✅ やることに「' + x.渡 + '」を入れたよ'); 描く(); }, function (e) { b.disabled = false; 道具.知らせ.出す('入れられなかったよ（' + String(e && e.message || e).slice(0, 60) + '）'); }); } }); if (x.渡した) b.disabled = true; }
  }
  // 当たりの小物: 宿の立体の絵と、飾る／しまう
  function 題は(名) { var a = 道具.小物.種類().filter(function (y) { return y.名 === 名; })[0]; return a ? a.題 : 名; }
  function 小物を描く(y, 親, 大きく) {
    var c = 要('div', 'od-小', 親), 棚 = 要('div', 'od-小の絵', c); if (大きく) c.setAttribute('data-大', ''); if (道具.小物.使える()) 棚.appendChild(道具.小物.絵(y.名, 大きく ? 190 : 96)); else 棚.remove();
    if (大きく) 要('span', 'od-種', c, '✨ 当たり！ 宿に飾れる小物つき'); 要('b', 'od-小の名', c, 題は(y.名)); var d = 日の初め(y.日), e = new Date(d); 要('span', 'od-小の時', c, (e.getMonth() + 1) + '月' + e.getDate() + '日に ' + y.だれ + 'が見つけた');
    道具.部品.ボタン(c, { 字: y.飾 ? 'しまう' : '宿に飾る', 押す: function () { しまう帳(合わせる(帳, { 品: [], 紙: [], 済: [], 小: [Object.assign({}, y, { 飾: y.飾 ? 0 : 1, 時: Date.now() })] })); 道具.知らせ.出す(y.飾 ? '📦 ' + 題は(y.名) + 'をしまったよ' : '🏠 ' + 題は(y.名) + 'を飾ったよ'); 描く(); } });
  }
  function 様子を描く() {
    var 今 = Date.now(), L = 旅々(今), 外 = L.filter(function (t) { return 所(t, 今) === '外'; }), c = 要('div', 'od-様子', 中);
    if (!外.length) { 要('p', 'od-今', c, 'いまは みんな宿にいるよ'); return; }
    外.forEach(function (t) { var r = 要('div', 'od-外', c); r.appendChild(道具.泡.顔の丸(t.だれ, { 大きさ: 40 })); 要('p', 'od-今', r, t.だれ + 'は ' + 時刻(t.出) + ' からお出かけ中。' + (今 < t.帰 ? 時刻(t.帰) + ' ごろ帰ってくるよ' : 'もうすぐ帰ってくるよ')); });
  }
  function 棚を描く(開) {
    var 今 = Date.now(), 待 = 旅々(今).filter(function (t) { return 所(t, 今) === '帰' && !棚の品(t.id) && 中身(t); });
    if (待.length) { 道具.部品.見出し(中, '渡したくて待ってる子'); var w = 道具.部品.一覧(中); 待.forEach(function (t) { var b = 要('button', 'od-行', w); b.type = 'button'; b.setAttribute('data-待', ''); b.appendChild(道具.泡.顔の丸(t.だれ, { 大きさ: 34 })); 要('span', 'od-行の題', b, 道具.人柄.お出かけ(t.だれ, '持つ', 中身(t).種 || t.種)); 要('span', 'od-行の時', b, '受けとる'); b.onclick = function () { 受けとる(t.だれ); 上へ(); }; }); }
    var 並 = 帳.小.filter(function (y) { return !開 || 開.小 !== y.名; }); if (並.length) { 道具.部品.見出し(中, '見つけた飾り（' + 帳.小.length + '／' + 当たりの品.length + '）'); var g = 要('div', 'od-小の棚', 中); 並.forEach(function (y) { 小物を描く(y, g); }); 要('p', 'od-元', 中, '置く場所は ⚙ 設定の「広間」→ 🪑 家具を動かす で変えられるよ'); }
    道具.部品.見出し(中, 'お土産の棚'); if (!帳.品.length) { 道具.部品.空(中, 'まだ何もないよ。だれかが帰ってきたら、吹き出しを押して受けとってね'); return; }
    var l = 道具.部品.一覧(中); 帳.品.forEach(function (x) {
      var b = 要('button', 'od-行', l); b.type = 'button'; if (開 && 開.id === x.id) b.setAttribute('aria-current', 'true'); if (!x.受) b.setAttribute('data-新', '');
      b.appendChild(道具.泡.顔の丸(x.だれ, { 大きさ: 34 })); 要('span', 'od-行の題', b, (種々[x.種] || { 絵: '🎁' }).絵 + ' ' + (x.束 && x.束.length > 1 ? 'ニュース' + x.束.length + 'つ: ' : '') + x.題); 要('span', 'od-行の時', b, x.受 ? 日にち(x.時) : 'まだ見てない');
      b.onclick = function () { if (!x.受) { しまう帳(合わせる(帳, { 品: [Object.assign({}, x, { 受: Date.now() })], 紙: [], 済: [], 小: 小を足す(x) })); } 開く品 = x.id; 描く(); 上へ(); };
    });
  }
  function 上へ() { var e = 中; while (e && e !== document.body) { if (e.scrollTop) e.scrollTop = 0; e = e.parentElement; } }

  // 試しのブラウザ（自動で動かす物）では、時刻しだいで だれかが留守になり ほかの試しの結果が変わるので、window.__お出かけ を立てた時だけ出かける
  if (navigator.webdriver && !window.__お出かけ) return;
  setInterval(function () { if (!document.hidden) 見回る(); }, 20000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) { if (Date.now() - 開いた時 > 5 * 分) 開いた時 = Date.now(); 見回る(); } });
  setTimeout(function () { 飾りを言う(); 見回る(); }, 1200);
});
