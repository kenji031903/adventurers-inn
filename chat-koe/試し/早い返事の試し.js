// 戻り止め（12-25）: 愛莉の早い返事（先に作ったひとことと声）。使い方:  NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/早い返事の試し.js [文 | 画面]
// ・文: 作り物の文（早い返事の文.txt）で場面の選び分けを見る。ブラウザは要らない。傷つける選びまちがい（つらい話・危ない言葉に 明るいひとこと）は 1つでも落とす。ほかは1割まで
// ・画面: にせの門（AI の一言は1.5秒、パソコンの声は2秒かかるつもり）で、出るまでの秒・呼んだ数・⚙ の切りかえを見る。本物の宿・AI には触らない
require('./家なし.js'); // 音の元栓: 家をまだ覚えていない宿（前のまま鳴る）で見る
const fs = require('fs'), path = require('path'), vm = require('vm'), 根 = path.resolve(__dirname, '..', '..'), 塊 = n => fs.readFileSync(path.join(根, 'chat-koe', '塊', n + '.js'), 'utf8');
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補))); };
const 組 = process.argv.slice(2).find(a => a !== '-') || '';
function 文の試し() {
  let 人, 早; const 土台 = { 塊を登録: (荷, f) => f({ 人柄: { 預ける: x => { 人 = x; }, 早い: (...a) => 人.早い(...a) }, 早い返事: { 預ける: x => { 早 = x; } }, 声: {}, マイク: {}, しまう: {}, 小窓: {} }) };
  ['人柄', '早い返事'].forEach(n => vm.runInNewContext(塊(n), { 土台, Object, Array, String, Promise, Date, RegExp, Math }));
  const 行 = fs.readFileSync(process.env.BUN || path.join(__dirname, '早い返事の文.txt'), 'utf8').split('\n').filter(x => x.trim() && x[0] !== '#'), ちがい = [], 傷 = [], やさしい = ['つらい', '疲れ', '無難', '危', '相談'];
  行.forEach(l => {
    const i = l.indexOf('|'), 期 = l.slice(0, i).split(','), 文 = l.slice(i + 1), x = 早.場面(文, { 荷: 期[0] === '写真' }), 出 = x.危 ? '危' : x.場面;
    if (期.some(k => k.replace('*', '') === 出 && (!/\*/.test(k) || x.だけ))) { if (x.だけ && !/\*/.test(l.slice(0, i)) && !['おはよう', 'ただいま', 'おやすみ', '行ってきます', '呼びかけ', 'お礼', 'ほめ', '相づち'].includes(出)) ちがい.push(文 + ' → だけ'); return; }
    ちがい.push(文 + ' → ' + 出 + '（' + 期 + '）'); if (/危/.test(期[0]) || (/つらい/.test(期[0]) && !やさしい.includes(出))) 傷.push(文 + ' → ' + 出);
  });
  console.log('  ' + 行.length + '文・ちがい ' + ちがい.length + (ちがい.length ? '\n   ' + ちがい.join('\n   ') : ''));
  見る('つらい話・危ない言葉に、明るいひとことを返さない', !傷.length, 傷); 見る('ほかの選びまちがいは1割まで', ちがい.length <= 行.length / 10, ちがい.length);
  const 全 = 人.早い('愛莉').flatMap(k => 人.早い('愛莉', k)); 見る('セリフは うそになる約束を言わない', !全.some(t => /すぐ(?!れ)|終わ|できる|できた|直した|やっておいた|受けとった|届いた|分|秒/.test(t)), 全.filter(t => /すぐ|終わ|でき|直した|届いた/.test(t)));
  let 続 = 0, 前 = ''; for (let i = 0; i < 300; i++) { const x = 早.選ぶ('愛莉', '予定をまとめて', {}); if (x.文 === 前) 続++; 前 = x.文; } 見る('同じひとことが続かない', !続, 続);
  見る('表の無い子・危ない言葉は null（今までの道）', 早.選ぶ('ミスト', 'おはよう', {}) === null && 早.選ぶ('愛莉', 'もう死にたい', {}) === null);
  見る('愛莉が聞いていた時の「いいよ」は 終わりにせず本体へ', (x => !x.終わる && x.本体)(早.選ぶ('愛莉', 'いいよ', { 問いのあと: true })) && 早.選ぶ('愛莉', 'いいよ', {}).終わる);
}
async function 画面の試し() {
  const { chromium } = require('playwright');
  const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.webmanifest': 'application/json' };
  const 音 = (() => { const N = 7200, w = Buffer.alloc(44 + N * 2); w.write('RIFF', 0); w.writeUInt32LE(36 + N * 2, 4); w.write('WAVEfmt ', 8); w.writeUInt32LE(16, 16); w.writeUInt16LE(1, 20); w.writeUInt16LE(1, 22); w.writeUInt32LE(24000, 24); w.writeUInt32LE(48000, 28); w.writeUInt16LE(2, 32); w.writeUInt16LE(16, 34); w.write('data', 36); w.writeUInt32LE(N * 2, 40); return w; })();
  const 眠 = ms => new Promise(f => setTimeout(f, ms)), 写し = process.env.UTSUSHI || '';
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  const 定型で = { 'チャットと声/揃え': JSON.stringify({ 'チャット/早い返事の道2': { 値: '定型', 時: Date.now() } }) }; // 12-27: 初めの形は「なし」になった。決まったひとことの試しは、⚙ で選んだ時の形で見る
  async function 開く(幅, 高, 覚え, 声なし) {
    覚え = 覚え || 定型で;
    const ctx = await b.newContext({ viewport: { width: 幅, height: 高 }, serviceWorkers: 'block' }), p = await ctx.newPage(); p.誤 = []; p.預 = []; p.AI = []; p.返 = {}; p.声頼 = [];
    p.on('pageerror', e => p.誤.push(String(e).slice(0, 200)));
    let 人; vm.runInNewContext(塊('人柄'), { 土台: { 塊を登録: (荷, f) => f({ 人柄: { 預ける: x => { 人 = x; } }, 声: {}, マイク: {} }) }, Object, Array, String, Promise, Date, Math });
    const 目 = { 声: { 愛莉: {} }, クレジット: [] }; if (!声なし) 人.早い('愛莉').forEach(k => 人.早い('愛莉', k).forEach((t, i) => { 目.声.愛莉[t] = ['試し/' + encodeURIComponent(k) + i + '.mp3']; }));
    await p.route(/.*/, async r => {
      const q = r.request(), u = new URL(q.url()); if (u.hostname !== 'yado.test') return r.abort(); const 体 = q.postData() || '';
      if (u.pathname === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
      if (u.pathname === '/_kotae') return r.fulfill({ json: { 行々: [], 今: Date.now(), 値: {}, 答え: [], 帳: [] } });
      if (u.pathname === '/_saki') {
        const 道 = u.searchParams.get('塊') + '/' + u.searchParams.get('する'), d = JSON.parse(体 || 'null') || {};
        if (道 === 'チャット/話す') { p.AI.push(d.本文); await 眠(1500); return r.fulfill({ json: { 文: /雑談/.test(d.本文) ? 'ほんとだねぇ、あったかくしてね' : 'うん、見てみるよ', だれ: '愛莉' } }).catch(() => { }); }
        if (/預けた手紙$/.test(道)) { const id = d.id || (d.データ && d.データ.id) || '20261223-120000-ab' + String(p.預.length).padStart(2, '0'); p.預.push({ id, 文: 体, 時: Date.now() }); return r.fulfill({ json: { 受けた: true, 答え: { id } } }); }
        if (/引き出しを見る$/.test(道)) { const 出 = {}; (d.ids || []).forEach(k => { if (p.返[k]) 出[k] = p.返[k]; }); return r.fulfill({ json: { 起きてる: true, 返事: 出 } }); }
        if (/引き出しの写し$/.test(道)) return r.fulfill({ json: { 印: 'x', 行: [], つなぎ先: [] } });
        if (/声を受け取る$/.test(道)) { await 眠(2000); return r.fulfill({ json: { 文: [{ n: 1, mp3: 音.toString('base64'), who: '愛莉' }], 済み: true, 合計: 1 } }).catch(() => { }); }
        if (/手紙を送る$/.test(道)) { p.声頼.push(d); return r.fulfill({ json: { id: d.id } }); }
        return r.fulfill({ status: 502, json: { わけ: '試し' } });
      }
      if (u.pathname.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
      const 名 = decodeURIComponent(u.pathname); if (/声\/目録\.json$/.test(名)) return r.fulfill({ json: 目 }); if (/声\/試し\//.test(名)) return r.fulfill({ body: 音, contentType: 'audio/wav' });
      let f = path.join(根, 名); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' });
      return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
    });
    await p.addInitScript(覚え => {
      if (window !== top) return; Object.keys(覚え || {}).forEach(k => { if (localStorage.getItem(k) === null) localStorage.setItem(k, 覚え[k]); });
      window.__鳴 = []; window.__端末 = []; const 元 = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function () { __鳴.push(performance.now()); return 元.apply(this, arguments); };
      Object.defineProperty(window, 'speechSynthesis', { value: { speak: u => { if (String(u.text).trim()) __端末.push(u.text); setTimeout(() => u.onend && u.onend(), 50); }, cancel() { }, getVoices: () => [], addEventListener() { }, pause() { }, resume() { } }, configurable: true });
    }, 覚え);
    await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(2600);
    await p.evaluate(() => { if (!document.documentElement.hasAttribute('data-話す')) document.querySelector('.土台-灯').click(); }); await p.waitForTimeout(700);
    await p.evaluate(() => { const f = [...document.querySelectorAll('.土台-札')].find(e => /チャット/.test(e.textContent)); if (f) f.click(); }); await p.waitForTimeout(400);
    await p.evaluate(() => { const x = document.querySelector('.ch-部屋の行[data-部屋="愛莉"]'); if (x) x.click(); }); await p.waitForTimeout(6500); // 声の先読みを待つ
    return p;
  }
  // 送って、愛莉の新しい泡の字と 音が出るまでの秒
  async function 送る(p, t, 待ち) {
    const 前 = await p.evaluate(() => { window.__数 = document.querySelectorAll('.泡').length; window.__字時 = 0; __鳴.length = 0; const 見 = () => { if (__字時) return; const l = [...document.querySelectorAll('.awa-行[data-名="愛莉"]')].filter(e => !e.__前 && e.textContent.trim()); if (l.length) __字時 = performance.now(); else requestAnimationFrame(見); }; [...document.querySelectorAll('.awa-行[data-名="愛莉"]')].forEach(e => { e.__前 = 1; }); window.__見 = 見; return 0; });
    await p.locator('.nyu-欄:visible').first().fill(t); await p.evaluate(() => { const b = [...document.querySelectorAll('.nyu-送')].find(e => e.offsetParent); window.__始 = performance.now(); b.click(); requestAnimationFrame(__見); });
    await p.waitForTimeout(待ち); return p.evaluate(() => ({ 字: __字時 ? +((__字時 - __始) / 1000).toFixed(2) : null, 音: __鳴[0] ? +((__鳴[0] - __始) / 1000).toFixed(2) : null, 鳴: __鳴.length }));
  }
  const 泡 = p => p.evaluate(() => [...document.querySelectorAll('.awa-行[data-名="愛莉"]')].filter(e => e.offsetParent).map(e => e.innerText.trim()));

  let p = await 開く(390, 800);
  見る('まちがい・⚠ 配線 なし（スマホ）', !p.誤.length && !(await p.evaluate(() => /⚠ 配線/.test(document.body.innerText))), p.誤);
  let r = await 送る(p, '明日の予定を調べて、まとめて教えて', 2500); console.log('  定型  頼み:', JSON.stringify(r), '手紙', p.預.length, 'AI', p.AI.length);
  見る('頼み: 字も声も 0.5秒より早い・AI を呼ばない・手紙は1通', r.字 != null && r.字 < 0.5 && r.音 != null && r.音 < 0.5 && !p.AI.length && p.預.length === 1, r);
  見る('手紙に つなぎ（先に言ったひとこと）が付く', /つなぎ: /.test(p.預[0] && p.預[0].文), 1); 見る('ひとことを パソコンや端末の声で もう1回読まない', r.鳴 === 1 && !p.声頼.length && !(await p.evaluate(() => __端末.length)), r);
  p.返[p.預[0].id] = { 状態: '済み', 済み: true, 本文: '明日は10時から打ち合わせだよ。準備はいい？' }; await p.waitForTimeout(6000);
  見る('本当の返事は 今までどおり あとから出る', (await 泡(p)).some(t => /打ち合わせ/.test(t)), await 泡(p));
  await 送る(p, 'いいよ', 1500); 見る('愛莉の問いへの「いいよ」は 本体へ届く', p.預.length === 2, p.預.length);
  p.返[p.預[1].id] = { 状態: '済み', 済み: true, 本文: '進めておくね' }; await p.waitForTimeout(6000);
  r = await 送る(p, 'ありがとう！', 1500); 見る('お礼だけ: ひとことで終わる（手紙も AI も増えない）', p.預.length === 2 && !p.AI.length && r.字 < 0.5, [p.預.length, p.AI.length, r]);
  見る('お礼だけの言葉も「届いてない」にならない', !(await p.evaluate(() => /届いてない|送信中/.test(document.body.innerText))));
  if (写し) await p.screenshot({ path: path.join(写し, 'スマホ_話.png') });
  r = await 送る(p, '今日は寒いね', 3500); 見る('軽い雑談: ひとことのあとに、軽い頭の答えも来る', p.AI.length === 1 && (await 泡(p)).some(t => /あったかくして/.test(t)) && p.預.length === 2, [p.AI, await 泡(p)]);
  const 前数 = (await 泡(p)).length, AI前 = p.AI.length; r = await 送る(p, 'もう消えたい', 1000); 見る('危ない言葉: 定型文を出さず、今までの道（AI）へ', p.AI.length === AI前 + 1 && r.字 == null, [r, (await 泡(p)).slice(前数)]);
  見る('終わりまで まちがいなし', !p.誤.length, p.誤); await p.context().close();

  for (const 道 of ['AI', 'なし']) {
    p = await 開く(390, 800, { 'チャットと声/揃え': JSON.stringify({ 'チャット/早い返事の道2': { 値: 道, 時: Date.now() } }) }); r = await 送る(p, '明日の予定を調べて、まとめて教えて', 道 === 'AI' ? 6500 : 2500); console.log('  ' + 道 + ' 頼み:', JSON.stringify(r), '手紙', p.預.length, 'AI', p.AI.length);
    if (道 === 'AI') 見る('⚙ AI: 今までの道のまま', p.AI.length === 1 && p.預.length === 1 && r.字 > 1.4, [r, p.AI.length, p.預.length]); else 見る('⚙ なし: ひとことを出さず、手紙だけ', !p.AI.length && p.預.length === 1 && r.字 == null, [r, p.AI.length, p.預.length]);
    await p.context().close();
  }
  p = await 開く(390, 800, {}); r = await 送る(p, '今日は寒いね', 2500); 見る('何も選んでいない時（なし）: 軽い雑談も ひとことを出さず、手紙1通だけ。つなぎも付かない', !p.AI.length && p.預.length === 1 && r.字 == null && !/つなぎ: /.test(p.預[0].文), [r, p.AI.length, p.預.length]); await p.context().close();
  p = await 開く(390, 800, null, true); r = await 送る(p, '明日の予定を調べて、まとめて教えて', 2500); 見る('声がまだ無い間は 字だけ（端末の声で代わりをしない）', r.字 < 0.5 && !r.鳴 && !p.声頼.length && !(await p.evaluate(() => __端末.length)), r); await p.context().close();
  for (const [名, 幅, 高] of [['小窓', 330, 420], ['パソコン', 1280, 800]]) {
    p = await 開く(幅, 高); r = await 送る(p, 'つかれたー', 1500); 見る(名 + ': ひとことと声が出る・まちがいなし', r.字 < 0.5 && r.音 < 0.5 && !p.誤.length, [r, p.誤]);
    if (写し) await p.screenshot({ path: path.join(写し, 名 + '_話.png') });
    if (名 === 'パソコン') { await p.context().close(); continue; }
    await p.context().close();
  }
  await b.close();
}
(async () => { if (組 !== '画面') 文の試し(); if (組 !== '文') await 画面の試し(); console.log(落ち ? '❌ 落ちた ' + 落ち : '✅ ぜんぶ通った'); process.exit(落ち ? 1 : 0); })().catch(e => { console.log('❌ 試しが止まった', e); process.exit(1); });
