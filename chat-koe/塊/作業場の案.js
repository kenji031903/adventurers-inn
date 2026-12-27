// ⚠ 機械が写した物。ここを直さない。本物は骨組みの棚の部品「作業場の案」（版 6b3d4ea971）。直すのも新しくするのも骨組みで: node dasu.js 取りこむ
(function (世) {
var 土台 = { 部品を置く: function (札, 作り) {
  var 借り = {}; (札.借りる || []).forEach(function (n) { Object.defineProperty(借り, n, { get: function () { return typeof module === 'object' && module.exports ? require('./' + n + '.js') : 世[n]; } }); });
  var 道具 = { 借り: 借り }, 物 = 作り(道具);
  if (typeof module === 'object' && module.exports) module.exports = 物; else 世[札.名前] = 物;
} };
// ==== ここから 部品の中身（そのまま） ====
// 作業場の案（棚）: 直しの案を並べる
//  直した所ごとに「元 → 1回目の案 → 2回目の案 → …」を1本の鎖に残して、いつでも どの形へも行き来する。画面は持たない（node でも動く）
//  ・鎖 = { id, 場, 始, 段: [{ id, 言, 子, 前, 親: {段, 案}, 三: [{ 名, ひと, 文, 根?, 手? }] }], 今: {段, 案}, 後 }。案 −1 = その段で直す前の形
//  ・移る = 今の形から共通の所まで差を消して、行き先まで差を当てる。よその所の直しは残す。同じ所の手直しとぶつかったら 行き先の形を通し、手直しは 案の1つとして残す（断らない・消さない）
// 売り物に: 使ってよい（素材なし・うちで書いた物）
土台.部品を置く({ 名前: '作業場の案', 役: '直しの案を並べる', 道具: [], 借りる: ['文書の直し'] }, function (道具) {
  var 直 = 道具.借り.文書の直し;
  // ---- 3つの形を合わせる（元から 今 と 次 へ。ぶつかった所は 次 を通して 重 = true）
  function 差々(甲, 乙) { // 変わった所 [{始, 終, 新, 乙始, 乙終}]（行で比べて、行の中は字で細くする）
    if (甲 === 乙) return []; var A = 直.行々(甲), B = 直.行々(乙), a = 0, z = 0; while (a < A.length && a < B.length && A[a] === B[a]) a++; while (z < A.length - a && z < B.length - a && A[A.length - 1 - z] === B[B.length - 1 - z]) z++;
    function 位々(L) { var p = 0, 出 = [0]; L.forEach(function (t) { p += t.length; 出.push(p); }); return 出; } var pa = 位々(A), pb = 位々(B), 出 = [];
    function 細く(a1, a2, b1, b2) { var x = A.slice(a1, a2).join(''), y = B.slice(b1, b2).join(''), d = 直.字の差(x, y); if (x !== y) 出.push({ 始: pa[a1] + d.始, 終: pa[a1] + d.旧終, 新: y.slice(d.始, d.新終), 乙始: pb[b1] + d.始, 乙終: pb[b1] + d.新終 }); }
    直.並べ比べ(A.slice(a, A.length - z), B.slice(a, B.length - z)).forEach(function (h) { var a1 = h[0] + a, a2 = h[1] + a, b1 = h[2] + a, b2 = h[3] + a; if (a2 - a1 === b2 - b1) for (var i = 0; i < a2 - a1; i++) 細く(a1 + i, a1 + i + 1, b1 + i, b1 + i + 1); else 細く(a1, a2, b1, b2); });
    return 出;
  }
  function 当たる(s1, e1, s2, e2) { return s1 === e1 && s2 === e2 ? s1 === s2 : s1 < e2 && s2 < e1; }
  function 当て替え(t, 列) { var 出 = '', p = 0; 列.slice().sort(function (x, y) { return x.始 - y.始 || x.終 - y.終; }).forEach(function (h) { 出 += t.slice(p, h.始) + h.新; p = h.終; }); return 出 + t.slice(p); }
  function 字を合わせる(元, 今, 次) {
    if (今 === 元) return { 文: 次, 重: false }; if (次 === 元 || 今 === 次) return { 文: 今, 重: false }; var B = 差々(元, 次), 重 = false;
    var 残 = 差々(元, 今).filter(function (a) { var 同 = false, 当 = B.some(function (b) { if (a.始 === b.始 && a.終 === b.終 && a.新 === b.新) { 同 = true; return true; } return 当たる(a.始, a.終, b.始, b.終); }); if (当 && !同) 重 = true; return !当; }); return { 文: 当て替え(元, B.concat(残)), 重: 重 };
  }
  function 字の残り(元, 今, 触) { var B = 差々(今, 触); return 当て替え(元, 差々(元, 今).filter(function (a) { return !B.some(function (b) { return 当たる(a.乙始, a.乙終, b.始, b.終); }); })); } // 元→今 の直しのうち、触 がさわっていない分だけを 元 に当てた形
  function 字のよけ(元, 今, 触) { var B = 差々(元, 触); return 当て替え(元, 差々(元, 今).filter(function (a) { return !B.some(function (b) { return 当たる(a.始, a.終, b.始, b.終); }); })); } // 元→今 の直しのうち、元→触 とぶつからない分だけ
  function 形のよけ(元, 今, 触) { function m(b, o, t) { if (同じか(t, b)) return o; if (同じか(o, b)) return b; return 割れる(b, o, t) ? 中を(b, o, t, m) : b; } return JSON.stringify(m(JSON.parse(元), JSON.parse(今), JSON.parse(触))); }
  function 同じか(x, y) { return JSON.stringify(x) === JSON.stringify(y); }
  function 割れる(b, o, t) { if (Array.isArray(b) || Array.isArray(o) || Array.isArray(t)) return Array.isArray(b) && Array.isArray(o) && Array.isArray(t) && b.length === o.length && o.length === t.length; return !!(b && o && t && typeof b === 'object' && typeof o === 'object' && typeof t === 'object'); }
  function 中を(b, o, t, f) { var 出 = Array.isArray(b) ? [] : {}; Object.keys(Object.assign({}, o, t, b)).forEach(function (k) { var v = f(b[k], o[k], t[k]); if (v !== undefined) 出[k] = v; }); return 出; }
  function 形を合わせる(元, 今, 次) {
    if (今 === 元) return { 文: 次, 重: false }; if (次 === 元 || 今 === 次) return { 文: 今, 重: false }; var 重 = false;
    function m(b, o, t) { if (同じか(o, b)) return t; if (同じか(t, b) || 同じか(o, t)) return o; if (割れる(b, o, t)) return 中を(b, o, t, m); 重 = true; return t; }
    var 出 = m(JSON.parse(元), JSON.parse(今), JSON.parse(次)); return { 文: JSON.stringify(出), 重: 重 };
  }
  function 形の残り(元, 今, 触) { function m(b, o, t) { if (同じか(o, t)) return o; if (同じか(b, o)) return b; return 割れる(b, o, t) ? 中を(b, o, t, m) : b; } return JSON.stringify(m(JSON.parse(元), JSON.parse(今), JSON.parse(触))); }
  function 合わせる(漫, 元, 今, 次) { return (漫 ? 形を合わせる : 字を合わせる)(元, 今, 次); }
  function ずれ(旧, 新, p) { var d = 0; if (p < 0 || 旧 === 新) return p; 差々(旧, 新).forEach(function (h) { if (h.終 <= p && !(h.始 === p && h.終 === p)) d += h.新.length - (h.終 - h.始); }); return p + d; }

  // ---- 鎖
  function 同(a, b) { return !!a && !!b && a.段 === b.段 && a.案 === b.案; }
  function 形は(C, s) { return s.案 >= 0 ? C.段[s.段].三[s.案] : null; }
  function 文は(C, s) { var f = 形は(C, s); return f ? f.文 : C.段[s.段].前; }
  function 根は(C, s) { var f = 形は(C, s); return f && f.根 != null ? f.根 : C.段[s.段].前; }
  function 道(C, s) { var 出 = []; while (s) { 出.push(s); s = s.案 >= 0 ? { 段: s.段, 案: -1 } : C.段[s.段].親; } return 出; }
  function 運ぶ(C, 今, 文, 先) {
    var 上 = 道(C, 今), 下 = 道(C, 先), i = 0, j = -1, d = 文, 重 = false; for (; i < 上.length; i++) { j = 下.findIndex(function (s) { return 同(s, 上[i]); }); if (j >= 0) break; }
    function 歩(元, 次) { var y = 合わせる(C.漫, 元, d, 次); d = y.文; if (y.重) 重 = true; } for (var x = 0; x < i; x++) if (上[x].案 >= 0) 歩(文は(C, 上[x]), 根は(C, 上[x])); for (x = j - 1; x >= 0; x--) if (下[x].案 >= 0) 歩(根は(C, 下[x]), 文は(C, 下[x]));
    return { 文: d, 重: 重 };
  }
  function 手を残す(C, s, 文, 根) { var k = C.段[s.段], i = k.三.findIndex(function (f) { return f.文 === 文; }); if (i < 0) { k.三.push({ 名: '自分で', ひと: '自分で直した形だよ', 文: 文, 根: 根, 手: true }); i = k.三.length - 1; } return { 段: s.段, 案: i }; }
  // 今の文が、前に出した形とぴったり同じなら（↶ ↷ のあと）、今いる所をそこへ合わせる
  function 合わせ直す(C, 今文) { if (今文 === C.後) return; var 見 = null; C.段.forEach(function (k, i) { [-1].concat(k.三.map(function (f, j) { return j; })).forEach(function (j) { if (((C.実 || {})[i + '/' + j] || 文は(C, { 段: i, 案: j })) === 今文 && !(見 && j < 0)) 見 = { 段: i, 案: j }; }); }); if (見) { C.今 = 見; C.始 = ずれ(C.後, 今文, C.始); C.後 = 今文; } else 手直しを見る(C, 今文); }
  // 選んだ案の同じ所を、そのあと自分で直していたら、それも1つの案にする（続けて直した分は その1つに重ねる）
  function 手直しを見る(C, 今文) {
    if (C.見た === 今文 || !C.段.length) return; C.見た = 今文; var s = C.今, f = 形は(C, s), k = C.段[s.段], 根 = null; if (f) { var y = 合わせる(C.漫, f.文, 今文, 根は(C, s)); if (y.重) 根 = y.文; } else if (k.三[0]) { if (合わせる(C.漫, k.前, 今文, k.三[0].文).重) 根 = (C.漫 ? 形のよけ : 字のよけ)(k.前, 今文, k.三[0].文); }
    if (根 == null) return; if (f && f.手 && !C.段.some(function (x) { return 同(x.親, s); })) { f.文 = 今文; f.根 = 根; if (C.実) delete C.実[s.段 + '/' + s.案]; } else C.今 = 手を残す(C, s, 今文, 根); C.始 = ずれ(C.後, 今文, C.始); C.後 = 今文;
  }
  // 行き先の文を作る。{文, 手: ぶつかって消える手直しを残す手続き}
  function 移る(C, 今文, 先) { 合わせ直す(C, 今文); var y = 運ぶ(C, C.今, 今文, 先), 元今 = C.今; return { 文: y.文, 重: y.重, 残す: function () { if (y.重) 手を残す(C, 元今, 今文, 運ぶ(C, 先, y.文, { 段: 元今.段, 案: -1 }).文); } }; }
  function 着いた(C, 先, 文) { C.今 = 先; C.始 = ずれ(C.後, 文, C.始); C.後 = 文; (C.実 = C.実 || {})[先.段 + '/' + 先.案] = 文; C.時 = Date.now(); }
  function 前の形(C) { return C.今.案 < 0 ? C.後 : 運ぶ(C, C.今, C.後, { 段: C.今.段, 案: -1 }).文; } // 今の案だけを外した形（直した所の印・前を見る）
  function つなぐ(C, k) { // 新しい段。頼む前に同じ所を自分で直していたら、その形も1つの案として残す
    if (C.段.length) { var p = k.親 = k.親 && C.段[k.親.段] && (k.親.案 < 0 || C.段[k.親.段].三[k.親.案]) ? k.親 : C.今, 元 = 文は(C, p), 手 = null; if (k.前 !== 元) { if (p.案 >= 0) { var y = 合わせる(C.漫, 元, k.前, 根は(C, p)); if (y.重) 手 = y.文; } else { var z = (C.漫 ? 形の残り : 字の残り)(元, k.前, k.三[0].文); if (z !== k.前) 手 = z; } if (手 != null) { var n = 手を残す(C, p, k.前, 手); if (同(C.今, p)) C.今 = n; k.親 = n; } } }
    else { k.親 = null; C.今 = { 段: 0, 案: -1 }; if (C.後 == null) C.後 = k.前; } C.段.push(k); return C.段.length - 1;
  }

  // ---- 歩み: 変えるたびの 差 を1列に。歩 = いま何番目までの形か。↶ のあとに別の直しをしても、先の分は消さずに列へ残す
  function 一つ差(甲, 乙) { var d = 差(甲, 乙); return { 始: d[0], 旧: 甲.slice(d[0], d[1]), 新: d[2] }; }
  function 進む(h, d) { return h.slice(0, d.始) + d.新 + h.slice(d.始 + d.旧.length); }
  function 戻る(h, d) { return h.slice(0, d.始) + d.旧 + h.slice(d.始 + d.新.length); }
  function 歩みを持たせる(p) {
    if (Array.isArray(p.歩み)) { p.歩 = Math.max(0, Math.min(p.歩み.length, +p.歩 || 0)); return p; } p.歩み = []; p.歩 = 0; var 前 = Array.isArray(p.前) ? p.前 : []; p.始め = (前[0] || {}).時 || Date.now();
    前.forEach(function (x, i) { var 後 = i + 1 < 前.length ? 前[i + 1].文 : p.文; if (typeof x.文 !== 'string' || x.文 === 後) return; p.歩み.push(Object.assign({ 時: x.時, わけ: String(x.わけ || '直し').replace(/(?:を替える|を直す|す|の)?前(?=（|$)/, '') }, 一つ差(x.文, 後))); }); p.歩 = p.歩み.length; delete p.前; return p; // 前の版の控え（丸ごと）から
  }
  function 歩む(p, 新, 訳, まとめる) {
    var a = p.歩み, 今 = Date.now(); if (新 === p.文) return;
    if (p.歩 < a.length) { var 先 = p.文; for (var i = p.歩; i < a.length; i++) 先 = 進む(先, a[i]); a.push(Object.assign({ 時: 今, わけ: (a.length - p.歩) + 'つ戻した' }, 一つ差(先, p.文))); p.歩 = a.length; }
    var 末 = a[p.歩 - 1]; if (まとめる && 末 && 末.ま === まとめる && 今 - 末.時 < 2500) { var 元 = 戻る(p.文, 末), d = 一つ差(元, 新); if (元 === 新) { a.pop(); p.歩--; } else Object.assign(末, d, { 時: 今 }); }
    else { a.push(Object.assign({ 時: 今, わけ: 訳 }, まとめる ? { ま: まとめる } : {}, 一つ差(p.文, 新))); p.歩 = a.length; }
    p.文 = 新; var 重 = 0, k = a.length; while (k > 0 && a.length - k < 300 && (重 += a[k - 1].旧.length + a[k - 1].新.length) < 3e6) k--; if (k > 0) { a.splice(0, k); p.歩 = Math.max(0, p.歩 - k); p.切れた = true; }
  }
  // ---- 3案くらべ: 同じ頼みに、向きのちがう3つを1通で。返事を《案n》で分ける
  function 三つか(t) {
    t = String(t || ''); if (/(1つ|１つ|一つ|ひとつ|1案|１案)(だけ|で(いい|よい|お願い|OK|おけ|十分)|にして)|案は(いらない|要らない|なし)/.test(t)) return false; if (/([3３三]|みっ)(つ|案|パターン|種類)|いくつか|案を(出|見|くらべ)|ほかの案|別の案/.test(t)) return true;
    return !(/誤字|脱字|(字|漢字|言葉)(が|の)(まちが|間違)|「[^」]+」(を|は).{0,12}「[^」]+」|「[^」]+」(に|へ)(して|変え|替え|直し|かえ)|(\d|[０-９])+ ?(px|％|%|倍)|動かない|うごかない|止まる|止まって|効かない|きかない|押せない|はみ出|ずれて|切れて|重なって|こわれ|壊れ/.test(t) || /(消して|けして|削除して|外して|はずして|戻して|もどして|入れかえて|複製して|コピーして)(ほしい|くれる|ください)?[。！!？? ]*$/.test(t));
  }
  function 案に分ける(t) { var a = String(t || '').split(/《案\s*([1-3１-３])》/), 出 = []; for (var i = 1; i < a.length; i += 2) if (a[i + 1].trim()) 出.push(a[i + 1].trim()); return 出.slice(0, 3); }
  // ---- しまう形: 長い文は 前の形との差だけ
  function 差(甲, 乙) { var i = 0, m = 甲.length, n = 乙.length, 小 = Math.min(m, n); while (i < 小 && 甲.charCodeAt(i) === 乙.charCodeAt(i)) i++; while (m > i && n > i && 甲.charCodeAt(m - 1) === 乙.charCodeAt(n - 1)) { m--; n--; } return [i, m, 乙.slice(i, n)]; }
  function 戻(甲, d) { return 甲.slice(0, d[0]) + d[2] + 甲.slice(d[1]); }
  function 除く(o, 名々) { var 出 = {}; Object.keys(o).forEach(function (k) { if (名々.indexOf(k) < 0) 出[k] = o[k]; }); return 出; }
  function 詰める(C) { var 元 = C.段[0].前; return Object.assign(除く(C, ['段', '後', '実', '札', '見た']), { 元: 元, 後: 差(元, C.後), 段: C.段.map(function (k) { return Object.assign(除く(k, ['前', '三']), { 前: 差(k.親 ? 文は(C, k.親) : 元, k.前), 三: k.三.map(function (f) { return Object.assign(除く(f, ['文', '根']), { 文: 差(k.前, f.文) }, f.根 != null ? { 根: 差(k.前, f.根) } : {}); }) }); }) }); }
  function 広げる(S) { var C = Object.assign(除く(S, ['元', '段', '後']), { 段: [], 後: 戻(S.元, S.後) }); S.段.forEach(function (k) { var 前 = 戻(k.親 ? 文は(C, k.親) : S.元, k.前); C.段.push(Object.assign(除く(k, []), { 前: 前, 三: k.三.map(function (f) { return Object.assign(除く(f, []), { 文: 戻(前, f.文) }, f.根 ? { 根: 戻(前, f.根) } : {}); }) })); }); return C; }

  // ---- 係: 開いている品の鎖をまとめて持つ。端末の奥に覚えて、開き直しても残る
  function 係(蔵) {
    var 列 = [], 鍵 = '', 待 = null;
    var 口 = {
      開く: function (k) { if (鍵 === k && !待) return Promise.resolve(列); 鍵 = k; 列 = []; var この = 待 = Promise.resolve(蔵.奥を読む('鎖/' + k)).catch(function () { return null; }).then(function (a) { if (待 !== この) return 列; 待 = null; 列 = (Array.isArray(a) ? a : []).map(function (S) { try { return 広げる(S); } catch (e) { return null; } }).filter(Boolean).concat(列); return 列; }); return この; },
      済: function (k) { return 鍵 === k && !待; }, 列: function () { return 列; }, 探す: function (id) { return 列.filter(function (C) { return C.id === id; })[0] || null; },
      段を: function (rid) { var 出 = null; 列.forEach(function (C) { C.段.forEach(function (k, i) { if (k.id === rid) 出 = { 鎖: C, 段: k, 番: i }; }); }); return 出; },
      足す: function (C) { 列.push(C); if (列.length > 12) 列.splice(0, 列.length - 12); return C; },
      覚える: function () { if (!鍵 || 待) return; try { Promise.resolve(蔵.奥へ('鎖/' + 鍵, 列.filter(function (C) { return C.段.length; }).map(詰める))).catch(function () { }); } catch (e) { } }
    }; return 口;
  }
  var 出 = { 差々: 差々, 合わせる: 合わせる, ずれ: ずれ, 同: 同, 文は: 文は, 形は: 形は, 移る: 移る, 着いた: 着いた, 前の形: 前の形, つなぐ: つなぐ, 合わせ直す: 合わせ直す, 詰める: 詰める, 広げる: 広げる, 係: 係, 進む: 進む, 戻る: 戻る, 歩む: 歩む, 歩みを持たせる: 歩みを持たせる, 三つか: 三つか, 案に分ける: 案に分ける };
  return 出;
});
// ==== ここまで ====
})(typeof window === 'object' ? window : this);
