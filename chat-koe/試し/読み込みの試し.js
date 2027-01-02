// 読み込みの速さ（12-24 けんじ「書庫とかいろいろ、読み込みをとにかく極力早く」）の試し。使い方: NODE_PATH=… CHROMIUM=<ブラウザ> node chat-koe/試し/読み込みの試し.js
// ・にせの門だけ（返事は1.2秒おくれる）。見るのは ①前に一度読んだ物は 手前の写しが消えていても すぐ出る ②門へ行く回数が増えていない（同じ物を2度聞かない）
const fs = require('fs'), path = require('path'), 根 = path.resolve(__dirname, '..', '..');
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? (typeof 補 === 'number' ? ' ' + 補 + 'ms' : '') : ' ← ' + JSON.stringify(補 === undefined ? '' : 補).slice(0, 500))); };
if (!process.env.CHROMIUM) { console.log('（CHROMIUM がないので飛ばした）'); process.exit(0); }
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.webmanifest': 'application/json' };
const 待つ = ms => new Promise(f => setTimeout(f, ms)), 日 = n => new Date(Date.now() + 9 * 36e5 - n * 864e5).toISOString().slice(0, 10);
(async () => {
  const { chromium } = require('playwright'), b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 390, height: 800 }, serviceWorkers: 'block', hasTouch: true }), 呼 = [], 全 = []; let 遅 = 1200;
  const 日々 = {}; for (let i = 0; i < 6; i++) 日々[日(i)] = { 題: '作り物' + i, 更新: 1000 + i, 初め: '作り物', 写真: [] };
  const 答え = (す, d) => {
    const k = [d.根].concat(d.道 || []).join('/');
    if (す === '知識の書庫/木の中') return { 中: k === 'v:資料室' ? [{ 名: '旅の棚', 種: '棚', 更新: '2026-12-20 10:00' }] : k === 'v:資料室/旅の棚' ? ['あ', 'い', 'う'].map(n => ({ 名: n + '.md', 種: '本', 更新: '2026-12-20 10:00' })) : [] };
    if (す === '知識の書庫/木を読む') return d.版 === 'v1' ? { 同じ: true, 版: 'v1' } : { 文: '# ' + k + '\n\nここは作り物の本文です。', 版: 'v1' };
    if (す === '絵日記/目録') return { 目録: { 日: 日々 }, at: '2026-12-24 07:00:00', 升: {} };
    if (す === '絵日記/1日') return { 文: 'ここは作り物の日記 ' + d.日 + ' 更新' + 日々[d.日].更新, 更新: 日々[d.日].更新 };
    const 月 = d.月 || 日(0).slice(0, 7), 予 = { 済: true, 頭: '', 予定: { 'main@x': { [月 + '-01']: [{ id: 'x' + 月, 題: '作り物の予定 ' + 月, 始め: '10:00', 終わり: '11:00' }] } } };
    if (す === 'カレンダー/始め') return { 済: true, 暦: [{ id: 'main@x', 名: '作り物', 主: true }], 月の予定: 予 };
    if (す === 'カレンダー/月の予定') return 予;
    if (す === 'カレンダー/やることの一覧') return { やること: [] };
    return null;
  };
  await ctx.route(/.*/, async r => {
    const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname);
    if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
    if (道 === '/_saki') { const す = u.searchParams.get('塊') + '/' + u.searchParams.get('する'), d = JSON.parse(r.request().postData() || 'null') || {}; 全.push([す, d.月 || '']); 呼.push([す, (d.道 || []).join('/') || d.日 || d.月 || '', Date.now()]); const v = 答え(す, d); await 待つ(遅); return (v ? r.fulfill({ json: v }) : r.fulfill({ status: 502, json: { わけ: '試し' } })).catch(() => { }); }
    if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
    let f = path.join(根, 道); if (道.endsWith('/')) f += 'index.html'; if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
  });
  const p = await ctx.newPage(); p.setDefaultTimeout(9000); const 誤 = []; p.on('pageerror', e => 誤.push(String(e).slice(0, 300)));
  const 数 = (す, 物) => 呼.filter(x => x[0] === す && (物 === undefined || x[1] === 物)).length;
  const 開く = async 窓 => { await p.goto('about:blank'); await p.goto('https://yado.test/chat-koe/#窓=' + encodeURIComponent(窓)); await p.waitForTimeout(2200); };
  const 手前を消す = 頭 => p.evaluate(頭 => Object.keys(localStorage).filter(k => k.includes(頭)).forEach(k => localStorage.removeItem(k)), 頭);
  const 出るまで = async (押, 字) => { const t = Date.now(); await 押(); await p.waitForFunction(字 => [...document.querySelectorAll('.sk-本, .nk-本文')].some(e => e.offsetParent && e.textContent.includes(字)), 字, { timeout: 8000, polling: 30 }); return Date.now() - t; };
  const S = '[data-ページ="知識の書庫"] ', N = '[data-ページ="絵日記"] ';

  await 開く('知識の書庫'); await p.waitForTimeout(遅 + 900);
  const 札 = p.locator(S + '.部-タイル', { hasText: '旅の棚' }).first(), 前 = 数('知識の書庫/木の中', '旅の棚');
  await 札.dispatchEvent('pointerdown'); await p.waitForTimeout(150); 見る('棚に指が触れた時に、もう聞きはじめている', 数('知識の書庫/木の中', '旅の棚') === 前 + 1, 呼);
  await 札.click(); await p.waitForSelector(S + '[data-名="あ.md"]'); 見る('押しても同じ棚を2回聞かない', 数('知識の書庫/木の中', '旅の棚') === 前 + 1, 呼);
  await p.waitForTimeout(遅 * 2 + 600); 見る('棚の本は裏で1回ずつ読んである', ['あ', 'い', 'う'].every(n => 数('知識の書庫/木を読む', '旅の棚/' + n + '.md') === 1), 呼.map(x => x[1]));
  let ms = await 出るまで(() => p.locator(S + '[data-名="い.md"]').click(), 'ここは作り物の本文'); 見る('先に読んだ本は すぐ開く', ms < 700, ms);

  await 手前を消す('本/'); await 手前を消す('本の札'); 呼.length = 0; await 開く('知識の書庫'); await p.waitForTimeout(500);
  await p.evaluate(S => { const t = [...document.querySelectorAll(S + '.部-タイル')].find(e => /旅の棚/.test(e.textContent)); if (t) t.click(); }, S); await p.waitForSelector(S + '[data-名="う.md"]'); await p.waitForTimeout(400);
  見る('奥の棚にある本は、棚を開いても先読みで聞かない', 数('知識の書庫/木を読む') === 0, 呼);
  ms = await 出るまで(() => p.locator(S + '[data-名="う.md"]').click(), 'ここは作り物の本文'); 見る('手前の写しが消えていても、前に読んだ本は すぐ開く（門の返事を待たない）', ms < 700, ms);
  await p.waitForTimeout(300); 見る('開いた本は裏で1回だけ聞き直す（変わっていれば入れかわる）', 数('知識の書庫/木を読む', '旅の棚/う.md') === 1, 呼);

  await 開く('絵日記'); await p.waitForTimeout(遅 * 4); const 古 = 日(5), 日を押す = () => p.evaluate(([N, d]) => { const 探 = s => document.querySelector(N + s), 月 = d.slice(0, 7); /* 月の初めは 5日前が 前の月（年の初めは 前の年）にある */ if (!探('[data-日="' + d + '"]')) { if (!探('[data-月="' + 月 + '"]')) [...document.querySelectorAll(N + 'button')].find(e => /前の年/.test(e.title + (e.getAttribute('aria-label') || ''))).click(); 探('[data-月="' + 月 + '"]').click(); } 探('[data-日="' + d + '"]').click(); }, [N, 古]);
  await p.waitForTimeout(300);
  ms = await 出るまで(日を押す, '作り物の日記 ' + 古); 見る('はじめての日は、1回だけ聞く', 数('絵日記/1日', 古) === 1, [ms, 呼]);
  await 手前を消す('日/'); await 手前を消す('日の札'); 呼.length = 0; await 開く('絵日記'); await p.waitForTimeout(遅 + 900);
  ms = await 出るまで(日を押す, '作り物の日記 ' + 古); 見る('手前の写しが消えていても、前に読んだ日は すぐ開く', ms < 700, ms); await p.waitForTimeout(300); 見る('目録の更新が同じ日は、門に聞かない', 数('絵日記/1日', 古) === 0, 呼);
  日々[古].更新 = 2000; await 手前を消す('日/'); await 手前を消す('日の札'); 呼.length = 0; await 開く('絵日記'); await p.waitForTimeout(遅 + 900);
  await 出るまで(日を押す, '更新2000'); 見る('ほかの端末で直した日は、新しい字を聞く', 数('絵日記/1日', 古) === 1, 呼);

  呼.length = 0; await 開く('仕事道具'); await p.waitForTimeout(遅 * 3 + 2500);
  const 月 = n => { const t = 日(0); return new Date(Date.UTC(+t.slice(0, 4), +t.slice(5, 7) - 1 + n, 1)).toISOString().slice(0, 7); };
  const 月数 = m => 全.filter(x => /^カレンダー\/(?:始め|月の予定)$/.test(x[0]) && x[1] === m).length; 見る('カレンダーは、となりの月を1回ずつ先に読む', 月数(月(1)) === 1 && 月数(月(-1)) === 1, 全.filter(x => /カレンダー/.test(x[0]))); // 月末は 開く前の先読みで もう読んでいることがあるので、はじめから数える
  見る('画面のまちがい（pageerror）が出ない', !誤.length, 誤);
  await b.close(); console.log(落ち ? '落ち ' + 落ち : '読み込みの試し 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.log('❌ 止まった', String(e && e.stack || e).slice(0, 900)); process.exit(1); });
