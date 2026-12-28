// 書庫の 名前で探す（索引の写し・札の形）と 動画の枠の小さな絵（知識の書庫 版31）の試し（12-28 セツナ）。使い方: NODE_PATH=… CHROMIUM=<ブラウザ> node chat-koe/試し/書庫のさがすの試し.js [写す先か -] [360|390|1280]
// ・にせの門だけ（本物の宿・鍵・書庫には触らない）。棚も索引も全部ここで作った物。動画は 宿の動く服の webm を借りる
// ・見る所: 名前が横に読める（1字ずつ縦に折れない）・道がはみ出さない／🔍 を押したら 門を待たずに探せる／2回目からは まるごと取らない・変わった所だけ足す／動画の枠に中身の1枚が出る（口が新しい時は まとめて、古い時は 端末で）・2回目は宿を呼ばない
const fs = require('fs'), path = require('path'), 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : '', 組 = process.argv[3] || '';
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + (補 === undefined ? '' : JSON.stringify(補)).slice(0, 700))); };
if (!process.env.CHROMIUM) { console.log('（CHROMIUM がないので飛ばした）'); process.exit(0); }
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.webmanifest': 'application/json' };
const 絵 = fs.readFileSync(path.join(根, 'apple-touch-icon.png')).toString('base64'), 待つ = ms => new Promise(ok => setTimeout(ok, ms));
const 服 = path.join(根, 'chat-koe/絵/動く服'), 動画 = fs.readFileSync(path.join(服, fs.readdirSync(服).filter(f => /\.webm$/.test(f)).sort((a, b) => fs.statSync(path.join(服, a)).size - fs.statSync(path.join(服, b)).size)[0]));
(async () => {
  const { chromium } = require('playwright'), b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox'] });
  const 深 = '宿を豪華にする/頼み1582_Q17_Q19の写し/After/冒険者の宿_本館_まえの形/とても長い名前の棚_どこまで続くのか分からないくらい長い棚の名前';
  const 本0 = [...Array(3000)].map((_, i) => ['資料室', '棚' + (i % 40) + '/中', 'ふつうの紙' + i + '.md', '本', '2026-11-' + String(1 + i % 28).padStart(2, '0') + ' 10:00']).concat([
    ['作品箱', 深, '個室_宝箱_360.png', '紙', '2026-12-20 10:00'], ['作品箱', 深, 'たからの箱をならべた時の宝の見え方をくらべるための とても長い名前の絵_その1_さいごのほうまで読めるか見る.png', '紙', '2026-12-19 10:00'],
    ['作品箱', 'a/b', 'takara_very_long_ascii_file_name_without_any_break_point_宝_0123456789_abcdefghijklmnopqrstuvwxyz.webp', '紙', '2026-12-18 10:00'], ['資料室', '', '宝の地図.md', '本', '2026-12-17 10:00'], ['作品箱', '', '宝物', '棚', '2026-12-16 10:00'], ['作品箱', '動画', '宝の踊り.webm', '紙', '2026-12-15 10:00']]);
  const 新紙 = ['資料室', '新しい棚', '宝くじの話.md', '本', '2026-12-28 10:00'], 動の棚 = [...Array(5)].map((_, i) => ({ 名: '122' + i + '-2154_dance' + i + '.webm', 種: '物', 更新: '2026-12-2' + (i < 2 ? 5 : 3) + ' 1' + i + ':00' }));
  const 棚々 = { 'w:now': [{ 名: '動画', 種: '棚', 更新: '2026-12-25 12:00' }], 'w:now/動画': 動の棚 };
  const 一幅 = async (幅, 口) => {
    const N = 幅 + '・' + 口 + 'の口: ', 門 = { 版: 1000, 遅さ: 60, 索引: [], 束: 0, 動: 0, 木の絵: 0 }, ctx = await b.newContext({ viewport: { width: 幅, height: 800 }, serviceWorkers: 'block', hasTouch: 幅 < 700 });
    await ctx.route(/.*/, async r => {
      const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname), 体 = r.request().postData() || '';
      if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
      if (道 === '/_kotae') {
        const d = JSON.parse(体 || '{}'); if (!d.索引) return r.fulfill({ json: { 値: null } }); if (d.新着) return r.fulfill({ json: { 本: [] } });
        let 種 = '全部', 答 = { 時: 門.版, 本: 門.版 === 1000 ? 本0 : 本0.concat([新紙]) }; if (d.軽く) { if (d.版 === 門.版) { 種 = '同じ'; 答 = { 同じ: true, 時: 門.版 }; } else if (d.版 === 1000) { 種 = '差'; 答 = { 時: 門.版, 差: [{ 前: 1000, 時: 門.版, 足: [新紙], 消: [['資料室', '', '宝の地図.md']] }] }; } else { 種 = 'まるごと'; 答 = { まるごと: true, 時: 門.版 }; } }
        門.索引.push(種); await 待つ(門.遅さ); return r.fulfill({ json: 答 });
      }
      if (道 === '/_saki') {
        const する = u.searchParams.get('塊') + '/' + u.searchParams.get('する'), d = JSON.parse(体 || 'null') || {}, k = [d.根].concat(d.道 || []).join('/');
        if (する === '知識の書庫/木の中') return r.fulfill({ json: { 中: 棚々[k] || [] } });
        if (する === '知識の書庫/木の絵') { 門.木の絵++; return r.fulfill({ json: { b64: 絵, 型: 'image/png' } }); }
        if (する === '書庫の小絵/読む') { 門.束++; const o = {}; if (口 === '新しい') (d.道々 || []).forEach(s => { o[s] = 'data:image/png;base64,' + 絵; }); return r.fulfill({ json: { 絵: o } }); }
        if (する === '書庫の動画/読む') { 門.動++; 門.今動 = (門.今動 || 0) + 1; 門.同時 = Math.max(門.同時 || 0, 門.今動); await 待つ(門.動遅 || 80); 門.今動--; const s = 動画.subarray(d.始め, d.始め + d.長さ); return r.fulfill({ json: { b64: s.toString('base64'), mime: 'video/webm', 全体: 動画.length, 次: -1, 版: '1:' + 動画.length } }); }
        return r.fulfill({ status: 502, json: { わけ: '試し' } });
      }
      if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
      let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
    });
    const p = await ctx.newPage(); p.setDefaultTimeout(6000); const 誤 = []; p.on('pageerror', e => 誤.push(String(e).slice(0, 300))); p.on('console', m => { if (/土台/.test(m.text())) 誤.push('console: ' + m.text().slice(0, 300)); });
    const 開く = async 札 => { await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(2300); await p.evaluate(() => document.querySelector('.土台-左の品[data-品="知識の書庫/知識の書庫"]').click()); await p.waitForTimeout(700); await p.locator('.sk .部-札', { hasText: 札 }).first().click(); };
    const 写す = async n => { if (先) await p.screenshot({ path: path.join(先, 'さがす_' + 幅 + '_' + 口 + '_' + n + '.png') }); };
    const さがす = 語 => p.evaluate(語 => { const i = document.querySelector('.sk-検索の欄'); i.value = 語; i.dispatchEvent(new Event('input')); }, 語);
    const 結果 = () => p.evaluate(() => [...document.querySelectorAll('.sk .部-一覧 .部-行')].map(e => { const 題 = e.querySelector('.部-行の題'), 下 = e.querySelector('.部-行の下'), r = e.getBoundingClientRect(), t = 題.getBoundingClientRect(), s = 下 && 下.getBoundingClientRect(); return { 名: 題.firstChild.textContent, 道: 下 ? 下.textContent : '', 高: Math.round(r.height), 題幅: t.width / r.width, 右: Math.max(t.right, s ? s.right : 0) - r.right, はみ: e.scrollWidth - e.clientWidth, 全道: e.title }; }));
    const 押して = () => p.evaluate(() => new Promise(ok => { const t = performance.now(); document.querySelector('.sk button[title*="名前で探す"],.sk button[aria-label*="名前で探す"]').click(); (function 見() { const e = [...document.querySelectorAll('.sk .sk-注')].find(x => /件から探せる/.test(x.textContent)); if (e || performance.now() - t > 5000) return ok(Math.round(performance.now() - t)); requestAnimationFrame(見); })(); }));
    if (口 === '新しい') {
      await 開く('資料室'); await p.waitForTimeout(1900); let ms = await 押して(); 見る(N + 'はじめての端末: 書庫を開いた裏で1回だけ まるごと取り、🔍 を押すとすぐ探せる（' + ms + 'ms）', ms < 400 && 門.索引.join() === '全部', [ms, 門.索引]);
      await さがす('宝'); await p.waitForTimeout(500); let v = await 結果(); await 写す('1宝');
      見る(N + '名前が横に読める（どの行も 題に幅の7割より多く・高さは低い）', v.length === 6 && v.every(x => x.題幅 > 0.7 && x.高 < (幅 < 700 ? 175 : 90)), v);
      見る(N + '道は名前の下で、枠からはみ出さない', v.every(x => x.道 && x.右 <= 0 && x.はみ <= 0), v.map(x => [x.道, x.右, x.はみ]));
      見る(N + '長い道は 頭・…・終わりの2つに縮める（全部は 指をのせると出る）', v.some(x => /^作品箱 › … › 冒険者の宿_本館_まえの形 › とても長い/.test(x.道) && /頼み1582/.test(x.全道)) && v.some(x => x.道 === '資料室'), v.map(x => x.道));
      // 2回目に宿を開いた時: 門が遅くても（2.5秒）端末の写しで探せる。門は 差だけ
      門.版 = 2000; 門.遅さ = 5000; 門.索引 = []; await 開く('資料室'); ms = await 押して(); 見る(N + '開き直してすぐ🔍: 門が5秒かかっても 端末の写しで すぐ探せる（' + ms + 'ms）', ms < 700, ms);
      await さがす('宝'); await p.waitForTimeout(400); v = await 結果(); 見る(N + '届く前は 写しの分', v.some(x => x.名 === '宝の地図') && !v.some(x => x.名 === '宝くじの話'), v.map(x => x.名));
      await p.waitForTimeout(5600); v = await 結果(); 見る(N + '届いたら 打った言葉のまま 変わった所だけ入れかわる・まるごとは取らない', !v.some(x => x.名 === '宝の地図') && v.some(x => x.名 === '宝くじの話') && 門.索引.join() === '差', [v.map(x => x.名), 門.索引]);
      門.遅さ = 60; 門.索引 = []; await 開く('資料室'); await p.waitForTimeout(1900); await 押して(); await さがす('宝くじ'); await p.waitForTimeout(400); v = await 結果(); 見る(N + '3回目: 足した分も端末に残り、門は「前と同じ」だけ', v.some(x => x.名 === '宝くじの話') && 門.索引.join() === '同じ', [v.map(x => x.名), 門.索引]);
    }
    // 動画の棚
    await 開く('作品箱'); await p.waitForTimeout(600); await p.locator('.sk [data-形の棚] .部-タイル', { hasText: '動画' }).first().click(); await p.waitForTimeout(口 === '新しい' ? 1500 : 5000);
    const 枠 = () => p.evaluate(() => [...document.querySelectorAll('.sk-写真の1')].map(e => { const i = e.querySelector('img'); let 色 = 0; try { const c = document.createElement('canvas'); c.width = c.height = 16; const x = c.getContext('2d'); x.drawImage(i, 0, 0, 16, 16); 色 = new Set([...new Uint32Array(x.getImageData(0, 0, 16, 16).data.buffer)]).size; } catch (e) { } return { 名: e.getAttribute('data-名'), 絵: !!i && !i.hidden && i.naturalWidth > 0, 色, 印: getComputedStyle(e.querySelector('.sk-絵'), '::after').content, 字: (e.querySelector('.sk-写真の名') || {}).textContent }; }));
    let w = await 枠(); await 写す('2動画'); 見る(N + '動画の枠 6つとも（棚の5つと 索引だけにある1つ）中身の絵が出る（1色ではない）・▶ と名前も付く', w.length === 6 && w.every(x => x.絵 && x.色 > 3 && /▶/.test(x.印) && x.字), w);
    見る(N + (口 === '新しい' ? 'ドライブの小さな絵を まとめて1回で' : '口が まだ動画の絵を返さない間は、端末で1枚ずつ作る'), 口 === '新しい' ? 門.束 === 1 : 門.動 >= 5, 門); 見る(N + '動画を 絵の道（木の絵）では読まない', 門.木の絵 === 0, 門.木の絵);
    await p.waitForTimeout(1800); 見る(N + '見えている動画は 押す前に裏で読んでおく（1本1回・6本まで）', 門.動 === 6 && 門.同時 <= (口 === '新しい' ? 1 : 5), [門.動, 門.同時]); const 前 = [門.束, 門.動]; 門.動遅 = 3000; await 開く('作品箱'); await p.waitForTimeout(600); await p.locator('.sk [data-形の棚] .部-タイル', { hasText: '動画' }).first().click(); await p.waitForTimeout(1200); w = await 枠(); 見る(N + '2回目は 端末の絵で、宿を呼ばない', w.length === 6 && w.every(x => x.絵) && 門.束 === 前[0] && 門.動 === 前[1], [前, 門.束, 門.動]);
    見る(N + '作った動画の部品を 画面に残さない', await p.evaluate(() => !document.querySelector('.sk-撮る')));
    await p.locator('.sk-写真の1').first().click(); await p.waitForTimeout(900); const 流 = () => p.evaluate(() => { const v = document.querySelector('.部-見る video'); return !!v && v.videoWidth > 0 && v.currentTime > 0; }); 見る(N + '端末にある動画は、宿が3秒かかっても すぐ流れる（作り直しは 裏で聞く）', await 流() && 門.動 === 前[1] + 1, [門.動, 前]); await p.waitForTimeout(3200); 見る(N + '前と同じと分かっても 流れたまま', await 流()); await 写す('3流す');
    見る(N + 'まちがいなし・⚠ 配線 なし', !誤.length && !(await p.evaluate(() => /⚠ 配線/.test(document.body.innerText))), 誤); await ctx.close();
  };
  const 仕事 = [[360, '新しい'], [390, '新しい'], [390, '古い'], [1280, '新しい']].filter(x => !組 || 組 === String(x[0])); for (const [幅, 口] of 仕事) await 一幅(幅, 口);
  await b.close(); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.log('❌ 止まった: ' + String(e && e.stack || e).slice(0, 600)); process.exit(1); });
