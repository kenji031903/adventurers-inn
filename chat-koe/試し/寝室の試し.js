// 秘密の部屋の 音・動画の枠・ダンス・キス の試し（12-23 ケンジ「耳かきと添い寝の音がならない」「たまにキス」「ステージのダンス2本」）。門（/_himitsu）はまねもの。
// 使い方: NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/寝室の試し.js
const fs = require('fs'), path = require('path'), http = require('http'), { chromium } = require('playwright');
const 根 = path.resolve(__dirname, '..', '..'), 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.jpg': 'image/jpeg' };
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補))); };
// 20秒の無音でない音（wav）を作る: 昔の宿の音に頼らない
function 音(秒) { const n = 8000 * 秒, b = Buffer.alloc(44 + n * 2); b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(8000, 24); b.writeUInt32LE(16000, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40); for (let i = 0; i < n; i++) b.writeInt16LE(Math.round(Math.sin(i / 5) * 6000), 44 + i * 2); return b; }
const 動画 = fs.readFileSync(path.join(根, 'chat-koe/絵/動く服/セツナ_立つ.webm'));
// 同時に開くのは2つまで（回せる部屋を いくつも並べると、試しの機械が追いつかず 音や動画の時間が狂う）
let 空き = 2; const 列 = []; const 席を取る = () => 空き > 0 ? (空き--, Promise.resolve()) : new Promise(r => 列.push(r)), 席を返す = () => { const r = 列.shift(); if (r) r(); else 空き++; };
async function 宿(b, 始めの倉) {
  await 席を取る();
  const 倉 = 始めの倉 || {}, 上げ = {}, 呼 = [];
  const s = http.createServer((q, r) => {
    const u = new URL(q.url, 'http://x'), p = decodeURIComponent(u.pathname), j = x => { r.setHeader('content-type', 'application/json'); r.end(JSON.stringify(x)); };
    if (p.startsWith('/honkan') || /script\.google/.test(p)) 呼.push('昔:' + p);
    if (p === '/_himitsu') {
      const n = u.searchParams.get('名'); 呼.push(q.method + ' ' + (n || '一覧'));
      if (!n) return j({ 品: Object.keys(倉).map(k => [k, 倉[k].b.length, 倉[k].t]), 移す: 41, まだ: [] });
      if (q.method === 'POST' && u.searchParams.has('新しい名')) { const 新 = u.searchParams.get('新しい名'); q.resume(); if (!倉[n] || 倉[新]) { r.statusCode = 409; return j({ わけ: 'まだ無い' }); } 倉[新] = 倉[n]; delete 倉[n]; return j({ 替えた: true }); }
      if (q.method === 'POST') { const bs = []; q.on('data', d => bs.push(d)); q.on('end', () => { const a = 上げ[u.searchParams.get('代')] = 上げ[u.searchParams.get('代')] || []; a[+u.searchParams.get('番')] = Buffer.concat(bs); const 揃 = a.filter(Boolean).length === +u.searchParams.get('全'); if (揃) 倉[n] = { b: Buffer.concat(a), t: Date.now() }; j({ 受けた: true, 揃った: 揃 }); }); return; }
      const x = 倉[n] ? 倉[n].b : /\.mp3$/.test(n) ? 音(/^耳かき_/.test(n) ? 3 : 1) : /^my_secret_(bed|stage)/.test(n) ? fs.readFileSync(path.join(根, 'chat-koe/絵/広間/f17_sofa.webp')) : null;
      if (!x) { r.statusCode = 404; return j({}); } r.setHeader('content-type', /mp3/.test(n) ? 'audio/mpeg' : /webp/.test(n) ? 'image/webp' : 'video/webm'); r.setHeader('x-ookisa', String(x.length)); return r.end(x);
    }
    let f = path.join(根, p); if (/[\\/]$/.test(f)) f += 'index.html';
    if (p.startsWith('/_') || !f.startsWith(根) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); }
    let d = fs.readFileSync(f); r.setHeader('Content-Type', 型[path.extname(f)] || 'application/octet-stream');
    if (/秘密の部屋\.js$/.test(f)) d = d.toString().replace("'use strict';", "'use strict'; window.__秘 = function (x) { return eval(x); };").split('道具.鍵.見本か()').join('false');
    if (/土台\.js$/.test(f)) d = d.toString().replace(/if \(!倉を使う\(鍵の口\._読む\(\)\)\) return Promise\.reject\(new Error\('門がない'\)\);(\s+return 秘密の倉を呼ぶ)/, '$1');
    r.end(d);
  });
  await new Promise(r => s.listen(0, r));
  const c = await b.newContext({ viewport: { width: 412, height: 840 }, serviceWorkers: 'block' });
  await c.addInitScript(() => { window.__音 = []; const o = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function () { __音.push([Date.now(), Math.round(this.buffer.duration * 10) / 10]); return o.apply(this, arguments); }; });
  const p = await c.newPage(), 誤 = []; p.on('pageerror', e => 誤.push(String(e)));
  await p.goto('http://localhost:' + s.address().port + '/chat-koe/'); await p.waitForTimeout(1200);
  return { p, 誤, 呼, 倉, 秘: x => p.evaluate(x => __秘(x), x), 待: (x, ms) => p.waitForFunction(x => __秘(x), x, { timeout: ms || 15000 }).then(() => true, () => false), 終: async () => { await c.close(); s.close(); 席を返す(); } };
}
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  await Promise.all([
    ...['愛莉', 'セツナ'].map(async 主 => { // 音
      const t = await 宿(b); await t.秘(`開く('${主}')`); await t.p.waitForTimeout(600);
      await t.秘(`clearTimeout(愛.時計);ベッド()`); await t.p.waitForTimeout(700); await t.p.click('[data-秘-耳かき]');
      見る(主 + ' 耳かきの音が鳴る（マイクが開けなくても）', await t.p.waitForFunction(() => __音.length > 0, null, { timeout: 12000 }).then(() => true, () => false)); await t.p.waitForTimeout(6500);
      const 鳴 = (await t.p.evaluate(() => __音)).filter(x => x[1] === 3); const 間 = 鳴.slice(1).map((x, i) => (x[0] - 鳴[i][0]) / 1000);
      見る(主 + ' 途切れずに続く（3秒の音を0.4秒重ねて）', 間.length >= 2 && 間.every(x => x > 2.2 && x < 3), 間);
      const 量 = []; for (const [状, 開] of [['', false], ['聞く', true], ['考え中', true], ['聞く', true]]) { await t.秘(`手ぶら.状態='${状}';手ぶら.開いた=${開};手ぶら.話した=0;音の加減()`); 量.push(await t.秘(`[地.耳の目, 地.息の目].join()`)); }
      見る(主 + ' 話している間と返事の間は小さく、終わると戻る', 量.join(' ') === '1,0.9 0.45,0.6 0.2,0 0.45,0.6', 量);
      await t.秘(`手ぶら.状態='';手ぶら.開いた=false;添い寝へ('x')`); const n0 = (await t.p.evaluate(() => __音.length)); await t.p.waitForTimeout(5000);
      見る(主 + ' 添い寝で寝息が続く', (await t.p.evaluate(() => __音.length)) - n0 >= 2);
      if (主 === 'セツナ') 見る('セツナの部屋では愛莉の声を読まない', !t.呼.some(x => /寝息_声|ささやき/.test(x)), t.呼);
      if (主 === '愛莉') { const 前 = await t.p.evaluate(() => __音.length); await t.秘(`地.言う間=0;ささやく(true)`); await t.p.waitForTimeout(1500); const 鳴 = (await t.p.evaluate(() => __音)).slice(前).map(x => x[1]); 見る('愛莉のささやきは はじめから 今の声（2文をつないだ3秒より長い音）', await t.秘(`選び('ささ')`) === '型' && 鳴.some(x => x > 3), 鳴);
        見る('ささやき5つとも そろっている', (await t.秘(`Promise.all(愛莉のささやき.map(function (x) { return 型のささやき(x, true).then(function (b) { return b ? b.numberOfChannels : 0; }); }))`)).join() === '2,2,2,2,2'); }
      await t.p.click('[data-秘-音]'); 見る(主 + ' 🔊 で消せる', await t.秘(`地.元の目`) === 0); await t.p.click('[data-秘-音]');
      await t.p.click('[data-秘-止める]'); await t.p.waitForTimeout(700); const n1 = await t.p.evaluate(() => __音.length); await t.p.waitForTimeout(2500);
      見る(主 + ' 止めたら鳴らない', (await t.p.evaluate(() => __音.length)) === n1 && await t.秘(`地 === null`));
      見る(主 + ' 昔の宿の部屋（個室）には1度も聞かない', !t.呼.some(x => /^昔:.*個室/.test(x)), t.呼); 見る(主 + ' 音: まちがいなし', !t.誤.length, t.誤); await t.終();
    }),
    ...['愛莉', 'セツナ'].map(async 主 => { // ダンス・キス（動画がまだ無い時の代わり）
      const t = await 宿(b); await t.秘(`開く('${主}')`); await t.p.waitForTimeout(1200); await t.秘(`clearTimeout(愛.時計);ダンス()`);
      見る(主 + ' ステージに乗って踊る', await t.待(`!!(踊り && 踊り.乗った && 寝台 && 寝台.印 === 'stage' && 部屋.getAttribute('data-踊り'))`)); const a = await t.秘(`踊りの番`);
      await t.p.click('[data-秘-次のダンス]'); 見る(主 + ' 🔁 でもう1つのダンス', await t.秘(`踊りの番`) === 3 - a && await t.秘(`部屋.getAttribute('data-踊り')`) === String(3 - a));
      await t.p.click('[data-秘-止める]'); 見る(主 + ' やめると床に戻る', await t.秘(`!踊り && !寝台 && !部屋.hasAttribute('data-踊り')`));
      await t.秘(`clearTimeout(愛.時計);愛.x=.5;愛.y=.7;置き直す(0);キスしに来る()`); 見る(主 + ' 目の前まで来て ちゅっ', await t.待(`!!キス箱`)); 見る(主 + ' 顔の絵が出る', await t.待(`キス箱 && キス箱.querySelector('img') && キス箱.querySelector('img').naturalWidth > 0`, 3000));
      見る(主 + ' キスは自分で終わる', await t.待(`!キス箱`, 6000)); 見る(主 + ' ダンスとキス: まちがいなし', !t.誤.length, t.誤); await t.終();
    }),
    (async () => { // 📂 で入れる → 枠の動画で踊る・キスする（最後まで1回）
      const t = await 宿(b); await t.秘(`開く('セツナ')`); await t.p.waitForTimeout(800); await t.秘(`clearTimeout(愛.時計)`); await t.p.click('[data-秘-手元動画]'); await t.p.waitForTimeout(800);
      const [f] = await Promise.all([t.p.waitForEvent('filechooser'), t.p.click('[data-枠="まとめて"]')]);
      const 大 = Buffer.concat([動画, Buffer.alloc(2000000)]); // 2切れになる大きさ
      await f.setFiles(['ダンス_セツナ_1', 'ダンス_セツナ_2', 'キス_セツナ_立つ', 'キス_セツナ_添い寝', '添い寝_セツナ'].map(n => ({ name: n + '.webm', mimeType: 'video/webm', buffer: n === 'ダンス_セツナ_1' ? 大 : 動画 })));
      await t.p.waitForFunction(() => /5本/.test((document.querySelector('.部-選びの様子') || {}).textContent), null, { timeout: 15000 }).catch(() => { });
      見る('📂 5本が名前どおりの枠に入る', Object.keys(t.倉).sort().join() === ['キス_セツナ_添い寝.webm', 'キス_セツナ_立つ.webm', 'ダンス_セツナ_1.webm', 'ダンス_セツナ_2.webm', '添い寝_セツナ.webm'].sort().join() && t.倉['ダンス_セツナ_1.webm'].b.equals(大), Object.keys(t.倉));
      見る('📂 入った枠に ✅', await t.p.evaluate(() => document.querySelectorAll('[data-枠][data-有="1"]').length) === 5);
      await t.秘(`寝室の窓を閉じる();ダンス()`); 見る('ダンスは入れた動画で', await t.待(`!!(映箱 && 描き && 描き.出たか())`)); await t.p.click('[data-秘-止める]');
      await t.秘(`clearTimeout(愛.時計);window.__済=0;キス(false,function(){window.__済=Date.now()})`); 見る('キスの動画が出る', await t.待(`!!(キス箱 && キス箱.hasAttribute('data-出た'))`)); const t0 = Date.now();
      await t.p.waitForFunction(() => window.__済, null, { timeout: 20000 }).catch(() => { }); const 長 = (Date.now() - t0) / 1000; 見る('キスの動画は最後まで1回流れる（6秒の動画）', 長 > 5 && 長 < 8, 長);
      await t.秘(`添い寝を始める('添い寝')`); 見る('添い寝は画面いっぱいの動画の窓・部屋は丸ごと消える', await t.待(`!!(映窓 && 映窓.箱.hasAttribute('data-出た') && 映窓.描き.層.querySelector('video') && 部屋.style.display === 'none')`));
      見る('消えた部屋の動画は止まっている', await t.秘(`Array.prototype.every.call(愛莉.querySelectorAll('video'), function (v) { return v.paused; }) && (!写す || !写す())`));
      await t.秘(`window.__済=0;キス(true,function(){window.__済=Date.now()})`); 見る('添い寝のキスは同じ窓に重なり、下の動画は休む', await t.待(`!!(キス箱 && キス箱.hasAttribute('data-出た') && 映窓.描き.層.querySelector('video').paused)`)); await t.p.waitForFunction(() => window.__済, null, { timeout: 15000 }).catch(() => { });
      見る('キスが終わると添い寝に戻る', await t.待(`!キス箱 && !映窓.箱.hasAttribute('data-キス中') && !映窓.描き.層.querySelector('video').paused`, 4000));
      見る('📂: まちがいなし', !t.誤.length, t.誤); await t.終();
    })(),
    (async () => { // 節電（前の宿の個室の仕組み）: うとうと → だまったら寝る → おやすみ → 起きる・イヤホン
      const t = await 宿(b); await t.秘(`開く('愛莉')`); await t.p.waitForTimeout(800); await t.秘(`clearTimeout(愛.時計);添い寝を始める('添い寝')`);
      見る('愛莉（動画がまだ無い枠）は 今の服の動きを同じ窓で', await t.待(`!!(映窓 && 映窓.箱.hasAttribute('data-出た') && 部屋.style.display === 'none')`));
      await t.秘(`見回り()`); 見る('触ったばかりなら うとうと しない', await t.秘(`!添.うとうと`)); await t.秘(`添.触った=Date.now()-11*60000;見回り()`); 見る('10分さわらないと うとうと（動画が止まる）', await t.秘(`!!(添.うとうと && 映窓.描き.映() && 映窓.描き.映().paused)`));
      await t.秘(`耳の段('右耳','x')`); 見る('うとうとの間は 次の動画を読みにいかない', await t.秘(`!!添.後の映 && 映窓.箱.getAttribute('data-枠') === '添い寝'`)); await t.p.click('.秘-うとうと');
      見る('さわると明るくなり、待っていた方が出る', await t.待(`!添.うとうと && !添.後の映 && 映窓.箱.getAttribute('data-枠') === '耳かき'`, 3000));
      await t.秘(`添.触った=添.話した=Date.now()-21*60000;見回り()`); 見る('20分話さないと 寝息へ（マイクは閉じる・画面は暗い）', await t.秘(`添.段 === '寝息' && !手ぶら.開いた && !!添.うとうと`));
      await t.秘(`おやすみ画面()`); await t.p.waitForTimeout(400); 見る('おやすみ: 動画も帯も消え、部屋は出てこない', await t.秘(`!!添 && !映窓 && !バー && 部屋.style.display === 'none' && 地 === null`)); const n = await t.p.evaluate(() => __音.length); await t.p.waitForTimeout(3000); 見る('おやすみの間は新しい音が鳴らない', (await t.p.evaluate(() => __音.length)) === n);
      await t.p.click('.秘-おやすみ'); 見る('さわると起きて、部屋に戻る', await t.秘(`!添 && 部屋.style.display === '' && !document.querySelector('.秘-おやすみ') && !document.documentElement.hasAttribute('data-寝室')`));
      await t.秘(`clearTimeout(愛.時計);添い寝を始める('耳かき');出口の数=9;出口が変わった()`); 見る('イヤホンが外れたら 音を止めて終わる', await t.待(`!添 && 地 === null && 部屋.style.display === ''`, 3000));
      見る('節電: まちがいなし', !t.誤.length, t.誤); await t.終();
    })(),
    (async () => { // 01-02 添い寝の動画を何本も: 続けて流れる・かたよらない・黒くならない・外して戻せる
      const 本 = JSON.parse(fs.readFileSync(path.join(__dirname, '添い寝の見本.json'), 'utf8')).map(x => Buffer.from(x, 'base64')), 置 = b => ({ b, t: Date.now() });
      const t = await 宿(b, { '添い寝_愛莉.webm': 置(本[0]) }); await t.秘("開く('愛莉')"); await t.p.waitForTimeout(1200);
      await t.秘("動画の棚を開く()"); await t.p.waitForTimeout(900); await t.p.click('[data-枠="添い寝"]'); 見る('何本も: 1本ある枠を押すと 中の一覧', await t.p.locator('[data-本]').count() === 1);
      const [f] = await Promise.all([t.p.waitForEvent('filechooser'), t.p.click('[data-足す]')]);
      見る('何本も: 一度に何本も選べる', f.isMultiple()); await f.setFiles([1, 2].map(i => ({ name: 'どれでも' + i + '.webm', mimeType: 'video/webm', buffer: 本[i] })));
      await t.p.waitForFunction(() => document.querySelectorAll('[data-本]').length === 3, null, { timeout: 15000 }).catch(() => {});
      見る('何本も: 前の1本はそのまま・2本目と3本目が足される', Object.keys(t.倉).sort().join() === '添い寝_愛莉.webm,添い寝_愛莉_2.webm,添い寝_愛莉_3.webm' && t.倉['添い寝_愛莉.webm'].b.equals(本[0]), Object.keys(t.倉));
      await t.p.click('[data-本="添い寝_愛莉_2.webm"]'); 見る('何本も: 1本ずつ見られる', await t.p.waitForFunction(() => { const v = document.querySelector('.部-選びの映'); return v && v.videoWidth > 0 && v.muted; }, null, { timeout: 8000 }).then(() => true, () => false));
      await t.p.click('[data-外す]'); await t.p.waitForSelector('[data-戻す]'); 見る('何本も: 外すと一覧から消え、中身は残る', await t.p.locator('[data-本]').count() === 2 && !t.倉['添い寝_愛莉_2.webm'] && Object.keys(t.倉).some(n => /^外した_.*添い寝_愛莉_2\.webm$/.test(n) && t.倉[n].b.equals(本[1])), Object.keys(t.倉));
      await t.p.click('[data-戻す]'); await t.p.waitForFunction(() => document.querySelectorAll('[data-本]').length === 3); 見る('何本も: ↩ で戻る', !!t.倉['添い寝_愛莉_2.webm'] && Object.keys(t.倉).length === 3, Object.keys(t.倉));
      await t.p.keyboard.press("Escape"); await t.秘("clearTimeout(愛.時計);添い寝を始める('添い寝')"); await t.待("!!(映窓 && 映窓.描き && 映窓.描き.出たか())");
      const 記 = await t.秘(`new Promise(function (済) { var 出 = [], 穴 = 0, 最大 = 0, 前 = null, 始 = Date.now(), 針 = setInterval(function () {
        var w = 映窓; if (!w || !w.描き) { 穴++; return; } var v = w.描き.映(); if (w.描き !== 前) { 前 = w.描き; 出.push(v.src); }
        var 動 = [].filter.call(w.箱.querySelectorAll('video'), function (x) { return !x.paused; }).length; 最大 = Math.max(最大, w.箱.querySelectorAll('video').length);
        var 濃 = [].some.call(w.箱.querySelectorAll('.秘-映窓の層'), function (l) { var q = l.querySelector('video'); return q && q.readyState >= 2 && +getComputedStyle(l).opacity > .95; }); if (!濃) 穴++;
        if (出.length >= 8 || Date.now() - 始 > 60000) { clearInterval(針); 済({ 出: 出.map(function (x) { return 出.indexOf(x); }), 穴: 穴, 最大: 最大, 音: [].every.call(w.箱.querySelectorAll('video'), function (x) { return x.muted; }) }); } }, 40); })`);
      見る('何本も: 続けて8本流れる・同じ物が続かない', 記.出.length === 8 && 記.出.every((x, i) => !i || x !== 記.出[i - 1]), 記);
      見る('何本も: 一回りするまで かたよらない', [0, 3].every(i => new Set(記.出.slice(i, i + 3)).size === 3), 記); 見る('何本も: 替わり目で消えない', 記.穴 === 0, 記); 見る('何本も: 画面の動画は2本まで・音なし', 記.最大 <= 2 && 記.音, 記);
      await t.秘("映窓を消す()"); 見る('何本も: 閉じると残らない', await t.p.evaluate(() => !document.querySelector('.秘-映窓の層 video')));
      見る('何本も: まちがいなし', !t.誤.length, t.誤); await t.終();
      const u = await 宿(b, { '添い寝_愛莉.webm': 置(本[0]) }); await u.秘("開く('愛莉')"); await u.p.waitForTimeout(1200); await u.秘("clearTimeout(愛.時計);添い寝を始める('添い寝')"); await u.待("!!(映窓 && 映窓.描き && 映窓.描き.出たか())");
      await u.秘("window.__前 = 映窓.描き"); await u.p.waitForTimeout(7000); 見る('1本だけ: 今までどおり その1本がくり返す', await u.秘("映窓.描き === window.__前 && !映窓.描き.映().paused && 映窓.箱.querySelectorAll('video').length === 1")); await u.終();
    })()
  ]);
  await b.close(); process.exit(落ち ? 1 : 0);
})();
