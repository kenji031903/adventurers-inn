// アメリカの株の練習の帳の試し（12-23 セツナ・戻り止め）。yado-beikabu.js と yado-kabu.js を本物のまま動かす。値段・為替・時計はにせ物（外へは1つも出ない）。倉は node の SQLite。使い方: node chat-koe/試し/米の株の試し.js
const fs = require('fs'), path = require('path'), os = require('os'), { pathToFileURL } = require('url'), { DatabaseSync } = require('node:sqlite'), 根 = path.resolve(__dirname, '..', '..');
let 落ち = 0; const 見る = (n, ok, x) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + n + (ok ? '' : ' ← ' + JSON.stringify(x === undefined ? null : x).slice(0, 700))); };
(async () => {
  const 仮 = fs.mkdtempSync(path.join(os.tmpdir(), 'bk-')); fs.writeFileSync(path.join(仮, 'package.json'), '{"type":"module"}'); for (const n of ['yado-kabu.js', 'yado-shirabe.js', 'yado-beikabu.js']) fs.copyFileSync(path.join(根, n), path.join(仮, n));
  const m = await import(pathToFileURL(path.join(仮, 'yado-beikabu.js'))), k = await import(pathToFileURL(path.join(仮, 'yado-kabu.js')));
  const db = new DatabaseSync(':memory:'), sql = { exec(q, ...a) { const st = db.prepare(q); let 列 = []; if (/^\s*SELECT/i.test(q)) 列 = st.all(...a); else st.run(...a); return { toArray: () => 列 }; } }, 覚え = {}; let 書けない = false, 割りこみ = null;
  const 倉 = { kabu: async d => { if (書けない && (d.書く || d.替える)) throw new Error('今日はお休み'); if (割りこみ && d.替える) { const f = 割りこみ; 割りこみ = null; await f(); } return JSON.parse(JSON.stringify(k.株の帳(sql, JSON.parse(JSON.stringify(d)), 覚え))); } };
  let 今 = 0, 値 = null, 聞 = 0, 率 = 155, 為だめ = false; const J = s => Date.parse(s + '+09:00'), 本 = Date.now; Date.now = () => 今;
  globalThis.fetch = async u => { if (!/frankfurter/.test(String(u))) throw new Error('外へ出た ' + u); if (為だめ) throw new Error('だめ'); return { ok: true, status: 200, json: async () => ({ date: '2026-12-22', rate: 率 }) }; };
  const 口 = (d, t) => { if (t) 今 = J(t); return m.米の口(d, {}, 倉, async () => { 聞++; if (値 === '止') throw new Error('止'); return 値; }, 今); }, 替為 = r => { 率 = r; sql.exec('DELETE FROM kabu WHERE k = ?', '為替'); };
  const A = (v, o) => Object.assign({ 値: v, 率: 0 }, o);

  let r = await 口({ 米: '様子', 軽く: true }, '2026-12-23T10:00'); 見る('はじめは 20万円・空。何も無い時は値段を聞きに行かない', r.帳.手元 === 200000 && r.余力 === 200000 && 聞 === 0 && r.値 === null, r);
  見る('様子を見ただけでは 帳を書かない', !sql.exec('SELECT v FROM kabu WHERE k = ?', '米の帳').toArray().length);
  値 = null; r = await 口({ 米: '注文', 取引: '買', コード: 'ANT', 株: 1, 口座: 'NISA' }); 見る('値段が無い間は注文できない（わけつき）', /値段が届いていない/.test(r.できない) && !r.帳.注文.length, r);
  値 = { 日々: { '2026-12-22': { ANT: A(137.85), NVDA: A(134.93) } } };
  r = await 口({ 米: '注文', 取引: '買', コード: 'ANT', 株: 2, 口座: 'NISA' }); const o1 = r.帳.注文[0]; 見る('閉まっている時の買いは 次の始まり（12/23）を待つ・5%多めに取っておく', !r.できない && o1.予定日 === '2026-12-23' && o1.拘束 === Math.ceil(Math.round(137.85 * 2 * 155) * 1.05) && r.余力 === 200000 - o1.拘束 && r.帳.手元 === 200000, r);
  r = await 口({ 米: '注文', 取引: '買', コード: 'NVDA', 株: 8, 口座: '特定' }); 見る('お金が足りない注文は断る', /足りない/.test(r.できない) && r.帳.注文.length === 1, r.できない);
  for (const [n, d] of [['知らない会社', { コード: 'XXXX', 株: 1 }], ['constructor', { コード: 'constructor', 株: 1 }], ['0株', { コード: 'ANT', 株: 0 }], ['マイナス', { コード: 'ANT', 株: -3 }], ['字', { コード: 'ANT', 株: 'x' }]]) { r = await 口(Object.assign({ 米: '注文', 取引: '買', 口座: 'NISA' }, d)); 見る('断る: ' + n, !!r.できない && r.帳.注文.length === 1, r); }
  r = await 口({ 米: '注文', 取引: '買', コード: 'NVDA', 株: 1, 口座: '特定' }); r = await 口({ 米: '取消', id: r.帳.注文[1].id }); 見る('取り消せる・取っておいたお金が戻る', r.帳.注文.length === 1 && r.余力 === 200000 - o1.拘束, r);
  r = await 口({ 米: '様子' }, '2026-12-23T23:40'); 見る('始まって20分は まだ決めない', r.帳.注文.length === 1);
  値.日々['2026-12-23'] = { ANT: A(141, { 時: '00:05' }) }; r = await 口({ 米: '様子' }, '2026-12-24T00:05'); 見る('途中で始まりの値段が無い時は 今の値段で決めない', r.帳.注文.length === 1, r.帳);
  値.日々['2026-12-23'].ANT.始 = 140; 替為(156); r = await 口({ 米: '様子' }, '2026-12-24T00:30'); const p = r.帳.持ち[0]; 見る('始まりの値段で買えた・NISA は手数料0・その時の為替', !r.帳.注文.length && p.買値 === 140 && p.率 === 156 && p.手数 === 0 && p.株 === 2 && p.買った日 === '2026-12-23' && r.帳.手元 === 200000 - Math.round(140 * 2 * 156), r.帳);
  const 手1 = r.帳.手元; r = await 口({ 米: '様子' }); 見る('もう一度見ても 二重に買わない', r.帳.持ち.length === 1 && r.帳.手元 === 手1 && r.帳.約定.length === 1);
  値.日々['2026-12-23'].NVDA = A(136, { 時: '00:30', 始: 135 }); r = await 口({ 米: '注文', 取引: '買', コード: 'NVDA', 株: 2, 口座: '特定' }); const n1 = r.帳.持ち[1], 額n = Math.round(136 * 2 * 156), 手n = Math.round(136 * 2 * 0.00495 * 156); 見る('取引の時間中は 今の値段ですぐ買える・特定は手数料0.495%', n1 && n1.買値 === 136 && n1.手数 === 手n && r.帳.手元 === 手1 - 額n - 手n, r.帳);
  見る('手数料の上限は22ドル', m.手数料(1e6, '特定', 150) === 3300 && m.手数料(1e6, 'NISA', 150) === 0);
  r = await 口({ 米: '注文', 取引: '売', コード: 'ANT', 株: 3, 持ちid: p.id }); 見る('持っているより多くは売れない', /たりない/.test(r.できない));
  替為(160); 値.日々['2026-12-23'].ANT = A(150, { 時: '01:00', 始: 140 }); const 前手 = r.帳.手元; r = await 口({ 米: '注文', 取引: '売', コード: 'ANT', 株: 1, 持ちid: p.id }, '2026-12-24T01:00'); let q = r.帳.済み[0]; 見る('1株だけ売る: 損益は 円で（株の動きと円の動きの両方）', q && q.損益 === Math.round(150 * 160) - Math.round(140 * 156) && r.帳.手元 === 前手 + 24000 && r.帳.持ち.find(x => x.id === p.id).株 === 1, r.帳);
  r = await 口({ 米: '注文', 取引: '売', コード: 'NVDA', 株: 2, 持ちid: n1.id }, '2026-12-24T12:00'); 見る('閉まっている時の売りは待つ・売り中の印・もう1つは出せない', r.帳.注文.length === 1 && r.帳.持ち.find(x => x.id === n1.id).売り中 === 2 && r.帳.注文[0].予定日 === '2026-12-24', r);
  r = await 口({ 米: '注文', 取引: '売', コード: 'NVDA', 株: 1, 持ちid: n1.id }); 見る('売り中の株は 二重に売れない', /たりない/.test(r.できない));
  値.日々['2026-12-23'].NVDA = A(137); 値.日々['2026-12-24'] = { NVDA: A(130) }; const 前2 = r.帳.手元; r = await 口({ 米: '様子' }, '2026-12-26T10:00'); q = r.帳.済み[1]; const 売 = Math.round(130 * 2 * 160), 手s = Math.round(130 * 2 * 0.00495 * 160); 見る('見ていなかった日は その日の終わりの値段で（わけつき）・手数料は往復ぶん引く', q && q.売値 === 130 && /終わりの値段/.test(q.注) && q.損益 === 売 - 手s - 額n - 手n && r.帳.手元 === 前2 + 売 - 手s && r.帳.持ち.length === 1, r.帳);
  { const 計 = r.帳.手元 + r.帳.持ち.reduce((a, x) => a + Math.round(x.買値 * x.株 * x.率) + x.手数, 0) - r.帳.済み.reduce((a, x) => a + x.損益, 0); 見る('お金の勘定が合う（元手 ＝ 現金 ＋ 買った分 − 損益）', Math.abs(計 - 200000) <= 2, 計); }
  // 値上がりで足りない・届かない・書けない・ぶつかり
  r = await 口({ 米: 'はじめから', 元手: 60000 }); 見る('はじめから: 元手を選べる・前の帳は残る', r.帳.手元 === 60000 && !r.帳.持ち.length && sql.exec("SELECT k FROM kabu WHERE k LIKE '米の帳:%'").toArray().length === 1, r.帳); r = await 口({ 米: 'はじめから', 元手: 5 }); 見る('はじめから: 1万円より小さい元手は断る', !!r.できない);
  値.日々['2026-12-24'].ANT = A(150); r = await 口({ 米: '注文', 取引: '買', コード: 'ANT', 株: 1, 口座: 'NISA' }, '2026-12-26T10:00'); 見る('金曜が休み・土日 → 月曜（12/28）を待つ', r.帳.注文[0] && r.帳.注文[0].予定日 === '2026-12-28', r); 値.日々['2026-12-28'] = { ANT: A(400, { 始: 390 }) }; r = await 口({ 米: '様子' }, '2026-12-29T07:00'); 見る('値段が跳ねて足りない時は 買わずに わけを残す・現金はマイナスにならない', !r.帳.注文.length && !r.帳.持ち.length && r.帳.手元 === 60000 && r.帳.取り消し.length === 1, r.帳);
  値 = '止'; 為だめ = true; r = await 口({ 米: '様子' }); 見る('値段が止まっても 帳は見える', r.帳.手元 === 60000 && r.値 === false, r); 為だめ = false;
  値 = { 日々: { '2026-12-28': { ANT: A(150) } } }; 書けない = true; r = await 口({ 米: '注文', 取引: '買', コード: 'ANT', 株: 1, 口座: 'NISA' }, '2026-12-29T10:00'); 見る('倉がお休みの時は 何も変えず わけを返す', /何も変えていない/.test(r.できない), r); 書けない = false; r = await 口({ 米: '様子' }); 見る('… 本当に変わっていない', !r.帳.注文.length);
  割りこみ = async () => { await 口({ 米: '注文', 取引: '買', コード: 'ANT', 株: 1, 口座: 'NISA' }); }; r = await 口({ 米: '注文', 取引: '買', コード: 'ANT', 株: 1, 口座: '特定' }); 見る('同時に2つ注文しても 片方が消えない', r.帳.注文.length === 2 && r.帳.注文.map(o => o.口座).sort().join() === 'NISA,特定', r.帳.注文);
  { // 終わりの値を 1日1回だけ取っておく
    let n = 0, 返 = null; const 取る = t => { 今 = J(t); return m.終わりの値を取っておく(倉, async () => { n++; if (返 === '止') throw new Error('止'); return 返; }, 今); }, 全 = d => ({ 日々: { [d]: Object.fromEntries(Object.keys(m.米の会社).map(c => [c, A(10)])) } });
    返 = null; 見る('終わりの値: 道がまだない日は 6回でやめる', (await Promise.resolve().then(async () => { const o = []; for (let i = 0; i < 9; i++) o.push(await 取る('2026-12-23T0' + (i < 3 ? '7:' + i * 2 : '8:' + (i - 3) % 6) + '0')); return o; })).filter(x => x === 'まだ').length === 6 && n === 6, n);
    n = 0; 返 = { 日々: { '2026-12-23': { ANT: A(1, { 時: '05:50' }) } } }; r = await 取る('2026-12-24T06:40'); 見る('終わりの値: 途中の値しか無い時は まだ', r === 'まだ' && n === 1, r); 返 = '止'; 見る('終わりの値: 止まっても投げない', await 取る('2026-12-24T07:00') === 'まだ'); 返 = 全('2026-12-23'); 見る('終わりの値: 7社そろったら取れた・もう聞かない', await 取る('2026-12-24T07:20') === '取れた' && await 取る('2026-12-24T07:40') === '済み' && await 取る('2026-12-24T23:55') === '済み' && n === 3, n);
    返 = 全('2026-12-24'); 見る('終わりの値: 早じまいの次の朝・休みの日は もう聞かない', await 取る('2026-12-25T07:00') === '取れた' && await 取る('2026-12-26T07:00') === '済み' && await 取る('2026-12-28T12:00') === '済み' && n === 4, n);
  }
  // 夜中の時計
  sql.exec("INSERT INTO kabu (k, v, t) VALUES ('米の値の日', ?, 1) ON CONFLICT(k) DO UPDATE SET v = excluded.v", JSON.stringify({ 日: '2026-12-28', 済: true })); 聞 = 0; 値.日々['2026-12-29'] = { ANT: A(151, { 時: '00:00', 始: 149 }) }; const 時計 = t => { 今 = J(t); return m.米の時計({}, 倉, async () => { 聞++; return 値; }, 今); };
  見る('時計: 閉まっている時は動かない', await 時計('2026-12-29T12:00') === '休み' && 聞 === 0); 見る('時計: 始まって25分までは待つ', await 時計('2026-12-29T23:40') === '休み'); r = await 時計('2026-12-30T00:00'); 見る('時計: 夜中に自分で買う', r === '決めた' && 聞 === 1, [r, 聞]); r = await 時計('2026-12-30T00:20'); 見る('時計: 注文が無ければ 値段を聞かない', r === 'なし' && 聞 === 1, r); 見る('時計: 20分おき', await 時計('2026-12-30T00:25') === '休み'); r = await 口({ 米: '様子' }); 見る('… 始まりの値段で2つとも買えている', r.帳.持ち.length === 2 && r.帳.持ち.every(x => x.買値 === 149), r.帳);
  // 決まりが画面・日々の口と同じ
  const 差 = fs.readFileSync(path.join(根, 'hibi-no-kuchi', '差しかえ.gs'), 'utf8'), 門 = fs.readFileSync(path.join(根, 'yado-beikabu.js'), 'utf8'), 拾 = (s, re) => re.exec(s)[1].replace(/\s/g, ''); 見る('休みの日の表が 日々の口と同じ', 拾(差, /HIBI_米の休み = (\[[^\]]*\])/) === 拾(門, /const 休み = (\[[^\]]*\])/) && 拾(差, /HIBI_米の早じまい = (\[[^\]]*\])/) === 拾(門, /早じまい = (\[[^\]]*\])/)); 見る('会社が 日々の口と同じ', JSON.stringify(Object.keys(m.米の会社)) === 拾(差, /HIBI_外の株 = (\[[^\]]*\])/).replace(/'/g, '"'));
  見る('日本の株の練習の帳に触る字が無い', !/練習の帳\.json|日々の口で|'様子の/.test(門)); Date.now = 本; fs.rmSync(仮, { recursive: true, force: true });
  console.log(落ち ? '❌ 落ちた ' + 落ち : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.log('❌ 止まった', e.stack); process.exit(1); });
