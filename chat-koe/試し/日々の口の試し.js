// 日々の口の試し（12-22 セツナ・戻り止め）: 門が 毎日の道具を新しい口へ回すこと、口が止まった時に 読む道は前の道へ戻り、書く道は二重にならないこと。
//   外へは何も出ない（にせの口2つを手元に立てる）。使い方: node chat-koe/試し/日々の口の試し.js
const fs = require('fs'), path = require('path'), os = require('os'), http = require('http'), { pathToFileURL } = require('url');
const 根 = path.resolve(__dirname, '..', '..'); let 失 = 0; const 見る = (名, ok, 補) => { if (!ok) 失++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : '  ← ' + (補 || ''))); };
(async () => {
  // 門をそのまま動かす（Cloudflare だけの物は つくり物に）
  const 仮 = fs.mkdtempSync(path.join(os.tmpdir(), 'mon-')); fs.readdirSync(根).filter(f => /^yado-.*\.js$/.test(f)).map(f => f.slice(0, -3)).forEach(n => {
    let s = fs.readFileSync(path.join(根, n + '.js'), 'utf8').replace(/from '\.\/(yado-[a-z-]+)\.js'/g, "from './$1.mjs'").replace(/import \{ DurableObject \} from 'cloudflare:workers';/, 'class DurableObject { constructor(c, e) { this.ctx = c; this.env = e; } }');
    if (n === 'yado-gate') { const 前 = s; s = s.replace('async function 通った人か(req) {', "async function 通った人か(req) { return '人';"); if (s === 前) throw new Error('門の形が変わった'); } fs.writeFileSync(path.join(仮, n + '.mjs'), s); });
  const 門 = (await import(pathToFileURL(path.join(仮, 'yado-gate.mjs')))).default, 日々 = await import(pathToFileURL(path.join(仮, 'yado-hibi.mjs')));
  const 記 = { 前: [], 新: [] }; let 様 = 'よい';
  const 立てる = 名 => new Promise(ok => { const s = http.createServer((q, r) => { let a = []; q.on('data', c => a.push(c)).on('end', () => { const m = JSON.parse(Buffer.concat(a)); 記[名].push(m.塊 + '/' + m.すること); r.setHeader('content-type', 'application/json');
    if (名 === '前' && m.塊 === '石ころ' && Buffer.concat(a).toString().length > 20000) return r.end('{"まちがい":"大きすぎる"}'); // 本物の前の道と同じ上限
    if (名 === '前') return r.end(JSON.stringify({ どこ: '前', 鍵: m.鍵 === 'かぎ' }));
    if (様 === '一度だけ') { 様 = 'よい'; return q.socket.destroy(); } if (様 === '切れる') return q.socket.destroy(); if (様 === '500') { r.statusCode = 500; return r.end('<html>'); } if (様 === 'ログイン') { r.statusCode = 403; return r.end('<html>'); } if (様 === '変') return r.end('<!DOCTYPE html><html>エラー'); if (様 === '道がない') return r.end('{"道がない":true,"まちがい":"この口にはない道"}'); if (様 === '鍵') return r.end('{"まちがい":"鍵がちがう"}'); if (様 === '空') return r.end('null');
    r.end(JSON.stringify({ どこ: '新', 鍵: m.鍵 === 'かぎ', データ: m.データ })); }); }).listen(0, () => ok(s)); });
  const 前鯖 = await 立てる('前'), 新鯖 = await 立てる('新'), 前口 = 'https://script.google.com/macros/s/mae/exec', 元 = globalThis.fetch;
  globalThis.fetch = (u, o) => 元(String(u) === 前口 ? 'http://localhost:' + 前鯖.address().port + '/' : u, o);
  const env = { YADO_KEY: 'かぎ', HONKAN_URL: 前口, HIBI_URL: 'http://localhost:' + 新鯖.address().port + '/', HIBI_試し: 1 }, ctx = { waitUntil() { } };
  const 呼ぶ = async (塊, する, d, e) => { const r = await 門.fetch(new Request('https://yado.invalid/_saki?塊=' + encodeURIComponent(塊) + '&する=' + encodeURIComponent(する), { method: 'POST', body: JSON.stringify(d || {}) }), e || env, ctx); return { 番: r.status, j: await r.json() }; };
  let r = await 呼ぶ('絵日記', '目録', {}, Object.assign({}, env, { HIBI_URL: '' })); 見る('住所が空なら 今までどおり前の道', r.j.どこ === '前' && r.j.鍵 && !記.新.length);
  r = await 呼ぶ('絵日記', '目録', {}, Object.assign({}, env, { HIBI_止め: 1 })); 見る('戻す印があれば 住所があっても前の道', r.j.どこ === '前' && !記.新.length);
  見る('本物の住所の形を受け、ほかの所は受けない', 日々.日々の住所({ HIBI_URL: ' https://script.google.com/macros/s/AKfycb_-abc123/exec\n' }) && ['http://script.google.com/macros/s/a/exec', 'https://example.com/macros/s/a/exec', 'https://script.google.com/macros/s/a/dev'].every(u => !日々.日々の住所({ HIBI_URL: u })));
  // 倉（Cloudflare の記録の箱）が1日の枠切れで止まっている日も、新しい口は通る
  const 止まった倉 = { idFromName: () => 1, get: () => new Proxy({}, { get: (t, k) => k === 'then' ? undefined : async () => { throw new Error('Exceeded allowed rows written in Durable Objects free tier.'); } }) }, 枠切れ = Object.assign({}, env, { KURA: 止まった倉 }), 待 = [], ctx2 = { waitUntil(p) { 待.push(p); } };
  for (const x of [['絵日記', '目録', 0], ['受け渡し箱', '一覧', 0], ['受け渡し箱', '置く', 1], ['絵日記', 'しまう', 1], ['カレンダー', '始め', 0]]) { const q = await 門.fetch(new Request('https://yado.invalid/_saki?塊=' + encodeURIComponent(x[0]) + '&する=' + encodeURIComponent(x[1]), { method: 'POST', body: '{"a":1}' }), 枠切れ, ctx2), j = await q.json(); 見る('倉が止まっていても新しい口は通る: ' + x[0] + '/' + x[1], q.status === 200 && j.どこ === '新', q.status + JSON.stringify(j)); }
  見る('倉が止まっていても、後ろで投げた物が残らない', (await Promise.allSettled(待)).every(x => x.status === 'fulfilled'));
  記.新 = []; r = await 呼ぶ('絵日記', '1日', { 日: '2026-12-22' }); 見る('絵日記は新しい口へ・データと鍵が渡る', r.j.どこ === '新' && r.j.鍵 && r.j.データ.日 === '2026-12-22', JSON.stringify(r));
  for (const x of [['チャット', '話す'], ['根幹', '預けた手紙'], ['根幹', '引き出しを見る'], ['根幹', '引き出しの写し'], ['知識の書庫', 'constructor'], ['郵便箱', '様子']]) { r = await 呼ぶ(x[0], x[1]); 見る('表にない道は前の道: ' + x.join('/'), r.j.どこ === '前'); }
  for (const y of ['切れる', '500', '変', 'ログイン', '道がない', '鍵']) {
    様 = 'よい'; await 呼ぶ('受け渡し箱', '一覧'); 様 = y; 記.前 = []; 記.新 = [];
    r = await 呼ぶ('受け渡し箱', '一覧'); 見る('口が ' + y + ' の時、読む道は前の道で読める', r.j.どこ === '前', JSON.stringify(r));
    r = await 呼ぶ('受け渡し箱', '置く', { 文: 'a' }); const 回す = ['ログイン', '道がない', '鍵'].includes(y);
    見る('口が ' + y + ' の時、書く道は ' + (回す ? '前の道へ回る（まだ何もしていないと分かる）' : '前の道で送り直さない（二重にしない）'), 回す ? r.j.どこ === '前' : /口につながらない/.test(r.j.まちがい) && !記.前.includes('受け渡し箱/置く'), JSON.stringify(r) + 記.前);
  }
  様 = 'よい'; await 呼ぶ('絵日記', '目録'); 様 = '空'; r = await 呼ぶ('根幹', '進捗の行'); 見る('空の返事（null）もそのまま', r.番 === 200 && r.j === null);
  for (let i = 0; i < 3; i++) { 様 = 'よい'; await 呼ぶ('絵日記', '目録'); } // 数を0に戻す
  様 = '一度だけ'; 記.新 = []; 記.前 = []; r = await 呼ぶ('デザイン帳', '目録'); 見る('読む道は、1回切れても もう1回聞いて新しい口から返す', r.j.どこ === '新' && 記.新.length === 2 && !記.前.length, JSON.stringify(r) + 記.新);
  様 = '一度だけ'; 記.新 = []; r = await 呼ぶ('デザイン帳', '足す', {}); 見る('書く道は もう1回聞かない（二重にしない）', 記.新.length === 1 && /口につながらない/.test(r.j.まちがい), JSON.stringify(r) + 記.新);
  様 = '切れる'; for (let i = 0; i < 3; i++) await 呼ぶ('絵日記', '目録'); 記.新 = []; r = await 呼ぶ('絵日記', '目録'); const w = await 呼ぶ('絵日記', 'しまう', { 文: 'b' }); 見る('同じ道具で3回続けて止まったら 30秒は新しい口を呼ばない（書く道も前の道で通る）', !記.新.length && r.j.どこ === '前' && w.j.どこ === '前', JSON.stringify([r, w, 記.新]));
  様 = 'よい'; r = await 呼ぶ('デザイン帳', '目録'); 見る('ほかの道具が止まっても、デザイン帳は休まない', r.j.どこ === '新', JSON.stringify(r));
  // 新しい口だけの道（いっしょに書く → Google ドキュメント）: 口が古くても・住所が無くても 前の宿へは回さない。口が悪いとも数えない
  const 口2 = await import(pathToFileURL(path.join(仮, 'yado-hibi.mjs')) + '?2'); 様 = 'よい'; 記.前 = []; 記.新 = []; const 直 = async e => JSON.parse(new TextDecoder().decode((await 口2.日々の口で(e || env, 'いっしょに書く', 'ドキュメントにする', JSON.stringify({ 鍵: 'かぎ', 塊: 'いっしょに書く', すること: 'ドキュメントにする', データ: { 題: 'a' } }))).中));
  let q2 = await 直(); 見る('ドキュメントにする は新しい口へ届く', q2.どこ === '新' && q2.データ.題 === 'a', JSON.stringify(q2)); 様 = '道がない'; for (let i = 0; i < 4; i++) q2 = await 直(); 見る('口がまだ古い版なら「道がない」と返る（前の宿は呼ばない）', q2.道がない === true && !記.前.length && 口2.日々の数.戻した === 0, JSON.stringify([q2, 記.前, 口2.日々の数]));
  様 = 'よい'; 見る('住所が無くても 前の宿は呼ばない', (await 直(Object.assign({}, env, { HIBI_URL: '' }))).道がない === true && !記.前.length); r = await 呼ぶ('いっしょに書く', 'ドキュメントにする', { 題: 'b' }, Object.assign({}, env, { HIBI_URL: '' })); 見る('門を通しても同じ', r.j.道がない === true && !記.前.length, JSON.stringify(r));
  // 石ころ: 小さい間は前の道のまま。前の道の2万字をこえる分だけ新しい口へ。口がまだ古い間は 今までと同じに断られる（何も書かれない）。大きさは前の道の数え方（鍵や道の名も入れた全部の字数）で
  const 石 = async n => { 記.前 = []; 記.新 = []; return (await 呼ぶ('石ころ', 'ふくろを書く', { 前の版: 1, 本: { iv: 'aa', 暗: 'A'.repeat(n) } })).j; };
  様 = 'よい'; r = await 石(7000); 見る('石ころは 小さい間は前の道', r.どこ === '前' && !記.新.length, JSON.stringify(r)); r = await 呼ぶ('石ころ', 'ふくろを読む'); 見る('石ころを読むのは新しい口', r.j.どこ === '新'); 様 = '道がない'; r = await 呼ぶ('石ころ', 'ふくろを読む'); 見る('口が止まっていたら 前の道で読む', r.j.どこ === '前'); 様 = 'よい';
  for (const n of [18800, 18900, 19000, 19850, 19900, 20000, 20100, 690000]) { r = await 石(n); 見る('石ころ ' + n + '字は どちらかの道で通る（あいだに穴がない）', r.どこ === '前' || r.どこ === '新' && r.データ.本.暗.length === n, JSON.stringify(r).slice(0, 200)); if (n >= 19000) 見る('石ころ ' + n + '字は新しい口', r.どこ === '新' && !記.前.length); }
  様 = '道がない'; r = await 石(30000); 見る('口がまだ古い版なら、大きい分は 今までと同じに「大きすぎる」と返る', r.まちがい === '大きすぎる', JSON.stringify(r)); r = await 石(7000); 見る('そのあいだも 小さい分は通る', r.どこ === '前');
  様 = 'よい'; await 石(30000); 様 = '切れる'; r = await 石(30000); 見る('大きい分の返事が切れた時は、前の道で送り直さず「届いたか分からない」と返す', /口につながらない/.test(r.まちがい) && 記.新.length === 1 && !記.前.length, JSON.stringify(r)); 様 = 'よい';
  // 門の表と 口の表が同じ
  const 頭 = fs.readFileSync(path.join(根, 'hibi-no-kuchi', '頭.gs'), 'utf8'), 口の表 = new Function(/var HIBI_道 = \{[\s\S]*?\n\};/.exec(頭)[0] + 'return HIBI_道')(); 見る('門の表と口の表が同じ', JSON.stringify(口の表) === JSON.stringify(日々.日々の道));
  // 12-26: 口の表の塊は、本館の窓口（hibiMado_）か この口だけの道（hibiChoku_）の どちらかで受ける。組む.js は hibiChoku_ の塊なら本館の源に窓口が無くても組む（前は手の並びで、書庫の小絵を足し忘れて止まった）
  const 直塊 = require(path.join(根, 'hibi-no-kuchi', '直の塊.js')).直の塊(頭), 窓 = new Set((/function hibiMado_\(塊\) \{[\s\S]*?\n\}/.exec(頭)[0].match(/'([^']+)':\s*塊_/g) || []).map(x => x.slice(1, x.indexOf("'", 1))));
  const 受けない = Object.keys(口の表).filter(k => !直塊.has(k) && !窓.has(k)); 見る('口の表の塊は どれも 本館の窓口か この口だけの道で受ける', !受けない.length && 窓.size >= 10, 受けない);
  見る('この口だけの道（書庫の小絵・返事の絵・書庫の動画…）は 組む.js が本館の窓口を探さない', ['書庫の小絵', '返事の絵', '書庫の動画', '書庫に書く', '外の株', 'いっしょに書く', '根幹', 'セツナの頼み'].every(k => 直塊.has(k)), [...直塊]);
  const 使う名 = (/const 知 = new Set\('([^']+)'/.exec(fs.readFileSync(path.join(根, 'hibi-no-kuchi', '組む.js'), 'utf8')) || ['', ''])[1].split(' '), 足した名 = JSON.parse(fs.readFileSync(path.join(根, 'hibi-no-kuchi', 'appsscript.json'), 'utf8')).dependencies.enabledAdvancedServices.map(x => x.userSymbol); // 12-28: Calendar を足して 組む.js に足し忘れ、出す係の所で止まった
  見る('appsscript.json に足した Google の道具は、組む.js も知っている', 足した名.length >= 2 && 足した名.every(n => 使う名.includes(n)), 足した名);
  見る('組む.js は 手の並びを持たず 直の塊.js を使う', /直の塊\(頭文\)/.test(fs.readFileSync(path.join(根, 'hibi-no-kuchi', '組む.js'), 'utf8')) && !/塊 !== '返事の絵'/.test(fs.readFileSync(path.join(根, 'hibi-no-kuchi', '組む.js'), 'utf8')));
  fs.rmSync(仮, { recursive: true, force: true }); 前鯖.close(); 新鯖.close(); process.exit(失 ? 1 : 0);
})().catch(e => { console.log('❌ 止まった', e.stack); process.exit(1); });
