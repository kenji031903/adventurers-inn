// サイトの手の試し（12-30）。使い方:  NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/サイトの手の試し.js [芯|390|330|1280]
// ・文の係（順を替える・つなぐ・見出し・足す・行き先・字の形）は node でそのまま。画面は にせの手 と本物の 指・道具の2段・下の板 で見る（本物の宿・鍵には触らない）
const fs = require('fs'), path = require('path'), 組 = process.argv[2] || '', 塊 = n => path.join(__dirname, '..', '塊', n), 読 = n => fs.readFileSync(塊(n), 'utf8');
const 芯 = require('../塊/作業場の芯.js'), 文 = require('../塊/サイトの手.js').文;
let 落ち = 0; function 見る(名, ok, 補) { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + String(JSON.stringify(補)).slice(0, 700))); }
const 頁 = '<!DOCTYPE html>\n<html lang="ja">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>試し</title>\n<style>body{margin:0;font:16px/1.8 sans-serif}section{padding:20px}.btn{display:inline-block;padding:12px 24px;background:#246;color:#fff}.k{padding:12px;border:1px solid #ccc;margin:8px 0}</style>\n</head>\n<body>\n<main>\n<section id="ue">\n<h1>お店</h1>\n<p class="b">はじめの<b>文</b></p>\n<a class="btn" href="#sita">見る</a>\n<button type="button" class="q">押す</button>\n</section>\n<section>\n<h2>一覧</h2>\n<div class="r">\n  <div class="k">甲</div>\n\n  <div class="k">乙</div>\n  <!-- 印 -->\n  <div class="k">丙</div>\n</div>\n<p style="height:900px">長い</p>\n</section>\n</main>\n<footer><p>終わり</p></footer>\n<script>window.x=1</script>\n</body>\n</html>\n';
const 番 = (h, 字) => { const p = h.indexOf(字); if (p < 0) throw Error('無い ' + 字); return 芯.始まりで(芯.読む(h), p); };

if (!組 || 組 === '芯') {
  const R = 芯.読む(頁), 甲 = 番(頁, '<div class="k">甲'), 乙 = 番(頁, '<div class="k">乙'), 丙 = 番(頁, '<div class="k">丙');
  let r = 文.順を替える(芯, 頁, R, 丙, 甲, false); 見る('順: 後ろの物を前へ', r && /丙[\s\S]*甲[\s\S]*印[\s\S]*乙/.test(r.文) && r.文.length === 頁.length && 芯.読む(r.文).要[r.選番].始 === r.文.indexOf('<div class="k">丙'), r && r.文.slice(700, 1000));
  r = 文.順を替える(芯, 頁, R, 甲, undefined, true); 見る('順: いちばん後ろへ', r && /乙[\s\S]*丙[\s\S]*甲/.test(r.文) && 芯.読む(r.文).乱れ === 0 && 芯.読む(r.文).要[r.選番].始 === r.文.indexOf('<div class="k">甲'));
  見る('順: 同じ所・ちがう囲みへは 何もしない', 文.順を替える(芯, 頁, R, 甲, 乙, false) === null && 文.順を替える(芯, 頁, R, 甲, 番(頁, '<h1>'), false) === null);
  r = 文.見出しに(芯, 頁, R, 番(頁, '<b>文')); 見る('見出し: 中の太字を選んでも 段ごと h2 になり、クラスは残る', r && r.文.includes('<h2 class="b">はじめの<b>文</b></h2>'), r && r.文.slice(500, 700));
  { const z = 文.見出しに(芯, r.文, 芯.読む(r.文), r.選番); 見る('見出し: もう一度で元の文', z.文 === 頁); } 見る('見出し: 囲みは替えない', 文.見出しに(芯, 頁, R, 番(頁, '<div class="r">')) === null);
  r = 文.つなぐ(芯, 頁, R, 番(頁, '<a class="btn"'), 'https://example.com/?a=1&b=2'); 見る('つなぐ: 外へ', r.文.includes('target="_blank"') && r.文.includes('a=1&amp;b=2') && r.文.includes('class="btn"') && !r.文.includes('#sita'), r.文.slice(550, 750));
  見る('つなぐ: 書いた先を読める', 文.今の先(芯, r.文, 芯.読む(r.文), r.選番) === 'https://example.com/?a=1&b=2'); r = 文.つなぐ(芯, r.文, 芯.読む(r.文), r.選番, null); 見る('つなぐ: やめると 形は残って 先だけ無い', /<a [^>]*href="#_"[^>]*>見る/.test(r.文) && !r.文.includes('_blank') && 文.今の先(芯, r.文, 芯.読む(r.文), r.選番) === '');
  r = 文.つなぐ(芯, 頁, R, 番(頁, '<button'), 'b.html'); 見る('つなぐ: button は札を替えない・動きは1つ・前の動きは残る', /<button [^>]*data-つなぎ="b\.html"/.test(r.文) && r.文.includes('window.x=1') && r.文.includes('class="q"') && 芯.読む(r.文).乱れ === 0, r.文.slice(600, 900));
  { const h2 = 文.つなぐ(芯, r.文, 芯.読む(r.文), 番(r.文, '<div class="k">甲'), '#ue').文; 見る('つなぐ: 2つ目でも動きは1つ', h2.split('data-つなぎの動き').length === 2 && /<div [^>]*role="link"[^>]*>甲/.test(h2)); const h3 = 文.つなぐ(芯, h2, 芯.読む(h2), 番(h2, h2.match(/<div [^>]*>甲/)[0]), null).文; 見る('つなぐ: 箱をやめると 元の札に戻る', h3.includes('<div class="k">甲'), h3.match(/<div [^>]*>甲/)[0]); }
  見る('外の先: 足りない所を足し、あぶない物は断る', 文.外の先('example.com/a') === 'https://example.com/a' && 文.外の先('a@example.com') === 'mailto:a@example.com' && 文.外の先('tel:0120') === 'tel:0120' && !文.外の先('javascript:alert(1)') && !文.外の先('data:text/html,x') && !文.外の先('あ い'));
  const 甲品 = { id: 'mise', 公開: { 道: 'mise/index.html' } }, 乙品 = { id: 'h2x', 公開: { 道: 'mise/menu/index.html' } }, 丙品 = { id: 'mada' }, 品々 = [甲品, 乙品, 丙品];
  見る('行き先: 公開どうしは間の道、まだの頁は id。どちらも元の品に戻れる', 文.頁の先(甲品, 乙品) === 'menu/index.html' && 文.頁の先(乙品, 甲品) === '../index.html' && 文.頁の先(甲品, 丙品) === 'mada.html' && 文.行き先の品('menu/', 甲品, 品々) === 乙品 && 文.行き先の品('../index.html#a', 乙品, 品々) === 甲品 && 文.行き先の品('mada.html', 甲品, 品々) === 丙品 && 文.行き先の品('h2x.html', 丙品, 品々) === 乙品 && 文.行き先の品('https://a.b/mada.html', 甲品, 品々) === null, [文.頁の先(甲品, 乙品), 文.頁の先(乙品, 甲品)]);
  const 項 = 文.項目々(芯, 頁, R); 見る('頁の中: 見出しが出て、囲みの id を使う', 項.length === 2 && 項[0].id === 'ue' && !項[1].id, 項); r = 文.項目へつなぐ(芯, 頁, R, 番(頁, '<a class="btn"'), 項[1].番); 見る('頁の中: id が無ければ付けてつなぐ', r.文.includes('<h2 id="tokoro1">一覧') && r.文.includes('href="#tokoro1"'));
  r = 文.足す(芯, 頁, R, 番(頁, '<b>文'), '文'); 見る('足す: 文の中には入れず すぐ下へ・同じ見た目・足した物を選ぶ', /<\/b><\/p>\n<p class="b">ここに文<\/p>\n<a/.test(r.文) && 芯.読む(r.文).要[r.選番].名 === 'p' && r.文.startsWith('<p class="b">ここ', 芯.読む(r.文).要[r.選番].始), r.文.slice(500, 750));
  r = 文.足す(芯, 頁, R, -1, 'ボタン'); 見る('足す: 選んでいなければ 終わりの帯の手前・ボタンは頁の形', /長い<\/p>\n<p style="text-align:center"><a href="#_" class="btn">ボタン<\/a><\/p>\n<\/section>/.test(r.文) && 芯.読む(r.文).要[r.選番].名 === 'a', r.文.slice(-450));
  { const 柄 = require('../塊/紙の柄.js'), k = 文.柄を(芯, 柄, 頁, '夜空', [番(頁, '<h1>'), 甲]), k2 = 文.柄を(芯, 柄, k, '方眼'); 見る('紙の柄: 頁の地に敷いて 名が読める・字の印', 文.柄は(k) === '夜空' && k.split('data-gara-iro="1"').length === 3 && 芯.読む(k).乱れ === 0, k.slice(0, 900)); 見る('紙の柄: 替えても札は1つ・やめると 1字もちがわず元どおり', k2.split('<style data-gara').length === 2 && 文.柄は(k2) === '方眼' && 文.柄を(芯, 柄, k2, '') === 頁 && ['<p>a</p>', '<!doctype html><p>a', '<html><body class="x">b</body></html>'].every(h => 文.柄は(文.柄を(芯, 柄, h, '点')) === '点' && 文.柄を外す(文.柄を(芯, 柄, h, '点')) === h)); }
  const 空 = '<html><body></body></html>'; r = 文.足す(芯, 空, 芯.読む(空), -1, '見出し'); 見る('足す: 空の頁でも', /<body>\n?<h2>見出し<\/h2>\n?<\/body>/.test(r.文), r.文);
}

if (組 === '芯' || !process.env.CHROMIUM) { if (組 !== '芯') console.log('⚠ CHROMIUM が無いので、画面は見ていない'); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0); }

(async () => {
  const { chromium } = require('playwright'), b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox'] });
  for (const 幅 of (組 ? [+組] : [390, 330, 1280])) {
    const 触 = 幅 < 700, ctx = await b.newContext({ viewport: { width: 幅, height: 780 }, hasTouch: 触 }), p = await ctx.newPage(), 誤 = []; await ctx.route(/^https?:/, r => r.abort()); p.on('pageerror', e => 誤.push(e.message));
    await p.setContent('<!DOCTYPE html><meta name="viewport" content="width=device-width"><style>:root{--面:#fff;--文字:#222;--枠:#ccc;--差し色:#2348c7;--角:10px}body{margin:0}.土台-ページ{display:flex;flex-direction:column;height:100vh}iframe{flex:1 1 0;min-height:0;border:0;width:100%}</style><div class="土台-ページ"><iframe sandbox="allow-scripts"></iframe></div>');
    for (const n of ['作業場の芯.js', '紙の頁.js', '指の払い.js', '作業場の指.js', '道具の2段.js', '下の板.js', '紙の柄.js', 'サイトの手.js']) await p.addScriptTag({ content: 読(n) });
    await p.evaluate(頁 => {
      const 芯 = window.作業場の芯, 要 = (t, c, 親, 字) => { const e = document.createElement(t); if (c) e.className = c; if (字) e.textContent = 字; if (親) 親.appendChild(e); return e; }, 頁台 = document.querySelector('.土台-ページ'), f = document.querySelector('iframe');
      const S = window.S = { P: { 文: 頁 }, 選: null, 知: [], 手紙: [], 品: { id: 'mise', 名: '店', 種: 'ページ', 本: 'a' }, 足した: [], 様: '選ぶ' }; S.品々 = [S.品, { id: 'menu', 名: '品書き', 種: 'ページ', 本: 'b' }, { id: 'kou', 名: '項目だけ', 種: '項目だけ' }];
      const 道具 = { 部品: { 要, ボタン: () => 0 }, 画面: {} }; let 段, 手, 係;
      function 開く() { S.準備 = false; const R = 芯.読む(S.P.文); f.srcdoc = 芯.印付き(S.P.文, R).replace(/<head[^>]*>/, m => m + '<script>(' + String(window.作業場の指).replace(/<\/script/gi, '<\\/script') + ')("m",[],' + String(window.指の払い).replace(/<\/script/gi, '<\\/script') + ')</scr' + 'ipt>'); }
      S.開く = 開く; S.送る = x => { x.作業場へ = 'm'; f.contentWindow.postMessage(x, '*'); };
      手 = S.手 = { 道具, 要, 芯, 知: t => S.知.push(t), 札: t => S.知.push(t), 今: () => ({ P: S.P, R: 芯.読む(S.P.文), 選: S.選, 番: S.選 && S.選.sg != null ? S.選.sg : -1, 品: S.品, 欄書: null }), 替える: (作) => { const o = 作(S.P, 芯.読む(S.P.文)); if (!o) return Promise.resolve(); S.P = { 文: o.文 || o }; S.選番 = o.選番; 開く(); return Promise.resolve(true); },
        見た目を: (...a) => S.足した.push(a), 倍に() { }, 直に書く() { }, 色の段() { }, 塊を() { }, 覗く() { S.覗 = 1; }, ほか() { }, 送る: S.送る, 描き直す: 塗る, 絵を足す() { }, 品々: () => S.品々, 前の案: () => null, 頁を足す: 名 => { const x = { id: 'atarasi', 名, 種: 'ページ', 本: 'c' }; S.品々.push(x); return Promise.resolve(x); } };
      手.板 = window.下の板(道具, 頁台); 係 = window.サイトの手(手); 段 = window.道具の2段(道具, 頁台, { 名: '店', 歩() { }, 外す: () => S.送る({ 外す: true }), 題を押した() { } }); if (!段.箱.parentNode) 頁台.appendChild(段.箱); if (段.見せる) 段.見せる(true);
      function 塗る() { const v = 係.塗り(); S.塗 = v; 段.塗る(v); }
      addEventListener('message', e => { const d = e.data; if (!d || d.作業場 !== 'm') return; S.手紙.push(d); if (d.準備) { S.準備 = true; } if ('選' in d) { S.選 = d.選; 塗る(); } if (d.順替え) 係.受けた(d); }); 塗る(); 開く();
    }, 頁).catch(e => 誤.push('台 ' + e.message));
    const 待 = f => p.waitForFunction(f, null, { timeout: 5000 }).then(() => true, () => false), fr = () => p.frames()[1], 印 = '（' + 幅 + '）';
    const 押 = async 字 => { const e = fr().locator(字).first(); await (触 ? e.tap() : e.click()); await p.waitForTimeout(120); }, 段字 = () => p.evaluate(() => S.塗.並び.map(x => x.字)), ボ = async 字 => { await p.locator('button:visible', { hasText: 字 }).first().click(); await p.waitForTimeout(120); };
    見る('開く' + 印, await 待(() => S.準備)); 見る('選んでいない: 足す・プレビュー' + 印, (await 段字()).join().startsWith('＋ 文,＋ 見出し,＋ 絵,＋ ボタン,プレビュー'), await 段字());
    { const 前 = await p.evaluate(() => S.P.文), 色 = () => fr().evaluate(() => { const c = q => getComputedStyle(document.querySelector(q)); return [c('body').backgroundColor, c('h1').color, c('.btn').color]; }), 元色 = await 色(), 選 = async 名 => { await p.evaluate(() => { S.準備 = false; }); await p.locator('.st-板 button:visible', { hasText: 名 }).first().click(); const ok = await 待(() => S.準備); await p.waitForTimeout(150); return ok; };
      await ボ('紙の柄'); 見る('紙の柄: 選んでいない時に 板が出る・12枚' + 印, await p.evaluate(() => S.手.板.開か() === '紙の柄' && window.紙の柄.柄々.every(g => document.querySelector('.st-板').textContent.includes(g.名)))); const ok = await 選('夜空'), 夜 = await 色(); if (process.env.TORU) await p.screenshot({ path: path.join(process.env.TORU, 'site_gara_' + 幅 + '.png') });
      見る('紙の柄: 地が替わり 字が読める・囲みの字は そのまま・見えない頁は残らない' + 印, ok && 夜[0] === 'rgb(22, 30, 73)' && 夜[1] === 'rgb(255, 250, 240)' && 夜[2] === 元色[2] && await p.evaluate(() => document.querySelectorAll('iframe').length) === 1, [元色, 夜]);
      await p.evaluate(() => { S.準備 = false; [...document.querySelectorAll('.st-板 button')].find(e => (e.title || e.getAttribute('aria-label')) === '柄をやめて、元の地に戻す').click(); }); await 待(() => S.準備); await p.waitForTimeout(150); 見る('紙の柄: やめると 元どおり' + 印, await p.evaluate(() => S.P.文) === 前); await p.evaluate(() => S.手.板.閉じる()); await p.waitForTimeout(250); }
    await 押('h1'); 見る('押す=選ぶ' + 印, await p.evaluate(() => S.選 && S.選.名 === 'h1') && (await 段字()).slice(0, 4).join() === '字を直す,見出し,太字,字の形', await 段字());
    await p.waitForTimeout(400); await 押('h1'); 見る('もう一度=やめる' + 印, await p.evaluate(() => S.選 === null), await p.evaluate(() => S.手紙.slice(-2)));
    await p.waitForTimeout(400); await 押('.btn'); await ボ('つなぐ'); 見る('つなぎ先の板が出る' + 印, await p.evaluate(() => S.手.板.開か() === 'つなぎ先' && /品書き/.test(document.querySelector('.st-板').textContent) && !/項目だけ/.test(document.querySelector('.st-板').textContent)));
    const 測 = await p.evaluate(() => { const B = [...document.querySelectorAll('button')].filter(e => e.offsetParent && !e.closest('.d2-名')) /* 名の中の ✕ は共通の部品の形 */; return { 横: document.documentElement.scrollWidth - innerWidth, 小: B.filter(e => { const r = e.getBoundingClientRect(); return r.height < 43.5 || r.width < 35.5; }).map(e => e.textContent + e.title + Math.round(e.offsetWidth) + 'x' + e.offsetHeight) }; }); 見る('横にはみ出さない・押す物は高さ44px' + 印, 測.横 <= 0 && !測.小.length, 測);
    if (process.env.TORU) await p.screenshot({ path: path.join(process.env.TORU, 'site_' + 幅 + '.png') });
    await ボ('品書き'); 見る('頁へつないだ' + 印, await p.evaluate(() => /class="btn"/.test(S.P.文) && S.P.文.includes('href="menu.html"')), await p.evaluate(() => S.P.文.match(/<a [^>]*>/)[0]));
    await 待(() => S.準備); await p.waitForTimeout(150); await 押('button'); await ボ('つなぐ'); await ボ('新しい頁'); 見る('新しい頁を作ってつなぐ（button）' + 印, await p.evaluate(() => S.P.文.includes('data-つなぎ="atarasi.html"')));
    await 待(() => S.準備); await p.waitForTimeout(150); await p.evaluate(() => S.送る({ 様: '触る' })); await p.waitForTimeout(150); await p.evaluate(() => { S.手紙 = []; }); await 押('.btn'); await 押('button'); const 外 = await p.evaluate(() => S.手紙.filter(d => d.外).map(d => d.外)); 見る('プレビューで本当に押せる（a も button も）' + 印, 外.length === 2 && /menu\.html/.test(JSON.stringify(外[0])) && /atarasi\.html/.test(JSON.stringify(外[1])), await p.evaluate(() => S.手紙));
    // 引っぱって順番を替える
    await p.evaluate(() => S.送る({ 様: '選ぶ' })); await p.waitForTimeout(150); await fr().locator('.k').first().scrollIntoViewIfNeeded(); await 押('.k >> nth=0'); const 箱 = async n => fr().locator('.k').nth(n).boundingBox(), a = await 箱(0), z = await 箱(2), x = a.x + 60;
    if (触) { const c = await ctx.newCDPSession(p), t = (type, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] }); await t('touchStart', a.y + 20); for (let i = 1; i <= 8; i++) { await t('touchMove', a.y + 20 + (z.y + z.height - 4 - a.y - 20) * i / 8); await p.waitForTimeout(20); } 見る('引く間 桃色の線' + 印, await fr().evaluate(() => !!document.querySelector('[data-sg線]'))); await t('touchEnd'); }
    else { await p.mouse.move(x, a.y + 20); await p.mouse.down(); await p.mouse.move(x, z.y + z.height - 4, { steps: 8 }); 見る('引く間 桃色の線' + 印, await fr().evaluate(() => !!document.querySelector('[data-sg線]'))); await p.mouse.up(); }
    await p.waitForTimeout(200); 見る('引っぱると順番が替わる' + 印, await p.evaluate(() => /乙[\s\S]*丙[\s\S]*甲/.test(S.P.文)), await p.evaluate(() => S.手紙.slice(-3)));
    // チラシの箱（.oki）では 順番替えは出ず、前のまま 箱が動く
    await p.evaluate(() => { S.選 = null; S.P = { 文: '<!DOCTYPE html><html><head><style>body{margin:0}.kami{position:relative;width:320px;height:460px}.oki{position:absolute}</style></head><body data-kami><div class="kami"><div class="oki ji" style="left:20px;top:40px;width:200px;height:60px"><p>箱の甲</p></div><div class="oki ji" style="left:20px;top:200px;width:200px;height:60px"><p>箱の乙</p></div></div></body></html>' }; S.手紙 = []; S.開く(); });
    await 待(() => S.準備); await p.waitForTimeout(200); await 押('.oki p'); await p.waitForTimeout(300); const 紙箱 = await fr().locator('.oki p').first().boundingBox(), kx = 紙箱.x + 30, ky = 紙箱.y + 10;
    if (触) { const c = await ctx.newCDPSession(p), t = (type, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: kx, y }] }); await t('touchStart', ky); for (let i = 1; i <= 5; i++) await t('touchMove', ky + 10 * i); await t('touchEnd'); } else { await p.mouse.move(kx, ky); await p.mouse.down(); await p.mouse.move(kx, ky + 50, { steps: 5 }); await p.mouse.up(); }
    await p.waitForTimeout(200); const 紙手 = await p.evaluate(() => S.手紙.filter(d => d.置 || d.順替え)); 見る('チラシの箱は 順番替えにならず、箱が動く' + 印, 紙手.length === 1 && 紙手[0].置 && 紙手[0].置.決.top === '90px', 紙手);
    見る('誤りなし' + 印, !誤.length, 誤); await ctx.close();
  }
  await b.close(); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})();
