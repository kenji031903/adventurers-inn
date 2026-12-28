// 動画を服にする の試し（12-23）。使い方:  NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/動画を服にの試し.js [写す先]
// ・宿は本物のファイル。本物の帳に 見てね の服が残っていても 試しに混ざらないよう、本物の行は 着る にして読む。にせ物は 服の帳（見てね を1着足す。動画は 愛莉の服を借りる）と 受け渡し箱・手紙の口だけ
const fs = require('fs'), path = require('path'), 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] || '';
let 落ち = 0; function 見る(名, ok, 補) { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補 === undefined ? '' : 補).slice(0, 500))); }
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.webm': 'video/webm', '.mp4': 'video/mp4' };
const 帳 = JSON.parse(fs.readFileSync(path.join(根, 'chat-koe/絵/動く服/服の帳.json'), 'utf8'));
for (const x of 帳.服) for (const p of x.ポーズ) 見る('帳の ' + x.頭 + p + ' の絵がそろっている', [`動く服/${x.頭}${p}.webm`, `動く服/大/${x.頭}${p}.webm`, `動き5_${x.頭}${p}.webp`].every(f => fs.existsSync(path.join(根, 'chat-koe/絵', f))));
(async () => {
  if (!process.env.CHROMIUM) { console.log('（CHROMIUM がないので 画面の試しは飛ばした）'); process.exit(落ち ? 1 : 0); }
  let pw; try { pw = require('playwright'); } catch (e) { pw = require('playwright-core'); }
  const b = await pw.chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  const 仮の服 = { id: 'tameshi1', 子: '愛莉', 服: '試しの服', 頭: '愛莉_試しの服_', 印: '1', ポーズ: ['立つ', '歩く'], 作: '愛莉', ひとこと: '<b>袖</b>を残したよ' };
  await Promise.all([[390, 800], [1280, 800]].map(async ([幅, 高]) => {
    const p = await (await b.newContext({ viewport: { width: 幅, height: 高 }, serviceWorkers: 'block' })).newPage(), 誤 = [], 読んだ = [], 箱 = [], 手紙 = []; let 箱だめ = 0; p.on('pageerror', e => /返事の札が来なかった/.test(String(e)) || 誤.push(String(e).slice(0, 200)));
    await p.route(/.*/, async q => {
      const u = new URL(q.request().url()), 送 = q.request().postData() || ''; if (u.hostname !== 'yado.test') return q.abort(); const 道 = decodeURIComponent(u.pathname); 読んだ.push(道 + u.search);
      if (/【動画を服にする】/.test(送)) 手紙.push(道 + ' ' + 送);
      if (道 === '/_saki' && u.searchParams.get('塊') === '受け渡し箱') { const d = JSON.parse(送); if (/2of2$/.test(d.名前) && !箱だめ++) return q.fulfill({ status: 502, json: { わけ: '試しの止まり' } }); 箱.push([d.名前, d.b64.length]); return q.fulfill({ json: { 名前: d.名前 + '（済）', ms: 1 } }); }
      if (道 === '/_key') return q.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } }); if (道 === '/_kotae') return q.fulfill({ json: { 値: {}, 答え: [], 帳: [], 行々: [], 今: 1 } }); if (道.startsWith('/_')) return q.fulfill({ json: {} });
      if (道.endsWith('服の帳.json')) return q.fulfill({ json: { 版: 1, 服: 帳.服.map(x => Object.assign({}, x, { もう: '着る' })).concat(仮の服) } });
      let f = path.join(根, 道.replace('愛莉_試しの服_', '愛莉_スタークウェーサー_')); if (/動き5_愛莉_試し/.test(道)) f = path.join(根, 'chat-koe/絵', 道.split('/').pop().replace('動き5_愛莉_試しの服_', '動き2_愛莉_スタークウェーサー_')); if (/[\\/]$/.test(f)) f += 'index.html';
      if (!fs.existsSync(f)) return q.fulfill({ status: 404, body: '' }); return q.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
    });
    const 写す = async n => { if (先) await p.screenshot({ path: path.join(先, 幅 + '_' + n + '.png') }); }, 名 = s => 幅 + ': ' + s;
    await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(2600);
    見る(名('起動では 中身も帳も読まない・⚠ 配線 なし'), !読んだ.some(x => /動画を服に_中|服の帳/.test(x)) && !/⚠ 配線/.test(await p.evaluate(() => document.body.innerText)));
    await p.waitForTimeout(3000); 見る(名('4秒あとに 帳を1回だけ聞く'), 読んだ.filter(x => /服の帳/.test(x)).length === 1);
    見る(名('マスコットメニューに品がある'), await p.evaluate(() => { const e = [...document.querySelectorAll('.土台-メニューの品')].find(e => /動画を服にする/.test(e.textContent)); if (e) e.click(); return !!e; })); await p.waitForTimeout(1800);
    const 字 = () => p.evaluate(() => document.querySelector('.fk').innerText), 押す = async t => { const l = p.locator('.fk button:visible', { hasText: t }).first(); await l.click({ timeout: 4000 }); await p.waitForTimeout(300); };
    let s = await 字(); 見る(名('できた服が いちばん上に出る・文字は文字のまま'), /できた服/.test(s) && /試しの服/.test(s) && /<b>袖<\/b>/.test(s), s.slice(0, 300)); await 写す('1_見くらべ');
    見る(名('後の動画が動く'), await p.evaluate(() => [...document.querySelectorAll('.fk-台')].length >= 2 && [...document.querySelectorAll('.fk-台 video,.fk-台 canvas,.fk-台 img')].length >= 2));
    await 押す('緑'); 見る(名('地の色を変えられる'), await p.evaluate(() => /7fd08f/.test(document.querySelector('.fk-比').style.cssText)));
    await 押す('いらない'); 見る(名('1回目の 🗑 では消えない'), /試しの服/.test(await p.evaluate(() => document.querySelector('.fk-比') ? document.querySelector('.fk').innerText : '')));
    await 押す('やり直してもらう'); 見る(名('やり直しの欄が出る'), await p.locator('.fk textarea:visible').count() >= 1); await 押す('やり直してもらう');
    await 押す('着せる'); await p.waitForTimeout(600); s = await 字(); 見る(名('着せると 一覧から外れて棚に入る'), !/できた服/.test(s) && /これまでに足した服/.test(s) && /宿にある/.test(s), s.slice(-300));
    // 頼む
    const mp4 = n => ({ name: n, mimeType: 'video/mp4', buffer: Buffer.alloc(7 * 1024 * 1024, 1) }); 見る(名('そろうまで お願いできない'), await p.locator('.fk button', { hasText: '愛莉にお願いする' }).last().isDisabled());
    const [選] = await Promise.all([p.waitForEvent('filechooser'), p.locator('.fk button', { hasText: '動画を選ぶ' }).click()]); await 選.setFiles([mp4('ミスト立つ.mp4'), mp4('b.mp4')]); await p.waitForTimeout(700);
    見る(名('2本ならぶ・名前から動きを当てる'), await p.locator('.fk-本').count() === 2 && await p.locator('.fk-本').first().locator('[aria-pressed=true]').innerText() === '立つ', await p.locator('.fk-本').count());
    await p.locator('.fk-本').nth(1).locator('button', { hasText: '歩く' }).click(); await 押す('ミスト'); await p.locator('.fk input:not([type=file])').first().fill('騎士の服'); await p.waitForTimeout(200);
    const 送る = p.locator('.fk button', { hasText: '愛莉にお願いする' }).last(); 見る(名('そろったら押せる'), !(await 送る.isDisabled()), await 字()); await 送る.scrollIntoViewIfNeeded(); await 写す('2_お願い');
    await 送る.click(); await p.locator('.fk', { hasText: '途中で止まったよ' }).waitFor({ timeout: 9000 }); 見る(名('途中で止まったら そう言う・手紙はまだ出さない'), /途中で止まったよ/.test(await 字()) && !手紙.length && 箱.length === 1, [箱, (await 字()).slice(-300)]);
    await 送る.click(); await p.locator('.fk', { hasText: '愛莉に届けたよ' }).waitFor({ timeout: 20000 }); for (let i = 0; i < 20 && !手紙.length; i++) await p.waitForTimeout(500); 見る(名('もう一度押すと 続きの3つだけ送る（7MB は2つに分かれる・1通 8MBの字より小さい）'), 箱.length === 4 && new Set(箱.map(x => x[0])).size === 4 && 箱.every(x => x[1] < 8e6), 箱);
    見る(名('手紙が1通だけ 愛莉へ出る（だれ・服・動き・置いた名）'), 手紙.length >= 1 && new Set(手紙.map(x => (/番号 ([\d-]+)/.exec(x) || [])[1])).size === 1 && /だれ: ミスト/.test(手紙[0]) && /服: 騎士の服/.test(手紙[0]) && /立つ: .*1of2（済）、.*2of2（済）/.test(手紙[0]) && /歩く: /.test(手紙[0]), 手紙.map(x => x.slice(0, 900))); if (幅 > 1000) console.log(手紙.length + '回 ' + ((/【動画を服にする】.*?(?=")/.exec(手紙[0]) || [''])[0]).replace(/\\n/g, '\n'));
    見る(名('送った後は空になって、届けたと言う'), /愛莉に届けたよ/.test(await 字()) && !await p.locator('.fk-本').count()); await 写す('3_送った後');
    見る(名('横にはみ出さない・まちがいなし'), await p.evaluate(() => document.querySelector('.fk').scrollWidth <= document.querySelector('.fk').clientWidth + 1) && !誤.length, 誤);
    await p.context().close();
  }));
  await b.close(); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})();
