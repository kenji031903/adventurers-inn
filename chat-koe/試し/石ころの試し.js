// 石ころの試し（12-23 ケンジ「最小化した後に開き直したら、また閉じちゃう」「しまえなかったっていうのも出た」）: node chat-koe/試し/石ころの試し.js [鍵・速さ]
//  「鍵」を付けると 開け方の組（指紋・パターン。指紋は Chromium のにせの指紋の部品）
//  値はどれも作り話。本物のふくろには触らない（にせの宿を画面の中に作り、遅い返事・切れた返事・ぶつかりを起こす）。
//  R=<前の版の置き場> を付けると、前の版で同じことを起こせる（直す前に落ちるのを確かめた）
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const 根 = process.env.R || path.join(__dirname, '../..'), 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.webm': 'video/webm' };
let だめ = 0, 版 = ''; const 言 = (ok, 文, 他) => { if (!ok) だめ++; console.log((ok ? '✅ ' : '❌ ') + 文 + (ok || 他 === undefined ? '' : '  ' + JSON.stringify(他))); };
const 前仕込み = () => {
  const D = Date.now.bind(Date), I = window.setInterval.bind(window); window.__ず = 0; Date.now = () => D() + window.__ず;
  window.setInterval = (f, ms, ...a) => I(f, ms === 15000 ? 150 : ms, ...a);
  window.__隠 = false; Object.defineProperty(Document.prototype, 'hidden', { get: () => window.__隠, configurable: true });
  window.__隠す = b => { window.__隠 = b; document.dispatchEvent(new Event('visibilitychange')); };
  window.__黙る = p => { p.catch(() => { }); return p; }; // 見本の宿は少し待ってから渡すので、先に だめ になった分を あやまりに数えない
  const 待 = ms => new Promise(r => setTimeout(r, ms)), 写 = x => JSON.parse(JSON.stringify(x));
  window.__宿 = { ふ: null, 遅: 30, 書いた: 0, 次: [], // 次: 書く時の仕込み '切れる'（届いたのに返事が切れる）・'届かない'・'だめ:わけ'
    読む: async function () { await 待(this.遅); if (this.読めない) throw new Error('口につながらない'); return this.ふ ? { 有: true, ふくろ: 写(this.ふ) } : { 有: false }; },
    指: async function (d, 足) { await 待(this.遅); if (足) this.送 = 写(d); this.ふ.指 = this.ふ.指.filter(x => x.id !== d.id).concat(足 ? [{ id: d.id, 名: d.名, iv: d.iv, 暗: d.暗 }] : []); return { 数: this.ふ.指.length }; },
    作る: async function (d) { await 待(this.遅); this.ふ = { 反復: d.反復, 塩: d.塩, 確かめ: d.確かめ, 本: d.本, 版: 1, 指: [] }; return { 版: 1 }; },
    上限: 0, // 0 = なし。前の道は 2万字をこえる手紙を「大きすぎる」と断る
    書く: async function (d) { const 仕 = this.次.shift() || ''; await 待(this.遅); this.書いた++; if (this.上限 && JSON.stringify(d).length > this.上限) throw new Error('大きすぎる');
      if (仕 === '届かない') throw new Error('口につながらない'); if (/^だめ:/.test(仕)) throw new Error(仕.slice(3));
      if (d.前の版 !== this.ふ.版) return { ぶつかった: true, 版: this.ふ.版 };
      this.ふ.本 = d.本; this.ふ.版++; const 版 = this.ふ.版; if (仕 === '切れる') throw new Error('口につながらない'); return { 版 }; } };
};
const 橋 = "window.__呼=[];window.YadoKomado={getSettings:()=>'{}',getSetting:()=>'null',setSetting(){},komadoMode:()=>true,close(){__呼.push('close')},lanternAt(){},panelKind(){},menuRect(){},tabs(){}};";
// 指紋のある新しい小窓のまね: 端末の安全な所の代わりに、この頁の中だけの表（id → 値）。__指.様: 次の答え・__指.状: 端末の様子
const 指橋 = 橋 + "window.__ykLineKey='かぎ';window.__指={状:'ok',様:'ok',表:JSON.parse(sessionStorage.__t||'{}'),呼:[]};(function(){function 答(id,n,作){__指.呼.push(id);var s=__指.様;if(作&&s==='ok'){__指.表={};__指.表[id]=btoa(String.fromCharCode.apply(null,crypto.getRandomValues(new Uint8Array(32))));}if(s==='ok'&&!__指.表[id])s='gone';setTimeout(function(){window.__ykYubi&&__ykYubi(n,s,id,s==='ok'?__指.表[id]:'')},60);return true}Object.assign(YadoKomado,{yubiState:function(k){return k==='かぎ'?__指.状:''},yubiMake:function(k,id,n){return k==='かぎ'&&答(id,n,1)},yubiOpen:function(k,id,n){return k==='かぎ'&&答(id,n)},yubiForget:function(k,id){if(k!=='かぎ')return false;delete __指.表[id];return true}})})();";
const 合 = '試しの合言葉1234';
(async () => {
  const s = http.createServer((q, r) => { let f = path.join(根, decodeURIComponent(q.url.split('?')[0])); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', 型[path.extname(f)] || 'application/octet-stream');
    if (f.endsWith('版.json') && 版) return r.end(JSON.stringify({ 版 }));
    if (f.endsWith('見本の宿.js')) return r.end(fs.readFileSync(f, 'utf8').replace('ふくろを読む: function () {', '$& if (window.__宿) return __黙る(__宿.読む());').replace('ふくろを作る: function (d) {', '$& if (window.__宿) return __黙る(__宿.作る(d));').replace('ふくろを書く: function (d) {', '$& if (window.__宿) return __黙る(__宿.書く(d));').replace('指を預ける: function (d) {', '$& if (window.__宿) return __黙る(__宿.指(d, 1));').replace('指を外す: function (d) {', '$& if (window.__宿) return __黙る(__宿.指(d, 0));'));
    if (f.endsWith('裏の掲示板.js')) return r.end(fs.readFileSync(f, 'utf8').replace("}, function (道具) {", "}, function (道具) { window.__画 = 道具.画面;")); fs.createReadStream(f).pipe(r); }); await new Promise(r => s.listen(0, r));
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox'] });
  const 一 = async (幅名, w, h, 前) => {
    const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 900, isMobile: w < 900, serviceWorkers: 'block' }); await c.addInitScript(前仕込み); if (前) await c.addInitScript(前);
    const p = await c.newPage(), 誤 = []; p.setDefaultTimeout(8000); p.on('pageerror', e => 誤.push(String(e).slice(0, 200))); const 名 = 文 => 幅名 + ' ' + 文;
    const 箱 = '.土台-ページ[data-ページ="石ころ"]', 待 = ms => p.waitForTimeout(ms);
    const 字 = () => p.evaluate(箱 => { const e = document.querySelector(箱); return e && !e.hidden ? e.innerText : ''; }, 箱), ある = async (t, ms) => p.waitForFunction(([箱, t]) => { const e = document.querySelector(箱); return e && !e.hidden && e.innerText.includes(t); }, [箱, t], { timeout: ms || 4000 }).then(() => true, () => false);
    const 押す = t => p.evaluate(([箱, t]) => { const e = [...document.querySelectorAll(箱 + ' button')].filter(e => e.offsetParent && !e.disabled && (e.innerText.includes(t) || e.getAttribute('aria-label') === t)).sort((a, b) => !!b.closest('.wk-帯') - !!a.closest('.wk-帯')).pop(); if (!e) return false; e.click(); return true; }, [箱, t]);
    const 欄 = n => p.locator(箱 + ' .部-欄').filter({ hasText: n }).locator('input,textarea').first(), 開く = () => p.evaluate(() => __画.ページを見せる('石ころ')), 札 = () => p.evaluate(() => { const e = [...document.querySelectorAll('.wk-左の札')].find(e => e.title === '石ころ'); if (e) e.click(); return !!e; });
    const 知 = () => p.evaluate(() => document.body.innerText.match(/🪨[^\n]*/g) || []), 宿 = f => p.evaluate(f);
    const 鍵で開く = async () => { await ある('マスターパスワード'); await 欄('マスターパスワード').fill(合); await 押す('開く'); return ある('足す'); };
    await p.goto('http://localhost:' + s.address().port + '/chat-koe/?見本=1'); await p.waitForFunction(() => window.__画 && document.querySelector('.土台-灯'), null, { timeout: 30000 }); await 待(前 ? 4000 : 1500);
    await 開く(); await ある('本物の石ころにつなぐ'); await 押す('本物の石ころにつなぐ'); await 待(100); await 押す('もう一度押すとつなぐ'); await ある('石ころを作る');
    await 欄('マスターパスワード').fill(合); await 欄('もう一度').fill(合); await 押す('作る'); 言(await ある('足す'), 名('作って開く'));
    if (process.argv[2] === 'さがす') { // 12-27 検索の芯（塊/さがす芯.js）を借りる: かな・カナ・2つの言葉・言いかえ
      for (const n of ['つくりばなしカメラ店', '写真のプリント', 'お花の店']) { await 押す('足す'); await 欄('名前').fill(n); await 押す('しまう'); await ある('お気に入り'); await 押す('戻る'); await ある('足す'); }
      const 引く = async q => { const e = p.locator(箱 + ' input:visible').first(); await e.click(); await e.fill(q); await 待(400); const t = await 字(); return ['つくりばなしカメラ店', '写真のプリント', 'お花の店'].filter(n => t.includes(n)).join(); };
      for (const [q, 望] of [['カメラ', 'つくりばなしカメラ店'], ['かめら', 'つくりばなしカメラ店'], ['画像', '写真のプリント'], ['店 花', 'お花の店'], ['店', 'つくりばなしカメラ店,お花の店'], ['ふんすい', '']]) { const 出 = await 引く(q); 言(出 === 望, 名('さがす「' + q + '」'), 出); }
      言(!誤.length, 名('あやまりなし'), 誤); await c.close(); return;
    }
    if (process.argv[2] === '速さ') { // 12-23 ケンジ「石ころ開く速さもうちょっとだけ速くしたいかも」: 箱を先に取っておく・鍵の画面をすぐ出す
      const 覚 = () => 宿(() => sessionStorage.setItem('__試し', JSON.stringify(__宿.ふ))), 灯 = async () => { await p.waitForFunction(() => window.__画 && document.querySelector('.土台-灯'), null, { timeout: 30000 }); };
      await c.addInitScript(() => { try { const x = JSON.parse(sessionStorage.getItem('__試し')); if (x) { __宿.ふ = x; __宿.遅 = +sessionStorage.getItem('__遅') || 30; } } catch (e) { } const 元 = __宿.読む; __宿.読 = 0; __宿.読む = function () { __宿.読++; return 元.call(__宿); }; });
      const 起こし直す = async (遅, 前に) => { await p.evaluate(遅 => sessionStorage.setItem('__遅', 遅), 遅); await p.evaluate(箱 => document.querySelector(箱 + ' .wk-閉').click(), 箱); await 待(200); if (前に) await 宿(前に); await p.reload(); await 灯(); };
      const 出るまで = async () => p.evaluate(async 箱 => { const t = performance.now(); __画.ページを見せる('石ころ'); for (;;) { const i = document.querySelector(箱 + ' input[type=password]'); if (i && i.getClientRects().length) return Math.round(performance.now() - t); if (performance.now() - t > 9000) return 9999; await new Promise(requestAnimationFrame); } }, 箱);
      await 押す('足す'); await 欄('名前').fill('作り話の店'); await 押す('しまう'); await ある('お気に入り'); await 覚();
      await 起こし直す(6000); let t = await 出るまで(); 言(t < 700, 名('箱がまだ来ていなくても、押したらすぐ鍵の画面（' + t + 'ms）'), t); await 欄('マスターパスワード').fill(合); await 押す('開く'); 言(await ある('箱を取っている', 600), 名('待っているわけを言う'), await 字()); 言(await ある('作り話の店', 9000), 名('箱が着きしだい開く'), await 字());
      await 起こし直す(2500); await p.waitForFunction(() => __宿.読 > 0, null, { timeout: 12000 }); await 待(3000); t = await 出るまで(); const 前 = Date.now(); await 欄('マスターパスワード').fill(合); await 押す('開く'); 言(await ある('作り話の店', 2000) && t < 700, 名('先に取ってあれば、待たずに開く（画面 ' + t + 'ms・入れてから ' + (Date.now() - 前) + 'ms）'), await 字());
      言(await p.evaluate(() => { const x = JSON.parse(sessionStorage.getItem('__試し')); return !JSON.stringify(Object.assign({}, localStorage)).includes(x.本.暗.slice(0, 40)); }), 名('先に取った箱は 端末にしまわない'));
      // 打っている途中に箱が着いて 画面が変わっても（指紋が外れていた・登録し直し）、字とカーソルはそのまま
      await 起こし直す(6000, () => { const k = Object.keys(localStorage).find(n => /石ころ\/箱を見た$/.test(n)); localStorage.setItem(k.replace('箱を見た', '絵がら-本物'), JSON.stringify({ 型: 1, 塩: 'ちがう塩', 残り: 5 })); }); await 出るまで(); 言(await p.locator(箱 + ' .is-板').count() === 1, 名('箱を待つ間も パターンの板が出る')); await 欄('マスターパスワード').click(); await p.keyboard.type(合.slice(0, 5)); await ある('登録し直してね', 9000); 言(await 欄('マスターパスワード').inputValue() === 合.slice(0, 5) && await p.evaluate(() => document.activeElement.type === 'password'), 名('箱が着いて描き直しても、打っている字が残る'), await 欄('マスターパスワード').inputValue()); await p.keyboard.type(合.slice(5)); await p.keyboard.press('Enter'); 言(await ある('作り話の店'), 名('続けて打って開く'), await 字());
      // 電波が無い時: 字は残り、つながったら同じ「開く」で開く
      await 起こし直す(30); await 宿(() => { __宿.読めない = true; }); await 出るまで(); await ある('つながらなかった'); await 欄('マスターパスワード').fill(合); await 押す('開く'); 言(await ある('つながらなかった') && await 欄('マスターパスワード').inputValue() === 合, 名('電波が無い時は わけを言って、字は残す'), await 字()); await 宿(() => { __宿.読めない = false; }); await 待(100); await 押す('開く'); 言(await ある('作り話の店'), 名('つながったら 同じ「開く」で開く'), await 字());
      // 手元の箱が古い（ほかの端末でパスワードを替えた）: 新しい合言葉で そのまま開く
      const 新合 = 'あたらしい合言葉5678'; await p.evaluate(箱 => document.querySelector(箱 + ' .wk-閉').click(), 箱); await 待(200);
      await p.evaluate(async 合 => { const S = crypto.subtle, b = x => btoa(String.fromCharCode(...new Uint8Array(x))), 塩 = crypto.getRandomValues(new Uint8Array(16)), k = await S.deriveKey({ name: 'PBKDF2', salt: 塩, iterations: 600000, hash: 'SHA-256' }, await S.importKey('raw', new TextEncoder().encode(合), 'PBKDF2', false, ['deriveKey']), { name: 'AES-GCM', length: 256 }, false, ['encrypt']), 封 = async t => { const iv = crypto.getRandomValues(new Uint8Array(12)); return { iv: b(iv), 暗: b(await S.encrypt({ name: 'AES-GCM', iv }, k, new TextEncoder().encode(t))) }; }; __宿.ふ = { 反復: 600000, 塩: b(塩), 確かめ: await 封('いしころの確かめ'), 本: await 封(JSON.stringify({ 項目: [{ id: 'z', タイトル: '替えたあとの店' }] })), 版: 9, 指: [] }; __宿.遅 = 1500; }, 新合);
      await 開く(); await 欄('マスターパスワード').fill(新合); await 押す('開く'); 言(await ある('替えたあとの店', 6000), 名('手元の箱が古くても、新しい合言葉でそのまま開く'), await 字()); await p.evaluate(箱 => document.querySelector(箱 + ' .wk-閉').click(), 箱); await 待(200); await 開く(); await 欄('マスターパスワード').fill('ちがう合言葉99'); await 押す('開く'); 言(await ある('ちがうみたい', 6000), 名('ちがう合言葉では開かない'), await 字());
      言(!誤.length, 名('あやまりなし'), 誤); await c.close(); return;
    }
    if (process.argv[2] === '鍵') {
      const 錠 = async () => { if (!/🔒/.test(await 字())) { await 押す('戻る'); await ある('🔒'); } await p.evaluate(箱 => { const e = [...document.querySelectorAll(箱 + ' .部-ボ')].find(e => e.innerText.includes('🔒')); if (e) e.click(); }, 箱); };
      const なぞる = async 並 => { const 板 = p.locator(箱 + ' .is-板'); await 板.scrollIntoViewIfNeeded(); const q = await 板.boundingBox(), 点 = n => [q.x + q.width * (n % 3 * 2 + 1) / 6, q.y + q.height * (Math.floor(n / 3) * 2 + 1) / 6]; await p.mouse.move(...点(並[0])); await p.mouse.down(); for (const n of 並.slice(1)) await p.mouse.move(...点(n), { steps: 2 }); await p.mouse.up(); };
      const 覚 = k => p.evaluate(k => { const x = Object.keys(localStorage).find(n => n.includes(k)); return x ? localStorage.getItem(x) : null; }, k), 撮 = async n => { if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT + '/' + 幅名 + '_' + n + '.png' }); };
      await 押す('足す'); await 欄('名前').fill('作り話の店'); await 押す('しまう'); await ある('お気に入り'); await 押す('戻る'); await ある('足す');
      // 登録への案内: 一覧にも鍵の画面にも出る。鍵の画面から押すと、1回開けただけで登録の画面まで行く。見本へ戻る入口は無い
      言(/指紋・パターンで開けるようにする/.test(await 字()), 名('一覧に 登録への案内が出る')); await 撮('一覧'); await 錠(); await ある('マスターパスワード'); 言(/指紋・パターンで開けるようにする/.test(await 字()), 名('鍵の画面に 登録への案内が出る')); 言(!/見本/.test((await 字()).replace(/^.*本物の石ころ（宿のふくろ）.*$/m, '')), 名('本物につないだら 見本へ戻る入口が無い'), await 字()); await 撮('鍵の画面');
      await 押す('指紋・パターンで開けるようにする'); await ある('先にマスターパスワードで1回'); await 欄('マスターパスワード').fill(合); await 押す('開く'); 言(await ある('入れてあるよ') && await 欄('マスターパスワード').inputValue() === 合, 名('案内から来たら、開けてすぐ登録の画面（打ち直しなし）'), await 字()); await 押す('戻る'); await ある('足す');
      if (幅名 === '指紋の小窓') { // 小窓アプリの指紋（道具.小窓.指紋）
        await 押す('開け方'); 言(await ある('指紋を登録'), 名('新しい小窓では 登録のボタンが出る'), await 字()); await 欄('マスターパスワード').fill(合); await 宿(() => { __指.様 = 'stop'; }); await 押す('指紋を登録'); 言(await ある('やめたか、時間がたったみたい') && await 宿(() => !__宿.ふ.指.length), 名('登録をやめたら 何も預けない'), await 字());
        await 宿(() => { __指.様 = 'ok'; }); await 欄('マスターパスワード').fill(合); await 押す('指紋を登録'); 言(await ある('この端末は登録してあるよ'), 名('指紋を登録'), await 字()); 言(await 宿(() => { const x = __宿.ふ.指[0], v = Object.values(__指.表)[0]; return /^kb_[\w-]{24}$/.test(x.id) && x.名 === 'スマホの小窓' && !JSON.stringify([__宿.ふ, Object.assign({}, localStorage)]).includes(v); }), 名('宿へ行くのは包んだ鍵だけ。指紋の値は 宿にも端末のしまう所にも無い'));
        await 押す('戻る'); await ある('足す'); await 錠(); await ある('指紋で開く'); await 押す('指紋で開く'); 言(await ある('作り話の店'), 名('指紋で開く'), await 字()); await 錠(); await 宿(() => { __指.様 = 'lock'; }); await ある('指紋で開く'); await 押す('指紋で開く'); 言(await ある('端末が指紋を止めているよ'), 名('何度もちがった時の言い方'), await 字());
        await 宿(() => { __指.様 = 'ok'; __指.表 = {}; }); await 押す('指紋で開く'); 言(await ある('登録し直してね'), 名('端末の指の登録が変わったら、登録し直しと言う'), await 字()); await 鍵で開く(); 言(/指紋・パターンで開けるようにする/.test(await 字()), 名('そのあと マスターパスワードで開くと、登録への案内がまた出る'), await 字());
        await 押す('開け方'); 言(await ある('指紋を登録'), 名('もう一度登録できる')); await 欄('マスターパスワード').fill(合); await 押す('指紋を登録'); await ある('この端末は登録してあるよ'); const 数 = await 宿(() => __宿.ふ.指.length); 言(数 === 2, 名('登録し直し'), 数); await p.locator(箱 + ' .部-行').filter({ hasText: 'この端末' }).click(); await p.locator(箱 + ' .部-行').filter({ hasText: 'この端末' }).click(); 言(await ある('指紋を外したよ', 5000) || await 宿(() => __宿.ふ.指.length === 1 && !Object.keys(__指.表).length), 名('外すと 端末の鍵も消える'), await 字());
        await 宿(() => { __指.状 = 'none'; }); await 押す('戻る'); await ある('足す'); await 押す('開け方'); 言(await ある('スマホに指紋の登録がないよ'), 名('端末に指の登録が無い時の言い方'), await 字()); 言(!誤.length, 名('あやまりなし'), 誤); await c.close(); return;
      }
      // 指紋の無い所（小窓・古い端末）: パターンだけ
      await 押す('開け方'); 言(await ある('下のパターンを使ってね'), 名('指紋の無い所では パターンをすすめる'), await 字()); await 撮('開け方');
      await 押す('パターンを決める'); 言(await ある('先に、上の欄へ'), 名('合言葉なしでは登録できない')); await 欄('マスターパスワード').fill('ちがう合言葉99'); await 押す('パターンを決める'); await なぞる([0, 1, 2, 5]); 言(await ある('短いよ'), 名('4つは短いと言う'));
      const 形 = [0, 1, 2, 5, 8, 7]; await なぞる(形); await ある('もう一度、同じ形'); await なぞる(形); 言(await ある('マスターパスワードがちがう') && !(await 覚('絵がら')), 名('合言葉がちがうと登録しない'), await 字());
      await 欄('マスターパスワード').fill(合); await なぞる(形); await ある('もう一度、同じ形'); await なぞる([0, 3, 6, 7, 8]); 言(await ある('1回目とちがう'), 名('2回の形がちがうと やり直し')); await なぞる(形); await ある('もう一度、同じ形'); await なぞる(形); 言(await ある('パターンを消す'), 名('パターンを登録'), await 字());
      const 紙 = await 覚('絵がら'); 言(紙 && !/0-1-2-5-8-7/.test(紙) && !(await 宿(() => JSON.stringify(__宿.ふ))).includes(JSON.parse(紙).暗 || 'x') && !(await 宿(() => __宿.送)), 名('形そのものは残らず、宿のサーバーへも送らない'), 紙);
      言(await p.evaluate(() => new Promise(ok => { const q = indexedDB.open('ishikoro-kagi', 1); q.onsuccess = () => { const r = q.result.transaction('鍵').objectStore('鍵').getAll(); r.onsuccess = () => { q.result.close(); ok(r.result.length === 1 && r.result[0].extractable === false); }; }; })), 名('端末の鍵は 取り出せない形'));
      await 錠(); await ある('なぞって開く'); await 待(200); await 撮('鍵の部屋'); 言(/マスターパスワード/.test(await 字()), 名('マスターパスワードの欄はいつもある')); await なぞる(形); 言(await ある('作り話の店'), 名('パターンで開く'), await 字());
      // ちがう形: 減る → 正しければ戻る → 5回で消える
      await 錠(); await ある('なぞって開く'); await なぞる([0, 3, 6, 7, 8]); 言(await ある('あと4回'), 名('ちがうと残りを言う'), await 字()); await 待(550); await なぞる(形); await ある('作り話の店'); await 錠(); await ある('なぞって開く');
      for (let i = 0; i < 5; i++) { await 待(600); await なぞる([0, 3, 6, 7, 8]); await ある(i < 4 ? 'あと' + (4 - i) + '回' : 'パターンを消したよ'); }
      言(await ある('パターンを消したよ') && !(await p.locator(箱 + ' .is-板').count()) && !JSON.parse(await 覚('絵がら') || 'null'), 名('5回ちがうと消えて、マスターパスワードに戻る'), await 字()); 言(await 鍵で開く(), 名('マスターパスワードで開ける'));
      // 指紋
      if (!前) {
        const cdp = await c.newCDPSession(p); await cdp.send('WebAuthn.enable'); const { authenticatorId } = await cdp.send('WebAuthn.addVirtualAuthenticator', { options: { protocol: 'ctap2', ctap2Version: 'ctap2_1', transport: 'internal', hasResidentKey: true, hasUserVerification: true, isUserVerified: true, hasPrf: true, automaticPresenceSimulation: true } });
        await 押す('開け方'); 言(await ある('指紋を登録'), 名('指紋のある所では 登録のボタンが出る'), await 字()); await 欄('マスターパスワード').fill(合); await 押す('指紋を登録'); 言(await ある('この端末は登録してあるよ', 9000), 名('指紋を登録'), await 字());
        言(await 宿(() => __宿.ふ.指.length === 1 && Object.keys(__宿.送).sort().join() === ['id', 'iv', '名', '暗'].sort().join()), 名('サーバーへ行くのは 包んだ鍵だけ'), await 宿(() => Object.keys(__宿.送 || {})));
        await 押す('戻る'); await ある('足す'); await 錠(); await ある('指紋で開く'); await 撮('鍵の部屋_指紋'); await 押す('指紋で開く'); 言(await ある('作り話の店', 9000), 名('指紋で開く'), await 字());
        await 錠(); await cdp.send('WebAuthn.setUserVerified', { authenticatorId, isUserVerified: false }); await ある('指紋で開く'); await 押す('指紋で開く'); 言(await ある('指紋では開けなかったよ', 9000), 名('指紋がちがうと開かない'), await 字()); await cdp.send('WebAuthn.setUserVerified', { authenticatorId, isUserVerified: true }); await 鍵で開く();
        // しまう → 指紋の包みは残る。パスワードを替えた（塩が変わり 指が空）→ 両方登録し直し
        await 押す('足す'); await 欄('名前').fill('あとの店'); await 押す('しまう'); await ある('お気に入り'); 言(await 宿(() => __宿.ふ.指.length) === 1, 名('しまっても 指紋の登録は残る')); await 押す('戻る'); await ある('足す');
        await 押す('開け方'); await 欄('マスターパスワード').fill(合); await 押す('パターンを決める'); await なぞる(形); await ある('もう一度、同じ形'); await なぞる(形); await ある('パターンを消す'); await 押す('戻る'); await ある('足す'); await 押す('最小化'); await 宿(() => { __宿.ふ.塩 = btoa('0123456789abcdef'); __宿.ふ.版++; __宿.ふ.指 = []; }); await 札();
        言(await ある('登録し直し') && !(await p.locator(箱 + ' .is-板').count()) && !/指紋で開く/.test(await 字()), 名('パスワードが変わったら、指紋もパターンも登録し直し'), await 字());
      }
      言(await p.evaluate(合 => { const t = JSON.stringify(Object.assign({}, localStorage)) + JSON.stringify(Object.assign({}, sessionStorage)) + JSON.stringify(__宿.ふ); return !t.includes(合) && !/の店/.test(t); }, 合), 名('端末にも宿にも 合言葉も中身も残っていない')); 言(!誤.length, 名('あやまりなし'), 誤); await c.close(); return;
    }
    // 1) 小さくしても閉じない・書きかけも残る
    await 押す('足す'); await 欄('名前').fill('作り話の店'); await 欄('ID').fill('tsukuri'); await 欄('メモ').fill('書きかけ');
    await 押す('最小化'); await 待(500); if (!前) await 宿(() => __隠す(true)); await 待(300); await 宿(() => { __ず += 20 * 60e3; }); await 待(400); await 宿(() => __隠す(false)); await 待(200); 言(await 札(), 名('左の札がある')); await 待(500);
    言(await 欄('メモ').inputValue({ timeout: 800 }).catch(() => '（無い）') === '書きかけ', 名('小さくする → ほかのアプリ → 20分 → 開き直すと、書きかけの欄がそのまま'), await 字());
    if (/マスターパスワード/.test(await 字())) { await 鍵で開く(); await 押す('足す'); await 欄('名前').fill('作り話の店'); }
    // 2) 遅い宿で しまう → 途中で小さくしてほかのアプリへ → 返事が切れる（本当は届いている）
    await 宿(() => { __宿.遅 = 700; __宿.次 = ['切れる']; }); const 前版 = await 宿(() => __宿.ふ.版); await 押す('しまう'); await 待(200); await 押す('最小化'); await 宿(() => __隠す(true)); await 待(6500); await 宿(() => __隠す(false)); let 出 = await 知(); await 札(); await 待(400);
    言(!出.some(t => /しまえなかった/.test(t)) && await ある('作り話の店'), 名('しまう途中で小さくして 返事が切れても、しまえて見える'), { 出, 字: await 字() }); 言(await 宿(() => __宿.ふ.版) === 前版 + 1, 名('二重に書いていない'), await 宿(() => __宿.ふ.版));
    if (/マスターパスワード/.test(await 字())) await 鍵で開く();
    // 3) 何度も押しても ぶつからない
    if (!/足す/.test(await 字())) { await 押す('戻る'); await ある('足す'); } await 押す('足す'); await 欄('名前').fill('連打の店'); for (const t of [0, 250, 250, 250]) { await 待(t); await 押す('しまう'); } await 待(7000); 出 = await 知(); 言(!出.some(t => /しまえなかった/.test(t)) && await ある('連打の店'), 名('続けて押しても ぶつからない'), { 出, 字: await 字() });
    // 4) 本当に届かない → 欄が残る。✕ で閉じても30分は残る。つながったら しまえる
    await 押す('戻る'); await ある('足す'); await 押す('足す'); await 欄('名前').fill('圏外の店'); await 欄('メモ').fill('消えないで'); await 宿(() => { __宿.遅 = 50; __宿.読めない = true; __宿.次 = Array(9).fill('届かない'); }); await 押す('しまう'); await 待(300); await 押す('閉じる'); await 待(5000);
    出 = await 知(); 言(出.some(t => /しまえなかった/.test(t)), 名('届かない時は しまえなかった と言う'), 出); await 開く(); await 待(500); 言(await 欄('メモ').inputValue({ timeout: 800 }).catch(() => '（無い）') === '消えないで' && await ある('書いた分はここに残してある'), 名('しまえなかった時は、✕ で閉じて開き直しても 書いた欄が残っている'), await 字());
    await 宿(() => { __宿.読めない = false; __宿.次 = []; }); await 押す('しまう'); 言(await ある('👁') || await ある('お気に入り'), 名('つながったら、そのまま しまえる'), await 字());
    // 5) 開いたまま小さくしている間に ほかの端末が直した → 開き直すと新しい方。前の直しを消さない
    await 押す('戻る'); await ある('足す'); const 他 = await c.newPage(); await 他.close(); // （同じ箱の別の窓は使わず、にせの宿で ほかの端末の書きこみを作る）
    await 押す('足す'); await 欄('名前').fill('先の端末'); await 押す('しまう'); await ある('お気に入り'); const 新 = await 宿(() => JSON.stringify(__宿.ふ)); await 押す('消す'); await 押す('もう一度押すと消すよ'); await ある('足す'); await 待(300); 言(!/先の端末/.test(await 字()), 名('消せる'));
    await 押す('最小化'); await p.evaluate(新 => { const v = __宿.ふ.版; __宿.ふ = JSON.parse(新); __宿.ふ.版 = v + 1; }, 新); await 札(); 言(await ある('先の端末'), 名('ほかの端末の直しが、開き直すと出る'), await 字());
    await 押す('足す'); await 欄('名前').fill('あとの端末'); await 押す('しまう'); await ある('お気に入り'); await 押す('戻る'); await 待(200); 言(/先の端末/.test(await 字()) && /あとの端末/.test(await 字()), 名('そのあと しまっても、ほかの端末の分が消えない'), await 字());
    // 5の2) 前の道の2万字をこえる → 断られても書いた字も前の分も残る → 口が新しくなったら同じ「しまう」で入る。大きい分の返事が切れても 失わない・二重にしない
    { const 長 = '作り話の長いメモ、上限の試し。'.repeat(700) + 'おわり', メモ = () => 欄('メモ').inputValue({ timeout: 900 }).catch(() => '（無い）'), 版は = () => 宿(() => __宿.ふ.版); await 宿(() => { __宿.上限 = 20000; });
      await 押す('足す'); await 欄('名前').fill('長い店'); await 欄('メモ').fill(長); const v = await 版は(); await 押す('しまう'); 言(await ある('大きさを超えた') && await メモ() === 長, 名('大きすぎると断られても、書いた字は全部残る'), (await 字()).slice(-300)); 言(await 版は() === v, 名('断られた時は 前の分に触らない'));
      await 押す('最小化'); await 待(300); await 札(); 言(await メモ() === 長, 名('小さくして開き直しても 残っている')); await p.evaluate(箱 => document.querySelector(箱 + ' .wk-閉').click(), 箱); await 待(200); await 開く();
      { 言(await ある('マスターパスワード'), 名('しまえなかった分があっても ✕ で鍵は閉じる')); 言(await p.evaluate(() => !/作り話の長いメモ/.test(JSON.stringify(Object.assign({}, localStorage)) + JSON.stringify(Object.assign({}, sessionStorage)) + JSON.stringify(__宿.ふ) + document.body.innerHTML)), 名('閉じている間、書きかけは 端末にも宿にも画面にも無い')); await 鍵で開く(); }
      言(await ある('まだしまえてい') && await メモ() === 長 && await 欄('名前').inputValue() === '長い店', 名('✕ で閉じて開き直しても、書いた字がそのまま戻る'), (await 字()).slice(0, 200));
      await 欄('ID').fill('あとで足した'); await 宿(() => __隠す(true)); await 待(200); await 宿(() => __隠す(false)); await ある('マスターパスワード'); await 鍵で開く(); 言(await ある('まだしまえてい') && await メモ() === 長 && await 欄('ID').inputValue() === 'あとで足した', 名('ほかのアプリへ行って鍵が閉じても、直した分まで戻る'), (await 字()).slice(0, 200));
      await 宿(() => { __宿.上限 = 0; __宿.次 = ['切れる']; }); await 押す('しまう'); 言(await ある('お気に入り', 9000) && await 版は() === v + 1, 名('口が大きい分も通す形になったら、そのまましまえる（返事が切れても1回だけ）'), await 版は()); 言(await 宿(() => __宿.ふ.本.暗.length) > 20000, 名('しまった物は本当に2万字より大きい'));
      await 押す('戻る'); await ある('足す'); await p.evaluate(箱 => [...document.querySelectorAll(箱 + ' .部-ボ')].find(e => e.innerText.includes('🔒')).click(), 箱); await ある('マスターパスワード'); await 鍵で開く(); await ある('長い店'); 言(/先の端末/.test(await 字()) && /あとの端末/.test(await 字()), 名('大きくなったあとも 前の分がそのまま開く'), (await 字()).slice(0, 300));
      await 押す('長い店'); await ある('お気に入り'); await 押す('直す'); await 待(300); 言(await メモ() === 長, 名('長い字も 1字も欠けずに読める')); await 押す('やめる'); await 押す('戻る'); await ある('足す'); }
    // 6) 閉じる決まり
    await 押す('最小化'); await 宿(() => { __ず += 31 * 60e3; }); await 札(); 言(await ある('マスターパスワード'), 名('小さくして30分たつと 閉じている（時刻で比べる）')); await 鍵で開く(); 言(await ある('足す'), 名('鍵で開ける'));
    // 戻る・進む（土台の 歩み。窓.隠す = わけ '戻った'）: 見えなくなっても鍵はそのまま。そのまま画面が隠れたら閉じる
    if (!前) { const 鼠 = b => p.evaluate(b => document.body.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, cancelable: true, button: b })), b), 見 = () => p.evaluate(箱 => { const e = document.querySelector(箱); return [!e.hidden, e.innerText.includes('🔒')]; }, 箱); await 待(900); const い = await 見(); await 鼠(3); await 待(900); const ろ = await 見(); await 鼠(4); await 待(1200); const は = await 見(); 言(い.join() === 'true,true' && !ろ[0] && は.join() === 'true,true', 名('戻って 進むと、鍵は開いたまま'), [い, ろ, は]);
      await 鼠(3); await 待(700); await 宿(() => __隠す(true)); await 待(300); await 宿(() => __隠す(false)); await 鼠(4); 言(await ある('マスターパスワード'), 名('戻ったまま ほかのアプリへ行くと、鍵は閉じる')); await 鍵で開く(); await ある('足す'); }
    await p.evaluate(箱 => [...document.querySelectorAll(箱 + ' .部-ボ')].find(e => e.innerText.includes('🔒')).click(), 箱); 言(await ある('マスターパスワード'), 名('🔒 で閉じる')); await 鍵で開く(); await p.evaluate(箱 => document.querySelector(箱 + ' .wk-閉').click(), 箱); await 待(200); await 開く(); 言(await ある('マスターパスワード'), 名('✕ で閉じる'));
    await 鍵で開く(); await 宿(() => __隠す(true)); await 待(200); await 宿(() => __隠す(false)); 言(await ある('マスターパスワード'), 名('開いて見ている時に画面が隠れたら 閉じる（前のまま）')); await 鍵で開く(); await ある('足す'); await 宿(() => { __ず += 6 * 60e3; }); 言(await ある('マスターパスワード'), 名('開いたまま5分さわらないと 閉じる（前のまま）'));
    // 7) 開いている間は 新しい版への読み直しを待つ
    await 鍵で開く(); await ある('足す'); await 押す('最小化'); await p.evaluate(() => { window.__同じ頁 = 1; }); 版 = '9999-0000'; await 宿(() => __隠す(false)); await 待(900); 言(await p.evaluate(() => !!window.__同じ頁), 名('開いている間は 新しい版が出ても読み直さない')); 版 = '';
    // 8) 残り物: 開いた中身・合言葉が 端末のしまう所に無い
    言(await p.evaluate(合 => { const t = JSON.stringify(Object.assign({}, localStorage)) + JSON.stringify(Object.assign({}, sessionStorage)); return !t.includes(合) && !/の店|の端末/.test(t); }, 合), 名('端末に 合言葉も中身も残っていない'));
    言(!誤.length, 名('あやまりなし'), 誤); if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT + '/' + 幅名 + '.png' }); await c.close();
  };
  for (const x of [['スマホ', 412, 915], ['小窓', 412, 915, 橋], ...(process.argv[2] === '鍵' ? [['指紋の小窓', 412, 915, 指橋]] : []), ['パソコン', 1440, 860]].filter(x => !process.env.HABA || process.env.HABA === x[0])) await 一(...x).catch(e => 言(false, x[0] + ' 止まった ' + String(e).slice(0, 300)));
  console.log(だめ ? '❌ ' + だめ + 'つ だめ' : '✅ 全部通った'); await b.close(); s.close(); process.exit(だめ ? 1 : 0);
})();
