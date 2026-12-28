// 公開の束へ入れる（門の /_koukai）2026-12-27 セツナ（けんじ「これから作業場動かしてガンガン直してサイトの公開までキュッと進んじゃいたい」）
//  作業場で直したページを、公開用の置き場（非公開の GitHub）へ その場で入れる。置き場に入ると、つないだ静かなサイトが 自分で新しくなる
// ・この置き場は公開。相手の置き場の名・見せない言葉・住所は ここに書かない。ぜんぶ 相手の置き場のいちばん上の `見張り.json` にある
// ・入れる前に 必ず見はる: 見せない言葉・知らない行き先・開けない物・絵の中の覚え書き。1つでもあれば 入れない（画面からも道具からも、同じ この1枚を通る）
// ・鍵は 作業場から貼る（1つの置き場だけに書ける物。GitHub に聞いて 通った時だけ、暗号にして倉へ）。画面・返事・記録には出さない
// ・道具（sagyouba-no-dougu/サイトに入れる.js）も ここの 束にする を使う。だから 手で入れても 宿から入れても 同じ字になる
// ・宿の働きの見本（mihon/ie/・kinou/）は yado-mihon.js が決める。載せると決めた物だけを、頁と同じ1つの commit に入れる
//   POST { 見本:{ 様子:true } }｜{ 見本:{ 道, 入 } }（載せる・外す を替える。外には まだ出ない）｜ { つながり:true }（鍵が通るかと期限だけ。何も書かない。⚙ つながり の1行）｜ { 様子:true } ｜ { 鍵:'…' }（空で外す） ｜ { 見る:{ 頁:[{道,文}] } } ｜ { 入れる:{ 頁, 絵:[{道,b64}] } }
import { 包む, ほどく } from './yado-hasshin.js';
import { 見本の様子, 見本の荷, 載せるを替える, 宿の置き場 } from './yado-mihon.js';
const 決めの紙 = '見張り.json', 頁の上 = 6, 頁の字 = 900000, 絵の上 = 16, 絵の字 = 1400000;

// ---------- 束にする（字だけの仕事。node でも動く）
const 逃 = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export function 頁を組む(文, 道, 決) { // 覚え書きを落とし、外で見える時の札（題の絵・本当の住所）を付け、頁どうしの行き先を 外の形に
  const q = 決.頁[道]; let t = String(文).replace(/\n?<!--[\s\S]*?-->/g, '').replace(/\n?<meta name="claude:[^>]*>/g, ''); const 題 = (/<title>([\s\S]*?)<\/title>/.exec(t) || [])[1], 説 = (/<meta name="description" content="([^"]*)"/.exec(t) || [])[1];
  if (!題 || 説 == null) throw new Error('「' + q.名 + '」に 題か説明が無い'); const 住 = 決.住所.replace(/\/$/, '');
  const 札 = [['property="og:type"', 'website'], ['property="og:site_name"', 逃(決.名前)], ['property="og:title"', 題], ['property="og:description"', 説], ['property="og:url"', 住 + q.住], ['property="og:image"', 住 + q.絵], ['property="og:image:width"', '1200'], ['property="og:image:height"', '630'], ['name="twitter:card"', 'summary_large_image']].map(([k, v]) => '\n<meta ' + k + ' content="' + v + '">').join('');
  t = t.replace('</title>', () => '</title>\n<link rel="canonical" href="' + 住 + q.住 + '">\n<link rel="icon" href="/icon.svg">' + 札);
  t = t.replace(/\s*$/, '\n'); // 終わりの空きは そろえる（作業場の紙は 終わりの改行を持たない）
  return t.split('"nakama/index.html').join('"nakama/').split('"../index.html').join('"../').split("+'/index.html'").join("+'/'").replace(/'(mihon\/yado)\/index\.html'/g, "'$1/'");
}
const 実体 = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const 開いた字 = t => t.replace(/&(?:#x([0-9a-f]+)|#(\d+)|(\w+));/gi, (m, x, d, n) => { try { return x ? String.fromCodePoint(parseInt(x, 16)) : d ? String.fromCodePoint(+d) : 実体[n] || m; } catch (e) { return m; } }).replace(/\\u([0-9a-f]{4})/gi, (m, x) => String.fromCharCode(parseInt(x, 16)));
function 読み方(t) { const 開 = 開いた字(t).replace(/[\u200b-\u200d\u2060\ufeff\u00ad]/g, ''), 素 = 開.replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/gi, ' ').replace(/<[^>]*>/g, ''); return [開, 素, 開.normalize('NFKC'), 素.normalize('NFKC')]; } // 札で切れた字・全角・符号で書いた字 も見つける
const 合わせ道 = (所, u) => { const 段 = u.charAt(0) === '/' ? [] : 所.split('/').slice(0, -1); for (const s of u.replace(/^\//, '').split('/')) { if (s === '..') { if (!段.length) return null; 段.pop(); } else if (s && s !== '.') 段.push(s); } return 段.join('/') + (/\/$/.test(u) || !u.replace(/^\//, '') ? (段.length ? '/' : '') + 'index.html' : ''); };
export function 使う物(t, 道) { // 頁が使う 中の物の道（書いてある分・塊の data-絵・台本の中の字）
  const 出 = new Set(), 足 = u => { u = String(u || '').replace(/[?#].*$/, ''); if (!u || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(u) || /[$'"{}<>\s]/.test(u)) return; try { u = decodeURIComponent(u); } catch (e) { } 出.add(合わせ道(道, u) || '（外に出る道）' + u); };
  for (const m of t.matchAll(/\s(?:href|src|poster)=(["'])([^"'#]*)[^"']*\1/g)) 足(m[2]); for (const m of t.matchAll(/url\(\s*["']?([^)'"\s]+)/g)) 足(m[1]); for (const m of t.matchAll(/\sdata-絵="([^"]*)"/g)) m[1].split(/\s+/).forEach(足);
  for (const m of t.matchAll(/["'`]((?:\.\.\/)*(?:img|mihon)\/[\w./-]+\.(?:webp|png|jpe?g|gif|svg|html))["'`#]/g)) 足(m[1]); return [...出];
}
function 絵に覚え書き(u) { let s = ''; const 端 = [u.subarray(0, 8000), u.subarray(Math.max(0, u.length - 8000))]; for (const x of 端) for (let i = 0; i < x.length; i++) s += String.fromCharCode(x[i]); return /EXIF|Exif\0|XMP |http:\/\/ns\.adobe\.com|photoshop|tEXt|iTXt|zTXt/.test(s); }
// 頁々 = [{道, 文}]（作業場の元の字）、ある = 置き場の棚にある道の Set、絵 = [{道, u8}]（足す絵）→ { 出: {道: 字}, 困: [{何, 所}], 無い: [道] }
export function 束にする(頁々, 決, ある, 絵) {
  const 出 = {}, 困 = [], 無 = new Set(), 足し = new Set((絵 || []).map(x => x.道)), 言 = (何, 所) => { if (困.length < 40 && !困.some(k => k.何 === 何 && k.所 === 所)) 困.push({ 何, 所: String(所).replace(/\s+/g, ' ').slice(0, 90) }); };
  for (const p of 頁々) { if (!決.頁[p.道]) throw new Error('公開の頁ではない'); try { 出[p.道] = 頁を組む(p.文, p.道, 決); } catch (e) { 言('頁の形', e.message); } }
  const 家 = 決.住所.replace(/^https:\/\//, '').replace(/\/$/, ''), 名 = 道 => 決.頁[道].名;
  for (const 道 of Object.keys(出)) {
    const t = 出[道], 読 = 読み方(t);
    for (const [何, 形] of 決.見せない) { const 済 = new Set(); for (const s of 読) for (const m of s.matchAll(new RegExp(形, 'giu'))) { if (済.has(m[0]) || 済.size > 5) continue; 済.add(m[0]); 言(何, 名(道) + '「' + s.slice(Math.max(0, m.index - 12), m.index + m[0].length + 12) + '」'); } }
    for (const m of 読[0].matchAll(/(?:https?:)?\/\/([a-z0-9][a-z0-9.-]*\.[a-z]{2,}(?:\/[\w]+)?)/gi)) { const u = m[1].toLowerCase(); if (!(u === 家 || u.startsWith(家 + '/') || 決.知っている先.some(k => u === k || (!k.includes('/') && u.split('/')[0] === k)))) 言('知らない行き先', 名(道) + '「' + u + '」'); }
    for (const u of 使う物(t, 道)) { if (/^（/.test(u)) 言('開けない道', 名(道) + '「' + u + '」'); else if (!ある.has(u) && !足し.has(u) && !出[u]) { if (/\.(webp|png|jpe?g|gif)$/i.test(u)) 無.add(u); else 言('開けない道', 名(道) + '「' + u + '」'); } }
  }
  for (const x of 絵 || []) if (絵に覚え書き(x.u8)) 言('絵の中の覚え書き', x.道);
  return { 出, 困, 無い: [...無] };
}

// ---------- GitHub
class だめ extends Error { constructor(わけ, 番) { super(わけ); this.わけ = わけ; this.番 = 番; } }
let 頭の期限 = null; // 鍵の期限は GitHub の返事の頭に付く（2027-01-02 03:04:05 UTC の形。期限なしの鍵には付かない）
export function 期限を読む(s) { const m = /^(\d{4})-(\d\d)-(\d\d)[ T](\d\d):(\d\d):(\d\d)\s*(?:UTC|GMT|Z|([+-])(\d\d):?(\d\d))$/.exec(String(s || '').trim()); return m ? Date.UTC(+m[1], m[2] - 1, +m[3], +m[4], +m[5], +m[6]) - (m[7] ? (m[7] === '-' ? -1 : 1) * (m[8] * 60 + +m[9]) * 60000 : 0) : null; }
async function 聞く(鍵, 道, 体, 方) {
  let r; try { r = await fetch('https://api.github.com' + 道, { method: 方 || (体 ? 'POST' : 'GET'), signal: AbortSignal.timeout(25000), headers: { authorization: 'Bearer ' + 鍵, accept: 'application/vnd.github+json', 'x-github-api-version': '2022-11-28', 'user-agent': 'yado-koukai', ...(体 ? { 'content-type': 'application/json' } : {}) }, body: 体 ? JSON.stringify(体) : undefined }); } catch (e) { throw new だめ('GitHub につながらなかったよ。少しおいて もう一度押してね'); }
  if (r.ok) { 頭の期限 = 期限を読む(r.headers && r.headers.get('github-authentication-token-expiration')); return r.json(); } if (r.status === 401) throw new だめ('鍵が切れているか、消されているよ。新しい鍵を貼ってね', 401);
  throw new だめ(r.status === 403 || r.status === 404 ? 'この鍵では 置き場に入れなかったよ（Contents が Read and write か、置き場を選んだかを見てね）' : r.status === 409 || r.status === 422 ? 'ほかの直しと重なったよ。もう一度押してね' : 'GitHub が ' + r.status + ' と答えたよ', r.status);
}
const 戻 = s => Uint8Array.from(atob(String(s).replace(/\s/g, '')), c => c.charCodeAt(0));
const 字64 = u => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s); };
async function 中の印(u) { const h = new TextEncoder().encode('blob ' + u.length + '\0'), a = new Uint8Array(h.length + u.length); a.set(h); a.set(u, h.length); return [...new Uint8Array(await crypto.subtle.digest('SHA-1', a))].map(b => b.toString(16).padStart(2, '0')).join(''); }
export async function 置き場の鍵(env, 倉) { const 覚 = await 倉.koukai({ する: '読む' }); return 覚.鍵 ? ほどく(env, 覚.鍵) : ''; } // 門の中だけで使う（頼みの箱を読む時）。返事や記録に出さない
async function 置き場を見つける(鍵) { // 鍵で見える非公開の置き場は 1つだけのはず。広い鍵は受けとらない
  const l = (await 聞く(鍵, '/user/repos?per_page=100&visibility=private')).filter(x => x.private && x.full_name !== 宿の置き場); // 宿の置き場は 数えない（非公開にしたあと、頼みの箱を読むために 同じ鍵に足す。yado-tanomi.js）
  if (!l.length) throw new だめ('この鍵で見える 非公開の置き場が無いよ。Repository access で Only select repositories を選んで、置き場を1つ選んでね');
  if (l.length > 1) throw new だめ('この鍵は 広すぎるよ（' + l.length + 'この置き場に入れる）。Only select repositories で、1つだけ選んでね'); return { 名: l[0].full_name, 枝: l[0].default_branch };
}
async function 棚を読む(鍵, 場) {
  const ref = await 聞く(鍵, '/repos/' + 場.名 + '/git/ref/heads/' + 場.枝), 先 = ref.object.sha, 木 = await 聞く(鍵, '/repos/' + 場.名 + '/git/trees/' + 先 + '?recursive=1'), 紙 = (木.tree || []).find(x => x.path === 決めの紙); if (!紙 || 木.truncated) throw new だめ('置き場に 見はりの紙が無いよ。セツナに言ってね');
  const 決 = JSON.parse(new TextDecoder().decode(戻((await 聞く(鍵, '/repos/' + 場.名 + '/git/blobs/' + 紙.sha)).content))); if (!決.棚 || !決.頁 || !Array.isArray(決.見せない) || !決.見せない.length || !Array.isArray(決.知っている先)) throw new だめ('見はりの紙の形がちがうよ。セツナに言ってね');
  const 物 = new Map(); for (const x of 木.tree) if (x.type === 'blob' && x.path.startsWith(決.棚 + '/')) 物.set(x.path.slice(決.棚.length + 1), x.sha); return { 先, 決, 物 };
}
async function 出ているか(決) { try { const r = await fetch(決.住所.replace(/\/$/, '') + '/icon.svg', { redirect: 'manual', signal: AbortSignal.timeout(5000) }); return r.status === 200 ? true : r.status === 404 ? false : null; } catch (e) { return null; } } // 外から見えるか（null = 分からない）

// ---------- 倉（'公開の倉'）: 暗号にした鍵と 置き場、前に入れた時だけ
export function 公開の帳(sql, d, 覚え) {
  if (!覚え.表) { sql.exec('CREATE TABLE IF NOT EXISTS koukai (k TEXT PRIMARY KEY, v TEXT)'); 覚え.表 = true; }
  if (d.する === '読む') return Object.fromEntries(sql.exec('SELECT k, v FROM koukai').toArray().map(r => [r.k, JSON.parse(r.v)]));
  if (d.する === '書く') { for (const k of Object.keys(d.値)) { if (d.値[k] == null) sql.exec('DELETE FROM koukai WHERE k = ?', k); else sql.exec('INSERT INTO koukai (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v', k, JSON.stringify(d.値[k])); } return true; }
  return null;
}
function 受けた頁(q) { const a = q && Array.isArray(q.頁) ? q.頁 : []; if (!a.length || a.length > 頁の上 || a.some(p => !p || typeof p.道 !== 'string' || typeof p.文 !== 'string' || p.文.length > 頁の字) || new Set(a.map(p => p.道)).size !== a.length) throw new だめ('ページの形がちがうよ'); return a; }
function 受けた絵(q) {
  const a = Array.isArray(q.絵) ? q.絵 : []; if (a.length > 絵の上) throw new だめ('一度に足せる絵は ' + 絵の上 + '枚までだよ');
  return a.map(x => { if (!x || !/^(?:[\w-]+\/)*[\w.-]+\.(?:webp|png|jpe?g|gif)$/i.test(x.道 || '') || /(^|\/)\.\.?(\/|$)/.test(x.道) || typeof x.b64 !== 'string' || x.b64.length > 絵の字) throw new だめ('絵の形がちがうよ'); return { 道: x.道, b64: x.b64, u8: 戻(x.b64) }; });
}
export async function 公開の口(d, env, 倉) {
  try {
    const 覚 = await 倉.koukai({ する: '読む' }), 通った = async () => { const 通 = { 時: Date.now(), 期限: 頭の期限 }, 前 = 覚.通 || {}; if (前.期限 !== 通.期限 || !(通.時 - 前.時 < 6e5)) await 倉.koukai({ する: '書く', 値: { 通 } }); return 通; }; // 最後に鍵が通った時と 期限（10分に1回だけ書く）
    if (d.鍵 != null) {
      const 鍵 = String(d.鍵).trim(); if (!鍵) { await 倉.koukai({ する: '書く', 値: { 鍵: null, 場: null, 通: null } }); return { 済: true, 鍵: false }; }
      if (!/^github_pat_[A-Za-z0-9_]{40,300}$/.test(鍵)) return { わけ: '鍵の形がちがうみたい。github_pat_ で始まる字を、そのまま貼ってね' };
      const 場 = await 置き場を見つける(鍵); await 棚を読む(鍵, 場); await 聞く(鍵, '/repos/' + 場.名 + '/git/blobs', { content: '', encoding: 'utf-8' }); // 空の中身を1つ置いてみて、書けるかを見る（どこにも つながらない）
      await 倉.koukai({ する: '書く', 値: { 鍵: await 包む(env, 鍵), 場, 通: { 時: Date.now(), 期限: 頭の期限 } } }); return { 済: true, 鍵: true };
    }
    if (d.見本) { if (d.見本.道) { const 載 = 載せるを替える(覚, d.見本); if (!載) return { わけ: '形がちがう' }; await 倉.koukai({ する: '書く', 値: { 載せる: 載 } }); 覚.載せる = 載; } return { 見本: await 見本の様子(env, 覚) }; }
    if (!覚.鍵 || !覚.場) return { 鍵: false }; if (d.様子) return { 鍵: true, 前: 覚.前 || null, 外: 覚.外 || null }; // 外 = 前に見た時の { 出てる, 時 }（ここでは 外へ聞きに行かない）
    const 外を = async 出てる => { if (typeof 出てる === 'boolean' && (!覚.外 || 覚.外.出てる !== 出てる)) await 倉.koukai({ する: '書く', 値: { 外: { 出てる, 時: Date.now() } } }); return 出てる; };
    let 鍵; try { 鍵 = await ほどく(env, 覚.鍵); } catch (e) { return { 鍵: false }; }
    if (d.つながり) { try { await 聞く(鍵, '/repos/' + 覚.場.名 + '/git/ref/heads/' + 覚.場.枝); return { 鍵: true, 通る: true, ...(await 通った()) }; } catch (e) { if (e instanceof だめ) return { 鍵: true, 通る: false, わけ: e.わけ, 鍵切れ: e.番 === 401 || undefined, 前に通った: (覚.通 || {}).時 || null }; throw e; } }
    const 見本を = (棚, 頁) => 見本の荷(env, 覚, 棚, 鍵, 頁.some(p => /["'(\/]kinou\//.test(p.文))), 荷の札 = m => ({ 変: m.変, 困: m.困, 待ち: m.待ち });
    if (d.見る) { const 頁 = 受けた頁(d.見る), 棚 = await 棚を読む(鍵, 覚.場); await 通った(); const 荷 = await 見本を(棚, 頁), r = 束にする(頁, 棚.決, new Set([...棚.物.keys(), ...荷.要る.keys()])), 変 = []; for (const k of Object.keys(r.出)) if (await 中の印(new TextEncoder().encode(r.出[k])) !== 棚.物.get(k)) 変.push(k); return { 鍵: true, 変, 困: r.困, 無い: r.無い, 見本: 荷の札(荷), 出てる: await 外を(await 出ているか(棚.決)), 住所: 棚.決.住所, 前: 覚.前 || null }; }
    if (d.入れる) {
      const 頁 = 受けた頁(d.入れる), 絵 = 受けた絵(d.入れる);
      for (let 回 = 0; ; 回++) try {
        const 棚 = await 棚を読む(鍵, 覚.場), 荷 = await 見本を(棚, 頁), r = 束にする(頁, 棚.決, new Set([...棚.物.keys(), ...荷.要る.keys()]), 絵); if (r.困.length || r.無い.length) return { 鍵: true, 止めた: true, 困: r.困, 無い: r.無い };
        const 札 = [], 使 = new Set(Object.keys(r.出).flatMap(k => 使う物(r.出[k], k))); for (const k of Object.keys(r.出)) if (await 中の印(new TextEncoder().encode(r.出[k])) !== 棚.物.get(k)) 札.push({ path: 棚.決.棚 + '/' + k, mode: '100644', type: 'blob', content: r.出[k] });
        const 頁数 = 札.length; for (const x of 絵) if (使.has(x.道) && await 中の印(x.u8) !== 棚.物.get(x.道)) { if (棚.物.has(x.道)) continue; /* もうある絵は 上書きしない（ほかの頁も使っている） */ 札.push({ path: 棚.決.棚 + '/' + x.道, mode: '100644', type: 'blob', sha: (await 聞く(鍵, '/repos/' + 覚.場.名 + '/git/blobs', { content: x.b64, encoding: 'base64' })).sha }); }
        const 頁と絵 = 札.length, 絵数 = 頁と絵 - 頁数; for (const [k, x] of 荷.要る) 札.push({ path: 棚.決.棚 + '/' + k, mode: '100644', type: 'blob', ...(x.文 != null ? { content: x.文 } : { sha: (await 聞く(鍵, '/repos/' + 覚.場.名 + '/git/blobs', { content: 字64(x.u8), encoding: 'base64' })).sha }) }); for (const k of 荷.消す) 札.push({ path: 棚.決.棚 + '/' + k, mode: '100644', type: 'blob', sha: null });
        const 時 = Date.now(), 出てる = await 外を(await 出ているか(棚.決)); if (!札.length) return { 鍵: true, 入れた: 0, 出てる, 住所: 棚.決.住所 };
        const 道 = '/repos/' + 覚.場.名 + '/git/', 木 = await 聞く(鍵, 道 + 'trees', { base_tree: 棚.先, tree: 札 }), 新 = await 聞く(鍵, 道 + 'commits', { message: '作業場から: ' + 札.slice(0, 頁数).map(x => 棚.決.頁[x.path.slice(棚.決.棚.length + 1)].名).concat(荷.変.length ? '見本（' + 荷.変.join('・') + '）' : []).join('・') + (絵数 ? '（絵 ' + 絵数 + '枚）' : ''), tree: 木.sha, parents: [棚.先] });
        await 聞く(鍵, 道 + 'refs/heads/' + 覚.場.枝, { sha: 新.sha, force: false }, 'PATCH'); await 倉.koukai({ する: '書く', 値: { 前: { 時, 数: 札.length }, 見本の前: 荷.前 } }); return { 鍵: true, 入れた: 札.length, 見本: 荷の札(荷), 時, 出てる, 住所: 棚.決.住所 };
      } catch (e) { if (!(e instanceof だめ) || !(e.番 === 409 || e.番 === 422) || 回) throw e; }
    }
    return { わけ: '形がちがう' };
  } catch (e) { if (e instanceof だめ) return { わけ: e.わけ, 鍵切れ: e.番 === 401 || undefined }; throw e; }
}
