// 雑談の部屋と円卓の試し（12-22）。使い方:  NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/雑談の試し.js [写す先] [話|形|願]（組を書くと その組だけ。2つを同時に走らせられる）
// ・にせの門（宿の入口の決まり = 本文1000字・前12件・台本は4人だけ を写したもの）。せりふは作りもの。本物の宿・鍵・AI には触らない
// ・見る所: 呼ぶのは1回だけ／呼ばれた子が必ず出る／1対1と混ざらない／2つの端末で同じ／門へ書く行は1行1回／円卓は1つの物が2か所から開く／形（小窓・スマホ・広い）
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] || '', 組 = process.argv[3] || '';
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.webmanifest': 'application/json' };
let 落ち = 0; function 見る(名, ok, 補) { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + (補 === undefined ? '' : JSON.stringify(補)))); }
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox'] });
  const 帳 = new Map(), 雑 = [], すぐ = [], 預 = [], 書 = {}; const 調 = [], 宿 = []; let 調返し = null, 返し = null, 時計 = Date.now();
  function 台本に(t) { return String(t).split('\n').map(s => /^\s*(愛莉|ミスト|奈央|ヒナタ)\s*[:：]\s*(.+)$/.exec(s.trim())).filter(Boolean).map(m => ({ だれ: m[1], 文: m[2].replace(/[*「」『』]/g, '').slice(0, 200) })).slice(0, 6); }
  async function 開く(幅, 高, 場所) {
    const ctx = await b.newContext({ viewport: { width: 幅, height: 高 }, serviceWorkers: 'block' }), p = (場所 && (await ctx.grantPermissions(['geolocation']), await ctx.setGeolocation(場所)), await ctx.newPage()); p.誤 = []; p.on('pageerror', e => p.誤.push(String(e).slice(0, 200)));
    await p.route(/.*/, async r => {
      const q = r.request(), u = new URL(q.url()); if (u.hostname !== 'yado.test') return r.abort();
      const 体 = q.postData() || '';
      if (u.pathname === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
      if (u.pathname === '/_kotae') {
        const d = JSON.parse(体 || '{}');
        if (d.話) { const から = +d.話.から || 0; (d.話.出す || []).forEach(x => { 書[x.id] = (書[x.id] || 0) + 1; 帳.set(x.id, { x, t: ++時計 }); }); return r.fulfill({ json: { 行々: [...帳.values()].filter(v => v.t > から).map(v => v.x), 今: 時計 + 3000 } }); }
        return r.fulfill({ json: { 値: {}, 答え: [], 帳: [] } });
      }
      if (u.pathname === '/_shirabe') { const d = JSON.parse(体); 調.push(d); await new Promise(f => setTimeout(f, 1500)); const a = 調返し(d); return a ? r.fulfill({ json: a }) : r.fulfill({ status: 502, json: { わけ: '試し' } }); }
      if (u.pathname === '/_saki') {
        const 道 = u.searchParams.get('塊') + '/' + u.searchParams.get('する'), d = JSON.parse(体 || 'null') || {};
        if (道 === 'チャット/みんな') {
          雑.push(d); const t = 返し(d); await new Promise(f => setTimeout(f, 400)); if (t === null) return r.fulfill({ json: { 無: true, わけ: 'API につながらない' } });
          const 台 = 台本に(t); return r.fulfill({ json: { 台本: 台, 文: 台.length ? '' : t.replace(/[*「」『』]/g, '').slice(0, 600), だれ: '愛莉' } });
        }
        if (道 === 'チャット/話す') { すぐ.push(d); return r.fulfill({ json: { 文: /おすすめ/.test(d.本文) && /まとめ役/.test(d.本文) ? 'おすすめ: 土曜に行く\n質問: 何時がいい？' : '試しの返事だよ。', だれ: '愛莉' } }); }
        if (/^カレンダー\//.test(道)) { 宿.push([道, d]); if (道.endsWith('/始め')) return r.fulfill({ json: { 済: true, 暦: [{ id: 'hoka', 名: 'ほか' }, { id: 'omo', 名: 'ケンジ', 主: true }], 月の予定: { 済: true, 予定: {} } } }); return r.fulfill({ json: 宿.だめ ? { 済: false, わけ: '試しのだめ' } : { 済: true, id: 't1' } }); }
        if (/預けた手紙/.test(道)) { 預.push(d); return r.fulfill({ json: { 受けた: true, 答え: { id: '20261222-120000-abcd' } } }); }
        return r.fulfill({ status: 502, json: { わけ: '試し' } });
      }
      if (u.pathname.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
      let f = path.join(根, decodeURIComponent(u.pathname)); if (/[\\/]$/.test(f)) f += 'index.html';
      if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' });
      return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
    });
    await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(2600);
    await p.evaluate(() => { if (!document.documentElement.hasAttribute('data-話す')) document.querySelector('.土台-灯').click(); }); await p.waitForTimeout(900);
    await p.evaluate(() => { const f = [...document.querySelectorAll('.土台-札')].find(e => /チャット/.test(e.textContent)); if (f) f.click(); }); await p.waitForTimeout(500);
    return p;
  }
  const 写す = async (p, 名) => { if (先) await p.screenshot({ path: path.join(先, 名 + '.png') }); };
  const 字 = (p, q) => p.evaluate(q => [...document.querySelectorAll(q)].filter(e => e.offsetParent !== null).map(e => e.textContent.trim()), q);
  const 部屋へ = async (p, 名) => { await p.evaluate(() => { const m = [...document.querySelectorAll('.ch-頭の戻る')].find(e => e.offsetParent); if (m) m.click(); }); await p.waitForTimeout(150); const ok = await p.evaluate(n => { const e = document.querySelector('.ch-部屋の行[data-部屋="' + n + '"]'); if (e) e.click(); return !!e; }, 名); await p.waitForTimeout(300); return ok; };
  const 話す = async (p, 面, t, 待) => { await p.locator(面 + ' .nyu-欄:visible').first().fill(t); await p.locator(面 + ' .nyu-送:visible').first().click(); await p.waitForTimeout(待 || 4200); };
  const 泡 = p => p.evaluate(() => [...document.querySelectorAll('.zd-列 .awa')].map(e => e.getAttribute('data-名') + ':' + e.querySelector('.awa-文').textContent));
  const 配線 = p => p.evaluate(() => { const m = document.body.innerText.match(/⚠ 配線[^\n]*/); return m ? m[0] : ''; });

  if (!組 || 組 === '話') {
  // ---------- ① スマホ
  let p = await 開く(390, 800);
  見る('読みこみでまちがいなし', !p.誤.length, p.誤); 見る('⚠ 配線 が出ていない', !(await 配線(p)), await 配線(p));
  await p.evaluate(() => { const m = [...document.querySelectorAll('.ch-頭の戻る')].find(e => e.offsetParent); if (m) m.click(); }); await p.waitForTimeout(200);
  const 一 = await 字(p, '.ch-部屋の名'); 見る('一覧に みんなの雑談 と 円卓の会議 がある', 一.includes('みんなの雑談') && 一.includes('円卓の会議') && !一.includes('司令室'), 一); await 写す(p, '1_一覧');
  await 部屋へ(p, '雑談'); 見る('はじめの案内が出る', (await 字(p, '.zd-空')).length === 1); await 写す(p, '2_空');
  返し = () => '【奈央】: おかえりなさい。寒かったですか\n【セツナ】: ふふ、けんじくん。鼻が赤いよ';
  await 話す(p, '.zd-面', 'ただいまー、寒かった');
  見る('呼ぶのは1回だけ', 雑.length === 1, 雑.length); 見る('2人の返事が泡に分かれる・セツナはカタカナ・くんなし', (await 泡(p)).join('|') === 'けんじ:ただいまー、寒かった|奈央:おかえりなさい。寒かったですか|セツナ:ふふ、ケンジ。鼻が赤いよ', await 泡(p));
  const 荷 = 雑[0]; 見る('宿の入口の決まりに収まる', 荷.本文.length <= 1000 && 荷.前.length <= 12 && 荷.前.every(x => x.文.length <= 500 && x.だれ === 'けんじ'), [荷.本文.length, 荷.前.map(x => x.文.length)]);
  見る('5人の口調が全部渡っている', ['看板娘', 'メイド', '女騎士', '情報屋', '年上のお姉さん'].every(w => 荷.前.some(x => x.文.includes(w))));
  見る('パソコンの愛莉・すぐの道は呼んでいない', !預.length && !すぐ.length, [預.length, すぐ.length]); await 写す(p, '3_返事');
  // 呼ばれた子が来ない → その子の分だけもう1回
  雑.length = 0; 返し = d => /がいなかった/.test(d.本文) ? '【ミスト】: むっ、肉か' : '【愛莉】: お肉いいね〜♪'; await 話す(p, '.zd-面', 'ミスト、今日は焼肉だよ', 5200);
  見る('呼ばれたミストが来なければ もう1回だけ頼む', 雑.length === 2 && (await 泡(p)).slice(-1)[0] === 'ミスト:むっ、肉か', [雑.length, await 泡(p)]);
  // 台本で返って来た・4人と話しすぎ
  雑.length = 0; 返し = () => '愛莉: いち\nミスト: に\n奈央: さん\nヒナタ: し\n愛莉: ご\nミスト: ろく'; await 話す(p, '.zd-面', 'ねむい', 7600);
  見る('多すぎる返事は4つまで', 雑.length === 1 && (await 泡(p)).slice(-5)[0] === 'けんじ:ねむい', await 泡(p));
  // 続けて送る: 答えている間の言葉は次の1回にまとめる
  雑.length = 0; 返し = () => '【ヒナタ】: おっ'; await p.locator('.zd-面 .nyu-欄').fill('ひとつめ'); await p.locator('.zd-面 .nyu-送').click(); await p.locator('.zd-面 .nyu-欄').fill('ふたつめ'); await p.locator('.zd-面 .nyu-送').click(); await p.locator('.zd-面 .nyu-欄').fill('みっつめ'); await p.locator('.zd-面 .nyu-送').click(); await p.waitForTimeout(4500);
  見る('続けて3通でも 呼ぶのは2回まで', 雑.length <= 2 && 雑.length > 0 && /ふたつめ[\s\S]*みっつめ/.test(雑[雑.length - 1].本文), 雑.map(d => d.本文.slice(-40)));
  // 届かない → もう一度
  雑.length = 0; 返し = () => null; await 話す(p, '.zd-面', 'きこえる？', 1500); 見る('だめな時は 届いてないよ と もう一度送る が出る', /^届いてないよ.*もう一度送る$/.test((await 字(p, '.awa-届下')).join()), await 字(p, '.awa-届下')); await 写す(p, '4_だめ');
  返し = () => '【愛莉】: 聞こえてるよ〜♪'; await p.locator('.zd-面 .awa-届下 button').click(); await p.waitForTimeout(1800); 見る('もう一度で返事が来る・言葉は二重にならない', (await 泡(p)).slice(-2).join('|') === 'けんじ:きこえる？|愛莉:聞こえてるよ〜♪' && !(await 字(p, '.zd-様')).length, (await 泡(p)).slice(-3));
  const 回 = 雑.length; await p.waitForTimeout(6000); 見る('話しかけない間は 勝手に呼ばない', 雑.length === 回);
  // 混ざらない
  await 部屋へ(p, '愛莉'); 見る('愛莉の部屋に雑談が出ない', !(await 字(p, '.ch-右 .awa')).some(t => /寒かった|焼肉/.test(t))); await 話す(p, '.ch-右', '宿の設定を直して', 8000);
  見る('愛莉の手紙に雑談が入らない', 預.length + すぐ.length > 0 && !JSON.stringify([預, すぐ]).match(/寒かった|焼肉|ねむい/), [預.length, すぐ.length]);
  雑.length = 0; 返し = () => '【奈央】: はい'; await 部屋へ(p, '雑談'); await 話す(p, '.zd-面', 'お茶ちょうだい', 2500); 見る('雑談の頼みに愛莉との話が入らない', 雑.length === 1 && !JSON.stringify(雑).includes('宿の設定を直して')); 見る('前の雑談は渡っている', JSON.stringify(雑[0].前).includes('焼肉'));
  // 門へ書く行は 1行1回
  await p.waitForTimeout(2500); const 雑行 = [...帳.values()].map(v => v.x).filter(x => x.部屋 === '雑談'); 見る('雑談の行は 門へ1回ずつ', 雑行.length > 8 && 雑行.every(x => 書[x.id] === 1), 雑行.map(x => 書[x.id]));

  // ---------- ② もう1つの端末（パソコン）で同じ話
  const q = await 開く(1280, 800); await 部屋へ(q, '雑談'); 見る('パソコンでも同じ雑談', (await 泡(q)).join() === (await 泡(p)).join(), [(await 泡(q)).length, (await 泡(p)).length]); await 写す(q, '5_パソコン');
  見る('広い画面は 一覧も横に出ている', (await 字(q, '.ch-部屋の名')).includes('みんなの雑談')); 見る('パソコン まちがいなし', !q.誤.length && !(await 配線(q)), q.誤);

  // ---------- ③ 円卓
  await p.evaluate(() => { const e = [...document.querySelectorAll('.zd-列 .awa-円卓')][0]; e.click(); }); await p.waitForTimeout(400);
  見る('🎩 で円卓が開き、議題の欄に入る（まだ始まらない）', (await p.locator('.et-面 .nyu-欄').inputValue()) === 'ただいまー、寒かった' && !(await 字(p, '.et-面 .bk-札')).length); await 写す(p, '6_円卓の議題');
  すぐ.length = 0; await 話す(p, '.et-面', '土曜の過ごし方', 900); await 話す(p, '.et-面', 'のんびりしたい', 1500); await p.locator('.et-面 [aria-label="まとめて"]').click(); await p.waitForTimeout(1200);
  見る('会議が進んで まとめが出る', /おすすめ: 土曜に行く/.test((await 字(p, '.et-面 .bk-巻物')).join()) && すぐ.length === 9, すぐ.length); await 写す(p, '7_まとめ');
  const 預前 = 預.length; await p.evaluate(() => [...document.querySelectorAll('.et-面 .bk-下 button')].find(e => /チャットへ渡す/.test(e.textContent)).click()); await p.waitForTimeout(300); await p.locator('.部-選びの品', { hasText: 'ミスト' }).click(); await p.waitForTimeout(500);
  見る('選んだ子の欄に書くだけ（送らない）', /円卓の会議のまとめ[\s\S]*土曜の過ごし方[\s\S]*土曜に行く/.test(await p.locator('.ch-右 .nyu-欄').inputValue()) && 預.length === 預前); await 写す(p, '8_個別へ');
  await p.evaluate(() => [...document.querySelectorAll('.土台-メニューの品')].find(e => /円卓の会議/.test(e.textContent)).click()); await p.waitForTimeout(700);
  見る('メニューの窓からも 同じ会議が開く', await p.evaluate(() => document.querySelectorAll('.bk-箱').length === 1 && !!document.querySelector('.bk-頁>.bk-箱') && /土曜に行く/.test(document.querySelector('.bk-頁').innerText))); await 写す(p, '9_窓の円卓');
  await p.evaluate(() => { const x = document.querySelector('.bk-頁').closest('[data-窓]') || document; const c = x.querySelector('.wk-閉') || document.querySelector('.bk-頁 .wk-閉'); if (c) c.click(); }); await p.waitForTimeout(300);
  await p.evaluate(() => { if (!document.documentElement.hasAttribute('data-話す')) document.querySelector('.土台-灯').click(); }); await p.waitForTimeout(700); // ✕ で閉じると宿に戻る（12-28 から）。チャットを開き直す
  await 部屋へ(p, '円卓'); 見る('一覧から円卓を開く', (await 字(p, '.et-面 .bk-箱')).length === 1); 見る('スマホ 終わりまでまちがいなし', !p.誤.length, p.誤);

  }
  // ---------- ④ 形: 小さい窓でも 欄・最新へ・タブが重ならない
  if (!組 || 組 === '形') for (const [幅, 高] of [[360, 560], [390, 800], [820, 700], [1280, 800]]) {
    if (!帳.size) for (let i = 0; i < 24; i++) 帳.set('wtameshi' + (100 + i), { x: { id: 'wtameshi' + (100 + i), だれ: i % 3 ? ['愛莉', 'ミスト', '奈央', 'ヒナタ', 'セツナ'][i % 5] : 'けんじ', 文: '見本の' + (i + 1) + '行め。みんなで話しているところだよ', 時: Date.now() - 9e6 + i * 6e4, 更: Date.now() - 9e6 + i * 6e4, 部屋: '雑談' }, t: ++時計 });
    const s = await 開く(幅, 高);
    for (const n of ['雑談', '円卓']) {
      await 部屋へ(s, n); if (n === '雑談') { await s.evaluate(() => { document.querySelector('.zd-列').scrollTop = 0; }); await s.waitForTimeout(300); }
      const r = await s.evaluate(n => { const 面 = document.querySelector(n === '雑談' ? '.zd-面' : '.et-面'), 欄 = 面.querySelector('.nyu').getBoundingClientRect(), 棒 = document.querySelector('.土台-札たち').getBoundingClientRect(), 最 = 面.querySelector('.ch-最新へ'), 最r = 最 && !最.hidden ? 最.getBoundingClientRect() : null, 頭 = 面.querySelector('.ch-外頭,.bk-頭').getBoundingClientRect(), 主 = 面.querySelector(n === '雑談' ? '.zd-列' : '.bk-巻き').getBoundingClientRect();
        const 重 = (a, b) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1; return { 欄と棒: 重(欄, 棒), 欄が画面の中: 欄.bottom <= innerHeight + 1 && 欄.height > 20, 最新と欄: 最r ? 重(最r, 欄) : null, 主の高さ: Math.round(主.height), 横はみ出し: 面.scrollWidth > 面.clientWidth + 1, 頭: Math.round(頭.height) }; }, n);
      見る(幅 + '×' + 高 + ' ' + n + ' 重ならない', !r.欄と棒 && r.欄が画面の中 && !r.最新と欄 && r.主の高さ >= 44 && !r.横はみ出し, r); await 写す(s, '形_' + 幅 + '_' + n);
    }
    await s.context().close();
  }
  // ---------- ⑤ 版2: 調べ物とお願い
  if (!組 || 組 === '願') {
    帳.clear(); 雑.length = 0; const s = await 開く(390, 800, { latitude: 35.123456, longitude: 139.654321 }); await 部屋へ(s, '雑談'); await 写す(s, '願0_空');
    const 店 = [{ 名: '試し飯店', 緯: 35.1300, 経: 139.6543, 時間: 'Mo-Sa 11:00-22:00; Su off' }, { 名: '見本軒', 緯: 35.1240, 経: 139.6545, 時間: '' }, { 名: '遠い楼', 緯: 35.15, 経: 139.67, 時間: '' }, { 名: '作り菜館', 緯: 35.1250, 経: 139.6560, 時間: '24/7' }];
    返し = d => /お茶/.test(d.本文) ? '【愛莉】: お茶いいね〜♪' : '【奈央】: けんじは食いしんぼうですからね\n【ヒナタ】: おっ、調べてくるわ\n〔調べ｜近く｜中華料理｜〕'; 調返し = () => ({ 店, 行: [{ 名: '試し飯店', 言: '餃子が評判', url: 'https://example.com/a(1)', 題: '町の店の話' }], 元: [] });
    await 話す(s, '.zd-面', 'この近くにおいしい中華料理屋ないかな？', 2700);
    見る('印は泡に出ない', !(await 泡(s)).join().includes('〔') && (await 泡(s)).length === 3, await 泡(s)); 見る('調べている間の印が出る', (await 字(s, '.zd-調べ中')).length === 1); await 写す(s, '願1_調べ中');
    await 話す(s, '.zd-面', 'お茶でも飲もう', 2600); const 泡1 = await 泡(s);
    見る('調べている間も ほかの子と話せて、答えも届く', 泡1.some(t => t === '愛莉:お茶いいね〜♪') && 泡1.some(t => /^ヒナタ:近くやと/.test(t)), 泡1);
    見る('場所は約1kmに丸めて1回だけ送る・町の名や細かい場所は送らない', 調.length === 1 && 調[0].緯 === 35.12 && 調[0].経 === 139.65 && Object.keys(調[0]).join() === '種,探す,緯,経', 調);
    const 答 = 泡1.find(t => /^ヒナタ:近くやと/.test(t)) || ''; 見る('近い順に3つ・時間は日本語', /1\. 見本軒 約\d+m[\s\S]*2\. 作り菜館 約\d+m・24時間[\s\S]*3\. 試し飯店 約\d+m・月-土 11:00-22:00 \/ 日 休み/.test(答) && !答.includes('遠い楼'), 答);
    const 鎖 = await s.evaluate(() => [...document.querySelectorAll('.zd-列 a.awa-リンク')].map(a => a.href)); 見る('店・記事・口コミの地図がリンクで押せる', 鎖.length === 6 && 鎖.some(h => h.startsWith('https://example.com/a%281%29')) && 鎖.some(h => /maps\/search\/\?api=1/.test(h)), 鎖); 見る('帳に細かい場所が残らない', !JSON.stringify([...帳.values()]).match(/35\.1234|139\.6543(?!0)\d/)); await 写す(s, '願2_答え');
    // 印を忘れても、近くの店の頼みなら調べに行く
    調.length = 0; 返し = () => '【ヒナタ】: おっ、ラーメンやな'; await 話す(s, '.zd-面', '近所でラーメン食べられる所、どこかある？', 4600); 見る('印を忘れても調べに行く', 調.length === 1 && 調[0].探す === 'ラーメン', 調);
    // 何も見つからない・だめな時は 作らない
    調返し = () => ({ 店: [], 行: [], 地図のわけ: '', 網のわけ: '' }); await 話す(s, '.zd-面', '近くに寿司屋ないかな', 4600); 見る('ない時は 見つからんかった と言う', /見つからんかったわ/.test((await 泡(s)).slice(-1)[0]), (await 泡(s)).slice(-1));
    // 町: 言っていない町は使わない
    調.length = 0; 返し = () => '【ヒナタ】: 調べてくるわ\n〔調べ｜近く｜カフェ｜作り町〕'; await 話す(s, '.zd-面', 'いいカフェ知らない？', 4600); 見る('言っていない町では探さず、場所を聞く', !調.length && /どのへんで探そか/.test((await 泡(s)).slice(-1)[0]), [調, (await 泡(s)).slice(-1)]);
    調返し = () => ({ 店, 中心: { 緯: 35.12, 経: 139.65 }, 行: [] }); 返し = () => '【ヒナタ】: まかしとき\n〔調べ｜近く｜カフェ｜見本町〕'; await 話す(s, '.zd-面', '見本町あたりで', 4600); 見る('言った町で探す・距離は出さない', 調.length === 1 && 調[0].町 === '見本町' && !/約\d/.test((await 泡(s)).slice(-1)[0]) && /見本町やと/.test((await 泡(s)).slice(-1)[0]), [調, (await 泡(s)).slice(-1)]);
    // ネット
    調.length = 0; 調返し = () => ({ 行: [{ 名: '試しの答え', 言: '', url: 'https://example.com/b', 題: '' }], 元: [] }); 返し = () => '【ヒナタ】: 調べてくるわ\n〔調べ｜ネット｜冬至 かぼちゃ 理由〕'; await 話す(s, '.zd-面', '冬至にかぼちゃ食べるのなんで？', 4600); 見る('ネットの調べ物', 調.length === 1 && 調[0].文 === '冬至 かぼちゃ 理由' && /試しの答え example\.com/.test((await 泡(s)).slice(-1)[0]), [調, (await 泡(s)).slice(-1)]);
    調返し = () => null; await 話す(s, '.zd-面', '冬至にかぼちゃ食べるのなんで？', 4600); 見る('止まっても わけ と自分で検索するリンク', /行けへんかったわ/.test((await 泡(s)).slice(-1)[0]) && !(await 字(s, '.zd-調べ中')).length, (await 泡(s)).slice(-1));
    // お願い
    宿.length = 0; 返し = () => '【奈央】: これで入れますね？\n〔予定｜歯医者｜2027-01-09｜10:00｜｜駅前〕\n〔やること｜保険証を出す｜2027-01-08〕\n〔メモ｜歯みがき粉を買う〕'; await 話す(s, '.zd-面', '1月9日10時に歯医者入れて', 2600);
    見る('押す前は何も書かない・札に中身と曜日', !宿.length && /1月9日（土） 10:00〜11:00 歯医者（駅前）/.test((await 字(s, '.zd-札')).join()), [宿, await 字(s, '.zd-札')]); await 写す(s, '願3_札');
    宿.だめ = true; await s.locator('.zd-入れる').click(); await s.waitForTimeout(900); 見る('だめな時は わけ が出て、もう一度押せる', /試しのだめ/.test((await 字(s, '.zd-札')).join()) && (await 字(s, '.zd-入れる'))[0] === 'もう一度入れる', await 字(s, '.zd-札'));
    宿.だめ = false; 宿.length = 0; await s.locator('.zd-入れる').click(); await s.waitForTimeout(1200); 見る('押したら1回ずつ入る・いつものカレンダーへ', 宿.map(x => x[0]).filter(x => !/の一覧$|月の予定$/.test(x)).join() === 'カレンダー/始め,カレンダー/予定を入れる,カレンダー/やることを足す' && 宿[1][1].暦 === 'omo' && 宿[1][1].日 === '2027-01-09' && 宿[1][1].終わり === '11:00' && /入れたよ/.test((await 字(s, '.zd-札')).join()) && !(await 字(s, '.zd-入れる')).length, [宿, await 字(s, '.zd-札')]); await 写す(s, '願4_入れた');
    見る('メモに1枚ふえる', await s.evaluate(() => Object.keys(localStorage).some(k => /書く|仕事道具/.test(k) && localStorage[k].includes('歯みがき粉を買う'))));
    返し = () => '【愛莉】: これで入れるね？\n〔やること｜牛乳を買う｜〕'; 宿.length = 0; await 話す(s, '.zd-面', '牛乳買うのやることに', 2600); await s.locator('.zd-やめる').click(); await s.waitForTimeout(400); 見る('やめる で何も書かない', !宿.length && /やめたよ/.test((await 字(s, '.zd-札')).slice(-1)[0]));
    返し = () => '【愛莉】: うん\n〔予定｜変な日｜2027-02-31｜｜｜〕'; await 話す(s, '.zd-面', '2月31日に入れて', 2600); 見る('ない日にちは札にしない', (await 字(s, '.zd-札')).length === 2 && /日にち/.test((await 字(s, '.zd-様')).join()), await 字(s, '.zd-様'));
    見る('呼びは1通に1回・決まりに収まる', 雑.every(d => d.本文.length <= 1000 && d.前.length <= 12 && d.前.every(x => x.文.length <= 500)), 雑.map(d => [d.本文.length, d.前.length])); 見る('お願いの組 まちがいなし', !s.誤.length && !(await 配線(s)), [s.誤, await 配線(s)]);
    // 場所の許可がない端末
    調.length = 0; 帳.clear(); const t = await 開く(360, 560); await 部屋へ(t, '雑談'); 返し = () => '【ヒナタ】: 調べてくるわ\n〔調べ｜近く｜中華｜〕'; await 話す(t, '.zd-面', 'この近くに中華ない？', 3600); 見る('許可がなければ 町を聞く（門は呼ばない）', !調.length && /どの町で探そか/.test((await 泡(t)).slice(-1)[0]), (await 泡(t)).slice(-1));
  }
  await b.close(); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})();
