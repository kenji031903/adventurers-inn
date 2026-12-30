// 宿が開くかだけを見る、いちばん小さい試し（12-24）。main に出した直後に GitHub の機械が流し、3回とも開かなければ 前の版に戻す（mimawari/miharu.mjs）。
//   node chat-koe/試し/開くかの試し.js [宿の置き場（無ければ この倉庫）]     終わりの番号: 0 開く・1 開かない・2 この試し自体が動かない・3 開くがチャットで字を送れない
// ・見る物は「これがだめなら宿が使えない」物だけ: 頁が出る・⚠ 配線なし・門が動く（人は通す・知らない人は通さない・話を書いて読める）。チャットで字を送れるかは 別の番号で知らせる
//   見た目や細かい動きは見ない（そちらは ほかの試し。ここが厳しすぎると、使える版まで戻してしまう）
const fs = require('fs'), os = require('os'), path = require('path'), { pathToFileURL } = require('url'), 根 = path.resolve(process.argv[2] || path.join(__dirname, '..', '..'));
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.webmanifest': 'application/json' };
let 落ち = 0, 注意 = 0; const 見る = (n, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + n + (ok ? '' : ' ← ' + JSON.stringify(補 === undefined ? '' : 補).slice(0, 500))); }, 待 = ms => new Promise(f => setTimeout(f, ms));
async function 門を見る() {
  let DB; try { DB = require('node:sqlite').DatabaseSync; } catch (e) { return console.log('（この node には SQLite がないので 門は飛ばした）'); }
  const 仮 = fs.mkdtempSync(path.join(os.tmpdir(), 'aku-')); fs.writeFileSync(path.join(仮, 'package.json'), '{"type":"module"}'); fs.writeFileSync(path.join(仮, 'cf.js'), 'export class DurableObject { constructor(c, e) { this.ctx = c; this.env = e; } }');
  for (const 通 of ['知らない人', '人']) { const d = path.join(仮, 通 === '人' ? 'a' : 'b'); fs.mkdirSync(d); fs.copyFileSync(path.join(仮, 'package.json'), path.join(d, 'package.json')); fs.copyFileSync(path.join(仮, 'cf.js'), path.join(d, 'cf.js'));
    for (const f of fs.readdirSync(根).filter(f => /^yado-.*\.js$/.test(f))) { let t = fs.readFileSync(path.join(根, f), 'utf8').replace(/'cloudflare:workers'/g, "'./cf.js'"); if (通 === '人' && f === 'yado-gate.js') t = t.replace('async function 通った人か(req) {', "async function 通った人か(req) { return '人';"); fs.writeFileSync(path.join(d, f), t); } }
  const 倉々 = {}, env = { YADO_KEY: 'tameshi', KURA: { idFromName: n => ({ n, equals: o => o && o.n === n }), get: id => 倉々[id.n] || (倉々[id.n] = (() => { const db = new DB(':memory:'); return new 門.YadoKura({ id: { n: id.n }, getWebSockets: () => [], storage: { sql: { exec: (q, ...a) => { a = a.map(v => v instanceof ArrayBuffer ? new Uint8Array(v) : v === undefined ? null : v); const st = db.prepare(q); let 行 = [], w = 0; if (/^\s*SELECT/i.test(q)) 行 = st.all(...a); else w = Number(st.run(...a).changes) || 0; return { toArray: () => 行, one: () => 行[0], rowsWritten: w, rowsRead: 行.length }; } } } }, env); })()) } }, ctx = { waitUntil: p => Promise.resolve(p).catch(() => { }) };
  let 門; try { 門 = await import(pathToFileURL(path.join(仮, 'b', 'yado-gate.js')).href); const r = await 門.default.fetch(new Request('https://yado.test/_key'), env, ctx); 見る('門: 印の無い人は通さない', r.status === 403, r.status);
    門 = await import(pathToFileURL(path.join(仮, 'a', 'yado-gate.js')).href); const 呼 = async (道, 体) => { const r = await 門.default.fetch(new Request('https://yado.test' + 道, 体 ? { method: 'POST', body: JSON.stringify(体) } : {}), env, ctx); return [r.status, await r.json()]; };
    const k = await 呼('/_key'); 見る('門: 通った人には鍵を渡す', k[0] === 200 && k[1].鍵 === 'tameshi', k); const x = { id: 'tameshi-0001', だれ: 'けんじ', 文: 'やあ', 時: Date.now(), 更: Date.now() }, h = await 呼('/_kotae', { 話: { 出す: [x], から: 0 } }); 見る('門: 話を書いて読める', h[0] === 200 && (h[1].行々 || []).some(y => y.id === x.id), h);
  } catch (e) { 見る('門が動く', false, String(e && e.stack || e)); }
  fs.rmSync(仮, { recursive: true, force: true });
}
(async () => {
  await 門を見る();
  let b; try { b = await require('playwright').chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox'] }); } catch (e) { console.log('ブラウザが動かない: ' + String(e).slice(0, 300)); process.exit(落ち ? 1 : 2); }
  for (const [名, w, h] of [['スマホ', 390, 800], ['パソコン', 1280, 800]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block', timezoneId: 'Asia/Tokyo', hasTouch: w < 700 }); await ctx.route(/.*/, async r => {
      const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname);
      if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } }); if (道 === '/_kotae') return r.fulfill({ json: { 値: {}, 答え: [], 帳: [], 行々: 話々, 今: 1 } });
      if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
      let f = path.join(根, 道); if (道.endsWith('/')) f = path.join(f, 'index.html'); if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
    });
    let 話々 = [];
    const p = await ctx.newPage(), 誤 = []; p.on('pageerror', e => 誤.push(String(e).slice(0, 300)));
    try {
      await p.goto('https://yado.test/chat-koe/'); for (let i = 0; i < 60; i++) { await 待(500); if (await p.evaluate(() => !!(window.土台 && window.土台.様子().開いた)).catch(() => false)) break; } await 待(1500);
      const y = await p.evaluate(() => window.土台 ? { 開: window.土台.様子().開いた, ま: window.土台.様子().まちがい.slice(0, 4), 塊: window.土台.様子().塊.length } : null); 見る(名 + ': 宿が開く・⚠ 配線なし', y && y.開 && !y.ま.length && y.塊 > 40 && !誤.length, [y, 誤.slice(0, 3), await p.title()]); if (!y || !y.開) continue;
      try { // ここは部品の名（class）に頼るので、だめでも「開かない」には数えない（名を替えただけの版まで 戻してしまわないように）
        await p.evaluate(() => { const c = document.querySelector('.土台-話す'); if (c && c.hidden) document.querySelector('.土台-灯').click(); }); await 待(900); const 見え = s => p.locator(s + ':visible').first();
        if (await 見え('.ch-部屋の行[data-部屋="愛莉"]').count()) await 見え('.ch-部屋の行[data-部屋="愛莉"]').click(); await 待(1000); await 見え('.nyu-欄').fill('ためしの字', { timeout: 6000 }); await 見え('.nyu-送').click({ timeout: 6000 }); await 待(900);
        const ok = await p.evaluate(() => [...document.querySelectorAll('.ch-列')].some(e => /ためしの字/.test(e.innerText))); if (!ok) 注意++; console.log((ok ? '✅ ' : '⚠ ') + 名 + ': チャットに字を書いて送れる');
      } catch (e) { 注意++; console.log('⚠ ' + 名 + ': チャットで字を送れない ← ' + String(e).slice(0, 200)); }
      // 話の入った宿を 開き直す（12-30: 空の宿だけ見ていて、始めの描画で落ちて 泡が1つしか出ない版を通した）
      話々 = [0, 1, 2, 3].map(i => ({ id: 'aku-tameshi-' + i, だれ: i % 2 ? '愛莉' : 'けんじ', 文: 'ひかえの字' + i, 時: Date.now() - 6e5 + i * 1000, 更: Date.now() - 6e5 + i * 1000, 状態: '', 部屋: '開発', 元: i % 2 ? 'aku-tameshi-' + (i - 1) : undefined }));
      await p.reload(); await 待(4000); await p.reload(); for (let i = 0; i < 40; i++) { await 待(500); if (await p.evaluate(() => !!(window.土台 && window.土台.様子().開いた)).catch(() => false)) break; } await 待(1500);
      const z = await p.evaluate(() => ({ ま: window.土台.様子().まちがい.slice(0, 4), 泡: [0, 1, 2, 3].filter(i => [...document.querySelectorAll('.ch-列')].some(e => e.textContent.includes('ひかえの字' + i))).length }));
      見る(名 + ': 話の入った宿を開き直しても ⚠ 配線なし・泡が全部ある', !z.ま.length && z.泡 === 4 && !誤.length, [z, 誤.slice(0, 3)]);
    } catch (e) { 見る(名 + ': 開いて動く', false, String(e).slice(0, 300)); }
    await ctx.close();
  }
  await b.close(); console.log(落ち ? '❌ 開かない（' + 落ち + '件）' : 注意 ? '⚠ 開くが、チャットで字を送れない' : '✅ 開く'); process.exit(落ち ? 1 : 注意 ? 3 : 0);
})();
