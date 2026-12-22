// 小窓の LINE の試し用の門（12-22 セツナ）。本物の門の中身（yado-line.js）を、CI の機械の中だけで動かす。node .github/line-gate.mjs <port>
import http from 'node:http'; import fs from 'node:fs'; import { DatabaseSync } from 'node:sqlite';
const { LINEの帳 } = await import('data:text/javascript;base64,' + fs.readFileSync(new URL('../yado-line.js', import.meta.url)).toString('base64'));
const db = new DatabaseSync(':memory:'), 覚え = {}; let 呼 = 0, 書 = 0, 止める = false;
const sql = { exec(q, ...a) { const s = db.prepare(q); if (/^\s*SELECT/i.test(q)) { const r = s.all(...a); return { toArray: () => r, rowsWritten: 0 }; } const n = Number(s.run(...a).changes); 書 += n; return { toArray: () => [], rowsWritten: n }; } };
http.createServer((q, r) => { let t = ''; q.on('data', d => t += d); q.on('end', () => {
  const 出 = (n, j) => { r.writeHead(n, { 'content-type': 'application/json' }); r.end(JSON.stringify(j)); };
  if (q.url === '/様子' || q.url === '/s') return 出(200, { 呼, 書, 読: LINEの帳(sql, { 読む: true, から: 0 }, 覚え) });
  if (q.url === '/off') { 止める = true; return 出(200, {}); } if (q.url === '/on') { 止める = false; return 出(200, {}); }
  if (q.url === '/wipe') return 出(200, LINEの帳(sql, { 部屋を消す: LINEの帳(sql, { 読む: true, から: 0 }, 覚え).部屋々[0].id }, 覚え));
  if (止める) { r.writeHead(302, { location: 'https://login.invalid/' }); return r.end(); }
  if (!q.headers.cookie) return 出(403, { わけ: '入れない' });
  呼++; try { 出(200, LINEの帳(sql, JSON.parse(t), 覚え)); } catch (e) { 出(502, { わけ: String(e) }); }
}); }).listen(+process.argv[2] || 8787);
