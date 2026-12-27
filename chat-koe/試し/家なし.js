// 前からの音の試しの支度（12-27）: にせの門は 家かどうかを答えないので、元栓.js は「分からない＝黙る」になる。ここで「家をまだ覚えていない宿」（前のまま鳴る）にしておく。
//   使い方: 試しの頭で require('./家なし.js')。元栓そのものの試しは 音の元栓の試し.js
const { chromium } = require('playwright'), 元 = chromium.launch.bind(chromium);
chromium.launch = async o => { const b = await 元(o), 作 = b.newContext.bind(b); b.newContext = async c => { const ctx = await 作(c); await ctx.addInitScript(() => { try { if (localStorage.getItem('チャットと声/元栓/家の数') === null) localStorage.setItem('チャットと声/元栓/家の数', '0'); } catch (e) { } }); return ctx; }; const 頁 = b.newPage.bind(b); b.newPage = async c => c === undefined && !b.newContext ? 頁(c) : (await b.newContext(c)).newPage(); return b; };
