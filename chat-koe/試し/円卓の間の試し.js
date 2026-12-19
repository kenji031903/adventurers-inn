// 円卓の間の試し（頼み13）。使い方:  node chat-koe/試し/円卓の間の試し.js   （Playwright が要る。NODE_PATH に npm root -g を入れる）
// 見ること: 円卓の間で ケンジが打つ → 愛莉とセツナの2人が同じ列に返す（3人の流れ）／🎤 の入口がある／
//   返事の文が 愛莉・セツナ それぞれの 話し手の行になる／本物の鍵・本物のAIは使わない（見本の宿）
// 1つでも落ちたら終了コード 1
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const 根 = path.resolve(__dirname, '..', '..');
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webmanifest': 'application/json' };
const 鯖 = http.createServer((q, s) => {
  let f = path.join(根, decodeURIComponent(q.url.split('?')[0]));
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { s.statusCode = 404; return s.end(); }
  s.setHeader('Content-Type', 型[path.extname(f)] || 'application/octet-stream'); s.end(fs.readFileSync(f));
});
const 結果 = [];
function 見る(名, ok, 補) { 結果.push({ 名, ok: !!ok }); console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : '  ← ' + (補 || ''))); }

(async () => {
  await new Promise(r => 鯖.listen(0, r));
  const 口 = 'http://localhost:' + 鯖.address().port + '/chat-koe/';
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
  const p = await ctx.newPage(); const 誤 = [];
  p.on('pageerror', e => 誤.push(String(e)));
  await p.goto(口); await p.waitForTimeout(2000);
  見る('読み込み（エラーなし）', 誤.length === 0, 誤.join(' | '));

  // 円卓の間の頁を出す（合図の道が無くても、頁の箱を直接見せる）
  const 開けた = await p.evaluate(() => {
    const 箱 = document.querySelector('.会-箱'); if (!箱) return 'なし';
    const 名札 = [...document.querySelectorAll('button,a,div,span')].find(e => e.children.length === 0 && /円卓の間/.test(e.textContent || '') && e.offsetParent !== null);
    if (名札) 名札.click();
    return 名札 ? '押した' : '札なし';
  });
  await p.waitForTimeout(800);
  見る('円卓の間の頁がある', 開けた !== 'なし', 開けた);
  const 欄 = p.locator('.会-箱 .nyu-欄').first();
  const 欄の数 = await p.locator('.会-箱 .nyu-欄').count();
  見る('円卓の間に入力欄（話す欄）がある', 欄の数 >= 1);
  見る('円卓の間に 🎤（声で書く）の入口がある', await p.locator('.会-箱 .nyu-マ').count() >= 1);
  見る('3人の顔（ケンジ・愛莉・セツナ）が並ぶ', (await p.locator('.会-顔').evaluateAll(l => l.map(e => e.getAttribute('data-だれ')).join(','))) === 'けんじ,愛莉,セツナ');

  // 3人の流れ: ケンジが打つ → 愛莉・セツナが返す
  await p.evaluate(() => { const 箱 = document.querySelector('.会-箱'); const 見える = [...document.querySelectorAll('.nyu-欄')].find(e => 箱.contains(e)); if (見える) 見える.focus(); });
  await p.evaluate(() => { const 箱 = document.querySelector('.会-箱'); const e = 箱.querySelector('.nyu-欄'); e.value = '円卓の試し: 今日の予定を3人で話そう'; e.dispatchEvent(new Event('input', { bubbles: true })); });
  await p.evaluate(() => { const 箱 = document.querySelector('.会-箱'); 箱.querySelector('.nyu-送').click(); });
  await p.waitForTimeout(4500);
  const 行 = await p.locator('.会-箱 .会-行').evaluateAll(l => l.map(e => e.getAttribute('data-だれ')));
  見る('ケンジの言葉が列に出る', 行.includes('けんじ'), JSON.stringify(行));
  見る('愛莉の返事が同じ列に出る', 行.includes('愛莉'), JSON.stringify(行));
  見る('セツナの返事が同じ列に出る', 行.includes('セツナ'), JSON.stringify(行));
  const 吹 = await p.locator('.会-箱 .会-吹[data-待ち]').count();
  見る('返事が来たあと「考え中」が残らない', 吹 === 0, '残り=' + 吹);
  見る('最後までエラーなし', 誤.length === 0, 誤.join(' | '));

  await b.close(); 鯖.close();
  const 落ち = 結果.filter(x => !x.ok);
  console.log('\n' + (落ち.length ? '❌ 落ちた ' + 落ち.length + ' 件 / 全 ' + 結果.length + ' 件' : '✅ 全 ' + 結果.length + ' 件 通った'));
  process.exit(落ち.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
