// さがす（12-27。芯は 塊/さがす芯.js に1つ・入口は場面ごと）の画面の試し: チャットの一覧・書庫・絵日記
// 使い方: NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> [HABA=スマホ] node chat-koe/試し/さがすの試し.js [写す先]
// ・にせの門。話も棚も日記も ここで作った物。本物の宿・鍵には触らない。当て方そのものの試しは 骨組みの置き場にある（shin/さがすの試し.js）
const fs = require('fs'), path = require('path'), 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] || '';
if (!process.env.CHROMIUM) { console.log('（CHROMIUM がないので飛ばした）'); process.exit(0); }
const { chromium } = require('playwright');
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.webmanifest': 'application/json' };
let 落ち = 0, 幅名 = ''; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 幅名 + ' ' + 名 + (ok ? '' : ' ← ' + JSON.stringify(補 === undefined ? '' : 補).slice(0, 500))); };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox'] });
  for (const [名, w, h] of [['スマホ', 390, 800], ['小さい小窓', 330, 560], ['パソコン', 1280, 800]].filter((x) => !process.env.HABA || x[0] === process.env.HABA)) {
    幅名 = 名; const 今 = Date.now(), 読 = [], 聞 = []; let 芯止 = false;
    const 話 = ['庭の写真を ゴミ箱に入れたよ', 'カレンダーに 水やりを足したよ', 'きのうの画像を 消したよ', '写真を 棚に置いたよ', 'セツナの灯りは 青がいいね'].map((文, i) => ({ id: 'h' + i, だれ: i % 2 ? '愛莉' : 'けんじ', 宛先: ['愛莉'], 部屋: '開発', 文, 時: 今 - (9 - i) * 60e3, 状態: '' }));
    const 本 = [['資料室', '庭の棚', '灯りの直し.md', '本', '2026-12-20 10:00'], ['資料室', '画像の棚', '庭の道.md', '本', '2026-12-21 10:00'], ['資料室', '', '写真の並べ方.md', '本', '2026-12-10 10:00'], ['資料室', '', '画像の棚', '棚', '2026-12-21 10:00']];
    const 日記 = { 写真: ['2026-12-03'], 画像: ['2026-12-05', '2026-12-07'], 庭: ['2026-12-05', '2026-12-09'] };
    const ctx = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block', hasTouch: w < 900 });
    const 開く = async () => {
      const p = await ctx.newPage(); p.setDefaultTimeout(8000); p.誤 = []; p.on('pageerror', (e) => p.誤.push(String(e).slice(0, 200)));
      await p.route(/.*/, async (r) => {
        const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname), 体 = r.request().postData() || '';
        if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
        if (道 === '/_kotae') { const d = JSON.parse(体 || '{}'); return r.fulfill({ json: d.索引 ? { 本 } : d.話 ? { 行々: (+d.話.から || 0) ? [] : 話, 今 } : { 値: {}, 答え: [], 帳: [] } }); }
        if (道 === '/_saki') { const する = u.searchParams.get('塊') + '/' + u.searchParams.get('する'), d = JSON.parse(体 || 'null') || {};
          if (する === '絵日記/目録') return r.fulfill({ json: { 目録: { 日: Object.fromEntries([].concat(...Object.values(日記)).map((k) => [k, { 題: '', 写真: [] }])) }, 升: {}, at: '2026-12-23 22:00' } });
          if (する === '絵日記/探す') { 聞.push(d.言葉); return r.fulfill({ json: { 日々: 日記[d.言葉] || [] } }); }
          return r.fulfill({ status: 502, json: { わけ: '試し' } }); }
        if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
        if (/さがす芯\.js$/.test(道)) { 読.push(r.request().resourceType()); if (芯止) return r.abort(); }
        let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' });
        if (f.endsWith('裏の掲示板.js')) return r.fulfill({ body: fs.readFileSync(f, 'utf8').replace('}, function (道具) {', '}, function (道具) { window.__画 = 道具.画面;'), contentType: 型['.js'] });
        return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
      });
      await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(2600); return p;
    };
    const チャットへ = async (p) => { await p.evaluate(() => { if (!document.documentElement.hasAttribute('data-話す')) document.querySelector('.土台-灯').click(); }); await p.waitForTimeout(700); await p.evaluate(() => { const m = [...document.querySelectorAll('.ch-頭の戻る')].find((e) => e.offsetParent); if (m) m.click(); }); await p.waitForTimeout(300); };
    const 引く = async (p, q) => { const e = p.locator('.ch-さがす'); await e.click(); await e.fill(q); await p.waitForTimeout(450); return p.evaluate(() => [...document.querySelectorAll('.ch-一覧の中>*')].map((e) => e.hasAttribute('data-近い') ? '──' : e.classList.contains('ch-探しの行') ? e.querySelector('.ch-部屋の一').textContent : '無:' + e.textContent.slice(0, 20))); };
    const 写す = async (p, n) => { if (先) await p.screenshot({ path: path.join(先, 名 + '_' + n + '.png') }); };
    let p = await 開く(); 見る('起動では 芯を読まない（スマホの起動を重くしない）', !読.includes('script'), 読); await チャットへ(p);
    let v = await 引く(p, '写真'); 見る('チャット: 打った字のままが先・新しい順、下に 近い言葉（画像）', v.length === 4 && /棚に置いた/.test(v[0]) && /ゴミ箱/.test(v[1]) && v[2] === '──' && /画像を/.test(v[3]), v); await 写す(p, '1チャット');
    見る('チャット: まちがいなし', !p.誤.length, p.誤);
    見る('さがす欄に触れて 初めて芯を読む・1回だけ', 読.filter((x) => x === 'script').length === 1, 読);
    v = await 引く(p, '写真 捨て'); 見る('チャット: 離れた2つの言葉でも、言いかえて見つかる', v[0] === '──' && v.some((x) => /ゴミ箱/.test(x)) && !v.some((x) => /棚に置いた/.test(x)), v);
    v = await 引く(p, '刹那'); 見る('チャット: 声の入力の書きちがい（刹那）でも セツナの話が出る', v.some((x) => /セツナの灯り/.test(x)), v); v = await 引く(p, 'かれんだー'); 見る('チャット: ひらがなで打っても出る', v.some((x) => /カレンダー/.test(x)), v);
    v = await 引く(p, 'ふんすい'); 見る('チャット: 無い時は 見つからなかった と言う', /^無:「ふんすい」は見つからなかった/.test(v[0]), v);
    await 引く(p, '画像'); await p.locator('.ch-探しの行').last().click(); await p.waitForTimeout(600); 見る('チャット: 近い話の行を押すと その話へ飛ぶ', await p.evaluate(() => [...document.querySelectorAll('.awa')].some((e) => e.offsetParent && /写真を/.test(e.textContent))));
    // 書庫
    await p.evaluate(() => { const t = document.querySelector('.土台-左の品[data-品="知識の書庫/知識の書庫"]'); t.click(); }); await p.waitForTimeout(1500); await p.evaluate(() => [...document.querySelectorAll('.sk button[title="書庫の中を名前で探す"]')].find((e) => e.offsetParent).click()); await p.waitForTimeout(600);
    const 書庫 = async (q) => { await p.locator('.sk-検索の欄').fill(q); await p.waitForTimeout(400); return p.evaluate(() => [document.querySelector('.sk .sk-注').textContent].concat([...document.querySelectorAll('.sk .部-一覧>*')].filter((e) => e.offsetParent).map((e) => e.textContent))); };
    v = await 書庫('写真'); 見る('書庫: 名前そのままが先頭、画像の棚と その中の紙も出る', /^3 件（近い言葉で 2 件）/.test(v[0]) && /写真の並べ方/.test(v[1]) && v.slice(2).some((x) => /庭の道/.test(x)), v); await 写す(p, '2書庫');
    v = await 書庫('庭 直し'); 見る('書庫: 棚の名と紙の名を合わせて引ける', v.some((x) => /灯りの直し/.test(x)), v); v = await 書庫('ふんすい'); 見る('書庫: 無い時', /見つからなかった/.test(v[0]), v);
    // 絵日記
    await p.evaluate(() => __画.品を開く('絵日記')); await p.waitForTimeout(1300);
    const 日記で = async (q) => { 聞.length = 0; await p.evaluate(() => document.querySelector('.nk [data-nk="さがす"]').click()); await p.waitForTimeout(300); await p.locator('.nk-問い input').fill(q); await p.locator('.nk-問いの帯 button').first().click(); await p.waitForTimeout(700); return p.evaluate(() => { const e = [...document.querySelectorAll('.nk .nk-小')].find((e) => /の日:/.test(e.textContent)); return e ? e.textContent : ''; }); };
    v = await 日記で('写真'); 見る('絵日記: そのままで見つかれば 1回だけ聞く', /1 日/.test(v) && 聞.length === 1, [v, 聞]); v = await 日記で('写真 庭'); 見る('絵日記: 2つの言葉が そろう日（言いかえも）', /近い言葉で 1 日/.test(v) && 聞.length <= 7, [v, 聞]); await 写す(p, '3絵日記');
    v = await 日記で('ふんすい'); 見る('絵日記: 無い時は 見つからなかった', /見つからなかった/.test(v) && 聞.length <= 5, [v, 聞]);
    見る('まちがいなし・⚠ 配線 なし', !p.誤.length && !(await p.evaluate(() => /⚠ 配線/.test(document.body.innerText))), p.誤); await p.close();
    // 芯が読めない時
    芯止 = true; p = await 開く(); await チャットへ(p); v = await 引く(p, '写真'); 見る('芯が読めない時も、前と同じ探し方で見つかる', v.length === 2 && /棚に置いた/.test(v[0]), v); 見る('まちがいなし（芯なし）', !p.誤.length, p.誤); await ctx.close();
  }
  await b.close(); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})().catch((e) => { console.log('❌ 止まった: ' + String(e && e.stack || e).slice(0, 700)); process.exit(1); });
