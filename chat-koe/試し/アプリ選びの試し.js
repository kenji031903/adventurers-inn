// 📲 入っているアプリから選ぶ（部品 アプリ選び）の試し（12-23）。使い方:  NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/アプリ選びの試し.js [写す先]
// にせの小窓の橋だけ。字の濃さ（地との明るさの差）を数で見る。飾り.css がある時と、骨組みだけの時の両方
const fs = require('fs'), path = require('path'), { chromium } = require('playwright'), 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] || '';
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補 === undefined ? '' : 補).slice(0, 500))); };
const 濃さ = () => { // 字と地の明るさの比（WCAG）。地は、透けない色が出るまで親へたどる
  const 数 = s => (s.match(/[\d.]+/g) || []).map(Number), 明 = c => { const f = c.slice(0, 3).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * f[0] + .7152 * f[1] + .0722 * f[2]; };
  return [...document.querySelectorAll('.部-アプリ絞り,.部-アプリの名,.部-アプリのパ')].slice(0, 9).map(e => { let g = e, 地 = null; while (g) { const b = 数(getComputedStyle(g).backgroundColor); if (b.length === 3 || b[3] === 1) { 地 = b; break; } if (b[3] > 0) return [e.className, '地が透けている']; g = g.parentElement; } let 透 = 1; for (let x = e; x; x = x.parentElement) 透 *= +getComputedStyle(x).opacity; const a = 明(数(getComputedStyle(e).color)), b = 明(地 || [0, 0, 0]); return [e.className, Math.round((Math.max(a, b) + .05) / (Math.min(a, b) + .05) * 10) / 10, 透]; });
};
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox'] }), ctx = await b.newContext({ viewport: { width: 390, height: 800 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
  await ctx.addInitScript(() => {
    const 名 = ['Gmail', 'クラウドワークス', 'ココナラ', 'Google カレンダー', '見本のとても長い名前のアプリ（ふたえの行になるはず）'], 表 = {}; for (let i = 0; i < 40; i++) 表['jp.mihon.app' + i] = 名[i] || '見本アプリ ' + i;
    window.__絵数 = 0; const 絵 = p => { window.__絵数++; const c = document.createElement('canvas'); c.width = c.height = 96; const x = c.getContext('2d'); x.fillStyle = 'hsl(' + p.length * 47 % 360 + ',70%,45%)'; x.arc(48, 48, 46, 0, 7); x.fill(); return c.toDataURL('image/png'); };
    window.YadoKomado = { getSettings: () => '{}', getSetting: () => null, setSetting: () => true, appIcon: 絵, appLabel: p => 表[p] || '', listApps: () => JSON.stringify(Object.keys(表).map(p => ({ label: 表[p], pkg: p }))), openOutside: () => true };
  });
  await ctx.route(/.*/, async r => { const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname); if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } }); if (道 === '/_kotae') return r.fulfill({ json: { 行々: [], 今: Date.now(), 値: {}, 答え: [], 帳: [] } }); if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } }); let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' }); return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' }); });
  const p = await ctx.newPage(), 誤 = []; p.on('pageerror', e => 誤.push(String(e).slice(0, 200))); await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(3500);
  const メ = '.土台-メニュー', 押 = async 字 => { const ok = await p.evaluate(([m, 字]) => { const x = [...document.querySelectorAll(m + ' button')].find(e => e.textContent.includes(字)); if (x) x.click(); return !!x; }, [メ, 字]); await p.waitForTimeout(300); return ok; };
  await p.evaluate(m => { if (document.querySelector(m).hidden) document.querySelector('.土台-三').click(); }, メ); await p.waitForTimeout(700);
  await 押('✏'); await 押('自分のボタン・📱'); await p.evaluate(m => [...document.querySelectorAll(m + ' .mn-自分 button')].find(e => e.textContent.trim() === '📱 アプリ').click(), メ); await p.waitForTimeout(300);
  見る('📲 で一覧が開く', await 押('入っているアプリから選ぶ')); await p.waitForTimeout(500);
  見る('40こ並ぶ', await p.evaluate(() => document.querySelectorAll('.部-アプリ').length) === 40); const 絵数 = await p.evaluate(() => window.__絵数); 見る('絵は見えた行の分だけもらう（' + 絵数 + '）', 絵数 > 0 && 絵数 < 40);
  await p.evaluate(() => document.querySelector('.部-アプリ絞り').scrollIntoView({ block: 'start' })); if (先) await p.screenshot({ path: path.join(先, 'アプリ選び.png') });
  let k = await p.evaluate(濃さ); 見る('字が濃い（飾りあり）', k.length > 5 && k.every(x => x[1] >= 7 && x[2] === 1), k); console.log('   ' + JSON.stringify(k.slice(0, 3)));
  await p.evaluate(() => [...document.styleSheets].forEach(s => { if (/%E9%A3%BE%E3%82%8A|飾り/.test(s.href || '')) s.disabled = true; })); k = await p.evaluate(濃さ); 見る('字が濃い（骨組みだけ）', k.length > 5 && k.every(x => x[1] >= 7 && x[2] === 1), k); await p.evaluate(() => [...document.styleSheets].forEach(s => { s.disabled = false; }));
  await p.fill('.部-アプリ絞り', 'くらうど'); await p.waitForTimeout(200); 見る('ひらがなでも絞れる', (await p.evaluate(() => [...document.querySelectorAll('.部-アプリの名')].map(e => e.textContent))).join() === 'クラウドワークス');
  await p.fill('.部-アプリ絞り', 'ないよ'); await p.waitForTimeout(100); 見る('無い時は そう言う', await p.evaluate(() => /見つからない/.test(document.querySelector('.部-アプリ表').textContent)));
  await p.fill('.部-アプリ絞り', 'ココナラ'); await p.waitForTimeout(200); await p.click('.部-アプリ'); await p.waitForTimeout(300); 見る('押すと足される', await p.evaluate(m => [...document.querySelectorAll(m + ' .mn-自分の品')].some(e => /ココナラ/.test(e.textContent)), メ));
  見る('まちがいなし', !誤.length, 誤); await b.close(); console.log(落ち ? '❌ ' + 落ち + ' 件 落ちた' : '✅ アプリ選び 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.log('❌ 試しが止まった', e); process.exit(1); });
