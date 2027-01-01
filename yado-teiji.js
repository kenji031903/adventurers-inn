// 定時の番（12-30 頼まれた事: 決まった時に動く物を全部並べ、やる・休む・時刻・頻度を1か所で変える）
// ・決めの置き場は 倉の共 '定時' だけ: { id: { 休, 時刻:'HH:MM', 毎:分, 曜, 変:変えた時 } }。無い・読めない = 今までどおり動く（止めない）
// ・発信・漫画・お手本は 前から自分の決めを持っている → ここには写しを作らず、その決めを読み書きするだけ（自: の付いた物）
// ・頼みを受け取る番・控え・索引・呼び鈴・注文の取り消しは、止めると宿が困るので 名簿に入れない
// ・パソコンの分は パソコンの台帳が元。5分ごとに 印が届き、返事で 決めを渡す（名簿の写しは ここに書かない）
const 日本 = 9 * 36e5, 分 = 6e4;
export const 曜々 = { 毎日: [0, 1, 2, 3, 4, 5, 6], 平日: [1, 2, 3, 4, 5], 土日: [0, 6], 月曜だけ: [1] };
export const パの毎 = [15, 30, 60, 180, 360];
export const 名簿 = [
  { id: '見まわり', 絵: '🩺', 名: '宿の見まわり', 役: '毎朝、宿が自分を見て、こわれた所を見つける', 時刻: '05:50', まで: '08:30', 注意: '休みの間は、宿がこわれても朝に気づけないよ' },
  { id: '集め', 絵: '📰', 名: '朝の集めもの', 役: '案件とニュースを、外の係が読んで集める。読んだ募集から 困りごとのカードも', 時刻: '07:35', まで: '08:30' },
  { id: 'よその板', 絵: '🗂️', 名: 'よその掲示板のまとめ', 役: '夜の番が読むまとめを作る', 時刻: '18:05', まで: '20:10' },
  { id: '株の理由', 絵: '📈', 名: '株の動いた理由さがし', 役: '待ちがある時だけ、1件ずつ探す（6時〜23時）', 毎: 5, 毎々: [5, 15, 30, 60] },
  { id: '米の注文', 絵: '🇺🇸', 名: 'アメリカの株の練習の注文', 役: '待っている練習の注文を、取引の時間に決める', 毎: 20, 毎々: [20, 40, 60] },
  { id: 'お手本', 絵: '🎓', 名: '株のお手本', 役: '練習の売り買いを、チェックの時に見せる', 自: '手本', いつ: '6時から10分ごと', 数々: [1, 2, 3, 4, 5], 数の字: '1日のチェック', 助: '回' },
  { id: '発信の予約', 絵: '📣', 名: 'X の予約を出す', 役: '「まとめてOK」を押した分を、決めた時間に出す', 自: '発信', いつ: '5分ごとに見る。出す時間は「発信」で' },
  { id: '発信の下書き', 絵: '✍️', 名: '朝の下書き足し', 役: '題材から、足りない分の下書きを作る', 自: '発信', いつ: '毎朝9時すぎに1回' },
  { id: '毎週の漫画', 絵: '🖍️', 名: '毎週の漫画', 役: '漫画を作って下書きに入れる。出すのは OK の後', 自: '発信', いつ: '金曜の朝 9:05 から', 数々: [1, 2, 3, 4, 5, 6, 7], 数の字: '週に', 助: '本' }
];
const 外 = { id: '決めの見まわり', 所: '外', 絵: '🧾', 名: '決めの帳の見まわり', 役: '入れたと書いた物が、本当に入っているかを見る', いつ: '毎朝 5:20', 固: '置き場（GitHub）の時計で動くので、ここからは変えられないよ。前回の ○✕ も、まだここには届かない' };
const 時刻か = t => typeof t === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(t), 分に = t => +t.slice(0, 2) * 60 + +t.slice(3);
export const 開く = 字 => { try { const v = JSON.parse(字); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; } catch (e) { return {}; } };
// 門の時計が、動かす前に聞く。決めが無ければ いつも true
export function 動くか(決め, id, 今) {
  const k = 決め && 決め[id]; if (!k || typeof k !== 'object') return true; if (k.休 === true) return false;
  const j = new Date(今 + 日本); if (曜々[k.曜] && !曜々[k.曜].includes(j.getUTCDay())) return false;
  if (時刻か(k.時刻) && j.getUTCHours() * 60 + j.getUTCMinutes() < 分に(k.時刻)) return false;
  return !(k.毎 >= 5) || Math.floor(今 / (5 * 分)) % Math.round(k.毎 / 5) === 0;
}
// 画面から来た変えを確かめて、決めに合わせる。パ = パソコンから届いた行々。だめなら { わけ }
export function 変える(決め, d, パ, 今) {
  const id = String(d && d.id || ''), 門 = 名簿.find(x => x.id === id && !x.自), 行 = 門 || (パ || []).find(x => x.id === id); if (!行) return { わけ: 'その定時は、見つからないよ' };
  const k = Object.assign({}, 決め[id]);
  if ('休' in d) { if (typeof d.休 !== 'boolean') return { わけ: '休みの形がちがうよ' }; if (d.休) k.休 = true; else delete k.休; }
  if ('時刻' in d) { if (!行.時刻 || !時刻か(d.時刻)) return { わけ: '時刻の形がちがうよ' }; if (門 && (d.時刻 < 門.時刻 || d.時刻 > 門.まで)) return { わけ: 門.時刻 + '〜' + 門.まで + ' の間で選んでね' }; if (d.時刻 === 行.時刻) delete k.時刻; else k.時刻 = d.時刻; }
  if ('毎' in d) { if (!行.毎 || !((門 ? 門.毎々 : パの毎).includes(d.毎) || d.毎 === 行.毎)) return { わけ: 'その頻度は選べないよ' }; if (d.毎 === 行.毎) delete k.毎; else k.毎 = d.毎; }
  if ('曜' in d) { if (!行.時刻 || !曜々[d.曜]) return { わけ: 'その曜日は選べないよ' }; if (d.曜 === '毎日') delete k.曜; else k.曜 = d.曜; }
  k.変 = 今; return { 決め: Object.assign({}, 決め, { [id]: k }) };
}
// 自分の決めを持つ物: 変えを、その持ち主の口の形にする
export function 持ち主へ(d, 覚え, 発) { // 覚え = 休む前の回数（お手本は 0回 が休みなので、戻す時に要る）
  if (d.id === '毎週の漫画') return { 発信: { 毎週の漫画: Object.assign({}, typeof d.休 === 'boolean' ? { 休み: d.休 } : {}, d.数 != null ? { 週: d.数 } : d.休 === false && !(発 && 発.漫画週) ? { 週: 1 } : {}) } };
  if (d.id === '発信の下書き' && typeof d.休 === 'boolean') return { 発信: { 自動: !d.休 } };
  if (d.id === '発信の予約' && typeof d.休 === 'boolean') return { 発信: { 止める: d.休 } };
  if (d.id === 'お手本') return { 手本: { 手本: '設定', 回数: d.数 != null ? d.数 : d.休 ? 0 : 覚え || 1 } };
  return null;
}
// パソコンから届いた印の形（決まった欄だけ・40行まで）。時は1時間きざみ（5分ごとに届いても、中身が同じなら倉へ書かない）
export function 印の形(x) {
  if (!x || x.形 !== '定時1' || !Array.isArray(x.行々)) return null; const 短 = (s, n) => String(s == null ? '' : s).slice(0, n);
  const 係 = Array.isArray(x.係) ? x.係.slice(0, 30).filter(k => k && k.なに && k.だれ && Array.isArray(k.何)).map(k => Object.assign({ 分: 短(k.分, 12), なに: 短(k.なに, 30), だれ: 短(k.だれ, 12), 何: k.何.slice(0, 4).map(s => 短(s, 40)), 所: 短(k.所, 20), ひとこと: 短(k.ひとこと, 100) }, /^blk-[^\s"<>]{1,40}#\d$/.test(k.定) ? { 定: k.定 } : {})) : null;
  return { ...(係 ? { 係 } : {}), 時: Math.floor((+x.時 || 0) / 36e5) * 36e5, 行々: x.行々.slice(0, 40).filter(r => r && /^blk-[^\s"<>]{1,40}#\d$/.test(r.id) && (時刻か(r.時刻) || r.毎 >= 5)).map(r => Object.assign({ id: r.id, 絵: 短(r.絵, 8), 名: 短(r.名, 30), 役: 短(r.役, 80) }, 時刻か(r.時刻) ? { 時刻: r.時刻 } : { 毎: Math.round(r.毎) }, +r.時 ? { 時: +r.時 } : {}, r.だめ ? { だめ: 短(r.だめ, 60) } : {})) };
}
export const パの決め = 決め => Object.fromEntries(Object.entries(決め).filter(([id]) => /^blk-/.test(id)));
// 1回の結果の字 → 印（動いていない回は null = 何も書かない）
export function 結果の印(r, だめ, 今) {
  if (だめ) return { 時: 今, だめ: String(だめ).slice(0, 60) }; const s = typeof r === 'string' ? r : '';
  if (!s || /^(休み|済|済み|待ち|動いている|混んでいる)$/.test(s)) return null;
  if (/だめ|倉がお休み/.test(s)) return { 時: 今, だめ: s.slice(0, 60) };
  return /^(なし|見た|まだ|裏)$/.test(s) ? { 時: 今, 静: true } : { 時: 今 }; // 静 = 見たけれど、する事が無かった（書くのは1時間に1回まで）
}
export function 印を足す(前, 新, 今) {
  const 出 = Object.assign({}, 前); let 変 = false;
  for (const [id, x] of Object.entries(新 || {})) { const p = 前[id]; if (x.静 && p && !p.だめ && 今 - p.時 < 59 * 分) continue; 出[id] = x.だめ ? { 時: x.時, だめ: x.だめ } : { 時: x.時 }; 変 = true; }
  return 変 ? 出 : null;
}
// 画面へ渡す一覧。発 = 発信の決め（null = 読めない）、手 = お手本の様子（null = 読めない）
export function 一覧(共, 発, 手) {
  const 値 = k => 共[k] ? 開く(共[k].値) : {}, 決め = 値('定時'), 印 = 値('定時の印'), パ = 値('定時の印PC'), 合わせ = (x, 所) => { const k = 決め[x.id] || {}; return Object.assign({}, x, { 所, 休: k.休 === true, 元: x.時刻 || x.毎, から: x.時刻, 曜: x.時刻 ? k.曜 || '毎日' : undefined }, x.時刻 ? { 時刻: k.時刻 || x.時刻 } : { 毎: k.毎 || x.毎, 毎々: x.毎々 || [...new Set([x.毎, ...パの毎])].sort((a, b) => a - b) }); };
  const 門 = 名簿.map(x => {
    if (!x.自) { const o = 合わせ(x, '門'), i = x.id === '見まわり' ? 共.見まわり && { 時: 共.見まわり.時 } : 印[x.id]; return Object.assign(o, i || {}); }
    const o = Object.assign({ 所: '門' }, x); delete o.自;
    if (x.自 === '手本') { const 帳 = 手 && 手.帳; if (!帳 || !帳.設定) return Object.assign(o, { 読めない: true }); const n = +帳.設定.回数 || 0, t = 手.時計; return Object.assign(o, { 休: n === 0, 数: n || undefined }, t && t.時 ? { 時: t.時, だめ: t.だめ || undefined } : 帳.見た ? { 時: 帳.見た } : {}); }
    if (!発) return Object.assign(o, { 読めない: true });
    if (x.id === '発信の予約') return Object.assign(o, { 休: !!発.止 }, 印.発信の予約 || {}, 発.口の異常 ? { だめ: String(発.口の異常).slice(0, 60) } : {});
    if (x.id === '発信の下書き') return Object.assign(o, { 休: !発.自動 }, 発.作った日 ? { 日: 発.作った日, だめ: /^下書きを0本/.test(発.記録 || '') ? String(発.記録).slice(0, 60) : undefined } : {});
    const 回 = 発.漫画の回; return Object.assign(o, { 休: !!発.漫画休み || !発.漫画週, 数: 発.漫画週 || undefined }, 回 ? { 日: 回.日, だめ: 回.済 ? undefined : '1本もできなかった' } : {});
  });
  return { 行々: 門.concat((パ.行々 || []).map(x => 合わせ(x, 'パ')), [外]), パの時: パ.時 || 0 };
}
