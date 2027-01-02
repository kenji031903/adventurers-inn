// 宿じゅうのボタンやカードに手ざわりを自動で付ける
(function () {
  'use strict';
  var 手 = window.手ざわり;
  if (!手) return;

  var 表 = [
    { 選び: '.d2-上, [data-ふくらむ]', 名: 'ふくらむ', 選: { 向き: '横' } },
    { 選び: '.sk-札, .sk-横札, .sk-写真の1, .部-カード, .di-品, .dz-品, .tn-札, [data-傾く]', 名: '傾く', 選: {} },
    { 選び: 'button[data-主], [role="button"][data-主]', 名: 'ぷくっと', 選: {} },
    { 選び: 'button, [role="button"]', 名: 'へこむ', 選: {} }
  ];
  var 除く = ':disabled, [aria-disabled="true"], .ma-子, .手ざわり-板 *, [data-手ざわりなし], [data-手ざわりなし] *, .木札, .kb *, canvas, input, textarea, select, video';
  var 残り選び = 表.slice(1).map(function (行) { return 行.選び; }).join(', ');
  var 付 = new Map();

  // 押した先から付ける要素と手ざわりを探す
  function 探す(的) {
    if (!的 || !的.closest) return null;
    var 箱 = 的.closest(表[0].選び);
    if (箱) {
      if (箱.matches(除く)) return null;
      var 選0 = typeof 表[0].選 === 'function' ? 表[0].選(箱) : (表[0].選 || {});
      return { 要: 箱, 名: 表[0].名, 選: 選0 };
    }
    var 要 = 残り選び ? 的.closest(残り選び) : null;
    if (!要 || 要.matches(除く)) return null;
    for (var i = 1; i < 表.length; i++) {
      if (要.matches(表[i].選び)) {
        var 選 = typeof 表[i].選 === 'function' ? 表[i].選(要) : (表[i].選 || {});
        return { 要: 要, 名: 表[i].名, 選: 選 };
      }
    }
    return null;
  }

  function 外す(要) {
    var 録 = 付.get(要);
    if (!録) return;
    if (録.待ち) clearTimeout(録.待ち);
    付.delete(要);
    try {
      if (typeof 録.外す === 'function') 録.外す();
    } catch (_) {}
  }

  // 押した瞬間に付ける
  document.addEventListener('pointerdown', function (e) {
    if (e.isPrimary === false || e.button) return;
    var 見 = 探す(e.target);
    if (!見) return;
    var 録 = 付.get(見.要);
    if (録) {
      if (録.待ち) { clearTimeout(録.待ち); 録.待ち = 0; }
      録.押中 = true;
      return;
    }
    if (!手.強さを読む(見.名)) return;
    try {
      var 解除 = 手.付ける(見.名, 見.要, 見.選);
      付.set(見.要, { 外す: 解除, 押中: true, 待ち: 0 });
    } catch (_) {}
  }, { capture: true, passive: true });

  // 離して900ms後に跡を消す
  function 離した() {
    付.forEach(function (録, 要) {
      if (!要.isConnected) { 外す(要); return; }
      録.押中 = false;
      if (録.待ち) clearTimeout(録.待ち);
      録.待ち = setTimeout(function () {
        録.待ち = 0;
        if (!録.押中 || !要.isConnected) 外す(要);
      }, 900);
    });
  }
  window.addEventListener('pointerup', 離した, { capture: true, passive: true });
  window.addEventListener('pointercancel', 離した, { capture: true, passive: true });

  window.手ざわりの所 = {
    表: 表,
    除く: 除く,
    探す: 探す,
    付いている数: function () { return 付.size; }
  };

  // 土台があれば設定に板を置く
  if (window.土台) {
    window.土台.塊を登録(
      { 名前: '手ざわりの所', 版: 'v1', 道具: ['設定'], 席: 'なし', 聞く: [], 出す: [] },
      function (道具) {
        var 出した = false;
        var 段 = 道具.設定.置く({
          名前: '手ざわり',
          絵: '🫧',
          見えた: function () {
            if (出した) return;
            出した = true;
            手.板を出す(段);
          }
        });
      }
    );
  }
})();
