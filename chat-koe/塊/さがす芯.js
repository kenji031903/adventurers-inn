// これは機械が写した物。ここを手で直さない（直しても次の写しで消え、出す前の確かめでも止まる）。本物は骨組みの置き場の shin/さがす芯.js。本物を直して node dasu.js 写す。印 54a6a5ff1d2b
// さがす芯（版1）。検索の賢さは ここ1か所。言葉を切る・言いかえる・当てる・並べる だけをする（どこも読まない・画面も知らない・外とつながらない）
//   入口は場面ごと: 記録 = shin/さがす.js ／ 骨組みと宿の働き = shin/宿を探す.js ／ 宿の画面 = 宿の置き場の chat-koe/塊/さがす芯.js（機械が写した物。手で直さない）
//   ここを直したら node dasu.js 写す（宿と Duet の箱の写しが そろう）。Excel のマクロへは 部品でなく 表と決まりを渡す: shurui/excel/部品/さがし方の表と決まり.md（これも 写す が作る）
// ・宿の置き場は公開。ここの表には ふつうの言葉だけ。人の名・仕事の言葉は 使う側の表に書いて渡す（引く(…, { 表: [...] })）
// ・古いスマホでも動く書き方にする（後ろ向きの正規表現は使わない）
(function (場, 作る) { var 芯 = 作る(); if (typeof module === 'object' && module.exports) module.exports = 芯; else 場.さがす芯 = 芯; })(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  // 同じ物の ちがう呼び方。1つで引けば 全部で当たる
  var みんなの表 = [
    ['小窓', 'komado'], ['冒険者の宿', '宿'], ['骨組み', 'honegumi'], ['クリア', '/clear', '自動クリア'],
    ['非公開', 'private', 'プライベート'], ['GitHub', 'リポジトリ', 'リポ', 'git'], ['捨て', 'ゴミ箱', 'ごみ箱', '消し', '消す', '片づけ', '片付け'], ['古い版', '前の版', '旧版'], ['決まり', '決め', '決ま', 'ルール'], ['直し', '直す', '修正'],
    ['検索', 'さがす', '探す', 'さがし', '探し'], ['会議', '円卓'], ['画像', '写真', 'イラスト', '絵'], ['予定', 'カレンダー', 'スケジュール'], ['通知', 'お知らせ', '知らせ'], ['マイク', '音声入力', '声の入力'], ['やること', 'タスク', 'ToDo'], ['お金', '費用', '料金', '値段', 'コスト'], ['ノーツ', 'アップデートノーツ'], ['スワイプ', '払う', '払って']
  ];
  var 要らない = /^(いつ|どこ|どう|なに|何|何個|何の|だれ|誰|どれ|なぜ|ある|ない|した|する|こと|物|事|話|前|今|昔|約束|過去|今日|昨日|自分|何枚|何回|何色|何時|時|決|教|聞|言|見|作|出)$/;
  function ならす(s) { return String(s).normalize('NFKC').toLowerCase(); }
  function 英か(s) { return /^[\x21-\x7e]+$/.test(s); }
  function 平らに(列々) { return [].concat.apply([], 列々); }
  function 一つずつ(列) { return 列.filter(function (x, i) { return 列.indexOf(x) === i; }); }
  function かな違い(w) { // ひらがなとカタカナは どちらで打っても当たる。2字までは しない（「マス」が「…ます」に当たる）
    if (w.length < 3) return [];
    return [w.replace(/[ァ-ヶ]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0x60); }), w.replace(/[ぁ-ゖ]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) + 0x60); })];
  }

  function 形ちがい(w) { // 速く・速い・速さ は同じ言葉。漢字のあとの く・い・さ だけ
    var m = /^(.*[一-龠々][きし]?)([くいさ])$/.exec(w); return m ? ['く', 'い', 'さ'].map(function (e) { return m[1] + e; }) : [];
  }

  function 切る(列, 表) { // 打たれた言葉はそのまま。長い文は、知っている呼び名 → 漢字・カタカナ・英字のかたまり の順に切る
    var 知 = 平らに(みんなの表.concat(表 || [])).filter(function (x) { return x.length > 1; }).sort(function (a, b) { return b.length - a.length; });
    function 助(w) { var m = /^(.*[一-龠々ァ-ヶーA-Za-z0-9])(の|は|が|を|に|で|と|も|って)$/.exec(w); return m ? m[1] : w; }
    var 出 = 平らに(平らに(列.map(function (s) { return String(s).split(/[\s　]+/); })).filter(Boolean).map(function (s) {
      var 素 = 助(s.replace(/[？?。、!！]+$/, '')); if (英か(素) || 素.length < 7 && !/[ぁ-ん]{2,}/.test(素) || 知.indexOf(素) >= 0) return [素];
      var 名 = [], 残 = 素; 知.forEach(function (w) { if (残.indexOf(w) >= 0) { 名.push([素.indexOf(w), w]); 残 = 残.split(w).join('　'); } });
      (残.match(/[一-龠々]+[きりしみえけいめちげ][一-龠々]+[きりしみち]?|[一-龠々]{2,}[きりしみち]?|[一-龠々]|[ァ-ヶー]{2,}|[A-Za-z0-9]+/g) || []).forEach(function (w) { 名.push([素.indexOf(w), w]); });
      if (名.some(function (x) { return x[1].length > 1; })) 名 = 名.filter(function (x) { var 次 = 素[x[0] + 1] || ''; return !(/^[一-龠々]$/.test(x[1]) && /[ぁ-ん]/.test(次) && 知.indexOf(x[1]) < 0 && !/[のはがをにでと]/.test(次)); }); // 「頼む」の 頼 だけを引かない
      if (名.length === 1 && 名[0][1].length === 1) return [素]; // 「大きさ」を「大」にしない
      return 名.length ? 名.sort(function (a, b) { return a[0] - b[0]; }).map(function (x) { return x[1]; }) : [素];
    }));
    return 一つずつ(出).filter(function (w, i, 全) { return 全.length < 2 || !要らない.test(w); }).slice(0, 5);
  }
  function 組にする(言葉, 表) { // 1つの言葉 → 同じ意味の字ぜんぶ
    var 全表 = みんなの表.concat(表 || []);
    return 言葉.map(function (w) {
      var n = ならす(w), 足 = 平らに(全表.filter(function (g) { return g.some(function (x) { return ならす(x) === n; }); })).filter(function (x) { return ならす(x) !== n && (英か(x) ? x.length > 2 : x.length > 1 && !/^[ぁ-ん]{1,2}$/.test(x)); });
      var 字 = 一つずつ([w].concat(足).map(ならす)); return { 元: w, 字: 字, 見る: 一つずつ(字.concat(平らに(字.map(かな違い)), 形ちがい(字[0]))) };
    });
  }
  function 短い英か(w) { return w.length <= 3 && 英か(w); } // 1〜3字の英数（声の D など）は、ほかの字の中の D に当てない
  function 切れ目か(c) { return !c || !/[a-z0-9]/.test(c); }
  function 当たり(文, 組, 済) { // → { n: 近くに並んだ言葉の数, 全: 文の中にある言葉の数, 所: 見せる始まり, 題に }。済 = もう ならした字（あれば）
    var t = 済 || ならす(文), 点 = [];
    組.forEach(function (g, i) { g.見る.forEach(function (x) { var 短 = 短い英か(x); for (var p = t.indexOf(x), 回 = 0; p >= 0 && 回 < 40; p = t.indexOf(x, p + x.length)) if (!短 || 切れ目か(t[p - 1]) && 切れ目か(t[p + x.length])) { 点.push([p, i]); 回++; } }); });
    if (!点.length) return null;
    function 種の数(列) { var 有 = {}; 列.forEach(function (x) { 有[x[1]] = 1; }); return Object.keys(有).length; }
    var 題 = /^(?:20\d\d-\d\d-\d\d[ \d:]*)?\[([^\]]{2,80})\]/.exec(t), 尾 = 題 ? 題[0].length : 0; 点.sort(function (a, b) { return a[0] - b[0]; });
    var 良 = { n: 0, 所: 0 }; for (var a = 0; a < 点.length; a++) { var b = a, 有 = {}, 数 = 0; for (; b < 点.length && 点[b][0] - 点[a][0] <= 150; b++) if (!有[点[b][1]]) { 有[点[b][1]] = 1; 数++; } if (数 > 良.n) 良 = { n: 数, 所: 点[a][0] }; }
    return { n: 良.n, 全: 種の数(点), 所: 良.所, 初: 点[0][1], 題に: 種の数(点.filter(function (x) { return x[0] < 尾; })) };
  }
  function 元の所(文, 所, 済) { // ならすと字の数が変わる文（㍻・半角カナ）でも、元の文の場所を返す
    if (済 === 文.toLowerCase()) return 所; for (var i = 0, n = 0; i < 文.length; i++) { if (n >= 所 && !/[ﾞﾟ]/.test(文[i])) return i; n += /[ﾞﾟ]/.test(文[i]) ? 0 : ならす(文[i]).length; } return 0;
  }
  // 手元の一覧から引く（画面の入口はこれだけ使う）。→ [{ x, 段, 所 }]。段: 5 = 打った字のまま ／ 3 = 言いかえも入れて 近くに全部 ／ 2 = 離れて全部 ／ 1 = 言葉が1つだけ足りない（2つの言葉なら、ほかに何も無い時だけ）
  //   同じ段の中は 渡した並びのまま（新しい順で渡せば 新しい順）。打った字のまま当たる物は 必ず出る（前の「字が入っているか」だけの検索より 減らない）
  function 引く(q, 列, 字は, o) {
    var 生 = String(q == null ? '' : q).trim().toLowerCase(), n = ならす(生), 表 = o && o.表; if (!n) return [];
    var 組 = 組にする(切る([q], 表), 表), 出 = [], 控 = [[], []];
    列.forEach(function (x, i) {
      var 文 = String(字は ? 字は(x) : x), 所 = 文.toLowerCase().indexOf(生), t, h; if (所 >= 0) { 出.push({ x: x, 段: 5, 所: 所, 番: i }); return; }
      t = ならす(文); 所 = t.indexOf(n); if (所 >= 0) { 出.push({ x: x, 段: 5, 所: 元の所(文, 所, t), 番: i }); return; }
      h = 当たり(文, 組, t); var 段 = !h ? 0 : h.n === 組.length ? 3 : h.全 === 組.length ? 2 : 組.length > 2 && h.全 === 組.length - 1 ? 1 : 0;
      if (段) 出.push({ x: x, 段: 段, 所: 元の所(文, h.所, t), 番: i }); else if (h && 組.length === 2) 控[h.初].push({ x: x, 段: 1, 所: 元の所(文, h.所, t), 番: i });
    });
    if (!出.length) 出 = (控[0].length && (!控[1].length || 控[0].length <= 控[1].length) ? 控[0] : 控[1]).slice(0, 40); // 2つの言葉がそろう物が1つも無い時だけ、めずらしい方の言葉だけの物を 40まで「近い」として出す
    return 出.sort(function (a, b) { return b.段 - a.段 || a.番 - b.番; });
  }
  return { 版: 1, みんなの表: みんなの表, ならす: ならす, 英か: 英か, 切る: 切る, 組にする: 組にする, 当たり: 当たり, 引く: 引く };
});
