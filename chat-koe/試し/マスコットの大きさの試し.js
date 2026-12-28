// マスコットの大きさは1つの値か（12-23 けんじ「設定から大きさを変えたのにそのまま」）。小窓アプリのまね（YadoKomado）をつけた宿で見る
//   node chat-koe/試し/マスコットの大きさの試し.js   （CHROMIUM と NODE_PATH は 重なりの試し.js と同じ。根を替える時は R=…）
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const 根 = process.env.R || path.resolve(__dirname, '../..'), 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.webm': 'video/webm', '.png': 'image/png' };
const 橋 = () => { const S = JSON.parse(localStorage.__S || 'null') || { mascot: 'セツナ', mascotMotion: 'セツナ_', mascotImage: '', mascotCount: 1, mascotScale: 1 }; window.__S = S; window.YadoKomado = { getSettings: () => JSON.stringify(S), getSetting: k => JSON.stringify(S[k] === undefined ? null : S[k]), setSetting: (k, v) => { S[k] = JSON.parse(v); localStorage.__S = JSON.stringify(S); } }; };
(async () => {
  const s = http.createServer((q, r) => { let f = path.join(根, decodeURIComponent(q.url.split('?')[0])); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', 型[path.extname(f)] || 'application/octet-stream'); r.end(fs.readFileSync(f)); });
  await new Promise(r => s.listen(0, r)); const 住所 = 'http://localhost:' + s.address().port + '/chat-koe/?見本=1';
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox'] }); let 落ち = 0; const 誤 = [];
  const 見る = (名, 出, 期) => { const ok = JSON.stringify(出) === JSON.stringify(期); if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + ' ' + JSON.stringify(出) + (ok ? '' : ' 期待 ' + JSON.stringify(期))); };
  const 開く = async (アプリ, 前) => { const c = await b.newContext({ viewport: { width: 390, height: 800 }, serviceWorkers: 'block' }); if (前) await c.addInitScript(前); if (アプリ) await c.addInitScript(橋); const p = await c.newPage(); p.on('pageerror', e => 誤.push(String(e))); await p.goto(住所); await p.waitForTimeout(2500); return p; };
  const 今 = p => p.evaluate(() => [window.__S ? __S.mascotScale : null, Number(document.querySelector('.ma-大きさ input').value)]);
  const 引く = (p, v, 離す) => p.evaluate(([v, 離す]) => { const e = document.querySelector('.ma-大きさ input'); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); if (離す) e.dispatchEvent(new Event('change', { bubbles: true })); }, [v, 離す]);
  let p = await 開く(true);
  await 引く(p, 1.5); await p.waitForTimeout(250); 見る('🎀 つまみを引いている間も小窓の子が変わる', (await 今(p))[0], 1.5);
  await 引く(p, 2, true); await p.waitForTimeout(100); 見る('🎀 つまみを離した', await 今(p), [2, 2]);
  await p.evaluate(() => window.__ykSettei()); await p.waitForTimeout(300);
  await p.evaluate(() => [...document.querySelectorAll('[data-段="小窓"] button')].find(e => e.textContent === '小さく').click()); await p.waitForTimeout(100); 見る('小窓の段で小さく → 🎀 も同じ', await 今(p), [1.75, 1.75]);
  await p.evaluate(() => { __S.mascotScale = 2.94; localStorage.__S = JSON.stringify(__S); window.__ykOokisa && __ykOokisa(2.94); }); await p.waitForTimeout(100); 見る('2本の指 → 🎀 も同じ', await 今(p), [2.94, 2.95]);
  await p.waitForTimeout(300); await p.reload(); await p.waitForTimeout(2500); 見る('開き直しても2本の指のまま', [(await 今(p))[0]], [2.94]);
  await p.evaluate(() => { __S.mascotScale = 1.2; localStorage.__S = JSON.stringify(__S); }); await p.reload(); await p.waitForTimeout(2500); 見る('宿が閉じている間に指で変えた → 指の方が残る', await 今(p), [1.2, 1.2]);
  await 引く(p, 0.8, true); await p.waitForTimeout(200); await p.reload(); await p.waitForTimeout(2500); 見る('そのあと つまみ → つまみの方が残る', await 今(p), [0.8, 0.8]);
  await p.evaluate(() => { const s = document.querySelector('[data-段="マスコット"]'); [...s.querySelectorAll('button')].find(e => e.textContent.trim() === '愛莉').click(); }); await p.waitForTimeout(300); 見る('子を替えても大きさはそのまま', await 今(p), [0.8, 0.8]);
  // 前から小窓だけ大きくしていた人（宿は変えていない）は、小窓の大きさが残る
  p = await 開く(true, () => { if (!localStorage.__S) localStorage.__S = JSON.stringify({ mascot: 'セツナ', mascotMotion: 'セツナ_', mascotImage: '', mascotCount: 1, mascotScale: 1.75 }); });
  見る('前の小窓の大きさを引きつぐ', await 今(p), [1.75, 1.75]);
  // ブラウザの宿（小窓アプリの外）: 宿の中の子の大きさと足もと
  p = await 開く(false); await p.evaluate(() => { const e = document.querySelector('.ma-子'); e.removeAttribute('data-部屋'); const st = document.createElement('style'); st.textContent = '.ma-子{display:block!important}'; document.head.appendChild(st); window.dispatchEvent(new Event('resize')); });
  const 箱 = () => p.evaluate(() => { const e = document.querySelector('.ma-子'); return [Math.round(e.offsetWidth), Math.round(e.offsetLeft + e.offsetWidth / 2), Math.round(e.offsetTop + e.offsetHeight)]; });
  const 前 = await 箱(); await 引く(p, 1.6, true); const 後 = await 箱(); 見る('宿の中の子も大きくなる', 後[0] > 前[0] * 1.5, true); 見る('足もとは動かない', [Math.abs(後[2] - 前[2]) < 2], [true]);
  見る('まちがいの知らせ', 誤, []);
  await b.close(); s.close(); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})();
