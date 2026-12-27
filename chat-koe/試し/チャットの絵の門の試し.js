// チャットの絵の棚（門の /_chate・yado-chat-e.js）の試し（12-26 セツナ）。けんじ「俺が送った画像も残るようにしたい」
//   使い方: node chat-koe/試し/チャットの絵の門の試し.js
// ・本物の宿・鍵・Cloudflare には触らない。にせの倉（手元の SQLite）で、置く・読む・いっぱいの時の片づけ・形の確かめ を見る
const fs = require('fs'), path = require('path'), os = require('os'), { pathToFileURL } = require('url'), 根 = path.resolve(__dirname, '..', '..');
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + (補 === undefined ? '' : String(JSON.stringify(補))).slice(0, 600))); };
(async () => {
  const 仮 = fs.mkdtempSync(path.join(os.tmpdir(), 'chate-')), f = path.join(仮, 'yado-chat-e.mjs'); fs.copyFileSync(path.join(根, 'yado-chat-e.js'), f); const M = await import(pathToFileURL(f).href);
  const { DatabaseSync } = require('node:sqlite'), db = new DatabaseSync(':memory:'), 覚え = {}, 数 = { 書: 0, 読: 0 };
  const sql = { exec(q, ...a) { const s = db.prepare(q), 読む = /^\s*SELECT/i.test(q); if (/^\s*(INSERT|DELETE|UPDATE)/i.test(q)) 数.書++; if (読む) 数.読++; const r = 読む ? s.all(...a) : (s.run(...a), []); return { toArray: () => r, one: () => r[0] }; } };
  let 今 = Date.UTC(2026, 11, 26, 6);
  const 倉 = { chat_e: async d => M.チャットの絵の帳(sql, Object.assign({ 今 }, d), 覚え) }, 呼ぶ = d => M.チャットの絵の口(d, 倉);
  const 字 = n => 'QUJD'.repeat(Math.ceil(n / 4)).slice(0, n - n % 4);
  // 1. 置いて読む
  let r = await 呼ぶ({ 置く: [{ 鍵: 'k0123456789a.jpg', 種: '小', 型: 'image/jpeg', b64: 字(4000) }, { 鍵: 'k0123456789a.jpg', 種: '大', 型: 'image/jpeg', b64: 字(200000) }] });
  見る('置く: 小さい絵と中くらいの絵を受ける', r.番号 === 200 && r.本体.受けた.length === 2 && !r.本体.断った.length, r.本体);
  r = await 呼ぶ({ 読む: ['k0123456789a.jpg', 'k00000000000.jpg', '../x.jpg'], 種: '小' });
  見る('読む: 小さい絵が data: の形で返る・無い鍵と形のちがう鍵は入らない', r.番号 === 200 && Object.keys(r.本体.絵).join() === 'k0123456789a.jpg' && r.本体.絵['k0123456789a.jpg'] === 'data:image/jpeg;base64,' + 字(4000), Object.keys(r.本体.絵));
  r = await 呼ぶ({ 読む: ['k0123456789a.jpg'], 種: '大' });
  見る('読む: 中くらいの絵は1枚ずつ', (r.本体.絵['k0123456789a.jpg'] || '').length === 23 + 200000, Object.keys(r.本体.絵));
  // 2. 同じ鍵は書かない（2回届いても増えない）
  const 書前 = 数.書; r = await 呼ぶ({ 置く: [{ 鍵: 'k0123456789a.jpg', 種: '小', 型: 'image/jpeg', b64: 字(4000) }] });
  見る('置く: もう有る鍵は書かずに「受けた」と返す', r.本体.受けた.length === 1 && 数.書 === 書前, [r.本体, 数.書 - 書前]);
  // 3. 形の確かめ
  r = await 呼ぶ({ 置く: [
    { 鍵: 'k0123456789b.jpg', 種: '小', 型: 'image/jpeg', b64: 字(M.小の上 * 2) },      // 大きすぎる
    { 鍵: 'k0123456789c.jpg', 種: '小', 型: 'text/html', b64: 字(400) },               // 絵でない
    { 鍵: 'k0123456789d.jpg', 種: '小', 型: 'image/jpeg', b64: '<script>alert(1)</script>AAAA' }, // base64 でない
    { 鍵: 'k0123456789e.jpg', 種: '中', 型: 'image/jpeg', b64: 字(400) },              // 種がちがう（数えずに捨てる）
    { 鍵: '../../etc/passwd', 種: '小', 型: 'image/jpeg', b64: 字(400) }] });          // 鍵の形がちがう（数えずに捨てる）
  見る('置く: 大きすぎる・絵でない・base64 でない は断る。鍵や種の形がちがう物は受けない', r.本体.受けた.length === 0 && r.本体.断った.length === 3 && r.本体.断った[0].わけ === '大きすぎる', r.本体);
  r = await 呼ぶ({ 読む: ['k0123456789b.jpg', 'k0123456789c.jpg', 'k0123456789d.jpg', 'k0123456789e.jpg'], 種: '小' });
  見る('断った物は置かれていない', Object.keys(r.本体.絵).length === 0, r.本体);
  r = await 呼ぶ({ 読む: Array.from({ length: 60 }, (_, i) => 'k' + String(i).padStart(11, '0') + '.jpg'), 種: '小' });
  見る('読む: 1回に ' + M.一度に + ' 枚までしか引かない', 数.読 > 0 && r.番号 === 200);
  r = await 呼ぶ({ なにか: 1 }); 見る('何をするか分からない頼みは 400', r.番号 === 400, r);
  // 4. 1回の返事が大きくなりすぎない（残りはもう1回聞く）
  const 太 = []; for (let i = 0; i < 24; i++) 太.push({ 鍵: 'f' + String(i).padStart(11, '0') + '.webp', 種: '小', 型: 'image/webp', b64: 字(79000) });
  for (let i = 0; i < 24; i += 8) await 呼ぶ({ 置く: 太.slice(i, i + 8) });
  r = await 呼ぶ({ 読む: 太.map(x => x.鍵), 種: '小' }); const 出た = Object.keys(r.本体.絵).length, 量 = JSON.stringify(r.本体).length;
  見る('読む: 返事は 約' + Math.round(M.返す字の上 / 1e6 * 10) / 10 + 'MB までで切って、入った分だけ返す（' + 出た + '枚・' + Math.round(量 / 1000) + 'KB）。見なかった鍵は 残り で返す', 出た >= 10 && 出た < 24 && 量 < M.返す字の上 + 100000 && Array.isArray(r.本体.残り) && r.本体.残り.length === 24 - 出た && r.本体.残り[0] === 太[出た].鍵, [出た, 量, r.本体.残り]);
  // 5. 古い物は 置く時に消える（起きてから1回）
  今 += M.置く日 + 864e5; delete 覚え.量;
  await 呼ぶ({ 置く: [{ 鍵: 'k9999999999a.jpg', 種: '小', 型: 'image/jpeg', b64: 字(400) }] });
  r = await 呼ぶ({ 読む: ['k0123456789a.jpg', 'k9999999999a.jpg'], 種: '小' });
  見る('120日たった絵は消えて、新しい絵は残る', Object.keys(r.本体.絵).join() === 'k9999999999a.jpg', Object.keys(r.本体.絵));
  // 6. いっぱいの時: 中くらいの絵の古い方から空ける。小さい絵は残る
  db.exec('DELETE FROM chat_e'); delete 覚え.量;
  const 入れる = db.prepare('INSERT INTO chat_e (k, shu, kata, body, n, t) VALUES (?, ?, ?, ?, ?, ?)');
  for (let i = 0; i < M.行の上 / 2; i++) { const k = 'a' + String(i).padStart(11, '0') + '.jpg'; 入れる.run(k, '小', 'image/jpeg', 'QUJD', 4, 今 + i); 入れる.run(k, '大', 'image/jpeg', 'QUJDQUJD', 8, 今 + i); }
  今 += 1e6; r = await 呼ぶ({ 置く: [{ 鍵: 'knew00000001.jpg', 種: '小', 型: 'image/jpeg', b64: 字(400) }, { 鍵: 'knew00000001.jpg', 種: '大', 型: 'image/jpeg', b64: 字(4000) }] });
  const 残 = await 倉.chat_e({ する: '数' }), 古大 = (await 呼ぶ({ 読む: ['a00000000000.jpg'], 種: '大' })).本体.絵, 古小 = (await 呼ぶ({ 読む: ['a00000000000.jpg'], 種: '小' })).本体.絵;
  見る('いっぱいの時: 新しい絵は入る（行は ' + M.行の上 + ' まで）', r.本体.受けた.length === 2 && 残.行 <= M.行の上, [r.本体, 残]);
  見る('いっぱいの時: いちばん古い 中くらいの絵は消え、その小さい絵は残る', !古大['a00000000000.jpg'] && !!古小['a00000000000.jpg'], [古大, 古小]);
  // 6b.（12-27）元の絵: パソコンの見張り（合鍵）が 切れで置く。人が 切れを順に読む
  const 見張り = d => M.チャットの絵の口(d, 倉, '合鍵'), 人 = d => M.チャットの絵の口(d, 倉, '人'), K = 'abcdef012345.png', 頭 = 字(M.切れの上), 尾 = 字(12000);
  r = await 見張り({ 置く: [{ 鍵: K, 種: '元', 型: 'image/png', b64: 頭, 番: 0, 全部: 2 }] }); const r2 = await 見張り({ 置く: [{ 鍵: K, 種: '元', 型: 'image/png', b64: 尾, 番: 1, 全部: 2 }] });
  見る('元の絵: 合鍵が 切れを2つ置ける', r.番号 === 200 && r.本体.受けた.join() === K + '|元0' && r2.本体.受けた.join() === K + '|元1', [r.本体, r2.本体]);
  const c0 = (await 人({ 読む: [K], 種: '元', 番: 0 })).本体, c1 = (await 人({ 読む: [K], 種: '元', 番: 1 })).本体, c2 = (await 人({ 読む: [K], 種: '元', 番: 2 })).本体;
  見る('元の絵: 人が 切れを順に読める（型と全部つき）。無い番は 無', c0.切れ === 頭 && c0.型 === 'image/png' && c0.全部 === 2 && c1.切れ === 尾 && c1.全部 === 2 && c2.無 === true, [c0.全部, c1.全部, c2]);
  見る('元の絵: 無い鍵は 無', (await 人({ 読む: ['ffffffffffff.png'], 種: '元', 番: 0 })).本体.無 === true);
  // 6c.（12-27）けんじが送った絵を パソコンの見張りが 合鍵で読む: 中くらいの絵・1枚ずつ・2日のうち だけ
  const 送K = 'ktsuke000001.jpg'; await 人({ 置く: [{ 鍵: 送K, 種: '小', 型: 'image/jpeg', b64: 字(400) }, { 鍵: 送K, 種: '大', 型: 'image/jpeg', b64: 字(4000) }] });
  const 直 = await 見張り({ 読む: [送K], 種: '大' }), 小直 = await 見張り({ 読む: [送K], 種: '小' }), 二つ = await 見張り({ 読む: [送K, 送K], 種: '大' });
  見る('送った絵: 合鍵が 中くらいの絵を1枚 読める。小さい絵・まとめ読みは だめ', 直.番号 === 200 && /^data:image\/jpeg;base64,/.test(直.本体.絵[送K] || '') && 小直.番号 === 403 && 二つ.番号 === 403, [直.番号, 小直.番号, 二つ.番号]);
  { const もと = 今; 今 += 3 * 864e5; const 古 = await 見張り({ 読む: [送K], 種: '大' }), 人の = await 人({ 読む: [送K], 種: '大' }); 今 = もと; 見る('送った絵: 2日たったら 合鍵では読めない（人は読める）', !古.本体.絵[送K] && !!人の.本体.絵[送K], [古.本体, Object.keys(人の.本体.絵)]); }
  r = await 見張り({ 読む: [K], 種: '元', 番: 0 }); const 小も = await 見張り({ 読む: [K], 種: '小' }), 置小 = await 見張り({ 置く: [{ 鍵: K, 種: '小', 型: 'image/png', b64: 字(400) }] }), 混ぜ = await 見張り({ 置く: [{ 鍵: K, 種: '元', 型: 'image/png', b64: 尾, 番: 0, 全部: 1 }, { 鍵: K, 種: '大', 型: 'image/png', b64: 字(400) }] });
  見る('元の絵: 合鍵は 読めない・元の絵のほかは置けない', r.番号 === 403 && 小も.番号 === 403 && 置小.番号 === 403 && 混ぜ.番号 === 403, [r.番号, 小も.番号, 置小.番号, 混ぜ.番号]);
  r = await 見張り({ 置く: [{ 鍵: 'bbbbbbbbbbbb.png', 種: '元', 型: 'image/png', b64: 字(5000), 番: 0, 全部: 2 }] }); const 大きい = await 見張り({ 置く: [{ 鍵: 'bbbbbbbbbbbb.png', 種: '元', 型: 'image/png', b64: 字(M.切れの上 + 4), 番: 0, 全部: 1 }] }), 多い = await 見張り({ 置く: [{ 鍵: 'bbbbbbbbbbbb.png', 種: '元', 型: 'image/png', b64: 字(400), 番: 0, 全部: 8 }] }), 型ちがい = await 見張り({ 置く: [{ 鍵: 'bbbbbbbbbbbb.png', 種: '元', 型: 'text/html', b64: 字(400), 番: 0, 全部: 1 }] });
  見る('元の絵: 途中の切れが短い・大きすぎる・切れが多すぎる・絵でない型 は断る', [r, 大きい, 多い, 型ちがい].every(x => x.番号 === 200 && !x.本体.受けた.length && x.本体.断った.length === 1), [r.本体, 大きい.本体, 多い.本体, 型ちがい.本体]);
  r = await 見張り({ 置く: [{ 鍵: K, 種: '元', 型: 'image/png', b64: 頭, 番: 0, 全部: 2 }, { 鍵: K, 種: '元', 型: 'image/png', b64: 尾, 番: 1, 全部: 2 }] });
  見る('元の絵: 1回に置けるのは1切れ', r.本体.受けた.length === 1, r.本体);
  今 += M.元の日 + 1e6; 覚え.量 = null; await 呼ぶ({ 置く: [{ 鍵: 'knew00000002.jpg', 種: '小', 型: 'image/jpeg', b64: 字(400) }] });
  見る('元の絵: 7日たったら消える（小さい絵・中くらいの絵は残る）', (await 人({ 読む: [K], 種: '元', 番: 0 })).本体.無 === true && !!(await 呼ぶ({ 読む: ['knew00000001.jpg'], 種: '小' })).本体.絵['knew00000001.jpg']);
  // 7. 門のつなぎ: /_chate が 門の入口・人だけの道・wrangler の「門が先に受ける道」に入っている
  const 門 = fs.readFileSync(path.join(根, 'yado-gate.js'), 'utf8'), 巻 = fs.readFileSync(path.join(根, 'wrangler.jsonc'), 'utf8');
  見る('門: /_chate を門が受ける（静かなファイルに回さない）', /u\.pathname !== '\/_chate'/.test(門) && /u\.pathname === '\/_chate'/.test(門) && /"\/_chate"/.test(巻));
  見る('門: 合鍵が入れるのは /_suzu・/_tegami と、/_chate の「元の絵を置く・送った絵を読む」だけ', /ok === '合鍵' && u\.pathname !== '\/_suzu' && u\.pathname !== '\/_tegami' && u\.pathname !== '\/_chate'\) return/.test(門) && /チャットの絵の口\(d, チャットの絵の倉\(env\), ok === '合鍵' \? '合鍵' : '人'\)/.test(門));
  見る('門: 手紙の返事に 画（鍵と名だけ・6つまで）を残す', /画: 返事の画\(x\.画\)/.test(門) && /function 返事の画\(a\)/.test(門));
  見る('門: 返事の絵/読む は 絵が入っている返事だけ写す', /'返事の絵\/読む': 86400 \* 30/.test(門) && /中身のある時だけ = \{ '返事の絵\/読む'/.test(門) && /写してよい\(組, r\.中\)/.test(門));
  fs.rmSync(仮, { recursive: true, force: true });
  console.log(落ち ? '\n❌ ' + 落ち + ' 件 落ちた' : '\n✅ 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
