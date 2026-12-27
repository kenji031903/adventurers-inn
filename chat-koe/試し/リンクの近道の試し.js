// 募集のリンクの下の近道（泡 版44）の試し。使い方: node chat-koe/試し/リンクの近道の試し.js（ブラウザは要らない。泡の 字だけを置く を切り出して、小さいにせの画面で動かす）
const fs = require('fs'), path = require('path'), vm = require('vm'); let 落ち = 0;
const 見る = (名, ok, 補) => { if (!ok) 落ち++; console.log((ok ? '✅ ' : '❌ ') + 名 + (ok ? '' : ' ← ' + JSON.stringify(補))); };
const 泡 = fs.readFileSync(path.join(__dirname, '..', '塊', '泡.js'), 'utf8'), 切 = (a, b) => 泡.slice(泡.indexOf(a), 泡.indexOf(b));
class 品 { constructor(t) { this.tag = t; this.子 = []; this.属 = {}; this.聞 = {}; this._字 = ''; } appendChild(x) { this.子.push(x); return x; } setAttribute(k, v) { this.属[k] = String(v); } getAttribute(k) { return k in this.属 ? this.属[k] : null; } addEventListener(k, f) { this.聞[k] = f; }
  get textContent() { return this._字 + this.子.map(x => x.textContent).join(''); } set textContent(v) { this._字 = v; this.子 = []; } get host() { return new URL(this.href).host; }
  押す() { const e = { 止: false, stopPropagation() { }, preventDefault() { this.止 = true; } }; this.聞.click.call(this, e); return e.止; } 全部(c) { return this.子.flatMap(x => (x.className === c ? [x] : []).concat(x.全部(c))); } }
function 描く(文, 小窓, 入り) {
  const 開いた = [], c = { document: { createElement: t => new 品(t), createTextNode: t => { const x = new 品('#'); x.textContent = t; return x; } }, location: { host: 'yado.test', href: '' }, window: 小窓 ? { YadoKomado: { openOutside: u => 開いた.push(u) } } : {}, 道具: { 小窓: { アプリの名前: p => 入り && p === 'jp.co.crowdworks.androidapp' ? 'アプリ' : '' } }, encodeURIComponent, 本: new 品('div') };
  vm.runInNewContext(切('  var リンクの形 =', '  // 版17: ``` の枠') + 切('  // 小窓ではスマホのブラウザで開く', '  // 版7: 読み上げの追い') + ';字だけを置く(本, ' + JSON.stringify(文) + ')', c);
  return { 本: c.本, 近: c.本.全部('awa-近道'), リ: c.本.全部('awa-リンク'), 開いた, 字: c.本.全部('awa-近道').map(x => x.getAttribute('data-字')) };
}
const A = 'https://crowdworks.jp/public/jobs/123', B = 'https://coconala.com/requests/456', C = 'https://coconala.com/job_matching/outsources/789';
let r = 描く('1. ひとつめ\n' + A + '\n\n2. ふたつめ\n' + B + '\n3. ' + C, true, true);
見る('1つ目の下に アプリとログイン、ほかは ログインだけ', r.字.join('｜') === '📱 アプリで開く｜🔑 ログイン｜🔑 ログインして開く｜🔑 ログインして開く', r.字);
見る('泡の字は変わらない（読み上げの追いが 泡を見つけられる）', r.本.textContent === '1. ひとつめ\n' + A + '\n\n2. ふたつめ\n' + B + '\n3. ' + C, r.本.textContent);
見る('小窓: どれも アプリの橋で開く', r.リ.concat(r.近).every(x => x.押す()) && r.開いた.length === 7, r.開いた);
見る('アプリは名指し。だめな時の行き先は もとのリンク', r.開いた[3] === 'intent://crowdworks.jp/public/jobs/123#Intent;scheme=https;package=jp.co.crowdworks.androidapp;S.browser_fallback_url=' + encodeURIComponent(A) + ';end', r.開いた[3]);
見る('ログインの住所', r.開いた[4] === 'https://crowdworks.jp/login' && r.開いた[5] === 'https://coconala.com/login?redirect_to=' + encodeURIComponent(B) && r.開いた[6] === 'https://coconala.com/login?redirect_to=' + encodeURIComponent(C), r.開いた);
r = 描く(A + '?ref=x', true, false); 見る('アプリが入っていない時は ログインだけ', r.字.join() === '🔑 ログイン', r.字);
r = 描く(A, false, false); 見る('ブラウザの宿: 新しいタブのまま（橋を呼ばない）', r.字.join() === '🔑 ログイン' && !r.近[0].押す() && r.近[0].target === '_blank', r.字);
r = 描く('https://crowdworks.jp/public/jobs/search?category_id=1 https://crowdworks.jp/public/jobs/12a https://crowdworks.jp.example.com/public/jobs/1 https://example.com/requests/1 https://coconala.com/users/1', true, true); 見る('一覧・ほかのページ・似た名のサイトには 付けない', r.リ.length === 5 && !r.近.length, r.字);
console.log(落ち ? '❌ ' + 落ち + ' 件' : '✅ 全部通った'); process.exit(落ち ? 1 : 0);
