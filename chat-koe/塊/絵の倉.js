// ⚠ 機械が写した物。ここを直さない。本物は骨組みの棚の部品「絵の倉」（版 6e09d94021）。直すのも新しくするのも骨組みで: node dasu.js 取りこむ
(function (世) {
var 土台 = { 部品を置く: function (札, 作り) {
  var 借り = {}; (札.借りる || []).forEach(function (n) { Object.defineProperty(借り, n, { get: function () { return typeof module === 'object' && module.exports ? require('./' + n + '.js') : 世[n]; } }); });
  var 道具 = { 借り: 借り }, 物 = 作り(道具);
  if (typeof module === 'object' && module.exports) module.exports = 物; else 世[札.名前] = 物;
} };
// ==== ここから 部品の中身（そのまま） ====
// 絵の倉（棚）: 写真や動画を速く見せる
//   ・棚を3つに分けて数える（絵・動く服・ドライブの動画）。前は全部で80MBの1つの棚だったので、大きい動画を1本見ると 写真も服も全部追い出され、80MBを超える動画は自分も残らず毎回読み直していた
// 絵の倉（版1）: 重い絵（絵日記の写真など）を、この端末（スマホ）の中に置いておく、ただ1つの所。
// 置き場は ブラウザの Cache Storage（スマホなら スマホの中）。使えないときは、開いている間だけの覚えにする。
// 同じ絵は同じ blob URL を使い回す（ちらつきの決まり: 作り直さない）。
// 使い方: 借り.絵の倉.作る(道具)。道具 … しまう{ 読む・書く }、絵{ 預ける }、部品、設定{ 置く }、知らせ{ 出す }
// 売り物に: 使ってよい（素材なし・うちで書いた物）
土台.部品を置く({ 名前: '絵の倉', 役: '写真や動画を速く見せる', 道具: [] }, function () {
  var 言 = { 倉の名: '絵の倉', 場: 'ここ' }; // 作品ごとのちがいは ここへ渡す: 決める({ … })
  function 決める(o) { Object.assign(言, o); }
  function 作る(道具) {
  var 倉の名 = 言.倉の名, 頭 = 'https://絵の倉.invalid/';
  var 覚え = {}, 作り中 = {}, 目次 = 道具.しまう.読む('目次', []) || [];
  function 上限MB() { return +道具.しまう.読む('上限', 80) || 80; }
  var 数の上限 = 600;
  // 棚: 鍵の頭で決まる。上限は棚ごと（絵は ⚙ で選べる・服は 120MB・ドライブの動画は 600MB。端末の空きが少なければブラウザが断るので、その時は置かないだけ）
  function 棚の名(鍵) { return /^動く絵\/gh:/.test(鍵) ? '服' : /(^|\/)(秘密\/動画|書庫の動画)\//.test(鍵) ? '動画' : '絵'; }
  function 棚の上限(名) { return (名 === '服' ? 120 : 名 === '動画' ? 600 : 上限MB()) * 1048576; }
  function 倉() { try { return window.caches ? caches.open(倉の名) : Promise.resolve(null); } catch (e) { return Promise.resolve(null); } }
  function 所(鍵) { return 頭 + encodeURIComponent(String(鍵)); }
  function 目次を書く() { 道具.しまう.書く('目次', 目次); }
  function 見た(鍵, 大きさ) {
    目次 = 目次.filter(function (x) { return x[0] !== 鍵; });
    目次.push([鍵, 大きさ || 0, Date.now()]);
  }
  function 棚の中(名) { return 目次.filter(function (x) { return 棚の名(x[0]) === 名; }); }
  function 合計(名) { return (名 ? 棚の中(名) : 目次).reduce(function (a, x) { return a + (+x[1] || 0); }, 0); }
  function 減らす(c) {
    var 消す = [];
    ['絵', '服', '動画'].forEach(function (名) {
      var 中 = 棚の中(名), 量 = 合計(名), 上 = 棚の上限(名), 出 = {};
      while (中.length && (量 > 上 || 中.length > 数の上限)) { var x = 中.shift(); 量 -= +x[1] || 0; 出[x[0]] = 1; 消す.push(x[0]); }
      if (消す.length) 目次 = 目次.filter(function (y) { return !出[y[0]]; });
    });
    目次を書く();
    if (!c || !消す.length) return Promise.resolve();
    return Promise.all(消す.map(function (k) { if (覚え[k]) { try { URL.revokeObjectURL(覚え[k]); } catch (e) { } delete 覚え[k]; } return c.delete(所(k)).catch(function () { }); }));
  }
  function 取る(鍵, 作る) {
    鍵 = String(鍵 || '');
    if (!鍵) return Promise.resolve(null);
    if (覚え[鍵]) return Promise.resolve(覚え[鍵]);
    if (作り中[鍵]) return 作り中[鍵];
    var p = 倉().then(function (c) {
      return (c ? c.match(所(鍵)).catch(function () { return null; }) : Promise.resolve(null)).then(function (r) {
        if (r) return r.blob().then(function (b) { 見た(鍵, b.size); 目次を書く(); return b; });
        return Promise.resolve().then(作る).then(function (b) {
          if (!b) return null;
          見た(鍵, b.size);
          if (!c) { 目次を書く(); return b; }
          return c.put(所(鍵), new Response(b, { headers: { 'content-type': b.type || 'image/jpeg' } })).catch(function () { }).then(function () { return 減らす(c); }).then(function () { return b; });
        });
      });
    }).then(function (b) {
      delete 作り中[鍵];
      if (!b) return null;
      return (覚え[鍵] = URL.createObjectURL(b));
    }, function (e) { delete 作り中[鍵]; throw e; });
    作り中[鍵] = p;
    return p;
  }
  // しまう: 中身を新しい物に取りかえる（同じ鍵で作り直された絵。前の写しは残さない）。返すのは新しい場所
  function しまう(鍵, b) {
    鍵 = String(鍵 || ''); if (!鍵 || !b) return Promise.resolve(null);
    return 倉().then(function (c) { 見た(鍵, b.size); return c ? c.put(所(鍵), new Response(b, { headers: { 'content-type': b.type || 'image/jpeg' } })).catch(function () { }).then(function () { return 減らす(c); }) : 目次を書く(); }).then(function () {
      var 前 = 覚え[鍵]; 覚え[鍵] = URL.createObjectURL(b); if (前) setTimeout(function () { try { URL.revokeObjectURL(前); } catch (e) { } }, 60000); return 覚え[鍵];
    });
  }
  function あるなら(鍵) {
    鍵 = String(鍵 || ''); if (!鍵) return Promise.resolve(null);
    if (覚え[鍵]) return Promise.resolve(覚え[鍵]);
    return 倉().then(function (c) { return c ? c.match(所(鍵)) : null; }).then(function (r) { return r ? 取る(鍵, function () { return null; }) : null; }).catch(function () { return null; });
  }
  // 集める(o): 大きい物を切れ切れに読む。o = {読む(始め, 長さ) → Promise<{u: Uint8Array, 全体, 型}>, 切れ（1切れの大きさ）, 同時, 進み(割合), 全体（分かっていれば）, 上（これより大きければ null）}
  //   はじめの4切れは 切れ の大きさ、その後は倍（早く出したい頭は小さく、呼ぶ数は増やしすぎない）。大きさ（見込み）が分かっていれば、頭の2切れと いちばん後ろを一度に頼む
  //   （mp4 は 目次が後ろにある物が多く、後ろを読むまで始められないため）。分からなければ 1切れ目で全体の大きさが分かったら、残りを 同時 本ずつ読む。返すのは {約: Promise<Blob>, 部(始め) → Promise<{u, 始め, 全体, 型}>（その場所の切れを先に読む。流しながら見る時に使う）, やめる()}
  function 集める(o) {
    var 切れ = o.切れ || 1048576, 同時 = o.同時 || 5, 全体 = 0, 型 = '', 片 = {}, 走る = 0, 次 = 0, 数 = 0, 済 = 0, やめた = false, 決 = null, 断 = null;
    function 始点(i) { return i <= 4 ? i * 切れ : (2 * i - 4) * 切れ; }
    function 長(i) { return i < 4 ? 切れ : 2 * 切れ; }
    function 番目(位) { return 位 < 4 * 切れ ? Math.floor(位 / 切れ) : 4 + Math.floor((位 - 4 * 切れ) / (2 * 切れ)); }
    var 約 = new Promise(function (ok, ng) { 決 = ok; 断 = ng; }); 約.catch(function () { });
    function 失敗(e) { if (やめた) return; やめた = true; 断(e); }
    function 切れを読む(i) {
      return Promise.resolve().then(function () { return o.読む(始点(i), 長(i)); }).then(function (r) {
        if (!r || !r.u || !r.u.length) throw new Error('読めなかった');
        if (!全体) { 全体 = +r.全体 > 0 ? +r.全体 : r.u.length; 数 = 番目(全体 - 1) + 1; }
        if (i === 0 && r.型) 型 = r.型;
        var u = r.u, 要 = Math.min(長(i), 全体 - 始点(i)); if (要 <= 0) throw new Error('終わりの先'); if (i && u.length === 全体) u = u.subarray(始点(i));
        if (u.length < 要) throw new Error('途中で切れた');
        return u.length > 要 ? u.subarray(0, 要) : u;
      });
    }
    function 一つ(i, 見込み) {
      if (片[i]) return 片[i];
      走る++;
      var p = 片[i] = 切れを読む(i).catch(function (e) { if (やめた) throw e; return 切れを読む(i); }); // 1切れだけの失敗は、その切れだけ1回読み直す（全部をやり直さない）
      p.then(function () { 走る--; 済++; if (o.進み) try { o.進み(済 / 数); } catch (e) { } 回す(); }, function (e) { 走る--; if (見込み) { delete 片[i]; 回す(); } else 失敗(e); });
      return p;
    }
    function 回す() {
      if (やめた || !全体) return;
      if (o.上 && 全体 > o.上) { やめた = true; return 決(null); }
      while (走る < 同時 && 次 < 数) { if (!片[次]) 一つ(次); 次++; }
      for (var j = 0; j < 次 && 走る < 同時; j++) if (!片[j]) 一つ(j);
      if (済 >= 数) { やめた = true; Promise.all(Object.keys(片).map(Number).filter(function (i) { return i < 数; }).sort(function (a, b) { return a - b; }).map(function (i) { return 片[i]; })).then(function (us) { 決(new Blob(us, { type: 型 || o.型 || 'application/octet-stream' })); }, 断); }
    }
    一つ(0);
    var 見込 = o.大きさ > 0 ? 番目(o.大きさ - 1) : 0; if (見込 > 0) { 一つ(1, true); if (見込 > 1) 一つ(見込, true); }
    return {
      約: 約, やめる: function () { 失敗(new Error('やめた')); },
      部: function (始め) {
        return Promise.resolve(片[0] || 一つ(0)).then(function () {
          var i = 番目(始め); if (始め >= 全体) return { u: new Uint8Array(0), 始め: 始め, 全体: 全体, 型: 型 };
          return (片[i] || 一つ(i)).then(function (u) { return { u: u.subarray(始め - 始点(i)), 始め: 始め, 全体: 全体, 型: 型 || o.型 || '' }; });
        });
      }
    };
  }
  // 流して見る(video, 鍵, o): ドライブの動画を、全部届くのを待たずに 届いた分から見る。o は 集める と同じ（＋ 誤り(e)・出た()）
  //   端末にあればすぐそれを。無ければ 見張り役（sw.js の _nagashi/）を通して <video> が欲しい場所を聞いてくるたびに その切れを渡し、裏で残りも読んで倉にしまう。
  //   見張り役がまだいない・流せない形の時は、前と同じ「全部届いてから」。返すのは やめる()
  //   途中で閉じても、残りは裏で読み終えて倉にしまう（前と同じ）。読んでいる途中でまた開いたら、その続きにつなぐ（頭から読み直さない）
  var 流し中 = {}, 集め中 = {}, 控え = {}; // 控え: 途中で切れた1本の、もう届いた切れ {鍵: {始め:長さ → 返事}}。次に読む時は そこから
  function 集め始める(鍵, o) {
    if (集め中[鍵]) return 集め中[鍵];
    var 控 = 控え[鍵] || {}; 控え = {}; 控え[鍵] = 控;
    var 新 = 集め中[鍵] = 集める(Object.assign({}, o, {
      読む: function (始め, 長さ) { var k = 始め + ':' + 長さ; return 控[k] ? Promise.resolve(控[k]) : Promise.resolve(o.読む(始め, 長さ)).then(function (r) { 控[k] = r; return r; }); },
      進み: function (p) { 新.割 = p; if (新.進み) 新.進み(p); if (新.保存の進み) 新.保存の進み(p); } }));
    新.全部 = 新.約.then(function (b) { return b ? 取る(鍵, function () { return b; }) : null; });
    新.全部.then(function () { delete 集め中[鍵]; delete 控え[鍵]; }, function () { delete 集め中[鍵]; setTimeout(function () { if (控え[鍵] === 控 && !集め中[鍵]) delete 控え[鍵]; }, 600e3); }); return 新;
  }
  // まるごと(鍵, o): 1本ぜんぶ（保存のため）。端末にあればそれ、流している途中なら その続きにつなぐ。切れたら 届いた分は残して3回まで続きから。返すのは 場所（URL）
  function まるごと(鍵, o, 回) {
    回 = 回 || 0; return あるなら(鍵).then(function (u) {
      if (u) { if (o.進み) o.進み(1); return u; }
      var 集 = 集め始める(鍵, o); 集.保存の進み = o.進み; if (o.進み && 集.割) o.進み(集.割);
      return 集.全部.then(function (u2) { if (!u2) throw { わけ: '大きすぎて、' + 言.場 + 'の中では保存できないよ', 止: true }; return u2; });
    }).catch(function (e) { if (e && e.止) throw e; if (回 >= 2) throw { わけ: '電波が切れたみたい。もう一度押すと続きから読むよ' }; return new Promise(function (ok) { setTimeout(ok, 1500 * (回 + 1)); }).then(function () { return まるごと(鍵, o, 回 + 1); }); });
  }
  try { navigator.serviceWorker.addEventListener('message', function (m) {
    var d = m.data, 線 = m.ports && m.ports[0]; if (!d || !d.流し || !線) return; var g = 流し中[d.流し]; if (!g) return 線.postMessage({ だめ: true });
    g.部(+d.始め || 0).then(function (r) { var b = r.u.slice().buffer; 線.postMessage({ u: b, 全体: r.全体, 型: r.型 }, [b]); }, function () { 線.postMessage({ だめ: true }); });
  }); } catch (e) { }
  function 流して見る(v, 鍵, o) {
    var やめた = false, 集 = null, 番号 = '';
    function 動かす() { try { var p = v.play(); if (p && p.catch) p.catch(function () { }); } catch (e) { } }
    function 誤り(e) { if (!やめた && o.誤り) o.誤り(e); }
    v.addEventListener('playing', function () { if (!やめた && o.出た) o.出た(); }, { once: true });
    あるなら(鍵).then(function (u) {
      if (やめた) return; if (u) { v.src = u; 動かす(); return; }
      集 = 集め始める(鍵, o); 集.進み = o.進み; var 全部 = 集.全部, 流れた = false;
      if (navigator.serviceWorker && navigator.serviceWorker.controller) {
        番号 = Date.now().toString(36) + Math.random().toString(36).slice(2, 8); 流し中[番号] = 集; 流れた = true;
        v.addEventListener('error', function () { if (!流れた || やめた) return; 流れた = false; 全部.then(function (u2) { if (!やめた && u2) { var t = v.currentTime; v.src = u2; if (t > 1) v.addEventListener('loadedmetadata', function () { try { v.currentTime = t; } catch (e) { } }, { once: true }); 動かす(); } }, 誤り); });
        v.src = '_nagashi/' + 番号; 動かす();
      }
      全部.then(function (u2) { if (やめた || 流れた) return; if (!u2) return 誤り(new Error('大きすぎる')); if (v.getAttribute('src') !== u2) { v.src = u2; 動かす(); } }, 誤り);
    }).catch(誤り);
    return function () { if (やめた) return; やめた = true; if (番号) delete 流し中[番号]; if (集) 集.進み = null; try { v.pause(); } catch (e) { } v.removeAttribute('src'); try { v.load(); } catch (e) { } };
  }
  function 様子(前) { function 量(名) { return Math.round(合計(名) / 104857.6) / 10; } return { 棚: { 絵: 量('絵'), 服: 量('服'), 動画: 量('動画') }, 数: 目次.length, 大きさMB: Math.round(合計() / 104857.6) / 10, 上限MB: 上限MB(), 端末に置ける: !!window.caches, 鍵たち: 前 ? 目次.map(function (x) { return x[0]; }).filter(function (k) { return k.indexOf(前) === 0; }) : undefined }; } // 前（鍵の頭）を渡すと、その頭で始まる鍵も返す（版4: 絵日記の抜けた写真を探す）
  function 空にする() {
    Object.keys(覚え).forEach(function (k) { try { URL.revokeObjectURL(覚え[k]); } catch (e) { } });
    覚え = {}; 目次 = []; 目次を書く();
    try { if (window.caches) return caches.delete(倉の名).then(function () { return true; }); } catch (e) { }
    return Promise.resolve(true);
  }
  道具.絵.預ける({ 取る: 取る, しまう: しまう, あるなら: あるなら, 集める: 集める, 流して見る: 流して見る, まるごと: まるごと, 様子: 様子, 空にする: 空にする });

  // ⚙ 設定の段: 置いてある量・上限・空にする
  var 部 = 道具.部品, 字 = null;
  function 描く() { if (!字) return; var s = 様子(); 字.textContent = (s.端末に置ける ? 'この端末に ' : '開いている間だけ ') + '絵 ' + s.棚.絵 + 'MB（上限 ' + s.上限MB + 'MB）・動く服 ' + s.棚.服 + 'MB・ドライブの動画 ' + s.棚.動画 + 'MB'; }
  var 段 = 道具.設定.置く({ 名前: '絵の倉', 絵: '🖼', 見えた: 描く });
  部.様子(段, '絵日記の写真などの重い絵を、2回目からは端末の中から出すよ。上限を超えたら古い順に消すの。');
  字 = 部.様子(段, '');
  var 帯 = 部.帯(段);
  [40, 80, 160].forEach(function (mb) { 部.ボタン(帯, { 字: '上限 ' + mb + 'MB', 形: '小', 押す: function () { 道具.しまう.書く('上限', mb); 倉().then(減らす).then(描く); } }); });
  部.ボタン(帯, { 字: '空にする', 絵: '🧹', 形: '危', 押す: function () { 空にする().then(function () { 描く(); 道具.知らせ.出す('絵の倉を空にしたよ'); }); } });
  描く();
  }
  return { 作る: 作る, 決める: 決める };
});
// ==== ここまで ====
})(typeof window === 'object' ? window : this);
// つなぎ（部品表.json に書いてある、この作品だけの分。物 = 上の部品）
(function (物) {
物.決める({ 倉の名: 'chat-koe-絵', 場: '宿' }); 土台.塊を登録({ 名前: '絵の倉', 版: 'v6', 道具: ['絵', '設定', '部品', 'しまう', '知らせ'], 席: 'なし', 聞く: [], 出す: [] }, function (道具) { 物.作る(道具); });
})(typeof module === 'object' && module.exports ? module.exports : window.絵の倉);
