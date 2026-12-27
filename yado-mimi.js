// 聞きとりの手本（12-27）: 声を字にする係（Groq・Cloudflare の whisper）に渡す「見本の言葉」を組むのと、戻った字を洗うのは ここだけが知っている
//   わけ: 同じ音の字（帳と調、棚と店…）は 音だけでは決まらない。whisper は 手本に出てくる字へ寄るので、
//     ①宿の決まった名 ②最近の会話によく出る言葉（画面が端末の中で数えて送る）③直前に話した分の終わり の順に並べて渡す。直前の字がいちばん効くので 終わりに置く
//   長さ: 手本は 224トークンまで（Groq の決まり）。越えると 前が切れるか断られるので、字ごとの目安で 210 までに収める。あふれたら 前（決まった語）から落とす
//   何も送って来ない時（古い画面・宿のサーバー）は 決まった名と語だけ
export const 決まった名 = ['冒険者の宿', '愛莉', 'ミスト', '奈央', 'ひなた', 'セツナ', 'けんじ'];
export const 決まった語 = ['ハンズフリー', 'マスコット', '保管庫', '引き出し', '小窓', '話す係', '作業係', '指示書', '下書き', '図解の棚', '塊', '骨組み', '落とし穴の帳', '技の帳'];
const 語の形 = /^[一-龠々ァ-ヶーぁ-ん]{1,9}$/;
export function 重さ(s) { let n = 0; for (const c of String(s)) n += /[一-龠々]/.test(c) ? 1.6 : /[ァ-ヶー]/.test(c) ? 1.05 : 1; return n; } // whisper の字の数え方の目安（多めに見る）
export function 渡された物(頭) { // 画面からの X-Tegakari（encodeURIComponent した {語:[…], 前:'…'}）
  try { const j = JSON.parse(decodeURIComponent(String(頭 || '').slice(0, 6000))); return { 語: (Array.isArray(j.語) ? j.語 : []).map(String).filter(w => 語の形.test(w)).slice(0, 60), 前: String(j.前 || '').replace(/[\s\u0000-\u001f<>|]+/g, ' ').trim().slice(-60).replace(/^[^、。！？!?]{0,18}[、。！？!?]\s*(?=.{8})/, '') }; } catch (e) { return { 語: [], 前: '' }; }
}
export function 手本を作る(渡) {
  const 語 = 渡 && 渡.語 || [], 前 = 渡 && 渡.前 || '', 尾 = 決まった名.join('、') + '。' + 前; let 残 = 210 - 重さ(尾); const 列 = [], 有 = new Set(決まった名);
  for (const w of 語.concat([...決まった語].reverse())) { if (有.has(w)) continue; const k = 重さ(w) + 1; if (k > 残) break; 有.add(w); 残 -= k; 列.unshift(w); } // よく出る語ほど 終わり（よく効く所）へ
  return { 文: 列.concat(決まった名).join('、') + '。' + 前, 語: 有, 前 };
}
