// 移る一覧（版1・12-30 頼まれた事: 題を押すと、縦の一覧で ほかの画面へ直に行ける）
//  ・使うのは 塊/作業場.js の window.作業場の移る だけ（窓の題・道具の2段の題の どちらも、そこを通る）。行き先を足す時は、下の 行き先 に1行
//  ・行き先 = [絵, 名, 作業場の中の所 | null, ほかの窓の名 | null]。絵だけは「絵」の窓を その所で開く
window.移る一覧 = (function () {
  var 行き先 = [['🗄', '作業場', ''], ['📄', '紙', '組/紙'], ['🪧', 'スライドとチラシ', '組/スライド'], ['🎨', '絵', null, '絵'], ['🎞', '漫画', '部屋/漫画'], ['🎬', '動画', '部屋/動画'], ['🌐', 'サイト', '組/サイト'], ['🎭', 'キャラクター', '部屋/性格'], ['📣', '発信', '部屋/発信'], ['💼', '副業', '部屋/副業'], ['📅', 'カレンダー', null, '仕事道具', '']];
  // 作業場の中の所 → 一覧のどれか（今の所の印に使う）
  function 名は(所) { 所 = String(所 || ''); return !所 ? '作業場' : /^紙|^組\/紙/.test(所) ? '紙' : /^チラシ|^組\/スライド/.test(所) ? 'スライドとチラシ' : /^漫|^部屋\/漫画/.test(所) ? '漫画' : /^部屋\/(発信|書く)/.test(所) ? '発信' : /^部屋\/(動画|服)|^組\/切り抜き/.test(所) ? '動画' : /^品\/|^公開|^組\/サイト/.test(所) ? 'サイト' : /^組\/キャラ|^部屋\/性格/.test(所) ? 'キャラクター' : /^部屋\/副業/.test(所) ? '副業' : ''; }
  // 出す(要, 錨, 今, 上, 行く): 上 = [{ 字, 名, 押す }] その作品だけの手。行く(行) = 押した行
  function 出す(要, 錨, 今, 上, 行く) {
    var 前 = document.querySelector('.ur-板'); if (前) { var 同 = 前.__錨 === 錨; 前.__閉(); if (同) return null; }
    if (!document.getElementById('ur-形')) { var st = 要('style', '', document.head); st.id = 'ur-形'; st.textContent = '.ur-板{position:fixed;z-index:2147483000;width:min(280px,calc(100vw - 16px));overflow-y:auto;overscroll-behavior:contain;box-sizing:border-box;padding:6px;border:1px solid var(--濃い枠,var(--枠));border-radius:12px;background:var(--面);color:var(--文字);box-shadow:0 8px 28px rgba(0,0,0,.4)}.ur-板>button{display:flex;align-items:center;gap:12px;width:100%;min-height:46px;padding:0 12px;border:2px solid transparent;border-radius:8px;background:none;color:inherit;font:inherit;font-size:16px;text-align:left;cursor:pointer}.ur-板>button>i{font-style:normal;width:26px;text-align:center;font-size:20px}.ur-板>button[aria-current]{border-color:#e0457b;font-weight:700}.ur-板>hr{border:0;border-top:1px solid var(--枠);margin:6px 4px}'; }
    var 板 = 要('div', 'ur-板', document.body), r = 錨.getBoundingClientRect(), 上へ = r.top > innerHeight / 2; 板.__錨 = 錨; 板.setAttribute('role', 'menu'); 板.setAttribute('aria-label', 'ほかの画面へ');
    function 行(絵, 名, 押す) { var b = 要('button', '', 板); b.type = 'button'; b.setAttribute('role', 'menuitem'); 要('i', '', b, 絵); 要('span', '', b, 名); b.onclick = function () { 閉(); 押す(); }; return b; }
    行き先.forEach(function (x) { var b = 行(x[0], x[1], function () { 行く(x); }); b.setAttribute('data-移', x[1]); if (x[1] === 今) b.setAttribute('aria-current', 'true'); });
    if (上 && 上.length) { 要('hr', '', 板); 上.forEach(function (x) { 行(x.字, x.名, x.押す); }); }
    板.style.left = Math.max(8, Math.min(innerWidth - 板.offsetWidth - 8, r.left)) + 'px'; if (上へ) 板.style.bottom = (innerHeight - r.top + 6) + 'px'; else 板.style.top = (r.bottom + 6) + 'px'; 板.style.maxHeight = Math.max(200, (上へ ? r.top : innerHeight - r.bottom) - 18) + 'px';
    function 外(e) { if (!板.contains(e.target) && !錨.contains(e.target)) 閉(); } function 鍵(e) { if (e.key === 'Escape') { e.stopPropagation(); 閉(); } }
    function 閉() { 板.remove(); 錨.removeAttribute('data-開'); document.removeEventListener('pointerdown', 外, true); document.removeEventListener('keydown', 鍵, true); }
    板.__閉 = 閉; 錨.setAttribute('data-開', ''); document.addEventListener('pointerdown', 外, true); document.addEventListener('keydown', 鍵, true); return 板;
  }
  return { 出す: 出す, 名は: 名は };
})();
