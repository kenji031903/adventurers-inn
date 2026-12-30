// 工事と定時の試し（12-30）。使い方: NODE_PATH=… CHROMIUM=<ブラウザ> node chat-koe/試し/工事と定時の試し.js [写す先か -] [390|330|1280]
// ・見る所: 決めの帳と同じ印と数／チャットの泡の下の字と 同じ言葉／けんじの番／形のちがう行を 数で言う／読めない時に「無い」と言わない／押すと その手紙の泡へ
// ・帳も手紙も 全部ここで作った物。本物の宿・門・鍵には触らない
const fs = require('fs'), path = require('path'), 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : '', 組 = process.argv[3] || '';
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + String(JSON.stringify(補 === undefined ? '' : 補)).slice(0, 900))); };
const 頭 = '# 決めの帳\n\n## 帳\n', 行 = (印, 題, 日) => `- ${印} ｜ ${題} ｜ 塊/作りもの.js ｜ 人 ｜ ${日}`;
const 帳 = 頭 + [行('✅', '見えた物', '12-01'), ...[1, 2, 3, 4, 5, 6].map(i => 行('📦', '入れた物その' + i, '12-0' + (i + 1))), 行('🔨', '帳の作ってる物', '12-28'), 行('📌', '決めただけの物', '12-29'), 行('⏸', '止めてある物', '12-29'), 行('💭', '話している物', '12-30'), 行('やめた', 'やめた物', '12-30'), 行('🚀', '知らない印', '12-30'), '- 🔨 ｜ 足りない ｜ 所'].join('\n') + '\n';
{ // 帳の分け方は 骨組みの道具（mimawari/決め.js）と同じ数になる
  const 決 = require('../../mimawari/決め.js'), 元 = fs.readFileSync(path.join(根, 'chat-koe/塊/工事と定時.js'), 'utf8'), 始 = 元.indexOf('  function 帳を分ける(字)'), 終 = 元.indexOf('  function 帳を読む()');
  const 分ける = new Function("var 印の字 = " + /印の字 = (\{[^}]+\})/.exec(元)[1] + ';' + 元.slice(始, 終) + 'return 帳を分ける;')(), 本 = fs.readFileSync(path.join(根, '決めの帳.md'), 'utf8'), a = 分ける(本), r = 決.読む(本), 列 = (r.行々 || r.列 || r).filter(x => x.印 !== 'やめた');
  見る('本物の帳: 道具と同じ印が 同じ順', a && !a.だめ && a.列.map(x => x.印).join() === 列.map(x => x.印).join(), [a && a.列.length, 列.length, Object.keys(r)]);
  見る('空の字・見出しの無い字は 読めないと分かる', 分ける('') === null && 分ける(行('🔨', 'あ', '01-05')) === null);
  const 長 = 分ける(頭 + 行('🔨', 'あ'.repeat(300), '01-05')); 見る('とても長い題も落とさない', 長.列.length === 1 && 長.列[0].日 === '1/5', 長);
}
if (!process.env.CHROMIUM) { console.log('（CHROMIUM がないので 画面は飛ばした）'); process.exit(落ち ? 1 : 0); }
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml' };
(async () => {
  const { chromium } = require('playwright'), b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox'] });
  await Promise.all([[390, 800], [330, 560], [1280, 800]].filter(x => !組 || 組 === String(x[0])).map(async ([幅, 高]) => {
    const N = 幅 + ': ', st = { 帳 }, ctx = await b.newContext({ viewport: { width: 幅, height: 高 }, hasTouch: 幅 < 700, serviceWorkers: 'block', locale: 'ja-JP', timezoneId: 'Asia/Tokyo' });
    await ctx.addInitScript(() => {
      const 頭 = 'チャットと声/', 書 = (k, v) => localStorage.setItem(頭 + k, JSON.stringify(v)), 今 = Date.now(); if (localStorage.getItem(頭 + '話の帳/行々')) return; 書('鍵', 'tameshi-no-kagi-dake-0000');
      const 頼 = (n, 文, o) => [{ id: 'k' + n, だれ: 'けんじ', 文, 部屋: 'API', 道: 'API', 時: 今 - 6e5 + n }, Object.assign({ id: 'r' + n, だれ: '愛莉', 文: '', 部屋: 'API', 道: 'API', 状態: '待ち', 元: 'k' + n, 時: 今 - 6e5 + n }, o)];
      書('話の帳/行々', [].concat(頼(1, '作りものの頼み・動いている'), 頼(2, '作りものの頼み・順番'), 頼(3, '作りものの頼み・聞いている')));
      const 待 = (n, 進) => ({ id: '20261230-10000' + n + '-abcd', 行: 'r' + n, 始め: 今 - 5e5, 名: '愛莉', 素: 'x', 前: [], 頭: '', API: true, 門: true, 進 });
      書('チャット/待ち', [待(1, { 印: '🔨 作ってる', 今: '裏の命令: 作りものの作業', 始: 今 - 4e5, 動: 今 - 6e4 }), 待(2, { 印: '⏸ 待ち', 今: '2番目', 始: 今 - 4e5, 動: 今 - 6e4 }), 待(3, { 印: '⏸ 待ち', 今: '答えを待ってるよ', 始: 今 - 4e5, 動: 今 - 6e4 })]);
    });
    await ctx.route(/.*/, async r => {
      const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname);
      if (道 === '/決めの帳.md') return st.帳 === null ? r.abort('internetdisconnected') : r.fulfill({ body: st.帳, contentType: 'text/markdown;charset=utf-8' });
      if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
      if (道 === '/_kotae') return r.fulfill({ json: { 値: {}, 答え: [], 帳: [], 行々: [], 今: Date.now() } });
      if (道.startsWith('/_')) return r.fulfill({ status: 404, json: { わけ: '試し' } });
      let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' });
      let 中 = fs.readFileSync(f); if (f.endsWith('裏の掲示板.js')) 中 = 中.toString().replace('}, function (道具) {', '}, function (道具) { window.__画 = 道具.画面;'); return r.fulfill({ body: 中, contentType: 型[path.extname(f)] || 'application/octet-stream' }).catch(() => { });
    });
    const 開く = async () => { const p = await ctx.newPage(); p.誤 = []; p.on('pageerror', e => p.誤.push(String(e))); await p.goto('https://yado.test/chat-koe/'); await p.waitForFunction(() => window.__画 && document.querySelector('.土台-灯'), null, { timeout: 60000 }); await p.waitForTimeout(1200); return p; };
    const 工 = async p => { await p.evaluate(() => { [...document.querySelectorAll('.wk-閉')].filter(e => e.offsetParent).forEach(e => e.click()); __画.ページを見せる('工事と定時'); }); await p.waitForFunction(() => { const e = document.querySelector('.kj-工事'); return e && e.offsetParent && !/読んでいるよ/.test(e.innerText); }, null, { timeout: 15000 }).catch(() => { }); await p.waitForTimeout(500); return p.evaluate(() => document.querySelector('.kj-工事').innerText); };
    const 節 = (t, 題) => { const i = t.indexOf(題); if (i < 0) return ''; const 後 = t.slice(i + 題.length), j = 後.search(/🙋 けんじの番|🔨 今の仕事|⏸ 待っている物|📦 入れた物/); return j < 0 ? 後 : 後.slice(0, j); };
    let p = await 開く(), t = await 工(p); if (先) await p.screenshot({ path: path.join(先, '工事_' + 幅 + '.png') });
    見る(N + 'けんじの番: 答えを待つ手紙だけ', /聞いている/.test(節(t, '🙋 けんじの番')) && !/順番/.test(節(t, '🙋 けんじの番')), t);
    見る(N + '今の仕事: 泡と帳の両方', /動いている[\s\S]*裏の命令: 作りものの作業/.test(節(t, '🔨 今の仕事')) && /帳の作ってる物/.test(節(t, '🔨 今の仕事')) && /話している物/.test(節(t, '🔨 今の仕事')), t);
    見る(N + '待っている物: 順番の手紙・止めた物・決めただけの物', /2番目/.test(節(t, '⏸ 待っている物')) && /止めてある物/.test(t) && /決めただけの物/.test(t), t);
    見る(N + '入れた物: 新しい5件と 残りの数・やめた物は出ない', /その6[\s\S]*その2/.test(t) && /残りの 2 件/.test(t) && !/やめた物/.test(t), t);
    見る(N + '形のちがう行を 数で言う', /形のちがう行が 2 つ/.test(t), t);
    const 形 = await p.evaluate(() => { const e = document.querySelector('.土台-ページ[data-ページ="工事と定時"]'); return { 横: e.scrollWidth - e.clientWidth, 低: [...e.querySelectorAll('.yb-帯 button,.kj-工事 button,summary')].filter(x => x.offsetParent && x.getBoundingClientRect().height < 32).map(x => x.innerText + x.getBoundingClientRect().height) }; });
    見る(N + '横にはみ出さない・押す所が低すぎない', 形.横 <= 1 && !形.低.length, 形);
    await p.evaluate(() => { [...document.querySelectorAll('.kj-工事 *')].filter(e => /^作りものの頼み・動いている/.test(e.innerText || '')).map(e => e.closest('button,[role=button],.yb-行')).filter(Boolean)[0].click(); }); await p.waitForTimeout(1500);
    const 泡 = await p.evaluate(() => { const e = document.querySelector('.土台-ページ[data-ページ="チャット"]'), a = [...document.querySelectorAll('*')].filter(x => x.offsetParent && !x.children.length && /^🔨 作ってる・今:/.test(x.textContent)).map(x => x.textContent); return { 見: !!(e && e.offsetParent), a }; });
    見る(N + '押すと チャットの泡へ・言葉が同じ', 泡.a.some(x => x.includes('裏の命令: 作りものの作業')), 泡);
    見る(N + 'まちがい0', !p.誤.length, p.誤); await p.close();
    st.帳 = null; p = await 開く(); t = await 工(p); 見る(N + 'つながらない時は 前に見た分を出して そう言う', /帳の作ってる物/.test(t) && /つながらない|電波/.test(t) && /前に見た/.test(t), t);
    await p.evaluate(() => localStorage.removeItem('チャットと声/工事と定時/控え')); await p.close(); p = await 開く(); t = await 工(p); 見る(N + '一度も読めていない時に「無い」と言わない', /つながらない|電波/.test(t) && !/まだないよ|待っている物はないよ/.test(t), t);
    await ctx.close();
  }));
  await b.close(); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.log('❌ 止まった', e); process.exit(1); });
