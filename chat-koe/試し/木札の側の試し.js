// 木札の側（左右どちらの端にも付く・入れかえ・＋n・窓の形の覚え・録音中の印・小窓の合図）の試し（01-02）
//   node chat-koe/試し/木札の側の試し.js [写しを置く所]   （CHROMIUM と NODE_PATH は 木札の試し.js と同じ）
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const 根 = process.env.R || path.resolve(__dirname, '../..'), 写 = process.argv[2] || '', 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.webm': 'video/webm', '.png': 'image/png', '.jpg': 'image/jpeg' };
const 橋 = 新 => { window.__K = []; window.__S = {}; const y = { getSettings: () => JSON.stringify(__S), getSetting: k => (__S[k] ?? 'null'), setSetting: (k, v) => { __S[k] = v; __K.push('設 ' + k + ' ' + v); }, komadoMode: () => true, close: () => __K.push('close'), lanternAt: y => __K.push('灯 ' + y), panelKind: () => {}, menuRect: () => {}, tabs: j => { __K.push('札 ' + j); window.__札 = JSON.parse(j); } }; if (新) y.lanternSide = s => __K.push('灯側 ' + s); window.YadoKomado = y; };
(async () => {
  const s = http.createServer((q, r) => { let f = path.join(根, decodeURIComponent(q.url.split('?')[0])); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', 型[path.extname(f)] || 'application/octet-stream');
    if (f.endsWith('裏の掲示板.js')) return r.end(fs.readFileSync(f, 'utf8').replace("}, function (道具) {", "}, function (道具) { window.__画 = 道具.画面;"));
    if (f.endsWith('ボイスメモ.js')) return r.end(fs.readFileSync(f, 'utf8').replace(/(登録\(\{ 名前: 'ボイスメモ'.*function \(道具\) \{)/, '$1 window.__起 = function (b) { 道具.画面.起こしておく(b); };')); r.end(fs.readFileSync(f)); });
  await new Promise(r => s.listen(0, r)); const 住所 = 'http://localhost:' + s.address().port + '/chat-koe/?見本=1';
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox'] }); let 落ち = 0, 番 = 0; const 誤 = [];
  const 見る = (名, 出, 期) => { const 近い = typeof 期 === 'number' ? Math.abs(出 - 期) <= 2 : JSON.stringify(出) === JSON.stringify(期); if (!近い) 落ち++; console.log((近い ? '✅ ' : '❌ ') + 名 + ' ' + JSON.stringify(出) + (近い ? '' : ' 期待 ' + JSON.stringify(期))); };
  const 読む = async p => { await p.goto(住所); await p.waitForFunction(() => window.__画 && document.querySelector('.土台-灯'), null, { timeout: 30000 }); await p.waitForTimeout(2200); };
  const 開く = async 新 => { const c = await b.newContext({ viewport: { width: 390, height: 800 }, hasTouch: true, isMobile: true, serviceWorkers: 'block' }); await c.addInitScript(橋, 新); const p = await c.newPage(); p.on('pageerror', e => 誤.push(String(e))); await 読む(p); return p; };
  const 写す = async (p, 名) => { if (写) await p.screenshot({ path: path.join(写, String(++番).padStart(2, '0') + '_' + 名 + '.png') }); };
  const しまう = async (p, 名) => { await p.evaluate(n => __画.ページを見せる(n), 名); await p.waitForTimeout(500); const 押 = await p.evaluate(() => { const w = [...document.querySelectorAll('[data-窓]')].filter(e => !e.hidden && e.querySelector('[aria-label="最小化"]')).sort((a, b) => a.style.zIndex - b.style.zIndex).pop(); if (!w) return false; w.querySelector('[aria-label="最小化"]').click(); return true; }); await p.waitForTimeout(500); return 押; };
  const 選 = 名 => 名 ? `.wk-左の札[title="${名}"]` : '.土台-灯';
  const 姿 = (p, 名) => p.evaluate(q => { const e = document.querySelector(q); if (!e) return null; const r = e.getBoundingClientRect(); return { 左: Math.round(r.left), 右: Math.round(innerWidth - r.right), 中: Math.round(r.top + r.height / 2), 端: e.dataset.端 || '', 赤: e.hasAttribute('data-赤') }; }, 選(名));
  const 引く = async (p, 名, dx, dy) => { const a = await p.evaluate(q => { const r = document.querySelector(q).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, 選(名)); await p.mouse.move(a[0], a[1]); await p.mouse.down(); await p.mouse.move(a[0] + dx / 2, a[1] + dy / 2, { steps: 4 }); await p.mouse.move(a[0] + dx, a[1] + dy, { steps: 4 }); await p.mouse.up(); await p.waitForTimeout(500); };
  const 窓 = ['受け渡し箱', '仕事道具', '絵日記', '石ころ', '家計簿', '占い', '地図'];
  const p = await 開く(true);
  // (1) 小窓と全画面の切替・記憶
  const 最大か = () => p.evaluate(() => { const w = [...document.querySelectorAll('[data-窓]')].filter(e => !e.hidden).sort((a, b) => a.style.zIndex - b.style.zIndex).pop(); return w ? w.hasAttribute('data-最大') : null; });
  await p.evaluate(n => __画.ページを見せる(n), 窓[0]); await p.waitForTimeout(500); 見る('1a 受け渡し箱は小窓', await 最大か(), false);
  await p.evaluate(n => __画.ページを見せる(n), 窓[1]); await p.waitForTimeout(500); 見る('1b カレンダーは全画面', await 最大か(), true);
  await p.evaluate(() => { const w = [...document.querySelectorAll('[data-窓]')].filter(e => !e.hidden).sort((a, b) => a.style.zIndex - b.style.zIndex).pop(); w.querySelector('[aria-label="最大化"]').click(); }); await p.waitForTimeout(500); 見る('1c 最大化ボタンで切替', await 最大か(), false);
  await p.evaluate(() => { const w = [...document.querySelectorAll('[data-窓]')].filter(e => !e.hidden).sort((a, b) => a.style.zIndex - b.style.zIndex).pop(); w.querySelector('[aria-label="閉じる"]').click(); }); await p.waitForTimeout(500);
  await p.evaluate(n => __画.ページを見せる(n), 窓[1]); await p.waitForTimeout(500); 見る('1d 開き直しても形を記憶', await 最大か(), false);
  // (2) タブを右へ300px引くと右端・20pxは左のまま
  await しまう(p, 窓[0]); await 引く(p, 窓[0], 20, 0); 見る('2a 20pxは左のまま', (await 姿(p, 窓[0])).左, 0);
  await 引く(p, 窓[0], 300, 0); const s2 = await 姿(p, 窓[0]); 見る('2b 300pxで右端', [s2.右, s2.端, (await p.evaluate(() => (__札 || []).find(t => t.名 === '受け渡し箱')?.側))], [0, '右', '右']);
  // (3) タブ2つの入れ替え
  await しまう(p, 窓[2]); await 引く(p, 窓[2], 300, 0); const yA = (await 姿(p, 窓[0])).中, yB = (await 姿(p, 窓[2])).中;
  await 引く(p, 窓[0], 0, yB - yA); const yA2 = (await 姿(p, 窓[0])).中, yB2 = (await 姿(p, 窓[2])).中; 見る('3 タブの高さ入替', yA < yB ? yA2 > yB2 : yA2 < yB2, true);
  // (4) 灯を左へ300px
  await 引く(p, '', -300, 0); 見る('4 灯を左へ', [(await 姿(p, '')).左, await p.evaluate(() => __K.includes('灯側 左'))], [0, true]);
  // (5) いつもの側('右')
  await p.evaluate(() => __画.いつもの側('右')); await p.waitForTimeout(500);
  見る('5 いつもの側でみな右', [(await 姿(p, '')).右, (await 姿(p, 窓[0])).右, (await 姿(p, 窓[2])).右], [0, 0, 0]);
  // (6) 7つしまって＋2と展開
  for (const n of 窓) await しまう(p, n);
  const 札数 = () => p.evaluate(() => ({ 数: [...document.querySelectorAll('.wk-左の札')].filter(e => e.offsetParent).length, 他: (document.querySelector('.wk-ほか')?.textContent || '').trim() }));
  見る('6a 7つで5つと＋2', await 札数(), { 数: 5, 他: '＋2' }); await 写す(p, '束ねる');
  await p.click('.wk-ほか'); await p.waitForTimeout(500); 見る('6b 展開で7つと▴', await 札数(), { 数: 7, 他: '▴' }); await 写す(p, '広げる');
  await p.click('.wk-ほか'); await p.waitForTimeout(500); 見る('6c 再押で戻る', await 札数(), { 数: 5, 他: '＋2' });
  // (6d) いちばん下へ置いたタブも、全画面の窓の帯（‹ や ✕）には重ならない。窓をしまうと 置いた所へ戻る。ランタンは今までどおり
  await p.evaluate(n => __ykFuda(n, 0.9, 800, '右'), 窓[6]); await p.waitForTimeout(500); const 低 = (await 姿(p, 窓[6])).中;
  await p.evaluate(() => __画.ページを見せる('設定')); await p.waitForTimeout(800);
  const 帯の重なり = () => p.evaluate(() => { const 出 = []; for (const e of document.querySelectorAll('.木札:not(.土台-灯)')) { const r = e.getBoundingClientRect(); if (!r.width || e.hasAttribute('data-畳')) continue; for (const k of document.querySelectorAll('.土台-ページ[data-窓]:not([hidden])>.wk-帯 button')) { const q = k.getBoundingClientRect(); if (q.width && r.left < q.right - 1 && r.right > q.left + 1 && r.top < q.bottom - 1 && r.bottom > q.top + 1) 出.push(e.title + '×' + k.getAttribute('aria-label')); } } return 出; });
  見る('6d 帯に重ならない', await 帯の重なり(), []); await p.evaluate(() => [...document.querySelectorAll('.wk-ほか')].forEach(e => !e.hidden && e.click())); await p.waitForTimeout(600); 見る('6e 広げても帯に重ならない', await 帯の重なり(), []); await p.evaluate(() => [...document.querySelectorAll('.wk-ほか')].forEach(e => !e.hidden && e.click())); // たたむ
  await p.evaluate(() => { const e = [...document.querySelectorAll('.土台-ページ[data-窓]')].find(e => !e.hidden); e.querySelector('[aria-label="閉じる"]').click(); }); await p.waitForTimeout(700); 見る('6f 窓が無くなると 置いた所へ', Math.abs((await 姿(p, 窓[6])).中 - 低) < 2, true);
  // (7) __ykShimau()
  await p.evaluate(n => __画.ページを見せる(n), 窓[0]); await p.waitForTimeout(500);
  const sh = await p.evaluate(() => ({ 返: __ykShimau(), 開窓: [...document.querySelectorAll('[data-窓]')].filter(e => !e.hidden).length, 話: document.documentElement.hasAttribute('data-話す') }));
  見る('7 __ykShimau', [Array.isArray(sh.返?.名), typeof sh.返?.話す === 'boolean', sh.開窓, sh.話], [true, true, 0, false]);
  // (8) __ykAkari / __ykFuda
  await p.evaluate(() => __ykAkari(0.5, 800, '左')); await p.waitForTimeout(500); 見る('8a 灯を左に', (await 姿(p, '')).左, 0);
  await p.evaluate(() => __ykAkari(0.5, 800)); await p.waitForTimeout(500); 見る('8b 側なしは維持', (await 姿(p, '')).左, 0);
  await p.evaluate(n => __ykFuda(n, 0.5, 800, '右'), 窓[0]); await p.waitForTimeout(500); 見る('8c 札を右に', (await 姿(p, 窓[0])).右, 0);
  // (9) ボイスメモの赤
  見る('録音の印を出す口がある', await p.evaluate(() => typeof window.__起), 'function'); {
    await しまう(p, 'メモ'); await p.evaluate(() => window.__起(true)); await p.waitForTimeout(500);
    見る('9a 録音赤あり', [(await 姿(p, 'ボイスメモ'))?.赤, await p.evaluate(() => (__札 || []).find(t => t.名 === 'ボイスメモ')?.赤)], [true, true]); await 写す(p, '赤');
    await p.evaluate(() => window.__起(false)); await p.waitForTimeout(500); 見る('9b 録音赤消える', (await 姿(p, 'ボイスメモ'))?.赤, false);
  }
  // (10) 古いアプリで pageerror 0
  const p2 = await 開く(false); await しまう(p2, 窓[0]); await 引く(p2, 窓[0], 300, 0); await 引く(p2, '', -300, 0); await p2.evaluate(() => __ykShimau()); await 写す(p2, '旧');
  見る('10 誤り0', 誤.length, 0); await b.close(); s.close(); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.log('❌ 止まった', e); process.exit(1); });
