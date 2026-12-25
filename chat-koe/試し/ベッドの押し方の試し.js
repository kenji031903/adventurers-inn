// ベッドを押したら毎回1回でメニューが開くかの試し（12-23 ケンジ「秘密の部屋でのメニューの開き方安定しないな」「ベッドのメニュー」）。本物の指のまね（少しぶれる・少し長い・部屋が動いている・子が前にいる・子がベッドで寝ている）
// 使い方: NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/ベッドの押し方の試し.js
const fs = require('fs'), path = require('path'), http = require('http'), { chromium } = require('playwright');
const 根 = path.resolve(__dirname, '..', '..'), 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.jpg': 'image/jpeg' };
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補))); };
(async () => {
  const s = http.createServer((q, r) => {
    let f = path.join(根, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
    if (!f.startsWith(根) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); }
    let b = fs.readFileSync(f); r.setHeader('Content-Type', 型[path.extname(f)] || 'application/octet-stream');
    if (/秘密の部屋\.js$/.test(f)) b = b.toString().replace("'use strict';", "'use strict'; window.__秘 = function (x) { return eval(x); };");
    r.end(b);
  });
  await new Promise(r => s.listen(0, r));
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const 組 = [['愛莉', 1], ['愛莉', 0], ['セツナ', 1], ['セツナ', 0]].filter((x, i) => !process.argv[2] || process.argv[2].includes(i)); // 例: 01 = 愛莉だけ
  for (const [主, 三] of 組) {
    const c = await b.newContext({ viewport: { width: 412, height: 840 }, serviceWorkers: 'block', hasTouch: true, isMobile: true, deviceScaleFactor: 1 }), p = await c.newPage(), 誤 = []; p.on('pageerror', e => 誤.push(String(e)));
    const cd = await c.newCDPSession(p), 秘 = x => p.evaluate(x => __秘(x), x), 名 = 主 + (三 ? ' 3D ' : ' 2D ');
    await p.goto('http://localhost:' + s.address().port + '/chat-koe/'); await p.evaluate(() => { document.addEventListener('pointerdown', e => { window.__down = e.timeStamp; }, true); document.addEventListener('pointerup', e => { window.__up = e.timeStamp; }, true); }); await p.waitForTimeout(1200); await 秘(`蔵.書く('立体','${三}');開く('${主}')`); await p.waitForTimeout(2000);
    if (await 秘(`!!場`) !== !!三) await 秘(三 ? `立体にする()` : `立体をやめる()`);
    await p.addStyleTag({ content: '.土台-知らせ{display:none!important}' }); // 「試しが届いたよ」の帯が ベッドの上に出ている間は 1回目が帯を閉じる（宿の決まりどおり）ので、ここでは出さない
    const 所 = () => p.evaluate(() => { const 箱 = document.querySelector('.秘3-ベッド .立-面'), e = 箱 || [...document.querySelectorAll('.秘-具[data-秘具="bed"],.秘-寝床')].filter(e => { const r = e.getBoundingClientRect(); return !e.hidden && r.width > 20 && r.height > 20; })[0]; const r = (箱 || e.querySelector('b') || e).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height * .62]; }); // 3D は ベッドの箱の布団の面（v17）
    const 指 = async (x, y, ぶれ, ms) => { const T = (type, q) => cd.send('Input.dispatchTouchEvent', { type, touchPoints: q }); await T('touchStart', [{ x, y }]); const n = Math.max(1, Math.round(ms / 40)); for (let i = 1; i <= n; i++) { await p.waitForTimeout(ms / n); if (ぶれ) await T('touchMove', [{ x: x + ぶれ * i / n, y: y + ぶれ * .3 * i / n }]); } await T('touchEnd', []); return p.evaluate(() => [Math.round(__up - __down), !!document.querySelector('.部-ゲージ,[data-ゲージ]')]); };
    const 窓 = () => p.evaluate(() => { const w = [...document.querySelectorAll('.部-選び')], r = w[0] && w[0].getBoundingClientRect(); return [w.length, r ? Math.round(r.left) + ',' + Math.round(r.top) : '']; });
    const 閉 = async () => { await 秘(`寝室の窓を閉じる()`); await p.evaluate(() => document.querySelectorAll('.部-ゲージ,[data-ゲージ]').forEach(e => e.remove())); await p.waitForTimeout(60); };
    const 場面 = [['そのまま', `愛.x=.15;愛.y=.9;置き直す(0)`], ['子がベッドで寝ている', `愛.x=.5;愛.y=.35;置き直す(0);家具へ行って('bed','寝る',60000)`], ['子がベッドの前に立つ', `愛.x=${三 ? .5 : .5};愛.y=${三 ? .3 : .3};置き直す(0);姿('立つ')`], ['部屋が動いている', 三 ? `愛.x=.15;愛.y=.9;置き直す(0);愛.x=.8;置き直す(3);場.回す(-16+Math.random()*4)` : `1`]];
    await 秘(`具の大.stage = .45, 具の大きさ(部屋.querySelector('.秘-具[data-秘具="stage"]'))`); // 見本の家具の絵は四角く塗りつぶされていて、本物とちがってベッドにかぶる
    const 位置 = new Set();
    for (const [題, 仕込み] of 場面) {
      let 開 = 0, 全 = 0, 測れない = 0; const だめ = [];
      for (const [ぶれ, ms] of [[0, 60], [5, 90], [11, 140], [15, 120], [3, 420]]) {
        await 秘(`clearTimeout(愛.時計);止める();` + 仕込み + `;clearTimeout(愛.時計)`); await p.waitForTimeout(題 === '部屋が動いている' ? 90 : 題 === 'そのまま' ? 60 : 500); await 秘(`clearTimeout(愛.時計)`);
        let 本当; for (let 回 = 0; 回 < 4; 回++) { const [x, y] = await 所(); 本当 = await 指(x - ぶれ / 2, y, ぶれ, ms); if (本当[0] < ms + 500) break; await p.waitForTimeout(300); await 閉(); await p.waitForTimeout(300); } if (本当[0] >= ms + 500) { 測れない++; await 閉(); continue; } await p.waitForTimeout(480); 全++; /* 機械が重くて 指のまねが何秒もの長押しになった回は押し直し、4回ともなら数えない（12-24） */ let [n, 位] = await 窓(); for (let i = 0; i < 10 && !n; i++) { await p.waitForTimeout(200); [n, 位] = await 窓(); } if (n === 1) { 開++; 位置.add(位); } else だめ.push([ぶれ, ms, n, '本当に押していた ' + 本当]); await 閉();
      }
      見る(名 + 題 + ': ' + 全 + '回とも開く' + (測れない ? '（重くて測れなかった ' + 測れない + '回）' : ''), 開 === 全 && 全 >= 2, だめ);
    }
    await 秘(`clearTimeout(愛.時計);止める();愛.x=.15;愛.y=.9;置き直す(0)`); await p.waitForTimeout(700); const [x, y] = await 所(); await 指(x, y, 0, 40); await p.waitForTimeout(90); await 指(x, y, 0, 40); await p.waitForTimeout(700); 見る(名 + '続けて2回押しても 窓は1枚・勝手に選ばれない', (await 窓())[0] === 1 && !(await 秘(`!!添`)), await 窓());
    見る(名 + '窓が出ている間は部屋が休む', await 秘(`根.hasAttribute('data-休む')`)); await p.waitForTimeout(3000); 見る(名 + '選ぶまで開いたまま', (await 窓())[0] === 1); await 閉(); 見る(名 + '閉じると残らない・部屋が動き出す', (await 窓())[0] === 0 && !(await 秘(`根.hasAttribute('data-休む')`)));
    await 秘(`ダンス()`); for (let i = 0; i < 20; i++) { await p.waitForTimeout(200); if (await 秘(`!場 || 場.寄せ中()`)) break; } await 秘(`場 && (場.戻す(), 0)`); await p.waitForTimeout(1500); { const [x, y] = await 所(); await 指(x, y, 4, 80); await p.waitForTimeout(500); 見る(名 + '踊っている間に押しても開く', (await 窓())[0] === 1 && !(await 秘(`!!踊り`)), [await 窓(), x, y, await p.evaluate(([x, y]) => document.elementsFromPoint(x, y).slice(0, 5).map(e => e.className), [x, y])]); } await p.waitForTimeout(500); await 指(206, 820, 0, 40); await p.waitForTimeout(300); 見る(名 + '外を押すと閉じる', (await 窓())[0] === 0);
    見る(名 + 'いつも同じ所に出る', 位置.size === 1, [...位置]); await 指(200, 600, 120, 200); await p.waitForTimeout(400); 見る(名 + '回すだけでは開かない', (await 窓())[0] === 0); 見る(名 + 'まちがいなし', !誤.length, 誤); await c.close();
  }
  await b.close(); s.close(); process.exit(落ち ? 1 : 0);
})();
