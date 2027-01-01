// 棚の声（版1・01-01 完成図の段3: 声も棚の作品の1つ。1枚の札 = 1つのせりふ。前の 塊/作業場の声.js の代わり）
//  ・中身は 声/見本/一覧.json（{見本:[{名,ちがい,日,決め?,音:[{字,列:[声/見本/ の下の音。../ で始まれば 声/ の下]} か {字,読み,子}]}]}）。聞くだけで、宿の声は変わらない
//  ・押すたびに 次の言い方（普段 → ひかえめ → たっぷり）。「これにする」で決めると、次からは それが鳴る。決めは 揃う覚え '棚の声の決め' { 一覧の名: 音の字 | ''（選び直し中） }。音は1つも消さない
//  ・鳴らすのは 窓だけの Audio 1つ。宿の声の口（音の場・音量の測り）は開けず、合図も出さない。鳴り終わったら手放す（前は開いたままになり、聞いた後に宿が重くなった）
//  ・読み = パソコンに作ってもらって覚える声（塊/覚えた声.js の 組 '見本'）。まだ無い時だけ、作って宿の声の口で鳴らす
//  借 = { 変わった(): 道具の列と札の枠を塗る, 決まった(): 棚を並べ直す, 板(): 下の板 }
window.棚の声 = function (道具, 借) {
  var 蔵 = 道具.しまう, 表 = [], 今 = '', 位 = null, 番 = 0, 耳 = null;
  function 知らせ(字) { 道具.知らせ.出す(字); }
  function 道(f) { return '声/' + (/^\.\.\//.test(f) ? f.slice(3) : '見本/' + f); }
  function 見せる字(x) { return String(x.字 || x.文 || '聞く').replace(/^[A-Z] (?=普段の声$)/, ''); }
  // 決めの置き場は 作業場の蔵の1つだけ（ほかの窓から使う時も 同じ物を読み書きする。窓口は 塊/作業場.js）
  var 口 = window.棚の声の決め口; function 決め々() { return (口 ? 口.読む() : 蔵.そろえて読む('棚の声の決め', null)) || {}; }
  function 決め々を(k) { if (口) 口.書く(k); else 蔵.そろえて書く('棚の声の決め', k); 借.決まった(); }
  function 決め(v) { var k = 決め々(), 字 = Object.prototype.hasOwnProperty.call(k, v.名) ? k[v.名] : v.決め || ''; return 字 ? v.音.findIndex(function (x) { return x.字 === 字; }) : -1; }
  function 決める(v, 字) { var k = Object.assign({}, 決め々()); k[v.名] = 字; 決め々を(k); }
  function 探す(鍵) { return 表.find(function (v) { return '声/' + v.名 === 鍵; }) || null; }
  // 一覧の1つ → 棚の品
  function 品に(v) {
    var m = /^(.*?)「(.+)」(?:[:：]\s*(.+))?$/.exec(v.名), 名 = m ? [m[1].trim().replace(/の$/, ''), m[3]].filter(Boolean).join('・') || m[2] : v.名, 字 = 決め(v), 鍵 = '声/' + v.名;
    return { 元: '声', 鍵: 鍵, 種: '声', 名: 名, せりふ: m ? m[2] : v.名, 決: 字 < 0 ? '' : 見せる字(v.音[字]), 時: v.日 ? Date.parse(v.日 + 'T00:00:00+09:00') || 0 : 0, 開く: function () { 押す(鍵); } };
  }
  function 品々(a) { 表 = (a || []).filter(function (v) { return v && v.名 && Array.isArray(v.音) && v.音.length; }); if (今 && !探す(今)) 止める(); return 表.map(品に); }
  var 頼んだ = ''; function 頼む() { var k = JSON.stringify(表); if (k === 頼んだ) return; 頼んだ = k; 道具.覚えた声.頼む('見本', 表.reduce(function (l, v) { return l.concat(v.音.filter(function (x) { return x.読み; }).map(function (x) { return { 文: x.読み, 子: x.子 }; })); }, [])); }

  // ---------- 鳴らす
  function 黙る() { 番++; if (!耳) return; var a = 耳; 耳 = null; a.onended = a.onerror = null; a.pause(); a.removeAttribute('src'); a.load(); }
  function 鳴らせない() { 黙る(); 借.変わった(); 知らせ('鳴らせなかったよ。もう一度押してみてね'); }
  function 流す(列, 許) {
    黙る(); var 私 = 番, 次 = 0, a = 耳 = new Audio(); a.preload = 'auto'; if (許) a.__許 = true; // 使い回さない: 元栓は 止まった物を見張りから外すので、同じ物をまた鳴らすと 途中で黙らせられない
    (function 一つ() {
      if (私 !== 番) return; if (次 >= 列.length) { 黙る(); 借.変わった(); return; }
      a.onended = 一つ; a.onerror = function () { if (私 === 番) 鳴らせない(); }; a.src = 列[次++];
      var r = a.play(); if (r && r.catch) r.catch(function () { if (私 === 番) 鳴らせない(); });
    })();
  }
  function 聞かせる(v, i, 言) {
    var x = v.音[i]; 黙る(); 今 = '声/' + v.名; 位 = i; 借.変わった(); var 私 = 番;
    function まだ() { return 私 === 番; }
    function 始め() {
      if (!まだ()) return; if (道具.マイク.持ち主()) { 知らせ('マイクを使っている間は鳴らせないよ。マイクを止めてから押してね'); return; }
      道具.声.聞いてから(function (許) {
        if (!まだ()) return; if (道具.声.鳴っているか()) 道具.声.さえぎる(); var p = 品に(v), 歌 = 言 || '♪「' + p.せりふ + '」' + (v.音.length > 1 ? 見せる字(x) : '');
        if (x.列) { 知らせ(歌); 流す(x.列.map(道), 許); return; }
        道具.覚えた声.音(x.読み, x.子).then(function (片) {
          if (!まだ()) return; if (片) { 知らせ(歌); 流す(片.map(function (b) { return 'data:audio/mpeg;base64,' + b; }), 許); return; }
          知らせ('作ってるよ…'); return 道具.覚えた声.聞く(x.読み, false, x.子).then(function (r) { if (r !== 'ok') 知らせ('パソコンから声が来なかったよ。パソコンを起こして、もう一度押してみてね'); });
        }).catch(鳴らせない);
      }, function () { 知らせ('音を止めているから鳴らさなかったよ'); });
    }
    // 会話モード（● のマイク）が入ったままだと 鳴った声をマイクが拾う。切ってから鳴らす（12-28）
    if (道具.マイク.持ち主() !== '声で話す') { 始め(); return; }
    道具.掲示板.出す(道具.合図.声の会話, { 止める: true }); 知らせ('会話モードが入ったままだったから、切ってから鳴らすね'); setTimeout(始め, 400);
  }
  function 押す(鍵) { var v = 探す(鍵); if (!v) return; var 同 = 今 === 鍵, 決 = 決め(v); 聞かせる(v, 決 >= 0 ? 決 : 同 && 位 != null ? (位 + 1) % v.音.length : 0); }
  // 止める(): 音を止めて 道具の列も閉じる。開いていなければ何もしない（棚を離れるたびに呼ばれる）
  function 止める() { if (!今) return false; 黙る(); 今 = ''; 位 = null; var 板 = 借.板(true); if (板 && /^声\//.test(板.開か())) 板.閉じる(); return true; }

  // ---------- 道具の列（塊/道具の2段.js の形）
  function 道具の列() {
    var v = 今 && 探す(今); if (!v) return null; var p = 品に(v), 決 = 決め(v);
    return { 鍵: 今, 名: p.名, 並び: [{ 絵: '‹', 題: '戻る', 押す: function () { 止める(); 借.変わった(); } }].concat(v.音.map(function (x, i) { return { 字: 見せる字(x), 印: 位 === i, 押す: function () { 聞かせる(v, i); } }; }), [
      v.音.length < 2 ? null : 決 >= 0 ? { 字: '選び直す', 押す: function () { 決める(v, ''); 知らせ('また' + v.音.length + 'つから選べるよ'); } } :
        位 != null && { 絵: '✓', 字: 'これにする', 主: true, 押す: function () { var x = v.音[位]; 黙る(); 決める(v, x.字); 知らせ('「' + 見せる字(x) + '」に決めたよ。ほかの言い方も残してあるよ'); } },
      v.ちがい && { 絵: 'ⓘ', 字: 'ちがい', 題: '言い方のちがい', 押す: function () { var 板 = 借.板(); if (板.開か() === 今) { 板.閉じる(); return; } 板.開く({ 鍵: 今, 題: p.名, 列: 1, 中: function (箱) { 道具.部品.要('div', '', 箱, v.ちがい).style.cssText = 'padding:4px 6px 10px;font-size:15px;line-height:1.7'; } }); } }
    ]) };
  }
  return { 品々: 品々, 頼む: 頼む, 道具の列: 道具の列, 止める: 止める, 聞かせる: 聞かせる, 決め: 決め, 決める: 決める, 決め々: 決め々, 決め々を: 決め々を, 今: function () { return 今; }, 鳴っているか: function () { return !!耳; } };
};
