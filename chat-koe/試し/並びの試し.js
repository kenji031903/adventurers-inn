// 並びの試し（12-25 けんじ「大きくしてる窓が チャットに被る。自動で左の残り枠に」「フルのときは右半分にチャットとウィンドウ、左半分は宿の中」）
//   NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/並びの試し.js [写す先]   ／ KUMI=半|全|小|拡 で1つだけ ／ R=<別の置き場> で前の版とくらべられる
//   見る物: チャットと窓が重ならない・閉じたら元の形・手で動かした物・2枚・幅を途中で変える・板から開く・スマホと小窓は今までどおり。本物の宿・鍵・AI には触らない
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright'), 写 = process.argv[2];
const 根 = process.env.R || path.join(__dirname, '../..'), 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.webm': 'video/webm' };
let だめ = 0; const 見る = (文, ok, 他) => { if (!ok) だめ++; console.log((ok ? '✅ ' : '❌ ') + 文 + (ok || 他 === undefined ? '' : '  ' + JSON.stringify(他))); }, 待 = ms => new Promise(f => setTimeout(f, ms)), 近 = (a, b) => Math.abs(a - b) <= 3;
(async () => {
  const s = http.createServer((q, r) => { let f = path.join(根, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', 型[path.extname(f)] || 'application/octet-stream');
    if (f.endsWith('裏の掲示板.js')) return r.end(fs.readFileSync(f, 'utf8').replace('}, function (道具) {', '}, function (道具) { window.__画 = 道具.画面;')); fs.createReadStream(f).pipe(r); }); await new Promise(r => s.listen(0, r));
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox'] });
  const 橋 = "window.YadoKomado={getSettings:()=>'{}',getSetting:()=>'null',setSetting(){},komadoMode:()=>true,close(){},lanternAt(){},panelKind(){},menuRect(){},tabs(){}};";
  const 開く = async (w, h, 幅, 前) => { const 指 = w < 700 || !!前, c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: 指, isMobile: 指, serviceWorkers: 'block' }); if (前) await c.addInitScript(前); const p = await c.newPage(); p.誤 = []; p.on('pageerror', e => p.誤.push(String(e).slice(0, 200)));
    await p.goto('http://localhost:' + s.address().port + '/chat-koe/?見本=1'); await p.waitForFunction(() => window.__画 && document.querySelector('.土台-灯'), null, { timeout: 40000 }); await 待(2000);
    p.話 = async v => { await p.evaluate(v => __画.話すを開く(v), v); await 待(700); }; p.品 = async n => { await p.evaluate(n => __画.品を開く(n), n); await 待(900); };
    p.様 = async 名 => (await p.evaluate(() => { const d = document.documentElement, t = document.querySelector('.土台-話す'); return { 話: d.hasAttribute('data-話す') ? Math.round(t.getBoundingClientRect().left) : null, 並: d.getAttribute('data-並び窓'), 窓: Object.fromEntries([...document.querySelectorAll('.土台-ページ[data-窓]')].filter(e => !e.hidden).map(e => { const r = e.getBoundingClientRect(), 大 = [...e.querySelectorAll('.wk-ボ')].find(x => x.textContent === '□'); return [e.getAttribute('data-ページ'), { 左: Math.round(r.left), 上: Math.round(r.top), 右: Math.round(r.right), 下: Math.round(r.bottom), 大: !大.hidden, z: +e.style.zIndex }]; })) }; }));
    p.大 = async n => { await p.evaluate(n => [...document.querySelectorAll('[data-ページ="' + n + '"] .wk-ボ')].find(e => e.textContent === '□').click(), n); await 待(250); };
    p.引く = async (x1, y1, x2, y2) => { await p.mouse.move(x1, y1); await p.mouse.down(); await p.mouse.move(x2, y2, { steps: 6 }); await p.mouse.up(); await 待(300); };
    if (幅) { await p.話(true); const 今 = async () => w - (await p.様()).話; for (let i = 0; i < 4 && Math.abs(await 今() - 幅) > 4; i++) { await p.mouse.move(w - await 今() + 1, h / 2); await p.mouse.down(); await p.mouse.move(w - 幅, h / 2, { steps: 4 }); await p.mouse.up(); await 待(400); } }
    p.終 = async 名 => { const 配 = await p.evaluate(() => { const e = [...document.querySelectorAll('body *')].find(e => !e.children.length && /配線/.test(e.textContent) && e.offsetParent); return e ? e.textContent : ''; }); 見る(名 + ' あやまりなし・⚠ 配線 なし', !p.誤.length && !配, [p.誤, 配]); await p.context().close(); };
    p.写す = async n => { if (写) await p.screenshot({ path: 写 + '/' + n + '.png' }); }; return p; };
  const カ = '仕事道具';
  // 画面半分・全画面で同じことを見る。左 = 席の左はし
  const 並べる = async (w, h, 名, 左) => { const p = await 開く(w, h, 480), C = w - 480; let v; await p.話(false);
    await p.品(カ); const 元 = (await p.様()).窓[カ]; await p.話(true); v = await p.様(); 見る(名 + ' ふつうの大きさの窓: チャットを開くと 席に収まる', 近(v.窓[カ].左, 左) && 近(v.窓[カ].右, v.話) && 近(v.話, C), v); await p.話(false); v = await p.様(); 見る(名 + ' 　閉じると 元の場所と大きさ', ['左', '上', '右', '下'].every(k => 近(v.窓[カ][k], 元[k])), [v, 元]);
    await p.大(カ); await p.話(true); v = await p.様(); 見る(名 + ' 最大の窓: チャットを開くと 席に収まる・左に宿は ' + (左 ? '見える' : '無い'), 近(v.窓[カ].左, 左) && 近(v.窓[カ].右, v.話) && v.並 === (左 ? '分' : '覆'), v); await p.写す(名);
    if (左) { 見る(名 + ' 　部屋は左半分のまん中に描く', await p.evaluate(x => { const r = document.querySelector('.広-根').getBoundingClientRect(), t = new DOMMatrix(getComputedStyle([...document.querySelectorAll('.広-根 *')].find(e => /scale/.test(e.style.transform) && /translate/.test(e.style.transform))).transform); return Math.abs(t.e + 1664 / 2 * t.a - x / 2) < 60; }, 左), await p.evaluate(() => [...document.querySelectorAll('.広-根 *')].find(e => /scale/.test(e.style.transform)).style.transform)); await p.mouse.click(300, 60); await 待(500); v = await p.様(); 見る(名 + ' 　左の宿を押しても チャットは閉じない', v.話 != null && !!v.窓[カ], v); await p.大(カ); v = await p.様(); 見る(名 + ' 　□ で チャットの左ぜんぶ', 近(v.窓[カ].左, 0) && 近(v.窓[カ].右, v.話), v); await p.大(カ); v = await p.様(); 見る(名 + ' 　もう1回 □ で 席へ', 近(v.窓[カ].左, 左), v); }
    else 見る(名 + ' 　もう広げられない時は □ を出さない', !v.窓[カ].大, v);
    // 2枚
    await p.品('朝の作戦会議'); v = await p.様(); 見る(名 + ' 2枚目も同じ席に、上に重なる', 近(v.窓.朝の作戦会議.左, 左) && 近(v.窓.朝の作戦会議.右, v.話) && v.窓.朝の作戦会議.z > v.窓[カ].z, v); await p.話(false); v = await p.様(); 見る(名 + ' 　閉じると それぞれ元の形（最大とふつう）', 近(v.窓[カ].右, w) && 近(v.窓[カ].左, 0) && v.窓.朝の作戦会議.右 < w - 60, v); await p.話(true);
    // 手で動かす・大きさを変える
    v = (await p.様()).窓.朝の作戦会議; await p.引く(v.左 + 200, 14, v.左 + 160, 94); v = await p.様(); 見る(名 + ' 帯を引くと動く（チャットの下へは入らない）', v.窓.朝の作戦会議.上 > 60 && v.窓.朝の作戦会議.右 <= v.話 + 2 && 近(v.窓[カ].左, 左), v); let 前 = v.窓.朝の作戦会議; await p.引く(前.左 + 60, 前.上 + 14, 前.左 + 400, 前.上 + 14); v = await p.様(); 見る(名 + ' 　右へ引いても チャットの手前で止まる', v.窓.朝の作戦会議.右 <= v.話 + 2, v);
    前 = v.窓.朝の作戦会議; await p.引く(前.左 + 100, 前.下 - 4, 前.左 + 100, 前.下 - 204); v = await p.様(); 見る(名 + ' 　へりで大きさを変えられる', 近(v.窓.朝の作戦会議.下, 前.下 - 200), [v, 前]); await p.大('朝の作戦会議'); v = await p.様(); 見る(名 + ' 　□ で 席にもどる', 近(v.窓.朝の作戦会議.左, 左) && 近(v.窓.朝の作戦会議.上, 0), v);
    await p.話(false); v = await p.様(); 見る(名 + ' 　並んでいる間の手直しは 元の形を変えない', v.窓.朝の作戦会議.上 > 40 && v.窓.朝の作戦会議.右 < w - 60 && 近(v.窓[カ].右, w), v); await p.話(true);
    // チャットの幅・画面の幅
    v = await p.様(); await p.引く(v.話 + 1, h / 2, v.話 + 80, h / 2); v = await p.様(); 見る(名 + ' チャットの幅を変えると 窓も付いてくる', 近(v.話, C + 80) && 近(v.窓[カ].右, v.話) && 近(v.窓[カ].左, 左), v);
    const 別 = w === 960 ? 1920 : 960; await p.setViewportSize({ width: 別, height: h }); await 待(700); v = await p.様(); 見る(名 + ' 開いたまま 画面の幅を ' + 別 + ' にすると その形に並ぶ', 近(v.窓[カ].左, 別 === 1920 ? 960 : 0) && 近(v.窓[カ].右, v.話), v); await p.setViewportSize({ width: w, height: h }); await 待(700); v = await p.様(); 見る(名 + ' 　もどすと もどる', 近(v.窓[カ].左, 左) && 近(v.窓[カ].右, v.話), v);
    // ✕・全部閉じる
    await p.evaluate(() => document.querySelectorAll('.土台-ページ[data-窓]:not([hidden]) .wk-閉').forEach(e => e.click())); await 待(400); v = await p.様(); 見る(名 + ' 窓を閉じると 並びの印も消える', !v.並 && !Object.keys(v.窓).length, v);
    // 左の木の板から
    const 押 = await p.evaluate(() => { const e = document.querySelector('.土台-左の品'); if (e) e.click(); return !!e; }); await 待(1200); v = await p.様(); 見る(名 + ' チャットの左の板から開いても チャットは開いたまま、となりに並ぶ', 押 && v.話 != null && Object.values(v.窓).some(x => 近(x.左, 左) && 近(x.右, v.話)), v);
    const はみ = await p.evaluate(() => { const W = [...document.querySelectorAll('.土台-ページ[data-窓]')].find(e => !e.hidden), R = W.getBoundingClientRect().right; return [...W.querySelectorAll('button,input')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.right > R + 2; }).length; }); 見る(名 + ' 　ボタンが右に切れない', !はみ, はみ);
    await p.終(名); };
  const 小 = async () => { // 並べない所は 今までどおり
    let p = await 開く(412, 915), v; await p.話(false); await p.品(カ); const 前 = await p.様(); await p.evaluate(() => __画.話すを開く(true)); await 待(700); v = await p.様(); 見る('スマホ 窓の形は変わらない・印も付かない', !v.並 && 近(v.窓[カ].左, 前.窓[カ].左) && 近(v.窓[カ].右, 前.窓[カ].右), [v, 前]); await p.終('スマホ');
    p = await 開く(915, 412); await p.話(false); await p.品(カ); await p.話(true); v = await p.様(); 見る('横にしたスマホ 並べない', !v.並, v); await p.終('横にしたスマホ');
    p = await 開く(1000, 700, 0, 橋); await p.evaluate(() => document.documentElement.setAttribute('data-小窓', '1')); await p.品(カ); await p.話(true); 見る('小窓 並べない', await p.evaluate(() => __画.窓の席() === null)); await p.終('小窓');
    p = await 開く(820, 1100, 0, '0'); await p.話(false); await p.品(カ); await p.話(true); v = await p.様(); 見る('指で使うタブレット（820）は 今までどおり', !v.並 && !await p.evaluate(() => document.documentElement.hasAttribute('data-幅いじれる')), v); await p.終('タブレット'); };
  // 12-25 夜: ブラウザを 110% に拡大した画面半分（960 → 873px）で、幅が変えられず 窓がチャットの下に隠れた
  const 拡 = async () => { const p = await 開く(873, 905); let v; const 半 = Math.round(873 / 2), 引 = async d => { v = await p.様(); await p.引く(v.話 + 1, 450, v.話 + 1 + d, 450); await 待(300); v = await p.様(); };
    await p.話(true); v = await p.様(); await 引(-90); const 単 = v.話; await 引(60); 見る('拡大した画面半分 チャットだけの時も、へりを引くと幅が変わる', v.話 === 単 + 60, [単, v]); const 単2 = v.話;
    await p.品(カ); v = await p.様(); 見る('拡大した画面半分 窓を開くと 窓とチャットが半分ずつ・重ならない', 近(v.話, 873 - 半) && 近(v.窓[カ].右, v.話) && 近(v.窓[カ].左, 0), v); await p.写す('拡大半分');
    await 引(-60); 見る('　並んでいても幅が変わって、窓が付いてくる（せまく）', 近(v.話, 873 - 半 - 60) && 近(v.窓[カ].右, v.話), v); const 引いた = v.話; await 引(400); 見る('　チャットは 360 より細くならない', 近(v.話, 873 - 360) && 近(v.窓[カ].右, v.話), v); await 引(-500); 見る('　窓は 320 より細くならない', 近(v.話, 320) && 近(v.窓[カ].右, v.話), v); await 引(引いた - 320);
    await p.evaluate(() => document.querySelector('.土台-ページ[data-窓]:not([hidden]) .wk-閉').click()); await 待(500); v = await p.様(); 見る('　窓を閉じると チャットだけの時の幅にもどる', v.話 === 単2, [単2, v]); await p.品('お出かけ'); v = await p.様(); 見る('　また窓を開くと さっき変えた割合', 近(v.話, 引いた) && 近(v.窓.お出かけ.右, v.話), [引いた, v]);
    await p.reload(); await p.waitForFunction(() => window.__画 && document.querySelector('.土台-灯')); await 待(2000); await p.話(true); if (!(await p.様()).窓[カ]) await p.品(カ); v = await p.様(); 見る('　開き直しても 変えた割合を覚えている', 近(v.話, 引いた) && 近(v.窓[カ].右, v.話), [引いた, v]);
    await p.mouse.dblclick(v.話 + 1, 450); await 待(500); v = await p.様(); 見る('　へりを2回押すと 半分ずつにもどる', 近(v.話, 873 - 半) && 近(v.窓[カ].右, v.話), v); await p.setViewportSize({ width: 700, height: 905 }); await 待(500); v = await p.様(); 見る('　もっと拡大（700）でも並ぶ', 近(v.窓[カ].右, v.話) && v.話 >= 320 && 700 - v.話 >= 340, v); await p.終('拡大した画面半分'); };
  const 組 = { 半: () => 並べる(960, 966, '画面半分', 0), 全: () => 並べる(1920, 1006, '全画面', 960), 小, 拡 }; await Promise.all((process.env.KUMI ? [組[process.env.KUMI]] : Object.values(組)).map(f => f().catch(e => 見る('止まった ' + String(e).slice(0, 300), false))));
  console.log(だめ ? '❌ ' + だめ + 'つ だめ' : '✅ 全部通った'); await b.close(); s.close(); process.exit(だめ ? 1 : 0);
})();
