// 預かりを返す試し（12-28 頼まれた事: どの入力欄でも頼みを断らず受けとり、できたら 頼んだ画面に返す）
//   使い方: NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/預かりを返す試し.js [写す先か -] [幅の名: スマホ|パソコン] [組: 部屋|確認]（分けて同時に走らせると早い）
//   見る物: チャット（ヒナタ）・雑談・招待・確認モード から その場でできない頼みを1つずつ → 話す係への手紙（言葉・絵・見ていた画面）→ お知らせ → 頼んだ所に出る・離れていたら押して戻る。相談 は セツナへ
//   作業場は 作業場の試し.js と 作業場の預かりの試し.js。にせの門だけ（本物の宿・鍵・AI には触らない）
const fs = require('fs'), os = require('os'), path = require('path'), cp = require('child_process'), 根 = process.env.ROOT || path.resolve(__dirname, '..', '..'), 写 = process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : '', 幅だけ = process.argv[3] || '', 組 = process.argv[4] || '', { chromium } = require('playwright'), 待 = ms => new Promise(f => setTimeout(f, ms)), 芯 = require('../塊/作業場の預かり.js');
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + String(JSON.stringify(補)).slice(0, 700))); };
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml' };
// 係の道具（sagyouba-no-dougu/預かり.js）を そのまま動かす。箱は にせの所
const 倉 = fs.mkdtempSync(path.join(os.tmpdir(), 'azukari-')), 箱 = path.join(倉, '箱'), 棚 = 倉; fs.mkdirSync(path.join(箱, '知らせ'), { recursive: true }); fs.mkdirSync(path.join(倉, '資料室', '作業場'), { recursive: true }); fs.mkdirSync(path.join(倉, '土台'));
fs.writeFileSync(path.join(倉, '土台', '台帳.json'), JSON.stringify({ 場所: { 'loc-本館の箱': { 道: '箱' } } }));
const 係 = (手, 札, ひと) => { const r = cp.spawnSync(process.execPath, [path.join(根, 'sagyouba-no-dougu', '預かり.js'), 手, 札].concat(ひと ? ['--ひとこと', ひと] : []), { encoding: 'utf8', env: Object.assign({}, process.env, { YADO_TANA: 棚 }) }); if (r.status) 見る('係の道具 ' + 手, false, r.stderr + r.stdout); };
const 知らせたち = () => fs.readdirSync(path.join(箱, '知らせ')).map(f => JSON.parse(fs.readFileSync(path.join(箱, '知らせ', f), 'utf8')));
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox'] });
  for (const [名, w, h] of [['スマホ', 390, 800], ['パソコン', 1280, 800]]) { if (幅だけ && 幅だけ !== 名) continue;
    fs.readdirSync(path.join(箱, '知らせ')).forEach(f => fs.renameSync(path.join(箱, '知らせ', f), path.join(倉, f)));
    const 手紙 = [], 話 = [], 指 = w < 900; let ヒナタ = '', 雑談 = '', 招待 = '';
    const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: 指, isMobile: 指, serviceWorkers: 'block' }), p = await c.newPage(), 誤 = []; p.setDefaultTimeout(8000); p.on('pageerror', e => 誤.push(String(e).slice(0, 200)));
    await p.route(/.*/, async r => { const q = r.request(), u = new URL(q.url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname), 体 = q.postData() || '';
      if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } }); if (道 === '/_kotae') return r.fulfill({ json: { 値: {}, 答え: [], 帳: [], 行々: [], 今: 1 } });
      if (道 === '/_uchiwake') return r.fulfill({ json: { 無: true } });
      if (道 === '/_shoutai') { const d = JSON.parse(体); return r.fulfill({ json: d.様子 ? { 子: { 'GPT-OSS': { 残り: 80 }, Qwen: { 残り: 80 }, Gemma: { 残り: 294 } } } : { 子: d.子, 文: 招待, 残り: 90 } }); }
      if (道 === '/_saki') { const 組 = u.searchParams.get('塊') + '/' + u.searchParams.get('する'), d = JSON.parse(体 || 'null') || {};
        if (/引き出しの知らせ/.test(組)) return r.fulfill({ json: { 知らせ: 知らせたち() } }); if (/預けた手紙/.test(組)) { 手紙.push(JSON.stringify(d)); return r.fulfill({ json: { 受けた: true, 答え: { id: '20261222-1200' + String(10 + 手紙.length) + '-abcd' } } }); }
        if (組 === 'チャット/話す') { 話.push(d); return r.fulfill({ json: { 文: d.子 === 'ヒナタ' ? ヒナタ : 'うん', だれ: d.子 || '愛莉' } }); }
        if (組 === 'チャット/みんな') { 話.push(d); return r.fulfill({ json: { 台本: [], 文: 雑談, だれ: '愛莉' } }); } }
      if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
      let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); let t = fs.readFileSync(f);
      if (/塊[\\/]預かり\.js$/.test(f)) t = String(t).replace('}, function (道具) {', '}, function (道具) { window.__道 = 道具;'); if (/話の帳\.js$/.test(f)) t = String(t).replace('道具.話.預ける(Object.freeze({', 'window.__話 = 道具.話; 道具.話.預ける(Object.freeze({');
      if (/塊[\\/]チャット\.js$/.test(f)) t = String(t).replace('var 確認元 = null;', 'var 確認元 = null; window.__見に = function () { 知らせの時 = 0; お知らせを見る(); }; window.__送 = function (n, 文, 荷) { 窓を開く(n); 送る(文, 荷 || []); };');
      return r.fulfill({ body: t, contentType: 型[path.extname(f)] || 'application/octet-stream' }); });
    await p.goto('https://yado.test/chat-koe/', { timeout: 60000 }); await p.waitForFunction(() => window.__話 && window.__道 && window.__見に && document.querySelector('.土台-灯'), null, { timeout: 40000 }); await 待(2000);
    const 行々 = () => p.evaluate(() => __話.全部().map(x => ({ id: x.id, だれ: x.だれ, 文: x.文, 部屋: x.部屋, 宛先: x.宛先 }))), なるまで = async f => { let v; for (let i = 0; i < 28; i++) { v = await f(); if (v) return v; await 待(250); } return v; };
    const 札の = t => (/預かり\.js できた \\+"([^"\\]+)\\+"/.exec(t) || [])[1], 部屋へ = async n => { await p.evaluate(() => { __道.画面.話すを開く(true); __道.画面.ページを見せる('チャット'); }); await 待(400); await p.evaluate(() => { const m = [...document.querySelectorAll('.ch-頭の戻る')].find(e => e.offsetParent); if (m) m.click(); }); await 待(250); await p.evaluate(n => { const e = [...document.querySelectorAll('.ch-部屋の行')].find(e => e.getAttribute('data-部屋') === n); if (e) e.click(); }, n); await 待(500); };
    const 打つ = async t => { const 欄 = p.locator('.nyu-欄:visible').last(); await 欄.fill(t); await p.locator('.nyu-送:visible').last().click(); };
    const 見える = t => p.evaluate(t => { const 出 = e => e.getClientRects().length > 0; return [...document.querySelectorAll('.awa,.ch-確認')].some(e => 出(e) && e.textContent.includes(t)); }, t), 札押す = t => p.evaluate(t => { const e = [...document.querySelectorAll('body *')].filter(e => e.children.length === 0 && e.getClientRects().length && e.textContent.includes(t) && /押すと戻るよ/.test(e.textContent)).pop(); if (!e) return false; e.click(); return true; }, t);
    const 通す = async (所, 言, 前手, 入れ, 戻った, 検) => { const N = 名 + ' ' + 所 + ': ', 数 = 手紙.length; await 前手(); await 入れ(言);
      const 便 = await なるまで(() => 手紙.slice(数).find(t => /⚙【画面の預かり】/.test(t))); 見る(N + '断らず 話す係へ手紙が行く（言葉ごと）', !!便 && 便.includes(言), [手紙.slice(数), (await 行々()).slice(-4), 誤]); if (!便) { if (写) await p.screenshot({ path: path.join(写, 名 + '_' + 所 + '_0.png') }); return; } if (検) 検(便, N);
      const 札 = 札の(便), 番 = (札 || '').split('｜')[0], u = await なるまで(async () => (await 行々()).find(x => x.id === 番 + '-u')); 見る(N + '「渡したよ」が その部屋に出る', !!u && /📮/.test(u.文) && await なるまで(() => 見える('渡したよ')), [札, u]); await p.evaluate(() => 0); if (写) await p.screenshot({ path: path.join(写, 名 + '_' + 所 + '_1.png') });
      係('始める', 札); await p.evaluate(() => __見に()); 見る(N + '始めたら「今やってるよ」', !!(await なるまで(async () => (await 行々()).some(x => x.id === 番 + '-u' && /今やってる/.test(x.文)))), (await 行々()).slice(-3));
      // 離れる
      await p.evaluate(() => { __道.画面.話すを開く(true); }); await 部屋へ('愛莉'); const 答 = 所 + 'の答えはこれだよ'; await 待(20); 係('できた', 札, 答); await p.evaluate(() => __見に());
      const d = await なるまで(async () => (await 行々()).find(x => x.id === 番 + '-d')); 見る(N + '返しが 頼んだ部屋に入る', !!d && d.文.includes(答) && d.部屋 === u.部屋, d); 見る(N + 'お知らせを押す', !!(await なるまで(() => 札押す(答))), 0); await 待(900);
      見る(N + '頼んだ所に戻って 答えが見える', !!(await なるまで(async () => (await 戻った()) && (await 見える(答)))), [await 戻った(), await 見える(答)]); if (写) await p.screenshot({ path: path.join(写, 名 + '_' + 所 + '_2.png') });
      await p.evaluate(() => __見に()); await 待(400); 見る(N + '返しは1つだけ', (await 行々()).filter(x => x.文.includes(答)).length === 1, 0); return 札; };
    const 題 = n => () => p.evaluate(n => [...document.querySelectorAll('.ch-右,.ch-外,.zd-面,[data-外]')].some(e => e.getClientRects().length && e.textContent.includes(n)), n);

    if (組 !== '確認') {
    ヒナタ = 'いいね、渡しておくね。\n〔頼む｜棚の一覧を作る〕'; await 通す('チャット', '棚の一覧を作ってほしいな', () => 部屋へ('ヒナタ'), 打つ, 題('ヒナタ'), (t, N) => 見る(N + 'まとめは参考・お金と公開の決まりが付く', /参考だけ/.test(t) && /お金・注文/.test(t), t));
    見る(名 + ': 印は画面に出ない', !(await 行々()).some(x => /〔/.test(x.文)), 0);
    ヒナタ = 'また話そう'; 話.length = 0; await p.evaluate(() => __送('ヒナタ', '元気？')); await なるまで(() => 話.length); 見る(名 + ': 返った行は ヒナタへの前の話に入れない', 話.length && !JSON.stringify(話).includes('答えはこれだよ') && !JSON.stringify(話).includes('渡したよ'), 話);
    const 前 = 手紙.length; await p.evaluate(() => __送('ヒナタ', 'これ何の花か見て', [{ 名前: 'a.png', 型: 'image/png', b64: 'iVBORw0KGgo=' }])); const 絵便 = await なるまで(() => 手紙.slice(前).find(t => /画面の預かり/.test(t))); 見る(名 + ': 絵つきは すぐ渡る（絵ごと）', !!絵便 && 絵便.includes('iVBORw0KGgo=') && /1つ（この手紙に付いている）/.test(絵便), [手紙.slice(前).map(t => t.slice(0, 900)), 誤]);
    雑談 = '【愛莉】: うん、渡しておくね♪\n〔頼む｜お店の表〕'; await 通す('雑談', 'お店の表を作ってほしいな', () => 部屋へ('雑談'), 打つ, 題('雑談'));
    招待 = '宿の子に渡しておくよ。\n〔頼む｜献立の表〕'; await 通す('招待', '献立の表を作ってほしいな', () => 部屋へ('Qwen'), 打つ, 題('Qwen'));
    }
    if (組 !== '部屋') {
    // 確認モード: 絵の窓を見ながら ヒナタへ
    ヒナタ = '渡しておくね。\n〔頼む｜額ぶちを足す〕'; const 確認 = () => p.evaluate(() => document.documentElement.hasAttribute('data-確認') && [...document.querySelectorAll('.土台-ページ[data-窓]')].some(e => !e.hidden && e.getAttribute('data-ページ') === 'お絵かき'));
    await 通す('確認モード', '絵に額ぶちを足せるようにしてほしいな', async () => { await 部屋へ('ヒナタ'); await p.evaluate(() => { __道.画面.話すを開く(false); __道.画面.ページを見せる('お絵かき'); }); await なるまで(確認); await 待(600); }, 打つ, 確認, (t, N) => 見る(N + '見ていた画面が 一緒に行く', /見ていた画面と選んでいた所: [^\\]*絵/.test(t), t));
    await p.evaluate(() => { document.querySelectorAll('.土台-ページ[data-窓]:not([hidden]) .wk-閉').forEach(e => e.click()); }); await 待(500);
    // 大きい開発 → セツナへ
    const 前2 = 手紙.length; ヒナタ = '〔相談｜家計簿の新しい画面〕'; await p.evaluate(() => { __道.画面.話すを開く(true); __送('ヒナタ', '家計簿の新しい画面を作ってほしいな'); });
    const 相 = await なるまで(() => 手紙.slice(前2).find(t => /画面の預かり/.test(t))); 見る(名 + ': 大きい開発は「セツナと相談しよっか」と返して セツナへ', !!相 && /セツナ/.test(相) && !/始める "/.test(相) && (await 行々()).some(x => /これはセツナと相談しよっか/.test(x.文)), [相, (await 行々()).slice(-3)]);
    // 話す係が 開発だと気づいた時
    ヒナタ = '渡すね\n〔頼む｜表〕'; const 前3 = 手紙.length; await p.evaluate(() => __送('ヒナタ', '売上の表を作ってほしいな')); const 便3 = await なるまで(() => 手紙.slice(前3).find(t => /画面の預かり/.test(t))); if (便3) { const 前4 = 手紙.length; 係('相談', 札の(便3), '売上の画面を1から'); await p.evaluate(() => __見に()); 見る(名 + ': 係の「相談」でも セツナへ回る', !!(await なるまで(() => 手紙.slice(前4).find(t => /売上の画面を1から/.test(t)))), 手紙.slice(前4)); } else 見る(名 + ': 係の相談の前', false, 0);
    }
    見る(名 + ': まちがい・配線の⚠ なし', !誤.length && !(await p.evaluate(() => { const e = document.querySelector('.土台-警告'); return e && !e.hidden; })), [誤, await p.evaluate(() => { const e = document.querySelector('.土台-警告'); return e && e.textContent + e.title; })]); await c.close();
  }
  await b.close(); console.log(落ち ? '❌ ' + 落ち + 'こ 落ちた' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.error('❌ ' + e.stack); process.exit(1); });
