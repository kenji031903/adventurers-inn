// 家かどうか（12-27 けんじ「声で再生って、家から出たらオフになるとか…安全策だね」）。門と倉の「家の道」の事は この1枚だけが知っている
//  ・画面が線（/_sen）をつないだ時、門が見る つなぎ元（cf-connecting-ip）から 印 を作って倉へ渡す。倉は「ここを家にする」で覚えた印とくらべ、線に1通だけ {知:'家', 値:{家, 数, 種, 携}} を返す
//  ・つなぎ元の番号そのものは、どこにも残さない・画面にも出さない。残すのは 宿の鍵で作った印（HMAC-SHA256 の頭）だけで、鍵が無いと元の番号には戻せない
//  ・IPv6 は 頭の /64（家の中のスマホもパソコンも同じ・端末ごとに変わる後ろ半分は見ない）、IPv4 は全体（家の外側の1つ）。同じ家でも IPv6 と IPv4 は別の道なので、別々に覚える（8つまで）
//  ・線は TCP なので、網が替わると切れて つなぎ直しになる ＝ 印はいつも今の網の物
export const 家の上 = 8;
export function 道の形(ip) { // '6:' + 頭4つ / '4:' + 番号 / ''（読めない）
  ip = String(ip || '').trim().toLowerCase(); let m = /^(?:::ffff:)?(\d{1,3}(?:\.\d{1,3}){3})$/.exec(ip); if (m) return m[1].split('.').every(x => +x < 256) ? '4:' + m[1].split('.').map(Number).join('.') : '';
  if (!/^[0-9a-f:.]+$/.test(ip) || ip.indexOf(':') < 0 || ip.split('::').length > 2) return '';
  const 分 = s => s ? s.split(':') : [], [前, 後] = ip.split('::'), a = 分(前), b = 後 === undefined ? [] : 分(後), 数 = l => l.length + (l.length && l[l.length - 1].indexOf('.') >= 0 ? 1 : 0), 空き = 8 - 数(a) - 数(b);
  if (後 === undefined ? 空き !== 0 : 空き < 1) return ''; const 全 = a.concat(後 === undefined ? [] : Array(空き).fill('0'), b).slice(0, 4); if (!全.every(x => /^[0-9a-f]{1,4}$/.test(x))) return '';
  return '6:' + 全.map(x => parseInt(x, 16).toString(16)).join(':');
}
export async function 家の印(req, env) { // → { 印: '6…' / '4…' / '', 携 }
  const 形 = 道の形(req.headers.get('cf-connecting-ip')), 鍵 = String(env.YADO_KEY || ''), 番 = +(req.cf && req.cf.asn) || 0; if (!形 || !鍵) return { 印: '', 携: false };
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(鍵), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']), h = new Uint8Array(await crypto.subtle.sign('HMAC', k, new TextEncoder().encode('ie1|' + 形)));
  return { 印: 形.charAt(0) + Array.from(h.slice(0, 16), b => b.toString(16).padStart(2, '0')).join(''), 携: 番 === 9605 || 番 === 138384 }; // ドコモと楽天の スマホの回線。ほかの会社は 家の回線と番号が同じで見分けられないので、言わない（「家にする」を押す時の 念のための一言にだけ使う）
}
const 形がよい = 印 => /^[64][0-9a-f]{32}$/.test(String(印 || ''));
// 倉の側（宿の倉の表 ie）。k = 印、t = 覚えた時
export class 家の帳 {
  constructor(sql) { this.sql = sql; this.表 = false; }
  用意() { if (this.表) return; this.sql.exec('CREATE TABLE IF NOT EXISTS ie (k TEXT PRIMARY KEY, t INTEGER) WITHOUT ROWID'); this.表 = true; }
  全部() { this.用意(); return this.sql.exec('SELECT k, t FROM ie').toArray(); }
  答え(線, 列) { // 線 = { 印, 携 }
    if (!形がよい(線 && 線.印)) return { 不明: true }; let a = 列; try { a = a || this.全部(); } catch (e) { return { 不明: true }; }
    return { 家: a.some(x => x.k === 線.印), 数: a.length, 種: 線.印.charAt(0) === '6' ? 'v6' : 'v4', 携: !!線.携 };
  }
  する(d, 線) { // 覚える: いまの道を家に足す（いっぱいなら いちばん古い物と替える）／忘れる: true = ぜんぶ・'ここ' = いまの道だけ
    this.用意();
    if (d.覚える === true) { if (!形がよい(線 && 線.印)) return false; const a = this.全部(); if (a.some(x => x.k === 線.印)) return true; if (a.length >= 家の上) this.sql.exec('DELETE FROM ie WHERE k = ?', a.sort((x, y) => x.t - y.t)[0].k); this.sql.exec('INSERT OR REPLACE INTO ie (k, t) VALUES (?, ?)', 線.印, Date.now()); return true; }
    if (d.忘れる === true) { this.sql.exec('DELETE FROM ie'); return true; }
    if (d.忘れる === 'ここ' && 線) { this.sql.exec('DELETE FROM ie WHERE k = ?', String(線.印 || '')); return true; }
    return d.見る === true;
  }
}
