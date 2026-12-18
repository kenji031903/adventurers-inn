// 宿の門（Cloudflare Worker）2026-12-18 セツナ
// ケンジ「パソコンで宿を開けない」: 宿の鍵は端末ごとにしまうので、新しい端末には鍵がなかった。
// 鍵は Cloudflare の秘密（YADO_KEY）に1つだけ置き、Cloudflare Access を通った人にだけ /_key で渡す（横: 鍵の置き場は1か所）。
// ・ここを通るのは /_key だけ（wrangler.jsonc の run_worker_first）。ほかの絵や頁は今までどおり静かなファイルのまま
// ・Access が外れても漏れないよう、Access の印（JWT）を自分でも確かめる（チームの公開鍵で署名を見る・期限・発行元）
// ・鍵は返事にだけ乗せ、どこにも残さない（no-store）
// 12-18 版2 /_listen（聞きとりの近道）: 声の灰色の字は 宿のサーバー（GAS）を通ると往復だけで4秒かかっていた。
//   Groq の鍵を Cloudflare の秘密 GROQ_KEY に置き、ここから直に Whisper へ。音（wav そのまま）を受けて { 文 } だけ返す。音も字も残さない。
//   言葉表・無音の幻を捨てる決まりは 本館.gs の honkanListen0_ と同じ（写し。変えるときは両方）。GROQ_KEY がなければ 404 で、画面は今の道（GAS）へ戻る
const チーム = 'https://kenji031903.cloudflareaccess.com';
let 公開鍵 = null, 公開鍵の時 = 0;

function b64u(s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return Uint8Array.from(atob(s), c => c.charCodeAt(0)); }
function 文字(u8) { return new TextDecoder().decode(u8); }
function 返す(本体, 番号) { return new Response(JSON.stringify(本体), { status: 番号, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } }); }

async function 鍵たち() {
  if (公開鍵 && Date.now() - 公開鍵の時 < 3600e3) return 公開鍵;
  const r = await fetch(チーム + '/cdn-cgi/access/certs');
  if (!r.ok) throw new Error('certs');
  公開鍵 = (await r.json()).keys || []; 公開鍵の時 = Date.now();
  return 公開鍵;
}

async function 通った人か(req) {
  // Access が付ける印。ないときは同じ印が入っている CF_Authorization のクッキーを見る
  const c = /(?:^|;\s*)CF_Authorization=([^;]+)/.exec(req.headers.get('cookie') || '');
  const t = req.headers.get('cf-access-jwt-assertion') || (c ? c[1] : '');
  const 部 = t.split('.'); if (部.length !== 3) return false;
  let 頭, 中;
  try { 頭 = JSON.parse(文字(b64u(部[0]))); 中 = JSON.parse(文字(b64u(部[1]))); } catch (e) { return false; }
  if (頭.alg !== 'RS256' || 中.iss !== チーム || !(中.exp * 1000 > Date.now())) return false;
  const jwk = (await 鍵たち()).find(k => k.kid === 頭.kid); if (!jwk) return false;
  const 鍵 = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  return crypto.subtle.verify('RSASSA-PKCS1-v1_5', 鍵, b64u(部[2]), new TextEncoder().encode(部[0] + '.' + 部[1]));
}

const 聞きとりの言葉 = '冒険者の宿、愛莉、ミスト、奈央、ヒナタ、けんじ、ハンズフリー、司令塔、作業係、引き出し、小窓、頼み、本館、マスコット、根幹、プラグイン、スクリプト、クエスト、目標、記憶、サムネ、日記、保管庫、宝物、トラッカー。';
const 音の型 = { 'audio/wav': 'wav', 'audio/webm': 'webm', 'audio/ogg': 'ogg', 'audio/mp4': 'm4a', 'audio/mpeg': 'mp3', 'audio/x-m4a': 'm4a' };
async function 聞きとる(req, env) {
  if (!env.GROQ_KEY) return 返す({ わけ: 'GROQ_KEY がまだない' }, 404);
  const 型 = String(req.headers.get('content-type') || '').split(';')[0].toLowerCase(), 拡張 = 音の型[型];
  if (!拡張) return 返す({ わけ: '音の形がちがう' }, 415);
  const 音 = await req.arrayBuffer();
  if (音.byteLength > 3200000) return 返す({ わけ: '音が長すぎる' }, 413);
  if (音.byteLength < 800) return 返す({ 文: '' }, 200);
  const f = new FormData();
  f.append('file', new Blob([音], { type: 型 }), 'koe.' + 拡張);
  f.append('model', 'whisper-large-v3'); f.append('language', 'ja'); f.append('response_format', 'json'); f.append('temperature', '0'); f.append('prompt', 聞きとりの言葉);
  let r; try { r = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', { method: 'POST', headers: { Authorization: 'Bearer ' + String(env.GROQ_KEY).trim() }, body: f }); }
  catch (e) { return 返す({ わけ: '聞きとりにつながらない' }, 502); }
  if (r.status === 429) return 返す({ わけ: '混んでいる（429）', 混雑: true }, 200);
  if (r.status === 401 || r.status === 403) return 返す({ わけ: '鍵が使えない（' + r.status + '）' }, 200);
  if (!r.ok) return 返す({ わけ: '聞きとりのまちがい ' + r.status }, 200);
  let j = null; try { j = await r.json(); } catch (e) { }
  if (!j || typeof j.text !== 'string') return 返す({ わけ: '聞きとりの返事が読めない' }, 200);
  let 文 = j.text.trim();
  if (/^(ご視聴|ご清聴|チャンネル登録|字幕|最後までご視聴|ありがとうございました[。！!]*$)/.test(文) || /ご視聴ありがとうございました/.test(文) && 文.length < 24) 文 = '';
  return 返す({ 文 }, 200);
}

// 12-18 版3 本館を起こす（愛莉「5分ごとの見張り」・ケンジOK）: 宿のサーバー（GAS）は しばらく誰も呼ばないと寝て、次の1回が遅い。
//   Cloudflare の時計（wrangler.jsonc の crons）で5分ごとに いちばん軽い道（根幹/引き出しを見る・ids なし）を1回だけ呼んで起こしておく。
//   GAS 側の権限（時計の許可）は増やさない。口の URL はここに書かない: HONKAN_URL があればそれ、なければ 土台.js の既定の口を読む。夜中（2〜6時）は休む
async function 本館を起こす(env) {
  if (!env.YADO_KEY) return;
  const 時 = (new Date().getUTCHours() + 9) % 24; if (時 >= 2 && 時 < 6) return;
  let 口 = String(env.HONKAN_URL || '').trim();
  if (!口) {
    const r = await env.ASSETS.fetch(new Request('https://yado.invalid' + encodeURI('/chat-koe/土台.js')));
    const m = /既定のAPI = '(https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec)'/.exec(r.ok ? await r.text() : '');
    口 = m ? m[1] : '';
  }
  if (!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(口)) return;
  await fetch(口, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, redirect: 'follow',
    body: JSON.stringify({ 鍵: String(env.YADO_KEY).trim(), 塊: '根幹', すること: '引き出しを見る', データ: { ids: [] }, id: null }) }).then(r => r.text(), () => '');
}

export default {
  async scheduled(ev, env, ctx) { ctx.waitUntil(本館を起こす(env).catch(() => { })); },
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname !== '/_key' && u.pathname !== '/_listen') return env.ASSETS.fetch(req);
    if (req.method !== (u.pathname === '/_key' ? 'GET' : 'POST')) return 返す({ わけ: u.pathname === '/_key' ? 'GET だけ' : 'POST だけ' }, 405);
    let ok = false; try { ok = await 通った人か(req); } catch (e) { return 返す({ わけ: '確かめられない' }, 503); }
    if (!ok) return 返す({ わけ: '入れない' }, 403);
    if (u.pathname === '/_listen') return 聞きとる(req, env);
    if (!env.YADO_KEY) return 返す({ わけ: 'まだ鍵がしまわれていない' }, 404);
    return 返す({ 鍵: String(env.YADO_KEY).trim() }, 200);
  }
};
