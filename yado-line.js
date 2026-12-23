// LINE の倉（門の側）版1 2026-12-22 セツナ
// ケンジ「ラインの通知を読めるじゃん？ 特定の人だけ宿のチャットに映すことってできる？」
// ・ケンジが選んだ人の LINE の文だけを、小窓（スマホ）が /_line に届ける。パソコンの宿はここから読む。
// ・相手の人の私的な言葉なので、宿の話の帳・答えの帳・写し とは別の倉（Durable Object の別の部屋 'LINEの倉'）に置く。
//   愛莉たちの手紙・呼び鈴（合鍵）・先回りの温め は、この倉を開けない（/_line は Access を通った本人だけ。合鍵は 403）
// ・1通は1回だけ書く: 鍵は（部屋・時・id）で、同じ通知の出し直しは入らない。索引は作らない（索引も1行に数えられるため WITHOUT ROWID の1枚だけ）
// ・30日・1部屋300通・ぜんぶで3000通まで。部屋ごと・全部を消せる。消した印（消した時）より前の文は、あとから届いても入れない
export const 日数 = 30, 部屋の上限 = 300, 全部の上限 = 3000;
const 部屋の形 = /^[0-9a-f]{16}$/, 文の形 = /^[0-9a-f]{8,32}$/;

function 表(sql) {
  sql.exec('CREATE TABLE IF NOT EXISTS line_heya (id TEXT PRIMARY KEY, na TEXT, kumi INTEGER, t INTEGER, kesu INTEGER) WITHOUT ROWID');
  sql.exec('CREATE TABLE IF NOT EXISTS line_bun (heya TEXT, t INTEGER, id TEXT, who TEXT, ji INTEGER, body TEXT, shu TEXT, r INTEGER, PRIMARY KEY (heya, t, id)) WITHOUT ROWID');
}
function 行(r) { return { id: r.id, 部屋: r.heya, 時: r.t, だれ: r.who, 自: !!r.ji, 文: r.body, 種: r.shu }; }
function 消した印(sql) { const o = {}; for (const r of sql.exec('SELECT id, kesu FROM line_heya WHERE kesu > 0').toArray()) o[r.id] = r.kesu; return o; }

// 覚え = この倉が起きている間だけの覚え { 最後: 最後に変わった時, 片: 前に片づけた時, 表: 表を作ったか }
export function LINEの帳(sql, d, 覚え, 今) {
  今 = 今 || Date.now(); d = d && typeof d === 'object' ? d : {};
  if (!覚え.表) { 表(sql); 覚え.表 = true; }
  const 変わった = () => { 覚え.最後 = Math.max(今, (覚え.最後 || 0) + 1); };

  // 全部消す（「スマホの中だけ」に切りかえた時も）
  if (d.全部消す) {
    sql.exec('DELETE FROM line_bun');
    sql.exec('UPDATE line_heya SET kesu = ?, na = ? WHERE kesu < ? OR na <> ?', 今, '', 今, '');
    変わった(); return { 済: true, 今, 消した: 消した印(sql) };
  }
  // 部屋を消す: 文も名前も消し、印（id と消した時）だけ残す
  if (d.部屋を消す !== undefined) {
    const id = String(d.部屋を消す); if (!部屋の形.test(id)) return { わけ: '部屋の形がちがう' };
    sql.exec('DELETE FROM line_bun WHERE heya = ?', id);
    sql.exec('INSERT INTO line_heya (id, na, kumi, t, kesu) VALUES (?, ?, 0, 0, ?) ON CONFLICT(id) DO UPDATE SET na = excluded.na, kesu = excluded.kesu', id, '', 今);
    変わった(); return { 済: true, 今, 消した: 消した印(sql) };
  }
  // 小窓が届ける: { 足す: [{id, 部屋, 時, だれ, 自, 文, 種}], 部屋々: [{id, 名, 組, 選んだ時}] }
  if (Array.isArray(d.足す) || Array.isArray(d.部屋々)) {
    const 部屋 = {}; for (const r of sql.exec('SELECT id, na, kumi, t, kesu FROM line_heya').toArray()) 部屋[r.id] = r;
    let 書いた = 0, 受けた = 0;
    for (const x of (d.部屋々 || []).slice(0, 60)) {
      const id = String(x && x.id || ''); if (!部屋の形.test(id)) continue;
      const na = String(x.名 || '').slice(0, 80), kumi = x.組 ? 1 : 0, t = Math.min(今, Math.max(0, +x.選んだ時 || 0)), 前 = 部屋[id];
      if (前 && 前.kesu && t <= 前.kesu) continue; // 消したあとに選び直していない: 戻さない
      const kesu = 0;
      if (前 && 前.na === na && 前.kumi === kumi && 前.t === t && 前.kesu === kesu) continue;
      sql.exec('INSERT INTO line_heya (id, na, kumi, t, kesu) VALUES (?, ?, ?, ?, ?) ON CONFLICT(id) DO UPDATE SET na = excluded.na, kumi = excluded.kumi, t = excluded.t, kesu = excluded.kesu', id, na, kumi, t, kesu);
      部屋[id] = { id, na, kumi, t, kesu }; 書いた++;
    }
    for (const x of (d.足す || []).slice(0, 100)) {
      const h = String(x && x.部屋 || ''), id = String(x && x.id || ''), t = Math.round(+x.時 || 0), 文 = String(x && x.文 || '').slice(0, 4000);
      if (!部屋の形.test(h) || !文の形.test(id) || !文 || !(t > 今 - 日数 * 864e5) || t > 今 + 600e3) { 受けた++; continue; } // 形ちがい・古すぎる分は 受けたことにして、送り直させない
      const r = 部屋[h]; 受けた++;
      if (!r || r.kesu || t < r.t - 864e5) continue; // 選んでいない・消した部屋には入れない
      const c = sql.exec('INSERT OR IGNORE INTO line_bun (heya, t, id, who, ji, body, shu, r) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', h, t, id, String(x.だれ || '').slice(0, 80), x.自 ? 1 : 0, 文, String(x.種 || '').slice(0, 12), 今);
      if (c.rowsWritten > 0) 書いた++;
    }
    if (書いた) 変わった();
    if (書いた && Math.random() < 0.03) { // 片づけは ときどき（12-24: 前は手元の覚えで1時間に1回のつもりが、倉が眠るたびに忘れて ほぼ毎回 表をぜんぶ読んでいた）
      for (const id of Object.keys(部屋)) {
        sql.exec('DELETE FROM line_bun WHERE heya = ? AND t < ?', id, 今 - 日数 * 864e5);
        const 境 = sql.exec('SELECT t FROM line_bun WHERE heya = ? ORDER BY t DESC LIMIT 1 OFFSET ?', id, 部屋の上限 - 1).toArray()[0];
        if (境) sql.exec('DELETE FROM line_bun WHERE heya = ? AND t < ?', id, 境.t);
      }
      const n = sql.exec('SELECT COUNT(*) AS n FROM line_bun').toArray()[0].n;
      if (n > 全部の上限) { const s = sql.exec('SELECT t FROM line_bun ORDER BY t ASC LIMIT 1 OFFSET ?', n - 全部の上限).toArray()[0]; if (s) sql.exec('DELETE FROM line_bun WHERE t < ?', s.t); }
    }
    return { 済: true, 受けた, 書いた, 今, 消した: 消した印(sql) };
  }
  // 読む: { 読む: true, から: 前に受けた 今 } → 変わっていなければ 変わりなし（倉を読まない）。はじめ（から 0）は部屋ごとに新しい60通
  if (d.読む) {
    const から = Math.max(0, +d.から || 0);
    if (から && 覚え.最後 && から >= 覚え.最後) return { 変わりなし: true, 今 };
    if (!覚え.最後) 覚え.最後 = 今;
    const 部屋々 = sql.exec('SELECT id, na, kumi, t FROM line_heya WHERE kesu = 0').toArray().map(r => ({ id: r.id, 名: r.na, 組: !!r.kumi, 選んだ時: r.t }));
    let 行々 = [];
    if (から) 行々 = sql.exec('SELECT * FROM line_bun WHERE r >= ? ORDER BY t ASC LIMIT 1000', から).toArray().map(行);
    else for (const h of 部屋々) 行々 = 行々.concat(sql.exec('SELECT * FROM line_bun WHERE heya = ? ORDER BY t DESC LIMIT 60', h.id).toArray().map(行));
    return { 部屋々, 行々, 今, 消した: 消した印(sql) };
  }
  // 前の話: { 部屋: id, 前: 時 }
  if (d.部屋) {
    const h = String(d.部屋); if (!部屋の形.test(h)) return { わけ: '部屋の形がちがう' };
    return { 行々: sql.exec('SELECT * FROM line_bun WHERE heya = ? AND t < ? ORDER BY t DESC LIMIT 60', h, +d.前 || 今 + 1).toArray().map(行), 今 };
  }
  return { わけ: '何をするかがない' };
}
