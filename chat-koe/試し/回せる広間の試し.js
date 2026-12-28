// 🧊 みんなの部屋を指で回せる形（宿の広間 版32 試作）の試し。使い方: NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/回せる広間の試し.js
const fs = require('fs'), path = require('path'), http = require('http'), { chromium } = require('playwright');
const 根 = path.resolve(__dirname, '..', '..'), 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.jpg': 'image/jpeg' };
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補))); };
(async () => {
  const s = http.createServer((q, r) => {
    let f = path.join(根, decodeURIComponent(q.url.split('?')[0])); if (/[\\/]$/.test(f)) f += 'index.html';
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
      const t = await 開く(); 見る('はじめから回せる部屋・右上のボタンはない', await t.広(`!!立 && 根.hasAttribute('data-立体') && !根.querySelector('.広3-札,[data-広3-替]') && 舞台.children.length === 1`));
      { await t.広(`(道具.しまう.書く('立体', '0'), 1)`); await t.p.reload(); await t.p.waitForTimeout(1800); 見る('前に「絵の部屋」を選んでいた端末も 回せる部屋で開く', await t.広(`!!立`)); }
      見る('壁の絵4枚と床が読めている', await t.待(`[].every.call(根.querySelectorAll('.立-壁絵,.立-床絵'), function (i) { return i.hasAttribute('data-済'); })`));
      for (const [a, k] of [[-14, 66], [70, 50], [200, 74]]) { await t.p.evaluate(([a, k]) => { const e = document.querySelector('.広-根 .立-地'); e.style.setProperty('--立-角', a + 'deg'); e.style.setProperty('--立-傾き', k + 'deg'); }, [a, k]); const r = await t.広(子の足); 見る('みんな床に着いている（角' + a + '・傾き' + k + '）', r.length >= 4 && r.every(x => Math.abs(x[1]) <= 6), r); }
      const 角 = await t.広(`立.場.見方().角`); await t.p.mouse.move(200, 640); await t.p.mouse.down(); await t.p.mouse.move(260, 645, { steps: 4 }); await t.p.mouse.move(320, 645, { steps: 4 }); await t.p.mouse.up(); await t.p.waitForTimeout(500);
      見る('指でなぞると回る', Math.abs(await t.広(`立.場.見方().角`) - 角) > 20); 見る('なぞっても板や窓が開かない', await t.p.evaluate(() => !document.documentElement.hasAttribute('data-話す')));
      見る('歩いている子がいる', await t.待(`子表.some(function (c) { return c.板 && c.板.動き; })`, 15000));
      await t.p.reload(); await t.p.waitForTimeout(1800); 見る('開き直しても回せる部屋のまま', await t.広(`!!立`));
      { await t.広(`(立.場.見せる({ x: 200, y: 150, 寄り: 2.9 }), 1)`); await t.広(`(function () { for (var i = 0; i < 2; i++) 立.場.床.dispatchEvent(new MouseEvent('click', { bubbles: true })); })()`); await t.p.waitForTimeout(1500); 見る('何もない床を続けて2回押すと はじめの目線にもどる', await t.広(`Math.abs(立.場.見方().寄り - 2.6) < .05`), await t.広(`立.場.見方()`)); }
      { // 部屋の点と画面の点の行き来（家具を指で運ぶ時の計算）
        const 差 = await t.広(`(立.場.見せる({ 角: 35, 傾き: 58, 寄り: 1.4, x: 60, y: -40 }), [[200, 300, 0], [900, 700, 122], [600, 100, 300]].map(function (q) { var R = 立.場.根.getBoundingClientRect(), s = 立.場.画面の点(q[0], q[1], q[2]), r = 立.場.光線(s.x + R.left, s.y + R.top), t = (q[2] - r[0][2]) / r[1][2]; return Math.hypot(r[0][0] + r[1][0] * t - q[0], r[0][1] + r[1][1] * t - q[1]); }))`); 見る('指の先が 部屋のどこを指すかが合っている', 差.every(d => d < .5), 差); }
      見る('はじめ: まちがいなし', !t.誤.length, t.誤); await t.c.close();
    })(),
    (async () => { // 家具の役・秘密の入口・子を押す・床へ歩かせる・スクリーン・家具を動かす
      const t = await 開く({ w: 1100, h: 760 }); await t.p.waitForTimeout(1200); await t.p.evaluate(() => { const e = document.querySelector('.広-根 .立-地'); e.style.setProperty('--立-角', '0deg'); });
      const 押 = id => t.p.evaluate(id => { const e = document.querySelector('.広3-家[data-家具="' + id + '"]'); e.dispatchEvent(new MouseEvent('click', { bubbles: true })); }, id);
      const 暗 = await t.広(`暗い`); await 押('lamp'); 見る('ランプで明かりが変わる', await t.広(`暗い`) === !暗); if (await t.広(`!暗い`)) await 押('lamp');
      const 奥 = await t.p.evaluate(() => { const r = document.querySelector('.広3-壁[data-壁="奥"]').getBoundingClientRect(); return [r.left + r.width * .75, r.top + r.height * .55]; }); if (!(await t.広(`窓あき`))) { await t.p.mouse.dblclick(奥[0], 奥[1]); } 見る('奥の窓を続けて2回押しても開く', await t.広(`窓あき`));
      await t.広(`窓を閉める()`); 見る('窓: 閉まる', await t.広(`!窓あき && !根.hasAttribute('data-開')`));
      await t.広(`(function () { var f = window.setTimeout; window.setTimeout = function (g, ms) { return f(g, ms >= 25000 ? ms / 100 : ms); }; 窓を切る(); window.setTimeout = f; })()`); await t.p.waitForTimeout(700); 見る('窓: 花びらは25秒でやむ（窓はまだあいている）', await t.広(`窓あき && 根.hasAttribute('data-花やむ') && getComputedStyle(根.querySelector('.広3-空気 .広-花')).animationPlayState === 'paused'`)); await t.p.waitForTimeout(1700); 見る('窓: 3分で閉まる', await t.広(`!窓あき && !根.hasAttribute('data-開')`)); await t.p.reload(); await t.p.waitForTimeout(1800); 見る('窓: 開き直しても閉まっている', await t.広(`!!立 && !窓あき`));
      await t.p.evaluate(() => { const e = document.querySelector('.広-根 .立-地'); e.style.setProperty('--立-角', '0deg'); });
      見る('家具はこの部屋の絵で、棚・カウンター・ソファ・机は箱', await t.広(`['shelf','island','sofa','table'].every(function (id) { return 立.家[id].箱 && 立.家[id].板.querySelectorAll('.立-面').length >= 5; })`));
      見る('子の動画は 部屋の中に置かず、布に写す', await t.待(`!根.querySelector('.広-子 video') && !!根.querySelector('.広-子 canvas')`, 15000)); 見る('一度に動く子は3人まで', await t.広(`子表.filter(function (c) { return c.台 && c.今ポ && !c.休; }).length <= 3`));
      await t.広(`立.場.根.dispatchEvent(new PointerEvent('pointerdown', { pointerId: 5, clientX: 300, clientY: 500, bubbles: true }))`); await t.広(`立.場.根.dispatchEvent(new PointerEvent('pointermove', { pointerId: 5, clientX: 360, clientY: 500, bubbles: true }))`); 見る('回している間は動画が休む', await t.広(`子表.every(function (c) { return !c.台 || c.休; })`)); await t.広(`立.場.根.dispatchEvent(new PointerEvent('pointerup', { pointerId: 5, clientX: 360, clientY: 500, bubbles: true }))`); 見る('離すとまた動く', await t.待(`!立.回し中`)); await t.広(`立.場.根.dispatchEvent(new PointerEvent('pointerdown', { pointerId: 6, clientX: 300, clientY: 500, bubbles: true })), 立.場.根.dispatchEvent(new PointerEvent('pointerup', { pointerId: 6, clientX: 300, clientY: 500, bubbles: true })), 立.場.回す(0)`);
      for (const [id, 主] of [['shelf', '愛莉'], ['island', 'セツナ']]) { await t.広(`本棚をずらす(true, '${主}')`); await t.p.waitForTimeout(1000); 見る(主 + ' の床の扉が出る', await t.広(`!!立.扉`)); await t.p.evaluate(() => document.querySelector('.広3-扉').click()); const 開 = await t.広(`立.扉.hasAttribute('data-開') && 扉の主`); await t.p.waitForTimeout(700); 見る(主 + ' の扉が開いて、元にもどる', 開 === 主 && await t.広(`!ずれ中 && !立.扉`), 開); }
      const c = await t.広(`(function () { var c = 子表.filter(function (c) { return !c.隠 && !c.役; })[0]; その場で止める(c); c.体.dispatchEvent(new MouseEvent('click', { bubbles: true })); return [c.名, 吹.hidden, 選んだ子 === c]; })()`); 見る('子を押すとひとこと', !c[1] && c[2], c);
      const 行 = await t.広(`(function () { var c = 選んだ子; window.__行 = c; var ev = new MouseEvent('click', { bubbles: true }); Object.defineProperty(ev, 'offsetX', { value: 700 }); Object.defineProperty(ev, 'offsetY', { value: 820 }); 立.場.床.dispatchEvent(ev); return true; })()`); 見る('押した床へ歩く', await t.待(`Math.abs(__行.x - 700 / 立W * W) < 90 && __行.e.hasAttribute('data-歩')`, 9000), await t.広(`[__行.x, __行.y]`));
      await 押('cord'); await t.p.waitForTimeout(1900); const 幕 = await t.p.evaluate(() => { const r = document.querySelector('.幕-面').getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom, innerWidth, innerHeight].map(Math.round); }); 見る('スクリーンが画面の中に降りる', 幕[0] >= 0 && 幕[1] >= 0 && 幕[2] <= 幕[4] && 幕[3] <= 幕[5] && 幕[2] - 幕[0] > 250, 幕); await t.広(`スクリーンを閉じる()`);
      { // 家具を動かす: 3Dの部屋の中で、指で持って運ぶ
        const 前見 = await t.広(`JSON.stringify(立.場.見方())`); await t.広(`配置する(true)`); await t.p.waitForTimeout(1200); 見る('家具を動かす間も 回せる部屋のまま', await t.広(`!!立 && 根.hasAttribute('data-配置')`)); await t.広(`(子表.forEach(function (c) { c.e.style.display = 'none'; }), 1)`);
        const 点 = (x, y, z) => t.広(`(function () { var R = 立.場.根.getBoundingClientRect(), s = 立.場.画面の点(${x}, ${y}, ${z}); return [s.x + R.left, s.y + R.top]; })()`), 所 = id => t.広(`(function () { var q = 床へ(位置('${id}')); return [q.x, q.y]; })()`), 引く = async (a, b) => { const p = await 点(...a), q = await 点(...b); await t.p.mouse.move(p[0], p[1]); await t.p.mouse.down(); await t.p.mouse.move((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, { steps: 4 }); await t.p.mouse.move(q[0], q[1], { steps: 4 }); await t.p.waitForTimeout(200); await t.p.mouse.up(); await t.p.waitForTimeout(400); };
        let a = await 所('plant'); await 引く([a[0], a[1], 30], [a[0] + 110, a[1] + 90, 30]); let b2 = await 所('plant'); 見る('植木を 持った所から 110px・90px 動かせる・しまわれる', Math.hypot(b2[0] - a[0] - 110, b2[1] - a[1] - 90) < 12 && await t.広(`!!道具.しまう.読む('家具の置き場', {}).plant`), [a, b2]);
        a = await 所('shelf'); const k = await 所('island'); await 引く([a[0], a[1] + 31, 60], [k[0], k[1] + 31, 60]); b2 = await 所('shelf'); 見る('ほかの家具に重なる所には置けず もどる', Math.hypot(b2[0] - a[0], b2[1] - a[1]) < 1 && /置けない/.test(await t.広(`配置の字.textContent`)), [a, b2]);
        a = await 所('rug2'); await 引く([a[0], a[1] + 60, 0], [a[0] - 60, a[1] + 110, 0]); b2 = await 所('rug2'); 見る('敷物も動かせる', Math.abs(b2[0] - a[0] + 60) < 12, [a, b2]);
        a = await 所('lamp'); await 引く([a[0], a[1], 200], [a[0] - 300, 0, 420]); 見る('ランプは奥の壁に掛けられる', await t.広(`!床にあるか('lamp')`)); await t.広(`(置き場 = {}, 道具.しまう.書く('家具の置き場', 置き場), 家具が変わった(), 1)`); 見る('はじめの並びにもどせる', await t.広(`床にあるか('lamp')`));
        a = await 所('sofa2'); { const q = await 点(a[0], a[1], 84); await t.p.mouse.click(q[0], q[1]); await t.p.waitForTimeout(400); 見る('動かさずに押すと 大きさのゲージ', await t.p.evaluate(() => /ソファ/.test((document.querySelector('.部-ゲージ,[data-ゲージ]') || document.body).textContent))); await t.p.evaluate(() => { const b = [...document.querySelectorAll('button')].find(b => /閉じる/.test(b.textContent) && b.offsetParent && b.closest('.部-ゲージ,[data-ゲージ]')); if (b) b.click(); }); }
        await t.広(`(子表.forEach(function (c) { c.e.style.display = ''; }), 配置する(false), 1)`); await t.p.waitForTimeout(300); 見る('おわると 前の目線にもどる', await t.広(`JSON.stringify(立.場.見方())`) === 前見 && await t.広(`!根.hasAttribute('data-配置')`)); }
      await t.広(`(道具.画面.話すを開く(true), 1)`); await t.p.waitForTimeout(700); 見る('話す板の横に寄る', await t.広(`parseFloat(立.場.根.style.right) > 100`)); await t.広(`(道具.画面.話すを開く(false), 1)`);
      見る('押す: まちがいなし', !t.誤.length, t.誤); await t.c.close();
    })()
    ,(async () => { // 12-23 けんじ「秘密の部屋に入れなくなっちゃった」「本棚の右のライトが埋もれてたり」: スマホの指で、押せるものを全部・秘密の入口を手順どおり。ライトは 自分で棚の中へ置いた人のつもりで
      const t = await 開く(); await t.広(`(道具.しまう.書く('家具の置き場', { lamp: [1160, 955], plant: [640, 1060] }), 道具.しまう.書く('暗い', false), 1)`); await t.p.reload(); await t.p.waitForTimeout(1800); await t.p.waitForTimeout(1500);
      await t.広(`(次の行い = function () { }, 子表.forEach(function (c) { clearTimeout(c.時計); その場で止める(c); c.x = 300; c.y = 1700; 動かす(c, c.x, c.y, 0); }), 1)`);
      見る('家具がどれもめりこんでいない', await t.広(`(function () { var a = Object.keys(立.所), だめ = []; a.forEach(function (i, m) { a.slice(m + 1).forEach(function (j) { var p = 立.所[i], q = 立.所[j]; if (Math.abs(p.x - q.x) < (立の足[i][0] + 立の足[j][0]) / 2 && Math.abs(p.y - q.y) < (立の足[i][1] + 立の足[j][1]) / 2) だめ.push(i + '-' + j); }); }); return だめ.length === 0; })()`)); 見る('しまってある置き場は変えない', await t.広(`置き場.lamp[0] === 1160`));
      const 探 = async 選 => { for (const 角 of [-14, 20, -50, 60, -90, 120, 180]) { await t.p.evaluate(角 => { __広('立.場').回す(角); const e = document.querySelector('.広-根 .立-地'); }, 角); await t.p.waitForTimeout(120); const q = await t.p.evaluate(選 => { for (let y = 70; y < 760; y += 9) for (let x = 14; x < 398; x += 9) { const e = document.elementFromPoint(x, y); if (e && e.closest(選) && [[6, 0], [-6, 0], [0, 6], [0, -6]].every(d => { const f = document.elementFromPoint(x + d[0], y + d[1]); return f && f.closest(選); })) return [x, y]; } return null; }, 選); if (q) return q; } return null; };
      const 押す = async (選, 回, 間) => { const q = await 探(選); if (!q) return false; for (let i = 0; i < (回 || 1); i++) { await t.p.touchscreen.tap(q[0], q[1]); await t.p.waitForTimeout(間 || 250); } return true; };
      await t.広(`(window.__役 = [], (function () { var f = 家具を押した; 家具を押した = function (id) { __役.push(id); return f(id); }; })(), window.__合 = [], ['秘密の入口', 'みんなと話す'].forEach(function (n) { if (道具.合図[n]) { var f = 道具.掲示板.出す; if (!window.__出) { window.__出 = 1; 道具.掲示板.出す = function (g, d) { __合.push([g === 道具.合図.秘密の入口 ? '秘密の入口' : g === 道具.合図.みんなと話す ? 'みんなと話す' : '', d && d.主]); return f.apply(this, arguments); }; } } }), 1)`);
      await t.p.evaluate(() => { const e = document.querySelector('.広-根 .立-地'); }); await t.広(`(立.場.見方(), 1)`); for (let i = 0; i < 9; i++) { await t.p.mouse.move(200, 500); await t.p.mouse.wheel(0, 200); } await t.p.waitForTimeout(300);
      見る('ライトを押すと暗くなる', await 押す('[data-家具=lamp]') && await t.広(`暗い`)); 見る('窓は1回であく', await 押す('.広3-壁[data-壁=奥]') && await t.広(`窓あき`)); await t.p.waitForTimeout(700); 見る('窓が開くのが見える（戸が動いた）', await t.広(`戸の今 === 1`));
      await t.p.waitForTimeout(400); await t.p.evaluate(() => { const e = document.querySelector('.広3-壁[data-壁=奥] .立-壁絵'); e.click(); e.click(); }); 見る('続けて2回でも1回ぶん（閉まる）', await t.広(`!窓あき`)); await t.p.waitForTimeout(800); await t.p.evaluate(() => { const e = document.querySelector('.広3-壁[data-壁=奥] .立-壁絵'); e.click(); e.click(); }); 見る('続けて2回でもあく', await t.広(`窓あき`));
      for (const [id, 主] of [['shelf', '愛莉'], ['island', 'セツナ']]) { await t.広(`__合.length = 0`); 見る('窓をあけて暗くして ' + id + ' を3回 → ' + 主 + ' の部屋の入口', await 押す('[data-家具=' + id + ']', 3, 200) && await t.広(`__合.some(function (x) { return x[0] === '秘密の入口' && x[1] === '${主}'; })`), await t.広(`__合`)); await t.p.waitForTimeout(500); await t.p.evaluate(() => { document.querySelectorAll('.sd-閉じる').forEach(e => e.click()); }); await t.広(`本棚をずらす(false)`); await t.p.waitForTimeout(400); }
      await t.p.waitForTimeout(900); await t.p.evaluate(() => { document.querySelectorAll('.sd-閉じる').forEach(e => e.click()); }); await t.p.waitForTimeout(300); // 遅れて出た合言葉の札が ひもを隠すことがある
      見る('ひもでスクリーン', await 押す('[data-家具=cord]') && await t.広(`根.hasAttribute('data-幕')`)); await t.広(`スクリーンを閉じる()`); await t.p.waitForTimeout(500);
      見る('机を押すと みんなと話す', await 押す('[data-家具=table]') && await t.広(`__役.indexOf('table') >= 0`)); await t.p.waitForTimeout(600); await t.広(`(道具.画面.ホームへ(), 1)`); await t.p.waitForTimeout(500); await t.p.reload(); await t.p.waitForTimeout(2200); await t.広(`(次の行い = function () { }, 子表.forEach(function (c) { clearTimeout(c.時計); その場で止める(c); c.x = 300; c.y = 1700; 動かす(c, c.x, c.y, 0); }), 1)`);
      見る('植木を5回で石ころ', await 押す('[data-家具=plant]', 5, 150) && await t.p.waitForFunction(() => /石ころ/.test(document.body.innerText), null, { timeout: 3000 }).then(() => true, () => false));
      見る('指で押す: まちがいなし', !t.誤.length, t.誤); await t.c.close();
    })()
    ,(async () => { // 12-23 けんじ「スマホのバッテリー消費が急激に上がった」: 隠れている間・触っていない間は休み、戻ればすぐ動く
      const t = await 開く(); await t.p.waitForTimeout(2500);
      見る('部屋が見えている間は休まない', await t.広(`!休むか()`));
      const 空 = () => t.広(`立.空.x`), 進む = async () => { const a = await 空(); await t.p.waitForTimeout(1300); return a !== await 空(); };
      await t.広(`(次の行い = function () { }, 1)`); await t.p.mouse.move(200, 760); 見る('空は少しずつ流れる', await 進む());
      await t.広(`(触った時 = Date.now() - 600000, 休みを見る(), 1)`); await t.p.waitForTimeout(400); 見る('10分さわらなくても 見えている子はみんな動く・空も流れる', await 進む() && await t.広(`!眠 && !静 && !根.hasAttribute('data-止') && 子表.filter(function (c) { return c.台 && c.今ポ && !c.隠; }).every(function (c) { var r = c.e.getBoundingClientRect(); return !c.休 || r.left < -40 || r.left > innerWidth + 40; })`));
      await t.広(`(html.setAttribute('data-ひかえめ', '子 空 早'), 触った時 = Date.now() - 31000, 休みを見る(), 1)`); 見る('ひかえめ: 30秒さわらないと 空が止まる・動くのは1人まで', !(await 進む()) && await t.広(`子表.filter(function (c) { return c.台 && !c.休; }).length <= 1`));
      await t.広(`(触った時 = Date.now() - 181000, 休みを見る(), 1)`); await t.p.waitForTimeout(400); 見る('ひかえめ: 3分さわらないと ぜんぶ休む', await t.広(`眠 && 休むか() && 根.hasAttribute('data-止') && !子表.some(function (c) { return c.台 && !c.休; })`));
      await t.広(`(html.removeAttribute('data-ひかえめ'), 触った時 = Date.now() - 1900000, 休みを見る(), 1)`); 見る('ふだんも 30分さわらなければ休む', await t.広(`眠 && 休むか()`)); await t.p.touchscreen.tap(200, 640); 見る('触ると すぐ起きる', await t.広(`!眠 && !休むか() && !根.hasAttribute('data-止')`) && await 進む());
      await t.p.evaluate(() => document.querySelector('.土台-灯').click()); await t.p.waitForTimeout(3000); 見る('チャットの後ろでは休む', await t.広(`後ろ && 休むか()`) && !(await 進む()));
      await t.p.evaluate(() => document.querySelector('.土台-灯').click()); await t.p.waitForTimeout(2200); 見る('閉じると また動く', await t.広(`!休むか()`) && await 進む());
      見る('休み: まちがいなし', !t.誤.length, t.誤); await t.c.close();
    })()
    ,(async () => { // 12-23 けんじ「机とソファーが角度によって回転するから…ソファーの背もたれ側に机があったりとか」: 回しても向きが変わらない・座れる・家具にめりこまない
      const t = await 開く(); await t.p.waitForTimeout(2500); await t.広(`(次の行い = function () { }, 子表.forEach(function (c) { clearTimeout(c.時計); その場で止める(c); }), 1)`);
      const 向 = () => t.p.evaluate(() => ['sofa', 'sofa2', 'table'].map(id => { const f = document.querySelector('.広-根 .立-床 [data-家具=' + id + '],.広-根 [data-家具=' + id + '].立-箱'); return f && f.classList.contains('立-箱') ? getComputedStyle(f).transform + f.querySelectorAll('.立-面').length : ''; }).join('|'));
      const a = await 向(); await t.広(`(立.場.回す(170), 1)`); await t.p.waitForTimeout(300); 見る('ソファと机は 回しても向きが変わらない（面を組んだ箱）', /13\|none13\|none(10|9)$/.test(a) && a === await 向(), a);
      見る('机は どちらのソファの後ろにも来ない', await t.広(`立.所.table.y - 立.所.sofa.y > 150`));
      見る('部屋の中の絵は ぜんぶ決まった大きさの canvas（合計 60MB まで）', await t.p.evaluate(() => { const 舞 = document.querySelector('.広-根 .立-舞台'), 絵 = [...舞.querySelectorAll('.広3-家 img,.広3-壁 img')].length, 地 = [...舞.querySelectorAll('.立-面,.立-壁,.立-影,.立-箱影')].filter(e => getComputedStyle(e).backgroundImage !== 'none' || e.classList.contains('立-面') && e.tagName !== 'CANVAS').length, 計 = [...舞.querySelectorAll('canvas')].reduce((n, c) => n + c.width * c.height * 4, 0) / 1048576; console.log('部屋の canvas', 計.toFixed(1) + 'MB'); return !絵 && !地 && 計 > 5 && 計 < 60; }));
      { const 空 = () => t.広(`['奥','左','手前'].map(function (n) { var c = 立.場.壁[n].querySelector('.立-空'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, h = 0; for (var i = 0; i < d.length; i += 397) h = (h * 31 + d[i]) | 0; return h; })`); await t.広(`(立.空 = null, 立.場.回す(-20), 1)`); await t.p.waitForTimeout(400); const a = await 空(); await t.広(`(立.場.回す(25), 1)`); await t.p.waitForTimeout(400); const b = await 空(); 見る('窓の外は 壁ごとに違う景色で、回すと動く（見えない壁は描き直さない）', new Set(a).size === 3 && a[0] !== b[0] && a[2] === b[2], [a, b]); }
      見る('面の絵は ぜんぶある', await t.p.evaluate(async () => { const u = [...new Set([...document.querySelectorAll('.広-根 .立-面')].map(e => e.getAttribute('data-画')).filter(Boolean))]; return u.length > 14 && (await Promise.all(u.map(x => fetch(x).then(r => r.ok)))).every(Boolean); }));
      await t.広(`[['愛莉','星空ドレス'],['ミスト','騎士の服']].forEach(function (a) { 姿を替える(子を探す(a[0]), { 絵: '', 動く: null, ポーズ: 道具.動く絵.組(a[0], a[1]) }); })`); // 座る絵のある服で（ない子は ソファに座らない）
      await t.広(`(function () { [['愛莉', 'ソファ'], ['ミスト', 'テーブル席1'], ['セツナ', 'ソファ2']].forEach(function (g) { var c = 子を探す(g[0]); c.x = g[1] === 'ソファ2' ? 1000 : 560; c.y = 1500; 動かす(c, c.x, c.y, 0); 取った[g[1]] = c; 席に着く(c, function () { c.着いた = true; }); }); })()`);
      見る('3人とも席に着く', await t.p.waitForFunction(() => __広(`['愛莉', 'ミスト', 'セツナ'].every(function (n) { return 子を探す(n).着いた; })`), null, { timeout: 25000 }).then(() => true, () => false));
      見る('同じ席には座らない・セツナは座面の上', await t.広(`(function () { var a = 子を探す('愛莉').席, m = 子を探す('ミスト').席, s = 子を探す('セツナ').席; return a && m && s && a.名 !== m.名 && s.上 && 子を探す('セツナ').板.style.getPropertyValue('--立-z') !== ''; })()`));
      await t.広(`(歩く(子を探す('セツナ'), { x: 1000, y: 1650 }, function () { 子を探す('セツナ').着いた = 2; }), 1)`); 見る('立つと 床にもどって歩ける', await t.広(`(function () { var c = 子を探す('セツナ'); return !c.席 && c.板.style.getPropertyValue('--立-z') === ''; })()`) && await t.p.waitForFunction(() => __広(`子を探す('セツナ').着いた === 2`), null, { timeout: 25000 }).then(() => true, () => false));
      見る('ソファと机: まちがいなし', !t.誤.length, t.誤); await t.c.close();
    })()
  ]);
  await b.close(); s.close(); process.exit(落ち ? 1 : 0);
})();
