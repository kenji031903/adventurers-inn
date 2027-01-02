// 作品箱の形の棚と、🆕 最近 の絞りこみ（知識の書庫 版24）の試し（12-26 セツナ）。使い方: NODE_PATH=… CHROMIUM=<ブラウザ> node chat-koe/試し/作品の棚の試し.js [写す先か -] [390|330|1280]
// ・にせの門だけ（本物の宿・鍵・書庫には触らない）。棚も紙も全部ここで作った物
const fs = require('fs'), path = require('path'), 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : '', 組 = process.argv[3] || '';
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + (補 === undefined ? '' : JSON.stringify(補)).slice(0, 700))); };
if (!process.env.CHROMIUM) { console.log('（CHROMIUM がないので飛ばした）'); process.exit(0); }
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.webmanifest': 'application/json' };
const 絵 = fs.readFileSync(path.join(根, 'apple-touch-icon.png')).toString('base64');
(async () => {
  const { chromium } = require('playwright'), b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox'] });
  const 棚 = (n, t) => ({ 名: n, 種: '棚', 更新: t || '2026-12-25 12:00' }), 本 = (n, t) => ({ 名: n, 種: '本', 更新: t }), 物 = (n, t) => ({ 名: n, 種: '物', 更新: t });
  const 棚々 = {
    'v:資料室': [棚('宿'), 棚('チャットの控え'), 本('打合せのまとめ_1225.md', '2026-12-25 22:00')],
    'v:資料室/宿': [本('裏の掲示板_番が読む頼み文_1225.md', '2026-12-25 23:30'), 本('漫画のサマリー.md', '2026-12-25 21:00')],
    'w:now': [棚('イラスト'), 棚('動画'), 棚('音'), 棚('MoHB'), 棚('下書き'), 物('latest.txt', '2026-12-25 23:50')],
    'w:now/イラスト': [棚('漫画の絵', '2026-12-26 08:20'), 物('浮世絵_雪の夜.webp', '2026-12-26 00:30')],
    'w:now/イラスト/漫画の絵': [棚('白黒漫画', '2026-12-26 08:20'), 棚('まとめ', '2026-12-20 08:00')],
    'w:now/イラスト/漫画の絵/まとめ': [...Array(130)].map((_, i) => 物('まとめ' + String(i).padStart(3, '0') + '.webp', '2026-12-' + String(10 + (i % 9)).padStart(2, '0') + ' 0' + (i % 10) + ':00')),
    'w:now/イラスト/漫画の絵/白黒漫画': [物('愛莉_ふつう.webp', '2026-12-26 08:20'), 物('奈央_にやり.webp', '2026-12-26 08:21')],
    'w:now/動画': [物('愛莉の手ふり.mp4', '2026-12-25 20:00')], 'w:now/音': [],
    'w:now/MoHB': [物('Console.bas', '2026-12-25 15:59'), 物('parts.txt', '2026-12-25 15:59'), 本('使い方.md', '2026-12-25 15:59')]
  };
  const 索引 = [['資料室', 'チャットの控え', 'チャットの控え 2026-12 その3.md', '本', '2026-12-25 23:55'], ['資料室', '宿', '裏の掲示板_番が読む頼み文_1225.md', '本', '2026-12-25 23:30'], ['資料室', '宿', '漫画のサマリー.md', '本', '2026-12-25 21:00'], ['資料室', '', '打合せのまとめ_1225.md', '本', '2026-12-25 22:00'],
    ['作品箱', 'MoHB', 'Console.bas', '紙', '2026-12-25 15:59'], ['作品箱', 'MoHB', 'parts.txt', '紙', '2026-12-25 15:59'], ['作品箱', 'MoHB', '使い方.md', '本', '2026-12-25 15:59'], ['作品箱', '下書き', 'v180_mk180.py', '紙', '2026-12-25 12:29'], ['作品箱', '', 'latest.txt', '紙', '2026-12-25 23:50'],
    ['作品箱', 'イラスト/漫画の絵/白黒漫画', '愛莉_ふつう.webp', '紙', '2026-12-26 08:20'], ['作品箱', 'イラスト/漫画の絵/白黒漫画', '奈央_にやり.webp', '紙', '2026-12-26 08:21'], ['作品箱', 'イラスト', '浮世絵_雪の夜.webp', '紙', '2026-12-26 00:30'], ['作品箱', 'イラスト/漫画の絵/劇画', '愛莉_真顔.webp', '紙', '2026-12-26 01:00'], ['作品箱', '動画', '愛莉の手ふり.mp4', '紙', '2026-12-25 20:00']];
  for (const [幅, 高] of [[390, 800], [330, 560], [1280, 800]].filter(x => !組 || 組 === String(x[0]))) {
    const N = 幅 + ': ', 門 = { 絵: 0 }, ctx = await b.newContext({ viewport: { width: 幅, height: 高 }, serviceWorkers: 'block', hasTouch: 幅 < 700 });
    await ctx.route(/.*/, async r => {
      const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname), 体 = r.request().postData() || '';
      if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
      if (道 === '/_kotae') { const d = JSON.parse(体 || '{}'); if (d.索引) return r.fulfill({ json: { 本: d.新着 ? 索引.filter(x => x[3] !== '棚').sort((a, c) => a[4] < c[4] ? 1 : -1).slice(0, d.新着) : 索引 } }); return r.fulfill({ json: { 値: {}, 答え: [], 帳: [], 行々: [], 今: 1 } }); }
      if (道 === '/_saki') {
        const する = u.searchParams.get('塊') + '/' + u.searchParams.get('する'), d = JSON.parse(体 || 'null') || {}, k = [d.根].concat(d.道 || []).join('/');
        if (する === '知識の書庫/木の中') return r.fulfill({ json: { 中: 棚々[k] || [] } });
        if (する === '知識の書庫/木を読む') return r.fulfill({ json: { 文: '# ' + d.道.slice(-1)[0].replace('.md', '') + '\n\n中身。', 版: '1:9' } });
        if (する === '知識の書庫/木の絵') { 門.絵++; return r.fulfill({ json: { b64: 絵, 型: 'image/png', 小さく: !!d.小さく } }); }
        return r.fulfill({ status: 502, json: { わけ: '試し' } });
      }
      if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
      let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
    });
    const p = await ctx.newPage(); p.setDefaultTimeout(6000); const 誤 = []; p.on('pageerror', e => 誤.push(String(e).slice(0, 300))); p.on('console', m => { if (/土台/.test(m.text())) 誤.push('console: ' + m.text().slice(0, 300)); });
    const 書庫へ = async () => { await p.evaluate(() => document.querySelector('.土台-左の品[data-品="知識の書庫/知識の書庫"]').click()); await p.waitForTimeout(1500); };
    const 札名 = 所 => p.evaluate(s => [...document.querySelectorAll(s)].filter(e => e.offsetParent).map(e => e.getAttribute('data-名')), 所), 顔 = () => p.evaluate(() => document.querySelector('.土台-ページ[data-ページ="知識の書庫"]').getAttribute('data-顔')), 写す = async n => { if (先) await p.screenshot({ path: path.join(先, '作品の棚_' + 幅 + '_' + n + '.png') }); };
    const 押す = async (s, t) => { await p.locator(s, t ? { hasText: t } : {}).filter({ visible: true }).first().click(); await p.waitForTimeout(800); };
    const はみ出し = () => p.evaluate(() => { const m = document.querySelector('.土台-ページ[data-ページ="知識の書庫"] .部-中'); return m.scrollWidth <= m.clientWidth + 1; });
    await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(2600); await 書庫へ(); if (await 顔() !== '最近') await 書庫へ();
    await 押す('.sk button', 'もっと見る').catch(() => { }); await 写す('1最近');
    let v = await 札名('.sk-紙 > .部-読みこみ .sk-札たち .sk-札, .sk-紙 .sk-札たち:not(.sk-隠した .sk-札たち) > .sk-札');
    v = await p.evaluate(() => [...document.querySelectorAll('.sk-札たち')].filter(e => !e.closest('.sk-隠した')).flatMap(e => [...e.children].map(c => c.getAttribute('data-名'))));
    const 隠す物 = ['Console.bas', 'parts.txt', 'latest.txt', 'v180_mk180.py', 'チャットの控え 2026-12 その3.md', '裏の掲示板_番が読む頼み文_1225.md', '使い方.md'];
    見る(N + '最近に、打合せのまとめ・サマリー・絵・動画が出る', ['打合せのまとめ_1225.md', '漫画のサマリー.md', '奈央_にやり.webp', '浮世絵_雪の夜.webp', '愛莉の手ふり.mp4'].every(n => v.includes(n)), v);
    見る(N + '最近に、部品・チャットの控え・頼み文・作品箱の .md は出ない', 隠す物.every(n => !v.includes(n)), v);
    見る(N + '新しい順のまま（いちばん上は 奈央_にやり）', v[0] === '奈央_にやり.webp', v);
    見る(N + '隠している数を書いている', await p.evaluate(() => /見なくていい物 7こは隠しているよ/.test((document.querySelector('.sk-隠した') || {}).textContent || '')), await p.evaluate(() => (document.querySelector('.sk-隠した') || {}).textContent));
    await p.locator('.sk-隠した button').scrollIntoViewIfNeeded(); await 押す('.sk-隠した button', '隠している物も見る'); v = await 札名('.sk-隠した .sk-札'); 見る(N + '押すと隠している物も見られる（消していない）', 隠す物.every(n => v.includes(n)), v); await 写す('2隠した');
    v = await p.evaluate(() => [...document.querySelectorAll('.sk .部-タイル')].map(e => e.textContent)); 見る(N + '書庫の一覧に イラスト・動画・音 のタイル', ['イラスト', '動画', '音'].every(n => v.some(x => x.includes(n))), v);
    // 作品箱
    await p.locator('.sk .部-札', { hasText: '作品箱' }).first().click(); await p.waitForTimeout(1800); await 写す('3作品箱');
    v = await 札名('.sk-作品の新着 .sk-札'); 見る(N + '作品箱の上に 新着の作品（奥の棚の分も・新しい順・3つの形の棚の物だけ）', JSON.stringify(v.slice(0, 5)) === JSON.stringify(['奈央_にやり.webp', '愛莉_ふつう.webp', '愛莉_真顔.webp', '浮世絵_雪の夜.webp', '愛莉の手ふり.mp4']) && !v.includes('Console.bas'), v);
    v = await p.evaluate(() => [...document.querySelectorAll('.sk [data-形の棚] .部-タイル')].map(e => e.textContent)); 見る(N + '形で分けた棚のタイルが イラスト・動画・音・チラシ・めくる図', v.length === 5 && ['イラスト', '動画', '音', 'チラシ', 'めくる図'].every((n, i) => v[i].includes(n)), v);
    v = await p.evaluate(() => [...document.querySelectorAll('.sk-紙 .部-行')].map(e => e.getAttribute('data-名')).filter(Boolean)); 見る(N + '作品ごとの棚には MoHB があり、形の棚は二重に出ない', v.includes('MoHB') && !v.includes('画像') && !v.includes('動画'), v);
    見る(N + '見出しの順: 形で分けた棚 → 新着の作品 → 作ったもののページ → 作品ごとの棚', await p.evaluate(() => { const h = [...document.querySelectorAll('.sk-紙 .部-見出し')].map(e => e.textContent.trim()); const a = ['形で分けた棚', '新着の作品', '作ったもののページ', '作品ごとの棚'].map(t => h.findIndex(x => x.includes(t))); return a.every((x, i) => x >= 0 && (!i || x > a[i - 1])); }), await p.evaluate(() => [...document.querySelectorAll('.sk-紙 .部-見出し')].map(e => e.textContent)));
    見る(N + '横にはみ出さない', await はみ出し());
    // 絵のカード → 大きく見る（‹ › で前後）
    await 押す('.sk-作品の新着 .sk-札[data-名="愛莉_ふつう.webp"]'); 見る(N + '絵のカードを押すと大きく見られる・前後がある', await p.evaluate(() => { const m = document.querySelector('.部-見る'); return !!m && [...m.querySelectorAll('button')].some(b => /›|次/.test(b.textContent + (b.title || '') + (b.getAttribute('aria-label') || ''))); }), await p.evaluate(() => [...document.querySelectorAll('.部-見る button')].map(b => b.textContent + '|' + (b.getAttribute('aria-label') || ''))));
    await 写す('4大きく'); await 押す('.部-見る-閉');
    // イラストの棚 = 写真の一覧
    await p.locator('.sk [data-形の棚] .部-タイル', { hasText: 'イラスト' }).scrollIntoViewIfNeeded(); await 押す('.sk [data-形の棚] .部-タイル', 'イラスト'); await p.waitForTimeout(1500); await 写す('5イラスト');
    v = await 札名('.sk-写真の1'); 見る(N + 'イラスト: 奥の棚の絵まで平らに・新しい順（はじめは60枚）', JSON.stringify(v.slice(0, 4)) === JSON.stringify(['奈央_にやり.webp', '愛莉_ふつう.webp', '愛莉_真顔.webp', '浮世絵_雪の夜.webp']) && v.length === 60, [v.length, v.slice(0, 5)]);
    v = await p.evaluate(() => [...document.querySelectorAll('.sk-写真の日')].map(e => e.textContent)); 見る(N + 'イラスト: 日付で区切る（今日・昨日の言い方は使う日による）', v.length >= 3 && v.some(x => /12月26日|今日|昨日/.test(x)) && new Set(v).size === v.length, v);
    v = await p.evaluate(() => [...document.querySelectorAll('.sk-紙 .部-行')].map(e => e.getAttribute('data-名')).filter(Boolean)); 見る(N + 'イラスト: 中の細かい棚（漫画の絵など）は見せない', !v.length, v);
    見る(N + 'イラスト: 道すじは 作品箱 › イラスト', await p.evaluate(() => /作品箱.*›\s*イラスト/.test(document.querySelector('.sk-道').textContent)));
    見る(N + 'イラスト: 四角い絵が並ぶ・はみ出さない', await はみ出し() && await p.evaluate(() => { const a = [...document.querySelectorAll('.sk-写真の1')].slice(0, 6).map(e => e.getBoundingClientRect()); return a.every(r => r.width >= 80 && Math.abs(r.width - r.height) < 2); }));
    await p.evaluate(() => { const m = document.querySelector('.土台-ページ[data-ページ="知識の書庫"] .部-中'); m.scrollTop = m.scrollHeight; }); await p.waitForTimeout(1200);
    await p.evaluate(() => { const m = document.querySelector('.土台-ページ[data-ページ="知識の書庫"] .部-中'); m.scrollTop = m.scrollHeight; }); await p.waitForTimeout(1200);
    v = await 札名('.sk-写真の1'); 見る(N + 'イラスト: 下へ巻くと続きが出る（134枚ぜんぶ）', v.length === 134, v.length); await 写す('6下まで');
    await p.evaluate(() => { const m = document.querySelector('.土台-ページ[data-ページ="知識の書庫"] .部-中'); m.scrollTop = 0; }); await p.waitForTimeout(400);
    await 押す('.sk-写真の1[data-名="愛莉_ふつう.webp"]'); 見る(N + 'イラスト: 押すと大きく見られる', await p.evaluate(() => !!document.querySelector('.部-見る'))); await 押す('.部-見る-閉');
    await 押す('.sk .部-ボ', 'もどる'); 見る(N + 'もどるで作品箱へ', await p.evaluate(() => !!document.querySelector('.sk [data-形の棚]')));
    await 押す('.sk [data-形の棚] .部-タイル', '音'); 見る(N + '空の棚は やさしく空と言う', await p.evaluate(() => /まだ何も入っていないよ/.test(document.querySelector('.sk-写真の一覧').textContent)));
    見る(N + 'まちがいなし・⚠ 配線 なし', !誤.length && !(await p.evaluate(() => /⚠ 配線/.test(document.body.innerText))), 誤.concat([await p.evaluate(() => { const e = [...document.querySelectorAll('button,div,span')].find(x => /^⚠ 配線/.test(x.textContent.trim()) && !x.hidden); if (!e) return ''; e.click(); return new Promise(ok => setTimeout(() => ok(document.body.innerText.split('\n').filter(l => /配線|台帳|塊|合図|道/.test(l)).slice(0, 12).join(' / ')), 500)); })])); await ctx.close();
  }
  await b.close(); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.log('❌ 止まった: ' + String(e && e.stack || e).slice(0, 600)); process.exit(1); });
