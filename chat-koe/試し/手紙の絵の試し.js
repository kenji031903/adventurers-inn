// 手紙の絵の試し（12-27 セツナ。泡 版40・知識の書庫 版27・部品 版26・門）: けんじ「愛莉からの画像が読み込めなくなっちゃった。少し前までは もう一度 を1回押すと表示された」
//   使い方: NODE_PATH=… CHROMIUM=<ブラウザ> node chat-koe/試し/手紙の絵の試し.js [写す先か -]
// ・にせの門だけ（本物の宿・鍵・箱には触らない）。話も絵も全部ここで作った物
// ・わけ: 話す係が作ったばかりの絵は、パソコンからドライブへ上がるまで（数分〜数十分）宿からは「無い」。門はその「無い」を1日写していた
// ・見る事: ①門: 長く写す道は「無い」を写さない ②文の ![名](道) に「!」が残らない ③新しい返事の絵は、押すと「まだ届いていない」と出て、届いたら 押し直さなくても出る
//   ④札の小さな絵も あとで付く ⑤古い返事の絵が無い時は 今までどおり「開けなかったよ」と もう一度 ⑥門の写しに「無い」が残っていても、もう1回 宿に聞く
const fs = require('fs'), path = require('path'), 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : '';
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + (補 === undefined ? '' : String(JSON.stringify(補))).slice(0, 900))); };
// ---- ① 門の決まり（門のファイルから その関数だけ取り出して動かす）
{
  const 門 = fs.readFileSync(path.join(根, 'yado-gate.js'), 'utf8'), 取 = (頭, 尾) => { const a = 門.indexOf(頭), b = 門.indexOf(尾, a); if (a < 0 || b < 0) throw new Error('門に無い: ' + 頭); return 門.slice(a, b + 尾.length); };
  const f = new Function(取('const 写す道 = {', '};') + '\n' + 取('const 中身のある時だけ = {', '};') + '\n' + 取('const 無の形 = ', ';') + '\n' + 取('function 写してよい(組, 中) {', '\n}') + '\n' + 取('function 写せるか(中) {', '\n}') + '\nreturn 写してよい;')();
  const 字 = o => new TextEncoder().encode(JSON.stringify(o)).buffer;
  見る('門: 木の絵 の「無い」は写さない', f('知識の書庫/木の絵', 字({ 無: true, わけ: '絵が無い（x.png）' })) === false);
  見る('門: 木の絵 の 絵は写す', f('知識の書庫/木の絵', 字({ b64: 'AAAA', 型: 'image/png', 版: 'v' })) === true);
  見る('門: 絵日記の写真・デザイン帳の絵 の「無い」も写さない', f('絵日記/写真', 字({ 無: true })) === false && f('デザイン帳/絵', 字({ 無: true, わけ: '無い' })) === false);
  見る('門: 短く写す道は 今までどおり（一覧の「無い」は写す）', f('知識の書庫/木の中', 字({ 無: true, わけ: '棚が無い' })) === true && f('受け渡し箱/一覧', 字({ 行: [] })) === true);
  見る('門: 返事の絵 は 絵が入っている時だけ（前と同じ）', f('返事の絵/読む', 字({ 無: true, わけ: '絵が無い' })) === false && f('返事の絵/読む', 字({ 鍵: 'k', 型: 'image/webp', b64: 'AAAA' })) === true);
}
if (!process.env.CHROMIUM) { console.log('（CHROMIUM がないので画面は飛ばした）'); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0); }
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.mp3': 'audio/mpeg' };
const 絵 = fs.readFileSync(path.join(根, 'chat-koe', '絵', 'セツナ', '立ち_元の色.webp')).toString('base64');
const 今 = Date.now(), 道 = '../作品箱/イラスト/漫画の絵/カラーの4コマ/4コマ_あとで読む_愛莉.png';
const 文 = '【4コマ1本ができたよ】\n\n![あとで読む](' + 道 + ')\n\n題は「あとで読む」だよ';
(async () => {
  const { chromium } = require('playwright'), b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  const 端末 = async (名, 行の時, 門) => {
    const ctx = await b.newContext({ viewport: { width: 390, height: 800 }, serviceWorkers: 'block', hasTouch: true });
    await ctx.addInitScript(行々 => { const k = 'チャットと声/話の帳/行々'; if (!localStorage.getItem(k)) { localStorage.setItem(k, JSON.stringify(行々)); localStorage.setItem('チャットと声/チャット/写しから', JSON.stringify(Date.now())); localStorage.setItem('チャットと声/チャット/絵の埋め', '1'); } },
      [{ id: 'tegami0', だれ: '愛莉', 文: 文, 時: 行の時, 道: '手紙', 状態: '', 手紙: '', 裏: false, 部屋: '開発' }]);
    await ctx.route(/.*/, async r => {
      const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname), 体 = r.request().postData() || '';
      if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
      if (道 === '/_kotae') return r.fulfill({ json: { 値: {}, 答え: [], 行々: [], 今: Date.now() } });
      if (道 === '/_saki') {
        const する = u.searchParams.get('塊') + '/' + u.searchParams.get('する'), d = JSON.parse(体 || 'null') || {}, 新 = /[?&](?:新|shin|new)=/.test(u.search) || u.searchParams.has('新');
        if (する === '根幹/引き出しの写し') return r.fulfill({ json: { 印: 'i', 行: [], つなぎ先: [], 見張り: 1000 } });
        if (する === '知識の書庫/木の絵') {
          門.聞.push({ 道: (d.道 || []).join('/'), 根: d.根, 問: u.search }); await new Promise(ok => setTimeout(ok, 150));
          // にせの門の写し: 門.写しに無い = true の間、聞き直し（新）でない問いには「無い」を返す（前の門に残った「無い」の写しのつもり）
          if (!門.届いた) return r.fulfill({ json: { 無: true, わけ: '絵が無い（4コマ_あとで読む_愛莉.png）' } });
          return r.fulfill({ json: { b64: 絵, 型: 'image/webp', 版: 'v1' } });
        }
        if (/^知識の書庫\//.test(する)) return r.fulfill({ json: する === '知識の書庫/木の中' ? { 中: [] } : { 無: true, わけ: '試し' } });
        return r.fulfill({ status: 502, json: { わけ: '試し' } });
      }
      if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
      let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
    });
    const p = await ctx.newPage(); p.setDefaultTimeout(6000); const 誤 = []; p.on('pageerror', e => 誤.push(String(e).slice(0, 300)));
    await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(2600);
    await p.evaluate(() => { if (!document.documentElement.hasAttribute('data-話す')) { const e = document.querySelector('.土台-灯'); if (e) e.click(); } }); await p.waitForTimeout(500); await p.evaluate(() => { const f = [...document.querySelectorAll('.土台-札')].find(e => /チャット/.test(e.textContent)); if (f) f.click(); }); await p.waitForTimeout(300); if (!(await p.locator('.awa-文:visible').count())) await p.evaluate(() => { const e = document.querySelector('.ch-部屋の行[data-部屋="愛莉"]'); if (e) e.click(); }); await p.waitForTimeout(1500);
    const 幕 = () => p.evaluate(() => { const m = document.querySelector('.部-見る'); if (!m) return null; const i = m.querySelector('img'), s = m.querySelector('.部-見る-様'); return { 絵: !!i.getAttribute('src') && i.naturalWidth > 0, 様: s && !s.hidden ? s.innerText.replace(/\s+/g, ' ') : '' }; });
    const 札 = () => p.evaluate(() => { const c = [...document.querySelectorAll('.awa-絵の札')].find(e => e.offsetParent); return c ? { 字: c.textContent.trim(), 小: !!c.querySelector('[data-絵="1"]') } : null; });
    const 写す = async n => { if (先) await p.screenshot({ path: path.join(先, '手紙の絵_' + 名 + '_' + n + '.png') }); };
    return { ctx, p, 誤, 幕, 札, 写す };
  };
  // ---------- A: 新しい返事（2分前）。絵はまだ届いていない → 押して待つ → 届く
  { const 門 = { 聞: [], 届いた: false }, A = await 端末('新しい返事', 今 - 2 * 60e3, 門), p = A.p;
    const 字 = await p.evaluate(() => [...document.querySelectorAll('.awa-文')].filter(e => e.offsetParent).map(e => e.innerText).join('\n'));
    見る('文: ![名](道) は 【名】 で出る（「!」が残らない）', /【あとで読む】/.test(字) && !/[!！]\s*【あとで読む】/.test(字) && !/作品箱/.test(字), 字);
    let t = await A.札(); 見る('絵の札が出る（名前つき）', !!t && /4コマ_あとで読む_愛莉\.png/.test(t.字), t);
    見る('はじめの問いは 作品箱の棚の道で聞く', 門.聞.length >= 1 && 門.聞.every(x => /イラスト\/漫画の絵\/カラーの4コマ\/4コマ_あとで読む_愛莉\.png$/.test(x.道)), 門.聞);
    const 数0 = 門.聞.length; await p.locator('.awa-絵の札:visible').first().click(); await p.waitForTimeout(1800); let m = await A.幕(); await A.写す('1待つ');
    見る('押すと「まだ届いていないみたい」と出る（開けなかったよ とは言わない）', !!m && !m.絵 && /まだ届いていない/.test(m.様) && !/開けなかった/.test(m.様), m);
    見る('待っている間も もう一度・ドライブで見る は押せる', !!m && /もう一度/.test(m.様) && /ドライブで見る/.test(m.様), m);
    見る('「無い」と言われたら、写しを通さずに もう1回 宿に聞く', 門.聞.length >= 数0 + 2, 門.聞.slice(数0));
    門.届いた = true; await p.waitForTimeout(24000); m = await A.幕(); await A.写す('2届いた');
    見る('届いたら、押し直さなくても 絵が出る（20秒ごとに見に行く）', !!m && m.絵 && !m.様, m);
    await p.locator('.部-見る-閉').click().catch(() => { }); await p.waitForTimeout(400);
    const 数1 = 門.聞.length; await p.locator('.awa-絵の札:visible').first().click(); await p.waitForTimeout(900); m = await A.幕();
    見る('2回目に押すと、宿に聞かずに すぐ出る（端末の絵の倉から）', !!m && m.絵 && 門.聞.length <= 数1 + 1, [m, 門.聞.length - 数1]);
    await p.locator('.部-見る-閉').click().catch(() => { });
    const 配 = await p.evaluate(() => { const m = /⚠ 配線[^\n]{0,300}/.exec(document.body.innerText); return m ? m[0] : ''; }); 見る('まちがいなし・⚠ 配線 なし', !A.誤.length && !配, [A.誤, 配]); await A.ctx.close(); }
  // ---------- B: 新しい返事。押さずに置いておく → 札の小さな絵が あとで付く（45秒あとの取り直し）
  { const 門 = { 聞: [], 届いた: false }, B = await 端末('札の小さな絵', 今 - 60e3, 門), p = B.p; await p.waitForTimeout(3000);
    let t = await B.札(); 見る('届く前: 札は 🖼 の印のまま', !!t && !t.小, t);
    門.届いた = true; await p.waitForTimeout(56000); t = await B.札(); await B.写す('1札');
    見る('届いたあと: 押さなくても 札に小さな絵が付く（45秒あとに取り直す）', !!t && t.小, [t, 門.聞.length]);
    const 数 = 門.聞.length; await p.locator('.awa-絵の札:visible').first().click(); await p.waitForTimeout(900); const m = await B.幕();
    見る('そのあと押すと すぐ出る', !!m && m.絵 && 門.聞.length <= 数 + 1, [m, 門.聞.length - 数]);
    見る('まちがいなし', !B.誤.length, B.誤); await B.ctx.close(); }
  // ---------- C: 古い返事（3時間前）で絵が無い → 今までどおり
  { const 門 = { 聞: [], 届いた: false }, C = await 端末('古い返事', 今 - 3 * 3600e3, 門), p = C.p;
    await p.evaluate(() => { const e = [...document.querySelectorAll('.awa-絵の札')].find(e => e.offsetParent); if (e) e.scrollIntoView({ block: 'center' }); }); await p.waitForTimeout(1500);
    await p.locator('.awa-絵の札:visible').first().click(); await p.waitForTimeout(1800); let m = await C.幕();
    見る('古い返事の絵が無い時は 今までどおり「開けなかったよ（絵が無い…）」と もう一度', !!m && !m.絵 && /開けなかったよ（絵が無い/.test(m.様) && /もう一度/.test(m.様), m);
    const 数 = 門.聞.length; await p.waitForTimeout(22000); 見る('古い返事では 勝手に聞き直さない', 門.聞.length === 数, 門.聞.length - 数);
    門.届いた = true; await p.locator('.部-見る-様 button', { hasText: 'もう一度' }).first().click(); await p.waitForTimeout(1500); m = await C.幕();
    見る('もう一度 で出る', !!m && m.絵, m); 見る('まちがいなし', !C.誤.length, C.誤); await C.ctx.close(); }
  await b.close(); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.log('❌ 試しが止まった ← ' + String(e && e.stack || e).slice(0, 600)); process.exit(1); });
