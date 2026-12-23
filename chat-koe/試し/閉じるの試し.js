// 閉じるの試し（12-23 けんじ「チャットからメモとかに飛んで、×ボタン押すとチャットが開き直す。閉じたままでいい」）: node chat-koe/試し/閉じるの試し.js
//  スマホ・小窓・パソコン（広い／せまい）で、チャットから開ける窓を全部 ✕ で閉じる → チャットは開き直らない。‹ 戻る は今までどおり。打ちかけの文は残る。小窓は 全部閉じたら小窓ごと閉じる
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const 根 = process.env.R || path.join(__dirname, '../..'), 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.webm': 'video/webm', '.mp4': 'video/mp4' };
const 橋 = "window.__呼=[];window.YadoKomado={getSettings:()=>'{}',getSetting:()=>'null',setSetting(){},komadoMode:()=>true,close(){__呼.push('close')},lanternAt(){},panelKind(){},menuRect(){},tabs(){}};";
let だめ = 0; const 言 = (ok, 文, 他) => { if (!ok) だめ++; console.log((ok ? '✅ ' : '❌ ') + 文 + (ok || 他 === undefined ? '' : '  ' + JSON.stringify(他))); };
(async () => {
  const s = http.createServer((q, r) => { let f = path.join(根, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', 型[path.extname(f)] || 'application/octet-stream');
    if (f.endsWith('裏の掲示板.js')) return r.end(fs.readFileSync(f, 'utf8').replace("}, function (道具) {", "}, function (道具) { window.__画 = 道具.画面;")); fs.createReadStream(f).pipe(r); }); await new Promise(r => s.listen(0, r));
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox'] });
  const 一 = async (名, w, h, 前) => {
    const 小 = !!前, c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 900, isMobile: w < 900, serviceWorkers: 'block' }); if (前) await c.addInitScript(前); const p = await c.newPage(), 誤 = []; p.on('pageerror', e => 誤.push(String(e).slice(0, 200)));
    await p.goto('http://localhost:' + s.address().port + '/chat-koe/?見本=1'); await p.waitForFunction(() => window.__画 && document.querySelector('.土台-灯'), null, { timeout: 30000 }); await p.waitForTimeout(小 ? 5000 : 2500);
    const 話 = () => p.evaluate(() => document.documentElement.hasAttribute('data-話す')), 話す = async v => { if (await 話() !== v) { await p.evaluate(v => window.__ykOpen && document.documentElement.hasAttribute('data-小窓') && v ? __ykOpen('話す') : __画.話すを開く(v), v); await p.waitForTimeout(450); } };
    const 上の窓 = () => p.evaluate(() => { const e = [...document.querySelectorAll('.土台-ページ[data-窓]')].filter(e => !e.hidden && e.querySelector('.wk-閉')).sort((a, b) => b.style.zIndex - a.style.zIndex)[0]; return e ? e.getAttribute('data-ページ') : null; });
    const 押す = 級 => p.evaluate(級 => { const e = [...document.querySelectorAll('.土台-ページ[data-窓]')].filter(e => !e.hidden && e.querySelector('.wk-閉')).sort((a, b) => b.style.zIndex - a.style.zIndex)[0]; e.querySelector(級).click(); }, 級);
    const 一覧 = async () => { await 話す(true); await p.evaluate(() => { document.querySelector('.土台-札たち>[data-ページ名="チャット"]').click(); const m = [...document.querySelectorAll('.ch-頭の戻る')].find(e => e.offsetParent); if (m) m.click(); }); await p.waitForTimeout(250); };
    // 打ちかけの文
    await 一覧(); await p.evaluate(() => [...document.querySelectorAll('.ch-duet *')].filter(e => e.offsetParent && !e.children.length && e.textContent.trim() === '奈央')[0].click()); await p.waitForTimeout(500);
    await p.locator('.nyu-欄:visible').first().fill('打ちかけの文'); await 一覧();
    // 左の3つ: ✕ と ‹
    for (const 品 of ['いっしょに書く/いっしょに書く', '仕事道具/ボード']) for (const 級 of ['.wk-閉', '.wk-戻る']) {
      await 一覧(); await p.waitForTimeout(500); await p.evaluate(() => { if (window.__呼) __呼.length = 0; }); await p.evaluate(品 => document.querySelector('.土台-左の品[data-品="' + 品 + '"]').click(), 品); if (/^いっしょに/.test(品)) { await p.waitForTimeout(600); 言(await 話(), 名 + ' 「何を作る？」の札が出ている間は チャットが開いたまま'); if (小) 言(!(await p.evaluate(() => __呼.includes('close'))), 名 + ' 札が出ている間に 小窓は閉じない'); await p.locator('.部-選びの品', { hasText: '白い紙' }).click(); } await p.waitForTimeout(500); const 窓 = await 上の窓(), 前話 = await 話(); if (小) await p.evaluate(() => { __呼.length = 0; });
      if (!窓) { 言(false, 名 + ' ' + 品 + ' が開く'); continue; } await 押す(級); await p.waitForTimeout(700); const 後話 = await 話(), 残 = await 上の窓(), メ = await p.evaluate(() => !document.querySelector('.土台-メニュー').hidden);
      if (級 === '.wk-閉') { 言(後話 === 前話 && !残 && !メ, 名 + ' 左の「' + 窓 + '」を ✕ → ' + (前話 ? 'となりのチャットはそのまま' : 'チャットも閉じたまま'), { 前話, 後話, 残, メ }); if (小) { await p.waitForTimeout(600); 言(await p.evaluate(() => __呼.includes('close')), 名 + ' 全部閉じたら 小窓も閉じる'); } }
      else 言(後話 && !残 && (前話 || !メ), 名 + ' 左の「' + 窓 + '」を ‹ 戻る → チャットへ', { 前話, 後話, 残, メ });
    }
    if (小) { // マスコットのメニューから（チャットは閉じている）: 札だけの間も小窓は閉じない・選ぶと窓・外を押してやめると小窓も閉じる
      await 話す(false); await p.waitForTimeout(700); const メで = async () => { await p.evaluate(() => { __ykOpen('メニュー'); }); await p.waitForTimeout(700); await p.evaluate(() => { __呼.length = 0; __画.品を開く('いっしょに書く'); }); await p.waitForTimeout(1200); return p.evaluate(() => [!!document.querySelector('.部-選び'), __呼.includes('close')]); };
      let k = await メで(); 言(k[0] && !k[1], 名 + ' メニューから: 札だけの間も 小窓は閉じない', k); await p.mouse.click(6, 6); await p.waitForTimeout(800); 言(await p.evaluate(() => !document.querySelector('.部-選び') && __呼.includes('close')), 名 + ' 札の外を押してやめると 小窓も閉じる');
      k = await メで(); await p.locator('.部-選びの品', { hasText: '白い紙' }).click(); await p.waitForTimeout(900); 言(await 上の窓() === 'いっしょに書く' && !(await p.evaluate(() => __呼.includes('close'))), 名 + ' メニューから選ぶと 窓が開いて 小窓は閉じない'); await 押す('.wk-閉'); await p.waitForTimeout(600); }
    // 小さくしてから開き直して ✕ でも同じ
    await 一覧(); await p.evaluate(() => document.querySelector('.土台-左の品[data-品="仕事道具/ボード"]').click()); await p.waitForTimeout(400); const 前話2 = await 話(); await p.evaluate(() => { const e = document.querySelector('.土台-ページ[data-ページ="仕事道具"]'); e.querySelector('[aria-label="最小化"]').click(); }); await p.waitForTimeout(300); await p.evaluate(() => __画.ページを見せる('仕事道具')); await p.waitForTimeout(300); if (await 上の窓()) await 押す('.wk-閉'); await p.waitForTimeout(500); 言(await 話() === 前話2, 名 + ' 小さくして出し直した窓も ✕ で閉じるだけ');
    // チャットの中のボタン（ノーツの「開く」など）から開ける窓 全部
    await 話す(false); await p.evaluate(() => __画.メニューを開く(true)); await p.waitForTimeout(500); const 名たち = await p.evaluate(() => { const v = Object.keys({}).concat([...document.querySelectorAll('.土台-ページ')].map(e => e.getAttribute('data-ページ'))); __画.メニューを開く(false); return [...new Set(v)]; });
    const 見た = [], 悪 = []; for (const n of 名たち) { await 話す(true); for (let i = 0; i < 6 && await 上の窓(); i++) { await 押す('.wk-閉'); await p.waitForTimeout(40); } await 話す(true);
      const 出 = await p.evaluate(n => { try { return __画.品を開く(n) || __画.ページを見せる(n); } catch (e) { return false; } }, n); await p.waitForTimeout(260); if (await p.evaluate(() => !!document.querySelector('.部-選び'))) { await p.waitForTimeout(500); await p.locator('.部-選びの品', { hasText: '白い紙' }).click(); await p.waitForTimeout(300); } const 窓 = await 上の窓(); if (!窓) continue; const 前 = await 話(); await 押す('.wk-閉'); await p.waitForTimeout(420); 見た.push(窓); if (await 話() !== 前 || await 上の窓()) 悪.push([n, 窓, 前, 出]); }
    言(見た.length > 15 && !悪.length, 名 + ' チャットから開ける窓 ' + new Set(見た).size + 'こ: どれも ✕ でチャットが開き直らない', { 悪, 見た }); if (名 === 'スマホ') console.log('   ' + [...new Set(見た)].join('・'));
    await 一覧(); await p.evaluate(() => [...document.querySelectorAll('.ch-duet *')].filter(e => e.offsetParent && !e.children.length && e.textContent.trim() === '奈央')[0].click()); await p.waitForTimeout(500); const 字 = await p.locator('.nyu-欄:visible').first().evaluate(e => e.value === undefined ? e.textContent : e.value); 言(字 === '打ちかけの文', 名 + ' 打ちかけの文は残っている', 字); 言(!誤.length, 名 + ' あやまりなし', 誤); await c.close();
  };
  await Promise.all([['スマホ', 412, 915], ['小窓', 412, 915, 橋], ['パソコン', 1440, 860], ['せまいパソコン', 1000, 760]].map(x => 一(...x).catch(e => 言(false, x[0] + ' 止まった ' + String(e).slice(0, 300)))));
  console.log(だめ ? '❌ ' + だめ + 'つ だめ' : '✅ 全部通った'); await b.close(); s.close(); process.exit(だめ ? 1 : 0);
})();
