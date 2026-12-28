// 作ったもののページ（知識の書庫 版23）の試し。使い方: NODE_PATH=… CHROMIUM=<ブラウザ> node chat-koe/試し/作ったもののページの試し.js [写す先か -]
// ・にせの門だけ。claude.ai へは行かない（押した時に渡したリンクだけを見る）
const fs = require('fs'), path = require('path'), 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : '';
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補 === undefined ? '' : 補).slice(0, 600))); };
if (!process.env.CHROMIUM) { console.log('（CHROMIUM がないので飛ばした）'); process.exit(0); }
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml' };
(async () => {
  const { chromium } = require('playwright'), b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox'] });
  for (const [幅, 高, 小窓, 止] of [[390, 800, true, false], [330, 560, true, true], [1280, 800, false, false]]) {
    const N = 幅 + (小窓 ? ' 小窓' : ' ブラウザ') + (止 ? '・作品箱が開けない時' : '') + ': ', ctx = await b.newContext({ viewport: { width: 幅, height: 高 }, serviceWorkers: 'block', hasTouch: 幅 < 700 });
    await ctx.addInitScript(小窓 => { window.__開いた = []; if (小窓) window.YadoKomado = { getSettings: () => '{}', getSetting: () => null, setSetting: () => true, openChrome: u => { window.__開いた.push(u); return true; }, openOutside: u => { window.__開いた.push(u); return true; } }; else window.open = u => { window.__開いた.push(u); return {}; }; }, 小窓);
    await ctx.route(/.*/, async r => {
      const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname);
      if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
      if (道 === '/_saki' && u.searchParams.get('する') === '木の中' && !止) return r.fulfill({ json: { 中: [{ 名: '見本の棚', 種: '棚', 更新: '2026-12-23 12:00' }] } });
      if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
      let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
    });
    const p = await ctx.newPage(), 誤 = []; p.setDefaultTimeout(6000); p.on('pageerror', e => 誤.push(String(e).slice(0, 300)));
    await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(2500);
    await p.evaluate(() => document.querySelector('.土台-左の品[data-品="知識の書庫/知識の書庫"]').click()); await p.waitForTimeout(1000);
    await p.evaluate(() => [...document.querySelectorAll('.sk button')].find(e => e.offsetParent && /作品箱/.test(e.textContent)).click()); await p.waitForTimeout(900);
    const 行 = p.locator('[data-作ったもの] > *'), 数 = await 行.count();
    見る(N + '6枚が並ぶ', 数 === 6, 数);
    for (let i = 0; i < 数; i++) await 行.nth(i).click();
    const 開 = await p.evaluate(() => window.__開いた);
    見る(N + '押すと、それぞれのページが外で開く', 開.length === 数 && new Set(開).size === 数 && 開.every(u => /^https:\/\/claude\.ai\/artifact\/[A-Za-z0-9]{22}$/.test(u)), 開);
    見る(N + '横にはみ出さない', await p.evaluate(() => { const e = document.querySelector('[data-作ったもの]').getBoundingClientRect(); return e.left >= 0 && e.right <= innerWidth + 1; }));
    if (!止) { 見る(N + '下に作品箱の棚も出る', await p.locator('.sk [data-名="見本の棚"]').count() === 1); await p.evaluate(() => document.querySelector('.sk [data-名="見本の棚"]').click()); await p.waitForTimeout(500); 見る(N + '棚の奥には出ない', await p.locator('[data-作ったもの]').count() === 0); await p.evaluate(() => [...document.querySelectorAll('.sk button')].find(e => e.offsetParent && /もどる/.test(e.textContent)).click()); await p.waitForTimeout(500); }
    見る(N + '止まりがない', !誤.length, 誤);
    if (先) await p.screenshot({ path: path.join(先, '作ったもの_' + 幅 + '.png') });
    await ctx.close();
  }
  await b.close(); console.log(落ち ? '❌ ' + 落ち + 'こ' : '全部〇'); process.exit(落ち ? 1 : 0);
})();
