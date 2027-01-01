// カレンダーの下の帯の試し（12-25 けんじ「カレンダーの上のやつ全部下に。スマホだと下の方が触りやすい」「📝 と ＋ は、表示・非表示のボタンと同じ列に」）。
// 使い方: NODE_PATH=… CHROMIUM=<ブラウザ> node chat-koe/試し/カレンダーの下の帯の試し.js [写す先]
// ・にせの門だけ（https://yado.test）。予定もカレンダーの名前も作り物。本物の宿・鍵・Google カレンダーには触らない
// ・宿はふつうに開いて（ランタンの取っ手が出ている形）カレンダーの窓を開く。窓は はじめの形（最大）と □ で小さくした形 の両方。一つ窓（#窓=仕事道具）も1つ
// ・見る所: 指で使う狭い画面では 頭の帯が盤の下（1段目 = 📝 ＋ と見るカレンダーの札、2段目 = ‹ 年月 › 今日 日/3日/週/月 が1列）・盤が上へ広がる・
//   小さな暦は上へ開いて画面の外へ出ない・予定の紙・キーボードの分だけ低い画面・ランタンの取っ手・やることの帯・パソコンも同じ形（12-26。細い窓は面の幅で）
const fs = require('fs'), path = require('path'), 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : '';
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補 === undefined ? '' : 補).slice(0, 600))); };
if (!process.env.CHROMIUM) { console.log('（CHROMIUM がないので飛ばした）'); process.exit(0); }
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.webmanifest': 'application/json' };
const 二 = n => ('0' + n).slice(-2), 日の字 = d => d.getFullYear() + '-' + 二(d.getMonth() + 1) + '-' + 二(d.getDate());
const 今日 = new Date(), ずらす = n => { const d = new Date(今日.getFullYear(), 今日.getMonth(), 今日.getDate() + n); return 日の字(d); };
const 暦 = [{ id: 'a@x', 名: '作り物の祝日', 色: '#3a9d5d' }, { id: 'b@x', 名: '1.作り物の用事', 色: '#d9442b', 主: true }, { id: 'c@x', 名: '2.作り物の当番', 色: '#e8842c' }, { id: 'd@x', 名: '3.作り物の習い事', 色: '#e2c33c' }, { id: 'e@x', 名: '4.作り物の家の事', 色: '#3a7bd5' }];
const 予 = [[0, 'a@x', '', '', '作り物の記念日', 1], [0, 'b@x', '10:00', '11:00', '作り物の打ち合わせ'], [0, 'c@x', '13:00', '17:30', '作り物の当番'], [1, 'b@x', '09:30', '10:30', '作り物の買い出し'], [1, 'd@x', '14:30', '16:00', '作り物の教室'], [1, 'e@x', '18:00', '20:00', '作り物の晩ごはん'], [2, 'e@x', '', '', '作り物の休み', 1], [3, 'b@x', '14:00', '15:30', '作り物の集まり'], [-1, 'c@x', '08:00', '09:00', '作り物の朝の用']];
function 月の箱(m) {
  const 一 = new Date(+m.slice(0, 4), +m.slice(5, 7) - 1, 1), 頭 = new Date(一.getFullYear(), 一.getMonth(), 1 - 一.getDay()), 出 = {}; 暦.forEach(c => { 出[c.id] = {}; });
  予.forEach((x, i) => { const k = ずらす(x[0]); if (k < 日の字(頭)) return; (出[x[1]][k] = 出[x[1]][k] || []).push({ 題: x[4], 時: x[2], 終: x[3], 終日: !!x[5], 場: '', 並: i, id: 'y' + i, 始ms: 1 }); });
  return { 済: true, 頭: 日の字(頭), 予定: 出 };
}
(async () => {
  const { chromium } = require('playwright'), b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox'] });
  async function 端末(w, h, 指, 開き方) {
    const ctx = await b.newContext(Object.assign({ viewport: { width: w, height: h }, serviceWorkers: 'block' }, 指 ? { hasTouch: true, isMobile: true, deviceScaleFactor: 2 } : {})), 入れた = [];
    await ctx.route(/.*/, async r => {
      const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname);
      if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
      if (道 === '/_saki') {
        const す = u.searchParams.get('塊') + '/' + u.searchParams.get('する'), d = JSON.parse(r.request().postData() || 'null') || {}, 月 = d.月 || 日の字(今日).slice(0, 7);
        if (す === 'カレンダー/始め') return r.fulfill({ json: { 済: true, 暦, 月の予定: 月の箱(月) } });
        if (す === 'カレンダー/月の予定') return r.fulfill({ json: 月の箱(月) });
        if (す === 'カレンダー/やることの一覧') return r.fulfill({ json: { 済: true, やること: [1, 2, 3].map(i => ({ id: 't' + i, 題: '作り物のやること' + i, リスト: 'L', リスト名: '作り物' })) } });
        if (す === 'カレンダー/予定を入れる') { 入れた.push(d); return r.fulfill({ json: { 済: true } }); }
        return r.fulfill({ status: 502, json: { わけ: '試し' } });
      }
      if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
      let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html'; if (!f.startsWith(根) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' });
      if (f.endsWith('仕事道具.js')) return r.fulfill({ body: fs.readFileSync(f, 'utf8').replace('}, function (道具) {', '}, function (道具) { window.__画 = 道具.画面;'), contentType: 型['.js'] }); // 試しから窓を開く口だけ足す
      return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
    });
    await ctx.addInitScript(o => { for (const k in o) if (localStorage.getItem(k) == null) localStorage.setItem(k, JSON.stringify(o[k])); }, { 'チャットと声/鍵': 'tameshi-no-kagi-dake-0000', 'チャットと声/鍵の出どころ': '宿の門' });
    const p = await ctx.newPage(); p.setDefaultTimeout(9000); const 誤 = []; p.on('pageerror', e => 誤.push(String(e).slice(0, 300)));
    if (開き方 === '一つ窓') await p.goto('https://yado.test/chat-koe/#窓=' + encodeURIComponent('仕事道具'));
    else { await p.goto('https://yado.test/chat-koe/'); await p.waitForFunction(() => document.documentElement.getAttribute('data-土台') === '開いた' && window.__画, null, { timeout: 40000 }); await p.waitForTimeout(600); await p.evaluate(() => __画.ページを見せる('仕事道具')); }
    await p.waitForSelector('.sd-暦の切りの札', { timeout: 30000 }); await p.waitForTimeout(700);
    if (開き方 === '小さく') await p.evaluate(() => document.querySelector('[data-ページ="仕事道具"] .wk-ボ[aria-label="最大化"]').click());
    await p.waitForTimeout(3200); // ランタンのよけ（窓が開いて 0.6秒と 2.8秒）が済むまで
    return { ctx, p, 誤, 入れた };
  }
  // 画面の形を1回で測る
  const 形 = p => p.evaluate(() => {
    const q = s => document.querySelector('[data-ページ="仕事道具"] ' + s), r = e => { if (!e || e.hidden || !e.getClientRects().length) return null; const b = e.getBoundingClientRect(); return { 左: Math.round(b.left), 右: Math.round(b.right), 上: Math.round(b.top), 下: Math.round(b.bottom), 高: Math.round(b.height), 幅: Math.round(b.width) }; };
    const 面 = q('.sd-暦'), 頭 = q('.sd-暦の頭'), 下一 = q('.sd-暦の下一'), 切り = q('.sd-暦の切り'), 道具 = q('.sd-暦の道具'), 灯 = document.querySelector('.土台-灯');
    const 押す物 = [...面.querySelectorAll('.sd-暦の頭 button, .sd-暦の道具 button')].map(e => Object.assign(r(e) || {}, { 字: e.textContent }));
    const 灯の形 = r(灯), 重なる = 灯の形 ? 押す物.filter(o => o.右 > 灯の形.左 + 2 && o.左 < 灯の形.右 && o.下 > 灯の形.上 + 2 && o.上 < 灯の形.下 - 2).map(o => o.字) : [];
    return { 下: 面.hasAttribute('data-下'), 面: r(面), 頭: r(頭), 下一: r(下一), 切り: r(切り), 道具: r(道具), 盤: r(q('.sd-暦の盤')), や: r(q('.sd-やの頭')), 様: r(q('.sd-暦の様')), 選び: r(q('.sd-暦の選び')), 紙: r(q('.sd-暦の紙')),
      道具の親: 道具.parentNode === 下一 ? '下一' : 道具.parentNode === 頭 ? '頭' : '?', 押す物, 頭の列: [...頭.children].map(e => r(e)).filter(Boolean), 頭のはみ出し: 頭.scrollWidth - 頭.clientWidth, 切りの流れ: 切り.scrollWidth - 切り.clientWidth, 見出し: q('.sd-暦の見出し').textContent, 年が見える: !!q('.sd-暦の見出しの年').getClientRects().length,
      帯: parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--確認')) || 0, /* 確認モードの帯が付くと 窓はその分だけ低い（12-28） */ 灯: 灯の形, 重なる, 画面: { 幅: innerWidth, 高: innerHeight }, 型: (q('.sd-暦の型ボ[aria-pressed=true]') || {}).textContent, 横の巻き: document.documentElement.scrollWidth - innerWidth };
  });
  const 写す = async (p, n) => { if (先) await p.screenshot({ path: path.join(先, n + '.png') }); };
  const Q = '[data-ページ="仕事道具"] ';

  for (const [名, w, h, 開き方] of [['スマホ360', 360, 740, '小さく'], ['スマホ412', 412, 857, '小さく'], ['スマホ412の窓', 412, 857, ''], ['小さい320', 320, 600, '一つ窓']]) {
    const t = await 端末(w, h, true, 開き方), p = t.p, N = 名 + ' '; let k = await 形(p);
    見る(N + '下の形になる', k.下 && k.道具の親 === '下一', [k.下, k.道具の親]);
    見る(N + '盤がいちばん上（上に帯が残っていない）', k.盤 && k.盤.上 - k.面.上 <= (k.様 ? k.様.高 + 6 : 2), [k.盤, k.面, k.様]);
    見る(N + '盤 → 1段目（📝 ＋・札）→ 2段目（年月・今日・日/3日/週/月）→ やること の順', k.盤.下 <= k.下一.上 + 1 && k.下一.下 <= k.頭.上 + 1 && k.頭.下 <= k.や.上 + 1, [k.盤, k.下一, k.頭, k.や]);
    見る(N + '📝 ＋ と 見るカレンダーの札が同じ列', k.切り && Math.abs((k.道具.上 + k.道具.下) / 2 - (k.切り.上 + k.切り.下) / 2) <= 3 && k.道具.右 <= k.切り.左 + 1, [k.道具, k.切り]);
    見る(N + '札は横に流れる（5個）・📝 ＋ は動かない', k.切りの流れ > 20, k.切りの流れ);
    await p.evaluate(Q => { const e = document.querySelector(Q + '.sd-暦の切り'); e.scrollLeft = e.scrollWidth; }, Q); await p.waitForTimeout(150); const k2 = await 形(p);
    見る(N + '　流しても 📝 ＋ はそのまま', k2.道具.左 === k.道具.左 && k2.道具.上 === k.道具.上, [k.道具, k2.道具]);
    const 最後 = await p.evaluate(Q => { const a = [...document.querySelectorAll(Q + '.sd-暦の切りの札')].pop().getBoundingClientRect(); return { 札の右: Math.round(a.right), 画面: innerWidth }; }, Q);
    見る(N + '　最後の札は 取っ手（幅32px）の左まで出せる', 最後.札の右 <= 最後.画面 - 32, 最後);
    await p.evaluate(Q => { document.querySelector(Q + '.sd-暦の切り').scrollLeft = 0; }, Q); await p.waitForTimeout(100);
    const 一列 = o => { const 中 = o.頭の列.map(x => (x.上 + x.下) / 2); return Math.max(...中) - Math.min(...中) <= 4 && o.頭のはみ出し <= 0 && o.頭の列.every(x => x.左 >= o.面.左 - 1 && x.右 <= o.面.右 + 1) && o.頭の列.every((x, i) => !i || x.左 >= o.頭の列[i - 1].右 - 1); };
    見る(N + '2段目は1列（折り返さない・はみ出さない・重ならない）', 一列(k), [k.頭の列, k.頭のはみ出し, k.面]);
    見る(N + '押す物は高さ34px以上', k.押す物.every(o => o.高 >= 34), k.押す物.map(o => [o.字, o.高]));
    見る(N + '年月の字（' + (w < 360 ? '月だけ' : '年も') + '）', /^\d{4}年\d{1,2}月$/.test(k.見出し) && k.年が見える === (w >= 360), [k.見出し, k.年が見える]);
    見る(N + 'やることの帯は画面の中', k.や.下 <= k.画面.高 && k.横の巻き <= 0, [k.や, k.画面, k.横の巻き]);
    見る(N + 'ランタンの取っ手が ボタンに重ならない', !k.重なる.length, [k.重なる, k.灯]);
    await 写す(p, '下の帯_' + 名 + '_' + k.型);
    // 日・3日・週・月 のどれでも同じ形
    for (const v of ['日', '3日', '週', '月']) {
      await p.locator(Q + '.sd-暦の型ボ', { hasText: new RegExp('^' + v + '$') }).tap(); await p.waitForTimeout(450); const o = await 形(p);
      見る(N + v + ': 盤が上から下の帯まで・2段目は1列', o.型 === v && o.盤.上 - o.面.上 <= (o.様 ? o.様.高 + 6 : 2) && o.下一.上 - o.盤.下 <= 8 && o.盤.高 >= Math.min(300, (h - o.帯) * 0.42) && 一列(o) && o.や.下 <= o.画面.高, [o.型, o.盤, o.下一, o.頭の列]);
      await 写す(p, '下の帯_' + 名 + '_' + v);
    }
    // ‹ › 今日
    const 月0 = (await 形(p)).見出し; await p.locator(Q + '.sd-暦の矢').nth(1).tap(); await p.waitForTimeout(450); const 月1 = (await 形(p)).見出し; await p.locator(Q + '.sd-暦の矢').nth(0).tap(); await p.waitForTimeout(450); await p.locator(Q + '.sd-暦の矢').nth(0).tap(); await p.waitForTimeout(450); const 月2 = (await 形(p)).見出し;
    見る(N + '月で › ‹ が効く', 月0 !== 月1 && 月2 !== 月0 && 月2 !== 月1, [月0, 月1, 月2]); await p.locator(Q + '.sd-暦の今日').tap(); await p.waitForTimeout(450); 見る(N + '今日 で戻る', (await 形(p)).見出し === 月0, (await 形(p)).見出し);
    // 小さな暦は上へ開く
    await p.locator(Q + '.sd-暦の見出し').tap(); await p.waitForTimeout(350); k = await 形(p);
    見る(N + '年月 ▾ の小さな暦は 上へ開いて、画面の外へ出ない', k.選び && k.選び.下 <= k.頭.上 && k.選び.上 >= k.面.上 && k.選び.右 <= k.画面.幅 && k.選び.高 >= 150, [k.選び, k.頭, k.面]); await 写す(p, '下の帯_' + 名 + '_小さな暦');
    const 終わり = await p.evaluate(Q => { const e = document.querySelector(Q + '.sd-暦の選び'); e.scrollTop = e.scrollHeight; const b = [...e.querySelectorAll('button')].pop().getBoundingClientRect(), r = e.getBoundingClientRect(); return b.bottom <= r.bottom + 1 && b.top >= r.top; }, Q); 見る(N + '　中を巻けば とじる まで届く', 終わり);
    await p.locator(Q + '.sd-暦の見出し').tap(); await p.waitForTimeout(250); 見る(N + '　もう一度押すと閉じる', !(await 形(p)).選び);
    await p.locator(Q + '.sd-暦の見出し').tap(); await p.waitForTimeout(300); await p.locator(Q + '.sd-暦の小の日:not([data-よそ])').nth(14).tap(); await p.waitForTimeout(400); k = await 形(p); 見る(N + '　日を選ぶと閉じて、その日へ', !k.選び && k.型 === '月');
    // 札で出す・隠す
    await p.evaluate(Q => { document.querySelector(Q + '.sd-暦の切り').scrollLeft = 0; }, Q); await p.locator(Q + '.sd-暦の切りの札').first().tap(); await p.waitForTimeout(350);
    見る(N + '札を押すと隠す（もう一度で出す）', await p.locator(Q + '.sd-暦の切りの札').first().getAttribute('aria-pressed') === 'false'); await p.locator(Q + '.sd-暦の切りの札').first().tap(); await p.waitForTimeout(350);
    // ＋ 予定の紙（キーボードの分だけ低くなっても とどく）
    await p.locator(Q + '.sd-暦の型ボ', { hasText: /^3日$/ }).tap(); await p.waitForTimeout(350); await p.locator(Q + '.sd-暦の今日').tap(); await p.waitForTimeout(350);
    await p.locator(Q + '.sd-暦の足す').tap(); await p.waitForTimeout(450); k = await 形(p);
    見る(N + '＋ で予定の紙が 上のはしから開く・画面の中', k.紙 && k.紙.上 - k.面.上 <= 8 && k.紙.下 <= k.画面.高 && k.紙.右 <= k.画面.幅, [k.紙, k.面, k.画面]); await 写す(p, '下の帯_' + 名 + '_予定の紙');
    await p.setViewportSize({ width: w, height: h - 290 }); await p.waitForTimeout(500); k = await 形(p);
    const 入れる = await p.evaluate(Q => { const e = [...document.querySelectorAll(Q + '.sd-暦の紙の下 button')].pop(), b = e.getBoundingClientRect(); return { 下: Math.round(b.bottom), 上: Math.round(b.top), 高: innerHeight }; }, Q);
    見る(N + '　キーボードの分（290px）低くなっても、紙と「入れる」が画面の中', k.紙 && k.紙.上 >= 0 && k.紙.下 <= k.画面.高 && 入れる.下 <= 入れる.高 && 入れる.上 >= 0, [k.紙, 入れる]); await 写す(p, '下の帯_' + 名 + '_低い画面');
    await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(350);
    await p.locator(Q + '.sd-暦の紙 .sd-暦の欄の口').first().fill('作り物の予定'); await p.evaluate(Q => [...document.querySelectorAll(Q + '.sd-暦の紙の下 button')].pop().click(), Q); await p.waitForTimeout(700);
    見る(N + '　入れると 門へ1回届いて 紙が閉じる', t.入れた.length === 1 && t.入れた[0].題 === '作り物の予定' && !(await 形(p)).紙, t.入れた);
    // 📝 ボード → 📅 で戻っても 下のまま
    await p.locator(Q + '.sd-暦のボ').tap(); await p.waitForTimeout(600); 見る(N + '📝 でホワイトボードが開く', await p.evaluate(Q => !document.querySelector(Q + '.sd-ボードの紙').closest('.yb-面').hidden && document.querySelector(Q + '.sd-暦').hidden, Q));
    if (開き方 === '一つ窓') { await 写す(p, '下の帯_' + 名 + '_ボード'); await p.locator('.sd-暦へ').tap(); } else { await p.locator('.wk-題[data-移る="カレンダー"]').filter({ visible: true }).first().click(); await p.locator('.ur-板 [data-移="カレンダー"]').click(); } await p.waitForTimeout(500); k = await 形(p); 見る(N + '題の一覧のカレンダーで戻っても 下の形のまま', k.下 && k.道具の親 === '下一' && k.盤.下 <= k.下一.上 + 1 && 一列(k), [k.下, k.道具の親]);
    // 3日で左へ払うと 次の3日へ（前の動きのまま）
    const 前の日 = await p.evaluate(Q => [...document.querySelectorAll(Q + '.sd-暦の日字')].map(e => e.textContent).join(), Q), 盤 = (await 形(p)).盤, cdp = await t.ctx.newCDPSession(p), y = 盤.上 + 盤.高 * 0.6;
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 盤.右 - 30, y }] }); for (let i = 1; i <= 8; i++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 盤.右 - 30 - i * 28, y }] }); await p.waitForTimeout(16); } await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await p.waitForTimeout(700);
    const 後の日 = await p.evaluate(Q => [...document.querySelectorAll(Q + '.sd-暦の日字')].map(e => e.textContent).join(), Q); 見る(N + '盤を左へ払うと 次へ動く（前のまま）', 前の日 !== 後の日, [前の日, 後の日]);
    k = await 形(p); 見る(N + 'おわりにも ランタンの取っ手が ボタンに重ならない', !k.重なる.length, [k.重なる, k.灯]);
    見る(N + 'まちがいなし', !t.誤.length, t.誤); await t.ctx.close();
  }
  // パソコン（マウス）も同じ形（12-26 けんじ「パソコンの宿のカレンダーとかもスマホと同じ形にしてほしい」）。細さは 画面でなく面の幅で決まる
  for (const [名, w, h, 開き方, 年, 列] of [['パソコン', 1280, 800, '', true, true], ['パソコン小さく', 1280, 800, '小さく', true, true], ['狭いパソコン', 600, 800, '', true, true], ['パソコンの細い窓', 330, 640, '一つ窓', false, true], ['パソコンのとても細い窓', 270, 560, '一つ窓', false, false]]) {
    const t = await 端末(w, h, false, 開き方), p = t.p, N = 名 + ' '; let k = await 形(p);
    const 中に = o => o.頭のはみ出し <= 0 && o.頭の列.every(x => x.左 >= o.面.左 - 1 && x.右 <= o.面.右 + 1), 一列 = o => { const 中 = o.頭の列.map(x => (x.上 + x.下) / 2); return Math.max(...中) - Math.min(...中) <= 4 && 中に(o); };
    見る(N + 'スマホと同じ形: 盤 → 1段目（📝 ＋・札）→ 2段目 → やること', k.下 && k.道具の親 === '下一' && k.盤.上 - k.面.上 <= (k.様 ? k.様.高 + 6 : 2) && k.盤.下 <= k.下一.上 + 1 && k.下一.下 <= k.頭.上 + 1 && k.頭.下 <= k.や.上 + 1 && k.や.下 <= k.画面.高, [k.下, k.道具の親, k.盤, k.下一, k.頭, k.や]);
    見る(N + '📝 ＋ と札が同じ列・2段目は' + (列 ? '1列' : '折り返してもはみ出さない') + '・年は' + (年 ? '見える' : '隠す'), Math.abs((k.道具.上 + k.道具.下) / 2 - (k.切り.上 + k.切り.下) / 2) <= 3 && (列 ? 一列(k) : 中に(k)) && k.年が見える === 年 && k.横の巻き <= 0, [k.道具, k.切り, k.頭の列, k.頭のはみ出し, k.年が見える, k.横の巻き]);
    for (const v of ['日', '週', '月', '3日']) { await p.locator(Q + '.sd-暦の型ボ', { hasText: new RegExp('^' + v + '$') }).click(); await p.waitForTimeout(400); const o = await 形(p); 見る(N + v + ': 盤が上から下の帯まで', o.型 === v && o.盤.上 - o.面.上 <= (o.様 ? o.様.高 + 6 : 2) && o.下一.上 - o.盤.下 <= 8 && o.盤.高 >= Math.min(300, h * 0.4) && (列 ? 一列(o) : 中に(o)), [o.型, o.盤, o.下一, o.頭の列]); }
    await p.locator(Q + '.sd-暦の見出し').click(); await p.waitForTimeout(300); k = await 形(p); 見る(N + '小さな暦は 上へ開いて、画面の外へ出ない', k.選び && k.選び.下 <= k.頭.上 && k.選び.上 >= k.面.上 && k.選び.右 <= k.画面.幅 && k.選び.高 >= 150 && k.選び.高 <= 622, [k.選び, k.頭, k.面]); await 写す(p, '下の帯_' + 名 + '_小さな暦');
    await p.locator(Q + '.sd-暦の見出し').click(); await p.waitForTimeout(250);
    await p.locator(Q + '.sd-暦の足す').click(); await p.waitForTimeout(400); k = await 形(p); 見る(N + '＋ で予定の紙が 上のはしから・画面の中', k.紙 && k.紙.上 - k.面.上 <= 8 && k.紙.下 <= k.画面.高 && k.紙.右 <= k.画面.幅, [k.紙, k.面]);
    await p.locator(Q + '.sd-暦の紙の閉').click(); await p.waitForTimeout(300); await p.mouse.move(5, 5); await p.waitForTimeout(1500); k = await 形(p); await 写す(p, '下の帯_' + 名);
    見る(N + 'ランタンの取っ手が ボタンに重ならない', !k.重なる.length, [k.重なる, k.灯]);
    見る(N + 'まちがいなし', !t.誤.length, t.誤); await t.ctx.close();
  }
  await b.close(); console.log(落ち ? '❌ 落ちた ' + 落ち + ' 件' : '✅ ぜんぶ通った'); process.exit(落ち ? 1 : 0);
})();
