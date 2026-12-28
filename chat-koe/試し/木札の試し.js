// 木札（右のランタンと、しまった窓のタブの、同じ部品）の試し（12-23 けんじ「最小化したタブを木に」「メニューを開いても、ずっと木でサイズも変わらず」「このタブも動かせるように」）
//   node chat-koe/試し/木札の試し.js [写しを置く所]   （CHROMIUM と NODE_PATH は 灯の場所の試し.js と同じ）
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const 根 = process.env.R || path.resolve(__dirname, '../..'), 写 = process.argv[2] || '', 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.webm': 'video/webm', '.png': 'image/png', '.jpg': 'image/jpeg' };
const 橋 = () => { window.__K = []; window.YadoKomado = { getSettings: () => '{}', getSetting: () => 'null', setSetting: () => { }, komadoMode: () => true, close: () => { __K.push('close'); }, lanternAt: y => { __K.push('灯 ' + y); }, panelKind: () => { }, menuRect: () => { }, tabs: j => { __K.push('札 ' + j); window.__札 = JSON.parse(j); } }; };
(async () => {
  const s = http.createServer((q, r) => { let f = path.join(根, decodeURIComponent(q.url.split('?')[0])); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', 型[path.extname(f)] || 'application/octet-stream');
    if (f.endsWith('裏の掲示板.js')) return r.end(fs.readFileSync(f, 'utf8').replace("}, function (道具) {", "}, function (道具) { window.__画 = 道具.画面;")); r.end(fs.readFileSync(f)); });
  await new Promise(r => s.listen(0, r)); const 住所 = 'http://localhost:' + s.address().port + '/chat-koe/?見本=1';
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox'] }); let 落ち = 0, 番 = 0; const 誤 = [];
  const 見る = (名, 出, 期) => { const 近い = typeof 期 === 'number' ? Math.abs(出 - 期) <= 2 : JSON.stringify(出) === JSON.stringify(期); if (!近い) 落ち++; console.log((近い ? '✅ ' : '❌ ') + 名 + ' ' + JSON.stringify(出) + (近い ? '' : ' 期待 ' + JSON.stringify(期))); };
  const 開く = async (アプリ, w, h, 携帯) => { const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: 携帯, isMobile: 携帯, serviceWorkers: 'block' }); if (アプリ) await c.addInitScript(橋); const p = await c.newPage(); p.on('pageerror', e => 誤.push(String(e))); await 読む(p); return p; };
  const 読む = async p => { await p.goto(住所); await p.waitForFunction(() => window.__画 && document.querySelector('.土台-灯'), null, { timeout: 30000 }); await p.waitForTimeout(2200); };
  const 写す = async (p, 名) => { if (写) await p.screenshot({ path: path.join(写, String(++番).padStart(2, '0') + '_' + 名 + '.png') }); };
  const しまう = async (p, 名) => { await p.evaluate(n => __画.ページを見せる(n), 名); await p.waitForTimeout(900); const 押 = await p.evaluate(() => { const w = [...document.querySelectorAll('[data-窓]')].filter(e => !e.hidden && e.querySelector('[aria-label="最小化"]')).pop(); if (!w) return false; w.querySelector('[aria-label="最小化"]').click(); return true; }); await p.waitForTimeout(400); return 押; };
  const 選 = 名 => 名 ? `.wk-左の札[title="${名}"]` : '.土台-灯';
  const 姿 = (p, 名) => p.evaluate(q => { const e = document.querySelector(q); if (!e) return null; const c = getComputedStyle(e), r = e.getBoundingClientRect(); return { 幅: r.width, 高: r.height, 左: Math.round(r.left), 右: Math.round(innerWidth - r.right), 中: Math.round(r.top + r.height / 2), 縁の色: c.borderTopColor, 縁: [c.borderTopWidth, c.borderBottomWidth], 木目: /url\(/.test(c.backgroundImage), 板: c.backgroundColor, 大: c.backgroundSize, 影: c.boxShadow, 濾: c.filter }; }, 選(名));
  const 同じ = o => { const x = Object.assign({}, o); ['左', '右', '中', '影'].forEach(k => delete x[k]); return x; };
  const 中 = async (p, 名) => (await 姿(p, 名) || {}).中;
  const 引く = async (p, 名, y) => { const a = await p.evaluate(q => { const r = document.querySelector(q).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, 選(名)); await p.mouse.move(a[0], a[1]); await p.mouse.down(); await p.mouse.move(a[0] + 5, (a[1] + y) / 2, { steps: 4 }); await p.mouse.move(a[0] + 9, y, { steps: 4 }); await p.mouse.up(); await p.waitForTimeout(500); };
  const 大きさ = async (p, w, h) => { await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(350); };
  const 甲 = '受け渡し箱', 乙 = 'カレンダー';
  for (const [形, アプリ, w, h, 携帯] of [['スマホ', false, 390, 800, true], ['小窓', true, 390, 800, true], ['パソコン', false, 1300, 800, false]]) {
    console.log('== ' + 形); const p = await 開く(アプリ, w, h, 携帯);
    if (アプリ) await p.evaluate(() => __ykOpen('メニュー', 0.44, 800)); await p.waitForTimeout(500); if (アプリ) await p.evaluate(() => __画.メニューを開く(false));
    見る('窓を2つしまう', [await しまう(p, 甲), await しまう(p, '仕事道具')], [true, true]);
    const 灯 = await 姿(p), 札 = await 姿(p, 甲); 見る('タブは ランタンと同じ木・同じ大きさ・同じ縁', 同じ(札), 同じ(灯)); 見る('大きさ', [札.幅, 札.高, 札.木目], [32, 60, true]); 見る('左のはし・右のはし', [札.左, 灯.右], [0, 0]);
    見る('2つは重ならない', Math.abs(await 中(p, 甲) - await 中(p, 乙)) >= 60, true); await 写す(p, 形 + '_しまった');
    const 前 = [await 姿(p, 甲), await 姿(p, 乙), await 姿(p)];
    await p.evaluate(() => __画.メニューを開く(true)); await p.waitForTimeout(700); 見る('メニューを開いても 何も変わらない', [await 姿(p, 甲), await 姿(p, 乙), await 姿(p)], 前); await 写す(p, 形 + '_メニュー');
    await p.evaluate(() => __画.メニューを開く(false)); await p.waitForTimeout(500); 見る('閉じても 変わらない', [await 姿(p, 甲), await 姿(p, 乙), await 姿(p)], 前);
    await 引く(p, 甲, 600); 見る('引いて動かす（横へは動かない）', [(await 姿(p, 甲)).左, await p.evaluate(q => !!document.querySelector(q), 選(甲))], [0, true]); 見る('置いた所', await 中(p, 甲), 600); 見る('ほかの札は そのまま', await 中(p, 乙), 前[1].中); 見る('灯は そのまま', await 中(p), 前[2].中);
    if (アプリ) { const y = await p.evaluate(() => window.__札.find(x => x.名 === '受け渡し箱').y); 見る('アプリへ場所が届く', Math.round(y * 800), 600); }
    await 大きさ(p, w, 480); 見る('低くなっても見える所', (await 中(p, 甲)) <= 442, true); await 大きさ(p, w, h); 見る('戻ったら 置いた所', await 中(p, 甲), 600);
    if (携帯) { await 大きさ(p, 800, 390); await 引く(p, 甲, 90); await 写す(p, 形 + '_横'); 見る('横で置いた', await 中(p, 甲), 90); await 大きさ(p, w, h); 見る('縦は 縦の所', await 中(p, 甲), 600); }
    if (アプリ) { 見る('アプリへ 横の場所も', await p.evaluate(() => { const x = window.__札.find(x => x.名 === '受け渡し箱'); return [Math.round(x.y * 800), Math.round(x.横 * 390)]; }), [600, 90]);
      見る('アプリで動かした場所を 宿が覚える', await p.evaluate(() => __ykFuda('受け渡し箱', 0.25, 800)), true); await p.waitForTimeout(300); 見る('同じ所に出る', await 中(p, 甲), 200); 見る('アプリへ同じ値が返る', await p.evaluate(() => window.__札.find(x => x.名 === '受け渡し箱').y), 0.25); await p.evaluate(() => __ykFuda('受け渡し箱', 0.75, 800)); 見る('無い札は 何もしない', await p.evaluate(() => __ykFuda('ないよ', 0.5, 800)), false); }
    if (アプリ) { await p.evaluate(() => { __画.メニューを開く(true); }); await p.waitForTimeout(600); await 引く(p, 乙, 300); 見る('メニューを開いたまま引いても メニューは閉じない', [await 中(p, 乙), await p.evaluate(() => !document.querySelector('.土台-メニュー').hidden)], [300, true]); await p.evaluate(() => __ykBack()); await p.waitForTimeout(500); 見る('戻るボタンでも 札は残る', await p.evaluate(() => document.querySelectorAll('.wk-左の札').length), 2); }
    await p.evaluate(q => document.querySelector(q).click(), 選(甲)); await p.waitForTimeout(500); 見る('押すと窓が戻り、札は消える', await p.evaluate(q => [!!document.querySelector(q), [...document.querySelectorAll('[data-窓]')].some(e => !e.hidden)], 選(甲)), [false, true]);
    await p.evaluate(() => { const w = [...document.querySelectorAll('[data-窓]')].filter(e => !e.hidden).pop(); w.querySelector('[aria-label="最小化"]').click(); }); await p.waitForTimeout(400); 見る('またしまっても 同じ所', await 中(p, 甲), 600);
    if (!携帯) { await p.evaluate(() => document.querySelector('.土台-灯').click()); await p.waitForTimeout(900); await 写す(p, 形 + '_チャット'); 見る('チャットを開いても タブは変わらない', 同じ(await 姿(p, 甲)), 同じ(札)); 見る('チャットを開いても ランタンは同じ木', 同じ(await 姿(p)), 同じ(灯)); }
    await 読む(p); await しまう(p, 甲); 見る('宿を開き直しても 同じ所', await 中(p, 甲), 600); await p.context().close();
  }
  見る('まちがいの知らせ', 誤, []);
  await b.close(); s.close(); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.log('❌ 止まった', e); process.exit(1); });
