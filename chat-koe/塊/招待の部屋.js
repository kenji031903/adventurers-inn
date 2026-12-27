// 招待の部屋 版4（12-23）: 既読は 門の先で その子が考え始めた時に付く（読まれた）。それまでは 送信中、届かなければ「届いてないよ」と もう一度送る（形は 雑談の部屋 と同じ）
// 招待の部屋 版2（12-23 けんじ「キャラはみんなそのキャラで進めてよくて」）: 3人に名前と人柄と顔。Qwen＝ゴウ・GPT-OSS＝ロジ・Gemma＝スイ（隣町から来た冒険者）。中のAIの名は 一覧・部屋の頭・選ぶ札・円卓の札 に出す
//   帳の名（だれ・部屋）は Qwen などのまま。前の会話はそのまま続きになる。見せる名は 呼び名 で引く。人柄の決まりは 門（yado-shoutai.js の お客たち）だけにある
// 招待の部屋 版1（12-23 けんじ「チャット欄にどんどんほかのＡＩを招待していきたいんだけど、招待できそうな子いる？」「無料の子だけでいい」）
// ・ほかの会社の AI と1対1で話す部屋（子ごとに1つ）。チャットの一覧に1行ずつ並ぶ。雑談では「@名前」、円卓では「お客の席」で呼べる（どちらも この塊の 聞く を借りる）
// ・呼ぶのは 門の /_shoutai だけ（無料の枠・1日の上限つき。yado-shoutai.js）。けんじが話した時に1回だけ。招待した子は文を返すだけで、宿の道・記録・道具には触れない
// ・渡すのは この部屋の会話だけ（新しい10行）。ほかの部屋の話・仕事の話・LINE・秘密の部屋・宿の子の記録は渡さない。逆に、ここの話も 宿の子の「前の話」には入らない（部屋が '招待/名前' なので）
// ・顔は 絵/ゴウ・ロジ・スイ（線と形の描きおろし。泡 の 服たち）。本物の会社の絵やロゴは使わない
// 招待の部屋 版7（12-25）: 予定・やること・メモの頼みは、その子の AI には渡さず お願いの札 が受ける（宿の速い頭が中身を札にする。その子の口調の一言つき）
土台.塊を登録({ 名前: '招待の部屋', 版: 'v8', 道具: ['お願い', '招待', '口', '入力', '泡', '話', 'しまう', '画面', '鍵', '掲示板', '部品'], 席: 'なし', 聞く: ['話が増えた'], 出す: [] }, function (道具) {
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
  // 列の動き（付いていく・新着・既読・送信中・届いてないよ）は 雑談の部屋 と同じ部品 話の面。開き直したら 読んでいた続きから（チャットと同じ 泡 の 続き）
  var 見え = function () { return document.documentElement.hasAttribute('data-話す') && 道具.画面.今() === 'チャット'; };
  var 話 = window.話の面.作る({ 面: 面, 列: 列, 様: 様, 自分: 'けんじ', 鍵: function () { return 今; }, 見え: 見え, しまう: 道具.しまう, 知らせる: 知らせる, 上へ足す: 道具.泡.上へ足す, 部屋々: 名々,
    行々: 行々, 続: 道具.泡.続き({ 列: function () { return 列; }, 鍵: function () { return 今; }, 見え: function () { return !!今 && 列.clientHeight > 0 && !document.hidden && 見え(); }, しまう: 道具.しまう }),
    泡: function (親, x) { var p = 道具.泡.足す(親, x.だれ, x.文, { id: x.id, 時: x.時, 返信: function (だれ, 文) { var t = String(文 || '').replace(/\s+/g, ' ').trim(); 欄.返信を付ける(呼び名(だれ) + '「' + t.slice(0, 40) + (t.length > 40 ? '…' : '') + '」'); }, 円卓: 借り手.円卓へ ? function (だれ, 文) { 借り手.円卓へ(文); } : null }); if (x.頼み) 道具.お願い.札(x, p.el); return p; },
    様子: function (n) { return { 中: 中[n], わけ: わけ[n], 待: 待ち(n).新, 断り: 断り[n], やり直せる: !/送らなかった/.test(わけ[n] || '') }; }, もう一度: 話しかける, わけを消す: function (n) { わけ[n] = ''; }, わけの字: function (字) { return 字.replace(/^返事が来なかったよ（([\s\S]*)）$/, '$1').replace('口につながらない', 'つながらなかった'); },
    空: function (空) { 作る('b', '', 空, 呼び名(今) + ' が宿に来たよ'); 作る('p', '', 空, '隣町から来た冒険者。' + お客[今].役 + 'だよ。'); 作る('p', '', 空, '中にいるのは ' + 今 + '（' + お客[今].作 + ' が作ったAI）。' + お客[今].注 + '。'); 作る('p', '', 空, '渡るのは、この部屋の話だけ。ほかの部屋の話は渡らないよ。仕事の人の話や、本名や住所は書かないでね。'); 作る('p', '', 空, '雑談で「@' + 呼び名(今) + '」と呼んだり、円卓の「お客の席」にも呼べるよ。'); } });
  function 描く(全部, 目当て) { 話.描く(全部, 目当て); }
  function 様子を描く() { 話.様子を描く(); }
  var 欄 = 道具.入力.欄を作る(面, { 名前: '招待', 置き文: '話しかける', 送る: 送る });

  function 知らせる() { 聞き手.forEach(function (f) { try { f(); } catch (e) { } }); }
  道具.掲示板.聞く(道具.合図.話が増えた, function (d) {
    var 部 = d && (d.まとめて ? (d.部屋たち || []) : d.行 ? [d.行.部屋] : []) || [], 来 = 部.map(部屋か).filter(Boolean); if (!来.length) return;
    if (来.indexOf(今) >= 0) 描く(); 知らせる();
  });

  道具.招待.預ける(Object.freeze({
    面: function () { return 面; }, 子たち: function () { return 名々.slice(); }, 部屋か: 部屋か, 呼ばれた: 呼ばれた, 呼び名: 呼び名, 聞く: 聞く,
    // 選ぶ札の候補（雑談の ＋お客・円卓の 🪑）。今の = いま選んでいる子
    候補: function (今の) { return 名々.map(function (n) { return { 名: 呼び名(n) + '（中は ' + n + '）', 絵: 道具.泡.顔の絵(n), 今: n === 今の }; }); }, 候補から: function (字) { return 名々.filter(function (n) { return 呼び名(n) + '（中は ' + n + '）' === 字; })[0] || ''; }, 紹介: function () { return 名々.map(function (n) { return 呼び名(n) + '＝' + お客[n].役; }).join('・'); }, 今: function () { return 今; },
    様子たち: function () { return 名々.map(function (n) { var L = 行々(n), 末 = L[L.length - 1]; return { 名: n, 呼: 呼び名(n), 役: お客[n].役, 時: 末 ? 末.時 || 0 : 0, だれ: 末 ? 末.だれ : '', 文: 末 ? 末.文 : '', 作: お客[n].作, 未読: 話.未読(n) }; }); },
    // o = { 子, 戻る(), 円卓へ(文), 目当て(行の id) }
    見せる: function (o) {
      話.覚える(); o = o || {}; 借り手 = o; 今 = お客[o.子] ? o.子 : 今 || 名々[0]; if (欄.欄) { if (前の子 !== 今) { 書きかけ[前の子] = 欄.欄.value; 欄.欄.value = 書きかけ[今] || ''; 欄.欄.dispatchEvent(new Event('input')); 前の子 = 今; } 欄.欄.placeholder = 呼び名(今) + ' に話しかける'; }
      話.新着なし(); 頭を描く(); 描く(true, o.目当て);
      if (残り[今] == null && !聞いた) { 聞いた = true; 道具.口.お客に話す({ 様子: true }).then(function (r) { var k = r && r.子 || {}; Object.keys(k).forEach(function (n) { if (typeof k[n].残り === 'number') 残り[n] = k[n].残り; }); 頭を描く(); }).catch(function () { }).then(function () { setTimeout(function () { 聞いた = false; }, 60000); }); }
    },
    しまう: function () { 話.しまう(function () { 今 = ''; }); },
    変わったら: function (f) { if (typeof f === 'function') 聞き手.push(f); }
  }));
});
