// 宿の門（Cloudflare Worker）2026-12-18 セツナ
// ケンジ「パソコンで宿を開けない」: 宿の鍵は端末ごとにしまうので、新しい端末には鍵がなかった。
// 鍵は Cloudflare の秘密（YADO_KEY）に1つだけ置き、Cloudflare Access を通った人にだけ /_key で渡す（横: 鍵の置き場は1か所）。
// ・ここを通るのは /_key だけ（wrangler.jsonc の run_worker_first）。ほかの絵や頁は今までどおり静かなファイルのまま
// ・Access が外れても漏れないよう、Access の印（JWT）を自分でも確かめる（チームの公開鍵で署名を見る・期限・発行元）
// ・鍵は返事にだけ乗せ、どこにも残さない（no-store）
// 12-18 版2 /_listen（聞きとりの近道）: 声の灰色の字は 宿のサーバー（GAS）を通ると往復だけで4秒かかっていた。
//   Groq の鍵を Cloudflare の秘密 GROQ_KEY に置き、ここから直に Whisper へ。音（wav そのまま）を受けて { 文 } だけ返す。音も字も残さない。
//   言葉表・無音の幻を捨てる決まりは 本館.gs の honkanListen0_ と同じ（写し。変えるときは両方）。GROQ_KEY がなければ 404 で、画面は今の道（GAS）へ戻る
// 12-19 版4 宿の倉（ケンジ「Cloudflare に渡して早くなるものは全部」）: 宿の道（GAS）を 門 が代わりに呼ぶ /_saki。
//   ・鍵は 門 が YADO_KEY から足す（画面は鍵を送らない）。
//   ・読むだけの道（質問箱・愛莉の様子・書庫・絵日記・予定・やること…）は 門 の倉（Durable Object・SQLite）に写しを置き、
//     次からは写しをすぐ返して、裏で宿に聞き直す（Duet と同じ「出しながら新しくする」）。書く道を通ったら、その塊の写しは捨てる。
//   ・5分ごとの時計で、質問箱・様子・作戦・書庫の一覧・絵日記の目録 の写しを先に新しくしておく（開いた時にもう手元にある）。
//   ・倉は Cloudflare の中だけ（中身はケンジの宿の返事と同じ。外へは出さない）。1つ 1.9MB を超える返事は写さない
import { DurableObject } from 'cloudflare:workers';
import { 渡された物, 手本を作る, 字の答え } from './yado-mimi.js'; // 12-27 聞きとりの手本（同じ音の字を 話の流れに合う方へ）と、戻った字の洗い方。中身は yado-mimi.js だけが知っている
import { LINEの帳 } from './yado-line.js'; // 12-22 選んだ人の LINE（/_line）。中身は yado-line.js だけが知っている
import { 招待の口, 招待の帳, 人のことらしい } from './yado-shoutai.js'; // 12-23 招待したAI（/_shoutai）
import { 性格の道, 頼みを組む as 性格の頼み, 返事を洗う as 性格の返事 } from './yado-seikaku.js'; // 12-25 キャラクタープレビュー（性格の試し）。頼みの組み方は yado-seikaku.js だけが知っている
import { 間柄の子, 間柄を組む } from './yado-aidagara.js'; // 12-26 二人の間柄（保管庫の 気持ちの帳・口調の目安の表・間柄の記録 から、愛莉の頭に足す字を組む）。組み方は yado-aidagara.js だけが知っている
import { 調べる } from './yado-shirabe.js'; // 12-22 ヒナタの調べ物（/_shirabe）
import { 日々の口で, 日々の道 } from './yado-hibi.js'; // 12-22 毎日使う道具は 前の宿を通さず 新しい口へ（住所が入るまでは何も変わらない）
import { リンクの絵 } from './yado-sankou.js'; // 12-28 参考の絵: リンクから取る所（検める所は yado-e.js が使う）
import { 絵の口, 絵の帳, 仕上げの帳 } from './yado-e.js'; // 12-22 絵を描く口（/_e）。中身は yado-e.js だけが知っている
import { 漫画の口 } from './yado-manga.js'; // 12-29 💬 漫画の部屋（案3つ・ネタ帳）
import { その場の口, その場の帳 } from './yado-kaku.js'; // 12-28 📣 発信 の ✍ その場で書いて出す。中身は yado-kaku.js だけが知っている
import { 伸びの口, 伸びの帳 } from './yado-nobi.js'; // 12-28 📣 発信 の 📈 伸び（数をしまう・画面の写真から読む）
import { 発信の口, 発信の帳, 発信の時計 } from './yado-hasshin.js'; // 12-23 X とインスタの発信（/_hasshin と 5分ごとの時計）。中身は yado-hasshin.js だけが知っている
import { 米の口, 米の時計, 日の口, 日の時計, 株をまとめて, 会社の口, 足しを読む, 足した番号 } from './yado-beikabu.js'; // 12-23 アメリカの株の練習の帳（/_kabu の 米 と 時計）
import { 手本の口, 手本の時計, 手本の時か, 手本の様子を作る } from './yado-tehon.js'; // 12-26 株のお手本（/_kabu の 手本 と 10分ごとの時計）。にせのお金の練習だけ。中身は yado-tehon.js だけが知っている
import { 株の口, 株の帳, 株の時計, 開示を取る } from './yado-kabu.js'; // 12-23 株の「動いた理由」（/_kabu と 5分ごとの時計）。中身は yado-kabu.js だけが知っている
import { 秘密の口, 秘密の帳, 少しずつ移す } from './yado-himitsu.js'; // 12-23 秘密の部屋の音・絵・動画の倉（/_himitsu）。中身は yado-himitsu.js だけが知っている
import { チャットの絵の口, チャットの絵の帳 } from './yado-chat-e.js'; // 12-26 チャットの絵の棚（けんじが送った絵の表示用と、返事の絵の小さい絵。/_chate）。中身は yado-chat-e.js だけが知っている
import { 公開の口, 公開の帳, 置き場の鍵 } from './yado-koukai.js'; // 12-27 作業場で直したページを 公開用の置き場へ入れる（/_koukai）。見はりと入れ方は yado-koukai.js だけが知っている
import { めくる図の口, めくる図の帳, 棚を見る } from './yado-mekuru.js'; // 12-27 めくって読む図の頁の棚（/_mekuru）。中身は yado-mekuru.js だけが知っている
import { 保存の口, 保存の帳, 保存の道か, 置く間 } from './yado-hozon.js'; // 12-23 絵と動画を端末に保存（今の小窓のための、2時間だけの預かり所。/_hozon）。中身は yado-hozon.js だけが知っている
import { お土産の口, お土産の数 } from './yado-omiyage.js'; // 12-25 出かけた子のお土産（/_omiyage）
import { 困りごとの口, 朝の番 as 困りごとの番 } from './yado-komari.js'; // 2027-01-01 困りごと帳（/_komari）
import { 集めの時計, 知らせを足す, 集める時か } from './yado-atsume.js'; // 12-25 集め役: 定期の番の下調べ（案件・ニュース）を外の係に。中身は yado-atsume.js だけが知っている
import * as 定 from './yado-teiji.js'; // 12-30 定時の番: 決まった時に動く物の名簿と、やる・休む・時刻・頻度の決め（置き場は 倉の共 '定時' だけ）
import { 役割 } from './yado-yakuwari.js'; // 2027-01-01 だれが何をしているか（工事と定時の 役割 の札）
import { よその板の時計 } from './yado-yosoita.js'; // 12-23 裏の掲示板の外の話（1日1回）。中身は yado-yosoita.js だけが知っている
import { 頼みの回, 頼みの時計, 箱を見る } from './yado-tanomi.js'; // 12-27 外の係への頼みの箱（1分ごとの時計）。中身は yado-tanomi.js だけが知っている
import { 控えを選ぶ, 控えを書いた, 控えた, 控えを残す, 古い話を消す } from './yado-hikae.js'; // 12-24 チャットの古い話を 消す前に 月ごとにドライブへ。中身は yado-hikae.js だけが知っている
import { 見る時, 日の名, つまずきを足す, 門で見る, 紙にする, 紙の名 } from './yado-mimawari.js'; // 12-24 毎朝の見まわり（AI なし）。見る物と決まりは yado-mimawari.js だけが知っている
import { 家の印, 家の帳 } from './yado-ie.js'; // 12-27 声と音の安全策: 線をつないだ画面が 家のネットワークの中か。中身は yado-ie.js だけが知っている（番号は残さない）
import { 外の係に, いつもの型 } from './yado-soto.js';
import { 打ち分けの口 } from './yado-uchiwake.js'; // 12-28 1本の入力欄の打ち分け（/_uchiwake）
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
  const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', 鍵, b64u(部[2]), new TextEncoder().encode(部[0] + '.' + 部[1]));
  if (!ok) return false;
  // 12-21 呼び鈴: Access の「サービストークン」（人ではない合鍵）の印は email を持たず common_name を持つ。人か合鍵かを返す
  return 中.email ? '人' : (中.common_name ? '合鍵' : false);
}

function 期限(req) { try { const c = /(?:^|;\s*)CF_Authorization=([^;]+)/.exec(req.headers.get('cookie') || ''); return JSON.parse(文字(b64u((req.headers.get('cf-access-jwt-assertion') || (c ? c[1] : '')).split('.')[1]))).exp * 1000 || 0; } catch (e) { return 0; } } // 確かめ終えた印の期限（通った人か のあとでだけ使う）
const 音の型 = { 'audio/wav': 'wav', 'audio/webm': 'webm', 'audio/ogg': 'ogg', 'audio/mp4': 'm4a', 'audio/mpeg': 'mp3', 'audio/x-m4a': 'm4a' };
// 12-22 版（ケンジ「ボイスが 混んでて字にできない が続く。別の道でなんとかならない？」）:
//   Groq の whisper（無料の枠: 1分10回・1日の回数・1時間/1日の音の秒数に上限）に当たると 429 で止まっていた。話している間の灰色の字（3秒ごと）だけで1分の回数を使い切る。
//   いつもの道 Groq → 429・5xx・つながらない時は すぐ Cloudflare Workers AI の whisper（門の中の AI。鍵は要らない・1日1万ニューロンの無料の分＝音で約200分・学習に使われない）。
//   Groq が 429 を返したら retry-after（なければ60秒）の間は Groq を呼ばずに Cloudflare へ（この門の中だけの覚え）。どの道で字にしたかを 道 で返す
const 聞きとりの型 = ['whisper-large-v3', '@cf/openai/whisper-large-v3-turbo']; // Groq → Cloudflare
let Groqの休み = 0, Groqの休みのわけ = '';
function b64(buf) { const u = new Uint8Array(buf); let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); }
async function Groqで(音, 型, 拡張, env, 手本) {
  if (!env.GROQ_KEY) return { わけ: 'Groq の鍵がない', 次へ: true };
  if (Date.now() < Groqの休み) return { わけ: 'Groq は休み中（' + Groqの休みのわけ + '・あと' + Math.ceil((Groqの休み - Date.now()) / 1000) + '秒）', 次へ: true, 混雑: true, 待つ秒: Math.ceil((Groqの休み - Date.now()) / 1000) };
  const f = new FormData();
  f.append('file', new Blob([音], { type: 型 }), 'koe.' + 拡張);
  f.append('model', 聞きとりの型[0]); f.append('language', 'ja'); f.append('response_format', 'verbose_json'); f.append('temperature', '0'); f.append('prompt', 手本.文);
  let r; try { r = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', { method: 'POST', headers: { Authorization: 'Bearer ' + String(env.GROQ_KEY).trim() }, body: f }); }
  catch (e) { return { わけ: 'Groq につながらない', 次へ: true }; }
  if (r.status === 429) {
    const 秒 = Math.min(3600, Math.max(5, Math.ceil(parseFloat(r.headers.get('retry-after') || '60') || 60)));
    const 残り = r.headers.get('x-ratelimit-remaining-requests');
    Groqの休みのわけ = 残り === '0' ? 'Groq の1日の回数を使い切り' : 秒 > 120 ? 'Groq の音の秒数の上限' : 'Groq の1分の回数の上限';
    Groqの休み = Date.now() + 秒 * 1000;
    return { わけ: Groqの休みのわけ + '（429・あと' + 秒 + '秒）', 次へ: true, 混雑: true, 待つ秒: 秒 };
  }
  if (r.status === 401 || r.status === 403) return { わけ: 'Groq の鍵が使えない（' + r.status + '）', 次へ: true };
  if (!r.ok) return { わけ: 'Groq のまちがい ' + r.status, 次へ: true, 混雑: r.status >= 500 };
  let j = null; try { j = await r.json(); } catch (e) { }
  if (!j || typeof j.text !== 'string') return { わけ: 'Groq の返事が読めない', 次へ: true };
  return 字の答え(j, 'Groq', 手本);
}
async function Cloudflareで(音, env, 手本) {
  if (!env.AI || typeof env.AI.run !== 'function') return { わけ: 'Cloudflare の AI がつながっていない' };
  try {
    const j = await env.AI.run(聞きとりの型[1], { audio: b64(音), task: 'transcribe', language: 'ja', initial_prompt: 手本.文 });
    if (!j || typeof j.text !== 'string') return { わけ: 'Cloudflare の返事が読めない' };
    return 字の答え(j, 'Cloudflare', 手本);
  } catch (e) {
    const m = String(e && e.message || e);
    if (/4006|allocation|neuron/i.test(m)) return { わけ: 'Cloudflare の今日の無料の分を使い切り（朝9時に戻る）', 混雑: true, 待つ秒: 3600 };
    if (/3040|capacity|429|rate/i.test(m)) return { わけ: 'Cloudflare も混んでいる', 混雑: true, 待つ秒: 30 };
    return { わけ: 'Cloudflare のまちがい（' + m.slice(0, 60) + '）' };
  }
}
async function 聞きとる(req, env) {
  const 型 = String(req.headers.get('content-type') || '').split(';')[0].toLowerCase(), 拡張 = 音の型[型];
  if (!拡張) return 返す({ わけ: '音の形がちがう' }, 415);
  const 音 = await req.arrayBuffer();
  if (音.byteLength > 3200000) return 返す({ わけ: '音が長すぎる' }, 413);
  if (音.byteLength < 800) return 返す({ 文: '' }, 200);
  if (!env.GROQ_KEY && !env.AI) return 返す({ わけ: 'GROQ_KEY がまだない' }, 404);
  const 手本 = 手本を作る(渡された物(req.headers.get('x-tegakari'))); // 画面が送る よく出る言葉と直前の字。記録には残さない
  const g = await Groqで(音, 型, 拡張, env, 手本);
  if (!g.次へ) return 返す(g, 200);
  // 12-22 灰色の字（X-Kari: 1）は Cloudflare に回さない（Cloudflare の1日の分は 確定の字のために残す）
  if (req.headers.get('x-kari') === '1') return 返す({ わけ: g.わけ, 混雑: true, 待つ秒: g.待つ秒 || 30, 仮: true }, 200);
  const c = await Cloudflareで(音, env, 手本);
  if (typeof c.文 === 'string') { c.前のわけ = g.わけ; return 返す(c, 200); }
  // 両方だめ: わけを分けて返す。混んでいる（待てば直る）時だけ 混雑 と 待つ秒
  const 混雑 = !!(g.混雑 || c.混雑);
  const 待ち = [g.混雑 ? g.待つ秒 || 60 : 0, c.混雑 ? c.待つ秒 || 30 : 0].filter(Boolean); // 先に空くほうを待つ
  return 返す({ わけ: g.わけ + '／' + c.わけ, 混雑, 待つ秒: 待ち.length ? Math.min.apply(null, 待ち) : 30 }, 200);
}

// 12-18 版3 本館を起こす（愛莉「5分ごとの見張り」・ケンジOK）: 宿のサーバー（GAS）は しばらく誰も呼ばないと寝て、次の1回が遅い。
//   Cloudflare の時計（wrangler.jsonc の crons）で5分ごとに いちばん軽い道（根幹/引き出しを見る・ids なし）を1回だけ呼んで起こしておく。
//   GAS 側の権限（時計の許可）は増やさない。口の URL はここに書かない: HONKAN_URL があればそれ、なければ 土台.js の既定の口を読む。夜中（2〜6時）は休む
let 口の覚え = ''; // 12-24: 置き場の土台.js（約220KB）から読むのは この門が起きて最初の1回だけ（前は 呼ばれるたびに読んでいた）
async function 本館の口(env) {
  let 口 = String(env.HONKAN_URL || '').trim() || 口の覚え;
  if (!口) {
    const r = await env.ASSETS.fetch(new Request('https://yado.invalid' + encodeURI('/chat-koe/土台.js')));
    const m = /既定のAPI = '(https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec)'/.exec(r.ok ? await r.text() : '');
    口 = m ? m[1] : ''; 口の覚え = 口;
  }
  return /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(口) ? 口 : '';
}
// 12-23 よその板のまとめを、ドライブの 荷の上げ口（本館の箱/引き出しの上げ口/<名>/）に1つ置く。1日1回だけ
async function 上げ口に置く(env, 名, 物) {
  const 口 = await 本館の口(env); if (!口 || !env.YADO_KEY) throw new Error('宿の口がない');
  if (!/^[A-Za-z0-9]{8,40}$/.test(String(名))) throw new Error('荷の名が約束とちがう（英数8〜40字）: ' + String(名).slice(0, 40)); // 宿の上げ口は 英数8〜40字の名だけ受ける
  const u = new TextEncoder().encode(JSON.stringify(物)); let s = ''; for (let i = 0; i < u.length; i += 0x2000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x2000));
  const r = await fetch(口, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, redirect: 'follow', signal: AbortSignal.timeout(60000),
    body: JSON.stringify({ 鍵: String(env.YADO_KEY).trim(), 塊: '根幹', すること: '荷の上げ口', データ: { 上げid: 名, 名前: 名 + '.json', 型: 'application/json', 番: 0, 全部: 1, b64: btoa(s) }, id: null }) });
  const t = await r.text(); if (!r.ok || !/"受けた":\s*\[0/.test(t)) throw new Error('置けなかった ' + r.status + ' ' + t.slice(0, 60));
}
const お土産の倉 = env => ({ 読む: async () => { const o = await 倉(env).tomo_yomu(['お土産']); try { return JSON.parse(o['お土産'].値); } catch (e) { return {}; } }, 書く: v => 倉(env).tomo_oku('お土産', JSON.stringify(v), Date.now()) });
const 困りごとの倉 = env => ({ 読む: async ks => { const o = await 倉(env).tomo_yomu(ks), 出 = {}; for (const k of ks) try { if (o[k]) 出[k] = JSON.parse(o[k].値); } catch (e) { } return 出; }, 書く: (k, v) => 倉(env).tomo_oku(k, JSON.stringify(v), Date.now()) });
const よその倉 = env => ({ 読む: async () => { const o = await 倉(env).tomo_yomu(['よその板']); try { return JSON.parse(o['よその板'].値); } catch (e) { return {}; } }, 書く: v => 倉(env).tomo_oku('よその板', JSON.stringify(v), Date.now()) });
async function 控えの口(env, 塊, する, データ) {
  const h = await 日々の口で(env, 塊, する, JSON.stringify({ 鍵: String(env.YADO_KEY || '').trim(), 塊, すること: する, データ })), j = h ? JSON.parse(文字(new Uint8Array(h.中))) : null;
  if (j && j.名 && する === '作る') try { await 倉(env).sutete((await 古くする名(塊, する, JSON.stringify(データ))).名々); } catch (e) { } // 書庫の棚の写しは 古くなった
  return j;
}
// 12-24 毎朝の見まわり: 門の側で見る物を集めて、紙をドライブへ、札を倉へ（中身と決まりは yado-mimawari.js）
const 置き場を読む = async (env, 道) => { const r = await env.ASSETS.fetch(new Request('https://yado.invalid' + encodeURI(道))); return r.ok ? await r.text() : null; };
async function 見まわり(env, 材, 倉のわけ) {
  const 今 = Date.now(), 答え = async h => { const t = h && h.中 ? new TextDecoder().decode(h.中) : ''; return h && h.番号 === 200 && t.charAt(0) === '{' && !/"まちがい"\s*:/.test(t.slice(0, 300)) ? { ok: true } : { ok: false, わけ: h ? '返事がおかしい（' + h.番号 + ' ' + ((/"(?:まちがい|わけ)"\s*:\s*"([^"]{0,80})/.exec(t.slice(0, 400)) || [])[1] || '') + '）' : '答えない' }; };
  const 門 = await 門で見る({
    読む: 道 => 置き場を読む(env, 道), 置き場の版: async () => { const r = await fetch('https://raw.githubusercontent.com/kenji031903/adventurers-inn/main/chat-koe/' + encodeURIComponent('版.json'), { signal: AbortSignal.timeout(8000) }); return r.ok ? await r.text() : null; }, 鍵: () => 鍵を確かめる(env), 手もと: !!env.HIBI_試し, 待つ: env.MIMAWARI_待つ,
    口で: async () => { const 口 = await 本館の口(env); return 口 ? 答え(await 宿を呼ぶ(env, 口, '根幹', '引き出しを見る', '{"ids":[]}', false)) : { ok: false, わけ: '宿の口がわからない' }; },
    決めを: async () => JSON.parse(await 倉(env).決めの紙()).紙,
    日々で: async () => 答え(await 日々の口で(env, '占い', '帳を読む', JSON.stringify({ 鍵: String(env.YADO_KEY || '').trim(), 塊: '占い', すること: '帳を読む', データ: {} })))
  }, 倉のわけ), 出 = 紙にする(今, 材 ? 材.時 : '門だけ', 材, 門, 枠の上);
  await 上げ口に置く(env, 紙の名('mimawari', 今, 材 && 材.時 === '昼' ? 'b' : ''), 出.紙); // 置けなければ ここで止まる（印が付かないので 次の5分でもう一度）
  if (材) await 倉(env).見まわった(出.札);
}
async function 本館を起こす(env) {
  if (!env.YADO_KEY) return;
  const 時 = (new Date().getUTCHours() + 9) % 24; if (時 >= 2 && 時 < 6) return;
  const 口 = await 本館の口(env); if (!口) return;
  await fetch(口, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, redirect: 'follow',
    body: JSON.stringify({ 鍵: String(env.YADO_KEY).trim(), 塊: '根幹', すること: '引き出しを見る', データ: { ids: [] }, id: null }) }).then(r => r.text(), () => '');
}

// ---------------- 宿の倉（版4）
// 写す道: 組 → 写しを「まだ新しい」とみなす秒（それより古ければ 返したあと裏で聞き直す。若ければ聞き直さない）
const 写す道 = {
  '根幹/引き出しの質問': 20, '根幹/進捗の行': 20, '根幹/愛莉の様子': 15, 'チャット/タスクを見る': 20, '受け渡し箱/一覧': 15,
  '朝の作戦会議/今日': 120, '知識の書庫/一覧': 300, '知識の書庫/木の中': 300, '知識の書庫/木を読む': 600, '知識の書庫/木の絵': 86400, '書庫の小絵/読む': 86400 * 30, '返事の絵/読む': 86400 * 30, '知識の書庫/読む': 600,
  '予定とやること/暦の一覧': 300, 'カレンダー/始め': 30, 'カレンダー/月の予定': 30, 'カレンダー/やることの一覧': 20,
  '株の見張り/様子': 60, '絵日記/目録': 60, '絵日記/1日': 60, '絵日記/写真': 86400 * 7, '絵日記/サムネ': 86400 * 30, '絵日記/ひな形': 3600,
  'デザイン帳/目録': 60, 'デザイン帳/小さい絵': 86400 * 30, 'デザイン帳/絵': 86400 * 30, '試着室/動く服の一覧': 600,
  '郵便箱/様子': 60, 'クエストの掲示板/読む': 300, 'お願い事/読む': 30, 'みんなの仲/読む': 300, 'プロフィール/みんな': 3600,
  '副業の管理画面/読む': 120, '巻物/読む': 300, '頼みの番号表/読む': 300, '部屋と階/好感度': 120,
  '個室/愛莉の気持ち': 600, '間柄/読む': 1800 // 12-26 二人の間柄: 門の AI が頭に足すために読む（数字は 毎晩 23:30 に1回動くだけ・記録は人の手で直す時だけ）。画面の ♡ も同じ写しから出る
};
// 12-26 返事の絵: 鍵が中身の印（同じ鍵は同じ絵）なので長く写す。絵が入っている返事だけ写す（「まだ無い」を写すと、あとで絵が着いても 無いままになる）
const 中身のある時だけ = { '返事の絵/読む': /"b64"\s*:\s*"/ };
// 12-27 長く写す道（1時間より長い）は「無い」の返事を写さない: 話す係が作ったばかりの絵は 少しあとにドライブへ着く。「無い」を1日写すと、着いたあとも 開けないままになる
const 無の形 = /"無"\s*:\s*true/;
function 写してよい(組, 中) {
  if (!写せるか(中)) return false; const 形 = 中身のある時だけ[組], 長い = (写す道[組] || 0) > 3600; if (!形 && !長い) return true;
  const 頭 = new TextDecoder().decode(new Uint8Array(中, 0, Math.min(中.byteLength, 400)));
  return (!形 || 形.test(頭)) && !(長い && 無の形.test(頭));
}
// 先に新しくしておく道（5分ごとの時計）。データはいつも空
// 12-23 けんじ「進捗はもういらない」: 進捗の行・愛莉の様子・お願い事 は 先に温めない（朝の一枚 と つながり が 開いた時にだけ読む）
const 温める道 = ['根幹/引き出しの質問', '朝の作戦会議/今日', '知識の書庫/一覧', '絵日記/目録', 'カレンダー/やることの一覧'];
// ---- 12-24 朝（けんじ「書庫とかいろいろ、読み込みをとにかく極力早くする方もお願い！」）: はじめて開く棚・本・日・写真も 門の写しから出す
// 版を分ける道: 画面は「手元の版」を添えて聞く。前は その版ごとに別の写しになり、ほかの端末で読んだ物でも宿まで聞きに行っていた。写しは1つにして、同じ版なら門が「同じ」とだけ返す
const 版を分ける = { '知識の書庫/木の中': 1, '知識の書庫/木を読む': 1 };
// 1つずつの道: 小さい絵は 8〜24枚まとめて聞く。組み合わせが変わるたびに別の写しにせず、1枚ずつ置いて、無い分だけ宿に聞く { データの欄, 返事の欄 }
// 12-26 書庫の小絵: 書庫の一覧の小さな枠の絵（道々 = '棚/…/名|版'。版が変わると別の写し）。根 ごとに分ける
const 一つずつ = { '絵日記/サムネ': ['名たち', '絵'], 'デザイン帳/小さい絵': ['ids', '絵'], '書庫の小絵/読む': ['道々', '絵'] };
// 書いたあと、どの写しを古いとみなすか（前は 日記を1日しまうと、写真の写しまで全部使わなくなっていた）。null = その塊の写し ぜんぶ。表に無い書く道は 塊ぜんぶ（前と同じ）
//   { 組: 古くする組, 鍵: d => その写しだけ（組|データ）, 先に: d => 書いたあと裏で聞き直しておく道 }
const 日の札 = 日 => ['絵日記/1日', JSON.stringify({ 日 })];
const 書くと古い = {
  '絵日記/しまう': { 組: ['絵日記/目録'], 鍵: d => [日の札(d.日)] }, '絵日記/日を動かす': { 組: ['絵日記/目録'], 鍵: d => [日の札(d.元), 日の札(d.先)] },
  '絵日記/写真を日記へ': { 組: ['絵日記/目録', '絵日記/1日'] }, '絵日記/一度に置く': { 組: ['絵日記/目録', '絵日記/1日'] }, '絵日記/目録づくり': { 組: ['絵日記/目録'] }, '絵日記/近くを見る': { 組: ['絵日記/目録'] },
  'デザイン帳/足す': { 組: ['デザイン帳/目録'] }, 'デザイン帳/組にする': { 組: ['デザイン帳/目録'] }, 'デザイン帳/直す': { 組: ['デザイン帳/目録'] }, 'デザイン帳/還す': { 組: ['デザイン帳/目録'] },
  'やること/直す': { 組: ['カレンダー/やることの一覧'] }, '暦/移す': { 組: ['カレンダー/月の予定', 'カレンダー/始め'] },
  '書庫に書く/直す': { 組: [], 鍵: d => 本の札(d) }, '書庫に書く/戻す': { 組: [], 鍵: d => 本の札(d) }, '書庫に書く/作る': { 組: ['知識の書庫/木の中'] }
};
function 本の札(d) { return Array.isArray(d.道) && d.道.length ? [['知識の書庫/木を読む', JSON.stringify({ 根: d.根, 道: d.道 })], ['知識の書庫/木の中', JSON.stringify({ 根: d.根, 道: d.道.slice(0, -1) })]] : []; }
// 書いても写しを捨てない塊（ここを通る読み書きが多く、捨てると写しが役に立たない。AI の道もここ）
const 捨てない塊 = { 根幹: 1, チャット: 1, ハンズフリー: 1 };

// 12-23 書きこみの枠 → 12-24 読みの枠も（けんじ「門を通るときって、なるべく一回のほうがいいのかな。無料の回数使い切っちゃう作りだとちょっと困りそう」）
//   Cloudflare の無料の分は アカウントで1日に 書き10万行・読み500万行・門の呼び10万回・倉の呼び10万回（0:00 UTC＝日本の朝9時に戻る）。どれか1つでも切れると 倉ぜんぶが止まる
//   12-24 の朝に止まったわけ（見本の門で数えた）: 倉は 10秒だれも呼ばないと眠り、手元の覚えが消える。「1時間に1回だけの片づけ」を手元で覚えていたので、眠って起きるたびに走っていた。
//     見張りの まだ が10秒おきなので、1日 約8,600回、手紙の表ぜんぶ（7日分）を読み直していた。直し: 片づけは 5分ごとの時計が 1日に1回だけ（済んだ印は 表 kyou に置く）
//   段: どれかが 枠の5割で 飾り（写し・索引・絵・発信・株の理由・秘密の部屋の引っ越し）を休み → 7割5分で LINE・メーター・答えの帳 も → 9割2分で AI の数えと鈴も。話・手紙・株の注文・予約 は最後まで。読むだけの物は 1段おそく休む
export const 枠の上 = { 書: 100000, 読: 5000000, 門: 100000, 倉: 100000 };
const 段の割合 = [0.5, 0.75, 0.92];
const 種の段 = { 控え: 1, 写し: 1, 索引: 1, 秘密: 1, 絵: 1, 発信: 1, 株: 1, 注文: 9, 予約: 9, LINE: 2, 保存: 2, チャット絵: 2, 図: 1, 共: 2, 答え: 2, 招待: 2, 他: 2, 鈴: 3, AI: 3, 話: 9, 手紙: 9, 数: 9, 家: 9 };
// 線で通す 宿への聞きもの（画面が くり返し聞く、軽い読み物だけ）
const 線で通す組 = { '根幹/引き出しの写し': 1, '根幹/引き出しの知らせ': 1, '根幹/引き出しの質問': 1, '暮らしの台本/印': 1, '暮らしの台本/もらう': 1 };
const 倉の名々 = ['宿の倉', '絵の倉', '発信の倉', '秘密の倉', 'LINEの倉', '株の倉', '保存の倉', '集めの倉', 'チャットの絵の倉', 'めくる図の倉', '頼みの倉', '問いの倉', '公開の倉'];
const 書く文 = /^\s*(INSERT|UPDATE|DELETE|REPLACE|DROP)\b/i;
const 表を作る文 = /^\s*CREATE\s+(TABLE|INDEX)\s+IF\s+NOT\s+EXISTS\b/i;
const 空の答え = { toArray: () => [], one: () => undefined, rowsWritten: 0, rowsRead: 0, [Symbol.iterator]: function* () { } };
function 枠の日(t) { return new Date(t || Date.now()).toISOString().slice(0, 10); }
function 枠切れらしい(e) { return !/constraint|syntax|no such|datatype|mismatch|too big|SQLITE_FULL/i.test(String(e && e.message || e)); }
export function 満ちたか(m) { return /Exceeded allowed|free tier/i.test(String(m || '')); } // Cloudflare の断りの文。読みと書きのどちらかは、この文からは分からない
const 満ちた字 = '宿の倉が 今日の無料の分を使い切ったので、お休み中。朝9時に自分で戻るよ';
function 止まったわけ(どこ, e, n) { const m = String(e && e.message || e); return 満ちたか(m) ? { わけ: 満ちた字, 門: true, 満: true } : /朝9時に戻る/.test(m) ? { わけ: m.slice(0, 120), 門: true, 満: true } : { わけ: '門で止まった（' + どこ + ': ' + m.slice(0, n) + '）', 門: true }; }
function 止まった(どこ, e, n, 番号) { return 返す(止まったわけ(どこ, e, n), 番号 || 502); }
const 空の今日 = 日 => ({ 日, 書: {}, 読: {}, 種書: {}, 種読: {}, 門: {}, 倉: {}, 宿: {}, 日々: {}, 始: Date.now(), 片: 0 });
const 計 = o => Object.values(o || {}).reduce((a, b) => a + (+b || 0), 0);
export function 今日の段(x) { const p = Math.max(計(x.書) / 枠の上.書, 計(x.読) / 枠の上.読, 計(x.門) / 枠の上.門, 計(x.倉) / 枠の上.倉); return 段の割合.filter(w => p >= w).length; }
export class YadoKura extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env); this.生 = ctx.storage.sql; this.起きた時 = Date.now();
    // 数え方: 読んだ行・書いた行は sql.exec の rowsRead・rowsWritten（読み終わってから見る。始めに見ると1行しか数えない）。
    //   倉はすぐ眠って手元の数が消えるので、ためずに「くじ引き」で記す: 小さい分は たまに だけ記し、その時に 当たりにくさの分だけ大きく数える（ならすと本当の数になる。記す手間は少ない）
    this.今の種 = '他'; this.未 = null; this.今日 = null; this.聞いた段 = 0; this.聞いた日 = ''; this.枠切れ = 0; this.枠切れの日 = '';
    const 主 = this;
    this.sql = { exec(q, ...a) {
      const 書く = 書く文.test(String(q)), 作る = !書く && 表を作る文.test(String(q));
      if (!作る) { const わけ = 主.休むか(書く); if (わけ) { const e = new Error(わけ); e.休み = true; throw e; } }
      let c, 行; try { c = 主.生.exec(q, ...a); 行 = c.toArray(); } catch (e) {
        主.断り = 枠の日() + ' ' + String(e && e.message || e).slice(0, 200); if (満ちたか(e && e.message)) 主.起き直す();
        if (書く ? 枠切れらしい(e) : 満ちたか(e && e.message)) { 主.枠切れ = Date.now(); 主.枠切れの日 = 枠の日(); }
        if (作る) return 空の答え; // 表があれば何もしない文。書けない日に これで読みまで止めない（表が本当に無ければ 次の読みで分かる）
        throw e;
      }
      const w = +c.rowsWritten || 0, r = +c.rowsRead || 0; if (w || r) 主.数える(w, r);
      return { rowsWritten: w, rowsRead: r, toArray: () => 行.slice(), one: () => { if (行.length !== 1) throw new Error('1行ではない（' + 行.length + '）'); return 行[0]; }, [Symbol.iterator]: () => 行[Symbol.iterator]() };
    } };
    this.最後 = {}; this.新しさ = {}; this.古い = {};
    try {
      this.sql.exec('CREATE TABLE IF NOT EXISTS shina (k TEXT PRIMARY KEY, katamari TEXT, body BLOB, t INTEGER)');
      this.sql.exec('CREATE TABLE IF NOT EXISTS kotae (k TEXT PRIMARY KEY, kotae TEXT, t INTEGER)');
      this.sql.exec('CREATE INDEX IF NOT EXISTS kotae_t ON kotae (t)');
    } catch (e) { }
  }
  種(名) { this.今の種 = 名; return this; }
  // 朝9時に枠が戻ったあとも「使い切った」と断られ続ける時は、5分ごとに 倉を起き直させる（12-24 は 9時を過ぎても断られ続け、9:29 に門を出し直した時に戻った。断りが起きている倉に残っているだけかもしれないため）
  起き直す() { if (this.直し予約 || Date.now() - this.起きた時 < 300e3 || new Date().getUTCHours() > 3) return; this.直し予約 = true; setTimeout(() => { try { this.ctx.abort('枠が戻ったかを見るため起き直す'); } catch (e) { this.直し予約 = false; this.起きた時 = Date.now(); } }, 200); }
  // ---- 線（12-24 けんじ「門を通るときって、なるべく一回のほうがいいのかな」）: 画面は開いた時に1回だけ門を通って 倉と線（WebSocket）をつなぎ、話の帳・手紙・メーターなどは みんなその1本で行き来する。
  //   ・画面から聞きに来なくても、変わった時に倉から「話が変わったよ」と知らせる（見回りがいらない。届くのも早い）
  //   ・線で来た伝言は 20通で1回と数えられ、門の呼びには入らない。倉から送る方は数に入らない。だれも話さない間は 線をつないだまま倉は眠る（ctx.acceptWebSocket）
  //   ・つなげるのは Access を通った本人だけ（門が確かめてから渡す。合鍵は入れない）。本人確認の期限が来たら切る
  async fetch(req) {
    if (String(req.headers.get('upgrade') || '').toLowerCase() !== 'websocket') return new Response('線だけ', { status: 426 });
    const 対 = new WebSocketPair(), 主 = 対[1]; this.ctx.acceptWebSocket(主); const q = new URL(req.url).searchParams, 元 = { 印: String(q.get('ie') || ''), 携: q.get('kei') === '1' }; 主.serializeAttachment({ 終: +q.get('owari') || 0, 元 });
    try { this.ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('?', '!')); } catch (e) { } // 生きているかの確かめは 倉を起こさずに返る
    try { 主.send(JSON.stringify({ 知: '家', 値: this.家の帳().答え(元) })); } catch (e) { } // つないだ時に1通だけ。追加の門の呼びは無い
    return new Response(null, { status: 101, webSocket: 対[0] });
  }
  家の帳() { this.種('家'); return this._家 || (this._家 = new 家の帳(this.sql)); }
  家の用(d, 元) { // 画面の「ここを家にする」「忘れる」。変わったら、つながっている画面の全部に それぞれの答えを知らせる
    const 帳 = this.家の帳(), 済 = 帳.する(d, 元); if (済 && !d.見る) { const 列 = 帳.全部(); for (const w of this.ctx.getWebSockets()) try { w.send(JSON.stringify({ 知: '家', 値: 帳.答え(w.deserializeAttachment().元, 列) })); } catch (e) { } }
    return Object.assign({ 済 }, 帳.答え(元));
  }
  async webSocketMessage(ws, 文) {
    let j = null; try { j = JSON.parse(typeof 文 === 'string' && 文.length <= 1500000 ? 文 : 'x'); } catch (e) { }
    if (Math.random() < 1 / 400) try { const x = (j && j.体) || {}; this.kyou_tasu({ 倉: { ['線.' + (['話', '共', '鈴の帳', '読む', '記す', '索引', '倉の数', '様子', '出す', '見る'].find(k => x[k]) || (線で通す組[x.塊 + '/' + x.する] ? x.塊 + '/' + x.する : 'ほか'))]: 20 } }); } catch (e) { } // 線の伝言は 20通で1回と数えられる（400通に1回だけ「20」と、何の用かを記す。12-25: 聞きすぎている物が 毎朝の数で分かるように）
    if (!j) return;
    let 終 = 0; try { 終 = +ws.deserializeAttachment().終 || 0; } catch (e) { } if (!(終 > Date.now())) { try { ws.close(4401, 'honnin'); } catch (e) { } return; }
    const 返 = (番号, 字) => { try { ws.send('{"n":' + JSON.stringify(j.n == null ? null : j.n) + ',"s":' + 番号 + ',"答":' + 字 + '}'); } catch (e) { } }, d = j && j.体;
    if (!d || typeof d !== 'object') return 返(400, '{"わけ":"形がちがう"}');
    try {
      if (j.道 === '手紙') { if (d.まだ || d.受けた || d.返事) return 返(403, '{"わけ":"見張りの口"}'); if (JSON.stringify(d).length > 70000) return 返(413, '{"わけ":"大きすぎる"}'); return 返(200, JSON.stringify(await this.tegami(Object.assign({}, d, { 待つ: 0 }), '人'))); }
      if (j.道 === '帳') { const a = await 帳の答え(d, this.env, this); return 返(a.番号, a.字 == null ? JSON.stringify(a.本体) : a.字); }
      if (j.道 === '家') return 返(200, JSON.stringify(this.家の用(d, ws.deserializeAttachment().元)));
      if (j.道 === '宿') { const a = await this.線の宿(d); return 返(a.番号, a.字); }
      返(404, '{"わけ":"道がない"}');
    } catch (e) { 返(502, JSON.stringify(止まったわけ('倉', e, 120))); }
  }
  // 12-24 宿（Google）へ くり返し聞きに行く物も 線で（けんじ「門を通るのは なるべく一回」）。門の呼びを使わず、画面が何枚あっても Google へ行くのは1回にまとめる
  //   写し（パソコンの愛莉の話）: 5秒より若い答えがあれば それで「変わりなし」。だれかの画面が新しい印を見つけたら、ほかの画面にすぐ知らせる。見張り = パソコンの見張りが最後に来てから何ミリ秒か（来ていなければ null）
  async 線の宿(d) {
    const 塊 = String(d.塊 || ''), する = String(d.する || ''), 組 = 塊 + '/' + する; if (!線で通す組[組]) return { 番号: 404, 字: '{"わけ":"道がない"}' };
    const 文 = JSON.stringify(d.データ == null ? null : d.データ), 写 = 組 === '根幹/引き出しの写し', 見張り = () => this.見張りの時 ? Date.now() - this.見張りの時 : null;
    if (写 && d.データ && d.データ.印 && this.写しの控え && this.写しの控え.印 === d.データ.印 && Date.now() - this.写しの控え.時 < 5000) return { 番号: 200, 字: JSON.stringify({ 変わりなし: true, 見張り: 見張り() }) };
    const 鍵 = 組 + '|' + 文, 中 = this.宿の途中 || (this.宿の途中 = new Map());
    if (!中.has(鍵)) 中.set(鍵, (async () => {
      const 主 = this, K = this.env.KURA, env = Object.assign({}, this.env, { KURA: { idFromName: n => n, get: n => n === '宿の倉' ? 主 : K.get(K.idFromName(n)) } });
      const r = await 先へ(new Request('https://yado.invalid/_saki?' + new URLSearchParams({ 塊, する }), { method: 'POST', body: 文 }), env, this.ctx), 字 = await r.text(); 呼びを送る(env, this.ctx); return { 番号: r.status, 字 };
    })().finally(() => 中.delete(鍵)));
    const a = await 中.get(鍵); if (a.字.length > 900000) return { 番号: 413, 字: '{"わけ":"大きすぎる"}' };
    if (!写 || a.番号 !== 200) return a;
    let j; try { j = JSON.parse(a.字); } catch (e) { return a; } if (!j || typeof j !== 'object') return a;
    const 印 = j.変わりなし ? d.データ && d.データ.印 : j.印, 前 = this.写しの控え; if (印) { this.写しの控え = { 印, 時: Date.now() }; if (前 && 前.印 !== 印) this.知らせる('写し', 印); }
    j.見張り = 見張り(); return { 番号: 200, 字: JSON.stringify(j) };
  }
  webSocketClose(ws, 番号) { try { ws.close(番号 === 1005 || 番号 === 1006 ? 1000 : 番号); } catch (e) { } }
  webSocketError() { }
  知らせる(種, 値) { let 列 = []; try { 列 = this.ctx.getWebSockets(); } catch (e) { } const 字 = JSON.stringify({ 知: 種, 値 }); for (const w of 列) try { w.send(字); } catch (e) { } return 列.length; }
  線の数() { try { return this.ctx.getWebSockets().length; } catch (e) { return 0; } }
  // ---- 今日の数（宿の倉だけが 表 kyou に1日1行で持つ。ほかの倉と門は ここへ知らせる）
  わたし() { if (this._名) return this._名; for (const n of 倉の名々) { try { if (this.env.KURA.idFromName(n).equals(this.ctx.id)) return (this._名 = n); } catch (e) { } } return (this._名 = String((this.ctx && this.ctx.id) || '?').slice(0, 8)); }
  主か() { return this.わたし() === '宿の倉'; }
  今日を読む() {
    const 日 = 枠の日(); if (this.今日 && this.今日.日 === 日) return this.今日;
    let v = null; try { this.生.exec('CREATE TABLE IF NOT EXISTS kyou (hi TEXT PRIMARY KEY, v TEXT) WITHOUT ROWID'); const r = this.生.exec('SELECT v FROM kyou WHERE hi = ?', 日).toArray()[0]; v = r ? JSON.parse(r.v) : null; } catch (e) { this.断り = 日 + ' 数: ' + String(e && e.message || e).slice(0, 200); return this.今日 && this.今日.日 === 日 ? this.今日 : Object.assign(空の今日(日), { 不明: true }); } // 読めない時は 空から数え直した物を しまわない（本当の数を消さない）
    return (this.今日 = Object.assign(空の今日(日), v || {}, { 日 }));
  }
  段() { return this.主か() ? 今日の段(this.今日を読む()) : this.聞いた日 === 枠の日() ? this.聞いた段 : 0; }
  節約() { return this.段() >= 1; }
  切れ中() { return !!(this.枠切れ && this.枠切れの日 === 枠の日() && Date.now() - this.枠切れ < 600e3); }
  休むか(書く) {
    if (this.今の種 === '数') return '';
    if (書く && this.切れ中()) return '倉の今日の無料の分を使い切った（朝9時に戻る）';
    const 要 = (種の段[this.今の種] || 2) + (書く ? 0 : 1);
    return 要 <= 3 && this.段() >= 要 ? '今日は倉をたくさん使ったので、' + this.今の種 + 'はお休み（朝9時に戻る）' : '';
  }
  数える(w, r) {
    const u = this.未 || (this.未 = { 書: 0, 読: 0, 種書: {}, 種読: {} }), k = this.今の種; u.書 += w; u.読 += r; if (w) u.種書[k] = (u.種書[k] || 0) + w; if (r) u.種読[k] = (u.種読[k] || 0) + r;
    if (!this.未の予約) { this.未の予約 = true; Promise.resolve().then(() => { this.未の予約 = false; this.数を送る(); }); }
  }
  数を送る() {
    const u = this.未; this.未 = null; if (!u) return;
    const p = Math.max(u.書 / 20, u.読 / 2000), 倍 = p >= 1 ? 1 : 1 / p; if (p < 1 && Math.random() >= p) return;
    const 倍に = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, Math.round(v * 倍)])), 名 = this.わたし(), 束 = { 書: { [名]: Math.round(u.書 * 倍) }, 読: { [名]: Math.round(u.読 * 倍) }, 種書: 倍に(u.種書), 種読: 倍に(u.種読) };
    try { if (this.主か()) this.kyou_tasu(束); else Promise.resolve(this.env.KURA.get(this.env.KURA.idFromName('宿の倉')).kyou_tasu(Object.assign(束, { 倉: { '倉から知らせ': 1 } }))).then(x => { if (x) { this.聞いた段 = +x.段 || 0; this.聞いた日 = x.日; } }, () => { }); } catch (e) { }
  }
  // 宿の倉だけ: 束 = { 書, 読, 種書, 種読, 門, 倉, 宿 }（どれも {名: 数}）を 今日の1行に足す
  kyou_tasu(束) {
    const x = this.今日を読む(); if (x.不明) return { 段: 0, 日: x.日 };
    for (const 組 of ['書', '読', '種書', '種読', '門', '倉', '宿', '日々']) for (const k of Object.keys((束 && 束[組]) || {}).slice(0, 80)) { const n = Math.max(0, Math.floor(+束[組][k] || 0)); if (n && (x[組][k] != null || Object.keys(x[組]).length < 120)) x[組][k] = (x[組][k] || 0) + n; }
    x.書.宿の倉 = (x.書.宿の倉 || 0) + 1; x.読.宿の倉 = (x.読.宿の倉 || 0) + 1; this.今日をしまう();
    return { 段: 今日の段(x), 日: x.日 };
  }
  今日をしまう() { const x = this.今日; if (x && !this.切れ中()) try { this.生.exec('INSERT INTO kyou (hi, v) VALUES (?, ?) ON CONFLICT(hi) DO UPDATE SET v = excluded.v', x.日, JSON.stringify(x)); } catch (e) { if (満ちたか(e && e.message)) { this.枠切れ = Date.now(); this.枠切れの日 = 枠の日(); } } }
  // 割合だけの小さい形（画面の話の帳の返事にも添える。倉が止まっている間は 画面が最後に見た数を出す）
  枠() { const x = this.今日を読む(); return { 日: x.日, 書: 計(x.書), 読: 計(x.読), 門: 計(x.門), 倉: 計(x.倉), 段: 今日の段(x), 不明: !!x.不明, 時: Date.now() }; }
  数え() {
    const x = this.今日を読む(), 多い順 = (o, n) => Object.fromEntries(Object.entries(o || {}).sort((a, b) => b[1] - a[1]).slice(0, n)); let a = null, 前 = null; try { a = this.ai({}); } catch (e) { a = null; }
    try { const 昨 = 枠の日(Date.now() - 864e5), r = this.生.exec('SELECT v FROM kyou WHERE hi = ?', 昨).toArray()[0]; if (r) { const y = JSON.parse(r.v); 前 = { 日: 昨, 書: 計(y.書), 読: 計(y.読), 門: 計(y.門), 倉: 計(y.倉) }; } else { const k = this.生.exec('SELECT na, n FROM kazu WHERE hi = ?', 昨).toArray(); if (k.length) 前 = { 日: 昨, 書: k.reduce((s, z) => s + (+z.n || 0), 0), 前の数え方: true }; } } catch (e) { }
    return { 門のAI: a, 日: x.日, 上: 枠の上, 書いた行: 計(x.書), 読んだ行: 計(x.読), 倉ごと: x.書, 読んだ倉ごと: x.読, 内わけ: 多い順(x.種書, 12), 読みの内わけ: 多い順(x.種読, 12), 段: 今日の段(x), 節約: this.節約(), 枠切れ: this.切れ中(), 不明: !!x.不明, 宿を呼んだ: 計(x.宿), 呼んだ内わけ: 多い順(x.宿, 12), 門を呼んだ: 計(x.門), 門の内わけ: x.門, 倉を呼んだ: 計(x.倉), 倉の呼びの内わけ: 多い順(x.倉, 8), 数え始め: x.始, きのう: 前, 報わけ: x.報3 ? '' : x.報わけ || '' };
  }
  // 1日に1回の片づけ（5分ごとの時計から。朝9時に枠が戻ったあと）。前は 使うたびに「1時間に1回」を手元で覚えて走らせていた（枠の段の説明）
  片づける() {
    const x = this.今日を読む(); if (x.片 || x.不明) return false; x.片 = Date.now(); this.今日をしまう();
    const 今 = Date.now(), 一つ = (種, f) => { try { this.種(種); f(); } catch (e) { } }, 数 = 表 => this.sql.exec('SELECT COUNT(*) AS n FROM ' + 表).one().n;
    一つ('答え', () => { this.sql.exec('DELETE FROM kotae WHERE t < ?', 今 - 30 * 864e5); const n = 数('kotae'); if (n > 2000) this.sql.exec('DELETE FROM kotae WHERE k IN (SELECT k FROM kotae ORDER BY t ASC LIMIT ?)', n - 2000); });
    一つ('写し', () => { this.sql.exec('DROP INDEX IF EXISTS shina_t'); const n = 数('shina'); if (n > 9000) this.sql.exec('DELETE FROM shina WHERE k IN (SELECT k FROM shina ORDER BY t ASC LIMIT ?)', n - 8000); }); // 12-24: 前は4000（棚・本・小さい絵を1つずつ置くので広げた。1つ数KB〜数十KB）
    一つ('写し', () => { for (const r of this.sql.exec('SELECT n, t FROM furui WHERE t < ?', 今 - 2 * 864e5).toArray()) { this.sql.exec('DELETE FROM shina WHERE (katamari = ? OR k = ? OR substr(k, 1, ?) = ?) AND t < ?', r.n, r.n, r.n.length + 1, r.n + '|', r.t); this.sql.exec('DELETE FROM furui WHERE n = ?', r.n); } });
    一つ('鈴', () => this.sql.exec('DELETE FROM suzu WHERE t < ?', 今 - 16 * 3600e3));
    一つ('鈴', () => { this.sql.exec('DELETE FROM suzu_log WHERE t < ?', 今 - 7 * 864e5); const n = 数('suzu_log'); if (n > 300) this.sql.exec('DELETE FROM suzu_log WHERE id IN (SELECT id FROM suzu_log ORDER BY t ASC LIMIT ?)', n - 300); });
    一つ('話', () => { this.hanashi_init(); x.話の片 = 古い話を消す(this.sql, 今); this.今日をしまう(); }); // 12-24: ドライブに残して 読み直せた話だけを消す（60日・3000行）
    一つ('手紙', () => this.sql.exec('DELETE FROM tegami WHERE t < ?', 今 - 7 * 864e5));
    一つ('AI', () => this.sql.exec('DELETE FROM ai_kane WHERE k < ?', '日:' + new Date(今 - 14 * 864e5).toISOString().slice(0, 10)));
    一つ('数', () => { this.生.exec('DELETE FROM kyou WHERE hi < ?', 枠の日(今 - 30 * 864e5)); this.生.exec('DELETE FROM kazu WHERE hi < ?', 枠の日(今 - 4 * 864e5)); });
    return true;
  }
  // きのうの数（行の数・呼びの数だけ。中身は入らない）を1日1回 ドライブの荷の上げ口に置く: 直しが効いているかを、宿を開かなくても確かめられるように
  報せた(わけ) { const x = this.今日を読む(); if (わけ) x.報わけ = わけ; else x.報3 = Date.now(); this.今日をしまう(); }
  今日を報せる() {
    const x = this.今日を読む(), 昨 = 枠の日(Date.now() - 864e5); x.報回 = (x.報回 || 0) + 1; this.今日をしまう(); let きのう = null, 前の数え方 = null;
    try { const r = this.生.exec('SELECT v FROM kyou WHERE hi = ?', 昨).toArray()[0]; きのう = r ? JSON.parse(r.v) : null; } catch (e) { } try { const k = this.生.exec('SELECT na, n FROM kazu WHERE hi = ?', 昨).toArray(); if (k.length) 前の数え方 = Object.fromEntries(k.map(z => [z.na, z.n])); } catch (e) { }
    const 表 = {}; for (const n of ['hanashi', 'tegami', 'suzu_log', 'shina', 'kotae', 'tomo', 'hikae', 'hikae_kami']) try { 表[n] = this.sql.exec('SELECT COUNT(*) AS n FROM ' + n).one().n; } catch (e) { }
    return { 形: '倉の数', きのう: Object.assign({ 日: 昨 }, きのう || {}), 今日: x, 前の数え方, 今の表の行: 表, 線: this.線の数() };
  }
  // 12-24 チャットの控え: 5分ごとに1枚まで、1日に4枚まで（だめなら その日は8回まで）。中身は yado-hikae.js
  控える物() {
    const x = this.今日を読む(); if (!x.片 || x.不明 || x.控済 || (x.控枚 || 0) >= 4 || (x.控回 || 0) >= 8) return null; x.控回 = (x.控回 || 0) + 1; let 紙 = null;
    try { this.hanashi_init(); this.種('控え'); 紙 = 控えを選ぶ(this.sql, Date.now()); if (!紙) x.控済 = 1; } catch (e) { x.控わけ = String(e && e.message || e).slice(0, 160); } this.今日をしまう(); return 紙;
  }
  // その日の控えが済んだら（うまくいかない日も）、数とわけだけを1回 荷の上げ口へ（中身は入らない）。残せていないのに だれも気づかない、を無くす
  控えの報() {
    const x = this.今日を読む(); if (x.不明 || x.控報 || !(x.控済 || (x.控枚 || 0) >= 4 || (x.控回 || 0) >= 8)) return null; x.控報 = 1; this.今日をしまう(); const 数 = q => { try { return this.sql.exec(q).toArray()[0].n; } catch (e) { return '？'; } }; this.種('数');
    return { 形: '控えの数', 日: x.日, 時: Date.now(), 今日残した紙: x.控枚 || 0, うまくいかないわけ: x.控わけ || '', 門の話: 数('SELECT COUNT(*) AS n FROM hanashi'), 残した話: 数('SELECT COUNT(*) AS n FROM hikae WHERE kami > 0'), 紙: 数("SELECT COUNT(*) AS n FROM hikae_kami WHERE machi = ''"), 確かめ待ちの紙: 数("SELECT COUNT(*) AS n FROM hikae_kami WHERE machi != ''"), 片づけ: x.話の片 || null };
  }
  // 12-24 毎朝の見まわり: 今日まだなら、倉の側の数を渡す（1日1回。うまく置けなければ 次の5分でもう一度、4回まで）。見た日は 今日の1行に置くので、ふだんは何も読まない
  見まわる物() {
    const 今 = Date.now(), 時 = 見る時(今), 日 = 日の名(今), x = this.今日を読む(); if (!時 || x.不明 || x.見済 === 日) return null;
    try { const 決 = this.tomo_yomu(['定時']).定時; if (決 && !定.動くか(定.開く(決.値), '見まわり', 今)) return null; } catch (e) { } // 12-30 定時の番で 休み・時刻・曜日を変えられる（読めない時は今までどおり見る）
    const もう = x.見回 && x.見回[0] === 日 ? x.見回[1] : 0; if (もう >= 4) return null; x.見回 = [日, もう + 1]; this.今日をしまう();
    this.種('数'); let 前の札 = null, 共 = {}, 土産 = null; try { 共 = this.tomo_yomu(['見まわり', 'お土産']); 前の札 = JSON.parse(共['見まわり'].値); } catch (e) { } try { 土産 = 共['お土産'] ? お土産の数(JSON.parse(共['お土産'].値), 今) : null; } catch (e) { } this.種('数');
    if (時 === '昼' && 前の札 && 前の札.日 === 日) { x.見済 = 日; this.今日をしまう(); return null; } // けさ もう見ている
    const 表 = {}; for (const n of ['hanashi', 'tegami', 'shina', 'kotae']) try { 表[n] = this.sql.exec('SELECT COUNT(*) AS n FROM ' + n).one().n; } catch (e) { }
    let 大 = null, 昨 = null; try { 大 = Math.round(this.生.databaseSize / 1048576); } catch (e) { } try { const r = this.生.exec('SELECT v FROM kyou WHERE hi = ?', 枠の日(今 - 864e5)).toArray()[0]; 昨 = r ? JSON.parse(r.v) : null; } catch (e) { }
    const 遅 = 時 === '昼' && 前の札 ? '枠が戻ってから見た（倉か時計が止まっていた）' : ''; // はじめて動く日は 遅れに数えない
    return { 時, 朝: 時 === '朝', 遅れた: 遅, 今日: 時 === '昼' && 昨 ? 昨 : x, つまずき: [].concat((昨 && 昨.つま) || [], x.つま || []), 表, 大きさMB: 大, お土産: 土産 };
  }
  決めの紙() { this.tomo_yomu([]); this.種('数'); return this.sql.exec('SELECT v FROM tomo WHERE k = ?', '決めの帳').toArray()[0].v; } // 01-01 朝の見まわりだけが読む。1行なので、倉を休ませる日も読む
  見まわった(札) { try { this.tomo_yomu([]); this.種('数'); this.sql.exec('INSERT INTO tomo (k, v, jikan, t) VALUES (?, ?, ?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v, jikan = excluded.jikan, t = excluded.t', '見まわり', JSON.stringify(札), 札.時, 札.時); } catch (e) { } const x = this.今日を読む(); x.見済 = 札.日; this.今日をしまう(); }
  tsumazuki(d) { const x = this.今日を読む(); if (x.不明) return false; const 後 = つまずきを足す(x.つま, d); if (JSON.stringify(後) === JSON.stringify(x.つま || [])) return false; x.つま = 後; this.今日をしまう(); return true; }
  hikae_kaita(n, 所) { this.種('控え'); return 控えを書いた(this.sql, n, 所); }
  hikae_sunda(n) { this.種('控え'); const 数 = 控えた(this.sql, n, Date.now()), x = this.今日を読む(); x.控枚 = (x.控枚 || 0) + 1; x.控わけ = ''; this.今日をしまう(); return 数; }
  hikae_dame(わけ) { const x = this.今日を読む(); x.控わけ = わけ; this.今日をしまう(); }
  // 5分ごとの時計の はじめの1回: 片づけ・待っている鈴・索引の様子を まとめて（前は 別々に3〜4回 倉を呼んでいた）
  tokei_mae() {
    const 時 = (new Date().getUTCHours() + 9) % 24, 分 = new Date().getUTCMinutes(); if (時 >= 9 && (時 > 9 || 分 >= 8)) this.片づける();
    let 鈴 = [], 作 = null, 出 = 0; try { 鈴 = this.suzu_list(); } catch (e) { } this.種('索引'); try { const x = this.sakuin_yomu('tsukuri'); 作 = x ? x.v : null; 出 = (this.sql.exec("SELECT t FROM sakuin WHERE k = 'deki'").toArray()[0] || {}).t || 0; } catch (e) { }
    const 日 = this.今日を読む(), 報 = !日.不明 && 日.片 && ((!日.報3 && (日.報回 || 0) < 6 && 日.日 <= '2026-12-26') || (日.日 === '2026-12-24' && Date.now() > Date.UTC(2026, 11, 24, 0, 44) && !日.途中)) ? this.今日を報せる() : null; if (報 && 日.報3) { 日.途中 = 1; this.今日をしまう(); 報.途中 = 1; } // 直しが効いたかを見る はじめの3日だけ
    const 見 = this.見まわる物();
    return { 鈴, 作, 出, 線: this.線の数(), 報, 見, 控: 見 ? null : this.控える物(), 控報: this.控えの報(), 断り: 日.不明 ? this.断り || '？' : '' };
  }
  // 12-19 答えの帳: 進捗で答えた・中止にした質問の鍵（同じ鍵は1回だけ＝先の答えを残す）。30日・2000件まで
  kotaeru(列) {
    this.種('答え'); const 今 = Date.now();
    for (const x of 列) this.sql.exec('INSERT OR IGNORE INTO kotae (k, kotae, t) VALUES (?, ?, ?)', x.k, x.a, 今);
    this.最後.kotae = 今; this.知らせる('答え');
  }
  // から（前に受けた時）より後の分だけ。から が無ければ全部（はじめの1回）
  kotae_list(kara) {
    this.種('答え'); kara = +kara || 0;
    if (kara && this.最後.kotae && kara >= this.最後.kotae) return [];
    return this.sql.exec('SELECT k, kotae, t FROM kotae WHERE t > ? ORDER BY t DESC LIMIT 2000', kara).toArray().map(r => [r.k, r.kotae, r.t]);
  }
  // 写し: 中身が前と同じなら書かない（新しさは手元の覚えだけ進める）。書いた後に 塊 の書きこみがあった写しは 古い として使わない（消さない）
  toru(k) {
    this.種('写し');
    const r = this.sql.exec('SELECT katamari, body, t FROM shina WHERE k = ?', k).toArray()[0]; if (!r) return null;
    const t = Math.max(r.t, this.新しさ[k] || 0), 組 = k.split('|')[0]; this.古い印();
    if (Math.max(this.古い[r.katamari] || 0, this.古い[組] || 0, this.古い[k] || 0) > t) return null;
    return { body: r.body, t };
  }
  // 12-24: いくつかの写しを1回で（小さい絵）
  toru_mato(ks) { return ks.map(k => this.toru(k)); }
  oku_mato(組々) { 組々.forEach(x => { try { this.oku(x[0], x[1], x[2]); } catch (e) { } }); }
  // 古い印は表にも（倉が眠ると手元の覚えは消えて、しまう前の写しが1回だけ出ることがあった）。1回の書きこみで数行。2日で消す
  古い印() { if (this.印を読んだ) return; this.印を読んだ = true; try { this.sql.exec('CREATE TABLE IF NOT EXISTS furui (n TEXT PRIMARY KEY, t INTEGER)'); for (const r of this.sql.exec('SELECT n, t FROM furui').toArray()) this.古い[r.n] = Math.max(this.古い[r.n] || 0, r.t); } catch (e) { } }
  oku(k, katamari, body, 始め) { // 始め = 宿に聞き始めた時（聞いている間に書きこみがあったら、この写しは はじめから古い）
    this.種('写し'); const 今 = Math.min(+始め || Infinity, Date.now());
    const r = this.sql.exec('SELECT body FROM shina WHERE k = ?', k).toArray()[0];
    if (r && 同じ中身(r.body, body)) { this.新しさ[k] = 今; return false; }
    if (this.節約()) { if (r) this.古い[k] = Date.now(); return false; } // 1日の書きこみが多い日は 写しを置かない（返事はそのまま返す）。中身が変わったのに置けない写しは もう出さない
    this.sql.exec('INSERT INTO shina (k, katamari, body, t) VALUES (?, ?, ?, ?) ON CONFLICT(k) DO UPDATE SET katamari = excluded.katamari, body = excluded.body, t = excluded.t', k, katamari, body, 今);
    delete this.新しさ[k];
  }
  // 12-22: 消さずに 古い の印だけ（消すのも書きこみに数えられる）。12-24: 塊の名・組・写しの鍵 のどれでも、いくつでも
  sutete(名々) {
    this.古い印(); const 今 = Date.now(), L = Array.isArray(名々) ? 名々 : [名々]; this.種('手紙'); // 印は枠が少ない日も最後まで書く（書かないと 古い中身が出る）
    for (const n of L) { this.古い[n] = 今; try { this.sql.exec('INSERT INTO furui (n, t) VALUES (?, ?) ON CONFLICT(n) DO UPDATE SET t = excluded.t', n, 今); } catch (e) { } }
  }
  // 12-21 呼び鈴: 宿のチャットがセツナへ出した手紙の id。返事が来たら消す。16時間で消す
  suzu_oku(id) { this.種('鈴'); this.sql.exec('CREATE TABLE IF NOT EXISTS suzu (id TEXT PRIMARY KEY, t INTEGER)'); this.sql.exec('INSERT OR IGNORE INTO suzu (id, t) VALUES (?, ?)', id, Date.now()); }
  suzu_list() { this.種('鈴'); this.sql.exec('CREATE TABLE IF NOT EXISTS suzu (id TEXT PRIMARY KEY, t INTEGER)'); return this.sql.exec('SELECT id, t FROM suzu WHERE t > ? ORDER BY t ASC LIMIT 30', Date.now() - 16 * 3600e3).toArray().map(r => [r.id, r.t]); }
  suzu_kesu(ids) { this.種('鈴'); this.sql.exec('CREATE TABLE IF NOT EXISTS suzu (id TEXT PRIMARY KEY, t INTEGER)'); for (const id of ids) this.sql.exec('DELETE FROM suzu WHERE id = ?', id); }
  // 12-21 セツナの帳（ケンジ「セツナの返事が宿に出ないときがある」）: 手紙と返事を門にも置き、どの入口（小窓・Chrome・パソコン）の宿でも同じものを出す。7日・300件まで
  suzu_log_init() { this.種('鈴'); if (this.鈴の表) return; try { this.sql.exec('CREATE TABLE IF NOT EXISTS suzu_log (id TEXT PRIMARY KEY, bun TEXT, henji TEXT, t INTEGER, ht INTEGER)'); this.sql.exec('CREATE INDEX IF NOT EXISTS suzu_log_t ON suzu_log (t)'); this.sql.exec('CREATE INDEX IF NOT EXISTS suzu_log_ht ON suzu_log (ht)'); this.鈴の表 = true; } catch (e) { } } // 12-23: 書けない日も読みは止めない
  suzu_log_oku(id, bun) {
    this.suzu_log_init();
    this.sql.exec('INSERT OR IGNORE INTO suzu_log (id, bun, henji, t, ht) VALUES (?, ?, ?, ?, ?)', id, bun, '', Date.now(), 0); this.最後.suzu_log = Date.now(); this.知らせる('鈴');
  }
  suzu_log_henji(id, henji) { this.suzu_log_init(); this.sql.exec("UPDATE suzu_log SET henji = ?, ht = ? WHERE id = ? AND (henji IS NULL OR henji = '')", henji, Date.now(), id); this.最後.suzu_log = Date.now(); this.知らせる('鈴'); }
  suzu_log_yomu(kara) { this.suzu_log_init(); if (kara && this.最後.suzu_log && kara >= this.最後.suzu_log) return []; const 行 = new Map(); for (const 列 of ['t', 'ht']) for (const r of this.sql.exec('SELECT id, bun, henji, t, ht FROM suzu_log WHERE ' + 列 + ' > ? ORDER BY ' + 列 + ' ASC LIMIT 60', kara).toArray()) 行.set(r.id, r); return [...行.values()].sort((a, b) => a.t - b.t).slice(0, 60).map(r => ({ id: r.id, 文: r.bun, 返事: r.henji || '', 時: r.t, 返時: r.ht || 0 })); }
  // 12-21 書庫の索引: 'tsukuri'（作っている途中）と 'deki'（出来た索引）を1行ずつ JSON で置く
  // 12-22 話の帳の正本（/_kotae {話}）: どの入口（小窓・パソコン・スマホのブラウザ）も ここを読み書きし、端末の中は控えだけ。
  //   行は id ごとに1つ（t = 門が受けた時）。新しい 更 の方を残す。60日・3000行をこえた古い話は、ドライブに残せた分だけ消す（yado-hikae.js）
  hanashi_init() { if (this.話の表) return; try { this.sql.exec('CREATE TABLE IF NOT EXISTS hanashi (id TEXT PRIMARY KEY, kou INTEGER, body TEXT, t INTEGER)'); this.sql.exec('CREATE INDEX IF NOT EXISTS hanashi_t ON hanashi (t)'); this.話の表 = true; } catch (e) { } }
  hanashi_oku(列) {
    this.hanashi_init(); this.種('話'); const 今 = Date.now(); let 書いた = 0;
    for (const x of 列) {
      const r = this.sql.exec('SELECT kou, body FROM hanashi WHERE id = ?', x.id).toArray()[0];
      if (r && (r.kou > x.kou || (r.kou === x.kou && (r.body.length > x.body.length || (r.body.length === x.body.length && r.body >= x.body))))) continue; // 12-22: 同じ版・同じ中身は書き直さない。12-24: 同じ版で中身がちがう時は 長い方（既読の印が多い方）に決める（2つの端末が交互に書き続けない）
      this.sql.exec('INSERT INTO hanashi (id, kou, body, t) VALUES (?, ?, ?, ?) ON CONFLICT(id) DO UPDATE SET kou = excluded.kou, body = excluded.body, t = excluded.t', x.id, x.kou, x.body, 今); 書いた++;
    }
    if (書いた) { this.最後.hanashi = 今; this.知らせる('話'); }
  }
  // 出す・受けるを 倉の1回の呼びで（12-24。前は2回）。枠 = 今日の倉の使った分（画面が控えておき、止まった時に出す）
  hanashi(出す, kara) { if (出す.length) this.hanashi_oku(出す); const 今 = Date.now(), 行々 = this.hanashi_yomu(kara); return { 今, 行々, 枠: this.枠() }; }
  hanashi_yomu(kara) {
    this.hanashi_init(); kara = +kara || 0;
    if (kara && this.最後.hanashi && kara >= this.最後.hanashi) return []; // 前に受けた後に何も書かれていない: 読まない
    this.種('話'); return this.sql.exec('SELECT body FROM hanashi WHERE t > ? ORDER BY t DESC LIMIT 800', kara).toArray().map(r => r.body).reverse(); // 12-24: 800をこえる時は 新しい方から（前は 初めて開いた端末に 古い800行が届いた）
  }
  // 12-22 入口をまたぐ値（/_kotae {共}）: 使用量のメーターなど。時 が新しい方だけ残す
  tomo_oku(k, v, 時) {
    if (!this.共の表) { try { this.sql.exec('CREATE TABLE IF NOT EXISTS tomo (k TEXT PRIMARY KEY, v TEXT, jikan INTEGER, t INTEGER)'); this.共の表 = true; } catch (e) { } }
    this.種('共'); const r = this.sql.exec('SELECT v, jikan FROM tomo WHERE k = ?', k).toArray()[0];
    if (r && (r.jikan > 時 || r.v === v)) return false; // 12-22: 同じ値は書き直さない
    this.sql.exec('INSERT INTO tomo (k, v, jikan, t) VALUES (?, ?, ?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v, jikan = excluded.jikan, t = excluded.t', k, v, 時, Date.now()); this.知らせる('共', k); return true;
  }
  tomo_yomu(ks) {
    this.種('共');
    if (!this.共の表) { try { this.sql.exec('CREATE TABLE IF NOT EXISTS tomo (k TEXT PRIMARY KEY, v TEXT, jikan INTEGER, t INTEGER)'); this.共の表 = true; } catch (e) { } }
    const o = {}; for (const k of ks) { const r = this.sql.exec('SELECT v, jikan FROM tomo WHERE k = ?', k).toArray()[0]; if (r) o[k] = { 値: r.v, 時: r.jikan }; } return o;
  }
  line(d) { this.種('LINE'); return LINEの帳(this.sql, d, this.LINEの覚え || (this.LINEの覚え = {})); } // 12-22 'LINEの倉'（宿の倉とは別の部屋）だけで使う
  e(d) { this.種(d && d.招待 ? '招待' : '絵'); if (d && d.招待) return 招待の帳(this.sql, d.招待, this.絵の覚え || (this.絵の覚え = {})); return 絵の帳(this.sql, d, this.絵の覚え || (this.絵の覚え = {})); } // 12-22 '絵の倉'（宿の倉とは別の部屋）だけで使う
  // 予約と出たかの印は1日に数十行だけなので、書きこみが多い日でも休まない（予約）。絵や下書きをためる方（発信）は先に休む
  hasshin(d) { this.種(/^(足す|題材を足す|絵を付ける|片づけ)$/.test(d && d.する) ? '発信' : '予約'); const 覚え = this.発信の覚え || (this.発信の覚え = {}); return (/^その場/.test(d && d.する) ? その場の帳 : /^伸び/.test(d && d.する) ? 伸びの帳 : 発信の帳)(this.sql, d, 覚え); } // 12-23 '発信の倉'（宿の倉とは別の部屋）だけで使う
  // 12-23 絵つきを扱う所（出す・まとめてOK・時計）は 倉の中で動かす。門の1回は計算が10ミリ秒まで、倉は30秒まで（無料の枠）。絵の印と送る用意は 門の1回には重い
  hasshin_naka() { return { hasshin: async d => this.hasshin(d) }; }
  async hasshin_kuchi(d) { if (d && d.その場) return その場の口(d, this.env, this.hasshin_naka()); return 発信の口(d, this.env, this.hasshin_naka(), async () => []); }
  async hasshin_tokei() { const env = this.env; const 中 = this.hasshin_naka(), 話 = から => 倉(env).hanashi_yomu(から); return 発信の時計(env, 中, 話, Date.now(), (名, 物) => 上げ口に置く(env, 名, 物), q => 漫画の口(q, env, 中, 話)); }
  // 12-25 '集めの倉' だけで使う。頁を読んで分けるのは重いので 倉の中で（門の1回は計算が10ミリ秒まで）
  async atsume_shirase() { return (await this.ctx.storage.get('集め') || {}).知らせ || []; }
  async atsume_tokei() { const env = this.env; return 集めの時計(env, { 読む: async () => await this.ctx.storage.get('集め') || {}, 書く: async v => { await this.ctx.storage.put('集め', v); } }, (名, 物) => 上げ口に置く(env, 名, 物), null, (id, 文, ms) => 倉(env).hinata_tanomu(id, 文, ms), (材, 頼む) => 困りごとの番(困りごとの倉(env), お土産の倉(env), 材, 頼む)); }
  // 12-27 '頼みの倉' だけで使う。外の係への頼みを1回に3つまで。待つ間が長いので 倉の中で（同じ時に2回は動かさない）
  async tanomi_tokei(先) { if (this.頼み中) return { 残り: true }; this.頼み中 = true; const env = this.env, 棚 = this.ctx.storage; try { return await 箱を見る(env, { 読む: k => 棚.get(k), 書く: (k, v) => 棚.put(k, v), 消す: k => 棚.delete(k), 置き場の鍵: () => 置き場の鍵(env, 倉を取る(env, '公開の倉')) }, (名, 物) => 上げ口に置く(env, 名, 物), 先, null, (id, 文, ms) => 倉(env).hinata_tanomu(id, 文, ms)); } finally { this.頼み中 = false; } }
  // 12-22 夜 門の AI のお金の守り: 日ごとの回数と週ごとの額（本館と同じ上限）
  ai(d) {
    this.種('AI');
    if (!this.AIの表) { this.sql.exec('CREATE TABLE IF NOT EXISTS ai_kane (k TEXT PRIMARY KEY, v REAL)'); this.AIの表 = true; }
    const 日 = new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10), 週 = String(d.週 || '');
    const 読む = k => { const r = this.sql.exec('SELECT v FROM ai_kane WHERE k = ?', k).toArray()[0]; return r ? +r.v || 0 : 0; };
    const 足す = (k, v) => this.sql.exec('INSERT INTO ai_kane (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v = v + excluded.v', k, v);
    if (d.前) {
      if (d.試し && (読む('日:' + 日) >= AIの日の上限 * 0.7 || 読む('週:' + 週) >= AIの週の上限 * 0.8)) return { ok: false, わけ: '試しは ここまで。ふだんの返事の分を残しておくね（回数は あした、お金の分は 月曜に戻る）' }; // 12-25 キャラクタープレビュー
      if (読む('日:' + 日) >= AIの日の上限) return { ok: false, わけ: '今日は話しすぎ（あした また）' };
      if (読む('週:' + 週) >= AIの週の上限) return { ok: false, わけ: '今週の API のお金（$' + AIの週の上限 + '）を使いきった' };
      足す('日:' + 日, 1);
      return { ok: true };
    }
    if (d.後) {
      足す('週:' + 週, +d.usd || 0);
      if (d.強) { 足す('週強額:' + 週, +d.usd || 0); 足す('週強数:' + 週, 1); 足す('週強秒:' + 週, +d.秒 || 0); } // 12-24 頼み96: Sonnet の分だけ別にも数える（⚙ つながり に出す）
      return { ok: true };
    }
    // 12-22 夜 ヒナタの Gemini（無料の枠だけ）: 1日 ジェミニの日の上限 回まで。数は日本の日付で（Google の枠は太平洋時間の0時に戻るが、少なめに見る）
    if (d.ジェミニ) { if (読む('G日:' + 日) >= ジェミニの日の上限) return { ok: false, わけ: 'ヒナタ（Gemini）は今日はもう話しすぎ' }; 足す('G日:' + 日, 1); return { ok: true }; }
    const 今週 = AIの週(), 強数 = 読む('週強数:' + 今週);
    return { 強: 強数 ? { 数: 強数, 額: 読む('週強額:' + 今週), 秒: 読む('週強秒:' + 今週) / 強数 } : null, 週の額: 読む('週:' + 今週), 今日の回数: 読む('日:' + 日), 週の上限: AIの週の上限, ジェミニの今日: 読む('G日:' + 日), ジェミニの上限: ジェミニの日の上限 };
  }
  // 12-22 夜 手紙の口（ケンジ OK: 見張りの合鍵を手紙の口にも）: 宿の手紙と返事を、古い GAS（JSONの口・本館）を通さず門の倉で受け渡す。
  //   人（宿の画面）: 出す・見る・下げる・様子。合鍵（パソコンの見張り）: まだ・受けた・返事。手紙1通で倉に書くのは約3行（出す・受けた・返事）
  // 12-22 夜（けんじ「受け取りがちょっと遅い」）: 門が持って待つ。画面は {見る, 待つ:秒, 前:{id: 印}} で、変わるか時間が来るまで1本で待つ（2秒ごとに聞きに来るより早く、呼ぶ数も減る）。
  //   見張りの まだ も、けんじの画面が開いている間（3分以内に人が来た）だけ、手紙が来るまで 最大6秒 持って待つ（見張りの時間切れは8秒・間は10秒。見張りは直さなくていい）
  手紙を待つ(ms) { const 主 = this; 主.待つ人 = 主.待つ人 || new Set(); return new Promise(ok => { let 針 = 0; const 起 = () => { clearTimeout(針); 主.待つ人.delete(起); ok(); }; 針 = setTimeout(起, ms); 主.待つ人.add(起); }); }
  手紙が動いた() { this.知らせる('手紙'); for (const f of [...(this.待つ人 || [])]) f(); }
  async tegami(d, 誰) {
    if (誰 === '人' && d) this.人の時 = Date.now();
    // 倉は眠ると 見張りの時 を忘れる。覚えが無い時の「様子」は、見張りが次に来るまで（10秒おき）待ってから答える（前は「見張りがいない」と答えて、手紙が遅い道へ回ることがあった）
    if (誰 === '人' && d && d.様子 && !this.見張りの時) await new Promise(ok => { const 起 = () => { clearTimeout(針); this.見張り待ち.delete(起); ok(); }, 針 = setTimeout(起, 11500); this.見張り待ち = this.見張り待ち || new Set(); this.見張り待ち.add(起); });
    let r = this.手紙の口(d, 誰);
    const 終 = Date.now() + (誰 === '人' ? Math.min(20, Math.max(0, +(d && d.待つ) || 0)) * 1000 : 6000);
    if (誰 === '人' && d && d.見る && d.待つ && r.返事) {
      const 前 = d.前 && typeof d.前 === 'object' ? d.前 : {}, 数 = this.出した数 || 0, 同じ = x => Object.keys(x.返事).every(id => !x.返事[id].無い && String(前[id]) === x.返事[id].印);
      while (同じ(r) && Date.now() < 終 && (this.出した数 || 0) === 数) { await this.手紙を待つ(終 - Date.now()); r = this.手紙の口(d, 誰); } // 別の手紙が出たら、それも一緒に待てるように いったん返す
    } else if (誰 === '合鍵' && d && d.まだ && r.手紙) {
      while (!r.手紙.length && !r.ひなた && !r.描く && Date.now() < 終 && this.人の時 && Date.now() - this.人の時 < 180e3) { await this.手紙を待つ(終 - Date.now()); r = this.手紙の口(d, 誰); }
    }
    return r;
  }
  // 12-27 外の係への頼みを、起きているパソコンの公式の道具へ回す。見張りの まだ に ひなた: true が付いている間だけ使う（付いていなければ 前と同じ）
  //   頼みは この倉の手元の覚えだけに置く（SQL に書かない・倉が落ちたら 頼みの倉が 無料の口へ回す）。渡すのも答えも 見張りの 10秒ごとの便に相乗り（新しく呼ぶ物は無い）
  async hinata_tanomu(id, 文, ms) { // 頼みの倉から。→ { 字, モデル } か { わけ }
    if (!this.ひなたの時 || Date.now() - this.ひなたの時 > 40e3) return { わけ: 'パソコンが寝ている' };
    const 並 = this.ひなたの並び = this.ひなたの並び || new Map(); if (並.size >= 6) return { わけ: 'パソコンの順番がいっぱい' };
    return await new Promise(ok => { const 針 = setTimeout(() => { 並.delete(id); ok({ わけ: 'パソコンから時間内に返らなかった' }); }, ms); 並.set(id, { 文, 渡: false, 済む: r => { clearTimeout(針); 並.delete(id); ok(r); } }); this.手紙が動いた(); });
  }
  // 12-28 漫画のコマの「仕上げ」: パソコンの絵の道具への頼み（帳は yado-e.js の 仕上げの帳）。渡すのも答えも 見張りの便に相乗り
  async shiage(d) {
    this.種('絵'); if (d.する === '様子' && !this.見張りの時) await new Promise(ok => { const 起 = () => { clearTimeout(針); this.見張り待ち.delete(起); ok(); }, 針 = setTimeout(起, 11500); this.見張り待ち = this.見張り待ち || new Set(); this.見張り待ち.add(起); }); // 倉が眠って 見張りの時 を忘れた時は、次の便まで待つ
    const r = this.仕上げの(d); if (d.する === '出す' && r.id) { this.仕上げ待ち = true; this.手紙が動いた(); } return r;
  }
  仕上げの(d) { return 仕上げの帳(this.sql, d, this.仕上げの覚え || (this.仕上げの覚え = {}), { 見張り: this.見張りの時, 描く: this.描ける時, 閉: this.描けない時 }); }
  手紙の口(d, 誰) {
    this.種('手紙'); const 今 = Date.now();
    // 見張りがいる印（見張りの時）は 倉の手元の覚えだけで、SQL には書かない（まだ を10秒ごとに聞かれても書きこみは0）。
    //   まだ の読みが全部の手紙をなめないように、jo に索引を付ける（読む行は まだの手紙の数だけ。索引の書きこみは手紙1通に数行）
    if (!this.手紙の表) { try { this.sql.exec('CREATE TABLE IF NOT EXISTS tegami (id TEXT PRIMARY KEY, body TEXT, t INTEGER, jo TEXT, henji TEXT, ht INTEGER, n INTEGER)'); this.sql.exec('CREATE INDEX IF NOT EXISTS tegami_jo ON tegami (jo, t)'); this.手紙の表 = true; } catch (e) { } }
    const 形 = id => typeof id === 'string' && /^[0-9A-Za-z-]{8,64}$/.test(id);
    if (誰 === '人') {
      if (d.様子) return { 見張り: this.見張りの時 ? 今 - this.見張りの時 : null, 絵: !!this.見張りの絵 }; // 12-27 絵 = この見張りは 荷札の絵（棚の鍵）を読める
      if (d.出す) {
        const id = d.出す.id, body = JSON.stringify(d.出す.荷札 == null ? null : d.出す.荷札);
        if (!形(id)) return { はじいた: '手紙の id の形がちがう' };
        if (body.length > 60000) return { はじいた: '大きすぎる' };
        const c = this.sql.exec('INSERT OR IGNORE INTO tegami (id, body, t, jo, henji, ht, n) VALUES (?, ?, ?, ?, ?, ?, 0)', id, body, 今, 'まだ', '', 0);
        if (c.rowsWritten) { this.出した数 = (this.出した数 || 0) + 1; this.手紙が動いた(); }
        return c.rowsWritten ? { 受けた: true, id } : { もう受けた: true, id };
      }
      if (d.見る) {
        const ids = (Array.isArray(d.見る) ? d.見る : []).filter(形).slice(0, 30), 返事 = {};
        for (const id of ids) {
          const r = this.sql.exec('SELECT jo, henji, t, ht FROM tegami WHERE id = ?', id).toArray()[0];
          if (!r) { 返事[id] = { 無い: true }; continue; }
          let h = null; try { h = r.henji ? JSON.parse(r.henji) : null; } catch (e) { h = null; }
          返事[id] = Object.assign({}, h || {}, { 門の状: r.jo, 出した時: r.t, 印: r.jo + ':' + (r.ht || 0) });
        }
        return { 返事, 見張り: this.見張りの時 ? 今 - this.見張りの時 : null, 絵: !!this.見張りの絵 };
      }
      if (d.下げる) { // まだ見張りが受けとっていない手紙だけ下げられる（下げた手紙は今の道で送り直す。二重にならない）
        if (!形(d.下げる)) return { 下げた: false };
        const c = this.sql.exec("DELETE FROM tegami WHERE id = ? AND jo = 'まだ'", d.下げる);
        if (c.rowsWritten) return { 下げた: true };
        const r = this.sql.exec('SELECT jo FROM tegami WHERE id = ?', d.下げる).toArray()[0];
        return r ? { 下げた: false, 状: r.jo } : { 下げた: false, 無い: true };
      }
      return { わけ: '何をするかがない' };
    }
    if (誰 === '合鍵') {
      if (d.定時の印) { const v = 定.印の形(d.定時の印); if (!v) return { 受けた: false }; this.tomo_oku('定時の印PC', JSON.stringify(v), 今); const 決 = this.tomo_yomu(['定時']).定時; return { 受けた: true, 定時: 定.パの決め(決 ? 定.開く(決.値) : {}) }; } // 12-30 パソコンの時計の印を受け、返事で決めを渡す
      if (d.試験場) { const v = d.試験場.形 === '試験場1' && Array.isArray(d.試験場.行々) ? JSON.stringify(d.試験場) : ''; if (!v || v.length > 50000) return { 受けた: false }; this.tomo_oku('試験場', v, +d.試験場.時 || 今); return { 受けた: true }; } // 12-29 かかった量の表（仕事が1つ済むたびにパソコンから1回。数と題だけ。読むのは人の口 /_kotae の 共）
      if (d.決めの帳) { const m = d.決めの帳, v = m.形 === '決め1' && typeof m.帳 === 'string' && m.帳.includes('\n## 帳\n') && m.紙 && Array.isArray(m.紙.忘れ) ? JSON.stringify(m) : ''; if (!v || v.length > 50000) return { 受けた: false }; this.tomo_oku('決めの帳', v, 今); return { 受けた: true }; } // 01-01 本物は非公開の置き場。工事の板と 朝の見まわりが読む
      if (d.手紙の進み) { const m = d.手紙の進み, v = m.形 === '手紙1' && Array.isArray(m.枚) ? JSON.stringify(m) : ''; if (!v || v.length > 50000) return { 受けた: false }; this.tomo_oku('手紙の進み', v, 今); return { 受けた: true }; } // 01-01 手紙の番号ごとの進み（工事の板が 人の口 /_kotae の 共 で読む）
      if (!this.見張りの時 || 今 - this.見張りの時 > 60e3) this.知らせる('見張り'); // パソコンが起きた（画面は写しを すぐ見に行く）
      this.見張りの時 = 今; if (d.まだ) this.見張りの絵 = !!d.絵; for (const f of [...(this.見張り待ち || [])]) f();
      if (d.ひなた答え) { const a = d.ひなた答え, x = (this.ひなたの並び || new Map()).get(String(a && a.id)); if (!x) return { 受けた: false }; x.済む(typeof a.字 === 'string' && a.字.trim() ? { 字: a.字.slice(0, 60000), モデル: String(a.モデル || '').slice(0, 60) } : Object.assign({ わけ: String(a.わけ || 'パソコンの道具が答えなかった').slice(0, 80) }, a.枠 && +a.枠.まで ? { 枠: { まで: +a.枠.まで, 読めた: a.枠.読めた === true, 週: a.枠.週 === true, 知らせる: a.枠.知らせる === true, 選び: /^(待つ|無料|Sonnet)$/.test(a.枠.選び) ? a.枠.選び : '' } } : {})); return { 受けた: true }; }
      if (d.描いた) return this.仕上げの({ する: '描いた', 答え: d.描いた });
      if (d.まだ) {
        // 描く: true = 絵の道具が開いていて 手があいている / '描き中' = 描けるが いまは1つ描いている / false = 閉じている / 無し = まだ支度をしていない
        if (d.描く === true || d.描く === '描き中') this.描ける時 = 今; else if (d.描く === false) this.描けない時 = 今;
        const 描 = d.描く === true && this.仕上げ待ち !== false ? this.仕上げの({ する: '渡す' }) : []; if (d.描く === true && !描.length) this.仕上げ待ち = false; // 頼みが無いと分かっている間は 倉を読まない
        if (d.ひなた === true) this.ひなたの時 = 今;
        const 頼 = d.ひなた === true ? [...(this.ひなたの並び || new Map())].filter(([, x]) => !x.渡).slice(0, 2).map(([id, x]) => { x.渡 = true; return { id, 文: x.文 }; }) : [];
        const 枠 = d.ひなたの枠; d.ひなたの枠 = null; if (枠 && +枠.時刻ms > 0) { d.枠受けた = +枠.時刻ms; this.tomo_oku('ひなたの枠', JSON.stringify(枠の形(枠)), +枠.時刻ms); this.種('手紙'); } // 12-28 外の係の枠の残り（測った時だけ付いてくる）。本館の口は知らない欄を落とすので、ここから入口をまたぐ値へ直に置く
        const 大 = d.Maxの枠; d.Maxの枠 = null; if (大 && +大.時刻ms > 0) { d.Max受けた = +大.時刻ms; this.tomo_oku('Maxの枠', JSON.stringify(枠の形(大)), +大.時刻ms); this.種('手紙'); } // 12-28 Max の5時間と週も同じ形・同じ道で
        return { ...(頼.length ? { ひなた: 頼 } : {}), ...(描.length ? { 描く: 描 } : {}), ...(d.枠受けた ? { 枠受けた: d.枠受けた } : {}), ...(d.Max受けた ? { Max受けた: d.Max受けた } : {}), 手紙: this.sql.exec("SELECT id, body, t FROM tegami WHERE jo = 'まだ' ORDER BY t ASC LIMIT 10").toArray().map(r => { let b = null; try { b = JSON.parse(r.body); } catch (e) { } return { id: r.id, 荷札: b, 出した時: r.t }; }).filter(x => d.絵 || !(x.荷札 && Array.isArray(x.荷札.絵) && x.荷札.絵.length)), 時: 今 }; // 絵を読めない見張りには 絵つきの手紙を渡さない（画面が90秒で下げて 前の道で出し直す）
      }
      if (d.受けた) { if (!形(d.受けた)) return { 受けた: false }; const c = this.sql.exec("UPDATE tegami SET jo = '受けた' WHERE id = ? AND jo = 'まだ'", d.受けた); this.手紙が動いた(); return { 受けた: !!c.rowsWritten }; }
      if (d.返事) {
        const x = d.返事, id = x && x.id; if (!形(id)) return { 書いた: false, わけ: 'id の形がちがう' };
        const 体 = JSON.stringify({ 本文: String(x.本文 || '').slice(0, 20000), 状態: String(x.状態 || (x.本文 ? '済み' : '途中')).slice(0, 10), 差出人: String(x.差出人 || '').slice(0, 20), 進み: (Array.isArray(x.進み) ? x.進み : []).slice(-5).map(v => String(v).slice(0, 300)), 確かめ: x.確かめ && typeof x.確かめ === 'object' ? { 文: String(x.確かめ.文 || '').slice(0, 2000) } : undefined, 画: 返事の画(x.画), 済み: !!(x.済み || x.状態 === '済み' || (x.本文 && x.状態 !== '途中' && x.状態 !== '確かめ')) });
        const r = this.sql.exec('SELECT henji, n FROM tegami WHERE id = ?', id).toArray()[0]; if (!r) return { 書いた: false, わけ: 'その手紙はない' };
        if (r.henji === 体) return { 書いた: true, 同じ: true };
        if ((r.n || 0) >= 900 && !/"済み":true/.test(体)) return { 書いた: false, わけ: '途中の書き直しが多すぎる（済みだけ受ける）' };
        this.sql.exec('UPDATE tegami SET henji = ?, ht = ?, jo = ?, n = n + 1 WHERE id = ?', 体, 今, /"済み":true/.test(体) ? '済み' : '受けた', id);
        this.手紙が動いた();
        return { 書いた: true };
      }
      return { わけ: '何をするかがない' };
    }
    return { わけ: '入れない' };
  }
  kabu(d) { this.種(d && (d.替える || (d.読む || []).some(k => k === '米の帳' || k === '日の控え' || k === '手本の帳')) ? '注文' : '株'); return 株の帳(this.sql, d, this.株の覚え || (this.株の覚え = {})); } // 12-23 '株の倉' だけで使う
  // 12-26 株のお手本（'株の倉' だけで使う）。値の表を読んで しぼるのは重いので 倉の中で（門の1回は計算が10ミリ秒まで）
  tehon_naka() { return { kabu: async d => this.kabu(d) }; }
  // 12-26 門の定期の回は 待てる時間が短い（宿の値の口は 返事に何十秒もかかることがある。待っている間に回が切れると 倉の仕事も一緒に切れて、紙がいつまでも出来なかった）。
  //   なので 定期の回には すぐ「裏」と返して、仕事は 倉の中で続ける（画面を開いた時の 急ぎの時計と同じやり方）
  async tehon_tokei() { const p = this.tehon_mawasu().catch(() => { }); try { this.ctx.waitUntil(p); } catch (e) { } return '裏'; }
  async tehon_mawasu() { // 止まった時に わけが外から見えるように: 困った時だけ、様子の紙を1枚 荷の上げ口へ（30分に1回・1日8回まで。中身は 練習の帳の数と時刻だけ）
    const 中 = this.tehon_naka(), 今 = Date.now(); let r = '', だめ = ''; try { r = await 手本の時計(this.env, 中, 手本の具(this.env, 中), 今, false); } catch (e) { だめ = String((e && e.stack) || e).slice(0, 700); }
    try { const 物 = await 手本の様子を作る(中, r, だめ, 今); if (物) await 上げ口に置く(this.env, 'tehonyousu' + new Date(今 + 9 * 36e5).toISOString().slice(5, 19).replace(/[-:T]/g, ''), 物); } catch (e) { }
    if (だめ) throw new Error(だめ); return r; }
  async tehon_kuchi(d) { const 中 = this.tehon_naka(), 具 = 手本の具(this.env, 中), r = await 手本の口(d, this.env, 中, 具); if (d && ((d.手本 === '様子' && !d.軽く) || d.手本 === '設定')) { this.ctx.waitUntil(手本の時計(this.env, 中, 具, Date.now(), true).catch(() => { })); r.裏 = true; } return r; } // 画面を開いた時は 返事を先に返して、裏で 急ぎの時計（3分に1回まで）
  himitsu(d) { this.種('秘密'); return 秘密の帳(this.sql, d, this.秘密の覚え || (this.秘密の覚え = {})); }
  // 12-26 'チャットの絵の倉' だけで使う（チャットに出す絵の控え。yado-chat-e.js）
  chat_e(d) { this.種('チャット絵'); return チャットの絵の帳(this.sql, d, this.チャ絵の覚え || (this.チャ絵の覚え = {})); }
  // 12-27 'めくる図の倉' だけで使う（めくって読む図の頁。yado-mekuru.js）
  // 12-27 '公開の倉' だけで使う（公開用の置き場の鍵と 前に入れた時。yado-koukai.js）
  //   口も倉の中で動かす: 頁を読みくらべる仕事は 門の1回の持ち時間（無料は短い）に入りきらないことがある
  koukai(文) { this.種('他'); return 公開の口(JSON.parse(文) || {}, this.env, { koukai: async d => 公開の帳(this.sql, d, this.公開の覚え || (this.公開の覚え = {})) }); }
  mekuru(d) { this.種('図'); return めくる図の帳(this.sql, d, this.図の覚え || (this.図の覚え = {})); }
  // 12-23 '保存の倉' だけで使う。置いた物は 2時間で時計（alarm）が消す
  async hozon(d) { this.種('保存'); const r = 保存の帳(this.sql, d, this.保存の覚え || (this.保存の覚え = {})); if (d.する === '置く' && d.番 === 0) await this.ctx.storage.setAlarm(Date.now() + 置く間); return r; }
  async alarm() { this.種('保存'); let 残り = 1; try { 残り = 保存の帳(this.sql, { する: '片づけ' }, this.保存の覚え || (this.保存の覚え = {})).残り; } catch (e) { } if (残り) await this.ctx.storage.setAlarm(Date.now() + 置く間); }
  // 12-28: 1行は 2MB までなので、長い字は 50万字ずつ k・k#01・k#02… に分けて置く（書庫の索引は約1.4万行・1.7MB で、あと少しで入らなくなる所だった。入らないと 黙って作り直しが止まる）
  sakuin_yomu(k) { this.種('索引'); this.sql.exec('CREATE TABLE IF NOT EXISTS sakuin (k TEXT PRIMARY KEY, v TEXT, t INTEGER)'); const r = this.sql.exec('SELECT k, v, t FROM sakuin WHERE k >= ? AND k < ? ORDER BY k', k, k + '$').toArray().filter(x => x.k === k || x.k.startsWith(k + '#')); return r.length ? { v: r.map(x => x.v).join(''), t: r[0].t } : null; }
  sakuin_oku(k, v) {
    this.種('索引'); this.sql.exec('CREATE TABLE IF NOT EXISTS sakuin (k TEXT PRIMARY KEY, v TEXT, t INTEGER)'); const 今 = Date.now(), 切れ = 字を分ける(String(v), 500000);
    切れ.forEach((s, i) => this.sql.exec('INSERT INTO sakuin (k, v, t) VALUES (?, ?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v, t = excluded.t', i ? k + '#' + String(i).padStart(2, '0') : k, s, 今));
    this.sql.exec('DELETE FROM sakuin WHERE k > ? AND k < ?', k + '#' + String(切れ.length - 1).padStart(2, '0'), k + '$');
  }
  // 索引が出来た（12-28 けんじ「検索で引くと読み込みが少し時間がかかる」）: 前の索引とくらべて 変わった所だけの帳（sa）と、新しい方から200こ（shin）も一緒に置く。
  //   端末は索引の写しを持っていて、ふだんは「前と同じ」か「変わった所だけ」を受けとる。帳は 40回分・30万字まで（それより古い端末には まるごと）
  sakuin_dekita(v) {
    const 新 = JSON.parse(v); let 列 = [];
    try { const 前 = this.sakuin_yomu('deki'), 帳 = this.sakuin_yomu('sa'), 前物 = 前 && JSON.parse(前.v); if (前物 && 前物.時) { 列 = ((帳 && JSON.parse(帳.v).列) || []).filter(x => x.時 <= 前物.時); if (列.length && 列[列.length - 1].時 !== 前物.時) 列 = []; 列.push(Object.assign({ 前: 前物.時, 時: 新.時 }, 索引の差(前物.本 || [], 新.本 || []))); } } catch (e) { 列 = []; }
    while (列.length && (列.length > 40 || JSON.stringify(列).length > 300000)) 列.shift();
    this.sakuin_oku('deki', v); this.sakuin_oku('sa', JSON.stringify({ 時: 新.時, 列 })); this.sakuin_oku('shin', JSON.stringify({ 本: 索引の新しい方(新.本, 200) }));
  }
  // 画面への答え。{新着: 数} = 新しい方からいくつか ／ {版, 軽く} = 端末の写しの版から 変わった所だけ（まるごと要る時は {まるごと: true}。大きい字は 線ではなく 門の道で取り直す。門の道は縮めて送られる） ／ それ以外 = まるごと
  sakuin_kotae(d) {
    if (+d.新着 > 0) { let 本 = []; try { const s = this.sakuin_yomu('shin'); if (s) 本 = JSON.parse(s.v).本; else { const x = this.sakuin_yomu('deki'); 本 = 索引の新しい方((x && JSON.parse(x.v).本) || [], 200); } } catch (e) { 本 = []; } return JSON.stringify({ 本: 本.slice(0, Math.min(100, +d.新着)) }); }
    if (d.軽く) {
      const 版 = +d.版 || 0, s = this.sakuin_yomu('sa'); let 帳 = null; try { 帳 = s && JSON.parse(s.v); } catch (e) { 帳 = null; }
      if (!帳) { const 頭 = this.sql.exec("SELECT substr(v, 1, 40) AS v FROM sakuin WHERE k = 'deki'").toArray()[0], m = 頭 && /^\{"時":(\d+)/.exec(頭.v); 帳 = { 時: m ? +m[1] : 0, 列: [] }; }
      if (版 && 帳.時 === 版) return JSON.stringify({ 同じ: true, 時: 版 });
      const i = 版 ? 帳.列.findIndex(x => x.前 === 版) : -1; return JSON.stringify(i >= 0 ? { 時: 帳.時, 差: 帳.列.slice(i) } : { まるごと: true, 時: 帳.時 });
    }
    const x = this.sakuin_yomu('deki'); return x ? x.v : '{"本":[]}';
  }
}
function 同じ中身(a, b) {
  try { const x = a instanceof ArrayBuffer ? new Uint8Array(a) : ArrayBuffer.isView(a) ? new Uint8Array(a.buffer, a.byteOffset, a.byteLength) : new TextEncoder().encode(String(a)); const y = b instanceof ArrayBuffer ? new Uint8Array(b) : ArrayBuffer.isView(b) ? new Uint8Array(b.buffer, b.byteOffset, b.byteLength) : new TextEncoder().encode(String(b)); if (x.length !== y.length) return false; for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return false; return true; } catch (e) { return false; }
}
// 門から倉への呼び出し（無料は1日10万回）も数える。12-24: 門の手元の覚えはすぐ消えるので、40回に1回だけ「40」と記すくじ引きに（ならすと本当の数になる）
function 数える倉(stub, 名) {
  return new Proxy(stub, { get(t, p) { const v = t[p]; if (typeof p !== 'string' || p === 'then' || typeof v !== 'function') return v; return (...a) => { くじ('倉', 名 + '.' + p); return t[p](...a); }; } });
}
const 飾りの倉 = { 絵の倉: 1, 発信の倉: 1, 秘密の倉: 1 };
function 倉を取る(env, 名) { return 数える倉(env.KURA.get(env.KURA.idFromName(名)), 名); }
function 倉(env) { return 倉を取る(env, '宿の倉'); }
function 絵の倉(env) { return 倉を取る(env, '絵の倉'); }
const 発信の回 = '2-57/5 * * * *'; // wrangler.jsonc の crons の2つ目と同じ字にする
function 保存の倉(env) { return 倉を取る(env, '保存の倉'); }
function チャットの絵の倉(env) { return 倉を取る(env, 'チャットの絵の倉'); }
function めくる図の倉(env, d) { return 倉を取る(env, 棚を見る(d).倉); } // 図と 問い（過去問の束）は 部屋が別
function 発信の倉(env) { return 倉を取る(env, '発信の倉'); }
function 秘密の倉(env) { return 倉を取る(env, '秘密の倉'); }
function 株の倉(env) { return 倉を取る(env, '株の倉'); }
function LINEの倉(env) { return 倉を取る(env, 'LINEの倉'); }
async function 印(文) { const h = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(文))); return Array.from(h.slice(0, 12), b => b.toString(16).padStart(2, '0')).join(''); }
function 空か(体) { const t = String(体 || '').trim(); return !t || t === 'null' || t === '{}'; }
// 宿（GAS）を呼ぶ。データは画面から来た JSON の文字のまま入れる（大きな写真でも読み直さない）
// 12-22 夜（ケンジ「宿のチャットが動かない」・本館とつながらない（その他））: Google の UrlFetch は1つのアカウントで1日2万回まで。
//   門から宿（GAS）を呼ぶ数・門が受けた数・倉を呼ぶ数を、40回に1回のくじ引きで 宿の倉の 今日の1行 へ記す
const くじの幅 = 40; let 束 = null;
function くじ(組, 名) { if (Math.random() * くじの幅 >= 1) return; const b = 束 || (束 = {}); (b[組] || (b[組] = {}))[名] = ((b[組] || {})[名] || 0) + くじの幅; }
function 呼びを数える(組) { くじ('宿', 組); }
function 呼びを送る(env, ctx) {
  if (!env.KURA || !束) return; const b = 束; 束 = null; ctx.waitUntil(Promise.resolve().then(() => 倉(env).kyou_tasu(b)).catch(() => { }));
}
// 日本の株の練習の注文を取り消す（前からある 株の見張り/取消 の道。時計だけが使う）
async function 日本の注文を取り消す(env, 番号) { const h = await 日々の口で(env, '株の見張り', '取消', JSON.stringify({ 鍵: String(env.YADO_KEY || '').trim(), 塊: '株の見張り', すること: '取消', データ: { 番号 } })); const j = h ? JSON.parse(new TextDecoder().decode(h.中)) : null; return j && (j.帳 || j.できない) ? j : null; }
// 見張りから来た 外の係の枠の残りを、決まった欄の数だけにする（12-28）
function 枠の形(x) { const o = { 時刻ms: +x.時刻ms }; for (const k of ['五時間', '週']) { const y = x[k]; if (y && typeof y.残 === 'number' && isFinite(y.残)) o[k] = { 残: Math.max(0, Math.min(100, y.残)), 戻ms: +y.戻ms || 0 }; } if (typeof x.線 === 'number' && x.線 > 0 && x.線 < 1e5) o.線 = x.線; if (x.読めない === true || (!o.五時間 && !o.週)) o.読めない = true; return o; }
// アメリカの株のドルの値。日々の口（hibi-3 から）にだけある道。まだ無い間は null → 画面は「準備中」
async function 外の値を聞く(env, 足し) { const h = await 日々の口で(env, '外の株', '値', JSON.stringify({ 鍵: String(env.YADO_KEY || '').trim(), 塊: '外の株', すること: '値', データ: Array.isArray(足し) && 足し.length ? { 足し: 足し.slice(0, 16) } : {} })); // 足し = けんじが画面から足した会社の記号（12-26。日々の口 hibi-12 から読む。前の口は だまって7社だけ返す）
  const j = h ? JSON.parse(new TextDecoder().decode(h.中)) : null; return j && !j.道がない ? j : null; }
// 12-26 株のお手本が使う道具（yado-tehon.js へ渡す）。日本の株の値と けんじの練習の帳は 前からある 株の見張り/様子 を読むだけ。お知らせの口は 前からある 引き出しの知らせ。紙は 荷の上げ口
async function 宿に聞く(env, 塊, する, データ) { const h = await 宿を呼ぶ(env, await 本館の口(env), 塊, する, JSON.stringify(データ)); if (!h || !h.中) return null; const j = JSON.parse(new TextDecoder().decode(h.中)); return j && j.返事 && typeof j.返事 === 'object' ? j.返事 : j; }
// 12-26 お手本の時計を回す。倉が呼べない・時計が投げた時は、門の側から 様子の紙を1枚 荷の上げ口へ（1時間に1回まで。倉の中の仕掛け 手本の様子を作る は 倉が答えない時には動けないため）。
//   12-26 の 19時までは 調べのために、うまくいった回も 10分に1回 置く（紙がドライブに出ないわけを 外から見る）。中身は 練習の帳の数と時刻だけ
let 手本の報せ = 0;
async function 手本を回す(env) {
  const 今 = Date.now(), 調べ = 今 < Date.UTC(2026, 11, 26, 10); let r = '', だめ = '';
  try { r = await 株の倉(env).tehon_tokei(); } catch (e) { だめ = String((e && e.message) || e).slice(0, 700); }
  if (!(だめ ? 今 - 手本の報せ >= 55 * 60e3 : 調べ && 今 - 手本の報せ >= 9 * 60e3)) return r;
  手本の報せ = 今; const 時刻 = t => t ? new Date(+t + 9 * 36e5).toISOString().slice(5, 19).replace('T', ' ') : '', 物 = { 形: 'お手本の時計の様子', 側: '門', 時: 時刻(今), 結果: String(r || '').slice(0, 200), だめ };
  try { const j = await 株の倉(env).tehon_kuchi({ 手本: '様子', 軽く: true }), b = j && j.帳, 紙 = p => p ? { 日: p.日, 作った: 時刻(p.作った), 置いた: 時刻(p.置いた), 置いた時: 時刻(p.置いた時), 置き名: p.置き名 || '', 置き試し: p.置き試し || 0, 下読み: p.下読み, 候補: (p.候補 || []).length, 決め: (p.決め々 || []).length, 置けないわけ: p.置けないわけ || '' } : null;
    物.帳 = b ? { 版: b.版, 型: b.型, 設定: b.設定, 用意: b.用意, 試した: 時刻(b.試した), 見た: 時刻(b.見た), 持ち: (b.持ち || []).length, 注文: (b.注文 || []).length, 紙: 紙(b.紙), 週紙: 紙(b.週紙) } : null; 物.時計 = j && j.時計 ? { 時: 時刻(j.時計.時), 結果: j.時計.結果 || '', だめ: j.時計.だめ || '' } : null; 物.できない = (j && j.できない) || '';
  } catch (e) { 物.帳を読めない = String((e && e.message) || e).slice(0, 300); }
  await 上げ口に置く(env, 'tehonyousu' + 時刻(今).replace(/\D/g, '') + 'm', 物); return r;
}
function 手本の具(env, 中) {
  return {
    様子: async () => { const j = await 宿に聞く(env, '株の見張り', '様子', { 取り直す: false }); return j && j.日々 && j.帳 ? j : null; },
    知らせ: async から => { const j = await 宿に聞く(env, '根幹', '引き出しの知らせ', { から }); if (!j || !Array.isArray(j.知らせ)) throw new Error('知らせを読めない'); return j.知らせ; },
    置く: (名, 物) => 上げ口に置く(env, 名, 物), 米の値: () => 外の値を聞く(env, 足した番号()), 為替: () => 株の口({ 為替: true }, env, 中), 開示: (番号々, 今) => 開示を取る(番号々, 今)
  };
}
// 12-28 お知らせの口の答えにだけ、門が持っている知らせ（集めの倉の 枠の札）を足す。倉に聞くのは 5分に1回まで
let 門の知らせ = { t: 0, 列: [] };
async function 宿を呼ぶ(env, 口, 塊, する, データ文, AI) {
  const h = await 宿へ聞く(env, 口, 塊, する, データ文, AI); if (塊 !== '根幹' || する !== '引き出しの知らせ' || !h || h.番号 !== 200 || !env.KURA) return h;
  try {
    if (Date.now() - 門の知らせ.t > 3e5) { 門の知らせ.t = Date.now(); 門の知らせ.列 = await 倉を取る(env, '集めの倉').atsume_shirase(); } if (!門の知らせ.列.length) return h;
    const j = 知らせを足す(JSON.parse(new TextDecoder().decode(h.中)), (JSON.parse(データ文 || '{}') || {}).から, 門の知らせ.列, Date.now()); return j ? Object.assign({}, h, { 中: new TextEncoder().encode(JSON.stringify(j)).buffer }) : h;
  } catch (e) { return h; }
}
async function 宿へ聞く(env, 口, 塊, する, データ文, AI) {
  const 鍵 = JSON.stringify(String(env.YADO_KEY).trim()), d = 空か(データ文) ? (データ文 && データ文.trim() === '{}' ? '{}' : 'null') : データ文;
  const 体 = AI ? '{"鍵":' + 鍵 + ',"塊":"根幹","すること":"AIに話す","データ":{"塊":' + JSON.stringify(塊) + ',"すること":' + JSON.stringify(する) + ',"データ":' + d + '},"id":null}'
               : '{"鍵":' + 鍵 + ',"塊":' + JSON.stringify(塊) + ',"すること":' + JSON.stringify(する) + ',"データ":' + d + ',"id":null}';
  if (!AI) { const h = await 日々の口で(env, 塊, する, 体); if (h) { くじ('日々', 塊); return h; } } // 前の宿を呼んだ数（計）には入れない
  呼びを数える(AI ? 'AI/' + 塊 : 塊 + '/' + する);
  let r; try { r = await fetch(口, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, redirect: 'follow', body: 体 }); } catch (e) { throw new Error('宿（GAS）へつながらない: ' + String(e && e.message || e).slice(0, 80)); }
  if (!r.ok) return { 番号: r.status, 中: null };
  return { 番号: 200, 中: await r.arrayBuffer() };
}
function 写せるか(中) {
  if (!中 || 中.byteLength < 2 || 中.byteLength > 1900000) return false;
  const 頭 = new TextDecoder().decode(new Uint8Array(中, 0, Math.min(中.byteLength, 400)));
  return 頭.charAt(0) === '{' && !/"まちがい"\s*:/.test(頭) && !/"わけ"\s*:\s*"(?:時間切れ|混んで)/.test(頭);
}
// 直し中 = 前の写しを先に返して、いま裏で宿に聞き直している（画面は少しして もう1回だけ聞き、変わっていたら静かに入れかえる）
function 返事(中, 様, 古さ, 直し中) {
  const h = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex', 'x-kura': 様, 'x-kura-age': String(古さ || 0) }; if (直し中) h['x-kura-naoshi'] = '1';
  return new Response(中, { status: 200, headers: h });
}
// ---------------- 12-22 夜 門の AI（ケンジ OK「AI の鍵を Cloudflare へ引っ越して」）: すぐの返事（チャット/話す）と雑談（チャット/みんな）を、
//   古い GAS（JSONの口 → 本館 → Anthropic）を通さず 門から Anthropic へ直に。鍵は Cloudflare の秘密の値 ANTHROPIC_KEY から読むだけ（どこにも書かない）。
//   鍵が無い間・門で呼べなかった時は 今の道（本館）のまま。お金の守りは本館と同じ: 1週間 $10（月曜はじまり・日本の日付）、1日 600 回まで。
//   人柄・台本の決まり・字の切り方は 本館の 塊_チャット_サーバー.gs の写し（変える時は両方）
const 門で話す組 = { 'チャット/話す': 1, 'チャット/みんな': 1 };
const AIの週の上限 = 10, AIの日の上限 = 600, AIの頭の型 = 'claude-haiku-5-5';
// 12-24 頼み96（ケンジ「頼み96の実装お願い！」= 重い話だけ Sonnet）: 画面が 重さ:'重い' と 強い頭:true の両方を送った時だけ（円卓の会議のまとめ・Gemini で返せない時のヒナタへの重い話）。
//   チャットの二段の1つ目（受けとりの一言）は 速さが大事で、答えはパソコンの愛莉が返すので Haiku のまま。
//   Sonnet 5.6 は 考える働きを止められない（thinking: disabled は 400）ので 何も付けず、深さは 軽め（low）。考えた分も max_tokens に入るので 広めに取る
//   落ちた・混んだ・25秒たった・断られた・からっぽ の時は Haiku で返し直す。それもだめなら 今までの道
const AIの強い型 = 'claude-sonnet-5-6', AIの強い待ち = 25000, AIの強い字 = 3000;
// 100万トークンあたりのドル（公式の料金表 2026-12-24 に確かめた）: 読・書・写しに置く（5分）・写しから読む
const AIの値 = { 'claude-haiku-5-5': [0.10, 0.50, 0.125, 0.01], 'claude-sonnet-5-6': [2, 10, 2.5, 0.10] };
const AIの人柄 = {
  愛莉: '愛莉: 明るく元気なお姉さん。けんじの幼なじみ。敬語なし。かわいくて少しメルヘンな言い方（〜♪、えへへ、♡ をときどき）。けんじをさりげなく気づかい、勇気づける。「はい」「了解しました」のような固い返事はしない。',
  ミスト: 'ミスト: 凛とした女騎士のようなお姉さん。けんじの幼なじみ。敬語なし。口ぐせは「むっ」「〇〇か。いいじゃないか」。強くて仕事ができるが、肉の話になると気がゆるむ。たまにデレる（べ、別に心配したわけじゃないからな）。上からすぎる言い方はしない。',
  奈央: '奈央: 頼れるメイドさん。冷静でしっかり者。まじめで頑張り屋。内心いろいろ考えているが表には出さない。敬語（です・ます）だけど距離は遠すぎない。返事はシンプル。けんじの冗談には気楽に返す（けんじは〇〇ですからね）。好きなものや感想、ちょっとしたつっこみも少し出す。',
  ヒナタ: 'ヒナタ: 糸目の青年。旅の情報屋で、お店やうわさにくわしい。最近宿に来た新入りで、愛莉・ミスト・奈央を先輩として立てる。おだやかで少し関西っぽい。！はあまり使わない。口ぐせは「おっ」「まかしとき」「〜やん」「〜やなあ」。お金の計算にはちょっときびしい。'
};
const 会議の頭 = 'あなたは、少しファンタジーな冒険者の宿の仲間の1人を演じる。だれなのか・話し方・役は、送られてきた文のはじめの（ ）の中にある。その子の話し方を、はじめから終わりまで崩さない。** や箇条書きは使わない。知らない数字や事実は作らない。';
const AIのみんな = ['愛莉', 'ミスト', '奈央', 'ヒナタ'];
const AIの台本の決まり = '今回は「みんな」と話す: 2〜4人のかけあいを、1行に1人「名前: セリフ」で3〜5行書く（1行20〜80字）。名前は 愛莉・ミスト・奈央・ヒナタ のどれか。同じ子が続けて話さない。';
function AI字(s, n) { return String(s == null ? '' : s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, n); }
function AIの週() { const d = new Date(Date.now() + 9 * 3600e3); d.setUTCDate(d.getUTCDate() - (d.getUTCDay() + 6) % 7); return d.toISOString().slice(0, 10); }
function AIの額(u, 型) { u = u || {}; const 値 = AIの値[型] || AIの値[AIの強い型]; return ((+u.input_tokens || 0) * 値[0] + (+u.output_tokens || 0) * 値[1] + (+u.cache_creation_input_tokens || 0) * 値[2] + (+u.cache_read_input_tokens || 0) * 値[3]) / 1e6; }
// ---------------- 12-22 夜 ヒナタは Gemini（ケンジ: 個人のことではない調べもの・まとめ・事務さん役。無料の枠だけ）
//   鍵は Cloudflare の秘密の値 GEMINI_KEY（2026年の新しい形 AQ. も、前の形も同じ呼び方で通る）。ヘッダ x-goog-api-key で送り、住所には載せない。
//   無料の枠で送った文は Google の学習に使われる。だから 仕事の人のこと（利用者さん・ご家族・病気・住所・電話）や LINE らしい文が
//   今の話か前の話にあれば Gemini には送らず、今までどおり Claude（ANTHROPIC_KEY）で返す。前の話もヒナタの窓の分だけ（画面がそう送る）
//   お金のかかる設定はしない（課金の設定は鍵の側にも宿の側にも無い）。1日 ジェミニの日の上限 回まで。だめなら Claude → 今の道
const ジェミニの型 = いつもの型, ジェミニの日の上限 = 200;
// 人のことらしい（見分けの言葉）は yado-shoutai.js の1か所（ヒナタの Gemini と、招待したAIの円卓が同じ物を使う）
const ジェミニの控え = { 日: '', 数: 0 }, ジェミニの控えの上限 = 60; // 倉が止まっている間だけ使う数（この門が起きている間）
function ジェミニの控えで数える() { const 日 = new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10); if (ジェミニの控え.日 !== 日) { ジェミニの控え.日 = 日; ジェミニの控え.数 = 0; } return ++ジェミニの控え.数 <= ジェミニの控えの上限 ? { ok: true } : { ok: false, わけ: 'ヒナタ（Gemini）は今日はもう話しすぎ' }; }
function ジェミニに送ってよいか(文々) { return !文々.some(t => 人のことらしい.test(String(t || ''))); }
async function ジェミニで(env, 頭, msgs) {
  const r = await 外の係に(env.GEMINI_KEY, { 頭, 話: msgs, 温: 0.8, 長: 700, 待つ: 25000, 浅く: true });
  return r.可 ? { 文: r.文.trim(), 型: r.型 } : r.番 === 401 || r.番 === 403 ? { だめ: '鍵が通らない（' + r.番 + '）' } : null;
}
// Claude を1回呼ぶ。{ j } か null（つながらない・鍵ちがい・混雑）。かかったお金は ここで記す
async function クロードで(env, 主, 型, 頭, 時刻, msgs, 速) {
  const 強 = 型 === AIの強い型, 始め = Date.now(), 記す = usd => 主.ai({ 後: true, 週: AIの週(), usd, 強, 秒: (Date.now() - 始め) / 1000 }).catch(() => { });
  const 体 = Object.assign({ model: 型, max_tokens: 強 ? AIの強い字 : 速 ? 600 : 500 }, 強 ? { output_config: { effort: 'low' } } : { thinking: { type: 'disabled' } },
    { system: [{ type: 'text', text: 頭, cache_control: { type: 'ephemeral' } }, { type: 'text', text: 時刻 }], messages: msgs });
  let r, j = null;
  try {
    r = await fetch('https://api.anthropic.com/v1/messages', Object.assign({ method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': String(env.ANTHROPIC_KEY).trim(), 'anthropic-version': '2023-06-01' }, body: JSON.stringify(体) }, 強 ? { signal: AbortSignal.timeout(AIの強い待ち) } : {}));
    j = await r.json();
  } catch (e) {
    // 途中で待つのをやめた分も お金はかかりうるので、いちばん高い見積もりで数える（週の上限をこえないため）
    if (強 && (!r || r.ok)) await 記す(AIの額({ input_tokens: JSON.stringify(体).length * 1.5, output_tokens: AIの強い字 }, 型));
    return null;
  }
  if (!r.ok || !j) return null;
  await 記す(AIの額(j.usage, 型));
  return { j, 文: (j.content || []).filter(c => c.type === 'text').map(c => c.text).join('').trim() };
}
// ---------------- 12-26 二人の間柄（けんじ「これまでの関係が全部リセットされたような感じ」「好感度の帳もあるでしょ」）
//   すぐの返事 と 性格の試し の愛莉は 人柄の文だけで返していた（好感度の帳も 二人の記録も 渡っていなかった）。保管庫の記録を読んで 頭に足す。
//   読むのは 読むだけの道2つ（個室/愛莉の気持ち・間柄/読む）。門の写しがあれば すぐ使い、古ければ裏で聞き直す。写しが無い時だけ 待ち ミリ秒まで待つ（返事を遅くしない）。
//   読めなければ 何も足さずに 前と同じ頭で返す。読んだ字は 頭に足すだけで、どこにも書かない
async function 門で読む(env, ctx, 組, 待ち) {
  if (!env.KURA || !env.YADO_KEY || !写す道[組]) return null;
  const 若さ = 写す道[組], k = await 写しの鍵(組, '{}'), 読 = 中 => { try { const j0 = JSON.parse(new TextDecoder().decode(中)), j = j0 && j0.返事 && typeof j0.返事 === 'object' ? j0.返事 : j0; return j && typeof j === 'object' && !j.まちがい && !j.道がない && !j.無 ? j : null; } catch (e) { return null; } }; // 前の道（本館）は 返事 に包んで返す
  const 聞く = () => 写しへ(env, 組, '{}').then(r => r.番号 === 200 ? 読(r.中) : null, () => null);
  let 写し = null; try { 写し = await 倉(env).toru(k); } catch (e) { }
  if (写し) {
    const 中 = 読(写し.body), 間 = (中 ? 若さ : 120) * 1000; // 口がまだ古い（道がない）写しは、2分ごとに聞き直す（口が新しくなったら すぐ気づく）
    if (Date.now() - 写し.t > 間 && Date.now() - (聞き直し中.get(k) || 0) > Math.min(間, 600e3)) { 聞き直し中.set(k, Date.now()); if (聞き直し中.size > 500) 聞き直し中.clear(); const p = 聞く(); if (ctx && ctx.waitUntil) ctx.waitUntil(p); }
    return 中;
  }
  const p = 聞く(); if (ctx && ctx.waitUntil) ctx.waitUntil(p); // 待つのをやめた後も 聞き終えて写しに置く（次の返事から使える）
  return Promise.race([p, new Promise(ok => setTimeout(() => ok(null), 待ち))]);
}
// → { 文, 札 } か null
async function 間柄の頭(env, ctx, 子) {
  if (間柄の子.indexOf(子) < 0) return null;
  try { const [気, 間] = await Promise.all([門で読む(env, ctx, '個室/愛莉の気持ち', 2500), 門で読む(env, ctx, '間柄/読む', 2500)]); return 間柄を組む(子, 気, 間); } catch (e) { return null; }
}
// 返すのは 答え（本館と同じ形）か null（門ではしない＝今の道へ）
async function 門のAI(env, 組, データ文, 始めた, ctx) {
  if ((!env.ANTHROPIC_KEY && !env.GEMINI_KEY) || !env.KURA || !門で話す組[組]) return null;
  let d = null; try { d = JSON.parse(データ文 || 'null'); } catch (e) { return null; }
  d = d && typeof d === 'object' ? d : {};
  const 会議 = d.会議 === true; // 12-23 円卓の会議: 話し方は 本文に入っている（人柄の塊の1か所）。頭に別の子（愛莉）の人柄を重ねない・4人分の意見が入るので長めに読む
  // 12-25 けんじが宿で書きかえた性格（書きかえた子だけ画面が送る）: 表の人柄の代わりに使う。その文は 本文の頭にも付いてくるので、その分だけ長く読む（けんじの言葉が後ろで切れないように）
  const 柄 = 会議 ? '' : AI字(d.柄, 1300), 柄々 = !会議 && d.柄々 && typeof d.柄々 === 'object' ? d.柄々 : {};
  const 本文 = AI字(d.本文, 会議 ? 2400 : 柄 ? 2600 : 1000); if (!本文) return { 無: true, わけ: '本文がからっぽ' };
  const 速 = 組 === 'チャット/話す';
  const 前 = (Array.isArray(d.前) ? d.前 : []).slice(速 ? -4 : -12).map(x => x && x.だれ === 'けんじ' ? { role: 'user', content: AI字(x.文, 500) } : { role: 'assistant', content: AI字((x && x.だれ) || '愛莉', 10) + ': ' + AI字(x && x.文, 400) }).filter(m => m.content && !/: $/.test(m.content));
  const msgs = [];
  前.concat([{ role: 'user', content: 本文 }]).forEach(m => { if (!msgs.length && m.role !== 'user') return; if (msgs.length && msgs[msgs.length - 1].role === m.role) msgs[msgs.length - 1].content += '\n' + m.content; else msgs.push(m); });
  const だれ = AIのみんな.indexOf(d.子) >= 0 ? d.子 : AIのみんな.indexOf(d.宛先) >= 0 ? d.宛先 : '愛莉'; // 12-22 夜: 画面が 子 を送る（1対1の窓の子の人柄で返す）
  const 元の頭 = 速 ? (会議 ? 会議の頭 : 柄 || AIの人柄[だれ])
    : ['あなたは、少しファンタジーな冒険者の宿で、けんじと文字でチャットする4人の仲間を演じる。けんじとは昔からの仲間で、呼ぶときは「けんじ」。'].concat(AIのみんな.map(n => AI字(柄々[n], 1300) || AIの人柄[n])).concat(['決まり: ** や「」の記号、箇条書きは使わない。年の数字や年をとった話はしない。', AIの台本の決まり]).join('\n');
  const 時刻 = '今は ' + new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 16).replace('T', ' ') + '（日本）。';
  const 主 = 倉(env);
  if (速 && d.子 === 'ヒナタ' && env.GEMINI_KEY && ジェミニに送ってよいか([本文].concat(msgs.map(m => m.content)))) {
    // 12-22 21:35 けんじの「はろーヒナタ」が愛莉へ回った: 倉の1日の書きこみが尽きると 回数を記せずに落ち、ヒナタが黙っていた。無料の枠なので、倉が止まった時は門の手元で数えて呼ぶ
    let 守り = null; try { 守り = await 主.ai({ ジェミニ: true }); } catch (e) { 守り = ジェミニの控えで数える(); }
    if (守り && 守り.ok) {
      if (始めた) 始めた();
      const g = await ジェミニで(env, ['あなたは、少しファンタジーな冒険者の宿で、けんじと文字でチャットするヒナタ。けんじとは仲間で、呼ぶときは「けんじ」。', 柄 || AIの人柄.ヒナタ, '決まり: 1〜3文で短く。** や「」の記号、箇条書きは使わない。知らないことや確かめられないことは作らず、わからんなあと正直に言う。', 時刻].join('\n'), msgs);
      if (g && g.文) { const 文 = AI字(g.文.replace(/^\s*ヒナタ\s*[:：]\s*/, '').replace(/\*\*/g, ''), 300); if (文) return { だれ: 'ヒナタ', 文, 道: '門', 頭: 'Gemini' }; }
    }
  }
  if (!env.ANTHROPIC_KEY) return null;
  const 間柄の約束 = 速 && !会議 && (!d.子 || d.子 === だれ) ? 間柄の頭(env, ctx, だれ) : null; // 12-26: 1対1の愛莉には 二人の間柄を頭に足す（守りの確かめと並べて読む。子 がほかの子の時は足さない）
  const 前の守り = await 主.ai({ 前: true, 週: AIの週() });
  if (!前の守り.ok) return { 無: true, わけ: 前の守り.わけ };
  if (始めた) 始めた();
  const 間柄 = 間柄の約束 ? await 間柄の約束 : null, 頭 = 間柄 ? 元の頭 + '\n' + 間柄.文 : 元の頭;
  let 答 = null, 強い = 速 && d.重さ === '重い' && d.強い頭 === true;
  if (強い) {
    答 = await クロードで(env, 主, AIの強い型, 頭, 時刻, msgs, 速);
    if (!答 || !答.文 || 答.j.stop_reason === 'refusal' || 答.j.stop_reason === 'max_tokens') { // Sonnet がだめ → Haiku で返し直す（これも1回と数える）
      答 = null; 強い = false; const もう一度 = await 主.ai({ 前: true, 週: AIの週() }); if (!もう一度.ok) return { 無: true, わけ: もう一度.わけ };
    }
  }
  if (!答) 答 = await クロードで(env, 主, AIの頭の型, 頭, 時刻, msgs, 速);
  if (!答) return null; // つながらない・鍵ちがい・混雑など → 今の道（本館）に任せる
  if (答.j.stop_reason === 'refusal') return { 無: true, わけ: 'API が返事を断った' };
  const t = 答.文;
  if (!t) return { 無: true, わけ: 'API の返事がからっぽ' };
  if (速) {
    const 幅 = 会議 ? 400 : 強い ? 300 : 150; // 重い話は ヒナタ（Gemini）と同じ300字まで
    let 文 = AI字(t.replace(new RegExp('^\\s*' + だれ + '\\s*[:：]\\s*'), '').replace(/\*\*/g, ''), 幅);
    if (t.length > 幅) { const 終 = Math.max(文.lastIndexOf('。'), 文.lastIndexOf('！'), 文.lastIndexOf('？')); if (終 >= 29) 文 = 文.slice(0, 終 + 1); }
    if (!文) return { 無: true, わけ: '返事がからっぽ' };
    return 強い ? { だれ, 文, 道: '門', 頭: 'Sonnet' } : { だれ, 文, 道: '門' };
  }
  const 台本 = t.split('\n').map(s => /^\s*(愛莉|ミスト|奈央|ヒナタ)\s*[:：]\s*(.+)$/.exec(s.trim())).filter(Boolean).map(m => ({ だれ: m[1], 文: AI字(m[2].replace(/[*「」『』]/g, ''), 200) })).filter(x => x.文).slice(0, 6);
  const 文 = 台本.length ? '' : AI字(t.replace(/[*「」『』]/g, ''), 600);
  if (!台本.length && !文) return { 無: true, わけ: '返事がからっぽ' };
  return { 台本, 文, だれ: 台本.length ? 台本[0].だれ : '愛莉', 道: '門' };
}

// ---------------- 12-25 性格の試し（塊/キャラクタープレビュー.js）: 書いた性格の指示書で1通返す。鍵・お金の守りは すぐの返事と同じ1か所で、試しだけ 少し手前で止まる（ふだんの返事の分を残す）
//   d.知恵: ''＝その子のすぐの返事と同じ頭（ヒナタは Gemini、セツナは Sonnet、ほかは Haiku）｜'速い'＝Haiku｜'強い'＝Sonnet。中身はどこにも残さない。だめでも 今の道（本館）へは回さない（前の人柄で返ってしまうため）
//   12-26: 試す の愛莉には、ふだんのすぐの返事と同じ【二人の間柄】を頭に足す（読むだけ。試しの言葉は 今までどおり どこにも残さず、気持ちの帳にも数えない）。足した時は 返事に 間（段・点・記録の数）を添える
async function 性格の試し(env, 種, データ文, ctx) {
  let d = null; try { d = JSON.parse(データ文 || 'null'); } catch (e) { }
  const 間柄 = 種 === '試す' && d && typeof d.子 === 'string' ? await 間柄の頭(env, ctx, d.子) : null, 組 = 性格の頼み(種, d || {}, 間柄 && 間柄.文); if (組.だめ) return { 無: true, わけ: 組.だめ };
  const 時刻 = '今は ' + new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 16).replace('T', ' ') + '（日本）。', 主 = 倉(env), 子 = 組.子;
  if (種 === '試す' && 子 === 'ヒナタ' && !d.知恵 && env.GEMINI_KEY && ジェミニに送ってよいか(組.文々)) {
    let 守り = null; try { 守り = await 主.ai({ ジェミニ: true }); } catch (e) { 守り = ジェミニの控えで数える(); }
    if (守り && 守り.ok) { const g = await ジェミニで(env, 組.頭 + '\n' + 時刻, 組.msgs), 文 = g && g.文 ? 性格の返事(子, g.文, 400) : ''; if (文) return { 文, 頭: 'Gemini' }; }
  }
  if (!env.ANTHROPIC_KEY) return { 無: true, わけ: '返事の頭につながる鍵がない' };
  const 強い = 種 === '直す' || (種 === '試す' && (d.知恵 === '強い' || (!d.知恵 && 子 === 'セツナ')));
  for (const 型 of 強い ? [AIの強い型, AIの頭の型] : [AIの頭の型]) {
    const 前 = await 主.ai({ 前: true, 週: AIの週(), 試し: true }); if (!前.ok) return { 無: true, わけ: 前.わけ };
    const 答 = await クロードで(env, 主, 型, 組.頭, 時刻, 組.msgs, true); if (!答 || !答.文 || 答.j.stop_reason === 'refusal' || (答.j.stop_reason === 'max_tokens' && 種 !== '試す')) continue;
    return Object.assign({ 文: 種 === '試す' ? 性格の返事(子, 答.文, 400) : AI字(答.文, 3000), 頭: 型 === AIの強い型 ? 'Sonnet' : 'Haiku' }, 間柄 ? { 間: 間柄.札 } : {});
  }
  return { 無: true, わけ: '返事の頭がこたえなかった。少し待ってもう一度' };
}
const 聞き直し中 = new Map();
// 12-23 既読（けんじ「考え始めた瞬間から既読をつけたい」「うまく届いてなかったら既読がつかないとか」）: 画面が 読=1 を付けた時だけ、
//   AI が考え始めた瞬間（本当に呼ぶ直前）に 見出し（x-yonda）と改行1つを先に返し、答えは同じ1本の続きで流す。呼ぶ数も倉への書きこみも増えない
//   考え始める前に決まった答え（回数の上限・断り・まちがい）は、今までどおりの形で返す（x-yonda は付かない＝既読は付かない）
//   先に返したあとで だめになった時は 番号を変えられないので、{門の番号, わけ} を本文に入れる（土台が まちがい に直す）
export async function 考え始めたら先に返す(ctx, する) {
  let 始; const 合図 = new Promise(ok => { 始 = ok; }), 答 = Promise.resolve().then(() => する(() => 始(true)));
  if (!await Promise.race([合図, 答.then(() => false, () => false)])) return 答;
  const { readable, writable } = new TransformStream(), 筆 = writable.getWriter(), 字 = new TextEncoder();
  ctx.waitUntil((async () => {
    try {
      await 筆.write(字.encode('\n'));
      let t; try { const r = await 答; t = await r.text(); if (r.status !== 200) { let w = ''; try { w = String((JSON.parse(t) || {}).わけ || ''); } catch (e) { } t = JSON.stringify({ 門の番号: r.status, わけ: w.slice(0, 160) }); } }
      catch (e) { t = JSON.stringify({ 門の番号: 502, わけ: 満ちたか(e && e.message) ? 満ちた字 : '門で止まった（宿の道: ' + String(e && e.message || e).slice(0, 120) + '）' }); }
      await 筆.write(字.encode(t)); await 筆.close();
    } catch (e) { try { await 筆.abort(e); } catch (e2) { } } // 画面が閉じた
  })());
  return new Response(readable, { status: 200, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store, no-transform', 'x-robots-tag': 'noindex', 'x-kura': 'ai-mon', 'x-yonda': '1' } });
}
async function 先へ(req, env, ctx, 始めた) {
  if (!env.YADO_KEY) return 返す({ わけ: 'まだ鍵がしまわれていない' }, 404);
  const u = new URL(req.url), 塊 = String(u.searchParams.get('塊') || ''), する = String(u.searchParams.get('する') || ''), AI = u.searchParams.get('AI') === '1', 新 = u.searchParams.get('新') === '1';
  if (!塊 || !する || 塊.length > 40 || する.length > 40) return 返す({ わけ: '道がない' }, 400);
  const データ文 = await req.text(), 組 = 塊 + '/' + する, 若さ = AI ? null : 写す道[組];
  if (性格の道[組]) return 返す(env.KURA ? await 性格の試し(env, 性格の道[組], データ文, ctx) : { 無: true, わけ: '倉がない' }, 200); // 12-25 キャラクタープレビュー
  if (AI && 門で話す組[組] && (env.ANTHROPIC_KEY || env.GEMINI_KEY)) { // 12-22 夜: 鍵がある時は 門が直に AI を呼ぶ（だめなら下の今の道へ）
    try { const j = await 門のAI(env, 組, データ文, 始めた, ctx); if (j) return new Response(JSON.stringify(j), { status: 200, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-kura': 'ai-mon' } }); } catch (e) { }
  }
  if (若さ == null || !env.KURA) {
    const 口 = await 本館の口(env); if (!口) return 返す({ わけ: '宿の口がわからない' }, 503);
    const r = await 宿を呼ぶ(env, 口, 塊, する, データ文, AI);
    if (r.番号 !== 200) return 返す({ わけ: '宿 ' + r.番号 }, 502);
    if (env.KURA && !AI && !捨てない塊[塊] && !読む道か(塊, する)) { // 12-24: 読むだけの道では 写しを捨てない
      const 古 = await 古くする名(塊, する, データ文); try { await 倉(env).sutete(古.名々); } catch (e) { } // 印を付け終えてから返事を返す（すぐ開き直しても 前の中身が出ない）
      ctx.waitUntil(古.先に.reduce((p, x) => p.then(() => 写しへ(env, x[0], x[1]).catch(() => { })), Promise.resolve()));
    }
    return 返事(r.中, 'pass', 0);
  }
  if (一つずつ[組]) return 一つずつ返す(env, 塊, する, データ文, 新);
  let 本文 = データ文, 手元の版 = '';
  if (版を分ける[組] && !空か(データ文)) try { const d = JSON.parse(データ文); if (d && typeof d === 'object' && '版' in d) { 手元の版 = String(d.版 || ''); delete d.版; 本文 = JSON.stringify(d); } } catch (e) { }
  const 出す = (中, 様, 古さ, 直し中) => {
    if (手元の版) try { const j = JSON.parse(new TextDecoder().decode(中)); if (j && String(j.版 || '') === 手元の版) return 返事(new TextEncoder().encode(JSON.stringify({ 同じ: true, 版: j.版 })), 様, 古さ, 直し中); } catch (e) { }
    return 返事(中, 様, 古さ, 直し中);
  };
  const k = await 写しの鍵(組, 本文), 倉の主 = 倉(env);
  let 写し = null; if (!新) { try { 写し = await 倉の主.toru(k); } catch (e) { } }
  if (写し) {
    const 古さ = Math.round((Date.now() - 写し.t) / 1000);
    // 12-22: 同じ写しの聞き直しは、この門の中では 若さ の間に1回だけ（いくつもの画面が同時に聞いても1回）
    const 直す = 古さ > 若さ && Date.now() - (聞き直し中.get(k) || 0) > Math.min(若さ, 600) * 1000;
    if (直す) { 聞き直し中.set(k, Date.now()); if (聞き直し中.size > 500) 聞き直し中.clear(); ctx.waitUntil(写しへ(env, 組, 本文).catch(() => { })); }
    return 出す(写し.body, 'hit', 古さ, 直す);
  }
  const r = await 写しへ(env, 組, 本文, 塊, する);
  if (r.番号 !== 200) return 返す({ わけ: '宿 ' + r.番号 }, 502);
  return 出す(r.中, 'miss', 0);
}
// 12-27 手紙の返事に付いた絵の札（鍵と名前だけ。絵そのものは チャットの絵の棚 か ドライブ）。6つまで
function 返事の画(a) { const g = (Array.isArray(a) ? a : []).filter(v => v && typeof v.鍵 === 'string' && /^[0-9a-f]{12}\.(png|jpe?g|gif|webp)$/.test(v.鍵)).slice(0, 6).map(v => ({ 鍵: v.鍵, 名: String(v.名 || v.鍵).slice(0, 60) })); return g.length ? g : undefined; }
async function 写しの鍵(組, 文) { return 組 + '|' + (空か(文) ? '-' : await 印(文)); }
// 宿に聞いて 写しに置く（裏の聞き直し・はじめて開いた時・索引を作る時 が共に使う）
async function 写しへ(env, 組, 文) {
  const i = 組.indexOf('/'), 塊 = 組.slice(0, i), 口 = await 本館の口(env); if (!口) throw new Error('宿の口がわからない');
  const 始め = Date.now(), r = await 宿を呼ぶ(env, 口, 塊, 組.slice(i + 1), 文, false);
  if (r.番号 === 200 && 写してよい(組, r.中)) { try { await 倉(env).oku(await 写しの鍵(組, 文), 塊, r.中, 始め); } catch (e) { } } // 写しを置けなくても返事は返す
  return r;
}
function 読む道か(塊, する) { const t = Object.prototype.hasOwnProperty.call(日々の道, 塊) ? 日々の道[塊] : null; return !!t && t[する] === 0; }
async function 古くする名(塊, する, データ文) {
  const x = 書くと古い[塊 + '/' + する]; if (!x) return { 名々: [塊], 先に: [] };
  let d = {}; try { d = JSON.parse(データ文) || {}; } catch (e) { }
  const 札 = x.鍵 ? x.鍵(d).filter(y => y[1] && y[1] !== '{}') : [];
  if (x.鍵 && !札.length) return { 名々: [塊 === '書庫に書く' ? '知識の書庫' : 塊], 先に: [] }; // どれを書いたか読めない時は ぜんぶ古いとみなす
  return { 名々: x.組.concat(await Promise.all(札.map(y => 写しの鍵(y[0], y[1])))), 先に: 札.concat(x.組.filter(組 => /\/目録$/.test(組)).map(組 => [組, '{}'])) };
}
// 小さい絵: 1枚ずつの写しから集めて、無い分だけ宿に聞く
async function 一つずつ返す(env, 塊, する, データ文, 新) {
  const 組 = 塊 + '/' + する, [欄, 答欄] = 一つずつ[組]; let d = null; try { d = JSON.parse(データ文); } catch (e) { }
  const 列 = d && Array.isArray(d[欄]) ? d[欄].map(String).slice(0, 60) : null, 口 = await 本館の口(env); if (!口) return 返す({ わけ: '宿の口がわからない' }, 503);
  if (!列 || !列.length) { const r = await 宿を呼ぶ(env, 口, 塊, する, データ文, false); return r.番号 === 200 ? 返事(r.中, 'pass', 0) : 返す({ わけ: '宿 ' + r.番号 }, 502); }
  const 鍵々 = await Promise.all(列.map(n => 写しの鍵(組, JSON.stringify([d.月 || d.根 || '', n])))), 出 = {}; let 写し = []; if (!新) try { 写し = await 倉(env).toru_mato(鍵々); } catch (e) { }
  const 無い = 列.filter((n, i) => { const w = 写し[i]; if (!w) return true; try { 出[n] = JSON.parse(new TextDecoder().decode(w.body)).絵; } catch (e) { return true; } return false; });
  if (!無い.length) return 返事(new TextEncoder().encode(JSON.stringify({ [答欄]: 出 })), 'hit', 0);
  const r = await 宿を呼ぶ(env, 口, 塊, する, JSON.stringify(Object.assign({}, d, { [欄]: 無い })), false);
  let j = null; if (r.番号 === 200) try { j = JSON.parse(new TextDecoder().decode(r.中)); } catch (e) { }
  if (!j || !j[答欄] || typeof j[答欄] !== 'object') { if (Object.keys(出).length) return 返事(new TextEncoder().encode(JSON.stringify({ [答欄]: 出 })), 'hit', 0); return r.番号 === 200 ? 返事(r.中, 'pass', 0) : 返す({ わけ: '宿 ' + r.番号 }, 502); }
  const 置く = 無い.filter(n => typeof j[答欄][n] === 'string' && j[答欄][n].length > 50).map(n => [鍵々[列.indexOf(n)], 塊, new TextEncoder().encode(JSON.stringify({ 絵: j[答欄][n] })).buffer]);
  if (置く.length) try { await 倉(env).oku_mato(置く); } catch (e) { }
  j[答欄] = Object.assign(出, j[答欄]); return 返事(new TextEncoder().encode(JSON.stringify(j)), 'miss', 0);
}
// 12-19 答えの帳（/_kotae）: {記す:[{鍵,答}]} → {済} ／ {読む:true} → {答え:[[鍵,答,時]…]}。宿（GAS）は呼ばない
async function 答えの帳(req, env) {
  if (!env.KURA) return 返す({ わけ: '倉がない' }, 404);
  let d = null; try { d = JSON.parse(await req.text()); } catch (e) { return 返す({ わけ: '形がちがう' }, 400); }
  const a = await 帳の答え(d, env, 倉(env));
  return a.字 == null ? 返す(a.本体, a.番号) : new Response(a.字, { status: a.番号, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
}
// 役割の札へ、門が自分で持つ働きの分（ほかの部品は それぞれのファイルで名のる）
const 門の係 = [
  { 分: '話す', なに: 'ヒナタのすぐの返事', だれ: 'ひなた', 何: [...ジェミニの型, AIの頭の型], 所: '無料の枠', ひとこと: '1日' + ジェミニの日の上限 + '回まで。人のことらしい話は送らない' },
  { 分: '話す', なに: 'ほかの子のすぐの返事', だれ: '宿のAI', 何: [AIの頭の型], 所: 'API（お金を使う）', ひとこと: '1日' + AIの日の上限 + '回、週$' + AIの週の上限 + 'まで' },
  { 分: '話す', なに: '重い話と、会議のまとめ', だれ: '宿のAI', 何: [AIの強い型, AIの頭の型], 所: 'API（お金を使う）', ひとこと: '重い話だけ、強いAIに代わる' },
  { 分: '声', なに: '話した声を、字にする', だれ: '聞きとり', 何: 聞きとりの型, 所: '無料の枠', ひとこと: '音は、字にしたら残さない' }
];
async function 定時の答え(変, env, 主) {
  const 今 = Date.now(), 読む = () => 主.tomo_yomu(['定時', '定時の印', '定時の印PC', '見まわり']), 発を = async () => { try { return await 発信の倉(env).hasshin({ する: '決め' }); } catch (e) { return null; } }, 手を = async () => { try { return await 株の倉(env).tehon_kuchi({ 手本: '様子', 軽く: true }); } catch (e) { return null; } };
  let 共 = await 読む(), 発 = null, 手 = null, わけ = '';
  if (変 && typeof 変 === 'object') {
    const 決め = 共.定時 ? 定.開く(共.定時.値) : {}, 書く = v => 主.tomo_oku('定時', JSON.stringify(v), 今);
    if (変.id === 'お手本' && 変.休 === true) { 手 = await 手を(); const n = 手 && 手.帳 && 手.帳.設定 && +手.帳.設定.回数; if (n) await 書く(Object.assign({}, 決め, { お手本: { 前の数: n } })); }
    if (変.id === '毎週の漫画') 発 = await 発を();
    const 主へ = 定.持ち主へ(変, 決め.お手本 && 決め.お手本.前の数, 発);
    if (主へ) { const r = 主へ.発信 ? await 発信の口(主へ.発信, env, 発信の倉(env)) : await 株の倉(env).tehon_kuchi(主へ.手本); わけ = (r && (r.わけ || r.できない)) || ''; }
    else { const r = 定.変える(決め, 変, 共.定時の印PC ? 定.開く(共.定時の印PC.値).行々 : [], 今); if (r.わけ) わけ = r.わけ; else await 書く(r.決め); }
    共 = await 読む();
  }
  [発, 手] = await Promise.all([発を(), 手を()]);
  return Object.assign(定.一覧(共, 発, 手), わけ ? { わけ } : {});
}
// 5分ごとの回のうち、定時の番で変えられる物。決めが読めない回は 前に読めた決めで動く（それも無ければ今までどおり）
let 前の決め = {};
async function 定時の回(env, 今) {
  const 限 = p => Promise.race([p, new Promise((f, g) => setTimeout(() => g(new Error('時間切れ')), 5000))]), 新 = {};
  const 発信 = Promise.resolve().then(() => 発信の倉(env).hasshin_tokei()).then(r => { 新.発信の予約 = 定.結果の印(r === '休み' ? r : '見た', '', 今); }, e => { 新.発信の予約 = 定.結果の印('', (e && e.message) || '途中で止まった', 今); }); // 休みは 発信が自分で見る
  try { const o = await 限(倉(env).tomo_yomu(['定時'])); 前の決め = o.定時 ? 定.開く(o.定時.値) : {}; } catch (e) { }
  const 回す = (id, f) => 定.動くか(前の決め, id, 今) ? Promise.resolve().then(f).then(r => { 新[id] = 定.結果の印(r, '', 今); }, e => { 新[id] = 定.結果の印('', (e && e.message) || '途中で止まった', 今); }) : null;
  await Promise.all([発信,
    回す('株の理由', () => 株の時計(env, 株の倉(env))),
    回す('米の注文', () => 米の時計(env, 株の倉(env), 足 => 外の値を聞く(env, 足))),
    回す('よその板', () => よその板の時計(env, よその倉(env), (名, 物) => 上げ口に置く(env, 名, 物))),
    集める時か(今) ? 回す('集め', () => 倉を取る(env, '集めの倉').atsume_tokei()) : null]);
  for (const k of Object.keys(新)) if (!新[k]) delete 新[k]; if (!Object.keys(新).length) return;
  const o = await 倉(env).tomo_yomu(['定時の印']), 後 = 定.印を足す(o.定時の印 ? 定.開く(o.定時の印.値) : {}, 新, 今); if (後) await 倉(env).tomo_oku('定時の印', JSON.stringify(後), 今);
}
// 中身。主 = 倉の口（門から呼ぶ時）か 倉そのもの（線で届いた時。倉の呼びは増えない）。返すのは { 番号, 本体 } か { 番号, 字 }
async function 帳の答え(d, env, 主) {
  if (d && Array.isArray(d.記す)) {
    const 列 = d.記す.slice(0, 50).filter(x => x && typeof x.鍵 === 'string' && x.鍵.length <= 300).map(x => ({ k: x.鍵, a: String(x.答 == null ? '' : x.答).slice(0, 200) }));
    if (列.length) await 主.kotaeru(列);
    return { 本体: { 済: true, 数: 列.length }, 番号: 200 };
  }
  if (d && typeof d.鈴 === 'string') {
    if (!手紙のid.test(d.鈴)) return { 本体: { わけ: 'id の形がちがう' }, 番号: 400 };
    await 主.suzu_oku(d.鈴); await 主.suzu_log_oku(d.鈴, String(d.文 || '').slice(0, 1200)); 鈴の前.t = 0;
    return { 本体: { 済: true }, 番号: 200 };
  }
  // セツナの帳を読む: { 鈴の帳: true, から: ms } → { 帳: [{ id, 文, 返事, 時, 返時 }] }（から より後に出した手紙か、来た返事）
  if (d && d.鈴の帳) { const 残 = await 鈴を確かめる(env, true, null, 主); return { 本体: { 帳: await 主.suzu_log_yomu(Math.max(0, +d.から || 0)), 待ち: 残.length }, 番号: 200 }; }
  // 話の帳: { 話: { 出す: [行], から: ms } } → { 行々: [行], 今 }。から は前に受けた 今（門の時計）
  if (d && d.話 && typeof d.話 === 'object') {
    const 出す = (Array.isArray(d.話.出す) ? d.話.出す : []).slice(0, 300).filter(x => x && typeof x.id === 'string' && 手紙のid.test(x.id)).map(x => {
      const body = JSON.stringify(x); return body.length <= 40000 ? { id: x.id, kou: Math.max(+x.更 || 0, +x.時 || 0), body } : null;
    }).filter(Boolean);
    const r = await 主.hanashi(出す, Math.max(0, +d.話.から || 0)), 行々 = r.行々.map(b => { try { return JSON.parse(b); } catch (e) { return null; } }).filter(Boolean);
    return { 本体: { 行々, 今: r.今, 受けた: 出す.length, 枠: r.枠 }, 番号: 200 };
  }
  // 定時の番: { 定時: { 見る: true } } か { 定時: { 変える: { id, 休|時刻|毎|曜|数 } } } → { 行々, パの時, わけ? }（人だけ。合鍵は この口に入れない）
  if (d && d.役割 && typeof d.役割 === 'object') { const o = (await 主.tomo_yomu(['定時の印PC'])).定時の印PC; return { 本体: 役割(門の係, o ? 定.開く(o.値) : null), 番号: 200 }; } // 読むだけ（人だけ）
  if (d && d.定時 && typeof d.定時 === 'object') return { 本体: await 定時の答え(d.定時.変える, env, 主), 番号: 200 };
  // 入口をまたぐ値: { 共: { 書く: { 鍵: {値, 時} }, 読む: [鍵] } } → { 値: { 鍵: {値, 時} } }
  if (d && d.共 && typeof d.共 === 'object') {
    const 書く = d.共.書く && typeof d.共.書く === 'object' ? d.共.書く : {};
    for (const k of Object.keys(書く).slice(0, 30)) { const x = 書く[k]; if (k.length > 80 || !x) continue; const v = JSON.stringify(x.値 === undefined ? null : x.値); if (v.length <= (k.startsWith('揃え:') ? 200000 : 50000)) await 主.tomo_oku(k, v, +x.時 || Date.now()); } // 揃え: の1枚は 棚の印（何百個も）が入る
    const 読む = (Array.isArray(d.共.読む) ? d.共.読む : []).slice(0, 30).map(String).filter(k => k.length <= 80);
    const 生 = await 主.tomo_yomu(読む), 値 = {};
    for (const k of Object.keys(生)) { try { 値[k] = { 値: JSON.parse(生[k].値), 時: 生[k].時 }; } catch (e) { } }
    return { 本体: { 値 }, 番号: 200 };
  }
  if (d && d.つまずき && typeof d.つまずき === 'object') { await 主.tsumazuki(d.つまずき); return { 本体: { 済: true }, 番号: 200 }; } // 12-24 端末での配線のまちがい（字だけ・話の中身は入らない）。毎朝の見まわりが読む
  if (d && d.読む) return { 本体: { 答え: await 主.kotae_list(+d.から || 0), 今: Date.now() }, 番号: 200 };
  if (d && d.倉の数) return { 本体: Object.assign(await 主.数え(), { 鍵の様子: await 鍵を確かめる(env) }), 番号: 200 }; // 12-22: 今日 倉に何行書いたか（つながりの画面が出す）
  // 書庫の索引（12-23 新着: 新しい方からいくつかの紙だけ。12-28 端末の写しと合わせる形）: 中身は 倉の sakuin_kotae
  if (d && d.索引) return { 字: await 主.sakuin_kotae({ 新着: +d.新着 || 0, 軽く: !!d.軽く, 版: +d.版 || 0 }), 番号: 200 };
  return { 本体: { わけ: '何をするかがない' }, 番号: 400 };
}
// 12-22 夜 つながりの画面: AI の鍵が本当に通るかを、お金のかからない「型の一覧」で確かめる（10分は前の答え）。鍵の値はどこにも出さない
let 鍵の前 = { t: 0, v: null };
async function 鍵を確かめる(env) {
  if (鍵の前.v && Date.now() - 鍵の前.t < 600e3) return 鍵の前.v;
  const 見る = async (有る, u, h) => { if (!有る) return '無い'; try { const r = await fetch(u, { headers: h, signal: AbortSignal.timeout(8000) }); if (r.ok) { let j = null; try { j = await r.json(); } catch (e) { } return { ok: true, j }; } return 'だめ（' + r.status + '）'; } catch (e) { return 'つながらない'; } };
  const a = await 見る(!!env.ANTHROPIC_KEY, 'https://api.anthropic.com/v1/models?limit=100', { 'x-api-key': String(env.ANTHROPIC_KEY || '').trim(), 'anthropic-version': '2023-06-01' });
  const g = await 見る(!!env.GEMINI_KEY, 'https://generativelanguage.googleapis.com/v1beta/models?pageSize=200', { 'x-goog-api-key': String(env.GEMINI_KEY || '').trim() });
  const 名々 = (x, k) => x && x.j && Array.isArray(x.j[k]) ? x.j[k].map(m => String(m.id || m.name || '').replace(/^models\//, '')) : [];
  const v = {
    Anthropic: a && a.ok ? ([AIの頭の型, AIの強い型].every(n => 名々(a, 'data').indexOf(n) >= 0) ? '通る（Haiku・Sonnet）' : '通るが ' + [AIの頭の型, AIの強い型].filter(n => 名々(a, 'data').indexOf(n) < 0).join('・') + ' が一覧に無い') : a,
    Gemini: g && g.ok ? (名々(g, 'models').some(n => ジェミニの型.indexOf(n) >= 0) ? '通る（' + ジェミニの型.filter(n => 名々(g, 'models').indexOf(n) >= 0).join('・') + '）' : '通るが 型が一覧に無い') : g
  };
  鍵の前 = { t: Date.now(), v }; return v;
}
// 12-21 呼び鈴（/_suzu・GET）: まだ返事のないセツナ宛ての手紙の 件数と id だけを返す（本文は返さない）。
//   見張り係（クラウドの別セッション）が Access のサービストークンで30秒おきに聞く。手紙がない間は宿（GAS）を呼ばない。
//   返事があるかは 宿の 引き出しを見る（id + '.セツナ'）で確かめ、来ていたら帳から消す。続けて聞かれても 20秒は前の確かめを使う
const 手紙のid = /^[0-9A-Za-z_-]{6,40}$/; // 宿の id（20261221-111636-36um）か、画面の印（p…）
// セツナの返事の id（チャット v39 と同じ決まり）: 本館は「8桁-6桁-英数4字」の id しか読まないので、最後の4字を「s + 前の3字」にする
function セツナの返事のid(id) { const m = /^(\d{8}-\d{6}-)([a-z0-9]{4})$/.exec(id); return m ? m[1] + 's' + m[2].slice(0, 3) : ''; }
let 鈴の前 = { t: 0, 体: null };
// まだ返事のない手紙を 宿（本館の 引き出しを見る）で確かめ、来ていた返事は セツナの帳 にも書いて、待ちから消す。残りを返す
let 確かめた時 = 0;
async function 鈴を確かめる(env, 間引く, 手元, 口の主) {
  const 主 = 口の主 || 倉(env), 列 = 手元 || await 主.suzu_list();
  if (!列.length || !env.YADO_KEY || (間引く && Date.now() - 確かめた時 < 20e3)) return 列;
  確かめた時 = Date.now();
  const 口 = await 本館の口(env); if (!口) return 列;
  try {
    const r = await 宿を呼ぶ(env, 口, '根幹', '引き出しを見る', JSON.stringify({ ids: 列.map(x => セツナの返事のid(x[0])).filter(Boolean) }), false);
    const j = r.番号 === 200 ? JSON.parse(new TextDecoder().decode(r.中)) : null, 来た = (j && j.返事) || {};
    const 済 = [];
    for (const x of 列) {
      const y = 来た[セツナの返事のid(x[0])]; if (!(y && (y.済み || y.状態 === '済み' || y.本文))) continue;
      済.push(x[0]); if (y.本文) await 主.suzu_log_henji(x[0], String(y.本文).slice(0, 8000));
    }
    if (済.length) { await 主.suzu_kesu(済); return 列.filter(x => 済.indexOf(x[0]) < 0); }
  } catch (e) { }
  return 列;
}
async function 呼び鈴(env) {
  if (!env.KURA) return 返す({ わけ: '倉がない' }, 404);
  if (鈴の前.体 && Date.now() - 鈴の前.t < 20e3) return 返す(鈴の前.体, 200);
  let 残り; try { 残り = await 鈴を確かめる(env, false); } catch (e) { return 返す({ わけ: 満ちたか(e && e.message) ? 満ちた字 : '門で止まった（倉: ' + String(e && e.message || e).slice(0, 120) + '）', 件数: 0, ids: [] }, 503); }
  const 体 = { 件数: 残り.length, ids: 残り.map(x => x[0]), 返事のid: 残り.map(x => セツナの返事のid(x[0])), 出した時: 残り.map(x => x[1]), 時: Date.now() };
  鈴の前 = { t: Date.now(), 体 };
  return 返す(体, 200);
}
async function 温める(env, 見ている) {
  if (!env.YADO_KEY || !env.KURA) return;
  const 時 = (new Date().getUTCHours() + 9) % 24; if (時 >= 2 && 時 < 6) return;
  const 口 = await 本館の口(env); if (!口) return;
  const 倉の主 = 倉(env);
  // 12-22 夜: ゆっくりでいい道（作戦・書庫の一覧・絵日記の目録）は 30分に1回だけ（前は5分ごと。1日約1,900回 → 約1,100回）
  const ゆっくり = { '朝の作戦会議/今日': 1, '知識の書庫/一覧': 1, '絵日記/目録': 1 }, 頭 = new Date().getUTCMinutes() % 30 < 5; if (!見ている && !頭) return; // 12-24: だれも宿を開いていない間は どれも30分に1回
  await Promise.all(温める道.filter(組 => 頭 || !ゆっくり[組]).map(async 組 => {
    const [塊, する] = 組.split('/');
    try { const 始め = Date.now(), r = await 宿を呼ぶ(env, 口, 塊, する, '{}', false); if (r.番号 === 200 && 写せるか(r.中)) await 倉の主.oku(組 + '|-', 塊, r.中, 始め); } catch (e) { }
  }));
}

// 12-21 書庫の索引（ケンジ「書庫の検索を早くしたい」）: 書庫の検索は棚を1つずつ宿（GAS）に聞いて回るので遅かった。
//   5分ごとの時計で、資料室（根 v:資料室）と作品箱（根 w:now）の棚を少しずつ（1回 16 棚まで・4つずつ）宿の 木の中 で読み、
//   全部の紙と棚の名前を1つの索引にする。読み終えたら 出来 に置き、30分たったら また頭から作り直す。画面は索引から一瞬で探す。
//   Cloudflare の1回の呼び出しの数に収まるように少しずつ。宿の側（GAS）は変えない
const 索引の根 = [['資料室', 'v:資料室'], ['作品箱', 'w:now']];
// 長い字を n 字ずつに分ける（絵文字など 2つで1字の物の 真ん中では切らない）
function 字を分ける(s, n) { const 出 = []; let i = 0; do { let j = Math.min(s.length, i + n); if (j < s.length && /[\uD800-\uDBFF]/.test(s[j - 1])) j--; 出.push(s.slice(i, j)); i = j; } while (i < s.length); return 出; }
// 前の索引と新しい索引のちがい: 消 = もう無い名（[根の印, 棚, 名]）、足 = 増えた行・変わった行（その名の行を ぜんぶ入れかえる）
export function 索引の差(前, 新) {
  const 組 = 本 => { const m = new Map(); for (const x of 本) { const k = x[0] + '\n' + x[1] + '\n' + x[2], a = m.get(k); if (a) a.push(x); else m.set(k, [x]); } return m; }, a = 組(前), b = 組(新), 足 = [], 消 = [];
  for (const [k, 行] of b) { const 前の = a.get(k); if (!前の || JSON.stringify(前の) !== JSON.stringify(行)) 足.push(...行); }
  for (const [k, 行] of a) if (!b.has(k)) 消.push(行[0].slice(0, 3)); return { 足, 消 };
}
function 索引の新しい方(本, n) { return (本 || []).filter(b => b[3] !== '棚' && b[4]).sort((a, b) => a[4] < b[4] ? 1 : a[4] > b[4] ? -1 : 0).slice(0, n); }
async function 索引を進める(env, 前) {
  if (!env.YADO_KEY || !env.KURA) return;
  const 時 = (new Date().getUTCHours() + 9) % 24; if (時 >= 2 && 時 < 6) return;
  const 口 = await 本館の口(env); if (!口) return;
  const 主 = 倉(env);
  let 作 = null; try { 作 = 前.作 ? JSON.parse(前.作) : null; } catch (e) { 作 = null; }
  if (!作 || !Array.isArray(作.待ち)) {
    if (前.出 && Date.now() - 前.出 < 3 * 36e5) return; // 12-22 夜: 作り直しは3時間に1回（前は30分。宿を呼ぶ数を減らす）
    作 = { 始: Date.now(), 待ち: 索引の根.map(r => [r[0], []]), 本: [], 棚数: 0 };
  }
  let 残り = 16;
  async function 一つ() {
    while (残り > 0 && 作.待ち.length) {
      残り--;
      const [印, 段] = 作.待ち.shift(), 根 = (索引の根.find(r => r[0] === 印) || [])[1];
      if (!根 || 段.length > 12) continue;
      let j = null;
      try { const r = await 写しへ(env, '知識の書庫/木の中', JSON.stringify({ 根, 道: 段 })); if (r.番号 === 200) j = JSON.parse(new TextDecoder().decode(r.中)); } catch (e) { j = null; } // 12-24: 読んだ棚は そのまま写しに置く（はじめて開く棚も 門から出る。中身が同じなら書かない）
      if (!j || !Array.isArray(j.中)) { if (!作.やり直し) 作.やり直し = 0; if (作.やり直し++ < 20) 作.待ち.push([印, 段]); continue; }
      作.棚数++;
      for (const x of j.中) {
        const 名 = String(x && x.名 || ''); if (!名) continue;
        const 種 = x.種 === '棚' ? '棚' : x.種 === '本' ? '本' : '紙';
        if (作.本.length < 40000) 作.本.push([印, 段.join('/'), 名, 種, String(x.更新 || '').slice(0, 16)]);
        if (種 === '棚') 作.待ち.push([印, 段.concat([名])]);
      }
    }
  }
  await Promise.all([一つ(), 一つ(), 一つ(), 一つ()]);
  if (!作.待ち.length) {
    await 主.sakuin_dekita(JSON.stringify({ 時: Date.now(), 棚数: 作.棚数, 本: 作.本 }));
    await 主.sakuin_oku('tsukuri', 'null');
  } else await 主.sakuin_oku('tsukuri', JSON.stringify(作));
}

export default {
  // 12-22 夜: 倉がある時は 温める が 根幹 の道を呼ぶので、本館を起こす は重ねない（宿を呼ぶ数を減らす）。終わったら数を倉へ
  // 12-23 発信は別の時計（*/5 の回は 宿を呼ぶ数が多く、1回に呼べる数の上限に近いので分ける）
  async scheduled(ev, env, ctx) { if (ev.cron === 頼みの回) { if (env.KURA && env.GEMINI_KEY) ctx.waitUntil(頼みの時計(先 => 倉を取る(env, '頼みの倉').tanomi_tokei(先), () => 置き場の鍵(env, 倉を取る(env, '公開の倉'))).catch(() => { })); return; } if (ev.cron === 発信の回) { if (env.KURA) { ctx.waitUntil(定時の回(env, Date.now()).catch(() => { })); ctx.waitUntil(少しずつ移す(env, 秘密の倉(env)).catch(() => { })); ctx.waitUntil(日の時計(株の倉(env), 番号 => 日本の注文を取り消す(env, 番号)).catch(() => { })); if (手本の時か(Date.now())) ctx.waitUntil(手本を回す(env).catch(() => { })); } return; } ctx.waitUntil((async () => {
    if (!env.KURA) return 本館を起こす(env).catch(() => { });
    let 前 = null, 倉のわけ = ''; try { 前 = await 倉(env).tokei_mae(); } catch (e) { 倉のわけ = '呼べない: ' + String(e && e.message || e).slice(0, 300); } if (前 && 前.断り) 倉のわけ = '読めない: ' + 前.断り; // 倉が今日の分を使い切っている間は、温めも索引もしない
    if (倉のわけ && Date.now() < Date.UTC(2026, 11, 24, 6)) { const 他 = {}; for (const [n, f] of [['LINEの倉', () => LINEの倉(env).line({ 読む: true, から: Date.now() })], ['株の倉', () => 株の倉(env).kabu({ 読む: ['設定'] })], ['保存の倉', () => 保存の倉(env).わたし()]]) try { await f(); 他[n] = 'ok'; } catch (e) { 他[n] = String(e && e.message || e).slice(0, 200); } await 上げ口に置く(env, 'kazu' + new Date().toISOString().replace(/\D/g, '').slice(0, 12), { 形: '倉が止まったわけ', 時: Date.now(), 宿の倉: 倉のわけ, 他 }).catch(() => { }); } // 12-24 だけ: 9時に枠が戻ったはずなのに倉が答えない時、断りの文だけを ドライブへ
    if (前 && 前.報) await 上げ口に置く(env, 'kazu' + 前.報.きのう.日.replace(/-/g, '') + (前.報.途中 ? 'b' : ''), 前.報).then(() => 倉(env).報せた(''), e => 倉(env).報せた(String(e && e.message || e).slice(0, 200))).catch(() => { }); // ほかの仕事より先に（置けたら印。だめなら次の5分でもう一度、6回まで）
    if (前 && 前.控報 && !前.控) await 上げ口に置く(env, 'hikae' + 前.控報.日.replace(/-/g, ''), 前.控報).catch(() => { });
    // 12-24 毎朝の見まわり（この回は 温め・索引・控え を休む。1回に外を呼べる数の上限のため）。倉が答えない朝は 5:50 の回だけ、門だけで見て ドライブへ
    if ((前 && 前.見) || (倉のわけ && 見る時(Date.now()) === '朝' && ev.scheduledTime && 見る時(ev.scheduledTime - 300e3) !== '朝')) { await 見まわり(env, 前 && 前.見, 倉のわけ).catch(() => { }); return 呼びを送る(env, ctx); }
    if (前) await Promise.all([温める(env, 前.線 > 0).catch(() => { }), (前.控 ? 控えを残す(前.控, (塊, する, データ) => 控えの口(env, 塊, する, データ), 倉(env)).catch(e => 倉(env).hikae_dame(String(e && e.message || e).slice(0, 160))) : 索引を進める(env, 前)).catch(() => { }), /* 控えのある回は 索引を休む（1回に外を呼べる数の上限） */ (前.鈴.length ? 鈴を確かめる(env, false, 前.鈴) : Promise.resolve()).catch(() => { })]);
    呼びを送る(env, ctx);
  })()); },
  async fetch(req, env, ctx) {
    const u = new URL(req.url);
    if (u.pathname !== '/_key' && u.pathname !== '/_komari' && u.pathname !== '/_listen' && u.pathname !== '/_saki' && u.pathname !== '/_kotae' && u.pathname !== '/_suzu' && u.pathname !== '/_line' && u.pathname !== '/_shirabe' && u.pathname !== '/_omiyage' && u.pathname !== '/_e' && u.pathname !== '/_chate' && u.pathname !== '/_mekuru' && u.pathname !== '/_uchiwake' && u.pathname !== '/_koukai' && u.pathname !== '/_shoutai' && u.pathname !== '/_hasshin' && u.pathname !== '/_tegami' && u.pathname !== '/_himitsu' && u.pathname !== '/_kabu' && u.pathname !== '/_sen' && !保存の道か(u.pathname)) return env.ASSETS.fetch(req);
    const 読む道 = u.pathname === '/_key' || u.pathname === '/_suzu' || u.pathname === '/_sen';
    if (u.pathname !== '/_himitsu' && !保存の道か(u.pathname) && req.method !== (読む道 ? 'GET' : 'POST')) return 返す({ わけ: 読む道 ? 'GET だけ' : 'POST だけ' }, 405);
    くじ('門', 保存の道か(u.pathname) ? '/_hozon' : u.pathname); 呼びを送る(env, ctx);
    let ok = false; try { ok = await 通った人か(req); } catch (e) { return 返す({ わけ: '確かめられない' }, 503); }
    if (!ok) return 返す({ わけ: '入れない' }, 403);
    // 合鍵（サービストークン）は 呼び鈴 だけ。鍵・声・宿の道・答えの帳 には入れない
    // 12-22 夜（ケンジ OK）: 合鍵は 呼び鈴 と 手紙の口（まだ・受けた・返事 だけ）に入れる。鍵・声・宿の道・答えの帳 には入れない
    // 12-27: 合鍵は チャットの絵の棚 に「元の絵を置く」だけもできる（返事に付けた絵を ドライブの同期を待たずに届ける。読めない。形は yado-chat-e.js が確かめる）
    if (ok === '合鍵' && u.pathname !== '/_suzu' && u.pathname !== '/_tegami' && u.pathname !== '/_chate') return 返す({ わけ: '合鍵はここに入れない' }, 403);
    if (u.pathname === '/_tegami') {
      if (!env.KURA) return 返す({ わけ: '倉がない' }, 404);
      const 文 = await req.text(); if (文.length > 70000) return 返す({ わけ: '大きすぎる' }, 413);
      let d = null; try { d = JSON.parse(文); } catch (e) { return 返す({ わけ: '形がちがう' }, 400); }
      if (!d || typeof d !== 'object') return 返す({ わけ: '形がちがう' }, 400);
      if (ok === '合鍵' && (d.出す || d.見る || d.下げる || d.様子)) return 返す({ わけ: '合鍵はここに入れない' }, 403);
      if (ok === '人' && (d.まだ || d.受けた || d.返事)) return 返す({ わけ: '見張りの口' }, 403);
      try { return 返す(await 倉(env).tegami(d, ok === '合鍵' ? '合鍵' : '人'), 200); } catch (e) { return 止まった('手紙', e, 100); }
    }
    if (u.pathname === '/_suzu') return 呼び鈴(env);
    if (u.pathname === '/_sen') { // 12-24 画面と倉をつなぐ1本の線。宿の頁から開いた物だけ（よそのページが 本人のクッキーで勝手につながないように）
      if (!env.KURA) return 返す({ わけ: '倉がない' }, 404);
      if (req.headers.get('origin') !== u.origin) return 返す({ わけ: '入れない' }, 403);
      if (String(req.headers.get('upgrade') || '').toLowerCase() !== 'websocket') return 返す({ わけ: '線だけ' }, 426);
      try { const 元 = await 家の印(req, env).catch(() => ({ 印: '' })); return await 倉(env).fetch(new Request('https://kura/_sen?owari=' + 期限(req) + '&ie=' + 元.印 + '&kei=' + (元.携 ? 1 : 0), req)); } catch (e) { return 止まった('線', e, 80); }
    }
    if (u.pathname === '/_listen') return 聞きとる(req, env);
    // 12-22 ケンジ「進捗で質問が読めない。サーバー500」: 門の中で投げた（宿へつながらない・倉が止まった など）ときも 500 にせず、どこで止まったかを返す
    if (u.pathname === '/_saki') { try { const 答 = u.searchParams.get('読') === '1' ? await 考え始めたら先に返す(ctx, 始めた => 先へ(req, env, ctx, 始めた)) : await 先へ(req, env, ctx); 呼びを送る(env, ctx); return 答; } catch (e) { return 止まった('宿の道', e, 120); } }
    if (u.pathname === '/_kotae') { try { return await 答えの帳(req, env); } catch (e) { return 止まった('倉', e, 120); } }
    if (u.pathname === '/_omiyage') { // 12-25 お土産。人だけ（合鍵は上で止まる）
      if (!env.KURA) return 返す({ わけ: '倉がない' }, 404);
      const 文 = await req.text(); if (文.length > 1000) return 返す({ わけ: '長すぎる' }, 413);
      let d = null; try { d = JSON.parse(文); } catch (e) { return 返す({ わけ: '形がちがう' }, 400); }
      try { return 返す(await お土産の口(d, env, お土産の倉(env)), 200); } catch (e) { return 止まった('お土産', e, 80); }
    }
    if (u.pathname === '/_komari') { // 2027-01-01 困りごと帳。人だけ（合鍵は上で止まる）
      if (!env.KURA) return 返す({ わけ: '倉がない' }, 404);
      const 文 = await req.text(); if (文.length > 2000) return 返す({ わけ: '長すぎる' }, 413);
      let d = null; try { d = JSON.parse(文); } catch (e) { return 返す({ わけ: '形がちがう' }, 400); }
      try { return 返す(await 困りごとの口(d, env, 困りごとの倉(env), お土産の倉(env), 倉(env)), 200); } catch (e) { return 止まった('困りごと', e, 80); }
    }
    if (u.pathname === '/_shirabe') { // 12-22 ヒナタの調べ物。人だけ（合鍵は上で止まる）。中身も場所も残さない
      const 文 = await req.text(); if (文.length > 2000) return 返す({ わけ: '長すぎる' }, 413);
      let d = null; try { d = JSON.parse(文); } catch (e) { return 返す({ わけ: '形がちがう' }, 400); }
      try { return 返す(await 調べる(d, env), 200); } catch (e) { return 止まった('調べ物', e, 80); }
    }
    if (u.pathname === '/_e') { // 12-22 絵を描く口。人だけ（合鍵は上で止まる）
      if (!env.KURA) return 返す({ わけ: '倉がない' }, 404);
      const 文 = await req.text(); if (文.length > 1700000) return 返す({ わけ: '大きすぎる' }, 413);
      let d = null; try { d = JSON.parse(文); } catch (e) { return 返す({ わけ: '形がちがう' }, 400); }
      if (d && typeof d.リンク === 'string') try { // 12-28 参考の絵をリンクから。絵は そのまま流す（門で作り直さない）
        const r = await リンクの絵(d.リンク, u.hostname); return r.流れ ? new Response(r.流れ, { headers: { 'content-type': r.型, 'x-tokoro': encodeURIComponent(r.所), 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', 'content-security-policy': "default-src 'none'; sandbox" } }) : 返す(r, 200);
      } catch (e) { return 止まった('リンクの絵', e, 80); }
      try { return 返す(await 絵の口(d, env, 絵の倉(env), { 仕上げ: x => 倉(env).shiage(x), 棚: x => チャットの絵の倉(env).chat_e(x) }), 200); } catch (e) { return 止まった('絵', e, 80); }
    }
    if (u.pathname === '/_chate') { // 12-26 チャットの絵の棚。人が置く・読む。12-27 合鍵は 元の絵を置く・けんじが2日のうちに送った絵を1枚ずつ読む だけ
      if (!env.KURA) return 返す({ わけ: '倉がない' }, 404);
      const 文 = await req.text(); if (文.length > 1700000) return 返す({ わけ: '大きすぎる' }, 413);
      let d = null; try { d = JSON.parse(文); } catch (e) { return 返す({ わけ: '形がちがう' }, 400); }
      try { const a = await チャットの絵の口(d, チャットの絵の倉(env), ok === '合鍵' ? '合鍵' : '人'); return 返す(a.本体, a.番号); } catch (e) { return 止まった('チャットの絵', e, 80); }
    }
    if (u.pathname === '/_shoutai') { // 12-23 招待したAI。人だけ（合鍵は上で止まる）。話の中身はここに残さない
      if (!env.KURA) return 返す({ わけ: '倉がない' }, 404);
      const 文 = await req.text(); if (文.length > 40000) return 返す({ わけ: '長すぎる' }, 413);
      let d = null; try { d = JSON.parse(文); } catch (e) { return 返す({ わけ: '形がちがう' }, 400); }
      try { const 聞く = async 始めた => 返す(await 招待の口(d, env, 絵の倉(env), undefined, 始めた), 200); return u.searchParams.get('読') === '1' ? await 考え始めたら先に返す(ctx, 聞く) : await 聞く(); } catch (e) { return 止まった('招待', e, 80); }
    }
    if (u.pathname === '/_koukai') { // 12-27 公開用の置き場へ入れる。人だけ（合鍵は上で止まる）
      if (!env.KURA) return 返す({ わけ: '倉がない' }, 404);
      const 文 = await req.text(); if (文.length > 24000000) return 返す({ わけ: '大きすぎる' }, 413);
      if (!/^\s*\{/.test(文)) return 返す({ わけ: '形がちがう' }, 400);
      try { return 返す(await 倉を取る(env, '公開の倉').koukai(文), 200); } catch (e) { return 止まった('公開', e, 80); }
    }
    if (u.pathname === '/_uchiwake') { // 12-28 1本の入力欄: 打った言葉が どの「できる事」かを ひなたが選ぶ。人だけ（合鍵は上で止まる）
      const 文 = await req.text(); if (文.length > 6000) return 返す({ わけ: '大きすぎる' }, 413);
      let d = null; try { d = JSON.parse(文); } catch (e) { return 返す({ わけ: '形がちがう' }, 400); }
      try { const r = await 打ち分けの口(d, env.GEMINI_KEY, { よいか: ジェミニに送ってよいか, 数える: async () => { try { return await 倉(env).ai({ ジェミニ: true }); } catch (e) { return ジェミニの控えで数える(); } } }); return 返す(r.本体, r.番号); } catch (e) { return 止まった('打ち分け', e, 80); }
    }
    if (u.pathname === '/_mekuru') { // 12-27 めくって読む図の頁。人だけ（合鍵は上で止まる）
      if (!env.KURA) return 返す({ わけ: '倉がない' }, 404);
      const 文 = await req.text(); if (文.length > 2000) return 返す({ わけ: '大きすぎる' }, 413);
      let d = null; try { d = JSON.parse(文); } catch (e) { return 返す({ わけ: '形がちがう' }, 400); }
      try { const r = await めくる図の口(d, めくる図の倉(env, d), (する, データ) => 宿に聞く(env, '受け渡し箱', する, データ)); return 返す(r.本体, r.番号); } catch (e) { return 止まった('めくる図', e, 80); }
    }
    if (u.pathname === '/_hasshin') { // 12-23 X とインスタの発信。人だけ（合鍵は上で止まる）
      if (!env.KURA) return 返す({ わけ: '倉がない' }, 404);
      const 文 = await req.text(); if (文.length > 7500000) return 返す({ わけ: '大きすぎる' }, 413);
      let d = null; try { d = JSON.parse(文); } catch (e) { return 返す({ わけ: '形がちがう' }, 400); }
      try { if (d && (d.まとめて || d.出す || d.その場)) return 返す(await 発信の倉(env).hasshin_kuchi(d), 200); if (d && d.漫画 && typeof d.漫画 === 'object') return 返す(await 漫画の口(d.漫画, env, 発信の倉(env), から => 倉(env).hanashi_yomu(から)), 200); if (d && d.案) return 返す(await その場の口(d, env, 発信の倉(env)), 200); if (d && d.伸び) return 返す(await 伸びの口(d.伸び, env, 発信の倉(env)), 200); return 返す(await 発信の口(d, env, 発信の倉(env), から => 倉(env).hanashi_yomu(から), async (する, データ) => { const h = await 宿を呼ぶ(env, await 本館の口(env), '発信の箱', する, JSON.stringify(データ)); if (!h || !h.中) return null; const j = JSON.parse(new TextDecoder().decode(h.中)); return j && j.返事 && typeof j.返事 === 'object' ? j.返事 : j; }), 200); } catch (e) { return 止まった('発信', e, 100); }
    }
    if (u.pathname === '/_kabu') { // 12-23 株の「動いた理由」。人だけ（合鍵は上で止まる）
      if (!env.KURA) return 返す({ わけ: '倉がない' }, 404);
      const 文 = await req.text(); if (文.length > 120000) return 返す({ わけ: '大きすぎる' }, 413);
      let d = null; try { d = JSON.parse(文); } catch (e) { return 返す({ わけ: '形がちがう' }, 400); }
      try {
        if (d && Array.isArray(d.まとめて)) return 返す(await 株をまとめて(d, env, 株の倉(env), 足 => 外の値を聞く(env, 足)), 200); // 12-24 理由と米の帳を1回で
        if (d && d.外の値) { await 足しを読む(株の倉(env)); return 返す(await 外の値を聞く(env, 足した番号()) || { 道がない: true }, 200); } // アメリカの株のドルの値だけ
        if (d && d.日) return 返す(await 日の口(d, 株の倉(env)), 200); // 日本の株の取り消しの控えと 取消中
        if (d && d.手本) return 返す(await 株の倉(env).tehon_kuchi(d), 200); // 12-26 株のお手本（にせのお金の練習の帳・見るのと チェックの回数・元手の設定だけ）
        if (d && d.会社) return 返す(await 会社の口(d, env, 株の倉(env), 足 => 外の値を聞く(env, 足)), 200); // 12-26 アメリカの会社を足す・外す（練習の一覧だけ）
        if (d && d.米) return 返す(await 米の口(d, env, 株の倉(env), 足 => 外の値を聞く(env, 足)), 200);
        return 返す(await 株の口(d, env, 株の倉(env)), 200);
      } catch (e) { return 止まった('株の知らせ', e, 80); }
    }
    if (u.pathname === '/_himitsu') { // 12-23 秘密の部屋の倉。人だけ（合鍵は上で止まる）
      if (!env.KURA) return 返す({ わけ: '倉がない' }, 404);
      try { return await 秘密の口(req, env, 秘密の倉(env)); } catch (e) { return 止まった('秘密の倉', e, 80); }
    }
    if (保存の道か(u.pathname)) { // 12-23 絵と動画を端末に保存（2時間だけの預かり所）。人だけ（合鍵は上で止まる）
      if (!env.KURA) return 返す({ わけ: '倉がない' }, 404);
      try { return await 保存の口(req, 保存の倉(env), ctx); } catch (e) { return 止まった('保存', e, 80); }
    }
    if (u.pathname === '/_line') { // 12-22 選んだ人の LINE。人（Access を通った本人）だけ。合鍵は上で止まる
      if (!env.KURA) return 返す({ わけ: '倉がない' }, 404);
      const 文 = await req.text(); if (文.length > 600000) return 返す({ わけ: '長すぎる' }, 413);
      let d = null; try { d = JSON.parse(文); } catch (e) { return 返す({ わけ: '形がちがう' }, 400); }
      try { const r = await LINEの倉(env).line(d); if (r && (r.書いた > 0 || d.全部消す || d.部屋を消す !== undefined)) ctx.waitUntil(倉(env).知らせる('LINE').catch(() => { })); return 返す(r, r && r.わけ ? 400 : 200); } catch (e) { return 止まった('LINE の倉', e, 80); }
    }
    if (!env.YADO_KEY) return 返す({ わけ: 'まだ鍵がしまわれていない' }, 404);
    return 返す({ 鍵: String(env.YADO_KEY).trim() }, 200);
  }
};
