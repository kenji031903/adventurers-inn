// 見本の棚を 公開の束へ（12-27 けんじ「札で乗せると決めたものだけ、それでいこう」）2026-12-27 セツナ
//  組み立てのたびに mihon-no-dougu/作る.js が作る 見本の棚（chat-koe/tana/）から、載せると決めた働きの分だけを 公開の束に足す。入れるのは yado-koukai.js の1か所
// ・載せるかは 公開の倉の '載せる'（道の名の並び。初めは空）。宿に新しい働きが増えても、作業場で「載せる」にするまで 外には出ない
// ・宿の置き場が だれでも見られる間は 見本を足さない: 見本の中の字で検索すると、宿のコードと持ち主に着いてしまう。頁だけは いつもどおり出せる
// ・外す にした働き・宿から消えた紙は、束からも消す（消すのは この2つの棚の中だけ）
export const 宿の置き場 = 'kenji031903/adventurers-inn'; const 棚々 = ['mihon/ie/', 'kinou/'], 表の道 = 'kinou/hyou.js', いつも = [表の道, 'kinou/kinou.js'], 空の紙 = '/**/\n';
const 字に = s => new TextEncoder().encode(s), 字の物 = k => /\.(?:js|css|html)$/.test(k);
async function 印(u) { const h = 字に('blob ' + u.length + '\0'), a = new Uint8Array(h.length + u.length); a.set(h); a.set(u, h.length); return [...new Uint8Array(await crypto.subtle.digest('SHA-1', a))].map(b => b.toString(16).padStart(2, '0')).join(''); }
async function 棚から(env, 道) { // 門の中から 自分の静かなファイルを読む（index.html は 棚の名で）
  const r = await env.ASSETS.fetch('https://yado.invalid/chat-koe/tana/' + 道.replace(/(^|\/)index\.html$/, '$1').split('/').map(encodeURIComponent).join('/')); if (!r.ok) throw new Error('見本の棚の ' + 道 + ' が読めない'); return new Uint8Array(await r.arrayBuffer());
}
export async function 目録を読む(env) { try { const j = JSON.parse(new TextDecoder().decode(await 棚から(env, '目録.json'))); return j && j.型 === 1 && Array.isArray(j.機能) ? j : null; } catch (e) { return null; } }
async function 働きの印(目, m) { return (await 印(字に([...目.芯.filter(k => k !== 表の道), ...m.物].map(k => k + 目.印[k]).join('\n') + JSON.stringify([m.名, m.ひとこと, m.触り方])))).slice(0, 12); }
// 作業場の1枚へ: 働きの一覧と、載せるか・外に出ている形と同じか
export async function 見本の様子(env, 覚) {
  const 目 = await 目録を読む(env); if (!目) return { 無い: true, 機能: [] }; const 載 = 覚.載せる || [], 前 = 覚.見本の前 || {}, 機能 = [];
  for (const m of 目.機能) 機能.push({ 道: m.道, 名: m.名, ひとこと: m.ひとこと, 載せる: 載.includes(m.道), 様: !前[m.道] ? 'まだ' : 前[m.道] === await 働きの印(目, m) ? '同じ' : '新しい' });
  return { 機能, 止: 目.止 || [], まだ: 目.まだ || [], 消える: Object.keys(前).filter(k => !載.includes(k) || !目.機能.some(m => m.道 === k)).length };
}
export function 載せるを替える(覚, d) { const s = new Set(覚.載せる || []); if (!/^[a-z0-9-]{1,24}$/.test(String(d.道 || ''))) return null; if (d.入) s.add(d.道); else s.delete(d.道); return [...s]; }
async function だれでも見えるか(鍵) { try { const r = await fetch('https://api.github.com/repos/' + 宿の置き場, { signal: AbortSignal.timeout(8000), headers: { authorization: 'Bearer ' + 鍵, accept: 'application/vnd.github+json', 'user-agent': 'yado-koukai' } }); return r.status === 200 ? !(await r.json()).private : r.status === 404 ? false : null; } catch (e) { return null; } }
function 見はる(名, 文, 決) {
  const 困 = [], t = 文.replace(/[A-Za-z0-9+/=]{120,}/g, '…'), 言 = (何, m) => { if (困.length < 12) 困.push({ 何, 所: '見本 ' + 名 + '「' + t.slice(Math.max(0, m.index - 12), m.index + m[0].length + 12).replace(/\s+/g, ' ') + '」' }); };
  for (const [何, 形] of 決.見せない) { const m = new RegExp(形, 'iu').exec(t); if (m) 言(何, m); }
  const 家 = 決.住所.replace(/^https:\/\//, '').replace(/\/$/, ''); for (const m of t.matchAll(/https?:\/\/([a-z0-9][a-z0-9.-]*\.[a-z]{2,})/gi)) { const h = m[1].toLowerCase(); if (h !== 家 && !決.知っている先.some(k => k.split('/')[0] === h)) 言('知らない行き先', m); } return 困;
}
// 束に足す物を決める。棚 = { 決, 物: Map(道 → 印) }、頁が使う = 頁に kinou/ への道があるか
//  → { 要る: Map(道 → { 印, 文 か u8 }), 消す: [道], 変: [名], 困, 待ち, 前: 出したあとに覚える印 }
export async function 見本の荷(env, 覚, 棚, 鍵, 頁が使う) {
  const 目 = await 目録を読む(env), 載 = 覚.載せる || [], 選 = 目 ? 目.機能.filter(m => 載.includes(m.道)) : [], 前 = 覚.見本の前 || {}, 今ある = [...棚.物.keys()].filter(k => 棚々.some(d => k.startsWith(d))), 出 = { 要る: new Map(), 消す: [], 変: [], 困: [], 待ち: '', 前 };
  const 空で = async () => { if (頁が使う) for (const k of いつも) if (!棚.物.has(k)) 出.要る.set(k, { 文: 空の紙, 印: await 印(字に(空の紙)) }); return 出; }; // 頁の側に置く場所だけ先に出来ている時
  if (!目) { if (載.length) 出.待ち = '見本の棚を まだ作れていないよ'; return 空で(); }
  if (!選.length) { 出.消す = 今ある.filter(k => !(頁が使う && いつも.includes(k))); 出.前 = {}; if (頁が使う) for (const k of いつも) { const i = await 印(字に(空の紙)); if (棚.物.get(k) !== i) 出.要る.set(k, { 文: 空の紙, 印: i }); } 出.変 = Object.keys(前).map(() => '見本を外す').slice(0, 1); return 出; }
  const 見え = await だれでも見えるか(鍵); if (見え !== false) { 出.待ち = 見え ? '宿のコードの置き場が まだ だれでも見られる形だから、見本は 足さないでおくね（見本の字で検索すると 宿のコードに着いてしまう）。置き場を 非公開にしたら 出せるよ' : '宿のコードの置き場が 非公開かを 確かめられなかったよ。少しおいて もう一度'; return 空で(); }
  const 道々 = new Set([...目.芯, ...選.flatMap(m => m.物)]), 表 = '機能の表=' + JSON.stringify(選.map(m => ({ 道: m.道, 名: m.名, ひとこと: m.ひとこと, 触り方: m.触り方, 組: m.組, 窓: m.窓, 隠す: m.隠す, 塊: m.塊, 読む: m.読む }))) + ';\n';
  for (const k of 道々) {
    if (!棚々.some(d => k.startsWith(d)) || /(^|\/)\.\.?(\/|$)/.test(k)) throw new Error('見本の棚の形がちがう');
    const i = k === 表の道 ? await 印(字に(表)) : 目.印[k]; if (棚.物.get(k) === i) continue;
    if (k === 表の道) { 出.困.push(...見はる(k, 表, 棚.決)); 出.要る.set(k, { 印: i, 文: 表 }); continue; }
    const u8 = await 棚から(env, k); if (await 印(u8) !== i) throw new Error('見本の棚の ' + k + ' が 目録とちがう'); if (!字の物(k)) { 出.要る.set(k, { 印: i, u8 }); continue; }
    const 文 = new TextDecoder().decode(u8); 出.困.push(...見はる(k, 文, 棚.決)); 出.要る.set(k, { 印: i, 文 });
  }
  出.消す = 今ある.filter(k => !道々.has(k)); 出.前 = {}; for (const m of 選) { const i = 出.前[m.道] = await 働きの印(目, m); if (前[m.道] !== i) 出.変.push(m.名); }
  if (!出.変.length && (出.消す.length || 出.要る.size)) 出.変.push('一覧'); if (出.困.length) { 出.要る.clear(); 出.消す = []; 出.前 = 前; return 空で(); } return 出; // 1つでも見つかったら 見本は足さない（頁は出せる）
}
