// 質問の返事 版1（12-23 けんじ「進捗はもういらない。その代わり、チャットのところで、質問の返答が返せるようにしようか」）
//   作業机や話す係が質問箱に入れた質問を、その相手（ふだんは 愛莉・セツナが聞いた分は セツナ）のチャットに 吹き出しで出し、その吹き出しの中で答える。
//   ・質問は 話の帳 の1行 {id: 'q…', 問: {鍵, 組, Q, 文, 案, 理由, 札番号, 出した所, 試し, 知らせ}}。id は 質問から決まるので、どの端末が入れても1つ。時は 質問が出た時（札番号の中の時刻）
//   ・答えると 行.答 = {字, 時, 行: けんじの言葉の行}。吹き出しに答えが残り、もう一度は送れない（どの端末でも）
//   ・押してから 6秒は「戻す」ができる。その間に答えた分は 1通にまとめる（手紙の数を増やさない）。手紙には 札番号 と 聞いた所 を添える（話す係が 札をしまい、その作業机へ渡す）
//   ・届いたか（送信中・届いた・既読・届いてないよ／もう一度送る）は、けんじの言葉の行の 届き をそのまま借りる
//   ・まだ返していない数は チャットが上に出す（数()）。押すと その質問へ（次()）
//   ・宿へ読みに行くのは ここの1か所だけ（宿の道 引き出しの質問・答えの帳）。チャットが見えている間だけ 1分に1回
土台.塊を登録({ 名前: '質問の返事', 版: 'v3', 道具: ['質問', '口', '鍵', 'しまう', '話', '知らせ', '掲示板', '部品'], 席: 'なし', 聞く: [], 出す: ['質問に答える', '質問の数'] }, function (道具) {
  var 蔵 = 道具.しまう, 要 = 道具.部品.要, 借 = {}, 針 = 0, 送り針 = 0, 読んだ時 = 0, 読み中 = false, 出た数 = -1, 最後に見た = '';
  var 開き = 蔵.読む('開き', null), 欠け = 蔵.読む('欠け', {}) || {};                 // 開き: 宿の質問箱に いま開いている質問の行 id（読めた時だけ替える）
  var 下書き = 蔵.読む('下書き', {}); if (!下書き || typeof 下書き !== 'object' || Array.isArray(下書き)) 下書き = {}; // 行id → {字, 時}（押したけれど まだ送っていない答え）
  var 書きかけ = {}, 打ち中 = '', 待つms = 6000;
  if (!開き || typeof 開き !== 'object' || Array.isArray(開き)) 開き = {};
  function 文(x) { return String(x == null ? '' : x); }
  function 短く(s, n) { s = 文(s).replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1) + '…' : s; }
  function 小さな印(t) { var h = 0; t = 文(t); for (var i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  function 鍵の質問(q) { return '質/' + [q.元 || '', q.組 || '', q.Q || '', 小さな印(q.文)].join('/'); } // 質問箱・答えの帳と同じ鍵
  function 札の時(札) { var m = /^F(\d\d)(\d\d)(\d\d)(\d\d)(\d\d)(\d\d)-/.exec(文(札)); return m ? Date.UTC(2000 + +m[1], +m[2] - 1, +m[3], +m[4] - 9, +m[5], +m[6]) : 0; }
  function 行のid(q) { return 'q' + 小さな印(鍵の質問(q) + '|' + 文(q.札番号)) + '-' + 小さな印(文(q.文).split('').reverse().join('')); }
  function 試しか(q) { var 案 = Array.isArray(q.案) ? q.案 : []; return q.種類 === '試し' || /^試し・/.test(文(q.組)) || (案.length === 2 && /⭕/.test(文(案[0] && 案[0].字)) && /❌/.test(文(案[1] && 案[1].字))); }
  function 相手(q) { return /セツナ/.test(文(q.元) + 文(q.出した所)) ? 'セツナ' : '愛莉'; }
  function 問いに(q) {
    var 試 = 試しか(q), o = { 鍵: 鍵の質問(q), 元: 文(q.元), 組: 短く(q.組, 60), Q: 文(q.Q).slice(0, 40), 文: 文(q.文).slice(0, 1200) };
    o.案 = 試 ? [{ 字: '⭕', 文: 'できた' }, { 字: '❌', 文: 'まだ' }] : (Array.isArray(q.案) ? q.案 : []).slice(0, 6).map(function (a) { var y = { 字: 文(a && a.字).slice(0, 8), 文: 短く(a && a.文, 300) }; if (a && a.おすすめ) y.おすすめ = true; return y; });
    if (q.理由) o.理由 = 短く(q.理由, 400); if (q.札番号) o.札番号 = 文(q.札番号).slice(0, 30); if (q.出した所) o.出した所 = 短く(q.出した所, 40); if (試) o.試し = true;
    if (/^\s*【知らせ/.test(文(q.文)) && !o.案.length) o.知らせ = true; // 「知らせ・返事いらず」と書いて質問箱に入った分。数には入れない
    return o;
  }
  function 行を(id) { var L = 道具.話.全部(); for (var i = L.length - 1; i >= 0; i--) if (L[i].id === id) return L[i]; return null; }
  function 問いの行々() { return 道具.話.全部().filter(function (x) { return x.問; }); }
  function 返していない(x) { return !!x.問 && !x.答 && !下書き[x.id] && !!開き[x.id] && !x.問.知らせ; }
  function 数() { return 問いの行々().filter(返していない).length; }
  function 数を知らせる() { var n = 数(); if (n === 出た数) return; 出た数 = n; 道具.掲示板.出す(道具.合図.質問の数, { 数: n }); if (借.変わった) try { 借.変わった(); } catch (e) { } }

  // ---------------- 宿から読む
  var 答え時 = 0;
  function 読む(強く) {
    if (読み中 || !道具.鍵.使える()) return Promise.resolve(false); 読み中 = true;
    return Promise.all([
      道具.口.呼ぶ(道具.道.引き出しの質問, {}, 強く ? { ms: 60000, 新しく: true } : { ms: 60000 }),
      Promise.resolve().then(function () { if (!強く && !道具.口.動いたか('答え', 答え時)) return null; var 始 = Date.now(); return 道具.口.門の帳({ 読む: true, から: +蔵.読む('答えのから', 0) || 0 }).then(function (r) { 答え時 = 始; return r; }); }).then(function (r) {
        var 答え済み = 蔵.読む('答えた', {}) || {}, 境 = Date.now() - 30 * 864e5;
        (r && Array.isArray(r.答え) ? r.答え : []).forEach(function (x) { if (x && x[0]) 答え済み[x[0]] = [+x[2] || Date.now(), 短く(x[1], 120)]; });
        Object.keys(答え済み).forEach(function (k) { if (!(答え済み[k] && 答え済み[k][0] > 境)) delete 答え済み[k]; });
        蔵.書く('答えた', 答え済み); if (r && +r.今) 蔵.書く('答えのから', +r.今 - 5000);
      }).catch(function () { })
    ]).then(function (rs) {
      読み中 = false; 読んだ時 = Date.now(); var r = rs[0]; if (!r || !Array.isArray(r.質問)) return false;
      受けとる(r.質問.filter(function (q) { return q && q.文; }), 蔵.読む('答えた', {}) || {}); return true;
    }, function () { 読み中 = false; 読んだ時 = Date.now(); return false; });
  }
  function 受けとる(質問たち, 答え済み) {
    var 前の = 開き, 今の = {}, 足す分 = [], 塗る = [];
    質問たち.slice(0, 60).forEach(function (q) {
      var id = 行のid(q), 行 = 行を(id), 時 = 札の時(q.札番号) || (q.時 ? new Date(q.時).getTime() : 0) || 0, 済 = 答え済み[鍵の質問(q)];
      今の[id] = 1; delete 欠け[id];
      if (済 && 済[0] >= 時) { if (行 && !行.答) 道具.話.直す(id, { 答: { 字: 済[1] || '答えたよ', 時: 済[0] } }); return; } // 進捗や ほかの端末で もう答えた分
      if (!行) { var 名 = 相手(q); 足す分.push({ id: id, だれ: 名, 文: 文(q.文).slice(0, 1200), 時: Math.min(時 || Date.now(), Date.now()), 部屋: 名 === 'セツナ' ? 'みんな' : '開発', 宛先: [名], 道: '質問', 問: 問いに(q) }); }
      else if (!前の[id]) 塗る.push(id);
    });
    // 宿の一覧から消えた分: 1回だけの読みそこないで閉じない（2回続けて無ければ 片づいた）
    Object.keys(前の).forEach(function (id) { if (今の[id]) return; 欠け[id] = (欠け[id] || 0) + 1; if (欠け[id] < 2) 今の[id] = 1; else { delete 欠け[id]; 塗る.push(id); } });
    開き = 今の; 蔵.書く('開き', 開き); 蔵.書く('欠け', 欠け);
    if (足す分.length) 道具.話.置く(足す分);
    塗る.forEach(塗り直す); 数を知らせる();
  }
  function 見えているか() { return !document.hidden && (!借.見えている || 借.見えている()); }
  function 回す() { clearTimeout(針); 針 = setTimeout(function () { if (見えているか() && Date.now() - 読んだ時 > (道具.口.さわってから() < 10 * 60e3 ? 55000 : 170000)) 読む().then(回す); else 回す(); }, 3000); }

  // ---------------- 答える・まとめて1通で送る
  function 答える(id, 字) {
    var 行 = 行を(id); 字 = 文(字).trim(); if (!行 || 行.答 || !字) return;
    if (!道具.鍵.使える()) { 道具.知らせ.出す('鍵がまだないよ。⚙ 設定 → 🔌 つながり を見てね'); return; }
    下書き[id] = { 字: 字.slice(0, 2000), 時: Date.now() }; 蔵.書く('下書き', 下書き); delete 書きかけ[id]; 塗り直す(id); 数を知らせる(); 送りを予約(待つms);
  }
  function 戻す(id) { if (!下書き[id]) return; delete 下書き[id]; 蔵.書く('下書き', 下書き); 塗り直す(id); 数を知らせる(); if (!Object.keys(下書き).length) clearTimeout(送り針); }
  function 送りを予約(ms) { clearTimeout(送り針); 送り針 = setTimeout(送る, ms); }
  function 見出し(p) { return (p.試し ? '🧪 ' : p.知らせ ? '📨 ' : '❓ ') + (p.組 ? p.組 + ' ' : '') + p.Q; }
  function 送る() {
    clearTimeout(送り針); var ids = Object.keys(下書き); if (!ids.length) return;
    if (!借.送る || !道具.鍵.使える()) { 送りを予約(15000); return; }
    var 組 = {}; ids.forEach(function (id) { var 行 = 行を(id); if (!行 || !行.問 || 行.答) { delete 下書き[id]; return; } (組[行.だれ] = 組[行.だれ] || []).push(行); });
    Object.keys(組).forEach(function (名) {
      var 列 = 組[名], 見せる = 列.map(function (行) { return '↩ 「' + 短く(行.問.文.replace(/^【知らせ[^】]*】/, ''), 40) + '」\n' + 下書き[行.id].字; }).join('\n\n');
      var 渡す = '【質問の返事・' + 列.length + '件】\n' + 列.map(function (行, i) {
        var p = 行.問; return (i + 1) + '. ' + 見出し(p) + '「' + 短く(p.文, 160) + '」\n→ ' + 下書き[行.id].字 + '\n〔' + (p.札番号 ? '札番号 ' + p.札番号 : '札番号なし') + (p.出した所 ? '・聞いた所 ' + p.出した所 : '') + '〕';
      }).join('\n') + '\n（札番号のある分は、塊/質問箱 の 箱.js 答え --札番号 … --答え "…" で札をしまって、聞いた所の作業机へ この答えを渡してね）';
      var 元 = 借.送る(名, 見せる, 渡す); if (!元) return;
      var 今 = Date.now(), 記す = [];
      列.forEach(function (行) {
        var 字 = 下書き[行.id].字; delete 下書き[行.id];
        道具.話.直す(行.id, { 答: { 字: 字, 時: 今, 行: 元 } });
        記す.push({ 鍵: 行.問.鍵, 答: 短く(字, 120) }); 道具.掲示板.出す(道具.合図.質問に答える, { 鍵: 行.問.鍵, 送った: true, 生: 行.問 });
      });
      try { 道具.口.門の帳({ 記す: 記す }).catch(function () { }); } catch (e) { }
    });
    蔵.書く('下書き', 下書き); ids.forEach(塗り直す); 数を知らせる();
  }

  // ---------------- 吹き出しの中身（チャットが描いた泡の中に置く。何度呼んでも同じ形）
  function 描く(泡, 行) {
    [].forEach.call(泡.querySelectorAll('.qh, .qh-頭'), function (e) { e.remove(); });
    var p = 行.問, 箱 = 要('div', 'qh', 泡), 頭 = 要('div', 'qh-頭'); 泡.insertBefore(頭, 泡.firstChild); 箱.setAttribute('data-問い', 行.id);
    要('b', '', 頭, p.試し ? '🧪 試してみて' : p.知らせ ? '📨 知らせ' : '❓ 質問'); 要('span', '', 頭, [p.出した所, p.Q].filter(Boolean).join('・'));
    if (行.答) {
      var 済 = 要('div', 'qh-答え', 箱); 要('span', 'qh-印', 済, '✏️ あなたの答え'); 要('div', 'qh-字', 済, 文(行.答.字));
      var 様 = 行.答.行 && 借.届き ? 借.届き(行.答.行) : null;
      if (様 && 様.字) 要('span', 'qh-様', 済, 様.字).setAttribute('data-種', 様.種 || '');
      if (様 && 様.下) { var 下 = 要('div', 様.下.種 === '仕' ? 'qh-様' : 'qh-落ち', 済); 要('span', '', 下, 様.下.字); if (様.下.次) 要('div', '', 下, 様.下.次); if (様.下.押す) { var も = 要('button', '', 下, 様.下.押す字 || 'もう一度送る'); も.type = 'button'; も.onclick = function (e) { e.stopPropagation(); も.disabled = true; 様.下.押す(); }; } }
      return;
    }
    if (下書き[行.id]) {
      var 待 = 要('div', 'qh-答え', 箱); 要('span', 'qh-印', 待, '✏️ あなたの答え'); 要('div', 'qh-字', 待, 下書き[行.id].字); 要('span', 'qh-様', 待, 'もうすぐ送るよ');
      var 戻 = 要('button', 'qh-小', 待, '戻す'); 戻.type = 'button'; 戻.onclick = function (e) { e.stopPropagation(); 戻す(行.id); }; return;
    }
    if (!開き[行.id]) { 要('div', 'qh-閉', 箱, '答えなくて大丈夫。この質問は もう片づいたよ'); return; }
    if (p.理由) { var わ = 要('button', 'qh-わけ', 箱, 'わけ ▸'), 理 = 要('div', 'qh-理由', 箱, p.理由); わ.type = 'button'; 理.hidden = true; わ.onclick = function (e) { e.stopPropagation(); 理.hidden = !理.hidden; わ.textContent = 理.hidden ? 'わけ ▸' : 'わけ ▾'; }; }
    var 並 = 要('div', 'qh-案たち', 箱);
    (p.知らせ ? [{ 字: '👍', 文: '見たよ' }] : p.案 || []).forEach(function (a) {
      var 字 = 文(a.字) + (a.文 ? ' ' + a.文 : ''), b = 要('button', 'qh-案', 並, 字); b.type = 'button'; if (a.おすすめ) { b.setAttribute('data-おすすめ', ''); 要('span', 'qh-薦', b, 'おすすめ'); }
      b.onclick = function (e) { e.stopPropagation(); 答える(行.id, 字); };
    });
    var 書 = 要('form', 'qh-書く', 箱), 欄 = 要('input', 'qh-欄', 書); 欄.type = 'text'; 欄.placeholder = '自分の言葉で答える'; 欄.setAttribute('aria-label', 'この質問に自分の言葉で答える'); 欄.setAttribute('enterkeyhint', 'send'); 欄.autocomplete = 'off'; 欄.maxLength = 2000; 欄.value = 書きかけ[行.id] || '';
    欄.addEventListener('input', function () { if (欄.value) 書きかけ[行.id] = 欄.value; else delete 書きかけ[行.id]; });
    欄.addEventListener('focus', function () { 打ち中 = 行.id; }); 欄.addEventListener('blur', function () { setTimeout(function () { if (欄.isConnected && 打ち中 === 行.id && document.activeElement !== 欄) 打ち中 = ''; }, 0); });
    var 送 = 要('button', 'qh-送', 書, '➤'); 送.type = 'submit'; 送.setAttribute('aria-label', 'この答えを送る'); 送.addEventListener('mousedown', function (e) { e.preventDefault(); });
    書.onsubmit = function (e) { e.preventDefault(); var v = 欄.value.trim(); if (!v) { 欄.focus(); return; } 打ち中 = ''; try { 欄.blur(); } catch (er) { } 答える(行.id, v); };
    if (打ち中 === 行.id) setTimeout(function () { if (欄.isConnected) try { 欄.focus({ preventScroll: true }); 欄.setSelectionRange(欄.value.length, 欄.value.length); } catch (e) { } }, 0);
  }
  function 塗り直す(id) { if (借.泡) { var 泡 = 借.泡(id), 行 = 泡 && 行を(id); if (行 && 行.問) 描く(泡, 行); } }
  // けんじの言葉の行の届きが変わった → その言葉で答えた質問の吹き出しも塗り直す
  function 届きが変わった(けんじの行) { 問いの行々().forEach(function (x) { if (x.答 && x.答.行 === けんじの行) 塗り直す(x.id); }); }
  // まだ返していない質問を 新しい方から順に。最後まで行ったら 初めへ
  function 次() { var L = 問いの行々().filter(返していない).sort(function (a, b) { return b.時 - a.時; }); if (!L.length) return null; var i = L.map(function (x) { return x.id; }).indexOf(最後に見た), y = L[(i + 1) % L.length]; 最後に見た = y.id; return { id: y.id, だれ: y.だれ }; }
  道具.質問.預ける(Object.freeze({
    // 借りる(o): チャットが 送る(名, 見せる文, 渡す文)→けんじの行id・届き(行id)・泡(行id)・見えている()・変わった() を渡す
    借りる: function (o) { 借 = o || {}; if (Object.keys(下書き).length) 送りを予約(2000); setTimeout(function () { if (見えているか()) 読む(); 回す(); }, 2500); },
    描く: 描く, 数: 数, 次: 次, 届きが変わった: 届きが変わった, 読む: 読む,
    答える所へ: function (id) { var 泡 = 借.泡 && 借.泡(id), 欄 = 泡 && 泡.querySelector('.qh-欄'); if (!欄) return false; 欄.focus(); return true; }
  }));
  document.addEventListener('visibilitychange', function () { if (!document.hidden && Date.now() - 読んだ時 > 55000) 読む(); });
  数を知らせる();
});
