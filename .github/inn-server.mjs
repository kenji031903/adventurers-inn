// 小窓の試し用の見本の宿（12-22 セツナ）。GitHub を非公開にすると Pages の見本が無くなるので、CI の機械の中で倉庫の中身をそのまま出す。node .github/inn-server.mjs <port>
// 本物の門（Access）のまね: 宿の頁を開くと入った印（クッキー）を渡し、動く服の動画は印が無い頼みには 302（ログインへ）を返す。/s で 何が何回来たか
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { fileURLToPath } from 'node:url';
const 根 = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), 帳 = [];
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.mp4': 'video/mp4', '.mp3': 'audio/mpeg', '.webmanifest': 'application/manifest+json' };
http.createServer((q, r) => {
  let 道 = decodeURIComponent(new URL(q.url, 'http://x').pathname);
  if (道 === '/s') { r.setHeader('content-type', 'text/plain;charset=utf-8'); return r.end(帳.join('\n') + '\n'); }
  const 動 = 道.includes('/絵/動く服/'), 印 = /(^|;\s*)INN=1/.test(q.headers.cookie || '');
  const 答 = (n, h, b) => { if (動) 帳.push(n + ' ' + path.basename(道) + (印 ? '' : ' 印なし')); r.writeHead(n, h || {}); r.end(b); };
  if (動 && !印) return 答(302, { location: 'https://login.invalid/' });
  if (道.endsWith('/')) 道 += 'index.html';
  const f = path.join(根, 道); if (!f.startsWith(根 + path.sep) || 道.includes('/.') || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return 答(404);
  const b = fs.readFileSync(f), e = '"' + crypto.createHash('sha1').update(b).digest('hex').slice(0, 20) + '"', h = { 'content-type': 型[path.extname(f)] || 'application/octet-stream', etag: e, 'cache-control': 'no-cache' };
  if (!印 && 道.startsWith('/chat-koe/')) h['set-cookie'] = 'INN=1; Path=/; HttpOnly; Max-Age=86400';   // 304 の時も渡す（端末が頁を覚えている時）
  if (q.headers['if-none-match'] === e) { const c = { etag: e }; if (h['set-cookie']) c['set-cookie'] = h['set-cookie']; return 答(304, c); }
  const m = /^bytes=(\d+)-(\d*)$/.exec(q.headers.range || ''); if (m) { const a = +m[1], z = m[2] ? Math.min(+m[2], b.length - 1) : b.length - 1; return 答(206, { ...h, 'content-range': `bytes ${a}-${z}/${b.length}`, 'content-length': z - a + 1 }, b.subarray(a, z + 1)); }
  答(200, { ...h, 'content-length': b.length }, b);
}).listen(+process.argv[2] || 8788, '0.0.0.0');
