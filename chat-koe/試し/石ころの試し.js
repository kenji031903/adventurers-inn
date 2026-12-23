// 石ころの試し（12-23 ケンジ「最小化した後に開き直したら、また閉じちゃう」「しまえなかったっていうのも出た」）: node chat-koe/試し/石ころの試し.js
//  値はどれも作り話。本物のふくろには触らない（にせの宿を画面の中に作り、遅い返事・切れた返事・ぶつかりを起こす）。
//  R=<前の版の置き場> を付けると、前の版で同じことを起こせる（直す前に落ちるのを確かめた）
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const 根 = process.env.R || path.join(__dirname, '../..'), 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.webm': 'video/webm' };
let だめ = 0, 版 = ''; const 言 = (ok, 文, 他) => { if (!ok) だめ++; console.log((ok ? '✅ ' : '❌ ') + 文 + (ok || 他 === undefined ? '' : '  ' + JSON.stringify(他))); };
const 前仕込み = () => {
  const D = Date.now.bind(Date), I = window.setInterval.bind(window); window.__ず = 0; Date.now = () => D() + window.__ず;
  window.setInterval = (f, ms, ...a) => I(f, ms === 15000 ? 150 : ms, ...a);
  window.__隠 = false; Object.defineProperty(Document.prototype, 'hidden', { get: () => window.__隠, configurable: true });
  window.__隠す = b => { window.__隠 = b; document.dispatchEvent(new Event('visibilitychange')); };
  window.__黙る = p => { p.catch(() => { }); return p; }; // 見本の宿は少し待ってから渡すので、先に だめ になった分を あやまりに数えない
  const 待 = ms => new Promise(r => setTimeout(r, ms)), 写 = x => JSON.parse(JSON.stringify(x));
  window.__宿 = { ふ: null, 遅: 30, 書いた: 0, 次: [], // 次: 書く時の仕込み '切れる'（届いたのに返事が切れる）・'届かない'・'だめ:わけ'
    読む: async function () { await 待(this.遅); if (this.読めない) throw new Error('口につながらない'); return this.ふ ? { 有: true, ふくろ: 写(this.ふ) } : { 有: false }; },
    作る: async function (d) { await 待(this.遅); this.ふ = { 反復: d.反復, 塩: d.塩, 確かめ: d.確かめ, 本: d.本, 版: 1, 指: [] }; return { 版: 1 }; },
    書く: async function (d) { const 仕 = this.次.shift() || ''; await 待(this.遅); this.書いた++;
      if (仕 === '届かない') throw new Error('口につながらない'); if (/^だめ:/.test(仕)) throw new Error(仕.slice(3));
      if (d.前の版 !== this.ふ.版) return { ぶつかった: true, 版: this.ふ.版 };
      this.ふ.本 = d.本; this.ふ.版++; const 版 = this.ふ.版; if (仕 === '切れる') throw new Error('口につながらない'); return { 版 }; } };
};
const 橋 = "window.__呼=[];window.YadoKomado={getSettings:()=>'{}',getSetting:()=>'null',setSetting(){},komadoMode:()=>true,close(){__呼.push('close')},lanternAt(){},panelKind(){},menuRect(){},tabs(){}};";
const 合 = '試しの合言葉1234';
(async () => {
  const s = http.createServer((q, r) => { let f = path.join(根, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', 型[path.extname(f)] || 'application/octet-stream');
    if (f.endsWith('版.json') && 版) return r.end(JSON.stringify({ 版 }));
    if (f.endsWith('見本の宿.js')) return r.end(fs.readFileSync(f, 'utf8').replace('ふくろを読む: function () {', '$& if (window.__宿) return __黙る(__宿.読む());').replace('ふくろを作る: function (d) {', '$& if (window.__宿) return __黙る(__宿.作る(d));').replace('ふくろを書く: function (d) {', '$& if (window.__宿) return __黙る(__宿.書く(d));'));
    if (f.endsWith('裏の掲示板.js')) return r.end(fs.readFileSync(f, 'utf8').replace("}, function (道具) {", "}, function (道具) { window.__画 = 道具.画面;")); fs.createReadStream(f).pipe(r); }); await new Promise(r => s.listen(0, r));
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox'] });
  const 一 = async (幅名, w, h, 前) => {
    const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 900, isMobile: w < 900, serviceWorkers: 'block' }); await c.addInitScript(前仕込み); if (前) await c.addInitScript(前);
    const p = await c.newPage(), 誤 = []; p.setDefaultTimeout(8000); p.on('pageerror', e => 誤.push(String(e).slice(0, 200))); const 名 = 文 => 幅名 + ' ' + 文;
    const 箱 = '.土台-ページ[data-ページ="石ころ"]', 待 = ms => p.waitForTimeout(ms);
    const 字 = () => p.evaluate(箱 => { const e = document.querySelector(箱); return e && !e.hidden ? e.innerText : ''; }, 箱), ある = async (t, ms) => p.waitForFunction(([箱, t]) => { const e = document.querySelector(箱); return e && !e.hidden && e.innerText.includes(t); }, [箱, t], { timeout: ms || 4000 }).then(() => true, () => false);
    const 押す = t => p.evaluate(([箱, t]) => { const e = [...document.querySelectorAll(箱 + ' button')].filter(e => e.offsetParent && !e.disabled && (e.innerText.includes(t) || e.getAttribute('aria-label') === t)).pop(); if (!e) return false; e.click(); return true; }, [箱, t]);
    const 欄 = n => p.locator(箱 + ' .部-欄').filter({ hasText: n }).locator('input,textarea').first(), 開く = () => p.evaluate(() => __画.ページを見せる('石ころ')), 札 = () => p.evaluate(() => { const e = [...document.querySelectorAll('.wk-左の札')].find(e => e.title === '石ころ'); if (e) e.click(); return !!e; });
    const 知 = () => p.evaluate(() => document.body.innerText.match(/🪨[^\n]*/g) || []), 宿 = f => p.evaluate(f);
    const 鍵で開く = async () => { await ある('マスターパスワード'); await 欄('マスターパスワード').fill(合); await 押す('開く'); return ある('足す'); };
    await p.goto('http://localhost:' + s.address().port + '/chat-koe/?見本=1'); await p.waitForFunction(() => window.__画 && document.querySelector('.土台-灯'), null, { timeout: 30000 }); await 待(前 ? 4000 : 1500);
    await 開く(); await ある('本物の石ころにつなぐ'); await 押す('本物の石ころにつなぐ'); await 待(100); await 押す('もう一度押すとつなぐ'); await ある('石ころを作る');
    await 欄('マスターパスワード').fill(合); await 欄('もう一度').fill(合); await 押す('作る'); 言(await ある('足す'), 名('作って開く'));
    // 1) 小さくしても閉じない・書きかけも残る
    await 押す('足す'); await 欄('名前').fill('作り話の店'); await 欄('ID').fill('tsukuri'); await 欄('メモ').fill('書きかけ');
    await 押す('最小化'); await 待(500); if (!前) await 宿(() => __隠す(true)); await 待(300); await 宿(() => { __ず += 20 * 60e3; }); await 待(400); await 宿(() => __隠す(false)); await 待(200); 言(await 札(), 名('左の札がある')); await 待(500);
    言(await 欄('メモ').inputValue({ timeout: 800 }).catch(() => '（無い）') === '書きかけ', 名('小さくする → ほかのアプリ → 20分 → 開き直すと、書きかけの欄がそのまま'), await 字());
    if (/マスターパスワード/.test(await 字())) { await 鍵で開く(); await 押す('足す'); await 欄('名前').fill('作り話の店'); }
    // 2) 遅い宿で しまう → 途中で小さくしてほかのアプリへ → 返事が切れる（本当は届いている）
    await 宿(() => { __宿.遅 = 700; __宿.次 = ['切れる']; }); const 前版 = await 宿(() => __宿.ふ.版); await 押す('しまう'); await 待(200); await 押す('最小化'); await 宿(() => __隠す(true)); await 待(6500); await 宿(() => __隠す(false)); let 出 = await 知(); await 札(); await 待(400);
    言(!出.some(t => /しまえなかった/.test(t)) && await ある('作り話の店'), 名('しまう途中で小さくして 返事が切れても、しまえて見える'), { 出, 字: await 字() }); 言(await 宿(() => __宿.ふ.版) === 前版 + 1, 名('二重に書いていない'), await 宿(() => __宿.ふ.版));
    if (/マスターパスワード/.test(await 字())) await 鍵で開く();
    // 3) 何度も押しても ぶつからない
    if (!/足す/.test(await 字())) { await 押す('戻る'); await ある('足す'); } await 押す('足す'); await 欄('名前').fill('連打の店'); for (const t of [0, 250, 250, 250]) { await 待(t); await 押す('しまう'); } await 待(7000); 出 = await 知(); 言(!出.some(t => /しまえなかった/.test(t)) && await ある('連打の店'), 名('続けて押しても ぶつからない'), { 出, 字: await 字() });
    // 4) 本当に届かない → 欄が残る。✕ で閉じても30分は残る。つながったら しまえる
    await 押す('戻る'); await ある('足す'); await 押す('足す'); await 欄('名前').fill('圏外の店'); await 欄('メモ').fill('消えないで'); await 宿(() => { __宿.遅 = 50; __宿.読めない = true; __宿.次 = Array(9).fill('届かない'); }); await 押す('しまう'); await 待(300); await 押す('閉じる'); await 待(5000);
    出 = await 知(); 言(出.some(t => /しまえなかった/.test(t)), 名('届かない時は しまえなかった と言う'), 出); await 開く(); await 待(500); 言(await 欄('メモ').inputValue({ timeout: 800 }).catch(() => '（無い）') === '消えないで' && await ある('書いた分はここに残してある'), 名('しまえなかった時は、✕ で閉じて開き直しても 書いた欄が残っている'), await 字());
    await 宿(() => { __宿.読めない = false; __宿.次 = []; }); await 押す('しまう'); 言(await ある('👁') || await ある('お気に入り'), 名('つながったら、そのまま しまえる'), await 字());
    // 5) 開いたまま小さくしている間に ほかの端末が直した → 開き直すと新しい方。前の直しを消さない
    await 押す('戻る'); await ある('足す'); const 他 = await c.newPage(); await 他.close(); // （同じ箱の別の窓は使わず、にせの宿で ほかの端末の書きこみを作る）
    await 押す('足す'); await 欄('名前').fill('先の端末'); await 押す('しまう'); await ある('お気に入り'); const 新 = await 宿(() => JSON.stringify(__宿.ふ)); await 押す('消す'); await 押す('もう一度押すと消すよ'); await ある('足す'); await 待(300); 言(!/先の端末/.test(await 字()), 名('消せる'));
    await 押す('最小化'); await p.evaluate(新 => { const v = __宿.ふ.版; __宿.ふ = JSON.parse(新); __宿.ふ.版 = v + 1; }, 新); await 札(); 言(await ある('先の端末'), 名('ほかの端末の直しが、開き直すと出る'), await 字());
    await 押す('足す'); await 欄('名前').fill('あとの端末'); await 押す('しまう'); await ある('お気に入り'); await 押す('戻る'); await 待(200); 言(/先の端末/.test(await 字()) && /あとの端末/.test(await 字()), 名('そのあと しまっても、ほかの端末の分が消えない'), await 字());
    // 6) 閉じる決まり
    await 押す('最小化'); await 宿(() => { __ず += 31 * 60e3; }); await 札(); 言(await ある('マスターパスワード'), 名('小さくして30分たつと 閉じている（時刻で比べる）')); await 鍵で開く(); 言(await ある('足す'), 名('鍵で開ける'));
    await p.evaluate(箱 => [...document.querySelectorAll(箱 + ' .部-ボ')].find(e => e.innerText.includes('🔒')).click(), 箱); 言(await ある('マスターパスワード'), 名('🔒 で閉じる')); await 鍵で開く(); await p.evaluate(箱 => document.querySelector(箱 + ' .wk-閉').click(), 箱); await 待(200); await 開く(); 言(await ある('マスターパスワード'), 名('✕ で閉じる'));
    await 鍵で開く(); await 宿(() => __隠す(true)); await 待(200); await 宿(() => __隠す(false)); 言(await ある('マスターパスワード'), 名('開いて見ている時に画面が隠れたら 閉じる（前のまま）')); await 鍵で開く(); await ある('足す'); await 宿(() => { __ず += 6 * 60e3; }); 言(await ある('マスターパスワード'), 名('開いたまま5分さわらないと 閉じる（前のまま）'));
    // 7) 開いている間は 新しい版への読み直しを待つ
    await 鍵で開く(); await ある('足す'); await 押す('最小化'); await p.evaluate(() => { window.__同じ頁 = 1; }); 版 = '9999-0000'; await 宿(() => __隠す(false)); await 待(900); 言(await p.evaluate(() => !!window.__同じ頁), 名('開いている間は 新しい版が出ても読み直さない')); 版 = '';
    // 8) 残り物: 開いた中身・合言葉が 端末のしまう所に無い
    言(await p.evaluate(合 => { const t = JSON.stringify(Object.assign({}, localStorage)) + JSON.stringify(Object.assign({}, sessionStorage)); return !t.includes(合) && !/の店|の端末/.test(t); }, 合), 名('端末に 合言葉も中身も残っていない'));
    言(!誤.length, 名('あやまりなし'), 誤); if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT + '/' + 幅名 + '.png' }); await c.close();
  };
  for (const x of [['スマホ', 412, 915], ['小窓', 412, 915, 橋], ['パソコン', 1440, 860]].filter(x => !process.env.HABA || process.env.HABA === x[0])) await 一(...x).catch(e => 言(false, x[0] + ' 止まった ' + String(e).slice(0, 300)));
  console.log(だめ ? '❌ ' + だめ + 'つ だめ' : '✅ 全部通った'); await b.close(); s.close(); process.exit(だめ ? 1 : 0);
})();
