// 読めない時の試し（12-24 セツナ）。けんじ「宿全体を見てみて！」
//   使い方: NODE_PATH=… CHROMIUM=<ブラウザ> node chat-koe/試し/読めない時の試し.js [言葉|前|朝|占|字]（なしなら全部）
// ・見る所: つながらない・枠切れ・宿の不調・空 を別の言葉で言う／生の英語を出さない／「読めない」を「無い」と言わない／前に見た分はそれと分かるように出す／
//   裏で先に読んだ後に開いても 朝の一枚 が真っ白にならない／占いの帳を、まだ読めていない端末が上書きしない
// ・本物の宿・門・鍵には触らない（中身は全部作り物）
const fs = require('fs'), path = require('path'), { chromium } = require('playwright'), 根 = path.resolve(__dirname, '..', '..');
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml' };
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + String(JSON.stringify(補 === undefined ? '' : 補)).slice(0, 700))); };
const 今日 = new Date(Date.now() + 3 * 36e5).toISOString().slice(0, 10);
const 帳 = { at: 1000, sel: 'me', list: [{ id: 'me', self: true, name: '前の名', birth: '1990-01-02' }, { id: 'p1', name: '作り物の友', birth: '1991-03-04' }] };
const 答 = { '朝の作戦会議/今日': { date: 今日, events: [], tasks: { total: 0, items: [] }, dues: [] }, 'チャット/タスクを見る': { タスク: [{ id: 't1', 題: '作り物のタスク' }] }, '受け渡し箱/一覧': { 品: [{ id: 'u1', 名前: '作り物.txt', 型: 'text/plain', 大きさ: 9, 更新: Date.now() }], 全部: 1 }, 'カレンダー/やることの一覧': { 済: true, やること: [] }, '根幹/引き出しの質問': { 質問: [] }, '根幹/引き出しの写し': { 印: 'なし', 行: [], つなぎ先: [] }, '占い/帳を読む': { ok: true, data: 帳 } };
const 英 = /Exceeded|Durable|Failed to fetch|TypeError|NetworkError|門で止まった|undefined|\[object/;
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox', '--no-zygote'] });
  async function 宿(止) {
    const c = await b.newContext({ viewport: { width: 390, height: 800 }, hasTouch: true, isMobile: true, serviceWorkers: 'block', locale: 'ja-JP', timezoneId: 'Asia/Tokyo' }), st = { 止, 呼: [] };
    await c.addInitScript(() => { try { localStorage.setItem('チャットと声/鍵', JSON.stringify('tameshi-no-kagi-dake-0000')); } catch (e) { } });
    await c.route(/.*/, async r => {
      const q = r.request(), u = new URL(q.url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname);
      if (道.startsWith('/_')) {
        const 組 = 道 === '/_saki' ? u.searchParams.get('塊') + '/' + u.searchParams.get('する') : 道; let 体 = null; try { 体 = JSON.parse(q.postData() || 'null'); } catch (e) { } st.呼.push([組, 体]);
        if (st.止 === '切') return r.abort('internetdisconnected');
        if (st.止 === '壊') return r.fulfill({ status: 500, contentType: 'text/html', body: '<title>Worker threw exception</title>' });
        if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
        if (st.止 === '枠') return r.fulfill({ status: 502, json: { わけ: '門で止まった（倉: Exceeded allowed rows read in Durable Objects free tier.）', 門: true } });
        if (道 === '/_saki') return r.fulfill(答[組] ? { json: 答[組] } : { status: 502, json: { わけ: '宿 404' } });
        if (道 === '/_kotae') return r.fulfill({ json: 体 && 体.話 ? { 行々: [], 今: Date.now() } : { 値: {}, 答え: [], 帳: [], 今: Date.now() } });
        return r.fulfill({ status: 404, json: { わけ: '試し' } });
      }
      let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' });
      let 中 = fs.readFileSync(f); if (f.endsWith('裏の掲示板.js')) 中 = 中.toString().replace('}, function (道具) {', '}, function (道具) { window.__画 = 道具.画面;');
      return r.fulfill({ body: 中, contentType: 型[path.extname(f)] || 'application/octet-stream' }).catch(() => { });
    });
    const 開く = async () => { const p = await c.newPage(); p.誤 = []; p.on('pageerror', e => p.誤.push(String(e))); await p.goto('https://yado.test/chat-koe/'); await p.waitForFunction(() => window.__画 && document.querySelector('.土台-灯'), null, { timeout: 60000 }); await p.waitForTimeout(1500); return p; };
    return { c, st, 開く };
  }
  const 頁 = async (p, n, 待) => { await p.evaluate(n => { [...document.querySelectorAll('.wk-閉')].filter(e => e.offsetParent).forEach(e => e.click()); __画.ページを見せる(n); }, n); await p.waitForTimeout(待 || 1500); return p.evaluate(n => { const e = document.querySelector('.土台-ページ[data-ページ="' + n + '"]'); return e.innerText + [...e.querySelectorAll('*')].filter(x => x.shadowRoot).map(x => [...x.shadowRoot.children].filter(k => !/^(STYLE|LINK)$/.test(k.tagName)).map(k => k.innerText).join('\n')).join('\n'); }, n); };
  const 言葉 = { 切: /つながらないみたい|電波が届いていない/, 枠: /今日の無料の分を使い切った/, 壊: /宿のサーバーが、今うまく動いていない/ };
  const 組 = process.argv.slice(2).find(a => a !== '-') || '', する = n => !組 || 組 === n;
  if (する('言葉')) for (const 止 of ['切', '枠', '壊']) {
    const y = await 宿(止), p = await y.開く(), 質 = await 頁(p, '質問箱', 8000), で = await 頁(p, 'できたもの', 8000), 話 = await 頁(p, 'チャット', 1000);
    見る(止 + ': 質問箱は わけを言い、「ないよ」と言わない', 言葉[止].test(質) && /消えたわけじゃない/.test(質) && !/今やることは、ないよ/.test(質), 質);
    見る(止 + ': できたものは「読めなかった」と言い、「まだない」と言わない', 言葉[止].test(で) && !/まだ(何も)?ない/.test(で), で);
    見る(止 + ': チャットの一覧は「まだ話していない」と言わない', 言葉[止].test(話) && !/まだ話していないよ/.test(話), 話);
    見る(止 + ': 生の英語や中の言葉を出さない・まちがい0', !英.test(質 + で + 話) && !p.誤.length, p.誤); await y.c.close();
  }
  if (する('前')) { // 前に見た分
    const y = await 宿('元気'); let p = await y.開く(); const 前 = await 頁(p, 'できたもの', 2500); 見る('元気: できたものが出る', /作り物のタスク/.test(前) && /作り物\.txt/.test(前), 前);
    y.st.止 = '枠'; await p.close(); p = await y.開く(); const 後 = await 頁(p, 'できたもの', 8000); 見る('枠切れでも前の中身を出して「前に見た分」と言う', /作り物のタスク/.test(後) && /作り物\.txt/.test(後) && /前に見た分/.test(後) && 言葉.枠.test(後), 後); await y.c.close();
  }
  if (する('朝')) { // 朝の一枚: 裏の先読み（6秒）が済んだ後に開く
    const y = await 宿('元気'), p = await y.開く(); await p.waitForTimeout(9000); const 朝 = await 頁(p, '朝の作戦会議', 1500); 見る('朝の一枚: 先読みの後に開いても真っ白にならない', /朝の一枚[\s\S]*月[\s\S]*日/.test(朝.replace('🌅 朝の一枚', '')), 朝); await y.c.close();
  }
  if (する('占')) { // 占い: まだ帳を読めていない端末で書いても、宿の帳を消さない
    const y = await 宿('枠'), p = await y.開く(); let 占 = await 頁(p, '占い', 9000); 見る('占い: 読めていない時は「はじめまして」と言わない', /まだ宿から読めていない/.test(占) && !/はじめまして/.test(占), 占);
    await p.fill('[data-fort=edit] [name=name]', '新しい名'); await p.fill('[data-fort=edit] [name=birth]', '1990-01-02'); await p.click('[data-fort=edit] button.fort-fbtn:last-child'); await p.waitForTimeout(800);
    const しまう = () => y.st.呼.filter(a => /^占い\//.test(a[0]) && a[0] !== '占い/帳を読む'); 見る('占い: 読めるまでは宿へしまわない', しまう().length === 0, しまう());
    y.st.止 = '元気'; await 頁(p, 'できたもの', 500); await 頁(p, '占い', 4000); const s = JSON.stringify(しまう()); 見る('占い: つながったら、前の人を残して合わせる', /作り物の友/.test(s) && /新しい名/.test(s), s);
    const 端 = await p.evaluate(() => Object.keys(localStorage).map(k => localStorage.getItem(k)).join('\n')); 見る('占い: 端末の帳にも両方ある', /作り物の友/.test(端) && /新しい名/.test(端)); 見る('占い: まちがい0', !p.誤.length, p.誤); await y.c.close();
  }
  if (する('字')) { // わけの言葉: 門と口の返す字を、そのまま通す物・言いかえる物に分ける（土台から切り出して動かす）
    const 土 = fs.readFileSync(path.join(根, 'chat-koe', '土台.js'), 'utf8'), 始 = 土.indexOf('  var わけの表 = ['), 終 = 土.indexOf('  function わけを直す(e)'), 言 = new Function('navigator', 土.slice(始, 終) + '; return わけの言葉;')({ onLine: true });
    const 門の字 = (/const 満ちた字 = '([^']+)'/.exec(fs.readFileSync(path.join(根, 'yado-gate.js'), 'utf8')) || [])[1];
    [['門 502（' + 門の字 + '）', 門の字, '枠'], ['サーバー 502（門で止まった（倉: Exceeded allowed rows read in Durable Objects free tier.））', 門の字, '枠'], [門の字, 門の字, ''], ['門 429（今日は倉をたくさん使ったので、写しはお休み（朝9時に戻る））', '今日は倉をたくさん使ったので、写しはお休み（朝9時に戻る）', '枠'], ['門 413（大きすぎる）', '大きすぎる', '断り'], ['門 502（きょうの絵の分は使い切り（30枚）。朝9時に戻るよ）', 'きょうの絵の分は使い切り（30枚）。朝9時に戻るよ', '枠'], ['サーバー 500', '宿のサーバーが、今うまく動いていないみたい・番号 500', '不調'], ['門 502（門で止まった（TypeError: x is not a function））', '宿のサーバーが、今うまく動いていないみたい・番号 502', '不調'], ['時間切れ', null, '時間切れ'], ['本人確認が切れた', null, '本人確認'], ['まだ通していない', 'まだ通していない', '']]
      .forEach(([生, 待, 種]) => { const r = 言(生); 見る('言葉: ' + 生.slice(0, 40), r.種 === 種 && (待 === null || r.字 === 待) && !英.test(r.字), r); });
  }
  await b.close(); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.log('❌ 止まった', e); process.exit(1); });
