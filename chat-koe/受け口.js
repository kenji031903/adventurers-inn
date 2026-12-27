// 受け口 版14 2026-12-25 セツナ（ケンジ「入力欄が打てないとかプルダウン選べないページ」）: 影の箱の中の日付も見張る・確かめる を宿の板へ
// 受け口 版13 2026-12-25 セツナ: デザイン帳も 荷物 の塊で写真を選ぶ・縮める。送れなかった絵は宿が預かって送り直す
// 受け口 版12 2026-12-25 セツナ: 写真を選ぶ・手元に写す・縮める を 荷物 の塊（ただ1つの所）へ渡せるように。台帳の道具に 荷物 がある塊だけ（まず 受け渡し箱）。
//   無い塊は前の作りのまま動く。送れなかった物は 土台の 送り箱 が預かって送り直す。送り直す前に もう届いているかを宿に聞くので、二重に入らない（預かる道）
// 受け口 版11 2026-12-23 セツナ: 株の見張りの 知らせ（動いた理由）の口を通す
// 受け口 版10 2026-12-23 セツナ: 控える道に 後で を足した（控えをすぐ出し、宿の新しい値が届いたら渡す。株の見張り v4 が使う）
// 受け口 版9 2026-12-23 セツナ（ケンジ「デザイン帳 これまで貯めた分が出てこない」）: 読む道は、だめなら自分で2回まで読み直し、それでもだめなら わけ をつけて断る。
//   宿が {わけ} だけを返した時（時間切れ・上限など）を「中身が0」と取り違えていた（空に見え、端末の控えまで空になっていた）
// 受け口 版8 2026-12-22 セツナ: カセットは1つだけ入る・開いているゲームは前へ出す（続けて押すと開かないことがあった）。合図が2回届いていたのを1回に
// 受け口 版7 2026-12-22 セツナ: 📦 受け渡し箱を後で読むに足した（層・設ける・縮めて blob・小窓・長い道の待ち）
// 受け口 版6 2026-12-22 セツナ（ケンジ「前の宿の道具が繋がらない」）: 古い塊の器の高さを受け口が自分で持つ（器の形）。戻り止めは 試し/古い道具の試し.js
// 受け口 版5 2026-12-21 セツナ（ケンジ「宿で音が出ない」）: 開いた時の曲が Chrome に断られたら、次にどこかを押した時に鳴らし直す
// 受け口 版4 2026-12-19: 🎯 目標100（100の目標リスト）を後で読むに足した（ケンジ「マスコットメニューに。古い宿からそのまま」）
// 受け口 版3 2026-12-19 セツナ（ケンジ「デザイン帳も前の宿から塊ごと」）: 端末の蔵 を持つ形に（Cache Storage「宿の蔵/<名>」）。デザイン帳の絵は2回目から端末の中から
// 受け口 版2 2026-12-19 セツナ（ケンジ「株とかもいい感じに。ページはそれの通りに。？ボタンで教えてくれる」）: 📈 株の見張り（株のシミュレーター）を後で読むに足した。
//   古い 紙のカード・紙の帯 の見た目を足した（古い塊みんなに効く）。開くのを速く: 控える表の道は、前の答えをすぐ見せて裏で読み直す（書いたら控えを捨てる）。
// 受け口（版1）2026-12-18 セツナ（ケンジ「アイコンが少ない。前の宿にあったデザイン帳とかゲームとか」）:
//   古い宿（v243 本館）の塊を、新しい宿の土台の上で「そのまま」動かす、ただ1つの薄い受け口。
//   古い塊は 本館.塊を登録(古い荷札, 始める) で書かれている。ここがそれを 土台.塊を登録 に包み直し、古い道具（席・画面・時計・モード・放送室…）を
//   新しい道具（席・画面・しまう・知らせ・掲示板・口）の上に作って渡す。古い塊の中身は書きかえない（絵の置き場の1行だけ）。
//  ・縦: 古い塊も新しい宿では1つの塊。帳面・台帳（配線.js）・index.html の並びに名前が載り、荷札は台帳と照らし合わされる。
//  ・横: 古い道具の差を埋めるのはここ1か所だけ。直すときはここだけ直せば、古い塊はみんな直る。
//  ・古い荷札 → 新しい荷札: 席はいつも ページ（窓で開く）。道具は 古い道具表 で置きかえ。合図は台帳の 合図 にあるものだけ（ないものは聞かない・出さない）。
//  ・宿の道: 古い サーバー.呼ぶ(すること) は、台帳の 宿の道 から [古い塊の名前, すること] の道を探して 口 で呼ぶ。台帳に無ければ「道がない」で断る。
//  ・ページ: 古い ページを開く は、その塊の窓の中に 影の箱（shadow root）を作って返す。古い 見た目 の CSS は影の中だけに効く（新しい宿の見た目を汚さない）。
//    窓を ✕ で閉じると古いページも閉じる（古い 閉じた が呼ばれて、ゲームは保存して止まる）。毎フレーム動くゲームは ― で畳んでも閉じる（スマホを温めない）。
//  ・放送室: BGM（ゲームの曲）は、ここの1つの audio だけで鳴らす。声（AIの声）はまだつないでいない（話す は鳴らずに終わる）。
//  ・軽さ: 大きいゲーム（ミストの伝説・星降りの陣・カードの塔）と占い・デザイン帳は 後で読む。起動では窓と合図の受けだけ作り、中身のファイル（約47万字）は
//    窓を開いた時か、聞く合図が来た時に初めて読む（ファミコンの窓を開いたら、カセットのゲームを先に読んでおく）。
(function () {
  'use strict';
  if (!window.土台) return;
  var 台帳 = window.配線の台帳 || { 合図: {} };
  // 古い道具 → 新しい道具（ここに無い古い道具は、この受け口が中で作る: 時計・モード・放送室・入力・マイク・手紙）
  var 古い道具表 = { 席: '席', 画面: '画面', しまう: 'しまう', 知らせ: '知らせ', 掲示板: '掲示板', サーバー: '口', 手紙: '口', 小窓: '小窓' };
  function 蔵を開く(名, o) {
    o = o || {}; var 数 = Math.max(4, +o.数 || 200), 器名 = '宿の蔵/' + String(名 || 'ふつう');
    var 使える = typeof caches !== 'undefined' && caches && typeof caches.open === 'function';
    function 器() { return caches.open(器名); }
    function 場所(鍵, 版) { return new URL('./__蔵/' + encodeURIComponent(名) + '/' + encodeURIComponent(String(鍵)) + (版 ? '?v=' + encodeURIComponent(版) : ''), location.href).href; }
    function 減らす(c) { return c.keys().then(function (ks) { var 多 = ks.length - 数; return 多 > 0 ? Promise.all(ks.slice(0, 多).map(function (k) { return c.delete(k); })) : null; }); }
    function 入れる(u, res) { return 器().then(function (c) { return c.put(u, res).then(function () { return 減らす(c); }); }).catch(function () { }); }
    return {
      読む: function (鍵) {
        if (!使える) return Promise.resolve(null);
        return 器().then(function (c) { return c.match(場所(鍵)); }).then(function (r) { return r ? r.json() : null; }).catch(function () { return null; });
      },
      置く: function (鍵, 値) {
        if (!使える) return Promise.resolve();
        var t; try { t = JSON.stringify(値); } catch (e) { return Promise.resolve(); }
        return 入れる(場所(鍵), new Response(t, { headers: { 'Content-Type': 'application/json' } }));
      },
      // 取る() → {b64, 型} を Blob にして置く。2回目からは端末の中から（サーバーを呼ばない）
      ファイルを出す: function (鍵, 取る, oo) {
        var 版 = oo && oo.版 || '', u = 場所(鍵, 版);
        function 新しく() {
          return Promise.resolve().then(取る).then(function (r) {
            if (!r || !r.b64) return null;
            var t = atob(r.b64), a = new Uint8Array(t.length); for (var i = 0; i < t.length; i++) a[i] = t.charCodeAt(i);
            var b = new Blob([a], { type: r.型 || r.mime || 'application/octet-stream' });
            if (使える) 入れる(u, new Response(b, { headers: { 'Content-Type': b.type } }));
            return b;
          });
        }
        if (!使える) return 新しく();
        return 器().then(function (c) { return c.match(u); }).then(function (r) { return r ? r.blob() : 新しく(); }, 新しく);
      }
    };
  }
  // （受け口が中で作る古い道具: 時計・モード・放送室・入力・マイク・手紙・端末の蔵）
  // 後で読む塊: [版, ファイル]。大きいゲームと占い・デザイン帳は、起動のときには読まない（窓を開いた時か、聞く合図が来た時に読む）
  var 後で読む = {
    'ミストの伝説': ['v2', '塊/ミストの伝説.js'], '星降りの陣': ['v7', '塊/星降りの陣.js'], 'カードの塔': ['v12', '塊/カードの塔.js'],
    '占い': ['v4', '塊/占い.js'], 'デザイン帳': ['v14', '塊/デザイン帳.js'], '株の見張り': ['v17', '塊/株の見張り.js'], '目標100': ['v14', '塊/目標100.js'],
    '受け渡し箱': ['v21', '塊/受け渡し箱.js']
  };
  // 後で読む塊のメニューの絵・分類（中身を読む前にメニューに出すので、ここに書く。古い宿と同じ絵）
  var 品の絵 = { 'ミストの伝説': '🗡️', '星降りの陣': '⭐', 'カードの塔': '🃏', '占い': '🔮', 'デザイン帳': '🎨', '株の見張り': '📈', '目標100': '🎯', '受け渡し箱': '📦' };
  // メニューに出す名前（古い宿のメニューの名前。塊の名前とちがうものだけ）
  var 品の名 = { '株の見張り': '株のシミュレーター', '目標100': '100の目標' };
  // 控える道: [塊の名前/すること] → 何ミリ秒まで前の答えをすぐ見せるか（裏で読み直して次に備える）。取り直す が付いた呼び出しは控えを使わない
  var 控える = { '株の見張り/様子': 3 * 24 * 3600e3 }; // 12-23: 後で が新しい値を届けるので、前の答えは3日前まで先に出してよい
  // 長い道: 大きい荷が通る道は、いつもの1分より長く待つ
  var 長い道 = { '受け渡し箱/置く': 180e3, '受け渡し箱/取り出す': 180e3, 'デザイン帳/足す': 180e3, 'デザイン帳/絵': 120e3, 'デザイン帳/切り抜く': 180e3 };
  // 読む道: 返事にこの鍵が無ければ「読めなかった」（空ではない）。だめなら 1.5秒・4秒 おいて読み直す（読むだけなので何度呼んでも同じ）
  var 読む道 = { 'デザイン帳/目録': '品', 'デザイン帳/小さい絵': '絵', '受け渡し箱/一覧': '品', '占い/帳を読む': 'ok' }, 読み直す間 = [1500, 4000];
  // わけ だけの返事は、宿まで届かなかったしるし（門や口が返す形）。古い塊が知っている {無: true} の形にそろえる
  function 返事をそろえる(r) { return r && typeof r === 'object' && r.わけ && !r.無 && Object.keys(r).every(function (k) { return k === 'わけ' || k === '混雑'; }) ? { 無: true, わけ: r.わけ } : r; }
  function 読み直しながら(札, 聞く) {
    var 鍵 = 読む道[札], n = 0;
    function 一度() {
      return 聞く().then(function (r) { if (r && !r.無 && Object.prototype.hasOwnProperty.call(r, 鍵)) return r; throw new Error(String(r && r.わけ || '返事が空')); })
        .catch(function (e) { if (n >= 読み直す間.length || /本人確認|鍵がまだない/.test(String(e && e.message))) throw e; var 待 = 読み直す間[n++]; return new Promise(function (ok) { setTimeout(ok, 待); }).then(一度); });
    }
    return 一度();
  }
  // 12-23 夜 けんじ「重さと速さ」: 後で読む物を、宿が落ち着いてから 手のあいた時に1つずつ端末へ取っておく（動かしはしない）。はじめて押した時に 読みこみを待たない。中身が変わった物だけ 次も取る。通信量をおさえる端末ではしない
  function 先に取る() {
    var c = navigator.connection || {}; if (c.saveData || /2g/.test(c.effectiveType || '') || navigator.onLine === false || !window.宿の住所) return;
    var 列 = Object.keys(後で読む).map(function (n) { return 後で読む[n][1]; }).concat(['塊/発信_中.js', '塊/お絵かき_中.js', '塊/いっしょに書く_中.js', '塊/編集の枠.js', '塊/作業場の案.js', '塊/話の切れ目.js', '塊/文書の直し.js', '塊/動画を服に_中.js', '塊/キャラクタープレビュー_中.js', '塊/さがす芯.js']);
    (function 次() { var f = 列.shift(); if (!f) return; var l = document.createElement('link'); l.rel = 'prefetch'; l.as = 'script'; l.href = window.宿の住所(f); l.onload = l.onerror = function () { l.remove(); setTimeout(次, 150); }; document.head.appendChild(l); })();
  }
  setTimeout(function () { if (typeof requestIdleCallback === 'function') requestIdleCallback(先に取る, { timeout: 10000 }); else 先に取る(); }, 12000);
  var 品の分類 = {};
  // 席が なし の古い塊（ほかの塊から合図で開くゲーム）は、メニューから押したとき この合図を自分に入れて開く
  var 席なし = { 'ミストの伝説': 1 };
  var 開く合図 = { 'ミストの伝説': ['カセットを入れた', { カセット: 'ミストの伝説' }] };
  // この塊の窓を開いたら、あとで要りそうな塊を先に読んでおく（ファミコン → カセットを入れてすぐ開くように）
  var 先に読む = { 'ファミコン': ['ミストの伝説', '星降りの陣', 'カードの塔'] };
  // この合図が来たら、自分の窓を閉じる（古い宿はページが1枚ずつだったので、カセットのゲームが開くとファミコンは閉じていた）
  var 合図で閉じる = { 'ファミコン': 'カセットが開いた' };
  // カセットから開いたゲームを ✕ で閉じたら、ファミコンの棚へ戻る（12-22 ケンジ「ゲーム3種はまとめよう」）
  var カセットの棚 = 'ファミコン', 棚を開く = null, 遊びを閉じる = {};
  // 毎フレーム絵を動かすゲームは、窓を ― で畳んだら閉じる（保存して止まる）。ほかは畳んでもそのまま
  var 畳むと閉じる = { 'ミストの伝説': 1, '星降りの陣': 1, 'カードの塔': 1 };

  // ---------------- 古い 部品 の見た目（v243 の 部品の見た目 から、古い塊が使う所だけ）。影の箱の中だけに効く
  var 部品の見た目 = [
    ':host{all:initial;display:block;position:relative;font-family:var(--字体,inherit);font-size:16px;color:var(--本館-文字);-webkit-tap-highlight-color:transparent;' +
      '--本館-床:#fbf4ea;--本館-面:#fffaf0;--本館-文字:#3b2f2a;--本館-薄い文字:#5e4f45;--本館-差し色:#b8862e;--本館-差し色2:#7aa6d8;--本館-枠:#d8c39a;--本館-あぶない:#d9534f;' +
      '--本館-影:0 2px 8px rgba(60,40,30,.18);--本館-丸み:14px;--本館-字:16px;--本館-ボタン:56px;--本館-小ボタン:44px;--本館-タブの高さ:46px;--本館-帯:24px;--本館-kb:0px;' +
      '--本館-吹きの地:#fffdf8;--本館-吹きの字:#4a3a3a;--本館-吹きの枠:#8a6a3a;--本館-吹きの名:#c0587a;' +
      '--本館-紙の地:#fffaf0;--本館-紙の地2:#fffdf8;--本館-紙の字:#4a3625;--本館-紙の薄い字:#7a6450;--本館-紙の見出し:#3b2a1a;--本館-紙の枠:#8a6a3c;' +
      '--本館-木の地:#7a5230;--本館-木の濃い:#2e1a0b;--本館-木の字:#f6e7c4;--本館-木の今:#8a6a3c;--本館-木の今の枠:#5a4128;--本館-木目:none;--本館-木の丸み:10px;' +
      '--本館-着-面:#efe0bc;--本館-着-地:#e2cd9d;--本館-着-枠:#b8955a;--本館-着-字:#3b2a1c;--本館-着-薄:#5c4936;--本館-着-濃:#3a2412;--本館-着-主:#7a5538;--本館-着-星:#f6dc8c;--本館-着-乗:#fff3dc;' +
      '--本館-半窓-窓の高さ:calc(100% + 140px);--本館-半窓-窓の最小:420px;--本館-半窓-絵の高さ:40vh}',
    '*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}',
    ':where(button,[role=button],a,summary,label,img,svg){-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}',
    ':where(input,textarea,[contenteditable]){-webkit-user-select:text;user-select:text}',
    '.塊のページ{position:absolute;inset:0;overflow-y:auto;overflow-x:hidden}',
    '.本館部品-木のボタン,.本館部品-木のタブ>button{position:relative;margin:0;min-width:0;font:inherit;font-weight:700;line-height:1.15;color:var(--本館-木の字);text-shadow:0 1px 2px #000;border:2px solid var(--本館-木の濃い);border-radius:var(--本館-木の丸み);background:linear-gradient(#ffffff26,#00000040),var(--本館-木の地);box-shadow:inset 0 1px 0 #ffffff40,inset 0 -2px 0 #0000004d,0 3px 0 var(--本館-木の濃い),0 4px 6px #0006;cursor:pointer;touch-action:manipulation}',
    '.本館部品-木のボタン{min-height:var(--本館-小ボタン);padding:0 12px}',
    '.本館部品-木のボタン:active,.本館部品-木のタブ>button:active{transform:translateY(3px);box-shadow:inset 0 1px 0 #ffffff26,0 0 0 var(--本館-木の濃い)}',
    '.本館部品-木のボタン:disabled,.本館部品-木のタブ>button:disabled{opacity:.5;cursor:default;transform:none}',
    ':where(.本館部品-タブの帯){display:flex;gap:4px}',
    '.本館部品-木のタブ{display:flex;gap:4px}',
    '.本館部品-木のタブ>button{flex:1 1 0;min-width:0;min-height:var(--本館-タブの高さ,46px);padding:0 4px;border-radius:8px;white-space:nowrap}',
    '.本館部品-木のタブ>button[aria-selected="true"],.本館部品-木のタブ>button[aria-pressed="true"]{background:var(--本館-木の今);color:#fff;border-color:var(--本館-木の今の枠)}',
    '.本館部品-たたみ{border:1px solid var(--本館-紙の枠);border-radius:10px;background:var(--本館-紙の地);color:var(--本館-紙の字);margin:0 0 8px;text-align:left}',
    '.本館部品-たたみ>summary{display:flex;align-items:center;gap:8px;min-height:var(--本館-小ボタン);padding:0 12px;font-weight:700;color:var(--本館-紙の見出し);list-style:none;cursor:pointer}',
    '.本館部品-たたみ>summary::-webkit-details-marker{display:none}',
    '.本館部品-たたみ>summary::after{content:"▸";flex:none;transition:transform .15s}',
    '.本館部品-たたみ[open]>summary::after{transform:rotate(90deg)}',
    '.本館部品-たたみの題{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.本館部品-たたみ>summary .本館部品-薄い字{flex:none;font-size:12px;color:var(--本館-紙の薄い字)}',
    '.本館部品-たたみの中{display:flex;flex-direction:column;gap:8px;padding:4px 12px 10px}',
    '.本館部品-たたみの頭{display:flex;gap:8px;margin:0 0 8px}',
    '.本館部品-たたみの頭>button{flex:1;min-width:0;min-height:var(--本館-小ボタン);margin:0;padding:0 8px;font:inherit;font-size:14px;color:var(--本館-紙の字);background:var(--本館-紙の地);border:1px solid var(--本館-紙の枠);border-radius:10px;cursor:pointer}',
    '.本館部品-紙のカード{background:radial-gradient(120% 80% at 50% 0,var(--本館-紙の地2),var(--本館-紙の地));color:var(--本館-紙の字);border:1px solid var(--本館-紙の枠);border-radius:var(--本館-丸み);box-shadow:0 2px 8px #0003;padding:12px}',
    '.本館部品-木型の札{position:relative;border-radius:10px;padding:14px 14px 16px;background:radial-gradient(ellipse at 30% 20%,var(--本館-着-面,#efe0bc),var(--本館-着-地,#e2cd9d) 70%,var(--本館-着-地,#d4bb86));border:1px solid var(--本館-着-枠,#b8955a);box-shadow:0 6px 18px rgba(0,0,0,.45)}',
    '.本館部品-型のボタン{font:inherit;font-size:14px;border-radius:10px;border:1px solid var(--本館-着-濃,#2a1a0e);background:linear-gradient(180deg,var(--本館-着-主,#7a5538),var(--本館-着-主,#5a3a22));color:var(--本館-着-乗,#fff3dc);cursor:pointer;box-shadow:0 2px 4px rgba(0,0,0,.35)}',
    '.本館部品-紙の帯{background:var(--本館-紙の地);color:var(--本館-紙の見出し);border:1px solid var(--本館-紙の枠);border-radius:10px;padding:8px 12px;font-weight:700}',
    '.本館部品-紙のカード .本館部品-薄い字,.本館部品-紙の帯 .本館部品-薄い字{color:var(--本館-紙の薄い字)}',
    '.品-聞く欄{position:sticky;bottom:0;display:flex;gap:6px;padding:8px;background:var(--本館-紙の地);border-top:1px solid var(--本館-紙の枠);z-index:50}',
    '.品-聞く欄 textarea{flex:1;min-width:0;min-height:44px;font:inherit;font-size:15px;padding:8px;border:1px solid var(--本館-紙の枠);border-radius:10px;resize:none}',
    '.品-聞く欄 button{min-width:64px;font:inherit;font-weight:700;border-radius:10px;border:1px solid var(--本館-木の濃い);background:var(--本館-木の地);color:var(--本館-木の字)}',
    'html[data-軽く] *,:host-context(html[data-軽く]) *{animation:none!important;transition:none!important}'
  ].join('\n');

  // ---------------- 古い 画面 の部品（v243 の たたむ段・タブ・ゲージ と同じ形。中身を短くした写し）
  function 属を付ける(el, 属) { if (属) Object.keys(属).forEach(function (k) { el.setAttribute(k, String(属[k])); }); }
  function たたむ段(親, o) {
    o = o || {};
    var d = document.createElement('details'); d.className = '本館部品-たたみ' + (o.札 ? ' ' + o.札 : ''); 属を付ける(d, o.属);
    var 前 = !!o.開く; if (前) d.open = true;
    var sm = document.createElement('summary'); d.appendChild(sm);
    var 題 = document.createElement('span'); 題.className = '本館部品-たたみの題'; 題.textContent = String(typeof o.題 === 'function' ? o.題() : o.題 == null ? '' : o.題); sm.appendChild(題);
    function 今の字() { try { return String(typeof o.今 === 'function' ? o.今() : o.今 == null ? '' : o.今); } catch (e) { return ''; } }
    var 今 = null; if (o.今 != null) { 今 = document.createElement('span'); 今.className = '本館部品-薄い字' + (o.今の札 ? ' ' + o.今の札 : ''); 今.textContent = 今の字(); sm.appendChild(今); }
    var 中 = document.createElement('div'); 中.className = '本館部品-たたみの中'; d.appendChild(中);
    function 知らせる() { if (!!d.open === 前) return; 前 = !!d.open; if (typeof o.変わった === 'function') try { o.変わった(前); } catch (e) { } }
    d.ontoggle = 知らせる; if (親) 親.appendChild(d);
    return { 箱: d, 中: 中, 見せる: function () { if (今) 今.textContent = 今の字(); }, 開閉: function (b) { d.open = !!b; 知らせる(); }, 開いている: function () { return !!d.open; } };
  }
  function たたむ段の頭(親, 段たち, o) {
    o = o || {};
    var 頭 = document.createElement('div'); 頭.className = '本館部品-たたみの頭'; if (親) 親.appendChild(頭);
    [['全部ひらく', true], ['全部たたむ', false]].forEach(function (x) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = x[0]; 頭.appendChild(b);
      b.onclick = function () { try { (typeof 段たち === 'function' ? 段たち() : 段たち || []).forEach(function (s) { if (s && s.開閉) s.開閉(x[1]); }); } catch (e) { } if (typeof o.後 === 'function') try { o.後(x[1]); } catch (e) { } };
    });
    return 頭;
  }
  function タブ(親, 項目たち, o) {
    o = o || {};
    var 群 = o.役 === 'group', 帯 = document.createElement('div');
    帯.className = '本館部品-タブの帯' + (o.素 ? '' : ' 本館部品-木のタブ') + (o.札 ? ' ' + o.札 : '');
    帯.setAttribute('role', 群 ? 'group' : 'tablist'); if (o.名) 帯.setAttribute('aria-label', String(o.名)); 属を付ける(帯, o.属);
    var 今の鍵 = o.今 == null ? null : String(o.今), ボタン = {}, ボタンたち = [], 項目の鍵 = {};
    function 印す() {
      if (o.印さない) return;
      ボタンたち.forEach(function (b) {
        if (b.hasAttribute('data-本館-タブの切替')) return;
        var 今か = String(b.getAttribute('data-本館-タブ')) === 今の鍵;
        b.setAttribute(群 ? 'aria-pressed' : 'aria-selected', 今か ? 'true' : 'false'); if (o.今の札) b.classList.toggle(o.今の札, 今か);
      });
    }
    var api = {
      帯: 帯, ボタン: ボタン, ボタンたち: ボタンたち, 今: function () { return 今の鍵; }, 描き直す: 印す,
      選ぶ: function (鍵, 知らせるか) { 鍵 = 鍵 == null ? null : String(鍵); 今の鍵 = 鍵; 印す(); if (知らせるか && typeof o.選んだ === 'function' && 鍵 != null) o.選んだ(鍵, 項目の鍵[鍵], ボタン[鍵]); }
    };
    (項目たち || []).forEach(function (x) {
      if (!x) return;
      var b = document.createElement('button'); b.type = 'button'; if (!群) b.setAttribute('role', 'tab');
      if (x.札) b.className = x.札; if (x.title) b.title = String(x.title);
      b.setAttribute('data-本館-タブ', String(x.鍵)); 属を付ける(b, x.属);
      if (typeof x.中身を作る === 'function') x.中身を作る(b); else b.textContent = String(x.題 == null ? '' : x.題);
      帯.appendChild(b); ボタンたち.push(b); ボタン[String(x.鍵)] = b; 項目の鍵[String(x.鍵)] = x;
      if (x.切替) { b.setAttribute('data-本館-タブの切替', '1'); if (!群) b.removeAttribute('role'); b.addEventListener('click', function () { if (typeof x.押す === 'function') x.押す(b); }); return; }
      b.addEventListener('click', function () { api.選ぶ(String(x.鍵), true); });
    });
    印す(); if (親) 親.appendChild(帯);
    return api;
  }
  function ゲージ(親, o) {
    o = o || {};
    var 箱 = o.箱なし ? 親 : document.createElement(o.箱の種類 || 'div');
    if (!o.箱なし) { if (o.札) 箱.className = o.札; if (親) 親.appendChild(箱); }
    var 中 = document.createElement(o.中の種類 || 'i'); if (o.中の札) 中.className = o.中の札; 箱.appendChild(中);
    属を付ける(箱, o.属); 属を付ける(中, o.中の属);
    function 置く(割合) { var n = typeof 割合 === 'number' ? 割合 : 割合 == null || 割合 === '' ? NaN : Number(割合), 幅 = isFinite(n) ? Math.max(0, Math.min(100, n)) + '%' : ''; if (中.style.width !== 幅) 中.style.width = 幅; return 幅; }
    if (o.割合 !== undefined) 置く(o.割合);
    return { 箱: 箱, 中: 中, 置く: 置く, 今: function () { return 中.style.width; } };
  }

  // ---------------- BGM（ゲームの曲）: 宿じゅうで audio は1つだけ。v243 の BGMの口（流す・止める・音量）と同じ形
  var 曲 = { a: null, 針: 0, 場: null };
  function 音を寄せる(a, 先, 秒, 終わり) {
    clearInterval(曲.針); var 元 = a.volume, 回 = Math.max(1, Math.round((秒 || 0) * 20)), i = 0;
    if (回 <= 1) { a.volume = 先; if (終わり) 終わり(); return; }
    曲.針 = setInterval(function () { i++; a.volume = Math.max(0, Math.min(1, 元 + (先 - 元) * i / 回)); if (i >= 回) { clearInterval(曲.針); if (終わり) 終わり(); } }, 50);
  }
  // 12-21（ケンジ「宿で音が出ない」）: Chrome は人が押すまで曲を鳴らせない。開いた時の play が断られたら、次にどこかを押した時に鳴らし直す
  var 待ちの曲 = null;
  var 断られ聞き = [], 断られた = false;
  function 押したら鳴らす(a) { 待ちの曲 = a; if (!断られた) { 断られた = true; 断られ聞き.forEach(function (f) { try { f(); } catch (e) { } }); } }
  function 待ちを鳴らす() { var a = 待ちの曲; if (!a || !a.getAttribute('data-曲')) return; 待ちの曲 = null; try { var p = a.play(); if (p && p.catch) p.catch(function () { 待ちの曲 = a; }); } catch (e) { } }
  document.addEventListener('pointerdown', 待ちを鳴らす, true);
  document.addEventListener('keydown', 待ちを鳴らす, true);
  // 12-22（ケンジ「読み込みの速さ」）: 開いてすぐは、曲（1本 約0.8MB）を読みに行かない。部屋の絵と動く子が先に届くように、4秒たつか、どこかを押すまで待つ
  var 曲の待ち = 0;
  // 12-27 元栓（家の外・時間割・すぐ黙らせる）: 黙っている間は 曲を読みに行かない・流さない。どの曲だったかだけ覚えておき、鳴らしてよくなったら その曲から
  var 望み = null;
  function 曲を休む() { var a = 曲.a; clearInterval(曲.針); if (a) { 待ちの曲 = null; try { a.pause(); } catch (e) { } } }
  window.元栓.変わったら(function (今, 前) { if (!今.鳴る) return 曲を休む(); if (!前.鳴る && 望み && !document.hidden) BGMの口.流す(望み[0], 望み[1]); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden && 望み && !(曲.a && 曲.a.getAttribute('data-曲'))) BGMの口.流す(望み[0], 望み[1]); }); // 隠れている間に 鳴らしてよくなっていた時
  window.元栓.鳴っている間は(function () { return !!曲.a && !曲.a.paused; }, true);
  function まだ早い() { try { return performance.now() < 4000 && !(navigator.userActivation && navigator.userActivation.hasBeenActive); } catch (e) { return false; } }
  var BGMの口 = Object.freeze({
    流す: function (場所, o) {
      望み = [場所, o]; if (!window.元栓.よし()) return; // 望み は 止める まで覚えておく
      clearTimeout(曲の待ち); if (まだ早い()) { 曲の待ち = setTimeout(function () { if (!document.hidden) BGMの口.流す(場所, o); else document.addEventListener('visibilitychange', function f() { if (document.hidden) return; document.removeEventListener('visibilitychange', f); BGMの口.流す(場所, o); }); }, 4000 - performance.now() + 20); return; }
      o = o || {}; var 先 = Math.max(0, Math.min(1, o.音量 == null ? 0.35 : +o.音量));
      try {
        if (!曲.a) { 曲.a = new Audio(); 曲.a.preload = 'auto'; }
        var a = 曲.a; a.loop = o.くりかえす !== false;
        if (a.getAttribute('data-曲') !== String(場所)) { a.setAttribute('data-曲', String(場所)); a.src = String(場所); a.volume = 0; }
        var p = a.play(); if (p && p.catch) p.catch(function () { 押したら鳴らす(a); });
        音を寄せる(a, 先, o.秒 || 1.2);
      } catch (e) { }
    },
    止める: function (秒) { 望み = null; clearTimeout(曲の待ち); var a = 曲.a; if (!a) return; 音を寄せる(a, 0, 秒 || 0.4, function () { try { a.pause(); } catch (e) { } a.removeAttribute('data-曲'); }); },
    音量: function (v, 秒) { if (望み) 望み = [望み[0], Object.assign({}, 望み[1], { 音量: v })]; if (曲.a && !曲.a.paused) 音を寄せる(曲.a, Math.max(0, Math.min(1, +v || 0)), 秒 || 0.4); },
    断られたら: function (f) { if (typeof f === 'function') { 断られ聞き.push(f); if (断られた && 待ちの曲) f(); } }
  });
  // 画面が隠れたら曲も休む（スマホの裏で鳴り続けない）
  document.addEventListener('visibilitychange', function () { var a = 曲.a; if (!a || !a.getAttribute('data-曲')) return; try { if (document.hidden) a.pause(); else if (window.元栓.よし()) { var p = a.play(); if (p && p.catch) p.catch(function () { }); } } catch (e) { } });
  function 音の場() {
    if (曲.場 && 曲.場.state !== 'closed') return 曲.場;
    var C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
    try { 曲.場 = new C(); } catch (e) { 曲.場 = null; }
    return 曲.場;
  }

  // ---------------- 古い 画面.画像・画面.画像添付（デザイン帳が使う所だけ）: 写真を選ぶ・縮める・b64 にする・絵として読む
  function b64にする(blob) { return new Promise(function (ok) { try { var r = new FileReader(); r.onload = function () { ok(String(r.result || '').replace(/^data:[^,]*,/, '')); }; r.onerror = function () { ok(''); }; r.readAsDataURL(blob); } catch (e) { ok(''); } }); }
  var 画像の口 = Object.freeze({
    URL: function (f) { try { return URL.createObjectURL(f); } catch (e) { return ''; } },
    b64: b64にする,
    読む: function (src, o, cb) { var i = new Image(); i.decoding = 'async'; i.onload = function () { cb(i); }; i.onerror = function () { cb(null); }; i.src = String(src || ''); }
  });
  var 画像添付の口 = Object.freeze({
    選ぶ: function (o, cb) {
      o = o || {}; var inp = document.createElement('input'); inp.type = 'file'; inp.accept = String(o.型 || ''); inp.multiple = !!o.複数;
      if (o.撮る) inp.setAttribute('capture', String(o.撮る));
      inp.onchange = function () { var fs = Array.prototype.slice.call(inp.files || [], 0, o.最多 || 10); if (fs.length) cb(fs); };
      inp.click();
    },
    // 置いてある input を「写真・ファイルを選ぶ欄」にする（受け渡し箱が使う）。選んだら cb(files, input)
    設ける: function (入, o, cb) {
      o = o || {}; 入.type = 'file'; if (o.型) 入.accept = String(o.型); 入.multiple = !!o.複数;
      if (o.隠す) { 入.tabIndex = -1; 入.setAttribute('aria-hidden', 'true'); }
      入.onchange = function () { var fs = Array.prototype.slice.call(入.files || []); if (fs.length) cb(fs, 入); };
      return 入;
    },
    受けとる: function (fs, cb) { cb(Array.prototype.slice.call(fs || [])); return Promise.resolve(); }, // 版12: 落とした・貼った物（台帳から 荷物 を外しても 前の作りで動くように）
    // 長辺を縮めて jpeg の b64 にする（古い 絵を縮める の 出力: 'b64'）。出力: 'blob' は {blob}（形 → 次の形 の順に試す）
    絵を縮める: function (f, o) {
      o = o || {};
      return new Promise(function (ok, ng) {
        var u = '', i = new Image();
        try { u = URL.createObjectURL(f); } catch (e) { ng(e); return; }
        i.onload = function () {
          var k = Math.min(1, (+o.長辺 || 1600) / Math.max(1, i.naturalWidth, i.naturalHeight)), c = document.createElement('canvas');
          c.width = Math.max(1, Math.round(i.naturalWidth * k)); c.height = Math.max(1, Math.round(i.naturalHeight * k));
          var x = c.getContext('2d'); if (o.下地) { x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); } x.drawImage(i, 0, 0, c.width, c.height);
          URL.revokeObjectURL(u);
          if (o.出力 === 'blob') {
            var 型 = 'image/' + (o.形 || 'jpeg'), 次 = o.次の形 ? 'image/' + o.次の形 : '';
            c.toBlob(function (b) {
              if (b && (b.type === 型 || !次)) { ok({ blob: b, 幅: c.width, 高さ: c.height }); return; }
              c.toBlob(function (b2) { ok({ blob: b2 || b, 幅: c.width, 高さ: c.height }); }, 次 || 'image/jpeg', +o.次の画質 || 0.85);
            }, 型, +o.画質 || 0.82);
            return;
          }
          var d = c.toDataURL('image/jpeg', +o.画質 || 0.8);
          if (o.上限字 && d.length > o.上限字) d = c.toDataURL('image/jpeg', +o.下げ画質 || 0.6);
          ok({ b64: d.replace(/^data:[^,]*,/, ''), mime: 'image/jpeg', 幅: c.width, 高さ: c.height });
        };
        i.onerror = function () { URL.revokeObjectURL(u); ng(new Error('絵として読めなかった')); };
        i.src = u;
      });
    }
  });

  // ---------------- 荷物 の塊を借りている塊の 画面.画像・画面.画像添付（版12）: 古い名前のまま、中は 荷物 へ渡す
  //   選んだらすぐ手元に写してから渡す（小窓は選ぶ画面が閉じると写真を読む許しが消えることがあり、「題を書いてから しまう」では遅い）
  function 荷物の画像(新) {
    var 荷 = 新.荷物, 欄 = null, 後 = null;
    function 受けとる(fs, cb) {
      return 荷.受けとりきる(fs).then(function (r) {
        if (r.だめ.length && 新.知らせ) 新.知らせ.出す('読めなかった物があるよ: ' + r.だめ.slice(0, 3).map(function (x) { return x.名; }).join('・') + '（' + r.だめ[0].わけ + '）');
        if (r.品.length) cb(r.品);
      });
    }
    return {
      画像: Object.freeze({ URL: 画像の口.URL, 読む: 画像の口.読む, b64: function (b) { return 荷.b64にする(b).catch(function () { return ''; }); } }),
      画像添付: Object.freeze({
        選ぶ: function (o, cb) { o = o || {}; if (!欄) 欄 = 荷.欄(document.body, function (fs) { 受けとる(fs, 後); }); 後 = cb; 欄.開く({ 型: o.型, 複数: o.複数, 撮る: o.撮る, 最多: o.最多 || 10 }); },
        設ける: function (入, o, cb) { var 元 = 画像添付の口.設ける(入, o, function (fs) { 受けとる(fs, function (品) { cb(品, 入); }); }); return 元; },
        受けとる: 受けとる, // 窓へ落とした・貼った物
        // 古い形の頼み（長辺・形・画質・次の形・上限字・下げ画質・出力）→ 荷物 の決まり
        絵を縮める: function (f, o) {
          o = o || {}; var 辺 = +o.長辺 || 1600, 字か = o.出力 !== 'blob', 決 = { 型: 'image/' + (字か ? 'jpeg' : o.形 || 'jpeg'), 段: [[辺, +o.画質 || 0.82]], 下地: !!o.下地 };
          if (字か && o.上限字) { 決.段.push([辺, +o.下げ画質 || 0.6]); 決.重さ = o.上限字 * 0.75; }
          if (!字か && o.次の形) 決.次の型 = 'image/' + o.次の形;
          return 荷.縮める(f, 決).then(function (r) {
            if (!字か) return { blob: r.blob, 幅: r.幅, 高さ: r.高さ };
            return 荷.b64にする(r.blob).then(function (b) { return { b64: b, mime: r.blob.type, 幅: r.幅, 高さ: r.高さ }; });
          });
        }
      })
    };
  }
  // 預かる道（版12）: 大きい荷を1回で送る道が 電波・時間切れ・宿の不調 で落ちたら、土台の 送り箱 が預かって送り直す（窓を閉じても残る）。
  //   「落ちた」のに宿には届いていることがある（時間切れ）。だから送る前に毎回 もう着いているか を宿に聞き、着いていれば送らない。
  //   着いたか(呼ぶ, データ, 始めた時) → 着いていれば その返事・まだなら null。聞けなければ投げる（次の番にまた聞く）
  function 字の重さ(s) { try { return new Blob([String(s)]).size; } catch (e) { return -1; } }
  function b64の重さ(s) { s = String(s || ''); return s.length / 4 * 3 - (/==$/.test(s) ? 2 : /=$/.test(s) ? 1 : 0); }
  var 預かる道 = {
    '受け渡し箱/置く': { 題: '📦 受け渡し箱', 着いたか: function (呼ぶ, d, 始) {
      var 重 = d.b64 ? b64の重さ(d.b64) : 字の重さ(d.文), 名 = String(d.名前 || '').replace(/[\/:*?"<>|\u0000-\u001f]/g, '_').replace(/^\.+/, '').replace(/\.[^.]*$/, '').slice(0, 80);
      return 呼ぶ('一覧', {}).then(function (r) {
        var x = r.品.filter(function (y) { return +y.大きさ === 重 && +y.更新 >= 始 - 120e3 && String(y.名前 || '').indexOf(名) === 0; })[0]; // 同じ名前があると 宿が「名（2）」にするので、頭だけ合わせる
        return x ? { 名前: x.名前 } : null;
      });
    } },
    // デザイン帳は名前も大きさも分からないので、新しい方の6枚の 小さい絵 が 送る物と同じ中身か で見る（題が空の絵を続けて足しても 取り違えない）
    'デザイン帳/足す': { 題: '🎨 デザイン帳', 着いたか: function (呼ぶ, d) {
      var 小 = String(d.小b64 || ''); if (!小) return Promise.reject(new Error('小さい絵が無いので 届いたかを見分けられない'));
      return 呼ぶ('目録', {}).then(function (r) {
        var 新 = r.品.slice(0, 6); if (!新.length) return null;
        return 呼ぶ('小さい絵', { ids: 新.map(function (x) { return x.id; }) }).then(function (g) {
          return 新.filter(function (x) { var e = g.絵[x.id]; return String(e && e.b64 || e || '') === 小; }).map(function (x) { return { 品: x }; })[0] || null;
        });
      });
    } }
  };
  var 預かる種 = { 圏外: 1, 時間切れ: 1, 不調: 1, 混雑: 1, 枠: 1, 本人確認: 1 };
  var 預かりの間 = [60, 120, 300, 300, 600, 1800], 前の送りの待ち = 6.5 * 60e3; // 時間切れの後も 宿の中では6分まで動いていることがある。それが終わってから聞く

  function まだ動いているかも(e, 始) { return !!e && (e.種 === '時間切れ' || Date.now() - 始 > 20e3); }

  // ---------------- 古い荷札 → 新しい荷札
  function 新しい荷札(古) {
    var 道具 = ['席', '画面'];
    (古.道具 || []).forEach(function (n) { var m = 古い道具表[n]; if (m && 道具.indexOf(m) < 0) 道具.push(m); });
    function 台帳の合図(a) { return (a || []).filter(function (g) { return Object.prototype.hasOwnProperty.call(台帳.合図 || {}, g); }); }
    var 聞く = 台帳の合図(古.聞く), 出す = 台帳の合図(古.出す);
    if ((聞く.length || 出す.length) && 道具.indexOf('掲示板') < 0) 道具.push('掲示板');
    return { 名前: 古.名前, 版: 古.版, 道具: 道具, 席: 'ページ', 聞く: 聞く, 出す: 出す };
  }
  // 後で読む塊の荷札は、台帳の欄から作る（中身のファイルはまだ読んでいないので）
  function 台帳からの荷札(名, 版) {
    var t = (台帳.塊 || {})[名] || {};
    return { 名前: 名, 版: 版, 道具: (t.道具 || ['席', '画面']).slice(), 席: 'ページ', 聞く: (t.聞く || []).slice(), 出す: (t.出す || []).slice() };
  }

  // 古い塊を入れる器の形。ここに直に書く（12-22: 骨組み.css にあった1行が 12-19 の「使われない見た目の掃除」で消え、器の高さが0になって古い道具が全部まっさらに見えた）
  var 器の形 = 'flex:1 1 auto;position:relative;display:block;width:100%;min-height:min(420px,100%)';
  // ---------------- 受け（1つの古い塊ぶん）: 窓・合図の受け・古い道具
  //   新 = 新しい宿の道具。窓と合図の受けは 土台 が始めたときに作る。古い塊の中身が来たら 始める で古い道具を渡す
  function 受けを作る(新, 名, 荷) {
    var 頁 = null, 今の頁 = null, 自分の聞き手 = {}, 古 = null, 始まった = false, 待ち合図 = [];
    var 絵の道具 = 新.荷物 ? 荷物の画像(新) : { 画像: 画像の口, 画像添付: 画像添付の口 }; // 台帳の道具に 荷物 がある塊だけ 新しい口（版12）
    function 守る(fn, どこ) { return function () { try { return fn.apply(null, arguments); } catch (e) { try { console.warn('[受け口]', 名, どこ, e); } catch (x) { } } }; }
    // 合図は、新しい宿の掲示板から1回だけ受けて、古い塊の聞き手に配る。中身がまだなら待たせて読みこむ
    function 配る(g, d) { (自分の聞き手[g] || []).slice().forEach(function (f) { f(d); }); if (合図で閉じる[名] === g && 今の頁) 今の頁.閉じる(); }
    荷.聞く.forEach(function (g) { 新.掲示板.聞く(g, function (d) { if (g === 'カセットを入れた') カセットが来た(d); if (始まった) 配る(g, d); else { 待ち合図.push([g, d]); 読みこむ(); } }); });
    // 本体に入るカセットは1つだけ（12-22）: ほかのカセットが入ったら自分は閉じる（保存して止まる・曲も重ならない）。
    //   もう開いているゲームのカセットをまた入れたら、自分の窓を前に出す（古い塊は「もう開いている」と何もしないので、うしろに隠れたままだった）
    var 棚から = false;
    if (荷.聞く.indexOf('カセットを入れた') >= 0) 遊びを閉じる[名] = function () { 棚から = false; if (今の頁) 古い頁を閉じる(true); };
    function カセットが来た(d) {
      var 入 = String(d && d.カセット || '');
      Object.keys(遊びを閉じる).forEach(function (n) { if (n !== 入) 遊びを閉じる[n](); }); // 新しいゲームが開く前に、前のゲームを先に閉じる（曲の切りかえの順が逆にならない）
      if (入 !== 名) return;
      棚から = true; if (今の頁 && 頁) 新.画面.ページを見せる(頁.名前);
    }
    // 窓（新しい宿のページ）を1つ作る。古い塊の 席.置く か、後で読む塊・席なし の塊は始めにここで
    function 頁を作る(o) {
      o = o || {};
      if (頁) { if (o.押す || o.長押し) 頁.押す = o.長押し || o.押す; return 頁; } // BGM のように 押す＝消音・長押し＝ページ の塊は、長押しで開く
      var p = { 名前: String(o.名前 || 名), 開き: false, 押す: o.長押し || o.押す || null };
      p.箱 = 新.席.ページ({
        名前: p.名前, 絵: String(o.絵 || '🎮'), 分類: o.分類,
        見えた: function () {
          p.開き = true; (先に読む[名] || []).forEach(function (n) { if (待つ受け[n]) 待つ受け[n].読みこむ(); });
          if (!今の頁) { if (!始まった) 読みこむ(); else if (p.押す) 守る(p.押す, '押す')(); } },
        隠れた: function (わけ) { p.開き = false; if (わけ !== '小さくした' || 畳むと閉じる[名]) 古い頁を閉じる(false); }
      });
      p.器 = document.createElement('div'); p.器.className = '品-古い器'; p.器.setAttribute('data-古い塊', 名); p.器.style.cssText = 器の形; p.箱.appendChild(p.器);
      try { p.根 = p.器.attachShadow({ mode: 'open' }); if (window.土台.選ぶ板) window.土台.選ぶ板.見張る(p.根); } catch (e) { p.根 = p.器; }
      // ✕（とゲームの中の「閉じる」）で閉じた時だけ棚へ戻る。🏠 ホームや ― では戻らない
      if (後で読む[名] && 荷.聞く.indexOf('カセットを入れた') >= 0) p.箱.addEventListener('click', function (ev) {
        if (!棚から || !ev.target.closest || !ev.target.closest('.wk-閉')) return;
        棚から = false; setTimeout(function () { if (棚を開く) 棚を開く(); }, 0);
      }, true);
      頁 = p; return p;
    }
    // 後で読む塊: 窓を開いたか、聞く合図が来たときに、はじめて中身のファイルを読む（起動を軽くする）
    var 読み中 = false;
    function 読みこむ() {
      if (始まった || 読み中 || !後で読む[名]) return;
      読み中 = true;
      if (頁 && 頁.開き) 頁.根.innerHTML = '<p style="margin:16px;font:15px sans-serif;color:#7a6450">読みこみ中…</p>';
      var s = document.createElement('script'); s.async = true;
      s.src = 宿の住所(後で読む[名][1]);
      s.onerror = function () { 読み中 = false; 待ち合図 = []; if (頁) 頁.根.innerHTML = '<p style="margin:16px;font:15px sans-serif;color:#a33">読みこめなかったよ。窓を閉じて、もう一度開いてね</p>'; };
      document.head.appendChild(s);
    }
    function 古い頁を閉じる(窓も) {
      var h = 今の頁; if (!h) return;
      今の頁 = null; h.閉じた = true;
      try { if (h.欄) h.欄.閉じる(); } catch (e) { }
      守る(h.o.閉じた || function () { }, '閉じた')();
      if (頁 && 頁.根) 頁.根.innerHTML = '';
      if (窓も && 頁 && 頁.開き) { var x = 頁.箱.querySelector('.wk-閉'); if (x) x.click(); }
    }
    function ページを開く(o) {
      o = o || {};
      var p = 頁 || 頁を作る({ 名前: 品の名[名] || 名, 絵: 品の絵[名] });
      if (今の頁) 古い頁を閉じる(false);
      var st = document.createElement('style'); st.textContent = 部品の見た目 + '\n' + (古.見た目 || '');
      p.根.innerHTML = ''; p.根.appendChild(st);
      var 地 = document.createElement('div'); 地.className = '塊のページ'; p.根.appendChild(地);
      var h = { o: o, 地: 地, 閉じた: false };
      h.閉じる = function () { if (今の頁 === h) 古い頁を閉じる(true); };
      今の頁 = h;
      if (!p.開き) 新.画面.ページを見せる(p.名前); // 合図（カセット）から開いたとき。メニューから開いたときは もう開いている
      return Object.freeze({ 中身: 地, 閉じる: h.閉じる, 窓: null });
    }
    // 古い 入力.開く（字で聞く小さな欄）: いま開いている古いページの下に出す
    function 入力を開く(o) {
      o = o || {}; var h = 今の頁; if (!h || !頁) return { 閉じる: function () { } };
      var 欄 = document.createElement('form'); 欄.className = '品-聞く欄';
      var t = document.createElement('textarea'); t.placeholder = String(o.題 || ''); t.rows = 1; 欄.appendChild(t);
      var b = document.createElement('button'); b.type = 'submit'; b.textContent = String(o.ボタン || '送る'); 欄.appendChild(b);
      var 済 = false, 手 = { 閉じる: function () { if (済) return; 済 = true; 欄.remove(); if (h.欄 === 手) h.欄 = null; 守る(o.閉じた || function () { }, '欄の閉じた')(); } };
      欄.onsubmit = function (ev) { ev.preventDefault(); var v = String(t.value || '').trim(); if (!v) return; 守る(o.送る || function () { }, '欄の送る')(v); };
      頁.根.appendChild(欄); h.欄 = 手; try { t.focus(); } catch (e) { }
      return 手;
    }
    // 宿の道: 台帳から [古い塊の名前, すること] の道を探す
    function 道を探す(すること) {
      var 道 = 新.道, 見つけた = null;
      Object.keys(道).forEach(function (k) { var d = 道[k]; if (!見つけた && d && d.塊 === 名 && d.すること === String(すること)) 見つけた = d; });
      return 見つけた;
    }
    // 預かって送り直す（版12・荷物 を借りている塊だけ）
    var 預かれる = !!(新.荷物 && 新.口 && 新.口.送り箱に手を置く && Object.keys(預かる道).some(function (k) { return k.indexOf(名 + '/') === 0; }));
    function 宿に聞く(すること, d) { return 新.口.呼ぶ(道を探す(すること), d, { 新しく: true }).then(返事をそろえる).then(function (r) { var 鍵 = 読む道[名 + '/' + すること]; if (!r || r.無 || (鍵 && !r[鍵])) throw new Error('届いたかを宿に聞けなかった'); return r; }); }
    if (預かれる) 新.口.送り箱に手を置く('送り直す', {
      する: function (q) {
        var 規 = 預かる道[名 + '/' + q.する]; if (!規) { var e = new Error('道がもうない'); e.送り直さない = true; throw e; }
        if (Date.now() < (+q.待つまで || 0)) throw new Error('前の送りが終わるのを待っている');
        return 規.着いたか(宿に聞く, q.中, +q.始 || 0).then(function (着) {
          var 今回 = Date.now();
          return 着 || 新.口.呼ぶ(道を探す(q.する), q.中, { ms: 長い道[名 + '/' + q.する] || 120e3, 一度だけ: true }).then(返事をそろえる).then(function (r) { if (r && r.無) { var e = new Error(String(r.わけ || '断られた')); e.送り直さない = true; throw e; } return r; }, function (e) { if (まだ動いているかも(e, 今回)) q.待つまで = Date.now() + 前の送りの待ち; throw e; });
        });
      },
      届いた: function (q, r) { if (新.知らせ) 新.知らせ.出す(預かる道[名 + '/' + q.する].題 + ' 預かっていた「' + q.見せる名 + '」が届いたよ'); 配る('預かりが届いた', { する: q.する, 返事: r }); },
      だめ: function (q, わけ, 最後) { if (最後 && 新.知らせ) 新.知らせ.出す((預かる道[名 + '/' + q.する] || { 題: 名 }).題 + ' 「' + q.見せる名 + '」は送れなかったよ（' + わけ + '）。もう一度入れてね'); }
    });
    // 落ちた送りを預ける → 古い塊には { 無, 預かった, わけ } を返す（しくじりではなく 預かった と見せてもらう）
    function 預ける(すること, データ, 始, e) {
      if (!e || !預かる種[e.種]) return Promise.reject(e);
      var 見せる名 = String(データ && (データ.名前 || データ.題) || (データ && データ.文 != null ? '字' : '写真')).slice(0, 40), 待 = まだ動いているかも(e, 始) ? Date.now() + 前の送りの待ち : 0;
      return 新.口.順に送る(道を探す(すること), [{ 手: '送り直す', データ: { する: すること, 中: データ, 始: 始, 待つまで: 待, 見せる名: 見せる名 }, 名: 見せる名, 間: 預かりの間, 期限: 3 * 24 * 3600e3, 次: Date.now() + 20e3 }], { 題: 預かる道[名 + '/' + すること].題 })
        .then(function () { return { 無: true, 預かった: true, わけ: e.message + '。宿が預かったから、つながったら自動で送るね' }; }, function () { throw e; });
    }
    var 箱 = {
      席: { 置く: function (o) { 頁を作る(o || {}); return { 絵: function () { }, 札: function () { }, 隠す: function () { } }; } },
      画面: {
        ページを開く: ページを開く, タブ: タブ, ゲージ: ゲージ, たたむ段: たたむ段, たたむ段の頭: たたむ段の頭,
        戻るの部品: function () { return null; }, 幅: function () { return window.innerWidth; }, 暗くする: function () { return false; }, 眠ってよい: function () { return false; },
        開いているページ: function () { return 今の頁 ? 名 : ''; }, 面のページ: function () { return false; }, 移動の品: function () { }, 新しい印: function () { },
        画像: 絵の道具.画像, 画像添付: 絵の道具.画像添付,
        確かめる: function (o) { o = o || {}; 新.画面.確かめる(String(o.文 || ''), function () { if (typeof o.押した === 'function') o.押した(true); }); }, // 小窓では confirm が開かないので、宿の板で聞く
        // チャットの欄に入れる: 新しい宿では合図「チャットへ渡す」{文}（絵の荷はまだ渡せない。文だけ）
        チャットに入れる: function (文) { if (荷.出す.indexOf('チャットへ渡す') < 0) return false; 新.掲示板.出す('チャットへ渡す', { 文: String(文 || '') }); return true; }
      },
      // 端末の蔵（古い宿の大きい控え）: 12-19 版3 で持つ形にした（ケンジ「デザイン帳も前の宿から塊ごと」。前は空で、絵を開くたびにサーバーから読み直していた）。
      //   ブラウザの Cache Storage に「宿の蔵/<名>」で置く。読む(鍵)・置く(鍵, 値)・ファイルを出す(鍵, 取る, {版}) は古い宿と同じ形。数 を超えたら古い物から消す
      端末の蔵: { 開く: 蔵を開く },
      時計: {
        あとで: function (ms, fn) { var t = setTimeout(守る(fn, 'あとで'), Math.max(0, +ms || 0)); return function () { clearTimeout(t); }; },
        毎秒: function (fn) { var t = setInterval(守る(fn, '毎秒'), 1000); return function () { clearInterval(t); }; },
        毎分: function (fn) { var t = setInterval(守る(fn, '毎分'), 60000); return function () { clearInterval(t); }; },
        今: function () { return Date.now(); }
      },
      // モード: 新しい宿には装い（シークレット・名前を伏せる…）がまだないので、いつも ふだん。声はまだつないでいないので 止める
      モード: { 今: function () { return 'ふだん'; }, 止める: function (項目) { return 項目 === '声'; }, よそ行き: function () { return false; }, 名前: function () { return ['ふだん']; } },
      しまう: { 読む: function (k, d) { return 新.しまう ? 新.しまう.読む(String(k), d) : d; }, 書く: function (k, v) { if (新.しまう) 新.しまう.書く(String(k), v); }, 共に読む: function (k, d) { return 新.しまう && 新.しまう.共に読む ? 新.しまう.共に読む(String(k), d) : d; }, 共に書く: function (k, v) { if (新.しまう && 新.しまう.共に書く) 新.しまう.共に書く(String(k), v); } },
      知らせ: { 出す: function (文) { if (新.知らせ) 新.知らせ.出す(String(文)); }, 未読を足す: function () { } },
      掲示板: {
        聞く: function (合図, fn) {
          var 生 = true, f = 守る(function (d) { if (生) fn(d); }, '合図 ' + 合図);
          (自分の聞き手[合図] = 自分の聞き手[合図] || []).push(f); // 新しい宿の掲示板からは 配る が1回だけ渡す（12-22: 前はここでも直に聞いていて、同じ合図が2回届いていた）
          return function () { 生 = false; };
        },
        出す: function (合図, d) { if (荷.出す.indexOf(合図) >= 0) 新.掲示板.出す(合図, d); }
      },
      // 着せ替え（古い宿の 塊ごとの色の上書き）: 新しい宿では塊の中の色えらびだけにする（宿ぜんぶの色はまだ渡さない）。目標100 が使う
      着せ替え: { 上書き: function () { return 新.しまう ? 新.しまう.読む('色の上書き', '') : ''; }, 全体: function () { return ''; }, 上書きを書く: function (id) { if (新.しまう) 新.しまう.書く('色の上書き', String(id || '')); }, 変わったら: function () { return function () { }; } },
      放送室: {
        BGM: BGMの口, 音の場: function () { var c = 音の場(); if (c && c.state === 'suspended' && c.resume) { try { var p = c.resume(); if (p && p.catch) p.catch(function () { }); } catch (e) { } } return c; },
        話す: function () { return Promise.resolve(false); }, 止める: function () { }, 全部止める: function () { }, 鳴っている: function () { return false; }, 待ちの数: function () { return 0; },
        門: function () { }, つぶやける: function () { return false; }, 声が出る: function () { return false; }, 字を読む: function () { return false; }
      },
      サーバー: {
        呼ぶ: function (すること, データ, o) {
          var 道 = 道を探す(すること), 後で = o && typeof o.後で === 'function' ? o.後で : null; // 後で(r): 控えを先に返した時だけ、宿から届いた新しい答えを渡す
          if (!道 || !新.口) return Promise.reject(new Error('新しい宿にまだ道がない: ' + 名 + '/' + すること));
          var 札 = 名 + '/' + すること, 長 = 控える[札], 鍵 = '受け口/控え/' + 札, し = 新.しまう;
          if (!長 || !し) {
            // 控える道を持つ塊が「書いた」ら、控えは古くなるので捨てる（次に開いたときは読み直す）
            if (し) Object.keys(控える).forEach(function (k) { if (k.indexOf(名 + '/') === 0) し.書く('受け口/控え/' + k, null); });
            var 聞く = function () { return 新.口.呼ぶ(道, データ, 長い道[札] ? { ms: 長い道[札] } : undefined).then(返事をそろえる); };
            if (預かれる && 預かる道[札]) { var 始 = Date.now(); return 新.口.呼ぶ(道, データ, { ms: 長い道[札], 一度だけ: true }).then(返事をそろえる, function (e) { return 預ける(すること, データ, 始, e); }); }
            return 読む道[札] ? 読み直しながら(札, 聞く) : 聞く();
          }
          var 新しい = 新.口.呼ぶ(道, データ, 後で ? { 新しく: true } : undefined).then(返事をそろえる).then(function (r) { if (r && typeof r === 'object' && !r.無) し.書く(鍵, { 時: Date.now(), r: r }); return r; });
          var 前 = (データ && データ.取り直す) ? null : し.読む(鍵, null);
          if (前 && 前.r && Date.now() - (+前.時 || 0) < 長) { 新しい.then(function (r) { if (後で && r && !r.無) 守る(後で, '後で')(r); }).catch(function () { }); return Promise.resolve(前.r); }
          return 新しい;
        },
        知らせ: function (d) { return 新.口 && 新.口.株の知らせ ? 新.口.株の知らせ(d) : Promise.reject(new Error('この宿にはまだ口がない')); }, // 12-23 株の動いた理由（門の /_kabu。株の見張り だけ）
        新しくなったら: function () { }
      },
      手紙: { 声: function () { return Promise.reject(new Error('声はまだ')); }, 送る: function () { return Promise.reject(new Error('手紙はまだ')); }, 待つ: function () { return new Promise(function () { }); }, 待っている数: function () { return 0; } },
      入力: { 開く: 入力を開く },
      マイク: { 借りる: function () { return null; }, 持ち主: function () { return ''; } },
      小窓: 新.小窓 || { ある: function () { return false; } },
      // 層（古い宿の 層.js のうち、受け渡し箱が使う2つだけ）
      層: {
        日付: function (ms) { var d = new Date(+ms || 0); if (!+ms || isNaN(d)) return ''; return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + d.getHours() + ':' + ('0' + d.getMinutes()).slice(-2); },
        空の文: function (箱, 文, 札) { var e = document.createElement('p'); e.className = 札 || ''; e.textContent = 文 || 'まだないよ'; 箱.appendChild(e); return e; }
      }
    };
    // 古い塊の中身が来たら、古い道具を渡して始める。待たせた合図を配り、窓が開いていれば古い 押す で開く
    function 始める(古い荷札, 古い始める) {
      if (始まった) return;
      古 = 古い荷札 || {}; 始まった = true; 読み中 = false;
      if (後で読む[名] && 古.版 !== 後で読む[名][0]) try { console.warn('[受け口]', 名, '版が表とちがう', 古.版); } catch (e) { }
      if (頁 && !今の頁) 頁.根.innerHTML = '';
      var 渡す = {}; (古.道具 || []).forEach(function (n) { if (箱[n]) 渡す[n] = 箱[n]; });
      渡す.層 = 箱.層; 渡す.着せ替え = 箱.着せ替え; // 古い宿では荷札に書かずに使える道具（目標100 が使う）
      守る(古い始める, '始める')(渡す);
      var 来た = 待ち合図; 待ち合図 = [];
      来た.forEach(function (x) { 配る(x[0], x[1]); });
      if (頁 && 頁.開き && !今の頁 && !来た.length && 頁.押す) 守る(頁.押す, '押す')();
    }
    // 席が なし の塊（ゲームのカセット）と後で読む塊は、始めに窓を作る。席なし はメニューから押したら、開く合図を自分にだけ入れる
    if (後で読む[名] || 席なし[名]) 頁を作る({ 名前: 品の名[名] || 名, 絵: 品の絵[名] || '🎮', 分類: 品の分類[名] });
    if (席なし[名]) 頁.押す = function () { var g = 開く合図[名]; 配る(g[0], g[1]); };
    return { 始める: 始める, 読みこむ: 読みこむ };
  }

  // ---------------- 後で読む塊: 起動のときは窓と合図の受けだけ作り、中身のファイルは開いたときに読む
  var 待つ受け = {};
  Object.keys(後で読む).forEach(function (名) {
    var 荷 = 台帳からの荷札(名, 後で読む[名][0]);
    土台.塊を登録(荷, function (新) { 待つ受け[名] = 受けを作る(新, 名, 荷); });
  });

  window.本館 = Object.freeze({
    塊を登録: function (古, 始める) {
      古 = 古 || {};
      if (後で読む[古.名前]) { var w = 待つ受け[古.名前]; if (w) w.始める(古, 始める); return; }
      var 荷 = 新しい荷札(古);
      土台.塊を登録(荷, function (新) { 受けを作る(新, 古.名前, 荷).始める(古, 始める); });
    }
  });
})();
