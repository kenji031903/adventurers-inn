// 使った量の帯の試し（12-28）: ふだんは Max もひなたも週の％だけ。押すと、どちらも 5時間の枠・戻る時刻・いつの数か が開く。読めない時・戻る時刻を過ぎた時・まだ届いていない時・前の形の時も見る。外へは何も出ない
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
  Maxも過ぎた: 量({ 枠: { 時刻ms: 今 - 7 * 時間, 五時間: { 残: 2, 戻ms: 今 - 2 * 時間 }, 週: { 残: 87, 戻ms: 今 + 60 * 時間 } } }),
  読めない: 量({ 枠: { 時刻ms: 今 - 3 * 分, 読めない: true } }),
  前の形: 量({}), 一つだけ: 量({ 文: '残り99%' }), 使い始め: 量({ 枠: { 時刻ms: 今 - 3 * 分, 五時間: { 残: 100, 戻ms: 0 }, 週: { 残: 99.4, 戻ms: 今 + 60 * 時間 } } }), ひなた無し: 量(null), 五だけ空く: 量({ 枠: { 時刻ms: 今 - 3 * 分, 五時間: { 残: 60, 戻ms: 今 + 2 * 時間 }, 週: { 残: 55, 戻ms: 今 + 60 * 時間 } } })
};
const Maxの枠 = { Maxも過ぎた: { 五時間: { 残: 5, 戻ms: 今 - 1 * 時間 }, 週: { 残: 40, 戻ms: 今 + 90 * 時間 } }, ふつう: { 五時間: { 残: 76, 戻ms: 今 + 3 * 時間 }, 週: { 残: 40, 戻ms: 今 + 90 * 時間 } }, 五だけ空く: { 五時間: { 残: 5, 戻ms: 今 + 3 * 時間 }, 週: { 残: 40, 戻ms: 今 + 90 * 時間 } } };
(async () => {
  const b = await require('playwright').chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox'] });
  await Promise.all([['スマホ', 390, 800], ['小窓', 320, 560], ['パソコン', 1280, 800]].map(async ([名, w, h]) => {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block', timezoneId: 'Asia/Tokyo', hasTouch: w < 700 }); let 渡す = null, 渡す枠 = null, 渡すM = null;
    await ctx.route(/.*/, async r => {
      const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname);
      if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
      if (道 === '/_kotae') return r.fulfill({ json: { 値: 渡す ? Object.assign({ 量: { 値: 渡す, 時: 渡す.時刻ms } }, 渡す枠 ? { ひなたの枠: { 値: 渡す枠, 時: 渡す枠.時刻ms } } : {}, 渡すM ? { Maxの枠: { 値: 渡すM, 時: 渡すM.時刻ms } } : {}) : {}, 答え: [], 帳: [], 行々: [], 今: 1 } });
      if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
      let f = path.join(根, 道); if (道.endsWith('/')) f = path.join(f, 'index.html'); if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
    });
    const p = await ctx.newPage(), 誤 = []; p.on('pageerror', e => 誤.push(String(e).slice(0, 300)));
    const 開く = async k => {
      渡す = Object.assign(JSON.parse(JSON.stringify(場面[k])), { 時刻ms: Date.now() }); 渡す枠 = (渡す.ヒナタ || {}).枠 || null; 渡すM = Maxの枠[k] ? Object.assign({ 時刻ms: 渡す.時刻ms }, Maxの枠[k]) : null; if (渡す枠) delete 渡す.ヒナタ.枠; // 本物と同じ: 量 には枠が付いてこない（本館の口が落とす）。枠は別の鍵で来る
      await p.evaluate(() => { for (const k of Object.keys(localStorage)) if (/チャット\/(量|ひなたの枠|Maxの枠)$/.test(k)) localStorage.removeItem(k); }).catch(() => { }); await p.goto('https://yado.test/chat-koe/'); for (let i = 0; i < 100; i++) { await 待(200); if (await p.evaluate(() => !!(window.土台 && window.土台.様子().開いた)).catch(() => false)) break; }
      await p.evaluate(() => { const c = document.querySelector('.土台-話す'); if (c && c.hidden) document.querySelector('.土台-灯').click(); }); await 待(500);
      const 行 = p.locator('.ch-部屋の行[data-部屋="愛莉"]:visible').first(); if (await 行.count()) await 行.click();
      for (let i = 0; i < 25; i++) { await 待(200); if (await p.evaluate(([t, 要]) => { if (要 && !Object.keys(localStorage).some(x => /チャット\/ひなたの枠$/.test(x))) return false; const k = Object.keys(localStorage).find(x => /チャット\/量$/.test(x)); return !!k && localStorage.getItem(k).includes(String(t)); }, [渡す.時刻ms, !!渡す枠])) break; } await 待(200);
    };
    const 形 = () => p.evaluate(() => { const e = document.querySelector('.ch-量'), r = e.getBoundingClientRect(), 柱 = {}; for (const c of e.querySelectorAll('.ch-量の1つ')) 柱[c.dataset.だれ] = { 行: [...c.querySelectorAll('.ch-量の行')].map(x => ({ 字: x.innerText.replace(/\s+/g, ' ').trim(), 赤: x.hasAttribute('data-警告'), 棒: x.querySelector('i') ? x.querySelector('i').style.width : null })), 小: [...c.querySelectorAll('small')].map(x => x.innerText) }; return { 柱, 開: e.getAttribute('aria-expanded'), 高: Math.round(r.height), 切れ: [...e.querySelectorAll('span,small,strong')].filter(x => x.scrollWidth > x.clientWidth + 1 && getComputedStyle(x).display !== 'inline').map(x => x.textContent), 外: [...e.querySelectorAll('*')].some(x => x.getBoundingClientRect().right > r.right + 1) }; });
    const 押す = () => p.click('.ch-量'), 写す = async 付 => { if (写し) { const e = await p.$('.ch-量'); await e.screenshot({ path: path.join(写し, 名 + '_' + 付 + '.png') }); } }, 字々 = x => x.行.map(y => y.字).join('／');
    await 開く('ふつう'); let y = await 形(); if (写し) await p.screenshot({ path: path.join(写し, 名 + '_画面.png') }); await 写す('閉');
    見る(名 + ': ふだんは どちらも週の％だけ（高さ ' + y.高 + '）', y.開 === 'false' && 字々(y.柱.Max) === 'Max 週 60%' && 字々(y.柱.ひなた) === 'ひなた 週 12%' && !y.柱.Max.小.length && !y.柱.ひなた.小.length && y.柱.ひなた.行[0].棒 === '12%' && !y.切れ.length && !y.外 && y.高 <= 44, y);
    await 押す(); y = await 形(); if (写し) await p.screenshot({ path: path.join(写し, 名 + '_画面開.png') }); await 写す('開');
    見る(名 + ': 押すと どちらも5時間・戻る時刻・いつの数か が開く（高さ ' + y.高 + '）', y.開 === 'true' && 字々(y.柱.Max) === 'Max 週 60%／5時間 24%' && 字々(y.柱.ひなた) === 'ひなた 週 12%／5時間 1%' && y.柱.Max.小.length === 3 && y.柱.ひなた.小.length === 3 && y.柱.Max.小.slice(0, 2).concat(y.柱.ひなた.小.slice(0, 2)).every(x => /^(\d+\/\d+ )?\d+:\d\d に戻る$/.test(x)) && /^(いま|1分前)（.*）の数$/.test(y.柱.Max.小[2]) && /^[34]分前（.*）の数$/.test(y.柱.ひなた.小[2]) && !y.切れ.length && !y.外, y);
    await p.focus('.ch-量'); await p.keyboard.press('Enter'); y = await 形(); 見る(名 + ': もう1度で閉じる（キーでも）', y.開 === 'false' && !y.柱.Max.小.length, y);
    const 五 = z => z.柱.ひなた.行[1], 週 = z => z.柱.ひなた.行[0];
    for (const [k, 閉, 開] of [
      ['少ない', z => 五(z).字 === '5時間 99%' && 五(z).赤 && !週(z).赤, z => 五(z).赤 && z.柱.Max.小.includes('まだ届いていない') && 字々(z.柱.Max) === 'Max 週 60%／5時間 ―'],
      ['空', z => 五(z).字 === '5時間 100%' && 五(z).棒 === '100%' && 週(z).字 === 'ひなた 週 45%', z => 五(z).赤],
      ['五だけ空く', z => 字々(z.柱.Max) === 'Max 週 60%／5時間 95%' && z.柱.Max.行[1].赤 && z.柱.ひなた.行.length === 1, z => 五(z).字 === '5時間 40%' && !五(z).赤],
      ['過ぎた', z => z.柱.ひなた.行.length === 1 && 週(z).字 === 'ひなた 週 13%', z => 五(z).字 === '5時間 0%' && 五(z).棒 === '0%' && /に戻った$/.test(z.柱.ひなた.小[1]) && /^7時間前/.test(z.柱.ひなた.小[2])],
      ['Maxも過ぎた', z => z.柱.Max.行.length === 1 && z.柱.ひなた.行.length === 1, z => 字々(z.柱.Max) === 'Max 週 60%／5時間 戻った' && z.柱.Max.行[1].棒 === null && 五(z).字 === '5時間 0%' && !五(z).赤],
      ['読めない', z => 字々(z.柱.ひなた) === 'ひなた 週 ―', z => z.柱.ひなた.小.includes('枠が読めなかった') && !/%/.test(字々(z.柱.ひなた))],
      ['一つだけ', z => 字々(z.柱.ひなた) === 'ひなた 1%', z => z.柱.ひなた.小.includes('まだ届いていない')],
      ['使い始め', z => 週(z).字 === 'ひなた 週 1%', z => 五(z).字 === '5時間 0%' && 五(z).棒 === '0%'],
      ['前の形', z => 字々(z.柱.ひなた) === 'ひなた 7日 0.9M' && 週(z).棒 === '1%', z => z.柱.ひなた.小.includes('まだ届いていない')],
      ['ひなた無し', z => !z.柱.ひなた && !!z.柱.Max, z => !z.柱.ひなた]]) {
      await 開く(k); for (const [字, 決] of [['閉', 閉], ['開', 開]]) { if (字 === '開') await 押す(); const z = await 形(); let ok = false; try { ok = 決(z); } catch (e) { } 見る(名 + ': ' + k + '（' + 字 + '）', ok && !z.切れ.length && !z.外, z); await 写す(k + '_' + 字); }
    }
    見る(名 + ': まちがいなし', !誤.length, 誤); await ctx.close();
  }));
  await b.close(); console.log(落ち ? '❌ 落ちた ' + 落ち + ' 件' : '✅ ぜんぶ通った'); process.exit(落ち ? 1 : 0);
})();
