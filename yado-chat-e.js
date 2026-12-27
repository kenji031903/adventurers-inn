// チャットの絵の棚（門の /_chate）2026-12-26 セツナ。けんじ「俺が送った画像も残るようにしたい」「チャット画面、画像とかの読み込みちょっと早くしたい」
// ・置く物は2つだけ: ①けんじがチャットで送った絵の「表示用」（小さい絵と、押した時の中くらいの絵）②返事に付いた絵の小さい絵（端末が1回読んだ時に作って置く）
//   話す係へ届ける絵（荷の上げ口 → ドライブ）は今までどおり。ここは 画面に出すための控えだけ
// ・置き場は Cloudflare の倉（Durable Object・無料の分）の別の部屋 'チャットの絵の倉'。本人確認（Access）を通った人だけが置けて読める（合鍵は入れない）。リポジトリにも公開の頁にも置かない
// ・量の決まり: 小さい絵 1枚 60KB まで・中くらいの絵 1枚 380KB まで。全部で 3,000行・300MB まで。越えたら 中くらいの絵の古い方から消す（小さい絵は残る）。120日たった物も消す
//   （1枚送ると 2行・およそ 0.2MB。1日10枚で 1か月 約60MB。無料の倉は アカウントで 5GB）
// ・中身は base64 の字のまま置いて、そのまま返す（門の1回は計算が10ミリ秒までなので、門では絵を作り直さない・数えない）
// ・書く行は 1枚につき 小1・大1（もう有る物は書かない）。読むのは 鍵で引くだけ。片づけ（量を数える）は 置く時に、起きてから1回だけ
//   POST { 置く: [{ 鍵, 種: '小'|'大', 型, b64 }] }        → { 受けた: [鍵|種], 断った: [{ 鍵, 種, わけ }] }
//   POST { 読む: [鍵…（24まで）], 種: '小' }                → { 絵: { 鍵: 'data:image/…;base64,…' }, 残り?: [鍵…] }（無い鍵は入らない。残り = 返事が大きくなるので 今回は見なかった鍵）
//   POST { 読む: [鍵], 種: '大' }                           → 同じ形（1枚だけ）
// ・12-27 ③パソコンの話す係が返事に付けた絵の「元の絵」（種 '元'）: 作ったばかりの絵は ドライブへ上がるのに数分〜数十分かかるので、パソコンの見張りが 合鍵で ここへ直に置く（置くだけ。読めない）。
//   1枚 3.15MB まで。45万バイト（60万字）ずつの切れ（7つまで）で置く。7日たったら消す（そのころには ドライブから読める）。いっぱいの時は 元の絵の古い方から先に消す
//   POST { 置く: [{ 鍵, 種: '元', 型, b64, 番: 0〜, 全部: 1〜7 }]（1回に1つ）} → 同じ形（受けた は 鍵|元番）
// ・12-27 ④けんじが送った絵を パソコンの見張りが 合鍵で読む（②の「中くらいの絵」・鍵 k… だけ・2日のうち・1枚ずつ）。ドライブの同期を待たずに 話す係に見えるように
//   POST { 読む: [鍵], 種: '元', 番: 0〜 }                   → { 切れ: 'base64…', 型, 全部 } か { 無: true }
export const 小の上 = 60000, 大の上 = 380000, 行の上 = 3000, 量の上 = 300e6, 置く日 = 120 * 864e5, 一度に = 24, 返す字の上 = 1500000;
export const 鍵の形 = /^[0-9a-z]{12}\.(png|jpe?g|gif|webp)$/;
export const 送った鍵の形 = /^k[0-9a-z]{11}\.(png|jpe?g|webp)$/, 合鍵で読める日 = 2 * 864e5;
export const 切れの上 = 600000, 切れの数 = 7, 元の日 = 7 * 864e5;
const 型の形 = /^image\/(png|jpeg|gif|webp)$/, b64の形 = /^[A-Za-z0-9+/]+={0,2}$/;
const 字の上 = 種 => Math.ceil((種 === '小' ? 小の上 : 大の上) / 3) * 4;

// ---------- 倉の中（Durable Object）。sql は宿の倉と同じ 数えつきの物。'チャットの絵の倉' だけで使う
export function チャットの絵の帳(sql, d, 覚え) {
  const 今 = d.今 || Date.now();
  if (!覚え.表) {
    sql.exec('CREATE TABLE IF NOT EXISTS chat_e (k TEXT, shu TEXT, kata TEXT, body TEXT, n INTEGER, t INTEGER, PRIMARY KEY (k, shu)) WITHOUT ROWID');
    sql.exec('CREATE INDEX IF NOT EXISTS chat_e_t ON chat_e (t)');
    sql.exec('SELECT k FROM chat_e LIMIT 1').toArray(); 覚え.表 = true; // 書けない日は 表を作る文が黙って通りすぎるので、本当にあるかを読んで確かめる
  }
  if (d.する === '元を読む') {
    const r = sql.exec('SELECT kata, body FROM chat_e WHERE k = ? AND shu = ?', d.鍵, '元' + d.番).toArray()[0]; if (!r) return { 無: true };
    const i = r.kata.lastIndexOf('|'); return { 切れ: r.body, 型: r.kata.slice(0, i), 全部: +r.kata.slice(i + 1) || 1 };
  }
  if (d.する === '読む') {
    const 出 = {}, 残り = []; let 量 = 0;
    for (let i = 0; i < d.鍵々.length; i++) {
      const k = d.鍵々[i], r = sql.exec('SELECT kata, body FROM chat_e WHERE k = ? AND shu = ? AND t >= ?', k, d.種, d.日 ? 今 - d.日 : 0).toArray()[0]; if (!r) continue;
      if (量 + r.body.length > 返す字の上 && 量) { 残り.push(...d.鍵々.slice(i)); break; } // 1回の返事が大きくなりすぎないように。残りは画面がもう1回聞く
      量 += r.body.length; 出[k] = 'data:' + r.kata + ';base64,' + r.body;
    }
    return 残り.length ? { 絵: 出, 残り } : { 絵: 出 };
  }
  if (d.する === '置く') {
    const 受けた = [], 断った = [];
    if (!覚え.量) { // 起きてから1回だけ: 古い物を消して、今の量を数える
      sql.exec('DELETE FROM chat_e WHERE t < ?', 今 - 置く日);
      sql.exec("DELETE FROM chat_e WHERE shu >= '元' AND shu < '元~' AND t < ?", 今 - 元の日);
      const s = sql.exec('SELECT COUNT(*) AS c, COALESCE(SUM(n), 0) AS n FROM chat_e').one(); 覚え.量 = { 行: s.c, 字: s.n };
    }
    for (const x of d.物) {
      if (sql.exec('SELECT 1 AS a FROM chat_e WHERE k = ? AND shu = ?', x.鍵, x.種).toArray().length) { 受けた.push(x.鍵 + '|' + x.種); continue; } // もう有る（同じ鍵は同じ絵）。書かない
      // いっぱいの時は 中くらいの絵の古い方から 20枚ずつ空ける。小さい絵しか無くなってもまだいっぱいなら、小さい絵の古い方から
      for (let 回 = 0; 回 < 4 && (覚え.量.行 + 1 > 行の上 || 覚え.量.字 + x.b64.length > 量の上); 回++) {
        let 古 = sql.exec("SELECT k, shu, n FROM chat_e WHERE shu >= '元' AND shu < '元~' ORDER BY t ASC LIMIT 20").toArray();
        if (!古.length) 古 = sql.exec("SELECT k, shu, n FROM chat_e WHERE shu = '大' ORDER BY t ASC LIMIT 20").toArray();
        if (!古.length) 古 = sql.exec('SELECT k, shu, n FROM chat_e ORDER BY t ASC LIMIT 20').toArray();
        if (!古.length) break;
        for (const o of 古) { sql.exec('DELETE FROM chat_e WHERE k = ? AND shu = ?', o.k, o.shu); 覚え.量.行--; 覚え.量.字 -= o.n; }
      }
      if (覚え.量.行 + 1 > 行の上 || 覚え.量.字 + x.b64.length > 量の上) { 断った.push({ 鍵: x.鍵, 種: x.種, わけ: 'いっぱい' }); continue; }
      sql.exec('INSERT OR IGNORE INTO chat_e (k, shu, kata, body, n, t) VALUES (?, ?, ?, ?, ?, ?)', x.鍵, x.種, x.全部 ? x.型 + '|' + x.全部 : x.型, x.b64, x.b64.length, 今);
      覚え.量.行++; 覚え.量.字 += x.b64.length; 受けた.push(x.鍵 + '|' + x.種);
    }
    return { 受けた, 断った };
  }
  if (d.する === '数') { const s = sql.exec('SELECT COUNT(*) AS c, COALESCE(SUM(n), 0) AS n FROM chat_e').one(); return { 行: s.c, 字: s.n }; }
  return null;
}

// ---------- 門の口。倉 = 'チャットの絵の倉' の口（chat_e を持つ）。形を確かめるだけで、絵の中身にはさわらない
export async function チャットの絵の口(d, 倉, 誰) {
  if (!d || typeof d !== 'object') return { 番号: 400, 本体: { わけ: '形がちがう' } };
  const 合鍵 = 誰 === '合鍵'; // パソコンの見張り: 元の絵を置く・けんじが送った絵を1枚ずつ読む だけ（ほかの種は置けない）
  if (合鍵 && Array.isArray(d.読む)) { // 12-27 けんじが送った絵を パソコンへ直に: 送った絵の鍵（k…）の 中くらいの絵だけ・2日のうちに置いた分だけ・1回に1枚
    const k = String(d.読む[0] || ''); if (d.種 !== '大' || d.読む.length !== 1 || !送った鍵の形.test(k)) return { 番号: 403, 本体: { わけ: '合鍵では読めない' } };
    return { 番号: 200, 本体: await 倉.chat_e({ する: '読む', 鍵々: [k], 種: '大', 日: 合鍵で読める日 }) };
  }
  if (合鍵 && !(Array.isArray(d.置く) && d.置く.length && d.置く.every(x => x && x.種 === '元'))) return { 番号: 403, 本体: { わけ: '合鍵はここに入れない' } };
  if (Array.isArray(d.読む) && d.種 === '元') {
    const 鍵 = String(d.読む[0] || ''), 番 = d.番 | 0; if (!鍵の形.test(鍵) || 番 < 0 || 番 >= 切れの数) return { 番号: 200, 本体: { 無: true } };
    return { 番号: 200, 本体: await 倉.chat_e({ する: '元を読む', 鍵, 番 }) };
  }
  if (Array.isArray(d.読む)) {
    const 種 = d.種 === '大' ? '大' : '小', 鍵々 = [...new Set(d.読む.map(String).filter(k => 鍵の形.test(k)))].slice(0, 種 === '大' ? 1 : 一度に);
    if (!鍵々.length) return { 番号: 200, 本体: { 絵: {} } };
    return { 番号: 200, 本体: await 倉.chat_e({ する: '読む', 鍵々, 種 }) };
  }
  if (Array.isArray(d.置く)) {
    const 物 = [], 断った = [];
    for (const x of d.置く.slice(0, 8)) {
      const 鍵 = String(x && x.鍵 || ''), 種 = x && x.種 === '大' ? '大' : x && x.種 === '小' ? '小' : '', 型 = String(x && x.型 || ''), b64 = x && typeof x.b64 === 'string' ? x.b64 : '';
      if (x && x.種 === '元') { // 元の絵の切れ: 最後の切れのほかは ちょうど 60万字
        const 番 = x.番 | 0, 全部 = x.全部 | 0; if (!鍵の形.test(鍵) || 物.length >= 1) continue; // 1回に1切れ（門の1回の計算を軽く）
        const 良い = 型の形.test(型) && 全部 >= 1 && 全部 <= 切れの数 && 番 >= 0 && 番 < 全部 && b64 && b64.length % 4 === 0 && b64.length <= 切れの上 && (番 === 全部 - 1 || b64.length === 切れの上) && b64の形.test(b64);
        if (!良い) { 断った.push({ 鍵, 種: '元' + 番, わけ: b64.length > 切れの上 ? '大きすぎる' : '形がちがう' }); continue; }
        物.push({ 鍵, 種: '元' + 番, 型, b64, 全部 }); continue;
      }
      if (!鍵の形.test(鍵) || !種) continue;
      if (!型の形.test(型) || !b64 || b64.length % 4 || b64.length > 字の上(種) || !b64の形.test(b64)) { 断った.push({ 鍵, 種, わけ: b64.length > 字の上(種) ? '大きすぎる' : '形がちがう' }); continue; }
      物.push({ 鍵, 種, 型, b64 });
    }
    if (!物.length) return { 番号: 200, 本体: { 受けた: [], 断った } };
    const r = await 倉.chat_e({ する: '置く', 物 });
    return { 番号: 200, 本体: { 受けた: r.受けた, 断った: 断った.concat(r.断った) } };
  }
  return { 番号: 400, 本体: { わけ: '何をするかがない' } };
}
