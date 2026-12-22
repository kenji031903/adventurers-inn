// 2本の指のまね（12-23 セツナ）: エミュレータの画面へ sendevent で送る行を作る。
// node .github/yubi.js <端末 /dev/input/eventN> <最大X> <最大Y> <画面W> <画面H> "x1,y1>x1',y1'" "x2,y2>x2',y2'" [こま数]
const [, , 端, X, Y, W, H, a, b, n = '14'] = process.argv;
const 道 = [a, b].map(s => s.split('>').map(p => p.split(',').map(Number))), 行 = [];
const 送 = (t, c, v) => 行.push(`sendevent ${端} ${t} ${c} ${v}`), 置 = (i, q) => { 送(3, 47, i); 送(3, 53, Math.round(q[0] / W * X)); 送(3, 54, Math.round(q[1] / H * Y)); 送(3, 58, 100); };
送(3, 47, 0); 送(3, 57, 11); 置(0, 道[0][0]); 送(1, 330, 1); 送(0, 0, 0); 行.push('sleep 0.08');
送(3, 47, 1); 送(3, 57, 12); 置(1, 道[1][0]); 送(0, 0, 0);
for (let k = 1; k <= +n; k++) { 道.forEach((r, i) => 置(i, [0, 1].map(j => r[0][j] + (r[1][j] - r[0][j]) * k / n))); 送(0, 0, 0); }
行.push('sleep 0.2'); 送(3, 47, 1); 送(3, 57, -1 >>> 0); 送(0, 0, 0); 行.push('sleep 0.05'); 送(3, 47, 0); 送(3, 57, -1 >>> 0); 送(1, 330, 0); 送(0, 0, 0);
console.log(行.join('\n'));
