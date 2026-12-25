// 作業場の試し（12-25）。使い方:  NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/作業場の試し.js [写す先か -] [芯|390|330|1280|390あと|330あと|1280あと|板|測]（板 = 下の板をたたむ・隠れたら上げる。測 = 押した時にページが見える高さ）
// ・芯（作業場の芯.js）は node でそのまま。画面は にせの門（本物の宿・鍵・愛莉・保管庫には触らない）。品は全部ここで作った作り物
// ・SAGYOU=<棚の写し> を付けると、その棚（作業場/<計画>/ の形）で開くところだけを見る。本物の品はこのリポに入れない
const fs = require('fs'), path = require('path'), 芯 = require('../塊/作業場の芯.js'), 直 = require('../塊/文書の直し.js');
const 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : '', 組 = process.argv[3] || '';
let 落ち = 0; function 見る(名, ok, 補) { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + (補 === undefined ? '' : JSON.stringify(補)).slice(0, 900))); }
const 絵図 = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');
const 頁 = '<!DOCTYPE html>\n<html lang="ja">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>試しのお店</title>\n<style>\n:root{--ink:#222;--main:#c33;--paper:#fffdf7}\nbody{margin:0;background:var(--paper);color:var(--ink);font:16px/1.7 sans-serif}\nsection{padding:28px 18px;min-height:420px}\nh1{font-size:clamp(28px,8vw,40px);line-height:1.3;margin:0}\n.haku{font-size:15px}\nimg{width:80px;height:80px;display:block}\nbutton,a.go{font:inherit;padding:10px 16px}\n</style>\n</head>\n<body>\n<main>\n<section class="ue">\n<img src="img/kao.png" alt="顔の絵">\n<h1>試しのお店です</h1>\n<p class="haku">毎日のめんどうを、\nひとつずつ減らします。</p>\n<button id="osu" type="button">押してみる</button><p id="kazu">0回</p>\n</section>\n<section id="mise">\n<h2>品物</h2>\n<ul id="narabi"></ul>\n</section>\n<section id="owari">\n<h2>相談する</h2>\n<a class="go" href="https://example.com/">相談の窓口へ</a> <a class="go" href="#">上へ</a>\n</section>\n</main>\n<script>\nvar 品 = ["あかい箱", "あおい箱"], n = 0;\ndocument.getElementById("narabi").innerHTML = 品.map(function (x) { return "<li>" + x + "</li>"; }).join("");\ndocument.getElementById("osu").onclick = function () { n++; document.getElementById("kazu").textContent = n + "回"; };\n</script>\n</body>\n</html>';

// ---------- 芯
if (!組 || 組 === '芯') {
  const r = 芯.読む(頁); 見る('芯: ページを読める（乱れ0）', r.乱れ === 0 && r.要.length > 15, [r.乱れ, r.要.length]);
  見る('芯: 包む → ほどく で同じ', 芯.ほどく(芯.包む(頁)).中 === 頁, 芯.ほどく(芯.包む(頁)));
  const k = r.要.findIndex(x => x.名 === 'h1'), 新 = 芯.見た目を替える(頁, r.要[k], { color: 'red' }); 見る('芯: 見た目を1つ替えても、ほかの字は動かない', 新.includes('<h1 style="color:red">') && 直.差(頁, 新).length === 1 && 芯.言葉だけ(新) === 芯.言葉だけ(頁), 新.slice(700, 800));
  見る('芯: 倍にする（clamp も・px も）', /calc|clamp/.test(芯.倍にする('', 'clamp(28px,8vw,40px)', 1.1)) && !!芯.倍にする('', '16px', 1.1), [芯.倍にする('', 'clamp(28px,8vw,40px)', 1.1), 芯.倍にする('', '16px', 1.1)]);
  const 拾 = 芯.項目を拾う(頁, r); 見る('芯: 項目を拾う（3つの区切り）', 拾.length === 3, 拾);
  const a = 芯.帳を書く({ x: { 鍵: 'x', 済: true, 時: 1 } }); 見る('芯: 帳を書いて読むと同じ', 芯.帳を書く(芯.帳を読む(a)) === a, a);
  見る('芯: 帳を合わせる（新しい方が残る）', 芯.帳を合わせる({ x: { 鍵: 'x', 済: true, 時: 5 } }, { x: { 鍵: 'x', 済: false, 時: 9 }, y: { 鍵: 'y', 時: 1 } }).x.済 === false);
}
if (!process.env.CHROMIUM || 組 === '芯') { console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0); }

// ---------- 画面
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.webmanifest': 'application/json' };
const 札 = [{ id: 'mise', 名: '試しのお店', 絵: '🏪', 組: 'ページ', 本: 'お店.md', 絵棚: ['お店'], 項目: [{ id: 'ue', 名: 'いちばん上', 所: '.ue' }, { id: 'mise', 名: '品物', 所: '#mise' }, { id: 'owari', 名: '相談', 所: '#owari' }] }, { id: 'manga', 名: '試しの漫画', 絵: '📣', 組: '発信', 種: '項目だけ', 開く: '発信', 説明: '説明の文だよ', 項目: [{ id: 'egara', 名: '絵柄', 説明: '顔・背景' }, { id: 'ochi', 名: 'オチ' }] }];
(async () => {
  const { chromium } = require('playwright'), b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox'] });
  function 門を作る() {
    const 棚 = {}; if (process.env.SAGYOU) { (function 回(d, 段) { for (const x of fs.readdirSync(d, { withFileTypes: true })) { const k = 段.concat(x.name); if (x.isDirectory()) 回(path.join(d, x.name), k); else { const u = fs.readFileSync(path.join(d, x.name)); 棚[k.join('/')] = { 体: /\.md$/.test(x.name) ? u.toString('utf8') : u, 版: 1 }; } } })(process.env.SAGYOU, ['作業場']); }
    else Object.assign(棚, { '作業場/試しの計画/品_はじめ.md': { 体: '# 札\n\n```json\n' + JSON.stringify(札, null, 1) + '\n```\n', 版: 1 }, '作業場/試しの計画/お店.md': { 体: 芯.包む(頁, { 前: '# 試し\n\n' }), 版: 1 }, '作業場/試しの計画/お店/img/kao.png': { 体: 絵図, 版: 1 } });
    return { 棚, 手紙: [], 答え: null, 書 : [], 無い: [], 書庫止: false };
  }
  async function 開く(門, 幅, 高, 前ctx) {
    const ctx = 前ctx || await b.newContext({ viewport: { width: 幅, height: 高 }, serviceWorkers: 'block', hasTouch: 幅 < 700 });
    if (!前ctx) await ctx.route(/.*/, async r => {
      const u = new URL(r.request().url()); if (u.hostname === 'script.google.com' && 門.直) { 門.直数++; const t = JSON.parse(r.request().postData()); u.searchParams.set('塊', t.塊); u.searchParams.set('する', t.すること); u.pathname = '/_saki'; } else if (u.hostname !== 'yado.test') { if (u.hostname === 'script.google.com') 門.直数 = (門.直数 || 0) + 1; return r.abort(); } const 直か = u.hostname === 'script.google.com', 道 = decodeURIComponent(u.pathname), 体 = 直か ? JSON.stringify(JSON.parse(r.request().postData()).データ) : r.request().postData() || '';
      if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
      if (道 === '/_kotae') return r.fulfill({ json: { 値: {}, 答え: [], 帳: [], 行々: [], 今: 1 } });
      if (道 === '/_tegami') {
        const d = JSON.parse(体); if (d.様子) return r.fulfill({ json: { 見張り: 3000 } });
        if (d.出す) { 門.手紙.push({ id: d.出す.id, 文: d.出す.荷札.本文, 荷: d.出す.荷札 }); return r.fulfill({ json: { 受けた: true } }); }
        if (d.見る) { const 返 = {}; for (const id of d.見る) { const t = 門.手紙.find(x => x.id === id), a = t && 門.答え && 門.答え(t); 返[id] = !t ? { 無い: true } : a == null ? { 門の状: '受けた', 状態: '途中', 進み: ['読んでいるよ'] } : { 本文: a, 状態: '済み', 済み: true, 差出人: '愛莉', 門の状: '済み' }; } return r.fulfill({ json: { 返事: 返, 見張り: 3000 } }); }
        return r.fulfill({ json: { 下げた: true } });
      }
      if (道 === '/_saki') {
        const 口 = u.searchParams.get('塊') + '/' + u.searchParams.get('する'), d = JSON.parse(体 || 'null') || {}, k = (d.道 || []).join('/'), x = 門.棚[k];
        if (!直か && 門.わざと) { const w = 門.わざと(口, u.searchParams.get('新') === '1', k); if (w === '切') return r.abort('connectionreset'); if (w) return r.fulfill({ status: w, body: 'x' }); } if (!直か) 門.門数 = (門.門数 || 0) + 1;
        if (門.書庫止 && /書庫/.test(口)) return r.fulfill({ status: 502, json: { わけ: '試しで止めた' } });
        if (口 === '知識の書庫/木の中') { const 頭 = k ? k + '/' : '', 出 = {}; Object.keys(門.棚).forEach(n => { if (!n.startsWith(頭)) return; const s = n.slice(頭.length).split('/'); 出[s[0]] = { 名: s[0], 種: s.length > 1 ? '棚' : '本', 更新: '2026-12-25 1' + 門.棚[n].版 }; }); return r.fulfill({ json: { 根: d.根, 道: d.道, 中: Object.values(出).filter(y => y.種 === '棚' || /\.md$/.test(y.名)) } }); }
        if (口 === '知識の書庫/木を読む') return r.fulfill({ json: !x ? { まちがい: '見つからない' } : d.版 === String(x.版) ? { 同じ: true, 版: String(x.版) } : { 文: x.体, 版: String(x.版) } });
        if (口 === '知識の書庫/木の絵') return r.fulfill({ json: !x ? { まちがい: '見つからない' } : { b64: x.体.toString('base64'), 型: 型[path.extname(k)] || 'image/png' } });
        if (口 === '書庫に書く/直す') { const o = 直.当てる(x.体, d.直し, { 厳しく: true }), 違 = d.版 !== String(x.版); 門.書.push({ k, d }); if (o.結果.some(y => !y.ok)) return r.fulfill({ json: { 書かない: true, 文: x.体, 版: String(x.版), 結果: o.結果 } }); x.体 = o.文; x.版++; return r.fulfill({ json: Object.assign({ 版: String(x.版), 控え: 'h', 結果: o.結果 }, 違 ? { 文: o.文 } : {}) }); }
        if (口 === '書庫に書く/作る') { const n = d.題 + '.md', kk = d.段.concat(n).join('/'); 門.書.push({ k: kk, 作: true }); 門.棚[kk] = { 体: d.文, 版: 1 }; return r.fulfill({ json: { 根: d.根, 段: d.段, 名: n, 版: '1', 更新: '2026-12-25 11' } }); }
        return r.fulfill({ status: 502, json: { わけ: '試し' } });
      }
      if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
      let f = path.join(根, 道); if (f.endsWith('/')) f += 'index.html'; if (!fs.existsSync(f)) { 門.無い.push(道); return r.fulfill({ status: 404, body: '' }); } return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
    });
    const p = await ctx.newPage(); p.setDefaultTimeout(8000); p.誤 = []; p.読 = []; p.on('pageerror', e => { if (!/serviceWorker|Unexpected token '\]'/.test(String(e))) p.誤.push(String(e).slice(0, 300)); }); /* serviceWorker の字は 試しの道具（playwright）が 切り離した枠で出すもの、']' は わざとこわしたページのもの */ p.on('request', q => p.読.push(decodeURIComponent(q.url()))); p.on('dialog', d => d.accept(p.答字)); await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(2800); p.ctx = ctx; return p;
  }
  const 窓へ = p => p.evaluate(() => { [...document.querySelectorAll('.土台-メニューの品')].find(e => e.textContent.includes('作業場')).click(); });
  const 押 = async (p, t, 中) => { const r = await p.evaluate(([t, 中]) => { const e = [...document.querySelectorAll((中 || '.sg') + ' button,.部-選び button')].filter(e => e.offsetParent && !e.disabled && (e.textContent.includes(t) || e.title === t)).pop(); if (e) e.click(); return !!e; }, [t, 中]); await p.waitForTimeout(150); return r; };
  const 写す = async (p, n) => { if (先) await p.screenshot({ path: path.join(先, n + '.png') }); };
  const 枠 = async p => { const h = await p.$('.sg-見 iframe:not([data-裏])'); return h && h.contentFrame(); };
  const 中で押す = async (p, 所) => { const f = await 枠(p); await f.locator(所).first().scrollIntoViewIfNeeded(); await f.locator(所).first().click({ force: true, position: { x: 6, y: 6 } }); await p.waitForTimeout(350); };
  const 所字 = p => p.evaluate(() => (document.querySelector('.sg-欄') || {}).placeholder || '');
  const 頼む = async (p, t) => { await p.locator('.sg-欄').fill(t); await p.locator('.sg-下 button[title="頼む"]').click(); };
  const 直し = (ひ, ...a) => ひ + '\n《直し》\n' + a.map(x => '《元》\n' + x[0] + '\n《新》\n' + x[1]).join('\n') + '\n《おわり》';
  const はみ = p => p.evaluate(() => { const s = document.querySelector('.sg'), W = s.getBoundingClientRect().right; return [...s.querySelectorAll('button,textarea,span,div')].filter(e => e.offsetParent && !e.closest('.sg-流,.sg-項々') && e.getBoundingClientRect().right > W + 1).map(e => e.className + ':' + e.textContent.slice(0, 20)).slice(0, 5); });

  if (process.env.SAGYOU) { // 本物の棚の写しで: 全部の品と項目が開き、絵が出て、押せる
    for (const [幅, 高] of [[390, 800], [330, 560], [1280, 800]].filter(x => !組 || 組 === String(x[0]))) {
      const 門 = 門を作る(), p = await 開く(門, 幅, 高); await 窓へ(p); await p.waitForTimeout(1800); await 写す(p, 'h' + 幅 + '_家'); 見る(幅 + ': 家に はみ出しなし', !(await はみ(p)).length, await はみ(p));
      const 品々 = await p.evaluate(() => [...document.querySelectorAll('.sg-品')].map(e => e.getAttribute('data-品'))); 見る(幅 + ': 品が並ぶ', 品々.length >= 1, 品々);
      for (const id of 品々) {
        await p.locator('.sg-品[data-品="' + id + '"]').click(); await p.waitForTimeout(3500); await 写す(p, 'h' + 幅 + '_' + id); const f = await 枠(p);
        if (f) {
          const 絵 = await f.evaluate(() => [...document.images].filter(e => e.offsetParent && e.getBoundingClientRect().top < innerHeight && !(e.naturalWidth > 1)).map(e => e.alt || e.src.slice(0, 60))); 見る(幅 + ' ' + id + ': 見えている絵が出ている', !絵.length, 絵);
          const 項 = await p.evaluate(() => [...document.querySelectorAll('.sg-項')].map(e => e.getAttribute('data-項'))), 悪 = [];
          for (const k of 項) { await p.locator('.sg-項[data-項="' + k + '"]').click(); await p.waitForTimeout(700); if (幅 === 390) await 写す(p, 'h' + 幅 + '_' + id + '_' + k); const 見え = await f.evaluate(() => { const e = document.elementFromPoint(innerWidth / 2, Math.min(80, innerHeight / 3)); return e ? (e.closest('section,header,footer,[id]') || e).className + '#' + (e.closest('[id]') || {}).id : ''; }); 悪.push(k + '→' + 見え); }
          console.log('   ', id, 悪.join(' | ')); 見る(幅 + ' ' + id + ': はみ出しなし', !(await はみ(p)).length, await はみ(p));
        }
        await 押(p, '品の一覧へ'); await p.waitForTimeout(300);
      }
      見る(幅 + ': 画面のまちがいなし', !p.誤.length, p.誤); await p.ctx.close();
    }
    await b.close(); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
  }

  if (組 === '測') { // 前の版とくらべる時は、この試しを前の版の置き場に写して回す
    for (const [幅, 高] of [[360, 740], [412, 860], [330, 560]]) { const p = await 開く(門を作る(), 幅, 高); await 窓へ(p); await p.waitForTimeout(1500); await p.locator('.sg-品[data-品="mise"]').click(); await p.waitForTimeout(2000); const 高さ = () => p.evaluate(() => Math.round(document.querySelector('.sg-見').getBoundingClientRect().height)), 出 = [];
      for (const k of ['内容', 'デザイン']) { await 押(p, k); await 中で押す(p, 'h1'); 出.push(k + ' ' + await 高さ()); await 写す(p, '測' + 幅 + k); await 中で押す(p, 'h1'); }
      if (await 押(p, 'たたむ', '.sg-下')) { await 中で押す(p, 'h1'); 出.push('たたむ ' + await 高さ()); await 写す(p, '測' + 幅 + 'たたむ'); } console.log(幅 + 'x' + 高 + ': ' + 出.join('・') + '（全体 ' + await p.evaluate(() => Math.round(document.querySelector('.sg').getBoundingClientRect().height)) + '）'); await p.ctx.close(); }
    await b.close(); return;
  }
  if (!組 || 組 === '切') { // 12-25 けんじ「なんかパソコンから繋がらないんだ」: 門が1度こけても、開き直さずに自分で戻る
    const 品数 = p => p.locator('.sg-品').count(), 字 = p => p.evaluate(() => (document.querySelector('.sg') || {}).innerText || '');
    { const 門 = 門を作る(); let 回 = 0; 門.わざと = 口 => /木の中/.test(口) && 回++ < 1 ? 404 : 0; const p = await 開く(門, 1280, 800); await 窓へ(p); await p.waitForTimeout(4000); 見る('切: 門が1度 404 で、直の道も通れない時、開き直さずに読める', await 品数(p) >= 1, [await 字(p), 門.直数]); 見る('切: 直の道は 1度ためすだけ', 門.直数 === 1, 門.直数); await p.locator('.sg-品[data-品="mise"]').click(); await p.waitForTimeout(2000); 見る('切: そのままページも開く', !!(await 枠(p)), await 字(p)); await p.ctx.close(); }
    { const 門 = 門を作る(); let 回 = 0; 門.直 = true; 門.直数 = 0; 門.わざと = 口 => /木の中/.test(口) && 回++ < 1 ? 404 : 0; const p = await 開く(門, 1280, 800); await 窓へ(p); await p.waitForTimeout(3000); 見る('切: 直の道が通れる所では、直で読める', await 品数(p) >= 1 && 門.直数 >= 2, 門.直数); await p.evaluate(() => { const n = Date.now; Date.now = () => n() + 61e3; }); const 前 = [門.直数, 門.門数 || 0]; await 押(p, '新しくする'); await p.waitForTimeout(1500); 見る('切: 1分たったら 門へ戻る', 門.直数 === 前[0] && 門.門数 > 前[1], [前, 門.直数, 門.門数]); await p.ctx.close(); }
    { const 門 = 門を作る(); 門.わざと = (口, 新) => 新 ? '切' : 0; const p = await 開く(門, 1280, 800); await 窓へ(p); await p.waitForTimeout(700); 見る('切: 遅い読みが切れる回線でも、門の写しで品が出る', await 品数(p) >= 1, await 字(p)); await p.waitForTimeout(3500); 見る('切: 写しで見せている時は そう言う（道と秒つき）', /今は端末の写し.*門の道・[\d.]+秒/.test(await 字(p)), await 字(p)); 見る('切: 写しの棚では 帳を書かない', !門.書.length, 門.書); await p.locator('.sg-品[data-品="mise"]').click(); await p.waitForTimeout(2500); 見る('切: ページも写しで開く', !!(await 枠(p)) && !p.誤.length, [await 字(p), p.誤]); await p.ctx.close(); }
    for (const [幅, 高] of [[1280, 800], [330, 560]]) { const 門 = 門を作る(); 門.わざと = () => '切'; const p = await 開く(門, 幅, 高); await 窓へ(p); await p.waitForTimeout(幅 > 700 ? 4500 : 4500); 見る('切 ' + 幅 + ': 全部だめな時は わけに 道・秒・何を', /読めなかったよ/.test(await 字(p)) && /（門の道・[\d.]+秒・書庫の棚）/.test(await 字(p)), await 字(p)); 見る('切 ' + 幅 + ': はみ出しなし', !(await はみ(p)).length, await はみ(p)); await 写す(p, '切' + 幅); 門.わざと = null; await 押(p, '新しくする'); await p.waitForTimeout(1500); 見る('切 ' + 幅 + ': つながったら 🔄 で出る', await 品数(p) >= 1, await 字(p)); await p.ctx.close(); }
  }
  if (!組 || 組 === '板') for (const [幅, 高] of [[390, 800], [330, 560], [1280, 800]]) {
    const 門 = 門を作る(), p = await 開く(門, 幅, 高), N = '板 ' + 幅 + ': ', 高さ = () => p.evaluate(() => document.querySelector('.sg-見').getBoundingClientRect().height), 枠の下 = async 所 => (await 枠(p)).evaluate(s => { const r = document.querySelector(s).getBoundingClientRect(); return [r.top, r.bottom, innerHeight]; }, 所);
    await 窓へ(p); await p.waitForTimeout(1500); await p.locator('.sg-品[data-品="mise"]').click(); await p.waitForTimeout(2000); await 押(p, '内容'); await 中で押す(p, 'h1'); const 開 = await 高さ();
    見る(N + '開いている板は3段（タブ・道具・打つ欄）', await p.evaluate(() => document.querySelector('.sg-上段').children.length === 2 && document.querySelector('.sg-下').getBoundingClientRect().height < 160), await p.evaluate(() => document.querySelector('.sg-下').getBoundingClientRect().height));
    見る(N + '指で押せる大きさ（36px から）', await p.evaluate(() => [...document.querySelectorAll('.sg-下 button')].filter(e => e.offsetParent).every(e => { const r = e.getBoundingClientRect(); return r.height >= 35.5 && r.width >= 32; })), await p.evaluate(() => [...document.querySelectorAll('.sg-下 button')].filter(e => e.offsetParent).map(e => { const r = e.getBoundingClientRect(); return e.textContent + Math.round(r.width) + 'x' + Math.round(r.height); })));
    await 押(p, 'たたむ', '.sg-下'); await p.waitForTimeout(300); const 閉 = await 高さ(); await 写す(p, '板' + 幅 + '_たたむ'); 見る(N + 'たたむと 打つ欄の1段だけ', 閉 > 開 + 60 && await p.evaluate(() => document.querySelector('.sg-上段').children.length === 0 && document.querySelector('.sg-下').getBoundingClientRect().height < 75), [開, 閉]); 見る(N + 'たたんでも はみ出しなし', !(await はみ(p)).length, await はみ(p));
    await 中で押す(p, '.haku'); 見る(N + 'たたんだまま、別の所を選べる・どこかが分かる', /✍.*毎日のめんどう/.test(await 所字(p)), await 所字(p)); 門.答え = () => 直し('短くしたよ', ['毎日のめんどうを、\nひとつずつ減らします。', 'めんどうを減らします。']); await 頼む(p, '短く'); await p.waitForTimeout(3800); await 写す(p, '板' + 幅 + '_たたんで返事'); 見る(N + 'たたんだまま頼めて、返事の札も出る', await p.evaluate(() => /短くしたよ/.test((document.querySelector('.sg-返') || {}).innerText || '')) && await (await 枠(p)).evaluate(() => /^めんどう/.test(document.querySelector('.haku').textContent))); await 押(p, 'これでいく');
    await p.reload(); await p.waitForTimeout(2500); if (!(await p.evaluate(() => { const e = document.querySelector('.sg'); return !!(e && e.offsetParent); }))) await 窓へ(p); await p.waitForTimeout(2500); 見る(N + '宿を開き直しても、たたんだまま', await p.evaluate(() => !!document.querySelector('.sg-見').offsetParent && document.querySelector('.sg-上段').children.length === 0));
    // 下のほうを押してから板を開く → 隠れない
    { const f = await 枠(p), y = await f.evaluate(() => { const e = document.querySelector('#mise h2'); scrollTo(0, 0); scrollBy(0, e.getBoundingClientRect().bottom - innerHeight + 6); return 1; }); await p.waitForTimeout(300); await f.locator('#mise h2').click({ position: { x: 4, y: 4 }, force: true }); await p.waitForTimeout(700); await 押(p, '道具を開く'); await p.waitForTimeout(900); const r = await 枠の下('#mise h2'); 見る(N + '板を開いても、選んだ所が隠れない', r[1] <= r[2] + 1 && r[0] >= 0, r); await 写す(p, '板' + 幅 + '_開いた'); }
    // 書きかけは品ごと
    await p.locator('.sg-欄').fill('書きかけ'); await 押(p, '品の一覧へ'); await p.locator('.sg-品[data-品="manga"]').click(); await p.waitForTimeout(500); const 別 = await p.locator('.sg-欄').inputValue(); await 押(p, '品の一覧へ'); await p.locator('.sg-品[data-品="mise"]').click(); await p.waitForTimeout(1500); 見る(N + '書きかけの字は、別の品へ持ちこさない・戻ると残っている', 別 === '' && await p.locator('.sg-欄').inputValue() === '書きかけ', 別);
    見る(N + 'まちがいなし', !p.誤.length, p.誤); await p.ctx.close();
  }
  for (const [幅, 高] of [[390, 800], [330, 560], [1280, 800]].filter(x => !組 || 組 === String(x[0]) || 組 === x[0] + '前')) {
    const 門 = 門を作る(), p = await 開く(門, 幅, 高), N = 幅 + ': ', 店 = '作業場/試しの計画/お店.md', 帳 = '作業場/試しの計画/帳.md', 今の頁 = () => { return 芯.ほどく(門.棚[店].体).中; };
    見る(N + '起動では中身を読まない・⚠ 配線 なし・まちがいなし', !p.読.some(x => /作業場_中|作業場の芯|作業場の指/.test(x)) && !(await p.evaluate(() => /⚠ 配線/.test(document.body.innerText))) && !p.誤.length, [p.誤, await p.evaluate(() => 土台.様子().まちがい)]);
    await 窓へ(p); await p.waitForTimeout(1500); await 写す(p, 幅 + '_0_家'); 見る(N + '家に品が2つ・仕上がりの数', await p.evaluate(() => document.querySelectorAll('.sg-品').length === 2 && /0 \/ 10/.test(document.querySelector('.sg-家').innerText)), await p.evaluate(() => document.querySelector('.sg').innerText)); 見る(N + '家に はみ出しなし', !(await はみ(p)).length, await はみ(p));
    await p.locator('.sg-品[data-品="mise"]').click(); await p.waitForTimeout(2200); await 写す(p, 幅 + '_1_品'); let f = await 枠(p); 見る(N + 'ページが開き、項目の札が3つ', !!f && await f.evaluate(() => document.querySelector('h1').textContent === '試しのお店です' && document.querySelectorAll('#narabi li').length === 2) && await p.evaluate(() => document.querySelectorAll('.sg-項').length === 3));
    見る(N + 'ページの絵が保管庫から出る', f && await f.evaluate(() => /^blob:/.test(document.images[0].src) && document.images[0].naturalWidth === 1), f && await f.evaluate(() => document.images[0].src.slice(0, 40)));
    見る(N + 'ページは宿から切り離されている', f && await f.evaluate(() => { try { return !parent.document; } catch (e) { return true; } }) && await f.evaluate(() => { try { return !localStorage; } catch (e) { return true; } }));
    // 押す → 選ぶ
    await 中で押す(p, 'h1'); 見る(N + '押した所が選ばれる', /試しのお店です/.test(await 所字(p)), await 所字(p)); await 写す(p, 幅 + '_2_選んだ'); 見る(N + '品の画面に はみ出しなし', !(await はみ(p)).length, [await はみ(p), await p.evaluate(() => [...document.querySelectorAll('.sg-打,.sg-打>*,.sg-下,.sg')].map(e => e.className + Math.round(e.getBoundingClientRect().left) + '-' + Math.round(e.getBoundingClientRect().right)))]); await 中で押す(p, '#osu'); 見る(N + '選ぶ時は、ページのボタンが動かない', await (await 枠(p)).evaluate(() => document.getElementById('kazu').textContent === '0回'));
    // 自分で直す（デザイン）
    await 中で押す(p, 'h1'); const 大 = async () => (await 枠(p)).evaluate(() => parseFloat(getComputedStyle(document.querySelector('h1')).fontSize)), 前大 = await 大(); await 押(p, 'A＋'); await p.waitForTimeout(700); const 後大 = await 大(); await 押(p, 'A＋'); await 押(p, 'A＋'); await p.waitForTimeout(1200); const 三大 = await 大();
    見る(N + 'A＋ でその場で大きくなり、続けて押しても効く', 後大 > 前大 * 1.05 && 三大 > 後大 * 1.1, [前大, 後大, 三大]); 見る(N + '直しても、選んだ所はそのまま', /試しのお店です/.test(await 所字(p)), await 所字(p)); await 押(p, '字の色'); await p.locator('.sg-色').nth(1).click(); await p.waitForTimeout(700); 見る(N + '色はページの色の名前のまま入る', /試しのお店です/.test(await 所字(p)) && await (await 枠(p)).evaluate(() => /var\(--/.test(document.querySelector('h1').getAttribute('style'))), await (await 枠(p)).evaluate(() => document.querySelector('h1').getAttribute('style'))); await 写す(p, 幅 + '_3_色');
    // 自分で直す（内容）
    await 押(p, '内容'); await 押(p, '字を自分で直す'); await p.locator('.sg-字ら textarea').first().fill('試しのお店へ、ようこそ'); await 写す(p, 幅 + '_4_字'); await 押(p, 'これにする'); await p.waitForTimeout(800); 見る(N + '言葉を自分で直せる', await (await 枠(p)).evaluate(() => document.querySelector('h1').textContent === '試しのお店へ、ようこそ'));
    await 中で押す(p, '#narabi li'); await 押(p, '字を自分で直す'); 見る(N + 'ページが動いて出した字も、元の1か所が見つかれば直せる', await p.evaluate(() => { const e = document.querySelector('.sg-字ら textarea'); return !!e && !e.disabled && e.value === 'あかい箱'; }), await p.evaluate(() => document.querySelector('.sg-下').innerText)); if (await p.locator('.sg-字ら textarea:enabled').count()) { await p.locator('.sg-字ら textarea').first().fill('まっかな箱'); await 押(p, 'これにする'); await p.waitForTimeout(800); } 見る(N + '台本の字も替わる', await (await 枠(p)).evaluate(() => document.querySelector('#narabi li').textContent === 'まっかな箱'));
    // 保管庫へ
    await p.waitForTimeout(幅 === 390 ? 9000 : 9000); 見る(N + '少し待つと保管庫へ（差だけ）', /ようこそ/.test(今の頁()) && /まっかな箱/.test(今の頁()) && 門.書.filter(x => x.k === 店).every(x => JSON.stringify(x.d.直し).length < 3000), 門.書.map(x => [x.k, JSON.stringify(x.d || '').length]));
    // 頼む → 返事 → 前と後 → これでいく
    let 返 = null; 門.答え = t => 返 && 返(t); await 押(p, 'デザイン'); await 中で押す(p, '.haku'); await 頼む(p, 'もっと目立たせて'); await p.waitForTimeout(3300); await 写す(p, 幅 + '_5_待ち'); const t1 = 門.手紙[0];
    見る(N + '手紙: 1通・押した所・頼み・返し方', 門.手紙.length === 1 && t1.文.startsWith('【文書の窓】') && /もっと目立たせて/.test(t1.文) && /haku/.test(t1.文) && /《直し》/.test(t1.文) && /デザイン/.test(t1.文), t1 && t1.文); 見る(N + '待ちが見える', /もっと目立たせて.*秒/.test(await p.evaluate(() => (document.querySelector('.sg-待字') || {}).textContent || '')));
    await 中で押す(p, 'h1'); await 押(p, 'まん中に寄せる'); await p.waitForTimeout(600); 返 = () => 直し('目立たせたよ♪', ['.haku{font-size:15px}', '.haku{font-size:22px;font-weight:700}']); await p.waitForTimeout(3800); await 写す(p, 幅 + '_6_返事');
    見る(N + '返事が目の前のページに入り、待つ間の自分の直しも残る', await (await 枠(p)).evaluate(() => getComputedStyle(document.querySelector('.haku')).fontSize === '22px' && getComputedStyle(document.querySelector('h1')).textAlign === 'center') && await p.evaluate(() => /目立たせたよ/.test(document.querySelector('.sg-返').innerText))); 見る(N + '返事の札も はみ出しなし', !(await はみ(p)).length, await はみ(p));
    await 押(p, '前を見る'); await p.waitForTimeout(1200); await 写す(p, 幅 + '_7_前'); 見る(N + '前を見る', await (await 枠(p)).evaluate(() => getComputedStyle(document.querySelector('.haku')).fontSize === '15px') && await p.evaluate(() => !document.querySelector('.sg-札').hidden)); await 押(p, '後を見る'); await p.waitForTimeout(200); 見る(N + '後を見る', await (await 枠(p)).evaluate(() => getComputedStyle(document.querySelector('.haku')).fontSize === '22px'));
    await 押(p, '戻す'); await p.waitForTimeout(900); 見る(N + '戻すと、その直しだけが戻る', await (await 枠(p)).evaluate(() => getComputedStyle(document.querySelector('.haku')).fontSize === '15px' && getComputedStyle(document.querySelector('h1')).textAlign === 'center') && !(await p.locator('.sg-返').count()));
    // ページがこわれる直しは入れない
    返 = null; await 中で押す(p, 'h2'); await 頼む(p, 'こわして'); await p.waitForTimeout(400); 返 = () => 直し('直したよ', ['var 品 = [', 'var 品 = [[(']); await p.waitForTimeout(4500); 見る(N + 'ページがこわれる直しは入れない', await p.evaluate(() => /こわれる/.test((document.querySelector('.sg-返') || {}).innerText || '')) && await (await 枠(p)).evaluate(() => document.querySelectorAll('#narabi li').length === 2), await p.evaluate(() => (document.querySelector('.sg-返') || {}).innerText)); await 押(p, '閉じる');
    // 場所が見つからない返事 → 全文でもう1回
    返 = null; const 数 = 門.手紙.length; await 頼む(p, '全文を見て'); await p.waitForTimeout(400); 返 = t => 門.手紙.indexOf(t) === 数 ? '《全文ください》' : 直し('見たよ', ['<h2>品物</h2>', '<h2>ならんでいる品物</h2>']); await p.waitForTimeout(7500); 見る(N + '《全文ください》 には全文で送り直す', 門.手紙.length === 数 + 2 && 門.手紙[数 + 1].文.includes('id="owari"') && await (await 枠(p)).evaluate(() => /ならんでいる/.test(document.querySelector('#mise h2').textContent)), 門.手紙.slice(数).map(t => t.文.length)); await 押(p, 'これでいく');
    // ふせん・仕上がり・表
    await 中で押す(p, 'h1'); await p.locator('.sg-欄').fill('あとで冬の感じにする'); await 押(p, 'ふせんにして貼っておく'); await 押(p, '仕上がり', '.sg-下'); await 押(p, '仕上がりの表とふせん'); await p.waitForTimeout(300); await 写す(p, 幅 + '_8_表'); 見る(N + '表に ふせんと仕上がりが出る', await p.evaluate(() => /冬の感じ/.test(document.querySelector('.sg-表').innerText) && /仕上がり 1 \/ 6/.test(document.querySelector('.sg-表').innerText)), await p.evaluate(() => document.querySelector('.sg-表').innerText)); 見る(N + '表に はみ出しなし', !(await はみ(p)).length, await はみ(p)); await p.waitForTimeout(3600); 見る(N + '帳が保管庫にできる', 門.棚[帳] && /冬の感じ/.test(門.棚[帳].体), Object.keys(門.棚));
    const 数2 = 門.手紙.length; 返 = () => 直し('冬にしたよ', ['--paper:#fffdf7', '--paper:#eef6ff']); await 押(p, '頼む', '.sg-ふ'); await p.waitForTimeout(3800); 見る(N + 'ふせんから頼める', 門.手紙.length === 数2 + 1 && /冬の感じ/.test(門.手紙[数2].文) && await (await 枠(p)).evaluate(() => getComputedStyle(document.body).backgroundColor === 'rgb(238, 246, 255)')); await 押(p, 'これでいく');
    // 触る
    await 押(p, 'ページを動かしてみる'); await (await 枠(p)).locator('#osu').click({ force: true }); 見る(N + '触る にするとページのボタンが動く', await (await 枠(p)).evaluate(() => document.getElementById('kazu').textContent === '1回')); await 押(p, '直すに戻る');
    // 項目の札・前の形・使い方
    await p.locator('.sg-項[data-項="owari"]').click(); await p.waitForTimeout(900); 見る(N + '項目の札でその所へ', await (await 枠(p)).evaluate(() => { const r = document.getElementById('owari').getBoundingClientRect(); return r.top < innerHeight - 40 && r.bottom > 0; })); await 押(p, 'ほかのこと'); await 写す(p, 幅 + '_9_ほか'); await 押(p, '前の形'); await p.waitForTimeout(200); await 写す(p, 幅 + '_10_前の形'); 見る(N + '前の形が並ぶ', await p.evaluate(() => document.querySelectorAll('.sg-表 .部-行').length >= 4)); await 押(p, '‹ ページ'); await 押(p, 'ほかのこと'); await 押(p, '使い方'); await p.waitForTimeout(200); await 写す(p, 幅 + '_11_使い方'); 見る(N + '使い方', await p.evaluate(() => /ふせん/.test((document.querySelector('.sg-表') || {}).innerText || ''))); await 押(p, '‹ 戻る');
    // 届いた直し（Duet や PC から置いた紙）
    await 押(p, '品の一覧へ'); 門.棚['作業場/試しの計画/直し_mise_001.md'] = { 版: 1, 体: '品: mise\nだれ: セツナ\nひとこと: 見出しを短くしたよ\n\n《直し》\n《元》\n<h2>相談する</h2>\n《新》\n<h2>ご相談</h2>\n《おわり》\n' }; await 押(p, '新しくする'); await p.waitForTimeout(1200); 見る(N + '届いた直しの印が出る', await p.evaluate(() => /📬/.test(document.querySelector('.sg-家').innerText))); await 写す(p, 幅 + '_12_届いた'); await p.locator('.sg-品[data-品="mise"]').click(); await p.waitForTimeout(3000); 見る(N + '届いた直しが入って見える', await p.evaluate(() => /見出しを短く/.test((document.querySelector('.sg-返') || {}).innerText || '')) && await (await 枠(p)).evaluate(() => document.querySelector('#owari h2').textContent === 'ご相談'), await p.evaluate(() => document.querySelector('.sg-下').innerText)); await 押(p, 'これでいく');
    // よそで変わっていた時（別の端末）
    await p.waitForTimeout(9000); { const x = 門.棚[店]; x.体 = x.体.replace('相談の窓口へ', '相談の窓口はこちら'); x.版++; } await 中で押す(p, 'h2'); await 押(p, 'デザイン'); await 押(p, 'A＋'); await p.waitForTimeout(10000); 見る(N + 'よその直しと両方残る', /相談の窓口はこちら/.test(今の頁()) && /<h2 style="font-size/.test(今の頁()) && await (await 枠(p)).evaluate(() => /こちら/.test(document.querySelector('#owari a').textContent)), 今の頁().slice(900, 1500));
    // 項目だけの品
    await 押(p, '品の一覧へ'); await p.locator('.sg-品[data-品="manga"]').click(); await p.waitForTimeout(700); await 写す(p, 幅 + '_13_項目だけ'); 見る(N + '項目だけの品は表が出る・発信へ行ける', await p.evaluate(() => /説明の文/.test(document.querySelector('.sg-表').innerText) && /「発信」を開く/.test(document.querySelector('.sg-表').innerText)), await p.evaluate(() => document.querySelector('.sg').innerText)); 見る(N + '項目だけの品も はみ出しなし', !(await はみ(p)).length, await はみ(p));
    見る(N + '画面のまちがいなし', !p.誤.length, p.誤); await p.ctx.close();
  }
  for (const [幅, 高] of [[390, 800], [330, 560], [1280, 800]].filter(x => !組 || 組 === String(x[0]) || 組 === x[0] + 'あと')) { // あと: 開き直し・品を足す・止まっている時
    const 門 = 門を作る(), p = await 開く(門, 幅, 高), N = 幅 + ': '; await 窓へ(p); await p.waitForTimeout(1500); let 返 = null; 門.答え = t => 返 && 返(t);
    const 現す = async () => { if (!(await p.evaluate(() => { const e = document.querySelector('.sg'); return !!(e && e.offsetParent); }))) await 窓へ(p); await p.waitForTimeout(1500); };
    // 閉じて開き直しても、待っている頼みの返事を受けとる
    await p.locator('.sg-品[data-品="mise"]').click(); await p.waitForTimeout(1800); 返 = null; await 中で押す(p, '.haku'); await 頼む(p, '開き直しても届いて'); await p.waitForTimeout(500); await p.reload(); await p.waitForTimeout(2500); 返 = () => 直し('届いたよ', ['.haku{font-size:15px}', '.haku{font-size:19px}']); await p.waitForTimeout(4000); await 現す(); await p.waitForFunction(() => /届いたよ/.test((document.querySelector('.sg-返') || {}).innerText || ''), null, { timeout: 25000 }).catch(() => { }); await p.waitForTimeout(500); await 写す(p, 幅 + '_16_開き直し'); 見る(N + '宿を開き直しても、頼んだ直しが入る', await p.evaluate(() => /届いたよ/.test((document.querySelector('.sg-返') || {}).innerText || '')) && await (await 枠(p)).evaluate(() => getComputedStyle(document.querySelector('.haku')).fontSize === '19px'), await p.evaluate(() => document.querySelector('.sg').innerText.slice(0, 400)));
    await 押(p, 'これでいく');
    // 品を足す
    await 押(p, '品の一覧へ'); p.答字 = '新しい看板'; await 押(p, '品を足す'); await 押(p, '新しいページ', '.部-選び'); await p.waitForTimeout(400); await 写す(p, 幅 + '_14_名前'); const 欄 = p.locator('input:visible,textarea:visible').last(); if (!(await p.evaluate(() => /新しい看板/.test(document.querySelector('.sg').innerText))) && await 欄.count()) { await 欄.fill('新しい看板'); await p.keyboard.press('Enter'); await p.waitForTimeout(200); await p.evaluate(() => { const e = [...document.querySelectorAll('button')].filter(e => e.offsetParent && /^(決める|OK|いいよ|できた|これにする)$/.test(e.textContent.trim())).pop(); if (e) e.click(); }); } await p.waitForTimeout(3000); await 写す(p, 幅 + '_15_足した'); 見る(N + '品を足せる（保管庫に札とページができ、すぐ開く）', Object.keys(門.棚).filter(k => /新しい看板/.test(k)).length === 2 && await p.evaluate(() => /新しい看板/.test(document.querySelector('.sg-名').textContent)), [Object.keys(門.棚), await p.evaluate(() => document.querySelector('.sg').innerText.slice(0, 200))]);
    // 保管庫が止まっていても、写しで開ける
    await 押(p, '品の一覧へ'); 門.書庫止 = true; await p.reload(); await p.waitForTimeout(2500); await 現す(); if (!(await p.locator('.sg-品').first().isVisible())) await 押(p, '品の一覧へ'); await p.locator('.sg-品[data-品="mise"]').click(); await p.waitForTimeout(2500); 見る(N + '保管庫が止まっていても、端末の写しで開ける', !!(await 枠(p)) && await (await 枠(p)).evaluate(() => /試しのお店/.test(document.querySelector('h1').textContent)));
    見る(N + '画面のまちがいなし', !p.誤.length, p.誤); await p.ctx.close();
  }
  await b.close(); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
