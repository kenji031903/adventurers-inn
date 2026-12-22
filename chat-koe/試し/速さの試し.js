// 戻り止め（12-22 ケンジ「読み込みの速さ」）: node chat-koe/試し/速さの試し.js （NODE_PATH に npm root -g・CHROMIUM にブラウザの場所）
//  1) 絵の倉 の 集める: 切れ切れに同時に読んで、つないだ中身が元と同じ・失敗の読み直し・前のやり方の返事
//  2) 動く服: 全部届く前に動き出す・二重に読まない・2回目は端末から・途中で切れても立て直る
//  3) ドライブの動画: 見張り役（sw.js）を通して 届いた分から見られる・飛ばせる・2回目は端末から・棚があふれても ほかの棚の絵は残る
const http = require('http'), fs = require('fs'), path = require('path'), 根 = path.resolve(__dirname, '..', '..'), M = 1048576; let 落 = 0; const 見 = (n, ok, 他) => { console.log((ok ? '✅ ' : '❌ ') + n + (他 === undefined ? '' : '  ' + JSON.stringify(他))); if (!ok) 落++; };
async function 集めるの試し() {
  let 口 = null; const o = new Proxy(function () { }, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : o, apply: () => o });
  new Function('window', '土台', fs.readFileSync(path.join(根, 'chat-koe/塊/絵の倉.js'), 'utf8'))({}, { 塊を登録: (n, f) => { try { f({ しまう: { 読む: (k, d) => d, 書く() { } }, 絵: { 預ける: x => { 口 = x; } }, 設定: o, 部品: o, 知らせ: o }); } catch (e) { if (!口) throw e; } } });
  let ちがう = [];
  for (const 長 of [1, 1000, M - 1, M, M + 1, 4 * M, 4 * M + 5, 6 * M, 6 * M + 1, 13 * M + 77]) for (const 見込 of [0, 長, 長 + 9 * M]) {
    const 元 = Buffer.alloc(長); for (let i = 0; i < 長; i += 997) 元[i] = i % 251; let 同 = 0, 山 = 0;
    const g = 口.集める({ 大きさ: 見込, 読む: async (s, l) => { 同++; 山 = Math.max(山, 同); await new Promise(r => setTimeout(r, Math.random() * 5)); 同--; if (s >= 長) throw new Error('終わりの先'); return { u: new Uint8Array(元.subarray(s, s + l)), 全体: 長, 型: s ? '' : 'video/mp4' }; } });
    const 位 = Math.floor(長 * 0.7), q = await g.部(位), b = await g.約, a = Buffer.from(await b.arrayBuffer()); if (!(a.equals(元) && b.type === 'video/mp4' && q.u[0] === 元[位] && 山 <= 7)) ちがう.push([長, 見込, 山]);
  }
  見('集める: 大きさ10通り×見込み3通りで中身が同じ', !ちがう.length, ちがう.length ? ちがう : undefined);
  const 元 = Buffer.alloc(M + 500000, 7); 元[M + 3] = 9; let g = 口.集める({ 読む: async () => ({ u: new Uint8Array(元), 全体: 元.length, 型: 'image/jpeg' }) });
  見('集める: いつも丸ごと返す前のやり方でも同じ', Buffer.from(await (await g.約).arrayBuffer()).equals(元));
  let 回 = 0; g = 口.集める({ 読む: async (s, l) => { if (s === 2 * M && !回++) throw new Error('一度だけ'); return { u: new Uint8Array(Math.min(l, 5 * M - s)), 全体: 5 * M }; } }); 見('集める: 1切れの1回の失敗は読み直す', (await g.約).size === 5 * M);
  g = 口.集める({ 読む: async s => { if (s) throw new Error('だめ'); return { u: new Uint8Array(M), 全体: 3 * M }; } }); 見('集める: 続けて失敗したら誤りを返す（終わらない待ちにしない）', await g.約.then(() => false, e => e.message === 'だめ'));
}
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.webm': 'video/webm', '.webmanifest': 'application/json' };
const 帳 = []; let 切る = 0, 速さ = 400000; // 1秒に送る量（動画だけ細くする）
const 鯖 = http.createServer(async (q, s) => {
  const p = decodeURIComponent(q.url.split('?')[0]); let f = path.join(根, p); if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); if (!fs.existsSync(f)) { s.statusCode = 404; return s.end(); }
  let b = fs.readFileSync(f); s.setHeader('Content-Type', 型[path.extname(f)] || 'application/octet-stream');
  if (f.endsWith('絵の倉.js')) b = Buffer.from(b.toString().replace('道具.絵.預ける({', 'window.__kura = { 取る: 取る, あるなら: あるなら, 流して見る: 流して見る, 目次: function () { return 目次; }, 減らす: function () { return 倉().then(減らす); }, 足す: function (k, n) { 目次.push([k, n, Date.now()]); } }; 道具.絵.預ける({'));
  if (f.endsWith('動く絵.js')) b = Buffer.from(b.toString().replace('道具.動く絵.預ける({', 'window.__ugoku = { 出す: 出す }; 道具.動く絵.預ける({'));
  if (!f.endsWith('.webm')) return s.end(b);
  帳.push(p); s.setHeader('Content-Length', b.length); s.setHeader('Cache-Control', 'no-store'); const 終 = 切る && 切る-- ? b.length / 2 : b.length;
  for (let i = 0; i < 終; i += 32768) { if (s.destroyed) return; s.write(b.subarray(i, i + 32768)); await new Promise(r => setTimeout(r, 32768 / 速さ * 1000)); } if (終 < b.length) return s.destroy(); s.end();
});
(async () => {
  await 集めるの試し(); await new Promise(r => 鯖.listen(0, r)); const 源 = 'http://localhost:' + 鯖.address().port;
  const { chromium } = require('playwright'), b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox', '--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE localhost'] }), p = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  await p.addInitScript(() => { try { localStorage.setItem('x', '1'); } catch (e) { } }); await p.goto(源 + '/chat-koe/'); await p.waitForFunction(() => window.__ugoku && window.__kura && document.querySelector('.土台-ページ'));
  const 出す = (鍵, 高) => p.evaluate(async ([鍵, 高]) => { let 箱 = document.getElementById('tameshi'); if (箱) 箱.remove(); 箱 = document.createElement('div'); 箱.id = 'tameshi'; 箱.style.cssText = 'position:fixed;left:0;top:0;width:380px;height:' + 高 + 'px;z-index:99999;background:#363'; document.body.appendChild(箱); const t0 = performance.now(), h = window.__ugoku.出す(箱, { 鍵 }); window.__h = h; while (!h.出たか() && performance.now() - t0 < 15000) await new Promise(f => setTimeout(f, 20)); return { 出た: h.出たか(), ms: Math.round(performance.now() - t0), 数: 箱.querySelectorAll('video').length }; }, [鍵, 高]);
  const 数 = n => 帳.filter(x => x.endsWith(n)).length, ある = k => p.evaluate(k => window.__kura.目次().some(x => x[0].includes(k)), k), 待つ = async (f, ms) => { for (let t = 0; t < ms; t += 100) { if (await f()) return true; await p.waitForTimeout(100); } return false; };
  const 甲 = 'gh:愛莉_スタークウェーサー_立つ.webm', 甲の = '動く服/愛莉_スタークウェーサー_立つ.webm', 大きさ = fs.statSync(path.join(根, 'chat-koe/絵', 甲の)).size, 全部ms = 大きさ / 速さ * 1000;
  let r = await 出す(甲, 300); 見('動く服: 全部届く（' + Math.round(全部ms) + 'ms）より前に動き出す', r.出た && r.ms < 全部ms * 0.6, r);
  見('動く服: 届き終わったら端末にしまう', await 待つ(() => ある(甲), 全部ms + 6000)); 見('動く服: 二重に読まない', 数(甲の) === 1, 数(甲の));
  見('動く服: 終わりまで行っても回り続ける', await p.evaluate(async () => { const v = document.querySelector('#tameshi video'); v.currentTime = v.duration - 0.4; for (let t = 0; t < 60; t++) { await new Promise(f => setTimeout(f, 100)); if (!v.seeking && v.currentTime > 0.05 && v.currentTime < v.duration - 0.5) return !v.paused && !v.ended; } return false; }));
  await p.evaluate(() => window.__h.消す()); r = await 出す(甲, 300); 見('動く服: 2回目は端末から（読みに行かない）', r.出た && r.ms < 1500 && 数(甲の) === 1, r);
  速さ = 1500000; r = await 出す(甲, 800); const 大の = 数('動く服/大/愛莉_スタークウェーサー_立つ.webm'); 見('動く服: 大きく出す所は、手元の小さい方がすぐ出る', r.出た && r.ms < 1500, r);
  見('動く服: 大きい方が届いたら入れ替わる（1本だけ残る）', await 待つ(() => p.evaluate(() => { const v = document.querySelectorAll('#tameshi video'); return v.length === 1 && v[0].videoHeight > 700 && !v[0].paused; }), 9000), 大の);
  切る = 1; 速さ = 900000; r = await 出す('gh:奈央_メイド服_歩く.webm', 300); 見('動く服: 途中で電波が切れても、読み直して動き続ける', await 待つ(() => p.evaluate(() => { const v = document.querySelector('#tameshi video'); return v && !v.paused && !v.error && v.style.opacity === '' && v.src.startsWith('blob:') && window.__kura.目次().some(x => x[0].includes('奈央_メイド服_歩く')); }), 12000), 数('動く服/奈央_メイド服_歩く.webm')); await p.evaluate(() => document.getElementById('tameshi').remove());
  // ドライブの動画のまね: 1切れ 700ms
  await p.evaluate(async () => { await navigator.serviceWorker.register('sw.js', { scope: './' }); while (!navigator.serviceWorker.controller) await new Promise(f => setTimeout(f, 50)); });
  速さ = 5e7; const 動 = await p.evaluate(async () => {
    const 元 = new Uint8Array(await (await fetch('絵/動く服/大/愛莉_スタークウェーサー_座る.webm')).arrayBuffer()), v = document.createElement('video'), o = { 呼: 0 }; v.muted = true; v.id = 'dv'; v.style.cssText = 'position:fixed;left:0;top:0;width:300px;z-index:99999'; document.body.appendChild(v); const t0 = performance.now(); let 済 = 0;
    const 読む = async (s, l) => { o.呼++; await new Promise(f => setTimeout(f, s ? 2500 : 700)); return { u: 元.slice(s, s + l), 全体: 元.length, 型: 'video/webm' }; };
    window.__kura.流して見る(v, '秘密/動画/tameshi1', { 読む, 大きさ: 元.length, 型: 'video/webm', 進み: x => { if (x >= 1) 済 = 済 || performance.now() - t0; }, 出た: () => { o.出た = Math.round(performance.now() - t0); }, 誤り: e => { o.誤 = String(e); } });
    while (!(済 && o.出た) && performance.now() - t0 < 12000) await new Promise(f => setTimeout(f, 30)); o.全部 = Math.round(済); o.流 = v.src.includes('_nagashi'); v.currentTime = 7; for (let t = 0; t < 60 && !(v.currentTime > 7.05); t++) await new Promise(f => setTimeout(f, 100)); o.飛んだ = v.currentTime; const 呼 = o.呼;
    const w = document.createElement('video'); w.muted = true; document.body.appendChild(w); window.__kura.流して見る(w, '秘密/動画/tameshi1', { 読む, 出た: () => { o.二回目 = true; } }); await new Promise(f => setTimeout(f, 800)); o.二回目の呼 = o.呼 - 呼; v.remove(); w.remove(); return o; });
  見('ドライブの動画: 全部届く前に見られる', 動.出た && 動.出た < 動.全部 && 動.流, 動); 見('ドライブの動画: 先の場面へ飛ばせる', 動.飛んだ > 7); 見('ドライブの動画: 2回目は宿を呼ばない', 動.二回目 && 動.二回目の呼 === 0);
  const 棚 = await p.evaluate(async () => { const k = window.__kura; await k.取る('絵日記/2026-12/a.webp', () => new Blob([new Uint8Array(1000)])); k.足す('秘密/動画/ookii1', 400e6); k.足す('秘密/動画/ookii2', 400e6); await k.減らす(); const m = k.目次().map(x => x[0]); return [m.includes('絵日記/2026-12/a.webp'), m.some(x => x.includes('スタークウェーサー_立つ')), m.includes('秘密/動画/ookii1'), m.includes('秘密/動画/ookii2')]; });
  見('倉: 大きい動画で写真や服が追い出されない・古い動画から消す', JSON.stringify(棚) === '[true,true,false,true]', 棚);
  await b.close(); 鯖.close(); process.exit(落 ? 1 : 0);
})().catch(e => { console.log('❌ 止まった ' + String(e && e.stack || e).slice(0, 600)); process.exit(1); });
