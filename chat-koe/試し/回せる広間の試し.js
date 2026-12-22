// 🧊 みんなの部屋を指で回せる形（宿の広間 版32 試作）の試し。使い方: NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/回せる広間の試し.js
const fs = require('fs'), path = require('path'), http = require('http'), { chromium } = require('playwright');
const 根 = path.resolve(__dirname, '..', '..'), 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.jpg': 'image/jpeg' };
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補))); };
(async () => {
  const s = http.createServer((q, r) => {
    let f = path.join(根, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
    if (!f.startsWith(根) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); }
    let b = fs.readFileSync(f); r.setHeader('Content-Type', 型[path.extname(f)] || 'application/octet-stream');
    if (/宿の広間\.js$/.test(f)) b = b.toString().replace("'use strict';", "'use strict'; window.__広 = function (x) { return eval(x); };");
    r.end(b);
  });
  await new Promise(r => s.listen(0, r));
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  const 開く = async (o = {}) => {
    const c = await b.newContext({ viewport: { width: o.w || 412, height: o.h || 840 }, serviceWorkers: 'block', hasTouch: !o.w }), p = await c.newPage(), 誤 = []; p.on('pageerror', e => 誤.push(String(e)));
    await p.goto('http://localhost:' + s.address().port + '/chat-koe/'); await p.waitForTimeout(1500);
    return { c, p, 誤, 広: x => p.evaluate(x => __広(x), x), 待: (x, ms) => p.waitForFunction(x => __広(x), x, { timeout: ms || 12000 }).then(() => true, () => false) };
  };
  const 子の足 = `子表.filter(function (c) { return !c.隠; }).map(function (c) { var a = c.体.getBoundingClientRect(), m = c.板.影.getBoundingClientRect(); return [c.名, Math.round(a.bottom - (m.top + m.height / 2)), Math.round(a.height)]; })`;
  await Promise.all([
    (async () => { // 行き来・着いているか・回す
      const t = await 開く(); 見る('はじめは今までの部屋', await t.広(`!立 && 舞台.children.length > 10`)); const 前 = await t.広(`JSON.stringify(置き場) + 子表.length`);
      await t.p.click('[data-広3-替]'); 見る('🧊 で回せる部屋になる', await t.広(`!!立 && 根.hasAttribute('data-立体')`)); await t.p.waitForTimeout(1500);
      見る('壁の絵4枚と床が読めている', await t.待(`[].every.call(根.querySelectorAll('.広3-壁の絵,.広3-床の絵'), function (i) { return i.hasAttribute('data-済'); })`));
      for (const [a, k] of [[-14, 66], [70, 50], [200, 74]]) { await t.p.evaluate(([a, k]) => { const e = document.querySelector('.広-根 .立-地'); e.style.setProperty('--立-角', a + 'deg'); e.style.setProperty('--立-傾き', k + 'deg'); }, [a, k]); const r = await t.広(子の足); 見る('みんな床に着いている（角' + a + '・傾き' + k + '）', r.length >= 4 && r.every(x => Math.abs(x[1]) <= 6), r); }
      const 角 = await t.広(`立.場.見方().角`); await t.p.mouse.move(200, 640); await t.p.mouse.down(); await t.p.mouse.move(260, 645, { steps: 4 }); await t.p.mouse.move(320, 645, { steps: 4 }); await t.p.mouse.up(); await t.p.waitForTimeout(500);
      見る('指でなぞると回る', Math.abs(await t.広(`立.場.見方().角`) - 角) > 20); 見る('なぞっても板や窓が開かない', await t.p.evaluate(() => !document.documentElement.hasAttribute('data-話す')));
      見る('歩いている子がいる', await t.待(`子表.some(function (c) { return c.板 && c.板.動き; })`, 15000));
      await t.p.reload(); await t.p.waitForTimeout(1800); 見る('開き直しても回せる部屋のまま', await t.広(`!!立`));
      await t.p.click('[data-広3-替]'); 見る('🖼 で今までの部屋にもどる', await t.広(`!立 && !根.querySelector('.立-舞台') && 子表.every(function (c) { return c.e.parentNode === 舞台; })`)); 見る('家具の並びは変わらない', await t.広(`JSON.stringify(置き場) + 子表.length`) === 前);
      見る('行き来: まちがいなし', !t.誤.length, t.誤); await t.c.close();
    })(),
    (async () => { // 家具の役・秘密の入口・子を押す・床へ歩かせる・スクリーン・家具を動かす
      const t = await 開く({ w: 1100, h: 760 }); await t.p.click('[data-広3-替]'); await t.p.waitForTimeout(1200); await t.p.evaluate(() => { const e = document.querySelector('.広-根 .立-地'); e.style.setProperty('--立-角', '0deg'); });
      const 押 = id => t.p.evaluate(id => { const e = document.querySelector('.広3-家[data-家具="' + id + '"]'); e.dispatchEvent(new MouseEvent('click', { bubbles: true })); }, id);
      const 暗 = await t.広(`暗い`); await 押('lamp'); 見る('ランプで明かりが変わる', await t.広(`暗い`) === !暗); if (await t.広(`!暗い`)) await 押('lamp');
      const 奥 = await t.p.evaluate(() => { const r = document.querySelector('.広3-壁[data-壁="奥"]').getBoundingClientRect(); return [r.left + r.width * .75, r.top + r.height * .55]; }); if (!(await t.広(`窓あき`))) { await t.p.mouse.dblclick(奥[0], 奥[1]); } 見る('奥の窓を2回押すと開く', await t.広(`窓あき`));
      await t.広(`立体を切る()`); 見る('窓: 今までの部屋に切りかえると閉まる', await t.広(`!窓あき && !根.hasAttribute('data-開')`)); await t.広(`窓を切る(), 立体を切る()`); 見る('窓: 回せる部屋に切りかえても閉まる', await t.広(`!窓あき`));
      await t.広(`(function () { var f = window.setTimeout; window.setTimeout = function (g, ms) { return f(g, ms >= 25000 ? ms / 100 : ms); }; 窓を切る(); window.setTimeout = f; })()`); await t.p.waitForTimeout(700); 見る('窓: 花びらは25秒でやむ（窓はまだあいている）', await t.広(`窓あき && 根.hasAttribute('data-花やむ') && getComputedStyle(根.querySelector('.広3-空気 .広-花')).animationPlayState === 'paused'`)); await t.p.waitForTimeout(1700); 見る('窓: 3分で閉まる', await t.広(`!窓あき && !根.hasAttribute('data-開')`)); await t.p.reload(); await t.p.waitForTimeout(1800); 見る('窓: 開き直しても閉まっている', await t.広(`!!立 && !窓あき`));
      await t.p.evaluate(() => { const e = document.querySelector('.広-根 .立-地'); e.style.setProperty('--立-角', '0deg'); });
      見る('家具はこの部屋の絵で、棚とカウンターは箱', await t.広(`['shelf','island'].every(function (id) { return 立.家[id].箱 && 立.家[id].板.querySelectorAll('.立-面').length >= 5; }) && decodeURIComponent(立.家.sofa.img.src).indexOf('立体/ソファ') > 0`)); 見る('今までの部屋の家具の絵は前のまま', await t.広(`/f17_sofa/.test(家具の絵.sofa.src) && /f17_shelf/.test(家具の絵.shelf.src)`));
      見る('子の動画は 部屋の中に置かず、布に写す', await t.待(`!根.querySelector('.広-子 video') && !!根.querySelector('.広-子 canvas')`, 15000)); 見る('一度に動く子は3人まで', await t.広(`子表.filter(function (c) { return c.台 && c.今ポ && !c.休; }).length <= 3`));
      await t.広(`立.場.根.dispatchEvent(new PointerEvent('pointerdown', { pointerId: 5, clientX: 300, clientY: 500, bubbles: true }))`); await t.広(`立.場.根.dispatchEvent(new PointerEvent('pointermove', { pointerId: 5, clientX: 360, clientY: 500, bubbles: true }))`); 見る('回している間は動画が休む', await t.広(`子表.every(function (c) { return !c.台 || c.休; })`)); await t.広(`立.場.根.dispatchEvent(new PointerEvent('pointerup', { pointerId: 5, clientX: 360, clientY: 500, bubbles: true }))`); 見る('離すとまた動く', await t.待(`!立.回し中`)); await t.広(`立.場.根.dispatchEvent(new PointerEvent('pointerdown', { pointerId: 6, clientX: 300, clientY: 500, bubbles: true })), 立.場.根.dispatchEvent(new PointerEvent('pointerup', { pointerId: 6, clientX: 300, clientY: 500, bubbles: true })), 立.場.回す(0)`);
      for (const [id, 主] of [['shelf', '愛莉'], ['island', 'セツナ']]) { await t.広(`本棚をずらす(true, '${主}')`); await t.p.waitForTimeout(1000); 見る(主 + ' の床の扉が出る', await t.広(`!!立.扉`)); await t.p.evaluate(() => document.querySelector('.広3-扉').click()); const 開 = await t.広(`床扉.hasAttribute('data-開') && 扉の主`); await t.p.waitForTimeout(700); 見る(主 + ' の扉が開いて、元にもどる', 開 === 主 && await t.広(`!ずれ中 && !立.扉`), 開); }
      const c = await t.広(`(function () { var c = 子表.filter(function (c) { return !c.隠 && !c.役; })[0]; その場で止める(c); c.体.dispatchEvent(new MouseEvent('click', { bubbles: true })); return [c.名, 吹.hidden, 選んだ子 === c]; })()`); 見る('子を押すとひとこと', !c[1] && c[2], c);
      const 行 = await t.広(`(function () { var c = 選んだ子; window.__行 = c; var ev = new MouseEvent('click', { bubbles: true }); Object.defineProperty(ev, 'offsetX', { value: 700 }); Object.defineProperty(ev, 'offsetY', { value: 820 }); 立.場.床.dispatchEvent(ev); return true; })()`); 見る('押した床へ歩く', await t.待(`Math.abs(__行.x - 700 / 立W * W) < 90 && __行.e.hasAttribute('data-歩')`, 9000), await t.広(`[__行.x, __行.y]`));
      await 押('cord'); await t.p.waitForTimeout(1900); const 幕 = await t.p.evaluate(() => { const r = document.querySelector('.幕-面').getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom, innerWidth, innerHeight].map(Math.round); }); 見る('スクリーンが画面の中に降りる', 幕[0] >= 0 && 幕[1] >= 0 && 幕[2] <= 幕[4] && 幕[3] <= 幕[5] && 幕[2] - 幕[0] > 250, 幕); await t.広(`スクリーンを閉じる()`);
      await t.広(`配置する(true)`); 見る('家具を動かす間は今までの部屋', await t.広(`!立 && 根.hasAttribute('data-配置')`)); await t.広(`配置する(false)`); 見る('おわると回せる部屋にもどる', await t.広(`!!立`));
      await t.p.evaluate(() => document.documentElement.setAttribute('data-話す', '')); await t.p.waitForTimeout(400); 見る('話す板の横に寄る', await t.広(`parseFloat(立.場.根.style.right) > 100`)); await t.p.evaluate(() => document.documentElement.removeAttribute('data-話す'));
      見る('押す: まちがいなし', !t.誤.length, t.誤); await t.c.close();
    })()
  ]);
  await b.close(); s.close(); process.exit(落ち ? 1 : 0);
})();
