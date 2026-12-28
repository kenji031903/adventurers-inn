// キャラクタープレビューの試し（12-25）。使い方:  [NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ>] node chat-koe/試し/キャラクタープレビューの試し.js [写す先か -]
// ・芯（人柄 の書きかえ・門の頼みの組み方と守り）は node だけで見る。CHROMIUM があれば 画面も（にせの門。本物の宿・鍵・AI には触らない。返事は作りもの）
require('./家なし.js'); // 音の元栓: 家をまだ覚えていない宿（前のまま鳴る）で見る
const fs = require('fs'), os = require('os'), path = require('path'), { pathToFileURL } = require('url'), 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : '';
let 落ち = 0; function 見る(名, ok, 補) { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + (補 === undefined ? '' : JSON.stringify(補)).slice(0, 900))); }
const 子たち = ['愛莉', '奈央', 'ミスト', 'ヒナタ', 'セツナ'];
function 人柄を出す() { const 棚 = {}; let 口; new Function('土台', 'document', 'window', fs.readFileSync(path.join(根, 'chat-koe/塊/人柄.js'), 'utf8'))({ 塊を登録: (_, f) => f({ 人柄: { 預ける: x => { 口 = x; } }, 声: {}, マイク: {}, しまう: { そろえて読む: (k, d) => 棚[k] === undefined ? d : JSON.parse(JSON.stringify(棚[k])), そろえて書く: (k, v) => { 棚[k] = JSON.parse(JSON.stringify(v)); return true; }, 共に読む: (k, d) => d } }) }, {}, {}); return { 口, 棚 }; }

(async () => {
  // ---------- 人柄: 書きかえていなければ1字も変わらない・書きかえたら効く・戻せる
  const { 口: 人, 棚 } = 人柄を出す(), 元文 = fs.readFileSync(path.join(根, 'chat-koe/塊/人柄.js'), 'utf8');
  for (const n of 子たち) {
    const 頭 = 人.頭(n), h = 人.性格(n); 見る(n + ': 書きかえ前の頭は 表の字そのまま・柄は空', 元文.includes("'" + 頭.replace(/\n$/, '') + "\\n'") && 人.柄(n) === '' && h.元, 頭);
    見る(n + ': 性格の文は欄に入る長さ・決まりは入っていない', h.性格.length > 20 && h.性格.length <= 人.性格の長さ().性格 && h.短.length <= 人.性格の長さ().短 && !/口調にならない|口調はまねしない/.test(h.性格), [h.性格.length, h.短.length]);
    見る(n + ': 行に分けた文をつなぐと元の字', 頭.includes(h.性格.replace(/\n/g, '')), h.性格);
  }
  見る('柄々: だれも書きかえていなければ送らない', 人.柄々() === undefined);
  const 前頭 = 人.頭('奈央'); 見る('奈央に入れる', 人.性格を入れる('奈央', { 性格: 'とても無口なメイド\n語尾は「…です」', 短: '無口。例: …です' }));
  見る('頭: 書いた文・決まり・守ること が1行に入る', /^（この相談の話し手は 奈央。とても無口なメイド。語尾は「…です」愛莉の口調にならない。性格より先に守ること/.test(人.頭('奈央')) && /）\n$/.test(人.頭('奈央')) && 人.頭('奈央').split('\n').length === 2, 人.頭('奈央'));
  見る('雑談・紹介・柄 も替わる。ほかの子は そのまま', 人.雑談('奈央') === '無口。例: …です' && 人.紹介('奈央') === '奈央（無口。例: …です）' && /無口なメイド/.test(人.柄々().奈央) && Object.keys(人.柄々()).length === 1 && 人.性格('愛莉').元);
  見る('同じ物は2回入らない・からっぽは入らない・知らない子は入らない', !人.性格を入れる('奈央', { 性格: 'とても無口なメイド\n語尾は「…です」', 短: '無口。例: …です' }) && !人.性格を入れる('奈央', { 性格: '  ' }) && !人.性格を入れる('ゴウ', { 性格: 'あ' }));
  for (let i = 1; i <= 6; i++) 人.性格を入れる('奈央', { 性格: '形' + i, 短: '短' + i }); let 前 = 人.前の性格('奈央'); 見る('前の形: 新しい順に4つ＋はじめの形', 前.map(x => x.性格.slice(0, 2)).slice(0, 4).join() === '形5,形4,形3,形2' && 前[4].元 && 前.length === 5, 前.map(x => x.性格.slice(0, 6)));
  見る('はじめの形に戻すと 頭は1字も変わらない・直前の形は控えに残る', 人.性格を入れる('奈央', 前[4]) && 人.頭('奈央') === 前頭 && 人.前の性格('奈央')[0].性格 === '形6', 人.頭('奈央'));
  for (const n of 子たち) for (let i = 0; i < 6; i++) 人.性格を入れる(n, { 性格: ('あ' + i).repeat(600), 短: ('い' + i).repeat(100) }); const 大 = JSON.stringify(棚.書きかえ).length; 見る('5人ぜんぶ いっぱいに書いても 門の1行（5万字）に入る', 大 < 48000, 大);

  // ---------- 門
  const 仮 = fs.mkdtempSync(path.join(os.tmpdir(), 'kp-')); fs.writeFileSync(path.join(仮, 'package.json'), '{"type":"module"}'); fs.writeFileSync(path.join(仮, 'cf.js'), 'export class DurableObject { constructor(c, e) { this.ctx = c; this.env = e; } }');
  for (const f of fs.readdirSync(根).filter(f => /^yado-.*\.js$/.test(f))) fs.writeFileSync(path.join(仮, f), fs.readFileSync(path.join(根, f), 'utf8').replace(/'cloudflare:workers'/g, "'./cf.js'") + (f === 'yado-gate.js' ? '\nexport { 門のAI as __AI, 性格の試し as __試し, 先へ as __先へ };' : ''));
  const { __AI, __試し, __先へ } = await import(pathToFileURL(path.join(仮, 'yado-gate.js')).href), 本物fetch = globalThis.fetch; let 呼 = [], 答 = () => 'うん', 守 = [];
  globalThis.fetch = async (u, o) => { const b = JSON.parse(o.body); 呼.push({ u: String(u), b }); const t = 答(b, String(u)); if (/googleapis/.test(u)) return Response.json({ candidates: [{ content: { parts: [{ text: t }] } }] }); return t === null ? new Response('{}', { status: 529 }) : Response.json({ content: [{ type: 'text', text: t }], usage: { input_tokens: 900, output_tokens: 100 }, stop_reason: 'end_turn' }); };
  const env = { ANTHROPIC_KEY: 'nise', GEMINI_KEY: 'nise', YADO_KEY: 'x', KURA: { idFromName: () => 'x', get: () => ({ ai: async d => { 守.push(d); return { ok: true }; } }) } }, 試 = (種, d) => { 呼 = []; 守 = []; return __試し(env, 種, JSON.stringify(d)); }, 頭は = () => 呼[0].b.system ? 呼[0].b.system[0].text : 呼[0].b.systemInstruction.parts[0].text;
  let r = await 試('試す', { 子: '奈央', 性格: '無口。語尾は「…です」', 本文: 'おはよう', 前: [{ だれ: '奈央', 文: 'x' }, { だれ: 'けんじ', 文: 'やあ' }, { だれ: '奈央', 文: '…です' }] });
  見る('試す: 書いた性格と 守ること が頭に入り、Haiku で1回', r.文 === 'うん' && r.頭 === 'Haiku' && 呼.length === 1 && /語尾は「…です」/.test(頭は()) && /性的な描写はしない/.test(頭は()) && /こちらが先/.test(頭は()) && 呼[0].b.model === 'claude-haiku-5-5', [r, 呼[0]]);
  見る('試す: 話の順がそろう（けんじから始まり 交互）', 呼[0].b.messages.map(m => m.role + m.content).join('|') === 'userやあ|assistant…です|userおはよう', 呼[0].b.messages); 見る('試す: 試しの印を付けて 回数を見る', 守[0].前 && 守[0].試し === true, 守);
  r = await 試('試す', { 子: '愛莉', 性格: 'a', 本文: 'b', 知恵: '強い' }); 見る('かしこい頭は Sonnet', r.頭 === 'Sonnet' && 呼[0].b.model === 'claude-sonnet-5-6', r); r = await 試('試す', { 子: 'セツナ', 性格: 'a', 本文: 'b' }); 見る('セツナの おまかせ は Sonnet・呼び方はカタカナ', r.頭 === 'Sonnet' && /ケンジ（カタカナ）/.test(頭は()), r);
  r = await 試('試す', { 子: 'ヒナタ', 性格: '旅の情報屋', 本文: 'おすすめの店は？' }); 見る('ヒナタは Gemini', r.頭 === 'Gemini' && /googleapis/.test(呼[0].u) && /旅の情報屋/.test(頭は()), r); r = await 試('試す', { 子: 'ヒナタ', 性格: '旅の情報屋', 本文: '利用者さんの住所の話なんだけど' }); 見る('仕事の人のことは Gemini へ出さない', r.頭 === 'Haiku' && !呼.some(x => /googleapis/.test(x.u)), r);
  答 = () => '奈央: **' + 'あいうえおかきくけこ。'.repeat(60) + '**'; r = await 試('試す', { 子: '奈央', 性格: 'a', 本文: 'b' }); 見る('返事: 名札と ** を取り、長すぎたら言い切りまで', /^あいう/.test(r.文) && r.文.length <= 400 && /。$/.test(r.文) && !/\*/.test(r.文), r);
  答 = b => b.model === 'claude-sonnet-5-6' ? null : 'なおした《元》a《新》b《おわり》'; r = await 試('直す', { 子: '奈央', 性格: 'a', 頼み: '意地悪に' }); 見る('直す: Sonnet がだめなら Haiku で', r.頭 === 'Haiku' && /《元》/.test(r.文) && 呼.length === 2, [r, 呼.length]);
  見る('足りない物は断る（AI を呼ばない）', (await 試('試す', { 子: 'だれか', 性格: 'a', 本文: 'b' })).無 && (await 試('試す', { 子: '奈央', 性格: '', 本文: 'b' })).無 && (await 試('直す', { 子: '奈央', 性格: 'a' })).無 && !呼.length);
  答 = () => 'うん'; let q = await __先へ(new Request('https://y.test/_saki?塊=' + encodeURIComponent('キャラクタープレビュー') + '&する=' + encodeURIComponent('試す') + '&AI=1', { method: 'POST', body: JSON.stringify({ 子: '奈央', 性格: 'a', 本文: 'b' }) }), env, {}); 見る('門の道から届く', q.status === 200 && (await q.json()).文 === 'うん');
  // ふだんの返事: 書きかえた子だけ 柄 で返る・けんじの言葉が後ろで切れない
  呼 = []; await __AI(env, 'チャット/話す', JSON.stringify({ 本文: 'や', 子: '奈央' })); const 前の頭 = 頭は(); 呼 = []; await __AI(env, 'チャット/話す', JSON.stringify({ 本文: 'あ'.repeat(1400) + '終わりの言葉', 子: '奈央', 柄: '奈央: 無口' })); 見る('すぐの返事: 柄 が無ければ今までの頭・あれば書いた性格。長い頭でも 言葉が切れない', /頼れるメイド/.test(前の頭) && 頭は() === '奈央: 無口' && /終わりの言葉$/.test(呼[0].b.messages[0].content), [前の頭, 頭は()]);
  呼 = []; await __AI(env, 'チャット/みんな', JSON.stringify({ 本文: 'や', 柄々: { 奈央: '奈央: 無口' } })); 見る('みんなの雑談: 書きかえた子だけ替わる', /奈央: 無口/.test(頭は()) && !/頼れるメイド/.test(頭は()) && /凛とした女騎士/.test(頭は()));
  呼 = []; await __AI(env, 'チャット/話す', JSON.stringify({ 本文: 'はろー', 子: 'ヒナタ', 柄: 'ヒナタ: 早口' })); 見る('ヒナタ（Gemini）も 柄 で返る', /googleapis/.test(呼[0].u) && /ヒナタ: 早口/.test(頭は()));
  globalThis.fetch = 本物fetch; fs.rmSync(仮, { recursive: true, force: true });
  if (process.env.CHROMIUM) await 画面();
  console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.log('❌ 途中で止まった ' + (e && e.stack || e)); process.exit(1); });

async function 画面() {
  const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.webmanifest': 'application/json' }, b = await require('playwright').chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox'] });
  const 共 = {}, 来 = []; let だめ = false;
  async function 端末(w, h) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block', timezoneId: 'Asia/Tokyo', hasTouch: w < 700, deviceScaleFactor: w < 700 ? 2 : 1 });
    await ctx.route(/.*/, async r => {
      const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname), 体 = r.request().postData() || '';
      if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
      if (道 === '/_kotae') { const d = JSON.parse(体 || '{}'), 値 = {}; if (d.共) { Object.keys(d.共.書く || {}).forEach(k => { const x = d.共.書く[k]; if (!共[k] || 共[k].時 <= x.時) 共[k] = x; }); (d.共.読む || []).slice(0, 20).forEach(k => { if (共[k]) 値[k] = 共[k]; }); } return r.fulfill({ json: { 値, 答え: [], 帳: [], 行々: [], 今: 1 } }); }
      if (道 === '/_saki') { const する = u.searchParams.get('する'), 塊 = u.searchParams.get('塊'), d = JSON.parse(体 || 'null') || {}; if (塊 !== 'キャラクタープレビュー') { if (塊 === 'チャット') { 来.push({ する, d }); return r.fulfill({ json: { 文: '（試し）いつもの返事ですよ', だれ: d.子 || '愛莉' } }); } return r.fulfill({ status: 502, json: { わけ: '試し' } }); }
        来.push({ する, d }); await new Promise(f => setTimeout(f, 350)); if (だめ) return r.fulfill({ json: { 無: true, わけ: '試しで止めた' } });
        if (する === '試す') return r.fulfill({ json: { 文: /いじわる/.test(d.性格) ? 'おはようございます。…あら、寝ぐせのまま来たんですか？ けんじは、朝だけは素直ですからね' : 'おはようございます。朝ごはん、ちゃんと食べましたか？', 頭: 'Haiku', 間: d.本文 === 'おはよう' ? { 段: '気になる', 点: 84.9, 記録: 8, 表: true } : d.本文 === 'からかってみて' ? { 段: '気になる', 点: 84.9, 記録: 0, 表: false } : undefined } }); // 12-26: 間 = 門が 二人の間柄を頭に足した印（本物では愛莉だけ）
        if (する === '直す') { const 行 = d.性格.split('\n'), x = 行.find(t => /冗談/.test(t)) || 行[0]; return r.fulfill({ json: { 文: '冗談への返しを、少しいじわるにしたよ\n《元》\n' + x + '\n《新》\n' + x + '\nときどき、いじわるを1つ言ってから助ける。\n《おわり》', 頭: 'Sonnet' } }); }
        return r.fulfill({ json: { 文: '宿のメイド。敬語で短く、ときどきいじわる。抹茶が好き。例: 寝ぐせ、直しましょうか／けんじは朝だけ素直ですからね', 頭: 'Haiku' } }); }
      if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
      let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
    });
    const p = await ctx.newPage(); p.誤 = []; p.on('pageerror', e => p.誤.push(String(e).slice(0, 300))); await p.goto('https://yado.test/chat-koe/'); for (let i = 0; i < 60; i++) { await p.waitForTimeout(500); if (await p.evaluate(() => !!(window.土台 && window.土台.様子().開いた)).catch(() => false)) break; } await p.waitForTimeout(1800); return { ctx, p };
  }
  const 写 = async (p, 名) => { if (先) await p.screenshot({ path: path.join(先, 名 + '.png') }); };
  const メニュー = async p => { await p.evaluate(() => { if (document.querySelector('.土台-メニュー').hidden) document.querySelector('.土台-三').click(); }); await p.waitForTimeout(800); await p.evaluate(() => { const b = [...document.querySelectorAll('.土台-メニュー button')].find(e => /ひらく/.test(e.textContent)); if (b) b.click(); }); await p.waitForTimeout(400); };
  const 開く = p => p.evaluate(() => { const L = [...document.querySelectorAll('button')].filter(e => e.offsetParent && /^🎭?\s*キャラクタープレビュー$/.test(e.textContent.replace(/\s+/g, ' ').trim())); if (L[0]) { L[0].click(); return true; } return false; });
  const ボ = (p, 字) => p.locator('.kp button:visible').filter({ hasText: 字 }).first();
  for (const [名, w, h] of [['スマホ', 390, 800], ['小窓', 330, 560], ['パソコン', 1280, 800]].filter(x => !process.env.HABA || x[0] === process.env.HABA)) {
    Object.keys(共).forEach(k => delete 共[k]); 来.length = 0; だめ = false; const { ctx, p } = await 端末(w, h), 広 = w > 700, 頭 = 名 + ': ';
    見る(頭 + '読みこみで まちがいも ⚠ 配線 もない', !p.誤.length && !(await p.evaluate(() => window.土台.様子().まちがい.length)), [p.誤, await p.evaluate(() => window.土台.様子().まちがい.slice(0, 3))]);
    // マスコットをさわって メニューから開く
    await メニュー(p); await 写(p, 名 + '_0メニュー'); 見る(頭 + 'メニューの品から開ける', await 開く(p)); await p.waitForTimeout(1600); await 写(p, 名 + '_1開いた');
    見る(頭 + '画面が出る・5人いる', (await p.locator('.kp-子:visible').count()) === 5); if (!(await p.locator('.kp-子').count())) { await ctx.close(); continue; }
    await p.locator('.kp-子[data-子="奈央"]').click(); await p.waitForTimeout(300); const 元 = await p.locator('.kp-文').inputValue(); 見る(頭 + '今の性格の文が欄に入る', /宿のメイドで/.test(元) && /\n/.test(元), 元);
    const 枠 = await p.evaluate(() => { const k = document.querySelector('.kp').getBoundingClientRect(), t = document.querySelector('.kp-文'); return { はみ: [...document.querySelectorAll('.kp button, .kp textarea')].filter(e => e.offsetParent && !e.closest('.kp-問') && (e.getBoundingClientRect().right > k.right + 1 || e.getBoundingClientRect().left < k.left - 1)).map(e => e.textContent.slice(0, 12)), 小: [...document.querySelectorAll('.kp button')].filter(e => e.offsetParent && e.getBoundingClientRect().height < 40).map(e => e.className + e.textContent.slice(0, 10)), 切: t.scrollHeight - t.clientHeight }; }); 見る(頭 + '横にはみ出さない・押す所が小さすぎない・文が欄で切れない', !枠.はみ.length && !枠.小.length && 枠.切 <= 3, 枠);
    // 書きかえる前に話す
    if (!広) await p.locator('.kp-切 button').nth(1).click(); await p.locator('.kp-話 .nyu-欄').fill('おはよう'); await p.locator('.kp-話 .nyu-送').click(); await p.waitForTimeout(900); let 試 = 来.filter(x => x.する === '試す'); 見る(頭 + '話す: 門が間柄を足した返事の下に 💞 の札（段・点・記録の数）', (await p.locator('.kp-間').count()) === 1 && /💞 気になる・関係の点 84\.9・記録 8 行をふまえた返事/.test(await p.locator('.kp-間').first().textContent()), await p.locator('.kp-間').allTextContents()); 見る(頭 + '話す: 今の性格の文で1回だけ頼む', 試.length === 1 && 試[0].d.性格 === 元.trim() && 試[0].d.子 === '奈央' && 試[0].d.本文 === 'おはよう', 試); 見る(頭 + '返事の泡が出る', /朝ごはん/.test(await p.locator('.kp-列').innerText())); await 写(p, 名 + '_2話した');
    // 改行キーは改行
    await p.locator('.kp-話 .nyu-欄').focus(); await p.keyboard.type('a'); await p.keyboard.press('Enter'); await p.keyboard.type('b'); 見る(頭 + '改行キーは改行（送らない）', (await p.locator('.kp-話 .nyu-欄').inputValue()) === 'a\nb' && 来.filter(x => x.する === '試す').length === 1); await p.locator('.kp-話 .nyu-欄').fill('');
    // 言葉で直す
    if (!広) await p.locator('.kp-切 button').nth(0).click(); await p.locator('.kp-書 .nyu-欄').fill('もう少し意地悪に'); await p.locator('.kp-書 .nyu-送').click(); await p.waitForTimeout(900); 見る(頭 + '言葉で直す: 前と後が出る', (await p.locator('.kp-差 ins').count()) >= 1 && /いじわるを1つ/.test(await p.locator('.kp-紙').innerText()), await p.locator('.kp-紙').innerText().catch(() => '')); 見る(頭 + 'まだ文は変わっていない', (await p.locator('.kp-文').inputValue()) === 元); await 写(p, 名 + '_3直しの案');
    await ボ(p, 'これで話してみる').click(); await p.waitForTimeout(300); 見る(頭 + '決めると文が変わる・書きかけの印', /いじわるを1つ/.test(await p.locator('.kp-文').inputValue()) && (await p.locator('.kp-子[data-子="奈央"] .kp-印').count()) === 1);
    // くらべる
    await ボ(p, 'くらべる').click(); await p.locator('.kp-問 button').first().click(); await p.waitForTimeout(1000); 試 = 来.filter(x => x.する === '試す').slice(-2); 見る(頭 + 'くらべる: 今と新しい方で2回・前の口調の話は新しい方に渡さない', 試.length === 2 && 試.some(x => !/いじわる/.test(x.d.性格) && x.d.前.length === 2) && 試.some(x => /いじわる/.test(x.d.性格) && !x.d.前.length), 試.map(x => [x.d.性格.length, x.d.前])); 見る(頭 + 'くらべる: 2つ並ぶ', (await p.locator('.kp-返[data-数="2"] .awa').count()) === 2 && /寝ぐせ/.test(await p.locator('.kp-列').innerText())); await 写(p, 名 + '_4くらべる');
    // もう一度・だめな時
    だめ = true; await ボ(p, 'もう一度').click(); await p.waitForTimeout(900); 見る(頭 + '返事が来ない時は わけが出る', /返事が来なかったよ: 試しで止めた/.test(await p.locator('.kp-列').innerText())); だめ = false; await ボ(p, 'もう一度').click(); await p.waitForTimeout(900); 見る(頭 + 'もう一度で また話せる・前のは うすくなる', (await p.locator('.kp-古').count()) === 2, await p.locator('.kp-古').count());
    // 下書き
    if (!広) await p.locator('.kp-切 button').nth(0).click(); await ボ(p, '下書き').click(); await p.waitForTimeout(200); await p.locator('.kp-紙 input').fill('いじわる強め'); await ボ(p, 'いまの文を残す').click(); await p.waitForTimeout(200); 見る(頭 + '下書きが残る', /いじわる強め/.test(await p.locator('.kp-紙').innerText())); await 写(p, 名 + '_5下書き'); await p.locator('.kp-紙の題 button').click();
    // 閉じて開き直しても 書きかけと下書きが残る
    await p.waitForTimeout(2600); await p.reload(); await p.waitForTimeout(4500); if (!(await p.locator('.kp-文:visible, .kp-話:visible').count())) { await メニュー(p); await 開く(p); } await p.waitForTimeout(1500); await 写(p, 名 + '_5b開き直した'); 見る(頭 + '開き直しても 書きかけのまま・その子のまま', /いじわるを1つ/.test(await p.locator('.kp-文').inputValue()) && (await p.locator('.kp-子[data-子="奈央"]').getAttribute('aria-pressed')) === 'true'); 見る(頭 + '試しの話は残っていない・話の帳にも書かれていない', !/寝ぐせのまま/.test(await p.evaluate(() => JSON.stringify(Object.assign({}, localStorage)))) && !Object.keys(共).some(k => /寝ぐせ/.test(JSON.stringify(共[k])) && !/プレビュー/.test(k)));
    見る(頭 + 'まだ本物は変わっていない', !共['揃え:人柄/書きかえ']);
    // 本物に入れる
    await ボ(p, '本物に入れる').click(); await p.waitForTimeout(200); 見る(頭 + '短い紹介を作っている間は 押せない', await p.locator('.kp-紙の下 button').last().isDisabled()); await p.waitForTimeout(800); 見る(頭 + '入れる前に 前と後・短い紹介が見える', (await p.locator('.kp-紙 .kp-差').count()) >= 1 && /ときどきいじわる/.test(await p.locator('.kp-紙 .kp-短').inputValue())); await 写(p, 名 + '_6本物に入れる'); await p.locator('.kp-紙の下 button').last().click(); await p.waitForTimeout(400); 見る(頭 + '入ったよ が出る', /本物に入れたよ/.test(await p.locator('.kp-紙').innerText())); await 写(p, 名 + '_7入れた'); await p.waitForTimeout(2600); 見る(頭 + '門の棚に入る', /いじわるを1つ/.test(JSON.stringify(共['揃え:人柄/書きかえ'] || '')), Object.keys(共)); await p.locator('.kp-紙の題 button').click();
    // 本物のチャットが その性格で頼む（軽い話のすぐの返事に 柄 が付く）
    const n0 = 来.length; await p.evaluate(() => { const c = document.querySelector('.土台-話す'); if (c && c.hidden) document.querySelector('.土台-灯').click(); }); await p.waitForTimeout(900); const 行 = p.locator('.ch-部屋の行[data-部屋="奈央"]:visible').first(); if (await 行.count()) await 行.click(); await p.waitForTimeout(700); const 本欄 = p.locator('.ch-duet .nyu-欄:visible').first(); if (await 本欄.count()) { await 本欄.fill('ねむいねえ'); await p.locator('.ch-duet .nyu-送:visible').first().click(); await p.waitForTimeout(2500); }
    const 本 = 来.slice(n0).filter(x => x.する === '話す' && x.d.子 === '奈央'); 見る(頭 + '本物のチャットの次の1通に、入れた性格が付く', 本.length >= 1 && /いじわるを1つ/.test(本[0].d.柄 || '') && /いじわるを1つ/.test(本[0].d.本文) && /ねむいねえ$/.test(本[0].d.本文), 本.map(x => x.d));
    // 前の形に戻す
    await p.evaluate(() => { const c = document.querySelector('.土台-話す'); if (c && !c.hidden) { const x = document.querySelector('.土台-灯'); if (x) x.click(); } }); await p.waitForTimeout(700); if (!(await p.locator('.kp-文:visible').count())) { await メニュー(p); await 開く(p); await p.waitForTimeout(900); } await ボ(p, '前の形').click(); await p.waitForTimeout(200); await p.locator('.kp-紙 .kp-行 button').first().click(); await p.waitForTimeout(200); await 写(p, 名 + '_8戻す'); await ボ(p, 'この形に戻す').click(); await p.waitForTimeout(300); 見る(頭 + '前の形に戻すと はじめの文に戻る', (await p.evaluate(() => 1)) && (await p.locator('.kp-文').inputValue()) === 元, await p.locator('.kp-文').inputValue()); 見る(頭 + '最後まで まちがいなし', !p.誤.length && !(await p.evaluate(() => window.土台.様子().まちがい.length)), [p.誤, await p.evaluate(() => window.土台.様子().まちがい.slice(0, 3))]);
    await ctx.close();
  }
  await b.close();
}
