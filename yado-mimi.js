// 聞きとりの手本（12-27）: 声を字にする係（Groq・Cloudflare の whisper）に渡す「見本の言葉」を組むのと、戻った字を洗うのは ここだけが知っている
//   わけ: 同じ音の字（帳と調、棚と店…）は 音だけでは決まらない。whisper は 手本に出てくる字へ寄るので、
//     ①宿の決まった名 ②最近の会話によく出る言葉（画面が端末の中で数えて送る）③直前に話した分の終わり の順に並べて渡す。直前の字がいちばん効くので 終わりに置く
//   長さ: 手本は 224トークンまで（Groq の決まり）。越えると 前が切れるか断られるので、字ごとの目安で 220 までに収める。あふれたら 前（決まった語）から落とす
//   何も送って来ない時（古い画面・宿のサーバー）は 決まった名と語だけ
export const 決まった名 = ['冒険者の宿', '愛莉', 'ミスト', '奈央', 'ひなた', 'セツナ', 'けんじ'];
export const 決まった語 = ['ハンズフリー', 'マスコット', '保管庫', '引き出し', '小窓', '話す係', '作業係', '指示書', '下書き', '図解の棚', '札', '倉', '版', '棚', '塊', '骨組み', '落とし穴の帳', '技の帳'];
const 語の形 = /^[一-龠々ァ-ヶーぁ-ん]{1,9}$/;
export function 重さ(s) { let n = 0; for (const c of String(s)) n += /[一-龠々]/.test(c) ? 1.6 : /[ァ-ヶー]/.test(c) ? 1.05 : 1; return n; } // whisper の字の数え方の目安（多めに見る）
export function 渡された物(頭) { // 画面からの X-Tegakari（encodeURIComponent した {語:[…], 前:'…'}）
  try { const j = JSON.parse(decodeURIComponent(String(頭 || '').slice(0, 6000))); const o = { 語: (Array.isArray(j.語) ? j.語 : []).map(String).filter(w => 語の形.test(w)).slice(0, 60), 前: String(j.前 || '').replace(/[\s\u0000-\u001f<>|]+/g, ' ').trim() };
    if (o.前.length >= 60) o.前 = o.前.slice(-60).replace(/^[^、。！？!?]{0,18}[、。！？!?]\s*(?=.{8})/, ''); return o; } catch (e) { return { 語: [], 前: '' }; } // 長くて切った時は、言葉の途中から始まらないように
}
export function 手本を作る(渡, 前が先) {
  const 語 = 渡 && 渡.語 || [], 前 = 渡 && 渡.前 || '', 尾 = 決まった名.join('、') + '。' + 前; let 残 = 220 - 重さ(尾); const 列 = [], 有 = new Set(決まった名);
  for (const w of 語.concat([...決まった語].reverse())) { if (有.has(w)) continue; const k = 重さ(w) + 1; if (k > 残) break; 有.add(w); 残 -= k; 列.unshift(w); } // よく出る語ほど 終わり（よく効く所）へ
  return { 文: 前が先 ? (前 ? 前.replace(/[。、]*$/, '。') : '') + 決まった名.concat(列).join('、') + '。' : 列.concat(決まった名).join('、') + '。' + 前, 語: 有, 前 };
}
// 戻った字を洗う。手本 = 手本を作る の答え（その声と一緒に渡した物）
//   whisper は 音がほとんど無い時に、動画の決まり文句や 手本の字をそのまま返すことがある。手本が動くようになったので、くらべる相手も その回に渡した手本にする
export function 字を洗う(文, 手本) {
  文 = String(文 || '').trim(); const 有 = 手本 && 手本.語 || new Set(決まった名.concat(決まった語)), 前 = 裸(手本 && 手本.前);
  if (/^(ご視聴|ご清聴|チャンネル登録|字幕|最後までご視聴|ありがとうございました[。！!]*$)/.test(文) || /ご視聴ありがとうございました/.test(文) && 文.length < 24) return '';
  const 語 = 文.split(/[、。，,\s]+/).filter(Boolean); if (語.length > 1 && 語.every(w => 有.has(w))) return '';
  if (前 && 裸(文).length >= 8 && 前.endsWith(裸(文))) return ''; // 直前に話した分の終わりを そのまま返した
  return 文;
}
function 裸(s) { return String(s || '').replace(/[\s、。，,.！？!?「」]/g, ''); }
// 文と一緒に来る 自信（avg_logprob）が低い時に あやしい を付ける。● の会話は それを送らずに聞き返す
//   しきい −0.45 は、12-24 に 作り物の声（近い声・イヤホンの細い声・店の中で離れた声）を本物の Groq と Cloudflare に読ませて決めた: 読めた字は −0.04〜−0.36、別の文になった字は −0.47 より下がほとんど。短い返事（うん・そうだね）は もともと低めに出るので ゆるく
export function 字の答え(j, 道, 手本) {
  const 文 = 字を洗う(j.text, 手本), 節 = (Array.isArray(j.segments) ? j.segments : []).filter(x => x && isFinite(x.avg_logprob)); let 重 = 0, 和 = 0;
  for (const x of 節) { const n = Math.max(1, String(x.text || '').length); 重 += n; 和 += x.avg_logprob * n; }
  const 自信 = 重 ? 和 / 重 : 0, 出 = { 文, 道 }; if (文 && 自信 < (文.replace(/[。、！？!?\s]/g, '').length <= 6 ? -0.8 : -0.45)) 出.あやしい = true;
  return 出;
}
