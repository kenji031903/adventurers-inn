// 話の控えの試し（12-24）。node chat-koe/試し/話の控えの試し.js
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
  fs.rmSync(仮, { recursive: true, force: true }); console.log(落ち ? '❌ 落ちた ' + 落ち + ' 件' : '✅ ぜんぶ通った'); process.exit(落ち ? 1 : 0);
})();
