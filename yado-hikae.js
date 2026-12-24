// チャットの控え（2026-12-24 セツナ・けんじ「宿全体を見てみて、気になるとこ」）: 門の話の帳は 60日・3000行で古い方から消える。消える前に 月ごとに ドライブの書庫へ残す
//   ・置き場は 資料室/宿/チャットの控え（けんじだけの棚。共有もリンクも作らない）。1枚 6万字まで、1つの月が いっぱいになったら その2・その3…
//   ・残すのは 3日たって落ち着いた話（既読や返事の直しが たいてい もう来ない頃）。1日に多くて4枚、1枚につき 宿の口を2回（書く・読み返す）
//   ・書いたあとに もう1度読み返し、同じと分かった行だけに 印（hikae）を付ける。消せるのは 印のある行だけ。残せない間は 何日たっても・何行あっても 消さない
//   ・印には中身の指紋も持つ。残したあとで変わった行は、消さずに 残し直す
//   ・秘密の部屋と石ころは もともと話の帳に入らないので、ここにも入らない。仕組みの知らせ（裏の行）と 空の行は 写さない（今までどおり 60日で消える）
export const 控えの根 = 'v:資料室', 控えの棚 = ['宿', 'チャットの控え'];
const 一日 = 864e5, 字の上 = 60000, 行の上 = 500, 少ない = 200, 落ち着く日 = 3, 帳の上 = 3000, 多い = 2500, 一回に消す = 1000;
const 曜 = '日月火水木金土', 二 = n => String(n).padStart(2, '0'), 日本 = t => new Date((+t || 0) + 9 * 3600e3);
const 月の名 = t => 日本(t).toISOString().slice(0, 7), 月の終わり = 月 => { const [y, m] = 月.split('-').map(Number); return Date.UTC(y, m, 1) - 9 * 3600e3; };
const 日の字 = t => { const d = 日本(t); return (d.getUTCMonth() + 1) + '月' + d.getUTCDate() + '日（' + 曜[d.getUTCDay()] + '）'; }, 時の字 = t => { const d = 日本(t); return d.getUTCHours() + ':' + 二(d.getUTCMinutes()); };
// 裏の行（chat-koe/塊/話の帳.js の 裏を見る と同じ。試し/話の控えの試し.js が そろっているか見る）
const 裏の知らせ = /^📨 /, 裏の頼み = /^\s*(?:(?:（返事の形[^）]*）\s*)?【文書の窓】|あなたは(?:メイン|話す係)の愛莉(?:（このチャットの名前は|が裏で建てた)|（自動[）・]|続き。\s*node 塊\/|<task-notification|\[SYSTEM NOTIFICATION|This session is being continued)/, 裏の英語 = /which you asked to be notified about,\s*is idle now|automated notice|not a message from a person/i;
export function 裏か(x) {
  if (x.道 !== '写し' || x.部屋 === '雑談' || /^招待\//.test(String(x.部屋 || ''))) return false;
  const t = String(x.文 || '');
  return x.だれ === '知らせ' ? 裏の知らせ.test(t) : x.だれ === 'けんじ' ? 裏の頼み.test(t) : x.だれ === '愛莉' || x.だれ === 'セツナ' ? (裏の英語.test(t) && t.length < 1200) || /《元》[\s\S]*《新》|《下書き》/.test(t) : false;
}
const 荷の名 = x => (Array.isArray(x.荷) ? x.荷 : []).map(y => String(y && y.名 || '').replace(/\s+/g, ' ').slice(0, 80)).filter(Boolean);
const 写さない = x => !x || 裏か(x) || (!String(x.文 || '').trim() && !荷の名(x).length);
// 1つの話を紙の字に
function 行の字(x) {
  const 先 = Array.isArray(x.宛先) ? x.宛先.join('・') : typeof x.宛先 === 'string' ? x.宛先 : '', 部屋 = x.部屋 && x.部屋 !== 'みんな' ? '（' + x.部屋 + '）' : '', 荷 = 荷の名(x);
  return '**' + String(x.だれ || '？') + '** ' + 時の字(x.時) + 部屋 + (先 && x.だれ === 'けんじ' ? ' → ' + 先 : '') + '\n\n' + String(x.文 || '').replace(/\r\n?/g, '\n').trim() + (荷.length ? '\n\n📎 ' + 荷.join('、') : '') + '\n';
}
export function 指紋(s) { let a = 0xdeadbeef, b = 0x41c6ce57; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909); return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36) + '.' + s.length; }
const 読む = b => { try { return JSON.parse(b); } catch (e) { return null; } }, 行の指紋 = x => 指紋([x.だれ, Math.floor(+x.時 || 0), x.部屋 || '', x.文 || '', 荷の名(x).join('/')].join('\u0001'));
function 表(sql) {
  sql.exec('CREATE TABLE IF NOT EXISTS hikae (id TEXT PRIMARY KEY, kami INTEGER, shi TEXT) WITHOUT ROWID'); // kami = どの紙か（0 = 写さない行）
  sql.exec('CREATE TABLE IF NOT EXISTS hikae_kami (n INTEGER PRIMARY KEY, tsuki TEXT, ban INTEGER, mei TEXT, kazu INTEGER, kara INTEGER, made INTEGER, t INTEGER, machi TEXT)'); // machi = まだ確かめ終わっていない紙の中身（確かめたら空）
}
const 紙へ = r => Object.assign(JSON.parse(r.machi), { n: r.n });
// つぎに残す1枚 → { n, 題, 文, 印, 行, 書いた? } か null。1度えらんだ紙は 確かめ終わるまで同じ物を出す（やり直しても 紙が増えない・中身がずれない）
export function 控えを選ぶ(sql, 今) {
  表(sql); const 前 = sql.exec("SELECT n, machi FROM hikae_kami WHERE machi != '' ORDER BY n LIMIT 1").toArray()[0]; if (前) return 紙へ(前);
  const 全 = sql.exec('SELECT COUNT(*) AS n FROM hanashi').one().n, 詰 = 全 > 多い, 境 = Math.floor((今 + 9 * 3600e3) / 一日) * 一日 - 9 * 3600e3 - (詰 ? 1 : 落ち着く日) * 一日;
  const 候 = sql.exec("SELECT id, j FROM (SELECT id, COALESCE(NULLIF(CAST(json_extract(body, '$.\"時\"') AS INTEGER), 0), t) AS j FROM hanashi WHERE NOT EXISTS (SELECT 1 FROM hikae WHERE hikae.id = hanashi.id)) WHERE j < ? ORDER BY j, id", 境).toArray(); if (!候.length) return null;
  const 月 = 月の名(候[0].j), 組 = 候.filter(r => 月の名(r.j) === 月); if (!詰 && 組.length < 少ない && 月の終わり(月) > 境) return null; // まだ少ない今月は 待つ（紙を細かくしない）
  const 行 = [], 部 = []; let 字 = 0, 前の日 = '', から = 0, まで = 0;
  for (const r of 組) {
    if (行.length >= 行の上) break; const b = sql.exec('SELECT body FROM hanashi WHERE id = ?', r.id).toArray()[0], x = b && 読む(b.body); if (!x || 写さない(x)) { sql.exec("INSERT OR REPLACE INTO hikae (id, kami, shi) VALUES (?, 0, '')", r.id); continue; }
    x.時 = r.j; const 日 = 日の字(r.j), s = (日 !== 前の日 ? '\n## ' + 日 + '\n\n' : '\n') + 行の字(x); if (行.length && 字 + s.length > 字の上) break;
    部.push(s); 字 += s.length; 前の日 = 日; 行.push([r.id, 行の指紋(x)]); から = から || r.j; まで = r.j;
  }
  if (!行.length) return 組.length ? 控えを選ぶ(sql, 今) : null;
  const 番 = (sql.exec('SELECT MAX(ban) AS b FROM hikae_kami WHERE tsuki = ?', 月).toArray()[0].b || 0) + 1, 題 = 'チャットの控え ' + 月 + ' その' + 番, [y, m] = 月.split('-');
  const 文 = '# チャットの控え ' + y + '年' + (+m) + '月 その' + 番 + '\n\n' + 日の字(から) + ' 〜 ' + 日の字(まで) + '、' + 行.length + 'こ。宿の門が 古い話を消す前に 自分で残した写し。\n' + 部.join('');
  const 紙 = { 題, 文, 印: 'hikae-' + 月 + '-' + 番 + '-' + 指紋(文).replace('.', '_'), 行 };
  const n = (sql.exec('SELECT MAX(n) AS n FROM hikae_kami').toArray()[0].n || 0) + 1; sql.exec('INSERT INTO hikae_kami (n, tsuki, ban, mei, kazu, kara, made, t, machi) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)', n, 月, 番, '', 行.length, から, まで, 今, JSON.stringify(紙));
  return Object.assign(紙, { n });
}
// 書けた場所を先に覚える（読み返しでつまずいても、次は 読み返しからやり直す）
export function 控えを書いた(sql, n, 所) { 表(sql); const r = sql.exec("SELECT n, machi FROM hikae_kami WHERE n = ? AND machi != ''", n).toArray()[0]; if (!r) return false; const p = JSON.parse(r.machi); p.書いた = 所; sql.exec('UPDATE hikae_kami SET mei = ?, machi = ? WHERE n = ?', 所.名, JSON.stringify(p), n); return true; }
export function 控えた(sql, n, 今) {
  表(sql); const r = sql.exec("SELECT n, machi FROM hikae_kami WHERE n = ? AND machi != ''", n).toArray()[0]; if (!r) return 0; const p = JSON.parse(r.machi); if (!p.書いた) return 0;
  for (const [id, shi] of p.行) sql.exec('INSERT OR REPLACE INTO hikae (id, kami, shi) VALUES (?, ?, ?)', id, n, shi);
  sql.exec("UPDATE hikae_kami SET machi = '', t = ? WHERE n = ?", 今, n); return p.行.length;
}
// 古い話を消す（1日1回の片づけから）。印があって 中身も残した時のままの行だけ
export function 古い話を消す(sql, 今) {
  表(sql); const 全 = sql.exec('SELECT COUNT(*) AS n FROM hanashi').one().n, 出 = { 消した: 0, 残した: 0 }, 見た = new Set();
  const 見る = 列 => { for (const { id } of 列) { if (見た.has(id) || 出.消した >= 一回に消す) continue; 見た.add(id);
    const b = sql.exec('SELECT body, t FROM hanashi WHERE id = ?', id).toArray()[0]; if (!b) continue; const x = 読む(b.body), k = sql.exec('SELECT shi FROM hikae WHERE id = ?', id).toArray()[0]; if (x && !+x.時) x.時 = b.t;
    if (写さない(x) || (k && k.shi && k.shi === 行の指紋(x))) { sql.exec('DELETE FROM hanashi WHERE id = ?', id); 出.消した++; } else { if (k) sql.exec('DELETE FROM hikae WHERE id = ?', id); 出.残した++; }
  } };
  見る(sql.exec('SELECT id FROM hanashi WHERE t < ? ORDER BY t LIMIT ?', 今 - 60 * 一日, 一回に消す).toArray());
  if (全 - 出.消した > 帳の上) 見る(sql.exec('SELECT id FROM hanashi ORDER BY t LIMIT ?', Math.min(一回に消す, 全 - 出.消した - 帳の上)).toArray());
  return 出;
}
// 画面へ出る文は メールアドレスが伏せてある・行の終わりの空きが落ちることがあるので、そこだけならして くらべる
const ならす = t => String(t).replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '（メールアドレス）').replace(/\s+/g, '');
// 書いて、読み返して、同じなら印を付ける。口で(塊, する, データ) → 答え。だめな時は わけを投げる（印は付かない＝消えない）
export async function 控えを残す(紙, 口で, 帳) {
  let 所 = 紙.書いた;
  if (!所) {
    const r = await 口で('書庫に書く', '作る', { 根: 控えの根, 段: 控えの棚, 題: 紙.題, 文: 紙.文, 印: 紙.印 }); if (!r || !r.名) throw new Error('書けない: ' + String(r && (r.わけ || r.まちがい) || '返事がない').slice(0, 100));
    所 = { 根: r.根 || 控えの根, 段: Array.isArray(r.段) ? r.段 : 控えの棚, 名: String(r.名) }; await 帳.hikae_kaita(紙.n, 所);
  }
  const k = await 口で('知識の書庫', '木を読む', { 根: 所.根, 道: 所.段.concat([所.名]) }); if (!k || typeof k.文 !== 'string') throw new Error('読み返せない: ' + String(k && (k.わけ || k.まちがい) || '返事がない').slice(0, 100));
  if (k.途中 || ならす(k.文) !== ならす(紙.文)) throw new Error('読み返したら ちがう（' + k.文.length + '字 / ' + 紙.文.length + '字）');
  return 帳.hikae_sunda(紙.n);
}
