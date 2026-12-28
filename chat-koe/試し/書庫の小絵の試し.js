// 書庫の小さな枠の絵を まとめて読む（知識の書庫 版25・宿の道 書庫の小絵）の試し（12-26 セツナ）。使い方: NODE_PATH=… CHROMIUM=<ブラウザ> node chat-koe/試し/書庫の小絵の試し.js [写す先か -] [390|1280]
// ・にせの門だけ（本物の宿・鍵・書庫には触らない）。棚も絵も全部ここで作った物
// ・見る所: 見えている枠が全部うまる／大きな絵（木の絵）は小さな枠には読まない／1回は18枚まで・上から／2回目は端末の絵で宿を呼ばない／口が古い時は前の道で全部うまる／はじめは門の索引で先に並ぶ
const fs = require('fs'), path = require('path'), 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : '', 組 = process.argv[3] || '';
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + (補 === undefined ? '' : JSON.stringify(補)).slice(0, 700))); };
if (!process.env.CHROMIUM) { console.log('（CHROMIUM がないので飛ばした）'); process.exit(0); }
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.webmanifest': 'application/json' };
const 絵 = fs.readFileSync(path.join(根, 'apple-touch-icon.png')).toString('base64'), 待つ = ms => new Promise(ok => setTimeout(ok, ms));
(async () => {
  const { chromium } = require('playwright'), b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox'] });
  const 棚 = (n, t) => ({ 名: n, 種: '棚', 更新: t || '2026-12-25 12:00' }), 物 = (n, t) => ({ 名: n, 種: '物', 更新: t });
  const 日 = i => '2026-12-' + String(26 - (i % 5)).padStart(2, '0') + ' ' + String(10 + (i % 12)).padStart(2, '0') + ':' + String(i % 60).padStart(2, '0');
  const 棚々 = {
    'w:now': [棚('イラスト'), 棚('動画'), 棚('音')], 'w:now/動画': [], 'w:now/音': [],
    'w:now/イラスト': [棚('漫画の絵'), 棚('チャットで見せた絵'), 物('セツナ_ふつう_2.webp のコピー', '2026-12-26 23:59')],
    'w:now/イラスト/漫画の絵': [棚('白黒'), 棚('カラー')],
    'w:now/イラスト/漫画の絵/白黒': [...Array(40)].map((_, i) => 物('白黒' + String(i).padStart(2, '0') + '.webp', 日(i))),
    'w:now/イラスト/漫画の絵/カラー': [...Array(30)].map((_, i) => 物('カラー' + String(i).padStart(2, '0') + '.webp', 日(i + 3))),
    'w:now/イラスト/チャットで見せた絵': [...Array(50)].map((_, i) => 物('1226-' + String(i).padStart(4, '0') + '_絵.png', 日(i + 7)))
  };
  const 索引 = [['作品箱', 'イラスト/漫画の絵/白黒', '白黒00.webp', '紙', 日(0)], ['作品箱', 'イラスト/漫画の絵/白黒', '白黒01.webp', '紙', 日(1)], ['作品箱', 'イラスト', 'セツナ_ふつう_2.webp のコピー', '紙', '2026-12-26 23:59']];
  const 全数 = 121;
  for (const [幅, 高] of [[390, 800], [1280, 800]].filter(x => !組 || 組 === String(x[0]))) {
    for (const 口 of ['新しい', '古い', '遅い棚']) {
      const N = 幅 + '・' + 口 + 'の口: ', 門 = { 絵: 0, 束: [], 棚: 0, 束全: 0, 遅さ: 120 }, ctx = await b.newContext({ viewport: { width: 幅, height: 高 }, serviceWorkers: 'block', hasTouch: 幅 < 700 });
      await ctx.route(/.*/, async r => {
        const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname), 体 = r.request().postData() || '';
        if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
        if (道 === '/_kotae') { const d = JSON.parse(体 || '{}'); if (d.索引) return r.fulfill({ json: { 本: 索引 } }); return r.fulfill({ json: { 値: null } }); }
        if (道 === '/_saki') {
          const する = u.searchParams.get('塊') + '/' + u.searchParams.get('する'), d = JSON.parse(体 || 'null') || {}, k = [d.根].concat(d.道 || []).join('/');
          if (する === '知識の書庫/木の中') { 門.棚++; if (口 === '遅い棚') await 待つ(1500); return r.fulfill({ json: { 中: 棚々[k] || [] } }); }
          if (する === '知識の書庫/木の絵') { 門.絵++; await 待つ(門.遅さ); return r.fulfill({ json: { b64: 絵, 型: 'image/png' } }); }
          if (する === '書庫の小絵/読む') {
            門.束.push((d.道々 || []).slice()); 門.束全++; if (口 === '古い') return r.fulfill({ json: { 道がない: true, まちがい: 'この口にはない道' } });
            await 待つ(250); const o = {}; (d.道々 || []).forEach(s => { o[s] = 'data:image/png;base64,' + 絵; }); return r.fulfill({ json: { 絵: o } });
          }
          return r.fulfill({ status: 502, json: { わけ: '試し' } });
        }
        if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
        let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
      });
      const p = await ctx.newPage(); p.setDefaultTimeout(6000); const 誤 = []; p.on('pageerror', e => 誤.push(String(e).slice(0, 300))); p.on('console', m => { if (/土台/.test(m.text())) 誤.push('console: ' + m.text().slice(0, 300)); });
      const 書庫へ = async () => { await p.evaluate(() => document.querySelector('.土台-左の品[data-品="知識の書庫/知識の書庫"]').click()); await p.waitForTimeout(1500); };
      const 写す = async n => { if (先) await p.screenshot({ path: path.join(先, '小絵_' + 幅 + '_' + 口 + '_' + n + '.png') }); };
      const 押す = async (s, t) => { await p.locator(s, t ? { hasText: t } : {}).filter({ visible: true }).first().click(); await p.waitForTimeout(300); };
      // 見えている枠（中の窓の中にある .sk-写真の1）の 絵の様子
      const 見えた枠 = () => p.evaluate(() => { const m = document.querySelector('.土台-ページ[data-ページ="知識の書庫"] .部-中'), w = m.getBoundingClientRect();
        return [...document.querySelectorAll('.sk-写真の1')].filter(e => { const r = e.getBoundingClientRect(); return r.bottom > w.top + 2 && r.top < w.bottom - 2 && r.height > 0; }).map(e => { const i = e.querySelector('img'); return { 名: e.getAttribute('data-名'), 絵: !!i && !i.hidden && i.complete && i.naturalWidth > 0, 印: (e.querySelector('.sk-写真の印') || {}).textContent || '' }; }); });
      const 巻く = y => p.evaluate(y => { const m = document.querySelector('.土台-ページ[data-ページ="知識の書庫"] .部-中'); m.scrollTop = y === '下' ? m.scrollHeight : y; }, y);
      await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(2600); await 書庫へ();
      await p.locator('.sk .部-札', { hasText: '作品箱' }).first().click(); await p.waitForTimeout(800);
      門.絵 = 0; 門.束 = []; const 始め棚 = 門.棚;
      await p.locator('.sk [data-形の棚] .部-タイル', { hasText: 'イラスト' }).scrollIntoViewIfNeeded(); await p.locator('.sk [data-形の棚] .部-タイル', { hasText: 'イラスト' }).first().click();
      if (口 === '遅い棚') {
        await p.waitForTimeout(500); const 先の数 = await p.evaluate(() => document.querySelectorAll('.sk-写真の1').length);
        見る(N + 'はじめて開く時は、棚をたどり終わる前に 門の索引の分が先に並ぶ', 先の数 >= 3 && 先の数 < 全数, 先の数);
        await p.waitForTimeout(11000); const 後の数 = await p.evaluate(() => document.querySelectorAll('.sk-写真の1').length);
        見る(N + 'たどり終えたら 全部の分に替わる（はじめは60枚）', 後の数 === 60, 後の数);
        await 写す('1'); 見る(N + 'まちがいなし', !誤.length, 誤); await ctx.close(); continue;
      }
      await p.waitForTimeout(口 === '古い' ? 4500 : 2500); await 写す('1上');
      let v = await 見えた枠(), 空 = v.filter(x => !x.絵);
      見る(N + '見えている枠が全部 絵でうまる（' + v.length + '枠）', v.length >= 9 && !空.length, 空.map(x => x.名 + x.印));
      見る(N + '「のコピー」が付いた絵も 絵で出る（📎 にならない）', v.some(x => /のコピー$/.test(x.名) && x.絵), v.filter(x => /コピー/.test(x.名)));
      if (口 === '新しい') {
        見る(N + '小さな枠には 大きな絵（木の絵）を1枚も読まない', 門.絵 === 0, 門.絵);
        見る(N + '1回に18枚まで・聞いたのは見えている所だけ（' + 門.束.length + '回・' + 門.束.flat().length + '枚）', 門.束.length >= 1 && 門.束.every(x => x.length <= 18) && 門.束.flat().length <= v.length + 30, 門.束.map(x => x.length));
        見る(N + '上の枠から先に聞く（並びと同じ 新しい順）', 門.束[0].every((x, i, a) => !i || a[i - 1].split('|')[1] >= x.split('|')[1]), 門.束[0]);
        見る(N + '版（更新の時）を付けて聞く（作り直した絵を取りちがえない）', 門.束.flat().every(s => /\|2026-12-/.test(s)), 門.束.flat().slice(0, 3));
      } else 見る(N + '口が古い時は 前の道（木の絵）で1枚ずつ読む・束は1回で休む', 門.絵 >= v.length && 門.束全 === 1, [門.絵, 門.束全]);
      await 巻く('下'); await p.waitForTimeout(900); await 巻く('下'); await p.waitForTimeout(900); await 巻く('下'); await p.waitForTimeout(口 === '古い' ? 4000 : 2500); await 写す('2下');
      v = await 見えた枠(); 空 = v.filter(x => !x.絵); 見る(N + '下へ巻いた先の 見えている枠も全部うまる', v.length >= 6 && !空.length, 空.map(x => x.名));
      const 全枠 = await p.evaluate(() => document.querySelectorAll('.sk-写真の1').length); 見る(N + '下まで巻くと全部（' + 全数 + '枚）並ぶ', 全枠 === 全数, 全枠);
      if (口 === '新しい') {
        見る(N + '巻いても 大きな絵は読まない', 門.絵 === 0, 門.絵);
        const n束 = 門.束.length; await 押す('.sk .部-ボ', 'もどる'); await p.waitForTimeout(500); await p.locator('.sk [data-形の棚] .部-タイル', { hasText: 'イラスト' }).first().click(); await p.waitForTimeout(1500);
        v = await 見えた枠(); 見る(N + '2回目に開くと 端末の絵ですぐうまり、宿には聞かない', v.length >= 9 && v.every(x => x.絵) && 門.束.length === n束, [門.束.length - n束, v.filter(x => !x.絵).map(x => x.名)]);
        門.遅さ = 1500; const 絵前 = 門.絵; await p.locator('.sk-写真の1').nth(1).click(); await p.waitForTimeout(250);
        const 早 = await p.evaluate(() => { const i = document.querySelector('.部-見る img'); return i && i.getAttribute('src') || ''; });
        見る(N + '押すとすぐ（大きい絵が届く前に）小さな絵で大きく出る', /^blob:/.test(早) && 門.絵 - 絵前 <= 3, [早.slice(0, 20), 門.絵 - 絵前]);
        await p.waitForTimeout(3200); const 遅 = await p.evaluate(() => { const i = document.querySelector('.部-見る img'); return i && i.getAttribute('src') || ''; });
        見る(N + '大きい絵が届いたら 入れかわる', /^blob:/.test(遅) && 遅 !== 早, [早.slice(-8), 遅.slice(-8)]);
        見る(N + '前後の1枚ずつの大きい絵も 裏で先に読む', 門.絵 - 絵前 >= 3, 門.絵 - 絵前); 門.遅さ = 120;
        await p.evaluate(() => { const b = [...document.querySelectorAll('.部-見る button')].find(x => /次/.test(x.title || '') || x.textContent.trim() === '›'); if (b) b.click(); }); await p.waitForTimeout(300);
        見る(N + '› で次へ行くと、先に読んだ大きい絵がすぐ出る', await p.evaluate(() => /^blob:/.test((document.querySelector('.部-見る img') || {}).getAttribute && document.querySelector('.部-見る img').getAttribute('src') || '')));
        await p.evaluate(() => { const x = document.querySelector('.部-見る-閉'); if (x) x.click(); });
      }
      見る(N + 'まちがいなし・⚠ 配線 なし', !誤.length && !(await p.evaluate(() => /⚠ 配線/.test(document.body.innerText))), 誤);
      await ctx.close();
    }
  }
  await b.close(); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.log('❌ 止まった: ' + String(e && e.stack || e).slice(0, 600)); process.exit(1); });
