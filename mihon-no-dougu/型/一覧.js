// できることの一覧を、頁の中の data-kinou の所へ並べる。形（見た目）は 頁の側の <template> が決めて、ここは 表の中身を流しこむだけ
//  ・data-kinou="触れる" … data-枠 の中に 見本を開く（見える所に来たら読む。「触ってみる」を押すまで 指は頁のもの）
//  ・data-kinou="ボタン" … 1つずつを押すと、画面いっぱいに 見本を開く（名刺・トップの頁むけ）
//  だから 頁の側は 1回置くだけ。働きが増えても 頁は直さない
(function () {
  var 自 = document.currentScript.src, 家 = new URL('../mihon/ie/', 自).href, 表 = window.機能の表 || [];
  function 枠(m) { var f = document.createElement('iframe'); f.title = m.名 + 'の見本'; f.src = 家 + '?m=' + m.道; return f; }
  function 流す(e, m) { var w = document.createTreeWalker(e, 4), n; while ((n = w.nextNode())) n.nodeValue = n.nodeValue.replace(/\{(名|ひとこと|触り方)\}/g, function (_, k) { return String(m[k]); }); }
  var 見 = 'IntersectionObserver' in window ? new IntersectionObserver(function (a) { a.forEach(function (x) { if (x.isIntersecting && x.target.開く) { 見.unobserve(x.target); x.target.開く(); } }); }, { rootMargin: '200px' }) : null;
  function 大きく(m) {
    var d = document.createElement('dialog'); d.style.cssText = 'width:min(960px,100vw);height:min(760px,100dvh);max-width:none;max-height:none;padding:0;border:0;border-radius:14px;overflow:hidden;background:#38200f';
    var b = document.createElement('button'); b.type = 'button'; b.textContent = '✕ とじる'; b.style.cssText = 'display:block;width:100%;height:48px;border:0;background:#38200f;color:#fff;font:700 16px sans-serif;cursor:pointer';
    var f = 枠(m); f.style.cssText = 'display:block;width:100%;height:calc(100% - 48px);border:0'; b.onclick = function () { d.close(); }; d.onclose = function () { d.remove(); }; d.append(b, f); document.body.append(d); d.showModal();
  }
  document.querySelectorAll('[data-kinou]').forEach(function (場) {
    var 型 = 場.querySelector('template'), 触 = 場.getAttribute('data-kinou') === '触れる'; if (!型 || !表.length) return;
    var 出 = document.createDocumentFragment();
    表.forEach(function (m) {
      var e = 型.content.cloneNode(true).firstElementChild, o = e.querySelector('[data-触り方]'), li = o && o.firstElementChild;
      if (li) { o.textContent = ''; m.触り方.forEach(function (t) { var x = li.cloneNode(true); 流す(x, { 触り方: t }); o.append(x); }); }
      流す(e, m); e.setAttribute('data-m', m.道); var w = e.querySelector('[data-枠]');
      if (触 && w) { var ボ = w.querySelector('button'); w.開く = function () { if (!w.querySelector('iframe')) { var f = 枠(m); f.tabIndex = -1; w.prepend(f); } }; if (ボ) { ボ.setAttribute('aria-label', m.名 + 'を触ってみる'); ボ.onclick = function () { w.開く(); ボ.hidden = true; var f = w.querySelector('iframe'); f.tabIndex = 0; f.focus(); }; } if (見) 見.observe(w); else w.開く(); }
      else (e.matches('button,a') ? e : e.querySelector('button,a') || e).addEventListener('click', function (ev) { ev.preventDefault(); 大きく(m); });
      出.append(e);
    });
    場.textContent = ''; 場.append(出);
  });
})();
