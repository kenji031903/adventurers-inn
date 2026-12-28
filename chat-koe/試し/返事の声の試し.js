// 戻り止め（12-23）: 返事が声で読まれるか・独り言が黙っているか・LINEが来た時の声。使い方:  NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/返事の声の試し.js
// ・にせの門・にせの小窓の橋（speak で読んだ字を覚える）・作り物の人。本物の宿・LINE・鍵には触らない
require('./家なし.js'); // 音の元栓: 家をまだ覚えていない宿（前のまま鳴る）で見る
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const 根 = path.resolve(__dirname, '..', '..');
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.webmanifest': 'application/json' };
const 音 = (() => { const N = 7200, w = Buffer.alloc(44 + N * 2); w.write('RIFF', 0); w.writeUInt32LE(36 + N * 2, 4); w.write('WAVEfmt ', 8); w.writeUInt32LE(16, 16); w.writeUInt16LE(1, 20); w.writeUInt16LE(1, 22); w.writeUInt32LE(24000, 24); w.writeUInt32LE(48000, 28); w.writeUInt16LE(2, 32); w.writeUInt16LE(16, 34); w.write('data', 36); w.writeUInt32LE(N * 2, 40); return w.toString('base64'); })();
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補))); };
const A = 'a'.repeat(16), B = 'b'.repeat(16), C = 'c'.repeat(16), G = 'd'.repeat(16), 秘 = 'ひみつの合図さくらもち';
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  async function 開く(覚え) {
    const ctx = await b.newContext({ viewport: { width: 390, height: 800 }, serviceWorkers: 'block' }), p = await ctx.newPage(); p.誤 = []; p.出 = []; p.預 = []; p.返 = {}; p.写 = []; p.声頼み = [];
    p.on('pageerror', e => p.誤.push(String(e).slice(0, 200)));
    await p.route(/.*/, async r => {
      const q = r.request(), u = new URL(q.url()); if (u.hostname !== 'yado.test') return r.abort();
      const 体 = q.postData() || ''; if (体) p.出.push(体);
      if (u.pathname === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
      if (u.pathname === '/_kotae') return r.fulfill({ json: { 行々: [], 今: Date.now(), 値: {}, 答え: [], 帳: [] } });
      if (u.pathname === '/_saki') {
        const 道 = u.searchParams.get('塊') + '/' + u.searchParams.get('する'), d = JSON.parse(体 || 'null') || {};
        if (道 === 'チャット/話す') return r.fulfill({ json: { 文: '受けとったよ、見てみるね', だれ: '愛莉' } });
        if (道 === 'チャット/みんな') return r.fulfill({ json: { 台本: [], 文: '【奈央】: お茶にしましょうか\n【ヒナタ】: ええやん、それ', だれ: '愛莉' } });
        if (/預けた手紙$/.test(道)) { const id = d.id || (d.データ && d.データ.id) || '20261223-120000-abc' + p.預.length; p.預.push(id); return r.fulfill({ json: { 受けた: true, 答え: { id } } }); }
        if (/引き出しを見る$/.test(道)) { const 出 = {}; (d.ids || []).forEach(k => { if (p.返[k]) 出[k] = p.返[k]; }); return r.fulfill({ json: { 起きてる: true, 返事: 出 } }); }
        if (/引き出しの写し$/.test(道)) return r.fulfill({ json: { 印: 'x' + p.写.length, 行: p.写, つなぎ先: [] } });
        if (/声を受け取る$/.test(道)) return r.fulfill({ json: p.音 ? { 文: [{ n: 1, mp3: 音, who: '愛莉' }], 済み: true, 合計: 1 } : { 文: [], 失敗: true } });
        if (/手紙を送る$/.test(道)) { p.声頼み.push(d); return r.fulfill({ json: { id: d.id } }); }
        return r.fulfill({ status: 502, json: { わけ: '試し' } });
      }
      if (u.pathname.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
      let f = path.join(根, decodeURIComponent(u.pathname)); if (/[\\/]$/.test(f)) f += 'index.html';
      if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' });
      return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
    });
    await p.addInitScript(([A, B, C, G, 秘, 覚え]) => {
      if (window !== top) return; Object.keys(覚え || {}).forEach(k => { if (localStorage.getItem(k) === null) localStorage.setItem(k, 覚え[k]); });
      const 今 = Date.now(), 橋 = window.__橋 = { 読: [], 隠: 0, 名: [{ id: A, name: '見本 花子🌸', group: false, t: 今 - 60000, on: true }, { id: B, name: '見本の家族', group: true, t: 今 - 60000, on: true }, { id: C, name: '選んでない 三郎', group: false, t: 今 - 60000, on: false }], 文: {} };
      橋.文[A] = [{ id: 'a1', 部屋: A, 時: 今 - 60000, だれ: '見本 花子', 自: false, 文: 秘, 種: '' }]; 橋.文[B] = [];
      const K = 'aikotoba', 鍵 = f => function (k) { return k === K ? f.apply(null, [].slice.call(arguments, 1)) : ''; };
      window.YadoKomado = { komadoMode: () => true, panelKind() { }, close() { }, lanternAt() { }, menuRect() { }, tabs() { }, getSettings: () => '{"voice":"true","tweet":"true"}', getSetting: () => null, setSetting: () => true,
        speak: (t, h, s, 印) => { 橋.読.push(t); setTimeout(() => window.__ykSpoke && __ykSpoke(印), 60); return true; }, stopSpeak() { },
        lineState: 鍵(() => JSON.stringify({ allowed: true, bound: true, where: 'phone', waiting: 0, err: '', hidden: 橋.隠 })), lineNames: 鍵(() => JSON.stringify(橋.名)),
        lineRead: 鍵(h => JSON.stringify({ 部屋々: 橋.名.filter(x => x.on).map(x => ({ id: x.id, 名: x.name, 組: x.group, 選んだ時: 1 })), 行々: Object.keys(橋.文).filter(id => !h || h === id).flatMap(id => 橋.文[id]) })),
        lineFace: 鍵(() => ''), linePick: 鍵(() => true), lineDrop: 鍵(() => true), lineWhere: 鍵(() => true), lineGone: 鍵(() => true), lineOpen: 鍵(() => true), lineAccess: 鍵(() => true) };
      window.__ykLineKey = K;
      window.__来た = (id, 自, 知らせ) => { const x = 橋.名.find(x => x.id === id); x.t = Date.now(); if (橋.文[id]) 橋.文[id].push({ id: 'n' + x.t, 部屋: id, 時: x.t, だれ: 自 ? '' : x.name, 自: !!自, 文: 秘 + '2', 種: '' }); if (知らせ) __ykLine(); };
      const 時 = window.setInterval; window.__時計 = []; window.setInterval = function (f, ms, ...a) { if (ms === 45000) __時計.push(f); return 時(f, ms, ...a); };
    }, [A, B, C, G, 秘, 覚え || {}]);
    await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(2600);
    await p.evaluate(() => { if (!document.documentElement.hasAttribute('data-話す')) document.querySelector('.土台-灯').click(); }); await p.waitForTimeout(700);
    await p.evaluate(() => { const f = [...document.querySelectorAll('.土台-札')].find(e => /チャット/.test(e.textContent)); if (f) f.click(); }); await p.waitForTimeout(400);
    return p;
  }
  const 読 = p => p.evaluate(() => __橋.読.slice()), 忘れる = p => p.evaluate(() => { __橋.読 = []; });
  const 部屋へ = async (p, 名) => { await p.evaluate(() => { const m = [...document.querySelectorAll('.ch-頭の戻る')].find(e => e.offsetParent); if (m) m.click(); }); await p.waitForTimeout(150); await p.evaluate(n => document.querySelector('.ch-部屋の行[data-部屋="' + n + '"]').click(), 名); await p.waitForTimeout(300); };
  const 送る = async (p, t) => { await p.locator('.nyu-欄:visible').first().fill(t); await p.locator('.nyu-送:visible').first().click(); };
  const まで = async (p, 字, ms) => { for (const 終 = Date.now() + ms; Date.now() < 終;) { if ((await 読(p)).some(t => t.includes(字))) return true; await p.waitForTimeout(150); } return false; };
  const 早送り = (p, 分) => p.evaluate(分 => { const D = Date.now; Date.now = () => D() + 分 * 60e3; }, 分);

  const AIの道 = { 'チャットと声/揃え': JSON.stringify({ 'チャット/早い返事の道2': { 値: 'AI', 時: Date.now() } }) }; // 12-25: 先の一言を AI が書く道での読み上げを見る（決まったひとことの声は 早い返事の試し）
  let p = await 開く(Object.assign({ 'チャットと声/共/音:ひとりごと': 'true' }, AIの道));
  見る('読みこみでまちがいなし', !p.誤.length, p.誤); 見る('⚠ 配線 が出ていない', !(await p.evaluate(() => /⚠ 配線/.test(document.body.innerText)))); 見る('開いただけでは、何も言わない（独り言も、もう来ていた LINE も）', !(await 読(p)).length, await 読(p));
  // 二段の返事: 先の一言と、あとから来る本当の返事の両方
  await 部屋へ(p, '愛莉'); await 送る(p, '明日の予定を調べて、まとめて教えて'); 見る('先の一言を読む', await まで(p, '受けとった', 9000) || (await 読(p)).length > 0, await 読(p));
  await p.waitForTimeout(1500); 見る('手紙が出た', p.預.length === 1, p.預); await 忘れる(p);
  await p.evaluate(() => __橋.閉 = true); p.返[p.預[0]] = { 状態: '済み', 済み: true, 本文: '明日は10時から打ち合わせが1つだよ' };
  見る('あとから来た本当の返事も読む', await まで(p, '10時から打ち合わせ', 14000), await 読(p)); await p.waitForTimeout(800); 見る('1回だけ', (await 読(p)).filter(t => /打ち合わせ/.test(t)).length === 1, await 読(p));
  // 写しで来た返事: この入口から出した手紙の分だけ
  await 忘れる(p); p.写 = [{ だれ: '愛莉', 文: 'さっきの続き、終わったよ', 時刻ms: Date.now(), 続き: p.預[0], 来た所: '宿' }, { だれ: '愛莉', 文: 'これはパソコンで話した分', 時刻ms: Date.now() + 1, 続き: '20261223-000000-zzzz', 来た所: '宿' }, { だれ: '愛莉', 文: 'これは作業のひとりごと', 時刻ms: Date.now() + 2 }];
  見る('待ちが済んだあとに来た続きの返事も読む', await まで(p, '終わったよ', 40000), await 読(p)); await p.waitForTimeout(1200); 見る('ほかの端末から出した分・作業の字は読まない', !(await 読(p)).some(t => /パソコンで話した|作業のひとりごと/.test(t)), await 読(p)); p.写 = [];
  // 雑談グループ
  await 忘れる(p); await 部屋へ(p, '雑談'); await 送る(p, 'ちょっと休憩'); 見る('雑談グループの返事も、出た順に読む', await まで(p, 'ええやん', 15000) && /お茶/.test((await 読(p))[0]), await 読(p));
  // 切ったら読まない
  await 忘れる(p); await p.evaluate(() => localStorage.setItem('チャットと声/共/音:読む', 'false')); await 送る(p, 'もう1回'); await p.waitForTimeout(6000); 見る('⚙ で切れば読まない', !(await 読(p)).length, await 読(p)); await p.evaluate(() => localStorage.setItem('チャットと声/共/音:読む', 'true'));

  // LINE
  await 忘れる(p); await p.evaluate(A => __来た(A, false, true), A); 見る('選んだ人: 名前を言う（絵文字は読まない）', await まで(p, 'LINE', 7000) && (await 読(p))[0] === '見本 花子さんからLINEが来てるよ', await 読(p));
  await p.waitForTimeout(200); await p.evaluate(A => __来た(A, false, true), A); await p.waitForTimeout(4500); 見る('続けて来た分は、まとめて1回', (await 読(p)).length === 1, await 読(p));
  await 忘れる(p); await p.evaluate(B => { __来た(B, false, true); __ykLine(); __ykLine(); }, B); 見る('グループは グループの名前・描き直しでは増えない', await まで(p, 'LINE', 7000) && (await p.waitForTimeout(4000), (await 読(p)).join() === '見本の家族からLINEが来てるよ'), await 読(p));
  await 忘れる(p); await p.evaluate(C => __来た(C, false, false), C); 見る('選んでいない人の2通目も気づく（名前は言わない）', await まで(p, 'LINE', 26000) && (await 読(p)).join() === 'LINEが来てるよ', await 読(p));
  await 忘れる(p); await 早送り(p, 6); await p.evaluate(A => __来た(A, true, true), A); await p.waitForTimeout(4500); 見る('自分が返した分では言わない', !(await 読(p)).length, await 読(p));
  await 早送り(p, 6); await p.evaluate(([A, B, C]) => { __来た(A, false, true); __来た(B, false, true); __来た(C, false, true); }, [A, B, C]); 見る('同時に来たら1つにまとめる', await まで(p, 'LINE', 7000) && (await p.waitForTimeout(4000), (await 読(p)).join() === '見本 花子さんと見本の家族からLINEが来てるよ'), await 読(p));
  await 忘れる(p); await 早送り(p, 6); await p.evaluate(A => { localStorage.setItem('チャットと声/共/音:LINE', 'false'); __来た(A, false, true); }, A); await p.waitForTimeout(4500); 見る('⚙ で切れば言わない', !(await 読(p)).length, await 読(p)); await p.evaluate(() => localStorage.setItem('チャットと声/共/音:LINE', 'true'));
  const 外 = p.出.filter(x => /花子|三郎|見本の家族|さくらもち|LINEが来てる/.test(x)); 見る('外へ出たのは 選んだ人の名前だけ・声だけの道だけ（文と、選んでいない人の名前は出ない）', 外.every(x => { const d = JSON.parse(x); return d.種類 === '声だけ' && /^(見本 花子さん|見本の家族)からラインが来てるよ$/.test(d.本文); }), 外.map(x => x.slice(0, 160)));
  見る('端末の覚え（話の帳・記録）にも残していない', !/花子|三郎|さくらもち|LINEが来てるよ/.test(await p.evaluate(() => JSON.stringify(Object.assign({}, localStorage)))));

  // 独り言: 前の「入」が残っていても、声は出ない・字もまれ
  await 忘れる(p); const 独 = await p.evaluate(async () => { const r = Math.random; Math.random = () => 0.01; const 吹 = () => { const e = document.querySelector('.ma-ひとこと'); return !!e && !e.hidden; }; let 出 = 0; for (let i = 0; i < 3; i++) { __時計.forEach(f => { try { f(); } catch (e) { } }); if (吹()) 出++; } Math.random = r; await new Promise(f => setTimeout(f, 1200)); return 出; });
  見る('独り言: 声は出ない（前の「入」は使わない）', !(await 読(p)).length, await 読(p)); 見る('独り言: 字も、30分たたないうちは出ない', 独 === 0, 独);
  見る('終わりまでまちがいなし', !p.誤.length, p.誤); await p.context().close();

  // パソコンの声で読む・音の「鳴り終わり」が1回来なくても、次の返事は鳴る
  p = await 開く(AIの道); p.音 = true; await p.evaluate(() => { window.__鳴 = 0; window.__止め = false; const 元 = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function () { __鳴++; if (__止め) { __止め = false; return; } return 元.apply(this, arguments); }; });
  const 鳴 = async (n, ms) => { for (const 終 = Date.now() + ms; Date.now() < 終;) { if (await p.evaluate(() => __鳴) >= n) return true; await p.waitForTimeout(150); } return false; };
  await 部屋へ(p, '愛莉'); await 送る(p, '資料を調べて、まとめて教えて'); await 鳴(1, 9000); await p.waitForTimeout(1500); await p.evaluate(() => { __止め = true; }); p.返[p.預[0]] = { 状態: '済み', 済み: true, 本文: '調べたよ' };
  見る('本当の返事を パソコンの声で読む', await 鳴(2, 12000) && !(await 読(p)).length, [await p.evaluate(() => __鳴), await 読(p)]);
  await 送る(p, 'もう1つ、予定も調べて'); 見る('音が途中で止まっても、次の返事が鳴る', await 鳴(3, 15000), await p.evaluate(() => __鳴)); 見る('まちがいなし（パソコンの声）', !p.誤.length, p.誤);
  await b.close(); console.log(落ち ? '❌ 落ちた ' + 落ち : '✅ ぜんぶ通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.log('❌ 試しが止まった', e); process.exit(1); });
