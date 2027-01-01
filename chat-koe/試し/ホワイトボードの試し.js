// ホワイトボードの試し（12-23 けんじ「ホワイトボードとメモ、2ついらない。オフラインのメモも必要」）。使い方:  NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/ホワイトボードの試し.js [写す先]
// ・にせの門と にせのドキュメントを https で立てる（見張り役 sw.js も本当に動かす）。本物の宿・鍵・ドキュメントには触らない。せりふは作りもの
// ・合: 3つの字の合わせ（もと・こっち・向こう）｜圏: 電波なしで書く・閉じる・開き直す・戻る｜ぶ: ぶつかり・返事の前に切れた時｜メ: 前のメモ・メモに足す・ボタンが残っていない
const https = require('https'), fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process'), { chromium } = require('playwright');
const 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : '';
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.webmanifest': 'application/json' };
let だめ = 0; const 見る = (名, ok, 補) => { if (!ok) だめ++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補 === undefined ? '' : 補).slice(0, 700))); };
const 待 = ms => new Promise(f => setTimeout(f, ms));
// ---- 合わせ（画面なし。塊の中の その部分だけを取り出して動かす）
(function () {
  const 文 = fs.readFileSync(path.join(__dirname, '../塊/仕事道具.js'), 'utf8'), m = /\/\/ 合わせ:始め[^\n]*\n([\s\S]*?)\/\/ 合わせ:終わり/.exec(文), { 三, へ } = new Function(m[1] + '; return { 三: 三つを合わせる, へ: へだたり };')();
  const 例 = [
    ['こっちだけ', 'A', 'A\nB', 'A', 'A\nB'], ['向こうだけ', 'A', 'A', 'A\nC', 'A\nC'], ['どちらも下に足した', 'A', 'A\nB', 'A\nC', 'A\nC\nB'], ['ちがう行', 'A\nB\nC', 'A1\nB\nC', 'A\nB\nC1', 'A1\nB\nC1'], ['となりの行', 'A\nB', 'A1\nB', 'A\nB1', 'A1\nB1'],
    ['同じ行', 'A\nB\nC', 'A\nBこ\nC', 'A\nBむ\nC', 'A\nBむ\nBこ\nC', true], ['同じ足し方', 'A', 'A\nB', 'A\nB', 'A\nB'], ['こっちは全部消した・向こうは足した', 'A\nB', '', 'A\nB\nC', 'C'], ['向こうは空・こっちは足した', 'A', 'A\nB', '', 'B'], ['初めての端末', '', 'こっち', '向こう', '向こう\nこっち'],
    ['こっちが消した行を向こうが直した', 'A\nB\nC', 'A\nC', 'A\nB1\nC', 'A\nB1\nC']];
  for (const [名, も, こ, む, 正, 重] of 例) { const r = 三(も, こ, む); 見る('合わせ: ' + 名, r.文 === 正 && r.重 === !!重, r); }
  // でたらめに直しても、足した行は どちらの分も1つも消えない
  let 悪 = null; let 種 = 7; const 乱 = n => (種 = (種 * 1103515245 + 12345) % 2147483648) % n;
  for (let k = 0; k < 4000 && !悪; k++) { const も = Array.from({ length: 乱(7) }, (_, i) => 'も' + i), 直 = 側 => { const a = も.slice(); for (let i = 0; i < 1 + 乱(4); i++) { const p = 乱(a.length + 1); if (乱(3) === 0 && a.length) a.splice(Math.min(p, a.length - 1), 1); else a.splice(p, 乱(2), 側 + k + '-' + i); } return a; }, こ = 直('こ'), む = 直('む'), 出 = 三(も.join('\n'), こ.join('\n'), む.join('\n')).文.split('\n'); const 無 = こ.concat(む).filter(x => !/^も/.test(x) && !出.includes(x)); if (無.length) 悪 = { も, こ, む, 出, 無 }; }
  見る('合わせ: 4000回でたらめに直しても、足した行はどちらも消えない', !悪, 悪);
  const 長 = Array.from({ length: 3000 }, (_, i) => '行' + i), t = Date.now(); 三(長.join('\n'), 長.map((x, i) => i % 7 ? x : x + 'こ').join('\n'), 長.map((x, i) => i % 5 ? x : x + 'む').join('\n')); 見る('合わせ: 3000行でも すぐ終わる', Date.now() - t < 1500, Date.now() - t);
})();
(async () => {
  const 仮 = fs.mkdtempSync(path.join(os.tmpdir(), 'ban-')); execFileSync('openssl', ['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-keyout', 仮 + '/k.pem', '-out', 仮 + '/c.pem', '-days', '2', '-subj', '/CN=localhost'], { stdio: 'ignore' });
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox', '--ignore-certificate-errors'] });
  async function 門(文) {
    const g = { 板: { 文, 印: 1, 有: true }, 書: [], 読: 0, 印: 0, 切: '', 列: [], 共: {} }; let s = null; const 口 = { n: 0 };
    const 答 = (q, r, 体) => {
      const u = new URL(q.url, 'https://localhost'), 道 = decodeURIComponent(u.pathname), 返 = o => { r.setHeader('content-type', 'application/json'); r.end(JSON.stringify(o)); };
      if (道 === '/_key') return 返({ 鍵: 'tameshi-no-kagi-dake-0000' });
      if (道 === '/_kotae') { const d = JSON.parse(体 || '{}'); if (d.話) return 返({ 行々: [], 今: 1 }); if (d.共) { Object.assign(g.共, d.共.書く || {}); const 値 = {}; (d.共.読む || []).forEach(k => { if (g.共[k]) 値[k] = g.共[k]; }); return 返({ 値 }); } return 返({ 値: {}, 答え: [], 帳: [] }); }
      if (道 === '/_saki') {
        const 組 = u.searchParams.get('塊') + '/' + u.searchParams.get('する'), d = JSON.parse(体 || 'null') || {}, 板 = g.板, 印 = () => 'i' + 板.印;
        if (/^ホワイトボード/.test(組) && g.切 === '板') return r.destroy();
        if (組 === 'ホワイトボード/読む') { g.読++; return 返(板.有 ? { 有: true, 文: 板.文 + '\n', 更新の印: 印(), 更新: '12/23 22:0' + 板.印 % 10, リンク: 'https://docs.google.com/document/d/tameshi/edit' } : { 有: false }); }
        if (組 === 'ホワイトボード/印を見る') { g.印++; return 返({ 有: true, 更新の印: 印() }); }
        if (組 === 'ホワイトボード/書く') { g.書.push(d); if (!d.上書き && d.前の更新の印 !== 印()) return 返({ ぶつかり: true, 文: 板.文 + '\n', 更新の印: 印() }); 板.文 = d.文.replace(/\n+$/, ''); 板.印++; if (g.切 === '返事') return r.destroy(); return 返({ 済: true, 更新の印: 印(), 更新: '12/23 22:0' + 板.印 % 10 }); }
        return 返({});
      }
      if (道.startsWith('/_')) return 返({});
      let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html'; if (!f.startsWith(根) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); }
      r.setHeader('content-type', 型[path.extname(f)] || 'application/octet-stream'); if (/\.(js|css)$/.test(f)) r.setHeader('cache-control', 'public, max-age=60'); else if (/\.(json|html)$/.test(f)) r.setHeader('cache-control', 'no-store'); g.列.push(道); fs.createReadStream(f).pipe(r);
    };
    g.立てる = async () => { s = https.createServer({ key: fs.readFileSync(仮 + '/k.pem'), cert: fs.readFileSync(仮 + '/c.pem') }, (q, r) => { let 体 = ''; q.on('data', x => { 体 += x; }); q.on('end', () => { try { 答(q, r, 体); } catch (e) { r.statusCode = 500; r.end(); } }); }); await new Promise(f => s.listen(口.n, f)); 口.n = s.address().port; };
    g.止める = async () => { s.closeAllConnections(); await new Promise(f => { s.close(f); s.closeAllConnections(); }); };
    await g.立てる(); g.頁 = 'https://localhost:' + 口.n + '/chat-koe/'; return g;
  }
  async function 端末(g, w, h, しこみ) {
    const c = await b.newContext({ viewport: { width: w, height: h }, ignoreHTTPSErrors: true }); await c.route(u => u.hostname !== 'localhost', r => r.abort()); await c.addInitScript(o => { for (const k in o) if (localStorage.getItem(k) == null) localStorage.setItem(k, JSON.stringify(o[k])); }, { 'チャットと声/鍵': 'tameshi-no-kagi-dake-0000', 'チャットと声/鍵の出どころ': '宿の門', ...しこみ }); // 鍵は先に（初めて門から鍵をもらうと 宿は1回開き直すので）
    const t = { c, 誤: [] }; t.開く = async () => { const p = await c.newPage(); p.on('pageerror', e => t.誤.push(String(e).slice(0, 300))); await p.goto(g.頁, { waitUntil: 'commit' }); await p.waitForFunction(() => document.documentElement.getAttribute('data-土台') === '開いた', null, { timeout: 40000 }); await p.waitForTimeout(500); return p; };
    return t;
  }
  const 板を開く = async p => { await p.evaluate(() => { if (!document.documentElement.hasAttribute('data-話す')) document.querySelector('.土台-灯').click(); }); await p.waitForTimeout(600); await p.evaluate(() => document.querySelector('.土台-札たち>[data-ページ名="チャット"]').click()); await p.waitForTimeout(400); await p.evaluate(() => document.querySelector('.土台-左の品[data-品="仕事道具/ボード"]').click()); await p.waitForTimeout(700); };
  const 紙 = p => p.locator('.sd-ボードの紙'), 字 = p => 紙(p).inputValue(), 態 = p => p.evaluate(() => ({ 時: document.querySelector('.sd-ボードの時').textContent, 様: document.querySelector('.sd-板 .部-様子').textContent, 点: document.documentElement.hasAttribute('data-板待ち'), 帯: !document.querySelector('.sd-ボードの向こう').hidden }));
  const まで = async (f, ms) => { const t = Date.now(); while (Date.now() - t < (ms || 12000)) { if (await f()) return true; await 待(150); } return false; };
  const 足す = async (p, t) => { await 紙(p).focus(); await p.keyboard.press('Control+End'); await p.keyboard.insertText(t); };
  const 写す = async (p, n) => { if (先) await p.screenshot({ path: path.join(先, n + '.png') }); };

  async function 圏(名, w, h) {
    const g = await 門('牛乳を買う'), t = await 端末(g, w, h), N = 名 + ' 電波: '; let p = await t.開く(); await 板を開く(p);
    見る(N + 'ドキュメントの字が出る', await まで(async () => await 字(p) === '牛乳を買う'), await 字(p)); await 足す(p, '\n卵も'); 見る(N + 'つながっている時は 今までどおり すぐ入る', await まで(() => g.板.文 === '牛乳を買う\n卵も') && !(await 態(p)).点, g.板);
    見る(N + '宿の殻が控えられる', await まで(() => p.evaluate(async () => { for (const n of await caches.keys()) if (/^宿の殻-/.test(n) && await (await caches.open(n)).match('済')) return true; return false; }), 25000));
    const 門の数 = g.書.length; await g.止める(); await t.c.setOffline(true); await 足す(p, '\n電波なしで書いた1'); await 待(2500); let s = await 態(p); await 写す(p, '板_' + 名 + '_1電波なし');
    見る(N + '電波なしで書くと「未送信」の印が出る', /未送信/.test(s.時) && /端末に残して/.test(s.様) && s.点, s);
    見る(N + '印は紙や帯からはみ出さない', await p.evaluate(() => { const f = document.querySelector('.sd-ボードの下'), r = f.getBoundingClientRect(); return f.scrollWidth <= f.clientWidth + 1 && [...f.children].every(e => e.hidden || (e.getBoundingClientRect().right <= r.right + 1 && e.getBoundingClientRect().height <= 60)); }));
    // 窓を閉じて開き直す
    await p.evaluate(() => document.querySelector('.土台-ページ[data-ページ="仕事道具"] .wk-閉').click()); await 待(500); await p.evaluate(() => { if (!document.documentElement.hasAttribute('data-話す')) document.querySelector('.土台-灯').click(); }); await 待(600); await p.evaluate(() => document.querySelector('.土台-札たち>[data-ページ名="チャット"]').click()); await 待(400); await 写す(p, '板_' + 名 + '_2左の点'); await 板を開く(p); 見る(N + '窓を閉じて開いても 字が残る', /電波なしで書いた1$/.test(await 字(p)), await 字(p));
    // 宿ごと閉じて、電波なしのまま開き直す
    await p.close(); p = await t.開く().catch(e => { 見る(N + '電波なしで宿を開き直せる', false, String(e).slice(0, 200)); return null; }); if (!p) { await t.c.close(); return; }
    await 板を開く(p); 見る(N + '電波なしで宿を開き直しても 開いて、字が残っている', await 字(p) === '牛乳を買う\n卵も\n電波なしで書いた1', await 字(p)); await 写す(p, '板_' + 名 + '_3開き直し');
    await 足す(p, '\n電波なしで書いた2'); await 待(400); await p.close(); // 打ってすぐ閉じる
    見る(N + 'この間 門へは何も届いていない', g.書.length === 門の数 && g.板.文 === '牛乳を買う\n卵も', g.書.length - 門の数);
    // 電波がもどって、宿だけ開く（ボードは開かない）
    await g.立てる(); await t.c.setOffline(false); p = await t.開く(); await p.evaluate(() => 0); 見る(N + '電波がもどって宿を開くと、ボードを開かなくても ドキュメントに入る', await まで(() => g.板.文 === '牛乳を買う\n卵も\n電波なしで書いた1\n電波なしで書いた2', 15000), g.板); await 待(500); 見る(N + '送れたら印は消える', !(await 態(p)).点, await 態(p));
    // 宿を開いたまま（ボードは閉じて）電波が切れて、もどる
    await 板を開く(p); await t.c.setOffline(true); await 足す(p, '\nトンネルの中'); await 待(300); await p.evaluate(() => document.querySelector('.土台-ページ[data-ページ="仕事道具"] .wk-閉').click()); await 待(2500); const 前 = g.書.length; await t.c.setOffline(false);
    見る(N + '宿を開いたまま もどった時も、ボードを閉じていても入る', await まで(() => /トンネルの中$/.test(g.板.文), 6000) && g.書.length === 前 + 1, [g.板, g.書.length - 前]);
    見る(N + 'まちがいなし', !t.誤.length, t.誤); await t.c.close(); await g.止める();
  }
  async function ぶ(名, w, h) {
    const N = 名 + ' ぶつかり: ', g = await 門('朝\n昼\n夜'), t = await 端末(g, w, h), p = await t.開く(); await 板を開く(p); await まで(async () => await 字(p) === '朝\n昼\n夜');
    // ちがう所
    g.切 = '板'; await 足す(p, '\nスマホで足した'); await 待(2500); g.板.文 = '朝\n昼\n夜\nパソコンで足した'; g.板.印++; g.切 = ''; await p.evaluate(() => window.dispatchEvent(new Event('online')));
    見る(N + '間にドキュメントが変わっていたら 両方残る', await まで(() => g.板.文 === '朝\n昼\n夜\nパソコンで足した\nスマホで足した') && await まで(async () => await 字(p) === g.板.文) && !(await 態(p)).帯, [g.板, await 字(p)]); 見る(N + '上書きの頼みは一度も出していない', g.書.every(x => !x.上書き));
    // 同じ所
    g.切 = '板'; await p.evaluate(() => { const e = document.querySelector('.sd-ボードの紙'); e.value = e.value.replace('昼', '昼はそば'); e.dispatchEvent(new Event('input', { bubbles: true })); }); await 待(2500); g.板.文 = g.板.文.replace('昼', '昼はカレー'); g.板.印++; g.切 = ''; await p.evaluate(() => window.dispatchEvent(new Event('online')));
    見る(N + '同じ行を両方で直しても、どちらも残る', await まで(() => /昼はカレー\n昼はそば/.test(g.板.文)), g.板); await 待(400); 見る(N + '同じ行の時だけ お知らせの帯が出る', (await 態(p)).帯); await 写す(p, '板_' + 名 + '_4ぶつかり');
    await p.locator('.sd-ボードの向こう summary').click(); 見る(N + '合わせる前の字も そのまま見られる', await p.evaluate(() => { const a = [...document.querySelectorAll('.sd-ボードの向こう .sd-ボードの向こうの字')].map(e => e.textContent); return a.length === 2 && /昼はカレー/.test(a[0]) && /昼はそば/.test(a[1]); })); await p.locator('.sd-ボードの向こう button').click(); 見る(N + '「わかった」で帯は閉じる', !(await 態(p)).帯);
    // 返事の前に切れた（ドキュメントには入っている）→ 続きを書いて送り直しても 二重にならない
    g.切 = '返事'; await 足す(p, '\n返事の前に切れた'); await まで(() => /返事の前に切れた/.test(g.板.文)); await 待(2500); g.切 = ''; await 足す(p, '\nその続き'); await p.evaluate(() => window.dispatchEvent(new Event('online')));
    見る(N + '返事の前に切れても 二重に入らない', await まで(() => /返事の前に切れた\nその続き$/.test(g.板.文)) && g.板.文.split('返事の前に切れた').length === 2, g.板);
    // 打っている最中に向こうが変わっても、打った字も向こうの字も残る
    await 待(700); await 足す(p, '\nあ'); g.板.文 = 'いちばん上に来た行\n' + g.板.文; g.板.印++; for (let i = 0; i < 16; i++) { await p.keyboard.insertText('い'); await 待(i % 5 === 4 ? 1700 : 250); }
    見る(N + '打っている途中に変わっても 続けて打てて 両方残る', await まで(() => g.板.文.startsWith('いちばん上に来た行\n') && g.板.文.endsWith('\nあ' + 'い'.repeat(16))), g.板);
    // 🧹 → ↩ の間は送らない・向こうの字も入れない
    見る(N + '下の帯は 4つが同じ大きさで1列（奥の ⋯ は無い）', await p.evaluate(() => { const a = [...document.querySelectorAll('.sd-ボードの下 .ボ列 button')].filter(e => e.offsetParent).map(e => e.getBoundingClientRect()); return a.length === 4 && a.every(r => Math.abs(r.width - a[0].width) < 2 && Math.abs(r.top - a[0].top) < 2); }));
    const 前 = g.板.文; await p.locator('.sd-ボードの下 [title^="ぜんぶ消す"]').click(); await 待(2500); 見る(N + '🧹 のあと10秒は ドキュメントに送らない', g.板.文 === 前); await p.locator('.sd-ボードの下 [title="元に戻す"]').click(); await 待(300); 見る(N + '↩ で元の字', await 字(p) === 前);
    // 初めての端末: まだ一度も読めていない時に書いた字も、向こうを消さない
    const 二 = await 端末(g, w, h); g.切 = '板'; const q = await 二.開く(); await 板を開く(q); await 紙(q).fill('新しい端末で書いた'); await 待(2500); const 前2 = g.板.文; g.切 = ''; await q.evaluate(() => window.dispatchEvent(new Event('online'))); 見る(N + '一度も読めていない端末で書いても、ドキュメントの字は消えない', await まで(() => g.板.文 === 前2 + '\n新しい端末で書いた'), g.板);
    見る(N + '最初の端末にも5秒ほどで届く', await まで(async () => await 字(p) === g.板.文, 15000), await 字(p));
    // 開けているだけの時に 門へ聞く数
    const 書0 = g.書.length, 読0 = g.読, 印0 = g.印; await q.close(); await 待(11000); 見る(N + '開いているだけなら 書きこみ0・読み直し0・印は5秒に1回まで', g.書.length === 書0 && g.読 === 読0 && g.印 - 印0 <= 3, [g.書.length - 書0, g.読 - 読0, g.印 - 印0]);
    await p.evaluate(() => document.querySelector('.土台-ページ[data-ページ="仕事道具"] .wk-閉').click()); await 待(500); const 印1 = g.印; await 待(6500); 見る(N + '閉じていれば 印も見に行かない', g.印 === 印1);
    見る(N + 'まちがいなし', !t.誤.length && !二.誤.length, t.誤.concat(二.誤)); await t.c.close(); await 二.c.close(); await g.止める();
  }
  async function メ(名, w, h) {
    const N = 名 + ' 前のメモ: ', 前の紙 = [{ id: 'k3', 文: '歯医者の電話\n午後2時から', 時: Date.now() - 864e5 }, { id: 'k2', 文: '<b>絵</b>の案', 時: Date.now() - 2 * 864e5 }, { id: 'k1', 文: '長い' + 'なが'.repeat(200), 時: Date.now() - 3 * 864e5 }];
    const g = await 門('ボードの字'), t = await 端末(g, w, h, { 'チャットと声/書く/紙': 前の紙, 'チャットと声/開いた窓': ['書く'] }), p = await t.開く(), しまい = () => p.evaluate(() => localStorage.getItem('チャットと声/書く/紙')), 元 = await しまい();
    await p.evaluate(() => { if (!document.documentElement.hasAttribute('data-話す')) document.querySelector('.土台-灯').click(); }); await 待(600);
    見る(N + '左のメニューに メモは無く、ホワイトボードがある', await p.evaluate(() => { const a = [...document.querySelectorAll('.土台-左の品')].map(e => e.getAttribute('data-品')); return a.includes('仕事道具/ボード') && !a.includes('書く/書く'); }));
    見る(N + 'どこにも「メモ」のボタンや画面が残っていない', await p.evaluate(() => !document.querySelector('[data-品="書く/書く"],.土台-ページ[data-ページ="書く"]') && ![...document.querySelectorAll('button')].some(e => /^(🗒️?|📝)?\s*メモ$/.test(e.textContent.trim()))));
    await 板を開く(p); await まで(async () => await 字(p) === 'ボードの字'); await 写す(p, '板_' + 名 + '_5ボード'); await p.locator('.sd-ボードの下 [title="前のメモ・長い録音"]').click(); await 待(300); await 写す(p, '板_' + 名 + '_6前のメモ');
    見る(N + '🗒 から 前のメモが全部読める', await p.locator('.sd-前のメモ .部-行').count() === 3 && !await 紙(p).isVisible()); await p.locator('.sd-前のメモ .部-行').first().click(); 見る(N + '押すと全文が出る', await p.locator('.sd-前のメモの字').first().innerText() === 前の紙[0].文); await 待(200); await 写す(p, '板_' + 名 + '_7開いた');
    await 待(2200); 見る(N + '読んだだけでは ドキュメントに何も入らない', !g.書.length && g.板.文 === 'ボードの字', g.書); await p.locator('.sd-前のメモの中 button').first().click(); 見る(N + '「足す」を押した1枚だけ 下に入る', await まで(() => g.板.文 === 'ボードの字\n歯医者の電話\n午後2時から'), g.板); 見る(N + '同じ紙を続けて2回は押せない', await p.locator('.sd-前のメモの中 button').first().isDisabled());
    見る(N + '前のメモは1枚も変わっていない', await しまい() === 元); 見る(N + 'はみ出さない', await p.evaluate(() => { const e = document.querySelector('.sd-前のメモ'); return e.scrollWidth <= e.clientWidth + 1; }));
    await p.locator('.sd-前のメモ button', { hasText: '長い録音' }).click(); await 待(600); 見る(N + '長い録音・前の録音も ここから開く', await p.evaluate(() => { const e = document.querySelector('.土台-ページ[data-ページ="メモ"]'); return !!e && !e.hidden; })); await p.evaluate(() => document.querySelector('.土台-ページ[data-ページ="メモ"] .wk-閉').click()); await 待(400);
    await 板を開く(p); 見る(N + '開き直すと ボードの紙から始まる', await 紙(p).isVisible());
    // 雑談のお願い（メモに足す）は ボードへ。ボードを閉じていても
    await p.evaluate(() => document.querySelector('.土台-ページ[data-ページ="仕事道具"] .wk-閉').click()); await 待(400); await p.evaluate(() => window.__足す('雑談で頼んだメモ')); 見る(N + '雑談のお願いのメモは ホワイトボードのいちばん下へ', await まで(() => /\n雑談で頼んだメモ$/.test(g.板.文)), g.板);
    見る(N + 'まちがいなし', !t.誤.length, t.誤); await t.c.close(); await g.止める();
  }
  // 合図を外から出せるように、雑談の部屋の塊だけ 口を1つ足して配る（試しの間だけ）
  const 元読み = fs.createReadStream; fs.createReadStream = f => /お願いの札\.js$/.test(f) ? require('stream').Readable.from([fs.readFileSync(f, 'utf8').replace("出す: ['メモに足す', '暦に入った'] }, function (道具) {", "出す: ['メモに足す', '暦に入った'] }, function (道具) { window.__足す = function (x) { 道具.掲示板.出す(道具.合図.メモに足す, { 文: x }); };")]) : 元読み(f);
  const 組 = { 圏, ぶ, メ }, 幅 = [['スマホ', 390, 800], ['小さい小窓', 330, 560], ['パソコン', 1280, 800]].filter(x => !process.env.HABA || x[0] === process.env.HABA), 選 = process.env.KUMI ? [process.env.KUMI] : Object.keys(組);
  for (const x of 幅) await Promise.all(選.map(k => 組[k](...x).catch(e => 見る(x[0] + ' ' + k + ' 止まった', false, String(e && e.stack || e).slice(0, 600)))));
  await b.close(); fs.rmSync(仮, { recursive: true, force: true }); console.log(だめ ? '❌ ' + だめ + 'つ だめ' : '✅ 全部通った'); process.exit(だめ ? 1 : 0);
})();
