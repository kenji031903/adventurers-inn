// 「動画」の画面の中身（版6: 道具は宿の欄のすぐ上の2段・1文でいくつ頼んでも1回で入る・曲は札から札まで・切った所をつなぐ・閉じても続きから。版5: 入れた字を「〇〇に変えて」で直せる。版4: 選び直しは 名前でなく中身で見分ける・ちがう動画にも置きかえられる・動画を開いて見ている間は 宿を読み直させない）2026-12-28。塊/動画.js が、部屋を初めて開いた時に読む
//  ・上から: 見る所 → 動画のカードの列（長押しでつかんで入れかえ・隣に重ねると つながる）と 曲の帯 → 字・声の帯 → 道具の2段（塊/道具の2段.js。選んだ物で変わる）
//  ・切る・つなぐ・書き出すのは 塊/動画の芯.js。ここは画面と、1本の入力欄（道具.画面.名のる）で できる事だけ
//  ・編集の途中（紙と歩み）は この端末にしまう。動画・音楽・声の中身も 端末の中（塊/動画の置き場.js）に残す。残せなかった時だけ 選び直してもらう。どれも端末の外へ出さない
//  ・入れる字は 機械（先に）で受ける。ひなた（読み分け）には渡さない（外へ が false を返す）
// 1本の入力欄で 打つだけでできる事の言葉。配列 = 言葉だけ ／ { 言葉, 値 } = 候補つき（試し/打ち分けの試し.js が見る）
window.動画の言葉 = (function () {
  function 秒の(尾, 他) { var o = {}; [1, 2, 3, 5, 10].forEach(function (n) { o[n + '秒' + 尾[0]] = 尾.map(function (b) { return n + '秒' + b; }).concat(尾.map(function (b) { return 'あと' + n + '秒' + b; }), 尾.map(function (b) { return n + '秒だけ' + b; })); }); Object.keys(他 || {}).forEach(function (k) { o[k] = 他[k]; }); return o; }
  return {
    短く: { 言葉: ['短く', '短くして', 'もう少し短く', 'もう少し短くして', 'ちょっと短く', 'ちょっと短くして', 'もっと短く', 'もっと短くして', '動画を短く', '動画を短くして', 'この動画を短くして', '縮めて', '少し縮めて'], 値: 秒の(['短く', '短くして', '縮めて', 'けずって', '削って'], { 半分に: ['半分', '半分の長さ', '長さを半分に', '長さを半分にして', '半分に縮めて'] }) },
    長く: { 言葉: ['長く', '長くして', 'もう少し長く', 'もう少し長くして', 'ちょっと長く', 'ちょっと長くして', 'もっと長く', 'もっと長くして', '動画を長く', '動画を長くして', 'この動画を長くして', '伸ばして', '少し伸ばして'], 値: 秒の(['長く', '長くして', '伸ばして', 'のばして']) },
    前へ: ['前へ', '前に', '前へ動かして', '前に動かして', '前に出して', '1つ前へ', '1つ前に', 'ひとつ前へ', 'ひとつ前に', '左へ', '左へ動かして', '順番を前にして', '前に移して', '前に移動して'],
    後ろへ: ['後ろへ', '後ろに', '後ろへ動かして', '後ろに動かして', '後ろに回して', '1つ後ろへ', '1つ後ろに', 'ひとつ後ろへ', 'ひとつ後ろに', '右へ', '右へ動かして', '順番を後ろにして', '後ろに移して', '後ろに移動して'],
    字を入れる: ['字を入れる', '字を入れて', '文字を入れて', '字幕を入れて', 'テロップを入れて', 'ここに字を入れて', '字を足して', '文字を足して', 'タイトルを入れて'],
    字を大きく: ['字を大きく', '字を大きくして', '文字を大きく', '文字を大きくして', 'テロップを大きくして', '字幕を大きくして', '字をもっと大きくして', '字をもう少し大きくして'],
    字を小さく: ['字を小さく', '字を小さくして', '文字を小さく', '文字を小さくして', 'テロップを小さくして', '字幕を小さくして', '字をもう少し小さくして'],
    音楽を小さく: ['音楽を小さく', '音楽を小さくして', '曲を小さく', '曲を小さくして', 'BGMを小さく', 'BGMを小さくして', 'BGMを下げて', '音楽を下げて', '曲を下げて', '音楽をもう少し小さくして', 'BGMの音量を下げて', '音楽の音を小さくして'],
    音楽を大きく: ['音楽を大きく', '音楽を大きくして', '曲を大きく', '曲を大きくして', 'BGMを大きく', 'BGMを大きくして', 'BGMを上げて', '音楽を上げて', '曲を上げて', '音楽をもう少し大きくして', 'BGMの音量を上げて', '音楽の音を大きくして'],
    速く: ['速く', '速くして', 'もっと速く', 'もっと速くして', '早送り', '早送りにして', '倍速', '倍速にして', 'スピードを上げて', '早くして'],
    ゆっくり: ['ゆっくり', 'ゆっくりにして', 'もっとゆっくり', 'もっとゆっくりにして', 'スロー', 'スローにして', 'スローモーションにして', 'スピードを下げて', '遅くして'],
    ここで切る: ['ここで切る', 'ここで切って', 'ここで分けて', 'ここで2つに分けて', '今の所で切って'],
    元に戻す: ['元に戻す', '元に戻して', '1つ戻して', '戻して', 'やっぱりやめて', '取り消して', '今のなし', 'さっきのを取り消して'],
    やり直す: ['やり直す', '進める', '進めて', '1つ進めて', '戻したのをやめて', '戻すのを取り消して', 'もう1回して'],
    見る: ['見る', '見せて', '再生', '再生して', '流して', '動かして'],
    止める: ['止める', '止めて', 'ストップ', '一時停止', '一時停止して']
  };
})();
// 入れた字を 別の字に直す頼み（12-29）。文だけで決める（ひなたへは渡さない）。字々 = いま入っている字の文
//  → { 新, 前 } 直す ｜ { 待つ } 何に直すかは次の1文 ｜ { 迷い: 新 } 字を直すのか 見た目の事か 決められない（2つのボタンで聞く） ｜ null
window.動画の字の直し = (function () {
  var 名 = '(?:字幕|文字|字|テロップ|タイトル)', 強 = '(?:書き直し|書き直す|書き換え|書きかえ|差し替え|差しかえ|入れ替え|修正|変更|直し|直す|なおし|変え|かえ|換え)', 弱 = 'し',
    尾 = '(?:し)?(?:て|とい|おい|ね|よ|る|たい|ほしい|欲しい|ください|下さい|くれる|くれない|くんない|もらえる|みて|な|お願い|します|です|う)*[。、!！?？♪ー〜~\\s]*$',
    前の語 = '(?:さっきの?|今の|いまの|ここの|この|その|前の|選んだ|入れた|やっぱり?|上の|下の|[、,\\s])*', 他 = /音楽|曲|BGM|動画の|声|の(?:色|場所|大きさ|位置|フォント|長さ|時間|タイミング)/i,
    見た目 = /大き|小さ|太|細|目立|見やす|読みやす|フォント|書体|寄せ|色$|長め|短め|長く|短く|早く|遅く|^(?:もっと|もう少し|ちょっと)?(?:赤|青|黄|白|黒|緑|水|ピンク|紫|オレンジ|金|銀|茶|上|下|中|真ん中|まん中|右|左|横|縦|別の|違う|ちがう)(?:い|く|っぽい|め|色)*(?:の?(?:字|文字|やつ|の|所|ところ|方|ほう))?$/;
  function 見る(文, 字々) {
    var s = String(文 || '').trim(), m, q = [], 式 = /[「『"“”]([^「」『』"“”]+)[」』"“”]/g, 末 = 0, 始め = -1; if (!s || s.length > 300) return null;
    while ((m = 式.exec(s))) { q.push(m[1].trim()); if (始め < 0) 始め = m.index; 末 = 式.lastIndex; }
    if (q.length) {
      if (!new RegExp('^\\s*(?:(?:って|という)(?:字|文字)?)?(?:に|へ|って|と)?\\s*(?:' + 強 + '|(?:に)?' + 弱 + ')' + 尾).test(s.slice(末)) || !/^\s*(?:に|へ|って|と)/.test(s.slice(末)) && !new RegExp('^\\s*' + 強).test(s.slice(末))) return null;
      var 頭 = s.slice(0, 始め); if (他.test(頭)) return null;
      if (q.length === 1 && 頭 && !new RegExp(名).test(頭) && !/^(?:これ|それ|ここ|さっき|前の|やっぱり?|じゃあ)[^「」]{0,6}$/.test(頭.trim())) { var 元 = 字々.filter(function (t) { return 頭.indexOf(t) >= 0; })[0]; return 元 ? { 新: q[0], 前: 元 } : null; }
      return { 新: q[q.length - 1], 前: q.length > 1 ? q[0] : '' };
    }
    // 今ある字を そのまま言う形:「おはよう を こんにちは に変えて」
    var 知 = 字々.slice().sort(function (a, b) { return b.length - a.length; }).filter(function (t) { return t && s.indexOf(t) === 0; })[0];
    if (知) { m = new RegExp('^(?:って|という|と)?(?:書いてある|なってる|なっている|いう)?(?:の|字|文字)?(?:を|は|から|じゃなくて|、)+\\s*(.+?)(?:に|へ|って)' + 強 + 尾).exec(s.slice(知.length)); if (m) return { 新: m[1].trim(), 前: 知 }; }
    if (new RegExp('^' + 前の語 + 名 + '(?:の中身|の文言|の内容)?(?:を|、|も)?\\s*' + 強 + 尾).test(s)) return /[?？]\s*$/.test(s) && !/くれ|もらえ/.test(s) ? null : { 待つ: true };
    m = new RegExp('^' + 前の語 + 名 + '(?:の中身|の文言|の内容)?(?:を|は|、|,|\\s)+(.+?)(?:に|へ|って)(' + 強 + '|' + 弱 + ')' + 尾).exec(s); if (!m) return null;
    var 新 = m[1].trim(), 前 = 字々.filter(function (t) { return t && 新.indexOf(t) === 0 && /^(?:を|から|じゃなくて)/.test(新.slice(t.length)); })[0]; if (前) 新 = 新.slice(前.length).replace(/^(?:を|から|じゃなくて)\s*/, '');
    if (!新) return null; if (見た目.test(新)) return m[2] === 'し' ? null : { 迷い: 新 }; return m[2] === 'し' && !前 ? { 迷い: 新 } : { 新: 新, 前: 前 || '' };
  }
  return 見る;
})();
window.動画の中 = function (道具, 親) {
  'use strict';
  var 芯 = window.動画の芯, 部 = 道具.部品, し = 道具.しまう, 速さ々 = [0.25, 0.5, 1, 1.5, 2, 4];
  function 要(t, c, 親, 字) { var e = document.createElement(t); if (c) e.className = c; if (字 != null) e.textContent = 字; if (親) 親.appendChild(e); if (t === 'button') e.type = 'button'; return e; }
  function はさむ(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function 丸(n) { return Math.round(n * 100) / 100; }
  function 秒字(n) { return (Math.round(n * 10) / 10).toFixed(1) + '秒'; }
  function 分秒(n) { n = Math.max(0, n); return Math.floor(n / 60) + ':' + ('0' + Math.floor(n % 60)).slice(-2); }
  if (!document.getElementById('dg-形')) {
    var st = document.createElement('style'); st.id = 'dg-形';
    st.textContent = '.dg{display:flex;flex-direction:column;flex:1 1 0;min-height:0;gap:8px;padding:8px 10px;box-sizing:border-box;width:100%;max-width:900px;margin:0 auto;overflow-y:auto}.dg-曲札{position:absolute;z-index:2;left:8px;top:8px;max-width:calc(100% - 16px);box-sizing:border-box;padding:3px 10px;border-radius:14px;background:rgba(0,0,0,.6);color:#fff;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;pointer-events:none}.dg-全{margin:0;font-size:13px;color:var(--薄い文字);text-align:center}.dg [hidden]{display:none!important}.dg>*{flex:none}' +
      '.dg-見{display:flex;justify-content:center;align-items:center;background:#000;border-radius:var(--角);overflow:hidden;height:36vh;min-height:150px;position:relative}.dg-見 canvas{position:relative;z-index:1;display:block;max-width:100%;max-height:100%;object-fit:contain}@media(min-height:800px){.dg-見{position:sticky;top:0;z-index:3;flex:none}}' +
      '.dg-見 video{position:absolute;pointer-events:none;visibility:hidden}.dg-見 video[data-見せる]{visibility:visible}' +
      '.dg-札{z-index:2;position:absolute;left:8px;right:8px;bottom:8px;padding:6px 10px;border-radius:var(--角);background:var(--面);color:var(--文字);font-size:14px;text-align:center}' +
      '.dg-段{display:flex;align-items:center;gap:6px}.dg-段 .dg-時{flex:1;font-size:14px;color:var(--薄い文字);font-variant-numeric:tabular-nums;text-align:center}.dg button{min-height:44px;font:inherit;font-size:15px}' +
      '.dg-ボ{min-width:48px;padding:0 12px;border:1px solid var(--枠);border-radius:var(--角);background:var(--面);color:var(--文字);white-space:nowrap}.dg-ボ:disabled{opacity:.45}.dg .dg-ボ.dg-積{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:2px 4px;font-size:12px;line-height:1.15}.dg-積 span{font-size:17px;line-height:1}.dg-ボ.dg-主{background:var(--差し色);color:var(--差し色の上の字)}' +
      '.dg input[type=range]{width:100%;height:32px;margin:0;touch-action:none;accent-color:var(--差し色)}' +
      '.dg-列{position:relative;display:grid;grid-auto-flow:column;grid-auto-columns:92px;grid-template-rows:78px auto;justify-content:start;gap:6px 8px;overflow-x:auto;overflow-y:hidden;padding:4px 2px 6px;user-select:none;-webkit-user-select:none}.dg-枚{position:relative;grid-row:1;width:92px;height:78px;padding:0;border:2px solid var(--枠);border-radius:var(--角);overflow:hidden;background:var(--面);color:var(--文字);-webkit-touch-callout:none}' +
      '.dg-枚 img{display:block;width:100%;height:100%;object-fit:cover;pointer-events:none}.dg-枚[data-選]{border-color:#e0457b;box-shadow:0 0 0 1px #e0457b}.dg-枚[data-持]{z-index:3;opacity:.9;box-shadow:0 4px 12px rgba(0,0,0,.4)}' +
      '.dg-枚 span{position:absolute;left:4px;bottom:4px;padding:1px 6px;border-radius:8px;background:rgba(0,0,0,.65);color:#fff;font-size:12px}.dg-枚 span+span{left:4px;bottom:auto;top:4px}.dg-枚[data-無]{border-style:dashed;font-size:12px;padding:20px 4px 18px}.dg-枚[data-重]{border-color:#1f8a5b;box-shadow:0 0 0 3px #1f8a5b}.dg-枚.dg-足{width:64px;border-style:dashed;font-size:14px}' +
      '.dg .dg-曲{grid-row:2;height:44px;min-width:0;padding:0 10px;border:2px solid transparent;border-radius:var(--角);background:#cfe9d6;color:#12402a;font-size:13px;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.dg .dg-曲[data-今]{background:#a9d89a}.dg .dg-曲[data-選]{border-color:#e0457b}.dg .dg-繋{grid-row:1;justify-self:center;align-self:center;z-index:2;width:44px;height:44px;padding:0;border:0;background:none;display:flex;align-items:center;justify-content:center}.dg-繋 span{display:flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:14px;border:1px solid var(--枠);background:var(--面);font-size:14px}.dg-列:has([data-持]) .dg-繋{visibility:hidden}' +
      '.dg-帯々{position:relative;display:flex;flex-direction:column;gap:6px;flex:1 0 auto!important;min-height:0}.dg-帯{position:relative;height:44px;border-radius:var(--角);background:color-mix(in srgb,var(--枠) 35%,transparent)}' +
      '.dg .dg-棒{position:absolute;top:0;height:44px;min-width:44px;padding:0 10px;border:2px solid var(--枠);border-radius:var(--角);background:var(--面);color:var(--文字);font-size:13px;text-align:left;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;touch-action:pan-y;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}.dg .dg-棒[data-選]{border-color:var(--差し色);box-shadow:0 0 0 1px var(--差し色);padding:0 20px}' +
      '.dg-端{position:absolute;top:0;bottom:0;width:16px;background:var(--差し色);opacity:.75;touch-action:none;cursor:ew-resize}.dg-端[data-右]{right:0}.dg-端:not([data-右]){left:0}.dg-針{position:absolute;top:0;bottom:0;width:2px;background:var(--差し色);pointer-events:none;z-index:2}' +
      '.dg-面{border:1px solid var(--枠);border-radius:var(--角);background:var(--面);padding:8px 10px;display:flex;flex-direction:column;gap:4px;font-size:14px}.dg-面 .dg-段 input{flex:1}.dg-空{text-align:center;padding:28px 10px}.dg-空 p{margin:0 0 12px}.dg-だめ{font-size:14px;margin:0;white-space:pre-line}' +
      '.dg-書{display:flex;flex-direction:column;gap:10px;align-items:stretch;padding:12px 0}.dg-書 video{max-width:100%;max-height:46vh;margin:0 auto;border-radius:var(--角);background:#000}.dg-書 progress{width:100%;height:16px}';
    document.head.appendChild(st);
  }

  // ================ 覚え（紙 = 編集の途中。素々 = 選んだファイルの名札。素材 = ファイルそのもの。しまえるのは 紙と名札だけ） ================
  var 覚 = し.読む('途中', null), 紙 = 覚 && 覚.紙 && Array.isArray(覚.紙.本) ? 覚.紙 : 芯.新しい紙(), 素々 = 覚 && 覚.素々 || {}, 素材 = {}, 住所 = {}, 選 = '', 秒 = 0, 過去 = 歩みを(覚 && 覚.過去), 先々 = 歩みを(覚 && 覚.先々);
  if (覚 && 覚.選 && 芯.探す(紙, 覚.選)) 選 = 覚.選;
  function 歩みを(x) { return Array.isArray(x) ? x.filter(function (p) { return p && p.紙 && Array.isArray(p.紙.本) && Array.isArray(p.紙.字) && Array.isArray(p.紙.音楽); }) : []; }
  var 待字 = null, 合わず = [], 長さ中 = false, 見えて = false, 書中 = null, 録中 = null, 読み = '';
  var 二 = null, 面 = '', だけ予 = false, 曲表, 曲時 = [], 倉 = window.動画の置き場, 戻し中 = false, 戻し約 = Promise.resolve(); // 二 = 道具の2段 ／ 面 = 上の段で開いている物 ／ だけ予 = 次に入れる曲を この札だけにする
  function 使う素() { var 使 = {}; [紙].concat(過去.concat(先々).map(function (p) { return p.紙; })).forEach(function (k) { k.本.concat(k.音楽).forEach(function (x) { if (素々[x.素]) 使[x.素] = 素々[x.素]; }); }); return 使; }
  function しまう() { // 紙と 前後20歩。大きくなりすぎたら 古い歩みから落とす
    var 前 = 過去.slice(-20), 後 = 先々.slice(-20), 使 = 使う素(); while ((前.length || 後.length) && JSON.stringify([前, 後]).length > 200000) { if (前.length) 前.shift(); else 後.shift(); }
    し.書く('途中', { 紙: 紙, 素々: 使, 選: 選, 過去: 前, 先々: 後 });
  }
  // 素材を 端末の中に残す（閉じても選び直さなくてよいように）。残せない時は わけを言う
  function 端末へ(名) {
    var f = 素材[名], m = 素々[名]; if (!倉 || !f || !m || m.鍵) return; m.型 = f.type || ''; 戻し約.then(function () { return 倉.残す(f); }).then(function (r) { if (r && r.鍵) { if (素々[名]) 素々[名].鍵 = r.鍵; しまう(); } else if (r && r.わけ) 言う((だめ字.textContent ? だめ字.textContent + '\n' : '') + r.わけ); });
  }
  function 素材を戻す() { // 開き直した時: 残してある物を つなぎ直す → どこからも指されていない物だけ 片づける
    var 名々 = Object.keys(使う素()).filter(function (k) { return 素々[k].鍵; }), 鍵々 = 名々.map(function (k) { return 素々[k].鍵; }); if (!倉) return Promise.resolve(); 戻し中 = 名々.length > 0;
    return Promise.all(名々.map(function (k) { return 倉.読む(素々[k].鍵).then(function (b) { if (b && b.size && !素材[k]) 素材[k] = new File([b], 素々[k].名 || k, { type: 素々[k].型 || b.type }); else if (!b) delete 素々[k].鍵; }); })).catch(function () { }).then(function () { 戻し中 = false; 塗る(); 描く(); return 覚 && 倉.片づける(鍵々); }).catch(function () { 戻し中 = false; });
  }
  function 素長(名) { return (素々[名] || {}).長さ || 0; }
  function 曲の並び(k) { return 芯.曲の時(k || 紙, function (名) { return 素長(名) || Infinity; }); }
  function 札の曲か(o) { return !!o && !o.声 && o.本 != null; }
  function 曲名(o) { return String((素々[o.素] || {}).名 || '音楽').replace(/\.[^.]+$/, ''); }
  function 全() { return 芯.長さ(紙); }
  function 有(名) { return !!素材[名]; }
  function 無い本() { return 紙.本.filter(function (h) { return !有(h.素); }); }
  function 無い音() { return 紙.音楽.filter(function (o) { return !有(o.素); }); }
  function 今の枠() { var 列 = 芯.並び(紙); return 列.filter(function (p) { return 秒 < p.終 - 1e-6; })[0] || 列[列.length - 1] || null; }
  function 枠(id) { return 芯.並び(紙).filter(function (p) { return p.id === id; })[0] || null; }
  function 選んだ() { return 選 ? 芯.探す(紙, 選) : null; }
  function 的の本() { var q = 選んだ(); if (q && q.種 === '本') return q; var p = 今の枠(); return p ? 芯.探す(紙, p.id) : null; }
  function 音の時(o) { var 始 = o.始 || 0, 終 = Math.min(全(), o.終 == null ? Infinity : o.終), m = 素々[o.素]; if (!o.くり返す && m) 終 = Math.min(終, 始 + Math.max(0, m.長さ - (o.頭 || 0))); return { 始: 始, 終: Math.max(始, 終) }; }
  function 的の字() { var q = 選んだ(); if (q && q.種 === '字') return q; var いま = 紙.字.filter(function (j) { var t = 芯.字の時(紙, j); return 秒 >= t.始 - 0.01 && 秒 < t.終; }), j = いま[いま.length - 1] || 紙.字[紙.字.length - 1]; return j ? 芯.探す(紙, j.id) : null; }
  function 的の曲() { var q = 選んだ(); if (q && q.種 === '音楽') return q; var p = 的の本(), o = p && 芯.札ごとの曲(紙)[p.番] || 紙.音楽.filter(function (x) { return !x.声; })[0]; return o ? 芯.探す(紙, o.id) : null; }
  // 紙を替えるのは ここ1か所。前の紙を積むので、どれも「元に戻す」1回で戻る
  function 置く(新, 新選, 戻しか) {
    止める(); 言う(''); if (!戻しか) { 過去.push({ 紙: 紙, 選: 選 }); if (過去.length > 60) 過去.shift(); 先々 = []; }
    紙 = 新; if (新選 !== undefined) 選 = 新選; if (選 && !芯.探す(紙, 選)) 選 = ''; 秒 = はさむ(秒, 0, Math.max(0, 全())); if (見番) { 見番.閉じる(); 見番 = null; } しまう(); 塗る(); 描く();
  }
  function 戻す1つ() { var p = 過去.pop(); if (!p) return false; 先々.push({ 紙: 紙, 選: 選 }); 置く(p.紙, p.選, true); return true; }
  function 進む1つ() { var p = 先々.pop(); if (!p) return false; 過去.push({ 紙: 紙, 選: 選 }); 置く(p.紙, p.選, true); return true; }

  // 本を変える: 始・終・速さが変わっても、その動画に付いた字は 同じ場面に付いたまま
  function 本を変える(元, id, 変え) {
    var a = 芯.探す(元, id).物, k = 芯.替える(元, id, 変え), b = 芯.探す(k, id).物, 新長 = (b.終 - b.始) / b.速さ;
    function 移す(t) { return (a.始 + t * a.速さ - b.始) / b.速さ; }
    k.字.forEach(function (j) { if (j.本 !== id) return; var 始 = 移す(j.始 || 0), 終 = j.終 == null ? 新長 : 移す(j.終); 始 = 丸(はさむ(始, 0, Math.max(0, 新長 - 0.3))); j.始 = 始; j.終 = 丸(Math.max(終, 始 + 0.3)); });
    return k;
  }
  // 字の時を決める: 1つの動画におさまる時は その動画に付ける（並べかえても付いていく）。またぐ時は 全体の秒で持つ
  function 字の所(元, id, 始, 終) {
    var T = 芯.長さ(元), 列 = 芯.並び(元); 始 = はさむ(始, 0, Math.max(0, T - 0.3)); 終 = はさむ(終, 始 + 0.3, Math.max(T, 始 + 0.3)); var p = 列.filter(function (q) { return 始 >= q.始 - 0.01 && 始 < q.終 - 0.01; })[0];
    return p && 終 <= p.終 + 0.02 ? 芯.替える(元, id, { 本: p.id, 始: 丸(Math.max(0, 始 - p.始)), 終: 丸(終 - p.始) }) : 芯.替える(元, id, { 本: null, 始: 丸(始), 終: 丸(終) });
  }

  // ================ 画面の台 ================
  var 台 = 要('div', 'dg', 親);
  var 見所 = 要('div', 'dg-見', 台), 布 = 要('canvas', '', 見所), 見札 = 要('div', 'dg-札', 見所); 見札.hidden = true; var 曲札 = 要('div', 'dg-曲札', 見所); 曲札.hidden = true; 布.setAttribute('role', 'img'); 布.setAttribute('aria-label', '出来上がりの絵');
  var 針道 = 要('input', '', 台); 針道.type = 'range'; 針道.min = 0; 針道.step = 0.01; 針道.setAttribute('aria-label', '見ている所'); 針道.setAttribute('data-払いなし', '');
  var 段 = 要('div', 'dg-段', 台), 流ボ = 要('button', 'dg-ボ', 段, '▶'), 時 = 要('div', 'dg-時', 段), 書ボ = 要('button', 'dg-ボ dg-主', 段, '書き出す');
  var だめ字 = 要('p', 'dg-だめ', 台); だめ字.setAttribute('role', 'status'); だめ字.hidden = true;
  var 空所 = 要('div', 'dg-空', 台), 列 = 要('div', 'dg-列', 台); 列.setAttribute('data-眺める', ''); 列.setAttribute('data-払いなし', ''); 列.setAttribute('role', 'group'); 列.setAttribute('aria-label', '動画の並び');
  var 全字 = 要('p', 'dg-全', 台), 待所 = 要('div', 'dg-面', 台), 長所 = 要('div', 'dg-面', 台); 待所.hidden = 長所.hidden = true; 台.insertBefore(待所, 列);
  var 帯々 = 要('div', 'dg-帯々', 台), 書所 = 要('div', 'dg-書', 台); 帯々.setAttribute('data-払いなし', ''); 書所.hidden = true;
  要('p', '', 空所, '動画をえらぶと始まるよ。動画は この端末の外に出ないから安心してね'); var 始ボ = 要('button', 'dg-ボ dg-主', 空所, '🎬 動画をえらぶ'); 始ボ.onclick = function () { えらぶ('動画'); };
  流ボ.onclick = function () { if (流) 止める(); else 見始める(); }; 流ボ.setAttribute('aria-label', '見る'); 書ボ.onclick = function () { 書き出す(); };
  針道.oninput = function () { 止める(); 秒 = +針道.value; 時を塗る(); 描く(); };
  見所.onclick = function () { if (選 || 長さ中 || 面) 選びをやめる(); };
  function 言う(字) { だめ字.textContent = 字 || ''; だめ字.hidden = !字; }

  // ================ 見る（止まっている時は 芯の1枚。流す時は 動画の台2つを 交代で） ================
  var 見番 = null, 流 = null, 台車 = [], 音々 = {};
  function 描く(別の紙, 別の秒) {
    if (!見えて || 流 || 書中) return; var p = 別の紙 || 紙; if (!p.本.length || p.本.some(function (h) { return !有(h.素); })) { 布.hidden = !p.本.length ? true : 布.hidden; if (p.本.length) 見札を(戻し中 ? '残しておいた動画を出しているよ…' : 無い字()); return; }
    if (別の紙) { if (見番 && 見番.紙 !== 別の紙) { 見番.閉じる(); 見番 = null; } } if (!見番 || 見番.紙 !== p) { if (見番) 見番.閉じる(); 見番 = 芯.見る(p, 素材); 見番.紙 = p; }
    var 私 = 見番; 布.hidden = false; 見札を(''); 私.描く(布, 別の秒 == null ? 秒 : 別の秒).catch(function (e) { if (私 === 見番) 見札を(e && e.わけ || 'この所の絵が読めなかったよ'); });
  }
  function 見札を(字) { 見札.textContent = 字; 見札.hidden = !字; }
  function 無い字() { return '続きは残ってるから、同じ動画をもう一回えらんでね'; }
  function 住(名) { return 住所[名] || (住所[名] = URL.createObjectURL(素材[名])); }
  function 台へ(v, h, 頭) {
    var u = 住(h.素); if (v.__名 !== h.素) { v.__名 = h.素; v.src = u; } v.playbackRate = v.defaultPlaybackRate = h.速さ || 1; v.preservesPitch = false; v.volume = Math.min(1, h.音); v.__許 = 流.許; v.muted = 流.静か || !(h.音 > 0); if (Math.abs(v.currentTime - 頭) > 0.02 || !v.readyState) v.currentTime = 頭;
  }
  function 新しい台() { var v = document.createElement('video'); v.playsInline = true; v.preload = 'auto'; v.setAttribute('aria-hidden', 'true'); 見所.insertBefore(v, 布); return v; }
  function 次を用意() { var n = 流 && 流.並[流.番 + 1], 今 = 流 && 流.並[流.番]; if (!n || 続きか(今, n)) return; 台へ(台車[1 - 流.台], n.本, n.本.始); }
  function 続きか(a, b) { return a.本.素 === b.本.素 && Math.abs(b.本.始 - a.本.終) < 0.03; }
  function 始動(v) { var 私 = 流, r = v.play(); if (r && r.catch) r.catch(function () { if (流 === 私 && 台車[流.台] === v && v.paused) { 止める(); 言う('流せなかったよ。もう一度 ▶ を押してみてね'); } }); }
  function 見始める() {
    if (流 || !紙.本.length) return; if (戻し中) return 言う('残しておいた動画を出しているよ。少し待ってね'); if (無い本().length) return えらび直す(); 言う('');
    道具.元栓.聞いてから(function (許) { 流す(!!許, false); });
  }
  function 流す(許, 静か) {
    止める(); var T = 全(); if (!(T > 0)) return; if (秒 >= T - 0.05) 秒 = 0; while (台車.length < 2) 台車.push(新しい台());
    var 並 = 芯.並び(紙), p = 今の枠(); 流 = { 許: 許, 静か: 静か, 並: 並, 番: p.番, 台: 0, 字: 紙.字.map(function (j) { var t = 芯.字の時(紙, j); return { j: j, 始: t.始, 終: t.終 }; }), 音: 静か ? [] : 曲の並び().filter(function (t) { return 有(t.物.素) && t.物.大 > 0; }).map(function (t, i) { return { o: t.物, t: t, 鍵: t.物.id + '|' + i }; }) };
    if (見番) { 見番.閉じる(); 見番 = null; } /* 1枚ずつ見る係が 絵をほどく器をつかんだままだと、流す動画と取り合って止まる */ 布.hidden = false; 見札を(''); 台へ(台車[0], p.本, p.本.始 + (秒 - p.始) * p.本.速さ); 始動(台車[0]); 次を用意(); 流ボを塗る(); requestAnimationFrame(回す);
  }
  function 回す() {
    if (!流) return; var p = 流.並[流.番], h = p.本, v = 台車[流.台];
    if (v.error) { 止める(); return 言う('この動画は ここでは流せないみたい。つまみでは見られるよ'); }
    if (v.readyState >= 2 && !v.seeking) {
      秒 = はさむ(p.始 + (v.currentTime - h.始) / h.速さ, p.始, p.終); 見せる(v, h); 音を合わせる(true); var 今 = performance.now(); if (!(今 - 流.塗 < 90)) { 流.塗 = 今; 時を塗る(); }
      if (v.currentTime >= h.終 - 0.02 || v.ended) {
        var n = 流.並[流.番 + 1]; if (!n) { 秒 = 全(); var 録 = 録中; 止める(); 時を塗る(); if (録) 録り終える(); return; }
        流.番++; if (続きか(p, n) && !v.ended) { v.playbackRate = n.本.速さ; v.volume = Math.min(1, n.本.音); v.muted = 流.静か || !(n.本.音 > 0); } else { v.pause(); if (続きか(p, n)) 台へ(台車[1 - 流.台], n.本, n.本.始); 流.台 = 1 - 流.台; 始動(台車[流.台]); }
        次を用意();
      }
    } else 音を合わせる(false);
    requestAnimationFrame(回す);
  }
  // 流している間は 動画そのものを見せ、布は 字だけを重ねる（毎回 布へ写すと、大きい動画の時に端末が追いつかず 何度も止まる）。字は 出入りの時だけ描く
  function 見せる(v, h) {
    var 字々 = 流.字.filter(function (q) { return 秒 >= q.始 - 1e-6 && 秒 < q.終 - 1e-6 && String(q.j.文 || '').trim(); }), 印 = 字々.map(function (q) { return q.j.id; }).join();
    var 形 = [布.offsetLeft, 布.offsetTop, 布.offsetWidth, 布.offsetHeight, h.合わせ].join(); if (v.__形 !== 形) { v.__形 = 形; v.style.cssText = 'left:' + 布.offsetLeft + 'px;top:' + 布.offsetTop + 'px;width:' + 布.offsetWidth + 'px;height:' + 布.offsetHeight + 'px;object-fit:' + (h.合わせ === 'うめる' ? 'cover' : 'contain'); }
    if (流.見 !== v) { 流.見 = v; 台車.forEach(function (k) { k.toggleAttribute('data-見せる', k === v); }); }
    if (流.字印 !== 印) { 流.字印 = 印; var x = 布.getContext('2d'); if (布.width !== 紙.幅) 布.width = 紙.幅; if (布.height !== 紙.高) 布.height = 紙.高; x.clearRect(0, 0, 紙.幅, 紙.高); 字々.forEach(function (q) { 芯.字を描く(x, 紙.幅, 紙.高, q.j); }); 布.style.visibility = 字々.length ? '' : 'hidden'; }
  }
  function 見せ終える() { // 止めた所の絵を 布に1枚だけ写してから、動画を引っこめる
    var v = 流.見; if (!v) return; var p = 流.並[流.番], 後 = 秒; 秒 = Math.min(秒, 全() - 0.01); if (v.readyState >= 2 && v.videoWidth) 一枚(v, p.本); 秒 = 後; 布.style.visibility = ''; 台車.forEach(function (k) { k.removeAttribute('data-見せる'); });
  }
  function 一枚(v, h) { // 芯の 動画を描く と同じ置き方
    var x = 布.getContext('2d'), W = 紙.幅, H = 紙.高, w = v.videoWidth, k = v.videoHeight; x.fillStyle = '#000'; x.fillRect(0, 0, W, H);
    if (w && k) { var r = h.合わせ === 'うめる' ? Math.max(W / w, H / k) : Math.min(W / w, H / k); x.drawImage(v, (W - w * r) / 2, (H - k * r) / 2, w * r, k * r); }
    流.字.forEach(function (q) { if (秒 >= q.始 - 1e-6 && 秒 < q.終 - 1e-6 && String(q.j.文 || '').trim()) 芯.字を描く(x, W, H, q.j); });
  }
  function 音を合わせる(動く) {
    流.音.forEach(function (q) {
      var o = q.o, a = 音々[q.鍵], 中 = 動く && 秒 >= q.t.始 && 秒 < q.t.終; if (!中) { if (a && !a.paused) a.pause(); return; }
      if (!a) { a = 音々[q.鍵] = new Audio(); a.preload = 'auto'; } if (a.__名 !== o.素) { a.__名 = o.素; a.src = 住(o.素); } a.__許 = 流.許; a.loop = !!o.くり返す;
      var 長 = Math.max(0.1, (素々[o.素] || {}).長さ - (o.頭 || 0)), 所 = (o.頭 || 0) + (o.くり返す ? (秒 - q.t.始) % 長 : 秒 - q.t.始);
      a.volume = はさむ(o.大 * Math.min(1, o.入り ? (秒 - q.t.始) / o.入り : 1, o.消え ? (q.t.終 - 秒) / o.消え : 1), 0, 1);
      if (a.readyState && !a.seeking && Math.abs(a.currentTime - 所) > 0.25 && Math.abs(Math.abs(a.currentTime - 所) - 長) > 0.25) a.currentTime = 所;
      if (a.paused) { if (!a.readyState) { try { a.currentTime = 所; } catch (e) { } } var r = a.play(); if (r && r.catch) r.catch(function () { }); }
    });
  }
  function 止める() { if (!流) return; 台車.forEach(function (v) { v.pause(); }); 見せ終える(); 流 = null; 時を塗る(); Object.keys(音々).forEach(function (k) { 音々[k].pause(); }); 流ボを塗る(); }
  // 隠れている間は、動画と音を手放す（端末が同時に動かせる動画の数は限られていて、つかんだままだと ほかの動く絵が重い道に落ちる）。編集の中身・秒・元のファイルは そのまま。見えたら 使う時に 台へ が開き直す
  function 手放す() {
    var 見用 = 書中 && 書中.見用; if (書中 && !見用) return; // 書き出しの最中は さわらない（終わった時に まだ隠れていれば 手放す）
    if (見番) { 見番.閉じる(); 見番 = null; }
    台車.concat(Object.keys(音々).map(function (k) { return 音々[k]; })).forEach(function (v) { if (!v.__名) return; v.__名 = ''; v.pause(); v.removeAttribute('src'); v.load(); });
    Object.keys(住所).forEach(function (k) { URL.revokeObjectURL(住所[k]); }); 住所 = {};
    if (見用 && 見用.v.getAttribute('src')) { 見用.秒 = 見用.v.currentTime; 見用.v.pause(); 見用.v.removeAttribute('src'); 見用.v.load(); }
  }
  function 見えない() { return !見えて || document.hidden; }
  function つかみ直す() { var 見用 = 書中 && 書中.見用; if (見用 && !見用.v.getAttribute('src')) { 見用.v.src = 見用.u; 見用.v.currentTime = 見用.秒 || 0; } 描く(); }
  function 流ボを塗る() { 流ボ.textContent = 流 ? '⏸' : '▶'; 流ボ.setAttribute('aria-label', 流 ? '止める' : '見る'); }
  function 時を塗る() { var T = 全(); 針道.max = Math.max(0.01, T); 針道.value = 秒; 時.textContent = 分秒(秒) + ' / ' + 分秒(T); var 針 = 帯々.querySelector('.dg-針'); if (針) 針.style.left = (T ? 秒 / T * 100 : 0) + '%'; var 曲 = 曲時.filter(function (t) { return !t.物.声 && 秒 >= t.始 - 0.01 && 秒 < t.終; })[0], 曲字 = 曲 ? '♪ ' + 曲名(曲.物) : ''; if (曲札.textContent !== 曲字) 曲札.textContent = 曲字; 曲札.hidden = !曲字; }
  document.addEventListener('visibilitychange', function () { if (document.hidden) { 止める(); if (録中) 録り終える(); 手放す(); } else if (見えて) つかみ直す(); });
  道具.小窓.用事(function () { return !!書中 && !書中.見用 || 見えて && !document.hidden && !書中 && 紙.本.some(function (h) { return 有(h.素); }); }); // 書き出している間は、小窓を閉じても 宿を休ませない・新しい版が出ても読み直さない（読み直すと 書き出しが消える）

  // ================ ファイルを選ぶ ================
  function えらぶ(何) {
    var i = document.createElement('input'); i.type = 'file'; i.accept = 何 === '音楽' ? 'audio/*,video/*' : 何 === '直し' ? 'video/*,audio/*' : 'video/*'; i.multiple = 何 !== '音楽'; i.style.display = 'none'; 台.appendChild(i);
    i.onchange = function () { var fs = [].slice.call(i.files || []); i.remove(); if (fs.length) 受けとる(fs, 何); }; i.oncancel = function () { i.remove(); }; i.click();
  }
  function えらび直す() { えらぶ('直し'); }
  // 無い物（選び直しを待つ動画・音楽）。名前は 選ぶ入口で変わる（写真から選ぶと番号・ファイルから選ぶと元の名）ので、名前だけでは断らない
  function 無い物() { var 見た = {}; return 無い本().concat(無い音().filter(function (o) { return !o.声; })).map(function (x) { return x.素; }).filter(function (k) { return !見た[k] && (見た[k] = true); }); }
  function 本の素か(k) { return 紙.本.some(function (h) { return h.素 === k; }); }
  function 同じ物(f) { var 並 = Object.keys(素々).filter(function (k) { return !素材[k] && 素々[k].大きさ === f.size; }); return 並.filter(function (k) { return 素々[k].名 === f.name; })[0] || 並[0] || ''; } // 大きさ（バイト）が同じなら 同じファイル
  function 中身の同じ物(r) { // 大きさまで変わっていても（場所の情報を抜く・軽くして渡す入口）、長さと形が同じなら 同じ動画
    function 差(k) { return Math.abs((素々[k] || {}).長さ - r.長さ); }
    return 無い物().filter(function (k) { var m = 素々[k]; return m && m.種 === r.種 && 差(k) <= 0.15 && (r.種 !== '動画' || Math.abs(m.幅 / m.高 - r.幅 / r.高) < 0.03); }).sort(function (a, b) { return 差(a) - 差(b); })[0] || '';
  }
  function 名札(f, r) { return { 名: f.name, 大きさ: f.size, 長さ: r.長さ, 幅: r.幅, 高: r.高, 音: r.音, 種: r.種 }; }
  // ちがう動画に置きかえる。並び・字・音楽は そのまま。使う所が 新しい動画からはみ出す時だけ 中へ収める（元に戻す で戻る）
  function 置きかえる() {
    var 新 = 紙, 替 = 0, 残 = 合わず; 合わず = [];
    無い物().forEach(function (k) {
      var 本か = 本の素か(k), i = 残.findIndex(function (x) { return 本か ? x.r.種 === '動画' : x.r.種 !== '動画' || x.r.音; }); if (i < 0) return;
      var x = 残.splice(i, 1)[0], 名 = 新しい名(), L = x.r.長さ; 素材[名] = x.f; 素々[名] = 名札(x.f, x.r); 端末へ(名); 替++;
      紙.本.forEach(function (h) { if (h.素 !== k) return; var 長 = Math.min(L, h.終 - h.始), 始 = Math.min(h.始, L - 長); 新 = 本を変える(新, h.id, { 素: 名, 始: 始, 終: 始 + 長 }); });
      紙.音楽.forEach(function (o) { if (o.素 === k) 新 = 芯.替える(新, o.id, { 素: 名, 頭: (o.頭 || 0) < L ? o.頭 || 0 : 0 }); });
    });
    if (替) { 置く(新); 言う(無い物().length ? '置きかえたよ。まだ足りない動画があるから、選んでね' : '置きかえたよ。↩ で戻せるよ'); }
  }
  function 無いのを外す() { var k = 紙; 合わず = []; 無い本().concat(無い音().filter(function (o) { return !o.声; })).forEach(function (x) { k = 芯.消す(k, x.id); }); 置く(k.本.length ? k : 芯.新しい紙(), ''); 言う('外したよ。↩ で戻せるよ'); }
  function 新しい名() { var n = 1; while (素々['素' + n] || 素材['素' + n]) n++; return '素' + n; }
  // 選んだ動画は 先に手元へ写す（スマホの選ぶ入口から来た物は 読むたびに入口を通って遅く、流している途中で止まる）。大きすぎる物・写せない物は そのまま使う
  async function 手元へ(fs) {
    var 残 = 400e6, 出 = []; for (var i = 0; i < fs.length; i++) { var f = fs[i]; if (f.size <= 200e6 && f.size <= 残) { try { var b = await new Response(f.stream()).blob(); if (b.size === f.size) { 残 -= f.size; f = new File([b], f.name, { type: f.type, lastModified: f.lastModified }); } } catch (e) { } } 出.push(f); } return 出;
  }
  async function 受けとる(fs, 何) {
    await 戻し約; 止める(); 言う(''); 合わず = []; 読み = '読んでいるよ…'; 見所.hidden = false; 見札を(読み); fs = await 手元へ(Array.from(fs)); var だめ々 = [], 新 = 紙, 済み = {}, 足した = '', 直した = 0, 初め = !紙.本.length, 入れた = [], 曲札 = 紙.本.findIndex(function (h) { return h.id === 曲札id(); }), 曲か = (選んだ() || {}).種 === '音楽', 足元 = 選;
    fs.forEach(function (f, j) { var k = 同じ物(f); if (k) { 素材[k] = f; 端末へ(k); 済み[j] = true; 直した++; } }); // 先に ぴったり同じ物を全部つなぐ（似た長さの別の動画に 席を取られない）
    for (var i = 0; i < fs.length; i++) {
      if (済み[i]) continue; 読み = '読んでいるよ…（' + (i + 1) + ' / ' + fs.length + '）'; 見札を(読み); var f = fs[i];
      var r = await 芯.調べる(f); if (!r.読める) { だめ々.push('「' + f.name + '」: ' + r.わけ); continue; }
      if (何 === '直し') { var 前 = 中身の同じ物(r); if (前) { 素材[前] = f; 素々[前] = Object.assign(名札(f, r), { 長さ: 素々[前].長さ }); 端末へ(前); 直した++; } else 合わず.push({ f: f, r: r }); continue; }
      if (何 === '動画' && r.種 !== '動画') { だめ々.push('「' + f.name + '」は音だけのファイルだよ。♪ 音楽 の「端末から」で入れてね'); continue; }
      if (何 === '音楽' && r.種 === '動画' && !r.音) { だめ々.push('「' + f.name + '」には音が入っていないよ'); continue; }
      if (r.音わけ) だめ々.push('「' + f.name + '」: ' + r.音わけ);
      var 名 = 新しい名(); 素材[名] = f; 素々[名] = 名札(f, r); 入れた.push(名);
      if (何 === '音楽') {
        if (!新.本.length) 新 = 芯.音楽を足す(新, { 素: 名, 始: 0 }); else if (曲札 >= 新.本.length) { だめ々.push('「' + f.name + '」を入れるカードが もう無いよ'); continue; } else { 新 = 芯.曲を置く(新, { 素: 名, 始: 0 }, 新.本[曲札].id, だけ予); if (曲か) 足元 = 芯.札ごとの曲(新)[曲札].id; 曲札++; }
        足した = true;
      }
      else { if (初め && !新.本.length) 新 = Object.assign({}, 新, r.向き === '横' ? { 幅: 1280, 高: 720 } : r.向き === '四角' ? { 幅: 720, 高: 720 } : { 幅: 720, 高: 1280 }); 新 = 芯.本を足す(新, { 素: 名, 始: 0, 終: r.長さ }); 足した = 足した || 新.本[新.本.length - 1].id; }
    }
    if (!無い物().length) 合わず = []; if (直した) しまう();
    読み = ''; 見札を(''); if (何 === '音楽' && 足した) だけ予 = false; if (足した) { 置く(新, 何 === '音楽' ? 足元 : 足した); 入れた.forEach(端末へ); if (何 !== '音楽') { 秒 = 初め ? 0 : 枠(足した).始; 塗る(); 描く(); } } else { 塗る(); 描く(); } 言う(だめ々.join('\n') || (直した && !無い本().length && !無い音().length ? 'そろったよ。続きからできるよ' : ''));
  }
  function 選んだ札() { var q = 選んだ(); if (!q) return ''; if (q.種 === '本') return q.物.id; var t = 札の曲か(q.物) && 曲の並び().filter(function (x) { return x.物.id === q.物.id; })[0]; return t && 紙.本[t.番] ? 紙.本[t.番].id : ''; }
  function 曲札id() { return 選んだ札() || (紙.本[0] || {}).id || ''; }
  // 曲を1つ 札に入れる（書庫から取り出した物）。束 = まとめて頼んだ時の 1歩（塊/動画のまとめ.js）
  async function 曲を受ける(f, 札, だけ, 束) {
    await 戻し約; var r = await 芯.調べる(f); if (!r.読める) return 言う('「' + f.name + '」: ' + r.わけ); if (r.種 === '動画' && !r.音) return 言う('「' + f.name + '」には音が入っていないよ'); if (束 && !生きている(束)) return 言う('先に元へ戻したから、曲は入れなかったよ'); if (!芯.探す(紙, 札)) return 言う('曲を入れるカードが もう無いよ');
    var 名 = 新しい名(); 素材[名] = f; 素々[名] = 名札(f, r); function 入れる() { var 曲か = (選んだ() || {}).種 === '音楽', k = 芯.曲を置く(紙, { 素: 名, 始: 0 }, 札, だけ), 番 = k.本.findIndex(function (h) { return h.id === 札; }); 置く(k, 曲か ? 芯.札ごとの曲(k)[番].id : undefined); return 番; }
    var 番; if (束) 続けて(束, function () { 番 = 入れる(); }); else 番 = 入れる(); だけ予 = false; 塗る(); 言う('「' + f.name.replace(/\.[^.]+$/, '') + '」が、' + (番 + 1) + '本目' + (だけ ? 'だけに' : 'から') + '入ったよ'); 端末へ(名);
  }
  // 束の1歩が まだ生きているか（元に戻された後は 入れない）／ 後から届いた物を 同じ1歩に足す
  function 生きている(束) { return 紙 === 束.後 || (紙 !== 束.前 && 過去.some(function (p) { return p.紙 === 束.後; })); }
  function 続けて(束, f) { var 合 = 紙 === 束.後 && 束.前 !== 束.後, 元 = 紙, r = f(); if (紙 !== 元) { if (合) 過去.pop(); else 束.前 = 元; 束.後 = 紙; しまう(); 塗る(); } if (r && r.字) 言う(r.字); }

  // ================ カードの列 ================
  var 絵々 = {}, 絵待 = Promise.resolve();
  function 小絵を(img, h) { var k = h.素 + '|' + h.始.toFixed(1); if (絵々[k]) { img.src = 絵々[k]; return; } 絵待 = 絵待.then(function () { if (絵々[k]) { img.src = 絵々[k]; return; } if (!素材[h.素] || !img.isConnected) return; return 芯.小絵(素材[h.素], h.始, 200).then(function (b) { img.src = 絵々[k] = URL.createObjectURL(b); }, function () { }); }); }
  function 列を塗る() {
    var 左 = 列.scrollLeft; 列.textContent = '';
    芯.並び(紙).forEach(function (p) {
      var h = p.本, b = 要('button', 'dg-枚', 列), 有る = 有(h.素); b.style.gridColumn = p.番 + 1; b.setAttribute('data-id', h.id); b.setAttribute('aria-label', (p.番 + 1) + '本目 ' + 秒字(p.終 - p.始) + (有る ? '' : (戻し中 ? '' : '（選び直してね）'))); if (選 === h.id) b.setAttribute('data-選', ''); b.setAttribute('aria-pressed', 選 === h.id ? 'true' : 'false');
      if (有る) { var im = 要('img', '', b); im.alt = ''; 小絵を(im, h); } else { b.setAttribute('data-無', ''); b.appendChild(document.createTextNode(戻し中 ? '…' : '選び直してね')); }
      要('span', '', b, 秒字(p.終 - p.始) + (h.速さ !== 1 ? ' ×' + h.速さ : '')); 要('span', '', b, String(p.番 + 1)); つかむ(b, p);
    });
    紙.本.forEach(function (h, i) { if (!芯.つなげる(紙, i)) return; var b = 要('button', 'dg-繋', 列), 字 = (i + 1) + '本目と' + (i + 2) + '本目を つないで1つに戻す'; b.style.gridColumn = (i + 1) + ' / span 2'; b.setAttribute('aria-label', 字); b.title = 字; 要('span', '', b, '🔗'); b.onclick = function () { つなぐ押す(i); }; });
    var 今札 = 選んだ札(), 今番 = 紙.本.findIndex(function (h) { return h.id === 今札; });
    曲時.forEach(function (t) { // 曲の帯（札から札まで）
      if (t.番 == null) return; var b = 要('button', 'dg-曲', 列, (t.番 === t.尻番 ? '' : (t.番 + 1) + '〜') + (t.尻番 + 1) + ' ♪ ' + 曲名(t.物) + (有(t.物.素) || 戻し中 ? '' : '（選び直してね）')), 選か = 選 === t.物.id; b.style.gridColumn = (t.番 + 1) + ' / ' + (t.尻番 + 2); b.setAttribute('data-id', t.物.id); b.setAttribute('aria-pressed', 選か ? 'true' : 'false');
      if (選か) b.setAttribute('data-選', ''); if (選か || (今番 >= t.番 && 今番 <= t.尻番)) b.setAttribute('data-今', ''); b.onclick = function () { 止める(); 選 = 選か ? '' : t.物.id; 長さ中 = false; if (面 !== '音楽') 面 = ''; if (選 && (秒 < t.始 || 秒 >= t.終)) 秒 = t.始; 塗る(); 描く(); };
    });
    全字.textContent = '全部で ' + 秒字(全()) + '。カードは長押しで持ち上げて、並べかえられるよ。';
    var 足 = 要('button', 'dg-枚 dg-足', 列, '＋ 動画'); 足.style.gridColumn = 紙.本.length + 1; 足.onclick = function () { えらぶ('動画'); }; 列.scrollLeft = 左;
  }
  function つなぐ押す(i) { var id = 紙.本[i].id; 置く(芯.つなぐ(紙, i), id); 言う('1つに戻したよ。↩ で戻せるよ'); }
  function つかむ(b, p) { // 指は長押し・マウスは そのまま引く。隣のカードに重ねて放すと つながる
    // となりがよける（数は 手ざわりの表）: 見た目だけ よける。重なりと行き先は よける前の場所（持った時の控え）で見る
    var 控 = null, 左右 = function (e) { var k = 控 && 控.get(e); return k ? { left: k.x - 列.scrollLeft, width: k.w } : e.getBoundingClientRect(); };
    function よける(戻す) { var 手 = window.手ざわり, 強 = 手 ? 手.強さを読む('となりがよける') : 0, a = b.getBoundingClientRect(), 中 = a.left + a.width / 2; if (!控) return; 控.forEach(function (k, e) { if (e === b) return; var c = k.x - 列.scrollLeft + k.w / 2, 元中 = 控.get(b).x - 列.scrollLeft + 控.get(b).w / 2, 幅 = 強 ? 手.表.となりがよける.よけ幅 * 強 : 0; e.style.translate = 戻す ? '' : c > 元中 && c < 中 ? -幅 + 'px' : c < 元中 && c > 中 ? 幅 + 'px' : ''; }); if (戻す) 控 = null; }
    function 重なり() { var a = b.getBoundingClientRect(), 出 = -1; [p.番 - 1, p.番 + 1].forEach(function (n) { var h = 紙.本[n], e = h && 列.querySelector('.dg-枚[data-id="' + h.id + '"]'); if (!e) return; var q = 左右(e); if (Math.abs(a.left + a.width / 2 - q.left - q.width / 2) <= q.width * 0.25) 出 = n; }); return 出; }
    function 重印(n) { [].forEach.call(列.querySelectorAll('[data-重]'), function (e) { e.removeAttribute('data-重'); }); if (n >= 0 && 芯.つなげる(紙, Math.min(n, p.番))) 列.querySelector('.dg-枚[data-id="' + 紙.本[n].id + '"]').setAttribute('data-重', ''); }
    var 持 = null, 待 = 0, 済 = false; function やめ() { clearTimeout(待); 待 = 0; }
    function 持つ(x) { 持 = { x: x, 列: 列.scrollLeft, 番: p.番 }; b.setAttribute('data-持', ''); 控 = new Map(); [].forEach.call(列.querySelectorAll('.dg-枚[data-id]'), function (e) { var q = e.getBoundingClientRect(); 控.set(e, { x: q.left + 列.scrollLeft, w: q.width }); e.style.transition = 'translate .2s'; }); if (navigator.vibrate) try { navigator.vibrate(15); } catch (e) { } }
    var 起 = null;
    b.addEventListener('pointerdown', function (ev) { if (ev.button) return; 済 = false; 起 = { x: ev.clientX, y: ev.clientY, 指: ev.pointerType !== 'mouse' }; if (起.指) 待 = setTimeout(function () { if (起) { 持つ(起.x); try { b.setPointerCapture(ev.pointerId); } catch (e) { } } }, 300); });
    b.addEventListener('pointermove', function (ev) {
      if (!起) return; var dx = ev.clientX - 起.x; if (!持) { if (起.指) { if (Math.hypot(dx, ev.clientY - 起.y) > 8) { やめ(); 起 = null; } } else if (Math.abs(dx) > 6) { 持つ(起.x); try { b.setPointerCapture(ev.pointerId); } catch (e) { } } if (!持) return; }
      ev.stopPropagation(); var r = 列.getBoundingClientRect(); if (ev.clientX > r.right - 30) 列.scrollLeft += 10; else if (ev.clientX < r.left + 30) 列.scrollLeft -= 10; b.style.transform = 'translateX(' + (ev.clientX - 持.x + 列.scrollLeft - 持.列) + 'px)'; 重印(重なり()); よける();
    });
    b.addEventListener('touchmove', function (ev) { if (持) { ev.preventDefault(); ev.stopPropagation(); } }, { passive: false }); b.addEventListener('contextmenu', function (ev) { ev.preventDefault(); });
    function 放す(ev, 置) {
      やめ(); 起 = null; if (!持) return; var r = b.getBoundingClientRect(), 真 = r.left + r.width / 2, 重 = 重なり(); 重印(-1); 持 = null; 済 = true; b.style.transform = ''; b.removeAttribute('data-持'); if (!置) { よける(true); return; } if (重 >= 0 && 芯.つなげる(紙, Math.min(重, p.番))) return つなぐ押す(Math.min(重, p.番));
      var 番 = [].slice.call(列.querySelectorAll('.dg-枚[data-id]')).filter(function (e) { if (e === b) return false; var q = 左右(e); return q.left + q.width / 2 < 真; }).length; よける(true);
      if (番 !== p.番) { 置く(芯.動かす(紙, p.id, 番), p.id); 秒 = 枠(p.id).始; 時を塗る(); 描く(); } else if (重 >= 0) 言う('ちがう動画（続いていない所）だから、つなげないよ');
    }
    b.addEventListener('pointerup', function (ev) { 放す(ev, true); }); b.addEventListener('pointercancel', function (ev) { 放す(ev, false); });
    b.onclick = function () { if (済) { 済 = false; return; } if (!有(p.本.素)) return えらび直す(); 本へ(p.id); };
  }
  function 本へ(id) { 止める(); 選 = id; var p = 枠(id); if (秒 < p.始 || 秒 >= p.終) 秒 = p.始; 塗る(); 描く(); }

  // ================ 道具の2段（選んだ物で変わる。塊/道具の2段.js） ================
  var 色々 = [['白', '#ffffff', '#000000'], ['黒', '#000000', '#ffffff'], ['黄', '#ffe14d', '#000000'], ['赤', '#ff4d4d', '#ffffff'], ['水色', '#7fdcff', '#003344'], ['ピンク', '#ff9ecb', '#55002a']], 音々大 = [['出さない', 0], ['小さく', 0.3], ['半分', 0.6], ['そのまま', 1]], 形々 = [['縦', 720, 1280], ['横', 1280, 720], ['四角', 720, 720]];
  function 面を(名) { 面 = 面 === 名 ? '' : 名; if (面 === '音楽') { 長さ中 = false; 曲を集める(); } 塗る(); }
  function 曲を集める() { まとめ.曲々().then(function (x) { 曲表 = x; if (面 === '音楽') 道を塗る(); }); }
  function 曲の段を開く(札, だけ) { if (芯.探す(紙, 札)) 選 = 札; だけ予 = !!だけ; 面 = ''; 面を('音楽'); }
  function ここで始まる(id) { var 番 = 紙.本.findIndex(function (h) { return h.id === id; }), t = 曲時.filter(function (x) { return x.番 === 番 && x.番 != null; })[0]; return t ? t.物 : null; }
  function ここだけ押す() { var id = 曲札id(), o = ここで始まる(id); if (!o) { だけ予 = !だけ予; return 塗る(); } var r = まとめ.ここだけに(紙, id, !o.ここだけ); if (r.だめ) return 言う(r.だめ); var 曲か = 選 === o.id, 番 = 紙.本.findIndex(function (h) { return h.id === id; }); 置く(r.紙, 曲か ? (芯.札ごとの曲(r.紙)[番] || {}).id : undefined); }
  function 面の並び(q, h) {
    var 戻 = { 絵: '‹', 字: '戻る', 押す: function () { 面 = ''; 塗る(); } };
    if (面 === '色') return [戻].concat(色々.map(function (c) { return { 字: c[0], 題: '字の色を' + c[0] + 'に', 印: q.物.色 === c[1], 押す: function () { 替(q.物.id, { 色: c[1], 縁: c[2] }); } }; }));
    if (面 === '場所') return [戻].concat(['上', '中', '下'].map(function (x) { return { 字: x === '中' ? 'まん中' : x, 題: '字の場所を' + (x === '中' ? 'まん中' : x) + 'に', 印: (q.物.所 || '下') === x, 押す: function () { 替(q.物.id, { 所: x }); } }; }));
    if (面 === '速さ') return [戻].concat(速さ々.map(function (n) { var 名 = n === 1 ? 'ふつう' : n + '倍'; return { 字: 名, 印: h.物.速さ === n, 押す: function () { 置く(本を変える(紙, h.物.id, { 速さ: n })); } }; }));
    if (面 === '音') return [戻].concat(音々大.map(function (x) { return { 字: x[0], 題: '動画の音を' + x[0], 印: h.物.音 === x[1], 押す: function () { 替(h.物.id, { 音: x[1] }); } }; }));
    if (面 === '形') return [戻].concat(形々.map(function (x) { return { 字: x[0], 題: '画面を' + x[0] + 'に', 印: 紙.幅 === x[1] && 紙.高 === x[2], 押す: function () { 置く(Object.assign({}, 紙, { 幅: x[1], 高: x[2] })); } }; }));
    var id = 曲札id(), 始曲 = ここで始まる(id), だけ = 始曲 ? !!始曲.ここだけ : だけ予, 番 = 紙.本.findIndex(function (x) { return x.id === id; }), 鳴 = 芯.札ごとの曲(紙)[番], 鳴名 = 鳴 ? 曲名(鳴) : '';
    return [戻, { 字: 'ここだけ', 題: (番 + 1) + '本目だけに入れる', 印: だけ, 押す: ここだけ押す }].concat((曲表 || []).slice(0, 30).map(function (c) { return { 字: c.名, 印: 鳴名 === c.名, 押す: function () { まとめ.書庫の曲を(c, id, だけ, null); } }; }), [{ 絵: '📂', 字: '端末から', 題: '音楽を端末から選ぶ', 押す: function () { だけ予 = だけ; えらぶ('音楽'); } }]);
  }
  function 道を塗る() {
    if (!二) return; var q = 選んだ(), 種 = q ? q.種 : '', h = 的の本(), 並, 名 = '', 小 = null, 大 = null, 案 = '';
    if (/^(色|場所)$/.test(面) && 種 !== '字' || /^(速さ|音|形)$/.test(面) && 種 && 種 !== '本' || 面 === '音楽' && (種 === '字' || 種 === '音楽' && !札の曲か(q.物)) || !h) 面 = '';
    if (種 === '本') 名 = (q.番 + 1) + '本目「' + 曲名(q.物) + '」'; else if (種 === '字') { 名 = '字「' + q.物.文 + '」'; 小 = { 題: '字を小さく', 押す: function () { 押した(字の大(-1)); } }; 大 = { 題: '字を大きく', 押す: function () { 押した(字の大(1)); } }; }
    else if (種 === '音楽') { 名 = q.物.声 ? '声' : '♪ ' + 曲名(q.物); 小 = { 題: '音を小さく', 押す: function () { 押した(音の大(q.物.id, -1)); } }; 大 = { 題: '音を大きく', 押す: function () { 押した(音の大(q.物.id, 1)); } }; }
    if (録中) { 並 = [{ 絵: '⏹', 字: '録り終える', 主: true, 押す: 録り終える }]; 名 = ''; 小 = 大 = null; }
    else if (!h) 並 = [{ 絵: '🎬', 字: '動画を足す', 主: true, 押す: function () { えらぶ('動画'); } }];
    else if (面) { 並 = 面の並び(q, h); if (面 === '音楽' && 曲表 === undefined) 案 = '書庫を見ているよ…'; }
    else if (種 === '字') 並 = [{ 絵: '✏️', 字: '字を直す', 主: true, 押す: function () { 字を待つ('直', q.物.id); } }, { 絵: '⏱', 字: '出る時', 印: 長さ中, 押す: 長さを開く }, { 絵: '↕️', 字: '場所', 押す: function () { 面を('場所'); } }, { 絵: '🎨', 字: '色', 押す: function () { 面を('色'); } }];
    else if (種 === '音楽') { var くり = { 絵: '🔁', 字: 'くり返す', 印: !!q.物.くり返す, 押す: function () { 替(q.物.id, { くり返す: !q.物.くり返す }); } }; 並 = 札の曲か(q.物) ? [{ 絵: '♪', 字: '曲を替える', 主: true, 押す: function () { 面を('音楽'); } }, { 字: 'ここだけ', 印: !!q.物.ここだけ, 押す: ここだけ押す }, くり] : [{ 絵: '⏱', 字: '鳴る時', 印: 長さ中, 押す: 長さを開く }, q.物.声 ? null : くり]; }
    else {
      var 形 = (形々.filter(function (x) { return x[1] === 紙.幅 && x[2] === 紙.高; })[0] || ['ほか'])[0], 隙々 = 種 ? [q.物] : 紙.本, うめ = 隙々.every(function (x) { return x.合わせ === 'うめる'; });
      並 = [{ 絵: '✂️', 字: '切る', 題: 'ここで切る', 主: true, 押す: 切る押す }, { 絵: '⏱', 字: '長さ', 印: 長さ中, 押す: 長さを開く }, { 絵: '💬', 字: '字', 題: '字を入れる', 押す: function () { 字を待つ('入', ''); } }, { 絵: '♪', 字: '音楽', 印: !!芯.札ごとの曲(紙)[h.番], 押す: function () { 面を('音楽'); } },
        { 絵: '📐', 字: '形 ' + 形, 題: '画面の形（いま ' + 形 + '）', 押す: function () { 面を('形'); } }, { 絵: '🔲', 字: 'すき間 ' + (うめ ? 'うめる' : '全部'), 題: うめ ? 'すき間をやめて全部見せる' : 'すき間をうめる', 印: うめ, 押す: function () { var k = 紙; 隙々.forEach(function (x) { k = 芯.替える(k, x.id, { 合わせ: うめ ? '全部' : 'うめる' }); }); 置く(k); } },
        { 絵: '⏩', 字: '速さ', 押す: function () { 面を('速さ'); } }, { 絵: '🔊', 字: '動画の音', 押す: function () { 面を('音'); } }, { 絵: '🎤', 字: '声を録る', 押す: 録る }, { 絵: '✂', 字: '人だけ', 題: 'うしろを消して 人だけにする（「動画を服にする」が開く）', 押す: function () { 道具.掲示板.出す(道具.合図.作業場を開く, { 所: '部屋/服' }); } }, { 絵: '🎬', 字: '動画を足す', 押す: function () { えらぶ('動画'); } }, { 絵: '📄', 字: '新しく始める', 押す: function () { 置く(芯.新しい紙(), ''); 言う('まっさらにしたよ。↩ で戻せるよ'); } }];
    }
    二.塗る({ 鍵: 面 + '|' + 種 + (録中 ? '録' : ''), 案内: 案, 並び: 並.filter(Boolean), 名: 名, 小: 小, 大: 大, 消す: q && !録中 ? { 題: 種 === '本' ? 'この動画を消す' : 種 === '字' ? '字を消す' : q.物.声 ? '声を消す' : '音楽を消す', 押す: 選びを消す } : null });
    二.歩(過去.length > 0 && !録中, 先々.length > 0 && !録中); 二.題('🎬 動画', '');
  }
  function 押した(r) { if (r && !r.前) 言う(r.字); }
  function 替(id, 変え) { 置く(芯.替える(紙, id, 変え)); }
  function 選びをやめる() { 選 = ''; 長さ中 = false; 面 = ''; 塗る(); }
  function 選びを消す() { var q = 選んだ(); if (!q) return; 長さ中 = false; 置く(芯.消す(紙, q.物.id), ''); 言う('消したよ。↩ で戻せるよ'); }
  function 切る押す() { var r = 切る(); if (!r.前) 言う(r.字); else 言う(''); }

  // ================ する事（ボタンも 1本の欄も ここ。→ { 字, 前 }） ================
  function した(字, 前) { return { 字: 字, 前: 前 }; }
  function 切る() { var 前 = 紙, k = 芯.切り分ける(紙, 秒); if (k.本.length === 紙.本.length) return した('ここは端すぎて切れないよ。つまみを動かしてね'); var 番 = 今の枠().番; 置く(k, k.本[番 + 1].id); return した('ここで2つに切ったよ', 前); }
  function 秒数(v) { var m = /^([\d.]+)秒/.exec(v || ''); return m ? +m[1] : 1; }
  function 札付き(q) { return q && q.種 === '音楽' && 札の曲か(q.物) ? した('この曲はカードに付いているよ。替えたいカードを選んで ♪ 音楽 で決めてね') : null; }
  function 長さを変える(d, 半) { // d = 出来上がりの秒。＋で長く
    var q = 選んだ(), 前 = 紙, t, 付 = 札付き(q); if (付) return 付; if (q && q.種 !== '本') {
      t = q.種 === '字' ? 芯.字の時(紙, q.物) : 音の時(q.物); if (半) d = -(t.終 - t.始) / 2; var 終 = はさむ(t.終 + d, t.始 + 0.3, 全()); if (Math.abs(終 - t.終) < 0.01) return した(d < 0 ? 'これより短くはできないよ' : 'これより長くはできないよ');
      置く(q.種 === '字' ? 字の所(紙, q.物.id, t.始, 終) : 芯.替える(紙, q.物.id, { 終: 丸(終) })); return した((q.種 === '字' ? '字' : q.物.声 ? '声' : '音楽') + 'を' + 秒字(終 - t.始) + 'にしたよ', 前);
    }
    q = 的の本(); if (!q) return した('先に動画をえらんでね'); var h = q.物, 長 = (h.終 - h.始) / h.速さ, 素長 = (素々[h.素] || { 長さ: h.終 }).長さ; if (半) d = -長 / 2;
    var 始 = h.始, 終2 = h.終 + d * h.速さ; if (d < 0) 終2 = Math.max(終2, 始 + Math.min(0.3 * h.速さ, h.終 - 始)); else if (終2 > 素長) { 始 = Math.max(0, 始 - (終2 - 素長)); 終2 = 素長; }
    if (Math.abs((終2 - 始) - (h.終 - h.始)) < 0.01) return した(d < 0 ? 'これより短くはできないよ' : 'もう元の動画の長さいっぱいだよ'); 置く(本を変える(紙, h.id, { 始: 始, 終: 終2 })); return した((q.番 + 1) + '本目を' + 秒字((終2 - 始) / h.速さ) + 'にしたよ', 前);
  }
  function ずらす(d) {
    var q = 選んだ(), 前 = 紙, 付 = 札付き(q); if (付) return 付; if (q && q.種 !== '本') {
      var t = q.種 === '字' ? 芯.字の時(紙, q.物) : 音の時(q.物), 始 = はさむ(t.始 + d, 0, Math.max(0, 全() - 0.3)); if (Math.abs(始 - t.始) < 0.01) return した('これより' + (d < 0 ? '前' : '後ろ') + 'へは動かせないよ'); 置く(時をずらす(紙, q, 始)); return した((q.種 === '字' ? '字' : q.物.声 ? '声' : '音楽') + 'を1秒' + (d < 0 ? '前' : '後ろ') + 'へずらしたよ', 前);
    }
    q = 的の本(); if (!q) return した('先に動画をえらんでね'); var 番 = q.番 + d; if (番 < 0 || 番 >= 紙.本.length) return した('もう' + (d < 0 ? 'いちばん前' : 'いちばん後ろ') + 'だよ');
    置く(芯.動かす(紙, q.物.id, 番), q.物.id); 秒 = 枠(q.物.id).始; 時を塗る(); 描く(); return した((q.番 + 1) + '本目を' + (番 + 1) + '番目にしたよ', 前);
  }
  function 時をずらす(元, q, 始) { if (q.種 === '字') { var t = 芯.字の時(元, q.物); return 字の所(元, q.物.id, 始, 始 + (t.終 - t.始)); } var o = q.物, v = { 始: 丸(始) }; if (o.終 != null) v.終 = 丸(Math.min(全(), o.終 + 始 - (o.始 || 0))); return 芯.替える(元, o.id, v); }
  function 字を入れる(文) {
    文 = String(文 || '').trim().slice(0, 200); if (!文) return した('入れる字が からっぽだよ'); var p = 今の枠(); if (!p) return した('先に動画をえらんでね'); var 前 = 紙, 始 = Math.min(秒, Math.max(p.始, p.終 - 1)), k = 芯.字を足す(紙, { 文: 文 }), id = k.字[k.字.length - 1].id; 待字 = null;
    k = 字の所(k, id, 始, Math.min(p.終, 始 + 3)); 置く(k, id); if (秒 < 始 || 秒 >= p.終) { 秒 = 始; 時を塗る(); 描く(); } return した('字を入れたよ', 前);
  }
  function 字の大(d) { var q = 的の字(), 前 = 紙; if (!q) return した('まだ字が入っていないよ'); var 大 = はさむ(丸(q.物.大 * (d > 0 ? 1.25 : 0.8)), 0.4, 4); if (大 === q.物.大) return した('これより' + (d > 0 ? '大きく' : '小さく') + 'はできないよ'); 置く(芯.替える(紙, q.物.id, { 大: 大 })); return した('字を' + (d > 0 ? '大きく' : '小さく') + 'したよ', 前); }
  function 音の大(id, d) { var q = id ? 芯.探す(紙, id) : 的の曲(), 前 = 紙; if (!q) return した('まだ音楽が入っていないよ'); var 大 = はさむ(丸(q.物.大 * (d > 0 ? 1.5 : 0.65)), 0.03, 1); if (大 === q.物.大) return した('これより' + (d > 0 ? '大きく' : '小さく') + 'はできないよ'); 置く(芯.替える(紙, q.物.id, { 大: 大 })); return した((q.物.声 ? '声' : '音楽') + 'を' + (d > 0 ? '大きく' : '小さく') + 'したよ（' + Math.round(大 * 100) + '%）', 前); }
  function 速さを(d) { var q = 的の本(), 前 = 紙; if (!q) return した('先に動画をえらんでね'); var i = 速さ々.indexOf(q.物.速さ), n = 速さ々[はさむ((i < 0 ? 2 : i) + d, 0, 速さ々.length - 1)]; if (n === q.物.速さ) return した('これより' + (d > 0 ? '速く' : 'ゆっくり') + 'はできないよ'); 置く(本を変える(紙, q.物.id, { 速さ: n })); return した((q.番 + 1) + '本目を' + (n === 1 ? 'ふつうの速さ' : n + '倍の速さ') + 'にしたよ', 前); }

  // ================ 長さの面（はじまり・おわり） ================
  function 長さを開く() { var 付 = 札付き(選んだ()); if (付) return 言う(付.字); 長さ中 = !長さ中; if (長さ中 && !選んだ()) { var h = 的の本(); if (h) 選 = h.物.id; } 塗る(); if (長さ中 && 長所.scrollIntoView) 長所.scrollIntoView({ block: 'nearest' }); }
  function 長さを塗る() {
    var q = 選んだ(); if (!q) 長さ中 = false; 長所.hidden = !長さ中; 長所.textContent = ''; if (!長さ中) return; var 本か = q.種 === '本', x = q.物, t = 本か ? { 始: x.始, 終: x.終 } : q.種 === '字' ? 芯.字の時(紙, x) : 音の時(x), 上 = 本か ? (素々[x.素] || { 長さ: x.終 }).長さ : 全();
    var 今 = { 始: t.始, 終: t.終 }, 題 = 要('div', '', 長所), 欄 = {}; function 題を() { 題.textContent = '長さ ' + 秒字((今.終 - 今.始) / (本か ? x.速さ : 1)) + '（' + 秒字(今.始) + ' から ' + 秒字(今.終) + '）'; }
    function 作った() { return 本か ? 本を変える(紙, x.id, { 始: 丸(今.始), 終: Math.min(上, 丸(今.終)) }) : q.種 === '字' ? 字の所(紙, x.id, 今.始, 今.終) : 芯.替える(紙, x.id, { 始: 丸(今.始), 終: 丸(今.終) }); }
    function 動いた(端, v, 決) {
      止める(); if (端 === '始') 今.始 = はさむ(v, 0, 今.終 - 0.2); else 今.終 = はさむ(v, 今.始 + 0.2, 上); 欄[端].value = 今[端]; 題を(); var k = 作った();
      if (決) { 置く(k); if (本か) { var b = 枠(x.id); 秒 = 端 === '始' ? b.始 : Math.max(b.始, b.終 - 0.05); 時を塗る(); 描く(); } return; }
      if (本か) { var c = 芯.並び(k).filter(function (y) { return y.id === x.id; })[0]; 描く(k, 端 === '始' ? c.始 : Math.max(c.始, c.終 - 0.05)); }
    }
    [['始', 'はじまり'], ['終', 'おわり']].forEach(function (e) {
      要('label', '', 長所, e[1]); var 段 = 要('div', 'dg-段', 長所), 減 = 要('button', 'dg-ボ', 段, '−'), r = 欄[e[0]] = 要('input', '', 段), 増 = 要('button', 'dg-ボ', 段, '＋'); r.type = 'range'; r.min = 0; r.max = 上; r.step = 0.05; r.value = 今[e[0]]; r.setAttribute('aria-label', e[1]); r.setAttribute('data-払いなし', '');
      r.oninput = function () { 動いた(e[0], +r.value, false); }; r.onchange = function () { 動いた(e[0], +r.value, true); }; 減.setAttribute('aria-label', e[1] + 'を0.1秒前へ'); 増.setAttribute('aria-label', e[1] + 'を0.1秒後ろへ'); 減.onclick = function () { 動いた(e[0], 今[e[0]] - 0.1, true); }; 増.onclick = function () { 動いた(e[0], 今[e[0]] + 0.1, true); };
    }); 題を();
  }

  // ================ 帯（字・音楽・声） ================
  function 帯を塗る() {
    帯々.textContent = ''; var T = 全(); if (!T) return; var 曲々 = 紙.音楽.filter(function (o) { return !札の曲か(o); }); 帯々.hidden = !(紙.字.length || 曲々.length); if (!帯々.hidden) 要('div', 'dg-針', 帯々);
    紙.字.forEach(function (j) { 棒('💬 ' + j.文, 芯.字の時(紙, j), { 種: '字', 物: j }); }); 曲々.filter(function (o) { return !o.声; }).concat(曲々.filter(function (o) { return o.声; })).forEach(function (o) { var m = 素々[o.素] || {}; 棒((o.声 ? '🎤 声' : '🎵 ' + (m.名 || '音楽')) + (有(o.素) ? '' : '（' + (o.声 ? '録り直してね' : '選び直してね') + '）'), 音の時(o), { 種: '音楽', 物: o }); });
  }
  function 棒(字, t, q) {
    var T = 全(), 帯 = 要('div', 'dg-帯', 帯々), b = 要('button', 'dg-棒', 帯, 字), id = q.物.id, 今 = 選 === id; b.setAttribute('data-id', id); b.setAttribute('aria-pressed', 今 ? 'true' : 'false'); 置(t); if (今) { b.setAttribute('data-選', ''); 要('i', 'dg-端', b); 要('i', 'dg-端', b).setAttribute('data-右', ''); }
    function 置(z) { b.style.left = 'min(' + z.始 / T * 100 + '%, calc(100% - 44px))'; b.style.width = Math.max(0, z.終 - z.始) / T * 100 + '%'; }
    var 起 = null, 済 = false, 新 = null;
    b.addEventListener('pointerdown', function (ev) { if (ev.button) return; 済 = false; 新 = null; var e = ev.target.closest('.dg-端'); 起 = { x: ev.clientX, 幅: 帯.clientWidth || 1, 何: !e ? '全' : e.hasAttribute('data-右') ? '終' : '始', id: ev.pointerId, 動: false }; });
    b.addEventListener('pointermove', function (ev) {
      if (!起) return; var dx = ev.clientX - 起.x; if (!起.動) { if (Math.abs(dx) < 6) return; 起.動 = true; 止める(); try { b.setPointerCapture(起.id); } catch (e) { } } ev.stopPropagation(); var d = dx / 起.幅 * T;
      新 = 起.何 === '全' ? (function () { var a = はさむ(t.始 + d, 0, Math.max(0, T - (t.終 - t.始))); return { 始: a, 終: a + t.終 - t.始 }; })() : 起.何 === '終' ? { 始: t.始, 終: はさむ(t.終 + d, t.始 + 0.3, T) } : { 始: はさむ(t.始 + d, 0, t.終 - 0.3), 終: t.終 }; 置(新);
    });
    function 放す(決) {
      var k = 起; 起 = null; if (!k || !k.動) return; 済 = true; if (!決 || !新) return 置(t); var y = q.物; if (q.種 === '字') return 置く(字の所(紙, id, 新.始, 新.終), id); if (k.何 === '全') return 置く(時をずらす(紙, q, 新.始), id);
      var v = { 始: 丸(新.始), 終: 丸(新.終) }; if (k.何 === '始' && !y.くり返す) v.頭 = 丸(Math.max(0, (y.頭 || 0) + 新.始 - t.始)); 置く(芯.替える(紙, id, v), id);
    }
    b.addEventListener('pointerup', function () { 放す(true); }); b.addEventListener('pointercancel', function () { 放す(false); }); b.addEventListener('contextmenu', function (ev) { ev.preventDefault(); });
    b.onclick = function () { if (済) { 済 = false; return; } if (!今) { 止める(); 選 = id; if (秒 < t.始 || 秒 >= t.終) 秒 = Math.min(t.始, 全()); 塗る(); 描く(); } else 選びをやめる(); };
  }

  // ================ 字を待つ（1本の入力欄に打つ次の1文が そのまま字になる） ================
  function 欄あり() { return !!(道具.画面.名のり && 道具.画面.名のり()); }
  function 字を待つ(何, id) {
    止める(); var 元 = 何 === '直' ? (芯.探す(紙, id) || { 物: {} }).物.文 || '' : ''; if (!欄あり()) return 道具.画面.字を聞く(何 === '直' ? '字を直す' : 'どんな字を入れる？', 元, function (v) { if (v != null && String(v).trim()) 待った字(何, id, String(v)); });
    待字 = { 何: 何, id: id }; 待ちを塗る();
  }
  function 待った字(何, id, 文) { 待字 = null; if (何 !== '直' || !芯.探す(紙, id)) return 字を入れる(文); var 前 = 紙; 置く(芯.替える(紙, id, { 文: 文.trim().slice(0, 200) }), id); return した('字を直したよ', 前); }
  function 待ちを塗る() {
    var 無音 = 戻し中 ? [] : 無い音(), 無本 = 戻し中 ? [] : 無い本(); 待所.textContent = ''; 待所.hidden = !(待字 || 録中 || 無本.length || 無音.length); if (待所.hidden) return;
    if (録中) { 要('div', '', 待所, 'いま声を録ってるよ。動画に合わせて話しかけてね').setAttribute('role', 'status'); 要('button', 'dg-ボ dg-主', 待所, '⏹ 録り終える').onclick = 録り終える; return; }
    if (待字) { 要('div', '', 待所, 待字.何 === '直' ? '下の欄に、新しい字を打って送ってね' : '下の欄に、入れる字を打って送ってね').setAttribute('role', 'status'); 要('button', 'dg-ボ', 待所, 'やめる').onclick = function () { 待字 = null; 待ちを塗る(); }; return; }
    var 名々 = {}; 無本.concat(無音.filter(function (o) { return !o.声; })).forEach(function (x) { 名々[(素々[x.素] || {}).名 || '？'] = 1; }); 名々 = Object.keys(名々);
    if (名々.length) {
      var 替 = 合わず.length > 0; 要('div', '', 待所, 替 ? '選んだ動画は、前のと長さか形がちがうみたい。これに置きかえる？（' + 合わず.map(function (x) { return x.f.name + ' ' + 秒字(x.r.長さ); }).join('・') + '）' : 無い字() + '（' + 名々.join('・') + '）').setAttribute('role', 'status');
      if (替) 要('button', 'dg-ボ dg-主', 待所, '🔁 これに置きかえる').onclick = 置きかえる;
      要('button', 'dg-ボ' + (替 ? '' : ' dg-主'), 待所, '📂 えらび直す').onclick = えらび直す; 要('button', 'dg-ボ', 待所, '🗑 無い動画を外す').onclick = 無いのを外す;
    }
    if (無音.some(function (o) { return o.声; })) { 要('div', '', 待所, 'この声は残っていないの。録り直してね'); 要('button', 'dg-ボ', 待所, '古い声の帯をかたづける').onclick = function () { var k = 紙; 無い音().filter(function (o) { return o.声; }).forEach(function (o) { k = 芯.消す(k, o.id); }); 置く(k); }; }
  }

  // ================ 声を録る（この端末の中だけ。字にもしない・送らない） ================
  function 録る() {
    if (録中 || !紙.本.length) return; if (戻し中) return 言う('残しておいた動画を出しているよ。少し待ってね'); if (無い本().length) return えらび直す(); 止める(); 言う(''); if (!navigator.mediaDevices || !window.MediaRecorder) return 言う('このブラウザでは声を録れないの。Chrome で開いてね');
    if (道具.マイク.持ち主()) 道具.マイク.離す(); if (秒 >= 全() - 0.3) 秒 = 0;
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (線) {
      if (!見えて) { 線.getTracks().forEach(function (t) { t.stop(); }); return; } var r = new MediaRecorder(線), 片 = [], 始 = 秒, t0 = performance.now(), 私 = 録中 = { 器: r, 線: 線 };
      r.ondataavailable = function (e) { if (e.data && e.data.size) 片.push(e.data); };
      r.onstop = async function () {
        線.getTracks().forEach(function (t) { t.stop(); }); if (録中 === 私) 録中 = null; 待ちを塗る(); 塗る(); var 秒数 = (performance.now() - t0) / 1000, f = new File([new Blob(片, { type: r.mimeType || 'audio/webm' })], '声.webm', { type: r.mimeType || 'audio/webm' }); if (秒数 < 0.4 || !f.size) return 言う('短すぎて録れなかったよ');
        var 調 = await 芯.調べる(f); if (!調.読める) return 言う('録った声が読めなかったよ。もう一度ためしてね'); var 名 = 新しい名(); 素材[名] = f; 素々[名] = { 名: '声', 大きさ: f.size, 長さ: 調.長さ, 種: '音', 音: true }; var k = 芯.音楽を足す(紙, { 素: 名, 始: 丸(始), 大: 1, くり返す: false, 消え: 0, 声: true }); 秒 = 始; 置く(k, k.音楽[k.音楽.length - 1].id); 言う('声を入れたよ。▶ で聞いてみてね'); 端末へ(名);
      };
      r.start(500); 待ちを塗る(); 塗る(); 流す(false, true);
    }, function () { 言う('マイクが使えなかったよ。' + (道具.マイク.直し方 ? String(道具.マイク.直し方() || '') : '')); });
  }
  function 録り終える() { var r = 録中; if (!r) return; 止める(); try { if (r.器.state !== 'inactive') r.器.stop(); } catch (e) { 録中 = null; } }

  // ================ 書き出す ================
  function 書き出す() {
    if (書中 || !紙.本.length) return; if (戻し中) return 言う('残しておいた動画を出しているよ。少し待ってね'); 止める(); 言う(''); if (無い本().length || 無い音().some(function (o) { return !o.声; })) return えらび直す(); if (無い音().length) return 言う('録った声が残っていないの。「古い声の帯をかたづける」を押すか、録り直してね');
    var 合 = new AbortController(), 私 = 書中 = { 合: 合 }; 選 = ''; 長さ中 = false; 待字 = null; 塗る(); 書所.textContent = ''; var 言 = 要('div', '', 書所, '書き出し中だよ。終わるまで画面を閉じないでね'), 棒 = 要('progress', '', 書所), 割 = 要('div', '', 書所, '0%'); 言.setAttribute('role', 'status'); 棒.max = 1; 棒.value = 0; 棒.setAttribute('aria-label', '書き出しの進み');
    var 止 = 要('button', 'dg-ボ', 書所, 'やめる'); 止.onclick = function () { 止.disabled = true; 止.textContent = 'やめているよ…'; 合.abort(); };
    芯.書き出す(紙, 素材, { 合図: 合.signal, 知らせる: function (r) { 棒.value = r; 割.textContent = Math.round(r * 100) + '%'; } }).then(function (出) {
      if (書中 !== 私) { 出.片づける(); return; } 書所.textContent = ''; 要('div', '', 書所, '動画ができたよ、見てみよう！（' + 分秒(出.長さ) + '・' + (出.大きさ / 1e6).toFixed(1) + 'MB）').setAttribute('role', 'status'); var v = 要('video', '', 書所), u = URL.createObjectURL(出.動画); v.controls = true; v.playsInline = true; v.src = u; 私.見用 = { v: v, u: u, 秒: 0 }; if (見えない()) 手放す();
      var 保 = 要('button', 'dg-ボ dg-主', 書所, '📥 端末に保存'), 結 = 要('div', '', 書所); 結.setAttribute('role', 'status'); 保.onclick = function () { 保.disabled = true; 結.textContent = '保存しているよ…'; Promise.resolve(道具.小窓.端末に保存({ 名: 出.名, 中: 出.動画 })).then(function (r) { 保.disabled = false; 結.textContent = r && r.字 || '保存したよ'; }, function (e) { 保.disabled = false; 結.textContent = e && e.message || '保存できなかったよ。もう一度押してみてね'; }); };
      要('button', 'dg-ボ', 書所, '‹ 編集へ戻る').onclick = function () { v.pause(); v.removeAttribute('src'); v.load(); 終わる(); setTimeout(function () { URL.revokeObjectURL(u); 出.片づける(); }, 60000); }; // 保存の途中かもしれないので 少し待ってから 置き場を空ける
    }, function (e) { if (書中 !== 私) return; 終わる(); 言う(e && e.やめた ? '書き出しをやめたよ。またいつでもやり直せるよ' : e && e.わけ || '書き出せなかったよ。もう一度ためしてね'); });
    function 終わる() { 書中 = null; 塗る(); if (見えない()) 手放す(); else 描く(); }
  }

  // ================ ぜんぶ塗る ================
  function 塗る() {
    曲時 = 曲の並び(); var 有る = 紙.本.length > 0, 書 = !!書中; 台.setAttribute('data-書', 書 ? '1' : ''); 空所.hidden = 有る || 書; [見所, 針道, 列, 全字, 帯々].forEach(function (e) { e.hidden = !有る || 書; }); 段.hidden = 書 || !有る; 書所.hidden = !書; if (二) 二.見せる(見えて && !書); if (書) { 長所.hidden = 待所.hidden = true; return; }
    if (読み) 見所.hidden = false; 流ボ.hidden = 書ボ.hidden = 時.hidden = !有る; 書ボ.disabled = !!録中; 列を塗る(); 道を塗る(); 長さを塗る(); 帯を塗る(); 待ちを塗る(); if (録中) 長所.hidden = true; 時を塗る(); 流ボを塗る();
  }

  // ================ 1本の入力欄（名のり） ================
  function 事を(名, する, 戻) { var 言 = window.動画の言葉[名], 候 = !Array.isArray(言); return { 名: 名, 言葉: 候 ? 言.言葉 : 言, 値: 候 ? 言.値 : undefined, する: する, 戻す: 戻 || function (前) { 置く(前); } }; }
  function 忙() { return 書中 ? した('いま書き出しの画面だよ。先に ‹ 編集へ戻る か やめる を押してね') : 録中 ? した('いま声を録っているよ。先に録り終えてね') : null; }
  var 事々 = [
    事を('短く', function (v) { return 長さを変える(-秒数(v), v === '半分に'); }), 事を('長く', function (v) { return 長さを変える(秒数(v)); }), 事を('前へ', function () { return ずらす(-1); }), 事を('後ろへ', function () { return ずらす(1); }),
    事を('字を入れる', function () { if (!紙.本.length) return した('先に動画をえらんでね'); 字を待つ('入', ''); return した('どんな字を入れる？ 次に打った言葉が、そのまま字になるよ'); }), 事を('字を大きく', function () { return 字の大(1); }), 事を('字を小さく', function () { return 字の大(-1); }),
    事を('音楽を小さく', function () { return 音の大('', -1); }), 事を('音楽を大きく', function () { return 音の大('', 1); }), 事を('速く', function () { return 速さを(1); }), 事を('ゆっくり', function () { return 速さを(-1); }), 事を('ここで切る', 切る),
    事を('元に戻す', function () { var 前 = 紙; return 戻す1つ() ? した('1つ前に戻したよ', 前) : した('戻せる物が もう無いよ'); }), 事を('やり直す', function () { var 前 = 紙; return 進む1つ() ? した('戻したのを やり直したよ', 前) : した('やり直す物が無いよ'); }),
    事を('見る', function () { if (!紙.本.length) return した('先に動画をえらんでね'); 見始める(); return した('流すよ'); }), 事を('止める', function () { 止める(); return した('止めたよ'); })
  ];
  事々.forEach(function (x) { var 元 = x.する; x.する = function (v) { return 忙() || 元(v); }; });
  function 当(する) { return { 事: { 名: '動画', する: function () { return 忙() || する(); }, 戻す: function (前) { 置く(前); } }, 値: '' }; }
  var 入れ言 = /(入れ|のせ|載せ|乗せ|書い|書き|出し|付け|つけ|足し|追加|表示)/, 頼み尾 = '(?:し)?(?:て(?:ね|よ|ください|下さい|ほしい|欲しい|くれる|くれない|もらえる|おいて|みて)*|たい|る|よう)?(?:な|です|お願い|お願いします)?[。、!！?？♪\\s]*$', 字の名 = '(?:字幕|文字|字|テロップ|タイトル)';
  var まとめ = window.動画のまとめ({
    紙: function () { return 紙; }, 秒: function () { return 秒; }, 選んだ札: 選んだ札, 今の札: function () { return (今の枠() || {}).id || ''; }, 素長: 素長, 置く: function (k) { 置く(k); }, 本を変える: 本を変える, 字の所: 字の所,
    的の曲: function (k) { var p = 今の枠(), i = p ? k.本.findIndex(function (h) { return h.id === (選んだ札() || p.id); }) : -1; return 芯.札ごとの曲(k)[i] || k.音楽.filter(function (o) { return !o.声; })[0] || null; },
    速さの隣: function (v, d) { var i = 速さ々.indexOf(v); return 速さ々[はさむ((i < 0 ? 2 : i) + d, 0, 速さ々.length - 1)]; }, 事々: function () { return 事々; }, 口: 道具.口, 外へ: 外へ, 言う: 言う, 選びの字: 選びの字, 生きている: 生きている, 続けて: 続けて, 曲を受ける: 曲を受ける, 曲の段を開く: 曲の段を開く
  });
  // 文から 入れる字を取り出す。→ { 文 } ｜ { 待つ } ｜ null
  function 字の頼み(文) {
    var s = 文.trim(), m = /[「『"“”]([\s\S]+?)[」』"“”]([\s\S]*)$/.exec(s); if (m && new RegExp(入れ言.source + 頼み尾).test(m[2])) return { 文: m[1] };
    m = m ? null : new RegExp('^(?:ここに|今の所に|動画に)?[、,\\s]*([\\s\\S]+?)(?:って(?:いう|言う)?|という|と)[、,\\s]*' + 字の名 + 'を?\\s*' + 入れ言.source + 頼み尾).exec(s); if (m) return { 文: m[1] };
    if (!/[「『]/.test(s) && new RegExp(字の名 + 'を?.{0,4}' + 入れ言.source + 頼み尾).test(s) && !/[?？]\s*$/.test(s)) return { 待つ: true }; return null;
  }
  function 直しを見る(s) { return window.動画の字の直し(s, 紙.字.map(function (x) { return x.文; })); }
  // どの字を直すか: 名指し → 選んだ字か 今の所に出ている字（的の字） → 1つだけならそれ
  function 直す的(名) {
    if (名) return 紙.字.filter(function (x) { return x.文 === 名; })[0] || null; var q = 的の字(); return q ? q.物 : 紙.字.length === 1 ? 紙.字[0] : null;
  }
  function 的が無い() { return した(紙.字.length ? 'どの字を直すか 分からなかったの。直したい字を押してから、もう1回言ってね' : 'まだ字が入っていないよ。💬 字 のボタンで入れてね'); }
  function 字を直す(新, 名) { var q = 直す的(名) || (名 && 紙.字.length === 1 ? 紙.字[0] : null); return q ? 待った字('直', q.id, 新) : 的が無い(); }
  // 言葉の表にも ひなたにも 当たらなかった時（チャットが聞く）。→ { 字, 主, する } ｜ null なら いつもどおり話す相手へ
  function 迷い(文) {
    var s = String(文 || '').trim(), 直 = 直しを見る(s), q = 選んだ(), 新 = 直 && 直.迷い || (q && q.種 === '字' && s.length <= 60 && !/[\n?？]/.test(s) ? s : ''); if (!新 || !直す的('')) return null;
    return { 字: '「' + (新.length > 16 ? 新.slice(0, 15) + '…' : 新) + '」は、入れる字のこと？', 主: 'この字に変える', 当: 当(function () { return 字を直す(新, ''); }) };
  }
  function 先に(文) {
    var s = String(文 || '').trim(), 表 = window.打ち分け; if (!s) return null;
    if (待字) { var w = 待字; if (/^(やめる|やめて|やっぱりやめる|キャンセル)$/.test(s)) return 当(function () { 待字 = null; 待ちを塗る(); return した('字を入れるのをやめたよ'); }); return 当(function () { return 待った字(w.何, w.id, s); }); }
    var 直 = 直しを見る(s), ま = まとめ.当てる(s, !!直); if (ま) return 当(ま); if (直 && 直.待つ) return 当(function () { var q = 直す的(''); if (!q) return 的が無い(); 字を待つ('直', q.id); return した('何という字に直す？ 次に打った言葉が、そのまま字になるよ'); }); if (直 && 直.新) return 当(function () { return 字を直す(直.新, 直.前); });
    var j = 字の頼み(s); if (j) return j.待つ ? { 事: 事々[4], 値: '' } : 当(function () { return 字を入れる(j.文); });
    var m = /^[「『"“]([\s\S]+?)[」』"”]([\s\S]+)$/.exec(s), 後, 出; if (m) { var 有字 = 紙.字.filter(function (x) { return x.文 === m[1]; })[0]; if (有字) { 後 = m[2].replace(/^(という|って)?(の)?(字|文字)?(は|を|の)?/, ''); 出 = 表.当てる('字を' + 後, 事々) || 表.当てる(後, 事々); if (出) return 選んでから(有字.id, 出); } return null; }
    m = /^(最初|1番目|一番目|最後|[0-9０-９一二三四五]+(?:本目|つ目|番目|枚目))の?(?:動画|カード)?(?:を|は|の)\s*([\s\S]+)$/.exec(s); if (m) { var n = m[1] === '最初' ? 1 : m[1] === '最後' ? 紙.本.length : +(m[1].normalize('NFKC').replace(/[一二三四五]/, function (c) { return '一二三四五'.indexOf(c) + 1; }).replace(/\D.*$/, '')), h = 紙.本[n - 1]; 出 = 秒の頼み(m[2]) || 表.当てる(m[2], 事々); if (出) return h ? 選んでから(h.id, 出) : 当(function () { return した(紙.本.length ? 'その番の動画は無いよ（いま' + 紙.本.length + '本）' : '先に動画をえらんでね'); }); }
    if (/^(この|今の|選んだ)?(動画|字|文字|音楽|曲|BGM|声|カード|これ)?を?(消して|消す|削除して|削除)(ください|ね)?[。!！]*$/i.test(s)) return 当(function () { return した('消すのは画面のボタンからだよ。選んで 🗑 を押してね'); });
    return 秒の頼み(s);
  }
  function 選んでから(id, 出) { return { 事: { 名: 出.事.名, する: function (v) { var b = 忙(); if (b) return b; 選 = id; var p = 枠(id); if (p && (秒 < p.始 || 秒 >= p.終)) 秒 = p.始; var r = 出.事.する(v); if (!r.前) { 塗る(); 描く(); } return r; }, 戻す: 出.事.戻す }, 値: 出.値 }; }
  function 秒の頼み(s) { var m = /^(?:あと)?(\d+(?:\.\d+)?|[一二三四五六七八九])秒(?:ほど|くらい|ぐらい|だけ)?(短く|縮め|けずっ|削っ|長く|伸ばし|のばし)(?:て|して)?(?:ください|ほしい|ね)?[。!！]*$/.exec(s.normalize('NFKC').replace(/\s/g, '')); if (!m) return null; var n = '一二三四五六七八九'.indexOf(m[1]) + 1 || +m[1], 事 = 事々[/長|伸|の/.test(m[2]) ? 1 : 0]; return { 事: 事, 値: n + '秒' }; }
  function 外へ(文) { // 入れた字・ファイルの名・かぎかっこの中は ひなたへ渡さない
    var s = String(文 || ''); if (/[「」『』"“”]/.test(s)) return false; if (直しを見る(s)) return false; return !紙.字.some(function (j) { var t = String(j.文 || '').trim(); return t && (t === s.trim() || (t.length > 1 && s.indexOf(t) >= 0)); }) && !Object.keys(素々).some(function (k) { var n = String(素々[k].名 || '').replace(/\.[^.]*$/, ''); return n.length > 1 && s.indexOf(n) >= 0; });
  }
  function 選びの字() { var q = 選んだ(); return '動画' + 紙.本.length + '本・全部で' + 秒字(全()) + (q ? '・' + (q.種 === '本' ? (q.番 + 1) + '本目を選んでいる' : q.種 === '字' ? '入れた字を選んでいる' : (q.物.声 ? '声' : '音楽') + 'を選んでいる') : '') + (紙.字.length ? '・字' + 紙.字.length + 'つ' : '') + (紙.音楽.some(function (o) { return !o.声; }) ? '・音楽あり' : ''); }

  戻し約 = 素材を戻す(); 塗る();
  // 道具の2段は 部屋の箱の下に付く。見えている間だけ
  var 部屋箱 = null; function 二を() {
    if (!二) { var 頁 = 親.closest('.土台-ページ'); 部屋箱 = 親.closest('[data-部屋]'); if (!頁) return; 二 = window.道具の2段(道具, 頁, { 名: '動画の道具', 歩: function (向) { if (録中) return; if (向 < 0) 戻す1つ(); else 進む1つ(); }, 外す: 選びをやめる, 題を押した: function (錨) { if (window.作業場の移る) window.作業場の移る(錨); } }); }
    if (部屋箱) 部屋箱.setAttribute('data-二段中', '');
  }
  return {
    受けとる: 受けとる, 見えた: function () { 見えて = true; 二を(); 塗る(); つかみ直す(); }, 隠れた: function () { if (録中) 録り終える(); 見えて = false; if (二) 二.見せる(false); if (部屋箱) 部屋箱.removeAttribute('data-二段中'); 止める(); 待字 = null; 手放す(); },
    名のり: { 見ている: function () { return { 画面: '動画', 選び: 選びの字() }; }, できる事: function () { return 事々; }, 先に: 先に, 外へ: 外へ, 迷い: 迷い }
  };
};
