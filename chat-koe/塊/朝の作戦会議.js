// 朝の作戦会議（版1）: 今の宿（版243）の 朝の作戦会議 を、新しい宿の窓で「読む」塊。宿の部屋 から1部屋だけ分けて、形を宿と同じにした。
// 宿の返事（朝の作戦会議/今日）の形: {date, at, weather{icon,place,label,max,min,pop,parts[{t,icon,label,temp,pop}],tomorrow},
//   alert{place, warn[{n,lv}], tc[{no,name,where,risk,strong,hpa,wind,course,speed,say}], eq[{at,where,maxi}]},
//   events[{t,all,s,e,k,場}], mine{tomorrow{day,events,go,back}}, partner{today,tomorrow}, tasks{items[{l,id,t,due,g}],total,err}, dues[{day,t}], 隠す, err}
// 読むだけ。タスクを済にする・夢日記・朝の一枚・当番と話す は、宿の道が台帳に入ってから足す（notes.md）。
// 読みこみ・もう一度・ボタン・カード・帯は 部品 から借りる（横の仕組み）。見た目は 朝の作戦会議.css の as-* だけ。
土台.塊を登録({ 名前: '朝の作戦会議', 版: 'v3', 道具: ['席', '画面', '口', '部品', '知らせ', 'しまう'], 席: 'ページ', 聞く: [], 出す: [] }, function (道具) {
  var 部 = 道具.部品, 道 = 道具.道, 要 = 部.要;
  var 当番たち = ['愛莉', 'ミスト', '奈央', 'ヒナタ'], 顔 = { 愛莉: '👧', ミスト: '🌙', 奈央: '🎀', ヒナタ: '🦊' };
  var 分 = null, 読んだ時 = 0, もっと = false;
  // 宿と同じ「日」: 朝6時（日本）で日が変わる
  function 今日() { return new Date(Date.now() + 3 * 36e5).toISOString().slice(0, 10); }
  function 当番() { return 当番たち[Math.floor((Date.now() + 3 * 36e5) / 864e5) % 4]; }
  function 日付(s) { var m = /^\d{4}-(\d{2})-(\d{2})/.exec(String(s || '')); return m ? +m[1] + '/' + +m[2] : String(s || ''); }
  function 字(親, 文) { 親.appendChild(document.createTextNode(文)); }
  var 箱 = 道具.席.ページ({ 名前: '朝の作戦会議', 絵: '🌅', 見えた: function () {
    if (!読んだ時 || Date.now() - 読んだ時 > 300000 || (分 && 分.date && 分.date !== 今日())) 読み.読む();
  } });
  箱.classList.add('as');
  var 帯 = 部.帯(箱), 様 = 部.様子(帯, '');
  部.ボタン(帯, { 字: '読み直す', 絵: '🔄', 形: '小', 押す: function () { 読み.読む(true); } });
  var 読み = 部.読みこみ(部.中(箱), function () {
    return 道具.口.呼ぶ(道.今日の作戦, {}).then(function (r) {
      if (r && r.err === 'auth') throw { わけ: '許可がまだ。Apps Script で innMorningAuth を1回動かしてね' };
      if (!r || typeof r !== 'object' || !(r.date || r.at || r.隠す)) throw { わけ: '中身が空' };
      return r;
    });
  }, function (親, r) { 分 = r; 読んだ時 = Date.now(); もっと = false; 様.textContent = new Date().toTimeString().slice(0, 5) + ' に読んだよ'; 描く(親); }, { 写し: { しまう: 道具.しまう, 名: '今日' } });

  function あいさつ(だれ, m) {
    var ev = (m.events || []).length, w = m.weather, 雨 = !!w && (w.pop >= 50 || (w.parts || []).some(function (x) { return x && x.pop >= 50; }));
    var L = {
      愛莉: ['おはよ〜♪ 今日も頑張ろー！！', ev ? '今日の予定は ' + ev + ' 件だよ。' : '今日は予定なし、ゆっくりいけるいける〜♪', 雨 ? '雨っぽいから傘もってこ〜☂' : ''],
      ミスト: ['むっ、朝か。いいじゃないか、今日の作戦を伝えるぞ。', ev ? '今日の予定は ' + ev + ' 件だ。' : '今日は予定がない。……肉の話じゃないぞ。', 雨 ? '雨が降りそうだ。傘は忘れるなよ。' : ''],
      奈央: ['おはようございます。今日も頑張りましょう！', ev ? '今日の予定は ' + ev + ' 件ですよ。' : '今日は予定なしです。ゆっくりできますね。', 雨 ? '雨の予報ですから、傘を持っていってくださいね。' : ''], // 12-22 人柄/奈央.md の口調に
      ヒナタ: ['おっ、おはよう。朝の作戦会議、まかしとき。', ev ? '今日の予定は ' + ev + ' 件やな。' : '今日は予定なし、ええなあ。', 雨 ? '雨っぽいで、傘もっていきや〜' : '']
    }[だれ];
    if (m.隠す) L[1] = '';
    return L.filter(Boolean).join(' ');
  }
  function 行(親, 題) { var r = 要('div', 'as-行', 親); if (題) 要('b', '', r, 題); return r; }
  function 明日の行(n) { n = n || {}; return '明日' + (n.day ? '（' + n.day + '）' : '') + ' ' + (!(n.events || []).length ? '予定なし' : n.go ? n.go + '〜' + n.back : '終日の予定だけ'); }

  function 天気(紙, w) {
    var r = 行(紙);
    要('b', '', r, w ? w.icon + ' ' + w.place + ' ' + w.label + ' ' + w.max + '/' + w.min + '℃・雨 ' + w.pop + '%' : '天気は読めませんでした');
    if (!w || !(w.parts || []).length) return;
    var ul = 要('ul', 'as-天気', r);
    function 一行(t, i, l, tp, pop) { var li = 要('li', '', ul); 要('b', '', li, t); 字(li, ' ' + i + ' ' + l + ' ' + tp + '・雨 ' + (pop == null ? '-' : pop) + '%'); }
    w.parts.forEach(function (x) { 一行(x.t, x.icon, x.label, (x.temp == null ? '-' : x.temp) + '℃', x.pop); });
    if (w.tomorrow) 一行('明日', w.tomorrow.icon, w.tomorrow.label, w.tomorrow.max + '/' + w.tomorrow.min + '℃', w.tomorrow.pop);
  }
  function 警報(紙, a) {
    if (!a) return;
    var wn = a.warn || [], 大 = wn.filter(function (x) { return x.lv >= 2; }), 小 = wn.filter(function (x) { return x.lv < 2; }), 名 = function (x) { return x.n; };
    if (大.length) 要('div', 'as-行 as-警報', 紙, '⚠ ' + (a.place || '') + ' ' + 大.map(名).join('・'));
    if (小.length) 要('div', 'as-行 as-注意', 紙, (大.length ? '' : (a.place || '') + ' ') + 小.map(名).join('・'));
    (a.tc || []).filter(function (t) { return t && +t.risk >= 1; }).forEach(function (t) {
      var r = 要('div', 'as-行 as-台風' + (t.risk >= 2 ? ' as-警報' : ''), 紙);
      字(r, '🌀 '); 要('b', '', r, '台風' + t.no + '号' + (t.name ? '（' + t.name + '）' : '')); 字(r, ' ' + (t.where || ''));
      var 中身 = [t.strong, t.hpa ? t.hpa + 'hPa' : '', t.wind ? '最大風速' + t.wind + 'm/s' : '', t.course ? t.course + 'へ' + (t.speed ? ' ' + t.speed : '') : t.speed].filter(Boolean).join('・');
      if (中身) 要('div', 'as-薄い', r, 中身);
      if (t.say) 要('div', t.risk >= 2 ? '' : 'as-近い', r, t.say);
    });
    if ((a.eq || []).length) 要('div', 'as-行 as-注意', 紙, '🫨 地震 ' + a.eq.map(function (q) { return q.at + ' ' + q.where + ' 最大震度' + q.maxi; }).join('／'));
  }
  function 予定(紙, evs, mine) {
    var r = 行(紙, '今日の予定');
    if (!(evs || []).length) 要('span', 'as-薄い', r, ' なし');
    else { var ul = 要('ul', '', r); evs.forEach(function (e) { var li = 要('li', '', ul, (e.all ? '終日' : e.s) + ' ' + e.t + (e.k === 'w' ? ' 💼' : '')); if (e.場) 要('span', 'as-場所', li, ' 📍' + e.場); }); }
    if (mine && mine.tomorrow && !mine.tomorrow.err) 要('div', 'as-薄い as-明日', r, 明日の行(mine.tomorrow));
  }
  function あーちゃん(紙, pa) {
    if (!pa) return;
    var r = 行(紙, '👩 あーちゃんの今日');
    if (pa.err) return 要('span', 'as-薄い', r, ' 読めませんでした');
    var t = pa.today || {}, ev = t.events || [];
    if (!ev.length) 要('div', 'as-出入り', r, '今日は予定なし');
    else {
      if (t.go) 要('div', 'as-出入り', r, '出かける ' + t.go + 'ごろ・帰り ' + t.back + 'すぎ');
      var ul = 要('ul', '', r); ev.forEach(function (e) { 要('li', '', ul, e.t + ' ' + (e.all ? '終日' : e.s + '〜' + e.e)); });
    }
    要('div', 'as-薄い as-明日', r, 明日の行(pa.tomorrow));
  }
  // タスク: 宿と同じに「期限切れ・今日・7日先まで」を出し、もっと見るで1か月先まで。済にするは まだ（宿の道 タスクを済に が台帳にない）
  function 一か月先(日) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(日); if (!m) return ''; var 末 = new Date(Date.UTC(+m[1], +m[2] + 1, 0)).getUTCDate(); return new Date(Date.UTC(+m[1], +m[2], Math.min(+m[3], 末))).toISOString().slice(0, 10); }
  function 札(t) { return t.g === 'over' ? ['期限切れ ' + 日付(t.due), 'as-札 as-切れ'] : t.g === 'today' ? ['今日', 'as-札 as-今日'] : t.due ? [日付(t.due), 'as-札'] : null; }
  function タスク(紙, tk) {
    if (!tk) return;
    var r = 行(紙, 'タスク');
    if (tk.err === 'auth') return 要('span', 'as-薄い', r, ' 許可がまだです（Apps Script の画面で innMorningAuth を1回動かす）');
    if (tk.err) return 要('span', 'as-薄い', r, ' 読めませんでした');
    var it = tk.items || [], 先 = 一か月先(今日()), 近いか = function (t) { return t.g === 'over' || t.g === 'today' || t.g === 'week'; };
    var 近い = it.filter(近いか), 月 = it.filter(function (t) { return !近いか(t) && t.due && String(t.due).slice(0, 10) <= 先; });
    var 見せる = もっと ? 近い.concat(月) : 近い;
    if (!見せる.length) 要('span', 'as-薄い', r, もっと || !月.length ? ' なし' : ' 7日先までは なし');
    else { var ul = 要('ul', 'as-タスク', r); 見せる.forEach(function (t) { var li = 要('li', '', ul), s = 札(t); if (s) 要('span', s[1], li, s[0]); 要('span', '', li, t.t); }); }
    if (!もっと && 月.length) 部.ボタン(r, { 字: 'もっと見る（1か月先まで あと ' + 月.length + ' 件）', 押す: function () { もっと = true; 描く(読み.中身); } });
    var のこり = (tk.total || it.length) - 見せる.length;
    if (もっと && のこり > 0) 要('div', 'as-薄い', r, 'ほかに ' + のこり + ' 件あります（期限なし・1か月より先。Google タスクで見てね）');
  }

  function 描く(親) {
    親.innerHTML = '';
    var m = 分 || {}, だれ = 当番();
    var 紙 = 部.カード(親, {}); 紙.classList.add('as-紙');
    要('h3', 'as-題', 紙, '☀ 朝の作戦会議');
    var 頭 = 要('div', 'as-頭', 紙), 顔箱 = 要('div', 'as-顔', 頭);
    顔箱.setAttribute('role', 'img'); 顔箱.setAttribute('aria-label', 'きょうの当番 ' + だれ);
    var i = 要('img', '', 顔箱); i.alt = ''; i.onerror = function () { i.remove(); 顔箱.textContent = 顔[だれ]; }; i.src = '絵/C_' + だれ + '.webp';
    要('div', 'as-言う', 頭, あいさつ(だれ, m));
    if (m.err) return 要('div', 'as-行', 紙, '今日のカードを読めませんでした。少しあとで開き直してね。');
    if (m.date && m.date !== 今日()) 要('div', 'as-行 as-薄い', 紙, '前の日のカードです（' + 日付(m.date) + '）。🔄 で今日の分を読んでね');
    天気(紙, m.weather);
    警報(紙, m.alert);
    if (m.隠す) return 要('div', 'as-行 as-薄い', 紙, '予定・タスク・夢日記は、いま お休みです');
    予定(紙, m.events, m.mine);
    あーちゃん(紙, m.partner);
    タスク(紙, m.tasks);
    if ((m.dues || []).length) { var r = 行(紙, '期限（7日先まで）'), ul = 要('ul', '', r); m.dues.forEach(function (e) { 要('li', '', ul, 日付(e.day) + ' ' + e.t); }); }
  }
});
