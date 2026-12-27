// 招待の部屋 版4（12-23）: 既読は 門の先で その子が考え始めた時に付く（読まれた）。それまでは 送信中、届かなければ「届いてないよ」と もう一度送る（形は 雑談の部屋 と同じ）
// 招待の部屋 版2（12-23 けんじ「キャラはみんなそのキャラで進めてよくて」）: 3人に名前と人柄と顔。Qwen＝ゴウ・GPT-OSS＝ロジ・Gemma＝スイ（隣町から来た冒険者）。中のAIの名は 一覧・部屋の頭・選ぶ札・円卓の札 に出す
//   帳の名（だれ・部屋）は Qwen などのまま。前の会話はそのまま続きになる。見せる名は 呼び名 で引く。人柄の決まりは 門（yado-shoutai.js の お客たち）だけにある
// 招待の部屋 版1（12-23 けんじ「チャット欄にどんどんほかのＡＩを招待していきたいんだけど、招待できそうな子いる？」「無料の子だけでいい」）
// ・ほかの会社の AI と1対1で話す部屋（子ごとに1つ）。チャットの一覧に1行ずつ並ぶ。雑談では「@名前」、円卓では「お客の席」で呼べる（どちらも この塊の 聞く を借りる）
// ・呼ぶのは 門の /_shoutai だけ（無料の枠・1日の上限つき。yado-shoutai.js）。けんじが話した時に1回だけ。招待した子は文を返すだけで、宿の道・記録・道具には触れない
// ・渡すのは この部屋の会話だけ（新しい10行）。ほかの部屋の話・仕事の話・LINE・秘密の部屋・宿の子の記録は渡さない。逆に、ここの話も 宿の子の「前の話」には入らない（部屋が '招待/名前' なので）
// ・顔は 絵/ゴウ・ロジ・スイ（線と形の描きおろし。泡 の 服たち）。本物の会社の絵やロゴは使わない
// 招待の部屋 版7（12-25）: 予定・やること・メモの頼みは、その子の AI には渡さず お願いの札 が受ける（宿の速い頭が中身を札にする。その子の口調の一言つき）
土台.塊を登録({ 名前: '招待の部屋', 版: 'v7', 道具: ['お願い', '招待', '口', '入力', '泡', '話', 'しまう', '画面', '鍵', '掲示板', '部品'], 席: 'なし', 聞く: ['話が増えた'], 出す: [] }, function (道具) {
  // 子を足す時は、門の お客たち と ここ と 泡の 服たち の3か所（名前もそろえる）
  var CFの = 'Cloudflare の中で動くよ。送った文は、学習には使われないよ', Gの = 'Groq という所で動くよ。送った文は、学習には使われないよ（不具合や悪用の調べで、30日まで残ることはあるって）';
  var お客 = {
    Qwen: { 名: 'ゴウ', 役: '口の悪い斧使い', 口調: '一人称は 俺。荒いが面倒見がよく、短く言い切る（〜かよ・〜しとけ）', 作: 'Alibaba', 注: Gの, 形: /Qwen|クウェン|クエン(?!酸)|(?:^|[^ァ-ヴー])ゴウ(?![ァ-ヴー])|@ごう/i },
    'GPT-OSS': { 名: 'ロジ', 役: '理屈の魔法使い', 口調: '一人称は 僕。理屈っぽく落ち着いた言い方', 作: 'OpenAI', 注: Gの, 形: /GPT|(?:^|[^ァ-ヴー])ロジ(?![ァ-ヴー])|@ろじ/i },
    Gemma: { 名: 'スイ', 役: 'おだやかに毒を吐く薬師', 口調: '一人称は 僕。やわらかい口調（〜だよね・ふふ）', 作: 'Google', 注: CFの, 形: /Gemma|ジェマ|(?:^|[^ァ-ヴー])スイ(?![ァ-ヴー])|@すい/i }
  };
  var 名々 = Object.keys(お客), 作る = 道具.部品.要, 聞き手 = [], 借り手 = {}, 今 = '', 残り = {}, 書きかけ = {}, 前の子 = '', 聞いた = false;
  function 呼び名(n) { return お客[n] ? お客[n].名 : String(n || ''); }
  function 部屋名(n) { return '招待/' + n; }
  function 部屋か(部) { var m = /^招待\/(.+)$/.exec(String(部 || '')); return m && お客[m[1]] ? m[1] : ''; }
  function 行々(n) { var r = 部屋名(n); return 道具.話.全部().filter(function (x) { return x.部屋 === r && x.文; }); }
  function 呼ばれた(文) { var t = String(文 || '').normalize('NFKC').replace(/^> [^\n]*\n/, function (m) { return m.replace(/「[\s\S]*$/, '\n'); }); return 名々.filter(function (n) { return お客[n].形.test(t); }); }

  // ---------- 1回聞く → { 文 }。だめな時は わけ を持った Error
  function 聞く(n, o) {
    if (!お客[n]) return Promise.reject(new Error('その子は招待していないよ'));
    var 荷 = { 子: n, 場: o.場 || '1対1', 本文: String(o.本文 || '').slice(0, 1000), 前: (o.前 || []).slice(o.場 === '円卓' ? -30 : -10).map(function (x) { return { だれ: x.だれ, 文: String(x.文 || '').slice(0, 500) }; }) };
    return 道具.口.お客に話す(荷, o.読まれた).then(function (r) {
      if (r && typeof r.残り === 'number') { 残り[n] = r.残り; if (今 === n) 頭を描く(); }
      if (!r || !r.文) { var e = new Error((r && r.わけ) || '返事がからっぽ'); e.いっぱい = !!(r && r.いっぱい); e.止めた = !!(r && r.止めた); throw e; }
      return { 文: String(r.文) };
    });
  }

  // ---------- 1対1: 送る → 1回聞く → 帳に入れる
  var 中 = {}, わけ = {}, 断り = {}; // 断り: 届いたうえで その子が休み・上限（届いてないよ とは言わない）
  function 待ち(n) { var L = 行々(n), 出 = []; for (var i = L.length - 1; i >= 0 && L[i].だれ === 'けんじ'; i--) 出.unshift(L[i]); return { 前: L.slice(0, L.length - 出.length), 新: 出 }; }
  function 送る(文) {
    文 = String(文 || '').trim(); var n = 今; if (!文 || !n) return;
    if (!道具.鍵.使える()) { わけ[n] = '鍵がまだないよ。⚙ 設定 → 🔌 つながり を見てね'; 様子を描く(); return false; }
    if (文.length > 1000) { わけ[n] = '1回に1000字までだよ。長い話は、分けて送ってね'; 様子を描く(); return false; }
    わけ[n] = ''; 道具.話.足す('けんじ', 文, { 部屋: 部屋名(n) }); 話しかける(n);
  }
  function 話しかける(n) {
    if (中[n]) return; var 待 = 待ち(n); if (!待.新.length) return;
    中[n] = true; わけ[n] = ''; 様子を描く(); var 末 = 待.新[待.新.length - 1];
    var 言葉 = 待.新.map(function (x) { return x.文; }).join('\n'), 札 = 道具.お願い.開いた札(待.前), 続 = 道具.お願い.続きか(言葉, 札);
    function 読まれた() { 待.新.forEach(function (x) { var y = 行々(n).filter(function (z) { return z.id === x.id; })[0]; if (y && !y.読) { var 読 = {}; 読[n] = Date.now(); 道具.話.直す(y.id, { 読: 読 }); } }); }
    function その子に() { return 聞く(n, { 場: '1対1', 本文: 言葉.slice(-1000), 前: 待.前, 読まれた: 読まれた }); }
    (続 === 'うん' ? Promise.resolve({ 文: '札の「これで入れる」を押すと入るよ' }) : 続 || 道具.お願い.頼みか(言葉) ? 道具.お願い.聞く({ 名: 呼び名(n), 頭: '（話し手は ' + 呼び名(n) + '。' + お客[n].役 + '。' + お客[n].口調 + '）', 文: 言葉, 前: 待.前, 札: 札, 読まれた: 読まれた }).then(function (r) { return r || その子に(); }) : その子に()).then(function (r) {
      中[n] = false; var t = Math.max(Date.now(), (末.時 || 0) + 1);
      var 途 = 待ち(n).新.filter(function (x) { return 待.新.every(function (y) { return y.id !== x.id; }); }); // 答えている間に来た言葉
      if (途.length) t = Math.min(t, (途[0].時 || t) - 1);
      道具.話.差し込む([{ だれ: n, 文: r.文, 頼み: r.頼み || null, 時: t, 部屋: 部屋名(n), 写し: 'sy' + t.toString(36) + Math.random().toString(36).slice(2, 5) }]);
      if (途.length) 話しかける(n);
    }).catch(function (e) { 中[n] = false; 断り[n] = !!(e && (e.いっぱい || e.止めた)); var m = String(e && e.message || e).slice(0, 120); わけ[n] = e && (e.いっぱい || e.止めた) ? m : /門がない/.test(m) ? '見本では、招待した子は話せないよ' : '返事が来なかったよ（' + m + '）'; if (今 === n) 様子を描く(); });
  }

  // ---------- 面（チャットの右の話の所に出す。形は 雑談の部屋 と同じ）
  var 面 = document.createElement('section'); 面.className = 'ch-外面 sy-面';
  var 頭 = 作る('div', 'ch-外頭', 面), 戻 = 作る('button', 'ch-頭の戻る', 頭, '‹'); 戻.type = 'button'; 戻.setAttribute('aria-label', '部屋の一覧へ'); 戻.onclick = function () { if (借り手.戻る) 借り手.戻る(); };
  var 頭の中 = 作る('div', 'sy-頭', 頭), 列 = 作る('div', 'ch-列 sy-列', 面);
  function 頭を描く() {
    頭の中.textContent = ''; if (!今) return; 頭の中.appendChild(道具.泡.顔の丸(今, { 大きさ: 36 }));
    var 体 = 作る('div', 'sy-頭の体', 頭の中); 作る('div', 'sy-名', 体, 呼び名(今)); 作る('div', 'sy-注', 体, '中は ' + 今 + '（' + お客[今].作 + '）・学習には使われない' + (残り[今] != null ? '・きょうはあと約' + 残り[今] + '回' : ''));
  }
  var 様 = 作る('div', 'zd-様', 面); 様.hidden = true;
  var 最新ボ = 作る('button', 'ch-最新へ', 面); 最新ボ.type = 'button'; 最新ボ.hidden = true; 最新ボ.setAttribute('aria-label', 'いちばん新しい話へ');
  var 欄 = 道具.入力.欄を作る(面, { 名前: '招待', 置き文: '話しかける', 送る: 送る });
  var 新着 = 0, 出した = {}, 続 = 道具.泡.続き({ 列: function () { return 列; }, 鍵: function () { return 今; }, 見え: function () { return !!今 && 列.clientHeight > 0 && !document.hidden && document.documentElement.hasAttribute('data-話す') && 道具.画面.今() === 'チャット'; }, しまう: 道具.しまう }); // 開き直したら 読んでいた続きから（チャットと同じ 泡 の 続き）
  document.addEventListener('visibilitychange', function () { if (document.hidden) { if (!!今) 続.覚える(); } else if (!!今) 続.見え直した(); }); window.addEventListener('pagehide', function () { if (!!今) 続.覚える(); });
  function 近いか() { return 列.scrollHeight - 列.scrollTop - 列.clientHeight < 120; }
  function 最新ボを描く() {
    var 遠い = 列.clientHeight > 0 && 列.scrollHeight - 列.scrollTop - 列.clientHeight > 160; if (!遠い) 新着 = 0;
    最新ボ.hidden = !遠い; if (!遠い) return; 最新ボ.textContent = 新着 ? '↓ 新着 ' + 新着 : '↓ 最新へ'; 最新ボ.toggleAttribute('data-新着', !!新着);
    最新ボ.style.bottom = Math.max(8, 面.getBoundingClientRect().bottom - 列.getBoundingClientRect().bottom + 12) + 'px';
  }
  最新ボ.onclick = function () { 新着 = 0; 続.触れた(); try { 列.scrollTo({ top: 列.scrollHeight, behavior: 'smooth' }); } catch (e) { 列.scrollTop = 列.scrollHeight; } 最新ボ.hidden = true; };
  var 針 = 0; 列.addEventListener('scroll', function () { if (!針) 針 = requestAnimationFrame(function () { 針 = 0; 最新ボを描く(); 読んだ(); }); }, { passive: true });
  function 泡を足す(x, 仮) {
    出した[x.id] = 道具.泡.足す(仮 || 列, x.だれ, x.文, { id: x.id, 時: x.時, 返信: function (だれ, 文) { var t = String(文 || '').replace(/\s+/g, ' ').trim(); 欄.返信を付ける(呼び名(だれ) + '「' + t.slice(0, 40) + (t.length > 40 ? '…' : '') + '」'); }, 円卓: 借り手.円卓へ ? function (だれ, 文) { 借り手.円卓へ(文); } : null }); if (x.頼み) 道具.お願い.札(x, 出した[x.id].el);
  }
  function 描く(全部, 目当て) {
    if (!今) return;
    var L = 行々(今), 近い = 近いか(), 上 = 列.scrollTop, 今の = 全部 ? [] : [].map.call(列.querySelectorAll('.awa[data-id]'), function (e) { return e.getAttribute('data-id'); });
    var 頭の = 今の.length ? L.map(function (x) { return x.id; }).indexOf(今の[0]) : -1; var 番 = function (id) { return id ? L.map(function (x) { return x.id; }).indexOf(id) : -1; }, 要 = 全部 && !目当て ? 続.要る() : '', j = 番(要);
    L = L.slice(頭の >= 0 ? 頭の : 全部 && 目当て ? 0 : j >= 0 && L.length - j <= 300 ? Math.max(0, Math.min(j - 10, L.length - 120)) : -120);
    if (全部 || 今の.some(function (id, i) { return !L[i] || L[i].id !== id; })) { 列.textContent = ''; 出した = {}; 今の = []; }
    if (!L.length) { if (!列.querySelector('.zd-空')) { var 空 = 作る('div', 'zd-空', 列); 作る('b', '', 空, 呼び名(今) + ' が宿に来たよ'); 作る('p', '', 空, '隣町から来た冒険者。' + お客[今].役 + 'だよ。'); 作る('p', '', 空, '中にいるのは ' + 今 + '（' + お客[今].作 + ' が作ったAI）。' + お客[今].注 + '。'); 作る('p', '', 空, '渡るのは、この部屋の話だけ。ほかの部屋の話は渡らないよ。仕事の人の話や、本名や住所は書かないでね。'); 作る('p', '', 空, '雑談で「@' + 呼び名(今) + '」と呼んだり、円卓の「お客の席」にも呼べるよ。'); } }
    else { var e = 列.querySelector('.zd-空'); if (e) e.remove(); }
    var 足した = 0, 足す分 = L.slice(今の.length); // 開いた時は下の24だけ先に。上の古い分は 泡.上へ足す が手のあいた時に
    if (全部 && !目当て && 足す分.length > 30 && (j < 0 || 番(要) >= L.length - 24)) { var 古 = 足す分.splice(0, 足す分.length - 24), 出 = 出した, 子 = 今; 道具.泡.上へ足す(列, 古, function (仮, x) { 泡を足す(x, 仮); }, function () { return 出した === 出; }, function () { 届きを描く(子, 待ち(子).新); }); }
    足す分.forEach(function (x) { 泡を足す(x); 足した++; });
    様子を描く();
    if (目当て && 出した[目当て]) { 続.触れた(); 列.scrollTop += 出した[目当て].el.getBoundingClientRect().top - 列.getBoundingClientRect().top - 8; 出した[目当て].el.classList.add('ch-見つけた'); setTimeout(function () { if (出した[目当て]) 出した[目当て].el.classList.remove('ch-見つけた'); }, 2200); }
    else if (全部) 続.戻す();
    else if (足した && L[L.length - 1].だれ === 'けんじ') { 続.触れた(); 列.scrollTop = 列.scrollHeight; }
    else if (近い) { if (!足した || !続.来た()) 列.scrollTop = 列.scrollHeight; }
    else { 列.scrollTop = 上; if (足した && 今の.length) 新着 += 足した; }
    最新ボを描く(); 読んだ();
  }
  function 届きを描く(n, 待) {
    var L = 行々(n), 末 = L.length - 1, 不 = false, 待ちの = {}, 後 = 待[待.length - 1]; while (末 >= 0 && L[末].だれ === 'けんじ') 末--; 待.forEach(function (x) { 待ちの[x.id] = 1; });
    var 古 = !中[n] && 後 && Date.now() - (後.時 || 0) > 60000;
    L.forEach(function (x, i) {
      if (x.だれ !== 'けんじ' || !出した[x.id]) return; var 様 = null;
      if (x.読 || i < 末) 様 = { 種: '読', 字: '読んだ' };
      else if (待ちの[x.id] && 中[n]) 様 = { 種: '送', 字: '送信中' };
      else if (待ちの[x.id] && x.id === 後.id && (わけ[n] || 古) && !断り[n]) { 不 = true; 様 = { 種: '', 字: '', 下: { 種: '不', 字: '届いてないよ' + (わけ[n] ? '（' + わけ[n].replace(/^返事が来なかったよ（([\s\S]*)）$/, '$1').replace('口につながらない', 'つながらなかった') + '）' : ''), 押す字: 'もう一度送る', 押す: function () { 話しかける(n); } } }; }
      出した[x.id].届き(様);
    });
    return 不;
  }
  function 様子を描く() {
    if (!今) return; var n = 今, 待 = 待ち(n).新, 近い = 近いか(), 不 = 届きを描く(n, 待); if (近い) 列.scrollTop = 列.scrollHeight;
    様.textContent = ''; var 古い待ち = !中[n] && 待.length && Date.now() - (待[待.length - 1].時 || 0) > 60000;
    様.hidden = 不 || !(わけ[n] || 古い待ち); if (様.hidden) return;
    作る('span', '', 様, わけ[n] || 'まだ返事をもらっていないよ');
    if (!中[n] && 待.length && !/送らなかった/.test(わけ[n] || '')) { var b = 作る('button', 'zd-もう一度', 様, '🔁 もう一度'); b.type = 'button'; b.onclick = function () { 話しかける(n); }; }
    else { var c = 作る('button', 'zd-もう一度', 様, '✕'); c.type = 'button'; c.setAttribute('aria-label', '閉じる'); c.onclick = function () { わけ[n] = ''; 様.hidden = true; }; }
  }

  // ---------- 既読（子ごと。端末をまたいで同じ。変わった時だけ15秒まとめて書く）
  var 既読 = 道具.しまう.そろえて読む('既読', {}), 既読の針 = 0, 既読の変え = false; if (!既読 || typeof 既読 !== 'object') 既読 = {};
  function 見えている() { return !!今 && 面.isConnected && 列.clientHeight > 0 && !document.hidden && document.documentElement.hasAttribute('data-話す') && 道具.画面.今() === 'チャット'; }
  function 既読をしまう(今すぐ) { if (!既読の変え) return; clearTimeout(既読の針); var f = function () { 既読の変え = false; 道具.しまう.そろえて書く('既読', 既読); }; if (今すぐ) f(); else 既読の針 = setTimeout(f, 15000); }
  function 読んだ() { if (!見えている() || !近いか()) return; var L = 行々(今), t = L.length ? L[L.length - 1].時 || 0 : 0; if (t > (+既読[今] || 0)) { 既読[今] = t; 既読の変え = true; 既読をしまう(false); 知らせる(); } }
  道具.しまう.そろったら(function (鍵々) { if (鍵々.indexOf('既読') < 0) return; var g = 道具.しまう.そろえて読む('既読', {}) || {}, 変 = false; 名々.forEach(function (n) { if (+g[n] > (+既読[n] || 0)) { 既読[n] = +g[n]; 変 = true; } }); if (変) 知らせる(); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) 既読をしまう(true); else 読んだ(); });
  window.addEventListener('pagehide', function () { 既読をしまう(true); });
  if (typeof ResizeObserver === 'function') new ResizeObserver(function () { 最新ボを描く(); 読んだ(); }).observe(列);
  function 知らせる() { 聞き手.forEach(function (f) { try { f(); } catch (e) { } }); }
  道具.掲示板.聞く(道具.合図.話が増えた, function (d) {
    var 部 = d && (d.まとめて ? (d.部屋たち || []) : d.行 ? [d.行.部屋] : []) || [], 来 = 部.map(部屋か).filter(Boolean); if (!来.length) return;
    if (来.indexOf(今) >= 0) 描く(); 知らせる();
  });

  道具.招待.預ける(Object.freeze({
    面: function () { return 面; }, 子たち: function () { return 名々.slice(); }, 部屋か: 部屋か, 呼ばれた: 呼ばれた, 呼び名: 呼び名, 聞く: 聞く,
    // 選ぶ札の候補（雑談の ＋お客・円卓の 🪑）。今の = いま選んでいる子
    候補: function (今の) { return 名々.map(function (n) { return { 名: 呼び名(n) + '（中は ' + n + '）', 絵: 道具.泡.顔の絵(n), 今: n === 今の }; }); }, 候補から: function (字) { return 名々.filter(function (n) { return 呼び名(n) + '（中は ' + n + '）' === 字; })[0] || ''; }, 紹介: function () { return 名々.map(function (n) { return 呼び名(n) + '＝' + お客[n].役; }).join('・'); }, 今: function () { return 今; },
    様子たち: function () { return 名々.map(function (n) { var L = 行々(n), 末 = L[L.length - 1]; return { 名: n, 呼: 呼び名(n), 役: お客[n].役, 時: 末 ? 末.時 || 0 : 0, だれ: 末 ? 末.だれ : '', 文: 末 ? 末.文 : '', 作: お客[n].作, 未読: L.filter(function (x) { return x.だれ !== 'けんじ' && (x.時 || 0) > (+既読[n] || 0); }).length }; }); },
    // o = { 子, 戻る(), 円卓へ(文), 目当て(行の id) }
    見せる: function (o) {
      if (今) 続.覚える(); o = o || {}; 借り手 = o; 今 = お客[o.子] ? o.子 : 今 || 名々[0]; if (欄.欄) { if (前の子 !== 今) { 書きかけ[前の子] = 欄.欄.value; 欄.欄.value = 書きかけ[今] || ''; 欄.欄.dispatchEvent(new Event('input')); 前の子 = 今; } 欄.欄.placeholder = 呼び名(今) + ' に話しかける'; }
      新着 = 0; 頭を描く(); 描く(true, o.目当て);
      if (残り[今] == null && !聞いた) { 聞いた = true; 道具.口.お客に話す({ 様子: true }).then(function (r) { var k = r && r.子 || {}; Object.keys(k).forEach(function (n) { if (typeof k[n].残り === 'number') 残り[n] = k[n].残り; }); 頭を描く(); }).catch(function () { }).then(function () { setTimeout(function () { 聞いた = false; }, 60000); }); }
    },
    しまう: function () { if (今) 続.覚える(); 今 = ''; 列.textContent = ''; 出した = {}; 既読をしまう(true); },
    変わったら: function (f) { if (typeof f === 'function') 聞き手.push(f); }
  }));
});
