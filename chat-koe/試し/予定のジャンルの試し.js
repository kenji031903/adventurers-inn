// 予定のジャンルの試し（12-28 頼まれた事: 入れたあとの予定でも、どのジャンル＝どのカレンダーかを変えたい）
//   使い方: NODE_PATH=… CHROMIUM=<ブラウザ> node chat-koe/試し/予定のジャンルの試し.js [写す先]
// ・にせの門と作り物の字だけ。本物の宿・Google には触らない
// ・見る所: 予定を開いて札を押すだけで変わる・元に戻す・繰り返しと ほかの人のカレンダーは先に確かめる・だめなら元のまま・口が古い間は 今までどおり名前だけ・変えている間の 保存 は終わってから新しい方へ
const fs = require('fs'), path = require('path'), 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] || '';
if (!process.env.CHROMIUM) { console.log('（CHROMIUM がないので飛ばした）'); process.exit(0); }
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補 === undefined ? '' : 補).slice(0, 700))); };
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.webmanifest': 'application/json' };
process.env.TZ = 'Asia/Tokyo'; const 日の = n => { const d = new Date(Date.now() + n * 864e5); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }, 今日 = 日の(0), 待 = ms => new Promise(f => setTimeout(f, ms));
(async () => {
  const { chromium } = require('playwright'), b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox'] });
  async function 端末(w, h, 指) {
    const x = (id, 題, 時, 終, 添) => Object.assign({ 題, 時, 終, 終日: !時, 場: '', 並: 0, id, 始ms: 1 }, 添), 門 = { 呼: [], 様: 'よい', 遅れ: 150, 予: { sigoto: { [今日]: [x('a', '作り物の打ち合わせ', '10:00', '11:00'), x('k', '作り物の朝礼', '12:00', '13:00', { くり: true })] }, kojin: { [今日]: [x('h', '作り物の招かれた会', '15:00', '16:00')] }, hoka: {} } };
    const 月 = () => ({ 済: true, 予定: JSON.parse(JSON.stringify(門.予)) }), 移す = (元, 先, id) => Object.keys(門.予[元]).forEach(k => { 門.予[元][k] = 門.予[元][k].filter(z => z.id !== id || !(門.予[先][k] = 門.予[先][k] || []).push(z)); });
    const ctx = await b.newContext(Object.assign({ viewport: { width: w, height: h }, serviceWorkers: 'block', timezoneId: 'Asia/Tokyo' }, 指 ? { hasTouch: true, isMobile: true, deviceScaleFactor: 2 } : {}));
    await ctx.route(/.*/, async r => {
      const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname);
      if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
      if (道 === '/_kotae') return r.fulfill({ json: { 値: {}, 答え: [], 帳: [], 行々: [], 今: Date.now() } });
      if (道 === '/_saki') {
        const す = u.searchParams.get('塊') + '/' + u.searchParams.get('する'), d = JSON.parse(r.request().postData() || 'null') || {}; 門.呼.push([す, d]);
        if (す === 'カレンダー/始め') return r.fulfill({ json: { 済: true, 暦: [{ id: 'sigoto', 名: '仕事', 色: '#d9442b', 主: true }, { id: 'kojin', 名: '自分の用事', 色: '#3f9b5f' }, { id: 'hoka', 名: '家族の予定', 色: '#3a7bd5' }, { id: 'iwai' + '@' + 'group.v.calendar.google.com', 名: '祝日', 色: '#888888' }], 月の予定: 月() } });
        if (す === 'カレンダー/月の予定') return r.fulfill({ json: 月() });
        if (す === 'カレンダー/やることの一覧') return r.fulfill({ json: { 済: true, やること: [] } });
        await 待(門.遅れ);
        if (す.startsWith('暦/') && 門.様 === '道') return r.fulfill({ json: { 道がない: true, 無: true, わけ: 'この口にはまだない道' } });
        if (す === '暦/移し先') return r.fulfill({ json: { 済: true, 先: [{ id: 'sigoto', 人: false }, { id: 'kojin', 人: false }, { id: 'hoka', 人: true }], 予定: { 移せる: d.id !== 'h', わけ: d.id === 'h' ? 'ほかの人が作った予定なので、移せない' : '', くり: d.id === 'k', 客: 0 } } });
        if (す === '暦/移す') { if (門.様 === 'だめ') return r.fulfill({ json: { 無: true, わけ: '試しのだめ' } }); if (!門.遅い) 移す(d.暦, d.先, d.id); else setTimeout(() => 移す(d.暦, d.先, d.id), 2500); return r.fulfill({ json: { 済: true, 暦: d.先, id: d.id } }); }
        if (す === 'カレンダー/予定を直す') { const z = [].concat(...Object.values(門.予[d.暦] || {})).find(z => z.id === d.id); if (!z) return r.fulfill({ json: { 無: true, わけ: '予定が見つからない' } }); if (d.題) z.題 = d.題; return r.fulfill({ json: { 済: true } }); }
        return r.fulfill({ status: 502, json: { わけ: '試し' } });
      }
      if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
      let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html'; if (!f.startsWith(根) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' });
      if (f.endsWith('仕事道具.js')) return r.fulfill({ body: fs.readFileSync(f, 'utf8').replace('}, function (道具) {', '}, function (道具) { window.__画 = 道具.画面;'), contentType: 型['.js'] });
      return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
    });
    await ctx.addInitScript(o => { for (const k in o) if (localStorage.getItem(k) == null) localStorage.setItem(k, JSON.stringify(o[k])); }, { 'チャットと声/鍵': 'tameshi-no-kagi-dake-0000', 'チャットと声/鍵の出どころ': '宿の門' });
    const p = await ctx.newPage(); p.setDefaultTimeout(9000); p.誤 = []; p.on('pageerror', e => p.誤.push(String(e).slice(0, 300)));
    await p.goto('https://yado.test/chat-koe/'); await p.waitForFunction(() => document.documentElement.getAttribute('data-土台') === '開いた' && window.__画, null, { timeout: 40000 }); await p.waitForTimeout(600);
    await p.evaluate(() => __画.ページを見せる('仕事道具')); await p.waitForSelector('.sd-暦の予定'); await p.waitForTimeout(900);
    return { p, 門 };
  }
  const 写す = async (p, n) => { if (先) await p.screenshot({ path: path.join(先, n + '.png') }); };
  const 開く = async (p, 題) => { const e = p.locator('.sd-暦の予定:visible', { hasText: 題 }).first(); await e.scrollIntoViewIfNeeded(); await e.focus(); await p.keyboard.press('Enter'); await p.waitForSelector('.sd-暦の紙:visible'); await p.waitForTimeout(600); };
  const 札 = p => p.evaluate(() => [...document.querySelectorAll('.sd-暦の紙 .sd-暦の先ボ')].map(b => b.textContent + (b.getAttribute('aria-pressed') === 'true' ? '●' : ''))), 紙の字 = p => p.evaluate(() => document.querySelector('.sd-暦の紙').innerText), 押 = (p, 字) => p.locator('.sd-暦の紙 button', { hasText: 字 }).first().click();
  const 色 = (p, 題) => p.evaluate(t => { const e = [...document.querySelectorAll('.sd-暦の予定')].find(e => e.offsetParent && e.innerText.includes(t)); return e && e.style.getPropertyValue('--色'); }, 題), 移の = 門 => 門.呼.filter(x => x[0] === '暦/移す').map(x => x[1]);
  for (const [w, h, 指, 名] of [[360, 740, true, 'スマホ'], [1280, 800, false, 'パソコン']]) {
    const { p, 門 } = await 端末(w, h, 指), 見 = (n, ok, 補) => 見る(名 + ': ' + n, ok, 補);
    await 開く(p, '打ち合わせ'); let L = await 札(p); 見('開くと 今のジャンルに印の付いた札が出る・祝日は出ない', L.join() === '仕事●,自分の用事,家族の予定', L); await 写す(p, '1_開いた_' + 名);
    const 形 = await p.evaluate(() => { const 面 = document.querySelector('.sd-暦の紙').getBoundingClientRect(); return { 札: [...document.querySelectorAll('.sd-暦の紙 .sd-暦の先ボ')].map(e => { const q = e.getBoundingClientRect(); return [q.left - 面.left, 面.right - q.right, q.height, q.bottom - innerHeight]; }), 巻: document.documentElement.scrollWidth - innerWidth }; });
    見('はみ出さない・指で押せる高さ・開いてすぐ見える所にある', 形.巻 <= 0 && 形.札.every(a => a[0] >= 0 && a[1] >= 0 && a[2] >= (指 ? 40 : 30) && a[3] < 0), 形);
    門.遅い = true; await 押(p, '自分の用事'); await p.waitForTimeout(60); 見('1回押すと すぐ変わる（返事を待たない）', (await 札(p)).join() === '仕事,自分の用事●,家族の予定' && await 色(p, '打ち合わせ') === '#3f9b5f', [await 札(p), await 色(p, '打ち合わせ')]);
    await p.waitForTimeout(1200); 見('読み直しが古い中身でも 戻って見えない・二重にもならない', await 色(p, '打ち合わせ') === '#3f9b5f' && await p.evaluate(() => [...document.querySelectorAll('.sd-暦の予定')].filter(e => e.innerText.includes('打ち合わせ')).length) === 1, await 色(p, '打ち合わせ')); 門.遅い = false; await p.waitForTimeout(2000);
    見('送ったのは 予定1つを移す頼み1回だけ', JSON.stringify(移の(門)) === JSON.stringify([{ 暦: 'sigoto', id: 'a', 先: 'kojin', 全部: false, 人も: false }]), 移の(門)); 見('変えたと言う・元に戻す が出る', /「自分の用事」に変えたよ/.test(await 紙の字(p)) && /元に戻す/.test(await 紙の字(p)), await 紙の字(p)); await 写す(p, '2_変えた_' + 名);
    await 押(p, '元に戻す'); await p.waitForTimeout(900); 見('元に戻す で戻る', (await 札(p))[0] === '仕事●' && await 色(p, '打ち合わせ') === '#d9442b' && 門.予.sigoto[今日].some(z => z.id === 'a'), await 札(p));
    // 変えている間に 題を直して保存
    門.遅れ = 700; await 押(p, '自分の用事'); await p.waitForTimeout(80); await p.locator('.sd-暦の紙 .sd-暦の欄の口').first().fill('作り物の打ち合わせ改'); await 押(p, '保存'); await p.waitForTimeout(2600); 門.遅れ = 150;
    const 直 = 門.呼.filter(x => x[0] === 'カレンダー/予定を直す').map(x => x[1]); 見('変えている間の 保存 は、終わってから 新しいジャンルの方へ', 直.length === 1 && 直[0].暦 === 'kojin' && 直[0].題 === '作り物の打ち合わせ改' && await 色(p, '打ち合わせ改') === '#3f9b5f', [直, await 色(p, '打ち合わせ改')]);
    // だめだった時
    門.様 = 'だめ'; await 開く(p, '打ち合わせ改'); await 押(p, '仕事'); await p.waitForTimeout(900); 見('だめなら元のまま・わけが出る', (await 札(p))[1] === '自分の用事●' && await 色(p, '打ち合わせ改') === '#3f9b5f' && /試しのだめ/.test(await 紙の字(p)), [await 札(p), await 紙の字(p)]); 門.様 = 'よい';
    // ほかの人のカレンダー
    const n = 移の(門).length; await 押(p, '家族の予定'); await p.waitForTimeout(200); 見('ほかの人のカレンダーは 押してもすぐ移さず 1回確かめる', 移の(門).length === n && /ほかの人のカレンダー/.test(await 紙の字(p)) && /やめる/.test(await 紙の字(p)), await 紙の字(p)); await 写す(p, '3_ほかの人_' + 名);
    await 押(p, 'やめる'); await p.waitForTimeout(100); 見('やめる で元のまま', 移の(門).length === n && !/ほかの人のカレンダー/.test(await 紙の字(p))); await 押(p, '家族の予定'); await 押(p, '」に移す'); await p.waitForTimeout(900); 見('確かめたら移る（人も の印つき）', 移の(門).slice(-1)[0].人も === true && (await 札(p))[2] === '家族の予定●', 移の(門).slice(-1));
    // 繰り返し
    await 開く(p, '朝礼'); await 押(p, '自分の用事'); await p.waitForTimeout(150); const m = 移の(門).length; 見('繰り返しは 全部まとめて移ると先に言う', /全部まとめて/.test(await 紙の字(p)), await 紙の字(p)); await 押(p, '」に移す'); await p.waitForTimeout(900); 見('繰り返しは 全部の印つきで送る', 移の(門).length === m + 1 && 移の(門).slice(-1)[0].全部 === true && await 色(p, '朝礼') === '#3f9b5f', 移の(門).slice(-1));
    await 開く(p, '招かれた会'); 見('人が作った予定は 札を出さず わけを言う', !(await 札(p)).length && /自分の用事/.test(await 紙の字(p)) && /変えられない/.test(await 紙の字(p)), await 紙の字(p));
    見('終わりまで まちがいなし', !p.誤.length, p.誤); await p.context().close();
  }
  { const { p, 門 } = await 端末(390, 844, true); 門.様 = '道'; await 開く(p, '打ち合わせ'); 見る('口が古い間は 今までどおり名前だけ（押せない札を見せない）', !(await 札(p)).length && /仕事/.test(await 紙の字(p)) && !/変えられない/.test(await 紙の字(p)), await 紙の字(p)); await 開く(p, '朝礼'); 見る('口が古いと分かったら 続けて聞かない', 門.呼.filter(x => x[0] === '暦/移し先').length === 1, 門.呼.map(x => x[0])); }
  await b.close(); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.log('❌ 止まった', e.stack); process.exit(1); });
