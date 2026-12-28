// 聞きとりの手がかりの試し（12-27）: node chat-koe/試し/聞きとりの手がかりの試し.js   （画面の組も見る時は NODE_PATH と CHROMIUM を付ける）
//   ①端末で数える言葉（塊/聞きとりの手がかり.js）②門の手本（yado-mimi.js）③画面が声と一緒に渡す物。会話は作り物。本物の宿・鍵・AI には触らない
const fs = require('fs'), path = require('path'), 根 = path.resolve(__dirname, '..', '..');
let 落 = 0; const 見る = (名, ok, x) => { if (!ok) 落++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(x))); };
const 選ぶ = require('../塊/聞きとりの手がかり.js').選ぶ, 今 = Date.now();
const 会話 = `けんじ|技の帳を見ながら作りたいな
愛莉|技の帳、開いたよ。骨組みは道具の型でいいかな？
けんじ|うん、骨組みはそれで。落とし穴の帳も見といて
愛莉|落とし穴の帳は3つ当てはまったよ。技の帳にも1行足しておくね
愛莉|話す係の指示書を短くしたよ。作業係の指示書はそのまま
愛莉|話す係の指示書は、棚の見本と同じ形だよ
けんじ|技の蝶、もう一回出して。技の蝶だよ
けんじ|技の蝶の続き
けんじ|山本さんの病院の予約、忘れないようにしないと
愛莉|山本さんの病院の予約は、カレンダーに入れてあるよ
愛莉|山本さんは10時だよ。病院には保険の紙も持っていってね。山本の家の鍵も
愛莉|山本の話は、病院の予約のあとでね。保険と貯金の紙も
愛莉|棚と倉の写しを直したよ。倉の写しは門を通るよ
愛莉|棚の札を足したよ。倉の写しはそのまま`.split('\n').map((l, i, a) => { const [d, b] = l.split('|'); return { だれ: d, 文: b, 時: 今 - (a.length - i) * 36e5 }; });
const 語 = 選ぶ(会話, 今, {}, 130);
見る('よく出る言葉を拾う', ['技の帳', '落とし穴の帳', '骨組み', '話す係の指示書', '倉の写し', '棚'].every(w => 語.includes(w)), 語);
見る('人の名前・体・お金の話は渡さない', !語.some(w => /山本|病|保険|貯/.test(w)), 語);
見る('けんじの行だけに出た語（聞きまちがいかも）は渡さない', !語.some(w => /蝶/.test(w)), 語);
見る('空の話・字の無い行でも止まらない', 選ぶ([], 今, {}, 130).length === 0 && 選ぶ([{ だれ: '愛莉' }], 今, {}, 130).length === 0);
{ const 多 = Array.from({ length: 250 }, (_, i) => ({ だれ: '愛莉', 時: 今 - i * 6e5, 文: 会話[i % 会話.length].文.repeat(30) })), 始 = Date.now(); 選ぶ(多, 今, {}, 130); 見る('250行（約20万字）でも1秒かからない', Date.now() - 始 < 1000, Date.now() - 始); }
(async () => {
  const m = await import('data:text/javascript;base64,' + Buffer.from(fs.readFileSync(path.join(根, 'yado-mimi.js'), 'utf8')).toString('base64')), 札 = o => m.渡された物(encodeURIComponent(JSON.stringify(o)));
  const 多い = '橋板棟梁柱窓扉鍵棚倉札帳版束塊門荷鈴庫机椅灯壁床瓦釘縄桶樽皿椀箸'.split('').map(c => c + 'の見取り図'), 長 = m.手本を作る(札({ 語: 多い, 前: '続'.repeat(300) }));
  見る('手本は 長さの決まり（224トークン）に収まる', m.重さ(長.文) <= 220, m.重さ(長.文));
  const 手 = m.手本を作る(札({ 語, 前: 'それで、技の帳は骨組みごとに分ける。' }));
  見る('直前の字が いちばん終わり・よく出る語も入る', 手.文.endsWith('それで、技の帳は骨組みごとに分ける。') && 手.文.includes('落とし穴の帳'), 手.文);
  見る('何も来なくても こわれた札でも 決まった語で動く', [undefined, '%E3%8', 'abc', encodeURIComponent('[1]')].every(x => m.手本を作る(m.渡された物(x)).文.includes('技の帳')));
  見る('変な字は手本に入れない', !/[<>\n]/.test(m.手本を作る(札({ 語: ['<b>', '帳\n棚', 'x'.repeat(50)], 前: 'あ\n<b>い' })).文));
  見る('無音で返る 決まり文句・手本のおうむ返しは 字にしない', ['ご視聴ありがとうございました。', '技の帳、骨組み、棚。', 'それで、技の帳は骨組みごとに分ける。', '技の帳は骨組みごとに分ける。'].every(t => m.字を洗う(t, 手) === ''));
  見る('手本の言葉が入った ふつうの文は残す', ['技の帳を見せて。', '技の帳は骨組みごとに分ける、でいいよね。', '帳。', 'うん。'].every(t => m.字を洗う(t, 手) === t));

  if (process.env.CHROMIUM) {
    const Hz = 16000, n = Hz * 6, w = Buffer.alloc(44 + n * 2); w.write('RIFF', 0); w.writeUInt32LE(36 + n * 2, 4); w.write('WAVEfmt ', 8); w.writeUInt32LE(16, 16); w.writeUInt16LE(1, 20); w.writeUInt16LE(1, 22); w.writeUInt32LE(Hz, 24); w.writeUInt32LE(Hz * 2, 28); w.writeUInt16LE(2, 32); w.writeUInt16LE(16, 34); w.write('data', 36); w.writeUInt32LE(n * 2, 40);
    for (let i = 0; i < n; i++) if (i / Hz < 4) w.writeInt16LE(Math.round(9000 * Math.sin(i * 2 * Math.PI * 300 / Hz)), 44 + i * 2);
    const 音 = path.join(require('os').tmpdir(), 'tegakari-' + process.pid + '.wav'); fs.writeFileSync(音, w);
    const 型 = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png' };
    const b = await require('playwright').chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--use-file-for-fake-audio-capture=' + 音] });
    const c = await b.newContext({ viewport: { width: 390, height: 780 }, serviceWorkers: 'block' }), 来た = [], 誤 = [];
    await c.addInitScript(行 => { window.SpeechRecognition = window.webkitSpeechRecognition = undefined; localStorage.setItem('チャットと声/話の帳/行々', JSON.stringify(行)); }, 会話.map((x, i) => Object.assign({ id: 'wtameshi' + i, 部屋: '開発', 道: '', 状態: '' }, x)));
    await c.route(/.*/, async r => {
      const u = new URL(r.request().url()); if (u.hostname !== 'yado.test') return r.abort(); const 道 = decodeURIComponent(u.pathname);
      if (道 === '/_key') return r.fulfill({ json: { 鍵: 'tameshi-no-kagi-dake-0000' } });
      if (道 === '/_kotae') return r.fulfill({ json: { 値: {}, 答え: [], 帳: [], 行々: [], 今: 1 } });
      if (道 === '/_listen') { const h = r.request().headers(), 仮 = !!h['x-kari'], j = JSON.parse(decodeURIComponent(h['x-tegakari'] || '%7B%7D')); 来た.push(Object.assign({ 仮 }, j)); return r.fulfill({ json: { 文: 仮 ? '途中' : 'これは' + 来た.filter(x => !x.仮).length + '番目の話。', 道: 'Groq' } }); }
      if (道.startsWith('/_')) return r.fulfill({ status: 502, json: { わけ: '試し' } });
      let f = path.join(根, 道); if (/[\\/]$/.test(f)) f += 'index.html'; if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); return r.fulfill({ body: fs.readFileSync(f), contentType: 型[path.extname(f)] || 'application/octet-stream' });
    });
    const p = await c.newPage(); p.on('pageerror', e => 誤.push(String(e).slice(0, 200))); await p.goto('https://yado.test/chat-koe/'); await p.waitForTimeout(16000); // 12秒後に数える
    await p.evaluate(() => [...document.querySelectorAll('.土台-メニューの品')].find(e => /ボイスメモ/.test(e.textContent)).click()); await p.waitForTimeout(800);
    await p.locator('.vm-録').click(); await p.waitForTimeout(45000); await p.locator('.vm-録').click(); await p.waitForTimeout(1500);
    const 確 = 来た.filter(x => !x.仮);
    見る('ボイスメモ: 声と一緒に よく出る言葉が行く', 確.length >= 2 && 確.every(x => (x.語 || []).includes('技の帳') && !(x.語 || []).some(w => /山本|病|保険/.test(w))), 来た);
    見る('ボイスメモ: 2つ目の片からは 直前に話した分も行く', 確[0] && !確[0].前 && 確[1] && 確[1].前 === 'これは1番目の話。', 確);
    見る('ボイスメモ: 字が順に並ぶ', /1番目[\s\S]*2番目/.test(await p.locator('.vm-今').innerText()), await p.locator('.vm-今').innerText());
    見る('まちがい・配線の⚠ なし', !誤.length && !(await p.evaluate(() => { const e = document.querySelector('.土台-警告'); return e && !e.hidden; })), 誤);
    await b.close(); fs.unlinkSync(音);
  } else console.log('（画面の組は CHROMIUM が無いので見ていない）');
  console.log(落 ? '❌ ' + 落 + ' 件' : '✅ 全部通った'); process.exit(落 ? 1 : 0);
})();
