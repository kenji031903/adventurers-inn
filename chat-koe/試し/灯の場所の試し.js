// 灯（チャットの口）は置いた所に居るか（12-23 けんじ「小窓のチャット、ちょこちょこ下に戻っちゃう。移動した位置になるようにしたいな」）
//   node chat-koe/試し/灯の場所の試し.js   （CHROMIUM と NODE_PATH は 重なりの試し.js と同じ。根を替える時は R=…）
//   キーボードは 頁の高さが縮むこと で真似る（小窓も Android の Chrome も同じ）
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const 根 = process.env.R || path.resolve(__dirname, '../..'), 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.webm': 'video/webm', '.png': 'image/png' };
const 橋 = () => { window.__K = []; window.YadoKomado = { getSettings: () => '{}', getSetting: () => 'null', setSetting: () => { }, komadoMode: () => true, close: () => { __K.push('close'); }, lanternAt: y => { __K.push('灯 ' + (+y).toFixed(3)); }, panelKind: () => { }, menuRect: () => { }, tabs: () => { } }; };
(async () => {
  const s = http.createServer((q, r) => { let f = path.join(根, decodeURIComponent(q.url.split('?')[0])); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', 型[path.extname(f)] || 'application/octet-stream'); r.end(fs.readFileSync(f)); });
  await new Promise(r => s.listen(0, r)); const 住所 = 'http://localhost:' + s.address().port + '/chat-koe/?見本=1';
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox'] }); let 落ち = 0; const 誤 = [];
  const 見る = (名, 出, 期) => { const 近い = typeof 期 === 'number' ? Math.abs(出 - 期) <= 2 : JSON.stringify(出) === JSON.stringify(期); if (!近い) 落ち++; console.log((近い ? '✅ ' : '❌ ') + 名 + ' ' + JSON.stringify(出) + (近い ? '' : ' 期待 ' + JSON.stringify(期))); };
  const 開く = async (アプリ, 携帯 = true) => { const c = await b.newContext({ viewport: 携帯 ? { width: 390, height: 800 } : { width: 1300, height: 800 }, hasTouch: 携帯, isMobile: 携帯, serviceWorkers: 'block' }); if (アプリ) await c.addInitScript(橋); const p = await c.newPage(); p.on('pageerror', e => 誤.push(String(e))); await p.goto(住所); await p.waitForTimeout(2200); return p; };
  const 中 = p => p.evaluate(() => { const r = document.querySelector('.土台-灯').getBoundingClientRect(); return Math.round(r.top + r.height / 2); });
  const 大きさ = async (p, w, h) => { await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(250); };
  const 引く = async (p, y) => { const a = await p.evaluate(() => { const r = document.querySelector('.土台-灯').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }); await p.mouse.move(a[0], a[1]); await p.mouse.down(); await p.mouse.move(a[0], (a[1] + y) / 2, { steps: 4 }); await p.mouse.move(a[0], y, { steps: 4 }); await p.mouse.up(); await p.waitForTimeout(150); };
  const 板 = p => p.evaluate(() => { document.querySelector('.土台-灯').click(); }), 記 = p => p.evaluate(() => { const a = __K.slice(); __K.length = 0; return a; });
  // ブラウザの宿（スマホ）
  let p = await 開く(false); 見る('はじめの高さ', await 中(p), 352); await 引く(p, 200); 見る('上へ置いた', await 中(p), 200);
  await 大きさ(p, 390, 480); 見る('キーボードが出ても そこ', await 中(p), 200); await 引く(p, 120); 見る('打ちながら上へ', await 中(p), 120); await 大きさ(p, 390, 800); 見る('キーボードを閉じても そこ', await 中(p), 120);
  await 引く(p, 700); await 大きさ(p, 390, 480); 見る('キーボードに隠れる時だけ 見える所へ', await 中(p), 442); await 大きさ(p, 390, 800); 見る('閉じたら 置いた所へ', await 中(p), 700);
  await 大きさ(p, 800, 390); await 引く(p, 100); 見る('横で置いた', await 中(p), 100); await 大きさ(p, 390, 800); 見る('縦は 縦の所', await 中(p), 700); await 大きさ(p, 800, 390); 見る('横は 横の所', await 中(p), 100);
  await 大きさ(p, 390, 800); await p.reload(); await p.waitForTimeout(2200); 見る('開き直しても そこ', await 中(p), 700);
  // 小窓（アプリのまね）
  p = await 開く(true); await 記(p); await p.evaluate(() => __ykOpen('話す', 0.25, 800)); await p.waitForTimeout(700); 見る('小窓: アプリの灯と同じ高さで開く', await 中(p), 200);
  await 大きさ(p, 390, 480); 見る('小窓: 打つ間も そこ', await 中(p), 200); await 引く(p, 120); 見る('小窓: 動かしたら その場でアプリへ', (await 記(p)).filter(x => /灯/.test(x)), ['灯 0.150']);
  await 大きさ(p, 390, 800); await p.evaluate(() => __ykBack()); await p.waitForTimeout(1100); 見る('小窓: 閉じた（高さは送り直さない）', [...new Set(await 記(p))], ['close']); 見る('小窓: 閉じても そこ', await 中(p), 120);
  await p.reload(); await p.waitForTimeout(2200); await 記(p); await p.evaluate(() => { window.__ykAkari && __ykAkari(0.7, 800); __ykSettei(); }); await p.waitForTimeout(800); await p.evaluate(() => __ykBack()); await p.waitForTimeout(1100); 見る('小窓: 設定を先に開いて閉じても、古い高さを返さない', (await 記(p)).filter(x => /灯/.test(x)), []);
  // パソコン: 窓を低くしても割合のまま（前と同じ）
  p = await 開く(false, false); await 引く(p, 200); await 大きさ(p, 1300, 600); 見る('パソコン: 窓を低くしたら 割合のまま', await 中(p), 150);
  見る('まちがいの知らせ', 誤, []);
  await b.close(); s.close(); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})();
