// 作業場の棚の印（★・アーカイブ・ゴミ箱）が、揃える覚えの1枚の紙から 自分だけの行へ移っても 1つも減らない試し（01-01）。NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/棚の印の引っこしの試し.js
// 本物の門の字（yado-gate.js）を 手元の SQLite で動かし、宿の画面をつなぐ。外へは出ない。前と後の数は機械で数える
require('./家なし.js');
const fs = require('fs'), os = require('os'), path = require('path'), { pathToFileURL } = require('url'), { chromium } = require('playwright');
let 落ち = 0; const 見る = (n, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + n + (ok ? '' : ' ← ' + (JSON.stringify(補) || '').slice(0, 400))); }, 待 = ms => new Promise(f => setTimeout(f, ms));
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml' };
(async () => {
  let DB; try { DB = require('node:sqlite').DatabaseSync; } catch (e) { console.log('（この node には SQLite がないので飛ばした）'); return; }
  const 根 = path.resolve(__dirname, '..', '..'), 仮 = fs.mkdtempSync(path.join(os.tmpdir(), 'tanajirushi-'));
  fs.writeFileSync(path.join(仮, 'package.json'), '{"type":"module"}'); fs.writeFileSync(path.join(仮, 'cf.js'), 'export class DurableObject { constructor(c, e) { this.ctx = c; this.env = e; } }');
  for (const f of fs.readdirSync(根).filter(f => /^yado-.*\.js$/.test(f))) { let t = fs.readFileSync(path.join(根, f), 'utf8').replace(/'cloudflare:workers'/g, "'./cf.js'"); if (f === 'yado-gate.js') t = t.replace('async function 通った人か(req) {', "async function 通った人か(req) { return '人';"); fs.writeFileSync(path.join(仮, f), t); }
  const 門 = await import(pathToFileURL(path.join(仮, 'yado-gate.js')).href), 棚 = {}, 倉々 = {}, ctx = { waitUntil: p => { Promise.resolve(p).catch(() => { }); } };
  const 起こす = n => { const db = 棚[n] || (棚[n] = new DB(':memory:')); return new 門.YadoKura({ id: { n }, getWebSockets: () => [], storage: { sql: { exec: (q, ...a) => { const st = db.prepare(q); let 行 = [], w = 0; if (/^\s*SELECT/i.test(q)) 行 = st.all(...a); else w = Number(st.run(...a).changes) || 0; return { toArray: () => 行, one: () => 行[0], rowsWritten: w, rowsRead: 行.length }; } } } }, env); };
  const env = { YADO_KEY: 'x', HONKAN_URL: 'https://script.google.com/macros/s/x/exec', KURA: { idFromName: n => ({ n, equals: o => o && o.n === n }), get: id => 倉々[id.n] || (倉々[id.n] = 起こす(id.n)) } };
  const 共 = async d => JSON.parse(await (await 門.default.fetch(new Request('https://yado.test/_kotae', { method: 'POST', body: JSON.stringify({ 共: d }) }), env, ctx)).text()).値 || {};
  const 作る = (頭, n) => { const o = {}; for (let i = 0; i < n; i++) o['絵/' + 頭 + String(i).padStart(5, '0') + '-abcdefghij'] = 1700000000000 + i; return o; }, 数 = v => v ? [v.星, v.蔵, v.捨].map(x => Object.keys(x || {}).length).join('・') : 'なし';
  const 前の時 = Date.now() - 864e5, 前 = { 星: 作る('hoshi', 120), 蔵: 作る('kura', 300), 捨: 作る('sute', 40) };
  await 共({ 書く: { 揃え: { 値: { '作業場/棚の印': { 値: 前, 時: 前の時 }, 'メニュー/ためし': { 値: 'のこる', 時: 5 } }, 時: 前の時 } } });
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox'] });
  const 端末 = async () => {
    const c = await b.newContext({ viewport: { width: 1280, height: 800 }, serviceWorkers: 'block' });
    await c.route(/.*/, async r => {
      const q = r.request(), u = new URL(q.url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname);
      if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
      if (道 === '/_kotae') { const d = JSON.parse(q.postData() || '{}'); return r.fulfill({ json: d.共 ? { 値: await 共(d.共) } : { 値: {}, 答え: [], 帳: [], 行々: [], 今: 1 } }); }
      if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
      let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' });
      return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
    });
    const p = await c.newPage(); p.誤 = []; p.on('pageerror', e => p.誤.push(String(e))); await p.goto('https://yado.test/chat-koe/'); await 待(7000); return p;
  }, 手元 = p => p.evaluate(() => (JSON.parse(localStorage.getItem('チャットと声/揃え') || '{}')['作業場/棚の印'] || {}).値), 門の = async () => (await 共({ 読む: ['揃え:作業場/棚の印', '揃え'] })), 値 = x => x && (typeof x.値 === 'string' ? JSON.parse(x.値) : x.値);
  const いる = '120・300・40'; const p = await 端末(); let v = await 手元(p); 見る('古い1枚の紙にあった印が 画面に届く（前 ' + いる + ' → 後 ' + 数(v) + '）', 数(v) === いる, v);
  let g = await 門の(); 見る('門では 自分だけの行へ移っている（数は同じ）', 数(値(g['揃え:作業場/棚の印'])) === いる, 数(値(g['揃え:作業場/棚の印']))); 見る('　同じ紙の ほかの決めは残る', ((値(g.揃え) || {})['メニュー/ためし'] || {}).値 === 'のこる', Object.keys(値(g.揃え) || {}));
  // 5万字をこえる印（2000個）も 門に入り、2台目に全部届く
  const 大 = { 星: 作る('hoshi', 120), 蔵: 作る('kura', 2000), 捨: 作る('sute', 40) }; await p.evaluate(大 => { const k = 'チャットと声/揃え', x = JSON.parse(localStorage.getItem(k)); x['作業場/棚の印'] = { 値: 大, 時: Date.now() }; localStorage.setItem(k, JSON.stringify(x)); }, 大); await p.reload(); await 待(9000);
  g = await 門の(); 見る('5万字をこえる印も 門に入る（' + JSON.stringify(大).length + '字）', 数(値(g['揃え:作業場/棚の印'])) === '120・2000・40', 数(値(g['揃え:作業場/棚の印'])));
  const q = await 端末(); v = await 手元(q); 見る('　2台目の端末にも 全部届く', 数(v) === '120・2000・40', 数(v));
  // まだ古い版を開いている端末が、古い紙の方へ後から書いた時
  const 後 = JSON.parse(JSON.stringify(前)); 後.星['絵/atokara'] = 1; /* 古い紙は5万字までなので、入る大きさで */ await 共({ 書く: { 揃え: { 値: { '作業場/棚の印': { 値: 後, 時: Date.now() + 1000 }, 'メニュー/ためし': { 値: 'のこる', 時: 5 } }, 時: Date.now() + 1000 } } }); await q.reload(); await 待(7000);
  見る('古い版の端末が 後から付けた印も 拾う', 数(await 手元(q)) === '121・300・40', 数(await 手元(q)));
  見る('画面のまちがいは出ない', !p.誤.length && !q.誤.length, p.誤.concat(q.誤)); await b.close(); console.log(落ち ? '落ちた ' + 落ち : '全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.log('まちがい ' + e); process.exit(1); });
