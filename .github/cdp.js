// 小窓の試し（12-21 セツナ）: エミュレータの中の WebView に devtools でつないで、宿の JS を1つ走らせる。
// 使い方: node .github/cdp.js <port> <url に含む字> <式>
const [port, part, expr] = process.argv.slice(2);
(async () => {
  const list = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
  const 除く = part[0] === '!'; // '!chat-koe' = 宿ではない方の頁（マスコット）
  const pg = 除く ? list.find(p => p.type === 'page' && !String(p.url).includes(part.slice(1))) : list.find(p => p.type === 'page' && String(p.url).includes(part)) || list.find(p => p.type === 'page');
  if (!pg) { console.log('頁が見つからない', JSON.stringify(list.map(p => p.url))); return; }
  const ws = new WebSocket(pg.webSocketDebuggerUrl);
  await new Promise((ok, ng) => { ws.onopen = ok; ws.onerror = ng; });
  ws.send(JSON.stringify({ id: 1, method: 'Runtime.evaluate', params: { expression: expr, returnByValue: true, userGesture: true, awaitPromise: true } }));
  const r = await new Promise(ok => { ws.onmessage = m => { const j = JSON.parse(m.data); if (j.id === 1) ok(j); }; });
  console.log(pg.url, '→', JSON.stringify(r.result && r.result.result && r.result.result.value));
  ws.close();
})().catch(e => console.log('cdp のまちがい', e && e.message));
