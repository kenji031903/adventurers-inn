// 宿（chat-koe）の通しの試し + 戻り止め。使い方:  node chat-koe/試し/通しの試し.js   （Playwright が要る。NODE_PATH に npm root -g を入れる）
// ・自分で小さな静的サーバーを立て（外には出ない・本物の鍵は使わない）、見本の宿（🧪 見本）でチャットを動かして確かめる
// ・通し: 読み込み・チャットを開く・送る→受け取る・添付・マイク/声のボタン・モード(MAX/API/セツナ)とキャラの切りかえ・版の一致・小窓の橋
// ・戻り止め(頼み12-3): 愛莉の泡の字 16px・待ち中の字が薄すぎない
// ・戻り止め(頼み12-4): 🔊 もう一度で、読んでいる文だけ data-今 / 読み終えた文は data-読んだ になり、読み終えたら元の1つの文に戻る
// 1つでも落ちたら終了コード 1（出さない合図）
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const 根 = path.resolve(__dirname, '..', '..');
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webmanifest': 'application/json' };
const 鯖 = http.createServer((q, s) => {
  let f = path.join(根, decodeURIComponent(q.url.split('?')[0]));
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { s.statusCode = 404; return s.end(); }
  s.setHeader('Content-Type', 型[path.extname(f)] || 'application/octet-stream'); s.end(fs.readFileSync(f));
});
const 結果 = [];
function 見る(名, ok, 補) { 結果.push({ 名, ok: !!ok }); console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : '  ← ' + (補 || ''))); }

(async () => {
  await new Promise(r => 鯖.listen(0, r));
  const 口 = 'http://localhost:' + 鯖.address().port + '/chat-koe/';
  const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM, args: ['--no-sandbox', '--no-zygote'] } : {});
  for (const [幅名, w, h] of [['スマホ幅', 390, 800], ['パソコン幅', 1280, 800]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h } });
    // 端末の声の代わり（鳴らさず、こちらの合図で 区切り を出す）
    await ctx.addInitScript(() => {
      window.__声 = { 今: null };
      const ss = { speaking: false, speak(u) { window.__声.今 = u; this.speaking = true; }, cancel() { const u = window.__声.今; window.__声.今 = null; this.speaking = false; if (u && u.onend) setTimeout(u.onend, 0); }, getVoices() { return []; }, onvoiceschanged: null, addEventListener() { }, removeEventListener() { } };
      Object.defineProperty(window, 'speechSynthesis', { value: ss, configurable: true });
      window.SpeechSynthesisUtterance = function (t) { this.text = t; };
    });
    const p = await ctx.newPage(); const 誤 = [];
    p.on('pageerror', e => 誤.push(String(e)));
    await p.goto(口); await p.waitForTimeout(2000);
    見る(幅名 + ' 読み込み（エラーなし）', 誤.length === 0, 誤.join(' | '));

    // 版の一致（版.json と index.html の この版）
    const 版j = JSON.parse(fs.readFileSync(path.join(根, 'chat-koe', '版.json'), 'utf8')).版;
    const 版h = (fs.readFileSync(path.join(根, 'chat-koe', 'index.html'), 'utf8').match(/この版\s*=\s*'([^']+)'/) || [])[1];
    見る(幅名 + ' 版.json と index.html の版が同じ', 版j && 版j === 版h, 版j + ' / ' + 版h);

    // チャットを開く・送る→受け取る
    await p.click('.土台-灯'); await p.waitForTimeout(1000);
    // （頼み67）入力欄はみんなの部屋にもあって、見えている欄が最初とは限らない。見えているものだけを使う
    const 見え = s => p.locator(s + ':visible').first();
    // 今の宿は 部屋の一覧（🗨 チャットの形）から始まる。💬 チャットの札 → 愛莉 を押してから（12-22: 前の MAX の札は今の形では隠れている）
    await p.evaluate(() => { const f = [...document.querySelectorAll('.土台-札')].find(e => /チャット/.test(e.textContent)); if (f) f.click(); }); await p.waitForTimeout(400);
    if (await 見え('.ch-部屋の行[data-部屋="愛莉"]').count()) await 見え('.ch-部屋の行[data-部屋="愛莉"]').click(); await p.waitForTimeout(1200);
    見る(幅名 + ' チャットが開く（入力欄）', await 見え('.nyu-欄').count());
    await 見え('.nyu-欄').fill('通しの試し: 今日の予定を教えて'); await 見え('.nyu-送').click(); await p.waitForTimeout(2500);
    見る(幅名 + ' 送ると自分の泡が出る', await p.$('.awa[data-だれ=自分]'));
    const 返事 = await p.$$('.awa[data-だれ="相手"]');
    見る(幅名 + ' 受け取ると相手（愛莉）の泡が出る', 返事.length >= 1, '数=' + 返事.length);

    // 添付: ファイルを付けると札が出る
    見る(幅名 + ' 添付ボタンがある', await 見え('.nyu-荷').count());
    // 見えている欄と同じ枠にある input file（みんなの部屋の入力欄の input を掴まない）
    const 入口 = await p.evaluateHandle(() => { const 欄 = [...document.querySelectorAll('.nyu-欄')].find(e => e.offsetParent !== null); for (let e = 欄; e; e = e.parentElement) { const i = e.querySelector('input[type=file]'); if (i) return i; } return null; });
    const 入口あり = !!入口.asElement(); 見る(幅名 + ' 添付の入口（input file）がある', 入口あり);
    if (入口あり) { await 入口.asElement().setInputFiles({ name: '試し.txt', mimeType: 'text/plain', buffer: Buffer.from('試し') }); await p.waitForTimeout(800); }
    見る(幅名 + ' 添付すると札が出る', await p.evaluate(() => /試し\.txt/.test(document.body.innerText)));

    // 戻り止め 頼み67（写真が送れない）: 大きい荷（動画）を付けると、宿の 荷の上げ口 へ「上げid 付きの欠片」（番は0から・全部・b64・手紙は20000字以内）で上がり、荷の札になる。
    //   前の版は {名前,型,大きさ,元} を送って Drive の上げ口URLを待っていた（宿はその約束を受けない）。小さな合成の動画っぽい荷だけを使う（個人の写真は使わない）
    if (入口あり) {
      const 欠片数 = 2, 生 = 3145728;
      await p.evaluate(() => { window.__上げ控え = []; });
      await 入口.asElement().setInputFiles({ name: '合成.mp4', mimeType: 'video/mp4', buffer: Buffer.alloc(生 * (欠片数 - 1) + 500, 7) });
      await p.waitForTimeout(2500);
      const 控 = await p.evaluate(() => window.__上げ控え || []);
      見る(幅名 + ' 戻り止め67: 大きい荷が 荷の上げ口 へ ' + 欠片数 + ' 欠片で上がる', 控.length === 欠片数, '欠片数=' + 控.length);
      見る(幅名 + ' 戻り止め67: 欠片は 上げid（英数8〜40字）・番0から順・全部=' + 欠片数 + '・b64あり', 控.length > 0 && 控.every((c, i) => /^[A-Za-z0-9]{8,40}$/.test(c.上げid) && c.上げid === 控[0].上げid && c.番 === i && c.全部 === 欠片数 && c.b64の字 > 0), JSON.stringify(控.map(c => [c.上げid, c.番, c.全部])));
      見る(幅名 + ' 戻り止め67: 1通の字数が宿の入口が通す 4200000字 以内', 控.length > 0 && 控.every(c => c.字 <= 4200000), JSON.stringify(控.map(c => c.字)));
      見る(幅名 + ' 戻り止め67: 上がった荷の札（☁ 合成.mp4）が出る', await p.evaluate(() => /☁ 合成\.mp4/.test(document.body.innerText)));
      // 大きすぎる荷（約251MB超: 3MB×80切れ）は上げずに断る（欠片を1つも送らない）
      await p.evaluate(() => { window.__上げ控え = []; });
      await 入口.asElement().setInputFiles((() => { const f = path.join(require('os').tmpdir(), '大きすぎ試し.mp4'); fs.writeFileSync(f, Buffer.alloc(253e6, 7)); return f; })() );
      await p.waitForTimeout(1200);
      見る(幅名 + ' 戻り止め67: 上限を超える荷は断って欠片を送らない', (await p.evaluate(() => (window.__上げ控え || []).length)) === 0 && await p.evaluate(() => !/☁ 大きすぎ/.test(document.body.innerText)));
    }

    // 戻り止め 頼み76（写真の画質）: 大きめの写真（3000x1500）は長辺2560で上がる（以前は1280・画質0.7で潰れていた）
    if (入口あり) {
      const 大写真 = await p.evaluate(async () => { const c = document.createElement('canvas'); c.width = 3000; c.height = 1500; const g = c.getContext('2d'); for (let i = 0; i < 60; i++) { g.fillStyle = 'hsl(' + (i * 37 % 360) + ',70%,55%)'; g.fillRect(i * 50, (i % 5) * 300, 80, 300); } const b = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.92)); const u = new Uint8Array(await b.arrayBuffer()); let t = ''; for (let i = 0; i < u.length; i += 8192) t += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(t); });
      await p.evaluate(() => { window.__上げ控え = []; });
      await 入口.asElement().setInputFiles({ name: '大写真.jpg', mimeType: 'image/jpeg', buffer: Buffer.from(大写真, 'base64') });
      await p.waitForTimeout(1500);
      await 見え('.nyu-送').click(); await p.waitForTimeout(3500);
      const 控76 = await p.evaluate(() => (window.__上げ控え || []).filter(c => c.b64));
      let 長辺 = 0;
      if (控76.length) { 長辺 = await p.evaluate(async (b) => { const im = new Image(); im.src = 'data:image/jpeg;base64,' + b; await im.decode(); return Math.max(im.naturalWidth, im.naturalHeight); }, 控76.map(c => c.b64).join('')); }
      見る(幅名 + ' 戻り止め76: 大きめの写真は長辺2000以上で上がる（潰さない）', 長辺 >= 2000, '長辺=' + 長辺 + ' 欠片=' + 控76.length);
    }

    // マイク・声で話す
    見る(幅名 + ' マイク（声で書く）と 声で話す のボタンがある', (await p.$('.nyu-マ')) && (await p.$('.nyu-会')));

    // モードとキャラの切りかえ
    const 先 = await p.$$('.ch-先');
    見る(幅名 + ' モード切りかえ（MAX/API/セツナ）のボタンが3つ以上', 先.length >= 3, '数=' + 先.length);
    const 名前 = async () => p.evaluate(() => (document.querySelector('.土台-話す') || document.body).innerText.slice(0, 60).replace(/\s+/g, ' '));
    const 前 = await p.evaluate(() => [...document.querySelectorAll('.ch-先')].map(e => e.className + (e.getAttribute('aria-pressed') || e.getAttribute('data-今') || '')).join('|'));
    if (先.length >= 3) { await 先[2].evaluate(e => e.click()); await p.waitForTimeout(700); await 先[0].evaluate(e => e.click()); await p.waitForTimeout(700); }
    const 後 = await p.evaluate(() => [...document.querySelectorAll('.ch-先')].map(e => e.className + (e.getAttribute('aria-pressed') || e.getAttribute('data-今') || '')).join('|'));
    見る(幅名 + ' 切りかえてももどせる（エラーなし）', 誤.length === 0 && 前 === 後, 誤.join(' | ') + ' ' + 前 + ' / ' + 後);

    // 小窓の橋
    見る(幅名 + ' 小窓の橋が読み込まれている', await p.evaluate(() => window.土台 && window.土台.様子().塊.some(b => b.名前 === '小窓の橋')));

    // 戻り止め 頼み94: 配線のまちがいが0（帳面と荷札の版・進捗の 済 の宣言）・📲 小窓を入れる が ⚙ 宿のこと とマスコットのメニューにある（ブラウザのとき）
    const 配 = await p.evaluate(() => window.土台.様子().まちがい.map(m => JSON.stringify(m)).slice(0, 5));
    見る(幅名 + ' 戻り止め94: 配線のまちがいが0', 配.length === 0, 配.join(' | '));
    const 窓ボタン = await p.evaluate(() => { const 札 = [...document.querySelectorAll('.土台-メニューの品')].some(e => /小窓を入れる/.test(e.textContent)); const 段 = [...document.querySelectorAll('[data-段="宿のこと"] button')].some(e => /小窓を入れる/.test(e.textContent)); return { 札, 段 }; });
    見る(幅名 + ' 戻り止め94: 小窓を入れる がメニューの品と設定の宿のことにある', 窓ボタン.札 || 窓ボタン.段, JSON.stringify(窓ボタン));

    // 戻り止め 頼み12-3: 愛莉の泡の字
    const 見た目 = await p.evaluate(() => { const e = document.querySelector('.awa[data-だれ="相手"] .awa-文'); const cs = getComputedStyle(e.parentNode); return { 字: cs.fontSize, 行: parseFloat(cs.lineHeight) / parseFloat(cs.fontSize) }; });
    見る(幅名 + ' 戻り止め12-3: 愛莉の泡の字が16px以上・行間1.6以上', parseFloat(見た目.字) >= 16 && 見た目.行 >= 1.6, JSON.stringify(見た目));
    const 待ち色 = await p.evaluate(() => { const d = document.createElement('div'); d.className = 'awa'; d.setAttribute('data-だれ', '相手'); d.setAttribute('data-待ち', '1'); d.innerHTML = '<div class="awa-文">待ち</div>'; document.querySelector('.awa').parentNode.appendChild(d); const c = getComputedStyle(d.querySelector('.awa-文')).color; d.remove(); return c; });
    見る(幅名 + ' 戻り止め12-3: 待ち中の字が薄すぎない（#9a8462 でない）', 待ち色 !== 'rgb(154, 132, 98)', 待ち色);

    // 戻り止め 頼み12-4: 🔊 もう一度 → 読んでいる文が光る
    if (await 見え('.ch-部屋の行[data-部屋="愛莉"]').count()) { await 見え('.ch-部屋の行[data-部屋="愛莉"]').click(); await p.waitForTimeout(600); }
    // 部屋がいくつもあるので、見えている相手の泡を1つ選んで印を付ける（1223-2218 から早い返事は1文だけなので、2文以上の泡を選ぶ）
    await p.evaluate(() => { const e = [...document.querySelectorAll('.awa-行[data-だれ="相手"]')].find(e => e.offsetParent && e.querySelector('.awa-声') && (e.querySelector('.awa-文').textContent.match(/[^。！？!?\n]+[。！？!?]*\n*|\n+/g) || []).length >= 2); if (e) e.setAttribute('data-試す', ''); });
    const 本 = await p.$('[data-試す] .awa-文');
    const 元の文 = await 本.evaluate(e => e.textContent);
    const 文の数 = (元の文.match(/[^。！？!?\n]+[。！？!?]*\n*|\n+/g) || []).length;
    見る(幅名 + ' 戻り止め12-4: 試す泡が2文以上', 文の数 >= 2, '文の数=' + 文の数);
    await p.click('[data-試す] .awa-声'); await p.waitForTimeout(400);
    await p.evaluate(() => { const u = window.__声.今; if (u) u.onboundary({ charIndex: 0 }); });
    const 状1 = await p.evaluate(() => { const l = [...document.querySelectorAll('.awa-区')]; return { 数: l.length, 今: l.findIndex(e => e.hasAttribute('data-今')), 読んだ: l.filter(e => e.hasAttribute('data-読んだ')).length, 読み中: !!document.querySelector('.awa-文[data-読み中]') }; });
    見る(幅名 + ' 戻り止め12-4: 読みはじめは1文目が data-今', 状1.数 === 文の数 && 状1.今 === 0 && 状1.読んだ === 0 && 状1.読み中, JSON.stringify(状1));
    const 二文目の頭 = 元の文.indexOf((元の文.match(/[^。！？!?\n]+[。！？!?]*\n*|\n+/g) || [])[1]);
    await p.evaluate(n => { const u = window.__声.今; if (u) u.onboundary({ charIndex: n }); }, 二文目の頭);
    const 状2 = await p.evaluate(() => { const l = [...document.querySelectorAll('.awa-区')]; return { 今: l.findIndex(e => e.hasAttribute('data-今')), 読んだ: l.filter(e => e.hasAttribute('data-読んだ')).length }; });
    見る(幅名 + ' 戻り止め12-4: 区切りが2文目に進むと data-今 が2文目・1文目が data-読んだ', 状2.今 === 1 && 状2.読んだ === 1, JSON.stringify(状2));
    const 色 = await p.evaluate(() => { const e = document.querySelector('.awa-区[data-今]'); return e && getComputedStyle(e).backgroundColor; });
    見る(幅名 + ' 戻り止め12-4: 今の文の地の色がつく', 色 && 色 !== 'rgba(0, 0, 0, 0)', 色);
    await p.evaluate(() => { const u = window.__声.今; window.__声.今 = null; if (u && u.onend) u.onend(); });
    await p.waitForTimeout(6800);
    const 後状 = await p.evaluate(() => ({ 区: document.querySelectorAll('.awa-区').length, 文: document.querySelector('[data-試す] .awa-文').textContent }));
    見る(幅名 + ' 戻り止め12-4: 読み終えたら元の1つの文に戻り、文字は変わらない', 後状.区 === 0 && 後状.文 === 元の文, JSON.stringify({ 区: 後状.区 }));
    見る(幅名 + ' 最後までエラーなし', 誤.length === 0, 誤.join(' | '));
    await ctx.close();
  }
  await b.close(); 鯖.close();
  const 落ち = 結果.filter(x => !x.ok);
  console.log('\n' + (落ち.length ? '❌ 落ちた ' + 落ち.length + ' 件 / 全 ' + 結果.length + ' 件 → 出さない' : '✅ 全 ' + 結果.length + ' 件 通った'));
  process.exit(落ち.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
