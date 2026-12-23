// 円卓の会議の口調の試し（12-23 けんじ「口調が合ってないから、口調の決まりに合わせたい気もするけど」）。node chat-koe/試し/円卓の口調の試し.js
// ・外す: 名乗り・「〇〇の帽子の立場から」・「けんじ殿」を外す／中身は消さない ・門: 会議の時は 頭に別の子の人柄を重ねない・気持ちまで届く・ヒナタの意見を Gemini に送らない ・数: 1回の会議の字数と費用の目安
// 本物の鍵・AI には触らない（fetch は にせ）
const fs = require('fs'), os = require('os'), path = require('path'), { pathToFileURL } = require('url'), 根 = path.resolve(__dirname, '..', '..');
let 落ち = 0; const 見る = (n, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + n + (ok ? '' : ' ← ' + JSON.stringify(補))); };
const 読む = f => fs.readFileSync(path.isAbsolute(f) ? f : path.join(根, f), 'utf8');
// 人柄 を借りる
let 人柄 = null; new Function('土台', 'document', 読む('chat-koe/塊/人柄.js'))({ 塊を登録: (o, f) => f({ 人柄: { 預ける: x => { 人柄 = x; } }, 声: {}, マイク: {} }) }, {});
const 中 = 読む('chat-koe/塊/帽子の会議.js'), 関 = 名 => { const i = 中.indexOf('  function ' + 名 + '('), j = 中.indexOf('\n  }\n', i), k = 中.indexOf('}\n', i); return 中.slice(i, 名 === '書き方' ? k + 1 : j + 4); };
const { 外 } = new Function(関('書き方') + '\n' + 関('口上を外す') + '\nreturn { 外: 口上を外す };')();
// 作った頼みを、にせの口で集める
function 頼みたち(src, 議題, 札, 言々, 次) {
  const 帽 = src.slice(src.indexOf('  var 帽子たち = ['), src.indexOf('  ];', src.indexOf('  var 帽子たち = [')) + 4), 口 = src.match(/  var 口調 = \{\};.*\n/)[0], 一行 = 名 => src.match(new RegExp('  function ' + 名 + '\\(.*\\n'))[0], 塊 = 名 => { const i = src.indexOf('  function ' + 名 + '('); return src.slice(i, src.indexOf('\n  }\n', i) + 5); };
  const 色 = ['白', '黄', '黒', '緑'], 一枚 = (k, i) => ({ 子: ['ヒナタ', '奈央', 'ミスト', 'セツナ'][i], 文: 札[i], 待ち: false }), m = { 議題, 札: Object.fromEntries(色.map((k, i) => [k, 一枚(k, i)])), 巡: 言々.length ? [{ 言: 言々, 札: Object.fromEntries(色.map((k, i) => [k, Object.assign(一枚(k, i), 次 ? { 待ち: true, 文: '' } : { 文: '次の' + 札[i] })])) }] : [] };
  return new Function('道具', 'm', '次', `${帽}\n${口}\n${['回々', '書き方', '言の字', '新しい方から', '言い分', '言葉たち', '短く', '見せ名'].map(一行).join('')}${['はじめの本文', '次の本文', 'まとめの本文'].map(塊).join('')}
    return 帽子たち.slice(0, 4).map(function (h) { return { 子: h.子, 本文: 次 ? 次の本文(h, m, 1) : はじめの本文(h, m) }; }).concat(次 ? [] : [{ 子: '愛莉', 本文: まとめの本文(m, '愛莉') }]);`)({ 人柄 }, m, 次);
}
(async () => {
  // ---- 外す（写真にあった言い方と、似た言い方）
  const 例 = [
    ['ヒナタ', '白い帽子の立場から、事実だけ並べます。\n\n・わかっていること：食費が候補になる程度。', '・わかっていること：食費が候補になる程度。'],
    ['奈央', '奈央：黄色い帽子でお話ししますね。けんじが食べることを大事にしているのは、いいことですよね。', 'けんじが食べることを大事にしているのは、いいことですよね。'],
    ['ミスト', 'むっ、黒い帽子の立場から言わせてもらう。けんじ殿の食費を整理する前に、外食を洗い出すべきだ。', 'むっ、けんじの食費を整理する前に、外食を洗い出すべきだ。'],
    ['セツナ', '緑の帽子で言うなら、お金の整理は後回しにして「けんじの食いしんぼうを逆手に取る」案はどう？', 'お金の整理は後回しにして「ケンジの食いしんぼうを逆手に取る」案はどう？'],
    ['ヒナタ', '（ヒナタ）: おっ、分かっとるのは食費だけやな。', 'おっ、分かっとるのは食費だけやな。'], ['ヒナタ', '事実の役として、まず数字やな。レシートが3か月分いるで。', 'まず数字やな。レシートが3か月分いるで。'],
    ['ミスト', 'むっ、食費か。いいじゃないか。だが外食の回数を数えていないのが危ない。', 'むっ、食費か。いいじゃないか。だが外食の回数を数えていないのが危ない。'],
    ['奈央', '白い服も黒い服も、もう足りていますよ。けんじは食いしんぼうですからね。', '白い服も黒い服も、もう足りていますよ。けんじは食いしんぼうですからね。'], ['愛莉', 'えへへ、いけるいける〜♪', 'えへへ、いけるいける〜♪']
  ];
  例.forEach(([n, 前, 後]) => { const r = 外(前, n, '食費を整理したい'); 見る('外す（' + n + '）: ' + 前.slice(0, 16).replace(/\n/g, ' '), r === 後, r); });
  { const t = '黒い帽子の方が、けんじの髪に合うぞ。'; 見る('議題が帽子の話なら 帽子の言葉に触らない', 外(t, 'ミスト', '冬の帽子を買うなら何色？') === t, 外(t, 'ミスト', '冬の帽子を買うなら何色？')); }
  { const t = '白い帽子の立場から、無し。'; 見る('外すと からに近くなる時は そのまま', 外(t, 'ヒナタ', '食費') === t, 外(t, 'ヒナタ', '食費')); }
  // ---- 頼みの中身
  const 議題 = '食いしんぼうなけんじの、お金の使い道を整理したい', 札 = [...'白黄黒緑'].map(x => x + 'の意見' + 'あ'.repeat(136)), 赤 = '外食は減らしたくないなぁ';
  const 新 = 頼みたち(中, 議題, 札, [{ 文: 赤 }]);
  // ---- 2回目の頼み（けんじの返事を受けて）: 長い返事でも 門の2400字に入り、返事が全部届く
  { const 返 = 'この板は、書く所じゃなくて、みんなでながめて楽しむ所なんだ。静かめがいいな。'.repeat(8) + '返事の最後', 次 = 頼みたち(中, 議題.repeat(6), 札, [{ 宛: '白', 元: '0/白', 名: 'ヒナタ', 引: 札[0].slice(0, 60), 文: 返 }, { 文: 'みんなへもひとこと' }], true);
    次.forEach((x, i) => 見る(x.子 + ' の次の頼み: 返事と相手・自分の前の意見が入る・2400字まで', x.本文.length <= 2400 && x.本文.includes('返事の最後') && x.本文.includes('ヒナタの意見「') && x.本文.includes('みんなへもひとこと') && x.本文.includes('あなたの前の意見: ' + 札[i].slice(0, 20)) && x.本文.includes(人柄.雑談(x.子)), x.本文.length)); console.log('   次の頼みの字数 ' + 次.map(x => x.本文.length).join(' '));
    const ま = 頼みたち(中, 議題, 札, [{ 名: 'ヒナタ', 引: 'え', 文: 返 }]).pop().本文; 見る('長い返事があっても まとめに 4人の次の意見と返事が入る・2400字まで', ま.length <= 2400 && ま.includes('返事の最後') && [...'白黄黒緑'].every(k => ま.includes('次の' + k + 'の意見')), ま.length); }
  新.forEach(x => { 見る(x.子 + ' の頼みに 口調の要点と例が入る・ほかの子の分は入らない', x.本文.includes(人柄.雑談(x.子)) && 新.every(y => y.子 === x.子 || !x.本文.includes(人柄.雑談(y.子))), x.本文.slice(0, 200)); 見る(x.子 + ' の頼みに 帽子の名を出さない・呼び方が合っている', !/帽子/.test(x.本文.split('\n\n議題')[0]) && x.本文.includes('呼び方は「' + (x.子 === 'セツナ' ? 'ケンジ' : 'けんじ') + '」だけ'), x.本文.slice(0, 400)); });
  // ---- 門
  async function 門を(src, 印) {
    const 仮 = fs.mkdtempSync(path.join(os.tmpdir(), 'mon-')); fs.writeFileSync(path.join(仮, 'package.json'), '{"type":"module"}'); fs.writeFileSync(path.join(仮, 'cf.js'), 'export class DurableObject { constructor(c, e) { this.ctx = c; this.env = e; } }');
    for (const f of fs.readdirSync(根).filter(f => /^yado-.*\.js$/.test(f))) fs.writeFileSync(path.join(仮, f), (f === 'yado-gate.js' ? src : 読む(f)).replace(/'cloudflare:workers'/g, "'./cf.js'") + (f === 'yado-gate.js' ? '\nexport { 門のAI as __AI };' : ''));
    const m = await import(pathToFileURL(path.join(仮, 'yado-gate.js')).href); fs.rmSync(仮, { recursive: true, force: true }); return m.__AI;
  }
  const 呼 = []; let 返事 = 'おっ、分かっとるのは食費だけやな。'; globalThis.fetch = async (u, o) => { 呼.push([String(u), JSON.parse(o.body)]); return Response.json({ content: [{ type: 'text', text: 返事 }], usage: {} }); };
  const env = { GEMINI_KEY: 'nise', ANTHROPIC_KEY: 'nise', KURA: { getByName: () => ({ ai: async () => ({ ok: true }) }), idFromName: () => 'x', get: () => ({ ai: async () => ({ ok: true }) }) } };
  const 字数 = b => [].concat(b.system).map(x => x.text).join('').length + b.messages.reduce((a, x) => a + String(x.content).length, 0);
  async function 回す(門, 頼, 新か) { let 計 = 0; for (const x of 頼) { 呼.length = 0; const r = await 門(env, 'チャット/話す', JSON.stringify({ 本文: x.本文, 前: [], 宛先: 新か ? x.子 : '愛莉', 会議: 新か || undefined, 声: false })); x.返 = r; x.体 = 呼[0] && 呼[0][1]; x.先 = 呼[0] && 呼[0][0]; 計 += x.体 ? 字数(x.体) : 0; } return 計; }
  const 門 = await 門を(読む('yado-gate.js')), 後の字 = await 回す(門, 新, true);
  見る('5人とも Claude へ（ヒナタの意見も Gemini の無料枠に渡さない）', 新.every(x => /anthropic/.test(x.先)), 新.map(x => x.先));
  見る('門の頭に ほかの子の人柄が入らない', 新.every(x => !/愛莉: 明るく|ミスト: 凛|奈央: 頼れる|ヒナタ: 糸目/.test(x.体.system[0].text)), 新.map(x => x.体.system[0].text.slice(0, 40)));
  見る('まとめ役に 気持ちと4人分の意見が最後まで届く', 新[4].体.messages[0].content.includes(赤) && 新[4].体.messages[0].content.length === 新[4].本文.length, 新[4].本文.length);
  返事 = 'おすすめ: ' + 'い'.repeat(150) + '。\n質問: いつから始める？'; const r = await 門(env, 'チャット/話す', JSON.stringify({ 本文: 新[4].本文, 前: [], 会議: true })); 見る('まとめが長くても 質問まで残る', /いつから始める？$/.test(r.文), r.文);
  const ふ = await 門(env, 'チャット/話す', JSON.stringify({ 本文: 'やあ', 前: [], 宛先: '愛莉' })); 見る('ふだんの1対1は 今までどおり（150字・愛莉の人柄）', ふ.文.length <= 150 && /愛莉: 明るく/.test(呼[呼.length - 1][1].system[0].text), ふ);
  // ---- 数（1字を約1トークンと見る目安。Haiku 5.5: 読む $0.10・書く $0.50 / 100万）
  const 円 = (読, 書) => ((読 * 0.1 + 書 * 0.5) / 1e6 * 160).toFixed(3);
  console.log('   1回の会議で送る字（5回の合計・頭こみ）: 後 ' + 後の字 + '字');
  if (process.env.MISERU) 新.forEach(x => console.log('\n--- ' + x.子 + '\n' + x.本文));
  console.log(落ち ? '❌ 落ちた ' + 落ち + ' 件' : '✅ ぜんぶ通った'); process.exit(落ち ? 1 : 0);
})().catch(e => { console.log('❌ まちがい', e); process.exit(1); });
