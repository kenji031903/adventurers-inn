// 書いた物が消えないかの試し（12-24 話の控え・01-01 漫画と動画の下書き）。node chat-koe/試し/話の控えの試し.js
// ・門の古い話は、ドライブに残して 読み直して 同じと分かった分だけ消える ・残せない間は 60日たっても 3000行をこえても 消えない ・紙が二重にならない ・仕組みの知らせは写さない
// にせの倉（手元の SQLite）と にせの宿の口だけ。話は作りもの
const fs = require('fs'), os = require('os'), path = require('path'), { pathToFileURL } = require('url');
let 落ち = 0; const 見る = (n, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + n + (ok ? '' : ' ← ' + JSON.stringify(補 === undefined ? '' : 補).slice(0, 500))); };
(async () => {
  let DB; try { DB = require('node:sqlite').DatabaseSync; } catch (e) { console.log('（この node には SQLite がないので飛ばした）'); return; }
  const 根 = path.resolve(__dirname, '..', '..'), 仮 = fs.mkdtempSync(path.join(os.tmpdir(), 'hikae-')); fs.writeFileSync(path.join(仮, 'package.json'), '{"type":"module"}');
  fs.writeFileSync(path.join(仮, 'cf.js'), 'export class DurableObject { constructor(c, e) { this.ctx = c; this.env = e; } }');
  for (const f of fs.readdirSync(根).filter(f => /^yado-.*\.js$/.test(f))) fs.writeFileSync(path.join(仮, f), fs.readFileSync(path.join(根, f), 'utf8').replace(/'cloudflare:workers'/g, "'./cf.js'"));
  const m = await import(pathToFileURL(path.join(仮, 'yado-hikae.js')).href), 門 = await import(pathToFileURL(path.join(仮, 'yado-gate.js')).href);
  const J = s => Date.parse(s + '+09:00'), 日 = 864e5, 文字列 = s => 'もじ'.repeat(s);
  const 作る = () => { const db = new DB(':memory:'); db.exec('CREATE TABLE hanashi (id TEXT PRIMARY KEY, kou INTEGER, body TEXT, t INTEGER)');
    const sql = { exec: (q, ...a) => { const st = db.prepare(q); let 行 = []; if (/^\s*SELECT/i.test(q)) 行 = st.all(...a); else st.run(...a); return { toArray: () => 行, one: () => 行[0] }; } };
    const 足す = (id, 時, 文, 足) => { const x = Object.assign({ id, だれ: 'けんじ', 文, 時 }, 足 || {}); sql.exec('INSERT OR REPLACE INTO hanashi VALUES (?, ?, ?, ?)', id, 時, JSON.stringify(x), 時); };
    const 紙々 = {}, 呼 = []; let だめ = ''; const 帳 = { 今: 0, hikae_kaita: async (n, 所) => m.控えを書いた(sql, n, 所), hikae_sunda: async n => m.控えた(sql, n, 帳.今) };
    const 口で = async (塊, する, d) => { 呼.push(する); if (だめ === する) return { まちがい: 'にせの止まり' }; if (だめ === '無言' + する) return null;
      if (する === '作る') { const 名 = d.題 + (紙々[d.題 + '.md'] ? '（2）' : '') + '.md'; 紙々[名] = d.文; return { 根: d.根, 段: d.段, 名, 版: '1:1' }; }
      let 文 = 紙々[d.道[d.道.length - 1]]; if (文 == null) return { 無: true, わけ: '無い' }; if (だめ === '欠け') 文 = 文.slice(0, -30); return { 文: 文.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '（メールアドレス）'), 版: '1:1' }; };
    const 残す = async 今 => { 帳.今 = 今; const p = m.控えを選ぶ(sql, 今); if (!p) return null; try { return await m.控えを残す(p, 口で, 帳); } catch (e) { return 'だめ: ' + e.message; } };
    return { sql, 足す, 紙々, 呼, 残す, 数: t => sql.exec('SELECT COUNT(*) AS n FROM ' + (t || 'hanashi')).one().n, 止める: x => { だめ = x; } }; };
  // 1) ふつうの月
  let k = 作る(); for (let i = 0; i < 230; i++) k.足す('hanashi-' + String(i).padStart(4, '0'), J('2026-10-03T10:00') + i * 3600e3, 'あいさつ ' + i + (i === 5 ? ' mail: a.b@example.com' : ''), i % 2 ? { だれ: '愛莉', 部屋: '開発' } : { 宛先: ['愛莉'], 荷: i === 4 ? [{ 名: '地図.png', 絵: 'data:xx' }] : undefined });
  k.足す('ura-00001', J('2026-10-03T12:00'), '<task-notification> 仕組みの知らせ', { 道: '写し' }); k.足す('kara-0001', J('2026-10-03T13:00'), '');
  const 今 = J('2026-11-10T09:10'); let r = await k.残す(今); const 名 = Object.keys(k.紙々), 紙 = k.紙々[名[0]] || '';
  見る('1か月分が1枚の紙になり、読み直してから印が付く', r === 230 && 名.length === 1 && 名[0] === 'チャットの控え 2026-10 その1.md' && k.呼.join() === '作る,木を読む', [r, 名, k.呼]);
  見る('日ごとの見出し・だれ・時・部屋・宛先・付けた物の名が読める', /## 10月3日（土）/.test(紙) && /\*\*けんじ\*\* 10:00 → 愛莉\n\nあいさつ 0\n/.test(紙) && /\*\*愛莉\*\* 11:00（開発）/.test(紙) && /📎 地図\.png/.test(紙) && !/data:xx/.test(紙), 紙.slice(0, 400));
  見る('仕組みの知らせ・空の行は 写さない', !/task-notification/.test(紙)); 見る('もう残す物はない', await k.残す(今) === null);
  見る('残しても 60日たつまでは消えない', (m.古い話を消す(k.sql, 今), k.数()) === 232, k.数());
  const 後 = J('2026-12-20T09:10'); const 前の紙 = JSON.stringify(k.紙々); m.古い話を消す(k.sql, 後); 見る('60日をすぎたら 残した分は消え、紙はそのまま', k.数() === 0 && JSON.stringify(k.紙々) === 前の紙, k.数());
  // 2) 残せない間は消えない
  for (const [わけ, 止, 回] of [['書けない', '作る', 1], ['返事が来ない', '無言作る', 1], ['読み返せない', '木を読む', 1], ['読み返したら欠けている', '欠け', 1]]) {
    k = 作る(); for (let i = 0; i < 210; i++) k.足す('hanashi-' + String(i).padStart(4, '0'), J('2026-10-03T10:00') + i * 60e3, 'x' + i); k.止める(止); r = await k.残す(今); m.古い話を消す(k.sql, 今 + 90 * 日);
    見る(わけ + ': 90日たっても 1行も消えない', /^だめ/.test(r) && k.数() === 210 && k.数('hikae') === 0, [r, k.数()]);
    k.止める(''); for (let i = 0; i < 5; i++) k.足す('atode-' + i + '000', J('2026-10-20T10:00') + i, 'あとから ' + i); r = await k.残す(今 + 日); 見る('　なおったら続きから。紙は1枚のまま', r === 210 && Object.keys(k.紙々).length === 1, [r, Object.keys(k.紙々)]); r = await k.残す(今 + 日); 見る('　あとから来た分は 次の紙に', r === 5 && !!k.紙々['チャットの控え 2026-10 その2.md'], [r, Object.keys(k.紙々)]);
  }
  // 3) 残したあとで中身が変わった行
  k.足す('hanashi-0003', J('2026-10-03T10:03'), '直した言葉'); let 消 = m.古い話を消す(k.sql, 今 + 90 * 日); 見る('残したあとで変わった行は 消さずに', k.数() === 1 && 消.残した === 1, [k.数(), 消]); await k.残す(今 + 90 * 日); 見る('　残し直してから消す', /直した言葉/.test(Object.values(k.紙々).pop()) && (m.古い話を消す(k.sql, 今 + 91 * 日), k.数()) === 0, k.数());
  // 4) 長い話・多い日・今月
  k = 作る(); for (let i = 0; i < 40; i++) k.足す('nagai-' + String(i).padStart(4, '0'), J('2026-10-03T10:00') + i * 60e3, 文字列(2500)); let 枚 = 0; while (await k.残す(今) !== null && 枚 < 20) 枚++; 見る('1枚は 6万字まで。多ければ その2・その3', 枚 === 4 && Object.values(k.紙々).every(t => t.length < 62000) && k.数('hikae') === 40, [枚, Object.values(k.紙々).map(t => t.length)]);
  k = 作る(); for (let i = 0; i < 50; i++) k.足す('kon-' + String(i).padStart(5, '0'), J('2026-11-03T10:00') + i * 60e3, 'y' + i); 見る('今月の話が少ない間は 待つ', await k.残す(今) === null && await k.残す(J('2026-12-02T09:10')) === null); 見る('　月が終わって3日たったら残す', await k.残す(J('2026-12-04T09:10')) === 50);
  k = 作る(); for (let i = 0; i < 3300; i++) k.足す('ooi-' + String(i).padStart(5, '0'), 今 - 2 * 日 + i, 'z' + i); 消 = m.古い話を消す(k.sql, 今); 見る('3000行をこえても、残していない行は消えない', k.数() === 3300, 消); r = await k.残す(今); m.古い話を消す(k.sql, 今); 見る('　多い時は早めに残し、こえた分だけ古い方から消す', r === 500 && k.数() === 3000 && !k.sql.exec("SELECT id FROM hanashi WHERE id = 'ooi-00299'").toArray().length && k.sql.exec("SELECT id FROM hanashi WHERE id = 'ooi-00300'").toArray().length === 1, [r, k.数()]);
  // 5) 門の時計から
  const db = new DB(':memory:'), 送 = [], 紙箱 = {}; let 断る = false; const env = { YADO_KEY: 'kagi-tameshi', HIBI_URL: 'https://script.google.com/macros/s/hibi/exec', HONKAN_URL: 'https://script.google.com/macros/s/x/exec', KURA: { idFromName: n => ({ n, equals: o => o && o.n === n }), get: id => 倉々[id.n] || (倉々[id.n] = 起(id.n)) } }, 倉々 = {};
  function 起(n) { const d = n === '宿の倉' ? db : new DB(':memory:'); return new 門.YadoKura({ id: { n }, getWebSockets: () => [], storage: { sql: { exec: (q, ...a) => { a = a.map(v => v instanceof ArrayBuffer ? new Uint8Array(v) : v === undefined ? null : v); const st = d.prepare(q); let 行 = [], w = 0; if (/^\s*SELECT/i.test(q)) 行 = st.all(...a); else w = Number(st.run(...a).changes); return { toArray: () => 行, one: () => 行[0], rowsWritten: w, rowsRead: 行.length, [Symbol.iterator]: () => 行[Symbol.iterator]() }; } } } }, env); }
  const 報 = []; globalThis.fetch = async (u, o) => { u = String(u && u.url || u); if (o && /控えの数|hikae20/.test(String(o.body))) { const d = JSON.parse(o.body).データ; 報.push([d.上げid, JSON.parse(Buffer.from(d.b64, 'base64').toString())]); return new Response('{"受けた":[0]}'); } if (!/\/hibi\/exec$/.test(u)) return new Response('{}', { status: 200 }); const d = JSON.parse(o.body); if (d.すること === '作る' || d.すること === '木を読む') 送.push(d); if (断る) return new Response('{"まちがい":"止まり"}'); if (d.すること === '作る') { 紙箱[d.データ.題 + '.md'] = d.データ.文; return new Response(JSON.stringify({ 根: d.データ.根, 段: d.データ.段, 名: d.データ.題 + '.md', 版: '1' })); } if (d.すること === '木を読む') return new Response(JSON.stringify({ 文: 紙箱[d.データ.道[2]] })); return new Response('{}'); };
  const 主 = env.KURA.get({ n: '宿の倉' }); 主.hanashi_init(); const 古 = Date.now() - 70 * 日; for (let i = 0; i < 300; i++) db.prepare('INSERT INTO hanashi VALUES (?, ?, ?, ?)').run('mon-' + String(i).padStart(5, '0'), 古 + i, JSON.stringify({ id: 'mon-' + i, だれ: 'けんじ', 文: 'n' + i, 時: 古 + i }), 古 + i);
  const 件 = () => db.prepare('SELECT COUNT(*) AS n FROM hanashi').get().n, 時計 = async () => { 主.今日を読む(); 主.今日.片 = 主.今日.片 || 1; 主.今日.見済 = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10); /* 朝の見まわりは済んだことに */ const 待 = []; await 門.default.scheduled({ cron: '*/5 * * * *' }, env, { waitUntil: p => 待.push(p) }); await Promise.all(待); };
  断る = true; await 時計(); 見る('門の時計: 口が止まっていたら わけを覚えて 消さない', /書けない/.test(主.今日.控わけ || '') && 件() === 300, 主.今日); 断る = false; await 時計(); await 時計(); const 済み送り = 送.length; await 時計(); await 時計();
  見る('　次の5分で残して 印が付き、済んだら その日は もう呼ばない', 主.今日.控済 === 1 && 主.今日.控わけ === '' && 送.length === 済み送り && db.prepare('SELECT COUNT(*) AS n FROM hikae').get().n === 300, [主.今日.控済, 主.今日.控わけ, 送.length]);
  見る('　数だけの知らせを1日1回 置く（話の中身は入らない）', 報.length === 1 && /^hikae\d{8}$/.test(報[0][0]) && 報[0][1].残した話 === 300 && 報[0][1].紙 === 1 && 報[0][1].確かめ待ちの紙 === 0 && !/n12/.test(JSON.stringify(報)), 報);
  見る('　置く先は 資料室の 宿/チャットの控え', 送[0].塊 === '書庫に書く' && 送[0].データ.根 === 'v:資料室' && 送[0].データ.段.join('/') === '宿/チャットの控え' && /^[A-Za-z0-9_-]{4,60}$/.test(送[0].データ.印), 送[0] && 送[0].データ.印);
  主.今日.片 = 0; 主.片づける(); 見る('　次の片づけで 60日をすぎた 残した話だけ消える', 件() === 0, 件());
  // 6) 裏の行の見分けは 画面と同じ
  const 画 = fs.readFileSync(path.join(根, 'chat-koe', '塊', '話の帳.js'), 'utf8'), 門の = fs.readFileSync(path.join(根, 'yado-hikae.js'), 'utf8'), 抜 = (t, n) => (new RegExp(n + ' = (\\/.*?\\/i?)[,;]').exec(t) || [])[1]; for (const n of ['裏の知らせ', '裏の頼み', '裏の英語']) 見る('裏の行の見分けが 画面とそろっている: ' + n, !!抜(画, n) && 抜(画, n) === 抜(門の, n), [抜(画, n), 抜(門の, n)]);
  {
  // 7) 漫画の下書き: 前の形も 今の形も、読んで・片づけの番が何度来ても 1字も減らない
  const 発 = await import(pathToFileURL(path.join(仮, 'yado-hasshin.js')).href), 帳々 = () => { const d = new DB(':memory:'), 覚 = {}, sql = { exec: (q, ...a) => { const st = d.prepare(q); let 行 = []; if (/^\s*SELECT/i.test(q)) 行 = st.all(...a); else st.run(...a); return { toArray: () => 行, one: () => 行[0] }; } }; return q => JSON.parse(JSON.stringify(発.発信の帳(sql, JSON.parse(JSON.stringify(q)), 覚) ?? null)); };
  const 印は = c => c.repeat(32), 言 = (だれ, 表情, 言葉, 足) => Object.assign({ だれ, 言葉, 表情 }, 足), コマは = (言々, 足) => Object.assign({ 絵: '', 言: 言々 }, 足);
  const 前の漫画 = { 形: '四コマ', 題: 'まえの題', 種: 'たね', 作り話: true, 絵柄: { ミスト: 'カラー漫画' }, 場: '', コマ: [コマは([言('ミスト', 'わらう', 'いぬの\nせりふ'), 言('奈央', 'ふつう', '')], { 構図: '引き', 背景: '絵:広間', 置: [{ x: 0.3, y: 0.55, 大: 300 }, null], 吹: [null, { x: 0.7, y: 0.4, 倍: 1.1 }], 足し: [{ 言葉: 'わん', x: 0.5, y: 0.3, 吹形: 'もくもく', 先: 1 }] }), コマは([言('奈央', '照れ', 'さる')], { 札: ['10分後'] }), コマは([言('うちの人間', 'ふつう', 'うま')]), コマは([言('ヒナタ', 'わらう', 'ひつじ', { 吹形: '四角' })], { 画: [{ 範囲: '左', 印: 印は('a'), だれ: 'ヒナタ' }] })] };
  const 今の漫画 = JSON.parse(JSON.stringify(前の漫画)); 今の漫画.題 = 'いまの題'; Object.assign(今の漫画.コマ[0].言[0], { 頭: '下', 柄: 'カラー漫画', 写: 印は('b') + '/ミスト/わらう/カラー漫画' }); 今の漫画.コマ[0].吹 = [{ x: 0.2, y: 0.2, 尾: '口' }, { x: 0.7, y: 0.4, 倍: 1.1, 尾: { x: 0.5, y: 0.6 } }]; 今の漫画.コマ[0].足し[0].頭 = '中'; 今の漫画.コマ[1].背景 = '絵:' + 印は('c');
  const 欠け = (元, 後, 道) => 元 && typeof 元 === 'object' ? Object.keys(元).flatMap(x => 欠け(元[x], 後 == null ? undefined : 後[x], 道 + '.' + x)) : 元 === 後 ? [] : [道], 口 = 帳々(), 倉々 = {}, 発口 = q => 発.発信の口(q, {}, { hasshin: async q => 口(q) }, async () => []);
  for (const [名, 漫] of [['前の形', 前の漫画], ['今の形', 今の漫画]]) { const 前数 = new Set(口({ する: '全部' }).下書き.map(x => x.id)), 返 = await 発口({ 束: { 形: '発信の束', 下書き: [{ 先: 'X', 文: 名 === '前の形' ? 'いぬとねこが昼寝をしたよ。' : '海と山と川を見に行きたいな。', 場面: 漫 }] } }); 倉々[名] = (口({ する: '全部' }).下書き.find(x => !前数.has(x.id)) || {}).id; const 出 = 倉々[名] && 口({ する: '見る', id: 倉々[名] }), 欠 = 出 ? 欠け(漫, 出.場面元 || 出.中.場面, '') : ['下書きが入らない', 返]; 見る('漫画の下書き（' + 名 + '）: 入れた印が 1つも落ちない', !欠.length, 欠); }
  const 全漫 = () => JSON.stringify(Object.values(倉々).map(id => { const x = 口({ する: '見る', id }); return x && [x.中, x.場面元]; })), 漫初 = 全漫(); for (const n of [1, 31, 400]) 口({ する: '片づけ', 今: Date.now() + n * 日 }); 見る('漫画の下書き: 400日たって片づけの番が来ても 1字も減らない', 全漫() === 漫初 && 口({ する: '全部' }).下書き.length === 2, 全漫());
  // 8) 動画の下書き: 大きくなっても落とすのは古い歩みだけ・動画は 紙か歩みが使っている間は片づけない・空きが足りなければ残さず そう言う
  const 動 = fs.readFileSync(path.join(根, 'chat-koe', '塊', '動画_中.js'), 'utf8').replace(/\r/g, ''), 抜く関 = n => { const a = 動.indexOf('\n  function ' + n + '('); if (a < 0) throw new Error('動画_中.js に ' + n + ' が無い'); const b = 動.slice(a + 1), 行 = b.split('\n')[0]; return /\}\s*(\/\/.*)?$/.test(行) ? 行 : b.slice(0, b.indexOf('\n  }') + 4); };
  const 品々 = {}, 空き = { quota: 10e9, usage: 0 }, 札々 = { 他: false }, 部屋 = { getFileHandle: async (k, o) => { if (!品々[k]) { if (!o) throw new Error('無い'); 品々[k] = new Blob([]); } return { getFile: async () => 品々[k], createWritable: async () => { const 片 = []; return new WritableStream({ write(c) { 片.push(c); }, close() { 品々[k] = new Blob(片); } }); } }; }, removeEntry: async k => { delete 品々[k]; }, keys: async function* () { yield* Object.keys(品々); } };
  const にせ道具 = { storage: { getDirectory: async () => ({ getDirectoryHandle: async () => 部屋 }), estimate: async () => 空き }, locks: { request: async (名, o, f) => o.ifAvailable ? f(札々.他 ? null : {}) : new Promise(() => { f({}); }) } }, 置き場を = () => { const w = {}; new Function('window', 'navigator', fs.readFileSync(path.join(根, 'chat-koe', '塊', '動画の置き場.js'), 'utf8'))(w, にせ道具); return w.動画の置き場; };
  let しまった = ''; const 開く動 = () => new Function('し', '倉', 'File', '塗る', '描く', '読', "var 覚 = 読, 紙 = 覚.紙, 素々 = 覚.素々, 素材 = {}, 選 = 覚.選 || '', 戻し中 = false, 過去, 先々;" + ['歩みを', '使う素', 'しまう', '素材を戻す'].map(抜く関).join('\n') + '; 過去 = 歩みを(覚.過去); 先々 = 歩みを(覚.先々); return { しまう: しまう, 戻す: 素材を戻す, 素材: 素材 };')({ 書く: (k, v) => { しまった = JSON.stringify(v); } }, 置き場を(), File, () => { }, () => { }, JSON.parse(しまった));
  const 倉動 = 置き場を(), 鍵1 = (await 倉動.残す(new Blob(['いまの動画']))).鍵, 鍵2 = (await 倉動.残す(new Blob(['↩ の先で使う動画']))).鍵, 鍵3 = (await 倉動.残す(new Blob(['もう使っていない']))).鍵, 紙は = (素, 字) => ({ 本: [{ id: 'a', 素 }], 字: [{ 文: 字 }], 音楽: [] });
  しまった = JSON.stringify({ 紙: 紙は('甲', 'いまの字'), 素々: { 甲: { 名: '甲.mp4', 鍵: 鍵1 }, 乙: { 名: '乙.mp4', 鍵: 鍵2 } }, 選: 'a', 過去: Array.from({ length: 20 }, (_, i) => ({ 字: '歩み' + i, 紙: 紙は(i === 19 ? '乙' : '甲', '長い字'.repeat(6000)) })), 先々: [] }); const 動初 = JSON.parse(しまった);
  let 画 = 開く動(); 画.しまう(); const 後動 = JSON.parse(しまった); 見る('動画の下書き: 大きすぎる時に落ちるのは古い歩みだけ・紙は そのまま', JSON.stringify(後動.紙) === JSON.stringify(動初.紙) && 後動.過去.length > 0 && 後動.過去.length < 20 && 後動.過去[後動.過去.length - 1].字 === '歩み19' && !!後動.素々.乙, [しまった.length, 後動.過去.length]);
  札々.他 = true; await 開く動().戻す(); 見る('動画の下書き: ほかの窓が開いている間は 何も片づけない', !!品々[鍵3]); 札々.他 = false; 画 = 開く動(); await 画.戻す(); 見る('動画の下書き: 開き直すと中身が戻る・歩みだけが使う動画も残る・片づくのは使っていない物だけ', 画.素材.甲 && await 画.素材.甲.text() === 'いまの動画' && !!品々[鍵1] && !!品々[鍵2] && !品々[鍵3], Object.keys(品々));
  空き.usage = 空き.quota - 1e6; const 無理 = await 置き場を().残す(new Blob(['入らない'])); 見る('動画の下書き: 端末の空きが足りない時は 残さず わけを言う', !無理.鍵 && /空きが足りない/.test(無理.わけ) && Object.keys(品々).length === 2, 無理);
  }
  fs.rmSync(仮, { recursive: true, force: true }); console.log(落ち ? '❌ 落ちた ' + 落ち + ' 件' : '✅ ぜんぶ通った'); process.exit(落ち ? 1 : 0);
})();
