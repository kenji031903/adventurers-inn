// 日々の口の試し（12-22 セツナ・戻り止め）: 門が 毎日の道具を新しい口へ回すこと、口が止まった時に 読む道は前の道へ戻り、書く道は二重にならないこと。
//   外へは何も出ない（にせの口2つを手元に立てる）。使い方: node chat-koe/試し/日々の口の試し.js
const fs = require('fs'), path = require('path'), os = require('os'), http = require('http'), { pathToFileURL } = require('url');
const 根 = path.resolve(__dirname, '..', '..'); let 失 = 0; const 見る = (名, ok, 補) => { if (!ok) 失++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : '  ← ' + (補 || ''))); };
(async () => {
  // 門をそのまま動かす（Cloudflare だけの物は つくり物に）
  const 仮 = fs.mkdtempSync(path.join(os.tmpdir(), 'mon-')); ['yado-gate', 'yado-line', 'yado-shirabe', 'yado-e', 'yado-hibi'].forEach(n => {
    let s = fs.readFileSync(path.join(根, n + '.js'), 'utf8').replace(/from '\.\/(yado-[a-z]+)\.js'/g, "from './$1.mjs'").replace(/import \{ DurableObject \} from 'cloudflare:workers';/, 'class DurableObject { constructor(c, e) { this.ctx = c; this.env = e; } }');
    if (n === 'yado-gate') { const 前 = s; s = s.replace('async function 通った人か(req) {', "async function 通った人か(req) { return '人';"); if (s === 前) throw new Error('門の形が変わった'); } fs.writeFileSync(path.join(仮, n + '.mjs'), s); });
  const 門 = (await import(pathToFileURL(path.join(仮, 'yado-gate.mjs')))).default, 日々 = await import(pathToFileURL(path.join(仮, 'yado-hibi.mjs')));
  const 記 = { 前: [], 新: [] }; let 様 = 'よい';
  const 立てる = 名 => new Promise(ok => { const s = http.createServer((q, r) => { let a = []; q.on('data', c => a.push(c)).on('end', () => { const m = JSON.parse(Buffer.concat(a)); 記[名].push(m.塊 + '/' + m.すること); r.setHeader('content-type', 'application/json');
    if (名 === '前') return r.end(JSON.stringify({ どこ: '前', 鍵: m.鍵 === 'かぎ' }));
    if (様 === '切れる') return q.socket.destroy(); if (様 === '500') { r.statusCode = 500; return r.end('<html>'); } if (様 === 'ログイン') { r.statusCode = 403; return r.end('<html>'); } if (様 === '変') return r.end('<!DOCTYPE html><html>エラー'); if (様 === '道がない') return r.end('{"道がない":true,"まちがい":"この口にはない道"}'); if (様 === '鍵') return r.end('{"まちがい":"鍵がちがう"}'); if (様 === '空') return r.end('null');
    r.end(JSON.stringify({ どこ: '新', 鍵: m.鍵 === 'かぎ', データ: m.データ })); }); }).listen(0, () => ok(s)); });
  const 前鯖 = await 立てる('前'), 新鯖 = await 立てる('新'), 前口 = 'https://script.google.com/macros/s/mae/exec', 元 = globalThis.fetch;
  globalThis.fetch = (u, o) => 元(String(u) === 前口 ? 'http://localhost:' + 前鯖.address().port + '/' : u, o);
  const env = { YADO_KEY: 'かぎ', HONKAN_URL: 前口, HIBI_URL: 'http://localhost:' + 新鯖.address().port + '/', HIBI_試し: 1 }, ctx = { waitUntil() { } };
  const 呼ぶ = async (塊, する, d, e) => { const r = await 門.fetch(new Request('https://yado.invalid/_saki?塊=' + encodeURIComponent(塊) + '&する=' + encodeURIComponent(する), { method: 'POST', body: JSON.stringify(d || {}) }), e || env, ctx); return { 番: r.status, j: await r.json() }; };
  let r = await 呼ぶ('絵日記', '目録', {}, Object.assign({}, env, { HIBI_URL: '' })); 見る('住所が空なら 今までどおり前の道', r.j.どこ === '前' && r.j.鍵 && !記.新.length);
  r = await 呼ぶ('絵日記', '1日', { 日: '2026-12-22' }); 見る('絵日記は新しい口へ・データと鍵が渡る', r.j.どこ === '新' && r.j.鍵 && r.j.データ.日 === '2026-12-22', JSON.stringify(r));
  for (const x of [['チャット', '話す'], ['根幹', '預けた手紙'], ['根幹', '引き出しを見る'], ['根幹', '引き出しの写し'], ['知識の書庫', 'constructor'], ['郵便箱', '様子']]) { r = await 呼ぶ(x[0], x[1]); 見る('表にない道は前の道: ' + x.join('/'), r.j.どこ === '前'); }
  for (const y of ['切れる', '500', '変', 'ログイン', '道がない', '鍵']) {
    様 = 'よい'; await 呼ぶ('絵日記', '目録'); 様 = y; 記.前 = []; 記.新 = [];
    r = await 呼ぶ('受け渡し箱', '一覧'); 見る('口が ' + y + ' の時、読む道は前の道で読める', r.j.どこ === '前', JSON.stringify(r));
    r = await 呼ぶ('受け渡し箱', '置く', { 文: 'a' }); const 回す = ['ログイン', '道がない', '鍵'].includes(y);
    見る('口が ' + y + ' の時、書く道は ' + (回す ? '前の道へ回る（まだ何もしていないと分かる）' : '前の道で送り直さない（二重にしない）'), 回す ? r.j.どこ === '前' : /口につながらない/.test(r.j.まちがい) && !記.前.includes('受け渡し箱/置く'), JSON.stringify(r) + 記.前);
  }
  様 = 'よい'; await 呼ぶ('絵日記', '目録'); 様 = '空'; r = await 呼ぶ('根幹', '進捗の行'); 見る('空の返事（null）もそのまま', r.番 === 200 && r.j === null);
  様 = '切れる'; for (let i = 0; i < 3; i++) await 呼ぶ('絵日記', '目録'); 記.新 = []; r = await 呼ぶ('絵日記', '目録'); const w = await 呼ぶ('受け渡し箱', '置く', { 文: 'b' }); 見る('3回続けて止まったら 2分は新しい口を呼ばない（書く道も前の道で通る）', !記.新.length && r.j.どこ === '前' && w.j.どこ === '前');
  // 門の表と 口の表が同じ
  const 頭 = fs.readFileSync(path.join(根, 'hibi-no-kuchi', '頭.gs'), 'utf8'), 口の表 = new Function(/var HIBI_道 = \{[\s\S]*?\n\};/.exec(頭)[0] + 'return HIBI_道')(); 見る('門の表と口の表が同じ', JSON.stringify(口の表) === JSON.stringify(日々.日々の道));
  fs.rmSync(仮, { recursive: true, force: true }); 前鯖.close(); 新鯖.close(); process.exit(失 ? 1 : 0);
})().catch(e => { console.log('❌ 止まった', e.stack); process.exit(1); });
