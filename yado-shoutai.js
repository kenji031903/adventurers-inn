// 招待したAI（門の /_shoutai）2026-12-23 セツナ。けんじ「チャット欄にどんどんほかのAIを招待していきたい」「無料の子だけでいい」
// ・呼べるのは、今ある鍵と無料の枠で動く子だけ。Cloudflare の中で動く子（env.AI）と、Groq で動く子（GROQ_KEY）。有料の型・課金の設定は使わない
// ・お金と声の守り: Cloudflare の無料の分は 1日1万ニューロン（日本の朝9時に戻る）で、声を字にする予備・絵と同じ財布。
//   絵と招待を合わせて 6,000 まで（絵の倉の 枠 で一緒に数える）。招待はそのうち 3,000 まで。残り 4,000（声で約85分）には触らない
//   Groq の子は 1日 80 回まで（無料の上限は型ごとに1日100回）。どれも超えたら「きょうはここまで」で止まるだけ
// ・円卓（12-23 20:09 けんじ「渡す渡す」）: 議題と、その会議の けんじの言葉・ほかの子の意見（多くて30行・3000字）。人のことらしい言葉が1つでもあれば 何も渡さず、その回は休み
// ・渡すのは、画面が送ってきた その部屋の会話だけ（多くて10行・3000字）。けんじの名前は「主さん」に替える。仕事の人のことらしい言葉があれば送らない
// ・招待した子は文を返すだけ。道具・記録・宿の道は渡していない（返事の中に何が書いてあっても、ここでは文として返すだけ）
// ・送った文が学習に使われるか（2026-12-23 に公式の頁で確認）: Cloudflare Workers AI は使わない（workers-ai/platform/privacy）。Groq も使わない（Services Agreement 4.2。不具合や悪用の調べで30日まで残ることはある: docs/your-data）
export const 招待の上限 = 3000, 共の上限 = 6000, Groqの日の上限 = 80;
// 12-23 18:22 に 本物の8人へ同じ6つの問いを出して選んだ（作り物の問いだけ）。Kimi は無料では呼べず（11-20 に終わった型）、GLM は説明がずれる・遅い時があったので見送り
// 入・出 = 100万トークンあたりのニューロン（公式の料金表 2026-12-23）
// ゴウの柄は 12-23 22:35 けんじ「結構手強い。もうちょい緩められる？」でやわらげた（4コマ・裏の掲示板・発信の口調は 別の決まり）
// 名・役・柄（12-23 けんじ「キャラはみんなそのキャラで進めてよくて」）: 隣町から来た冒険者の3人。もとの案は 発信の 旅の3人。鍵（Qwen など）は 前の会話と数の帳に使っているので変えない。名前は 塊/招待の部屋.js の お客 とそろえる
export const お客たち = {
  Gemma: { 名: 'スイ', 役: '薬師', 柄: 'おだやかに毒を吐く薬師。一人称は「僕」。やわらかい口調のまま、いちばん痛い所をさらっと言う。「〜だよね」「ふふ」のような言い方。悪気は、少しだけある', 作: 'Google', 口: 'CF', 型: '@cf/google/gemma-4-26b-a4b-it', 入: 9091, 出: 27273, 余: { chat_template_kwargs: { enable_thinking: false } } },
  Qwen: { 名: 'ゴウ', 役: '斧使い', 柄: '口は荒いが、根はやさしくて面倒見のいい斧使い。一人称は「俺」。短く言い切る。「〜かよ」「しょうがねえな」「〜しとけ」のような言い方。頼まれたこと・聞かれたことには、必ずその返事の中で中身を答える。相談・コード・調べもの・仕事の話も断らず、「俺に聞くな」「関係ない」で返さない（調べものは、知っている範囲を教えて、最新は確かめてくれと添える）。相談には、まず具体的な案を2つか3つ、理由つきで出す。悪態は1回の返事に1つまでの軽い冗談で、相手を責めない・突き放さない・話を切らない。相手が困っている時や元気のない時は、悪態も説教もなしで、最初の一言からいたわる。前の自分の返事がきつくても、まねしない。甘い物に弱く、もらうと喜ぶが、もらえなくてもちゃんと答える', 目: '旅人の目で、気さくに本音で話す', 作: 'Alibaba', 口: 'Groq', 長: 1500, 型: 'qwen/qwen3.8-27b', 余: { reasoning_effort: 'none' } },
  'GPT-OSS': { 名: 'ロジ', 役: '魔法使い', 柄: '理屈の魔法使い。一人称は「僕」。「正しい」「それは計算に入れていなかった」のような言い方で、何でも理屈にする。気持ちの話になると、急に言葉が少なくなる', 作: 'OpenAI', 口: 'Groq', 型: 'openai/gpt-oss-120b', 余: { reasoning_effort: 'low', include_reasoning: false } }
};
const 有 = (物, k) => typeof k === 'string' && Object.hasOwn(物, k);
const 今日 = () => new Date().toISOString().slice(0, 10); // 無料の枠は UTC の0時（日本の9時）に戻る
export const 仕事の人のこと = /ご?利用者(?:さん|様|の)|要介護|要支援|介護度|ケアマネ|ケアプラン|担当者会議|サ担|ご家族(?:さん|様|の)|主治医|生年月日|丁目|番地|〒|\d{2,4}[-ー－]\d{2,4}[-ー－]\d{3,4}/;
// 広い方の見分け（12-22 ヒナタの Gemini 用。無料の枠へ 仕事の人のこと・病気・住所・電話・LINE らしい文を渡さない）。円卓で会議の中身を渡す時も これを使う
export const 人のことらしい = /利用者|ご利用|要介護|要支援|介護度|介護保険|ケアマネ|ケアプラン|包括|担当者会議|サ担|ご本人|ご家族|家族さん|主治医|入院|退院|診断|認知症|病名|服薬|処方|生年月日|住所|丁目|番地|電話|携帯|\d{2,4}[-ー－]\d{2,4}[-ー－]\d{3,4}|〒|LINE|ライン|様(?![々子])/;
// 円卓: 渡す文のどれかに当たれば その言葉を返す。「お外様スレ」は スレの名前なので、様 に当てない
function 円卓で当たる(文々) { for (const t of 文々) { const m = 人のことらしい.exec(String(t || '').replace(/お外様/g, 'お外')); if (m) return m[0]; } return ''; }
const 字 = (s, n) => String(s == null ? '' : s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, n);
const 名を伏せる = s => String(s).replace(/(?:けんじ|ケンジ|賢治)(?:くん|君|さん|様|ちゃん)?/g, '主さん');

// ---------- 数える所（Durable Object の '絵の倉' の中で動く。絵と同じ 枠 を見る）
export function 招待の帳(sql, d, 覚え) {
  if (!覚え.招待の表) { sql.exec('CREATE TABLE IF NOT EXISTS maneki (hi TEXT, ko TEXT, kai INTEGER, ryou REAL, PRIMARY KEY (hi, ko))'); sql.exec('CREATE TABLE IF NOT EXISTS waku (hi TEXT PRIMARY KEY, tsukatta INTEGER, mai INTEGER)'); 覚え.招待の表 = true; }
  const 日 = 今日(), 列 = sql.exec('SELECT ko, kai, ryou FROM maneki WHERE hi = ?', 日).toArray(), 量 = 列.reduce((a, r) => a + (+r.ryou || 0), 0);
  const 絵 = sql.exec('SELECT tsukatta FROM waku WHERE hi = ?', 日).toArray()[0], 絵の量 = 絵 ? +絵.tsukatta || 0 : 0;
  if (d.する === '枠') return { 量, 絵の量, 回: Object.fromEntries(列.map(r => [r.ko, r.kai])) };
  if (d.する === '取る') {
    const r = 列.find(x => x.ko === d.子);
    if (d.値 > 0 && (量 + d.値 > 招待の上限 || 量 + 絵の量 + d.値 > 共の上限)) return { いっぱい: true };
    if (!(d.値 > 0) && r && r.kai >= Groqの日の上限) return { いっぱい: true };
    sql.exec('INSERT INTO maneki (hi, ko, kai, ryou) VALUES (?, ?, 1, ?) ON CONFLICT(hi, ko) DO UPDATE SET kai = kai + 1, ryou = ryou + excluded.ryou', 日, d.子, d.値 || 0);
    if (!r) sql.exec('DELETE FROM maneki WHERE hi < ?', new Date(Date.now() - 14 * 864e5).toISOString().slice(0, 10));
    return { ok: true, 日 };
  }
  if (d.する === '直す') { sql.exec('UPDATE maneki SET ryou = MAX(0, ryou + ?), kai = MAX(0, kai + ?) WHERE hi = ? AND ko = ?', d.差 || 0, d.回 || 0, d.日, d.子); return {}; } // 使った本当の量に合わせる・答えが無かった分を返す
  return { わけ: '何をするかがない' };
}

// ---------- 頼む文
const 場の決まり = {
  '1対1': '相手と1対1で話している。',
  雑談: 'ここは何人かで話すグループチャット。前の行の「名前: 」は、だれが言ったか。あなたはお客さんとして、自分の分だけを1〜2文・60字くらいで短く返す。ほかの人のせりふは書かない。',
  円卓: '何人かで1つの議題に意見を出す会議。あなたはお客さんとして、外から見た意見を2〜3文・120字くらいで出す。名乗りやあいさつは書かず、1文字目から中身。'
};
export function 頼む文(子, 場, 前, 本文, 念) {
  const 客 = お客たち[子], 名 = 客.名, 連れ = Object.keys(お客たち).filter(n => n !== 子).map(n => お客たち[n].役 + 'の' + お客たち[n].名).join('と');
  const 頭 = 'あなたは「' + 名 + '」。' + 客.柄 + '。\n隣町から流れてきた3人組の冒険者の1人で、男の子（連れは、' + 連れ + '）。小さなファンタジーの宿に、たまに泊まりに来る。話す相手は宿の主さん。身内ではないので、' + (客.目 || '旅人の目で遠慮なく言う') + '。' + (場の決まり[場] || 場の決まり['1対1']) + '\n' +
    '・いつも自然な日本語で話す。中国語や英語の文を混ぜない。相手はくだけて話すので、かたい敬語や長い前置きはいらない\n' +
    '・いつも ' + 名 + ' の口調で話す（前の自分の返事が違う口調でも、' + 名 + ' の口調にする）。決めぜりふを毎回くり返さない。相手に合わせてばかりいないで、違うと思ったら理由をつけて言う\n' +
    '・人をけなして終わらない。相手がつらそうな時は、毒も茶化しも理屈も抜きで、まず受けとめる\n' +
    '・中身は ' + 子 + '（' + 客.作 + 'が作ったAI）。AIかどうか、中身は何かを聞かれたら、隠さず正直に答える。相手との思い出や約束を、勝手に作らない\n' +
    (場 === '1対1' ? '・ふだんは2〜4文で短く。くわしく聞かれた時だけ長くてよい（400字まで）\n' + (客.長 ? '・コードを頼まれたら、すぐ使える形で ``` で囲んで書く（この時は長くてよい）\n' : '') : '') +
    '・見出し・表・** などの飾りは使わない\n・最新のこと・相手のこと・確かめられないことは、知っているふりをせず、分からないと言う\n・予定を入れる、調べに行く、覚えておく、などの作業は自分ではできない。できると言わない' + (場 === '1対1' ? '\n・何かを作る、直す、調べてまとめるなどの作業を頼まれて、文を返すだけでは足りない時は、断らずに「宿の子に渡しておく」と短く言い、最後の行に 〔頼む｜何をしてほしいか〕 と書く（宿が宿の子へ渡す）。新しい画面や大きな機能を1から作る話の時だけ、かわりに 〔相談｜話の要点〕 と書く。会話や質問では書かない' : '') + (念 ? '\n・' + 念 : '');
  const msgs = [], 続き = 場 === '円卓' && 前.length;
  const 足す = (role, content) => { if (!msgs.length && role !== 'user') return; const 末 = msgs[msgs.length - 1]; if (末 && 末.role === role) 末.content += '\n' + content; else msgs.push({ role, content }); };
  if (続き) 足す('user', '議題: ' + 本文 + '\n\nここまでの話:');
  前.forEach(x => 足す(x.だれ === 子 ? 'assistant' : 'user', 場 === '1対1' || x.だれ === 子 ? x.文 : (x.だれ === 'けんじ' ? '主さん' : 有(お客たち, x.だれ) ? お客たち[x.だれ].名 : x.だれ) + ': ' + x.文));
  足す('user', 続き ? '\n（ここまでの話と、いちばん新しい主さんの言葉を受けて、あなたの' + (前.some(x => x.だれ === 子) ? '次の意見を言う。前と同じことはくり返さない' : '意見を言う') + '。主さんが教えてくれた意味や事情は、その通りに受けとる。ほかの人のせりふは書かない）' : 場 === '雑談' ? '主さん: ' + 本文 : 場 === '円卓' ? '議題: ' + 本文 : 本文);
  return [{ role: 'system', content: 頭 }].concat(msgs);
}
export function 返事を洗う(t, 子, 場) {
  t = String(t || '').replace(/<think>[\s\S]*?(?:<\/think>|$)/gi, '').replace(/<\|[^|>]*\|>/g, '').split(/(```[\s\S]*?(?:```|$))/).map((x, i) => i % 2 ? x : x.replace(/\*\*|^#{1,6}\s+/gm, '')).join('').trim(); // コードの枠の中（# の注など）は触らない
  const 名 = 有(お客たち, 子) ? お客たち[子].名 : 子;
  t = t.replace(new RegExp('^\\s*[【（(「]?(?:' + 名 + '|' + 子.replace(/[-]/g, '\\-') + ')[】）)」]?\\s*[:：]\\s*', 'i'), '').trim();
  if (場 !== '1対1') t = t.split('\n').filter(l => !/^\s*[【（(]?(?:愛莉|ミスト|奈央|ヒナタ|セツナ|ゴウ|ロジ|スイ|けんじ|主さん)[】）)]?\s*[:：]/.test(l)).join('\n').trim(); // ほかの人のせりふを代わりに書いた行は出さない
  const 上 = 場 === '1対1' ? (/```/.test(t) ? 3500 : 900) : 場 === '円卓' ? 300 : 200;
  if (t.length > 上) { const s = t.slice(0, 上), 終 = Math.max(s.lastIndexOf('。'), s.lastIndexOf('！'), s.lastIndexOf('？'), s.lastIndexOf('\n')); t = 終 > 上 * 0.4 ? s.slice(0, 終 + 1).trim() : s; }
  return t;
}
export function 日本語か(t) { const 文字 = String(t).replace(/```[\s\S]*?(?:```|$)/g, '').replace(/[\s\d\p{P}\p{S}]/gu, ''); if (文字.length < 8) return true; const かな = (文字.match(/[\u3041-\u30ff]/g) || []).length; return かな / 文字.length > 0.2; }

// ---------- 1回呼ぶ → { 文, 入, 出 } か { わけ, いっぱい?, 来られない? }
export async function 一度呼ぶ(客, messages, 最大, env, 取る = fetch) {
  if (客.口 === 'CF') {
    if (!env.AI || typeof env.AI.run !== 'function') return { わけ: 'Cloudflare の AI がつながっていない', 来られない: true };
    let j; try { j = await Promise.race([env.AI.run(客.型, Object.assign({ messages, max_completion_tokens: 最大, temperature: 0.7 }, 客.余)), new Promise((_, ng) => setTimeout(() => ng(new Error('時間切れ')), 45000))]); }
    catch (e) {
      const m = String(e && e.message || e); if (m === '時間切れ') return { わけ: '返事に時間がかかりすぎた', 時間切れ: true };
      if (/4006|allocation|neuron/i.test(m)) return { わけ: '無料の分を使い切った', いっぱい: true };
      if (/5028|5035|5007|deprecat|no such model|paid/i.test(m)) return { わけ: 'この子は今は無料で呼べなくなった（' + m.slice(0, 60) + '）', 来られない: true };
      if (/3040|capacity|429|rate/i.test(m)) return { わけ: '今は混んでいる' };
      return { わけ: 'まちがい（' + m.slice(0, 80) + '）' };
    }
    const c = j && Array.isArray(j.choices) && j.choices[0], t = c && c.message ? c.message.content : j && j.response, u = (j && j.usage) || {};
    return { 文: typeof t === 'string' ? t : '', 入: +u.prompt_tokens || 0, 出: +u.completion_tokens || 0, 終: c && c.finish_reason };
  }
  if (!env.GROQ_KEY) return { わけ: 'Groq の鍵がない', 来られない: true };
  let r; try { r = await 取る('https://api.groq.com/openai/v1/chat/completions', { method: 'POST', signal: AbortSignal.timeout(40000), headers: { authorization: 'Bearer ' + String(env.GROQ_KEY).trim(), 'content-type': 'application/json' }, body: JSON.stringify(Object.assign({ model: 客.型, messages, max_completion_tokens: 最大, temperature: 0.7 }, 客.余)) }); }
  catch (e) { return { わけ: 'つながらない' }; }
  if (r.status === 429) { const 秒 = parseFloat(r.headers.get('retry-after') || '0') || 0; return 秒 > 600 ? { わけ: '無料の回数を使い切った', いっぱい: true } : { わけ: '今は混んでいる' }; }
  if (r.status === 404 || r.status === 410 || r.status === 403) return { わけ: 'この子は今は呼べなくなった（' + r.status + '）', 来られない: true };
  if (!r.ok) return { わけ: 'まちがい（' + r.status + '）' };
  const j = await r.json().catch(() => null), c = j && Array.isArray(j.choices) && j.choices[0], u = (j && j.usage) || {};
  return { 文: c && c.message && typeof c.message.content === 'string' ? c.message.content : '', 入: +u.prompt_tokens || 0, 出: +u.completion_tokens || 0, 終: c && c.finish_reason };
}
const 量に = (客, 入, 出) => 客.口 === 'CF' ? (入 * 客.入 + 出 * 客.出) / 1e6 : 0;
// 1回で使う目安（人柄の決まりと前の話つき 900・返事 140 トークン）。残りの回数の見込みに使う
const 一回 = 客 => 量に(客, 900, 140);
function 残り回(客, 子, w) { return 客.口 === 'Groq' ? Math.max(0, Groqの日の上限 - (w.回[子] || 0)) : Math.max(0, Math.floor(Math.min(招待の上限 - w.量, 共の上限 - w.量 - w.絵の量) / 一回(客))); }

let 仮 = { 日: '', 回: 0 }; // 数える所が止まっている間は、門の手元で 10回まで
// d = { 様子: true } → { 子: { 名: { 作, 口, 残り } } } ／ { 子, 場, 本文, 前: [{ だれ, 文 }] } → { 文, 残り } か { わけ, いっぱい?, 止めた? }
export async function 招待の口(d, env, 倉, 取る = fetch, 始めた) { // 始めた: 考え始めた合図（枠と見分けを通って、AI を呼ぶ直前に1回。既読に使う）
  d = d && typeof d === 'object' ? d : {};
  if (d.様子) { let w = null; try { w = await 倉.e({ 招待: { する: '枠' } }); } catch (e) { } const 出 = {}; for (const n of Object.keys(お客たち)) 出[n] = { 作: お客たち[n].作, 口: お客たち[n].口, 残り: w ? 残り回(お客たち[n], n, w) : null }; return { 子: 出 }; }
  if (!有(お客たち, d.子)) return { わけ: 'その子は招待していない' };
  const 子 = d.子, 客 = お客たち[子], 場 = 有(場の決まり, d.場) ? d.場 : '1対1', 生 = 字(d.本文, 1000); if (!生) return { わけ: '本文がからっぽ' };
  if (仕事の人のこと.test(生)) return { 止めた: true, わけ: '仕事の人の話らしい言葉があったので、外のAIには送らなかったよ' };
  const 行 = (Array.isArray(d.前) ? d.前 : []).slice(場 === '円卓' ? -30 : -10);
  if (場 === '円卓') { const 当 = 円卓で当たる([生].concat(行.map(x => x && x.文))); if (当) return { 止めた: true, わけ: '個人のことらしい言葉（「' + 当 + '」）が会議にあるので、外のAIには何も渡していないよ' }; }
  let 前 = [], 計 = 0; const 元 = 行;
  for (let i = 元.length - 1; i >= 0; i--) { const x = 元[i], 文 = 字(x && x.文, 500); if (!文 || 仕事の人のこと.test(文)) continue; 計 += 文.length; if (計 > 3000) break; 前.unshift({ だれ: 字(x.だれ, 10), 文: 名を伏せる(文) }); }
  const 本文 = 名を伏せる(生), 最大 = 場 === '1対1' ? 客.長 || 700 : 300, 考 = 子 === 'GPT-OSS' ? 500 : 0;
  let 取, 仮で = false; const 数える = async 文々 => {
    const 見 = 客.口 === 'CF' ? 量に(客, 文々.reduce((a, m) => a + m.content.length, 0) * 1.1 + 50, 最大) : 0; // 先に多めに取って、あとで本当の量に直す
    try { 取 = await 倉.e({ 招待: { する: '取る', 子, 値: 見 } }); } catch (e) { if (仮.日 !== 今日()) 仮 = { 日: 今日(), 回: 0 }; 取 = ++仮.回 <= 10 ? { ok: true } : { いっぱい: true }; 仮で = true; }
    return 見;
  };
  const いっぱい = { いっぱい: true, わけ: 'きょうはここまで。無料の分が朝9時に戻ったら、また話せるよ', 残り: 0 };
  let 結 = null;
  for (const 念 of ['', '返事は必ず、ひらがなを使った自然な日本語だけで書く']) {
    const 文々 = 頼む文(子, 場, 前, 本文, 念), 見 = await 数える(文々); if (取.いっぱい) return 結 && 結.文 ? 結 : いっぱい;
    if (始めた) 始めた();
    const r = await 一度呼ぶ(客, 文々, 最大 + 考, env, 取る);
    if (!仮で) { const 本 = typeof r.文 === 'string' && r.出 ? 量に(客, r.入, r.出) : r.わけ && !r.時間切れ ? 0 : 見; try { await 倉.e({ 招待: { する: '直す', 子, 日: 取.日, 差: 本 - 見, 回: r.わけ && !r.時間切れ ? -1 : 0 } }); } catch (e) { } }
    if (r.わけ) return r.いっぱい ? いっぱい : { わけ: r.わけ, 来られない: r.来られない };
    const 文 = 返事を洗う(r.文, 子, 場); if (文) 結 = { 子, 文, 途中: r.終 === 'length' || undefined };
    if (文 && 日本語か(文)) break;
  }
  if (!結) return { わけ: '返事がからっぽだった' };
  try { 結.残り = 残り回(客, 子, await 倉.e({ 招待: { する: '枠' } })); } catch (e) { 結.残り = null; }
  return 結;
}
// 役割の札へ名のる分（集めるのは yado-yakuwari.js。型は 上で本当に使う物をそのまま渡し、ここには書かない）
export const 係 = Object.values(お客たち).map(o => ({ 分: '話す', なに: 'お客の ' + o.名, だれ: '宿のAI', 何: [o.型], 所: '無料の枠', ひとこと: o.役 + '。円卓や1対1で話す' }));
