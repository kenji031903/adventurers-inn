// 売り物の検め（版1）2026-12-28。絵を売りに出す前に 機械が見る所と、売り場ごとの決まりの表。画面も通信も持たない（塊/売り物.js と 塊/発信_売る.js が借りる。node でも読める）
//  ・売り場の決まりは 2026-12-28 に 各社の公式の頁で見た物（Adobe Stock・BOOTH・SUZURI）。変わったら この表だけを直す
//  ・検める(紙, 所, 皆) → [{ 鍵, 名, 状: 'よし'|'確かめ'|'止', わけ }]。止 = 直すまで出せない／確かめ = 機械には分からないので 人が見て「確かめた」を押す
//  ・紙 = 棚の1枚に付く物 { id, 題:{ja,en}, 語:{ja:[],en:[]}, 説明, 幅, 高さ, 印（形の要約）, 元（描いた時の記録）, 確:{…}, 名見:{印, 名:[]}, 出した:{} }
(function (g) {
  var 所々 = {
    adobe: { 名: 'Adobe Stock', 絵: '🅰', 画素: [4e6, 100e6], 題長: 70, 語数: [5, 49], 語が要る: true, 似: 3, 住所: 'https://contributor.stock.adobe.com/' },
    suzuri: { 名: 'SUZURI', 絵: '👕', 画素: [1, 1e9], 題長: 70, 語数: [0, 49], 似: 0, 住所: 'https://suzuri.jp/' },
    booth: { 名: 'BOOTH', 絵: '🛍', 画素: [1, 1e9], 題長: 70, 語数: [0, 49], 似: 3, 住所: 'https://booth.pm/' }
  };
  var 広げる上限 = 1.3, 目当て = 4.06e6; // 足りない分を 引きのばしてよいのは 1.3倍まで（それより上は ぼやけて落ちる）
  // 売り物に使ってよい、と使う決まりを読んで確かめた道具だけ
  var よい道具 = [[/flux-2-klein-4b$/, 'FLUX.2 klein 4B'], [/animagine-xl-4/, 'Animagine XL 4.0']];
  // 題・キーワードに あってはいけない言葉（だれかの名・作品・会社）。全部は書けないので、残りは 言葉を見る係が見る
  var だめ名 = /ジブリ|宮崎駿|ディズニー|ピクサー|ミッキー|ポケモン|ピカチュウ|サンリオ|キティ|ドラえもん|サザエ|アンパンマン|鬼滅|ワンピース|ナルト|ドラゴンボール|ガンダム|エヴァンゲリオン|マリオ|任天堂|スヌーピー|ムーミン|すみっコ|ちいかわ|いらすとや|初音ミク|ゴッホ|ピカソ|モネ|バンクシー|葛飾北斎|アップル社|グーグル|ユニクロ|スターバックス|スタバ|トヨタ|ソニー|disney|pixar|ghibli|miyazaki|pok[eé]mon|pikachu|sanrio|hello kitty|doraemon|nintendo|mario\b|marvel|star wars|harry potter|snoopy|moomin|gundam|van gogh|picasso|monet\b|banksy|hokusai|starbucks|coca.?cola|\bnike\b|adidas|iphone|\bapple\b(?= inc)|google|toyota|\bsony\b/i;
  var 作り方の語 = /\bAI\b|ＡＩ|生成|人工知能|プロンプト|midjourney|stable ?diffusion|\bflux\b|generative|3d ?render|neural|in the style of|(?:さん|先生|作家|画伯)[のっ]?風|高画質|最高品質|masterpiece|best quality/i;
  // Adobe Stock の分け（公式の番号。CSV の Category に入れる）
  var 分け々 = ['動物', '建物', '仕事', '飲み物', '環境', '心のようす', '食べ物', '図・背景の素材', '趣味', '工業', '風景', '暮らし', '人', '草花', '文化・宗教', '科学', '社会の問題', 'スポーツ', '技術', '乗り物', '旅行'];
  function 平(t) { return String(t || '').normalize('NFKC').replace(/\s+/g, ' ').trim(); }
  function 語に(t) { var 見 = {}; return (Array.isArray(t) ? t : String(t || '').split(/[、,，;；\n]/)).map(平).filter(function (x) { var k = x.toLowerCase(); if (!x || 見[k]) return false; 見[k] = 1; return true; }); }
  function 全部の字(紙) { var 題 = 紙.題 || {}, 語 = 紙.語 || {}; return [題.ja, 題.en, (語.ja || []).join(' / '), (語.en || []).join(' / '), 紙.説明].filter(Boolean).join('\n'); }
  function 字の印(t) { var a = 5381, b = 52711; for (var i = 0; i < t.length; i++) { var c = t.charCodeAt(i); a = (a * 33 ^ c) >>> 0; b = (b * 31 + c) >>> 0; } return t.length + '.' + a.toString(36) + '.' + b.toString(36); } // 見た時と同じ字か、だけを分ける印
  function 似ている(a, b) { // 形の要約（16進16字 = 64の点）の ちがう点の数。8つまでは 似た絵
    if (!/^[0-9a-f]{16}$/.test(a || '') || !/^[0-9a-f]{16}$/.test(b || '')) return false; var n = 0;
    for (var i = 0; i < 16; i++) { var x = parseInt(a[i], 16) ^ parseInt(b[i], 16); while (x) { n += x & 1; x >>= 1; } } return n <= 8;
  }
  function 似た物(紙, 皆) { var 英 = 平(紙.元 && 紙.元.英).toLowerCase(); return (皆 || []).filter(function (y) { return y.id !== 紙.id && (似ている(紙.印, y.印) || 英 && 英 === 平(y.元 && y.元.英).toLowerCase()); }); }
  function 出どころの字(x) { return x.種 === '棚' ? '棚の「' + (String(x.メモ || '').replace(/\s+/g, ' ').slice(0, 30) || '題のない絵') + '」' : x.種 === 'リンク' ? 'リンク（' + String(x.元 || '').replace(/^https?:\/\//, '').slice(0, 40) + '）' : x.種 || 'わからない絵'; }
  function 自分の参考(x) { return x.種 === '描いた絵' || (x.種 === '棚' && !!x.印); } // 宿で描いた絵を参考にした物
  // 受け取る時の大きさ → { 幅, 高さ, 倍 } か null（小さすぎる）
  function 大きさ(幅, 高さ, 所) { var 画 = 幅 * 高さ, 下 = 所々[所].画素[0]; if (!画) return null; if (画 >= 下) return { 幅: 幅, 高さ: 高さ, 倍: 1 }; var k = Math.sqrt(目当て / 画); return k > 広げる上限 ? null : { 幅: Math.ceil(幅 * k), 高さ: Math.ceil(高さ * k), 倍: k }; }
  function 検める(紙, 所, 皆, 言語) {
    var 出 = [], S = 所々[所], 確 = 紙.確 || {}, 元 = 紙.元, 題 = 紙.題 || {}, 語 = 紙.語 || {}; 言語 = 所 === 'adobe' && 言語 === 'en' ? 'en' : 'ja';
    function 足(鍵, 名, 状, わけ) { 出.push({ 鍵: 鍵, 名: 名, 状: 状 === '確かめ' && 確[鍵] ? 'よし' : 状, わけ: わけ, 人が見た: 状 === '確かめ' && !!確[鍵] }); }
    if (!元 || !元.模型) 足('道具', '描いた道具', '確かめ', '描いた時の記録が無い絵なの。宿かパソコンで描いた絵で、だれかの絵や画風をまねていない？');
    else { var 良 = よい道具.filter(function (a) { return a[0].test(元.模型); })[0]; 足('道具', '描いた道具', 良 ? 'よし' : '止', 良 ? 良[1] + '（売り物に使える）' : '売り物に使ってよいと確かめていない道具で描いた絵だよ（' + String(元.模型).split('/').pop() + '）'); }
    var よそ = (元 && 元.参考 || []).filter(function (x) { return !自分の参考(x); });
    if (よそ.length) 足('参考', '参考の絵', '確かめ', '参考にした絵: ' + よそ.map(出どころの字).join('・') + '。自分の物か、使ってよいと決まっている物？'); else if (元 && 元.模型) 足('参考', '参考の絵', 'よし', 'ほかの所の絵は使っていない');
    if (元 && 元.手本) 足('子', '宿の子', '確かめ', 元.手本 + ' の絵だよ。いちばん初めの元の絵を 何で作ったか、確かめた？');
    var 大 = 大きさ(+紙.幅, +紙.高さ, 所); 足('大きさ', '大きさ', 大 ? 'よし' : '止', 大 ? (大.倍 > 1 ? '受け取る時に 少しだけ広げる（' + 大.幅 + '×' + 大.高さ + '）' : 大.幅 + '×' + 大.高さ) : S.名 + ' は 400万画素から。この絵は ' + Math.round(紙.幅 * 紙.高さ / 1e4) + '万画素だよ');
    if (S.似) { var 似 = 似た物(紙, 皆).filter(function (y) { return (y.出した || {})[所] || (y.題 || {}).ja; }); 足('似', '似た絵', 似.length >= S.似 ? '止' : 'よし', 似.length >= S.似 ? '似た絵や、同じ言葉から描いた絵が もう' + 似.length + '枚あるよ。' + S.似 + '枚までにしよう' : 似.length ? 'ほかに ' + 似.length + '枚（' + S.似 + '枚まで）' : '無い'); }
    var t = 平(題[言語]), 題わけ = !t ? (言語 === 'en' ? '英語の題がまだ' : '題がまだ') : t.length > S.題長 ? '題が長い（' + t.length + '字。' + S.題長 + '字まで）' : ''; 足('題', '題', 題わけ ? '止' : 'よし', 題わけ || t.length + '字');
    if (S.語が要る) { var n = 語に(語[言語]).length; 足('語', 'キーワード', n < S.語数[0] || n > S.語数[1] ? '止' : 'よし', n < S.語数[0] ? 'あと ' + (S.語数[0] - n) + '個いるよ' : n > S.語数[1] ? n + '個ある。' + S.語数[1] + '個までにしよう' : n + '個'); }
    var 字 = 全部の字(紙), m = だめ名.exec(平(字)) || 作り方の語.exec(平(字)), 言 = !m && 元 && だめ名.exec(平(元.言葉) + ' ' + 平(元.英));
    if (言) 足('名', '入れない言葉', '止', '描いた時の言葉に「' + 言[0] + '」があるよ。だれかの名前や作品を入れて描いた絵は 出せないの'); else if (m) 足('名', '入れない言葉', '止', '「' + m[0] + '」は 題やキーワードに書けないよ'); else if (!字) 足('名', '入れない言葉', '止', '題を書いてから見るね'); else if (!紙.名見 || 紙.名見.印 !== 字の印(字)) 足('名', '入れない言葉', '止', 'まだ見ていないよ。「しまう」を押すと 見るね'); else if ((紙.名見.名 || []).length) 足('名:' + 紙.名見.名.join('・'), '入れない言葉', '確かめ', '「' + 紙.名見.名.join('」「') + '」は 人や会社・作品の名前？ ちがうなら大丈夫'); else 足('名', '入れない言葉', 'よし', '無い');
    return 出;
  }
  function 出せる(列) { return 列.every(function (x) { return x.状 === 'よし'; }); }
  // ---------- Adobe Stock の CSV（見出しは 公式のひな形の Filename, Title, Keywords, Category。UTF-8・5,000行・1MBまで）
  function 欄(v) { v = String(v == null ? '' : v).replace(/\s+/g, ' ').trim(); if (/^[=+\-@]/.test(v)) v = ' ' + v; return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
  function CSVの題(t) { return 平(t).replace(/[^\p{L}\p{N}\p{M}ー々〆 \-]+/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, 70); } // 公式の決まり: 題に 点や かっこなどの記号を入れない
  function CSV(紙々, 言語, 名は) { 言語 = 言語 === 'en' ? 'en' : 'ja'; return ['Filename,Title,Keywords,Category'].concat(紙々.map(function (x) { return [名は(x), CSVの題((x.題 || {})[言語]), 語に((x.語 || {})[言語]).slice(0, 49).map(function (w) { return w.replace(/,/g, ' '); }).join(', '), x.分け >= 1 && x.分け <= 21 ? x.分け : ''].map(欄).join(','); })).join('\r\n') + '\r\n'; }
  function 絵の名(紙) { var h = 0, s = String(紙.id); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return 'yado_' + ('0000000' + h.toString(36)).slice(-7) + '_' + s.replace(/[^A-Za-z0-9]/g, '').slice(-6) + '.jpg'; } // 30字まで・英数字だけ
  function 説明に(紙) { var t = String(紙.説明 || '').trim(); return (t ? t + '\n' : '') + 'AIで描いた絵です。'; } // グッズの売り場の説明には、AIで描いた事を いつも書く
  // ---------- JPEG に 題・キーワード・「生成AIで作った絵」の印（IPTC の決まり）を書きこむ。絵の点は1つも変えない
  function 書きこむ(u, 紙, 言語) { // u = Uint8Array（JPEG） → Uint8Array
    if (u[0] !== 0xFF || u[1] !== 0xD8) return u; 言語 = 言語 === 'en' ? 'en' : 'ja';
    function 守(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }).replace(/[\u0000-\u001f]/g, ' '); }
    var 題 = 守(平((紙.題 || {})[言語])), x = '<?xpacket begin="\uFEFF" id="W5M0MpCehiHzreSzNTczkc9d"?><x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"><rdf:Description rdf:about="" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:Iptc4xmpExt="http://iptc.org/std/Iptc4xmpExt/2008-02-29/" Iptc4xmpExt:DigitalSourceType="http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia">' +
      '<dc:title><rdf:Alt><rdf:li xml:lang="x-default">' + 題 + '</rdf:li></rdf:Alt></dc:title><dc:subject><rdf:Bag>' + 語に((紙.語 || {})[言語]).slice(0, 49).map(function (w) { return '<rdf:li>' + 守(w) + '</rdf:li>'; }).join('') + '</rdf:Bag></dc:subject></rdf:Description></rdf:RDF></x:xmpmeta><?xpacket end="w"?>';
    var 頭 = new TextEncoder().encode('http://ns.adobe.com/xap/1.0/\u0000'), 体 = new TextEncoder().encode(x), 長 = 2 + 頭.length + 体.length; if (長 > 65535) return u;
    var 所 = 2; if (u[2] === 0xFF && u[3] === 0xE0) 所 = 4 + (u[4] << 8 | u[5]); // JFIF の札の後ろへ
    var o = new Uint8Array(u.length + 2 + 長); o.set(u.subarray(0, 所), 0); o[所] = 0xFF; o[所 + 1] = 0xE1; o[所 + 2] = 長 >> 8; o[所 + 3] = 長 & 255; o.set(頭, 所 + 4); o.set(体, 所 + 4 + 頭.length); o.set(u.subarray(所), 所 + 2 + 長); return o;
  }
  var 物 = { 所々: 所々, 分け々: 分け々, 検める: 検める, 出せる: 出せる, 大きさ: 大きさ, 似ている: 似ている, 似た物: 似た物, 語に: 語に, 全部の字: 全部の字, 字の印: 字の印, CSV: CSV, 絵の名: 絵の名, 説明に: 説明に, 書きこむ: 書きこむ };
  if (typeof module === 'object' && module.exports) module.exports = 物; else g.売り物の検め = 物;
})(typeof window === 'undefined' ? globalThis : window);
