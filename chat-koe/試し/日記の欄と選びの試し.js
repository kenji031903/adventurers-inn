// 日記の欄と選びの試し（12-29）: 下の1本の入力欄の字は日記の書きかけの後ろへ・外へは1文字も出ない（にせの字で見る）／「すべて選択」は押した吹き出しの中だけ
//   外へは何も出ない（にせの宿を手元に立てる）。使い方: node 流す.js 日記の欄
const 外へ = [], http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const 根 = path.resolve(__dirname, '..', '..'), 幅 = +process.argv[2] || 360; let 失 = 0; const 見る = (名, ok, 補) => { if (!ok) 失++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : '  ← ' + (補 || ''))); };
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.webmanifest': 'application/json' };
const 点 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
const 鯖 = http.createServer((q, s) => { let f = path.join(根, decodeURIComponent(q.url.split('?')[0])); if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); if (!fs.existsSync(f) || 止め紙 && /紙めくり\.js$/.test(f)) { s.statusCode = 404; return s.end(); } s.setHeader('Content-Type', 型[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(s); });
// にせの宿（hibi の 書く・読む・写真を日記へ と同じ決まり: 更新がちがえば別の写しに残す）
let 札 = {}, 写し = [], 絵 = {}, 刻 = 1000, 記 = [], 全記 = [], 遅 = 0, 遅1日 = 0, 転ぶ = 0, 返事なし = 0, 抜く = false, 止め紙 = false;
const 頭の = 日 => '---\ntags: [日記]\ntitle: ' + 日 + '\n---\n', 行 = 日 => ({ 題: 日, 写真: [...札[日].文.matchAll(/!\[\[([^\]]+)\]\]/g)].map(x => x[1]).slice(0, 30), 初め: 'x', 更新: 札[日].更新 });
const 書く = (日, 文, 前) => { const x = 札[日]; if (x && +前 !== x.更新) { if (x.文 === 文) return { 更新: x.更新, 同じ: true }; const 名 = 日 + '_ぶつかり_1.md'; 写し.push({ 名, 文 }); return { ぶつかった: true, 名, 更新: x.更新 }; } 札[日] = { 文, 更新: ++刻 }; return { 更新: 刻, 行: 行(日) }; };
const 写真を = (日, 名) => { const x = 札[日]; let 文 = x ? x.文 : 頭の(日); if (抜く) { 文 = 頭の(日); 抜く = false; } 札[日] = { 文: 文.replace(/\s*$/, '\n\n') + '![[' + 名 + ']]\n', 更新: ++刻 }; };
const 口 = http.createServer((q, r) => { const a = []; q.on('data', c => a.push(c)).on('end', () => {
  r.setHeader('Access-Control-Allow-Origin', '*'); const 生 = Buffer.concat(a).toString('utf8'); let m = {}; try { m = JSON.parse(生); } catch (e) { }
  全記.push({ url: q.url, body: 生, m });
  const d = m.データ || {}, す = m.塊 === '絵日記' ? m.すること : ''; let o = {}; if (す) 記.push(す);
  if (す === 'しまう' && 転ぶ > 0) { 転ぶ--; r.statusCode = 500; return r.end('x'); }
  if (す === '目録') o = { 目録: { 日: Object.fromEntries(Object.keys(札).map(k => [k, 行(k)])) }, 升: {}, at: '2026-12-23 22:00' };
  else if (す === '1日') o = 札[d.日] ? { ...札[d.日], ぶつかり: [] } : { 無: true };
  else if (す === 'しまう') { o = 書く(d.日, d.文, d.前の更新); if (返事なし > 0) { 返事なし--; r.statusCode = 500; return r.end('x'); } }
  else if (す === '写真を日記へ') { const 名 = d.想い出の名 + '.webp'; 絵[名] = d.b64; 写真を(d.日, 名); o = { 済: true, 名, 日: d.日, 更新: 刻 }; }
  else if (す === '写真') o = 絵[d.名] ? { b64: d.長さ === 1 ? 'AA==' : 絵[d.名], mime: /mp4$/.test(d.名) ? 'video/mp4' : 'image/webp', 全体: Buffer.from(絵[d.名], 'base64').length, 次: -1 } : { 無: true, わけ: '見つからない' };
  else if (す === 'サムネ') o = { 絵: Object.fromEntries((d.名たち || []).map(n => [n, 絵[n] ? 'data:image/png;base64,' + 点 : ''])) };
  else if (す === 'ひな形') o = { ひな形: [{ 名: 'いつもの', 文: '---\ntitle: {{date}}\ntags: [日記]\n---\n' }] };
  setTimeout(() => r.end(JSON.stringify(o)), す === 'しまう' ? 遅 : す === '1日' ? 遅1日 : 5); }); });
(async () => {
  await new Promise(k => 鯖.listen(0, k)); await new Promise(k => 口.listen(0, k)); const 宿 = 'http://localhost:' + 鯖.address().port + '/chat-koe/', u = 'http://localhost:' + 口.address().port + '/';
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox', '--no-zygote'] });
  const 頭 = /var 頭 = '([^']+)'/.exec(fs.readFileSync(path.join(根, 'chat-koe/土台.js'), 'utf8'))[1];
  const 新しい端末 = async () => { const c = await b.newContext({ viewport: { width: 幅, height: 760 } }); await c.addInitScript(([h, u]) => { localStorage.setItem(h + '鍵', JSON.stringify('k'.repeat(40))); localStorage.setItem(h + 'API', JSON.stringify(u)); }, [頭, u]); return c; };
  const 開 = async c => { const p = await c.newPage(); p.on('pageerror', e => /返事の札が来なかった/.test(e.message) || 見る('画面のまちがいが無い', false, e.message)); await p.route(/^https:/, r => r.abort()); await p.goto(宿); await p.waitForTimeout(1500); await p.evaluate(() => { const n = document.querySelector('.nk'); if (n && n.getClientRects().length) return; const x = document.querySelector('.土台-札たち>[data-ページ名="絵日記"]') || [...document.querySelectorAll('.土台-メニューの品')].find(e => e.textContent.includes('絵日記')); x.click(); }); await p.waitForTimeout(900); return p; };
  const 日へ = async (p, 日) => { await p.evaluate(() => { for (let i = 0; i < 3; i++) { const e = [...document.querySelectorAll('.nk button')].find(e => e.offsetParent && /もどる/.test(e.textContent)); if (e) e.click(); } }); await p.waitForTimeout(150); await p.evaluate(d => document.querySelector('.nk-ミニ日 [data-日="' + d + '"]').click(), 日); await p.waitForTimeout(500); };
  const 字 = p => p.evaluate(() => { const v = s => { const e = document.querySelector('.nk ' + s); return e && e.offsetParent ? e.textContent : ''; }; return { 顔: document.querySelector('.nk').getAttribute('data-顔'), 本: v('.nk-本文'), 時: v('.nk-時'), 注: v('.nk-注'), 絵: document.querySelectorAll('.nk .nk-上の絵 .nk-絵').length, 欠: v('[data-nk="抜けた写真"]'), 知: (document.querySelector('.土台-知らせ') || {}).textContent || '', 問: v('.nk-問い') }; });
  const 直す = async (p, 足す) => { await p.locator('.nk [data-nk="全文を書く"]').click(); await p.waitForTimeout(400); const e = p.locator('.nk [data-nk="書く欄"]'); await e.fill((await e.inputValue()).replace(/\s*$/, '\n') + 足す + '\n'); };
  const しまう = async p => { const t = Date.now(); await p.locator('[data-nk="書くをしまう"]').click(); await p.waitForFunction(() => document.querySelector('.nk').getAttribute('data-顔') !== '書く', null, { timeout: 20000 }); return Date.now() - t; };
  const まで = async (f, ms) => { const t = Date.now(); while (Date.now() - t < ms) { if (await f()) return true; await new Promise(k => setTimeout(k, 100)); } return false; };
  const A = '2026-12-05', B = '2026-12-06', C = '2026-12-07', D = '2026-12-08'; let p, c, z, ms;

  const 欄で送る = async (p, 文) => { await p.locator('.ch-右 .nyu-欄:visible').first().fill(文); await p.locator('.ch-右 .nyu-送:visible').first().click(); await p.waitForTimeout(300); };
  const 書く欄 = p => p.locator('.nk [data-nk="書く欄"]').inputValue();

  札[A] = { 文: 頭の(A) + '前の文\n', 更新: ++刻 };
  札[B] = { 文: 頭の(B) + 'Bの前の文\n', 更新: ++刻 };

  c = await 新しい端末();
  c.on('request', r => { const 体 = r.postData() || ''; if (/ひみつの文/.test(体 + decodeURIComponent(r.url())) && !/"塊":"絵日記"/.test(体)) 外へ.push(r.url()); }); // よそ（https）へ出ようとした物も見る
  p = await 開(c);

  // 1 日記の1日の画面で、下の1本の入力欄に字を打って送る→書く画面が開き、前の文の後ろに足される・記録に /_uchiwake も手紙も無い
  await 日へ(p, A);
  const 記前1 = 全記.length;
  await 欄で送る(p, 'ひみつの文1');
  await まで(async () => (await 字(p)).顔 === '書く', 3000);
  const 文1 = await 書く欄(p);
  const 増1 = 全記.slice(記前1);
  const 内訳あり = 増1.some(x => x.url.includes('/_uchiwake'));
  const 手紙あり = 増1.some(x => (x.m && x.m.塊 === '手紙') || x.body.includes('手紙'));
  見る('1 日記の1日画面から入力欄で送ると書く画面が開き前の文の後ろに足される', (await 字(p)).顔 === '書く' && /前の文[\s\S]*ひみつの文1/.test(文1), 文1);
  見る('1 記録に /_uchiwake も手紙も無い', !内訳あり && !手紙あり, JSON.stringify(増1.map(x => ({ url: x.url, 塊: x.m && x.m.塊 }))));

  // 2 書く画面でもう一度→書きかけの後ろに足る
  await 欄で送る(p, 'ひみつの文2');
  const 文2 = await 書く欄(p);
  見る('2 書く画面でもう一度送ると書きかけの後ろに足る', /前の文[\s\S]*ひみつの文1[\s\S]*ひみつの文2/.test(文2), 文2);

  // 3「元に戻す」で2回目だけ消える
  await p.locator('button', { hasText: '元に戻す' }).first().click();
  await p.waitForTimeout(300);
  const 文3 = await 書く欄(p);
  見る('3 「元に戻す」で2回目だけ消える', /ひみつの文1/.test(文3) && !/ひみつの文2/.test(文3), 文3);

  // 4 1日 の返事を4秒止めた時に送っても、読めた後で後ろに足る
  遅1日 = 4000;
  await p.close(); p = await 開(c); await 日へ(p, B);
  await 欄で送る(p, 'ひみつの文3');
  const 読めた = await まで(async () => {
    if ((await 字(p)).顔 !== '書く') return false;
    const v = await 書く欄(p);
    return /Bの前の文[\s\S]*ひみつの文3/.test(v);
  }, 7000);
  遅1日 = 0;
  見る('4 1日の返事を4秒止めた時に送っても読めた後で後ろに足る', 読めた, await 書く欄(p).catch(() => ''));

  // 5 頭に @愛莉 を付けると日記に足されない
  const 前5 = await 書く欄(p);
  await 欄で送る(p, '@愛莉 こんにちは');
  await p.waitForTimeout(400);
  const 後5 = await 書く欄(p);
  見る('5 頭に @愛莉 を付けると日記に足されない', 後5 === 前5 && !後5.includes('@愛莉') && !後5.includes('こんにちは'), 後5);

  // 日記の字（ひみつの文）が 塊「絵日記」以外の口・別の住所へ出ていないこと
  const 漏れ = 全記.filter(x => x.body.includes('ひみつの文') && (x.url !== '/' || !x.m || x.m.塊 !== '絵日記'));
  見る('日記の字「ひみつの文」が塊「絵日記」以外の口・別の住所へ出ていない', 漏れ.length === 0 && !外へ.length, 外へ.join() + JSON.stringify(漏れ.map(x => ({ url: x.url, 塊: x.m && x.m.塊 }))));

  // 6〜9 チャットの吹き出し（.awa）の選択テスト
  await p.evaluate(() => {
    const 枠 = document.createElement('div');
    枠.id = 'test-awa-wrap';
    枠.innerHTML = '<span id="test-before">外の前の字</span><div class="awa" id="test-awa">吹き出しの中の字だよ</div><span id="test-after">外の後ろの字</span>';
    document.body.appendChild(枠);
  });

  // 6 touch の pointerdown の後に document 全体を selectAllChildren → 選びがその吹き出しの字だけ
  const 選6 = await p.evaluate(() => {
    const awa = document.getElementById('test-awa');
    awa.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerType: 'touch' }));
    const s = window.getSelection();
    s.selectAllChildren(document.body);
    return s.toString();
  });
  await p.waitForTimeout(100);
  const 選6後 = await p.evaluate(() => window.getSelection().toString());
  見る('6 touch pointerdown 後に document 全体を selectAllChildren で吹き出しの字だけになる', 選6後 === '吹き出しの中の字だよ', 選6後);

  // 7 一部だけの選びはそのまま
  await p.evaluate(() => {
    const awa = document.getElementById('test-awa');
    awa.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerType: 'touch' }));
    const n = awa.firstChild;
    window.getSelection().setBaseAndExtent(n, 2, n, 6);
  });
  await p.waitForTimeout(500);
  const 選7 = await p.evaluate(() => window.getSelection().toString());
  見る('7 一部だけの選びはそのまま', 選7 === '出しの中', 選7);

  // 8 片方だけはみ出た選びは 0.5秒後に収まる
  await p.evaluate(() => {
    const awa = document.getElementById('test-awa');
    const after = document.getElementById('test-after');
    awa.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerType: 'touch' }));
    window.getSelection().setBaseAndExtent(awa.firstChild, 3, after.firstChild, 4);
  });
  await p.waitForTimeout(500);
  const 選8 = await p.evaluate(() => window.getSelection().toString());
  見る('8 片方だけはみ出た選びは0.5秒後に収まる', 選8 === 'しの中の字だよ', 選8);

  // 9 pointerType mouse では何もしない
  await p.evaluate(() => {
    const awa = document.getElementById('test-awa');
    awa.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerType: 'mouse' }));
    window.getSelection().selectAllChildren(document.body);
  });
  await p.waitForTimeout(500);
  const 選9 = await p.evaluate(() => window.getSelection().toString());
  見る('9 pointerType mouse では何もしない', 選9.includes('外の前の字') && 選9.includes('外の後ろの字'), 選9);

  await b.close();
  鯖.close();
  口.close();
  process.exit(失 ? 1 : 0);
})().catch(e => { console.log('❌ 止まった', e.message.slice(0, 500)); process.exit(1); });
