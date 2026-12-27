// ⚠ 機械が写した物。ここを直さない。本物は骨組みの棚の部品「紙めくり」（版 f167ed7f74）。直すのも新しくするのも骨組みで: node dasu.js 取りこむ
(function (世) {
var 土台 = { 部品を置く: function (札, 作り) {
  var 借り = {}; (札.借りる || []).forEach(function (n) { Object.defineProperty(借り, n, { get: function () { return typeof module === 'object' && module.exports ? require('./' + n + '.js') : 世[n]; } }); });
  var 道具 = { 借り: 借り }, 物 = 作り(道具);
  if (typeof module === 'object' && module.exports) module.exports = 物; else 世[札.名前] = 物;
} };
// ==== ここから 部品の中身（そのまま） ====
// 紙めくり（棚）: 本やカタログを紙のようにめくる
// 紙めくり（図解の棚）: 本の紙を1枚めくる動き・指の払い・罫線の紙・木の枠。どの紙へ行くかは 知らない（持ち主が決めて、ここは 紙を動かすだけ）
//   形 = [場 .ba [枚 .mai [平 .hira [巻 .maki [紙 .kei]]]]…]。枠と帯は動かさず、場の中の紙だけが めくれる
//   var め = 紙めくり.作る(場, { となり: (向) => 次に出る枚 か null, めくる: (向, 途中) => {}, 落ち着いた: () => {}, 測った: (行の高さ) => {}, 譲る: (向) => その払いを 外に渡すか, 静か: () => めくりの動きを省くか })
//     向 = 1 は先の紙（左へ払う）、-1 は前の紙（右へ払う）。指で決まると めくる が呼ばれるので、持ち主は「今どこ」を直してから め.動かす(次の枚, 向, 途中) を呼ぶ
// 売り物に: 使ってよい（素材なし・うちで書いた物）
土台.部品を置く({ 名前: '紙めくり', 役: '本やカタログを紙のようにめくる', 道具: [] }, function () {
  const 木の色 = '--koge:#2e1a0b;--kin:#c8ab6c;--kinari:#fdf1d6;--shi:#fffdf6;--sen:#e9dcc0;--ura:#f6ecd6;--ita:linear-gradient(#ffffff1a,#0000004d),var(--kabe) center/220px,#7a5230;--waku:linear-gradient(#ffd9a02e,#1f0d0252),var(--kabe) center/230px,#6e4a2c;';
  const 形 = `
/* 場: 紙を重ねる所。.mai = 折り目で切る枠、.hira = その中の紙1枚、.maki = 紙の中の めくれる中身。
   めくる時は .mai を折り目へ動かし、中の .hira を同じだけ逆に動かす → 紙は止まって見え、折り目の先だけが消える。その先は .ura（紙の裏）が 折り目で返って出る。
   動かすのは transform と opacity だけ（描き直しをしない）。大きさ --W・--H・--L（ななめの長さ）は 測る が入れる */
.ba{position:relative;flex:1;min-height:0;overflow:hidden;overflow:clip;background:var(--zu-ji);touch-action:pan-y;--L:calc(var(--W) + var(--H))}
.mai,.ura,.ochi{position:absolute;right:0;top:calc(50% - var(--L));width:calc(var(--L)*2);height:calc(var(--L)*2);overflow:hidden;overflow:clip;contain:layout style;transform-origin:100% 50%;pointer-events:none}
.hira{position:absolute;right:0;top:calc(var(--L) - var(--H)/2);width:var(--W);height:var(--H);transform-origin:100% 50%;background:var(--shi,var(--zu-ji))}
.mai{visibility:hidden}
.mai[data-me]{visibility:visible}
.mai[data-me=ima]>.hira{pointer-events:auto}
.mai[data-me=ha]{z-index:3}
.mai[data-me=ha],.mai[data-me=ha]>.hira,.ura,.ura>.hira,.ura>i,.ochi{will-change:transform}
.ura,.ochi{visibility:hidden}
.mekuri .ura,.mekuri .ochi{visibility:visible}
.ura{z-index:4}
.ura>.hira{background:var(--ura,var(--zu-n1))}
.ura>.hira>i{position:absolute;left:100%;top:0;width:34px;height:100%;background:linear-gradient(90deg,#0000004d,#00000014 40%,#0000)}
.ura>i{position:absolute;right:0;top:0;width:100px;height:100%;transform-origin:100% 50%;background:linear-gradient(90deg,#0000000f,#00000003 18%,#ffffff59 62%,#ffffff1f 74%,#0000001f 90%,#0000004d)}
.ochi{z-index:2;overflow:visible}
.ochi>i{position:absolute;left:100%;top:0;width:70px;height:100%;background:linear-gradient(90deg,#00000059,#00000021 35%,#0000)}
.maki{position:absolute;inset:0;overflow:hidden auto;overscroll-behavior:contain;touch-action:pan-y;outline:none;-webkit-overflow-scrolling:touch}
/* 罫線の紙: 線の間 = 字の行の高さ（1lh）。宿のボイスメモの紙（飾り.css の .sd-ボードの紙）と同じ作り。行の高さは 入れ物で1回だけ決め、見出しも小さい字も同じ高さをつぐ。
   すき間も 1lh の何倍かで取るので、どこまで行っても 字は線の間に入る。--r は 測る が 本当の行の高さを入れる（端末の字の大きさの設定が ちがっても 線が一緒に動く） */
.kei{--r:var(--行,1lh);min-height:100%;font-size:17px;line-height:1.7647em;line-height:round(1.7647em,1px);background:linear-gradient(transparent calc(100% - 1px),var(--sen,color-mix(in srgb,var(--zu-n2) 45%,transparent)) 0) 0 var(--ue)/100% var(--r);padding-top:var(--ue);--ue:12px}
.kei :is(p,ul,ol,pre,table,blockquote,details){margin:0 0 var(--r)}
.kei :is(h3,h4,h5){margin:var(--r) 0 0}
.kei :is(li,li>ul,li>ol,td>p){margin:0}
.kei>:first-child{margin-top:0}
.kei ul,.kei ol{padding-left:1.25em}
.kei code{padding:.05em .3em;border-radius:4px;background:color-mix(in srgb,currentColor 9%,transparent);font-family:ui-monospace,Menlo,Consolas,"Noto Sans JP",monospace;font-size:.88em;line-height:0}
/* 命令の行と 広い表は 紙に貼った別の紙。高さは やはり行の何倍か */
.kei pre{padding:0 14px;overflow-x:auto;scrollbar-width:none;touch-action:pan-x pan-y;border-radius:8px;background:color-mix(in srgb,var(--zu-n3) 7%,var(--zu-g1));font:14px/1 ui-monospace,Menlo,Consolas,"Noto Sans JP",monospace;line-height:inherit;overflow-wrap:normal}
.kei pre code{padding:0;background:none;font-size:1em}
.kei blockquote{padding-left:14px;box-shadow:inset 3px 0 0 var(--zu-n2)}
/* 帯: 今どこか。左右に釦、まん中に題 */
.obi{position:relative;z-index:3;display:flex;flex:none;align-items:stretch;height:58px;border-bottom:1px solid var(--zu-n2);background:var(--zu-ji)}
.obi button{padding:0;border:0;background:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.obi svg{fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.obi .ya{flex:none;width:48px}
.ya svg{display:block;width:24px;margin:auto}
.obi .ya:disabled{visibility:hidden}
.obi .ue{display:flex;flex:1;min-width:0;flex-direction:column;align-items:center;justify-content:center;color:inherit;cursor:pointer}
.obi .ue:disabled{cursor:default}
.ue small{max-width:100%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-size:13px;line-height:1.4;color:var(--zu-n4)}
.ue small svg{width:13px;margin-right:4px;vertical-align:-1px;stroke-width:3}
.ue:disabled small{display:none}
.ue:disabled .gyo b{white-space:normal;text-wrap:balance;line-height:1.3}
.gyo{display:flex;max-width:100%;align-items:baseline;gap:8px}
.gyo b{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-size:clamp(16px,4.9vw,18px);line-height:1.35}
.gyo i{font-size:13px;font-style:normal;white-space:nowrap;color:var(--zu-n4)}
/* 木の枠: 宿の木の帯・泡の紙・送るの釦と同じ作り。木目は 使う側が --kabe に入れる */
.kiwaku{padding:11px;background:var(--waku);box-shadow:inset 0 0 0 2px var(--koge),inset 0 2px 0 2px #ffffff30,0 5px 12px #0009}
.kiwaku::after{content:"";position:absolute;inset:2.5px;pointer-events:none;--k:radial-gradient(circle at 35% 30%,#fff0b8,#e0b040 45%,#8a5f16 78%,#2e1a0b 82%,#2e1a0b 98%,#0000);background:var(--k) 0 0/8px 8px,var(--k) 100% 0/8px 8px,var(--k) 0 100%/8px 8px,var(--k) 100% 100%/8px 8px;background-repeat:no-repeat}
.kiwaku .men{border:1.5px solid var(--koge);border-radius:4px;background:#fffdf6}
.kiwaku .men::after{content:"";position:absolute;inset:0;z-index:4;pointer-events:none;border-radius:3px;box-shadow:inset 0 0 0 1.5px var(--kin),inset 0 0 0 4px #fff6e0,inset 0 0 0 5px #c8ab6c80,inset 0 4px 14px #7a523055}
.kiwaku .obi{height:62px;padding:4px 5px 0;border-bottom:1.5px solid var(--kin);background:linear-gradient(#fffaf0,#f3e4c0);box-shadow:0 2px 5px #7a523040;color:#3b2a18}
.kiwaku .gyo b{font-size:clamp(16px,4.9vw,19px)}
.kiwaku .ue small,.kiwaku .gyo i{color:#7a4a1c;font-size:14px}
/* 木の板の釦: 宿のマスコットメニューの板と同じ（木の面・濃い茶のふち・内がわの光と影・押すと2px沈む） */
.kiwaku .ya,.kiwaku .kami button{border:2px solid var(--koge);background:var(--ita);box-shadow:inset 0 1px 0 #ffffff33,inset 0 -3px 0 #0000004d;color:#f6e7c4;text-shadow:0 1px 2px #000}
.kiwaku .obi .ya{width:44px;height:42px;margin:6px 5px;border-radius:10px}
.kiwaku .ya:active,.kiwaku .kami button:active{transform:translateY(2px);box-shadow:none}
.kiwaku .ue:active small{color:#c07a10}
.kiwaku .ba{background:#e9d9b4}
.kiwaku .maki{inset:0 5px 5px}
.kiwaku .kei{color:#4a3520}
`;
  // 払いの決まり。はし = 画面のはしは スマホの戻る操作のために空けておく。読みちがえるより 縦めくりを優先する
  const 払い = {
    はし: 24,
    始めてよい: (x, 幅) => x >= 払い.はし && x <= 幅 - 払い.はし,
    向き: (dx, dy) => { const a = Math.abs(dx), b = Math.abs(dy); return a > 10 && a > b * 1.4 ? '横' : b > 10 ? '縦' : ''; },
    // 4分の1より多く動かすか、さっと払えば めくる。途中で向きを返したら 元へ
    決まる: (動, 速, 幅) => 動 > 0 && (動 > 幅 * 0.26 || 速 > 0.45) && 速 > -0.15,
  };

  function 作る(場, o) {
    const 動き少なく = matchMedia('(prefers-reduced-motion:reduce)'), 静か = () => 動き少なく.matches || !!(o.静か && o.静か()), 要 = (組, 親) => { const e = document.createElement(組 === 'i' ? 'i' : 'div'); if (組 !== 'i') e.className = 組; 親.append(e); return e; };
    場.classList.add('ba'); const 落ち影 = 要('ochi', 場); 要('i', 落ち影); const 裏 = 要('ura', 場), 裏の紙 = 要('hira', 裏); 要('i', 裏の紙); const 折り影 = 要('i', 裏);
    // D = 紙のはしが動いた分（0 = 開いたまま、はばの2倍 = めくり終わり）。はしが D だけ左へ来ると、折り目は その半分の所にできる（折った紙は 折り目で左右が返る）
    //   折り目は 少しななめ（つまんだ角から 先に持ち上がる）で、始めと終わりは まっすぐ。5つの物の transform を 同じ式から作るので、途中のどのコマでも そろう
    let 幅 = 1, 高 = 0, 行 = 0, 角の元 = 9, 見えた = null, 葉 = null, 下 = null, 動き中 = false, 止め = null, 今D = 0;
    const 形に = (D) => { const q = Math.min(1, Math.max(0, D / (2 * 幅))), 角 = (角の元 * Math.sin(Math.PI * q)).toFixed(3) + 'deg', 逆 = (-角の元 * Math.sin(Math.PI * q)).toFixed(3) + 'deg', d = (D / 2).toFixed(2); return { 枠: 'translateX(-' + d + 'px) rotate(' + 角 + ')', 紙: 'rotate(' + 逆 + ') translateX(' + d + 'px)', 裏紙: 'scaleX(-1) rotate(' + 逆 + ') translateX(' + d + 'px)', 帯: 'scaleX(' + Math.max(0.05, Math.min(D / 2, 幅 * 0.8) / 100).toFixed(4) + ')', 濃: Math.min(1, Math.sin(Math.PI * q) * 1.6).toFixed(3) }; };
    const 描く = (D) => { 今D = D; const f = 形に(D); 葉.style.transform = 裏.style.transform = 落ち影.style.transform = f.枠; 葉.firstElementChild.style.transform = f.紙; 裏の紙.style.transform = f.裏紙; 折り影.style.transform = f.帯; 落ち影.style.opacity = f.濃; };
    const 構える = (上, した, D, y) => { 動き中 = true; for (const m of new Set([見えた, 葉, 下])) if (m && m !== 上 && m !== した) { delete m.dataset.me; m.inert = true; } 上.dataset.me = 'ha'; した.dataset.me = 'shita'; 葉 = 上; 下 = した; 角の元 = y === undefined ? 9 : (y > 0.42 ? 1 : -1) * (5 + 9 * Math.abs(y - 0.42)); 描く(D); 場.classList.add('mekuri'); };
    // めくらずに その紙を出す（はじめ・めくり終わり）
    const 見せる = (今) => { for (const m of new Set([見えた, 葉, 下, 今])) if (m) { m.style.transform = m.firstElementChild.style.transform = ''; if (m !== 今) { delete m.dataset.me; m.inert = true; } } if (今.dataset.me !== 'ima') 今.dataset.me = 'ima'; 今.inert = false; 場.classList.remove('mekuri'); 見えた = 今; 葉 = 下 = null; 動き中 = false; if (o.落ち着いた) o.落ち着いた(); };
    // 残りは ブラウザの動きの係（Web Animations）に まとめて渡す。頁が ほかの仕事で忙しくても 引っかからない
    const 走る = (元, 先, 終, 指から) => { if (静か()) return 終(); const 分 = 24, 列 = Array.from({ length: 分 + 1 }, (_, i) => { const t = i / 分, e = 指から ? 1 - (1 - t) ** 2.4 : t < 0.5 ? 2 * t * t * (1.25 - 0.5 * t) : 1 - (1 - t) ** 2 * (1.25 - 0.5 * (1 - t)) * 2; return 形に(元 + (先 - 元) * e); }), 長 = (指から ? 180 : 230) + 330 * Math.abs(先 - 元) / (2 * 幅), 渡 = (e, k, 名 = 'transform') => e.animate({ [名]: 列.map((f) => f[k]) }, { duration: 長, fill: 'forwards' });
      const 群 = [渡(葉, '枠'), 渡(裏, '枠'), 渡(落ち影, '枠'), 渡(葉.firstElementChild, '紙'), 渡(裏の紙, '裏紙'), 渡(折り影, '帯'), 渡(落ち影, '濃', 'opacity')]; let 済 = false;
      止め = () => { if (済) return; 済 = true; 止め = null; 終(); for (const a of 群) a.cancel(); }; 群[0].onfinish = () => 止め && 止め(); };
    // 走っている めくりを すぐ終わらせる。「今どこ」を変える前に呼ぶ
    const 止める = () => { if (止め) 止め(); };
    // 今の紙から 次の枚へ めくる。途中 = 指で動かした続き（めくる で渡された物を そのまま返す）
    const 動かす = (先, 向, 途中, 終わったら) => { const 今 = 見えた, 終 = () => { 見せる(先); if (終わったら) 終わったら(); }; if (!今 || 今 === 先) return 終(); if (途中 === undefined) 向 > 0 ? 構える(今, 先, 0) : 構える(先, 今, 2 * 幅); 走る(途中 === undefined ? (向 > 0 ? 0 : 2 * 幅) : 途中, 向 > 0 ? 2 * 幅 : 0, 終, 途中 !== undefined); };

    // 払う。横だと分かるまでは 何もしない（縦のめくりは ブラウザに任せる: .maki の touch-action）。横に動く物（命令の行）の上からは 始めない
    let 指 = null; const 横に動く = (e) => { for (; e && e !== 場; e = e.parentElement) if (e.scrollWidth > e.clientWidth + 1 && /auto|scroll/.test(getComputedStyle(e).overflowX) && !e.classList.contains('maki')) return true; return false; };
    場.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse' || !e.isPrimary || !払い.始めてよい(e.clientX, innerWidth) || 横に動く(e.target)) { 指 = null; return; } 指 = { 番: e.pointerId, x: e.clientX, y: e.clientY, 高: (e.clientY - 場.getBoundingClientRect().top) / 場.clientHeight, 幅, 跡: [] }; });
    場.addEventListener('pointermove', (e) => { if (!指 || e.pointerId !== 指.番) return; const dx = e.clientX - 指.x;
      if (!指.横) { const 向 = 払い.向き(dx, e.clientY - 指.y); if (!向) return; if (向 === '縦' || (o.譲る && o.譲る(dx < 0 ? 1 : -1))) { 指 = null; return; } 止める(); 指.横 = dx < 0 ? 1 : -1; 指.x = e.clientX; 指.先 = o.となり(指.横); try { 場.setPointerCapture(e.pointerId); } catch (x) { }
        if (指.先 && !静か()) 指.横 > 0 ? 構える(見えた, 指.先, 0, 指.高) : 構える(指.先, 見えた, 2 * 幅, 指.高); return; }
      指.跡.push([e.timeStamp, e.clientX]); if (指.跡.length > 6) 指.跡.shift(); 指.動 = (指.x - e.clientX) * 指.横; if (静か()) return;
      if (指.先) 描く(指でD(指)); else 見えた.firstElementChild.style.transform = 'translateX(' + -指.横 * 26 * (1 - Math.exp(-Math.max(0, 指.動) / 90)) + 'px)'; });
    // 指の動き → 紙のはし。進む時は はしが指に追いつくように 少し多めに、戻る時は 折り目が指に付いてくる
    const 指でD = (f) => { const 動 = Math.max(0, f.動 || 0); return f.横 > 0 ? Math.min(2 * f.幅, 動 * 1.6) : Math.max(0, 2 * f.幅 - 動 * 2); };
    const 離す = (e) => { if (!指 || e.pointerId !== 指.番) return; const f = 指; 指 = null; if (!f.横) return; const 動 = f.動 || 0, a = f.跡[0], b = f.跡.at(-1), 速 = a && b && e.timeStamp - b[0] < 90 && b[0] > a[0] ? (a[1] - b[1]) * f.横 / (b[0] - a[0]) : 0, 決 = e.type === 'pointerup' && 払い.決まる(動, 速, f.幅);
      if (!f.先) { const h = 見えた.firstElementChild, t = h.style.transform; h.style.transform = ''; if (t && !静か()) h.animate({ transform: [t, 'none'] }, { duration: 160, easing: 'ease-out' }); return; }
      if (静か()) { if (決) o.めくる(f.横); return; } if (決) return o.めくる(f.横, 今D); const 元 = 見えた; 走る(今D, f.横 > 0 ? 0 : 2 * 幅, () => 見せる(元), true); };
    場.addEventListener('pointerup', 離す); 場.addEventListener('pointercancel', 離す);

    // 大きさ。紙の1行の高さは 本当に並べて測る（端末の字の大きさの設定で 行が変わっても、線が同じだけ動く）
    const 測る = () => { 幅 = 場.clientWidth || 1; 高 = 場.clientHeight; 場.style.setProperty('--W', 幅 + 'px'); 場.style.setProperty('--H', 高 + 'px'); const 紙 = 要('kei', 場); 紙.style.cssText = 'position:absolute;visibility:hidden;min-height:0'; const 段 = document.createElement('p'); for (let i = 0; i < 20; i++) 段.append('あ', document.createElement('br')); 紙.append(段); 行 = 紙.firstChild.getBoundingClientRect().height / 20; 紙.remove(); if (行 > 8) 場.style.setProperty('--行', 行 + 'px'); if (o.測った) o.測った(行); };
    return { 見せる, 動かす, 止める, 測る, 動いている: () => 動き中 || !!(指 && 指.横), 指の番: () => !!(指 && 指.横), 今: () => 見えた, 大きさ: () => ({ 幅, 高, 行 }) };
  }
  return { 作る, 形, 木の色, 払い };
});
// ==== ここまで ====
})(typeof window === 'object' ? window : this);
