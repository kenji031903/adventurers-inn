#!/usr/bin/env node
// 作業場の預かり（その場で作りきれなかった直し）を、係が受けて返す道具（12-27 セツナ）。AIは使わない。ページをまるごと読み書きするのは手もとの1枚だけ
//   node 預かり.js 棚 "<保管庫の場所>"        初めの1回だけ（資料室/作業場 がある所）。保管庫の中で打てば いらない
//   node 預かり.js 一覧                       まだの預かり・たまっているコツ
//   node 預かり.js 始める <id>                作業場に「今やってる」と出る。骨組みの要点・ひなたの見分け・返し方が出る
//   node 預かり.js できた <id> --頁 <直したページ> --ひとこと "…" --コツ "題｜わけ → 避け方｜名札・名札"   （コツが無ければ --コツ 無し）
//        … 直した所だけの紙を作って棚に置く。作業場の同じ所に「前を見る・戻す・これでいく」で届く。ページに入れるのは けんじの画面なので、元の .md は書きかえない
//   node 預かり.js できた <id> --ひとこと "…" --コツ …     ページでない物（絵だけ・別の道で入れた物）
//   node 預かり.js 始める|できた|相談 "<番｜部屋｜子｜頁>" --ひとこと "…"   作業場でない画面（チャット・雑談・確認モード…）からの預かり。札は手紙のまま写す。頼んだ画面に出る。相談 = 大きい開発だったので セツナへ回す
//   node 預かり.js やめる <id>                順番待ちへ戻す
//   node 預かり.js コツ <鍵> いらない｜戻した   作業場で拾ったコツを片づける
//   node 預かり.js 要点                       骨組みの帳から 作業場が読む「骨組みの要点.md」を作り直す（始め・始める・できた でも 自動で）
// ・始める から できた までに 計画の棚に増えた絵・変わった絵は、できた が 作品箱/イラスト/作業場の絵 にも写す（宿の「イラスト」の棚は そこしか見ない）
// ・書く紙は3つだけ: 預かりの進み.md（宿は読むだけ）・直し_<品>_<id>.md・骨組みの要点.md。帳.md は宿の物なので 触らない。できた は ほかに、宿のお知らせの箱へ1つ置く（押すと その直しが開く）
// ・頼む欄に貼った絵（img/oki-…）は 棚では字の分け紙になっているので、始める が手もとに絵へ戻して その場所を出す
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), { spawnSync } = require('child_process'), crypto = require('crypto');
const 塊 = path.join(__dirname, '..', 'chat-koe', '塊'), 芯 = require(path.join(塊, '作業場の芯.js')), 直 = require(path.join(塊, '文書の直し.js')), 預 = require(path.join(塊, '作業場の預かり.js'));
const 決 = (k, v) => { const r = spawnSync('git', ['config', '--global'].concat(v == null ? ['--get', k] : [k, v]), { encoding: 'utf8' }); return r.status === 0 ? String(r.stdout || '').trim() : ''; };
const 止 = (t) => { console.error('✕ ' + t); process.exit(1); }, 読 = (f) => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n'), 中 = path.join('資料室', '作業場');
const 下仕事 = /^(出す|無料の枠|門と鍵|保存|つながり|外と話す|試し|時計|読みこみ|知らせ|個人の情報)$/; // ページ1枚の直しには いらない名札だけの行は 載せない

function 棚の所(静か) {
  let d = process.env.YADO_TANA || ''; if (!d) for (let c = process.cwd(); ; c = path.dirname(c)) { if (fs.existsSync(path.join(c, 中))) { d = c; if (決('yado.hokanko') !== c) 決('yado.hokanko', c); break; } if (path.dirname(c) === c) break; }
  d = d || 決('yado.hokanko'); const 場 = d && path.join(d, 中); if (場 && fs.existsSync(場)) return 場; if (静か) return ''; 止('保管庫の場所が分からない。1回だけ: node 預かり.js 棚 "<資料室 がある所>"（保管庫の中で この道具を打っても 覚える）');
}
function 骨組みの所() { return [process.env.YADO_HONEGUMI, 決('honegumi.basho'), path.join(__dirname, '..', '..', 'honegumi')].find((p) => p && fs.existsSync(path.join(p, 'shin', '帳.js'))) || ''; }
const 帳の行 = () => { const 所 = 骨組みの所(); if (!所) return []; const C = require(path.join(所, 'shin', '帳.js')); return ['web', 'manga'].flatMap((k) => C.行を読む(k).行.filter((r) => r.名札.some((t) => !下仕事.test(t))).map((r) => ({ 棚: k, 種: r.種, 題: r.題, 文: r.文.replace(/。?今: .*$/, '') }))); };
function 要点を作る() { const 行 = 帳の行(); if (!行.length) return ''; return '# 骨組みの要点\n\n骨組みの帳から 機械が作る紙（sagyouba-no-dougu/預かり.js）。手で直さない。宿の作業場が、作る・足す・形を変える頼みの手紙に 合う行だけを3つまで付ける。\n\n```json\n{"行":[\n' + 行.map((x) => JSON.stringify(x)).join(',\n') + '\n]}\n```\n'; }
function 要点を置く(場) { const 文 = 要点を作る(), f = path.join(場, 預.要点の名); if (!文 || (fs.existsSync(f) && 読(f) === 文)) return false; fs.writeFileSync(f, 文); return true; }

const 計画々 = (場) => fs.readdirSync(場, { withFileTypes: true }).filter((e) => e.isDirectory() && fs.existsSync(path.join(場, e.name, '帳.md'))).map((e) => e.name);
const 進み = (場, 計) => { const f = path.join(場, 計, 預.進みの名); return fs.existsSync(f) ? 預.進みを読む(読(f)) : {}; };
function 進みを書く(場, 計, 鍵, 値) { const p = 進み(場, 計); p[鍵] = Object.assign({ 鍵 }, 値, { 時: Date.now() }); for (const k of Object.keys(p)) if (Date.now() - p[k].時 > 30 * 864e5) delete p[k]; fs.writeFileSync(path.join(場, 計, 預.進みの名), '# 預かりの進み\n\n係の道具（sagyouba-no-dougu/預かり.js）が書く。宿の作業場は読むだけ。\n\n```jsonl\n' + Object.keys(p).sort().map((k) => JSON.stringify(p[k])).join('\n') + '\n```\n'); }
function 品々(場, 計) { return fs.readdirSync(path.join(場, 計)).filter((n) => /^品_.*\.md$/.test(n)).flatMap((n) => 芯.札を読む(読(path.join(場, 計, n)))); }
// Drive は同じ名の紙を2枚持てて、パソコンには 帳（2）.md で見える（12-28 預かりが見えなかった）。全部読んで、鍵ごとに新しい行を採る
function 帳を合わせる(場, 計) { const o = {}; for (const n of fs.readdirSync(path.join(場, 計)).filter((n) => /^帳(\s*[（(]\d+[）)])?\.md$/.test(n))) { const a = 芯.帳を読む(読(path.join(場, 計, n))); for (const k of Object.keys(a)) if (!o[k] || (a[k].時 || 0) > (o[k].時 || 0)) o[k] = a[k]; } return o; }
function 全部(場) { return 計画々(場).flatMap((計) => { const 帳 = 帳を合わせる(場, 計), 進 = 進み(場, 計), 品 = 品々(場, 計); return Object.keys(帳).filter((k) => /^(預|コツ)\//.test(k) && !帳[k].消).map((k) => { const a = k.split('/'), id = a.pop(), 品id = a[0] === '預' ? a.slice(1).join('/') : 帳[k].品; return { 計, 鍵: k, id, 種: a[0], x: 帳[k], 品id, 品: 品.find((y) => y.id === 品id) || { id: 品id, 名: 品id }, 進: 進[a[0] === '預' ? id : k] }; }); }); }
const 探す = (場, id) => 全部(場).find((y) => y.種 === '預' && y.id === id) || 止('その預かりは無い: ' + id + '（node 預かり.js 一覧。けんじが ✕ で やめたかもしれない）');
const 手もと = (id) => path.join(os.tmpdir(), 'yado-azukari', id);
const 今の頁 = (場, y) => { if (!y.品.本) return null; const h = 芯.ほどく(読(path.join(場, y.計, y.品.本))); return h ? h.中 : null; };
// 足すだけの直しは、すぐ前の1行だけを目印にする（すぐ後ろを けんじが直していても入るように）
function 縮める(x, 元, 今) { const A = 直.行々(x.元), B = 直.行々(x.新), 一つ = (文, t) => !!t.trim() && 文.indexOf(t) >= 0 && 文.indexOf(t) === 文.lastIndexOf(t); while (A.length > 1 && B.length > 1 && A[A.length - 1] === B[B.length - 1]) { const t = A.slice(0, -1).join(''); if (!一つ(元, t) || !一つ(今, t)) break; A.pop(); B.pop(); } return { 元: A.join(''), 新: B.join('') }; }
// 計画の棚の絵ぜんぶ（道 → 大きさと時刻）。始める で控えて、できた で増えた分・変わった分だけ見つける
const 絵の名か = /\.(png|jpe?g|webp|gif|avif)$/i;
function 絵々(所, 下) { const o = {}; for (const e of fs.readdirSync(path.join(所, 下 || ''), { withFileTypes: true })) { const p = path.join(下 || '', e.name); if (e.isDirectory()) Object.assign(o, 絵々(所, p)); else if (絵の名か.test(e.name)) { const s = fs.statSync(path.join(所, p)); o[p] = s.size + '/' + Math.round(s.mtimeMs); } } return o; }
function 棚にも写す(場, y) {
  const 控 = path.join(手もと(y.id), '絵の控え.json'); if (!fs.existsSync(控)) return []; const 前 = JSON.parse(読(控)), 所 = path.join(場, y.計), 今 = 絵々(所), 増 = Object.keys(今).filter((p) => 前[p] !== 今[p]); if (!増.length) return [];
  const 棚 = path.join(場, '..', '..', '..', '作品箱', 'イラスト'); if (!fs.existsSync(棚)) return ['⚠ 作品箱/イラスト が見つからない。増えた絵 ' + 増.length + '枚は イラストの棚に出ない: ' + 増.join('・')];
  const 先 = path.join(棚, '作業場の絵'); fs.mkdirSync(先, { recursive: true }); let 写 = 0;
  for (const p of 増) { const 中身 = fs.readFileSync(path.join(所, p)), e = path.parse(p); for (let n = 1; ; n++) { const f = path.join(先, e.name + (n > 1 ? '_' + n : '') + e.ext); if (!fs.existsSync(f)) { fs.writeFileSync(f, 中身); 写++; break; } if (fs.readFileSync(f).equals(中身)) break; } } // 同じ名で中身がちがえば _2。前の絵は上書きしない
  return 写 ? ['🖼 増えた絵 ' + 写 + '枚を 作品箱/イラスト/作業場の絵 にも写した（宿のイラストの棚に出る）'] : [];
}
const 残りのコツ = (場) => 全部(場).filter((y) => y.種 === 'コツ' && !y.進);

function 一覧(場) {
  const a = 全部(場), z = a.filter((y) => y.種 === '預'), k = 残りのコツ(場); console.log(z.length ? '預かり（' + z.length + '）:' : '預かりは無い');
  for (const y of z) { const s = 預.様子(y.x, y.進, '', Date.now()); console.log('  ' + s.絵 + ' ' + y.id + ' ' + y.品.名 + '｜' + s.字 + '｜' + y.x.言.replace(/\n/g, ' ').slice(0, 60)); }
  if (k.length) { console.log('\n作業場で拾ったコツ（' + k.length + '。ほかでも使える物だけ 骨組みの置き場で 戻す → 出す。済んだら コツ <鍵> 戻した／いらない）:'); for (const y of k) console.log('  ' + y.id + '｜' + y.x.題 + '｜' + y.x.文); }
}
// 頼む欄に貼った絵: 棚には 絵_oki-<印>-<枚数>_<番>.md（中は字にした絵）で届く。全部そろっていれば 手もとに絵で書き出す
function 置いた絵(場, y, d, 道) {
  const p = path.join(場, '..', '..', 道), m = /(oki-[^\/]*-(\d+))\.webp$/.exec(道); if (!m || fs.existsSync(p)) return p; let 字 = '';
  for (let i = 1; i <= +m[2]; i++) { const f = path.join(場, y.計, '絵_' + m[1] + '_' + i + '.md'), a = fs.existsSync(f) && /```\n([A-Za-z0-9+\/=\s]+?)\n```/.exec(読(f)); if (!a) return p; 字 += a[1].replace(/\s/g, ''); }
  const o = path.join(d, m[1] + '.webp'); fs.writeFileSync(o, Buffer.from(字, 'base64')); return o;
}
// できた事を 宿のお知らせに1つ出す（箱の場所は 保管庫の台帳から。宿の画面は頭の【作業場 計画｜品｜頼み】を見て、押すとその直しを開く）
function 知らせる(場, y, id, ひと, だれ) { 知らせを置く(場, だれ, '【作業場 ' + y.計 + '｜' + y.品id + '｜' + id + '】「' + (y.品 ? y.品.名 : y.品id) + '」の直しができたよ。' + ひと); }
function 知らせを置く(場, だれ, 文) {
  const 倉 = path.join(場, '..', '..'), 今 = Date.now(), 帳 = JSON.parse(読(path.join(倉, '土台', '台帳.json'))), 所 = path.join(倉, (帳.場所 || 帳)['loc-本館の箱'].道); if (!fs.existsSync(所)) throw new Error('箱が無い');
  const 名 = new Date(今 + 9 * 3600e3).toISOString().slice(0, 19).replace(/-|:/g, '').replace('T', '-') + '-' + crypto.randomBytes(2).toString('hex'); fs.mkdirSync(path.join(所, '知らせ'), { recursive: true });
  fs.writeFileSync(path.join(所, '知らせ', '知らせ_' + 名 + '.json'), JSON.stringify({ 形: '知らせ1', id: 名, だれ, 文, 時刻ms: 今 }), { flag: 'wx' });
}
function 始める(場, id) {
  const y = 探す(場, id), 所 = 骨組みの所(); if (所) spawnSync('git', ['pull', '-q', '--ff-only'], { cwd: 所, timeout: 20000 }); 要点を置く(場); 進みを書く(場, y.計, id, { 状: '今' });
  const 頁 = 今の頁(場, y), d = 手もと(id), 直す = path.join(d, '直す.html'); fs.mkdirSync(d, { recursive: true }); if (!fs.existsSync(path.join(d, '絵の控え.json'))) fs.writeFileSync(path.join(d, '絵の控え.json'), JSON.stringify(絵々(path.join(場, y.計)))); if (頁 != null) { if (!fs.existsSync(直す) || 読(直す) === 読(path.join(d, '元.html'))) { fs.writeFileSync(path.join(d, '元.html'), 頁); fs.writeFileSync(直す, 頁); } else console.log('・前の書きかけが残っている（そのまま続ける）'); }
  console.log('🔨 作業場に「今やってる」と出した\n\n品: ' + y.計 + ' ／ ' + y.品.名 + (y.x.項名 ? ' の「' + y.x.項名 + '」' : '') + '\nけんじの言葉: ' + y.x.言 + (y.x.見 ? '\n押した所: ' + y.x.見 : '') + (y.x.返 ? '\nその場の返事: ' + y.x.返 : ''));
  const 絵所 = [...y.x.言.matchAll(/!\[[^\]\n]*\]\(((?:[^()\n]|\([^()\n]*\))+)\)/g)].map((m) => 置いた絵(場, y, d, m[1])); if (絵所.length) console.log('\n■ けんじが指した絵（見るだけなら縮めて開く。作り直す元にする時は この元の絵を使う）\n' + 絵所.map((p) => '  ' + (fs.existsSync(p) ? p : '⚠ 見つからない（同期を待つか、けんじに聞く）: ' + p)).join('\n'));
  const 合 = 預.要点を選ぶ(帳の行(), y.x.言, /^漫-/.test(y.品id) ? 'manga' : 'web', 5); console.log('\n■ 骨組み: ' + (所 ? (合.length ? '合いそうな行（合わなければ読みとばす）\n' + 合.map((r) => '  ・' + r.種 + '｜' + r.題 + ' … ' + r.文).join('\n') : '帳に合う行は無かった。引き直さなくてよい') : '置き場 honegumi が見つからない（git config --global honegumi.basho）'));
  const 案 = 預.案の仕事(y.x.言); console.log('\n■ ひなた: ' + (案 ? '「' + 案 + '」の分は 案をたくさん出す仕事。先に骨組みの置き場で node dasu.js ひなた（紙なし）の見分けを通す。ページの字は渡さず、ほしい雰囲気と数だけ渡す。選ぶのと仕上げは自分で' : '機械が見た限り、案出しや下書きの分は無い'));
  if (頁 != null) console.log('\n■ 直す: この1枚だけを直す（棚の .md は書きかえない）\n  ' + 直す + '\n  決まり: ' + (芯.塊々(頁, 芯.読む(頁)).length ? '塊（data-塊）の中だけで済ませる。形は :where([data-塊="名"]) の下・動きは 根 と $。' : '') + 'スマホの幅で はみ出さない・本文14px以上・よその読みこみを足さない・本名や勤め先は書かない\n  絵を足す時は 棚の ' + path.join(y.計, (y.品.絵棚 || ['絵'])[0], 'img') + ' に新しい名で置く（同じ名で上書きすると 前の絵が出ることがある）。イラストの棚へは できた が写すので、手で写さなくてよい\n  今の形とずれた時は できた が止めて教える');
  else console.log('\n■ この品はページでない。いつもの道で直してから、下の できた で知らせる');
  console.log('\n■ 終わったら（ほかの頁でも使える技か穴があれば コツ に。無ければ 無し）\n  node sagyouba-no-dougu/預かり.js できた ' + id + (頁 != null ? ' --頁 "' + 直す + '"' : '') + ' --ひとこと "何をどう変えたか" --コツ "題｜何が起きたか・わけ → どう避けるか｜名札"');
  const n = 残りのコツ(場).length; if (n) console.log('\n・作業場で拾ったコツが ' + n + 'つ たまっている（一覧 で見る。急がない）');
}
function できた(場, id, o) {
  const y = 探す(場, id), 済 = []; if (!o['--ひとこと']) 止('--ひとこと "何をどう変えたか" を付ける（けんじの画面に出る）'); if (!o['--コツ']) 止('--コツ が無い。ほかでも使える事があれば "題｜わけ → 避け方｜名札"、無ければ --コツ 無し');
  const ひと = o['--ひとこと'].replace(/\s*\n\s*/g, ' ').slice(0, 120); let コツ = null;
  if (o['--コツ'] !== '無し') { const [題, 文, 名札] = o['--コツ'].split(/[｜|]/).map((s) => s.trim()); if (!題 || !/→/.test(文 || '') || !名札) 止('コツの形は "題｜何が起きたか・わけ → どう避けるか｜名札"（名札は 骨組みの 戻す と同じ）'); コツ = { 題, 文, 名札 }; }
  const 今 = 今の頁(場, y);
  if (o['--頁']) {
    if (今 == null) 止('この品にはページが無い。--頁 を外す'); const t = 読(o['--頁']), h = /\.md$/i.test(o['--頁']) ? 芯.ほどく(t) : { 中: t }; if (!h) 止('.md の中に ページの囲み（5つの `）が無い');
    const 元f = path.join(手もと(id), '元.html'), 元 = fs.existsSync(元f) ? 読(元f) : 今, 新 = h.中, 差 = 直.差(元, 新).map((x) => 縮める(x, 元, 今)); if (!差.length) 止('ページが 始めた時と同じ。直した物を渡しているか見る');
    const r = 直.当てる(今, 差, { 厳しく: true }), 落 = r.結果.filter((x) => !x.ok); if (落.length) 止('始めたあとに けんじが同じ所を直していて、' + 落.length + 'か所が今の形に合わない。やり直し: ' + path.dirname(元f) + ' の 直す.html を別の所へ写し、始める ' + id + ' をもう一度 → 今の形に直しを入れ直す\n  合わない所の頭: ' + String(落[0].元).trim().slice(0, 80));
    if (差.some((x) => /《(元|新|おわり|直し)》/.test(x.元 + x.新))) 止('ページの字に 《元》《新》 などの印が入っていて、紙にできない');
    const 紙 = '品: ' + y.品id + '\nだれ: ' + (o['--だれ'] || y.x.子 || '愛莉') + '\n頼み: ' + id + '\nひとこと: ' + ひと + '\n\n《直し》\n' + 差.map((x) => '《元》\n' + x.元.replace(/\n$/, '') + '\n《新》\n' + x.新.replace(/\n$/, '')).join('\n') + '\n《おわり》\n';
    const p = 芯.届いた紙(紙), z = 直.当てる(今, 直.読み解く(ひと + '\n' + p.体).直し, {}); if (z.文 !== r.文) 止('作った紙を試しに当てたら、直したページと同じにならなかった（行の終わりの空き など）。その所を1行ずつの直しに分ける');
    const 名 = '直し_' + y.品id + '_' + id + '.md'; if (fs.existsSync(path.join(場, y.計, 名))) 止('もう同じ預かりの紙がある: ' + 名); fs.writeFileSync(path.join(場, y.計, 名), 紙); 済.push('📬 直しの紙を置いた（' + 差.length + 'か所）: ' + 名);
  } else if (今 != null && !o['--頁無し']) 止('ページの直しなら --頁 "' + path.join(手もと(id), '直す.html') + '" を付ける。絵の差しかえだけなど ページの字が変わらない時は --頁無し はい');
  進みを書く(場, y.計, id, { 状: '済', 一行: ひと }); 済.push('作業場に「できた」と出した'); try { 知らせる(場, y, id, ひと, o['--だれ'] || y.x.子 || '愛莉'); 済.push('🔔 宿のお知らせに出した'); } catch (e) { 済.push('⚠ お知らせは出せなかった（' + String(e.message).slice(0, 80) + '）。作業場には届いている'); } try { 済.push(...棚にも写す(場, y)); } catch (e) { 済.push('⚠ 増えた絵を イラストの棚へ写せなかった（' + String(e.message).slice(0, 80) + '）。手で 作品箱/イラスト/作業場の絵 へ'); }
  if (コツ) { const 所 = 骨組みの所(); if (!所) 済.push('⚠ 骨組みの置き場が見つからない。コツは まだ戻っていない'); else { const r = spawnSync(process.execPath, ['dasu.js', '戻す', '落とし穴', コツ.題, コツ.文, '--骨組み', /^漫-/.test(y.品id) ? '漫画' : 'Web', '--名札', コツ.名札], { cwd: 所, encoding: 'utf8' }); 済.push(r.status === 0 ? '帳に入れた。骨組みの置き場（' + 所 + '）で: node dasu.js 出す "帳に1行足した（作業場の直しから）"' : '⚠ コツは戻っていない: ' + String(r.stdout + r.stderr).trim().split('\n').pop()); } }
  要点を置く(場); console.log(済.join('\n'));
}

// 作業場でない画面からの預かり（id が 番｜部屋｜子｜頁 の札）。帳は無い: 札の返し先を付けて お知らせに置くだけ。宿が 頼んだ画面へ出す
function 画面の預かり(場, 手, 札, o) {
  const p = 預.札を読む(札) || 止('札の形がちがう。手紙の命令を そのまま写す'), ひと = String(o['--ひとこと'] || '').trim(), 状 = { 始める: '今', できた: '済', 相談: '相談' }[手] || 止('画面の預かりは 始める・できた・相談 だけ');
  if (状 !== '今' && !ひと) 止('--ひとこと "…" を付ける（けんじの画面に出る）'); if (ひと.length > 1500) 止('--ひとこと は 1500字まで（今 ' + ひと.length + '字）');
  知らせを置く(場, o['--だれ'] || '愛莉', 預.画面の知らせ(p, 状, ひと || '始めたよ'));
  console.log(状 === '今' ? '🔨 頼んだ画面に「今やってるよ」と出した。帳面にも足す: node 塊/作業係/作業係.js 頼み 足す "<頼み>"（保管庫で）' : 状 === '済' ? '📬 頼んだ画面（' + (p.頁 || p.部屋) + '）へ返した' : '💬 「これはセツナと相談しよっか」と返した。宿が要点をセツナへ回す');
}
function 走る(av) {
  const [手, ...残] = av, o = {}, 他 = []; for (let i = 0; i < 残.length; i++) if (/^--/.test(残[i])) o[残[i]] = 残[++i] || ''; else 他.push(残[i]);
  if (手 === '棚') { const d = path.resolve(他[0] || ''); if (!他[0] || !fs.existsSync(path.join(d, 中))) 止('そこに 資料室/作業場 が無い: ' + d); 決('yado.hokanko', d); return console.log('覚えた: ' + d); }
  if (手 === '要点' && 他[0] === '出す') return process.stdout.write(要点を作る()); // 保管庫が無い箱（Duet）用: 字だけ出す
  const 場 = 棚の所(); if (/｜/.test(他[0] || '')) return 画面の預かり(場, 手, 他[0], o); if (手 === '一覧') return 一覧(場); if (手 === '始める') return 始める(場, 他[0]); if (手 === 'できた') return できた(場, 他[0], o); if (手 === '要点') return console.log(要点を置く(場) ? '作り直した' : '変わっていない');
  if (手 === 'やめる') { const y = 探す(場, 他[0]); 進みを書く(場, y.計, y.id, { 状: '待' }); return console.log('順番待ちへ戻した'); }
  if (手 === 'コツ') { const y = 全部(場).find((k) => k.種 === 'コツ' && k.id === 他[0]) || 止('そのコツは無い'); if (!/^(戻した|いらない)$/.test(他[1])) 止('戻した か いらない'); 進みを書く(場, y.計, y.鍵, { 状: '済', 一行: 他[1] }); return console.log('片づけた'); }
  console.log(fs.readFileSync(__filename, 'utf8').split('\n').slice(1, 15).map((l) => l.replace(/^\/\/ ?/, '')).join('\n'));
}
module.exports = { 要点を置く, 棚の所, 待ち: (場) => 全部(場).filter((y) => y.種 === '預' && !(y.進 && /^(今|済)$/.test(y.進.状))).length };
if (require.main === module) 走る(process.argv.slice(2));
