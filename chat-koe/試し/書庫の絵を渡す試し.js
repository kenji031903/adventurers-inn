// 書庫の絵を 長押しでまとめて選び、場所で渡す（知識の書庫 v29・入力欄 v33 の 絵の場所・チャット v119・作業場 v28）の試し（12-27 セツナ）
//   使い方: NODE_PATH=… CHROMIUM=<ブラウザ> node chat-koe/試し/書庫の絵を渡す試し.js [写す先か -] [390|330|1280]   にせの門だけ。棚も絵も品も ここで作った物。スマホの幅は 本物の指の動き（タッチ）で押す
require('./家なし.js');
const fs = require('fs'), path = require('path'), 芯 = require('../塊/作業場の芯.js'), 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : '', 組 = process.argv[3] || '';
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + (補 === undefined ? '' : JSON.stringify(補)).slice(0, 900))); };
if (!process.env.CHROMIUM) { console.log('（CHROMIUM がないので飛ばした）'); process.exit(0); }
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.webmanifest': 'application/json' };
const 絵 = fs.readFileSync(path.join(根, 'apple-touch-icon.png')).toString('base64');
const 頁 = '<!DOCTYPE html>\n<html lang="ja"><head><meta charset="utf-8"><title>試しのお店</title><style>\nbody{margin:0;font:16px/1.7 sans-serif}\nsection{padding:28px 18px;min-height:420px}\n</style></head>\n<body>\n<section class="ue">\n<h1>試しのお店です</h1>\n<p>毎日のめんどうを減らすよ</p>\n</section>\n</body></html>';
const 品札 = [{ id: 'mise', 名: '試しのお店', 絵: '🏪', 本: 'お店.md', 項目: [{ id: 'ue', 名: 'いちばん上', 所: '.ue' }] }];
(async () => {
  const { chromium } = require('playwright'), b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox'] });
  const 棚 = n => ({ 名: n, 種: '棚', 更新: '2026-12-25 12:00' }), 物 = (n, t) => ({ 名: n, 種: '物', 更新: t }), 本 = (n, t) => ({ 名: n, 種: '本', 更新: t || '2026-12-25 11:00' });
  const 計 = 'v:資料室/作業場/試しの 計画', 棚々 = {
    'v:資料室': [棚('作業場'), 棚('素材')], 'v:資料室/素材': [物('元の写真 (1).png', '2026-12-20 10:00'), 本('メモ.md')], 'v:資料室/作業場': [棚('試しの 計画')], [計]: [本('品_はじめ.md'), 本('お店.md')],
    'w:now': [棚('イラスト'), 棚('動画'), 棚('音')], 'w:now/イラスト': [棚('作業場の絵'), 物('雪の夜.webp', '2026-12-26 09:00'), 物('朝の道.png', '2026-12-26 08:00'), 物('手ふり.mp4', '2026-12-26 07:00')],
    'w:now/イラスト/作業場の絵': [...Array(40)].map((_, i) => 物('絵 ' + String(i).padStart(2, '0') + '.webp', '2026-12-2' + (i % 5) + ' 0' + (i % 10) + ':00')), 'w:now/動画': [], 'w:now/音': [] };
  const 本々 = { [計 + '/品_はじめ.md']: '# 札\n\n```json\n' + JSON.stringify(品札) + '\n```\n', [計 + '/お店.md']: 芯.包む(頁) };
  for (const [幅, 高] of [[390, 800], [330, 560], [1280, 800]].filter(x => !組 || 組 === String(x[0]))) {
    const N = 幅 + ': ', 指か = 幅 < 700, 手紙 = [], ctx = await b.newContext({ viewport: { width: 幅, height: 高 }, serviceWorkers: 'block', hasTouch: 指か }), 紙 = Object.assign({}, 本々);
    await ctx.route(/.*/, async r => {
      const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname), 体 = r.request().postData() || '';
      if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
      if (道 === '/_kotae') return r.fulfill({ json: { 本: [], 値: {}, 答え: [], 帳: [], 行々: [], 今: 1 } });
      if (道 === '/_tegami') { const d = JSON.parse(体); if (d.様子) return r.fulfill({ json: { 見張り: 3000 } }); if (d.出す) { 手紙.push({ id: d.出す.id, 文: d.出す.荷札.本文, 荷: d.出す.荷札 }); return r.fulfill({ json: { 受けた: true } }); } if (d.見る) { const 返 = {}; for (const id of d.見る) 返[id] = { 門の状: '受けた', 状態: '途中', 進み: ['読んでいるよ'] }; return r.fulfill({ json: { 返事: 返, 見張り: 3000 } }); } return r.fulfill({ json: { 下げた: true } }); }
      if (道 === '/_saki') {
        const 口 = u.searchParams.get('塊') + '/' + u.searchParams.get('する'), d = JSON.parse(体 || 'null') || {}, k = [d.根].concat(d.道 || []).join('/');
        if (口 === '知識の書庫/木の中') return r.fulfill({ json: { 中: 棚々[k] || [] } });
        if (口 === '知識の書庫/木を読む') return r.fulfill({ json: 紙[k] ? { 文: 紙[k], 版: '1' } : { まちがい: '見つからない' } });
        if (口 === '知識の書庫/木の絵') return r.fulfill({ json: { b64: 絵, 型: 'image/png', 小さく: !!d.小さく } });
        if (口 === '書庫に書く/作る') { 紙[[d.根].concat(d.段, d.題 + '.md').join('/')] = d.文; return r.fulfill({ json: { 根: d.根, 段: d.段, 名: d.題 + '.md', 版: '1', 更新: '2026-12-25 11' } }); }
        return r.fulfill({ status: 502, json: { わけ: '試し' } });
      }
      if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
      let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
    });
    const p = await ctx.newPage(); p.setDefaultTimeout(6000); const 誤 = []; p.on('pageerror', e => { if (!/serviceWorker/.test(String(e))) 誤.push(String(e).slice(0, 300)); }); p.on('console', m => { if (/土台/.test(m.text())) 誤.push('console: ' + m.text().slice(0, 300)); });
    const cdp = await ctx.newCDPSession(p), 待 = ms => p.waitForTimeout(ms), 写す = async n => { if (先) await p.screenshot({ path: path.join(先, '書庫の絵を渡す_' + 幅 + '_' + n + '.png') }); };
    const 触 = (t, x, y) => cdp.send('Input.dispatchTouchEvent', { type: t, touchPoints: t === 'touchEnd' ? [] : [{ x, y }] });
    const 所 = async s => { const e = p.locator(s).filter({ visible: true }).first(); await e.evaluate(x => x.scrollIntoView({ block: 'center' })); await 待(60); const q = await e.boundingBox(); return [q.x + q.width / 2, q.y + q.height / 2]; };
    const 長く = async (s, ms) => { const [x, y] = await 所(s); if (指か) { await 触('touchStart', x, y); await 待(ms || 750); await 触('touchEnd'); } else { await p.mouse.move(x, y); await p.mouse.down(); await 待(ms || 750); await p.mouse.up(); } await 待(300); };
    const 軽く = async s => { await p.locator('.土台-知らせ').filter({ visible: true }).waitFor({ state: 'hidden', timeout: 15000 }).catch(() => 0); const [x, y] = await 所(s); if (指か) await p.touchscreen.tap(x, y); else await p.mouse.click(x, y); await 待(350); };
    const 選んだ = () => p.evaluate(() => [...document.querySelectorAll('.sk [data-選]')].filter(e => e.offsetParent).sort((a, b) => a.getAttribute('data-選') - b.getAttribute('data-選')).map(e => e.getAttribute('data-名'))), 帯 = () => p.evaluate(() => { const e = document.querySelector('.sk-選び帯'); return e && !e.hidden && e.offsetParent ? e.textContent : ''; });
    const 盆 = 名 => p.evaluate(n => [...document.querySelectorAll('.nyu-絵の場所')].filter(e => !e.hidden && e.offsetParent && (n === '作業場') === !!e.closest('.sg')).flatMap(e => [...e.querySelectorAll('.nyu-荷の名')].map(x => x.textContent)), 名);
    const 書庫へ = async () => { await p.evaluate(() => document.querySelector('.土台-左の品[data-品="知識の書庫/知識の書庫"]').click()); await 待(1300); }, 写 = n => '.sk-写真の1[data-名="' + n + '"]', 大 = () => p.evaluate(() => !!document.querySelector('.部-見る'));
    const 棚へ = async n => { await p.evaluate(() => { [...document.querySelectorAll('.sk .部-札')].find(e => e.textContent.includes('作品箱')).click(); }); await 待(1200); if (!(await p.locator('.sk [data-形の棚] .部-タイル').count())) { await p.locator('.sk .sk-道 button').first().click(); await 待(900); } await p.locator('.sk [data-形の棚] .部-タイル', { hasText: n }).click(); await 待(1500); };
    const 送 = async (箱, t) => { const 欄 = p.locator(箱 + ' .nyu-欄').filter({ visible: true }).last(); if (t != null) await 欄.fill(t); await p.locator(箱 + ' .nyu-送').filter({ visible: true }).last().click(); await 待(1500); };
    await p.goto('https://yado.test/chat-koe/'); await 待(2600); await 書庫へ(); await 棚へ('イラスト');

    // 選ぶ
    await 軽く(写('雪の夜.webp')); 見る(N + '軽く押すと 今までどおり大きく見る（選ぶ形にならない）', await 大() && !(await 帯())); await p.locator('.部-見る-閉').click(); await 待(300);
    if (指か) { const [x, y] = await 所(写('雪の夜.webp')); await 触('touchStart', x, y); for (let i = 1; i <= 8; i++) { await 触('touchMove', x, y - i * 14); await 待(40); } await 待(600); await 触('touchEnd'); await 待(400); 見る(N + '巻く動きでは 選ぶ形にならない', !(await 帯()) && !(await 大())); await p.evaluate(() => { document.querySelector('.土台-ページ[data-ページ="知識の書庫"] .部-中').scrollTop = 0; }); }
    await 長く(写('雪の夜.webp')); 見る(N + '長押しで その1枚が選ばれ、下に帯が出る（大きくは開かない）', JSON.stringify(await 選んだ()) === '["雪の夜.webp"]' && /1枚/.test(await 帯()) && !(await 大()), [await 選んだ(), await 帯()]);
    await 軽く(写('朝の道.png')); await 軽く(写('絵 04.webp')); 見る(N + '続けて押すと足される・順の番号が付く', JSON.stringify(await 選んだ()) === '["雪の夜.webp","朝の道.png","絵 04.webp"]', await 選んだ()); await 写す('1選ぶ');
    await 軽く(写('朝の道.png')); 見る(N + 'もう一度押すと外れて、番号がつまる', JSON.stringify(await 選んだ()) === '["雪の夜.webp","絵 04.webp"]' && /2枚/.test(await 帯()), await 選んだ());
    await 軽く(写('手ふり.mp4')); 見る(N + '動画は選べない（開きもしない）', (await 選んだ()).length === 2 && !(await 大()));
    見る(N + '帯は画面の中・横にはみ出さない', await p.evaluate(() => { const r = document.querySelector('.sk-選び帯').getBoundingClientRect(), m = document.querySelector('.土台-ページ[data-ページ="知識の書庫"] .部-中'), bs = [...document.querySelectorAll('.sk-選び帯 button')].map(e => e.getBoundingClientRect()); return r.bottom <= innerHeight + 1 && m.scrollWidth <= m.clientWidth + 1 && bs.every(q => q.right <= innerWidth && q.width >= 36 && q.height >= 36 && document.elementFromPoint(q.x + q.width / 2, q.y + q.height / 2).closest('.sk-選び帯')); }), await p.evaluate(() => [...document.querySelectorAll('.sk-選び帯, .sk-選び帯 button')].map(e => JSON.stringify(e.getBoundingClientRect()))));
    // 別の棚の絵も一緒に
    await p.evaluate(() => { [...document.querySelectorAll('.sk .部-札')].find(e => e.textContent.includes('資料室')).click(); }); await 待(1200); if (!(await p.locator('.sk .部-行[data-名="素材"]').count())) { await p.locator('.sk .sk-道 button').first().click(); await 待(900); } await p.locator('.sk .部-行[data-名="素材"]').click(); await 待(1000);
    await 軽く('.sk .部-行[data-名="元の写真 (1).png"]'); 見る(N + '棚を替えても選びは残り、一覧の行の絵も足せる', /3枚/.test(await 帯()) && !(await 大()), await 帯());

    // チャットへ
    await p.locator('.sk-選び帯 [data-渡す="チャット"]').click(); await 待(1200); let v = await 盆('チャット'); 見る(N + 'チャットの欄の上に 3枚の札が付く・書庫の選ぶ形は終わる', v.length === 3 && /雪の夜/.test(v[0]) && !(await p.evaluate(() => document.querySelector('.sk').hasAttribute('data-選び中'))), v); 見る(N + '札に小さな絵が出る', await p.evaluate(() => [...document.querySelectorAll('.nyu-絵の場所 img')].filter(e => e.offsetParent && e.src).length >= 1)); await 写す('2チャット');
    const チ = '.土台-ページ[data-ページ="チャット"]', 前数 = 手紙.length; await 送(チ, 'この2枚を元に、冬の服で描き直して');
    for (let i = 0; i < 30 && 手紙.length === 前数; i++) await 待(300); const 文 = (手紙[前数] || { 文: '' }).文;
    見る(N + '手紙に、言葉と 3つの場所が付く（絵の中身は乗せない）', /冬の服で描き直して/.test(文) && 文.includes('🖼 書庫の絵 3枚') && 文.includes('](../作品箱/イラスト/雪の夜.webp)') && 文.includes('](../作品箱/イラスト/作業場の絵/絵 04.webp)') && 文.includes('](資料室/素材/元の写真 (1).png)') && !(手紙[前数].荷.荷 || 手紙[前数].荷.荷物 || []).length, [文.slice(-500), 手紙[前数] && Object.keys(手紙[前数].荷)]);
    見る(N + '送ったら札は空になる', !(await 盆('チャット')).length); v = await p.evaluate(() => { const a = [...document.querySelectorAll('.awa')].filter(e => /冬の服/.test(e.textContent)).pop(); return a ? [a.innerText, a.querySelectorAll('.awa-絵の札').length] : null; }); 見る(N + '話の吹き出しにも 3枚の札・道の字は出さない', v && v[1] === 3 && /書庫の絵 3枚/.test(v[0]) && !/作品箱\/|貼っていない/.test(v[0]), v); await 写す('3送った');

    // ひなたには止まる・ストックで行って帰る
    await p.evaluate(() => 0); await 書庫へ(); await 棚へ('イラスト'); await 長く(写('雪の夜.webp')); await p.locator('.sk-選び帯 [data-渡す="チャット"]').click(); await 待(900);
    await p.locator(チ + ' .nyu-貯').click(); await 待(500); 見る(N + '📥 ためても 道の字は出さない', /🖼1枚/.test(await p.locator(チ + ' .nyu-棚の字').first().textContent()) && !(await 盆('チャット')).length, await p.locator(チ + ' .nyu-棚の字').first().textContent()); if (!(await p.locator(チ + ' .nyu-棚の字').first().isVisible())) await p.locator(チ + ' .nyu-棚の頭').click(); await p.locator(チ + ' .nyu-棚の字').first().click(); await 待(500); 見る(N + 'ためた分を押すと 札に戻る', (await 盆('チャット')).length === 1);
    { const 部屋へ = async n => { await p.evaluate(n => { const f = () => [...document.querySelectorAll('.ch-部屋の行')].find(e => (e.querySelector('.ch-部屋の名') || e).textContent.trim() === n); f().click(); }, n); await 待(800); }, n0 = 手紙.length; await 部屋へ('ヒナタ'); await 送(チ, 'これ見て'); 見る(N + '開けない ひなた には送らず、欄に残す', 手紙.length === n0 && (await 盆('チャット')).length === 1 && /これ見て/.test(await p.locator(チ + ' .nyu-欄').first().inputValue())); await p.locator(チ + ' .nyu-欄').first().fill(''); await 書庫へ(); await 棚へ('イラスト'); await 長く(写('朝の道.png')); await p.locator('.sk-選び帯 [data-渡す="チャット"]').click(); await 待(1000); 見る(N + 'ひなたと話していた時は、愛莉の欄に付く', (await 盆('チャット')).length === 2 && await p.evaluate(() => /愛莉/.test((document.querySelector('.ch-部屋の行[aria-current]') || document.querySelector('.土台-ページ[data-ページ="チャット"]')).textContent)), await 盆('チャット')); await p.locator(チ + ' .nyu-絵の場所 .nyu-荷の消').first().click(); await 待(200); }
    await p.locator(チ + ' .nyu-絵の場所 .nyu-荷の消').first().click(); await 待(300); 見る(N + '✕ で外せる', !(await 盆('チャット')).length);
    // ＋ から
    await p.locator(チ + ' .nyu-荷').first().click(); await 待(200); await 写す('4足す'); await p.locator(チ + ' .nyu-荷の選びの札', { hasText: '書庫の絵' }).click(); await 待(1800); 見る(N + '＋ の「書庫の絵」で イラストの棚が 選ぶ形で開く（渡す先は1つ）', /渡す絵を押してね/.test(await 帯()) && !/作業場/.test(await 帯()), await 帯());
    await 写す('4b確認モード'); if (指か) (見る(N + '下に入力欄だけ残る形（確認モード）でも、帯が隠れない', await p.evaluate(() => { const b = document.querySelector('.sk-選び帯 [data-渡す]'), r = b.getBoundingClientRect(), e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return !!e && !!e.closest('.sk-選び帯'); })), 見る(N + '… 絵の並ぶ所が 高さ150以上ある', await p.evaluate(() => { const m = document.querySelector('.土台-ページ[data-ページ="知識の書庫"] .部-中').getBoundingClientRect(); return Math.min(m.bottom, innerHeight) - m.top >= 150; })));
    await 軽く(写('朝の道.png')); await p.locator('.sk-選び帯 [data-渡す="チャット"]').click(); await 待(900); 見る(N + '… 軽く押して選べて、チャットへ戻る', (await 盆('チャット')).length === 1); await p.locator(チ + ' .nyu-絵の場所 .nyu-荷の消').first().click();
    // 12枚まで
    await 書庫へ(); await 棚へ('イラスト'); await 長く(写('絵 00.webp')); for (let i = 1; i < 14; i++) await 軽く(写('絵 ' + String(i).padStart(2, '0') + '.webp')); 見る(N + '12枚で止まる', /12枚/.test(await 帯()), await 帯()); await p.locator('.sk-選び帯 button').first().click(); await 待(300); 見る(N + '✕ で 選ぶのをやめる', !(await 帯()) && !(await 選んだ()).length);

    // 作業場へ
    await 長く(写('雪の夜.webp')); await 軽く(写('絵 04.webp')); await p.locator('.sk-選び帯 [data-渡す="作業場"]').click(); await 待(2500); 見る(N + '作業場: 品をまだ開いていなければ「あずかっている」と出る', await p.evaluate(() => /2枚あずかっている/.test((document.querySelector('.sg-家 [data-絵の場所]') || {}).textContent || '')), await p.evaluate(() => (document.querySelector('.sg-家') || {}).innerText)); await 写す('5作業場の一覧');
    await p.locator('.sg-家 [data-品="mise"]').click(); await 待(3500); v = await 盆('作業場'); 見る(N + '作業場: 品を開くと 頼む欄に付いている', v.length === 2, v); await 写す('6作業場');
    { const n0 = 手紙.length; await 送('.sg', ''); 見る(N + '作業場: 言葉が無ければ 送らずに聞く', 手紙.length === n0 && (await 盆('作業場')).length === 2); await 送('.sg', 'いちばん上に この2枚を元にした絵を入れて'); for (let i = 0; i < 40 && 手紙.length === n0; i++) await 待(300); await 待(1500); const t = 手紙.slice(n0); 見る(N + '作業場: 話す係の列へ 1通だけ・場所が付く（その場の速い直しには回さない）', t.length === 1 && /⚙【作業場の預かり】/.test(t[0].文) && /この2枚を元に/.test(t[0].文) && t[0].文.includes('](../作品箱/イラスト/雪の夜.webp)') && t[0].文.includes('](../作品箱/イラスト/作業場の絵/絵 04.webp)'), t.map(x => x.文.slice(0, 600))); }
    見る(N + '作業場: 送ったら空・返事の札に道の字は出さない', !(await 盆('作業場')).length && await p.evaluate(() => { const t = document.querySelector('.sg').innerText; return /元の絵を開いて作って、ここに届けるね/.test(t) && !/作品箱\//.test(t); }), await p.evaluate(() => document.querySelector('.sg-下, .sg').innerText.slice(0, 400))); await 写す('7頼んだ');
    await p.locator('.sg button', { hasText: '閉じる' }).filter({ visible: true }).first().click(); await 待(500); await p.locator('.sg button', { hasText: '書庫の絵を見せる' }).first().click(); await 待(1800); 見る(N + '作業場の「書庫の絵を見せる」から 選ぶ形で開く', /作業場へ/.test(await 帯()) && !/チャット/.test(await 帯()), await 帯()); await 軽く(写('朝の道.png')); await p.locator('.sk-選び帯 [data-渡す="作業場"]').click(); await 待(1500); 見る(N + '… 同じ品へ戻って付く', (await 盆('作業場')).length === 1 && await p.evaluate(() => /試しのお店/.test(document.querySelector('.sg').innerText)));
    // チラシの「絵を描く」の面から: 書庫で選んだ絵は、欄の盆ではなく 面の参考へ入る
    { await p.locator('.sg .nyu-絵の場所 .nyu-荷の消').first().click(); await p.locator('.土台-ページ[data-ページ="作業場"] .wk-戻る').first().click(); await 待(900); await p.locator('.土台-ページ[data-ページ="作業場"] .wk-戻る').first().click(); await 待(700); await p.locator('[data-まとまり="スライド"]').click(); await 待(500); await p.locator('[data-作る="チラシ"]').click(); await p.waitForSelector('.kt-型', { timeout: 9000 }); await p.locator('.kt-型 > button:first-child', { hasText: '白い紙' }).click(); await 待(1500); await p.locator('.kt-作る').click(); await 待(3000);
      await p.locator('.sg-段 button[title="絵を足す"]').filter({ visible: true }).first().click(); await p.locator('.部-選びの品', { hasText: '絵を描く' }).first().click(); await p.waitForSelector('.cr-描', { timeout: 9000 }); await p.locator('.cr-描 .ボ列-ボ[data-他]').click(); await 待(200); await p.locator('.cr-描 button', { hasText: '書庫の絵' }).first().click(); await 待(1800); await 軽く(写('朝の道.png')); await p.locator('.sk-選び帯 [data-渡す="作業場"]').click(); await 待(2500);
      見る(N + 'チラシ: 書庫で選んだ絵は 描く面の参考へ入り、欄には残らない', await p.locator('.cr-描 .sn-品').count() === 1 && !(await 盆('作業場')).length, [await p.locator('.cr-描').innerText().catch(() => '無い'), await 盆('作業場')]); await 写す('8チラシ'); }
    見る(N + 'まちがいなし・⚠ 配線 なし', !誤.length && !(await p.evaluate(() => /⚠ 配線/.test(document.body.innerText))), 誤.concat(await p.evaluate(() => { const e = [...document.querySelectorAll('button,div,span')].find(x => /^⚠ 配線/.test(x.textContent.trim()) && !x.hidden); if (!e) return ''; e.click(); return new Promise(ok => setTimeout(() => ok(document.body.innerText.slice(-600)), 500)); })));
    await ctx.close();
  }
  await b.close(); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.log('❌ 止まった: ' + String(e && e.stack || e).slice(0, 900)); process.exit(1); });
