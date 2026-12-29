// 声と続きの試し（12-24 けんじ「入力欄が追いかけてくれない」「カーソルがあってるところに」「3、4分で急に声を拾わなくなる」「開き直した時、常に最新に飛ばされる」の戻り止め）
//   使い方: NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/声と続きの試し.js [組: 追|耳|橋|所]
//   にせの門・にせの聞きとり・作り物の話だけ。本物の宿・鍵・AI には触らない
require('./家なし.js'); // 音の元栓: 家をまだ覚えていない宿（前のまま鳴る）で見る
const fs = require('fs'), path = require('path'), 根 = process.env.ROOT || path.resolve(__dirname, '..', '..'), 組 = process.argv.slice(2).find(a => a !== '-') || '', { chromium } = require('playwright');
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + String(JSON.stringify(補)).slice(0, 500))); };
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml' };
const にせの耳 = () => { window.SpeechRecognition = undefined; window.__耳々 = []; window.webkitSpeechRecognition = function () { const r = this; window.__耳々.push(r); window.__耳 = r; r.start = () => { r.動 = true; r.onstart && r.onstart(); }; r.stop = r.abort = () => { if (r.固) { r.動 = false; return; } if (r.動) { r.動 = false; r.onend && r.onend(); } }; r.言う = (t, 決) => { if (!r.動 || r.固) return; const x = [{ transcript: t }]; x.isFinal = !!決; r.onresult({ resultIndex: 0, results: [x] }); }; }; };
const 長文 = n => Array.from({ length: n }, (_, i) => '作り物の返事の' + (i + 1) + '行目。ここは長めに書いてあるよ。').join('\n');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox'] });
  async function 開く(w, h, 仕込み, ctx0) {
    const ctx = ctx0 || await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 700, serviceWorkers: 'block' });
    if (!ctx0) { if (仕込み) await ctx.addInitScript(仕込み); await ctx.route(/.*/, async r => {
      const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname);
      if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } }); if (道 === '/_kotae') return r.fulfill({ json: { 値: {}, 答え: [], 帳: [], 行々: [], 今: 1 } }); if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
      let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); let 体 = fs.readFileSync(f);
      if (/話の帳\.js$/.test(道)) 体 = String(体).replace('道具.話.預ける(Object.freeze({', 'window.__話 = 道具.話; 道具.話.預ける(Object.freeze({');
      return r.fulfill({ body: 体, contentType: 型[path.extname(f)] || 'application/octet-stream' });
    }); }
    const p = await ctx.newPage(); p.誤 = []; p.on('pageerror', e => p.誤.push(String(e).slice(0, 300))); await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(2400);
    p.灯 = async () => { if (!await p.evaluate(() => document.documentElement.hasAttribute('data-話す'))) await p.evaluate(() => document.querySelector('.土台-灯').click()); await p.waitForTimeout(500); };
    p.部屋 = async 名 => { await p.evaluate(名 => { const e = [...document.querySelectorAll('.ch-部屋,[class*=ch-行],[class*=一覧] button')].find(e => e.tagName === 'BUTTON' && e.textContent.includes(名)); if (!e) throw new Error('部屋が無い ' + 名); e.click(); }, 名); await p.waitForTimeout(700); };
    p.一覧へ = async () => { await p.evaluate(() => { const e = [...document.querySelectorAll('.ch-頭の戻る')].find(e => e.getClientRects().length); if (e) e.click(); }); await p.waitForTimeout(500); };
    p.終 = async 名 => { 見る(名 + 'まちがい・配線の⚠ なし', !p.誤.length && !(await p.evaluate(() => { const e = document.querySelector('.土台-警告'); return e && !e.hidden; })), p.誤); await ctx.close(); };
    return p;
  }
  // 欄のカーソルの行が見えているか（写しの箱で測る。塊の計算とは別に、その場で作る。印は幅の無い字: 「|」だと 行がちょうど埋まった時に 印だけ次の行へ落ちて、見えているのに見えないと出た 12-29）
  const 行が見える = T => T.evaluate(e => { const c = getComputedStyle(e), d = document.createElement('div'); d.style.cssText = 'position:absolute;visibility:hidden;left:0;top:0;white-space:pre-wrap;overflow-wrap:break-word;box-sizing:border-box;width:' + e.clientWidth + 'px;font:' + c.font + ';letter-spacing:' + c.letterSpacing + ';line-height:' + c.lineHeight + ';padding:' + c.padding; d.append(e.value.slice(0, e.selectionEnd)); const s = document.createElement('span'); s.textContent = '\u200b'; d.append(s); document.body.append(d); const y = s.offsetTop, h = s.offsetHeight; d.remove(); return { ok: y + 2 >= e.scrollTop && y + h - 4 <= e.scrollTop + e.clientHeight, y, h, 上: e.scrollTop, 見: e.clientHeight, 長: e.value.length }; });

  // ---------- 追: 声の字が見える・カーソルの所に入る
  if (!組 || 組 === '追') for (const [w, h, 名] of [[390, 780, 'スマホ'], [280, 480, '小窓'], [1280, 800, 'パソコン']]) {
    const p = await 開く(w, h, にせの耳), N = '追 ' + 名 + ': '; await p.灯(); await p.部屋('愛莉'); const T = p.locator('.ch-右 .nyu-欄:visible').first(), マ = p.locator('.ch-右 .nyu-マ:visible').first();
    await マ.click(); await p.waitForTimeout(700); const だめ = []; for (let i = 0; i < 14; i++) { await p.evaluate(i => window.__耳.言う('声で入れた長めの文の' + i + '番目だよ、まだ続くよ。', true), i); await p.waitForTimeout(30); const r = await 行が見える(T); if (!r.ok) だめ.push([i, r]); }
    見る(N + '声で14回つづけて入れて、いつも最後の行が見える', !だめ.length && /13番目/.test(await T.inputValue()), だめ[0]);
    await T.evaluate(e => { e.focus(); e.setSelectionRange(3, 3); }); await p.evaluate(() => window.__耳.言う('【ここ】', true)); await p.waitForTimeout(60); let v = await T.inputValue(), r = await 行が見える(T); 見る(N + 'カーソルの所に入る・その行が見える', v.indexOf('【ここ】') === 3 && r.ok, [v.slice(0, 20), r]);
    await p.evaluate(() => window.__耳.言う('【つづき】', true)); await p.waitForTimeout(60); v = await T.inputValue(); 見る(N + '次の声は そのうしろに続く', v.indexOf('【ここ】【つづき】') === 3, v.slice(0, 20));
    await T.evaluate(e => { const k = Math.floor(e.value.length / 2); e.setSelectionRange(k, k); e.blur(); e.scrollTop = 0; }); await p.evaluate(() => window.__耳.言う('【まんなか】', true)); await p.waitForTimeout(60); r = await 行が見える(T); v = await T.inputValue(); const 所 = v.indexOf('【まんなか】') / v.length; 見る(N + '目が離れていても 最後のカーソルの所に入って見える', 所 > .4 && 所 < .6 && r.ok, [所, r]);
    await T.fill(''); await T.click(); await p.keyboard.type(Array.from({ length: 12 }, (_, i) => '手で打つ' + i).join('\n')); await p.waitForTimeout(100); 見る(N + '手で打っても 打った行が見える', (await 行が見える(T)).ok, await 行が見える(T));
    await マ.click(); await p.waitForTimeout(200); await p.終(N);
  }
  if (!組 || 組 === '追') { // ほかの画面の欄（どこでもマイク）: 欄をのせた箱が巻く
    const p = await 開く(390, 780, にせの耳), N = '追 ほかの欄: '; await p.evaluate(() => { const d = document.createElement('div'); d.id = '試'; d.style.cssText = 'position:fixed;left:10px;top:60px;width:340px;height:240px;overflow:auto;background:#fffaf0;z-index:99999'; d.innerHTML = '<textarea style="width:300px;height:900px;font-size:16px;line-height:24px"></textarea>'; document.body.append(d); });
    const T = p.locator('#試 textarea'); await T.tap(); await p.waitForTimeout(400); await p.locator('.dm-玉').tap(); await p.waitForTimeout(700); for (let i = 0; i < 12; i++) await p.evaluate(i => window.__耳.言う('ここは長い紙に声で書いている' + i + '行目の文だよ。', true), i); await p.waitForTimeout(100);
    const r = await p.evaluate(() => { const d = document.querySelector('#試'), t = d.firstChild; return { 巻: d.scrollTop, 字の下: Math.ceil(t.value.length / 18) * 24, 見: d.clientHeight }; }); 見る(N + '長い紙でも 書いている行まで箱が巻く', r.巻 > 0 && (await p.evaluate(() => document.querySelector('#試').scrollTop)) + r.見 >= r.字の下 - 24, r); await p.終(N);
  }

  // ---------- 耳: 途中で黙ってしまった聞きとりを、宿が自分で押し直す（ブラウザの文字起こし）
  if (!組 || 組 === '耳') {
    const p = await 開く(390, 780, にせの耳), N = '耳: '; await p.灯(); await p.部屋('愛莉'); const T = p.locator('.ch-右 .nyu-欄:visible').first(); await p.locator('.ch-右 .nyu-マ:visible').first().click(); await p.waitForTimeout(700);
    await p.evaluate(() => { window.__耳.言う('はじめの話。', true); window.__耳.言う('灰色のまま止まった話', false); window.__耳.固 = true; }); const 前 = await p.evaluate(() => window.__耳々.length); await p.waitForTimeout(23000);
    見る(N + '終わりの知らせも来ないまま黙ったら、押さなくても 新しい聞きとりに替わる', await p.evaluate(前 => window.__耳々.length > 前 && window.__耳.動 && !window.__耳.固, 前), await p.evaluate(() => window.__耳々.length)); 見る(N + '灰色だった字も なくならない', /はじめの話。灰色のまま止まった話/.test(await T.inputValue()), await T.inputValue());
    await p.evaluate(() => { window.__耳々[0].固 = false; window.__耳々[0].動 = true; window.__耳々[0].言う('前の耳の遅れた字', true); window.__耳.言う('戻ってからの話。', true); }); await p.waitForTimeout(100); 見る(N + '続きの声が入る・前の耳の遅れた字は二重に入らない', (await T.inputValue()) === 'はじめの話。灰色のまま止まった話戻ってからの話。', await T.inputValue());
    見る(N + '長く聞いたあとに切れたら、間をあけずに その場で次を聞く', await p.evaluate(() => { window.__耳.動 = false; window.__耳.onend(); return window.__耳.動; })); await p.waitForTimeout(100); 見る(N + '始めてすぐ切れた時は 少しあけてから（回りつづけない）', await p.evaluate(() => { window.__耳.動 = false; window.__耳.onend(); return !window.__耳.動; })); await p.waitForTimeout(500); 見る(N + '少しあけたあと 続いている', await p.evaluate(() => window.__耳.動));
    await p.evaluate(() => { window.__耳.言う('切れ目の灰色', false); window.__耳.動 = false; window.__耳.onend(); }); await p.waitForTimeout(500); 見る(N + '切れて聞き直す時も 灰色の字を入れて、すぐ続ける', /切れ目の灰色$/.test(await T.inputValue()) && await p.evaluate(() => window.__耳.動), await T.inputValue());
    見る(N + '赤く光ったまま（録っている）', (await p.locator('.ch-右 .nyu-マ:visible').first().getAttribute('data-録る')) === '1'); await p.locator('.ch-右 .nyu-マ:visible').first().click(); await p.waitForTimeout(300); const 数 = await p.evaluate(() => window.__耳々.length); await p.waitForTimeout(1500); 見る(N + '止めたら もう聞き直さない', 数 === await p.evaluate(() => window.__耳々.length) && !(await p.evaluate(() => window.__耳.動))); await p.終(N);
  }
  // ---------- 橋: 小窓の文字起こし（目もりのある版・無い版）
  if (!組 || 組 === '橋') for (const 目 of [true, false]) {
    const 仕 = `(() => { window.SpeechRecognition = window.webkitSpeechRecognition = undefined; const 記 = window.__記 = []; window.YadoKomado = { listenStart: () => { 記.push(['始', Date.now()]); clearInterval(window.__拍); window.__詰 = false; ${目 ? "let n = 0; window.__拍 = setInterval(() => { if (!window.__詰 && window.__ykLevel) window.__ykLevel(2 + (n++ % 5)); }, 100);" : ''} }, listenStop: () => { 記.push(['止', Date.now()]); clearInterval(window.__拍); }, speak: () => true, stopSpeak: () => true, getSetting: () => null, getSettings: () => '{}', setSetting: () => true, komadoMode: () => false, micAllowed: () => true, hideOverlay: () => true${目 ? ", micState: () => JSON.stringify({ call: false, silenced: 0, fg: true })" : ''} }; })()`;
    const p = await 開く(360, 640, 仕), N = '橋（目もり' + (目 ? 'あり' : 'なし') + '）: '; await p.灯(); await p.部屋('愛莉'); const T = p.locator('.ch-右 .nyu-欄:visible').first(); await p.locator('.ch-右 .nyu-マ:visible').first().click(); await p.waitForTimeout(700); const 始 = () => p.evaluate(() => window.__記.filter(x => x[0] === '始').length);
    await p.evaluate(() => { __ykHeard('さいしょの話。', true); __ykHeard('まだ決まっていない灰色の長い話', false); }); await p.waitForTimeout(800); await p.evaluate(() => __ykHeard('べつの話', false)); await p.waitForTimeout(100); 見る(N + '決まらないまま次へ移った灰色も 欄に残る', /さいしょの話。まだ決まっていない灰色の長い話$/.test(await T.inputValue()), await T.inputValue());
    await p.evaluate(() => __ykHeard('べつの話だよ。', true)); const n = await 始(); if (目) { await p.waitForTimeout(6000); 見る(N + '音が動いて 静かなだけなら 聞き直さない', await 始() === n, [n, await 始()]); } if (目) { await p.evaluate(() => { clearInterval(window.__拍); window.__拍 = setInterval(() => { if (!window.__詰) window.__ykLevel(-2); }, 100); }); }
    if (目) { const 平n = await 始(); await p.waitForTimeout(9000); 見る(N + '静かで目もりが平らなだけなら、9秒は つかみ直さない', await 始() === 平n, [平n, await 始()]); await p.waitForTimeout(5500); 見る(N + '平らが12秒続いたら 1回だけ つかみ直す', await 始() === 平n + 1, [平n, await 始()]); }
    await p.evaluate(() => { window.__詰 = true; }); await p.waitForTimeout(目 ? 7000 : 21500);
    見る(N + '黙ってしまったら 自分で聞き直す・わけの札は出さない', await 始() > n && !(await p.evaluate(() => [...document.querySelectorAll('.土台-声の札')].some(e => e.getClientRects().length))), [n, await 始()]); await p.evaluate(() => __ykHeard('戻った話。', true)); await p.waitForTimeout(100); 見る(N + '続きが入る', (await T.inputValue()) === 'さいしょの話。まだ決まっていない灰色の長い話べつの話だよ。戻った話。', await T.inputValue());
    if (目) { await p.evaluate(() => { const 元 = window.YadoKomado.listenStart; window.YadoKomado.listenStart = () => { 元(); window.__詰 = true; }; window.__詰 = true; }); await p.waitForTimeout(22000); 見る(N + '聞き直しても だめな時は わけの札を出す', await p.evaluate(() => [...document.querySelectorAll('.土台-声の札')].some(e => e.getClientRects().length && /届いて/.test(e.textContent))), await 始()); }
    await p.locator('.ch-右 .nyu-マ:visible').first().click(); await p.waitForTimeout(400); const m = await 始(); await p.waitForTimeout(6000); 見る(N + '止めたら もう始めない', await 始() === m); await p.終(N);
  }

  // ---------- 所: 開き直したら いちばん新しい所。自分の指で読み返していた所だけ 1時間 覚えている（12-25）
  if (!組 || 組 === '所') for (const [w, h, 名] of [[390, 780, 'スマホ'], [280, 480, '小窓'], [1280, 800, 'パソコン']]) for (const [部屋, 表, 面] of [['開発', '愛莉', '.ch-右 .ch-列'], ['雑談', '雑談', '.zd-列'], ['招待', 'ゴウ', '.ch-外面 .ch-列']]) {
    const N = '所 ' + 名 + '・' + 表 + ': ', p = await 開く(w, h, にせの耳); const 客 = 部屋 === '招待';
    const 入れる = (品, 時差) => p.evaluate(([部屋, 品, 時差, 客]) => { const 部 = 客 ? '招待/Qwen' : 部屋; __話.差し込む(品.map((x, i) => ({ だれ: x[0] === '相' ? (客 ? 'Qwen' : '愛莉') : 'けんじ', 文: x[1], 時: Date.now() - 時差 + i * 1000, 部屋: 部, 写し: 'x' + 時差 + '-' + i }))); }, [部屋, 品, 時差, 客]);
    await 入れる(Array.from({ length: 40 }, (_, i) => [i % 2 ? '相' : '私', i % 2 ? i + '番の返事。' + 長文(6) : i + '番の話']), 6e6); await p.waitForTimeout(300); await p.灯(); await p.部屋(表); await p.waitForTimeout(1500);
    const 様 = () => p.evaluate(面 => { const L = [...document.querySelectorAll(面)].find(e => e.clientHeight > 0); const t = L.getBoundingClientRect().top; const e = [...L.querySelectorAll('.awa[data-id]')].find(e => e.getBoundingClientRect().bottom > t + 4); return { 下まで: Math.round(L.scrollHeight - L.scrollTop - L.clientHeight), 字: e ? e.textContent.slice(0, 8) : '', ずれ: e ? Math.round(e.getBoundingClientRect().top - t) : 0, 数: L.querySelectorAll('.awa[data-id]').length }; }, 面);
    const 巻く = 量 => p.evaluate(([面, 量]) => { const L = [...document.querySelectorAll(面)].find(e => e.clientHeight > 0); L.dispatchEvent(new Event('wheel')); L.scrollTop += 量; }, [面, 量]);
    let a = await 様(); 見る(N + 'はじめは いちばん下', a.下まで < 80 && a.数 >= 24, a); await 巻く(-1500); await p.waitForTimeout(900); a = await 様(); await p.一覧へ(); if (w > 700) await p.部屋('ミスト'); await p.部屋(表); let c = await 様(); 見る(N + '部屋を出て戻ると 同じ泡の同じ行', a.字 === c.字 && Math.abs(a.ずれ - c.ずれ) < 6 && a.下まで > 300, [a, c]);
    await p.close(); const ctx = p.context(), q = await 開く(w, h, null, ctx); await q.灯(); if (w < 700) { await q.一覧へ(); } await q.部屋(表); await q.waitForTimeout(1200);
    const 様q = () => q.evaluate(面 => { const L = [...document.querySelectorAll(面)].find(e => e.clientHeight > 0); const t = L.getBoundingClientRect().top; const V = [...L.querySelectorAll('.awa[data-id]')], e = V.find(e => e.getBoundingClientRect().bottom > t + 4), 新 = V.find(e => /^新しい返事B/.test(e.textContent)); return { 下まで: Math.round(L.scrollHeight - L.scrollTop - L.clientHeight), 字: e ? e.textContent.slice(0, 8) : '', ずれ: e ? Math.round(e.getBoundingClientRect().top - t) : 0, 新: 新 ? Math.round(新.getBoundingClientRect().top - t) : null, 高: L.clientHeight }; }, 面);
    c = await 様q(); 見る(N + '宿を閉じて開き直しても 同じ所', a.字 === c.字 && Math.abs(a.ずれ - c.ずれ) < 6, [a, c]);
    // 指で動かしてから1時間たったら、いちばん新しい所
    const 戻り = async () => { await q.一覧へ(); if (w > 700) await q.部屋('ミスト'); };
    await q.evaluate(() => { window.__今 = Date.now; Date.now = () => __今() + 3700e3; }); await 戻り(); await q.部屋(表); await q.waitForTimeout(700); c = await 様q(); 見る(N + '読み返してから1時間たったら いちばん新しい所', c.下まで < 80, c); await q.evaluate(() => { Date.now = __今; });
    // 下まで読んで閉じる → 閉じている間に長い返事が2つ → 開くと いちばん新しい返事の頭から
    const 足す = (品, 時差) => q.evaluate(([部屋, 品, 時差, 客, 部名]) => { __話.差し込む(品.map((x, i) => ({ だれ: 客 ? 'Qwen' : '愛莉', 文: x, 時: Date.now() - 時差 + i * 1000, 部屋: 客 ? 部名 : 部屋, 写し: 'n' + 時差 + '-' + i }))); }, [部屋, 品, 時差, 客, '招待/Qwen']);
    await q.evaluate(面 => { const L = [...document.querySelectorAll(面)].find(e => e.clientHeight > 0); L.dispatchEvent(new Event('wheel')); L.scrollTop = L.scrollHeight; }, 面); await q.waitForTimeout(900); await q.一覧へ(); if (w > 700) await q.部屋('ミスト'); await 足す(['新しい返事A。' + 長文(25), '新しい返事B。' + 長文(25)], 5000); await q.waitForTimeout(300); await q.部屋(表); await q.waitForTimeout(900); c = await 様q();
    見る(N + '見ていない間に長い返事が来たら、いちばん新しい返事の頭から読める', c.新 !== null && c.新 >= 0 && c.新 < c.高 * .5 && c.下まで > 200, c);
    // 宿が置いただけの所は覚えない: さわらずに（押すだけでも）閉じて開き直すと、いちばん下
    await q.evaluate(面 => { const L = [...document.querySelectorAll(面)].find(e => e.clientHeight > 0); L.querySelector('.awa[data-id]').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); }, 面); await q.waitForTimeout(900); await 戻り(); await q.部屋(表); await q.waitForTimeout(700); c = await 様q(); 見る(N + '指で動かしていなければ、次に開くと いちばん下', c.下まで < 80, c);
    // 開く途中で 窓が一瞬ちぢんで戻る（キーボードを出したまま開いた時）・あとから ちぢむ（中で打つ時）
    await q.setViewportSize({ width: w, height: Math.round(h * .6) }); await q.waitForTimeout(120); await q.setViewportSize({ width: w, height: h }); await q.waitForTimeout(400); c = await 様q(); 見る(N + '窓が一瞬ちぢんで戻っても いちばん下', c.下まで < 80, c);
    await q.evaluate(面 => { const L = [...document.querySelectorAll(面)].find(e => e.clientHeight > 0); L.dispatchEvent(new PointerEvent('pointerdown')); }, 面); await q.setViewportSize({ width: w, height: Math.round(h * .6) }); await q.waitForTimeout(400); c = await 様q(); const c2 = c; await q.setViewportSize({ width: w, height: h }); await q.waitForTimeout(700); await 戻り(); await q.部屋(表); await q.waitForTimeout(700); c = await 様q(); 見る(N + '打つ時に窓がちぢんでも いちばん下のまま・次に開いても いちばん下', c2.下まで < 80 && c.下まで < 80, [c2, c]);
    // 開いてすぐ写しが届く
    await q.evaluate(面 => { const L = [...document.querySelectorAll(面)].find(e => e.clientHeight > 0); L.dispatchEvent(new Event('wheel')); L.scrollTop = L.scrollHeight; }, 面); await q.waitForTimeout(900); await q.一覧へ(); if (w > 700) await q.部屋('ミスト'); await q.部屋(表); await q.waitForTimeout(500); await 足す(['あとの返事。' + 長文(30)], 2000); await q.waitForTimeout(500); c = await 様q(); const あと = await q.evaluate(面 => { const L = [...document.querySelectorAll(面)].find(e => e.clientHeight > 0), e = [...L.querySelectorAll('.awa[data-id]')].find(e => /^あとの返事/.test(e.textContent)); return Math.round(e.getBoundingClientRect().top - L.getBoundingClientRect().top); }, 面); 見る(N + '開いてすぐ届いた長い返事も 頭から', あと >= 0 && あと < c.高 * .5, [あと, c]);
    await q.evaluate(面 => { const L = [...document.querySelectorAll(面)].find(e => e.clientHeight > 0); L.dispatchEvent(new Event('wheel')); L.scrollTop = L.scrollHeight; }, 面); await q.waitForTimeout(900); await 足す(['見ている時の返事。'], 10); await q.waitForTimeout(500); c = await 様q(); 見る(N + '下で見ている時に来た返事は 今までどおり下へ', c.下まで < 80, c);
    q.誤 = q.誤.concat(p.誤); await q.終(N);
  }
  await b.close(); console.log(落ち ? '❌ ' + 落ち + ' 落ち' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.log('❌ 止まった', e); process.exit(1); });
