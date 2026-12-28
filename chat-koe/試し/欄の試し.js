// 打てない・選べない欄が無いか（12-25 ケンジ「入力欄が打てないとかプルダウン選べないページがある。100の目標の日付指定」）
// 使い方: NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/欄の試し.js [宿の置き場か -] [写す先 か パソコン|スマホ|小窓|小さい小窓]（姿1つで 2〜4分）
// ・見本の宿で、メニューの品を1つずつ開き、見えている欄を全部さわる: 字の欄＝1字ずつ打って全部入るか・日付と時間＝打てるか（パソコン）・小窓では 選び・日付・時間の板が出て、選んだ値が入るか
// ・100の目標: 開く → 日付を選ぶ → 読み直しても残る。小窓の 確かめ（はい／やめる）。見たい物が出るまで押す道は 奥 に書く
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const 姿名 = ['パソコン', 'スマホ', '小窓', '小さい小窓'], 引 = process.argv.slice(2), だけ = process.env.HABA || 引.find(x => 姿名.includes(x)) || '', 根 = path.resolve(引[0] && 引[0] !== '-' ? 引[0] : path.join(__dirname, '..', '..')), 先 = 姿名.includes(引[1]) ? '' : 引[1] || '';
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.webmanifest': 'application/json' };
const 鯖 = http.createServer((q, s) => { let f = path.join(根, decodeURIComponent(q.url.split('?')[0])); if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); if (!fs.existsSync(f)) { s.statusCode = 404; return s.end(); } s.setHeader('Content-Type', 型[path.extname(f)] || 'application/octet-stream'); s.end(fs.readFileSync(f)); });
let 落ち = 0, 数 = {}; const 見る = (n, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + n + (ok ? '' : ' ← ' + JSON.stringify(補 === undefined ? '' : 補).slice(0, 400))); };
const 橋 = () => { window.YadoKomado = { getSettings: () => '{}', getSetting: () => null, setSetting: () => true, notiList: () => '[]', notiAllowed: () => false, close: () => true, openOutside: () => true, openChrome: () => true }; window.confirm = () => { window.__端末の確かめ = 1; return false; }; window.prompt = () => { window.__端末の確かめ = 1; return null; }; }; // 本物の小窓の WebView と同じく、端末の確かめは出ずに「いいえ」になる
const 手 = () => { // 影の箱の中まで見る手
  const 深 = (r, s) => [...r.querySelectorAll(s)].concat([...r.querySelectorAll('*')].filter(e => e.shadowRoot).flatMap(e => 深(e.shadowRoot, s)));
  window.__深 = s => 深(document, s); window.__見え = s => __深(s).filter(e => { const r = e.getBoundingClientRect(); return r.width > 8 && r.height > 8 && e.checkVisibility && e.checkVisibility({ visibilityProperty: true, opacityProperty: true }); });
  window.__今 = () => { let a = document.activeElement; while (a && a.shadowRoot && a.shadowRoot.activeElement) a = a.shadowRoot.activeElement; return a; };
  window.__上 = (x, y) => { let e = document.elementFromPoint(x, y); while (e && e.shadowRoot) { const n = e.shadowRoot.elementFromPoint(x, y); if (!n || n === e) break; e = n; } return e; };
  window.__名 = e => (e.getAttribute('data-f') || e.getAttribute('aria-label') || e.placeholder || e.name || (e.labels && e.labels[0] && e.labels[0].textContent) || e.className || '?').trim().slice(0, 24);
};
const 欄の字 = 'input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=file]):not([type=color]):not([type=button]):not([type=submit]):not([type=hidden]), textarea, [contenteditable=true], select';
let 日付の字 = '20310827', 開く印 = false; /* この Chrome で、開いた選びに :open が付くか（付かない機械では、同じ選びへ入り直せたかだけを見る） */ const 待 = ms => new Promise(f => setTimeout(f, ms));
// メニューの品 → そこから欄が出るまで押す物（影の箱の中も。字か [属] で）
const 奥 = {
  '100の目標': [['[data-act=name]'], ['[data-act=addopen]'], ['[data-act=gear]']],
  '占い': [['[data-fort-go], button', /名簿|だれを占う|はじめる|人を足す|登録/]],
  '予定': [['.sd-暦の足す']], '仕事': [['.sd-暦の足す']], '株': [['button', /^注文$|🛒/]], 'BGM': []
};
async function 押す(p, x, y, 指) { if (指) await p.touchscreen.tap(x, y); else await p.mouse.click(x, y); await 待(指 ? 260 : 140); }
async function 所(h) {
  let q; for (const 寄 of ['center', 'start', 'end', 'center']) { // お知らせの字や下の帯がかぶっていたら、送る所を変えて見る
    await h.evaluate(async (e, 寄) => { const 板 = e.closest('.土台-話す'); if (板) await Promise.race([Promise.all(板.getAnimations().map(a => a.finished.catch(() => { }))), new Promise(f => setTimeout(f, 1500))]); e.style.scrollMarginTop = '60px'; e.scrollIntoView({ block: 寄, inline: 'nearest' }); }, 寄); await 待(60); // 帯が すべり上がる途中は測らない・窓の頭の下に寄せる
    q = await h.evaluate(e => { const r = e.getBoundingClientRect(), x = r.left + Math.min(r.width / 2, 60), y = r.top + Math.min(r.height / 2, 40), t = __上(x, y), 窓 = n => { while (n) { const w = n.closest && n.closest('[data-窓], .土台-話す, .土台-メニュー'); if (w) return w; n = n.getRootNode().host; } return null; }; return { x, y, 当: !!t && (t === e || e.contains(t)), 別: !!t && 窓(t) !== 窓(e) && !!窓(t), 上: t ? t.tagName + '.' + t.className : '', 型: e.tagName === 'SELECT' ? 'select' : e.type || 'ce', 名: __名(e), 使: !e.disabled && !e.readOnly, 生: e.isConnected }; });
    if (q.当 || q.別) return q; if (/知らせ/.test(q.上)) await 待(1500);
  } return q;
}
async function 欄を見る(p, 頁, 姿, 済, 小窓) { const 指か = 姿 !== 'パソコン';
  await p.evaluate(() => { const 地 = document.querySelector('.部-選びの地'); if (地) { document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); } if (document.querySelector('.部-選びの地')) { document.querySelectorAll('.部-選びの地,.部-選び').forEach(e => e.remove()); } }); // 「何を作る？」の札が前に出ていたら しまう
  const hs = await p.evaluateHandle(s => __見え(s), 欄の字), n = await hs.evaluate(a => a.length);
  for (let i = 0; i < n; i++) {
    const h = await hs.evaluateHandle((a, i) => a[i], i); if (!await h.evaluate(e => e.isConnected)) continue;
    const s = await 所(h), k = 頁 + '/' + s.型 + '/' + s.名; if (済.has(k) || !s.使 || s.別) continue; /* 別 = ほかの窓の後ろにいる欄（その窓を開いた時に見る） */ 済.add(k); 数[姿] = (数[姿] || 0) + 1;
    const だめ = w => 見る(姿 + ' ' + k, false, w);
    if (!s.当) { だめ('押しても届かない: 上に ' + s.上 + '（' + Math.round(s.x) + ',' + Math.round(s.y) + '）'); continue; }
    if (/^(select|date|time)$/.test(s.型)) {
      if (小窓) {
        await 押す(p, s.x, s.y, true); const 板 = await p.evaluate(() => { const b = document.querySelector('.土台-選ぶ板'); return b && b.getBoundingClientRect().height > 50; }); if (!板) { だめ('板が出ない'); continue; }
        await p.evaluate(() => document.querySelector('.土台-選ぶ板').click()); if (await p.evaluate(() => !!document.querySelector('.土台-選ぶ板'))) だめ('板がしまえない');
      } else if (s.型 === 'select') {
await p.evaluate(() => { window.__止 = null; window.addEventListener('mousedown', ev => { window.__止 = ev.defaultPrevented; }, { once: true }); }); await 押す(p, s.x, s.y, 指か); if (!指か && await p.evaluate(() => window.__止) !== false) だめ('押しても一覧が開かない（止められた）'); if (await h.evaluate(e => e.isConnected)) 開く印 = 開く印 || await h.evaluate(e => { try { return e.matches(':open'); } catch (x) { return false; } }); else { await 待(700); const 開 = await p.evaluate(([名, 印]) => { const a = __今(); let o = null; try { o = a.matches(':open'); } catch (e) { } return { ok: !!a && a.tagName === 'SELECT' && __名(a) === 名 && (o !== false || !印), 今: a && a.tagName + '/' + (a.shadowRoot ? '器' : __名(a)), 開: o, 押: !!navigator.userActivation && navigator.userActivation.isActive }; }, [s.名, 開く印]); if (!開.ok) だめ(['押すと欄が消えて、一覧も開かない', 開]); } await p.keyboard.press('Escape');
      } else {
        if (指か) continue; // スマホの Chrome は端末の板が出る（ここでは見えない）
        const 前 = await h.evaluate(e => e.value); await 押す(p, s.x - Math.min(40, s.x / 4), s.y); await h.evaluate(e => { if (__今() !== e) e.focus(); });
        const 字 = s.型 === 'date' ? 日付の字 : '0713'; for (const c of 字) { await p.keyboard.type(c); await 待(25); }
        const v = await h.evaluate(e => [e.value, e.isConnected, __今() === e]); if (!/2031|07:13|08-27|31/.test(v[0]) || !v[1] || !v[2]) だめ(['打っても入らない', 前, v]);
        await p.keyboard.press('Escape'); await h.evaluate((e, 前) => { e.value = 前; }, 前);
      }
      continue;
    }
    await 押す(p, s.x, s.y, 小窓); const 字 = s.型 === 'number' ? '12' : s.型 === 'url' ? 'abc' : 'あい1';
    if (!await h.evaluate(e => { const a = __今(); return a === e || (a && a.tagName === 'TEXTAREA') || (a && a.tagName === 'INPUT'); })) { だめ('押しても目が入らない'); continue; }
    const 長 = await h.evaluate(e => (e.value === undefined ? e.textContent : e.value).length);
    for (const c of 字) { await p.keyboard.type(c); await 待(15); }
    const 入 = await h.evaluate((e, 字) => { const v = e.value === undefined ? e.textContent : e.value, a = __今(), w = a && a !== e ? String(a.value) : ''; return [v.includes(字) || w.includes(字) || [...字].every(c => v.includes(c)) && v.length, v.slice(0, 40), e.isConnected]; }, 字); if (typeof 入[0] === 'number') 入[0] = 入[0] === 長 + 字.length; // 打つ所がずれても、全部入っていればよい
    if (!入[0] && +(await h.evaluate(e => e.maxLength > 0 ? e.maxLength : 99)) >= 4) だめ(['打っても入らない', 入]);
    await h.evaluate(e => { if (e.value !== undefined && e.isConnected) { e.value = ''; e.dispatchEvent(new Event('input', { bubbles: true })); } });
  }
}
(async () => {
  await new Promise(r => 鯖.listen(0, r)); const 口 = 'http://localhost:' + 鯖.address().port + '/chat-koe/';
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox', '--lang=ja'], env: Object.assign({}, process.env, { LANGUAGE: 'ja', LANG: 'ja_JP.UTF-8' }) });
  { // 日付の欄の並び（年月日か 月日年か）は 機械の言葉で変わるので、先に見る
    const p = await (await b.newContext({ locale: 'ja-JP' })).newPage(); await p.setContent('<input type=date max=9999-12-31 autofocus>'); await p.focus('input'); await p.keyboard.type('20310827', { delay: 20 }); if (await p.inputValue('input') !== '2031-08-27') 日付の字 = '08272031'; console.log('日付の打ち方 ' + 日付の字); await p.context().close();
  }
  for (const [姿, w, h, 小窓, 指] of [['パソコン', 1280, 850], ['スマホ', 390, 800, false, true], ['小窓', 412, 780, true, true], ['小さい小窓', 300, 420, true, true]].filter(x => !だけ || x[0] === だけ)) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: !!指, locale: 'ja-JP', timezoneId: 'Asia/Tokyo', serviceWorkers: 'block' }); await ctx.addInitScript(手); if (小窓) await ctx.addInitScript(橋); await ctx.route(/^https:/, r => r.abort());
    const p = await ctx.newPage(), 誤 = []; p.on('pageerror', e => 誤.push(String(e).slice(0, 200))); p.on('dialog', d => d.accept()); p.on('console', m => { if (/選ぶ板/.test(m.text())) console.log('  ' + m.text()); });
    const 開く = async 名 => { await p.evaluate(名 => { const e = [...document.querySelectorAll('.土台-メニューの品')].find(e => e.textContent.includes(名)); if (e) e.click(); }, 名); await 待(900); await p.evaluate(名 => { const b = [...document.querySelectorAll('.wk-左の札')].find(b => b.title.includes(名)); if (b) b.click(); }, 名); await 待(400); }; // 読み直したあとは、前に開いていた窓が左の札で戻っていることがある
    const 写す = async n => { if (先) await p.screenshot({ path: path.join(先, 姿 + '_' + n + '.jpg'), type: 'jpeg', quality: 70 }); };
    const 置く = async () => { await p.goto(口); await p.waitForFunction(() => window.土台 && window.土台.様子().開いた, null, { timeout: 30000 }).catch(() => { }); await 待(1500); };
    const さわる = async (s, 字) => { const h = (await p.evaluateHandle(([s, 字]) => __見え(s).find(e => !字 || new RegExp(字).test(e.textContent)) || null, [s, 字 || ''])).asElement(); if (!h) return false; let q = await 所(h); for (let i = 0; i < 12 && !q.当; i++) { await 待(400); q = await 所(h); } /* お知らせの字が上に出ていたら、消えるのを待つ */ await 押す(p, q.x, q.y, 指); await 待(200); return h; };
    await 置く();
    // ---- 100の目標
    await 開く('100の目標'); await p.waitForFunction(() => window.__見え('[data-act=name]').length > 3, null, { timeout: 15000 }).catch(() => { });
    const 名h = await さわる('[data-act=name]'), 目 = await p.evaluate(() => { const r = __見え('.gl-row')[0]; return r && __見え('.gl-det')[0] ? __見え('.gl-det')[0].closest('.gl-row').getAttribute('data-id') : ''; }); 見る(姿 + ' 100の目標: 1つ開く', !!目, 目); if (!目) { await 写す('目標0_開かない'); await p.evaluate(() => { const n = __深('[data-act=name]')[0]; if (n) n.click(); }); await 待(400); }
    await 写す('目標1_開いた');
    if (小窓) {
      await さわる('[data-f=due]'); const 出 = await p.evaluate(() => !!document.querySelector('.土台-選ぶ板')); 見る(姿 + ' 100の目標: 日付を押すと板が出る', 出);
      if (出) {
        await 写す('目標2_日付の板'); await さわる('.選板-月 .選板-ボ', '年'); await 写す('目標3_年'); await さわる('.選板-表 .選板-ボ', '^2031年'); await 写す('目標4_月'); await さわる('.選板-表 .選板-ボ', '^8月'); await さわる('.選板-表 .選板-ボ', '^27$');
      }
    } else if (姿 === 'パソコン') {
      const h = await さわる('[data-f=due]'), 箱 = await h.boundingBox(); await p.mouse.click(箱.x + 14, 箱.y + 箱.height / 2); for (const c of 日付の字) { await p.keyboard.type(c); await 待(60); }
      await 写す('目標2_打った'); await さわる('[data-f=memo]'); for (const c of 'めも1') { await p.keyboard.type(c); await 待(30); } 見る(姿 + ' 100の目標: 日付を打ったあと、押したメモに続けて打てる', await p.evaluate(() => (__見え('[data-f=memo]')[0] || {}).value === 'めも1'), await p.evaluate(() => (__見え('[data-f=memo]')[0] || {}).value));
      const 名 = await さわる('[data-f=name]'); if (名) { await p.keyboard.press('End'); await p.keyboard.type('改'); await さわる('[data-f=why]'); await p.keyboard.press('End'); await p.keyboard.type('だから'); 見る(姿 + ' 100の目標: 名前を直して、すぐ理由の欄に打てる', await p.evaluate(() => /だから/.test((__見え('[data-f=why]')[0] || {}).value) && /改/.test((__見え('[data-f=name]')[0] || {}).value))); }
    }
    // 数を直して、すぐ次の欄や選びを押す（前の欄の change で描き直されて、押した欄が消えていた）
    if (!小窓) {
      await p.evaluate(() => { const g = __深('[data-act=gear]')[0]; g.click(); }); await 待(400); const 数h = await さわる('input[type=number]'); if (数h) { await p.keyboard.press('End'); await p.keyboard.type('1'); await さわる('[data-f=json]'); await 待(150); for (const c of 'つづき') await p.keyboard.type(c); 見る(姿 + ' 100の目標: 数を直して、すぐ次の欄に打てる', await p.evaluate(() => /つづき/.test((__見え('[data-f=json]')[0] || {}).value))); }
      await p.evaluate(() => { __深('[data-act=gear]')[0].click(); }); await 待(300);
    }
    if (姿 !== 'スマホ') {
      const 今 = () => p.evaluate(() => (__見え('[data-f=due]')[0] || {}).value); 見る(姿 + ' 100の目標: 選んだ日付が入る', await 今() === '2031-08-27', await 今());
      await 置く(); await 開く('100の目標'); await p.waitForFunction(() => window.__見え('[data-act=name]').length > 3, null, { timeout: 15000 }).catch(() => { });
      await p.evaluate(id => { const n = __深('.gl-row[data-id="' + id + '"] [data-act=name]')[0]; n.click(); }, 目); await 待(400); 見る(姿 + ' 100の目標: 読み直しても残る', await 今() === '2031-08-27', await 今()); await 写す('目標7_読み直した');
    }
    if (小窓) {
      await さわる('[data-f=sort]'); 見る(姿 + ' 100の目標: 並べ替えの一覧が出る', await p.evaluate(() => document.querySelectorAll('.選板-列 .選板-ボ').length === 6)); await 写す('目標5_並べ替え'); await さわる('.選板-列 .選板-ボ', '名前順'); 見る(姿 + ' 100の目標: 並べ替えが効く', await p.evaluate(() => (__見え('[data-f=sort]')[0] || {}).value === 'name'));
      await p.evaluate(() => __深('[data-act=gear]')[0].click()); await 待(400); await p.evaluate(() => __深('[data-act=reset]')[0].click()); await 待(200); 見る(姿 + ' 100の目標: はじめにもどす で 確かめが出る', await p.evaluate(() => /はじめのデータ/.test((document.querySelector('.選板-文') || {}).textContent) && !window.__端末の確かめ)); await 写す('目標6_確かめ');
      await さわる('.選板-下 .選板-ボ', 'やめる'); 見る(姿 + ' 100の目標: やめる で何も変わらない', await p.evaluate(() => (__深('[data-f=sort]')[0] || {}).value === 'name' && !document.querySelector('.土台-選ぶ板')));
      await p.evaluate(() => __深('[data-act=reset]')[0].click()); await 待(200); await さわる('.選板-下 .選板-ボ', 'はい'); 見る(姿 + ' 100の目標: はい で もどる', await p.evaluate(() => (__深('[data-f=sort]')[0] || {}).value === 'num'));
    }
    // ---- 全部の品
    const 済 = new Set(), 品々 = await p.evaluate(() => [...document.querySelectorAll('.土台-メニューの品')].map(e => e.textContent.replace(/\s+/g, ' ').trim()));
    await 欄を見る(p, '最初', 姿, 済, 小窓);
    for (const 品 of 品々) {
      const 名 = 品.replace(/^[^\p{L}\p{N}]+/u, ''); if (/ホーム|読み直|小窓を入れる|電話|閉じる/.test(名)) continue;
      await p.evaluate(品 => { const e = [...document.querySelectorAll('.土台-メニューの品')].find(e => e.textContent.replace(/\s+/g, ' ').trim() === 品); if (e) e.click(); }, 品); await 待(1100);
      await 欄を見る(p, 名, 姿, 済, 小窓);
      for (const k of Object.keys(奥)) if (名.includes(k)) for (const [s, 字] of 奥[k]) { await p.evaluate(([s, 字]) => { const e = __見え(s).find(e => !字 || new RegExp(字).test(e.textContent)); if (e) e.click(); }, [s, 字 ? 字.source : '']); await 待(700); await 欄を見る(p, 名, 姿, 済, 小窓); }
      // その窓の中の札と小さいボタン（⚙ ＋ くわしく など）も1つずつ
      const 口々 = await p.evaluate(() => { window.__口 = __見え('button, summary').filter(e => /⚙|＋|➕|くわしい|設定|足す|書く|新しい|注文|探す|さがす|くり返|🔎|🔍/.test(e.textContent + (e.getAttribute('aria-label') || '')) && e.closest('.土台-窓置き, .塊のページ, .土台-ページ') && !/送る|消す|録/.test(e.textContent)).slice(0, 14); return __口.length; });
      for (let i = 0; i < 口々; i++) { const 押 = await p.evaluate(i => { const e = __口[i]; if (!e || !e.isConnected) return false; e.click(); return true; }, i).catch(() => false); if (!押) continue; await 待(450); if (小窓) await p.evaluate(() => window.土台.選ぶ板 && window.土台.選ぶ板.閉じる()); await 欄を見る(p, 名, 姿, 済, 小窓); }
      await p.evaluate(() => { [...document.querySelectorAll('.wk-閉')].filter(e => e.offsetParent).forEach(e => e.click()); document.body.click(); }); await 待(150);
    }
    見る(姿 + ' 見た欄 ' + (数[姿] || 0) + 'こ・まちがいなし', (数[姿] || 0) > 20 && !誤.length, 誤); if (先) fs.writeFileSync(path.join(先, 姿 + '_見た欄.txt'), [...済].sort().join('\n'));
    await ctx.close();
  }
  await b.close(); 鯖.close(); console.log('選びの :open が見える機械か ' + 開く印); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
