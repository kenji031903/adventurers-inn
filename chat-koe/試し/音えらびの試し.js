// 戻り止め（12-24）: 秘密の部屋の 🎶 音をえらぶ・ふぅー・ささやき・セツナの声。使い方: NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/音えらびの試し.js [写す先]
// ・にせの門（音は honkan の本物の音、パソコンの声の代わりは 宿にある決まった声）。本物の宿・鍵には触らない
require('./家なし.js'); // 音の元栓: 家をまだ覚えていない宿（前のまま鳴る）で見る
const fs = require('fs'), path = require('path'), { chromium } = require('playwright'), 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] || '';
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.mp3': 'audio/mpeg' };
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補 === undefined ? '' : 補).slice(0, 700))); };
const 曲 = path.join(根, 'honkan/塊/個室/曲'), 声 = f => fs.readFileSync(path.join(根, 'chat-koe/声', f)).toString('base64');
async function 宿(b, 声ある) {
  const 頼 = [], 品 = [], 表 = {}, 誤 = [], c = await b.newContext({ viewport: { width: 390, height: 800 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
  await c.route(/.*/, async r => {
    const q = r.request(), u = new URL(q.url()), p = decodeURIComponent(u.pathname); if (u.hostname !== 'yado.test') return r.abort();
    if (p === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } }); if (p === '/_kotae') return r.fulfill({ json: { 行々: [], 今: Date.now(), 値: {}, 答え: [], 帳: [] } });
    if (p === '/_himitsu') { const n = u.searchParams.get('名'); if (!n) return r.fulfill({ json: { 品: [], 移す: 41, まだ: [] } }); 品.push(n); const f = path.join(曲, n); return fs.existsSync(f) ? r.fulfill({ body: fs.readFileSync(f), contentType: 'audio/mpeg', headers: { 'x-ookisa': String(fs.statSync(f).size) } }) : r.fulfill({ status: 404, json: {} }); }
    if (p === '/_saki') {
      const 道 = u.searchParams.get('塊') + '/' + u.searchParams.get('する'), d = JSON.parse(q.postData() || 'null') || {};
      if (/手紙を送る$/.test(道)) { 頼.push([d.宛先, d.本文]); if (声ある.今) 表[d.id] = d.宛先; return r.fulfill({ json: { id: d.id } }); }
      if (/声を受け取る$/.test(道)) return r.fulfill({ json: 表[d.id] ? { 文: [{ n: 1, who: 表[d.id], mp3: 声(表[d.id] === '愛莉' ? '愛莉/782eeed0c3_1.mp3' : 'セツナ/01081a029c_1.mp3') }], 済み: true, 合計: 1, 待った: true } : { 文: [], 失敗: '試し' } });
      return r.fulfill({ status: 502, json: { わけ: '試し' } });
    }
    if (p.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
    let f = path.join(根, p); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' });
    let d = fs.readFileSync(f); if (/塊[\\/]秘密の部屋\.js$/.test(f)) d = d.toString().replace("'use strict';", "'use strict'; window.__秘 = function (x) { return eval(x); };");
    if (/塊[\\/]覚えた声\.js$/.test(f)) d = d.toString().replace('setTimeout(回す, 1200)', 'setTimeout(回す, 1)').replace("var DB = null,", "window.__覚 = function (x) { return eval(x); }; var DB = null,");
    return r.fulfill({ body: d, contentType: 型[path.extname(f)] || 'application/octet-stream' });
  });
  await c.addInitScript(() => { window.__音 = []; const o = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function (t) { const b = this.buffer, 強 = n => { if (n >= b.numberOfChannels) return -1; const a = b.getChannelData(n); let s = 0; for (let i = 0; i < a.length; i += 7) s += a[i] * a[i]; return Math.sqrt(s / a.length * 7); }; __音.push({ 時: Date.now(), 長: Math.round(b.duration * 100) / 100, 左: 強(0), 右: 強(1) }); return o.apply(this, arguments); }; });
  const p = await c.newPage(); p.on('pageerror', e => 誤.push(String(e))); await p.goto('https://yado.test/chat-koe/'); await p.waitForFunction(() => window.__秘, null, { timeout: 20000 }); await p.waitForTimeout(800);
  const t = { p, c, 誤, 頼, 品, 秘: x => p.evaluate(x => __秘(x), x), 待: (x, ms) => p.waitForFunction(x => __秘(x), x, { timeout: ms || 15000 }).then(() => true, () => false), 音: () => p.evaluate(() => __音), 消す: () => p.evaluate(() => { __音.length = 0; }), 撮: n => 先 ? p.screenshot({ path: path.join(先, n + '.png') }) : null,
    鳴る: async (f, ms) => { for (let i = 0; i < (ms || 9000) / 100; i++) { const x = (await t.音()).find(f); if (x) return x; await p.waitForTimeout(100); } return null; }, 押す: async s => { await p.waitForTimeout(420); await p.click(s); } };
  return t;
}
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  await Promise.all([(async () => { // セツナの部屋
    const ある = { 今: true }, t = await 宿(b, ある); await t.秘(`開く('セツナ')`); await t.p.waitForTimeout(700); await t.秘(`clearTimeout(愛.時計);ベッド()`); await t.p.waitForTimeout(500); await t.撮('1_ベッド');
    await t.押す('[data-秘-音えらび]'); await t.撮('2_棚'); 見る('えらぶ棚は5つ', await t.p.locator('[data-音棚]').count() === 5);
    見る('はじめは 愛莉の声を読まない', !t.品.some(x => /寝息_声|ささやき|吐息|小声/.test(x)), t.品);
    // ささやき: パソコンの声が無くても、すぐ聞ける
    await t.押す('[data-音棚="ささ"]'); await t.撮('3_ささやき'); const 高 = {};
    for (const k of ['すこし', '小声', '息']) { await t.消す(); await t.押す(`[data-音品="${k}"]`); const x = await t.鳴る(x => x.長 > 3.5, 12000); 見る('ささやき ' + k + ' が鳴る（右の耳もと）', !!x && x.右 > x.左 * 8, x); 高[k] = x && x.長; }
    見る('✅ は選んだ所に1つ', await t.p.evaluate(() => [...document.querySelectorAll('[data-音品]')].filter(e => /✅/.test(e.textContent)).map(e => e.dataset.音品).join()) === '息');
    await t.押す('[data-音もどる]'); await t.押す('[data-音棚="寝息"]'); await t.撮('4_寝息'); 見る('寝息は8つ（前の宿の6つ＋息だけ＋セツナの声）', await t.p.locator('[data-音品]').count() === 8);
    await t.消す(); await t.押す('[data-音品="v4_ぬくもり"]'); 見る('前の宿の ぬくもり が鳴る', !!await t.鳴る(x => x.長 > 3) && t.品.includes('寝息_声_v4_ぬくもり_1.mp3'));
    await t.押す('[data-音もどる]'); await t.押す('[data-音棚="耳"]'); await t.消す(); await t.押す('[data-音品="奥"]'); 見る('耳かきの奥の音が鳴る', !!await t.鳴る(x => x.長 > 19) && t.品.includes('耳かき_奥.mp3'));
    await t.p.waitForTimeout(400); await t.p.mouse.click(8, 400); await t.p.waitForTimeout(500); 見る('閉じると ベッドの札に戻る・音は止まる', await t.秘(`!!寝室の窓 && !えらび && !聞く場`));
    // セリフの声: 1つずつ頼んで覚える
    await t.p.evaluate(() => { __覚('休み=0;回す()'); }); 見る('セツナの声を頼んでいる（文は セツナ 宛）', await (async () => { for (let i = 0; i < 100; i++) { if (t.頼.filter(x => x[0] === 'セツナ').length > 12) return true; await t.p.waitForTimeout(100); } return false; })(), t.頼.length);
    見る('頼む文に 💤 や 寝息の字は無い', !t.頼.some(x => /すー…|💤/.test(x[1])) && t.頼.some(x => x[1] === 'ふうー'));
    見る('ぜんぶ覚え終わる（同じ文は1回だけ）', await (async () => { for (let i = 0; i < 300; i++) { if (await t.秘(`+蔵.読む('声がまだ','1')`) > 1) return true; await t.p.waitForTimeout(100); } return false; })() && new Set(t.頼.filter(x => x[0] === 'セツナ').map(x => x[1])).size === t.頼.filter(x => x[0] === 'セツナ').length, t.頼.length); console.log('   頼んだ文', t.頼.filter(x => x[0] === 'セツナ').length);
    // ベッド: ささやきで言う・ふぅー・選んだ耳かき
    await t.消す(); await t.p.waitForTimeout(400); await t.p.click('[data-秘-耳かき]'); const w = await t.鳴る(x => x.右 > x.左 * 8 && x.長 < 6 && x.長 > 1.5); 見る('ベッドのセリフは ささやきで', !!w, await t.音()); 見る('選んだ 奥の音 だけ流れる', await t.待(`地.耳の目 > 0 && 耳の名() === '耳かき_奥.mp3'`) && !t.品.includes('耳かき_手前.mp3') || t.品.filter(x => x === '耳かき_手前.mp3').length <= 1);
    await t.p.waitForTimeout(3500); await t.撮('5_耳かき中'); await t.消す(); await t.秘(`手ぶら.開いた=false;手ぶら.話した=0;ふぅー(true)`); const f = await t.鳴る(x => x.長 > 1 && x.長 < 1.4); 見る('セツナの ふぅー（左の耳）', !!f && f.左 > f.右 * 8, await t.音());
    await t.押す('.秘-バー [data-秘-音えらび]'); await t.押す('[data-音棚="寝息"]'); await t.消す(); await t.押す('[data-音品="声"]'); 見る('ベッドの間も選べる・セツナの寝息（吸って吐く）', !!await t.鳴る(x => x.長 === 1.5) && !!await t.鳴る(x => x.長 === 2.1), await t.音()); await t.撮('6_ベッドの間');
    await t.p.waitForTimeout(400); await t.p.mouse.click(8, 300); 見る('閉じると耳かきが続く', !!await t.鳴る(x => x.長 > 19)); await t.秘(`添い寝へ('となりにおいで。今日はわたしが寝かしつけてあげる')`); await t.消す(); 見る('添い寝は選んだ寝息', !!await t.鳴る(x => x.長 === 2.1, 12000));
    await t.p.click('[data-秘-止める]'); await t.p.waitForTimeout(600); 見る('止める', await t.秘(`地===null && !えらび && !寝室の窓`));
    // 部屋: ふつうの声で
    await t.p.waitForTimeout(2500); await t.秘(`道具.声.止める()`); await t.消す(); await t.p.waitForTimeout(300); await t.秘(`話させる('ん…もっと撫でていいよ？')`); 見る('部屋ではふつうの声', !!await t.鳴る(x => x.左 > 0 && (x.右 < 0 || Math.abs(x.左 - x.右) < .001) && x.長 > .5, 5000), await t.音());
    await t.秘(`道具.声.止める();自分の声=0`); await t.p.waitForTimeout(300); await t.消す(); await t.秘(`話させる('ん…もっと撫でていいよ？', true)`); await t.p.waitForTimeout(900); 見る('自分から話す時は 字だけ', (await t.音()).length === 0);
    await t.秘(`閉じる()`); await t.秘(`開く('愛莉')`); 見る('愛莉の部屋は 別に覚える', await t.秘(`選び('寝息') + 選び('耳') + 選び('ささ')`) === 'v3まぜ前'); await t.秘(`閉じる()`);
    await t.p.reload(); await t.p.waitForFunction(() => window.__秘); await t.秘(`開く('セツナ')`); 見る('開き直しても覚えている', await t.秘(`選び('寝息') + 選び('耳') + 選び('ささ')`) === '声奥息'); 見る('開き直しても声は残っている', await t.p.evaluate(() => __覚(`音の試し = 取る('セツナ','今日も頑張ったね')`).then(x => !!x)).catch(() => false));
    見る('セツナ: まちがいなし', !t.誤.length, t.誤); await t.c.close();
  })(), (async () => { // 愛莉の部屋・パソコンが寝ている
    const t = await 宿(b, { 今: false }); await t.秘(`開く('愛莉')`); await t.p.waitForTimeout(700); await t.秘(`clearTimeout(愛.時計);添い寝を始める('耳かき')`); await t.消す();
    await t.秘(`手ぶら.開いた=false;手ぶら.話した=0;ささやく(false)`); 見る('愛莉のはじめは 前の宿のささやき', !!await t.鳴る(x => x.長 > 10 && x.長 < 12) && t.品.includes('ささやき.mp3'), await t.音()); await t.秘(`地.言う間=0;ふぅー(false)`); 見る('愛莉の短い ふぅー', !!await t.鳴る(x => x.長 > .9 && x.長 < 1.2) && t.品.includes('吐息_短.mp3'));
    await t.押す('.秘-バー [data-秘-音えらび]'); 見る('愛莉の部屋の棚は4つ', await t.p.locator('[data-音棚]').count() === 4); await t.押す('[data-音棚="ささ"]'); await t.消す(); await t.押す('[data-音品="息"]'); 見る('愛莉の新しいささやき', !!await t.鳴る(x => x.長 > 3.5 && x.長 < 6 && x.右 > x.左 * 8, 12000)); await t.撮('7_愛莉');
    await t.押す('[data-音もどる]'); await t.押す('[data-音棚="ふぅ"]'); await t.押す('[data-音品="声短"]'); 見る('まだ無い声は わけを言う', await t.p.waitForFunction(() => /パソコン/.test(document.querySelector('.部-選びの様子').textContent), null, { timeout: 5000 }).then(() => true, () => false)); await t.撮('8_まだ');
    await t.秘(`えらびを閉じる();閉じる()`); await t.秘(`開く('セツナ')`); await t.秘(`clearTimeout(愛.時計);添い寝を始める('耳かき')`); await t.p.waitForTimeout(500); await t.消す(); await t.秘(`手ぶら.開いた=false;手ぶら.話した=0;ささやく(false)`); 見る('パソコンが寝ていても、セツナは もう声のあるセリフをささやく', !!await t.鳴る(x => x.長 > 3.5 && x.長 < 6 && x.右 > x.左 * 8, 12000) && /がんばりすぎてない/.test(await t.秘(`吹.textContent`)), await t.音());
    await t.秘(`おやすみ画面()`); 見る('おやすみで札も閉じる', await t.秘(`!えらび && 地===null`)); 見る('愛莉: まちがいなし', !t.誤.length, t.誤); await t.c.close();
  })()]);
  await b.close(); console.log(落ち ? '落ち ' + 落ち : 'ぜんぶ通った'); process.exit(落ち ? 1 : 0);
})();
