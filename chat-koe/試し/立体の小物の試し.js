// 立体の小物（12-25 けんじ「べたっと平たい奴も机やソファみたいに立体にできる？」）の試し: 全部の形が描ける・重すぎない・部屋のどの向きから見ても 立体の点が 正しい所に出る・動かさない間は描かない・火だけゆれる
//   使い方: NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/立体の小物の試し.js
const fs = require('fs'), path = require('path'), http = require('http'), { chromium } = require('playwright');
const R = path.resolve(__dirname, '..', '..'), 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.json': 'application/json' };
let 落ち = 0; const 見る = (名, ok, 詳) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(詳))); };
(async () => {
  const s = http.createServer((q, r) => {
    const p = decodeURIComponent(q.url.split('?')[0]); let f = path.join(R, p); if (/[\\/]$/.test(f)) f += 'index.html'; if (p.startsWith('/_') || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end('{}'); }
    r.setHeader('Content-Type', 型[path.extname(f)] || 'application/octet-stream'); let b = fs.readFileSync(f); if (/塊[\\/]立体の小物\.js$/.test(f)) b = b.toString().replace("'use strict';", "'use strict'; window.__小 = function (x) { return eval(x); };"); r.end(b);
  });
  await new Promise(r => s.listen(0, r));
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox'] }), c = await b.newContext({ viewport: { width: 700, height: 700 }, serviceWorkers: 'block' }), p = await c.newPage(), 誤 = []; p.on('pageerror', e => 誤.push(String(e)));
  await p.goto('http://localhost:' + s.address().port + '/chat-koe/'); await p.waitForTimeout(1800); const 小 = x => p.evaluate(x => __小(x), x);
  見る('この試しの機械で描ける', await 小('道具.小物.使える()'));
  // 1. 全部の形
  const 形 = await p.evaluate(async () => { const o = []; for (const k of __小('道具.小物.種類()')) { const a = __小('道具.小物').絵(k.名, 64); await a.描く(); const t = document.createElement('canvas'); t.width = t.height = a.width; const x = t.getContext('2d'); x.drawImage(a, 0, 0); const d = x.getImageData(0, 0, t.width, t.height).data; let n = 0, ふち = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 40) { n++; const q = (i - 3) / 4, X = q % t.width, Y = Math.floor(q / t.width); if (!X || !Y || X === t.width - 1 || Y === t.width - 1) ふち++; } const g = __小('道具.小物').大きさ(k.名); o.push([k.名, n / (t.width * t.width), g.三角, ふち, k.題, k.置く.length]); } return o; });
  見る('小物が40種類より多くある', 形.length > 40, 形.length); 見る('どの小物も絵が出る', 形.every(a => a[1] > .015), 形.filter(a => a[1] <= .015)); 見る('どの小物も重すぎない（三角 6000 まで。暖炉・棚の中は 24000 まで）', 形.every(a => a[2] <= (/^暖炉|の中$|花かご/.test(a[0]) ? 24000 : 6000)), 形.filter(a => a[2] > 6000).map(a => [a[0], a[2]])); 見る('どの小物も名前と置く所がある', 形.every(a => a[4] && a[5]));
  // 2. 場所: 赤い玉を、CSS で同じ所に置いた点と見くらべる
  await p.evaluate(() => { const d = document.createElement('div'); d.id = 'shiken'; d.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#000'; document.body.appendChild(d); __小("道具.小物.足す('試しの玉', { 形: [{ 球: [5, 5, 5], 所: [46, 30, 36], 色: '#ff0000', 光: 1, 素: 1, 縁: 0 }, { 箱: [2, 2, 2], 色: '#000000' }] })"); window.場 = __小('道具.立体').作る(d, { 幅: 1000, 奥: 800, 高さ: 600 }); 場.箱 = 場.箱を置く({ x: .3, y: .7, 幅: 80, 奥: 60, 高: 50, 面たち: [] }); });
  const 置き = [['床', { x: 620, y: 300, z: 0 }, [666, 330, 36]], ['向きを変えて', { x: 620, y: 300, z: 20, 向: 90 }, [590, 346, 56]], ['家具の上', { 台: 1, x: 10, y: -8, z: 50 }, [356, 582, 86]], ['壁（奥）', { 壁: '奥', x: 400, z: 200 }, [446, 30, 236]], ['壁（左）', { 壁: '左', x: 300, z: 200 }, [30, 454, 236]], ['壁（右）', { 壁: '右', x: 300, z: 200, 倍: [1, 2, 1] }, [940, 346, 236]], ['壁（手前）', { 壁: '手前', x: 300, z: 100 }, [654, 770, 136]]];
  for (const [名, o, 点] of 置き) {
    const ずれ = [];
    for (const [角, 傾, 寄, x, y] of [[0, 62, 1.4, 0, 0], [35, 48, 1.8, 60, -40], [-70, 74, 1.2, -80, 60], [160, 60, 1.5, 0, 0], [100, 55, 2.2, 250, -100], [-90, 58, 1.1, 0, 0], [180, 58, 1.1, 0, 0], [-120, 52, 1.2, 0, 0], [90, 58, 1.1, 0, 0]]) {
      const r = await p.evaluate(async ([o, 点, v]) => { o = Object.assign({}, o); if (o.台) o.台 = 場.箱; window.物 && 物.消す(); window.印 && 印.remove(); 場.見せる({ 角: v[0], 傾き: v[1], 寄り: v[2], x: v[3], y: v[4] }); window.物 = __小('道具.小物').飾る(場, '試しの玉', o); window.印 = document.createElement('i'); 印.style.cssText = 'position:absolute;left:0;top:0;width:0;height:0;transform:translate3d(' + 点.map(n => n + 'px').join(',') + ')'; 場.床.appendChild(印); await new Promise(r => setTimeout(r, 160)); const q = 印.getBoundingClientRect(); return [q.left, q.top, 物.布.hasAttribute('data-済')]; }, [o, 点, [角, 傾, 寄, x, y]]);
      if (!r[2] || r[0] < 20 || r[1] < 20 || r[0] > 680 || r[1] > 680) continue; const 写 = (await p.screenshot()).toString('base64');
      const m = await p.evaluate(async b => { const i = await createImageBitmap(await (await fetch('data:image/png;base64,' + b)).blob()), c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d'); x.drawImage(i, 0, 0); const d = x.getImageData(0, 0, i.width, i.height).data; let sx = 0, sy = 0, n = 0; for (let k = 0; k < d.length; k += 4) if (d[k] > 120 && d[k + 1] < 60 && d[k + 2] < 60) { sx += k / 4 % i.width; sy += Math.floor(k / 4 / i.width); n++; } return n ? [sx / n, sy / n, n] : null; }, 写);
      ずれ.push(m ? Math.hypot(m[0] - r[0], m[1] - r[1]) : 99);
    }
    見る(名 + ': どの向きでも 立体の点が正しい所に出る（' + ずれ.length + '向き・2.5px まで）', ずれ.length >= 2 && ずれ.every(z => z < 2.5), ずれ.map(z => +z.toFixed(1)));
  }
  // 2の2. 回している間（描き直しが来るまで）も、置いた所から すべらない（12-25 けんじ「画面グリグリするたびに動いちゃう」）: 描き直しを止めたまま 20°回す
  for (const [名, 形, 点] of [['平たい皿', "[{ 箱: [44, 44, 3], 色: '#223344' }, { 箱: [4, 4, 4], 所: [19, 0, 0], 色: '#ff0000', 光: 1, 素: 1 }]", [19, 0, 3]], ['背の高いびん', "[{ 箱: [9, 9, 60], 色: '#223344' }, { 箱: [4, 4, 5], 所: [8, 0, 0], 色: '#ff0000', 光: 1, 素: 1 }]", [8, 0, 2]]]) {
    const ずれ = [];
    for (const 角 of [20, 110, 60]) {
      const r = await p.evaluate(async ([形, 点, 角]) => { const w = ms => new Promise(r => setTimeout(r, ms)); window.物 && 物.消す(); window.印 && 印.remove(); __小("道具.小物.足す('試しの品', { 形: " + 形 + " })"); 場.見せる({ 角: 角, 傾き: 60, 寄り: 1.8, x: 0, y: 0 }); window.物 = __小('道具.小物').飾る(場, '試しの品', { x: 520, y: 430, z: 0 }); window.印 = document.createElement('i'); 印.style.cssText = 'position:absolute;left:0;top:0;width:0;height:0;transform:translate3d(' + (520 + 点[0]) + 'px,' + (430 + 点[1]) + 'px,' + 点[2] + 'px)'; 場.床.appendChild(印); await w(900); __小('(window.__元 = 描けるか, 描けるか = function () { return false; }, 1)'); 場.見せる({ 角: 角 + 20 }); await w(250); const q = 印.getBoundingClientRect(); return [q.left, q.top]; }, [形, 点, 角]);
      const 写 = (await p.screenshot()).toString('base64'); await p.evaluate(() => __小('(描けるか = window.__元, 1)'));
      const m = await p.evaluate(async b => { const i = await createImageBitmap(await (await fetch('data:image/png;base64,' + b)).blob()), c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d'); x.drawImage(i, 0, 0); const d = x.getImageData(0, 0, i.width, i.height).data; let sx = 0, sy = 0, n = 0; for (let k = 0; k < d.length; k += 4) if (d[k] > 120 && d[k + 1] < 60 && d[k + 2] < 60) { const t = k / 4; sx += t % i.width; sy += t / i.width | 0; n++; } return n ? [sx / n, sy / n] : null; }, 写);
      ずれ.push(m ? Math.hypot(m[0] - r[0], m[1] - r[1]) : 99);
    }
    見る(名 + ': 描き直しが来ないまま20°回しても、置いた所からすべらない（2.5px まで。' + ずれ.map(z => z.toFixed(1)).join('・') + '）', ずれ.every(z => z < 2.5), ずれ);
  }
  // 3. 動かさない間は描かない・火だけゆれる・片づく
  const 動 = await p.evaluate(async () => { const 小 = __小('道具.小物'), w = ms => new Promise(r => setTimeout(r, ms)); 物.消す(); const a = 小.飾る(場, 'カップ', { x: 500, y: 400 }), f = 小.飾る(場, 'ろうそく', { x: 420, y: 420 }); 場.見せる({ 角: 0, 傾き: 60, 寄り: 1.5, x: 0, y: 0 }); await w(300); const n0 = 小.数().描; await w(600); const n1 = 小.数().描; const 間 = 小.ゆらす(場); const n2 = 小.数().描; 小.ゆらす(場); const n3 = 小.数().描; 場.見せる({ 角: 20 }); await w(1500); const n4 = 小.数().描, 品 = 小.数().品; 場.消す(); return { 止: n1 - n0, ゆれ: n2 - n1, 続け: n3 - n2, 回す: n4 - n3, 間, 品, 後: 小.数().品 }; });
  見る('止まっている間は1枚も描かない', 動.止 === 0, 動); 見る('ゆれるのは火だけ・続けて呼んでも描きすぎない', 動.ゆれ === 1 && 動.続け === 0 && 動.間 > 0, 動); 見る('回すと描き直す', 動.回す >= 2, 動); 見る('部屋を消すと小物も片づく', 動.品 - 動.後 === 2, 動);
  // 4. 回り絵（版5 12-26 けんじ「pcの方がまだ前と同じ…視点を変えるたびにカメラ目線になる」）: パソコンでは、回している間 WebGL を使わずに、先に描いた向きの絵へ替わる
  const 回 = await p.evaluate(async () => { const 小 = __小('道具.小物'), w = ms => new Promise(r => setTimeout(r, ms)); document.body.innerHTML = ''; const 場2 = __小('道具.立体').作る(document.body, { 幅: 900, 奥: 700, 高: 400 }); 場2.根.style.cssText += ';position:fixed;inset:0'; 場2.見せる({ 角: 0, 傾き: 58, 寄り: 1.5, x: 0, y: 0 });
    [['ジョッキ', 300], ['水さし', 450], ['パンの板', 600]].forEach(z => 小.飾る(場2, z[0], { x: z[1], y: 350 })); const 焼0 = __小('数').焼 || 0; await w(200); const g = __小('組たち').slice(-1)[0]; for (let i = 0; i < 80 && !(g.焼番 >= 48); i++) await w(250); const 用意 = g.焼番, 焼 = __小('数').焼 - 焼0, 描0 = 小.数().描; let 古 = 0, a = 0; const 頭 = performance.now(); while (a < 200) { a = (performance.now() - 頭) * .06; 場2.見せる({ 角: a }); const E = 場2.目の所(); if (a > 8) g.品々.forEach(件 => { const v = 件.見, x = [v.目[0] - v.心[0], v.目[1] - v.心[1]], y = [E[0] - v.心[0], E[1] - v.心[1]]; 古 = Math.max(古, Math.abs(Math.atan2(x[0] * y[1] - x[1] * y[0], x[0] * y[0] + x[1] * y[1])) * 180 / Math.PI); }); await new Promise(requestAnimationFrame); } const 描1 = 小.数().描; await w(900); const 描2 = 小.数().描; g.品々[0].o.向 = 40; await w(1200); 場2.消す(); return { 机: __小('机の'), 用意, 焼, 古: Math.round(古), 回し中: 描1 - 描0, 止: 描2 - 描1, 紙: g.紙々 }; });
  見る('パソコン: まわりの絵を先に用意する', 回.机 && 回.用意 >= 48 && 回.焼 === 3 * 48, 回); 見る('パソコン: 1秒60度で回しても、絵の向きのずれは20度まで（前は回している間ずっと同じ面）', 回.古 <= 20, 回); 見る('パソコン: 回している間は描かず、止まったら今の向きで描く', 回.回し中 === 0 && 回.止 >= 3, 回); 見る('パソコン: 部屋を消すと 用意した絵も捨てる', !回.紙, 回);
  見る('まちがいなし', !誤.length, 誤); await b.close(); s.close(); process.exit(落ち ? 1 : 0);
})();
