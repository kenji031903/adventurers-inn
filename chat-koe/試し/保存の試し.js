// 「💾 保存」（部品 版22・小窓の橋 版32・絵の倉 版4・門の /_hozon）の試し（12-23 セツナ）。けんじ「これ、動画とか写真とかダウンロードできるようにできるかな」
//   使い方: NODE_PATH=… CHROMIUM=<ブラウザ> node chat-koe/試し/保存の試し.js [写す先か -] [390|330|1280]
// ・本物の宿・鍵・書庫・Cloudflare には触らない。絵と動画は宿にもとからある物と、ここで作った物だけ。CHROMIUM が無い時は 門の預かり所だけ見る
const fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto'), { pathToFileURL } = require('url'), 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : '', 組 = process.argv[3] || '';
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + (補 === undefined ? '' : String(JSON.stringify(補))).slice(0, 900))); };
const 印 = b => crypto.createHash('sha1').update(b).digest('hex').slice(0, 16);
async function 門を作る() {
  const 仮 = fs.mkdtempSync(path.join(os.tmpdir(), 'hozon-')), f = path.join(仮, 'yado-hozon.mjs'); fs.copyFileSync(path.join(根, 'yado-hozon.js'), f); const M = await import(pathToFileURL(f).href);
  const { DatabaseSync } = require('node:sqlite'), db = new DatabaseSync(':memory:'), 覚え = {}, 数 = { 書: 0 };
  const sql = { exec(q, ...a) { const s = db.prepare(q), 読む = /^\s*SELECT/i.test(q); a = a.map(x => x instanceof ArrayBuffer ? new Uint8Array(x) : x); const r = 読む ? s.all(...a) : (数.書++, s.run(...a), []); return { toArray: () => r, one: () => r[0] }; } };
  const 門 = { 今: 0, 数, 主: { hozon: async d => M.保存の帳(sql, 門.今 ? Object.assign({ 今: 門.今 }, d) : d, 覚え) }, M }; 門.呼ぶ = (道, o) => M.保存の口(new Request('https://yado.test' + 道, o), 門.主, null); return 門;
}
(async () => {
  // ---------- 門の預かり所
  {
    const 門 = await 門を作る(), 上 = 門.M.片の上, 中 = crypto.randomBytes(上 * 2 + 12345), 代 = 'a'.repeat(32), 名 = encodeURIComponent("海 '1'(夏).mp4"), 置 = (番, 全, b, 代2) => 門.呼ぶ('/_hozon?代=' + (代2 || 代) + '&番=' + 番 + '&全=' + 全 + '&型=video/mp4', { method: 'POST', body: b });
    見る('門: 置く前は 404', (await 門.呼ぶ('/_hozon/' + 代 + '/' + 名)).status === 404);
    await 置(2, 3, 中.subarray(上 * 2)); await 置(0, 3, 中.subarray(0, 上)); 見る('門: そろう前も 404（欠けた物を渡さない）', (await 門.呼ぶ('/_hozon/' + 代 + '/' + 名)).status === 404); await 置(1, 3, 中.subarray(上, 上 * 2));
    let r = await 門.呼ぶ('/_hozon/' + 代 + '/' + 名), b = Buffer.from(await r.arrayBuffer()); 見る('門: 順番がばらばらに届いても、元と1バイトも同じ', r.status === 200 && 印(b) === 印(中), [r.status, b.length]);
    見る('門: いつも「落とす物」・大きさ・名前', /^attachment; filename\*=UTF-8''/.test(r.headers.get('content-disposition')) && decodeURIComponent(r.headers.get('content-disposition').split("''")[1]) === "海 '1'(夏).mp4" && r.headers.get('content-length') === String(中.length) && r.headers.get('content-type') === 'video/mp4', [...r.headers]);
    r = await 門.呼ぶ('/_hozon/' + 代 + '/' + 名, { headers: { range: 'bytes=' + (上 - 10) + '-' } }); b = Buffer.from(await r.arrayBuffer()); 見る('門: 途中で切れたら続きから', r.status === 206 && 印(b) === 印(中.subarray(上 - 10)) && r.headers.get('content-range') === 'bytes ' + (上 - 10) + '-' + (中.length - 1) + '/' + 中.length, [r.status, r.headers.get('content-range')]);
    r = await 門.呼ぶ('/_hozon/' + 代 + '/' + 名, { headers: { range: 'bytes=5-9' } }); 見る('門: 切れ端だけ', 印(Buffer.from(await r.arrayBuffer())) === 印(中.subarray(5, 10)));
    見る('門: 頁の形（html）は ただの物にする', await (async () => { await 門.呼ぶ('/_hozon?代=' + 'b'.repeat(32) + '&番=0&全=1&型=text/html', { method: 'POST', body: '<b>' }); const q = await 門.呼ぶ('/_hozon/' + 'b'.repeat(32) + '/a.html'); return q.headers.get('content-type') === 'application/octet-stream' && /^attachment/.test(q.headers.get('content-disposition')); })());
    見る('門: 形のちがう頼みは断る', (await 置(0, 1, 中.subarray(0, 9), 'みじかい')).status === 400 && (await 置(3, 3, 中.subarray(0, 9))).status === 400 && (await 置(0, 2, 中.subarray(0, 9))).status === 413 && (await 置(0, 9999, 中.subarray(0, 上))).status === 413 && (await 門.呼ぶ('/_hozon', { method: 'DELETE' })).status === 405);
    門.今 = Date.now() + 門.M.置く間 + 1000; 見る('門: 2時間たったら もう渡さない', (await 門.呼ぶ('/_hozon/' + 代 + '/' + 名)).status === 404); const k = await 門.主.hozon({ する: '片づけ' }); 見る('門: 片づけで 全部消える', k.残り === 0, k);
  }
  if (!process.env.CHROMIUM) { console.log('（CHROMIUM がないので画面は飛ばした）'); return; }
  // ---------- 画面。にせの宿を https で出す（宿は https の時だけ門を使うので）
  const 仮 = fs.mkdtempSync(path.join(os.tmpdir(), 'hozon-')); require('child_process').execFileSync('openssl', ['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-days', '2', '-subj', '/CN=yado.test', '-keyout', 仮 + '/k', '-out', 仮 + '/c'], { stdio: 'ignore' });
  const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.webmanifest': 'application/manifest+json' };
  const 絵 = n => fs.readFileSync(path.join(根, 'chat-koe', '絵', n + '.webp')), 空き = n => { const b = Buffer.alloc(n + 9); b[0] = 0xEC; b.writeUInt32BE(0x01000000, 1); b.writeUInt32BE(n, 5); crypto.randomFillSync(b, 9); return b; };
  const 動画 = Buffer.concat([fs.readFileSync(path.join(根, 'chat-koe', '絵', '愛莉', '顔_話す.webm')), 空き(7e6)]), 一 = 絵('セツナ/立ち_元の色'), 二 = 絵('セツナ/ポーズ_手をふる'); // 動画のうしろに「空き」を足して 7MB に（流れ方は同じ）
  const 棚 = '資料室/宿/絵の棚/', 札の = (名, 道) => '[' + 名 + '](obsidian://open?vault=V&file=' + 道 + ')';
  let 門, 様 = {}; const 眠る = ms => new Promise(ok => setTimeout(ok, ms));
  const s = require('https').createServer({ key: fs.readFileSync(仮 + '/k'), cert: fs.readFileSync(仮 + '/c') }, async (q, r) => {
    const u = new URL(q.url, 'https://yado.test'), 道 = decodeURIComponent(u.pathname), 体 = await new Promise(ok => { const a = []; q.on('data', x => a.push(x)).on('end', () => ok(Buffer.concat(a))); }), 出 = (n, j) => { r.writeHead(n, { 'content-type': 'application/json' }); r.end(JSON.stringify(j)); };
    if (道 === '/_key') return 出(200, { 鍵: 'tameshi-no-kagi-dake-0000' });
    if (道.startsWith('/_hozon')) {
      if (様.門なし) return 出(404, {}); if (q.method === 'POST') { 様.預 = (様.預 || 0) + 1; if (様.預けだめ > 0) { 様.預けだめ--; return q.socket.destroy(); } }
      const a = await 門.呼ぶ(q.url, { method: q.method, headers: q.headers.range ? { range: q.headers.range } : {}, body: q.method === 'POST' ? 体 : undefined }); r.writeHead(a.status, Object.fromEntries(a.headers)); return r.end(Buffer.from(await a.arrayBuffer()));
    }
    if (道 === '/_saki') {
      const する = u.searchParams.get('塊') + '/' + u.searchParams.get('する'); let d = {}; try { d = JSON.parse(体) || {}; } catch (e) { }
      const 名 = String((d.道 || []).slice(-1)[0] || '');
      if (する === '知識の書庫/木の絵') return /候補[12]\.webp$/.test(名) ? 出(200, { b64: (/1/.test(名) ? 一 : 二).toString('base64'), 型: 'image/webp', 版: '1' }) : 出(200, { 無: true, わけ: '無い' });
      if (する === '書庫の動画/読む') { const a = d.始め || 0; 様.切 = (様.切 || []).concat(a); await 眠る(様.遅 || 30); if (様.だめな所 && 様.だめな所(a)) return 出(502, { わけ: '試し' }); return 出(200, { b64: 動画.subarray(a, a + (d.長さ || 1048576)).toString('base64'), mime: 'video/webm', 全体: 様.大きい ? 400e6 : 動画.length, 版: 'v1' }); }
      if (する === '受け渡し箱/一覧') return 出(200, { 品: [{ id: 'a1', 名前: '海の写真.webp', 型: 'image/webp', 大きさ: 一.length, 更新: Date.now(), 時: Date.now() }], 全部: 1 });
      if (する === '受け渡し箱/取り出す') return 出(200, { 名前: '海の写真.webp', 型: 'image/webp', b64: 一.toString('base64') });
      return 出(502, { わけ: '試し' });
    }
    if (道 === '/_kotae') return 出(200, { 値: {}, 答え: [], 行々: [], 本: [], 今: Date.now() }); if (道.startsWith('/_')) return 出(502, { わけ: '試し' });
    let f = path.join(根, 道); if (f.endsWith('/')) f += 'index.html'; if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return 出(404, {}); let b = fs.readFileSync(f);
    if (f.endsWith('/泡.js')) b = b.toString().replace('道具.泡.預ける(', 'window.__泡 = 足す; 道具.泡.預ける('); if (f.endsWith('/部品.js')) b = b.toString().replace('道具.部品.預ける(', 'window.__大 = 大きく見る; 道具.部品.預ける(');
    r.writeHead(200, { 'content-type': 型[path.extname(f)] || 'application/octet-stream' }); r.end(b);
  }); await new Promise(ok => s.listen(0, '127.0.0.1', ok)); const 口 = s.address().port;
  const { chromium } = require('playwright'), b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--host-resolver-rules=MAP yado.test:443 127.0.0.1:' + 口 + ', MAP * ~NOTFOUND , EXCLUDE 127.0.0.1'] });
  // にせの小窓の橋。新 = 保存の橋あり（v3.4）・古 = なし（v3.2）
  const 橋 = 種 => { const 箱 = window.__箱 = { 物: [], 書: null, だめ: '' }, k = 'aikotoba'; window.__ykLineKey = k; const y = window.YadoKomado = { komadoMode: () => false, getSetting: () => null, getSettings: () => '{}', setSetting: () => true, notiList: () => '[]', notiAllowed: () => false, tvAvailable: () => false, close: () => true };
    if (種 === '新') Object.assign(y, { saveBegin: (a, 名, 型, 量) => { if (a !== k) return ''; if (箱.だめ === '空き') return '!スマホの空きが足りないよ'; 箱.書 = { 名, 型, 量: +量, 切: [], 長: 0 }; return 'ban1'; }, saveChunk: (a, i, at, t) => { const w = 箱.書; if (a !== k || i !== 'ban1' || !w || +at !== w.長) return '!順番がずれたよ'; if (箱.だめ === '途中' && w.長 > 1e6) { 箱.書 = null; return '!書けなかったよ'; } const s = atob(t), u = new Uint8Array(s.length); for (let j = 0; j < s.length; j++) u[j] = s.charCodeAt(j); w.切.push(u); w.長 += u.length; return ''; }, saveEnd: (a, i) => { const w = 箱.書; 箱.書 = null; if (!w || w.長 !== w.量) return '!途中で切れたよ'; 箱.物.push(w); return /^image/.test(w.型) ? '写真' : /^video/.test(w.型) ? '動画' : 'ダウンロード'; }, saveDrop: () => { 箱.捨 = (箱.捨 || 0) + 1; 箱.書 = null; return true; } }); };
  for (const [幅, 高] of [[390, 800], [330, 560], [1280, 800]].filter(x => !組 || 組 === String(x[0]))) for (const 種 of ['ブラウザ', '新', '古']) {
    const N = 幅 + '・' + (種 === 'ブラウザ' ? 種 : 種 === '新' ? '次の小窓' : '今の小窓') + ': '; 門 = await 門を作る(); 様 = {};
    const ctx = await b.newContext({ viewport: { width: 幅, height: 高 }, serviceWorkers: 'block', hasTouch: 幅 < 700, ignoreHTTPSErrors: true, acceptDownloads: true }); if (種 !== 'ブラウザ') await ctx.addInitScript(橋, 種);
    await ctx.addInitScript(行々 => { const k = 'チャットと声/話の帳/行々'; if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify(行々)); }, [{ id: 'tameshi0', だれ: '愛莉', 文: '絵は ' + 札の('候補1.webp', 棚 + '候補1.webp') + ' と ' + 札の('候補2.webp', 棚 + '候補2.webp') + '、動画は ' + 札の('海.webm', 棚 + '海.webm') + ' だよ', 時: Date.now() - 60e3, 道: '手紙', 状態: '', 手紙: '', 裏: false, 部屋: '開発' }]);
    const p = await ctx.newPage(), 誤 = [], 落 = []; p.setDefaultTimeout(8000); p.on('pageerror', e => 誤.push(String(e).slice(0, 300))); p.on('download', d => 落.push(d));
    const 写す = async n => { if (先) await p.screenshot({ path: path.join(先, '保存_' + 幅 + '_' + 種 + '_' + n + '.png') }); }, 札 = t => p.locator('.awa-本:visible', { hasText: t }).first(), 閉じる = async () => { await p.locator('.部-見る-閉').click(); await p.waitForTimeout(400); };
    const 保 = p.locator('.部-見る [data-保存]'), 知 = async (r, ms) => { try { await p.waitForFunction(r => { const e = document.querySelector('.部-見る-知'); return e && !e.hidden && new RegExp(r).test(e.textContent); }, r, { timeout: ms || 15000 }); return true; } catch (e) { return false; } }, 字 = () => p.evaluate(() => [...document.querySelectorAll('.部-見る-知,.部-見る button')].map(e => e.textContent).join('｜'));
    // 届いた物を1つ取る（どの道でも 名前と中身）
    const 届き = async () => { if (種 === '新') { const x = await p.evaluate(() => { const w = window.__箱.物.shift(); if (!w) return null; const u = new Uint8Array(w.長); let i = 0; w.切.forEach(a => { u.set(a, i); i += a.length; }); let t = ''; for (let j = 0; j < u.length; j += 32768) t += String.fromCharCode.apply(null, u.subarray(j, j + 32768)); return { 名: w.名, 型: w.型, b: btoa(t) }; }); return x && { 名: x.名, 型: x.型, 印: 印(Buffer.from(x.b, 'base64')) }; } for (let i = 0; i < 60 && !落.length; i++) await p.waitForTimeout(100); const d = 落.shift(); if (!d) return null; return { 名: d.suggestedFilename(), 印: 印(fs.readFileSync(await d.path())), 道: d.url().slice(0, 30) }; };
    await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(2600);
    await p.evaluate(() => { if (!document.documentElement.hasAttribute('data-話す')) { const e = document.querySelector('.土台-灯'); if (e) e.click(); } }); await p.waitForTimeout(500); await p.evaluate(() => { const f = [...document.querySelectorAll('.土台-札')].find(e => /チャット/.test(e.textContent)); if (f) f.click(); }); await p.waitForTimeout(300); if (!(await p.locator('.awa-本:visible').count())) await p.evaluate(() => { const e = document.querySelector('.ch-部屋の行[data-部屋="愛莉"]'); if (e) e.click(); }); await p.waitForTimeout(700);
    // 写真
    await 札('候補1').click(); await p.waitForTimeout(700);
    const 重 = () => p.evaluate(() => { const q = [...document.querySelectorAll('.部-見る > button,.部-見る-帯')].filter(e => e.offsetParent).map(e => [e.textContent, e.getBoundingClientRect()]), 悪 = []; q.forEach(([n, r], i) => { if (r.left < 0 || r.right > innerWidth || r.top < 0 || r.bottom > innerHeight || r.height < 40) 悪.push(n + ' はみ出し'); q.slice(i + 1).forEach(([m, t]) => { if (r.left < t.right && t.left < r.right && r.top < t.bottom && t.top < r.bottom) 悪.push(n + '×' + m); }); }); return 悪; });
    見る(N + '💾 保存 が出て、重ならない', await 保.isVisible() && !(await 重()).length, [await 字(), await 重()]); await 写す('1写真');
    await 保.click(); const 言 = 種 === '新' ? '写真の「冒険者の宿」に保存したよ' : 種 === '古' ? '端末のダウンロードに渡したよ' : '「候補1.webp」を保存したよ'; 見る(N + '写真: 終わったら どこに入ったかを言う', await 知(言), await 字()); await 写す('2写真を保存した');
    let x = await 届き(); 見る(N + '写真: 元の名前・元の画質のまま', x && x.名 === '候補1.webp' && x.印 === 印(一) && (種 !== '新' || x.型 === 'image/webp') && (種 !== '古' || /^https:\/\/yado\.test\/_hozon/.test(x.道)), x);
    await p.locator('.部-見る-帯 button').last().click(); await p.waitForTimeout(700); await 保.click(); await p.waitForTimeout(500); x = await 届き(); 見る(N + '› でめくると、今見ている方を保存する', x && x.名 === '候補2.webp' && x.印 === 印(二), x); await 閉じる();
    // 動画: 見ている途中の続きから・進み・途中で切れても続きから
    様.遅 = 700; 様.切 = []; await 札('海.webm').click(); await p.waitForTimeout(500); await 保.click(); const 進 = []; for (let i = 0; i < 20; i++) { 進.push(await 保.textContent()); await p.waitForTimeout(100); } 見る(N + '動画: 進みが % で出る', new Set(進.filter(t => /%/.test(t))).size >= 2, 進); await 写す('3動画の途中'); 見る(N + '動画: 途中の字でも ボタンが重ならない', !(await 重()).length, await 重());
    見る(N + '動画: 保存できた', await 知(種 === '新' ? '動画の「冒険者の宿」に' : 種 === '古' ? 'ダウンロードに渡した' : '「海.webm」を保存した', 30000), await 字()); x = await 届き(); 見る(N + '動画: 元のまま（1バイトも同じ）', x && x.名 === '海.webm' && x.印 === 印(動画), x); 見る(N + '動画: 見る分と保存で、二重に読まない', new Set(様.切).size === 様.切.length, 様.切); await 写す('4動画を保存した'); await 閉じる();
    if (幅 === 390) {
      // 途中で切れる: 届いた分は読み直さない
      await p.evaluate(() => caches.keys().then(k => Promise.all(k.map(x => caches.delete(x))))); await p.reload(); await p.waitForTimeout(2600); await p.evaluate(() => { if (!document.documentElement.hasAttribute('data-話す')) document.querySelector('.土台-灯').click(); }); await p.waitForTimeout(500); if (!(await p.locator('.awa-本:visible').count())) await p.evaluate(() => { const e = document.querySelector('.ch-部屋の行[data-部屋="愛莉"]'); if (e) e.click(); }); await p.waitForTimeout(700);
      let だめ数 = 0; 様 = { 遅: 40, 切: [], だめな所: a => a === 4194304 && だめ数++ < 5 }; await 札('海.webm').click(); await p.waitForTimeout(150); await 保.click(); const ok = await 知('保存したよ|渡したよ', 30000); x = await 届き(); const 他 = 様.切.filter(a => a !== 4194304); 見る(N + '動画: 途中で切れても、続きから読んで元のまま', ok && x && x.印 === 印(動画) && だめ数 >= 3 && new Set(他).size === 他.length, [await 字(), だめ数, 様.切, x]); if (await p.locator('.部-見る').count()) await 閉じる();
      // 閉じても続く
      様 = { 切: [] }; await 札('候補2').click(); await p.waitForTimeout(500); await 保.click(); await 閉じる(); x = await 届き(); 見る(N + 'すぐ閉じても、裏で保存し終える', x && x.印 === 印(二), x);
      // 送った写真（名の終わりと中身がちがう）
      await p.evaluate(u => { const d = document.createElement('div'); d.id = 'tameshi'; d.style.cssText = 'position:fixed;inset:0;z-index:2147482000;background:#222'; document.body.appendChild(d); __泡(d, 'けんじ', '', { 荷: [{ 名前: 'IMG_0001.HEIC', 型: 'image/heic' }], 絵: [u], 大: [u] }); }, 'data:image/webp;base64,' + 一.toString('base64')); await p.locator('#tameshi .awa-荷の絵').click(); await p.waitForTimeout(400); await 保.click(); x = await 届き(); 見る(N + 'チャットの写真: 中身の形に合わせた名前で', x && x.名 === 'IMG_0001.webp' && x.印 === 印(一), x); await 閉じる(); await p.evaluate(() => document.getElementById('tameshi').remove());
      // 受け渡し箱
      await p.evaluate(() => { [...document.querySelectorAll('.土台-メニューの品')].find(e => /受け渡し箱/.test(e.textContent)).click(); }); await p.waitForFunction(() => { if (document.querySelector('[data-uw="保存"]')) return true; const e = document.querySelector('[data-uw="取り出す"]'); if (e && !document.querySelector('.uw-出し')) e.click(); return false; }, null, { timeout: 15000, polling: 500 }); await p.waitForTimeout(600); await p.evaluate(() => { const e = document.querySelector('[data-uw="保存"]'); if (e) e.scrollIntoView({ block: 'center' }); }); await 写す('5受け渡し箱'); await p.waitForFunction(() => { const e = document.querySelector('[data-uw="保存"]'); if (e) e.click(); return !!e; }); x = await 届き(); 見る(N + '受け渡し箱: 保存できる', x && x.名 === '海の写真.webp' && x.印 === 印(一), x);
      見る(N + '受け渡し箱: 「小窓では保存できない」と もう言わない', !(await p.evaluate(() => /小窓の中では端末に保存できない/.test(document.body.innerText))));
      // だめな時
      const 出す = 物 => p.evaluate(([u, k]) => { window.__幕 = __大({ 取る: () => u, 保存: () => k ? { 名: 'あ.webp' } : null, ボタン: [{ 字: '消す', 絵: '🗑', 押す() { } }] }); }, ['data:image/webp;base64,' + 二.toString('base64'), 物]);
      await 出す(true); await p.waitForTimeout(300); 見る(N + '🗑 消す と並んでも重ならない（絵日記の形）', !(await 重()).length, await 重()); await 写す('6消すと並ぶ');
      if (種 === '新') { await p.evaluate(() => { __箱.だめ = '空き'; }); await 保.click(); 見る(N + '空きが足りない時は わけを言う', await 知('保存できなかったよ（スマホの空きが足りないよ）'), await 字()); await p.evaluate(() => { __箱.だめ = ''; window.__ykLineKey = ''; }); await 保.click(); 見る(N + '合言葉が無い時は 門の道で落とす', await 知('ダウンロードに渡したよ'), await 字()); 落.length = 0; }
      if (種 === '古') { 様.預けだめ = 2; await 保.click(); 見る(N + '電波が2回切れても、送り直して渡す', await 知('ダウンロードに渡したよ'), await 字()); 落.length = 0; await p.waitForTimeout(6200); 様.門なし = true; await 保.click(); 見る(N + '門の道が無い所では「次の小窓から使えるよ」', await 知('次の小窓から使えるよ'), await 字()); 様.門なし = false; }
      await p.evaluate(() => __幕.閉じる()); await p.waitForTimeout(300);
    }
    見る(N + 'まちがいなし・⚠ 配線 なし', !誤.length && !(await p.evaluate(() => /⚠ 配線/.test(document.body.innerText))), 誤); await ctx.close();
  }
  await b.close(); s.close();
})().then(() => { console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0); }, e => { console.log('❌ 止まった: ' + String(e && e.stack || e).slice(0, 900)); process.exit(1); });
