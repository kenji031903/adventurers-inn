// 預かって送る試し（2026-12-25 セツナ・戻り止め）: 受け渡し箱（とデザイン帳）が、電波・時間切れ・宿の不調 で落ちても なくさず、二重にもしないこと。
//   ・選んですぐ読めなくなる写真（Android の小窓のまね）でも置ける・落とす・貼る でも置ける
//   ・宿の不調が続いた後に戻ったら、自分で1回だけ届く　・落ちたのに宿には届いていた時（返事だけ失われた）は、送り直さない
//   ・閉じて開き直しても、預かった物が届く　・宿が断った物（重すぎるなど）は預からずに わけ を言う
//   外へは何も出ない（にせの口を手元に立てる。写真は作り物）
//   使い方: NODE_PATH=$(npm root -g) CHROMIUM=ブラウザの場所 node chat-koe/試し/預かって送る試し.js [幅] [受け渡し箱|デザイン帳]
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const 根 = path.resolve(__dirname, '..', '..'), 幅 = +process.argv[2] || 360, 組 = process.argv[3] || ''; let 失 = 0;
const 見る = (名, ok, 補) => { if (!ok) 失++; console.log((ok ? '✅ ' : '❌ ') + 幅 + ' ' + 名 + (ok ? '' : '  ← ' + (補 || ''))); };
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.webmanifest': 'application/json' };
const 鯖 = http.createServer((q, s) => { let f = path.join(根, decodeURIComponent(q.url.split('?')[0])); if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); if (!fs.existsSync(f)) { s.statusCode = 404; return s.end(); } s.setHeader('Content-Type', 型[path.extname(f)] || 'application/octet-stream'); s.end(fs.readFileSync(f)); });
// にせの宿: 箱と帳。様 = よい / 500（届かない）/ 返事なし（宿には入ったのに返事が 500）/ 断り
let 箱 = [], 帳 = [], 様 = 'よい', 回 = {}, 番 = 0;
const 始めの箱 = () => [{ id: 'mae1', 名前: 'まえの写真.jpg', 型: 'image/jpeg', 大きさ: 5, 更新: Date.now() - 9e8, 字: false, b64: 'AAAAAAA=' }], 始めの帳 = () => [1, 2, 3, 4].map(i => ({ id: 'dz' + i, 題: '前の' + i, メモ: '', 組: '', 日: '2026-11-21 07:1' + i, b64: 'AAAA', 小: 'AAA' + 'ABCDE'[i] }));
const 口 = http.createServer((q, r) => { const a = []; q.on('data', c => a.push(c)).on('end', () => {
  r.setHeader('Access-Control-Allow-Origin', '*'); let m = {}; try { m = JSON.parse(Buffer.concat(a)); } catch (e) { }
  const k = m.塊 + '/' + m.すること, d = m.データ || {}; 回[k] = (回[k] || 0) + 1; let o = {}, 書 = /置く|足す/.test(k);
  const だめ = () => { r.statusCode = 503; r.end('<html>'); };
  if (様 === '500' && /受け渡し箱|デザイン帳/.test(k)) return だめ();
  if (書 && 様 === '断り') return r.end(JSON.stringify({ 無: true, わけ: '重すぎる（20MB まで）' }));
  if (k === '受け渡し箱/置く') { let n = d.名前 || '字.txt'; const 有 = x => 箱.some(y => y.名前 === x); if (有(n)) n = n.replace(/(\.[^.]*)?$/, '（2）$1'); 箱.unshift({ id: 'n' + (++番), 名前: n, 型: d.型 || 'text/plain', 大きさ: d.b64 ? Buffer.from(d.b64, 'base64').length : Buffer.byteLength(d.文), 更新: Date.now(), 字: !d.b64, b64: d.b64, 文: d.文 }); o = { 名前: n, ms: 1 }; }
  else if (k === '受け渡し箱/一覧') o = { 品: 箱.map(({ b64, 文, ...x }) => x), 全部: 箱.length };
  else if (k === 'デザイン帳/足す') { const p = { id: 'n' + (++番), 題: d.題, メモ: d.メモ, 組: d.組, 日: '2026-12-25 01:00', b64: d.b64, 小: d.小b64 }; 帳.unshift(p); const { b64, 小, ...x } = p; o = { 品: x }; }
  else if (k === 'デザイン帳/目録') o = { 品: 帳.map(({ b64, 小, ...x }) => x), 数: 帳.length };
  else if (k === 'デザイン帳/小さい絵') o = { 絵: Object.fromEntries((d.ids || []).map(i => 帳.find(x => x.id === i)).filter(Boolean).map(x => [x.id, x.小])) };
  if (書 && 様 === '返事なし') return だめ();
  r.end(JSON.stringify(o)); }); });
(async () => {
  await new Promise(k => 鯖.listen(0, k)); await new Promise(k => 口.listen(0, k)); const 宿 = 'http://localhost:' + 鯖.address().port + '/chat-koe/', u = 'http://localhost:' + 口.address().port + '/';
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox', '--no-zygote'] });
  const 頭 = /var 頭 = '([^']+)'/.exec(fs.readFileSync(path.join(根, 'chat-koe/土台.js'), 'utf8'))[1];
  const 部屋 = async () => { const c = await b.newContext({ viewport: { width: 幅, height: 760 } }); await c.addInitScript(([h, u]) => {
    localStorage.setItem(h + '鍵', JSON.stringify('k'.repeat(40))); localStorage.setItem(h + 'API', JSON.stringify(u));
    // 小窓のまね: 選んで1秒たつと、その写真はもう読めない
    const 時 = new WeakMap(), 切れた = f => { const t = 時.get(f); return t && Date.now() - t > 1000; }, だめ = () => new DOMException('読む許しがない', 'NotReadableError');
    const 印 = e => { [...(e.target.files || [])].forEach(f => 時.set(f, Date.now())); }, 押 = HTMLInputElement.prototype.click;
    addEventListener('change', 印, true); HTMLInputElement.prototype.click = function () { if (this.type === 'file' && !this.__印) { this.__印 = 1; this.addEventListener('change', 印, true); } return 押.call(this); };
    ['readAsDataURL', 'readAsArrayBuffer'].forEach(n => { const 元 = FileReader.prototype[n]; FileReader.prototype[n] = function (f) { if (切れた(f)) { setTimeout(() => this.onerror && this.onerror({ target: this })); return; } return 元.call(this, f); }; });
    const 開 = window.createImageBitmap; window.createImageBitmap = function (f, ...a) { return 切れた(f) ? Promise.reject(だめ()) : 開.call(window, f, ...a); };
    const 作 = URL.createObjectURL; URL.createObjectURL = f => 切れた(f) ? 'blob:読めない' : 作.call(URL, f);
  }, [頭, u]); return c; };
  const 誤 = [], 開く頁 = async c => { const p = await c.newPage(); p.on('pageerror', e => 誤.push(String(e).slice(0, 160))); await p.route(/^https:/, r => r.abort()); await p.goto(宿); await p.waitForTimeout(1500); return p; };
  const 絵 = async (p, 種) => Buffer.from(await p.evaluate(種 => { const c = document.createElement('canvas'); c.width = 1500; c.height = 1100; const g = c.getContext('2d'); for (let i = 0; i < 900; i++) { g.fillStyle = 'hsl(' + ((i + 種) * 37 % 360) + ',70%,' + (30 + i % 45) + '%)'; g.fillRect(i * 97 % 1500, i * 53 % 1100, 70, 50); } return c.toDataURL('image/jpeg', .95).split(',')[1]; }, 種), 'base64');
  const 品 = async (p, 種) => ({ name: 'IMG_' + 種 + '.jpg', mimeType: 'image/jpeg', buffer: await 絵(p, 種) });
  const 開 = (p, n) => p.evaluate(async n => { const 棚 = n === 'デザイン帳', 名 = e => (e.querySelector('.土台-品の名') || e).textContent; [...document.querySelectorAll('.土台-メニューの品')].find(e => 棚 ? 名(e) === '絵' : e.textContent.includes(n)).click(); for (let i = 0; 棚 && i < 60 && ![...document.querySelectorAll('.dz-棚')].some(e => e.offsetParent); i++) { const b = [...document.querySelectorAll('.土台-ページ[data-ページ="お絵かき"] .d2-上>button')].find(e => e.offsetParent && /棚$/.test(e.textContent)); if (b) b.click(); await new Promise(r => setTimeout(r, 50)); } }, n); // デザイン帳の中身は「絵」の棚（入口は 01-01 に無くした）
  const 出た = (p, 字, ms) => p.waitForFunction(字 => document.body.innerText.includes(字), 字, { timeout: ms || 12000 }).then(() => true, () => false);
  const まで = async (f, ms) => { for (let t = Date.now(); Date.now() - t < (ms || 12000);) { if (f()) return true; await new Promise(k => setTimeout(k, 200)); } return false; };
  const 今すぐ = p => p.evaluate(() => { window.dispatchEvent(new Event('online')); }); // 電波が戻った時と同じ（次の番を待たない）
  const 残り = p => p.evaluate(() => new Promise(ok => { const r = indexedDB.open('宿の送り箱', 1); r.onsuccess = () => { try { const q = r.result.transaction('品').objectStore('品').getAll(); q.onsuccess = () => ok(q.result.filter(x => x.状 === '待ち').length); } catch (e) { ok(-1); } }; r.onerror = () => ok(-1); }));

  if (!組 || 組 === '受け渡し箱') await (async () => {
    箱 = 始めの箱(); 様 = 'よい'; const c = await 部屋(); let p = await 開く頁(c); await 開(p, '受け渡し箱'); await p.waitForTimeout(1200);
    const 入れる = 品々 => p.locator('.uw-隠す').first().setInputFiles(品々);
    const 中 = () => p.evaluate(() => document.querySelector('.品-古い器[data-古い塊="受け渡し箱"]').shadowRoot.textContent);
    見る('受け渡し箱: 前の中身が1つ見える', /まえの写真/.test(await 中()));
    await 入れる([await 品(p, 1), await 品(p, 2), await 品(p, 3)]); 見る('受け渡し箱: まとめて3枚、全部置ける', await 出た(p, '3こ 送りおえたよ') && 箱.length === 4, 箱.length);
    見る('受け渡し箱: 置いた絵は軽い webp・開ける', 箱.slice(0, 3).every(x => /webp$/.test(x.名前) && Buffer.from(x.b64, 'base64').slice(8, 12).toString() === 'WEBP'), 箱.map(x => x.名前).join());
    const 貼る = 種 => p.evaluate(([種, 名]) => { const g = document.querySelector('.品-古い器[data-古い塊="受け渡し箱"]').shadowRoot.querySelector('.uw-地'), t = new DataTransfer(); t.items.add(new File(['字だよ' + 種], 名, { type: 'text/plain' })); g.dispatchEvent(種 === '貼る' ? new ClipboardEvent('paste', { clipboardData: t, bubbles: true, cancelable: true }) : new DragEvent('drop', { dataTransfer: t, bubbles: true, cancelable: true })); }, [種, 種 + '.txt']);
    await 貼る('落とす'); await まで(() => 箱.length === 5); await 貼る('貼る'); 見る('受け渡し箱: 落とす・貼る でも置ける', await まで(() => 箱.length === 6), 箱.length);
    // 宿の不調が続く → 預かる → 戻ったら1回だけ届く
    様 = '500'; await 入れる([await 品(p, 4)]); 見る('受け渡し箱: 送れない時は 預かったと言う', await 出た(p, '宿が預かったから') && 箱.length === 6 && await 残り(p) === 1, 箱.length + ' ' + await 残り(p));
    await p.waitForTimeout(1500); await 今すぐ(p); await p.waitForTimeout(1500); 様 = 'よい'; await 今すぐ(p); 見る('受け渡し箱: 宿が戻ったら、自分で1回だけ届く', await まで(() => 箱.length === 7) && await 出た(p, '届いたよ') && (await p.waitForTimeout(1500), 箱.length === 7), 箱.length);
    await p.waitForTimeout(800); 見る('受け渡し箱: 届いた物が棚に出る', /IMG_4/.test(await 中()));
    // 宿には入ったのに 返事だけ失われた
    様 = '返事なし'; const 前回 = 回['受け渡し箱/置く']; await 入れる([await 品(p, 5)]); await 出た(p, '「IMG_5.webp」は、'); 様 = 'よい'; await 今すぐ(p); await まで(() => false, 2500);
    見る('受け渡し箱: 返事だけ失われた時は、送り直さない（二重にしない）', 箱.length === 8 && 回['受け渡し箱/置く'] === 前回 + 1 && await 残り(p) === 0, 箱.length + ' ' + (回['受け渡し箱/置く'] - 前回) + ' 残り' + await 残り(p));
    // 字も同じ
    様 = '500'; const 欄 = p.locator('.uw-字').first(); await 欄.fill('夜のめも'); await p.locator('[data-uw="字を置く"]').first().click().catch(() => { }); await p.waitForTimeout(2500); const 欄の字 = await 欄.inputValue(); 様 = 'よい'; await 今すぐ(p); 見る('受け渡し箱: 字も預かって届く・欄は空になる', await まで(() => 箱.length === 9 && 箱[0].文 === '夜のめも') && 欄の字 === '', 箱.length + '「' + 欄の字 + '」');
    // 閉じて開き直しても届く
    様 = '500'; await 入れる([await 品(p, 6)]); await 出た(p, '「IMG_6.webp」は、'); await p.close(); 様 = 'よい'; p = await 開く頁(c); 見る('受け渡し箱: 閉じて開き直しても、預かった物が届く', await まで(() => 箱.length === 10, 15000) && (await p.waitForTimeout(1500), 箱.length === 10), 箱.length);
    // 断られた物は預からない
    様 = '断り'; await 開(p, '受け渡し箱'); await p.waitForTimeout(1000); await 入れる([await 品(p, 7)]); 見る('受け渡し箱: 断られた物は預からず、わけを言う', await 出た(p, '重すぎる') && await 残り(p) === 0); 様 = 'よい';
    見る('受け渡し箱: 前の中身は消えていない', 箱.some(x => x.id === 'mae1')); 見る('受け渡し箱: 同じ物が2つ無い', new Set(箱.map(x => x.b64 || x.文)).size === 箱.length); await c.close();
  })();
  if (!組 || 組 === 'デザイン帳') await (async () => {
    帳 = 始めの帳(); 様 = 'よい'; const c = await 部屋(); let p = await 開く頁(c); await 開(p, 'デザイン帳'); await p.waitForTimeout(1500);
    const 札 = () => p.evaluate(() => document.querySelectorAll('.ek .dz-棚 button.dz-品').length);
    const しまう = async (品々, 待) => { const w = p.waitForEvent('filechooser', { timeout: 6000 }); w.catch(() => { }); await p.locator('.土台-ページ[data-ページ="お絵かき"] .d2-上>button:visible', { hasText: '写真' }).first().click({ timeout: 5000 }); await (await w).setFiles(品々); await p.locator('.土台-ページ[data-ページ="お絵かき"] .d2-上>button:visible', { hasText: 'しまう' }).waitFor({ timeout: 8000 }); if (待) await p.waitForTimeout(待); await p.locator('.土台-ページ[data-ページ="お絵かき"] .d2-上>button:visible', { hasText: 'しまう' }).click({ timeout: 5000 }); };
    見る('デザイン帳: 前の4枚が出る', await 札() === 4, await 札());
    await しまう([await 品(p, 1), await 品(p, 2)], 2200); 見る('デザイン帳: 選んで2秒おいてから しまう でも、2枚とも入る', await 出た(p, '2枚しまったよ') && 帳.length === 6 && 帳.slice(0, 2).every(x => x.b64.length > 1000 && x.小.length > 200), 帳.length);
    await p.waitForTimeout(800); 見る('デザイン帳: 前の4枚と合わせて6枚が並ぶ', await 札() === 6, await 札());
    様 = '500'; await しまう([await 品(p, 3)]); 見る('デザイン帳: 送れない時は 預かったと言う', await 出た(p, '宿が預かったよ') && await 残り(p) === 1 && 帳.length === 6); 様 = 'よい'; await 今すぐ(p);
    見る('デザイン帳: 宿が戻ったら、1回だけ届いて 並ぶ', await まで(() => 帳.length === 7) && (await p.waitForTimeout(2500), 帳.length === 7) && await 札() === 7, 帳.length + ' ' + await 札());
    様 = '返事なし'; const 前回 = 回['デザイン帳/足す']; await しまう([await 品(p, 4)]); await まで(() => 回['デザイン帳/足す'] > 前回); await p.waitForTimeout(1200); 様 = 'よい'; await 今すぐ(p); await p.waitForTimeout(3000);
    見る('デザイン帳: 返事だけ失われた時は、送り直さない（二重にしない）', 帳.length === 8 && 回['デザイン帳/足す'] === 前回 + 1 && await 残り(p) === 0, 帳.length + ' ' + (回['デザイン帳/足す'] - 前回) + ' 残り' + await 残り(p));
    // 題が空の ちがう絵を続けて: 取り違えて捨てない
    様 = '500'; await しまう([await 品(p, 5), await 品(p, 6)]); await 出た(p, '2枚は宿が預かったよ'); 様 = 'よい'; await 今すぐ(p); 見る('デザイン帳: 預かった2枚が どちらも届く', await まで(() => 帳.length === 10, 15000) && (await p.waitForTimeout(1500), 帳.length === 10), 帳.length);
    見る('デザイン帳: 前の4枚は そのまま・同じ絵が2つ無い', [1, 2, 3, 4].every(i => 帳.some(x => x.id === 'dz' + i)) && new Set(帳.map(x => x.小)).size === 帳.length); await c.close();
  })();
  見る('画面のまちがいが無い', !誤.length, 誤.join(' | '));
  await b.close(); 鯖.close(); 口.close(); console.log(失 ? '❌ ' + 失 + '件' : '✅ 全部通った'); process.exit(失 ? 1 : 0);
})().catch(e => { console.log('❌ 止まった', String(e.message).slice(0, 400)); process.exit(1); });
