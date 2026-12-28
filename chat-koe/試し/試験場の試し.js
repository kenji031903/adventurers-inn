// 📏 試験場 の試し（12-29）。使い方:  NODE_PATH=$(npm root -g) [CHROMIUM=<ブラウザ>] node chat-koe/試し/試験場の試し.js [写す先]
// ・数え方（計る・雲の行）は node だけで。CHROMIUM があれば 宿の画面を3つの幅で同時に開いて押す。数と題は 全部にせ物。AI の口を呼んだら ❌
require('./家なし.js'); const fs = require('fs'), path = require('path'), 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] || '', { 計る, 雲の行 } = require('../塊/試験場_中.js');
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補 === undefined ? '' : 補).slice(0, 600))); };
const 計算の = [
  ["元がnullの時に落ちない", () => 計る(null, [], '全部', '新しい'), {"週":null,"合":null,"外":null,"外の枠":null,"雲":{"数":0,"ドル":null,"重":null},"行":[],"時":0}],
  ["今週だけにしぼる（週.戻の7日前より後）", () => 計る({ 週: { 戻: 1000000000 }, 行々: [{ 題: '古', 終: 395200000 }, { 題: '新', 終: 395200001 }] }, [], '今週', '新しい').行.map(function (r) { return r.題; }), ["新"]],
  ["全部", () => 計る({ 週: { 戻: 1000000000 }, 行々: [{ 題: '古', 終: 395200000 }, { 題: '新', 終: 395200001 }] }, [], '全部', '新しい').行.map(function (r) { return r.題; }), ["新","古"]],
  ["高い順", () => 計る({ 行々: [{ 題: '安', 終: 300, ドル: 5 }, { 題: '高', 終: 100, ドル: 20 }, { 題: '中', 終: 200, ドル: 10 }] }, [], '全部', '高い').行.map(function (r) { return r.題; }), ["高","中","安"]],
  ["新しい順", () => 計る({ 行々: [{ 題: '古', 終: 100, ドル: 50 }, { 題: '新', 終: 300, ドル: 1 }, { 題: '中', 終: 200, ドル: 10 }] }, [], '全部', '新しい').行.map(function (r) { return r.題; }), ["新","中","古"]],
  ["外した印のクラウド行が出ない", () => 計る({ 行々: [] }, [{ id: '1', 題: '残る', 終: 100, ドル: 10 }, { id: '2', 題: '外す', 終: 200, ドル: 99, 外した: true }], '全部', '新しい').行.map(function (r) { return r.題; }), ["残る"]],
  ["クラウドのドルが無く重さだけの時", () => 計る({ 行々: [] }, [{ id: '1', 題: '重さだけ', 終: 100, ドル: null, 重: 12.5 }], '全部', '新しい').雲, {"数":1,"ドル":null,"重":12.5}],
  ["分からない数はnullのまま", () => 計る({ 行々: [] }, [{ id: '1', 題: '不明', 終: 100, ドル: null, 重: null }], '今週', '新しい').雲, {"数":1,"ドル":null,"重":null}],
  ["題が無い", () => 雲の行({ 題: '   ', ドル: '10' }, 1000), {"わけ":"仕事の題を入れてね"}],
  ["数字でない", () => 雲の行({ 題: '仕事', ドル: 'abc' }, 1000), {"わけ":"数の所は 数字だけで入れてね"}],
  ["ドルも重さも無い", () => 雲の行({ 題: '仕事' }, 1000), {"わけ":"ドルか重さの、どちらか1つは入れてね"}],
  ["割合が2つだけ", () => 雲の行({ 題: '仕事', ドル: '10', 初: '50', 返: '50' }, 1000), {"わけ":"3つの割合は、入れるなら3つとも入れてね"}],
  ["割合の合計が100でない", () => 雲の行({ 題: '仕事', ドル: '10', 初: '30', 返: '30', 書: '30' }, 1000), {"わけ":"3つの割合は、足して100になるように入れてね"}],
  ["全角の数字と$や%の付いた字が通る", () => 雲の行({ 題: '全角テスト', ドル: '＄１２．５', 重: '３万', 初: '２０％', 返: '５０％', 書: '３０％', 試: '１０％' }, 1000), {"行":{"id":"rs","題":"全角テスト","終":1000,"ドル":12.5,"重":3,"割":[20,50,30],"試":10}}],
];
for (const [名, f, 望む] of 計算の) { let v; try { v = f(); } catch (e) { v = String(e); } 見る('計算: ' + 名, require('util').isDeepStrictEqual(v, 望む), v); }
const 今 = Date.now(), 日 = 864e5, 合 = (n, d) => ({ 数: n, ドル: d, 係: 12.3, 枠: 9, 割: [55.1, 16.2, 28.7], 試: 38, 手: 900, 圧: 40 }), 外 = { 頼: 43, そのまま: 20, 直した: 5, 使わず: 1, だめ: 2, まだ: 15, 路: { パソコン: 40, 無料の口か箱: 3 } };
const 元 = { 形: '試験場1', 時: 今, 週: { 使: 87.9, 戻: 今 + 3 * 日, 測: 今 - 6e5 }, 全体: 合(120, 598.4), 今週: 合(58, 250.9), 外: { 全体: 外, 今週: 外, 枠: { 使: 4.3, 戻: 今 + 日, 測: 今 - 4 * 36e5 }, 初: 1 },
  行々: [{ 番: '903', 題: 'にせの仕事その1 とても長い題を付けて二行に折れるところを見る', 終: 今 - 36e5, 型: 'opus-5-6', 週: [87.8, 87.9], 枠: 0.4, ドル: 2.5, 話: 2.5, 係: 0, 割: [57, 16.4, 26.6], 試: 30, 手: 27, 圧: 1, 実線: 249800, 設線: 282000, 外: { 頼: 3, そのまま: 2, 直した: 1, 使わず: 0, だめ: 0, まだ: 0, 路: { パソコン: 3 } } },
    { 番: '902', 題: 'にせの仕事その2', 終: 今 - 2 * 日, 型: 'sonnet-5-6', 週: null, 枠: 3, ドル: 19.3, 話: 15, 係: 4.3, 割: [55, 15, 30], 試: 39, 手: 169, 圧: 14, 実線: 118000, 設線: 0, 外: null }, { 番: '801', 題: '前の週の仕事', 終: 今 - 6 * 日, 型: 'opus-5-6', 週: null, 枠: 1, ドル: 5, 話: 5, 係: 0, 割: [50, 20, 30], 試: 10, 手: 40, 圧: 0, 実線: 0, 設線: 0, 外: null }] };
(async () => {
  if (process.env.CHROMIUM) {
    const { chromium } = require('playwright'), 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml' }, b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox'] });
    await Promise.all([['スマホ', 390, 800], ['小さい小窓', 320, 560], ['パソコン', 1280, 800]].map(async ([幅名, w, hh]) => { try {
      const 共 = { 試験場: { 値: 元, 時: 今 } }, 誤 = []; let 呼 = [], 切 = false;
      const ctx = await b.newContext({ viewport: { width: w, height: hh }, serviceWorkers: 'block', hasTouch: w < 700 }); await ctx.route(/.*/, async q => { const u = new URL(q.request().url()); if (u.hostname !== 'yado.test') return q.abort(); const 道 = decodeURIComponent(u.pathname);
        if (道 === '/_key') return q.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
        if (道 === '/_kotae') { if (切) return q.abort(); let d = {}; try { d = JSON.parse(q.request().postData()); } catch (e) { } const 値 = {}; if (d.共) { for (const k in d.共.書く || {}) 共[k] = JSON.parse(JSON.stringify(d.共.書く[k])); for (const k of d.共.読む || []) if (共[k]) 値[k] = 共[k]; } return q.fulfill({ json: { 値, 答え: [], 帳: [], 行々: [], 今: 1 } }); }
        if (道.startsWith('/_')) { 呼.push(道 + decodeURIComponent(u.search)); return q.fulfill({ status: 404, json: { わけ: '試し' } }); }
        const f = path.join(根, 道.endsWith('/') ? 道 + 'index.html' : 道); if (/裏の掲示板\.js$/.test(f)) return q.fulfill({ body: fs.readFileSync(f, 'utf8').replace('}, function (道具) {', '}, function (道具) { window.__画 = 道具.画面;'), contentType: 型['.js'] }); return fs.existsSync(f) ? q.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' }) : q.fulfill({ status: 404, body: '' }); });
      const p = await ctx.newPage(), 全 = '.土台-ページ[data-ページ="試験場"]', 名 = x => 幅名 + ': ' + x; p.on('pageerror', e => 誤.push(String(e))); await p.goto('https://yado.test/chat-koe/');
      await p.waitForFunction(() => window.__画 && __画.品がある('試験場') && document.querySelector('.土台-灯'), null, { timeout: 40000 }); 呼 = []; await p.evaluate(() => __画.品を開く('試験場')); await p.locator(全 + ' .sk-行').first().waitFor({ timeout: 15000 });
      const 字 = () => p.locator(全).innerText(), 行 = () => p.locator(全 + ' .sk-行の題').allInnerTexts(), 押す = async t => p.locator(全 + ' button', { hasText: t }).first().click(); let t = await 字();
      見る(名('週の枠・割合・ドル・試し・外の係が出る'), /87\.9%/.test(t) && /初めて 55\.1%/.test(t) && /\$251/.test(t) && /38%/.test(t) && /43回/.test(t) && /そのまま使えた\s*20回/.test(t) && /4\.3%/.test(t), t);
      見る(名('今週だけが並ぶ'), (await 行()).length === 2, await 行()); if (先) await p.screenshot({ path: path.join(先, 幅名 + '_上.png') });
      await 押す('全部'); 見る(名('全部にすると前の週も並ぶ'), (await 行()).length === 3 && /\$598/.test(await 字()), await 行()); await 押す('高い'); 見る(名('高い順'), (await 行())[0] === 'にせの仕事その2', await 行()); await 押す('新しい');
      await p.locator(全 + ' .sk-押').first().click(); t = await p.locator(全 + ' .sk-行').first().innerText(); 見る(名('押すと 線と外の係まで開く'), /25万で起きた/.test(t) && /28\.2万/.test(t) && /そのまま使えた 2回/.test(t) && /頼み903/.test(t), t);
      await p.locator(全 + ' .sk-行').first().scrollIntoViewIfNeeded(); if (先) await p.screenshot({ path: path.join(先, 幅名 + '_行.png') });
      await 押す('クラウドの分'); await 押す('表に入れる'); 見る(名('空では入らず わけを言う'), /題を入れてね/.test(await 字()));
      const 欄 = p.locator(全 + ' .sk-欄>input'); await 欄.nth(0).fill('クラウドのにせ仕事'); await 欄.nth(1).fill('７.5'); if (先) await p.screenshot({ path: path.join(先, 幅名 + '_入れる.png') });
      切 = true; await 押す('表に入れる'); await p.waitForFunction(q => /入れられなかった/.test(document.querySelector(q).innerText), 全, { timeout: 30000 }); 見る(名('電波が切れても 打った字が残る'), await 欄.nth(0).inputValue() === 'クラウドのにせ仕事'); 切 = false;
      共.試験場のクラウド = { 値: { 行々: [{ id: 'x1', 題: '別の端末で足した分', 終: 今 - 5e6, ドル: 1, 重: null, 割: null, 試: null }] }, 時: 今 }; await 押す('表に入れる'); await p.locator(全 + ' .sk-行の題', { hasText: 'クラウドのにせ仕事' }).waitFor({ timeout: 10000 });
      見る(名('クラウドの分が行になり、別の端末の行も残る'), (await 行()).length === 5 && 共.試験場のクラウド.値.行々.length === 2 && /\$8\.5/.test(await 字()), 共.試験場のクラウド);
      await p.locator(全 + ' .sk-押', { hasText: 'クラウドのにせ仕事' }).click(); await 押す('表から外す'); await p.waitForFunction(q => document.querySelectorAll(q + ' .sk-行').length === 4, 全, { timeout: 10000 }); 見る(名('外しても 倉からは消さない'), 共.試験場のクラウド.値.行々.length === 2 && 共.試験場のクラウド.値.行々[1].外した === true, 共.試験場のクラウド);
      const はみ = await p.evaluate(q => { const e = document.querySelector(q), 外 = e.getBoundingClientRect(); return [...e.querySelectorAll('.sk-札, .sk-札 *, .sk-組, .sk-頭 *')].filter(x => { const r = x.getBoundingClientRect(); return r.width && (r.right > 外.right + 1.5 || r.left < 外.left - 1.5); }).map(x => x.className + x.textContent.slice(0, 12)); }, 全); 見る(名('横にはみ出さない'), !はみ.length, はみ);
      見る(名('ボタンの中にボタンを入れない'), await p.evaluate(q => !document.querySelector(q + ' button button'), 全)); 見る(名('AI の口を呼ばない（/_saki は宿がいつも呼ぶ読み物の口。AI の時だけ AI=1 が付く）'), !呼.some(x => /[?&]AI=1|塊=試験場|^\/_(e|shirabe|uchiwake|shoutai)\b/.test(x)), 呼); 見る(名('つまずき無し'), !誤.length, 誤); await ctx.close();
    } catch (e) { 見る(幅名 + ': 最後まで動く', false, String(e).slice(0, 500)); } })); await b.close();
  } else console.log('（CHROMIUM が無いので 画面は見ていない）');
  console.log(落ち ? '❌ ' + 落ち + 'つ落ちた' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})();
