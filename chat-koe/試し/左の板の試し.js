// チャットの左の木の板を ✏ で編集する試し（12-23 夜 けんじ「自分で編集できるようにしたいな。マスコットメニューみたいにさ」）。使い方:  NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/左の板の試し.js [写す先|-] [板|組]（書くとその組だけ。HABA=スマホ|小さい小窓|パソコン で幅も1つに）
// にせの門と にせの小窓の橋（メニューの試し.js と同じ形）。本物の宿・鍵・AI には触らない
require('./家なし.js'); // 音の元栓: 家をまだ覚えていない宿（前のまま鳴る）で見る
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] && process.argv[2] !== '-' ? process.argv[2] : '', 組 = process.argv[3] || '';
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.webmanifest': 'application/json' };
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補 === undefined ? '' : 補).slice(0, 900))); };
const 待 = ms => new Promise(f => setTimeout(f, ms));
const アプリ = p => 'intent://#Intent;package=' + p + ';S.browser_fallback_url=' + encodeURIComponent('https://play.google.com/store/apps/details?id=' + p) + ';end';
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
      let f = path.join(宿の根, 道); if (f.endsWith('/')) f += 'index.html';
      if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' });
      return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
    });
    const 開く = async () => { const p = await ctx.newPage(); p.誤 = []; p.setDefaultTimeout(8000); p.on('pageerror', e => p.誤.push(String(e).slice(0, 200))); await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(3500); return p; };
    return { ctx, 開く };
  }
  const メ = '.土台-メニュー', 板品 = p => p.evaluate(() => [...document.querySelectorAll('.土台-左の品')].map(e => e.getAttribute('data-品'))), 名 = p => p.evaluate(() => [...document.querySelectorAll('.土台-左の品 .土台-札の名')].map(e => e.textContent.replace(/\u200b/g, '')));
  const 写す = async (p, n) => { if (先) await p.screenshot({ path: path.join(先, '左の板_' + n + '.png') }); };
  const チャットへ = async p => { await p.evaluate(() => { if (!document.documentElement.hasAttribute('data-話す')) document.querySelector('.土台-灯').click(); }); await 待(700); await p.evaluate(() => { const m = [...document.querySelectorAll('.ch-頭の戻る')].find(e => e.offsetParent); if (m) m.click(); }); await 待(400); };
  /* 12-25: 縦メニューの下は「メニュー」。編集は マスコットメニューの ✏ → 🪵 左の板 */ const 筆 = async p => { await p.locator('.土台-左のメニュー').click(); await 待(600); await p.locator(メ + ' .mn-えらぶ').click(); await 待(200); await p.locator(メ + ' [data-タブ="左"]').click(); await 待(300); }, 中を押す = async (p, 鍵) => { await p.locator(メ + ' .mn-盤 .部-タイル[data-品="' + 鍵 + '"]').click(); await 待(200); }, 字で = async (p, 字) => { const 左か = 字 === '✔' && await p.evaluate(m => !!document.querySelector(m + ' [data-タブ="左"][aria-current]'), メ); await p.evaluate(([m, 字]) => { [...document.querySelectorAll(m + ' button')].find(e => e.textContent.trim().indexOf(字) >= 0).click(); }, [メ, 字]); await 待(200); if (左か) await 字で(p, '✕'); };
  const 並 = async (p, 鍵, 字) => { await p.evaluate(([m, k, 字]) => { const r = [...document.querySelectorAll(m + ' .mn-並び品')].find(e => e.getAttribute('data-品') === k); [...r.querySelectorAll('button')].find(e => e.textContent.trim() === 字).click(); }, [メ, 鍵, 字]); await 待(150); };
  const 初め = ['朝の作戦会議/朝の作戦会議', 'いっしょに書く/いっしょに書く', '仕事道具/ボード', '知識の書庫/知識の書庫'].join();
  const 形 = p => p.evaluate(() => { const g = s => { const e = document.querySelector(s); if (!e || !e.offsetParent) return null; const r = e.getBoundingClientRect(), t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return { 上: Math.round(r.top), 下: Math.round(r.bottom), 右: Math.round(r.right), 当: !!t && (e === t || e.contains(t)) }; }; const 中 = document.querySelector('.土台-左の中'); return { 棒: g('.土台-左棒'), 筆: g('.土台-左のメニュー'), 送れる: 中.scrollHeight > 中.clientHeight + 1, 横: 中.scrollWidth <= 中.clientWidth + 1 }; });
  for (const [幅名, 大きさ, 小窓] of [['スマホ', { width: 390, height: 800 }, true], ['小さい小窓', { width: 300, height: 480 }, true], ['パソコン', { width: 1280, height: 800 }, false]].filter(x => 組 !== '組' && (!process.env.HABA || x[0] === process.env.HABA))) {
    const 門 = 門を作る();
    if (!小窓) { const ス = await 端末(門, true), s = await ス.開く(); await 待(1500); await チャットへ(s); await 筆(s); await 中を押す(s, '絵日記/絵日記'); await 中を押す(s, '絵日記/絵日記'); await 字で(s, 'もとに戻す'); await 字で(s, '✔'); await 待(2500); await ス.ctx.close(); } // 小窓が一度開くと 宿のメニューが1つに決まる
    const 一 = await 端末(門, 小窓, null, { 大きさ }), p = await 一.開く(); await チャットへ(p); let v = await 板品(p), k = await 形(p);
    見る(幅名 + ' 初めの並び: 朝の一枚・いっしょに作る・ホワイトボード・書庫', v.join() === 初め, [v, await 名(p)]); 見る(幅名 + ' 「メニュー」がいちばん下にある・押せる', k.筆 && k.筆.当 && k.筆.下 <= k.棒.下 && k.棒.下 - k.筆.下 < 16, k); await 写す(p, 幅名 + '_1初め');
    await 筆(p); let m = await p.evaluate(m => { const e = document.querySelector(m), r = e.getBoundingClientRect(), t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return { 見: !e.hidden && e.contains(t), 札: [...e.querySelectorAll('.mn-頭 [data-タブ]')].map(x => x.getAttribute('data-タブ')).join(), 星: [...e.querySelectorAll('.mn-盤 .部-タイル[data-星="1"]')].map(x => x.getAttribute('data-品')), 名欄: !!(e.querySelector('.mn-名欄') || {}).offsetParent, 出ない: r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight }; }, メ); await 写す(p, 幅名 + '_2編集');
    見る(幅名 + ' ✏ → 🪵 左の板 で編集が開く（今ある4つに印）・ほかの札も並ぶ', m.見 && m.札 === 'よく使う,アプリ,設定,左' && m.星.slice().sort().join() === 初め.split(',').sort().join() && !m.名欄 && m.出ない, m);
    await 中を押す(p, '仕事道具/ボード'); await 中を押す(p, '絵日記/絵日記'); v = await 板品(p); 見る(幅名 + ' 押すと その場で 外れる・出る', !v.includes('仕事道具/ボード') && v[v.length - 1] === '絵日記/絵日記' && v.length === 4, v);
    await 字で(p, '↕ 並び順をかえる'); await 並(p, '絵日記/絵日記', '▲'); await 並(p, '絵日記/絵日記', '▲'); v = await 板品(p); 見る(幅名 + ' 並び順をかえられる', v.join() === '朝の作戦会議/朝の作戦会議,絵日記/絵日記,いっしょに書く/いっしょに書く,知識の書庫/知識の書庫', v); const 決めた = v.join(); await 写す(p, 幅名 + '_3並び');
    await 字で(p, '✔'); 見る(幅名 + ' ✔ → ✕ で閉じて 板はそのまま', await p.evaluate(m => document.querySelector(m).hidden, メ) && (await 板品(p)).join() === 決めた); await 待(1500);
    // 押す: 窓が前に出て、‹ で一覧へ
    await p.locator('.土台-左の品[data-品="絵日記/絵日記"]').click(); await 待(1100); const 窓 = await p.evaluate(() => { const e = document.querySelector('.土台-ページ[data-ページ="絵日記"]'); if (!e || e.hidden || !e.offsetParent) return null; const r = e.getBoundingClientRect(); return e.contains(document.elementFromPoint(r.left + r.width / 2, r.top + 90)); }); await 写す(p, 幅名 + '_4開く'); 見る(幅名 + ' 足した品も 板から開いて前に出る', 窓 === true, 窓);
    await p.evaluate(() => { const b = [...document.querySelectorAll('.土台-ページ[data-ページ="絵日記"] .wk-戻る')].find(e => e.offsetParent); if (b) b.click(); }); await 待(900); 見る(幅名 + ' ‹ で チャットの一覧へもどる', await p.evaluate(() => document.documentElement.hasAttribute('data-話す') && !!document.querySelector('.ch-部屋一覧').offsetParent));
    // 縦メニューの「メニュー」= マスコットメニューそのもの
    { const 部屋の名 = () => p.evaluate(() => { const d = document.querySelector('.ch-duet'); return [document.documentElement.hasAttribute('data-話す'), d.getAttribute('data-見る'), d.getAttribute('data-外')].join(); }), 前 = await 部屋の名(); await p.locator('.土台-左のメニュー').click(); await 待(700); const あ = await p.evaluate(m => { const e = document.querySelector(m), r = e.getBoundingClientRect(), t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return { 数: document.querySelectorAll(m).length, 前: !e.hidden && e.contains(t), 札: [...e.querySelectorAll('.mn-頭 [data-タブ]')].map(x => x.getAttribute('data-タブ')).join(), 並: !e.querySelector('[data-えらぶ]'), 収: r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight }; }, メ); await 写す(p, 幅名 + '_4bメニュー'); 見る(幅名 + ' 縦メニューの「メニュー」→ マスコットメニューが開く（1つの同じ物・ふだんの札3つ）', あ.数 === 1 && あ.前 && あ.札 === 'よく使う,アプリ,設定' && あ.並 && あ.収, あ);
      await 字で(p, '✕'); await 待(400); 見る(幅名 + ' ✕ で閉じると チャットの元の所', await 部屋の名() === 前 && await p.evaluate(m => document.querySelector(m).hidden, メ), [前, await 部屋の名()]);
      await p.locator('.土台-左のメニュー').click(); await 待(700); await p.locator(メ + ' .mn-盤 [data-品="絵日記/絵日記"]').click(); await 待(1300); const い = await p.evaluate(() => { const e = document.querySelector('.土台-ページ[data-ページ="絵日記"]'); if (!e || e.hidden || !e.offsetParent) return false; const r = e.getBoundingClientRect(); return e.contains(document.elementFromPoint(r.left + r.width / 2, r.top + 90)); }); 見る(幅名 + ' そのメニューから開いた窓は チャットに隠れない', い, い); await p.locator('.土台-ページ[data-ページ="絵日記"] .wk-戻る').click(); await 待(900); 見る(幅名 + ' その窓の ‹ で チャットの元の所へ', await 部屋の名() === 前 && await p.evaluate(m => document.querySelector(m).hidden, メ), [前, await 部屋の名()]);
      if (await p.evaluate(() => typeof window.__ykBack1 === 'function')) { await p.locator('.土台-左のメニュー').click(); await 待(700); await p.evaluate(() => __ykBack1()); await 待(500); 見る(幅名 + ' スマホの戻る → メニューだけ閉じて チャットは元の所', await 部屋の名() === 前 && await p.evaluate(m => document.querySelector(m).hidden, メ), await 部屋の名()); } }
    // マスコットメニューは そのまま
    await p.evaluate(() => { document.querySelector('.土台-話す閉').click(); }); await 待(500); await p.evaluate(() => document.querySelector('.土台-三').click()); await 待(700); m = await p.evaluate(m => [...document.querySelectorAll(m + ' .mn-頭 [data-タブ]')].map(x => x.getAttribute('data-タブ')).join(), メ); 見る(幅名 + ' マスコットメニューの札は 3つのまま', m === 'よく使う,アプリ,設定', m); await 字で(p, '✕'); await 待(1200);
    // 開き直し・別の端末
    await p.reload(); await 待(3500); await チャットへ(p); 見る(幅名 + ' 開き直しても 同じ', (await 板品(p)).join() === 決めた, await 板品(p)); 見る(幅名 + ' 門には 左の板だけの鍵で入る（ひとつ には混ざらない）', !!門.共['揃え:メニュー/左の板'] && !JSON.stringify(門.共['揃え:メニュー/ひとつ']).includes('左の板'), Object.keys(門.共));
    const 二 = await 端末(門, !小窓), q = await 二.開く(); await 待(1500); await チャットへ(q); 見る(幅名 + ' 別の端末（' + (小窓 ? 'パソコン' : 'スマホ') + '）も 同じ並び', (await 板品(q)).join() === 決めた, await 板品(q));
    await 筆(q); await 中を押す(q, '家計簿/家計簿'); await 字で(q, '✔'); await 待(2500); await p.evaluate(() => { Object.defineProperty(document, 'hidden', { value: false, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); }); await 待(1000); await p.reload(); await 待(3500); await チャットへ(p); 見る(幅名 + ' 別の端末の直しが こちらにも来る', (await 板品(p)).join() === 決めた + ',家計簿/家計簿', await 板品(p));
    // 古い版の宿が ひとつ を書いても 左の板は消えない
    { const x = JSON.parse(JSON.stringify(門.共['揃え:メニュー/ひとつ'])); x.時 = Date.now() + 1000; x.値.札[0].名前 = '古い版'; 門.共['揃え:メニュー/ひとつ'] = x; await p.reload(); await 待(4000); await チャットへ(p); 見る(幅名 + ' 前の版の端末がメニューを直しても 左の板は残る', (await 板品(p)).join() === 決めた + ',家計簿/家計簿', await 板品(p)); }
    // 全部出す: 縦に送れる・✏ はいつも見える
    await 筆(p); const 全 = await p.evaluate(m => [...document.querySelectorAll(m + ' .mn-盤 .部-タイル[data-星="0"]')].map(e => e.getAttribute('data-品')), メ); for (const x of 全.slice(0, 16)) { await p.evaluate(([m, k]) => document.querySelector(m + ' .mn-盤 .部-タイル[data-品="' + k + '"]').click(), [メ, x]); await 待(40); } await 字で(p, '✔'); k = await 形(p); await 写す(p, 幅名 + '_5多い');
    const 末 = p.locator('.土台-左の品').last(); await 末.scrollIntoViewIfNeeded(); const 末見 = await 末.evaluate(e => { const r = e.getBoundingClientRect(), t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return e === t || e.contains(t); }); 見る(幅名 + ' 多く入れても 縦に送れて、いちばん下まで押せる・「メニュー」は隠れない', k.送れる && k.横 && k.筆.当 && 末見, [k, 末見]);
    // 全部外す → ✏ は残る → もとに戻す
    await 筆(p); for (let n = 0; n < 60; n++) { const あ = await p.evaluate(m => { const e = document.querySelector(m + ' .mn-盤 .部-タイル[data-星="1"]'); if (e) e.click(); return !!e; }, メ); if (!あ) break; await 待(30); } await 字で(p, '✔'); k = await 形(p); 見る(幅名 + ' 全部外しても「メニュー」は残る', !(await 板品(p)).length && k.筆 && k.筆.当, [await 板品(p), k]); await 写す(p, 幅名 + '_6空');
    await 筆(p); await 字で(p, 'もとに戻す'); await 字で(p, '✔'); 見る(幅名 + ' ↺ もとに戻す で 初めの4つへ', (await 板品(p)).join() === 初め, await 板品(p));
    // スマホのアプリを開くボタン: スマホでは出て、パソコンでは隠れる
    if (小窓) { await 筆(p); await 字で(p, '🔗 自分のボタン'); await p.evaluate(m => [...document.querySelectorAll(m + ' .mn-自分 .mn-行 button')].find(e => e.textContent.trim() === '📱 アプリ').click(), メ); await 待(200); await p.evaluate(m => { const b = [...document.querySelectorAll(m + ' button')].find(e => /入っているアプリから選ぶ/.test(e.textContent)); if (b) b.click(); }, メ); await 待(500); await p.evaluate(() => { const b = [...document.querySelectorAll('button')].find(e => /べつのアプリ/.test(e.textContent) && e.offsetParent); if (b) b.click(); }); await 待(300); await p.evaluate(m => { const b = [...document.querySelectorAll(m + ' button')].find(e => /^(足す|＋ 足す|できた|しまう)/.test(e.textContent.trim())); if (b) b.click(); }, メ); await 待(400); await 写す(p, 幅名 + '_7アプリ');
      await 字で(p, '← ボタンの一覧へもどる'); const 自 = await p.evaluate(m => (document.querySelector(m + ' .mn-盤 .部-タイル[data-品^="自分/"]') || { getAttribute: () => '' }).getAttribute('data-品'), メ); if (自) { if (!(await 板品(p)).includes(自)) await 中を押す(p, 自); await 字で(p, '✔'); await 待(2500); const あ = (await 板品(p)).includes(自), 絵 = await p.evaluate(k => !!document.querySelector('.土台-左の品[data-品="' + k + '"] img'), 自); await 写す(p, 幅名 + '_8アプリの絵'); await q.reload(); await 待(4000); await チャットへ(q); 見る(幅名 + ' アプリのボタンは スマホには絵で出て、パソコンでは隠れる', あ && 絵 && !(await 板品(q)).includes(自), [自, あ, 絵, await 板品(q)]); } else 見る(幅名 + ' アプリのボタンを足せる', false, '足せない'); }
    見る(幅名 + ' まちがいなし・⚠ 配線 なし', !p.誤.length && !q.誤.length && !(await p.evaluate(() => /⚠ 配線/.test(document.body.innerText))), [p.誤, q.誤]); await 一.ctx.close(); await 二.ctx.close();
  }
  // 🗂 グループ: 左だけのグループ・マスコットメニューのグループを左にも置く
  for (const [幅名, 大きさ, 小窓] of [['スマホ', { width: 390, height: 800 }, true], ['小さい小窓', { width: 300, height: 480 }, true], ['パソコン', { width: 1280, height: 800 }, false]].filter(x => 組 !== '板' && (!process.env.HABA || x[0] === process.env.HABA))) {
    const 門 = 門を作る(), 時 = 1000, よく = ['絵日記/絵日記', '家計簿/家計簿', '自分/bapp', '自分/blink', '土台/ホーム'];
    門.共 = { '揃え:メニュー/ひとつ': { 時, 値: { 版: 1, 札: [{ 種: 'よく使う', 名前: 'けんじ用', 絵: '🍺', 印: よく }, { 種: 'アプリ', 印: null }, { 種: '設定', 印: null }], 自分: [{ id: 'bapp', 名前: 'LINE', リンク: アプリ('jp.naver.line.android'), 種: 'アプリ' }, { id: 'blink', 名前: 'ブログ', リンク: 'https://example.com/', 種: 'リンク', 絵: '📚' }], 見た: null } }, '揃え:メニュー/グループ': { 時, 値: { 版: 1, 組: [{ id: 'gm', 札: 'よく使う', 名前: '毎日', 中: ['絵日記/絵日記', '家計簿/家計簿'] }, { id: 'ga', 札: 'よく使う', 名前: '連絡', 中: ['自分/bapp'] }] } } };
    const 一 = await 端末(門, 小窓, null, { 大きさ }), p = await 一.開く(); await 待(1500); await チャットへ(p); const 左印 = () => ((門.共['揃え:メニュー/左の板'] || {}).値 || {}).印 || [], 組々 = () => 門.共['揃え:メニュー/グループ'].値.組;
    見る(幅名 + ' 組 何もしなければ 左の板は前のまま', (await 板品(p)).join() === 初め, await 板品(p));
    await 筆(p); const 星 = await p.evaluate(m => [...document.querySelectorAll(m + ' .mn-盤 .部-タイル[data-品^="グループ/"]')].map(e => e.getAttribute('data-品') + e.getAttribute('data-星')), メ); 見る(幅名 + ' 組 編集に マスコットメニューのグループが並ぶ（パソコンでは アプリだけの物は出ない）', 星.join() === (小窓 ? 'グループ/gm0,グループ/ga0' : 'グループ/gm0'), 星); await 写す(p, 幅名 + '_組1編集');
    await 中を押す(p, 'グループ/gm'); let v = await 板品(p); 見る(幅名 + ' 組 押すと 左の板にも出る', v.join() === 初め + ',グループ/gm', v);
    // 左だけのグループ
    await 字で(p, '🗂 グループに分ける'); await 中を押す(p, '仕事道具/ボード'); await 中を押す(p, '知識の書庫/知識の書庫'); await p.evaluate(m => document.querySelector(m + ' .mn-組にする').click(), メ); await 待(300); await p.fill(メ + ' .mn-組の名', '書き物'); await 字で(p, '✔'); await 待(1800); v = await 板品(p); await 写す(p, 幅名 + '_組2板');
    見る(幅名 + ' 組 左だけのグループを作れる・並びは同じ所', v.length === 4 && v[0] === '朝の作戦会議/朝の作戦会議' && v[1] === 'いっしょに書く/いっしょに書く' && /^グループ\/g/.test(v[2]) && v[3] === 'グループ/gm', v); 見る(幅名 + ' 組 門の左の並びに 全部のボタンが残る', 左印().slice().sort().join() === 初め.split(',').concat('グループ/gm').sort().join() && 組々().length === 3, [左印(), 組々()]);
    const 印形 = await p.evaluate(() => [...document.querySelectorAll('.土台-左の品[data-品^="グループ/"]')].map(e => { const a = e.querySelector('[data-面="後ろ"]').getBoundingClientRect(), b = e.querySelector('[data-面="手前"]').getBoundingClientRect(), q = document.querySelector('.土台-左の品').getBoundingClientRect(), r = e.getBoundingClientRect(), z = e.querySelector('.土台-札の名').getBoundingClientRect(); return b.left > a.left && b.left < a.right && b.top > a.top && b.top < a.bottom && b.bottom <= z.top + 2 && Math.abs(r.width - q.width) < 1; })); 見る(幅名 + ' 組 印は2つの絵がずれて被る・ほかのボタンと同じ幅', 印形.join() === 'true,true', 印形);
    // 押すとその場で開く・外で閉じる・中の品は 板から開いて ‹ で戻る
    const 札 = () => p.evaluate(() => { const x = document.querySelector('.部-組の札'); if (!x) return null; const r = x.getBoundingClientRect(), t = document.elementFromPoint(r.left + r.width / 2, r.top + 14); return { 名: x.querySelector('.部-組の名').textContent, 品: [...x.querySelectorAll('[data-品]')].map(e => e.getAttribute('data-品')), 収: r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight, 前: x.contains(t) }; });
    await p.locator('.土台-左の品[data-品="グループ/gm"]').click(); await 待(500); let k = await 札(); await 写す(p, 幅名 + '_組3開く'); 見る(幅名 + ' 組 押すとその場で開く・画面に収まって いちばん前', k && k.名 === '毎日' && k.品.join() === '絵日記/絵日記,家計簿/家計簿' && k.収 && k.前, k);
    await p.evaluate(() => document.querySelector('.部-組の幕').click()); await 待(200); 見る(幅名 + ' 組 外を押すと閉じて、板はそのまま', !(await 札()) && await p.evaluate(() => document.documentElement.hasAttribute('data-話す')));
    await p.locator('.土台-左の品[data-品="グループ/gm"]').click(); await 待(500); await p.locator('.部-組の札 [data-品="絵日記/絵日記"]').click(); await 待(1100); const 窓 = await p.evaluate(() => { const e = document.querySelector('.土台-ページ[data-ページ="絵日記"]'); if (!e || e.hidden || !e.offsetParent) return null; const r = e.getBoundingClientRect(); return e.contains(document.elementFromPoint(r.left + r.width / 2, r.top + 90)); }); 見る(幅名 + ' 組 中の品が 板から開いて前に出る', 窓 === true && !(await 札()), 窓);
    await p.evaluate(() => { const b = [...document.querySelectorAll('.土台-ページ[data-ページ="絵日記"] .wk-戻る')].find(e => e.offsetParent); if (b) b.click(); }); await 待(900); 見る(幅名 + ' 組 ‹ で チャットの一覧へもどる', await p.evaluate(() => document.documentElement.hasAttribute('data-話す') && !!document.querySelector('.ch-部屋一覧').offsetParent));
    // 同じグループ: 別の端末のマスコットメニューで名前を変える → 左の板も変わる
    const 二 = await 端末(門, !小窓), q = await 二.開く(); await 待(1500); await チャットへ(q); 見る(幅名 + ' 組 別の端末の左の板も 同じ', (await 板品(q)).join() === v.join(), await 板品(q)); await q.evaluate(() => document.querySelector('.土台-話す閉').click()); await 待(500);
    await q.evaluate(() => document.querySelector('.土台-三').click()); await 待(700); await 字で(q, '✏'); await 字で(q, '🗂 グループに分ける'); await 中を押す(q, 'グループ/gm'); await q.fill(メ + ' .mn-組の名', '日課'); await 字で(q, '✔'); await 字で(q, '✕'); await 待(2500);
    await p.reload(); await 待(4500); await チャットへ(p); const 名々 = await 名(p); 見る(幅名 + ' 組 マスコットメニューで名前を変えると 左も変わる（同じグループ）', 名々.includes('日課') && 名々.includes('書き物'), 名々);
    // マスコットメニューの札には 左のグループは出ない
    await p.evaluate(() => document.querySelector('.土台-話す閉').click()); await 待(500); await p.evaluate(() => document.querySelector('.土台-三').click()); await 待(700); const 主 = await p.evaluate(m => [...document.querySelectorAll(m + ' .mn-盤 [data-品]')].map(e => e.getAttribute('data-品')), メ); 見る(幅名 + ' 組 マスコットメニューの並びは そのまま', 主.slice(0, 3).join() === (小窓 ? 'グループ/gm,グループ/ga,自分/blink' : 'グループ/gm,自分/blink,土台/ホーム'), 主);
    // とく → どちらにもボタンが残る
    await 字で(p, '✏'); await 字で(p, '🗂 グループに分ける'); await 中を押す(p, 'グループ/gm'); await 字で(p, 'グループをとく'); await 字で(p, '✔'); await 字で(p, '✕'); await 待(1800); await チャットへ(p); v = await 板品(p); 見る(幅名 + ' 組 マスコットメニューの方でといても、左に中のボタンが残る', v.slice(-2).join() === '絵日記/絵日記,家計簿/家計簿' && v.length === 5 && 門.共['揃え:メニュー/ひとつ'].値.札[0].印.slice(0, 5).sort().join() === よく.slice().sort().join(), [v, 門.共['揃え:メニュー/ひとつ'].値.札[0].印]);
    await 筆(p); await 字で(p, 'もとに戻す'); await 字で(p, '✔'); await 待(1800); 見る(幅名 + ' 組 ↺ もとに戻す で 初めの4つ・ほかのグループは残る', (await 板品(p)).join() === 初め && 組々().map(g => g.id).join() === 'ga', [await 板品(p), 組々()]);
    見る(幅名 + ' 組 まちがいなし・⚠ 配線 なし', !p.誤.length && !q.誤.length && !(await p.evaluate(() => /⚠ 配線/.test(document.body.innerText))), [p.誤, q.誤]); await 一.ctx.close(); await 二.ctx.close();
  }
  await b.close(); console.log(落ち ? '❌ 落ちた ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.error('❌ 止まった', e); process.exit(1); });
