// 「絵」の 🖼 棚（版2）2026-12-28。前の デザイン帳 の画面と、お絵かき の「残した絵」を ここ1つに（塊/お絵かき.js が 窓を初めて開いた時に読む）
//  ・しまう所は デザイン帳と同じ（宿の道＋ドライブ。口は 塊/デザイン帳.js の 絵の棚の口）。これから描いた絵も そこへ入る（組「描いた絵」）
//  ・前に「残す」で 門の倉へ入れた絵も 同じ棚に並ぶ（印 門）。組や題を付ける時は 帳へ写してから 門の側を消す
//  ・できる事: 写真・スクショ・リンクを入れる／題・メモ・組／まとめて選ぶ／🖌 これで描く（4枚まで）／🎨 画風／✂ 切り抜く／💬 チャットの欄へ付ける／💾 端末に保存／🗑 還す（14日は戻せる）
//  ・🛒 売り物（版2）: 1枚の画面で押すと、題・キーワード・確かめた事を その絵に付ける（塊/売り物.js）。付けた絵は 📣 発信の 🛒 売る に並ぶ。別の棚は作らない
//  ・読めない時に「空」と見せない。前に読んだ分を出して わけ と もう一度 を出す
window.お絵かきの棚 = {
  形: '.dz-棚{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px}.dz-品{position:relative;padding:0;border:1px solid var(--枠);border-radius:var(--角);background:var(--差し色2);color:var(--文字);overflow:hidden;aspect-ratio:1;font:inherit;cursor:pointer}.dz-品 img{display:block;width:100%;height:100%;object-fit:cover}.dz-品題{position:absolute;left:0;right:0;bottom:0;padding:3px 6px;font-size:12px;line-height:1.4;background:#000a;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:left}' +
    '.dz-売{position:absolute;top:4px;left:4px;width:26px;height:26px;border-radius:13px;background:#fffd;font-size:14px;line-height:26px;text-align:center;box-shadow:0 1px 3px #0006}.dz-品[aria-pressed=true]{outline:4px solid var(--差し色);outline-offset:-4px}.dz-印{position:absolute;top:4px;right:4px;min-width:28px;height:28px;border-radius:14px;background:#fffb;color:transparent;font-size:15px;font-weight:700;line-height:28px;text-align:center;box-shadow:0 1px 3px #0006}.dz-品[aria-pressed=true] .dz-印{background:var(--差し色);color:var(--差し色の上の字)}' +
    '.dz-組{display:flex;flex-wrap:wrap;gap:6px}.dz-組>button{min-height:44px;padding:0 14px;border:1px solid var(--枠);border-radius:22px;background:var(--面);color:var(--文字);font:inherit;font-size:14px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;cursor:pointer}.dz-組>button[aria-pressed=true]{background:var(--差し色);color:var(--差し色の上の字);font-weight:700}' +
    '.dz-文{margin:0;font-size:14px;line-height:1.6}.dz-注{margin:0;font-size:13px;line-height:1.5;color:var(--薄い文字)}.dz-注[role=alert]{color:var(--危ない)}.dz-見る{display:block;max-width:100%;max-height:56vh;margin:0 auto;border-radius:var(--角);border:1px solid var(--枠);background:#fff;cursor:zoom-in}.dz-題{font-weight:700;font-size:16px;line-height:1.5;word-break:break-word}.dz-組欄,.dz-紙{display:flex;flex-direction:column;gap:8px;padding:10px;border:1px solid var(--枠);border-radius:var(--角);background:var(--面)}.dz-足し{display:flex;gap:6px;align-items:flex-end}.dz-足し>.部-欄{flex:1 1 0;min-width:0;margin:0}',
  作る: function (道具, 親, 借) {
    var 部 = 道具.部品, 参 = window.参考の絵, 列の = window.ボタンの列, わけ字 = 参.わけ字, 口 = window.絵の棚の口, 描いた組 = '描いた絵', 一度に = 24, 頼む最多 = 6, 選ぶ最多 = 24;
    var 帳 = null, 門 = [], 読めない = '', 注意 = '', 小 = {}, 読み中 = {}, 組の目 = null, 見せる数 = 48, 見る品 = null, 下書き = null, 選 = null, 紙 = '', 世 = 0, 忙しい = false, リ開 = false, 売 = window.売り物, 売目 = '\u0000売り物', 売待ち = false, 売開 = false, 売面 = null;
    function 要(t, c, 親, 字) { var e = document.createElement(t); if (c) e.className = c; if (字 != null) e.textContent = 字; if (親) 親.appendChild(e); if (t === 'button') e.type = 'button'; return e; }
    var 取り = 道具.荷物.欄(親, function (fs) { 入れる(fs); }), 場 = 要('div', 'ek-面', 親);
    // ---- 品: { 鍵, id, 門か, 題, メモ, 組, 日 }
    function 帳の品(p) { return { 鍵: 'd' + p.id, id: p.id, 門か: false, 題: p.題 || '', メモ: 口.印なし(p.メモ), 印: 口.覚えの印(p.メモ), 組: p.組 || '', 日: String(p.日 || '') }; }
    function 門の品(x) { 小['e' + x.id] = x.小; return { 鍵: 'e' + x.id, id: x.id, 門か: true, 題: (x.手本 ? x.手本 + '・' : '') + x.文, メモ: '', 組: 描いた組, 日: new Date(+x.id + 9 * 36e5).toISOString().slice(0, 16).replace('T', ' ') }; }
    function 全部() { return (帳 || []).map(帳の品).concat(門).sort(function (a, b) { return a.日 < b.日 ? 1 : a.日 > b.日 ? -1 : 0; }); }
    function 絞る() { return 全部().filter(function (p) { return 組の目 == null || (組の目 === 売目 ? 売か(p) : p.組 === 組の目); }); }
    function 売か(p) { return !p.門か && !!売.ある(p.id); }
    function 今の組() { return 組の目 && 組の目 !== 売目 ? 組の目 : ''; }
    function 組々() { var o = {}; 全部().forEach(function (p) { if (p.組) o[p.組] = 1; }); return Object.keys(o).sort(function (a, b) { return a === 描いた組 ? -1 : b === 描いた組 ? 1 : a < b ? -1 : 1; }); }
    function 探す(鍵) { return 全部().filter(function (p) { return p.鍵 === 鍵; })[0] || null; }
    function 中身(p) { return 絵の中身(p).then(function (b) { return 参.出を(b, { 種: '棚', 元: p.id, メモ: [p.題, p.メモ].filter(Boolean).join(' / '), 印: p.印 || '' }); }); }
    function 絵の中身(p) { return p.門か ? 道具.口.絵を描く({ 見る: p.id }).then(function (r) { if (!r || !r.絵) throw r || { わけ: '読めない' }; var m = /^data:([^;,]+);base64,/.exec(r.絵); return 道具.荷物.b64から(r.絵.slice(m[0].length), m[1]); }) : 口.大きい絵(p.id); }
    var 大の覚え = {}; function 一枚の中身(p) { if (大の覚え.鍵 !== p.鍵 || !大の覚え.約) { 大の覚え = { 鍵: p.鍵, 約: 中身(p) }; 大の覚え.約.then(null, function () { 大の覚え = {}; }); } return 大の覚え.約; }
    function 中身たち(列) { return 列.reduce(function (q, p) { return q.then(function (a) { return 中身(p).then(function (b) { a.push(b); return a; }); }); }, Promise.resolve([])); }

    // ---- 読む
    function 読む() {
      var 自 = ++世; if (!帳) { var 前 = 口.前の目録(); if (前.length) 帳 = 前; } 描く();
      口.目録().then(function (列) { if (世 !== 自) return; 読めない = ''; if (!列.length && 帳 && 帳.length) 注意 = '宿からは0枚と返ってきたよ。前に読んだ ' + 帳.length + '枚を出しているよ'; else { 帳 = 列; 注意 = ''; } 描く(true); }, function (e) { if (世 !== 自) return; 読めない = わけ字(e); 注意 = 帳 ? '新しくできなかったよ（' + 読めない + '）。前に読んだ分を出しているよ' : ''; 描く(true); });
      門を読む(自, 0, []); 売.読む(道具, true).then(function () { if (世 === 自) 描く(true); }, function () { }); // 売り物の印は、読めなくても 棚は使える
    }
    function 門を読む(自, 前, 済) { 道具.口.絵を描く({ 棚: true, 前: 前 }).then(function (r) { if (世 !== 自 || !r || !Array.isArray(r.絵)) return; 済 = 済.concat(r.絵.map(門の品)); 門 = 済; 描く(true); if (r.続き && r.絵.length && 済.length < 400) 門を読む(自, r.絵[r.絵.length - 1].id, 済); }, function () { }); } // 門が無い所（見本）では 帳だけ
    function 小絵を読む() {
      if (!帳) return; var 自 = 世, 要る = 絞る().slice(0, 見せる数).filter(function (p) { return !p.門か && !小[p.鍵] && !読み中[p.id]; }).slice(0, 一度に).map(function (p) { return p.id; }); if (!要る.length) return;
      要る.forEach(function (id) { 読み中[id] = 1; });
      口.小さい絵(要る).then(function (o) { 要る.forEach(function (id) { delete 読み中[id]; 小['d' + id] = o[id] || '無'; 札の絵('d' + id); }); 小絵を読む(); }, function (e) { 要る.forEach(function (id) { delete 読み中[id]; 小['d' + id] = '届かない'; 札の絵('d' + id); }); if (世 !== 自 || 見る品 || 下書き) return; 読めない = わけ字(e); 注意 = '絵を読めなかったよ（' + 読めない + '）。絵は消えていないよ'; 描く(true); });
    }
    function もう一度() { 読めない = ''; 注意 = ''; Object.keys(小).forEach(function (k) { if (小[k] === '届かない') delete 小[k]; }); 読む(); }

    // ---- 描く
    function 描く(そっと) { // そっと = 裏で届いた時。1枚の画面・書きかけの上からは描き直さない
      if (そっと && (見る品 || 下書き || 紙)) return; if (売面) { 売面.終わる(); 売面 = null; } 場.textContent = ''; if (下書き) return 下書きを描く(); if (見る品) return 一枚を描く(); 一覧を描く();
    }
    function 注() { if (注意) { var p = 要('p', 'dz-注', 場, 注意); p.setAttribute('role', 'alert'); p.setAttribute('data-dz', '注意'); } }
    function 一覧を描く() {
      if (売待ち) { 要('p', 'dz-文', 場, '🛒 売りたい絵を 押してね。題とキーワードを付けるよ').setAttribute('role', 'status'); 借.列([{ 字: 'やめる', 押す: function () { 売待ち = false; 描く(); } }], { 名札: '売りたい絵を選ぶ', 外す: function () { 売待ち = false; 描く(); } }); } else if (選) 選びの帯(); else {
        借.列([{ 絵: '📷', 字: '写真', 押す: function () { 取り.開く({ 型: 'image/*', 複数: true, 最多: 10 }); } }, { 絵: '📋', 字: '貼る', 押す: 貼るボ }, { 絵: '🔗', 字: 'リンク', 押す: function () { リ開 = !リ開; 描く(); } }, { 絵: '☑', 字: '選ぶ', 使えない: !全部().length, 押す: function () { 選 = { 鍵: [] }; 描く(); } }, { 絵: '📸', 字: 'いま撮る', 奥: true, 押す: function () { 取り.開く({ 型: 'image/*', 撮る: 'environment' }); } }, { 絵: '🔄', 字: '読み直す', 奥: true, 押す: もう一度 }, { 絵: '🖌', 字: '描く', 題: '描く画面へ', 押す: function () { 借.描く面へ(); } }]);
        if (リ開) リンクの欄();
      }
      注();
      if (!帳 && !門.length) { if (!読めない) { 要('p', 'dz-文', 場, '棚を開いているよ…'); return; } 要('p', 'dz-文', 場, 'いまは棚を読めなかったよ（' + 読めない + '）。貯めた絵は消えていないから、もう一度押してみてね').setAttribute('data-dz', '読めない'); }
      if (読めない) 部.ボタン(場, { 絵: '🔄', 字: 'もう一度', 押す: もう一度 }).setAttribute('data-dz', 'もう一度'); if (!帳 && !門.length) return;
      var 皆 = 全部(); if (!皆.length) { 要('p', 'dz-文', 場, 'まだ1枚もないよ。好きなデザインの写真やスクショ、描いた絵をここに貯めてね').setAttribute('data-dz', '空'); return; }
      var 名々 = 組々(); var 売有 = 皆.some(売か); if (今の組() && 名々.indexOf(組の目) < 0 || 組の目 === 売目 && !売有) 組の目 = null; var 組なし = 皆.some(function (p) { return !p.組; }); if (組の目 === '' && !組なし) 組の目 = null;
      if (名々.length || 売有) { var 組列 = 要('div', 'dz-組', 場); 組列.setAttribute('role', 'group'); 組列.setAttribute('aria-label', '組'); 組列.setAttribute('data-眺める', ''); [[null, '全部']].concat(売有 ? [[売目, '🛒 売り物']] : [], 名々.map(function (g) { return [g, (g === 描いた組 ? '🖌 ' : '🏷 ') + g]; }), 組なし ? [['', '組なし']] : []).forEach(function (a) { var b = 要('button', '', 組列, a[1]); b.setAttribute('aria-pressed', String(組の目 === a[0])); b.onclick = function () { 組の目 = a[0]; 見せる数 = 48; 描く(); }; }); }
      var 列 = 絞る(), 棚 = 要('div', 'dz-棚', 場); 棚.setAttribute('data-眺める', '');
      列.slice(0, 見せる数).forEach(function (p) { var b = 要('button', 'dz-品', 棚); b.setAttribute('data-dz品', p.鍵); 札の中(b, p); 借.長押し(b, function () { if (売待ち || 忙しい) return; if (!選) { 選 = { 鍵: [p.鍵] }; 紙 = ''; 描く(); } else 選びを替える(p, b); }); b.onclick = function () { if (選) return 選びを替える(p, b); 売開 = 売待ち || 売か(p); if (売待ち) { 売待ち = false; if (p.門か) return 写して売る(p); } 見る品 = p; 紙 = ''; 注意 = ''; 描く(); try { 親.scrollIntoView({ block: 'start' }); } catch (e) { } }; });
      if (列.length > 見せる数) 部.ボタン(場, { 字: 'もっと見る（あと ' + (列.length - 見せる数) + '枚）', 押す: function () { 見せる数 += 48; 描く(); } });
      小絵を読む();
    }
    function 札の中(b, p) {
      b.textContent = ''; var u = 小[p.鍵], 有 = u && u !== '無' && u !== '届かない'; if (有) { var i = 要('img', '', b); i.alt = p.題 || '絵'; i.loading = 'lazy'; i.src = u; }
      if (p.題 || !有) 要('span', 'dz-品題', b, p.題 || (u === '無' ? '絵がない' : u ? '読めなかった' : '…'));
      if (売か(p)) 要('span', 'dz-売', b, '🛒'); if (選) { var n = 選.鍵.indexOf(p.鍵); b.setAttribute('aria-pressed', String(n >= 0)); 要('span', 'dz-印', b, n >= 0 ? String(n + 1) : ''); } b.setAttribute('aria-label', (p.題 || '絵') + (選 ? ' を選ぶ' : ' を見る'));
    }
    function 札の絵(鍵) { var b = 場.querySelector('[data-dz品="' + 鍵 + '"]'), p = b && 探す(鍵); if (p) 札の中(b, p); }

    // ---- まとめて選ぶ
    function 選んだ品() { return 選.鍵.map(探す).filter(Boolean); }
    function 選びの帯() {
      選.字 = 要('p', 'dz-文', 場); 選.字.setAttribute('role', 'status'); 選.列 = 借.列(選びの並び(), { 名札: function () { return 選 && 選.鍵.length ? 選.鍵.length + '枚' : 'まとめて選ぶ'; }, 外す: 選び終える }); 選びの数(); if (紙 === '組') 組の紙(選んだ品());
    }
    function 選びの並び() {
      var n = 選.鍵.length, 止 = 忙しい || !n; if (選.目的) return [{ 絵: '🖌', 字: '参考に入れる', 主: true, 使えない: 止, 押す: function () { var 受 = 選.受け; 渡す(function (絵々) { 選び終える(); 受(絵々); }); } }, { 字: 'やめる', 押す: 選び終える }];
      return [{ 絵: '🖌', 字: 'これで描く', 主: true, 使えない: 止 || n > 参.上限, 押す: function () { 渡す(function (絵々) { 選び終える(); 借.描く(絵々); }); } }, { 絵: '🏷', 字: '組にする', 使えない: 止, 押す: function () { 紙 = '組'; 描く(); } }, { 絵: '💬', 字: 'チャットへ', 使えない: 止 || n > 頼む最多, 押す: function () { var 品々 = 選んだ品(); 渡す(function (絵々) { 選び終える(); チャットへ(品々, 絵々); }); } }, { 字: 'やめる', 押す: 選び終える }];
    }
    function 選びの数() { var n = 選.鍵.length, 上 = 選.目的 ? 選.最多 : 0; 選.字.textContent = 選.進み || (n ? n + '枚 選んだよ' + (!選.目的 && n > 参.上限 ? '（描く時の参考は ' + 参.上限 + '枚まで・チャットへは ' + 頼む最多 + '枚まで）' : '') : '絵を押して選んでね' + (上 ? '（' + 上 + '枚まで）' : '')); }
    function 選びを替える(p, b) {
      if (忙しい) return; var i = 選.鍵.indexOf(p.鍵), 上 = 選.目的 ? 選.最多 : 選ぶ最多; if (i >= 0) 選.鍵.splice(i, 1); else if (選.鍵.length >= 上) return 道具.知らせ.出す('一度に選べるのは ' + 上 + '枚までだよ'); else 選.鍵.push(p.鍵);
      [].forEach.call(場.querySelectorAll('.dz-品[aria-pressed=true]'), function (c) { var q = 探す(c.getAttribute('data-dz品')); if (q) 札の中(c, q); }); 札の中(b, p); 選.列.塗る(選びの並び()); 選びの数();
    }
    function 選び終える() { var 目的 = 選 && 選.目的; 選 = null; 紙 = ''; 忙しい = false; 描く(); return 目的; }
    function 渡す(次) { 忙しい = true; 選.進み = '絵を用意しているよ…'; 選.列.塗る(選びの並び()); 選びの数(); 中身たち(選んだ品()).then(function (絵々) { 忙しい = false; if (選) 選.進み = ''; 次(絵々); }, function (e) { 忙しい = false; if (選) { 選.進み = ''; 選.列.塗る(選びの並び()); 選びの数(); } 道具.知らせ.出す('絵を読めなかったよ（' + わけ字(e).slice(0, 60) + '）'); }); }
    function チャットへ(品々, 絵々) {
      var 字 = 品々.map(function (p, k) { var t = p.題 + (p.メモ ? (p.題 ? '（' + p.メモ + '）' : p.メモ) : ''); return t ? '\n' + (品々.length > 1 ? (k + 1) + '. ' : '') + t : ''; }).join('');
      道具.掲示板.出す(道具.合図.個別へ渡す, { 文: (品々.length > 1 ? 'この' + 品々.length + '枚' : 'この絵') + 'をもとに、イラストを描いてほしい' + 字 + '\n（どこを生かすか・雰囲気・大きさ などを書き足してね）', 品: 絵々.map(function (b, i) { return new File([b], '絵_' + (i + 1) + '_' + (品々[i].題 || 'デザイン').replace(/[\\\/:*?"<>|\s]+/g, '_').slice(0, 30) + (/png/.test(b.type) ? '.png' : /webp/.test(b.type) ? '.webp' : '.jpg'), { type: b.type || 'image/jpeg' }); }) });
    }

    // ---- 題・メモ・組
    function 組の候補(親2, 欄) { var a = 組々(); if (!a.length) return; var 候 = 要('div', 'dz-組', 親2); 候.setAttribute('data-眺める', ''); a.forEach(function (g) { var b = 要('button', '', 候, '🏷 ' + g); b.onclick = function () { 欄.value = g; }; }); }
    function 帳へ写す(p, x) { return 中身(p).then(function (b) { return 口.足す(b, { 題: x.題 != null ? x.題 : p.題, メモ: x.メモ || (p.題.length > 40 ? p.題 : ''), 組: x.組, 質: 0.92, 大: true }); }).then(function (r) { if (!r.品 || !r.品.id) throw { わけ: 'つながらなかったよ。宿が預かったから、つながったら写しが入るよ' }; 帳 = [r.品].concat(帳 || []); return 道具.口.絵を描く({ 消す: p.id }).then(function () { }, function () { }).then(function () { 門 = 門.filter(function (q) { return q.id !== p.id; }); return r.品; }); }); }
    function 組の紙(品々) {
      var c = 要('div', 'dz-紙', 場); 要('p', 'dz-文', c, '入れる組の名前（空にすると 組から外すよ）'); var 欄 = 部.欄(c, { 字: '組', 値: 今の組(), 印: '例: 和柄・ラベル' }); 欄.maxLength = 20; 組の候補(c, 欄);
      c.appendChild(列の.作る([{ 絵: '🏷', 字: '組にする', 主: true, 使えない: 忙しい, 押す: function () {
        if (忙しい || !品々.length) return; var 名 = 欄.value.replace(/\s+/g, ' ').trim().slice(0, 20), ids = 品々.filter(function (p) { return !p.門か; }).map(function (p) { return p.id; }), 門の = 品々.filter(function (p) { return p.門か && p.組 !== 名; }); 忙しい = true; 選.字.textContent = '組にしているよ…';
        (ids.length ? 口.組にする(ids, 名) : Promise.resolve()).then(function () { (帳 || []).forEach(function (p) { if (ids.indexOf(p.id) >= 0) p.組 = 名; }); return 門の.reduce(function (q, p) { return q.then(function () { return 帳へ写す(p, { 組: 名 }); }); }, Promise.resolve()); })
          .then(function () { 道具.知らせ.出す(名 ? '組「' + 名 + '」に ' + 品々.length + '枚入れたよ' : 品々.length + '枚を組から外したよ'); 組の目 = 名 || null; 注意 = ''; 見せる数 = 48; 選び終える(); }, function (e) { 注意 = '組にできなかった（' + わけ字(e) + '）'; 忙しい = false; 紙 = ''; 描く(); });
      } }, { 字: 'やめる', 押す: function () { 紙 = ''; 描く(); } }], { 名: '組' }).箱);
    }
    function 直す紙(p) {
      var c = 要('div', 'dz-紙', 場), 題 = 部.欄(c, { 字: '題', 値: p.題.slice(0, 40) }), メ = 部.欄(c, { 字: 'メモ', 値: p.メモ, 複数: true }), 組 = 部.欄(c, { 字: '🏷 組（なくてもいいよ）', 値: p.組, 印: '例: 和柄' }); 題.maxLength = 40; メ.maxLength = 400; 組.maxLength = 20; 組の候補(c, 組);
      c.appendChild(列の.作る([{ 絵: '✔', 字: '直す', 主: true, 使えない: 忙しい, 押す: function () {
        if (忙しい) return; 忙しい = true; var x = { 題: 題.value, メモ: 口.印つき(メ.value, p.印), 組: 組.value };
        (p.門か ? 帳へ写す(p, x) : 口.直す(p.id, x).then(function (r) { var q = (帳 || []).filter(function (y) { return y.id === p.id; })[0], n = r.品 || x; if (q) { q.題 = n.題; q.メモ = n.メモ; q.組 = n.組 || ''; } return q || { id: p.id, 題: x.題, メモ: x.メモ, 組: x.組, 日: p.日 }; })).then(function (q) { 忙しい = false; 紙 = ''; 注意 = ''; 見る品 = 帳の品(q); 道具.知らせ.出す('直したよ'); 描く(); }, function (e) { 忙しい = false; 注意 = '直せなかった（' + わけ字(e) + '）'; 紙 = ''; 描く(); });
      } }, { 字: 'やめる', 押す: function () { 紙 = ''; 描く(); } }], { 名: '題とメモ' }).箱);
    }

    // ---- 1枚
    function 一枚を描く() {
      var p = 見る品, i = 要('img', 'dz-見る', 場), u = 小[p.鍵]; i.alt = p.題 || '絵'; if (u && u !== '無' && u !== '届かない') i.src = u;
      var 約 = 一枚の中身(p).then(function (b) { if (見る品 === p) i.src = URL.createObjectURL(b); return b; }); 約.then(null, function () { });
      function 大で(f) { 約.then(f, function (e) { 道具.知らせ.出す('大きい絵を読めなかったよ（' + わけ字(e).slice(0, 60) + '）'); }); }
      i.onclick = function () { 大で(function (b) { var v = URL.createObjectURL(b); 部.大きく見る({ 数: 1, 取る: function () { return v; } }); }); };
      if (p.題) 要('div', 'dz-題', 場, p.題); if (p.メモ) 要('p', 'dz-文', 場, p.メモ); 要('p', 'dz-注', 場, [p.組 ? '🏷 ' + p.組 : '', p.日].filter(Boolean).join('　')); 注();
      借.列([{ 絵: '🖌', 字: 'これで描く', 主: true, 押す: function () { 大で(function (b) { 見る品 = null; 描く(); 借.描く([b]); }); } }, { 絵: '🎨', 字: '画風', 押す: function (ev) { var 元 = ev.currentTarget; 大で(function (b) { 借.画風(b, p.題, 元); }); } }, { 絵: '🛒', 字: '売り物', 押す: function () { if (p.門か) return 写して売る(p); 売開 = true; 紙 = ''; 描く(); try { 場.querySelector('.um').scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (e) { } } }, { 絵: '🏷', 字: '題と組', 押す: function () { 紙 = 紙 === '直す' ? '' : '直す'; 描く(); } },
        { 絵: '✂', 字: '切り抜く', 奥: true, 押す: function () { 大で(function (b) { 切り抜く(p, b); }); } }, { 絵: '💾', 字: '端末に保存', 奥: true, 押す: function () { 大で(function (b) { 借.保存(URL.createObjectURL(b), p.題.slice(0, 30) || undefined); }); } }, { 絵: '💬', 字: 'チャットへ', 奥: true, 押す: function () { 大で(function (b) { チャットへ([p], [b]); }); } }, { 絵: '🗑', 字: p.門か ? '消す' : '還す', 危: true, 押す: function () { 紙 = '還す'; 描く(); } }], { 名札: p.題 || '棚の絵', 外す: function () { 見る品 = null; 紙 = ''; 注意 = ''; 描く(); } });
      if (紙 === '直す') 直す紙(p); if (紙 === '還す') 還す紙(p); if (紙 && 紙.切) 元をどうする(p, 紙.切);
      if (売開 && !紙 && !p.門か) 売面 = 売.紙の面(道具, 場, p, function () { return 約; }, { 外した: function () { 売開 = false; 描く(); }, 大きく: function (x) { 大で(function (b) { 見る品 = null; 描く(); 借.大きく(b, x.幅 / x.高さ); }); } });
      部.ボタン(場, { 絵: '‹', 字: '棚へもどる', 形: '戻る', 押す: function () { 見る品 = null; 紙 = ''; 注意 = ''; 描く(); } });
    }
    function 写して売る(p) { if (忙しい) return; 忙しい = true; 道具.知らせ.出す('🛒 前の形でしまった絵だから、棚へ写しているよ…'); 帳へ写す(p, { 組: p.組 }).then(function (q) { 忙しい = false; 売開 = true; 見る品 = 帳の品(q); 紙 = ''; 注意 = ''; 描く(); }, function (e) { 忙しい = false; 注意 = '写せなかった（' + わけ字(e) + '）'; 描く(); }); }
    function 問い(文, はい, する, 二) { // 確かめの紙
      var c = 要('div', 'dz-紙', 場); c.setAttribute('role', 'alertdialog'); 要('p', 'dz-文', c, 文); var 列 = 列の.作る([{ id: 'は', 字: はい, 主: true, 使えない: 忙しい, 押す: function () { if (!忙しい) する(false); } }].concat(二 ? [{ 字: 二, 使えない: 忙しい, 押す: function () { if (!忙しい) する(true); } }] : [], [{ 字: 'やめる', 押す: function () { 紙 = ''; 描く(); } }]), { 名: '確かめ' }); c.appendChild(列.箱); try { c.scrollIntoView({ block: 'nearest' }); } catch (e) { }
    }
    function 還す紙(p) {
      問い((売か(p) ? '🛒 売り物の紙も いっしょに外すよ。' : '') + (p.門か ? 'この絵を消すよ。前の形でしまった絵だから、消すと戻せないの' : 'この絵を 魂の還る場所 へ動かすよ。棚からは消えるけど、14日のあいだは戻せるよ'), p.門か ? '消す' : '動かす', function () {
        忙しい = true; (p.門か ? 道具.口.絵を描く({ 消す: p.id }).then(function (r) { if (!r || !r.済) throw r; }) : 口.還す(p.id)).then(function (r) { 忙しい = false; if (p.門か) 門 = 門.filter(function (q) { return q.id !== p.id; }); else { if (売か(p)) 売.外す(道具, p.id).then(null, function () { }); 帳 = (帳 || []).filter(function (q) { return q.id !== p.id; }); } 見る品 = null; 紙 = ''; 注意 = ''; 道具.知らせ.出す(p.門か ? '消したよ' : r && r.わけ ? '棚から外したよ（' + r.わけ + '）' : '魂の還る場所へ動かしたよ（14日のあいだは戻せるよ）'); 描く(); }, function (e) { 忙しい = false; 紙 = ''; 注意 = (p.門か ? '消せなかった（' : '動かせなかった（') + わけ字(e) + '）'; 描く(); });
      });
    }
    function 切り抜く(p, b) { 参.切る(道具, b).then(function (切) { if (!切 || 見る品 !== p) return; if (p.門か) return 切ってしまう(p, 切, false); 紙 = { 切: 切 }; 描く(); }); }
    function 元をどうする(p, 切) { 問い('切り抜いた絵を 棚に入れるね。元の絵は どうする？（還しても 14日は戻せるよ）', '元も残す', function (還す) { 切ってしまう(p, 切, 還す); }, '元は還す'); }
    function 切ってしまう(p, 切, 還す) {
      忙しい = true; 道具.知らせ.出す('✂ しまっているよ…');
      (p.門か ? 口.足す(切, { 題: p.題, 組: p.組, 質: 0.92 }) : 口.切り抜く(p.id, 切, 還す, !!p.印).then(function (r) { // 描いた時の覚えの印は、切り抜いた方にも引きつぐ
        return r.品 && r.品.id && p.印 && !口.覚えの印(r.品.メモ) ? 口.直す(r.品.id, { 題: r.品.題, メモ: 口.印つき(r.品.メモ, p.印), 組: r.品.組 }).then(function (q) { if (q.品) r.品 = q.品; return r; }, function () { return r; }) : r;
      })).then(function (r) {
        忙しい = false; 紙 = ''; if (!r.品) { 注意 = r.預かった ? 'つながらなかったから 宿が預かったよ。つながったら 棚に入るね' : '切り抜けなかった'; 描く(); return; }
        帳 = 帳 || []; var k = -1; 帳.forEach(function (q, n) { if (!p.門か && q.id === p.id) k = n; }); if (k < 0) 帳.unshift(r.品); else 帳.splice(k, 0, r.品); if (r.元を還した) 帳 = 帳.filter(function (q) { return q.id !== p.id; });
        見る品 = 帳の品(r.品); 小[見る品.鍵] = URL.createObjectURL(切); 注意 = ''; 道具.知らせ.出す(r.元を還した ? '切り抜いてしまったよ。元の絵は 魂の還る場所 へ動かしたよ' : '切り抜いて、元のとなりにしまったよ'); 描く();
      }, function (e) { 忙しい = false; 紙 = ''; 注意 = '切り抜けなかった（' + わけ字(e) + '）'; 描く(); });
    }

    // ---- 入れる（写真・スクショ・リンク → 題とメモを書いて しまう）
    function 入れる(fs) { 道具.荷物.受けとりきる(fs).then(function (r) { var 良 = r.品.filter(道具.荷物.絵か); if (r.だめ.length || 良.length < r.品.length) 道具.知らせ.出す('読めなかった物があるよ' + (r.だめ[0] ? '（' + r.だめ[0].わけ + '）' : '（絵ではないみたい）')); if (良.length) 下書きに(良.slice(0, 10), ''); }); }
    function 下書きに(絵々, メモ) { if (下書き) 絵々 = 下書き.絵々.concat(絵々).slice(0, 10); 下書き = { 絵々: 絵々, 題: 下書き ? 下書き.題 : '', メモ: 下書き && 下書き.メモ || メモ, 組: 今の組() !== 描いた組 ? 今の組() : '' }; 見る品 = null; 選 = null; 紙 = ''; リ開 = false; 描く(); }
    function 貼るボ() { 参.コピーを読む(道具).then(function (x) { if (x.絵) 下書きに([x.絵], ''); else リンクを入れる(x.リンク); }, function (e) { 道具.知らせ.出す('📋 ' + わけ字(e)); }); }
    function リンクを入れる(t) { 道具.知らせ.出す('🔗 取りに行っているよ…'); return 参.リンクから(道具, t).then(function (b) { 下書きに([b], '見た所: ' + 参.住所か(t).slice(0, 300)); }, function (e) { 道具.知らせ.出す('🔗 ' + わけ字(e)); }); }
    function リンクの欄() { var f = 要('div', 'dz-足し', 場), 欄 = 部.欄(f, { 字: '絵か ページのリンク', 型: 'url', 印: 'https://…' }), b = 部.ボタン(f, { 字: '入れる', 形: '送る', 押す: function () { if (!欄.value.trim()) return; b.disabled = true; リンクを入れる(欄.value).then(function () { b.disabled = false; }); } }); 欄.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); b.click(); } }); 欄.focus(); }
    function 下書きを描く() {
      var d = 下書き; 要('p', 'dz-文', 場, d.絵々.length > 1 ? d.絵々.length + '枚をしまうよ（題とメモは全部に付くよ）' : 'この絵をしまうよ');
      if (d.絵々.length > 1) { var g = 要('div', 'dz-棚', 場); d.絵々.forEach(function (b) { var c = 要('div', 'dz-品', g), i = 要('img', '', c); i.alt = ''; i.src = URL.createObjectURL(b); }); [].forEach.call(g.children, function (c) { c.className = 'dz-品 dz-下見'; }); } else { var i = 要('img', 'dz-見る', 場); i.alt = 'しまう絵'; i.src = URL.createObjectURL(d.絵々[0]); }
      var 題 = 部.欄(場, { 字: '題（なくてもいいよ）', 値: d.題 }), メ = 部.欄(場, { 字: 'メモ（どこが好きか・見た場所 など）', 値: d.メモ, 複数: true }), 組 = 部.欄(場, { 字: '🏷 組（なくてもいいよ）', 値: d.組, 印: '例: 和柄' }); 題.maxLength = 40; メ.maxLength = 400; 組.maxLength = 20; 題.oninput = function () { d.題 = 題.value; }; メ.oninput = function () { d.メモ = メ.value; }; 組.oninput = function () { d.組 = 組.value; }; 注();
      借.列([{ 絵: '💾', 字: 'しまう', 主: true, 使えない: 忙しい, 押す: しまう }, { 絵: '🖌', 字: 'これで描く', 使えない: 忙しい, 押す: function () { var a = d.絵々.slice(0, 参.上限); 下書き = null; 描く(); 借.描く(a); } }, { 字: 'やめる', 使えない: 忙しい, 押す: function () { 下書き = null; 注意 = ''; 描く(); } }]);
    }
    function しまう() {
      var d = 下書き; if (!d || 忙しい) return; 忙しい = true; 注意 = 'しまっているよ…（' + d.絵々.length + '枚）'; 描く(); var 済 = 0, 預 = 0, 残 = [], わけ = '';
      d.絵々.reduce(function (q, b, i) { return q.then(function () { return 口.足す(b, { 題: d.絵々.length > 1 && d.題 ? d.題.slice(0, 34) + '（' + (i + 1) + '）' : d.題, メモ: d.メモ, 組: d.組.trim() }); }).then(function (r) { if (r.預かった) 預++; else { 済++; if (r.品) 帳 = [r.品].concat((帳 || []).filter(function (p) { return p.id !== r.品.id; })); } }, function (e) { わけ = わけ字(e); 残.push(b); }); }, Promise.resolve()).then(function () {
        忙しい = false; 注意 = (わけ ? 'しまえなかった絵が ' + 残.length + '枚あるよ（' + わけ + '）' : '') + (預 ? 'つながらなかった ' + 預 + '枚は宿が預かったよ。つながったら自動でしまうね' : '');
        道具.知らせ.出す(済 ? '棚に ' + 済 + '枚しまったよ' : 預 && !わけ ? 預 + '枚は宿が預かったよ。つながったら自動でしまうね' : 'しまえなかった（' + わけ + '）'); if (残.length) d.絵々 = 残; else 下書き = null; 描く(); // しまえなかった絵は 手元に残す
      });
    }
    function 残す(b, 文, 印) { 文 = String(文 || ''); return 口.足す(b, { 題: 文.slice(0, 40), メモ: 文.length > 40 ? 文 : '', 組: 描いた組, 質: 0.92, 印: 印, 大: true }).then(function (r) { if (r.品 && r.品.id) 帳 = [r.品].concat((帳 || 口.前の目録()).filter(function (p) { return p.id !== r.品.id; })); return r; }); }

    var 読んだ時 = 0;
    return {
      見えた: function () { if (選 && 選.目的) 選 = null; if (Date.now() - 読んだ時 > 60e3) { 読んだ時 = Date.now(); 読む(); } else 描く(true); },
      読み直す: function () { if (読んだ時) { 読んだ時 = Date.now(); 読む(); } }, 入れる: 入れる, 残す: 残す,
      // 右上の「共有」が渡す物: 選んでいる絵 → 1枚の画面で見ている絵 の順
      渡す: function () { var 列 = 選 && !選.目的 && 選.鍵.length ? 選んだ品() : 見る品 ? [見る品] : []; if (!列.length) return null; return (列.length === 1 ? 一枚の中身(列[0]).then(function (b) { return [b]; }) : 中身たち(列)).then(function (絵) { return { 題: 列[0].題 || '絵', 文: '', 絵: 絵, 印: 列.map(function (p) { return p.鍵; }).join() }; }); },
      売りたい絵を: function () { 見る品 = null; 下書き = null; 紙 = ''; 選 = null; 売待ち = true; 描く(); },
      選んで: function (目的, 最多, 受け) { 売待ち = false; 見る品 = null; 下書き = null; 紙 = ''; 選 = { 鍵: [], 目的: 目的, 最多: Math.max(1, 最多), 受け: 受け }; 描く(); }
    };
  }
};
