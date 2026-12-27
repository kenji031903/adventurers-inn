// ひなたの枠のメーターの試し（12-28）: チャットの細い帯に、5時間と1週間の枠を 何％使ったか・戻る時刻・いつの数かが出る。読めない時・戻る時刻を過ぎた時・前の形（字の数だけ）の時も見る。外へは何も出ない
//   CHROMIUM=/tmp/chromium node chat-koe/試し/ひなたの枠の試し.js [写しを置くフォルダ]
const fs = require('fs'), path = require('path'), 根 = path.resolve(__dirname, '..', '..'), 写し = process.argv[2] || '';
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.webmanifest': 'application/json' };
let 落ち = 0; const 見る = (n, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + n + (ok ? '' : ' ← ' + JSON.stringify(補 === undefined ? '' : 補).slice(0, 500))); }, 待 = ms => new Promise(f => setTimeout(f, ms));
const 分 = 60e3, 時間 = 60 * 分, 今 = Date.now(), Max = { 割合: 60, 近い: false, 文: '60%', 出どころ: '全体' }, 量 = (ヒ, 前 = 0) => ({ 時刻ms: Date.now() - 前, Max, ヒナタ: ヒ && Object.assign({ 割合: 1, 近い: false, 文: '7日 0.9M' }, ヒ) });
const 場面 = {
  ふつう: 量({ 枠: { 時刻ms: 今 - 3 * 分, 五時間: { 残: 99, 戻ms: 今 + 2 * 時間 }, 週: { 残: 87.4, 戻ms: 今 + 60 * 時間 } } }),
  少ない: 量({ 枠: { 時刻ms: 今 - 3 * 分, 五時間: { 残: 0.4, 戻ms: 今 + 2 * 時間 }, 週: { 残: 55, 戻ms: 今 + 60 * 時間 } } }),
  空: 量({ 枠: { 時刻ms: 今 - 3 * 分, 五時間: { 残: 0, 戻ms: 今 + 2 * 時間 }, 週: { 残: 55, 戻ms: 0 } } }),
  過ぎた: 量({ 枠: { 時刻ms: 今 - 7 * 時間, 五時間: { 残: 12, 戻ms: 今 - 2 * 時間 }, 週: { 残: 87, 戻ms: 今 + 60 * 時間 } } }),
  読めない: 量({ 枠: { 時刻ms: 今 - 3 * 分, 読めない: true } }),
  前の形: 量({}), 一つだけ: 量({ 文: '残り99%' }), 使い始め: 量({ 枠: { 時刻ms: 今 - 3 * 分, 五時間: { 残: 100, 戻ms: 0 }, 週: { 残: 99.4, 戻ms: 今 + 60 * 時間 } } }), ひなた無し: 量(null)
};
(async () => {
  const b = await require('playwright').chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox'] });
  await Promise.all([['スマホ', 390, 800], ['小窓', 320, 560], ['パソコン', 1280, 800]].map(async ([名, w, h]) => {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block', timezoneId: 'Asia/Tokyo', hasTouch: w < 700 }); let 渡す = null, 渡す枠 = null;
    await ctx.route(/.*/, async r => {
      const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname);
      if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
      if (道 === '/_kotae') return r.fulfill({ json: { 値: 渡す ? Object.assign({ 量: { 値: 渡す, 時: 渡す.時刻ms } }, 渡す枠 ? { ひなたの枠: { 値: 渡す枠, 時: 渡す枠.時刻ms } } : {}) : {}, 答え: [], 帳: [], 行々: [], 今: 1 } });
      if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
      let f = path.join(根, 道); if (道.endsWith('/')) f = path.join(f, 'index.html'); if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
    });
    const p = await ctx.newPage(), 誤 = []; p.on('pageerror', e => 誤.push(String(e).slice(0, 300)));
    const 開く = async k => {
      渡す = Object.assign(JSON.parse(JSON.stringify(場面[k])), { 時刻ms: Date.now() }); 渡す枠 = (渡す.ヒナタ || {}).枠 || null; if (渡す枠) delete 渡す.ヒナタ.枠; // 本物と同じ: 量 には枠が付いてこない（本館の口が落とす）。枠は別の鍵で来る
      await p.evaluate(() => { for (const k of Object.keys(localStorage)) if (/チャット\/(量|ひなたの枠)$/.test(k)) localStorage.removeItem(k); }).catch(() => { }); await p.goto('https://yado.test/chat-koe/'); for (let i = 0; i < 100; i++) { await 待(200); if (await p.evaluate(() => !!(window.土台 && window.土台.様子().開いた)).catch(() => false)) break; }
      await p.evaluate(() => { const c = document.querySelector('.土台-話す'); if (c && c.hidden) document.querySelector('.土台-灯').click(); }); await 待(500);
      const 行 = p.locator('.ch-部屋の行[data-部屋="愛莉"]:visible').first(); if (await 行.count()) await 行.click();
      for (let i = 0; i < 25; i++) { await 待(200); if (await p.evaluate(([t, 要]) => { if (要 && !Object.keys(localStorage).some(x => /チャット\/ひなたの枠$/.test(x))) return false; const k = Object.keys(localStorage).find(x => /チャット\/量$/.test(x)); return !!k && localStorage.getItem(k).includes(String(t)); }, [渡す.時刻ms, !!渡す枠])) break; } await 待(200);
    };
    await 開く('ふつう');
    const 形 = () => p.evaluate(() => { const e = document.querySelector('.ch-量'), 箱 = [...e.querySelectorAll('.ch-量の枠>.ch-量の1つ')], r = e.getBoundingClientRect(); return { 古棒: (e.querySelectorAll(':scope>.ch-量の1つ i')[1] || { style: {} }).style.width, 字: e.innerText.replace(/\s+/g, ' '), 高: Math.round(r.height), 枠: 箱.map(x => ({ 字: x.innerText, 赤: x.hasAttribute('data-警告'), 棒: x.querySelector('i') ? x.querySelector('i').style.width : null })), 切れ: [...e.querySelectorAll('span')].filter(x => x.scrollWidth > x.clientWidth + 1 && getComputedStyle(x).display !== 'inline').map(x => x.textContent), 外: [...e.querySelectorAll('*')].some(x => x.getBoundingClientRect().right > r.right + 1) }; });
    let y = await 形(); 見る(名 + ': 5時間と1週間で使った割合・戻る時刻・いつの数か', /^Max（全体） 60%/.test(y.字) && /ひなた/.test(y.字) && /^5時間 1% (\d+\/\d+ )?\d+:\d\dに戻る$/.test((y.枠[0] || {}).字) && /^1週間 12% \d+\/\d+ \d+:\d\dに戻る$/.test((y.枠[1] || {}).字) && /の数）・ひなた [34]分前/.test(y.字) && !/0\.9M/.test(y.字), y);
    見る(名 + ': 棒は字と同じ・字が切れない・はみ出さない（高さ ' + y.高 + '）', y.枠[0] && y.枠[0].棒 === '1%' && !y.枠[0].赤 && !y.切れ.length && !y.外, y);
    if (写し) { await p.screenshot({ path: path.join(写し, 名 + '_ふつう.png') }); const e = await p.$('.ch-量'); await e.screenshot({ path: path.join(写し, 名 + '_帯.png') }); }
    for (const [k, 決] of [['少ない', z => /^5時間 99% /.test(z.枠[0].字) && z.枠[0].赤 && !z.枠[1].赤], ['空', z => /^5時間 100% /.test(z.枠[0].字) && z.枠[0].赤 && z.枠[0].棒 === '100%' && z.枠[1].字 === '1週間 45%'], ['過ぎた', z => /^5時間 (\d+\/\d+ )?\d+:\d\dに戻った$/.test(z.枠[0].字) && z.枠[0].棒 === null && !/\d%/.test(z.枠[0].字) && /・ひなた 7時間前/.test(z.字)], ['読めない', z => /・ひなた [34]分前 ひなた 枠が読めない/.test(z.字) && !z.枠.length && !/ひなた.*%/.test(z.字)], ['一つだけ', z => /ひなた 1%/.test(z.字) && z.古棒 === '1%' && !/残り/.test(z.字)], ['使い始め', z => z.枠[0].字 === '5時間 0%' && z.枠[0].棒 === '0%' && /^1週間 1% /.test(z.枠[1].字)], ['前の形', z => /ひなた 7日 0\.9M/.test(z.字) && !z.枠.length && z.古棒 === '1%'], ['ひなた無し', z => !/ひなた/.test(z.字) && /Max/.test(z.字)]]) {
      await 開く(k); const z = await 形(); let ok = false; try { ok = 決(z); } catch (e) { } 見る(名 + ': ' + k, ok && !z.切れ.length && !z.外, z);
      if (写し) { const e = await p.$('.ch-量'); await e.screenshot({ path: path.join(写し, 名 + '_' + k + '.png') }); }
    }
    見る(名 + ': まちがいなし', !誤.length, 誤); await ctx.close();
  }));
  await b.close(); console.log(落ち ? '❌ 落ちた ' + 落ち + ' 件' : '✅ ぜんぶ通った'); process.exit(落ち ? 1 : 0);
})();
