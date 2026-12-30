// 毎朝の見まわりの試し（12-24）。node chat-koe/試し/見まわりの試し.js
// ・1日1回だけ見る ・元気な日／枠が多い日／控えが残らない日／口が止まった日／鍵が切れた日／端末のつまずき を見分ける ・倉が答えない朝も紙が出る ・紙に話の中身や鍵が入らない ・置けなければ4回まで
// にせの倉（手元の SQLite）・にせの宿の口・にせの時計だけ。本物には触らない
const fs = require('fs'), os = require('os'), path = require('path'), { pathToFileURL } = require('url');
let 落ち = 0; const 見る = (n, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + n + (ok ? '' : ' ← ' + JSON.stringify(補 === undefined ? '' : 補).slice(0, 900))); };
(async () => {
  let DB; try { DB = require('node:sqlite').DatabaseSync; } catch (e) { console.log('（この node には SQLite がないので飛ばした）'); return; }
  const 根 = path.resolve(__dirname, '..', '..'), 仮 = fs.mkdtempSync(path.join(os.tmpdir(), 'mimawari-')); fs.writeFileSync(path.join(仮, 'package.json'), '{"type":"module"}');
  fs.writeFileSync(path.join(仮, 'cf.js'), 'export class DurableObject { constructor(c, e) { this.ctx = c; this.env = e; } }');
  for (const f of fs.readdirSync(根).filter(f => /^yado-.*\.js$/.test(f))) { let t = fs.readFileSync(path.join(根, f), 'utf8').replace(/'cloudflare:workers'/g, "'./cf.js'"); if (f === 'yado-gate.js') t = t.replace('async function 通った人か(req) {', "async function 通った人か(req) { return '人';"); fs.writeFileSync(path.join(仮, f), t); }
  const 門 = await import(pathToFileURL(path.join(仮, 'yado-gate.js')).href), m = await import(pathToFileURL(path.join(仮, 'yado-mimawari.js')).href);
  // にせの時計
  const 本 = Date; let 刻 = 0; class にせ extends 本 { constructor(...a) { if (a.length) super(...a); else super(刻); } static now() { return 刻; } } const 時計を = s => { 刻 = 本.parse(s + '+09:00'); }; globalThis.Date = にせ;
  const 頁 = v => "var 印の表 = {\"配線.js\":\"abc\"};\n var この版 = '" + v + "';"; let 世 = null;
  function 新しい世() {
    世 = { 棚: {}, 倉々: {}, 満: false, 置: [], 断: [], 呼: [], 口: 'ok', 日々: 'ok', 鍵: 200, 型: ['claude-haiku-5-5', 'claude-sonnet-5-6'], 版: '1225-0100', 頁版: '1225-0100', 日曜: null, 置けない: false, 文: [] };
    世.env = { YADO_KEY: 'kagi-himitsu-9999', ANTHROPIC_KEY: 'ank', HIBI_URL: 'https://script.google.com/macros/s/hibi/exec', HONKAN_URL: 'https://script.google.com/macros/s/x/exec', MIMAWARI_待つ: 1,
      ASSETS: { fetch: async r => { const 道 = decodeURIComponent(new URL(r.url).pathname); return 道 === '/chat-koe/版.json' ? new Response(JSON.stringify({ 版: 世.版 })) : 道 === '/chat-koe/' ? new Response(頁(世.頁版)) : 道 === '/chat-koe/見まわり/決め.json' ? new Response(JSON.stringify(世.決め || { 日: new Date().toISOString().slice(0, 10), 忘れ: [] })) : 道 === '/chat-koe/見まわり/日曜.json' && 世.日曜 ? new Response(JSON.stringify(世.日曜)) : new Response('', { status: 404 }); } },
      KURA: { idFromName: n => ({ n, equals: o => o && o.n === n }), get: id => 世.倉々[id.n] || (世.倉々[id.n] = 起こす(世, id.n)) } };
  }
  function 起こす(w, n) { const d = w.棚[n] || (w.棚[n] = new DB(':memory:')); return new 門.YadoKura({ id: { n }, getWebSockets: () => [], abort: () => { }, storage: { sql: { databaseSize: 5e6, exec: (q, ...a) => { if (w.満) throw new Error('Exceeded allowed rows written in Durable Objects free tier.'); w.文.push(q); a = a.map(v => v instanceof ArrayBuffer ? new Uint8Array(v) : v === undefined ? null : v); const st = d.prepare(q); let 行 = [], 書 = 0; if (/^\s*SELECT/i.test(q)) 行 = st.all(...a); else 書 = Number(st.run(...a).changes) || 0; return { toArray: () => 行, one: () => 行[0], rowsWritten: /^\s*CREATE/i.test(q) ? 0 : 書, rowsRead: 行.length }; } } } }, w.env); }
  globalThis.fetch = async (u, o) => {
    u = String(u && u.url || u); if (/raw\.githubusercontent/.test(u)) return 世.置き場 ? new Response(JSON.stringify({ 版: 世.置き場 })) : new Response('404', { status: 404 }); if (/api\.anthropic/.test(u)) return 世.鍵 === 200 ? new Response(JSON.stringify({ data: 世.型.map(id => ({ id })) })) : new Response('{}', { status: 世.鍵 });
    const b = o && o.body ? JSON.parse(String(o.body)) : {}, 何 = b.塊 + '/' + b.すること; 世.呼.push(何);
    if (何 === '根幹/荷の上げ口') { if (世.置けない) { 世.断.push(b.データ.上げid); return new Response('{"まちがい":"置けない"}'); } 世.置.push([b.データ.上げid, JSON.parse(Buffer.from(b.データ.b64, 'base64').toString())]); return new Response('{"受けた":[0]}'); }
    if (何 === '占い/帳を読む') return 世.日々 === 'ok' ? new Response('{"帳":[]}') : new Response('だめ', { status: 500 });
    if (何 === '根幹/引き出しを見る') return 世.口 === 'ok' ? new Response('{"返事":{}}') : new Response('<html>', { status: 世.口 });
    return new Response('{"中":[],"本":[]}');
  };
  const 主 = () => 世.env.KURA.get({ n: '宿の倉' }), 眠る = () => { 世.倉々 = {}; };
  const 回す = async () => { const 待 = []; await 門.default.scheduled({ cron: '*/5 * * * *', scheduledTime: 刻 }, 世.env, { waitUntil: p => 待.push(p) }); for (let i = 0; i < 4; i++) await Promise.all(待.splice(0)); };
  const 昨夜 = o => { const k = 主(), x = k.今日を読む(); Object.assign(x, { 片: 1, 控済: 1, 控枚: 1, 控報: 1, 報3: 1 }, o || {}); k.今日をしまう(); 眠る(); };
  const 紙 = () => 世.置.filter(x => /^mimawari/.test(x[0])), 札 = async () => { const o = await 主().tomo_yomu(['見まわり']); return o['見まわり'] ? JSON.parse(o['見まわり'].値) : null; };

  // 1) 元気な朝・1日1回
  新しい世(); 時計を('2026-12-25T05:45:00'); 昨夜(); await 回す(); 見る('5:50 より前は見ない', 紙().length === 0, 紙());
  時計を('2026-12-25T05:50:10'); await 回す(); let p = 紙()[0]; 見る('5:50 に紙が1枚。元気', p && p[0] === 'mimawari20261225' && p[1].様子 === '元気' && p[1].件.length === 0 && p[1].日 === '2026-12-25', p);
  let f = await 札(); 見る('倉に 朝の一枚のための札', f && f.日 === '2026-12-25' && f.様子 === '元気' && Object.keys(f).join() === '日,時,様子,手', f);
  見る('見まわりの回は 温めと索引を休む（外を呼ぶのは少しだけ）', 世.呼.filter(x => x !== '根幹/荷の上げ口').length <= 3, 世.呼);
  眠る(); 世.文.length = 0; for (const t of ['05:55', '06:30', '08:55']) { 時計を('2026-12-25T' + t + ':10'); await 回す(); 眠る(); } 見る('同じ朝に2枚目は出ない', 紙().length === 1, 紙().map(x => x[0]));
  時計を('2026-12-25T09:12:10'); await 回す(); 眠る(); 時計を('2026-12-25T15:00:10'); await 回す(); 見る('9時に枠が変わっても、昼にもう1回は見ない', 紙().length === 1, 紙().map(x => x[0]));
  昨夜(); 時計を('2026-12-26T05:50:10'); await 回す(); 見る('次の朝は また見る', 紙().length === 2 && 紙()[1][0] === 'mimawari20261226', 紙().map(x => x[0]));

  // 2) 気になる所
  let 何日 = 0; const 朝 = async (o, 昨) => { const 日 = '2027-01-' + String(++何日).padStart(2, '0'); 新しい世(); 時計を(日 + 'T05:40:00'); 昨夜(昨); Object.assign(世, o || {}); 時計を(日 + 'T05:50:10'); /* 鍵の様子は10分覚えるので 日を分ける */ await 回す(); const q = 紙()[0]; return q ? q[1] : null; }, 番々 = q => q && q.件.map(x => x.番 + x.重).join();
  let q = await 朝({}, { 書: { 宿の倉: 76000 }, 種書: { 話: 60000, 写し: 16000 } }); 見る('枠を 7割5分 使った日: 直す。何が多いかも書く', 番々(q) === '枠直す' && /書きこみ/.test(q.件[0].文) && /話 60000/.test(q.件[0].文) && q.様子 === '見ている', q);
  q = await 朝({}, { 読: { 宿の倉: 2700000 } }); 見る('5割なら 番が見ておくだけ。朝の一枚は元気', 番々(q) === '枠控' && q.様子 === '元気', q);
  q = await 朝({}, { 控済: 0, 控枚: 0, 控回: 8, 控わけ: '書けない: 棚が見つからない' }); 見る('チャットの控えが残せていない', 番々(q) === '控直す' && /棚が見つからない/.test(q.件[0].文), q);
  q = await 朝({}, { 片: 0, 控済: 0, 控枚: 0 }); 見る('1日1回の片づけが動いていない', 番々(q) === '片直す', q);
  q = await 朝({ 口: 500 }); 見る('宿の口が止まっている', 番々(q) === '口直す' && /500/.test(q.件[0].文), q);
  q = await 朝({ 日々: 'だめ' }); 見る('日々の口が止まっている', 番々(q) === '日直す', q);
  q = await 朝({ 鍵: 401 }); 見る('AIの鍵が断られた: けんじの手がいる', 番々(q) === '鍵手' && q.様子 === '手がいる' && (await 札()).手[0] === 'Anthropic の鍵', [q, await 札()]);
  q = await 朝({ 鍵: 529 }); 見る('AIの側の混雑は 番が見ておくだけ', 番々(q) === '鍵控' && q.様子 === '元気', q);
  q = await 朝({ 型: ['claude-sonnet-5-6'] }); 見る('AIの型の名が消えていたら 直す', 番々(q) === '型直す', q);
  q = await 朝({ 頁版: '1225-0050' }); 見る('版.json と頁がずれている', 番々(q) === '版直す', q);

  q = await 朝({ 置き場: '1225-0300' }); 見る('置き場の新しい版が 出ていない（組み立てが落ちた）', 番々(q) === '版直す' && /1225-0300/.test(q.件[0].文), q); q = await 朝({ 置き場: '1225-0100' }); 見る('　そろっていれば元気。読めない時（非公開）も 元気のまま「見られない」と書く', q.様子 === '元気' && (await 朝({})).置き場の版 === '見られない', q);

  // 3) 端末のつまずき
  新しい世(); 時計を('2026-12-25T05:30:00'); 昨夜(); const 送る = async d => { const r = await 門.default.fetch(new Request('https://yado.test/_kotae', { method: 'POST', body: JSON.stringify({ つまずき: d }) }), 世.env, { waitUntil: () => { } }); return [r.status, await r.text()]; };
  let r = await 送る({ 版: '1225-0100', 列: [{ どこ: '押す', わけ: "Cannot read properties of null (reading 'x') https://a.example/p?token=abcd taro@example.com 090123456789", 塊: '絵日記' }] }); await 送る({ 版: '1225-0100', 列: [{ どこ: '押す', わけ: "Cannot read properties of null (reading 'x') https://a.example/p?token=zzzz taro@example.com 090123456789", 塊: '絵日記' }] }); await 送る({ 版: '1224-0000', 列: [{ どこ: '前の版', わけ: '古い', 塊: '' }] });
  眠る(); 時計を('2026-12-25T05:50:10'); await 回す(); q = 紙()[0][1]; 見る('端末のつまずき: 同じ物は1つに・今の版だけ・住所の後ろとメールと番号は落とす', r[0] === 200 && 番々(q) === '端直す' && /絵日記/.test(q.件[0].文) && /×2/.test(q.件[0].文) && !/abcd|taro|0901|古い/.test(q.件[0].文), q.件);
  見る('紙に鍵が入らない', !/kagi-himitsu|"ank"/.test(JSON.stringify(世.置)));
  let 多 = []; for (let i = 0; i < 40; i++) 多 = m.つまずきを足す(多, { 版: 'v', 列: [{ どこ: 'a' + i, わけ: 'x'.repeat(900), 塊: '' }] }); 見る('つまずきは 1日12種まで・字は短く', 多.length === 12 && 多.every(x => x.わけ.length <= 160), 多.length); 見る('形のちがう物でも止まらない', m.つまずきを足す(null, null).length === 0 && m.つまずきを足す([], { 列: [null, 3, { わけ: null }] }).length === 0);

  // 3の2) きのうのお土産: 数とわけだけ・続けて届かない時だけ件に出す
  const 土産の朝 = async 日々 => { 新しい世(); 時計を('2026-12-28T05:30:00'); 昨夜(); if (日々) 主().tomo_oku('お土産', JSON.stringify({ 日々, 使った: ['https://himitsu.example/a'] }), 刻); 眠る(); 時計を('2026-12-28T05:50:10'); 世.文.length = 0; await 回す(); return 紙()[0][1]; }, 品 = { 回: 1, 時: 1, 品: { 種: 'ニュース', 題: 'ひみつの題', 言: [], 元: { 名: 'himitsu.example', 先: 'https://himitsu.example/a' } } }, 無 = { 回: 3, 時: 1, わけ: 'b.hatena.ne.jp 503' };
  q = await 土産の朝(null); 見る('お土産がまだ無い宿でも 紙は出る', q.お土産 === null && q.様子 === '元気', q); const 書きの数 = 世.文.filter(x => /^\s*(INSERT|UPDATE|DELETE)(?! INTO kyou)/i.test(x)).length;
  q = await 土産の朝({ '2026-12-26': { 愛莉: 無 }, '2026-12-27': { 愛莉: 品, ヒナタ: 無, 奈央: { 回: 1, 時: 1 } } }); 見る('きのうのお土産は 予定・届いた・わけ だけ。題も先も入らない', q.お土産 && q.お土産.日 === '2026-12-27' && q.お土産.予定 === 3 && q.お土産.届いた === 1 && q.お土産.わけ.join() === 'b.hatena.ne.jp 503,途中で止まった' && q.件.length === 0 && !/ひみつ|himitsu\.example/.test(JSON.stringify(q)), q);
  見る('　倉への書きこみは ふえない（kyou は くじ引きの数の記しなので 数えない）', 世.文.filter(x => /^\s*(INSERT|UPDATE|DELETE)(?! INTO kyou)/i.test(x)).length === 書きの数, [書きの数, 世.文]);
  q = await 土産の朝({ '2026-12-26': { 愛莉: 品 }, '2026-12-27': { 愛莉: 無 } }); 見る('　1日だけ届かない時は 件に出さない', q.お土産.届いた === 0 && q.件.length === 0, q); q = await 土産の朝({ '2026-12-26': { 愛莉: 無 } }); 見る('　宿を開かなかった日は 数えない', q.お土産.予定 === 0 && q.件.length === 0, q);
  q = await 土産の朝({ '2026-12-26': { 愛莉: 無 }, '2026-12-27': { ミスト: 無 } }); 見る('　2日続けて1つも届かない時だけ 直す', 番々(q) === '土直す' && /503/.test(q.件[0].文), q);

  // 4) 倉が答えない朝 → 戻ってからもう1度
  新しい世(); 時計を('2026-12-24T09:30:00'); 昨夜(); 主().見まわった({ 日: '2026-12-24', 時: 刻, 様子: '元気', 手: [] }); 眠る(); 世.満 = true; for (const t of ['05:50', '05:55', '06:00', '07:00']) { 時計を('2026-12-25T' + t + ':10'); await 回す(); 眠る(); }
  見る('倉が使い切っている朝: 門だけで紙を1枚', 紙().length === 1 && 紙()[0][1].回 === '門だけ' && 番々(紙()[0][1]) === '倉直す', 紙());
  世.満 = false; 時計を('2026-12-25T09:30:10'); await 回す(); 見る('枠が戻ったら もう1度見て b を置く', 紙().length === 2 && 紙()[1][0] === 'mimawari20261225b' && /遅直す/.test(番々(紙()[1][1])), 紙()[1]); 眠る(); 時計を('2026-12-25T09:35:10'); await 回す(); 見る('　それも1回だけ', 紙().length === 2);

  // 5) 置けない時
  新しい世(); 時計を('2026-12-25T05:40:00'); 昨夜(); 世.置けない = true; for (let i = 0; i < 9; i++) { 時計を('2026-12-25T06:' + String(i * 5).padStart(2, '0') + ':10'); await 回す(); 眠る(); } 見る('ドライブに置けない時は 4回でやめる（元気の札も出さない）', 世.断.filter(x => /^mimawari/.test(x)).length === 4 && !(await 札()), [世.断, await 札()]);

  // 6) 日曜
  新しい世(); 時計を('2026-12-27T05:40:00'); 昨夜(); 世.日曜 = { 形: '日曜の試し', 日: '2026-12-27', 通った: 80, 落ち: [] }; for (const t of ['08:15', '08:20', '08:25']) { 時計を('2026-12-27T' + t + ':05'); await 回す(); } let 曜 = 世.置.filter(x => /^nichiyou/.test(x[0])); 見る('日曜 8:20 に 全部の試しの結果を1回だけ置く', 曜.length === 1 && 曜[0][0] === 'nichiyou20261227' && 曜[0][1].通った === 80, 曜);
  世.置.length = 0; 世.日曜.日 = '2026-12-20'; 時計を('2026-12-27T08:20:05'); await 回す(); 曜 = 世.置.filter(x => /^nichiyou/.test(x[0])); 見る('　今日の分が無い時は 何も置かない（時刻で流すのは やめた）', 曜.length === 0, 曜); 世.置.length = 0; 時計を('2026-12-28T08:20:05'); await 回す(); 見る('　月曜は置かない', !世.置.some(x => /^nichiyou/.test(x[0])));
  { const 判 = m.日曜を判じる, 元気 = { 形: '日曜の試し', 日: 'x', 外から見た門: '閉まっている', 落ち: [{ 名: 'い', だめ: ['❌ a'], 前から: true }], たまに落ちる: [{ 名: 'ろ' }], 見ていない: [], 重さKB: 2700, 前の重さKB: 2638, 使っていない部品: ['x.js'], 遅くなった: ['a 5→11秒'] };
    見る('日曜の見分け（AIなし）: 前からの落ち・たまに落ちる・使っていない部品だけなら 知らせない', !判(元気).length, 判(元気));
    const 悪 = 判(Object.assign({}, 元気, { 外から見た門: '開いている', 落ち: [...元気.落ち, { 名: 'は', だめ: ['❌ 線が出ない'], 前から: false }], 重さKB: 3000, 遅くなった: ['a', 'b', 'c'], 見ていない: ['に'] })); 見る('　新しい落ち・囲い・重さ・遅さ・見ていない は出す', 悪.length === 6 && /いちばん急ぐ/.test(悪[0]) && /落ちた は: ❌ 線が出ない/.test(悪[1]) && /前から落ちている 1/.test(悪[5]), 悪);
    見る('　届いていない時も出す・紙の頭に入る', 判({ 届いていない: true }).length === 1 && Object.keys(曜[0] ? 曜[0][1] : { 形: 1, 日: 1, 知らせ: 1 }).slice(0, 3).join() === '形,日,知らせ', 曜); }
  globalThis.Date = 本; fs.rmSync(仮, { recursive: true, force: true }); console.log(落ち ? '❌ 落ちた ' + 落ち + ' 件' : '✅ ぜんぶ通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.log('❌ 途中で止まった ' + (e && e.stack || e)); process.exit(1); });
