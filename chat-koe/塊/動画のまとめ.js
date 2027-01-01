// 動画のまとめ（版1）2027-01-01（頼まれた事: 頼んだ事が、手で押さなくても画面に入る。1文にいくつあっても全部）
//  使い方: var ま = window.動画のまとめ(借); ま.当てる(文, 直し) → する関数（→ { 字, 前 }）｜ null（今までの読み方へ） ／ ま.曲々() → Promise<[{ 名, 棚, 物 }]|null> ／ ま.書庫の曲を(曲, 札id, だけ, 束)
//  ・読むのは 塊/動画の頼み.js（機械だけ）。ここは 新しい紙を積み上げて、最後に1回だけ 置く（↩ は1回）。後から届く物（書庫の曲・残りの読み分け）も 同じ1歩に入れる（束 = { 前, 後 }）
//  ・曲は書庫にある物だけ。無ければ「合う曲が無い」と言う（作らない・外から取らない）
window.動画のまとめ = function (借) {
  'use strict';
  var 芯 = window.動画の芯, 頼 = window.動画の頼み, 形々 = { 縦: [720, 1280], 横: [1280, 720], 四角: [720, 720] }, 持ち = null, 持ち時 = 0;
  var 順 = ['動かす', '入れかえる', 'つなぐ', '切る', '速さ', '形', 'すき間', '秒だけ', '長さ', '字', '音の大', 'ここだけ', '音楽'];
  function 秒名(n) { return Math.round(n * 10) / 10 + '秒'; }
  function 長(h) { return (h.終 - h.始) / (h.速さ || 1); }
  function 番の(k, id) { return k.本.findIndex(function (h) { return h.id === id; }); }
  function 枠(k, id) { return 芯.並び(k).filter(function (p) { return p.id === id; })[0]; }
  // この動画を どこまで伸ばせるか（元の長さまで。同じ動画を切った片割れとは 重ねない）
  function 伸び代(k, h) {
    var 右 = 借.素長(h.素) || h.終, 左 = 0; k.本.forEach(function (x) { if (x === h || x.素 !== h.素) return; if (x.始 >= h.終 - 0.03) 右 = Math.min(右, x.始); if (x.終 <= h.始 + 0.03) 左 = Math.max(左, x.終); });
    右 = Math.max(右, h.終); 左 = Math.min(左, h.始); return { 右: 右, 左: 左, 秒: (右 - h.終 + h.始 - 左) / h.速さ };
  }
  function 一本を(k, id, d) { // d = 出来上がりの秒。足りない時は できる所まで
    var h = 芯.探す(k, id).物; if (d < 0) return 借.本を変える(k, id, { 終: h.始 + Math.max(Math.min(0.3, 長(h)), 長(h) + d) * h.速さ });
    var g = 伸び代(k, h), 足 = Math.min(d, g.秒) * h.速さ, 終 = Math.min(g.右, h.終 + 足); return 足 > 0 ? 借.本を変える(k, id, { 始: Math.max(g.左, h.始 - (足 - (終 - h.終))), 終: 終 }) : k;
  }
  function 全体を(k, n) {
    for (var 回 = 0; 回 < 8; 回++) {
      var 差 = n - 芯.長さ(k); if (Math.abs(差) < 0.01) break; var 代々 = k.本.map(function (h) { return { id: h.id, 代: 差 < 0 ? Math.max(0, 長(h) - 0.3) : 伸び代(k, h).秒, 重: 差 < 0 ? 長(h) : 0 }; }).filter(function (x) { return x.代 > 0.005; });
      var 計 = 代々.reduce(function (a, x) { return a + (差 < 0 ? x.重 : x.代); }, 0); if (!計) break; 代々.forEach(function (x) { k = 一本を(k, x.id, Math.sign(差) * Math.min(x.代, Math.abs(差) * (差 < 0 ? x.重 : x.代) / 計)); });
    } return k;
  }
  // まとめて当てるか。前からの道がある言葉（字だけ・短く・速く・音の大きさ）は 1つだけなら そちらへ
  function 引き受ける(読, 直) { // 直 = 「〇〇に変えて」の 字の直しにも当たる文
    var x = 読.事[0]; if (!x || 読.雑 || 直 && 読.事.length < 2) return false; if (読.事.length > 1 || 読.残.length) return true;
    return !(x.名 === '字' && !x.所 || x.名 === '秒だけ' || x.名 === '音の大' && !x.的 || x.名 === '速さ' && typeof x.値 !== 'number' || x.名 === '切る' && x.値 === 'ここ' && !x.的);
  }
  function 当てる(文, 直) { if (String(文).length > 300 || /\n/.test(文)) return null; var 読 = 頼.読む(文); return 引き受ける(読, 直) ? function () { return する(読); } : null; }

  function する(読) {
    var 元 = 借.紙(), k = 元, 入 = [], だめ = [], 曲 = null, 選 = 借.選んだ札(), 今 = 選 || 借.今の札(), 本数 = 元.本.length; if (!本数) return { 字: '先に動画をえらんでね' };
    var 事々 = 読.事.map(function (x, i) { var 的 = null; if (x.的 === '全') 的 = 元.本.map(function (h) { return h.id; }); else if (x.的) { var h = 元.本[x.的 < 0 ? 本数 - 1 : x.的 - 1]; if (!h) { だめ.push(x.的 + '本目の動画は無いよ（いま' + 本数 + '本）'); return null; } 的 = [h.id]; } return { x: x, 的: 的, i: i }; }).filter(Boolean);
    var 名は = {}; 元.本.forEach(function (h, i) { 名は[h.id] = (i + 1) + '本目'; }); function 誰(的) { return !的 || 的.length > 1 ? '' : 名は[的[0]]; } function 番id(n) { var h = 元.本[n < 0 ? 本数 - 1 : n - 1]; if (!h) だめ.push(n + '本目の動画は無いよ（いま' + 本数 + '本）'); return h ? h.id : ''; }
    var 当 = {
      動かす: function (x, 的) { var id = 的[0], へ = x.値 < 0 ? 本数 - 1 : Math.min(本数, x.値) - 1; if (番の(k, id) === へ) return だめ.push(誰(的) + 'は もうそこにあるよ'); k = 芯.動かす(k, id, へ); 入.push(誰(的) + 'を' + (へ + 1) + '番目'); },
      入れかえる: function (x) { var a = 番id(x.値[0]), b = 番id(x.値[1]); if (!a || !b || a === b) return; var i = 番の(k, a), j = 番の(k, b), 前 = i < j ? a : b, 後 = i < j ? b : a, 小 = Math.min(i, j), 大 = Math.max(i, j); k = 芯.動かす(k, 前, 大); k = 芯.動かす(k, 後, 小); 入.push(名は[前] + 'と' + 名は[後] + 'の入れかえ'); },
      つなぐ: function (x) { var n; if (x.値) { var a = 番id(x.値[0]), b = 番id(x.値[1]); if (!a || !b) return; n = Math.min(番の(k, a), 番の(k, b)); if (Math.abs(番の(k, a) - 番の(k, b)) !== 1) return だめ.push('つなげるのは となりどうしだけだよ'); } else { n = 番の(k, 今); if (!芯.つなげる(k, n) && 芯.つなげる(k, n - 1)) n--; } if (!芯.つなげる(k, n)) return だめ.push('ちがう動画（続いていない所）だから、つなげないよ'); k = 芯.つなぐ(k, n); 入.push('切った所をつなぐ'); },
      切る: function (x, 的) { var id = 的 ? 的[0] : x.値 === '半分' ? 今 : 選, p = id && 枠(k, id), t = x.値 === 'ここ' ? 借.秒() : x.値 === '半分' ? (p.始 + p.終) / 2 : (p ? p.始 : 0) + x.値, n = p && x.値 !== 'ここ' && t >= p.終 ? k : 芯.切り分ける(k, t); if (n.本.length === k.本.length) return だめ.push('その所では切れないよ（端すぎるか、動画より後ろ）'); k = n; 入.push((p ? 名は[id] + 'の' : '') + (x.値 === '半分' ? 'まん中' : x.値 === 'ここ' ? 'ここ' : 秒名(x.値) + 'の所') + 'で切る'); },
      速さ: function (x, 的) { var 々 = 的 || (選 ? [選] : k.本.map(function (h) { return h.id; })), 名 = ''; 々.forEach(function (id) { var h = 芯.探す(k, id); if (!h) return; var v = typeof x.値 === 'number' ? Math.max(0.25, Math.min(4, x.値)) : 借.速さの隣(h.物.速さ, x.値 === '＋' ? 1 : -1); 名 = v === 1 ? 'ふつうの速さ' : v + '倍の速さ'; k = 借.本を変える(k, id, { 速さ: v }); }); 入.push((々.length > 1 || 本数 === 1 ? '' : 名は[々[0]] + 'は') + 名); },
      形: function (x) { k = Object.assign({}, k, { 幅: 形々[x.値][0], 高: 形々[x.値][1] }); 入.push(x.値 + 'の画面'); },
      すき間: function (x, 的) { (的 || k.本.map(function (h) { return h.id; })).forEach(function (id) { if (芯.探す(k, id)) k = 芯.替える(k, id, { 合わせ: x.値 }); }); 入.push(誰(的) + (x.値 === 'うめる' ? 'すき間をうめる' : '全部見せる')); },
      秒だけ: function (x, 的) { var id = (的 || [今])[0], 前 = 長(芯.探す(k, id).物); k = 一本を(k, id, x.値); var 後 = 長(芯.探す(k, id).物); if (Math.abs(後 - 前) < 0.01) return だめ.push(x.値 < 0 ? 'これより短くはできないよ' : 'もう元の動画の長さいっぱいだよ'); 入.push(名は[id] + 'を' + 秒名(後)); },
      長さ: function (x, 的) {
        var 々 = 的 || (!x.全体 && 選 && 読.事.length === 1 ? [選] : null); if (々) { 々.forEach(function (id) { if (芯.探す(k, id)) k = 一本を(k, id, x.値 - 長(芯.探す(k, id).物)); }); var L = 長(芯.探す(k, 々[0]).物); 入.push((々.length > 1 ? 'どれも' : 名は[々[0]] + 'を') + 秒名(L)); if (々.length === 1 && L < x.値 - 0.05) だめ.push('元の動画が' + 秒名(L) + 'までだから、そこまでにしたよ'); return; }
        var 前 = k; k = 全体を(k, x.値); var T = 芯.長さ(k); if (Math.abs(T - 芯.長さ(前)) < 0.01 && Math.abs(T - x.値) > 0.05) { k = 前; return だめ.push(T < x.値 ? '元の動画を全部使っても' + 秒名(T) + 'だよ' : 'これより短くはできないよ（' + 秒名(T) + '）'); } 入.push('全部で' + 秒名(T)); if (T < x.値 - 0.05) だめ.push('元の動画が足りなくて、' + 秒名(x.値) + 'には届かなかったよ'); else if (T > x.値 + 0.05) だめ.push('これより短くはできなかったよ');
      },
      字: function (x, 的) { var 文 = String(x.値).trim().slice(0, 200); if (!文) return; k = 芯.字を足す(k, x.所 ? { 文: 文, 所: x.所 } : { 文: 文 }); var id = k.字[k.字.length - 1].id, 始, 終; if (的 && 的.length > 1) { 始 = 0; 終 = 芯.長さ(k); } else { var p = 枠(k, 的 ? 的[0] : 今) || 芯.並び(k)[0]; 始 = 的 ? p.始 : Math.max(p.始, Math.min(借.秒(), p.終 - 1)); 終 = Math.min(p.終, 始 + 3); } k = 借.字の所(k, id, 始, 終); 入.push('字「' + (文.length > 12 ? 文.slice(0, 11) + '…' : 文) + '」'); },
      音の大: function (x, 的) { var o = 的 ? 芯.札ごとの曲(k)[番の(k, 的[0])] : 借.的の曲(k); if (!o) return だめ.push('まだ音楽が入っていないよ'); k = 芯.替える(k, o.id, { 大: Math.max(0.03, Math.min(1, Math.round(o.大 * (x.値 > 0 ? 1.5 : 0.65) * 100) / 100)) }); 入.push('音楽を' + (x.値 > 0 ? '大きく' : '小さく')); },
      ここだけ: function (x, 的) { var r = ここだけに(k, (的 || [今])[0], true); if (r.だめ) return だめ.push(r.だめ); k = r.紙; 入.push('この曲は ここだけ'); },
      音楽: function (x, 的) { 曲 = { 感: x.値, 札: 的 && 的.length === 1 ? 的[0] : 的 ? 元.本[0].id : 選 || 元.本[0].id, だけ: !!x.だけ }; }
    };
    事々.sort(function (a, b) { return 順.indexOf(a.x.名) - 順.indexOf(b.x.名) || a.i - b.i; }).forEach(function (e) { if (e.的 && !/^(?:切る|つなぐ)$/.test(e.x.名)) e.的 = e.的.filter(function (id) { return 芯.探す(k, id); }); if (e.的 && !e.的.length) return; 当[e.x.名](e.x, e.的); });
    if (曲 && !芯.探す(k, 曲.札)) 曲.札 = k.本[0].id;
    if (k !== 元) 借.置く(k); var 束 = { 前: 元, 後: 借.紙() }, 字 = 入.length ? 入.join('、') + '。入ったよ' : '';
    if (曲) { 字 += (字 ? '。' : '') + (曲.感 ? '「' + 曲.感 + '」の音楽は、書庫を探してみるね' : '音楽は、下の段から選んでね'); if (曲.感) 感じの曲を(曲, 束); else 借.曲の段を開く(曲.札, 曲.だけ); }
    if (だめ.length) 字 += (字 ? '。' : '') + だめ.join('。');
    if (読.残.length) 字 += (字 ? '。' : '') + (残りを(読.残.join('、'), 束) ? '残りは いま読んでいるよ' : 分からない(読.残.join('、')));
    return { 字: 字, 前: k !== 元 ? 元 : undefined };
  }
  function 分からない(s) { return '「' + (s.length > 24 ? s.slice(0, 23) + '…' : s) + '」は分からなかったよ'; }
  function 残りを(文, 束) { // 分からなかった所だけを 今の読み分けへ（字・ファイルの名が入っていれば 渡さない）
    var 表 = window.打ち分け, 事々 = 借.事々().filter(function (x) { return !/^(元に戻す|やり直す)$/.test(x.名); }); if (!借.口 || !借.口.打ち分け || !借.外へ(文)) return false;
    Promise.resolve().then(function () { return 借.口.打ち分け({ 文: 文, 画面: '動画', 選び: 借.選びの字(), 事: 表.渡す形(事々) }); }).then(function (答) { var 当 = 表.受ける(答, 事々); if (!当) return 借.言う(分からない(文)); if (借.生きている(束)) 借.続けて(束, function () { return 当.事.する(当.値); }); }, function () { 借.言う(分からない(文)); });
    return true;
  }

  // ---------- この札だけ ⇄ 次に替わる所まで
  function ここだけに(k, id, 決) {
    var o = 芯.札ごとの曲(k)[番の(k, id)]; if (!o) return { だめ: 'まだ音楽が入っていないよ' }; if (o.ここだけ) return 決 ? { だめ: 'もう ここだけに なっているよ' } : { 紙: 芯.曲を置く(芯.消す(k, o.id), 素の曲(o), id, false) };
    var 初 = 芯.曲の時(k).filter(function (t) { return t.物 === o && t.番 != null; })[0]; if (初.番 !== 番の(k, id)) return { だめ: 'この曲は' + (初.番 + 1) + '本目から続いているよ。' + (初.番 + 1) + '本目を選んで「ここだけ」にしてね' };
    return { 紙: 芯.曲を置く(芯.消す(k, o.id), 素の曲(o), id, true) };
  }
  function 素の曲(o) { var x = Object.assign({}, o); delete x.id; return x; }

  // ---------- 書庫の音楽（塊/知識の書庫.js の口を借りる）
  function 曲々() {
    var 書 = window.書庫の作品; if (!書 || !書.集める) return Promise.resolve(null); if (持ち && Date.now() - 持ち時 < 60000) return Promise.resolve(持ち);
    return Promise.resolve(書.集める()).then(function (並) { if (!並) return null; 持ち時 = Date.now(); return 持ち = 並.filter(function (y) { return 書.音か(y.x.名); }).map(function (y) { return { 名: y.x.名.replace(/\.[^.]+$/, ''), 棚: y.段[y.段.length - 1] || '', 物: y }; }); }).catch(function () { return null; });
  }
  function 書庫の曲を(c, 札, だけ, 束) {
    借.言う('「' + c.名 + '」を取り出しているよ…'); return Promise.resolve(window.書庫の作品.音(c.物.段, c.物.x.名)).then(function (b) { if (!b) throw new Error('無い'); return 借.曲を受ける(new File([b], c.物.x.名, { type: b.type }), 札, だけ, 束); }).catch(function () { 借.言う('「' + c.名 + '」を書庫から取り出せなかったよ。もう一度ためしてね'); });
  }
  function 感じの曲を(曲, 束) {
    return 曲々().then(function (並) {
      if (!並) return 借.言う('いま書庫の音楽が見られないよ。♪ 音楽 の「端末から」で選んでね'); var i = 頼.曲を選ぶ(曲.感, 並.map(function (c) { return { 名: c.名, 棚: c.棚 }; })); if (i < 0) return 借.言う('書庫に「' + 曲.感 + '」に合う曲が無いよ。♪ 音楽 から選べるよ');
      return 書庫の曲を(並[i], 曲.札, 曲.だけ, 束);
    });
  }
  return { 当てる: 当てる, 曲々: 曲々, 書庫の曲を: 書庫の曲を, ここだけに: ここだけに };
};
