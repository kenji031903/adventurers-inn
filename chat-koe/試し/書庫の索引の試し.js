// 書庫の索引（門の倉に置く 名前の一覧。1.4万行ほど）の試し（12-28 セツナ）。使い方: node chat-koe/試し/書庫の索引の試し.js
// ・見る所: 2MB をこえる索引も 分けて置けて 元どおり読める／短くなったら 残りの切れが消える／前と同じ なら 数十字だけ返す／変わった所だけを足すと 新しい索引と同じになる／古すぎる端末には まるごと／新着は 新しい順
// にせの倉（手元の SQLite。1つの字は 2MB まで＝本物と同じ決まり）だけ。本物の宿には触らない
require('./家なし.js');
const fs = require('fs'), os = require('os'), path = require('path'), { pathToFileURL } = require('url');
let 落ち = 0; const 見る = (n, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + n + (ok ? '' : ' ← ' + (JSON.stringify(補) || '').slice(0, 500))); };
(async () => {
  let DB; try { DB = require('node:sqlite').DatabaseSync; } catch (e) { console.log('（この node には SQLite がないので飛ばした）'); return; }
  const 根 = path.resolve(__dirname, '..', '..'), 仮 = fs.mkdtempSync(path.join(os.tmpdir(), 'sakuin-'));
  fs.writeFileSync(path.join(仮, 'package.json'), '{"type":"module"}'); fs.writeFileSync(path.join(仮, 'cf.js'), 'export class DurableObject { constructor(c, e) { this.ctx = c; this.env = e; } }');
  for (const f of fs.readdirSync(根).filter(f => /^yado-.*\.js$/.test(f))) fs.writeFileSync(path.join(仮, f), fs.readFileSync(path.join(根, f), 'utf8').replace(/'cloudflare:workers'/g, "'./cf.js'"));
  const { YadoKura } = await import(pathToFileURL(path.join(仮, 'yado-gate.js')).href), db = new DB(':memory:'), 上 = 2 * 1024 * 1024;
  const 倉 = new YadoKura({ id: { n: '宿の倉', equals: () => true }, getWebSockets: () => [], waitUntil: () => { }, storage: { setAlarm: async () => { }, getAlarm: async () => null, sql: { exec: (q, ...a) => { if (a.some(x => typeof x === 'string' && Buffer.byteLength(x) > 上)) throw new Error('string or blob too big: SQLITE_TOOBIG'); const st = db.prepare(q); let 行 = [], w = 0; if (/^\s*SELECT/i.test(q)) 行 = st.all(...a); else w = Number(st.run(...a).changes) || 0; return { toArray: () => 行, one: () => 行[0], rowsRead: 行.length, rowsWritten: w, [Symbol.iterator]: () => 行[Symbol.iterator]() }; } } } }, { KURA: { idFromName: n => ({ n, equals: () => true }), get: () => 倉 } });
  const 二 = n => String(n).padStart(2, '0'), 行 = i => [i % 3 ? '作品箱' : '資料室', '宿を豪華にする/とても長い名前の棚_その' + (i % 90) + '/After/まん中の棚_🎄' + (i % 7), '個室_宝箱_' + i + '.png', i % 50 ? '紙' : '棚', '2026-12-' + 二(1 + i % 27) + ' ' + 二(i % 24) + ':' + 二(i % 60)];
  const 本1 = Array.from({ length: 16000 }, (_, i) => 行(i)), 字1 = JSON.stringify({ 時: 1000, 棚数: 3, 本: 本1 });
  見る('索引は 2MB をこえている（1行では入らない大きさで見る）', Buffer.byteLength(字1) > 上, Buffer.byteLength(字1));
  倉.sakuin_dekita(字1); 見る('分けて置いて、元どおり読める（絵文字も切れない）', 倉.sakuin_yomu('deki').v === 字1);
  倉.sakuin_oku('tsukuri', 字1); 倉.sakuin_oku('tsukuri', 'null'); 見る('短く書き直すと 前の切れは残らない・ほかの物も まざらない', 倉.sakuin_yomu('tsukuri').v === 'null' && 倉.sakuin_yomu('deki').v === 字1);
  const 聞く = 版 => { const s = 倉.sakuin_kotae({ 軽く: true, 版 }); return [JSON.parse(s), s.length]; };
  let [r, 長] = 聞く(1000); 見る('前と同じ: 数十字だけ（' + 長 + '字）', r.同じ === true && 長 < 60, r); 見る('写しの無い端末・知らない版には まるごと取ってねと言う', 聞く(0)[0].まるごと === true && 聞く(77)[0].まるごと === true);
  // 2回作り直す: 消す・増やす・時が変わる・同じ名が2つ
  const 本2 = 本1.filter((x, i) => i !== 5 && i !== 6).map((x, i) => i === 100 ? [...x.slice(0, 4), '2026-12-28 09:00'] : x).concat([['作品箱', '動画', '新しい.mp4', '紙', '2026-12-28 10:00']]);
  const 本3 = 本2.concat([['作品箱', '動画', '新しい.mp4', '紙', '2026-12-28 11:00'], ['資料室', '', '頭の紙.md', '本', '2026-12-28 12:00']]).filter((x, i) => i !== 7);
  倉.sakuin_dekita(JSON.stringify({ 時: 2000, 本: 本2 })); 倉.sakuin_dekita(JSON.stringify({ 時: 3000, 本: 本3 }));
  // 画面と同じ足し方（塊 知識の書庫 の 索引に足す を そのまま借りる）
  const 塊 = fs.readFileSync(path.join(根, 'chat-koe/塊/知識の書庫.js'), 'utf8'), i0 = 塊.indexOf('  function 索引に足す('), 足す = new Function(塊.slice(i0, 塊.indexOf('\n  function 索引を合わせる', i0)) + '\nreturn 索引に足す;')();
  const 並 = 本 => 本.map(x => JSON.stringify(x)).sort().join('\n');
  [r, 長] = 聞く(1000); 見る('2回前の写し: 変わった所だけ（' + 長 + '字）で、新しい索引と同じになる', r.差.length === 2 && 長 < 2500 && r.時 === 3000 && 並(足す(本1, r.差)) === 並(本3), [長, r.差 && r.差.length]);
  [r, 長] = 聞く(2000); 見る('1回前の写し: 同じ名が2つになっても 合う', r.差.length === 1 && 並(足す(本2, r.差)) === 並(本3), r); 見る('いまの写しには 前と同じ', 聞く(3000)[0].同じ === true);
  const 新着 = JSON.parse(倉.sakuin_kotae({ 新着: 5 })).本; 見る('新着: 新しい順・棚は入らない・言った数だけ', 新着.length === 5 && 新着[0][2] === '頭の紙.md' && 新着.every((x, i, a) => x[3] !== '棚' && (!i || a[i - 1][4] >= x[4])), 新着);
  for (let k = 4; k < 60; k++) 倉.sakuin_dekita(JSON.stringify({ 時: k * 1000, 本: 本3.slice(0, 300 + k) })); r = JSON.parse(倉.sakuin_yomu('sa').v); 見る('変わった所の帳は 40回分・30万字までで 古い方から捨てる', r.列.length <= 40 && JSON.stringify(r.列).length <= 300000 && 聞く(1000)[0].まるごと === true, r.列.length);
  // この直しの前に置いた索引（帳が まだ無い）
  db.exec("DELETE FROM sakuin"); db.prepare('INSERT INTO sakuin (k, v, t) VALUES (?, ?, ?)').run('deki', JSON.stringify({ 時: 500, 本: 本1.slice(0, 50) }), 1); 見る('帳が まだ無い時も、同じ版なら 前と同じ・ちがえば まるごと・新着も出る', 聞く(500)[0].同じ === true && 聞く(400)[0].まるごと === true && JSON.parse(倉.sakuin_kotae({ 新着: 3 })).本.length === 3);
  console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.log('❌ 止まった: ' + String(e && e.stack || e).slice(0, 600)); process.exit(1); });
