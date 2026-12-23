// 株の「動いた理由」の口の試し（12-23 セツナ）。使い方: node chat-koe/試し/株の理由の試し.js
// ・yado-kabu.js と yado-shirabe.js は本物をそのまま動かす。にせ物は 開示の口と Groq の返事だけ（外へは1つも出ない）。倉は node の SQLite
const fs = require('fs'), os = require('os'), path = require('path'), { DatabaseSync } = require('node:sqlite'), { pathToFileURL } = require('url');
const 根 = path.resolve(__dirname, '..', '..'); let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補 === undefined ? '' : 補).slice(0, 600))); };
const 本物の口 = globalThis.fetch;
(async () => {
  const 仮 = fs.mkdtempSync(path.join(os.tmpdir(), 'kb-')); fs.writeFileSync(path.join(仮, 'package.json'), '{"type":"module"}'); for (const n of ['yado-kabu.js', 'yado-shirabe.js']) fs.copyFileSync(path.join(根, n), path.join(仮, n));
  const m = await import(pathToFileURL(path.join(仮, 'yado-kabu.js')));
  let db, 覚え, 書 = 0, 倉止 = false; const 新倉 = () => { db = new DatabaseSync(':memory:'); 覚え = {}; 書 = 0; }; 新倉();
  const sql = { exec(q, ...a) { const s = db.prepare(q); let 列 = []; if (/^\s*SELECT/i.test(q)) 列 = s.all(...a); else { if (倉止 && !/^CREATE/.test(q)) throw new Error('Exceeded allowed rows written'); 書 += Number(s.run(...a).changes); } return { toArray: () => 列 }; } };
  const 倉 = { kabu: async d => JSON.parse(JSON.stringify(m.株の帳(sql, JSON.parse(JSON.stringify(d)), 覚え))) };
  const J = s => Date.parse(s.replace(' ', 'T') + ':00+09:00'), 本 = Date.now; let 止 = J('2026-12-23 17:00'); Date.now = () => 止;
  let 呼 = [], 開示 = [], 開示だめ = false, 検 = null, 為だめ = false; const R = (o, s = 200) => new Response(JSON.stringify(o), { status: s });
  globalThis.fetch = async (u, o) => { u = String(u); 呼.push({ u, 体: o && o.body, 頭: o && o.headers });
    if (u.startsWith('https://webapi.yanoshin.jp/webapi/tdnet/list/')) { if (開示だめ) return R({}, 503); const 番 = /list\/([^.]+)\./.exec(u)[1].split('-'); return R({ total_count: 1, items: 開示.filter(x => 番.includes(x.company_code.slice(0, 4))).map(Tdnet => 呼.length % 2 ? Tdnet : { Tdnet }) }); }
    if (/api\.groq\.com/.test(u)) return 検(JSON.parse(o.body)); if (u === 'https://api.frankfurter.dev/v2/rate/usd/jpy') return 為だめ ? R({}, 500) : R({ date: '2026-12-22', base: 'USD', quote: 'JPY', rate: 155.25 }); throw new Error('知らない外: ' + u); };
  const 題 = (code, pubdate, title, pdf) => ({ id: '1', pubdate, company_code: code + '0', company_name: 'x', title, document_url: pdf ? 'https://webapi.yanoshin.jp/rd.php?https://www.release.tdnet.info/inbs/' + pdf + '.pdf' : '' });
  開示 = [題('1111', '2026-12-11 15:00:00', '2027年3月期 業績予想の下方修正に関するお知らせ', '140120261211500001'), 題('1111', '2026-12-10 14:59:00', '新製品の販売開始について', 'a1'), 題('1111', '2026-12-11 15:31:00', '自己株式の取得に係る事項の決定に関するお知らせ', 'a2'),
    題('1111', '2026-12-10 15:30:00', '譲渡制限付株式報酬としての自己株式の処分に関するお知らせ', 'a3'), 題('1111', '2026-11-13 15:00:00', '2027年3月期 第2四半期決算短信〔日本基準〕（連結）', 'a4'), 題('1111', '2026-08-01 15:00:00', '古すぎる知らせ', 'a5')];
  const env = { GROQ_KEY: 'q' }, 名 = { 1111: 'テスト材料', 2222: 'テスト建設', NI225: 'x' };
  const 見々 = [['2026-12-11', '2026-12-10', '1111', -4.2], ['2026-11-16', '2026-11-13', '1111', 3], ['2026-12-22', '2026-12-21', '2222', 5.5], ['2026-12-23', '2026-12-22', '2222', -2.4], ['2026-12-18', '2026-12-17', 'NI225', -2.1], ['2026-12-17', '2026-12-16', '2222', 1.1]];
  let r = await m.株の口({ 見る: 見々, 名 }, env, 倉);
  const a = r.答え['2026-12-11|1111'];
  見る('公式の知らせ: 前の日の15:00から その日の15:30まで', a && a.公.length === 1 && /下方修正/.test(a.公[0].題) && a.公[0].や === 'もうけなどの見込みを下げた' && /release\.tdnet\.info/.test(a.公[0].url), a);
  見る('1か月より古い知らせは題だけ（消えたリンクを付けない）', r.答え['2026-11-16|1111'].公.length === 1 && !r.答え['2026-11-16|1111'].公[0].url && /成績の発表/.test(r.答え['2026-11-16|1111'].公[0].や), r.答え['2026-11-16|1111']);
  見る('知らせが無い日も「見た」と分かる', r.答え['2026-12-22|2222'].公.length === 0 && r.答え['2026-12-22|2222'].公時 === 止, r.答え['2026-12-22|2222']);
  見る('探す列: 新しい日から・公式があった日と小さい動きは入れない・時刻つき', JSON.stringify(Object.keys(r.待ち)) === JSON.stringify(['2026-12-23|2222', '2026-12-22|2222', '2026-12-18|NI225']) && r.待ち['2026-12-23|2222'] === 止 + 300e3, r.待ち);
  見る('外へ送ったのは番号だけ（名乗りに名前や住所を書かない）', 呼.length === 1 && 呼[0].u === 'https://webapi.yanoshin.jp/webapi/tdnet/list/1111-2222.json2?limit=300' && !/@|kenji/i.test(JSON.stringify(呼[0])), 呼);
  呼 = []; const 書前 = 書; r = await m.株の口({ 見る: 見々, 名 }, env, 倉); 見る('すぐ開き直しても 取り直さず・1行も書かない', 呼.length === 0 && 書 === 書前, [呼, 書 - 書前]);
  // 取引の途中は90分おき。15:40 を過ぎて取ったら もう取らない
  見る('取り直す時', m.取り直すか(J('2026-12-23 09:30'), '2026-12-23', J('2026-12-23 10:30')) === false && m.取り直すか(J('2026-12-23 09:30'), '2026-12-23', J('2026-12-23 11:30')) === true && m.取り直すか(J('2026-12-23 15:45'), '2026-12-23', J('2026-12-25 11:30')) === false && m.取り直すか(0, '2026-12-23', 1) === true);
  // 25社 = 3組 → 1回に2組まで
  新倉(); 呼 = []; const 多 = Array.from({ length: 25 }, (_, i) => ['2026-12-22', '2026-12-21', String(3000 + i), 3]); const 多名 = Object.fromEntries(多.map(x => [x[2], '会社' + x[2]]));
  r = await m.株の口({ 見る: 多, 名: 多名 }, env, 倉); const 一 = [呼.length, r.続き, Object.keys(r.答え).length]; r = await m.株の口({ 見る: 多, 名: 多名 }, env, 倉);
  見る('25社は2回に分けて取る', JSON.stringify(一) === '[2,true,20]' && 呼.length === 3 && !r.続き && Object.keys(r.答え).length === 25 && Object.keys(r.待ち).length === m.探す上限, [一, 呼.length, r.続き, Object.keys(r.待ち).length]);
  { const 元 = 開示; 新倉(); 開示 = Array.from({ length: 300 }, (_, i) => 題('1111', '2026-12-' + String(12 + (i % 10)).padStart(2, '0') + ' 10:00:00', '月次売上高 ' + i)); r = await m.株の口({ 見る: 見々, 名 }, env, 倉); 見る('300件で切れた時: それより前の日は「無かった」と言わない', r.答え['2026-12-11|1111'].遠 && !r.答え['2026-12-11|1111'].公 && r.答え['2026-12-22|2222'].公.length === 0, r.答え); 開示 = 元; }
  新倉(); 開示だめ = true; r = await m.株の口({ 見る: 見々, 名 }, env, 倉); 見る('公式の所につながらない時: わけを返し、無かったことにしない', /503/.test(r.つながらない) && !r.答え['2026-12-22|2222'] && !r.続き, r); 開示だめ = false;
  新倉(); 倉止 = true; r = await m.株の口({ 見る: 見々, 名 }, env, 倉); 見る('倉に書けない日も 取れた分は返す', r.答え['2026-12-11|1111'].公.length === 1, r); 倉止 = false;
  // ---- ネットで探す
  const 記事 = { url: 'https://news.example.jp/a/1', title: 'テスト建設が急伸、大型の受注を発表', content: '2026年12月22日 テスト建設の株価が上がった。1200億円の受注。' };
  const 答 = 文 => () => R({ choices: [{ message: { content: 文, executed_tools: [{ type: 'browser_search', output: '', search_results: { results: [記事] } }] } }] });
  新倉(); await m.株の口({ 見る: 見々, 名 }, env, 倉); 呼 = [];
  検 = 答('テスト建設が急伸、大型の受注を発表｜2026-12-22｜大きな仕事を受けた｜https://news.example.jp/a/1\n作り話の記事だよこれは｜2026-12-22｜うそ｜https://news.example.jp/a/1\nテスト建設が急伸、大型の受注を発表｜2026-11-02｜日付が外｜https://news.example.jp/a/1\nテスト建設が急伸、大型の受注を発表｜2026-12-22｜9999億円の話｜https://evil.example/x');
  r = await m.株の口({ 探す: ['2026-12-22', '2026-12-21', '2222', 5.5], 名 }, env, 倉);
  見る('題・日付・住所が 道具の返した文に本当にあるものだけ残す', r.探した && r.探した.行.length === 1 && r.探した.行[0].url === 記事.url && r.探した.行[0].所 === 'news.example.jp' && r.探した.行[0].要 === '大きな仕事を受けた', r);
  見る('探す時に送るのは 会社の名・番号・日付・動きだけ', /テスト建設（証券コード 2222）の株価が 2026-12-22 に上がった（5\.5%）/.test(呼[0].体) && !/持ち|買った株|注文|円分/.test(JSON.parse(呼[0].体).messages[1].content), 呼[0].体);
  r = await m.株の口({ 見る: 見々, 名 }, env, 倉); 見る('探した答えは次から出て、列から外れる', r.答え['2026-12-22|2222'].探.行.length === 1 && !('2026-12-22|2222' in r.待ち), r.待ち);
  検 = 答('なし'); let t = await m.株の時計(env, 倉, 止 + 300e3); r = await m.株の口({ 見る: 見々, 名 }, env, 倉);
  見る('時計: 1回に1件・見つからない も答えとして残る', t === '1件' && r.答え['2026-12-23|2222'].探.行.length === 0 && Object.keys(r.待ち).length === 1, [t, r.待ち]);
  検 = () => R({}, 429); t = await m.株の時計(env, 倉, 止 + 600e3); 見る('検索の枠がいっぱいの時は 列を残して待つ', t === '混んでいる' && Object.keys((await m.株の口({ 見る: 見々, 名 }, env, 倉)).待ち).length === 1, t);
  呼 = []; t = await m.株の時計(env, 倉, J('2026-12-24 03:00')); 見る('夜中は休む', t === '休み' && !呼.length, t);
  見る('次の時: 今日の分が終わったら 明日の朝から', m.次の時(J('2026-12-23 17:00'), 0, m.探す上限) >= J('2026-12-24 06:00') && m.次の時(J('2026-12-23 17:00'), 0, m.探す上限) <= J('2026-12-24 06:10') && m.次の時(J('2026-12-23 22:58'), 0, 0) >= J('2026-12-24 06:00'), new Date(m.次の時(J('2026-12-23 17:00'), 0, m.探す上限)).toISOString());
  見る('いつもの知らせは出さない', ['自己株式の取得状況に関するお知らせ', 'Notice of X', '独立役員届出書', '定款の一部変更'].every(x => !m.出す知らせか(x)) && ['自己株式の取得に係る事項の決定', '月次売上高のお知らせ', '業績予想の修正'].every(m.出す知らせか));
  呼 = []; r = [await m.株の口({ 為替: true }, env, 倉), await m.株の口({ 為替: true }, env, 倉)]; 見る('為替: 1回だけ取って、あとは倉から', r[0].率 === 155.25 && r[1].日 === '2026-12-22' && 呼.length === 1, [r, 呼.length]);
  止 += 7 * 3600e3; 為だめ = true; r = await m.株の口({ 為替: true }, env, 倉); 見る('為替につながらない時は 前の日付つきの物', r.率 === 155.25 && r.日 === '2026-12-22', r); 止 -= 7 * 3600e3;
  r = await m.株の口({ 見る: [['x', '', '1111', 1], ['2026-12-22', '', '../etc', 1]], 名 }, env, 倉); 見る('変な形は受けない', !Object.keys(r.答え).length, r);
  { // 門ごと: /_kabu が 倉（株の倉の kabu）まで通る・合鍵と GET は入れない・時計の2つ目の回で動く
    const 仮2 = fs.mkdtempSync(path.join(os.tmpdir(), 'kg-')); fs.writeFileSync(path.join(仮2, 'package.json'), '{"type":"module"}'); let だれ = '人'; globalThis.だれか = () => だれ;
    fs.readdirSync(根).filter(f => /^yado-.*\.js$/.test(f)).forEach(f => { let t = fs.readFileSync(path.join(根, f), 'utf8').replace(/import \{ DurableObject \} from 'cloudflare:workers';/, 'class DurableObject { constructor(c, e) { this.ctx = c; this.env = e; } }'); if (f === 'yado-gate.js') t = t.replace('async function 通った人か(req) {', 'async function 通った人か(req) { return globalThis.だれか();'); fs.writeFileSync(path.join(仮2, f), t); });
    const 門 = await import(pathToFileURL(path.join(仮2, 'yado-gate.js'))), 倉々 = {}, env2 = { GROQ_KEY: 'q', YADO_KEY: 'x' };
    env2.KURA = { idFromName: n => ({ n, equals: o => o && o.n === n }), get: id => { if (!倉々[id.n]) { const d = new DatabaseSync(':memory:'); 倉々[id.n] = new 門.YadoKura({ id, storage: { sql: { exec(q, ...a) { const st = d.prepare(q); let 列 = [], w = 0; if (/^\s*SELECT/i.test(q)) 列 = st.all(...a); else w = Number(st.run(...a).changes); return { toArray: () => 列, one: () => 列[0], rowsWritten: w, rowsRead: 0 }; } } }, waitUntil() { }, blockConcurrencyWhile: f => f() }, env2); } return 倉々[id.n]; } };
    const 待 = [], ctx = { waitUntil: p => 待.push(p) }, 聞 = async (体, o) => { const q = await 門.default.fetch(new Request('https://yado.test/_kabu', Object.assign({ method: 'POST', body: JSON.stringify(体) }, o)), env2, ctx); return { s: q.status, j: await q.json().catch(() => null) }; };
    r = await 聞({ 見る: 見々, 名 }); 見る('門: /_kabu が答える', r.s === 200 && r.j.答え['2026-12-11|1111'].公.length === 1, r);
    見る('門: 株の倉だけに書く', !!倉々['株の倉'] && 倉々['株の倉'].sql.exec("SELECT COUNT(*) AS n FROM kabu WHERE k LIKE 'k:%'").one().n >= 2 && Object.keys(倉々).filter(n => n !== '株の倉').every(n => !倉々[n].株の覚え), Object.keys(倉々));
    検 = 答('なし'); await 門.default.scheduled({ cron: '2-57/5 * * * *' }, env2, ctx); await Promise.allSettled(待); r = await 聞({ 見る: 見々, 名 }); 見る('門: 時計の2つ目の回で 1件探す', r.j.答え['2026-12-23|2222'].探 && Object.keys(r.j.待ち).length === 2, r.j);
    r = await 聞({ 外の値: true }); 見る('門: 外の値は、口の住所が無い・まだ古い間は 道がない（前の宿は呼ばない）', r.s === 200 && r.j.道がない === true, r);
    { const http = require('http'); let 来 = null; const s = await new Promise(ok => { const x = http.createServer((q, a) => { let 文 = ''; q.on('data', c => 文 += c).on('end', () => { 来 = JSON.parse(文); a.end(JSON.stringify({ 日々: { '2026-12-22': { ANT: { 値: 137.85, 率: -7.17 } } } })); }); }).listen(0, () => ok(x)); }), 元 = globalThis.fetch; globalThis.fetch = 本物の口; env2.HIBI_URL = 'http://localhost:' + s.address().port + '/'; env2.HIBI_試し = 1;
      r = await 聞({ 外の値: true }); 見る('門: 外の値が 日々の口から届く・持ち株は何も送らない', r.j.日々['2026-12-22'].ANT.値 === 137.85 && 来.塊 === '外の株' && 来.すること === '値' && 来.鍵 === 'x' && JSON.stringify(来.データ) === '{}', [r, 来]); r = await 聞({ 米: '様子' }); 見る('門: アメリカの練習の帳が 株の倉で動く', r.s === 200 && r.j.帳.手元 === 200000 && r.j.日々['2026-12-22'].ANT.値 === 137.85, r); r = await 聞({ 米: 'はじめから', 元手: 300000 }); r = await 聞({ 米: '様子', 軽く: true }); 見る('門: 帳が倉に残る', r.j.帳.手元 === 300000 && r.j.帳.版 === 1, r); globalThis.fetch = 元; delete env2.HIBI_URL; s.close(); }
    だれ = '合鍵'; r = await 聞({ 見る: 見々 }); 見る('門: 合鍵は入れない', r.s === 403, r); だれ = '人'; r = await 聞(null, { method: 'GET', body: undefined }); 見る('門: GET は断る', r.s === 405, r);
  }
  Date.now = 本; console.log(落ち ? '❌ 落ちた ' + 落ち : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})();
