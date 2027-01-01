// 「絵」の画面の中身（版5）2026-12-28。塊/お絵かき.js が、窓を初めて開いた時に読む
//  🖌 描く … 言葉と、参考の絵（写真・スクショ・リンク・棚・書庫・宿の子。4枚まで。塊/参考の絵.js）→ 門の /_e。描けた絵は「棚に残す」を押すまで どこにも置かない
//           描けた絵は そのまま次の参考にできる（続きを直す）・画風だけ替えられる
//  🖼 棚 … 塊/お絵かき_棚.js（描いた絵も 集めた絵も1つの棚）
// 1本の入力欄（確認モード）で 打つだけでできる事の言葉。値の名は 形と画風の鍵と同じ（試し/打ち分けの試し.js が見る）
window.お絵かきの言葉 = {
  形: { しかく: ['四角', '正方形', 'ましかく', '真四角', 'スクエア', '1対1'], たて: ['縦', '縦長', 'たてなが', '縦向き', 'たてむき', 'ポートレート'], よこ: ['横', '横長', 'よこなが', '横向き', 'よこむき', 'ランドスケープ'] },
  画風: { おまかせ: ['お任せ'], 水彩: ['すいさい', '水彩画', '水彩タッチ', '絵の具風'], 絵本: ['えほん', '絵本タッチ', '童話風'], やわらか: ['柔らか', 'やわらかい', '柔らかい', 'やわらかい画風', '柔らかい画風', 'ふんわり', 'やさしいタッチ', 'パステル調'], アニメ: ['あにめ', 'アニメ調', 'アニメタッチ', 'セル画風'], 線画: ['せんが', 'ラインアート', '白黒線画', 'ペン画', 'ぬりえ風'], 和風: ['わふう', '日本画風', '和テイスト', '和風タッチ', '浮世絵風'], 切り絵: ['きりえ', 'ペーパーカット', '貼り絵風'], 小物: ['小物だけ'] },
  もう1枚: ['もう1枚', 'もういちまい', '描き直して', '別パターン'],
  続きを直す: ['続きを直す', '続きを直して', '今の絵の続きを直して、〜', '今の絵を直して、〜', 'この絵を直して、〜', '続きを直して、〜', '続きを修正して、〜'],
  棚を見る: ['棚を見る', '棚を見せて', '棚を開いて', '棚を見たい', '棚を出して', 'ギャラリー', '作品一覧', '保存一覧'],
  描く面へ: ['描く面へ', '描く画面に戻る', '描く画面に戻って', 'お絵かきに戻る', 'お絵かきに戻って', '棚を閉じて'],
  描く: ['描く', '描いて', 'これを描いて', 'これで描いて', '〜を描いて', '〜を描いてください', '〜を描いてほしい']
};
window.お絵かきの中 = function (道具, 親) {
  var 部 = 道具.部品, し = 道具.しまう, 参 = window.参考の絵, 列の = window.ボタンの列, わけ字 = 参.わけ字;
  function 要(t, c, 親, 字) { var e = document.createElement(t); if (c) e.className = c; if (字 != null) e.textContent = 字; if (親) 親.appendChild(e); if (t === 'button') e.type = 'button'; return e; }
  if (!document.getElementById('ek-形')) {
    var st = document.createElement('style'); st.id = 'ek-形';
    st.textContent = '.ek{max-width:760px;margin:0 auto}.ek [hidden]{display:none!important}.ek-面{display:flex;flex-direction:column;gap:10px}.ek .部-見出し{margin:6px 0 -4px}.ek textarea{width:100%;box-sizing:border-box}.ek-残り{font-size:13px;color:var(--薄い文字);line-height:1.5}.ek-選{display:grid;grid-template-columns:1fr 1fr;gap:8px}' +
      '.ek-選>button{display:flex;align-items:center;justify-content:space-between;gap:6px;min-height:48px;padding:6px 12px;border:1px solid var(--枠);border-radius:var(--角);background:var(--面);color:var(--文字);font:inherit;font-size:15px;text-align:left;cursor:pointer}.ek-選>button small{display:block;font-size:12px;color:var(--薄い文字)}.ek-選>button::after{content:"▾"}' +
      '.ek .ek-描く{width:100%;min-height:54px;font-size:18px}.ek .ek-描く:not(:disabled){background:var(--木の面,var(--差し色));color:var(--生成り,var(--差し色の上の字))}.ek-絵{display:block;max-width:100%;max-height:62vh;margin:0 auto;border-radius:var(--角);border:1px solid var(--枠);background:#fff}.ek-出{display:flex;flex-direction:column;gap:10px}.ek-出:empty{display:none}.ek-待{padding:28px 12px;text-align:center;border:1px dashed var(--枠);border-radius:var(--角)}.ek-描く物{display:none;padding:10px 12px;border:1px solid var(--枠);border-radius:var(--角);background:var(--面);line-height:1.5;overflow-wrap:anywhere}html[data-確認] .ek-描く物{display:block}html[data-確認] .ek-自欄{display:none!important}' + window.お絵かきの棚.形;
    document.head.appendChild(st);
  }
  var 台 = 要('div', 'ek', 親), 今 = { 形: し.読む('形', 'しかく'), 絵柄: し.読む('絵柄', 'おまかせ') }, 描き中 = false, 仕事番 = 0, 最後 = null, 直す所 = false, 門あり = true, 今の面 = '';
  var 札 = 部.札たち(台, [{ 名: '描く', 絵: '🖌' }, { 名: '棚', 絵: '🖼' }], function (n) { 今の面 = n; 描く面.hidden = n !== '描く'; 棚面.hidden = n !== '棚'; if (n === '棚') 棚.見えた(); });
  var 描く面 = 要('div', 'ek-面', 台), 棚面 = 要('div', 'ek-面', 台);

  // ---------- 描く
  部.見出し(描く面, '参考の絵（無くてもいいよ）');
  var 欄箱 = 参.欄(描く面, 道具, { 棚の所: 描く面, 変わった: function () { if (描くボ) 塗る(); } });
  var 欄 = 部.欄(描く面, { 字: '何を描く？（ふつうの言葉でいいよ）', 複数: true, 値: し.読む('下書き', ''), 印: '例: 夜の宿、窓に明かり' }); 欄.maxLength = 300;
  var 自欄 = 欄; while (自欄.parentNode !== 描く面) 自欄 = 自欄.parentNode; 自欄.classList.add('ek-自欄'); var 描く物 = 要('div', 'ek-描く物', 描く面); // 1本の入力欄が出ている間は、自分の欄の代わりに 描く物の字だけを見せる
  欄.addEventListener('input', function () { し.書く('下書き', 欄.value); 直す所 = false; 塗る(); }); 欄.addEventListener('paste', function (ev) { if (欄箱.貼る(ev)) ev.stopPropagation(); });
  // 欄の外で貼った時・窓へ落とした時も 参考に入る
  document.addEventListener('paste', function (ev) { if (描く面.hidden || !描く面.offsetParent || ev.defaultPrevented) return; var t = ev.target, 窓 = 台.closest('.土台-ページ'); if (t && t !== document.body && !(窓 && 窓.contains(t))) return; if (t && /^(INPUT|TEXTAREA)$/.test(t.tagName) && t !== 欄 && !参.貼り物(ev.clipboardData).length) return; 欄箱.貼る(ev); });
  台.addEventListener('dragover', function (ev) { ev.preventDefault(); }); 台.addEventListener('drop', function (ev) { var d = ev.dataTransfer, fs = d ? [].slice.call(d.files || []) : [], u = d && !fs.length ? 参.住所か(d.getData('text/uri-list') || d.getData('text')) : ''; if (!fs.length && !u) return; ev.preventDefault(); if (今の面 === '棚' && fs.length) return 棚.入れる(fs); if (fs.length) 欄箱.足す(fs); else 欄箱.リンク(u); });
  var 選 = 要('div', 'ek-選', 描く面), 形ボ = 要('button', '', 選), 柄ボ = 要('button', '', 選), 形々 = [['しかく', '□ しかく'], ['たて', '▯ たて'], ['よこ', '▭ よこ'], ['もと', '🖼 1枚目と同じ'], ['大しかく', '🛒 □ 大きい しかく（売り物の大きさ・3枚分）'], ['大たて', '🛒 ▯ 大きい たて（売り物の大きさ・3枚分）'], ['大よこ', '🛒 ▭ 大きい よこ（売り物の大きさ・3枚分）']], 柄々 = [['おまかせ', 'おまかせ']].concat(参.画風々, [['小物', '🫙 小物だけ（白い地）']]);
  形ボ.onclick = function () { 部.選ぶ札(形ボ, { 題: '形', 候補: 形々.filter(function (x) { return x[0] !== 'もと' || 欄箱.数(); }).map(function (x) { return { 名: x[1], 鍵: x[0], 今: x[0] === 今.形 }; }), 選んだ: function (n, x) { 今.形 = x.鍵; し.書く('形', x.鍵); 塗る(); } }); };
  柄ボ.onclick = function () { 部.選ぶ札(柄ボ, { 題: '画風', 候補: 柄々.map(function (x) { return { 名: x[0] === 'おまかせ' ? 参考のまま() : x[1], 鍵: x[0], 今: x[0] === 今.絵柄 }; }), 選んだ: function (n, x) { 今.絵柄 = x.鍵; し.書く('絵柄', x.鍵); 塗る(); } }); };
  var 描くボ = 部.ボタン(描く面, { 絵: '🖌', 字: '描く', 形: '大', 押す: function () { 描く(); } }), 残り字 = 要('div', 'ek-残り', 描く面), 出 = 要('div', 'ek-出', 描く面); 描くボ.classList.add('ek-描く');
  function 参考のまま() { return 欄箱.数() ? '参考の絵のまま' : 'おまかせ'; }
  function 名は(並び, 鍵) { return (並び.filter(function (x) { return x[0] === 鍵; })[0] || 並び[0])[1]; }
  function 選字(b, 題, 字) { b.textContent = ''; var s = 要('span', '', b); 要('small', '', s, 題); s.appendChild(document.createTextNode(字)); }
  function 塗る() {
    var 数 = 欄箱.数(); if (今.形 === 'もと' && !数) 今.形 = 'しかく'; 選字(形ボ, '形', 名は(形々, 今.形).replace(/（.*）/, '')); 選字(柄ボ, '画風', 今.絵柄 === 'おまかせ' ? 参考のまま() : 名は(柄々, 今.絵柄));
    欄.placeholder = 数 > 1 ? '例: 1枚目の猫を、2枚目の色合いで' : 数 ? '例: この絵の場所を、雪の夜にして' : '例: 夜の宿、窓に明かり'; 描く物.textContent = 欄.value.trim() ? '描く物: ' + 欄.value.trim() : 直す所 ? 'どこを直す？ チャットの入力欄に打ってね（例: 帽子を赤くして）' : '描きたい物は、チャットの入力欄に打ってね（' + 欄.placeholder + '）'; 描くボ.disabled = 描き中 || !門あり || !欄.value.trim() || 欄箱.だめがある();
  }
  function 残りを出す(n) { if (n == null) return; 残り字.textContent = n > 0 ? 'きょうはあと ' + n + '枚くらい描けるよ（朝9時に戻る・お金はかからない）' : 'きょうの分は描き切ったよ。朝9時に戻るね'; }
  function 様子() { return 道具.口.絵を描く({ 様子: true }).then(function (r) { 門あり = true; if (r.残り == null) 残り字.textContent = '枚数を数える所が止まっているから、朝9時までは少しだけ描けるよ'; else 残りを出す(r.残り); 塗る(); }, function (e) { 門あり = !/門がない/.test(String(e && e.message)); 残り字.textContent = わけ字(e); 塗る(); }); }
  function 待たせる(字) { 出.textContent = ''; var t0 = Date.now(), s = 要('div', 'ek-待', 出, 字); s.setAttribute('role', 'status'); var h = setInterval(function () { if (!s.isConnected) return clearInterval(h); s.textContent = 字 + ' ' + Math.round((Date.now() - t0) / 1000) + '秒'; }, 1000); try { s.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { } return function () { clearInterval(h); s.remove(); }; }
  function 仕事(字, する, 文) { // 描く間は ほかの描くを受けない
    if (描き中) return; 描き中 = true; 塗る(); var 番 = ++仕事番, 済 = 待たせる(字);
    する().then(function (r) { 済(); 残りを出す(r.残り); if (番 === 仕事番) 見せる(r.絵, 文, 字, する, r.印); }, function (e) { 済(); if (e && e.残り != null) 残りを出す(e.残り); if (番 !== 仕事番) return; if (e && e.参考の番 != null && e.種) 欄箱.だめな番(e.参考の番, e.わけ); 部.空(出, わけ字(e)); 部.ボタン(出, { 絵: '🔄', 字: 'もう一度', 押す: function () { 仕事(字, する, 文); } }); }).then(function () { if (番 !== 仕事番) return; 描き中 = false; 塗る(); });
  }
  function 描く() {
    var 文 = 欄.value.trim(); if (描き中 || !文) return; var 形 = 今.形, 絵柄 = 今.絵柄;
    仕事('描いているよ…', function () { return 欄箱.渡す().then(function (x) { return 参.描く(道具, { 文: 文, 参考: x.参考, 手本: x.手本, 形: 形, 絵柄: 絵柄 }); }); }, 文);
  }
  function 画風(絵, 文, 元) { 部.選ぶ札(元 || 出, { 題: 'どの画風に替える？', 候補: 参.画風々.map(function (x) { return { 名: x[1], 鍵: x[0] }; }), 選んだ: function (n, x) { 札.選ぶ('描く'); 仕事('画風を替えているよ…', function () { return 参.画風を替える(道具, 絵, x.鍵); }, (文 ? 文 + '・' : '') + x.鍵); } }); }
  function 絵の名() { return '宿の絵_' + new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 16).replace('T', '_').replace(':', ''); } // 終わりの形（.png など）は 端末に保存 が中身から付ける
  function 保存する(中, 名) { return Promise.resolve(中).then(function (u) { return 道具.小窓.端末に保存({ 名: 名 || 絵の名(), 中: u }); }).then(function (r) { 道具.知らせ.出す('💾 ' + r.字); }, function (e) { 道具.知らせ.出す('保存できなかったよ（' + わけ字(e).slice(0, 60) + '）'); }); }
  function 続きを直す(塊) { 欄箱.空に(); 欄箱.入れる(塊); if (!/^大/.test(今.形)) 今.形 = 'もと'; 欄.value = ''; し.書く('下書き', ''); 直す所 = true; 塗る(); }
  var 使う先 = null; // 作品の「🎨 新しく描く」から来た時だけ。描けた絵を受けて 元の作品へ戻る口
  function 見せる(u, 文, 字, する, 印, もう残した) {
    出.textContent = ''; var i = 要('img', 'ek-絵', 出), 塊 = 参.出を(fetchなしで(u), { 種: '描いた絵', 印: 印 }), 残した = !!もう残した, 私 = 最後 = { u: u, 文: 文, 字: 字, する: する, 印: 印, 塊: 塊, 残した: 残した }; i.alt = 文; i.onload = function () { try { i.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { } }; i.src = u; i.onclick = function () { 部.大きく見る({ 数: 1, 取る: function () { return u; }, 保存: function () { return { 名: 絵の名() }; } }); };
    var 列 = 列の.作る([使う先 ? { 絵: '✓', 字: 'これを使う', 主: true, 押す: function () { var f = 使う先; if (!f) return 道具.知らせ.出す('もう使ったよ'); 使う先 = null; f(塊); } } : null, { id: '残', 絵: '📌', 字: '棚に残す', 主: !使う先, 押す: function () { if (残した) return; 残した = 私.残した = true; 列.直す('残', { 字: '残しているよ…', 使えない: true }); 棚.残す(塊, 文, 印).then(function (r) { 列.直す('残', { 字: '残したよ' }); 注.remove(); 道具.知らせ.出す(r.預かった ? 'つながらなかったから 宿が預かったよ。つながったら 棚に入るね' : '🖼 棚に入れたよ'); }, function (e) { 残した = 私.残した = false; 列.直す('残', { 字: '棚に残す', 使えない: false }); 道具.知らせ.出す('残せなかったよ（' + わけ字(e).slice(0, 60) + '）'); }); } },
      { 絵: '✏', 字: '続きを直す', 押す: function () { 続きを直す(塊); 欄.placeholder = '例: 帽子を赤くして。ほかは そのまま'; try { 描く面.scrollIntoView({ block: 'start' }); } catch (e) { } 欄.focus(); } },
      { 絵: '🎲', 字: 'もう1枚', 押す: function () { 仕事(字, する, 文); } }, { 絵: '🎨', 字: '画風', 押す: function () { 画風(塊, 文, i); } }, { 絵: '💾', 字: '端末に保存', 奥: true, 押す: function () { 保存する(u); } }, { 絵: '🗑', 字: '捨てる', 危: true, 押す: function () { 出.textContent = ''; 最後 = null; } }].filter(Boolean), { 名: 'この絵にする事' });
    if (残した) 列.直す('残', { 字: '残したよ', 使えない: true });
    出.appendChild(列.箱); var 注 = 要('div', 'ek-残り', 出, '「棚に残す」を押すまでは、どこにもしまっていないよ');
  }
  function fetchなしで(u) { var m = /^data:([^;,]+);base64,/.exec(u); return 道具.荷物.b64から(u.slice(m[0].length), m[1]); }

  function 大きく(絵, 比) { 札.選ぶ('描く'); 欄箱.空に(); 欄箱.入れる(絵); 今.形 = 比 > 1.15 ? '大よこ' : 比 < 0.87 ? '大たて' : '大しかく'; 欄.value = 'この絵のまま、細かい所まで ていねいに'; し.書く('下書き', 欄.value); 塗る(); 道具.知らせ.出す('🛒 売り物の大きさで描き直すよ。よかったら「描く」を押してね'); try { 描く面.scrollIntoView({ block: 'start' }); } catch (e) { } }
  var 棚 = window.お絵かきの棚.作る(道具, 棚面, { 描く: function (絵々) { 札.選ぶ('描く'); 欄箱.空に(); 絵々.forEach(function (b) { 欄箱.入れる(b); }); 欄.focus(); }, 画風: function (絵, 文, 元) { 画風(絵, 文, 元); }, 大きく: 大きく, 保存: 保存する, 描けるか: function () { return 門あり; } });
  札.選ぶ('描く'); 塗る();

  // ---------- 1本の入力欄（土台の 名のる。打った言葉を読み分けるのは チャット）。棚に残す・保存・捨てる・売るは 入れない（自分で押す）
  var 言 = window.お絵かきの言葉, 表 = window.打ち分け;
  function 控える() { return { 面: 今の面, 形: 今.形, 絵柄: 今.絵柄, 文: 欄.value, 直す所: 直す所, 参: 欄箱.控える(), 絵: 最後 }; }
  function 戻す(前) { // 描いている途中なら、その絵は届いても出さない（使った枚数は戻らない）
    if (描き中) { 仕事番++; 描き中 = false; } 欄箱.戻す(前.参); 今.形 = 前.形; 今.絵柄 = 前.絵柄; 欄.value = 前.文; 直す所 = 前.直す所; し.書く('形', 今.形); し.書く('絵柄', 今.絵柄); し.書く('下書き', 欄.value);
    var x = 前.絵; if (!x) { 出.textContent = ''; 最後 = null; } else if (x !== 最後 || !出.querySelector('.ek-絵')) 見せる(x.u, x.文, x.字, x.する, x.印, x.残した); if (今の面 !== 前.面) 札.選ぶ(前.面); 塗る();
  }
  function 描けない() { return 描き中 ? 'いま描いているよ。描けてからね' : !門あり ? 'いまは絵を描く所につながらないの' : 欄箱.だめがある() ? '使えない参考の絵があるよ。外してからね' : ''; }
  function 選びの字() { return 名は(形々, 今.形).replace(/（.*）/, '').replace(/^[^ ]+ /, '') + '・' + (今.絵柄 === 'おまかせ' ? 参考のまま() : 今.絵柄); }
  function 頭を読む(文) { // 「たてで、水彩で、猫の絵」の頭を 形と画風に
    for (var i = 0; i < 2; i++) { var m = /^([^、,\s]{1,12})[、,\s]+(.+)$/.exec(文), 頭 = m && m[1].replace(/(で|の|に)$/, ''), 形 = m && 表.値を当てる(言.形, 頭), 柄 = m && !形 && 表.値を当てる(言.画風, 頭); if (!形 && !柄) break; if (形) 今.形 = 形; else 今.絵柄 = 柄; 文 = m[2]; }
    し.書く('形', 今.形); し.書く('絵柄', 今.絵柄); return 文;
  }
  function 描いてもらう(文) { 札.選ぶ('描く'); 欄.value = String(文).slice(0, 300); し.書く('下書き', 欄.value); 直す所 = false; 塗る(); 描く(); }
  function 事(名, 値, する, 主) { return { 名: 名, 言葉: Array.isArray(言[名]) ? 言[名] : [], 値: 値, する: する, 戻す: 戻す, 主: 主 }; }
  var 事々 = [
    事('形', 言.形, function (v) { var 前 = 控える(); 札.選ぶ('描く'); 今.形 = v; し.書く('形', v); 塗る(); return { 字: '次の絵の形を「' + v + '」にしたよ', 前: 前 }; }),
    事('画風', 言.画風, function (v) { var 前 = 控える(); 札.選ぶ('描く'); 今.絵柄 = v; し.書く('絵柄', v); 塗る(); return { 字: '次の絵の画風を「' + v + '」にしたよ', 前: 前 }; }),
    事('もう1枚', '', function () { var わ = !最後 ? 'まだ絵が出ていないよ' : 描けない(); if (わ) return { 字: わ }; var 前 = 控える(), x = 最後; 札.選ぶ('描く'); 仕事(x.字, x.する, x.文); return { 字: 'もう1枚 描くね', 前: 前 }; }),
    事('続きを直す', '字', function (v) {
      var わ = !最後 ? 'まだ絵が出ていないよ' : 描けない(); if (わ) return { 字: わ }; var 前 = 控える(); 札.選ぶ('描く'); 続きを直す(最後.塊);
      if (!v) return { 字: 'どこを直す？（例: 今の絵を直して、帽子を赤く）', 前: 前 }; 描いてもらう(v); return { 字: '今の絵を直すね', 前: 前 };
    }),
    事('棚を見る', '', function () { var 前 = 控える(); 札.選ぶ('棚'); return { 字: '棚を開いたよ', 前: 前 }; }),
    事('描く面へ', '', function () { var 前 = 控える(); 札.選ぶ('描く'); return { 字: '描く画面にしたよ', 前: 前 }; }),
    事('描く', '字', function (v) {
      var わ = 描けない(); if (わ) return { 字: わ }; if (!v && !欄.value.trim()) return { 字: '何を描く？ 描きたい物を打ってね' };
      var 前 = 控える(); 描いてもらう(v ? 頭を読む(v) : 欄.value); return { 字: '描くね（' + 選びの字() + '）', 前: 前 };
    }, '🖌 これを描く')
  ];
  if (道具.画面.名のる) 道具.画面.名のる({ 外へ: true, 見ている: function () { return { 画面: 'お絵かき', 選び: 今の面 === '棚' ? '絵の棚' : 選びの字() + (最後 ? '・描けた絵が1枚出ている' : '') }; }, できる事: function () { return 事々; } });
  if (道具.画面.渡す物) 道具.画面.渡す物({ 無い: '先に、絵を描くか 棚の絵を1枚開いてね', 今: function () { return 今の面 === '棚' ? 棚.渡す() : 最後 ? { 題: '絵', 文: '', 絵: [最後.塊], 印: 最後.印 || 最後.u } : null; } });
  return {
    見えた: function (d) {
      if (d) 使う先 = d.使う || null; 様子(); if (!d) { if (今の面 === '棚') 棚.見えた(); return; } if (d.文) { 欄.value = String(d.文).slice(0, 300); し.書く('下書き', 欄.value); }
      if (d.所 === '棚') { 札.選ぶ('棚'); if (d.売り物) 棚.売りたい絵を(); return; } 札.選ぶ('描く'); if (d.形 && 形々.some(function (x) { return x[0] === d.形; })) 今.形 = d.形; (d.参考 || []).forEach(function (x, k) { var 出 = d.出どころ && d.出どころ[k] ? { 種: '書庫', 元: d.出どころ[k] } : null; if (x instanceof Blob) 欄箱.入れる(参.出を(x, 出)); else fetch(String(x)).then(function (r) { return r.blob(); }).then(function (b) { 欄箱.入れる(参.出を(b, 出)); }, function () { 道具.知らせ.出す('絵を読めなかったよ'); }); }); 塗る();
    },
    棚が変わった: function () { 棚.読み直す(); }
  };
};
