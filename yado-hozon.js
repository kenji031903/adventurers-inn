// 保存の口（門の /_hozon）2026-12-23 セツナ。けんじ「これ、動画とか写真とかダウンロードできるようにできるかな」
// ・スマホの小窓（浮いている窓）は、宿の中で開いた絵や動画（blob:）を自分では端末に書けない。https の住所なら Android の「ダウンロード」に渡せる。
//   だから 宿の画面が 見ている物をここへ少しの間だけ預け（POST）、その住所を小窓に開かせて端末に落とす（GET）。小窓 v3.4 からは橋（saveBegin）で直に書くので、ここは通らない
// ・置くのは Cloudflare の倉（Durable Object・無料の分）の中だけ。本人確認（Access）を通った人だけが置けて読める。2時間で消す。リポジトリにも公開の頁にも置かない
//   POST ?代=&番=&全=&型= … 体は切れ端そのまま（1切れ 1.5MB。終わりの切れだけ短くてよい）
//   GET  /_hozon/<代>/<名>  … 中身（いつも「落とす物」として返す。途中からも読める）
export const 片の上 = 1500000, 一つの上 = 200e6, 全部の上 = 600e6, 置く間 = 2 * 3600e3;
const 代の形 = /^[a-z0-9]{24,40}$/;
function よい型(t) { t = String(t || '').toLowerCase(); return /^(image|video|audio)\/[a-z0-9.+-]{1,40}$/.test(t) || /^(application\/pdf|text\/plain)$/.test(t) ? t : 'application/octet-stream'; }

// ---------- 倉の中（Durable Object）。sql は宿の倉と同じ 数えつきの物。'保存の倉' だけで使う
export function 保存の帳(sql, d, 覚え) {
  const 今 = d.今 || Date.now();
  if (!覚え.表) {
    sql.exec('CREATE TABLE IF NOT EXISTS hozon (dai TEXT, ban INTEGER, zen INTEGER, kata TEXT, body BLOB, t INTEGER, PRIMARY KEY (dai, ban)) WITHOUT ROWID');
    sql.exec('SELECT dai FROM hozon LIMIT 1').toArray(); 覚え.表 = true; // 書けない日は 表を作る文が黙って通りすぎるので、本当にあるかを読んで確かめる
  }
  if (d.する === '置く') {
    if (d.番 === 0 || !覚え.量) { sql.exec('DELETE FROM hozon WHERE t < ?', 今 - 置く間); 覚え.量 = sql.exec('SELECT COALESCE(SUM(LENGTH(body)), 0) AS n FROM hozon').one().n + 1; }
    if (覚え.量 + d.体.byteLength > 全部の上) return { わけ: '預かる所がいっぱい。少し待ってからもう一度ね' };
    sql.exec('INSERT OR REPLACE INTO hozon (dai, ban, zen, kata, body, t) VALUES (?, ?, ?, ?, ?, ?)', d.代, d.番, d.全, d.型, d.体, 今); 覚え.量 += d.体.byteLength;
    return { 受けた: true };
  }
  if (d.する === '目次') {
    const r = sql.exec('SELECT COUNT(*) AS n, MAX(zen) AS zen, MAX(kata) AS kata, COALESCE(SUM(LENGTH(body)), 0) AS ryou, MIN(t) AS t FROM hozon WHERE dai = ?', d.代).one();
    return r.n && r.n === r.zen && r.t >= 今 - 置く間 ? { 全: r.zen, 型: r.kata, 量: r.ryou } : null;
  }
  if (d.する === '切れ') { const r = sql.exec('SELECT body FROM hozon WHERE dai = ? AND ban = ?', d.代, d.番).toArray()[0]; return r ? r.body : null; }
  if (d.する === '片づけ') { sql.exec('DELETE FROM hozon WHERE t < ?', 今 - 置く間 + 60e3); 覚え.量 = 0; return { 残り: sql.exec('SELECT COUNT(*) AS n FROM hozon').one().n }; }
  return null;
}

function 答える(j, 番号) { return new Response(JSON.stringify(j), { status: 番号, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } }); }
export function 保存の道か(道) { return 道 === '/_hozon' || 道.startsWith('/_hozon/'); }
export async function 保存の口(req, 主, ctx) {
  const u = new URL(req.url);
  if (req.method === 'POST' && u.pathname === '/_hozon') {
    const q = u.searchParams, 代 = String(q.get('代') || ''), 番 = Number(q.get('番') || NaN), 全 = Number(q.get('全') || NaN);
    if (!代の形.test(代) || !Number.isInteger(番) || !Number.isInteger(全) || 全 < 1 || 番 < 0 || 番 >= 全) return 答える({ わけ: '形がちがう' }, 400);
    if (全 > Math.ceil(一つの上 / 片の上)) return 答える({ わけ: '大きすぎる' }, 413);
    const 体 = await req.arrayBuffer(); if (!体.byteLength || 体.byteLength > 片の上 || (番 < 全 - 1 && 体.byteLength !== 片の上)) return 答える({ わけ: '切れ端の大きさがちがう' }, 413);
    const r = await 主.hozon({ する: '置く', 代, 番, 全, 型: よい型(q.get('型')), 体 }); return 答える(r, r && r.わけ ? 507 : 200);
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') return 答える({ わけ: 'GET か POST だけ' }, 405);
  const m = /^\/_hozon\/([^\/]+)\/([^\/]+)$/.exec(u.pathname); if (!m || !代の形.test(m[1])) return 答える({ わけ: 'まだ無い' }, 404);
  const 代 = m[1], 目 = await 主.hozon({ する: '目次', 代 }); if (!目) return 答える({ わけ: 'もう無い（預かるのは2時間）' }, 404);
  let 名 = ''; try { 名 = decodeURIComponent(m[2]); } catch (e) { 名 = 'yado'; }
  名 = 名.replace(/[\u0000-\u001f\u007f"\\\/]/g, '').slice(0, 120) || 'yado';
  let 始 = 0, 終 = 目.量 - 1, 番号 = 200; const 範 = /^bytes=(\d+)-(\d*)$/.exec(req.headers.get('range') || '');
  const 頭 = { 'content-type': 目.型, 'content-disposition': "attachment; filename*=UTF-8''" + encodeURIComponent(名).replace(/['()*]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase()), 'accept-ranges': 'bytes', etag: '"' + 代 + '"', 'cache-control': 'private, no-store', 'x-robots-tag': 'noindex', 'x-content-type-options': 'nosniff' };
  if (範) { 始 = +範[1]; if (範[2]) 終 = Math.min(終, +範[2]); if (始 > 終) return new Response(null, { status: 416, headers: { 'content-range': 'bytes */' + 目.量 } }); 番号 = 206; 頭['content-range'] = 'bytes ' + 始 + '-' + 終 + '/' + 目.量; }
  const 長 = 終 - 始 + 1; 頭['content-length'] = String(長);
  if (req.method === 'HEAD') return new Response(null, { status: 番号, headers: 頭 });
  // 大きさの分かる流れ（途中で切れたのを、端末が「全部届いた」と取りちがえないように）
  const 管 = typeof FixedLengthStream === 'function' ? new FixedLengthStream(長) : new TransformStream(), 書 = 管.writable.getWriter();
  const 流す = (async () => {
    try {
      for (let i = Math.floor(始 / 片の上); i * 片の上 <= 終; i++) {
        const b = await 主.hozon({ する: '切れ', 代, 番: i }); if (!b) throw new Error('切れ端がない');
        const a = new Uint8Array(b), 頭の = Math.max(0, 始 - i * 片の上), 尻 = Math.min(a.byteLength, 終 + 1 - i * 片の上); await 書.write(a.subarray(頭の, 尻));
      }
      await 書.close();
    } catch (e) { try { await 書.abort(e); } catch (x) { } }
  })();
  if (ctx && ctx.waitUntil) ctx.waitUntil(流す);
  return new Response(管.readable, { status: 番号, headers: 頭 });
}
