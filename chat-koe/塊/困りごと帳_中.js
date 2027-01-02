// 「困りごと帳」の画面の中身（版2）2027-01-02。塊/困りごと帳.js が、部屋を初めて開いた時に読む
//  ・きょう = まだ印の無いカードを1枚ずつ。右へ払うと やってみたい、上へ払うと できそう、左へ払うと いらない（下のボタンでも同じ。↩ で戻る）
//  ・好み = 払った枚数を 種類ごとに。数えるのも並び順も 門の機械（yado-komari.js の 好みを数える・きょうの順）。ここは描くだけ
//  ・多い声 = 日をまたいで出た同じ困りごとを、多い順に。数えるのは 門の機械（yado-komari.js の 多い声）
//  ・とっておき = 選んで「これで作る」→ Xの1本・売り物の案・サイトの1段 の下書き。公開はしない（X は 発信の下書きの列に入れるまで）。「やってみたい」と「できそう」は ここで両方付けられる
//  ・💼 これで作る = window.副業の作業場へ(カード) がある時だけ出る
//  ・指で動かす所は「払える」の1か所だけ。指もマウスも同じ1本（上へ払うので、横だけを見る共通の「指の払い」は使わない）
window.困りごと帳の中 = function (道具, 親) {
  var 部 = 道具.部品, 要 = 部.要, 今の面 = 'きょう', D = null, 誤 = '', 読中 = false, 見えて = false, 戻す列 = [], 選 = [], 作中 = '', 拾中 = false, 開 = {}, 送り列 = Promise.resolve();
  var 名々 = { や: 'やってみたい', で: 'できそう', 両: 'やってみたい・できそう' }, 何々 = [['X', '𝕏', 'Xの1本'], ['売り物', '🛍', '売り物の案'], ['サイト', '🌐', 'サイトの1段']];
  function 門(d) { return 道具.口.困りごと(d).then(function (r) { if (r && r.わけ && r.増えた == null) throw r; return r; }); }
  function 知(t) { 道具.知らせ.出す(t); }
  function わけ(e, 他) { return (e && e.わけ) || 他; }
  function 日の字(d) { var a = String(d).split('-'); return +a[1] + '/' + +a[2]; }

  if (!document.getElementById('ko-形')) { var st = 要('style', '', document.head,
    '.ko-場{flex:1 1 0;min-height:0;overflow:hidden auto;padding:8px 12px 24px;box-sizing:border-box}.ko-場>*{max-width:640px;margin-left:auto;margin-right:auto}' +
    '.ko-小{margin:0 0 8px;font-size:13px;line-height:1.6;color:var(--薄い文字)}.ko-題{margin:18px auto 8px;font-size:15px;font-weight:700}' +
    '.ko-上{display:flex;align-items:center;gap:8px;min-height:44px}.ko-上>p{flex:1;margin:0}.ko-種{align-self:flex-start;font-size:13px;line-height:1.5;padding:2px 10px;border:1px solid var(--枠);border-radius:99px;color:var(--薄い文字)}' +
    '.ko-包み{position:relative;padding:4px 0 18px}.ko-包み::before,.ko-包み::after{content:"";position:absolute;left:4%;right:4%;top:12px;bottom:10px;border:1px solid var(--枠);border-radius:var(--角);background:var(--面)}.ko-包み::before{left:8%;right:8%;bottom:3px}.ko-包み[data-残="1"]::before,.ko-包み[data-残="1"]::after,.ko-包み[data-残="2"]::before{display:none}' +
    '.ko-判{position:absolute;top:14px;padding:4px 12px;border:3px solid;border-radius:10px;background:var(--面);font-size:18px;font-weight:700;opacity:0;pointer-events:none}.ko-判[data-向=や]{left:14px;color:#d8447a;transform:rotate(-8deg)}.ko-判[data-向=い]{right:14px;color:#8a7a66;transform:rotate(8deg)}.ko-判[data-向=で]{top:auto;bottom:64px;left:50%;color:#3c8a35;transform:translateX(-50%)}' +
    '.ko-カード{border:1px solid var(--枠);border-radius:var(--角);background:var(--面);color:var(--文字);box-shadow:var(--光);padding:16px;margin:0 0 10px;box-sizing:border-box}' +
    '.ko-一枚{min-height:max(190px,calc(100vh - 440px));display:flex;flex-direction:column;gap:12px;margin:0;position:relative;z-index:1;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab;will-change:transform}.ko-言{margin:0;font-size:20px;font-weight:700;line-height:1.55;overflow-wrap:anywhere}.ko-欲{margin:0;font-size:15px;line-height:1.6;overflow-wrap:anywhere}.ko-元{margin:auto 0 0;font-size:13px;line-height:1.6;color:var(--薄い文字)}.ko-元 a{color:inherit;display:inline-flex;align-items:center;min-height:44px}' +
    '.ko-押々{display:grid;grid-template-columns:.9fr .95fr 1.25fr;gap:8px}.ko-押々>button,.ko-作々>button{min-width:0;min-height:52px;padding:6px 4px;font:inherit;font-size:15px;line-height:1.3;border:1px solid var(--枠);border-radius:var(--角);background:var(--面);color:var(--文字);cursor:pointer}.ko-押々>button:disabled,.ko-作々>button:disabled{opacity:.45;cursor:default}.ko-押々>button.ko-主{background:var(--差し色);border-color:var(--差し色);color:var(--差し色の上の字);font-weight:700}' +
    '.ko-選{display:block;width:100%;text-align:left;font:inherit;cursor:pointer}.ko-選[aria-pressed=true]{border-color:var(--差し色);box-shadow:inset 0 0 0 2px var(--差し色)}.ko-選>b,.ko-声>b{display:block;font-size:16px;line-height:1.55;overflow-wrap:anywhere}.ko-選>span,.ko-声>span{display:block;margin-top:4px;font-size:13px;line-height:1.55;color:var(--薄い文字);overflow-wrap:anywhere}' +
    '.ko-声{display:block;width:100%;text-align:left;font:inherit;color:inherit;background:none;border:0;padding:0;min-height:44px;cursor:pointer}.ko-元々{margin:10px 0 0;padding:10px 0 0;border-top:1px solid var(--枠);list-style:none}.ko-元々>li{padding:0 0 8px;font-size:14px;line-height:1.6}' +
    '.ko-作{position:sticky;bottom:-24px;background:var(--面);border:1px solid var(--枠);border-radius:var(--角);padding:10px;box-shadow:var(--光)}.ko-作>p{margin:0 0 8px;font-size:14px;font-weight:700}.ko-作々{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}' +
    '.ko-下 pre{margin:0 0 10px;white-space:pre-wrap;overflow-wrap:anywhere;font:inherit;font-size:15px;line-height:1.7}.ko-気{margin:0 0 10px;font-size:13px;line-height:1.6;color:var(--薄い文字)}.ko-下の押{display:flex;flex-wrap:wrap;gap:8px}.ko-場 button.部-ボ{min-height:44px}.ko-作々>button{white-space:pre-line}.ko-向々{display:grid;grid-template-columns:1.35fr 1.1fr .75fr;gap:8px;margin-top:8px}.ko-向々>button,.ko-主ボ{min-width:0;min-height:44px;padding:4px;font:inherit;font-size:14px;border:1px solid var(--枠);border-radius:var(--角);background:var(--面);color:var(--文字);cursor:pointer;white-space:nowrap}.ko-向々>button[aria-pressed=true]{border-color:var(--差し色);box-shadow:inset 0 0 0 1px var(--差し色);font-weight:700}.ko-主ボ{display:block;width:100%;margin:0 0 8px;min-height:52px;font-size:16px;font-weight:700;background:var(--差し色);border-color:var(--差し色);color:var(--差し色の上の字)}' +
    '.ko-好>h3{margin:0 0 8px;font-size:16px}.ko-好>p{margin:0 0 10px;font-size:15px;line-height:1.6;overflow-wrap:anywhere}.ko-棒{display:grid;grid-template-columns:92px minmax(0,1fr) 44px;align-items:center;gap:8px;font-size:14px;line-height:1.9}.ko-棒>i{display:block;height:12px;border-radius:6px;min-width:2px}.ko-棒>b{text-align:right;font-weight:400}.ko-押々>button{white-space:nowrap;padding-inline:4px}' +
    // 完成図の色（01-02）: カードと押す所は いつも紙の色。宿の色（暗い色も）が変わっても、紙の上の字が読めるように 字の色も いっしょに決める
    '.ko-カード,.ko-包み,.ko-押々,.ko-作{--面:#fffaf0;--枠:#c6a263;--文字:#3b2a1a;--薄い文字:#7a5a38;--角:16px;--差し色:#5f7f35;--差し色の上の字:#fff}.ko-カード{padding:12px 14px}.ko-一枚{gap:9px;box-shadow:0 3px 12px #0003}.ko-一枚 .ko-言{font-size:18.5px;line-height:1.45}.ko-一枚 .ko-欲{font-size:14.5px}' +
    '.ko-顔{display:flex;gap:9px;align-items:center}.ko-顔>.顔の丸{background:#fff;border:1px solid #c6a263;color:#7a5a30;pointer-events:none}.ko-顔>.顔の丸 img{width:100%;height:100%;object-fit:cover;-webkit-user-drag:none}.ko-顔>span:not(.顔の丸){min-width:0;background:#fff;border:1px solid #dcc596;border-radius:12px;padding:6px 10px;font-size:13.5px;line-height:1.45;overflow-wrap:anywhere}' +
    '.ko-合{border-radius:10px;padding:7px 10px;font-size:13.5px;line-height:1.5;background:#efe6d2;overflow-wrap:anywhere}.ko-合>b{display:block;font-size:12.5px}.ko-合[data-合="3"],.ko-合[data-合="2"]{background:#e2eecb;color:#2f4a1c;box-shadow:inset 0 0 0 1px #a9c47c}.ko-合[data-合="1"]{background:#f3ecc9}.ko-合[data-合="0"]{background:#f1dcd6;color:#7a231c}'); st.id = 'ko-形'; }

  親.textContent = ''; var 札 = 部.札たち(親, [{ 名: 'きょう', 絵: '🌱' }, { 名: '好み', 絵: '💗' }, { 名: '多い声', 絵: '📣' }, { 名: 'とっておき', 絵: '⭐' }], function (n) { 今の面 = n; 塗る(); 場.scrollTop = 0; }), 場 = 要('div', 'ko-場', 親);

  // ---------- 数える
  function 印(id) { return D && D.印[id] ? D.印[id].印 : ''; }
  function 値(id) { var x = D && D.印[id]; return !x ? null : x.印 === 'と' ? x.向 || 'や' : x.印; } // や・で・両（とっておき）／い／null。向の無い前からの印は やってみたい
  function まだ() { var 境 = new Date(Date.parse(D.きょう) - 6 * 864e5).toISOString().slice(0, 10); return D.カード.filter(function (c) { return !印(c.id) && c.日 >= 境; }).sort(function (a, b) { return a.日 < b.日 ? 1 : a.日 > b.日 ? -1 : 順(a) - 順(b); }); } // 新しい日から7日ぶん。その日の中は 門の決めた好みの順
  function 順(c) { var i = (D.順 || []).indexOf(c.id); return i < 0 ? 1e6 : i; }
  function とっておき() { return Object.keys(D.印).filter(function (k) { return D.印[k].印 === 'と'; }).sort(function (a, b) { return D.印[b].時 - D.印[a].時; }).map(function (k) { return D.印[k].札; }).filter(Boolean); }

  // ---------- 印を付ける（画面は先に変える。送れなかったら 元に戻して知らせる）
  function 付ける(c, 何, 戻し) { // 何 = や・で・両・い・null
    var 前 = D.印[c.id] || null, 前の値 = 値(c.id), と = !!何 && 何 !== 'い'; if (何) D.印[c.id] = { 印: と ? 'と' : 'い', 時: と && 前 && 前.印 === 'と' ? 前.時 : Date.now(), 札: c, 向: と ? 何 : undefined }; else delete D.印[c.id];
    if (!戻し) 戻す列.push({ c: c, 前: 前の値 }); if (!と) 選 = 選.filter(function (i) { return i !== c.id; }); 塗る();
    送り列 = 送り列.then(function () { return 門(と ? { する: '印', id: c.id, 印: 'と', 向: 何 } : { する: '印', id: c.id, 印: 何 || null }); }).then(function (r) { 好みを覚える(r.好み); }, function (e) { if (前) D.印[c.id] = 前; else delete D.印[c.id]; if (!戻し) 戻す列 = 戻す列.filter(function (x) { return x.c !== c; }); 塗る(); 知(わけ(e, 'しまえなかったから、元に戻したよ。電波を見て、もう一度押してね')); });
  }
  function 好みを覚える(列) { if (!列) return; D.好み = 列; 道具.しまう.書く('好み', 列); if (今の面 === '好み') { var y = 場.scrollTop; 塗る(); 場.scrollTop = y; } } // しまった写しは window.困りごとの好み() が返す
  function 戻す() { var x = 戻す列.pop(); if (x) 付ける(x.c, x.前, true); }

  // ---------- 払う（ここだけ。右 = やってみたい、上 = できそう、左 = いらない）。返す物 = ボタンから飛ばす口
  function 払える(板, 決まった) {
    var g = null, 済 = false, 判 = {}; ['や', 'で', 'い'].forEach(function (k) { 判[k] = 要('span', 'ko-判', 板, 名々[k] || 'いらない'); 判[k].setAttribute('data-向', k); 判[k].setAttribute('aria-hidden', 'true'); });
    function 置く(x, y) { 板.style.transform = x || y ? 'translate(' + x + 'px,' + y + 'px) rotate(' + Math.max(-12, Math.min(12, x / 22)) + 'deg)' : ''; var 上 = -y > Math.abs(x); 判.や.style.opacity = 上 ? 0 : Math.max(0, Math.min(1, x / 80)); 判.い.style.opacity = 上 ? 0 : Math.max(0, Math.min(1, -x / 80)); 判.で.style.opacity = 上 ? Math.min(1, -y / 80) : 0; }
    function 飛ばす(向, x, y) { if (済) return; 済 = true; 板.style.transition = 'none'; 置く(向 === 'で' ? x || 0 : x || (向 === 'や' ? 30 : -30), 向 === 'で' ? y || -30 : y || 0); 板.getBoundingClientRect(); 板.style.transition = 'transform .2s ease-out, opacity .2s'; 板.style.opacity = '.3'; if (向 === 'で') 置く(x || 0, -600); else 置く(向 === 'や' ? 600 : -600, y || 0); setTimeout(function () { 決まった(向); }, 180); }
    板.addEventListener('dragstart', function (e) { e.preventDefault(); });
    板.addEventListener('pointerdown', function (e) { if (済 || g || !e.isPrimary || e.button) return; g = { 号: e.pointerId, x: e.clientX, y: e.clientY, 前x: e.clientX, 前y: e.clientY, 時: e.timeStamp, 速x: 0, 速y: 0, 形: '', 流: 場.scrollTop }; });
    板.addEventListener('pointermove', function (e) {
      if (!g || e.pointerId !== g.号) return; var x = e.clientX - g.x, y = e.clientY - g.y, 間 = Math.max(1, e.timeStamp - g.時); g.速x = (g.速x + (e.clientX - g.前x) / 間) / 2; g.速y = (g.速y + (e.clientY - g.前y) / 間) / 2; g.前x = e.clientX; g.前y = e.clientY; g.時 = e.timeStamp;
      if (!g.形) { if (Math.hypot(x, y) < 8) return; g.形 = y > Math.abs(x) ? '流' : '払'; try { 板.setPointerCapture(e.pointerId); } catch (_) { } 板.style.transition = 'none'; }
      if (g.形 === '流') 場.scrollTop = g.流 - y; else 置く(x, y < 0 ? y : y / 3); // 下へは カードでなく 面が動く
    });
    function 終(e) {
      if (!g || e.pointerId !== g.号) return; var s = g, 止 = e.timeStamp - s.時 > 80, x = e.clientX - s.x, y = e.clientY - s.y; g = null; if (s.形 !== '払') return;
      var 先 = function (道, 速) { return Math.abs(道) < 48 || 止 ? 道 : 道 + Math.max(-1, Math.min(1, 速)) * 160; }, 横 = 先(x, s.速x), 上 = -先(y, s.速y); // 速く払った時は 行き先まで見る。48px より短い動きは いつも戻る
      if (e.type === 'pointerup') { if (上 > 100 && 上 > Math.abs(横)) return 飛ばす('で', x, y); if (Math.abs(横) > 100 && x * 横 > 0) return 飛ばす(横 > 0 ? 'や' : 'い', x, y < 0 ? y : y / 3); }
      板.style.transition = 'transform .2s ease-out'; 置く(0, 0);
    }
    板.addEventListener('pointerup', 終); 板.addEventListener('pointercancel', 終); return 飛ばす;
  }

  // ---------- 描く
  function 元を書く(台, c) { var p = 要('p', 'ko-元', 台, 日の字(c.日) + '・拾ったのは ' + c.だれ + '・'); var a = 要('a', '', p, c.元.名 + ' ↗'); a.href = /^https:\/\//.test(c.元.先) ? c.元.先 : '#'; a.target = '_blank'; a.rel = 'noopener noreferrer'; return p; }
  function 押す物(台, 字, 押す, 主) { var b = 要('button', 主 ? 'ko-主' : '', 台, 字); b.type = 'button'; b.onclick = 押す; return b; }
  // 顔のひとこと と 合い具合。どちらも 機械が決まった形から選ぶ（AIは使わない）。合い具合は 今まで払った枚数から
  var 合い名 = ['合わないかも', 'あと一歩', '合いそう', 'ぴったり'], 言々 = {
    3: ['これ、好きそうだなって思って拾ったよ', '見つけた時に、これだって思ったの'], 2: ['こういうの、気になるかなと思って', 'けっこう合うんじゃないかな'],
    1: ['ちょっと変わり種も入れてみたよ', 'まよったけど、いちおう拾ってみたよ'], 0: ['好みとはちがうかもだけど、困っている人がいたから', '念のため見せておくね'], 新: ['はじめての種類だよ。どうかな', '新しい種類を見つけてきたよ']
  };
  function 合いは(種) {
    var v = (D.好み || []).find(function (x) { return x.種類 === 種; }), 良 = v ? v.やってみたい + v.できそう : 0, 否 = v ? v.いらない : 0; if (!良 && !否) return { 段: '新', 名: 'はじめての種類', 文: 'まだ払ったことがないよ' };
    var 段 = !良 ? 0 : 良 <= 否 ? 1 : 良 >= 3 && 良 >= 否 * 3 ? 3 : 2; return { 段: 段, 名: 合い名[段], 文: '今まで やってみたい' + v.やってみたい + '・できそう' + v.できそう + '・いらない' + 否 };
  }
  function 顔を書く(台, c, 合) {
    var 頭 = 要('div', 'ko-顔', 台), 丸 = 道具.泡 && 道具.泡.顔の丸 ? 道具.泡.顔の丸(c.だれ, { 大きさ: 58 }) : null; if (丸) { var i = 丸.querySelector('img'); if (i) { i.draggable = false; i.loading = 'eager'; i.onerror = function () { 丸.textContent = String(c.だれ || '?').slice(0, 1); }; } 頭.appendChild(丸); }
    var 列 = 言々[合.段], 数 = 0; String(c.id).split('').forEach(function (s) { 数 += s.charCodeAt(0); }); 要('span', '', 頭, 列[数 % 列.length]);
  }
  function きょうを塗る() {
    var 列 = まだ(), c = 列[0];
    if (!c) {
      部.空(場, D.カード.length || とっておき().length ? 'きょうの分は全部見たよ。新しいカードは、毎朝8時すぎに増えるよ' : 'まだカードがないよ。毎朝8時すぎに、仕事の募集とお出かけの話から増えるよ');
      var g = 要('div', 'ko-下の押', 場); g.style.justifyContent = 'center'; if (戻す列.length) 部.ボタン(g, { 絵: '↩', 字: '1つ戻す', 形: '小', 押す: 戻す }); var h = 部.ボタン(g, { 絵: '🧺', 字: 拾中 ? '拾っているよ…' : 'いま拾ってみる', 形: '小', 押す: 拾う }); h.disabled = 拾中 || !D.残り.拾う; return;
    }
    var 頭 = 要('div', 'ko-上', 場); 要('p', 'ko-小', 頭, 'あと' + 列.length + '枚。カードを払うか、下のボタンで分けてね'); 部.ボタン(頭, { 絵: '↩', 字: '戻す', 形: '小', 押す: 戻す }).disabled = !戻す列.length;
    var 包 = 要('div', 'ko-包み', 場); 包.setAttribute('data-払いなし', ''); 包.setAttribute('data-残', Math.min(3, 列.length)); var 板 = 要('article', 'ko-カード ko-一枚', 包); 板.setAttribute('data-札', c.id);
    var 合 = 合いは(c.種類 || 'ほか'); 顔を書く(板, c, 合); 要('p', 'ko-言', 板, c.言); if (c.欲) 要('p', 'ko-欲', 板, '💡 ' + c.欲);
    var 合箱 = 要('div', 'ko-合', 板); 合箱.setAttribute('data-合', 合.段); 要('b', '', 合箱, 合.名 + (c.種類 ? '・' + c.種類 : '')); 合箱.appendChild(document.createTextNode(合.文)); 元を書く(板, c);
    var 飛ばす = 払える(板, function (向) { 付ける(c, 向); }), 押 = 要('div', 'ko-押々', 場); 押す物(押, '‹ いらない', function () { 飛ばす('い'); }); 押す物(押, '↑ できそう', function () { 飛ばす('で'); }); 押す物(押, 'やってみたい ›', function () { 飛ばす('や'); }, true);
  }
  function 副業へ(台, c, 形) { // 作業場の用意が無い時は ボタンを出さない
    if (typeof window.副業の作業場へ !== 'function') return null; var b = 要('button', 'ko-主ボ', 台, 形); b.type = 'button';
    b.onclick = function () { window.副業の作業場へ({ id: c.id, 題: c.言, 種類: c.種類 || 'ほか', 中身: c.欲 || '', 元: c.元 && c.元.名 !== 'お出かけの話' && /^https:\/\//.test(c.元.先) ? c.元.先 : '', 応募: c.応募 }); }; return b;
  }
  function 好みを塗る() {
    var 列 = D.好み || []; if (!列.length) { 部.空(場, 'まだ分からないよ。「きょう」のカードを払うと、ここに好みが貯まるよ'); return; }
    要('p', 'ko-小', 場, '払ったカードから機械が数えたよ。毎朝のカードは、上から順に並ぶよ'); var 大 = Math.max.apply(null, 列.map(function (v) { return Math.max(v.やってみたい, v.できそう, v.いらない); }));
    列.forEach(function (v) { var k = 要('section', 'ko-カード ko-好', 場); k.setAttribute('data-種', v.種類); 要('h3', '', k, (v.やってみたい && v.できそう ? '💞 ' : '') + v.種類); [['やってみたい', '#d8447a'], ['できそう', '#3c8a35'], ['いらない', '#8a7a66']].forEach(function (y) { var l = 要('div', 'ko-棒', k), b; 要('span', '', l, y[0]); b = 要('i', '', l); b.style.cssText = 'width:' + v[y[0]] / 大 * 100 + '%;background:' + y[1] + (v[y[0]] ? '' : ';visibility:hidden'); 要('b', '', l, v[y[0]] + '枚'); }); });
    要('p', 'ko-小', 場, '5枚に1枚は、まだ見ていない種類をまぜるよ');
    var 両 = とっておき().filter(function (c) { return 値(c.id) === '両'; }), w = 要('section', 'ko-カード ko-好', 場); 要('h3', '', w, '待ち'); if (!両.length) { 要('p', '', w, '「やってみたい」と「できそう」の両方が付いたカードが、ここに出るよ。両方付けるには、「とっておき」でカードを選んでね'); return; }
    両.slice(0, 5).forEach(function (c) { 要('p', '', w, '「' + c.言 + '」は、やってみたいし、できそう'); 副業へ(w, c, '💼 これで作る'); });
  }
  function 多い声を塗る() {
    if (!D.多い.length) { 部.空(場, 'まだ数えられないよ。同じ困りごとが 2日以上にまたがって出たら、ここに多い順で並ぶよ'); return; }
    要('p', 'ko-小', 場, '3か月のカード' + D.カード.length + '枚から、機械が数えたよ。押すと、元のカードが見えるよ');
    D.多い.forEach(function (x) {
      var k = 要('section', 'ko-カード', 場), b = 要('button', 'ko-声', k); b.type = 'button'; b.setAttribute('aria-expanded', 開[x.仲] ? 'true' : 'false'); 要('b', '', b, x.言); 要('span', '', b, '🗓 ' + x.日数 + '日・元のカード' + x.枚 + '枚' + (x.欲 ? '・💡 ' + x.欲 : '')); b.onclick = function () { 開[x.仲] = !開[x.仲]; var y = 場.scrollTop; 塗る(); 場.scrollTop = y; };
      if (!開[x.仲]) return; var u = 要('ul', 'ko-元々', k), 札々 = D.カード.filter(function (c) { return x.元.indexOf(c.id) >= 0; }).sort(function (a, b) { return a.日 < b.日 ? 1 : -1; }); 札々.forEach(function (c) { var l = 要('li', '', u); 要('div', '', l, c.言); 元を書く(l, c); });
      var 新 = 札々[0], 有 = 札々.some(function (c) { return 印(c.id) === 'と'; }), t = 部.ボタン(k, { 絵: '⭐', 字: 有 ? 'とっておきに入っているよ' : 'やってみたい', 形: '小', 押す: function () { 付ける(新, 'や'); } }); t.disabled = 有;
    });
  }
  function 字にする(x) { var m = x.中; return x.何 === 'X' ? m.文 : x.何 === '売り物' ? [m.名, m.だれに && 'だれに: ' + m.だれに].concat(m.中身.map(function (s) { return '・' + s; }), m.値段 ? '値段: ' + m.値段 : [], m.初めの1歩 ? '初めの1歩: ' + m.初めの1歩 : []).filter(Boolean).join('\n') : [m.見出し, m.文].concat(m.箇条.map(function (s) { return '・' + s; }), m.ボタン ? '［' + m.ボタン + '］' : []).filter(Boolean).join('\n'); }
  function とっておきを塗る() {
    var 列 = とっておき(); if (!列.length && !D.下書き.length) { 部.空(場, 'まだ無いよ。「きょう」のカードを右か上へ払うと、ここに貯まるよ'); return; }
    if (列.length) { 要('p', 'ko-小', 場, '作りたいカードを選んでね（5枚まで）'); 列.forEach(function (c) {
      var b = 要('button', 'ko-カード ko-選', 場); b.type = 'button'; b.setAttribute('aria-pressed', 選.indexOf(c.id) >= 0 ? 'true' : 'false'); b.setAttribute('data-札', c.id); 要('b', '', b, (選.indexOf(c.id) >= 0 ? '✓ ' : '') + c.言); 要('span', '', b, '⭐ ' + 名々[値(c.id)] + (c.種類 ? '・' + c.種類 : '')); 要('span', '', b, 日の字(c.日) + '・' + c.だれ + (c.欲 ? '・💡 ' + c.欲 : ''));
      b.onclick = function () { var i = 選.indexOf(c.id); if (i >= 0) 選.splice(i, 1); else if (選.length >= 5) { 知('一度に選べるのは5枚までだよ'); return; } else 選.push(c.id); var y = 場.scrollTop; 塗る(); 場.scrollTop = y; };
    }); }
    if (選.length || 作中) {
      var k = 要('div', 'ko-作', 場); 要('p', '', k, 作中 ? '「' + 作中 + '」を書いているよ。20秒くらい…' : 'これで作る（' + 選.length + '枚）').setAttribute('role', 'status'); var 一 = 選.length === 1 && !作中 && 列.find(function (x) { return x.id === 選[0]; }); if (一) 副業へ(k, 一, '💼 これで作る'); var g = 要('div', 'ko-作々', k); 何々.forEach(function (n) { 押す物(g, n[1] + '\n' + n[2], function () { 作る(n); }).disabled = !!作中; });
      if (一) { // やってみたい・できそう は 両方付けられる。両方とも外す時は「外す」
        var f = 要('div', 'ko-向々', k), 今値 = 値(一.id); [['や', 'で'], ['で', 'や']].forEach(function (y) { var 有 = 今値 === y[0] || 今値 === '両', t = 押す物(f, (有 ? '✓ ' : '') + 名々[y[0]], function () { if (今値 === y[0]) { 知('どちらか1つは付けておくよ。やめる時は「外す」を押してね'); return; } var s = 場.scrollTop; 付ける(一, 有 ? y[1] : '両'); 場.scrollTop = s; if (!有) 知('両方付いたよ。「好み」の 待ち に出るよ'); }); t.setAttribute('aria-pressed', 有 ? 'true' : 'false'); });
        押す物(f, '☆ 外す', function () { 付ける(一, null); 知('外したよ。「きょう」の ↩ で戻せるよ'); });
      }
    }
    if (D.下書き.length) { 要('h3', 'ko-題', 場, '📝 できた下書き'); D.下書き.forEach(下書きの札); }
  }
  function 下書きの札(x) {
    var n = 何々.find(function (y) { return y[0] === x.何; }) || ['', '📝', '下書き'], k = 要('section', 'ko-カード ko-下', 場), 字 = 字にする(x); k.setAttribute('data-下', x.id); var d = new Date(x.時); 要('p', 'ko-小', k, n[1] + ' ' + n[2] + '・' + (d.getMonth() + 1) + '/' + d.getDate()); 要('pre', '', k, 字); if (x.気 && x.気.length) 要('p', 'ko-気', k, '👀 出す前に見てね: ' + x.気.join('／')); var g = 要('div', 'ko-下の押', k);
    部.ボタン(g, { 絵: '📋', 字: '写す', 形: '小', 押す: function () { (navigator.clipboard ? navigator.clipboard.writeText(字) : Promise.reject()).then(function () { 知('写したよ'); }, function () { 知('写せなかったよ。字を長押しして選んでね'); }); } });
    if (x.何 === 'X') { var b = 部.ボタン(g, { 絵: '📣', 字: x.入れた ? '発信の下書きに入っているよ' : '発信の下書きに入れる', 形: '小', 押す: function () { b.disabled = true; 門({ する: 'Xへ', id: x.id }).then(function (r) { x.入れた = Date.now(); 知(r.新しく ? '発信の下書きに入れたよ。出すかどうかは、そこで決めてね' : 'もう同じのが入っているよ'); 塗る(); }, function (e) { b.disabled = false; 知(わけ(e, '入れられなかったよ。もう一度押してね')); }); } }); b.disabled = !!x.入れた; }
  }
  function 作る(n) {
    if (作中) return; 作中 = n[2]; var ids = 選.slice(); 塗る();
    送り列.then(function () { return 門({ する: '作る', 何: n[0], ids: ids }); }).then(function (r) { 作中 = ''; 選 = []; D.下書き.unshift(r.下書き); D.残り.作る = r.残り; 塗る(); if (今の面 === 'とっておき') { var e = 場.querySelector('[data-下="' + r.下書き.id + '"]'); if (e && e.scrollIntoView) e.scrollIntoView({ block: 'center' }); } if (!見えて) 知('🌱 ' + n[2] + 'の下書きができたよ'); },
      function (e) { 作中 = ''; 塗る(); 知(わけ(e, '書けなかったよ。少しあとで もう一度押してね')); });
  }
  function 拾う() {
    if (拾中) return; 拾中 = true; 塗る(); 門({ する: '拾う' }).then(function (r) { 拾中 = false; 知(r.増えた ? r.増えた + '枚 増えたよ' : r.わけ || '新しい困りごとは無かったよ'); 読む(); }, function (e) { 拾中 = false; 塗る(); 知(わけ(e, '拾えなかったよ。少しあとで もう一度押してね')); });
  }
  function 塗る() {
    場.textContent = ''; if (!D) { 部.空(場, 誤 || '読んでいるよ…'); if (誤) 部.ボタン(場, { 絵: '🔄', 字: 'もう一度', 押す: 読む }); return; }
    if (今の面 === 'きょう') きょうを塗る(); else if (今の面 === '好み') 好みを塗る(); else if (今の面 === '多い声') 多い声を塗る(); else とっておきを塗る();
  }
  function 読む() {
    if (読中) return; 読中 = true; 誤 = ''; if (!D) 塗る(); 送り列.then(function () { return 門({ する: '見る' }); }).then(function (r) { 読中 = false; D = r; 道具.しまう.書く('好み', D.好み || []); 選 = 選.filter(function (i) { return 印(i) === 'と'; }); 塗る(); }, function (e) { 読中 = false; 誤 = わけ(e, '読めなかったよ。電波を見て、もう一度押してね'); if (!D) 塗る(); });
  }
  札.光らせる('きょう');
  return { 名のり: null, 見えた: function () { 見えて = true; 読む(); }, 隠れた: function () { 見えて = false; } };
};
