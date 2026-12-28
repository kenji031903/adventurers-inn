// 朝の一枚の試し（12-23）。使い方:  NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/朝の一枚の試し.js [写す先|-] [スマホ|小窓|小さい小窓|パソコン|ほか|様子]（別々に同時に回せる）
// ・にせの門（中身は全部作りもの）で、チャットの左のメニュー → 🌅 朝の一枚 を開いて見る。本物の宿・鍵・AI には触らない
// ・見る物: 入口・7つの段・「いま」の線・済みにする（もどす・送る・送れない）・読めない時・お休みの時・はみ出し・配線・門の倉へ書かない
require('./家なし.js'); // 音の元栓: 家をまだ覚えていない宿（前のまま鳴る）で見る
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : '', 組 = process.argv[3] || '';
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.webmanifest': 'application/json' };
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補 === undefined ? '' : 補).slice(0, 700))); };
const 待 = ms => new Promise(f => setTimeout(f, ms));
const 今日の分 = () => ({
  date: '2026-12-24', at: Date.parse('2026-12-24T07:02:00+09:00'), workDay: true,
  weather: { icon: '🌤', place: '宿の町', label: '晴れ時々くもり', now: 3, max: 10, min: 2, pop: 20, parts: [{ t: '朝', icon: '☀️', label: '晴れ', temp: 4, pop: 0 }, { t: '昼', icon: '🌤', label: '晴れ時々くもり', temp: 9, pop: 10 }, { t: '夜', icon: '☁️', label: 'くもり', temp: 5, pop: 20 }], tomorrow: { icon: '☁️→🌧', label: 'くもりのち雨', max: 8, min: 3, pop: 70 } },
  alert: { place: '宿の町', warn: [{ n: '乾燥注意報', lv: 1 }], tc: [], eq: [] },
  events: [{ t: 'ケーキを受けとる', all: false, s: '18:00', e: '18:30', k: 'p', 場: '駅前のケーキ屋' }, { t: '朝の打ち合わせ', all: false, s: '9:00', e: '9:30', k: 'w', 場: '2階の会議室' }, { t: '町内の見回り', all: false, s: '10:30', e: '12:00', k: 'w' }, { t: '電話の当番', all: false, s: '11:30', e: '13:00', k: 'w' }, { t: 'ゴミの日', all: true, s: '', e: '' }],
  mine: { tomorrow: { day: '12/25', go: '9:00', back: '17:30', events: [{ t: '年末の会議', all: false, s: '9:00', e: '10:00' }, { t: '書類のしめ', all: false, s: '16:00', e: '17:30' }] } },
  partner: { today: { go: '8:30', back: '17:00', events: [{ t: 'おでかけ', all: false, s: '9:00', e: '16:30' }] }, tomorrow: { day: '12/25', events: [] } },
  tasks: { total: 5, items: [{ l: 'L1', id: 't1', t: '年賀状を出す', due: '2026-12-22', g: 'over' }, { l: 'L1', id: 't2', t: 'プレゼントを包む', due: '2026-12-24', g: 'today' }, { l: 'L2', id: 't3', t: '灯油を買う', due: '2026-12-27', g: 'week' }, { l: 'L1', id: 't4', t: '大そうじ', due: '2026-12-30', g: 'later' }, { l: 'L1', id: 't5', t: 'いつか本棚を直す', due: '', g: 'later' }] },
  dues: [{ day: '2026-12-25', t: '本を返す日' }, { day: '2026-12-28', t: '申しこみのしめきり' }]
});
const 絵 = 'data:image/svg+xml;base64,' + Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="240" height="180"><rect width="240" height="180" fill="#9cc7e8"/><path d="M0 130 70 60l50 50 40-35 80 65v40H0z" fill="#5f8f66"/><circle cx="190" cy="42" r="18" fill="#ffe9a0"/></svg>').toString('base64');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox'] });
  async function 開く(門, w, h, 時) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block', timezoneId: 'Asia/Tokyo', hasTouch: w < 700, deviceScaleFactor: w < 700 ? 2 : 1 }); await ctx.clock.setFixedTime(new Date(時 || '2026-12-24T07:02:00+09:00'));
    await ctx.route(/.*/, async r => {
      const q = r.request(), u = new URL(q.url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname);
      if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
      if (道 === '/_kotae') { const d = JSON.parse(q.postData() || '{}'); if (d.共 && d.共.書く) Object.keys(d.共.書く).forEach(k => 門.書いた.push(k)); if (d.つまずき) 門.つまずき.push(d.つまずき); return r.fulfill({ json: { 値: d.共 && (d.共.読む || []).includes('見まわり') && 門.札 ? { 見まわり: { 値: 門.札, 時: 1 } } : {}, 答え: [], 帳: [], 行々: [], 今: 1 } }); }
      if (道 === '/chat-koe/見まわり/直した帳.json' && 門.直した) return r.fulfill({ json: { 列: 門.直した } });
      if (道 === '/_saki') {
        const 何 = u.searchParams.get('塊') + '/' + u.searchParams.get('する'), d = JSON.parse(q.postData() || 'null') || {}; 門.呼[何] = (門.呼[何] || 0) + 1;
        if (何 === '朝の作戦会議/今日') return 門.止 ? r.fulfill({ status: 502, json: { わけ: '試し' } }) : r.fulfill({ json: 門.今日 });
        if (何 === 'カレンダー/やることを済ませる') { 門.済.push(d); return r.fulfill({ json: 門.済めない ? { 無: true, わけ: '試しで断った' } : { 済: true } }); }
        if (何 === '根幹/進捗の行') return r.fulfill({ json: { 行: 門.行 } });
        if (何 === '絵日記/目録') return r.fulfill({ json: { 目録: { 日: 門.日記 }, at: '2026-12-24 06:00' } });
        if (何 === '絵日記/サムネ') return r.fulfill({ json: { 絵: Object.fromEntries((d.名たち || []).map(n => [n, 絵])) } });
        return r.fulfill({ status: 502, json: { わけ: '試し' } });
      }
      if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
      let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' });
      return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
    });
    const p = await ctx.newPage(); p.誤 = []; p.on('pageerror', e => p.誤.push(String(e).slice(0, 300))); await p.goto('https://yado.test/chat-koe/'); await 待(2600); return p;
  }
  const 門を作る = o => Object.assign({ 今日: 今日の分(), 書いた: [], つまずき: [], 呼: {}, 済: [], 行: [
    { 目標: '冒険者の宿', 塊: '文書の窓', 頼み: '181', 誰: '愛莉', 印: '✅', 文: '保管庫の本を、宿からそのまま直せるようにした', 時: '2026-12-23 15:40' },
    { 目標: '冒険者の宿', 塊: '声', 頼み: '182', 誰: '愛莉', 印: '✅', 文: '「っ」の読みを直した', 時: '2026-12-23 19:20' },
    { 目標: '冒険者の宿', 塊: '声', 頼み: '182', 誰: '愛莉', 印: '✅', 文: '（同じ頼みの前の行）', 時: '2026-12-23 19:00' },
    { 目標: '小窓', 塊: '小窓', 頼み: '190', 誰: 'セツナ', 印: '✅', 文: '開く時の透けを止めた', 時: '2026-12-24 01:10' },
    { 目標: '冒険者の宿', 塊: '秘密の部屋', 頼み: '191', 誰: '愛莉', 印: '✅', 文: 'ないしょの行', 時: '2026-12-23 20:00' },
    { 目標: '冒険者の宿', 塊: '広間', 頼み: '170', 誰: '愛莉', 印: '✅', 文: 'おとといの古い行', 時: '2026-12-22 20:00' }, { 目標: '副業', 塊: '登録', 頼み: '192', 誰: '愛莉', 印: '⏳', 文: 'まだの行', 時: '2026-12-23 21:00' }],
    日記: { '2025-12-24': { 題: '初雪の日', 写真: ['2025-12-24_120000.webp'] }, '2026-12-01': { 題: 'べつの日', 写真: ['2026-12-01_120000.webp'] } } }, o);
  const 左から = async p => { await p.evaluate(() => { const c = document.querySelector('.土台-話す'); if (c.hidden) document.querySelector('.土台-灯').click(); }); await 待(700); await p.locator('.土台-左の品[data-品="朝の作戦会議/朝の作戦会議"]').click(); await 待(1500); };
  const 字 = p => p.evaluate(() => { const e = document.querySelector('.as-紙'); return e && e.offsetParent ? e.innerText : ''; });
  const 段々 = p => p.evaluate(() => [...document.querySelectorAll('.as-段')].filter(e => e.offsetParent).map(e => e.getAttribute('data-段')).join());
  const 写す = async (p, n) => { if (先) await p.screenshot({ path: path.join(先, n + '.png') }); };
  const 長く写す = async (p, n) => { if (!先) return; const f = p.locator('.as .部-中'); const n0 = await f.evaluate(e => Math.ceil(e.scrollHeight / e.clientHeight)); for (let i = 0; i < Math.min(5, n0); i++) { await f.evaluate((e, i) => { e.scrollTop = i * (e.clientHeight - 40); }, i); await 待(150); await 写す(p, n + '_' + (i + 1)); } };
  for (const [名, w, h] of [['スマホ', 390, 800], ['小窓', 390, 640], ['小さい小窓', 330, 560], ['パソコン', 1280, 800]].filter(x => !組 || x[0] === 組)) {
    const 門 = 門を作る(), p = await 開く(門, w, h); await p.evaluate(() => { const c = document.querySelector('.土台-話す'); if (c.hidden) document.querySelector('.土台-灯').click(); }); await 待(700); await 写す(p, 名 + '_チャットの左');
    const 入 = await p.evaluate(() => { const e = document.querySelector('.土台-左の品'); return [e.getAttribute('data-品'), e.innerText.replace(/\s|\u200b/g, '')]; }); 見る(名 + ' チャットの左のメニューの いちばん上に 🌅 朝の一枚', /朝の作戦会議/.test(入[0]) && /朝の一枚/.test(入[1]), 入);
    await 左から(p); await 待(600); let t = await 字(p); await 長く写す(p, 名);
    見る(名 + ' 段がそろう', (await 段々(p)) === '天気,流れ,あーちゃん,タスク,期限,明日,日記,宿', await 段々(p));
    見る(名 + ' 読み終えたら「読んでいるよ…」が消える', await p.evaluate(() => !document.querySelector('.as .部-読みこみ').offsetParent));
    見る(名 + ' 日付・祝い・要点', /12月24日/.test(t) && /木曜日/.test(t) && /クリスマスイブ/.test(t) && /9:00 朝の打ち合わせ/.test(t) && /あと1時間58分/.test(t) && /今日のやること 1/.test(t) && /期限切れ 1/.test(t) && /コートとマフラー/.test(t), t);
    見る(名 + ' 予定は時刻の順・重なりを言う・「いま」が頭', await p.evaluate(() => { const a = [...document.querySelectorAll('.as-流れ time')].map(e => e.textContent).join(); return a === '7:02,9:00,10:30,11:30,18:00' && document.querySelectorAll('.as-重なり').length === 1; }), await p.evaluate(() => [...document.querySelectorAll('.as-流れ time')].map(e => e.textContent).join()));
    見る(名 + ' 宿の知らせ: きのうの朝からの できた分だけ（同じ頼みは1つ・秘密は出さない）', /保管庫の本を/.test(t) && /「っ」の読み/.test(t) && /透けを止めた/.test(t) && !/前の行|ないしょ|おととい|まだの行/.test(t), t);
    見る(名 + ' あの日の1枚: 1年前のきょう', /1年前のきょう/.test(t) && /初雪の日/.test(t) && await p.evaluate(() => { const i = document.querySelector('.as-写真 img'); return i && i.naturalWidth > 0; }), t);
    見る(名 + ' 横にはみ出さない・当番の絵が出ている', await p.evaluate(() => { const c = document.querySelector('.as .部-中'), i = document.querySelector('.as-人'); return c.scrollWidth <= c.clientWidth + 1 && i && i.naturalWidth > 0 && [...document.querySelectorAll('.as-紙 *')].every(e => { const r = e.getBoundingClientRect(), q = c.getBoundingClientRect(); return !r.width || e.closest('.as-看板') || r.right <= q.right + 1; }); }));
    // 済みにする → もどす → もう一度 → 送る
    await p.locator('.as-タスク li', { hasText: 'プレゼントを包む' }).locator('.as-□').click(); await 待(300); await p.locator('.as-もどす').click(); await 待(4300);
    見る(名 + ' もどす を押せば 送らない', 門.済.length === 0 && /プレゼントを包む/.test(await 字(p)), 門.済);
    await p.locator('.as-タスク li', { hasText: 'プレゼントを包む' }).locator('.as-□').click(); await 待(4700);
    見る(名 + ' 4秒たつと Google の ToDo へ済みを1回送り、一覧と要点から外れる', 門.済.length === 1 && 門.済[0].id === 't2' && 門.済[0].リスト === 'L1' && !/プレゼントを包む/.test(await 字(p)) && /やること 1/.test(await 字(p)), 門.済);
    門.済めない = true; await p.locator('.as-タスク li', { hasText: '灯油を買う' }).locator('.as-□').click(); await 待(4700); 見る(名 + ' 断られたら 元に戻る', /灯油を買う/.test(await 字(p)) && await p.evaluate(() => !document.querySelector('.as-タスク li[data-済]')));
    await p.locator('.as button', { hasText: 'もっと見る' }).click(); await 待(300); t = await 字(p); 見る(名 + ' もっと見る', /大そうじ/.test(t) && /ほかに 1 件/.test(t), t);
    const 配 = await p.evaluate(() => window.土台.様子().まちがい.map(m => JSON.stringify(m)).slice(0, 4)); 見る(名 + ' 配線・まちがいなし', !配.length && !p.誤.length, [配, p.誤]);
    見る(名 + ' 門の倉へ 朝の一枚 の物を書かない・宿へは1回だけ聞く', !門.書いた.some(k => /朝の/.test(k)) && 門.呼['朝の作戦会議/今日'] <= 2 && !門.呼['朝の作戦会議/朝の一枚'], [門.書いた, 門.呼]);
    await p.context().close();
  }
  if (!組 || 組 === 'ほか') {
    let 門 = 門を作る({ 止: true }), p = await 開く(門, 390, 800); await 左から(p); 見る('読めない時: わけと もう一度 が出る', await p.evaluate(() => /読めなかったよ/.test(document.querySelector('.as').innerText) && /もう一度/.test(document.querySelector('.as').innerText))); await p.context().close();
    門 = 門を作る(); 門.今日 = { 隠す: true, date: '2026-12-24', at: 1, weather: 今日の分().weather, alert: null }; p = await 開く(門, 390, 800); await 左から(p); let t = await 字(p); 見る('お休みの時: 予定・タスク・日記・宿の知らせを出さない', /お休み/.test(t) && !/打ち合わせ|プレゼント|初雪|保管庫/.test(t) && !p.誤.length, t); await p.context().close();
    門 = 門を作る({ 行: [], 日記: {} }); Object.assign(門.今日, { events: [], tasks: { items: [], total: 0 }, dues: [], alert: null }); Object.assign(門.今日.weather, { label: '雪', icon: '🌨', pop: 80 }); p = await 開く(門, 390, 800, '2026-12-24T20:30:00+09:00'); await 左から(p); t = await 字(p); 見る('何もない日の夜: 空の段で場所を取らない・おはようと言わない', (await 段々(p)) === '天気,流れ,あーちゃん,タスク,明日' && !/おはよ/.test(t) && /傘/.test(t) && !p.誤.length, [await 段々(p), t]); await 写す(p, '雪の夜'); await p.context().close();
    for (const n of ['25', '26', '27', '28']) { 門 = 門を作る(); 門.今日.date = '2026-12-' + n; p = await 開く(門, 390, 800, '2026-12-' + n + 'T' + ['12', '17', '07', '07'][+n - 25] + ':30:00+09:00'); await 左から(p); if (n === '28') await p.evaluate(() => document.documentElement.setAttribute('data-壁', '黒')); await 写す(p, '当番_' + n); await p.context().close(); }
  }
  if (!組 || 組 === '様子') { // 版8（12-24）: 宿の様子の1行（毎朝の見まわりの結果）
    const J = t => Date.parse('2026-12-24T' + t + ':00+09:00'), 札 = (様子, 手) => ({ 日: '2026-12-24', 時: J('05:50'), 様子, 手: 手 || [] }), 行 = p => p.evaluate(() => { const e = document.querySelector('.as-様子'); return e && !e.hidden && e.offsetParent ? [e.getAttribute('data-様'), e.innerText.replace(/\s+/g, ' ')] : null; });
    for (const [名, o, 時, 様, 字々] of [['元気', { 札: 札('元気') }, '07:02', '元気', /宿は元気だよ（5:50/], ['直した', { 札: 札('見ている'), 直した: [{ 時: J('06:40'), 文: 'チャットの控えが残るようにした' }, { 時: J('06:40') - 3 * 864e5, 文: '古い直し' }] }, '07:02', '直', /^🔧 直したよ: チャットの控えが残るようにした$/], ['見ている', { 札: 札('見ている') }, '07:02', '見', /気になる所/], ['手がいる', { 札: 札('手がいる', ['Gemini の鍵']) }, '07:02', '手', /手がいる所.*Gemini の鍵/], ['まだ（7時）', {}, '07:02', null, null], ['まだ（11時）', {}, '11:00', 'まだ', /まだ来ていない/], ['きのうの札', { 札: Object.assign(札('元気'), { 日: '2026-12-23' }) }, '11:00', 'まだ', /まだ来ていない/]]) for (const [w, h] of [[390, 800], [330, 560], [1280, 800]]) {
      if (w !== 390 && !/直した|手がいる/.test(名)) continue; const 門 = 門を作る(o), p = await 開く(門, w, h, '2026-12-24T' + 時 + ':00+09:00'); await 左から(p); const x = await 行(p); await 写す(p, '様子_' + 名 + '_' + w);
      見る('宿の様子 ' + 名 + ' ' + w, 様 === null ? x === null : x && x[0] === 様 && 字々.test(x[1]), x); if (様) 見る('　はみ出さない・ひとことのすぐ下', await p.evaluate(() => { const e = document.querySelector('.as-様子'), r = e.getBoundingClientRect(), a = document.querySelector('.as-言う').getBoundingClientRect(), b = document.querySelector('.as-要点').getBoundingClientRect(), q = document.querySelector('.as .部-中').getBoundingClientRect(); return r.left >= q.left && r.right <= q.right + 1 && r.top >= a.bottom - 1 && r.bottom <= b.top + 1 && e.scrollWidth <= e.clientWidth + 1; })); if (w === 390 && 名 === '元気') 見る('　まちがいなし・何も書かない', !p.誤.length && !門.書いた.some(k => /見まわり/.test(k)), p.誤); await p.context().close();
    }
    { const 門 = 門を作る(), p = await 開く(門, 390, 800); await p.evaluate(() => { const f = () => { const s = document.createElement('script'); s.src = '試し/ない部品.js'; }; f(); window.dispatchEvent(new ErrorEvent('error', { message: "Uncaught TypeError: x is null", filename: 'https://yado.test/chat-koe/塊/絵日記.js?v=1', lineno: 7 })); window.dispatchEvent(new ErrorEvent('error', { message: "Uncaught TypeError: x is null", filename: 'https://yado.test/chat-koe/塊/絵日記.js?v=1', lineno: 7 })); window.dispatchEvent(new ErrorEvent('error', { message: 'Failed to fetch', filename: 'https://yado.test/chat-koe/塊/絵日記.js', lineno: 8 })); window.dispatchEvent(new ErrorEvent('error', { message: 'よその部品', filename: 'https://example.com/a.js', lineno: 1 })); }); await 待(20800);
      見る('端末のつまずき: 20秒ためて1回・同じ物は1つ・電波とよその物は送らない', 門.つまずき.length === 1 && 門.つまずき[0].列.length === 1 && 門.つまずき[0].列[0].どこ === '絵日記.js:7' && !!門.つまずき[0].版, 門.つまずき); await p.context().close(); }
  }
  await b.close(); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})();
