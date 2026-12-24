// 聞きとりのくらべ（2026-12-24 だけ。終わったら このファイルと chat-koe/_kiki を消す）: けんじ「イヤホンありだと、こんな感じになっちゃう」。
//   作り物の声（宿の話は入っていない）を、手本の言葉を変えて 本物の聞きとりに読ませ、字のまちがいをくらべる。結果だけ 荷の上げ口へ
const 形 = { A: ['G', null], B: ['G', ''], C: ['G', 'けんじです。愛莉、ミスト、奈央、ヒナタ、セツナ、小窓、宿の話をするね。'], D: ['C', null], E: ['C', ''] };
const 番々 = [...Array(8).keys()].flatMap(i => ['K', 'T', 'U', 'H'].map(k => String(i).padStart(2, '0') + k)).concat(['90N', '91N', '92N']);
const 眠る = ms => new Promise(f => setTimeout(f, ms));
export async function くらべる(sql, env, 今の手本, b64) {
  sql.exec('CREATE TABLE IF NOT EXISTS kiki (k TEXT PRIMARY KEY, v TEXT)');
  const 有 = new Set(sql.exec('SELECT k FROM kiki').toArray().map(r => r.k)); if (有.has('済')) return null;
  const 残 = []; for (const n of 番々) for (const c of Object.keys(形)) if (!有.has(n + c)) 残.push([n, c]); // K の C は要らない
  残.sort((a, b) => (形[a[1]][0] === 'C' ? 0 : 1) - (形[b[1]][0] === 'C' ? 0 : 1));
  let 呼 = 0, だめ = 0; const 始 = Date.now(), 音々 = {};
  for (const [n, c] of 残) {
    if (Date.now() - 始 > 250000 || 呼 >= 42) break; // 1回に外を呼べる数の上限（50）より少なく
    const [道, 手] = 形[c], 手本 = 手 === null ? 今の手本 : 手; let v = null;
    if (!音々[n]) { 呼++; const a = await env.ASSETS.fetch(new Request('https://yado.invalid/chat-koe/_kiki/' + n + '.ogg')); if (!a.ok) { sql.exec('INSERT OR REPLACE INTO kiki VALUES (?, ?)', n + c, JSON.stringify({ e: '音なし' + a.status })); continue; } 音々[n] = await a.arrayBuffer(); }
    try {
      if (道 === 'G') {
        呼++; const f = new FormData(); f.append('file', new Blob([音々[n]], { type: 'audio/ogg' }), 'koe.ogg'); f.append('model', 'whisper-large-v3'); f.append('language', 'ja'); f.append('response_format', 'verbose_json'); f.append('temperature', '0'); if (手本) f.append('prompt', 手本);
        const r = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', { method: 'POST', signal: AbortSignal.timeout(20000), headers: { Authorization: 'Bearer ' + String(env.GROQ_KEY).trim() }, body: f });
        if (r.status === 429) { await 眠る(20000); if (++だめ > 3) break; continue; } const j = await r.json(); v = { t: j.text, s: (j.segments || []).map(x => [x.avg_logprob, x.no_speech_prob, x.compression_ratio].map(y => +(+y).toFixed(3))) }; if (!r.ok) v = { e: r.status };
        await 眠る(7000);
      } else { 呼++; const o = { audio: b64(音々[n]), task: 'transcribe', language: 'ja' }; if (手本) o.initial_prompt = 手本; const j = await env.AI.run('@cf/openai/whisper-large-v3-turbo', o); v = { t: j && j.text, s: (j && j.segments || []).map(x => [x.avg_logprob, x.no_speech_prob, x.compression_ratio].map(y => +(+y).toFixed(3))) }; }
    } catch (e) { v = { e: String(e && e.message || e).slice(0, 80) }; }
    sql.exec('INSERT OR REPLACE INTO kiki VALUES (?, ?)', n + c, JSON.stringify(v));
  }
  const 全 = Object.fromEntries(sql.exec("SELECT k, v FROM kiki WHERE k != '済'").toArray().map(r => [r.k, JSON.parse(r.v)])); return { 数: Object.keys(全).length, 要る: 番々.length * 5, 全 };
}
export const くらべ終えた = sql => sql.exec("INSERT OR REPLACE INTO kiki VALUES ('済', '1')");
