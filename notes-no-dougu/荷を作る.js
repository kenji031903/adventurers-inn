// ノーツの荷を作る（12-24 セツナ。Duet の thread 用）。 node notes-no-dougu/荷を作る.js 紙.txt [紙2.txt…] --出す <置き場> [--前 <前の荷の JSON（知らせ_*.json を並べた配列か、その入った置き場）>] [--帳 <ノーツの帳_*.json>] [--時 YYYYMMDD-HHMMSS]
//   紙は ==== の行で1スレずつ区切る。形は 直しの束_ノーツの形_1224/ノーツの形.js の 見本・書き方（node notes-no-dougu/荷を作る.js 見本）。係: 愛莉 と書いた紙の答えにも「係: 愛莉」が付くだけで、手紙は ぜんぶ Duet のセツナへ（12-27）
//   だめな所が1つでもあれば、わけを全部出して、何も作らない。通ったら 知らせ_<id>.json を作る（宿が一度に受けとるのは新しい10個までなので、1つに2000字まで詰める）。置くのは Drive の 本館の箱/知らせ（作る人が自分で）
'use strict';
const fs = require('fs'), path = require('path'), N = require('./直しの束_ノーツの形_1224/ノーツの形.js');
const av = process.argv.slice(2); if (av[0] === '帳') { console.log(JSON.stringify(N.帳にする(fs.readdirSync(av[1]).filter((n) => /^知らせ_.*\.json$/.test(n)).map((n) => JSON.parse(fs.readFileSync(path.join(av[1], n), 'utf8')))))); process.exit(0); } // 帳 <荷の置き場> → ノーツの帳（書く番の覚え）を出す
if (av[0] === '見本' || !av.length) { console.log(N.見本 + '\n\n' + N.書き方); process.exit(0); }
// 確かめ 紙.txt --出す <置き場>: 宿の「🧪 確かめ」に、ノーツにならない物（どちらがいいか・宿の外の事）を並べる荷。掛け合いは要らない
//   紙: 聞く: 題（40字まで）｜どうすれば分かるか（160字まで）｜開く品の名（無ければ書かない）。すぐ下に 選ぶ: A / B / C（2〜6つ・1つ24字まで）があれば、そのボタンが出る。無ければ 〇 と ちがった。1枚に20まで
//   答えは「試しの結果」の手紙で Duet のセツナへ（えらんだ「A」｜…）。係: 愛莉 の行より下は、答えに「係: 愛莉」が付く
// 下げる <試しの鍵…> --出す <置き場>: 答えが別の所で済んだ試し・もう要らない試しを、宿から下げる（鍵は 20261224-150000-ab12/00t0 の形。手紙や ノーツの荷から分かる。消さない）
if (av[0] === '確かめ' || av[0] === '下げる') {
  const 下 = av[0] === '下げる', i = av.indexOf('--出す'), 先 = i > 0 ? av.splice(i, 2)[1] : '', 長 = (s) => [...s].length, 止 = [], 鍵形 = /^(\d{8}-\d{6}-[a-z0-9]{4,6})\/\d\dt\d$/; let 文 = '';
  if (下) { const 組 = {}; for (const k of av.slice(1)) { const m = 鍵形.exec(k); if (!m) 止.push('鍵の形がちがう: ' + k); else (組[m[1]] = 組[m[1]] || []).push(k); } 文 = Object.keys(組).map((id) => '【アップデートノーツ】\n続き: ' + id + '\n' + 組[id].map((k) => '場所: ' + k + '→なし').join('\n')).join('\n'); }
  else {
    const 行 = []; let 数 = 0, 前 = ''; for (const 生 of fs.readFileSync(av[1], 'utf8').split(/\r?\n/)) {
      const l = 生.trim(), m = /^(聞く|選ぶ|係)\s*[:：]\s*(.+)$/.exec(l); if (!l) continue; if (!m) { 止.push('読めない行（聞く・選ぶ・係 で始める）: ' + l.slice(0, 40)); continue; }
      const 分 = m[2].split(/[｜|]/).map((x) => x.trim()), 選 = m[2].split(/[\/／]/).map((x) => x.trim()).filter(Boolean);
      if (m[1] === '聞く') { 数++; if (分.length < 2 || !分[0] || !分[1]) 止.push('聞く は 題｜どうすれば分かるか｜開く品の名: ' + l.slice(0, 40)); else if (長(分[0]) > 40 || 長(分[1]) > 160) 止.push('長い（題40字・中身160字まで）: ' + 分[0]); if (分[2] && !N.品たち.includes(分[2])) 止.push('開ける品に無い名: ' + 分[2]); }
      if (m[1] === '選ぶ') { if (前 !== '聞く') 止.push('選ぶ は 聞く のすぐ下に'); if (選.length < 2 || 選.length > 6) 止.push('選ぶ は 2〜6つ: ' + m[2]); for (const x of 選) if (長(x) > 24) 止.push('選ぶ の字は24字まで: ' + x); }
      if (/https?:|www\.|秘密の部屋|パスワード|暗証|合鍵|【|】/.test(m[2])) 止.push('リンク・秘密・【】は入れない: ' + l.slice(0, 40)); 前 = m[1]; 行.push(m[1] + ': ' + m[2]);
    }
    if (!数) 止.push('聞く が無い'); if (数 > 20) 止.push('1枚に20まで: ' + 数); 文 = '【確かめ】\n' + 行.join('\n');
  }
  if (!文) 止.push('中身が無い'); if (文.length > 1950) 止.push('1950字まで: ' + 文.length); if (止.length) { console.error('✗ 何も作っていない\n  ・' + 止.join('\n  ・')); process.exit(1); }
  if (!先) { console.log(文); process.exit(0); }
  const t = Date.now(), id = new Date(t + 9 * 3600e3).toISOString().slice(0, 19).replace(/-|:/g, '').replace('T', '-') + '-' + require('crypto').randomBytes(4).toString('hex').slice(0, 4); fs.mkdirSync(先, { recursive: true });
  fs.writeFileSync(path.join(先, '知らせ_' + id + '.json'), JSON.stringify({ 形: '知らせ1', id, だれ: '愛莉', 文, 時刻ms: t })); console.log('知らせ_' + id + '.json ' + 文.length + '字'); process.exit(0);
}
const 取 = (k) => { const i = av.indexOf(k); return i < 0 ? '' : av.splice(i, 2)[1]; }; const 先 = 取('--出す'), 前道 = 取('--前'), 時の字 = 取('--時'), 帳道 = 取('--帳');
let 荷 = []; if (前道) 荷 = fs.statSync(前道).isDirectory() ? fs.readdirSync(前道).filter((n) => /^知らせ_.*\.json$/.test(n)).map((n) => JSON.parse(fs.readFileSync(path.join(前道, n), 'utf8'))) : JSON.parse(fs.readFileSync(前道, 'utf8'));
const 前 = N.前を拾う(荷), 帳の = 帳道 ? N.帳から(JSON.parse(fs.readFileSync(帳道, 'utf8'))) : []; for (const x of 帳の) { const y = 前.find((z) => z.id === x.id); if (!y) 前.push(x); else if (!y.機能) y.機能 = x.機能; }
const 紙々 = av.flatMap((p) => fs.readFileSync(p, 'utf8').split(/^====\s*$/m)).map((s) => s.trim()).filter(Boolean), 出 = []; let だめ = 0;
for (const 紙 of 紙々) {
  const 係 = (紙.match(/^係\s*[:：]\s*(\S+)/m) || [])[1] || '', r = N.読む(紙.replace(/^係\s*[:：].*\n?/m, ''), { 係, 宿の側: true, 前 });
  if (r.続き && !前.some((x) => x.id === r.続き)) r.止.push('続き の元が、前のノーツに見つからない: ' + r.続き);
  if (r.札) r.止.push('掛け合いが無い');
  if (r.止.length) { だめ++; console.error('✗ ' + (r.題 || '続き ' + r.続き) + '\n  ・' + r.止.join('\n  ・')); continue; }
  出.push(r); if (!r.続き) 前.push({ id: '（この荷の中）', 題: r.題, 機能: r.機能, 直し: r.直し, 版: r.版 });
}
if (だめ) { console.error('だめな紙 ' + だめ + '。何も作っていない'); process.exit(1); }
// 詰める: 1つの荷に 1950字まで・12スレまで（並びは変えない）
const 束 = []; for (const r of 出) { const 末 = 束[束.length - 1]; if (末 && 末.length < 12 && 末.map((x) => x.文).join('\n').length + 1 + r.文.length <= 1950) 末.push(r); else 束.push([r]); }
const 二 = (n) => ('0' + n).slice(-2), 始 = 時の字 ? Date.parse(時の字.replace(/^(\d{4})(\d\d)(\d\d)-(\d\d)(\d\d)(\d\d)$/, '$1-$2-$3T$4:$5:$6+09:00')) : Date.now();
if (!先) { 束.forEach((b, i) => console.log((i + 1) + '荷目 ' + b.map((r) => r.文).join('\n').length + '字: ' + b.map((r) => r.題 || '続き').join(' / '))); process.exit(0); }
fs.mkdirSync(先, { recursive: true });
束.forEach((b, i) => { const t = 始 + i * 1000, d = new Date(t + 9 * 3600e3), id = d.toISOString().slice(0, 19).replace(/-|:/g, '').replace('T', '-') + '-' + require('crypto').randomBytes(4).toString('hex').slice(0, 4), 文 = b.map((r) => r.文).join('\n'); fs.writeFileSync(path.join(先, '知らせ_' + id + '.json'), JSON.stringify({ 形: '知らせ1', id, だれ: '愛莉', 文, 時刻ms: t })); console.log('知らせ_' + id + '.json ' + 文.length + '字: ' + b.map((r) => r.題 || '続き').join(' / ')); });
