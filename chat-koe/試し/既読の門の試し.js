// 既読の門の試し（12-23 けんじ「考え始めた瞬間から既読をつけたい」「うまく届いてなかったら既読がつかないとか」）: 門が AI を呼ぶ直前にだけ しるし（x-yonda）を先に返すこと。
//   外へは何も出ない（にせの AI と にせの倉）。使い方: node chat-koe/試し/既読の門の試し.js
const fs = require('fs'), path = require('path'), os = require('os'), { pathToFileURL } = require('url');
const 根 = path.resolve(__dirname, '..', '..'); let 失 = 0; const 見る = (名, ok, 補) => { if (!ok) 失++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : '  ← ' + JSON.stringify(補 === undefined ? '' : 補))); };
(async () => {
  const 仮 = fs.mkdtempSync(path.join(os.tmpdir(), 'mon-')); fs.readdirSync(根).filter(f => /^yado-.*\.js$/.test(f)).map(f => f.slice(0, -3)).forEach(n => {
    let s = fs.readFileSync(path.join(根, n + '.js'), 'utf8').replace(/from '\.\/(yado-[a-z-]+)\.js'/g, "from './$1.mjs'").replace(/import \{ DurableObject \} from 'cloudflare:workers';/, 'class DurableObject { constructor(c, e) { this.ctx = c; this.env = e; } }');
    if (n === 'yado-gate') { const 前 = s; s = s.replace('async function 通った人か(req) {', "async function 通った人か(req) { return '人';"); if (s === 前) throw new Error('門の形が変わった'); } fs.writeFileSync(path.join(仮, n + '.mjs'), s); });
  const 門 = (await import(pathToFileURL(path.join(仮, 'yado-gate.mjs')))).default; let 様 = 'よい', 呼 = 0, 守 = { ok: true }, 記 = 0;
  globalThis.fetch = async u => { if (!/api\.anthropic\.com/.test(String(u))) throw new Error('外へは出ない'); 呼++; await new Promise(f => setTimeout(f, 400)); if (様 === '切れる') throw new Error('切れた'); return new Response(JSON.stringify(様 === 'よい' ? { content: [{ type: 'text', text: 'えへへ、おつかれさま' }], usage: {} } : {}), { status: 様 === 'よい' ? 200 : 529 }); };
  const 倉 = { idFromName: () => 1, get: () => new Proxy({}, { get: (t, k) => k === 'then' ? undefined : async () => { if (k === 'ai') { 記++; return 守; } return null; } }) };
  const env = { YADO_KEY: 'かぎ', ANTHROPIC_KEY: 'にせ', KURA: 倉 }, 待 = [], ctx = { waitUntil(p) { 待.push(p); } };
  const 呼ぶ = async 読 => { const t = Date.now(), r = await 門.fetch(new Request('https://yado.invalid/_saki?塊=' + encodeURIComponent('チャット') + '&する=' + encodeURIComponent('話す') + '&AI=1' + (読 ? '&' + encodeURIComponent('読') + '=1' : ''), { method: 'POST', body: JSON.stringify({ 本文: 'ただいま', 前: [], 子: '愛莉' }) }), env, ctx), 頭 = Date.now() - t; const 字 = await r.text(); return { 番: r.status, 印: r.headers.get('x-yonda'), 頭, 全: Date.now() - t, j: JSON.parse(字), 字 }; };
  let r = await 呼ぶ(false); 見る('頼まれていない時は 今までどおり（しるしなし）', r.番 === 200 && !r.印 && r.j.文 === 'えへへ、おつかれさま', r); const 記1 = 記;
  r = await 呼ぶ(true); 見る('考え始めた時に しるしが先に届き、答えはあとから同じ1本で来る（しるし ' + r.頭 + 'ms・答え ' + r.全 + 'ms）', r.番 === 200 && r.印 === '1' && r.頭 < 250 && r.全 >= 380 && r.j.文 === 'えへへ、おつかれさま', r);
  見る('AI を呼ぶ数も 倉に記す数も 前と同じ', 呼 === 2 && 記 === 記1 * 2, [呼, 記1, 記]);
  守 = { ok: false, わけ: 'きょうの分は使いきった' }; 呼 = 0; r = await 呼ぶ(true); 見る('考え始める前に断った時は しるしが付かない（既読にならない）', !r.印 && r.j.無 === true && !呼, r); 守 = { ok: true };
  for (const x of ['切れる', '混む']) { 様 = x; r = await 呼ぶ(true); 見る('考え始めたあとに だめになったら（' + x + '） 番号とわけが本文に入る', r.印 === '1' && r.番 === 200 && r.j.門の番号 >= 500 && !!r.j.わけ, r); }
  await Promise.allSettled(待); console.log(失 ? '❌ 落ちた ' + 失 + ' 件' : '✅ ぜんぶ通った'); process.exit(失 ? 1 : 0);
})();
