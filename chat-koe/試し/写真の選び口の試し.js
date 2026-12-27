// 写真の選び口の試し（12-22 セツナ・戻り止め）: 絵日記に まとめて選んだ写真が 全部入ること・多すぎる時はその場で減らせること・字つきのボタンがつぶれないこと。
//   Android の小窓のまね: 選んで少したつと、選んだ写真はもう読めない（前の絵日記は1枚ずつ開いてから読んだので、後ろの写真が「絵として開けない」になった）
// 使い方: NODE_PATH=… CHROMIUM=… node chat-koe/試し/写真の選び口の試し.js [360|1280]　　1つでも落ちたら終了コード 1
const http = require('http'), fs = require('fs'), os = require('os'), path = require('path'), { chromium } = require('playwright');
const 根 = path.resolve(__dirname, '..', '..'), 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png' };
const 鯖 = http.createServer((q, s) => { let f = path.join(根, decodeURIComponent(q.url.split('?')[0])); if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); if (!fs.existsSync(f)) { s.statusCode = 404; return s.end(); } s.setHeader('Content-Type', 型[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(s); });
let 失 = 0; const 見る = (名, ok, 補) => { if (!ok) 失++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : '  ← ' + (補 || ''))); };
const 幅 = +process.argv[2] || 0, 置き場 = fs.mkdtempSync(path.join(os.tmpdir(), 'erabi-'));
(async () => {
  await new Promise(r => 鯖.listen(0, r));
  const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM, args: ['--no-sandbox', '--no-zygote'] } : {});
  // スマホの本物の大きさ（4000×3000）の写真を70枚。中身は1枚ずつちがう時刻
  const 作る = await (await b.newContext()).newPage();
  const 絵 = Buffer.from(await 作る.evaluate(() => { const c = document.createElement('canvas'); c.width = 4000; c.height = 3000; const g = c.getContext('2d'); for (let i = 0; i < 6000; i++) { g.fillStyle = 'hsl(' + (i * 37 % 360) + ',70%,' + (30 + i % 45) + '%)'; g.fillRect(i * 97 % 4000, i * 53 % 3000, 90, 60); } return c.toDataURL('image/jpeg', 0.92).split(',')[1]; }), 'base64'); await 作る.context().close();
  const 道 = []; for (let i = 0; i < 70; i++) { const p = path.join(置き場, '10000864' + String(i).padStart(2, '0') + '.jpg'); fs.writeFileSync(p, 絵); const t = Date.parse('2026-12-20T10:00:00+09:00') / 1000 + i * 61; fs.utimesSync(p, t, t); 道.push(p); }
  console.log('写真1枚 ' + (絵.length / 1e6).toFixed(1) + 'MB');
  for (const [W, H] of [[360, 640], [1280, 800]].filter(x => !幅 || x[0] === 幅)) {
    const 前 = 失, p = await (await b.newContext({ viewport: { width: W, height: H } })).newPage(), 誤 = []; p.on('pageerror', e => 誤.push(String(e))); await p.route(/^https:/, r => r.abort());
    await p.addInitScript(() => {
      window.__寿命 = 1e9; const 時 = new WeakMap(), 切れた = f => { const t = 時.get(f); return t && Date.now() - t > window.__寿命; }, だめ = () => new DOMException('読む許しがない', 'NotReadableError');
      const 印 = e => { [...(e.target.files || [])].forEach(f => 時.set(f, Date.now())); }, 押 = HTMLInputElement.prototype.click;
      addEventListener('change', 印, true); HTMLInputElement.prototype.click = function () { if (this.type === 'file' && !this.__印) { this.__印 = 1; this.addEventListener('change', 印, true); } return 押.call(this); };
      ['readAsDataURL', 'readAsArrayBuffer'].forEach(n => { const 元 = FileReader.prototype[n]; FileReader.prototype[n] = function (f) { if (切れた(f)) { setTimeout(() => this.onerror && this.onerror({ target: this })); return; } return 元.call(this, f); }; });
      const 開 = window.createImageBitmap; window.createImageBitmap = function (f, ...a) { return 切れた(f) ? Promise.reject(だめ()) : 開.call(window, f, ...a); };
      const 作 = URL.createObjectURL; URL.createObjectURL = f => 切れた(f) ? 'blob:読めない' : 作.call(URL, f);
    });
    await p.goto('http://localhost:' + 鯖.address().port + '/chat-koe/'); await p.waitForTimeout(1500);
    const 開く = 名 => p.evaluate(名 => { [...document.querySelectorAll('.wk-閉')].filter(e => e.offsetParent).forEach(e => e.click()); [...document.querySelectorAll('.土台-メニューの品')].find(e => e.textContent.includes(名)).click(); }, 名);
    const 選ぶ = async 品々 => { const 待 = p.waitForEvent('filechooser', { timeout: 6000 }); 待.catch(() => { }); await p.locator('[data-nk="写真を足す"]').filter({ visible: true }).first().click({ timeout: 5000 }); await (await 待).setFiles(品々); };
    const 出た = (字, ms) => p.waitForFunction(字 => document.body.innerText.includes(字), 字, { timeout: ms || 15000 }).then(() => true, () => false);
    const 段 = async (名, する) => { let ok = false, 補 = ''; try { ok = await する(); } catch (e) { 補 = String(e.message).split('\n')[0]; } 見る(W + ' ' + 名, ok, 補 || await p.evaluate(() => (document.querySelector('.nk-注') || {}).textContent)); };
    const もどる = async () => { await 開く('絵日記'); await p.waitForTimeout(700); if (!(await p.locator('[data-nk="写真を足す"]').filter({ visible: true }).count())) { await p.locator('button:has-text("もどる")').filter({ visible: true }).first().click(); await p.waitForTimeout(500); } };
    await 段('70枚選ぶと、引っこまずに その場で言う', async () => { await もどる(); await 選ぶ(道); return await 出た('50枚までしか入れられないよ。枚数を減らしてみてね', 20000) && await p.locator('[data-nm="入れる"]').isDisabled(); });
    await 段('1枚ずつ はずせる・戻せる', async () => { const q = p.locator('.nm-品'); await q.nth(0).click(); await q.nth(1).click(); await q.nth(1).click(); const 形 = await q.nth(5).boundingBox(); if (形.height < 70) throw new Error('絵がつぶれている ' + JSON.stringify(形)); return 出た('今 69枚。あと 19枚 はずしてね', 3000); });
    await 段('小さい絵が出る', () => p.waitForFunction(() => [...document.querySelectorAll('.nm-絵')].filter(e => !e.hidden && e.naturalWidth).length >= 12, null, { timeout: 60000 }).then(() => true, () => false));
    if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT + '_減らす_' + W + '.png' });
    await 段('後ろの分を まとめてはずして入れる → 50枚 全部置ける', async () => { await p.locator('[data-nm="まとめ"]').click(); if (!await 出た('50枚 入るよ', 3000)) return false; const t = Date.now(); await p.locator('[data-nm="入れる"]').click(); const r = await 出た('50枚 置いたよ', 110000); console.log('   50枚 ' + ((Date.now() - t) / 1000).toFixed(1) + '秒'); return r; });
    await 段('同じ写真をもう一度選んでも 二重にならない', async () => { await もどる(); await p.waitForTimeout(800); /* ‹ のすぐあと 0.7秒は 同じ所の押しを受けない（土台 v129） */ await 選ぶ(道.slice(1, 4)); return 出た('どれももう送ってあったよ', 30000); });
    await 段('選んで2秒で読めなくなっても 全部入る', async () => { await p.evaluate(() => { window.__寿命 = 2000; }); await もどる(); await 選ぶ(道.slice(51, 63)); return 出た('12枚 置いたよ', 60000); });
    await 段('「撮る」が無い・字つきのボタンが つぶれない', async () => {
      await 開く('絵日記'); await p.waitForTimeout(500); await p.waitForFunction(() => [...document.querySelectorAll('.nk .部-ボ')].some(e => e.offsetParent && /書く/.test(e.textContent)), null, { timeout: 8000 }).catch(() => { });
      const 悪 = await p.evaluate(() => [...document.querySelectorAll('.nk .部-ボ')].filter(e => e.offsetParent && e.querySelector('.部-ボの字')).map(e => { const b = e.getBoundingClientRect(), g = document.createRange(); g.selectNodeContents(e.querySelector('.部-ボの字')); const 行 = new Set([...g.getClientRects()].map(x => Math.round(x.top / 6))).size; return e.textContent + (行 > 1 ? ' 割れ' : '') + (e.dataset.形 === '丸' ? ' 丸' : ''); }));
      if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT + '_日_' + W + '.png' });
      if (悪.some(x => /撮る| 割れ| 丸/.test(x)) || !悪.some(x => /書く/.test(x))) throw new Error(悪.join('・')); return true;
    });
    見る(W + ' まちがいが出ていない', !誤.length && !(await p.evaluate(() => (土台.様子().記録 || []).length)), 誤.join() + JSON.stringify(await p.evaluate(() => 土台.様子().記録)));
    await p.close(); if (失 > 前) console.log('   ↑ 幅 ' + W);
  }
  await b.close(); 鯖.close(); fs.rmSync(置き場, { recursive: true, force: true }); process.exit(失 ? 1 : 0);
})().catch(e => { console.log('❌ 止まった', String(e.message).slice(0, 300)); process.exit(1); });
