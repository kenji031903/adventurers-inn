// 宿のアメリカの株の練習の帳（2026-12-23 セツナ・けんじ「AI 関連の企業も」→ 練習の売り買いも）。練習だけ。本物のお金・証券会社にはつながない。すすめの言葉は書かない
//   ・日本の株の練習の帳（前からある物）とは お金も記録も別。ここは '株の倉' の kabu の '米の帳' 1行だけに書く。日本の帳は読みも書きもしない
//   ・お金は円で持つ。買う時に その時のめやすの為替で円に直して払い、売る時も円で受け取る（為替の手数料は数えない）
//   ・手数料: 特定 は 約定代金の 0.495%・上限22ドル（大きいネット証券の決まりと同じ）、NISA は 0円。税金と NISA の枠は数えない
//   ・取引の時間中で値段が届いていれば その値段（20分ほど遅れ）で決まる。閉まっている時は 次の始まりの値段で決まる。始まりの値段が残っていない日は その日の終わりの値段
//   ・値段が届かない間は 何も決めない（0円や古い値段で決めない）
//   ・注文と取り消しができる時間は SBI証券の決まりに合わせる（12-23 けんじ「現実に合わせるほうがだいじ」。公式の説明 search.sbisec.co.jp の 外国株式取引注意事項 を 12-23 に見た）:
//     朝の取引が終わってから 10:55 ごろまで（夏は1時間早い）と、休み明けの 10:35〜10:55 は 注文も取り消しも不可。始まる5分前（ナスダック）からは 取り消し不可
//   ・日本の株の取り消しの控え（'日の控え'）もここ。日本の帳そのものは触らず、取り消した注文の写しと「取消中」だけを持つ。8:00 か 12:05 に 時計が 前からある 取消 の道を呼ぶ
import { 株の口 } from './yado-kabu.js';
const 分 = 60e3, 時 = 60 * 分, 日 = 24 * 時, 遅れ = 20 * 分, 鍵 = '米の帳', 控え鍵 = '日の控え', 元手の初め = 200000;
export const 米の会社 = { ANT: 'アンソロピック', NVDA: 'エヌビディア', GOOGL: 'アルファベット（Google）', MSFT: 'マイクロソフト', PLTR: 'パランティア', AMD: 'AMD', CRWV: 'コアウィーブ' };
// 12-26 けんじ「俺が理解できる…企業たちも追加できるといいのかな」→ 画面から足した アメリカの会社（'株の倉' の kabu の '足した会社' 1行。{ 版, 列: [{ コード, 名, 時 }] }・15社まで）。
//   ここで 米の会社 に映すので、練習の帳も お手本も 同じ一覧を見る。値の口（日々の口の 外の株/値）へは 足した番号だけを 足し で渡す
const 元の会社 = Object.assign({}, 米の会社), 足しの鍵 = '足した会社', 足せる数 = 15;
export const 元からか = c => Object.prototype.hasOwnProperty.call(元の会社, String(c));
export function 足しを映す(列) { for (const k of Object.keys(米の会社)) if (!元からか(k)) delete 米の会社[k]; (Array.isArray(列) ? 列 : []).slice(0, 足せる数).forEach(x => { const c = String((x && x.コード) || ''); if (/^[A-Z]{1,5}$/.test(c) && !元からか(c)) 米の会社[c] = String(x.名 || c).slice(0, 30); }); }
export const 足した番号 = () => Object.keys(米の会社).filter(c => !元からか(c));
/** 倉から読んで 一覧に映す。読めない時は 今の一覧のまま（消さない） */
export async function 足しを読む(倉) { try { const r = await 倉.kabu({ 読む: [足しの鍵] }), j = r[足しの鍵] ? JSON.parse(r[足しの鍵][0]) : null, 列 = j && Array.isArray(j.列) ? j.列 : []; 足しを映す(列); return { 版: (j && +j.版) || 0, 列 }; } catch (e) { return { 版: 0, 列: [], だめ: true }; } }
/** 画面からの口: アメリカの会社を足す・外す。d = { 会社: '足す', コード, 名 } ｜ { 会社: '外す', コード } ｜ { 会社: '一覧' } → { 会社: 列, できない }。足す時は 値段が取れる記号だけ（取れない会社は入れない） */
export async function 会社の口(d, env, 倉, 値を聞く, 今) {
  今 = 今 || Date.now(); const する = String(d.会社 || ''), コード = String(d.コード || '').trim().toUpperCase(); if (!['足す', '外す', '一覧'].includes(する)) return { わけ: 'その道はない' };
  for (let 回 = 0; 回 < 3; 回++) {
    const 足 = await 足しを読む(倉); if (足.だめ) return { できない: '今は一覧を読めなかったので、何も変えていない' }; if (する === '一覧') return { 会社: 足.列 };
    let 列 = 足.列.slice(); const 断る = わけ => ({ 会社: 足.列, できない: わけ });
    if (する === '足す') {
      const 名 = String(d.名 || '').replace(/https?:\/\/\S+|www\.\S+/g, '').replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 30);
      if (!/^[A-Z]{1,5}$/.test(コード)) return 断る('アメリカの株の記号（ティッカー）は 英字1〜5字で（例: TSLA）');
      if (元からか(コード) || 列.some(x => x.コード === コード)) return 断る('その会社は もう一覧にあるよ');
      if (!名) return 断る('会社の名前も入れてね（自分で分かる呼び名でいい）');
      if (列.length >= 足せる数) return 断る('足せるのは ' + 足せる数 + '社まで。どれかを外してからね');
      let v = null; try { v = await 値を聞く(足した番号().concat(コード)); } catch (e) { }
      if (!v || v.道がない || !v.日々) return 断る('今は値段の口につながらないので、足せなかった。少しあとでもう一度');
      if (!Object.keys(v.日々).some(k => v.日々[k] && v.日々[k][コード] && v.日々[k][コード].値 > 0)) return 断る('その記号の値段が取れなかったので、足していない（記号がちがうか、値段の口がまだ新しくなっていない）');
      列.push({ コード, 名, 時: 今 });
    } else {
      if (!列.some(x => x.コード === コード)) return 断る(元からか(コード) ? 'はじめからある会社は外せない' : 'その会社は一覧に無いよ');
      const r = await 倉.kabu({ 読む: [鍵, '手本の帳'] }), 使う = k => { try { const j = r[k] ? JSON.parse(r[k][0]) : null; return !!j && [].concat(j.持ち || [], j.注文 || []).some(x => x.コード === コード); } catch (e) { return true; } }; // 読めない時は 外さない
      if (使う(鍵)) return 断る('あなたの練習帳で 持っているか 注文しているので、まだ外せない（売ってからね）');
      if (使う('手本の帳')) return 断る('お手本が 持っているか 注文しているので、今は外せない');
      列 = 列.filter(x => x.コード !== コード);
    }
    let w = null; try { w = await 倉.kabu({ 替える: [足しの鍵, 足.版, JSON.stringify({ 版: 足.版 + 1, 列 })] }); } catch (e) { return 断る('今は一覧に書けなかったので、何も変えていない'); } if (w && w.済) { 足しを映す(列); return { 会社: 列 }; }
  }
  return { できない: 'ほかの画面と重なったので、何も変えていない。もう一度押してね' };
}
const 休み = ['2026-12-25', '2027-01-01', '2027-01-18', '2027-02-15', '2027-03-26', '2027-05-31', '2027-06-18', '2027-07-05', '2027-09-06', '2027-11-25', '2027-12-24'], 早じまい = ['2026-12-24', '2027-11-26']; // 画面・日々の口と同じ
export function 米の時間(d) {
  const 零 = Date.parse(d + 'T00:00:00Z'), 曜 = new Date(零).getUTCDay(), 年 = d.slice(0, 4); if (!曜 || 曜 === 6 || 休み.includes(d)) return null;
  const 日曜 = (月, n) => 年 + '-' + 月 + '-' + String((7 - new Date(年 + '-' + 月 + '-01T00:00:00Z').getUTCDay()) % 7 + 1 + 7 * (n - 1)).padStart(2, '0');
  const 差 = (d >= 日曜('03', 2) && d < 日曜('11', 1) ? 4 : 5) * 時; return { 日: d, 始: 零 + 差 + 9.5 * 時, 終: 零 + 差 + (早じまい.includes(d) ? 13 : 16) * 時 };
}
/** 今の取引の回か、まだなら次の回 */
export function 次の回(今) { for (let i = -1; i < 12; i++) { const t = 米の時間(new Date(今 + i * 日).toISOString().slice(0, 10)); if (t && t.終 > 今) return t; } return null; }
export const 空の帳 = 元手 => ({ 版: 0, 元手, 手元: 元手, 持ち: [], 済み: [], 注文: [], 約定: [], 取り消し: [] });
/** 注文も取り消しも受け付けない時間（前後 数日ぶん） */
export function 止まる窓(今) {
  const 出 = []; for (let i = -4; i < 9; i++) {
    const d = 今 + i * 日, t = 米の時間(new Date(d).toISOString().slice(0, 10)); if (!t) continue; const 朝 = t.始 + 6.5 * 時 + 4 * 時 + 55 * 分;
    if (朝 > 今) 出.push({ 始: t.終, 終: 朝 }); if (!米の時間(new Date(d - 日).toISOString().slice(0, 10)) && t.始 - 12 * 時 - 35 * 分 > 今) 出.push({ 始: t.始 - 12 * 時 - 55 * 分, 終: t.始 - 12 * 時 - 35 * 分 });
  }
  return 出.sort((a, b) => a.始 - b.始).slice(0, 6);
}
const 何時 = ms => { const d = new Date(ms + 9 * 時); return d.getUTCHours() + ':' + String(d.getUTCMinutes()).padStart(2, '0'); };
export const 止まっている = 今 => { const w = 止まる窓(今).find(x => 今 >= x.始 && 今 < x.終); return w ? 'SBI証券では ' + 何時(w.始) + '〜' + 何時(w.終) + ' ごろは注文も取り消しも受け付けないので、それに合わせているよ' : ''; };
export const 取消の期限 = o => { const t = 米の時間(o.予定日); return t ? t.始 - 5 * 分 : 0; };
const 円に = (ドル, 率) => Math.round(ドル * 率);
export const 手数料 = (ドル, 口座, 率) => 口座 === 'NISA' ? 0 : 円に(Math.min(ドル * 0.00495, 22), 率);
export const 使えるお金 = 帳 => Math.max(0, 帳.手元 - 帳.注文.reduce((a, o) => a + (o.取引 === '買' ? o.拘束 : 0), 0));
const 番 = () => crypto.randomUUID().slice(0, 8);

/** 1件を決める。決まったら true・お金が足りず取り消したら '取消' */
function 決める(帳, o, 値, 日付, 為替, 今, 注) {
  const ドル = 値 * o.株, 額 = 円に(ドル, 為替.率);
  if (o.取引 === '買') {
    const 手 = 手数料(ドル, o.口座, 為替.率);
    if (額 + 手 > 帳.手元) { 帳.取り消し.push({ 日: 日付, 時: 今, 状: '失効', 取引: o.取引, 口座: o.口座, コード: o.コード, 株: o.株, わけ: '値段が上がって、使えるお金をこえたので買わなかった' }); 帳.取り消し = 帳.取り消し.slice(-40); return '取消'; }
    帳.手元 -= 額 + 手; 帳.持ち.push({ id: 番(), コード: o.コード, 株: o.株, 買値: 値, 率: 為替.率, 手数: 手, 口座: o.口座, 買った日: 日付, 時: 今, 売り中: 0 });
    帳.約定.push({ 取引: '買', コード: o.コード, 株: o.株, 値, 率: 為替.率, 額, 手数: 手, 口座: o.口座, 日: 日付, 注: 注 || '' });
  } else {
    const p = 帳.持ち.find(x => x.id === o.持ちid); if (!p || p.株 < o.株) return '取消';
    const 手 = 手数料(ドル, p.口座, 為替.率), 元手数 = Math.round(p.手数 * o.株 / p.株), 元額 = 円に(p.買値 * o.株, p.率);
    帳.手元 += 額 - 手; p.株 -= o.株; p.手数 -= 元手数; p.売り中 = Math.max(0, (p.売り中 || 0) - (o.予定日 ? o.株 : 0)); if (!p.株) 帳.持ち = 帳.持ち.filter(x => x !== p);
    帳.済み.push({ コード: o.コード, 株: o.株, 買値: p.買値, 買率: p.率, 買った日: p.買った日, 売値: 値, 売率: 為替.率, 売った日: 日付, 口座: p.口座, 額, 損益: 額 - 手 - 元額 - 元手数, 手数: 手 + 元手数, 注: 注 || '' });
  }
  帳.約定 = 帳.約定.slice(-200); 帳.済み = 帳.済み.slice(-300); return true;
}
/** 時が来た注文を決める。変わったら true。値々 = { 日々 } */
export function 進める(帳, 値々, 為替, 今) {
  let 変 = false; if (!為替 || !(為替.率 > 0)) return false;
  帳.注文 = 帳.注文.filter(o => {
    const t = 米の時間(o.予定日); if (!t || 今 < t.始 + 遅れ) return true;
    const v = ((値々 && 値々.日々 && 値々.日々[o.予定日]) || {})[o.コード]; if (!v || !(v.値 > 0)) return true;
    const 値 = v.始 > 0 ? v.始 : !v.時 ? v.値 : 0; if (!値) return true; // 始まりの値段が無い時は、その日が終わるまで待つ
    決める(帳, o, 値, o.予定日, 為替, 今, v.始 > 0 ? '' : '始まりの値段が残っていないので、その日の終わりの値段で'); 変 = true; return false;
  });
  return 変;
}
export function 注文を受ける(帳, d, 値々, 為替, 今) {
  const コード = String(d.コード || ''), 株 = Math.round(+d.株), 売り = d.取引 === '売'; let p = null;
  if (!Object.prototype.hasOwnProperty.call(米の会社, コード) || !(株 >= 1 && 株 <= 10000)) return 'その注文の形は受けられない';
  const 止 = 止まっている(今); if (止) return 止;
  if (!為替 || !(為替.率 > 0)) return '円のめやすが届いていないので、今は注文できない';
  if (売り) { p = 帳.持ち.find(x => x.id === d.持ちid && x.コード === コード); if (!p || p.株 - (p.売り中 || 0) < 株) return '売れる株がたりない'; }
  if (帳.注文.length >= 30) return '注文中が多すぎる';
  const 回 = 次の回(今), 日々 = (値々 && 値々.日々) || {}, 並 = Object.keys(日々).filter(k => 日々[k][コード] && 日々[k][コード].値 > 0).sort(), 末 = 並[並.length - 1], v = 末 && 日々[末][コード];
  if (!回 || !v) return '値段が届いていないので、今は注文できない';
  if (今 >= 回.始 && 今 < 回.始 + 遅れ) return '始まってすぐは値段が20分遅れて届くので、' + 何時(回.始 + 遅れ) + ' から注文できるよ';
  const o = { id: 番(), 取引: 売り ? '売' : '買', コード, 株, 口座: 売り ? p.口座 : d.口座 === 'NISA' ? 'NISA' : '特定', 持ちid: 売り ? p.id : '' }, ドル = v.値 * 株, 余 = 使えるお金(帳);
  if (今 >= 回.始 + 遅れ) { // 取引の時間中: 今の値段ですぐ決まる
    if (末 !== 回.日) return '今日の値段がまだ届いていない。少しあとにもう一度';
    if (!売り && 円に(ドル, 為替.率) + 手数料(ドル, o.口座, 為替.率) > 余) return '使えるお金が足りない（' + 余.toLocaleString('ja-JP') + '円）';
    return 決める(帳, o, v.値, 回.日, 為替, 今, '') === true ? '' : '決められなかった';
  }
  o.予定日 = 回.日; o.出した = 今; o.拘束 = 売り ? 0 : Math.ceil(円に(ドル, 為替.率) * 1.05) + 手数料(ドル, o.口座, 為替.率);
  if (!売り && o.拘束 > 余) return '使えるお金が足りない（' + 余.toLocaleString('ja-JP') + '円）。値動きにそなえて5%多めに取っておくよ';
  if (売り) p.売り中 = (p.売り中 || 0) + 株;
  帳.注文.push(o); return '';
}
const 読む = async 倉 => { const r = await 倉.kabu({ 読む: [鍵] }); if (!r[鍵]) return 空の帳(元手の初め); const j = JSON.parse(r[鍵][0]); return Object.assign(空の帳(j.元手), j); }; // 読めない帳を 空の帳で上書きしない（JSON が壊れていたら投げて止まる）
// 書くのは「読んだ時の版のまま」の時だけ（2つの画面や時計が同時に書いて、片方が消えないように）
async function しまう(倉, 帳) { const 前 = 帳.版; 帳.版 = 前 + 1; const r = await 倉.kabu({ 替える: [鍵, 前, JSON.stringify(帳)] }); return !!(r && r.済); }

/** 倉へ行く回数を減らす: 使いそうな鍵を はじめの1回でまとめて読んでおき、各鍵を1度だけそこから渡す。書いたら・2度目は 本物を読む（古い中身で書かない） */
export function まとめ読み(倉, 鍵々) {
  let 先 = null; const 残 = new Set(鍵々);
  return { kabu: async d => {
    if (!d.読む) { 残.clear(); return 倉.kabu(d); }
    if (!残.size || (先 && !d.読む.some(k => 残.has(k)))) return 倉.kabu(d);
    if (!先) { const 足 = d.読む.filter(k => !残.has(k)); 先 = 倉.kabu({ 読む: [...残].concat(足) }); 足.forEach(k => 残.add(k)); }
    const r = await 先, 出 = {}, 無 = []; for (const k of d.読む) { if (残.delete(k)) { if (r[k]) 出[k] = r[k]; } else 無.push(k); }
    return 無.length ? Object.assign(出, await 倉.kabu({ 読む: 無 })) : 出;
  } };
}
/** 画面を開いた時の1回: d = { まとめて: [{見る, 名} か {米: '様子', 軽く} …] } → { まとめて: [答え…] }。1つがだめでも、ほかは返す */
export async function 株をまとめて(d, env, 倉, 値を聞く, 今) {
  const 束 = まとめ読み(倉, [鍵, 控え鍵, '為替', 足しの鍵]);
  return { まとめて: await Promise.all(d.まとめて.slice(0, 3).map(async x => {
    try { return x && x.米 === '様子' ? await 米の口(x, env, 束, 値を聞く, 今) : x && Array.isArray(x.見る) ? await 株の口({ 見る: x.見る, 名: x.名 }, env, 束, 今) : { わけ: '形がちがう' }; }
    catch (e) { return { だめ: true, わけ: String(e && e.message || e).slice(0, 100) }; }
  })) };
}
/** 画面からの口。d = { 米: '様子', 軽く } ｜ '注文' {取引, コード, 株, 口座, 持ちid} ｜ '取消' {id} ｜ 'はじめから' {元手} */
export async function 米の口(d, env, 倉, 値を聞く, 今) {
  今 = 今 || Date.now(); const する = String(d.米 || ''); 倉 = まとめ読み(倉, [鍵, 足しの鍵].concat(する === '様子' ? [控え鍵, '為替'] : する === '注文' ? ['為替'] : []));
  if (!['様子', '注文', '取消', 'はじめから'].includes(する)) return { わけ: 'その道はない' };
  const 足 = await 足しを読む(倉); // けんじが足した会社を 一覧に映してから（注文の受けつけ・値の口が 同じ一覧を見る）
  const 日の = する === '様子' ? await 日の控え(倉) : undefined; let 帳 = await 読む(倉); const 空か = !帳.持ち.length && !帳.注文.length, 要る = する === '注文' || (する === '様子' && !(d.軽く && 空か));
  const [値々, 為替] = 要る ? await Promise.all([Promise.resolve().then(() => 値を聞く(足した番号())).catch(() => null), 株の口({ 為替: true }, env, 倉, 今).catch(() => null)]) : [null, null];
  const 良 = 値々 && 値々.日々 ? 値々 : { 日々: {} }, 率 = 為替 && 為替.率 > 0 ? 為替 : null; let できない = '', 済 = true;
  for (let 回 = 0; 回 < 3; 回++) {
    if (回) 帳 = await 読む(倉); let 変 = 進める(帳, 良, 率, 今); できない = '';
    if (する === '注文') { できない = 注文を受ける(帳, d, 良, 率, 今); if (!できない) 変 = true; }
    else if (する === '取消') { const o = 帳.注文.find(x => x.id === d.id); const 止 = 止まっている(今); if (!o) できない = 'その注文は、もう決まったか取り消してある'; else if (止) できない = 止; else if (今 >= 取消の期限(o)) できない = '始まる5分前（' + 何時(取消の期限(o)) + '）を過ぎたので、もう取り消せない。始まりの値段で決まるよ'; else { 帳.注文 = 帳.注文.filter(x => x !== o); 帳.取り消し.push({ 日: o.予定日, 時: 今, 状: '取消', 取引: o.取引, 口座: o.口座, コード: o.コード, 株: o.株, わけ: '' }); 帳.取り消し = 帳.取り消し.slice(-40); if (o.取引 === '売') { const p = 帳.持ち.find(x => x.id === o.持ちid); if (p) p.売り中 = Math.max(0, (p.売り中 || 0) - o.株); } 変 = true; } }
    else if (する === 'はじめから') {
      const 元 = Math.round(+d.元手); if (!(元 >= 10000 && 元 <= 1e8)) return { できない: '元手は1万円から1億円まで' };
      const 版 = 帳.版; if (帳.約定.length || 帳.注文.length) await 倉.kabu({ 書く: [[鍵 + ':' + 今, JSON.stringify(帳)]] }); // 消さずに残す
      帳 = 空の帳(元); 帳.版 = 版; 変 = true;
    }
    if (!変) { 済 = true; break; }
    try { 済 = await しまう(倉, 帳); } catch (e) { return { できない: '今は帳に書けなかったので、何も変えていない（' + String(e && e.message || e).slice(0, 90) + '）' }; }
    if (済) break;
  }
  if (!済) return { できない: 'ほかの画面と重なったので、何も変えていない。もう一度押してね' };
  return { 日の控え: 日の, 帳, 余力: 使えるお金(帳), 日々: 良.日々, 為替: 率, 回: 次の回(今), 窓: 止まる窓(今), 今, できない, 値: 要る ? !!Object.keys(良.日々).length : null, 会社: 足.列 };
}
// ---------- 日本の株の 取り消しの控え。列 = [{番号, 取引, コード, 名, 株, 種類, 口座, 予定日, 予定, 出した, 時, いつ, 状: '取消中'|'取消'|'取り消せなかった', わけ}]
const 控えを読む = async 倉 => { const r = await 倉.kabu({ 読む: [控え鍵] }); return r[控え鍵] ? JSON.parse(r[控え鍵][0]) : { 版: 0, 列: [] }; };
const 日の控え = async 倉 => { try { return (await 控えを読む(倉)).列; } catch (e) { return []; } };
async function 控えを替える(倉, f) { for (let 回 = 0; 回 < 3; 回++) { const j = await 控えを読む(倉), 前 = j.版; if (f(j.列) === false) return j.列; j.列 = j.列.slice(-60); j.版 = 前 + 1; const r = await 倉.kabu({ 替える: [控え鍵, 前, JSON.stringify(j)] }); if (r && r.済) return j.列; } throw new Error('控えが重なった'); }
const 日の形 = (o, 今) => { const s = (v, n) => String(v == null ? '' : v).slice(0, n); return { 番号: s(o.番号, 30), 取引: o.取引 === '売' ? '売' : '買', コード: s(o.コード, 8), 名: s(o.名, 40), 株: Math.round(+o.株) || 0, 種類: s(o.種類, 6), 口座: s(o.口座, 6), 予定日: s(o.予定日, 10), 予定: s(o.予定, 4), 出した: s(o.出した, 16), 時: 今 }; };
/** d = { 日: '控える' ｜ '取消中', 注文 }。取消中 は 取引所が開く時刻（8:00 か 12:05）まで待って、時計が取り消す */
export async function 日の口(d, 倉, 今) {
  今 = 今 || Date.now(); const o = d.注文 && typeof d.注文 === 'object' ? 日の形(d.注文, 今) : null; if (!o || !o.番号 || !['控える', '取消中'].includes(d.日)) return { わけ: '形がちがう' };
  if (d.日 === '取消中') { const 分々 = Math.floor((今 + 9 * 時) % 日 / 分), 開 = 分々 >= 390 && 分々 < 480 ? 480 : 分々 >= 690 && 分々 < 725 ? 725 : 0; if (!開) return { わけ: '今は 取消中 にする時間ではない' }; o.いつ = 今 - 今 % 分 + (開 - 分々) * 分; o.状 = '取消中'; } else o.状 = '取消';
  return { 日の控え: await 控えを替える(倉, 列 => { const 前 = 列.find(x => x.番号 === o.番号); if (前) { if (前.状 === '取消') return false; Object.assign(前, o); } else 列.push(o); }) };
}
/** 5分ごと: 取消中 の物を 時刻が来たら取り消す（日本の朝8時台・昼12時台だけ見る） */
export async function 日の時計(倉, 取り消す, 今) {
  今 = 今 || Date.now(); const h = Math.floor((今 + 9 * 時) % 日 / 時); if (h !== 8 && h !== 12) return '休み';
  const 待 = (await 控えを読む(倉)).列.filter(x => x.状 === '取消中' && 今 >= x.いつ); if (!待.length) return 'なし';
  for (const o of 待) {
    let r = null; try { r = await 取り消す(o.番号); } catch (e) { } if (!r) continue; // つながらない時は 次の5分でもう一度
    await 控えを替える(倉, 列 => { const x = 列.find(y => y.番号 === o.番号); if (!x) return false; x.状 = r.帳 ? '取消' : '取り消せなかった'; x.わけ = r.帳 ? '' : String(r.わけ || '').slice(0, 60); });
  }
  return '見た';
}
/** 終わりの値段を 1日1回だけ取っておく（画面を開かない日も 値動きの線が途切れないように）。取れない日は 20分おきに6回まで。取れた日は 倉も Google も呼ばない */
const 値の日 = '米の値の日', 終わった回 = 今 => { for (let i = 0; i < 12; i++) { const t = 米の時間(new Date(今 - i * 日).toISOString().slice(0, 10)); if (t && 今 >= t.終 + 30 * 分) return t; } return null; };
let 取れた日 = '';
export async function 終わりの値を取っておく(倉, 値を聞く, 今) {
  const t = 終わった回(今); if (!t || 取れた日 === t.日) return '済み';
  const r = await 倉.kabu({ 読む: [値の日] }); let 前 = null; try { 前 = r[値の日] ? JSON.parse(r[値の日][0]) : null; } catch (e) { }
  if (前 && 前.日 === t.日 && (前.済 || 前.回 >= 6)) { 取れた日 = t.日; return '済み'; }
  await 足しを読む(倉); let j = null, わけ = ''; try { j = await 値を聞く(足した番号()); } catch (e) { わけ = String(e && e.message || e).slice(0, 80); }
  const 本 = (j && j.日々 && j.日々[t.日]) || {}, 数 = Object.keys(本).filter(c => 米の会社[c] && 本[c].値 > 0 && !本[c].時).length, 済 = 数 === Object.keys(米の会社).length;
  await 倉.kabu({ 書く: [[値の日, JSON.stringify({ 日: t.日, 済, 数, 回: (前 && 前.日 === t.日 ? 前.回 : 0) + 1, わけ: 済 ? '' : (わけ || (j ? j.わけ || '値が足りない' : '道がまだない')) })]] });
  if (済) 取れた日 = t.日; return 済 ? '取れた' : 'まだ';
}
/** 時計（5分ごとに呼ばれる）: 注文が待っている時だけ、取引が始まって25分たってから 20分おきに決めに行く。画面を開かなくても 夜中に買える */
export async function 米の時計(env, 倉, 値を聞く, 今) {
  今 = 今 || Date.now(); if (Math.floor(今 / (5 * 分)) % 4) return '休み';
  try { if (await 終わりの値を取っておく(倉, 値を聞く, 今) === '取れた') return '値を取った'; } catch (e) { } // 倉がお休みの時も 注文のほうは見に行く
  const 日々 = [0, 1].map(i => 米の時間(new Date(今 - i * 日).toISOString().slice(0, 10))).filter(Boolean), 中 = 日々.some(t => 今 >= t.始 + 25 * 分 && 今 < t.終 + 時);
  // 閉まっている間は1時間に1回だけ、決まっていない注文が残っていないかを見る（倉が止まっていた夜の分を、戻ってから決める）
  if (!中 && Math.floor(今 / (5 * 分)) % 12) return '休み';
  let 帳; try { 帳 = await 読む(倉); } catch (e) { if (中) try { await 値を聞く(足した番号()); } catch (e2) { } return '倉がお休み'; } // 倉が読めない夜も、始まりの値段だけは Google の側に残しておく（あとから その値段で決められるように）
  if (!帳.注文.some(o => { const t = 米の時間(o.予定日); return t && 今 >= t.始 + 25 * 分; })) return 'なし';
  const r = await 米の口({ 米: '様子' }, env, 倉, 値を聞く, 今); return r.帳 && r.帳.注文.length < 帳.注文.length ? '決めた' : 'まだ';
}
