// 📈 株のページの試し（12-23 セツナ）。使い方: NODE_PATH=<npm の置き場> CHROMIUM=<ブラウザ> node chat-koe/試し/株の試し.js [写しを置くフォルダ]
// ・宿のサーバーはまねもの（値段も会社の動きも作りもの）。本物の宿・練習の帳・ネットには触らない
// ・見る所: 買った株（注文中だけ／買った日／4日たった後／売った後）の数が、手で計算した数と同じか・控えのあと新しい値に自動で変わるか・はみ出し・⚠ 配線
require('./家なし.js'); // 音の元栓: 家をまだ覚えていない宿（前のまま鳴る）で見る
'use strict';
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const 根 = path.resolve(__dirname, '..', '..'), 出先 = process.argv[2] || '';
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.webmanifest': 'application/json', '.svg': 'image/svg+xml' };
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補 === undefined ? '' : 補).slice(0, 500))); };
const 眠 = ms => new Promise(f => setTimeout(f, ms));

// ---- まねものの値段: 会社ごとに決まった動き。12-22 までと、その後の日を足せる
const 社 = [['NI225', '日経平均', '指数', '指数', 50000], ['1111', 'テスト材料', '化学・薬', '安定', 5000], ['2222', 'テスト建設', '建物・土地', '安定', 12000], ['3333', 'テスト通信', '通信・遊び・電気', 'サイバー', 800], ['4063', '信越化学', 'しけん', '安定', 6000]];
const 休み = ['2026-11-23', '2026-12-31'];
const 前の日々 = (() => { const 出 = []; for (let d = Date.parse('2026-10-01T00:00:00Z'); d <= Date.parse('2026-12-22T00:00:00Z'); d += 864e5) { const s = new Date(d).toISOString().slice(0, 10), w = new Date(d).getUTCDay(); if (w && w !== 6 && !休み.includes(s)) 出.push(s); } return 出; })();
function 日々を作る(後) { // 後 = { 日: { コード: 値 } }
  const 出 = {}, 前 = {};
  前の日々.forEach((日, n) => { 出[日] = {}; 社.forEach((c, i) => { const 値 = Math.round(c[4] * (1 + Math.sin(n * 0.7 + i) * 0.012 + (i === 1 && n >= 50 ? 0.06 : 0) - (i === 3 && n === 54 ? 0.09 : 0))); 出[日][c[0]] = { 値, 前: 前[c[0]] || null, 率: 前[c[0]] ? Math.round((値 / 前[c[0]] - 1) * 1e4) / 100 : null, 始: 値, 時: 1440 }; 前[c[0]] = 値; }); });
  Object.keys(後 || {}).sort().forEach(日 => { 出[日] = {}; 社.forEach(c => { const v = 後[日][c[0]] || {}, 値 = v.値 || 前[c[0]]; 出[日][c[0]] = { 値, 前: 前[c[0]], 率: Math.round((値 / 前[c[0]] - 1) * 1e4) / 100, 始: v.始 || 値, 時: v.時 || 1440 }; 前[c[0]] = 値; }); });
  return 出;
}
const 空の帳 = o => Object.assign({ 設定: { 元手: 200000, 安定: 5, 商社: 5, サイバー: 8, 見直し: 20, 単元: 100 }, 手元: 200000, 持ち: [], 済み: [], 注文: [], 約定: [], 待ち受け: [], 出入り: [], 見た用語: ['評価損益', '約定', '買付余力', 'S株', '単元株', '受け渡し'] }, o || {});
const 注文 = (番号, コード, 名, 株, 額, 日, 予定) => ({ 番号, 取引: '買', コード, 名, 種: '安定', 株, 種類: 'S株', 口座: '特定', 理由: '分からない', 出した: '2026-12-23 00:00', 予定日: 日, 予定, 拘束: 額, 持ちid: '' });
const 持 = (id, コード, 名, 買値, 株, 日) => ({ id, コード, 名, 種: '安定', 買値, 株, 買った日: 日, 理由: '分からない', 口座: '特定', 売り中: 0 });
const 約 = (番号, 取引, コード, 名, 株, 値, 日) => ({ 番号, 取引, コード, 名, 株, 種類: 'S株', 値, 額: 値 * 株, 日, 時: '寄付', 受け渡し: 日, 注: '' });
// 門の アメリカの株の帳（yado-beikabu.js と yado-kabu.js を そのまま動かす。倉は 物1つ）
const 米の門 = async () => {
  const os = require('os'), { pathToFileURL } = require('url'), 仮 = fs.mkdtempSync(path.join(os.tmpdir(), 'bm-')); fs.writeFileSync(path.join(仮, 'package.json'), '{"type":"module"}'); for (const n of ['yado-kabu.js', 'yado-shirabe.js', 'yado-beikabu.js']) fs.copyFileSync(path.join(根, n), path.join(仮, n));
  const m = await import(pathToFileURL(path.join(仮, 'yado-beikabu.js'))), 倉中 = {}; let 率 = 155.25;
  const 倉 = { kabu: async d => { if (d.読む) return Object.fromEntries(d.読む.filter(k => 倉中[k] || k === '為替').map(k => k === '為替' ? [k, [JSON.stringify({ 率, 日: '2026-12-22' }), 9e15]] : [k, [倉中[k], 1]])); if (d.替える) { const [k, 前, v] = d.替える; if ((倉中[k] ? JSON.parse(倉中[k]).版 : 0) !== 前) return { 済: false }; 倉中[k] = v; } else d.書く.forEach(x => { 倉中[x[0]] = x[1]; }); return { 済: true }; } };
  return { 口: async (d, 値, 今) => JSON.parse(JSON.stringify(await m.米の口(d, {}, 倉, async () => 値, 今))), 日: async (d, 今) => JSON.parse(JSON.stringify(await m.日の口(d, 倉, 今))), 帳: () => JSON.parse(倉中['米の帳'] || '{"持ち":[],"注文":[]}'), 為替: r => { 率 = r; } };
};
const 様子 = (帳, 後, 字) => ({ 見立て: {}, 見張る: 社.map(c => ({ コード: c[0], 名: c[1], 業: c[2], 種: c[3], 言葉: c[1] })), 日々: 日々を作る(後), 取った: 1, 取り: null, 帳, 今日: 字.slice(0, 10), 今: { 日: 字.slice(0, 10), 分: 0, 字 }, 休み });

async function 宿(b, 幅, 高, 時, 答え, t知) {
  const 門呼 = [], 一呼 = { n: 0 };
  const c = await b.newContext({ viewport: { width: 幅, height: 高 }, serviceWorkers: 'block', deviceScaleFactor: 2, timezoneId: 'Asia/Tokyo', locale: 'ja-JP' }), p = await c.newPage(), 誤 = [], 呼 = [];
  await p.clock.install({ time: new Date(時) });
  p.on('pageerror', e => /serviceWorker.*sandboxed/.test(String(e && e.message)) || 誤.push(String((e && (e.stack || e.message)) || JSON.stringify(e)).slice(0, 300)));
  await c.route(() => true, async r => {
    const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort();
    const 道 = decodeURIComponent(u.pathname);
    if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
    if (道 === '/_saki') { const 塊 = u.searchParams.get('塊'), する = u.searchParams.get('する'), 体 = JSON.parse(r.request().postData() || 'null'); if (塊 !== '株の見張り') return r.fulfill({ status: 503, json: { わけ: 'まねもの' } }); 呼.push({ する, 体, 新: u.searchParams.get('新') }); const a = await 答え(する, 体, 呼.length); return a ? r.fulfill({ json: a }) : r.fulfill({ status: 502, json: { わけ: 'まねものは答えない' } }); }
    if (道 === '/_kabu') { const 体 = JSON.parse(r.request().postData()); if (体.手本 && !(t知 && t知.手本も)) return r.fulfill({ json: { 帳: null, 今: 1 } }); /* 12-26 🎓 お手本の口。見るのは お手本の画面の試し.js（t知.手本も = true の時だけ t知 へ渡す） */ 一呼.n++; const 一つ = async x => { 門呼.push(x); return t知 ? await t知(x, 門呼.length) : { 答え: {}, 待ち: {} }; };
      let a; if (体.まとめて) { const 列 = []; for (const x of 体.まとめて) { const y = await 一つ(x); 列.push(!y || y.枠切れ ? { だめ: true, わけ: 'Exceeded allowed rows read or written in Durable Objects free tier.' } : y); } a = { まとめて: 列 }; } else a = await 一つ(体);
      if (a && a.枠切れ) return r.fulfill({ status: 502, json: { わけ: '門で止まった（株の知らせ: Exceeded allowed rows read or written in Durable Objects free tier）', 門: true } });
      return a ? r.fulfill({ json: a }) : r.fulfill({ status: 502, json: { わけ: 'まねものは答えない' } }); }
    if (道.startsWith('/_')) return r.fulfill({ json: { 値: {}, 答え: [], 帳: [], 行々: [], 今: 1 } });
    let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html';
    if (!f.startsWith(根) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' });
    return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
  });
  await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(1500);
  const 器 = "document.querySelector('.品-古い器[data-古い塊=\"株の見張り\"]').shadowRoot";
  const t = {
    p, 誤, 呼, 門呼, 一呼, 開く: async () => { await p.waitForFunction(() => [...document.querySelectorAll('.土台-メニューの品')].some(e => e.textContent.includes('株のシミュレーター')), null, { timeout: 30000 }); await p.evaluate(() => [...document.querySelectorAll('.土台-メニューの品')].find(e => e.textContent.includes('株のシミュレーター')).click()); await p.waitForFunction(器 + ".querySelector('[data-kmh=\"タブ\"]')"); await p.waitForFunction('!' + 器 + ".textContent.includes('値を取っています')", null, { timeout: 15000 }); await p.waitForTimeout(200); },
    押す: async 印 => { const ok = await p.evaluate(([器, 印]) => { const e = eval(器).querySelector('[data-kmh="' + 印 + '"]'); if (!e) return false; e.click(); return true; }, [器, 印]); await p.waitForTimeout(150); if (!ok) 見る('押す所がある: ' + 印, false); return ok; },
    字: 印 => p.evaluate(([器, 印]) => { const e = eval(器).querySelector('[data-kmh="' + 印 + '"]'); return e ? e.innerText.trim() : null; }, [器, 印]),
    数: 印 => p.evaluate(([器, 印]) => eval(器).querySelectorAll('[data-kmh^="' + 印 + '"]').length, [器, 印]),
    全: () => p.evaluate(器 => eval(器).querySelector('.塊のページ').innerText, 器),
    はみ出し: () => p.evaluate(器 => { const 頁 = eval(器).querySelector('.塊のページ'), w = 頁.getBoundingClientRect(); return [...頁.querySelectorAll('*')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.right > w.right + 1 || r.left < w.left - 1); }).slice(0, 4).map(e => e.className + ':' + (e.textContent || '').slice(0, 30)); }, 器),
    写す: async 名 => { if (!出先) return; await p.setViewportSize({ width: 幅, height: 2200 }); await p.waitForTimeout(250); await p.screenshot({ path: path.join(出先, 幅 + '_' + 名 + '.png') }); await p.setViewportSize({ width: 幅, height: 高 }); await p.waitForTimeout(150); },
    終: () => c.close()
  };
  return t;
}
module.exports = { 宿, 見る, 様子, 空の帳, 注文, 持, 約, 社, 眠, 落ちた: () => 落ち };
if (require.main === module) (async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox'] });
  if (出先) fs.mkdirSync(出先, { recursive: true });
  const 端 = async (t, 名) => { const x = await t.はみ出し(); 見る(名 + ' はみ出さない', !x.length, x); };
  await Promise.all([[412, 840], [360, 640], [1280, 850]].map(async ([幅, 高]) => {
    { // 1) 注文中だけ（まだ9時前）。値段が入ったら自動で変わる
      const 待 = 空の帳({ 注文: [注文('A', '1111', 'テスト材料', 20, 110250, '2026-12-23', '寄付'), 注文('B', '2222', 'テスト建設', 6, 75600, '2026-12-23', '寄付')] });
      let 済 = false; const 買えた = 空の帳({ 手元: 200000 - 105000 - 72600, 持ち: [持('a', '1111', 'テスト材料', 5250, 20, '2026-12-23'), 持('b', '2222', 'テスト建設', 12100, 6, '2026-12-23')], 約定: [約('A', '買', '1111', 'テスト材料', 20, 5250, '2026-12-23'), 約('B', '買', '2222', 'テスト建設', 6, 12100, '2026-12-23')] });
      const 後 = { '2026-12-23': { 1111: { 値: 5300, 始: 5250, 時: 615 }, 2222: { 値: 12000, 始: 12100, 時: 615 } } };
      const t = await 宿(b, 幅, 高, '2026-12-23T08:10:00+09:00', async する => する === '様子' ? (済 ? (await 眠(700), 様子(買えた, 後, '2026-12-23 10:15')) : 様子(待, null, '2026-12-23 08:10')) : null);
      await t.開く(); { const x = await t.p.evaluate(() => [...document.querySelector('.品-古い器[data-古い塊="株の見張り"]').shadowRoot.querySelectorAll('[data-kmh="タブ"]>*')].filter(e => e.scrollWidth > e.clientWidth + 1).map(e => e.textContent)); 見る(幅 + ' タブの字が切れない', !x.length, x); } 見る(幅 + ' 今日のタブに買った株の1行', /注文中 2件/.test(await t.字('買った株の一行') || ''), await t.字('買った株の一行'));
      await t.押す('買った株の一行');
      const 全 = await t.全(); 見る(幅 + ' まだ買えていない と いつ買えるか', /まだ買えていない/.test(全) && /12\/23（水） 9:00 の始まりの値段 で買える見込み/.test(全), 全.slice(0, 500));
      await t.写す('1_注文中'); await 端(t, 幅 + ' 注文中');
      // 9時すぎに開き直す: 控え（注文中）がすぐ出て、届いたら買えた形に
      済 = true; await t.p.clock.setSystemTime(new Date('2026-12-23T10:15:00+09:00'));
      await t.p.evaluate(() => { const 頁 = document.querySelector('.品-古い器[data-古い塊="株の見張り"]').closest('.土台-ページ'); 頁.querySelector('.wk-閉').click(); }); await t.p.waitForTimeout(200);
      await t.開く(); 見る(幅 + ' 控えの間は いつの分か を言う', /12\/23 08:10 に取った分/.test(await t.字('控え') || ''), await t.字('控え'));
      const 変 = await t.p.waitForFunction(() => { const e = document.querySelector('.品-古い器[data-古い塊="株の見張り"]').shadowRoot.querySelector('[data-kmh="合計の損得"]'); return !!e; }, null, { timeout: 5000 }).then(() => true, () => false);
      見る(幅 + ' 開いたまま、買えた形に自動で変わる', 変); 見る(幅 + ' 新しい値を宿まで取りに行く', t.呼.at(-1).新 === '1', t.呼.at(-1));
      // 手で計算: 買 105,000+72,600=177,600 → 今 106,000+72,000=178,000 → +400（0.2%）
      見る(幅 + ' 買った合計', (await t.字('買った合計')) === '買った合計 177,600円 → 今 178,000円', await t.字('買った合計'));
      見る(幅 + ' 損得', (await t.字('合計の損得')) === '▲ ＋400円（＋0.2%）', await t.字('合計の損得'));
      見る(幅 + ' いつの値段か', /12\/23（水） 10:15ごろの値段/.test(await t.字('いつの値段') || ''), await t.字('いつの値段'));
      const 動 = await t.字('今日の動き') || ''; 見る(幅 + ' 1日目は線の代わりに今日の動き', /▲ ＋1,000円/.test(動) && /▼ −600円/.test(動) && !(await t.数('合計の線')), 動);
      await t.押す('持ち:1111'); await t.写す('2_買った日'); await 端(t, 幅 + ' 買った日'); 見る(幅 + ' ここで買った の印', (await t.字('ここで買った')) === 'ここで買った');
      見る(幅 + ' まちがいなし', !t.誤.length, t.誤); await t.終();
    }
    { // 1.5) 動いた理由と何の会社か
      const 帳 = 空の帳({ 持ち: [持('a', '1111', 'テスト材料', 5250, 20, '2026-12-15')], 約定: [約('A', '買', '1111', 'テスト材料', 20, 5250, '2026-12-15')] }), 今 = Date.parse('2026-12-22T18:00:00+09:00');
      let 見た = 0; const 知 = async d => {
        if (d.米) return null; const n = d.見る ? ++見た : 0;
        if (d.探す) { await 眠(400); return { 探した: { 行: [{ 題: 'テスト通信、大きな障害で株価が下がる', 日: '2026-12-16', 要: '通信が半日止まった', url: 'https://news.example.jp/1', 所: 'news.example.jp' }], 時: 今 } }; }
        const 出 = { 答え: {}, 待ち: {}, 続き: n === 1, 探せる: true };
        d.見る.forEach(x => { if (n === 1 && x[2] === '3333') return; const k = x[0] + '|' + x[2]; 出.答え[k] = { 公: x[2] === '1111' ? [{ 時: x[0] + ' 15:00', 題: '業績予想の上方修正に関するお知らせ', や: 'もうけなどの見込みを上げた', url: 'https://www.release.tdnet.info/inbs/a.pdf' }] : [], 公時: 今 }; if (x[2] === '3333') 出.待ち[k] = 今 + 6e5; });
        return 出; };
      const t = await 宿(b, 幅, 高, '2026-12-22T18:00:00+09:00', async する => する === '様子' ? 様子(帳, null, '2026-12-22 18:00') : null, 知);
      await t.開く(); await t.p.waitForTimeout(500);
      見る(幅 + ' 門へ聞くのは 日・番号・率・会社の名だけ（買った株やお金は送らない）', t.一呼.n === 2 && t.門呼.length === 3 && JSON.stringify(Object.keys(t.門呼[0])) === '["見る","名"]' && t.門呼[0].見る.every(x => x.length === 4 && x[2] !== 'NI225') && !/持ち|5250|手元/.test(JSON.stringify(t.門呼[0])), t.門呼[0]);
      await t.押す('行:1111'); const 印 = 頭 => t.p.evaluate(([器, 頭]) => { const e = [...eval(器).querySelectorAll('[data-kmh^="' + 頭 + '"]')].pop(); if (!e) return ''; e.click(); return e.getAttribute('data-kmh'); }, ["document.querySelector('.品-古い器[data-古い塊=\"株の見張り\"]').shadowRoot", 頭]);
      const 丸 = await 印('印:1111:'); await t.p.waitForTimeout(100); let 理 = await t.字('理由:' + 丸.split(':')[2] + '|1111') || '';
      見る(幅 + ' 丸を押すと 公式の知らせ・やさしい言葉・決めつけない一言', /業績予想の上方修正/.test(理) && /もうけなどの見込みを上げた/.test(理) && /言い切れない/.test(理) && /日経平均/.test(理), 理);
      await t.写す('5_理由'); await 端(t, 幅 + ' 理由'); await t.押す('行:1111');
      await t.押す('行:3333'); const 丸2 = await 印('印:3333:'), 鍵 = 丸2.split(':')[2] + '|3333'; 理 = await t.字('理由:' + 鍵) || '';
      見る(幅 + ' 知らせが無い日: 無かったと言い、次に探す時刻が出る', /公式の知らせは、この日の前後には出ていなかった/.test(理) && /ニュースは 今日 18:10 ごろに自分で探す/.test(理), 理);
      await t.押す('探す:' + 鍵); 理 = await t.字('理由:' + 鍵) || ''; 見る(幅 + ' 探している間のしるし', /探している/.test(理), 理);
      for (let i = 0; i < 40; i++) { await t.p.waitForTimeout(250); 理 = await t.字('理由:' + 鍵) || ''; if (!/探している/.test(理)) break; } 見る(幅 + ' 探したニュースが その場で出る', /大きな障害で株価が下がる/.test(理) && /news\.example\.jp/.test(理) && !/今すぐ/.test(理), 理);
      見る(幅 + ' 昔の待ちの文が どこにも無い', !/パソコンの係/.test(await t.全())); await t.押す('理由の一覧:3333'); await t.写す('6_理由の一覧'); await 端(t, 幅 + ' 理由の一覧');
      await t.押す('行:3333'); 見る(幅 + ' 一覧に 何の会社かの短い言葉', /いろいろな材料を作る会社/.test(await t.字('行:4063') || ''), await t.字('行:4063'));
      await t.押す('行:4063'); 見る(幅 + ' カードに 何の会社かの文', (await t.字('何の会社:4063') || '').length > 40, await t.字('何の会社:4063')); await t.写す('7_何の会社'); await 端(t, 幅 + ' 何の会社');
      見る(幅 + ' まちがいなし（理由）', !t.誤.length, t.誤); await t.終();
      if (幅 === 360) { const u = await 宿(b, 幅, 高, '2026-12-22T18:00:00+09:00', async する => する === '様子' ? 様子(帳, null, '2026-12-22 18:00') : null, async () => null); await u.開く(); await u.押す('行:1111'); await u.押す(丸); await u.p.waitForTimeout(100); const 理 = await u.字('理由:' + 丸.split(':')[2] + '|1111') || ''; 見る('口が答えない時: わけと、次にいつ見るかを出す', /今は見に行けなかった/.test(理) && /次にこのページを開いた時/.test(理), 理); await u.終(); }
    }
    { // 1.7) AI のまとまり
      const t = await 宿(b, 幅, 高, '2026-12-23T08:40:00+09:00', async する => する === '様子' ? 様子(空の帳(), null, '2026-12-23 08:40') : null, async d => d.為替 ? { 率: 155.25, 日: '2026-12-22' } : { 答え: {}, 待ち: {}, 探せる: true });
      await t.開く(); await t.押す('AIへ'); await t.p.waitForTimeout(200);
      見る(幅 + ' AI: 11社とアンソロピック', (await t.数('行:')) === 11 && /会話するAI/.test(await t.字('行:ANT') || ''), await t.数('行:'));
      見る(幅 + ' AI: アメリカの時間（冬）', /いま閉まっている。次は日本の 今日 23:30 から、翌朝の 6:00 まで/.test(await t.字('アメリカの時間') || ''), await t.字('アメリカの時間')); 見る(幅 + ' AI: 円のめやすと日付', /100ドル ＝ だいたい 15,525円.*12\/22/.test(await t.字('円のめやす') || ''), await t.字('円のめやす'));
      await t.押す('行:ANT'); 見る(幅 + ' AI: 値段がまだの時は 準備中 と、チャートのリンク', /準備中/.test(await t.字('値段は準備中') || '') && (await t.p.evaluate(() => [...document.querySelector('.品-古い器[data-古い塊="株の見張り"]').shadowRoot.querySelectorAll('.kmh-リンク a')].some(a => a.href === 'https://www.google.com/finance/quote/ANT:NASDAQ')))); await t.写す('8_AI'); await 端(t, 幅 + ' AI');
      見る(幅 + ' AI: よその窓を埋めこまない', (await t.p.evaluate(() => document.querySelector('.品-古い器[data-古い塊="株の見張り"]').shadowRoot.querySelectorAll('iframe').length)) === 0);
      const 時々 = [['2026-12-24T23:40:00+09:00', /取引の時間中（日本の 12\/25 3:00 まで|取引の時間中（日本の 12\/25（金）? ?3:00 まで/], ['2026-12-25T12:00:00+09:00', /次は日本の 12\/28（?月?）? ?23:30 から/], ['2027-07-01T12:00:00+09:00', /今日 22:30 から、翌朝の 5:00 まで/], ['2027-03-15T12:00:00+09:00', /今日 22:30/], ['2027-11-08T12:00:00+09:00', /今日 23:30/]];
      if (幅 === 1280) for (const [今, 形] of 時々) { await t.p.clock.setSystemTime(new Date(今)); await t.押す('業種:🤖 AI'); const 字 = await t.字('アメリカの時間') || ''; 見る('AI: 時間 ' + 今.slice(0, 16), 形.test(字.replace(/（[日月火水木金土]）/g, '')), 字); }
      見る(幅 + ' まちがいなし（AI）', !t.誤.length, t.誤); await t.終();
    }
    { // 1.8) アメリカの値段と練習の売り買い（帳と計算は門の yado-beikabu.js を本物のまま動かす。値段と為替だけ にせ物）
      const 米 = await 米の門(), 値 = { 日々: { '2026-12-21': { ANT: { 値: 148.5, 率: null }, NVDA: { 値: 133, 率: null } }, '2026-12-22': { ANT: { 値: 137.85, 率: -7.17 }, NVDA: { 値: 134.93, 率: 1.45 } }, '2026-12-23': { NVDA: { 値: 136, 率: 0.79, 時: '00:10', 始: 135 }, ANT: { 値: 138, 率: 0.1, 時: '00:10', 始: 138 } } } }; let 今 = Date.parse('2026-12-24T00:12:00+09:00'), 来 = [];
      const t = await 宿(b, 幅, 高, '2026-12-24T00:12:00+09:00', async する => する === '様子' ? 様子(空の帳(), null, '2026-12-23 15:40') : null, async d => { if (d.米) { 来.push(d); return 米.口(d, 値, 今); } return d.為替 ? { 率: 155.25, 日: '2026-12-22' } : { 答え: {}, 待ち: {}, 探せる: true }; });
      await t.開く(); 見る(幅 + ' 米: AIを開くまでは 値段を聞かない（帳だけ）', 来.every(d => d.軽く) && 来.length <= 1, 来); await t.押す('AIへ'); await t.p.waitForTimeout(300);
      const 頭 = await t.字('AIの頭') || ''; 見る(幅 + ' 米: 行にドルと率', /\$136\.00/.test(await t.字('行:NVDA') || '') && /0\.8%/.test(await t.字('行:NVDA') || ''), await t.字('行:NVDA')); 見る(幅 + ' 米: 頭の字・使えるお金・1回だけ聞く', /20分ほど遅れる/.test(頭) && /200,000円/.test(頭) && 来.filter(d => !d.軽く).length === 1, [頭, 来.length]);
      await t.押す('行:MSFT'); 見る(幅 + ' 米: 値段が届いていない会社は 準備中・買うボタンなし', /準備中/.test(await t.字('値段は準備中') || '') && !(await t.数('米の買:MSFT')));
      await t.押す('行:NVDA'); 見る(幅 + ' 米: 途中の値は日本の時刻・円のめやす', /日本の 00:10 ごろの値段/.test(await t.字('AIの札:NVDA') || '') && /だいたい 21,114円/.test(await t.字('AIの札:NVDA') || ''), await t.字('AIの札:NVDA'));
      const 押せる = 印 => t.p.evaluate(印 => { const e = document.querySelector('.品-古い器[data-古い塊="株の見張り"]').shadowRoot.querySelector('[data-kmh="' + 印 + '"]'); return e ? !e.disabled : null; }, 印), 数字 = 印 => t.p.evaluate(印 => document.querySelector('.品-古い器[data-古い塊="株の見張り"]').shadowRoot.querySelector('input[data-kmh="' + 印 + '"]').value, 印);
      await t.押す('米の買:NVDA'); await t.p.waitForTimeout(200); await t.押す('米:株を増やす'); 見る(幅 + ' 米: 注文の画面に移る・2株・NISA・概算と いつ決まるか', (await 数字('米:株')) === '2' && /42,228円（\$272\.00）/.test(await t.字('米:概算') || '') && /すぐ決まる/.test(await t.字('米:いつ') || ''), [await t.字('米:概算'), await t.字('米:いつ')]);
      await t.押す('米:口座:特定'); 見る(幅 + ' 米: 特定は手数料が入る', /42,437円/.test(await t.字('米:概算') || ''), await t.字('米:概算')); await t.押す('米:口座:NISA'); await t.写す('9_米の注文'); await 端(t, 幅 + ' 米の注文');
      for (let i = 0; i < 9; i++) await t.押す('米:株を増やす'); 見る(幅 + ' 米: お金が足りない時は 押せない・いくら足りないか', (await 押せる('米:確認へ')) === false && /足りない/.test(await t.字('米:問題') || ''), await t.字('米:問題')); await t.写す('9_米の足りない'); for (let i = 0; i < 9; i++) await t.押す('米:株を減らす');
      const 前来 = 来.length; await t.押す('米:確認へ'); 見る(幅 + ' 米: 確認では まだ出さない', 来.length === 前来 && /すぐ決まるので、できない/.test(await t.字('米の確認の表') || ''), await t.字('米の確認の表')); await t.写す('9_米の確認'); await t.押す('米:発注'); await t.p.waitForTimeout(300); 見る(幅 + ' 米: 発注で買えた', /もう買えた/.test(await t.字('米の完了の文') || '') && 米.帳().持ち.length === 1 && 米.帳().手元 === 200000 - 42228, [await t.字('米の完了の文'), 米.帳()]);
      今 = Date.parse('2026-12-24T12:00:00+09:00'); 値.日々['2026-12-23'] = { NVDA: { 値: 140, 率: 3.76, 始: 135 }, ANT: { 値: 138, 率: 0.1 } }; await t.p.clock.setSystemTime(new Date(今)); 米.為替(156);
      await t.押す('米:買った株へ'); await t.p.waitForTimeout(300); 見る(幅 + ' 米: 買った株に 別のまとまりで出る・株の動きと円の動き', /別の練習のお金/.test(await t.字('米の頭') || '') && /＋1,452円|\+1,452円/.test(await t.字('米の損得') || '') && /株の動きで ▲ ＋1,242円、円の動きで ▲ ＋210円/.test(await t.字('米の内わけ') || ''), [await t.字('米の損得'), await t.字('米の内わけ')]);
      await t.押す('米持ち:NVDA'); await t.写す('9_米の持ち'); await 端(t, 幅 + ' 米の持ち'); await t.押す('米の売:' + 米.帳().持ち[0].id); await t.p.waitForTimeout(200); await t.押す('米:株を減らす'); 見る(幅 + ' 米: 閉まっている時は 次の始まり', /23:30 の始まりの値段/.test(await t.字('米:いつ') || ''), await t.字('米:いつ')); await t.押す('米:確認へ'); 見る(幅 + ' 米: 確認に 取り消せる期限', /23:25 までできる/.test(await t.字('米の確認の表') || ''), await t.字('米の確認の表')); await t.押す('米:発注'); await t.p.waitForTimeout(300);
      await t.押す('米:照会へ'); await t.p.waitForTimeout(200); 見る(幅 + ' 米: 注文照会に 注文中・期限・取消・買えた記録', (await t.数('米の注文中')) === 1 && /注文中/.test(await t.字('米の注文中') || '') && /23:25 まで/.test(await t.字('取り消しの期限') || '') && /買えた/.test(await t.字('済んだ注文') || '') && 来.every(d => d.米), [await t.字('米の注文中'), await t.字('済んだ注文')]); await t.写す('9_照会'); await 端(t, 幅 + ' 照会');
      await t.p.clock.setSystemTime(new Date('2026-12-24T23:27:00+09:00')); await t.押す('段:照会'); 見る(幅 + ' 米: 始まる5分前からは ボタンの代わりに わけ', !(await t.数('米の取消')) && /もう取り消せない/.test(await t.字('取り消せないわけ') || ''), await t.字('取り消せないわけ')); await t.p.clock.setSystemTime(new Date(今)); await t.押す('段:照会');
      await t.押す('米の取消'); await t.押す('米の取消'); await t.p.waitForTimeout(300); 見る(幅 + ' 米: 取り消せる・記録に残る', (await t.数('米の注文中')) === 0 && 米.帳().持ち[0].売り中 === 0 && /取消完了/.test(await t.字('済んだ注文') || ''), [米.帳(), await t.字('済んだ注文')]);
      await t.p.clock.setSystemTime(new Date('2026-12-25T07:00:00+09:00')); await t.押す('段:入力'); await t.押す('市場:米'); 見る(幅 + ' 米: 朝は受け付けない時間と言う', /10:55 ごろまで/.test(await t.字('米:問題') || '') && (await 押せる('米:確認へ')) === false, await t.字('米:問題'));
      見る(幅 + ' まちがいなし（米）', !t.誤.length, t.誤); await t.終();
    }
    { // 1.85) 日本の株の 予約状況と取り消し（12-23 けんじ）
      const o1 = 注文('N1', '1111', 'テスト材料', 2, 11000, '2026-12-24', '寄付'), o2 = Object.assign(注文('N2', '2222', 'テスト建設', 100, 90000, '2026-12-24', '寄付'), { 種類: '単元株', 口座: 'NISA' }), 米 = await 米の門(); let 帳 = 空の帳({ 注文: [o1, o2], 約定: [約('C1', '買', '3333', 'テスト電気', 3, 2000, '2026-12-22')] }), 今 = Date.parse('2026-12-23T20:00:00+09:00'), 門 = [];
      const t = await 宿(b, 幅, 高, '2026-12-23T20:00:00+09:00', async (する, 体) => { if (する === '取消') { 帳 = JSON.parse(JSON.stringify(帳)); 帳.注文 = 帳.注文.filter(o => o.番号 !== 体.番号); return { 帳 }; } return する === '様子' ? 様子(帳, null, '2026-12-23 20:00') : null; }, async d => { 門.push(d); return d.米 ? 米.口(d, null, 今) : d.日 ? 米.日(d, 今) : { 答え: {}, 待ち: {} }; });
      await t.開く(); await t.押す('タブ:注文'); await t.押す('段:照会'); await t.p.waitForTimeout(300);
      見る(幅 + ' 日本: 予約の一覧（状・いつ決まるか・期限）', (await t.数('注文:N')) === 2 && /注文中/.test(await t.字('注文:N1') || '') && /9:00 の始まりの値段/.test(await t.字('注文:N1') || '') && /12\/24.* 7:00 まで/.test(await t.字('注文:N1') || '') && /12\/24.* 9:00 まで/.test(await t.字('注文:N2') || ''), [await t.字('注文:N1'), await t.字('注文:N2')]); await t.写す('10_日本の照会'); await 端(t, 幅 + ' 日本の照会');
      await t.押す('取消'); await t.押す('取消'); await t.p.waitForTimeout(400); 見る(幅 + ' 日本: 取り消すと 一覧から外れて、取消完了が残る', (await t.数('注文:N')) === 1 && /取消完了/.test(await t.字('済んだ注文') || '') && 門.some(d => d.日 === '控える' && d.注文.番号 === 'N1'), [await t.字('済んだ注文'), 門]);
      今 = Date.parse('2026-12-24T07:10:00+09:00'); await t.p.clock.setSystemTime(new Date(今)); await t.押す('段:照会'); 見る(幅 + ' 日本: 朝の7時台は「取消中」になると言う', /8:00 に取り消される/.test(await t.字('取り消しの期限') || ''), await t.字('取り消しの期限')); await t.押す('取消'); await t.押す('取消'); await t.p.waitForTimeout(400); 見る(幅 + ' 日本: 取消中・まだ帳は変えない', /取消中/.test(await t.字('注文:N2') || '') && 帳.注文.length === 1 && !(await t.数('取消')), await t.字('注文:N2'));
      帳.注文.push(注文('N3', '1111', 'テスト材料', 2, 11000, '2026-12-24', '寄付')); await t.押す('タブ:設定'); await t.押す('取り直す'); await t.p.waitForTimeout(400); await t.押す('タブ:注文'); 見る(幅 + ' 日本: S株は 7:00 を過ぎたら わけだけ', /7:00 を過ぎた/.test(await t.字('取り消せないわけ') || ''), await t.字('取り消せないわけ'));
      見る(幅 + ' まちがいなし（取り消し）', !t.誤.length, t.誤); await t.終();
    }
    { // 1.86) 値動きの線の期間（12-23 けんじ「昨日分からしか出てない」）
      const 米 = await 米の門(), 値 = { 日々: { '2026-12-21': { ANT: { 値: 148.5, 率: null, 始: 150 } }, '2026-12-22': { ANT: { 値: 137.85, 率: -7.17, 始: 143.51 } } } };
      const t = await 宿(b, 幅, 高, '2026-12-23T20:00:00+09:00', async する => する === '様子' ? 様子(空の帳({ 持ち: [持('H1', '1111', 'テスト材料', 5250, 2, '2026-12-22')] }), null, '2026-12-23 20:00') : null, async d => d.米 ? 米.口(d, 値, Date.parse('2026-12-23T20:00:00+09:00')) : { 答え: {}, 待ち: {} });
      const 点数 = 印 => t.p.evaluate(印 => { const e = document.querySelector('.品-古い器[data-古い塊="株の見張り"]').shadowRoot.querySelector('[data-kmh="' + 印 + '"]'); return e ? +e.getAttribute('data-点の数') : null; }, 印);
      await t.開く(); await t.押す('タブ:口座'); await t.押す('持ち:1111'); 見る(幅 + ' 線: 日本は 1か月ぶん出る・保有の並び', (await 点数('持ちの線:1111')) >= 19 && /保有株数[\s\S]*取得単価[\s\S]*現在値[\s\S]*評価額[\s\S]*評価損益/.test(await t.字('持ちの札:1111')), [await 点数('持ちの線:1111')]); await t.写す('12_保有'); await 端(t, 幅 + ' 保有');
      await t.押す('期間:1週'); 見る(幅 + ' 線: 1週', (await 点数('持ちの線:1111')) >= 4 && (await 点数('持ちの線:1111')) <= 7, await 点数('持ちの線:1111')); await t.押す('期間:3か月'); 見る(幅 + ' 線: 3か月', (await 点数('持ちの線:1111')) > 50, await 点数('持ちの線:1111')); await t.押す('期間:1年'); 見る(幅 + ' 線: 1年は いつからの分かを言う', /2026\/10\/01 から/.test(await t.字('線のいつから:1111') || ''), await t.字('線のいつから:1111')); await t.押す('期間:1日'); 見る(幅 + ' 線: 1日は 3つの点と言う', (await 点数('線:1111')) === 3 && /3?.*点だけ/.test(await t.字('線のいつから:1111') || ''), [await 点数('線:1111'), await t.字('線のいつから:1111')]); await 端(t, 幅 + ' 1日');
      await t.押す('期間:1か月'); await t.押す('タブ:今日'); await t.p.waitForTimeout(200); await t.p.evaluate(() => [...document.querySelector('.品-古い器[data-古い塊="株の見張り"]').shadowRoot.querySelectorAll('button')].find(e => /🤖 AI/.test(e.textContent)).click()); await t.p.waitForTimeout(400); await t.押す('行:ANT'); await t.p.waitForTimeout(200); 見る(幅 + ' 線: アメリカは 12/21 から と言う・始まりの値段', /2026\/12\/21 から/.test(await t.字('線のいつから:ANT') || '') && (await 点数('線:ANT')) === 2 && /\$143\.51/.test(await t.字('AIの札:ANT') || ''), [await t.字('線のいつから:ANT'), await t.字('AIの札:ANT')]); await t.写す('12_アメリカの会社'); await 端(t, 幅 + ' アメリカの会社');
      const 箱 = await t.p.evaluate(() => { const e = document.querySelector('.品-古い器[data-古い塊="株の見張り"]').shadowRoot.querySelector('[data-kmh="線:ANT"]'); e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return { x: r.left + 4, y: r.top + 40 }; }); await t.p.mouse.move(箱.x, 箱.y); 見る(幅 + ' 線: なぞると その日の値段', /👉 12\/21.*\$148\.50/.test(await t.字('線の字:ANT') || ''), await t.字('線の字:ANT'));
      見る(幅 + ' まちがいなし（線）', !t.誤.length, t.誤); await t.終();
    }
    { // 1.865) 倉が枠切れで読めない朝（12-24 けんじ「外国株を買った分って反映されてないっぽい？」）
      const 米 = await 米の門(), 値 = { 日々: { '2026-12-22': { NVDA: { 値: 134.93, 率: -4.6, 始: 134.9 } } } }; let 今 = Date.parse('2026-12-23T12:00:00+09:00'), 切 = false;
      await 米.口({ 米: '注文', 取引: '買', コード: 'NVDA', 株: 2, 口座: 'NISA' }, 値, 今);
      const t = await 宿(b, 幅, 高, '2026-12-23T12:00:00+09:00', async する => する === '様子' ? 様子(空の帳(), null, '2026-12-23 12:00') : null, async d => 切 ? { 枠切れ: true } : d.米 ? 米.口(d, 値, 今) : { 答え: {}, 待ち: {}, 探せる: true });
      切 = true; await t.開く(); await t.押す('タブ:口座'); await t.p.waitForTimeout(300); const 一 = await t.全(); 見る(幅 + ' 枠切れ・写しなし: 「無い」と見せず、消えていないと言う', /今は読めない/.test(await t.字('米が読めない') || '') && /消えていない/.test(一) && /朝9時に戻る/.test(一) && !/Exceeded|Durable|502/.test(一), 一.slice(0, 500)); await t.写す('13_読めない'); await 端(t, 幅 + ' 読めない');
      切 = false; await t.押す('米をもう一度'); await t.p.waitForTimeout(400); 見る(幅 + ' 戻ったら: 注文中が出て、断りは消える', !(await t.数('米が読めない')) && /注文中 1件/.test(await t.全()), (await t.全()).slice(0, 400));
      今 = Date.parse('2026-12-24T07:59:00+09:00'); 値.日々['2026-12-23'] = { NVDA: { 値: 135.71, 率: 0.58, 始: 133.91, 時: '00:54' } }; await t.p.clock.setSystemTime(new Date(今)); 切 = true; await t.p.reload(); await t.p.waitForTimeout(1500); await t.開く(); await t.押す('タブ:口座'); await t.p.waitForTimeout(400);
      const 二 = await t.全(); 見る(幅 + ' 枠切れ・写しあり: 前に読めた分を いつの分かと一緒に', /に読めた分/.test(await t.字('米が読めない') || '') && /注文中 1件/.test(二) && !/Exceeded|502/.test(二), 二.slice(0, 500)); await t.写す('13_写し'); await t.押す('タブ:注文'); await t.押す('市場:米'); 見る(幅 + ' 枠切れの間は 注文を受けない（わけつき）', /記録が読めない/.test(await t.字('米:問題') || ''), await t.字('米:問題'));
      切 = false; 今 = Date.parse('2026-12-24T09:05:00+09:00'); 値.日々['2026-12-23'] = { NVDA: { 値: 140, 率: 3.7, 始: 133.91 } }; await t.p.clock.setSystemTime(new Date(今)); await t.押す('タブ:口座'); await t.p.waitForTimeout(500); if (await t.数('米をもう一度')) await t.押す('米をもう一度'); await t.p.waitForTimeout(400); 見る(幅 + ' 9時に戻ったら: 始まりの値段 $133.91 で買えている', /\$133\.91で買った/.test(await t.字('米持ち:NVDA') || '') && !(await t.数('米が読めない')), await t.字('米持ち:NVDA'));
      await t.写す('13_買えた'); await 端(t, 幅 + ' 買えた'); await t.押す('タブ:今日'); await t.p.waitForTimeout(200); 見る(幅 + ' 今日のタブにも 買ったアメリカの株の1行', /買ったアメリカの株/.test(await t.字('米の一行') || '') && /円/.test(await t.字('米の一行') || ''), await t.字('米の一行')); await t.押す('米の一行'); 見る(幅 + ' 押すと 買った株へ', !!(await t.字('米の頭')));
      t.一呼.n = 0; await t.p.reload(); await t.p.waitForTimeout(1500); await t.開く(); await t.押す('タブ:口座'); await t.p.waitForTimeout(300); await t.押す('タブ:注文'); await t.押す('タブ:今日'); await t.p.waitForTimeout(200); 見る(幅 + ' 門へ行くのは 開いてから3つのタブを見ても1回', t.一呼.n === 1, [t.一呼.n, t.門呼.slice(-4)]);
      見る(幅 + ' まちがいなし（枠切れ）', !t.誤.length, t.誤); await t.終();
    }
    if (幅 !== 1280) { // 1.87) −・数・＋ は どんなに狭くても1行（12-23 けんじの写真）
      await Promise.all((幅 === 360 ? [360, 300] : [412, 280]).map(async 狭 => {
        const 米 = await 米の門(), t = await 宿(b, 狭, 高, '2026-12-23T12:00:00+09:00', async する => する === '様子' ? 様子(空の帳(), null, '2026-12-23 12:00') : null, async d => d.米 ? 米.口(d, { 日々: { '2026-12-22': { ANT: { 値: 137.85, 率: -7.17 } } } }, Date.parse('2026-12-23T12:00:00+09:00')) : { 答え: {}, 待ち: {} });
        const 並び = () => t.p.evaluate(() => { const r = document.querySelector('.品-古い器[data-古い塊="株の見張り"]').shadowRoot, 出 = []; r.querySelectorAll('.kmh-刻み').forEach(e => { const 子 = [...e.children].map(x => x.getBoundingClientRect()), 中 = 子.map(q => (q.top + q.bottom) / 2), 札 = (e.closest('.kmh-札') || e.closest('details')).getBoundingClientRect(); if (Math.max(...中) - Math.min(...中) > 6 || 子[子.length - 1].right > 札.right + 1 || 子[0].left < 札.left - 1) 出.push(e.textContent); }); return { 数: r.querySelectorAll('.kmh-刻み').length, 悪: 出 }; });
        await t.開く(); await t.押す('タブ:設定'); let x = await 並び(); 見る('幅' + 狭 + ' 設定: −・数・＋ が1行（5つ）', x.数 === 5 && !x.悪.length, x); await t.写す('11_設定'); await 端(t, '幅' + 狭 + ' 設定'); await t.押す('タブ:注文'); await t.p.waitForTimeout(200); x = await 並び(); 見る('幅' + 狭 + ' 日本の注文: 1行', x.数 === 1 && !x.悪.length, x); await t.写す('11_日本の注文'); await 端(t, '幅' + 狭 + ' 日本の注文'); await t.押す('市場:米'); x = await 並び(); 見る('幅' + 狭 + ' アメリカの注文: 1行', x.数 === 1 && !x.悪.length, x); await 端(t, '幅' + 狭 + ' アメリカの注文');
        await t.押す('タブ:口座'); await t.p.evaluate(() => { document.querySelector('.品-古い器[data-古い塊="株の見張り"]').shadowRoot.querySelectorAll('details').forEach(d => { d.open = true; }); }); await t.p.waitForTimeout(100); x = await 並び(); 見る('幅' + 狭 + ' 練習のお金: 1行', x.数 === 1 && !x.悪.length, x); await 端(t, '幅' + 狭 + ' お金'); 見る('幅' + 狭 + ' まちがいなし', !t.誤.length, t.誤); await t.終();
      }));
    }
    if (幅 !== 1280) { // 1.9) 日本のAIの会社が 見張りの名簿に入った時: 円の値と、いつもの札（注文へ）が そのまま出る
      const 四 = [['9984', 'ソフトバンクグループ'], ['3778', 'さくらインターネット'], ['3993', 'PKSHA'], ['5574', 'ABEJA']], 様 = 様子(空の帳(), null, '2026-12-23 15:40'), 日 = Object.keys(様.日々).sort();
      四.forEach(x => 様.見張る.push({ コード: x[0], 名: x[1], 業: '通信・遊び・電気', 種: 'サイバー', 言葉: x[1] })); 日.forEach((d, i) => 四.forEach(x => { 様.日々[d][x[0]] = { 値: 1000 + i, 前: i ? 999 + i : null, 率: i ? 0.1 : null, 始: 1000, 時: 1440 }; }));
      const t = await 宿(b, 幅, 高, '2026-12-23T15:45:00+09:00', async する => する === '様子' ? 様 : null, async d => d.為替 ? { 率: 155.25, 日: '2026-12-22' } : { 答え: {}, 待ち: {}, 探せる: true });
      await t.開く(); await t.押す('AIへ'); await t.p.waitForTimeout(200); 見る(幅 + ' 日本のAI: 行に円と率・11社のまま', /1,0\d\d円/.test(await t.字('行:9984') || '') && (await t.数('行:')) === 11, await t.字('行:9984'));
      await t.押す('行:9984'); 見る(幅 + ' 日本のAI: いつもの札が開いて 注文へ がある', (await t.数('注文へ')) >= 1 && /AI/.test(await t.全()), await t.数('注文へ')); await 端(t, 幅 + ' 日本のAI'); 見る(幅 + ' まちがいなし（日本のAI）', !t.誤.length, t.誤); await t.終();
    }
    if (幅 === 412) { // 読めなかった時: 0円に見せず、もう一度 で直る
      let 直 = false; const t = await 宿(b, 幅, 高, '2026-12-23T10:15:00+09:00', async する => する === '様子' ? (直 ? 様子(空の帳(), null, '2026-12-23 10:15') : { わけ: '時間切れ' }) : null);
      await t.開く(); const 全 = await t.全(); 見る('読めない時は わけ と もう一度（0円と出さない）', /今は宿から読めなかった（返事に時間がかかりすぎた）/.test(全) && !/200,000円|\b0円/.test(全), 全.slice(0, 300));
      直 = true; await t.押す('もう一度'); await t.p.waitForTimeout(600); 見る('もう一度 で直る', !(await t.数('読めない')) && (await t.数('行:1111')) === 1); await t.終();
    }
    { // 2) 日がちがう2つを買って5日、1つは売った後
      const 後 = { '2026-12-23': { 1111: { 値: 5300 }, 2222: { 値: 12000 } }, '2026-12-24': { 1111: { 値: 5180 }, 2222: { 値: 11900 } }, '2026-12-25': { 1111: { 値: 5100 }, 2222: { 値: 12050 } }, '2026-12-28': { 1111: { 値: 5220 }, 2222: { 値: 12300 } }, '2026-12-29': { 1111: { 値: 5400 }, 2222: { 値: 12500 }, 3333: { 値: 700 } } };
      const 帳 = 空の帳({ 手元: 30000, 持ち: [持('a', '1111', 'テスト材料', 5250, 20, '2026-12-23'), 持('b', '2222', 'テスト建設', 12000, 4, '2026-12-25')], 済み: [{ コード: '3333', 名: 'テスト通信', 種: 'サイバー', 理由: '分からない', 口座: '特定', 株: 10, 買値: 800, 買った日: '2026-12-23', 売値: 700, 売った日: '2026-12-29', 損益: -1000 }], 待ち受け: [{ 額: 7000, 日: '2027-01-04', 名: 'テスト通信' }],
        約定: [約('A', '買', '1111', 'テスト材料', 20, 5250, '2026-12-23'), 約('C', '買', '3333', 'テスト通信', 10, 800, '2026-12-23'), 約('B', '買', '2222', 'テスト建設', 4, 12000, '2026-12-25'), 約('D', '売', '3333', 'テスト通信', 10, 700, '2026-12-29')] });
      const t = await 宿(b, 幅, 高, '2026-12-29T18:00:00+09:00', async する => する === '様子' ? 様子(帳, 後, '2026-12-29 18:00') : null);
      await t.開く(); await t.押す('タブ:口座');
      // 105,000+48,000=153,000 → 108,000+50,000=158,000 → +5,000（3.3%）
      見る(幅 + ' 5日目の合計', (await t.字('買った合計')) === '買った合計 153,000円 → 今 158,000円' && (await t.字('合計の損得')) === '▲ ＋5,000円（＋3.3%）', [await t.字('買った合計'), await t.字('合計の損得')]);
      見る(幅 + ' 終わりの値段', /12\/29（火）の終わりの値段/.test(await t.字('いつの値段') || ''), await t.字('いつの値段'));
      見る(幅 + ' 毎日の線が出る', (await t.数('合計の線')) === 1); 
      const 点 = await t.p.evaluate(() => document.querySelector('.品-古い器[data-古い塊="株の見張り"]').shadowRoot.querySelector('[data-kmh="合計の線"] .kmh-線').getAttribute('points').split(' ').length); 見る(幅 + ' 線の点 = 買った時＋5日', 点 === 6, 点);
      const 記 = await t.字('買った売った記録') || ''; 見る(幅 + ' 売った分も残る・損が出る', /🔴 売った\s*テスト通信/.test(記) && /▼ −1,000円（−12.5%） の損/.test(記) && (await t.数('記録:買')) === 3, 記);
      await t.押す('持ち:2222'); await t.p.evaluate(() => { document.querySelector('.品-古い器[data-古い塊="株の見張り"]').shadowRoot.querySelector('[data-kmh="段の箱:お金"]').open = true; }); await t.写す('3_5日目'); await 端(t, 幅 + ' 5日目');
      const 帯 = await t.字('口座の帯'); 見る(幅 + ' 現金と株の合計', 帯 === '現金 30,000円 ＋ 株 158,000円 ＝ 188,000円', 帯);
      for (const x of ['今日', '注文', '成績', '設定']) { await t.押す('タブ:' + x); await 端(t, 幅 + ' ' + x); await t.写す('4_' + x); }
      const 配 = await t.p.evaluate(() => { const e = [...document.querySelectorAll('body *')].find(e => /⚠ 配線/.test(e.textContent || '') && !e.children.length && e.getClientRects().length); return e ? e.textContent : ''; }); 見る(幅 + ' ⚠ 配線 なし', !配, 配);
      見る(幅 + ' まちがいなし（5日目）', !t.誤.length, t.誤); await t.終();
    }
  }));
  await b.close(); console.log(落ち ? '❌ 落ちた ' + 落ち : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})();
