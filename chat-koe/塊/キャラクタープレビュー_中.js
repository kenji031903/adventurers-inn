// キャラクタープレビューの画面の中身（版3: 01-01 性格・プリセット・服・声の4つの札。まわりの面と道具の2段は 塊/キャラの姿.js。版2: 12-26 愛莉の返事の下に 💞 間柄の札。版1）2026-12-25 セツナ。塊/キャラクタープレビュー.js が、窓を初めて開いた時に読む
//  ✏ 性格 … 今の性格の文が欄に入って出る。自分で書きかえるか、下の欄で「もう少し意地悪に」と頼む（直す所だけが 前と後で出る）。書きかけは端末に残る・下書きは名前を付けて どの端末でも
//  💬 話す … 送ると、いま欄に書いてある性格で返事が来る。👀 くらべる を入れると、今の性格の返事も並ぶ。話は この画面の中だけ（閉じると消える）
//  ✅ 本物に入れる … 前と後を見て押す。入れる先は 人柄 の塊の1か所（チャット・みんなの雑談・円卓・作業場 が そこから借りる）。前の形は控えて、🕘 で戻せる
//  決まり: 性格が変わったら 前の口調の返事を引きずらないように、話の続きは そこから数え直す（区切りの線を出す）
window.キャラクタープレビューの中 = function (道具, 親) {
  var 部 = 道具.部品, 要 = 部.要, 蔵 = 道具.しまう, 人 = 道具.人柄, 直 = window.文書の直し, 子たち = ['愛莉', '奈央', 'ミスト', 'ヒナタ', 'セツナ'], 長 = 人.性格の長さ();
  var 問い = ['おはよう', '疲れた…', 'ほめて', '失敗しちゃった', '好きな食べ物は？', 'からかってみて', 'おやすみ'];
  var 子 = 蔵.読む('子', '愛莉'), 書々 = 蔵.読む('書きかけ', {}) || {}, くらべ = 蔵.読む('くらべ', false) === true, 知恵 = 蔵.読む('知恵', ''), 話々 = {}, 戻し = {}, やり直し = {}, 姿 = null, 札 = null, 番 = 0;
  if (子たち.indexOf(子) < 0) 子 = '愛莉';
  if (!document.getElementById('kp-形')) {
    var st = document.createElement('style'); st.id = 'kp-形';
    st.textContent = '.kp{--kp-字:var(--茶字,var(--文字));--kp-薄:var(--木枠,var(--薄い文字));--kp-枠:var(--金枠,var(--枠));--kp-面:var(--紙,var(--面));--kp-濃:var(--木枠,var(--差し色));--kp-濃字:var(--生成り,var(--差し色の上の字));container-type:size;display:flex;flex-direction:column;flex:1 1 0;min-height:0;height:100%;position:relative;color:var(--kp-字);background:var(--kp-面)}.wk-中>.kp{height:auto}.wk-中:has(>.kp){padding-bottom:0}.kp-面>.nyu{padding-bottom:calc(env(safe-area-inset-bottom) + 26px)}.kp [hidden]{display:none!important}' +
      '.kp-子たち{flex:0 0 auto;display:flex;gap:2px;padding:6px 6px 4px}.kp-子{flex:1 1 0;min-width:0;min-height:58px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:4px 0;border:0;border-bottom:3px solid transparent;background:none;color:inherit;font:inherit;font-size:12px;cursor:pointer;position:relative}.kp-子[aria-pressed=true]{border-bottom-color:var(--kp-濃);font-weight:700}.kp-子 .kp-印{position:absolute;top:0;left:calc(50% + 10px);min-width:20px;height:20px;border-radius:99px;background:var(--kp-面);border:1px solid var(--kp-枠);font-size:11px;line-height:18px;text-align:center}' +
      '.kp-切{flex:0 0 auto;display:flex;border-top:1px solid var(--kp-枠);border-bottom:1px solid var(--kp-枠)}.kp-切 button{flex:1;min-height:44px;border:0;background:none;color:var(--kp-薄);font:inherit;font-weight:700;cursor:pointer}.kp-切 button[aria-current=true]{background:var(--kp-濃);color:var(--kp-濃字)}' +
      '.kp-体{flex:1 1 0;min-height:0;display:flex}.kp-面{flex:1 1 0;min-width:0;min-height:0;display:flex;flex-direction:column}.kp-体[data-面="書"]>.kp-話,.kp-体[data-面="話"]>.kp-書{display:none}' +
      '@container (min-width:700px){.kp-切{display:none}.kp-体{border-top:1px solid var(--kp-枠)}.kp-体[data-面]>.kp-面{display:flex}.kp-書{border-right:1px solid var(--kp-枠)}}' +
      '.kp-巻{flex:1 1 0;min-height:0;overflow-y:auto;overscroll-behavior:contain;display:flex;flex-direction:column;gap:8px;padding:10px 12px}.kp-頭{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--kp-薄)}.kp-頭>span{flex:1;min-width:0}.kp-文{flex:1 0 auto;min-height:190px;width:100%;box-sizing:border-box;resize:none;font:inherit;font-size:16px;line-height:1.75;padding:10px 12px;border:1px solid var(--kp-枠);border-radius:var(--角);background:var(--kp-面);color:var(--kp-字);overflow:hidden}.kp-文:focus,.kp-短:focus{outline:2px solid var(--kp-濃);outline-offset:-1px}' +
      '.kp-下{display:flex;flex-wrap:wrap;gap:8px}.kp-下 .部-ボ{min-height:44px}.kp-下 .kp-入{margin-left:auto}.kp-たたみ{border:1px solid var(--kp-枠);border-radius:var(--角);padding:0 12px;font-size:14px;line-height:1.7}.kp-たたみ summary{min-height:44px;display:flex;align-items:center;cursor:pointer;font-weight:700}.kp-たたみ summary::after{content:"▾";margin-left:auto}.kp-たたみ[open] summary::after{content:"▴"}.kp-たたみ p{margin:0 0 10px;overflow-wrap:anywhere}' +
      '.kp-短{width:100%;box-sizing:border-box;min-height:92px;resize:vertical;font:inherit;font-size:16px;line-height:1.6;padding:8px 10px;margin:0 0 10px;border:1px solid var(--kp-枠);border-radius:var(--角);background:var(--kp-面);color:var(--kp-字)}' +
      '.kp-帯{flex:0 0 auto;display:flex;align-items:center;gap:6px;padding:6px 8px;border-bottom:1px solid var(--kp-枠)}.kp-帯 .部-ボ{min-height:44px;font-size:14px;padding:4px 10px}.kp-帯 .部-ボ[aria-pressed=true]{background:var(--kp-濃);color:var(--kp-濃字);border-color:var(--kp-濃)}.kp-帯 .kp-空き{flex:1}' +
      '.kp-列{flex:1 1 0;min-height:0}.kp-列 .awa-声{display:none}.kp-間{align-self:flex-start;margin:3px 0 6px 58px;font-size:11px;line-height:1.5;color:var(--kp-薄)}.kp-区{align-self:center;margin:10px 0 2px;padding:2px 12px;font-size:12px;color:var(--kp-薄);border-top:1px dashed var(--kp-枠);border-bottom:1px dashed var(--kp-枠)}.kp-返{display:flex;flex-direction:column}.kp-返[data-数="2"]{gap:4px}@container (min-width:1000px){.kp-返[data-数="2"]{flex-direction:row}.kp-返[data-数="2"]>.kp-片{flex:1 1 0;min-width:0}}.kp-片{display:flex;flex-direction:column}.kp-名札{align-self:flex-start;margin:6px 0 -2px 58px;padding:0 10px;border-radius:99px;font-size:12px;line-height:22px;font-weight:700;border:1px solid var(--kp-枠);background:var(--面)}.kp-片[data-種="新"]>.kp-名札{background:var(--kp-濃);color:var(--kp-濃字);border-color:var(--kp-濃)}.kp-古{opacity:.55}' +
      '.kp-問{flex:0 0 auto;display:flex;gap:6px;overflow-x:auto;padding:6px 8px;border-top:1px solid var(--kp-枠);scrollbar-width:none}.kp-問::-webkit-scrollbar{display:none}.kp-問 button{flex:0 0 auto;min-height:44px;padding:0 14px;border:1px solid var(--kp-枠);border-radius:99px;background:var(--kp-面);color:var(--kp-字);font:inherit;font-size:14px;cursor:pointer}' +
      '.kp-幕{position:absolute;inset:0;z-index:5;background:#0007;display:flex;align-items:flex-end;justify-content:center}.kp-紙{width:100%;max-width:640px;max-height:94%;display:flex;flex-direction:column;background:var(--kp-面);color:var(--kp-字);border:1px solid var(--kp-枠);border-radius:16px 16px 0 0;box-shadow:0 -4px 20px #0004}@container (min-width:700px){.kp-幕{align-items:center}.kp-紙{border-radius:16px}}.kp-紙の題{flex:0 0 auto;display:flex;align-items:center;gap:8px;padding:10px 8px 6px 16px;font-weight:700;font-size:17px;line-height:1.4}.kp-紙の題>span{flex:1}.kp-紙の題 button{flex:0 0 44px;height:44px;border:0;background:none;color:inherit;font-size:18px;cursor:pointer}.kp-紙の中{flex:1 1 auto;min-height:0;overflow-y:auto;padding:0 16px 12px;line-height:1.7;font-size:15px}.kp-紙の中 h4{margin:14px 0 4px;font-size:14px}.kp-紙の中 p{margin:0 0 8px}.kp-紙の下{flex:0 0 auto;display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;padding:10px 16px calc(env(safe-area-inset-bottom) + 26px);border-top:1px solid var(--kp-枠)}.kp-紙の下 .部-ボ{min-height:48px;padding:4px 18px}' +
      '.kp-差{border:1px solid var(--kp-枠);border-radius:var(--角);overflow:hidden;margin:0 0 8px;font-size:14.5px;line-height:1.7;background:#fffef9;color:#3a2a18}.kp-差>div{padding:6px 10px 6px 30px;position:relative;white-space:pre-wrap;overflow-wrap:anywhere}.kp-差>div::before{position:absolute;left:10px;font-weight:700}.kp-前{background:#fbe9e4}.kp-前::before{content:"−";color:#a3341f}.kp-後{background:#e8f4e2}.kp-後::before{content:"＋";color:#2f6b2a}.kp-差 del{text-decoration:line-through;background:#f1c4b8}.kp-差 ins{text-decoration:none;background:#bfe3b0}' +
      '.kp-行{display:flex;align-items:center;gap:8px;border-bottom:1px solid var(--kp-枠);padding:4px 0}.kp-行>button:first-child{flex:1;min-width:0;min-height:52px;text-align:left;border:0;background:none;color:inherit;font:inherit;cursor:pointer}.kp-行 b{display:block}.kp-行 small{display:block;color:var(--kp-薄);font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
      'html[data-鍵盤] .kp-子たち{display:none}html[data-鍵盤] .kp-書:has(.kp-文:focus)>.nyu{display:none}@container (max-height:470px){.kp-子{min-height:44px}.kp-子>.kp-名{display:none}.kp-子たち{padding:2px 6px 0}.kp-面>.nyu{display:flex;flex-wrap:wrap;align-items:flex-end;gap:0 6px;padding-bottom:calc(env(safe-area-inset-bottom) + 16px)}.kp-面>.nyu>*{flex:1 1 100%;order:-1}.kp-面>.nyu>.nyu-欄の箱{order:1;flex:1 1 0;min-width:0}.kp-面>.nyu .nyu-欄{min-height:44px;max-height:96px}.kp-面>.nyu>.nyu-帯{order:2;flex:0 0 auto;margin:0;gap:6px}.kp-面>.nyu .nyu-状:empty{display:none}}@container (max-height:470px) and (max-width:699px){.kp-問 button{min-height:40px}}';
    document.head.appendChild(st);
  }

  // ---------- いまの文
  function 本() { return 人.性格(子); }
  function 書() { var x = 書々[子], h = 本(); return { 性格: x && typeof x.性格 === 'string' ? x.性格 : h.性格, 短: x && typeof x.短 === 'string' ? x.短 : h.短 }; }
  function 書く(値) { var h = 本(), x = Object.assign(書(), 値); if (x.性格.trim() === h.性格.trim() && x.短.trim() === h.短.trim()) delete 書々[子]; else 書々[子] = x; 蔵.書く('書きかけ', 書々); 印を描く(); }
  function 変えたか(n) { return !!書々[n || 子]; }
  function 整(t) { return String(t || '').replace(/\n{3,}/g, '\n\n').trim(); }
  function わけ(e) { return 部.わけ(e) || 'わけ不明'; }

  // ---------- 骨組み
  var 顔列 = 要('div', 'kp-子たち', 親), 切 = 要('div', 'kp-切', 親), 体 = 要('div', 'kp-体', 親), 書面 = 要('section', 'kp-面 kp-書', 体), 話面 = 要('section', 'kp-面 kp-話', 体), 切ボ = {};
  [['書', '✏ 性格を書く'], ['話', '💬 話してみる']].forEach(function (x) { var b = 切ボ[x[0]] = 要('button', '', 切, x[1]); b.type = 'button'; b.onclick = function () { 面にする(x[0]); }; });
  function 面にする(k) { 体.setAttribute('data-面', k); Object.keys(切ボ).forEach(function (y) { 切ボ[y].setAttribute('aria-current', y === k ? 'true' : 'false'); }); if (k === '話') 下へ(); else 高さ(); (k === '話' ? 話入 : 直入).高さ(); if (姿) 姿.内から(k); }
  子たち.forEach(function (n) { var b = 要('button', 'kp-子', 顔列); b.type = 'button'; b.setAttribute('data-子', n); b.onclick = function () { 子にする(n); }; });
  var 顔印 = ''; function 顔を描く() { var 印 = 子 + '|' + 子たち.map(function (n) { return 変えたか(n) ? 1 : 0; }).join(''); if (印 === 顔印) return; 顔印 = 印; [].forEach.call(顔列.children, function (b) { var n = b.getAttribute('data-子'); b.textContent = ''; b.appendChild(道具.泡.顔の丸(n, { 大きさ: 34 })); 要('span', 'kp-名', b, n); if (変えたか(n)) { var s = 要('span', 'kp-印', b, '✏'); s.title = '書きかけがあるよ'; } b.setAttribute('aria-pressed', n === 子 ? 'true' : 'false'); }); }

  // ---------- ✏ 性格
  var 巻 = 要('div', 'kp-巻', 書面), 頭 = 要('div', 'kp-頭', 巻), 声 = null, マ = 部.マイク(頭, { 題: '声で書く', 押す: function () { if (!声) 声 = 道具.入力.声を付ける(文欄, マ); 声.押す(); } }), 頭字 = 要('span', '', 頭);
  var 文欄 = 要('textarea', 'kp-文', 巻); 文欄.setAttribute('aria-label', '性格の指示書'); 文欄.maxLength = 長.性格; 文欄.spellcheck = false;
  文欄.addEventListener('input', function () { 高さ(); delete やり直し[子]; 書く({ 性格: 文欄.value }); });
  function 高さ() { if (!文欄.clientWidth) return; var 上 = 巻.scrollTop; 文欄.style.height = 'auto'; 文欄.style.height = Math.max(190, 文欄.scrollHeight + 2) + 'px'; 巻.scrollTop = 上; }
  var 下 = 要('div', 'kp-下', 巻);
  var 戻ボ = 部.ボタン(下, { 絵: '↩', 字: '1つ戻す', 押す: function () { 直し歩(-1); } });
  function 直し歩(向) { var 元 = (向 < 0 ? 戻し : やり直し)[子], 先 = 向 < 0 ? やり直し : 戻し; if (!元 || !元.length) return; (先[子] = 先[子] || []).push(書().性格); 書く({ 性格: 元.pop() }); 欄を描く(); 印を描く(); }
  var 元ボ = 部.ボタン(下, { 絵: '🏠', 字: '今の性格に戻す', 押す: function () { if (!変えたか()) return; 控える(); var L = 戻し[子]; delete 書々[子]; 蔵.書く('書きかけ', 書々); 戻し[子] = L; 欄を描く(); 印を描く(); 道具.知らせ.出す('今の性格に戻したよ。「1つ戻す」で、さっきの書きかけに戻れるよ'); } });
  部.ボタン(下, { 絵: '📂', 字: '下書き', 押す: 下書きを見せる });
  部.ボタン(下, { 絵: '🕘', 字: '前の形', 押す: 前を見せる });
  var 入ボ = 部.ボタン(下, { 絵: '✅', 字: '本物に入れる', 形: '送る', 押す: 入れる紙 }); 入ボ.classList.add('kp-入');
  var 短たたみ = 要('details', 'kp-たたみ', 巻); 要('summary', '', 短たたみ, 'みんなで話す時の短い紹介'); 要('p', '', 短たたみ, 'みんなの雑談や円卓では、長い指示書のかわりにこれを使うよ。本物に入れる時に自動で作り直すから、さわらなくても大丈夫。');
  var 短欄 = 要('textarea', 'kp-短', 短たたみ); 短欄.maxLength = 長.短; 短欄.setAttribute('aria-label', '短い紹介'); 短欄.addEventListener('input', function () { 書く({ 短: 短欄.value.replace(/\n+/g, ' ') }); });
  var 決たたみ = 要('details', 'kp-たたみ', 巻); 要('summary', '', 決たたみ, '🔒 いつも付く決まり'); var 決字 = 要('div', '', 決たたみ);
  var 直入 = 道具.入力.欄を作る(書面, { 名前: '性格を直す', 置き文: '言葉で直す（例: もう少し意地悪に）', 写さない: true, 送る: 言葉で直す });
  function 控える() { var L = 戻し[子] = 戻し[子] || []; var t = 書().性格; delete やり直し[子]; if (L[L.length - 1] !== t) L.push(t); if (L.length > 20) L.shift(); }
  function 欄を描く() { var x = 書(); if (文欄.value !== x.性格) 文欄.value = x.性格; if (短欄.value !== x.短) 短欄.value = x.短; 高さ(); 決字.textContent = ''; 要('p', '', 決字, '性格をどう書いても、これは外れないよ。'); 人.性格の決まり(子).forEach(function (t) { 要('p', '', 決字, '・' + t.replace(/^性格より先に守ること: /, '')); }); }

  // ---------- 💬 話す
  var 帯 = 要('div', 'kp-帯', 話面);
  var 比ボ = 部.ボタン(帯, { 絵: '👀', 字: 'くらべる', 題: '今の性格の返事も並べる', 押す: くらべる });
  function くらべる() { くらべ = !くらべ; 蔵.書く('くらべ', くらべ); 印を描く(); if (くらべ && !変えたか()) 道具.知らせ.出す('まだ書きかえていないから、くらべるのは「性格を直す」で直してからだよ'); }
  要('span', 'kp-空き', 帯); var 頭ボ = 部.ボタン(帯, { 絵: '🧠', 字: '', 題: '返事の頭をえらぶ', 押す: function () { 知恵を選ぶ(頭ボ); } });
  部.ボタン(帯, { 絵: '🔁', 字: 'もう一度', 題: 'さっきの言葉を、いまの性格でもう一度', 押す: もう一度 });
  function もう一度() { var L = 話(); var x = L.filter(function (y) { return y.問; }).pop(); if (!x) return 道具.知らせ.出す('まだ何も話していないよ'); if (待ち中()) return; x.古 = true; if (x.el) x.el.classList.add('kp-古'); 送る(x.問); }
  function 掃く() { 話々[子] = []; 話を描く(); }
  部.ボタン(帯, { 絵: '🧹', 字: '', 題: '話をはじめから', 押す: 掃く }).setAttribute('aria-label', '話をはじめから');
  var 列 = 要('div', 'ch-列 kp-列', 話面), 問列 = 要('div', 'kp-問', 話面); 問列.setAttribute('data-払いなし', '');
  問い.forEach(function (t) { var b = 要('button', '', 問列, t); b.type = 'button'; b.onclick = function () { 送る(t); }; });
  var 話入 = 道具.入力.欄を作る(話面, { 名前: 'キャラクタープレビュー', 置き文: '話しかけてみる', 写さない: true, 送る: 送る });
  function 話() { return 話々[子] = 話々[子] || []; }
  function 待ち中() { return 話().some(function (x) { return x.待; }); }
  function 下へ() { requestAnimationFrame(function () { 列.scrollTop = 列.scrollHeight; }); }
  var 知恵の名 = { '': 'おまかせ', 速い: '速い頭', 強い: 'かしこい頭' };
  function 知恵を選ぶ(錨) {
    部.選ぶ札(錨, { 題: '返事の頭をえらぶ', 候補: [{ 名: 'おまかせ（その子のふだんの速い頭）', 今: !知恵, k: '' }, { 名: '速い頭（Haiku）', 今: 知恵 === '速い', k: '速い' }, { 名: 'かしこい頭（Sonnet）。パソコンの返事に近い', 今: 知恵 === '強い', k: '強い' }], 選んだ: function (_, x) { 知恵 = x.k; 蔵.書く('知恵', 知恵); 印を描く(); } });
  }
  function 前の話(種, 文) { // その性格で話した分だけ。性格が変わる前の話・やり直した話は渡さない
    var 出 = []; 話().forEach(function (x) { var r = x.返 && x.返[種]; if (!x.問 || x.古) return; if (!r || r.性格 !== 文) r = x.並び.map(function (k) { return x.返[k]; }).filter(function (y) { return y.性格 === 文; })[0]; if (!r || !r.文) return; 出.push({ だれ: 'けんじ', 文: x.問 }, { だれ: 子, 文: r.文 }); }); return 出.slice(-12);
  }
  function 送る(t) {
    t = String(t || '').trim(); if (!t) return false; if (待ち中()) { 道具.知らせ.出す('返事を待っているところだよ'); return false; }
    var 新文 = 整(書().性格), 今文 = 整(本().性格); if (!新文) { 道具.知らせ.出す('性格の文がからっぽだよ。「性格を直す」で書いてね'); return false; }
    var L = 話(), 前行 = L.filter(function (x) { return x.問; }).pop(), この子 = 子, 変 = 新文 !== 今文;
    if (前行 && 前行.新文 !== 新文) L.push({ 区: 変 ? 'ここから、書きかえた性格' : 'ここから、今の性格' });
    var x = { 問: t, 時: Date.now(), 新文: 新文, 待: 0, 返: {} }; if (くらべ && 変) x.返.今 = { 性格: 今文 }; x.返.新 = { 性格: 新文 }; x.並び = Object.keys(x.返); x.変 = 変; x.待 = x.並び.length;
    var 前々 = {}; x.並び.forEach(function (k) { 前々[k] = 前の話(k, x.返[k].性格); }); L.push(x); 描き足す(); 面にする('話'); if (姿) 姿.話した(t);
    x.並び.forEach(function (k) {
      道具.口.呼ぶ(道具.道.性格を試す, { 子: この子, 性格: x.返[k].性格, 前: 前々[k], 本文: t, 知恵: 知恵 }, { ms: 60000 }).then(function (r) { if (!r || r.無 || !r.文) throw new Error((r && r.わけ) || '返事がからっぽ'); x.返[k].文 = String(r.文); if (姿 && k === '新') 姿.返した(x.返[k].文, この子); x.返[k].頭 = r.頭 || ''; x.返[k].間 = r.間 && typeof r.間 === 'object' ? r.間 : null; }).catch(function (e) { x.返[k].だめ = わけ(e); }).then(function () { x.待--; if (x.返[k].泡) 返事を置く(x.返[k]); if (この子 === 子) 近ければ下へ(); });
    });
  }
  function 近ければ下へ() { if (列.scrollHeight - 列.scrollTop - 列.clientHeight < 260) 下へ(); }
  // 12-26（けんじ「これまでの関係が全部リセットされたような感じ」）: 門が 保管庫の 気持ちの帳 と 間柄の記録 を頭に足して返した時（今は愛莉）、返事の下に小さく出す（渡ったかが ここで分かる）
  function 間の字(m) { var 点 = m.点 != null && isFinite(+m.点) ? '・関係の点 ' + m.点 : ''; return '💞 ' + (m.段 || '間柄') + 点 + (m.表 ? '・記録 ' + (+m.記録 || 0) + ' 行をふまえた返事' : '・数字だけふまえた返事（記録と段の言い方は まだ届いていない）'); }
  function 返事を置く(r) { r.泡.待ち(!r.文 && !r.だめ); r.泡.文を変える(r.文 || (r.だめ ? '（返事が来なかったよ: ' + r.だめ + '。🔁 でもう一度）' : '')); if (r.片 && r.間 && r.文 && !r.間札) r.間札 = 要('span', 'kp-間', r.片, 間の字(r.間)); }
  function 一つ描く(x) {
    if (x.区) { 要('div', 'kp-区', 列, x.区); return; }
    var 組 = x.el = 要('div', 'kp-組' + (x.古 ? ' kp-古' : ''), 列); 組.style.display = 'flex'; 組.style.flexDirection = 'column'; 道具.泡.足す(組, 'けんじ', x.問, { 時: x.時 });
    var 返 = 要('div', 'kp-返', 組); 返.setAttribute('data-数', x.並び.length);
    x.並び.forEach(function (k) { var 片 = 要('div', 'kp-片', 返); 片.setAttribute('data-種', k); if (x.並び.length > 1) 要('span', 'kp-名札', 片, k === '今' ? '今の性格' : '書きかえた性格'); var r = x.返[k]; r.片 = 片; r.間札 = null; r.泡 = 道具.泡.足す(片, 子, '', { 時: x.時 }); 返事を置く(r); });
  }
  var 描いた = 0; function 描き足す() { var L = 話(), 空 = 列.querySelector('.kp-はじめ'); if (空 && L.length) 空.remove(); for (; 描いた < L.length; 描いた++) 一つ描く(L[描いた]); 下へ(); }
  function 話を描く() { 列.textContent = ''; 描いた = 0; if (!話().length) { var e = 要('div', 'zd-空 kp-はじめ', 列); e.textContent = '下の欄で話しかけると、この性格で返すよ。話した中身で、顔も変わる'; e.title = 'ここでの話は、本物のチャットにも記憶にも残らないよ。' + (本物との違い[子] || ''); } 描き足す(); }
  var 仕事の話 = '軽い話の返事は本物と同じ速い頭。仕事の話は、本物だとパソコンの愛莉（Opus）が書くから、言い回しが少しちがうよ。', 本物との違い = { 愛莉: 仕事の話, 奈央: 仕事の話, ミスト: 仕事の話, ヒナタ: 'ヒナタは本物と同じ Gemini が返すよ。', セツナ: 'セツナの本物の返事は Duet のセツナが書くから、ここは雰囲気の見本だよ。' };

  // ---------- 印と字
  function 印を描く() {
    顔を描く(); var 変 = 変えたか(), h = 本(); 頭字.textContent = 変 ? '書きかけ（まだ本物には入っていないよ）' : h.元 ? '今の性格（はじめのまま）' : '今の性格（' + 日の字(h.時) + ' に入れたもの）';
    入ボ.disabled = 元ボ.disabled = !変; 戻ボ.hidden = !(戻し[子] && 戻し[子].length); 比ボ.setAttribute('aria-pressed', くらべ ? 'true' : 'false'); 頭ボ.querySelector('.部-ボの字') || 要('span', '部-ボの字', 頭ボ); 頭ボ.querySelector('.部-ボの字').textContent = 知恵の名[知恵] || 'おまかせ';
    話入.欄.placeholder = 変 ? '書きかえた性格と話す' : '今の性格と話す'; 切ボ.話.textContent = 変 ? '💬 書きかえて話す' : '💬 話してみる'; if (姿) 姿.印();
  }
  function 日の字(ms) { var d = new Date(ms || Date.now()); return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + d.getHours() + ':' + ('0' + d.getMinutes()).slice(-2); }
  function 子にする(n) { if (n === 子) return; if (直入) 直入.マを止める(); 話入.マを止める(); if (声) 声.捨てる(); 子 = n; 蔵.書く('子', n); 紙を閉じる(); 欄を描く(); 印を描く(); 話を描く(); if (姿) 姿.子が替わった(); }

  // ---------- 紙（重ねて出す1枚）
  function 紙を閉じる() { if (札) { var f = 札.閉じた; 札.幕.remove(); 札 = null; 番++; if (f) f(); } }
  function 紙(題, o) {
    紙を閉じる(); var 幕 = 要('div', 'kp-幕', 親), 枚 = 要('div', 'kp-紙', 幕), 上 = 要('div', 'kp-紙の題', 枚); 枚.setAttribute('role', 'dialog'); 枚.setAttribute('aria-label', 題); 幕.setAttribute('data-払いなし', ''); 要('span', '', 上, 題); var x = 要('button', '', 上, '✕'); x.type = 'button'; x.setAttribute('aria-label', '閉じる'); x.onclick = 紙を閉じる;
    var c = 要('div', 'kp-紙の中', 枚), d = 要('div', 'kp-紙の下', 枚); 幕.addEventListener('click', function (e) { if (e.target === 幕) 紙を閉じる(); }); 札 = { 幕: 幕, 中: c, 下: d, 閉じた: o && o.閉じた }; return 札;
  }
  親.addEventListener('keydown', function (e) { if (e.key === 'Escape' && 札) { e.stopPropagation(); 紙を閉じる(); } });
  function 差を描く(箱, 旧, 新) { // 前と後。変わった字に印
    var L = 直.差(整(旧) + '\n', 整(新) + '\n'); if (!L.length) { 要('p', '', 箱, '変わった所はないよ。'); return 0; }
    L.forEach(function (x) {
      var d = 要('div', 'kp-差', 箱), 元 = x.元.replace(/\n$/, ''), 後 = x.新.replace(/\n$/, ''), g = 直.字の差(元, 後);
      function 段(c, 字, 終, 印) { if (!字.trim()) return; var e = 要('div', c, d); e.appendChild(document.createTextNode(字.slice(0, g.始))); if (終 > g.始) 要(印, '', e, 字.slice(g.始, 終)); e.appendChild(document.createTextNode(字.slice(終))); }
      段('kp-前', 元, g.旧終, 'del'); 段('kp-後', 後, g.新終, 'ins');
    }); return L.length;
  }

  // ---------- 言葉で直す
  var 直し中 = false;
  function 言葉で直す(t) {
    if (直し中) { 道具.知らせ.出す('直しの案を考えているところだよ'); return false; } var 前 = 整(書().性格), この子 = 子; if (!前) { 道具.知らせ.出す('性格の文がからっぽだよ'); return false; }
    直し中 = true; var 印 = 紙('直しの案', {}), 私 = 番; 要('p', '', 印.中, '「' + t + '」');  要('p', '', 印.中, '指示書のどこを直すか、考えているよ…');
    道具.口.呼ぶ(道具.道.性格を直す, { 子: この子, 性格: 前, 頼み: t }, { ms: 70000 }).then(function (r) { if (!r || r.無 || !r.文) throw new Error((r && r.わけ) || '返事がからっぽ'); var y = 直.読み解く(r.文), z = 直.当てる(前, y.直し, { 済みは飛ばす: true }); z.文 = 整(z.文); if (!y.直し.length || z.文 === 前 || !z.結果.some(function (k) { return k.ok; })) throw new Error('直す所がうまく決まらなかった。言い方をかえてみて'); if (z.文.length > 長.性格) throw new Error('長くなりすぎた。先に、いらない文を消してね'); return { 言: y.ひとこと, 文: z.文 }; })
      .then(function (y) { 直し中 = false; if (私 !== 番 || !札 || この子 !== 子) return; 案を見せる(t, 前, y); }, function (e) { 直し中 = false; if (この子 === 子 && !姿.欄へ(t) && !直入.欄.value) 直入.入れる(t); if (私 !== 番 || !札) return; 印.中.textContent = ''; 要('p', '', 印.中, '直せなかったよ（' + わけ(e) + '）。頼みの言葉は、下の欄に戻してあるよ。'); 部.ボタン(印.下, { 字: '閉じる', 押す: 紙を閉じる }); });
  }
  function 案を見せる(t, 前, y) {
    var s = 紙('直しの案', {}); 要('p', '', s.中, y.言 || '「' + t + '」に合わせたよ'); 差を描く(s.中, 前, y.文);
    部.ボタン(s.下, { 字: 'やめる', 押す: 紙を閉じる }); 部.ボタン(s.下, { 絵: '💬', 字: 'これで話してみる', 形: '送る', 押す: function () { 控える(); 書く({ 性格: y.文 }); 紙を閉じる(); 欄を描く(); 印を描く(); 面にする('話'); } });
  }

  // ---------- 下書き（どの端末でも同じ。全部で20本）
  function 下書き々() { var a = 蔵.そろえて読む('下書き'); return Array.isArray(a) ? a.filter(function (x) { return x && x.id && x.性格; }) : []; }
  function 下書きを見せる() {
    var s = 紙(子 + 'の下書き', {}); (function 描く() {
      s.中.textContent = ''; s.下.textContent = ''; var L = 下書き々(), 私の = L.filter(function (x) { return x.子 === 子; });
      if (!私の.length) 要('p', '', s.中, 'まだないよ。いま書いてある文に名前を付けて、残しておけるよ。');
      私の.forEach(function (x) { var r = 要('div', 'kp-行', s.中), b = 要('button', '', r); b.type = 'button'; 要('b', '', b, x.名); 要('small', '', b, 日の字(x.時) + '・' + x.性格.replace(/\s+/g, ' ').slice(0, 60)); b.onclick = function () { 控える(); 書く({ 性格: x.性格, 短: x.短 || 本().短 }); 紙を閉じる(); 欄を描く(); 印を描く(); 道具.知らせ.出す('「' + x.名 + '」を出したよ。「1つ戻す」で前の文に戻れるよ'); };
        var 消 = 部.ボタン(r, { 絵: '🗑', 題: '消す', 押す: function () { if (消.getAttribute('data-本気') !== '1') { 消.setAttribute('data-本気', '1'); 消.textContent = '消す？'; setTimeout(function () { if (消.isConnected) { 消.removeAttribute('data-本気'); 消.textContent = '🗑'; } }, 3000); return; } 蔵.そろえて書く('下書き', 下書き々().filter(function (y) { return y.id !== x.id; })); 描く(); } }); 消.setAttribute('aria-label', x.名 + 'を消す'); });
      var 名 = 部.欄(s.中, { 字: 'いまの文に付ける名前', 値: '', 印: '例: いじわる強め' }); 名.maxLength = 20;
      部.ボタン(s.下, { 絵: '💾', 字: 'いまの文を残す', 形: '送る', 押す: function () { var a = 下書き々(); if (a.length >= 20) return 道具.知らせ.出す('下書きは20本まで。いらない物を消してね'); var x = 書(); a.unshift({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), 子: 子, 名: 名.value.trim() || '下書き ' + (私の.length + 1), 性格: 整(x.性格), 短: x.短, 時: Date.now() }); 蔵.そろえて書く('下書き', a); 描く(); } });
    })();
  }
  function 前を見せる() {
    var s = 紙(子 + 'の前の形', {}), L = 人.前の性格(子); if (!L.length) { 要('p', '', s.中, 'まだ入れかえていないから、前の形はないよ。本物に入れると、その前の形がここに残るよ。'); 部.ボタン(s.下, { 字: '閉じる', 押す: 紙を閉じる }); return; }
    要('p', '', s.中, '押すと、いまの本物との違いを見てから戻せるよ。'); L.forEach(function (x) { var r = 要('div', 'kp-行', s.中), b = 要('button', '', r); b.type = 'button'; 要('b', '', b, x.元 ? 'はじめの形' : 日の字(x.時) + ' に入れた形'); 要('small', '', b, x.性格.replace(/\s+/g, ' ').slice(0, 60)); b.onclick = function () { var k = 紙(x.元 ? 'はじめの形に戻す？' : 日の字(x.時) + ' の形に戻す？', {}); 差を描く(k.中, 本().性格, x.性格); 部.ボタン(k.下, { 字: 'やめる', 押す: 紙を閉じる }); 部.ボタン(k.下, { 絵: '↩', 字: 'この形に戻す', 形: '送る', 押す: function () { if (人.性格を入れる(子, x)) { 控える(); delete 書々[子]; 蔵.書く('書きかけ', 書々); 欄を描く(); 印を描く(); 済んだ紙(x.元 ? 'はじめの形に戻したよ' : '前の形に戻したよ', x.性格); } else { 紙を閉じる(); 道具.知らせ.出す('もうその形だよ'); } } }); }; });
  }

  // ---------- ✅ 本物に入れる
  function 入れる紙() {
    var x = 書(), h = 本(), 新 = 整(x.性格), この子 = 子; if (!新) return 道具.知らせ.出す('性格の文がからっぽだよ'); if (!変えたか()) return;
    var s = 紙(子 + 'の性格を、本物に入れる？', {}), 私 = 番, 数 = 差を描く(s.中, h.性格, 新); 要('p', '', s.中, 子 === 'セツナ' ? '入れると、みんなの雑談と円卓のセツナがこの性格になるよ。1対1の返事は Duet のセツナが書くから、下のボタンで文を渡してね。' : '入れると、次の1通からチャット・みんなの雑談・円卓がこの性格になるよ。さわった時のひとことや、先に作ってある短い返事は、声つきの決まった言葉だからそのままだよ。');
    要('h4', '', s.中, 'みんなで話す時の短い紹介'); var 欄 = 要('textarea', 'kp-短', s.中); 欄.maxLength = 長.短; 欄.value = x.短; 欄.setAttribute('aria-label', '短い紹介'); var 様 = 部.様子(s.中, '');
    部.ボタン(s.下, { 字: 'やめる', 押す: 紙を閉じる }); var 入 = 部.ボタン(s.下, { 絵: '✅', 字: '本物に入れる', 形: '送る', 押す: function () { if (!人.性格を入れる(この子, { 性格: 新, 短: 欄.value.trim() || h.短 })) { 紙を閉じる(); return 道具.知らせ.出す('入れる物が変わっていなかったよ'); } delete 書々[この子]; 蔵.書く('書きかけ', 書々); 欄を描く(); 印を描く(); 済んだ紙('本物に入れたよ', 新); } });
    if (数 && 整(x.短) === 整(h.短)) { // 短い紹介を自分で直していない時だけ、新しい性格から作り直す
      入.disabled = true; 様.textContent = '新しい性格に合わせて作り直しているよ…'; var さわった = false; 欄.addEventListener('input', function () { さわった = true; 入.disabled = false; });
      道具.口.呼ぶ(道具.道.性格を短く, { 子: この子, 性格: 新 }, { ms: 40000 }).then(function (r) { if (私 !== 番) return; if (!r || r.無 || !r.文) throw new Error((r && r.わけ) || ''); if (!さわった) 欄.value = 短く切る(String(r.文).replace(/\s*\n+\s*/g, ' ').trim()); 様.textContent = '新しい性格から作り直したよ。気になる所は直してね'; }).catch(function (e) { if (私 === 番) 様.textContent = '作り直せなかったよ（' + わけ(e) + '）。前の紹介のままでも入れられるよ'; }).then(function () { if (私 === 番) 入.disabled = false; });
    }
  }
  function 短く切る(t) { if (t.length <= 長.短) return t; var a = t.slice(0, 長.短), i = Math.max(a.lastIndexOf('。'), a.lastIndexOf('／')); return i > 40 ? a.slice(0, a.charAt(i) === '。' ? i + 1 : i) : a; }
  function 済んだ紙(題, 文) {
    var s = 紙('✅ ' + 題, {}); 要('p', '', s.中, '前の形は「🕘 前の形」に残してあるよ。');
    var 先 = 子 === 'セツナ' ? 'セツナ' : '愛莉'; 要('p', '', s.中, 子 === 'セツナ' ? 'Duet のセツナにも渡すと、1対1の返事もこの性格に合わせるよ。' : 'パソコンの愛莉は、自分の指示書も持っているよ。仕事の返事までそろえたい時は、愛莉に渡してね。');
    部.ボタン(s.下, { 絵: '📮', 字: 先 + 'に渡す文を書く', 押す: function () { var n = 子; 紙を閉じる(); 道具.掲示板.出す(道具.合図.個別へ渡す, { 子: 先, 文: n === 'セツナ' ? 'キャラクタープレビューで、セツナの性格をこの文に決めたよ。これからこの感じでね。\n\n' + 文 : n + 'の性格を、キャラクタープレビューでこの文に決めたよ。保管庫の人柄の「' + n + '」も、この文に合わせて直してほしい。前の形は控えておいてね。\n\n' + 文 }); } }); 部.ボタン(s.下, { 字: '閉じる', 形: '送る', 押す: 紙を閉じる });
  }

  蔵.そろったら(function () { if (親.clientWidth) { 印を描く(); if (document.activeElement !== 文欄) 欄を描く(); } });
  if (typeof ResizeObserver === 'function') { var 前幅 = 0; new ResizeObserver(function () { var w = 文欄.clientWidth; if (w && w !== 前幅) { 前幅 = w; 高さ(); } }).observe(巻); }
  欄を描く(); 印を描く(); 話を描く(); 面にする('話');
  姿 = window.キャラの姿(道具, 親, {
    子: function () { return 子; }, 子たち: 子たち, 子にする: function (n) { if (n === 子) 姿.塗る(); else 子にする(n); }, 本: 本, 書: 書, 書く: function (値) { 書く(値); 欄を描く(); }, 控える: 控える, 長: 長, 変えたか: 変えたか, 話面: 話面, 問い: 問い,
    書きかけ: function () { return 書々[子] || null; }, 書きかけを: function (x) { if (x) 書々[子] = x; else delete 書々[子]; 蔵.書く('書きかけ', 書々); 欄を描く(); 印を描く(); },
    内の面: 面にする, 直し歩: 直し歩, 戻せるか: function () { return !!(戻し[子] && 戻し[子].length); }, 進めるか: function () { return !!(やり直し[子] && やり直し[子].length); },
    送る: 送る, 言葉で直す: 言葉で直す, もう一度: もう一度, 掃く: 掃く, くらべ: function () { return くらべ; }, くらべる: くらべる, 頭の名: function () { return 知恵の名[知恵] || 'おまかせ'; }, 頭を選ぶ: 知恵を選ぶ,
    行く: function (所) { 道具.掲示板.出す(道具.合図.作業場を開く, { 所: 所 }); }
  });
  return { 名のり: 姿.名のり, 見えた: function () { 姿.見えた(); 欄を描く(); 印を描く(); 高さ(); 直入.高さ(); 話入.高さ(); }, 隠れた: function () { 姿.隠れた(); 直入.マを止める(); 話入.マを止める(); if (声) 声.捨てる(); } };
};
