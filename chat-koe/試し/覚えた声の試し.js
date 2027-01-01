// 戻り止め（12-23）: お知らせの声（LINE・アプリ）を、マスコットの子の声で1回だけ作って覚えるか。使い方:  NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/覚えた声の試し.js [写す先]
// ・にせの門（パソコンの声の代わりに、宿にある決まったセリフの音を返す）・にせの小窓の橋・作り物の人だけ。本物の宿・LINE・鍵には触らない
require('./家なし.js'); // 音の元栓: 家をまだ覚えていない宿（前のまま鳴る）で見る
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] || '';
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png' };
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補 === undefined ? '' : 補).slice(0, 700))); };
const A = 'a'.repeat(16), B = 'b'.repeat(16), C = 'c'.repeat(16), 秘 = 'ひみつの合図さくらもち';
const 一つ = 子 => { const d = path.join(根, 'chat-koe/声', 子); return fs.readFileSync(path.join(d, fs.readdirSync(d).filter(f => f.endsWith('.mp3')).sort()[0])).toString('base64'); };
const 本物 = {}; ['愛莉', 'ミスト', '奈央', 'ヒナタ', 'セツナ'].forEach(n => { 本物[n] = 一つ(n); });
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  const 門 = { 声: '寝てる', 頼み: [], 出: [] }, 表 = {};
  const ctx = await b.newContext({ viewport: { width: 390, height: 800 }, serviceWorkers: 'block' });
  await ctx.route(/.*/, async r => {
    const q = r.request(), u = new URL(q.url()); if (u.hostname !== 'yado.test') return r.abort(); const 体 = q.postData() || ''; 門.出.push(decodeURIComponent(q.url()) + ' ' + 体);
    if (u.pathname === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } }); if (u.pathname === '/_kotae') return r.fulfill({ json: { 行々: [], 今: Date.now(), 値: {}, 答え: [], 帳: [] } });
    if (u.pathname === '/_saki') {
      const 道 = u.searchParams.get('塊') + '/' + u.searchParams.get('する'), d = JSON.parse(体 || 'null') || {};
      if (/手紙を送る$/.test(道)) { if (門.声 === '寝てる') return r.fulfill({ json: { id: d.id } }); 門.頼み.push([d.宛先, d.本文]); 表[d.id] = { who: d.宛先, mp3: 門.声 === '代わり' && d.宛先 === '愛莉' ? 本物.ミスト : 本物[d.宛先] }; return r.fulfill({ json: { id: d.id } }); }
      if (/声を受け取る$/.test(道)) { const x = 表[d.id]; return r.fulfill({ json: x ? { 文: [{ n: 1, who: x.who, mp3: x.mp3 }], 済み: true, 合計: 1, 待った: true } : { 文: [], 失敗: '試し' } }); }
      return r.fulfill({ status: 502, json: { わけ: '試し' } });
    }
    if (u.pathname.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
    if (/声\/見本\/一覧\.json$/.test(decodeURIComponent(u.pathname))) return r.fulfill({ json: { 見本: !門.見本 ? [] : [['ヒナタ', 'ほな、行こか', 'ほな、行こかぁ'], ['ヒナタ', 'よかな', 'よかなぁ'], ['愛莉', 'いいよね', 'いいよねぇ？'], ['奈央', 'いれましょうか', 'いれましょうか？'], ['奈央', 'いませんか', 'いませんか？']].map(x => ({ 名: x[0] + '「' + x[1] + '」', ちがい: '試し', 音: [{ 字: '新しい声', 子: x[0], 文: x[1], 読み: x[2] }] })) } }); // 本物の一覧は、聞きくらべの中身が時々で変わるので 作り物で見る
    let f = path.join(根, decodeURIComponent(u.pathname)); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' });
    return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
  });
  await ctx.addInitScript(([A, B, C, 秘]) => {
    if (window !== top) return; const 今 = Date.now(), 覚 = window.__橋 = { 読: [], 鳴: [], 設: { mascot: localStorage.getItem('__子') || 'ミスト' }, 名: [{ id: A, name: '見本 花子🌸', group: false, t: 今 - 60000, on: true }, { id: B, name: '見本の家族', group: true, t: 今 - 60000, on: false }, { id: C, name: '選んでない 三郎', group: false, t: 今 - 60000, on: false }] };
    const K = 'aikotoba', 鍵 = f => function (k) { return k === K ? f.apply(null, [].slice.call(arguments, 1)) : ''; };
    window.YadoKomado = { komadoMode: () => true, panelKind() { }, close() { }, lanternAt() { }, menuRect() { }, tabs() { }, getSettings: () => JSON.stringify(覚.設), getSetting: k => JSON.stringify(覚.設[k]), setSetting: (k, v) => { 覚.設[k] = JSON.parse(v); return true; }, appIcon: () => '', appLabel: () => '', listApps: () => '[]',
      speak: (t, h, s, 印) => { 覚.読.push(t); setTimeout(() => window.__ykSpoke && __ykSpoke(印), 60); return true; }, stopSpeak() { },
      lineState: 鍵(() => JSON.stringify({ allowed: true, bound: true, where: 'phone', waiting: 0, err: '', hidden: 0 })), lineNames: 鍵(() => JSON.stringify(覚.名)),
      lineRead: 鍵(() => JSON.stringify({ 部屋々: 覚.名.filter(x => x.on).map(x => ({ id: x.id, 名: x.name, 組: x.group, 選んだ時: 1 })), 行々: 覚.名.filter(x => x.on).map(x => ({ id: 'm' + x.t, 部屋: x.id, 時: x.t, だれ: x.name, 自: false, 文: 秘, 種: '' })) })),
      linePick: 鍵(id => { 覚.名.find(x => x.id === id).on = true; __ykLine(); return true; }), lineDrop: 鍵(id => { 覚.名.find(x => x.id === id).on = false; return true; }), lineFace: 鍵(() => ''), lineWhere: 鍵(() => true), lineGone: 鍵(() => true), lineOpen: 鍵(() => true), lineAccess: 鍵(() => true),
      notiState: 鍵(() => JSON.stringify({ allowed: true, apps: [{ pkg: 'x.gmail', label: 'Gmail' }] })), notiRead: 鍵(() => '[]'), notiPick: 鍵(() => true), notiDrop: 鍵(() => true), notiClear: 鍵(() => true), notiOpen: 鍵(() => true) };
    window.__ykLineKey = K; window.__来た = (...ids) => { ids.forEach(id => { 覚.名.find(x => x.id === id).t = Date.now(); }); __ykLine(); };
    const 流 = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { if (/^data:audio/.test(this.src)) 覚.鳴.push('棚'); return 流.apply(this, arguments); }; // 棚の声は 窓だけの Audio で鳴る（01-01）
    const 元 = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function () { 覚.鳴.push(+this.buffer.duration.toFixed(2)); return 元.apply(this, arguments); };
  }, [A, B, C, 秘]);
  const p = await ctx.newPage(), 誤 = []; p.on('pageerror', e => 誤.push(String(e).slice(0, 200))); p.on('console', m => 門.出.push(m.text()));
  const 開く = async () => { await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(3500); };
  const 数 = () => p.evaluate(() => ({ 読: __橋.読.slice(), 鳴: __橋.鳴.slice() })), 消す = () => p.evaluate(() => { __橋.読 = []; __橋.鳴 = []; }), 早送り = 分 => p.evaluate(分 => { const D = Date.now; Date.now = () => D() + 分 * 60e3; }, 分);
  const 覚え = () => p.evaluate(() => new Promise(ok => { const r = indexedDB.open('宿の覚えた声'); r.onsuccess = () => { const s = r.result.transaction('声').objectStore('声'), q = s.getAllKeys(); q.onsuccess = () => { r.result.close(); ok(q.result); }; }; r.onerror = () => ok([]); }));
  const 待つ = async (f, ms) => { for (const 終 = Date.now() + ms; Date.now() < 終;) { if (await f()) return true; await p.waitForTimeout(200); } return false; };

  // ① パソコンが寝ている: 今までどおり端末の声
  await 開く(); 見る('読みこみでまちがいなし・⚠ 配線 なし', !誤.length && !(await p.evaluate(() => /⚠ 配線/.test(document.body.innerText))), 誤);
  await p.evaluate(A => __来た(A), A); await 待つ(async () => (await 数()).読.length, 8000); let r = await 数(); 見る('① まだ声が無い: 端末の声で言う', r.読.join() === '見本 花子さんからLINEが来てるよ' && !r.鳴.length, r); 見る('① 声は覚えていない', (await 覚え()).length === 0);

  // ② 起きたて（代わりの声が来る）→ 覚えない
  門.声 = '代わり'; await 開く(); await p.waitForTimeout(3500); 見る('② 代わりの声は覚えない・ほかの子も頼まない', 門.頼み.length === 1 && 門.頼み[0][0] === '愛莉' && (await 覚え()).length === 0, [門.頼み, await 覚え()]);

  // ③ 起きている: 今の子（小窓のミスト）の名前入り・名前なし・アプリと、名前なしの5人分
  門.声 = 'よし'; 門.頼み = []; await 開く(); await 待つ(async () => (await 覚え()).length >= 12, 60000); const 頼 = 門.頼み.map(x => x.join(':')), 鍵々 = await 覚え();
  見る('③ 選んだ人の名前入りは、今の子の声だけ', 頼.filter(x => /花子/.test(x)).join() === 'ミスト:見本 花子さんからラインが来てるよ', 頼); 見る('③ 名前なしの2つは5人分・アプリの名前は今の子だけ', ['愛莉', 'ミスト', '奈央', 'ヒナタ', 'セツナ'].every(n => 頼.includes(n + ':ラインが来てるよ') && 頼.includes(n + ':通知が来てるよ')) && 頼.filter(x => /Gmail/.test(x)).join() === 'ミスト:Gmailの通知が来てるよ' && 鍵々.length === 12, [頼, 鍵々]);
  見る('③ 同じ物は1回だけ頼む', new Set(頼).size === 頼.length, 頼); 見る('③ 覚えの鍵に名前がない', !/花子|ライン|Gmail/.test(鍵々.join()), 鍵々);
  await 消す(); await 早送り(6); await p.evaluate(A => __来た(A), A); await 待つ(async () => (await 数()).鳴.length, 8000); r = await 数(); 見る('③ その子の声で鳴る・端末の声は使わない', r.鳴.length === 1 && !r.読.length, r);
  await 消す(); await 早送り(6); await p.evaluate(C => __来た(C), C); await 待つ(async () => (await 数()).鳴.length, 8000); r = await 数(); 見る('③ 選んでいない人は 名前なしの声', r.鳴.length === 1 && !r.読.length, r);
  await 消す(); await p.evaluate(() => __ykKita({ pkg: 'x.gmail', app: 'Gmail', 鳴らす: true })); await 待つ(async () => (await 数()).鳴.length, 6000); r = await 数(); 見る('③ アプリの知らせも その子の声', r.鳴.length === 1 && !r.読.length, r);

  // ④ 開き直しても もう頼まない（パソコンが寝ていても鳴る）
  門.声 = '寝てる'; 門.頼み = []; const 前 = 門.出.length; await 開く(); await 早送り(1); await p.evaluate(A => __来た(A), A); await 待つ(async () => (await 数()).鳴.length, 8000); r = await 数(); 見る('④ 2回目からは パソコンなしで鳴る・もう頼まない', r.鳴.length === 1 && !r.読.length && !門.出.slice(前).some(x => /手紙を送る/.test(x)), [r, 門.出.slice(前).filter(x => /手紙を送る/.test(x)).length]);

  // ⑤ 新しく選んだ人: まだ声が無い間は名前なしの声 → 作れたら名前入り。🔊 で聞く・読みを直す
  await p.evaluate(B => YadoKomado.linePick('aikotoba', B), B); await 消す(); await 早送り(6); await p.evaluate(B => __来た(B), B); await 待つ(async () => (await 数()).鳴.length, 8000); r = await 数(); 見る('⑤ まだ声が無い間は 名前なしの声', r.鳴.length === 1 && !r.読.length, r);
  await p.evaluate(() => { if (!document.documentElement.hasAttribute('data-話す')) document.querySelector('.土台-灯').click(); }); await p.waitForTimeout(700); await p.evaluate(() => [...document.querySelectorAll('.土台-札')].find(e => /チャット/.test(e.textContent)).click()); await p.waitForTimeout(500);
  await p.evaluate(() => { const m = document.querySelector('.ch-頭の戻る'); if (m && m.offsetParent) m.click(); }); await p.waitForTimeout(300); await p.evaluate(() => [...document.querySelectorAll('.li-入口')].find(e => e.offsetParent).click()); await p.waitForTimeout(500);
  const 家 = '.li-面 .li-選ぶ行:has-text("見本の家族")'; await p.click(家 + ' .li-声'); await p.waitForTimeout(200); 見る('⑤ 🔊 で 読みの欄が開く', await p.inputValue('.li-声の段 input') === '見本の家族'); if (先) await p.screenshot({ path: path.join(先, '声の段.png') });
  門.声 = 'よし'; 門.頼み = []; await 消す(); await p.fill('.li-声の段 input', 'みほんの かぞく'); await p.evaluate(() => __ykLine()); 見る('⑤ 直している途中で LINE が来ても 欄が消えない', await p.inputValue('.li-声の段 input') === 'みほんの かぞく'); await p.click('.li-声の段 .li-ボ:has-text("聞く")');
  await 待つ(async () => (await 数()).鳴.length, 9000); 見る('⑤ 直した読みで作って鳴る', 門.頼み.some(x => x.join(':') === 'ミスト:みほんの かぞくからラインが来てるよ') && (await p.textContent('.li-声の段 small')).includes('覚えた'), 門.頼み); if (先) await p.screenshot({ path: path.join(先, '声の段2.png') });
  // ⑥ 外したら声も消える・子を替えたら その子の分を作る
  await 待つ(async () => (await 覚え()).length === 13, 5000); const 前の数 = (await 覚え()).length; await p.evaluate(B => { YadoKomado.lineDrop('aikotoba', B); __ykLine(); }, B); await 待つ(async () => (await 覚え()).length === 12, 5000); 見る('⑥ 外した人の声は消える', 前の数 === 13 && (await 覚え()).length === 12, [前の数, await 覚え()]);
  門.頼み = []; await p.evaluate(() => localStorage.setItem('__子', 'セツナ')); await 開く(); await 待つ(async () => 門.頼み.length >= 2, 15000); await p.waitForTimeout(2500); 見る('⑥ 子を替えたら、その子の名前入りとアプリだけ作る', 門.頼み.filter(x => x[0] === 'セツナ').length === 2 && 門.頼み.every(x => x[0] === 'セツナ' || (x[0] === '愛莉' && x[1] === 'ラインが来てるよ')), 門.頼み);
  // ⑧ 作業場の 声の聞きくらべ（12-27 に ⚙ から引っ越し）: 読ませる字だけ替えた ほかの子の声（12-24）。開くと裏で5つ作り、押すとその子の声で鳴る。開き直しても残る
  const 見本を開く = async () => { await p.evaluate(async () => { const 眠 = ms => new Promise(f => setTimeout(f, ms)); document.documentElement.removeAttribute('data-話す'); [...document.querySelectorAll('.土台-メニューの品')].find(e => e.textContent.includes('設定')).click(); await 眠(500); [...document.querySelectorAll('.st-帯 .板札')].find(e => e.textContent.endsWith('声')).click(); await 眠(500); [...document.querySelectorAll('.部-ボ')].find(e => /聞きくらべは 作業場へ/.test(e.textContent)).click(); await 眠(2500); }); if (await p.evaluate(() => !!document.elementFromPoint(360, 28) && !!document.elementFromPoint(360, 28).closest('.土台-話す'))) { await p.mouse.click(360, 28); await p.waitForTimeout(700); } };
  const 新 = '.tn-札[data-札^="声/"]'; 門.見本 = true; 門.頼み = []; await 開く(); await 見本を開く();
  await 待つ(async () => 門.頼み.length >= 6, 30000); await p.waitForTimeout(1500); 門.頼み = 門.頼み.filter(x => x[1] !== 'ラインが来てるよ'); /* 起きているかの確かめの1つは除く */ 見る('⑧ 聞きくらべを開くと裏で、読ませる字を替えた5つを その子の声だけで作る', 門.頼み.length === 5 && 門.頼み.map(x => x.join(':')).includes('ヒナタ:ほな、行こかぁ') && 門.頼み.filter(x => x[0] === '奈央').length === 2 && !門.頼み.some(x => x[0] === 'ミスト' || x[0] === 'セツナ'), 門.頼み);
  門.声 = '寝てる'; await 見本を開く(); if (先) await p.screenshot({ path: path.join(先, '見本.png') }); await 消す(); await p.locator(新).first().evaluate(e => e.click()); await 待つ(async () => (await 数()).鳴.length, 5000); r = await 数(); 見る('⑧ 押すと鳴る・画面の字は元のまま', r.鳴.length === 1 && !r.読.length && await p.locator(新).count() === 5, r);
  await 開く(); await p.waitForTimeout(1500); await 見本を開く(); await 消す(); await p.locator(新).nth(4).evaluate(e => e.click()); await 待つ(async () => (await 数()).鳴.length, 5000); 見る('⑧ 開き直しても見本の声は残っている', (await 数()).鳴.length === 1, await 数());
  // ⑦ 外に出た物
  const 外 = 門.出.filter(x => /花子|三郎|かぞく|見本の家族|さくらもち/.test(x)); 見る('⑦ 外へ出たのは 選んだ人の名前入りの言い方だけ・声だけの道だけ', 外.length > 0 && 外.every(x => /手紙を送る/.test(x) && /"種類":"声だけ"/.test(x) && /"本文":"(見本 花子さん|見本の家族|みほんの かぞく)からラインが来てるよ"/.test(x)), 外.map(x => x.slice(0, 200)));
  見る('⑦ LINE の文・選んでいない人の名前は どこにも出ない', !門.出.some(x => /さくらもち|三郎/.test(x))); 見る('⑦ 端末の覚え（localStorage）に 直した読みのほか 名前がない', !/花子|三郎|見本の家族|さくらもち/.test(await p.evaluate(() => JSON.stringify(Object.assign({}, localStorage)))));
  見る('終わりまでまちがいなし', !誤.length, 誤);
  await b.close(); console.log(落ち ? '❌ 落ちた ' + 落ち : '✅ ぜんぶ通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.log('❌ 試しが止まった', e); process.exit(1); });
