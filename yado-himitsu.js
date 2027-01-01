// 秘密の倉（門の /_himitsu）2026-12-23 セツナ。ケンジ「昔の宿の中に動画とかが入ってて、そこに線というか向けるっていうのはダメだからね。きちんと移動をさせといてね」
// ・秘密の部屋の音・家具の絵・セリフ・（ケンジが入れた）動画を置く、ただ1つの所。Cloudflare の倉（Durable Object・無料の分）の中で、本人確認（Access）を通った人だけが読める。リポジトリにも公開の頁にも置かない
// ・昔の宿（honkan/塊/個室）の音と家具の絵は、中身ごと1回だけここへ写す（5分ごとの時計が少しずつ。写すまでの間は、昔の宿の中身をその場で返す）。写したあとは昔の宿を読まない＝昔の宿が無くなっても鳴る。元のファイルは消さない
// ・愛莉の昔の動画（下着姿のもの）は写さない（下の表に入れていない）。服を着た新しい動画は、部屋の 📂 から入れる
// ・GET ?名=        … 中身をそのまま（無ければ 404）
//   GET ?一覧=1      … { 品: [[名, 大きさ, 時]], 移す: 全部, まだ: [名] }
//   POST ?名=&新しい名= … 名だけ替える（動画だけ。先にある名へは替えない。部屋の 📂 の「外す・戻す」）
//   POST ?名=&代=&番=&全= … 体は切れ端そのまま（1切れ 1.5MB まで）。全部そろった時に入れ替わる（途中で切れても前のものが残る）
const 型表 = { mp3: 'audio/mpeg', webm: 'video/webm', mp4: 'video/mp4', webp: 'image/webp', png: 'image/png', json: 'application/json; charset=utf-8' };
export const 片の上 = 1500000, 一つの上 = 40e6, 全部の上 = 600e6;
const 昔 = '/honkan/塊/個室/';
const 曲 = ['耳かき_手前', '耳かき_奥', '寝息_声_v3_1', '寝息_声_v3_2', '寝息_声_v3_3', '寝息_すぅ_1', '寝息_すぅ_2', '寝息_すぅ_3', '寝息_ふぅ_1', '寝息_ふぅ_2', '寝息_ふぅ_3', 'ささやき', 'ささやき_左', '耳かきBGM_1', '吐息_短', '吐息_長', '寝息', '小声',
  '寝息_声_v2_1', '寝息_声_v2_2', '寝息_声_v2_3', '寝息_声_1周_1', '寝息_声_1周_2', '寝息_声_1周_3', '寝息_声_v4_そっと_1', '寝息_声_v4_そっと_2', '寝息_声_v4_そっと_3', '寝息_声_v4_ぬくもり_1', '寝息_声_v4_ぬくもり_2', '寝息_声_v4_ぬくもり_3', '寝息_声_v4_ゆったり_1', '寝息_声_v4_ゆったり_2', '寝息_声_v4_ゆったり_3'];
const 絵 = ['bed', 'stage', 'box', 'sweets', 'seat', 'desk', 'chandelier'];
export const 移す表 = Object.assign({}, Object.fromEntries(絵.map(n => ['my_secret_' + n + '.webp', 昔 + '絵/my_secret_' + n + '.webp'])), Object.fromEntries(曲.map(n => [n + '.mp3', 昔 + '曲/' + n + '.mp3'])), { '秘密の部屋の言葉.json': 昔 + '個室.js' }); // 言葉は取り出す計算が重いので、いちばん後に
export function 名よいか(名) { return /^[^\/\\\u0000-\u001f]{1,60}\.(mp3|webm|mp4|webp|png|json)$/.test(名) && !/^\./.test(名); }
function 型(名) { return 型表[名.split('.').pop()] || 'application/octet-stream'; }

// 昔の部屋の塊の字から、愛莉のセリフの表だけを取り出す（形は 秘密の部屋.js の セツナの言葉 と同じ）
export function 言葉を取り出す(字) {
  const 列 = 名 => { const m = new RegExp('[,; ]' + 名 + '=(\\["(?:[^"\\\\]|\\\\.)*"(?:,"(?:[^"\\\\]|\\\\.)*")*\\])').exec(字); try { return m ? JSON.parse(m[1]) : []; } catch (e) { return []; } };
  const 一つ = r => { const m = r.exec(字); return m ? m[1] : ''; }, 甘 = {}, a = 字.indexOf('myr甘={');
  if (a >= 0) { const r = /([^\s{},:"\[\]]{1,10}):(\["(?:[^"\\]|\\.)*"(?:,"(?:[^"\\]|\\.)*")*\])([,}])/y; r.lastIndex = a + 'myr甘={'.length; let m; while ((m = r.exec(字))) { try { 甘[m[1]] = JSON.parse(m[2]); } catch (e) { } if (m[3] === '}') break; } }
  if (甘.毛布 && !甘.ぬくぬく) 甘.ぬくぬく = 甘.毛布;
  const 名前 = 列('myr名前'); if (名前.length && !甘.名前) 甘.名前 = 名前;
  const 場面 = { ダンス: 一つ(/"(けんじのために踊[^"]*)"/), ダンスおわり: 一つ(/"([^"]*見ててくれてありがと[^"]*)"/), 耳かき始め: 一つ(/"(おいで、お膝[^"]*)"/), 右おわり: 一つ(/"([^"]*右側きれいになったよ[^"]*)"/), 左おわり: 一つ(/"([^"]*左側もきれいになったよ[^"]*)"/), 寝息: '……すぅ……すぅ……けんじ、おやすみ……💤' };
  Object.keys(場面).forEach(k => { if (!場面[k]) delete 場面[k]; });
  const j = { ひとこと: 列('myr秘のひとこと'), 甘, 場面, 添い寝へ: 列('myr添い寝へ移る言葉'), ささやき: 列('myr耳かきささやき'), ねむり: 列('myrねむり'), 甘い: 列('myr秘の甘い'), 窓辺: 列('myr秘の窓辺') };
  Object.keys(j).forEach(k => { if (Array.isArray(j[k]) && !j[k].length) delete j[k]; });
  return j.ひとこと && Object.keys(甘).length > 3 ? JSON.stringify(j) : '';
}

// ---------- 倉の中（Durable Object）。sql は宿の倉と同じ 数えつきの物
export function 秘密の帳(sql, d, 覚え) {
  if (!覚え.表) {
    sql.exec('CREATE TABLE IF NOT EXISTS moku (na TEXT PRIMARY KEY, dai TEXT, kazu INTEGER, ryou INTEGER, t INTEGER)');
    sql.exec('CREATE TABLE IF NOT EXISTS kire (na TEXT, dai TEXT, ban INTEGER, body BLOB, t INTEGER, PRIMARY KEY (na, dai, ban))');
    // 12-23: 書けない日（1日の無料の分を使い切った時）は 表を作る文が黙って通りすぎる。本当にあるかを読んで確かめ、無ければ「まだ何も入っていない」と答える
    try { sql.exec('SELECT na FROM moku LIMIT 1').toArray(); sql.exec('SELECT na FROM kire LIMIT 1').toArray(); 覚え.表 = true; }
    catch (e) { return d.する === '一覧' ? [] : d.する === '置く' ? { わけ: '倉に今は書けない（朝9時に戻る）' } : null; }
  }
  if (d.する === '一覧') return sql.exec('SELECT na, ryou, t FROM moku ORDER BY na').toArray().map(r => [r.na, r.ryou, r.t]);
  if (d.する === '目次') return sql.exec('SELECT dai, kazu, ryou FROM moku WHERE na = ?', d.名).toArray()[0] || null;
  if (d.する === '切れ') { const r = sql.exec('SELECT body FROM kire WHERE na = ? AND dai = ? AND ban = ?', d.名, d.代, d.番).toArray()[0]; return r ? r.body : null; }
  if (d.する === '名を替える') {
    const ある = n => sql.exec('SELECT na FROM moku WHERE na = ?', n).toArray().length > 0;
    if (!ある(d.名)) return ある(d.新) ? { 替えた: true } : { わけ: 'まだ無い' }; if (ある(d.新)) return { わけ: '同じ名がある' }; // 2度目の同じ頼み（電波の切れた後）は 済みとして答える
    sql.exec('UPDATE kire SET na = ? WHERE na = ?', d.新, d.名); sql.exec('UPDATE moku SET na = ? WHERE na = ?', d.新, d.名);
    return ある(d.新) && !ある(d.名) ? { 替えた: true } : { わけ: '倉に今は書けない（朝9時に戻る）' };
  }
  if (d.する === '置く') {
    const 計 = sql.exec('SELECT COALESCE(SUM(ryou), 0) AS n FROM moku').one().n; if (計 + d.体.byteLength > 全部の上) return { わけ: '倉がいっぱい' };
    sql.exec('INSERT OR REPLACE INTO kire (na, dai, ban, body, t) VALUES (?, ?, ?, ?, ?)', d.名, d.代, d.番, d.体, Date.now());
    const r = sql.exec('SELECT COUNT(*) AS n, COALESCE(SUM(LENGTH(body)), 0) AS r FROM kire WHERE na = ? AND dai = ?', d.名, d.代).one();
    if (r.r > 一つの上) { sql.exec('DELETE FROM kire WHERE na = ? AND dai = ?', d.名, d.代); return { わけ: '大きすぎる' }; }
    if (r.n < d.全) return { 受けた: true, 揃った: false };
    sql.exec('INSERT INTO moku (na, dai, kazu, ryou, t) VALUES (?, ?, ?, ?, ?) ON CONFLICT(na) DO UPDATE SET dai = excluded.dai, kazu = excluded.kazu, ryou = excluded.ryou, t = excluded.t', d.名, d.代, d.全, r.r, Date.now());
    sql.exec('DELETE FROM kire WHERE na = ? AND dai <> ? AND t < ?', d.名, d.代, Date.now() - 600e3); // 今読んでいる途中の人のために、前のものは10分残す
    return { 受けた: true, 揃った: true, 大きさ: r.r };
  }
  return null;
}

// 昔の宿の中身を1つ読む（無ければ null）
async function 昔の中身(env, 名) {
  const 道 = 移す表[名]; if (!道 || !env.ASSETS) return null;
  const r = await env.ASSETS.fetch(new Request('https://yado.local' + encodeURI(道))); if (r.status !== 200) return null;
  const 体 = await r.arrayBuffer();
  if (/\.json$/.test(名)) { const s = 言葉を取り出す(new TextDecoder().decode(体)); return s ? new TextEncoder().encode(s).buffer : null; }
  return /text\/html/.test(r.headers.get('content-type') || '') || 体.byteLength < 500 ? null : 体;
}
// 昔の宿の中身を1つ写す。写せたら true
export async function 一つ移す(env, 主, 名) {
  const 体 = await 昔の中身(env, 名); if (!体) return false;
  const 全 = Math.max(1, Math.ceil(体.byteLength / 片の上)); let 答 = null;
  for (let i = 0; i < 全; i++) { 答 = await 主.himitsu({ する: '置く', 名, 代: '移1', 番: i, 全, 体: 体.slice(i * 片の上, (i + 1) * 片の上) }); if (!答 || 答.わけ) throw new Error(答 && 答.わけ || '書けない'); }
  return !!(答 && 答.揃った);
}
// 写すのは時計だけ（5分ごとに6つ）。書けない時は、その回はすぐやめて30分休む（何度も書こうとして1日の枠を食わない）
let 移し終えた = false, 移し休み = 0, 移し途中 = false;
export async function 少しずつ移す(env, 主) {
  if (移し終えた || Date.now() < 移し休み || (new Date().getUTCMinutes() >= 10 && !移し途中)) return 0; // 12-24: 写し終えたかの見直しは 1時間に2回だけ（門の手元の覚えは すぐ消えるので、前は 5分ごとに倉の目次を読んでいた）
  const ある = new Set((await 主.himitsu({ する: '一覧' })).map(x => x[0])), まだ = Object.keys(移す表).filter(n => !ある.has(n));
  移し途中 = まだ.length > 0; if (!まだ.length) { 移し終えた = true; return 0; }
  // 音の本数を先に6つ。読めないものは飛ばして次へ（前のほうで止まって、後ろが永く待たないように）
  let 済 = 0; try { for (const 名 of まだ) { if (await 一つ移す(env, 主, 名)) 済++; if (済 >= 6 || /\.json$/.test(名)) break; } } catch (e) { 移し休み = Date.now() + 1800e3; }
  return まだ.length;
}

function 答える(j, 番号) { return new Response(JSON.stringify(j), { status: 番号, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } }); }
export async function 秘密の口(req, env, 主) {
  const u = new URL(req.url), 名 = String(u.searchParams.get('名') || '').normalize('NFC');
  if (req.method === 'GET' && u.searchParams.get('一覧')) { const 品 = await 主.himitsu({ する: '一覧' }).catch(() => []), ある = new Set(品.map(x => x[0])); return 答える({ 品, 移す: Object.keys(移す表).length, まだ: Object.keys(移す表).filter(n => !ある.has(n)) }, 200); }
  if (!名よいか(名)) return 答える({ わけ: '名前がちがう' }, 400);
  if (req.method === 'GET') {
    // 12-23（ケンジ「まだやっぱり耳かきとかの音声が出ない」）: 倉にまだ無い・倉が止まっている時も、音と絵は 読んだ中身をその場で返す（写すのは時計にまかせる）
    let m = null, 止 = false; try { m = await 主.himitsu({ する: '目次', 名 }); } catch (e) { 止 = true; }
    if (!m && 移す表[名]) { const 体 = await 昔の中身(env, 名); if (体) return new Response(体, { status: 200, headers: { 'content-type': 型(名), 'x-ookisa': String(体.byteLength), 'cache-control': 'private, no-store', 'x-robots-tag': 'noindex', 'x-content-type-options': 'nosniff' } }); }
    if (!m && 止) return 答える({ わけ: '倉が今は読めない' }, 503);
    if (!m) return 答える({ わけ: 'まだ無い' }, 404);
    let i = 0;
    const 流れ = new ReadableStream({ async pull(c) { if (i >= m.kazu) return c.close(); const b = await 主.himitsu({ する: '切れ', 名, 代: m.dai, 番: i++ }); if (!b) return c.error(new Error('切れ端がない')); c.enqueue(new Uint8Array(b)); } });
    return new Response(流れ, { status: 200, headers: { 'content-type': 型(名), 'x-ookisa': String(m.ryou), 'cache-control': 'private, no-store', 'x-robots-tag': 'noindex', 'x-content-type-options': 'nosniff' } });
  }
  if (req.method === 'POST') {
    const 代 = String(u.searchParams.get('代') || ''), 番 = +u.searchParams.get('番'), 全 = +u.searchParams.get('全');
    if (!/\.(webm|mp4)$/.test(名)) return 答える({ わけ: '入れられるのは動画だけ' }, 400);
    if (u.searchParams.has('新しい名')) {
      const 新 = String(u.searchParams.get('新しい名')).normalize('NFC'); if (!名よいか(新) || 新 === 名 || 新.split('.').pop() !== 名.split('.').pop()) return 答える({ わけ: '名前がちがう' }, 400);
      const r = await 主.himitsu({ する: '名を替える', 名, 新 }); return 答える(r, r && r.わけ ? 409 : 200);
    }
    if (!/^[a-z0-9]{6,20}$/.test(代) || !Number.isInteger(番) || !Number.isInteger(全) || 全 < 1 || 全 > Math.ceil(一つの上 / 片の上) || 番 < 0 || 番 >= 全) return 答える({ わけ: '形がちがう' }, 400);
    const 体 = await req.arrayBuffer(); if (!体.byteLength || 体.byteLength > 片の上) return 答える({ わけ: '切れ端の大きさがちがう' }, 413);
    const r = await 主.himitsu({ する: '置く', 名, 代, 番, 全, 体 }); return 答える(r, r && r.わけ ? 413 : 200);
  }
  return 答える({ わけ: 'GET か POST だけ' }, 405);
}
