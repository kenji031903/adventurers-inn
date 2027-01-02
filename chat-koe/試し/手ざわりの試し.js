const 手 = require('../塊/手ざわり.js');

let 落 = 0, 数 = 0;
function 言(ok, 文, 他) {
  数++;
  if (ok) console.log('✅ ' + 文);
  else { 落++; console.log('❌ ' + 文 + (他 !== undefined ? ' : ' + JSON.stringify(他) : '')); }
}

const 見た目だけ = ['手書きのブレ', '傾く', 'ふくらむ', 'へこむ', 'ぷくっと', 'プリン', 'もち', '伸びる', '息', 'くり返さない', 'てっぺん'];
const 運ぶ物 = ['端で重くなる', 'すべって止まる', '枠に吸い付く', '二本指', 'ぴとっ', 'となりがよける', 'めくれる', '弱い力', '急に固まらない'];
const 静にならない = new Set(['息', 'くり返さない']);

function 測(名) {
  if (名 === '枠に吸い付く') return { 枠: [{ x: 100, y: 0, 空: true }, { x: 60, y: 0, 空: false }] };
  if (名 === 'ぴとっ') return { 相手: { x: 80, y: 0, 幅: 60 } };
  if (名 === 'となりがよける') return { となり: [{ x: 60, y: 0 }, { x: -60, y: 0 }], 要たち: [{}, {}] };
  if (名 === 'ふくらむ') return { 子: [{ 所: -40, 長: 40 }, { 所: 0, 長: 40 }, { 所: 40, 長: 40 }], 要たち: [{}, {}, {}] };
  return {};
}

function 選び(名, 録) {
  if (名 === '端で重くなる') return { 範囲: { 左: -40, 右: 40, 上: -40, 下: 40 } };
  if (名 === 'すべって止まる' || 名 === '急に固まらない') return { 範囲: { 左: -100, 右: 100, 上: -100, 下: 100 } };
  if (名 === '手書きのブレ') return { 点: (x, y) => { if (録) 録.点 = [x, y]; } };
  if (名 === '枠に吸い付く') return { 着いた: (番) => { if (録) 録.着.push(番); } };
  return {};
}

function 入作る(名, i, 押数, 取消) {
  const 押 = i < 押数, 始 = i === 0, 離 = i === 押数, t = Math.min(i, 押数) / Math.max(1, 押数);
  const 入 = {
    押, 始, 離, 取消: !!(取消 && 離), 幅: 200, 高: 200,
    dx: t * 120, dy: t * 40, x: t * 120, y: t * 40, vx: 押 ? 360 : 0, vy: 押 ? 120 : 0,
    指たち: [], 送: null, 送始: false, 測: 測(名)
  };
  if (名 === '手書きのブレ') { 入.x = i * 4; 入.y = (i % 2 ? 24 : -24); 入.dx = 入.x; 入.dy = 入.y; }
  else if (名 === 'めくれる') { 入.dx = -t * 120; 入.dy = -t * 60; 入.x = 80 + 入.dx; 入.y = 80 + 入.dy; }
  else if (名 === '二本指') { 入.指たち = 押 ? [{ x: -20 - t * 20, y: 0 }, { x: 20 + t * 20, y: 0 }] : []; }
  else if (名 === 'ぐらぐらしない') { 入.押 = false; 入.始 = false; 入.離 = false; 入.送 = { x: 100, y: 0, 倍: 1.2, 傾: 0.2 }; 入.送始 = i === 0; }
  else if (名 === 'てっぺん') { 入.押 = false; 入.始 = false; 入.離 = false; 入.送 = { 回数: 2 }; 入.送始 = i === 0; }
  return 入;
}

function 見た目量(名, 出, 入, 録) {
  let m = 0;
  if (!出) return 0;
  for (const k of ['x', 'y', '傾', '面横', '面縦', '伸']) if (typeof 出[k] === 'number') m = Math.max(m, Math.abs(出[k]));
  for (const k of ['倍x', '倍y']) if (typeof 出[k] === 'number') m = Math.max(m, Math.abs(出[k] - 1));
  if (Array.isArray(出.となり)) for (const a of 出.となり) m = Math.max(m, Math.abs(a.x || 0), Math.abs(a.y || 0));
  if (Array.isArray(出.子)) for (const a of 出.子) m = Math.max(m, Math.abs(a.x || 0), Math.abs(a.y || 0), Math.abs((a.倍 == null ? 1 : a.倍) - 1), Math.abs(a.ずれ || 0));
  if (Array.isArray(出.残り) && 出.残り.length) m = Math.max(m, 1);
  if (名 === '手書きのブレ') {
    const p = 録 && 録.点 ? 録.点 : (出.点 ? [出.点.x, 出.点.y] : null);
    if (p && 入.押) m = Math.max(m, Math.hypot(p[0] - 入.x, p[1] - 入.y));
  }
  return m;
}

function 有限か(v, 上限) {
  if (typeof v === 'number') return Number.isFinite(v) && (上限 == null || Math.abs(v) <= 上限);
  if (Array.isArray(v)) return v.every(x => 有限か(x, 上限));
  if (v && typeof v === 'object') return Object.values(v).every(x => 有限か(x, 上限));
  return true;
}

function 回す(名, 強, 総コマ, 取消) {
  const 録 = { 点: null, 着: [] }, 器 = 手.作る(名, 選び(名, 録));
  let 最大 = 0, 静コマ = -1, 全有限 = true, 最後 = null;
  for (let i = 0; i < 総コマ; i++) {
    録.点 = null;
    const 入 = 入作る(名, i, 20, 取消);
    const 出 = 器.進(入, 1 / 60, 強);
    最後 = 出;
    if (!有限か(出)) 全有限 = false;
    最大 = Math.max(最大, 見た目量(名, 出, 入, 録));
    if (i > 20 && 出 && 出.静 && 静コマ < 0) 静コマ = i;
  }
  return { 最大, 静コマ, 全有限, 最後, 録 };
}

async function 式の試し() {
  const 名たち = 手.名たち();
  const 組たち = new Set(名たち.map(n => 手.定義[n] && 手.定義[n].組));
  言(名たち.length === 21, '名が21こ', 名たち.length);
  言(組たち.size === 5, '組が5つ', [...組たち]);
  言(名たち.every(n => 手.表[n] && Object.values(手.表[n]).every(v => typeof v === 'number' && Number.isFinite(v))), '全名の表の行が有限の数');

  const 強1最大 = {};
  for (const 名 of 名たち) {
    const r = 回す(名, 1, 720, false);
    強1最大[名] = r.最大;
    const 静ok = 静にならない.has(名) ? r.静コマ < 0 : (r.静コマ > 20 && r.静コマ < 720);
    言(r.最大 > 0 && 静ok && r.全有限, 'ふつう動作: ' + 名, { 最大: r.最大, 静コマ: r.静コマ });
  }

  for (const 名 of 見た目だけ) {
    const r = 回す(名, 0, 60, false);
    言(r.最大 === 0 && r.最後 && r.最後.静 === true, '強0 見た目だけ: ' + 名, { 最大: r.最大, 最後: r.最後 });
  }
  for (const 名 of 運ぶ物) {
    const 録 = { 着: [] }, 器 = 手.作る(名, 選び(名, 録));
    let 押ok = true, 離静 = false;
    for (let i = 0; i < 25; i++) {
      const 入 = 入作る(名, i, 20, false), 出 = 器.進(入, 1 / 60, 0);
      if (i === 10 && 名 !== '二本指' && 名 !== 'めくれる' && 名 !== '枠に吸い付く') {
        const 先 = 名 === "端で重くなる" ? Math.min(40, 入.dx) : 入.dx; // 端は、なし の時は ぴたりと止まる
        if (Math.abs((出.x || 0) - 先) > 1e-6) 押ok = false;
      }
      if (i === 21 && 出 && 出.静) 離静 = true;
    }
    if (名 === '枠に吸い付く') 言(録.着.length === 1 && 録.着[0] === 0 && 離静, '強0 枠に吸い付く', 録.着);
    else 言(押ok && 離静, '強0 運ぶ物: ' + 名, { 押ok, 離静 });
  }

  for (const 名 of 見た目だけ) {
    const r35 = 回す(名, 0.35, 240, false);
    言(r35.最大 < 強1最大[名] * 0.7, '強0.35 < 強1の70%: ' + 名, { r35: r35.最大, r1: 強1最大[名] });
  }

  for (const [名, 欄, 倍] of [['端で重くなる', '固さ', 3], ['プリン', '引き率', 3], ['息', '上下', 3], ['へこむ', '縮み', 3]]) {
    const 元 = 手.表[名][欄];
    try {
      const a = 回す(名, 1, 180, false).最大;
      手.表[名][欄] = 元 * 倍;
      const b = 回す(名, 1, 180, false).最大;
      言(Math.abs(a - b) > 1e-4, '表変更で差: ' + 名 + '.' + 欄, { a, b });
    } finally {
      手.表[名][欄] = 元;
    }
  }

  for (const 名 of 名たち) {
    const r = 回す(名, 1, 720, true);
    言(r.全有限 && (静にならない.has(名) || r.静コマ > 20), '取消で落ち着く: ' + 名, { 全有限: r.全有限, 静コマ: r.静コマ });
  }

  const 変秒 = [5, 0, -1, NaN, undefined];
  for (const 名 of 名たち) {
    const 器 = 手.作る(名, 選び(名));
    let ok = true;
    for (let i = 0; i < 40; i++) {
      const 出 = 器.進(入作る(名, i, 20, false), 変秒[i % 変秒.length], 1);
      if (!有限か(出, 5000)) ok = false;
    }
    言(ok, 'コマ落ち耐性: ' + 名);
  }

  try {
    手.設定を変える({ 全体: 'ふつう', 外し: ['傾く'] });
    言(手.強さを読む('傾く') === 0 && 手.強さを読む('へこむ') > 0, '設定: 外し');
    手.設定を変える({ 全体: 'なし' });
    言(名たち.every(n => 手.強さを読む(n) === 0), '設定: なし');
    手.設定を変える({ 全体: 'ひかえめ', 外し: [] });
    言(Math.abs(手.強さを読む('へこむ') - 0.5) < 1e-6, '設定: ひかえめ', 手.強さを読む('へこむ'));
    手.設定を変える({ 全体: 'へんな値', 外し: 'だめ' });
    言(手.設定を読む().全体 === 'ひかえめ' && Array.isArray(手.設定を読む().外し), '設定: 不正値は捨てる', 手.設定を読む());
  } finally {
    手.設定を変える({ 全体: 'ふつう', 外し: [] });
  }

  {
    const 器 = 手.作る('弱い力', {});
    const 出1 = 器.進({ 押: true, 始: true, 離: false, dx: 30, dy: 0, x: 30, y: 0, 幅: 200, 高: 200, vx: 0, vy: 0, 指たち: [], 送: null, 送始: false, 測: {} }, 1 / 60, 1);
    const 出2 = 器.進({ 押: true, 始: false, 離: false, dx: 100, dy: 0, x: 100, y: 0, 幅: 200, 高: 200, vx: 0, vy: 0, 指たち: [], 送: null, 送始: false, 測: {} }, 1 / 60, 1);
    言(Math.abs(出1.x || 0) < 5 && Math.abs(出2.x || 0) > 5, '個別: 弱い力', { x30: 出1.x, x100: 出2.x });
  }
  {
    const 器 = 手.作る('もち', {});
    let 半秒 = 0, 八秒 = 0;
    for (let i = 0; i < 500; i++) {
      const 出 = 器.進(入作る('もち', i, 20, false), 1 / 60, 1);
      if (i === 50) 半秒 = 見た目量('もち', 出, {});
      if (i === 499) 八秒 = 見た目量('もち', 出, {});
    }
    言(半秒 > 0.01 && 八秒 < 0.01, '個別: もち', { 半秒, 八秒 });
  }
  {
    const 器 = 手.作る('ぐらぐらしない', {});
    let 最大x = 0;
    for (let i = 0; i < 240; i++) {
      const 出 = 器.進(入作る('ぐらぐらしない', i, 20, false), 1 / 60, 1);
      最大x = Math.max(最大x, 出.x || 0);
    }
    言(最大x <= 101 && 最大x > 90, '個別: ぐらぐらしない', 最大x);
  }
  {
    const 器 = 手.作る('息', {}), 値 = [];
    for (let i = 0; i < 241; i++) 値.push(器.進(入作る('息', i, 0, false), 1 / 60, 1).y || 0);
    言(Math.abs(値[0] - 値[240]) < 0.5 && Math.abs(値[60] - 値[180]) > 0.1, '個別: 息 4秒周期', { v0: 値[0], v60: 値[60], v180: 値[180], v240: 値[240] });
  }
  {
    const 器 = 手.作る('二本指', {});
    器.進({ 押: true, 始: true, 離: false, dx: 0, dy: 0, x: 0, y: 0, 幅: 200, 高: 200, vx: 0, vy: 0, 指たち: [{ x: -20, y: 0 }, { x: 20, y: 0 }], 送: null, 送始: false, 測: {} }, 1 / 60, 1);
    const 出 = 器.進({ 押: true, 始: false, 離: false, dx: 0, dy: 0, x: 0, y: 0, 幅: 200, 高: 200, vx: 0, vy: 0, 指たち: [{ x: -40, y: 0 }, { x: 40, y: 0 }], 送: null, 送始: false, 測: {} }, 1 / 60, 1);
    言(Math.abs((出.倍x || 1) - 2) < 0.2, '個別: 二本指', 出.倍x);
  }
  {
    const 器 = 手.作る('端で重くなる', { 範囲: { 左: 0, 右: 0, 上: 0, 下: 0 } });
    const 出 = 器.進({ 押: true, 始: true, 離: false, dx: 100, dy: 0, x: 100, y: 0, 幅: 200, 高: 200, vx: 0, vy: 0, 指たち: [], 送: null, 送始: false, 測: {} }, 1 / 60, 1);
    言(出.x >= 30 && 出.x <= 80, '個別: 端で重くなる', 出.x);
  }
}


const http = require('http');
const fs = require('fs');
const path = require('path');

async function 画面の試し() {
  const { chromium } = require('playwright'); // 式だけ の時は読まない
  const 根 = path.join(__dirname, '../..');
  const 型 = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8' };
  const サーバ = http.createServer((req, res) => {
    const 道 = path.join(根, decodeURIComponent((req.url || '/').split('?')[0]));
    fs.readFile(道, (err, buf) => {
      if (err) { res.writeHead(404); res.end(); return; }
      res.writeHead(200, { 'Content-Type': 型[path.extname(道)] || 'application/octet-stream' });
      res.end(buf);
    });
  });
  await new Promise(r => サーバ.listen(0, '127.0.0.1', r));
  const { port } = サーバ.address();
  const url = `http://127.0.0.1:${port}${encodeURI('/chat-koe/下絵/手ざわり.html')}`;
  const ブラウザ = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox'] });
  const ctx = await ブラウザ.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, serviceWorkers: 'block' });
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(String(e)));
  p.on('console', m => { if (m.type() === 'error' && !String(m.location().url).includes('favicon')) errs.push(m.text()); });
  await p.addInitScript(() => {
    window.__raf = 0;
    const orig = window.requestAnimationFrame.bind(window);
    window.requestAnimationFrame = fn => { window.__raf++; return orig(fn); };
  });

  const cdp = await ctx.newCDPSession(p);
  const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts });
  const 座標 = async 名 => p.evaluate(async n => {
    const el = window.試し台.付[n];
    el.scrollIntoView({ block: 'center' });
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    let r = el.getBoundingClientRect();
    if (r.top < 70) {
      window.scrollBy(0, r.top - 120);
      await new Promise(r2 => requestAnimationFrame(() => requestAnimationFrame(r2)));
      r = el.getBoundingClientRect();
    }
    const 左 = Math.max(r.left, 0), 右 = Math.min(r.right, innerWidth); // 横に長い列は 見えている所のまん中
    return { x: (左 + 右) / 2, y: r.top + r.height / 2, l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height };
  }, 名);

  const 引く = async (x1, y1, dx, dy, 刻 = 10, 離す = true, 途中) => {
    await touch('touchStart', [{ x: x1, y: y1, id: 1 }]);
    for (let i = 1; i <= 刻; i++) {
      await p.waitForTimeout(16);
      await touch('touchMove', [{ x: x1 + dx * i / 刻, y: y1 + dy * i / 刻, id: 1 }]);
    }
    const 返 = 途中 ? await 途中() : null;
    if (離す) await touch('touchEnd', []);
    return 返;
  };

  const 見た目 = 名 => p.evaluate(n => {
    const 札 = document.querySelector(`[data-手="${n}"]`);
    if (n === '手書きのブレ') { const c = 札.querySelector('canvas'); return c ? c.toDataURL() : ''; }
    const 的 = window.試し台.付[n];
    const 列 = [的, ...札.querySelectorAll('*')];
    return 列.length + '|' + 列.map(e => e.getAttribute('style') || '').join(';');
  }, 名);

  const 計算絵 = 名 => p.evaluate(n => {
    const 札 = document.querySelector(`[data-手="${n}"]`);
    return [...札.querySelectorAll('*')].map(e => {
      const s = getComputedStyle(e);
      return [s.transform, s.scale, s.rotate, s.translate].join(',');
    }).join('|');
  }, 名);

  const 今取る = 名 => p.evaluate(n => window.試し台.外す[n].今(), 名);
  const 静待ち = 名 => p.waitForFunction(n => window.試し台.外す[n].今().静 === true, 名, { timeout: 6000 });

  try {
    await p.goto(url, { waitUntil: 'load' });

    try {
      const r1 = await p.evaluate(() => ({
        札: document.querySelectorAll('[data-手]').length,
        的: document.querySelectorAll('[data-的]').length,
        付: window.手ざわり.付いている数(),
        幅: document.documentElement.scrollWidth
      }));
      言(r1.札 === 21 && r1.的 === 21 && r1.付 === 21 && r1.幅 <= 390, '(1) 21こ揃い幅390以内', r1);
    } catch (e) { 言(false, '(1) 途中で止まった', String(e)); }

    const 名たち = await p.evaluate(() => window.手ざわり.名たち());
    const 静なし = new Set(['息', 'くり返さない']);
    const 横 = new Set(['端で重くなる', 'すべって止まる', 'となりがよける']);
    const 触る = new Set(['手書きのブレ', '傾く', 'ふくらむ', 'へこむ', 'ぷくっと', 'プリン', 'もち']);

    try {
      let 変だめ = [], 静だめ = [];
      for (const 名 of 名たち) {
        const b = await 座標(名);
        const 今前 = JSON.stringify(await 今取る(名));
        const 見前 = await 見た目(名);
        let 今中 = 今前, 見中 = 見前, 弱ok = true;
        const 採 = async () => { 今中 = JSON.stringify(await 今取る(名)); 見中 = await 見た目(名); };

        if (名 === '弱い力') {
          await touch('touchStart', [{ x: b.x, y: b.y, id: 1 }]);
          for (let i = 1; i <= 6; i++) { await p.waitForTimeout(16); await touch('touchMove', [{ x: b.x + 30 * i / 6, y: b.y, id: 1 }]); }
          const 弱30 = await 今取る(名);
          if (Math.abs(弱30.x || 0) >= 5) 弱ok = false;
          for (let i = 1; i <= 6; i++) { await p.waitForTimeout(16); await touch('touchMove', [{ x: b.x + 30 + 40 * i / 6, y: b.y, id: 1 }]); }
          await 採();
          await touch('touchEnd', []);
        } else if (名 === 'めくれる') {
          await 引く(b.r - 10, b.b - 10, -60, -60, 10, true, 採);
        } else if (名 === '二本指') {
          await touch('touchStart', [{ x: b.x - 10, y: b.y, id: 1 }, { x: b.x + 10, y: b.y, id: 2 }]);
          for (let i = 1; i <= 10; i++) {
            await p.waitForTimeout(16);
            await touch('touchMove', [{ x: b.x - 10 - 4 * i, y: b.y, id: 1 }, { x: b.x + 10 + 4 * i, y: b.y, id: 2 }]);
          }
          await 採();
          await touch('touchEnd', []);
        } else if (横.has(名)) {
          await 引く(b.x, b.y, 60, 0, 10, true, 採);
        } else if (名 === '伸びる') {
          await 引く(b.x, b.y, 0, 60, 10, true, 採);
        } else if (触る.has(名)) {
          await 引く(b.x + Math.min(20, b.w * 0.25), b.y, 12, 8, 6, true, 採);
        } else if (名 === 'ぐらぐらしない' || 名 === 'てっぺん') {
          const 字 = 名 === 'ぐらぐらしない' ? '右' : '跳ぶ';
          await p.evaluate(([n, t]) => {
            const btn = [...document.querySelectorAll(`[data-手="${n}"] button`)].find(e => e.textContent.trim() === t);
            if (btn) btn.click();
          }, [名, 字]);
          await p.waitForTimeout(80);
          await 採();
        } else if (静なし.has(名)) {
          await p.waitForTimeout(600);
          await 採();
        } else {
          await 引く(b.x, b.y, 55, 40, 10, true, 採);
        }
        if (今中 === 今前 || 見中 === 見前 || !弱ok) 変だめ.push(名);
        if (!静なし.has(名)) {
          try { await 静待ち(名); } catch { 静だめ.push(名); }
        }
      }
      言(変だめ.length === 0, '(2) 21こ全部で今()と見た目が変化', 変だめ);
      言(静だめ.length === 0, '(3) 離して6秒以内に静へ落ち着く', 静だめ);
    } catch (e) { 言(false, '(2)(3) 途中で止まった', String(e)); }

    try {
      await p.evaluate(() => window.手ざわり.設定を変える({ 全体: 'なし' }));
      let なしだめ = [];
      for (const 名 of ['傾く', 'へこむ', 'ぷくっと', 'プリン', 'もち', '伸びる', 'ふくらむ']) {
        const b = await 座標(名);
        const 前 = await 計算絵(名);
        const 中 = await 引く(b.x + 15, b.y, 0, 名 === '伸びる' ? 50 : 10, 6, true, () => 計算絵(名));
        if (前 !== 中) なしだめ.push(名);
      }
      const b端 = await 座標('端で重くなる'), 端元 = (await 今取る('端で重くなる')).x || 0;
      const 端x = await 引く(b端.x, b端.y, -30, 0, 8, true, async () => (await 今取る('端で重くなる')).x);
      if (Math.abs(端x - (端元 - 30)) > 4) なしだめ.push('端で重くなる:' + 端x);
      await 座標('息');
      const 息前 = await p.evaluate(() => getComputedStyle(window.試し台.付['息']).translate);
      await p.waitForTimeout(600);
      const 息後 = await p.evaluate(() => getComputedStyle(window.試し台.付['息']).translate);
      if (息前 !== 息後) なしだめ.push('息');

      await p.evaluate(() => window.手ざわり.設定を変える({ 全体: 'ふつう', 外し: ['傾く'] }));
      const b傾 = await 座標('傾く'), 傾前 = await 計算絵('傾く');
      const 傾中 = await 引く(b傾.x + 15, b傾.y, 10, 5, 6, true, () => 計算絵('傾く'));
      const bへ = await 座標('へこむ'), へ前 = await 計算絵('へこむ');
      const へ中 = await 引く(bへ.x, bへ.y, 5, 5, 6, true, () => 計算絵('へこむ'));
      if (傾前 !== 傾中 || へ前 === へ中) なしだめ.push('外し:傾く');
      await p.evaluate(() => window.手ざわり.設定を変える({ 外し: [] }));
      言(なしだめ.length === 0, '(4) なし設定と外し指定', なしだめ);
    } catch (e) { 言(false, '(4) 途中で止まった', String(e)); }

    try {
      const 縮み = async () => {
        const b = await 座標('へこむ');
        await touch('touchStart', [{ x: b.x, y: b.y, id: 1 }]);
        await p.waitForTimeout(500);
        const s = await p.evaluate(() => parseFloat(getComputedStyle(window.試し台.付['へこむ']).scale) || 1);
        await touch('touchEnd', []);
        await 静待ち('へこむ');
        return 1 - s;
      };
      const 通縮 = await 縮み();
      await p.emulateMedia({ reducedMotion: 'reduce' });
      const 節1 = await p.waitForTimeout(100).then(() => p.evaluate(() => ({ 節: window.手ざわり.節約か(), 強: window.手ざわり.強さを読む('へこむ') })));
      const 節縮 = await 縮み();
      await p.emulateMedia({ reducedMotion: 'no-preference' });
      await p.waitForTimeout(100);
      const 戻強 = await p.evaluate(() => window.手ざわり.強さを読む('へこむ'));
      const 軽強 = await p.evaluate(async () => {
        const 間 = () => new Promise(r => setTimeout(r, 50));
        document.documentElement.setAttribute('data-軽く', ''); await 間();
        const a = window.手ざわり.強さを読む('へこむ');
        document.documentElement.removeAttribute('data-軽く'); await 間();
        return [a, window.手ざわり.強さを読む('へこむ')];
      });
      言(節1.節 === true && 節1.強 === 0.35 && 節縮 < 通縮 * 0.7 && 戻強 === 1 && 軽強[0] === 0.35 && 軽強[1] === 1,
        '(5) 動きを減らす・data-軽く', { 節1, 通縮, 節縮, 戻強, 軽強 });
    } catch (e) { 言(false, '(5) 途中で止まった', String(e)); }

    try {
      await p.click('#btn設定');
      await p.waitForSelector('.手ざわり-板');
      const 板 = await p.evaluate(() => {
        const p = document.querySelector('.手ざわり-板');
        const 箱 = p.querySelectorAll('input[type="checkbox"]').length;
        const 最小 = Math.min(...[...p.querySelectorAll('button,label')].map(e => e.getBoundingClientRect().height));
        const 幅 = document.documentElement.scrollWidth;
        return { 箱, 最小, 幅 };
      });
      await p.evaluate(() => {
        [...document.querySelectorAll('.手ざわり-板 .強さ鍵')].find(e => e.textContent.includes('ひかえめ')).click();
        const 題 = window.手ざわり.定義['傾く'].題;
        const 行 = [...document.querySelectorAll('.手ざわり-板 label.行')].find(e => e.textContent.includes(題));
        行.querySelector('input').click();
      });
      if (process.env.TE_E) await p.screenshot({ path: process.env.TE_E });
      await p.reload({ waitUntil: 'load' });
      const 読 = await p.evaluate(() => window.手ざわり.設定を読む());
      await p.evaluate(() => window.手ざわり.設定を変える({ 全体: 'ふつう', 外し: [] }));
      言(板.箱 === 21 && 板.最小 >= 44 && 板.幅 <= 390 && 読.全体 === 'ひかえめ' && JSON.stringify(読.外し) === '["傾く"]',
        '(6) 設定の板と保存', { 板, 読 });
    } catch (e) { 言(false, '(6) 途中で止まった', String(e)); }

    try {
      const bす = await 座標('すべって止まる');
      const y1 = await p.evaluate(() => window.scrollY);
      const すx = await 引く(bす.x, bす.y, 0, -200, 10, true, async () => (await 今取る('すべって止まる')).x);
      const y2 = await p.evaluate(() => window.scrollY);
      const bへ = await 座標('へこむ');
      const y3 = await p.evaluate(() => window.scrollY);
      await 引く(bへ.x, bへ.y, 0, -200, 10, true);
      const y4 = await p.evaluate(() => window.scrollY);
      await 静待ち('へこむ');
      const 素ok = await (async () => {
        await p.waitForTimeout(700); // 前の指の すべりが止まるまで
        await 座標('ぐらぐらしない');
        const q = await p.evaluate(() => {
          const btn = [...document.querySelectorAll('[data-手="ぐらぐらしない"] button')].find(e => e.textContent.trim() === '右');
          window.__押 = 0; btn.addEventListener('click', () => { window.__押++; }, { once: true });
          const r = btn.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
        });
        await p.touchscreen.tap(q.x, q.y);
        await p.waitForTimeout(100);
        return p.evaluate(() => window.__押 === 1);
      })();
      言(y2 !== y1 && Math.abs(すx || 0) <= 2 && y4 !== y3 && 素ok, '(7) スクロールとクリックを横取りしない', { y1, y2, すx, y3, y4, 素ok });
    } catch (e) { 言(false, '(7) 途中で止まった', String(e)); }

    try {
      let 消だめ = [], 切れ = [];
      await p.evaluate(() => { window.__切 = 0; window.addEventListener('pointercancel', () => { window.__切++; }); });
      for (const 名 of ['手書きのブレ', 'プリン', 'もち', '伸びる']) { // 引いている途中で スクロールに指を取られない
        const b = await 座標(名), 前 = await p.evaluate(() => window.__切);
        await 引く(b.x, b.y, 0, 60);
        if (await p.evaluate(() => window.__切) !== 前) 切れ.push(名);
      }
      言(切れ.length === 0, '(8) 引く物は スクロールに指を取られない', 切れ);
      for (const 名 of ['プリン', '端で重くなる', '枠に吸い付く', 'めくれる']) {
        const b = await 座標(名);
        await 引く(名 === 'めくれる' ? b.r - 10 : b.x, 名 === 'めくれる' ? b.b - 10 : b.y, 名 === 'めくれる' ? -40 : 40, 20, 6, false);
        await touch('touchCancel', []);
        await 静待ち(名);
        const 今 = await 今取る(名);
        const 有限 = Object.values(今).every(v => typeof v !== 'number' || Number.isFinite(v));
        if (!今.静 || !有限) 消だめ.push(名);
      }
      言(消だめ.length === 0, '(8) touchCancelで静・有限へ戻る', 消だめ);
    } catch (e) { 言(false, '(8) 途中で止まった', String(e)); }

    try {
      await p.evaluate(() => { window.__外2 = window.手ざわり.付ける('傾く', window.試し台.付['へこむ'], {}); });
      const b = await 座標('へこむ');
      const 両 = await 引く(b.x + 15, b.y, 10, 5, 6, true, () => p.evaluate(() => {
        const s = getComputedStyle(window.試し台.付['へこむ']);
        return s.scale !== 'none' && s.transform !== 'none';
      }));
      await 静待ち('へこむ');
      await p.evaluate(() => { window.__外2(); delete window.__外2; });
      const 残 = await 引く(b.x, b.y, 5, 5, 6, true, () => p.evaluate(() => getComputedStyle(window.試し台.付['へこむ']).scale !== 'none'));
      言(両 && 残, '(9) 1つに2つ重ねて片方だけ外せる', { 両, 残 });
    } catch (e) { 言(false, '(9) 途中で止まった', String(e)); }

    try {
      await p.evaluate(() => {
        Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
        document.dispatchEvent(new Event('visibilitychange'));
      });
      await p.waitForTimeout(100);
      const r1 = await p.evaluate(() => window.__raf);
      await p.waitForTimeout(500);
      const r2 = await p.evaluate(() => window.__raf);
      await p.evaluate(() => {
        Object.defineProperty(document, 'hidden', { configurable: true, get: () => false });
        document.dispatchEvent(new Event('visibilitychange'));
      });
      const r3 = await p.evaluate(() => window.__raf);
      await p.waitForTimeout(300);
      const r4 = await p.evaluate(() => window.__raf);
      言(r2 - r1 <= 1 && r4 > r3, '(10) 隠れたらrAFが止まり戻すと再開', { r1, r2, r3, r4 });
    } catch (e) { 言(false, '(10) 途中で止まった', String(e)); }

    try {
      const 数0 = await p.evaluate(() => {
        for (const f of Object.values(window.試し台.外す)) f();
        return { 付: window.手ざわり.付いている数(), 聞: window.手ざわり.聞き手の数() };
      });
      await p.waitForTimeout(50);
      const a1 = await p.evaluate(() => window.__raf);
      await p.waitForTimeout(300);
      const a2 = await p.evaluate(() => window.__raf);
      const 跡だめ = await p.evaluate(async () => {
        const 箱 = document.createElement('div');
        箱.innerHTML = '<div>a</div><div>b</div>';
        const 相手 = document.createElement('div');
        document.body.append(箱, 相手);
        箱.style.cssText = 'position:fixed;left:0;top:200px;width:120px;height:80px'; // 画面の外だと 動きが休むので、見える所に置く
        const 体前 = document.body.children.length;
        const だめ = [];
        for (const 名 of window.手ざわり.名たち()) {
          const 前 = 箱.outerHTML;
          const 選 = 名 === '枠に吸い付く' ? { 枠: [相手] } : 名 === 'ぴとっ' ? { 相手 } : 名 === 'となりがよける' ? { となり: [相手] } : 名 === 'ふくらむ' ? { 子: [...箱.children] } : {};
          const 外 = window.手ざわり.付ける(名, 箱, 選);
          await new Promise(r => setTimeout(r, 60));
          箱.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: 10, clientY: 10, pointerId: 1 }));
          箱.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: 30, clientY: 20, pointerId: 1 }));
          await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
          const 動 = 箱.outerHTML !== 前;
          外();
          if (document.body.children.length !== 体前) だめ.push(名 + ':足した物が残った');
          if (!動 && !['手書きのブレ', 'ぐらぐらしない', 'てっぺん', '弱い力', 'ぴとっ'].includes(名)) だめ.push(名 + ':動いていない');
          if (箱.outerHTML !== 前) だめ.push(名);
        }
        箱.remove(); 相手.remove();
        return だめ;
      });
      言(数0.付 === 0 && 数0.聞 === 0 && a2 === a1 && 跡だめ.length === 0, '(11) 全部外して跡なし', { 数0, a1, a2, 跡だめ });
    } catch (e) { 言(false, '(11) 途中で止まった', String(e)); }

    言(errs.length === 0, 'エラー0こ', errs);
  } finally {
    await ブラウザ.close();
    サーバ.close();
  }
}

(async () => {
  await 式の試し();
  if (!process.argv.includes('式だけ')) await 画面の試し();
  console.log(落 ? '❌ ' + 落 + 'こ だめ' : '✅ ぜんぶ通った（' + 数 + 'こ）');
  process.exit(落 ? 1 : 0);
})();
