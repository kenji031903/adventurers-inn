// 雑談の部屋 版1（12-22 ケンジ「みんなと話せる雑談グループチャット作りたい！」）
// ・司令室（仕事・@で呼び分け）とは別の部屋。宛先なしで話しかけると、話に合う1〜3人が返し、子どうしでも軽く掛け合う。名前を呼んだ子は必ず答える。
// ・速さと使う量: 1人ずつ呼ばず、みんなと雑談（宿の速い頭・Haiku）を1回だけ呼んで、出てくる子の台詞をまとめて書いてもらい、泡に分けて順に出す。
//   パソコンの愛莉・机・Duet・鈴の見張りは起こさない（預ける頼みを1つも持たない）。動くのはケンジが話した時だけ。答えている間に来た言葉は、次の1回にまとめる
// ・記録は 話の帳（門の倉）の 部屋:'雑談'。司令室や1対1の窓の「前の話」には入らない（チャットは 会話の部屋 の行だけを見る）。こちらも 雑談 の行だけを渡す。
//   返事は書き終わった形で1回だけ帳に入れる（途中の行を書かないので、門の書きこみは1行1回）。LINE の道具は借りていない（文は1文字も来ない）
// ・口調は 人柄 の「雑談」から借りる（ここには口調を書かない）
// ・サーバー（チャット/みんな）の台本は 愛莉・ミスト・奈央・ヒナタ の4人だけを「名前: 」で拾う。セツナもいるので「【名前】: 」で書いてもらい、ここで分ける（台本で返って来た時もそのまま出せる）
土台.塊を登録({ 名前: '雑談の部屋', 版: 'v1', 道具: ['雑談', '人柄', '口', '入力', '泡', '話', 'しまう', '画面', '鍵', '掲示板', '部品'], 席: 'なし', 聞く: ['話が増えた'], 出す: [] }, function (道具) {
  var 部屋 = '雑談', 子たち = ['愛莉', 'ミスト', '奈央', 'ヒナタ', 'セツナ'], 作る = 道具.部品.要, 聞き手 = [], 開いた = false, 借り手 = {};
  function 行々() { return 道具.話.全部().filter(function (x) { return x.部屋 === 部屋 && x.文; }); }

  // ---------- だれを呼んだか（@名前 か、文の中の名前）。@みんな・みんなは？ は全員
  var 名の形 = [['愛莉', /愛[莉理]|あいり/], ['ミスト', /ミスト|(?:^|[\s、。！？!?@＠])みすと/], ['奈央', /奈央|ナオ(?![ァ-ヴー])|(?:^|[\s、。！？!?@＠])なお(?=ちゃん|さん|は|も|って|、|。|！|？|!|\?|\s|$)/], ['ヒナタ', /ヒナタ|日向(?!ぼっこ)|ひなた(?!ぼっこ)/], ['セツナ', /セツナ|刹那|せつな(?!い|く|さ)/]];
  function 呼ばれた(文) {
    var t = String(文 || '').replace(/^＞ [^\n]*\n/, function (m) { return m.replace(/「[\s\S]*$/, '\n'); }); // 返信の引用は、だれへの返信か（名前）だけを見る
    if (/[@＠](?:みんな|全員)|(?:みんな|全員)(?:は|に聞|それぞれ|の意見)|1人ずつ|一人ずつ/.test(t)) return 子たち.slice();
    return 名の形.filter(function (x) { return x[1].test(t); }).map(function (x) { return x[0]; });
  }
  // 今回の人数: 呼ばれた子がいればその子たち（＋ひとこと足す子が1人いてもいい）。いなければ 1〜3人（2人が多め）
  function 人数を決める(呼) { if (呼.length) return Math.min(5, Math.max(呼.length, 呼.length === 1 && Math.random() < 0.4 ? 2 : 呼.length)); var r = Math.random(); return r < 0.35 ? 1 : r < 0.8 ? 2 : 3; }

  // ---------- 1回の頼みを組む。本文は1000字・前の話は12件×500字までしか宿が受けとらないので、決まりと口調と前の話は小分けにして 前 に入れる
  function 小分け(文, 字) { var 出 = [], 今 = ''; String(文).split('\n').forEach(function (l) { while (l.length > 字) { if (今) { 出.push(今); 今 = ''; } 出.push(l.slice(0, 字)); l = l.slice(字); } if (今 && 今.length + l.length + 1 > 字) { 出.push(今); 今 = l; } else 今 = 今 ? 今 + '\n' + l : l; }); if (今) 出.push(今); return 出; }
  var 決まり = '【雑談の部屋の決まり】\nここは宿のグループチャット。けんじと、愛莉・ミスト・奈央・ヒナタ・セツナの5人がいる（セツナも仲間。上の4人の決まりにセツナを足して読む）。\n' +
    '・書き方: 1行に1人「【名前】: セリフ」。名前は必ず【】で囲む（囲まない行は画面に出ない）。地の文・ト書き・記号の飾りは書かない。\n' +
    '・LINE のグループのように短く。1人1〜2文、60字まで。けんじの話にまず反応し、2人目からは前の子の言葉にも軽く乗る・つっこむ。同じ内容をくり返さない。質問は全員合わせて1つまで。\n' +
    '・聞かれないかぎりアドバイスや解決策は言わない。つらい話のときは茶化さず、まず受けとめる。\n' +
    '・作り話をしない: けんじとの思い出・約束・予定・けんじの体調や気持ちを勝手に決めない。知らないことは知っているふりをしない。自分の好みや、宿での今の小さなこと（お茶をいれている、剣をみがいている）は言ってよい。\n' +
    '・ここからは調べ物も作業もできない。「やっておくね」「調べておく」と言わない。仕事の頼みが来たら、司令室で言ってねと短く返す。';
  function 紹介たち() { return '【5人の話し方（混ぜない・まねしない）】\n' + 子たち.map(function (n) { var s = ''; try { s = 道具.人柄.雑談(n) || 道具.人柄.紹介(n) || ''; } catch (e) { } return '・' + n + ': ' + s; }).join('\n'); }
  function 一行(x) { return (x.だれ === 'けんじ' ? 'けんじ' : '【' + x.だれ + '】') + ': ' + String(x.文).replace(/\s*\n\s*/g, ' ').slice(0, 160); }
  function 頼みを組む(前の, 新しい, 呼, 人数, 念押し) {
    var 枠 = 小分け(決まり + '\n' + 紹介たち(), 490), 前文 = [], 字 = 0;
    for (var i = 前の.length - 1; i >= 0 && 前文.length < 16; i--) { var l = 一行(前の[i]); 字 += l.length + 1; if (字 > 1300) break; 前文.unshift(l); }
    if (前文.length) 枠 = 枠.concat(小分け('【これまでの雑談】\n' + 前文.join('\n'), 490));
    var 最近 = 前の.filter(function (x) { return 子たち.indexOf(x.だれ) >= 0; }).slice(-6).map(function (x) { return x.だれ; }), 静か = 子たち.filter(function (n) { return 最近.indexOf(n) < 0; });
    var 新文 = 新しい.map(function (x) { return String(x.文); }).join('\n').slice(-560);
    var 今回 = '【今回】' + (呼.length ? '呼ばれたのは ' + 呼.join('・') + '。' + (呼.length > 1 ? '全員が' : '') + '必ず答える。' : '') +
      (呼.length === 5 ? '5人が1行ずつ。' : '出るのは' + 人数 + '人' + (人数 > 1 ? '（多くて' + Math.min(4, 人数 + 1) + '行）' : '（1行）') + '。' + (呼.length ? '' : 'だれが出るかは、話に合う子で。')) +
      (!呼.length && 前文.length && 静か.length ? 'しばらく話していないのは ' + 静か.join('・') + '。話に合えば出してあげて。' : '') +
      (念押し ? '前の返事に ' + 念押し.join('・') + ' がいなかった。今度は ' + 念押し.join('・') + ' の行だけを書く。' : '') +
      '「【名前】: セリフ」の行だけを書く。\n【けんじの言葉】\n' + 新文;
    return { 本文: 今回, 前: 枠.slice(0, 12).map(function (t) { return { だれ: 'けんじ', 文: t }; }), みんな: true, 声: false };
  }

  // ---------- 返事を泡に分ける
  var 行の形 = /^[\s・*\-–\d.)）]*(?:[【〔\[（(]\s*(愛莉|愛理|ミスト|奈央|ナオ|ヒナタ|ひなた|セツナ|刹那)\s*[】〕\]）)]\s*[:：]?|(愛莉|愛理|ミスト|奈央|ナオ|ヒナタ|ひなた|セツナ|刹那)\s*[:：])\s*(.+)$/;
  var 名の直し = { 愛理: '愛莉', ナオ: '奈央', ひなた: 'ヒナタ', 刹那: 'セツナ' };
  function 整える(だれ, 文) {
    var t = String(文).replace(/\*\*/g, '').replace(/^[「『]([\s\S]*)[」』]$/, '$1').replace(/^\s*けんじ\s*[:：][\s\S]*$/, '').trim();
    t = t.replace(/(けんじ|ケンジ)(?:くん|君|さん|様|ちゃん)/g, '$1').replace(/けんじ|ケンジ/g, だれ === 'セツナ' ? 'ケンジ' : 'けんじ');
    if (t.length > 170) t = 道具.部品.文を整える(t.slice(0, 170));
    return t;
  }
  function 分ける(r, 呼, 上限) {
    var 出 = [], 生 = r && Array.isArray(r.台本) && r.台本.length ? r.台本.map(function (x) { return x.だれ + ': ' + x.文; }).join('\n') : String(r && r.文 || '');
    生.split('\n').forEach(function (l) {
      if (!l.trim()) return; var m = 行の形.exec(l);
      if (m) { var n = m[1] || m[2]; 出.push({ だれ: 名の直し[n] || n, 文: m[3] }); }
      else if (/^\s*けんじ\s*[:：]/.test(l) || /^\s*[（(【]/.test(l)) return; // ケンジの代わりに話した行・ト書きは出さない
      else if (出.length) 出[出.length - 1].文 += ' ' + l.trim();
      else 出.push({ だれ: 呼[0] || '愛莉', 文: l.trim() });
    });
    出 = 出.map(function (x) { return { だれ: x.だれ, 文: 整える(x.だれ, x.文) }; }).filter(function (x) { return x.文; });
    var まとめ = []; 出.forEach(function (x) { var 末 = まとめ[まとめ.length - 1]; if (末 && 末.だれ === x.だれ) { if (末.文 !== x.文) 末.文 += '\n' + x.文; } else まとめ.push(x); });
    // 多すぎる時は後ろから、呼ばれていない子を減らす
    while (まとめ.length > 上限) { var k = -1; for (var i = まとめ.length - 1; i >= 0; i--) if (呼.indexOf(まとめ[i].だれ) < 0) { k = i; break; } まとめ.splice(k < 0 ? まとめ.length - 1 : k, 1); }
    return まとめ;
  }

  // ---------- 送る → 1回呼ぶ → 帳に1回で入れる → 順に見せる
  var 中 = false, わけ = '', 隠し = {}, 見せ列 = Promise.resolve(), 残り = {}; // 残り: 答えている間に来た（まだ返事をもらっていない）ケンジの行の id
  function 返事待ちの行() {
    var L = 行々(), 出 = L.filter(function (x) { return 残り[x.id]; }); if (出.length) return { 前: L.filter(function (x) { return !残り[x.id]; }), 新: 出 };
    for (var i = L.length - 1; i >= 0 && L[i].だれ === 'けんじ'; i--) 出.unshift(L[i]); return { 前: L.slice(0, L.length - 出.length), 新: 出 };
  }
  function 送る(文) {
    文 = String(文 || '').trim(); if (!文) return;
    if (!道具.鍵.使える()) { わけ = '鍵がまだないよ。⚙ 設定 → 🔌 つながり を見てね'; 様子を描く(); return false; }
    if (文.length > 1000) { わけ = '1回に1000字までだよ。長い話は、分けて送ってね'; 様子を描く(); return false; }
    わけ = ''; var 呼 = 呼ばれた(文);
    道具.話.足す('けんじ', 文, { 部屋: 部屋, 宛先: 呼.length ? 呼 : null });
    話しかける();
  }
  function 頼む(組) { return 道具.口.呼ぶ(道具.道.みんなと雑談, 組, { ms: 45000 }).then(function (r) { if (!r || r.無 || (!r.文 && !(r.台本 || []).length)) throw new Error((r && r.わけ) || '返事がからっぽ'); return r; }); }
  function 話しかける() {
    if (中) return; var 待 = 返事待ちの行(); if (!待.新.length) return;
    中 = true; わけ = ''; 待.新.forEach(function (x) { 残り[x.id] = 1; }); 様子を描く();
    var 呼 = []; 待.新.forEach(function (x) { 呼ばれた(x.文).forEach(function (n) { if (呼.indexOf(n) < 0) 呼.push(n); }); });
    var 人数 = 人数を決める(呼), 上限 = 呼.length >= 4 ? 6 : Math.max(4, 呼.length), 最後の = 待.新[待.新.length - 1];
    頼む(頼みを組む(待.前, 待.新, 呼, 人数)).then(function (r) {
      var L = 分ける(r, 呼, 上限), いない = 呼.filter(function (n) { return !L.some(function (x) { return x.だれ === n; }); });
      if (!いない.length) return L;
      // 呼ばれた子が出てこなかった時だけ、その子の分をもう1回だけ頼む
      return 頼む(頼みを組む(待.前, 待.新, 呼, いない.length, いない)).then(function (r2) { return L.concat(分ける(r2, いない, 6).filter(function (x) { return いない.indexOf(x.だれ) >= 0; })); }, function () { return L; }).then(function (L2) {
        var まだ = いない.filter(function (n) { return !L2.some(function (x) { return x.だれ === n; }); }); if (まだ.length) わけ = まだ.join('・') + 'の返事が来なかったよ。もう一度呼んでみてね'; return L2;
      });
    }).then(function (L) {
      if (!L.length) throw new Error('返事の形がちがった');
      var 今 = Math.max(Date.now(), (最後の.時 || 0) + 1), 印 = 'z' + 今.toString(36), 鍵々 = L.map(function (x, i) { return 印 + '-' + i; });
      隠す(鍵々); 中 = false; 残り = {}; 行々().forEach(function (x) { if (x.だれ === 'けんじ' && (x.時 || 0) >= (最後の.時 || 0) && 待.新.every(function (y) { return y.id !== x.id; })) 残り[x.id] = 1; });
      道具.話.差し込む(L.map(function (x, i) { return { だれ: x.だれ, 文: x.文, 時: 今 + i, 部屋: 部屋, 写し: 鍵々[i] }; }));
      順に見せる(鍵々, L);
    }).catch(function (e) { 中 = false; わけ = '返事が来なかったよ（' + String(e && e.message || e).slice(0, 80) + '）'; 様子を描く(); });
  }
  function 隠す(鍵々) { 鍵々.forEach(function (k) { 隠し[k] = 1; }); }
  function 順に見せる(鍵々, L) {
    鍵々.forEach(function (k, i) {
      見せ列 = 見せ列.then(function () { return new Promise(function (ok) { setTimeout(ok, i === 0 ? 120 : 見えている() ? Math.min(2200, 650 + L[i].文.length * 28) : 0); }); }).then(function () { delete 隠し[k]; 描く(); 知らせる(); });
    });
    見せ列 = 見せ列.then(function () { 様子を描く(); if (返事待ちの行().新.length) 話しかける(); }); // 答えている間に来た言葉の分
  }

  // ---------- 面（チャットの右の話の所に出す）
  var 面 = document.createElement('section'); 面.className = 'ch-外面 zd-面';
  var 頭 = 作る('div', 'ch-外頭', 面), 戻 = 作る('button', 'ch-頭の戻る', 頭, '‹'); 戻.type = 'button'; 戻.setAttribute('aria-label', '部屋の一覧へ'); 戻.onclick = function () { if (借り手.戻る) 借り手.戻る(); };
  var 顔列 = 作る('div', 'zd-顔たち', 頭), 列 = 作る('div', 'ch-列 zd-列', 面);
  子たち.forEach(function (n) { var b = 作る('button', 'zd-顔', 顔列); b.type = 'button'; b.setAttribute('data-子', n); b.setAttribute('aria-label', n + 'を呼ぶ'); b.title = n + 'を呼ぶ'; b.onclick = function () { 名を入れる(n); }; });
  function 顔を描く() { [].forEach.call(顔列.children, function (b) { b.textContent = ''; b.appendChild(道具.泡.顔の丸(b.getAttribute('data-子'), { 大きさ: 32 })); 作る('span', 'zd-顔の名', b, b.getAttribute('data-子')); }); }
  var 様 = 作る('div', 'zd-様', 面); 様.hidden = true;
  var 最新ボ = 作る('button', 'ch-最新へ', 面); 最新ボ.type = 'button'; 最新ボ.hidden = true; 最新ボ.setAttribute('aria-label', 'いちばん新しい話へ');
  var 欄 = 道具.入力.欄を作る(面, { 名前: '雑談', 置き文: 'みんなに話す（名前を呼んでもいいよ）', 送る: 送る });
  function 名を入れる(n) { var e = 欄.欄, v = e.value, 印 = '@' + n + ' '; if (v.indexOf('@' + n) < 0) 欄.入れる(印 + v); e.focus(); e.dispatchEvent(new Event('input')); }
  var 新着 = 0, 出した = {};
  function 近いか() { return 列.scrollHeight - 列.scrollTop - 列.clientHeight < 120; }
  function 最新ボを描く() {
    var 遠い = 列.clientHeight > 0 && 列.scrollHeight - 列.scrollTop - 列.clientHeight > 160; if (!遠い) 新着 = 0;
    最新ボ.hidden = !遠い; if (!遠い) return; 最新ボ.textContent = 新着 ? '↓ 新着 ' + 新着 : '↓ 最新へ'; 最新ボ.toggleAttribute('data-新着', !!新着);
    最新ボ.style.bottom = Math.max(8, 面.getBoundingClientRect().bottom - 列.getBoundingClientRect().bottom + 12) + 'px';
  }
  最新ボ.onclick = function () { 新着 = 0; try { 列.scrollTo({ top: 列.scrollHeight, behavior: 'smooth' }); } catch (e) { 列.scrollTop = 列.scrollHeight; } 最新ボ.hidden = true; };
  var 針 = 0; 列.addEventListener('scroll', function () { if (!針) 針 = requestAnimationFrame(function () { 針 = 0; 最新ボを描く(); if (近いか()) 読んだ(); }); }, { passive: true });
  function 泡を足す(x) {
    出した[x.id] = 道具.泡.足す(列, x.だれ, x.文, { id: x.id, 時: x.時, 返信: function (だれ, 文) { var t = String(文 || '').replace(/\s+/g, ' ').trim(); 欄.返信を付ける(だれ + '「' + t.slice(0, 40) + (t.length > 40 ? '…' : '') + '」'); }, 円卓: 借り手.円卓へ ? function (だれ, 文) { 借り手.円卓へ(文); } : null });
  }
  // 足りない泡だけを足す。順が変わった（ほかの端末から前の時刻の行が来た）時だけ全部描き直す
  function 描く(全部, 目当て) {
    if (!開いた) return;
    var L = 行々().filter(function (x) { return !隠し[x.写し]; }), 近い = 近いか(), 上 = 列.scrollTop;
    var 今の = 全部 ? [] : [].map.call(列.querySelectorAll('.awa[data-id]'), function (e) { return e.getAttribute('data-id'); });
    var 頭の = 今の.length ? L.map(function (x) { return x.id; }).indexOf(今の[0]) : -1; L = L.slice(頭の >= 0 ? 頭の : 全部 && 目当て ? 0 : -120);
    if (全部 || 今の.some(function (id, i) { return !L[i] || L[i].id !== id; })) { 列.textContent = ''; 出した = {}; 今の = []; }
    if (!L.length) { if (!列.querySelector('.zd-空')) { var 空 = 作る('div', 'zd-空', 列); 作る('b', '', 空, '🍵 みんなの雑談の部屋'); 作る('p', '', 空, 'なんでも話しかけてね。話に合う子が1〜3人返すよ。'); 作る('p', '', 空, '名前を呼ぶか、上の顔を押すと、その子が必ず答えるよ。仕事の頼みは 🧭 司令室でね。'); } }
    else { var e = 列.querySelector('.zd-空'); if (e) e.remove(); var 既 = 列.querySelector('.ch-既読'); if (既) 既.remove(); }
    var 足した = 0; L.slice(今の.length).forEach(function (x) { 泡を足す(x); 足した++; });
    様子を描く();
    if (目当て && 出した[目当て]) { 列.scrollTop += 出した[目当て].el.getBoundingClientRect().top - 列.getBoundingClientRect().top - 8; 出した[目当て].el.classList.add('ch-見つけた'); setTimeout(function () { if (出した[目当て]) 出した[目当て].el.classList.remove('ch-見つけた'); }, 2200); }
    else if (全部 || 近い || (足した && L[L.length - 1].だれ === 'けんじ')) 列.scrollTop = 列.scrollHeight;
    else { 列.scrollTop = 上; if (足した && 今の.length) 新着 += 足した; }
    最新ボを描く(); 読んだ();
  }
  // 返事を待つ間は 既読 だけ（ケンジの決め: 返事が来るまで子の顔は出さない）。だめだった時・返事のないまま閉じた時は「もう一度」
  function 様子を描く() {
    var 既 = 列.querySelector('.ch-既読'), 待 = 返事待ちの行().新, 近い = 近いか();
    if (中 && 待.length) { if (!既) 作る('div', 'ch-既読', 列, '既読'); if (近い) 列.scrollTop = 列.scrollHeight; } else if (既) 既.remove();
    様.textContent = ''; var 古い待ち = !中 && 待.length && Date.now() - (待[待.length - 1].時 || 0) > 60000;
    様.hidden = !(わけ || 古い待ち); if (様.hidden) return;
    作る('span', '', 様, わけ || 'まだ返事をもらっていないよ');
    if (!中 && 待.length) { var b = 作る('button', 'zd-もう一度', 様, '🔁 もう一度'); b.type = 'button'; b.onclick = 話しかける; }
    else if (わけ) { var c = 作る('button', 'zd-もう一度', 様, '✕'); c.type = 'button'; c.setAttribute('aria-label', '閉じる'); c.onclick = function () { わけ = ''; 様子を描く(); }; }
  }

  // ---------- 既読と未読（端末をまたいで同じ。変わった時だけ15秒まとめて書く）
  var 既読 = +道具.しまう.そろえて読む('既読', 0) || 0, 既読の針 = 0, 既読の変え = false;
  function 見えている() { return 開いた && 面.isConnected && 列.clientHeight > 0 && !document.hidden && document.documentElement.hasAttribute('data-話す') && 道具.画面.今() === 'チャット'; }
  function 既読をしまう(今すぐ) { if (!既読の変え) return; clearTimeout(既読の針); var f = function () { 既読の変え = false; 道具.しまう.そろえて書く('既読', 既読); }; if (今すぐ) f(); else 既読の針 = setTimeout(f, 15000); }
  function 読んだ() { if (!見えている() || !近いか()) return; var L = 行々().filter(function (x) { return !隠し[x.写し]; }), t = L.length ? L[L.length - 1].時 || 0 : 0; if (t > 既読) { 既読 = t; 既読の変え = true; 既読をしまう(false); 知らせる(); } }
  道具.しまう.そろったら(function (鍵々) { if (鍵々.indexOf('既読') < 0) return; var g = +道具.しまう.そろえて読む('既読', 0) || 0; if (g > 既読) { 既読 = g; 知らせる(); } });
  document.addEventListener('visibilitychange', function () { if (document.hidden) 既読をしまう(true); else 読んだ(); });
  window.addEventListener('pagehide', function () { 既読をしまう(true); });
  if (typeof ResizeObserver === 'function') new ResizeObserver(function () { 最新ボを描く(); 読んだ(); }).observe(列);
  function 未読() { return 行々().filter(function (x) { return x.だれ !== 'けんじ' && (x.時 || 0) > 既読 && !隠し[x.写し]; }).length; }
  function 知らせる() { 聞き手.forEach(function (f) { try { f(); } catch (e) { } }); }
  道具.掲示板.聞く(道具.合図.話が増えた, function (d) {
    var 自分の = d && (d.まとめて ? (d.部屋たち || []).indexOf(部屋) >= 0 : d.行 && d.行.部屋 === 部屋); if (!自分の) return;
    描く(); 知らせる();
  });

  道具.雑談.預ける(Object.freeze({
    面: function () { return 面; },
    様子: function () { var L = 行々().filter(function (x) { return !隠し[x.写し]; }), 末 = L[L.length - 1]; return { 時: 末 ? 末.時 || 0 : 0, だれ: 末 ? 末.だれ : '', 文: 末 ? 末.文 : '', 未読: 未読() }; },
    // o = { 戻る(), 円卓へ(文), 目当て(行の id) }
    見せる: function (o) { o = o || {}; 借り手 = o; 開いた = true; 顔を描く(); 描く(true, o.目当て); },
    しまう: function () { 開いた = false; 列.textContent = ''; 出した = {}; 既読をしまう(true); },
    変わったら: function (f) { if (typeof f === 'function') 聞き手.push(f); }
  }));
});
