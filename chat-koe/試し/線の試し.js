// 線の試し（12-24 けんじ「門を通るときって、なるべく一回のほうがいいのかな」）: 画面と倉をつなぐ1本の線（wss /_sen）と、つながりの画面の「今日の使った分」。
//   使い方: NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/線の試し.js   （にせの門。本物には触らない）
//   ・線がつながったら 話の帳・決め・手紙 は門（/_kotae・/_tegami）を通らない ・片方で書くと もう片方へ知らせで届く ・線が無い／切れた時は 今までの道 ・倉が使い切って止まっても 前の話が読めて、書いた話は端末に残り、戻ったら届く
const fs = require('fs'), path = require('path'), { chromium } = require('playwright'), 根 = path.resolve(__dirname, '..', '..');
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.webm': 'video/webm', '.mp3': 'audio/mpeg' };
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + String(JSON.stringify(補)).slice(0, 500))); }, 待 = ms => new Promise(f => setTimeout(f, ms));
const まで = async (f, ms) => { const t = Date.now(); while (Date.now() - t < ms) { if (await f()) return Date.now() - t || 1; await 待(80); } return 0; };
const 満 = '宿の倉が 今日の無料の分を使い切ったので、お休み中。朝9時に自分で戻るよ', 今日 = () => new Date().toISOString().slice(0, 10);
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox', '--no-zygote'] });
  const 門を作る = () => ({ 帳: new Map(), 共: {}, 時計: Date.now(), 線々: new Set(), 満: false, 線を断つ: false, 線の数: 0, 回: {}, 宿回: {}, 写し: [], 寝: false });
  const 答える = (門, 道, d) => { // にせの倉。門からも線からも同じ
    if (道 === '宿') { 門.宿回[d.する] = (門.宿回[d.する] || 0) + 1; if (d.する !== '引き出しの写し') return { s: 200, 答: { 質問: [], 知らせ: [], 台本: [] } }; const 印 = '写' + 門.写し.length, x = d.データ || {}; return { s: 200, 答: Object.assign(x.印 === 印 ? { 変わりなし: true } : { 印, 行: 門.写し.filter(y => y.時刻ms > (x.から || 0)), つなぎ先: [] }, { 見張り: 門.寝 ? null : 3000 }) }; }
    if (道 === '手紙') return d.様子 ? { s: 200, 答: { 見張り: 1000 } } : 門.満 ? { s: 502, 答: { わけ: 満, 満: true } } : { s: 200, 答: { 受けた: true, id: d.出す && d.出す.id, 返事: {} } };
    if (門.満) return d.倉の数 ? { s: 502, 答: { わけ: 満 } } : { s: 502, 答: { わけ: 満, 満: true } };
    if (d.話) { const から = +d.話.から || 0; if ((d.話.出す || []).length) { d.話.出す.forEach(x => 門.帳.set(x.id, { x, t: ++門.時計 })); 知らせる(門, '話'); } return { s: 200, 答: { 行々: [...門.帳.values()].filter(v => v.t > から).map(v => v.x), 今: 門.時計 + 3000, 枠: { 日: 今日(), 書: 12000, 読: 1500000, 門: 9000, 倉: 11000, 段: 0, 時: Date.now() } } }; }
    if (d.共) { Object.entries(d.共.書く || {}).forEach(([k, v]) => { 門.共[k] = v; 知らせる(門, '共', k); }); const 値 = {}; (d.共.読む || []).forEach(k => { if (門.共[k]) 値[k] = 門.共[k]; }); return { s: 200, 答: { 値 } }; }
    if (d.倉の数) return { s: 200, 答: { 日: 今日(), 上: { 書: 100000, 読: 5000000, 門: 100000, 倉: 100000 }, 書いた行: 12000, 読んだ行: 1500000, 門を呼んだ: 9000, 倉を呼んだ: 11000, 読みの内わけ: { 手紙: 900000 }, 内わけ: { 話: 8000 }, 段: 0, きのう: { 日: 'x', 書: 95000, 読: 5000000, 門: 30000, 倉: 40000 } } };
    return { s: 200, 答: { 値: {}, 答え: [], 帳: [], 今: Date.now() } };
  };
  function 知らせる(門, 種, 値) { 門.線々.forEach(w => { try { w.send(JSON.stringify({ 知: 種, 値 })); } catch (e) { } }); }
  const 端末 = async (門, w, h) => {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' });
    await ctx.route(/.*/, async r => { const u = new URL(r.request().url()), 道 = decodeURIComponent(u.pathname); if (u.hostname !== 'yado.test') return r.abort();
      if (道.startsWith('/_')) { 門.回[道] = (門.回[道] || 0) + 1; if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } }); if (道 === '/_kotae' || 道 === '/_tegami') { const a = 答える(門, 道 === '/_tegami' ? '手紙' : '帳', JSON.parse(r.request().postData() || '{}')); return r.fulfill({ status: a.s, json: a.答 }); } return r.fulfill({ status: 502, json: { わけ: '試し' } }); }
      let f = path.join(根, 道); if (f.endsWith('/')) f += 'index.html'; if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' }); return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' }); });
    const p = await ctx.newPage(); p.誤 = []; p.on('pageerror', e => p.誤.push(String(e).slice(0, 200)));
    await p.routeWebSocket(/\/_sen$/, w => { 門.線の数++; if (門.線を断つ) return w.close(); 門.線々.add(w); w.onClose(() => 門.線々.delete(w)); w.onMessage(m => { if (m === '?') return w.send('!'); const j = JSON.parse(m), a = 答える(門, j.道, j.体); w.send(JSON.stringify({ n: j.n, s: a.s, 答: a.答 })); }); });
    await p.goto('https://yado.test/chat-koe/'); await 待(5000); return p;
  };
  const チャットへ = async p => { await p.evaluate(() => { if (!document.documentElement.hasAttribute('data-話す')) document.querySelector('.土台-灯').click(); }); await 待(700); await p.evaluate(() => { const f = [...document.querySelectorAll('.土台-札')].find(e => /チャット/.test(e.textContent)); if (f) f.click(); }); await 待(400); await p.evaluate(() => { const e = document.querySelector('.ch-部屋の行[data-部屋="愛莉"]'); if (e) e.click(); }); await 待(600); };
  const 話す = async (p, t) => { await p.locator('.nyu-欄:visible').first().fill(t); await p.locator('.nyu-送:visible').first().click(); }, ある = (p, t) => p.evaluate(t => [...document.querySelectorAll('.awa')].some(e => e.textContent.includes(t)), t), 倉に = (門, t) => [...門.帳.values()].some(v => String(v.x.文).includes(t));
  const つながりへ = async p => { await p.evaluate(() => document.querySelector('.土台-三').click()); await 待(700); await p.evaluate(() => { const e = [...document.querySelectorAll('.土台-メニュー button')].find(e => /ひらく/.test(e.textContent)); if (e) e.click(); }); await 待(300); await p.evaluate(() => { const e = [...document.querySelectorAll('.土台-メニュー [data-タブ="設定"]')].find(e => e.offsetParent); if (e) e.click(); }); await 待(400); await p.evaluate(() => document.querySelector('.土台-メニュー [data-品="設定/設定"]').click()); await 待(800); await p.evaluate(() => [...document.querySelectorAll('.st-帯 button')].find(e => /つながり/.test(e.textContent)).click()); await 待(2500); await p.evaluate(() => document.querySelectorAll('.kg-中 details').forEach(d => d.open = true)); return p.evaluate(() => ({ 棒: document.querySelectorAll('.kg-枠').length, 字: (document.querySelector('.kg-倉の数') || {}).innerText || '', 空: [...document.querySelectorAll('.kg-中 p,.kg-中 .kg-説')].filter(e => e.offsetParent && !e.textContent.trim() && !e.querySelector('input,button')).length })); };
  const 一 = async () => { const 門 = 門を作る(), a = await 端末(門, 390, 800), c = await 端末(門, 1280, 800); 見る('線: 2台ともつながる', 門.線々.size === 2, 門.線々.size); 見る('線: 話・決め・手紙は 門を1回ずつ通らない', (門.回['/_kotae'] || 0) <= 4 && (門.回['/_tegami'] || 0) <= 4, 門.回);
    await チャットへ(a); await チャットへ(c); await 話す(a, 'せんのためし'); const t = await まで(() => ある(c, 'せんのためし'), 8000); 見る('線: もう1台に 知らせで届く（' + t + 'ミリ秒）', t && t < 5000, t);
    門.線を断つ = true; [...門.線々].forEach(w => w.close()); await 待(300); await 話す(a, 'きれたとき'); 見る('線が切れた: 今までの道で 倉に入る', await まで(() => 倉に(門, 'きれたとき'), 9000), 門.回); 門.線を断つ = false; 見る('線が切れた: 自分でつなぎ直して もう1台にも届く', await まで(() => ある(c, 'きれたとき'), 50000)); 見る('線: まちがいなし', !a.誤.length && !c.誤.length, a.誤.concat(c.誤)); };
  const 二 = async () => { const 門 = 門を作る(); 門.線を断つ = true; const a = await 端末(門, 390, 800); await チャットへ(a); await 話す(a, 'せんなし'); 見る('線がつながらない所: 今までどおり', await まで(() => 倉に(門, 'せんなし'), 9000), 門.回); 見る('線がつながらない所: 何度もつなぎに行かない', 門.線の数 <= 6, 門.線の数); };
  const 三 = async () => { const 門 = 門を作る(), a = await 端末(門, 390, 800); await チャットへ(a); await 話す(a, 'まえのはなし'); await まで(() => 倉に(門, 'まえのはなし'), 8000); 門.満 = true; await 話す(a, 'とまったあと'); await 待(4000);
    await a.reload(); await 待(5000); await チャットへ(a); 見る('使い切った時: 開き直しても 前の話も いま書いた話も読める', await ある(a, 'まえのはなし') && await ある(a, 'とまったあと')); 見る('使い切った時: 生の英語を出さない', !/Exceeded|Durable|SQLITE/i.test(await a.evaluate(() => document.body.innerText)));
    門.満 = false; 見る('戻ったら: 書けなかった話が 自分で届く', await まで(() => 倉に(門, 'とまったあと'), 60000)); 見る('使い切った時: まちがいなし', !a.誤.length, a.誤); };
  const 四 = async () => { const 門 = 門を作る(), a = await 端末(門, 390, 800); let v = await つながりへ(a); 見る('つながり: 読む・書く・門・倉の4本と きのうの分', v.棒 === 4 && /30%/.test(v.字) && /12%/.test(v.字) && /きのうは 95%/.test(v.字), v); 見る('つながり: 空の白い箱がない', v.空 === 0, v.空);
    門.満 = true; await a.reload(); await 待(5000); v = await つながりへ(a); 見る('つながり: 使い切った時も この端末の控えの数が出る', v.棒 === 4 && /使い切った/.test(v.字) && /控えた数/.test(v.字) && /30%/.test(v.字), v); 見る('つながり: まちがいなし', !a.誤.length, a.誤); };
  const 五 = async () => { const 門 = 門を作る(), a = await 端末(門, 390, 800); await チャットへ(a); 門.回 = {}; const t0 = Date.now(); 門.写し.push({ だれ: '愛莉', 文: 'パソコンのはなし', 時刻ms: t0, 書いたms: t0, 来た所: 'VSコード' }); const t = await まで(() => ある(a, 'パソコンのはなし'), 14000); 見る('写し: パソコンの愛莉の話が 線の中だけで出る（' + t + 'ミリ秒）', t && t < 9500 && !門.回['/_saki'], [t, 門.回]);
    門.写し.push({ だれ: '愛莉', 文: 'ほかの画面が見つけた', 時刻ms: t0 + 5000, 書いたms: t0, 来た所: 'VSコード' }); await 待(200); 知らせる(門, '写し', '写2'); const u = await まで(() => ある(a, 'ほかの画面が見つけた'), 9000); 見る('写し: ほかの画面が見つけた話は すぐ出る（' + u + 'ミリ秒）', u && u < 2500, u); 見る('写し: まちがいなし', !a.誤.length, a.誤); };
  const 六 = async () => { const 門 = 門を作る(); 門.寝 = true; const a = await 端末(門, 390, 800); await チャットへ(a); await 待(34000); 門.宿回 = {}; await 待(16000); 見る('写し: パソコンが寝ている間は聞きに行かない', !門.宿回.引き出しの写し, 門.宿回); 門.寝 = false; const n = Date.now(); 門.写し.push({ だれ: '愛莉', 文: 'おきたよ', 時刻ms: n, 書いたms: n, 来た所: 'VSコード' }); 知らせる(門, '見張り'); const t = await まで(() => ある(a, 'おきたよ'), 9000); 見る('写し: 起きたら すぐ見に行く（' + t + 'ミリ秒）', t && t < 2500, t); };
  await Promise.all([一, 二, 三, 四, 五, 六].map(f => f().catch(e => 見る('止まった', false, String(e).slice(0, 300)))));
  console.log(落ち ? '❌ ' + 落ち + ' つ落ちた' : '✅ 線は全部通った'); await b.close(); process.exit(落ち ? 1 : 0);
})();
