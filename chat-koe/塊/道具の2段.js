// 道具の2段（版3）2026-12-30（頼まれた事: 直す画面の道具を、宿の入力欄のすぐ上に2段で）: 上 = 選んだ物の道具（横に流せる）／下 = ↩ ↪・選んだ物の名札・小 大 🗑（いつも同じ場所）
//  使う所: 作業場の漫画（塊/作業場_中.js）。動画・紙・チラシ・サイト・絵でも、同じ部品をそのまま使う。形と色を直す時は ここだけ
//  使い方: var 二 = window.道具の2段(道具, 窓の頁, { 名, 歩(-1|1), 外す(), 題を押した(錨) })
//    二.塗る({ 鍵, 案内, 並び:[{絵|絵道|描く(canvas), 字, 題, 押す(錨), 印:true|false, 主, 形}], 名, 小:{題,押す}, 大:{題,押す}, 消す:{題,押す} })  … 無い物は うすくなる（小・大は 見えなくなる）だけで、場所は動かない
//    二.歩(戻せる, 進める) ／ 二.題(字, 様子) = 窓の帯の題（押すと 題を押した）／ 二.見せる(b)
//  せまい窓（640 まで）では、窓の帯（‹・題・共有・−・□・✕）が 道具のすぐ上に来る。広い窓では 上のまま
window.道具の2段 = function (道具, 頁, o) {
  var 要 = 道具.部品.要, 鍵 = null, 位 = 0;
  if (!document.getElementById('d2-形')) {
    var st = 要('style', '', document.head); st.id = 'd2-形';
    st.textContent = '.d2{flex:none;display:flex;flex-direction:column;gap:4px;padding:5px 0;background:#fffaf0;color:#5a3818;border-top:1px solid var(--枠);min-width:0;-webkit-user-select:none;user-select:none}.d2[hidden],.d2-縁[hidden],.d2-題[hidden]{display:none}' +
      '.d2>.d2-上,.d2>.d2-下{display:flex;flex-wrap:nowrap;align-items:center;gap:6px;height:46px;padding:0 8px;box-sizing:border-box;min-width:0;flex:none}.d2>.d2-上{overflow-x:auto;overflow-y:hidden;scrollbar-width:none;overscroll-behavior-x:contain;touch-action:pan-x}.d2>.d2-上::-webkit-scrollbar{display:none}' +
      '.d2-ボ{flex:none;display:inline-flex;align-items:center;justify-content:center;gap:4px;box-sizing:border-box;height:44px;min-width:70px;max-width:124px;padding:0 7px;border:1px solid #c6a263;border-bottom-width:3px;border-radius:10px;background:#f3e2ba;color:#5a3818;font:inherit;font-size:13px;line-height:1.15;white-space:nowrap;cursor:pointer}.d2-ボ>span{min-width:0;overflow:hidden;white-space:normal;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}.d2-ボ>img,.d2-ボ>canvas{width:36px;height:36px;object-fit:cover;border-radius:6px;flex:none;margin-left:-5px}.d2-ボ.sg-形{width:52px;min-width:52px;padding:0}.d2-ボ.sg-形>canvas{margin:0;object-fit:contain}' +
      '.d2 .d2-ボ[aria-pressed="true"]{outline:none;border-color:#d8447a;box-shadow:0 0 0 1px #d8447a;color:#a81f55}.d2-ボ[data-主]{border-color:#d8447a;color:#a81f55;font-weight:700}.d2-ボ:disabled{color:#cdb98d;background:#f8eed6;border-color:#dccba0;cursor:default}.d2-ボ:disabled>*{opacity:.45}.d2-ボ[data-選ぶ物]:disabled{visibility:hidden}.d2-下>.d2-ボ{width:44px;min-width:44px;padding:0}.d2>.d2-下{gap:4px;padding:0 6px}.d2-案{flex:none;font-size:13px;color:#7a5a38;white-space:nowrap;padding:0 4px}' +
      '.d2-間{flex:1 1 0;min-width:0;display:flex;justify-content:center}.d2-名{display:flex;align-items:center;min-width:0;max-width:100%;height:44px;border-radius:10px;background:#fbdbe6;color:#8f1c4a;font-size:13px;line-height:1.25;font-weight:700;padding-left:12px;box-sizing:border-box}.d2-名[hidden]{display:none}.d2-名>span{min-width:0;overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:anywhere}.d2-名>button{flex:none;width:44px;height:44px;border:0;background:none;color:inherit;font:inherit;cursor:pointer;padding:0}@media (max-width:360px){.d2>.d2-下{gap:2px;padding:0 4px}.d2-名{padding-left:7px;font-size:12px;letter-spacing:-.02em}.d2-名>button{margin-left:-10px;text-align:right;padding-right:12px}}' +
      '.土台-ページ[data-二段]>.wk-帯>.wk-題{display:none}.d2-題{flex:1 1 0;min-width:0;height:40px;border:0;background:none;color:inherit;font:inherit;font-size:15px;font-weight:700;text-align:left;display:flex;align-items:center;gap:6px;padding:0 6px;cursor:pointer;text-shadow:inherit}.d2-題>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.d2-題>small{flex:none;font-size:12px;font-weight:400}' +
      'body:has(.土台-ページ[data-二段="狭"]:not([hidden])) .土台-知らせ{bottom:254px}body:has(.土台-ページ[data-二段="広"]:not([hidden])) .土台-知らせ{bottom:180px}' + // 知らせは 窓の帯のすぐ上へ（道具に重なって押せなくなる）
      '.d2-縁{flex:none;display:none}.土台-ページ[data-二段="狭"][data-最大="1"] .d2-縁{display:block;order:-1;height:var(--帯の上,0px);background:var(--本館-木目) center/240px,var(--木板)}.土台-ページ[data-二段="狭"]>.wk-中{display:contents}.土台-ページ[data-二段="狭"]>.wk-中>[data-二段中]{order:0;flex:1 1 0;min-height:0}.土台-ページ[data-二段="狭"]>.wk-帯>.wk-共有{width:40px;padding:0;font-size:0}.土台-ページ[data-二段="狭"]>.wk-帯>.wk-共有::before{content:"📤";font-size:16px}.土台-ページ[data-二段="狭"]>.wk-帯{order:1;height:48px;padding-top:0!important;border-top:2px solid var(--濃い枠);border-bottom:0}.土台-ページ[data-二段] .d2{order:2}.土台-ページ[data-二段]>.wk-角,.土台-ページ[data-二段]>.wk-へり[data-向き="左下"]{width:15px;height:15px}.土台-ページ[data-二段]>.wk-へり[data-向き="下"]{left:15px;right:15px;height:6px}' +
      // 中の自前の欄と道具の段は、この部品を使っている間だけ出さない（待ち・返事の札は残す）
      '[data-二段中]>.sg-品面帯,[data-二段中]>.sg-下>.sg-段々,[data-二段中]:not([data-自分の欄])>.sg-下>.nyu{display:none!important}[data-二段中]>.sg-下{min-height:0;border-top:0}[data-二段中]>.sg-下[data-札]{border-top:1px solid var(--枠);padding-bottom:6px}';
  }
  ['pointerdown', 'dblclick'].forEach(function (n) { 頁.addEventListener(n, function (e) { if (e.target.closest && e.target.closest('.d2-題')) e.stopPropagation(); }, true); }); // 題を押した指で 窓を動かさない・大きさを替えない
  var 縁 = 要('div', 'd2-縁', 頁), 箱 = 要('div', 'd2', 頁); 箱.setAttribute('role', 'toolbar'); 箱.setAttribute('aria-label', o.名 || '道具'); 箱.setAttribute('data-払いなし', '');
  var 上 = 要('div', 'd2-上 sg-流', 箱), 下 = 要('div', 'd2-下 sg-段', 箱);
  function ボ(親, 字, 題, 押す) { var b = 要('button', 'd2-ボ', 親, 字); b.type = 'button'; b.title = 題; b.setAttribute('aria-label', 題); b.onclick = function () { 押す(b); }; return b; }
  var 戻 = ボ(下, '↩', '1つ戻す', function () { o.歩(-1); }), 進 = ボ(下, '↪', '戻したのを、やり直す', function () { o.歩(1); });
  var 間 = 要('div', 'd2-間', 下), 名 = 要('div', 'd2-名', 間), 名字 = 要('span', '', 名), 外 = 要('button', '', 名, '✕'); 外.type = 'button'; 外.title = '選んだのを外す'; 外.setAttribute('aria-label', 外.title); 外.onclick = function () { o.外す(); };
  var 今 = {}; function 決(k) { return function (b) { if (今[k]) 今[k].押す(b); }; }
  var 小 = ボ(下, '小', '小さく', 決('小')), 大 = ボ(下, '大', '大きく', 決('大')), 消 = ボ(下, '🗑', '消す', 決('消す')); 小.setAttribute('data-選ぶ物', ''); 大.setAttribute('data-選ぶ物', ''); // 小・大 は、選んだ物がある時だけ出す（場所は空けたまま）
  // 書いている間に押しても、キーボードを閉じない
  箱.addEventListener('mousedown', function (e) { e.preventDefault(); });
  上.addEventListener('scroll', function () { 位 = 上.scrollLeft; }, { passive: true });
  上.addEventListener('wheel', function (e) { if (!e.deltaX && e.deltaY && 上.scrollWidth > 上.clientWidth) { 上.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
  var 帯 = 頁.querySelector(':scope>.wk-帯'), 題ボ = null, 題字, 題様;
  if (帯) { 題ボ = 要('button', 'd2-題'); 題ボ.type = 'button'; 題ボ.title = 'ほかの物へ移る・題を直す'; 題字 = 要('span', '', 題ボ); 題様 = 要('small', '', 題ボ); 題ボ.onclick = function () { if (o.題を押した) o.題を押した(題ボ); }; var 元題 = 帯.querySelector('.wk-題'); 帯.insertBefore(題ボ, 元題 ? 元題.nextSibling : null); }
  var 出 = false; function 幅を見る() { if (出) 頁.setAttribute('data-二段', 頁.clientWidth <= 640 ? '狭' : '広'); }
  if (window.ResizeObserver) new ResizeObserver(幅を見る).observe(頁); else window.addEventListener('resize', 幅を見る);
  function 端(b, x) { b.disabled = !x; if (x && x.題) { b.title = x.題; b.setAttribute('aria-label', x.題); } }
  function 見せる(b) { 出 = !!b; 箱.hidden = 縁.hidden = !b; if (題ボ) 題ボ.hidden = !b; if (b) 幅を見る(); else 頁.removeAttribute('data-二段'); }
  見せる(false);
  return {
    箱: 箱, 見せる: 見せる, 歩: function (a, b) { 戻.disabled = !a; 進.disabled = !b; },
    題: function (t, 様) { if (!題ボ) return; 題字.textContent = t + ' ▴'; 題様.textContent = 様 || ''; },
    塗る: function (v) {
      今 = v; var 同 = v.鍵 === 鍵, 前 = 位; 鍵 = v.鍵; 上.textContent = ''; if (v.案内) 要('span', 'd2-案', 上, v.案内);
      (v.並び || []).filter(Boolean).forEach(function (x) {
        var b = ボ(上, '', x.題 || x.字, x.押す); if (x.形) b.classList.add('sg-形'); if (x.主) b.setAttribute('data-主', ''); if (typeof x.印 === 'boolean') b.setAttribute('aria-pressed', x.印 ? 'true' : 'false');
        if (x.絵道) { var im = 要('img', '', b); im.alt = ''; im.src = x.絵道; } else if (x.描く) { try { x.描く(要('canvas', '', b)); } catch (e) { } } else if (x.絵) 要('i', '', b, x.絵).style.fontStyle = 'normal';
        if (x.字) 要('span', '', b, x.字);
      });
      if (同) 上.scrollLeft = 前; else { var 印 = v.印を見せる && 上.querySelector('[aria-pressed="true"]'); 上.scrollLeft = 印 ? Math.max(0, 印.offsetLeft - 上.offsetLeft - 60) : 0; } 位 = 上.scrollLeft;
      名.hidden = !v.名; 名字.textContent = v.名 || ''; 名.title = v.名 || ''; 端(小, v.小); 端(大, v.大); 端(消, v.消す);
    }
  };
};
