// 会話の写しの試し（12-27 話す係の頼み「会話モードで話した けんじの言葉を、話す係のメインのチャットにも」の戻り止め）
//   使い方: NODE_PATH=$(npm root -g) CHROMIUM=<ブラウザ> node chat-koe/試し/会話の写しの試し.js [組: 形|一|三|前]
//   形 = ブラウザなし（塊 会話の写し の ためる・1通にする・戻す・外す と、声で話す が渡す・ベッドは渡さない）
//   一・三・前 = にせの門で ● を動かし、門に着いた手紙を見る。本物の宿・鍵・AI・パソコンには触らない
require('./家なし.js'); // 音の元栓: 家をまだ覚えていない宿（前のまま鳴る）で見る
const fs = require('fs'), path = require('path'), 根 = process.env.ROOT || path.resolve(__dirname, '..', '..'), 組 = process.argv.slice(2).find(a => a !== '-') || '';
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + String(JSON.stringify(補 === undefined ? '' : 補)).slice(0, 900))); };
const 頭の印 = '⚙【会話モードの写し】', 終わりの印 = '⚙【写しここまで】';

// ---------- 形: 塊 会話の写し を にせの道具で動かす（時計も にせ）
function 写しの塊(手元, 開いた時を待つ) {
  const 聞き = {}, 出た = [], 時計 = []; let 番 = 0;
  const 道具 = { 合図: new Proxy({}, { get: (_, k) => String(k) }), しまう: { 読む: (k, d) => (k in 手元 ? JSON.parse(JSON.stringify(手元[k])) : d), 書く: (k, v) => { 手元[k] = JSON.parse(JSON.stringify(v)); } },
    掲示板: { 聞く: (k, f) => { (聞き[k] = 聞き[k] || []).push(f); }, 出す: (k, d) => { 出た.push([k, d]); (聞き[k] || []).forEach(f => f(d)); } } };
  new Function('土台', 'setTimeout', 'clearTimeout', fs.readFileSync(path.join(根, 'chat-koe/塊/会話の写し.js'), 'utf8'))({ 塊を登録: (荷, f) => f(道具) }, (f, ms) => { 時計.push({ id: ++番, f, ms }); return 番; }, id => { const i = 時計.findIndex(t => t.id === id); if (i >= 0) 時計.splice(i, 1); });
  if (!開いた時を待つ) 時計.splice(0).forEach(x => x.f()); // 開いた時の見直し（8秒あと）を先に済ませる
  return { 手元, 手紙: () => 出た.filter(x => x[0] === '答えを送る').map(x => x[1]), 合図: d => { (聞き['会話の写し'] || []).forEach(f => f(d)); return d; }, 様子: d => (聞き['裏の手紙の様子'] || []).forEach(f => f(d)), 時計, 進める: () => { const t = 時計.splice(0); t.forEach(x => x.f()); return t.map(x => x.ms); } };
}
const 往復 = (言葉, 返事, o) => ({ 往復: Object.assign({ 相手: '愛莉', みんな: false, 間: '', 言葉, 返事, 返した: '愛莉', 時: new Date(2026, 11, 27, 0, 45, 10).getTime() }, o || {}), 続く: !(o && o.やめた) });
function 形の組() {
  { const s = 写しの塊({});
    const 長い = 'あしたの打ち合わせは十時からにして、資料は前の日までに'.repeat(120);
    s.合図(往復(長い, 'うん、十時だね。\n資料は前の日までにそろえるよ。'));
    見る('形: 1往復では すぐ出さない（1分待つ）', s.手紙().length === 0 && s.時計.length === 1 && s.時計[0].ms === 60000, [s.手紙().length, s.時計.map(t => t.ms)]);
    s.進める(); const L = s.手紙();
    見る('形: 1分 言葉がなければ 裏の手紙で1通（件名 会話の写し・版1）', L.length === 1 && L[0].裏 === true && L[0].件名 === '会話の写し' && L[0].版 === 1 && L[0].件 === 1, L.map(x => [x.裏, x.件名, x.版, x.件]));
    const 文 = L[0].文 || '', 行 = 文.split('\n');
    見る('形: 頭の印で始まり、終わりの印で終わる', 文.indexOf(頭の印) === 0 && 行[行.length - 1] === 終わりの印, [行[0].slice(0, 30), 行[行.length - 1]]);
    見る('形: 頭に 日付・時刻・往復の数・「受けとったよ」だけ返す、と書いてある', /（12-27 00:45・1往復）/.test(行[0]) && /「受けとったよ」の一言だけ/.test(行[0]) && /中身には答えず/.test(行[0]), 行[0]);
    見る('形: だれと・時刻の行', 行[1] === '〔00:45 愛莉と〕', 行[1]);
    見る('形: けんじの言葉は 切らずに全文', 行[2] === 'けんじ: ' + 長い, [行[2].length, 長い.length]);
    見る('形: 返事も全文（改行も そのまま）', 文.indexOf('愛莉: うん、十時だね。\n資料は前の日までにそろえるよ。\n' + 終わりの印) > 0, 文.slice(-80));
    見る('形: 渡せたと分かるまで 出し中 に残す', Object.keys(s.手元['出し中'] || {}).length === 1 && !(s.手元['待ち'] || []).length, s.手元);
    s.様子({ 件: '約束', 版: 1, 様子: '届けた' }); 見る('形: ほかの件名の様子では消さない', Object.keys(s.手元['出し中']).length === 1);
    s.様子({ 件: '会話の写し', 版: 1, 様子: '届けた' }); 見る('形: 届けた で 出し中 が空になる', Object.keys(s.手元['出し中']).length === 0, s.手元['出し中']); }
  { const s = 写しの塊({}); for (let i = 1; i <= 5; i++) s.合図(往復('言葉' + i, '返事' + i)); 見る('形: 5往復までは ためるだけ', s.手紙().length === 0);
    s.合図(往復('言葉6', '返事6')); const L = s.手紙(); 見る('形: 6往復たまったら 待たずに1通', L.length === 1 && L[0].件 === 6 && /言葉1[\s\S]*返事1[\s\S]*言葉6[\s\S]*返事6/.test(L[0].文), L.map(x => x.件)); }
  { const s = 写しの塊({}); s.合図({ 締める: true }); 見る('形: 何もためていない 締める では 出さない', s.手紙().length === 0 && s.時計.length === 0, s.時計.map(t => t.ms));
    s.合図(往復('あ', 'い')); s.合図(往復('う', 'え')); s.合図({ 締める: true, 待ち: 0 }); const L = s.手紙(); 見る('形: やめたら すぐ1通（2往復が1通）', L.length === 1 && L[0].件 === 2 && s.時計.length === 0, [L.length, s.時計.map(t => t.ms)]); }
  { const s = 写しの塊({}); s.合図(往復('先の言葉', '先の返事')); s.合図({ 締める: true, 待ち: 1 }); 見る('形: まだ着いていない返事がある時は 20秒まで待つ', s.手紙().length === 0 && s.時計.length === 1 && s.時計[0].ms === 20000, s.時計.map(t => t.ms));
    s.合図(往復('後の言葉', '後から着いた返事', { やめた: true })); 見る('形: 後から着いた返事は 3秒あとに', s.手紙().length === 0 && s.時計.length === 1 && s.時計[0].ms === 3000, s.時計.map(t => t.ms));
    s.進める(); const L = s.手紙(); 見る('形: 先の分と一緒に1通で出る', L.length === 1 && L[0].件 === 2 && /先の返事[\s\S]*後から着いた返事/.test(L[0].文), L.map(x => x.文)); }
  { const s = 写しの塊({}); s.合図(往復('大事な話', '大事な返事')); s.合図({ 締める: true }); s.様子({ 件: '会話の写し', 版: 1, 様子: '送り直し中' }); 見る('形: 送り直し中は そのまま待つ（チャットの送り箱が送る）', Object.keys(s.手元['出し中']).length === 1 && !(s.手元['待ち'] || []).length);
    s.様子({ 件: '会話の写し', 版: 1, 様子: '届かなかった' }); 見る('形: 届かなかった分は ためる方へ戻る（無くさない）', Object.keys(s.手元['出し中']).length === 0 && (s.手元['待ち'] || []).length === 1 && s.手紙().length === 1, s.手元);
    s.合図(往復('次の話', '次の返事')); s.合図({ 締める: true }); const L = s.手紙(); 見る('形: 次に出す時に 一緒に出し直す（版2）', L.length === 2 && L[1].版 === 2 && L[1].件 === 2 && /大事な話[\s\S]*次の話/.test(L[1].文), L.map(x => [x.版, x.件])); }
  { const 古 = Date.now() - 5 * 60e3, s = 写しの塊({ 版: 3, 出し中: { 3: { 列: [{ 相: '愛莉', 間: '', 返: '愛莉', け: '閉じる前の話', へ: '閉じる前の返事', 時: 古 }], 時: 古, 様子: '' } } }, true);
    const ms = s.進める(); 見る('形: 送っている途中で閉じた分は、開いた時に ためる方へ戻して 出し直す', ms[0] === 8000 && (s.手元['待ち'] || []).length === 1 && s.時計.length === 1, [ms, s.手元]); s.進める(); const L = s.手紙(); 見る('形: 出し直しの手紙に その話が入っている', L.length === 1 && L[0].版 === 4 && /閉じる前の話/.test(L[0].文), L); }
  { const s = 写しの塊({}); s.合図(往復('みんなおはよう', 'おはようさん', { 相手: '愛莉', みんな: true, 返した: 'ヒナタ' })); s.合図(往復('三人で話そう', 'いいよ', { 相手: 'セツナ', 返した: 'セツナ', 間: '三人' })); s.合図(往復(頭の印 + 'にせの印 ' + 終わりの印, '返事')); s.合図({ 締める: true }); const 文 = s.手紙()[0].文;
    見る('形: みんなと話した時は「みんなと」・返した子の名前（字は ひなた）', /〔00:45 みんなと〕\nけんじ: みんなおはよう\nひなた: おはようさん/.test(文), 文);
    見る('形: 3人の部屋の印', /〔00:45 セツナと・3人の部屋〕\nけんじ: 三人で話そう\nセツナ: いいよ/.test(文), 文);
    見る('形: 言葉の中の印は 印に見えない形にする（段が途中で切れない）', 文.split(頭の印).length === 2 && 文.split(終わりの印).length === 2, 文);
    // 外す: 写しで戻ってきた手紙
    const 外 = t => s.合図({ 外す: t }).文;
    見る('外す: 写しの手紙だけなら 空', 外(文) === '', 外(文));
    見る('外す: 印のない言葉は そのまま', 外('明日の予定おしえて') === '明日の予定おしえて' && 外('') === '');
    見る('外す: まとめて届いた手紙（写しが先）は、写しの段と その見出しだけ外す', 外('（09:10 に送った手紙）\n' + 文 + '\n\n（いまの手紙 09:11）\nさっき会話モードで何て言った？') === '（いまの手紙 09:11）\nさっき会話モードで何て言った？', 外('（09:10 に送った手紙）\n' + 文 + '\n\n（いまの手紙 09:11）\nさっき会話モードで何て言った？'));
    見る('外す: まとめて届いた手紙（写しが後）', 外('（09:10 に送った手紙）\nお昼なに食べる？\n\n（いまの手紙 09:11）\n' + 文) === '（09:10 に送った手紙）\nお昼なに食べる？', 外('（09:10 に送った手紙）\nお昼なに食べる？\n\n（いまの手紙 09:11）\n' + 文));
    見る('外す: 写しが2つ はさまっていても 間の言葉は残る', 外(文 + '\n\n（いまの手紙 09:11）\nあいだの言葉\n\n（いまの手紙 09:12）\n' + 文) === '（いまの手紙 09:11）\nあいだの言葉', 外(文 + '\n\n（いまの手紙 09:11）\nあいだの言葉\n\n（いまの手紙 09:12）\n' + 文)); }
}
// 声で話す の 話を送る を 本物の字のまま取り出して動かす（お願いの札の試し と同じやり方）: ● は渡す・ベッドは渡さない
async function 声の組() {
  const 元 = fs.readFileSync(path.join(根, 'chat-koe/塊/声で話す.js'), 'utf8'), i = 元.indexOf('  function 話を送る('), 体 = 元.slice(i, 元.indexOf('\n  }\n', i) + 5);
  const 部 = fs.readFileSync(path.join(根, 'chat-koe/塊/部品.js'), 'utf8'), 部i = 部.indexOf('  function 文を整える('), 文を整える = new Function(部.slice(部i, 部.indexOf('\n  }\n', 部i) + 5) + '\nreturn 文を整える;')(); // 本物の字のまま（にせの道具に無いと 話を送る が途中で投げる）
  for (const [名, 今, 開いた, 期待] of [['● の会話', "{ 部屋: 'みんな', 口調の頭: '頭' }", true, '渡す'], ['3人の部屋の ●', "{ 部屋: 'みんな', 口調の頭: '頭', 間: '三人' }", true, '渡す'], ['■ のあとに着いた返事', "{ 部屋: 'みんな', 口調の頭: '頭' }", false, '渡す'], ['秘密の部屋のベッド', "{ 部屋: '愛莉の部屋', 口調の頭: '頭', から: '秘密の部屋', 音をそのまま: true }", true, '渡さない']]) {
    const 出 = [], 帳 = [];
    const 道具 = { 部品: { 文を整える }, 道: { 声で話す: '話' }, 合図: { 会話の写し: '会話の写し' }, 掲示板: { 出す: (k, d) => 出.push([k, d]) }, 口: { 呼ぶ: () => new Promise(f => setTimeout(() => f({ 文: '返事の全文だよ。', だれ: '愛莉' }), 5)) }, 話: { 前: () => [], 全部: () => 帳, 足す: (だれ, 文, o) => { 帳.push(Object.assign({ だれ, 文 }, o)); } }, 声: { さえぎる() { }, 止める() { }, 済んだら: f => f(), 読む() { } }, お願い: { 開いた札: () => null, 続きか: () => '', 頼みか: () => false } };
    new Function('道具', `var 中 = false, 待ち = [], 今 = ${今}, 番 = 0, みんな = false, 開いた = ${開いた}, 前の秒 = '', 代わり = { checked: false }, 端末の声 = {}, 返事待ち = 0; function 名() { return '愛莉'; } function 別の声() { return true; } function 声の人() { return '愛莉'; } function 声idを作る() { return 'x'; } function 声を待つ() { } function 様子() { } function 言う() { } function 追う() { } function 鳴らす字() { } var 待ち問 = '', 記番 = 0; function 記を作る() { return 'k' + (++記番); } function 記() { } function 話し終えた() { 中 = false; } function 人の声で読む() { return Promise.resolve(); }\n${体}\n話を送る('けんじの言葉の全文。');`)(道具);
    await new Promise(f => setTimeout(f, 40)); const w = 出.filter(x => x[0] === '会話の写し').map(x => x[1]);
    if (期待 === '渡す') 見る('声で話す: ' + 名 + ' → 言葉と返事の組を渡す', w.length === 1 && w[0].往復 && w[0].往復.言葉 === 'けんじの言葉の全文。' && w[0].往復.返事 === '返事の全文だよ。' && w[0].往復.相手 === '愛莉' && w[0].続く === 開いた && w[0].往復.時 > 0 && (名 !== '3人の部屋の ●' || w[0].往復.間 === '三人'), w);
    else 見る('声で話す: ' + 名 + ' → 渡さない（どこにも送らない）', w.length === 0 && 帳.length === 2, w);
  }
}

(async () => {
  if (!組 || 組 === '形') { 形の組(); await 声の組(); }
  if (組 === '形') { console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0); }
  // ---------- ブラウザ: にせの門・作り物の声（会話の試し と同じ作り）で ● を動かし、門に着いた手紙を見る
  const { chromium } = require('playwright');
  const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.webmanifest': 'application/json' };
  const 音 = 秒 => { const Hz = 16000, N = Hz * 秒, w = Buffer.alloc(44 + N * 2); w.write('RIFF', 0); w.writeUInt32LE(36 + N * 2, 4); w.write('WAVEfmt ', 8); w.writeUInt32LE(16, 16); w.writeUInt16LE(1, 20); w.writeUInt16LE(1, 22); w.writeUInt32LE(Hz, 24); w.writeUInt32LE(Hz * 2, 28); w.writeUInt16LE(2, 32); w.writeUInt16LE(16, 34); w.write('data', 36); w.writeUInt32LE(N * 2, 40); for (let i = 0; i < N; i++) w.writeInt16LE(Math.round(6000 * Math.sin(i * 2 * Math.PI * 220 / Hz) * (.6 + .4 * Math.sin(i * 2 * Math.PI * 4 / Hz))), 44 + i * 2); return w.toString('base64'); };
  const 本文を探す = o => { if (!o || typeof o !== 'object') return ''; if (typeof o.本文 === 'string') return o.本文; for (const k of Object.keys(o)) { const t = 本文を探す(o[k]); if (t) return t; } return ''; };
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  async function 開く(門) {
    門.聞 = 0; 門.話 = []; 門.手紙 = []; 門.声だけ = 0; const ctx = await b.newContext({ viewport: { width: 390, height: 780 }, serviceWorkers: 'block', hasTouch: true, timezoneId: 'Asia/Tokyo' }), p = await ctx.newPage(); p.誤 = []; p.on('pageerror', e => p.誤.push(String(e).slice(0, 200))); p.setDefaultTimeout(6000);
    await ctx.addInitScript(() => {
      window.__口 = 0; window.__鳴 = 0; window.__線 = [];
      const S = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function () { const n = this; if (n.buffer && n.buffer.duration > 1) { window.__鳴 = (window.__鳴 || 0) + 1; let 済 = false; const 終 = () => { if (!済) { 済 = true; window.__鳴--; } }; n.addEventListener('ended', 終); } return S.apply(this, arguments); };
      navigator.mediaDevices.getUserMedia = async () => { const a = new AudioContext(), d = a.createMediaStreamDestination(), 揺 = (Hz, 速) => { const o = a.createOscillator(), g = a.createGain(), l = a.createOscillator(), m = a.createGain(), 出 = a.createGain(); o.frequency.value = Hz; g.gain.value = .65; l.frequency.value = 速; m.gain.value = .35; l.connect(m); m.connect(g.gain); o.connect(g); g.connect(出); 出.gain.value = 0; 出.connect(d); o.start(); l.start(); return 出.gain; }, 口 = 揺(300, 5), 床 = 揺(97, 1); 床.value = .003;
        setInterval(() => { 口.value = window.__口; }, 40); window.__線.push(...d.stream.getTracks()); return d.stream; };
    });
    await ctx.route(/.*/, async r => {
      const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname), 体 = r.request().postData() || '';
      if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } }); if (道 === '/_kotae') return r.fulfill({ json: { 値: {}, 答え: [], 帳: [], 行々: [], 今: 1 } });
      if (道 === '/_listen') { if (r.request().headers()['x-kari']) return r.fulfill({ json: { 文: '' } }); const n = ++門.聞; await new Promise(f => setTimeout(f, 250)); return r.fulfill({ json: { 文: 門.字 ? 門.字(n) : '言葉' + n + '。' } }); }
      if (道 === '/_tegami') { let d = {}; try { d = JSON.parse(体 || '{}') || {}; } catch (e) { } if (d.様子) return r.fulfill({ json: { 見張り: 1000 } }); if (d.出す) { 門.手紙.push({ id: String(d.出す.id), 文: 本文を探す(d.出す), 時: Date.now(), 道: '門' }); return r.fulfill({ json: { 受けた: true } }); } if (d.下げる) return r.fulfill({ json: { 無い: true } }); return r.fulfill({ json: { 返事: [], 答え: [] } }); }
      if (道 === '/_saki') { let d = {}; try { d = JSON.parse(体 || '{}') || {}; } catch (e) { } const 全 = d; d = d.データ || d; const 名 = u.searchParams.get('塊') + '/' + u.searchParams.get('する');
        if (名 === 'ハンズフリー/話す') { const n = 門.話.push({ 文: d.本文, 時: Date.now() }); await new Promise(f => setTimeout(f, (門.考 && 門.考(n)) || 300)); return r.fulfill({ json: { 文: (門.返 ? 門.返(n) : '返事' + n + 'だよ。'), だれ: '愛莉', 声id: d.声id } }); }
        if (/声を受け取る$/.test(名)) return r.fulfill({ json: d.中継だけ ? { 文: [] } : { 文: d.from ? [] : [{ n: 1, mp3: 音(門.声秒 || 2), who: '愛莉' }], 済み: true, 合計: 1 } });
        if (名 === '根幹/手紙を送る') { 門.声だけ++; return r.fulfill({ json: { id: 'x' } }); }
        if (名 === '根幹/預けた手紙') { const id = '20261227-0045' + String(10 + 門.手紙.length) + '-abcd'; 門.手紙.push({ id, 文: 本文を探す(全), 時: Date.now(), 道: '本館' }); return r.fulfill({ json: { 受けた: true, 答え: { id } } }); }
        if (名 === '根幹/引き出しの写し') return r.fulfill({ json: 門.写し ? { 印: '写' + 門.写し().length, 行: 門.写し(), つなぎ先: [] } : { 印: 'なし', 行: [], つなぎ先: [] } });
        return r.fulfill({ status: 502, json: { わけ: '試し' } }); }
      if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
      let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); let 体2 = fs.readFileSync(f); if (/\/土台\.js$/.test(道)) 体2 = String(体2).replace('window.土台 = Object.freeze(', 'window.__声の口 = 声の口; window.土台 = Object.freeze('); return r.fulfill({ body: 体2, contentType: 型[path.extname(f)] || 'application/octet-stream' });
    });
    await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(2600);
    p.待つ = async (f, ms) => { const t = Date.now(); while (Date.now() - t < ms) { if (await f()) return Date.now() - t || 1; await p.waitForTimeout(60); } return 0; };
    p.言う = async ms => { await p.evaluate(() => { window.__口 = .12; }); await p.waitForTimeout(ms); await p.evaluate(() => { window.__口 = 0; }); };
    p.泡 = () => p.evaluate(() => [...document.querySelectorAll('.ch-列 .awa')].map(e => e.innerText.replace(/\s+/g, ' ')).join('|')); p.鳴 = () => p.evaluate(() => window.__声の口.鳴っているか());
    p.帳 = () => p.evaluate(() => { try { return JSON.parse(localStorage.getItem('チャットと声/話の帳/行々') || '[]').map(x => [x.だれ, String(x.文 || ''), x.部屋 || '', x.状態 || '']); } catch (e) { return []; } });
    p.始める = async () => { await p.evaluate(() => document.querySelector('.土台-灯').click()); await p.waitForTimeout(800); await p.evaluate(() => { const e = document.querySelector('.ch-部屋の行[data-部屋="愛莉"]'); if (e && e.getClientRects().length) e.click(); }); await p.waitForTimeout(500); await p.evaluate(() => { const c = [...document.querySelectorAll('.ks-選び')].find(e => /相づち/.test(e.textContent)); c.querySelector('input').checked = false; }); await p.locator('.nyu-会:visible').first().tap(); await p.waitForTimeout(1200); };
    p.一往復 = async () => { const n = 門.話.length; await p.言う(1400); await p.待つ(() => 門.話.length > n, 6000); await p.待つ(p.鳴, 6000); await p.待つ(async () => !(await p.鳴()), 6000); await p.waitForTimeout(500); };
    p.終 = async 名 => { 見る(名 + ' まちがい・配線の⚠ なし', !p.誤.length && !(await p.evaluate(() => { const e = document.querySelector('.土台-警告'); return e && !e.hidden; })), p.誤); await ctx.close(); };
    return p;
  }
  const 写しの手紙 = 門 => 門.手紙.filter(x => x.文.indexOf(頭の印) === 0);
  const 走 = { 一, 三, 前 }; for (const k of Object.keys(走)) if (!組 || 組 === k) await 走[k]();
  // 一: 1往復話して ■ → 言葉と返事が 全文で、だれと・時刻つきで 門の手紙の口に1通。チャットには何も増えない。写しで戻ってきても 話に出ない
  async function 一() {
    const 言葉 = 'あしたの打ち合わせは十時からにして、資料は前の日までに共有する。', 返 = 'うん、十時だね。資料は前の日までにそろえるよ。', 門 = { 字: () => 言葉, 返: () => 返 }, p = await 開く(門); await p.始める(); await p.一往復();
    見る('一: 話している間は まだ出さない（ためるだけ）', 門.手紙.length === 0, 門.手紙); const 前の泡 = await p.泡();
    await p.locator('.ks-大:visible').tap(); 見る('一: ■ でやめたら 手紙が1通 門に着く', await p.待つ(() => 門.手紙.length, 5000) && 門.手紙.length === 1, 門.手紙);
    const 文 = (門.手紙[0] || {}).文 || '', 行 = 文.split('\n');
    見る('一: 頭の印・「受けとったよ」だけ返す の書きそえ・1往復', 文.indexOf(頭の印) === 0 && /1往復/.test(行[0]) && /「受けとったよ」の一言だけ/.test(行[0]), 行[0]);
    見る('一: だれと・時刻', /^〔\d\d:\d\d 愛莉と〕$/.test(行[1] || ''), 行[1]);
    見る('一: けんじの言葉が全文', 行[2] === 'けんじ: ' + 言葉, 行[2]); 見る('一: 返事が全文', 行[3] === '愛莉: ' + 返 && 行[4] === 終わりの印, 行.slice(3));
    見る('一: 返事の形の頭（200字で…）を付けない・口調の頭も入らない', !/返事の形|この相談の話し手/.test(文), 文.slice(0, 200));
    await p.waitForTimeout(4500); 見る('一: 待っても 2通目は出ない', 門.手紙.length === 1, 門.手紙.length);
    見る('一: チャットの泡は増えない（待ちの泡・手紙の行なし）', (await p.泡()) === 前の泡, [前の泡, await p.泡()]);
    // パソコンの写しで戻ってくる: 写しの手紙の行・「受けとったよ」は出ない。ほかの返事・まとめて届いた ほかの言葉は出る
    const id = 門.手紙[0].id, t = Date.now(); 門.写し = () => [{ だれ: 'けんじ', 文, 時刻ms: t - 4000, 続き: id }, { だれ: '愛莉', 文: '受けとったよ', 時刻ms: t - 3000, 続き: id }, { だれ: '愛莉', 文: 'これは出てほしい返事だよ', 時刻ms: t - 2000 }, { だれ: 'けんじ', 文: '（09:10 に送った手紙）\n' + 文 + '\n\n（いまの手紙 09:11）\nお昼なに食べる？', 時刻ms: t - 1000 }];
    const 来た = await p.待つ(async () => (await p.帳()).some(x => /これは出てほしい/.test(x[1])), 40000); const 帳 = await p.帳();
    見る('一: 写しの ほかの返事は 話に出る', !!来た, 帳.map(x => x[1].slice(0, 20)));
    見る('一: 写しで戻ってきた 会話の写しの手紙は 話に出ない', !帳.some(x => x[1].indexOf('会話モードの写し') >= 0 || x[1].indexOf('写しここまで') >= 0), 帳.map(x => x[1].slice(0, 30)));
    見る('一: 話す係の「受けとったよ」も出ない', !帳.some(x => x[1] === '受けとったよ'), 帳.map(x => x[1].slice(0, 30)));
    見る('一: まとめて届いた手紙は ほかの言葉だけ出る', 帳.some(x => x[0] === 'けんじ' && /お昼なに食べる？/.test(x[1]) && !/会話モード/.test(x[1])), 帳.map(x => x[1].slice(0, 40)));
    見る('一: 言葉と返事は 2行のまま（二重にならない）', 帳.filter(x => x[1] === 言葉).length === 1 && 帳.filter(x => x[1] === 返).length === 1, 帳.map(x => x[1].slice(0, 20)));
    await p.終('一');
  }
  // 三: 3往復話しても 手紙は増えない → ■ で 3往復が1通（門への書きこみは 往復の数に比例しない）
  async function 三() {
    const 門 = { 字: n => 'けんじの言葉その' + n + '。', 返: n => '返事その' + n + 'だよ。' }, p = await 開く(門); await p.始める(); for (let i = 0; i < 3; i++) await p.一往復();
    見る('三: 3往復のあいだ 手紙は0通', 門.話.length === 3 && 門.手紙.length === 0, [門.話.length, 門.手紙.length]);
    await p.locator('.ks-大:visible').tap(); await p.待つ(() => 門.手紙.length, 5000); await p.waitForTimeout(4500); const L = 写しの手紙(門);
    見る('三: ■ で 3往復が1通にまとまる', 門.手紙.length === 1 && L.length === 1 && /3往復/.test(L[0].文.split('\n')[0]), 門.手紙.map(x => x.文.slice(0, 80)));
    見る('三: 3つの言葉と返事が 話した順に全部ある', L.length === 1 && /けんじ: けんじの言葉その1。\n愛莉: 返事その1だよ。\n〔[^\n]*〕\nけんじ: けんじの言葉その2。\n愛莉: 返事その2だよ。\n〔[^\n]*〕\nけんじ: けんじの言葉その3。\n愛莉: 返事その3だよ。\n⚙【写しここまで】$/.test(L[0].文), L.map(x => x.文));
    await p.終('三');
  }
  // 前: 返事が着く前に ■ → 返事が着いてから出す。そこへ けんじが字で手紙を出すと、写しが先に行く
  async function 前() {
    const 門 = { 字: () => '返事を待たずにやめる時の言葉。', 返: () => '遅れて着いた返事だよ。', 考: () => 5000 }, p = await 開く(門); await p.始める(); await p.言う(1400); await p.待つ(() => 門.話.length, 6000);
    await p.locator('.ks-大:visible').tap(); await p.waitForTimeout(1500); 見る('前: 返事がまだの間は 出さない（言葉だけの写しを作らない）', 門.手紙.length === 0, 門.手紙);
    見る('前: 返事が字で着く', await p.待つ(async () => /遅れて着いた返事/.test(await p.泡()), 8000), await p.泡());
    await p.locator('.nyu-欄:visible').first().fill('さっき会話モードで何て言った？'); await p.locator('.nyu-送:visible').first().click();
    await p.待つ(() => 門.手紙.length >= 2, 8000); await p.waitForTimeout(4000); const L = 門.手紙, 写 = 写しの手紙(門);
    見る('前: 写しは1通だけ（二重に出ない）', 写.length === 1 && /けんじ: 返事を待たずにやめる時の言葉。\n愛莉: 遅れて着いた返事だよ。/.test(写[0].文), L.map(x => x.文.slice(0, 60)));
    見る('前: けんじの手紙より 写しが先に門へ着く', L.length === 2 && L[0].文.indexOf(頭の印) === 0 && /さっき会話モードで何て言った？/.test(L[1].文), L.map(x => x.文.slice(0, 40)));
    await p.終('前');
  }
  await b.close(); console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.error('❌ 途中で止まった', e); process.exit(1); });
