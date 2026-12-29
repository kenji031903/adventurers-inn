// 重さの控えの試し（12-28）: 画面が続けて重い時だけ、その時の様子（窓の名・マイク・音・時間を食った働きの名）が つまずき の道で1つ届く。静かな時・秘密の部屋では届かない。話の字は入らない
//   使い方: NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/重さの控えの試し.js（待ちは 試しの中だけ短くする。約50秒）
require('./家なし.js');
const fs = require('fs'), path = require('path'), 根 = process.env.ROOT || path.resolve(__dirname, '..', '..'), { chromium } = require('playwright'), 待 = ms => new Promise(f => setTimeout(f, ms));
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補))); };
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
async function 走る(秘) {
  const N = 秘 ? '秘密の部屋: ' : 'ふだん: ', b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox'] }), c = await b.newContext({ viewport: { width: 412, height: 915 }, hasTouch: true, serviceWorkers: 'block' }), 届 = [], 誤 = [];
  const 受 = s => { try { const d = JSON.parse(s); if (d.つまずき) d.つまずき.列.filter(x => x.どこ === '重さ').forEach(x => 届.push(x.わけ)); } catch (e) { } };
  await c.route(/.*/, async r => { const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname);
    if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } }); if (道 === '/_kotae') { 受(r.request().postData() || ''); return r.fulfill({ json: { 値: {}, 答え: [], 帳: [], 行々: [], 今: 1 } }); }
    if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } }); let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); let 体 = fs.readFileSync(f);
    if (/裏の掲示板\.js$/.test(f)) 体 = String(体).replace('}, function (道具) {', '}, function (道具) { window.__画 = 道具.画面;');
    if (/chat-koe[\\/]土台\.js$/.test(f)) { const 前 = String(体); 体 = 前.replace('次 = 90e3', '次 = 12e3').replace("次 = performance.now() + 300e3; } catch (e) { 出 = 3; } });\n    }, 10000);", "次 = performance.now() + 300e3; } catch (e) { 出 = 3; } });\n    }, 1500);").replace('詰 / 10000', '詰 / 1500'); if (体 === 前) 誤.push('置きかえが当たらない'); }
    return r.fulfill({ body: 体, contentType: 型[path.extname(f)] || 'application/octet-stream' }); });
  const p = await c.newPage(); p.on('pageerror', e => 誤.push(String(e).slice(0, 200))); await p.goto('https://yado.test/chat-koe/'); await p.waitForFunction(() => window.__画 && document.querySelector('.土台-灯'), null, { timeout: 40000 }); await p.evaluate(() => __画.ページを見せる('作業場')); await 待(1500);
  if (秘) await p.evaluate(() => document.documentElement.setAttribute('data-秘密', ''));
  await p.evaluate(() => { window.重い針 = setInterval(function 重い見本() { const t = performance.now(); while (performance.now() - t < 160); }, 200); setInterval((() => () => { const t = performance.now(); while (performance.now() - t < 60); })(), 200); }); await 待(40000);
  if (秘) 見る(N + '重くても 何も残さない', !届.length, 届); else { 見る(N + '続けて重い時に 1つだけ届く', 届.length === 1, 届); 見る(N + '窓の名・マイク・音が分かる', /窓 作業場/.test(届[0]) && /マイク なし/.test(届[0]) && /止まり\d+%/.test(届[0]), 届); }
  if (!秘) 見る(N + '名の無い働きも、何が呼んだか分かる', /TimerHandler:setInterval@/.test(届[0]), 届);
  見る(N + 'まちがいなし', !誤.length, 誤); await b.close();
}
(async () => { await Promise.all([走る(false), 走る(true)]); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0); })();
