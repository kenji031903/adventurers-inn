// 決まったセリフの声を作る（版1 2026-12-22 セツナ）。パソコンで動かす。AI は使わない
//   使い方:  node chat-koe/声/声を作る.js --箱 "<AIクエスト4>/個人データ/宿のデータ/宿のチャット" [--出す] [--数えるだけ] [--作り直す 名前] [--気持ち 名前]
// ・--気持ち 名前: その子のセリフを 気持ちを足した声でも作り、目録の「気持ち」に入れる（前からの声は 声 に残るので、宿の ⚙ 声 で いつでも戻せる）
// ・--気持ちだけ: --作り直す の子の 気持ちの分だけを作り直す（前からの声はさわらない）
// ・セリフは 塊/人柄.js の セリフたち から読む（ここには書かない）。まだ音が無いセリフだけを、見張りの「声の注文」の箱へ入れて、
//   見張りが作った 声/<id>/ の mp3 を chat-koe/声/<名前>/ に写し、目録.json に書く。声の割り当ては見張りの物そのまま＝宿の返事と同じ声
// ・見張りがまだ起きていない・代わりの声（VOICEVOX）になった時は、その音を使わずに 30秒おいて頼み直す（3回まで）
// ・--出す: 目録と音だけを commit して main へ push する（ほかの直しは入れない）
const fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto'), { spawnSync } = require('child_process');
const 引 = process.argv.slice(2), 気の子 = (引[引.indexOf('--気持ち') + 1] && 引.includes('--気持ち')) ? 引[引.indexOf('--気持ち') + 1] : '', ある = (k) => 引.includes(k), 値 = (k) => { const i = 引.indexOf(k); return i >= 0 ? 引[i + 1] : ''; };
const 声の所 = __dirname, 宿 = path.resolve(声の所, '..'), 根 = path.resolve(宿, '..'), 目録の道 = path.join(声の所, '目録.json');
const 待つ上限 = Number(process.env.KOE_MATSU_MS) || 180e3, やり直しの間 = Number(process.env.KOE_AIDA_MS) || 30e3;
// 見張りの読みのくせ（「あっ」「おっ」のあとに間を入れる）で切れてしまう言葉は、読ませる字だけ替える（セリフと目録の字はそのまま）
const 読み替え = [['あったか', 'アッタカ']];
// 読ませ方: 画面に出る字はセリフのまま、声に読ませる字だけ別に持つ（12-24 けんじ「休もっかぁ？ とか、言葉によっては効果的かも」）。'名「セリフ」': '読ませる字'
const 読ませ方 = {};
const 読ませる字 = (x) => 読ませ方[x.名 + '「' + x.文 + '」'] || 読み替え.reduce((s, [元, 先]) => s.split(元).join(先), x.文);
const 眠る = (ms) => new Promise((f) => setTimeout(f, ms));
const 読む = (p, d) => { try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch (e) { return d; } };

function セリフたち() {
  let 口 = null;
  const 土台 = { 塊を登録: (荷, f) => f({ 人柄: { 預ける: (x) => { 口 = x; } }, 声: {}, マイク: {} }) };
  vm.runInNewContext(fs.readFileSync(path.join(宿, '塊', '人柄.js'), 'utf8'), { 土台, Object, Array, String, Promise, Date });
  return 口.セリフたち();
}
const 印を作る = () => { const d = new Date(Date.now() + 9 * 3600e3).toISOString(); return d.slice(0, 10).replace(/-/g, '') + '-' + d.slice(11, 19).replace(/:/g, '') + '-' + crypto.randomBytes(4).toString('hex').slice(0, 4); };

async function 一つ作る(箱, x) {
  let わけ = '';
  for (let 回 = 0; 回 < 3; 回++) {
    if (回) await 眠る(やり直しの間);
    const id = 印を作る(), 注文 = path.join(箱, '声の注文', '注文_' + id + '.json'), 出 = path.join(箱, '声', id);
    fs.writeFileSync(注文 + '.tmp', JSON.stringify({ 形: '声注文1', id, who: x.名, 文: (x.気 ? '《気持ちの声 入》' : '《素の声》') + 読ませる字(x) })); fs.renameSync(注文 + '.tmp', 注文);
    const 始め = Date.now(); let j = null;
    while (Date.now() - 始め < 待つ上限) { await 眠る(500); j = 読む(path.join(出, '目録.json'), null); if (j && (j.済み || j.失敗)) break; }
    if (!j || !(j.済み || j.失敗)) { わけ = '見張りが' + Math.round(待つ上限 / 1000) + '秒で作らなかった（見張りが止まっているか、箱の道がちがう）'; try { fs.unlinkSync(注文); } catch (e) { } break; }
    if (j.失敗 || !(j.文 || []).length) { わけ = j.失敗 || '音が空'; continue; }
    if (j.文.some((y) => y.who !== x.名)) { わけ = 'ちがう子の声が来た'; continue; }
    const 本物 = x.気 ? /^Irodori-TTS:/ : /^AivisSpeech:/; // 気持ちの分は 気持ちの型の声だけ、ほかは 前からの声だけを受ける
    if (!(j.クレジット || []).length || j.クレジット.some((c) => !本物.test(c))) { わけ = '代わりの声（' + (j.クレジット || []).join('・') + '）になった。声の道具が起きるのを待つ'; continue; }
    const 音 = j.文.slice().sort((a, b) => a.n - b.n).map((y) => fs.readFileSync(path.join(出, path.basename(y.file))));
    if (音.some((b) => b.length < 500)) { わけ = '音が短すぎる'; continue; }
    return { 音, クレジット: j.クレジット };
  }
  throw new Error(わけ);
}
function 目録を書く(目) { const t = JSON.stringify(目, null, 1) + '\n'; fs.writeFileSync(目録の道 + '.tmp', t); fs.renameSync(目録の道 + '.tmp', 目録の道); }
function git(...a) { const r = spawnSync('git', ['-C', 根, ...a], { encoding: 'utf8' }); if (r.status !== 0) throw new Error('git ' + a[0] + ': ' + (r.stderr || r.stdout).trim().slice(0, 300)); return r.stdout.trim(); }

(async () => {
  const 素 = セリフたち(), 目 = 読む(目録の道, null) || { 形: '決まった声1', 声: {}, クレジット: [] }, 直す子 = 値('--作り直す');
  目.気持ち = 目.気持ち || {}; const 気の子たち = [...new Set([...Object.keys(目.気持ち), 気の子].filter(Boolean))], 全 = 素.concat(素.filter((x) => 気の子たち.includes(x.名)).map((x) => ({ ...x, 気: true }))), 棚 = (x) => (x.気 ? 目.気持ち : 目.声); // 気 = 気持ちを足した声の分。一度作った子は、セリフが増えた時も両方作る
  const そろう = (x) => { const a = (棚(x)[x.名] || {})[x.文]; return Array.isArray(a) && a.length && a.every((f) => fs.existsSync(path.join(声の所, f))); };
  const 作る = 全.filter((x) => (x.名 === 直す子 && (x.気 || !ある('--気持ちだけ'))) || !そろう(x));
  console.log('セリフ ' + 全.length + ' 個。作るのは ' + 作る.length + ' 個');
  if (ある('--数えるだけ')) { 作る.forEach((x) => console.log('  ' + x.名 + '「' + x.文 + '」')); return; }
  const 箱 = 値('--箱');
  if (作る.length && (!箱 || !fs.existsSync(path.join(箱, '声の注文')))) { console.log('❌ --箱 に「声の注文」のフォルダが見つからない: ' + 箱); process.exit(1); }
  const 落ち = []; let 番 = 0;
  await Promise.all([0, 1].map(async () => { // 2つずつ（見張りの返事の声の邪魔をしない）
    while (番 < 作る.length && 落ち.length < 3) {
      const x = 作る[番++];
      try {
        const r = await 一つ作る(箱, x), 版 = crypto.createHash('sha256').update(Buffer.concat(r.音)).digest('hex').slice(0, 10); // 名は音の中身から（30日覚えられるので、作り直したら名が替わる）
        fs.mkdirSync(path.join(声の所, x.名), { recursive: true });
        const 名々 = r.音.map((b, i) => { const f = x.名 + '/' + 版 + '_' + (i + 1) + '.mp3'; fs.writeFileSync(path.join(声の所, f), b); return f; });
        (棚(x)[x.名] = 棚(x)[x.名] || {})[x.文] = 名々; 目.クレジット = [...new Set([...(目.クレジット || []), ...r.クレジット])]; 目録を書く(目);
        console.log('✅ ' + x.名 + '「' + x.文 + '」' + (x.気 ? '（気持ち）' : ''));
      } catch (e) { 落ち.push(x); console.log('❌ ' + x.名 + '「' + x.文 + '」 ' + e.message); }
    }
  }));
  // もう使わないセリフの行と、どこからも指されない音を片づける
  const 今の = new Set(全.map((x) => x.名 + '\n' + x.文)), 指す = new Set();
  // 見本の紙が手本に使っている音も残す（気持ちの声の型は、その音を手本に作っている）
  const 見所 = path.join(声の所, '見本'); if (fs.existsSync(見所)) for (const f of fs.readdirSync(見所)) if (/\.json$/.test(f)) for (const y of fs.readFileSync(path.join(見所, f), 'utf8').match(/[^"'\/\s]+\/[0-9a-f]{10}_\d+\.mp3/g) || []) 指す.add(y);
  for (const 棚々 of [目.声, 目.気持ち]) for (const n of Object.keys(棚々)) for (const t of Object.keys(棚々[n])) if (!今の.has(n + '\n' + t)) delete 棚々[n][t]; else 棚々[n][t].forEach((f) => 指す.add(f));
  for (const n of Object.keys(目.声)) { const d = path.join(声の所, n); if (fs.existsSync(d)) for (const f of fs.readdirSync(d)) if (/^[0-9a-f]{10}_\d+\.mp3$/.test(f) && !指す.has(n + '/' + f)) fs.unlinkSync(path.join(d, f)); }
  目録を書く(目);
  const 残り = 全.filter((x) => !そろう(x)).length;
  console.log(残り ? '⚠ まだ ' + 残り + ' 個足りない。もう一度同じ命令で、足りない分だけ作る' : '✅ ' + 全.length + ' 個ぜんぶそろった');
  if (ある('--出す')) {
    git('add', '--', 'chat-koe/声');
    if (!spawnSync('git', ['-C', 根, 'diff', '--cached', '--quiet', '--', 'chat-koe/声']).status) console.log('出す物はなかった');
    else {
      git('commit', '-m', '宿の声: 決まったセリフの声 ' + (全.length - 残り) + '/' + 全.length, '--', 'chat-koe/声');
      git('pull', '--rebase', '--autostash', 'origin', 'main'); git('push', 'origin', 'HEAD:main'); console.log('✅ 出した ' + git('log', '--oneline', '-1'));
    }
  }
  process.exit(残り ? 1 : 0);
})();
