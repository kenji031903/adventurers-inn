// 作業場の入口（版1）2026-12-28 セツナ（頼まれた事: 作業場を、何でも作れる1つのワークスペースに。サイトはサイトごとの一覧に）
//  家 = 「続きから」と、まとまりの札（紙・スライドとチラシ・絵・漫画・動画・切り抜き・サイト・キャラクター。絵・漫画・動画は 1つにまとめず別々の入口に）。札を押すと そのまとまりの1枚へ（所の名は 組/<鍵>）
//  ・まとまりを足す・減らすのは 下の まとまり々 の1か所だけ。よく使うまとまりは、次に開いた時から前へ（見ている間は動かさない）
//  ・ここは並べて押すだけ。品の中身・紙・部屋の持ち主は それぞれの塊のまま。サイトの札は 公開の置き場ごとに1枚（置き場の無いページは1枚ずつ）
//  借 = { 紙: 紙の部屋, 行く(所), 部屋(鍵), 絵(所), 窓(名), 品々(), 様(品) → {全,済,小,届,ふ}, 開く(品), 文(品) → Promise(字|null), 絵を(品, 道) → Promise(Blob|null), 残り(品々) → 数, 公開(d) → Promise, サイトの頭(台), サイトの足(台), 知らせの組(台), チラ々(), 開いた(所) → 時 }
window.作業場の入口 = function (道具, 借) {
  var 部 = 道具.部品, 蔵 = 道具.しまう, 要 = 部.要, 日 = 864e5;
  if (!document.getElementById('en-形')) {
    var st = document.createElement('style'); st.id = 'en-形';
    st.textContent = '.en-札々{display:grid;grid-template-columns:repeat(auto-fill,minmax(158px,1fr));gap:10px}.en-札{display:grid;grid-template-columns:auto 1fr;column-gap:10px;align-items:center;min-height:72px;padding:10px 12px;border:1px solid var(--枠);border-radius:var(--角);background:var(--面);color:var(--文字);font:inherit;text-align:left;box-shadow:var(--光);cursor:pointer;position:relative}.en-札>b{grid-row:1/3;font-size:30px;line-height:1;font-weight:400}.en-札>span{align-self:end;font-weight:700;font-size:15px;line-height:1.3;word-break:keep-all;overflow-wrap:anywhere}.en-札>small{align-self:start;font-size:12px;line-height:1.35;color:var(--薄い文字)}' +
      '.en-続>*:nth-child(n+4){display:none}.en-サイト{border:1px solid var(--枠);border-radius:var(--角);background:var(--面);box-shadow:var(--光);padding:12px;margin:12px auto 0;display:grid;grid-template-columns:128px 1fr;grid-template-rows:auto auto 1fr;gap:4px 12px}.en-見{grid-row:1/4;width:128px;height:168px;overflow:hidden;position:relative;border:1px solid var(--枠);border-radius:8px;background:#fff;padding:0;cursor:pointer;display:grid;place-items:center;font-size:44px}.en-見>iframe{position:absolute;top:0;left:0;width:390px;height:512px;border:0;transform:scale(.3283);transform-origin:0 0;pointer-events:none;background:#fff}' +
      '.en-名{font-weight:700;font-size:16px;line-height:1.35;overflow-wrap:anywhere}.en-様{font-size:13px;line-height:1.55;color:var(--薄い文字)}.en-様>b{display:block;color:var(--文字);font-weight:700}.en-押{align-self:end;display:flex;flex-wrap:wrap;gap:6px}.en-頁々{grid-column:1/-1;margin-top:8px;border-top:1px solid var(--枠)}.en-頁{display:flex;align-items:center;gap:8px;width:100%;min-height:46px;padding:4px 2px;border:0;border-bottom:1px solid var(--枠);background:none;color:var(--文字);font:inherit;text-align:left;cursor:pointer}.en-頁:last-child{border-bottom:0}.en-頁>span{flex:1;min-width:0;font-weight:700;font-size:14px;overflow-wrap:anywhere}.en-頁>small{font-size:12px;color:var(--薄い文字);white-space:nowrap}.en-頁[data-済]>small{color:var(--良い);font-weight:700}' +
      '@media(min-width:900px){.en-札々{grid-template-columns:repeat(auto-fill,minmax(210px,1fr))}.en-続>*:nth-child(n+4){display:flex}.en-続>*:nth-child(n+6){display:none}}';
    document.head.appendChild(st);
  }
  // ---------- まとまり（ここに1行）。直に = 押すと じかにその窓へ。それ以外は 組/<鍵> の1枚へ
  var まとまり々 = [
    { 鍵: '紙', 絵: '📄', 名: '紙', 小: '文章・表・note' },
    { 鍵: 'スライド', 絵: '🪧', 名: 'スライドと\u200bチラシ', 小: '絵や字を置いて作る' },
    { 鍵: '絵', 絵: '🎨', 名: '絵', 小: '描く・絵の棚', 直に: function () { 借.絵('描く'); } },
    { 鍵: '漫画', 絵: '💬', 名: '漫画', 小: '作る・直す', 直に: function () { 借.行く('部屋/漫画'); } },
    { 鍵: '書く', 絵: '✍', 名: 'Xに書く', 小: '文と絵・すぐ出す', 直に: function () { 借.行く('部屋/書く'); } },
    { 鍵: '動画', 絵: '🎬', 名: '動画', 小: '切る・つなぐ・字・音楽', 直に: function () { 借.行く('部屋/動画'); } },
    { 鍵: '切り抜き', 絵: '✂️', 名: '切り抜き', 小: '動画を服に・絵' },
    { 鍵: 'サイト', 絵: '🌐', 名: 'サイト一覧', 小: '直す・公開する' },
    { 鍵: 'キャラ', 絵: '🎭', 名: 'キャラクター', 小: '性格・服・声', 直に: function () { 借.行く('部屋/性格'); } },
    { 鍵: '困りごと', 絵: '🌱', 名: '困りごと帳', 小: '人の困りごとから作る', 直に: function () { 借.行く('部屋/困りごと'); } },
    { 鍵: '副業', 絵: '💼', 名: '副業の作業場', 小: '1件ずつ、決めて作って渡す', 直に: function () { 借.行く('部屋/副業'); } }
  ];
  function 数々() { var o = 蔵.読む('使った', null); return o && typeof o === 'object' ? o : {}; }
  function 使った(鍵) { var o = 数々(), a = (Array.isArray(o[鍵]) ? o[鍵] : []).filter(function (t) { return Date.now() - t < 14 * 日; }); a.push(Date.now()); o[鍵] = a.slice(-20); 蔵.書く('使った', o); }
  var 並び = null; function 並べ直す() { var o = 数々(), 点 = function (x) { return (Array.isArray(o[x.鍵]) ? o[x.鍵] : []).filter(function (t) { return Date.now() - t < 14 * 日; }).length; }; 並び = まとまり々.map(function (x, i) { return { x: x, 点: 点(x), i: i }; }).sort(function (a, b) { return b.点 - a.点 || a.i - b.i; }).map(function (a) { return a.x; }); }

  function 日時(ms) { var d = new Date(ms); return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + d.getHours() + ':' + ('0' + d.getMinutes()).slice(-2); }
  function 短(s, n) { s = String(s || '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n) + '…' : s; }
  function 列(台, 低) { var e = 要('div', 'sg-品々' + (低 ? ' sg-低' : ''), 台); e.setAttribute('data-眺める', ''); return e; }
  function 札(並, o) { var b = 要('button', 'sg-品', 並); b.type = 'button'; if (o.印) b.setAttribute(o.印[0], o.印[1]); 要('b', '', b, o.絵); 要('span', '', b, o.名); if (o.小) 要('small', '', b, o.小); b.onclick = o.押す; return b; }
  function 組の題(台, 字) { return 要('div', 'sg-組', 台, 字); }

  // ---------- 続きから: 紙・チラシ・ページ・部屋を、さわった時の新しい順にまぜる
  function 続き々() {
    var 出 = 借.紙 ? 借.紙.一覧().map(function (x) { return { 絵: x.絵, 名: x.名, 時: x.時 || 0, 印: ['data-紙', x.id], 押す: function () { 借.紙.開く({ id: x.id, 内: true }); } }; }) : [];
    借.品々().concat(借.チラ々()).forEach(function (x) { var 所 = (x.チラ ? 'チラシ/' : '') + '品/' + x.id, t = 借.開いた(所); if (t) 出.push({ 絵: x.絵 || '📄', 名: x.名, 時: t, 印: ['data-続', 所], 押す: function () { 借.行く(所); } }); });
    [['部屋/性格', '🎭', 'キャラクター'], ['部屋/服', '✂️', '動画を服にする'], ['部屋/動画', '🎬', '動画を作る'], ['部屋/漫画', '💬', '漫画を作る'], ['部屋/書く', '✍', 'Xに書く'], ['部屋/困りごと', '🌱', '困りごと帳'], ['部屋/副業', '💼', '副業の作業場']].forEach(function (y) { var t = 借.開いた(y[0]); if (t && Date.now() - t < 7 * 日) 出.push({ 絵: y[1], 名: y[2], 時: t, 印: ['data-続', y[0]], 押す: function () { 借.行く(y[0]); } }); });
    return 出.sort(function (a, b) { return b.時 - a.時; });
  }
  function 家(台) {
    if (!並び) 並べ直す(); var 続 = 続き々().slice(0, 5), 待 = 借.紙 ? 借.紙.待ち() : 0;
    if (続.length || 待) { 組の題(台, '🗒 続きから').style.marginTop = '8px'; var 並 = 列(台, true); 並.classList.add('en-続'); if (待) 札(並, { 絵: '⏳', 名: '書いてもらっている紙', 小: 待 + '枚', 印: ['data-紙', '待ち'], 押す: function () { 借.紙.開く({ 新しく: '頼み', 内: true }); } }); 続.forEach(function (x) { 札(並, { 絵: x.絵, 名: 短(x.名, 22), 小: 日時(x.時), 印: x.印, 押す: x.押す }); }); }
    組の題(台, '何を作る？'); var 札々 = 要('div', 'en-札々', 台); 札々.setAttribute('data-眺める', '');
    並び.forEach(function (x) { var b = 要('button', 'en-札', 札々); b.type = 'button'; b.setAttribute('data-まとまり', x.鍵); 要('b', '', b, x.絵); 要('span', '', b, x.名); 要('small', '', b, x.小); b.onclick = function () { 使った(x.鍵); if (x.直に) x.直に(); else 借.行く('組/' + x.鍵); }; if (x.鍵 === 'サイト') { var 届 = 借.品々().reduce(function (n, y) { return n + 借.様(y).届; }, 0); if (届) 要('i', 'sg-丸', b, '📬 ' + 届).setAttribute('data-色', '届'); } });
    借.知らせの組(台);
  }

  // ---------- まとまりの1枚
  var 紙全部 = false;
  function 紙の札々(台, 種々) { var 並 = 列(台, true); 借.紙.品々().filter(function (x) { return 種々(x.種); }).forEach(function (x) { 札(並, { 絵: x.字, 名: x.名, 印: ['data-作る', x.種], 押す: function () { if (x.所) 借.行く(x.所); else 借.紙.開く({ 新しく: x.種, 内: true }); } }); }); return 並; }
  function 前の紙(台, 合う, 待も) {
    var a = 借.紙.一覧().filter(合う), 待 = 待も ? 借.紙.待ち() : 0; if (!a.length && !待) return; 組の題(台, '🗒 前の紙'); var 並 = 列(台);
    if (待) 札(並, { 絵: '⏳', 名: '書いてもらっている紙', 小: 待 + '枚', 印: ['data-紙', '待ち'], 押す: function () { 借.紙.開く({ 新しく: '頼み', 内: true }); } });
    (紙全部 ? a : a.slice(0, 9)).forEach(function (x) { 札(並, { 絵: x.絵, 名: 短(x.名, 24), 小: x.小, 印: ['data-紙', x.id], 押す: function () { 借.紙.開く({ id: x.id, 内: true }); } }); });
    if (a.length > 9) { var 帯 = 要('div', 'sg-列', 台); 帯.style.marginTop = '10px'; 部.ボタン(帯, { 字: 紙全部 ? '少しだけ出す' : 'ぜんぶ見る（' + a.length + '）', 形: '小', 押す: function () { 紙全部 = !紙全部; 借.描き直す(); } }); }
  }
  function スライドか(x) { return x.形 === 'スライド'; }
  var 面々 = {
    紙: function (台) { if (!借.紙) return; 札(紙の札々(台, function (k) { return k !== 'チラシ' && k !== 'スライド'; }), { 絵: '🪧', 名: 'スライドとチラシへ', 印: ['data-組へ', 'スライド'], 押す: function () { 借.行く('組/スライド'); } }); 前の紙(台, function (x) { return !スライドか(x); }, true); },
    スライド: function (台) {
      if (借.紙) 紙の札々(台, function (k) { return k === 'チラシ' || k === 'スライド'; }); var チ = 借.チラ々().slice(0, 6);
      if (チ.length) { 組の題(台, '🪧 前のチラシ'); var 並 = 列(台); チ.forEach(function (x) { 札(並, { 絵: x.絵 || '🪧', 名: 短(x.名, 24), 印: ['data-続', 'チラシ/品/' + x.id], 押す: function () { 借.行く('チラシ/品/' + x.id); } }); }); }
      if (借.紙) 前の紙(台, スライドか);
    },
    切り抜き: function (台) { var 並 = 列(台); 札(並, { 絵: '👗', 名: '動画を服にする', 小: '人だけを切り抜く', 印: ['data-部屋', '服'], 押す: function () { 借.行く('部屋/服'); } }); 札(並, { 絵: '🖼', 名: '絵を切り抜く', 小: '棚の絵を選んで ✂', 印: ['data-絵へ', '棚'], 押す: function () { 借.絵('棚'); } }); },
    キャラ: function (台) { var 並 = 列(台); 札(並, { 絵: '🎭', 名: 'キャラクター', 小: '書いて、話してみる', 印: ['data-部屋', '性格'], 押す: function () { 借.行く('部屋/性格'); } }); 札(並, { 絵: '🪞', 名: '試着室', 小: '服と動き', 印: ['data-窓', '試着室'], 押す: function () { 借.窓('試着室'); } }); 札(並, { 絵: '🔊', 名: '声の聞きくらべ', 印: ['data-くらべ', '声'], 押す: function () { 借.行く('声'); } }); },
    サイト: サイトの面
  };
  function 組(鍵, 台) {
    var x = まとまり々.filter(function (y) { return y.鍵 === 鍵; })[0], f = 面々[鍵]; if (!x || !f) return false;
    var 頭 = 要('div', 'sg-題', 台); 部.ボタン(頭, { 字: '‹ 作業場', 形: '小', 押す: function () { 借.行く(''); } }); 要('span', '', 頭, x.絵 + ' ' + x.名); if (鍵 === 'サイト') 借.サイトの頭(頭, 台); f(台); if (頭.nextElementSibling && 頭.nextElementSibling.classList.contains('sg-品々')) 頭.nextElementSibling.style.marginTop = '12px'; return true;
  }

  // ---------- サイト一覧: 1つのサイトに札1枚
  function サイト々(元) {
    var 出 = [], 表 = {}, 頁 = (元 || 借.品々()).filter(function (x) { return x.本 && !x.しまう; }), 主 = (頁.filter(function (x) { return x.公開 && x.公開.置き場; })[0] || { 公開: {} }).公開.置き場 || '公開'; /* 置き場の名が無い公開ページは、いつもの置き場の仲間 */ 頁.forEach(function (x) { var 場 = x.公開 && x.公開.道 ? String(x.公開.置き場 || 主) : ''; if (!場) { 出.push({ 鍵: '頁/' + x.id, 頁々: [x] }); return; } if (!表[場]) 出.push(表[場] = { 鍵: '場/' + 場, 公: true, 頁々: [] }); 表[場].頁々.push(x); });
    出.forEach(function (s) { s.頁々.sort(function (a, b) { return s.公 ? (b.公開.道 === 'index.html') - (a.公開.道 === 'index.html') : 0; }); s.表 = s.頁々[0]; s.続 = s.頁々.slice().sort(function (a, b) { return 借.開いた('品/' + b.id) - 借.開いた('品/' + a.id); })[0]; });
    return 出.sort(function (a, b) { return !!b.公 - !!a.公; });
  }
  var 公開の様 = null, 公開を見た = 0;
  function 公開を見る() { if (Date.now() - 公開を見た < 6e4) return; 公開を見た = Date.now(); 借.公開({ 様子: true }).then(function (r) { 公開の様 = r && !r.わけ ? r : null; 借.描き直す(); if (外の面 && 外の面[0].isConnected) 公開のサイト.apply(null, 外の面); }, function () { }); }
  function 様の字(s, 残) { // [太い1行, 小さい1行]
    if (!s.公) return ['📝 手元だけのページ', 'まだ 公開の組に入れていないよ']; var r = 公開の様, 外 = r && r.外, 小 = 残 ? '仕上げ あと' + 残 + 'つ' : '仕上げは ぜんぶ済んだよ';
    if (外 && 外.出てる === true) return ['🟢 公開中', 小 + (r.前 ? '。前に出した ' + 日時(r.前.時) : '')]; if (外 && 外.出てる === false) return ['🔒 まだ外に出ていない', 小]; return ['🌐 公開するサイト', 小];
  }
  // 📣 発信 の「サイト」: 公開の組だけ。直すボタンは置かない（作らない場所）。元 = サイトの棚を開いていない時に 端末の写しから読む口
  var 外の面 = null; function 公開のサイト(台, 外, 元) {
    if (!台.isConnected) return; 外の面 = [台, 外, 元]; 台.textContent = ''; var a = サイト々(元 && 元()).filter(function (s) { return s.公; }); if (a.length) 公開を見る(); else 部.空(台, 元 || 借.品々().length ? '公開しているサイトは まだ無いよ' : 借.空の字());
    a.forEach(function (s) {
      var c = 要('div', 'en-サイト', 台); c.setAttribute('data-サイト', s.鍵); var 見 = 要('button', 'en-見', c); 見.type = 'button'; 見.setAttribute('aria-label', '「' + s.表.名 + '」を作業場で開く'); 見.onclick = 外.開く; 見た目(s.表, 見);
      要('div', 'en-名', c, (s.表.絵 || '📄') + ' ' + s.表.名); var 字 = 様の字(s, 元 ? 0 : 借.残り(s.頁々)), y = 要('div', 'en-様', c); 要('b', '', y, 字[0]); 要('span', '', y, s.頁々.length + 'ページ' + (元 ? '' : '。' + 字[1])); 部.ボタン(要('div', 'en-押', c), { 絵: '🌐', 字: '作業場で開く', 押す: 外.開く });
    });
  }
  function サイトの面(台) {
    var a = サイト々(), ほか = 借.品々().filter(function (x) { return !x.本 && !x.しまう; }); if (a.some(function (s) { return s.公; })) 公開を見る();
    a.forEach(function (s) {
      var c = 要('div', 'en-サイト', 台); c.setAttribute('data-サイト', s.鍵); var 見 = 要('button', 'en-見', c); 見.type = 'button'; 見.setAttribute('aria-label', '「' + s.表.名 + '」の続きを直す'); 見.onclick = function () { 借.開く(s.続); }; 見た目(s.表, 見);
      要('div', 'en-名', c, (s.表.絵 || '📄') + ' ' + s.表.名); var 残 = s.公 ? 借.残り(s.頁々) : 0, 字 = 様の字(s, 残), y = 要('div', 'en-様', c); 要('b', '', y, 字[0]); y.appendChild(document.createTextNode(字[1])); if (!s.公) { var z = 借.様(s.表); if (z.全) y.appendChild(document.createTextNode('。仕上がり ' + z.済 + ' / ' + z.全)); }
      var 押 = 要('div', 'en-押', c); 部.ボタン(押, { 絵: '✏️', 字: '続きを直す', 形: '送る', 押す: function () { 借.開く(s.続); } }).setAttribute('data-続きを直す', s.続.id); if (s.公) 部.ボタン(押, { 絵: '🌐', 字: '公開の準備', 押す: function () { 借.行く('公開'); } }).setAttribute('data-公開へ', '');
      if (s.頁々.length < 2 && !借.様(s.表).届 && !借.様(s.表).ふ) 見.setAttribute('data-品', s.表.id); else { var p = 要('div', 'en-頁々', c); s.頁々.forEach(function (x) { 頁の行(p, x); }); }
    });
    if (!a.length && !ほか.length) 部.空(台, 借.空の字()); if (ほか.length) { 組の題(台, '📎 ほかの品'); var 並 = 列(台); ほか.forEach(function (x) { var z = 借.様(x); 札(並, { 絵: x.絵 || '🗂', 名: x.名, 小: z.小, 印: ['data-品', x.id], 押す: function () { 借.開く(x); } }); }); }
    借.サイトの足(台);
  }
  function 頁の行(p, x) { var z = 借.様(x), b = 要('button', 'en-頁', p); b.type = 'button'; b.setAttribute('data-品', x.id); if (z.全 && z.済 === z.全) b.setAttribute('data-済', ''); 要('b', '', b, x.絵 || '📄').style.fontWeight = '400'; 要('span', '', b, x.名); 要('small', '', b, (z.届 ? '📬 ' + z.届 + '　' : z.ふ ? '📌 ' + z.ふ + '　' : '') + z.小); b.onclick = function () { 借.開く(x); }; }

  // ---------- サイトの見た目: 本物のページの上の方を そのまま小さく出す（動きは止める・押せない）。写しの絵は どこにも作らない
  var 組んだ = {}; // 品の id → { 元: 文, 字: 組んだ頁 }
  var 道の形 = /((?:src|data-src|poster)\s*=\s*["']|url\(\s*["']?)((?!(?:[a-z][a-z0-9+.-]*:|\/\/|#))[^"')\s>]+\.(?:webp|png|jpe?g|gif|svg))/gi;
  function 組む(x) {
    return 借.文(x).then(function (文) {
      if (typeof 文 !== 'string' || !文) return ''; var 前 = 組んだ[x.id]; if (前 && 前.元 === 文) return 前.字;
      var h = 文.replace(/<script\b[\s\S]*?<\/script\s*>/gi, '').replace(/<iframe\b[\s\S]*?<\/iframe\s*>/gi, '').replace(/\ssrcset\s*=\s*("[^"]*"|'[^']*')/gi, ''), 名々 = []; h.replace(道の形, function (m, a, u) { if (名々.indexOf(u) < 0 && 名々.length < 8) 名々.push(u); return m; });
      return Promise.all(名々.map(function (u) { return Promise.resolve().then(function () { return 借.絵を(x, u); }).then(function (b) { return b ? URL.createObjectURL(b) : ''; }, function () { return ''; }); })).then(function (a) {
        var 字 = h.replace(道の形, function (m, 頭, u) { var i = 名々.indexOf(u); return i >= 0 && a[i] ? 頭 + a[i] : 頭 + 'data:,'; }), 止 = '<style>*,*::before,*::after{animation:none!important;transition:none!important}html{overflow:hidden!important}</style>';
        組んだ[x.id] = { 元: 文, 字: /<\/head>/i.test(字) ? 字.replace(/<\/head>/i, function (m) { return 止 + m; }) : 止 + 字 }; return 組んだ[x.id].字;
      });
    });
  }
  function 見た目(x, 箱) {
    箱.textContent = x.絵 || '📄'; 組む(x).then(function (字) { if (!字 || !箱.isConnected) return; var f = document.createElement('iframe'); f.setAttribute('sandbox', 'allow-same-origin'); /* 台本は動かない。絵を読むためだけ */ f.setAttribute('aria-hidden', 'true'); f.setAttribute('referrerpolicy', 'no-referrer'); f.tabIndex = -1; f.srcdoc = 字; 箱.textContent = ''; 箱.appendChild(f); }, function () { });
  }

  // 同じ形なら描き直さない（ページの見た目が ちらつかない・送った所が動かない）
  function 形(所) { return JSON.stringify([所, 紙全部, 公開の様, 借.紙 && [借.紙.一覧(), 借.紙.待ち(), 借.紙.品々().length], 借.品々().map(function (x) { return [x.id, x.名, x.絵, !!x.しまう, x.公開, 借.様(x), 借.開いた('品/' + x.id)]; }), 借.チラ々().length, 借.空の字(), 借.足の形()]); }
  return { サイト々: サイト々, 見た目: 見た目, 続き々: 続き々, 公開のサイト: 公開のサイト, 家: 家, 組: 組, 並べ直す: 並べ直す, 形: 形, あるか: function (鍵) { return !!面々[鍵]; } };
};
