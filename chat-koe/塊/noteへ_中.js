// noteへ の画面の中身（版1）2026-12-24 セツナ。塊/いっしょに書く_中.js が、note の記事を出す・取りこむ・ここまでの話を見る時に初めて読む
//  出す … ①題を写して note を開く ②本文を写す（見出し・太字・箇条・引用・リンクの形ごと）③画像の場所 ④投稿は けんじが note で押す ⑤出したよ
//  直しを戻す … 出した時の形と今の形をくらべて、変わった段だけを1つずつ写す（丸ごと貼りかえると、note で足した画像が消えるため）
//  取りこむ … note の編集画面で全部写して、ここに貼る → 見出しや画像の場所ごと紙になる
//  ・宿から note へは何も送らない（個人が使える公式の道がない）。鍵やパスワードも聞かない。形の行き来は 塊/noteの形.js の1か所
//  o = { 本: 中身を出す箱, 戻る(), 覚える(P), 写し取る(P, 新しい文, 訳), 書き出し(): 塊/書き出し.js が読めたら window.書き出し, 新しい記事({題, 文, url}), 印(P) }
window.noteへの中 = function (道具, o) {
  var 部 = 道具.部品, 形 = window.noteの形, 芯 = window.文書の直し, 新しい所 = 'https://note.com/new';
  function 要(t, c, 親, 字) { var e = document.createElement(t); if (c) e.className = c; if (字 != null) e.textContent = 字; if (親) 親.appendChild(e); return e; }
  function 素(s) { return window.見たまま && window.見たまま.外への字 ? window.見たまま.外への字(s) : String(s == null ? '' : s); } // note に出せない印（そろえ・字の形）だけ外す
  function 短く(s, n) { s = 素(s || '').replace(/^#+\s*/, '').replace(/\*\*|~~|`/g, '').replace(/!\[([^\]]*)\]\([^)]*\)/g, '🖼 $1').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n) + '…' : s; }
  function 日(ms) { var d = new Date(ms); return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + d.getHours() + ':' + ('0' + d.getMinutes()).slice(-2); }
  function 頭を出す(字) { o.本.textContent = ''; if (o.頭) { o.頭(字); return; } var 列 = 要('div', 'ik-列', o.本); 部.ボタン(列, { 絵: '‹', 字: '戻る', 形: '小', 押す: o.戻る }); 要('span', '', 列, 字).style.fontWeight = '700'; }
  function 段取り(番, 字, 横) { var t = 要('div', 'ik-札 ik-段取り', o.本); if (番) 要('b', '', t, 番); 要('span', '', t, 字); if (横) 横(t); return t; }
  function 印を付ける(b, 字) { var x = b.querySelector('.部-ボの字'); if (x) x.textContent = 字; b.setAttribute('data-写した', ''); }

  // ---- 形ごと写す: コピーの出来事に HTML を入れる（小窓の中でも動く道）→ だめなら ClipboardItem → それもだめなら字だけ
  function 写す(html, 平) {
    var 済 = false, 箱 = 要('div', '', document.body); 箱.textContent = 平 || ' '; 箱.style.cssText = '-webkit-user-select:text;user-select:text;position:fixed;left:0;top:0;width:1px;height:1px;opacity:0;overflow:hidden;white-space:pre';
    function 入れる(e) { try { e.clipboardData.setData('text/html', html); e.clipboardData.setData('text/plain', 平); e.preventDefault(); e.stopImmediatePropagation(); 済 = true; } catch (x) { } }
    document.addEventListener('copy', 入れる, true);
    try { var r = document.createRange(), s = getSelection(); r.selectNodeContents(箱); s.removeAllRanges(); s.addRange(r); 済 = document.execCommand('copy') && 済; s.removeAllRanges(); } catch (e) { 済 = false; }
    document.removeEventListener('copy', 入れる, true); 箱.remove(); if (済) return Promise.resolve('形');
    function 字だけ() { return Promise.resolve(道具.小窓.写す(平)).then(function (ok) { return ok === false ? '' : '字'; }, function () { return ''; }); }
    try { if (window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) return navigator.clipboard.write([new ClipboardItem({ 'text/html': new Blob([html], { type: 'text/html' }), 'text/plain': new Blob([平], { type: 'text/plain' }) })]).then(function () { return '形'; }, 字だけ); } catch (e) { }
    return 字だけ();
  }
  function 本文を写す(md, b, 字) {
    var r = 形.noteに(素(md), window.書き出し, 芯);
    return 写す(r.html, r.平).then(function (k) { if (!k) { 道具.知らせ.出す('写せなかったよ。もう一度押してみてね'); return; } if (b) 印を付ける(b, 字 || '写したよ'); 道具.知らせ.出す(k === '形' ? '写したよ。note で貼りつけてね' : '字だけ写したよ（見出しや太字の形は付いてないよ）'); });
  }

  // ---- 貼る箱: note で写した物を受ける。できた(題, 文)
  function 貼る箱(親, できた) {
    var 箱 = 要('div', 'ik-貼る', 親), 様 = 要('div', 'ik-空', 親); 箱.contentEditable = 'true'; 箱.setAttribute('role', 'textbox'); 箱.setAttribute('aria-label', 'note の本文を貼る所'); 箱.setAttribute('data-placeholder', 'ここを押して（スマホは長押しして）貼りつけ'); 様.hidden = true;
    function 受ける(html, 平) {
      var r = null; if (html) try { r = 形.noteから(new DOMParser().parseFromString(html, 'text/html').body); } catch (e) { r = null; }
      平 = String(平 || '').replace(/\r\n?/g, '\n').trim(); if (!r || !r.文 || (平 && r.文.replace(/\s/g, '').length < 平.replace(/\s/g, '').length * .5)) r = { 題: r && r.題 || '', 文: 平 };
      if (!r.文.trim()) { 様.hidden = false; 様.textContent = '中身が空だったよ。note で本文を全部選んで、写してから貼ってね'; return; }
      if (r.文.length > 90000) { 様.hidden = false; 様.textContent = '長すぎて入らなかったよ（9万字まで）'; return; }
      var 見 = (r.文.match(/^#{2,3} /gm) || []).length, 画 = (r.文.match(/^!\[/gm) || []).length; 箱.textContent = ''; 箱.setAttribute('data-placeholder', '貼り直す時は、もう一度ここへ');
      様.hidden = false; 様.textContent = '✓ ' + r.文.replace(/\s/g, '').length + '字・見出し' + 見 + '・画像' + 画 + ' を受けとったよ。「' + 短く(r.文, 24) + '」'; できた(r.題, r.文);
    }
    箱.addEventListener('paste', function (e) { e.preventDefault(); e.stopPropagation(); var c = e.clipboardData; 受ける(c ? c.getData('text/html') : '', c ? c.getData('text/plain') : ''); });
    箱.addEventListener('beforeinput', function (e) { if (!/^insertFromPaste/.test(e.inputType || '')) e.preventDefault(); });
    箱.addEventListener('input', function () { var t = 箱.innerText || 箱.textContent, h = 箱.innerHTML; if (t.trim()) 受ける(h, t); }); // 貼りつけの出来事が来ない端末: 入った物から読む
    if (navigator.clipboard && navigator.clipboard.read) { var 列 = 要('div', 'ik-列'); 親.insertBefore(列, 箱); 部.ボタン(列, { 絵: '📋', 字: '貼る', 押す: function () {
      navigator.clipboard.read().then(function (並) { var x = 並[0]; function 読む(型) { return x && x.types.indexOf(型) >= 0 ? x.getType(型).then(function (b) { return b.text(); }) : ''; } return Promise.all([読む('text/html'), 読む('text/plain')]); }).then(function (a) { 受ける(a[0], a[1]); }).catch(function () { 様.hidden = false; 様.textContent = 'ボタンからは貼れなかったよ。下の枠に、いつもの貼りつけをしてね'; }); } }); }
    return 箱;
  }
  function 住所欄(値) { var i = 要('input', 'ik-欄 ik-住所', null); i.type = 'url'; i.placeholder = 'https://note.com/…/n/…'; i.value = 値 || ''; i.setAttribute('aria-label', '記事の住所'); return i; }

  // ================= 出す・直しを戻す
  function 出す面(P) {
    o.書き出し().then(function () { P.note && P.note.時 ? 戻す面(P) : はじめて(P); }, function () { 道具.知らせ.出す('用意が読めなかったよ。つながりを見て、もう一度押してね'); });
  }
  function 見直し(文) { var 気 = 形.気になる所(文); 気.forEach(function (x) { 段取り('⚠', x).setAttribute('data-種', 'ぶ'); }); }
  function 出した(P, url) { P.note = { url: url || (P.note && P.note.url) || '', 時: Date.now(), 文: P.文 }; o.覚える(P); o.印(P); }
  function はじめて(P) {
    var 分 = 形.分ける(素(P.文)), 題 = 分.題 || P.名.replace(/\.md$/i, ''), r = 形.noteに(分.本, window.書き出し, 芯);
    頭を出す('📤 note に出す'); if (!分.本.trim()) { 要('div', 'ik-空', o.本, '本文がまだ無いよ。書いてから、また押してね。'); return; }
    見直し(P.文);
    段取り('1', '題「' + 短く(題, 30) + '」を写して、note の新しい記事を開く。題の所に貼ってね', function (t) { var b = 部.ボタン(t, { 絵: '📋', 字: '題を写して開く', 押す: function () { 写す(逃(題), 題).then(function (k) { if (!k) { 道具.知らせ.出す('写せなかったよ。もう一度押してみてね'); return; } 印を付ける(b, 'もう一度'); }); 道具.小窓.外で開く(新しい所); } }); });
    段取り('2', 'ここに戻って本文を写して、note の本文の所に貼る。見出しや太字も、そのまま入る形だよ', function (t) { var b = 部.ボタン(t, { 絵: '📋', 字: '本文を写す', 押す: function () { 本文を写す(形.分ける(P.文).本, b); } }); });
    var 番 = 3; if (r.画像.length) { var t3 = 段取り(String(番++), '画像は貼りつけでは入らないから、【ここに画像: …】の所で note の ＋ → 画像 を押して入れてね（' + r.画像.length + 'つ）'); 要('div', 'ik-前', t3, r.画像.map(function (x) { return '🖼 ' + x; }).join('\n')); }
    if (r.表) 段取り('', '📊 note には表が無いから、表は箇条書きにして写すよ');
    段取り(String(番++), 'note で見た目を見て、右上の「公開に進む」→「投稿する」。ここは、けんじが押してね（アプリなら「公開設定」から）');
    段取り(String(番), '出したら、記事の住所を貼って「出したよ」。次からは、直した所だけをここから戻せるよ', function (t) { var i = 住所欄(''); t.appendChild(i); 部.ボタン(t, { 絵: '✓', 字: '出したよ', 押す: function () { var u = 形.住所(i.value); if (i.value.trim() && !u) { 道具.知らせ.出す('note の記事の住所じゃないみたい。空のままでも大丈夫だよ'); return; } 出した(P, u); 道具.知らせ.出す('おめでとう！ このあと紙を直したら、「noteへ」に直した所が並ぶよ'); 出す面(P); } }); });
    部.ボタン(要('div', 'ik-列', o.本), { 字: 'もう note に出してある記事だよ', 形: '小', 押す: function () { くらべる面(P); } });
  }
  function 逃(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function 戻す面(P) {
    var N = P.note; 頭を出す('📤 直した所を note に戻す');
    if (typeof N.文 !== 'string') { 要('div', 'ik-空', o.本, 'この記事は、ほかの端末で note に出したみたい。今の note の本文を貼ると、変わった所だけを並べるよ。'); くらべる中(P); return; }
    var 並 = 形.変わった所(素(N.文), 素(P.文), 芯), 済 = {};
    if (!並.length) { 要('div', 'ik-空', o.本, 'note と同じだよ（' + 日(N.時) + ' に合わせた形）。紙を直すと、ここに直した所が並ぶよ。'); 足もと(P, false); return; }
    見直し(並.map(function (x) { return x.後.join('\n'); }).join('\n'));
    段取り('1', '記事を開いて、右上の ⋯ →「編集」', function (t) { 部.ボタン(t, { 絵: '🔗', 字: N.url ? '記事を開く' : 'note を開く', 押す: function () { 道具.小窓.外で開く(N.url || 'https://note.com/'); } }); });
    段取り('2', '下の ' + 並.length + 'か所を、1つずつ写して貼りかえる'); 
    並.forEach(function (x, 番) {
      var t = 要('div', 'ik-札', o.本), 新 = 形.つなぐ(x.後, x.後の種), 旧 = 形.つなぐ(x.前, []); t.setAttribute('data-種', '直'); t.setAttribute('data-戻す', String(番));
      要('span', '', t, x.種 === '題' ? '🏷 題を替える' : (x.見出し ? '「' + 短く(x.見出し, 14) + '」の中: ' : '') + (x.種 === '足' ? (x.手前 ? '「' + 短く(x.手前, 18) + '」の下に足す' : '本文のいちばん上に足す') : x.種 === '消' ? 'この段を消す' : 'この段を替える'));
      if (x.種 !== '消') { var b = 部.ボタン(t, { 絵: '📋', 字: '写す', 押す: function () { if (x.種 === '題') 写す(逃(新), 新).then(function (k) { if (k) { 印を付ける(b, '写したよ'); 済む(); } else 道具.知らせ.出す('写せなかったよ'); }); else 本文を写す(新, b).then(済む); } }); }
      else 部.ボタン(t, { 絵: '✓', 字: '消した', 押す: 済む });
      function 済む() { 済[番] = 1; t.style.opacity = '.6'; }
      if (旧 && x.種 !== '題') 要('s', '', 要('div', 'ik-前', t), 旧.length > 300 ? 旧.slice(0, 300) + '…' : 旧); if (新) 要('div', 'ik-前', t, 新.length > 600 ? 新.slice(0, 600) + '…' : 新);
    });
    段取り('3', 'note の右上の「公開に進む」→「更新する」。ここも、けんじが押してね（アプリなら「公開設定」→「公開する」）', function (t) { 部.ボタン(t, { 絵: '✓', 字: 'note も直したよ', 押す: function () { 出した(P); 道具.知らせ.出す('note と同じ形、で覚えたよ'); 出す面(P); } }); });
    足もと(P, true);
  }
  function 足もと(P, 直しあり) {
    部.見出し(o.本, 'ほかのやり方'); var 列 = 要('div', 'ik-列', o.本); 列.style.flexWrap = 'wrap';
    if (直しあり) { var b = 部.ボタン(列, { 絵: '📋', 字: '本文を丸ごと写す', 形: '小', 押す: function () { 道具.画面.確かめる('note の本文を全部選んで貼りかえる用だよ。note で入れた画像や埋めこみは消えるから、画像がある記事では使わないでね。写す？', function () { 本文を写す(形.分ける(P.文).本, b); }); } }); }
    部.ボタン(列, { 絵: '🔄', 字: 'note の方でも直した', 形: '小', 押す: function () { くらべる面(P); } });
    var i = 住所欄(P.note.url); i.style.flex = '1 1 200px'; 列.appendChild(i); i.addEventListener('change', function () { var u = 形.住所(i.value); if (i.value.trim() && !u) { 道具.知らせ.出す('note の記事の住所じゃないみたい'); return; } P.note.url = u; o.覚える(P); o.印(P); 道具.知らせ.出す(u ? '住所を覚えたよ' : '住所を外したよ'); });
  }
  // note の今の本文を貼って、紙と合わせる。前に合わせた形があれば、note で直した所は紙にも入れる（紙で直した所は残す）
  function くらべる面(P) { 頭を出す('🔄 今の note とくらべる'); くらべる中(P); }
  function くらべる中(P) {
    段取り('1', 'note で記事を開いて、右上の ⋯ →「編集」。本文を全部選んで写す', function (t) { 部.ボタン(t, { 絵: '🔗', 字: 'note を開く', 押す: function () { 道具.小窓.外で開く((P.note && P.note.url) || 'https://note.com/'); } }); });
    段取り('2', 'ここに貼る'); 貼る箱(o.本, function (題, 文) {
      var 前 = P.note && typeof P.note.文 === 'string' ? P.note.文 : null, 今題 = 題 || (前 != null ? 形.分ける(前).題 : '') || 形.分ける(P.文).題, 新 = (今題 ? '# ' + 今題 + '\n\n' : '') + 文 + '\n', だめ = 0;
      if (前 != null && 前 !== 新) { var r = 芯.当てる(新, 芯.差(前, P.文), { 目安: 0 }); だめ = r.結果.filter(function (x) { return !x.ok; }).length; if (だめ) { 道具.画面.確かめる('note と紙の両方で直した所が' + だめ + 'つあるよ。紙はこのままにして、ちがう所を並べるね。いい？', 覚えて出す); return; } o.写し取る(P, r.文, 'note の今の形を入れる前'); }
      覚えて出す(); function 覚えて出す() { P.note = { url: (P.note && P.note.url) || '', 時: Date.now(), 文: 新 }; o.覚える(P); o.印(P); 出す面(P); }
    });
  }

  // ================= 出した記事を取りこむ（宿の外で書いた記事も、ここから いっしょに直せる）
  function 取りこむ面() {
    var 受 = null; 頭を出す('📥 note に出した記事を直す');
    段取り('1', 'note で直したい記事を開いて、右上の ⋯ →「編集」', function (t) { 部.ボタン(t, { 絵: '🔗', 字: 'note を開く', 押す: function () { 道具.小窓.外で開く('https://note.com/'); } }); });
    段取り('2', '本文を全部選んで写す（パソコンは Ctrl＋A → Ctrl＋C、スマホは長押し →「すべて選択」→「コピー」）');
    段取り('3', 'ここに貼る'); 貼る箱(o.本, function (題, 文) { 受 = 文; if (題 && !題欄.value) 題欄.value = 題; 始.hidden = false; });
    var 題欄 = 要('input', 'ik-欄 ik-住所', null); 題欄.placeholder = '記事の題'; 題欄.setAttribute('aria-label', '記事の題'); 題欄.setAttribute('data-マイクあり', ''); var i = 住所欄('');
    段取り('4', '題と、記事の住所（住所は無くてもいいよ）', function (t) { t.appendChild(題欄); t.appendChild(i); });
    var 列 = 要('div', 'ik-列', o.本), 始 = 部.ボタン(列, { 絵: '✏', 字: 'いっしょに直す', 押す: function () { if (!受) return; var u = 形.住所(i.value); if (i.value.trim() && !u) { 道具.知らせ.出す('note の記事の住所じゃないみたい。空のままでも大丈夫だよ'); return; } var 題 = 題欄.value.replace(/[\n#]/g, ' ').trim(); if (!題) { 道具.知らせ.出す('題も入れてね'); 題欄.focus(); return; } o.新しい記事({ 題: 題, 文: '# ' + 題 + '\n\n' + 受 + '\n', url: u }); } }); 始.hidden = true;
  }

  // ================= ここまでの話（相談の行き来）
  function 話の面(P) {
    頭を出す('🗂 ここまでの話'); var 並 = P.頼み.filter(function (r) { return r.言; }); if (!並.length) { 要('div', 'ik-空', o.本, 'まだ話してないよ。'); return; }
    並.slice(-30).forEach(function (r) { var t = 要('div', 'ik-札', o.本); 要('div', 'ik-前', t, 'けんじ: ' + r.言); if (r.返) 要('div', '', t, (r.子 || '愛莉') + ': ' + r.返).style.cssText = 'flex:1 1 100%;white-space:pre-wrap'; });
  }
  return { 出す面: 出す面, 取りこむ面: 取りこむ面, 話の面: 話の面 };
};
