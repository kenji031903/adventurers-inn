// 招待したAI（招待の部屋・雑談の ＋お客・円卓の お客の席）の画面の試し（12-23）
// 使い方: NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> [HABA=スマホ] node chat-koe/試し/招待の試し.js [写す先]
// ・にせの門。返事は作り物。本物の宿・鍵・AI には触らない
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] || '';
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.webmanifest': 'application/json' };
let 落ち = 0, 幅名 = ''; function 見る(名, ok, 補) { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 幅名 + ' ' + 名 + (ok ? '' : ' ← ' + JSON.stringify(補 === undefined ? '' : 補).slice(0, 600))); }
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox'] });
  for (const [名, w, h] of [['スマホ', 390, 800], ['小さい小窓', 330, 560], ['パソコン', 1280, 800]].filter(x => !process.env.HABA || x[0] === process.env.HABA)) {
    幅名 = 名; const 帳 = new Map(), 客 = [], みな = [], すぐ = [], 預 = []; let 時計 = Date.now(), 返 = null;
    const ctx = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' });
    const 開く = async () => {
      const p = await ctx.newPage(); p.誤 = []; p.on('pageerror', e => p.誤.push(String(e).slice(0, 200)));
      await p.route(/.*/, async r => {
        const q = r.request(), u = new URL(q.url()); if (u.hostname !== 'yado.test') return r.abort(); const 体 = q.postData() || '';
        if (u.pathname === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
        if (u.pathname === '/_kotae') { const d = JSON.parse(体 || '{}'); if (d.話) { const から = +d.話.から || 0; (d.話.出す || []).forEach(x => 帳.set(x.id, { x, t: ++時計 })); return r.fulfill({ json: { 行々: [...帳.values()].filter(v => v.t > から).map(v => v.x), 今: 時計 + 3000 } }); } return r.fulfill({ json: { 値: {}, 答え: [], 帳: [] } }); }
        if (u.pathname === '/_shoutai') { const d = JSON.parse(体); if (d.様子) return r.fulfill({ json: { 子: { 'GPT-OSS': { 残り: 80 }, Qwen: { 残り: 80 }, Gemma: { 残り: 294 } } } }); 客.push(d); await new Promise(f => setTimeout(f, 300)); return r.fulfill({ json: 返 ? 返(d) : { 子: d.子, 文: d.子 + 'だよ。' + d.場 + 'の返事を1つ。', 残り: 300 } }); }
        if (u.pathname === '/_saki') {
          const 道 = u.searchParams.get('塊') + '/' + u.searchParams.get('する'), d = JSON.parse(体 || 'null') || {};
          if (道 === 'チャット/みんな') { みな.push(d); return r.fulfill({ json: { 台本: [], 文: '【愛莉】: お鍋にしよ〜♪', だれ: '愛莉' } }); }
          if (道 === 'チャット/話す') { すぐ.push(d); return r.fulfill({ json: { 文: /まとめ役/.test(d.本文) ? 'おすすめ: 土曜に行く\n質問: 何時がいい？' : '試しの意見を1つ言うね。', だれ: '愛莉' } }); }
          if (/預けた手紙/.test(道)) { 預.push(d); return r.fulfill({ json: { 受けた: true, 答え: { id: '20261222-120000-abcd' } } }); }
          return r.fulfill({ status: 502, json: { わけ: '試し' } });
        }
        if (u.pathname.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
        let f = path.join(根, decodeURIComponent(u.pathname)); if (/[\\/]$/.test(f)) f += 'index.html';
        if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' });
        return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
      });
      await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(2500);
      await p.evaluate(() => { if (!document.documentElement.hasAttribute('data-話す')) document.querySelector('.土台-灯').click(); }); await p.waitForTimeout(800);
      await p.evaluate(() => { const f = [...document.querySelectorAll('.土台-札')].find(e => /チャット/.test(e.textContent)); if (f) f.click(); }); await p.waitForTimeout(400); return p;
    };
    const 写す = async (p, n) => { if (先) await p.screenshot({ path: path.join(先, 名 + '_' + n + '.png') }); };
    const 字 = (p, q) => p.evaluate(q => [...document.querySelectorAll(q)].filter(e => e.offsetParent !== null).map(e => e.textContent.trim()), q);
    const 戻る = p => p.evaluate(() => { const m = [...document.querySelectorAll('.ch-頭の戻る')].find(e => e.offsetParent); if (m) m.click(); });
    const 部屋へ = async (p, n) => { await 戻る(p); await p.waitForTimeout(150); await p.evaluate(n => { const e = document.querySelector('.ch-部屋の行[data-部屋="' + n + '"]'); if (e) e.click(); }, n); await p.waitForTimeout(350); };
    const 話す = async (p, 面, t, 待) => { await p.locator(面 + ' .nyu-欄:visible').first().fill(t); await p.locator(面 + ' .nyu-送:visible').first().click(); await p.waitForTimeout(待 || 900); };
    const 泡 = (p, 面) => p.evaluate(面 => [...document.querySelectorAll(面 + ' .ch-列 .awa')].map(e => e.getAttribute('data-名') + ':' + e.querySelector('.awa-文').textContent), 面);
    const 重なり = (p, 面) => p.evaluate(面 => { const m = document.querySelector(面), 欄 = m.querySelector('.nyu').getBoundingClientRect(), 棒 = document.querySelector('.土台-札たち').getBoundingClientRect(), 頭 = m.querySelector('.ch-外頭,.bk-頭'), 主 = m.querySelector('.ch-列,.bk-巻き').getBoundingClientRect(); const 重 = (a, b) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1; return { だめ: 重(欄, 棒) || 欄.bottom > innerHeight + 1 || m.scrollWidth > m.clientWidth + 1 || 頭.scrollWidth > 頭.clientWidth + 1 || 主.height < 60, 頭: [頭.scrollWidth, 頭.clientWidth, Math.round(頭.getBoundingClientRect().height)], 主: Math.round(主.height) }; }, 面);
    let p = await 開く(); 見る('まちがいなし', !p.誤.length, p.誤); const 配 = await p.evaluate(() => { const m = document.body.innerText.match(/⚠ 配線[^\n]*/); return m ? m[0] : ''; }); 見る('⚠ 配線 なし', !配, 配);
    await 戻る(p); await p.waitForTimeout(200); const 行 = await p.evaluate(() => [...document.querySelectorAll('.ch-部屋の行')].map(e => e.getAttribute('data-部屋'))); 見る('一覧に3人がいる', ['GPT-OSS', 'Qwen', 'Gemma'].every(n => 行.includes(n)), 行); const 行字 = await 字(p, '.ch-部屋の行[data-部屋="Qwen"],.ch-部屋の行[data-部屋="GPT-OSS"],.ch-部屋の行[data-部屋="Gemma"]'); 見る('一覧に 名前と中のAIが出る', ['ゴウ中は Qwen', 'ロジ中は GPT-OSS', 'スイ中は Gemma'].every(t => 行字.some(x => x.startsWith(t))), 行字); 見る('顔の絵が3人とも読める', await p.evaluate(() => ['Qwen', 'GPT-OSS', 'Gemma'].every(n => { const m = document.querySelector('.ch-部屋の行[data-部屋="' + n + '"] .顔の丸 img'); return m && m.naturalWidth === 192; }))); await 写す(p, '1一覧');
    // 1対1
    await 部屋へ(p, 'GPT-OSS'); 見る('GPT-OSS の部屋だけが開く', (await 字(p, '.sy-名')).join() === 'ロジ' && /💬 ロジ/.test(await p.evaluate(() => document.body.innerText)) && !/undefined/.test(await p.evaluate(() => document.body.innerText)) && (await p.evaluate(() => [...document.querySelectorAll('.ch-外面,.ch-右')].filter(e => e.offsetParent).length)) === 1); 見る('学習に使われるかが見える所に出る', /中は GPT-OSS（OpenAI）・学習には使われない/.test((await 字(p, '.sy-注')).join()) && /約80回/.test((await 字(p, '.sy-注')).join()), await 字(p, '.sy-注')); await 写す(p, '2空');
    await 話す(p, '.sy-面', 'はじめまして！'); 見る('返事が来る・呼ぶのは1回', (await 泡(p, '.sy-面')).join('|') === 'けんじ:はじめまして！|GPT-OSS:GPT-OSSだよ。1対1の返事を1つ。' && 客.length === 1, [await 泡(p, '.sy-面'), 客]);
    見る('ほかの道は呼ばない', !みな.length && !すぐ.length && !預.length); let 形 = await 重なり(p, '.sy-面'); 見る('重ならない', !形.だめ, 形); 見る('泡の名はロジ', (await 字(p, '.sy-面 .awa-名')).join() === 'ロジ', await 字(p, '.sy-面 .awa-名')); await 写す(p, '3返事');
    await p.locator('.sy-面 .nyu-欄').fill('書きかけ'); await 部屋へ(p, 'Qwen'); 見る('子ごとに別の部屋・書きかけも別', !(await 泡(p, '.sy-面')).length && (await p.locator('.sy-面 .nyu-欄').inputValue()) === ''); await 話す(p, '.sy-面', 'Qwenの得意なことは？'); 見る('Qwen へ GPT-OSS の話は渡らない', 客[1].子 === 'Qwen' && !客[1].前.length, 客[1]);
    await 部屋へ(p, 'GPT-OSS'); 見る('書きかけが戻る', (await p.locator('.sy-面 .nyu-欄').inputValue()) === '書きかけ'); await 話す(p, '.sy-面', '続き'); 見る('前の話が渡る（この部屋の分だけ）', 客[2].前.length === 2 && 客[2].前[1].だれ === 'GPT-OSS' && !/Qwen/.test(JSON.stringify(客[2])), 客[2]);
    返 = () => ({ いっぱい: true, わけ: 'きょうはここまで。無料の分が朝9時に戻ったら、また話せるよ', 残り: 0 }); await 話す(p, '.sy-面', 'もっと'); 見る('使い切り: やさしく出る', /^きょうはここまで/.test((await 字(p, '.zd-様')).join()), await 字(p, '.zd-様')); await 写す(p, '4上限');
    返 = () => ({ 止めた: true, わけ: '仕事の人の話らしい言葉があったので、外のAIには送らなかったよ' }); await 部屋へ(p, 'Gemma'); await 話す(p, '.sy-面', '利用者さんがね'); 見る('止めた時は「もう一度」を出さない', /送らなかった/.test((await 字(p, '.zd-様')).join()) && !/もう一度/.test((await 字(p, '.zd-様')).join()), await 字(p, '.zd-様')); 返 = null;
    // 続けて2通・別の部屋にいる間の返事
    const 前数 = 客.length; await 部屋へ(p, 'Qwen'); await p.locator('.sy-面 .nyu-欄').fill('ひとつ'); await p.locator('.sy-面 .nyu-送').click(); await p.locator('.sy-面 .nyu-欄').fill('ふたつ'); await p.locator('.sy-面 .nyu-送').click(); await p.waitForTimeout(1300); 見る('続けて2通: どちらにも返る・順が崩れない', 客.length - 前数 === 2 && (await 泡(p, '.sy-面')).slice(-4).map(t => t.split(':')[0]).join() === 'けんじ,Qwen,けんじ,Qwen', [客.length - 前数, await 泡(p, '.sy-面')]);
    // 雑談
    await 部屋へ(p, '雑談'); 見る('雑談の頭に ＋お客', (await 字(p, '.zd-客')).length === 1 && !(await 重なり(p, '.zd-面')).だめ, await 重なり(p, '.zd-面')); await p.locator('.zd-客').click(); await p.waitForTimeout(250); await p.locator('.部-選びの品', { hasText: 'スイ' }).click(); await p.waitForTimeout(200); 見る('選ぶと @スイ が入る', /^@スイ /.test(await p.locator('.zd-面 .nyu-欄').inputValue()));
    客.length = 0; みな.length = 0; await 話す(p, '.zd-面', '@スイ 今夜なに食べる？', 1500); 見る('お客だけ呼んだら お客だけ答える', 客.length === 1 && !みな.length && (await 泡(p, '.zd-面')).slice(-1)[0] === 'Gemma:Gemmaだよ。雑談の返事を1つ。', [客.length, みな.length, await 泡(p, '.zd-面')]);
    await 話す(p, '.zd-面', '愛莉とロジはどう思う？', 3200); 見る('宿の子とお客が一緒に返す', (await 泡(p, '.zd-面')).slice(-2).map(t => t.split(':')[0]).join() === '愛莉,GPT-OSS', await 泡(p, '.zd-面')); 見る('宿の子に 旅の3人の名が伝わる', みな.length && /ゴウ＝口の悪い斧使い/.test(JSON.stringify(みな[0])) && /【スイ】: Gemmaだよ/.test(JSON.stringify(みな[0])), みな[0]); 見る('雑談の頼みは 宿の入口の決まりに収まる', みな.length === 1 && みな[0].前.length <= 12 && みな[0].前.every(x => x.文.length <= 500), みな.map(x => x.前.length));
    客.length = 0; await 話す(p, '.zd-面', 'ロジックとスイーツとスイッチの話、おやすみ', 1800); 見る('呼ばない時は お客を呼ばない', !客.length); await 写す(p, '5雑談');
    見る('お客に 1対1の話は渡らない', !/はじめまして|ふたつ/.test(JSON.stringify(客)));
    // 円卓
    await 部屋へ(p, '円卓'); 見る('はじめは お客なし・席は6つ', (await p.evaluate(() => [...document.querySelectorAll('.bk-席')].filter(e => e.offsetParent).length)) === 6); await p.locator('.et-面 .bk-頭 button', { hasText: 'お客なし' }).click(); await p.waitForTimeout(250); await p.locator('.部-選びの品', { hasText: 'ゴウ' }).click(); await p.waitForTimeout(250); 見る('席の名はゴウ', (await 字(p, '.bk-名')).includes('客・ゴウ'), await 字(p, '.bk-名'));
    見る('席が7つに増える', (await p.evaluate(() => [...document.querySelectorAll('.bk-席')].filter(e => e.offsetParent).length)) === 7); 形 = await 重なり(p, '.et-面'); 見る('円卓の頭がはみ出さない', !形.だめ, 形); await 写す(p, '6円卓');
    const 席重 = await p.evaluate(() => { const L = [...document.querySelectorAll('.bk-席')].filter(e => e.offsetParent).map(e => e.querySelector('.bk-顔').getBoundingClientRect()); const 部 = document.querySelector('.bk-部屋').getBoundingClientRect(), 名 = [...document.querySelectorAll('.bk-名')].filter(e => e.offsetParent).map(e => e.getBoundingClientRect()); if (名.some(a => a.left < 部.left - 4 || a.right > 部.right + 4)) return true; return L.some((a, i) => L.some((b, j) => i < j && a.left < b.right - 2 && b.left < a.right - 2 && a.top < b.bottom - 2 && b.top < a.bottom - 2)); }); 見る('席の顔が重ならない', !席重);
    客.length = 0; すぐ.length = 0; await 話す(p, '.et-面', '土曜の過ごし方', 1000); await 話す(p, '.et-面', 'のんびりしたい', 1200); await p.locator('.et-面 [aria-label="まとめて"]').click(); await p.waitForTimeout(1000); 見る('お客も2回意見を出す・渡るのはこの会議の中身だけ・まとめにも入る', 客.length === 2 && 客[0].本文 === '土曜の過ごし方' && !客[0].前.length && /のんびりしたい/.test(JSON.stringify(客[1].前)) && !/はじめまして|ふたつ/.test(JSON.stringify(客)) && /お客の意見・ゴウ/.test(すぐ[すぐ.length - 1].本文) && /土曜に行く/.test((await 字(p, '.et-面 .bk-巻物')).join()), [客, すぐ.length]); await p.evaluate(() => { const e = document.querySelector('.bk-札[data-色="客"]'); if (e) e.scrollIntoView(); }); await 写す(p, '7円卓の意見');
    // さがす・ほかの部屋へ混ざらない・開き直し
    await 戻る(p); await p.waitForTimeout(200); await p.locator('.ch-さがす').fill('得意なこと'); await p.waitForTimeout(500); await p.locator('.ch-探しの行').first().click(); await p.waitForTimeout(400); 見る('さがして Qwen の部屋が開く', (await 字(p, '.sy-名')).join() === 'ゴウ'); await 戻る(p); await p.waitForTimeout(150); await p.locator('.ch-さがす').fill(''); await p.waitForTimeout(400);
    await 部屋へ(p, '愛莉'); 見る('愛莉の部屋に混ざらない', !(await 字(p, '.ch-右 .awa')).some(t => /はじめまして|Qwen|ゴウ/.test(t))); 預.length = すぐ.length = 0; await 話す(p, '.ch-右', '宿の設定を直して', 1500); 見る('愛莉への頼みに お客の話が入らない', 預.length + すぐ.length > 0 && !/はじめまして|GPT-OSS|Qwen|Gemma|ゴウ/.test(JSON.stringify([預, すぐ])), [預, すぐ]);
    await p.waitForTimeout(1800); 見る('終わりまで まちがいなし', !p.誤.length, p.誤); await p.close(); p = await 開く(); await 部屋へ(p, 'GPT-OSS'); 見る('開き直しても 話が残る', (await 泡(p, '.sy-面')).length >= 4, await 泡(p, '.sy-面')); await ctx.close();
  }
  await b.close(); console.log(落ち ? '❌ 落ちた ' + 落ち + ' 件' : '✅ ぜんぶ通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.error('❌ 止まった', String(e).slice(0, 700)); process.exit(1); });
