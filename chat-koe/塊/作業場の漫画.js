// 作業場の漫画（版1）2026-12-25 セツナ（けんじ「Xの漫画あるじゃん？　そこも開けるようにしたいね」「漫画や画像の直しまでお願いできれば完璧かなぁ」）
//  Xの下書き1本を、作業場の外枠（戻す・ふせん・プレビュー・欄・送り先）のまま開くための つなぎ目だけ。描く・選ぶ・動かすは 塊/漫画の編集.js、出し入れは window.編集の品.漫画（塊/発信.js）
//  ・品 = { id: '漫-<下書きの番>', 種: '漫画', 漫: 番 }。中身は JSON の文字（文・場面）で、ページの文と同じに 歩み（↶ ↷）へ積む
//  ・ここは 何も覚えない（覚えるのは 作業場_中.js の P）。借 = { 蔵, 見, 知, 要, 部, 選んだ(札), 変わった(前, 後, 名), 開く(品), 覗() }
window.作業場の漫画 = function (借) {
  var 要 = 借.要, 蔵 = 借.蔵, 品々 = {}, 列 = [], 編 = null, 台 = null, 今 = '', 比 = false, 黙 = false, 番 = 0, しまい = Promise.resolve(), 巻 = 0, 聞中 = null, 聞時 = 0;
  function 口() { return window.編集の品 && window.編集の品.漫画; }
  function 品に(x) { var id = '漫-' + x.id, o = 品々[id] || (品々[id] = { id: id, 漫: x.id, 種: '漫画', 絵: '🎞' }); o.名 = x.名 || '下書き'; o.小 = x.小 || ''; o.絵か = !!x.絵か; o.直した = !!x.直した; return o; }
  列 = (蔵.読む('漫の列', []) || []).map(品に);
  function 一覧() { if (聞中) return 聞中; 聞中 = 口().一覧().then(function (a) { 聞中 = null; 聞時 = Date.now(); 列 = a.map(品に); 蔵.書く('漫の列', a.slice(0, 60)); return 列; }, function (e) { 聞中 = null; throw e; }); return 聞中; }
  // ＋ で足した画像の中身（印 → data:）。足した時は端末の奥に、もう付いている物は 倉から
  var 写手 = {}, 写聞 = {}; function 写を読む(印) {
    if (写手[印]) return Promise.resolve(写手[印]); var 番号 = 今.slice(2); return Promise.resolve(蔵.奥を読む('写/' + 印)).catch(function () { return null; }).then(function (e) { if (e) return (写手[印] = e); if (!番号) return null; return (写聞[番号] || (写聞[番号] = 口().付いた絵(番号).then(function (o) { delete 写聞[番号]; Object.assign(写手, o); }, function (x) { delete 写聞[番号]; throw x; }))).then(function () { return 写手[印] || null; }); });
  }
  // いちばん上に、この1本が いつ出るかと、まとめてOK のある一覧への道（中身と一緒に流れるので、画面をせまくしない）
  function 予定を描く(品) { var 頭 = 編 && 編.頭, t = 借.予定 && 借.予定(品.漫); if (!頭) return; 頭.textContent = ''; if (!t) return; 要('span', '', 頭, t); 借.部.ボタン(頭, { 絵: '✅', 字: '一覧で まとめてOK', 形: '小', 押す: 借.一覧へ }); }
  function 閉じる() { 番++; 今 = ''; 比 = false; var e = 編, t = 台; 編 = 台 = null; if (t) t.remove(); if (e) しまい.then(function () { e.閉じる(); }); } // しまっている途中の絵は、描き終わるまで待つ
  // 逆に当てる: 後→前 の差だけを 今 から消す。あとから同じ所を別に直していたら null
  var ぶつかり = {}; function 逆(今値, 後, 前) {
    var a = JSON.stringify(今値), b = JSON.stringify(後), c = JSON.stringify(前); if (a === b) return 前; if (b === c || a === c) return 今値;
    if (Array.isArray(今値) && Array.isArray(後) && Array.isArray(前) ? 今値.length === 後.length && 後.length === 前.length : 今値 && 後 && 前 && typeof 今値 === 'object' && typeof 後 === 'object' && typeof 前 === 'object' && !Array.isArray(今値) && !Array.isArray(後) && !Array.isArray(前)) {
      var 出 = Array.isArray(今値) ? [] : {}, k, 鍵 = Object.keys(Object.assign({}, 今値, 前)); for (k = 0; k < 鍵.length; k++) { var v = 逆(今値[鍵[k]], 後[鍵[k]], 前[鍵[k]]); if (v === ぶつかり) return ぶつかり; if (v !== undefined) 出[鍵[k]] = v; } return 出;
    }
    return ぶつかり;
  }
  return {
    ある: function () { return !!口(); }, 品を: function (id) { return 品々[id] || null; }, 番で: function (n) { return 品々['漫-' + n] || 品に({ id: n }); }, 列: function () { return 列; }, 一覧: 一覧,
    準備: function () { return !!編; }, 出ている: function (id) { return !!編 && 今 === id; }, 閉じる: 閉じる,
    // 台を作って 編 を読む。先に別の品へ行ったら false
    開く: function (品) {
      閉じる(); var この = 番, t = 台 = 要('div', 'sg-漫台', 借.見), 変え = function (前, 後, 名) { if (この === 番) 借.変わった(前, 後, 名); }, 選び = function (札) { if (この === 番 && !黙 && !比) 借.選んだ(札); };
      return 口().編(t, { 選んだ: 選び, 変わった: 変え, 知らせ: 借.知, 写を読む: 写を読む, 書いて: 借.書いて, 板: 借.板 }).then(function (e) { if (この !== 番) { e.閉じる(); return false; } 編 = e; 今 = 品.id; 予定を描く(品); return true; });
    },
    元を: function (品) { return 口().開く(品.漫); },
    入れる: function (中身) { 比 = false; if (!編) return Promise.resolve(); 編.プレビュー(!!借.覗()); return 編.入れる(中身); },
    しまう: function (品番, 頼み) { var e = 編; if (!e) return Promise.reject({ わけ: '' }); var p = 口().しまう(品番, e, 頼み, 写を読む); しまい = p.then(function () { 聞時 = 0; }, function () { }); return p; },
    試し書き: function (t) { if (編) 編.試し書き(t); }, 書き終わり: function () { if (編) 編.書き終わり(); }, 欄を受ける: function (t) { return !!編 && !!編.欄を受ける && 編.欄を受ける(t); },
    選: function () { return 編 ? 編.選() : null; }, 外す: function () { if (編) 編.選ぶ(null); }, 選ぶ: function (a) { if (編) 編.選ぶ(a); },
    幅が変わった: function () { if (編) 編.幅が変わった(); }, プレビュー: function (b) { if (編) 編.プレビュー(b); },
    絵にする: function () { return 編 ? 編.絵にする() : Promise.resolve(null); }, 足せるか: function () { return !!編 && 編.足せるか(); }, まん中を選ぶ: function () { return !!編 && 編.まん中を選ぶ(); },
    // 画像を足す。X は1つの投稿に4枚まで（漫画も1枚）
    空き: function () { return 編 ? 編.空き() : 0; }, 写を足す: function (o) { 写手[o.印] = o.e; return Promise.resolve(蔵.奥へ('写/' + o.印, o.e)).catch(function () { }).then(function () { return 編 ? 編.写を足す({ 印: o.印 }) : false; }); },
    // 前の形を見せているだけの間は、押しても変わらない
    比べ中: function () { return 比; }, 比べる: function (中身) { if (!編) return; 比 = true; 編.プレビュー(true); return 編.入れる(中身); },
    逆に: function (今字, 後, 前) { try { var o = 逆(JSON.parse(今字), JSON.parse(後), JSON.parse(前)); return o === ぶつかり ? null : JSON.stringify(o); } catch (e) { return null; } },
    当てる: function (返事, 元, 選び) { var m = /《漫画》/.exec(返事), r = 編 ? 編.当てる(返事, 元, 選び) : { わけ: '漫画が開いていないよ' }; r.ひと = String(返事).slice(0, m ? m.index : 600).trim(); r.形あり = !!m; return r; },
    手紙: function (o) { // o = { 選, 言, 子, 口調, 前の返事, 三, 元（この形の上で作る。無ければ今の形） }。材料は 頼んだ時に選んでいた所から作る
      var 元選 = 編.選(), 替 = JSON.stringify(元選) !== JSON.stringify(o.選 || null); 黙 = true; try { if (替) 編.選ぶ(o.選 || null); var m = 編.材料(o.元, o.選); } finally { if (替) 編.選ぶ(元選); 黙 = false; }
      return ['【文書の窓】けんじが宿の「作業場」で、Xに出す下書きの漫画を見ながら、あなたと一緒に直しているよ。机や作業係に回さず、この場ですぐ返してね。ファイルは開かない・書きかえない（漫画に入れるのは宿がする）。', m.頭,
        '■ ひとことの話し手: ' + o.子 + '。《漫画》の前の1文だけ、この子になって、この口調で書いてね（漫画のせりふには口調をうつさない）\n' + (o.口調 || ''), '■ 今の形（材料）\n' + m.材料, '■ けんじが押した所（「ここ」「これ」はここのこと）: ' + (o.選名 || '選んでいない（下書き全体のこと）'), o.前の返事 ? '■ さっきのやりとり\n' + o.前の返事 : '', o.三 || '', '■ けんじの言葉\n' + o.言].filter(Boolean).join('\n\n');
    },
    // ---- 道具: 編 が渡す 操作 を、部品「ボタンの列」の並びにして返す（12-28。横に流して隠さない）。選ぶ物は 上に札を並べて、選ぶたびに その場で替わる（札は閉じない）
    // 選んだ物の道具を 塊/道具の2段.js に渡す形にする。大小と消すは 下の段の決まった場所へ、選ぶ物は 押すと 上の段がその候補に入れかわる
    二段の: function (札, 開, 開け) {
      if (札.直し) return { 印を見せる: true, 案内: 札.うすい字 ? '' : 札.案内, 並び: 札.操作.map(function (x) { return { 絵: x.絵, 字: x.字, 題: x.題, 押す: x.押す }; }) }; var o = { 並び: [], 案内: 札.案内 || '' }, 操 = 札.操作.slice(), 人 = 札.種 === '人', 吹 = 操.some(function (x) { return x.並べ; });
      function 候(x) { return function (y) { return x.感情 ? { 字: y.字, 題: '表情: ' + y.字, 印: y.値 === x.今, 押す: function () { x.替える(y.値); } } : { 絵道: y.絵, 描く: y.描く, 字: x.並べ ? (y.描く ? '' : '自動') : y.字, 題: x.字 + ': ' + y.字, 形: !!x.並べ, 印: y.値 === x.今, 押す: function () { x.替える(y.値); } }; }; }
      function 品(x, 字, 絵) { return { 絵: 絵 || x.絵, 字: 字 || x.字, 題: x.字, 押す: function () { if (x.選ぶ) 開け(x.字); else x.押す(); } }; }
      function 抜く(字) { var i = 操.map(function (x) { return x.字; }).indexOf(字); return i < 0 ? null : 操.splice(i, 1)[0]; }
      function 端(x) { return x && { 題: x.字, 押す: function () { x.押す(); } }; }
      o.大 = 端(抜く('大きく') || 抜く('寄る')); o.小 = 端(抜く('小さく') || 抜く('引く')); 操.some(function (x, i) { if (札.種 === '文' || x.絵 !== '🗑' && x.絵 !== '🔇') return false; o.消す = 端(x); 操.splice(i, 1); return true; });
      var 出 = 開 && 操.filter(function (x) { return x.選ぶ && x.字 === 開; })[0];
      if (出) { o.並び = [{ 絵: '🧰', 字: '道具へ', 題: '道具に戻る', 押す: function () { 開け(''); } }].concat(出.選ぶ.map(候(出))); o.印を見せる = true; return o; }
      if (人 && 操.some(function (x) { return x.感情; })) { // だれ → 感情の列（押すと その感情の絵が下の板に）→ 人を足す → 場所
        var だ2 = 抜く('だれ'), 情 = 抜く('表情'), 足人 = 抜く('人を足す'), 元所 = 抜く('もとの場所'), 所々 = ['大きさ', '裏返す'].map(抜く).concat(元所).filter(Boolean); if (開 === '場所') { o.並び = [{ 絵: '🧰', 字: '道具へ', 題: '道具に戻る', 押す: function () { 開け(''); } }].concat(所々.reduce(function (l, x) { return l.concat(x.選ぶ ? x.選ぶ.map(候(x)) : [品(x)]); }, [])); o.印を見せる = true; return o; }
        if (だ2) o.並び.push(Object.assign(品(だ2, だ2.今, '👤'), { 題: '人を替える' })); o.並び = o.並び.concat(情.選ぶ.map(候(情))); if (足人) o.並び.push(品(足人)); if (所々.length) o.並び.push({ 絵: '📍', 字: '場所', 題: '場所', 押す: function () { 開け('場所'); } });
      } else if (人) { // だれ → よく使う表情（押すとすぐ替わる）→ ほかの表情
        var だ = 抜く('だれ'), 顔 = 抜く('絵を替える'), 先 = ['わらう', 'おどろく', 'こまる', 'てれる', 'にこ']; if (だ) o.並び.push(品(だ, だ.今, '👤'));
        if (顔) { var 列 = 先.map(function (n) { return 顔.選ぶ.filter(function (y) { return y.値 === n || y.字 === n; })[0]; }).filter(Boolean), 今 = 顔.選ぶ.filter(function (y) { return y.値 === 顔.今; })[0]; 顔.選ぶ.forEach(function (y) { if (列.length < 5 && 列.indexOf(y) < 0) 列.push(y); }); if (今 && 列.indexOf(今) < 0) 列.unshift(今); o.並び = o.並び.concat(列.map(候(顔)), [品(顔, 'ほかの表情', '😊')]); }
      }
      if (吹) { var 種 = 操.filter(function (x) { return x.並べ; })[0]; 操.splice(操.indexOf(種), 1); o.並び = o.並び.concat(種.選ぶ.map(候(種))); }
      o.書く所 = o.並び.length; o.並び = o.並び.concat(操.map(function (x) { return 品(x, x.字 === 'だれ' ? '人を替える' : ''); })); return o;
    }
  };
};
