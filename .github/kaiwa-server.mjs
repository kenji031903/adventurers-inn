// ● の会話の試し用の見本の宿（12-26 セツナ）: 倉庫の中身を出し、聞きとり・返事・声は作り物で答える。 /s で 何が何秒に来たか。node .github/kaiwa-server.mjs <port>
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const 根 = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), 帳 = [], 始 = Date.now(); let 聞 = 0, 話 = 0, 新 = false;
const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.webm': 'video/webm', '.mp3': 'audio/mpeg' };
const 音 = 秒 => { const Hz = 16000, N = Hz * 秒, w = Buffer.alloc(44 + N * 2); w.write('RIFF', 0); w.writeUInt32LE(36 + N * 2, 4); w.write('WAVEfmt ', 8); w.writeUInt32LE(16, 16); w.writeUInt16LE(1, 20); w.writeUInt16LE(1, 22); w.writeUInt32LE(Hz, 24); w.writeUInt32LE(Hz * 2, 28); w.writeUInt16LE(2, 32); w.writeUInt16LE(16, 34); w.write('data', 36); w.writeUInt32LE(N * 2, 40); for (let i = 0; i < N; i++) w.writeInt16LE(Math.round(6000 * Math.sin(i * 2 * Math.PI * 220 / Hz)), 44 + i * 2); return w.toString('base64'); };
http.createServer((q, r) => {
  const u = new URL(q.url, 'http://x'); let 道 = decodeURIComponent(u.pathname); const 片 = []; q.on('data', c => 片.push(c)); q.on('end', async () => {
    const J = (o, n) => { r.writeHead(n || 200, { 'content-type': 'application/json' }); r.end(JSON.stringify(o)); }, 記 = s => 帳.push(((Date.now() - 始) / 1000).toFixed(1) + ' ' + s), 待 = ms => new Promise(f => setTimeout(f, ms));
    if (道 === '/s') { r.setHeader('content-type', 'text/plain;charset=utf-8'); return r.end(帳.join('\n') + '\n'); }
    if (道 === '/shin' || 道 === '/furu') { 新 = 道 === '/shin'; return J({}); } if (/版\.json$/.test(道) && 新) return J({ 版: '9999-0001' });
    if (道 === '/_key') return J({ 鍵: 'tameshi-no-kagi-dake-0000' }); if (道 === '/_kotae') return J({ 値: {}, 答え: [], 帳: [], 行々: [], 今: 1 });
    if (道 === '/_listen') { if (q.headers['x-kari']) return J({ 文: '' }); const n = ++聞; 記('聞きとり' + n); await 待(300); return J({ 文: '言葉' + n + '。' }); }
    if (道 === '/_saki') { let d = {}; try { d = JSON.parse(Buffer.concat(片).toString() || '{}'); } catch { } d = d.データ || d; const 名 = u.searchParams.get('塊') + '/' + u.searchParams.get('する');
      if (名 === 'ハンズフリー/話す') { const n = ++話; 記('送った' + n + ' …' + String(d.本文).slice(-8)); await 待(1500); return J({ 文: '返事' + n + 'だよ。', だれ: '愛莉', 声id: d.声id }); }
      if (/声を受け取る$/.test(名)) return J(d.中継だけ ? { 文: [] } : { 文: d.from ? [] : [{ n: 1, mp3: 音(6), who: '愛莉' }], 済み: true, 合計: 1 });
      return J({ わけ: '試し' }, 502); }
    if (道.startsWith('/_')) return J({ わけ: '試し' }, 502);
    if (道.endsWith('/')) 道 += 'index.html'; const f = path.join(根, 道); if (!f.startsWith(根 + path.sep) || 道.includes('/.') || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return J({}, 404);
    let b = fs.readFileSync(f); if (/\/土台\.js$/.test(道)) b = Buffer.from(b.toString().replace('window.土台 = Object.freeze(', 'window.__声の口 = 声の口; window.__休み = 宿の休み; window.土台 = Object.freeze('));
    r.writeHead(200, { 'content-type': 型[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-cache', 'content-length': b.length }); r.end(b);
  });
}).listen(+process.argv[2] || 8788, '0.0.0.0');
