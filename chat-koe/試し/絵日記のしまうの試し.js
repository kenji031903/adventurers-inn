// 絵日記のしまうの試し（2026-12-23 セツナ・戻り止め。けんじ「すぐしまった後戻れるようにして、裏でこうしまう動きをする」「写真…全部写るようにしたい」）:
//   押したらすぐ戻る・裏で届く・続けて2回しまっても新しい文が残る・閉じても続きから・だめなら知らせて文を残す・ほかで書かれていたら別の写し・写真だけ増えた時は合わせる・抜けた写真を戻す
//   外へは何も出ない（にせの宿を手元に立てる。絵は作り物）。使い方: NODE_PATH=$(npm root -g) CHROMIUM=ブラウザの場所 node chat-koe/試し/絵日記のしまうの試し.js [幅] [組: 1 すぐ戻る・閉じる・だめ ／ 2 ぶつかり・その場 ／ 3 写真。なければ全部]
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const 根 = path.resolve(__dirname, '..', '..'), 幅 = +process.argv[2] || 360; let 失 = 0; const 見る = (名, ok, 補) => { if (!ok) 失++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : '  ← ' + (補 || ''))); };
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.webmanifest': 'application/json' };
const 点 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
const 鯖 = http.createServer((q, s) => { let f = path.join(根, decodeURIComponent(q.url.split('?')[0])); if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); if (!fs.existsSync(f) || 止め紙 && /紙めくり\.js$/.test(f)) { s.statusCode = 404; return s.end(); } s.setHeader('Content-Type', 型[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(s); });
// にせの宿（hibi の 書く・読む・写真を日記へ と同じ決まり: 更新がちがえば別の写しに残す）
let 札 = {}, 写し = [], 絵 = {}, 刻 = 1000, 記 = [], 遅 = 0, 転ぶ = 0, 返事なし = 0, 抜く = false, 止め紙 = false;
const 頭の = 日 => '---\ntags: [日記]\ntitle: ' + 日 + '\n---\n', 行 = 日 => ({ 題: 日, 写真: [...札[日].文.matchAll(/!\[\[([^\]]+)\]\]/g)].map(x => x[1]).slice(0, 30), 初め: 'x', 更新: 札[日].更新 });
const 書く = (日, 文, 前) => { const x = 札[日]; if (x && +前 !== x.更新) { if (x.文 === 文) return { 更新: x.更新, 同じ: true }; const 名 = 日 + '_ぶつかり_1.md'; 写し.push({ 名, 文 }); return { ぶつかった: true, 名, 更新: x.更新 }; } 札[日] = { 文, 更新: ++刻 }; return { 更新: 刻, 行: 行(日) }; };
const 写真を = (日, 名) => { const x = 札[日]; let 文 = x ? x.文 : 頭の(日); if (抜く) { 文 = 頭の(日); 抜く = false; } 札[日] = { 文: 文.replace(/\s*$/, '\n\n') + '![[' + 名 + ']]\n', 更新: ++刻 }; };
const 口 = http.createServer((q, r) => { const a = []; q.on('data', c => a.push(c)).on('end', () => {
  r.setHeader('Access-Control-Allow-Origin', '*'); let m = {}; try { m = JSON.parse(Buffer.concat(a)); } catch (e) { }
  const d = m.データ || {}, す = m.塊 === '絵日記' ? m.すること : ''; let o = {}; if (す) 記.push(す);
  if (す === 'しまう' && 転ぶ > 0) { 転ぶ--; r.statusCode = 500; return r.end('x'); }
  if (す === '目録') o = { 目録: { 日: Object.fromEntries(Object.keys(札).map(k => [k, 行(k)])) }, 升: {}, at: '2026-12-23 22:00' };
  else if (す === '1日') o = 札[d.日] ? { ...札[d.日], ぶつかり: [] } : { 無: true };
  else if (す === 'しまう') { o = 書く(d.日, d.文, d.前の更新); if (返事なし > 0) { 返事なし--; r.statusCode = 500; return r.end('x'); } }
  else if (す === '写真を日記へ') { const 名 = d.想い出の名 + '.webp'; 絵[名] = d.b64; 写真を(d.日, 名); o = { 済: true, 名, 日: d.日, 更新: 刻 }; }
  else if (す === '写真') o = 絵[d.名] ? { b64: d.長さ === 1 ? 'AA==' : 絵[d.名], mime: /mp4$/.test(d.名) ? 'video/mp4' : 'image/webp', 全体: Buffer.from(絵[d.名], 'base64').length, 次: -1 } : { 無: true, わけ: '見つからない' };
  else if (す === 'サムネ') o = { 絵: Object.fromEntries((d.名たち || []).map(n => [n, 絵[n] ? 'data:image/png;base64,' + 点 : ''])) };
  else if (す === 'ひな形') o = { ひな形: [{ 名: 'いつもの', 文: '---\ntitle: {{date}}\ntags: [日記]\n---\n' }] };
  setTimeout(() => r.end(JSON.stringify(o)), す === 'しまう' ? 遅 : 5); }); });
(async () => {
  await new Promise(k => 鯖.listen(0, k)); await new Promise(k => 口.listen(0, k)); const 宿 = 'http://localhost:' + 鯖.address().port + '/chat-koe/', u = 'http://localhost:' + 口.address().port + '/';
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox', '--no-zygote'] });
  const 頭 = /var 頭 = '([^']+)'/.exec(fs.readFileSync(path.join(根, 'chat-koe/土台.js'), 'utf8'))[1];
  const 新しい端末 = async () => { const c = await b.newContext({ viewport: { width: 幅, height: 760 } }); await c.addInitScript(([h, u]) => { localStorage.setItem(h + '鍵', JSON.stringify('k'.repeat(40))); localStorage.setItem(h + 'API', JSON.stringify(u)); }, [頭, u]); return c; };
  const 開 = async c => { const p = await c.newPage(); p.on('pageerror', e => 見る('画面のまちがいが無い', false, e.message)); await p.route(/^https:/, r => r.abort()); await p.goto(宿); await p.waitForTimeout(1500); await p.evaluate(() => { const n = document.querySelector('.nk'); if (n && n.getClientRects().length) return; const x = document.querySelector('.土台-札たち>[data-ページ名="絵日記"]') || [...document.querySelectorAll('.土台-メニューの品')].find(e => e.textContent.includes('絵日記')); x.click(); }); await p.waitForTimeout(900); return p; };
  const 日へ = async (p, 日) => { await p.evaluate(() => { for (let i = 0; i < 3; i++) { const e = [...document.querySelectorAll('.nk button')].find(e => e.offsetParent && /もどる/.test(e.textContent)); if (e) e.click(); } }); await p.waitForTimeout(150); await p.evaluate(d => document.querySelector('.nk-ミニ日 [data-日="' + d + '"]').click(), 日); await p.waitForTimeout(500); };
  const 字 = p => p.evaluate(() => { const v = s => { const e = document.querySelector('.nk ' + s); return e && e.offsetParent ? e.textContent : ''; }; return { 顔: document.querySelector('.nk').getAttribute('data-顔'), 本: v('.nk-本文'), 時: v('.nk-時'), 注: v('.nk-注'), 絵: document.querySelectorAll('.nk .nk-上の絵 .nk-絵').length, 欠: v('[data-nk="抜けた写真"]'), 知: (document.querySelector('.土台-知らせ') || {}).textContent || '', 問: v('.nk-問い') }; });
  const 直す = async (p, 足す) => { await p.locator('.nk [data-nk="全文を書く"]').click(); await p.waitForTimeout(400); const e = p.locator('.nk [data-nk="書く欄"]'); await e.fill((await e.inputValue()).replace(/\s*$/, '\n') + 足す + '\n'); };
  const しまう = async p => { const t = Date.now(); await p.locator('[data-nk="書くをしまう"]').click(); await p.waitForFunction(() => document.querySelector('.nk').getAttribute('data-顔') !== '書く', null, { timeout: 20000 }); return Date.now() - t; };
  const まで = async (f, ms) => { const t = Date.now(); while (Date.now() - t < ms) { if (await f()) return true; await new Promise(k => setTimeout(k, 100)); } return false; };
  const A = '2026-12-05', B = '2026-12-06', C = '2026-12-07', D = '2026-12-08'; let p, c, z, ms;
  const 戻す = () => { 札 = {}; for (const d of [A, B, C]) 札[d] = { 文: 頭の(d) + 'はじめの文\n', 更新: ++刻 }; 写し = []; 絵 = {}; 記 = []; 遅 = 転ぶ = 返事なし = 0; 抜く = false; };
  const 日付 = new Date(); if (日付.getFullYear() !== 2026 || 日付.getMonth() !== 11) console.log('（時計を 2026-12-23 にして試す）');
  const 端末 = async () => { const c = await 新しい端末(); await c.clock.install({ time: new Date('2026-12-23T13:00:00Z') }); return c; };

  const 組 = process.argv[3] || '1234';
  if (組.includes('1')) {
  戻す(); 遅 = 4000; c = await 端末(); p = await 開(c); await 日へ(p, A); await 直す(p, '二つめの文'); ms = await しまう(p); z = await 字(p);
  見る('押したらすぐ戻る（宿の返事は4秒）: ' + ms + 'ms', ms < 700, ms); 見る('戻った画面は新しい文', /二つめの文/.test(z.本) && z.顔 === '日', JSON.stringify(z)); 見る('裏でしまっている印', /裏でしまっている/.test(z.時), z.時);
  if (process.env.写し) await p.screenshot({ path: process.env.写し + '1.png' });
  await 日へ(p, B); await 日へ(p, A); z = await 字(p); 見る('しまっている間に開き直しても新しい文', /二つめの文/.test(z.本), z.本);
  await 直す(p, '三つめの文'); ms = await しまう(p); 見る('続けて2回目もすぐ戻る: ' + ms + 'ms', ms < 700); 
  見る('2回目の文まで宿に届く', await まで(() => /二つめの文\n三つめの文/.test(札[A].文), 20000), 札[A].文); 見る('別の写しはできない・文は二重にならない', !写し.length && 札[A].文.match(/二つめ/g).length === 1, JSON.stringify(写し));
  見る('しまい終わると「棚に入ったよ」', await まで(async () => /棚に入ったよ/.test((await 字(p)).時), 9000), (await 字(p)).時); z = await 字(p); 見る('うまくいった時は知らせを出さない', !/日記/.test(z.知), z.知);
  await 直す(p, '四つめの文'); 遅 = 0; await しまう(p); 見る('届いた後にまた書いてもぶつからない', await まで(() => /四つめ/.test(札[A].文), 8000) && !写し.length, JSON.stringify(写し));

  // しまい終わる前に閉じる
  転ぶ = 99; await 日へ(p, B); await 直す(p, '閉じる前の文'); await しまう(p); await p.waitForTimeout(300); await p.close(); 転ぶ = 0; 見る('閉じた時はまだ届いていない', !/閉じる前/.test(札[B].文));
  p = await 開(c); await 日へ(p, B); z = await 字(p); 見る('開き直すと新しい文が見える', /閉じる前の文/.test(z.本), z.本); 見る('開き直すと残りが届く', await まで(() => /閉じる前の文/.test(札[B].文), 12000), 札[B].文);

  // だめな時
  転ぶ = 99; await 日へ(p, C); await 直す(p, '届かない文'); await しまう(p); 見る('続けてだめな時は知らせる', await まで(async () => /まだ棚に入っていない/.test((await 字(p)).知), 45000), (await 字(p)).知);
  z = await 字(p); 見る('その日の画面にも「まだ棚に入っていないよ」・文は残る', /まだ棚に入っていない/.test(z.時) && /届かない文/.test(z.本), JSON.stringify(z)); if (process.env.写し) await p.screenshot({ path: process.env.写し + '2.png' });
  転ぶ = 0; await p.close(); p = await 開(c); 見る('つながったら届く', await まで(() => /届かない文/.test(札[C].文), 12000), 札[C].文); await p.close(); await c.close();

  }
  if (組.includes('2')) {
  // 宿には届いたのに返事が来なかった時
  戻す(); 返事なし = 1; c = await 端末(); p = await 開(c); await 日へ(p, A); await 直す(p, '返事なしの文'); await しまう(p); await まで(async () => /棚に入ったよ/.test((await 字(p)).時), 15000);
  見る('返事が来なくても 二重にも別の写しにもならない', 札[A].文.match(/返事なしの文/g).length === 1 && !写し.length, JSON.stringify(写し)); z = await 字(p); 見る('そのあと「棚に入ったよ」', /棚に入ったよ/.test(z.時), z.時);

  // ほかで書かれていた
  await 日へ(p, B); await 直す(p, '宿で書いた文'); 札[B] = { 文: 頭の(B) + 'ほかで書いた文\n', 更新: ++刻 }; await しまう(p); await まで(() => 写し.length, 12000); await p.waitForTimeout(600); z = await 字(p);
  見る('ほかで書かれていたら上書きせず、別の写しに残す', /ほかで書いた文/.test(札[B].文) && !/宿で書いた文/.test(札[B].文) && 写し.length === 1 && /宿で書いた文/.test(写し[0].文), JSON.stringify(写し)); 見る('両方残したことを知らせる', /両方とも残した/.test(z.問), JSON.stringify(z));
  await p.evaluate(() => { const e = document.querySelector('.nk-問いの帯 button'); e && e.click(); });
  // 書いている間に写真だけ増えた
  await 日へ(p, C); await 直す(p, '写真と一緒の文'); 写真を(C, C + '_101010.webp'); 絵[C + '_101010.webp'] = 点; await しまう(p); 見る('写真だけ増えていたら 両方が残る（別の写しにしない）', await まで(() => /写真と一緒の文/.test(札[C].文) && /101010/.test(札[C].文), 9000) && 写し.length === 1, 札[C].文);
  await p.waitForTimeout(500); z = await 字(p); 見る('増えた写真も画面に出る', z.絵 === 1, z.絵);
  // その場で直す
  await p.locator('.nk .nk-文 > p').first().click(); await p.waitForTimeout(200); await p.locator('.nk-直す textarea').fill('その場で直した文'); ms = Date.now(); await p.locator('[data-nk="直しをしまう"]').click(); await p.waitForFunction(() => !document.querySelector('.nk-直す'), null, { timeout: 5000 }); ms = Date.now() - ms; z = await 字(p);
  見る('その場で直す もすぐ終わる: ' + ms + 'ms', ms < 700 && /その場で直した文/.test(z.本), z.本); 見る('その場の直しも届く', await まで(() => /その場で直した文/.test(札[C].文), 8000), 札[C].文);
  // 日記の無い日
  await 日へ(p, D); await p.waitForTimeout(500); const e = p.locator('.nk [data-nk="書く欄"]'); await e.fill((await e.inputValue()) + 'はじめての日\n'); await しまう(p); z = await 字(p); 見る('日記の無い日も すぐ その日の画面へ', z.顔 === '日' && /はじめての日/.test(z.本), JSON.stringify(z)); 見る('新しい日が届く', await まで(() => 札[D] && /はじめての日/.test(札[D].文), 8000));

  await c.close();
  }
  if (組.includes('3')) { 戻す(); c = await 端末(); p = await 開(c);
  // 写真: 15枚置いて、宿の側で途中の文が消える（12-23 に起きたこと）
  const 元 = await p.evaluate(() => { const v = document.createElement('canvas'); v.width = 60; v.height = 40; v.getContext('2d').fillRect(0, 0, 30, 40); return v.toDataURL('image/png').split(',')[1]; });
  const 仮 = fs.mkdtempSync(path.join(require('os').tmpdir(), 'nikki-')), 選 = Array.from({ length: 15 }, (_, i) => { const f = path.join(仮, String(i).padStart(2, '0') + '.png'), t = Date.parse('2026-12-09T10:00:00+09:00') / 1000 + i * 61; fs.writeFileSync(f, Buffer.from(元, 'base64')); fs.utimesSync(f, t, t); return f; });
  await 日へ(p, A); 記 = []; const 待 = p.waitForEvent('filechooser'); await p.locator('[data-nk="日の写真"]').click(); const fc = await 待; const いつ = setInterval(() => { if (Object.keys(絵).length === 9) { 抜く = true; clearInterval(いつ); } }, 1); await fc.setFiles(選);
  await まで(() => Object.keys(絵).length >= 15, 40000); const 日E = Object.keys(絵)[0].slice(0, 10);
  const 数 = d => new Set([...札[d].文.matchAll(/!\[\[([^\]]+)/g)].map(x => x[1])).size;
  見る('途中で抜けても、置き終わりに15枚そろう', await まで(() => 数(日E) === 15, 20000), 数(日E)); await p.waitForTimeout(1500);
  // 前に抜けた分（ケンジの20日と同じ形）: 文に5枚だけ
  const 名々 = Object.keys(絵).filter(n => n.startsWith(日E)).sort(); 札[日E] = { 文: 頭の(日E) + 名々.slice(0, 5).map(n => '![[' + n + ']]').join('\n\n') + '\n\n書いてあった文\n', 更新: ++刻 };
  await p.close(); p = await 開(c); await p.evaluate(() => 0); await 日へ(p, 日E); await p.waitForTimeout(2500); z = await 字(p); 見る('5枚だけの日: あと10枚あると出る', z.絵 === 5 && /あと10枚/.test(z.欠), JSON.stringify(z)); if (process.env.写し) await p.screenshot({ path: process.env.写し + '3.png' });
  await p.locator('[data-nk="写真を戻す"]').click(); await p.waitForTimeout(300); z = await 字(p); 見る('押すと15枚 全部写る・文も残る', z.絵 === 15 && /書いてあった文/.test(z.本) && !z.欠, JSON.stringify(z)); 見る('宿の文にも15枚', await まで(() => 数(日E) === 15 && /書いてあった文/.test(札[日E].文), 9000), 札[日E].文);
  if (process.env.写し) await p.screenshot({ path: process.env.写し + '4.png' });
  const 枚 = 記.filter(x => x === '写真を日記へ').length; 見る('写真は置き直していない（15回だけ）', 枚 === 15, 枚); 見る('別の写しは増えていない', !写し.length, 写し.length);
  }
  if (組.includes('4')) { 戻す(); c = await 端末(); p = await 開(c);
  // 紙めくり（版17）: 写真1つに紙1枚・字は写真ごと・今までの字は1枚目。文の中身（印）も見る
  const 絵を = (w, h, 色) => p.evaluate(([w, h, 色]) => { const v = document.createElement('canvas'); v.width = w; v.height = h; const g = v.getContext('2d'); g.fillStyle = 色; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.fillRect(w / 4, h / 4, w / 2, h / 2); return v.toDataURL('image/png').split(',')[1]; }, [w, h, 色]);
  const N = [A + '_100000.png', A + '_110000.png', A + '_120000.png', A + '_130000.mp4']; 絵[N[0]] = await 絵を(400, 300, '#4a86b8'); 絵[N[1]] = await 絵を(300, 420, '#b8644a'); 絵[N[2]] = await 絵を(400, 300, '#5a9a5a');
  const 動 = path.join(require('os').tmpdir(), 'nikki-tameshi.mp4'), ff = require('child_process').spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'lavfi', '-i', 'testsrc=size=160x120:rate=10:duration=2', '-c:v', 'libvpx-vp9', '-movflags', '+faststart', 動]); 絵[N[3]] = ff.status === 0 ? fs.readFileSync(動).toString('base64') : 点;
  const 元の = 頭の(A) + '朝の散歩\n\n![[' + N[0] + ']]\n\n![[' + N[1] + ']]\n昔の字\n\n![[' + N[2] + ']]\n\n![[' + N[3] + ']]\n\n## 夜\n- 風呂\n'; 札[A] = { 文: 元の, 更新: ++刻 };
  await p.close(); p = await 開(c); await 日へ(p, A); await p.waitForTimeout(1500);
  const 今 = () => p.evaluate(() => { const m = document.querySelector('.nk .mai[data-me="ima"]'), t = s => [...m.querySelectorAll(s)].map(e => e.innerText).join('|'); return m && { 字: t('.nk-文'), 数: document.querySelector('.nk-枚の数').textContent, 印: /%%/.test(m.innerText) }; });
  const 写す = async n => { if (process.env.写し) await p.screenshot({ path: process.env.写し + n + '.png' }); }, 次へ = async () => { await p.locator('.nk [aria-label="次の写真へ"]').click(); await p.waitForTimeout(900); };
  z = await 今(); 見る('1枚目に 今までの字が全部・4枚', z && z.数 === '1 / 4' && /朝の散歩/.test(z.字) && /昔の字/.test(z.字) && /風呂/.test(z.字), JSON.stringify(z)); 見る('開いただけでは 日記の文は変わらない', 札[A].文 === 元の); await 写す('めくり1');
  見る('横にはみ出さない', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  // 指で左へ払う
  const cdp = await c.newCDPSession(p), 払う = async 向 => { const 紙 = await p.locator('.nk-上の絵').boundingBox(), 左 = 紙.x + 40, 右 = 紙.x + 紙.width - 40, から = 向 > 0 ? 右 : 左, まで先 = 向 > 0 ? 左 : 右, y = 紙.y + 紙.height * 0.75; await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: から, y }] }); for (let i = 1; i <= 8; i++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: から + (まで先 - から) * i / 8, y }] }); if (i === 5) await 写す('めくり途中'); await p.waitForTimeout(16); } await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await p.waitForTimeout(1000); };
  await 払う(1); z = await 今(); 見る('払うと2枚目・字はまだ無い', z.数 === '2 / 4' && !z.字, JSON.stringify(z));
  await p.locator('.nk .mai[data-me="ima"] [data-nk="ここに書く"]').click(); await p.locator('.nk-直す textarea').fill('二枚目の字\n二行目'); await 写す('めくり直し'); await p.locator('[data-nk="直しをしまう"]').click(); await p.waitForTimeout(500);
  z = await 今(); 見る('しまっても2枚目のまま・その字だけ出る', z.数 === '2 / 4' && z.字.trim() === '二枚目の字\n二行目' && !z.印, JSON.stringify(z)); await 写す('めくり2');
  const 印つき = '%%文:' + N[1] + '%%\n二枚目の字\n二行目\n%%文おわり%%'; 見る('宿の文: 写真のすぐ下に印つきで入り、ほかの字は同じ', await まで(() => 札[A].文.includes('![[' + N[1] + ']]\n' + 印つき), 8000) && 札[A].文.replace(/%%文:[^]*?%%文おわり%%\n\n?/, '') === 元の, 札[A].文);
  await p.locator('.nk [data-nk="書く"]').click(); const 欄の = await p.locator('.nk-直す textarea').inputValue(); 見る('上の「書く」= 今見ている写真の字が まるごと その場で開く・「ここに書く」は出ない', 欄の === '二枚目の字\n二行目' && !(await p.locator('.nk .mai[data-me="ima"] [data-nk="ここに書く"]').isVisible()), 欄の);
  await p.locator('.nk-直す textarea').fill(欄の + '\n' + '長い字\n'.repeat(14) + '書き足し'); await p.setViewportSize({ width: 幅, height: 430 }); await p.waitForTimeout(500); const 位 = await p.evaluate(() => { const q = s => document.querySelector(s).getBoundingClientRect(), m = q('.nk .mai[data-me="ima"] .maki'), 絵 = q('.nk .mai[data-me="ima"] .nk-絵'), し = q('[data-nk="直しをしまう"]'), 枠 = q('.nk-枠'); return { 絵上: 絵.top - m.top, 絵高: 絵.height, し下: m.bottom - し.bottom, 下の空き: q('.nk').bottom - 枠.bottom, 帯: document.querySelectorAll('.nk-下').length }; });
  見る('キーボードが出た高さ: 写真は上に見えたまま・しまうも見える・枠の下に帯も余白も無い', 位.絵上 > -2 && 位.絵上 < 20 && 位.絵高 >= 80 && 位.し下 >= 0 && 位.し下 < 20 && 位.下の空き < 8 && !位.帯, JSON.stringify(位)); await 写す('めくり低い'); await p.setViewportSize({ width: 幅, height: 760 }); await p.waitForTimeout(400);
  await p.locator('.nk-直す textarea').fill('二枚目の字\n二行目\n\n書き足し'); await p.locator('[data-nk="直しをしまう"]').click(); 見る('もう1回書くと 同じ印の中へ', await まで(() => /二行目\n\n書き足し\n%%文おわり%%/.test(札[A].文) && 札[A].文.match(/%%文:/g).length === 1, 8000), 札[A].文);
  await p.waitForTimeout(400); await p.locator('.nk .mai[data-me="ima"] .nk-文 > p').last().click(); 見る('字を押しても その写真の字が まるごと開く', /^二枚目の字[^]*書き足し$/.test(await p.locator('.nk-直す textarea').inputValue())); await 写す('めくり押し直し'); await p.locator('.nk-直す textarea').fill(''); await p.locator('[data-nk="直しをしまう"]').click(); await p.waitForTimeout(400); 見る('字を全部空にすると 印ごと外れる', await まで(() => !/%%/.test(札[A].文) && /昔の字/.test(札[A].文), 9000), 札[A].文);
  // 動画
  await p.waitForTimeout(400); await 次へ(); await 次へ(); z = await 今(); 見る('4枚目は動画', z.数 === '4 / 4', JSON.stringify(z)); if (ff.status === 0) { await p.locator('.nk .mai[data-me="ima"] .nk-絵').click(); 見る('押すと その場で流れる', await まで(() => p.evaluate(() => { const v = document.querySelector('.nk video'); return !!v && !v.hidden && v.currentTime > 0; }), 9000), await p.evaluate(() => document.querySelector('.nk .mai[data-me="ima"]').innerText)); await 写す('めくり動画'); } else console.log('（ffmpeg が無いので 動画は見ていない）');
  await 払う(-1); z = await 今(); 見る('右へ払うと前の紙・動画は止まって外れる', z.数 === '3 / 4' && !(await p.locator('.nk video').count()), JSON.stringify(z));
  // 写真が無くなった字・閉じ忘れの印
  札[B] = { 文: 頭の(B) + '![[' + N[0] + ']]\n\n%%文:無い写真.png%%\n残った字\n%%文おわり%%\n\n%%文:閉じ忘れ.png%%\n閉じ忘れの字\n', 更新: ++刻 }; await p.close(); p = await 開(c); await 日へ(p, B); await p.waitForTimeout(1500); z = await 今(); 見る('写真の無い字も 1枚目に出る（失くさない）・印は見えない', /残った字/.test(z.字) && /閉じ忘れの字/.test(z.字) && !z.印, JSON.stringify(z));
  await 日へ(p, C); await p.waitForTimeout(700); z = await 今(); 見る('写真の無い日は 字だけの紙1枚・矢は出ない', z.数 === '' && /はじめの文/.test(z.字), JSON.stringify(z)); await 写す('めくり字だけ'); await c.close();
  // めくる部品が読めない時
  c = await 端末(); 止め紙 = true; p = await 開(c); await 日へ(p, A); await p.waitForTimeout(1200); 見る('部品が読めない時は 縦に並んで 全部見える', await p.evaluate(() => !!document.querySelector('.nk-めくり[data-縦]') && [...document.querySelectorAll('.nk .mai')].filter(e => e.offsetHeight > 100).length === 4)); await 写す('めくり縦'); 止め紙 = false; await c.close();
  }
  await b.close(); 鯖.close(); 口.close(); console.log(失 ? '❌ ' + 失 + '件' : '✅ 全部通った'); process.exit(失 ? 1 : 0);
})().catch(e => { console.log('❌ 止まった', e.message.slice(0, 500)); process.exit(1); });
