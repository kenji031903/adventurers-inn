// 公開の束へ入れる門（yado-koukai.js・/_koukai）の試し（12-27 セツナ）
//   使い方: node chat-koe/試し/公開の門の試し.js
// ・GitHub は にせ物（ここの中だけ）。本物の置き場・鍵・サイトには触らない。ページも言葉も ここで作った物
const fs = require('fs'), os = require('os'), path = require('path'), 作 = require('crypto'), { pathToFileURL } = require('url'), 根 = path.resolve(__dirname, '..', '..');
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + String(JSON.stringify(補 === undefined ? '' : 補)).slice(0, 700))); };
const 印 = u => 作.createHash('sha1').update('blob ' + u.length + '\0').update(u).digest('hex'), 鍵 = 'github_pat_' + 'A1b2'.repeat(20);
const 決 = { 棚: 'deru', 住所: 'https://mise.example', 名前: '試しの店', 頁: { 'index.html': { 名: '表', 住: '/', 絵: '/ogp/a.png' }, 'nakama/index.html': { 名: '仲間', 住: '/nakama/', 絵: '/ogp/b.png' } }, 見せない: [['ひみつの名', 'ひみつ|himitsu'], ['値段', '[0-9,]{3,}\\s*円']], 知っている先: ['www.w3.org', 'x.com/mise'] };
const 頁 = (中, 題) => '<!DOCTYPE html>\n<html><head>\n<!-- ひみつの覚え書き -->\n<title>' + (題 || '店') + '</title>\n<meta name="claude:search" content="ひみつ">\n<meta name="description" content="説明">\n</head><body>' + 中 + '</body></html>';
function 置き場を作る(他) { // にせの GitHub
  const 物 = { '見張り.json': Buffer.from(JSON.stringify(決)), 'site/index.html': Buffer.from('よそ'), 'deru/icon.svg': Buffer.from('<svg>'), 'deru/index.html': Buffer.from('古い'), 'deru/nakama/index.html': Buffer.from('古い'), 'deru/img/a.webp': Buffer.from('RIFFa'), 'deru/mihon/x/index.html': Buffer.from('x') };
  const G = Object.assign({ 物, 塊: {}, 木: {}, 先: 'c0', 記録: [], 見える: [{ full_name: 'dare/hako', private: true, default_branch: 'main' }], 書ける: true, 出てる: false, ぶつかる: 0, 文々: [] }, 他);
  G.fetch = async (u, o = {}) => {
    const x = new URL(u), 方 = o.method || 'GET', 体 = o.body ? JSON.parse(o.body) : null, 返 = (s, j) => ({ ok: s < 300, status: s, headers: { get: k => k.toLowerCase() === 'github-authentication-token-expiration' ? G.期限 || null : null }, json: async () => j }); G.記録.push(方 + ' ' + x.host + x.pathname);
    if (x.host === 'mise.example') return { status: G.出てる ? 200 : 404 }; if (x.host !== 'api.github.com') throw new Error('知らない所 ' + u); if (o.headers.authorization !== 'Bearer ' + 鍵) return 返(401, {});
    if (x.pathname === '/user/repos') return 返(200, G.見える); const p = x.pathname.replace('/repos/dare/hako/git/', '');
    if (p === 'ref/heads/main') return 返(200, { object: { sha: G.先 } }); if (/^trees\//.test(p)) return 返(200, { tree: Object.keys(G.物).map(k => ({ path: k, type: 'blob', sha: 印(G.物[k]) })) });
    if (/^blobs\//.test(p)) { const k = Object.keys(G.物).find(k => 印(G.物[k]) === p.slice(6)); return 返(200, { content: G.物[k].toString('base64') }); }
    if (!G.書ける) return 返(403, {}); if (p === 'blobs') { const b = Buffer.from(体.content, 体.encoding === 'base64' ? 'base64' : 'utf8'); G.塊[印(b)] = b; return 返(201, { sha: 印(b) }); }
    if (p === 'trees') { G.木.t = 体.tree; return 返(201, { sha: 't' }); } if (p === 'commits') { G.文々.push(体.message); return 返(201, { sha: 'c' + G.文々.length }); }
    if (p === 'refs/heads/main') { if (G.ぶつかる-- > 0) return 返(422, {}); if (体.force) throw new Error('むりに上書きしている'); for (const t of G.木.t) G.物[t.path] = t.sha ? G.塊[t.sha] : Buffer.from(t.content); G.先 = 体.sha; return 返(200, {}); }
    return 返(404, {});
  }; return G;
}
(async () => {
  const 仮 = fs.mkdtempSync(path.join(os.tmpdir(), 'koukai-')); fs.writeFileSync(path.join(仮, 'package.json'), '{"type":"module"}'); for (const f of fs.readdirSync(根)) if (/^yado-.*\.js$/.test(f) && f !== 'yado-gate.js') fs.copyFileSync(path.join(根, f), path.join(仮, f));
  const K = await import(pathToFileURL(path.join(仮, 'yado-koukai.js')).href); fs.rmSync(仮, { recursive: true, force: true });
  // ---- 束にする
  const ある = new Set(['icon.svg', 'img/a.webp', 'mihon/x/index.html', 'nakama/index.html', 'index.html']), 束 = (中, 道 = 'index.html', 絵) => K.束にする([{ 道, 文: 頁(中) }], 決, ある, 絵);
  let r = 束('<a href="nakama/index.html">仲間</a><img src="img/a.webp"><script>const f="mihon/x/index.html"</script><a href="https://x.com/mise/status/1">X</a>'); 見る('束: よい頁は 0か所', !r.困.length && !r.無い.length, r);
  見る('束: 覚え書きは落ち、外で見える札が付き、行き先は外の形に', !/ひみつ|claude:/.test(r.出['index.html']) && /canonical" href="https:\/\/mise\.example\/"/.test(r.出['index.html']) && /og:image" content="https:\/\/mise\.example\/ogp\/a\.png"/.test(r.出['index.html']) && /href="nakama\/"/.test(r.出['index.html']), r.出);
  for (const [名, 中] of [['そのまま', 'ひみつだよ'], ['札で切れた字', 'ひ<b>み</b>つ'], ['符号の字', '&#x3072;みつ'], ['台本の中の符号', '<script>a="\\u3072みつ"</script>'], ['全角の字', 'ｈｉｍｉｔｓｕ'], ['見えない字をはさむ', 'ひ\u200bみつ'], ['値段', '<b>5,000</b>円']]) { r = 束(中); 見る('見はり: ' + 名 + ' を見つける', r.困.length >= 1, r.困); }
  r = 束('<a href="https://shiranai.example/x">x</a>'); 見る('見はり: 知らない行き先', r.困.some(k => k.何 === '知らない行き先'), r.困); r = 束('<a href="https://x.com/dareka">x</a>'); 見る('見はり: 同じ家の よその人の所も 止める', r.困.length === 1, r.困);
  r = 束('<img src="img/nai.webp"><a href="nai/index.html">a</a><img src="../soto.webp">'); 見る('見はり: 無い絵・開けない頁・外に出る道', r.無い.join() === 'img/nai.webp' && r.困.length === 2, r); r = 束('<section data-絵="../img/a.webp ../img/b.webp"></section><img src="img/oki-a1-1.webp">', 'nakama/index.html'); 見る('見はり: 1つ下の頁は そこから数える', r.無い.sort().join() === 'img/b.webp,nakama/img/oki-a1-1.webp', r.無い);
  r = 束('<img src="img/oki-a1-1.webp">', 'index.html', [{ 道: 'img/oki-a1-1.webp', u8: new Uint8Array(Buffer.from('RIFF....WEBPEXIF....')) }]); 見る('見はり: 足す絵に 撮った時の覚え書きがあれば止める', r.困.length === 1 && !r.無い.length, r);
  // ---- 門の口
  const { DatabaseSync } = require('node:sqlite'), 新倉 = () => { const db = new DatabaseSync(':memory:'), 覚え = {}, sql = { exec(q, ...a) { const s = db.prepare(q), r = /^\s*SELECT/i.test(q) ? s.all(...a) : (s.run(...a), []); return { toArray: () => r }; } }; return { koukai: async d => K.公開の帳(sql, d, 覚え) }; }, env = { YADO_KEY: 'tameshi-no-kagi-dake-0000' };
  const 元fetch = globalThis.fetch; let G = 置き場を作る(), 倉 = 新倉(); globalThis.fetch = (...a) => G.fetch(...a); const 呼 = d => K.公開の口(d, env, 倉), よい = [{ 道: 'index.html', 文: 頁('<p>新しい</p><img src="img/a.webp">') }, { 道: 'nakama/index.html', 文: 頁('<p>仲間</p>', '仲間') }];
  r = await 呼({ 見る: { 頁: よい } }); 見る('鍵が無い: 無いとだけ言う', r.鍵 === false && !G.記録.length, r); r = await 呼({ 鍵: 'abc' }); 見る('鍵: 形のちがう物は断る', /形/.test(r.わけ) && !G.記録.length, r);
  G = 置き場を作る({ 見える: [{ full_name: 'a/a', private: true }, { full_name: 'a/b', private: true }] }); r = await 呼({ 鍵 }); 見る('鍵: 広すぎる物は断る', /広すぎる/.test(r.わけ), r); G = 置き場を作る({ 見える: [{ full_name: 'kenji031903/adventurers-inn', private: true }, { full_name: 'dare/hako', private: true, default_branch: 'main' }] }); r = await 呼({ 鍵 }); 見る('鍵: 宿の置き場が いっしょに見える鍵は通る（非公開にしたあと）。ページを入れる先は 今までどおり', r.済 && r.鍵 && G.記録.every(x => !/adventurers-inn/.test(x)), [r, G.記録]); await 呼({ 鍵: '' }); G = 置き場を作る({ 書ける: false }); r = await 呼({ 鍵 }); 見る('鍵: 書けない物は断る', /Read and write/.test(r.わけ), r); 見る('鍵: 断った物は しまわない', (await 呼({ 様子: true })).鍵 === false);
  G = 置き場を作る(); r = await 呼({ 鍵 }); 見る('鍵: よい物は しまう', r.鍵 === true, r); 見る('鍵: 倉の中は 暗号', !JSON.stringify(await 倉.koukai({ する: '読む' })).includes('A1b2A1b2')); 見る('鍵: 返事に 鍵も置き場の名も出ない', !/github_pat|dare/.test(JSON.stringify([r, await 呼({ 様子: true })])));
  見る('期限: GitHub の書き方2つを読む・ほかは無しに', K.期限を読む('2027-12-20 03:04:05 UTC') === Date.UTC(2027, 11, 20, 3, 4, 5) && K.期限を読む('2027-12-20 12:04:05 +0900') === Date.UTC(2027, 11, 20, 3, 4, 5) && K.期限を読む('') === null && K.期限を読む('そのうち') === null);
  r = await 呼({ つながり: true }); 見る('つながり: 期限なしの鍵', r.通る && r.期限 === null && Date.now() - r.時 < 5000, r); G.期限 = '2027-12-20 03:04:05 UTC'; G.記録.length = 0; r = await 呼({ つながり: true }); 見る('つながり: 通る・期限・最後に通った時。読むだけで1回・鍵も置き場の名も出ない', r.通る && r.期限 === Date.UTC(2027, 11, 20, 3, 4, 5) && G.記録.join() === 'GET api.github.com/repos/dare/hako/git/ref/heads/main' && !/github_pat|dare/.test(JSON.stringify(r)), [r, G.記録]);
  { const 前 = G.fetch; G.fetch = async () => ({ ok: false, status: 401, headers: { get: () => null }, json: async () => ({}) }); r = await 呼({ つながり: true }); 見る('つながり: 切れたら わけと 最後に通った時', r.鍵 && !r.通る && /切れて/.test(r.わけ) && r.前に通った > 0, r); G.fetch = 前; }
  r = await 呼({ 見る: { 頁: よい } }); 見る('見る: 変わった頁が2つ・0か所・外にはまだ', r.変.length === 2 && !r.困.length && r.出てる === false, r); 見る('見る: だけでは 何も書かない', !G.文々.length && G.先 === 'c0');
  r = await 呼({ 入れる: { 頁: [{ 道: 'index.html', 文: 頁('ひみつ') }] } }); 見る('入れる: 見せない言葉があれば 入れない', r.止めた && !G.文々.length, r); r = await 呼({ 入れる: { 頁: [{ 道: 'site/index.html', 文: 頁('x') }] } }).catch(e => ({ 投: e.message })); 見る('入れる: 決めた頁のほかには 書けない', !G.文々.length && !!(r.わけ || r.投), r);
  G.ぶつかる = 1; r = await 呼({ 入れる: { 頁: よい } }); 見る('入れる: ほかの直しと重なったら 取り直して入れる', r.入れた === 2 && /新しい/.test(G.物['deru/index.html'].toString()), r); 見る('入れる: 棚の外は 変わらない', G.物['site/index.html'].toString() === 'よそ');
  r = await 呼({ 見る: { 頁: よい } }); 見る('入れたあとは「同じ」', !r.変.length, r.変); const n = G.文々.length; r = await 呼({ 入れる: { 頁: よい } }); 見る('同じ物は もう一度入れない', r.入れた === 0 && G.文々.length === n, r);
  const 絵つき = [{ 道: 'nakama/index.html', 文: 頁('<img src="img/oki-a1-1.webp"><img src="../img/a.webp">', '仲間') }], b64 = Buffer.from('RIFF1234WEBPVP8 ').toString('base64'); r = await 呼({ 入れる: { 頁: 絵つき } }); 見る('入れる: 絵が足りなければ 止まる', r.止めた && r.無い.join() === 'nakama/img/oki-a1-1.webp', r);
  r = await 呼({ 入れる: { 頁: 絵つき, 絵: [{ 道: 'nakama/img/oki-a1-1.webp', b64 }, { 道: 'img/a.webp', b64 }, { 道: 'img/tsukawanai.webp', b64 }] } }); 見る('入れる: 足りない絵だけ足す（もうある絵は上書きしない・使わない絵は入れない）', r.入れた === 2 && !!G.物['deru/nakama/img/oki-a1-1.webp'] && G.物['deru/img/a.webp'].toString() === 'RIFFa' && !G.物['deru/img/tsukawanai.webp'], [r, Object.keys(G.物)]);
  r = await 呼({ 入れる: { 頁: 絵つき, 絵: [{ 道: '../見張り.json.webp', b64 }] } }); 見る('入れる: 外へ出る絵の道は断る', !!r.わけ, r);
  const 前 = G.fetch; G.fetch = async (u, o) => /api\.github/.test(u) ? { ok: false, status: 401, json: async () => ({}) } : 前(u, o); r = await 呼({ 見る: { 頁: よい } }); 見る('鍵が切れた: わけを言う', r.鍵切れ && /切れて/.test(r.わけ), r); G.fetch = 前; r = await 呼({ 鍵: '' }); 見る('鍵を外せる', r.鍵 === false && (await 呼({ 様子: true })).鍵 === false && (await 呼({ つながり: true })).鍵 === false); globalThis.fetch = 元fetch;
  const 門 = fs.readFileSync(path.join(根, 'yado-gate.js'), 'utf8'), 巻 = fs.readFileSync(path.join(根, 'wrangler.jsonc'), 'utf8'), 合 = /if \(ok === '合鍵'[^\n]*/.exec(門)[0]; 見る('門: /_koukai を門が受け、合鍵は入れない', /u\.pathname !== '\/_koukai'/.test(門) && 巻.includes('"/_koukai"') && !合.includes('_koukai'));
  console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.error('❌ ' + (e && e.stack || e)); process.exit(1); });
