// 戻り止め（12-22）: 決まったセリフ（ひとりごと・さわった時のひとこと）が、先に作ったその子の声で鳴り、端末の声に落ちないか。使い方:  node chat-koe/試し/決まった声の試し.js
// ・音は作り物（短い電子音）を目録ごとその場で渡す。本物の声の中身は見ない。Playwright が要る（NODE_PATH に npm root -g、ブラウザは CHROMIUM）
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const 根 = path.resolve(__dirname, '..', '..');
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.webmanifest': 'application/json' };
const 音 = (() => { const N = 12000, w = Buffer.alloc(44 + N * 2); w.write('RIFF', 0); w.writeUInt32LE(36 + N * 2, 4); w.write('WAVEfmt ', 8); w.writeUInt32LE(16, 16); w.writeUInt16LE(1, 20); w.writeUInt16LE(1, 22); w.writeUInt32LE(24000, 24); w.writeUInt32LE(48000, 28); w.writeUInt16LE(2, 32); w.writeUInt16LE(16, 34); w.write('data', 36); w.writeUInt32LE(N * 2, 40); for (let i = 0; i < N; i++) w.writeInt16LE(Math.round(3000 * Math.sin(i / 9)), 44 + i * 2); return w; })();
let 目録 = null;
const 鯖 = http.createServer((q, s) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/chat-koe/声/目録.json') { s.setHeader('Content-Type', 'application/json'); return s.end(JSON.stringify(目録)); }
  if (u.startsWith('/chat-koe/声/試し/')) { s.setHeader('Content-Type', 'audio/wav'); return s.end(音); }
  let f = path.join(根, u); if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { s.statusCode = 404; return s.end(); }
  s.setHeader('Content-Type', 型[path.extname(f)] || 'application/octet-stream'); s.end(fs.readFileSync(f));
});
let 落ち = 0; const 見る = (ok, 字, 足) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 字 + (足 ? '  ' + 足 : '')); };
(async () => {
  await new Promise(r => 鯖.listen(0, r));
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox', '--autoplay-policy=user-gesture-required'] });
  async function 開く(幅, 高, 押す前) {
    const p = await (await b.newContext({ viewport: { width: 幅, height: 高 } })).newPage(), 誤 = []; p.誤 = 誤; p.on('pageerror', e => 誤.push(String(e).slice(0, 200)));
    await p.route(/^https:/, r => r.abort());
    await p.addInitScript(() => {
      window.__鳴 = []; window.__端末 = [];
      const 元 = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function () { __鳴.push(this.context.state); return 元.apply(this, arguments); };
      const 偽 = { speak: u => { if (String(u.text).trim()) __端末.push(u.text); setTimeout(() => u.onend && u.onend(), 50); }, cancel() { }, getVoices: () => [], addEventListener() { }, pause() { }, resume() { } };
      Object.defineProperty(window, 'speechSynthesis', { value: 偽, configurable: true });
      const 時 = window.setInterval; window.setInterval = function (f, ms, ...a) { if (ms === 45000) { window.__つぶやく = () => { const r = Math.random; let 初 = true; Math.random = () => 初 ? (初 = false, 0.1) : r(); try { f(); } finally { Math.random = r; } }; } return 時(f, ms, ...a); };
    });
    if (押す前) await p.addInitScript(() => { const g = Object.getOwnPropertyDescriptor(BaseAudioContext.prototype, 'state').get; window.__押した = false; Object.defineProperty(BaseAudioContext.prototype, 'state', { get() { return window.__押した ? g.call(this) : 'suspended'; }, configurable: true }); }); // evaluate は押した扱いになるので、押す前をまねる
    await p.goto('http://localhost:' + 鯖.address().port + '/chat-koe/'); await p.waitForTimeout(1500); return p;
  }
  const 数 = p => p.evaluate(() => ({ 鳴: __鳴.slice(), 端末: __端末.slice() }));
  // セリフの一覧は宿の 人柄 から（声を作る.js と同じ読み方）
  let 口; new Function('土台', fs.readFileSync(path.join(根, 'chat-koe/塊/人柄.js'), 'utf8'))({ 塊を登録: (n, f) => f({ 人柄: { 預ける: x => { 口 = x; } }, 声: {}, マイク: {} }) });
  const 全 = 口.セリフたち(), 満 = { 形: '決まった声1', 声: {}, クレジット: ['AivisSpeech:試し'] };
  全.forEach((x, i) => { (満.声[x.名] = 満.声[x.名] || {})[x.文] = ['試し/' + i + '_1.mp3', '試し/' + i + '_2.mp3']; });
  const さわる = (p, 名) => p.evaluate(名 => document.querySelector('.広-子[data-だれ="' + 名 + '"] .広-体').click(), 名);

  目録 = 満;
  let p = await 開く(1280, 850);
  await p.mouse.click(640, 5); await p.waitForTimeout(200); // 1回押す（音の許し）
  for (const 名 of ['ミスト', '奈央', 'ヒナタ', 'セツナ']) { const 前 = (await 数(p)).鳴.length; await さわる(p, 名); await p.waitForTimeout(1600); const 後 = await 数(p); 見る(後.鳴.length === 前 + 2 && !後.端末.length, 'さわる: ' + 名 + ' の声が鳴る（2片）', 後.鳴.length - 前 + '片 端末' + 後.端末.length); }
  { const 前 = (await 数(p)).鳴.length; await さわる(p, '奈央'); await p.waitForTimeout(150); await さわる(p, 'ミスト'); await p.waitForTimeout(1900); const 後 = await 数(p); 見る(後.鳴.length === 前 + 3 && !後.端末.length, '続けてさわる: 前の声を止めて次の子に替わる', (後.鳴.length - 前) + '片'); }
  見る(!p.誤.length, 'まちがいなし（広い画面）', p.誤.join(' | ')); await p.close();

  p = await 開く(360, 640, true); // スマホの幅: 話す板で部屋が隠れ、マスコットは浮いている
  await p.evaluate(() => document.documentElement.setAttribute('data-話す', '')); await p.evaluate(() => window.dispatchEvent(new Event('resize'))); await p.waitForTimeout(400);
  await p.evaluate(() => __つぶやく()); await p.waitForTimeout(1200); let r = await 数(p);
  見る(!r.鳴.length && !r.端末.length, '画面をまだ押していない: ひとりごとは黙る（溜めない）', JSON.stringify(r));
  await p.evaluate(() => { __押した = true; }); await p.mouse.click(180, 4); await p.waitForTimeout(300); await p.evaluate(() => __つぶやく()); await p.waitForTimeout(1500); r = await 数(p);
  見る(r.鳴.length === 2 && r.鳴.every(x => x === 'running') && !r.端末.length, 'ひとりごと: その子の声で鳴り、端末の声は使わない', JSON.stringify(r));
  { // ⚙ → 🎧 声 の中の 🔊 声の見本: 本物の見本の音が、押した物だけ全部鳴る
    const 件 = await p.evaluate(async () => { const 眠 = ms => new Promise(f => setTimeout(f, ms)); document.documentElement.removeAttribute('data-話す'); [...document.querySelectorAll('.土台-メニューの品')].find(e => e.textContent.includes('設定')).click(); await 眠(500); const 札 = [...document.querySelectorAll('.st-帯 .板札')].find(e => e.textContent.endsWith('声')); if (!札) return { わけ: '札が無い' }; 札.click(); await 眠(900); const ボ = [...document.querySelectorAll('.部-ボ')].filter(e => e.textContent.startsWith('▶') && e.getClientRects().length), 出 = []; for (const b of ボ) { const 前 = __鳴.length; b.click(); await 眠(700); 出.push(__鳴.length - 前); } await 眠(5500); return { ボ: ボ.length, 出, 全: __鳴.length, 端末: __端末.length }; });
    見る(件.ボ === 12 && 件.出.every(x => x === 1) && !件.端末, '声の見本: 12個のセリフが、押すとすぐ鳴る（続けて押すと替わる）', JSON.stringify(件));
  }
  見る(!p.誤.length, 'まちがいなし（スマホの幅）', p.誤.join(' | ')); await p.close();

  目録 = { 形: '決まった声1', 声: {}, クレジット: [] }; // 音がまだ1つも無い
  p = await 開く(360, 640); await p.mouse.click(180, 4);
  await さわる(p, 'ミスト'); await p.waitForTimeout(800); r = await 数(p); 見る(!r.鳴.length && !r.端末.length, '音が無い: さわった時は字だけ（端末の声を使わない）', JSON.stringify(r));
  await p.evaluate(() => document.documentElement.setAttribute('data-話す', '')); await p.evaluate(() => window.dispatchEvent(new Event('resize'))); await p.waitForTimeout(400);
  await p.evaluate(() => __つぶやく()); await p.waitForTimeout(800); r = await 数(p); 見る(!r.鳴.length && r.端末.length === 1, '音が無い: ひとりごとは今までどおり端末の声', JSON.stringify(r));
  await b.close(); 鯖.close(); console.log(落ち ? '❌ 落ちた ' + 落ち : '✅ ぜんぶ通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.log('❌ ' + e.stack); process.exit(1); });
