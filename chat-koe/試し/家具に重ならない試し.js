// 家具に重ならない試し（12-23 けんじ「みんなキャラがさ、家具に若干干渉しやすいんだよね」）: 回せる部屋で時計を早回しして歩かせ、250ms ごとに 子の絵の幅（床の px）が 家具の箱・壁にかかっていないかを数える
//   NODE_PATH=… CHROMIUM=… node 試し/家具に重ならない試し.js [分]
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const R = process.env.ROOT || path.join(__dirname, '..', '..'), 分 = +process.argv[2] || 30, 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm' };
let 落ち = 0; const 見る = (名, ok, 詳) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(詳))); };
(async () => {
  const s = http.createServer((q, r) => {
    const p = decodeURIComponent(q.url.split('?')[0]); let f = path.join(R, p); if (f.endsWith('/')) f += 'index.html'; if (p.startsWith('/_') || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end('{}'); }
    r.setHeader('Content-Type', 型[path.extname(f)] || 'application/octet-stream'); let b = fs.readFileSync(f); if (/宿の広間\.js$/.test(f)) b = b.toString().replace("'use strict';", "'use strict'; window.__広 = function (x) { return eval(x); };"); r.end(b);
  });
  await new Promise(r => s.listen(0, r));
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox'] });
  // せまい = 棚とカウンターの間がせまい、けんじの 12-23 の写真に近い置き方
  await Promise.all([['はじめの置き方', '1'], ['せまい置き方', '置き場.shelf=[330,962],置き場.lamp=[235,1050],1']].map(async ([名, 置く]) => {
    const c = await b.newContext({ viewport: { width: 412, height: 840 }, serviceWorkers: 'block', hasTouch: true }), p = await c.newPage(), 誤 = [], 広 = x => p.evaluate(x => __広(x), x); p.on('pageerror', e => 誤.push(String(e)));
    await p.goto('http://localhost:' + s.address().port + '/chat-koe/'); await p.waitForTimeout(1800);
    await 広(`[['愛莉','星空ドレス'],['ミスト','騎士の服'],['奈央','メイド服']].forEach(function(a){姿を替える(子表.filter(function(c){return c.名===a[0]})[0],{絵:'',動く:null,ポーズ:道具.動く絵.組(a[0],a[1])})})`);
    await 広(置く); if (!await 広('!!立')) await p.evaluate(() => document.querySelector('[data-広3-替]').click()); await p.waitForTimeout(3000);
await p.evaluate(()=>{let 今=performance.now(),n=1e6;const 基=Date.now()-今,列=new Map();performance.now=()=>今;Date.now=()=>基+今;window.setTimeout=(f,ms)=>{列.set(++n,{t:今+(+ms||0),f});return n};window.clearTimeout=i=>列.delete(i);window.requestAnimationFrame=()=>0;
 window.__進=async ms=>{const 終=今+ms;for(let g=0;g<5000;g++){let b=null,k;for(const [i,q] of 列)if(q.t<=終&&(!b||q.t<b.t)){b=q;k=i}if(!b)break;列.delete(k);今=Math.max(今,b.t);try{typeof b.f==='function'&&b.f()}catch(e){console.log(e)}await null;}今=終}});
await 広("子表.forEach(function(c){その場で止める(c);c.時計=null;次の行い(c)})");
await 広(`window.__数=function(){var W1=1370,広さ={愛莉:{立つ:55,歩く:54,話す:55,座る:45},ミスト:{立つ:44,歩く:40,話す:50,座る:48},奈央:{立つ:58,歩く:59,話す:60},セツナ:{立つ:64,歩く:62,話す:65,座る:74},ヒナタ:{}};
 var 今所=function(b){var q=立.場.板の今(b);return{x:q.x*1370,y:q.y*1000}};var 箱=['shelf','island','sofa','sofa2','table'].map(function(id){var h=立.家[id];var b=h.板.位,s=立の品[id],k=大(id);return{id:id,x:b.x,y:b.y,w:s.幅*k/2,d:s.奥*k/2}});
 return 子表.filter(function(c){return !c.隠}).map(function(c){var q=今所(c.板),ポ=c.座?'座る':c.e.hasAttribute('data-歩')?'歩く':'立つ',R=広さ[c.名][ポ]||広さ[c.名].立つ||42*1,自=c.席&&c.席.名.replace(/[01]$/,'');
  if(c.席)c.__席=[c.席.名.replace(/[01]$/,''),Date.now()];if(ポ==='歩く'&&c.__席&&Date.now()-c.__席[1]<5000)自=c.__席[0];var 当=箱.filter(function(b){if(b.id===自)return false;var dx=Math.max(0,Math.abs(q.x-b.x)-b.w),dy=Math.max(0,Math.abs(q.y-b.y)-b.d);return Math.hypot(dx,dy)<R-3});
  var 深=当.map(function(b){var dx=Math.max(0,Math.abs(q.x-b.x)-b.w),dy=Math.max(0,Math.abs(q.y-b.y)-b.d);return Math.round(R-Math.hypot(dx,dy))});
  var 壁当=Math.min(q.x,W1-q.x,q.y,1000-q.y)<R-3;
  var 近=子表.some(function(d){if(d===c||d.隠)return false;var e=今所(d.板);return Math.hypot(e.x-q.x,e.y-q.y)<(R+42)*.7});
  return [c.名,ポ,当.map(function(b){return b.id}).join('+'),Math.max.apply(null,[0].concat(深)),壁当?1:0,近&&ポ!=='歩く'?1:0,Math.round(q.x),Math.round(q.y)]})},1`);
const 全 = await p.evaluate(async n => { const o = []; for (let i = 0; i < n; i++) { if (i % 40 === 0) __広('触った時=Date.now()'); await __進(250); o.push(__数()); } return o; }, 分 * 240), 計 = {}, 例 = {};
    全.slice(80).forEach(r => r.forEach(a => { const k = 計[a[1]] = 計[a[1]] || { 数: 0, 家具: 0, 壁: 0, 近: 0 }; k.数++; if (a[2]) { k.家具++; const m = a[0] + a[1] + a[2]; 例[m] = (例[m] || 0) + 1; } k.壁 += a[4]; k.近 += a[5]; }));
    const 割 = (k, n) => 計[k] ? 100 * 計[k][n] / 計[k].数 : 0, 字 = JSON.stringify([計, 例]); if (process.env.KUWASHIKU) console.log(名, 字);
    見る(名 + ' 立っている時、服が家具にかからない（1%まで）', 計.立つ && 割('立つ', '家具') < 1, 字); 見る(名 + ' 座っている時、ほかの家具にかからない（1%まで）', 計.座る && 割('座る', '家具') < 1, 字);
    見る(名 + ' 歩く時、家具にかからない（座りに行くソファのほか・12%まで）', 計.歩く && 割('歩く', '家具') < 12, 字); 見る(名 + ' 壁に入らない', ['立つ', '座る', '歩く'].every(k => 割(k, '壁') < 1.5), 字); 見る(名 + ' 子どうしが近すぎない（6%まで）', 割('立つ', '近') < 6 && 割('座る', '近') < 6, 字);
    見る(名 + ' みんな歩いて、座りもする', 計.歩く && 計.歩く.数 > 分 * 60 && 計.座る && 計.座る.数 > 分 * 40, 字); 見る(名 + ' まちがいなし', !誤.length, 誤); await c.close();
  }));
  await b.close(); s.close(); process.exit(落ち ? 1 : 0);
})();
