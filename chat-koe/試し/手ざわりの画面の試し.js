// 手ざわりの画面: 付けた所を宿の画面で見る（見る幕・新しいボタン・なし・マスコット・⚙設定の段）
//   node chat-koe/試し/手ざわりの画面の試し.js [写す先]   （CHROMIUM と NODE_PATH は 重なりの試し.js と同じ。根を替える時は R=…）
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const 根 = process.env.R || path.resolve(__dirname, '../..'), 写 = process.argv[2], 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.webm': 'video/webm', '.png': 'image/png' };
async function 中身(p, 見る, 台) {
  // A 見る幕
  try {
    await p.evaluate(() => {
      const c = document.createElement('canvas'); c.width = c.height = 400;
      const g = c.getContext('2d'); g.fillStyle = '#48a'; g.fillRect(0, 0, 400, 400);
      const u = c.toDataURL();
      window.__tMaku = window.__部.大きく見る({ 数: 1, 取る: () => u });
    });
    await 台.待(250);
    await 台.指('touchStart', [{ x: 176, y: 457, id: 1 }, { x: 236, y: 457, id: 2 }]);
    await 台.指('touchMove', [{ x: 116, y: 457, id: 1 }, { x: 296, y: 457, id: 2 }]);
    await 台.指('touchEnd', []);
    await 台.待(400);
    const s1 = await p.evaluate(() => new DOMMatrix(getComputedStyle(document.querySelector('.部-見る img')).transform).a);
    見る('A 拡大倍率', s1 >= 1.5 && s1 <= 5, s1);
    await 台.指('touchStart', [{ x: 50, y: 457, id: 1 }]);
    for (let x = 200; x <= 650; x += 150) { await 台.指('touchMove', [{ x, y: 457, id: 1 }]); await 台.待(20); }
    await 台.指('touchEnd', []);
    await 台.待(700);
    const gap = await p.evaluate(() => {
      const m = document.querySelector('.部-見る'), im = m.querySelector('img');
      return im.getBoundingClientRect().left - m.getBoundingClientRect().left;
    });
    見る('A 左端収まり', gap <= 1, gap);
    await 台.指('touchStart', [{ x: 196, y: 457, id: 1 }, { x: 216, y: 457, id: 2 }]);
    await 台.指('touchMove', [{ x: 10, y: 457, id: 1 }, { x: 402, y: 457, id: 2 }]);
    await 台.指('touchEnd', []);
    await 台.待(500);
    const s2 = await p.evaluate(() => new DOMMatrix(getComputedStyle(document.querySelector('.部-見る img')).transform).a);
    見る('A 最大倍率上限', s2 <= 5, s2);
    await p.evaluate(() => window.__tMaku && window.__tMaku.閉じる());
    await 台.待(200);
    const cnt = await p.evaluate(() => document.querySelectorAll('.部-見る').length);
    見る('A 閉じた', cnt === 0, cnt);
  } catch (e) { 見る('A 見る幕 止まった', false, String(e)); }

  // B 何もしなくても付く
  try {
    const b0 = await p.evaluate(() => {
      const b = document.createElement('button'); b.id = '__tBtn'; b.textContent = '押す';
      b.style.cssText = 'position:fixed;left:20px;top:400px;z-index:99999;width:200px;height:60px';
      window.__tClk = 0; b.addEventListener('click', () => window.__tClk++);
      document.body.appendChild(b);
      return { sc: getComputedStyle(b).scale, sp: b.querySelectorAll('span[aria-hidden]').length, st: b.getAttribute('style'), ch: b.children.length };
    });
    await 台.指('touchStart', [{ x: 120, y: 430, id: 1 }]);
    await 台.待(120);
    const b1 = await p.evaluate(() => {
      const b = document.getElementById('__tBtn');
      return { sc: getComputedStyle(b).scale, sp: b.querySelectorAll('span[aria-hidden]').length };
    });
    見る('B 押し反応', b1.sc !== b0.sc || b1.sp > b0.sp, b1);
    await 台.指('touchEnd', []);
    await 台.待(1500);
    const b2 = await p.evaluate(() => {
      const b = document.getElementById('__tBtn');
      return { st: b.getAttribute('style'), ch: b.children.length, clk: window.__tClk };
    });
    見る('B 元どおり', b2.st === b0.st && b2.ch === b0.ch, b2);
    見る('B click1回', b2.clk === 1, b2.clk);
  } catch (e) { 見る('B 何もしなくても付く 止まった', false, String(e)); }

  // C なし
  try {
    const c0 = await p.evaluate(() => {
      window.手ざわり.設定を変える({ 全体: 'なし' });
      const b = document.getElementById('__tBtn'), cs = getComputedStyle(b);
      return { sc: cs.scale, tr: cs.transform, ch: b.children.length };
    });
    await 台.指('touchStart', [{ x: 120, y: 430, id: 1 }]);
    await 台.待(120);
    const c1 = await p.evaluate(() => {
      const b = document.getElementById('__tBtn'), cs = getComputedStyle(b);
      return { sc: cs.scale, tr: cs.transform, ch: b.children.length };
    });
    await 台.指('touchEnd', []);
    見る('C なし変化なし', c1.sc === c0.sc && c1.tr === c0.tr && c1.ch === c0.ch, { c0, c1 });
  } catch (e) { 見る('C なし 止まった', false, String(e)); }
  finally { await p.evaluate(() => { const b = document.getElementById('__tBtn'); if (b) b.remove(); window.手ざわり && window.手ざわり.設定を変える({ 全体: 'ふつう' }); }).catch(() => {}); }

  // D マスコット
  try {
    const showMa = () => p.evaluate(() => {
      const el = document.querySelector('.ma-子'); if (!el) return null;
      if (!el.getClientRects().length) { el.removeAttribute('data-部屋'); el.style.setProperty('display', 'block', 'important'); }
      const r = el.getBoundingClientRect();
      return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, cx: r.left + r.width / 2, cy: r.top + r.height / 2 };
    });
    const r0 = await showMa();
    await 台.指('touchStart', [{ x: r0.cx, y: r0.cy, id: 1 }]);
    for (let i = 1; i <= 3; i++) { await 台.待(20); await 台.指('touchMove', [{ x: r0.cx - 60 * i, y: r0.cy - 60 * i, id: 1 }]); }
    await 台.指('touchEnd', []);
    // すべりの尾ともちの戻りは 約2秒で消える。その後に残るのは「くり返さない」のゆれと傾きだけ（8pxまで）
    await 台.待(2800);
    const r1 = await showMa();
    見る('D 画面内', r1.left >= -8 && r1.right <= 420 && r1.top >= 22 && r1.bottom <= 923, r1);
    await 台.待(1200);
    const r2 = await showMa();
    見る('D 静止', Math.abs(r2.left - r1.left) <= 6, { x1: r1.left, x2: r2.left });
    await p.reload(); await 台.待(4000);
    const r3 = await showMa();
    見る('D 再読込後も維持', Math.abs(r3.left - r2.left) <= 10, { before: r2.left, after: r3.left });
  } catch (e) { 見る('D マスコット 止まった', false, String(e)); }

  // F 立ち絵の息（広間の子ども。「なし」と「部屋を止める」で止まる）
  try {
    const 息 = (全体, 止) => p.evaluate(async ([全体, 止]) => {
      手ざわり.設定を変える({ 全体 }); const 根 = document.querySelector('.広-根'), 前 = 根.hasAttribute('data-止'); if (止) 根.setAttribute('data-止', '');
      // 息は 手ざわりの時計が進める（動きそのものは止めてある）ので、0.7秒で本当に進んだ子を数える。画面の外の子は 進めない決まりなので、先に休みの印を外す
      const 子 = [...document.querySelectorAll('.広-体')], 今 = () => 子.map(e => { const a = e.getAnimations().find(a => /^te-iki/.test(a.animationName)); return a ? a.currentTime : null; }); 子.forEach(e => e.removeAttribute('data-te-yasumi'));
      const 前々 = 今(); await new Promise(f => setTimeout(f, 700)); const 出 = 今().filter((v, i) => v !== null && v !== 前々[i]).length;
      if (止 && !前) 根.removeAttribute('data-止'); return 出;
    }, [全体, 止]);
    const 数 = [await 息('ふつう'), await 息('なし'), await 息('ふつう', true), await 息('ふつう')];
    見る('F 息をする・なしと部屋を止めるで止まる', 数[0] >= 4 && !数[1] && !数[2] && 数[3] === 数[0], 数);
  } catch (e) { 見る('F 息 止まった', false, String(e)); }

  // G 手書きの線（写真に書きこむ所）: ふるえた線が なめらかになり、終わりは指を離した所まで
  try {
    const 図 = await p.evaluate(() => { const c = document.createElement('canvas'); c.width = 360; c.height = 480; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 360, 480); return c.toDataURL('image/png').split(',')[1]; });
    const ブレ = async (全体) => {
      await p.evaluate(v => window.手ざわり.設定を変える({ 全体: v }), 全体);
      const c = p.locator('.nyu-手直し canvas'); const r = await c.boundingBox(), y = r.y + r.height * (全体 === 'なし' ? .3 : .6), x = r.x + 30;
      await p.mouse.move(x, y); await p.mouse.down(); for (let i = 1; i <= 50; i++) { await p.mouse.move(x + i * 4, y + (i % 2 ? 4 : -4)); await 台.待(16); } await p.mouse.move(x + 204, y); await p.mouse.up(); await 台.待(150);
      return c.evaluate((c, a) => { const r = c.getBoundingClientRect(), 倍 = c.height / r.height, 中 = (a.y - r.top) * 倍, d = c.getContext('2d').getImageData(0, 中 - 20 * 倍, c.width, 40 * 倍); let 上 = 1e9, 下 = -1, 右 = 0; for (let j = 0; j < d.height; j++) for (let i = 0; i < d.width; i++) { const k = (j * d.width + i) * 4; if (d.data[k] > 150 && d.data[k + 1] < 120) { const x = i / 倍 + r.left; if (x > a.x + 90 && x < a.x + 180) { 上 = Math.min(上, j); 下 = Math.max(下, j); } 右 = Math.max(右, x); } } return { 高さ: (下 - 上) / 倍, 右: 右 - a.x }; }, { x, y });
    };
    const 灯 = () => p.evaluate(() => { const e = document.querySelector('.土台-灯'); if (e) e.click(); });
    if (!await p.evaluate(() => document.documentElement.hasAttribute('data-話す'))) await 灯(); await 台.待(600);
    await p.evaluate(() => { const f = [...document.querySelectorAll('.土台-札')].find(e => /チャット/.test(e.textContent)); if (f) f.click(); }); await 台.待(600);
    await p.evaluate(() => { const f = [...document.querySelectorAll('[class*=ch-行],[class*=一覧] button')].find(e => /愛莉/.test(e.textContent)); if (f) f.click(); }); await 台.待(900);
    await p.locator('.nyu:visible input[type=file]').first().setInputFiles({ name: 'a.png', mimeType: 'image/png', buffer: Buffer.from(図, 'base64') }); await 台.待(1200);
    await p.locator('.nyu:visible').getByText('✏').first().click(); await p.waitForSelector('.nyu-手直し canvas');
    const 無 = await ブレ('なし'), 有 = await ブレ('ふつう'); if (写) await p.screenshot({ path: path.join(写, '手書きの線.png') });
    見る('G ふるえた線がなめらか・終わりまで届く', 有.高さ < 無.高さ - 2 && 有.右 > 198, { 無, 有 }); await p.getByText('✕ やめる').click(); await 台.待(300); await 灯(); await 台.待(600);
  } catch (e) { 見る('G 止まった', false, String(e).slice(0, 300)); }

  // E 設定の段
  try {
    await p.evaluate(() => window.__ykSettei());
    await 台.待(300);
    await p.evaluate(() => {
      const btn = [...document.querySelectorAll('button')].find(b => b.getClientRects().length && (b.textContent || '').includes('手ざわり'));
      if (btn) btn.click();
    });
    await 台.待(300);
    const eRes = await p.evaluate(() => {
      const vis = el => el.getClientRects().length > 0;
      const sw = [...document.querySelectorAll('[type=checkbox],[role=switch],[role=checkbox]')].filter(vis).length;
      const items = [...document.querySelectorAll('button,option,[role=radio],[role=tab],label')].filter(el => el.tagName === 'OPTION' || vis(el));
      const has = w => items.some(el => (el.textContent || '').includes(w));
      return { sw, modes: has('なし') && has('ひかえめ') && has('ふつう'), w: document.documentElement.scrollWidth };
    });
    見る('E スイッチ21以上', eRes.sw >= 21, eRes.sw);
    見る('E 強さ選択肢', eRes.modes, eRes);
    見る('E 横はみ出しなし', eRes.w <= 412, eRes.w);
  } catch (e) { 見る('E 設定の段 止まった', false, String(e)); }
}
(async () => {
  const s = http.createServer((q, r) => { let f = path.join(根, decodeURIComponent(q.url.split('?')[0])); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', 型[path.extname(f)] || 'application/octet-stream'); let 体 = fs.readFileSync(f); if (/部品\.js$/.test(f)) 体 = String(体).replace('道具.部品.預ける({', 'window.__部 = 道具.部品; 道具.部品.預ける({'); if (/手ざわりの所\.js$/.test(f)) 体 = String(体).replace('var 出した = false;', "window.__ykSettei = function () { 道具.設定.開く('手ざわり'); }; var 出した = false;"); r.end(体); });
  await new Promise(r => s.listen(0, r)); const b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox'] }); let 落ち = 0; const 誤 = [];
  const 見る = (名, 良, 出) => { if (!良) 落ち++; console.log((良 ? '✅ ' : '❌ ') + 名 + (良 || 出 === undefined ? '' : ' ← ' + JSON.stringify(出))); };
  const c = await b.newContext({ viewport: { width: 412, height: 915 }, hasTouch: true, serviceWorkers: 'block' }), p = await c.newPage(); p.setDefaultTimeout(15000); p.on('pageerror', e => 誤.push(String(e).slice(0, 200))); p.on('console', m => { if (/^\[土台\]/.test(m.text())) 誤.push(m.text().slice(0, 200)); });
  await p.goto('http://localhost:' + s.address().port + '/chat-koe/?見本=1'); await p.waitForTimeout(2500); const k = await c.newCDPSession(p);
  await 中身(p, 見る, { 待: ms => p.waitForTimeout(ms), 指: (type, 点) => k.send('Input.dispatchTouchEvent', { type, touchPoints: 点 }) });
  if (写) { await p.evaluate(() => { const e = document.querySelector('.手ざわり-板'); if (e) e.scrollIntoView({ block: 'start' }); }); await p.waitForTimeout(400); await p.screenshot({ path: path.join(写, '手ざわりの段.png') }); }
  見る('まちがい・配線の⚠ なし', !誤.length, 誤); await b.close(); s.close(); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})();
