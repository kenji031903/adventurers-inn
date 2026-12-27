// これは機械が写した物。ここを手で直さない（直しても次の写しで消え、出す前の確かめでも止まる）。本物は骨組みの置き場の shin/外の係の口.js。本物を直して node dasu.js 写す。印 a2fa7ff9eed4
// 外の係の口（芯・版2）。門（Cloudflare Worker）から 無料のAI（Google の Gemini）に頼む所は ここ1つ。鍵の付け方・型の替え方・枠切れの読み方・答えのほどき方を1か所に
//   import { 外の係に } from '../../shin/外の係の口.js';
//   const r = await 外の係に(場.鍵('GEMINI_KEY'), { 頭: '…の係。', 文: '材料', JSONで: true, 取る: 場.外 });
//   r = { 可: true, 値（JSONで の時）, 文, 型, 前のわけ, 枠 } か { 可: false, わけ, 番, 枠 }。しくじっても投げない。どう言うか・ほかの道へ回すかは 使う側で
//   o: 頭 … 役目　文 … 材料（1通だけの時）　話 … [{ role: 'user'|'assistant', content }]（やりとりの時）　型々 … 頼む順（上がだめなら次）
//      絵 … 見せる絵 [{ 型: 'image/jpeg', 生: base64の字 }]（写真の字や数を読む時。いちばん後の頼みに付く。通知・人の顔・鍵が写っていないかは 使う側で）
//      温 … ゆらぎ(0.7)　長 … 返す長さの上限(4000)　待つ … ミリ秒(45000)　浅く … 考える時間を短く（会話の返事）　枠も … 429 の時に どの枠かも読む
//   ・無料の枠へ送った字は 学習に使われうる。人の事・仕事の事・鍵は渡さない（見分けるのは 使う側）。1日の回数を数えて止めるのも 使う側
//   ・型が替わる目印: 混雑・回数切れ・答えが読めない → 次の型。鍵が通らない(401/403) → そこで終わり（何度やっても同じなので）
// 売り物に: 使ってよい（素材なし・うちで書いた物。Gemini の無料の枠を客の物で使う時は shurui/web/部品/売り物に使ってよいか.md を見る）
export const いつもの型 = ['gemini-3.6-flash', 'gemini-3.5-flash-lite'];
const 口 = 'https://generativelanguage.googleapis.com/v1beta/models/';
// 429 の返事から、1日の枠か 1分の枠か・その数・何ミリ秒待てばよいか を読む（読めなければ 日か = null）
export const 枠を読む = (t) => { const 日 = /PerDay/i.test(t), 分の = /PerMinute/i.test(t), 数 = /"quotaValue":\s*"?(\d+)/.exec(t), 待 = /"retryDelay":\s*"([\d.]+)s"/.exec(t); return { 日か: 日 ? true : 分の ? false : null, 数: 数 ? +数[1] : 0, 待: 待 ? Math.ceil(+待[1] * 1000) : 0 }; };
// 前後に おしゃべりや ``` が付いた答えからも { } を取り出す。だめなら null
export function 物にする(t) { const 物か = (o) => (o && typeof o === 'object' && !Array.isArray(o) ? o : null); try { const o = 物か(JSON.parse(t)); if (o) return o; } catch (e) { } const m = /\{[\s\S]*\}/.exec(String(t || '')); if (m) try { return 物か(JSON.parse(m[0])); } catch (e) { } return null; }
export async function 外の係に(鍵, o) {
  let わけ = '鍵がない', 番 = 0, 枠 = null; if (!鍵) return { 可: false, わけ, 番, 枠 };
  const 取る = o.取る || ((u, i) => fetch(u, i)), 話 = (o.話 || [{ role: 'user', content: o.文 }]).map((m) => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] }));
  if (Array.isArray(o.絵) && o.絵.length) 話[話.length - 1].parts.unshift(...o.絵.map((e) => ({ inlineData: { mimeType: e.型 || 'image/jpeg', data: e.生 } })));
  let 前のわけ = '';
  for (const 型 of o.型々 || いつもの型) {
    for (const 考え of o.浅く && /3\.6-flash$/.test(型) ? [true, false] : [false]) {
      const 決め = { temperature: o.温 == null ? 0.7 : o.温, maxOutputTokens: o.長 || 4000 }; if (o.JSONで) 決め.responseMimeType = 'application/json'; if (考え) 決め.thinkingConfig = { thinkingLevel: 'minimal' };
      let r; try { r = await 取る(口 + 型 + ':generateContent', { method: 'POST', signal: AbortSignal.timeout(o.待つ || 45000), headers: { 'content-type': 'application/json', 'x-goog-api-key': String(鍵).trim() }, body: JSON.stringify({ systemInstruction: { parts: [{ text: o.頭 }] }, contents: 話, generationConfig: 決め }) }); }
      catch (e) { わけ = e && e.name === 'TimeoutError' ? '時間切れ' : 'つながらない'; 番 = 0; break; }
      if (考え && r.status === 400) continue; // 考えの深さを受けない型なら、付けずにもう1回
      if (!r.ok) { わけ = String(r.status); 番 = r.status; if (番 === 429 && o.枠も) { const w = 枠を読む(await r.text().catch(() => '')); if (!枠 || !枠.日か) 枠 = w; } // 型ごとに ちがう枠なら、長く待つ方（1日の枠）を残す
      if (番 === 401 || 番 === 403) return { 可: false, わけ, 番, 枠 }; break; }
      番 = 0; let j = null; try { j = await r.json(); } catch (e) { }
      const c = j && Array.isArray(j.candidates) && j.candidates[0], 文 = c && c.content && Array.isArray(c.content.parts) ? c.content.parts.filter((x) => x && !x.thought && typeof x.text === 'string').map((x) => x.text).join('') : '';
      const 値 = o.JSONで ? 物にする(文) : null; if (o.JSONで ? 値 : 文.trim()) return { 可: true, 値, 文, 型, 前のわけ, 枠 };
      わけ = c && c.finishReason === 'MAX_TOKENS' ? '答えが長すぎて切れた' : '返事が読めない'; break;
    }
    前のわけ = わけ;
  }
  return { 可: false, わけ, 番, 枠 };
}
