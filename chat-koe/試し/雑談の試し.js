// 雑談の部屋と円卓の試し（12-22）。使い方:  NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/雑談の試し.js [写す先] [話|形]（組を書くと その組だけ。2つを同時に走らせられる）
// ・にせの門（宿の入口の決まり = 本文1000字・前12件・台本は4人だけ を写したもの）。せりふは作りもの。本物の宿・鍵・AI には触らない
// ・見る所: 呼ぶのは1回だけ／呼ばれた子が必ず出る／司令室と混ざらない／2つの端末で同じ／門へ書く行は1行1回／円卓は1つの物が2か所から開く／形（小窓・スマホ・広い）
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] || '', 組 = process.argv[3] || '';
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.webm': 'video/webm', '.webmanifest': 'application/json' };
let 落ち = 0; function 見る(名, ok, 補) { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + (補 === undefined ? '' : JSON.stringify(補)))); }
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox'] });
  const 帳 = new Map(), 雑 = [], すぐ = [], 預 = [], 書 = {}; let 返し = null, 時計 = Date.now();
  function 台本に(t) { return String(t).split('\n').map(s => /^\s*(愛莉|ミスト|奈央|ヒナタ)\s*[:：]\s*(.+)$/.exec(s.trim())).filter(Boolean).map(m => ({ だれ: m[1], 文: m[2].replace(/[*「」『』]/g, '').slice(0, 200) })).slice(0, 6); }
  async function 開く(幅, 高) {
    const ctx = await b.newContext({ viewport: { width: 幅, height: 高 }, serviceWorkers: 'block' }), p = await ctx.newPage(); p.誤 = []; p.on('pageerror', e => p.誤.push(String(e).slice(0, 200)));
    await p.route(/.*/, async r => {
      const q = r.request(), u = new URL(q.url()); if (u.hostname !== 'yado.test') return r.abort();
      const 体 = q.postData() || '';
      if (u.pathname === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
      if (u.pathname === '/_kotae') {
        const d = JSON.parse(体 || '{}');
        if (d.話) { const から = +d.話.から || 0; (d.話.出す || []).forEach(x => { 書[x.id] = (書[x.id] || 0) + 1; 帳.set(x.id, { x, t: ++時計 }); }); return r.fulfill({ json: { 行々: [...帳.values()].filter(v => v.t > から).map(v => v.x), 今: 時計 + 3000 } }); }
        return r.fulfill({ json: { 値: {}, 答え: [], 帳: [] } });
      }
      if (u.pathname === '/_saki') {
        const 道 = u.searchParams.get('塊') + '/' + u.searchParams.get('する'), d = JSON.parse(体 || 'null') || {};
        if (道 === 'チャット/みんな') {
          雑.push(d); const t = 返し(d); await new Promise(f => setTimeout(f, 400)); if (t === null) return r.fulfill({ json: { 無: true, わけ: 'API につながらない' } });
          const 台 = 台本に(t); return r.fulfill({ json: { 台本: 台, 文: 台.length ? '' : t.replace(/[*「」『』]/g, '').slice(0, 600), だれ: '愛莉' } });
        }
        if (道 === 'チャット/話す') { すぐ.push(d); return r.fulfill({ json: { 文: /おすすめ/.test(d.本文) && /青い帽子/.test(d.本文) ? 'おすすめ: 土曜に行く\n質問: 何時がいい？' : '試しの返事だよ。', だれ: '愛莉' } }); }
        if (/預けた手紙/.test(道)) { 預.push(d); return r.fulfill({ json: { 受けた: true, 答え: { id: '20261222-120000-abcd' } } }); }
        return r.fulfill({ status: 502, json: { わけ: '試し' } });
      }
      if (u.pathname.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
      let f = path.join(根, decodeURIComponent(u.pathname)); if (f.endsWith('/')) f += 'index.html';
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

  if (組 !== '形') {
  // ---------- ① スマホ
  let p = await 開く(390, 800);
  見る('読みこみでまちがいなし', !p.誤.length, p.誤); 見る('⚠ 配線 が出ていない', !(await 配線(p)), await 配線(p));
  await p.evaluate(() => { const m = [...document.querySelectorAll('.ch-頭の戻る')].find(e => e.offsetParent); if (m) m.click(); }); await p.waitForTimeout(200);
  const 一 = await 字(p, '.ch-部屋の名'); 見る('一覧に みんなの雑談 と 円卓の会議 がある', 一.includes('みんなの雑談') && 一.includes('円卓の会議') && 一.includes('司令室'), 一); await 写す(p, '1_一覧');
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
  雑.length = 0; 返し = () => null; await 話す(p, '.zd-面', 'きこえる？', 1500); 見る('だめな時は わけ と もう一度 が出る', /返事が来なかった/.test((await 字(p, '.zd-様')).join())); await 写す(p, '4_だめ');
  返し = () => '【愛莉】: 聞こえてるよ〜♪'; await p.locator('.zd-もう一度').click(); await p.waitForTimeout(1800); 見る('もう一度で返事が来る・言葉は二重にならない', (await 泡(p)).slice(-2).join('|') === 'けんじ:きこえる？|愛莉:聞こえてるよ〜♪' && !(await 字(p, '.zd-様')).length, (await 泡(p)).slice(-3));
  const 回 = 雑.length; await p.waitForTimeout(6000); 見る('話しかけない間は 勝手に呼ばない', 雑.length === 回);
  // 混ざらない
  await 部屋へ(p, 'みんな'); 見る('司令室に雑談が出ない', !(await 字(p, '.ch-右 .awa')).some(t => /寒かった|焼肉/.test(t))); await 話す(p, '.ch-右', '@愛莉 宿の設定を直して', 8000);
  見る('司令室の手紙に雑談が入らない', 預.length + すぐ.length > 0 && !JSON.stringify([預, すぐ]).match(/寒かった|焼肉|ねむい/), [預.length, すぐ.length]);
  雑.length = 0; 返し = () => '【奈央】: はい'; await 部屋へ(p, '雑談'); await 話す(p, '.zd-面', 'お茶ちょうだい', 2500); 見る('雑談の頼みに司令室の話が入らない', 雑.length === 1 && !JSON.stringify(雑).includes('宿の設定を直して')); 見る('前の雑談は渡っている', JSON.stringify(雑[0].前).includes('焼肉'));
  // 門へ書く行は 1行1回
  await p.waitForTimeout(2500); const 雑行 = [...帳.values()].map(v => v.x).filter(x => x.部屋 === '雑談'); 見る('雑談の行は 門へ1回ずつ', 雑行.length > 8 && 雑行.every(x => 書[x.id] === 1), 雑行.map(x => 書[x.id]));

  // ---------- ② もう1つの端末（パソコン）で同じ話
  const q = await 開く(1280, 800); await 部屋へ(q, '雑談'); 見る('パソコンでも同じ雑談', (await 泡(q)).join() === (await 泡(p)).join(), [(await 泡(q)).length, (await 泡(p)).length]); await 写す(q, '5_パソコン');
  見る('広い画面は 一覧も横に出ている', (await 字(q, '.ch-部屋の名')).includes('みんなの雑談')); 見る('パソコン まちがいなし', !q.誤.length && !(await 配線(q)), q.誤);

  // ---------- ③ 円卓
  await p.evaluate(() => { const e = [...document.querySelectorAll('.zd-列 .awa-円卓')][0]; e.click(); }); await p.waitForTimeout(400);
  見る('🎩 で円卓が開き、議題の欄に入る（まだ始まらない）', (await p.locator('.et-面 .nyu-欄').inputValue()) === 'ただいまー、寒かった' && !(await 字(p, '.et-面 .bk-札')).length); await 写す(p, '6_円卓の議題');
  すぐ.length = 0; await 話す(p, '.et-面', '土曜の過ごし方', 900); await 話す(p, '.et-面', 'のんびりしたい', 1500);
  見る('会議が進んで まとめが出る', /おすすめ: 土曜に行く/.test((await 字(p, '.et-面 .bk-巻物')).join()) && すぐ.length === 5, すぐ.length); await 写す(p, '7_まとめ');
  const 預前 = 預.length; await p.evaluate(() => [...document.querySelectorAll('.et-面 .bk-下 button')].find(e => /司令室/.test(e.textContent)).click()); await p.waitForTimeout(500);
  見る('司令室の欄に書くだけ（送らない）', /円卓の会議のまとめ[\s\S]*土曜の過ごし方[\s\S]*土曜に行く/.test(await p.locator('.ch-右 .nyu-欄').inputValue()) && 預.length === 預前); await 写す(p, '8_司令室へ');
  await p.evaluate(() => [...document.querySelectorAll('.土台-メニューの品')].find(e => /円卓の会議/.test(e.textContent)).click()); await p.waitForTimeout(700);
  見る('メニューの窓からも 同じ会議が開く', await p.evaluate(() => document.querySelectorAll('.bk-箱').length === 1 && !!document.querySelector('.bk-頁>.bk-箱') && /土曜に行く/.test(document.querySelector('.bk-頁').innerText))); await 写す(p, '9_窓の円卓');
  await p.evaluate(() => { const x = document.querySelector('.bk-頁').closest('[data-窓]') || document; const c = x.querySelector('.wk-閉') || document.querySelector('.bk-頁 .wk-閉'); if (c) c.click(); }); await p.waitForTimeout(300);
  await 部屋へ(p, '円卓'); 見る('一覧から円卓を開く', (await 字(p, '.et-面 .bk-箱')).length === 1); 見る('スマホ 終わりまでまちがいなし', !p.誤.length, p.誤);

  }
  // ---------- ④ 形: 小さい窓でも 欄・最新へ・タブが重ならない
  if (組 !== '話') for (const [幅, 高] of [[360, 560], [390, 800], [820, 700], [1280, 800]]) {
    if (!帳.size) for (let i = 0; i < 24; i++) 帳.set('wtameshi' + (100 + i), { x: { id: 'wtameshi' + (100 + i), だれ: i % 3 ? ['愛莉', 'ミスト', '奈央', 'ヒナタ', 'セツナ'][i % 5] : 'けんじ', 文: '見本の' + (i + 1) + '行め。みんなで話しているところだよ', 時: Date.now() - 9e6 + i * 6e4, 更: Date.now() - 9e6 + i * 6e4, 部屋: '雑談' }, t: ++時計 });
    const s = await 開く(幅, 高);
    for (const n of ['雑談', '円卓']) {
      await 部屋へ(s, n); if (n === '雑談') { await s.evaluate(() => { document.querySelector('.zd-列').scrollTop = 0; }); await s.waitForTimeout(300); }
      const r = await s.evaluate(n => { const 面 = document.querySelector(n === '雑談' ? '.zd-面' : '.et-面'), 欄 = 面.querySelector('.nyu').getBoundingClientRect(), 棒 = document.querySelector('.土台-札たち').getBoundingClientRect(), 最 = 面.querySelector('.ch-最新へ'), 最r = 最 && !最.hidden ? 最.getBoundingClientRect() : null, 頭 = 面.querySelector('.ch-外頭').getBoundingClientRect(), 主 = 面.querySelector(n === '雑談' ? '.zd-列' : '.bk-札たち').getBoundingClientRect();
        const 重 = (a, b) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1; return { 欄と棒: 重(欄, 棒), 欄が画面の中: 欄.bottom <= innerHeight + 1 && 欄.height > 20, 最新と欄: 最r ? 重(最r, 欄) : null, 主の高さ: Math.round(主.height), 横はみ出し: 面.scrollWidth > 面.clientWidth + 1, 頭: Math.round(頭.height) }; }, n);
      見る(幅 + '×' + 高 + ' ' + n + ' 重ならない', !r.欄と棒 && r.欄が画面の中 && !r.最新と欄 && r.主の高さ >= 44 && !r.横はみ出し, r); await 写す(s, '形_' + 幅 + '_' + n);
    }
    await s.context().close();
  }
  await b.close(); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})();
