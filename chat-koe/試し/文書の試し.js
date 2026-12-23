// いっしょに書く（文書の窓）の試し（12-22）。使い方:  NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/文書の試し.js [写す先か -] [芯|390|1280|しまう|切|声|息|相手|まぜ|はやさ|頼|束|書出|席|作る]（組を書くとその組だけ）
// ・芯（文書の直し.js）は node でそのまま。画面は にせの門（本物の宿・鍵・愛莉・書庫には触らない）。文書は全部ここで作った物
const fs = require('fs'), path = require('path'), 芯 = require('../塊/文書の直し.js');
const 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : '', 組 = process.argv[3] || '';
let 落ち = 0; function 見る(名, ok, 補) { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + (補 === undefined ? '' : JSON.stringify(補)).slice(0, 700))); }

// ---------- 芯
if (!組 || 組 === '芯') {
  const w = ['あ', 'い', '\n', '\n\n', '- a\n', '## x\n', '同じ行\n', 'えお'], r = n => Math.floor(Math.random() * n), g = n => Array.from({ length: n }, () => w[r(w.length)]).join('');
  let 悪 = null; for (let i = 0; i < 8000 && !悪; i++) { const a = g(r(30)); let b = a; for (let j = 0; j <= r(4); j++) { const p = r(b.length + 1), q = Math.min(b.length, p + r(5)); b = b.slice(0, p) + g(r(3)) + b.slice(q); } const o = 芯.当てる(a, 芯.差(a, b), { 厳しく: true }); if (o.文 !== b) 悪 = [a, b, o]; }
  見る('芯: 差 → 当てる で必ず同じ文になる（でたらめ8000回）', !悪, 悪);
  const 文 = '# 題\n\n一つ目の文です。\n\n二つ目の文です。\n\n- い\n- ろ\n';
  let o = 芯.当てる(文, [{ 元: '二つ目の文です。', 新: '2つ目。' }, { 元: 'もう無い字', 新: 'x' }]);
  見る('芯: 元が残っている所だけ替わり、無い所は入れずに返す', o.文.includes('2つ目。') && o.結果[1].ok === false && o.結果[1].わけ === 'ない', o);
  o = 芯.当てる(文, [{ 元: '一つ目の\n文です。', 新: '1。' }]); 見る('芯: 途中で改行が入った 元 でも見つける', o.文.includes('\n1。\n'), o);
  o = 芯.当てる('あ\n\nあ\n\nあ', [{ 元: 'あ', 新: 'い' }], { 目安: 3 }); 見る('芯: 同じ字がいくつもある時は、見ている所に近い方', o.文 === 'あ\n\nい\n\nあ', o.文);
  o = 芯.当てる(文, [{ 元: '一つ目の文です。', 新: '' }]); 見る('芯: 段を消すと、空いた行も1つにまとまる', o.文 === '# 題\n\n二つ目の文です。\n\n- い\n- ろ\n', o.文);
  let x = 芯.読み解く('短くしたよ♪\n《直し》\n《元》\nあ\nい\n《新》\nう\n《元》\nえ\n《新》\n\n《おわり》'); 見る('芯: 返事を読み解く（2か所・片方は消す）', x.ひとこと === '短くしたよ♪' && x.直し.length === 2 && x.直し[0].元 === 'あ\nい' && x.直し[1].新 === '', x);
  x = 芯.読み解く('このままでいいと思うよ。'); 見る('芯: ひとことだけの返事', !x.直し.length && x.ひとこと && !x.壊れ, x);
  x = 芯.読み解く('```\n《直し》\n《元》\nあ\n《新》\nい\n《おわり》\n```'); 見る('芯: ``` で包まれていても読める', x.直し.length === 1 && x.直し[0].新 === 'い' && !x.ひとこと, x);
  const m = { 始: 10, 終: 20 }; 芯.ずらす(m, 0, 2, 5); 見る('芯: 前が3字のびると印も3字うしろ', m.始 === 13 && m.終 === 23 && !m.触, m); 芯.ずらす(m, 15, 16, 0); 見る('芯: 中を触ると 触 の印', m.終 === 22 && m.触, m);
}
if (!process.env.CHROMIUM || 組 === '芯') { console.log('（CHROMIUM がないので 画面の試しは飛ばした）'); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0); }

// ---------- 画面
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.webmanifest': 'application/json' };
const 本文 = '# （試し）会のお知らせ\n\nはじめの段です。\n\nここは長くて読みにくい文なので、もっと短くしたいと思っているところです。\n\n- 一つ\n- 二つ\n\nおわりの段です。\n';
(async () => {
  const { chromium } = require('playwright'), b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'].concat(組 === '声' || 組 === '息' || 組 === '相手' || !組 ? ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--use-file-for-fake-audio-capture=' + 声の音()] : []) });
  // 声の代わりの音: 2秒鳴って4秒黙る、のくり返し
  function 声の音() { const Hz = 16000, 息 = 組 === '息', n = Hz * (息 ? 12 : 組 === '相手' ? 60 : 6), 鳴る = i => { const s = i / Hz; return 息 ? s < 1.5 || (s >= 3.1 && s < 5) : s < 2; },  b = Buffer.alloc(44 + n * 2); b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(Hz, 24); b.writeUInt32LE(Hz * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40); for (let i = 0; i < n; i++) if (鳴る(i)) b.writeInt16LE(Math.round(9000 * Math.sin(i / 8) * (0.6 + 0.4 * Math.sin(i / 900))), 44 + i * 2); const f = path.join(fs.mkdtempSync(path.join(require('os').tmpdir(), 'koe-')), 'a.wav'); fs.writeFileSync(f, b); return f; }
  // にせの門: 手紙（門の口）と、書庫（棚・本・直す・戻す）
  function 門を作る() { return { 手紙: [], 答え: null, 見張り: 3000, 止: '', 本: { 文: 本文, 版: 1 }, 控え: {}, 書いた: 0, 無い: [], 箱: [], ド: [] }; }
  async function 開く(門, 幅, 高, 仕込み) {
    const ctx = await b.newContext({ viewport: { width: 幅, height: 高 }, serviceWorkers: 'block', hasTouch: 幅 < 700 }); if (仕込み) await ctx.addInitScript(仕込み);
    await ctx.route(/.*/, async r => {
      const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname), 体 = r.request().postData() || '';
      if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
      if (道 === '/_saki' && 門.写し && /引き出しの写し/.test(u.searchParams.get('する') || '')) return r.fulfill({ json: { 印: '写' + 門.写し.length, 行: 門.写し } });
      if (道 === '/_kotae') return r.fulfill({ json: { 値: {}, 答え: [], 帳: [], 行々: [], 今: 1 } });
      if (道 === '/_tegami') {
        if (門.止) return r.fulfill({ status: 502, json: { わけ: '門で止まった（試し）' } });
        const d = JSON.parse(体);
        if (d.様子) return r.fulfill({ json: { 見張り: 門.見張り } });
        if (d.出す) { 門.手紙.push({ id: d.出す.id, 文: d.出す.荷札.本文, 荷: d.出す.荷札, 時: Date.now() }); return r.fulfill({ json: { 受けた: true } }); }
        if (d.見る && 門.持って待つ) { 門.見た数 = (門.見た数 || 0) + 1; const 印 = id => { const t = 門.手紙.find(x => x.id === id), a = t && 門.答え(t); return a == null ? '受けた:0' : '済み:1'; }, 終 = Date.now() + (d.待つ || 0) * 1000, 数 = 門.手紙.length; while (Date.now() < 終 && 門.手紙.length === 数 && d.見る.every(id => (d.前 || {})[id] === 印(id))) await new Promise(f => setTimeout(f, 50)); const 返 = {}; for (const id of d.見る) { const a = 門.答え(門.手紙.find(x => x.id === id)); 返[id] = Object.assign({ 印: 印(id) }, a == null ? { 門の状: '受けた', 状態: '途中', 進み: ['読んでいるよ'] } : { 本文: a, 状態: '済み', 済み: true, 差出人: '愛莉', 門の状: '済み' }); } try { return await r.fulfill({ json: { 返事: 返, 見張り: 3000 } }); } catch (e) { return; } }
        if (d.見る) { const 返 = {}; for (const id of d.見る) { const t = 門.手紙.find(x => x.id === id); const a = t && 門.答え && 門.答え(t), 生 = t && 門.生 && 門.生(t); 返[id] = 生 ? 生 : !t ? { 無い: true } : a == null ? { 門の状: '受けた', 状態: '途中', 進み: ['読んでいるよ'] } : { 本文: a, 状態: '済み', 済み: true, 差出人: '愛莉', 門の状: '済み' }; } return r.fulfill({ json: { 返事: 返, 見張り: 3000 } }); }
        return r.fulfill({ json: { 下げた: true } });
      }
      if (道 === '/_saki') {
        const 組 = u.searchParams.get('塊') + '/' + u.searchParams.get('する'), d = JSON.parse(体 || 'null') || {};
        if (門.本館の番号 && /預けた手紙$/.test(組)) { const x = d.データ || d; 門.手紙.push({ id: 門.本館の番号(), 文: x.本文 || '', 荷: x, 時: Date.now() }); return r.fulfill({ json: { 受けた: true, 答え: { id: 門.手紙[門.手紙.length - 1].id } } }); }
        if (組 === '根幹/引き出しを見る' && 門.本館の番号) { 門.見た数 = (門.見た数 || 0) + 1; await new Promise(f => setTimeout(f, 900)); const 返 = {}; for (const id of d.ids || []) { const t = 門.手紙.find(x => x.id === id), a = t && 門.答え(t); if (t) 返[id] = a == null ? { 状態: '途中', 進み: [] } : { 状態: '済み', 本文: a, 進み: ['x'] }; } return r.fulfill({ json: { 返事: 返, 起きてる: true } }); }
        if (組 === '知識の書庫/木の中') return r.fulfill({ json: { 中: (d.道 || []).length ? [] : [{ 名: '試しの本.md', 種: '本', 更新: '2026-12-22 10:00' }] } });
        if (組 === '知識の書庫/木を読む') return r.fulfill({ json: d.版 === String(門.本.版) ? { 同じ: true, 版: String(門.本.版) } : { 文: 門.本.文, 版: String(門.本.版) } });
        if (門.口なし && /^書庫に書く/.test(組)) return r.fulfill({ json: { 道がない: true, 無: true, わけ: 'この口にはまだない道' } });
        if (組 === '書庫に書く/直す') { 門.直しの荷 = (門.直しの荷 || []).concat([d]); const 前 = 門.本.文, o = 芯.当てる(前, d.直し, { 厳しく: true }); if (o.結果.some(x => !x.ok)) return r.fulfill({ json: { 書かない: true, 文: 前, 版: String(門.本.版), 結果: o.結果.map(x => ({ ok: x.ok, わけ: x.わけ })) } }); const 控 = 'h' + (++門.書いた); 門.控え[控] = 前; const 違 = d.版 !== String(門.本.版); 門.本 = { 文: o.文, 版: 門.本.版 + 1 }; return r.fulfill({ json: Object.assign({ 版: String(門.本.版), 控え: 控, 結果: o.結果.map(x => ({ ok: x.ok, わけ: x.わけ })) }, 違 ? { 文: o.文 } : {}) }); }
        if (組 === '書庫に書く/作る') { 門.作った = (門.作った || []).concat([d]); 門.本 = { 文: d.文, 版: 1 }; return r.fulfill({ json: { 根: 'v:資料室', 段: ['書いたもの'], 名: d.題 + '.md', 版: '1', 更新: '2026-12-23 12:00' } }); }
        if (組 === '書庫に書く/前の形') return r.fulfill({ json: { 並: Object.keys(門.控え).reverse().map(k => ({ 控え: k, 時: '2026-12-23 12:0' + k.slice(1), 大きさ: 9 })) } });
        if (組 === '書庫に書く/戻す' && 門.よそで && !d.それでも) return r.fulfill({ json: { 書かない: true, 変わった: true, 版: '9' } });
        if (組 === '書庫に書く/戻す') { const 前 = 門.本.文; 門.本 = { 文: 門.控え[d.控え], 版: 門.本.版 + 1 }; return r.fulfill({ json: { 文: 門.本.文, 版: String(門.本.版), 控え: 'z' } }); }
        if (組 === 'いっしょに書く/ドキュメントにする') { 門.ド.push(d); return r.fulfill({ json: 門.口が新しい ? { id: 'docTESTid12345', url: 'https://docs.google.com/document/d/docTESTid12345/edit', 名前: d.題 } : { 道がない: true, 無: true, わけ: 'この口にはまだない道' } }); }
        if (組 === 'いっしょに書く/表かスライドにする') { 門.表ス = (門.表ス || []).concat([d]); const s = d.種 === '表' ? 'spreadsheets' : 'presentation'; return r.fulfill({ json: 門.口が新しい ? { id: 'gTESTid12345', url: 'https://docs.google.com/' + s + '/d/gTESTid12345/edit', 名前: d.題 } : { 道がない: true, 無: true, わけ: 'この口にはまだない道' } }); }
        if (組 === '受け渡し箱/一覧') return r.fulfill({ json: { 品: 門.箱.map((x, i) => ({ id: 'hakoTESTid' + i + '0000', 名前: x.名前, 更新: 1, 型: x.型 || '' })).reverse(), 全部: 門.箱.length } });
        if (組 === '受け渡し箱/置く') { 門.箱.push(d); return r.fulfill({ json: { 名前: d.名前, ms: 1 } }); }
        return r.fulfill({ status: 502, json: { わけ: '試し' } });
      }
      if (道 === '/_listen') { const 仮 = !!r.request().headers()['x-kari']; if (!仮) 門.聞 = (門.聞 || 0) + 1; const 何 = 門.聞; if (!仮 && 門.字秒) await new Promise(f => setTimeout(f, 門.字秒)); return r.fulfill({ json: { 文: 仮 ? 'ここを' : (門.聞の文 || [])[何 - 1] || '' } }); }
      if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
      let f = path.join(根, 道); if (f.endsWith('/')) f += 'index.html'; if (門.壊す && 門.壊す.test(道)) return r.fulfill({ status: 200, contentType: 型['.js'], body: 'これは(こわれた' });
      if (!fs.existsSync(f)) { 門.無い.push(道); return r.fulfill({ status: 404, body: '' }); } return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
    });
    const p = await ctx.newPage(); p.setDefaultTimeout(6000); p.誤 = []; p.読 = []; p.on('pageerror', e => p.誤.push(String(e).slice(0, 300))); p.on('request', q => p.読.push(decodeURIComponent(q.url()))); p.on('dialog', d => d.accept());
    await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(2800); return p;
  }
  // 版8: メニューからは「何を作る？」の札 → ぜんぶ見る で一覧。名 を渡した時は その品を押すだけ
  const 窓へ = async (p, 名) => { await p.evaluate(n => { [...document.querySelectorAll('.土台-メニューの品')].find(e => e.textContent.includes(n)).click(); }, 名 || 'いっしょに作る'); if (名) return; await p.waitForTimeout(150); await p.evaluate(() => { const k = Object.keys(localStorage).find(k => /いっしょに書く\/今の紙$/.test(k)); let id = ''; try { id = JSON.parse(localStorage.getItem(k)) || ''; } catch (e) { } const 品 = [...document.querySelectorAll('.部-選びの品')]; (品.find(e => id && e.getAttribute('data-続き') === id) || 品.find(e => /ぜんぶ見る/.test(e.textContent)) || { click() { } }).click(); }); };
  const 押 = (p, t, 中) => p.evaluate(([t, 中]) => { const e = [...document.querySelectorAll((中 || '.ik') + ' button,.部-選び button')].filter(e => e.offsetParent && !e.disabled && (e.textContent.includes(t) || e.title === t)).pop(); if (e) e.click(); return !!e; }, [t, 中]);
  const 段 = p => p.evaluate(() => [...document.querySelectorAll('.ik-段')].map(e => [...e.childNodes].filter(n => !(n.classList && n.classList.contains('ik-札'))).map(n => n.textContent).join('')));
  const 段を押す = (p, t) => p.locator('.ik-段', { hasText: t }).first().click({ position: { x: 40, y: 12 } });
  const 頼む = async (p, t) => { await p.locator('.ik-欄').fill(t); await p.locator('.ik-下 button[title="頼む"]').click(); };
  const 写す = async (p, n) => { if (先) await p.screenshot({ path: path.join(先, n + '.png') }); };
  const 直し = (...a) => 'なおしたよ♪\n《直し》\n' + a.map(x => '《元》\n' + x[0] + '\n《新》\n' + x[1]).join('\n') + '\n《おわり》';
  const 長 = 'ここは長くて読みにくい文なので、もっと短くしたいと思っているところです。';

  for (const [幅, 高] of [[390, 800], [1280, 800]].filter(x => !組 || 組 === String(x[0]))) {
    const 門 = 門を作る(), p = await 開く(門, 幅, 高), N = 幅 + ': ';
    見る(N + '起動では中身を読まない・⚠ 配線 なし・まちがいなし', !p.読.some(x => /いっしょに書く_中|文書の直し/.test(x)) && !(await p.evaluate(() => /⚠ 配線/.test(document.body.innerText))) && !p.誤.length, [p.誤, await p.evaluate(() => 土台.様子().まちがい)]);
    await 窓へ(p); await p.waitForTimeout(900); await 写す(p, 幅 + '_0_棚');
    見る(N + '一覧に れんしゅうの紙 と 書庫の本を開く', await p.evaluate(() => /れんしゅうの紙/.test(document.querySelector('.ik').innerText) && /書庫の本を開く/.test(document.querySelector('.ik').innerText)));
    // 書庫の本から
    await 押(p, '書庫の本を開く'); await p.waitForTimeout(900); await p.evaluate(() => [...document.querySelectorAll('.sk .部-札')].find(e => /資料室/.test(e.textContent)).click()); await p.waitForTimeout(900);
    await p.locator('.sk .部-行', { hasText: '試しの本' }).click(); await p.waitForTimeout(900); 見る(N + '書庫の本は今までどおり読める（見出し・箇条）', await p.evaluate(() => /会のお知らせ/.test(document.querySelector('.sk h4').textContent) && document.querySelectorAll('.sk li').length === 2)); await 写す(p, 幅 + '_1_書庫');
    await 押(p, 'いっしょに直す', '.sk'); await p.waitForTimeout(700);
    見る(N + '本が窓で開く（段ごと）', (await 段(p)).length === 6, await 段(p)); 見る(N + '書庫へ書くのは まだ切（💾 が出ない）', !(await p.evaluate(() => [...document.querySelectorAll('.ik-帯 button')].some(e => /しまう/.test(e.textContent) && e.offsetParent))));
    // ここ → 頼む → 待つ → 目の前で変わる
    await 段を押す(p, 'もっと短く'); await p.waitForTimeout(150); 見る(N + '押した段が「ここ」になる', /もっと短く|ここは長くて/.test(await p.evaluate(() => document.querySelector('.ik-ここ字').textContent)));
    let 返 = null; 門.答え = t => 返 && 返(t); await 頼む(p, 'ここをもっと短くして'); await p.waitForTimeout(3300); await 写す(p, 幅 + '_2_待ち');
    const t1 = 門.手紙[0]; 見る(N + '手紙: 門の口で1通・ここの段・全文・けんじの言葉・返し方', 門.手紙.length === 1 && t1.文.startsWith('【文書の窓】') && t1.文.includes('《ここ》\n' + 長 + '\n《ここまで》') && t1.文.includes('《文書》\n' + 本文) && t1.文.endsWith('ここをもっと短くして') && !/約200字/.test(t1.文) && t1.荷.前.length === 0, t1);
    見る(N + '待ちが段の下に見える（言葉・秒・様子）', /ここをもっと短くして.*書いてる.*\d+秒/s.test(await p.evaluate(() => (document.querySelector('.ik-待ち字') || {}).textContent || '')), await p.evaluate(() => (document.querySelector('.ik-待ち字') || {}).textContent));
    // 待っている間に、けんじが別の段を直す
    await 段を押す(p, 'おわりの段'); await 段を押す(p, 'おわりの段'); await p.locator('.ik-編 textarea').fill('おわりの段を、自分で直しました。'); 返 = () => 直し([長, 'ここは短くします。']); await p.waitForTimeout(3300);
    let d = await 段(p); 見る(N + '愛莉の直しが入り、けんじが書いている途中の字も消えない', d.includes('ここは短くします。') && await p.evaluate(() => document.querySelector('.ik-編 textarea').value === 'おわりの段を、自分で直しました。' && document.activeElement === document.querySelector('.ik-編 textarea')), d);
    await 押(p, 'できた'); await p.waitForTimeout(200); d = await 段(p); 見る(N + '両方の直しが残る', d.includes('ここは短くします。') && d.includes('おわりの段を、自分で直しました。'), d);
    見る(N + '直した所に印（色・札・数）と、愛莉のひとこと', await p.evaluate(() => !!document.querySelector('.ik-段[data-直し] .ik-替') && /直し 1か所/.test(document.querySelector('.ik-下').innerText) && /なおしたよ/.test(document.querySelector('.ik-返').innerText))); await 押(p, '前の字'); await p.waitForTimeout(150); await 写す(p, 幅 + '_3_直った');
    見る(N + '前の字が見える', await p.evaluate(() => /もっと短くしたい/.test((document.querySelector('.ik-前 s') || {}).textContent || '')));
    await 押(p, '戻す', '.ik-段'); await p.waitForTimeout(200); d = await 段(p); 見る(N + '↩ で愛莉の直しだけ戻り、自分の直しは残る', d.includes(長) && d.includes('おわりの段を、自分で直しました。') && !(await p.evaluate(() => document.querySelector('.ik-段[data-直し]'))), d);
    // 2通目は変わった所だけ
    返 = () => 直し([長, 'また短く。']); await 段を押す(p, 'もっと短く'); await 頼む(p, 'やっぱり短く'); await p.waitForTimeout(3300); const t2 = 門.手紙[1]; 見る(N + '2通目は全文を送らず、変わった所だけ', t2 && !t2.文.includes('《文書》') && t2.文.includes('自分で直しました') && t2.文.length < t1.文.length + 200, t2 && t2.文.slice(700));
    // ぶつかり: 頼んだ段を、返事の前に自分で直した
    返 = null; await 段を押す(p, 'はじめの段'); await 頼む(p, 'ていねいに'); await p.waitForTimeout(400); await 段を押す(p, 'はじめの段'); if (!(await p.locator('.ik-編 textarea').count())) await 段を押す(p, 'はじめの段'); await p.locator('.ik-編 textarea').fill('けんじが書きかえた段。'); await 押(p, 'できた'); 返 = () => 直し(['はじめの段です。', 'はじめの段でございます。']); await p.waitForTimeout(3300);
    d = await 段(p); 見る(N + 'ぶつかり: けんじの字は上書きされず、愛莉の案が札で出る', d.includes('けんじが書きかえた段。') && !d.includes('はじめの段でございます。') && await p.evaluate(() => /はじめの段でございます/.test((document.querySelector('.ik-札[data-種="ぶ"]') || {}).innerText || '')), d); await p.evaluate(() => document.querySelector('.ik-札[data-種="ぶ"]').scrollIntoView({ block: 'center' })); await 写す(p, 幅 + '_4_ぶつかり');
    await 押(p, '入れかえる'); await p.waitForTimeout(200); d = await 段(p); 見る(N + 'ぶつかり: 押すと愛莉の案になる（印つき・戻せる）', d.includes('はじめの段でございます。') && !d.includes('けんじが書きかえた段。'), d);
    // 書いている同じ段への直しは、書き終わるまで待つ
    返 = null; await 段を押す(p, '一つ'); await 頼む(p, '一つを直して'); await p.waitForTimeout(300); await 段を押す(p, '二つ'); await 段を押す(p, '二つ'); 返 = () => 直し(['- 二つ', '- ふたつ']); await p.waitForTimeout(3300); 見る(N + '書いている段への直しは、書き終わってから入る（前）', await p.evaluate(() => document.querySelector('.ik-編 textarea').value === '- 二つ')); await 押(p, 'できた'); await p.waitForTimeout(200); d = await 段(p); 見る(N + '書いている段への直しは、書き終わってから入る（後）', d.some(x => /ふたつ/.test(x)), d);
    // 声の合言葉（愛莉を呼ばない）
    const 前数 = 門.手紙.length; await 頼む(p, '戻して'); await p.waitForTimeout(250); d = await 段(p); 見る(N + '「戻して」は その場で最後の直しだけ戻る（手紙を出さない）', d.some(x => /二つ/.test(x)) && 門.手紙.length === 前数 && d.includes('はじめの段でございます。'), d);
    // 選んだ字
    await p.evaluate(() => { const t = document.createTreeWalker(document.querySelector('.ik-本'), NodeFilter.SHOW_TEXT); let n; while ((n = t.nextNode())) if (/また短く/.test(n.data)) break; const r = document.createRange(); r.setStart(n, 0); r.setEnd(n, 4); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }); await p.waitForTimeout(150); 見る(N + '指で選んだ字が「ここ」になる', /選んだ字「また短く/.test(await p.evaluate(() => document.querySelector('.ik-ここ字').textContent)), await p.evaluate(() => document.querySelector('.ik-ここ字').textContent));
    返 = () => 直し(['また短く。', '**また**短く。']); await 頼む(p, 'ここを太く'); await p.waitForTimeout(3300); 見る(N + '選んだ字が手紙に入る・太字の中も印がつく', /指で選んだ字: 「また短く/.test(門.手紙.slice(-1)[0].文) && await p.evaluate(() => { const e = document.querySelector('.ik-段[data-直し] b'); return !!e && e.textContent === 'また'; }), 門.手紙.slice(-1)[0].文.slice(-200));
    // 閉じても続きから（返事が閉じている間に来る）
    返 = null; await 段を押す(p, 'おわりの段'); await 頼む(p, 'おわりを変えて'); await p.waitForTimeout(600); await p.reload(); 返 = () => 直し(['おわりの段を、自分で直しました。', 'おわり。']); await p.waitForTimeout(6500); if (!(await p.evaluate(() => { const e = document.querySelector('.ik'); return !!e && !!e.offsetParent; }))) await 窓へ(p); await p.waitForTimeout(900);
    d = await 段(p); 見る(N + '開き直しても、紙も待っていた返事も続きから', d.includes('おわり。') && d.some(x => /会のお知らせ/.test(x)), d);
    // 前の形
    await 押(p, '前の形'); await p.waitForTimeout(200); await 写す(p, 幅 + '_5_前の形'); await p.locator('.ik-本 .部-行', { hasText: '開いた時の形' }).click(); await p.waitForTimeout(200); await 写す(p, 幅 + '_6_形を見る'); await 押(p, 'この形に戻す'); await p.waitForTimeout(300); d = await 段(p); 見る(N + '🕘 開いた時の形に1回で戻せる', d.join('|') === '（試し）会のお知らせ|はじめの段です。|' + 長 + '|・一つ|・二つ|おわりの段です。', d);
    await 押(p, 'ほかのこと'); await p.waitForTimeout(150); await 押(p, '受け渡し箱に置く'); await p.waitForTimeout(400); 見る(N + '受け渡し箱に直した形を置ける・書庫には何も書いていない', 門.箱.length === 1 && 門.箱[0].文 === 本文 && 門.書いた === 0 && 門.本.文 === 本文, 門.箱);
    見る(N + '横にはみ出さない・無い物を取りに行かない・まちがいなし', await p.evaluate(() => { const e = document.querySelector('.ik-巻'); return e.scrollWidth <= e.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1; }) && !門.無い.length && !p.誤.length, [門.無い, p.誤]);
    見る(N + 'チャットの表・話の帳に、文書の手紙が混ざらない', !(await p.evaluate(() => JSON.stringify(Object.keys(localStorage).filter(k => /話の帳/.test(k)).map(k => localStorage[k])))).includes('文書の窓'));
    await p.context().close();
  }

  // ---------- 書庫にしまう（口が開いたあとの形。しまう 書ける = true で試す）
  if (!組 || 組 === '作る') { // 新しい紙 → 書庫の新しい本 → 続けて直す・書庫のカードに出る／口がまだ無い時は紙が残る
    const 門 = 門を作る(); let p = await 開く(門, 390, 800); const 頭 = await p.evaluate(() => { const k = Object.keys(localStorage).find(k => /チャット\//.test(k)); return k ? k.slice(0, k.indexOf('チャット/')) : ''; }); await p.evaluate(h => localStorage.setItem(h + 'いっしょに書く/書ける', 'true'), 頭); await p.reload(); await p.waitForTimeout(2800);
    await 窓へ(p); await p.waitForTimeout(900); await 押(p, '白い紙に書く'); await p.waitForTimeout(300); await p.locator('.ik-編 textarea').fill('# 冬の旅\n\n手袋。'); await 押(p, 'できた'); await p.waitForTimeout(500); await 写す(p, '作る_1'); await 押(p, 'しまう'); await p.waitForTimeout(900);
    見る('作る: 新しい紙を 💾 で書庫の新しい本に（名前は はじめの行）', 門.作った.length === 1 && 門.作った[0].題 === '冬の旅' && 門.作った[0].文 === '# 冬の旅\n\n手袋。' && /^k/.test(門.作った[0].印), 門.作った); await 写す(p, '作る_2');
    await 段を押す(p, '手袋'); await 段を押す(p, '手袋'); await p.locator('.ik-編 textarea').fill('手袋とマフラー。'); await 押(p, 'できた'); await p.waitForTimeout(5900); 見る('作る: そのあとの直しは、同じ本に続けてしまう（2枚作らない）', 門.作った.length === 1 && 門.本.文.includes('マフラー') && 門.直しの荷[0].道.join('/') === '書いたもの/冬の旅.md', [門.作った.length, 門.本.文, 門.直しの荷]);
    await p.evaluate(() => document.querySelector('.土台-左の品[data-品="知識の書庫/知識の書庫"]').click()); await p.waitForTimeout(1500); 見る('作る: 書庫の新着の先頭にカードが出る・開くと今の字', await p.evaluate(() => { const c = document.querySelector('.sk-札たち .sk-札'); return c && c.getAttribute('data-名') === '冬の旅.md' && /マフラー/.test(c.textContent); }), await p.evaluate(() => [...document.querySelectorAll('.sk-札')].map(e => e.textContent.slice(0, 60)))); 見る('作る: まちがいなし・⚠ 配線 なし', !p.誤.length && !(await p.evaluate(() => /⚠ 配線/.test(document.body.innerText))), p.誤); await p.context().close();
    const 門2 = 門を作る(); 門2.口なし = true; p = await 開く(門2, 390, 800); await p.evaluate(h => localStorage.setItem(h + 'いっしょに書く/書ける', 'true'), 頭); await p.reload(); await p.waitForTimeout(2800); await 窓へ(p); await p.waitForTimeout(900); await 押(p, '白い紙に書く'); await p.waitForTimeout(300); await p.locator('.ik-編 textarea').fill('口の無い紙。'); await 押(p, 'できた'); await p.waitForTimeout(300); await 押(p, 'しまう'); await p.waitForTimeout(700); 見る('作る: 口がまだ無い時は、わけを言って紙は残る', (await 段(p)).includes('口の無い紙。') && await p.evaluate(() => /書庫にしまえなかったよ/.test(document.body.innerText)) && !門2.作った); await p.context().close();
  }
  if (!組 || 組 === 'しまう') {
    const 門 = 門を作る(), p = await 開く(門, 390, 800, () => { }), 本へ = async () => { await 窓へ(p); await p.waitForTimeout(900); await 押(p, '書庫の本を開く'); await p.waitForTimeout(700); await p.evaluate(() => { const e = [...document.querySelectorAll('.sk .部-ボ')].find(e => /いっしょに直す/.test(e.textContent) && e.offsetParent); if (e) return e.click(); [...document.querySelectorAll('.sk .部-札')].find(e => /資料室/.test(e.textContent)).click(); }); await p.waitForTimeout(900); const 行 = p.locator('.sk .部-行', { hasText: '試しの本' }); if (await 行.count() && await 行.isVisible()) { await 行.click(); await p.waitForTimeout(900); await 押(p, 'いっしょに直す', '.sk'); } await p.waitForTimeout(700); };
    await p.evaluate(() => { const k = Object.keys(localStorage).find(k => /\/知識の書庫\/|\/チャット\//.test(k)) || Object.keys(localStorage)[0]; window.__頭 = k; }); const 鍵頭 = await p.evaluate(() => { const k = Object.keys(localStorage).find(k => /チャット\//.test(k)); return k ? k.slice(0, k.indexOf('チャット/')) : ''; });
    await p.evaluate(h => localStorage.setItem(h + 'いっしょに書く/書ける', 'true'), 鍵頭); await p.reload(); await p.waitForTimeout(2800); await 本へ();
    await 段を押す(p, 'はじめの段'); await 段を押す(p, 'はじめの段'); await p.locator('.ik-編 textarea').fill('けんじの段。'); await 押(p, 'できた'); await p.waitForTimeout(300);
    見る('しまう: 1回目は押すまで書かない', 門.書いた === 0 && await p.evaluate(() => [...document.querySelectorAll('.ik-帯 button')].some(e => /しまう/.test(e.textContent) && e.offsetParent)), 鍵頭);
    門.本 = { 文: 門.本.文.replace('おわりの段です。', 'よそで直したおわり。'), 版: 9 }; // その間に、よそ（Obsidian など）で別の所が直された
    await 押(p, 'しまう'); await p.waitForTimeout(700); let d = await 段(p);
    見る('しまう: よそで直した所も、こちらの直しも、両方残る', 門.本.文.includes('けんじの段。') && 門.本.文.includes('よそで直したおわり。') && d.includes('よそで直したおわり。') && d.includes('けんじの段。'), [門.本.文, d]); 見る('しまう: 書く前の形が控えられる', Object.values(門.控え)[0].includes('はじめの段です。')); await 写す(p, '7_しまった');
    await 押(p, 'ほかのこと'); await p.waitForTimeout(150); await 押(p, 'しまう前の形に戻す'); await p.waitForTimeout(700); d = await 段(p); 見る('しまう: 1回押すと、書く前の形に戻る', 門.本.文.includes('はじめの段です。') && !門.本.文.includes('けんじの段。') && d.includes('はじめの段です。'), [門.本.文, d]); 
    // 続けて書く間は 控えを1つに（続き）・手が止まると自動で
    await 段を押す(p, 'おわり'); await 段を押す(p, 'おわり'); await p.locator('.ik-編 textarea').fill('自動の前。'); await 押(p, 'できた'); await p.waitForTimeout(300); await 押(p, 'しまう'); await p.waitForTimeout(700); const 回 = 門.直しの荷.length; await 段を押す(p, '自動の前'); await 段を押す(p, '自動の前'); await p.locator('.ik-編 textarea').fill('自動の後。'); await 押(p, 'できた'); await p.waitForTimeout(5900);
    見る('しまう: 1回 💾 を押したあとは、手が止まって5秒で続きもしまう（控えは はじめの1つのまま頼む）', 門.直しの荷.length === 回 + 1 && 門.本.文.includes('自動の後。') && !!門.直しの荷[回].続き && !門.直しの荷[回 - 1].続き, 門.直しの荷.slice(-2));
    // 書庫に残る前の形の一覧から戻す（よそでも直されていたら、聞いてから「それでも」）
    門.よそで = true; await 押(p, '前の形'); await p.waitForTimeout(500); const 残 = await p.evaluate(() => [...document.querySelectorAll('.ik .部-行')].filter(e => /に直す前の形/.test(e.textContent)).length); await p.evaluate(() => [...document.querySelectorAll('.ik .部-行')].find(e => /に直す前の形/.test(e.textContent)).click()); await p.waitForTimeout(900); 門.よそで = false; d = await 段(p); 見る('しまう: 書庫に残る前の形の一覧から戻せる', 残 >= 2 && !門.本.文.includes('自動の後。') && !d.includes('自動の後。') && d.includes('はじめの段です。'), [残, 門.本.文, d]);
    // 同じ段が よそでも直されていた: 書庫には何も書かず、案として見せる
    await 段を押す(p, 'はじめの段'); await 段を押す(p, 'はじめの段'); await p.locator('.ik-編 textarea').fill('こちらの直し。'); await 押(p, 'できた'); await p.waitForTimeout(300); 門.本 = { 文: 門.本.文.replace('はじめの段です。', 'よそが先に直した段。'), 版: 20 }; const 数前 = 門.書いた; await 押(p, 'しまう'); await p.waitForTimeout(700); d = await 段(p);
    見る('しまう: 同じ段がぶつかったら 書庫には書かず、よその字を残して こちらの字は案に', 門.書いた === 数前 && 門.本.文.includes('よそが先に直した段。') && d.includes('よそが先に直した段。') && await p.evaluate(() => /こちらの直し。/.test(document.querySelector('.ik').innerText)), [門.本.文, d]);
    見る('しまう: まちがいなし', !p.誤.length, p.誤); await p.context().close();
  }

  // ---------- 息つぎ（にせのマイク: 1.5秒話す → 1.6秒の息つぎ → 1.9秒話す → 7秒黙る。字にするのに1.2秒）
  if (組 === '息') {
    const 門 = 門を作る(); 門.字秒 = 1200; 門.聞の文 = ['この段を', 'もっと短くして']; 門.答え = () => null; const p = await 開く(門, 390, 800, () => { });
    await 窓へ(p); await p.waitForTimeout(800); await 押(p, 'れんしゅうの紙'); await p.waitForTimeout(300); await 段を押す(p, '今年も冒険者'); await p.locator('.ik-マ').click(); const 始 = Date.now();
    while (Date.now() - 始 < 20000 && !門.手紙.length) await p.waitForTimeout(100); const 一 = 門.手紙.map(x => x.文.split('\n').pop()); 見る('息: 息つぎで切れても、前の分とつながって1回だけ送る', 門.手紙.length === 1 && /^この段を.*もっと短くして$/.test(一[0]), 一);
    await p.waitForTimeout(1500); 見る('息: そのあと余計な手紙は出ない・まちがいなし', 門.手紙.length === 1 && !p.誤.length, [門.手紙.map(x => x.文.slice(-60)), p.誤]); await p.context().close();
  }

  // ---------- 相手（選んでいるマスコットが書く相手になる・途中で替えても文書が続く）
  if (!組 || 組 === '相手') {
    const 門 = 門を作る(); let 返 = null; 門.答え = t => 返 && 返(t); const p = await 開く(門, 390, 800, () => { window.__読 = []; if (window.speechSynthesis) speechSynthesis.speak = u => { __読.push([u.text, u.pitch]); setTimeout(() => u.onend && u.onend(), 200); }; });
    const 替える = n => p.evaluate(n => { const e = [...document.querySelectorAll('[data-段="マスコット"] button')].find(e => e.textContent.trim() === n); if (!e) return false; e.click(); return true; }, n);
    await 窓へ(p); await p.waitForTimeout(800); 見る('相手: 設定で奈央に替えられる', await 替える('奈央')); await p.waitForTimeout(300); 見る('相手: 入口の案内も奈央に', await p.evaluate(() => /奈央がその場で直すよ/.test(document.querySelector('.ik').innerText)), await p.evaluate(() => document.querySelector('.ik').innerText.slice(0, 200)));
    await 押(p, 'れんしゅうの紙'); await p.waitForTimeout(300); await 段を押す(p, 'これは、れんしゅう'); 返 = () => 直し(['どこを直しても大丈夫です。', 'どこを直しても平気です。']); await 頼む(p, 'やわらかくして'); await p.waitForTimeout(3300);
    const 文1 = 門.手紙[0].文; 見る('相手: 手紙に奈央の口調が入る（人柄 の塊の言葉のまま）', /ひとことの話し手: 奈央/.test(文1) && /宿のメイド/.test(文1) && /《新》に入れる字には口調をうつさず/.test(文1), 文1.slice(0, 900));
    const 見え = () => p.evaluate(() => ({ 札: [...document.querySelectorAll('.ik-札[data-種="直"]')].map(e => e.innerText.split('\n')[0]), 顔: (document.querySelector('.ik-返 img') || {}).src, 名: (document.querySelector('.ik-返 img') || {}).alt })); let v = await 見え(); 見る('相手: 札と顔が奈央', v.札.some(x => /^奈央が/.test(x)) && v.名 === '奈央' && /%E5%A5%88%E5%A4%AE/.test(v.顔), v);
    await 替える('セツナ'); await p.waitForTimeout(200); await 段を押す(p, '今年も冒険者'); 返 = () => 直し(['とても楽しい会にしたいと思っておりますので、', '楽しい会にしたいので、']); await 頼む(p, 'もっと短く'); await p.waitForTimeout(3300);
    const 文2 = 門.手紙[1].文; 見る('相手: 途中で替えても文書は送り直さず続き・替わったと書く・呼び方はケンジ', /さっきの文書の続き/.test(文2) && !/《文書》/.test(文2) && /ひとことの話し手: セツナ。ここから替わった/.test(文2) && /カタカナで「ケンジ」/.test(文2), 文2);
    v = await 見え(); 見る('相手: 前の直しは奈央の名のまま、新しい直しはセツナ', v.札.some(x => /^奈央が/.test(x)) && v.札.some(x => /^セツナが/.test(x)) && v.名 === 'セツナ', v); await 写す(p, '12_相手');
    返 = () => 直し(['楽しい会にしたいので、', '楽しくしたいので、']); await 頼む(p, 'もう少し'); await p.waitForTimeout(3300); const 文3 = 門.手紙[2].文; 見る('相手: 同じ子の続きは、口調の説明をくり返さない', /話し手: セツナ（前と同じ口調で）/.test(文3) && !/年上のお姉さん/.test(文3), 文3);
    // 間に別の紙（下書き）を頼んだら、次は続きにせず丸ごと付ける（パソコンの机は1つで「さっきの文書」が替わるため）。その次からは また続き
    await 押(p, '‹ 紙'); await p.waitForTimeout(200); 返 = t => /下書き/.test(t.文.slice(0, 60)) ? 'できたよ\n《直し》\n《元》\n《新》\n# お礼状\n\nいつもありがとうございます。みなさまのおかげで、無事に終わりました。\n《おわり》' : 直し(['楽しくしたいので、', '楽しい会です。']); await 押(p, '下書きをお願いする'); await p.waitForTimeout(200); await p.locator('.ik-頼 textarea').fill('お礼状'); await 押(p, 'お願いする'); await p.waitForTimeout(4000);
    await 押(p, 'れんしゅうの紙'); await p.waitForTimeout(400); const 前数 = 門.手紙.length; await 段を押す(p, '今年も冒険者'); await 頼む(p, '言い切って'); await p.waitForTimeout(3300); 返 = () => 直し(['楽しい会です。', '楽しくしたいので、']); await 頼む(p, 'やっぱり前の形'); await p.waitForTimeout(3300);
    const 間 = 門.手紙.slice(前数).map(x => x.文); 見る('相手: 下書きを間にはさんだら、次の手紙は文書を丸ごと付け、その次は続きに戻る', 前数 === 4 && 間.length === 2 && /《文書》/.test(間[0]) && !/さっきの文書の続き/.test(間[0]) && /さっきの文書の続き/.test(間[1]) && (await 段(p)).some(x => /楽しくしたいので、/.test(x)), [前数, 間.map(x => x.slice(0, 80))]);
    // 声の高さも、その子の分
    門.聞の文 = ['ここを短くして']; 返 = () => 直し(['楽しくしたいので、', '楽しく、']); await p.locator('.ik-マ').click(); for (let i = 0; i < 140 && !(await p.evaluate(() => __読.some(x => x[0].trim()))); i++) await p.waitForTimeout(250); const 読 = (await p.evaluate(() => __読)).filter(x => x[0].trim()); 見る('相手: ひとことの声もセツナの高さ', 読.length > 0 && Math.abs(読[0][1] - 1.35) < 0.01, [読, 門.手紙.length]);
    見る('相手: 開き直しても相手はセツナ・まちがいなし', await (async () => { await p.reload(); await p.waitForTimeout(3000); if (!(await p.evaluate(() => { const e = document.querySelector('.ik'); return e && e.offsetParent; }))) await 窓へ(p); await p.waitForTimeout(900); await 頼む(p, 'あと一つ'); await p.waitForTimeout(500); return /話し手: セツナ/.test(門.手紙[門.手紙.length - 1].文); })() && !p.誤.length, p.誤); await p.context().close();
    // 小窓の1つ窓（マスコットのメニューから開く形）: 宿の設定は愛莉のまま、小窓に浮いている子はミスト
    const q = await 開く(門, 390, 800, () => { const 値 = { mascot: '"ミスト"' }; window.YadoKomado = { getSetting: k => k in 値 ? 値[k] : null, getSettings: () => '{}', setSetting: () => true }; if (!/窓=/.test(decodeURIComponent(location.href))) history.replaceState(null, '', '?窓=' + encodeURIComponent('いっしょに書く')); }); await q.waitForTimeout(1500);
    見る('相手: 小窓の1つ窓では、小窓に浮いている子が相手', await q.evaluate(() => /ミストがその場で直すよ/.test(document.body.innerText)), await q.evaluate(() => document.body.innerText.slice(0, 300))); await q.context().close();
  }

  // ---------- 声（にせのマイク）と、長い文書
  if (!組 || 組 === '声') {
    const 門 = 門を作る(); 門.聞の文 = ['ここをもっと短くして', '戻して']; 門.答え = t => 直し(['とても楽しい会にしたいと思っておりますので、ぜひぜひお越しいただけますと大変うれしく思います。', 'ぜひお越しください。']); const p = await 開く(門, 390, 800, () => { window.__読 = []; if (window.speechSynthesis) { speechSynthesis.speak = u => { __読.push(u.text); setTimeout(() => u.onend && u.onend(), 300); }; } });
    await 窓へ(p); await p.waitForTimeout(800); await 押(p, 'れんしゅうの紙'); await p.waitForTimeout(300); await 段を押す(p, '今年も冒険者'); await p.locator('.ik-マ').click(); await p.waitForTimeout(500); 見る('声: 押すと聞きはじめる', await p.evaluate(() => document.querySelector('.ik-マ').getAttribute('data-録る') === '1')); await p.waitForTimeout(5200); await 写す(p, '10_声');
    for (let i = 0; i < 16 && !門.手紙.length; i++) await p.waitForTimeout(250); 見る('声: 黙ると字になって、押さなくても愛莉へ届く（声の印つき）', 門.手紙.length === 1 && /声の字なので/.test(門.手紙[0].文) && 門.手紙[0].文.endsWith('ここをもっと短くして'), 門.手紙.map(x => x.文.slice(-80)));
    for (let i = 0; i < 16 && !(await p.evaluate(() => document.querySelector('[data-直し]'))); i++) await p.waitForTimeout(250); 見る('声: 目の前の段が変わる', (await 段(p)).some(x => /ぜひお越しください。$/.test(x)), await p.evaluate(() => __読));
    for (let i = 0; i < 40 && await p.evaluate(() => document.querySelector('[data-直し]')); i++) await p.waitForTimeout(250); 見る('声: 「戻して」と言うと、その場で戻る（手紙は出さない）', !(await p.evaluate(() => document.querySelector('[data-直し]'))) && 門.手紙.length === 1, 門.聞); await p.locator('.ik-マ').click(); await p.waitForTimeout(200); 見る('声: もう一度押すと止まる', await p.evaluate(() => document.querySelector('.ik-マ').getAttribute('data-録る') !== '1'));
    // 長い文書（約5万字・1200段）
    const 長文 = '# 長い本\n\n' + Array.from({ length: 1200 }, (_, i) => (i % 40 ? '' : '## 章' + i / 40 + '\n\n') + i + '番目の段です。' + 'ながい文がつづきます。'.repeat(3)).join('\n\n') + '\n'; 門.本 = { 文: 長文, 版: 5 }; await 押(p, '紙の一覧へ'); await 押(p, '書庫の本を開く'); await p.waitForTimeout(600); await p.evaluate(() => [...document.querySelectorAll('.sk .部-札')].find(e => /資料室/.test(e.textContent)).click()); await p.waitForTimeout(700); await p.locator('.sk .部-行', { hasText: '試しの本' }).click(); await p.waitForTimeout(1200); await 押(p, 'いっしょに直す', '.sk'); await p.waitForTimeout(900);
    const 測 = await p.evaluate(async () => { const 巻 = document.querySelector('.ik-巻'), 段 = [...document.querySelectorAll('.ik-段')], e = 段[600]; e.scrollIntoView({ block: 'center' }); await new Promise(f => setTimeout(f, 300)); const t = performance.now(); e.click(); const a = performance.now() - t; const t2 = performance.now(); document.querySelectorAll('.ik-段')[600].click(); const ta = document.querySelector('.ik-編 textarea'); const b = performance.now() - t2; const t3 = performance.now(); ta.value += 'あ'; ta.dispatchEvent(new Event('input')); return { 段: 段.length, 選ぶ: Math.round(a), 開く: Math.round(b), 打つ: Math.round(performance.now() - t3), 字: 巻.scrollHeight }; });
    見る('長い文書: 1200段でも、選ぶ・書くが重くない（' + JSON.stringify(測) + '）', 測.段 > 1200 && 測.打つ < 60 && 測.選ぶ < 400, 測); await 押(p, 'できた'); await 段を押す(p, '600番目の段'); await 頼む(p, '短く'); await p.waitForTimeout(800); const t = 門.手紙.slice(-1)[0]; 見る('長い文書: 手紙は見ている所のまわりだけ（' + t.文.length + '字）', t.文.length < 8000 && t.文.includes('600番目の段') && t.文.includes('## 章29') && !t.文.includes('1100番目'), t.文.length); 見る('声と長い文書: まちがいなし', !p.誤.length, p.誤); await p.context().close();
  }

  // ---------- ふだんのチャットの手紙と、文書の頼みが まざって返った時（愛莉は続けて来た手紙に1つで返すことがある）
  if (!組 || 組 === 'まぜ') for (const 後 of ['チャット', '文書']) {
    const 門 = 門を作る(), 空 = { 状態: '済み', 済み: true, 本文: '', 進み: ['愛莉のチャットに届けた', '次の手紙といっしょに返事が来た'], 差出人: '愛莉', 門の状: '済み' }; let 返す = false; const 練 = 'とても楽しい会にしたいと思っておりますので、ぜひぜひお越しいただけますと大変うれしく思います。', 混 = '【宿】の話はあとでね。\n\n' + 直し([練, '来てね。\n【愛莉】\n待ってるよ。']) + '\nこれで読みやすいよ';
    門.生 = t => !返す ? null : 門.手紙.indexOf(t) === 門.手紙.length - 1 ? { 状態: '済み', 済み: true, 本文: 混, 差出人: '愛莉', 門の状: '済み' } : 空;
    const p = await 開く(門, 390, 800, () => { }), チャットで = async t => { await p.evaluate(() => { if (!document.documentElement.hasAttribute('data-話す')) document.querySelector('.土台-灯').click(); }); await p.waitForTimeout(600); await p.evaluate(() => { const f = [...document.querySelectorAll('.土台-札')].find(e => /チャット/.test(e.textContent)); if (f) f.click(); }); await p.waitForTimeout(300); await p.evaluate(() => { const e = document.querySelector('.ch-部屋の行[data-部屋="愛莉"]'); if (e) e.click(); }); await p.waitForTimeout(400); await p.locator('.nyu-欄:visible').first().fill(t); await p.locator('.nyu-送:visible').first().click(); await p.waitForTimeout(1200); };
    const 紙を = async () => { await p.evaluate(() => { if (document.documentElement.hasAttribute('data-話す')) document.querySelector('.土台-灯').click(); }); await p.waitForTimeout(500); await 窓へ(p); await p.waitForTimeout(700); if (!(await p.evaluate(() => !!document.querySelector('.ik-段')))) { await 押(p, 'れんしゅうの紙'); await p.waitForTimeout(400); } };
    if (後 === '文書') await チャットで('あの話どうなった'); await 紙を(); await 段を押す(p, '今年も冒険者'); await 頼む(p, 'ここを短く'); await p.waitForTimeout(900); if (後 === 'チャット') await チャットで('あの話どうなった');
    await p.waitForTimeout(2500); 見る('まぜ（あとが' + 後 + '）: 手紙が2通出た', 門.手紙.length === 2, 門.手紙.map(x => x.文.slice(0, 60))); 返す = true; await p.waitForTimeout(5000); if (後 === 'チャット') await 紙を();
    const L = await 段(p), 泡 = await p.evaluate(() => { try { return Object.keys(localStorage).filter(k => /話の帳/.test(k)).map(k => localStorage.getItem(k)).join(); } catch (e) { return ''; } });
    見る('まぜ（あとが' + 後 + '）: 直しは文書に入る（中の【愛莉】の札で切れない）', L.some(x => /来てね。[\s\S]*【愛莉】[\s\S]*待ってるよ。/.test(x)), L); 見る('まぜ（あとが' + 後 + '）: ほかの言葉は チャットの泡へ、直しの字は出ない', 泡.includes('の話はあとでね') && 泡.includes('これで読みやすいよ') && !泡.includes('《元》'), 泡.slice(-500)); 見る('まぜ（あとが' + 後 + '）: まちがいなし', !p.誤.length, p.誤); await 写す(p, '11_まぜ_' + 後); await p.context().close();
  }

  // ---------- チャットから下書き・まとめて・書き出し（12-23 けんじ「しおり書いてみてってお願いしたら、その下書きがポンって」「まとめてお願いも」「Google ドキュメントに」）
  const 話で = async (p, 部屋, t) => { await p.evaluate(() => { if (!document.documentElement.hasAttribute('data-話す')) { const e = document.querySelector('.土台-灯'); if (e) e.click(); } }); await p.waitForTimeout(600); await p.evaluate(() => { const f = [...document.querySelectorAll('.土台-札')].find(e => /チャット/.test(e.textContent)); if (f) f.click(); }); await p.waitForTimeout(300); await p.evaluate(n => { const e = document.querySelector('.ch-部屋の行[data-部屋="' + n + '"]'); if (e) e.click(); }, 部屋); await p.waitForTimeout(400); if (t) { await p.locator('.nyu-欄:visible').first().fill(t); await p.locator('.nyu-送:visible').first().click(); await p.waitForTimeout(900); } };
  const 札々 = p => p.evaluate(() => [...document.querySelectorAll('.awa-下書き')].filter(e => e.offsetParent).map(e => e.textContent)), 札を = (p, t) => p.locator('.awa-下書き:visible', { hasText: t }).last().click(), 帳 = p => p.evaluate(() => Object.keys(localStorage).filter(k => /話の帳/.test(k)).map(k => localStorage.getItem(k)).join()), 見え = p => p.evaluate(() => document.body.innerText);
  const 紙の返事 = (題, 体, 言) => (言 || '書いてみたよ♪') + '\n《直し》\n《元》\n《新》\n# ' + 題 + '\n\n' + 体 + '\n《おわり》';
  const 旅の体 = '## 1日目\n\n- 10:00 新千歳空港に集まる\n- 札幌まで電車で約40分\n- 夜はみんなで海鮮\n\n## 2日目\n\n1. 小樽を散歩\n2. おみやげを買う\n\n## 持ち物\n\n- 手ぶくろ\n- **すべりにくい靴**\n\n| 物 | だれ |\n|---|---|\n| 切符 | （　） |';
  if (!組 || 組 === '頼') for (const [幅, 部屋, 子] of [[390, '愛莉', '愛莉'], [1280, 'ミスト', 'ミスト']]) {
    const 門 = 門を作る(), p = await 開く(門, 幅, 800, () => { }), N = '頼（' + 幅 + '・' + 部屋 + '）: '; let 返す = false; 門.答え = t => /【文書の窓】/.test(t.文) ? (返す ? 紙の返事('北海道1泊2日 旅のしおり', 旅の体) : null) : 'うん、いいね。寒いから気をつけて';
    await 話で(p, 部屋, '北海道旅行1泊2日で試しに旅の終了書いてみて'); await p.waitForTimeout(500);
    見る(N + '手紙は1通だけ・紙の頼みとして出る', 門.手紙.length === 1 && /^【文書の窓】けんじが、ペラ1枚/.test(門.手紙[0].文) && (部屋 === '愛莉' ? /ひとことの話し手: \S/.test(門.手紙[0].文) : 門.手紙[0].文.includes('ひとことの話し手: ' + 子)) && 門.手紙[0].文.includes('旅の終了書いてみて'), 門.手紙.map(x => x.文.slice(0, 200))); let v = await 見え(p); 見る(N + '書いていることが1行で出て、ふつうに聞く も選べる', /下書きを書いてもらっているよ: 北海道旅行1泊2日 旅のしおり/.test(v) && (await 札々(p)).some(x => /ふつうに聞く/.test(x)), [v.slice(-500), await 札々(p)]); await 写す(p, '20_頼_' + 幅 + '_待ち');
    返す = true; await p.waitForTimeout(4500); let 札 = await 札々(p); v = await 見え(p); 見る(N + '返事が来たら ひとことと 📝 の札1つになる（書いているよ の行は下がる）', 札.length === 1 && 札[0] === '📝 北海道1泊2日 旅のしおり' && /書いてみたよ♪/.test(v) && !/書いてもらっているよ/.test(v) && !/《/.test(v), [札, v.slice(-500)]); await 写す(p, '21_頼_' + 幅 + '_できた');
    await 札を(p, '旅のしおり'); await p.waitForTimeout(1200); const L = await 段(p); 見る(N + '1回押すと、紙が前に開く（見出し・箇条・表）', L[0] === '北海道1泊2日 旅のしおり' && L.some(x => /約40分（未確認）/.test(x)) && L.some(x => /調べずに書いた下書き/.test(x)) && await p.evaluate(() => { const e = document.querySelector('.ik-本'), r = e.getBoundingClientRect(), t = document.elementFromPoint(r.left + r.width / 2, Math.max(r.top, 0) + 60); return !!(t && t.closest('.ik')); }), L); await 写す(p, '22_頼_' + 幅 + '_開いた');
    門.答え = t => /【文書の窓】/.test(t.文) ? 直し(['夜はみんなで海鮮', '夜は海鮮のお店']) : 'うん、いいね。寒いから気をつけて'; await p.evaluate(() => { const e = [...document.querySelectorAll('.ik-段')].find(e => /夜はみんな/.test(e.textContent)); e.click(); }); await 頼む(p, 'ここを短く'); await p.waitForTimeout(3500); 見る(N + 'その紙を、いつもどおり頼んで直せる', (await 段(p)).some(x => x.endsWith('夜は海鮮のお店')), await 段(p));
    const 前数 = 門.手紙.length; await 話で(p, 部屋, '北海道はやっぱり冬がいいなあ、しおり書いてくれてありがとう'); await p.waitForTimeout(1500); 見る(N + 'ふつうの話は紙にならない', !門.手紙.slice(前数).some(x => /【文書の窓】/.test(x.文)) && (await 札々(p)).length === 1, [門.手紙.slice(前数).map(x => x.文.slice(0, 80)), await 札々(p)]);
    await 札を(p, '旅のしおり'); await p.waitForTimeout(900); 見る(N + 'あとから札を押しても、直した形のまま開く', (await 段(p)).some(x => x.endsWith('夜は海鮮のお店')), await 段(p)); const 記 = await 帳(p); 見る(N + '話の帳に 《下書き》の生の字は残らない・紙は1つ', !/《/.test(記) && 記.split('"紙":{').length === 2, 記.slice(-600));
    // ほかの端末: 話の帳だけが届いて、紙は無い
    const 行 = await p.evaluate(() => Object.keys(localStorage).filter(k => /話の帳.*行々/.test(k)).map(k => [k, localStorage.getItem(k)])), q = await 開く(門を作る(), 390, 800, 行.length ? { content: 行.map(x => 'localStorage.setItem(' + JSON.stringify(x[0]) + ',' + JSON.stringify(x[1]) + ')').join(';') } : undefined); await 話で(q, 部屋); await 札を(q, '旅のしおり'); await q.waitForTimeout(1500); 見る(N + 'ほかの端末でも、札から同じ紙が開く', (await 段(q))[0] === '北海道1泊2日 旅のしおり', await 段(q)); await q.context().close();
    門.答え = t => /【文書の窓】/.test(t.文) ? null : 'お礼の言葉なら、短いのがいいと思うよ'; await 話で(p, 部屋, 'お礼状書いて'); const n1 = 門.手紙.length; await 札を(p, 'ふつうに聞く'); await p.waitForTimeout(2500); 見る(N + 'ふつうに聞く で、いつもの話として送り直す', 門.手紙.slice(n1).some(x => !/【文書の窓】/.test(x.文) && /お礼状書いて/.test(x.文)) && !/書いてもらっているよ/.test(await 見え(p)), 門.手紙.slice(n1).map(x => x.文.slice(0, 80)));
    見る(N + 'まちがいなし', !p.誤.length && !(await p.evaluate(() => 土台.様子().まちがい)).length, [p.誤, await p.evaluate(() => 土台.様子().まちがい)]); await p.context().close();
  }
  if (!組 || 組 === '束') {
    const 門 = 門を作る(), p = await 開く(門, 390, 800, () => { }); let 止 = new Set(['1', '3']); const 何 = t => /お知らせ/.test((/今書くのは、この中の1枚だけ\n(.+)/.exec(t.文) || /■ けんじの言葉[^\n]*\n([\s\S]+)$/.exec(t.文) || [])[1] || '') ? '2' : /あいさつ|挨拶/.test((/今書くのは、この中の1枚だけ\n(.+)/.exec(t.文) || /■ けんじの言葉[^\n]*\n([\s\S]+)$/.exec(t.文) || [])[1] || '') ? '3' : '1';
    門.答え = t => 止.has(何(t)) ? null : 何(t) === '2' ? 'ごめんね、何の会のお知らせか教えて？' : 紙の返事(何(t) === '1' ? '旅のしおり' : '送別会のあいさつ', '## はじめに\n\nみんなで集まって、楽しい時間にするための紙です。');
    await 話で(p, '愛莉', '次の3つの下書きをお願い\n1. 旅のしおり\n2. 忘年会のお知らせ\n3. 送別会のあいさつ'); 見る('束: はじめは1通だけ出る（1枚ずつ）', 門.手紙.length === 1 && /今書くのは、この中の1枚だけ\n旅のしおり/.test(門.手紙[0].文), 門.手紙.map(x => x.文.slice(-120))); 止.delete('1');
    await p.waitForTimeout(9000); let v = await 見え(p), 札 = await 札々(p); 見る('束: 1枚目ができ、2枚目がだめでも、3枚目へ進む', 門.手紙.length === 3 && 札.includes('📝 旅のしおり') && 札.some(x => /もう一度/.test(x)) && /「忘年会のお知らせ」の下書きは、できなかったよ（愛莉「ごめんね、何の会/.test(v) && /1\/3枚/.test(v), [門.手紙.length, 札, v.slice(-600)]); await 写す(p, '23_束_途中');
    // 途中で宿を開き直しても続きから
    await p.reload(); await p.waitForTimeout(3500); 止.clear(); await 話で(p, '愛莉'); await p.waitForTimeout(6000); 札 = await 札々(p); v = await 見え(p); 見る('束: 宿を開き直しても、残りの1枚が続きからできる・できた分は残る', 札.includes('📝 旅のしおり') && 札.includes('📝 送別会のあいさつ') && 門.手紙.length === 3 && !/書いてもらっているよ/.test(v), [札, 門.手紙.length, v.slice(-400)]); await 写す(p, '24_束_できた');
    門.答え = t => 紙の返事('忘年会のお知らせ', '## 日にち\n\n12月28日の夜に、いつもの部屋で集まります。'); await 札を(p, 'もう一度'); await p.waitForTimeout(4500); 札 = await 札々(p); 見る('束: もう一度 でその1枚だけ頼み直せる', 札.includes('📝 忘年会のお知らせ') && !札.some(x => /もう一度/.test(x)) && 門.手紙.length === 4, [札, 門.手紙.length]);
    // 窓から: 1行に1枚
    await p.evaluate(() => { if (document.documentElement.hasAttribute('data-話す')) document.querySelector('.土台-灯').click(); }); await p.waitForTimeout(500); await 窓へ(p); await p.waitForTimeout(900); const 棚 = () => p.evaluate(() => document.querySelector('.ik-棚').innerText); 見る('束: チャットで作った紙が、窓の一覧に並ぶ・前からあるボタンはそのまま', /送別会のあいさつ[\s\S]*旅のしおり/.test(await 棚()) && /白い紙に書く[\s\S]*表を作る[\s\S]*スライドを作る[\s\S]*下書きをお願いする[\s\S]*書庫の本を開く[\s\S]*れんしゅうの紙/.test(await 棚()), await 棚());
    門.答え = () => null; await 押(p, '下書きをお願いする'); await p.waitForTimeout(200); await p.locator('.ik-頼 textarea').fill('町内会の回覧\n\n- 引っ越しの挨拶\nお礼状'); await 写す(p, '25_束_窓で'); await 押(p, 'お願いする'); await p.waitForTimeout(1200); let 並 = await p.evaluate(() => [...document.querySelectorAll('[data-下書き]')].map(e => e.getAttribute('data-下書き') + ':' + e.querySelector('span').textContent)); 見る('束: 窓からも、1行1枚でまとめて頼める', 並.length === 3 && /^書き中:町内会の回覧/.test(並[0]) && /^待ち:引っ越しの挨拶/.test(並[1]) && 門.手紙.length === 5, [並, 門.手紙.length]); await 写す(p, '26_束_窓で待ち');
    await p.evaluate(() => [...document.querySelectorAll('[data-下書き]')][1].querySelector('button:last-child').click()); await p.waitForTimeout(300); 門.答え = t => 紙の返事(/回覧/.test(t.文.slice(-60)) ? '町内会の回覧' : 'お礼状', 'いつもありがとうございます。みなさまのおかげで、無事に終わりました。'); await p.waitForTimeout(8000); 見る('束: やめた1枚は書かず、残り2枚が一覧へ', 門.手紙.length === 6 && /お礼状[\s\S]*町内会の回覧/.test(await 棚()) && !(await p.evaluate(() => document.querySelector('[data-下書き]'))), [門.手紙.length, await 棚()]); await 写す(p, '27_束_窓でできた');
    // ほかの話の返事と1通にまざって返った時
    { const 門3 = 門を作る(), 空 = { 状態: '済み', 済み: true, 本文: '', 進み: ['愛莉のチャットに届けた', '次の手紙といっしょに返事が来た'], 差出人: '愛莉', 門の状: '済み' }; let 返す = false; 門3.生 = t => !返す ? null : 門3.手紙.indexOf(t) === 門3.手紙.length - 1 ? { 状態: '済み', 済み: true, 本文: 'あの話は、明日の朝に見ておくね。\n\n' + 紙の返事('お礼状', 'いつもありがとうございます。みなさまのおかげで、無事に終わりました。', 'こっちも書けたよ'), 差出人: '愛莉', 門の状: '済み' } : 空; const s3 = await 開く(門3, 390, 800, () => { });
      await 話で(s3, '愛莉', 'お礼状書いて'); await 話で(s3, '愛莉', 'あの話どうなった'); 返す = true; await s3.waitForTimeout(7000); const v3 = await 見え(s3), f3 = await 札々(s3); 見る('束: ほかの返事とまざって返っても、紙は札に、言葉は泡に分かれる', f3.length === 1 && f3[0] === '📝 お礼状' && /明日の朝に見ておくね/.test(v3) && !/《/.test(v3) && !/書いてもらっているよ/.test(v3), [f3, v3.slice(-500), 門3.手紙.length]); await s3.context().close(); }
    見る('束: 窓から頼んだ分は、チャットに行を足さない', !/町内会の回覧/.test(await 帳(p))); 見る('束: まちがいなし', !p.誤.length && !(await p.evaluate(() => 土台.様子().まちがい)).length, [p.誤, await p.evaluate(() => 土台.様子().まちがい)]);
    // 返事が来ないまま → 次へ進み、おくれて届いたら出る
    const 門2 = 門を作る(); let 遅 = true; 門2.答え = t => /お礼状も書いて$/.test(t.文) ? 紙の返事('お礼状', 'いつもありがとうございます。みなさまのおかげで、無事に終わりました。') : 遅 ? null : 紙の返事('旅のしおり', 旅の体); const q = await 開く(門2, 390, 800, () => { if (!Object.keys(localStorage).length) 0; }); const 鍵 = await q.evaluate(() => Object.keys(localStorage).find(k => /下書き/.test(k)) || Object.keys(localStorage).find(k => /話の帳/.test(k))); await q.evaluate(k => localStorage.setItem(k.replace(/(話の帳|下書き).*$/, '下書き/待つ倍'), '0.02'), 鍵); await 話で(q, '愛莉', '旅のしおり書いて。あとお礼状も書いて'); for (let i = 0; i < 40 && !(await 札々(q)).includes('📝 お礼状'); i++) await q.waitForTimeout(500); 札 = await 札々(q); v = await 見え(q); 見る('束: 1枚目の返事が来なくても、2枚目はできる', 札.includes('📝 お礼状') && /「旅のしおり」の下書きは、まだ返事が来ないよ/.test(v), [鍵, 札, v.slice(-500)]);
    遅 = false; await q.waitForTimeout(9000); 札 = await 札々(q); 見る('束: おくれて届いた分も出て、お知らせは下がる', 札.includes('📝 旅のしおり') && !/まだ返事が来ないよ/.test(await 見え(q)), 札); await q.context().close(); await p.context().close();
  }
  if (!組 || 組 === '書出') for (const 新 of [false, true]) {
    const 門 = 門を作る(); 門.口が新しい = 新; const p = await 開く(門, 新 ? 1280 : 390, 800, () => { window.開いた = []; window.open = u => { window.開いた.push(String(u)); return {}; }; }), N = '書出（' + (新 ? 'ドキュメントの口あり' : '今の宿') + '）: '; await 窓へ(p); await p.waitForTimeout(800); await 押(p, 'れんしゅうの紙'); await p.waitForTimeout(400); const 前 = await 段(p);
    await 押(p, 'ほかのこと'); await p.waitForTimeout(300); await 写す(p, '28_書出_品_' + 新); await 押(p, 'Googleドキュメントに書き出す'); await p.waitForTimeout(2500); const 字 = await p.evaluate(() => document.querySelector('[data-書き出し]').innerText); await 写す(p, '29_書出_' + 新);
    if (新) { 見る(N + '段の形を渡して、本物のドキュメントになる', 門.ド.length === 1 && 門.ド[0].題 === 'れんしゅうの紙' && 門.ド[0].段.filter(x => x.k === 'h').length === 6 && 門.ド[0].段.filter(x => x.k === 'li').length === 6 && !門.箱.length && /ドライブの「いっしょに書く」/.test(字), [字, 門.ド]); }
    else { const f = '/tmp/書出_' + process.pid + '.docx'; fs.writeFileSync(f, Buffer.from((門.箱[0] || {}).b64 || '', 'base64')); let md = ''; try { md = require('child_process').execFileSync('pandoc', [f, '-t', 'gfm'], { encoding: 'utf8' }); } catch (e) { md = 'pandoc ' + e.message; } fs.unlinkSync(f); 見る(N + 'Word の形で受け渡し箱へ。見出しと箇条が残る', 門.箱.length === 1 && 門.箱[0].名前 === 'れんしゅうの紙.docx' && /^# 年越しの宿のお知らせ$/m.test(md) && /^## 日にちと場所$/m.test(md) && /^- +場所は宿の広間$/m.test(md) && /受け渡し箱に入れたよ/.test(字), [字, md]); }
    await 押(p, 'Google ドキュメントで開く'); await p.waitForTimeout(300); const 開 = await p.evaluate(() => window.開いた); 見る(N + '「開く」で、その1枚の住所が開く', 開.length === 1 && 開[0] === 'https://docs.google.com/document/d/' + (新 ? 'docTESTid12345' : 'hakoTESTid00000') + '/edit', 開); 見る(N + '紙は変わらない', JSON.stringify(await 段(p)) === JSON.stringify(前));
    await 押(p, 'ほかのこと'); await p.waitForTimeout(200); await 押(p, 'Googleドキュメントに書き出す'); await p.waitForTimeout(2000); 見る(N + 'もう一度書き出せる' + (新 ? '' : '・無いと分かった口は、しばらく呼ばない'), 新 ? 門.ド.length === 2 : 門.箱.length === 2 && 門.ド.length === 1, [門.ド.length, 門.箱.length]);
    for (const [名, 尾, 所] of [['スプレッドシート', '.xlsx', 'spreadsheets'], ['スライド', '.pptx', 'presentation']]) { const 数 = 門.箱.length; await 押(p, 'ほかのこと'); await p.waitForTimeout(200); await 押(p, 名 + 'に書き出す'); await p.waitForTimeout(2000); await p.evaluate(() => { window.開いた = []; }); await 押(p, 'Google ' + 名 + 'で開く'); await p.waitForTimeout(300); const 開2 = await p.evaluate(() => window.開いた), 荷 = 新 ? (門.表ス || []).slice(-1)[0] : 門.箱.slice(-1)[0]; 見る(N + 名 + 'にも書き出せて、「開く」でそれが開く', 開2.length === 1 && 開2[0].startsWith('https://docs.google.com/' + 所 + '/d/') && !!荷 && /^UEsDB/.test(荷.b64) && (新 ? 門.箱.length === 数 : 荷.名前 === 'れんしゅうの紙' + 尾), [開2, 荷 && 荷.名前]); }
    見る(N + 'まちがいなし', !p.誤.length && !(await p.evaluate(() => 土台.様子().まちがい)).length, [p.誤, await p.evaluate(() => 土台.様子().まちがい)]); await p.context().close();
  }

  // ---------- はやさ（12-22 夜 けんじ「受け取りがちょっと遅い」）: 返事ができてから 字が変わるまで
  if (!組 || 組 === 'はやさ') for (const 道 of ['門', '本館']) {
    const 門 = 門を作る(), かかる = 道 === '門' ? 6000 : 20000; if (道 === '門') 門.持って待つ = true; else { 門.見張り = null; 門.本館の番号 = () => '20261222-2200' + String(10 + 門.手紙.length) + '-abcd'; } 門.答え = t => Date.now() - t.時 < かかる ? null : 直し([(門.手紙.indexOf(t) ? '来てね。' : 'とても楽しい会にしたいと思っておりますので、ぜひぜひお越しいただけますと大変うれしく思います。'), 門.手紙.indexOf(t) ? '来てほしいな。' : '来てね。']);
    const p = await 開く(門, 390, 800, () => { }); await 窓へ(p); await p.waitForTimeout(700); await 押(p, 'れんしゅうの紙'); await p.waitForTimeout(300); await 段を押す(p, '今年も冒険者'); const 待つ = async 字 => { const 始 = Date.now(); while (!(await 段(p)).some(x => x.endsWith(字)) && Date.now() - 始 < 40000) await p.waitForTimeout(50); return Date.now(); };
    await 頼む(p, 'ここを短く'); const 着1 = await 待つ('来てね。'), t1 = 門.手紙[0], 遅1 = 着1 - t1.時 - かかる, 数1 = 門.見た数; 見る('はやさ（' + 道 + '）: 返事ができてから ' + 遅1 + 'ms で字が変わる・見に行った数 ' + 数1, 遅1 < (道 === '門' ? 700 : 2800) && 数1 <= (道 === '門' ? 4 : 14), [遅1, 数1]);
    if (道 === '門') { await 頼む(p, 'もう少しやわらかく'); await p.waitForTimeout(500); await 頼む(p, 'それと題も'); await p.waitForTimeout(800); 見る('はやさ: 続きの手紙は短い（' + t1.文.length + '字 → ' + 門.手紙[1].文.length + '字）', 門.手紙[1].文.length < 420 && /^【文書の窓】/.test(門.手紙[1].文) && /《ここ》[\s\S]*来てね。/.test(門.手紙[1].文), 門.手紙[1].文); 見る('はやさ: 前の返事が着く前の頼みには、そう書く', /まだ宿に着く前/.test(門.手紙[2].文) && !/まだ宿に着く前/.test(門.手紙[1].文), 門.手紙[2] && 門.手紙[2].文); 見る('はやさ: 待っている途中に出した次の頼みも 届く', !!(await 待つ('来てほしいな。')) && (await 段(p)).some(x => x.endsWith('来てほしいな。'))); }
    見る('はやさ（' + 道 + '）: まちがいなし', !p.誤.length, p.誤); await p.context().close();
  }

  // ---------- 席（12-23 本物の手紙が「文書の席」でなく愛莉本人へ行っていた・1時間半おくれて届いた）
  if (!組 || 組 === '席') {
    const 机 = require('../../bunsho-no-tsukue/文書の机.js')({ log: () => { }, 返す: () => { }, 起こす: () => { throw new Error('呼ばない'); } });
    // パソコンの 門の手紙.js と 見張りの確かめ が作る形（パソコンに入っている机は、装い が空でないと受けない）
    const 着く = t => { const d = t.荷; return { id: t.id, 種類: '話す', 本文: d.本文, 荷物: d.荷物 || [], 窓: d.窓 === 'チャット' ? 'チャット' : '', 合図: d.合図 || '', API: d.API === true || undefined, 送り先: d.送り先 || '', 装い: d.装い || '' }; }, 席へ = t => !!t && 机.受けるか(着く(t)) && !着く(t).装い;
    const 門 = 門を作る(); let 返 = null; 門.答え = t => 返 && 返(t); const p = await 開く(門, 390, 800, () => { }); await 窓へ(p); await p.waitForTimeout(700); await 押(p, 'れんしゅうの紙'); await p.waitForTimeout(300); await 段を押す(p, '今年も冒険者'); await 頼む(p, 'ここを短く'); await p.waitForTimeout(700);
    見る('席: 窓の手紙は、パソコンの文書の席が受ける形で出る', 席へ(門.手紙[0]), 門.手紙[0] && 門.手紙[0].荷);
    // 待っている間に宿を閉じて、2時間後に開いた。返事はもう着いている
    const おくらせる = 時 => p.evaluate(時 => { const k = Object.keys(localStorage).find(k => /チャット\/待ち$/.test(k)), v = JSON.parse(localStorage.getItem(k)); let 数 = 0; const 直 = x => { if (Array.isArray(x)) x.forEach(直); else if (x && typeof x === 'object') { if (typeof x.始め === 'number') { x.始め -= 時 * 36e5; 数++; } Object.values(x).forEach(直); } }; 直(v); localStorage.setItem(k, JSON.stringify(v)); return 数; }, 時);
    const 閉じて = async (時) => { const 前 = p.url(); await p.goto('https://yado.test/chat-koe/版.json'); const 数 = await おくらせる(時); await p.goto(前); await p.waitForTimeout(5000); if (!(await p.evaluate(() => { const e = document.querySelector('.ik'); return !!e && !!e.offsetParent; }))) await 窓へ(p); await p.waitForTimeout(900); return 数; };
    返 = () => 直し(['とても楽しい会にしたいと思っておりますので、', '楽しい会にします。']); const 数1 = await 閉じて(9); let d = await 段(p); 見る('席: 9時間後に開いても、着いていた返事が紙に入る（「来なかった」にしない）', 数1 === 1 && d.some(x => /楽しい会にします。/.test(x)), [数1, d, await p.evaluate(() => document.querySelector('.ik').innerText.slice(0, 300))]);
    返 = null; await 段を押す(p, 'これは、れんしゅう'); await 頼む(p, 'ここも'); await p.waitForTimeout(700); const 数2 = await 閉じて(2); await p.waitForTimeout(2500); 見る('席: 見に行っても無い時は、今までどおり「来なかった」と出る', 数2 === 1 && /返事が来なかったよ/.test(await p.evaluate(() => document.querySelector('.ik').innerText)), [数2, await p.evaluate(() => document.querySelector('.ik').innerText.slice(0, 500))]);
    見る('席: まちがいなし', !p.誤.length, p.誤); await p.context().close();
    const 門2 = 門を作る(); 門2.答え = () => null; const q = await 開く(門2, 390, 800, () => { }); await 話で(q, '愛莉', '旅のしおり書いて'); await q.waitForTimeout(800); 見る('席: チャットから頼んだ下書きも、席が受ける形で出る', 席へ(門2.手紙[0]) && /ペラ1枚/.test(門2.手紙[0].文), 門2.手紙.map(x => x.荷)); 机.閉じる();
    await 話で(q, '愛莉', 'おはよう'); await q.waitForTimeout(800); 見る('席: ふだんの手紙は 装い の札も道も今までどおり', 門2.手紙.length === 2 && 門2.手紙[1].荷.装い === 'ふだん' && !机.受けるか(着く(門2.手紙[1])), 門2.手紙.map(x => x.荷)); await q.context().close();
  }

  // ---------- つながらない時・こわれた時
  if (!組 || 組 === '切') {
    const 門 = 門を作る(); 門.止 = '止'; const p = await 開く(門, 390, 800); await 窓へ(p); await p.waitForTimeout(800); await 押(p, 'れんしゅうの紙'); await p.waitForTimeout(400); await 写す(p, '8_れんしゅう'); await 段を押す(p, '今年も冒険者'); await 頼む(p, 'ここをもっと短く'); await p.waitForTimeout(2500);
    見る('つながらない: 預かって自動で送り直すと出る・文書は無事', /預かった/.test(await p.evaluate(() => (document.querySelector('.ik-待ち字') || {}).textContent || '')) && (await 段(p)).length > 12, await p.evaluate(() => (document.querySelector('.ik-待ち字') || {}).textContent)); await 写す(p, '9_つながらない');
    await 押(p, 'やめる'); await p.waitForTimeout(150); 見る('待ちは やめられる', !(await p.evaluate(() => document.querySelector('.ik-待ち字')))); await p.context().close();
    const 門2 = 門を作る(); 門2.壊す = /いっしょに書く_中/; const q = await 開く(門2, 390, 800); await 窓へ(q); await q.waitForTimeout(900); 見る('中身がこわれても、宿は開いて、窓にわけと もう一度 が出る', await q.evaluate(() => /机が出せなかった/.test(document.querySelector('.ik').innerText) && document.documentElement.getAttribute('data-土台') === '開いた'), await q.evaluate(() => document.querySelector('.ik').innerText)); 門2.壊す = null; await 押(q, 'もう一度'); await q.waitForTimeout(900); 見る('もう一度 で開ける', await q.evaluate(() => /れんしゅうの紙/.test(document.querySelector('.ik').innerText))); await q.context().close();
    const 門3 = 門を作る(); 門3.壊す = /塊\/いっしょに書く\.js/; const s = await 開く(門3, 390, 800); await s.waitForTimeout(1500); 見る('入口がこわれても、宿とほかの窓は開く', await s.evaluate(() => document.documentElement.getAttribute('data-土台') === '開いた' && [...document.querySelectorAll('.土台-メニューの品')].some(e => /絵日記/.test(e.textContent))), await s.evaluate(() => 土台.様子().まちがい)); await s.context().close();
  }
  await b.close(); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.log('❌ 試しが止まった', e); process.exit(1); });
