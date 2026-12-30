// マスコットメニューを スマホ（小窓）とパソコンで同じにする試し（12-22 夜）。使い方:  NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/メニューの試し.js [写す先|-] [初|直|外|絵|組|音]（組を書くとその組だけ。5つは別々に同時に回せる）
// ・にせの門（共の棚だけ。時が古い書きこみは受けない = 本物の tomo_oku と同じ）と、にせの小窓の橋。本物の宿・鍵・AI には触らない
// ・MOTO=<別の宿の根> で、前の版でも同じ試しを回せる（前は ❌ になる所が、直した所）
// ・前の版にだけあった品（進捗 など）が足されるのは まちがいではない（けんじのボタンが1つずつ全部あるかを見る）
// ・組「組」（🗂 グループ）は FURUI=<グループの無い前の版の宿の根> を渡すと、前の版の端末との混ざりも見る
require('./家なし.js'); // 音の元栓: 家をまだ覚えていない宿（前のまま鳴る）で見る
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const 根 = process.env.MOTO || path.resolve(__dirname, '..', '..'), 先 = process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : '', 組 = process.argv[3] || '';
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.webmanifest': 'application/json' };
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補 === undefined ? '' : 補).slice(0, 900))); };
const 待 = ms => new Promise(f => setTimeout(f, ms));
const アプリ = p => 'intent://#Intent;package=' + p + ';S.browser_fallback_url=' + encodeURIComponent('https://play.google.com/store/apps/details?id=' + p) + ';end';
const スマホの前 = {
  揃え: { 'メニュー/タブ': { 時: 1000, 値: [{ 種: 'よく使う', 名前: 'けんじ用', 絵: '🍺', 印: ['仕事道具/仕事道具', '自分/bapp', 'いっしょに書く/いっしょに書く', '自分/blink', '土台/ホーム'] }, { 種: 'アプリ', 名前: 'アプリ', 絵: '📱', 印: null }, { 種: '設定', 名前: '設定', 絵: '⚙', 印: null }] } },
  自分のボタン: [{ id: 'bapp', 名前: 'LINE', リンク: アプリ('jp.naver.line.android'), 種: 'アプリ' }, { id: 'blink', 名前: 'ブログ', リンク: 'https://example.com/', 種: 'リンク', 絵: '📚' }]
};
const パソコンの前 = { 揃え: { 'メニュー/タブ': { 時: 1000, 値: [{ 種: 'よく使う', 名前: 'PC用', 絵: '💻', 印: ['土台/ホーム', '自分/bpc'] }] } }, 自分のボタン: [{ id: 'bpc', 名前: 'PCだけ', リンク: 'https://example.com/pc', 種: 'リンク' }] };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox'] });
  const 門を作る = () => ({ 共: {}, 止: '', 書: 0, 書いた鍵: [], 読: 0 });
  async function 端末(門, 小窓, 前, o) {
    o = o || {}; const 宿の根 = o.根 || 根;
    const ctx = await b.newContext({ viewport: o.大きさ || (小窓 ? { width: 390, height: 800 } : { width: 1280, height: 800 }), hasTouch: !!小窓, serviceWorkers: 'block' });
    if (小窓) await ctx.addInitScript(() => {
      const アプリ表 = { 'jp.naver.line.android': ['LINE', '#0c0'], 'jp.co.crowdworks.androidapp': ['クラウドワークス', '#07f'], 'com.betsu.app': ['べつのアプリ', '#f0f'] };
      const 絵 = 色 => { const c = document.createElement('canvas'); c.width = c.height = 96; const x = c.getContext('2d'); x.fillStyle = 色; x.beginPath(); x.arc(48, 48, 46, 0, 7); x.fill(); return c.toDataURL('image/png'); };
      window.YadoKomado = { getSettings: () => '{}', getSetting: () => null, setSetting: () => true, appIcon: p => { const m = window.__入り || 0, a = アプリ表[p]; return a && !(m && m.絵なし) ? 絵(a[1]) : ''; }, appLabel: p => (アプリ表[p] || [''])[0], listApps: () => JSON.stringify(Object.keys(アプリ表).map(p => ({ label: アプリ表[p][0], pkg: p }))), openOutside: u => { (window.__開いた = window.__開いた || []).push(u); return true; } }; });
    if (前) await ctx.addInitScript(前 => { if (localStorage.getItem('仕込んだ')) return; localStorage.setItem('仕込んだ', '1'); const h = 'チャットと声/'; localStorage.setItem(h + '揃え', JSON.stringify(前.揃え)); localStorage.setItem(h + 'メニュー/自分のボタン', JSON.stringify(前.自分のボタン)); localStorage.setItem(h + 'メニュー/見た品', JSON.stringify(前.見た品 || [])); }, 前);
    await ctx.route(/.*/, async r => {
      const q = r.request(), u = new URL(q.url()); if (u.hostname !== 'yado.test') return r.abort();
      const 道 = decodeURIComponent(u.pathname);
      if (道.startsWith('/_')) {
        if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
        if (道 === '/_kotae') {
          const d = JSON.parse(q.postData() || '{}');
          if (d.共) {
            if (門.止) return r.fulfill({ status: 502, json: { わけ: '倉: 上限' } });
            for (const [k, v] of Object.entries(d.共.書く || {})) { if (JSON.stringify(v.値).length > 50000) continue; const x = 門.共[k]; if (x && (x.時 > v.時 || JSON.stringify(x.値) === JSON.stringify(v.値))) continue; 門.共[k] = v; 門.書++; 門.書いた鍵.push(k); }
            門.読++; const 値 = {}; (d.共.読む || []).forEach(k => { if (門.共[k]) 値[k] = 門.共[k]; }); return r.fulfill({ json: { 値 } });
          }
          return r.fulfill({ json: d.話 ? { 行々: [], 今: Date.now() } : { 値: {}, 答え: [], 帳: [] } });
        }
        return r.fulfill({ status: 道 === '/_saki' ? 502 : 404, json: { わけ: '試し' } }); // _saki の 404 は「倉がない」の合図なので使わない
      }
      let f = path.join(宿の根, 道); if (/[\\/]$/.test(f)) f += 'index.html';
      if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' });
      return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
    });
    const 開く = async () => { const p = await ctx.newPage(); p.誤 = []; p.setDefaultTimeout(8000); p.on('pageerror', e => p.誤.push(String(e).slice(0, 200))); await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(3500); return p; };
    return { ctx, 開く };
  }
  const メ = '.土台-メニュー';
  const 出す = async p => { await p.evaluate(m => { if (document.querySelector(m).hidden) document.querySelector('.土台-三').click(); }, メ); await 待(700); };
  const 閉じ = async p => { await p.evaluate(m => { const b = [...document.querySelectorAll(m + ' .mn-下 button')].find(e => /✕/.test(e.textContent)); if (b) b.click(); }, メ); await 待(1200); };
  const 様 = async p => p.evaluate(m => { const e = document.querySelector(m); return { 札: [...e.querySelectorAll('.mn-頭 [data-タブ]')].map(x => x.textContent.trim()), 品: [...e.querySelectorAll('.mn-盤 [data-品]')].map(x => x.getAttribute('data-品')), 字: (e.querySelector('.mn-盤') || {}).textContent, 画像: [...e.querySelectorAll('.mn-盤 [data-品="自分/bapp"] img')].length }; }, メ);
  const 押す = async (p, 字, 中) => { const ok = await p.evaluate(([m, 字, 中]) => { const x = [...document.querySelectorAll(m + ' ' + (中 || '') + ' button')].find(e => e.textContent.trim().indexOf(字) >= 0); if (!x) return false; x.click(); return true; }, [メ, 字, 中 || '']); await 待(200); return ok; };
  const 名を変える = async (p, 名) => { await 押す(p, '✏'); await p.fill(メ + ' .mn-名欄', 名, { timeout: 5000 }); await p.dispatchEvent(メ + ' .mn-名欄', 'change'); await 待(200); };
  const 名を変え2 = async (p, 名) => { await p.fill(メ + ' .mn-名欄', 名, { timeout: 5000 }); await p.dispatchEvent(メ + ' .mn-名欄', 'change'); await 待(200); };
  const 並びで = async (p, 鍵, 字) => { await p.evaluate(([m, k, 字]) => { const r = [...document.querySelectorAll(m + ' .mn-並び品')].find(e => e.getAttribute('data-品') === k); [...r.querySelectorAll('button')].find(e => e.textContent.trim() === 字).click(); }, [メ, 鍵, 字]); await 待(150); };
  const 写す = async (p, 名) => { if (先) await p.screenshot({ path: path.join(先, 名 + '.png') }); };
  const ひと = 門 => (門.共['揃え:メニュー/ひとつ'] || {}).値;

  // 今ある品を「見た品」に入れておくために、いまの宿の品の鍵を読む
  let 全品; { const g = 門を作る(), t = await 端末(g, false); const p = await t.開く(); await 出す(p); 全品 = await p.evaluate(() => JSON.parse(localStorage.getItem('チャットと声/メニュー/見た品') || 'null')); if (!全品) { await 押す(p, '✏'); await 押す(p, '🏠', '.mn-盤'); 全品 = await p.evaluate(() => { const a = JSON.parse(localStorage.getItem('チャットと声/メニュー/手元') || 'null'); return a && a.見た; }); } 見る('品の表を読めた', 全品 && 全品.length > 20, 全品); 見る('読みこみでまちがいなし', !p.誤.length, p.誤); await t.ctx.close(); }
  スマホの前.見た品 = 全品; パソコンの前.見た品 = 全品;

  // 組 直・外 の始まり: スマホの前の形が門に置かれたところから
  const 仕度 = async () => { const g = 門を作る(), t = await 端末(g, true, スマホの前), p = await t.開く(); await 待(2000); return { 門: g, ス: t, s: p }; };
  if (!組 || 組 === '初') {
  const 門 = 門を作る();
  console.log('--- 1. 初めの合わせ（パソコンが先に開く）');
  const 机 = await 端末(門, false, パソコンの前), ス = await 端末(門, true, スマホの前);
  let c = await 机.開く(); await 出す(c); let v = await 様(c);
  見る('パソコンが先: 今までの自分のメニューのまま', /PC用/.test(v.札[0]) && v.品.join() === '土台/ホーム,自分/bpc', v);
  見る('パソコンが先: みんなのメニューとしては出さない', !ひと(門), Object.keys(門.共));
  見る('パソコンの前の形は門に控えた', !!門.共['揃え:メニュー/控え-パソコン']);
  await 名を変える(c, 'PC直し'); await 閉じ(c); await 待(1500); 見る('スマホの前にパソコンで編集しても、門のメニューにはならない', !ひと(門));
  let s = await ス.開く(); await 出す(s); v = await 様(s); await 写す(s, 'スマホ');
  見る('スマホ: 今までのメニューのまま', /けんじ用/.test(v.札[0]) && v.品.join() === スマホの前.揃え['メニュー/タブ'].値[0].印.join(), v);
  await 待(2500); 見る('スマホのメニューが門に置かれた', ひと(門) && ひと(門).札[0].名前 === 'けんじ用' && ひと(門).自分.length === 2, ひと(門)); 見る('スマホの前の形も控えた', !!門.共['揃え:メニュー/控え-スマホ']);
  await 閉じ(s); await 出す(c); await 待(1500); v = await 様(c); await 写す(c, 'パソコン');
  見る('パソコンがスマホにそろった（アプリのボタンは隠れる）', /けんじ用/.test(v.札[0]) && v.品.join() === '仕事道具/仕事道具,いっしょに書く/いっしょに書く,自分/blink,土台/ホーム', v);

  console.log('--- 2. 最後に編集した方にそろう・隠れたアプリのボタンは動かない');
  await 押す(c, '✏'); await 押す(c, '並び順をかえる'); await 並びで(c, 'いっしょに書く/いっしょに書く', '▲'); await 写す(c, 'パソコン編集'); await 並びで(c, '自分/blink', '▼'); const 前書 = 門.書; await 閉じ(c); await 待(800);
  見る('編集はまとめて1回だけ門へ', 門.書 - 前書 === 1, [門.書 - 前書, 門.書いた鍵]);
  await 出す(s); await 待(1500); v = await 様(s);
  見る('スマホに届いた・LINE は2番目のまま', v.品.join() === 'いっしょに書く/いっしょに書く,自分/bapp,仕事道具/仕事道具,土台/ホーム,自分/blink', v.品);
  await 名を変える(s, 'スマホ直し'); await 閉じ(s); await 出す(c); await 待(1500); v = await 様(c); 見る('スマホの編集がパソコンに届いた', /スマホ直し/.test(v.札[0]), v.札);
  // パソコンからアプリのボタンを足す
  await 押す(c, '✏'); await 押す(c, '自分のボタン・📱'); await 押す(c, '📱 アプリ', '.mn-自分'); await 押す(c, 'YouTube', '.mn-自分'); await 押す(c, '足す', '.mn-自分'); v = await 様(c); 見る('パソコンで足したアプリはスマホに出ると言う', /スマホのメニューに出るよ/.test(v.字) && /2こは、スマホにだけ/.test(v.字), v.字); await 写す(c, 'パソコン自分'); await 閉じ(c);
  await 出す(s); await 待(1500); v = await 様(s); 見る('そのアプリがスマホに出た・LINE も残っている', v.品.length === 6 && v.品.includes('自分/bapp'), v.品); await 閉じ(s);

  console.log('--- 3. アップデートで新しい品が増えた・開いただけ');
  { // 「お絵かき」を、まだ束に無い新しい品に見せる（前の版の宿で編集した形）
    const x = 門.共['揃え:メニュー/ひとつ'], 印 = x.値.札[0].印.slice(), 新 = 'お絵かき/お絵かき'; 門.共['揃え:メニュー/ひとつ'] = { 時: Date.now(), 値: { ...x.値, 見た: x.値.見た.filter(k => k !== 新) } };
    await c.close(); await s.close(); c = await 机.開く(); const 前 = 門.書; await 出す(c); await 待(1500); v = await 様(c);
    見る('新しい品は後ろに見える', v.品[v.品.length - 1] === 新, v.品); 見る('名前と並びはそのまま', /スマホ直し/.test(v.札[0]) && v.品.slice(0, -1).join() === 印.filter(k => k !== '自分/bapp' && !/^自分\/b[a-z0-9]{8,}/.test(k)).join(), v);
    await 閉じ(c); await 待(1500); 見る('更新して開いただけでは門に書かない', 門.書 === 前, 門.書いた鍵.slice(前));
    s = await ス.開く(); await 出す(s); await 押す(s, '✏'); await 押す(s, '並び順をかえる'); await 並びで(s, '仕事道具/仕事道具', '▲'); await 閉じ(s); await 待(800);
    見る('編集した時に新しい品も束に入る', ひと(門).札[0].印.includes(新) && ひと(門).見た.includes(新), ひと(門).札[0].印);
  }
  console.log('--- 6. 前のメニューに戻す');
  await 出す(c); await 押す(c, '✏'); await 押す(c, '前のメニュー'); await 写す(c, '前のメニュー'); v = await 様(c); 見る('そろえる前のパソコンとスマホの分がある', /同じにする前のパソコン（PC用/.test(v.字) && /同じにする前のスマホ（けんじ用/.test(v.字), v.字); 見る('スマホ待ちの間のパソコンの編集も残る', /PC直し/.test(v.字), v.字);
  await c.evaluate(m => { const r = [...document.querySelectorAll(m + ' .mn-前の品')].find(e => /同じにする前のスマホ/.test(e.textContent)); r.querySelector('button').click(); }, メ); await 閉じ(c); await 待(800); await 出す(s); await 待(1500); v = await 様(s); 見る('戻すとスマホも同じに戻る', v.品.join() === スマホの前.揃え['メニュー/タブ'].値[0].印.join(), v);
  見る('ほかの決め（揃え）の行に大きい束は入れない', !Object.keys((門.共.揃え || { 値: {} }).値).some(k => /ひとつ|控え/.test(k)));
  見る('まちがいなし', !c.誤.length && !s.誤.length, [c.誤, s.誤]); const 警 = await c.evaluate(() => { const e = document.querySelector('.土台-警告'); return e && !e.hidden ? e.textContent : ''; }); 見る('配線の警告なし', !警, 警);
  }
  if (!組 || 組 === '直') {
  console.log('--- 4. 小窓の入れ直し・宿が読めない時');
  const { 門, ス } = await 仕度(); await ス.ctx.close(); let v;
  const 門の形 = JSON.stringify(ひと(門)), 直し = await 端末(門, true); 門.止 = '上限'; let n = await 直し.開く(); await 出す(n); await 押す(n, '✏'); v = await 様(n); 見る('読めない間は編集を待ってもらう', /まだ読めていない/.test(v.字), v.字); await 写す(n, '入れ直し待ち');
  await 閉じ(n); 門.止 = ''; await n.close(); n = await 直し.開く(); await 出す(n); v = await 様(n); 見る('入れ直しても宿から戻る（名前・並び・アプリのボタン・絵）', /けんじ用/.test(v.札[0]) && v.品.join() === ひと(門).札[0].印.join() && v.画像 === 1, v); 見る('入れ直した小窓が門を上書きしていない', JSON.stringify(ひと(門)) === 門の形);
  await 直し.ctx.close();
  // 宿がまだ何も持っていない・入れ直した小窓だけ: 初めの形を置かない
  { const g = 門を作る(), t = await 端末(g, true), p = await t.開く(); await 出す(p); await 閉じ(p); await 待(2500); 見る('まっさらな小窓を開いただけでは、門に何も置かない', !ひと(g), Object.keys(g.共)); await 出す(p); await 名を変える(p, '初めて'); await 閉じ(p); await 待(800); 見る('まっさらな小窓で編集したら置く', ひと(g) && ひと(g).札[0].名前 === '初めて'); await t.ctx.close(); }

  }
  if (!組 || 組 === '外') {
  console.log('--- 5. 電波がない時の編集・同じスマホの2つの窓');
  const y = await 仕度(), 門 = y.門, ス = y.ス; let s = y.s, v; const s2 = await ス.開く(); 門.止 = '上限'; await 出す(s); await 名を変える(s, '圏外で'); await 閉じ(s); await 待(300);
  await 出す(s2); v = await 様(s2); 見る('もう片方の窓にもすぐ出る（門が止まっていても）', /圏外で/.test(v.札[0]), v.札); await 閉じ(s2); await s.close(); await s2.close(); 門.止 = '';
  s = await ス.開く(); await 待(1500); 見る('つながったら門に届く', ひと(門).札[0].名前 === '圏外で', ひと(門).札[0].名前);

  }
  if (!組 || 組 === '絵') {
  console.log('--- 7. 足したアプリは、そのアプリの絵で出る');
  const 前 = { 揃え: {}, 見た品: 全品, 自分のボタン: [
    { id: 'bcw', 名前: 'クラウド', リンク: アプリ('jp.co.crowdworks.androidapp'), 種: 'アプリ', 絵: '💼' }, // 前に絵文字つきで足した物
    { id: 'bline', 名前: 'LINE', リンク: 'line://nv/chat', 種: 'アプリ', 絵: '💬' },
    { id: 'bchigau', 名前: 'べつのアプリ', リンク: アプリ('com.machigai.app'), 種: 'アプリ' }, // パッケージ名がちがう
    { id: 'bnai', 名前: 'ないアプリ', リンク: アプリ('com.nai.app'), 種: 'アプリ', 絵: '🎵' },
    { id: 'blink', 名前: 'ブログ', リンク: 'https://example.com/', 種: 'リンク', 絵: '📚' }] };
  const g = 門を作る(), t = await 端末(g, true, 前), p = await t.開く(); await 待(1500); await 出す(p); const タブへ = async (p, 種) => { await p.evaluate(([m, 種]) => document.querySelector(m + ' [data-タブ="' + 種 + '"]').click(), [メ, 種]); await 待(300); };
  const 絵々 = p => p.evaluate(m => Object.fromEntries([...document.querySelectorAll(m + ' .mn-盤 .部-タイル[data-品^="自分/"]')].map(e => { const i = e.querySelector('img'), z = e.querySelector('.部-タイルの字'), 箱 = e.getBoundingClientRect(), r = z.getBoundingClientRect(); return [e.getAttribute('data-品').slice(3), { 画: !!i && i.naturalWidth === 96, 字: (e.querySelector('.部-タイルの絵') || {}).textContent || '', 名が見える: r.height > 8 && r.bottom <= 箱.bottom + 1 && (!i || i.getBoundingClientRect().bottom <= r.top + 1) }]; })), メ);
  await タブへ(p, 'アプリ'); await 写す(p, 'アプリの絵'); let e = await 絵々(p); const メの書き = () => g.書いた鍵.filter(k => /^揃え:メニュー/.test(k)).length; { let 前の = -1; for (let i = 0; i < 12 && 前の !== g.書; i++) { 前の = g.書; await 待(1500); } } const 書0 = メの書き(); /* 開いた時の合わせ（控え・ひとつ）が 書き終わってから、メニューの鍵だけを数える（チャットの既読などは別の働き） */
  見る('前に絵文字つきで足したクラウドワークスも、アプリの絵で出る', e.bcw && e.bcw.画, e); 見る('LINE（line: のリンク・絵文字つき）も', e.bline.画, e);
  見る('パッケージ名がちがっても、名前がぴったりのアプリの絵', e.bchigau.画, e); 見る('入っていないアプリは絵文字のまま', !e.bnai.画 && e.bnai.字 === '🎵', e); 見る('リンクは絵文字のまま', !e.blink.画 && e.blink.字 === '📚', e);
  見る('絵の下に名前がちゃんと見える', Object.values(e).every(x => x.名が見える), e);
  await p.evaluate(m => document.querySelector(m + ' [data-品="自分/bchigau"]').click(), メ); await 待(400); 見る('ちがうパッケージ名のボタンも、そのアプリを開く', await p.evaluate(() => /package=com\.betsu\.app;/.test((window.__開いた || []).join())), await p.evaluate(() => window.__開いた));
  await 出す(p); await タブへ(p, 'アプリ'); await 閉じ(p); await 待(1500); 見る('絵のために門へ書かない', メの書き() === 書0, g.書いた鍵);
  await 出す(p); await タブへ(p, 'アプリ'); await 押す(p, '✏'); await 押す(p, '並び順をかえる'); 見る('並び順の一覧にもアプリの絵', await p.evaluate(m => document.querySelectorAll(m + ' .mn-並び品 .mn-小さい絵').length, メ) === 3); await 押す(p, '自分のボタン・📱'); 見る('自分のボタンの一覧にもアプリの絵', await p.evaluate(m => document.querySelectorAll(m + ' .mn-自分の品 .mn-小さい絵').length, メ) === 3); await 写す(p, 'アプリの絵_編集');
  const 直す = async 名 => { await p.evaluate(([m, 名]) => { const r = [...document.querySelectorAll(m + ' .mn-自分の品')].find(e => e.textContent.includes(名)); [...r.querySelectorAll('button')].find(b => b.textContent.trim() === '直す').click(); }, [メ, 名]); await 待(200); };
  const 自 = id => ((ひと(g) || {}).自分 || []).find(x => x.id === id) || {};
  await 直す('クラウド'); 見る('直す時は「アプリの絵で出す」になっている', await p.evaluate(m => document.querySelector(m + ' .mn-アプリの絵で').textContent.includes('✓'), メ)); await 押す(p, '🎨', '.mn-自分'); await 押す(p, '直しを保存'); await 押す(p, 'もどる'); await 押す(p, '✔'); await 待(1500); for (let i = 0; i < 40 && !自('bcw').絵文字で; i++) await 待(250); e = await 絵々(p); 見る('絵文字を選んだら絵文字になる', !e.bcw.画 && e.bcw.字 === '🎨' && 自('bcw').絵文字で === true, [e.bcw, 自('bcw')]);
  await 押す(p, '✏'); await 押す(p, '自分のボタン・📱'); await 直す('クラウド'); await 押す(p, 'アプリの絵にもどす'); await 押す(p, '直しを保存'); await 押す(p, 'もどる'); await 押す(p, '✔'); await 待(1500); for (let i = 0; i < 40 && 自('bcw').絵文字で; i++) await 待(250); /* 宿へ届くまで（重い機械では 1.5秒をこえる） */ e = await 絵々(p); 見る('アプリの絵に戻せる', e.bcw.画 && !自('bcw').絵文字で, [e.bcw, 自('bcw')]);
  // 小窓のないブラウザのスマホ（アプリの絵をもらえない）は絵文字のまま
  const pc = await 端末(g, false), c = await pc.開く(); await 待(1000); await 出す(c); await タブへ(c, 'アプリ'); const ce = await 絵々(c); 見る('パソコン: アプリは隠れたまま・リンクは出る', Object.keys(ce).join() === 'blink', ce);
  見る('まちがいなし（絵）', !p.誤.length && !c.誤.length, [p.誤, c.誤]);
  }
  if (!組 || 組 === '組') {
  console.log('--- 8. 🗂 グループ（ボタンは1つも消えない・前の版の端末と混ざってもよい）');
  const 前 = { 揃え: { 'メニュー/タブ': { 時: 1000, 値: [{ 種: 'よく使う', 名前: 'けんじ用', 絵: '🍺', 印: ['仕事道具/仕事道具', '自分/bapp', 'いっしょに書く/いっしょに書く', '自分/blink', '土台/ホーム', '自分/bcw', '無くなった品/昔'] }] } }, 見た品: 全品,
    自分のボタン: [{ id: 'bapp', 名前: 'LINE', リンク: アプリ('jp.naver.line.android'), 種: 'アプリ' }, { id: 'blink', 名前: 'ブログ', リンク: 'https://example.com/', 種: 'リンク', 絵: '📚' }, { id: 'bcw', 名前: 'クラウド', リンク: アプリ('jp.co.crowdworks.androidapp'), 種: 'アプリ' }] };
  const 元の印 = 前.揃え['メニュー/タブ'].値[0].印, g = 門を作る(), t = await 端末(g, true, 前), pc = await 端末(g, false), s = await t.開く(); await 待(1800); const c = await pc.開く(); await 待(1200);
  const 並べ = a => a.slice().sort().join(), みな = (a, b) => b.every(k => a.filter(x => x === k).length === 1), 印 = () => ひと(g).札[0].印, 組々 = () => ((g.共['揃え:メニュー/グループ'] || {}).値 || { 組: [] }).組;
  const 選ぶ = async (p, 鍵) => { await p.evaluate(([m, k]) => document.querySelector(m + ' .mn-盤 .部-タイル[data-品="' + k + '"]').click(), [メ, 鍵]); await 待(120); };
  const 開け = async (p, 字) => { await p.evaluate(([m, 字]) => [...document.querySelectorAll(m + ' .mn-盤 .部-タイル[data-品^="グループ/"]')].find(e => e.textContent.includes(字)).click(), [メ, 字]); await 待(500); };
  const 札は = p => p.evaluate(m => { const x = document.querySelector(m + ' .部-組の札'); if (!x) return null; const r = x.getBoundingClientRect(), q = document.querySelector(m).getBoundingClientRect(); return { 名: x.querySelector('.部-組の名').textContent, 品: [...x.querySelectorAll('[data-品]')].map(e => e.getAttribute('data-品')), 中に: r.left >= q.left && r.right <= q.right + 1 && r.top >= q.top && r.bottom <= q.bottom + 1 }; }, メ);
  await 出す(s); let v = await 様(s); 見る('前の並びのまま・勝手に分けない', v.品.join() === 元の印.slice(0, -1).join() && !組々().length, v.品);
  await 押す(s, '✏'); await 押す(s, '🗂 グループに分ける'); 見る('選ぶ前は「グループにする」を押せない', await s.evaluate(m => document.querySelector(m + ' .mn-組にする').disabled, メ));
  await 選ぶ(s, '自分/bcw'); await 選ぶ(s, '自分/bapp'); await 写す(s, '組_選ぶ'); await 押す(s, '🗂 グループにする（2こ）'); await 写す(s, '組_直す');
  await s.fill(メ + ' .mn-組の名', 'お仕事'); await 押す(s, 'グループの一覧へもどる'); v = await 様(s); 見る('名前を打ってすぐ別のボタンを押しても、名前が残る', /お仕事/.test(v.字), v.字);
  await 押す(s, '✔'); await 待(600); v = await 様(s); await 写す(s, '組_並び');
  見る('グループが、前にあった方の所に1つ出る', v.品.map(k => k.replace(/^グループ.*/, '組')).join() === '仕事道具/仕事道具,組,いっしょに書く/いっしょに書く,自分/blink,土台/ホーム', v.品);
  見る('門の並びには全部のボタンが残っている', 並べ(印()) === 並べ(元の印) && 印().indexOf('自分/bcw') === 印().indexOf('自分/bapp') + 1, 印()); 見る('グループは別の鍵に置く（前からの束の形は変えない）', 組々().length === 1 && 組々()[0].名前 === 'お仕事' && !('組' in ひと(g)), [組々(), Object.keys(ひと(g))]);
  const 形 = await s.evaluate(m => { const 全 = [...document.querySelectorAll(m + ' .mn-盤 .部-タイル')], e = 全.find(x => /^グループ/.test(x.getAttribute('data-品'))), ふ = 全.find(x => x !== e), 箱 = x => { const r = x.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map(n => Math.round(n)); }, a = 箱(e.querySelector('[data-面="後ろ"]')), b = 箱(e.querySelector('[data-面="手前"]')), z = e.querySelector('.部-タイルの字'), zf = ふ.querySelector('.部-タイルの字'), 板 = 箱(e); return { 面: e.querySelectorAll('.部-重ねの絵').length, 画: e.querySelectorAll('.部-重ね img').length, 同: Math.abs(e.offsetWidth - ふ.offsetWidth) <= 1 && e.offsetHeight === ふ.offsetHeight && getComputedStyle(e).backgroundImage === getComputedStyle(ふ).backgroundImage && getComputedStyle(z).fontSize === getComputedStyle(zf).fontSize, 被る: b[0] > a[0] && b[1] > a[1] && b[0] < a[2] && b[1] < a[3], 収: a[1] >= 板[1] && b[3] <= 箱(z)[1] + 1 && 箱(z)[3] <= 板[3] + 1, a, b, 板 }; }, メ);
  見る('マークは2つの絵がずれて被る・タイルの大きさと字はほかと同じ・名前も見える', 形.面 === 2 && 形.画 === 2 && 形.同 && 形.被る && 形.収, 形);
  // 押すとその場で開く
  await s.tap(メ + ' [data-品^="グループ/"]'); await 待(80); await s.evaluate(m => document.querySelector(m + ' .部-組の札 .部-タイル').click(), メ); await 待(400); let k = await 札は(s); await 写す(s, '組_開く');
  見る('押すと開く・中が順に並ぶ・板の中に収まる', k && k.名 === 'お仕事' && k.品.join() === '自分/bapp,自分/bcw' && k.中に, k); 見る('続けてさわった指では、中のアプリを開かない', !(await s.evaluate(() => window.__開いた)));
  await s.evaluate(m => { const x = document.querySelector(m + ' .部-組の幕'); x.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); x.click(); }, メ); await 待(200); 見る('外を押すと閉じて、メニューは開いたまま', !(await 札は(s)) && !(await s.evaluate(m => document.querySelector(m).hidden, メ)));
  await 開け(s, 'お仕事'); await s.evaluate(m => document.querySelector(m + ' .部-組の札 [data-品="自分/bcw"]').click(), メ); await 待(400); 見る('中のアプリが開いて、メニューが閉じる', await s.evaluate(m => /crowdworks/.test((window.__開いた || []).join()) && document.querySelector(m).hidden, メ), await s.evaluate(() => window.__開いた));
  // パソコン: アプリだけのグループは出さない・消さない
  await 出す(c); await 待(1500); v = await 様(c); 見る('パソコン: アプリだけのグループは出さない', v.品.join() === '仕事道具/仕事道具,いっしょに書く/いっしょに書く,自分/blink,土台/ホーム', v.品);
  await 押す(c, '✏'); await 押す(c, '並び順をかえる'); await 並びで(c, 'いっしょに書く/いっしょに書く', '▲'); await 押す(c, '✔'); await 待(900); 見る('パソコンで並べかえても、隠れたグループは2番目のまま', 組々().length === 1 && 印().slice(0, 4).join() === 'いっしょに書く/いっしょに書く,自分/bapp,自分/bcw,仕事道具/仕事道具' && 並べ(印()) === 並べ(元の印), 印());
  await 押す(c, '✏'); await 押す(c, '🗂 グループに分ける'); await 選ぶ(c, '自分/blink'); await 選ぶ(c, '土台/ホーム'); await 選ぶ(c, '仕事道具/仕事道具'); await 押す(c, '🗂 グループにする（3こ）'); await c.fill(メ + ' .mn-組の名', 'まとめ'); await 並びで(c, '土台/ホーム', '▲'); await 並びで(c, '仕事道具/仕事道具', '外へ出す'); await 写す(c, '組_パソコン編集');
  await c.evaluate(m => document.querySelector(m + ' .mn-盤 [data-足す][data-品="いっしょに書く/いっしょに書く"]').click(), メ); await 待(150); await 押す(c, '✔'); await 閉じ(c); await 待(900);
  await 出す(s); await 待(1500); v = await 様(s); 見る('パソコンで作ったグループがスマホに出る', v.品.map(k => k.replace(/^グループ.*/, '組')).join() === '組,組,仕事道具/仕事道具' && /お仕事/.test(v.字) && /まとめ/.test(v.字), [v.品, v.字]); await 開け(s, 'まとめ'); k = await 札は(s); 見る('中の順・外へ出す・あとから入れる', k.品.join() === '土台/ホーム,自分/blink,いっしょに書く/いっしょに書く' && 並べ(印()) === 並べ(元の印), [k.品, 印()]); await s.keyboard.press('Escape'); await 待(150); 見る('Esc でも閉じる', !(await 札は(s)));
  // 同時の編集: 片方が名前だけ・片方が並びだけ
  await 出す(c); await 待(1200); await 押す(c, '✏'); await 押す(c, '🗂 グループに分ける'); await 開け(c, 'まとめ'); await c.fill(メ + ' .mn-組の名', '道具'); await 押す(s, '✏'); await 押す(s, '並び順をかえる'); await 並びで(s, '仕事道具/仕事道具', '▲'); await 写す(s, '組_並び順'); await 閉じ(s); await 待(600); await 閉じ(c); await 待(2500);
  見る('同時に、片方が名前・片方が並びを変えても、両方残る', 組々().some(x => x.名前 === '道具') && 印().indexOf('仕事道具/仕事道具') < 3 && 並べ(印()) === 並べ(元の印), [組々(), 印()]);
  // 前の版の端末と混ざる
  if (process.env.FURUI) {
    const 古 = await 端末(g, false, null, { 根: process.env.FURUI }), f = await 古.開く(); await 待(1200); await 出す(f); await 待(1200); v = await 様(f); 見る('前の版: ボタンがばらで全部見える・壊れない', みな(v.品, 元の印.filter(k => !/bapp|bcw|昔/.test(k))) && !f.誤.length, [v.品, f.誤]);
    const 前組 = JSON.stringify(組々()); await 押す(f, '✏'); await 押す(f, '並び順をかえる'); await f.evaluate(m => [...document.querySelectorAll(m + ' .mn-並び品')][1].querySelector('button').click(), メ); await 名を変え2(f, '古い宿'); await 閉じ(f); await 待(1500);
    見る('前の版で編集しても、グループは消えない・ボタンも全部ある', JSON.stringify(組々()) === 前組 && みな(印(), 元の印) && ひと(g).札[0].名前 === '古い宿', [組々(), 印()]);
    await 出す(s); await 待(1500); v = await 様(s); 見る('そのあとスマホでも、グループのまま', /古い宿/.test(v.札[0]) && v.品.filter(k => /^グループ/.test(k)).length === 2, v); await 閉じ(s); await 古.ctx.close();
  }
  // とく・消す・前のメニュー
  await 出す(s); await 待(1000); await 押す(s, '✏'); await 押す(s, '🗂 グループに分ける'); await 開け(s, 'お仕事'); await 並びで(s, '自分/bapp', '外へ出す'); await 押す(s, '✔'); await 待(300); await 写す(s, '組_1つだけ'); v = await s.evaluate(m => [...document.querySelectorAll(m + ' [data-品^="グループ/"]')].map(e => e.querySelectorAll('[data-空]').length), メ); 見る('中が1つだけのグループは、後ろに白い札', v.join() === '1,0' || v.join() === '0,1', v);
  await 押す(s, '✏'); await 押す(s, '🗂 グループに分ける'); await 開け(s, 'お仕事'); await 押す(s, 'グループをとく'); v = await 様(s); 見る('といても中のボタンは残る', 組々 && v.品.includes('自分/bcw') && v.品.filter(k => /^グループ/.test(k)).length === 1, v.品); await 閉じ(s); await 待(900); 見る('門でも、といたグループだけ無くなった', 組々().length === 1 && みな(印(), 元の印), [組々(), 印()]);
  await 出す(s); await 押す(s, '✏'); await 押す(s, '前のメニュー'); await 写す(s, '組_前のメニュー'); v = await 様(s); 見る('前のメニューにグループの数が出る', /グループ 2こ/.test(v.字), v.字);
  await s.evaluate(m => { const r = [...document.querySelectorAll(m + ' .mn-前の品')].find(e => /グループ 2こ/.test(e.textContent)); r.querySelector('button').click(); }, メ); await 閉じ(s); await 待(900); 見る('グループごと前に戻せる', 組々().length === 2, 組々());
  await 出す(s); await 押す(s, '✏'); await 押す(s, '前のメニュー'); await s.evaluate(m => { const r = [...document.querySelectorAll(m + ' .mn-前の品')].find(e => /同じにする前のスマホ/.test(e.textContent)); r.querySelector('button').click(); }, メ); await 閉じ(s); await 待(900); 見る('グループを作る前の形にも戻せる', 組々().length === 0 && 印().join() === 元の印.join(), [組々(), 印()]);
  見る('まちがいなし（グループ）', !s.誤.length && !c.誤.length, [s.誤, c.誤]); for (const p of [s, c]) { const 警 = await p.evaluate(() => { const e = document.querySelector('.土台-警告'); return e && !e.hidden ? e.textContent : ''; }); 見る('配線の警告なし（グループ）', !警, 警); }
  // 小さい小窓でも収まる・多い時も中で送れる
  { const 多 = 全品.slice(0, 18), g2 = 門を作る(), 小 = await 端末(g2, true, { 揃え: { 'メニュー/タブ': { 時: 1000, 値: [{ 種: 'よく使う', 印: 多.concat(['土台/ホーム']) }] }, 'メニュー/グループ': { 時: 1000, 値: { 版: 1, 組: [{ id: 'gx', 札: 'よく使う', 名前: 'たくさん', 中: 多.filter(k => k !== '土台/ホーム') }] } } }, 見た品: 全品, 自分のボタン: [] }, { 大きさ: { width: 320, height: 430 } }), p = await 小.開く(); await 出す(p); await 開け(p, 'たくさん'); await 写す(p, '組_小さい小窓'); k = await 札は(p); 見る('小さい小窓で、18このグループも板の中に収まる', k && k.中に && k.品.length >= 17, k); await p.tap(メ + ' .部-組の閉'); await 待(200); 見る('大きいグループも ✕ で閉じられる', !(await 札は(p)) && !(await p.evaluate(m => document.querySelector(m).hidden, メ))); await 小.ctx.close(); }
  }
  if (!組 || 組 === '音') {
  console.log('--- 音の札から戻る');
  const p = await (await 端末(門を作る(), true, スマホの前)).開く(), 音か = () => p.evaluate(m => !!document.querySelector(m + ' .mn-盤[data-音]'), メ), 音へ = async () => { await 出す(p); if (!await 音か()) await p.click(メ + ' .mn-下 [title="宿の音"]'); await 待(200); return 音か(); };
  await 出す(p); const 種々 = await p.evaluate(m => [...document.querySelectorAll(m + ' .mn-頭 [data-タブ]')].filter(e => e.offsetWidth).map(e => e.getAttribute('data-タブ')), メ); 見る('札が3つ', 種々.length === 3, 種々);
  for (const 種 of 種々) { const 前 = await 音へ(); await p.click(メ + ' .mn-頭 [data-タブ="' + 種 + '"]'); await 待(200); 見る('音の札 → ' + 種 + ' で中身が替わる', 前 && !await 音か(), 前); }
  { const 前 = await 音へ(); await 閉じ(p); await 出す(p); 見る('音の札 → 閉じて開くと よく使う に戻る', 前 && !await 音か() && !p.誤.length, [前, p.誤]); }
  }
  await b.close(); console.log(落ち ? '❌ ' + 落ち + ' 件落ちた' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
