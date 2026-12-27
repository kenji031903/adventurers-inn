// めくる図の棚（門の /_mekuru）2026-12-27 セツナ。めくって読む図の頁（HTML 1枚）を、本人確認（Access）を通った人にだけ渡す
// ・頁の中身は この置き場（公開）に書かない。別の所で作った頁が ドライブの受け渡し箱に「めくる図_….json」で届き、門が取りこんで 倉の別の部屋 'めくる図の倉' にしまう。取りこんだら箱から片づける
//   新しい鍵はいらない（受け渡し箱は 宿の前からの道）。届く物 = { 形: 'めくる図1', 名: 半角の短い名, 題, 中: HTML } ／ 下げる時 = { 形, 名, 下げる: true }
// ・同じ名は いちばん新しい1枚だけ持つ。版 = 中身の印（同じ中身なら書かない）
// ・箱を見るのは 画面が開いた時だけ・1分に1回まで（宿への呼び出しを増やさない）
// ・12-27 同じ棚の形で もう1種「問い」（頼みに 棚: '問い' を付ける）。窓 過去問 が読む 試験の紙と 問いの束（字の JSON）。倉の部屋と 箱での名（問いの束_….json）が別なだけで、しまい方は同じ
//   POST { 一覧: true } → { 図: [{ 名, 題, 版, 時 }] }（新しい順。時 = 中身が変わった時。12-28 知識の書庫 の新着に並べるため） ｜ { 読む: 名, 版 } → { 同じ: true } か { 名, 題, 版, 中 } か { 無: true } ｜ { 箱: true, 続き? } → { 図: […], 新: 取りこんだ数, 残?: まだ箱にある数, わけ? }（残 がある時だけ 続き で すぐ もう1回聞いてよい）
export const 名の形 = /^[a-z0-9-]{1,40}$/, 中の上 = 1500000, 数の上 = 30, 見る間 = 60e3;
export const 棚々 = {
  図: { 倉: 'めくる図の倉', 形: 'めくる図1', 箱の名: /^めくる図_[^/]*\.json$/, 中よし: 中 => /^<!doctype html>/i.test(中) },
  問い: { 上: 120, 一度: 8, 倉: '問いの倉', 形: '問いの束1', 箱の名: /^問いの束_[^/]*\.json$/, 中よし: 中 => { try { const x = JSON.parse(中); return Array.isArray(x.分野) && (x.種 === '試験' ? Array.isArray(x.回) && Array.isArray(x.単元) : Array.isArray(x.問) && x.問.length > 0); } catch (e) { return false; } } }
};
export const 棚を見る = d => 棚々[d && d.棚 === '問い' ? '問い' : '図'];

// ---------- 倉の中（Durable Object）。sql は宿の倉と同じ 数えつきの物
export function めくる図の帳(sql, d, 覚え) {
  const 今 = d.今 || Date.now();
  if (!覚え.表) { sql.exec('CREATE TABLE IF NOT EXISTS mekuru (k TEXT PRIMARY KEY, dai TEXT, han TEXT, body TEXT, t INTEGER)'); sql.exec('SELECT k FROM mekuru LIMIT 1').toArray(); 覚え.表 = true; }
  if (d.する === '一覧') return sql.exec('SELECT k, dai, han, t FROM mekuru ORDER BY t DESC').toArray().map(r => ({ 名: r.k, 題: r.dai, 版: r.han, 時: r.t }));
  if (d.する === '読む') { const r = sql.exec('SELECT k, dai, han, body FROM mekuru WHERE k = ?', d.名).toArray()[0]; return !r ? { 無: true } : d.版 && d.版 === r.han ? { 同じ: true } : { 名: r.k, 題: r.dai, 版: r.han, 中: r.body }; }
  if (d.する === '見てよい') { if (覚え.見た && 今 - 覚え.見た < 見る間) return false; 覚え.見た = 今; return true; }
  if (d.する === '下げる') { sql.exec('DELETE FROM mekuru WHERE k = ?', d.名); return true; }
  if (d.する === '置く') {
    const 前 = sql.exec('SELECT dai, han FROM mekuru WHERE k = ?', d.名).toArray()[0]; if (前 && 前.han === d.版 && 前.dai === d.題) return false;
    if (!前 && sql.exec('SELECT COUNT(*) AS c FROM mekuru').one().c >= (d.上 || 数の上)) return false;
    sql.exec('INSERT INTO mekuru (k, dai, han, body, t) VALUES (?, ?, ?, ?, ?) ON CONFLICT(k) DO UPDATE SET dai = excluded.dai, han = excluded.han, body = excluded.body, t = excluded.t', d.名, d.題, d.版, d.中, 今); return true;
  }
  return null;
}

// ---------- 門の口。倉 = 'めくる図の倉' の口（mekuru を持つ）。種 = 棚々 の1つ。箱(する, データ) = 受け渡し箱（一覧・取り出す・片づけ）
export async function めくる図の口(d, 倉, 箱, 種 = 棚を見る(d)) {
  if (d && d.一覧) return { 番号: 200, 本体: { 図: await 倉.mekuru({ する: '一覧' }) } };
  if (d && typeof d.読む === 'string') return 名の形.test(d.読む) ? { 番号: 200, 本体: await 倉.mekuru({ する: '読む', 名: d.読む, 版: String(d.版 || '').slice(0, 40) }) } : { 番号: 400, 本体: { わけ: '名の形がちがう' } };
  if (d && d.箱) { const r = d.続き || await 倉.mekuru({ する: '見てよい' }) ? await 箱から取る(倉, 箱, 種) : { 新: 0 }; return { 番号: 200, 本体: Object.assign(r, { 図: await 倉.mekuru({ する: '一覧' }) }) }; }
  return { 番号: 400, 本体: { わけ: '形がちがう' } };
}
async function 箱から取る(倉, 箱, 種) {
  let 新 = 0, わけ = ''; const l = await 箱('一覧', {}); if (!l || !Array.isArray(l.品)) return { 新, わけ: '受け渡し箱が読めない' };
  const 列 = l.品.filter(x => x && !x.棚 && 種.箱の名.test(x.名前 || '')).sort((a, b) => a.更新 - b.更新);
  const 組 = 列.slice(0, 種.一度 || 3), 残 = 列.length - 組.length, 荷 = await Promise.all(組.map(x => 箱('取り出す', { id: x.id, 名前: x.名前 }).then(f => { try { return JSON.parse(f.文); } catch (e) { return null; } }, () => null))), 済 = []; // 取り出しは いちどに（1つずつだと 数が多い時に待たせる）。しまうのは 古い順
  for (let i = 0; i < 組.length; i++) {
    const p = 荷[i]; if (!形がよい(p, 種)) { わけ = '形のちがう物が 受け渡し箱にある'; continue; } // 片づけない（だれかが見て直せるように）
    if (p.下げる) await 倉.mekuru({ する: '下げる', 名: p.名 }); else if (await 倉.mekuru({ する: '置く', 名: p.名, 題: p.題, 中: p.中, 版: await 印(p.中), 上: 種.上 })) 新++;
    済.push(組[i]);
  }
  await Promise.all(済.map(x => 箱('片づけ', { id: x.id, 名前: x.名前 }).catch(() => 0))); // 片づけそこねても、次に同じ中身をもう1回見るだけ
  return Object.assign({ 新 }, 済.length && 残 > 0 ? { 残 } : {}, わけ ? { わけ } : {});
}
function 形がよい(p, 種) { return !!p && p.形 === 種.形 && 名の形.test(p.名 || '') && (p.下げる === true || (typeof p.題 === 'string' && p.題.length > 0 && p.題.length <= 40 && typeof p.中 === 'string' && p.中.length <= 中の上 && 種.中よし(p.中))); }
async function 印(文) { const h = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(文))); return Array.from(h.slice(0, 8), b => b.toString(16).padStart(2, '0')).join(''); }
