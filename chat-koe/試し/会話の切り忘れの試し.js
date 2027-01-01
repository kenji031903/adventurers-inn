// 会話の切り忘れの試し（12-28 マイクが動いたままになった事の戻り止め）
//   使い方: NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/会話の切り忘れの試し.js [静|声]
//   見る物: 押さなければマイクは開かない（声の聞きくらべを何度押しても）・声が無いまましばらくで自分で切れて知らせが出る・話している間は切れない・見えない間は波の絵を描かない・聞きくらべの ▶ は会話モードを切ってから鳴る。にせの門だけ
require('./家なし.js');
const fs = require('fs'), os = require('os'), path = require('path'), 根 = process.env.ROOT || path.resolve(__dirname, '..', '..'), 組 = process.argv.slice(2).find(a => a !== '-') || '', { chromium } = require('playwright'), 待 = ms => new Promise(f => setTimeout(f, ms));
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補))); };
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
function 音(声) { const Hz = 16000, n = Hz * 6, b = Buffer.alloc(44 + n * 2), f = path.join(os.tmpdir(), '切り忘れ_' + (声 ? '声' : '静') + '.wav'); b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(Hz, 24); b.writeUInt32LE(Hz * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40); if (声) for (let i = 0; i < Hz * 3; i++) b.writeInt16LE(Math.round(9000 * Math.sin(i * 2 * Math.PI * 300 / Hz) * (.6 + .4 * Math.sin(i / 900))), 44 + i * 2); fs.writeFileSync(f, b); return f; }
async function 走る(声) {
  const N = (声 ? '声' : '静') + ': ', b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--use-file-for-fake-audio-capture=' + 音(声)] });
  const c = await b.newContext({ viewport: { width: 412, height: 915 }, hasTouch: true, serviceWorkers: 'block' });
  await c.addInitScript(() => { window.__開 = 0; const m = navigator.mediaDevices, g = m && m.getUserMedia.bind(m); if (g) m.getUserMedia = x => { window.__開++; return g(x); }; window.__描 = 0; const r = requestAnimationFrame; window.requestAnimationFrame = f => { window.__描++; return r(f); }; });
  await c.route(/.*/, async r => { const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname), する = u.searchParams.get('する') || '';
    if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } }); if (道 === '/_kotae') return r.fulfill({ json: { 値: {}, 答え: [], 帳: [], 行々: [], 今: 1 } });
    if (道 === '/_listen') return r.fulfill({ json: { 文: 'きょうはいい天気だったよ' } }); if (道 === '/_saki' && /話す|声/.test(する)) return r.fulfill({ json: { 文: [{ n: 1, 文: 'うん、聞いてるよ。', 声: '' }], 終わり: true } });
    if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } }); let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); let 体 = fs.readFileSync(f);
    if (/裏の掲示板\.js$/.test(f)) 体 = String(体).replace('}, function (道具) {', '}, function (道具) { window.__画 = 道具.画面;');
    if (/塊[\\/]声で話す\.js$/.test(f)) 体 = String(体).replace('}, function (道具) {', '}, function (道具) { window.__マ = 道具.マイク; window.__声 = 道具.声;').replace('|| [60, 300]', '|| [5, 9]'); // 待ちは 試しの中だけ短く
    return r.fulfill({ body: 体, contentType: 型[path.extname(f)] || 'application/octet-stream' }); });
  const p = await c.newPage(), 誤 = []; p.on('pageerror', e => 誤.push(String(e).slice(0, 200))); p.setDefaultTimeout(8000); await p.goto('https://yado.test/chat-koe/'); await p.waitForFunction(() => window.__画 && window.__マ && document.querySelector('.土台-灯'), null, { timeout: 40000 }); await 待(3000);
  const 様 = () => p.evaluate(() => ({ 持: __マ.持ち主(), 開: window.__開, 帯: document.querySelector('.ks-帯').hidden === false, 切: document.body.innerText.includes('会話モードを切ったよ'), 泡: document.querySelectorAll('.awa').length, 鳴: __声.鳴っているか() || !!(window.__棚 && __棚.声.鳴っているか()) }));
  const 入る = async () => { await p.evaluate(() => __画.話すを開く(true)); await 待(700); await p.evaluate(() => { const e = document.querySelector('.ch-部屋の行[data-部屋="愛莉"]'); if (e && e.getClientRects().length) e.click(); }); await 待(600); await p.locator('.nyu-会:visible').first().tap(); await 待(900); };
  const 聞きくらべ = async () => { await p.evaluate(() => __画.ページを見せる('作業場')); await 待(900); if (!(await p.locator('.tn-札[data-札^="声/"]').filter({ visible: true }).count())) { const 新 = p.locator('.d2 button', { hasText: '新しく' }).filter({ visible: true }); if (await 新.count()) { await 新.first().click(); await 待(500); } const 組 = p.locator('.sg-家 [data-まとまり="キャラ"]').filter({ visible: true }); if (await 組.count()) { await 組.first().click(); await 待(700); } await p.getByText('声の聞きくらべ').filter({ visible: true }).first().click(); await p.waitForSelector('.tn-札[data-札^="声/"]'); } }, 押 = n => p.evaluate(n => document.querySelectorAll('.tn-札[data-札^="声/"]')[n].click(), n);
  let v;
  if (!声) {
    await 聞きくらべ(); for (let k = 0; k < 8; k++) { await 押(4 + k); await 待(250); } v = await 様(); 見る(N + '聞きくらべを続けて押しても マイクは開かない・会話モードにならない', !v.開 && !v.持, v);
    await 入る(); v = await 様(); 見る(N + '● を押した時だけ入る', v.持 === '声で話す' && v.開 === 1, v); await p.evaluate(() => __画.話すを開く(false)); await 待(900); v = await 様(); 見る(N + 'チャットを閉じても続く・上に通話の帯', !!v.持 && v.帯, v);
    const d0 = await p.evaluate(() => window.__描); await 待(2000); const 描 = (await p.evaluate(() => window.__描)) - d0; 見る(N + '見えない間は 波の絵を描き続けない（2秒で ' + 描 + '回。前は約150回）', 描 < 90, 描);
    await 待(3500); v = await 様(); 見る(N + '声が無ければ 自分で切れて 知らせが出る', !v.持 && !v.帯 && v.切, v);
    await 入る(); await 聞きくらべ(); await 押(0); await 待(1500); v = await 様(); 見る(N + '会話モードのまま ▶ を押すと、切ってから鳴る', !v.持 && v.鳴, v);
  } else { await 入る(); await 待(8500); v = await 様(); 見る(N + '話している間は切れない', v.持 === '声で話す' && v.泡 > 1, v); }
  見る(N + 'まちがい・配線の⚠ なし', !誤.length && !(await p.evaluate(() => { const e = document.querySelector('.土台-警告'); return e && !e.hidden; })), 誤); await b.close();
}
(async () => { await Promise.all([組 !== '声' && 走る(false), 組 !== '静' && 走る(true)].filter(Boolean)); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0); })();
