// 秘密の部屋（回せる部屋・版17）: 家具を1つずつ指で押して 家具の表（具表）と同じ動きになるか・長押し・2回押し・🧊 で2Dに戻る・愛莉とセツナで同じ作り・窓の外・額・休み・子の絵が動くか
//   NODE_PATH=… CHROMIUM=… node 試し/秘密の3Dの試し.js
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const R = path.join(__dirname, '..', '..'), 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.mp4': 'video/mp4' };
let 落ち = 0; const 見る = (名, ok, 詳) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(詳))); };
(async () => {
  const s = http.createServer((q, r) => {
    const p = decodeURIComponent(q.url.split('?')[0]); if (p.startsWith('/_')) { r.statusCode = 404; return r.end('{}'); }
    let f = path.join(R, p); if (f.endsWith('/')) f += 'index.html'; if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); }
    r.setHeader('Content-Type', 型[path.extname(f)] || 'application/octet-stream'); let b = fs.readFileSync(f);
    if (/秘密の部屋\.js$/.test(f)) b = b.toString().replace("'use strict';", "'use strict'; window.__秘 = function (x) { return eval(x); };"); if (/宿の広間\.js$/.test(f)) b = b.toString().replace("'use strict';", "'use strict'; window.__広 = function (x) { return eval(x); };"); r.end(b);
  });
  await new Promise(r => s.listen(0, r));
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const 形 = {};
  for (const 主 of ['愛莉', 'セツナ']) {
    const c = await b.newContext({ viewport: { width: 412, height: 840 }, serviceWorkers: 'block', hasTouch: true, isMobile: true }), p = await c.newPage(), 誤 = []; p.on('pageerror', e => 誤.push(String(e)));
    const 秘 = x => p.evaluate(x => __秘(x), x), 待 = (x, ms) => p.waitForFunction(x => __秘(x), x, { timeout: ms || 8000 }).then(() => true, () => false);
    await p.goto('http://localhost:' + s.address().port + '/chat-koe/'); await p.waitForTimeout(1200);
    if (!await p.evaluate(() => __広('!!立'))) await p.evaluate(() => document.querySelector('[data-広3-替]').click()); await p.waitForTimeout(1200); // みんなの部屋も 回せる部屋のまま入る
    await 秘(`開く('${主}')`); await 待(`!!場 && Object.keys(箱たち).length === 6 && !場.根.querySelector('.立-壁絵:not([data-済])')`, 15000); await p.waitForTimeout(800); await 秘(`clearTimeout(愛.時計)`);
    形[主] = await 秘(`JSON.stringify([Object.keys(箱たち).map(function (k) { return [k, 箱たち[k].style.translate, 箱たち[k].querySelectorAll('.立-面').length]; }), Array.from(場.根.querySelectorAll('.立-面')).map(function (e) { return e.getAttribute('data-画'); })])`);
    // 部屋の絵: 板（こちらを向く）でなく箱・決まった大きさの canvas
    見る(主 + ' ベッド・ステージ・宝箱・ソファ・机・低い机は箱', await 秘(`['bed','stage','box','seat','desk','低机'].every(function (k) { return 箱たち[k] && 箱たち[k].querySelectorAll('.立-面').length >= 5; })`));
    const 重 = await 秘(`[Array.from(場.根.querySelectorAll('canvas')).reduce(function (n, c) { return n + c.width * c.height * 4; }, 0) / 1048576, Array.from(場.根.querySelectorAll('.立-面,.立-壁,.立-床,.立-影')).filter(function (e) { return getComputedStyle(e).backgroundImage !== 'none'; }).length]`); 見る(主 + ' 絵は ぜんぶ決まった大きさの canvas（合計 40MB まで）', 重[0] > 5 && 重[0] < 40 && 重[1] === 0, 重);
    見る(主 + ' 面の絵は ぜんぶある', await p.evaluate(async () => { const u = [...new Set([...document.querySelectorAll('.秘-根 [data-画]')].map(e => e.getAttribute('data-画')))]; return u.length > 20 && (await Promise.all(u.map(x => fetch(x).then(r => r.ok)))).every(Boolean); }));
    { const 写 = () => p.evaluate(() => { const c = document.querySelector('.秘-姿層 canvas.動-絵'); if (!c) return ''; const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let h = 0; for (let i = 0; i < d.length; i += 397) h = (h * 31 + d[i]) | 0; return String(h); }); await p.waitForFunction(() => document.querySelector('.秘-姿層 canvas.動-絵'), null, { timeout: 15000 }).catch(() => { }); const a = new Set(); for (let i = 0; i < 8; i++) { a.add(await 写()); await p.waitForTimeout(150); } 見る(主 + ' 子の動く絵が動いている（みんなの部屋が回せる部屋のままでも）', a.size >= 3 && !a.has(''), [...a]); }
    // 押す: 指で押せる所を画面からさがす
    await 秘(`(愛莉.style.pointerEvents = 'none', window.__押 = [], 具表.forEach(function (f) { var 元 = f[6]; f[6] = function () { __押.push(f[0]); if (f[0] === 'desk') return; return 元.apply(null, arguments); }; }), 1)`);
    const 探 = async 選 => { for (const 角 of [-22, 20, 60, -60, 110, 180]) { await 秘(`(場.回す(${角}), 1)`); await p.waitForTimeout(160); const q = await p.evaluate(選 => { for (let y = 130; y < 800; y += 8) for (let x = 10; x < 385; x += 8) { const 当 = (x, y) => { const e = document.elementFromPoint(x, y); return e && e.closest(選); }; if (当(x, y) && 当(x + 6, y) && 当(x - 6, y) && 当(x, y + 5) && 当(x, y - 5)) return [x, y]; } return null; }, 選); if (q) return q; } return null; };
    const 片 = async () => { await 秘(`(寝室の窓を閉じる(), 踊り && ダンスをやめる(), 札たち.選ぶ('部屋'), clearTimeout(愛.時計), 1)`); await p.evaluate(() => document.querySelectorAll('.部-ゲージ,[data-ゲージ]').forEach(e => e.remove())); await p.waitForTimeout(400); };
    const 起きる = { bed: `!!寝室の窓`, stage: `!!(踊り && 寝台 && 寝台.印 === 'stage')`, box: `!面['宝箱'].hidden`, sweets: `!吹.hidden && !!面['部屋'].querySelector('.秘-舞')`, cocoa: `!吹.hidden && !!面['部屋'].querySelector('.秘-舞')`, seat: `!吹.hidden`, chandelier: `!吹.hidden && !!面['部屋'].querySelector('.秘-舞')`, desk: `true` };
    for (const 印 of Object.keys(起きる)) {
      await 秘(`(吹.hidden = true, __押.length = 0, 場.戻す(), 1)`); await p.waitForTimeout(500);
      const q = await 探(['bed', 'stage', 'box', 'seat', 'desk'].includes(印) ? '.秘3-箱[data-箱具="' + 印 + '"]' : '.秘-具[data-秘具="' + 印 + '"]'); if (!q) { 見る(主 + ' ' + 印 + ' を押せる', false, '画面に見えない'); continue; }
      await p.touchscreen.tap(q[0], q[1]); const ok = await 待(起きる[印], 3500), 押 = await 秘(`__押`); 見る(主 + ' ' + 印 + ' を押すと 前と同じ動き', ok && (印 === 'bed' || 押.length === 1 && 押[0] === 印), [ok, 押]); await 片();
    }
    { await 秘(`(吹.hidden = true, __押.length = 0, 1)`); const q = await 探('.秘3-窓壁[data-壁=奥]'); if (q) await p.touchscreen.tap(q[0], q[1]); 見る(主 + ' 星の見える窓', !!q && await 秘(`__押[0] === 'stars' && !吹.hidden`), await 秘(`__押`)); }
    // 長押し = 大きさ。箱も大きくなる
    { const q = await 探('.秘3-箱[data-箱具="box"]'), cd = await c.newCDPSession(p); await cd.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: q[0], y: q[1] }] }); await p.waitForTimeout(900); await cd.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await p.waitForTimeout(400); 見る(主 + ' 長押しで 大きさのゲージ', await p.evaluate(() => !!document.querySelector('.部-ゲージ,[data-ゲージ]')) || await 秘(`部屋.querySelector('.秘-具[data-秘具="box"]').hasAttribute('data-調整')`)); await 片();
      見る(主 + ' 大きさを変えると 箱も変わる', await 秘(`(具の大.box = 1.5, 具の大きさ(部屋.querySelector('.秘-具[data-秘具="box"]')), 箱たち.box.style.scale.indexOf('1.5') === 0)`)); await 秘(`(具の大.box = 1, 具の大きさ(部屋.querySelector('.秘-具[data-秘具="box"]')), 1)`); }
    { await 秘(`(__押.length = 0, 1)`); const q = await 探('.秘3-箱[data-箱具="seat"]'); await p.touchscreen.tap(q[0], q[1]); await p.waitForTimeout(60); await p.touchscreen.tap(q[0], q[1]); 見る(主 + ' 2回続けて押すと寄る', await 待(`場.寄せ中()`, 2500)); await 秘(`(場.戻す(), 1)`); await p.waitForTimeout(700); }
    // 窓の外: 3つの壁で違う絵・回すと変わる
    const 空 = 名 => 秘(`(function () { var c = 場.壁['${名}'].querySelector('.立-空'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, h = 0; for (var i = 0; i < d.length; i += 397) h = (h * 31 + d[i]) | 0; return h; })()`);
    await 秘(`(場.回す(-20), 1)`); await p.waitForTimeout(400); const 空1 = [await 空('奥'), await 空('左'), await 空('手前')]; await 秘(`(場.回す(20), 1)`); await p.waitForTimeout(500); 見る(主 + ' 窓の外は 壁ごとに違い、回すと動く', new Set(空1).size === 3 && await 空('奥') !== 空1[0], 空1);
    // けんじの選んだ絵は 額に
    { await 秘(`(背景URL = '', 額を掛ける(), 1)`); const 前 = await 秘(`立の壁.左.額絵 ? 1 : 0`); await 秘(`(背景URL = '絵/広間/f17_shell_2room_s.webp', 部屋.setAttribute('data-描いた部屋', ''), 額を掛ける(), 1)`); 見る(主 + ' 選んだ部屋の絵は 暖炉の上の額に（ベッドは箱のまま）', !前 && await 待(`!!立の壁.左.額絵 && !箱たち.bed.hidden`, 8000), [前, await 秘(`[背景URL, 部屋.hasAttribute('data-描いた部屋'), !!立の壁.左.額絵]`)]); await 秘(`(背景URL = '', 部屋.removeAttribute('data-描いた部屋'), 額を掛ける(), 1)`); }
    // 休み
    await 秘(`(触った時 = Date.now() - 31000, 休みを見る(), 1)`); 見る(主 + ' 30秒さわらないと 歩きださない', await 秘(`静 && !休みのわけ['眠']`)); await 秘(`(触った時 = Date.now() - 181000, 休みを見る(), 1)`); 見る(主 + ' 3分で眠る', await 秘(`!!休みのわけ['眠'] && 根.hasAttribute('data-休む')`)); await p.touchscreen.tap(206, 700); await p.waitForTimeout(200); 見る(主 + ' さわると起きる', await 秘(`!静 && !休みのわけ['眠']`)); await 片();
    // 🧊 で2D・もどる
    await p.click('[data-秘-立体]'); await p.waitForTimeout(500); 見る(主 + ' 🧊 で 前の2Dの部屋に戻る（家具のボタンが全部もどる）', await 秘(`!場 && 部屋.querySelectorAll('.秘-具').length === 9 && !部屋.querySelector('[data-札だけ],.秘3-箱,.立-舞台') && Array.from(部屋.querySelectorAll('.秘-具')).every(function (b) { return b.closest('.秘-部屋') && !b.hidden; })`)); await p.click('[data-秘-立体]'); await p.waitForTimeout(900); 見る(主 + ' もう1度で3D', await 秘(`!!場 && Object.keys(箱たち).length === 6 && 部屋.querySelectorAll('[data-札だけ]').length === 5`));
    // 出口: みんなの部屋が また動きだす
    await 秘(`閉じる()`); await p.waitForTimeout(900); 見る(主 + ' 閉じると みんなの部屋にもどって 動く', await p.evaluate(() => !document.documentElement.hasAttribute('data-秘密') && __広('!!立 && !休むか()')) && await p.evaluate(async () => { let n = 0; const f = __広('写す'); return typeof f === 'function'; }));
    見る(主 + ' まちがいなし', !誤.length, 誤); await c.close();
  }
  見る('愛莉の部屋とセツナの部屋は まったく同じ作り', 形.愛莉 === 形.セツナ && 形.愛莉.length > 500);
  await b.close(); s.close(); process.exit(落ち ? 1 : 0);
})();
