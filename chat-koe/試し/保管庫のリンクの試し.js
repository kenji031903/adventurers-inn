// 保管庫のリンク（泡 版27・知識の書庫 版16）の試し（12-23 セツナ）。けんじ「リンクを押しても宿では出てこない」
//   使い方: NODE_PATH=… CHROMIUM=<ブラウザ> node chat-koe/試し/保管庫のリンクの試し.js [写す先か -] [390|330|1280]
// ・にせの門だけ（本物の宿・鍵・書庫には触らない）。話も絵も全部ここで作った物。CHROMIUM が無い時は 言葉の読み分けだけ見る
const fs = require('fs'), path = require('path'), vm = require('vm'), 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : '', 組 = process.argv[3] || '';
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + (補 === undefined ? '' : String(JSON.stringify(補))).slice(0, 900))); };
// ---- 言葉の読み分け（泡の 本を拾う だけを切り出して動かす）
{
  const 泡 = fs.readFileSync(path.join(__dirname, '..', '塊', '泡.js'), 'utf8'), c = { 出: null, decodeURIComponent }; vm.runInNewContext(泡.slice(泡.indexOf('  function 本を拾う('), 泡.indexOf('  // 版6: 書庫への札')) + '\n出 = 本を拾う;', c);
  const 拾 = t => c.出(t).map(x => (x.段 ? '[' + x.段.join('/') + ']' : '') + x.名).join('｜'), 同 = (名, t, 待) => 見る('読み分け: ' + 名, 拾(t) === 待, [拾(t), 待]);
  同('Obsidian のリンク（字のまま）', '[候補1](obsidian://open?vault=AIクエスト4&file=資料室/宿/絵の棚/正装_候補1.webp)', '[宿/絵の棚]正装_候補1.webp');
  同('Obsidian のリンク（%の形・&amp;）', '[候補1](obsidian://open?vault=AI&amp;file=' + encodeURIComponent('資料室/宿/絵の棚/正装_候補1.webp') + ')', '[宿/絵の棚]正装_候補1.webp');
  同('かっこ書きなしの Obsidian の住所', '見てね obsidian://open?vault=V&file=資料室/宿/海.mp4 だよ', '[宿]海.mp4');
  同('.md の無い本', '[手順](obsidian://open?vault=V&file=資料室/宿/手順 その2)', '[宿]手順 その2.md');
  同('作品箱', '[動画](obsidian://open?vault=作品箱&file=動き/歩く.webm) と [声](C:/Users/x/obsidian/作品箱/声/あいさつ.wav)', '[@作品箱/動き]歩く.webm｜[@作品箱/声]あいさつ.wav');
  同('名前に（）や()がある', '[絵](obsidian://open?vault=V&file=資料室/絵/候補(1).png)', '[絵]候補(1).png');
  同('ふつうの字の道（絵・本）', '資料室/宿/絵の棚/正装.png を見てね。資料室/旅/しおり.md も', '[宿/絵の棚]正装.png｜[旅]しおり.md');
  同('Windows の道', 'C:\\Users\\x\\obsidian\\AIクエスト4\\資料室\\宿\\表.png に置いたよ', '[宿]表.png');
  同('同じ絵は1つ', '[a](obsidian://open?vault=V&file=資料室/a/b.png) [b](obsidian://open?vault=V&file=資料室/a/b.png)', '[a]b.png');
  同('資料室の外の本は 名前だけ（前と同じ探し方へ）', '[決まり](obsidian://open?vault=V&file=ほか/決まり.md)', '決まり.md');
  同('資料室のすぐ下: 本は名前だけ・絵は置き場つき', '資料室/手順.md と [絵](obsidian://open?vault=V&file=資料室/絵.png)', '手順.md｜[]絵.png');
  同('前からの形はそのまま', '[[旅のしおり]] と [報告.txt](C:/x/報告.txt) と 紙「買い物」', '旅のしおり.md｜報告.txt｜買い物.md'); 同('ふつうのリンクと話は札にしない', '[天気](https://example.com/a.png) はれだよ。mp4 と webp のちがいは？', '');
}
if (!process.env.CHROMIUM) { console.log('（CHROMIUM がないので画面は飛ばした）'); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0); }
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.mp3': 'audio/mpeg' };
const 絵 = n => fs.readFileSync(path.join(根, 'chat-koe', '絵', n + '.webp')).toString('base64'), 動画 = fs.readFileSync(path.join(根, 'chat-koe', '絵', '愛莉', '顔_話す.webm'));
const 棚 = '資料室/宿/絵の棚/', 印 = (名, 道) => '[' + 名 + '](obsidian://open?vault=AIクエスト4&file=' + 道 + ')', 三 = ['セツナ/立ち_元の色', 'セツナ/ポーズ_手をふる', 'セツナ/立ち_褐色'];
const 話 = [
  '候補が3枚できたよ。\n1. ' + 印('正装_候補1.webp', 棚 + '正装_候補1.webp') + '\n2. ' + 印('正装_候補2.webp', 棚 + '正装_候補2.webp') + '\n3. ' + 印('正装_候補3.webp', encodeURIComponent(棚 + '正装_候補3.webp')) + '\nどれがいい？',
  '動画は ' + 印('歩く.webm', 棚 + '歩く.webm') + '、声は ' + 印('あいさつ.wav', 棚 + 'あいさつ.wav') + '、紙は ' + 印('手順', '資料室/宿/手順') + ' だよ', '消えた絵は ' + 印('無い絵.png', 棚 + '無い絵.png') + '、消えた紙は ' + 印('無い紙', '資料室/宿/無い紙') + '、名前だけなら [[正装_候補2.webp]] と [[どこにも無い.png]]'];
(async () => {
  const { chromium } = require('playwright'), b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  for (const [幅, 高] of [[390, 800], [330, 560], [1280, 800]].filter(x => !組 || 組 === String(x[0]))) {
    const N = 幅 + ': ', 門 = { 絵: [], 動: 'ある', 新: 0, 無い絵: true }, ctx = await b.newContext({ viewport: { width: 幅, height: 高 }, serviceWorkers: 'block', hasTouch: 幅 < 700 });
    await ctx.addInitScript(行々 => { const k = 'チャットと声/話の帳/行々'; if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify(行々)); window.__外 = []; window.open = u => { window.__外.push(String(u)); return { closed: false }; }; }, 話.map((文, i) => ({ id: 'tameshi' + i, だれ: '愛莉', 文, 時: Date.now() - (9 - i) * 60e3, 道: '手紙', 状態: '', 手紙: '', 裏: false, 部屋: '開発' })));
    await ctx.route(/.*/, async r => {
      const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname), 体 = r.request().postData() || '';
      if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
      if (道 === '/_kotae') { const d = JSON.parse(体 || '{}'); return r.fulfill({ json: d.索引 ? { 本: [['資料室', '宿', '手順.md', '本', '2026-12-23 11:00'], ['資料室', '宿', '絵の棚', '棚', '2026-12-23 12:00'], ['資料室', '', '旅の棚', '棚', '2026-12-23 12:00']] } : { 値: {}, 答え: [], 行々: [], 今: Date.now() } }); }
      if (道 === '/_saki') {
        const する = u.searchParams.get('塊') + '/' + u.searchParams.get('する'), d = JSON.parse(体 || 'null') || {}, k = [d.根].concat(d.道 || []).join('/');
        if (する === '知識の書庫/木の中') return r.fulfill({ json: { 中: [{ 名: '手順.md', 種: '本', 更新: '2026-12-23 11:00' }] } });
        if (する === '知識の書庫/木を読む') return r.fulfill({ json: /手順\.md$/.test(k) ? { 文: '# 手順\n\nはじめの段。', 版: '1:9' } : { 無: true, わけ: '本が見つからない' } });
        if (する === '知識の書庫/木の絵') { 門.絵.push(k + (u.searchParams.get('新') ? '#新' : '')); await new Promise(ok => setTimeout(ok, 400)); if (門.絵止) return r.fulfill({ status: 502, json: { わけ: '試し' } }); const m = /^v:資料室\/宿\/絵の棚\/正装_候補([123])\.webp$/.exec(k); if (m) { const 版 = m[1] + (門.作り直し && m[1] === '1' ? 'b' : ''); return r.fulfill({ json: d.版 === 版 ? { 同じ: true, 版 } : { b64: 絵(版 === '1b' ? 'セツナ/ポーズ_からかう' : 三[m[1] - 1]), 型: 'image/webp', 版 } }); } if (/あいさつ\.wav$/.test(k)) return r.fulfill({ json: { b64: 'UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=', 型: 'audio/wav' } }); if (/無い絵/.test(k) && !門.無い絵) return r.fulfill({ json: { b64: 絵('セツナ/ポーズ_からかう'), 型: 'image/webp' } }); return r.fulfill({ json: { 無: true, わけ: '絵が無い' } }); }
        if (する === '書庫の動画/読む') return r.fulfill({ json: 門.動 === '古い' ? { 道がない: true, 無: true, わけ: 'この口にはまだ無い道' } : { b64: 動画.subarray(d.始め || 0, (d.始め || 0) + (d.長さ || 262144)).toString('base64'), mime: 'video/webm', 全体: 動画.length, 次: -1 } });
        return r.fulfill({ status: 502, json: { わけ: '試し' } });
      }
      if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
      let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
    });
    const p = await ctx.newPage(); p.setDefaultTimeout(6000); const 誤 = []; p.on('pageerror', e => 誤.push(String(e).slice(0, 300)));
    const 話へ = async () => { await p.evaluate(() => { if (!document.documentElement.hasAttribute('data-話す')) { const e = document.querySelector('.土台-灯'); if (e) e.click(); } }); await p.waitForTimeout(500); await p.evaluate(() => { const f = [...document.querySelectorAll('.土台-札')].find(e => /チャット/.test(e.textContent)); if (f) f.click(); }); await p.waitForTimeout(300); if (!(await p.locator('.awa-本:visible').count())) await p.evaluate(() => { const e = document.querySelector('.ch-部屋の行[data-部屋="愛莉"]'); if (e) e.click(); }); await p.waitForTimeout(600); };
    const 札 = (t, i) => p.locator('.awa-本:visible', { hasText: t }).nth(i || 0), 写す = async n => { if (先) await p.screenshot({ path: path.join(先, 'リンク_' + 幅 + '_' + n + '.png') }); };
    const 幕 = () => p.evaluate(() => { const m = document.querySelector('.部-見る'); if (!m) return null; const i = m.querySelector('img'), v = m.querySelector('video'), r = i.getBoundingClientRect(); return { 絵: i.naturalWidth > 0 && !!i.getAttribute('src'), 印: (i.src || '').slice(-60), 幅: r.width, 高: r.height, 字: m.innerText.replace(/\s+/g, ' '), 動: v ? v.readyState : -1, ボ: [...m.querySelectorAll('button')].filter(e => e.offsetParent && !e.disabled).map(e => e.textContent), 外: [...m.querySelectorAll('button')].filter(e => { const q = e.getBoundingClientRect(); return e.offsetParent && (q.left < 0 || q.right > innerWidth + 1 || q.bottom > innerHeight + 1); }).length }; });
    const 書庫 = () => p.evaluate(() => { const e = document.querySelector('.土台-ページ[data-ページ="知識の書庫"]'); return { 見: !!(e && !e.hidden && e.offsetParent), 字: e ? e.innerText.replace(/\s+/g, ' ').slice(0, 500) : '', 題: ((e && e.querySelector('.sk-題')) || {}).textContent || '' }; });
    const 閉じる = async () => { await p.locator('.部-見る-閉').click(); await p.waitForTimeout(500); }, 幕を押す = async t => { await p.locator('.部-見る button', { hasText: t }).first().click(); await p.waitForTimeout(1300); };
    await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(2600); await 話へ(); await 写す('1話');
    const 並 = await p.evaluate(() => [...document.querySelectorAll('.awa-本')].filter(e => e.offsetParent).map(e => e.textContent)); 見る(N + '3枚の絵が、絵の札で出る', 並.slice(0, 3).join() === '🖼 正装_候補1.webp,🖼 正装_候補2.webp,🖼 正装_候補3.webp', 並);
    見る(N + '動画・声・紙も、種の分かる札で出る', 並.includes('🎞 歩く.webm') && 並.includes('🔊 あいさつ.wav') && 並.includes('📄 手順'), 並);
    見る(N + '札に、届いた絵が小さく出る（3枚）', await p.evaluate(() => [...document.querySelectorAll('.awa-絵の札 .awa-印[data-絵]')].length >= 3), 門.絵); 見る(N + '同じ絵を二重に頼まない', new Set(門.絵).size === 門.絵.length, 門.絵); let 前の = '';
    for (const i of [1, 2, 3]) {
      await 札('正装_候補' + i, 0).click(); await p.waitForTimeout(120); if (i === 1) { const m = await 幕(); 見る(N + '先に受け取ってあるので、押したらすぐ絵が出る（0.12秒）', !!m && m.絵, m || await 書庫()); } await p.waitForTimeout(1200); const m = await 幕();
      見る(N + '候補' + i + ': 押した1枚が大きく見える（' + i + ' / 3）', !!m && m.絵 && m.字.includes(i + ' / 3') && m.印 !== 前の && Math.max(m.幅 / 幅, m.高 / 高) > 0.6 && !m.外, m || await 書庫()); if (!m) { await 写す('まちがい' + i); await 話へ(); continue; } 前の = m.印; await 写す('2候補' + i);
      if (i === 2) { await p.locator('.部-見る-帯 button').last().click(); await p.waitForTimeout(1200); const m2 = await 幕(); 見る(N + '› で次の1枚へ', m2.絵 && m2.字.includes('3 / 3') && m2.印 !== m.印, m2); await p.locator('.部-見る-帯 button').first().click(); await p.waitForTimeout(500); const n = 門.絵.length, m3 = await 幕(); 見る(N + '‹ で戻ると、読み直さずにすぐ出る', m3.絵 && m3.印 === m.印 && 門.絵.length === n, [m3, 門.絵]); }
      await 閉じる(); 見る(N + '候補' + i + ': とじると、話の続きに戻る', !(await 幕()) && await 札('正装_候補1').isVisible(), await 書庫());
    }
    // 作り直された絵・電波なし・遅い宿
    門.作り直し = true; const 前印 = await p.evaluate(() => { const k = Object.keys(localStorage).find(k => /絵の版$/.test(k)), x = JSON.parse(localStorage.getItem(k)); Object.keys(x).forEach(y => { x[y][1] = 0; }); localStorage.setItem(k, JSON.stringify(x)); return k; });
    await 札('正装_候補1').click(); await p.waitForTimeout(150); const 古 = await 幕(); await p.waitForTimeout(1300); const 新し = await 幕(); 見る(N + '作り直された絵: 前の絵をすぐ出して、見ているうちに新しくなる', 古.絵 && 新し.絵 && 古.印 !== 新し.印, [古, 新し]); await 閉じる();
    await 札('正装_候補1').click(); await p.waitForTimeout(150); 見る(N + '次からは、すぐ新しい絵', (await 幕()).印 === 新し.印, 門.絵.slice(-3)); await 閉じる();
    await p.reload(); await p.waitForTimeout(2600); await 話へ(); { const n = 門.絵.filter(x => !/無い/.test(x)).length; 門.絵止 = true; await 札('正装_候補3').click(); await p.waitForTimeout(250); const m = await 幕(); 見る(N + '宿を開き直しても、宿が止まっていても、一度届いた絵は出る', !!m && m.絵 && 門.絵.filter(x => !/無い|#新/.test(x)).length <= n, [m, 門.絵.slice(-4)]); 門.絵止 = false; await 閉じる(); }
    // 動画・声・紙
    await 札('歩く.webm').click(); await p.waitForTimeout(1800); let m = await 幕(); 見る(N + '動画が宿の中で流れる', !!m && m.動 >= 2, m || await 書庫()); await 写す('3動画'); if (m) await 閉じる(); await 話へ();
    門.動 = '古い'; await p.evaluate(() => caches.keys().then(k => Promise.all(k.map(x => caches.delete(x)))).catch(() => { })); await p.reload(); await p.waitForTimeout(2600); await 話へ(); await 札('歩く.webm').click(); await p.waitForTimeout(1800); m = await 幕(); 見る(N + '動画の道がまだ無い時は、ドライブで見る を出す', !!m && m.ボ.some(x => /ドライブで/.test(x)) && /まだ/.test(m.字) && !m.外, m || await 書庫()); await 写す('4動画の道なし');
    if (m) { await p.locator('.部-見る button', { hasText: 'ドライブで' }).first().click(); await p.waitForTimeout(400); 見る(N + 'ドライブで見る は、その名前で探す', (await p.evaluate(() => window.__外)).some(u => /^https:\/\/drive\.google\.com\//.test(u) && decodeURIComponent(u).includes('歩く')), await p.evaluate(() => window.__外)); if (await 幕()) await 閉じる(); } await 話へ();
    await 札('あいさつ.wav').click(); await p.waitForTimeout(1500); let k = await 書庫(); 見る(N + '声の紙が開いて、鳴らせる', k.見 && /あいさつ/.test(k.題) && await p.evaluate(() => !!document.querySelector('.sk-音')), k); await 話へ();
    await 札('手順').click(); await p.waitForTimeout(1500); k = await 書庫(); 見る(N + '紙（.md の無いリンク）が開く', k.見 && k.題 === '手順' && /はじめの段/.test(k.字), k); await 話へ();
    // 行き止まりにしない
    await 札('無い絵').click(); await p.waitForTimeout(1500); m = await 幕(); 見る(N + '開けない絵: わけ（新しい返事なら「まだ届いていない」。12-27 から）と、次の手（もう一度・棚・ドライブ）', !!m && /開けなかった|まだ届いていない/.test(m.字) && ['もう一度', '棚を見る', 'ドライブで'].every(t => m.ボ.some(x => x.includes(t))) && !m.外, m || await 書庫()); await 写す('5開けない絵');
    if (m) { await 幕を押す('棚を見る'); k = await 書庫(); 見る(N + '棚を見る で、その棚が開いたままになる', k.見 && !(await 幕()) && /絵の棚/.test(k.字), k); await 話へ(); await 札('無い絵').click(); await p.waitForTimeout(1500); 門.無い絵 = false; await 幕を押す('もう一度'); const n = await 幕(); 見る(N + 'もう一度 は、宿に新しく聞き直して開く', n && n.絵 && /無い絵\.png#新$/.test(門.絵[門.絵.length - 1]), [n, 門.絵.slice(-2)]); await 閉じる(); } await 話へ();
    await 札('無い紙').click(); await p.waitForTimeout(1500); k = await 書庫(); 見る(N + '開けない紙: わけと、次の手（名前で探す・ドライブ）', k.見 && /読めなかった/.test(k.字) && /名前で探す/.test(k.字) && /ドライブで/.test(k.字), k); await 写す('6開けない紙'); await 話へ();
    await 札('正装_候補2', 1).click(); await p.waitForTimeout(3000); m = await 幕(); 見る(N + '名前だけの絵も、ありそうな棚から見つけて開く', !!m && m.絵, m || await 書庫()); if (m) await 閉じる(); await 話へ();
    await 札('どこにも無い').click(); await p.waitForTimeout(3500); k = await 書庫(); 見る(N + 'どこにも無い時も、ドライブで探す がある', /ドライブで/.test(k.字) && /見つからなかった/.test(k.字), k); await 写す('7どこにも無い');
    if (幅 < 700) { await 話へ(); await 札('正装_候補1').click(); await p.waitForTimeout(1200); await p.goBack().catch(() => { }); await p.waitForTimeout(600); 見る(N + 'スマホの戻る でも、絵だけが閉じて話に戻る', !(await 幕()) && await 札('正装_候補1').isVisible()); }
    見る(N + 'まちがいなし・⚠ 配線 なし', !誤.length && !(await p.evaluate(() => /⚠ 配線/.test(document.body.innerText))), 誤); await ctx.close();
  }
  await b.close(); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.log('❌ 止まった: ' + String(e && e.stack || e).slice(0, 600)); process.exit(1); });
