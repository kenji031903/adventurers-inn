// 門の調べ物（/yado-shirabe.js）の試し。使い方: node chat-koe/試し/調べ物の試し.js 。にせの通信だけで、本物の地図・検索・鍵には触らない
const path = require('path'); let 落ち = 0; function 見る(名, ok, 補) { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補))); }
(async () => {
  const m = await import('file://' + path.resolve(__dirname, '..', '..', 'yado-shirabe.js')), 呼 = []; let 検 = null, 地 = null;
  globalThis.fetch = async (u, o) => { u = String(u); 呼.push([u, o]); const 答 = (j, s) => new Response(JSON.stringify(j), { status: s || 200, headers: { 'retry-after': '30' } });
    if (/overpass/.test(u)) return 地 ? 答(地) : 答({}, 504); if (/reverse/.test(u)) return 答({ address: { city: '見本市', suburb: '試し町' } }); if (/nominatim.*search/.test(u)) return 答(/%E3%81%AA%E3%81%84/.test(u) ? [] : [{ lat: '35.5', lon: '139.5' }]); if (/groq/.test(u)) return 検(JSON.parse(o.body)); throw new Error('知らない所 ' + u); };
  const env = { GROQ_KEY: 'x' }, 道具 = [{ type: 'browser_search', output: '[0] 検索\n試し飯店 の話 https://example.com/a', search_results: { results: [{ title: '試し飯店の口コミ', url: 'https://example.com/a', content: '試し飯店は餃子が人気。評価 3.52' }] } }, { type: 'browser.open', output: '[1] 見本軒のページ (https://example.org/b)\n**viewing lines [0 - 5 of 5]**\nL0: 見本軒 11:30 開店' }];
  const 返 = (文, t) => () => new Response(JSON.stringify({ choices: [{ message: { content: 文, executed_tools: t || 道具 } }] }));
  地 = { elements: [{ type: 'node', lat: 35.12, lon: 139.65, tags: { name: '試し飯店', cuisine: 'chinese', opening_hours: 'Mo-Su 11:00-22:00' } }, { type: 'way', center: { lat: 35.121, lon: 139.651 }, tags: { name: 'Mihon', 'name:ja': '見本軒' } }, { type: 'node', lat: 35.1, lon: 139.6, tags: { cuisine: 'chinese' } }] };
  検 = 返('試し飯店｜餃子が人気、評価3.52｜https://example.com/a\n作り話楼｜とてもおいしい｜https://example.com/a\n試し飯店｜評価4.98｜https://example.com/a\n見本軒｜11:30に開く【1†L0】｜https://nise.example/x');
  let r = await m.調べる({ 種: '近く', 探す: '中華料理', 緯: 35.123456, 経: 139.654321 }, env);
  見る('地図の店が2つ（名のない物は出さない）', r.店.length === 2 && r.店[1].名 === '見本軒', r.店); 見る('道具にない店・数字・住所は捨てる', r.行.map(x => x.名 + x.url).join() === '試し飯店https://example.com/a,見本軒https://example.org/b', r.行);
  見る('細かい場所を外へ出さない', !呼.some(c => /35\.123|139\.654/.test(decodeURIComponent(c[0]) + decodeURIComponent(String(c[1] && c[1].body || '')))), 呼.map(c => c[0])); 見る('検索には町の名前だけ', 呼.some(c => /groq/.test(c[0]) && JSON.parse(c[1].body).messages[1].content === '見本市試し町 中華料理 おすすめ 評判'));
  検 = 返('冬至のかぼちゃは栄養のため｜｜https://example.com/a', []); r = await m.調べる({ 種: 'ネット', 文: '冬至' }, env); 見る('道具の記録がない答えは出さない', !r.行 && !!r.わけ, r);
  検 = 返('なし'); r = await m.調べる({ 種: 'ネット', 文: '冬至' }, env); 見る('なし は 0 行', r.行.length === 0 && !r.わけ, r);
  地 = null; r = await m.調べる({ 種: '近く', 探す: '中華', 町: 'ない町' }, env); 見る('地図がだめでも止まらない', r.店.length === 0 && !!r.地図のわけ, r);
  検 = () => new Response('{}', { status: 429, headers: { 'retry-after': '30' } }); 呼.length = 0; r = await m.調べる({ 種: 'ネット', 文: 'あ' }, env); 見る('枠がいっぱいなら わけ を返し、休む', /いっぱい/.test(r.わけ) && 呼.length === 2, [r, 呼.length]); 呼.length = 0; r = await m.調べる({ 種: 'ネット', 文: 'あ' }, env); 見る('休みの間は呼ばない', 呼.length === 0 && /混んで/.test(r.わけ), r);
  r = await m.調べる({ 種: '近く', 探す: '中華', 緯: 0, 経: 0 }, env); 見る('変な場所は断る', !!r.わけ, r); r = await m.調べる(null, env); 見る('空の頼みは断る', !!r.わけ);
  console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})();
