// お願いの札の試し（12-25 けんじが 奈央の1対1で予定を頼んだら「開発のチャットで」と断られた）。使い方:  NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/お願いの札の試し.js [写す先] [形|一|他]（組を書くと その組だけ。同時に走らせられる）
// ・にせの門と作りもののせりふ。本物の宿・鍵・AI・カレンダーには触らない
// ・見る所: だれとの話でも札が出る／パソコンへ手紙を出さない／押すまで書かない・押したら1回だけ／直した時に前の札が押せなくなる／入れる頼みでない時は 今までの道へ
const fs = require('fs'), path = require('path'), 根 = path.resolve(__dirname, '..', '..'), 先 = process.argv[2] || '', 組 = process.argv[3] || '';
let 落ち = 0; function 見る(名, ok, 補) { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + (補 === undefined ? '' : JSON.stringify(補)))); }
process.env.TZ = 'Asia/Tokyo'; // 機械が世界の時刻でも、日にちは日本で数える（朝9時前に1日ずれていた）
const 日の = n => { const d = new Date(Date.now() + n * 864e5); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };
const 本人の言葉 = 'ねえねえ、今日の１８：００に　料理する　の予定をいれて！タスクに食材を買う　もお願い';

function 形の組() {
  let 品 = null; const 道 = { 部品: { 要() { } }, 掲示板: { 聞く() { } }, 合図: {}, お願い: { 預ける: x => { 品 = x; } } };
  new Function('土台', fs.readFileSync(path.join(根, 'chat-koe/塊/お願いの札.js'), 'utf8'))({ 塊を登録: (_, f) => f(道) });
  const 頼 = [本人の言葉, '明日10時に歯医者入れて', '予定に美容院いれといて', 'タスクに「月報を出す」追加して', '牛乳買うのやることに', '買い物リストに卵を足して', '来週の金曜15時に面談、カレンダーに入れてほしい', 'メモして: 灯油は18リットル', 'ホワイトボードに 電球 って書いておいて', '1/9 10:00 歯医者 予定お願い', 'やることに宿の画面の直しを追加して', '221 歯医者 10.20 15:00', '２２３ 月報を出す', '27日に大掃除って登録して', 'リマインドして、夕方に洗濯物', '予定入れてくれる？30日の14時に髪切る', '明日の予定に散歩を入れたい'];
  const ちがう = ['今日の予定は？', '予定を消して', '明日の歯医者を15時に変更して', '予定入れておいたよ', '宿の予定の画面に色を付けて', 'カレンダーにボタンを追加して', 'コーヒー入れてくれた', 'お茶いれてほしい', 'タスクが多くて疲れた', '今日は料理したよ', '昨日メモしてたやつ見つけた', 'この機能、予定の所に実装して', '予定の入れ方を教えて、やり方がわからない', 'もう死にたいってメモして', 'おはよう', '明日晴れるかな', '予定もう入れてあるよ', 'お願い、ちょっと聞いて'];
  頼.forEach(t => 見る('頼みと見る: ' + t.slice(0, 26), 品.頼みか(t))); ちがう.forEach(t => 見る('頼みと見ない: ' + t.slice(0, 26), !品.頼みか(t)));
  const 札 = { 頼み: { 状: '', 品: [1] } }, 聞 = { 頼み: { 状: '聞', 品: [] } };
  見る('続き: うん・はい・お願い は 押してね', ['うん', 'はい！', 'お願いします', 'それでいいよ', '入れて'].every(t => 品.続きか(t, 札) === 'うん'), ['うん', 'はい！', 'お願いします', 'それでいいよ', '入れて'].map(t => 品.続きか(t, 札)));
  見る('続き: 直しの言葉・日にちの答え', ['やっぱり19時で', '明日じゃなくて明後日', '牛乳もお願い'].every(t => 品.続きか(t, 札) === '続き') && 品.続きか('あさって', 聞) === '続き' && 品.続きか('30日', 聞) === '続き');
  見る('続き: ほかの話は いつもの道', ['ありがとう', 'ところで夕飯なにがいい？', '今日は寒いね、風が強くて帰り道が大変だったよ'].every(t => 品.続きか(t, 札) === ''), ['ありがとう', 'ところで夕飯なにがいい？'].map(t => 品.続きか(t, 札)));
  見る('10分をすぎた札には つながらない', !品.開いた札([{ だれ: '奈央', 文: 'x', 時: Date.now() - 11 * 60e3, 頼み: { 状: '', 品: [1] } }]) && !!品.開いた札([{ だれ: '奈央', 文: 'x', 時: Date.now(), 頼み: { 状: '', 品: [1] } }, { だれ: 'けんじ', 文: 'うん', 時: Date.now() }]));
  const y = 品.拾う('〔予定｜会議｜2026-12-28｜9時｜｜〕\n〔予定｜会議｜2026-12-28｜9:00｜10:00｜〕\n〔やること｜卵｜なし〕\n〔予定｜変｜2027-02-31｜｜｜〕\nこれで入れますね？\n〔メモ｜途中で切れ');
  見る('印: 1時間の長さを足す・同じ物は1つ・ない日は外す・切れを見つける', y.品.length === 2 && y.品[0].終わり === '10:00' && y.品[1].日 === '' && /日にち/.test(y.だめ) && y.切れ && y.文 === 'これで入れますね？', y);
}

// 声で話す の 話を送る を 本物の字のまま取り出して動かす（マイクと音は にせ）
async function 声の組() {
  const 元 = fs.readFileSync(path.join(根, 'chat-koe/塊/声で話す.js'), 'utf8'), i = 元.indexOf('  function 話を送る('), 体 = 元.slice(i, 元.indexOf('\n  }\n', i) + 5);
  let 品 = null; const 道 = { 部品: { 要() { } }, 掲示板: { 聞く() { } }, 合図: {}, お願い: { 預ける: x => { 品 = x; } } }; new Function('土台', fs.readFileSync(path.join(根, 'chat-koe/塊/お願いの札.js'), 'utf8'))({ 塊を登録: (_, f) => f(道) });
  for (const [名, 聞く答え, 言葉, 期待] of [['頼み', { 文: 'これで入れますね？', 頼み: { 品: [{ 種: 'やること', 題: '卵' }], 状: '' } }, 'タスクに卵を入れて', '札'], ['頼みでない', null, 'タスクに卵を入れて', '道'], ['ふつうの話', null, 'おはよう', '道'], ['うん', null, 'うん', '押して']]) {
    const 帳 = 名 === 'うん' ? [{ だれ: '奈央', 部屋: 'みんな', 文: 'これで入れますね？', 時: Date.now(), 頼み: { 品: [1], 状: '' } }] : [], 呼 = [], 声 = [], 聞 = [], 状 = { 中: false };
    const 道具 = { 道: { 声で話す: '話' }, 部品: { 文を整える: t => t }, 口: { 呼ぶ: (m, d) => { 呼.push(d); return Promise.resolve({ 文: 'ふつうの返事', だれ: '奈央' }); } }, 話: { 前: () => [], 全部: () => 帳, 足す: (だれ, 文, o) => { 帳.push(Object.assign({ だれ, 文, 時: Date.now() }, o)); } }, 声: { さえぎる() { }, 済んだら: f => f(), 読む() { } }, お願い: Object.assign({}, 品, { 聞く: o => { 聞.push(o); return Promise.resolve(聞く答え); } }) };
    const 送る = new Function('道具', '状', '声', `var 中 = false, 待ち = [], 今 = { 部屋: 'みんな', 口調の頭: '頭' }, 番 = 0, みんな = false, 開いた = true, 前の秒 = '', 代わり = { checked: false }, 端末の声 = {}, 返事待ち = 0; function 名() { return '奈央'; } function 別の声() { return true; } function 声の人() { return '奈央'; } function 声idを作る() { return 'x'; } function 声を待つ() { } function 様子() { } function 言う(t) { 状.言 = t; } function 追う() { } function 鳴らす字() { } function 話し終えた() { 中 = false; } function 人の声で読む(t) { 声.push(t); return Promise.resolve(); }\n${体}\nreturn function (t) { 話を送る(t); return function () { return 中; }; };`)(道具, 状, 声);
    const 中か = 送る(言葉); await new Promise(f => setTimeout(f, 20)); const 末 = 帳[帳.length - 1];
    見る('声: ' + 名, !中か() && (期待 === '札' ? !呼.length && 聞.length === 1 && 末.頼み.品.length === 1 && 末.宛先[0] === '奈央' && 声[0] === 'これで入れますね？' : 期待 === '押して' ? !呼.length && !聞.length && /押すと入るよ/.test(声[0]) : 呼.length === 1 && 声[0] === 'ふつうの返事'), [中か(), 呼.length, 聞.length, 末, 声]);
  }
}

(async () => {
  if (!組 || 組 === '形') { 形の組(); await 声の組(); }
  if (組 === '形') { console.log(落ち ? '❌ 落ちた ' + 落ち + ' 件' : '✅ ぜんぶ通った'); process.exit(落ち ? 1 : 0); }
  const { chromium } = require('playwright'), b = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox'] });
  const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.webmanifest': 'application/json' };
  const 帳 = new Map(), すぐ = [], 預 = [], 宿 = [], 客 = [], 雑 = []; let 返し = () => '〔本体へ〕', 時計 = Date.now(), 月 = {}, やる = [], だめ = '', 手紙の答え = '';
  async function 開く(幅, 高, ctx) {
    ctx = ctx || await b.newContext({ viewport: { width: 幅, height: 高 }, serviceWorkers: 'block', timezoneId: 'Asia/Tokyo' }); const p = await ctx.newPage(); p.誤 = []; p.on('pageerror', e => p.誤.push(String(e).slice(0, 200)));
    await p.route(/.*/, async r => {
      const q = r.request(), u = new URL(q.url()); if (u.hostname !== 'yado.test') return r.abort(); const 体 = q.postData() || '';
      if (u.pathname === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
      if (u.pathname === '/_kotae') { const d = JSON.parse(体 || '{}'); if (d.話) { const から = +d.話.から || 0; (d.話.出す || []).forEach(x => 帳.set(x.id, { x, t: ++時計 })); return r.fulfill({ json: { 行々: [...帳.values()].filter(v => v.t > から).map(v => v.x), 今: 時計 + 3000 } }); } return r.fulfill({ json: { 値: {}, 答え: [], 帳: [] } }); }
      if (u.pathname === '/_shoutai') { const d = JSON.parse(体 || '{}'); if (d.様子) return r.fulfill({ json: { 子: {} } }); 客.push(d); return r.fulfill({ json: { 文: '客の返事だ', 残り: 50 } }); }
      if (u.pathname === '/_saki') {
        const 道 = u.searchParams.get('塊') + '/' + u.searchParams.get('する'), d = JSON.parse(体 || 'null') || {};
        if (道 === 'チャット/話す') { すぐ.push(d); await new Promise(f => setTimeout(f, 150)); if (d.会議 && 返し === null) return r.fulfill({ json: { 無: true, わけ: '試し' } }); return r.fulfill({ json: { 文: d.会議 ? 返し(d) : '受けとりました。見てみますね', だれ: '愛莉' } }); }
        if (道 === 'チャット/みんな') { 雑.push(d); return r.fulfill({ json: { 文: '【奈央】: これで入れますね？\n〔やること｜卵を買う｜〕', だれ: '愛莉' } }); }
        if (/^カレンダー\//.test(道)) {
          宿.push([道, d]); await new Promise(f => setTimeout(f, 200)); if (だめ && 道.endsWith(だめ)) return r.fulfill({ json: { 済: false, わけ: '試しのだめ' } });
          if (道.endsWith('/始め')) return r.fulfill({ json: { 済: true, 暦: [{ id: 'hoka', 名: 'ほか' }, { id: 'omo', 名: 'けんじ', 主: true }], 月の予定: { 済: true, 予定: { omo: 月 } } } });
          if (道.endsWith('/やることの一覧')) return r.fulfill({ json: { 済: true, やること: やる } }); return r.fulfill({ json: { 済: true, id: 't1' } });
        }
        if (/預け/.test(道) || /引き出しで話す/.test(体)) 預.push([道, d]);
        return r.fulfill({ status: 502, json: { わけ: '試し' } });
      }
      if (u.pathname === '/_tegami') { const d = JSON.parse(体 || '{}'); if (d.様子) return r.fulfill({ json: { 見張り: 1000 } }); if (d.出す) { 預.push(['門', d.出す]); return r.fulfill({ json: { 受けた: true } }); } return r.fulfill({ json: { 返事: 手紙の答え && 預.length ? [Object.assign({ id: 預[預.length - 1][1].id }, { 本文: 手紙の答え, 状態: '済み' })] : [], 答え: [] } }); }
      if (u.pathname.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
      let f = path.join(根, decodeURIComponent(u.pathname)); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({ status: 404, body: '' });
      return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
    });
    await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(2600);
    await p.evaluate(() => { if (!document.documentElement.hasAttribute('data-話す')) document.querySelector('.土台-灯').click(); }); await p.waitForTimeout(800);
    await p.evaluate(() => { const f = [...document.querySelectorAll('.土台-札')].find(e => /チャット/.test(e.textContent)); if (f) f.click(); }); await p.waitForTimeout(400); return p;
  }
  const 写す = async (p, 名) => { if (先) await p.screenshot({ path: path.join(先, 名 + '.png') }); };
  const 部屋へ = async (p, 名) => { await p.evaluate(() => { const m = [...document.querySelectorAll('.ch-頭の戻る')].find(e => e.offsetParent); if (m) m.click(); }); await p.waitForTimeout(200); const ok = await p.evaluate(n => { const e = [...document.querySelectorAll('.ch-部屋の行')].find(e => e.getAttribute('data-部屋') === n || (e.querySelector('.ch-部屋の名') || e).textContent.trim().startsWith(n)); if (e) e.click(); return !!e; }, 名); await p.waitForTimeout(400); if (!ok) 見る('部屋がある: ' + 名, false, await p.evaluate(() => [...document.querySelectorAll('.ch-部屋の行')].map(e => e.getAttribute('data-部屋') + '=' + e.textContent.slice(0, 20)))); };
  const 話す = async (p, t, 待) => { await p.locator('.nyu-欄:visible').first().fill(t); await p.locator('.nyu-送:visible').first().click(); await p.waitForTimeout(待 || 1100); };
  const 札 = p => p.evaluate(() => [...document.querySelectorAll('.zd-札')].filter(e => e.offsetParent).map(e => e.textContent)), 泡 = p => p.evaluate(() => [...document.querySelectorAll('.awa')].filter(e => e.offsetParent).map(e => e.getAttribute('data-名') + ':' + (e.querySelector('.awa-文') || e).textContent));
  const 書いた = () => 宿.map(x => x[0].split('/')[1]).filter(x => !/^(?:月の予定|やることの一覧)$/.test(x)); // 入ったあとの 画面の読み直しは数えない
  const 空に = () => { すぐ.length = 預.length = 宿.length = 客.length = 雑.length = 0; }, 今日 = 日の(0), 料理 = () => '〔予定｜料理する｜' + 今日 + '｜18:00｜｜〕\n〔やること｜食材を買う｜〕\nこれで入れますね？';
  const 配線 = p => p.evaluate(() => { const m = document.body.innerText.match(/⚠ 配線[^\n]*/); return m ? m[0] : ''; });

  if (!組 || 組 === '一') {
    const p = await 開く(390, 800); 見る('読みこみでまちがいなし・⚠ 配線なし', !p.誤.length && !(await 配線(p)), [p.誤, await 配線(p)]);
    await 部屋へ(p, '奈央'); 返し = 料理; 空に(); await 話す(p, 本人の言葉);
    見る('奈央: 速い頭を1回だけ・パソコンへは出さない', すぐ.length === 1 && !預.length, [すぐ.length, 預]);
    見る('奈央: 札に2つとも出る（18時・終わりは1時間後）', /18:00〜19:00 料理する/.test((await 札(p)).join()) && /やること: 食材を買う/.test((await 札(p)).join()), await 札(p));
    見る('奈央の敬語の一言・断りの言葉なし', (await 泡(p)).some(x => x === '奈央:これで入れますね？') && !/できない|開発/.test((await 泡(p)).join()), await 泡(p));
    見る('頼みの荷: 口調・今日の日にち・曜日の表・2400字まで', すぐ[0].会議 === true && !すぐ[0].子 && /宿のメイド/.test(すぐ[0].本文) && すぐ[0].本文.includes('今日 ' + 今日) && すぐ[0].本文.length < 2400, すぐ[0] && すぐ[0].本文.length); 見る('押すまで何も書かない', !宿.length, 宿); await 写す(p, '1_奈央の札');
    await p.evaluate(() => { const b = document.querySelector('.zd-入れる'); b.click(); b.click(); }); await p.waitForTimeout(300); await p.evaluate(() => { const b = document.querySelector('.zd-入れる'); if (b) b.click(); }); await p.waitForTimeout(1200);
    見る('何度押しても 書くのは1回ずつ', 書いた().join() === '始め,予定を入れる,やることを足す', 宿); { const 予 = 宿.filter(x => /予定を入れる/.test(x[0])); 見る('予定の中身', 予[0] && 予[0][1].題 === '料理する' && 予[0][1].日 === 今日 && 予[0][1].始め === '18:00' && 予[0][1].暦 === 'omo', 予); }
    見る('入れたよ・ボタンが消える', /✓ 入れたよ/.test((await 札(p)).join()) && !(await p.locator('.zd-入れる:visible').count())); await 写す(p, '2_入れた');
    // 開き直し
    await p.reload(); await p.waitForTimeout(2600); await p.evaluate(() => { if (!document.documentElement.hasAttribute('data-話す')) document.querySelector('.土台-灯').click(); }); await p.waitForTimeout(600); await 部屋へ(p, '奈央'); 見る('開き直しても 入れた札のまま（もう押せない）', /✓ 入れたよ/.test((await 札(p)).join()) && !(await p.locator('.zd-入れる:visible').count()), await 札(p));
    // もう入っている物は書かない
    月 = { [今日]: [{ 題: '料理する', 時: '18:00', 終: '19:00', 終日: false }] }; 空に(); await 話す(p, 本人の言葉); await p.locator('.zd-入れる:visible').click(); await p.waitForTimeout(1100);
    見る('同じ予定がもうあれば 書かない・そう言う', !宿.some(x => /予定を入れる/.test(x[0])) && 宿.some(x => /足す/.test(x[0])) && /もう入っていたよ/.test((await 札(p)).join()), [宿, await 札(p)]); 月 = {};
    // だめ → もう一度（やることは一覧を見てから）
    空に(); だめ = 'やることを足す'; 返し = () => '〔やること｜手紙を出す｜〕\nこれで入れますね？'; await 話す(p, 'タスクに手紙を出す入れて'); await p.locator('.zd-入れる:visible').click(); await p.waitForTimeout(700); 見る('だめな時は わけ と もう一度', /試しのだめ/.test((await 札(p)).join()) && /もう一度入れる/.test((await 札(p)).join()), await 札(p));
    だめ = ''; やる = [{ id: 'a', 題: '手紙を出す', 期日: '' }]; 宿.length = 0; await p.locator('.zd-入れる:visible').click(); await p.waitForTimeout(900); 見る('じつは入っていたら 二重に書かない', 宿.length && 宿.every(x => /やることの一覧$/.test(x[0])) && /もう入っていたよ/.test((await 札(p)).slice(-1)[0]), 宿); やる = [];
    // うん・直し・やめる
    返し = () => '〔予定｜散歩｜' + 日の(1) + '｜18:00｜｜〕\nこれで入れますね？'; await 話す(p, '明日18時に散歩いれて'); 空に(); await 話す(p, 'うん'); 見る('「うん」では書かず、押す所を言う（AIも手紙も呼ばない）', !宿.length && !すぐ.length && !預.length && /押すと入るよ/.test((await 泡(p)).join() + await p.evaluate(() => document.querySelector('.ch-列').innerText)), await 泡(p));
    返し = d => /前の札/.test(d.本文) ? '〔差しかえ〕\n〔予定｜散歩｜' + 日の(1) + '｜19:00｜｜〕\n19時に直しました。これで入れますね？' : '〔本体へ〕'; await 話す(p, 'やっぱり19時で');
    let s = await 札(p); 見る('直したら 前の札は押せない・新しい札だけ', /下の札に替えたよ/.test(s[s.length - 2]) && /19:00〜20:00 散歩/.test(s[s.length - 1]) && await p.locator('.zd-入れる:visible').count() === 1, s); await 写す(p, '3_直した');
    await p.locator('.zd-やめる:visible').click(); await p.waitForTimeout(300); 見る('やめる で何も書かない', !宿.length && /やめたよ/.test((await 札(p)).slice(-1)[0]));
    // 日にちを聞く → 答え
    返し = () => '何日の予定ですか？'; 空に(); await 話す(p, '美容院の予定いれて'); 見る('日にちが分からない時は 聞くだけ（札は出ない）', (await 泡(p)).slice(-1)[0] === '奈央:何日の予定ですか？' && !(await p.locator('.zd-入れる:visible').count()), await 泡(p));
    返し = () => '〔予定｜美容院｜' + 日の(5) + '｜｜｜〕\nこれで入れますね？'; await 話す(p, '30日'); 見る('日にちだけの答えで 札になる（終日）', /終日 美容院/.test((await 札(p)).slice(-1)[0]) && !預.length && /美容院の予定/.test(JSON.stringify(すぐ[1].前)), await 札(p)); await p.locator('.zd-やめる:visible').click();
    // 入れる頼みでない・速い頭が休み → 今までの道
    返し = () => '〔本体へ〕'; 空に(); await 話す(p, 'タスクにする仕組みの使い方をお願い', 1800); 見る('入れる頼みでなければ 今までどおりパソコンへ・手紙に札の添え書き', 預.length === 1 && /断ったり、ほかのチャットへ行かせたりしない/.test(JSON.stringify(預)), 預.map(x => JSON.stringify(x).slice(0, 300)));
    返し = null; 空に(); await 話す(p, '明日7時にゴミ出し入れて', 1800); 見る('速い頭が休みの時も 言葉は消えず パソコンへ', 預.length === 1, 預.length);
    返し = () => '入れました！\n〔やること｜卵｜〕'; 空に(); await 話す(p, 'やることに卵を足して'); 見る('まだなのに「入れました」とは言わない', (await 泡(p)).slice(-1)[0] === '奈央:これで入れていい？', (await 泡(p)).slice(-1)); 見る('終わりまで まちがいなし', !p.誤.length, p.誤);
  }
  if (!組 || 組 === '他') {
    let p = await 開く(390, 800);
    for (const [名, 口調] of [['愛莉', '看板娘'], ['ミスト', '女騎士'], ['ヒナタ', '情報屋'], ['セツナ', '年上のお姉さん']]) {
      await 部屋へ(p, 名); 返し = () => '〔予定｜料理する｜' + 今日 + '｜18:00｜｜〕\nけんじくん、これで入れる？'; 空に(); await 話す(p, 本人の言葉); const s = await 札(p), a = (await 泡(p)).slice(-1)[0];
      見る(名 + 'の1対1でも札・手紙も鈴も出さない・呼び方', /料理する/.test(s.join()) && すぐ.length === 1 && !預.length && すぐ[0].本文.includes(口調) && !すぐ[0].子 && a === 名 + ':' + (名 === 'セツナ' ? 'ケンジ' : 'けんじ') + '、これで入れる？', [s, すぐ.length, 預.length, a]); await p.locator('.zd-やめる:visible').last().click(); await p.waitForTimeout(200);
    }
    await 部屋へ(p, '愛莉'); 空に(); await 話す(p, '221 歯医者 1.9 15:00', 1800); 見る('愛莉の 221 は 今までどおり パソコンの愛莉へ', 預.length === 1 && !すぐ.some(x => x.会議), [預.length, すぐ.length]);
    空に(); await 話す(p, 'おはよう', 900); 見る('ふつうの話は 札にならず 本人へ1通だけ（チャット 版113 から 軽い話も本人へ）', !すぐ.some(x => x.会議) && 預.length === 1, [すぐ.length, 預.length]);
    await 部屋へ(p, '三人'); 返し = 料理; 空に(); await 話す(p, '@愛莉 @セツナ ' + 本人の言葉, 1500); 見る('3人の部屋: 2人にあてても 札は1枚', (await 札(p)).length === 1 && すぐ.length === 1 && !預.length, [await 札(p), すぐ.length, 預.length]); await 写す(p, '4_3人の部屋');
    for (const n of ['Qwen', 'Gemma']) { await 部屋へ(p, n); const 呼 = n === 'Qwen' ? 'ゴウ' : 'スイ'; 空に(); 返し = () => '〔予定｜料理する｜' + 今日 + '｜18:00｜｜〕\nこれで入れとくか？'; await 話す(p, 本人の言葉); 見る(呼 + 'の部屋でも札・その子のAIには渡さない', /料理する/.test((await 札(p)).join()) && !客.length && すぐ.length === 1 && すぐ[0].本文.includes(呼), [await 札(p), 客.length, すぐ.length]); }
    await 写す(p, '5_招待した子'); await p.locator('.zd-入れる:visible').click(); await p.waitForTimeout(900); 見る('招待した子の札も 押したら1回だけ入る', 書いた().join() === '始め,予定を入れる', 宿); 空に(); await 話す(p, 'やあ、調子どう'); 見る('ふつうの話は その子が返す', 客.length === 1 && !すぐ.length, [客.length, すぐ.length]);
    await 部屋へ(p, '雑談'); 空に(); await 話す(p, '@ゴウ 卵を買う をタスクに入れて', 3200); 見る('雑談で お客だけを呼んで頼んでも 宿の子が札を出す', 雑.length === 1 && /卵を買う/.test((await 札(p)).join()), [雑.length, await 札(p)]);
    見る('終わりまで まちがいなし・⚠ 配線なし', !p.誤.length && !(await 配線(p)), [p.誤, await 配線(p)]);
    // 2つの端末: 片方で押したら もう片方も押せなくなる・形
    for (const [幅, 高, 名] of [[320, 480, '小窓'], [1280, 800, 'パソコン']]) { const q = await 開く(幅, 高); await 部屋へ(q, '奈央'); 返し = () => '〔予定｜とても長い題の予定で折り返しを見るためのもの｜' + 日の(2) + '｜9:30｜11:00｜駅前の大きな本屋の2階〕\n〔メモ｜電球を買う〕\nこれで入れますね？'; 空に(); await 話す(q, '予定とメモに入れて'); const は = await q.evaluate(() => { const e = [...document.querySelectorAll('.zd-札')].pop().getBoundingClientRect(), 棒 = [...document.querySelectorAll('.zd-札の下 button')].filter(b => b.offsetParent).map(b => b.getBoundingClientRect().height); return { 右: e.right <= innerWidth, 左: e.left >= 0, 高: Math.min(...棒) }; }); 見る(名 + ': 札がはみ出さない・指で押せる大きさ', は.右 && は.左 && は.高 >= 44, は); await 写す(q, '6_' + 名); if (名 === 'パソコン') { await q.locator('.zd-入れる:visible').last().click(); await q.waitForTimeout(1000); 見る('ホワイトボードのメモも まとめて入る', /✓ 入れたよ/.test((await 札(q)).slice(-1)[0]), await 札(q)); } await q.context().close(); }
  }
  await b.close(); console.log(落ち ? '❌ 落ちた ' + 落ち + ' 件' : '✅ ぜんぶ通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.log('❌ まちがい', e); process.exit(1); });
