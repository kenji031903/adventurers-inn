// 返事の絵（泡 版37〜・チャット 版105〜。12-26 から 塊 チャットの絵。この試しの門には 棚 /_chate が無いので、宿から読む道を見る）の試し（12-26 セツナ）。けんじ「宿のチャットに画像出てないなぁ。前は出してくれてたから」
//   使い方: NODE_PATH=… CHROMIUM=<ブラウザ> node chat-koe/試し/返事の絵の試し.js [写す先か -] [390|330|1280]
// ・にせの門だけ（本物の宿・鍵・箱には触らない）。話も絵も全部ここで作った物
// ・見る事: ①もう入っている返事（絵なしで入った行）にも、写しの 画 から絵が付く ②新しい返事は絵つきで入る ③押すと大きく・めくれる
//   ④口が古い（hibi-9 まで）時は 名前の札になり、押すと書庫が名前で探す ⑤2回目は宿を呼ばない ⑥同じ話が2つ並ばない・読み上げない・はみ出さない
require('./家なし.js'); // 音の元栓: 家をまだ覚えていない宿（前のまま鳴る）で見る
const fs = require('fs'), path = require('path'), 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : '', 組 = process.argv[3] || '';
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + (補 === undefined ? '' : String(JSON.stringify(補))).slice(0, 900))); };
if (!process.env.CHROMIUM) { console.log('（CHROMIUM がないので画面は飛ばした）'); process.exit(0); }
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.mp3': 'audio/mpeg' };
const 絵 = n => fs.readFileSync(path.join(根, 'chat-koe', '絵', n + '.webp')).toString('base64');
const 鍵々 = { '0123456789ab.webp': 'セツナ/立ち_元の色', 'aaaaaaaaaaaa.webp': 'セツナ/ポーズ_手をふる', 'bbbbbbbbbbbb.webp': 'セツナ/立ち_褐色', 'cccccccccccc.webp': 'セツナ/ポーズ_からかう', 'dddddddddddd.webp': 'セツナ/顔' };
const 今 = Date.now(), 前の文 = '【白黒漫画と浮世絵ができたよ】\n\nけんじ、おまたせ〜！ 2つ仕上がったから、上に並べたよ', 新の文 = '【劇画の真顔、できたよ】\n\nけんじ、劇画の真顔も5人そろったよ〜！ 上に並べたから見てみて', 紙の文 = '手順の紙も付けておくね';
const 写し = [
  { だれ: '愛莉', 文: '帳に無い古い話だよ', 時刻ms: 今 - 30 * 60e3, 書いたms: 今 - 30 * 60e3, 来た所: 'VSコード', 続き: '', 種: '愛莉の返事' },
  { だれ: 'けんじ', 文: '絵の進みはどう？', 時刻ms: 今 - 4 * 60e3, 書いたms: 今 - 4 * 60e3, 来た所: 'VSコード', 続き: '', 種: 'けんじの言葉', 画: [{ 鍵: '0123456789ab.webp', 名: 'けんじには付けない.webp', 画像: true }] },
  { だれ: '愛莉', 文: 前の文, 時刻ms: 今 - 20 * 60e3 + 1500, 書いたms: 今 - 20 * 60e3 + 1500, 来た所: 'VSコード', 続き: '', 種: '愛莉の返事', 画: [{ 鍵: '0123456789ab.webp', 名: '見くらべ_白黒2.webp', 画像: true }, { 鍵: 'aaaaaaaaaaaa.webp', 名: '案1_赤い山.webp', 画像: true }, { 鍵: 'bbbbbbbbbbbb.webp', 名: '案2_青い峠と波.webp', 画像: true }, { 鍵: 'cccccccccccc.webp', 名: '案3_雪の夜.webp', 画像: true }] },
  { だれ: '愛莉', 文: 新の文, 時刻ms: 今 - 3 * 60e3, 書いたms: 今 - 3 * 60e3, 来た所: 'VSコード', 続き: '', 種: '愛莉の返事', 画: [{ 鍵: 'dddddddddddd.webp', 名: '見くらべ_劇画.webp', 画像: true }] },
  { だれ: '愛莉', 文: 紙の文, 時刻ms: 今 - 2 * 60e3, 書いたms: 今 - 2 * 60e3, 来た所: 'VSコード', 続き: '', 種: '愛莉の返事', 画: [{ 鍵: 'eeeeeeeeeeee.pdf', 名: '手順.pdf', 画像: false }, { 鍵: '../ずるい.webp', 名: 'ずるい.webp', 画像: true }, { 鍵: 'ffffffffffff.webp', 名: '無い絵.webp', 画像: true }] }
];
(async () => {
  const { chromium } = require('playwright'), b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  for (const [幅, 高] of [[390, 800], [330, 560], [1280, 800]].filter(x => !組 || 組 === String(x[0]))) {
    for (const 口 of ['新しい', '古い']) {
      const N = 幅 + '・口が' + 口 + ': ', 門 = { 読: [], 写: 0, から: [], 書庫: [] }, ctx = await b.newContext({ viewport: { width: 幅, height: 高 }, serviceWorkers: 'block', hasTouch: 幅 < 700 });
      await ctx.addInitScript(行々 => { const k = 'チャットと声/話の帳/行々'; if (!localStorage.getItem(k)) { localStorage.setItem(k, JSON.stringify(行々)); localStorage.setItem('チャットと声/チャット/写しから', JSON.stringify(Date.now() - 10 * 60e3)); } window.__読 = []; const 元 = window.speechSynthesis && window.speechSynthesis.speak; if (元) window.speechSynthesis.speak = function (u) { window.__読.push(String(u && u.text)); }; },
        [{ id: 'tameshi0', だれ: '愛莉', 文: 前の文, 時: 今 - 20 * 60e3, 道: '手紙', 状態: '', 手紙: '', 裏: false, 部屋: '開発' }]);
      await ctx.route(/.*/, async r => {
        const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname), 体 = r.request().postData() || '';
        if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
        if (道 === '/_kotae') { const d = JSON.parse(体 || '{}'); return r.fulfill({ json: d.索引 ? { 本: [['資料室', '宿', '漫画の絵', '棚', '2026-12-26 00:30']] } : { 値: {}, 答え: [], 行々: [], 今: Date.now() } }); }
        if (道 === '/_saki') {
          const する = u.searchParams.get('塊') + '/' + u.searchParams.get('する'), d = JSON.parse(体 || 'null') || {};
          if (する === '根幹/引き出しの写し') { 門.写++; 門.から.push(+d.から || 0); return r.fulfill({ json: { 印: 'i' + 門.写, 行: 写し.filter(x => x.時刻ms >= (+d.から || 0)), つなぎ先: [], 見張り: 1000 } }); }
          if (する === '返事の絵/読む') { 門.読.push(String(d.鍵)); await new Promise(ok => setTimeout(ok, 300)); if (口 === '古い') return r.fulfill({ json: { 道がない: true, 無: true, わけ: 'この口にはまだない道' } }); return r.fulfill({ json: 鍵々[d.鍵] ? { 鍵: d.鍵, 型: 'image/webp', b64: 絵(鍵々[d.鍵]) } : { 無: true, わけ: '絵が無い' } }); }
          if (/^知識の書庫\//.test(する)) { 門.書庫.push(する + ' ' + JSON.stringify(d).slice(0, 120)); return r.fulfill({ json: する === '知識の書庫/木の中' ? { 中: [] } : { 無: true, わけ: '試し' } }); }
          return r.fulfill({ status: 502, json: { わけ: '試し' } });
        }
        if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
        let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
      });
      const p = await ctx.newPage(); p.setDefaultTimeout(6000); const 誤 = []; p.on('pageerror', e => 誤.push(String(e).slice(0, 300)));
      const 話へ = async () => { await p.evaluate(() => { if (!document.documentElement.hasAttribute('data-話す')) { const e = document.querySelector('.土台-灯'); if (e) e.click(); } }); await p.waitForTimeout(500); await p.evaluate(() => { const f = [...document.querySelectorAll('.土台-札')].find(e => /チャット/.test(e.textContent)); if (f) f.click(); }); await p.waitForTimeout(300); if (!(await p.locator('.awa-文:visible').count())) await p.evaluate(() => { const e = document.querySelector('.ch-部屋の行[data-部屋="愛莉"]'); if (e) e.click(); }); await p.waitForTimeout(600); };
      const 写す = async n => { if (先) await p.screenshot({ path: path.join(先, '返事の絵_' + 幅 + '_' + 口 + '_' + n + '.png') }); };
      const 泡々 = () => p.evaluate(() => [...document.querySelectorAll('.awa')].filter(e => e.offsetParent).map(e => { const g = e.querySelector('.awa-画'), 文 = (e.querySelector('.awa-文') || {}).textContent || ''; return { だれ: e.getAttribute('data-名'), 文: 文.slice(0, 14), 枠: g ? [...g.querySelectorAll('.awa-画の枠')].map(c => c.getAttribute('data-様') + ':' + (c.querySelector('img') && c.querySelector('img').naturalWidth > 0 ? '絵' : c.textContent)) : null, 上: g ? g.compareDocumentPosition(e.querySelector('.awa-文')) & 4 ? 1 : 0 : -1, 外: g ? [...g.querySelectorAll('.awa-画の枠')].filter(c => { const q = c.getBoundingClientRect(), w = e.getBoundingClientRect(); return q.left < w.left - 1 || q.right > w.right + 1 || q.right > innerWidth; }).length : 0, 高: g ? [...g.querySelectorAll('.awa-画の枠')].map(c => Math.round(c.getBoundingClientRect().height)) : [] }; }));
      const 幕 = () => p.evaluate(() => { const m = document.querySelector('.部-見る'); if (!m) return null; const i = m.querySelector('img'), r = i.getBoundingClientRect(); return { 絵: i.naturalWidth > 0 && !!i.getAttribute('src'), 印: (i.src || '').slice(-40), 幅: r.width, 高: r.height, 字: m.innerText.replace(/\s+/g, ' '), 外: [...m.querySelectorAll('button')].filter(e => { const q = e.getBoundingClientRect(); return e.offsetParent && (q.left < 0 || q.right > innerWidth + 1 || q.bottom > innerHeight + 1); }).length }; });
      await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(2600); await 話へ(); await p.waitForTimeout(2600); const 見てまわる = async () => { const n = await p.locator('.awa-画').count(); for (let i = n - 1; i >= 0; i--) { await p.evaluate(i => { const e = document.querySelectorAll('.awa-画')[i]; if (e) e.scrollIntoView({ block: 'center' }); }, i); await p.waitForTimeout(700); } await p.waitForTimeout(900); }; await 見てまわる(); await 写す('1話');
      let L = await 泡々(); const 前 = L.filter(x => x.文.startsWith('【白黒漫画')), 新 = L.filter(x => x.文.startsWith('【劇画')), 紙 = L.filter(x => x.文.startsWith('手順の紙')), け = L.filter(x => x.だれ === 'けんじ');
      見る(N + '写しを 36時間さかのぼって聞く（1回目だけ）', 門.から[0] < 今 - 30 * 36e5 && 門.から.slice(1).every(t => t > 今 - 2 * 36e5), 門.から.map(t => Math.round((今 - t) / 60e3)));
      見る(N + '同じ話は1つだけ（前から入っていた行は増えない）', 前.length === 1 && 新.length === 1 && 紙.length === 1, L.map(x => x.文));
      見る(N + '絵は字の上に並ぶ', 前[0] && 前[0].上 === 1 && 新[0] && 新[0].上 === 1, [前[0], 新[0]]);
      見る(N + 'けんじの言葉には付けない', け.length === 1 && け.every(x => !x.枠), け);
      見る(N + 'さかのぼって聞いた古い話は、足さない（絵を当てるだけ）', !L.some(x => x.文.startsWith('帳に無い古い話')), L.map(x => x.文));
      if (口 === '新しい') {
        見る(N + '前から入っていた返事に、4枚の絵が付く', 前[0] && 前[0].枠 && 前[0].枠.join() === '絵:絵,絵:絵,絵:絵,絵:絵', 前[0]);
        見る(N + '新しい返事は、絵1枚つきで入る', 新[0] && 新[0].枠 && 新[0].枠.join() === '絵:絵', 新[0]);
        見る(N + '絵でない物・無い絵は名前の札、ずるい鍵は出さない', 紙[0] && 紙[0].枠 && 紙[0].枠.join() === '札:📎 手順.pdf,札:🖼 無い絵.webp', 紙[0]);
        見る(N + '宿に聞くのは 絵1枚に1回（絵でない物は聞かない）', 門.読.slice().sort().join() === ['0123456789ab.webp', 'aaaaaaaaaaaa.webp', 'bbbbbbbbbbbb.webp', 'cccccccccccc.webp', 'dddddddddddd.webp', 'ffffffffffff.webp'].join(), 門.読);
        await p.locator('.awa-画の枠[data-様="絵"]').nth(1).click(); await p.waitForTimeout(900); let m = await 幕();
        見る(N + '押した絵が大きく見える（2 / 4）', !!m && m.絵 && m.字.includes('2 / 4') && Math.max(m.幅 / 幅, m.高 / 高) > 0.5 && !m.外, m); await 写す('2大きく'); const 印1 = m && m.印;
        if (m) { await p.locator('.部-見る button', { hasText: '›' }).first().click(); await p.waitForTimeout(700); m = await 幕(); 見る(N + '› で次の絵（3 / 4）', !!m && m.絵 && m.字.includes('3 / 4') && m.印 !== 印1, m); 見る(N + '💾 保存 がある', !!m && /保存/.test(m.字), m); await p.locator('.部-見る-閉').click(); await p.waitForTimeout(400); }
        const 数0 = 門.読.length; await p.reload(); await p.waitForTimeout(2600); await 話へ(); await p.waitForTimeout(1500); await 見てまわる(); L = await 泡々();
        const 前2 = L.filter(x => x.文.startsWith('【白黒漫画'));
        見る(N + '開き直しても絵は出る・同じ話は増えない', 前2.length === 1 && 前2[0].枠 && 前2[0].枠.join() === '絵:絵,絵:絵,絵:絵,絵:絵', L);
        見る(N + '2回目は、読めた絵を宿に聞かない（端末の絵の倉から）', 門.読.slice(数0).every(k => k === 'ffffffffffff.webp'), 門.読.slice(数0));
      } else {
        見る(N + '口が古い間は、名前の札で出る（4つ・1つ）', 前[0] && 前[0].枠 && 前[0].枠.join() === '札:🖼 見くらべ_白黒2.webp,札:🖼 案1_赤い山.webp,札:🖼 案2_青い峠と波.webp,札:🖼 案3_雪の夜.webp' && 新[0] && 新[0].枠 && 新[0].枠.join() === '札:🖼 見くらべ_劇画.webp', [前[0], 新[0]]);
        見る(N + '口が古いと分かったら、残りは聞かない', 門.読.length >= 1 && 門.読.length <= 6, 門.読);
        await p.locator('.awa-画の枠[data-様="札"]', { hasText: '見くらべ_劇画' }).first().click(); await p.waitForTimeout(1500);
        const 書 = await p.evaluate(() => { const e = document.querySelector('.土台-ページ[data-ページ="知識の書庫"]'); return { 見: !!(e && !e.hidden && e.offsetParent), 字: e ? e.innerText.replace(/\s+/g, ' ').slice(0, 300) : '' }; });
        見る(N + '名前の札を押すと、書庫が名前で探しに行く', 書.見 || 門.書庫.length > 0, [書, 門.書庫]); await 写す('2札');
      }
      見る(N + '枠の高さは 読む前と同じ（4枚は96・1枚は132）', 前[0] && 前[0].高.every(h => h === 96) && 新[0] && 新[0].高[0] === 132, [前[0] && 前[0].高, 新[0] && 新[0].高]);
      見る(N + '枠は泡と画面からはみ出さない', L.every(x => !x.外), L.filter(x => x.外));
      見る(N + '絵を付けた時に読み上げない', (await p.evaluate(() => (window.__読 || []).filter(t => t.trim()))).length === 0, await p.evaluate(() => window.__読));
      見る(N + 'まちがいなし・⚠ 配線 なし', !誤.length && !(await p.evaluate(() => /⚠ 配線/.test(document.body.innerText))), 誤);
      await ctx.close();
    }
  }
  await b.close(); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.log('❌ 試しが止まった ← ' + String(e && e.stack || e).slice(0, 600)); process.exit(1); });
