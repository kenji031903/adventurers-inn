// マイクの試し（12-23 けんじ「マイクは同じ機能なのに部品違いがいろんなところにある・1回書いた後 2回目が出ない」の戻り止め）
//   使い方: NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/マイクの試し.js [写しの置き場か -] [組: 出|形|声|端|日|文|無|離|耳|パ]
//   にせの門とにせの声（4秒鳴って2秒黙る）。本物の宿・鍵・AI には触らない
require('./家なし.js'); // 音の元栓: 家をまだ覚えていない宿（前のまま鳴る）で見る
const fs = require('fs'), path = require('path'), 根 = process.env.ROOT || path.resolve(__dirname, '..', '..');
const 先 = process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : '', 組 = process.argv[3] || '';
let 落ち = 0; function 見る(名, ok, 補) { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + (補 === undefined ? '' : JSON.stringify(補)).slice(0, 500))); }
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.webmanifest': 'application/json' };
function 声の音() { const Hz = 16000, n = Hz * 6, b = Buffer.alloc(44 + n * 2); b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(Hz, 24); b.writeUInt32LE(Hz * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40); for (let i = 0; i < n; i++) if (i / Hz < 4) b.writeInt16LE(Math.round(9000 * Math.sin(i * 2 * Math.PI * 300 / Hz)), 44 + i * 2); const f = path.join(require('os').tmpdir(), 'maiku-no-koe-' + process.pid + '.wav'); fs.writeFileSync(f, b); return f; }
const 日記の答え = (道, d) => 道 === '絵日記/目録' ? { 目録: { 日: { '2026-12-20': { 題: '試しの日', 写真: [] } } }, at: '2026-12-23 06:00' } : 道 === '絵日記/1日' ? (d.日 === '2026-12-20' ? { 文: '---\ndate: 2026-12-20\n---\n# 試しの日\n\n一つ目の文です。\n\n二つ目の文です。\n', 更新: '1' } : { 文: '', 更新: '' }) : /^絵日記/.test(道) ? { 済: true, 更新: '2', 読んだ: 0, 並び: [] } : null;
(async () => {
  const 音 = 声の音(), { chromium } = require('playwright'), b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--use-file-for-fake-audio-capture=' + 音] });
  async function 開く(門, w, h) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block', hasTouch: w < 700 });
    if (門.仕込み) await ctx.addInitScript(門.仕込み);
    await ctx.addInitScript(端 => {
      window.SpeechRecognition = undefined; window.webkitSpeechRecognition = 端 ? function () { const r = this; window.__耳 = r; r.start = () => { r.動 = true; }; r.stop = () => { r.動 = false; }; r.言う = (t, 決) => r.onresult({ resultIndex: 0, results: [Object.assign([{ transcript: t }], { isFinal: !!決 })] }); } : undefined;
    }, !!門.端末);
    await ctx.route(/.*/, async r => {
      const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname), 体 = r.request().postData() || '';
      if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
      if (道 === '/_kotae') return r.fulfill({ json: { 値: {}, 答え: [], 帳: [], 行々: [], 今: 1 } });
      if (道 === '/_listen') { const 仮 = !!r.request().headers()['x-kari']; if (!仮) 門.聞 = (門.聞 || 0) + 1; const n = 門.聞; if (!仮 && 門.音々) 門.音々.push(r.request().postDataBuffer()); if (!仮) await new Promise(f => setTimeout(f, 門.字秒 || 300)); return r.fulfill({ json: 仮 ? { 文: 'はなしている途中' } : 門.だめ && 門.だめ(n) ? { 文: '', わけ: '混んでいる', 混雑: true, 待つ秒: 60 } : Object.assign({ 文: '声' + n + '。' }, 門.あやしい && 門.あやしい(n) ? { あやしい: true } : {}) }); }
      if (道 === '/_saki') { let d = {}; try { d = JSON.parse(体 || '{}') || {}; } catch (e) { } d = d.データ || d; const 名 = u.searchParams.get('塊') + '/' + u.searchParams.get('する'), a = 日記の答え(名, d) || (門.答 && 門.答(名, d)); (門.呼 = 門.呼 || []).push([名, d]); return r.fulfill(a ? { json: a } : { status: 502, json: { わけ: '試し' } }); }
      if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
      let f = path.join(根, 道); if (道.endsWith('/')) f += 'index.html'; if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); let 体2 = fs.readFileSync(f); if (/\/土台\.js$/.test(道)) 体2 = String(体2).replace('window.土台 = Object.freeze(', 'window.__声の口 = 声の口; window.__休み = 宿の休み; window.土台 = Object.freeze('); return r.fulfill({ body: 体2, contentType: 型[path.extname(f)] || 'application/octet-stream' });
    });
    const p = await ctx.newPage(); p.setDefaultTimeout(6000); p.誤 = []; p.on('pageerror', e => p.誤.push(String(e).slice(0, 300))); p.on('dialog', d => d.accept());
    await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(2600);
    p.窓へ = async n => { await p.evaluate(n => [...document.querySelectorAll('.土台-メニューの品')].find(e => e.textContent.replace(/[^ぁ-んァ-ヶ一-龠ー]/g, '') === n).click(), n); await p.waitForTimeout(900); };
    p.写 = async n => { if (先) await p.screenshot({ path: path.join(先, w + '_' + n + '.png') }); };
    p.玉 = () => p.evaluate(() => { const e = document.querySelector('.dm-玉'); if (!e || e.hidden || !e.getClientRects().length) return null; const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, 録: e.getAttribute('data-録る') === '1' }; });
    p.終 = async 名 => { 見る(名 + ' まちがい・配線の⚠ なし', !p.誤.length && !(await p.evaluate(() => { const e = document.querySelector('.土台-警告'); return e && !e.hidden; })), p.誤); await ctx.close(); };
    return p;
  }
  const 欄を置く = (p, 影) => p.evaluate(影 => { const d = document.createElement('div'); d.id = '試'; d.style.cssText = 'position:fixed;left:10px;top:180px;width:330px;height:220px;overflow:auto;background:#fffaf0;z-index:99999'; const 根 = 影 ? d.attachShadow({ mode: 'open' }) : d; 根.innerHTML = '<textarea class="甲" style="width:290px;height:90px"></textarea><input class="乙" style="width:290px;height:40px;box-sizing:border-box"><input class="絵" style="width:52px"><input class="日" type="date"><input class="密" type="password"><div style="height:1500px"></div>'; document.body.appendChild(d); }, 影);
  const 中か = (g, r) => !!g && g.x >= r.x - 1 && g.x + g.w <= r.x + r.width + 1 && g.y >= r.y - 3 && g.y + g.h <= r.y + r.height + 3;

  // ---------- 出: いつでも呼び出せる（前の版で落ちた所）
  if (!組 || 組 === '出') for (const 影 of [false, true]) {
    const 名 = 影 ? '出（影の中）: ' : '出: ', p = await 開く({}, 390, 780); await 欄を置く(p, 影); const 甲 = p.locator('#試 .甲'), 乙 = p.locator('#試 .乙'), 巻 = n => p.evaluate(n => { const d = document.querySelector('#試'); d.scrollTop = n; }, n);
    await 甲.tap(); await p.waitForTimeout(400); 見る(名 + '欄をさわると 欄の右下に 44px で出る', 中か(await p.玉(), await 甲.boundingBox()) && (await p.玉()).w === 44, [await p.玉(), await 甲.boundingBox()]);
    await 巻(900); await p.waitForTimeout(500); 見る(名 + '欄が巻いて見えない間は しまう', !(await p.玉())); await 巻(0); await p.waitForTimeout(500); 見る(名 + '欄が戻ると、さわらなくても戻る（前はここで二度と出なかった）', 中か(await p.玉(), await 甲.boundingBox()), await p.玉());
    await p.evaluate(() => { const e = document.querySelector('#試').shadowRoot ? document.querySelector('#試').shadowRoot.activeElement : document.activeElement; e.blur(); }); await p.waitForTimeout(700); 見る(名 + '目が離れても、欄が見えている間は出たまま', 中か(await p.玉(), await 甲.boundingBox()));
    await 乙.tap(); await p.waitForTimeout(400); 見る(名 + 'となりの欄をさわると そっちへ移る', 中か(await p.玉(), await 乙.boundingBox()), [await p.玉(), await 乙.boundingBox()]);
    await 甲.tap(); await p.waitForTimeout(400); for (const c of ['絵', '日', '密']) await p.locator('#試 .' + c).focus(); await p.waitForTimeout(300); 見る(名 + 'せまい欄・日付・合言葉には付かない', 中か(await p.玉(), await 甲.boundingBox()), await p.玉());
    if (!影) {
      await p.setViewportSize({ width: 390, height: 260 }); await p.waitForTimeout(500); let g = await p.玉(); 見る(名 + 'キーボードで画面が低くなっても、見えている所に出る', g && g.y + g.h <= 262, g); await p.setViewportSize({ width: 390, height: 780 }); await p.waitForTimeout(500); 見る(名 + 'もどすと 元の右下', 中か(await p.玉(), await 甲.boundingBox()));
      await p.evaluate(() => { const d = document.createElement('div'); d.id = '幕'; d.style.cssText = 'position:fixed;inset:0;background:#333;z-index:199999'; document.body.appendChild(d); }); await p.waitForTimeout(500); 見る(名 + 'ほかの窓がかぶさったら その上には浮かない', !(await p.玉())); await p.evaluate(() => document.querySelector('#幕').remove()); await p.waitForTimeout(500); 見る(名 + '窓がどくと戻る', !!(await p.玉()));
      for (let i = 1; i <= 3; i++) { await p.locator('.dm-玉').tap(); await p.waitForTimeout(1600); const 録 = await p.玉(); await p.locator('.dm-玉').tap(); await p.waitForTimeout(700); const v = await 甲.inputValue(); 見る(名 + i + '回目も 録れて 字が入る・🎤 は出たまま・目は欄のまま', 録 && 録.録 && v.includes('声' + i + '。') && !!(await p.玉()) && await p.evaluate(() => document.activeElement.className !== 'dm-玉'), [録, v]); }
    } else { await p.locator('.dm-玉').tap(); await p.waitForTimeout(1500); await p.locator('.dm-玉').tap(); await p.waitForTimeout(700); 見る(名 + '影の中の欄にも字が入る', (await 甲.inputValue()) === '声1。', await 甲.inputValue()); }
    await p.終(名);
  }

  // ---------- 形: どの画面も同じ形と大きさ・となりのボタンと同じ色
  if (!組 || 組 === '形' || 組 === 'パ') for (const [w, h] of 組 === 'パ' ? [[1280, 800]] : 組 ? [[390, 780], [360, 640], [280, 480]] : [[390, 780], [1280, 800]]) {
    const p = await 開く({}, w, h), N = '形 ' + w + ': ', 形 = {};
    const 測る = s => p.evaluate(s => { const e = [...document.querySelectorAll(s)].find(e => e.getClientRects().length); if (!e) return null; const c = getComputedStyle(e), r = e.getBoundingClientRect(), 列 = [...(e.closest('.nyu-帯') || e.parentNode).querySelectorAll('button')].filter(x => x !== e && x.tagName === 'BUTTON' && x.getClientRects().length), 隣 = 列.map(x => getComputedStyle(x)); return { w: r.width, h: r.height, 丸: c.borderRadius, 線: !!e.querySelector('svg.宿マ-絵'), 色: c.color, 地: c.backgroundColor + c.backgroundImage.length, 隣: 隣.map(x => [x.color, x.backgroundColor + x.backgroundImage.length]), 次: e.nextElementSibling && e.nextElementSibling.textContent, 頭: e.parentNode.firstElementChild === e, 出: r.right <= innerWidth + 1 && r.left >= -1 }; }, s);
    const 良い = m => m && m.w === 44 && m.h === 44 && m.丸 === '50%' && m.線 && m.出, なじむ = m => m && m.隣.some(x => x[0] === m.色 && x[1] === m.地);
    await p.窓へ('絵日記'); await p.locator('[data-nk="今日を書く"]').click(); await p.waitForTimeout(800); 形.日記 = await 測る('.nk-下 .宿マ'); 見る(N + '絵日記: しまう のすぐ左・列と同じ色', 良い(形.日記) && /しまう/.test(形.日記.次) && なじむ(形.日記), 形.日記); 見る(N + '絵日記: 欄のすみの 🎤 と二重にならない', !(await p.玉())); await p.写('日記');
    if (w < 700) { await p.setViewportSize({ width: w, height: 430 }); await p.waitForTimeout(400); await p.写('日記_キーボード'); 見る(N + '絵日記: キーボードが出ていても 押せる所にある', await p.evaluate(() => { const r = document.querySelector('.nk-下 .宿マ').getBoundingClientRect(), t = document.elementFromPoint(r.x + 22, r.y + 22); return !!(t && t.closest('.宿マ')); })); await p.setViewportSize({ width: w, height: h }); }
    await p.窓へ('ホワイトボード'); if (await p.locator('.sd-ボードの下 .宿マ').filter({ visible: true }).count()) { 形.ボード = await 測る('.sd-ボードの下 .宿マ'); 見る(N + 'ホワイトボード: 帯の左はしに 字つきの「声で書く」', 形.ボード && 形.ボード.h === 56 && 形.ボード.線 && 形.ボード.出 && 形.ボード.頭 && 形.ボード.w > 60, 形.ボード); await p.写('ボード'); } else 見る(N + 'ホワイトボードが開く', false);
    await p.窓へ('いっしょに作る'); await p.waitForTimeout(1500); await p.evaluate(() => [...document.querySelectorAll('.sg-品[data-作る]')].find(e => /白い紙/.test(e.textContent)).click()); await p.waitForTimeout(1200); 形.文書 = await 測る('.ik .nyu-マ,.土台-話す .nyu-マ'); 見る(N + 'いっしょに作る: チャットと同じ欄の マイク', !!形.文書 && 形.文書.w >= 34 && 形.文書.線 && 形.文書.出 && なじむ(形.文書), 形.文書); await p.写('文書');
    await p.locator('.ik-本').click(); await p.waitForTimeout(300); 形.直 = await 測る('.ik .nyu-マ,.土台-話す .nyu-マ'); 見る(N + 'いっしょに作る: 紙に書いている時も 欄のマイクは同じ（せまい画面では 💬 を押すと出る）', (w < 700 && !形.直) || !!形.直 && 形.直.w >= 34 && 形.直.線 && なじむ(形.直) && !(await p.玉()), 形.直); await p.写('文書_直す');
    await p.窓へ('ホワイトボード'); 形.板 = await 測る('.sd-ボードの下 .宿マ'); 見る(N + 'ホワイトボード: 帯の左はしに 字つきの「声で書く」', 形.板 && 形.板.h === 56 && 形.板.線 && 形.板.出 && 形.板.頭 && 形.板.w > 60, 形.板); await p.写('ボード');
    await p.evaluate(() => { if (!document.documentElement.hasAttribute('data-話す')) document.querySelector('.土台-灯').click(); }); await p.waitForTimeout(700); await p.evaluate(() => { const e = document.querySelector('.ch-部屋の行[data-部屋="愛莉"]'); if (e && e.getClientRects().length) e.click(); }); await p.waitForTimeout(500); 形.話 = await 測る('.nyu-マ'); 見る(N + 'チャット: 同じ形・木の丸の色（せまい画面では 列ごと小さく）', 形.話 && 形.話.w === 形.話.h && 形.話.w >= (w > 400 ? 44 : w > 300 ? 36 : 32) && 形.話.線 && 形.話.出 && なじむ(形.話), 形.話); await p.写('チャット');
    await p.終(N);
  }

  // ---------- 声: チャットの欄（録って送る・待ってから送る・だめだった声のやり直し）
  if (!組 || 組 === '声') {
    const 門 = { 字秒: 900 }, p = await 開く(門, 390, 780); await p.evaluate(() => { if (!document.documentElement.hasAttribute('data-話す')) document.querySelector('.土台-灯').click(); }); await p.waitForTimeout(700); await p.evaluate(() => { const e = document.querySelector('.ch-部屋の行[data-部屋="愛莉"]'); if (e && e.getClientRects().length) e.click(); }); await p.waitForTimeout(500);
    const マ = p.locator('.nyu-マ:visible').first(), 欄 = p.locator('.nyu-欄:visible').first(), 送 = p.locator('.nyu-送:visible').first(), 泡 = () => p.evaluate(() => [...document.querySelectorAll('.awa')].filter(e => e.getClientRects().length).map(e => e.textContent).join('|'));
    await 欄.fill('打った字'); await マ.tap(); await p.waitForTimeout(3600); 見る('声: 話しているそばから灰色の字', await p.evaluate(() => [...document.querySelectorAll('.nyu .土台-仮')].some(e => !e.hidden && /途中/.test(e.textContent)))); 見る('声: 欄から目が離れない（キーボードが閉じない）', await p.evaluate(() => document.activeElement.classList.contains('nyu-欄')));
    await マ.tap(); await p.waitForTimeout(1500); 見る('声: 止めると、打った字のうしろに入る', (await 欄.inputValue()) === '打った字声1。', await 欄.inputValue());
    await マ.tap(); await p.waitForTimeout(1500); await 送.tap(); await p.waitForTimeout(250); 見る('声: 録ったまま ➤ なら、字になるまで待つ', (await 欄.inputValue()) === '打った字声1。'); await p.waitForTimeout(1500); 見る('声: 字になってから 1通で送る', /打った字声1。声2。/.test(await 泡()) && (await 欄.inputValue()) === '', [await 泡(), await 欄.inputValue()]);
    門.だめ = n => n === 3 || n === 4; await マ.tap(); await p.waitForTimeout(1500); await マ.tap(); await p.waitForTimeout(5600); const ボ = p.locator('.nyu .土台-声のやり直し:visible'); 見る('声: 混んで字にならなかった声は 🔁 で残る', await ボ.count() === 1, 門.聞); await ボ.tap(); await p.waitForTimeout(1500); 見る('声: 🔁 で字になって入る', (await 欄.inputValue()) === '声5。' && !(await ボ.count()), await 欄.inputValue()); await p.終('声:');
    // 欄が片づけられたあとの声は ホワイトボード へ
    const q = await 開く({ 字秒: 800 }, 390, 780); await 欄を置く(q); await q.locator('#試 .甲').tap(); await q.waitForTimeout(300); await q.locator('.dm-玉').tap(); await q.waitForTimeout(1500); await q.evaluate(() => document.querySelector('#試').remove()); await q.waitForTimeout(2200); 見る('声: 話している間に欄が閉じても、字は ホワイトボード に残る', await q.evaluate(() => /声1。/.test(document.querySelector('.sd-ボードの紙').value)), await q.evaluate(() => document.querySelector('.sd-ボードの紙').value)); 見る('声: マイクは止まっている', !(await q.玉())); await q.終('声:');
  }

  // ---------- 端: スマホの文字起こしがある入口（チャットと同じ道を どの欄でも）
  if (!組 || 組 === '端') {
    const 門 = { 端末: true }, p = await 開く(門, 390, 780); await 欄を置く(p); const 甲 = p.locator('#試 .甲'); await 甲.fill('前後'); await 甲.focus(); await 甲.evaluate(e => e.setSelectionRange(1, 1)); await p.locator('.dm-玉').tap(); await p.waitForTimeout(200);
    await p.evaluate(() => __耳.言う('まん')); 見る('端: 灰色の字が出る', await p.evaluate(() => { const e = document.querySelector('.dm-吹'); return !e.hidden && e.textContent === 'まん'; })); await p.写('灰色'); await p.evaluate(() => __耳.言う('まんなか', true)); 見る('端: カーソルの所に入る', (await 甲.inputValue()) === '前まんなか後', await 甲.inputValue());
    await p.evaluate(() => __耳.言う('のこり')); await p.locator('.dm-玉').tap(); await p.waitForTimeout(200); 見る('端: 止めた時、灰色のままの字も入る', (await 甲.inputValue()) === '前まんなかのこり後' && !(await p.evaluate(() => __耳.動)), await 甲.inputValue());
    await p.locator('.dm-玉').tap(); await p.waitForTimeout(200); await p.evaluate(() => __耳.言う('二回目', true)); await p.locator('#試 .乙').tap(); await p.waitForTimeout(400); 見る('端: 録っている間に ほかの欄をさわっても、■ は録っている欄に', 中か(await p.玉(), await 甲.boundingBox()) && (await p.玉()).録); await p.evaluate(() => { document.querySelector('#試').scrollTop = 900; }); await p.waitForTimeout(500); 見る('端: 録っている間は、欄が見えなくなっても ■ は消えない', !!(await p.玉()) && (await p.玉()).録); await p.evaluate(() => { document.querySelector('#試').scrollTop = 0; }); await p.waitForTimeout(400);
    await p.locator('.dm-玉').tap(); await p.waitForTimeout(500); 見る('端: 止めたら、さっきさわった欄へ移る', 中か(await p.玉(), await p.locator('#試 .乙').boundingBox()), await p.玉()); 見る('端: 2回目の字も入っている・宿の聞きとりは使わない', (await 甲.inputValue()).includes('二回目') && !門.聞, await 甲.inputValue()); await p.終('端:');
  }

  // ---------- 日: 絵日記（しまう・もどる は 字になるのを待つ）
  if (!組 || 組 === '日') {
    const 門 = { 字秒: 1200 }, p = await 開く(門, 390, 780); await p.窓へ('絵日記'); await p.locator('[data-nk="今日を書く"]').click(); await p.waitForTimeout(800); const 欄 = p.locator('.nk-書く欄'), マ = p.locator('.nk-下 .宿マ'), 書いた = () => (門.呼 || []).filter(x => x[1] && typeof x[1].文 === 'string' && /絵日記\//.test(x[0])).map(x => x[1].文);
    await マ.tap(); await p.waitForTimeout(3600); 見る('日: 灰色の字が 下の帯に見える', await p.evaluate(() => { const e = document.querySelector('.nk-仮'); return !e.hidden && /途中/.test(e.textContent) && e.getBoundingClientRect().bottom < innerHeight; })); await p.写('日記_録る'); await マ.tap(); await p.waitForTimeout(1800); 見る('日: 1回目が入る', /声1。/.test(await 欄.inputValue()), await 欄.inputValue());
    await マ.tap(); await p.waitForTimeout(1500); await マ.tap(); await p.waitForTimeout(1800); 見る('日: 2回目も入る', /声2。/.test(await 欄.inputValue()));
    await マ.tap(); await p.waitForTimeout(1500); await p.locator('[data-nk="書くをしまう"]').tap(); await p.waitForTimeout(300); 見る('日: 録ったまま しまう → まだしまわない', !書いた().length); await p.waitForTimeout(2200); 見る('日: 字になってから しまう（声3 も入る）', 書いた().length === 1 && /声1。声2。声3。/.test(書いた()[0]), 書いた());
    await p.終('日:');
    const q = await 開く({ 字秒: 700 }, 390, 780); await q.窓へ('絵日記'); await q.evaluate(() => { const e = [...document.querySelectorAll('.nk *')].filter(e => e.getClientRects().length && /試しの日/.test(e.textContent)).pop(); (e.closest('button,[role=button]') || e).click(); }); await q.waitForTimeout(900);
    const 開け = await q.evaluate(() => { const e = [...document.querySelectorAll('.nk *')].filter(e => e.getClientRects().length && e.textContent.trim() === '一つ目の文です。').pop(); if (e) e.click(); return !!e; }); await q.waitForTimeout(400); 見る('日: その場で直す欄が開く', 開け && await q.locator('.nk-直しの欄').count() === 1);
    if (await q.locator('.nk-直しの欄').count()) { 見る('日: その場で直す欄の下の帯にも マイクが1つ（版18から写真は上の帯へ）', await q.evaluate(() => { const e = document.querySelector('.nk-直す .宿マ'); return !!e && !!e.closest(".nk-直しの帯") && document.querySelectorAll(".nk-直す .宿マ").length === 1; })); await q.写('日記_直す'); await q.locator('.nk-直す .宿マ').tap(); await q.waitForTimeout(1500); await q.locator('.nk-直す .宿マ').tap(); await q.waitForTimeout(1200); 見る('日: 直す欄にも声が入る', (await q.locator('.nk-直しの欄').inputValue()) === '一つ目の文です。声1。', await q.locator('.nk-直しの欄').inputValue()); }
    await q.終('日:');
  }

  // ---------- 文: いっしょに書く の 自分で直す欄・ホワイトボード
  if (!組 || 組 === '文') {
    const p = await 開く({ 字秒: 900 }, 390, 780); await p.窓へ('いっしょに作る'); await p.waitForTimeout(1500); await p.evaluate(() => [...document.querySelectorAll('.sg-品[data-作る]')].find(e => /白い紙/.test(e.textContent)).click()); await p.waitForTimeout(1200); await p.locator('.ik .nyu-マ:visible,.土台-話す .nyu-マ:visible').tap(); await p.waitForTimeout(1500); await p.locator('.ik .nyu-マ:visible,.土台-話す .nyu-マ:visible').tap(); await p.waitForTimeout(1900); 見る('文: いっしょに作る の欄に声が入る', /声1。/.test(await p.locator('.ik .nyu-欄:visible,.土台-話す .nyu-欄:visible').inputValue()), await p.locator('.ik .nyu-欄:visible,.土台-話す .nyu-欄:visible').inputValue());
    await p.窓へ('ホワイトボード'); await p.locator('.sd-ボードの紙').fill('一枚目'); await p.locator('.sd-ボードの下 .宿マ').tap(); await p.waitForTimeout(1500); await p.locator('.sd-ボードの下 .宿マ').tap(); await p.waitForTimeout(1900); 見る('文: ホワイトボードで録って止める → 書いた字のうしろに声が入る', await p.evaluate(() => /^一枚目\n?声2。/.test(document.querySelector('.sd-ボードの紙').value)), await p.evaluate(() => document.querySelector('.sd-ボードの紙').value)); await p.終('文:');
  }
  // ---------- 無: 赤く光るのに声が来ない（12-23 けんじ）。小窓の橋のまね（前の版＝目もりなし・新しい版＝目もりあり）と、無音の線
  const 橋 = (新, 録音で) => `(() => { ${録音で ? '' : "try { localStorage.setItem('チャットと声/共/マイク/小窓の聞き方', JSON.stringify('文字起こし')); } catch (e) { }"} const 記 = window.__記 = []; window.YadoKomado = { listenStart: () => { 記.push(['始', Date.now()]); return true; }, listenStop: () => { 記.push(['止', Date.now()]); return true; }, speak: (t, a, b, 印) => { 記.push(['読', t]); setTimeout(() => window.__ykSpoke && __ykSpoke(印), window.__読む長さ || 300); return true; }, stopSpeak: () => { 記.push(['黙']); return true; }, getSetting: () => null, getSettings: () => '{}', setSetting: () => true, komadoMode: () => false, micAllowed: () => true, hideOverlay: () => true${新 ? ", micState: () => JSON.stringify(window.__様 || { call: false, silenced: 0, fg: true })" : ''} }; })()`;
  const 札 = p => p.evaluate(() => { const e = [...document.querySelectorAll('.土台-声の札')].find(e => e.getClientRects().length); const g = document.querySelector('.dm-玉'); return { 字: e ? e.querySelector('span').textContent : '', ボ: !!(e && [...e.querySelectorAll('button')].find(b => b.getClientRects().length)), 録: g.getAttribute('data-録る') === '1', 届かず: g.getAttribute('data-届かず') === '1', 声: +g.style.getPropertyValue('--声') || 0 }; });
  if (!組 || 組 === '無') await Promise.all([
    (async () => { // 前の版の小窓: 何も聞こえない
      const p = await 開く({ 仕込み: 橋(false) }, 390, 780), N = '無（前の小窓）: '; await 欄を置く(p); await p.locator('#試 .甲').tap(); await p.waitForTimeout(800); await p.locator('.dm-玉').tap(); await p.waitForTimeout(150); let v = await 札(p); 見る(N + '押すとすぐ 聞いている印', v.録, v);
      await p.waitForTimeout(4500); v = await 札(p); 見る(N + '5秒黙っても 何も言わない', !v.字, v); await p.waitForTimeout(3500); v = await 札(p); 見る(N + '8秒で 小さな1行だけ（ボタンなし・赤のまま）', /話す前なら、そのままで大丈夫/.test(v.字) && !v.ボ && !v.届かず, v); await p.写('無_弱');
      await p.waitForTimeout(10500); v = await 札(p); 見る(N + '18秒で わけと もう一度', /声が届いていない/.test(v.字) && v.ボ && v.届かず, v); await p.写('無_強');
      await p.locator('.土台-声の札 button').tap(); await p.waitForTimeout(2600); v = await 札(p); const 記 = await p.evaluate(() => __記.map(x => x[0]).join('')); 見る(N + 'もう一度 → 別の聞き方（宿で録る）で始まり、光が声で動く', v.録 && !v.字 && !v.届かず && /始止$/.test(記), [v, 記]); await p.locator('.dm-玉').tap(); await p.waitForTimeout(900); 見る(N + '字が入る・札の字は入らない', (await p.locator('#試 .甲').inputValue()) === '声1。', await p.locator('#試 .甲').inputValue()); await p.終(N);
    })(),
    (async () => { // 新しい小窓: 目もりが来る
      const p = await 開く({ 仕込み: 橋(true) }, 390, 780), N = '無（新しい小窓）: '; await 欄を置く(p); await p.locator('#試 .甲').tap(); await p.waitForTimeout(800); await p.locator('.dm-玉').tap(); await p.evaluate(() => { window.__目 = setInterval(() => __ykLevel(-1.5 + Math.random()), 100); });
      await p.waitForTimeout(9500); let v = await 札(p); 見る(N + '音が来ていれば、黙って考えていても 何も言わない', v.録 && !v.字, v); await p.evaluate(() => __ykLevel(8)); v = await 札(p); 見る(N + '声の大きさで光る', v.声 > .8, v);
      await p.evaluate(() => { clearInterval(__目); window.__目 = setInterval(() => __ykLevel(-2), 100); window.__様 = { call: false, silenced: 1, fg: true }; }); await p.waitForTimeout(5200); v = await 札(p); 見る(N + '無音しか来なくなったら わけ（ほかのアプリ）', /ほかのアプリがマイクを使っている/.test(v.字) && v.ボ && v.届かず, v); await p.evaluate(() => { clearInterval(__目); window.__目 = setInterval(() => __ykLevel(Math.random() * 6), 100); }); await p.waitForTimeout(1500); v = await 札(p); 見る(N + '音が戻れば 札は消えて赤に戻る', !v.字 && v.録 && !v.届かず, v);
      await p.evaluate(() => __ykHeard('ことば', true)); await p.locator('.dm-玉').tap(); await p.waitForTimeout(100); await p.locator('.dm-玉').tap(); await p.waitForTimeout(1200); const 間 = await p.evaluate(() => { const a = __記.filter(x => x[0] === '始' || x[0] === '止').slice(-2); return [a[0][0], a[1][0], a[1][1] - a[0][1]]; }); 見る(N + 'すぐ押し直しても、前の片づけを待ってから始まる', 間[0] === '止' && 間[1] === '始' && 間[2] >= 650, 間); await p.終(N);
    })(),
    (async () => { // 録って字にする道で、線から無音（完全な0）しか来ない
      const p = await 開く({ 仕込み: `navigator.mediaDevices.getUserMedia = async () => { const c = new AudioContext(), d = c.createMediaStreamDestination(), g = c.createGain(); g.gain.value = 0; const o = c.createOscillator(); o.connect(g); g.connect(d); o.start(); window.__音量 = v => { g.gain.value = v; }; window.__線 = d.stream.getTracks()[0]; return d.stream; };` }, 390, 780), N = '無（無音の線）: '; await 欄を置く(p); await p.locator('#試 .甲').tap(); await p.waitForTimeout(400); await p.locator('.dm-玉').tap(); await p.waitForTimeout(6500); let v = await 札(p); 見る(N + '5秒 完全な無音なら わけと もう一度', /声が届いていない/.test(v.字) && v.ボ && v.届かず, v);
      await p.evaluate(() => __音量(.3)); await p.waitForTimeout(1200); v = await 札(p); 見る(N + '音が来たら 自分で赤に戻り、光が動く', !v.字 && v.録 && !v.届かず && v.声 > .3, v); await p.終(N);
    })()]);

  // ---------- 離: 握ったままにしない・宿の声とぶつからない
  if (!組 || 組 === '離') {
    const p = await 開く({ 仕込み: 橋(false) }, 390, 780); 見る('離: 宿を開いた時、前のページの聞き残しを止める', await p.evaluate(() => __記.some(x => x[0] === '止')), await p.evaluate(() => __記));
    await 欄を置く(p); const ある = true, 声を = (t, n) => p.evaluate(([t, n]) => { for (let i = 0; i < n; i++) window.__声の口.読む(t + i); }, [t, n]); // 試しの中だけ、土台の 声の口 を外に出す
    await p.evaluate(() => { window.__読む長さ = 4000; });
    if (ある) { await 声を('まえ', 2); await p.waitForTimeout(100); } await p.locator('#試 .甲').tap(); await p.waitForTimeout(300); await p.locator('.dm-玉').tap(); await p.waitForTimeout(900); let 記 = await p.evaluate(() => __記.map(x => x[0] + (x[0] === '読' ? x[1] : '')).join(' ')); if (ある) 見る('離: 押したら、鳴っている宿の声を止めてから聞きはじめる', /読まえ0.*黙.*始$/.test(記) && !/まえ1/.test(記), 記);
    if (ある) { await 声を('あと', 1); await p.waitForTimeout(700); 見る('離: 聞いている間の声は待たせる', !(await p.evaluate(() => __記.some(x => x[1] === 'あと0')))); }
    await p.evaluate(() => __ykHeard('のこり', false)); await p.locator('.dm-玉').tap(); await p.waitForTimeout(1200); if (ある) 見る('離: 止めたら 待たせた声を読む', await p.evaluate(() => __記.some(x => x[1] === 'あと0'))); 見る('離: 灰色の字も入る', (await p.locator('#試 .甲').inputValue()) === 'のこり', await p.locator('#試 .甲').inputValue());
    await p.locator('.dm-玉').tap(); await p.waitForTimeout(900); await p.evaluate(() => { __ykHeard('とじる前', false); __記.length = 0; __休み.閉じた(() => true); }); await p.waitForTimeout(1500); 見る('離: 小窓を閉じたら マイクを離し、そこまでの字は入る', await p.evaluate(() => __記.some(x => x[0] === '止')) && (await p.locator('#試 .甲').inputValue()) === 'のこりとじる前' && !(await 札(p)).録, await p.locator('#試 .甲').inputValue()); await p.waitForTimeout(800);
    await p.locator('.dm-玉').tap(); await p.waitForTimeout(900); const 数 = await p.evaluate(() => { __記.length = 0; window.dispatchEvent(new Event('pagehide')); return __記.filter(x => x[0] === '止').length; }); 見る('離: ページを離れる時に 必ず離す', 数 >= 1, 数); await p.終('離:');
  }
  // ---------- 耳: ● の会話（12-24 けんじ「イヤホンありだと、こんな感じになっちゃう」）
  if (!組 || 組 === '耳') {
    const 仕込み = () => { window.__線 = []; window.__記 = []; const g = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices); navigator.mediaDevices.getUserMedia = async c => { if (window.__遅) await new Promise(f => setTimeout(f, window.__遅)); const s = await g(c); window.__記.push('開'); window.__線.push(...s.getTracks()); return s; };
      window.YadoKomado = { earMic: b => { window.__記.push(b ? '耳へ' : '返す'); return b ? 'ためしのイヤホン' : ''; }, speak: (t, a, c, 印) => { window.__記.push('言 ' + t); setTimeout(() => window.__ykSpoke && window.__ykSpoke(印), 300); return true; }, stopSpeak: () => true, listenStop: () => true, micState: () => '{"call":true}' }; };
    const 門 = { 仕込み, あやしい: n => n === 1 || n === 2, 答: 名 => 名 === 'ハンズフリー/話す' ? { 文: 'うんうん。', だれ: '愛莉' } : null }, 送り = () => (門.呼 || []).filter(x => x[0] === 'ハンズフリー/話す').map(x => x[1].本文), p = await 開く(門, 390, 780);
    const 会 = p.locator('.nyu-会:visible').first(), 状 = () => p.evaluate(() => document.querySelector('.ks-状').innerText), 記 = () => p.evaluate(() => window.__記.join('|')), 生き = () => p.evaluate(() => window.__線.filter(t => t.readyState === 'live').length);
    await p.evaluate(() => { if (!document.documentElement.hasAttribute('data-話す')) document.querySelector('.土台-灯').click(); }); await p.waitForTimeout(700); await p.evaluate(() => { const e = document.querySelector('.ch-部屋の行[data-部屋="愛莉"]'); if (e && e.getClientRects().length) e.click(); }); await p.waitForTimeout(500);
    const 相 = await p.evaluate(() => { const c = [...document.querySelectorAll('.ks-選び')].find(e => /相づち/.test(e.textContent)); if (!c) return false; c.querySelector('input').checked = false; return true; }); 見る('耳:（用意）相づちを切る', 相);
    await 会.tap(); await p.waitForTimeout(1200); 見る('耳: ● を押すと、マイクを開いてから イヤホンへ替える', /開\|耳へ/.test(await 記()), await 記()); 
    const 待つ = async (f, 名, ms) => { const t = Date.now(); while (Date.now() - t < ms) { if (await f()) return true; await p.waitForTimeout(150); } return false; };
    見る('耳: 自信のない字は 送らずに聞き返す', await 待つ(async () => /もう一度言ってね/.test(await 状()) && /声1/.test(await 状()), '', 12000) && !送り().length, [await 状(), 送り()]); await p.写('聞き返し'); 見る('耳: 声でも聞き返す', /言 ごめん、よく聞こえなかった/.test(await 記()), await 記());
    見る('耳: 2回目は スマホを近づけてと言う', await 待つ(async () => /近づけ/.test(await 状()), '', 14000) && !送り().length, await 状());
    await p.locator('.ks-このまま:visible').click(); 見る('耳: 「このまま送る」で その字が送れる', await 待つ(() => /声2/.test(送り().join()), '', 3000), 送り());
    見る('耳: はっきり聞こえた字は そのまま送る', await 待つ(() => /声3/.test(送り().join()), '', 16000), 送り());
    await p.locator('.ks-大:visible').tap(); await p.waitForTimeout(500); 見る('耳: やめたら イヤホンもマイクも返す', /返す$/.test((await 記()).replace(/\|言 [^|]*/g, '')) && !(await 生き()), [await 記(), await 生き()]);
    const 数 = 送り().length; await p.evaluate(() => { window.__状 = []; new MutationObserver(() => { const e = document.querySelector('.ks-状'); if (e) window.__状.push(e.textContent); }).observe(document.body, { childList: true, characterData: true, subtree: true }); }); await 会.tap(); await p.waitForTimeout(1500); const 聞 = await p.evaluate(() => window.__状.join('|')); await p.locator('.ks-大:visible').tap(); await p.waitForTimeout(600); await p.evaluate(() => { window.__遅 = 1500; }); await 会.tap(); await p.waitForTimeout(500); await p.locator('.ks-大:visible').tap(); await p.waitForTimeout(9000); 見る('耳: イヤホンのマイクで聞いていると 分かる', /イヤホンのマイク/.test(聞), 聞); 見る('耳: 開ききる前に ■ を押したら、マイクは残らない・何も送らない（前は 印なしで聞き続けていた）', !(await 生き()) && 送り().length === 数 && await 会.isVisible(), [await 生き(), 送り()]);
    await p.終('耳:');
  }
  // ---------- 抜: 1秒あけて番号を10個。小窓の 🎤 は 途切れない宿の録音で聞く・混んでも音が残る・耳の記録に載る（01-02 頼まれた事: 録音の抜け）
  if (!組 || 組 === '抜') {
    const 線 = `navigator.mediaDevices.getUserMedia = async () => { const c = new AudioContext(), d = c.createMediaStreamDestination(), g = c.createGain(); g.gain.value = 0; const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 180; const ゆれ = c.createOscillator(), 幅 = c.createGain(); ゆれ.frequency.value = 5; 幅.gain.value = 60; ゆれ.connect(幅); 幅.connect(o.frequency); ゆれ.start(); o.connect(g); g.connect(d); o.start(); window.__十個 = () => { for (let i = 0; i < 10; i++) { const t = c.currentTime + .5 + i * 1.5; g.gain.setValueAtTime(.12, t); g.gain.setValueAtTime(0, t + .5); } }; return d.stream; };`;
    const 数える = b => { let 山 = 0, 静 = 9; for (let i = 44; i + 640 <= b.length; i += 640) { let e = 0; for (let k = 0; k < 640; k += 2) e += Math.abs(b.readInt16LE(i + k)); if (e / 320 > 300) { if (静 >= 10) 山++; 静 = 0; } else 静++; } return 山; };
    for (const 混む of [false, true]) {
      const 門 = { 仕込み: 橋(true, true) + ';' + 線, 音々: [], だめ: n => 混む && n === 1 }, p = await 開く(門, 390, 780), N = 混む ? '抜（混んだ時）: ' : '抜: '; await 欄を置く(p); await p.locator('#試 .甲').tap(); await p.waitForTimeout(400); await p.locator('.dm-玉').tap(); await p.waitForTimeout(700);
      見る(N + '小窓でも 途切れない録音で始まる', !(await p.evaluate(() => __記.some(x => x[0] === '始'))) && (await p.玉()).録, await p.evaluate(() => __記)); await p.evaluate(() => __十個()); await p.waitForTimeout(16500); 見る(N + '途中で勝手に止まらない', (await p.玉()).録); await p.locator('.dm-玉').tap(); await p.waitForTimeout(混む ? 6000 : 2500);
      const 山 = 門.音々.map(数える), 全 = 山.reduce((a, b) => a + b, 0), 字 = await p.locator('#試 .甲').inputValue(), 種類 = new Set(門.音々.map(x => x.toString('base64'))).size;
      if (!混む) 見る(N + '番号10個が 全部 字にする所へ届く', 全 === 10, 山); else 見る(N + '混んだ片は 同じ音をもう一度出して 字になる', 全 > 10 && 種類 === 門.音々.length - 1 && (字.match(/声/g) || []).length === 種類, [山, 種類, 字]);
      const 記 = await p.evaluate(() => JSON.parse(localStorage.getItem('チャットと声/話しかけた記録/品') || '[]')); 見る(N + '耳の記録に 1片ずつ載る', 記.length >= 1 && 記.every(x => x.所 === '入力欄の🎤' && x.耳 === '宿の録音' && (x.字 || x.落)) && (!混む || 記.some(x => /混/.test(x.落 || ''))), 記); await p.終(N);
    }
  }
  await b.close(); try { fs.unlinkSync(音); } catch (e) { }
  console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.error('❌ 途中で止まった', e); process.exit(1); });
