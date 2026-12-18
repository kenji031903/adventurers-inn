// 版6（12-18 ケンジ「＋で写真を送れたり、絵日記に送れたり。スクショは貼りつけ。圧縮してから読む」）: o.荷物 が真のページは ＋ を出す。
//   ＋ → 🖼 写真・スクショ／📔 絵日記へ／📎 ファイル。欄への貼りつけ・落としこみも同じ棚へ。絵は長い辺1600pxのJPEG（1.5MBを超えたら画質を下げる）、絵日記行きは WebP。
//   1回に6つ・1つ5MBまで（宿のサーバーの HONKAN_DRAWER_FILES・FILE_MAX と同じ）。送るときは o.送る(字, 荷) に渡す。棚から消すのは送れたときだけ
// 版5（12-18 ケンジ「声で話すはチャットの●ボタンに。入力欄がマイクに切り替わればいい」）: o.会話 があれば ● を出す。押すと欄と帯を隠して 会場 を貸す。
//   会場に何を描くかは借り手（声で話す）が決め、終わったら 戻す を呼ぶ。欄はこのまま（下書きも消えない）
// 入力欄（版2）: 書く欄はこの塊1つが作る（横）。どのページの欄も、ここの 作る から生まれる
// 版2: 📥 ストック（宿の 引き出しに貯める と同じ。1つ4000字まで、20個まで貯めて、まとめて1回で送る）。
//   送るたびに愛莉が指示書を読み直すので、まとめて1回にすると、その分のトークンが浮く。o.貯める が真のページだけに出る
// 🎤 は 道具.マイク を「録る形」で借りる（止めるまで全部録って、字にして欄に足す）
土台.塊を登録({ 名前: '入力欄', 版: 'v6', 道具: ['入力', 'マイク', 'しまう', '知らせ'], 席: 'なし', 聞く: [], 出す: [] }, function (道具) {
  function 作る(箱, o) {
    o = o || {};
    var 枠 = document.createElement('div'); 枠.className = 'nyu';
    var 欄 = document.createElement('textarea'); 欄.className = 'nyu-欄'; 欄.rows = 1; 欄.placeholder = o.置き文 || '話す';
    var 帯 = document.createElement('div'); 帯.className = 'nyu-帯';
    var マ = document.createElement('button'); マ.className = 'nyu-マ'; マ.textContent = '🎤'; マ.setAttribute('aria-label', '声で書く');
    var 状 = document.createElement('span'); 状.className = 'nyu-状';
    var 送 = document.createElement('button'); 送.className = 'nyu-送'; 送.textContent = '➤'; 送.setAttribute('aria-label', '送る');
    帯.appendChild(マ); 帯.appendChild(状); 帯.appendChild(送);
    var 会 = null, 会場 = null, 会中 = false;
    if (typeof o.会話 === 'function') {
      会 = document.createElement('button'); 会.className = 'nyu-会'; 会.textContent = '●'; 会.setAttribute('aria-label', '声で話す');
      帯.insertBefore(会, マ);
      会場 = document.createElement('div'); 会場.className = 'nyu-会場'; 会場.hidden = true;
      会.onclick = function () { 会話を始める({}); };
    }
    function 会話を始める(追加) {
      if (!会 || 会中) return false;
      if (マの今) マを止める(true);
      会中 = true; 枠.setAttribute('data-会話', '1'); 会場.hidden = false;
      o.会話(会場, function 戻す() { 会中 = false; 枠.removeAttribute('data-会話'); 会場.hidden = true; 会場.textContent = ''; }, 追加 || {});
      return true;
    }
    var 貯 = o.貯める ? 貯めを作る(枠, 帯, 送, o) : null;
    var 荷 = o.荷物 ? 荷を作る(枠, 帯, 欄) : null;
    var 仮 = document.createElement('div'); 仮.className = '土台-仮'; 仮.hidden = true; // 話している間の灰色の字（マイクの口の 仮の字）
    枠.appendChild(欄); 枠.appendChild(仮); 枠.appendChild(帯); if (会場) 枠.appendChild(会場); 箱.appendChild(枠);
    var 仮秒 = document.createElement('div'); 仮秒.className = '土台-仮の秒'; 仮秒.hidden = true; 枠.insertBefore(仮秒, 帯);
    function 仮を見せる(t, 秒) { 仮.textContent = t || ''; 仮.hidden = !t; 仮秒.textContent = t && 秒 ? 秒.文 : ''; 仮秒.hidden = !(t && 秒); }
    if (貯) 枠.insertBefore(貯.棚, 欄);
    if (荷) { 枠.insertBefore(荷.選び, 欄); 枠.insertBefore(荷.並び, 欄); }
    var 下書きの鍵 = '下書き-' + String(o.名前 || 'ふつう');
    欄.value = 道具.しまう.読む(下書きの鍵, '') || '';
    function 高さ() { 欄.style.height = 'auto'; 欄.style.height = Math.min(欄.scrollHeight, Math.round(window.innerHeight * 0.4)) + 'px'; }
    欄.addEventListener('input', function () { 高さ(); 道具.しまう.書く(下書きの鍵, 欄.value); });
    // スマホは Enter で改行、パソコンは Ctrl+Enter で送る
    欄.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' && (ev.ctrlKey || ev.metaKey) && !ev.isComposing) { ev.preventDefault(); 送る(); } });
    function 送る() {
      var v = 欄.value.trim(), 品 = 荷 ? 荷.品() : [];
      if (荷 && 荷.読み中()) { 道具.知らせ.出す('写真を縮めているところ。少し待ってね'); return; }
      if (!v && !品.length) return;
      if (マの今) マを止める(true);
      if (typeof o.送る !== 'function') return;
      if (o.送る(v, 品) === false) return; // 送れなかったときは 欄も棚もそのまま
      欄.value = ''; 道具.しまう.書く(下書きの鍵, ''); 高さ(); if (荷) 荷.空に();
    }
    送.onclick = 送る;
    if (貯) 貯.ためるを押した = function () {
      var v = 欄.value.trim(); if (!v) { 貯.開け閉め(); return; }
      if (貯.足す(v)) { 欄.value = ''; 道具.しまう.書く(下書きの鍵, ''); 高さ(); }
    };
    var マの今 = null, 字待ち = 0;
    function 見た目() { マ.setAttribute('data-光る', マの今 ? '1' : '0'); マ.textContent = マの今 ? '■' : '🎤'; 状.textContent = マの今 ? '🔴 録ってるよ' : 字待ち ? '字にしてるよ…' : ''; }
    function マを止める(送らず) { var m = マの今; マの今 = null; if (m) m.止める(!送らず); 見た目(); }
    マ.onclick = function () {
      if (マの今) { マを止める(false); return; }
      道具.マイク.借りる({
        いつも録る: true, 最長ms: 85000,
        仮の字: function (文, 番, 秒) { 仮を見せる(文, 秒); },
        送りはじめ: function () { 字待ち++; 見た目(); },
        字になった: function (文, わけ) {
          字待ち = Math.max(0, 字待ち - 1); 仮を見せる('');
          if (文) { 欄.value += (欄.value && !/\s$/.test(欄.value) ? ' ' : '') + 文; 高さ(); 道具.しまう.書く(下書きの鍵, 欄.value); }
          else if (わけ) 道具.知らせ.出す('字にできなかったよ（' + わけ + '）');
          見た目();
        },
        長すぎ: function () { 道具.知らせ.出す('85秒になったので、区切って字にするね'); },
        取られた: function () { マの今 = null; 見た目(); }
      }).then(function (m) { マの今 = m; 見た目(); }, function (e) { 道具.知らせ.出す('マイクが開けなかったよ（' + (e && (e.name || e.message) || e) + '）'); });
    };
    高さ(); 見た目();
    return { 欄: 欄, 送る: 送る, 貯め: 貯 ? 貯.外の口 : null, 入れる: function (t) { 欄.value = t; 高さ(); }, マを止める: function () { マを止める(true); }, 会話を始める: 会話を始める };
  }
  // ---- ＋ 荷物（写真・スクショ・ファイル）。中身はこの端末のメモリだけに置き、送ったら手放す（話の帳には名前しか残さない）
  var 荷の最多 = 6, 荷の重さ = 5 * 1024 * 1024, 縮めの長辺 = 1600, 縮めの重さ = 1.5e6;
  function 荷を作る(枠, 帯, 欄) {
    var 品々 = [], 読み = 0, 行き = 'いつもどおり';
    var 足 = document.createElement('button'); 足.className = 'nyu-荷'; 足.textContent = '＋'; 足.setAttribute('aria-label', '写真やファイルを付ける');
    帯.insertBefore(足, 帯.firstChild);
    var 取り = document.createElement('input'); 取り.type = 'file'; 取り.multiple = true; 取り.hidden = true; 帯.appendChild(取り);
    var 選び = document.createElement('div'); 選び.className = 'nyu-荷の選び'; 選び.hidden = true;
    var 並び = document.createElement('div'); 並び.className = 'nyu-荷の並び'; 並び.hidden = true;
    [['🖼 写真・スクショ', 'image/*', 'いつもどおり'], ['📔 絵日記へ', 'image/*', '絵日記'], ['📎 ファイル', '', 'いつもどおり']].forEach(function (x) {
      var b = document.createElement('button'); b.className = 'nyu-荷の選びの札'; b.textContent = x[0];
      b.onclick = function () { 選び.hidden = true; 行き = x[2]; if (x[1]) 取り.setAttribute('accept', x[1]); else 取り.removeAttribute('accept'); 取り.click(); };
      選び.appendChild(b);
    });
    足.onclick = function () { 選び.hidden = !選び.hidden; };
    取り.addEventListener('change', function () { 足す(Array.prototype.slice.call(取り.files || []), 行き); 取り.value = ''; });
    欄.addEventListener('paste', function (ev) {
      var fs = 貼った品(ev && ev.clipboardData); if (!fs.length) return;
      ev.preventDefault(); 足す(fs, 'いつもどおり');
    });
    枠.addEventListener('dragover', function (ev) { if (ev.dataTransfer) ev.preventDefault(); });
    枠.addEventListener('drop', function (ev) { var fs = ev.dataTransfer ? Array.prototype.slice.call(ev.dataTransfer.files || []) : []; if (!fs.length) return; ev.preventDefault(); 足す(fs, 'いつもどおり'); });
    function 足す(fs, 先) {
      fs.forEach(function (f) {
        if (品々.length + 読み >= 荷の最多) { 道具.知らせ.出す('1回に' + 荷の最多 + 'つまでだよ'); return; }
        if (先 === '絵日記' && !/^image\//.test(f.type || '')) { 道具.知らせ.出す('絵日記へは写真だけだよ'); return; }
        読み++; 描く();
        縮める(f, 先).then(function (x) {
          読み--;
          if (!x) { 道具.知らせ.出す((f.name || 'ファイル') + ' は読めなかったよ'); }
          else if (x.b64.length * 0.75 > 荷の重さ) 道具.知らせ.出す(x.名前 + ' は大きすぎるみたい（5MBまで）');
          else 品々.push(x);
          描く();
        }, function () { 読み--; 道具.知らせ.出す((f.name || 'ファイル') + ' は読めなかったよ'); 描く(); });
      });
    }
    function 描く() {
      並び.textContent = ''; 並び.hidden = !品々.length && !読み;
      足.textContent = 品々.length ? '＋' + 品々.length : '＋';
      品々.forEach(function (x, i) {
        var c = document.createElement('div'); c.className = 'nyu-荷の品'; if (x.行き先 === '絵日記') c.setAttribute('data-日記', '1');
        if (x.絵) { var im = document.createElement('img'); im.className = 'nyu-荷の絵'; im.alt = ''; im.src = x.絵; c.appendChild(im); }
        var n = document.createElement('span'); n.className = 'nyu-荷の名'; n.textContent = (x.行き先 === '絵日記' ? '📔 ' : x.絵 ? '' : '📎 ') + x.名前; c.appendChild(n);
        var k = document.createElement('button'); k.className = 'nyu-荷の消'; k.textContent = '✕'; k.setAttribute('aria-label', x.名前 + ' をはずす');
        k.onclick = function () { 品々.splice(i, 1); 描く(); };
        c.appendChild(k); 並び.appendChild(c);
      });
      if (読み) { var w = document.createElement('div'); w.className = 'nyu-荷の品'; w.textContent = '⏳ 縮めてるよ…'; 並び.appendChild(w); }
    }
    return { 選び: 選び, 並び: 並び, 品: function () { return 品々.slice(); }, 読み中: function () { return 読み > 0; }, 空に: function () { 品々 = []; 描く(); } };
  }
  // 貼りつけた中の ファイル（スクショのコピーなど）を取り出す
  function 貼った品(cd) {
    var out = []; if (!cd) return out;
    var its = cd.items ? Array.prototype.slice.call(cd.items) : [];
    its.forEach(function (it) { if (it && it.kind === 'file') { var f = it.getAsFile(); if (f) out.push(f); } });
    if (!out.length && cd.files) out = Array.prototype.slice.call(cd.files);
    return out;
  }
  function b64で読む(blob) {
    return new Promise(function (ok, ng) { var r = new FileReader(); r.onload = function () { var u = String(r.result || ''); ok(u.slice(u.indexOf(',') + 1)); }; r.onerror = function () { ng(r.error); }; r.readAsDataURL(blob); });
  }
  function 絵を開く(f) {
    if (typeof createImageBitmap === 'function') return createImageBitmap(f).then(function (b) { return { 絵: b, w: b.width, h: b.height, 閉じる: function () { try { b.close(); } catch (e) { } } }; });
    return new Promise(function (ok, ng) { var u = URL.createObjectURL(f), im = new Image(); im.onload = function () { ok({ 絵: im, w: im.naturalWidth, h: im.naturalHeight, 閉じる: function () { URL.revokeObjectURL(u); } }); }; im.onerror = function () { URL.revokeObjectURL(u); ng(new Error('絵として開けない')); }; im.src = u; });
  }
  function 描き出す(開, 長辺, 型, 画質) {
    var k = Math.min(1, 長辺 / Math.max(開.w, 開.h, 1)), c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(開.w * k)); c.height = Math.max(1, Math.round(開.h * k));
    var g = c.getContext('2d'); if (型 === 'image/jpeg') { g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); }
    g.drawImage(開.絵, 0, 0, c.width, c.height);
    return new Promise(function (ok) { c.toBlob(function (b) { c.width = c.height = 0; ok(b && b.type === 型 ? b : null); }, 型, 画質); });
  }
  function 縮める(f, 先) {
    var 名 = String(f.name || '').replace(/[\\/:*?"<>|\u0000-\u001f]/g, '_').slice(0, 60);
    var 絵か = /^image\/(jpeg|png|webp|heic|heif|avif|bmp)$/.test(f.type || '');
    if (!絵か) {
      if (先 === '絵日記') return Promise.resolve(null);
      return b64で読む(f).then(function (b) { return { 名前: 名 || 'ファイル', 型: f.type || 'application/octet-stream', b64: b, 行き先: 'いつもどおり', 撮: Number(f.lastModified) || 0 }; });
    }
    return 絵を開く(f).then(function (開) {
      var 型 = 先 === '絵日記' ? 'image/webp' : 'image/jpeg', 拡 = 先 === '絵日記' ? '.webp' : '.jpg';
      var 本 = 描き出す(開, 縮めの長辺, 型, 先 === '絵日記' ? 0.7 : 0.8).then(function (b) {
        if (b && b.size > 縮めの重さ && 型 === 'image/jpeg') return 描き出す(開, 縮めの長辺, 型, 0.6);
        return b;
      });
      return 本.then(function (b) {
        return 描き出す(開, 240, 'image/jpeg', 0.6).then(function (小) {
          開.閉じる();
          if (!b) { if (先 === '絵日記') throw new Error('この端末では絵日記の形（WebP）にできない'); return null; }
          return Promise.all([b64で読む(b), 小 ? b64で読む(小) : '']).then(function (r) {
            return { 名前: (名 || 'スクショ').replace(/\.[^.]*$/, '') + 拡, 型: 型, b64: r[0], 絵: r[1] ? 'data:image/jpeg;base64,' + r[1] : '', 行き先: 先 === '絵日記' ? '絵日記' : 'いつもどおり', 撮: Number(f.lastModified) || Date.now() };
          });
        });
      });
    }).then(function (x) {
      if (x) return x;
      if (先 === '絵日記' || f.size > 荷の重さ) return null; // 開けない絵（HEIC など）は 5MB までならそのまま送る
      return b64で読む(f).then(function (b) { return { 名前: 名 || '写真', 型: f.type, b64: b, 行き先: 'いつもどおり', 撮: Number(f.lastModified) || 0 }; });
    }, function (e) {
      if (先 === '絵日記') { 道具.知らせ.出す(String(e && e.message || '絵日記に置ける形にできなかった')); return null; }
      if (f.size > 荷の重さ) return null;
      return b64で読む(f).then(function (b) { return { 名前: 名 || '写真', 型: f.type, b64: b, 行き先: 'いつもどおり', 撮: Number(f.lastModified) || 0 }; });
    });
  }
  // ---- 📥 ストック（棚）。中身は しまう に残るので、閉じても消えない
  var 貯めの最多 = 20, 貯めの字の上限 = 4000;
  function 貯めを作る(枠, 帯, 送, o) {
    var 鍵 = '貯め-' + String(o.名前 || 'ふつう');
    var 品 = 道具.しまう.読む(鍵, []); if (!Array.isArray(品)) 品 = [];
    var ボ = document.createElement('button'); ボ.className = 'nyu-貯'; ボ.setAttribute('aria-label', 'ストックに入れる');
    帯.insertBefore(ボ, 送);
    var 棚 = document.createElement('div'); 棚.className = 'nyu-棚'; 棚.hidden = true;
    var 並び = document.createElement('div'); 並び.className = 'nyu-棚の並び'; 棚.appendChild(並び);
    var 下 = document.createElement('div'); 下.className = 'nyu-棚の下'; 棚.appendChild(下);
    var まとめ = document.createElement('button'); まとめ.className = 'nyu-まとめ'; 下.appendChild(まとめ);
    var 閉 = document.createElement('button'); 閉.className = 'nyu-棚の閉'; 閉.textContent = '閉じる'; 下.appendChild(閉);
    var 口 = { 棚: 棚, 足す: 足す, 開け閉め: function () { 棚.hidden = !棚.hidden || !品.length; 描く(); }, ためるを押した: null };
    ボ.onclick = function () { if (口.ためるを押した) 口.ためるを押した(); };
    閉.onclick = function () { 棚.hidden = true; };
    まとめ.onclick = function () {
      if (!品.length) return;
      var 送る品 = 品.slice(); 品 = []; 書く(); 棚.hidden = true;
      var 文 = 送る品.map(function (x, i) { return (i + 1) + '. ' + x.字; }).join('\n\n');
      if (typeof o.まとめて送る === 'function') o.まとめて送る(送る品.map(function (x) { return x.字; }), 文);
      else if (typeof o.送る === 'function') o.送る(文);
    };
    function 書く() { 道具.しまう.書く(鍵, 品); 描く(); }
    function 足す(t) {
      if (品.length >= 貯めの最多) { 道具.知らせ.出す('ストックは' + 貯めの最多 + '個までだよ。先にまとめて送ってね'); 棚.hidden = false; 描く(); return false; }
      if (t.length > 貯めの字の上限) { 道具.知らせ.出す('1つ' + 貯めの字の上限 + '字までだよ'); return false; }
      品.push({ 字: t, 時: Date.now() }); 書く(); 道具.知らせ.出す('📥 ストックに入れたよ（' + 品.length + '/' + 貯めの最多 + '）');
      return true;
    }
    function 描く() {
      ボ.textContent = 品.length ? '📥' + 品.length : '📥'; ボ.setAttribute('data-ある', 品.length ? '1' : '0');
      まとめ.textContent = '📤 まとめて送る（' + 品.length + '）'; まとめ.disabled = !品.length;
      並び.textContent = '';
      品.forEach(function (x, i) {
        var 行 = document.createElement('div'); 行.className = 'nyu-棚の品';
        var 字 = document.createElement('span'); 字.className = 'nyu-棚の字'; 字.textContent = (i + 1) + '. ' + x.字;
        var 消 = document.createElement('button'); 消.className = 'nyu-棚の消'; 消.textContent = '✕'; 消.setAttribute('aria-label', (i + 1) + '番を消す');
        消.onclick = function () { 品.splice(i, 1); 書く(); if (!品.length) 棚.hidden = true; };
        行.appendChild(字); 行.appendChild(消); 並び.appendChild(行);
      });
    }
    描く();
    口.外の口 = { 数: function () { return 品.length; }, 足す: 足す };
    return 口;
  }
  道具.入力.預ける(Object.freeze({ 版: 'v4', 作る: 作る }));
});
