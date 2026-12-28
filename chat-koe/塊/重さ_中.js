// 塊/重さ_中.js — 画面が重い時に原因を切り分ける小さな板（ES5 / 素のDOM）
(function (根) {
  'use strict';

  var スイッチ一覧 = [
    { 鍵: '灯', 文: '① ランタンの場所さがしを止める', 短: '①ランタンの場所さがしを止める' },
    { 鍵: '動き', 文: '② チャットの開け閉めの動きを止める', 短: '②開け閉めの動きを止める' },
    { 鍵: '三十', 文: '③ チャットを最近の30個だけにする', 短: '③最近の30個だけ' },
    { 鍵: '節電', 文: '④ 節電の切りかえを止める', 短: '④節電の切りかえを止める' },
    { 鍵: '帯', 文: '⑤ 下の入力欄の帯を隠す', 短: '⑤帯を隠す' },
    { 鍵: '立体', 文: '⑥ 秘密の部屋を、回せない絵の部屋で開く', 短: '⑥絵の部屋' }
  ];

  function 数か(v) {
    return typeof v === 'number' && !isNaN(v) && isFinite(v);
  }

  function スイッチ短名(鍵) {
    var i;
    for (i = 0; i < スイッチ一覧.length; i++) {
      if (スイッチ一覧[i].鍵 === 鍵) return スイッチ一覧[i].短;
    }
    return String(鍵 || '');
  }

  function 日本時刻(ミリ秒) {
    var t = 数か(ミリ秒) ? ミリ秒 : Date.now();
    var d = new Date(t + 9 * 3600000);
    var h = d.getUTCHours();
    var m = d.getUTCMinutes();
    return h + ':' + (m < 10 ? '0' + m : '' + m);
  }

  function 字にする(測り) {
    var m = 測り && typeof 測り === 'object' ? 測り : {};
    var 行 = [];
    var 窓の部品 = [];
    var 持ち主文 = [];
    var 操作文 = [];
    var 音 = m.音 && typeof m.音 === 'object' ? m.音 : null;
    var 画布 = m.画布 && typeof m.画布 === 'object' ? m.画布 : null;
    var 動画 = m.動画 && typeof m.動画 === 'object' ? m.動画 : null;
    var 電池 = m.電池 && typeof m.電池 === 'object' ? m.電池 : null;
    var i, 並び, 項, 部品;

    // 1. 1コマの時間
    行.push({
      名: '1コマの時間',
      値: 数か(m.コマ) ? Math.round(m.コマ) + 'ms（なめらかは17）' : '分からない',
      目: 数か(m.コマ) ? m.コマ >= 34 : false
    });

    // 2. いちばん長いコマ
    行.push({
      名: 'いちばん長いコマ',
      値: 数か(m.長コマ) ? Math.round(m.長コマ) + 'ms' : '分からない',
      目: 数か(m.長コマ) ? m.長コマ >= 120 : false
    });

    // 3. 直前10秒の止まり
    行.push({
      名: '直前10秒の止まり',
      値: 数か(m.止まり) ? Math.round(m.止まり * 100) + '%' : '分からない',
      目: 数か(m.止まり) ? m.止まり >= 0.35 : false
    });

    // 4. 時間を食った働き
    行.push({
      名: '時間を食った働き',
      値: Array.isArray(m.多) && m.多.length > 0 ? m.多.join('、') : 'なし',
      目: false
    });

    // 5. 今いる窓
    if (m.窓) 窓の部品.push(String(m.窓));
    if (m.会話 && m.会話 !== 'なし') 窓の部品.push(String(m.会話));
    行.push({
      名: '今いる窓',
      値: 窓の部品.length > 0 ? 窓の部品.join('・') : 'なし',
      目: false
    });

    // 6. 要素の数
    行.push({
      名: '要素の数',
      値: 数か(m.要素) ? String(Math.round(m.要素)) : '分からない',
      目: 数か(m.要素) ? m.要素 >= 6000 : false
    });

    // 7. canvas
    行.push({
      名: 'canvas',
      値: 画布 && 数か(画布.数) && 数か(画布.百万画素)
        ? Math.round(画布.数) + 'こ・' + (Math.round(画布.百万画素 * 10) / 10) + '百万画素'
        : '分からない',
      目: 画布 && 数か(画布.百万画素) ? 画布.百万画素 >= 40 : false
    });

    // 8. 動画
    行.push({
      名: '動画',
      値: 動画 && 数か(動画.全) && 数か(動画.動)
        ? Math.round(動画.全) + 'つのうち' + Math.round(動画.動) + 'つが動いている'
        : '分からない',
      目: 動画 && 数か(動画.動) ? 動画.動 >= 3 : false
    });

    // 9. ImageBitmap
    行.push({
      名: 'ImageBitmap',
      値: 数か(m.絵束) ? Math.round(m.絵束) + 'こ' : '分からない',
      目: 数か(m.絵束) ? m.絵束 >= 150 : false
    });

    // 10. 動いている飾り
    行.push({
      名: '動いている飾り',
      値: 数か(m.動き) ? String(Math.round(m.動き)) : '分からない',
      目: 数か(m.動き) ? m.動き >= 20 : false
    });

    // 11. 描きつづけている物
    if (Array.isArray(m.持ち主) && m.持ち主.length > 0) {
      for (i = 0; i < m.持ち主.length; i++) {
        項 = m.持ち主[i];
        if (項 && 項.名) {
          持ち主文.push(String(項.名) + '×' + (数か(項.回) ? Math.round(項.回) : 0));
        }
      }
    }
    行.push({
      名: '描きつづけている物',
      値: 持ち主文.length > 0 ? 持ち主文.join('、') : 'なし',
      目: false
    });

    // 12. 音
    行.push({
      名: '音',
      値: 音
        ? (音.場 ? String(音.場) : '不明') + '・' + (音.鳴り中 ? '鳴っている' : '鳴っていない') + '・待ち' + (数か(音.待ち) ? Math.round(音.待ち) : 0)
        : '分からない',
      目: 音
        ? (Boolean(音.鳴り中) && 音.場 !== 'running') || (数か(音.待ち) && 音.待ち >= 5)
        : false
    });

    // 13. 記憶
    行.push({
      名: '記憶',
      値: 数か(m.記憶) ? Math.round(m.記憶) + 'MB' : '分からない',
      目: 数か(m.記憶) ? m.記憶 >= 400 : false
    });

    // 14. 電池
    行.push({
      名: '電池',
      値: 電池 && 数か(電池.量)
        ? Math.round(電池.量) + '%・' + (電池.充電 ? '充電中' : '放電中')
        : '分からない',
      目: false
    });

    // 15. 開いてから
    行.push({
      名: '開いてから',
      値: 数か(m.開いて) ? Math.round(m.開いて) + '分' : '分からない',
      目: false
    });

    // 16. 直前の操作（新しい順に3つまで）
    if (Array.isArray(m.操作) && m.操作.length > 0) {
      並び = m.操作.slice(0);
      並び.sort(function (a, b) {
        var pa = a && 数か(a.前) ? a.前 : 999999;
        var pb = b && 数か(b.前) ? b.前 : 999999;
        return pa - pb;
      });
      for (i = 0; i < 並び.length && 操作文.length < 3; i++) {
        項 = 並び[i];
        if (!項) continue;
        部品 = 項.種 ? String(項.種) : '';
        if (項.品) 部品 += (部品 ? ' ' : '') + String(項.品);
        if (項.窓) 部品 += '（' + String(項.窓) + '）';
        if (数か(項.前)) 部品 += Math.round(項.前) + '秒前';
        if (部品) 操作文.push(部品);
      }
    }
    行.push({
      名: '直前の操作',
      値: 操作文.length > 0 ? 操作文.join('、') : 'なし',
      目: false
    });

    return 行;
  }

  function 一行にする(項) {
    var 時 = 日本時刻(項.時);
    var 配列, i, 部品;
    if (項.種 === '測り') {
      配列 = 字にする(項.測);
      部品 = [];
      for (i = 0; i < 配列.length; i++) {
        部品.push(配列[i].名 + ' ' + 配列[i].値);
      }
      return 時 + ' 測った: ' + 部品.join('／');
    }
    if (項.種 === '切') {
      return 時 + ' ' + スイッチ短名(項.名) + ' ' + (項.入 ? 'を入れた' : 'を戻した');
    }
    if (項.種 === '感') {
      return 時 + ' ' + スイッチ短名(項.名) + ' を入れたら ' + (項.感 === '軽い' ? '軽くなった' : '変わらなかった');
    }
    if (項.種 === '音直し') {
      return 時 + ' ⑦音の場を作り直した（今 ' + (項.後 ? String(項.後) : '不明') + '）';
    }
    return '';
  }

  function まとめる(記録) {
    var 行群 = [];
    var 最後の測り位置 = -1;
    var i, 文, 結果;

    if (!Array.isArray(記録) || 記録.length === 0) return '';

    for (i = 0; i < 記録.length; i++) {
      if (!記録[i]) continue;
      文 = 一行にする(記録[i]);
      if (!文) continue;
      行群.push({ 種: 記録[i].種, 文: 文 });
      if (記録[i].種 === '測り') 最後の測り位置 = 行群.length - 1;
    }

    if (行群.length === 0) return '';

    function 組み立て() {
      var 線 = ['重さの切り分け'];
      var j;
      for (j = 0; j < 行群.length; j++) {
        if (行群[j]) 線.push(行群[j].文);
      }
      return 線.join('\n');
    }

    結果 = 組み立て();
    if (結果.length > 4000) {
      // 古い測りから落とす（最後の測りと 切・感 は必ず残す）
      for (i = 0; i < 行群.length && 結果.length > 4000; i++) {
        if (行群[i] && 行群[i].種 === '測り' && i !== 最後の測り位置) {
          行群[i] = null;
          結果 = 組み立て();
        }
      }
    }

    return 結果;
  }

  function 作る(道具, 台, 閉じる) {
    var 重さ = 道具 && 道具.重さ ? 道具.重さ : {};
    var doc = 台.ownerDocument || document;
    var 記録 = [];
    var 測り中 = false;
    var 全部開く = false;
    var 最新の行 = null;
    var 感想の印 = {}; // 鍵 -> '軽い' | '同じ'
    var スイッチボタン = {};
    var 感想箱群 = {};
    var 注記欄, 結果箱, 全部ボタン, 測るボタン, 音注記, 送る注記;

    function 要素(名, クラス, 字) {
      var el = doc.createElement(名);
      if (クラス) el.className = クラス;
      if (typeof 字 === 'string') el.textContent = 字;
      return el;
    }

    function 空にする(親) {
      while (親.firstChild) {
        親.removeChild(親.firstChild);
      }
    }

    // 見た目は 骨組み.css の .土台-重さ
    空にする(台);

    var 板 = 要素('div', 'om-板');
    台.appendChild(板);

    // 頭の行
    var 頭 = 要素('div', 'om-頭');
    var 題 = 要素('h2', 'om-題', 'いま重い');
    var 閉じる釦 = 要素('button', 'om-釦 om-閉', '✕');
    閉じる釦.type = 'button';
    閉じる釦.setAttribute('aria-label', '閉じる');
    閉じる釦.addEventListener('click', function () {
      if (typeof 閉じる === 'function') 閉じる();
    });
    頭.appendChild(題);
    頭.appendChild(閉じる釦);
    板.appendChild(頭);

    // もう一度測る
    測るボタン = 要素('button', 'om-釦 om-大', 'もう一度測る');
    測るボタン.type = 'button';
    測るボタン.setAttribute('data-重', '測る');
    測るボタン.addEventListener('click', function () {
      測って描く();
    });
    板.appendChild(測るボタン);

    // 測った結果
    結果箱 = 要素('div', 'om-結果');
    板.appendChild(結果箱);

    全部ボタン = 要素('button', 'om-釦 om-開', '全部見る');
    全部ボタン.type = 'button';
    全部ボタン.style.display = 'none';
    全部ボタン.addEventListener('click', function () {
      全部開く = !全部開く;
      結果を描く();
    });
    板.appendChild(全部ボタン);

    function 結果を描く() {
      var i, 項, 隠しあり, 行要素, 名要素, 値要素;
      空にする(結果箱);
      if (!最新の行) {
        全部ボタン.style.display = 'none';
        return;
      }
      隠しあり = false;
      for (i = 0; i < 最新の行.length; i++) {
        項 = 最新の行[i];
        var 重要 = 項.目 || 項.名 === '1コマの時間' || 項.名 === '今いる窓';
        if (!全部開く && !重要) {
          隠しあり = true;
          continue;
        }
        行要素 = 要素('div', 項.目 ? 'om-行 om-目' : 'om-行');
        名要素 = 要素('span', 'om-名', 項.名 + ':');
        値要素 = 要素('span', 'om-値', 項.値);
        行要素.appendChild(名要素);
        行要素.appendChild(値要素);
        結果箱.appendChild(行要素);
      }
      if (隠しあり || 全部開く) {
        全部ボタン.style.display = '';
        全部ボタン.textContent = 全部開く ? '大事な所だけ見る' : '全部見る';
      } else {
        全部ボタン.style.display = 'none';
      }
    }

    function 測って描く() {
      if (測り中) return;
      測り中 = true;
      測るボタン.disabled = true;
      測るボタン.textContent = '測っているよ…';
      if (!最新の行) {
        空にする(結果箱);
        結果箱.appendChild(要素('div', 'om-行', '測っているよ…'));
      }

      var p;
      try {
        p = typeof 重さ.測る === 'function' ? 重さ.測る() : Promise.reject(new Error('測る無し'));
      } catch (e) {
        p = Promise.reject(e);
      }

      Promise.resolve(p).then(
        function (測り) {
          測り中 = false;
          測るボタン.disabled = false;
          測るボタン.textContent = 'もう一度測る';
          記録.push({ 時: Date.now(), 種: '測り', 測: 測り });
          最新の行 = 字にする(測り);
          結果を描く();
        },
        function () {
          測り中 = false;
          測るボタン.disabled = false;
          測るボタン.textContent = 'もう一度測る';
          空にする(結果箱);
          結果箱.appendChild(要素('div', 'om-行 om-目', '測れなかったよ'));
          全部ボタン.style.display = 'none';
        }
      );
    }

    // スイッチ節
    var 切節 = 要素('div', 'om-節');
    var 切群 = 要素('div', 'om-切群');
    切節.appendChild(切群);

    注記欄 = 要素('p', 'om-注', '');
    注記欄.style.display = 'none';
    切節.appendChild(注記欄);
    板.appendChild(切節);

    function 今の鍵() {
      return typeof 重さ.今 === 'function' ? (重さ.今() || '') : '';
    }

    function スイッチを更新() {
      var 今 = 今の鍵();
      var i, 鍵, 釦, 感箱, 軽釦, 同釦, 印;
      for (i = 0; i < スイッチ一覧.length; i++) {
        鍵 = スイッチ一覧[i].鍵;
        釦 = スイッチボタン[鍵];
        感箱 = 感想箱群[鍵];
        if (釦) {
          釦.setAttribute('aria-pressed', 今 === 鍵 ? 'true' : 'false');
        }
        if (感箱) {
          感箱.style.display = 今 === 鍵 ? 'flex' : 'none';
          軽釦 = 感箱.firstChild;
          同釦 = 軽釦 ? 軽釦.nextSibling : null;
          印 = 感想の印[鍵] || '';
          if (軽釦) {
            軽釦.setAttribute('aria-pressed', 印 === '軽い' ? 'true' : 'false');
            軽釦.textContent = 印 === '軽い' ? '✓ 軽くなった' : '軽くなった';
          }
          if (同釦) {
            同釦.setAttribute('aria-pressed', 印 === '同じ' ? 'true' : 'false');
            同釦.textContent = 印 === '同じ' ? '✓ 変わらない' : '変わらない';
          }
        }
      }
    }

    function スイッチを作る(項目) {
      var 包 = 要素('div');
      var 釦 = 要素('button', 'om-釦 om-切', 項目.文);
      釦.type = 'button';
      釦.setAttribute('data-重', 項目.鍵);
      釦.setAttribute('aria-pressed', 'false');

      var 感箱 = 要素('div', 'om-感群');
      感箱.style.display = 'none';

      var 軽釦 = 要素('button', 'om-釦 om-感', '軽くなった');
      軽釦.type = 'button';
      軽釦.addEventListener('click', function () {
        感想の印[項目.鍵] = '軽い';
        記録.push({ 時: Date.now(), 種: '感', 名: 項目.鍵, 感: '軽い' });
        スイッチを更新();
      });

      var 同釦 = 要素('button', 'om-釦 om-感', '変わらない');
      同釦.type = 'button';
      同釦.addEventListener('click', function () {
        感想の印[項目.鍵] = '同じ';
        記録.push({ 時: Date.now(), 種: '感', 名: 項目.鍵, 感: '同じ' });
        スイッチを更新();
      });

      感箱.appendChild(軽釦);
      感箱.appendChild(同釦);

      釦.addEventListener('click', function () {
        var 前 = 今の鍵();
        var 入 = 前 !== 項目.鍵;
        var 返り;
        注記欄.textContent = '';
        注記欄.style.display = 'none';

        if (入 && 前 && typeof 重さ.切る === 'function') {
          重さ.切る(前, false);
          記録.push({ 時: Date.now(), 種: '切', 名: 前, 入: false });
        }
        if (typeof 重さ.切る === 'function') {
          返り = 重さ.切る(項目.鍵, 入);
        }
        記録.push({ 時: Date.now(), 種: '切', 名: 項目.鍵, 入: 入 });
        if (入) {
          delete 感想の印[項目.鍵];
        }
        if (項目.鍵 === '立体' && 入 && 返り === 'あと') {
          注記欄.textContent = '次に秘密の部屋を開く時は絵の部屋になるよ。もう部屋に入った後なら、宿だけ読み直してから開いてね';
          注記欄.style.display = '';
        }
        スイッチを更新();
      });

      スイッチボタン[項目.鍵] = 釦;
      感想箱群[項目.鍵] = 感箱;
      包.appendChild(釦);
      包.appendChild(感箱);
      return 包;
    }

    var idx;
    for (idx = 0; idx < スイッチ一覧.length; idx++) {
      切群.appendChild(スイッチを作る(スイッチ一覧[idx]));
    }

    // ⑦ 音の場を閉じて作り直す
    var 音節 = 要素('div', 'om-節');
    var 音釦 = 要素('button', 'om-釦 om-切', '⑦ 音の場を閉じて作り直す');
    音釦.type = 'button';
    音釦.setAttribute('data-重', '音');
    音注記 = 要素('p', 'om-注', '');
    音注記.style.display = 'none';

    音釦.addEventListener('click', function () {
      var p;
      音釦.disabled = true;
      try {
        p = typeof 重さ.音を作り直す === 'function' ? 重さ.音を作り直す() : Promise.resolve('不明');
      } catch (e) {
        p = Promise.reject(e);
      }
      Promise.resolve(p).then(
        function (後) {
          var 状態 = 後 ? String(後) : '不明';
          音釦.disabled = false;
          記録.push({ 時: Date.now(), 種: '音直し', 後: 状態 });
          音注記.textContent = '作り直したよ（今 ' + 状態 + '）';
          音注記.style.display = '';
        },
        function () {
          音釦.disabled = false;
          音注記.textContent = '作り直せなかったよ';
          音注記.style.display = '';
        }
      );
    });

    音節.appendChild(音釦);
    音節.appendChild(音注記);
    板.appendChild(音節);

    // 下のボタン（まとめて送る・宿だけ読み直す）
    var 下 = 要素('div', 'om-下');
    var 送る釦 = 要素('button', 'om-釦 om-下釦', 'まとめて送る');
    送る釦.type = 'button';
    送る釦.setAttribute('data-重', '送る');

    var 読み直す釦 = 要素('button', 'om-釦 om-下釦', '宿だけ読み直す');
    読み直す釦.type = 'button';
    読み直す釦.setAttribute('data-重', '読み直す');

    送る注記 = 要素('p', 'om-注', '');
    送る注記.style.display = 'none';

    送る釦.addEventListener('click', function () {
      var 文, ok;
      if (記録.length === 0) {
        送る注記.textContent = 'まだ何も無いよ';
        送る注記.style.display = '';
        return;
      }
      文 = まとめる(記録);
      try {
        ok = typeof 重さ.送る === 'function' ? Boolean(重さ.送る(文, 記録.length)) : false;
      } catch (e) {
        ok = false;
      }
      if (ok) {
        記録 = [];
        送る注記.textContent = '送ったよ';
      } else {
        送る注記.textContent = '送れなかったよ。もう一度押してね';
      }
      送る注記.style.display = '';
    });

    読み直す釦.addEventListener('click', function () {
      if (typeof 重さ.読み直す === 'function') {
        重さ.読み直す();
      }
    });

    下.appendChild(送る釦);
    下.appendChild(読み直す釦);
    板.appendChild(下);
    板.appendChild(送る注記);

    スイッチを更新();

    return {
      見えた: function () {
        スイッチを更新();
        測って描く();
      }
    };
  }

  根.重さの中 = {
    字にする: 字にする,
    まとめる: まとめる,
    作る: 作る
  };

  if (typeof module !== 'undefined') {
    module.exports = 根.重さの中;
  }
})(typeof window !== 'undefined' ? window : {});
