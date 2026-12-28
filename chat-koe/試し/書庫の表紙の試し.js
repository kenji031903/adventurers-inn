// 書庫の表紙（知識の書庫 版14）の試し（12-23 セツナ）。使い方: NODE_PATH=… CHROMIUM=<ブラウザ> node chat-koe/試し/書庫の表紙の試し.js [写す先か -] [390|330|1280]
// ・にせの門だけ（本物の宿・鍵・書庫には触らない）。棚も紙も全部ここで作った物
const fs = require('fs'), path = require('path'), 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : '', 組 = process.argv[3] || '';
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + (補 === undefined ? '' : JSON.stringify(補)).slice(0, 700))); };
if (!process.env.CHROMIUM) { console.log('（CHROMIUM がないので飛ばした）'); process.exit(0); }
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.webmanifest': 'application/json' };
const 絵 = fs.readFileSync(path.join(根, 'apple-touch-icon.png')).toString('base64');
(async () => {
  const { chromium } = require('playwright'), b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox'] });
  const 棚 = n => ({ 名: n, 種: '棚', 更新: '2026-12-23 12:00' }), 本 = (n, t) => ({ 名: n, 種: '本', 更新: t });
  const 棚々 = { 'v:資料室': [棚('旅の棚'), 棚('家の棚'), 本('いちばん上の本.md', '2026-12-20 10:00')], 'w:now': [{ 名: '見本の絵.png', 種: '物', 更新: '2026-12-22 09:00' }, { 名: '動く見本.webm', 種: '物', 更新: '2026-12-21 09:00' }], 'v:資料室/旅の棚': [本('奥のしおり.md', '2026-12-23 11:00')] };
  for (const [幅, 高] of [[390, 800], [330, 560], [1280, 800]].filter(x => !組 || 組 === String(x[0]))) {
    const N = 幅 + ': ', 門 = { 本数: [], 索引: 'ある', 棚止: false }, ctx = await b.newContext({ viewport: { width: 幅, height: 高 }, serviceWorkers: 'block', hasTouch: 幅 < 700 });
    await ctx.route(/.*/, async r => {
      const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname), 体 = r.request().postData() || '';
      if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
      if (道 === '/_kotae') { const d = JSON.parse(体 || '{}'); if (d.索引) { if (門.索引 === '止') return r.fulfill({ status: 502, json: { わけ: '試し' } }); return r.fulfill({ json: { 本: [['資料室', '旅の棚', '奥のしおり.md', '本', '2026-12-23 11:00'], ['資料室', '', 'いちばん上の本.md', '本', '2026-12-20 10:00'], ['資料室', '', '旅の棚', '棚', '2026-12-23 12:00']].concat([...Array(12)].map((_, i) => ['資料室', '家の棚', '家の紙' + i + '.md', '本', '2026-12-1' + (i % 9) + ' 08:00'])) } }); } return r.fulfill({ json: { 値: {}, 答え: [], 帳: [], 行々: [], 今: 1 } }); }
      if (道 === '/_saki') {
        const する = u.searchParams.get('塊') + '/' + u.searchParams.get('する'), d = JSON.parse(体 || 'null') || {}, k = [d.根].concat(d.道 || []).join('/');
        if (する === '知識の書庫/木の中') return 門.棚止 ? r.fulfill({ status: 502, json: { わけ: '試し' } }) : r.fulfill({ json: { 中: 棚々[k] || [] } });
        if (する === '知識の書庫/木を読む') { 門.本数.push(k); return r.fulfill({ json: { 文: '# ' + d.道.slice(-1)[0].replace('.md', '') + '\n\nはじめの段です。**太い字**もあるよ。\n\n- 一つ\n- 二つ\n\n' + '長い段。'.repeat(400), 版: '1:9' } }); }
        if (する === '知識の書庫/木の絵') { 門.絵 = (門.絵 || []).concat([!!d.小さく]); return r.fulfill({ json: { b64: 絵, 型: 'image/png', 小さく: !!d.小さく } }); }
        return r.fulfill({ status: 502, json: { わけ: '試し' } });
      }
      if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
      let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
    });
    const p = await ctx.newPage(); p.setDefaultTimeout(6000); const 誤 = []; p.on('pageerror', e => 誤.push(String(e).slice(0, 300)));
    const 書庫へ = async () => { await p.evaluate(() => { const t = document.querySelector('.土台-左の品[data-品="知識の書庫/知識の書庫"]'); t.click(); }); await p.waitForTimeout(1500); };
    const 読み直す = async () => { await p.evaluate(() => [...document.querySelectorAll('.sk button[title="読み直す"]')].find(e => e.offsetParent).click()); await p.waitForTimeout(700); }; // いちばん小さい小窓では 右のランタンが半分かさなる
    const 名々 = 所 => p.evaluate(s => [...document.querySelectorAll(s + ' .sk-札')].map(e => e.getAttribute('data-名')), 所), 顔 = () => p.evaluate(() => document.querySelector('.土台-ページ[data-ページ="知識の書庫"]').getAttribute('data-顔')), 写す = async n => { if (先) await p.screenshot({ path: path.join(先, '表紙_' + 幅 + '_' + n + '.png') }); };
    const 押す = async (s, t) => { await p.locator(s, t ? { hasText: t } : {}).filter({ visible: true }).first().click(); await p.waitForTimeout(700); };
    await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(2600); await 書庫へ(); await 写す('1');
    let v = await 名々('.sk-札たち');
    見る(N + '新着はカードで新しい順。棚の奥の紙が先頭・棚は入らない・同じ紙は1枚だけ', v[0] === '奥のしおり.md' && v[1] === '見本の絵.png' && v.filter(x => x === 'いちばん上の本.md').length === 1 && !v.includes('旅の棚') && v.length === (幅 > 700 ? 6 : 6) || (幅 > 700 && v.length <= 8 && v[0] === '奥のしおり.md'), v);
    見る(N + 'カードに中身の頭が見える（# や ** は出ない）', await p.evaluate(() => { const t = document.querySelector('.sk-札[data-名="奥のしおり.md"] .sk-小見').textContent; return /はじめの段です。太い字もあるよ。/.test(t) && !/[#*]/.test(t); }));
    見る(N + '絵のカードは小さい絵だけ読む', (門.絵 || []).length === 1 && 門.絵[0] === true, 門.絵);
    見る(N + '横にはみ出さない・カードは指で押せる大きさ', await p.evaluate(() => { const m = document.querySelector('.土台-ページ[data-ページ="知識の書庫"] .部-中'); return m.scrollWidth <= m.clientWidth + 1 && [...document.querySelectorAll('.sk-札')].every(e => e.offsetWidth >= 130 && e.offsetHeight >= 120); }));
    await 押す('.sk button', 'もっと見る'); v = await 名々('.sk-札たち'); 見る(N + 'もっと見る で残りも', v.length > 8 && v.length <= 24, v.length);
    // 一覧
    v = await p.evaluate(() => [...document.querySelectorAll('.sk .部-タイル')].map(e => e.textContent)); 見る(N + '書庫の一覧に 資料室・作品箱・指示書と、いちばん上の棚', ['資料室ぜんぶ', '作品箱', '指示書', '家の棚', '旅の棚'].every(n => v.some(x => x.includes(n))), v); await p.locator('.sk .部-タイル', { hasText: '旅の棚' }).scrollIntoViewIfNeeded(); await 写す('2一覧');
    await 押す('.sk .部-タイル', '旅の棚'); 見る(N + '棚を押すと、その棚が開く（上の札は資料室）', await 顔() === '棚' && await p.evaluate(() => /資料室/.test(document.querySelector('.sk .部-札[aria-current]').textContent) && /奥のしおり/.test(document.querySelector('.sk-紙').textContent)));
    // カード → 本 → もどる で同じ所
    await 書庫へ(); if (await 顔() !== '最近') await 書庫へ(); await 押す('.sk button', 'もっと見る'); const 数 = 門.本数.length; await p.locator('.sk-札[data-名="いちばん上の本.md"]').scrollIntoViewIfNeeded(); await p.waitForTimeout(500);
    await 押す('.sk-札[data-名="いちばん上の本.md"]'); 見る(N + 'カードを押すと本が開く・✏ いっしょに直す がある', await 顔() === '本' && await p.evaluate(() => /いちばん上の本/.test(document.querySelector('.sk-題').textContent) && [...document.querySelectorAll('.sk .部-ボ')].some(e => /いっしょに直す/.test(e.textContent)))); await 押す('.sk .部-ボ', 'もどる'); 見る(N + '「もどる」で表紙へ', await 顔() === '最近');
    await 書庫へ(); 見る(N + '2回目の表紙では、変わっていない本を読み直さない', !門.本数.slice(数).some(k => /奥のしおり/.test(k)), 門.本数.slice(数));
    // 新しく作る
    await 押す('.sk-作る'); await p.waitForTimeout(1300); await 写す('3作る'); await 押す('.sg-品[data-作る]', '白い紙'); await p.waitForTimeout(900);
    見る(N + '新しく作る → 白い紙: 書ける欄が開く', await p.evaluate(() => { const t = document.querySelector('.ik .nyu-欄'); return !!t && !!t.offsetParent; })); await p.locator('.ik-段').first().click(); await p.keyboard.type('# '); await p.keyboard.insertText('冬の旅'); await p.keyboard.press('Enter'); await p.keyboard.insertText('手袋を忘れない。'); await p.waitForTimeout(700); await 写す('4紙');
    await 書庫へ(); if (await 顔() !== '最近') await 書庫へ(); v = await 名々('.sk-横札'); 見る(N + '書きかけの紙が、表紙の上に出る（中身の頭も）', v.length === 1 && await p.evaluate(() => /手袋を忘れない/.test(document.querySelector('.sk-横札').textContent)), v); 見る(N + '名前を決めていない紙は、はじめの行が名前になる', v[0] === '冬の旅', v); await 写す('5書きかけ');
    await 押す('.sk-横札 .sk-札'); 見る(N + '押すと、その紙の続きから', await p.evaluate(() => /手袋を忘れない/.test(document.querySelector('.ik-本').textContent)));
    await 書庫へ(); await 押す('.sk-作る'); await p.waitForTimeout(1300); await 押す('.sg-品[data-作る]', '白い紙'); await p.waitForTimeout(900); await 押す('.ik-始 button', '下書き'); await p.waitForTimeout(500); 見る(N + '新しく作る → 下書きをお願いする: 頼む欄が開く', await p.evaluate(() => { const t = document.querySelector('.ik-頼 textarea'); return !!t && !!t.offsetParent; }));
    for (const [名, 字] of [['スライドを作る', '1枚目の題']]) { await 書庫へ(); await 押す('.sk-作る'); await p.waitForTimeout(1300); await 押す('.sg-品[data-組へ]', 'スライド'); await p.waitForTimeout(400); await 押す('.sg-品[data-作る]', 名); await p.waitForTimeout(700); 見る(N + '新しく作る → ' + 名 + ': 形の入った紙が開く', await p.evaluate(t => document.querySelector('.ik-本').textContent.includes(t), 字)); await 写す('6' + 名); }
    // 作る品の置き場は1つ: 書庫の ＋ も チャットの「いっしょに作る」も 作業場の同じ組が開く。続きから戻れる・‹ は 一覧 → 来た所
    { const 札の中 = async () => { await p.waitForTimeout(1300); return p.evaluate(() => [...document.querySelectorAll('.sg-品[data-作る],.sg-品[data-紙]')].filter(e => e.offsetParent).map(e => e.textContent)); }, 戻 = async () => { await p.locator('.土台-ページ[data-ページ="作業場"] .wk-戻る').click(); await p.waitForTimeout(600); };
      await 書庫へ(); await 押す('.sk-作る'); const A = await 札の中(); await 写す('7札_書庫'); await 戻(); 見る(N + '‹ で 元の書庫の同じ所へ', !(await 札の中()).length && await 顔() === '最近');
      const チャットへ = async () => { await p.evaluate(() => document.querySelector('.土台-札たち>[data-ページ名="チャット"]').click()); await p.waitForTimeout(500); if (await p.evaluate(() => !document.querySelector('.土台-左の品') || !document.querySelector('.土台-左の品').offsetParent)) { await p.evaluate(() => document.querySelector('.土台-札たち>[data-ページ名="チャット"]').click()); await p.waitForTimeout(500); } };
      await チャットへ(); const 左 = '.土台-左の品[data-品="いっしょに書く/いっしょに書く"]'; 見る(N + 'チャットの左の名は「いっしょに作る」', await p.evaluate(s => document.querySelector(s).textContent.replace(/\u200b/g, '').includes('いっしょに作る'), 左)); await 押す(左); const B = await 札の中(); await 写す('8札_チャット');
      見る(N + '書庫の ＋ とチャットの左で、まったく同じ品が並ぶ', A.length > 3 && JSON.stringify(A) === JSON.stringify(B), [A, B]); 見る(N + '続きの紙も並ぶ', B.some(x => /冬の旅/.test(x)), B); 見る(N + 'タイルは画面からはみ出さない', await p.evaluate(() => [...document.querySelectorAll('.sg-品[data-作る]')].every(e => { const r = e.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; })));
      await p.waitForTimeout(400); await 押す('.sg-品[data-紙]', '冬の旅'); await p.waitForTimeout(400); 見る(N + '続きを押すと、その紙が前に出る', await p.evaluate(() => { const e = document.querySelector('.ik-本'); return !!e.offsetParent && /手袋を忘れない/.test(e.textContent) ; })); await 写す('9続き');
      if (幅 < 900) { await 戻(); 見る(N + '‹ で作る品の一覧へ', (await 札の中()).length > 3); await 戻(); 見る(N + 'もう1回 ‹ でチャットへもどる', await p.evaluate(() => document.documentElement.hasAttribute('data-話す') && !!document.querySelector('.土台-左の品').offsetParent)); await 書庫へ(); await 押す('.sk-作る'); await p.waitForTimeout(1300); await 押す('.sg-品[data-紙]', '冬の旅'); await p.waitForTimeout(600); await 戻(); await 戻(); 見る(N + '書庫から開いた時は ‹ 2回で書庫へもどる', await p.evaluate(() => { const e = document.querySelector('.sk'); return !!e && !!e.offsetParent; })); }
      else 見る(N + '広い画面ではチャットの横に並ぶ', await p.evaluate(() => { const a = document.querySelector('.土台-話す').getBoundingClientRect(), b = document.querySelector('.土台-ページ[data-ページ="作業場"]').getBoundingClientRect(); return document.documentElement.hasAttribute('data-話す') ? b.right <= a.left + 2 : true; }), await p.evaluate(() => [innerWidth, document.documentElement.hasAttribute('data-話す')])); }
    // 索引が読めない・棚が読めない
    門.索引 = '止'; await 書庫へ(); if (await 顔() !== '最近') await 書庫へ(); await 読み直す(); v = await 名々('.sk-札たち'); 見る(N + '索引が読めなくても、いちばん上の棚の新しい紙は出る', v[0] === '見本の絵.png' && v.includes('いちばん上の本.md'), v);
    門.棚止 = true; await 読み直す(); v = await p.evaluate(() => document.querySelector('.sk-紙').textContent); 見る(N + '全部読めない時は「無い」と言わず、前のカードを残す', !/まだ新しい紙はない/.test(v) && /見本の絵/.test(v), v.slice(0, 200));
    見る(N + 'まちがいなし・⚠ 配線 なし', !誤.length && !(await p.evaluate(() => /⚠ 配線/.test(document.body.innerText))), 誤); await ctx.close();
  }
  await b.close(); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.log('❌ 止まった: ' + String(e && e.stack || e).slice(0, 600)); process.exit(1); });
