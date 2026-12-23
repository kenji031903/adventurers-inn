// 動画を服にする の画面の中身（版2: 同じ服の切り抜きが2つある時の棚。どちらが作ったかと、前の方へ戻す）2026-12-23 セツナ。塊/動画を服に.js が、窓を初めて開いた時に読む
//  上から: できた服を見くらべる（着せる・やり直し・いらない）→ 愛莉にお願いする（動画・だれ・服・動き）→ これまでに足した服
window.動画を服にの中 = function (道具, 親) {
  var 部 = 道具.部品, し = 道具.しまう, 動 = 道具.動く絵, ポーズたち = ['立つ', '座る', '歩く', '話す', '寝る'], 子たち = ['愛莉', 'ミスト', '奈央', 'ヒナタ', 'セツナ'];
  var 一切れ = 5.5 * 1024 * 1024, 一本の上 = 60 * 1024 * 1024; // 受け渡し箱は1通 約6MB まで。大きい動画は分けて置き、愛莉がつなぐ
  function 要(t, c, 親, 字) { var e = document.createElement(t); if (c) e.className = c; if (字 != null) e.textContent = 字; if (親) 親.appendChild(e); return e; }
  if (!document.getElementById('fk-形')) {
    var st = document.createElement('style'); st.id = 'fk-形';
    st.textContent = '.fk{max-width:760px;margin:0 auto}.fk [hidden]{display:none!important}.fk-列{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 10px}.fk .部-ボ[aria-pressed=true]{outline:3px solid var(--差し色);outline-offset:-1px;font-weight:700}' +
      '.fk-本{display:flex;gap:10px;align-items:flex-start;padding:8px;margin:0 0 8px;border:1px solid var(--枠);border-radius:var(--角);background:var(--面)}.fk-本 video{width:72px;height:104px;object-fit:contain;background:#0003;border-radius:8px;flex:none}.fk-本>div{flex:1;min-width:0}.fk-本 .fk-列{margin:6px 0 0}.fk-名{font-size:13px;overflow-wrap:anywhere}' +
      '.fk-比{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin:8px 0}.fk-比 figure{margin:0;text-align:center;font-size:13px;min-width:0}.fk-台{position:relative;height:min(44vh,420px);display:flex;align-items:flex-end;justify-content:center;overflow:hidden;border:1px solid var(--枠);border-radius:var(--角);background:var(--fk地,#2a2038)}' +
      '.fk-台>video,.fk-台>img,.fk-台>canvas{max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain}.fk .部-見出し{margin-top:14px}.fk .部-ボ[data-形=大]{margin-left:0;margin-right:0;box-sizing:border-box;max-width:100%}.fk-棒{height:10px;border-radius:5px;background:var(--枠);overflow:hidden;margin:6px 0}.fk-棒 i{display:block;height:100%;width:0;background:var(--差し色);transition:width .2s}';
    document.head.appendChild(st);
  }
  var 台 = 要('div', 'fk', 親), 見る面 = 要('div', '', 台), 頼む面 = 要('div', '', 台), 棚面 = 要('div', '', 台), 見え = false, 描き = [];
  function 押し(b, 真) { b.setAttribute('aria-pressed', String(!!真)); }
  function 大きさ(n) { return (n / 1048576).toFixed(1) + 'MB'; }

  // ---------- できた服を見くらべる
  var 地々 = [['夜の宿', '#2a2038'], ['昼の宿', '#d9c39a'], ['白', '#ffffff'], ['緑', '#7fd08f']], 地 = し.読む('地', 0) || 0, 見る動き = {};
  function 止める() { 描き.forEach(function (d) { try { d.止める(); } catch (e) { } }); 描き = []; 見る面.querySelectorAll('video').forEach(function (v) { try { v.pause(); } catch (e) { } }); }
  function 見くらべを描く() {
    止める(); 見る面.textContent = ''; if (!見え) return;
    var 待 = 動.帳の一覧().filter(function (x) { return x.様子 === '見てね'; }); if (!待.length) return;
    部.見出し(見る面, '✨ できた服（見くらべてね）'); 待.forEach(一着);
  }
  function 一着(x) {
    var c = 部.カード(見る面, { 絵: '👗', 題: x.子 + '・' + x.服, 文: (x.作 ? x.作 + 'が作ったよ。' : '') + (x.ひとこと || '') }), 動き = x.ポーズ.indexOf(見る動き[x.id]) >= 0 ? 見る動き[x.id] : x.ポーズ[0];
    var 列 = 要('div', 'fk-列', c); x.ポーズ.forEach(function (p) { 押し(部.ボタン(列, { 字: p, 形: '小', 押す: function () { 見る動き[x.id] = p; 見くらべを描く(); } }), p === 動き); });
    var 比 = 要('div', 'fk-比', c); 比.style.setProperty('--fk地', (地々[地] || 地々[0])[1]);
    function 枠(字) { var f = 要('figure', '', 比), t = 要('div', 'fk-台', f); 要('figcaption', '', f, 字); return t; }
    描き.push(動.出す(枠('後（切り抜いたあと）'), { 鍵: 'gh:' + x.頭 + 動き + '.webm' }));
    // いま宿にある服と となり合わせで見くらべられるように、もとの動画は そのあとに置く
    var 今 = 動.組(x.子, x.服); if (今 && 今[動き]) 描き.push(動.出す(枠('いま宿にある服'), { 鍵: 今[動き].動く }));
    var 前 = 枠('前（もとの動画）'), v = 要('video', '', 前); v.muted = v.loop = v.playsInline = v.autoplay = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.src = '絵/動く服/' + encodeURIComponent('見くらべ') + '/' + encodeURIComponent(x.頭 + 動き + '.mp4') + '?v=' + x.印; v.onerror = function () { 前.textContent = ''; 部.空(前, 'もとの動画は無いよ'); };
    var 色 = 要('div', 'fk-列', c); 地々.forEach(function (g, i) { 押し(部.ボタン(色, { 字: g[0], 形: '小', 押す: function () { 地 = i; し.書く('地', i); 見くらべを描く(); } }), i === 地); });
    var 帯 = 部.帯(c); 部.ボタン(帯, { 絵: '🎀', 字: '着せる', 形: '送る', 押す: function () { 着せる(x); } });
    部.ボタン(帯, { 絵: '🔁', 字: 'やり直してもらう', 押す: function () { 直.hidden = !直.hidden; if (!直.hidden) 言.focus(); } });
    var 消す番 = false; 部.ボタン(帯, { 絵: '🗑', 字: 'いらない', 押す: function () { if (!消す番) { 消す番 = true; 道具.知らせ.出す('もう一度 🗑 を押すと、この一覧から外すよ（下の棚から戻せるよ）'); setTimeout(function () { 消す番 = false; }, 5000); return; } 動.服を決める(x.id, 'やめる'); } });
    var 直 = 要('div', '', c); 直.hidden = true; var 言 = 部.欄(直, { 字: 'どこを直してほしい？', 複数: true, 印: '例: 袖のふちが白い。髪のすきまに地の色が残っている' }); 言.maxLength = 400;
    部.ボタン(直, { 絵: '📮', 字: '愛莉に送る', 形: '送る', 押す: function () { if (!言.value.trim()) return 道具.知らせ.出す('直してほしい所を書いてね'); if (!手紙(['【動画を服にする】やり直し 番号 ' + x.id, '- だれ: ' + x.子, '- 服: ' + x.服, '- 見ていた動き: ' + 動き, '- 直してほしい所: ' + 言.value.trim(), やり方]))
      return; 動.服を決める(x.id, 'やり直し中'); 道具.知らせ.出す('愛莉にお願いしたよ'); } });
  }
  function 着せる(x) {
    動.服を決める(x.id, '着る'); var g = 動.組(x.子, x.服), p = g && (g['立つ'] || g[x.ポーズ[0]]); if (!p) return;
    道具.掲示板.出す(道具.合図.着替えた, { 子: x.子, 絵: p.絵, 動く: p.動く, ポーズ: g }); 道具.知らせ.出す('🎀 ' + x.子 + 'が「' + x.服 + '」に着替えたよ。試着室にも入ったよ');
  }

  // ---------- 愛莉にお願いする
  var やり方 = 'やり方は スクリプト/動画と絵/動画を服にする.md のとおり（まだ無い時は、直しの束_動画を服にする_1223 が入ってから始めて）。話す係は受けとったことだけ返して、作業はすぐ机へ。できたら「見くらべてね」と1回だけ知らせてね。';
  function 手紙(行々) { if (!道具.鍵.使える()) { 道具.知らせ.出す('鍵がまだないよ。⚙ 設定 → 🔌 つながり を見てね'); return false; } 道具.掲示板.出す(道具.合図.答えを送る, { 文: 行々.filter(Boolean).join('\n'), 件: 1 }); return true; }
  var 本々 = [], 子 = し.読む('子', '愛莉'), 送り中 = false, ドライブ = false;
  部.見出し(頼む面, '✂ 愛莉にお願いする'); 部.空(頼む面, '背景のある動画を渡すと、パソコンの愛莉が人だけを切り抜いて、宿の動く服にするよ。普段の服の動画だけね');
  部.見出し(頼む面, '1. 動画を選ぶ');
  var 欄 = 道具.荷物.欄(頼む面, 受けた), 選ぶ帯 = 部.帯(頼む面);
  部.ボタン(選ぶ帯, { 絵: '🎞', 字: '動画を選ぶ', 形: '大', 押す: function () { if (!送り中) 欄.開く({ 型: 'video/*', 複数: true, 最多: 5 }); } });
  var ドボ = 部.ボタン(選ぶ帯, { 絵: '📁', 字: 'ドライブの直下に置いた', 押す: function () { if (送り中) return; ドライブ = !ドライブ; 塗る(); } });
  var 列 = 要('div', '', 頼む面), ド面 = 要('div', '', 頼む面), ド字 = 部.欄(ド面, { 字: '動画の名前と動き', 複数: true, 印: '例: さっき置いた4本。1本目から 立つ・座る・歩く・話す' }); ド字.maxLength = 400; ド字.addEventListener('input', 塗る);
  部.見出し(頼む面, '2. だれの服？'); var 子列 = 要('div', 'fk-列', 頼む面), 子札 = {}; 子たち.forEach(function (n) { 子札[n] = 部.ボタン(子列, { 字: n, 押す: function () { 子 = n; し.書く('子', n); 塗る(); } }); });
  部.見出し(頼む面, '3. 何の服？'); var 服欄 = 部.欄(頼む面, { 字: '服の名前', 値: し.読む('服', ''), 印: '例: 騎士の服' }); 服欄.maxLength = 16; 服欄.addEventListener('input', function () { し.書く('服', 服欄.value); 塗る(); });
  var 候補 = 要('div', 'fk-列', 頼む面), 言欄 = 部.欄(頼む面, { 字: 'ひとこと（なくてもいいよ）', 印: '例: 袖の透けている所を残してね' }); 言欄.maxLength = 200;
  var 足りない = 部.様子(頼む面, ''), 棒 = 要('div', 'fk-棒', 頼む面), 棒中 = 要('i', '', 棒); 棒.hidden = true;
  var 送るボ = 部.ボタン(頼む面, { 絵: '📮', 字: '愛莉にお願いする', 形: '大', 押す: 送る });
  function 受けた(fs) {
    if (送り中) return; ドライブ = false; 道具.荷物.受けとる(fs).reduce(function (前の, p) { // 選んだ順に並べる
      return 前の.then(function () { return p; }).then(function (f) {
        if (!/^video\//.test(f.type || '') && !/\.(mp4|mov|webm|m4v)$/i.test(f.name)) return 道具.知らせ.出す('「' + f.name + '」は動画じゃないみたい');
        if (f.size > 一本の上) return 道具.知らせ.出す('「' + f.name + '」は ' + 大きさ(f.size) + '。1本 60MB までにしてね');
        if (本々.length >= 5) return 道具.知らせ.出す('1回に5本までだよ');
        var 使 = 本々.map(function (x) { return x.動き; }), 名の動き = ポーズたち.filter(function (q) { return f.name.normalize('NFC').indexOf(q) >= 0 && 使.indexOf(q) < 0; })[0] || '';
        本々.push({ f: f, 動き: 名の動き, url: URL.createObjectURL(f), 置いた: [] }); 塗る();
      }, function (e) { 道具.知らせ.出す('動画が読めなかったよ（' + String(e && e.message || e).slice(0, 50) + '）'); });
    }, Promise.resolve());
  }
  function 本を描く() {
    列.textContent = ''; 本々.forEach(function (x) {
      var r = 要('div', 'fk-本', 列), v = 要('video', '', r); v.muted = v.playsInline = v.loop = v.autoplay = true; v.setAttribute('muted', ''); v.src = x.url;
      var d = 要('div', '', r); 要('div', 'fk-名', d, x.f.name + '（' + 大きさ(x.f.size) + '）'); var l = 要('div', 'fk-列', d);
      ポーズたち.forEach(function (p) { 押し(部.ボタン(l, { 字: p, 形: '小', 押す: function () { if (送り中) return; 本々.forEach(function (y) { if (y !== x && y.動き === p) y.動き = ''; }); x.動き = p; x.置いた = []; 塗る(); } }), x.動き === p); });
      部.ボタン(l, { 絵: '✕', 字: '外す', 形: '小', 押す: function () { if (送り中) return; URL.revokeObjectURL(x.url); 本々.splice(本々.indexOf(x), 1); 塗る(); } });
    });
  }
  function 足りない物() {
    if (送り中) return '送っているよ'; if (ドライブ ? !ド字.value.trim() : !本々.length) return ドライブ ? '動画の名前か、どれがどの動きかを書いてね' : '動画を選んでね';
    if (!ドライブ && 本々.some(function (x) { return !x.動き; })) return 'どの動きの動画か、選んでね';
    var n = 服欄.value.trim(); if (!n) return '服の名前を書いてね'; if (/[_\\\/:?#%"<>|*]/.test(n)) return '服の名前に使えない記号があるよ'; if (n === 'いつもの') return '「いつもの」は使えない名前だよ'; return '';
  }
  var 描いた本 = '';
  function 塗る() {
    var 印 = 本々.map(function (x) { return x.url + x.動き; }).join('|') + ドライブ; if (印 !== 描いた本) { 描いた本 = 印; 本を描く(); }
    列.hidden = ドライブ; ド面.hidden = !ドライブ; 押し(ドボ, ドライブ); Object.keys(子札).forEach(function (n) { 押し(子札[n], n === 子); });
    候補.textContent = ''; Object.keys(動.服の表()[子] || {}).filter(function (n) { return n !== 'いつもの'; }).forEach(function (n) { 部.ボタン(候補, { 字: n, 形: '小', 押す: function () { 服欄.value = n; し.書く('服', n); 塗る(); } }); });
    var w = 足りない物(); 足りない.textContent = 送り中 ? 足りない.textContent : w; 送るボ.disabled = !!w;
  }
  function 番号() { var d = new Date(), z = function (n) { return ('0' + n).slice(-2); }; return z(d.getMonth() + 1) + z(d.getDate()) + '-' + z(d.getHours()) + z(d.getMinutes()) + z(d.getSeconds()); }
  function b64(blob) { return new Promise(function (ok, ng) { var r = new FileReader(); r.onload = function () { var u = String(r.result); ok(u.slice(u.indexOf(',') + 1)); }; r.onerror = function () { ng(new Error('動画の中身が読めない')); }; r.readAsDataURL(blob); }); }
  var 送る番号 = '';
  function 送る() {
    if (足りない物()) return; if (!道具.鍵.使える()) return 道具.知らせ.出す('鍵がまだないよ。⚙ 設定 → 🔌 つながり を見てね');
    var n = 服欄.value.trim(), 頭 = ['- だれ: ' + 子, '- 服: ' + n], 後 = [言欄.value.trim() ? '- ひとこと: ' + 言欄.value.trim() : '', やり方]; 送る番号 = 送る番号 || 番号();
    if (ドライブ) { if (手紙(['【動画を服にする】番号 ' + 送る番号].concat(頭, ['- 動画: マイドライブの直下に置いた。' + ド字.value.trim()], 後))) 済んだ(); return; }
    var 仕 = []; 本々.forEach(function (x) { var 全 = Math.max(1, Math.ceil(x.f.size / 一切れ)), 拡 = (/\.(\w{2,4})$/.exec(x.f.name) || [0, 'mp4'])[1].toLowerCase(), 名 = '服_' + 送る番号 + '_' + x.動き + '.' + 拡; x.名 = 名; x.全 = 全; for (var i = 0; i < 全; i++) if (!x.置いた[i]) 仕.push({ x: x, i: i, 名: 全 > 1 ? 名 + '.' + (i + 1) + 'of' + 全 : 名 }); });
    var 全部 = 仕.length, 済 = 0; 送り中 = true; 棒.hidden = false; 棒中.style.width = '2%'; 塗る(); 足りない.textContent = '動画を渡しているよ… 0 / ' + 全部;
    仕.reduce(function (p, s) {
      return p.then(function () { return b64(s.x.f.slice(s.i * 一切れ, (s.i + 1) * 一切れ)); }).then(function (t) { return 道具.口.呼ぶ(道具.道.受け渡し箱に置く, { 名前: s.名, 型: s.x.全 > 1 ? 'application/octet-stream' : s.x.f.type || 'video/mp4', b64: t }, { ms: 180000 }); })
        .then(function (r) { if (!r || r.無 || !r.名前) throw new Error(r && r.わけ || '置けなかった'); s.x.置いた[s.i] = String(r.名前); 済++; 棒中.style.width = Math.round(済 / 全部 * 100) + '%'; 足りない.textContent = '動画を渡しているよ… ' + 済 + ' / ' + 全部; });
    }, Promise.resolve()).then(function () {
      送り中 = false; var 動画 = 本々.slice().sort(function (a, b) { return ポーズたち.indexOf(a.動き) - ポーズたち.indexOf(b.動き); }).map(function (x) { return '  - ' + x.動き + ': ' + (x.全 > 1 ? x.名 + '（' + x.全 + 'つに分けてある: ' + x.置いた.join('、') + '）' : x.置いた[0]); });
      if (手紙(['【動画を服にする】番号 ' + 送る番号].concat(頭, ['- 動画（受け渡し箱）:'], 動画, 後))) 済んだ(); else 塗る();
    }, function (e) { 送り中 = false; 棒.hidden = true; 塗る(); 足りない.textContent = '途中で止まったよ（' + String(e && (e.わけ || e.message) || e).slice(0, 80) + '）。もう一度押すと、続きから送るよ'; });
  }
  function 済んだ() { 本々.forEach(function (x) { URL.revokeObjectURL(x.url); }); 本々 = []; ド字.value = ''; 言欄.value = ''; ドライブ = false; 送る番号 = ''; 棒.hidden = true; 塗る(); 足りない.textContent = '📮 愛莉に届けたよ。できたら、この窓のいちばん上に出るよ'; 道具.知らせ.出す('📮 愛莉にお願いしたよ'); }

  // ---------- これまでに足した服
  function 棚を描く() {
    棚面.textContent = ''; var l = 動.帳の一覧().filter(function (x) { return x.様子 !== '見てね'; }).reverse(); if (!l.length) return;
    部.見出し(棚面, '🧺 これまでに足した服'); var 一 = 部.一覧(棚面);
    l.forEach(function (x, i) { // 同じ服の切り抜きが2つある時は、新しい方（上の行）を着ている。古い方は控えで、押すとそちらに戻る
      var 着 = x.様子 === '着る', 上 = 着 ? l.slice(0, i).filter(function (y) { return y.子 === x.子 && y.服 === x.服 && y.様子 === '着る'; }) : [];
      部.行(一, { 絵: 着 ? (上.length ? '📦' : '👗') : x.様子 === 'やり直し中' ? '🔁' : '📦', 題: x.子 + '・' + x.服 + (x.作 ? '（' + x.作 + 'の切り抜き）' : '') + ' ' + x.ポーズ.join('・'), 横: 上.length ? '控え（押すとこっちに戻す）' : 着 ? '宿にある（押すと外す）' : x.様子 === 'やり直し中' ? 'やり直し中（押すと見直す）' : '外してある（押すと見直す）', 押す: function () {
        if (上.length) { 上.forEach(function (y) { 動.服を決める(y.id, 'やめる'); }); return 着せる(x); }
        動.服を決める(x.id, 着 ? 'やめる' : '見てね'); 道具.知らせ.出す(着 ? '「' + x.服 + '」を外したよ。押せば戻せるよ' : 'いちばん上に出したよ'); } }); });
  }
  塗る();
  return {
    見えた: function () { 見え = true; 見くらべを描く(); 棚を描く(); 塗る(); 動.帳を読む().catch(function () { }); },
    隠れた: function () { 見え = false; 止める(); 見る面.textContent = ''; },
    帳が来た: function () { 見くらべを描く(); 棚を描く(); 塗る(); }
  };
};
