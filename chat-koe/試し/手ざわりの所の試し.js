// 手ざわりの所.js の試し
const path = require('path');
const { chromium } = require('playwright');
(async () => {
  const 塊 = path.resolve(__dirname, '../塊');
  const br = await chromium.launch(), errs = [];
  let ng = 0;
  const ok = (名, 通) => { console.log(`${通 ? '✅' : '❌'} ${名}`); if (!通) ng++; };
  try {
    const ctx = await br.newContext({ viewport: { width: 412, height: 915 }, hasTouch: true });
    const p = await ctx.newPage();
    p.on('pageerror', (e) => errs.push(e.message));
    await p.setContent(`<!doctype html><html><body style="margin:12px;display:flex;flex-direction:column;gap:8px">
      <button id="b1">ふつう</button><button id="b2" data-主="">主</button><button id="bd" disabled>無効</button>
      <div id="rb" role="button">役</div><div id="card" class="部-カード" style="padding:16px"><span>字</span><button id="cb">中</button></div>
      <div class="d2-上" style="display:flex;gap:6px">${[0,1,2,3,4].map((i) => `<button id="d${i}">d${i}</button>`).join('')}</div>
      <div data-手ざわりなし><button id="nb">なし</button></div><canvas id="cv" width="120" height="40"></canvas></body></html>`);
    await p.addScriptTag({ path: path.join(塊, '手ざわり.js') });
    await p.addScriptTag({ path: path.join(塊, '手ざわりの所.js') });
    const 押す = async (s) => { const r = await p.locator(s).boundingBox(); await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await p.mouse.down(); };
    const 数 = () => p.evaluate(() => window.手ざわりの所.付いている数());
    const 状態 = (s) => p.evaluate((q) => { const e = document.querySelector(q), c = getComputedStyle(e); return {
      st: e.getAttribute('style'), k: e.childNodes.length, at: [...e.attributes].map((a) => a.name + '=' + a.value).join('|'),
      sc: c.scale, tf: c.transform, ah: e.querySelectorAll('span[aria-hidden]').length }; }, s);
    // 1・2: 押下変化と復帰
    const 前 = await 状態('#b1');
    await 押す('#b1'); await p.waitForTimeout(120);
    const 中 = await 状態('#b1');
    ok('1 押下でscaleかaria-hidden spanが変化', 中.sc !== 前.sc || 中.ah !== 前.ah);
    await p.mouse.up(); await p.waitForTimeout(1500);
    const 後 = await 状態('#b1');
    ok('2 復帰後にstyle・子数・属性が一致', 後.st === 前.st && 後.k === 前.k && 後.at === 前.at);
    // 3: 対象外
    let n3 = 0;
    for (const s of ['#bd', '#nb', '#cv']) { await 押す(s); await p.waitForTimeout(120); n3 += await 数(); await p.mouse.up(); }
    ok('3 disabled/手ざわりなし/canvasは付いている数0', n3 === 0);
    // 4: 部-カード と中の button
    const c前 = (await 状態('#card')).tf;
    await 押す('#card span'); await p.waitForTimeout(120);
    const c変 = (await 状態('#card')).tf !== c前;
    await p.mouse.up(); await p.waitForTimeout(1500);
    const cb前 = await 状態('#cb'), c前2 = (await 状態('#card')).tf;
    await 押す('#cb'); await p.waitForTimeout(120);
    const cb後 = await 状態('#cb'), c後2 = (await 状態('#card')).tf;
    ok('4 カード字でtransform変化、中buttonはbutton側のみ', c変 && (cb後.sc !== cb前.sc || cb後.ah !== cb前.ah) && c後2 === c前2);
    await p.mouse.up(); await p.waitForTimeout(1500);
    // 5: d2-上 の倍率最大
    await 押す('#d2'); await p.waitForTimeout(120);
    const 最大 = await p.evaluate(() => {
      const m = [...document.querySelectorAll('.d2-上 button')].map((e) => {
        const sc = parseFloat(getComputedStyle(e).scale); if (!Number.isNaN(sc)) return sc;
        const g = getComputedStyle(e).transform.match(/matrix\(([^,]+)/); return g ? parseFloat(g[1]) : 1; });
      return m[2] === Math.max(...m) && m[2] > Math.min(...m);
    });
    ok('5 d2-上は押したbuttonの倍率が最大', 最大);
    await p.mouse.up(); await p.waitForTimeout(1500);
    // 6: 後付け button
    await p.evaluate(() => { const b = document.createElement('button'); b.id = 'dyn'; b.textContent = '後'; document.body.appendChild(b); });
    const d前 = await 状態('#dyn');
    await 押す('#dyn'); await p.waitForTimeout(120);
    const d後 = await 状態('#dyn');
    ok('6 後から足したbuttonも効く', d後.sc !== d前.sc || d後.ah !== d前.ah || (await 数()) > 0);
    await p.mouse.up(); await p.waitForTimeout(1500);
    // 7: 全体なし
    await p.evaluate(() => window.手ざわり.設定を変える({ 全体: 'なし' }));
    await 押す('#b1'); await p.waitForTimeout(120);
    ok('7 全体なしで付いている数0', (await 数()) === 0);
    await p.mouse.up(); await p.evaluate(() => window.手ざわり.設定を変える({ 全体: 'ふつう' }));
    // 8: click が1回届く
    await p.evaluate(() => { window.__c = 0; document.querySelector('#b2').addEventListener('click', () => window.__c++); });
    await p.locator('#b2').click();
    ok('8 clickが1回届く', (await p.evaluate(() => window.__c)) === 1);
    // 9: 押下中に remove() と pageerror
    await 押す('#dyn'); await p.waitForTimeout(120);
    await p.evaluate(() => document.querySelector('#dyn').remove());
    await p.mouse.up(); await p.waitForTimeout(1500);
    ok('9 押下中remove()後も1500ms後に付いている数0', (await 数()) === 0);
    ok('pageerrorが0', errs.length === 0);
  } finally { await br.close(); }
  if (ng > 0) process.exitCode = 1; })();