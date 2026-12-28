// チラシの読みこみ（版1）2026-12-28 セツナ（頼まれた事: 作業場のチラシに、パワポ・ワード・エクセル・PDF を入れて型の土台にする）
//  端末からファイルを1つ選ぶ → この端末の中だけで読む（AI は使わない・外へ送らない）→ 直せる紙に。読むのは 部品「紙の読み取り」、紙にするのは「紙の頁」
//  PDF を読む本体（pdf.js・Apache-2.0）は、PDF を選んだ時だけ 配布元から読む
//  借 = { 紙() → 紙の頁, 絵を置く(Blob, 枚) → Promise({ 名 }), 知(字) }
window.チラシの読みこみ = (function () {
  var 配り = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/', 係 = null, 口 = null, 大きい = 40e6;
  function PDFの係() {
    return 係 || (係 = window.後読み.作る().読む(配り + 'build/pdf.min.js', 'pdfjsLib').then(function (p) {
      return fetch(配り + 'build/pdf.worker.min.js').then(function (r) { if (!r.ok) throw new Error('worker'); return r.blob(); }).then(function (b) { p.GlobalWorkerOptions.workerSrc = URL.createObjectURL(new Blob([b], { type: 'text/javascript' })); return p; });
    }).catch(function () { 係 = null; throw { わけ: 'PDF を読む道具が 届かなかったよ。電波のいい所で もう一度ね' }; }));
  }
  function 選ぶ() { return new Promise(function (ok) { if (口) 口.remove(); 口 = document.createElement('input'); 口.type = 'file'; 口.accept = '.pptx,.docx,.xlsx,.xlsm,.pdf'; 口.className = 'cr-読口'; 口.style.display = 'none'; document.body.appendChild(口); 口.onchange = function () { ok(口.files && 口.files[0] || null); }; 口.click(); }); }
  // → { 名, 文, 注: [字], 元 }
  function 読む(f, 借) {
    if (f.size > 大きい) return Promise.reject({ わけ: 'ファイルが大きすぎるよ（40MB まで）' }); var 名 = String(f.name || '').replace(/\.[^.]+$/, '').replace(/[\\/:*?"<>|`]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 40) || 'チラシ';
    return Promise.all([f.arrayBuffer(), 後読み係.みな(['塊/紙の道具.js', '塊/紙の頁.js', '塊/紙の読み取り.js'])]).then(function (a) { return window.紙の読み取り.読む(new Uint8Array(a[0]), { PDFの係: PDFの係, 文字表: 配り + 'cmaps/' }); }).then(function (紙) {
      var 使 = {}; 紙.頁.forEach(function (p) { p.物.forEach(function (x) { if (x.種 === '絵') 使[x.絵] = 1; }); }); var 名々 = [], 落 = 0;
      return 紙.絵.reduce(function (前, e, i) { return 前.then(function () { if (!使[i]) return; return 借.絵を置く(new Blob([e.中身], { type: e.型 }), 紙.元 === 'PDF' ? 6 : 3).then(function (x) { 名々[i] = x.名; }, function () { 落++; }); }); }, Promise.resolve()).then(function () { var 注 = (紙.注 || []).slice(); if (落) 注.push('この端末で開けない絵が ' + 落 + '枚 抜けているよ'); return { 名: 名, 文: window.紙の頁.頁にする(紙, { 題: 名, 絵の名: function (i) { return 名々[i] || ''; } }), 注: 注, 元: 紙.元 }; });
    });
  }
  return { 選ぶ: 選ぶ, 読む: 読む };
})();
