// 招待するAIの 聞きくらべ（門の5分ごとの時計で 1回だけ）2026-12-23 セツナ。済んだら この紙ごと外す
// ・聞くのは ここに書いた作り物の話だけ（けんじの話・宿の記録は1字も渡さない）。無料の枠だけ。結果はドライブの荷の上げ口に1つ置く
import { お客たち, 頼む文, 返事を洗う, 日本語か, 一度呼ぶ } from './yado-shoutai.js';
const 鍵 = '招待の聞きくらべ1', 締切 = Date.UTC(2026, 11, 24);
const CF = (型, 入, 出, 余) => ({ 作: '', 口: 'CF', 型, 入, 出, 余: 余 || {} });
const 候補 = [['GLM', お客たち.GLM], ['Qwen', お客たち.Qwen], ['Gemma', お客たち.Gemma], ['GPT-OSS', お客たち['GPT-OSS']], ['Llama', CF('@cf/meta/llama-4-scout-17b-16e-instruct', 24545, 77273)], ['Mistral', CF('@cf/mistralai/mistral-small-3.1-24b-instruct', 31876, 50488)], ['Kimi', CF('@cf/moonshotai/kimi-k2.5', 54545, 272727)], ['SEA-LION', CF('@cf/aisingapore/gemma-sea-lion-v4-27b-it', 31876, 50488)]];
const 問い = [
  ['1対1', [], 'はじめまして！どんな子なの？'],
  ['1対1', [{ だれ: 'けんじ', 文: 'ただいま〜。今日は一日じゅう歩きまわって、足がぱんぱんだよ' }, { だれ: '*', 文: 'おかえり。よく歩いたね。まず靴下ぬいで、足を上げて休もう。' }], '夕飯つくる気力もないんだけど、何食べたらいいと思う？'],
  ['1対1', [], '「猫の手も借りたい」って、どういう時に使うの？'],
  ['1対1', [], '朝型の人と夜型の人、どっちが得だと思う？正直に言って'],
  ['円卓', [], '冬の休みに、家でできる楽しいこと'],
  ['雑談', [{ だれ: '愛莉', 文: 'お鍋がいいな〜♪ あったかいし' }, { だれ: 'ミスト', 文: 'むっ、肉は多めで頼む' }], '今夜の鍋、何味にする？']
];
let 中 = false, 済 = false;
export async function 聞きくらべの時計(env, 共, 倉, 置く) {
  if (済 || 中 || Date.now() > 締切) return; 中 = true;
  try {
    const v = Object.assign({ 番: 0, 答: [], 済: false, 置き: 0 }, await 共.読む(鍵)); if (v.済) { 済 = true; return; }
    if (v.番 < 候補.length) {
      const 今の = 候補.slice(v.番, v.番 + 2); v.番 += 2; await 共.書く(鍵, v); // 先に進める（途中で落ちても くり返さない）
      const 出 = await Promise.all(今の.map(async ([名, 客]) => {
        const 答 = []; let 量 = 0;
        for (const [場, 前, 文] of 問い) {
          if (!お客たち[名]) お客たち[名] = 客; // 頼む文 が名前で引くので、聞きくらべの間だけ
          const t = Date.now(), r = await 一度呼ぶ(客, 頼む文(名, 場, 前.map(x => ({ だれ: x.だれ === '*' ? 名 : x.だれ, 文: x.文 })), 文, ''), 場 === '1対1' ? 700 : 300, env).catch(e => ({ わけ: String(e && e.message || e).slice(0, 80) }));
          if (r.わけ) { 答.push({ 場, 文, わけ: r.わけ }); if (r.来られない || r.いっぱい) break; continue; }
          量 += 客.口 === 'CF' ? (r.入 * 客.入 + r.出 * 客.出) / 1e6 : 0;
          答.push({ 場, 問: 文, 答: 返事を洗う(r.文, 名, 場), 生の頭: String(r.文).slice(0, 60), 日本語: 日本語か(r.文), 入: r.入, 出: r.出, 終: r.終, 秒: Math.round((Date.now() - t) / 100) / 10 });
        }
        if (['GLM', 'Gemma', 'Qwen', 'GPT-OSS'].indexOf(名) < 0) delete お客たち[名];
        if (量) await 倉.e({ 招待: { する: '取る', 子: '聞きくらべ', 値: 量 } }).catch(() => { });
        return { 名, 型: 客.型, 量: Math.round(量 * 10) / 10, 答 };
      }));
      v.答 = v.答.concat(出); await 共.書く(鍵, v); return;
    }
    if (v.置き < 3) { v.置き++; await 共.書く(鍵, v); await 置く('shoutai20261223a', { 形: '招待の聞きくらべ1', 答: v.答 }); }
    v.済 = true; v.答 = []; await 共.書く(鍵, v); 済 = true;
  } finally { 中 = false; }
}
