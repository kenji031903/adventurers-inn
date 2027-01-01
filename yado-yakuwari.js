// 役割の札（2027-01-01 頼まれた事: どの働きを、だれ（どのAI・どの機械）がしているかを、設定から機械で出す）
// ・ここに 表は書かない。門の部品が それぞれ「係」を名のり（型は 本当に使う定数をそのまま）、ここは集めて 読める字にするだけ。型を替えれば 札も変わる
// ・AI を使う部品が 名のりを忘れたら、工事と定時の試しが落ちる（漏れの見張り）
// ・パソコンの分は 定時の印といっしょに届く（yado-teiji.js 印の形）。定時の番のうち、どの係も名のっていない物は 機械が動かす物
import { 係 as 集め } from './yado-atsume.js';
import { 係 as 絵 } from './yado-e.js';
import { 係 as 発信 } from './yado-hasshin.js';
import { 係 as その場 } from './yado-kaku.js';
import { 係 as 株 } from './yado-kabu.js';
import { 係 as 困りごと } from './yado-komari.js';
import { 係 as 漫画 } from './yado-manga.js';
import { 係 as 絵の直し } from './yado-naoshi.js';
import { 係 as 伸び } from './yado-nobi.js';
import { 係 as お土産 } from './yado-omiyage.js';
import { 係 as 参考 } from './yado-sankou.js';
import { 係 as 調べ } from './yado-shirabe.js';
import { 係 as 招待 } from './yado-shoutai.js';
import { 係 as 頼み } from './yado-tanomi.js';
import { 係 as 打ち分け } from './yado-uchiwake.js';
import { 係 as 売り物 } from './yado-urimono.js';
import { 係 as よその板 } from './yado-yosoita.js';
import { 名簿 } from './yado-teiji.js';
const 分の順 = ['話す', '声', '絵と作り物', '発信', '集める・見はる', '宿を作る', '家の仕事', '決まった時に動く物'];
const 大文字 = { gpt: 'GPT', oss: 'OSS', flux: 'FLUX' }, いらない = /^(instruct|it|preview|latest|a4b|\d{6,8})$/;
// 'claude-haiku-5-5' → 'Claude Haiku 5.5'。日本語の入った名は そのまま
export function 型の名(s) {
  s = String(s || ''); if (/[^\x20-\x7e]/.test(s) || !/[-/]/.test(s)) return s.replace(/^[a-z]/, c => c.toUpperCase());
  return s.split('/').pop().replace(/(\d)-(\d)(?=-|$)/g, '$1.$2').split('-').filter(x => !いらない.test(x)).map(x => 大文字[x] || (/^\d+b$/.test(x) ? x.toUpperCase() : x.replace(/^[a-z]/, c => c.toUpperCase()))).join(' ');
}
function 行に(x) {
  const 名々 = [...new Set((x.何 || []).map(型の名))], かわり = 名々.slice(1);
  return { 分: x.分, なに: x.なに, だれ: x.だれ, 何: 名々[0] || '', 所: x.所, 添: [x.ひとこと, かわり.length ? 'だめな時は、' + かわり.join('、') + (かわり.length > 1 ? ' の順で' : ' が') + 'かわる' : ''].filter(Boolean).join('。') };
}
// 門の係 = 門が自分で持つ働き（会話・聞きとり）。パ = パソコンから届いた印（無ければ null）
export function 役割(門の係, パ) {
  const パの係 = (パ && パ.係) || [], 全 = [].concat(門の係, 招待, 打ち分け, お土産, 絵, 絵の直し, 参考, 漫画, 売り物, 発信, その場, 伸び, 集め, 株, 困りごと, よその板, 調べ, 頼み, パの係);
  const 名のり = new Set(全.map(x => x.定).filter(Boolean)), 残り = 名簿.map(x => [x, '宿のプログラム', 'クラウド']).concat(((パ && パ.行々) || []).map(x => [x, '家のプログラム', '家のパソコン'])).filter(([x]) => !名のり.has(x.id));
  const 行々 = 全.concat(残り.map(([x, 何, 所]) => ({ 分: '決まった時に動く物', なに: x.名, だれ: '機械', 何: [何], 所, ひとこと: x.役 }))).map(行に), 番 = x => { const i = 分の順.indexOf(x.分); return i < 0 ? 99 : i; };
  return { 行々: 行々.map((x, i) => [x, i]).sort((a, b) => 番(a[0]) - 番(b[0]) || a[1] - b[1]).map(x => x[0]), パの時: パ && パ.係 ? パ.時 || 0 : 0 };
}
