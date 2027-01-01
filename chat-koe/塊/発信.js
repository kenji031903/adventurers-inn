// 発信（版2: X だけ・毎日1本・1週間分をまとめてOK・束は発信の箱から自分で取りこむ）2026-12-23 セツナ（けんじ「自動で文章を作る仕組み」「タイマー形式にもしておいてほしい」）: 下書きがたまり、見て「出す」を押すと、決めた曜日と時間に X とインスタへ1本ずつ出る。
//  ・ここは入口だけ（起動を重くしない）。画面の中身 塊/発信_中.js は、窓を初めて開いた時に読む
//  ・版18（01-01 完成図の4番）: 自分の窓を持たず、作業場の部屋（部屋/発信）。1本を直している時の所は 部屋/発信/漫。行き来しても、開いていた物のまま
//  ・作る・ためる・出すのは、門の /_hasshin（yado-hasshin.js）の1か所だけ
土台.塊を登録({ 名前: '発信', 版: 'v18', 道具: ['席', '画面', '口', '部品', '小窓', 'しまう', '知らせ', '裏口', '掲示板', '入力'], 席: 'メニュー', 聞く: ['文書の返事'], 出す: ['絵を開く', '作業場を開く'] }, function (道具) {
  var 面 = null, 読み中 = false;
  // 窓の中は2枚: 一覧（並び・伸び・サイト。作らない場所。書くのは 作業場の「Xに書く」）と、1本の編集（塊/作業場_中.js を差しこむ）。‹・右へ払う は いつも 編集 → 一覧 の1つ前（12-25 けんじ「発信の中身の編集を作業場でやるんじゃなくて、中身はいっそう 発信の中で完結させよう」）
  var 編 = null, 編中 = false, 見えている = false, 帰り = null, 覚 = 道具.しまう;
  var 直し名のり = null, 直し渡し = null, 部屋 = (window.作業場の部屋 = window.作業場の部屋 || {}).発信 = { 名: '発信', 絵: '📣', 名のり: null, 渡す物: null, 差しこむ: function (場, 名のり直す, 渡し直す) { 直し名のり = 名のり直す; 直し渡し = 渡し直す; 場.appendChild(中); 場.appendChild(編台); }, 所: { 今: function () { return 編中 ? (編 && 編.今どこ()) || '漫' : ''; }, へ: function (k) { if (!k) { if (編中) { if (編) 編.そこへ(''); else 一覧へ(); } } else if (編中) { if (編) 編.そこへ(k); } else if (最後) 直す(最後); }, 上: function (k) { return !k ? null : /#/.test(k) ? '漫' : ''; } }, 見えた: function () { 見えている = true; 開いた(); if (編中 && 編) 編.見えた(); }, 隠れた: function () { 見えている = false; 帰り = null; if (編中 && 編) 編.隠れた(); } };
  道具.席.メニュー({ 名前: '発信', 絵: '📣', 押す: function () { 窓へ(); } });
  function 窓へ(続き) { 道具.掲示板.出す(道具.合図.作業場を開く, 続き ? { 所: '部屋/発信', 続き: true } : { 所: '部屋/発信' }); }
  var 中 = document.createElement('div'), 編台 = document.createElement('div'), 最後 = 0, 巻 = null; 中.className = 'hs-家'; 中.style.cssText = 'flex:1 1 0;min-height:0;flex-direction:column'; 中.style.display = 'flex'; 編台.hidden = true;
  function 巻く所() { return 中.querySelector('.hs-巻') || 中; }
  function 編を用意() { return 編 ? Promise.resolve(編) : window.編集を差しこむ(編台, { 戻る: 一覧へ, 予定: function (id) { return 面 ? 面.予定(id) : ''; }, 名のる: function (口) { 編名のり = 口 || null; 口々(); return 道具.画面.欄を借りられる(); }, 渡す物: function (口) { 編渡し = 口 || null; 口々(); } }).then(function (m) { 編 = m; return m; }); }
  var 編名のり = null, 編渡し = null; function 口々() { 部屋.名のり = 編中 ? 編名のり : null; 部屋.渡す物 = 編中 ? 編渡し : null; if (直し名のり) 直し名のり(); if (直し渡し) 直し渡し(); } // 下の欄の名と 右上の共有は、1本を直している間だけ
  function 替える(編へ) { // 一覧 ⇔ 編集。一覧は見ていた所を覚えて、戻った時に同じ所へ
    if (編へ && !編中) 巻 = 巻く所().scrollTop; 編中 = 編へ; if (編へ) 編台.className = 'sg'; 中.style.display = 編へ ? 'none' : 'flex'; 編台.hidden = !編へ; if (!編へ && 巻 !== null) 巻く所().scrollTop = 巻; 口々();
  }
  function 直す(id) { 最後 = +id; 替える(true); 覚.書く('直している', { id: 最後, 時: Date.now() }); return 編を用意().then(function (m) { if (編中) { m.見えた(); m.開け(最後); } }, function () { 一覧へ(); 道具.知らせ.出す('直す画面が読めなかったよ。電波を見て、もう一度押してね'); }); }
  function 一覧へ() { var 先 = 帰り; 帰り = null; if (先) setTimeout(先, 0); /* 漫画の部屋から来た直しは、済んだら そこへ帰る */ 替える(false); 覚.書く('直している', null); if (編) 編.隠れた(); if (面) 面.見えた(); }
  // 頼んだ直しの返事は、窓を閉じていても・宿を開き直したあとでも受けとる
  道具.掲示板.聞く(道具.合図.文書の返事, function (d) { if (d && /^文書:sg-漫-/.test(String(d.行))) 編を用意().then(function (m) { m.返事(d); }, function () { }); });
  var 待ち = null; function 用意() { // 画面の中身。📣 の窓と、作業場の「Xに書く」の どちらを先に開いても 1つだけ
    if (面) return Promise.resolve(面);
    return 待ち || (待ち = 後読み係.みな(['塊/ボタンの列.js', ['塊/発信_中.js', '発信の中']]).then(function () { 待ち = null; 中.textContent = ''; 面 = window.発信の中(道具, 中, { 直す: 直す, 開く: function (所) { 道具.掲示板.出す(道具.合図.作業場を開く, { 所: 所, 続き: true }); }, 窓へ: function () { 窓へ(true); if (編中) 一覧へ(); } }); return 面; }, function (e) { 待ち = null; throw e; }));
  }
  function 開いた() {
    if (面) return 面.見えた();
    if (読み中) return; 読み中 = true;
    中.textContent = ''; 道具.部品.空(中, '下書きを出しているよ…');
    用意().then(function () { 読み中 = false; 面.見えた(); var 前 = 覚.読む('直している', null); if (!編中 && 前 && 前.id && Date.now() - 前.時 < 12 * 36e5) 直す(前.id); /* 直している途中で閉じた時は、その続きから */ }, function () { 読み中 = false; だめ(); });
  }
  function だめ() { 中.textContent = ''; 道具.部品.空(中, '読みこめなかったよ'); 道具.部品.ボタン(中, { 字: 'もう一度', 絵: '🔄', 押す: 開いた }); }
  // ---------- ✍ Xに書く: 場所は 作業場 が貸す（部屋/書く）。書きかけ・出す前の確かめは 塊/発信_書く.js のまま
  var 書場 = null, 書いた = false; (window.作業場の部屋 = window.作業場の部屋 || {}).書く = {
    名: 'Xに書く', 絵: '✍', 上: '部屋/発信', 名のり: null, 渡す物: { 無い: '先に、文を書くか 絵を付けてね', 今: function () { return 面 ? 面.渡す() : null; }, 入れる: { 種: ['絵', '漫画', 'チラシ'], する: 絵を受ける } }, // 右上の 📤
    差しこむ: function (場) { 書場 = document.createElement('div'); 書場.style.cssText = 'flex:1 1 0;min-height:0;overflow:auto;padding:4px 12px 20px;box-sizing:border-box'; 場.appendChild(書場); },
    見えた: function () { if (書いた) { if (面) 面.見直す(); return; } 書く所(); }, 隠れた: function () { }
  };
  var 書約 = null; function 絵を受ける(物) { if (!物.絵.length) throw { わけ: '絵が無いから、付けられないよ' }; return Promise.resolve(書約).then(function () { return 面.絵を足す(物.絵, 物.鍵々 || 物.絵.map(function () { return 物.鍵 || ''; })); }); }
  (window.受け取る画面 = window.受け取る画面 || []).push({ 名: 'Xに書く', 絵: '✍', 字: 'Xの文に付ける', 種: ['絵'], 渡す: function (物) { 道具.掲示板.出す(道具.合図.作業場を開く, { 所: '部屋/書く' }); return 開くまで(0).then(function () { return 絵を受ける(物); }); } });
  function 開くまで(n) { if (書約) return Promise.resolve(); if (n > 60) return Promise.reject({ わけ: 'Xに書く が開かなかったよ' }); return new Promise(function (ok) { setTimeout(ok, 200); }).then(function () { return 開くまで(n + 1); }); }
  function 書く所() {
    if (書いた) return; 書いた = true; 書場.textContent = ''; 道具.部品.空(書場, '…');
    書約 = 用意().then(function (m) { 書場.textContent = ''; return m.書く所(書場); }).then(null, function () { 書いた = false; 書場.textContent = ''; 道具.部品.空(書場, '読みこめなかったよ'); 道具.部品.ボタン(書場, { 字: 'もう一度', 絵: '🔄', 押す: 書く所 }); });
  }
  // ---------- 直す画面（塊/作業場の漫画.js）へ渡す、中身の出し入れ
  //  window.編集の品.漫画 = { 名, 絵, 一覧() → [{id, 名, 小, 絵か}], 開く(id) → 中身の文字, しまう(id, 編, 頼み[]) , 編(台, 外) → 塊/漫画の編集.js }
  // 元の場面 が 'null' = いまは絵が付いていない下書き（前に外した場面の控えが倉にあっても、付いていない方で見る）
  // 写 = ＋ で足した画像（{印}。中身は作業場の端末と倉の両方に）。漫位 = 漫画が何枚目か
  function 漫あり(x) { return !!x.中.場面 || (x.中.絵 || []).some(function (q) { return !q.写; }); }
  function 写々(x) { return (x.中.絵 || []).filter(function (q) { return q.写; }).map(function (q) { return { 印: q.印 }; }); }
  function 写の形(x) { var 写 = 写々(x), 位 = (x.中.絵 || []).findIndex(function (q) { return !q.写; }); return 写.length ? Object.assign({ 写: 写 }, 位 > 0 ? { 漫位: 位 } : {}) : {}; }
  function 元に(x) { return { 絵: x.中.絵 || null, 写: JSON.stringify(写の形(x)), 漫絵: (x.中.絵 || []).some(function (q) { return !q.写; }), 場面: JSON.stringify(漫あり(x) ? x.場面元 || x.中.場面 || null : null) }; }
  var 型棚 = null, 元々 = {}; function 呼ぶ(d) { return 道具.口.発信(d).then(function (r) { if (r && r.わけ && !r.id) throw r; return r; }); }
  function 中身に(x) { var b = x.場面元 || x.中.場面, 絵 = (x.中.絵 || []).filter(function (q) { return !q.写; }); return JSON.stringify(Object.assign(b && 漫あり(x) ? { 文: x.中.文, 場面: b } : 絵.length ? { 文: x.中.文, 一枚: 絵.map(function (q) { return { 印: q.印, 替: q.替 || '' }; }) } : { 文: x.中.文 }, 写の形(x))); } // 一枚 = 部品のない絵だけの下書き（見せるだけ。12-27 けんじ「漫画の編集できないのと、愛莉に絵が届いてないみたい」）
  function 絵の口(d) { return 道具.口.絵を描く(d); }
  window.コマの絵を読む = function (印) { return 絵の口({ コマの絵: { 読む: 印 } }).then(function (r) { if (!r || !r.絵) throw r; return r.絵; }); };
  window.編集の品 = window.編集の品 || {}; window.編集の品.漫画 = {
    名: 'Xの下書きと漫画', 絵: '🎞',
    一覧: function () { return 呼ぶ({ 様子: true }).then(function (r) { return r.下書き.concat(r.並び).filter(function (x) { return x.先 === 'X'; }).map(function (x, i) { var b = x.場面元 || x.中.場面; return { id: x.id, 名: (b && b.題) || x.中.文.split('\n')[0].slice(0, 24), 小: (x.状 === '並び' ? 'OKずみ' : (i + 1) + '本目') + (x.角 ? '・' + x.角 : ''), 絵か: 漫あり(x) || 写々(x).length > 0, 直した: !!x.直した }; }); }); },
    開く: function (id) { return 呼ぶ({ 様子: true }).then(function (r) { var x = r.下書き.concat(r.並び, r.途中).filter(function (y) { return y.id === +id; })[0]; if (!x) throw { わけ: 'その下書きはもうないよ' }; 元々[x.id] = 元に(x); return 中身に(x); }); },
    // 直したら 📣 の同じ場所の文と絵が替わり、OK の印は外れる。漫画が変わっていなければ 絵は送り直さない
    付いた絵: function (id) { var 印々 = ((元々[+id] || {}).絵 || []).map(function (q) { return q.印; }); return 呼ぶ({ 絵を見る: +id }).then(function (r) { var o = {}; (r.絵 || []).forEach(function (e, i) { if (印々[i]) o[印々[i]] = e; }); return o; }); },
    しまう: function (id, 編, 頼み, 写を読む) { var o = JSON.parse(編.見る()), 元 = 元々[id] || {}, 写形 = o.写 && o.写.length ? Object.assign({ 写: o.写.map(function (w) { return { 印: w.印 }; }) }, o.場面 && o.漫位 > 0 ? { 漫位: Math.min(o.漫位, o.写.length) } : {}) : {}, 写変 = JSON.stringify(写形) !== (元.写 || '{}'), 変 = o.場面 && (JSON.stringify(o.場面) !== 元.場面 || 写変 && !元.漫絵), 外 = !o.場面 && !!元.場面 && 元.場面 !== 'null'; /* 外 = 付いていた漫画を外した */ var 有 = {}; (元.絵 || []).forEach(function (q) { 有[q.印] = 1; }); return Promise.all([変 ? 編.絵にする() : null].concat(写変 ? (o.写 || []).map(function (w) { return 有[w.印] ? { 印: w.印 } : 写を読む(w.印).then(function (e) { if (!e) throw { わけ: '足した画像が この端末に見つからないよ。もう一度 選んでね' }; return { 印: w.印, e: e }; }); }) : [])).then(function (a) { var 絵 = a[0]; return 呼ぶ({ 直す: { id: +id, 写: 写変 ? a.slice(1) : undefined, 漫位: 写変 ? 写形.漫位 || 0 : undefined, 中: 元.絵 && !変 && !外 ? { 文: o.文, 絵: 元.絵 } : { 文: o.文 }, 場面: 変 ? o.場面 : undefined, 外: 外 || undefined, 絵: 絵 || undefined, 頼: 頼み || [] } }); }).then(function (r) { 元々[id] = 元に(r); if (変) 元々[id].場面 = JSON.stringify(o.場面); if (面) 面.見えた(); return r; }); },
    // 漫画のコマに絵を描く（塊/コマに描く.js）。描く・置く・読むは 門の /_e（yado-e.js）の1か所だけ。すぐ = その場で描く／仕上げ = 家のパソコンの絵の型で描く
    描く口: { 様子: function () { return 絵の口({ 様子: true }); }, 仕上げの様子: function () { return 絵の口({ 仕上げの様子: true }); }, すぐ: function (q) { return 絵の口({ 描く: Object.assign({ 漫画: true }, q) }); }, 仕上げ: function (q) { return 絵の口({ 仕上げ: q }); }, 仕上がり: function (id) { return 絵の口({ 仕上がり: id }); }, 仕上げの絵: function (id, 鍵) { return 絵の口({ 仕上がり: id, 絵: 鍵 }); },
      // ✎ 直す（塊/絵の直し.js）: 一部だけを直す。見立て = どこをどう直すかを 門の AI に1回聞く／頼む = その面だけ 家のパソコンで描く（待つのは 仕上がり と同じ）
      直す: function (q) { return 後読み係.読む('塊/絵の直し.js', '絵の直し').then(function () { return window.絵の直し(Object.assign({}, q, { 口: { 見立て: function (a) { return 絵の口({ 直し: a }); }, 頼む: function (a) { return 絵の口({ 仕上げ直し: a }); }, 仕上がり: function (id) { return 絵の口({ 仕上がり: id }); }, 仕上げの絵: function (id, 鍵) { return 絵の口({ 仕上がり: id, 絵: 鍵 }); }, 置く: function (e) { return 絵の口({ コマの絵: { 置く: e } }); } } })); }); },
      置く: function (e) { return 絵の口({ コマの絵: { 置く: e } }); }, 部: 道具.部品 },
    // 💬 漫画を作る（12-29。塊/漫画の部屋_中.js）: 案3つ・ネタ帳は 門の yado-manga.js、できた絵は いつもの下書きの倉へ
    作る口: function (q) { return 呼ぶ({ 漫画: q }); }, 下書きへ: function (q) { return 呼ぶ({ その場: q }).then(function (r) { if (r && r.id && 面 && 見えている) 面.見えた(); return r; }); },
    棚: function () { return 呼ぶ({ 様子: true }).then(function (r) { return r.下書き.concat(r.並び).filter(function (x) { return x.先 === 'X' && 漫あり(x); }).map(function (x) { var b = x.場面元 || x.中.場面; return { id: x.id, 名: (b && b.題) || x.中.文.split('\n')[0].slice(0, 24), 文: x.中.文, 小: x.状 === '並び' ? 'OKずみ' : '下書き', コマあり: !!(b && b.形 === '四コマ'), 印: (x.中.絵 || []).map(function (q) { return q.印; }).join('/') }; }).sort(function (a, b) { return b.id - a.id; }); }); },
    直す画面: function (id, 帰る) { 窓へ(true); 直す(id); 帰り = 帰る || null; },
    棚の絵: function (id) { return 呼ぶ({ 絵を見る: +id }).then(function (r) { return r.絵 && r.絵.length ? r.絵 : 呼ぶ({ 様子: true }).then(function (s) { var x = s.下書き.concat(s.並び).find(function (x) { return x.id === +id; }), 場 = x && (x.場面元 || x.中.場面), c; if (!場) return []; return window.四コマを用意(JSON.stringify(場)).then(function (四) { c = document.createElement('canvas'); return 四.場面を描く(c, 場); }).then(function () { return (c.画の無い || []).length ? [] : [c.toDataURL('image/jpeg', 0.88)]; }); }); }); }, // しまった絵がまだ無い漫画は その場で描く
    // 🧩 漫画の型（12-28）: 形だけをしまって使い回す。どの端末でも同じ棚（揃え の 発信/漫画の型）
    型の棚: function () { return 型棚 || (型棚 = 後読み係.みな(['塊/型の棚.js', '塊/漫画の型.js']).then(function () { var 棚 = window.型の棚.作る({ 読む: function () { return 覚.そろえて読む('漫画の型', null); }, 書く: function (x) { return 覚.そろえて書く('漫画の型', x); } }); 覚.そろったら(function (鍵々) { if (鍵々.indexOf('漫画の型') >= 0) 棚.読み直す(); }); return 棚; }).then(null, function (e) { 型棚 = null; throw e; })); },
    編: function (台, 外) { return Promise.all([window.四コマを用意(), 後読み係.読む('塊/漫画の編集.js', '漫画の編集'), 後読み係.読む('塊/コマに描く.js', 'コマに描く')]).then(function () { return window.漫画の編集(台, 外); }); }
  };
});

// 漫画を描く部品（塊/四コマ.js と その仲間）と字体の読みこみ。📣 発信 と 漫画の編集 が同じ所を使う。足す字 = これから描く字（字体を その分だけ取りに行く）
window.四コマを用意 = (function () {
  var 部 = null, 読んだ字 = {}, 決まり字 = '冒険者の宿で本当にあった小さな話からうちのAIたちの、ゆるい作り話です書いているのは宿みんなの掲示板レス宿の子旅の人うちの人間不在と8（）一言から書いたゆるい話書きこみ＞0123456789:・　？♪zz愛莉奈央ミストヒナタセツナゴウロジスイ宿と旅のうちの人間みんな（569）';
  function 部品() { return 部 || (部 = [['お外様の形'], ['漫画の顔'], ['正装の顔'], ['宿の背景'], ['うちの人間'], ['構図'], ['コマの絵'], ['よこ漫画'], ['四コマの絵', '四コマ'], ['場面の形']].reduce(function (p, x) { return p.then(function () { return 後読み係.読む('塊/' + (x[1] || x[0]) + '.js', x[0]); }); }, Promise.resolve()).then(null, function (e) { 部 = null; throw e; })); }
  function 字体(全) {
    var よ = /"組":"よこ"/.test(全 || '') ? 'よ' : '', 新 = Array.from(決まり字 + (全 || '')).filter(function (c) { return !読んだ字[よ + c]; }).join(''); if (!新) return Promise.resolve(); // よ = 横書きの4コマは 字体が別（BIZ UDGothic）
    return new Promise(function (ok) { var l = document.getElementById('hs-丸'); if (l) return ok(); l = document.createElement('link'); l.id = 'hs-丸'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Zen+Maru+Gothic:wght@700;900&family=BIZ+UDGothic:wght@400;700&display=swap'; l.onload = l.onerror = ok; document.head.appendChild(l); setTimeout(ok, 5000); }).then(function () {
      return document.fonts && document.fonts.load ? Promise.race([Promise.all([document.fonts.load('700 40px "Zen Maru Gothic"', 新), document.fonts.load('900 56px "Zen Maru Gothic"', 新)].concat(よ ? [document.fonts.load('700 50px "BIZ UDGothic"', 新), document.fonts.load('400 28px "BIZ UDGothic"', 新)] : [])).then(function () { Array.from(新).forEach(function (c) { 読んだ字[c] = 1; if (よ) 読んだ字[よ + c] = 1; }); }), new Promise(function (ok) { setTimeout(ok, 6000); })]).then(null, function () { }) : null; });
  }
  return function (足す字) { return Promise.all([字体(足す字), 部品()]).then(function () { window.コマの絵.読み口 = window.コマの絵を読む || null; return window.四コマの絵; }); };
})();
