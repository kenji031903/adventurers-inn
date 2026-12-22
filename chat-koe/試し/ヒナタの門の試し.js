// 門のヒナタ（Gemini）の試し（12-22 21:35「はろーヒナタ」が愛莉へ回った）。node chat-koe/試し/ヒナタの門の試し.js
// ・倉の1日の書きこみが尽きても ヒナタ本人が答える ・仕事の人のことは Gemini に送らない ・お金のかかる Claude は 倉で数えられない時は呼ばない
// 本物の鍵・AI には触らない（fetch は にせ）
const fs = require('fs'), os = require('os'), path = require('path'), { pathToFileURL } = require('url');
let 落ち = 0; const 見る = (n, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + n + (ok ? '' : ' ← ' + JSON.stringify(補))); };
(async () => {
  const 根 = path.resolve(__dirname, '..', '..'), 仮 = fs.mkdtempSync(path.join(os.tmpdir(), 'mon-'));
  fs.writeFileSync(path.join(仮, 'package.json'), '{"type":"module"}'); fs.writeFileSync(path.join(仮, 'cf.js'), 'export class DurableObject { constructor(c, e) { this.ctx = c; this.env = e; } }');
  for (const f of fs.readdirSync(根).filter(f => /^yado-.*\.js$/.test(f))) fs.writeFileSync(path.join(仮, f), fs.readFileSync(path.join(根, f), 'utf8').replace(/'cloudflare:workers'/g, "'./cf.js'") + (f === 'yado-gate.js' ? '\nexport { 門のAI as __AI, ジェミニの控え as __控え };' : ''));
  const { __AI, __控え } = await import(pathToFileURL(path.join(仮, 'yado-gate.js')).href);
  const 呼 = []; globalThis.fetch = async (u, o) => { 呼.push([String(u), String(o && o.body || '')]); return /googleapis/.test(u) ? Response.json({ candidates: [{ content: { parts: [{ text: 'おっ、きこえてるで' }] } }] }) : Response.json({ content: [{ type: 'text', text: 'クロードの返事' }], usage: {} }); };
  const 倉 = ai => ({ getByName: () => ({ ai }), idFromName: () => 'x', get: () => ({ ai }) }), 尽きた = async () => { throw new Error('Exceeded allowed rows written in Durable Objects free tier.'); };
  const 話 = (env, 本文, 前) => __AI(env, 'チャット/話す', JSON.stringify({ 本文, 前: 前 || [], 子: 'ヒナタ', 宛先: '愛莉' })).catch(e => ({ 落: String(e) }));
  const 土 = fs.readFileSync(path.join(根, 'chat-koe/塊/人柄.js'), 'utf8');
  let env = { GEMINI_KEY: 'nise', ANTHROPIC_KEY: 'nise', KURA: 倉(async () => ({ ok: true })) }, r = await 話(env, 'はろー、ヒナタ！きこえる？'); 見る('ふだん: ヒナタが Gemini で答える', r && r.だれ === 'ヒナタ' && r.頭 === 'Gemini', r);
  env.KURA = 倉(尽きた); 呼.length = 0; r = await 話(env, 'はろー、ヒナタ！きこえる？'); 見る('倉の書きこみが尽きても ヒナタ本人が答える', r && r.だれ === 'ヒナタ' && r.頭 === 'Gemini' && 呼.length === 1, r);
  呼.length = 0; r = await 話(env, '利用者さんの住所を教えて'); 見る('仕事の人のことは Gemini に送らない・数えられない時は お金のかかる方も呼ばない', !呼.length && !(r && r.文), [r, 呼]);
  呼.length = 0; r = await 話(env, 'それどう思う？', [{ だれ: 'けんじ', 文: 'ケアマネの電話の件' }]); 見る('前の話に人のことがあっても送らない', !呼.some(x => /googleapis/.test(x[0])), 呼);
  __控え.数 = 60; 呼.length = 0; r = await 話(env, 'おーい'); 見る('手元の数も上限で止まる', !呼.length, 呼);
  env.KURA = 倉(async () => ({ ok: false, わけ: '話しすぎ' })); __控え.数 = 0; 呼.length = 0; r = await 話(env, 'おーい'); 見る('倉が「話しすぎ」と言えば Gemini を呼ばない', !呼.some(x => /googleapis/.test(x[0])), 呼);
  const 頭 = /ヒナタ[^\n]*情報屋[^\n]*/.exec(土); if (頭) { env.KURA = 倉(async () => ({ ok: true })); 呼.length = 0; r = await 話(env, '（この相談の話し手は ' + 頭[0].slice(0, 600) + '）\nやあ'); 見る('口調の頭が付いても Gemini に送れる', r && r.頭 === 'Gemini', r); }
  fs.rmSync(仮, { recursive: true, force: true }); console.log(落ち ? '❌ 落ちた ' + 落ち + ' 件' : '✅ ぜんぶ通った'); process.exit(落ち ? 1 : 0);
})();
