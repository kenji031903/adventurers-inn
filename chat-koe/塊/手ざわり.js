// 手ざわりの塊: 要素に付けると、指ざわりや動きが付く。付ける() は外す関数を返し、外すと跡が残らない。
// 強さと速さの数字は、下の「表」の1か所だけ。ここを変えると全部が変わる。動きの中に数字を書かない。
// 使い方と決めた事は 部屋/宿/塊/手ざわり.md。全部を触れる画面は 下絵/手ざわり.html
(function () {
'use strict';
const 表 = {
共通: { 引き始め: 8, 刻み: .008, コマ下: .004, コマ上: .034, 速さのならし: .04, 透視: 520, 止まり: .3, 止まり速: 3 }, // つかむ が始まる px・ばねの刻み秒・1コマの下と上・指の速さをならす秒・奥行き・止まったと見る幅と速さ
強さ: { なし: 0, ひかえめ: .5, ふつう: 1, 始め: 'ふつう', 節約の倍: .35 }, // 全体の強さ。節約の倍 = 動きを減らす時・電池の節約の時に掛ける
'端で重くなる': { 固さ: 0.55, 長さ: 300, すべり秒数: 0.32, 速さ: 14, 減衰: 1, 止まる速さ: 5, 止まる幅: 0.5 }, // 端の重さ・伸び幅・すべり・戻り
'すべって止まる': { すべり秒数: 0.42, 端へ秒数: 0.1, 止まる速さ: 5, 止まる幅: 0.5 }, // すべりの伸び・端への戻り・停止しきい
'枠に吸い付く': { 届く: 160, 速さ: 20, 減衰: 0.7, つまみ倍: 1.14, 止まる幅: 0.5, 細かい幅: 0.002 }, // 吸い付く距離・ばね・つまむ大きさ
'ぐらぐらしない': { 速さ: 11, 弱い時の速さ倍: 2.5, 幅: .2, 細かい幅: .002 }, // 寄る速さ・弱時の倍・位置の止まる幅・倍と傾きの幅
'二本指': { 下限: .35, 上限: 3, 越え: .15, 速さ: 14, 幅: .002 }, // 倍の下限・上限・越える量・戻る速さ・止まる幅
'ぴとっ': { 追う秒数: .03, 寄る秒数: .18, 近い: 46, 付く距離: 30, 揺れ速さ: 15, 揺れ減衰: .25, 揺れ率: .02, 幅: .2, 細かい幅: .002 }, // 指を追う秒・寄る秒・反応する距離・付く距離・揺れ速さ・揺れ減衰・揺れ率・位置幅・揺れ幅
'手書きのブレ': { 最小切れ: 1, 速さ係: 0.012, 速さ切れ: 0.6 }, // 1ユーロフィルタの切れ目
'めくれる': { つまみ: 0.45, 届く: 0.995, めくり切る: 0.45, 秒数: 0.13, 行き先x: 1, 着き: 2, 光位置: 0.18 }, // 紙めくりの範囲・速さ・光
'てっぺん': { 高さ: 90, 秒数: 0.72, 間: 0.08, 回数: 1 }, // 放物線ジャンプの高さ・時間・間・回数
'となりがよける': { 速さ: 20, 減衰: .7, つまみ倍: 1.14, よけ幅: 26, 届く: 90, 止まり幅: .5 }, // 戻りばね・持ち上げ倍率・よける幅と距離・止まり幅
'傾く': { 横: .5, 縦: .42, 横の届き: .524, 縦の届き: .5, 速さ: 13, 減衰: .7, 細かい幅: .002 }, // 傾き(rad)・届く割合・ばね・止まり幅
'ふくらむ': { 大きさ: .5, 届く: 42, 秒数: .06, 細かい幅: .003 }, // ふくらむ割合・届く距離・追いかけ秒数・止まり幅
'へこむ': { 押す秒数: .12, 離す秒数: .12, 丸み: 2 / 3, 縮み: .04, 影の濃さ: .34, 半径: 34, 細かい幅: .002 }, // 指の所のへこみと影
'ぷくっと': { 押すだけ: 18, 割る: 260, 上限: .42, 横へ: .8, 速さ: 18, 減衰: .45, 細かい幅: .002 }, // 押した時の横へのふくらみ
'伸びる': { 伸び率: .8, 秒数: .03, 細かい幅: .002 }, // 引いた分だけの伸び
'弱い力': { しきい: 46, がまん率: .05, 秒数: .05, 止まる幅: .5 }, // 動き出す引き・がまん中の揺れ・追う速さ
'プリン': { 引き率: .7, つつき秒: .1, つつき: 26, 上限: 70, 秒数: .04, 速さ: 17, 減衰: .11, 傾き率: .0035, 縮み率: .0016, 横へ: .5, 止幅: .2 }, // 揺れの強さ・ばね・形の変わり方
'もち': { 引き率: 0.7, 追う秒数: .07, 始めの間: .12, 始めの秒数: .05, 後の秒数: .75, 上限率: .8, ずれ率: .5, 細かい幅: .4 }, // 伸びの追従・戻る速さ・上限
'急に固まらない': { すべり秒数: 0.35, 端へ秒数: 0.1, 速さ秒数: 0.05, 流れ率: 0.07, 流れ上限: 34, 動きのしきい: 40, 動く秒数: 0.07, 戻る秒数: 0.38, 遅れ秒数: 0.12, 傾き率: 0.006, 止まり幅: 0.5, 止まり速: 1, 止まり流れ: 0.1 }, // すべり・端戻し・流れの遅れと止まり判定
'息': { 秒数: 4, 上下: 3.5, 縦: 0.008 }, // 1回の息の秒数と上下・縦の揺れ幅
'生きる': { 長さ: 48, 刻み: .25, 間: 150, つなぎ: 4 }, // 息とゆれを 先に作って流す時の 1まわりの秒・点の間・何ミリ秒ごとに進めるか（1回の動きは1px未満。流しっぱなしだと 動かない間も毎コマ仕事が増える）・終わりと始めをつなぐ秒
'くり返さない': { 横の速さ: 0.45, 縦の速さ: 0.35, 離し: 40, 大きさ: 0.9, 傾き: 0.03, 横: 9, 縦: 4, 種の幅: 97 }, // ゆらぎの速さ・大きさ・傾きと種のずらし幅
};
const 定義 = {};

// 共通の式: 切る・混ぜる・寄せる・ばね・ゆらぎ・止まった・ゴム
const 切る = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const 混ぜる = (a, b, t) => a + (b - a) * t;
const 寄せる = (今, 先, 秒数, 秒) => (秒数 > 0 ? 先 + (今 - 先) * Math.exp(-秒 / 秒数) : 先);
function ばね(状, 鍵, 先, 速さ, 減衰, 秒) {
  if (状[鍵] == null) 状[鍵] = 先;
  const v = 'v_' + 鍵;
  if (状[v] == null) 状[v] = 0;
  for (let n = Math.ceil(秒 / 表.共通.刻み), h = 秒 / n, i = 0; i < n; i++) {
    状[v] += (-速さ * 速さ * (状[鍵] - 先) - 2 * 減衰 * 速さ * 状[v]) * h;
    状[鍵] += 状[v] * h;
  }
  return 状[鍵];
}
function ゆらぎ(t) {
  const 乱 = i => { const x = Math.sin(i * 127.1 + 3.3) * 43758.5453; return x - Math.floor(x); };
  const i = Math.floor(t), f = t - i, u = f * f * (3 - 2 * f);
  return 混ぜる((乱(i) * 2 - 1) * f, (乱(i + 1) * 2 - 1) * (f - 1), u) * 3;
}
function 止まった(状, 鍵, 先, 幅) {
  const v = 'v_' + 鍵, 許 = 幅 == null ? 表.共通.止まり : 幅;
  if (Math.abs(状[鍵] - 先) < 許 && Math.abs(状[v] || 0) < 表.共通.止まり速) {
    状[鍵] = 先; 状[v] = 0; return true;
  }
  return false;
}
const ゴム = (o, 固さ, 長さ) => Math.sign(o) * (1 - 1 / (Math.abs(o) * 固さ / 長さ + 1)) * 長さ;

// 手ざわりの定義を登録する
function 足す(名, 定) { 定義[名] = 定; }

// DOM なしで手ざわりを1つ動かす物を作る
function 作る(名, o) {
  const 定 = 定義[名], 数 = 表[名] || {}, 設 = o || {};
  const 物 = { 状: 定.始 ? 定.始(数, 設) : {}, 名: 名, 進: null };
  物.進 = function (入部, 秒, 強) {
    const p = 入部 || {};
    const 入 = {
      押: !!p.押, 始: !!p.始, 離: !!p.離, 取消: !!p.取消,
      dx: p.dx || 0, dy: p.dy || 0, x: p.x || 0, y: p.y || 0,
      幅: p.幅 == null ? 100 : p.幅, 高: p.高 == null ? 100 : p.高,
      vx: p.vx || 0, vy: p.vy || 0, 指たち: p.指たち || [],
      送: p.送 === undefined ? null : p.送, 送始: !!p.送始, 測: p.測 || {}
    };
    const dt = typeof 秒 === 'number' && isFinite(秒) ? 切る(秒, 表.共通.コマ下, 表.共通.コマ上) : 表.共通.コマ下;
    const 強値 = 切る(強 == null ? 強さを読む(名) : 強, 0, 1);
    const 出 = 定.進(物.状, 入, dt, 数, 強値, 設) || {};
    for (const k in 出) {
      if (typeof 出[k] === 'number' && !isFinite(出[k])) {
        物.状 = 定.始 ? 定.始(数, 設) : {};
        return { 静: true };
      }
    }
    return 出;
  };
  return 物;
}

// 要素の style や属性の跡を残さない控えを作る
const 元様場 = new WeakMap(), 元型場 = new WeakMap(), 元空様 = new WeakMap();
function 控えを作る() {
  const 様録 = [], 型録 = [], 子録 = [], 様済 = new Map(), 型済 = new Map();
  const 記 = (済, 要, 属) => { let s = 済.get(要); if (!s) { s = new Set(); 済.set(要, s); } return s; };
  const 得 = (場, 要) => { let m = 場.get(要); if (!m) { m = new Map(); 場.set(要, m); } return m; };
  return {
    様(要, 属, 値) {
      const s = 記(様済, 要, 属);
      if (!s.has(属)) {
        s.add(属); 様録.push([要, 属]);
        const m = 得(元様場, 要);
        if (!m.has(属)) m.set(属, { 値: 要.style.getPropertyValue(属), 優: 要.style.getPropertyPriority(属), 数: 0 });
        m.get(属).数++;
        let 空 = 元空様.get(要);
        if (!空) { 空 = { 無: !要.hasAttribute('style'), 数: 0 }; 元空様.set(要, 空); }
        空.数++;
      }
      const 文字列 = '' + 値;
      if (要.style.getPropertyValue(属) !== 文字列) 要.style.setProperty(属, 文字列);
    },
    元へ(要, 属) {
      const s = 様済.get(要);
      if (!s || !s.has(属)) return;
      const 元 = 元様場.get(要).get(属);
      if (元.値) 要.style.setProperty(属, 元.値, 元.優);
      else 要.style.removeProperty(属);
    },
    型(要, 属, 値) {
      const s = 記(型済, 要, 属);
      if (!s.has(属)) {
        s.add(属); 型録.push([要, 属]);
        const m = 得(元型場, 要);
        if (!m.has(属)) m.set(属, { 有: 要.hasAttribute(属), 値: 要.getAttribute(属), 数: 0 });
        m.get(属).数++;
      }
      const 文字列 = '' + 値;
      if (要.getAttribute(属) !== 文字列) 要.setAttribute(属, 文字列);
    },
    足す(親, 子) { 親.appendChild(子); 子録.push(子); },
    物: {},
    戻す() {
      for (const [要, 属] of 様録) {
        const m = 元様場.get(要), 元 = m.get(属);
        if (--元.数 === 0) {
          if (元.値) 要.style.setProperty(属, 元.値, 元.優); else 要.style.removeProperty(属);
          m.delete(属);
        }
        const 空 = 元空様.get(要);
        if (--空.数 === 0) {
          if (空.無 && !要.getAttribute('style')) 要.removeAttribute('style');
          元空様.delete(要);
        }
      }
      for (const [要, 属] of 型録) {
        const m = 元型場.get(要), 元 = m.get(属);
        if (--元.数 === 0) {
          if (元.有) 要.setAttribute(属, 元.値); else 要.removeAttribute(属);
          m.delete(属);
        }
      }
      for (const 子 of 子録) if (子.parentNode) 子.parentNode.removeChild(子);
      様録.length = 型録.length = 子録.length = 0; 様済.clear(); 型済.clear();
    }
  };
}

// 1つの要素に複数の手ざわりの出力を足し合わせて style に書く
const 合場 = new WeakMap();
function 合わせ(要, 組, 出, 控) {
  let 場 = 合場.get(要);
  if (!場) {
    const cs = getComputedStyle(要).transform;
    場 = { 組々: new Map(), 元変: cs && cs !== 'none' ? cs : '' };
    合場.set(要, 場);
  }
  if (出 == null) 場.組々.delete(組); else 場.組々.set(組, 出);
  let x = 0, y = 0, 傾 = 0, 面横 = 0, 面縦 = 0, 倍x = 1, 倍y = 1, 伸 = 0, 伸角 = 0, 元 = '';
  場.組々.forEach(d => {
    x += d.x || 0; y += d.y || 0; 傾 += d.傾 || 0; 面横 += d.面横 || 0; 面縦 += d.面縦 || 0;
    if (d.倍x != null) 倍x *= d.倍x;
    if (d.倍y != null) 倍y *= d.倍y;
    if ((d.伸 || 0) > 伸) { 伸 = d.伸; 伸角 = d.伸角 || 0; }
    if (d.元) 元 = d.元;
  });
  if (x || y) 控.様(要, 'translate', x + 'px ' + y + 'px'); else 控.元へ(要, 'translate');
  if (傾) 控.様(要, 'rotate', 傾 + 'rad'); else 控.元へ(要, 'rotate');
  if (倍x !== 1 || 倍y !== 1) 控.様(要, 'scale', 倍x + ' ' + 倍y); else 控.元へ(要, 'scale');
  if (面横 || 面縦 || 伸) {
    const p = [];
    if (面横 || 面縦) p.push('perspective(' + 表.共通.透視 + 'px) rotateX(' + 面縦 + 'rad) rotateY(' + 面横 + 'rad)');
    if (伸) p.push('rotate(' + 伸角 + 'rad) scale(' + (1 + 伸) + ',' + (1 / (1 + 伸)) + ') rotate(' + (-伸角) + 'rad)');
    if (場.元変) p.push(場.元変);
    控.様(要, 'transform', p.join(' '));
  } else 控.元へ(要, 'transform');
  if (元) 控.様(要, 'transform-origin', 元); else 控.元へ(要, 'transform-origin');
  if (!場.組々.size) 合場.delete(要);
}

// 付いている手ざわりを1つの requestAnimationFrame で回す輪
const 付一覧 = new Set();
let 輪番 = 0, 前刻 = 0, 可視聞 = false, 窓聞数 = 0;
const 輪を止める = () => { if (輪番) { cancelAnimationFrame(輪番); 輪番 = 0; } };
function 輪を回す(今) {
  輪番 = 0;
  if (document.hidden) return;
  const 秒 = 前刻 ? (今 - 前刻) / 1000 : 表.共通.コマ下;
  前刻 = 今;
  let 動 = false;
  for (const 個 of Array.from(付一覧)) {
    if (!個.起 || !個.見) continue;
    try { 個.コマ(秒); if (個.起) 動 = true; }
    catch (e) { console.warn(e); 個.外す(); }
  }
  if (動 && !document.hidden) 輪番 = requestAnimationFrame(輪を回す);
}
function 輪を起こす() {
  if (!輪番 && !document.hidden) { 前刻 = 0; 輪番 = requestAnimationFrame(輪を回す); }
}
function 可視変() {
  if (document.hidden) { 輪を止める(); 付一覧.forEach(個 => 個.隠れた()); }
  else 付一覧.forEach(個 => { if (個.起 && 個.見) 輪を起こす(); });
}

// 要素に手ざわりを付けて外す関数を返す
function 付ける(名, 要, o) {
  if (!定義[名]) throw new Error('定義が無い: ' + 名);
  const 定 = 定義[名], 数 = 表[名] || {}, 設 = o || {}, 作 = 作る(名, 設), 控 = 控えを作る(), 組 = {};
  const 向き = 設.向き || '両', 指図 = new Map();
  let 押 = false, 始待 = false, 離待 = false, 取消待 = false, 送 = null, 送始 = false;
  let dx = 0, dy = 0, x = 0, y = 0, vx = 0, vy = 0, 幅 = 100, 高 = 100, 中x = 0, 中y = 0;
  let 始x = 0, 始y = 0, 前x = 0, 前y = 0, 前時 = 0, 主指 = null, 窓付 = false, 済 = false;
  const 触 = new Set(); 控.合 = (e, d) => { 触.add(e); 合わせ(e, 組, d, 控); }; // 触 = 形を書いた要素（外す時に全部もどす）
  let 末出 = {}, 測値 = 定.測 ? 定.測(要, 設, 末出) : {}, 前強 = 強さを読む(名), 観 = null;
  const 測る = () => { const r = 要.getBoundingClientRect(); 幅 = Math.max(1, r.width); 高 = Math.max(1, r.height); 中x = r.left + r.width / 2; 中y = r.top + r.height / 2; };
  測る();
  const 窓外す = () => {
    if (!窓付) return;
    window.removeEventListener('pointermove', 動指); window.removeEventListener('pointerup', 離指); window.removeEventListener('pointercancel', 離指);
    窓付 = false; 窓聞数 -= 3;
  };
  const 個 = { 起: true, 見: true, 外す: null, 隠れた() { if (!指図.size) return; 指図.clear(); 窓外す(); if (押) { 押 = false; 離待 = 取消待 = true; vx = vy = 0; 個.起 = true; } },
    コマ(秒) {
      const 強 = 強さを読む(名);
      if (強 !== 前強) { 前強 = 強; 個.起 = true; }
      const 指たち = Array.from(指図.values());
      const 入 = { 押, 始: 始待, 離: 離待, 取消: 取消待, dx, dy, x, y, 幅, 高, vx, vy, 指たち, 送, 送始, 測: 測値 };
      if (離待 && !取消待 && !押) { 作.進(Object.assign({}, 入, { 押: true, 離: false }), 表.共通.コマ下, 強); 入.始 = 入.送始 = false; } // 1コマの中の素早い払い・つつきも落とさない
      始待 = 離待 = 取消待 = 送始 = false;
      末出 = 作.進(入, 秒, 強);
      if (定.描) 定.描(要, 末出, 控, 数, 設); else 控.合(要, 末出);
      if (設.変わった) 設.変わった(末出);
      if (末出.静 && !押) 個.起 = false;
    }
  };
  const 起こす = () => { if (!済) { 個.起 = true; if (個.見) 輪を起こす(); } };
  const 押指 = e => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (指図.size === 0) {
      if (離待) 個.コマ(表.共通.コマ下); // 前の指の終わりを先に済ませる
      測る(); if (定.測) 測値 = 定.測(要, 設, 末出);
      主指 = e.pointerId; 始x = 前x = e.clientX; 始y = 前y = e.clientY; 前時 = e.timeStamp || performance.now();
      dx = dy = vx = vy = 0; x = e.clientX - 中x; y = e.clientY - 中y;
      window.addEventListener('pointermove', 動指, { passive: true });
      window.addEventListener('pointerup', 離指, { passive: true });
      window.addEventListener('pointercancel', 離指, { passive: true });
      窓付 = true; 窓聞数 += 3;
      if (定.指 === '触る') { 押 = true; 始待 = true; 起こす(); }
    } else if (定.指 === 'つかむ' && !押) { 押 = true; 始待 = true; 起こす(); }
    指図.set(e.pointerId, { x: e.clientX - 中x, y: e.clientY - 中y });
  };
  const 動指 = e => {
    if (!指図.has(e.pointerId)) return;
    指図.set(e.pointerId, { x: e.clientX - 中x, y: e.clientY - 中y });
    if (e.pointerId !== 主指) return;
    const t = e.timeStamp || performance.now(), dt = (t - 前時) / 1000;
    dx = e.clientX - 始x; dy = e.clientY - 始y; x = e.clientX - 中x; y = e.clientY - 中y;
    if (dt > 0) { vx = 寄せる(vx, (e.clientX - 前x) / dt, 表.共通.速さのならし, dt); vy = 寄せる(vy, (e.clientY - 前y) / dt, 表.共通.速さのならし, dt); }
    前x = e.clientX; 前y = e.clientY; 前時 = t;
    if (向き === '横') { dy = 0; vy = 0; } else if (向き === '縦') { dx = 0; vx = 0; }
    if (定.指 === 'つかむ' && !押 && Math.hypot(dx, dy) >= 表.共通.引き始め) { 押 = true; 始待 = true; }
    if (押) 起こす();
  };
  const 離指 = e => {
    if (!指図.has(e.pointerId)) return;
    指図.delete(e.pointerId);
    if (指図.size > 0) { // 主の指が先に離れたら、残った指へ引きつぐ（動いた量は続きから）
      if (e.pointerId === 主指) { const [号, 点] = 指図.entries().next().value; 主指 = 号; 前x = 点.x + 中x; 前y = 点.y + 中y; 始x = 前x - dx; 始y = 前y - dy; x = 点.x; y = 点.y; vx = vy = 0; }
      return;
    }
    窓外す();
    if (!押) return;
    if (((e.timeStamp || performance.now()) - 前時) > 100) { vx = 0; vy = 0; }
    押 = false; 離待 = true; 取消待 = e.type === 'pointercancel'; 起こす();
  };
  if (定.指 === 'つかむ' || (定.指 === '触る' && 設.向き)) 控.様(要, 'touch-action', 向き === '横' ? 'pan-y' : 向き === '縦' ? 'pan-x' : 'none');
  if (定.指 === 'つかむ' || 定.指 === '触る') 要.addEventListener('pointerdown', 押指, { passive: true });
  if (typeof IntersectionObserver !== 'undefined') {
    観 = new IntersectionObserver(es => { 個.見 = es[es.length - 1].isIntersecting; if (個.見 && 個.起) 輪を起こす(); });
    観.observe(要);
  }
  if (付一覧.size === 0) { document.addEventListener('visibilitychange', 可視変); 可視聞 = true; 見張りを始める(); }
  付一覧.add(個); 輪を起こす();
  const 外す = () => {
    if (済) return; 済 = true;
    要.removeEventListener('pointerdown', 押指); 窓外す();
    if (観) 観.disconnect();
    付一覧.delete(個);
    if (付一覧.size === 0) { 輪を止める(); 見張りをやめる(); if (可視聞) { document.removeEventListener('visibilitychange', 可視変); 可視聞 = false; } }
    触.forEach(e => 合わせ(e, 組, null, 控));
    控.戻す(); みんな起こす();
  };
  個.外す = 外す;
  外す.送る = 物 => { 送 = 物; 送始 = true; 起こす(); };
  外す.起こす = 起こす;
  外す.今 = () => 末出;
  外す.作 = 作;
  return 外す;
}

// 全体を起こす・付いている数と聞き手の数を返す
function みんな起こす() { 付一覧.forEach(個 => { 個.起 = true; if (個.見) 輪を起こす(); }); }
function 付いている数() { return 付一覧.size; }
function 聞き手の数() { return 窓聞数 + (可視聞 ? 1 : 0) + 見張りの数(); }

// --- しまい口 ---
const しまい頭 = 'チャットと声/手ざわり/';
const 設定の鍵 = '設定';

let しまい口 = {
  読む(鍵, 既定) {
    try {
      if (typeof localStorage === 'undefined') return 既定;
      const 生 = localStorage.getItem(しまい頭 + 鍵);
      return 生 == null ? 既定 : JSON.parse(生);
    } catch (_) { return 既定; }
  },
  書く(鍵, 値) {
    try {
      if (typeof localStorage === 'undefined') return;
      localStorage.setItem(しまい頭 + 鍵, JSON.stringify(値));
    } catch (_) {}
  }
};

function しまい口を替える(新) {
  if (新 && typeof 新.読む === 'function' && typeof 新.書く === 'function') {
    しまい口 = 新;
    設定 = 整える(しまい口.読む(設定の鍵, null));
    設定を読む済 = true;
    変化を知らせる();
    みんな起こす();
  }
}

// --- 設定 ---
const 強さの名 = ['なし', 'ひかえめ', 'ふつう'];
let 設定 = { 全体: 表.強さ.始め, 外し: [] };
let 設定を読む済 = false;
const 設定の聞き手 = new Set();

function 整える(生) {
  const 全体 = 生 && 強さの名.indexOf(生.全体) >= 0 ? 生.全体 : 表.強さ.始め;
  const 外し = [];
  if (生 && Array.isArray(生.外し)) {
    for (let i = 0; i < 生.外し.length; i++) {
      const 名 = 生.外し[i];
      if (typeof 名 === 'string' && 定義[名] && 外し.indexOf(名) < 0) 外し.push(名);
    }
  }
  return { 全体, 外し };
}

function 今の設定() {
  if (!設定を読む済) {
    設定 = 整える(しまい口.読む(設定の鍵, null));
    設定を読む済 = true;
  }
  return 設定;
}

function 変化を知らせる() {
  const 写し = 設定を読む();
  設定の聞き手.forEach((関数) => { try { 関数(写し); } catch (_) {} });
}

function 設定を読む() {
  const 今 = 今の設定();
  return { 全体: 今.全体, 外し: 今.外し.slice() };
}

function 設定を変える(部) {
  const 今 = 今の設定();
  const 次 = 整える({
    全体: 部 && 強さの名.indexOf(部.全体) >= 0 ? 部.全体 : 今.全体,
    外し: 部 && Array.isArray(部.外し) ? 部.外し : 今.外し
  });
  設定 = 次;
  しまい口.書く(設定の鍵, 次);
  変化を知らせる();
  みんな起こす();
}

function 設定が変わったら(関数) {
  if (typeof 関数 !== 'function') return () => {};
  設定の聞き手.add(関数);
  return () => { 設定の聞き手.delete(関数); };
}

function 強さを読む(名) {
  const 今 = 今の設定();
  let 値 = 表.強さ[今.全体];
  if (typeof 値 !== 'number') 値 = 1;
  if (名 && 今.外し.indexOf(名) >= 0) return 0;
  if (節約か()) 値 *= 表.強さ.節約の倍;
  return 切る(値, 0, 1);
}

// --- 節約の見張り ---
let 重さ口 = null;
let 見張り中 = false;
let 覚えた属性節約 = false;
let 覚えた動き節約 = false;
let 外す見張り = [];

function 属性で節約か() {
  if (typeof document === 'undefined' || !document.documentElement) return false;
  const 根 = document.documentElement;
  return 根.hasAttribute('data-軽く') || 根.hasAttribute('data-ひかえめ');
}

function 動きを減らすか() {
  try {
    return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch (_) { return false; }
}

function 重さで節約か() {
  try { return !!(重さ口 && typeof 重さ口.入 === 'function' && 重さ口.入('動き')); }
  catch (_) { return false; }
}

function 節約か() {
  const 環境節約 = 見張り中 ? (覚えた属性節約 || 覚えた動き節約) : (属性で節約か() || 動きを減らすか());
  return 環境節約 || 重さで節約か();
}

function 見張りを始める() {
  if (見張り中 || typeof window === 'undefined' || typeof document === 'undefined') return;
  覚えた属性節約 = 属性で節約か();
  覚えた動き節約 = 動きを減らすか();
  const 変わったか見る = () => {
    const 前 = 覚えた属性節約 || 覚えた動き節約;
    覚えた属性節約 = 属性で節約か();
    覚えた動き節約 = 動きを減らすか();
    if (前 !== (覚えた属性節約 || 覚えた動き節約)) {
      変化を知らせる();
      みんな起こす();
    }
  };

  // 1. matchMedia の change
  const 媒 = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const 媒の関数 = () => 変わったか見る();
  if (媒) {
    if (媒.addEventListener) 媒.addEventListener('change', 媒の関数);
    else if (媒.addListener) 媒.addListener(媒の関数);
  }
  外す見張り.push(() => {
    if (!媒) return;
    if (媒.removeEventListener) 媒.removeEventListener('change', 媒の関数);
    else if (媒.removeListener) 媒.removeListener(媒の関数);
  });

  // 2. html 属性の監視
  const 根 = document.documentElement;
  const 観 = typeof MutationObserver !== 'undefined' && 根
    ? new MutationObserver(変わったか見る) : null;
  if (観) 観.observe(根, { attributes: true, attributeFilter: ['data-軽く', 'data-ひかえめ'] });
  外す見張り.push(() => { if (観) 観.disconnect(); });

  // 3. 他タブの storage
  const 蔵の関数 = (e) => {
    if (e && e.key && e.key !== しまい頭 + 設定の鍵) return;
    設定 = 整える(しまい口.読む(設定の鍵, null));
    設定を読む済 = true;
    変化を知らせる();
    みんな起こす();
  };
  window.addEventListener('storage', 蔵の関数);
  外す見張り.push(() => window.removeEventListener('storage', 蔵の関数));

  見張り中 = true;
}

function 見張りをやめる() {
  for (let i = 0; i < 外す見張り.length; i++) 外す見張り[i]();
  外す見張り = [];
  見張り中 = false;
}

function 見張りの数() {
  return 見張り中 ? 外す見張り.length : 0;
}

// --- 設定の板 ---
const 組の順 = ['触り心地', 'ボタン', '引っぱる', 'マスコット', '生きている感じ'];
const 板の見た目 = `
.手ざわり-板{box-sizing:border-box;width:100%;max-width:100%;padding:16px;color:var(--字,#3a2614);background:var(--紙,#fffaf0);border:1px solid var(--枠,#d8c3a0);border-radius:12px;font-size:15px;line-height:1.5;overflow-wrap:anywhere}
.手ざわり-板 *,.手ざわり-板 *::before,.手ざわり-板 *::after{box-sizing:border-box}
.手ざわり-板 .見出し{margin:0 0 10px;font-size:16px;font-weight:700}
.手ざわり-板 .強さ列{display:flex;gap:8px;margin-bottom:12px}
.手ざわり-板 .強さ鍵{flex:1;min-height:44px;padding:10px 6px;font-size:15px;font-weight:700;color:var(--字,#3a2614);background:var(--紙,#fffaf0);border:2px solid var(--枠,#d8c3a0);border-radius:10px;cursor:pointer}
.手ざわり-板 .強さ鍵[aria-checked="true"]{background:var(--木,#7a4f1f);color:var(--紙,#fffaf0);border-color:var(--木,#7a4f1f)}
.手ざわり-板 .知らせ{margin:0 0 12px;padding:8px 10px;font-size:15px;border:1px solid var(--枠,#d8c3a0);border-radius:8px;background:rgba(122,79,31,.08)}
.手ざわり-板 .小見出し{margin:16px 0 8px;font-size:16px;font-weight:700}
.手ざわり-板 .組見出し{margin:12px 0 4px;font-size:15px;font-weight:700;color:var(--木,#7a4f1f)}
.手ざわり-板 .個列.休み{opacity:.48}
.手ざわり-板 .行{display:flex;align-items:center;gap:10px;min-height:44px;padding:6px 4px;font-size:15px;border-bottom:1px solid var(--枠,#d8c3a0);cursor:pointer}
.手ざわり-板 .行 input{width:20px;height:20px;flex:0 0 auto;accent-color:var(--木,#7a4f1f)}
.手ざわり-板 .戻す{width:100%;min-height:44px;margin-top:16px;padding:10px 14px;font-size:15px;font-weight:700;color:var(--木,#7a4f1f);background:var(--紙,#fffaf0);border:2px solid var(--枠,#d8c3a0);border-radius:10px;cursor:pointer}
`;

function 板を出す(親) {
  if (!親 || typeof document === 'undefined') return () => {};
  const 板 = document.createElement('div');
  板.className = '手ざわり-板';
  const 装 = document.createElement('style');
  装.textContent = 板の見た目;
  板.appendChild(装);

  const 題 = document.createElement('div');
  題.className = '見出し';
  題.textContent = '手ざわりの強さ';
  板.appendChild(題);

  const 強さ列 = document.createElement('div');
  強さ列.className = '強さ列';
  強さ列.setAttribute('role', 'radiogroup');
  強さ列.setAttribute('aria-label', '手ざわりの強さ');
  const 強さ鍵たち = {};
  強さの名.forEach((名) => {
    const 鍵 = document.createElement('button');
    鍵.type = 'button';
    鍵.className = '強さ鍵';
    鍵.setAttribute('role', 'radio');
    鍵.textContent = 名;
    鍵.addEventListener('click', () => 設定を変える({ 全体: 名 }));
    強さ列.appendChild(鍵);
    強さ鍵たち[名] = 鍵;
  });
  板.appendChild(強さ列);

  const 節約行 = document.createElement('p');
  節約行.className = '知らせ';
  節約行.textContent = 'いまは動きを減らしているので、弱めています';
  板.appendChild(節約行);

  const 個題 = document.createElement('div');
  個題.className = '小見出し';
  個題.textContent = '1つずつ選ぶ';
  板.appendChild(個題);

  const なし行 = document.createElement('p');
  なし行.className = '知らせ';
  なし行.textContent = '全体が『なし』なので、どれも動きません';
  板.appendChild(なし行);

  const 個列 = document.createElement('div');
  個列.className = '個列';
  const 箱たち = {};
  const 名一覧 = Object.keys(定義);
  組の順.forEach((組名) => {
    const 該当 = 名一覧.filter((名) => 定義[名] && 定義[名].組 === 組名);
    if (!該当.length) return;
    const 組見 = document.createElement('div');
    組見.className = '組見出し';
    組見.textContent = 組名;
    個列.appendChild(組見);
    該当.forEach((名) => {
      const 札 = document.createElement('label');
      札.className = '行';
      const 箱 = document.createElement('input');
      箱.type = 'checkbox';
      箱.addEventListener('change', () => {
        const 外し = 設定を読む().外し.filter((x) => x !== 名);
        if (!箱.checked) 外し.push(名);
        設定を変える({ 外し });
      });
      const 字 = document.createElement('span');
      字.textContent = 定義[名].題 || 名;
      札.appendChild(箱);
      札.appendChild(字);
      個列.appendChild(札);
      箱たち[名] = 箱;
    });
  });
  板.appendChild(個列);

  const 戻す鍵 = document.createElement('button');
  戻す鍵.type = 'button';
  戻す鍵.className = '戻す';
  戻す鍵.textContent = 'ぜんぶ元に戻す';
  戻す鍵.addEventListener('click', () => 設定を変える({ 全体: 表.強さ.始め, 外し: [] }));
  板.appendChild(戻す鍵);

  function 描く() {
    const 今 = 設定を読む();
    強さの名.forEach((名) => 強さ鍵たち[名].setAttribute('aria-checked', String(今.全体 === 名)));
    節約行.hidden = !節約か();
    const なし = 今.全体 === 'なし';
    なし行.hidden = !なし;
    個列.classList.toggle('休み', なし);
    Object.keys(箱たち).forEach((名) => { 箱たち[名].checked = 今.外し.indexOf(名) < 0; });
  }

  描く();
  const 聞きやめ = 設定が変わったら(描く);
  親.appendChild(板);

  return function 消す() {
    聞きやめ();
    if (板.parentNode) 板.parentNode.removeChild(板);
  };
}

// --- 手ざわり21こ ---
足す('端で重くなる', {
  題: '端で重くなって戻る', 組: '触り心地', 指: 'つかむ',
  始: function () { return { x: 0, y: 0, sx: 0, sy: 0, vx: 0, vy: 0, v_x: 0, v_y: 0 }; },
  進: function (状, 入, 秒, 数, 強, o) {
    var h = (typeof o.範囲 === 'function' ? o.範囲() : o.範囲) || {};
    var 左 = h.左 || 0, 右 = h.右 || 0, 上 = h.上 || 0, 下 = h.下 || 0;
    if (入.始) { 状.sx = 状.x; 状.sy = 状.y; 状.vx = 0; 状.vy = 0; 状.v_x = 0; 状.v_y = 0; }
    if (入.押) {
      var rx = 状.sx + 入.dx, ry = 状.sy + 入.dy;
      var ox = rx < 左 ? rx - 左 : rx > 右 ? rx - 右 : 0, oy = ry < 上 ? ry - 上 : ry > 下 ? ry - 下 : 0;
      状.x = rx - ox + ゴム(ox, 数.固さ, 数.長さ) * 強; 状.y = ry - oy + ゴム(oy, 数.固さ, 数.長さ) * 強;
      状.vx = 入.vx; 状.vy = 入.vy; 状.v_x = 0; 状.v_y = 0;
      return { x: 状.x, y: 状.y };
    }
    var tx = 切る(状.x, 左, 右), ty = 切る(状.y, 上, 下);
    if (強 <= 0) { 状.x = tx; 状.y = ty; 状.vx = 0; 状.vy = 0; 状.v_x = 0; 状.v_y = 0; return { x: tx, y: ty, 静: true }; }
    if (入.取消) { 状.vx = 0; 状.vy = 0; }
    if (状.x >= 左 && 状.x <= 右 && 状.y >= 上 && 状.y <= 下 && Math.hypot(状.vx, 状.vy) > 数.止まる速さ) {
      var d = Math.exp(-秒 / 数.すべり秒数);
      状.x += 状.vx * 秒; 状.y += 状.vy * 秒; 状.vx *= d; 状.vy *= d;
      return { x: 状.x, y: 状.y };
    }
    状.vx = 0; 状.vy = 0; var g = 混ぜる(1, 数.減衰, 強);
    ばね(状, 'x', tx, 数.速さ, g, 秒); ばね(状, 'y', ty, 数.速さ, g, 秒);
    return { x: 状.x, y: 状.y, 静: 止まった(状, 'x', tx, 数.止まる幅) && 止まった(状, 'y', ty, 数.止まる幅) };
  }
});

足す('すべって止まる', {
  題: '払うとすべって止まる', 組: '触り心地', 指: 'つかむ',
  始: function () { return { x: 0, y: 0, sx: 0, sy: 0, vx: 0, vy: 0 }; },
  進: function (状, 入, 秒, 数, 強, o) {
    var h = (typeof o.範囲 === 'function' ? o.範囲() : o.範囲) || {};
    var 左 = h.左 || 0, 右 = h.右 || 0, 上 = h.上 || 0, 下 = h.下 || 0;
    if (入.始) { 状.sx = 状.x; 状.sy = 状.y; 状.vx = 0; 状.vy = 0; }
    if (入.押) { 状.x = 状.sx + 入.dx; 状.y = 状.sy + 入.dy; 状.vx = 入.vx; 状.vy = 入.vy; return { x: 状.x, y: 状.y }; }
    if (強 <= 0) { 状.x = 切る(状.x, 左, 右); 状.y = 切る(状.y, 上, 下); 状.vx = 0; 状.vy = 0; return { x: 状.x, y: 状.y, 静: true }; }
    if (入.取消) { 状.vx = 0; 状.vy = 0; }
    var d = Math.exp(-秒 / (数.すべり秒数 * 強));
    状.x += 状.vx * 秒; 状.y += 状.vy * 秒; 状.vx *= d; 状.vy *= d;
    var tx = 切る(状.x, 左, 右), ty = 切る(状.y, 上, 下);
    if (状.x < 左 || 状.x > 右) { 状.vx = 0; 状.x = 寄せる(状.x, tx, 数.端へ秒数, 秒); }
    if (状.y < 上 || 状.y > 下) { 状.vy = 0; 状.y = 寄せる(状.y, ty, 数.端へ秒数, 秒); }
    var s = Math.hypot(状.vx, 状.vy) <= 数.止まる速さ && Math.abs(状.x - tx) <= 数.止まる幅 && Math.abs(状.y - ty) <= 数.止まる幅;
    if (s) { 状.vx = 0; 状.vy = 0; 状.x = tx; 状.y = ty; }
    return { x: 状.x, y: 状.y, 静: s };
  }
});

足す('枠に吸い付く', {
  題: '近い空き枠に吸い付く', 組: '触り心地', 指: 'つかむ',
  始: function () { return { x: 0, y: 0, sx: 0, sy: 0, tx: 0, ty: 0, v_x: 0, v_y: 0, 倍: 1, 先: -1, 待: false }; },
  測: function (要, o, 前) {
    var r = 要.getBoundingClientRect(), mx = r.left + r.width / 2 - (前.x || 0), my = r.top + r.height / 2 - (前.y || 0);
    var 枠 = [], a = (typeof o.枠 === 'function' ? o.枠() : o.枠) || [];
    for (var i = 0; i < a.length; i++) {
      var b = a[i].getBoundingClientRect();
      枠.push({ x: b.left + b.width / 2 - mx, y: b.top + b.height / 2 - my, 空: typeof o.空き === 'function' ? o.空き(a[i], i) !== false : true });
    }
    return { 枠: 枠 };
  },
  進: function (状, 入, 秒, 数, 強, o) {
    if (入.始) { 状.sx = 状.x; 状.sy = 状.y; 状.v_x = 0; 状.v_y = 0; 状.待 = false; }
    if (入.押) {
      状.x = 状.sx + 入.dx; 状.y = 状.sy + 入.dy;
      if (強 > 0) ばね(状, '倍', 1 + (数.つまみ倍 - 1) * 強, 数.速さ, 混ぜる(1, 数.減衰, 強), 秒); else { 状.倍 = 1; 状.v_倍 = 0; }
      return { x: 状.x, y: 状.y, 倍x: 状.倍, 倍y: 状.倍 };
    }
    if (入.離) {
      状.tx = 状.sx; 状.ty = 状.sy; 状.先 = -1; 状.待 = true;
      var a = (入.測 && 入.測.枠) || [], best = 数.届く;
      if (!入.取消) for (var i = 0; i < a.length; i++) if (a[i].空) {
        var dist = Math.hypot(a[i].x - 状.x, a[i].y - 状.y);
        if (dist <= best) { best = dist; 状.tx = a[i].x; 状.ty = a[i].y; 状.先 = i; }
      }
    }
    var s = 強 <= 0;
    if (s) { 状.x = 状.tx; 状.y = 状.ty; 状.倍 = 1; 状.v_x = 状.v_y = 状.v_倍 = 0; } // なし: 枠へすぐ入る
    else {
      var g = 混ぜる(1, 数.減衰, 強);
      ばね(状, 'x', 状.tx, 数.速さ, g, 秒); ばね(状, 'y', 状.ty, 数.速さ, g, 秒); ばね(状, '倍', 1, 数.速さ, g, 秒);
      s = 止まった(状, 'x', 状.tx, 数.止まる幅) && 止まった(状, 'y', 状.ty, 数.止まる幅) && 止まった(状, '倍', 1, 数.細かい幅);
    }
    if (s && 状.待) { 状.待 = false; if (typeof o.着いた === 'function') o.着いた(状.先); }
    return { x: 状.x, y: 状.y, 倍x: 状.倍, 倍y: 状.倍, 静: s };
  }
});

足す('ぐらぐらしない', { 題: '行き過ぎて ぐらぐらしない', 組: '触り心地', 指: 'なし',
  始: function () { return { x: 0, y: 0, 倍: 1, 傾: 0, 先x: 0, 先y: 0, 先倍: 1, 先傾: 0, 済: true }; },
  進: function (状, 入, 秒, 数, 強, o) {
    if (入.送始 && 入.送) {
      if (入.送.x !== undefined) 状.先x = 入.送.x;
      if (入.送.y !== undefined) 状.先y = 入.送.y;
      if (入.送.倍 !== undefined) 状.先倍 = 入.送.倍;
      if (入.送.傾 !== undefined) 状.先傾 = 入.送.傾;
      状.済 = false;
    }
    if (強 <= 0) {
      状.x = 状.先x; 状.y = 状.先y; 状.倍 = 状.先倍; 状.傾 = 状.先傾;
      状.v_x = 状.v_y = 状.v_倍 = 状.v_傾 = 0;
      if (!状.済) { 状.済 = true; if (o && o.着いた) o.着いた(); }
      return { x: 状.x, y: 状.y, 倍x: 状.倍, 倍y: 状.倍, 傾: 状.傾, 静: true };
    }
    var 速 = 数.速さ * 混ぜる(数.弱い時の速さ倍, 1, 強);
    ばね(状, 'x', 状.先x, 速, 1, 秒); ばね(状, 'y', 状.先y, 速, 1, 秒);
    ばね(状, '倍', 状.先倍, 速, 1, 秒); ばね(状, '傾', 状.先傾, 速, 1, 秒);
    var 止 = 止まった(状, 'x', 状.先x, 数.幅) & 止まった(状, 'y', 状.先y, 数.幅) & 止まった(状, '倍', 状.先倍, 数.細かい幅) & 止まった(状, '傾', 状.先傾, 数.細かい幅);
    if (止 && !状.済) { 状.済 = true; if (o && o.着いた) o.着いた(); }
    return { x: 状.x, y: 状.y, 倍x: 状.倍, 倍y: 状.倍, 傾: 状.傾, 静: !!止 };
  }
});

足す('二本指', { 題: '2本指で広げて回せる', 組: '触り心地', 指: 'つかむ',
  始: function () { return { x: 0, y: 0, 倍: 1, 生倍: 1, 傾: 0, 基x: 0, 基y: 0, 前: null }; },
  進: function (状, 入, 秒, 数, 強) {
    if (入.始) { 状.基x = 状.x; 状.基y = 状.y; 状.生倍 = 状.倍; 状.前 = null; }
    var 指 = 入.指たち || [], 越 = 数.越え * 強;
    if (入.押 && 指.length >= 2) {
      var x0 = 指[0].x + 状.基x, y0 = 指[0].y + 状.基y, x1 = 指[1].x + 状.基x, y1 = 指[1].y + 状.基y;
      var 距 = Math.hypot(x1 - x0, y1 - y0) || 1, 角 = Math.atan2(y1 - y0, x1 - x0), mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
      if (状.前 && 状.前.数 === 2) {
        var k = 距 / (状.前.距 || 1), t = 角 - 状.前.角, c = Math.cos(t) * k, z = Math.sin(t) * k, ux = 状.x - 状.前.x, uy = 状.y - 状.前.y;
        状.x = mx + ux * c - uy * z; 状.y = my + ux * z + uy * c; 状.傾 += t;
        状.生倍 = 切る(状.生倍 * k, 数.下限 - 越 * 2, 数.上限 + 越 * 2);
        状.倍 = 越 > 0 ? (状.生倍 > 数.上限 ? 数.上限 + ゴム(状.生倍 - 数.上限, 1, 越) : 状.生倍 < 数.下限 ? 数.下限 + ゴム(状.生倍 - 数.下限, 1, 越) : 状.生倍) : 切る(状.生倍, 数.下限, 数.上限);
      }
      状.v_倍 = 0; 状.前 = { 数: 2, 距: 距, 角: 角, x: mx, y: my };
    } else if (入.押 && 指.length === 1) {
      var px = 指[0].x + 状.基x, py = 指[0].y + 状.基y;
      if (状.前 && 状.前.数 === 1) { 状.x += px - 状.前.x; 状.y += py - 状.前.y; }
      状.v_倍 = 0; 状.前 = { 数: 1, x: px, y: py };
    } else {
      状.前 = null;
      var 先倍 = 切る(状.倍, 数.下限, 数.上限);
      if (強 <= 0) { 状.倍 = 状.生倍 = 先倍; 状.v_倍 = 0; return { x: 状.x, y: 状.y, 倍x: 状.倍, 倍y: 状.倍, 傾: 状.傾, 静: true }; }
      ばね(状, '倍', 先倍, 数.速さ, 1, 秒); 状.生倍 = 状.倍;
      return { x: 状.x, y: 状.y, 倍x: 状.倍, 倍y: 状.倍, 傾: 状.傾, 静: 止まった(状, '倍', 先倍, 数.幅) };
    }
    return { x: 状.x, y: 状.y, 倍x: 状.倍, 倍y: 状.倍, 傾: 状.傾, 静: false };
  }
});

足す('ぴとっ', { 題: '近づくと ぴとっとくっつく', 組: '触り心地', 指: 'つかむ',
  始: function () { return { x: 0, y: 0, 基x: 0, 基y: 0, j: 0, 付: false }; },
  測: function (要, o, 前) {
    var 的 = o && (typeof o.相手 === 'function' ? o.相手() : o.相手);
    if (!的 || !的.getBoundingClientRect) return { 相手: null };
    var a = 要.getBoundingClientRect(), b = 的.getBoundingClientRect();
    return { 相手: { x: b.left + b.width / 2 - (a.left + a.width / 2 - (前.x || 0)), y: b.top + b.height / 2 - (a.top + a.height / 2 - (前.y || 0)), 幅: b.width } };
  },
  進: function (状, 入, 秒, 数, 強, o) {
    if (入.始) { 状.基x = 状.x; 状.基y = 状.y; 状.付 = false; }
    var 的 = 入.測 && 入.測.相手, 静 = true;
    if (入.押) {
      var tx = 状.基x + 入.dx, ty = 状.基y + 入.dy;
      状.x = 強 > 0 ? 寄せる(状.x, tx, 数.追う秒数, 秒) : tx;
      状.y = 強 > 0 ? 寄せる(状.y, ty, 数.追う秒数, 秒) : ty;
      状.j = 0; 状.v_j = 0; 静 = false;
    } else if (的) {
      var d = Math.hypot(的.x - 状.x, 的.y - 状.y), 近 = d < (入.幅 + 的.幅) / 2 + 数.近い;
      if (近) {
        if (強 <= 0) { 状.x = 的.x; 状.y = 的.y; d = 0; }
        else { 状.x = 寄せる(状.x, 的.x, 数.寄る秒数, 秒); 状.y = 寄せる(状.y, 的.y, 数.寄る秒数, 秒); d = Math.hypot(的.x - 状.x, 的.y - 状.y); }
        if (d < 数.付く距離 && !状.付) { 状.付 = true; if (o && o.付いた) o.付いた(); }
        if (強 > 0) {
          ばね(状, 'j', 状.付 ? 1 : 0, 数.揺れ速さ, 混ぜる(1, 数.揺れ減衰, 強), 秒);
          var 止j = 止まった(状, 'j', 状.付 ? 1 : 0, 数.細かい幅);
          if (d < 数.幅) { 状.x = 的.x; 状.y = 的.y; 静 = 止j; } else { 静 = false; }
        }
      }
    }
    var 揺 = (状.v_j || 0) * 数.揺れ率 * 強;
    return { x: 状.x, y: 状.y, 倍x: 1 + 揺, 倍y: 1 - 揺, 静: 静 };
  }
});

足す('手書きのブレ', { 題: '手書きのブレが消える', 組: '触り心地', 指: '触る',
  始: function () { return { f: null }; },
  進: function (状, 入, 秒, 数, 強) {
    if (!入.押) { 状.f = null; return { 点: null, 静: true }; }
    var A = function (c) { return 1 / (1 + 1 / (2 * Math.PI * c * 秒)); };
    if (入.始 || !状.f) 状.f = { x: 入.x, y: 入.y, vx: 0, vy: 0, px: 入.x, py: 入.y };
    var f = 状.f, a = A(数.速さ切れ);
    f.vx += ((入.x - f.px) / 秒 - f.vx) * a;
    f.vy += ((入.y - f.py) / 秒 - f.vy) * a;
    f.px = 入.x; f.py = 入.y;
    var c = 数.最小切れ + 数.速さ係 * Math.hypot(f.vx, f.vy), b = A(c);
    f.x += (入.x - f.x) * b; f.y += (入.y - f.y) * b;
    return { 点: { x: 混ぜる(入.x, f.x, 強), y: 混ぜる(入.y, f.y, 強), 始: !!入.始 } };
  },
  描: function (要, 出, 控, 数, o) { if (出.点 && o && o.点) o.点(出.点.x, 出.点.y, 出.点.始); }
});

足す('めくれる', { 題: '紙みたいにめくれる', 組: '触り心地', 指: 'つかむ',
  始: function () { return { x: null, y: null, 持: false, 行: false, 済: false, 始x: 0, 始y: 0 }; },
  進: function (状, 入, 秒, 数, 強, o) {
    var W = 入.幅, H = 入.高;
    if (状.x === null) { 状.x = W; 状.y = H; }
    if (入.送始 && 入.送 === '戻す') { 状.済 = false; 状.持 = false; 状.行 = false; 状.x = W; 状.y = H; return { 残り: null, 折り: null, 静: true }; }
    if (状.済) return { 残り: [], 折り: [], 静: true };
    if (入.始) {
      var fx = 入.x + W / 2, fy = 入.y + H / 2;
      if (fx >= W * (1 - 数.つまみ) && fy >= H * (1 - 数.つまみ)) { 状.持 = true; 状.行 = false; 状.始x = 状.x; 状.始y = 状.y; }
    }
    if (強 === 0) {
      if (入.離 && 状.持) {
        状.持 = false;
        if (!入.取消 && -入.dx > W * (1 - 数.めくり切る)) { 状.済 = true; if (o && o.めくれた) o.めくれた(); return { 残り: [], 折り: [], 静: true }; }
      }
      return { 残り: null, 折り: null, 静: !状.持 };
    }
    if (入.押 && 状.持) { 状.x = 状.始x + 入.dx; 状.y = 状.始y + 入.dy; }
    else {
      if (入.離 && 状.持) { 状.持 = false; 状.行 = !入.取消 && 状.x < W * 数.めくり切る; }
      var T = 数.秒数 * 強, tx = 状.行 ? -W * 数.行き先x : W;
      状.x = 寄せる(状.x, tx, T, 秒); 状.y = 寄せる(状.y, H, T, 秒);
      if (状.行 && Math.abs(状.x - tx) < 数.着き) { 状.済 = true; 状.行 = false; if (o && o.めくれた) o.めくれた(); return { 残り: [], 折り: [], 静: true }; }
      if (!状.行 && Math.hypot(状.x - W, 状.y - H) < 数.着き) { 状.x = W; 状.y = H; return { 残り: null, 折り: null, 静: true }; }
    }
    var px = 状.x, py = 状.y, d = Math.hypot(px, py - H), lim = W * 数.届く;
    if (d > lim) { px = px * lim / d; py = H + (py - H) * lim / d; }
    var mx = (px + W) / 2, my = (py + H) / 2, nx = W - px, ny = H - py, L = Math.hypot(nx, ny);
    if (L < 1) return { 残り: null, 折り: null, 静: !状.持 };
    var side = function (p) { return ((p[0] - mx) * nx + (p[1] - my) * ny) / L; };
    var P = [[0, 0], [W, 0], [W, H], [0, H]];
    var cut = function (sg) {
      var r = [];
      P.forEach(function (a, i) {
        var b = P[(i + 1) % P.length], A = side(a) * sg, B = side(b) * sg;
        if (A >= 0) r.push(a);
        if (A * B < 0) { var t = A / (A - B); r.push([混ぜる(a[0], b[0], t), 混ぜる(a[1], b[1], t)]); }
      });
      return r;
    };
    var fold = cut(1).map(function (p) { var k = 2 * side(p) / L; return [p[0] - nx * k, p[1] - ny * k]; });
    return { 残り: cut(-1), 折り: fold, 角: [px, py], 折: [mx, my], 幅: W, 高: H };
  },
  描: function (要, 出, 控, 数, o) {
    var d = 控.物.裏;
    if (出.残り === null) { 控.元へ(要, 'clip-path'); if (d) 控.様(d, 'display', 'none'); return; }
    var poly = function (ps, ox, oy) { return 'polygon(' + ps.map(function (p) { return (p[0] + ox) + 'px ' + (p[1] + oy) + 'px'; }).join(',') + ')'; };
    控.様(要, 'clip-path', 出.残り.length > 2 ? poly(出.残り, 0, 0) : 'polygon(0 0,0 0,0 0)');
    if (!d && 要.parentNode) {
      d = document.createElement('div'); 控.型(d, 'aria-hidden', 'true');
      控.様(d, 'position', 'absolute'); 控.様(d, 'pointer-events', 'none');
      控.足す(要.parentNode, d); 控.物.裏 = d;
    }
    if (!d) return;
    if (出.折り && 出.折り.length > 2) {
      var c = (o && o.裏) || ['#cdb98a', '#fff6df', '#eadcb9'];
      var ang = Math.atan2(出.角[0] - 出.折[0], -(出.角[1] - 出.折[1]));
      控.様(d, 'display', 'block'); 控.様(d, 'left', (要.offsetLeft - 出.幅) + 'px'); 控.様(d, 'top', (要.offsetTop - 出.高) + 'px');
      控.様(d, 'width', (出.幅 * 2 + 出.幅) + 'px'); 控.様(d, 'height', (出.高 * 2 + 出.高) + 'px');
      控.様(d, 'clip-path', poly(出.折り, 出.幅, 出.高));
      控.様(d, 'background', 'linear-gradient(' + ang + 'rad,' + c[0] + ' 0%,' + c[1] + ' ' + (数.光位置 * 100) + '%,' + c[2] + ' 100%)');
    } else { 控.様(d, 'display', 'none'); }
  }
});

足す('てっぺん', { 題: 'てっぺんで ふわっと止まる', 組: '生きている感じ', 指: 'なし',
  始: function () { return { 動: false, t: 0, 残: 0, 足す: false }; },
  進: function (状, 入, 秒, 数, 強, o) {
    if (入.送始) {
      if (強 === 0) { if (o && o.着いた) o.着いた(); return { y: 0, 静: true }; }
      if (状.動) { 状.足す = true; }
      else { 状.動 = true; 状.t = 0; 状.残 = Math.max(1, (入.送 && 入.送.回数) || 数.回数); 状.足す = false; }
    }
    if (!状.動) return { y: 0, 静: true };
    状.t += 秒;
    var 周期 = 数.秒数 + 数.間;
    if (状.t >= 数.秒数 && 状.残 <= 1 && !状.足す) {
      状.動 = false; if (o && o.着いた) o.着いた(); return { y: 0, 静: true };
    }
    if (状.t >= 周期) {
      状.t -= 周期;
      if (状.残 > 1) 状.残 -= 1;
      else if (状.足す) { 状.足す = false; }
    }
    var u = 状.t / 数.秒数;
    var h = u < 0 || u > 1 ? 0 : 2 * 2 * (o && o.高さ || 数.高さ) * 強 * u * (1 - u);
    return { y: -h };
  }
});

足す('となりがよける', {
  題: 'つかむと となりがよける', 組: '触り心地', 指: 'つかむ',
  始: function () { return { x: 0, y: 0, v_x: 0, v_y: 0, となり: [] }; },
  測: function (要, o, 前) {
    var 要たち = typeof o.となり === 'function' ? o.となり(要) : (o.となり || (要.parentNode ? Array.from(要.parentNode.children).filter(function (c) { return c !== 要; }) : []));
    var r = 要.getBoundingClientRect(), mx = r.left + r.width / 2 - (前.x || 0), my = r.top + r.height / 2 - (前.y || 0);
    return { 要たち: 要たち, となり: 要たち.map(function (c, i) {
      var cr = c.getBoundingClientRect(), p = 前.となり && 前.となり[i] ? 前.となり[i] : { x: 0, y: 0 };
      return { x: cr.left + cr.width / 2 - p.x - mx, y: cr.top + cr.height / 2 - p.y - my };
    }) };
  },
  進: function (状, 入, 秒, 数, 強, o) {
    var 測 = 入.測.となり || [], 要たち = 入.測.要たち || [], 減 = 混ぜる(1, 数.減衰, 強), 静 = !入.押;
    if (状.となり.length !== 測.length) 状.となり = 測.map(function () { return { x: 0, y: 0, v_x: 0, v_y: 0 }; });
    if (入.離 && o.離した) o.離した(状.x, 状.y);
    if (入.押) { 状.x = 入.dx; 状.y = 入.dy; 状.v_x = 0; 状.v_y = 0; }
    else if (強 <= 0) { 状.x = 0; 状.y = 0; 状.v_x = 0; 状.v_y = 0; }
    else { ばね(状, 'x', 0, 数.速さ, 減, 秒); ばね(状, 'y', 0, 数.速さ, 減, 秒); if (!止まった(状, 'x', 0, 数.止まり幅) || !止まった(状, 'y', 0, 数.止まり幅)) 静 = false; }
    var となり = 状.となり.map(function (t, i) {
      if (強 <= 0) { t.x = 0; t.y = 0; t.v_x = 0; t.v_y = 0; return { x: 0, y: 0 }; }
      var dx = 測[i].x - 状.x, dy = 測[i].y - 状.y, d = Math.hypot(dx, dy);
      var 量 = 入.押 ? 数.よけ幅 * 強 * Math.exp(-d * d / (2 * 数.届く * 数.届く)) : 0;
      var tx = 量 * (d < 1 ? (i % 2 ? 1 : -1) : dx / d), ty = 量 * (d < 1 ? 0 : dy / d);
      ばね(t, 'x', tx, 数.速さ, 減, 秒); ばね(t, 'y', ty, 数.速さ, 減, 秒);
      if (!入.押 && (!止まった(t, 'x', 0, 数.止まり幅) || !止まった(t, 'y', 0, 数.止まり幅))) 静 = false;
      return { x: t.x, y: t.y };
    });
    var 倍 = 入.押 ? 1 + (数.つまみ倍 - 1) * 強 : 1;
    return { x: 状.x, y: 状.y, 倍x: 倍, 倍y: 倍, となり: となり, 要たち: 要たち, 静: 静 };
  },
  描: function (要, 出, 控) {
    控.合(要, 出);
    if (出.静) 控.元へ(要, 'z-index'); else 控.様(要, 'z-index', '1'); // つかんだ物は となりの上
    var 要たち = 出.要たち || [], となり = 出.となり || [];
    for (var i = 0; i < 要たち.length; i++) if (となり[i]) 控.合(要たち[i], となり[i]);
  }
});

足す('傾く', {
  題: '指の方へ少し傾く', 組: '触り心地', 指: '触る',
  始: function () { return { 横: 0, 縦: 0, v_横: 0, v_縦: 0 }; },
  進: function (状, 入, 秒, 数, 強) {
    if (強 <= 0) { 状.横 = 0; 状.縦 = 0; 状.v_横 = 0; 状.v_縦 = 0; return { 静: true }; }
    var 先横 = 入.押 ? 切る(入.x / (入.幅 * 数.横の届き), -1, 1) * 数.横 * 強 : 0;
    var 先縦 = 入.押 ? 切る(-入.y / (入.高 * 数.縦の届き), -1, 1) * 数.縦 * 強 : 0;
    var 減 = 混ぜる(1, 数.減衰, 強);
    ばね(状, '横', 先横, 数.速さ, 減, 秒); ばね(状, '縦', 先縦, 数.速さ, 減, 秒);
    var 静 = !入.押 && 止まった(状, '横', 0, 数.細かい幅) && 止まった(状, '縦', 0, 数.細かい幅);
    return { 面横: 状.横, 面縦: 状.縦, 静: 静 };
  }
});

足す('ふくらむ', {
  題: '近いほどふくらむ', 組: '触り心地', 指: '触る',
  始: function () { return { 倍: [] }; },
  測: function (要, o) {
    var 要たち = typeof o.子 === 'function' ? o.子(要) : (o.子 || Array.from(要.children)), 縦 = !!o.縦;
    var 親長 = 縦 ? 要.offsetHeight : 要.offsetWidth, 親枠 = 縦 ? 要.clientTop : 要.clientLeft;
    var 親位置 = 縦 ? 要.offsetTop : 要.offsetLeft, 巻 = 縦 ? 要.scrollTop : 要.scrollLeft;
    return { 要たち: 要たち, 子: 要たち.map(function (c) {
      var 長 = 縦 ? c.offsetHeight : c.offsetWidth, 端 = 縦 ? c.offsetTop : c.offsetLeft;
      var 左 = (c.offsetParent === 要 ? 端 + 親枠 : 端 - 親位置) - 巻;
      return { 所: 左 + 長 / 2 - 親長 / 2, 長: 長 };
    }) };
  },
  進: function (状, 入, 秒, 数, 強, o) {
    var 測 = 入.測.子 || [], 要たち = 入.測.要たち || [], 指 = o.縦 ? 入.y : 入.x;
    if (状.倍.length !== 測.length) 状.倍 = 測.map(function () { return 1; });
    if (強 <= 0) { 状.倍 = 測.map(function () { return 1; }); return { 子: 測.map(function () { return { 倍: 1, ずれ: 0 }; }), 要たち: 要たち, 静: true }; }
    var 静 = !入.押, 計 = 0, 増 = [];
    for (var i = 0; i < 測.length; i++) {
      var d = 指 - 測[i].所, 先 = 入.押 ? 1 + 数.大きさ * 強 * Math.exp(-d * d / (2 * 数.届く * 数.届く)) : 1;
      var z = 寄せる(状.倍[i], 先, 数.秒数, 秒);
      if (!入.押 && Math.abs(z - 1) < 数.細かい幅) z = 1; else if (!入.押) 静 = false;
      状.倍[i] = z; 増[i] = 測[i].長 * (z - 1); 計 += 増[i];
    }
    var 積 = 0, 子 = 測.map(function (m, i) { var ずれ = 積 + 増[i] / 2 - 計 / 2; 積 += 増[i]; return { 倍: 状.倍[i], ずれ: ずれ }; });
    return { 子: 子, 要たち: 要たち, 静: 静 };
  },
  描: function (要, 出, 控, 数, o) {
    var 要たち = 出.要たち || [], 子 = 出.子 || [], 縦 = !!o.縦;
    for (var i = 0; i < 要たち.length; i++) if (子[i]) {
      var 値 = { 倍x: 子[i].倍, 倍y: 子[i].倍, 元: 縦 ? '0% 50%' : '50% 100%' };
      値[縦 ? 'y' : 'x'] = 子[i].ずれ; 控.合(要たち[i], 値);
    }
  }
});

足す('へこむ', {
  題: '指の当たった所だけへこむ', 組: 'ボタン', 指: '触る',
  始: function () { return { f: 0, x: 0, y: 0 }; },
  進: function (状, 入, 秒, 数, 強) {
    if (!強) return { 静: true };
    if (入.押) { 状.x = 入.x; 状.y = 入.y; }
    状.f = 寄せる(状.f, 入.押 ? 1 : 0, 入.押 ? 数.押す秒数 : 数.離す秒数, 秒);
    if (!入.押 && 状.f < 数.細かい幅) 状.f = 0;
    var h = Math.pow(状.f, 数.丸み) * 強, 倍 = 1 - h * 数.縮み;
    return { 倍x: 倍, 倍y: 倍, 影: h * 数.影の濃さ, 点x: 状.x + 入.幅 / 2, 点y: 状.y + 入.高 / 2, 静: !入.押 && 状.f === 0 };
  },
  描: function (要, 出, 控, 数) {
    控.合(要, 出);
    var 層 = 控.物.層;
    if (!出.影) { if (層) 控.様(層, 'display', 'none'); return; }
    if (!層) {
      if (getComputedStyle(要).position === 'static') 控.様(要, 'position', 'relative');
      層 = document.createElement('span');
      控.様(層, 'position', 'absolute'); 控.様(層, 'inset', '0'); 控.様(層, 'border-radius', 'inherit'); 控.様(層, 'pointer-events', 'none');
      控.型(層, 'aria-hidden', 'true'); 控.足す(要, 層); 控.物.層 = 層;
    }
    控.様(層, 'display', '');
    控.様(層, 'background', 'radial-gradient(circle ' + 数.半径 + 'px at ' + 出.点x + 'px ' + 出.点y + 'px, rgba(60,30,20,' + 出.影 + '), transparent)');
  }
});

足す('ぷくっと', {
  題: '押すと横へ ぷくっと', 組: 'ボタン', 指: '触る',
  始: function () { return { q: 0, v_q: 0 }; },
  進: function (状, 入, 秒, 数, 強) {
    if (!強) return { 静: true };
    var 先 = 入.押 ? 切る(Math.max(入.dy, 数.押すだけ) / 数.割る, 0, 数.上限) * 強 : 0;
    ばね(状, 'q', 先, 数.速さ, 混ぜる(1, 数.減衰, 強), 秒);
    var 静 = !入.押 && 止まった(状, 'q', 0, 数.細かい幅);
    return { 倍x: 1 + 状.q * 数.横へ, 倍y: 1 - 状.q, 元: '50% 100%', 静: 静 };
  }
});

足す('伸びる', {
  題: '引いた分だけ伸びる', 組: '引っぱる', 指: 'つかむ',
  始: function () { return { y: 0 }; },
  進: function (状, 入, 秒, 数, 強, o) {
    if (入.離 && o && o.離した) o.離した(入.取消 ? 0 : Math.max(0, 入.dy));
    if (!強) return { 静: true };
    var f = 入.押 ? Math.max(0, 入.dy) : 0;
    状.y = 寄せる(状.y, f * 数.伸び率 * 強, 数.秒数, 秒);
    if (!入.押 && 状.y < 数.細かい幅) 状.y = 0;
    var 静 = !入.押 && 状.y === 0;
    if (o && o.形 === 'ずらす') return { y: 状.y, 静: 静 };
    return { 倍y: 1 + 状.y / 入.高, 元: '50% 0%', 静: 静 };
  }
});

足す('弱い力', {
  題: '弱い力では動かず 強いと動く', 組: '引っぱる', 指: 'つかむ',
  始: function () { return { x: 0, y: 0, 始x: 0, 始y: 0, 先x: 0, 先y: 0, 越: false }; },
  進: function (状, 入, 秒, 数, 強, o) {
    if (入.始) { 状.始x = 状.x; 状.始y = 状.y; 状.越 = false; }
    if (強 === 0) {
      if (入.押) {
        状.x = 状.始x + 入.dx; 状.y = 状.始y + 入.dy;
        if (!状.越) { 状.越 = true; if (o && o.動いた) o.動いた(); }
        return { x: 状.x, y: 状.y };
      }
      if (入.離) {
        var 越0 = !入.取消;
        状.先x = 越0 ? 状.始x + 入.dx : 状.始x; 状.先y = 越0 ? 状.始y + 入.dy : 状.始y;
        状.越 = false; if (o && o.離した) o.離した(状.先x, 状.先y, 越0);
      }
      状.x = 状.先x; 状.y = 状.先y;
      return { x: 状.x, y: 状.y, 静: true };
    }
    if (入.押) {
      if (!状.越 && Math.hypot(入.dx, 入.dy) > 数.しきい * 強) { 状.越 = true; if (o && o.動いた) o.動いた(); }
      var 率 = 状.越 ? 1 : 数.がまん率;
      状.x = 寄せる(状.x, 状.始x + 入.dx * 率, 数.秒数, 秒);
      状.y = 寄せる(状.y, 状.始y + 入.dy * 率, 数.秒数, 秒);
      return { x: 状.x, y: 状.y };
    }
    if (入.離) {
      var 越 = 状.越 && !入.取消;
      状.先x = 越 ? 状.始x + 入.dx : 状.始x; 状.先y = 越 ? 状.始y + 入.dy : 状.始y;
      状.越 = false; if (o && o.離した) o.離した(状.先x, 状.先y, 越);
    }
    状.x = 寄せる(状.x, 状.先x, 数.秒数, 秒); 状.y = 寄せる(状.y, 状.先y, 数.秒数, 秒);
    var 着 = Math.hypot(状.x - 状.先x, 状.y - 状.先y) < 数.止まる幅;
    if (着) { 状.x = 状.先x; 状.y = 状.先y; }
    return { x: 状.x, y: 状.y, 静: 着 };
  }
});

足す('プリン', {
  題: 'つつくとプリンみたいに揺れて止まる', 組: 'マスコット', 指: '触る',
  始: function () { return { x: 0, v_x: 0, 秒: 0, 向: 0 }; },
  進: function (状, 入, 秒, 数, 強) {
    if (強 === 0) { 状.x = 0; 状.v_x = 0; return { 静: true }; }
    if (入.始) { 状.秒 = 0; 状.向 = 切る(-入.x, -1, 1); }
    if (入.押) {
      状.秒 += 秒;
      var つつき = 状.秒 < 数.つつき秒 ? 状.向 * 数.つつき : 0;
      var 先 = 切る(入.dx * 数.引き率 + つつき, -数.上限, 数.上限);
      状.x = 寄せる(状.x, 先, 数.秒数, 秒); 状.v_x = 0;
    } else {
      if (入.離 && !入.取消 && 状.秒 < 数.つつき秒) 状.v_x += 状.向 * 数.つつき * 数.速さ;
      ばね(状, 'x', 0, 数.速さ, 混ぜる(1, 数.減衰, 強), 秒);
      if (止まった(状, 'x', 0, 数.止幅)) return { 静: true };
    }
    var 縮 = Math.abs(状.x) * 数.縮み率 * 強;
    return { 傾: 状.x * 数.傾き率 * 強, 倍y: 1 - 縮, 倍x: 1 + 縮 * 数.横へ, 元: '50% 100%' };
  }
});

足す('もち', {
  題: 'もちみたいに伸びて ゆっくり戻る', 組: 'マスコット', 指: '触る',
  始: function () { return { x: 0, y: 0, 秒: 0 }; },
  進: function (状, 入, 秒, 数, 強, o) {
    if (強 === 0) { 状.x = 0; 状.y = 0; 状.秒 = 0; return { 静: true }; }
    var 引 = o && o.引き ? o.引き(入.dx, 入.dy) : { x: 入.dx, y: 入.dy }; // 引き = どれだけ伸ばすか（マスコットは 端で余った分だけ）
    var 辺 = Math.max(入.幅, 入.高), 上限 = 辺 * 数.上限率;
    if (入.押) {
      状.秒 = 0;
      状.x = 寄せる(状.x, 引.x * 数.引き率, 数.追う秒数, 秒);
      状.y = 寄せる(状.y, 引.y * 数.引き率, 数.追う秒数, 秒);
    } else {
      状.秒 += 秒;
      var 戻 = 状.秒 < 数.始めの間 ? 数.始めの秒数 : 数.後の秒数;
      状.x = 寄せる(状.x, 0, 戻, 秒); 状.y = 寄せる(状.y, 0, 戻, 秒);
    }
    var L = Math.hypot(状.x, 状.y);
    if (L > 上限) { var 比 = 上限 / L; 状.x *= 比; 状.y *= 比; L = 上限; }
    if (!入.押 && L < 数.細かい幅) { 状.x = 0; 状.y = 0; return { 静: true }; }
    var 伸 = (L / 辺) * 強;
    return { 伸: 伸, 伸角: 伸 ? Math.atan2(状.y, 状.x) : 0, x: 状.x * 数.ずれ率 * 強, y: 状.y * 数.ずれ率 * 強 };
  }
});

足す('急に固まらない', { 題: '投げた時も止まる時も 急に固まらない', 組: 'マスコット', 指: 'つかむ',
  始: function () { return { x: 0, y: 0, 始x: 0, 始y: 0, vx: 0, vy: 0, 横速: 0, q: 0, r: 0, 着済: true }; },
  進: function (状, 入, 秒, 数, 強, o) {
    var 前x = 状.x, 範 = o && (typeof o.範囲 === 'function' ? o.範囲() : o.範囲);
    if (入.始) { 状.始x = 状.x; 状.始y = 状.y; 状.vx = 0; 状.vy = 0; 状.着済 = false; }
    if (入.押) { 状.x = 状.始x + 入.dx; 状.y = 状.始y + 入.dy; if (範 && o.外へ出ない) { 状.x = 切る(状.x, 範.左, 範.右); 状.y = 切る(状.y, 範.上, 範.下); } }
    else {
      if (入.離) { 状.vx = 入.取消 || !強 ? 0 : 入.vx; 状.vy = 入.取消 || !強 ? 0 : 入.vy;
        var 滑 = 数.すべり秒数 * 強, 先x = 状.x + 状.vx * 滑, 先y = 状.y + 状.vy * 滑;
        if (範 && o.外へ出ない) { 先x = 切る(先x, 範.左, 範.右); 先y = 切る(先y, 範.上, 範.下); if (強) { 状.vx = (先x - 状.x) / 滑; 状.vy = (先y - 状.y) / 滑; } } // 止まる所が 範囲の中になる速さにする（外へ飛んでから戻らない）
        if (o && o.行き先) o.行き先(先x, 先y); // 止まる前に閉じても 場所が残るように、離した時に知らせる
      }
      if (強) {
        状.vx = 寄せる(状.vx, 0, 数.すべり秒数 * 強, 秒); 状.vy = 寄せる(状.vy, 0, 数.すべり秒数 * 強, 秒);
        状.x += 状.vx * 秒; 状.y += 状.vy * 秒;
      }
      var 目標x = 範 ? 切る(状.x, 範.左 != null ? 範.左 : -Infinity, 範.右 != null ? 範.右 : Infinity) : 状.x;
      var 目標y = 範 ? 切る(状.y, 範.上 != null ? 範.上 : -Infinity, 範.下 != null ? 範.下 : Infinity) : 状.y;
      状.x = 強 ? 寄せる(状.x, 目標x, 数.端へ秒数, 秒) : 目標x;
      状.y = 強 ? 寄せる(状.y, 目標y, 数.端へ秒数, 秒) : 目標y;
    }
    状.横速 = 強 ? 寄せる(状.横速, (状.x - 前x) / 秒, 数.速さ秒数, 秒) : 0;
    状.q = 強 ? 寄せる(状.q, 切る(-状.横速 * 数.流れ率, -数.流れ上限, 数.流れ上限), Math.abs(状.横速) > 数.動きのしきい ? 数.動く秒数 : 数.戻る秒数, 秒) : 0;
    状.r = 強 ? 寄せる(状.r, 状.q, 数.遅れ秒数, 秒) : 0;
    var 静 = !入.押 && (!強 || (Math.abs(状.vx) < 数.止まり速 && Math.abs(状.vy) < 数.止まり速 && Math.abs(状.横速) < 数.止まり速 && Math.abs(状.q) < 数.止まり流れ && Math.abs(状.r) < 数.止まり流れ && Math.abs(状.x - 目標x) < 数.止まり幅 && Math.abs(状.y - 目標y) < 数.止まり幅));
    if (静) { 状.vx = 0; 状.vy = 0; 状.横速 = 0; 状.q = 0; 状.r = 0; 状.x = 目標x; 状.y = 目標y; if (!状.着済) { 状.着済 = true; if (o && o.着いた && o.着いた(状.x, 状.y) === true) { 状.x = 0; 状.y = 0; } } } // true = 場所を受けとった（left/top へ移した）ので 0 から
    return { x: 状.x, y: 状.y, 傾: 状.r * 数.傾き率 * 強, 静: 静 };
  } });

足す('息', { 題: 'ゆっくり息をする（4秒）', 組: '生きている感じ', 指: 'なし',
  始: function (数, o) { return { t: (o && o.ずれ ? o.ずれ : 0) % 数.秒数 }; },
  進: function (状, 入, 秒, 数, 強) {
    if (!強) return { 静: true };
    状.t = (状.t + 秒) % 数.秒数;
    var b = Math.sin(状.t * 2 * Math.PI / 数.秒数) * 強;
    return { y: -b * 数.上下, 倍y: 1 + b * 数.縦, 元: '50% 100%' };
  } });

足す('くり返さない', { 題: '揺れが くり返しに見えない', 組: '生きている感じ', 指: 'なし',
  始: function (数, o) { return { t: (o && o.種 ? o.種 : 0) * 数.種の幅 }; },
  進: function (状, 入, 秒, 数, 強) {
    if (!強) return { 静: true };
    状.t += 秒;
    var a = ゆらぎ(状.t * 数.横の速さ) * 数.大きさ * 強;
    var c = ゆらぎ(状.t * 数.縦の速さ + 数.離し) * 数.大きさ * 強;
    return { 傾: a * 数.傾き, x: a * 数.横, y: c * 数.縦, 元: '50% 100%' };
  } });

// --- 自分で動かす画面が 1回ずつ使う式（数は 表 から。強さが なし なら 止まるだけ・寄らないだけ） ---
const 端 = (v, 下, 上) => { const g = 表.端で重くなる, 境 = 切る(v, 下, 上); return v === 境 ? v : 境 + ゴム(v - 境, g.固さ, g.長さ) * 強さを読む('端で重くなる'); }; // 範囲の外へは 重くなる
const 広げ = (s, 下, 上) => { const 境 = 切る(s, 下, 上); return s === 境 ? s : 境 * (1 + ゴム(Math.log(s / 境), 1, 表.二本指.越え) * 強さを読む('二本指')); }; // 大きさの端も 少しだけ越える
const 寄る = (v, 先, 届く) => (Math.abs(v - 先) <= 届く * 強さを読む('ぴとっ') ? 先 : v); // 近づくと ぴとっ

// --- いつも動いている物（立ち絵・マスコット）の 息 と くり返さない ---
// 付ける で毎コマ計算すると 待つだけで仕事が約4倍になった。先に1まわりを作って CSS の動きで流すと、描くのは画面の係だけで済む。
// CSS なので、宿の「部屋を止める」「軽くする」でも いっしょに止まる。 選 = { 種, 先: 動かす子の選び（無ければ 要 そのもの） }
let 生き番 = 0;
// 息は 止めた動きを、1つの時計で まとめて少しずつ進める（画面の外・裏にいる間と、部屋を止めた〔data-止〕間は進めない）
const 息たち = new Map(); let 息時計 = 0;
function 息を進める() {
  if (document.hidden) return;
  const 今 = performance.now() % (表.生きる.長さ * 1000);
  息たち.forEach((番, 要) => { if (要.hasAttribute('data-te-yasumi') || 要.closest('[data-止]') || !要.getAnimations) return; 要.getAnimations({ subtree: true }).forEach(a => { if (a.animationName === 'te-iki' + 番) a.currentTime = 今; }); });
}
function 息の時計() { if (息たち.size && !息時計) 息時計 = setInterval(息を進める, 表.生きる.間); else if (!息たち.size && 息時計) { clearInterval(息時計); 息時計 = 0; } }
function 生きる(要, 選) {
  const o = 選 || {}, 番 = ++生き番, 数 = 表.生きる, 紙 = document.createElement('style');
  const 値 = (名, t) => 定義[名].進({ t }, null, 0, 表[名], 強さを読む(名)) || {};
  const 点 = t => { const a = 値('息', t), b = 値('くり返さない', t + (o.種 || 0) * 表.くり返さない.種の幅); return [b.x || 0, (a.y || 0) + (b.y || 0), b.傾 || 0, a.倍y || 1]; };
  const 作り直す = () => {
    if (!強さを読む('息') && !強さを読む('くり返さない')) { 紙.textContent = ''; return; }
    let 文 = '';
    for (let t = 0; t <= 数.長さ; t += 数.刻み) {
      const w = 切る((t - 数.長さ + 数.つなぎ) / 数.つなぎ), a = 点(t), b = w ? 点(t - 数.長さ) : a, v = a.map((x, i) => 混ぜる(x, b[i], w).toFixed(4));
      文 += (t / 数.長さ * 100).toFixed(3) + '%{translate:' + v[0] + 'px ' + v[1] + 'px;rotate:' + v[2] + 'rad;scale:1 ' + v[3] + '}';
    }
    紙.textContent = '@keyframes te-iki' + 番 + '{' + 文 + '}[data-te-iki="' + 番 + '"]' + (o.先 || '') + '{transform-origin:50% 100%;animation:te-iki' + 番 + ' ' + 数.長さ + 's linear infinite paused}'; // 進めるのは 息を進める（01-02: 待つだけの仕事を減らす）
  };
  要.setAttribute('data-te-iki', 番); document.head.appendChild(紙); 作り直す(); 息たち.set(要, 番); 息の時計();
  const やめ = 設定が変わったら(作り直す), 見 = window.IntersectionObserver ? new IntersectionObserver(l => 要.toggleAttribute('data-te-yasumi', !l[l.length - 1].isIntersecting), { rootMargin: '40px' }) : null; if (見) 見.observe(要);
  return () => { やめ(); if (見) 見.disconnect(); if (息たち.get(要) === 番) { 息たち.delete(要); 息の時計(); } 紙.remove(); 要.removeAttribute('data-te-iki'); 要.removeAttribute('data-te-yasumi'); };
}

// --- 外へ出す口 ---
const 名たち = () => Object.keys(定義);
const 口 = { 付ける, 作る, 表, 定義, 名たち, 強さを読む, 設定を読む, 設定を変える, 設定が変わったら, 節約か, 板を出す, 付いている数, 聞き手の数, 端, 広げ, 寄る, 生きる };
if (typeof module !== 'undefined' && module.exports) module.exports = 口;
if (typeof window === 'undefined') return;
window.手ざわり = 口;
// 宿の中では 宿の しまう と 重さ（節約のしるし）を使う。1枚だけの画面では 上の しまい口 のまま
if (window.土台 && window.土台.塊を登録) window.土台.塊を登録({ 名前: '手ざわり', 版: 'v2', 道具: ['しまう', '重さ', '画面'], 席: 'なし', 聞く: [], 出す: [] }, function (道具) {
  重さ口 = 道具.重さ; if (道具.画面 && 道具.画面.木札の手) 表.木札 = 道具.画面.木札の手; // 木札の数は 土台.js の1か所のまま（土台が先に動くため）。表からも同じ物が見える
  しまい口を替える(道具.しまう);
  道具.重さ.変わったら(() => { 変化を知らせる(); みんな起こす(); });
});
})();
