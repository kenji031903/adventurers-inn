// 板の試し（12-23 けんじ「小窓開くとこんな感じでキレイに開かないときある」）: node chat-koe/試し/板の試し.js
//  絵の置き場を わざと 60MB にしぼって（スマホの WebView の足りない時の形）、回せる部屋の上でチャットを開け閉めする。板の地が 下まで白いか・左のすき間に部屋が見えるか・閉じる途中で左の棒がずれないか・秘密の部屋の間は下の部屋をおろすか
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const 根 = process.env.R || path.join(__dirname, '../..'), 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.webm': 'video/webm', '.mp4': 'video/mp4' };
const 服 = "(()=>{const 頭='チャットと声/宿の広間/服/',着={愛莉:['愛莉_星空ドレス_',['立つ','歩く','話す','座る']],ミスト:['ミスト_騎士の服_',['立つ','歩く','話す','座る']],奈央:['奈央_メイド服_',['立つ','歩く','話す']]};for(const k in 着){const g={};for(const p of 着[k][1])g[p]={絵:'絵/動き5_'+着[k][0]+p+'.webp',動く:'gh:'+着[k][0]+p+'.webm'};localStorage.setItem(頭+k,JSON.stringify({絵:g['立つ'].絵,動く:g['立つ'].動く,ポーズ:g}));}})();";
let だめ = 0; const 言 = (ok, 文, 他) => { if (!ok) だめ++; console.log((ok ? '✅ ' : '❌ ') + 文 + (他 === undefined ? '' : '  ' + JSON.stringify(他))); };
(async () => {
  const s = http.createServer((q, r) => { let f = path.join(根, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', 型[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }); await new Promise(r => s.listen(0, r));
  const 起動 = MB => chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--enable-gpu-rasterization', '--force-gpu-mem-available-mb=' + MB] }); let b = await 起動(60);
  // 写しの1点の色（写しを頁の中でほどく）
  const 色を見る = async (p, 点) => { const 写 = (await p.screenshot()).toString('base64'); return p.evaluate(async ([写, 点]) => { const i = new Image(); i.src = 'data:image/png;base64,' + 写; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(i, 0, 0); return 点.map(q => [...x.getImageData(Math.round(q[0] * i.width), Math.round(q[1] * i.height), 1, 1).data].slice(0, 3)); }, [写, 点]); };
  const 一 = async 立 => {
    const c = await b.newContext({ viewport: { width: 411, height: 914 }, deviceScaleFactor: 2.625, hasTouch: true, isMobile: true, serviceWorkers: 'block' }); await c.addInitScript(服 + "localStorage.setItem('チャットと声/宿の広間/立体','\"" + 立 + "\"');"); const p = await c.newPage(), 誤 = []; p.on('pageerror', e => 誤.push(String(e).slice(0, 200))); const 名 = 立 ? '回せる部屋' : 'ふつうの部屋';
    await p.goto('http://localhost:' + s.address().port + '/chat-koe/?見本=1'); await p.waitForTimeout(11000);
    const 灯 = () => p.evaluate(() => document.querySelector('.土台-灯').click());
    const 色 = 点 => 色を見る(p, 点); // 青は205から: 選んでいる部屋の行の うすい黄色（255/243/214）に当たることがある
    for (let k = 1; k <= 3; k++) {
      await 灯(); await p.waitForTimeout(k === 1 ? 1500 : 700); const 点 = await 色([[.95, .2], [.95, .45], [.95, .68], [.95, .8], [.4, .8]]); 言(点.every(q => q[0] > 240 && q[1] > 235 && q[2] > 205), 名 + ' ' + k + '回目: 板の地は 下まで白い', 点.map(q => q.join('/')));
      const 切 = await p.evaluate(() => document.querySelector('.広-根').style.clipPath); 言(/^inset\(0(px)? /.test(切), 名 + ' 板に隠れた所は切り落とす', 切);
      await 灯(); await p.waitForTimeout(90); const 途 = await p.evaluate(() => { const l = document.querySelector('.土台-話す'), q = document.querySelector('.土台-左の品'), m = document.querySelector('.土台-話す .土台-中'); if (!l.hasAttribute('data-閉じ中') || !q || !q.offsetParent) return null; const a = q.getBoundingClientRect(), d = m.getBoundingClientRect(); return a.right <= d.left + 2; }); 言(途 !== false, 名 + ' 閉じる途中も 左の棒は左のまま', 途);
      言(await p.evaluate(() => !document.querySelector('.広-根').style.clipPath), 名 + ' 閉じる時は 先に部屋がもどる'); await p.waitForTimeout(900);
    }
    await p.evaluate(() => document.documentElement.setAttribute('data-秘密', '')); await p.waitForTimeout(200); 言(await p.evaluate(() => getComputedStyle(document.querySelector('.広-子')).visibility === 'hidden'), 名 + ' 秘密の部屋の間は 下の部屋をおろす'); await p.evaluate(() => document.documentElement.removeAttribute('data-秘密')); await p.waitForTimeout(200); 言(await p.evaluate(() => getComputedStyle(document.querySelector('.広-子')).visibility === 'visible'), 名 + ' もどったら出る'); 言(!誤.length, 名 + ' あやまりなし', 誤); await c.close();
  };
  // 窓は 上と下に部屋が残るぶん要る。70MB で見る（直す前の回せる部屋は これで下が抜ける）
  const 二 = async 立 => {
    const c = await b.newContext({ viewport: { width: 411, height: 914 }, deviceScaleFactor: 2.625, hasTouch: true, isMobile: true, serviceWorkers: 'block' }); await c.addInitScript(服 + "localStorage.setItem('チャットと声/宿の広間/立体','\"" + 立 + "\"');"); const p = await c.newPage(), 名 = 立 ? '回せる部屋' : 'ふつうの部屋';
    await p.goto('http://localhost:' + s.address().port + '/chat-koe/?見本=1'); await p.addStyleTag({ content: '.土台-灯{visibility:hidden}' }); await p.waitForTimeout(11000); // 右はしの地の色を見るので ランタンはどける（窓の空いた所へ よけて来る）
    const 色 = 点 => 色を見る(p, 点); // 青は205から: 選んでいる部屋の行の うすい黄色（255/243/214）に当たることがある
    // 窓（設定・ホワイトボード）: 地が下まで抜けない・上と下に部屋が見える・動かす／閉じると その場で家具がもどる
    const 押 = n => p.evaluate(n => { const b = [...document.querySelectorAll('button')].find(e => e.textContent.replace(/\s/g, '').endsWith(n)); if (b) b.click(); return !!b; }, n);
    for (const n of ['設定', 'ホワイトボード']) { await 押(n); await p.waitForTimeout(1500); const 枠 = await p.evaluate(() => { const a = [...document.querySelectorAll('.土台-窓置き>[data-窓]:not([hidden])')].sort((a, b) => b.style.zIndex - a.style.zIndex)[0].getBoundingClientRect(); return [a.top / innerHeight, a.bottom / innerHeight]; }); const 点 = await 色([.35, .6, .8, .93].map(q => [.985, 枠[0] + (枠[1] - 枠[0]) * q])); 言(点.every(q => q[0] > 150 && q[1] > 140 && q[2] > 120), 名 + ' 窓「' + n + '」の地は 下まで抜けない', 点.map(q => q.join('/'))); }
    if (立) { const 数 = await p.evaluate(() => document.querySelectorAll('.広-根 [data-伏]').length); 言(数 > 20, 名 + ' 窓に隠れた物を伏せる', 数); const 直 = await p.evaluate(async () => { const e = [...document.querySelectorAll('.土台-窓置き>[data-窓]:not([hidden])')].sort((a, b) => b.style.zIndex - a.style.zIndex)[0]; e.style.top = '30%'; await Promise.resolve(); await new Promise(r => queueMicrotask(r)); return document.querySelectorAll('.広-根 [data-伏]').length; }); 言(直 === 0, 名 + ' 窓が動いたら 描く前に起こす', 直); }
    await p.evaluate(() => document.querySelectorAll('.土台-窓置き>[data-窓]:not([hidden]) .wk-閉').forEach(e => e.click())); await p.waitForTimeout(500); 言(await p.evaluate(() => !document.querySelector('[data-伏]')), 名 + ' 窓を閉じたら 全部もどる');
    await c.close();
  };
  await 一(1).catch(e => 言(false, '止まった ' + e)); await 一(0).catch(e => 言(false, '止まった ' + e)); await b.close(); b = await 起動(+process.env.M || 70); await 二(1).catch(e => 言(false, '止まった ' + e)); await 二(0).catch(e => 言(false, '止まった ' + e));
  console.log(だめ ? '❌ ' + だめ + 'つ だめ' : '✅ 全部通った'); await b.close(); s.close(); process.exit(だめ ? 1 : 0);
})();
