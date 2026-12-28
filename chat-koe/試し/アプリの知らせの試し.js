// 🔔 アプリの知らせの試し（12-23）。使い方:  NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/アプリの知らせの試し.js [写す先]
// 作り物の通知と、にせの小窓の橋だけ。本物の宿・スマホ・AI には触らない。
// ①許可がない → ②何も選んでいない → ③選ぶ → ④並ぶ・押すと開く → ⑤声はアプリの名前だけ・まとめて1回 → ⑥中身がどこにも出ていかない → ⑦外す → ⑧古い小窓・ブラウザで壊れない
require('./家なし.js'); // 音の元栓: 家をまだ覚えていない宿（前のまま鳴る）で見る
const fs = require('fs'), path = require('path'), { chromium } = require('playwright'), 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] || '';
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補 === undefined ? '' : 補).slice(0, 500))); };
const 秘 = 'ひみつの番号480213', メ = '.土台-メニュー';
const 橋 = 秘 => {
  if (window !== top) return; const K = 'aikotoba', 表 = { 'com.google.android.gm': 'Gmail', 'jp.co.crowdworks.androidapp': 'クラウドワークス', 'jp.naver.line.android': 'LINE', 'com.mihon.slack': '見本スラック' }; for (let i = 0; i < 30; i++) 表['jp.mihon.app' + i] = '見本アプリ ' + i;
  const 覚 = window.__橋 = { 許: false, 選: [], 開: [], 声: [], 行: [], ちがう鍵: false }, 鍵 = f => function (k) { if (k !== K) { 覚.ちがう鍵 = true; return ''; } return f.apply(null, [].slice.call(arguments, 1)); };
  const 絵 = p => { const c = document.createElement('canvas'); c.width = c.height = 96; const x = c.getContext('2d'); x.fillStyle = 'hsl(' + p.length * 47 % 360 + ',70%,45%)'; x.arc(48, 48, 46, 0, 7); x.fill(); return c.toDataURL('image/png'); };
  window.__届く = (pkg, title, text, 鳴らす) => { if (覚.選.includes(pkg)) 覚.行.unshift({ id: 'i' + 覚.行.length, pkg, app: 表[pkg], title, text, when: Date.now() }); else if (pkg !== 'jp.naver.line.android') return; window.__ykKita({ pkg, app: 表[pkg], 鳴らす: 鳴らす !== false }); };
  window.YadoKomado = { getSettings: () => '{}', getSetting: () => null, setSetting: () => true, close: () => true, openOutside: () => true, appIcon: 絵, appLabel: p => 表[p] || '', listApps: () => JSON.stringify(Object.keys(表).map(p => ({ label: 表[p], pkg: p }))),
    speak: (t, a, b, 印) => { 覚.声.push(t); setTimeout(() => window.__ykSpoke && window.__ykSpoke(印), 60); }, stopSpeak: () => true, openSettings: () => { 覚.情報 = true; return true; },
    notiState: 鍵(() => JSON.stringify({ allowed: 覚.許, apps: 覚.選.map(p => ({ pkg: p, label: 表[p] })) })), notiRead: 鍵(() => JSON.stringify(覚.行)), notiPick: 鍵(p => { 覚.選.push(p); return true; }), notiDrop: 鍵(p => { 覚.選 = 覚.選.filter(x => x !== p); 覚.行 = 覚.行.filter(x => x.pkg !== p); return true; }),
    notiClear: 鍵(() => { 覚.行 = []; return true; }), notiOpen: 鍵(id => { 覚.開.push(id); return true; }), lineAccess: 鍵(() => { 覚.許可を開いた = true; return true; }) }; window.__ykLineKey = K;
};
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  async function 開く(仕込み) {
    const ctx = await b.newContext({ viewport: { width: 390, height: 800 }, deviceScaleFactor: 2, serviceWorkers: 'block' }), p = await ctx.newPage(); p.誤 = []; p.出 = []; p.on('pageerror', e => p.誤.push(String(e).slice(0, 200))); p.on('console', m => p.出.push(m.text()));
    await ctx.route(/.*/, async r => { const q = r.request(), u = new URL(q.url()); p.出.push(q.url() + ' ' + (q.postData() || '')); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname); if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } }); if (道 === '/_kotae') return r.fulfill({ json: { 行々: [], 今: Date.now(), 値: {}, 答え: [], 帳: [] } }); if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } }); let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' }); return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' }); });
    if (仕込み) await ctx.addInitScript(仕込み, 秘); await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(3200); await 出す(p); return p;
  }
  const 出す = async p => { await p.evaluate(m => { if (document.querySelector(m).hidden) document.querySelector('.土台-三').click(); }, メ); await p.waitForTimeout(600); };
  const 押す = async (p, 字) => { const ok = await p.evaluate(([m, 字]) => { const x = [...document.querySelectorAll(m + ' button')].find(e => e.textContent.includes(字)); if (x) x.click(); return !!x; }, [メ, 字]); await p.waitForTimeout(250); return ok; };
  const 盤 = p => p.evaluate(m => document.querySelector(m + ' .mn-盤').textContent, メ), 写す = async (p, 名) => { if (先) await p.screenshot({ path: path.join(先, 名 + '.png') }); };
  const 鈴 = async p => { await p.evaluate(m => [...document.querySelectorAll(m + ' .mn-下 button')].find(e => /🔔|🔕/.test(e.textContent)).click(), メ); await p.waitForTimeout(300); };

  let p = await 開く(橋); const h = f => p.evaluate(f); await 鈴(p);
  見る('① 許可がない時は 案内とボタン', /許可がまだだよ/.test(await 盤(p))); await 写す(p, '知らせ1_許可'); await 押す(p, '許可の画面を開く'); 見る('① 許可の画面を開く が橋に届く', await h(() => __橋.許可を開いた === true)); await 押す(p, 'アプリ情報を開く'); 見る('① アプリ情報も', await h(() => __橋.情報 === true));
  await h(() => { __橋.許 = true; }); await 鈴(p); await 鈴(p); 見る('② はじめは何も選んでいない', /まだアプリを選んでいない/.test(await 盤(p)) && await h(() => __橋.選.length === 0)); await 写す(p, '知らせ2_まだ');
  await h(() => { __届く('com.google.android.gm', '選ぶ前', '選ぶ前の文'); }); await p.waitForTimeout(1900); 見る('② 選んでいないアプリは並ばない・声も出ない', !/選ぶ前/.test(await 盤(p)) && await h(() => !__橋.声.length));
  await 押す(p, '知らせるアプリを選ぶ'); let 行 = await h(() => [...document.querySelectorAll('.部-アプリの名')].map(e => e.textContent)); 見る('③ 同じ盤の中で一覧が出る・LINE は入れない', 行.length === 33 && !行.includes('LINE'), 行.length);
  await p.click('.部-アプリ[data-pkg="com.google.android.gm"]'); await p.click('.部-アプリ[data-pkg="jp.co.crowdworks.androidapp"]'); await p.click('.部-アプリ[data-pkg="com.mihon.slack"]'); await p.waitForTimeout(200); await 写す(p, '知らせ3_選ぶ');
  見る('③ 押すと足される・印が付く', await h(() => __橋.選.length === 3 && document.querySelector('.部-アプリ[data-pkg="com.mihon.slack"]').getAttribute('aria-pressed') === 'true')); await p.click('.部-アプリ[data-pkg="com.mihon.slack"]'); 見る('③ もう一度で外れる', await h(() => __橋.選.length === 2)); await p.click('.部-アプリ[data-pkg="com.mihon.slack"]');
  await 押す(p, 'にもどる'); 見る('④ 選んだ数が出る', /選ぶ（3）/.test(await 盤(p)));
  await p.evaluate(秘 => { __届く('com.google.android.gm', '見本 花子', 秘 + ' です'); __届く('com.google.android.gm', '見本 太郎', '2通目'); __届く('com.mihon.slack', '見本の部屋', '長い文。'.repeat(60)); }, 秘); await p.waitForTimeout(400); await h(() => __届く('jp.co.crowdworks.androidapp', '新しいお仕事', '見本の募集')); await p.waitForTimeout(300);
  let t = await 盤(p); 見る('④ 開いたままで並ぶ・副業は上', /480213/.test(t) && t.indexOf('新しいお仕事') < t.indexOf('見本 花子') && /💼 副業（1）/.test(t), t); await 写す(p, '知らせ4_並ぶ');
  await p.waitForTimeout(1600); let 声 = await h(() => __橋.声); 見る('⑤ まとめて1回・アプリの名前だけ', 声.length === 1 && 声[0] === 'Gmailと、ほか2つのアプリの通知が来てるよ', 声);
  await h(() => { __届く('com.google.android.gm', 'また', '続けて'); __届く('jp.naver.line.android', '', ''); }); await p.waitForTimeout(1900); 見る('⑤ 続けて来ても1分は言わない・LINE には手を出さない', await h(() => __橋.声.length === 1));
  await h(() => { const D = Date.now; Date.now = () => D() + 70000; __届く('com.mihon.slack', 'あ', 'い', false); }); await p.waitForTimeout(1800); 見る('⑤ マナーモードや出しっぱなし（鳴らす: false）は黙る', await h(() => __橋.声.length === 1)); await h(() => __届く('com.mihon.slack', 'う', 'え')); await p.waitForTimeout(1900); 声 = await h(() => __橋.声); 見る('⑤ 1つの時の言い方', 声[1] === '見本スラックの通知が来てるよ', 声);
  await 押す(p, '声: 入'); await h(() => { const D = Date.now; Date.now = () => D() + 70000; __届く('com.google.android.gm', 'お', 'か'); }); await p.waitForTimeout(1900); 見る('⑤ 声を切れる・🔕 になる', await h(() => __橋.声.length === 2) && await p.evaluate(m => /🔕/.test(document.querySelector(m + ' .mn-下').textContent), メ)); await 押す(p, '声: 切');
  await h(() => document.documentElement.setAttribute('data-軽く', '')); await p.waitForTimeout(200); 見る('軽くしている時も、選んだ札の地は金（字が読める）', await p.evaluate(m => /gradient/.test(getComputedStyle(document.querySelector(m + ' .mn-頭 .部-札[aria-current=page]')).backgroundImage), メ)); await 写す(p, '知らせ5_軽く'); await h(() => document.documentElement.removeAttribute('data-軽く'));
  見る('⑥ 声に中身が入らない', !(await h(() => __橋.声.join())).includes('480213')); 見る('⑥ 端末の覚えに中身が入らない', !(await h(() => JSON.stringify(Object.assign({}, localStorage)) + JSON.stringify(Object.assign({}, sessionStorage)))).match(/480213|見本 花子|com\.mihon/));
  await p.evaluate(m => [...document.querySelectorAll(m + ' .ak-行')].find(e => /480213/.test(e.textContent)).click(), メ); await p.waitForTimeout(500); 見る('④ 押すとその通知が開く・メニューは閉じる', await p.evaluate(m => __橋.開.length === 1 && document.querySelector(m).hidden, メ));
  await p.waitForTimeout(4000); 見る('⑥ 門へ出た手紙・画面の記録（console）にも中身がない', !p.出.some(x => /480213|花子|com\.mihon\.slack/.test(decodeURIComponent(x.replace(/%(?![0-9a-f]{2})/gi, '%25')))), p.出.filter(x => /480213|花子/.test(x)).slice(0, 2));
  await 出す(p); if (!/選ぶ（3）/.test(await 盤(p))) await 鈴(p); await 押す(p, '選ぶ（3）'); 見る('⑦ 選んである物が上に来る', (await h(() => [...document.querySelectorAll('.部-アプリ')].slice(0, 3).every(e => e.getAttribute('aria-pressed') === 'true')))); await p.click('.部-アプリ[data-pkg="com.google.android.gm"]'); await 押す(p, 'にもどる'); t = await 盤(p); 見る('⑦ 外すと、そのアプリの分が消える', !/480213/.test(t) && /見本の部屋/.test(t), t);
  await 押す(p, '一覧を空にする'); 見る('⑦ 空にできる', /まだ何も届いていない/.test(await 盤(p))); 見る('合言葉をまちがえていない', !(await h(() => __橋.ちがう鍵))); 見る('まちがいなし', !p.誤.length, p.誤); 見る('配線の警告なし', !(await p.evaluate(() => /⚠ 配線/.test(document.body.innerText)))); await p.context().close();

  p = await 開く(() => { window.YadoKomado = { getSettings: () => '{}', getSetting: () => null, setSetting: () => true, notiList: () => '[]', notiAllowed: () => false, openSettings: () => true }; }); await 鈴(p); 見る('⑧ 古い小窓: 新しくしてね と出る', /小窓を新しくしてね/.test(await 盤(p)) && !p.誤.length, [await 盤(p), p.誤]); await 写す(p, '知らせ8_古い'); await p.context().close();
  p = await 開く(null); await 鈴(p); 見る('⑧ ブラウザ: スマホの小窓で と出る', /スマホの小窓アプリの中だけ/.test(await 盤(p)) && !p.誤.length, [await 盤(p), p.誤]); await p.context().close();
  await b.close(); console.log(落ち ? '❌ ' + 落ち + ' 件 落ちた' : '✅ アプリの知らせ 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.log('❌ 試しが止まった', e); process.exit(1); });
