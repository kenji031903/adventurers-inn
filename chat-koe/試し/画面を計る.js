// 画面を計る（12-28）: 宿の窓とチャットの部屋を ぜんぶ スマホの幅で開いて、画面の決め方（出しておくボタンは5つまで・大きさをそろえる・横に流して隠さない）から外れた所を さがす。出す道具が 出す前に走らせる
//   使い方: NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/画面を計る.js [写す先か -] [--控える]
//   ほかの試しと一緒に: node -r ./chat-koe/試し/画面を計る.js chat-koe/試し/<名>の試し.js … その試しが開いた 奥の画面を計る（出す … --試し <名> は いつも こうなる）
//   前からの外れは 画面の控え.json に数だけ書いてある（一覧で出すだけ）。初めての画面が外れたか、前からの画面が前より悪くなったら 終わりの番号 1。直して減ったら --控える で控えも減らす（奥の画面は HIKAE=1 を付けて その試しを -r で流す）
//   計る芯は 骨組みの本物の写し（honegumi-no-buhin/画面の見方.js）。にせの門だけ。本物の宿・鍵・AI には触らない
const fs = require('fs'), path = require('path'), 根 = path.resolve(__dirname, '..', '..'), 見方 = require('../../honegumi-no-buhin/画面の見方.js'), 控えの道 = path.join(__dirname, '画面の控え.json');
const 控え = fs.existsSync(控えの道) ? JSON.parse(fs.readFileSync(控えの道, 'utf8')) : {}, 結 = {}, 見た = {}, 控える = process.argv.includes('--控える') || process.env.HIKAE === '1', 式 = '(' + 見方.計る + ')(document)';
const 足す = (名, 計) => { const o = 結[名] = 結[名] || {}, n = 見方.数える(計); Object.keys(n).forEach(k => { o[k] = Math.max(o[k] || 0, n[k]); }); 計.forEach(x => { 見た[名 + x.だめ + ' ' + x.所] = x.ボタン.join('／').slice(0, 120); }); };
function まとめ() { // → だめの数。控えに無い名でも、前から置き場にある試しなら 一覧で出すだけ（新しい試し = 新しい画面 だけ止める）
  const 前からの試し = 名 => /^試し・/.test(名) && !控え[名] && require('child_process').spawnSync('git', ['cat-file', '-e', 'HEAD:chat-koe/試し/' + 名.slice(3) + 'の試し.js'], { cwd: 根 }).status === 0;
  const だめ = []; let 前から = 0; Object.keys(結).forEach(名 => { const 前 = 控え[名], 古 = 前からの試し(名); Object.keys(結[名]).forEach(k => { const n = 結[名][k], m = (前 || {})[k] || 0; if (n > m && !古) だめ.push(名 + ': ' + k + '（' + n + (m ? '。前は ' + m : '') + '） ' + 見た[名 + k]); else { 前から++; if (古) console.log('⚠ 画面の決め方（前からの画面。控えに無い）: ' + 名 + ' ' + k + '（' + n + '） ' + 見た[名 + k]); } }); });
  if (控える) { Object.keys(結).forEach(名 => { 控え[名] = 結[名]; }); const 並 = {}; Object.keys(控え).sort().forEach(k => { 並[k] = 控え[k]; }); fs.writeFileSync(控えの道, JSON.stringify(並, null, 1) + '\n'); console.log('・控えを書いた: ' + Object.keys(結).length + '画面'); return 0; }
  だめ.forEach(x => console.log('❌ 画面の決め方: ' + x)); console.log((だめ.length ? '❌' : '✅') + ' 画面の決め方: ' + Object.keys(結).length + '画面を計った・外れ ' + だめ.length + '（前からの外れ ' + 前から + '）'); return だめ.length;
}
if (require.main !== module) { // ほかの試しの中から: 頁に何か聞くたびに（多くて0.7秒に1回）いまの画面を計る
  let pw = null; try { pw = require('playwright'); } catch (e) { } if (pw) { const 元 = pw.chromium.launch.bind(pw.chromium), 名 = path.basename(process.argv[1], '.js').replace(/の試し$/, ''); let 番 = 0;
  pw.chromium.launch = async (...o) => { const b = await 元(...o), 作 = b.newContext.bind(b); b.newContext = async (...q) => { const c = await 作(...q), 頁 = c.newPage.bind(c); c.newPage = async () => { const p = await 頁(), 聞 = p.evaluate.bind(p); let 前 = 0;
    p.evaluate = async (...a) => { const v = await 聞(...a); if (Date.now() - 前 > 700 && (p.viewportSize() || {}).width < 700) { 前 = Date.now(); try { 足す('試し・' + 名, await 聞(式)); } catch (e) { } } return v; }; return p; }; return c; }; return b; };
  process.on('exit', 前番 => { if (番++ || !Object.keys(結).length) return; if (まとめ() && !前番) process.exitCode = 1; }); }
} else (async () => {
  const { chromium } = require('playwright'), 写 = process.argv[2] && !/^-/.test(process.argv[2]) ? process.argv[2] : '', 待 = ms => new Promise(f => setTimeout(f, ms)), 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml' };
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox'] });
  const 開く = async () => { const c = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, serviceWorkers: 'block', timezoneId: 'Asia/Tokyo' });
    await c.route(/.*/, async r => { const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname);
      if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } }); if (道 === '/_kotae') return r.fulfill({ json: { 値: {}, 答え: [], 帳: [], 行々: [], 今: 1 } }); if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
      let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); let 体 = fs.readFileSync(f); if (/裏の掲示板\.js$/.test(f)) 体 = String(体).replace('}, function (道具) {', '}, function (道具) { window.__画 = 道具.画面;');
      return r.fulfill({ body: 体, contentType: 型[path.extname(f)] || 'application/octet-stream' }); });
    const p = await c.newPage(); p.on('dialog', d => d.accept()); p.setDefaultTimeout(8000); await p.goto('https://yado.test/chat-koe/', { timeout: 60000 }); await p.waitForFunction(() => window.__画 && document.querySelector('.土台-灯'), null, { timeout: 40000 }); await 待(1800); return p; };
  const 計 = async (p, 名, 絵名) => { 足す(名, await p.evaluate(式)); if (写) await p.screenshot({ path: path.join(写, (絵名 || 名) + '.png') }); };
  const 窓を = async (p, 列) => { for (const n of 列) { await p.evaluate(n => { __画.話すを開く(false); for (let i = 0; i < 4; i++) document.querySelectorAll('.土台-ページ[data-窓]:not([hidden]) .wk-閉').forEach(e => e.click()); __画.ページを見せる(n) || __画.品を開く(n); }, n); await 待(650); await 計(p, '窓・' + n); } };
  const [甲, 乙, 丙] = await Promise.all([開く(), 開く(), 開く()]), 窓々 = await 甲.evaluate(() => [...document.querySelectorAll('.土台-窓置き .土台-ページ')].map(e => e.getAttribute('data-ページ')).concat('発信')), 分 = Math.ceil(窓々.length / 2);
  await 計(甲, '宿の中');
  await Promise.all([窓を(甲, 窓々.slice(0, 分)), 窓を(乙, 窓々.slice(分)), (async () => { const 一覧へ = async () => { await 丙.evaluate(() => { __画.話すを開く(true); const m = [...document.querySelectorAll('.ch-頭の戻る')].find(e => e.getClientRects().length); if (m) m.click(); }); await 待(400); };
    await 一覧へ(); await 計(丙, 'チャットの一覧'); let i = 0; for (const n of await 丙.evaluate(() => [...document.querySelectorAll('.ch-部屋の行[data-部屋]')].map(e => e.getAttribute('data-部屋')))) { await 一覧へ(); await 丙.evaluate(n => document.querySelector('.ch-部屋の行[data-部屋="' + n + '"]').click(), n); await 待(500); await 計(丙, 'チャットの部屋', '部屋' + (++i)); } })()]);
  await b.close(); if (Object.keys(結).length < 30) { console.log('❌ 計れた画面が少ない: ' + Object.keys(結).length); process.exit(2); } process.exit(まとめ() ? 1 : 0);
})().catch(e => { console.log('この計り方が動かない: ' + String(e && e.stack || e).slice(0, 600)); process.exit(2); });
