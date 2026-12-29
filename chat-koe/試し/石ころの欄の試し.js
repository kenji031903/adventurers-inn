// 石ころの欄の試し（12-29 頼まれた事: 石ころの窓を開いている間、下の入力欄の字を端末の外へ出さない）
//   使い方: NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/石ころの欄の試し.js [スマホ|PC]（分けて同時に走らせられる。ROOT=<前の版の置き場> で前の版でも）
//   にせの門だけ。字はどれも作り話
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const 根 = process.env.ROOT || path.resolve(__dirname, '..', '..'), 組 = process.argv[2] || '', 待 = ms => new Promise(f => setTimeout(f, ms));
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + String(JSON.stringify(補)).slice(0, 500))); };
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml' };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox'] });
  const 開く = async (w, h, o) => {
    o = o || {}; const 指 = o.指 === undefined ? w < 900 : o.指, 通信 = [];
    const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: 指, isMobile: 指, serviceWorkers: 'block' });
    await c.route(/.*/, async r => {
      通信.push(decodeURIComponent(r.request().url().replace(/%(?![0-9a-f]{2})/gi, '%25')) + (r.request().postData() || ''));
      const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort();
      const 道 = decodeURIComponent(u.pathname);
      if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
      if (道 === '/_kotae') return r.fulfill({ json: { 値: {}, 答え: [], 帳: [], 行々: [], 今: 1 } });
      if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
      let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html';
      if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' });
      let 体 = fs.readFileSync(f);
      if (/裏の掲示板\.js$/.test(f)) 体 = String(体).replace('}, function (道具) {', '}, function (道具) { window.__画 = 道具.画面;');
      if (/話の帳\.js$/.test(f)) 体 = String(体).replace('道具.話.預ける(Object.freeze({', 'window.__話 = 道具.話; 道具.話.預ける(Object.freeze({');
      return r.fulfill({ body: 体, contentType: 型[path.extname(f)] || 'application/octet-stream' });
    });
    const p = await c.newPage(); p.誤 = []; p.通信 = 通信; p.c = c;
    p.on('pageerror', e => p.誤.push(String(e).slice(0, 200))); p.setDefaultTimeout(8000);
    await p.goto('https://yado.test/chat-koe/', { timeout: 60000 });
    await p.waitForFunction(() => window.__画 && window.__話 && document.querySelector('.土台-灯'), null, { timeout: 40000 });
    p.チ = async v => { await p.evaluate(v => window.__ykOpen && v ? __ykOpen('話す') : __画.話すを開く(v), v); await 待(420); };
    p.部屋 = async 名 => { await p.evaluate(名 => { const m = [...document.querySelectorAll('.ch-頭の戻る')].find(e => e.getClientRects().length); if (m && !document.querySelector('.ch-部屋の行').getClientRects().length) m.click(); }, 名); await 待(900); await p.evaluate(名 => document.querySelector('.ch-部屋の行[data-部屋="' + 名 + '"]').click(), 名); await 待(700); };
    await 待(2200); await p.チ(true); await p.部屋('愛莉'); return p;
  };
  const 欄 = p => p.locator('.ch-右 .nyu-欄:visible').first(), 送ボ = p => p.locator('.ch-右 .nyu-送:visible').first();
  const 送れる = async (p, 名, 字) => { await 欄(p).fill(字); await 送ボ(p).click(); await 待(500); 見る(名, await p.evaluate(t => JSON.stringify(__話.全部()).includes(t), 字), p.誤); };
  const 窓を = (p, 級) => p.evaluate(級 => document.querySelector('.土台-ページ[data-ページ="石ころ"] ' + 級).click(), 級);
  const 試す = async (p, 名, 字, 方) => {
    p.通信.length = 0; const 前の数 = await p.evaluate(() => __話.全部().length);
    const l = 欄(p); await l.fill(字);
    if (方 === '送') await 送ボ(p).click();
    else if (方 === '貯') await p.locator('.ch-右 .nyu-貯:visible').first().click();
    else await l.press('Control+Enter');
    await 待(350);
    const 状 = await p.evaluate(t => ({
      話数: __話.全部().length, 話に有: !!t && JSON.stringify(__話.全部()).includes(t),
      貯に有: !!t && Object.values(localStorage).some(v => String(v).includes(t)),
      知: document.body.innerText.includes('どこにも送らない')
    }), 字);
    const 残 = await l.inputValue(), 通信に有 = !!字 && p.通信.some(s => s.includes(字));
    const ok = 字 ? (!通信に有 && !状.話に有 && 残 === 字 && !状.貯に有 && 状.知) : (状.話数 === 前の数 && 残 === '');
    見る(名, ok, { 通信に有, 残長: 残.length, ...状 });
  };
  if (組 !== 'PC') {
    const s = await 開く(412, 915); await s.evaluate(() => __画.話すを開く(false)); await s.evaluate(() => __画.ページを見せる('石ころ')); await 待(2200);
    for (const [名, 字, 方] of [['➤', '石ころ秘密1', '送'], ['@愛莉 と ➤', '@愛莉 石ころ秘密2', '送'], ['📥', '石ころ秘密3', '貯'], ['Ctrl+Enter 1回目', '石ころ同じ', '鍵'], ['Ctrl+Enter 2回目', '石ころ同じ', '鍵'], ['空の字', '', '送'], ['長い字', '石'.repeat(4000), '送']]) await 試す(s, 'スマホ: ' + 名 + ' で止まる', 字, 方);
    await 窓を(s, '.wk-閉'); await s.チ(true); await s.部屋('愛莉'); await 送れる(s, 'スマホ: 閉じた後は いつもどおり送れる', '石ころ閉じたあと');
    見る('スマホ: まちがいなし', !s.誤.length, s.誤); await s.c.close();
  }
  if (組 !== 'スマホ') {
    const d = await 開く(1440, 860);
    await d.evaluate(() => { __画.話すを開く(true); __画.ページを見せる('石ころ'); }); await 待(1500);
    見る('PC: チャットと石ころが並んでいる', await d.evaluate(() => document.documentElement.hasAttribute('data-話す')), 0);
    for (const [名, 字, 方] of [['➤', 'PC秘密1', '送'], ['@愛莉 と ➤', '@愛莉 PC秘密2', '送'], ['📥', 'PC秘密3', '貯'], ['Ctrl+Enter', 'PC秘密4', '鍵']]) await 試す(d, 'PC 並べた時: ' + 名 + ' で止まる', 字, 方);
    await d.evaluate(() => __画.話すを開く(false)); await 待(2200); await 試す(d, 'PC チャットを閉じた時: ➤ で止まる', 'PC秘密5', '送');
    await 窓を(d, '.wk-閉'); await d.チ(true); await d.部屋('愛莉'); await 送れる(d, 'PC: 閉じた後は いつもどおり送れる', '石ころ閉じたあと');
    見る('PC: まちがいなし', !d.誤.length, d.誤); await d.c.close();
  }
  await b.close(); console.log(落ち ? '❌ ' + 落ち + 'こ 落ちた' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
