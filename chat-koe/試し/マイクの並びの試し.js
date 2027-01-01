// マイクの並びの試し（12-28 けんじ「マイクは常に送信ボタンの左側に揃えたい、全部の画面で」「会話モードのボタンは そのマイクの左側」）
//   使い方: NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/マイクの並びの試し.js [写す先か -] [幅: スマホ|せまい|小さい小窓|パソコン]   ／ ROOT=<別の置き場> で前の版とくらべられる
//   見る物: 宿の窓とチャットの部屋を ぜんぶ開いて、マイクの右どなりが送信（しまう）・左どなりが会話モード・丸がつぶれない・重ならない・はみ出さない。
//   送信の無い画面（下の 送信なし）だけは 並びを見ない。新しい画面で マイクを自分で置いたら、ここで落ちて気づく。にせの門だけ。本物の宿・鍵・AI には触らない
require('./家なし.js');
const fs = require('fs'), path = require('path'), 根 = process.env.ROOT || path.resolve(__dirname, '..', '..'), 写 = process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : '', 組 = process.argv[3] || '', { chromium } = require('playwright'), 待 = ms => new Promise(f => setTimeout(f, ms));
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + String(JSON.stringify(補)).slice(0, 700))); };
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml' };
const 送信なし = '.sd-ボードの下,.kp-頭'; // ホワイトボード（書くと自分でしまう）・キャラクタープレビューの長い文の頭
const 日記 = (道, d) => 道 === '絵日記/目録' ? { 目録: { 日: { '2026-12-20': { 題: '試しの日', 写真: [] } } }, at: '2026-12-23 06:00' } : 道 === '絵日記/1日' ? (d.日 === '2026-12-20' ? { 文: '---\ndate: 2026-12-20\n---\n# 試しの日\n\n一つ目の文です。\n\n二つ目の文です。\n', 更新: '1' } : { 文: '', 更新: '' }) : /^絵日記/.test(道) ? { 済: true, 更新: '2', 読んだ: 0, 並び: [] } : null;
const 幅々 = [['スマホ', 412, 915], ['せまい', 360, 740], ['小さい小窓', 280, 480], ['パソコン', 1280, 800]];
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] });
  for (const [幅名, w, h] of 幅々) { if (組 && 組 !== 幅名) continue;
    const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 900, serviceWorkers: 'block' });
    await c.route(/.*/, async r => { const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname);
      if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } }); if (道 === '/_kotae') return r.fulfill({ json: { 値: {}, 答え: [], 帳: [], 行々: [], 今: 1 } });
      if (道 === '/_saki') { let d = {}; try { d = JSON.parse(r.request().postData() || '{}') || {}; } catch (e) { } const a = 日記(u.searchParams.get('塊') + '/' + u.searchParams.get('する'), d.データ || d); if (a) return r.fulfill({ json: a }); }
      if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
      let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); let 体 = fs.readFileSync(f);
      if (/裏の掲示板\.js$/.test(f)) 体 = String(体).replace('}, function (道具) {', '}, function (道具) { window.__画 = 道具.画面;');
      return r.fulfill({ body: 体, contentType: 型[path.extname(f)] || 'application/octet-stream' }); });
    const p = await c.newPage(), 誤 = []; p.on('pageerror', e => 誤.push(String(e).slice(0, 200))); p.on('dialog', d => d.accept()); p.setDefaultTimeout(8000);
    await p.goto('https://yado.test/chat-koe/', { timeout: 60000 }); await p.waitForFunction(() => window.__画 && document.querySelector('.土台-灯'), null, { timeout: 40000 }); await 待(2400);
    const 写す = async n => { if (写) await p.screenshot({ path: path.join(写, 幅名 + '_' + n + '.png') }); };
    // いま見えている マイクぜんぶ（欄のすみに浮く玉は別）: 同じ段のボタンを左から
    const 測る = () => p.evaluate(なし => [...document.querySelectorAll('.宿マ:not(.dm-玉)')].filter(e => { const r = e.getBoundingClientRect(); if (!r.width) return false; const t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return !!t && (e.contains(t) || t === e); }).map(e => {
      const 帯 = e.closest('.nyu-帯,.nk-下,.nk-直しの帯,.ik-列') || e.parentNode, 箱 = e => e.getBoundingClientRect().width || !e.parentElement ? e : 箱(e.parentElement), B = 箱(帯).getBoundingClientRect(), 中 = r => (r.y + r.height / 2), 私 = e.getBoundingClientRect();
      const 全 = [...帯.querySelectorAll('button')].filter(x => x.getClientRects().length).map(x => ({ x, r: x.getBoundingClientRect() })), 段 = 全.filter(o => Math.abs(中(o.r) - 中(私)) < 14).sort((a, b) => a.r.x - b.r.x), i = 段.findIndex(o => o.x === e), 名 = x => x ? (x.getAttribute('aria-label') || x.title || x.textContent).trim() + '〔' + x.className + '〕' : '';
      const 右 = 段[i + 1] && 段[i + 1].x, 会 = 段.find(o => o.x.classList.contains('nyu-会')), 丸 = 段.filter(o => o.x !== 右 || /nyu-送/.test(o.x.className)).filter(o => /nyu-|宿マ/.test(o.x.className));
      return { なし: !!e.closest(なし), 列: 段.map(o => 名(o.x)), 右は送信: !!右 && (/nyu-送/.test(右.className) || 右.getAttribute('data-形') === '送る' || 右.title === '頼む'), すきま: 右 ? Math.round(段[i + 1].r.x - 私.right) : null, 会話: 会 ? 段[i - 1] === 会 : null,
        よい: 段.every((o, j) => !j || o.r.x >= 段[j - 1].r.right - 0.5) && 全.every(o => o.r.right <= Math.min(B.right, innerWidth) + 1 && o.r.x >= B.x - 1) && 丸.every(o => Math.abs(o.r.width - o.r.height) < 1.5 && o.r.width >= 32), 幅: 段.map(o => [Math.round(o.r.x), Math.round(o.r.width), Math.round(o.r.height)]), 帯: [Math.round(B.x), Math.round(B.right), Math.round(B.height)] }; }), 送信なし);
    let 数 = 0; const 調べる = async (名, 要る) => { const L = await 測る(); if (要る && !L.length) 見る(幅名 + ' ' + 名 + ': マイクが見える', false, L); for (const v of L) { if (v.なし) { console.log('・ ' + 幅名 + ' ' + 名 + ': 送信の無い画面（そのまま） ' + v.列.join(' ')); continue; } 数++; 見る(幅名 + ' ' + 名 + ': マイクのすぐ右が送信' + (v.会話 === null ? '' : '・すぐ左が会話モード'), v.右は送信 && v.すきま <= 12 && v.会話 !== false, v); 見る(幅名 + ' ' + 名 + ': 丸がつぶれない・重ならない・はみ出さない', v.よい, v); } if (L.length) await 写す(名); };
    // チャットの部屋ぜんぶ
    const 一覧へ = async () => { await p.evaluate(() => { __画.話すを開く(true); const m = [...document.querySelectorAll('.ch-頭の戻る')].find(e => e.getClientRects().length); if (m) m.click(); }); await 待(500); };
    await 一覧へ(); const 部屋々 = await p.evaluate(() => [...document.querySelectorAll('.ch-部屋の行[data-部屋]')].map(e => e.getAttribute('data-部屋')));
    for (const n of 部屋々) { await 一覧へ(); await p.evaluate(n => document.querySelector('.ch-部屋の行[data-部屋="' + n + '"]').click(), n); await 待(650); await 調べる('部屋_' + n);
      if (n === '愛莉') { const T = p.locator('.nyu-欄:visible').first(); await T.fill('ためしに書いた字'); await 待(200); await 調べる('部屋_愛莉_字あり', true); 
        const 掃 = p.locator('.nyu-掃:visible').first(), 値 = () => T.inputValue(), 重 = await 掃.evaluate(e => { const r = e.getBoundingClientRect(), t = e.parentNode.querySelector('.nyu-欄'), q = t.getBoundingClientRect(); return r.left >= q.left && r.right <= q.right && r.top >= q.top && q.right - parseFloat(getComputedStyle(t).paddingRight) <= r.left + 1; });
        await 掃.click(); await 待(150); const 空 = await 値(), 名 = await 掃.getAttribute('aria-label'); await 掃.click(); await 待(150); const 戻 = await 値(); await 掃.click(); await T.fill('べつ'); await T.fill(''); await 待(150);
        見る(幅名 + ' 🧹 全部消す: 欄の右はしの中・1押しで空・すぐなら戻せる・打ったら戻すは消える', 重 && 空 === '' && 名 === '消した字を戻す' && 戻 === 'ためしに書いた字' && !(await 掃.count()), [重, 空, 名, 戻, await 掃.count()]); } }
    // 窓ぜんぶ
    const 窓々 = await p.evaluate(() => { __画.話すを開く(false); return [...document.querySelectorAll('.土台-窓置き .土台-ページ')].map(e => e.getAttribute('data-ページ')); });
    const 片 = () => p.evaluate(() => { __画.話すを開く(false); for (let i = 0; i < 4; i++) document.querySelectorAll('.土台-ページ[data-窓]:not([hidden]) .wk-閉').forEach(e => e.click()); });
    for (const n of 窓々) { await 片(); await p.evaluate(n => __画.ページを見せる(n), n); await 待(500); if (n === 'キャラクタープレビュー') await 待(900); await 調べる('窓_' + n, /^(キーボード|キャラクタープレビュー)$/.test(n));
      if (n === 'キャラクタープレビュー' && w < 900) { await p.locator('.kp-切 button').nth(1).click(); await 待(400); await 調べる('窓_' + n + '_話す', true); }
      if (n === '絵日記') { await p.locator('[data-nk="今日を書く"]').click(); await 待(900); await 調べる('絵日記_書く', true); if (w < 900) { await p.setViewportSize({ width: w, height: Math.round(h * .55) }); await 待(400); await 調べる('絵日記_書く_キーボード', true); await p.setViewportSize({ width: w, height: h }); }
        await p.locator('[data-nk="書くをもどる"]').click(); await 待(700); await p.evaluate(() => { const e = [...document.querySelectorAll('.nk-下書き .部-行,[data-日="2026-12-20"],[data-nk-日="2026-12-20"]')].find(e => e.getClientRects().length); if (e) e.click(); }); await 待(900); const 字 = p.getByText('一つ目の文です。').filter({ visible: true }).first(); if (await 字.count()) { await 字.click(); await 待(600); await 調べる('絵日記_その場で直す', true); } else 見る(幅名 + ' 絵日記: 日が開く', false); } }
    // いっしょに作る（文書）: 欄 → ● の話す面
    await 片(); await p.evaluate(() => [...document.querySelectorAll('.土台-メニューの品')].find(e => /いっしょに作る/.test(e.textContent)).click()); await 待(1500); await p.evaluate(() => { const e = [...document.querySelectorAll('.sg-品[data-作る]')].find(e => /白い紙/.test(e.textContent)); if (e) e.click(); }); await 待(900); for (let i = 0; i < 30 && !(await 測る()).length; i++) await 待(500); await 待(600); await 調べる('文書', true);
    await p.evaluate(() => { const e = [...document.querySelectorAll('.ik .nyu-会,.土台-話す .nyu-会')].find(e => e.getClientRects().length); if (e) e.click(); }); await 待(900); await 調べる('文書_話す面', true);
    見る(幅名 + ' 見た所が 十分ある（' + 数 + 'か所）', 数 >= 10, 数); 見る(幅名 + ' まちがい・配線の⚠ なし', !誤.length && !(await p.evaluate(() => { const e = document.querySelector('.土台-警告'); return e && !e.hidden; })), 誤); await c.close(); }
  await b.close(); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})();
