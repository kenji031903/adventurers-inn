// 🐢 いま重い の試し（12-29）。使い方: NODE_PATH=… [CHROMIUM=<ブラウザ>] node chat-koe/試し/重さの試し.js [写す先]
require('./家なし.js');
const fs = require('fs');
const path = require('path');
const 根 = path.resolve(__dirname, '..', '..');
const { 字にする, まとめる } = require('../塊/重さ_中.js');
const 先 = process.argv[2] || '';

let 落ち = 0;
function 見る(名, ok, 補) {
  if (ok) {
    console.log('✅ ' + 名);
  } else {
    落ち++;
    const 詳 = 補 === undefined ? '' : ' ← ' + String(JSON.stringify(補)).slice(0, 600);
    console.log('❌ ' + 名 + 詳);
  }
}

// 計算の試し（ブラウザ無し・12行）
{
  const r0 = 字にする(null);
  見る('字にする(null)は16行で全部の目がfalse', Array.isArray(r0) && r0.length === 16 && r0.every(x => x.目 === false), r0);

  const k33 = 字にする({ コマ: 33 }).find(x => x.名 === '1コマの時間');
  const k34 = 字にする({ コマ: 34 }).find(x => x.名 === '1コマの時間');
  見る('コマ33は目false・34は目true', k33 && k33.目 === false && k34 && k34.目 === true, [k33, k34]);

  const o1 = 字にする({ 音: { 場: 'suspended', 鳴り中: true, 待ち: 0 } }).find(x => x.名 === '音');
  const o2 = 字にする({ 音: { 場: 'running', 鳴り中: true, 待ち: 0 } }).find(x => x.名 === '音');
  const o3 = 字にする({ 音: { 場: 'running', 鳴り中: false, 待ち: 5 } }).find(x => x.名 === '音');
  見る('音の目（suspended鳴り中true・running待ち0false・待ち5true）', o1.目 === true && o2.目 === false && o3.目 === true, [o1, o2, o3]);

  const op = 字にする({
    操作: [
      { 種: '押す', 前: 20 },
      { 種: '開く', 前: 2 },
      { 種: '送る', 前: 10 },
      { 種: '閉じる', 前: 5 }
    ]
  }).find(x => x.名 === '直前の操作');
  見る('操作は前の小さい順に3つまで', op.値 === '開く2秒前、閉じる5秒前、送る10秒前', op);

  const op字 = 字にする({ 操作: [{ 種: '打つ', 字: 'ひみつの本文', 前: 1 }] }).find(x => x.名 === '直前の操作');
  見る('操作の中に「字」があっても出てこない', op字.値 === '打つ1秒前' && !op字.値.includes('ひみつの本文'), op字);

  const b充 = 字にする({ 電池: { 量: 80, 充電: true } }).find(x => x.名 === '電池');
  const b放 = 字にする({ 電池: { 量: 45, 充電: false } }).find(x => x.名 === '電池');
  見る('電池の充電中と放電中', b充.値 === '80%・充電中' && b放.値 === '45%・放電中', [b充, b放]);

  const m空 = まとめる([]);
  見る('まとめる([])は空の字', m空 === '', m空);

  const m頭 = まとめる([{ 種: '切', 時: 0, 名: '灯', 入: true }]);
  見る('まとめるの先頭は「重さの切り分け」', m頭.startsWith('重さの切り分け\n'), m頭);

  const m切 = まとめる([
    { 種: '切', 時: 0, 名: '灯', 入: true },
    { 種: '切', 時: 0, 名: '灯', 入: false }
  ]);
  見る('切の行の文', m切.includes('9:00 ①ランタンの場所さがしを止める を入れた') && m切.includes('9:00 ①ランタンの場所さがしを止める を戻した'), m切);

  const m感 = まとめる([
    { 種: '感', 時: 0, 名: '動き', 感: '軽い' },
    { 種: '感', 時: 0, 名: '動き', 感: '同じ' }
  ]);
  見る('感の行の文', m感.includes('9:00 ②開け閉めの動きを止める を入れたら 軽くなった') && m感.includes('9:00 ②開け閉めの動きを止める を入れたら 変わらなかった'), m感);

  const m音 = まとめる([{ 種: '音直し', 時: 0, 後: 'running' }]);
  見る('音直しの行の文', m音.includes('9:00 ⑦音の場を作り直した（今 running）'), m音);

  const 記録40 = [];
  for (let i = 0; i < 40; i++) {
    記録40.push({ 種: '測り', 時: i * 60000, 測: { コマ: 1000 + i, 要素: 1234, 記憶: 200 } });
  }
  記録40.push({ 種: '切', 時: 40 * 60000, 名: '灯', 入: true });
  記録40.push({ 種: '感', 時: 41 * 60000, 名: '灯', 感: '軽い' });
  const m40 = まとめる(記録40);
  見る(
    '測り40件で4000字以内・最後の測りと切・感が残る',
    m40.length <= 4000 &&
      m40.includes('1039ms（なめらかは17）') &&
      m40.includes('①ランタンの場所さがしを止める を入れた') &&
      m40.includes('①ランタンの場所さがしを止める を入れたら 軽くなった'),
    { 長さ: m40.length, 末尾: m40.slice(-300) }
  );
}

const 型 = {
  '.html': 'text/html;charset=utf-8',
  '.js': 'text/javascript;charset=utf-8',
  '.css': 'text/css;charset=utf-8',
  '.json': 'application/json',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.webm': 'video/webm'
};
const 差 = {
  '裏の掲示板': 'window.__画 = 道具.画面;',
  '節電': 'window.__重 = 道具.重さ;',
  'チャット': 'window.__足す = function () { 足す.apply(null, arguments); }; window.__泡 = function () { return (列.textContent.match(/にせの話\\d+番/g) || []).length; };',
  '人柄': 'window.__声 = 道具.声; window.__道人 = 道具;'
};

(async () => {
  if (process.env.CHROMIUM) {
    const { chromium } = require('playwright');
    const 基 = 'ht' + 'tps:' + '//yado.test';
    const b = await chromium.launch({
      executablePath: process.env.CHROMIUM,
      args: ['--autoplay-policy=no-user-gesture-required', '--use-gl=swiftshader', '--enable-unsafe-swiftshader']
    });
    const 幅群 = [
      ['スマホ', 390, 800, true],
      ['小窓', 320, 560, true],
      ['パソコン', 1280, 800, false]
    ];
    await Promise.all(幅群.map(async ([幅, w, h, hasTouch]) => {
      const 誤 = [];
      const 出 = [];
      const c = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block', hasTouch });
      let 音落 = false;
      try {
        await c.route(/.*/, async q => {
          const u = new URL(q.request().url());
          if (u.hostname !== 'yado.test') return q.abort();
          const 道 = decodeURIComponent(u.pathname);
          if (q.request().method() === 'POST') 出.push([道, q.request().postData() || '']);
          if (道 === '/_key') return q.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
          if (道 === '/_kotae') return q.fulfill({ json: { ok: true, 共: { 値: {} } } });
          if (道 === '/_saki') return q.fulfill({ json: { ok: true } });
          if (道.startsWith('/_')) return q.fulfill({ status: 404, json: {} });
          if (音落 && /見本.*\.(mp3|wav|m4a|ogg)$/.test(道)) return q.fulfill({ status: 404, body: '' });
          const f = path.join(根, 道.endsWith('/') ? 道 + 'index.html' : 道);
          if (!fs.existsSync(f)) return q.fulfill({ status: 404, body: '' });
          const n = path.basename(f, '.js');
          const d = 差[n];
          if (/秘密の部屋\.js$/.test(f)) {
            return q.fulfill({
              body: fs.readFileSync(f, 'utf8')
                .replace("'use strict';", "'use strict'; window.__秘 = function (x) { return eval(x); };")
                .split('道具.鍵.見本か()').join('false'),
              contentType: 型['.js']
            });
          }
          if (d && f.endsWith('.js')) {
            return q.fulfill({
              body: fs.readFileSync(f, 'utf8').replace('}, function (道具) {', '}, function (道具) { ' + d),
              contentType: 型['.js']
            });
          }
          return q.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
        });
        await c.addInitScript(() => {
          if (localStorage.getItem('チャットと声/元栓/家の数') === null) {
            localStorage.setItem('チャットと声/元栓/家の数', '0');
          }
        });
        const p = await c.newPage();
        p.on('pageerror', e => 誤.push(String(e)));
        p.on('console', m => {
          if (m.type() === 'error' && !/Failed to load|ERR_/.test(m.text())) 誤.push('c:' + m.text());
        });
        await p.goto(基 + '/chat-koe/');
        const 用意 = () => p.waitForFunction(() => window.__画 && window.__重 && window.__声 && window.__秘 && document.querySelector('.土台-灯'), null, { timeout: 60000 });
        await 用意();
        await p.waitForTimeout(2500);
        await p.locator('.土台-灯').click({ timeout: 8000 });
        await p.waitForTimeout(1000);
        const 開 = async () => {
          await p.evaluate(() => document.querySelector('.土台-左の重さ').click());
          await p.locator('.土台-重さ .om-大').waitFor({ timeout: 8000 });
        };
        const 撮 = async 名 => {
          if (先) await p.screenshot({ path: path.join(先, 幅 + '_' + 名 + '.png') });
        };

        // ③ 45こ足して、板の③で本当に30個に減り、戻すと戻るか
        const 泡数 = () => p.evaluate(() => window.__泡());
        await p.locator('.土台-話す').getByText('愛莉', { exact: true }).first().click({ timeout: 5000 }); await p.waitForTimeout(700);
        await p.evaluate(() => { for (let i = 0; i < 45; i++) window.__足す('けんじ', 'にせの話' + i + '番', { 宛先: ['愛莉'] }); });
        await p.waitForTimeout(500);
        const 三 = [await 泡数()];
        await p.evaluate(() => window.__重.切る('三十', true)); await p.waitForTimeout(400); 三.push(await 泡数());
        await p.evaluate(() => window.__足す('けんじ', 'にせの話99番', { 宛先: ['愛莉'] })); await p.waitForTimeout(400); 三.push(await 泡数());
        await p.evaluate(() => window.__重.切る('三十', false)); await p.waitForFunction(() => window.__泡() === 46, null, { timeout: 15000 }).catch(() => {}); 三.push(await 泡数());
        見る(幅 + ': ③で30個に減り、足した1つは下に付き、戻すと全部出る（古い分は 手のあいた時に入る）', 三.join() === '45,30,31,46', 三);

        await 開();
        await p.waitForTimeout(2300);
        await 撮('板2');

        const 板文 = await p.evaluate(() => (document.querySelector('.土台-重さ') || {}).innerText || '');
        const 板行数 = 板文.split(/\r?\n/).map(s => s.trim()).filter(Boolean).length;
        見る(幅 + ': 開くと押さなくても数が2行以上・1コマの時間がある', 板行数 >= 2 && 板文.includes('1コマの時間'), { 板行数, 先頭: 板文.slice(0, 200) });

        const はみ出し = await p.evaluate(() => {
          const 板 = document.querySelector('.土台-重さ');
          if (!板) return ['板なし'];
          const 枠 = 板.getBoundingClientRect();
          const 溢 = [];
          if (板.scrollWidth > 板.clientWidth + 1) 溢.push({ 種: 'scrollWidth', s: 板.scrollWidth, c: 板.clientWidth });
          for (const e of 板.querySelectorAll('*')) {
            const r = e.getBoundingClientRect();
            if (r.width === 0 && r.height === 0) continue;
            if (r.right > 枠.right + 1 || r.left < 枠.left - 1) {
              溢.push({ tag: e.tagName, cls: e.className, l: Math.round(r.left), r: Math.round(r.right), 枠l: Math.round(枠.left), 枠r: Math.round(枠.right) });
              if (溢.length >= 5) break;
            }
          }
          return 溢;
        });
        見る(幅 + ': 板の中の物が横にはみ出さない', はみ出し.length === 0, はみ出し);

        const 二重釦 = await p.evaluate(() => document.querySelectorAll('.土台-重さ button button').length);
        見る(幅 + ': 板の中にbuttonの中のbuttonが無い', 二重釦 === 0, 二重釦);

        for (const k of ['灯', '動き', '三十', '節電', '帯', '立体']) {
          const z = p.locator('.土台-重さ [data-重="' + k + '"]');
          await z.click();
          const 入 = await p.evaluate(() => [
            window.__重.今(),
            [...document.querySelectorAll('.土台-重さ .om-切[aria-pressed=true]')].length,
            [...document.querySelectorAll('.土台-重さ .om-感群')].filter(e => e.offsetHeight).length
          ]);
          見る(幅 + ': スイッチ ' + k + ' を押すと今がその鍵・pressed1つ・感群1つ', 入[0] === k && 入[1] === 1 && 入[2] === 1, 入);
        }

        await p.locator('.土台-重さ .om-感群:visible .om-感').first().click();
        await 撮('切');

        await p.locator('.土台-重さ [data-重="立体"]').click();
        const 戻今 = await p.evaluate(() => window.__重.今());
        見る(幅 + ': 同じ物をもう一度押すと __重.今() が空', !戻今, 戻今);

        await p.locator('.土台-重さ [data-重="音"]').click();
        await p.waitForTimeout(1200);
        const 音注 = await p.evaluate(() => [...document.querySelectorAll('.土台-重さ .om-注')].map(e => e.textContent));
        見る(幅 + ': 音を押すと .om-注 に「作り直したよ」', 音注.some(t => t.includes('作り直したよ')), 音注);

        出.length = 0;
        await p.locator('.土台-重さ [data-重="送る"]').click();
        await p.waitForTimeout(2500);
        const 送群 = 出.filter(x => x[0] === '/_saki' && /重さの切り分け/.test(x[1]));
        見る(幅 + ': 送るで /_saki への重さの切り分けPOSTが1回だけ', 送群.length === 1, { 数: 送群.length, 先: 出.map(x => x[0]) });
        const チャット出た = await p.evaluate(() => /重さの切り分け/.test((document.querySelector('.土台-話す') || {}).innerText || ''));
        見る(幅 + ': チャットの字に「重さの切り分け」が出ない', !チャット出た, チャット出た);

        await p.keyboard.press('Escape');
        const esc板 = await p.locator('.土台-重さ').count();
        const esc話 = await p.evaluate(() => !document.querySelector('.土台-話す').hidden);
        見る(幅 + ': Escape で板だけ閉じる', esc板 === 0 && esc話 === true, { esc板, esc話 });

        await 開();
        await p.locator('.土台-重さ .om-閉').click();
        const 閉板 = await p.locator('.土台-重さ').count();
        見る(幅 + ': ✕ で閉じる', 閉板 === 0, 閉板);

        // 声
        const 流 = f => p.evaluate(f => {
          const o = { 割りこむ: true };
          return window.__道人.人柄.音を流す(f, o).then(r => [r, o.わけ]);
        }, f);
        const 見本 = ['気持ち/1_F.mp3', '気持ち/2_F.mp3'];
        const M = '見本/' + 見本[0];
        const 声1 = await 流([M]);
        見る(幅 + ': 声 ふつうは ok', 声1[0] === 'ok', 声1);
        await p.waitForTimeout(500);
        await p.evaluate(() => window.__声.作り直す());
        const 声2 = await 流([M]);
        見る(幅 + ': 声 作り直した後は ok', 声2[0] === 'ok', 声2);
        音落 = true;
        const 声404 = await 流(['見本/' + 見本[1]]);
        見る(幅 + ': 声 404 は ok でなく わけに「404」', 声404[0] !== 'ok' && String(声404[1] || '').includes('404'), 声404);
        音落 = false;
        const 声再 = await 流(['見本/' + 見本[1]]);
        見る(幅 + ': 声 もう一度で ok', 声再[0] === 'ok', 声再);
        const 声隠 = await p.evaluate(f => {
          Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
          const o = { 割りこむ: true };
          return window.__道人.人柄.音を流す(f, o).then(
            r => { delete document.hidden; return [r, o.わけ]; },
            e => { delete document.hidden; throw e; }
          );
        }, [M]);
        見る(幅 + ': document.hidden=true で わけに「隠れていた」', 声隠[0] !== 'ok' && String(声隠[1] || '').includes('隠れていた'), 声隠);

        const 声マ = await p.evaluate(f => { const 口 = window.__道人.マイク, 元 = 口.持ち主; try { 口.持ち主 = () => '試し'; } catch (e) { } if (口.持ち主() !== '試し') return ['固い']; const o = { 割りこむ: true }; return window.__道人.人柄.音を流す(f, o).then(r => { 口.持ち主 = 元; return [r, o.わけ]; }); }, [M]);
        if (声マ[0] !== '固い') 見る(幅 + ': マイクを使っている間は わけに「マイク」', 声マ[0] !== 'ok' && /マイク/.test(声マ[1]), 声マ); else console.log('（マイクの口は固くて差しかえられず、見ていない）');

        // 秘密の部屋
        const 閉 = () => p.evaluate(() => {
          const e = document.querySelector('.土台-話す');
          if (!e.hidden) document.querySelector('.土台-灯').click();
        });
        await 閉();
        await p.evaluate(() => window.__重.切る('立体', true));
        await p.evaluate(() => window.__秘("開く('愛莉')"));
        await p.waitForTimeout(3500);
        await 撮('絵部屋');
        const 絵様 = await p.evaluate(() => [window.__秘('!!場'), window.__秘("部屋.hasAttribute('data-絵の部屋')")]);
        見る(幅 + ': 立体を入れて秘密の部屋を開くと場なし・絵の部屋の印あり', 絵様[0] === false && 絵様[1] === true, 絵様);
        await p.evaluate(() => window.__秘('clearTimeout(愛.時計);ダンス()'));
        await p.waitForTimeout(2500);
        await 撮('踊り');
        await p.evaluate(() => window.__秘('止める();閉じる()'));
        await p.waitForTimeout(500);
        await p.evaluate(() => window.__重.切る('立体', false));
        await p.evaluate(() => window.__秘("開く('愛莉')"));
        await p.waitForTimeout(5000);
        await 撮('3D');
        const 立体様 = await p.evaluate(() => [window.__秘('!!場'), window.__秘("部屋.hasAttribute('data-絵の部屋')")]);
        見る(幅 + ': 立体を戻して秘密の部屋を開くと場あり', 立体様[0] === true, 立体様);
        await p.evaluate(() => window.__重.切る('立体', true));
        await p.evaluate(() => window.__秘('閉じる()'));
        await p.waitForTimeout(600);

        // 読み直す
        if (!await p.evaluate(() => !document.querySelector('.土台-話す').hidden)) {
          await p.locator('.土台-灯').click();
        }
        await p.locator('.土台-話す').getByText('愛莉', { exact: true }).first().click({ timeout: 5000 }).catch(() => {});
        await p.waitForTimeout(900);
        await p.evaluate(() => {
          const t = [...document.querySelectorAll('.土台-話す textarea')].find(e => e.offsetHeight);
          t.focus();
        });
        await p.keyboard.type('kakikake');
        await p.waitForTimeout(150);
        await 開();
        await Promise.all([
          p.waitForNavigation({ timeout: 20000 }),
          p.locator('.土台-重さ [data-重="読み直す"]').click()
        ]);
        await 用意();
        await p.waitForTimeout(3000);
        const 残欄 = await p.evaluate(() => [...document.querySelectorAll('textarea')].map(e => e.value).filter(Boolean));
        const 残切 = await p.evaluate(() => window.__重.今());
        見る(幅 + ': 読み直しのあと書きかけ kakikake が残り、スイッチは空', 残欄.some(v => v.includes('kakikake')) && !残切, { 残欄, 残切 });

        見る(幅 + ': pageerror が無い', 誤.length === 0, 誤);
      } catch (e) {
        見る(幅 + ': 最後まで動く', false, String(e).slice(0, 500));
      } finally {
        await c.close().catch(() => {});
      }
    }));
    await b.close();
  }
  console.log(落ち ? '❌ ' + 落ち + '個落ちた' : '✅ 全部通った');
  process.exit(落ち ? 1 : 0);
})();
