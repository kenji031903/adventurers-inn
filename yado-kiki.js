// 聞きとりのくらべ（2026-12-27 だけ。終わったら このファイルと chat-koe/_kiki を消す）: 作り物の声と作り物の会話だけ。手本の組み方を変えて 本物の聞きとりに読ませ、結果だけ 荷の上げ口へ
import { 手本を作る, 渡された物 } from './yado-mimi.js';
const 語 = ["帳","棚","見張り","技の帳","荷札","束","図解の棚","骨組み","技","台本","木札","書庫","円卓","倉の写し","塊","落とし穴の帳","版","門","倉","名札の色","木札の並び","円卓の札","配線の表","下書き","札","合","指示書","話す係"];
// A=今の手本 M=新しい決まった語だけ T=会話の語も N=会話の語と直前の字も
const 組 = [[0, 1, 2], [3, 4, 5], [6, 7], [8, 9], [10, 11], [12], [90], [91]], 形 = ['CN', 'CO', 'CT'], 名 = n => String(n).padStart(2, '0');
const 番々 = 形.flatMap(c => 組.flatMap(g => g.map((n, i) => [n, c, i ? g[i - 1] : null]))).concat([[4, 'GN', 3], [6, 'GN', null], [7, 'GN', 6], [12, 'GN', null]]), 眠る = ms => new Promise(f => setTimeout(f, ms));
export async function くらべる(sql, env, 今の手本, b64) {
  sql.exec('CREATE TABLE IF NOT EXISTS kiki27b (k TEXT PRIMARY KEY, v TEXT)');
  const 全 = Object.fromEntries(sql.exec('SELECT k, v FROM kiki27b').toArray().map(r => [r.k, r.v])); if (全.済) return null;
  let 呼 = 0, だめ = 0; const 始 = Date.now(), 音々 = {};
  for (const [n, c, 前の] of 番々) {
    const k = 名(n) + c; if (全[k]) continue; if (Date.now() - 始 > 200000 || 呼 >= 40) break;
    if (!音々[n]) { 呼++; const a = await env.ASSETS.fetch(new Request('https://yado.invalid/chat-koe/_kiki/' + 名(n) + '.ogg')); if (!a.ok) break; 音々[n] = await a.arrayBuffer(); }
    let 前 = ''; const 前鍵 = 名(前の) + (c === 'GN' ? 'CN' : c); if (前の !== null && 全[前鍵]) try { 前 = JSON.parse(全[前鍵]).t || ''; } catch (e) { } if (n >= 90) 前 = 'それで、あとは見張りを起こし直して、版を上げるだけだね。';
    const 渡 = 渡された物(encodeURIComponent(JSON.stringify({ 語: /[TNO]$/.test(c) ? 語 : [], 前: /[NO]$/.test(c) ? 前 : '' }))), 手 = /A$/.test(c) ? 今の手本 : 手本を作る(渡, /O$/.test(c)).文, 始め = Date.now(); let v = null;
    const 節 = j => ({ t: j && j.text, s: (j && j.segments || []).map(x => [x.avg_logprob, x.no_speech_prob, x.compression_ratio].map(y => +(+y).toFixed(3))), ms: Date.now() - 始め });
    try {
      呼++;
      if (c[0] === 'G') {
        const f = new FormData(); f.append('file', new Blob([音々[n]], { type: 'audio/ogg' }), 'koe.ogg'); f.append('model', 'whisper-large-v3'); f.append('language', 'ja'); f.append('response_format', 'verbose_json'); f.append('temperature', '0'); f.append('prompt', 手);
        const r = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', { method: 'POST', signal: AbortSignal.timeout(20000), headers: { Authorization: 'Bearer ' + String(env.GROQ_KEY).trim() }, body: f });
        if (r.status === 429) { if (++だめ > 2) break; await 眠る(25000); continue; }
        const j = await r.json(); v = r.ok ? 節(j) : { e: r.status, m: String(j && j.error && j.error.message || '').slice(0, 200) }; if (r.ok) v.残 = [r.headers.get('x-ratelimit-limit-requests'), r.headers.get('x-ratelimit-remaining-requests')]; await 眠る(11000);
      } else v = 節(await env.AI.run('@cf/openai/whisper-large-v3-turbo', { audio: b64(音々[n]), task: 'transcribe', language: 'ja', initial_prompt: 手 }));
    } catch (e) { v = { e: String(e && e.message || e).slice(0, 80) }; }
    全[k] = JSON.stringify(v); sql.exec('INSERT OR REPLACE INTO kiki27b VALUES (?, ?)', k, 全[k]);
  }
  return { 数: Object.keys(全).length, 要る: 番々.length, 全: Object.fromEntries(Object.entries(全).map(([k, v]) => [k, JSON.parse(v)])) };
}
export const くらべ終えた = sql => { sql.exec("INSERT OR REPLACE INTO kiki27b VALUES ('済', '1')"); };
