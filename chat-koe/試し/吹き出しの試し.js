// 漫画の吹き出し（しっぽと字の頭）の試し（01-01）。見えない窓で 塊/四コマ.js と 塊/よこ漫画.js に描かせて、返った記と画素を見る
// 使い方: NODE_PATH=$(npm root -g) [CHROMIUM=<ブラウザ>] node chat-koe/試し/吹き出しの試し.js [写す先] [前の四コマ.js のある所]
const fs = require('fs'), path = require('path'), 塊 = path.resolve(__dirname, '../塊'), 先 = process.argv[2] || '', 前 = process.argv[3] || '', { chromium } = require('playwright');
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補 === undefined ? '' : 補).slice(0, 400))); };
const 読む = ['お外様の形', '漫画の顔', '正装の顔', 'うちの人間', 'コマの絵', '宿の背景', '構図', '場面の形', '四コマ', 'よこ漫画'];
const 言 = (言葉, 足) => Object.assign({ だれ: 'うちの人間', 言葉, 表情: 'ぎくっ' }, 足), 漫 = (k, 組) => Object.assign({ 形: '四コマ', 題: '試し', コマ: [0, 1, 2, 3].map(() => Object.assign({ 絵: '机', 言: [言('長い字の列と\n短い')] }, k)) }, 組 ? { 組 } : {});
(async () => {
  const b = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : { channel: 'chrome' });
  const 窓 = async 置き場 => { const p = await b.newPage(); p.on('pageerror', e => console.log('頁:', String(e).slice(0, 200))); await p.route(/.*/, q => { const u = new URL(q.request().url()), f = path.join(塊, '..', decodeURIComponent(u.pathname).replace('/chat-koe/', '')); return u.pathname === '/chat-koe/' ? q.fulfill({ contentType: 'text/html;charset=utf-8', body: '<body></body>' }) : fs.existsSync(f) && fs.statSync(f).isFile() ? q.fulfill({ body: fs.readFileSync(f), headers: { 'content-type': /svg$/.test(f) ? 'image/svg+xml' : 'image/webp' } }) : q.fulfill({ status: 404, body: '' }); }); await p.goto('https://yado.test/chat-koe/'); for (const n of 読む) { const f = 置き場 && fs.existsSync(path.join(置き場, n + '.js')) ? path.join(置き場, n + '.js') : path.join(塊, n + '.js'); await p.addScriptTag({ content: fs.readFileSync(f, 'utf8') }); }
    return (物, 名) => p.evaluate(async 物 => { const c = document.createElement('canvas'); const r = await window.四コマの絵.場面を描く(c, 物); return { 記: (r && r.記) || c.記 || (Array.isArray(r) ? r : []), 図: c.toDataURL() }; }, 物).then(r => { if (先 && 名) fs.writeFileSync(path.join(先, 名 + '.png'), Buffer.from(r.図.split(',')[1], 'base64')); return r; }); };
  const 描 = await 窓(), 吹 = (r, n = 0) => r.記.filter(o => o.種 === '吹')[n], コ = r => r.記.filter(o => o.種 === 'コマ')[0];
  for (const 組 of ['', 'よこ']) {
    const 名 = 組 || 'たて', 元 = await 描(漫({}, 組), 名 + '_元'), 点 = { x: 0.3, y: 0.85 }, 所 = { x: 0.7, y: 0.35 }, r = await 描(漫({ 吹: [Object.assign({ 尾: 点 }, 所)] }, 組), 名 + '_下へ'), k = コ(r), 尾 = 吹(r).尾先;
    見る(名 + ': しっぽの先が、置いた所になる', 尾 && Math.abs(尾.x - k.x - k.w * 0.3) < 1 && Math.abs(尾.y - k.y - k.h * 0.85) < 1, [尾, k]);
    見る(名 + ': 「なし」で しっぽが消える', 吹(await 描(漫({ 吹: [Object.assign({ 尾: 'なし' }, 所)] }, 組))).尾先 === null);
    const 口 = await 描(漫({ 置: [{ x: 0.25, y: 0.6, 大: 260 }], 吹: [Object.assign({ 尾: '口' }, 所)] }, 組), 名 + '_口元'), 人 = 口.記.filter(o => o.種 === '人')[0], f = 吹(口); 見る(名 + ': 「口元へ」で 話す子のほうへ向く', f.尾先 && 人.px < f.x && f.尾先.x < f.x + f.w / 2, [f, 人]);
    見る(名 + ': 先が吹き出しの中なら しっぽなし', 吹(await 描(漫({ 吹: [Object.assign({ 尾: 所 }, 所)] }, 組))).尾先 === null);
    const 足 = await 描(漫({ 足し: [{ 言葉: 'あ', x: 0.5, y: 0.3, 尾: 点 }] }, 組)); 見る(名 + ': 足した吹き出しも同じ', !!足.記.filter(o => o.種 === '足')[0].尾先);
    for (const 形 of ['ギザギザ', 'もくもく', '四角', '点線']) await 描(漫({ 言: [言('形の見本', { 吹形: 形 })], 吹: [Object.assign({ 尾: 点 }, 所)] }, 組), 名 + '_' + 形).then(r => 見る(名 + ': ' + 形 + ' にも しっぽが付く', !!吹(r).尾先));
    見る(名 + ': 外の声には つまみを出さない', 吹(await 描(漫({ 言: [言('声', { 吹形: '外の声' })], 吹: [Object.assign({ 尾: 点 }, 所)] }, 組))).尾先 === null);
    if (!組) { const 図々 = []; for (const 頭 of ['上', '中', '下']) 図々.push((await 描(漫({ 言: [言('長い字の列と\n短い', { 頭 })] }, 組), 名 + '_頭' + 頭)).図); 見る(名 + ': 字の頭 上・中・下 で絵が変わる', new Set(図々).size === 3); 見る(名 + ': 頭が無ければ 上と同じ', 図々[0] === 元.図); }
  }
  if (前) { const 旧 = await 窓(前); for (const 組 of ['', 'よこ']) for (const [n, k] of [['元', {}], ['動かした', { 置: [{ x: 0.25, y: 0.6, 大: 260 }], 吹: [{ x: 0.7, y: 0.35 }], 足し: [{ 言葉: 'あ', x: 0.5, y: 0.8, 先: 0 }] }]]) { const a = await 旧(漫(k, 組)), z = await 描(漫(k, 組)), 素 = r => JSON.stringify(r.記.map(o => { const q = Object.assign({}, o); delete q.尾先; return q; })); 見る((組 || 'たて') + ': 前からある漫画（' + n + '）は 置き場所が1つも変わらない', 素(a) === 素(z)); console.log('   画素も同じか:', a.図 === z.図); } }
  await b.close(); console.log(落ち ? '❌ ' + 落ち + ' つ 落ちた' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
