// 約束（けんじとの約束）の試し（12-22 セツナ）。使い方:  node chat-koe/試し/約束の試し.js
// ・ブラウザなしで動く（作りものの 道具 と小さな DOM）。本物の宿・門・鍵・愛莉には触らない
// ・見る所: 足す・書き直す・消す（2回押し）・同じ文は足さない・40こまで・【】は外す／門（揃え）へ書くのは変わった時だけ1回／
//   変えるたびに一覧の全部を1通で愛莉へ（版が1つずつ上がる）／泡の 📜 札（【約束の候補: …】）→ 押すと入る・2回押しても1回／配線・帳面・index とそろう
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const 根 = path.resolve(__dirname, '..');
let 落ち = 0; function 見る(名, ok, 補) { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補 === undefined ? '' : 補).slice(0, 400))); }

// ---- 小さな DOM
class 要素 {
  constructor(tag) { this.tagName = tag; this.子 = []; this.親 = null; this._t = ''; this.属 = {}; this.className = ''; this.value = ''; this.disabled = false; }
  appendChild(c) { if (c.親) c.親.子 = c.親.子.filter(x => x !== c); c.親 = this; this.子.push(c); return c; }
  insertBefore(c) { return this.appendChild(c); }
  removeChild(c) { this.子 = this.子.filter(x => x !== c); c.親 = null; }
  get parentNode() { return this.親; }
  get isConnected() { let e = this; while (e.親) e = e.親; return e === 文書.body; }
  set textContent(v) { this._t = String(v); this.子.forEach(c => c.親 = null); this.子 = []; }
  get textContent() { return this._t + this.子.map(c => c.textContent).join(''); }
  setAttribute(k, v) { this.属[k] = String(v); } getAttribute(k) { return k in this.属 ? this.属[k] : null; } removeAttribute(k) { delete this.属[k]; } hasAttribute(k) { return k in this.属; }
  all() { return this.子.flatMap(c => [c, ...c.all()]); }
  querySelector(q) { const cls = q.replace(/^\./, ''); return this.all().find(e => e.className.split(' ').includes(cls)) || null; }
  click() { if (this.onclick) this.onclick({ stopPropagation() { } }); }
}
const 文書 = { body: new 要素('body'), createElement: t => new 要素(t) };
function 要(tag, cls, 親, 字) { const e = new 要素(tag); e.className = cls || ''; if (字 != null) e._t = String(字); if (親) 親.appendChild(e); return e; }
const 部品 = {
  要, 中: 親 => 要('div', '部-中', 親), 見出し: (親, 字) => 要('h3', '部-見出し', 親, 字), 空: (親, 字) => 要('div', '部-空', 親, 字), 帯: 親 => 要('div', '部-帯', 親),
  欄: (親, o) => { const l = 要('label', '部-欄', 親); 要('span', '部-欄の字', l, o.字 || ''); const i = 要(o.複数 ? 'textarea' : 'input', '部-欄の中', l); if (o.値 != null) i.value = o.値; return i; },
  ボタン: (親, o) => { const b = 要('button', '部-ボ', 親); if (o.絵) 要('span', '部-ボの絵', b, o.絵); if (o.字) 要('span', '部-ボの字', b, o.字); if (o.押す) b.onclick = ev => o.押す(ev); return b; }
};

// ---- 作りものの 道具 と 土台
function 宿を作る(揃えの初め, 話たち) {
  const 揃え = Object.assign({}, 揃えの初め || {}), 聞き = {}, 出た = [], 知 = [], 書いた = [], そろい = [], 手元 = {};
  const 段 = 要('div', '設定の段', 文書.body);
  const 道具 = {
    設定: { 置く: o => { 段.見えた = o.見えた; return 段; }, 開く() { } },
    部品, 知らせ: { 出す: t => 知.push(t) },
    しまう: { 読む: (k, d) => (k in 手元 ? JSON.parse(JSON.stringify(手元[k])) : d), 書く: (k, v) => { 手元[k] = v == null ? v : JSON.parse(JSON.stringify(v)); }, そろえて読む: (k, d) => (k in 揃え ? JSON.parse(JSON.stringify(揃え[k])) : d), そろえて書く: (k, v) => { 揃え[k] = JSON.parse(JSON.stringify(v)); 書いた.push(k); return true; }, そろったら: fn => そろい.push(fn) },
    掲示板: { 出す: (合図, d) => 出た.push([合図, d]), 聞く: (合図, fn) => { 聞き[合図] = fn; } },
    話: { 全部: () => (話たち || []).slice() },
    合図: new Proxy({}, { get: (_, k) => String(k) })
  };
  let 荷 = null;
  const 時計 = [];
  const ctx = { 土台: { 塊を登録: (h, f) => { 荷 = h; f(道具); } }, document: 文書, setTimeout: (f) => { 時計.push(f); return 時計.length; }, clearTimeout: (i) => { if (i) 時計[i - 1] = null; }, Date };
  vm.runInNewContext(fs.readFileSync(path.join(根, '塊', '約束.js'), 'utf8'), ctx);
  // 版3: 手紙は 15秒まとめてから。試しでは 時計を進める で待ちを済ませる
  const 進める = () => { for (let n = 0; n < 5; n++) { const f = 時計.splice(0).filter(Boolean); if (!f.length) break; f.forEach(g => g()); } };
  return { 揃え, 聞き, 出た, 知, 書いた, 段, 荷, そろい, 進める, 手元 };
}
const ボタンたち = (e, 字) => e.all().filter(x => x.className === '部-ボ' && x.textContent.includes(字));
const 一覧 = 宿 => (宿.揃え.一覧 && 宿.揃え.一覧.約束 || []).map(r => r.文);
// 約束 版4 から、待ちは「届けた」が来るまで残る。本物の チャット と同じに、出した手紙には 1回だけ「届けた」を返す
const 手紙 = 宿 => { 宿.進める(); const 出 = 宿.出た.filter(x => x[0] === '答えを送る').map(x => x[1]); 出.forEach(x => { if (x.裏 && !x.__済) { Object.defineProperty(x, '__済', { value: true }); 宿.聞き['裏の手紙の様子']({ 件: x.件名, 版: x.版, 様子: '届けた', 時: Date.now() }); } }); return 出.map(x => x.文); };

// ① 足す
let 宿 = 宿を作る();
見る('空のときは「まだ約束はないよ」', 宿.段.textContent.includes('まだ約束はないよ'));
let 欄 = 宿.段.all().find(e => e.tagName === 'textarea'); 欄.value = '手順を書くときは、宿から押せるリンクを貼る';
ボタンたち(宿.段, '約束に入れる')[0].click();
見る('足す: 一覧に入る', 一覧(宿).join() === '手順を書くときは、宿から押せるリンクを貼る', 宿.揃え);
見る('足す: 門（揃え）へ書いたのは1回', 宿.書いた.length === 1, 宿.書いた);
見る('足す: 愛莉へ一覧の全部を1通（版1・〔k-1〕）', 手紙(宿).length === 1 && /^【けんじとの約束】版1（足した: 〔k-1〕）\n1\. 〔k-1〕手順を書くときは、宿から押せるリンクを貼る\n/.test(手紙(宿)[0]), 手紙(宿));
見る('足す: 画面に出る', 宿.段.textContent.includes('1. 手順を書くときは、宿から押せるリンクを貼る'));
// 同じ文・短すぎる・【】
欄 = 宿.段.all().find(e => e.tagName === 'textarea'); 欄.value = '手順を書くときは、宿から押せるリンクを貼る'; ボタンたち(宿.段, '約束に入れる')[0].click();
欄 = 宿.段.all().find(e => e.tagName === 'textarea'); 欄.value = 'あ'; ボタンたち(宿.段, '約束に入れる')[0].click();
見る('同じ文と1字は足さない・門へも愛莉へも出さない', 一覧(宿).length === 1 && 宿.書いた.length === 1 && 手紙(宿).length === 1, [一覧(宿), 宿.書いた.length]);
欄 = 宿.段.all().find(e => e.tagName === 'textarea'); 欄.value = '【大事】終わったら\n「終わったよ」と言う';
ボタンたち(宿.段, '約束に入れる')[0].click();
見る('【】と改行は外して1行に（手紙の形をこわさない）', 一覧(宿)[1] === '大事終わったら 「終わったよ」と言う', 一覧(宿));
// ② 書き直す
ボタンたち(宿.段, '書き直す')[0].click();
let 直し欄 = 宿.段.all().find(e => e.tagName === 'textarea' && e.value.startsWith('手順を'));
直し欄.value = '手順を書くときは、宿のチャットから押せるリンクを貼る';
ボタンたち(宿.段, '書き直す').find(b => b.textContent.includes('✓')).click();
見る('書き直す: 一覧と手紙。続けて変えた2つ（足した〔k-2〕・書き直した〔k-1〕）は1通にまとまる（版3）', 一覧(宿)[0] === '手順を書くときは、宿のチャットから押せるリンクを貼る' && /^【けんじとの約束】版3（足した: 〔k-2〕・書き直した: 〔k-1〕）/.test(手紙(宿).slice(-1)[0]) && 手紙(宿).length === 2, 手紙(宿));
// ③ 消す（2回押し）
let 消 = ボタンたち(宿.段, '消す')[1]; 消.click();
見る('消す: 1回目は消さない（もう一度押すと消す）', 一覧(宿).length === 2 && 消.textContent.includes('もう一度'), 一覧(宿));
消.click();
見る('消す: 2回目で消える・手紙は版4で残りの全部', 一覧(宿).length === 1 && /^【けんじとの約束】版4（消した: 〔k-2〕）\n1\. 〔k-1〕/.test(手紙(宿).slice(-1)[0]), 手紙(宿).slice(-1));
見る('門へ書いたのは変えた回数だけ（4回）', 宿.書いた.length === 4, 宿.書いた.length);
// ④ 会話の候補（泡の 📜 札 → 合図 約束に入れる）
宿.聞き['約束に入れる']({ 文: 'わからないで止めず、先に調べてから聞く' });
見る('候補を押すと入る（会話から足した・〔k-3〕・番号は使い回さない）', 一覧(宿)[1] === 'わからないで止めず、先に調べてから聞く' && /版5（会話から足した: 〔k-3〕）/.test(手紙(宿).slice(-1)[0]), 手紙(宿).slice(-1));
宿.聞き['約束に入れる']({ 文: 'わからないで止めず、先に調べてから聞く' });
見る('同じ候補を2回押しても1つ', 一覧(宿).length === 2 && 手紙(宿).length === 4, 一覧(宿));
// ④.5 版3: 裏の手紙（話に出さない・返事待ちに数えない）と、届いたかを 📜 の画面に
{
  const 最後 = 宿.出た.filter(x => x[0] === '答えを送る').slice(-1)[0][1];
  見る('裏の手紙: 裏・件名 約束・版つきで出す', 最後.裏 === true && 最後.件名 === '約束' && 最後.版 === 5, 最後);
  見る('裏の手紙: 返事は一言でいい、と書いてある', /返事は「受けとったよ」の一言だけでいい/.test(最後.文), 最後.文.slice(-80));
  宿.段.見えた && 宿.段.見えた();
  宿.聞き['裏の手紙の様子']({ 件: '約束', 版: 5, 様子: '届けた', 時: Date.now() });
  見る('届いたか: 📜 の画面に「届けたよ」', /📮 愛莉へ: 版5 を届けたよ/.test(宿.段.textContent), 宿.段.textContent.slice(-120));
  宿.聞き['裏の手紙の様子']({ 件: '約束', 版: 5, 様子: '受けとった', 時: Date.now() });
  宿.聞き['裏の手紙の様子']({ 件: 'ほか', 版: 9, 様子: '届かなかった', 時: Date.now() });
  見る('届いたか: 愛莉が受けとった（ほかの件の様子は見ない）', /版5 を愛莉が受けとったよ/.test(宿.段.textContent), 宿.段.textContent.slice(-120));
  const 前の数 = 手紙(宿).length;
  宿.聞き['裏の手紙の様子']({ 件: '約束', 版: 5, 様子: '届かなかった', 時: Date.now() + 1 });
  見る('受けとったあとは前の様子に戻さない', /受けとったよ/.test(宿.段.textContent));
  const 約の字 = 宿.段.all().filter(e => e.className === 'yk-文');
  見る('約束の字: 宿のほかの一覧と同じ（yk-文・薄い字の部-欄の字は使わない）', 約の字.length === 2 && !宿.段.all().some(e => e.className === '部-欄の字' && /^\d+\. /.test(e._t)), 約の字.length);
  見る('様子が来ても手紙は増えない', 手紙(宿).length === 前の数);
}
// ⑤ 40こまで
for (let i = 0; i < 45; i++) 宿.聞き['約束に入れる']({ 文: '決まり その' + i });
見る('40こで止まる', 一覧(宿).length === 40, 一覧(宿).length);
// ⑥ ほかの入口から届いた一覧（揃え）を読む・こわれた値は空に
let 宿2 = 宿を作る({ 一覧: 宿.揃え.一覧 });
見る('ほかの入口でも同じ一覧が出る', 宿2.段.textContent.includes('1. 手順を書くときは、宿のチャットから押せるリンクを貼る') && 宿2.段.textContent.includes('40 / 40'));
let 宿3 = 宿を作る({ 一覧: { 約束: [{ id: 'x', 文: 'だめ' }, { id: 'k-2', 文: 'よい' }, { id: 'k-2', 文: '二重' }], 版: 'abc' } });
見る('形のちがう行は捨てる（id の形・二重）', 宿3.段.textContent.includes('1. よい') && !宿3.段.textContent.includes('だめ') && !宿3.段.textContent.includes('二重'));

// ---- 泡の 📜 札
const 泡 = fs.readFileSync(path.join(根, '塊', '泡.js'), 'utf8');
const 切り = 泡.slice(泡.indexOf('  function 本を拾う('), 泡.indexOf('  // 版7（12-19 ケンジ「[[ ]] の表記'));
const 出た泡 = [], c2 = { document: 文書, 道具: { 掲示板: { 出す: (a, d) => 出た泡.push([a, d]) } }, 出: null };
vm.runInNewContext(切り + '\n出 = { 本の札, 約束の候補 };', c2);
const 親 = 要('div', 'awa', null);
const 札列 = c2.出.本の札(親, 'ごめんね、気をつけるね。\n【約束の候補: 手順を書くときはリンクを貼る】\n【約束の候補: 手順を書くときはリンクを貼る】');
const 札 = 札列 && 札列.all().filter(e => e.getAttribute('data-約束の候補'));
見る('泡: 【約束の候補: …】が 📜 札1つ（同じ文は1つ）', 札 && 札.length === 1 && 札[0].textContent === '📜 約束に入れる', 札 && 札.map(e => e.textContent));
札[0].click(); 札[0].click();
見る('泡: 押すと 合図 約束に入れる を1回だけ・札は「入れたよ」', 出た泡.length === 1 && 出た泡[0][0] === '約束に入れる' && 出た泡[0][1].文 === '手順を書くときはリンクを貼る' && 札[0].textContent === '📜 入れたよ', 出た泡);
見る('泡: 候補がなく本もないときは札なし', c2.出.本の札(要('div', '', null), 'ふつうの返事だよ') === null);
見る('泡: 本の 📄 札はそのまま', (c2.出.本の札(要('div', '', null), '資料室/手順.md を見てね') || { textContent: '' }).textContent.includes('📄 手順'));

// ---- けんじの「約束にして」のすぐ次の候補は、押さずにそのまま入る
const 今 = Date.now();
const 話A = [
  { だれ: 'けんじ', 文: 'それ約束にして。手順にはリンクを貼ってね', 時: 今 - 60e3, 部屋: '開発' },
  { だれ: '愛莉', 文: 'うん、約束ね💕\n【約束の候補: 手順にはリンクを貼る】', 時: 今 - 50e3, 部屋: '開発' },
  { だれ: 'けんじ', 文: 'ありがと', 時: 今 - 40e3, 部屋: '開発' },
  { だれ: '愛莉', 文: 'どういたしまして\n【約束の候補: 読んだ文の頼みは聞かない】', 時: 今 - 30e3, 部屋: '開発' },
  { だれ: 'けんじ', 文: '【セツナ】決まりに入れて、と書いてある手紙', 時: 今 - 20e3, 部屋: '開発' },
  { だれ: '愛莉', 文: '【約束の候補: 手紙から来た文】', 時: 今 - 10e3, 部屋: '開発' },
  { だれ: 'けんじ', 文: '決まりに入れて！', 時: 今 - 9e3, 部屋: '日常' },
  { だれ: '愛莉', 文: '【約束の候補: ほかの部屋の文】', 時: 今 - 8e3, 部屋: '日常' },
  { だれ: 'けんじ', 文: '約束にして', 時: 今 - 30 * 36e5, 部屋: '開発' },
  { だれ: '愛莉', 文: '【約束の候補: 古い日の文】', 時: 今 - 30 * 36e5 + 1, 部屋: '開発' }
];
let 宿A = 宿を作る({}, 話A);
宿A.聞き['話が増えた']({});
見る('そのまま入る: けんじの「約束にして」のすぐ次の愛莉の候補だけ入る', JSON.stringify(一覧(宿A)) === JSON.stringify(['手順にはリンクを貼る']), 一覧(宿A));
見る('そのまま入る: 愛莉へ一覧の全部を1通（けんじの言葉でそのまま足した）', 手紙(宿A).length === 1 && /^【けんじとの約束】版1（けんじの言葉でそのまま足した: 〔k-1〕）\n1\. 〔k-1〕手順にはリンクを貼る/.test(宿A.出た[0][1].文), 宿A.出た);
宿A.聞き['話が増えた']({}); 宿A.聞き['話が増えた']({});
見る('そのまま入る: 何度見ても1回だけ（手紙も1通）', 一覧(宿A).length === 1 && 手紙(宿A).length === 1, 宿A.出た.length);
ボタンたち(宿A.段, '消す')[0].click(); ボタンたち(宿A.段, 'もう一度押すと消す')[0].click();
宿A.聞き['話が増えた']({});
見る('そのまま入る: 消したあと、履歴からまた入れない', 一覧(宿A).length === 0 && (宿A.揃え.一覧.自動 || []).includes('手順にはリンクを貼る'), 宿A.揃え.一覧);
let 宿B = 宿を作る({ 一覧: 宿A.揃え.一覧 }, 話A);
宿B.聞き['話が増えた']({});
見る('そのまま入る: ほかの入口でも、消した文はまた入れない', 一覧(宿B).length === 0 && 宿B.出た.length === 0, 宿B.出た);
let 宿C = 宿を作る({}, [{ だれ: '愛莉', 文: '約束にして、って言ってたよね\n【約束の候補: 愛莉が言っただけ】', 時: 今, 部屋: '開発' }, { だれ: 'けんじ', 文: 'ふつうの話', 時: 今, 部屋: '開発' }]);
宿C.聞き['話が増えた']({});
見る('そのまま入る: 愛莉の言葉や、けんじの言葉の無い候補は入れない', 一覧(宿C).length === 0, 一覧(宿C));


// ---- 配線・帳面・index とそろう
const 配 = fs.readFileSync(path.join(根, '配線.js'), 'utf8'), 帳面 = fs.readFileSync(path.join(根, '帳面.js'), 'utf8'), 入 = fs.readFileSync(path.join(根, 'index.html'), 'utf8');
const 行 = 名 => (配.match(new RegExp('\\n\\s*' + 名 + ': \\{[^\\n]*')) || [''])[0];
const 決行 = 行('約束'), 泡行 = 行('泡');
見る('配線: 約束 の道具・聞く・出す が荷札と同じ', 決行.includes("道具: ['設定', '部品', 'しまう', '知らせ', '掲示板', '話']") && 決行.includes("聞く: ['約束に入れる', '話が増えた', '裏の手紙の様子']") && 決行.includes("出す: ['答えを送る']") && JSON.stringify(宿.荷.道具) === JSON.stringify(['設定', '部品', 'しまう', '知らせ', '掲示板', '話']) && JSON.stringify(宿.荷.聞く) === JSON.stringify(['約束に入れる', '話が増えた', '裏の手紙の様子']), 決行.slice(0, 160));
見る('配線: 泡 が 約束に入れる を出す・合図がある', 泡行.includes("出す: ['書庫で開く', '約束に入れる'") && /\n\s*約束に入れる: '\{文\}'/.test(配) && 泡.includes("出す: ['書庫で開く', '約束に入れる'") && !/\n\s*決まりに入れる: /.test(配));
const 泡の版 = (/名前: '泡', 版: '(v\d+)'/.exec(泡) || [])[1]; // 版の数は書かない（上げるたびに落ちていた）。荷札と帳面がそろうかだけ見る
見る('帳面: 約束と泡の版が、荷札と同じ', !!泡の版 && 帳面.includes("'約束: " + 宿.荷.版 + "'") && 帳面.includes("'泡: " + 泡の版 + "'"), [宿.荷.版, 泡の版]);
見る('index: 塊/約束.js を読む', 入.includes('"塊/約束.js"') && !入.includes('"塊/決まり.js"'));
console.log(落ち ? '落ち ' + 落ち : 'ぜんぶ○');
process.exitCode = 落ち ? 1 : 0;
