// 打ち分け 版1（12-28 頼まれた事: 確認モードを、どの画面でも使える1本の入力欄に）: 打った言葉が、いま見ている窓の「できる事」のどれかを 言葉の表だけで決める
//  ・決めるのは 文まるごとが表に当たる時だけ。一部だけの当たり・打ち消し（〜しないで）・問いかけは決めない（null → ひなた → 愛莉）
//  ・できる事 1つ = { 名, 言葉:['もう1枚'…], 値, する(値), 戻す(前) }。言葉の〜は 自由な字の所（'〜を描いて'）。値 = 無し ｜ '字'（自由な字）｜ { たて:['縦長'…], … }（候補と、その言い方）
//  ・画面も通信も持たない。借りるのは チャット（打ち分ける所）と お絵かき（「たてで、水彩で、〜」の頭を読む所）
(function (g) {
  'use strict';
  var 尾 = ['にしてください', 'に変えてください', 'に替えてください', 'でお願いします', 'にしてちょうだい', 'にしてほしい', 'に切り替えて', 'に切り替え', 'で描いてください', 'で描いて', 'で試して', 'で作りたい', 'に変えて', 'に替えて', 'にかえて', 'にしたい', 'にしてね', 'にして', 'でお願い', 'でよろしく', 'でいこう', 'がいいな', 'がいい', 'で', 'に'];
  var 頼む尾 = ['をお願いします', 'お願いします', 'をお願い', 'お願い', 'ください', 'ちょうだい', '描いて', '作って', 'ほしい'];
  var 中身なし = /^(絵|これ|それ|あれ|この絵|その絵|何か|なにか|なんか|さっきの(絵|の)?|前の(絵|の)?|同じの|別の(絵|の)?|違うの|もう1枚)$/;
  function そろえる(s) { return String(s == null ? '' : s).normalize('NFKC').replace(/[\s\u3000]+/g, ' ').trim().replace(/一枚/g, '1枚').replace(/(ね|よ)?[。!！、,〜~♪]+$/, '').trim(); }
  function 字を守る(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function 型(言) { return new RegExp('^' + 字を守る(String(言).normalize('NFKC')).replace(/、|,/g, '[、,\\s]+').replace(/今/g, '(?:今|いま)').replace(/[〜~]/, '(.+?)') + '$'); }
  function 終わりを取る(s, 並) { for (var i = 0; i < 並.length; i++) if (s.length > 並[i].length && s.slice(-並[i].length) === 並[i]) return s.slice(0, -並[i].length).trim(); return s; }
  // 候補の言い方に まるごと当たれば その候補の名
  function 値を当てる(値, s) { s = そろえる(s); var 出 = null; Object.keys(値 || {}).some(function (k) { if ([k].concat(値[k] || []).some(function (y) { y = そろえる(y); return s === y || s === y + '風' || s === y + 'っぽく'; })) 出 = k; return 出; }); return 出; }
  function 候補か(事) { return !!事.値 && typeof 事.値 === 'object'; }
  function 当てる(文, 事々) {
    if (/[?？]\s*$/.test(String(文 || '')) || /\n/.test(String(文 || '').trim())) return null;
    var s = そろえる(文), 出 = null; if (!s || s.length > 200) return null;
    (事々 || []).some(function (事) { // ① 言葉そのまま（値は空）
      return (事.言葉 || []).some(function (言) { if (/[〜~]/.test(言)) return false; var t = 型(言); if (t.test(s) || t.test(終わりを取る(s, 頼む尾))) 出 = { 事: 事, 値: '' }; return 出; });
    });
    if (!出) (事々 || []).some(function (事) { // ② 候補: 「（形は）たて（にして）」
      if (!候補か(事)) return false; var t = s; [事.名].concat(事.言葉 || []).some(function (言) { var m = new RegExp('^' + 字を守る(そろえる(言)) + '[はをも]\\s*').exec(t); if (m) t = t.slice(m[0].length); return m; });
      var v = 値を当てる(事.値, t) || 値を当てる(事.値, 終わりを取る(t, 尾)); if (v) 出 = { 事: 事, 値: v }; return 出;
    });
    if (!出) (事々 || []).some(function (事) { // ③ 自由な字
      return 事.値 === '字' && (事.言葉 || []).some(function (言) { if (!/[〜~]/.test(言)) return false; var m = 型(言).exec(s), 中 = m && m[1].trim(); if (中 && !中身なし.test(中) && !/。/.test(中)) 出 = { 事: 事, 値: 中 }; return 出; });
    });
    return 出;
  }
  // ひなたへ渡す形（名と候補の名だけ。する・戻す や 画面の中の字は渡さない）
  function 渡す形(事々) { return (事々 || []).map(function (事) { return { 名: 事.名, 値: 候補か(事) ? Object.keys(事.値) : 事.値 === '字' ? '字' : '' }; }); }
  // ひなたの答え {名, 値} を できる事と合わせる。表に無い名・候補に無い値は null
  function 受ける(答, 事々) {
    var 事 = 答 && (事々 || []).filter(function (x) { return x.名 === 答.名; })[0]; if (!事) return null; var v = String(答.値 == null ? '' : 答.値).trim();
    if (候補か(事)) return Object.prototype.hasOwnProperty.call(事.値, v) ? { 事: 事, 値: v } : null;
    return 事.値 === '字' ? (v ? { 事: 事, 値: v } : null) : { 事: 事, 値: '' };
  }
  g.打ち分け = { 当てる: 当てる, 値を当てる: 値を当てる, 渡す形: 渡す形, 受ける: 受ける, そろえる: そろえる };
})(window);
