// 外の係への頼みの箱（yado-tanomi.js）の試し（12-27）。使い方:  node chat-koe/試し/頼みの箱の試し.js
// ・門の中身は本物をそのまま動かす。にせ物は 置き場・ジェミニの返事・ドライブへ置く所（外へは1つも出ない）。頼みも作りもの
const fs = require('fs'), os = require('os'), path = require('path'), 根 = path.resolve(__dirname, '..', '..'), W = require('crypto').webcrypto;
let 落ち = 0, 数 = 0; function 見る(名, ok, 補) { 数++; if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補 === undefined ? '' : 補).slice(0, 700))); }
const b64 = u => Buffer.from(u).toString('base64');
async function 包む(公, 物) { // 骨組みの置き場の 頼み口（ひなた）と同じ包み方
  const 曲 = { name: 'ECDH', namedCurve: 'P-256' }, 一 = await W.subtle.generateKey(曲, true, ['deriveBits']), 相 = await W.subtle.importKey('raw', Buffer.from(公, 'base64'), 曲, false, []), 元 = await W.subtle.deriveBits({ name: 'ECDH', public: 相 }, 一.privateKey, 256), k = await W.subtle.importKey('raw', 元, 'HKDF', false, ['deriveKey']);
  const 鍵 = await W.subtle.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt: new Uint8Array(0), info: new TextEncoder().encode('tanomi1') }, k, { name: 'AES-GCM', length: 256 }, false, ['encrypt']), 印 = W.getRandomValues(new Uint8Array(12));
  return { 公: b64(await W.subtle.exportKey('raw', 一.publicKey)), 印: b64(印), 中: b64(await W.subtle.encrypt({ name: 'AES-GCM', iv: 印 }, 鍵, new TextEncoder().encode(JSON.stringify(物)))) };
}
(async () => {
  const 仮 = fs.mkdtempSync(path.join(os.tmpdir(), 't-')); fs.writeFileSync(path.join(仮, 'package.json'), '{"type":"module"}'); ['yado-tanomi.js', 'yado-yosoita.js', 'yado-soto.js'].forEach(f => fs.copyFileSync(path.join(根, f), path.join(仮, f))); const m = await import(path.join(仮, 'yado-tanomi.js'));
  let 非公開 = false, 渡す鍵 = '', 鍵々 = [], 先 = '', 箱 = [], 呼 = [], 渡 = [], 返 = [], 置 = [], 置けない = false, 時 = Date.parse('2026-12-28T10:00:00+09:00'), 棚 = {}; const 印 = n => String(n).repeat(40).slice(0, 40), R = (t, s = 200) => new Response(t, { status: s });
  const G = o => R(JSON.stringify({ candidates: [{ content: { parts: [{ text: typeof o === 'string' ? o : JSON.stringify(o) }] } }] }));
  globalThis.fetch = async (u, o) => { u = String(u); 呼.push(u);
    if (非公開 && /github\.com\/|raw\.githubusercontent/.test(u) && !/api\.github/.test(u)) return R('', /raw/.test(u) ? 404 : 401);
    if (/api\.github\.com/.test(u)) { 鍵々.push(o.headers.authorization); if (o.headers.authorization !== 'Bearer ためしの鍵') return R('{}', 404); if (/matching-refs\/heads\/tanomi$/.test(u)) return R(JSON.stringify(先 ? [{ ref: 'refs/heads/tanomi', object: { sha: 先 } }, { ref: 'refs/heads/tanomi2', object: { sha: 印('7') } }] : [])); if (u.endsWith('/contents/hako.json?ref=' + 先)) return R(JSON.stringify(箱)); return R('{}', 404); }
    if (/info\/refs/.test(u)) return R('001e# service=git-upload-pack\n0000' + '003f' + 印('9') + ' refs/heads/main\n' + (先 ? '003f' + 先 + ' refs/heads/tanomi\n' : '') + '0000');
    if (/raw\.githubusercontent/.test(u)) return u.includes(先) ? R(JSON.stringify(箱)) : R('', 404);
    if (/generativelanguage/.test(u)) { const j = JSON.parse(o.body); 渡.push(j.systemInstruction.parts[0].text + '\n' + j.contents[0].parts[0].text); const f = 返.length > 1 ? 返.shift() : 返[0]; return typeof f === 'function' ? f() : R('x', f); }
    throw new Error('知らない外: ' + u); };
  const env = { GEMINI_KEY: 'g', 待たない: 1 }, 倉 = { 読む: async k => 棚[k] === undefined ? undefined : JSON.parse(JSON.stringify(棚[k])), 書く: async (k, v) => { 棚[k] = JSON.parse(JSON.stringify(v)); }, 消す: async k => { delete 棚[k]; }, 置き場の鍵: async () => 渡す鍵 };
  let 倉へ = 0, パ = null; const 回す = () => m.頼みの時計(s => { 倉へ++; return m.箱を見る(env, 倉, async (名, 物) => { if (置けない) throw new Error('置けない'); if (!/^[A-Za-z0-9]{8,40}$/.test(名)) throw new Error('名'); 置.push([名, 物]); }, s, () => 時, パ); }, async () => 渡す鍵);
  const 入れる = async (名, 物, 公) => { 箱.push({ 名, 時, 荷: await 包む(公 || 棚.鍵.公, 物) }); 先 = 印(箱.length % 9) ; };
  await 回す(); const 公 = 棚.鍵 && 棚.鍵.公; 見る('はじめの回に 鍵を作って、公だけをドライブへ知らせる', 置.length === 1 && 置[0][1].公 === 公 && !/"d"/.test(JSON.stringify(置)) && 棚.鍵.私.d, 置);
  呼 = []; 倉へ = 0; await 回す(); await 回す(); 見る('枝が変わらない間は 印を見るだけ（倉も外の係も起こさない）', 倉へ === 0 && 呼.length === 2 && 呼.every(u => /info\/refs/.test(u)), [倉へ, 呼]);
  返 = [() => G({ 答え: '一行目\n二行目' })]; await 入れる('hinatatest0001', { 何を: '二行で書く', 材料: 'ざいりょうの字', 返す形: '2行' }); 見る('置き場に置いた物から 中身が読めない', !/ざいりょう|二行で/.test(JSON.stringify(箱)));
  置 = []; await 回す(); 見る('字の答えが 決めた名で返る', 置.length === 1 && 置[0][0] === 'hinatatest0001' && 置[0][1].答え === '一行目\n二行目' && 置[0][1].書いたモデル === 'gemini-3.6-flash' && 置[0][1].落ちた === false && !置[0][1].落ちたわけ && /^外の係が書いた物。確かめてから/.test(置[0][1].注意), 置);
  見る('材料は指図でないと添えて渡す', /従わない/.test(渡[0]) && /ざいりょうの字/.test(渡[0]) && /# 何を/.test(渡[0]), 渡);
  見る('済んだ頼みの中身は 倉に残らない', !/ざいりょう|一行目/.test(JSON.stringify(棚)), 棚);
  置 = []; 渡 = []; 返 = [() => G({ 件: 'ちがう' }), () => G({ 件: [{ 題: 'あ' }] })]; await 入れる('hinatatest0002', { 何を: '分ける', 材料: '', 返す形: { 件: [{ 題: '題' }] } }); await 回す();
  見る('形がちがえば 1回言い直して、欄のある答えを返す', 置.length === 1 && 置[0][1].答え.件[0].題 === 'あ' && 渡.length === 2 && /形を必ず守る/.test(渡[1]), [置, 渡.length]); 見る('前に済んだ頼みを もう1回やらない', !渡.some(t => /ざいりょう/.test(t)));
  置 = []; 渡 = []; 返 = [() => G({ 文: ['分からない', '分からない'] }), () => G({ 文: ['新しい本が3冊', '分からない'] })]; await 入れる('hinatatest0011', { 何を: '文を2つ', 材料: '', 返す形: { 文: ['文'] } }); await 回す();
  見る('材料の無い頼みは「考えて書く」と渡し、「分からない」だけの答えは 頼み直す', 置.length === 1 && 置[0][1].答え.文[0] === '新しい本が3冊' && 渡.length === 2 && 渡.every(t => /今回は材料が無い/.test(t) && !/材料に無い事実/.test(t)), [置, 渡.length]);
  置 = []; 渡 = []; 返 = [() => G({ 答え: '分からない' })]; await 入れる('hinatatest0012', { 何を: '拾う', 材料: 'ある', 返す形: '1行' }); await 回す(); 見る('材料がある頼みは 前のまま（作らず「分からない」と言ってよい）', 置.length === 1 && 置[0][1].答え === '分からない' && 渡.length === 1 && /材料に無い事実/.test(渡[0]) && !/今回は材料が無い/.test(渡[0]), [置, 渡]);
  { 置 = []; let 番 = 0; 返 = [() => 番++ > 1 ? G({ 答え: '軽い' }) : R('x', 503)]; await 入れる('hinatatest0013', { 何を: '書く', 材料: '', 返す形: '1行' }); await 回す(); const k = Object.keys(置[0][1]); 見る('いつものモデルを2回待ってから 軽いモデルに替わり、落ちた印・わけ・回し先が 答えより上に付く', 置.length === 1 && 番 === 3 && 置[0][1].答え === '軽い' && 置[0][1].落ちた === true && /lite/.test(置[0][1].書いたモデル) && /503/.test(置[0][1].落ちたわけ) && /Sonnet/.test(置[0][1].注意) && k.indexOf('注意') < k.indexOf('答え'), [番, 置]);
    置 = []; 番 = 0; 返 = [() => 番++ ? G({ 答え: 'いつもの' }) : R('x', 503)]; await 入れる('hinatatest0014', { 何を: '書く', 材料: '', 返す形: '1行' }); await 回す(); 見る('1回混んでいても、待って いつものモデルが書けたら 落ちた印は付かない', 置.length === 1 && 番 === 2 && 置[0][1].答え === 'いつもの' && 置[0][1].落ちた === false && 置[0][1].書いたモデル === 'gemini-3.6-flash', [番, 置]); }
  for (const [名, 種, 望, 日] of [['hinatatest0015', 'GenerateRequestsPerDayPerProjectPerModel-FreeTier', /^今日の無料の枠を使い切った（429。枠は 20）$/, 1], ['hinatatest0016', 'GenerateRequestsPerMinutePerProjectPerModel-FreeTier', /^1分の無料の枠が いっぱい（429。枠は 5）$/, 0]]) { // 429 は 1日の枠か 1分の枠かを言う
    置 = []; let 番 = 0; 返 = [() => 番++ > 1 ? G({ 答え: '軽い' }) : R(JSON.stringify({ error: { code: 429, details: [{ violations: [{ quotaId: 種, quotaValue: 日 ? '20' : '5' }] }, { retryDelay: '31.2s' }] } }, null, 2), 429)]; await 入れる(名, { 何を: '書く', 材料: '', 返す形: '1行' }); await 回す(); 見る('429: ' + (日 ? '1日の枠' : '1分の枠') + ' と わけに出る', 置.length === 1 && 置[0][1].落ちた && 望.test(置[0][1].落ちたわけ), 置); }
  置 = []; 渡 = []; 返 = [503]; await 入れる('hinatatest0003', { 何を: '混む', 材料: '', 返す形: '1行' }); await 回す(); 見る('混んでいる時は すぐには あきらめず、置かない', !置.length && 棚.帳.途中.hinatatest0003.回 === 1, 置); 時 += 60e3; await 回す(); 見る('間をあけてから 頼み直す', !置.length && 渡.length === 5, 渡.length); 時 += 130e3; await 回す(); 見る('2度目もだめなら「だめ」と わけを返す', 置.length === 1 && 置[0][1].だめ && /混んでいる/.test(置[0][1].わけ), 置); 時 += 200e3; const n = 渡.length; await 回す(); 見る('そのあとは 頼まない', 渡.length === n && 置.length === 1);
  置 = []; 返 = [401]; await 入れる('hinatatest0004', { 何を: '鍵', 材料: '', 返す形: '1行' }); await 回す(); 見る('待っても直らない時は すぐ「だめ」', 置.length === 1 && 置[0][1].だめ && /401/.test(置[0][1].わけ), 置);
  置 = []; const k2 = await W.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']); await 入れる('hinatatest0005', { 何を: 'x', 返す形: 'y' }, b64(await W.subtle.exportKey('raw', k2.publicKey))); await 入れる('hinatatest0006', { 何を: '', 返す形: 'y' }); await 回す(); const 五 = (置.find(x => x[0] === 'hinatatest0005') || [])[1] || {}, 六 = (置.find(x => x[0] === 'hinatatest0006') || [])[1] || {};
  見る('開けられない紙・形のちがう紙も 黙って消えない', 五.だめ && 五.公 === 公 && 六.だめ && /何を/.test(六.わけ), 置);
  置 = []; 返 = [() => G({ 答え: 'よい' })]; 置けない = true; await 入れる('hinatatest0007', { 何を: '置けない', 材料: '', 返す形: '1行' }); await 回す(); 置けない = false; const c = 渡.length; await 回す(); 見る('答えが置けなかった時は 持っておいて次の回に置く（頼み直さない）', 置.length === 1 && 置[0][1].答え === 'よい' && 渡.length === c && !棚['紙:hinatatest0007'], [置, Object.keys(棚)]);
  置 = []; 棚.帳.途中.hinatatest0008 = { 時: 時 - 900e3, 回: 2 }; await 入れる('hinatatest0008', { 何を: '落ちた', 材料: '', 返す形: '1行' }); await 回す(); 見る('途中で倉が落ちた頼みも「だめ」と返る', 置.length === 1 && /途中で止まった/.test(置[0][1].わけ), 置);
  置 = []; 棚.帳.数['2026-12-28'] = 60; await 入れる('hinatatest0009', { 何を: '多い', 材料: '', 返す形: '1行' }); const d = 渡.length; await 回す(); 見る('1日の回数を使い切ったら 頼まずに わけを返す', 置.length === 1 && /使い切った/.test(置[0][1].わけ) && 渡.length === d, 置);
  置 = []; 箱.push({ 名: '../x', 時, 荷: {} }, { 名: 'hinatatest0010', 時: 時 - 3 * 864e5, 荷: {} }); 先 = 印('8'); await 回す(); 見る('名のおかしい物・古い物は さわらない', !置.length, 置);
  { // 置き場が非公開になった時（12-27）: 鍵があれば同じように届く。無ければ 何も起こさず、公開に戻れば 自分で戻る
    m.覚えを消す(); delete 棚.帳.数['2026-12-28']; 置 = []; 返 = [() => G({ 答え: '非公開でも' })]; 非公開 = true; 渡す鍵 = 'ためしの鍵'; await 入れる('hinatatest0090', { 何を: '書く', 材料: '', 返す形: '1行' }); await 回す(); 見る('非公開でも、鍵で読めれば 頼みが届いて答えが返る', 置.length === 1 && 置[0][1].答え === '非公開でも', 置);
    呼 = []; 倉へ = 0; await 回す(); 見る('非公開で枝が変わらない間は、印を1回見るだけ', 倉へ === 0 && 呼.length === 1 && /matching-refs/.test(呼[0]), 呼);
    見る('鍵は 答えにも倉にも 残らない', !/ためしの鍵/.test(JSON.stringify([置, 棚])));
    置 = []; 渡す鍵 = ''; await 入れる('hinatatest0091', { 何を: '書く', 材料: '', 返す形: '1行' }); const e1 = await 回す().then(() => '', e => String(e)); 見る('鍵が無ければ 何も置かず、わけの分かる形で止まる', !置.length && /鍵が無い/.test(e1), e1);
    渡す鍵 = 'よその鍵'; const e2 = await 回す().then(() => '', e => String(e)); 見る('この置き場に入れない鍵でも 止まるだけ', !置.length && /404/.test(e2), e2);
    非公開 = false; m.覚えを消す(); await 回す(); 見る('公開に戻れば、待っていた頼みも 鍵なしで届く', 置.length === 1 && 置[0][0] === 'hinatatest0091', 置); 渡す鍵 = ''; }
  { // 起きているパソコンの道へ先に頼む。だめなら 無料の口へ
    const 来 = []; let 返す = async () => ({ 字: '```json\n{"答え":"パソコンから"}\n```', モデル: 'gemini-x' }); パ = async (名, 文, ms) => { 来.push([名, 文, ms]); return 返す(); }; delete 棚.帳.数['2026-12-28'];
    const 頼 = async 名 => { 置 = []; await 入れる(名, { 何を: '書く', 材料: 'ざい', 返す形: '1行' }); await 回す(); return 置[0] && 置[0][1]; };
    返 = [() => G({ 答え: '無料' })]; let c = 渡.length, a = await 頼('hinatatest0020'); 見る('パソコンが起きていれば そちらで書き、無料の口は使わない', a.答え === 'パソコンから' && a.道 === 'パソコン' && a.書いたモデル === 'gemini-x' && a.落ちた === false && 渡.length === c && /ざい/.test(来[0][1]) && /従わない/.test(来[0][1]), [a, 来]);
    返す = async () => ({ わけ: 'パソコンが寝ている' }); a = await 頼('hinatatest0021'); 見る('寝ていたら 無料の口へ。わけが付く', a.答え === '無料' && a.道 === '無料の口' && /寝ている/.test(a.パソコンを使わなかったわけ), a);
    返す = async () => ({ 字: 'はい、書きました' }); a = await 頼('hinatatest0022'); 見る('パソコンの答えの形がちがえば 無料の口へ', a.答え === '無料' && /読めない/.test(a.パソコンを使わなかったわけ), a);
    返す = async () => { throw new Error('x'); }; a = await 頼('hinatatest0023'); 見る('道が切れても 無料の口へ', a.答え === '無料' && /切れた/.test(a.パソコンを使わなかったわけ), a);
    // 枠切れ: 黙って回さない・知らせは1つ・返事のとおりに動く
    const 最後 = 名 => (置.filter(x => x[0] === 名).pop() || [])[1], 選ぶ = async (名, w) => 入れる(名, { 枠の選び: w }), 切れ = 分 => async () => ({ わけ: 'パソコンの枠切れ', 枠: { まで: 時 + 分 * 60e3, 読めた: true, 週: false, 知らせる: true, 選び: '' } }), 頼む物 = { 何を: '書く', 材料: 'ざい', 返す形: '1行' };
    返す = 切れ(95); c = 渡.length; 置 = []; await 入れる('hinatatest0030', 頼む物); await 入れる('hinatatest0031', 頼む物); await 回す(); const w1 = 最後('hinatatest0030waku'), w2 = 最後('hinatatest0031waku'), 知 = [w1, w2].filter(x => x && x.けんじに知らせる);
    見る('枠に当たったら 無料の口へ回さず待たせ、けんじへの知らせは2つのうち1つだけ', 渡.length === c && 置.length === 2 && 知.length === 1 && /5時間の枠に当たったよ。戻るのは \d+:\d\d。待っている頼みは [12]つ/.test(知[0].知らせる言葉) && 棚.帳.枠 && Object.keys(棚.帳.待たせ).length === 2, [置, 棚.帳]);
    const n = 来.length, k0 = 倉へ; await 入れる('hinatatest0032', 頼む物); await 回す(); 見る('枠切れの間に来た頼みは 呼びに行かずに待たせ、もう知らせない', 来.length === n && 最後('hinatatest0032waku').けんじに知らせる === false && 渡.length === c, 置);
    const k1 = 倉へ; await 回す(); await 回す(); 見る('待っている間は 倉を起こさない', 倉へ === k1, [k0, k1, 倉へ]);
    返す = async () => ({ 字: '受けた' }); await 選ぶ('hinataerabi001', '無料'); await 回す(); await 回す(); await 回す(); 見る('「無料」の返事で、待っていた3つが 無料の道で返る。返事はパソコンにも伝わる', ['hinatatest0030', 'hinatatest0031', 'hinatatest0032'].every(x => (最後(x) || {}).答え === '無料' && 最後(x).道 === '無料の口') && 来.some(x => x[1] === '枠の選び:無料') && !Object.keys(棚.帳.待たせ).length, [置.slice(-5), 来.slice(-2)]);
    時 += 96 * 60e3; 返す = 切れ(200); await 入れる('hinatatest0033', 頼む物); await 回す(); 見る('次の枠切れでは また1回だけ知らせる', 最後('hinatatest0033waku').けんじに知らせる === true, 置); 返す = async () => ({ 字: '受けた' }); await 選ぶ('hinataerabi002', 'Sonnet'); await 回す(); await 回す(); 見る('「Sonnet」の返事で、作業係へ回すように返る（ひなたの答えは作らない）', 最後('hinatatest0033').Sonnetへ === true && 最後('hinatatest0033').だめ === true, 置.slice(-2));
    時 += 201 * 60e3; 返す = 切れ(60); await 入れる('hinatatest0034', 頼む物); await 回す(); 返す = async () => ({ 字: '受けた' }); await 選ぶ('hinataerabi003', '待つ'); await 回す(); await 回す(); 見る('「待つ」の返事なら 戻るまで そのまま', !最後('hinatatest0034') && 棚.帳.待たせ.hinatatest0034, 置.slice(-2));
    時 += 61 * 60e3; m.覚えを消す(); c = 渡.length; 返す = async () => ({ わけ: 'パソコンが寝ている' }); await 回す(); 見る('戻っても パソコンが寝ていれば、無料の口へ回さず 起きるまで待つ', !最後('hinatatest0034') && 渡.length === c && 棚.帳.待たせ.hinatatest0034.次 > 時, 棚.帳); 時 += 11 * 60e3; m.覚えを消す(); 返す = async () => ({ 字: '{"答え":"パソコンから"}', モデル: 'x' }); await 回す(); 見る('起きたら 自分で続きをやって返す', 最後('hinatatest0034').答え === 'パソコンから', 置.slice(-1));
    置 = []; await 選ぶ('hinataerabi004', '無料'); await 回す(); 見る('枠切れでない時の返事は わけを返す', /もう戻った/.test(最後('hinataerabi004').わけ), 置);
    返す = 切れ(6e3); await 入れる('hinatatest0035', 頼む物); await 回す(); 時 += 48.1 * 36e5; m.覚えを消す(); await 入れる('hinatatest0036', 頼む物); await 回す(); 見る('2日待っても戻らなければ「だめ」と返る（黙って消えない）', /2日/.test((最後('hinatatest0035') || {}).わけ), 置.slice(-3));
    パ = null; 時 = Date.parse('2026-12-28T10:00:00+09:00'); 棚.帳.数['2026-12-28'] = 60;
  }
  const 門 = fs.readFileSync(path.join(根, 'yado-gate.js'), 'utf8'), i = 門.indexOf('ev.cron === 頼みの回'); 見る('1分の回は ほかの時計より先に分かれて、そこで終わる・wrangler と字が同じ・頁に出さない', i > 0 && i < 門.indexOf('ev.cron === 発信の回') && /頼みの回\) \{[^\n]{0,200}return; \}/.test(門) && fs.readFileSync(path.join(根, 'wrangler.jsonc'), 'utf8').includes('"' + m.頼みの回 + '"]') && /^yado-tanomi\.js$/m.test(fs.readFileSync(path.join(根, '.assetsignore'), 'utf8')));
  console.log(落ち ? '❌ 落ちた ' + 落ち + ' 件' : '✅ 全 ' + 数 + ' 件 通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.error('まちがい', e); process.exit(1); });
