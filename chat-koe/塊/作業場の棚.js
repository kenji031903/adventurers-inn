// 作業場の棚（版1・12-30 頼まれた事: 作業場・書庫・できた を1つの棚に。押す=開く／長押し=選ぶ／AIが作った物には作った子の付箋）
//  ・元の置き場は どこも動かさない。ここは並べるだけ。★・アーカイブ・ゴミ箱も「印」だけを持つ（揃う覚え '棚の印' の1つ）。ファイルは消さない
//  ・元は 9つ: 声の聞きくらべ（声/見本/一覧.json。押すとその場で鳴る。塊/棚の声.js）／紙の部屋／作業場の品（サイト・チラシ）／発信の漫画／デザイン帳／門の絵の棚／作品箱（知識の書庫.js の 書庫の作品 が集める）／めくる図／受け渡し箱
//  ・品の形 = { 鍵, 種, 名, 時(ms), 元, しまう?, 絵道()→Promise url?, 見(箱)?, 字?, 開く() }。鍵は どの端末でも同じになる物だけで作る
//  ・付箋は 保管庫 資料室/作業場/作った子.md（1行 = 鍵か名 ｜ 子）に有る物だけ。絵に描かれた子と まちがえないよう、名前からは当てない
//  借 = { 品々(), サイト々(), チラ々(), 見た目(x,箱), 紙, 行く(所), 開く(x), 漫画を開く(id), 塗り直す(), 読み直す(), 窓(名), 出す?(選んだ物) }
window.作業場の棚 = function (道具, 借) {
  var 部 = 道具.部品, 要 = 部.要, 蔵 = 道具.しまう, 日 = 864e5, 捨日 = 14, 一度に = 40;
  var しぼり々 = [['ぜんぶ', '🗄'], ['★', ''], ['おまかせ', '🏷'], ['紙', '📄'], ['チラシ', '🪧'], ['絵', '🎨'], ['漫画', '🎞'], ['動画', '🎬'], ['サイト', '🌐'], ['音楽', '🎵'], ['声', '🗣'], ['アーカイブ', '🗃'], ['ゴミ箱', '🗑']], 種の絵 = { 紙: '📄', チラシ: '🪧', 絵: '🎨', 漫画: '🎞', 動画: '🎬', サイト: '🌐', 音楽: '🎵', 声: '🗣' };
  var 付箋の色 = { 愛莉: '#f9b4cc', ひなた: '#cfe58c', セツナ: '#b9c8f5', ノクス: '#c9b8ee' }, ほかの色 = ['#f7d98a', '#a9dfd2', '#f5bd98', '#c5d3dc'];
  if (!document.getElementById('tn-形')) {
    var st = 要('style', '', document.head); st.id = 'tn-形';
    st.textContent = '.tn{padding:2px 0 8px}.sg-家>.tn{max-width:1180px}.tn-札々{display:grid;grid-template-columns:repeat(auto-fill,minmax(max(136px,calc(50% - 6px)),1fr));gap:12px}.tn-札{position:relative;display:flex;flex-direction:column;min-width:0;padding:0;border:1px solid var(--枠);border-radius:var(--角);background:var(--面);color:var(--文字);font:inherit;text-align:left;box-shadow:var(--光);cursor:pointer;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;touch-action:manipulation}' +
      '.tn-窓{position:relative;display:grid;place-items:center;aspect-ratio:1/.86;overflow:hidden;border-radius:calc(var(--角) - 1px) calc(var(--角) - 1px) 0 0;background:#f4efe4;color:#3a332a;font-size:44px}.tn-窓>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:top;-webkit-user-drag:none;pointer-events:none}.tn-窓>iframe{position:absolute;top:0;left:0;width:390px;height:336px;border:0;transform-origin:0 0;pointer-events:none;background:#fff}.tn-窓 .sk-札の印{display:none}' +
      '.tn-字{position:absolute;inset:0;padding:12px 12px 0;background:#fffdf8;font-size:11px;line-height:1.55;white-space:pre-wrap;overflow:hidden;overflow-wrap:anywhere;text-align:left}.tn-字>b{display:block;font-size:13px;margin-bottom:4px}.tn-題{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:12px;font-size:14px;font-weight:700;line-height:1.4;text-align:center;overflow-wrap:anywhere}.tn-題>i{font-style:normal;font-size:38px;line-height:1}' +
      '.tn-名{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;min-height:20px;padding:8px 10px;font-size:14px;line-height:1.4;overflow-wrap:anywhere}.tn-付箋{position:absolute;z-index:2;left:-4px;top:-5px;padding:3px 10px;font-size:12px;font-weight:700;line-height:1.4;color:#3a2230;transform:rotate(-6deg);box-shadow:0 2px 4px rgba(0,0,0,.28)}' +
      '.tn-札[aria-pressed="true"]{border-color:#e0457b;box-shadow:0 0 0 2px #e0457b}.tn-札[aria-pressed="true"]::after{content:"✓";position:absolute;z-index:3;right:6px;top:6px;width:28px;height:28px;border-radius:14px;background:#e0457b;color:#fff;font-weight:700;display:grid;place-items:center}.tn-注{font-size:13px;color:var(--薄い文字);line-height:1.6;margin:2px 0 10px}' +
      '.tn-束{align-items:center;justify-content:center;min-height:116px;padding-top:12px}.tn-束>i{font-style:normal;font-size:40px;line-height:1}.tn-戻{display:block;min-height:44px;margin:0 0 10px;padding:0 14px;border:1px solid var(--枠);border-radius:var(--角);background:var(--面);color:var(--文字);font:inherit;font-size:15px;cursor:pointer}' +
      '.tn-声{position:absolute;inset:0;display:grid;place-items:center;padding:8px;background:#fffef8;color:#3a332a;font-size:13px;line-height:1.5;text-align:center;overflow-wrap:anywhere}.tn-札:where([data-種="声"]){border-color:#c6a263}.tn-札[data-種="声"] .tn-窓{aspect-ratio:1/.63}.tn-札[data-種="声"] .tn-名{background:#fff8ea;color:#3a332a;flex:1;border-radius:0 0 calc(var(--角) - 1px) calc(var(--角) - 1px)}.tn-札[data-鳴]{border-color:#d8447a;box-shadow:0 0 0 2px #d8447a}' +
      '@media(min-width:700px){.tn-札々{grid-template-columns:repeat(auto-fill,minmax(190px,1fr))}}';
  }

  // ---------- 🗣 声（押すとその場で鳴る。塊/棚の声.js）
  var 声 = window.棚の声(道具, { 変わった: function () { 声の印(); 塗り直す(); }, 決まった: function () { 出し直す(); 声の印(); }, 板: function (有るなら) { return 有るなら ? 片板 : 片板 || (片板 = window.下の板(道具, 台)); } });
  function 声の印() { if (盤) [].forEach.call(盤.querySelectorAll('.tn-札'), function (b) { b.toggleAttribute('data-鳴', !!声.今() && b.__品.鍵 === 声.今()); }); }
  function 声を閉じる() { if (声.止める()) 声の印(); }
  // ---------- 印（★・アーカイブ・ゴミ箱）と、作った子の付箋
  var しぼ = 蔵.読む('棚のしぼり', 'ぜんぶ'), 種中 = '', 仕分 = null, 選 = {}, 印 = 印を読む(), 歩み = 歩みを読む(), 作った子 = 蔵.読む('棚の付箋', {}) || {};
  if (!しぼり々.some(function (x) { return x[0] === しぼ; }) || しぼ === 'ゴミ箱') しぼ = 'ぜんぶ';
  function 印を読む() { var x = 蔵.そろえて読む('棚の印', null) || {}; return { 星: x.星 || {}, 蔵: x.蔵 || {}, 捨: x.捨 || {} }; }
  // 歩み = { 列: [1回の直し = [[種, 鍵, 前の時か0, 後の時か0]…]], 今: 何回目までの形か }。違う所だけを この端末に残すので、開き直しても、よその端末の印が届いても ↩ ↪ が効く
  function 歩みを読む() { var x = 蔵.読む('棚の歩み', null); return x && Array.isArray(x.列) && x.列.every(Array.isArray) && x.今 >= 0 && x.今 <= x.列.length ? x : { 列: [], 今: 0 }; }
  function 印を書く(新, 歩みに) {
    var 差 = []; if (歩みに !== false) ['星', '蔵', '捨'].forEach(function (種) { Object.keys(Object.assign({}, 印[種], 新[種])).forEach(function (k) { if (印[種][k] !== 新[種][k]) 差.push([種, k, 印[種][k] || 0, 新[種][k] || 0]); }); });
    印 = 新; if (差.length) { 歩み.列 = 歩み.列.slice(0, 歩み.今).concat([差]).slice(-30); while (歩み.列.length > 1 && JSON.stringify(歩み.列).length > 60000) 歩み.列.shift(); 歩み.今 = 歩み.列.length; 蔵.書く('棚の歩み', 歩み); }
    蔵.そろえて書く('棚の印', 新); 出し直す();
  }
  function 歩く(向) {
    var 差 = 歩み.列[向 < 0 ? 歩み.今 - 1 : 歩み.今]; if (!差) return; var 新 = { 星: 写(印.星), 蔵: 写(印.蔵), 捨: 写(印.捨) }; 差.forEach(function (d) { var 値 = 向 < 0 ? d[2] : d[3]; if (!新[d[0]]) return; if (値) 新[d[0]][d[1]] = 値; else delete 新[d[0]][d[1]]; });
    歩み.今 += 向 < 0 ? -1 : 1; 蔵.書く('棚の歩み', 歩み); 印を書く(新, false); 道具.知らせ.出す(向 < 0 ? '1つ戻したよ' : 'やり直したよ');
  }
  if (蔵.そろったら) 蔵.そろったら(function (鍵々) { if (鍵々.indexOf('棚の印') < 0 && 鍵々.indexOf('棚の声の決め') < 0) return; 印 = 印を読む(); 出し直す(); });
  function 印を付ける(種, 鍵々, 付ける) {
    var 新 = { 星: 写(印.星), 蔵: 写(印.蔵), 捨: 写(印.捨) }, 今 = Date.now(); 鍵々.forEach(function (k) { if (付ける) 新[種][k] = 今; else delete 新[種][k]; if (付ける && 種 === '蔵') delete 新.捨[k]; }); 印を書く(新);
  }
  function 写(o) { var r = {}; Object.keys(o).forEach(function (k) { r[k] = o[k]; }); return r; }
  function 付箋を読む() {
    var 書 = window.書庫の作品; if (!書) return; 書.本(['作業場', '作った子.md'], true).then(function (r) {
      var o = {}; String(r && r.文 || '').split('\n').forEach(function (l) { var m = /^[-*]?\s*(.+?)\s*[｜|]\s*([^｜|\s]{1,12})\s*(?:[｜|].*)?$/.exec(l); if (m && m[1] !== '鍵' && !/^-+$/.test(m[1])) o[m[1]] = m[2]; });
      if (JSON.stringify(o) !== JSON.stringify(作った子)) { 作った子 = o; 蔵.書く('棚の付箋', o); 出し直す(); }
    }, function () { });
  }
  function 子の名(x) { return 作った子[x.鍵] || x.子 || ''; }

  // ---------- 集める。元ごとに持ち、届いた元から棚に出す。端末の写しは 遅い元だけ
  var 元々 = {}, 読めない = {}, 集め中 = false, 集めた = 0, 写し済 = false, 門の小 = {};
  function 時へ(s) { var m = /^(\d{4}-\d\d-\d\d)(?:[ T](\d\d:\d\d))?/.exec(String(s || '')); return m ? Date.parse(m[1] + 'T' + (m[2] || '00:00') + ':00+09:00') : 0; }
  function 書() { return window.書庫の作品; }
  function 漫口() { return window.編集の品 && window.編集の品.漫画; }
  function 帳口() { return window.絵の棚の口; }
  // 生 = 端末にも残せる形（字だけ）。品にする時に 絵の取り方と 開き方を付ける
  var 遅い = {
    漫画: function () { return 漫口().棚().then(function (a) { return a.map(function (x) { return { id: x.id, 名: x.名, 小: x.小, 印: x.印 }; }); }); },
    箱: function (新) { return 書().集める(新).then(function (a) { if (!a) throw { わけ: '作品箱が読めなかった' }; return a.map(function (y) { return { 段: y.段, 名: y.x.名, 種: y.x.種, 更: y.x.更新 || '' }; }); }); },
    チラ: function (新) { return 書().チラを読む(新).then(null, function (e) { if (e && e.無) return; throw e; }).then(function () { return 書().チラたち(true).map(function (y) { return y.x.図 + (y.x.片 ? '-' : '') + y.x.名; }); }); }, // 中身は 書庫が覚える。ここは変わったかどうかの字だけ
    図: function () { return 書().図を新しく().then(null, function () { }).then(function () { return 書().図たち(); }); },
    帳: function () { return 帳口().目録().then(function (a) { return a.map(function (x) { return { id: x.id, 題: x.題, 日: x.日 }; }); }); },
    門: function () { var 全 = []; return (function 次(前) { return 道具.口.絵を描く({ 棚: true, 前: 前 }).then(function (r) { if (!r || !Array.isArray(r.絵)) throw r || {}; r.絵.forEach(function (x) { 門の小[x.id] = x.小; 全.push({ id: x.id, 文: x.文, 手本: x.手本 || '' }); }); return r.続き && r.絵.length && 全.length < 2000 ? 次(r.絵[r.絵.length - 1].id) : 全; }); })(); },
    渡: function () { return 道具.口.呼ぶ(道具.道.受け渡し箱, {}, { ms: 30000 }).then(function (r) { if (!r || r.無 || !Array.isArray(r.品)) throw r || {}; return r.品.filter(function (x) { return !x.棚; }).map(function (x) { return { id: x.id, 名: x.名前 || '（名前なし）', 時: x.時 || x.更新 || x.置いた }; }); }); },
    声: function () { return fetch('声/見本/一覧.json', { cache: 'no-store' }).then(function (r) { if (!r.ok) throw { わけ: '声の一覧が読めなかった' }; return r.json(); }).then(function (j) { if (!Array.isArray(j.見本)) throw { わけ: '声の一覧の形がちがう' }; return j.見本; }); }
  };
  function 集める(新) {
    if (集め中) return; 集め中 = true; 集めた = Date.now(); if (新 !== '静か') 塗り直す(); 付箋を読む(); if (帳口()) { try { 元々.帳 = 元々.帳 || (帳口().前の目録() || []).map(function (x) { return { id: x.id, 題: x.題, 日: x.日 }; }); } catch (e) { } }
    var 前へ = 写し済 || !蔵.奥を読む ? Promise.resolve() : Promise.resolve(蔵.奥を読む('棚の写し')).then(function (c) { 写し済 = true; if (c) Object.keys(遅い).forEach(function (k) { if (!元々[k] && Array.isArray(c[k])) 元々[k] = c[k]; }); 出し直す(); }, function () { });
    return 前へ.then(function () { return Promise.all(Object.keys(遅い).map(function (k) { return Promise.resolve().then(function () { return 遅い[k](新 === true); }).then(function (a) { var 変 = JSON.stringify(a) !== JSON.stringify(元々[k]); 元々[k] = a; delete 読めない[k]; if (変) 出し直す(); }, function (e) { 読めない[k] = 部.わけ(e) || String(e && e.message || '返事が無い'); }); })); }).then(function () {
      集め中 = false; if (蔵.奥へ) { try { Promise.resolve(蔵.奥へ('棚の写し', 元々)).catch(function () { }); } catch (e) { } } 出し直す(true);
    });
  }
  function 拡(名) { var b = 書(); return b.絵か(名) ? '絵' : b.動画か(名) ? '動画' : b.音か(名) ? '音' : ''; }
  function 音の種(字) { return /声|耳かき|ささやき|せりふ|セリフ|読み上げ|ボイス/.test(字) ? '声' : '音楽'; }
  function 裸(名) { return String(名).replace(/\.\w{2,5}$/, ''); }
  function 大きく(列, i, 取る) { 部.大きく見る({ 数: 列.length, 始め: i, 取る: function (k) { return 取る(列[k]); }, 保存: function (k) { return { 名: 列[k].名 }; } }); }
  function みな() { // 棚の品ぜんぶ（しまった物・捨てた物も）。新しい順
    var 出 = [], b = 書(), チラ見 = {};
    if (借.紙) 借.紙.一覧().forEach(function (x) { 出.push({ 元: '紙', 鍵: '紙/' + x.id, id: x.id, 種: x.形 === 'slide' || x.形 === 'スライド' ? 'チラシ' : '紙', 絵: x.絵, 名: x.名, 時: +x.時 || 0, 字: function () { return 借.紙.頭 ? 借.紙.頭(x.id) : ''; }, 開く: function () { 借.紙.開く({ id: x.id, 内: true }); } }); });
    (b ? b.チラたち(true) : []).forEach(function (y) { チラ見[y.x.図] = 1; 出.push({ 元: 'チラシ', 鍵: 'チラシ/' + y.x.図, 種: 'チラシ', 名: y.x.名, チラ: y, しまう: !!y.x.片, 時: 時へ(y.x.更新), 見: function (箱) { b.チラの絵を(箱, y); }, 開く: function () { b.開く(y); } }); });
    借.チラ々().forEach(function (x) { var k = String(x.id).slice(-4); if (チラ見[k]) return; チラ見[k] = 1; 出.push({ 元: 'チラシ', 鍵: 'チラシ/' + k, 種: 'チラシ', 絵: x.絵, 名: x.名, しまう: !!x.しまう, 時: 借.開いた('チラシ/品/' + x.id), 開く: function () { 借.行く('チラシ/品/' + x.id); } }); });
    var 載 = {}; 借.サイト々().forEach(function (s) { s.頁々.forEach(function (x) { 載[x.id] = 1; }); 出.push({ 元: 'サイト', 数: s.頁々.length, 頁: s.頁々.map(function (x) { return x.id; }), 鍵: 'サイト/' + s.鍵, 種: 'サイト', 名: s.表.名 + (s.頁々.length > 1 ? '（' + s.頁々.length + 'ページ）' : ''), 時: Math.max.apply(null, [1].concat(s.頁々.map(function (x) { return 借.開いた('品/' + x.id); }))), 見: function (箱) { 借.見た目(s.表, 箱); }, 印: ['data-品', s.続.id], 開く: function () { 借.開く(s.続); } }); });
    借.品々().forEach(function (x) { if (載[x.id]) return; 出.push({ 元: 'サイト', 数: 1, 頁: [x.id], 鍵: 'サイト/品/' + x.id, 種: 'サイト', 絵: x.絵 || '🗂', 名: x.名, 時: 借.開いた('品/' + x.id), しまう: !!x.しまう, 見: x.本 ? function (箱) { 借.見た目(x, 箱); } : null, 印: ['data-品', x.id], 開く: function () { 借.開く(x); } }); });
    (元々.漫画 || []).forEach(function (x) { 出.push({ 元: '漫画', 鍵: '漫画/' + x.id, id: x.id, 種: '漫画', 名: x.名, 時: +x.id > 1e12 ? +x.id : 0, 絵道: function () { return 漫の絵(x); }, 開く: function () { 借.漫画を開く(x.id); } }); });
    if (b) {
      var 箱々 = (元々.箱 || []).map(function (y) { var 形 = 拡(y.名), 段字 = y.段.slice(1).join('/'); return { 元: '箱', 鍵: '箱/' + 段字 + '/' + y.名, 種: 形 === '音' ? 音の種(段字 + '/' + y.名) : 形 || (y.段[1] === '動画' ? '動画' : y.段[1] === '音' ? 音の種(段字 + y.名) : '絵'), 形: 形, 名: 裸(y.名), 段: y.段, 本名: y.名, 時: 時へ(y.更), 絵道: 形 === '絵' ? function () { return b.小絵(y.段, y.名, y.更); } : 形 === '動画' ? function () { return 動画の絵(y); } : null, 開く: function () { 箱を開く(this, y); } }; });
      出 = 出.concat(箱々);
      (元々.図 || []).forEach(function (y) { 出.push({ 元: '図', 鍵: '図/' + y.x.図, 種: 'チラシ', 絵: '📊', 名: y.x.名, 時: 時へ(y.x.更新), 開く: function () { b.開く(y); } }); });
      b.作ったもの.forEach(function (x) { 出.push({ 元: '外', 鍵: '外/' + x[1], 種: 'サイト', 絵: x[0], 名: x[1] + ' ↗', 時: 0, 開く: function () { if (!道具.小窓.外で開く(x[2])) 道具.知らせ.出す('開けなかったよ。もう一度押してね'); } }); });
    }
    (元々.帳 || []).forEach(function (x) { 出.push({ 元: '帳', 鍵: '絵/d' + x.id, 種: '絵', 名: x.題 || '絵', 時: 時へ(x.日), id: x.id, 絵道: function () { return 帳の小(x.id); }, 開く: 絵を開く }); });
    (元々.門 || []).forEach(function (x) { 出.push({ 元: '門', 鍵: '絵/e' + x.id, 種: '絵', 名: (x.手本 ? x.手本 + '・' : '') + (x.文 || '描いた絵'), 時: +x.id || 0, id: x.id, 絵道: function () { return Promise.resolve(門の小[x.id] || ''); }, 開く: 絵を開く }); });
    (元々.渡 || []).forEach(function (x) { var 形 = b ? 拡(x.名) : ''; 出.push({ 元: '渡', 鍵: '渡/' + x.id, 種: 形 === '音' ? 音の種(x.名) : 形 || '紙', 絵: '📦', 名: 裸(x.名), 時: +x.時 || Date.parse(x.時) || 0, 開く: function () { 借.窓('できたもの'); } }); });
    出 = 出.concat(声.品々(元々.声)); 出.forEach(function (x, i) { x.番 = i; }); return 出.sort(function (p, q) { return q.時 - p.時 || p.番 - q.番; });
  }
  function 絵を開く() { var 自 = this, 列 = 今の列.filter(function (x) { return x.元 === '帳' || x.元 === '門'; }), i = 列.findIndex(function (x) { return x.鍵 === 自.鍵; }); if (i < 0) { 列 = [自]; i = 0; } 大きく(列, i, 大の絵); }
  function 大の絵(x) { if (x.元 === '門') return 道具.口.絵を描く({ 見る: x.id }).then(function (r) { return r.絵; }); return Promise.resolve(帳口().大きい絵(x.id)).then(function (b) { return typeof b === 'string' ? b : URL.createObjectURL(b); }); }
  function 箱を開く(x, y) { var b = 書(); if (x.形 === '絵' || x.形 === '動画') { var 列 = 今の列.filter(function (z) { return z.元 === '箱' && (z.形 === '絵' || z.形 === '動画'); }), i = 列.findIndex(function (z) { return z.鍵 === x.鍵; }); if (i < 0) { 列 = [x]; i = 0; } b.並べて見る(列.map(function (z) { return { 名: z.本名, 段: z.段 }; }), i); } else b.開く({ 段: y.段, x: { 名: y.名, 種: y.種 } }); }
  // 小さい絵: 帳は24枚まで まとめて、漫画と動画は 1つずつ（読んだ物は覚える）
  var 帳待 = {}, 帳針 = 0, 覚え = {}, 並び待 = [], 走る = 0;
  function 帳の小(id) { return new Promise(function (ok) { (帳待[id] = 帳待[id] || []).push(ok); if (!帳針) 帳針 = setTimeout(function () { 帳針 = 0; var w = 帳待, ids = Object.keys(w); 帳待 = {}; for (var i = 0; i < ids.length; i += 24) (function (組) { 帳口().小さい絵(組).then(function (r) { 組.forEach(function (k) { var u = r[k]; w[k].forEach(function (f) { f(u && u !== '無' ? u : ''); }); }); }, function () { 組.forEach(function (k) { w[k].forEach(function (f) { f(''); }); }); }); })(ids.slice(i, i + 24)); }, 40); }); }
  function 順に(f) { return new Promise(function (ok, ng) { 並び待.push(function () { return Promise.resolve().then(f).then(ok, ng); }); 進む(); }); }
  function 進む() { if (走る >= 2 || !並び待.length) return; 走る++; 並び待.shift()().then(function () { 走る--; 進む(); }); }
  function 漫の絵(x) { var k = '漫/' + x.id + '/' + x.印; return 覚え[k] || (覚え[k] = 順に(function () { return 漫口().棚の絵(x.id).then(function (a) { return a[0] || ''; }); }).catch(function (e) { delete 覚え[k]; throw e; })); }
  function 動画の絵(y) { var k = '動/' + y.段.join('/') + '/' + y.名; return 覚え[k] || (覚え[k] = 順に(function () { return 書().動画の絵(y.段, y.名).then(function (b) { return !b ? '' : typeof b === 'string' ? b : 道具.絵.しまう ? 道具.絵.しまう('棚の' + k, b) : URL.createObjectURL(b); }); }).catch(function (e) { delete 覚え[k]; throw e; })); }

  // ---------- しぼる
  function 捨てた(x) { return !!印.捨[x.鍵]; }
  function 蔵か(x) { return !!印.蔵[x.鍵] || !!x.しまう; }
  function しぼる(a) {
    if (しぼ === 'ゴミ箱') return a.filter(function (x) { return 捨てた(x) && Date.now() - 印.捨[x.鍵] < 捨日 * 日; }).sort(function (p, q) { return 印.捨[q.鍵] - 印.捨[p.鍵]; }); a = a.filter(function (x) { return !捨てた(x); });
    if (しぼ === 'アーカイブ') return a.filter(function (x) { return 蔵か(x) && (!種中 || x.種 === 種中); }); a = a.filter(function (x) { return !蔵か(x); });
    if (しぼ === 'ぜんぶ') return a; if (しぼ === '★') return a.filter(function (x) { return 印.星[x.鍵]; }); if (しぼ === 'おまかせ') return a.filter(子の名); return a.filter(function (x) { return x.種 === しぼ; });
  }
  // 足す板が使う: 所 = ★｜棚｜アーカイブ、種々 = 入れられる種。使っても印は変えない
  function 選べる(所, 種々) { return みな().filter(function (x) { return 種々.indexOf(x.種) >= 0 && 出せる(x) && (x.元 !== '紙' || x.種 === '紙') && !捨てた(x) && (所 === 'アーカイブ' ? 蔵か(x) : 所 === '★' ? !!印.星[x.鍵] : !蔵か(x)); }); }

  // ---------- 🧹 まとめて片づけ: ★ の無い物を アーカイブへ。いま開いている物と、最後に開いた3つは残す
  function 片づく() {
    var a = みな().filter(function (x) { return !捨てた(x) && !蔵か(x); }), 跡 = window.棚の跡 ? window.棚の跡() : {}, いま = 借.いま ? 借.いま() : [], 残 = [];
    function 開 (x) { return Math.max(+跡[x.鍵] || 0, x.頁 && x.時 > 1 ? x.時 : 0); }
    a.forEach(function (x) { if (いま.indexOf(x.鍵) >= 0 || (x.頁 || []).some(function (id) { return いま.indexOf('頁/' + id) >= 0; })) 残.push(x); });
    残 = 残.concat(a.filter(function (x) { return 残.indexOf(x) < 0 && 開(x); }).sort(function (p, q) { return 開(q) - 開(p); }).slice(0, 3));
    return { 動く: a.filter(function (x) { return !印.星[x.鍵] && 残.indexOf(x) < 0; }), 残: 残, 星: a.filter(function (x) { return 印.星[x.鍵] && 残.indexOf(x) < 0; }).length };
  }
  var 片板 = null;
  function 片づけを開く() {
    if (!台) return; 片板 = 片板 || window.下の板(道具, 台); var 鍵 = '片づけ';
    (function 描(回) {
      if (回 && 片板.開か() !== 鍵) return; var 済み = 数え().読んだ, r = 片づく(), 種々 = Object.keys(種の絵);
      function する(a) { return function () { var 今 = {}; 片づく().動く.forEach(function (x) { 今[x.鍵] = 1; }); var k = a.map(function (x) { return x.鍵; }).filter(function (k) { return 今[k]; }); 片板.閉じる(); 印を付ける('蔵', k, true); 済(k.length + 'つを アーカイブへ入れたよ。↩ 1回で ぜんぶ戻せるよ'); }; }
      片板.開く({ 鍵: 鍵, 題: '🧹 まとめて片づけ', 列: 1, 空: 済み ? '片づける物は無いよ' : '棚を集めているよ…', 品: !済み || !r.動く.length ? [] : [{ 絵: '🗃', 字: 'ぜんぶ', 小: r.動く.length + 'つを アーカイブへ', 押す: する(r.動く) }].concat(種々.map(function (s) { var a = r.動く.filter(function (x) { return x.種 === s; }); return a.length && { 絵: 種の絵[s], 字: s + 'だけ', 小: a.length + 'つ', 押す: する(a) }; })) });
      if (済み) { var 注 = 要('div', 'tn-注'); 注.style.cssText = 'margin:0;padding:0 14px 8px'; 注.textContent = '残る物: ' + ['★ ' + r.星 + 'つ'].concat(r.残.length ? ['開いている物と 最後に開いた物（' + r.残.map(function (x) { return x.名; }).join('・') + '）'] : []).join('、') + '。消えないよ'; var 古 = 片板.箱.querySelector('.tn-注'); if (古) 古.remove(); 片板.箱.insertBefore(注, 片板.箱.lastChild); 片板.箱.querySelector('.st-中').scrollTop = 0; }
      if (!済み) { if (!回) 集める('静か'); if (回 < 60) setTimeout(function () { 描(回 + 1); }, 500); }
    })(0);
  }

  // 前と後の数を 機械で比べる口: 元ごとの数と、棚に並ぶ数（しまった・捨てた も合わせると 必ず同じになる）
  function 数え() { var a = みな(), 元 = {}, 見える = 0, 捨 = 0, しまい = 0, 鍵々 = {}, 重 = []; a.forEach(function (x) { 元[x.元] = (元[x.元] || 0) + (x.数 || 1); if (鍵々[x.鍵]) 重.push(x.鍵); 鍵々[x.鍵] = 1; if (捨てた(x)) 捨++; else if (蔵か(x)) しまい++; else 見える++; }); return { 元: 元, 札: a.length, 見える: 見える, 蔵: しまい, 捨: 捨, 重なり: 重, 読めない: 写(読めない), 読んだ: !集め中 && !!集めた }; }

  // ---------- 描く
  var 台 = null, 盤 = null, 今の列 = [], 出した数 = 0, 覗き = null, 底 = null, 前の形 = '';
  function 描く(親) { 台 = 要('div', 'tn', 親); 台.setAttribute('data-棚', ''); 前の形 = ''; 出し直す(true); if (Date.now() - 集めた > 3e4) 集める(); }
  function 空の字() { if (集め中) return '棚を集めているよ…'; return { '★': 'まだ ★ の物は無いよ。長押しで選んで、⭐ を押すと入るよ', おまかせ: 'AI が自分で作った物は、まだ無いよ。できると、作った子の名の付箋が付いて ここに並ぶよ', アーカイブ: 'しまった物は無いよ。長押しで選んで、🗃 を押すと入るよ', ゴミ箱: 'ゴミ箱は空っぽだよ' }[しぼ] || 'まだ何も無いよ。下の ＋ 新しく から作ってね'; }
  function フォルダか() { return しぼ === 'アーカイブ' && !種中; }
  function 種を開く(s) { 声を閉じる(); 種中 = s; 選 = {}; 出した数 = 0; 前の形 = ''; 出し直す(true); var 家 = 台 && 台.closest('.sg-家'); if (家) 家.scrollTop = 0; }
  function フォルダを描く() { Object.keys(種の絵).forEach(function (s) { var n = 仕分[s]; if (!n) return; var b = 要('button', 'tn-札 tn-束', 盤); b.type = 'button'; b.__品 = { 鍵: '束/' + s }; b.setAttribute('data-束', s); b.setAttribute('aria-label', 'アーカイブの ' + s + '（' + n + 'つ）'); 要('i', '', b, 種の絵[s]); 要('span', 'tn-名', b, '📁 ' + s + '　' + n); b.onclick = function () { 種を開く(s); }; }); }
  function 形() { return JSON.stringify(今の列.map(function (x) { return [x.鍵, x.名, 子の名(x), !!印.星[x.鍵], x.時, x.決]; })) + しぼ + 種中 + JSON.stringify(仕分) + 集め中 + Object.keys(読めない); }
  function 出し直す(必ず) {
    塗り直す(); if (!台 || !台.isConnected) return; 今の列 = しぼる(みな()); if (しぼ === '声') 声.頼む(); 仕分 = null; if (フォルダか()) { 仕分 = {}; 今の列.forEach(function (x) { 仕分[x.種] = (仕分[x.種] || 0) + 1; }); 今の列 = []; } var 有 = {}; 今の列.forEach(function (x) { 有[x.鍵] = 1; }); Object.keys(選).forEach(function (k) { if (!有[k]) delete 選[k]; });
    var f = 形(); if (f === 前の形 && 必ず !== true) { 選びを塗る(); return; } if (f === 前の形 && 盤) { 選びを塗る(); return; }
    前の形 = f; var 家 = 台.closest('.sg-家'), 巻 = 家 ? 家.scrollTop : 0, 前数 = Math.max(一度に, 出した数); if (覗き) 覗き.disconnect(); 台.textContent = ''; 出した数 = 0;
    var だめ = Object.keys(読めない); if (しぼ === 'ゴミ箱') 要('div', 'tn-注', 台, 'ゴミ箱の物は ' + 捨日 + '日で ここから消えるよ。それまでは、選んで「戻す」で戻せるよ'); if (だめ.length) 要('div', 'tn-注', 台, 'いま読めなかった所があるよ（' + だめ.map(function (k) { return { 漫画: '漫画', 箱: '作品箱', 図: 'めくる図', 帳: 'デザイン帳', 門: '描いた絵', 渡: '受け渡し箱', 声: '聞きくらべの声' }[k]; }).join('・') + '）。前に見た物を出しているよ').setAttribute('data-読めない', '');
    if (種中) { var 戻 = 要('button', 'tn-戻', 台, '‹ アーカイブ / ' + 種中 + '（' + 今の列.length + '）'); 戻.type = 'button'; 戻.onclick = function () { 種を開く(''); }; }
    盤 = 要('div', 'tn-札々', 台); 盤.setAttribute('data-眺める', ''); if (仕分) フォルダを描く();
    覗き = window.IntersectionObserver ? new IntersectionObserver(function (a) { a.forEach(function (e) { if (!e.isIntersecting) return; if (e.target === 底) { 足す(一度に); return; } 覗き.unobserve(e.target); 中身(e.target); }); }, { root: 家 || null, rootMargin: '300px 0px' }) : null;
    if (!今の列.length && !盤.children.length) 部.空(盤, 空の字()).style.gridColumn = '1/-1'; 底 = 要('div', '', 台); 底.style.height = '1px'; 足す(前数); if (覗き) 覗き.observe(底);
    if (家) 家.scrollTop = 巻;
  }
  function 足す(n) { var 端 = Math.min(今の列.length, 出した数 + n); for (; 出した数 < 端; 出した数++) 札(今の列[出した数]); }
  function 札(x) {
    var b = 要('button', 'tn-札', 盤); b.type = 'button'; b.__品 = x; b.setAttribute('data-札', x.鍵); b.setAttribute('data-種', x.種); if (x.印) b.setAttribute(x.印[0], x.印[1]); var 子 = 子の名(x); b.setAttribute('aria-label', x.種 + '「' + x.名 + '」' + (子 ? '・' + 子 + 'が作った' : ''));
    var 窓 = 要('div', 'tn-窓', b); 題の絵(窓, x); if (子) { var s = 要('span', 'tn-付箋', b, 子); s.style.background = 付箋の色[子] || ほかの色[子.charCodeAt(0) % ほかの色.length]; }
    要('span', 'tn-名', b, (印.星[x.鍵] ? '★ ' : '') + (種の絵[x.種] || '') + ' ' + x.名 + (x.決 ? '・' + x.決 : '')); if (x.鍵 === 声.今()) b.setAttribute('data-鳴', ''); if (選[x.鍵]) b.setAttribute('aria-pressed', 'true');
    部.長押し(b, function () { 声を閉じる(); 選[x.鍵] = x; 選びを塗る(); 塗り直す(); if (navigator.vibrate) try { navigator.vibrate(12); } catch (e) { } });
    b.onclick = function () { if (選んだ().length) { if (選[x.鍵]) delete 選[x.鍵]; else 選[x.鍵] = x; 選びを塗る(); 塗り直す(); return; } if (捨てた(x)) { 選[x.鍵] = x; 選びを塗る(); 塗り直す(); return; } 開ける(x); };
    if (覗き) 覗き.observe(b); else 中身(b);
  }
  function 開ける(x) { if (x.元 !== '声') 声を閉じる(); if (window.棚の跡) window.棚の跡(x.鍵); x.開く(); }
  function 題の絵(窓, x) { if (x.せりふ) { 要('div', 'tn-声', 窓, x.せりふ); return; } var d = 要('div', 'tn-題', 窓); 要('i', '', d, x.絵 || 種の絵[x.種] || '📄'); if (!x.絵道 && !x.見) 要('span', '', d, x.名); }
  function 中身(b) {
    var x = b.__品, 窓 = b.querySelector('.tn-窓'); if (x.字) { var t = String(x.字() || '').replace(/^[#>*\-\s]+/gm, '').replace(/\*\*|`|\[\[|\]\]/g, '').trim(); if (t) { 窓.textContent = ''; var 行 = t.split('\n'), d = 要('div', 'tn-字', 窓); 要('b', '', d, 行[0].slice(0, 40)); d.appendChild(document.createTextNode(行.slice(1).join('\n').trim())); } return; }
    if (x.見) { x.見(窓); 縮める(窓); return; } if (!x.絵道) return;
    Promise.resolve().then(x.絵道).then(function (u) { if (!u || !窓.isConnected) return; var im = new Image(); im.alt = ''; im.draggable = false; im.onload = function () { 窓.textContent = ''; 窓.appendChild(im); }; im.src = u; }, function () { });
  }
  function 縮める(窓) { new MutationObserver(function (a, o) { var f = 窓.querySelector('iframe'); if (!f) return; o.disconnect(); f.style.transform = 'scale(' + 窓.clientWidth / 390 + ')'; }).observe(窓, { childList: true }); }

  // ---------- 選ぶ・2段の道具
  function 選んだ() { return Object.keys(選).map(function (k) { return 選[k]; }); }
  function 選びを塗る() { if (盤) [].forEach.call(盤.querySelectorAll('.tn-札'), function (b) { if (選[b.__品.鍵]) b.setAttribute('aria-pressed', 'true'); else if (選んだ().length) b.setAttribute('aria-pressed', 'false'); else b.removeAttribute('aria-pressed'); }); }
  function 外す() { 声を閉じる(); 選 = {}; 選びを塗る(); 塗り直す(); }
  function 塗り直す() { 借.塗り直す(); }
  function 済(字) { 選 = {}; 選びを塗る(); 塗り直す(); 道具.知らせ.出す(字); }
  function 捨てる() { var a = 選んだ(), 守 = a.filter(蔵か), 捨 = a.filter(function (x) { return !蔵か(x); }); if (!捨.length) { 道具.知らせ.出す('アーカイブの物は消えないよ。消す時は、先に 🗃 から出してね'); return; } 選 = {}; 印を付ける('捨', 捨.map(function (x) { return x.鍵; }), true); 済(捨.length + 'つを ゴミ箱へ入れたよ。' + 捨日 + '日のあいだ、↩ か ゴミ箱から戻せるよ' + (守.length ? '（アーカイブの ' + 守.length + 'つは そのまま）' : '')); }
  function 塗り() {
    var a = 選んだ(), 鍵々 = a.map(function (x) { return x.鍵; });
    if (a.length) {
      var 星 = a.every(function (x) { return 印.星[x.鍵]; }), 蔵中 = a.every(function (x) { return 印.蔵[x.鍵]; }), 捨中 = しぼ === 'ゴミ箱';
      var 並 = 捨中 ? [{ 絵: '↩', 字: '戻す', 主: true, 押す: function () { 選 = {}; 印を付ける('捨', 鍵々, false); 済(鍵々.length + 'つを 棚に戻したよ'); } }] : [借.出す && { 絵: '📤', 字: '出す', 主: true, 押す: function () { 借.出す(a); } }, a.length === 1 && { 絵: '📂', 字: '開く', 押す: function () { var x = a[0]; 外す(); 開ける(x); } }, { 絵: '⭐', 字: 'いつも使う', 印: 星, 押す: function () { 選 = {}; 印を付ける('星', 鍵々, !星); 済(星 ? '★ を外したよ' : '★ を付けたよ。「★」の札で これだけ見られるよ'); } }, { 絵: '🗃', 字: 蔵中 ? '棚へ戻す' : 'アーカイブへ', 押す: function () { 選 = {}; 印を付ける('蔵', 鍵々, !蔵中); 済(蔵中 ? '棚へ戻したよ' : 'アーカイブにしまったよ。ここの物は消えないよ'); } }];
      並.push({ 絵: '☑', 字: 'ぜんぶ選ぶ', 押す: function () { 今の列.forEach(function (x) { 選[x.鍵] = x; }); 足す(今の列.length); 選びを塗る(); 塗り直す(); } });
      return { 鍵: '選/' + しぼ, 名: a.length === 1 ? a[0].名 : a.length + 'つ', 並び: 並, 消す: 捨中 ? null : { 題: 'ゴミ箱へ（' + 捨日 + '日は戻せる）', 押す: 捨てる } };
    }
    var 声列 = 声.道具の列(); if (声列) return 声列;
    return { 鍵: '棚', 印を見せる: true, 並び: [{ 絵: '＋', 字: '新しく', 押す: function () { 借.行く('組/新しく'); } }, { 絵: '🧹', 字: '片づけ', 題: 'まとめて片づけ（★ の無い物を アーカイブへ）', 押す: 片づけを開く }].concat(種中 ? [{ 絵: '‹', 字: 'フォルダへ', 題: 'アーカイブのフォルダへ戻る', 押す: function () { 種を開く(''); } }] : []).concat(しぼり々.map(function (y) { return { 絵: y[0] === '★' ? '' : y[1], 字: y[0], 題: y[0] === '★' ? '★ いつも使う' : y[0], 印: しぼ === y[0], 押す: function () { しぼへ(y[0]); } }; })).concat(奥.map(function (y) { return { 絵: y[0], 字: y[1], 題: y[2], 押す: y[3] }; })) };
  }
  // 奥 = 棚に並べない物への入口。巻かなくても届くよう、しぼる札の うしろに置く
  var 奥 = [['📚', '深い棚', '書庫の深い棚（資料と、ほかの物も）', function () { if (書()) 書().棚を開く(null); else 借.窓('知識の書庫'); }], ['🔎', 'さがす', '書庫をさがす', function () { if (書() && 書().さがす) 書().さがす(); else 借.窓('知識の書庫'); }], ['📦', '届いた物', '届いた物（できたもの）', function () { 借.窓('できたもの'); }], ['🔄', '新しくする', '棚を新しくする', function () { 集める(true); 借.読み直す(); }]];
  function しぼへ(k) { if (!しぼり々.some(function (y) { return y[0] === k; })) return; 声を閉じる(); しぼ = k; 種中 = ''; 選 = {}; 蔵.書く('棚のしぼり', k); 出した数 = 0; 前の形 = ''; 出し直す(true); var 家 = 台 && 台.closest('.sg-家'); if (家) 家.scrollTop = 0; }

  // ---------- 📤 出し入れの板（塊/出し入れ.js）へ渡す中身。元の置き場は読むだけ
  function 塊へ(u) { if (!u) throw { わけ: '中身が読めなかったよ' }; if (typeof u !== 'string') return Promise.resolve(u); var b = window.字の絵を物に(u); return b ? Promise.resolve(b) : fetch(u).then(function (r) { if (!r.ok) throw { わけ: '中身が読めなかったよ' }; return r.blob(); }); }
  function 出せる(x) { return /^(帳|門|漫画)$/.test(x.元) || x.元 === '紙' && !!借.紙.全文 || x.元 === '箱' && !!x.形 || !!x.チラ; }
  function 物に(x) {
    var b = 書(), 名 = function (c) { return new File([c], x.本名, { type: c.type || (x.形 === '動画' ? 'video/mp4' : 'audio/mpeg') }); };
    function 出(文, 絵, 品) { return { 題: x.名, 文: 文 || '', 絵: 絵 || [], 品: 品 || [], 鍵: x.鍵, 種: x.種 }; }
    return Promise.resolve().then(function () {
      if (!出せる(x)) throw { わけ: 'ここからは出せないよ。開いて使ってね' };
      if (x.元 === '紙') return 出(借.紙.全文(x.id));
      if (x.元 === '漫画') return 漫口().棚の絵(x.id).then(function (a) { if (!a.length) throw { わけ: 'まだ絵が無いよ' }; return Promise.all(a.map(塊へ)); }).then(function (a) { return 出('', a); });
      if (x.チラ) return b.チラの文(x.チラ).then(function (t) { return 借.チラの絵たち(t, b.チラの貼り絵); }).then(function (a) { return 出('', a); });
      if (x.元 === '箱' && x.形 !== '絵') return Promise.resolve(x.形 === '動画' ? b.動画(x.段, x.本名) : b.音(x.段, x.本名)).then(塊へ).then(function (c) { return 出('', [], [名(c)]); });
      return Promise.resolve(x.元 === '箱' ? b.絵(x.段, x.本名) : 大の絵(x)).then(塊へ).then(function (c) { return 出('', [c]); });
    });
  }
  function 小さく(箱, x) { if (x.見) { x.見(箱); 縮める(箱); return; } if (!x.絵道) return; Promise.resolve().then(x.絵道).then(function (u) { if (!u) return; var im = new Image(); im.alt = ''; im.onload = function () { 箱.textContent = ''; 箱.appendChild(im); }; im.src = u; }, function () { }); }

  return window.__棚 = { // __棚 = 試しと、前と後の数を数える時の口（画面からは使わない）
    選べる: 選べる, 片づく: 片づく, 捨てた: 捨てた, 蔵か: 蔵か, 出せる: 出せる, 物に: 物に, 小さく: 小さく,
    声: 声, 声を閉じる: 声を閉じる, 描く: 描く, 塗り: 塗り, 外す: 外す, 選んだ: 選んだ, 数え: 数え, みな: みな, しぼへ: しぼへ, 集める: 集める, 今のしぼり: function () { return しぼ; }, 印を付ける: function (種, 鍵々, 付) { 印を付ける(種, 鍵々, 付); }, 印: function () { return 印; },
    見えた: function () { if (Date.now() - 集めた > 6e4) 集める('静か'); else 出し直す(); }, 戻せる: function () { return [歩み.今 > 0, 歩み.今 < 歩み.列.length]; }, 歩く: 歩く
  };
};
