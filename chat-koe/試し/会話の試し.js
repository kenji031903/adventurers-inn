// ● の会話の試し（12-26 けんじ「途中でも送れるように」「一番下に戻らないように」「チャットを閉じても会話は続くように」の戻り止め）
//   使い方: NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/会話の試し.js [組: 途|漏|端|巻|閉|窓|版|止]
//   にせの門・作り物の声（__口 = けんじの声の大きさ、__漏 = 鳴っている宿の声がマイクへ回りこむ割合）。本物の宿・鍵・AI には触らない
require('./家なし.js'); // 音の元栓: 家をまだ覚えていない宿（前のまま鳴る）で見る
const fs = require('fs'), path = require('path'), 根 = process.env.ROOT || path.resolve(__dirname, '..', '..'), 組 = process.argv.slice(2).find(a => a !== '-') || '', { chromium } = require('playwright');
let 落ち = 0; const 見る = (名, ok, 補) => { 補 = JSON.parse(JSON.stringify(補 === undefined ? '' : 補, (k, v) => k === '文' ? '…' + String(v).slice(-14) : v));  if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補 === undefined ? '' : 補).slice(0, 600))); };
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.webmanifest': 'application/json' };
const 音 = 秒 => { const Hz = 16000, N = Hz * 秒, w = Buffer.alloc(44 + N * 2); w.write('RIFF', 0); w.writeUInt32LE(36 + N * 2, 4); w.write('WAVEfmt ', 8); w.writeUInt32LE(16, 16); w.writeUInt16LE(1, 20); w.writeUInt16LE(1, 22); w.writeUInt32LE(Hz, 24); w.writeUInt32LE(Hz * 2, 28); w.writeUInt16LE(2, 32); w.writeUInt16LE(16, 34); w.write('data', 36); w.writeUInt32LE(N * 2, 40); for (let i = 0; i < N; i++) w.writeInt16LE(Math.round(6000 * Math.sin(i * 2 * Math.PI * 220 / Hz) * (.6 + .4 * Math.sin(i * 2 * Math.PI * 4 / Hz))), 44 + i * 2); return w.toString('base64'); };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  async function 開く(門) {
    門.聞 = 0; 門.話 = []; const ctx = await b.newContext({ viewport: { width: 390, height: 780 }, serviceWorkers: 'block', hasTouch: true }), p = await ctx.newPage(); p.誤 = []; p.on('pageerror', e => p.誤.push(String(e).slice(0, 200))); p.setDefaultTimeout(6000);
    await ctx.addInitScript(小窓 => {
      window.__口 = 0; window.__漏 = 0; window.__鳴 = 0; window.__線 = []; window.__橋 = [];
      const S = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function () { const n = this; if (n.buffer && n.buffer.duration > 1) { window.__鳴 = (window.__鳴 || 0) + 1; let 済 = false; const 終 = () => { if (!済) { 済 = true; window.__鳴--; } }; n.addEventListener('ended', 終); } return S.apply(this, arguments); };
      navigator.mediaDevices.getUserMedia = async () => { const a = new AudioContext(), d = a.createMediaStreamDestination(), 揺 = (Hz, 速) => { const o = a.createOscillator(), g = a.createGain(), l = a.createOscillator(), m = a.createGain(), 出 = a.createGain(); o.frequency.value = Hz; g.gain.value = .65; l.frequency.value = 速; m.gain.value = .35; l.connect(m); m.connect(g.gain); o.connect(g); g.connect(出); 出.gain.value = 0; 出.connect(d); o.start(); l.start(); return 出.gain; }, 口 = 揺(300, 5), 漏 = 揺(220, 4), 床 = 揺(97, 1); 床.value = .003;
        setInterval(() => { 口.value = window.__口; const v = window.__声の口 && window.__声の口._音量 ? window.__声の口._音量() : 1; 漏.setTargetAtTime(window.__鳴 > 0 ? window.__漏 * v : 0, a.currentTime + .12, .03); }, 40); window.__線.push(...d.stream.getTracks()); return d.stream; };
      if (小窓) window.YadoKomado = { komadoMode: () => true, panelKind: () => true, close: () => { window.__橋.push('close'); return true; }, lanternAt: () => true, menuRect: () => true, tabs: () => true, getSettings: () => '{}', getSetting: () => null, setSetting: () => true, say: (w, t) => { window.__橋.push('say ' + w + ' ' + t); return true; }, callState: (b, w, m) => { window.__橋.push('call ' + b + ' ' + w); return true; }, earMic: () => '', listenStop: () => true, micState: () => '{}', notiList: () => '[]', notiAllowed: () => false, speak: (t, a, c, 印) => { window.__橋.push('speak'); clearTimeout(window.__語); window.__語 = setTimeout(() => window.__ykSpoke && window.__ykSpoke(印), 9000); return true; }, stopSpeak: () => { window.__橋.push('stopSpeak'); return true; } };
    }, !!門.小窓);
    await ctx.route(/.*/, async r => {
      const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname), 体 = r.request().postData() || '';
      if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } }); if (道 === '/_kotae') return r.fulfill({ json: { 値: {}, 答え: [], 帳: [], 行々: [], 今: 1 } });
      if (道 === '/_listen') { if (r.request().headers()['x-kari']) return r.fulfill({ json: { 文: '' } }); const n = ++門.聞; await new Promise(f => setTimeout(f, 250)); return r.fulfill({ json: { 文: 門.字 ? 門.字(n) : '言葉' + n + '。' } }); }
      if (道 === '/_saki') { let d = {}; try { d = JSON.parse(体 || '{}') || {}; } catch (e) { } d = d.データ || d; const 名 = u.searchParams.get('塊') + '/' + u.searchParams.get('する');
        if (名 === 'ハンズフリー/話す') { const n = 門.話.push({ 文: d.本文, 時: Date.now() }); await new Promise(f => setTimeout(f, (門.考 && 門.考(n)) || 300)); return r.fulfill({ json: { 文: '返事' + n + 'だよ。' + (門.返 || ''), だれ: '愛莉', 声id: d.声id } }); }
        if (/声を受け取る$/.test(名)) return r.fulfill({ json: 門.声なし ? { 文: [], 失敗: true } : d.中継だけ ? { 文: [] } : { 文: d.from ? [] : [{ n: 1, mp3: 音(門.声秒 || 6), who: '愛莉' }], 済み: true, 合計: 1 } });
        return r.fulfill({ status: 502, json: { わけ: '試し' } }); }
      if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
      if (/版\.json$/.test(道) && 門.新版) return r.fulfill({ json: { 版: 門.新版 } });
      let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); let 体2 = fs.readFileSync(f); if (/index\.html$/.test(f)) { 門.読 = (門.読 || 0) + 1; if (門.速く) 体2 = String(体2).replace('時々見る(180000); }, 30000)', '時々見る(4000); }, 1000)').replace('時々見る(60000)', '時々見る(1500)'); } if (/\/土台\.js$/.test(道)) 体2 = String(体2).replace('window.土台 = Object.freeze(', 'window.__声の口 = 声の口; window.__休み = 宿の休み; window.土台 = Object.freeze('); return r.fulfill({ body: 体2, contentType: 型[path.extname(f)] || 'application/octet-stream' });
    });
    await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(2600);
    p.待つ = async (f, ms) => { const t = Date.now(); while (Date.now() - t < ms) { if (await f()) return Date.now() - t || 1; await p.waitForTimeout(60); } return 0; };
    p.言う = async (ms, 大) => { await p.evaluate(v => { window.__口 = v; }, 大 || .12); await p.waitForTimeout(ms); await p.evaluate(() => { window.__口 = 0; }); };
    p.泡 = () => p.evaluate(() => [...document.querySelectorAll('.ch-列 .awa')].map(e => e.innerText.replace(/\s+/g, ' ')).join('|')); p.状 = () => p.evaluate(() => { const e = document.querySelector('.ks-状'); return e ? e.innerText : ''; }); p.鳴 = () => p.evaluate(() => window.__声の口.鳴っているか()); p.生 = () => p.evaluate(() => window.__線.filter(t => t.readyState === 'live').length);
    p.灯 = () => p.evaluate(() => { if (window.__ykOpen) window.__ykOpen('話す'); else document.querySelector('.土台-灯').click(); });
    p.始める = async () => { await p.灯(); await p.waitForTimeout(800); await p.evaluate(() => { const e = document.querySelector('.ch-部屋の行[data-部屋="愛莉"]'); if (e && e.getClientRects().length) e.click(); }); await p.waitForTimeout(500); await p.evaluate(() => { const c = [...document.querySelectorAll('.ks-選び')].find(e => /相づち/.test(e.textContent)); c.querySelector('input').checked = false; }); await p.locator('.nyu-会:visible').first().tap(); await p.waitForTimeout(1200); };
    p.終 = async 名 => { 見る(名 + ' まちがい・配線の⚠ なし', !p.誤.length && !(await p.evaluate(() => { const e = document.querySelector('.土台-警告'); return e && !e.hidden; })), p.誤); await ctx.close(); };
    return p;
  }
  const ctxを閉じる = p => p.context().close();
  const 走 = { 途, 漏, 端, 巻, 閉, 窓, 版, 止 }; for (const k of Object.keys(走)) if (!組 || 組 === k) await 走[k]();
  // 途: 返事の声の途中・返事を考えている間でも、話したらすぐ送る。前の返事の字は消えない
  async function 途() {
    for (const [名, 大] of [['ふつうの声', .12], ['小さめの声', .05]]) { const 門 = { 声秒: 12 }, p = await 開く(門); await p.始める(); await p.言う(1500, 大); 見る('途 ' + 名 + ': 送れて、返事の声が鳴る', await p.待つ(p.鳴, 6000), [門.話, await p.状()]); await p.waitForTimeout(1500);
      const t = Date.now(); await p.言う(1500, 大); const 止 = await p.待つ(async () => !(await p.鳴()), 3000); await p.待つ(() => 門.話.length > 1, 6000); 見る('途 ' + 名 + ': 声の途中で話すと、終わりを待たずに送る（話し終えてから3秒まで）', 門.話.length > 1 && 門.話[1].時 - t < 4600, [門.話.map(x => x.時 - t), await p.状()]); 見る('途 ' + 名 + ': 鳴っていた声は止まる', 止, 止); await p.終('途 ' + 名); }
    { const 門 = { 声秒: 3, 考: n => n === 1 ? 6000 : 400 }, p = await 開く(門); await p.始める(); await p.言う(1300); await p.待つ(() => 門.話.length, 5000); await p.言う(1300); 見る('途: 返事を考えている間に話しても すぐ送る', await p.待つ(() => 門.話.length > 1, 2600), 門.話); await p.waitForTimeout(6500); const 泡 = await p.泡(); 見る('途: 先に頼んだ方の返事も 字で出る（消えない）', /返事1だよ/.test(泡) && /返事2だよ/.test(泡), 泡); await p.終('途 考え中'); }
    { const 門 = { 声秒: 12, 字: n => n === 1 ? 'きょうの晩ごはんは？' : 'カレー。' }, p = await 開く(門); await p.始める(); await p.言う(1300); await p.待つ(p.鳴, 6000); await p.waitForTimeout(1200); await p.言う(450); 見る('途: 短いひとこと（0.45秒）でも送れる', await p.待つ(() => 門.話.length > 1, 4500), [門.話, 門.聞]); await p.終('途 短い'); }
  }
  // 漏: スピーカーの宿の声を自分で拾っても、さえぎらない・送らない。その上から話せば送れる
  async function 漏() {
    for (const 漏れ of [.04, .15]) { const 返 = 'きょうは晴れていて、洗濯日和みたい。', 門 = { 声秒: 9, 返, 字: n => n === 1 ? 'おはよう。' : 門.本 ? '傘はいらない？' : '今日は晴れていて、洗濯日和みたい' }, p = await 開く(門); await p.evaluate(v => { window.__漏 = v; }, 漏れ); await p.始める(); await p.言う(1300); await p.待つ(p.鳴, 6000); const 済 = await p.待つ(async () => !(await p.鳴()), 11000); 見る('漏 ' + 漏れ + ': 自分の声では止まらず、最後まで鳴る', 済 > 7500, 済); await p.waitForTimeout(1500); 見る('漏 ' + 漏れ + ': 拾った声を けんじの言葉として送らない', 門.話.length === 1, [門.話, 門.聞]); 見る('漏 ' + 漏れ + ': 聞きとりに 何度も送らない（3回まで）', 門.聞 <= 4, 門.聞);
      await p.言う(1300); await p.待つ(p.鳴, 6000); await p.waitForTimeout(2500); 門.本 = true; const n = 門.話.length; await p.言う(1600, Math.max(.12, 漏れ * 1.6)); 見る('漏 ' + 漏れ + ': その上から話すと 送れる', await p.待つ(() => 門.話.length > n, 5000) && /傘/.test(門.話[門.話.length - 1].文), 門.話); await p.終('漏 ' + 漏れ); }
    await 漏れ変();
  }
  // 漏（急に）: 途中でスピーカーの音を大きくした・せきやドアの音 → 一度小さくなっても、また元の大きさで鳴って、送らない
  async function 漏れ変() {
    const 返 = 'きょうは晴れていて、洗濯日和みたい。', 門 = { 声秒: 10, 返, 字: n => n === 1 ? 'おはよう。' : 門.音 ? '' : '今日は晴れていて、洗濯日和' }, p = await 開く(門); await p.evaluate(() => { window.__漏 = .02; }); await p.始める(); await p.言う(1300); await p.待つ(p.鳴, 6000); await p.waitForTimeout(2500); await p.evaluate(() => { window.__漏 = .22; }); const 済 = await p.待つ(async () => !(await p.鳴()), 12000); await p.waitForTimeout(1500); 見る('漏 急に大きく: 止まらず 最後まで鳴る・送らない', 済 > 5000 && 門.話.length === 1, [済, 門.話, 門.聞]); 見る('漏 急に大きく: 音の大きさは 元にもどる', await p.evaluate(() => window.__声の口._音量()) > .95); 見る('漏 急に大きく: 聞きとりに 何度も送らない', 門.聞 <= 4, 門.聞);
    await p.evaluate(() => { window.__漏 = 0; }); 門.音 = false; await p.言う(1300); await p.待つ(p.鳴, 6000); await p.waitForTimeout(1500); 門.音 = true; const n = 門.話.length; await p.言う(350, .3); await p.waitForTimeout(2600); 見る('漏 せきやドアの音: 止まらず続く・送らない・大きさがもどる', (await p.鳴()) && 門.話.length === n && await p.evaluate(() => window.__声の口._音量()) > .95, [await p.鳴(), 門.話.length, n]); await p.終('漏 急に');
  }
  // 端: パソコンの声が来なくて スマホの声（小窓の speak）で読んでいる時も、途中で話せる
  async function 端() { const 門 = { 小窓: true, 声なし: true, 返: 'スマホの声で読むよ。'.repeat(3) }, p = await 開く(門); await p.始める(); await p.言う(1300); await p.待つ(p.鳴, 8000); await p.waitForTimeout(1500); const n = 門.話.length; await p.言う(1500); 見る('端: スマホの声の途中で話しても、すぐ送る', await p.待つ(() => 門.話.length > n, 3500), 門.話); 見る('端: スマホの声は止まる', await p.evaluate(() => window.__橋.includes('stopSpeak')), await p.evaluate(() => window.__橋)); await p.待つ(p.鳴, 6000); await p.waitForTimeout(600); await p.locator('.ks-大:visible').tap(); await p.waitForTimeout(1500); 見る('端: 読んでいる途中で ■ を押すと、声もすぐ止まる（鳴っているままにならない）', !(await p.鳴())); await p.evaluate(() => window.__声の口.読む('あ')); await p.waitForTimeout(300); await p.evaluate(() => window.__声の口.止める()); await p.waitForTimeout(1200); 見る('端: ほかの所が止めても、鳴っているままにならない', !(await p.鳴()) && !(await p.evaluate(() => window.宿の手が離せない()))); await p.終('端'); }
  // 巻: さかのぼって読んでいる間は、けんじの言葉が送られても 下へ戻さない。下にいる時は付いていく
  async function 巻() {
    const 門 = { 声秒: 2, 返: '長い返事の行。\n'.repeat(14) }, p = await 開く(門); await p.始める(); for (let i = 0; i < 3; i++) { const n = 門.話.length; await p.言う(1200); await p.待つ(() => 門.話.length > n, 6000); await p.待つ(p.鳴, 6000); await p.待つ(async () => !(await p.鳴()), 6000); await p.waitForTimeout(900); }
    const 所 = () => p.evaluate(() => { const e = document.querySelector('.ch-列'); return { 上: Math.round(e.scrollTop), 残: Math.round(e.scrollHeight - e.scrollTop - e.clientHeight) }; }); 見る('巻: 下にいる間は 新しい話に付いていく', (await 所()).残 < 120, await 所());
    await p.evaluate(() => { const e = document.querySelector('.ch-列'); e.dispatchEvent(new WheelEvent('wheel', { deltaY: -400, bubbles: true })); e.scrollTop = 200; }); await p.waitForTimeout(600); const 前 = await 所(), n = 門.話.length; await p.言う(1200); await p.待つ(() => 門.話.length > n, 6000); await p.waitForTimeout(700); const 後 = await 所(); 見る('巻: さかのぼっている時に話しても 下へ戻らない', Math.abs(後.上 - 前.上) < 4, [前, 後]); await p.待つ(p.鳴, 5000); await p.waitForTimeout(500); 見る('巻: 返事が来ても そのまま・「新着」の印が出る', Math.abs((await 所()).上 - 前.上) < 4 && await p.evaluate(() => { const e = document.querySelector('.ch-最新へ'); return !e.hidden && /新着/.test(e.textContent); }), [await 所(), 前]);
    await p.終('巻');
  }
  // 窓: 会話の途中でチャットから書庫を開く（チャットは引っこむ・12-27）→ 待っていた返事の声も鳴り、そのまま続けて話せる。鳴っている途中で開いても 声は切れない
  async function 窓() {
    for (const 小窓 of [true, false]) { const N = '窓 ' + (小窓 ? '小窓' : 'ブラウザ') + ': ', 門 = { 小窓, 声秒: 4, 考: () => 1500 }, p = await 開く(門), 書庫を = () => p.evaluate(() => [...document.querySelectorAll('.土台-メニューの品')].find(e => /書庫/.test(e.textContent)).click()), 見え = () => p.evaluate(() => !document.documentElement.hasAttribute('data-話す') && !document.querySelector('.土台-ページ[data-ページ="知識の書庫"]').hidden);
      await p.始める(); await p.言う(1300); await p.待つ(() => 門.話.length, 5000); await 書庫を(); await p.waitForTimeout(600); 見る(N + '書庫が見えて チャットは引っこむ', await 見え()); 見る(N + '待っていた返事の声が鳴る', await p.待つ(p.鳴, 5000), await p.状());
      await p.evaluate(() => { if (window.__ykOpen) window.__ykOpen('話す'); else document.querySelector('.土台-灯').click(); }); await p.waitForTimeout(500); await 書庫を(); await p.waitForTimeout(500); 見る(N + '声の途中で開いても 切れない', await 見え() && await p.鳴(), [await 見え(), await p.鳴()]); await p.待つ(async () => !(await p.鳴()), 6000); await p.waitForTimeout(1500); const n = 門.話.length; await p.言う(1300); 見る(N + '窓を見ながら話しても 送れる', await p.待つ(() => 門.話.length > n, 5000), [門.話, await p.生()]); 見る(N + '返事の声も鳴る', await p.待つ(p.鳴, 6000)); await p.終(N); }
  }
  // 閉: チャット（ランタン）を閉じても続く。小窓とブラウザの両方
  async function 閉() {
    for (const 小窓 of [true, false]) { const N = '閉 ' + (小窓 ? '小窓' : 'ブラウザ') + ': ', 門 = { 小窓, 声秒: 3, 考: () => 1500 }, p = await 開く(門); await p.始める(); await p.言う(1300); await p.待つ(() => 門.話.length, 5000);
      await p.evaluate(() => { const e = document.querySelector('.土台-灯'); if (window.__ykBack) window.__ykBack(); else e.click(); }); await p.waitForTimeout(600); 見る(N + 'チャットが閉じている', await p.evaluate(() => !document.documentElement.hasAttribute('data-話す'))); 見る(N + '閉じる前に送った言葉の返事の声が鳴る', await p.待つ(p.鳴, 5000), await p.状()); await p.待つ(async () => !(await p.鳴()), 6000); await p.waitForTimeout(2500);
      const n = 門.話.length; await p.言う(1300); 見る(N + '閉じたまま話しても 送れる', await p.待つ(() => 門.話.length > n, 5000), [門.話, await p.生()]); 見る(N + '閉じたまま 返事の声が鳴る', await p.待つ(p.鳴, 5000)); await p.waitForTimeout(25000); const m = 門.話.length; await p.言う(1300); 見る(N + '30秒たっても続く', await p.待つ(() => 門.話.length > m, 6000), [門.話.length, await p.生()]); await p.待つ(p.鳴, 6000);
      if (小窓) 見る(N + '続いていることを 小窓に知らせる', await p.evaluate(() => window.__橋.some(x => /^say .*話し中/.test(x)))); else 見る(N + '上に 話し中の帯が出る', await p.evaluate(() => { const e = document.querySelector('.ks-帯'); return !e.hidden; }));
      await p.灯(); await p.waitForTimeout(1200); 見る(N + '開き直すと、字が全部そろっている', /返事1だよ.*返事2だよ.*返事3だよ/.test(await p.泡()), await p.泡()); await p.locator('.ks-大:visible').tap(); await p.waitForTimeout(500); 見る(N + '■ で止まる', !(await p.生())); await p.終(N); }
  }
  // 版: 話している最中に新しい版が出ても、読み直して会話と返事を消さない（12-26 けんじの「閉じると止まる」のわけ。灯をさわって閉じた時にも版を見るので、閉じたとたんに消えていた）。やめたら読み直す
  async function 版() {
    const 門 = { 小窓: true, 速く: true, 声秒: 3, 考: () => 3000 }, p = await 開く(門); await p.始める(); await p.言う(1300); await p.待つ(() => 門.話.length, 5000); await p.evaluate(() => { window.__生 = 1; }); const 同 = () => p.evaluate(() => window.__生 === 1).catch(() => false); 門.新版 = '9999-0001'; await p.locator('.土台-灯').first().dispatchEvent('pointerdown'); await p.evaluate(() => document.querySelector('.土台-灯').click()); await p.waitForTimeout(1500);
    見る('版: 新しい版が出ていても、話している間は読み直さない', await 同()); 見る('版: 閉じる前に送った言葉の返事が来て、鳴る', await p.待つ(p.鳴, 6000)); await p.待つ(async () => !(await p.鳴()), 6000); await p.waitForTimeout(6000); const n = 門.話.length; await p.言う(1300); 見る('版: 閉じたまま話しつづけられる', await p.待つ(() => 門.話.length > n, 5000) && await 同(), 門.話); await p.待つ(p.鳴, 6000); await p.待つ(async () => !(await p.鳴()), 6000);
    await p.灯(); await p.waitForTimeout(900); if (await 同()) { await p.locator('.ks-大:visible').tap(); await p.waitForTimeout(7000); 見る('版: やめたら、新しい版に読み直す', !(await 同())); } await ctxを閉じる(p);
  }
  // 止: 送ったあとに ■ でやめても、返事は字で届く
  async function 止() { const 門 = { 考: () => 2500 }, p = await 開く(門); await p.始める(); await p.言う(1300); await p.待つ(() => 門.話.length, 5000); await p.locator('.ks-大:visible').tap(); await p.waitForTimeout(3500); 見る('止: ■ でやめても、送った言葉の返事は 字で来る', /返事1だよ/.test(await p.泡()), await p.泡()); 見る('止: 声は鳴らさない', !(await p.鳴())); await p.終('止'); }
  await b.close(); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.error('❌ 途中で止まった', e); process.exit(1); });
