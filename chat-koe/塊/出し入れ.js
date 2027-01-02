// 出し入れの板（版1・12-30 頼まれた事: どの窓でも 📤 から「出す」と「入れる」）。塊/共有.js が、初めて押した時に読む
//  ・出す = いま開いている物（道具.画面.渡す物 の 今()）か、棚で選んだ物を ほかの画面・発信の下書き・端末へ。使えない先は出さない
//  ・入れる = 棚の物を押すと いまの作品に入る。窓が 渡す物({ 今, 無い, 鍵?, 入れる: { 種: ['絵', '漫画'…], する(物) } }) と言った時だけ出る
//  ・ほかの画面は 名簿 window.受け取る画面 に1行足すだけで並ぶ: { 名, 絵, 字, 頁?, 種: ['絵'|'文'|'動画'|'音'…], 渡す(物) }。物 = { 題, 文, 絵: [Blob], 品: [File], 鍵々 }
//  ・★・アーカイブ・ゴミ箱は 棚の印（塊/作業場の棚.js）。ここから 物のファイルは消さない。端末の外へ出るのは 端末の共有の画面で人が選んだ時だけ
//  借 = { 共(): Promise<塊/共有_中.js の口> }
window.出し入れの中 = function (道具, 借) {
  var 部 = 道具.部品, 要 = 部.要, 幕 = null, 番 = 0, 一度に = 24;
  if (!document.getElementById('di-形')) {
    var st = 要('style', '', document.head); st.id = 'di-形';
    st.textContent = '.di-幕{position:fixed;inset:0;z-index:2400;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center}.di-板{box-sizing:border-box;width:min(560px,100%);max-height:86%;display:flex;flex-direction:column;background:var(--面);color:var(--文字);border:1px solid var(--濃い枠,var(--枠));border-bottom:0;border-radius:18px 18px 0 0;box-shadow:0 -8px 28px rgba(0,0,0,.4)}@media(min-width:700px){.di-幕{align-items:center}.di-板{border-bottom:1px solid var(--枠);border-radius:18px}}'
      + '.di-頭{display:flex;align-items:center;gap:8px;padding:10px 12px 6px}.di-頭>div{display:flex;flex:1;min-width:0;border:1px solid var(--枠);border-radius:12px;overflow:hidden}.di-頭>div>button{flex:1;min-height:44px;border:0;background:none;color:inherit;font:inherit;font-size:16px;cursor:pointer}.di-頭>div>button[aria-pressed=true]{background:#c2185b;color:#fff;font-weight:700}.di-頭>div>b{flex:1;line-height:44px;text-align:center;font-size:16px}.di-閉{width:44px;height:44px;border:0;background:none;color:inherit;font-size:20px;cursor:pointer}'
      + '.di-所{display:flex;margin:0 0 8px;border:1px solid var(--枠);border-radius:12px;overflow:hidden}.di-所>button{flex:1 1 0;min-width:0;height:44px;border:0;background:none;color:inherit;font:inherit;font-size:15px;cursor:pointer}.di-所>button[aria-pressed="true"]{background:var(--差し色);color:var(--差し色の上の字);font-weight:700}'
      + '.di-中{overflow-y:auto;overscroll-behavior:contain;padding:0 12px calc(14px + env(safe-area-inset-bottom))}.di-見出し{margin:10px 2px 6px;font-size:14px;color:var(--薄い文字)}.di-札々{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.di-札{box-sizing:border-box;min-height:76px;padding:8px 2px;border:1px solid var(--枠);border-radius:12px;background:none;color:inherit;font:inherit;font-size:13px;line-height:1.3;cursor:pointer;overflow:hidden}.di-札>i{display:block;font-style:normal;font-size:24px;line-height:32px}.di-札[data-印]{border-color:#e0457b}'
      + '.di-材々{display:flex;gap:8px;overflow-x:auto;padding:2px}.di-材{flex:0 0 76px}.di-材,.di-品{position:relative;box-sizing:border-box;padding:0;border:2px solid var(--枠);border-radius:10px;background:none;color:inherit;font:inherit;cursor:pointer;overflow:hidden}.di-材[aria-pressed=true]{border-color:#e0457b}.di-材[aria-pressed=false]{opacity:.5}.di-窓{height:76px;display:flex;align-items:center;justify-content:center;font-size:28px;overflow:hidden}.di-窓 img{width:100%;height:100%;object-fit:cover}.di-名{display:block;padding:2px 4px 4px;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.di-様{min-height:22px;margin:8px 2px 0;font-size:14px}.di-下{position:sticky;bottom:0;margin-top:10px;padding:8px 0;background:var(--面);border-top:1px solid var(--枠)}.di-幕[data-帯の上]>.di-板{max-height:94%}.di-幕[data-帯の上] .di-中,.di-中:has(>.di-下){padding-bottom:0}';
  }
  function 知(t) { 道具.知らせ.出す(t); }
  function わけ字(e, 無) { return e && e.わけ || 無; }
  function 棚を() { return window.作業場の棚を出す ? window.作業場の棚を出す() : Promise.reject({ わけ: '棚が まだ読めないよ' }); }
  function 閉じる() { 番++; if (!幕) return; var b = 幕; 幕 = null; b.remove(); document.removeEventListener('keydown', 逃げる, true); document.removeEventListener('click', 外を押した, true); window.removeEventListener('resize', 合わせる); }
  // せまい画面では、板を いちばん上の窓の帯のすぐ上で止める（帯は どの窓でも下にある。帯と道具は隠さない。📤 をもう一度押すと閉じる）
  function 合わせる() {
    if (!幕) return; var 帯 = [].filter.call(document.querySelectorAll(window.innerWidth > 640 ? '.土台-ページ[data-二段="狭"]>.wk-帯' : '.土台-ページ[data-窓="枠"]>.wk-帯'), function (e) { return e.offsetParent && e.getBoundingClientRect().height; }).sort(function (a, b) { return (+b.parentNode.style.zIndex || 0) - (+a.parentNode.style.zIndex || 0); })[0];
    var 上 = 帯 ? 帯.getBoundingClientRect().top : 0, 乗 = 上 > 260; 幕.style.bottom = 乗 ? Math.max(0, window.innerHeight - 上) + 'px' : ''; 幕.toggleAttribute('data-帯の上', 乗);
  }
  function 外を押した(e) { if (!幕 || !e.isTrusted || 幕.contains(e.target)) return; if (e.target.closest && e.target.closest('.wk-共有')) { e.preventDefault(); e.stopPropagation(); } 閉じる(); }
  function 逃げる(e) { if (e.key === 'Escape') { e.stopPropagation(); 閉じる(); } }
  function 保存(列) { return 列.reduce(function (p, f) { return p.then(function () { return 道具.小窓.端末に保存({ 名: f.name, 中: f }); }); }, Promise.resolve()); }

  // d = {}（いちばん上の窓の物）か { 品々: [棚の品] }
  function 開く(d) {
    var q = d.品々 ? null : 道具.画面.今の渡す物(), 口 = q && q.口, 棚の = d.品々 || (口 && 口.品々 ? 口.品々() : null), 入 = 口 && 口.入れる || null, この = ++番;
    if (!d.品々 && !口) return 知('この画面には、渡す物がまだ無いよ');
    var 前へ = 棚の ? Promise.resolve(棚の.map(棚の材)) : Promise.resolve().then(function () { return 口.今 ? 口.今() : null; }).then(function (m) { return !m || !(String(m.文 || '').trim() || (m.絵 || []).length || (m.品 || []).length) ? [] : 借.共().then(function (共) { return Promise.all((m.絵 || []).map(共.塊に)).then(function (絵) { return 窓の材(m, 絵, 口); }); }); });
    return 前へ.then(function (材) {
      if (この !== 番) return; if (!材.length && !入) throw { わけ: 口 && 口.無い || 'まだ渡す物が無いよ' };
      組む(材, 入, q ? q.頁 : '');
    }).catch(function (e) { 知(わけ字(e, '渡す物が読めなかったよ。もう一度押してね')); });
  }
  // 材 = { 名, 鍵, 使う, 済: 読めた物, 絵を(箱), 取る() → Promise<{ 題, 文, 絵, 品 }>, 品: 棚の品 }
  function 窓の材(m, 絵, 口) {
    var 鍵 = typeof 口.鍵 === 'function' ? 口.鍵() : 口.鍵 || '', 列 = 絵.length ? 絵 : [null];
    return 列.map(function (b, i) { var 物 = { 題: m.題 || '', 文: i ? '' : m.文 || '', 絵: b ? [b] : [], 品: i ? [] : m.品 || [] }, z = 材に(列.length > 1 ? (i + 1) + '枚目' : m.題 || 'この作品', 鍵, function () { return Promise.resolve(物); }, function (箱) { if (b) 絵を置く(箱, b); }); z.済 = 物; return z; });
  }
  function 棚の材(x) { return 材に(x.名, x.鍵, function () { return 棚を().then(function (棚) { return 棚.物に(x); }); }, function (箱) { 棚を().then(function (棚) { 棚.小さく(箱, x); }, function () { }); }, x); }
  function 材に(名, 鍵, 取る, 絵を, x) {
    var z = { 名: 名, 鍵: 鍵, 使う: true, 済: null, だめ: '', 品: x, 絵を: 絵を, 取る: function () { return z.約 || (z.約 = 取る().then(function (m) { z.済 = m; z.だめ = ''; return m; }, function (e) { z.約 = null; z.だめ = わけ字(e, '読めなかったよ'); throw { わけ: '「' + 名 + '」が ' + z.だめ }; })); } }; return z;
  }
  function 絵を置く(箱, b) { var im = new Image(), u = URL.createObjectURL(b); im.alt = ''; im.onload = im.onerror = function () { URL.revokeObjectURL(u); }; im.src = u; 箱.textContent = ''; 箱.appendChild(im); }

  function 組む(材, 入, 頁) {
    if (幕) 幕.remove(); document.removeEventListener('keydown', 逃げる, true); document.addEventListener('keydown', 逃げる, true);
    var この = 番, 忙 = false, 棚 = null, 今 = 材.length ? '出す' : '入れる', 共 = null, 出した = 一度に, 様 = null;
    document.addEventListener('click', 外を押した, true); window.addEventListener('resize', 合わせる);
    幕 = 要('div', 'di-幕', document.body); 合わせる(); var 板 = 要('div', 'di-板', 幕), 頭 = 要('div', 'di-頭', 板), 切 = 要('div', '', 頭), 中 = 要('div', 'di-中', 板);
    板.setAttribute('role', 'dialog'); 板.setAttribute('aria-label', '出す・入れる'); 幕.onclick = function (e) { if (e.target === 幕) 閉じる(); };
    var 閉 = 要('button', 'di-閉', 頭, '✕'); 閉.type = 'button'; 閉.setAttribute('aria-label', '閉じる'); 閉.onclick = 閉じる;
    if (材.length && 入) ['出す', '入れる'].forEach(function (n) { var b = 要('button', '', 切, (n === '出す' ? '📤 ' : '📥 ') + n); b.type = 'button'; b.setAttribute('data-切', n); b.onclick = function () { 今 = n; 様 = null; 描く(); }; }); else 要('b', '', 切, 材.length ? '📤 出す' : '📥 入れる');
    借.共().then(function (m) { 共 = m; }, function () { });
    // 動画と音は大きいので、押してから読む。ほかは板を出した時に用意しておく
    材.forEach(function (z) { if (!z.済 && !/動画|音楽|声/.test(z.品.種)) z.取る().then(塗り, 塗り); });
    function 生き() { return この === 番 && !!幕; }
    function 言う(t) { if (様 && 生き()) 様.textContent = t || ''; }
    function 使う() { return 材.filter(function (z) { return z.使う; }); }
    function 種々() {
      var o = {}; 使う().forEach(function (z) {
        var m = z.済; if (z.だめ) return; if (!m) { if (z.品.種 !== 'サイト') o[{ 紙: '文', 音楽: '音', 声: '音', 動画: '動画' }[z.品.種] || '絵'] = 1; return; }
        if (m.絵.length) o.絵 = 1; if (String(m.文 || '').trim()) o.文 = 1; m.品.forEach(function (f) { o[/^video/.test(f.type) ? '動画' : /^audio/.test(f.type) ? '音' : 'ほか'] = 1; });
      }); return o;
    }
    function 合わせ() { var u = 使う(); return Promise.all(u.map(function (z) { return z.済 || z.取る(); })).then(function (l) { return まとめ(u, l); }); }
    function まとめ(u, l) {
      var 絵 = [], 品 = [], 鍵々 = []; l.forEach(function (m, i) { m.絵.forEach(function (b) { 絵.push(b); 鍵々.push(u[i].鍵 || ''); }); 品 = 品.concat(m.品); });
      return { 題: u.length === 1 ? l[0].題 || u[0].名 : l[0] && l[0].題 || '宿の物', 文: l.map(function (m) { return String(m.文 || '').trim(); }).filter(Boolean).join('\n\n'), 絵: 絵, 品: 品, 鍵々: 鍵々 };
    }
    function 札(親, 絵, 字, 押す, 印) {
      var b = 要('button', 'di-札', 親); b.type = 'button'; b.setAttribute('data-先', 字); if (印) b.setAttribute('data-印', ''); 要('i', '', b, 絵); 要('span', '', b, 字);
      b.onclick = function () { if (忙) return; Promise.resolve().then(押す).catch(function (e) { 忙 = false; var t = わけ字(e, 'うまくいかなかったよ。もう一度押してね'); if (生き()) 言う(t); else 知(t); }); }; return b;
    }
    function 送る(する) { return function () { 忙 = true; 言う('用意しているよ…'); return 合わせ().then(function (物) { 忙 = false; if (生き()) return する(物); }); }; }
    function 塗り() { if (生き() && 今 === '出す') 描く(); }
    function 描く() {
      if (!生き()) return; var 巻 = 中.scrollTop, 前字 = 様 ? 様.textContent : '';
      [].forEach.call(切.querySelectorAll('button'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-切') === 今 ? 'true' : 'false'); }); 中.textContent = '';
      if (今 === '入れる') return 入れる面(); 出す面(); 言う(前字); 中.scrollTop = 巻;
    }
    function 出す面() {
      var 有 = 種々(), u = 使う(), 外へ = 有.絵 || 有.文 || 有.動画 || 有.音, g;
      var 先 = (window.受け取る画面 || []).filter(function (r) { return r.頁 !== 頁 && r.種.some(function (k) { return 有[k]; }); });
      if (先.length) { 要('div', 'di-見出し', 中, '宿の中で使う'); g = 要('div', 'di-札々', 中); 先.forEach(function (r) { 札(g, r.絵, r.字 || r.名, 送る(function (物) { 閉じる(); return r.渡す(物); })); }); }
      要('div', 'di-見出し', 中, 'ためる・外へ出す'); g = 要('div', 'di-札々', 中);
      if (有.絵 || 有.文) 札(g, '📣', '発信にためる', 送る(function (物) { return 借.共().then(function (m) { 閉じる(); m.開く({ 物: { 題: 物.題, 文: 物.文, 絵: 物.絵 } }); }); }));
      if (外へ) 札(g, '💚', 'LINEなどへ', 端末へ); if (外へ || 有.ほか) 札(g, '📱', 'ダウンロードに保存', 送る(手元へ));
      var 鍵々 = u.map(function (z) { return z.鍵; }).filter(function (k, i, a) { return k && a.indexOf(k) === i; });
      if (棚 && 鍵々.length) {
        var 印 = 棚.印(), 星 = 鍵々.every(function (k) { return 印.星[k]; }), 蔵 = 鍵々.every(function (k) { return 印.蔵[k]; });
        札(g, '⭐', 'いつも使う', function () { 棚.印を付ける('星', 鍵々, !星); 描く(); 言う(星 ? '★ を外したよ' : '★ を付けたよ'); }, 星);
        札(g, '🗃', 蔵 ? 'アーカイブから出す' : 'アーカイブへ', function () { 棚.印を付ける('蔵', 鍵々, !蔵); 描く(); 言う(蔵 ? '棚に戻したよ' : 'アーカイブに入れたよ。ここの物は消えないよ'); }, 蔵);
        if (!鍵々.some(function (k) { return 印.蔵[k]; }) && !u.some(function (z) { return z.品 && 棚.蔵か(z.品); })) 札(g, '🗑', 'ゴミ箱へ', function () { 棚.印を付ける('捨', 鍵々, true); 閉じる(); 知('ゴミ箱へ入れたよ。14日のあいだ、作業場の棚の ゴミ箱から戻せるよ'); });
      }
      if (!g.children.length) 要('div', 'di-見出し', 中, u.length ? 'この物は、開いて使ってね' : '下で 使う物を選んでね');
      要('div', 'di-見出し', 中, 材.length > 1 ? 'どれを使う？ 押すと 使う・使わない が替わるよ' : '使う物'); var 列 = 要('div', 'di-材々', 中);
      材.forEach(function (z) {
        var b = 要('button', 'di-材', 列), w = 要('div', 'di-窓', b, z.品 && z.品.絵 || '📄'); b.type = 'button'; b.setAttribute('aria-pressed', z.使う ? 'true' : 'false'); b.setAttribute('aria-label', z.名 + (z.使う ? '（使う）' : '（使わない）')); 要('span', 'di-名', b, z.だめ ? '⚠ 読めない' : z.名); z.絵を(w);
        b.onclick = function () { if (忙 || 材.length < 2) return; z.使う = !z.使う; 描く(); };
      });
      様 = 要('div', 'di-様', 中); 様.setAttribute('role', 'status');
      if (!棚 && 鍵々.length) 棚を().then(function (m) { if (棚) return; 棚 = m; 塗り(); }, function () { });
    }
    function 手元へ(物) {
      return 借.共().then(function (m) {
        var 列 = 物.品.concat(m.紙たち(物)); if (!列.length && 物.文) 列 = [new File([物.文], (物.題 || '宿の文').replace(/[\\/:*?"<>|\n]+/g, ' ').slice(0, 40) + '.md', { type: 'text/markdown' })];
        if (!列.length) throw { わけ: '保存できる物が無いよ' }; return 保存(列).then(function () { 言う(列.length > 1 ? 列.length + 'つ 保存したよ' : '保存したよ'); });
      });
    }
    // 端末の共有の画面は 押したその場でしか開けない。物がそろっていなければ、そろえてから もう一度押してもらう
    function 端末へ() {
      var u = 使う(); if (!共 || u.some(function (z) { return !z.済; })) { 言う('用意しているよ…'); return Promise.all([借.共(), 合わせ()]).then(function (l) { 共 = l[0]; 言う('用意できたよ。もう一度 💚 を押してね'); }); }
      var 物 = まとめ(u, u.map(function (z) { return z.済; })), 列 = 物.品.concat(共.紙たち(物)), o = {}; if (物.文) o.text = 物.文; if (列.length) o.files = 列;
      if (navigator.share && !道具.小窓.ある() && (!列.length || navigator.canShare && navigator.canShare({ files: 列 }))) return navigator.share(o).then(function () { 言う('渡したよ'); }, function (e) { if (e && e.name === 'AbortError') return; throw { わけ: '端末の共有が開けなかったよ' }; });
      if (!列.length) { 道具.小窓.アプリで開く('https://line.me/R/share?text=' + encodeURIComponent(物.文)); 言う('LINE を開いたよ。送る相手を選んでね'); return; }
      return 保存(列).then(function () { 言う('保存したよ。LINE を開いて、そこから付けてね'); });
    }

    // ---------- 📥 入れる
    function 入れて(取る, 名) {
      if (忙) return; 忙 = true; 言う('「' + 名 + '」を入れているよ…');
      取る().then(function (物) { 忙 = false; if (!生き()) return; 閉じる(); return 入.する(物); }).catch(function (e) { 忙 = false; var t = わけ字(e, '入れられなかったよ。もう一度押してね'); if (生き()) 言う(t); else 知(t); });
    }
    function 手元の(f) { var a = [].slice.call(f || []); if (a.length) 入れて(function () { return Promise.resolve({ 題: a[0].name.replace(/\.[^.]+$/, ''), 文: '', 絵: a.filter(function (x) { return /^image/.test(x.type); }), 品: a.filter(function (x) { return !/^image/.test(x.type); }), 鍵: '' }); }, a[0].name); }
    // お絵かきで描けた絵の「✓ これを使う」から。元の窓へ戻って、そのまま入れる（入れる先が無くなっていたら、入れる係がわけを言う）
    function 描いて戻る(b) { if (頁) 道具.画面.板から開く(頁, 640); return Promise.resolve(入.する({ 題: '描いた絵', 文: '', 絵: [b], 品: [], 鍵: '' })).catch(function (e) { 知(わけ字(e, '入れられなかったよ。絵は お絵かきに残っているよ')); }); }
    var 入所 = '棚';
    function 入れる面() {
      var 絵か = 入.種.indexOf('絵') >= 0; 要('div', 'di-見出し', 中, '押すと、この作品に入るよ'); var 切 = 要('div', 'di-所', 中); ['★', '棚', 'アーカイブ'].forEach(function (k) { var b = 要('button', '', 切, k); b.type = 'button'; b.setAttribute('aria-pressed', 入所 === k ? 'true' : 'false'); b.onclick = function () { if (入所 === k) return; 入所 = k; 出した = 一度に; [].forEach.call(切.children, function (c) { c.setAttribute('aria-pressed', c === b ? 'true' : 'false'); }); if (棚) 並べる(99); }; }); 様 = 要('div', 'di-様', 中); 様.setAttribute('role', 'status'); var g = 要('div', 'di-札々', 中), 下 = 要('div', 'di-札々 di-下', 中);
      札(下, '📱', 'スマホの' + (絵か ? '写真' : 'ファイル'), function () { var f = 要('input', '', 幕); f.type = 'file'; f.multiple = true; f.hidden = true; f.accept = 絵か ? 'image/*' : 'video/*,audio/*'; f.onchange = function () { 手元の(f.files); f.remove(); }; f.click(); });
      if (絵か) 札(下, '🎨', '新しく描く', function () { 閉じる(); 道具.掲示板.出す(道具.合図.絵を開く, { 所: '描く', 使う: 描いて戻る }); });
      言う('棚を出しているよ…'); 棚を().then(function (m) { 棚 = m; 並べる(0); }, function (e) { 言う(わけ字(e, '棚が読めなかったよ')); });
      function 並べる(回) {
        if (!g.isConnected) return; var 印 = 棚.印(), a = 棚.選べる(入所, 入.種);
        a = a.filter(function (x) { return 印.星[x.鍵]; }).concat(a.filter(function (x) { return !印.星[x.鍵]; }));
        var 見 = a.slice(0, 出した), 形 = 見.map(function (x) { return x.鍵; }).join('\n') + a.length + 入所;
        if (g.__形 !== 形) {
          g.__形 = 形; g.textContent = ''; 見.forEach(function (x) { var b = 要('button', 'di-品', g), w = 要('div', 'di-窓', b, x.絵 || '🖼'); b.type = 'button'; b.setAttribute('data-品', x.鍵); 要('span', 'di-名', b, (印.星[x.鍵] ? '★ ' : '') + x.名); 棚.小さく(w, x); b.onclick = function () { 入れて(function () { return 棚.物に(x); }, x.名); }; });
          if (a.length > 出した) 札(g, '⋯', 'もっと見る', function () { 出した += 一度に; 並べる(99); });
        }
        var 済 = 棚.数え().読んだ; if (!忙) 言う(a.length ? '' : 済 ? ({ '★': '★ の物は まだ無いよ', アーカイブ: 'アーカイブに 入れられる物は無いよ' }[入所] || '入れられる物が まだ無いよ') : '棚を集めているよ…');
        if (!済 && 回 < 40) { if (!回) 棚.集める('静か'); setTimeout(function () { 並べる(回 + 1); }, 700); }
      }
    }
    描く(); 閉.focus({ preventScroll: true });
  }
  return { 開く: 開く, 閉じる: 閉じる };
};
