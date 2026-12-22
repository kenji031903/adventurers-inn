// 写真と動画の試し（12-22 セツナ・戻り止め）: チャットの ＋ から 写真・型のないスクショ・動画 を送り、見本の宿に 荷と手紙が届くこと、画面が固まらないことを見る。
//   前の版: 動画を送ると「上げる → 送る」が終わりなく回って画面ごと固まった。写真は1回落ちると消えた
// 使い方: NODE_PATH=… CHROMIUM=… node chat-koe/試し/写真と動画の試し.js　　1つでも落ちたら終了コード 1
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const 根 = path.resolve(__dirname, '..', '..'), 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png' };
const 鯖 = http.createServer((q, s) => { let f = path.join(根, decodeURIComponent(q.url.split('?')[0])); if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); if (!fs.existsSync(f)) { s.statusCode = 404; return s.end(); } s.setHeader('Content-Type', 型[path.extname(f)] || 'application/octet-stream'); s.end(fs.readFileSync(f)); });
let 失 = 0; const 見る = (名, ok, 補) => { if (!ok) 失++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : '  ← ' + (補 || ''))); };
(async () => {
  await new Promise(r => 鯖.listen(0, r));
  const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM, args: ['--no-sandbox', '--no-zygote'] } : {});
  for (const [W, H] of [[360, 640], [1280, 800]]) {
    const p = await (await b.newContext({ viewport: { width: W, height: H } })).newPage(), 誤 = []; p.on('pageerror', e => 誤.push(String(e))); await p.route(/^https:/, r => r.abort());
    await p.goto('http://localhost:' + 鯖.address().port + '/chat-koe/'); await p.waitForTimeout(1500);
    await p.evaluate(() => { document.querySelector('.土台-灯').click(); }); await p.waitForTimeout(400);
    await p.evaluate(() => { [...document.querySelectorAll('.土台-札')].find(e => /チャット/.test(e.textContent)).click(); }); await p.waitForTimeout(400);
    await p.evaluate(() => { [...document.querySelectorAll('[class*=ch-行],[class*=一覧] button')].find(e => /愛莉/.test(e.textContent)).click(); }); await p.waitForTimeout(300);
    // 作り物の写真と動画（個人の写真は使わない）
    const 品 = await p.evaluate(async () => {
      const 字 = async b => { const u = new Uint8Array(await b.arrayBuffer()); let t = ''; for (let i = 0; i < u.length; i += 8192) t += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(t); };
      const 描く = (c, n) => { const g = c.getContext('2d'); for (let i = 0; i < 80; i++) { g.fillStyle = 'hsl(' + ((i * 37 + n * 9) % 360) + ',70%,55%)'; g.fillRect((i * 97 + n * 7) % c.width, (i * 53) % c.height, 90, 70); } };
      const c = document.createElement('canvas'); c.width = 1440; c.height = 3000; 描く(c, 0);
      const jpg = await 字(await new Promise(r => c.toBlob(r, 'image/jpeg', .92))), png = await 字(await new Promise(r => c.toBlob(r, 'image/png')));
      const d = document.createElement('canvas'); d.width = 360; d.height = 640; 描く(d, 0); const m = new MediaRecorder(d.captureStream(15), { mimeType: 'video/webm' }), 片 = []; m.ondataavailable = e => 片.push(e.data); m.start();
      for (let n = 1; n < 20; n++) { 描く(d, n); await new Promise(r => setTimeout(r, 70)); } await new Promise(r => { m.onstop = r; m.stop(); });
      return { jpg, png, webm: await 字(new Blob(片)) };
    });
    const 送る = async (名, f, 待) => {
      await p.evaluate(() => { window.__上げ控え = []; });
      await p.locator('.nyu:visible input[type=file]').first().setInputFiles(f);
      await p.waitForFunction(() => { const a = [...document.querySelectorAll('.nyu-荷の品')]; return a.length && !a.some(e => /用意してる/.test(e.textContent)); }, null, { timeout: 15000 }).catch(() => { });
      const 札 = await p.evaluate(() => [...document.querySelectorAll('.nyu-荷の品')].map(e => e.textContent).join('|'));
      await p.locator('.nyu-送:visible').first().click();
      const 済 = await Promise.race([p.waitForFunction(() => !document.querySelector('.nyu-荷の品') && (window.__上げ控え || []).length, null, { timeout: 8000 }).then(() => p.waitForTimeout(待 || 1200)).then(() => p.evaluate(() => window.__上げ控え.map(x => [x.上げid, x.型, x.番, x.全部]))).catch(e => null), new Promise(r => setTimeout(() => r(null), 12000))]);
      return { 札, 済 };
    };
    const 写 = await 送る('写真', { name: 'IMG_1.jpg', mimeType: 'image/jpeg', buffer: Buffer.from(品.jpg, 'base64') }); 見る(W + ' 写真が届く', 写.済 && 写.済.length === 1 && 写.済[0][1] === 'image/jpeg', JSON.stringify(写));
    const 型な = await 送る('型なし', { name: '1000086586', mimeType: '', buffer: Buffer.from(品.png, 'base64') }); 見る(W + ' 名前が数字だけ・型が空のスクショも絵として届く', 型な.済 && 型な.済[0][1] === 'image/jpeg' && /1000086586\.jpg/.test(型な.札), JSON.stringify(型な));
    const 動 = await 送る('動画', { name: '動画.webm', mimeType: 'video/webm', buffer: Buffer.from(品.webm, 'base64') }, 2000);
    見る(W + ' 動画と途中の絵が届く（画面が固まらない）', 動.済 && 動.済.some(x => /^video/.test(x[1])) && 動.済.filter(x => x[1] === 'image/jpeg').length >= 1 && new Set(動.済.map(x => x[0])).size === 動.済.length, JSON.stringify(動).slice(0, 300));
    見る(W + ' まちがいが出ていない', !誤.length && !(await p.evaluate(() => (土台.様子().記録 || []).length)), 誤.join());
    await p.close();
  }
  await b.close(); 鯖.close(); process.exit(失 ? 1 : 0);
})().catch(e => { console.log('❌ 止まった', String(e.message).slice(0, 300)); process.exit(1); });
