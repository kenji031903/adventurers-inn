// 新と前の試し: 直した塊の「新」と「前」の切りかえ（index.html の 宿の新前・裏の掲示板の 🆕 の行）。にせの宿 yado.test で開く
'use strict';

const fs = require('fs');
const path = require('path');

let chromium;
try {
  ({ chromium } = require('playwright'));
} catch (e) {
  console.error('playwright が見つかりません:', e.message);
  process.exit(2);
}

const 根 = path.resolve(__dirname, '../..');
const 型 = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
};

const 鍵 = '0101-0000-1';
const 試し件 = [
  {
    鍵,
    題: '試しの直し',
    所: '',
    開: '',
    する: '左右に払う',
    丸: '前の画面に戻る',
    組: [{ 道: '塊/絵日記.js', 前: '前/絵日記.v1.js', 塊: { '絵日記': 'v1' } }],
  },
];

let 落ち = 0;
function 見る(名, ok, 補) {
  if (!ok) 落ち++;
  console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補)));
}
const 待 = (ms) => new Promise((r) => setTimeout(r, ms));

const 絵日記の道 = path.join(根, 'chat-koe', '塊', '絵日記.js');
const indexの道 = path.join(根, 'chat-koe', 'index.html');

function 絵日記前を作る() {
  const 元 = fs.readFileSync(絵日記の道, 'utf8');
  return 'window.__前だよ=true;\n' + 元.replace(/版:\s*'v\d+'/, "版: 'v1'");
}

function 絵日記例外を作る() {
  const 元 = fs.readFileSync(絵日記の道, 'utf8');
  return 元.replace(
    /(土台\.塊を登録\([\s\S]*?function\s*\(\s*道具\s*\)\s*\{)/,
    "$1 throw new Error('試しで落とす');"
  );
}

function index差し込みを作る(二件) {
  const 元 = fs.readFileSync(indexの道, 'utf8');
  return 元.replace(/\n  var 新前 = \[[^\n]*\];/, '\n  var 新前 = ' + JSON.stringify(二件 ? 試し件.concat({ 鍵: '0101-0000-2', 題: 'もう1つ', 所: '', 開: '', する: '押す', 丸: '出る', 組: [{ 道: '塊/試験場.js', 前: '前/試験場.v1.js', 塊: {} }] }) : 試し件) + ';');
}

async function 場を作る(b, 設定) {
  const { 新 = '普通', 前 = '普通', 頁数え, 二件 } = 設定 || {};
  const ctx = await b.newContext({ viewport: { width: 390, height: 800 } });
  await ctx.route('**/*', (r) => {
    const u = new URL(r.request().url());
    if (u.hostname !== 'yado.test') return r.abort();
    const 道 = decodeURIComponent(u.pathname);
    if (道 === '/chat-koe/' || 道 === '/chat-koe/index.html') {
      if (頁数え) 頁数え();
      return r.fulfill({ body: index差し込みを作る(二件), contentType: 型['.html'] });
    }
    if (道 === '/chat-koe/前/絵日記.v1.js') {
      if (前 === '404') return r.fulfill({ status: 404, body: '' });
      return r.fulfill({ body: 絵日記前を作る(), contentType: 型['.js'] });
    }
    if (二件 && /\/試験場(\.v1)?\.js$/.test(道)) return r.fulfill({ body: fs.readFileSync(path.join(根, 'chat-koe', '塊', '試験場.js'), 'utf8') + (/\.v1/.test(道) ? '' : '\nwindow.土台 = Object.assign({}, 土台, { 開く: function () { throw new Error("開く途中で落とす"); } });'), contentType: 型['.js'] });
    if (道 === '/chat-koe/塊/絵日記.js') {
      if (新 === '止まる') return; // 返事をしない
      if (新 === '404') return r.fulfill({ status: 404, body: '' });
      if (新 === '例外') return r.fulfill({ body: 絵日記例外を作る(), contentType: 型['.js'] });
    }
    let f = path.join(根, 道);
    if (道.endsWith('/')) f = path.join(f, 'index.html');
    if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' });
    return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
  });
  return ctx;
}

async function 開くまで待つ(p, 前を待つ, 上限ms = 12000) {
  const 終 = Date.now() + 上限ms;
  while (Date.now() < 終) {
    const ok = await p
      .evaluate((前期待) => {
        if (!window.土台 || !window.土台.様子().開いた) return false;
        if (前期待 && !window.__前だよ) return false;
        return true;
      }, !!前を待つ)
      .catch(() => false);
    if (ok) {
      await 待(600);
      return true;
    }
    await 待(250);
  }
  return false;
}

async function 様子を取る(p) {
  return p
    .evaluate((k) => ({
      前: !!window.__前だよ,
      開: !!(window.土台 && window.土台.様子().開いた),
      ま: window.土台 ? window.土台.様子().まちがい.filter((m) => m.どこ !== '帳面' || m.塊 === '絵日記').slice(0, 4) : ['土台なし'],
      わけ: window.宿の新前 ? window.宿の新前.わけ(k) : null,
    }), 鍵)
    .catch((e) => ({ 誤: String(e) }));
}

(async () => {
  let b;
  try {
    b = await chromium.launch();

    await Promise.all([
    // ① はじめは新
    async () => {
      const ctx = await 場を作る(b);
      const p = await ctx.newPage();
      const 誤 = [];
      p.on('pageerror', (e) => 誤.push(String(e).slice(0, 200)));
      await p.goto('https://yado.test/chat-koe/');
      await 開くまで待つ(p, false);
      const y = await 様子を取る(p);
      見る('① はじめは新で開く・まちがい0', !y.前 && y.開 && y.ま.length === 0 && 誤.length === 0, [y, 誤]);
      await ctx.close();
    },

    // ② 手動で前に替えて読み直し
    async () => {
      const ctx = await 場を作る(b);
      const p = await ctx.newPage();
      const 誤 = [];
      p.on('pageerror', (e) => 誤.push(String(e).slice(0, 200)));
      await p.goto('https://yado.test/chat-koe/');
      await 開くまで待つ(p, false);
      await p.evaluate((k) => {
        window.宿の新前.替える(k, true);
        window.宿の新前.読み直す();
      }, 鍵);
      await 待(300);
      await 開くまで待つ(p, true);
      const y = await 様子を取る(p);
      見る('② 替える(鍵,true)→読み直しで前が動く・まちがい0', y.前 && y.開 && y.ま.length === 0 && 誤.length === 0, [y, 誤]);
      await ctx.close();
    },

    // ③ 新が404の時: 自動で前に替わって開く
    async () => {
      const ctx = await 場を作る(b, { 新: '404' });
      const p = await ctx.newPage();
      await p.goto('https://yado.test/chat-koe/');
      await 開くまで待つ(p, true, 15000);
      const y = await 様子を取る(p);
      見る('③ 新が404→自動で前へ・わけ===機', y.前 && y.開 && y.ま.length === 0 && y.わけ && y.わけ.わけ === '機', y);
      await ctx.close();
    },

    // ④ 新が始める時に例外: 自動で前へ
    async () => {
      const ctx = await 場を作る(b, { 新: '例外' });
      const p = await ctx.newPage();
      await p.goto('https://yado.test/chat-koe/');
      await 開くまで待つ(p, true, 15000);
      const y = await 様子を取る(p);
      見る('④ 新が始める時に例外→自動で前へ・わけ===機', y.前 && y.開 && y.ま.length === 0 && y.わけ && y.わけ.わけ === '機', y);
      await ctx.close();
    },

    // ⑤ localStorage '宿/開きかけ'='2' で開くと前へ
    async () => {
      const ctx = await 場を作る(b);
      await ctx.addInitScript(() => {
        if (!localStorage.getItem('宿/新と前')) localStorage.setItem('宿/開きかけ', '2');
      });
      const p = await ctx.newPage();
      await p.goto('https://yado.test/chat-koe/');
      await 開くまで待つ(p, true);
      const y = await 様子を取る(p);
      見る('⑤ 宿/開きかけ=2→自動で前へ・わけ===機', y.前 && y.開 && y.ま.length === 0 && y.わけ && y.わけ.わけ === '機', y);
      await ctx.close();
    },

    // ⑥ 新も前も404の時: 読み直しが止まる（12秒間で8回以下）
    async () => {
      let 回 = 0;
      const ctx = await 場を作る(b, { 新: '404', 前: '404', 頁数え: () => { 回++; } });
      const p = await ctx.newPage();
      await p.goto('https://yado.test/chat-koe/').catch(() => {});
      await 待(12000);
      見る('⑥ 新も前も404→読み直しが止まる（12秒で8回以下）', 回 >= 1 && 回 <= 8, { 回 });
      await ctx.close();
    },

    // ⑦ 掲示板の行: 🆕 に出る → 前 を押すと 読み直して 同じ面へ戻る → ✕ は 前のまま残り、手紙は1通
    async () => {
      const ctx = await 場を作る(b);
      const p = await ctx.newPage();
      const 誤 = [];
      p.on('pageerror', (e) => 誤.push(String(e).slice(0, 200)));
      await p.goto('https://yado.test/chat-koe/');
      await 開くまで待つ(p, false);
      const 面へ = () => p.evaluate(() => { sessionStorage.setItem('宿/新前へ戻る', '1'); location.reload(); });
      await 面へ();
      await 待(500);
      await 開くまで待つ(p, false);
      const 見え = await p.evaluate(() => ({ 残: sessionStorage.getItem('宿/新前へ戻る'), 字: (document.querySelector('[data-外="裏口"]') || document.body).innerText.includes('試しの直し') }));
      見る('⑦ 読み直しのあと 確かめの面へ戻り、行が出る・戻りの印は消える', 見え.残 === null && 見え.字, 見え);
      const 行 = p.getByText('試しの直し').last();
      if (!(await p.locator('.ur-新前').first().isVisible().catch(() => false))) await 行.click({ timeout: 4000 }).catch((e) => 誤.push(String(e).slice(0, 120)));
      await p.locator('.ur-新前 button', { hasText: '前' }).first().click({ timeout: 4000 }).catch((e) => 誤.push(String(e).slice(0, 160)));
      await 待(1200);
      await 開くまで待つ(p, true);
      const y = await 様子を取る(p);
      const 面 = await p.evaluate(() => (document.querySelector('[data-外="裏口"]') || { innerText: '' }).innerText.includes('試しの直し'));
      見る('⑧ 行の「前」を押すと 前で動き、同じ面へ戻る', y.前 && 面 && 誤.length === 0, [y, 面, 誤]);
      await p.screenshot({ path: path.join(process.env.TMP_E || require('os').tmpdir(), '新前_行.png') });
      await ctx.close();
    },

    // ⑪ もう前へ逃がした行（絵日記）は、ほかの行（試験場）が開く途中で落ちても 新へ戻らない
    async () => {
      const ctx = await 場を作る(b, { 二件: true });
      await ctx.addInitScript((k) => { if (!localStorage.getItem('宿/新と前')) localStorage.setItem('宿/新と前', JSON.stringify({ [k]: { 前: 1, わけ: '機', 機: 1 } })); }, 鍵);
      const p = await ctx.newPage();
      await p.goto('https://yado.test/chat-koe/');
      await 開くまで待つ(p, true, 15000);
      const y = await 様子を取る(p), 二 = await p.evaluate(() => window.宿の新前.わけ('0101-0000-2'));
      見る('⑪ ほかの行が落ちても、前へ逃がした行は 前のまま・落ちた行だけ 前へ', y.前 && y.開 && y.わけ.前 === 1 && 二.前 === 1 && 二.わけ === '機', [y, 二]);
      await ctx.close();
    },

    // ⑫ 固まって開ききらないまま 2回閉じた → 3回目は前で開く（早く閉じただけなら 数えない）
    async () => {
      const 三回 = async (足) => {
        const ctx = await 場を作る(b, { 新: '止まる' });
        await ctx.addInitScript((n) => { const 元 = performance.now.bind(performance); performance.now = () => 元() + n; }, 足);
        const p = await ctx.newPage();
        for (let i = 0; i < 3; i++) { await p.goto('https://yado.test/chat-koe/?n=' + i, { waitUntil: 'commit' }); await 待(700); }
        const ok = 足 ? await 開くまで待つ(p, true, 15000) : true, w = await p.evaluate((k) => window.宿の新前.わけ(k), 鍵);
        await ctx.close(); return [ok, w];
      };
      const [長, 短] = await Promise.all([三回(9000), 三回(0)]);
      見る('⑫ 固まって2回閉じたら 3回目は前で開く', 長[0] && 長[1].前 === 1 && 長[1].わけ === '機', 長);
      見る('⑬ すぐ閉じただけなら 前へ替えない', !短[1].前, 短);
    },

    // ⑨ ✕（ちがった）: ひとことを書いて送ると 前へ戻る・印は残る・手紙は すぐは出ず、閉じた時に1通だけ
    async () => {
      const ctx = await 場を作る(b);
      const p = await ctx.newPage();
      await p.goto('https://yado.test/chat-koe/');
      await 開くまで待つ(p, false);
      await p.evaluate(() => { sessionStorage.setItem('宿/新前へ戻る', '1'); location.reload(); });
      await 待(500);
      await 開くまで待つ(p, false);
      const 倉 = () => p.evaluate(() => { const o = {}; for (const k of Object.keys(localStorage)) if (/試しの待ち$/.test(k)) o.待 = JSON.parse(localStorage[k]); o.手紙 = Object.keys(localStorage).filter((k) => /けんじの一言: 引っかかる/.test(localStorage[k]) && /直しの頼み/.test(localStorage[k])).length; return o; });
      let 誤 = '';
      try {
        await p.locator('.ur-違').first().click({ timeout: 4000 });
        await p.locator('.ur-一言 input').fill('引っかかる');
        await p.locator('.ur-一言 button').click({ timeout: 4000 });
      } catch (e) { 誤 = String(e).slice(0, 200); }
      await 待(1200);
      await 開くまで待つ(p, true);
      const y = await 様子を取る(p), 前 = await 倉();
      await p.getByText('済んだ分 1こ').last().click({ timeout: 4000 }).catch(() => {});
      const 字 = await p.evaluate(() => (document.querySelector('[data-外="裏口"]') || { innerText: '' }).innerText);
      見る('⑨ ✕で前へ戻り、ひとことが残る・手紙はまだ出ない', !誤 && y.前 && /引っかかる/.test(字) && 前.待 && Object.keys(前.待.鍵々).length === 1 && !Object.keys(前.待.送 || {}).length, [誤, y, 前, 字.slice(0, 200)]);
      await p.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); document.dispatchEvent(new Event('visibilitychange')); });
      await 待(800);
      const 後 = await 倉(), 送 = (後.待 && 後.待.送 && 後.待.送['セツナ']) || {};
      見る('⑩ 閉じた時に 1通だけ出す用意ができる（ひとことと直しの頼み入り）', Object.keys(送.鍵々 || {}).join() === '新/' + 鍵 || 後.手紙 === 1, 後);
      await ctx.close();
    },
    ].map((f) => f()));

    await b.close();
    console.log(落ち ? '❌ 落ちた（' + 落ち + '件）' : '✅ 全部通った');
    process.exit(落ち ? 1 : 0);
  } catch (e) {
    if (b) await b.close().catch(() => {});
    console.error('❌ 試しの途中で異常:', e);
    process.exit(2);
  }
})();
