const [port, expr] = process.argv.slice(2);
(async () => { const l = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); const pg = l.find(p => /pick\.html/.test(p.url)); if (!pg) return console.log('NOPAGE ' + JSON.stringify(l.map(p => p.url)));
  const ws = new WebSocket(pg.webSocketDebuggerUrl); await new Promise(ok => { ws.onopen = ok; });
  ws.send(JSON.stringify({ id: 1, method: 'Runtime.evaluate', params: { expression: expr, returnByValue: true, userGesture: true } }));
  const r = await new Promise(ok => { ws.onmessage = m => { const j = JSON.parse(m.data); if (j.id === 1) ok(j); }; }); console.log(JSON.stringify(r.result.result.value)); ws.close(); })().catch(e => console.log('ERR ' + e.message));
