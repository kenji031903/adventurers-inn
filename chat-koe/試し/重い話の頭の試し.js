// 重い話だけ Sonnet の試し（12-24 頼み96）。node chat-koe/試し/重い話の頭の試し.js
// ・会議のまとめと ヒナタへの重い話（Gemini で返せない時）だけ Sonnet ・ほかは Haiku のまま ・Sonnet がだめなら Haiku、それもだめなら今までの道 ・お金は頭ごとの値段で数え、週 $10 と1日600回は変わらない
// 本物の鍵・AI には触らない（fetch は にせ）
const fs = require('fs'), os = require('os'), path = require('path'), { pathToFileURL } = require('url');
setInterval(() => { }, 1000); // 時間切れの試しの間、node を閉じさせない
let 落ち = 0; const 見る = (n, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + n + (ok ? '' : ' ← ' + JSON.stringify(補))); };
(async () => {
  const 根 = path.resolve(__dirname, '..', '..'), 仮 = fs.mkdtempSync(path.join(os.tmpdir(), 'mon-'));
  fs.writeFileSync(path.join(仮, 'package.json'), '{"type":"module"}'); fs.writeFileSync(path.join(仮, 'cf.js'), 'export class DurableObject { constructor(c, e) { this.ctx = c; this.env = e; } }');
  for (const f of fs.readdirSync(根).filter(f => /^yado-.*\.js$/.test(f))) fs.writeFileSync(path.join(仮, f), fs.readFileSync(path.join(根, f), 'utf8').replace(/'cloudflare:workers'/g, "'./cf.js'").replace('AIの強い待ち = 25000', 'AIの強い待ち = 80') + (f === 'yado-gate.js' ? '\nexport { 門のAI as __AI, AIの額 as __額, AIの週 as __週 };' : ''));
  const 門 = await import(pathToFileURL(path.join(仮, 'yado-gate.js')).href), { __AI, __額, __週 } = 門, 倉の組 = Object.values(門).find(c => typeof c === 'function' && c.prototype && c.prototype.ai);
  // 倉の AI の帳を、本物の ai() と 手元の SQLite で動かす
  const { DatabaseSync } = require('node:sqlite');
  function 新しい倉() {
    const db = new DatabaseSync(':memory:'), sql = { exec(q, ...a) { const s = db.prepare(q); let L = []; if (/^\s*SELECT/i.test(q)) L = s.all(...a); else s.run(...a); return { toArray: () => L }; } };
    const 主 = { sql, 種() { }, 時々() { }, ai: 倉の組.prototype.ai }; return { ai: async d => 主.ai(d), sql };
  }
  const 環 = (倉, 他) => Object.assign({ ANTHROPIC_KEY: 'nise', KURA: { getByName: () => 倉, idFromName: () => 'x', get: () => 倉 } }, 他);
  let 呼 = [], 答え方; const 良 = (文, u) => Response.json({ stop_reason: 'end_turn', content: [{ type: 'thinking', thinking: '', signature: 'x' }, { type: 'text', text: 文 }], usage: u || { input_tokens: 3000, output_tokens: 500 } });
  globalThis.fetch = async (u, o) => { const b = JSON.parse(o.body); 呼.push(Object.assign({ 先: String(u) }, b)); return 答え方(b, o, u); };
  const 話 = (env, d, 組) => { 呼 = []; return __AI(env, 組 || 'チャット/話す', JSON.stringify(d)); }, 型々 = () => 呼.map(x => x.model || 'gemini').join('→');
  const S = 'claude-sonnet-5-6', H = 'claude-haiku-5-5', まとめ = { 本文: '議題と意見', 前: [], 宛先: '愛莉', 会議: true, 重さ: '重い', 強い頭: true }, 出 = b => 良(b.model === S ? 'おすすめ: 強い方\n質問: いつ？' : 'おすすめ: 速い方\n質問: いつ？');
  // ---- どれが Sonnet か
  let 倉 = 新しい倉(), env = 環(倉), r; 答え方 = 出;
  r = await 話(env, まとめ); const 体 = 呼[0];
  見る('会議のまとめは Sonnet で返る（考えの塊は混ざらない）', 型々() === S && r.頭 === 'Sonnet' && r.文 === 'おすすめ: 強い方\n質問: いつ？', [型々(), r]);
  見る('Sonnet の頼み方: 考えを止めない・深さは output_config・温度などを送らない・字は広め', !('thinking' in 体) && 体.output_config.effort === 'low' && 体.max_tokens === 3000 && !['temperature', 'top_p', 'top_k', 'tool_choice'].some(k => k in 体) && 体.messages[体.messages.length - 1].role === 'user', 体);
  for (const [名, d, 組] of [
    ['会議の意見', Object.assign({}, まとめ, { 重さ: '軽い', 強い頭: undefined })], ['軽い雑談', { 本文: 'やあ', 子: '愛莉', 重さ: '軽い', 強い頭: false }], ['二段の1つ目（重いが 強い頭なし）', { 本文: '直して', 子: '愛莉', 重さ: '重い', 強い頭: false }],
    ['強い頭だけで 重さが軽い', { 本文: 'やあ', 重さ: '軽い', 強い頭: true }], ['雑談グループ', { 本文: 'みんな元気？', 重さ: '重い', 強い頭: true }, 'チャット/みんな']
  ]) { 答え方 = b => 良(組 ? '愛莉: 元気だよ' : 'やっほー'); r = await 話(env, d, 組); 見る(名 + 'は Haiku のまま', 型々() === H && 呼[0].thinking.type === 'disabled' && !呼[0].output_config && r && r.頭 !== 'Sonnet', [型々(), r]); }
  // ---- ヒナタ
  const ヒ = 本文 => ({ 本文, 子: 'ヒナタ', 宛先: '愛莉', 重さ: '重い', 強い頭: true });
  答え方 = (b, o, u) => /googleapis/.test(u) ? Response.json({ candidates: [{ content: { parts: [{ text: 'おっ、まかしとき' }] } }] }) : 良('おっ、' + 'なるほどやな。'.repeat(60));
  const ジ = 環(倉, { GEMINI_KEY: 'nise' });
  r = await 話(ジ, ヒ('旅行の計画を調べて')); 見る('ヒナタの重い話は 今までどおり Gemini', 型々() === 'gemini' && r.頭 === 'Gemini', [型々(), r]);
  r = await 話(ジ, ヒ('利用者さんの電話の件をまとめて')); 見る('Gemini に送らない重い話は Sonnet・300字まで', 型々() === S && r.だれ === 'ヒナタ' && r.文.length > 150 && r.文.length <= 300 && /。$/.test(r.文), [型々(), r]);
  // ---- だめな時
  const 週 = __週(), 金 = async 倉 => (await 倉.ai({})).週の額;
  for (const [名, 強の答] of [
    ['混雑（529）', () => new Response('{}', { status: 529 })], ['頼み方ちがい（400）', () => new Response('{}', { status: 400 })], ['つながらない', () => { throw new Error('net'); }],
    ['25秒たっても来ない', (b, o) => new Promise((ok, ng) => o.signal.addEventListener('abort', () => ng(new Error('timeout'))))], ['断られた', () => Response.json({ stop_reason: 'refusal', content: [], usage: {} })],
    ['考えただけで字がない', () => Response.json({ stop_reason: 'max_tokens', content: [{ type: 'thinking', thinking: '' }], usage: { output_tokens: 3000 } })]
  ]) { const k = 新しい倉(); 答え方 = (b, o, u) => b.model === S ? 強の答(b, o) : 出(b); r = await 話(環(k), まとめ); 見る('Sonnet が ' + 名 + ' → Haiku で返る', 型々() === S + '→' + H && /速い方/.test(r.文) && r.頭 !== 'Sonnet' && (await k.ai({})).今日の回数 === 2, [型々(), r]); if (/来ない/.test(名)) { const g = await 金(k); 見る('待つのをやめた分も 高めに数える', g > 0.03 && g < 0.1, g); } }
  答え方 = () => new Response('{}', { status: 529 }); r = await 話(環(新しい倉()), まとめ); 見る('どちらもだめなら 今までの道へ（null）', r === null && 型々() === S + '→' + H, [型々(), r]);
  // ---- お金
  const 近 = (a, b) => Math.abs(a - b) < 1e-9, u = { input_tokens: 1e6, output_tokens: 1e6, cache_creation_input_tokens: 1e6, cache_read_input_tokens: 1e6 };
  見る('頭ごとの値段（Haiku 0.10/0.50/0.125/0.01・Sonnet 2/10/2.5/0.10）', 近(__額(u, H), 0.735) && 近(__額(u, S), 14.6), [__額(u, H), __額(u, S)]);
  見る('知らない型は 高い方で数える', 近(__額(u, 'x'), 14.6), __額(u, 'x'));
  倉 = 新しい倉(); 答え方 = 出; await 話(環(倉), まとめ); await 話(環(倉), Object.assign({}, まとめ, { 重さ: '軽い' })); let 様 = await 倉.ai({});
  見る('週の額は 両方の合計・Sonnet の分は 別にも出る', 近(様.週の額, 0.011 + 0.00055) && 様.強.数 === 1 && 近(様.強.額, 0.011) && 様.強.秒 >= 0 && 様.週の上限 === 10, 様);
  await 倉.ai({ 後: true, 週, usd: 10 }); r = await 話(環(倉), まとめ); 見る('週 $10 を使いきったら Sonnet も Haiku も呼ばない', !呼.length && r.無 && /使いきった/.test(r.わけ), [型々(), r]);
  倉 = 新しい倉(); await 倉.ai({ 前: true, 週 }); 倉.sql.exec('UPDATE ai_kane SET v = 599'); 答え方 = b => b.model === S ? new Response('{}', { status: 529 }) : 出(b); r = await 話(環(倉), まとめ);
  見る('1日600回は 返し直しも数えて こえない', 型々() === S && r.無 && /話しすぎ/.test(r.わけ), [型々(), r]);
  // ---- 画面
  const チ = fs.readFileSync(path.join(根, 'chat-koe/塊/チャット.js'), 'utf8'), 会 = fs.readFileSync(path.join(根, 'chat-koe/塊/帽子の会議.js'), 'utf8');
  見る('画面: 強い頭 は 雑談でも二段でもない時だけ・会議は まとめだけ', /強い頭: !o\.雑談 && !o\.二段 \}/.test(チ) && (会.match(/強い頭: true/g) || []).length === 1);
  { // チャットの すぐ送る を本物の字のまま取り出して、送る荷と 出る字を見る
    const i = チ.indexOf('  function すぐ送る('), 元 = チ.slice(i, チ.indexOf('\n  }\n', i) + 5), 送 = [], 様子 = { textContent: '' }, 直 = [];
    const 道具 = { 道: {}, 口: { 呼ぶ: (_, 荷) => { 送.push(荷); return Promise.resolve({ 文: '返事', だれ: 'ヒナタ', 頭: 荷.強い頭 ? 'Sonnet' : undefined }); } }, 話: { 直す: (行, x) => 直.push(x) }, 人柄: { 受けとり: () => '受けとったよ' } };
    const すぐ送る = new Function('道具', '様子', `var すぐ待ち = 0, 待ち = [], 二段の頭 = '', 雑談の頭 = '', 雑談の口すべり = /$^/; function 読んだ印() {} function 受けとりにする(n, t) { return t; } function すぐの文を整える(t) { return t; } function 返し手(a) { return a; }\n${元}\nreturn すぐ送る;`)(道具, 様子);
    const 回す = async o => { すぐ送る('話', [], '行', o); await new Promise(ok => setTimeout(ok, 5)); return [送.pop(), 様子.textContent]; };
    const 重 = await 回す({ 雑談: false, 名: 'ヒナタ' }), 軽 = await 回す({ 雑談: true, 名: '愛莉' }), 二 = await 回す({ 二段: true, 名: '愛莉' });
    見る('画面: ヒナタへの重い話だけ 強い頭 で送る・出る字に（Sonnet）', 重[0].強い頭 === true && 重[0].重さ === '重い' && /（Sonnet）/.test(重[1]) && 軽[0].強い頭 === false && !/Sonnet/.test(軽[1]) && 二[0].強い頭 === false && 二[0].重さ === '重い' && 直.length === 3, [重, 軽, 二]);
    const つ = fs.readFileSync(path.join(根, 'chat-koe/塊/鍵とつながり.js'), 'utf8'), 式 = /\(r\.門のAI && r\.門のAI\.今日の回数 \? [^\n]*? : ''\)(?= \+ \(r\.門のAI && r\.門のAI\.ジェミニの今日)/.exec(つ)[0], 字 = a => new Function('r', 'return ' + 式)({ 門のAI: a });
    見る('つながりの画面: Sonnet の回数・お金・平均の秒が出る（使っていない週は出ない）', /うち Sonnet（重い話）: 今週 2 回・\$0\.022・返事まで 平均 7\.3秒/.test(字({ 今日の回数: 5, 週の額: 0.05, 週の上限: 10, 強: { 数: 2, 額: 0.022, 秒: 7.26 } })) && !/Sonnet/.test(字({ 今日の回数: 5, 週の額: 0.05, 週の上限: 10, 強: null })), 字({ 今日の回数: 5, 週の額: 0.05, 週の上限: 10, 強: { 数: 2, 額: 0.022, 秒: 7.26 } }));
  }
  fs.rmSync(仮, { recursive: true, force: true }); console.log(落ち ? '❌ 落ちた ' + 落ち + ' 件' : '✅ ぜんぶ通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.log('❌ まちがい', e); process.exit(1); });
