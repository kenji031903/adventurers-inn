// チャット 版68・71 の裏の手紙の試し（12-23 セツナ）。使い方:  node chat-koe/試し/裏の手紙の試し.js
// ・ブラウザなし（作りものの道具）。本物の宿・門・愛莉には触らない
// ・見る所: 裏の手紙は話に出さない・返事待ちに数えない・形なしで出す・届いたかを返す／写しの【けんじとの約束】と短い返事は出さない・ほかの返事は出る／ふだんの手紙は今までどおり
const fs = require('fs'), vm = require('vm');
const path = require('path'), 根 = path.resolve(__dirname, '..');
let 落ち = 0; const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + String(JSON.stringify(補)).slice(0, 300))); };
function 何でも() { const f = function () { return P; }; const P = new Proxy(f, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : k === 'then' ? undefined : k === 'length' ? 0 : P, apply: () => P, construct: () => P, set: () => true }); return P; }
const P = 何でも();
const 時計 = [], 聞き = {}, 出た = [], 行々 = [], 手元 = {}, 呼んだ = [];
let 手紙の答え = { 受けた: true, 答え: { id: '20261223-071000-abcd' } };
const 道具 = new Proxy({
  掲示板: { 出す: (k, d) => { 出た.push([k, d]); (聞き[k] || []).forEach(f => f(d)); }, 聞く: (k, f) => { (聞き[k] = 聞き[k] || []).push(f); } },
  合図: new Proxy({}, { get: (_, k) => String(k) }),
  しまう: { 読む: (k, d) => (k in 手元 ? 手元[k] : d), 書く: (k, v) => { 手元[k] = v; }, そろえて読む: (k, d) => d, そろえて書く: () => true, そろったら: () => { } },
  話: { 足す: (だれ, 文, o) => { const id = 'w' + 行々.length; 行々.push(Object.assign({ id, だれ, 文 }, o || {})); return id; }, 直す: (id, v) => { const y = 行々.find(r => r.id === id); if (y) Object.assign(y, v); return !!y; }, 全部: () => 行々.slice(), 前: () => [], 差し込む: (n) => { n.forEach(x => 行々.push(Object.assign({ id: 'w' + 行々.length }, x))); } },
  鍵: { 使える: () => true, 見本か: () => false },
  口: { 門がある: () => false, 知らせを聞く() { }, 動いたか: () => true, 線か: () => false, さわってから: () => 0, 閉じ中か: () => false, 呼ぶ: (道, d) => { 呼んだ.push([道, d]); return Promise.resolve(手紙の答え); }, 預ける: (頼, 荷札, o) => { 呼んだ.push([頼, 荷札]); return Promise.resolve(手紙の答え); }, 手紙: () => Promise.resolve({}), 順に送る: () => Promise.resolve({}), 送り箱に手を置く: () => { }, 門の帳: () => Promise.resolve({}) },
  道: new Proxy({}, { get: (_, k) => String(k) }),
  画面: { 毎: () => { }, ページを見せる: () => { } },
}, { get: (t, k) => (k in t ? t[k] : P) });
const 文書 = new Proxy({}, { get: (t, k) => k === 'hidden' ? false : P });
const ctx = { 土台: { 塊を登録: (h, f) => f(道具) }, document: 文書, window: 何でも(), navigator: 何でも(), location: 何でも(), localStorage: 何でも(), setTimeout: (f, ms) => { 時計.push([f, ms]); return 時計.length; }, setInterval: () => 0, clearTimeout: () => { }, console, Date, JSON, Math, Promise, Object, Array, String, Number, RegExp, Error, encodeURIComponent, decodeURIComponent, Event: function () { }, URL, Blob: function () { }, Image: function () { }, performance: { now: () => 0 } };
try { vm.runInNewContext(fs.readFileSync(根 + '/塊/チャット.js', 'utf8'), ctx); } catch (e) { console.log('読みこみで止まった: ' + e.message); process.exit(1); }
見る('答えを送る の聞き手がある', (聞き['答えを送る'] || []).length === 1);
const 様子 = () => 出た.filter(x => x[0] === '裏の手紙の様子').map(x => x[1].様子);
const 行の数 = 行々.length, 待ち前 = JSON.stringify(手元['待ち'] || []);
道具.掲示板.出す('答えを送る', { 文: '【けんじとの約束】版7（足した: 〔k-7〕）\n1. 〔k-7〕ためし\n（…）', 件: 1, 裏: true, 件名: '約束', 版: 7 });
setTimeout = global.setTimeout;
global.setTimeout(() => {
  見る('話の行を足さない（けんじの行も愛莉の待ちも出ない）', 行々.length === 行の数, 行々.slice(行の数));
  見る('返事待ちに数えない', JSON.stringify(手元['待ち'] || []) === 待ち前, 手元['待ち']);
  見る('本館へ手紙を出した（形なし・返事の形の頭なし）', 呼んだ.length === 1 && /^【けんじとの約束】版7/.test(JSON.stringify(呼んだ[0][1]).replace(/^[\s\S]*?"本文":"/, '')), 呼んだ.map(x => JSON.stringify(x[1]).slice(0, 200)));
  見る('様子: 送っている → 届けた', 様子().join('>') === '送っている>届けた', 様子());
  見る('裏の印に id を覚えた', (手元['裏の手紙の印'] || []).some(y => y.id === '20261223-071000-abcd' && y.件 === '約束' && y.版 === 7), 手元['裏の手紙の印']);
  const 写し = 聞き; // 写しの行々 は中の関数なので、引き出しの写し の答えで動かす
  手紙の答え = { 行: [
    { だれ: 'けんじ', 文: '【けんじとの約束】版7（足した: 〔k-7〕）\n1. 〔k-7〕ためし', 時刻ms: Date.now() - 2000 },
    { だれ: '愛莉', 文: '受けとったよ', 時刻ms: Date.now() - 1000, 続き: '20261223-071000-abcd' },
    { だれ: '愛莉', 文: 'ほかの話の返事だよ。これは出てほしい', 時刻ms: Date.now() },
    { だれ: 'けんじ', 文: '（09:10 に送った手紙）\n明日の予定おしえて\n\n（いまの手紙 09:11）\n【けんじとの約束】版8（足した: 〔k-8〕）\n1. 〔k-8〕まとめのためし\n（宿の ⚙ 設定の 📜 で直した一覧の全部。保管庫の写しをこれで置きかえてね）', 時刻ms: Date.now() + 1 },
    { だれ: 'けんじ', 文: '⚙【試しの結果】愛莉が置いた…\n・〇｜頼み999｜ひとつめ', 時刻ms: Date.now() + 3 },
    { だれ: 'けんじ', 文: '（09:20 に送った手紙）\n⚙【試しの結果】愛莉が置いた…\n・ちがった｜頼み999｜ふたつめ\n　けんじの一言: ずれてる\n\n（いまの手紙 09:21）\nお昼なに食べる？', 時刻ms: Date.now() + 4 },
    { だれ: '愛莉', 文: '明日は9時から会議だよ', 時刻ms: Date.now() + 2, 続き: '20261223-071000-abcd' } ] };
  const 前 = 行々.length;
  時計.filter(t => t[1] === 1500).forEach(t => { try { t[0](); } catch (e) { console.log('時計: ' + e.message); } });
  global.setTimeout(() => {
    const 新 = 行々.slice(前); console.log('呼んだ: ' + 呼んだ.map(x => x[0]).join(',') + ' 時計1500: ' + 時計.filter(t => t[1] === 1500).length);
    見る('写し: 【けんじとの約束】の手紙の行は出さない', !新.some(y => /けんじとの約束/.test(y.文)), 新);
    見る('写し: 裏の手紙への短い返事は出さない', !新.some(y => y.文 === '受けとったよ'), 新);
    見る('写し: ほかの返事は出る', 新.some(y => /これは出てほしい/.test(y.文)), 新);
    見る('写し(版71): まとめた けんじ の行は、約束の段だけ外してほかの手紙は出す', 新.some(y => y.だれ === 'けんじ' && /明日の予定おしえて/.test(y.文) && !/けんじとの約束|k-8/.test(y.文)), 新);
    見る('写し(版71): 裏の手紙の id に付いた本当の返事は短くても出す', 新.some(y => y.文 === '明日は9時から会議だよ'), 新);
    見る('写し(版80): 試しの答えの手紙は話に出さない・一緒に届いた言葉は出す', !新.some(y => /試しの結果|頼み999|ずれてる/.test(y.文) && !y.隠) && 新.some(y => y.だれ === 'けんじ' && /お昼なに食べる/.test(y.文)), 新);
    見る('様子: 受けとった', 様子().slice(-1)[0] === '受けとった', 様子());
    const 前2 = 行々.length;
    手紙の答え = { 受けた: true, 答え: { id: '20261223-071500-efgh' } };
    道具.掲示板.出す('答えを送る', { 文: '📮 進捗の答え', 件: 2 });
    global.setTimeout(() => {
      見る('ふだんの 答えを送る は今までどおり話に出て、返事待ちになる', 行々.length === 前2 + 2 && (手元['待ち'] || []).some(w => w.id === '20261223-071500-efgh'), [行々.slice(前2), 手元['待ち']]);
      console.log(落ち ? '落ち ' + 落ち : 'ぜんぶ○'); process.exit(落ち ? 1 : 0);
    }, 50);
  }, 80);
}, 50);
