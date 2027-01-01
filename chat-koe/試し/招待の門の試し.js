// 招待したAI の門（yado-shoutai.js）の試し（12-23）。使い方: node chat-koe/試し/招待の門の試し.js
// ・門の中身は本物をそのまま動かす。にせ物は AI の返事だけ（本物の AI・鍵・宿には触らない）。数える所は node の SQLite
const fs = require('fs'), os = require('os'), path = require('path'), { DatabaseSync } = require('node:sqlite');
const 根 = path.resolve(__dirname, '..', '..'); let 落ち = 0;
function 見る(名, ok, 補) { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補 === undefined ? '' : 補).slice(0, 500))); }
(async () => {
  const 仮 = fs.mkdtempSync(path.join(os.tmpdir(), 's-')); for (const f of ['yado-shoutai', 'yado-e']) fs.copyFileSync(path.join(根, f + '.js'), path.join(仮, f + '.mjs')); for (const f of ['yado-sankou', 'yado-naoshi', 'yado-urimono']) fs.copyFileSync(path.join(根, f + '.js'), path.join(仮, f + '.js')); fs.writeFileSync(path.join(仮, 'package.json'), '{"type":"module"}');
  const m = await import(require('url').pathToFileURL(path.join(仮, 'yado-shoutai.mjs'))), 絵 = await import(require('url').pathToFileURL(path.join(仮, 'yado-e.mjs'))), db = new DatabaseSync(':memory:'), 覚え = {}; let 倉止 = false;
  const sql = { exec(q, ...a) { const s = db.prepare(q); let 列 = []; if (/^\s*SELECT/i.test(q)) 列 = s.all(...a); else s.run(...a); return { toArray: () => 列, one: () => 列[0] }; } };
  const 倉 = { e: async d => { if (倉止) throw new Error('rows'); return JSON.parse(JSON.stringify(d.招待 ? m.招待の帳(sql, d.招待, 覚え) : 絵.絵の帳(sql, d, 覚え))); } };
  let CF = [], G = [], 返 = 'やあ、はじめまして。よろしくね。', 誤 = null, 番 = 200, 待 = null;
  const env = { GROQ_KEY: 'k', AI: { run: async (型, o) => { CF.push([型, o]); if (誤) throw new Error(誤); const t = Array.isArray(返) ? 返.shift() : 返; return { choices: [{ message: { content: t }, finish_reason: 'stop' }], usage: { prompt_tokens: 400, completion_tokens: 100 } }; } } };
  const 取る = async (u, o) => { G.push([u, JSON.parse(o.body)]); if (番 !== 200) return new Response('{}', { status: 番, headers: 待 ? { 'retry-after': 待 } : {} }); return new Response(JSON.stringify({ choices: [{ message: { content: Array.isArray(返) ? 返.shift() : 返 } }], usage: { prompt_tokens: 300, completion_tokens: 50 } })); };
  const 口 = d => m.招待の口(d, env, 倉, 取る), 白 = () => { CF = []; G = []; };
  let r = await 口({ 様子: true }); console.log('   はじめの残り:', JSON.stringify(Object.fromEntries(Object.entries(r.子).map(([k, v]) => [k, v.残り])))); 見る('様子: みんなの残りが出る', Object.values(r.子).every(x => x.残り > 20), r);
  r = await 口({ 子: 'Gemma', 本文: 'けんじだよ、はじめまして', 前: [] }); 見る('Gemma が返す・残りが減る', /はじめまして/.test(r.文) && r.残り > 0, r);
  見る('名前は渡さない', !/けんじ|ケンジ/.test(JSON.stringify(CF)), CF); 見る('考える時間は切ってある', CF[0][1].chat_template_kwargs.enable_thinking === false);
  見る('使った量は 本当の量に直る', Math.abs((await 倉.e({ 招待: { する: '枠' } })).量 - (400 * 9091 + 100 * 27273) / 1e6) < 0.01, await 倉.e({ 招待: { する: '枠' } }));
  見る('絵の残りにも 同じ財布として入る', (await 倉.e({ する: '枠' })).使った === Math.ceil((400 * 9091 + 100 * 27273) / 1e6), await 倉.e({ する: '枠' }));
  白(); r = await 口({ 子: 'Qwen', 本文: 'やあ' }); 見る('Qwen は Groq へ・ニューロンは使わない', G.length === 1 && !CF.length && G[0][1].model === 'qwen/qwen3.8-27b' && r.残り === 79, [r, G]);
  白(); for (const t of ['利用者さんの山田さんがね', '電話は03-1234-5678だよ', '要介護3の人の話']) { r = await 口({ 子: 'Gemma', 本文: t }); 見る('仕事の人の話は送らない: ' + t, r.止めた && !CF.length, r); }
  r = await 口({ 子: 'Gemma', 本文: '続きは？', 前: [{ だれ: 'けんじ', 文: 'ケアマネの会議がね' }, { だれ: 'Gemma', 文: 'うん' }, { だれ: 'けんじ', 文: '猫が好き' }] }); 見る('前の話の中の 仕事の行は外す', !/ケアマネ/.test(JSON.stringify(CF)) && /猫が好き/.test(JSON.stringify(CF)), CF[0]);
  見る('はじめは user から・同じ役が続かない', CF[0][1].messages.slice(1).every((x, i, L) => (i || x.role === 'user') && (!i || L[i - 1].role !== x.role)), CF[0][1].messages.slice(1));
  白(); 返 = ['<think>hmm</think>Gemma：**こんにちは**、いい夜だね。']; r = await 口({ 子: 'Gemma', 本文: 'やあ' }); 見る('考えた跡・名札・飾りは出ない', r.文 === 'こんにちは、いい夜だね。', r);
  白(); 返 = ['你好，我是一个人工智能助手，很高兴认识你。', 'こんにちは。よろしくね、ゆっくり話そう。']; r = await 口({ 子: 'Gemma', 本文: 'やあ' }); 見る('中国語で返ったら 1回だけ言い直させる', CF.length === 2 && /よろしくね/.test(r.文), r);
  白(); 返 = ''; r = await 口({ 子: 'Gemma', 本文: 'やあ' }); 見る('からっぽなら わけを返す', /からっぽ/.test(r.わけ), r); 返 = 'うん、いいね。それ、おもしろそう。';
  const 前量 = (await 倉.e({ 招待: { する: '枠' } })).量; 誤 = '3040: Capacity temporarily exceeded'; r = await 口({ 子: 'Gemma', 本文: 'やあ' }); 見る('混雑: 使った分は返す', /混んで/.test(r.わけ) && Math.abs((await 倉.e({ 招待: { する: '枠' } })).量 - 前量) < 0.01, r);
  誤 = '4006: you have used up your daily free allocation of 10,000 neurons'; r = await 口({ 子: 'Gemma', 本文: 'やあ' }); 見る('無料の分が尽きたら やさしく', r.いっぱい && /きょうはここまで/.test(r.わけ), r); 誤 = '5035: This model requires the Workers Paid plan'; r = await 口({ 子: 'Gemma', 本文: 'やあ' }); 見る('有料になった型は 来られないと言う', r.来られない, r); 誤 = null;
  番 = 429; 待 = '7'; r = await 口({ 子: 'Qwen', 本文: 'やあ' }); 見る('Groq の1分の混雑', /混んで/.test(r.わけ) && !r.いっぱい, r); 待 = '5000'; r = await 口({ 子: 'Qwen', 本文: 'やあ' }); 見る('Groq の1日の使い切り', r.いっぱい, r); 番 = 200;
  for (const n of ['愛莉', '../x', 'constructor', '']) { r = await 口({ 子: n, 本文: 'やあ' }); 見る('招待していない名前は断る: ' + n, !!r.わけ && !r.文, r); }
  白(); r = await 口({ 子: 'Gemma', 場: '雑談', 本文: 'Gemmaはどう思う？', 前: [{ だれ: '愛莉', 文: 'けんじ、鍋がいいよ〜♪' }] }); 見る('雑談: だれの言葉か分かる・名前は主さん', /愛莉: 主さん、鍋/.test(JSON.stringify(CF)) && /グループチャット/.test(CF[0][1].messages[0].content), CF[0]);
  白(); 返 = ['ミスト: むっ、肉だ\nわたしは味噌がいいな。']; r = await 口({ 子: 'Gemma', 場: '雑談', 本文: '鍋は？' }); 見る('ほかの子のせりふは出さない', r.文 === 'わたしは味噌がいいな。', r); 返 = 'うん、いいね。それ、おもしろそう。';
  // 円卓: 会議の中身を渡す・人のことらしい言葉があれば何も渡さない（12-23 20:09）
  白(); r = await 口({ 子: 'Gemma', 場: '円卓', 本文: '板の名前' }); 見る('円卓: はじめは議題だけ', CF[0][1].messages.length === 2 && CF[0][1].messages[1].content === '議題: 板の名前', CF[0][1].messages);
  { const 会 = [{ だれ: 'ヒナタ', 文: 'けんじ、名前はまだ決まっとらんで。' }, { だれ: 'Gemma', 文: 'ふふ、どれも似てるよね。' }, { だれ: 'Qwen', 文: '長えよ。' }, { だれ: 'けんじ', 文: '（ヒナタの「名前は」への返事）ながめて楽しむ板なんだ' }];
    白(); r = await 口({ 子: 'Gemma', 場: '円卓', 本文: '板の名前', 前: 会 }); const M = CF[0][1].messages, 全 = JSON.stringify(M); 見る('円卓: 議題 → 話 → 次の意見の頼み・自分の前の意見は自分の言葉・名前は主さん', /^議題: 板の名前/.test(M[1].content) && /ヒナタ: 主さん、名前は/.test(全) && M[2].role === 'assistant' && /似てるよね/.test(M[2].content) && /ゴウ: 長え/.test(全) && /主さん: （ヒナタの「名前は」への返事）ながめて/.test(全) && /次の意見を言う/.test(M[M.length - 1].content) && !/けんじ|ケンジ/.test(全), M);
    白(); r = await 口({ 子: 'Qwen', 場: '円卓', 本文: '板の名前', 前: 会.slice(0, 1) }); 見る('円卓: 途中で来た子は はじめの意見として', /あなたの意見を言う/.test(JSON.stringify(G)) && !/前と同じことは/.test(JSON.stringify(G)), G);
    for (const t of ['利用者さんの話みたいで', '入院してた時にね', '電話で聞いたんだ', '山田様に言われた', '東町3丁目の']) { 白(); r = await 口({ 子: 'Gemma', 場: '円卓', 本文: '板の名前', 前: 会.concat([{ だれ: 'けんじ', 文: t }]) }); 見る('円卓: 1行でも当たれば 何も渡さない: ' + t, r.止めた && /外のAIには何も渡していない/.test(r.わけ) && !CF.length && !G.length, r); }
    白(); r = await 口({ 子: 'Gemma', 場: '円卓', 本文: '入院した時の過ごし方' }); 見る('円卓: 議題が当たっても 渡さない', r.止めた && !CF.length, r); r = await 口({ 子: 'Gemma', 場: '円卓', 本文: 'お外様スレの名前', 前: 会 }); 見る('円卓: お外様スレ は止めない', !!r.文, r);
    白(); await 口({ 子: 'Gemma', 場: '円卓', 本文: '板の名前', 前: Array.from({ length: 60 }, (_, i) => ({ だれ: 'ミスト', 文: i + '番目' + 'あ'.repeat(300) })) }); const 長 = JSON.stringify(CF[0][1].messages.slice(1)); 見る('円卓: 長い会議は 新しい方から3000字くらいまで', 長.length < 3600 && 長.includes('59番目') && !長.includes('"30番目'), 長.length); }
  // 名前と人柄（12-23）
  白(); 返 = ['ゴウ：なんだよ、いい夜じゃねえか。']; r = await 口({ 子: 'Qwen', 本文: 'やあ' }); 見る('名札（ゴウ：）は出ない', r.文 === 'なんだよ、いい夜じゃねえか。', r); 返 = 'うん、いいね。それ、おもしろそう。';
  見る('頼む文に 名前・人柄・中身を正直に言う決まり', /あなたは「ゴウ」/.test(G[0][1].messages[0].content) && /斧使い/.test(G[0][1].messages[0].content) && /中身は Qwen（Alibaba/.test(G[0][1].messages[0].content), G[0][1].messages[0]);
  白(); r = await 口({ 子: 'Gemma', 場: '雑談', 本文: 'スイは？', 前: [{ だれ: 'けんじ', 文: 'やあ' }, { だれ: 'Qwen', 文: '知るか' }] }); 見る('ほかの旅の子の言葉は 見せる名で渡る', /ゴウ: 知るか/.test(JSON.stringify(CF)) && !/Qwen: /.test(JSON.stringify(CF)), CF[0]);
  const 読 = f => fs.readFileSync(path.join(根, 'chat-koe/塊', f), 'utf8'), 室 = 読('招待の部屋.js'), 泡 = 読('泡.js'); for (const [n, x] of Object.entries(m.お客たち)) { const k = n.includes('-') ? "'" + n + "'" : n; 見る('名前が3か所でそろう: ' + x.名, 室.includes(k + ": { 名: '" + x.名 + "'") && 泡.includes(k + ": '" + x.名 + "'") && fs.existsSync(path.join(根, 'chat-koe/絵', x.名, '顔.webp'))); }
  見る('ゴウは 突き放さない・いたわる（12-23 22:35）', (t => /突き放さない/.test(t) && /最初の一言からいたわる/.test(t) && !/知るか|遠慮なく/.test(t))(m.頼む文('Qwen', '円卓', [], '冬の休み')[0].content) && /遠慮なく/.test(m.頼む文('Gemma', '1対1', [], 'やあ')[0].content));
  見る('ゴウは 頼まれたことに必ず答える・コードは枠で', (t => /必ずその返事の中で中身を答える/.test(t) && /もらえなくてもちゃんと答える/.test(t) && /``` で囲んで/.test(t))(m.頼む文('Qwen', '1対1', [], 'やあ')[0].content));
  白(); const 枠 = 'ほらよ。\n```python\n# 足す\nprint(sum(range(1, 11)))\n# ' + 'a'.repeat(1200) + '\n```'; 返 = [枠]; r = await 口({ 子: 'Qwen', 本文: 'コード書いて' }); 見る('コードは そのまま届く（# も長さも・言い直しもさせない）', r.文 === 枠 && G.length === 1 && G[0][1].max_completion_tokens === 1500, [r, G.length]); 返 = 'うん、いいね。それ、おもしろそう。';
  // 上限
  for (let i = 0; i < 90; i++) await 口({ 子: 'Qwen', 本文: 'やあ' }); r = await 口({ 子: 'Qwen', 本文: 'やあ' }); 見る('Groq の子は1日80回で止まる', r.いっぱい && (await 倉.e({ 招待: { する: '枠' } })).回.Qwen === 80, [r, await 倉.e({ 招待: { する: '枠' } })]);
  await Promise.all(Array.from({ length: 700 }, () => 口({ 子: 'Gemma', 本文: 'やあ' }))); const w = await 倉.e({ 招待: { する: '枠' } }); 見る('一度にたくさん来ても 3,000 を超えない', w.量 <= m.招待の上限, w);
  for (let i = 0; i < 400; i++) await 口({ 子: 'Gemma', 本文: 'やあ' }); const w2 = await 倉.e({ 招待: { する: '枠' } }); r = await 口({ 子: 'Gemma', 本文: 'やあ' }); 見る('使い切ったら きょうはここまで', r.いっぱい && w2.量 > 2900 && w2.量 <= 3000, [w2, r]);
  見る('絵と合わせて 6,000 まで（声の 4,000 には触らない）', (await 倉.e({ する: '取る', 値: 3200 })).いっぱい === true && !(await 倉.e({ する: '取る', 値: 2900 })).いっぱい);
  db.exec('DELETE FROM maneki'); 見る('絵で使い切った日は 招待も止まる', (await (async () => { await 倉.e({ する: '取る', 値: 3090 }); return 口({ 子: 'Gemma', 本文: 'やあ' }); })()).いっぱい === true);
  倉止 = true; const 列 = []; for (let i = 0; i < 12; i++) 列.push(await 口({ 子: 'Gemma', 本文: 'やあ' })); 見る('数える所が止まっている日は 10回まで', 列.filter(x => x.文).length === 10 && 列[11].いっぱい, 列.map(x => x.わけ || 'ok')); 見る('止まっていても 様子は返る', (await 口({ 様子: true })).子.Gemma.残り === null); 倉止 = false;
  const 門 = fs.readFileSync(path.join(根, 'yado-gate.js'), 'utf8'), 設 = fs.readFileSync(path.join(根, 'wrangler.jsonc'), 'utf8'); 見る('合鍵（機械）は入れない・入口が3か所そろう', 門.indexOf("'合鍵はここに入れない'") < 門.indexOf("u.pathname === '/_shoutai'") && /u\.pathname !== '\/_shoutai'/.test(門) && /"\/_shoutai"/.test(設));
  見る('有料の型を使っていない', Object.values(m.お客たち).every(x => !/deepseek|kimi|glm-5|inkling/.test(x.型)));
  console.log(落ち ? '❌ 落ちた ' + 落ち + ' 件' : '✅ ぜんぶ通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.error('❌ 止まった', e); process.exit(1); });
