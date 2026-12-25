// 発信（版2: X だけ・毎日1本・1週間分をまとめてOK・束は受け渡し箱から自分で取りこむ）2026-12-23 セツナ（けんじ「自動で文章を作る仕組み」「タイマー形式にもしておいてほしい」）: 下書きがたまり、見て「出す」を押すと、決めた曜日と時間に X とインスタへ1本ずつ出る。
//  ・ここは入口だけ（起動を重くしない）。画面の中身 塊/発信_中.js は、窓を初めて開いた時に読む
//  ・作る・ためる・出すのは、門の /_hasshin（yado-hasshin.js）の1か所だけ
土台.塊を登録({ 名前: '発信', 版: 'v3', 道具: ['席', '画面', '口', '部品', '小窓', 'しまう', '知らせ', '裏口', '掲示板'], 席: 'ページ', 聞く: [], 出す: ['作業場で開く'] }, function (道具) {
  var 面 = null, 読み中 = false;
  var 箱 = 道具.席.ページ({ 名前: '発信', 絵: '📣', 見えた: 開いた });
  var 中 = 道具.部品.中(箱);
  function 開いた() {
    if (面) return 面.見えた();
    if (読み中) return; 読み中 = true;
    中.textContent = ''; 道具.部品.空(中, '下書きを出しているよ…');
    var s = document.createElement('script'); s.async = true; s.src = 宿の住所('塊/発信_中.js');
    s.onload = function () { 読み中 = false; if (typeof window.発信の中 !== 'function') return だめ(); 中.textContent = ''; 面 = window.発信の中(道具, 中); 面.見えた(); };
    s.onerror = function () { 読み中 = false; だめ(); };
    document.head.appendChild(s);
  }
  function だめ() { 中.textContent = ''; 道具.部品.空(中, '読みこめなかったよ'); 道具.部品.ボタン(中, { 字: 'もう一度', 絵: '🔄', 押す: 開いた }); }
  // ---------- 作業場で開く品（12-25 けんじ「Xの漫画あるじゃん？　そこも開けるようにしたいね」）。直す所は作業場の1つだけで、📣 は並べる・まとめてOK・予約。中身は この倉のまま、出し入れだけを渡す
  //  window.編集の品.漫画 = { 名, 絵, 一覧() → [{id, 名, 小, 絵か}], 開く(id) → 中身の文字, しまう(id, 編, 頼み[]) , 編(台, 外) → 塊/漫画の編集.js }
  // 元の場面 が 'null' = いまは絵が付いていない下書き（前に外した場面の控えが倉にあっても、付いていない方で見る）
  // 写 = ＋ で足した画像（{印}。中身は作業場の端末と倉の両方に）。漫位 = 漫画が何枚目か
  function 漫あり(x) { return !!x.中.場面 || (x.中.絵 || []).some(function (q) { return !q.写; }); }
  function 写々(x) { return (x.中.絵 || []).filter(function (q) { return q.写; }).map(function (q) { return { 印: q.印 }; }); }
  function 写の形(x) { var 写 = 写々(x), 位 = (x.中.絵 || []).findIndex(function (q) { return !q.写; }); return 写.length ? Object.assign({ 写: 写 }, 位 > 0 ? { 漫位: 位 } : {}) : {}; }
  function 元に(x) { return { 絵: x.中.絵 || null, 写: JSON.stringify(写の形(x)), 漫絵: (x.中.絵 || []).some(function (q) { return !q.写; }), 場面: JSON.stringify(漫あり(x) ? x.場面元 || x.中.場面 || null : null) }; }
  var 元々 = {}; function 呼ぶ(d) { return 道具.口.発信(d).then(function (r) { if (r && r.わけ && !r.id) throw r; return r; }); }
  function 中身に(x) { var b = x.場面元 || x.中.場面; return JSON.stringify(Object.assign(b && 漫あり(x) ? { 文: x.中.文, 場面: b } : { 文: x.中.文 }, 写の形(x))); }
  window.編集の品 = window.編集の品 || {}; window.編集の品.漫画 = {
    名: 'Xの下書きと漫画', 絵: '🎞',
    一覧: function () { return 呼ぶ({ 様子: true }).then(function (r) { return r.下書き.concat(r.並び).filter(function (x) { return x.先 === 'X'; }).map(function (x, i) { var b = x.場面元 || x.中.場面; return { id: x.id, 名: (b && b.題) || x.中.文.split('\n')[0].slice(0, 24), 小: (x.状 === '並び' ? 'OKずみ' : (i + 1) + '本目') + (x.角 ? '・' + x.角 : ''), 絵か: !!b && 漫あり(x) || 写々(x).length > 0, 直した: !!x.直した }; }); }); },
    開く: function (id) { return 呼ぶ({ 様子: true }).then(function (r) { var x = r.下書き.concat(r.並び, r.途中).filter(function (y) { return y.id === +id; })[0]; if (!x) throw { わけ: 'その下書きはもうないよ' }; 元々[x.id] = 元に(x); return 中身に(x); }); },
    // 直したら 📣 の同じ場所の文と絵が替わり、OK の印は外れる。漫画が変わっていなければ 絵は送り直さない
    付いた絵: function (id) { var 印々 = ((元々[+id] || {}).絵 || []).map(function (q) { return q.印; }); return 呼ぶ({ 絵を見る: +id }).then(function (r) { var o = {}; (r.絵 || []).forEach(function (e, i) { if (印々[i]) o[印々[i]] = e; }); return o; }); },
    しまう: function (id, 編, 頼み, 写を読む) { var o = JSON.parse(編.見る()), 元 = 元々[id] || {}, 写形 = o.写 && o.写.length ? Object.assign({ 写: o.写.map(function (w) { return { 印: w.印 }; }) }, o.場面 && o.漫位 > 0 ? { 漫位: Math.min(o.漫位, o.写.length) } : {}) : {}, 写変 = JSON.stringify(写形) !== (元.写 || '{}'), 変 = o.場面 && (JSON.stringify(o.場面) !== 元.場面 || 写変 && !元.漫絵), 外 = !o.場面 && !!元.場面 && 元.場面 !== 'null'; /* 外 = 付いていた漫画を外した */ var 有 = {}; (元.絵 || []).forEach(function (q) { 有[q.印] = 1; }); return Promise.all([変 ? 編.絵にする() : null].concat(写変 ? (o.写 || []).map(function (w) { return 有[w.印] ? { 印: w.印 } : 写を読む(w.印).then(function (e) { if (!e) throw { わけ: '足した画像が この端末に見つからないよ。もう一度 選んでね' }; return { 印: w.印, e: e }; }); }) : [])).then(function (a) { var 絵 = a[0]; return 呼ぶ({ 直す: { id: +id, 写: 写変 ? a.slice(1) : undefined, 漫位: 写変 ? 写形.漫位 || 0 : undefined, 中: 元.絵 && !変 && !外 ? { 文: o.文, 絵: 元.絵 } : { 文: o.文 }, 場面: 変 ? o.場面 : undefined, 外: 外 || undefined, 絵: 絵 || undefined, 頼: 頼み || [] } }); }).then(function (r) { 元々[id] = 元に(r); if (変) 元々[id].場面 = JSON.stringify(o.場面); if (面) 面.見えた(); return r; }); },
    編: function (台, 外) { return Promise.all([window.四コマを用意(), window.漫画の編集 ? null : new Promise(function (ok, ng) { var e = document.createElement('script'); e.src = 宿の住所('塊/漫画の編集.js'); e.onload = ok; e.onerror = function () { ng(new Error('漫画の編集が読めない')); }; document.head.appendChild(e); })]).then(function () { return window.漫画の編集(台, 外); }); }
  };
});

// 漫画を描く部品（塊/四コマ.js と その仲間）と字体の読みこみ。📣 発信 と 漫画の編集 が同じ所を使う。足す字 = これから描く字（字体を その分だけ取りに行く）
window.四コマを用意 = (function () {
  var 部 = null, 読んだ字 = {}, 決まり字 = '冒険者の宿で本当にあった小さな話からうちのAIたちの、ゆるい作り話です書いているのは宿みんなの掲示板レス宿の子旅の人うちの人間不在と8（）一言から書いたゆるい話書きこみ＞0123456789:・　？♪zz愛莉奈央ミストヒナタセツナゴウロジスイ宿と旅のうちの人間みんな（569）';
  function 足す(道) { return new Promise(function (ok, ng) { var e = document.createElement('script'); e.async = true; e.src = 宿の住所('塊/' + 道); e.onload = ok; e.onerror = function () { ng(new Error('四コマの部品が読めない')); }; document.head.appendChild(e); }); }
  function 部品() { return 部 || (部 = [['お外様の形'], ['漫画の顔'], ['正装の顔'], ['宿の背景'], ['うちの人間'], ['構図'], ['四コマの絵', '四コマ'], ['場面の形']].reduce(function (p, x) { return p.then(function () { return window[x[0]] ? null : 足す((x[1] || x[0]) + '.js'); }); }, Promise.resolve()).then(null, function (e) { 部 = null; throw e; })); }
  function 字体(全) {
    var 新 = Array.from(決まり字 + (全 || '')).filter(function (c) { return !読んだ字[c]; }).join(''); if (!新) return Promise.resolve();
    return new Promise(function (ok) { var l = document.getElementById('hs-丸'); if (l) return ok(); l = document.createElement('link'); l.id = 'hs-丸'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Zen+Maru+Gothic:wght@700;900&display=swap'; l.onload = l.onerror = ok; document.head.appendChild(l); setTimeout(ok, 5000); }).then(function () {
      return document.fonts && document.fonts.load ? Promise.race([Promise.all([document.fonts.load('700 40px "Zen Maru Gothic"', 新), document.fonts.load('900 56px "Zen Maru Gothic"', 新)]).then(function () { Array.from(新).forEach(function (c) { 読んだ字[c] = 1; }); }), new Promise(function (ok) { setTimeout(ok, 6000); })]).then(null, function () { }) : null; });
  }
  return function (足す字) { return Promise.all([字体(足す字), 部品()]).then(function () { return window.四コマの絵; }); };
})();
