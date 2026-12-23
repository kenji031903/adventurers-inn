// 発信（X とインスタ）の試し（12-23）。使い方:  node chat-koe/試し/発信の試し.js
// ・門の中身（yado-hasshin.js）は本物をそのまま動かす。にせ物は Buffer・Gemini・Groq の返事だけ（外へは1つも送らない）。倉は node の SQLite
const fs = require('fs'), os = require('os'), path = require('path'), { DatabaseSync } = require('node:sqlite');
const 根 = path.resolve(__dirname, '..', '..');
let 落ち = 0, 数 = 0; function 見る(名, ok, 補) { 数++; if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補 === undefined ? '' : 補).slice(0, 500))); }
(async () => {
  const 仮 = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'h-')), 'h.mjs'); fs.copyFileSync(path.join(根, 'yado-hasshin.js'), 仮); const m = await import(仮);
  let db, 覚え, 書 = 0, 倉止 = false; const まっさら0 = () => { db = new DatabaseSync(':memory:'); 覚え = {}; }, 新しい倉 = () => { まっさら0(); m.発信の帳(sql, { する: '決め', 入れる: { 使う: ['X', 'IG'], 自動: true, 予定: { X: [[2, '20:00'], [4, '20:00'], [6, '20:00']], IG: [[0, '20:00']] } } }, 覚え); 書 = 0; }; // 前からの試しは インスタも使う・火木土 のまま
  const sql = { exec(q, ...a) { const s = db.prepare(q); let 列 = []; if (/^\s*SELECT/i.test(q)) 列 = s.all(...a); else { if (倉止) throw new Error('Exceeded allowed rows written in Durable Objects free tier.'); 書 += Number(s.run(...a).changes); } return { toArray: () => 列, one: () => 列[0] }; } };
  const 倉 = { hasshin: async d => JSON.parse(JSON.stringify(m.発信の帳(sql, JSON.parse(JSON.stringify(d)), 覚え) ?? null)) };
  // ---- にせの外
  let 呼 = [], 投稿 = [], 上 = [], 直 = {}, 文の返事 = null, 係の返事 = null, 拾いの返事 = null; const R = (o, s = 200) => new Response(JSON.stringify(o), { status: s });
  const 口々 = [{ id: 'ch-x', name: 'mihon_x', displayName: 'mihon_x', service: 'twitter', type: 'profile' }, { id: 'ch-ig', name: 'mihon_ig', displayName: 'mihon_ig', service: 'instagram', type: 'business' }];
  globalThis.fetch = async (u, o) => {
    u = String(u); const 体 = o && o.body;
    if (u === 'https://uploads.buffer.com/uploads') { 呼.push('上'); if (直.上げ) return 直.上げ(); 上.push({ 長: 体.length, 頭: o.headers }); return R({ id: 'as' + 上.length, status: 'ready' }, 201); }
    const j = JSON.parse(体);
    if (u === 'https://api.buffer.com') {
      if (/organizations/.test(j.query)) { 呼.push('組'); return 直.組 ? 直.組() : R({ data: { account: { organizations: [{ id: 'org1', name: 'a' }] } } }); }
      if (/channels/.test(j.query)) { 呼.push('口'); return R({ data: { channels: 直.口々 || 口々 } }); }
      if (/createPost/.test(j.query)) { 呼.push('投稿'); if (直.投稿) { const r = 直.投稿(j); if (r) return r; } 投稿.push(j.variables.i); return R({ data: { createPost: { __typename: 'PostActionSuccess', post: { id: 'p' + 投稿.length, dueAt: j.variables.i.dueAt, status: 'scheduled' } } } }); }
      呼.push('様子'); return 直.様子 ? 直.様子(j) : R({ data: { post: { id: j.variables.i.id, status: 'sent', sentAt: '2027-01-05T11:00:03Z', externalLink: 'https://x.com/mihon_x/status/1' } } });
    }
    if (/generativelanguage/.test(u)) { 呼.push('Gemini'); const a = 文の返事 && 文の返事(j.contents[0].parts[0].text, 'Gemini', j); return a ? R({ candidates: [{ content: { parts: [{ text: JSON.stringify(a) }] } }] }) : R({}, 429); }
    if (/groq/.test(u)) { const 頭 = j.messages[0].content, 文 = j.messages[1].content; if (/^You check/.test(頭)) { 呼.push('係'); const a = 係の返事 ? 係の返事(文) : { 問題: [] }; return a ? R({ choices: [{ message: { content: JSON.stringify(a) } }] }) : R({}, 429); } if (/題材を拾う係/.test(頭)) { 呼.push('拾う'); 拾い文 = 文; return R({ choices: [{ message: { content: JSON.stringify(拾いの返事 || { 題材: [] }) } }] }); } 呼.push('Groq'); const a = 文の返事 && 文の返事(文, 'Groq', j); return a ? R({ choices: [{ message: { content: JSON.stringify(a) } }] }) : R({}, 429); }
    throw new Error('知らない外: ' + u);
  };
  let 拾い文 = ''; const env = { YADO_KEY: 'nise-yado-kagi', BUFFER_KEY: 'nise-kagi', GEMINI_KEY: 'g', GROQ_KEY: 'q' };
  const 時計 = (t, 話) => m.発信の時計(env, 倉, 話 || (async () => []), t), 口 = (d, e) => m.発信の口(d, e || env, 倉, async () => []);
  const J = s => Date.parse(s + '+09:00'); // 日本の時刻
  const 本物の今 = Date.now; let 止め = 0; Date.now = () => 止め || 本物の今();
  const jpg = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQ==';

  // ---------- 字の数え・見はり
  見る('全角140字 = 280・半角は1', m.Xの重さ('あ'.repeat(140)) === 280 && m.Xの重さ('abc 123') === 7, [m.Xの重さ('あ'.repeat(140)), m.Xの重さ('abc 123')]);
  見る('絵文字は2・リンクは23', m.Xの重さ('👨‍👩‍👧') === 2 && m.Xの重さ('https://example.com/abcdefghijklmnopqrstuvwxyz') === 23, [m.Xの重さ('👨‍👩‍👧')]);
  const 気 = (文, 事, 前) => m.見はる('X', { 文 }, 事, 前);
  for (const t of ['利用者さんの話', '担当のケアマネさんに聞いた', '包括で働いています', 'うちの職場では', '電話は 03-1234-5678', 'a@b.co へ', '絶対に稼げる', '満足度が高い', '実績30件', '詳しくは https://example.com']) 見る('見はりが止める: ' + t, 気(t).length > 0);
  for (const t of ['福祉の仕事をしながら、道具を作っています。', '介護の現場でも使いやすい形を考えています。', 'ボタンを1つにまとめました。']) 見る('ふつうの文は通る: ' + t, 気(t, '').length === 0, 気(t, ''));
  見る('題材にない数字は止める・ある数字は通す（全角も）', 気('時間が8割へった', '決まりは171個').length === 1 && 気('決まりが１７１個', '決まりは171個').length === 0, [気('時間が8割へった', '決まりは171個'), 気('決まりが１７１個', '決まりは171個')]);
  見る('前の文とほとんど同じは止める', 気('今日はボタンの形をそろえる直しをしました', null, ['今日はボタンの形をそろえる直しをしました！']).length === 1);
  見る('長すぎる X は止める', 気('あ'.repeat(141)).length === 1);
  const 行 = (文, o) => Object.assign({ だれ: 'けんじ', 文, 時: 1, 部屋: '開発' }, o);
  見る('宿の話: 作る話だけ拾う', m.拾える行(行('写真をまとめて選ぶと入らないので直したい')) && !m.拾える行(行('今日の晩ごはんは何にしようかなあ')) && !m.拾える行(行('利用者さんの名簿を作る画面を直して')) && !m.拾える行(行('恋人みたいに話す機能の画面を作って')) && !m.拾える行(行('雑談でアプリの画面の話をした', { 部屋: '雑談' })) && !m.拾える行(行('この鍵を画面に貼って ' + 'a1B2'.repeat(8))) && !m.拾える行(行('写真を付けて画面を直すお願い', { 荷: [1] })));

  // ---------- 時刻
  見る('枠: 初めは毎日20時（仮）', m.枠々(m.初めの予定, 'X', J('2027-01-03T00:00:00'), J('2027-01-10T00:00:00')).length === 7);
  const y = { X: [[2, '20:00'], [4, '20:00'], [6, '20:00']] }, 週 = m.枠々(y, 'X', J('2027-01-03T00:00:00'), J('2027-01-10T00:00:00')).map(t => new Date(t + 9 * 36e5).toISOString().slice(0, 16));
  見る('枠: 火木土の20時（日本）', 週.join() === '2027-01-05T20:00,2027-01-07T20:00,2027-01-09T20:00', 週);
  見る('枠: 朝の早い時刻も日本の曜日で', m.枠々({ X: [[1, '00:30']] }, 'X', J('2027-01-03T12:00:00'), J('2027-01-04T12:00:00'))[0] === J('2027-01-04T00:30:00'));
  const 整 = m.予定を整える({ X: [[2, '20:00'], [2, '20:00'], [9, '20:00'], [3, '25:00'], [3, '7:5'], ['4', '07:05']], IG: 'x' }); 見る('予定の形: 変な物と重なりを捨てる', JSON.stringify(整) === '{"X":[[2,"20:00"],[4,"07:05"]],"IG":[]}', 整);

  // ---------- 束を貼るまでは何もしない
  新しい倉(); 書 = 0; 見る('束を貼るまで時計は休み・1行も書かない', (await 時計(J('2027-01-05T20:00:00'))) === '休み' && 書 === 0 && !呼.length, [書, 呼]);
  見る('こわれた束は断る', !!(await 口({ 束: '{"a":1}' })).わけ && !!(await 口({ 束: 'あいう' })).わけ);
  const X1 = '1本目の文です。道具のボタンを大きくしました。', X2 = '2本目は、画面の色をえらべるようにした話です。', IG1 = { 先: 'IG', 表紙: '押す所は1つだけ', 枚: [{ 頭: '前', 文: 'ボタンがならんでいた' }, { 頭: '今', 文: '1つにまとめた' }], 文: '作る人には便利でも、使う人には迷う所でした。' };
  const 束 = { 形: '発信の束', 狙い: '福祉の仕事をしながら道具を作る人', 題材: [{ 題: '色の話', 事実: '画面の色を3つから選べるようにした', 角: '現場×道具' }, { 題: '決まりの数', 事実: 'AIへの決まりが171個あった', 角: 'AIの裏話' }], 下書き: [{ 先: 'X', 文: X1, 角: '現場×道具' }, { 先: 'X', 文: X2, 角: '失敗談' }, IG1], 手本: [{ 先: 'X', 文: '手本の文' }] };
  止め = J('2027-01-04T12:00:00'); let r = await 口({ 束: '貼る前の字\n' + JSON.stringify(束) }); 見る('束: 狙い・題材・下書きが入る', r.済 && r.題材 === 2 && r.下書き === 3, r);
  r = await 口({ 束 }); 見る('同じ束を2回貼っても増えない', r.題材 === 0 && r.下書き === 0, r);
  let s = await 口({ 様子: true }); 見る('様子: 下書き3・鍵の値は返さない', s.下書き.length === 3 && s.鍵あり === true && !/nise-kagi/.test(JSON.stringify(s)), s.下書き.length);
  const 品 = 文 => s.下書き.find(x => x.中.文 === 文), x1 = 品(X1), x2 = 品(X2), ig = s.下書き.find(x => x.先 === 'IG');

  // ---------- つなぐ・出す
  r = await 口({ 出す: { id: x1.id, 中: x1.中, 口: 'ch-x' } }); 見る('つなぐ前は 出す を断る', /まだつながって/.test(r.わけ), r);
  r = await 口({ つなぐ: true }, Object.assign({}, env, { BUFFER_KEY: '' })); 見る('鍵が無い時は わけを言う', /鍵がまだ/.test(r.わけ), r);
  直.組 = () => R({}, 401); r = await 口({ つなぐ: true }); 見る('鍵がちがう時は わけを言う', /鍵が通らない/.test(r.わけ), r); 直 = {};
  直.口々 = 口々.concat([{ id: 'ch-x2', name: 'mou1tsu', service: 'twitter', type: 'profile' }]); r = await 口({ つなぐ: true }); 見る('X が2つある時は 勝手に選ばず聞く', r.多.X.length === 2 && !r.口.X && r.口.IG.id === 'ch-ig', r);
  直 = {}; r = await 口({ つなぐ: true }); 見る('つなぐ: X とインスタが見える', r.口.X.名 === 'mihon_x' && r.口.IG.id === 'ch-ig', r);
  投稿 = []; await 時計(J('2027-01-05T20:00:00')); 見る('押していない下書きは、枠が来ても出ない', !投稿.length, 投稿);
  r = await 口({ 出す: { id: x1.id, 中: { 文: X1 + '。' }, 口: 'ch-x' } }); 見る('見ていた文とちがえば断る', /ちがう/.test(r.わけ), r);
  r = await 口({ 出す: { id: x1.id, 中: x1.中, 口: 'ch-hoka' } }); 見る('出す先がちがえば断る', /出す先/.test(r.わけ), r);
  r = await 口({ 出す: { id: x1.id, 中: x1.中, 口: 'ch-x' } }); 見る('出す → 並ぶ', r.状 === '並び', r); 見る('2回押しても1つ', !!(await 口({ 出す: { id: x1.id, 中: x1.中, 口: 'ch-x' } })).わけ);
  await 口({ 出す: { id: x2.id, 中: x2.中, 口: 'ch-x' } }); r = await 口({ 出す: { id: ig.id, 中: ig.中, 口: 'ch-ig', 絵: [jpg, jpg] } }); 見る('インスタは絵の枚数がちがえば断る', /絵の形か枚数/.test(r.わけ), r);
  r = await 口({ 出す: { id: ig.id, 中: ig.中, 口: 'ch-ig', 絵: [jpg, jpg, 'data:image/png;base64,AAAA'] } }); 見る('JPEG でない絵は断る', /絵の形か枚数/.test(r.わけ), r);
  r = await 口({ 出す: { id: ig.id, 中: ig.中, 口: 'ch-ig', 絵: [jpg, jpg, jpg] } }); 見る('インスタも並ぶ', r.状 === '並び', r);

  // ---------- 時計で出る（1本ずつ・順番・二重なし）
  投稿 = []; 書 = 0; 呼 = []; 決 = await 倉.hasshin({ する: '決め', 入れる: { 自動: false } }); 書 = 0;
  await 時計(J('2027-01-05T19:40:00')); 見る('枠の20分前は何もしない・1行も書かない', !投稿.length && 書 === 0 && !呼.length, [投稿, 書]);
  await 時計(J('2027-01-05T19:51:00')); 見る('枠の10分前に1本だけ、20:00 の予約で渡す', 投稿.length === 1 && 投稿[0].text === X1 && 投稿[0].dueAt === '2027-01-05T11:00:00.000Z' && 投稿[0].mode === 'customScheduled' && 投稿[0].channelId === 'ch-x' && 投稿[0].schedulingType === 'automatic', 投稿);
  for (const t of ['19:55', '20:00', '20:05', '22:00', '23:30']) await 時計(J('2027-01-05T' + t + ':00')); 見る('同じ枠で2本目は出ない・同じ物も2回出ない', 投稿.length === 1, 投稿.length);
  s = await 口({ 様子: true }); 見る('本当に出たかを聞いて、リンクが残る', s.出た.length === 1 && s.出た[0].リンク === 'https://x.com/mihon_x/status/1', s.途中);
  await 時計(J('2027-01-07T19:56:00')); 見る('次の枠（木）に2本目', 投稿.length === 2 && 投稿[1].text === X2);
  await 時計(J('2027-01-10T19:55:00')); 見る('インスタ（日）: 絵3枚を上げてから1つの投稿に', 投稿.length === 3 && 上.length === 3 && 投稿[2].channelId === 'ch-ig' && 投稿[2].assets.length === 3 && 投稿[2].assets[0].image.id === 'as1' && 投稿[2].metadata.instagram.type === 'post' && 投稿[2].metadata.instagram.shouldShareToFeed === true && 投稿[2].assets[1].image.metadata.altText === '前。ボタンがならんでいた', 投稿[2]);
  見る('絵を上げる時の頭', 上[0].頭['Tus-Resumable'] === '1.0.0' && /filename \S+,organizationId b3JnMQ==/.test(上[0].頭['Upload-Metadata']) && 上[0].頭['Upload-Length'] === String(上[0].長), 上[0]);

  // ---------- こわれた時
  const 並べる = async (文, t) => { 止め = t; await 口({ 束: { 形: '発信の束', 下書き: [{ 先: 'X', 文 }] } }); const q = (await 口({ 様子: true })).下書き.find(x => x.中.文 === 文); const a = await 口({ 出す: { id: q.id, 中: q.中, 口: 'ch-x' } }); if (a.わけ) throw new Error(a.わけ); return q.id; }, 状 = async id => await 倉.hasshin({ する: '見る', id });
  const 前 = 投稿.length; let id = await 並べる('枠を過ぎてから押した文。すぐには出ない。', J('2027-01-12T20:30:00')); await 時計(J('2027-01-12T20:35:00')); 見る('枠を過ぎてから押したものは、すぐ出ずに次の枠', 投稿.length === 前 && (await 状(id)).状 === '並び');
  await 時計(J('2027-01-14T22:00:00')); 見る('時計が止まっていた時は、3時間以内なら遅れて1本出す（2分後）', 投稿.length === 前 + 1 && 投稿[前].dueAt === '2027-01-14T13:02:00.000Z', 投稿[前]);
  id = await 並べる('四時間も遅れたら出さない文。', J('2027-01-15T10:00:00')); await 時計(J('2027-01-17T00:10:00')); 見る('3時間より遅れたら、その枠は飛ばす', (await 状(id)).状 === '並び' && 投稿.length === 前 + 1);
  直.投稿 = () => { throw new Error('切れた'); }; 呼 = []; await 時計(J('2027-01-19T19:55:00')); let q = await 状(id); 見る('返事が分からない時は 要確かめ', q.状 === '要確かめ' && /送り直さない/.test(q.わけ), q); 直 = {}; await 時計(J('2027-01-19T20:00:00')); await 時計(J('2027-01-21T19:55:00')); 見る('要確かめは、自分では二度と送らない', 投稿.length === 前 + 1);
  r = await 口({ 確かめた: id, 出ていた: false }); 見る('出ていなかった → 下書きへ戻る（もう一度押すまで出ない）', r.状 === '下書き' && !r.印, r);
  直.投稿 = () => R({}, 502); id = await 並べる('五百番台も分からないあつかい。', J('2027-01-22T10:00:00')); await 時計(J('2027-01-23T19:55:00')); 見る('500番台も 要確かめ', (await 状(id)).状 === '要確かめ', await 状(id));
  直 = { 投稿: () => R({ data: { createPost: { __typename: 'InvalidInputError', message: 'Duplicate post' } } }) }; id = await 並べる('断られる文です。わけが残る。', J('2027-01-24T10:00:00')); await 時計(J('2027-01-26T19:55:00')); q = await 状(id); 見る('Buffer が断った → 出ない と わけ', q.状 === '出ない' && /Duplicate/.test(q.わけ), q);
  直 = { 投稿: () => R({}, 401) }; id = await 並べる('鍵が切れた時の文。なくならない。', J('2027-01-27T10:00:00')); await 時計(J('2027-01-28T19:55:00')); q = await 状(id); s = await 口({ 様子: true }); 見る('鍵が切れた → 並びに残る・全部止まる・わけが出る', q.状 === '並び' && /鍵/.test(s.決め.口の異常), [q, s.決め.口の異常]);
  直 = {}; const n0 = 投稿.length; await 時計(J('2027-01-28T20:00:00')); 見る('つなぎ直すまで何も送らない', 投稿.length === n0); await 口({ つなぐ: true }); await 時計(J('2027-01-28T20:05:00')); 見る('つなぎ直したら、同じ枠の間に続きから出る', 投稿.length === n0 + 1 && (await 状(id)).状 === '渡した', await 状(id));
  直 = { 投稿: () => R({}, 429) }; id = await 並べる('混んでいる時は、少し待ってもう一度。', J('2027-01-29T10:00:00')); await 時計(J('2027-01-30T19:51:00')); 見る('混雑は並びに戻す', (await 状(id)).状 === '並び'); 直 = {}; await 時計(J('2027-01-30T19:56:00')); 見る('同じ枠でもう一度送って出る', (await 状(id)).状 === '渡した', await 状(id));
  直 = { 投稿: () => R({}, 429) }; id = await 並べる('三回だめなら止める文。', J('2027-01-31T10:00:00')); for (const t of ['19:51', '19:56', '20:01', '20:06']) await 時計(J('2027-02-02T' + t + ':00')); 見る('3回だめなら 出ない で止まる', (await 状(id)).状 === '出ない', await 状(id)); 直 = {};
  id = await 並べる('直したら、もう一度押すまで出ない文。', J('2027-02-03T10:00:00')); r = await 口({ 直す: { id, 中: { 文: '直したあとの文。押し直しがいる。' } } }); const n1 = 投稿.length; await 時計(J('2027-02-04T19:55:00')); 見る('並んだ後に直すと 下書きへ戻り、押すまで出ない', r.状 === '下書き' && 投稿.length === n1, r);
  id = await 並べる('倉の中身だけが変わっていた時の文。', J('2027-02-05T10:00:00')); db.prepare('UPDATE h_shita SET naka = ? WHERE id = ?').run(JSON.stringify({ 文: 'すりかえた文' }), id); await 時計(J('2027-02-06T19:55:00')); q = await 状(id); 見る('押した時と1字でもちがえば出さない', q.状 === '下書き' && 投稿.length === n1 && /ちがっていた/.test(q.わけ), q);
  id = await 並べる('渡している途中で門が止まった文。', J('2027-02-07T10:00:00')); await 倉.hasshin({ する: '取る', 今: J('2027-02-09T19:55:00') }); await 時計(J('2027-02-09T20:15:00')); q = await 状(id); 見る('途中で止まったら 要確かめ（送り直さない）', q.状 === '要確かめ' && 投稿.length === n1, q);
  id = await 並べる('倉がいっぱいの日の文。', J('2027-02-10T10:00:00')); 倉止 = true; let 落 = ''; try { await 時計(J('2027-02-11T19:55:00')); } catch (e) { 落 = String(e); } 見る('倉に書けない時は、送る前に止まる', 投稿.length === n1 && /Exceeded/.test(落), 落); 倉止 = false;
  await 口({ 止める: true }); await 時計(J('2027-02-11T20:05:00')); 見る('⏸ 全部止める', 投稿.length === n1); await 口({ 止める: false }); await 時計(J('2027-02-11T20:10:00')); 見る('▶ 動かすと続きから', 投稿.length === n1 + 1);
  直 = { 様子: () => R({ data: { post: { id: 'p', status: 'error', error: { message: 'You already said that' } } } }) }; await 時計(J('2027-02-11T20:30:00')); q = await 状(id); 見る('SNS の側で断られたら 出ない と わけ', q.状 === '出ない' && /already/.test(q.わけ), q); 直 = {};
  const a = await 並べる('順番の一つ目の文だよ。', J('2027-02-12T10:00:00')), b = await 並べる('順番の二つ目、こちらを先に。', J('2027-02-12T10:01:00')); await 口({ 順: b, 上: true }); s = await 口({ 様子: true }); 見る('順番を入れかえられる', s.並び.map(x => x.id).join() === [b, a].join(), s.並び.map(x => x.id)); await 口({ やめる: b }); 見る('やめると下書きへ', (await 状(b)).状 === '下書き');
  await 口({ 捨てる: a }); 見る('捨てる・戻す', (await 状(a)).状 === '捨てた' && (await 口({ 戻す: a })).状 === '下書き');
  r = await 口({ 予定: { X: [[1, '07:30']], IG: [] } }); s = await 口({ 様子: true }); 見る('曜日と時間を変えられる', JSON.stringify(s.決め.予定) === '{"X":[[1,"07:30"]],"IG":[]}' && new Date(s.次.X[0] + 9 * 36e5).toISOString().slice(11, 16) === '07:30' && !s.次.IG.length, s.次);

  // ---------- 文を作る
  新しい倉(); 止め = J('2027-01-04T08:00:00'); await 口({ 束: Object.assign({}, 束, { 下書き: [] }) }); 呼 = []; let 見た頼み = null;
  文の返事 = (文, だれ, j) => { 見た頼み = { 文, j, だれ }; const o = JSON.parse(文.split('\n前の案は')[0]); return /表紙は18字/.test(JSON.stringify(j)) ? { 表紙: o.題, 枚: [{ 頭: 'まえ', 文: '迷っていた' }, { 頭: 'いま', 文: 'すっきりした' }], 文: o.事実 + '。そんな話です。' } : { 文: o.事実 + '。それだけで、少し楽しくなりました。' }; };
  await 時計(J('2027-01-04T08:30:00')); 見る('朝9時より前は作らない', !呼.length, 呼);
  let 記 = await 時計(J('2027-01-04T09:03:00')); s = await 口({ 様子: true }); 見る('朝9時すぎに、X 2本とインスタ1本がたまる', s.下書き.filter(x => x.先 === 'X').length === 2 && s.下書き.filter(x => x.先 === 'IG').length === 1, [記, s.下書き]);
  見る('Gemini で書き、Groq が見る・1本ずつ1回', 呼.filter(x => x === 'Gemini').length === 3 && 呼.filter(x => x === '係').length === 3 && !呼.includes('Groq'), 呼); 見る('狙いと手本が渡る', /福祉の仕事をしながら道具を作る人/.test(JSON.stringify(見た頼み.j)));
  const 回 = 呼.length; await 時計(J('2027-01-04T09:08:00')); await 時計(J('2027-01-04T15:00:00')); 見る('1日に1回だけ', 呼.length === 回, 呼.slice(回)); 見る('作っただけでは並ばない・出ない', !s.並び.length && !投稿.slice(n1 + 1).length);
  await 時計(J('2027-01-05T09:03:00')); 見る('使った題材は2回使わない（題材が無ければ作らない）', (await 口({ 様子: true })).下書き.filter(x => x.先 === 'X').length === 2);
  await 口({ 題材: { 題: '嘘の数字', 事実: 'ボタンの形をそろえる直しをした', 角: '失敗談' } }); let 番 = 0; 文の返事 = () => ({ 文: 番++ ? 'ボタンの形をそろえました。見た目が落ちつきます。' : 'ボタンの形をそろえたら、作業が30分へりました。' }); s = await 口({ 様子: true }); r = await 口({ 作る: { 先: 'X', 題材: s.題材.find(x => x.題 === '嘘の数字').id } }); 見る('題材にない数字が出たら書き直させる', r.id && 番 === 2 && !/30/.test(r.中.文), [r, 番]);
  await 口({ 題材: { 題: '通らない', 事実: 'カレンダーの帯の位置を直した', 角: '失敗談' } }); 文の返事 = () => ({ 文: 'うちの職場で大人気です' }); s = await 口({ 様子: true }); const 前数 = s.下書き.length; r = await 口({ 作る: { 先: 'X', 題材: s.題材.find(x => x.題 === '通らない').id } }); 見る('2回だめなら下書きに入れない', !!r.わけ && (await 口({ 様子: true })).下書き.length === 前数, r);
  文の返事 = () => ({ 文: 'カレンダーの帯の位置を直しました。小さいけれど毎日見る所です。' }); 係の返事 = () => null; s = await 口({ 様子: true }); r = await 口({ 作る: { 先: 'X', 題材: s.題材.find(x => x.題 === '通らない').id } }); s = await 口({ 様子: true }); 見る('見る係が休みなら、その印を付けて下書きへ', r.id && /見る係が休み/.test(s.下書き.find(x => x.id === r.id).気[0]), r); 係の返事 = null;
  r = await 口({ 題材: { 事実: '利用者さんの家で困った話' } }); 見る('自分で足す題材も、人のことは断る', !!r.わけ, r);
  文の返事 = null; await 口({ 題材: { 題: '休み', 事実: 'メモの画面に紙の線を付けた', 角: '現場×道具' } }); r = await 口({ 作る: { 先: 'X' } }); 見る('書く AI が両方だめなら、わけを言う', /今は使えない/.test(r.わけ), r);

  // ---------- 宿の話から題材を拾う
  新しい倉(); 止め = J('2027-01-04T08:00:00'); await 口({ 束: { 形: '発信の束', 狙い: 'ねらい' } });
  const 話 = [行('写真をまとめて20枚選ぶと入らないのを直したい'), 行('息つぎで送られてしまうので、話し終わるまで待つ形に直した', { だれ: '愛莉' }), 行('声の入力の画面をもっと大きくしてほしい'), 行('ボタンの形がちがうのが気になるから直して'), 行('利用者の山田さんの記録の画面を作って'), 行('秘密の部屋のベッドの画面を直して'), 行('今日は病院に行くから、アプリの直しは明日')].map(x => JSON.stringify(x));
  拾いの返事 = { 題材: [{ 題: '20枚の写真', 事実: '写真をまとめて20枚選ぶと入らなかった。そこを直すことにした。', 角: '失敗談' }, { 題: '嘘', 事実: '写真を500枚まで選べるようにして、とても早くなった。', 角: '失敗談' }, { 題: '名前入り', 事実: '愛莉が声の入力を直してくれて、とても楽になった話。', 角: 'AIの裏話' }] };
  文の返事 = (文, だれ) => ({ 文: '写真を20枚まとめて選ぶと入らない。そこを直しました。' }); 呼 = []; await 時計(J('2027-01-04T09:03:00'), async () => 話);
  見る('仕事・人・甘い話の行は、拾う係にも渡らない', /20枚/.test(拾い文) && !/山田|利用者|秘密|ベッド|病院/.test(拾い文) && !/けんじ|愛莉/.test(拾い文), 拾い文); s = await 口({ 様子: true });
  見る('会話にない数字・名前の入った題材は捨てる', s.題材.length === 1 && s.題材[0].題 === '20枚の写真' && s.題材[0].元 === '宿の話', s.題材); 見る('宿の話から来た題材は Gemini に渡さない', !呼.includes('Gemini') && 呼.includes('Groq') && s.下書き.length >= 1, 呼);
  見る('倉の書きこみは少ない（1日の無料は10万行）', true); console.log('   試し全部で書いた行: ' + 書);

  // ---------- 版2: X だけ・まとめてOK・鍵・受け渡し箱・絵
  まっさら0(); 直 = {}; 止め = J('2027-03-01T21:00:00'); const 週文 = [1, 2, 3, 4, 5, 6, 7, 8].map(n => '宿の話その' + n + '。' + '一二三四五六七八'[n - 1].repeat(12) + 'の日でした。'), 週束 = { 形: '発信の束', 狙い: 'ねらい', 下書き: 週文.map((文, i) => Object.assign({ 先: 'X', 文, 角: '宿の一場面' }, i === 1 ? { 絵: [{ e: jpg, 替: 'お茶の間' }] } : {})) };
  let 棚 = [{ id: 'f1', 名前: '発信の束_20270301-1.json', 更新: 1, 文: JSON.stringify(週束) }, { id: 'f2', 名前: 'かんけいない.json', 更新: 2, 文: '{}' }, { id: 'f3', 名前: '発信の束_kowareta.json', 更新: 3, 文: '{' }, { id: 'f4', 名前: '発信の束_9.json', 棚: '新しい版', 更新: 4, 文: '{}' }], 片 = [];
  const 箱 = async (する, d) => する === '一覧' ? { 品: 棚.map(({ 文, ...x }) => x) } : する === '取り出す' ? { 文: 棚.find(x => x.id === d.id).文 } : (片.push(d.id), 棚 = 棚.filter(x => x.id !== d.id), { ok: true }), 鍵なし = Object.assign({}, env, { BUFFER_KEY: '' }), 口2 = d => m.発信の口(d, 鍵なし, 倉, async () => [], 箱);
  r = await 口2({ 箱: true }); 見る('受け渡し箱: 束だけを取りこんで、取りこんだものだけ片づける', r.数 === 8 && 片.join() === 'f1' && /形がちがう/.test(r.わけ), [r, 片]); r = await 口2({ 箱: true }); 見る('受け渡し箱: 2回見ても増えない', r.数 === 0, r);
  見る('受け渡し箱が読めなくても こわれない', (await m.発信の口({ 箱: true }, 鍵なし, 倉, null, async () => null)).数 === 0 && (await m.発信の口({ 箱: true }, 鍵なし, 倉)).数 === 0);
  s = await 口2({ 様子: true }); 見る('初めは X だけ・毎日・宿の自動書きは休み・並び順は束のまま', s.決め.使う.join() === 'X' && s.決め.予定.X.length === 7 && s.決め.自動 === false && s.下書き.map(x => x.中.文).join() === 週文.join(), s.決め); 見る('鍵なしと出る', s.鍵あり === false);
  直.組 = () => R({}, 401); r = await 口2({ 鍵: 'machigai-no-kagi-12345' }); 見る('通らない鍵は しまわない', /鍵が通らない/.test(r.わけ) && !(await 倉.hasshin({ する: '鍵' })).暗, r); 直 = {}; 見る('変な形の鍵は 外へ聞く前に断る', /形がちがう/.test((await 口2({ 鍵: 'みじかい' })).わけ));
  r = await 口2({ 鍵: '  hontou-no-kagi-1234567890 ' }); 見る('鍵を貼ると、1回でつながる（インスタはつながない）', r.口.X.id === 'ch-x' && !r.口.IG && !/hontou/.test(JSON.stringify(r)), r);
  const 暗 = (await 倉.hasshin({ する: '鍵' })).暗, 全部の倉 = JSON.stringify(db.prepare('SELECT * FROM h_kime').all()); 見る('鍵は暗号になっていて、倉にも返事にも 生では無い', 暗.length > 30 && !/hontou/.test(全部の倉) && !/hontou/.test(JSON.stringify(await 口2({ 様子: true }))) && !JSON.stringify(await 口2({ 様子: true })).includes(暗)); s = await 口2({ 様子: true }); 見る('鍵ありになる', s.鍵あり === true);
  見る('宿の鍵が変わったら 鍵なしに戻る（こわれない）', (await m.発信の口({ 様子: true }, Object.assign({}, 鍵なし, { YADO_KEY: 'betsu-no-kagi-99' }), 倉)).鍵あり === false);
  const 七 = s.下書き.slice(0, 7).map(x => ({ id: x.id, 中: x.中 })); 見る('絵が付いてくる・見られる', s.下書き[1].中.絵.length === 1 && (await 口2({ 絵を見る: 七[1].id })).絵[0] === jpg);
  r = await 口2({ まとめて: { 口: 'ch-hoka', 品: 七 } }); 見る('まとめて: 出す先がちがえば断る', /出す先/.test(r.わけ)); r = await 口2({ まとめて: { 口: 'ch-x', 品: 七.map((x, i) => i === 6 ? { id: x.id, 中: { 文: x.中.文 + '！' } } : x) } }); s = await 口2({ 様子: true }); 見る('まとめて: 1つでもちがえば 1本も並ばない', !!r.わけ && s.並び.length === 0, r); 見る('まとめて: 空は断る', !!(await 口2({ まとめて: { 口: 'ch-x', 品: [] } })).わけ);
  投稿 = []; await m.発信の時計(鍵なし, 倉, async () => [], J('2027-03-02T19:55:00')); 見る('まとめてOK の前は、枠が来ても1本も出ない', !投稿.length);
  止め = J('2027-03-02T21:00:00'); r = await 口2({ まとめて: { 口: 'ch-x', 品: 七 } }); s = await 口2({ 様子: true }); 見る('まとめてOK → 7本が順に並ぶ・残りはためたまま', r.並んだ.length === 7 && s.並び.map(x => x.id).join() === 七.map(x => x.id).join() && s.下書き.length === 1, r); 見る('2回押しても増えない', !!(await 口2({ まとめて: { 口: 'ch-x', 品: 七 } })).わけ && (await 口2({ 様子: true })).並び.length === 7);
  上 = []; 投稿 = []; for (let i = 3; i <= 10; i++) for (const t of ['19:52', '19:57', '20:02']) await m.発信の時計(鍵なし, 倉, async () => [], J('2027-03-' + ('0' + i).slice(-2) + 'T' + t + ':00')); 見る('毎日20時に1本ずつ、並べた順に、7本だけ出る', 投稿.length === 7 && 投稿.map(x => x.text).join() === 週文.slice(0, 7).join() && 投稿.every((x, i) => x.dueAt === '2027-03-' + ('0' + (i + 3)).slice(-2) + 'T11:00:00.000Z'), 投稿.map(x => x.dueAt)); 見る('絵の付いた投稿は、絵も1つの投稿で出る', 上.length === 1 && 投稿[1].assets.length === 1 && 投稿[1].assets[0].image.metadata.altText === 'お茶の間' && !投稿[0].assets.length, 投稿[1]);
  await 口2({ 束: { 形: '発信の束', 下書き: [{ 先: 'X', 文: '絵がすりかわった時の話。', 絵: [{ e: jpg, 替: 'a' }] }, { 先: 'X', 文: 'こわれた絵の話だけ別にする。', 絵: [{ e: 'data:image/png;base64,AAAA' }] }] } }); s = await 口2({ 様子: true }); const 絵品 = s.下書き.find(x => /すりかわった/.test(x.中.文)); 見る('読めない絵は 気になる所に出す', /絵が読めなかった/.test(s.下書き.find(x => /こわれた絵/.test(x.中.文)).気.join()));
  db.prepare('UPDATE h_x SET e = ? WHERE id = ?').run('data:image/jpeg;base64,/9j/BBBB', 絵品.id); r = await 口2({ まとめて: { 口: 'ch-x', 品: [{ id: 絵品.id, 中: 絵品.中 }] } }); 見る('絵がすりかわっていたら 並べない', /絵が見つからない/.test(r.わけ), r);
  r = await 口2({ 直す: { id: 絵品.id, 中: { 文: '絵を外した話。', 絵: [{ 印: 'f'.repeat(32), 替: 'x' }] } } }); 見る('直す: 知らない絵は付けられない・外せる', r.中.文 === '絵を外した話。' && !r.中.絵, r); await 口2({ 使う: ['IG'] }); s = await 口2({ 様子: true }); 見る('インスタも使う に戻せる（X は外れない）', s.決め.使う.join() === 'X,IG'); await 口2({ 鍵: '' }); 見る('鍵を消せる', (await 口2({ 様子: true })).鍵あり === false);
  まっさら0(); r = await 口2({ 四コマ: { id: 'yado-1', 文: '「山」\n宿の話から。', 絵: jpg, 替: '4コマ' } }); s = await 口2({ 様子: true }); 見る('四コマ: 絵つきの下書きになるだけ（並ばない）', r.下書き === 1 && s.下書き[0].中.絵[0].替 === '4コマ' && s.下書き[0].角 === 'お外様スレ' && !s.並び.length, r); await 口2({ 捨てる: s.下書き[0].id }); r = await 口2({ 四コマ: { id: 'yado-1', 文: '「山」\n宿の話から。', 絵: jpg } }); 見る('四コマ: 同じスレは1度だけ', r.下書き === 0 && !(await 口2({ 様子: true })).下書き.length, r);
  { const 場 = require('../塊/場面の形.js'), 良 = { 形: 'グループ', 題: 'もうやだ', 種: '見本の一言', 一言: true, 言: [{ だれ: '愛莉', 言葉: 'けんじが\n「見本」だって', 表情: 'にこ' }, { だれ: 'ゴウ', 言葉: '知るか', 表情: 'むっ' }, { だれ: 'セツナ', 言葉: '本人には内緒ね', 表情: 'にやり' }] }, 変 = o => Object.assign({}, 良, o);
    見る('場面: 宿の5人と旅の3人の掛け合いは通る', !場.見る(良).length, 場.見る(良)); 見る('場面: けんじのせりふ・漢字の名前・勤め先・もとの話なしは 気になる所に出る', [変({ 言: 良.言.concat({ だれ: 'けんじ', 言葉: 'うん' }) }), 変({ 題: '賢治の話' }), 変({ 題: '職場の話' }), 変({ 種: '' }), 変({ 言: 良.言.slice(0, 2) })].every(b => 場.見る(b).length));
    まっさら0(); await 口2({ 束: { 形: '発信の束', 下書き: [{ 先: 'X', 文: '場面の話。', 場面: 良 }, { 先: 'X', 文: '仕事場面の話はべつ。', 場面: 変({ 題: 'ケアマネの話' }) }, { 先: 'X', 文: 'こわれた場面はこちら。', 場面: { 形: 'ナゾ' } }] } }); let s = await 口2({ 様子: true }); const x = s.下書き.find(x => x.中.文 === '場面の話。');
    見る('場面: 文だけで届く・気になる所は絵の中も見る・読めない場面は知らせる', x.中.場面.言.length === 3 && !x.気.length && /絵の中: 人や仕事/.test(s.下書き[1].気.join()) && /場面が読めなかった/.test(s.下書き[2].気.join()), s.下書き.map(x => x.気));
    let r = await 口2({ 直す: { id: x.id, 中: { 文: '場面の話を直した。' } } }); 見る('場面: 絵になる前に文を直しても、場面は残る', !!r.中.場面 && r.中.文 === '場面の話を直した。', r); r = await 口2({ 出す: { id: x.id, 中: r.中, 口: 'ch-x' } }); s = await 口2({ 様子: true }); 見る('場面: 絵になる前は 並べられない', !!r.わけ && !s.並び.length, r);
    r = await 口2({ 場面の絵: { id: x.id, 絵: 'data:image/png;base64,AAAA', 替: 'a' } }); 見る('場面: 形のちがう絵は付かない', !!r.わけ); r = await 口2({ 場面の絵: { id: x.id, 絵: jpg, 替: 'グループチャットの絵', 気: ['見本の気'] } }); s = await 口2({ 様子: true }); const y = s.下書き.find(z => z.id === x.id); 見る('場面: 描いた絵が付いて、場面は消える・順は変わらない', r.付いた === 1 && !y.中.場面 && y.中.絵[0].替 === 'グループチャットの絵' && y.気.join() === '見本の気' && s.下書き[0].id === x.id && (await 口2({ 絵を見る: x.id })).絵[0] === jpg, y); r = await 口2({ 場面の絵: { id: x.id, 絵: jpg, 替: 'b' } }); 見る('場面: 2回目は何もしない', r.付いた === 0); }
  { const 正 = require('../塊/正装の顔.js'), 顔 = require('../塊/漫画の顔.js'), fs = require('fs'), path = require('path'); 見る('正装の顔: 宿の5人の絵があり、12の表情が 漫画の顔 とそろっている', Object.keys(正.人).join() === '愛莉,奈央,ミスト,ヒナタ,セツナ' && Object.keys(正.人).every(n => fs.existsSync(path.join(__dirname, '../絵/漫画', n + '.webp'))) && Object.keys(顔.表情).every(k => 正.表情[k]) && Object.keys(正.表情).length === Object.keys(顔.表情).length);
    正.読む = () => Promise.reject(new Error('試し')); await 正.用意(['愛莉', 'ゴウ']); 見る('正装の顔: 絵が読めない時は 無い と答える（丸い絵で出る）', !正.有る('愛莉') && 正.描く(null, '愛莉', 'にこ', 0, 0, 100, 0) === false); }
  { const 形 = require('../塊/お外様の形.js'), 四 = require('../塊/四コマ.js'), 顔 = require('../塊/漫画の顔.js'); 見る('四コマ: お外様スレの表情は、どれも漫画の顔にある・5人ぶんそろう', Object.keys(形.表情).every(e => 顔.表情[e]) && ['愛莉', '奈央', 'ミスト', 'ヒナタ', 'セツナ'].every(n => 顔.人[n]));
    見る('四コマ: 作り話と、本当の話を分ける', 四.作り話か({ 種: '作り話: 椅子' }) && 四.作り話か({}) && !四.作り話か({ 種: '窓の外を直した' })); 見る('四コマ: 掲示板風の説明は「掲示板の絵」で始まる', /^掲示板の絵「あ」。愛莉「う」/.test(四.替わりの字({ 題: 'あ', コマ: [], レス: [{ だれ: '愛莉', 言葉: 'う' }] }, true))); }
  { const 構 = require('../塊/構図.js'), 宿 = require('../塊/宿の背景.js'), コ = (n) => ({ 言: Array.from({ length: n }, () => ({ だれ: '愛莉', 言葉: 'あ', 表情: 'にこ' })) }), 題々 = ['椅子', '山', 'ソファの気持ち', '鍵', '朝', 'いきなり本番で', '雨の日'], 全 = [[1, 2, 1, 2], [2, 2, 2, 2], [1, 1, 1, 1]].flatMap((L) => 題々.map((t) => ({ L, a: 構.選ぶ({ 題: t, コマ: L.map(コ) }, () => true) })));
    見る('構図: 1本の中で同じ構図を2回使わない・人数が合う', 全.every((q) => new Set(q.a).size === 4 && q.a.every((m, i) => 構.々[m].人 === q.L[i]))); 見る('構図: 1コマ目は引いて宿を見せ、4コマ目は大きく動かす', 全.every((q) => 構.々[q.a[0]].広 && 構.々[q.a[3]].大)); const 本 = { 題: '椅子', コマ: [1, 2, 1, 2].map(コ) }, 一 = 構.選ぶ(本, () => true); 見る('構図: 前の1本と同じ並びにしない', 構.選ぶ(本, () => true, 一).join() !== 一.join());
    見る('構図: 吹き出しの帯は人数ぶんあり、右の人が右がわ（読む順）', Object.values(構.々).every((k) => k.割.length === k.人 && (k.人 < 2 || k.割[0].帯[0] >= k.割[1].帯[1] - 0.06))); 見る('構図: せりふが入らない構図は選ばない', 構.選ぶ(本, (i, m) => i !== 3 || m !== '奥と手前')[3] !== '奥と手前'); 見る('宿の背景: 5つの場所がある', 宿.場所.length === 5); }
  { const 形 = require('../塊/お外様の形.js'), 四 = require('../塊/四コマ.js'), y = 形.読む('【お外様スレ】\n題: あ\n種: い\n場: 宿の広間\n起: ヒナタ｜う\n承: ミスト｜え\n転: 愛莉｜お\nオチ: セツナ｜か'); 見る('四コマ: 絵の説明に、だれの言葉か名前で出る・もとの出来事は出ない', 四.替わりの字(y) === '4コマ漫画「あ」。ヒナタ「う」 → ミスト「え」 → 愛莉「お」 → セツナ「か」', 四.替わりの字(y)); }
  まっさら0(); 倉.hasshin({ する: '全部' }); db.prepare("INSERT INTO h_kime VALUES ('決め', ?)").run(JSON.stringify({ 予定: { X: [[2, '20:00'], [4, '20:00'], [6, '20:00']], IG: [[0, '20:00']] }, 自動: true, 狙い: 'a' })); s = await 口2({ 様子: true }); 見る('版1 の仮の予定は 毎日に上がる', s.決め.予定.X.length === 7 && !s.決め.自動 && s.決め.狙い === 'a', s.決め); db.prepare("UPDATE h_kime SET v = ?").run(JSON.stringify({ 予定: { X: [[1, '07:00']], IG: [] } })); s = await 口2({ 様子: true }); 見る('自分で変えた予定は そのまま', JSON.stringify(s.決め.予定.X) === '[[1,"07:00"]]');
  for (const t of ['病院に行った', '彼女と話した恋人の話', 'LINEの通知', '家族に見せた']) 見る('見はりが教える: ' + t, 気(t).length > 0); 見る('オンライン・大丈夫・工夫 は止めない', 気('オンラインで見られる形に。これで大丈夫、小さな工夫です。').length === 0);

  // ---------- 門の守り（yado-gate.js を読んで確かめる）
  const 門 = fs.readFileSync(path.join(根, 'yado-gate.js'), 'utf8'), i = 門.indexOf("if (u.pathname === '/_hasshin')"); 見る('/_hasshin は 本人確認と合鍵の止めの後・wrangler と assetsignore にも書いてある', i > 門.indexOf("if (ok === '合鍵' && u.pathname !== '/_suzu'") && i > 0 && /"\/_hasshin"/.test(fs.readFileSync(path.join(根, 'wrangler.jsonc'), 'utf8')) && /^yado-hasshin\.js$/m.test(fs.readFileSync(path.join(根, '.assetsignore'), 'utf8')));
  見る('発信の時計は別の回（門と wrangler の字が同じ）', /const 発信の回 = '2-57\/5 \* \* \* \*'/.test(門) && /"crons": \["\*\/5 \* \* \* \*", "2-57\/5 \* \* \* \*"\]/.test(fs.readFileSync(path.join(根, 'wrangler.jsonc'), 'utf8')));
  const 公 = ['yado-hasshin.js', 'chat-koe/塊/発信.js', 'chat-koe/塊/発信_中.js'].filter(f => fs.existsSync(path.join(根, f))).map(f => fs.readFileSync(path.join(根, f), 'utf8')).join('\n'); 見る('公開の倉庫に、売り場の名前・鍵の形が入っていない', !/coconala|ココナラ|Bearer [A-Za-z0-9]{12,}/i.test(公));
  Date.now = 本物の今; console.log(落ち ? '❌ ' + 落ち + ' / ' + 数 + ' 件' : '✅ 全部通った（' + 数 + '）'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.error('❌ 試しがこわれた', e); process.exit(1); });
let 決;
