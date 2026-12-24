// note の記事（いっしょに作る）の試し（12-24）。使い方:  node chat-koe/試し/noteの試し.js        … 芯だけ
//   JSDOM=<jsdom の置き場> node chat-koe/試し/noteの試し.js  … 画面の動きも（見た目は見られない。写す・貼る・直しを戻す・手紙の字まで）
// ・本物の宿・note・相手の子には触らない。文は全部ここで作った物
const fs = require('fs'), path = require('path'), 宿 = path.resolve(__dirname, '..'), 塊 = f => path.join(宿, '塊', f);
const 形 = require(塊('noteの形.js')), 書 = require(塊('書き出し.js')), 芯 = require(塊('文書の直し.js'));
let 落ち = 0; function 見る(名, ok, 補) { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補 === undefined ? '' : 補).slice(0, 900))); }
const 記事 = '# はじめての note\n\nこんにちは。**けんじ**です。\n[ここ](https://example.com/a)を見てね。\n\n## きっかけ\n\n![夕方の海]()\n\n- 一つ\n  - 中\n- 二つ\n\n1. 先\n2. 後\n\n### 小さな **話**\n\n> 引いた言葉\n\n| 品 | 数 |\n|---|---|\n| りんご | 2 |\n\n---\n\nおわり。\n';
{
  const p = 形.分ける(記事), r = 形.noteに(p.本, 書, 芯);
  見る('芯: 題は本文と分かれ、本文に大きすぎる見出しが残らない', p.題 === 'はじめての note' && !/<h1/.test(r.html) && !r.平.includes('はじめての note'), [p.題, r.html]);
  見る('芯: 大見出し・小見出し（太字なし）・太字・リンク・入れ子の箇条・番号・引用・線', ['<h2>きっかけ</h2>', '<h3>小さな 話</h3>', '<strong>けんじ</strong>', '<a href="https://example.com/a">ここ</a>', '<ul><li>一つ<ul><li>中</li></ul></li><li>二つ</li></ul>', '<ol><li>先</li><li>後</li></ol>', '<blockquote><p>引いた言葉</p></blockquote>', '<hr>'].every(x => r.html.includes(x)), r.html);
  見る('芯: 画像は場所の目印に、表は箇条に', r.画像.join() === '夕方の海' && r.html.includes('<p>【ここに画像: 夕方の海】</p>') && r.表 === 1 && !/<table/.test(r.html) && r.html.includes('<strong>りんご</strong><br>数: 2'), r);
  見る('芯: 字だけの形に Markdown の印が残らない', !/\*\*|^#|\]\(/m.test(r.平) && /・一つ\n　・中\n・二つ/.test(r.平) && /1\. 先\n2\. 後/.test(r.平), r.平);
  const 毒 = 形.noteに('<img src=x onerror=1> & [x](javascript:1) "a"', 書, 芯).html; 見る('芯: 文の中のタグは ただの字になる', !/<img|href=/.test(毒) && 毒.includes('&lt;img'), 毒);
  let v = 形.変わった所(記事, 記事, 芯); 見る('芯: 同じなら 直した所なし', !v.length, v);
  v = 形.変わった所(記事, 記事.replace('はじめての note', '2回目の note').replace('おわり。', 'おしまい。').replace('- 二つ\n', '- 二つ\n- 三つ\n').replace('> 引いた言葉\n\n', ''), 芯);
  見る('芯: 題・足した・消した・替えた段が 1つずつ出る', v.map(x => x.種).join() === '題,足,消,直' && v[1].手前 === '- 二つ' && v[1].見出し === 'きっかけ' && v[2].前[0] === '> 引いた言葉' && v[3].後[0] === 'おしまい。', v);
  見る('芯: 記事の住所だけを通す', 形.住所('見て https://note.com/abc/n/n0a1b2c3?x=1#z') === 'https://note.com/abc/n/n0a1b2c3' && !形.住所('https://note.com.evil.test/abc/n/n0a1') && !形.住所('https://example.com/n/n0a1') && !形.住所('javascript:alert(1)'), 0);
  見る('芯: 出す前の見直し（メール・電話・空けた所）', 形.気になる所('a@example.com 090-1234-5678 （ここに旅の話）').length === 3 && !形.気になる所('2026-12-24 の話。1000円で買った。').length, 形.気になる所('2026-12-24 の話'));
}
if (!process.env.JSDOM) { console.log('（JSDOM がないので 画面の動きは飛ばした）'); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0); }

// ---------- 画面の動き（にせの道具。部品 は本物）
const { JSDOM } = require(process.env.JSDOM), 待 = ms => new Promise(f => setTimeout(f, ms));
(async () => {
  function 宿を作る(しまい, そろえ) {
    const d = new JSDOM('<!doctype html><body><div id="台" style="display:flex"></div></body>', { runScripts: 'outside-only', pretendToBeVisual: true, url: 'https://yado.test/chat-koe/' }), w = d.window, 物 = { 知: [], 手紙: [], 開: [], 写: [], そろえ: そろえ || {}, しまい: しまい || {} };
    w.confirm = () => true; w.HTMLElement.prototype.scrollIntoView = function () { }; w.structuredClone = undefined; w.document.queryCommandSupported = () => true;
    w.document.execCommand = 何 => { const e = new w.Event('copy', { bubbles: true, cancelable: true }), 荷 = {}; e.clipboardData = { setData: (k, v) => { 荷[k] = v; } }; w.document.body.dispatchEvent(e); 物.写.push(荷); return true; };
    const 合図 = new Proxy({}, { get: (_, k) => k }), 聞 = {}; let 部品 = null, 頁 = null;
    const 道具 = { 合図, 道: new Proxy({}, { get: (_, k) => k }), 掲示板: { 聞く: (k, f) => (聞[k] = 聞[k] || []).push(f), 出す: (k, v) => { if (k === '文書の手紙') 物.手紙.push(v); (聞[k] || []).forEach(f => f(v)); } }, 知らせ: { 出す: t => 物.知.push(t) }, しまう: { 読む: (k, x) => 物.しまい[k] === undefined || 物.しまい[k] === null ? x : JSON.parse(物.しまい[k]), 書く: (k, v) => { 物.しまい[k] = v == null ? null : JSON.stringify(v); return true; }, そろえて読む: (k, x) => k in 物.そろえ ? 物.そろえ[k] : x, そろえて書く: (k, v) => { 物.そろえ[k] = v; 物.そろえた = (物.そろえた || 0) + 1; } }, 小窓: { ある: () => false, 写す: t => { 物.写.push({ 'text/plain': t }); return Promise.resolve(true); }, 外で開く: u => 物.開.push(u), 設定を読む: () => '' }, 画面: { 一つ窓か: () => false, 板から開く: () => { }, ページを見せる: () => { } }, 人柄: { 雑談: n => n === '愛莉' ? 'やさしい口調' : '' }, 席: { ページ: o => { 頁 = o; return w.document.getElementById('台'); } }, 口: { 呼ぶ: (k, d) => k === '文書を作る' ? Promise.resolve({ 根: 'v:資料室', 段: ['書いたもの'], 名: d.題 + '.md', 版: '1' }) : Promise.resolve({ 無: true }) }, 声: { 止める() { }, 鳴っているか: () => false }, マイク: { 借りる: () => Promise.reject(new Error('なし')) }, 入力: { 声を付ける: () => ({}) } };
    w.土台 = { 塊を登録: (n, f) => { if (n.名前 === '部品') { f(Object.assign({}, 道具, { 部品: { 預ける: x => { 部品 = x; } } })); 道具.部品 = 部品; } else f(道具); } }; w.宿の住所 = f => f;
    const 足す = w.document.head.appendChild.bind(w.document.head); w.document.head.appendChild = e => { if (e.tagName !== 'SCRIPT') return 足す(e); const f = decodeURIComponent(e.getAttribute('src')); 物.読 = (物.読 || []).concat(f); setTimeout(() => { w.eval(fs.readFileSync(path.join(宿, f), 'utf8')); e.onload(); }, 1); return e; };
    ['部品.js', 'いっしょに書く.js'].forEach(f => w.eval(fs.readFileSync(塊(f), 'utf8')));
    物.w = w; 物.合図 = (k, v) => 道具.掲示板.出す(k, v); 物.見えた = () => 頁.見えた(); 物.字 = () => w.document.body.textContent; 物.台 = w.document.getElementById('台');
    物.ボ = 字 => [...w.document.querySelectorAll('button')].filter(b => !b.closest('[hidden]') && (b.textContent.includes(字) || b.title === 字)); 物.押 = async (字, n) => { const b = 物.ボ(字)[n || 0]; if (!b) throw new Error('ボタンがない: ' + 字 + ' / ' + 物.ボ('').map(x => x.textContent).join('|')); b.click(); await 待(40); };
    物.紙 = () => { const 目 = JSON.parse(物.しまい.目次 || '[]')[0]; return 目 && JSON.parse(物.しまい['紙/' + 目.id]); };
    物.返す = async 文 => { const t = 物.手紙[物.手紙.length - 1]; 物.合図('文書の返事', { 行: t.行, 文, だれ: '愛莉' }); await 待(40); };
    物.貼る = async (html, 平) => { const e = new w.Event('paste', { bubbles: true, cancelable: true }); e.clipboardData = { getData: k => k === 'text/html' ? html : 平 }; w.document.querySelector('.ik-貼る').dispatchEvent(e); await 待(40); };
    return 物;
  }
  let q = 宿を作る(); q.見えた(); await 待(80); q.合図('紙を出して', { 新しく: 'note' }); await 待(40);
  見る('新しい記事: 相談の札が出る・note の画面はまだ読まない', q.紙().形 === 'note' && q.ボ('何を書くか相談').length === 1 && q.ボ('流れを作って').length === 1 && !q.ボ('note に出す').length && !(q.読 || []).some(x => /note/.test(x)), q.字().slice(-400));
  await q.押('何を書くか相談'); let 手 = q.手紙[0].文; 見る('手紙: note の決まり（身元・作らない・表なし・相談は長めに）が入る', /note（note.com）に出す記事/.test(手) && /働いている所・本名/.test(手) && /表は note に無い/.test(手) && /200字くらい/.test(手) && /作らない/.test(手), 手);
  await q.返す('どんな人に読んでほしい？'); 見る('相談: 返事が見えて、文書は変わらない', q.字().includes('どんな人に読んでほしい？') && q.紙().文 === '', q.紙().文);
  await q.押('流れを作って'); const 欄 = q.w.document.querySelector('.ik-下 textarea'); 見る('流れ: 欄に入って、「」の中から書ける', 欄.value.startsWith('「」の記事') && 欄.selectionStart === 1, [欄.value, 欄.selectionStart]);
  await q.押('ここまでの話'); 見る('ここまでの話が読める', /けんじ: note に何を書くか相談/.test(q.字()) && /愛莉: どんな人に/.test(q.字())); await q.押('戻る');
  欄.value = '「海」の記事の流れを作って'; await q.押('頼む'); 見る('続きの手紙は短く、note の決まりは1行', q.手紙[1].文.length < 700 && /note の記事（決まりは前と同じ/.test(q.手紙[1].文), q.手紙[1].文); await q.返す('できたよ\n《直し》\n《元》\n《新》\n' + 記事 + '《おわり》');
  見る('返事が紙に入る・画像の場所が見える・名前は題から', q.紙().文.includes('## きっかけ') && /画像の場所: 夕方の海/.test(q.字()) && q.紙().名 === 'はじめての note', [q.紙().名, q.紙().文]);
  await q.押('note に出す'); await 待(80); 見る('出す: 順番の札と 画像の一覧', /題を写して開く/.test(q.字()) && /公開に進む/.test(q.字()) && /🖼 夕方の海/.test(q.字()), q.字().slice(-900));
  await q.押('題を写して開く'); 見る('題を写して、note の新しい記事が開く', q.写.slice(-1)[0]['text/plain'] === 'はじめての note' && q.開.slice(-1)[0] === 'https://note.com/new', [q.写, q.開]);
  await q.押('本文を写す'); const 荷 = q.写.slice(-1)[0]; 見る('本文が 形ごと写る（題は入らない）', /<h2>きっかけ<\/h2>/.test(荷['text/html']) && !/はじめての note/.test(荷['text/html']) && /【ここに画像/.test(荷['text/plain']), 荷);
  const 住 = q.w.document.querySelector('.ik-住所'); 住.value = 'https://example.com/x'; await q.押('出したよ'); 見る('note でない住所は受けない', !q.紙().note, q.紙().note); 住.value = 'https://note.com/abc/n/n0a1b2c3'; await q.押('出したよ'); await 待(60);
  見る('出した形を覚えて、「note と同じ」', q.紙().note.url === 'https://note.com/abc/n/n0a1b2c3' && q.紙().note.文 === q.紙().文 && /note と同じだよ/.test(q.字()), q.紙().note); 見る('書庫にしまっていない紙は 門へ何も書かない', !q.そろえた);
  await q.押('戻る'); 見る('戻ると文書・札は「note と同じ」', q.ボ('note と同じ').length === 1 && /こんにちは/.test(q.字())); 欄.value = 'おわりを変えて'; await q.押('頼む'); await q.返す('いいよ\n《直し》\n《元》\nおわり。\n《新》\nまたね。\n《おわり》'); await q.押('note に直しを戻す'); await 待(60);
  見る('直しを戻す: 変わった段だけが並ぶ', q.w.document.querySelectorAll('[data-戻す]').length === 1 && /またね。/.test(q.字()) && /更新する/.test(q.字()), q.字().slice(-700)); await q.押('記事を開く'); 見る('その記事が開く', q.開.slice(-1)[0] === 'https://note.com/abc/n/n0a1b2c3', q.開);
  { const b = [...q.w.document.querySelector('[data-戻す]').querySelectorAll('button')][0]; b.click(); await 待(30); 見る('直した段だけが写る', q.写.slice(-1)[0]['text/html'] === '<p>またね。</p>', q.写.slice(-1)[0]); }
  // note の方でも直した: 紙の直しは残して、note の直しも入る
  await q.押('note の方でも直した'); const 今 = 形.noteに(形.分ける(記事).本, 書, 芯).html.replace('こんにちは。', 'やあ。').replace('<p>【ここに画像: 夕方の海】</p>', '<figure><img src="https://assets.st-note.com/x.png" alt=""><figcaption>海</figcaption></figure>'); await q.貼る(今, ''); await 待(60);
  見る('くらべる: note で直した所・入れた画像が紙に入り、紙の直しは残る', /やあ。/.test(q.紙().文) && /!\[海\]\(https:\/\/assets\.st-note\.com\/x\.png\)/.test(q.紙().文) && /またね。/.test(q.紙().文) && q.w.document.querySelectorAll('[data-戻す]').length === 1, q.紙().文);
  await q.押('note も直したよ'); await 待(40); 見る('「直したよ」で また同じに', /note と同じだよ/.test(q.字())); await q.押('戻る'); await q.押('しまう'); await 待(40); 見る('書庫にしまうと、住所と出した時だけを ほかの端末へ（字は送らない）', q.そろえた === 1 && JSON.stringify(q.そろえ).length < 200 && q.そろえ.note記事['v:資料室/書いたもの/はじめての note.md'].url.endsWith('n0a1b2c3'), q.そろえ);
  // ほかの端末で同じ本を開く
  const z = 宿を作る({}, q.そろえ); z.合図('一緒に直す', { 段: ['書いたもの'], 名: 'はじめての note.md', 文: q.紙().文, 版: '1' }); await 待(120); 見る('ほかの端末: note の記事と分かる', z.ボ('note に直しを戻す').length === 1, z.字().slice(-300)); await z.押('note に直しを戻す'); await 待(80); 見る('ほかの端末: 今の本文を貼れば くらべられる', /ほかの端末で note に出した/.test(z.字()) && !!z.w.document.querySelector('.ik-貼る')); await z.貼る(形.noteに(形.分ける(q.紙().文.replace('またね。', 'おわり。')).本, 書, 芯).html, ''); await 待(60); 見る('ほかの端末: 変わった段が並ぶ', z.w.document.querySelectorAll('[data-戻す]').length >= 1 && /またね。/.test(z.字()), z.字().slice(-500));
  { const n = 宿を作る(); n.合図('一緒に直す', { 段: ['けんじの書いたもの'], 名: 'noteの下書き_海.md', 文: '# 海の話\n\n【ケンジに聞く: いつ行った？】\n', 版: '1' }); await 待(120); 見る('書庫の「noteの下書き…」は、はじめから note の記事', n.紙().形 === 'note' && n.ボ('note に出す').length === 1, n.字().slice(-300));
    await n.押('note に出す'); await 待(80); 見る('聞きかけの印が残っていたら、出す前に言う', /聞きかけの所が1つ/.test(n.字()), n.字().slice(-600));
    const f = 宿を作る(); f.合図('一緒に直す', { 段: ['日常'], 名: 'note.md', 文: 'あ\n', 版: '1' }); await 待(120); 見る('ふつうの本は 文書のまま', f.紙().形 !== 'note', f.紙().形); }
  // 出した記事を取りこむ
  const y = 宿を作る(); y.見えた(); await 待(80); y.合図('紙を出して', { 新しく: 'note取' }); await 待(100); 見る('取りこむ: 貼る所が出る', !!y.w.document.querySelector('.ik-貼る') && !y.ボ('いっしょに直す').length, y.字().slice(-300));
  await y.貼る('', ''); 見る('取りこむ: 空なら そう言う', /中身が空/.test(y.字()));
  await y.貼る('<meta charset="utf-8"><h1>前に書いた話</h1><div><p>一行目<br>二行目</p><h2>見出し</h2><ul><li><p>あ</p></li><li><p>い</p></li></ul><figure><blockquote><p>引用</p></blockquote><figcaption>本の名</figcaption></figure><figure><a href="https://assets.st-note.com/b.png"><img src="https://assets.st-note.com/a.png"></a><figcaption></figcaption></figure><figure data-src="https://example.com/v" embedded-service="x"><div>x</div></figure><script>alert(1)</script><p><b>太い</b>字</p></div>', '一行目');
  await y.押('いっしょに直す'); await 待(40); const 取 = y.紙(); 見る('取りこむ: 見出し・箇条・引用・画像・埋めこみ・太字ごと 紙になる', 取.文 === '# 前に書いた話\n\n一行目\n二行目\n\n## 見出し\n\n- あ\n- い\n\n> 引用\n> （本の名）\n\n![画像](https://assets.st-note.com/a.png)\n\nhttps://example.com/v\n\n**太い**字\n' && 取.形 === 'note' && 取.note.文 === 取.文, 取.文);
  見る('ふつうの紙には 札も note の決まりも出ない', await (async () => { const k = 宿を作る(); k.見えた(); await 待(80); await k.押('れんしゅうの紙'); const 欄2 = k.w.document.querySelector('.ik-下 textarea'); 欄2.value = 'ここを短く'; await k.押('頼む'); return k.w.document.querySelector('.ik-相').hidden && !/note/.test(k.手紙[0].文); })());
  console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.log('❌ 止まった', e); process.exit(1); });
