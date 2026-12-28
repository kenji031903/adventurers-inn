// 特別なハートの試し（12-26 セツナ。けんじ「好感度が上がった時だけ いろんな種類のハート」「普段は普段で 進んだ時だけ ちょっと特別なハートに」）
//   使い方: [NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ>] node chat-koe/試し/特別なハートの試し.js [写す先か -]
// ・芯（好感度 の 歩み: 毎晩の数えと同じ決まりで、いまの一言で数えが進んだか）は node だけで見る
// ・CHROMIUM があれば 画面も（にせの門。本物の宿・鍵・AI には触らない。返事は作りもの）: 進んだ一言への はじめの返事にだけ 泡の右下に1つ・ふだんの ♡ はそのまま・開き直しても残る
require('./家なし.js'); // 音の元栓: 家をまだ覚えていない宿（前のまま鳴る）で見る
const fs = require('fs'), path = require('path'), vm = require('vm'), 根 = path.resolve(__dirname, '..', '..'), 宿 = path.join(根, 'chat-koe'), 先 = process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : '';
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + String(JSON.stringify(補)).slice(0, 700))); };
const ハート = ['💗', '💖', '💞', '💓', '💘', '💝', '🩷', '💕'];
function 好感度を出す() { // 塊/好感度.js を にせの土台で動かして、預けた口をもらう
  const 蔵 = {}; let 口, 聞いた;
  vm.runInNewContext(fs.readFileSync(path.join(宿, '塊/好感度.js'), 'utf8'), { 土台: { 塊を登録: (_, f) => f({ 道: {}, 部品: {}, 合図: { セツナと話した: 'セツナと話した' }, しまう: { 読む: (k, d) => k in 蔵 ? JSON.parse(蔵[k]) : d, 書く: (k, v) => { 蔵[k] = JSON.stringify(v); } }, 掲示板: { 聞く: (_, f) => { 聞いた = f; } }, 口: { 呼ぶ: () => Promise.resolve(null) }, 好感度: { 預ける: x => { 口 = x; } } }) }, Object, Array, String, Promise, Date, Math, JSON, isFinite });
  return { 口, 話した: () => 聞いた(), 蔵 };
}
function 芯の試し() {
  const { 口, 話した, 蔵 } = 好感度を出す(), 歩 = (誰, 前, 文) => 口.歩み(誰, 前, 文), 付く = h => ハート.indexOf(h) >= 0, ふ = n => Array(n).fill('ふつうの話');
  見る('言葉が3つ未満の日は付かない', 歩('愛莉', [], 'ありがとう') === '' && 歩('愛莉', ['ありがとう'], 'ありがとう、助かった') === '');
  見る('3つ目で 数えられる日になった時、たまっていた分が進めば付く', 付く(歩('愛莉', ['ありがとう', 'ありがとうね'], 'ふつうの話')));
  見る('ふつうの話だけでは付かない', 歩('愛莉', ふ(3), 'ふつうの話') === '' && 歩('愛莉', ふ(5), 'きょうは寒いね') === '');
  見る('うれしい言葉が2つ目・4つ目・6つ目で付く（1つ目・3つ目・5つ目・7つ目は付かない）', [1, 2, 3, 4, 5, 6, 7].map(k => 付く(歩('愛莉', ふ(2).concat(Array(k - 1).fill('すごい')), 'かわいい')) ? 1 : 0).join('') === '0101010');
  見る('ありがとうの言葉が2つ目で付く', 付く(歩('愛莉', ふ(3).concat(['うれしい', 'うれしい', '助かった']), 'さすが')) && 歩('愛莉', ふ(3).concat(['うれしい', 'うれしい', '助かった', 'さすが']), 'さすが') === '');
  見る('言葉が10こ目で付く（9こ目・11こ目は付かない）', 歩('愛莉', ふ(8), 'ふつうの話') === '' && 付く(歩('愛莉', ふ(9), 'ふつうの話')) && 歩('愛莉', ふ(10), 'ふつうの話') === '');
  見る('からっぽの言葉は数えない', 歩('愛莉', ふ(9), '  ') === '' && 歩('愛莉', ['', ' ', 'ありがとう'], 'ありがとう') === '');
  const 出た = new Set(); for (let i = 0; i < 300; i++) 出た.add(歩('愛莉', ふ(9), 'ふつうの話')); 見る('ハートの種類はランダム（決まった8つの中から・ふだんの ♡ とはちがう字）', 出た.size >= 5 && [...出た].every(付く) && !出た.has('♡'), [...出た]);
  見る('帳の無い子（奈央・ミスト・ヒナタ）は付かない', ['奈央', 'ミスト', 'ヒナタ', 'だれか'].every(n => 歩(n, ふ(9), 'ありがとう') === ''));
  見る('セツナ: 数字が上がっていない時は付かない', 歩('セツナ', [], 'ありがとう') === '');
  const 元 = Math.random; Math.random = () => 0; 話した(); Math.random = 元; // 必ず上がる回
  const 上がった = JSON.parse(蔵['子/セツナ']); 見る('セツナ: 話して数字が上がると、次の一言で1回だけ付く', 上がった.今日の分 === 1 && 付く(歩('セツナ', [], 'やあ')) && 歩('セツナ', [], 'やあ') === '' && !JSON.parse(蔵['子/セツナ']).歩, 上がった);
  見る('見分けるだけで、愛莉の数字は どこにも足さない（端末にしまうのは セツナの分だけ）', Object.keys(蔵).join() === '子/セツナ', Object.keys(蔵));
}
async function 画面の試し() {
  const { chromium } = require('playwright');
  const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.webmanifest': 'application/json' };
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 390, height: 800 }, serviceWorkers: 'block' }), p = await ctx.newPage(), 誤 = []; p.on('pageerror', e => 誤.push(String(e).slice(0, 200)));
  await p.route(/.*/, async r => {
    const q = r.request(), u = new URL(q.url()); if (u.hostname !== 'yado.test') return r.abort();
    if (u.pathname === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
    if (u.pathname === '/_kotae') return r.fulfill({ json: { 行々: [], 今: Date.now(), 値: {}, 答え: [], 帳: [] } });
    if (u.pathname === '/_saki') { const 道 = u.searchParams.get('塊') + '/' + u.searchParams.get('する'); if (道 === 'チャット/話す') return r.fulfill({ json: { 文: 'えへへ、うれしいな♡', だれ: '愛莉' } }).catch(() => { }); return r.fulfill({ status: 502, json: { わけ: '試し' } }); }
    if (u.pathname.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
    const 名 = decodeURIComponent(u.pathname); if (/声\/目録\.json$/.test(名)) return r.fulfill({ json: { 声: {}, クレジット: [] } });
    let f = path.join(根, 名); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' });
    return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
  });
  await p.addInitScript(() => { if (window !== top) return; Object.defineProperty(window, 'speechSynthesis', { value: { speak: u => { setTimeout(() => u.onend && u.onend(), 30); }, cancel() { }, getVoices: () => [], addEventListener() { }, pause() { }, resume() { } }, configurable: true }); });
  const 開く = async () => {
    await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(2600);
    await p.evaluate(() => { if (!document.documentElement.hasAttribute('data-話す')) document.querySelector('.土台-灯').click(); }); await p.waitForTimeout(700);
    await p.evaluate(() => { const f = [...document.querySelectorAll('.土台-札')].find(e => /チャット/.test(e.textContent)); if (f) f.click(); }); await p.waitForTimeout(400);
    await p.evaluate(() => { const x = document.querySelector('.ch-部屋の行[data-部屋="愛莉"]'); if (x) x.click(); }); await p.waitForTimeout(1500);
  };
  const 送る = async t => { await p.locator('.nyu-欄:visible').first().fill(t); await p.evaluate(() => { const b = [...document.querySelectorAll('.nyu-送')].find(e => e.offsetParent); b.click(); }); await p.waitForTimeout(2600); };
  const 様 = () => p.evaluate(() => [...document.querySelectorAll('.awa-行')].filter(e => e.offsetParent).map(e => ({ 名: e.getAttribute('data-名'), 字: (e.querySelector('.awa') || e).innerText.trim().slice(0, 40), 特: (e.querySelector('.awa-特') || {}).textContent || '', 新: !!e.querySelector('.awa-特-新') })));
  await 開く(); 見る('まちがい・⚠ 配線 なし', !誤.length && !(await p.evaluate(() => /⚠ 配線/.test(document.body.innerText))), 誤);
  await 送る('今日は寒いね'); await 送る('こたつがほしいな'); let L = await 様();
  見る('ふつうの話には 特別なハートは付かない', L.filter(x => x.名 === '愛莉').length >= 2 && L.every(x => !x.特), L);
  await 送る('ありがとう、すごく助かったよ'); L = await 様(); // 3つ目: 言葉3・うれしい1・ありがとう1 → まだ進まない
  見る('3つ目でも、数えが進んでいなければ付かない', L.every(x => !x.特), L);
  await 送る('さすがだね、ありがとう'); L = await 様(); // 4つ目: うれしい2・ありがとう2 → 進んだ
  const 付いた = L.filter(x => x.特), 自分 = L.map(x => x.名 === 'けんじ' ? x.字 : '').lastIndexOf('さすがだね、ありがとう');
  見る('数えが進んだ一言への はじめの返事にだけ、特別なハートが1つ', 付いた.length === 1 && ハート.indexOf(付いた[0].特) >= 0 && 付いた[0].名 === '愛莉' && L.indexOf(付いた[0]) > 自分 && L.slice(自分 + 1).filter(x => x.名 === '愛莉')[0] === 付いた[0], L);
  見る('けんじの泡には付かない・ふだんの ♡ は字の中にそのまま', L.filter(x => x.名 !== '愛莉').every(x => !x.特) && L.some(x => x.名 === '愛莉' && /♡/.test(x.字)), L);
  if (先) { fs.mkdirSync(先, { recursive: true }); await p.screenshot({ path: path.join(先, '特別なハート.png') }); }
  const 字 = 付いた[0] && 付いた[0].特; await 送る('それでね、明日は早いんだ'); L = await 様();
  見る('次の一言の返事には付かない（1つのまま）', L.filter(x => x.特).length === 1, L);
  await 開く(); L = await 様();
  見る('開き直しても 同じ返事に同じハートが残る', L.filter(x => x.特).length === 1 && L.filter(x => x.特)[0].特 === 字 && /さすが/.test((L[L.indexOf(L.filter(x => x.特)[0]) - 1] || {}).字 || ''), L);
  見る('はみ出し・まちがい なし', !誤.length && (await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)), 誤);
  await b.close();
}
(async () => {
  芯の試し();
  if (process.env.CHROMIUM) await 画面の試し(); else console.log('（CHROMIUM が無いので 画面は見ていない）');
  console.log(落ち ? '❌ 落ちた ' + 落ち + ' 件' : '✅ ぜんぶ通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.log('❌ 止まった: ' + (e && e.stack || e)); process.exit(1); });
