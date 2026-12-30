// 版139: 返事の下の「📋 セツナへ」の試し（12-30）。使い方:  NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/返事を写す試し.js [写す先]
// ・にせの門と作り話のせりふ。本物の宿・鍵・AI には触らない
// ・見る所: 泡3つが1つにつながる／おしゃべりに出ない／いちばん下の泡に1つ／写す形／写せない端末は文を選んだ窓／3つの幅で下の欄に隠れない
const fs = require('fs'), path = require('path'), 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] || '';
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + String(JSON.stringify(補)).slice(0, 600))); };
process.env.TZ = 'Asia/Tokyo'; const 今 = Date.now(), 時は = n => 今 - 40 * 60e3 + n * 1000, 部 = 'みんな', 子 = '愛莉';
const 行々 = [
  { id: 'w1', だれ: 'けんじ', 文: '仮の宿「木の葉の宿」の案内を直して。\n部屋は2つ。', 部屋: 'API', 道: 'API' },
  { id: 'w2', だれ: '愛莉', 文: '【題】木の葉の宿の案内\n・お湯どころは夕方の鐘のあと\n・お食事は星見の広間', 元: 'w1', 部屋: 'API', 道: 'API' },
  { id: 'w3', だれ: '愛莉', 文: 'しおりは [木の葉の宿しおり](https://example.com/konoha-guide) を見てね。', 部屋: 'API', 道: 'API' },
  { id: 'w4', だれ: '愛莉', 文: '使ったドル: 0.012\nけんじの番: なし', 元: 'w1', 部屋: 'API', 道: 'API' },
  { id: 'w5', だれ: 'けんじ', 文: '今日の天気はどう？', 部屋: 部, 道: 'パソコン' },
  { id: 'w6', だれ: '愛莉', 文: '雲がゆっくり流れていて、窓の外の風もやわらかいよ。'.repeat(5), 元: 'w5', 部屋: 部, 道: 'パソコン' },
  { id: 'w7', だれ: 'けんじ', 文: '小道の石を直して', 部屋: 部, 道: 'パソコン' },
  { id: 'w8', だれ: '愛莉', 文: '**終わったよ**。版: 3.1.4\nけんじの番: 見るだけ', 元: 'w7', 部屋: 部, 道: 'パソコン' },
].map((x, i) => Object.assign(x, { 時: 時は(i * 20) }));
(async () => {
  const { chromium } = require('playwright'), b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox'] });
  const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.webmanifest': 'application/json' };
  const 札たち = p => p.evaluate(() => [...document.querySelectorAll('.awa-届下[data-種=写]')].filter(e => e.offsetParent).map(e => (e.closest('.awa-行') || e.parentElement).textContent.slice(0, 400)));
  const 部屋へ = async (p, 名) => { await p.evaluate(() => { const m = [...document.querySelectorAll('.ch-頭の戻る')].find(e => e.offsetParent); if (m) m.click(); }); await p.waitForTimeout(300); const ok = await p.evaluate(n => { const e = [...document.querySelectorAll('.ch-部屋の行')].find(e => e.getAttribute('data-部屋') === n); if (e) e.click(); return !!e || [...document.querySelectorAll('.ch-部屋の行')].map(e => e.getAttribute('data-部屋') + '|' + e.textContent.slice(0, 20)); }, 名); await p.waitForTimeout(900); return ok; };
  await Promise.all([[390, 800], [820, 1100], [1400, 900]].map(async ([幅, 高]) => {
    const 頭 = 幅 + ': ', ctx = await b.newContext({ viewport: { width: 幅, height: 高 }, serviceWorkers: 'block', timezoneId: 'Asia/Tokyo' }), p = await ctx.newPage(), 誤 = [], 来た = []; p.on('pageerror', e => 誤.push(String(e).slice(0, 200)));
    await p.addInitScript(() => { window.写した = []; window.写せない = false; Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: t => window.写せない ? Promise.reject(new Error('試し')) : (window.写した.push(t), Promise.resolve()) } }); const 元 = document.execCommand; document.execCommand = function (c) { return c === 'copy' && window.写せない ? false : 元.apply(document, arguments); }; });
    await p.route(/.*/, async r => {
      const q = r.request(), u = new URL(q.url()); if (u.hostname !== 'yado.test') return r.abort(); const d = (() => { try { return JSON.parse(q.postData() || '{}') || {}; } catch (e) { return {}; } })();
      if (u.pathname === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
      if (u.pathname === '/_kotae' && d.話) 来た.push(d.話.から); if (u.pathname === '/_kotae') return r.fulfill({ json: d.話 ? { 行々: (+d.話.から || 0) < 今 ? 行々 : [], 今: 今 + 3000 } : { 値: {}, 答え: [], 帳: [] } });
      if (u.pathname === '/_tegami') return r.fulfill({ json: d.様子 ? { 見張り: 1000 } : { 返事: [], 答え: [] } });
      if (u.pathname.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
      let f = path.join(根, decodeURIComponent(u.pathname)); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' });
      return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
    });
    await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(3500);
    await p.evaluate(() => { if (!document.documentElement.hasAttribute('data-話す')) document.querySelector('.土台-灯').click(); }); await p.waitForTimeout(900);
    await p.evaluate(() => { const f = [...document.querySelectorAll('.土台-札')].find(e => /チャット/.test(e.textContent)); if (f) f.click(); }); await p.waitForTimeout(600);
    const 位置 = () => p.evaluate(() => { const 札 = [...document.querySelectorAll('.awa-届下[data-種=写] button')].filter(e => e.offsetParent).pop(); if (!札) return null; const r = 札.getBoundingClientRect(), 欄 = [...document.querySelectorAll('.nyu-欄')].find(e => e.offsetParent), 上 = 欄 ? 欄.getBoundingClientRect().top : innerHeight, e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return { 下: r.bottom, 欄の上: 上, 高: r.height, 右: r.right, 左: r.left, 当たる: e === 札 || 札.contains(e) }; });
    const API札 = () => p.evaluate(() => { const e = [...document.querySelectorAll('button')].filter(e => e.offsetParent && /^🔑/.test(e.textContent.trim())); if (e[0]) e[0].click(); return e.map(x => x.className + '|' + x.textContent); });
    let 入 = await 部屋へ(p, 子); const 鍵札 = await API札(); await p.waitForTimeout(700); if (process.env.MIRU) console.log(幅, 入, 鍵札, 来た, await p.evaluate(() => [...document.querySelectorAll('.awa')].map(e => (e.offsetParent ? '見' : '隠') + e.textContent.slice(0, 40))));
    let 札 = await 札たち(p);
    見る(頭 + '🔑 の部屋: 泡3つに札は1つ・いちばん下の泡に付く', 入 === true && 札.length === 1 && /使ったドル/.test(札[0]), [入, 札, 誤]);
    let 所 = await 位置(); 見る(頭 + '🔑: 札が下の欄に隠れない・指が届く', !!所 && 所.当たる && 所.下 <= 所.欄の上 && 所.左 >= 0 && 所.右 <= 幅, 所); if (先) await p.screenshot({ path: path.join(先, '写す_API_' + 幅 + '.png') });
    const 押す = () => p.locator('.awa-届下[data-種=写] button:visible').last().click({ timeout: 4000 }).catch(e => 誤.push('押せない ' + String(e).slice(0, 120)));
    await 押す(); await p.waitForTimeout(150); const 文 = (await p.evaluate(() => window.写した))[0] || '', 言 = await p.evaluate(() => document.body.innerText.includes('写したよ')), 行 = 文.split('\n');
    見る(頭 + '3つが順に1つにつながる・「・」と改行とリンクが残る', 行[0] === '【愛理からの返事】仮の宿「木の葉の宿」の案内を直して。' && /^🔑 \d+\/\d+ \d\d:\d\d$/.test(行[1]) && 文.includes('\n・お湯どころは夕方の鐘のあと\n・お食事は星見の広間') && 文.includes('木の葉の宿しおり（https://example.com/konoha-guide）') && 文.indexOf('【題】') < 文.indexOf('しおりは') && 文.indexOf('しおりは') < 文.indexOf('使ったドル') && !/セツナへ|写したよ/.test(文), 文);
    見る(頭 + '「写したよ」が出る', 言);
    await p.evaluate(() => { window.写せない = true; }); await 押す(); await p.waitForTimeout(400);
    const 窓 = await p.evaluate(() => { const t = [...document.querySelectorAll('.awa-届下 textarea')].pop(); if (!t) return null; const r = t.getBoundingClientRect(); return { 選: t.selectionEnd - t.selectionStart, 長: t.value.length, 値: t.value, 右: r.right, 高: r.height }; });
    見る(頭 + '写せない時は 文を全部選んだ窓が開く', 窓 && 窓.選 === 窓.長 && 窓.値 === 文 && 窓.右 <= 幅 && 窓.高 > 60, 窓); if (先) await p.screenshot({ path: path.join(先, '写す_窓_' + 幅 + '.png') });
    await p.evaluate(() => { window.写せない = false; }); await p.evaluate(() => { const e = [...document.querySelectorAll('button')].filter(e => e.offsetParent && /^MAX|^Max/.test(e.textContent.trim())); if (e[0]) e[0].click(); }); await p.waitForTimeout(500); 入 = await 部屋へ(p, 子); 札 = await 札たち(p);
    見る(頭 + 'Max の部屋: 報告だけに出る・おしゃべりに出ない', 入 === true && 札.length === 1 && /3\.1\.4/.test(札[0]), [入, 札]); 所 = await 位置(); 見る(頭 + 'Max: 札が下の欄に隠れない', !!所 && 所.当たる && 所.下 <= 所.欄の上, 所);
    await 押す(); await p.waitForTimeout(150); const 二 = (await p.evaluate(() => window.写した)).pop() || ''; 見る(頭 + 'Max の形・太字の印は外す', /^【愛理からの返事】小道の石を直して\nMax \d+\/\d+ \d\d:\d\d\n終わったよ。版: 3\.1\.4\nけんじの番: 見るだけ$/.test(二), 二); if (先) await p.screenshot({ path: path.join(先, '写す_Max_' + 幅 + '.png') });
    見る(頭 + 'まちがいなし', !誤.length, 誤); await ctx.close();
  }));
  await b.close(); console.log(落ち ? '❌ 落ちた ' + 落ち + ' 件' : '✅ ぜんぶ通った'); process.exit(落ち ? 1 : 0);
})();
