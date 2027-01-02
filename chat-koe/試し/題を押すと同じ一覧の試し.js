// 題を押すと同じ一覧が出る 試し
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const 根 = process.env.R || path.resolve(__dirname, '../..'), 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.webm': 'video/webm', '.png': 'image/png', '.jpg': 'image/jpeg' };
const 先 = ['作業場', '紙', 'スライドとチラシ', '絵', '漫画', '動画', 'サイト', 'キャラクター', '発信', '副業', 'カレンダー'];
(async () => {
  const s = http.createServer((q, r) => {
    let f = path.join(根, decodeURIComponent(q.url.split('?')[0]));
    if (/[\\/]$/.test(f)) f += 'index.html';
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); }
    r.setHeader('content-type', 型[path.extname(f)] || 'application/octet-stream');
    if (f.endsWith('裏の掲示板.js')) return r.end(fs.readFileSync(f, 'utf8').replace('}, function (道具) {', '}, function (道具) { window.__画 = 道具.画面;'));
    r.end(fs.readFileSync(f));
  });
  await new Promise(r => s.listen(0, r));
  const 住所 = 'http://localhost:' + s.address().port + '/chat-koe/?見本=1', 幅 = 390, 高 = 800;
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox'] });
  let 落ち = 0, 基準 = null; const 誤 = [];
  const 見る = (名, 出, 期) => {
    const 同 = JSON.stringify(出) === JSON.stringify(期);
    if (!同) 落ち++;
    console.log((同 ? '✅ ' : '❌ ') + 名 + ' ' + JSON.stringify(出) + (同 ? '' : ' 期待 ' + JSON.stringify(期)));
  };
  try {
    const c = await b.newContext({ viewport: { width: 幅, height: 高 }, hasTouch: true, isMobile: true, serviceWorkers: 'block' });
    const p = await c.newPage(); p.on('pageerror', e => 誤.push(String(e)));
    await p.goto(住所);
    await p.waitForFunction(() => window.__画 && document.querySelector('.土台-灯'), null, { timeout: 30000 });
    await p.waitForTimeout(2200);
    const 戻す = async () => {
      await p.evaluate(() => window.__画.ページを見せる('作業場'));
      await p.waitForTimeout(1000);
      await p.locator(':is(.wk-題[data-移る],.d2-題):visible').last().click();
      await p.locator('.ur-板').first().waitFor({ state: 'visible', timeout: 5000 });
    };
    await 戻す();
    for (const 名 of 先) {
      await p.locator(`.ur-板 button[data-移="${名}"]`).click();
      await p.waitForTimeout(1500);
      const 題 = p.locator(':is(.wk-題[data-移る],.d2-題):visible');
      if (await 題.count() === 0) {
        const 窓 = await p.evaluate(() => [...document.querySelectorAll('[data-窓]')].filter(e => !e.hidden && e.offsetParent !== null).map(e => e.getAttribute('data-ページ')));
        落ち++; console.log('❌ ' + 名 + ' 題なし ' + JSON.stringify(窓));
        await 戻す(); continue;
      }
      await 題.last().click();
      await p.locator('.ur-板').first().waitFor({ state: 'visible', timeout: 5000 });
      const 調 = await p.evaluate(([w, h]) => {
        const 板群 = [...document.querySelectorAll('.ur-板')], 板 = 板群[0];
        if (!板) return { 数: 0 };
        const 並 = [...板.querySelectorAll('button[data-移]')].map(e => e.getAttribute('data-移'));
        const 今 = 板.querySelector('button[aria-current="true"]')?.getAttribute('data-移') || null;
        const r = 板.getBoundingClientRect();
        const 上段 = [...document.querySelectorAll('.d2-上 button')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.left < innerWidth && document.elementsFromPoint(r.left + 8, r.top + r.height / 2).includes(e); }).length;
        return { 上段, 数: 板群.length, 役: 板.getAttribute('role'), 並, 今, 収: r.left >= 0 && r.right <= w && r.bottom <= h };
      }, [幅, 高]);
      if (!基準) 基準 = 調.並; if (['作業場', '絵', 'キャラクター', '副業'].includes(名)) 見る(名 + ' 選ぶ物が上の段に出ている', 調.上段 > 1, true); if (process.env.U0) await p.screenshot({ path: process.env.U0 + '/dai_' + 名 + '.png' });
      見る(名 + ' 板1枚・menu', [調.数, 調.役], [1, 'menu']);
      見る(名 + ' 11こ同じ並び', [調.並?.length, 調.並], [11, 基準]);
      見る(名 + ' 今・画面内', [調.今, 調.収], [名, true]);
    }
    見る('pageerrorなし', 誤, []);
  } finally {
    await b.close(); s.close();
    if (落ち) process.exitCode = 1;
  }
})();
