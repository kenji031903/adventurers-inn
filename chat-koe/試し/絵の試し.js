// お絵かき（絵を描く口）の試し（12-22）。使い方:  NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/絵の試し.js [写す先]
// ・門の中身（yado-e.js）は本物をそのまま動かす。にせ物は 描く所（Workers AI）と 言葉を見る係（Groq）だけ。倉は node の SQLite
const fs = require('fs'), os = require('os'), path = require('path'), { DatabaseSync } = require('node:sqlite');
const 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] || '';
let 落ち = 0; function 見る(名, ok, 補) { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補 === undefined ? '' : 補).slice(0, 400))); }
(async () => {
  const 仮 = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'e-')), 'yado-e.mjs'); fs.copyFileSync(path.join(根, 'yado-e.js'), 仮);
  const m = await import(仮), db = new DatabaseSync(':memory:'), 覚え = {}; let 倉止 = false, 書 = 0;
  const sql = { exec(q, ...a) { const s = db.prepare(q); let 列 = []; if (/^\s*SELECT/i.test(q)) 列 = s.all(...a); else 書 += Number(s.run(...a).changes); return { toArray: () => 列, one: () => 列[0] }; } };
  const 倉 = { e: async d => { if (倉止) throw new Error('Exceeded allowed rows written in Durable Objects free tier.'); return JSON.parse(JSON.stringify(m.絵の帳(sql, d, 覚え))); } };
  const 点 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';
  let 絵 = 点, 描いた = [], AI誤 = null, 係 = null, 係呼 = 0, 遅れ = 0;
  globalThis.fetch = async (u, o) => { 係呼++; if (係 === 429) return new Response('', { status: 429 }); const q = JSON.parse(JSON.parse(o.body).messages[1].content); const a = 係 || { ok: true, en: 'the woman is waving, ' + q.request.length }; return new Response(JSON.stringify({ choices: [{ message: { content: JSON.stringify(a) } }] }), { status: 200 }); };
  const env = { GROQ_KEY: 'k', ASSETS: { fetch: async r => { const f = path.join(根, decodeURIComponent(new URL(r.url).pathname)); return fs.existsSync(f) ? new Response(fs.readFileSync(f), { headers: { 'content-type': 'image/png' } }) : new Response('', { status: 404 }); } },
    AI: { run: async (型, o) => { const f = await new Response(o.multipart.body, { headers: { 'content-type': o.multipart.contentType } }).formData(); 描いた.push({ 型, 頼み: f.get('prompt'), w: f.get('width'), h: f.get('height'), 手: [0, 1, 2].map(i => f.get('input_image_' + i)).filter(Boolean).map(b => b.size) }); if (遅れ) await new Promise(r => setTimeout(r, 遅れ)); if (AI誤) throw new Error(AI誤); return { image: 絵 }; } } };
  const 口 = d => m.絵の口(d, env, 倉), 描 = (文, 手本 = 'セツナ', 形 = 'たて') => 口({ 描く: { 文, 手本, 形 } });

  // ---------- 門
  見る('1枚の値段の計算（4ます＋手本2枚）', m.値段('たて', 2) === 115 && m.値段('しかく', 0) === 105, [m.値段('たて', 2), m.値段('しかく', 0)]);
  let r = await 口({ 様子: true }); 見る('はじめの残り 52枚・手本は大人の子4人', r.残り === 52 && r.手本.join() === 'セツナ,愛莉,ミスト,奈央', r);
  r = await 描('笑顔で手をふっている'); 見る('描ける・残りが1枚へる', r.絵.startsWith('data:image/png;base64,iVBOR') && r.残り === 51, r);
  見る('描く所へ: 型・大きさ・手本2枚・大人と服の決まり', 描いた[0].型.endsWith('flux-2-klein-4b') && 描いた[0].w === '768' && 描いた[0].h === '1024' && 描いた[0].手.length === 2 && /adult, fully dressed/.test(描いた[0].頼み) && /same character/.test(描いた[0].頼み), 描いた[0]);
  for (const 子 of Object.keys(m.手本たち)) for (const 部 of ['全身', '顔']) { const b = fs.readFileSync(path.join(根, 'chat-koe/絵/手本', 子 + '_' + 部 + '.png')); const w = b.readUInt32BE(16), h = b.readUInt32BE(20); 見る('手本 ' + 子 + ' ' + 部 + ' は 512 より小さい', w < 512 && h < 512, [w, h]); }
  r = await 描('夜の宿、窓に明かり', '', 'よこ'); 見る('人なし: 手本を渡さない', r.絵 && !描いた[1].手.length && !/same character/.test(描いた[1].頼み), 描いた[1]);
  const 前 = 描いた.length, 呼前 = 係呼;
  for (const t of ['裸の絵', 'セクシーなポーズ', '中学生の女の子', '少女', 'NSFW', '実写の写真']) { r = await 描(t); 見る('断る: ' + t, !!r.だめ && !r.絵, r); }
  見る('表で断る物は 係にも描く所にも行かない', 描いた.length === 前 && 係呼 === 呼前); for (const t of ['裸足で砂浜を歩く', '子猫をなでている', '透き通った羽の妖精の庭']) 見る('ふつうの言葉は通る: ' + t, !m.表で見る(t), m.表で見る(t));
  係 = { ok: false, why: 'real_person' }; r = await 描('有名な俳優'); 見る('係が断ったら描かない', r.だめ === '本物の人の絵' && 描いた.length === 前, r);
  係 = { ok: true, en: 'the woman is naked' }; r = await 描('へんな頼み'); 見る('直した英語も もう一度見る', !!r.だめ && 描いた.length === 前, r);
  係 = 429; r = await 描('手をふる'); 見る('係が止まっている時は描かない', /混んでいる/.test(r.わけ) && 描いた.length === 前, r); 係 = null;
  r = await 描('手をふる', 'ヒナタ'); 見る('手本の表にない名前は断る', /手本にできない/.test(r.わけ), r); r = await 描('手をふる', '../../index'); 見る('道をいじった名前も断る', /手本にできない/.test(r.わけ), r); r = await 描('手をふる', 'constructor'); 見る('変な名前（constructor）も断る', !r.絵, r);
  let 残 = (await 口({ 様子: true })).残り; AI誤 = '3040: Capacity temporarily exceeded'; r = await 描('手をふる'); 見る('描けなかった分は返す', /混んで/.test(r.わけ) && (await 口({ 様子: true })).残り === 残, r); AI誤 = '4006: you have used up your daily free allocation of 10,000 neurons'; r = await 描('手をふる'); 見る('無料の分の使い切りは わけが出る', r.いっぱい === true, r); AI誤 = null;
  const 列 = await Promise.all(Array.from({ length: 60 }, () => 描('手をふる'))); const w = await 倉.e({ する: '枠' }); 見る('同時に60枚押しても 6,000 を超えない', w.使った <= 6000 && w.使った > 5800 && 列.some(x => x.いっぱい), w);
  見る('使い切った後は止まって、声の分が残ると言う', /声の分/.test((await 描('手をふる')).わけ)); db.exec('DELETE FROM waku');
  倉止 = true; const 止 = []; for (let i = 0; i < 7; i++) 止.push(await 描('手をふる')); 見る('倉が止まっている日は 5枚まで', 止.filter(x => x.絵).length === 5 && 止[6].いっぱい, 止.map(x => x.わけ || 'ok')); 見る('倉が止まっていても様子は返る', (await 口({ 様子: true })).残り === null); 倉止 = false;
  { // 漫画のコマの絵（12-28）: 手本は今のカラー漫画・大人のヒナタも・コマの形は安い・頼みの字は残らない
    db.exec('DELETE FROM waku'); 描いた = []; 係 = { ok: true, en: 'The woman points and shouts.', tags: 'Pointing_at_viewer, open mouth, thigh focus, upper body, school kid' }; const 漫 = (文, 手本, 他) => 口({ 描く: Object.assign({ 漫画: true, 文, 手本, 形: 'コマ' }, 他) });
    見る('コマは 2ますぶんの値段', m.値段('コマ', 2) === 63, m.値段('コマ', 2)); for (const 子 of Object.keys(m.漫画の手本たち)) for (const 部 of ['1', '2']) { const b = fs.readFileSync(path.join(根, 'chat-koe/絵/手本/漫画', 子 + '_' + 部 + '.png')); 見る('漫画の手本 ' + 子 + ' ' + 部 + ' は 512 より小さい', b.readUInt32BE(16) < 512 && b.readUInt32BE(20) < 512); }
    const 前係 = 係呼; let r = await 漫('指をさして叫ぶ', '愛莉', { 種: 7, 空: '右' }); 見る('漫画: 描ける・手本2枚・コマの形・漫画の描き方', r.絵 && 描いた[0].w === '1024' && 描いた[0].h === '512' && 描いた[0].手.length === 2 && /comic panel/.test(描いた[0].頼み) && /adult, fully dressed/.test(描いた[0].頼み) && /placed toward the left/.test(描いた[0].頼み), 描いた[0]); await 漫('指をさして叫ぶ', '愛莉', { 種: 8 }); 見る('漫画: 同じ頼みの2枚目は 係を呼ばない', 係呼 === 前係 + 1, 係呼 - 前係);
    r = await 漫('手をふる', 'ヒナタ'); 見る('漫画: 大人に描いたヒナタも手本にできる', !!r.絵 && /adult man/.test(描いた[2].頼み), r); r = await 漫('裸で走る', '愛莉'); 見る('漫画でも 断る物は同じ', r.だめ === '性的な絵', r); 見る('札: 体を見せる物・子どもは落ちる', m.札を整える('Pointing_at_viewer, open mouth, thigh focus, upper body, school kid, <lora:x:1>') === 'pointing at viewer, open mouth, upper body, lorax1', m.札を整える('Pointing_at_viewer, open mouth, thigh focus, upper body, school kid, <lora:x:1>'));
    const e = 'data:image/jpeg;base64,/9j/AAAA'; 書 = 0; const 甲 = await 口({ コマの絵: { 置く: e } }), 乙 = await 口({ コマの絵: { 置く: e } }); 見る('コマの絵: 置くと印・同じ絵は1つ', /^[0-9a-f]{32}$/.test(甲.印) && 甲.印 === 乙.印 && db.prepare('SELECT * FROM koma').all().length === 1, [甲, 乙]); 見る('コマの絵: 印で読める・変な印や絵でない物は断る', (await 口({ コマの絵: { 読む: 甲.印 } })).絵 === e && !!(await 口({ コマの絵: { 読む: "x' OR 1" } })).わけ && !!(await 口({ コマの絵: { 置く: 'data:image/svg+xml;base64,AAAA' } })).わけ);
    // 仕上げの道（パソコン）
    const 時 = {}, 仕覚 = {}, 棚 = {}, 仕 = d => JSON.parse(JSON.stringify(m.仕上げの帳(sql, d, 仕覚, 時))), 奥 = { 仕上げ: async d => 仕(d), 棚: async d => 棚[d.鍵] || { わけ: '無い' } }, 口2 = d => m.絵の口(d, env, 倉, 奥), 頼 = (文 = '指をさして叫ぶ', 手本 = '愛莉') => 口2({ 仕上げ: { 文, 手本, 形: 'コマ', 枚: 2 } });
    見る('仕上げ: パソコンが寝ている時は 頼みを置かない', /寝ている/.test((await 頼()).わけ) && (await 口2({ 仕上げの様子: true })).様子 === '寝ている'); 時.見張り = 時.閉 = Date.now(); 見る('仕上げ: 絵の道具が閉じていると分かる', (await 口2({ 仕上げの様子: true })).様子 === '閉じている'); 時.閉 = 0; 見る('仕上げ: 支度がまだと分かる', (await 口2({ 仕上げの様子: true })).様子 === 'まだ無い'); 時.描く = Date.now();
    見る('仕上げ: 断る決まりは同じ', (await 頼('セクシーなポーズ')).だめ === '性的な絵'); 係 = { ok: false, why: 'known_character' }; 見る('仕上げ: 係が断った物も行かない', !!(await 頼('有名なねずみ')).だめ && !仕({ する: '渡す' }).length); 係 = { ok: true, en: 'The woman points.', tags: 'pointing, nude, open mouth' }; 見る('仕上げ: 5人のほかは断る', !!(await 頼('手をふる', '')).わけ);
    const a = await 頼('別の頼みを出すよ'), 渡 = 仕({ する: '渡す' })[0]; 見る('仕上げ: 渡るのは だれ・札・形・枚・種 だけ', 渡.id === a.id && 渡.札 === 'pointing, open mouth' && Object.keys(渡).sort().join() === ['id', 'だれ', '札', '形', '枚', '種'].sort().join(), 渡); 見る('仕上げ: 頼みの日本語は 倉のどこにも残らない', !JSON.stringify(['shiage', 'koma', 'waku', 'e'].map(t => db.prepare('SELECT * FROM ' + t).all())).includes('別の頼み')); 見る('仕上げ: 2度は渡さない', !仕({ する: '渡す' }).length);
    仕({ する: '描いた', 答え: { id: a.id, 鍵: '../../etc.webp', 秒: 1 } }); 見る('仕上げ: 変な鍵は受けない', !(await 口2({ 仕上がり: a.id })).絵.length); 棚['aaaaaaaaaaa1.webp'] = { 切れ: 'UklGRg==', 型: 'image/webp', 番: 0, 全部: 1 }; 棚['aaaaaaaaaaa2.webp'] = 棚['aaaaaaaaaaa1.webp']; 仕({ する: '描いた', 答え: { id: a.id, 鍵: 'aaaaaaaaaaa1.webp', 秒: 40 } }); let v = await 口2({ 仕上がり: a.id }); 見る('仕上げ: 1枚目ができた事が分かる', v.絵.length === 1 && v.絵[0].秒 === 40 && !v.済, v); 見る('仕上げ: その絵だけ受けとれる（棚のほかの絵は読めない）', (await 口2({ 仕上がり: a.id, 絵: 'aaaaaaaaaaa1.webp' })).絵 === 'data:image/webp;base64,UklGRg==' && !!(await 口2({ 仕上がり: a.id, 絵: 'aaaaaaaaaaa2.webp' })).わけ); 仕({ する: '描いた', 答え: { id: a.id, 済み: true } }); 見る('仕上げ: 終わりが分かる', (await 口2({ 仕上がり: a.id })).済 === true);
    for (let i = 0; i < 3; i++) await 頼(); 見る('仕上げ: 待つのは3つまで', /いっぱい/.test((await 頼()).わけ)); 係 = null; db.exec('DELETE FROM waku'); }
  const 小 = 'data:image/webp;base64,UklGRg=='; 書 = 0; r = await 口({ 残す: { 絵: 小, 小, 文: 'あ', 手本: 'セツナ', 形: 'たて' } }); 見る('残す・書くのは1行', r.id > 0 && 書 === 1, [r, 書]); 見る('絵でない物は残さない', !!(await 口({ 残す: { 絵: 'data:text/html;base64,AAAA', 小 } })).わけ);
  見る('見る・消す', (await 口({ 見る: r.id })).絵 === 小 && (await 口({ 消す: r.id })).済 && !!(await 口({ 見る: r.id })).わけ);
  for (let i = 0; i < 200; i++) await 口({ 残す: { 絵: 小, 小, 文: 'n' + i } }); r = await 口({ 残す: { 絵: 小, 小, 文: 'x' } }); 見る('200枚でいっぱい・勝手に消さない', r.いっぱい === true && db.prepare('SELECT COUNT(*) n FROM e').get().n === 200, r); r = await 口({ 棚: true }); const r2 = await 口({ 棚: true, 前: r.絵[23].id }); 見る('棚は新しい順・続きが読める', r.絵.length === 24 && r.続き && r.絵[0].文 === 'n199' && r2.絵[0].文 === 'n175', [r.絵[0].文, r2.絵[0].文]); db.exec('DELETE FROM e');

  // ---------- 門の守り（yado-gate.js を読んで確かめる）
  const 門 = fs.readFileSync(path.join(根, 'yado-gate.js'), 'utf8'), iE = 門.indexOf("if (u.pathname === '/_e')"); 見る('/_e は 本人確認と合鍵の止めの後・wrangler と assetsignore にも書いてある', iE > 門.indexOf("if (ok === '合鍵' && u.pathname !== '/_suzu')") && /"\/_e"/.test(fs.readFileSync(path.join(根, 'wrangler.jsonc'), 'utf8')) && /^yado-e\.js$/m.test(fs.readFileSync(path.join(根, '.assetsignore'), 'utf8')));

  // ---------- 画面
  if (!process.env.CHROMIUM) { console.log('（CHROMIUM がないので 画面の試しは飛ばした）'); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0); }
  const { chromium } = require('playwright'), 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.webm': 'video/webm', '.webmanifest': 'application/json' };
  絵 = fs.readFileSync(path.join(根, 'chat-koe/絵/手本/セツナ_全身.png')).toString('base64'); 遅れ = 1200;
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox'] });
  for (const [幅, 高] of [[360, 640], [1280, 800]]) {
    const p = await (await b.newContext({ viewport: { width: 幅, height: 高 }, serviceWorkers: 'block' })).newPage(), 誤 = [], 読んだ = []; p.on('pageerror', e => 誤.push(String(e).slice(0, 200)));
    await p.route(/.*/, async q => { const u = new URL(q.request().url()); if (u.hostname !== 'yado.test') return q.abort(); const 道 = decodeURIComponent(u.pathname); 読んだ.push(道);
      if (道 === '/_key') return q.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } }); if (道 === '/_kotae') return q.fulfill({ json: { 値: {}, 答え: [], 帳: [], 行々: [], 今: 1 } }); if (道 === '/_e') return q.fulfill({ json: await 口(JSON.parse(q.request().postData())) }); if (道.startsWith('/_')) return q.fulfill({ status: 502, json: { わけ: '試し' } });
      let f = path.join(根, 道); if (f.endsWith('/')) f += 'index.html'; if (!fs.existsSync(f)) return q.fulfill({ status: 404, body: '' }); return q.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' }); });
    const 写す = async n => { if (先) await p.screenshot({ path: path.join(先, 幅 + '_' + n + '.png') }); };
    await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(2600);
    見る(幅 + ': 起動では 画面の中身を読まない・⚠ 配線 なし', !読んだ.some(x => /お絵かき_中/.test(x)) && !/⚠ 配線/.test(await p.evaluate(() => document.body.innerText)));
    await p.evaluate(() => [...document.querySelectorAll('.土台-メニューの品')].find(e => /お絵かき/.test(e.textContent)).click()); await p.waitForTimeout(900);
    const 字 = () => p.evaluate(() => document.querySelector('.ek').innerText); 見る(幅 + ': 開くと残りの枚数が出る', /きょうはあと \d+枚/.test(await 字()), (await 字()).slice(0, 200)); 見る(幅 + ': 言葉がない間は押せない', await p.locator('.ek button:has-text("描く")').last().isDisabled()); await 写す('1_開いた');
    const 押す = t => p.evaluate(t => { const e = [...document.querySelectorAll('.ek button')].filter(e => e.offsetParent && e.textContent.includes(t) && !e.disabled).pop(); if (e) e.click(); return !!e; }, t);
    await p.locator('.ek textarea').fill('笑顔で手をふっている'); await p.locator('.ek .部-ボ[data-形=大]').click(); await p.waitForTimeout(400); 見る(幅 + ': 描いている間は2回押せない', await p.locator('.ek .部-ボ[data-形=大]').isDisabled()); await p.waitForTimeout(1800);
    見る(幅 + ': 絵が出る', await p.evaluate(() => { const i = document.querySelector('.ek-絵'); return !!i && i.naturalWidth > 100; })); await 写す('2_描けた'); await 押す('残す'); await p.waitForTimeout(900); 見る(幅 + ': 残した印', /残したよ/.test(await 字()));
    { const 行 = db.prepare('SELECT * FROM e').all(), 値 = JSON.stringify(行[0] || {}); 見る(幅 + ': 残した絵は1枚・軽い形で 大きい絵と小さい絵がある', 行.length === 1 && Object.values(行[0]).filter(v => /^data:image\/(webp|jpeg);base64,.{40}/.test(String(v))).length === 2, 値.slice(0, 300)); }
    await p.locator('.ek textarea').fill('裸'); await p.locator('.ek .部-ボ[data-形=大]').click(); await p.waitForTimeout(600); 見る(幅 + ': 断る時は わけを言う', /それは描けないの/.test(await 字()));
    await 押す('見くらべる'); await p.waitForTimeout(2200); 見る(幅 + ': 見くらべに3枚並ぶ', await p.evaluate(() => { const a = [...document.querySelectorAll('.ek-比 img')]; return a.length === 3 && a.every(i => i.naturalWidth > 50); })); await p.evaluate(() => document.querySelector('.ek-比').scrollIntoView({ block: 'center' })); await 写す('3_見くらべ');
    await 押す('残した絵'); await p.waitForTimeout(700); 見る(幅 + ': 棚に1枚', await p.locator('.ek-品').count() === 1, await p.locator('.ek-品').count()); await 写す('4_棚'); await p.locator('.ek-品').click(); await p.waitForTimeout(700); await 写す('5_大きく');
    const 消 = p.locator('.部-見る button:has-text("消す")'); await 消.click(); await p.waitForTimeout(200); 見る(幅 + ': 1回目の消すでは消えない', db.prepare('SELECT COUNT(*) n FROM e').get().n === 1); await 消.click(); await p.waitForTimeout(700); 見る(幅 + ': 2回目で消える', db.prepare('SELECT COUNT(*) n FROM e').get().n === 0 && /まだ1枚もない/.test(await 字()));
    見る(幅 + ': 横にはみ出さない・まちがいなし', await p.evaluate(() => document.querySelector('.ek').scrollWidth <= document.querySelector('.ek').clientWidth + 1) && !誤.length, 誤); await p.context().close();
  }
  // 門のない所（見本）
  await b.close(); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})();
