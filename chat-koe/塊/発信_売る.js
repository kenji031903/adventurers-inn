// 発信の 🛒 売る（版1）2026-12-28。塊/発信_中.js が、札を初めて開いた時に読む
// 頼まれた事: 作業場で描いた絵を、発信の側では 選ぶだけで 売り場へ出せる形にしたい
//  ・並ぶのは「絵」の棚で 🛒 売り物 にした絵だけ（置き場は1つ。題や確かめた事も その絵に付いている。塊/売り物.js）
//  ・売り場を選ぶ → 出せる絵を選ぶ → 一式を受け取る。Adobe Stock は 絵と CSV（題・キーワード・分け）、SUZURI と BOOTH は 絵と、貼りつける字
//  ・ここからは どこへも送らない。登録・規約・税の用紙・出品のボタンは 人がする。順番は「出す手順」に書く
//  借 = 塊/発信_書く.js と同じ
window.発信の売る = function (借) {
  var 要 = 借.要, 部 = 借.部, 道具 = 借.道具, 蔵 = 道具.しまう, 売 = window.売り物, 検 = window.売り物の検め, 棚口 = window.絵の棚の口, わけ字 = 売.わけ字;
  var 所 = 蔵.読む('売る所', 'adobe'), 語 = 蔵.読む('売る言葉', 'ja'), 外した = {}, 見る = null, 面 = null, 受 = null, 忙 = '', 小 = {}, 台 = null, 列 = null, わけ = '', 開手順 = false; if (!検.所々[所]) 所 = 'adobe';
  売.見た目();
  if (!document.getElementById('hu-形')) 要('style', '', document.head, '.hu{display:flex;flex-direction:column;gap:12px}.hu [hidden]{display:none!important}.hu-所{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.hu-所>button{min-height:56px;padding:4px;border:1px solid var(--枠);border-radius:var(--角);background:var(--面);color:var(--文字);font:inherit;font-size:14px;line-height:1.35;cursor:pointer}.hu-所>button small{display:block;font-size:12px;font-weight:400}.hu-所>button[aria-pressed=true]{background:var(--差し色);color:var(--差し色の上の字);border-color:transparent;font-weight:700}' +
    '.hu-並{display:flex;flex-direction:column;gap:8px}.hu-品{display:grid;grid-template-columns:44px minmax(0,1fr);align-items:stretch;border:1px solid var(--枠);border-radius:var(--角);background:var(--面);overflow:hidden}.hu-品>label{display:flex;align-items:center;justify-content:center;cursor:pointer}.hu-品 input[type=checkbox]{width:24px;height:24px;margin:0;accent-color:var(--差し色)}.hu-品>button{display:grid;grid-template-columns:72px minmax(0,1fr);gap:10px;align-items:center;min-height:72px;padding:0 10px 0 0;border:0;background:none;color:var(--文字);font:inherit;text-align:left;cursor:pointer}.hu-小{width:72px;height:72px;object-fit:cover;display:block;background:var(--差し色2)}.hu-題{display:block;font-weight:700;font-size:15px;line-height:1.4;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}.hu-状{display:block;font-size:13px;line-height:1.4;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.hu-文{margin:0;font-size:14px;line-height:1.7}.hu-大{display:block;max-width:100%;max-height:46vh;margin:0 auto;border-radius:var(--角);border:1px solid var(--枠);background:#fff}.hu-受{padding:12px;border:2px solid var(--差し色);border-radius:var(--角);background:var(--面);display:flex;flex-direction:column;gap:10px}.hu-受 h4,.hu-受 p{margin:0}.hu details{padding:2px 12px;border:1px solid var(--枠);border-radius:var(--角);background:var(--面)}.hu details[open]{padding-bottom:12px}.hu summary{min-height:44px;padding:10px 0;font-weight:700;font-size:15px;cursor:pointer;box-sizing:border-box}.hu ol{margin:0;padding-left:1.5em;font-size:14px;line-height:1.8}.hu ol li{margin:0 0 6px}').id = 'hu-形';
  var 手順々 = {
    adobe: { 初め: ['Adobe Stock の投稿者の所（上のリンク）を開いて、Adobe の口座で入る。18歳から。口座は1人1つだよ', '電話とメールの確認・住所・税の用紙を入れる。どれも 本人の事だから、宿は代わりに書けないの', '題とキーワードの言葉（日本語か英語）を1つ決めたら、上の「言葉」も 同じにする。あとから混ぜると落ちるよ'],
      毎回: ['上の「一式を受け取る」を押す。絵（JPEG）と「yado_adobe_…csv」が 端末に入るよ', 'Adobe Stock の「アップロード」に、絵を ぜんぶ入れる（CSV は まだ）', '絵が「新規」に並んだら「CSV をアップロード」→ CSV を選んで送る → 画面を読み直すと、題・キーワード・分けが入っている', '絵を選んで「生成 AI ツールを使用して作成」に印。人や建物が写る絵は「人物とプロパティは架空」にも印', '題と分けを ざっと見て、審査へ送る。送ったら ここの「出した にする」を押す'], 注: 'ボタンの名前は 公式の説明（英語）から直した物なので、画面と少しちがうかも。スマホで CSV が選べない時は、CSV の所だけ パソコンでやると早いよ' },
    suzuri: { 初め: ['SUZURI（上のリンク）に入って、お店の名前と 受け取りの口座を入れる'], 毎回: ['上の「一式を受け取る」を押す。絵が 端末に入るよ', 'SUZURI の「つくる」で その絵を入れて、グッズを選ぶ', '題と説明を「一式」の所のボタンで写して 貼る（説明には「AIで描いた絵です」が付いているよ）', '値段（自分の取り分）を決めて、出す', '出したら ここの「出した にする」を押す'], 注: 'SUZURI の画面のボタンの名前は、まだ本物で確かめていないよ' },
    booth: { 初め: ['BOOTH（上のリンク）で ショップを開く。始めるのも 月々も 0円。売れた時に 5.6%＋45円'], 毎回: ['上の「一式を受け取る」を押す。絵が 端末に入るよ', 'BOOTH の商品管理で 新しい商品（ダウンロード商品）を作って、絵を入れる', '題・説明・キーワード（タグ）を「一式」の所のボタンで写して 貼る', '値段を決めて、公開する', '出したら ここの「出した にする」を押す'], 注: '似た絵を いちどに たくさん出すと 止められる決まりがあるよ。少しずつね。BOOTH の画面のボタンの名前は、まだ本物で確かめていないよ' }
  };
  function 今日() { return new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10); }
  function 出した(x) { return (x.出した || {})[所] || ''; }
  function 結果(x) { return 検.検める(x, 所, 売.列(), 語); }
  function 知(t) { 道具.知らせ.出す(t); }
  function 済み面() { if (面) { 面.終わる(); 面 = null; } }
  function 描く(箱) { if (箱) { 済み面(); 箱.textContent = ''; 台 = 要('div', 'hu', 箱); 見る = null; 読む(!売.読めた()); if (売.読めた()) 売.読む(道具, true).then(function () { if (!見る && !忙 && 台.isConnected) 塗る(); }, function () { }); return; } 塗る(); }
  function 読む(初) { わけ = ''; if (!初) return 塗る(); 台.textContent = ''; 部.様子(台, '売り物を出しているよ…'); 売.読む(道具).then(function () { if (台.isConnected) 塗る(); }, function (e) { if (!台.isConnected) return; 台.textContent = ''; 部.空(台, '売り物を読めなかったよ（' + わけ字(e) + '）'); 部.ボタン(台, { 絵: '🔄', 字: 'もう一度', 押す: function () { 読む(true); } }); }); }
  function 小絵を(品々) { var 要る = 品々.filter(function (x) { return !小[x.id]; }).map(function (x) { return x.id; }).slice(0, 48); if (!要る.length || !棚口) return; 要る.forEach(function (id) { 小[id] = '…'; }); 棚口.小さい絵(要る).then(function (o) { 要る.forEach(function (id) { 小[id] = o[id] || '無'; [].forEach.call(台.querySelectorAll('[data-hu="' + id + '"] .hu-小'), function (i) { 絵を入れる(i, id); }); }); }, function () { 要る.forEach(function (id) { delete 小[id]; }); }); }
  function 絵を入れる(i, id) { if (/^(blob|data|https?):/.test(小[id] || '')) i.src = 小[id]; }
  function 塗る() {
    済み面(); 台.textContent = ''; if (見る) return 一枚(); var 皆 = 売.列(), まだ = 皆.filter(function (x) { return !出した(x); }), 済 = 皆.filter(出した);
    var 所列 = 要('div', 'hu-所', 台); 所列.setAttribute('role', 'group'); 所列.setAttribute('aria-label', '売り場'); Object.keys(検.所々).forEach(function (k) { var S = 検.所々[k], b = 要('button', '', 所列, S.絵 + ' ' + S.名), n = 皆.filter(function (x) { return !(x.出した || {})[k] && 検.出せる(検.検める(x, k, 皆, 語)); }).length; b.type = 'button'; 要('small', '', b, '出せる ' + n + '枚'); b.setAttribute('aria-pressed', String(k === 所)); b.onclick = function () { if (忙) return; 所 = k; 蔵.書く('売る所', k); 受 = null; 塗る(); }; });
    if (!皆.length) { 部.空(台, 'まだ 売り物がないよ。「絵」の棚から 売りたい絵を選ぶと、題とキーワードを付けて ここに並ぶの'); 部.ボタン(台, { 絵: '🖼', 字: '棚から選ぶ', 形: '送る', 押す: 棚へ }); return 手順(); }
    if (所 === 'adobe') { var l = 要('label', '部-欄', 台); 要('span', '部-欄の字', l, '題とキーワードの言葉（Adobe の口座と同じに）'); var s = 要('select', '部-欄の中', l); [['ja', '日本語'], ['en', '英語']].forEach(function (a) { var o = 要('option', '', s, a[1]); o.value = a[0]; }); s.value = 語; s.onchange = function () { 語 = s.value; 蔵.書く('売る言葉', 語); 受 = null; 塗る(); }; }
    if (まだ.length) { var 並 = 要('div', 'hu-並', 台); まだ.forEach(function (x) { 行(並, x, true); }); } else 要('p', 'hu-文', 台, 'ここへは ぜんぶ出したよ');
    列 = window.ボタンの列.作る(並び(), { 名: '売り物にする事' }); 台.appendChild(列.箱); if (わけ) 要('p', 'hu-文', 台, '⚠ ' + わけ).setAttribute('role', 'alert'); if (受 && 受.所 === 所) 受け取った();
    if (済.length) { var d = 要('details', '', 台); 要('summary', '', d, '📮 出した絵　' + 済.length + '枚'); var 並2 = 要('div', 'hu-並', d); 済.forEach(function (x) { 行(並2, x, false); }); }
    手順(); 小絵を(皆);
  }
  function 行(親, x, 選べる) {
    var r = 要('div', 'hu-品', 親), 結 = 選べる ? 結果(x) : [], 可 = 選べる && 検.出せる(結), l = 要('label', '', r), 悪 = 結.filter(function (y) { return y.状 !== 'よし'; }); r.setAttribute('data-hu', x.id);
    if (選べる) { var c = 要('input', '', l); c.type = 'checkbox'; c.checked = 可 && !外した[x.id]; c.disabled = !可 || !!忙; c.setAttribute('aria-label', ((x.題 || {}).ja || '絵') + ' を選ぶ'); c.onchange = function () { if (c.checked) delete 外した[x.id]; else 外した[x.id] = 1; if (列) 列.塗る(並び()); }; } else l.textContent = '📮';
    var b = 要('button', '', r); b.type = 'button'; var i = 要('img', 'hu-小', b); i.alt = ''; 絵を入れる(i, x.id); var t = 要('span', '', b); 要('span', 'hu-題', t, (x.題 || {}).ja || '題がまだ'); 要('span', 'hu-状', t, !選べる ? 出した(x) + ' に出した' : 可 ? '✅ 出せる' : (悪.some(function (y) { return y.状 === '止'; }) ? '⛔ ' : '❓ ') + 悪.map(function (y) { return y.名; }).join('・')); b.onclick = function () { if (忙) return; 見る = x.id; 塗る(); 上へ(); };
  }
  function 上へ() { try { 台.scrollIntoView({ block: 'start' }); } catch (e) { } }
  function 選んだ() { return 売.列().filter(function (x) { return !出した(x) && !外した[x.id] && 検.出せる(結果(x)); }); }
  function 並び() { var n = 選んだ().length; return [{ 絵: '📦', 字: 忙 || (n ? n + '枚の一式を受け取る' : '出せる絵がまだ'), 主: true, 使えない: !!忙 || !n, 押す: 受け取る }, { 絵: '🖼', 字: '棚から足す', 使えない: !!忙, 押す: 棚へ }]; }
  function 棚へ() { 道具.掲示板.出す(道具.合図.絵を開く, { 所: '棚', 売り物: true }); }
  // ---------- 1枚を直す
  function 一枚() {
    var x = 売.ある(見る); if (!x) { 見る = null; return 塗る(); } var 約 = 棚口.大きい絵(x.id), i = 要('img', 'hu-大', 台); i.alt = (x.題 || {}).ja || '絵'; 絵を入れる(i, x.id); 約.then(function (b) { if (i.isConnected) i.src = URL.createObjectURL(b); }, function () { });
    部.ボタン(台, { 絵: '‹', 字: '売り物の一覧へもどる', 形: '戻る', 押す: function () { 見る = null; 塗る(); 上へ(); } });
    if (出した(x)) 部.ボタン(台, { 絵: '↩', 字: 検.所々[所].名 + ' へは「まだ」にもどす', 押す: function () { 売.出した(道具, [x.id], 所, '').then(function () { 知('まだ にもどしたよ'); 見る = null; 塗る(); }, function (e) { 知(わけ字(e)); }); } });
    面 = 売.紙の面(道具, 台, { id: x.id, 題: (x.題 || {}).ja || '' }, function () { return 約; }, { 外した: function () { 見る = null; 塗る(); }, 大きく: function (紙) { 約.then(function (b) { 道具.掲示板.出す(道具.合図.絵を開く, { 所: '描く', 参考: [b], 文: 'この絵のまま、細かい所まで ていねいに', 形: 紙.幅 > 紙.高さ * 1.15 ? '大よこ' : 紙.幅 < 紙.高さ * 0.87 ? '大たて' : '大しかく' }); }, function (e) { 知(わけ字(e)); }); } });
  }
  // ---------- 一式を受け取る
  function 受け取る() {
    var 品々 = 選んだ(), 今所 = 所, 今語 = 所 === 'adobe' ? 語 : 'ja', 済 = [], だめ = []; if (忙 || !品々.length) return; わけ = ''; 受 = null; 進み('用意しているよ…'); [].forEach.call(台.querySelectorAll('.hu input,.hu select,.hu-所>button'), function (e) { e.disabled = true; });
    品々.reduce(function (q, x, n) { return q.then(function () { 進み((n + 1) + ' / ' + 品々.length + '枚目…'); return 棚口.大きい絵(x.id).then(function (b) { return 売.仕上げる(b, x, 今所, 今語); }).then(function (b) { return 道具.小窓.端末に保存({ 名: 検.絵の名(x), 中: b }); }).then(function (r) { 済.push(x); 受字 = r.字; }, function (e) { だめ.push([x, わけ字(e)]); }); }); }, Promise.resolve()).then(function () {
      if (今所 !== 'adobe' || !済.length) return; var 名 = 'yado_adobe_' + new Date(Date.now() + 9 * 36e5).toISOString().replace(/\D/g, '').slice(0, 12) + '.csv'; return 道具.小窓.端末に保存({ 名: 名, 中: new Blob([検.CSV(済, 今語, 検.絵の名)], { type: 'text/csv' }) }).then(function () { return 名; });
    }).then(function (csv) { 忙 = ''; if (済.length) 受 = { 所: 今所, 品: 済.map(function (x) { return x.id; }), csv: csv || '' }; わけ = だめ.length ? '受け取れなかった絵が ' + だめ.length + '枚あるよ（' + だめ[0][1] + '）' : ''; if (台.isConnected) { 塗る(); var h = 台.querySelector('.hu-受'); if (h) try { h.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { } } }, function (e) { 忙 = ''; わけ = '絵は入ったけど、CSV を渡せなかったよ（' + わけ字(e) + '）。もう一度押してね'; if (台.isConnected) 塗る(); });
  }
  var 受字 = ''; function 進み(t) { 忙 = t; if (列) 列.塗る(並び()); }
  function 受け取った() {
    var c = 要('div', 'hu-受', 台), 品 = 受.品.map(売.ある).filter(Boolean); 要('h4', '', c, '📦 ' + 品.length + '枚の一式を渡したよ'); 要('p', 'hu-文', c, 受字 + (受.csv ? '。CSV は「' + 受.csv + '」' : '')); 要('p', 'hu-文', c, 'まだ どこにも出していないよ。下の「出す手順」の順で出してね');
    if (受.所 !== 'adobe') 品.forEach(function (x) { 要('p', 'hu-題', c, x.題.ja); function 写(t) { Promise.resolve(道具.小窓.写す(t)).then(function (ok) { 知(ok === false ? '写せなかったよ' : '写したよ。貼りつけてね'); }, function () { 知('写せなかったよ'); }); } c.appendChild(window.ボタンの列.作る([{ 絵: '📋', 字: '題', 押す: function () { 写(x.題.ja); } }, { 絵: '📋', 字: '説明', 押す: function () { 写(検.説明に(x)); } }, { 絵: '📋', 字: 'キーワード', 押す: function () { 写((x.語.ja || []).join(受.所 === 'booth' ? '\n' : ' ')); } }], { 名: x.題.ja + ' の字を写す' }).箱); });
    部.ボタン(c, { 絵: '📮', 字: '出した にする', 押す: function () { var ids = 受.品; 売.出した(道具, ids, 受.所, 今日()).then(function () { 受 = null; 知('📮 ' + ids.length + '枚を「出した」にしたよ'); 塗る(); }, function (e) { 知('印を付けられなかったよ（' + わけ字(e).slice(0, 50) + '）'); }); } });
  }
  function 手順() {
    var h = 手順々[所], S = 検.所々[所], d = 要('details', '', 台); d.open = 開手順; d.ontoggle = function () { 開手順 = d.open; }; 要('summary', '', d, '📖 ' + S.名 + ' へ出す手順'); var a = 要('a', '', 要('p', 'hu-文', d), S.名 + ' を開く ↗'); a.href = S.住所; a.target = '_blank'; a.rel = 'noopener';
    要('p', 'hu-文', d, 'はじめの1回だけ'); var u = 要('ol', '', d); h.初め.forEach(function (t) { 要('li', '', u, t); }); 要('p', 'hu-文', d, '出すたび'); u = 要('ol', '', d); h.毎回.forEach(function (t) { 要('li', '', u, t); }); if (h.注) 要('p', 'hu-文', d, h.注);
  }
  return { 描く: 描く, 見えた: function () { if (台 && 台.isConnected && !見る && !忙) 読む(false); } }; // 棚で足して もどった時に すぐ並ぶ
};
