// やることと暦の試し（12-26 けんじ「予定はいらないっぽい」→「数分待つみたい」・「やることは入れたあとも編集できるように。押したら直接編集できる感じ」）
//   使い方: NODE_PATH=… CHROMIUM=<ブラウザ> node chat-koe/試し/やることと暦の試し.js [写す先か -] [出る|直す]（組を書くと その組だけ）
// ・にせの門と作り物の字だけ。本物の宿・鍵・AI・Google には触らない
// ・見る所: 出る = カレンダーを開いたまま チャットの札で入れたら、予定もやることも すぐ出る（前は最大5分）。聞き始めが先の古い一覧で消えない
//           直す = 題か期日を押すと その行が欄になる・決める/完了キー/ほかの行を押す で決まる・Esc で元のまま・だめなら元に戻る・□ は今までどおり済み
const fs = require('fs'), path = require('path'), 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : '', 組 = process.argv[3] || '';
if (!process.env.CHROMIUM) { console.log('（CHROMIUM がないので飛ばした）'); process.exit(0); }
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補 === undefined ? '' : 補).slice(0, 700))); };
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.webmanifest': 'application/json' };
process.env.TZ = 'Asia/Tokyo'; // 機械が世界の時刻でも、日にちは日本で数える（朝9時前に1日ずれていた）
const 日の = n => { const d = new Date(Date.now() + n * 864e5); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }, 今日 = 日の(0), 待 = ms => new Promise(f => setTimeout(f, ms));
(async () => {
  const { chromium } = require('playwright'), b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox'] });
  async function 端末(w, h, 指) {
    const 門 = { 呼: [], 月: {}, やる: [{ id: 't1', 題: '作り物の書類を出す', リスト: 'L1', 期日: 日の(2) }, { id: 't2', 題: '作り物の電話をかける', リスト: 'L1', 期日: '' }, { id: 't3', 題: '作り物のとても長いやることの名前で、2行に折り返すかを見るためのもの', リスト: 'L1', 期日: 日の(-1) }], 直: 'よい', 一覧の遅れ: 0, 返し: () => '〔本体へ〕' };
    const ctx = await b.newContext(Object.assign({ viewport: { width: w, height: h }, serviceWorkers: 'block', timezoneId: 'Asia/Tokyo' }, 指 ? { hasTouch: true, isMobile: true, deviceScaleFactor: 2 } : {}));
    await ctx.route(/.*/, async r => {
      const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname);
      if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
      if (道 === '/_kotae') return r.fulfill({ json: { 値: {}, 答え: [], 帳: [], 行々: [], 今: Date.now() } });
      if (道 === '/_saki') {
        const す = u.searchParams.get('塊') + '/' + u.searchParams.get('する'), d = JSON.parse(r.request().postData() || 'null') || {}; 門.呼.push([す, d]);
        if (す === 'チャット/話す') return r.fulfill({ json: { 文: d.会議 ? 門.返し(d) : 'はい', だれ: '奈央' } });
        if (す === 'カレンダー/始め') return r.fulfill({ json: { 済: true, 暦: [{ id: 'omo', 名: '作り物', 色: '#d9442b', 主: true }], 月の予定: { 済: true, 予定: { omo: JSON.parse(JSON.stringify(門.月)) } } } });
        if (す === 'カレンダー/月の予定') { const 中 = JSON.parse(JSON.stringify(門.月)); await 待(300); return r.fulfill({ json: { 済: true, 予定: { omo: 中 } } }); }
        if (す === 'カレンダー/やることの一覧') { const 中 = JSON.parse(JSON.stringify(門.やる)); if (門.一覧の遅れ) await 待(門.一覧の遅れ); return r.fulfill({ json: { 済: true, やること: 中 } }); }
        await 待(200);
        if (す === 'カレンダー/予定を入れる') { (門.月[d.日] = 門.月[d.日] || []).push({ 題: d.題, 時: d.始め, 終: d.終わり, 終日: !d.始め, 場: '', 並: 0, id: 'y' + 門.呼.length, 始ms: 1 }); return r.fulfill({ json: { 済: true } }); }
        if (す === 'カレンダー/やることを足す') { const id = 'n' + 門.呼.length; 門.やる.push({ id, 題: d.題, リスト: 'L1', 期日: d.期日 || '' }); return r.fulfill({ json: { 済: true, id } }); }
        if (す === 'カレンダー/やることを済ませる') { 門.やる = 門.やる.filter(x => x.id !== d.id); return r.fulfill({ json: { 済: true } }); }
        if (す === 'やること/直す') { if (門.直 === '道') return r.fulfill({ json: { 道がない: true, 無: true, わけ: 'この口にはまだない道' } }); if (門.直 === 'だめ') return r.fulfill({ json: { 無: true, わけ: '試しのだめ' } }); const x = 門.やる.find(y => y.id === d.id); if (!x) return r.fulfill({ json: { 無: true, わけ: '無い' } }); if ('題' in d) x.題 = d.題; if ('期日' in d) x.期日 = d.期日; return r.fulfill({ json: { 済: true, 題: x.題, 期日: x.期日 } }); }
        return r.fulfill({ status: 502, json: { わけ: '試し' } });
      }
      if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
      let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html'; if (!f.startsWith(根) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' });
      if (f.endsWith('仕事道具.js')) return r.fulfill({ body: fs.readFileSync(f, 'utf8').replace('}, function (道具) {', '}, function (道具) { window.__画 = 道具.画面;'), contentType: 型['.js'] });
      return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
    });
    await ctx.addInitScript(o => { for (const k in o) if (localStorage.getItem(k) == null) localStorage.setItem(k, JSON.stringify(o[k])); }, { 'チャットと声/鍵': 'tameshi-no-kagi-dake-0000', 'チャットと声/鍵の出どころ': '宿の門' });
    const p = await ctx.newPage(); p.setDefaultTimeout(9000); p.誤 = []; p.on('pageerror', e => p.誤.push(String(e).slice(0, 300)));
    await p.goto('https://yado.test/chat-koe/'); await p.waitForFunction(() => document.documentElement.getAttribute('data-土台') === '開いた' && window.__画, null, { timeout: 40000 }); await p.waitForTimeout(600);
    await p.evaluate(() => __画.ページを見せる('仕事道具')); await p.waitForSelector('.sd-行'); await p.waitForTimeout(1200);
    if (!(await p.evaluate(() => document.querySelector('.sd-や').hasAttribute('data-開く')))) { await p.locator('.sd-やの頭').click(); await p.waitForTimeout(300); }
    return { p, 門 };
  }
  const 写す = async (p, n) => { if (先) await p.screenshot({ path: path.join(先, n + '.png') }); };
  const 行々 = p => p.evaluate(() => [...document.querySelectorAll('.sd-や .sd-行:not([data-済])')].map(r => { const q = r.querySelector('textarea'); return q ? '[編]' + q.value : r.innerText.replace(/\s*\n\s*/g, ' ').trim(); })), 知 = p => p.evaluate(() => document.body.innerText), 暦の字 = p => p.evaluate(() => document.querySelector('.sd-暦の盤').innerText);
  const 直の = 門 => 門.呼.filter(x => x[0] === 'やること/直す').map(x => x[1]), 題を = (p, 字) => p.locator('.sd-や .sd-行の題', { hasText: 字 }).first();

  if (!組 || 組 === '出る') {
    const { p, 門 } = await 端末(390, 844, true); 見る('カレンダーとやることが出ている', (await 行々(p)).length === 3 && !/試しの料理/.test(await 暦の字(p)), await 行々(p));
    await p.evaluate(() => { if (!document.documentElement.hasAttribute('data-話す')) document.querySelector('.土台-灯').click(); }); await p.waitForTimeout(900);
    await p.evaluate(() => { const e = [...document.querySelectorAll('.ch-部屋の行')].find(e => (e.getAttribute('data-部屋') || '') === '奈央' || (e.querySelector('.ch-部屋の名') || e).textContent.trim().startsWith('奈央')); if (e) e.click(); }); await p.waitForTimeout(600);
    門.返し = () => '〔予定｜試しの料理｜' + 今日 + '｜19:00｜20:00｜〕\n〔やること｜試しの芋を買う｜〕\n期日が分からないので、いつまでに買うか教えてくださいね。日にちを決めたら入れますね。';
    await p.locator('.nyu-欄:visible').first().fill('今日19時に試しの料理の予定いれて。やることに試しの芋を買うもいれて'); await p.locator('.nyu-送:visible').first().click(); await p.waitForSelector('.zd-入れる:visible');
    const 話 = await p.evaluate(() => [...document.querySelectorAll('.awa')].filter(e => e.offsetParent).map(e => e.innerText).join('\n')); 見る('札があるのに「日にちを決めたら入れます」と言わない', !/決めたら|教えて/.test(話) && /これで入れていい？/.test(話), 話);
    門.一覧の遅れ = 0; await p.locator('.zd-入れる:visible').click(); await p.waitForFunction(() => /✓ 入れたよ/.test(document.body.innerText)); await p.waitForTimeout(250);
    見る('「入れたよ」と同時に カレンダーに出る', /試しの料理/.test(await 暦の字(p)), (await 暦の字(p)).slice(0, 400)); 見る('「入れたよ」と同時に やることに出る', (await 行々(p)).filter(x => /試しの芋を買う/.test(x)).length === 1, await 行々(p));
    await p.waitForTimeout(1500); 見る('読み直したあとも 1つずつ', ((await 暦の字(p)).match(/試しの料理/g) || []).length === 1 && (await 行々(p)).filter(x => /試しの芋を買う/.test(x)).length === 1, [await 暦の字(p), await 行々(p)]);
    見る('読み直すのは その月を1回だけ', 門.呼.filter(x => x[0] === 'カレンダー/月の予定' && x[1].月 === 今日.slice(0, 7)).length <= 1, 門.呼.map(x => x[0]));
    await p.evaluate(() => { const g = document.querySelector('.土台-灯'); if (document.documentElement.hasAttribute('data-話す') && g) g.click(); }); await p.waitForTimeout(700); await 写す(p, '1_入れた直後');
    // 聞いている間に入った物は、先に聞き始めた古い一覧で消えない
    門.一覧の遅れ = 1500; await p.evaluate(() => [...document.querySelectorAll('.sd-や .部-ボ, .sd-や button')].find(e => /読み直す/.test(e.textContent)).click()); await p.waitForTimeout(200);
    await p.locator('.sd-や .sd-題').fill('試しの二つ目'); await p.locator('.sd-や .sd-題').press('Enter'); await p.waitForTimeout(500); 門.一覧の遅れ = 0; await p.waitForTimeout(1500); 見る('古い一覧が後から着いても 足した物は消えない', (await 行々(p)).filter(x => /試しの二つ目/.test(x)).length === 1, await 行々(p));
    // 足したばかりの物を そのまま済みにできる（足した返事には リストの名が無い）
    await p.locator('.sd-や .sd-行', { hasText: '試しの芋を買う' }).locator('.sd-箱').first().click(); await p.waitForTimeout(700); 見る('足したばかりの物も □ で済みになる', 門.呼.some(x => x[0] === 'カレンダー/やることを済ませる' && x[1].リスト) && !(await 行々(p)).some(x => /試しの芋/.test(x)), 門.呼.slice(-2)); 見る('終わりまで まちがいなし・⚠ 配線なし', !p.誤.length && !/⚠ 配線/.test(await 知(p)), p.誤);
  }
  if (!組 || 組 === '直す') for (const [w, h, 指, 名] of [[360, 740, true, 'スマホ'], [1280, 800, false, 'パソコン']]) {
    const { p, 門 } = await 端末(w, h, 指), 見 = (n, ok, 補) => 見る(名 + ': ' + n, ok, 補); 門.呼.length = 0;
    await 題を(p, '書類').click(); await p.waitForTimeout(200); let L = await 行々(p);
    見('題を押すと その行がそのまま欄になる・ほかの窓は開かない', L[0] === '[編]作り物の書類を出す' && L.length === 3 && await p.evaluate(() => document.activeElement.tagName) === 'TEXTAREA', L); await 写す(p, '2_書き直し中_' + 名);
    const 形 = await p.evaluate(() => { const r = document.querySelector('.sd-行[data-編]'), 面 = r.closest('.yb-面').getBoundingClientRect(), a = [...r.children].map(e => { const q = e.getBoundingClientRect(); return { 右: q.right, 左: q.left, 高: q.height, 字: parseFloat(getComputedStyle(e).fontSize) }; }); return { 面: [面.left, 面.right], a, 巻: document.documentElement.scrollWidth - innerWidth }; });
    見('はみ出さない・指で押せる高さ・字は16px以上（スマホが勝手に大きくしない）', 形.巻 <= 0 && 形.a.every(x => x.左 >= 形.面[0] - 1 && x.右 <= 形.面[1] + 1) && 形.a.slice(1).every(x => x.高 >= 36) && 形.a[1].字 >= 16 && 形.a[2].字 >= 16, 形);
    if (await p.locator('.dm-玉:visible').count()) { await p.locator('.dm-玉:visible').click(); await p.waitForTimeout(400); 見('欄の 🎤 を押しても 書きかけのまま', await p.locator('.sd-行の欄').count() === 1); await p.locator('.sd-行の欄').click(); }
    await p.locator('.sd-行の欄').fill('作り物の書類を2枚出す'); await p.locator('.sd-行の欄').press('Enter'); await p.waitForTimeout(60); L = await 行々(p); 見('完了キーで すぐ変わる', /^作り物の書類を2枚出す/.test(L[0]), L); await p.waitForTimeout(600); 見('変えた所だけ送る', JSON.stringify(直の(門)) === JSON.stringify([{ 題: '作り物の書類を2枚出す', id: 't1', リスト: 'L1' }]), 直の(門));
    門.呼.length = 0; await 題を(p, '電話').click(); await p.locator('.sd-行の期日').fill(日の(5)); await p.locator('.sd-行の決').click(); await p.waitForTimeout(600); L = await 行々(p); 見('期日を足せる', JSON.stringify(直の(門)) === JSON.stringify([{ 期日: 日の(5), id: 't2', リスト: 'L1' }]) && L[1].endsWith(+日の(5).slice(5, 7) + '/' + +日の(5).slice(8)), [直の(門), L]);
    門.呼.length = 0; await p.locator('.sd-行', { hasText: '電話' }).locator('.sd-行の日').click(); await p.waitForTimeout(150); await p.keyboard.press('Escape'); await p.waitForTimeout(200); if (await p.locator('.sd-行の期日').count()) await p.keyboard.press('Escape'); await p.waitForTimeout(200); 見('期日を押しても欄になる・Esc で元のまま', !直の(門).length && !(await p.locator('.sd-行の欄').count()), await 行々(p));
    await 題を(p, '電話').click(); await p.locator('.sd-行の期日').fill(''); await p.locator('.sd-行の決').click(); await p.waitForTimeout(500); 見('期日を消せる', 直の(門).length === 1 && 直の(門)[0].期日 === '' && (await 行々(p))[1] === '作り物の電話をかける', [直の(門), await 行々(p)]);
    門.呼.length = 0; await 題を(p, '電話').click(); await p.locator('.sd-行の欄').fill('作り物の電話を2件かける'); await 題を(p, '長い').click(); await p.waitForTimeout(500); L = await 行々(p); 見('書きかけのまま ほかの行を押すと 前の行は決まって、押した行が1回で欄になる', 直の(門).length === 1 && L[1] === '作り物の電話を2件かける' && /^\[編\]作り物のとても長い/.test(L[2]), L);
    見('長い題は 欄でも全部見える', await p.evaluate(() => { const e = document.querySelector('.sd-行の欄'); return e.scrollHeight <= e.clientHeight + 2; })); await 写す(p, '3_長い題_' + 名);
    // 書いている間に一覧が着く
    await p.locator('.sd-行の欄').fill('打ちかけの字'); 門.やる.push({ id: 't9', 題: 'ほかの端末から来た物', リスト: 'L1', 期日: '' }); await p.evaluate(() => { window.dispatchEvent(new Event('x')); [...document.querySelectorAll('.sd-や button')].find(e => /読み直す/.test(e.textContent)).onclick ? 0 : 0; }); await p.evaluate(() => { const e = [...document.querySelectorAll('.sd-や button')].find(e => /読み直す/.test(e.textContent)); e.click(); }); await p.waitForTimeout(700);
    見('書いている間に一覧が着いても 打っている字は消えない', (await 行々(p)).some(x => x === '[編]打ちかけの字'), await 行々(p)); await p.locator('.sd-行の欄').press('Escape'); await p.waitForTimeout(700); L = await 行々(p); 見('終わったら 着いた分が出る・Esc で題は元のまま', L.some(x => /ほかの端末から/.test(x)) && L.some(x => /^作り物のとても長い/.test(x)), L);
    門.呼.length = 0; await 題を(p, '電話').click(); await p.locator('.sd-行の欄').fill('   '); await p.locator('.sd-行の決').click(); await p.waitForTimeout(300); 見('からっぽにして決めても 消えない・送らない', !直の(門).length && (await 行々(p)).some(x => x === '作り物の電話を2件かける'), await 行々(p));
    for (const [様, 字] of [['だめ', '試しのだめ'], ['道', '宿の受け口がまだ古い']]) { 門.直 = 様; await 題を(p, '電話').click(); await p.locator('.sd-行の欄').fill('変わらないはず'); await p.locator('.sd-行の決').click(); await p.waitForTimeout(500); 見('だめな時は 元に戻って わけが出る（' + 様 + '）', (await 行々(p)).some(x => x === '作り物の電話を2件かける') && new RegExp(字).test(await 知(p)), await 行々(p)); }
    門.直 = 'よい'; 門.呼.length = 0; await 題を(p, '電話').click(); await p.locator('.sd-行の欄').fill('直してすぐ済み'); await p.locator('.sd-行[data-編] .sd-箱').click(); await p.waitForTimeout(900); 見('書きかけのまま □ を押すと、直してから済みになる', 門.呼.map(x => x[0].split('/')[1]).filter(x => x !== 'やることの一覧').join() === '直す,やることを済ませる' && !(await 行々(p)).some(x => /直してすぐ/.test(x)), 門.呼);
    門.呼.length = 0; await p.locator('.sd-行', { hasText: '2枚出す' }).locator('.sd-箱').first().click(); await p.waitForTimeout(600); 見('□ は今までどおり済み（欄にならない）', 門.呼.some(x => x[0] === 'カレンダー/やることを済ませる') && !直の(門).length && !(await p.locator('.sd-行の欄').count()), 門.呼);
    見('終わりまで まちがいなし・⚠ 配線なし', !p.誤.length && !/⚠ 配線/.test(await 知(p)), p.誤);
  }
  await b.close(); console.log(落ち ? '❌ 落ちた ' + 落ち + ' 件' : '✅ ぜんぶ通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.log('❌ まちがい', e); process.exit(1); });
