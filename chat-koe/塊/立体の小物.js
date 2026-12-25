// 立体の小物（版1 12-25 けんじ「アイコンみたいなのじゃなくて、ちゃんと宿のデザインに合うやつがいいな」「宿の火とか食べ物とか、べたっと平たい奴も机やソファみたいに立体にできる？」）
//  縦: 火・食べもの・食器・本・あかり・花のような「小さな立体」を描く仕事は、この塊だけが持つ。形の一覧は 塊/小物の品.js（1種類 = 1つの記述）。ほかの塊も 道具.小物.足す(名, 記述) で足せる。
//  横: 使う塊は 道具.小物.飾る(場, 名, 置き方) を呼ぶだけ（場 = 立体の部屋 の 作る() が返すもの）。1枚の絵が要る時は 道具.小物.絵(名, px)。
//  仕組み: 小物1つ = 小さな canvas 1枚。見る人の目の場所（場.目の所()）から、その板にちょうど重なるように 本当の立体を描く。だから どの向きから見ても平たくならない。
//    描く道具（WebGL）は 全部で1つだけ。描いた1枚を写真（ImageBitmap）にして canvas へ渡すので、回していない間は何もしない。描き直すのは、目がはっきり動いた時だけ・見えている物だけ・1秒に12回まで。
//    ゆれる火は、部屋の刻み（場を持つ塊の 刻む()）から 道具.小物.ゆらす(場) が呼ばれた時だけ描く。
//  形の記述: { 題, 印: '☕🍵'（頭の上のしぐさで この小物に替える絵文字）, 置く: ['床','台','棚','壁','吊'], 大: [幅, 奥, 高]（床の px。省くと形から測る）, 形: [部品…] }
//    原点は足もとのまん中。x 右・y 手前・z 上（px）。壁の小物は y = 壁からの出っぱり。吊るす小物は z = 0 が いちばん下
//    部品（どれも 所:[x,y,z]・回す:度・色:'#rrggbb'・絵:素材の名・光:0〜1（自分で光る）・艶:0〜1・素:0〜1（部屋の色に染めない）が使える）
//      { 回: [[半径, 高さ], …] }   ろくろの形（皿・つぼ・びん・杯）。絵は 見る人の側に正面が来る。傾:[x度, y度]・透:1 でガラス
//      { 球: [rx, ry, rz] } { 粒: [rx, ry, rz] }（小さくて かどの少ない球。花や木の実をたくさん置く時）{ 箱: [幅, 奥, 高], 上: {絵, 色} } { 管: [[x,y,z], …], 太: r か [始, 終] }（持ち手・枝・くさり）
//      { 板: [幅, 高], 寝: true で床に平ら, 曲: 反り }（葉・紙。切りぬきの絵）  { 厚板: [幅, 高, 厚], 絵 }（切りぬきの絵に厚みをつける: 時計・かぎ）
//      { 型: [[x, z], …], 厚 }（星・ハートなど、まわりを点で書いた板）  { 面: [4点] }  { 筒: [[x, z], …], 奥: [y0, y1] }（くぼみの内がわ）
//      { 三角: [3点] } { 葉: [根, 中, 先], 幅, 折, 絵, 節 }（まん中の筋で折れて反った葉。3点は筋の線） { 花: 1 }（5枚の花びら）
//      { 炎: [幅, 高], 種 } { 暈: 半径, 色 } { 影: 半径か[横, 縦] }（下に落ちる影）  { 品: 'ほかの小物', 倍 }（組み合わせ）
//  置き方: { x, y（床の px）, z（高さ）, 向（度）, 倍（数か [横, 奥, 高]）, 台: 箱（場.箱を置く が返した箱。x, y は箱のまん中から）, 壁: '奥'|'手前'|'左'|'右'（x は壁に向かって左はしから）, 窓: true（くぼみの中を見せる板） , 札: 要素（部屋の中でなく その要素の中に 絵として出す）, 調: '夜'（青むらさきに染める）|'金'（金の木と真ちゅうに染める）, 細: 1px あたりの画素 }
//    → { 名, 布, 動かす({x,y,z,向}), 消す() }
土台.塊を登録({ 名前: '立体の小物', 版: 'v1', 道具: ['小物', '立体'], 席: 'なし', 聞く: [], 出す: [] }, function (道具) {
  'use strict';
  var 所たち = {'棚前':[3,3,260,337],'スタンド':[269,3,90,306],'石前':[365,3,340,287],'石':[711,3,82,280],'吊灯':[799,3,103,249],'鎖':[908,3,17,150],'時計':[3,352,120,145],'壁灯':[129,352,64,140],'皿':[199,352,116,112],'燭台':[321,352,64,110],'ジョッキ':[391,352,50,100],'本4':[447,352,21,100],'素焼き':[474,352,90,96],'本1':[570,352,18,96],'本2':[594,352,20,96],'本3':[620,352,22,96],'水さし':[648,352,64,92],'木明':[718,352,129,78],'木':[853,352,132,77],'パン皮':[3,509,105,73],'小つぼ':[114,509,56,72],'燭台後':[176,509,50,62],'鉢':[232,509,76,58],'持送り':[314,509,52,56],'革':[372,509,16,52],'炉台':[394,509,367,50],'葉':[767,509,112,46],'ろう':[885,509,28,46],'マントル':[3,594,366,30],'パン中':[375,594,32,30],'白':[413,594,8,8]};
  var 一覧 = {}, 組たち = [], 画の住所 = '絵/広間/立体/素材.webp', 辺 = [1024, 1024];
  // ---------------- 描く道具（WebGL 1つ）
  var 布 = null, gl = null, 本 = null, 火 = null, 紙 = null, 読み中 = null, だめ = false, 失 = false;
  var 頭本 = 'attribute vec3 p,n;attribute vec2 uv,rad;attribute float uh;attribute vec3 col;attribute vec4 mat;uniform mat4 A,C;uniform mat3 B;uniform vec3 U;uniform vec2 T;varying vec3 vw,vn,vc,vp;varying vec2 vu;varying vec4 vm;void main(){vec4 w=A*vec4(p,1.);vw=w.xyz;vn=B*n;vp=p;vec3 r=B*vec3(rad,0.);float l=length(rad);float s=l>0.?dot(r,U)/max(length(r),1e-4)*l:0.;vu=(uv+vec2(uh*s,0.))/T;vc=col;vm=mat;gl_Position=C*w;}';
  var 芯本 = 'precision highp float;varying vec3 vw,vn,vc,vp;varying vec2 vu;varying vec4 vm;uniform sampler2D S;uniform vec3 E,U,V,N;uniform vec4 Q0,Q1,Q2;uniform float Z;' +
    'float h(vec3 q){q=fract(q*.3183+vec3(.1,.2,.3));q*=17.;return fract(q.x*q.y*q.z*(q.x+q.y+q.z));}float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}' +
    'void main(){vec4 t=texture2D(S,vu);float cut=step(1.5,vm.w);if(cut>.5&&t.a<.42)discard;vec3 v=normalize(E-vw),n=normalize(vn);float d=dot(n,v);if(d<0.){n=-n;d=-d;}vec3 L=normalize(-.5*U+.62*V+.62*N);float art=step(.012,3.-t.r-t.g-t.b);' +
    'float k=mix(.52,.74,art),q=k+(1.18-k)*max(0.,dot(n,L));q+=.1*max(0.,n.z);vec3 c=t.rgb*vc;float g=ns(vp*vec3(.35,.35,.16))*.7+ns(vp*1.3)*.3;c*=mix(.86+.26*g,1.,art);float e=cut>.5?1.:mix(1.,smoothstep(.02,.46,d),vm.w);' +
    'vec3 o=c*q*mix(vec3(.4,.27,.24),vec3(1.),e);vec3 H=normalize(L+v);o+=vm.y*pow(max(0.,dot(n,H)),26.)*vec3(1.,.93,.78);o=mix(o,c*(1.+.25*d),vm.x);' +
    'float l=dot(o,vec3(.3,.59,.11));vec3 y=l<.33?mix(Q0.rgb,Q1.rgb,l/.33):mix(Q1.rgb,Q2.rgb,min(1.,(l-.33)/.5));o=mix(o,y,Q0.w*(1.-vm.z));float a=1.;if(Z>.5){a=mix(.2,.86,pow(1.-d,1.6));o=mix(o,vec3(1.,.97,.9)*mix(vec3(1.),y+.25,Q0.w*.7),.35);o*=a;o+=vm.y*pow(max(0.,dot(n,H)),40.);a=min(1.,a+vm.y*pow(max(0.,dot(n,H)),40.));}gl_FragColor=vec4(o,a);}';
  var 頭火 = 'attribute vec3 c;attribute vec2 k;attribute vec4 q;attribute vec3 col;uniform mat4 A,C;uniform vec3 U,V,N;uniform vec3 K;varying vec2 u;varying float z,s;varying vec3 vc;void main(){vec4 w=A*vec4(c,1.);vec3 o=w.xyz;u=k;z=q.z;s=q.w;vc=col;if(z<.5)o+=U*k.x*q.x*K.x+V*k.y*q.y*K.z;else if(z<1.5)o+=(U*k.x+V*k.y)*q.x*K.x+N*3.;else o+=(A*vec4(k.x*q.x,k.y*q.y,0.,0.)).xyz;gl_Position=C*vec4(o,1.);}';
  var 芯火 = 'precision highp float;varying vec2 u;varying float z,s;varying vec3 vc;uniform float t;uniform vec4 Q0;float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}' +
    'void main(){if(z>1.5){float r=length(u);gl_FragColor=vec4(vec3(.05,.02,.01),1.)*vec4(1.)*smoothstep(1.,.15,r)*.62;gl_FragColor.rgb*=1.;return;}if(z>.5){float r=length(u),a=pow(max(0.,1.-r),2.2)*.75;gl_FragColor=vec4(vc*a,a*.35);return;}' +
    'float big=step(6.,s),y=u.y,T=t*(big>.5?1.:.8)+s*7.,f;if(big>.5){float w=n(vec2(u.x*3.+s*3.1,y*3.4-T*2.4))*.65+n(vec2(u.x*7.+s,y*7.-T*4.1))*.35;float X=u.x+(w-.5)*.42*y,e=smoothstep(.92,.1,abs(X)),q=n(vec2(X*3.3+s*5.,T*.8))*.6+n(vec2(X*7.4+s*2.,T*1.6))*.4,top=e*(.22+1.05*q*q+.32*q)+.02;f=clamp((top-y+(w-.5)*.2)/.62,0.,1.)*smoothstep(0.,.12,y+.05);}else{vec2 p=vec2(u.x*.8+s*3.1,y-T*1.5);float w=n(p)*.6+n(p*2.1+3.)*.4,x=u.x+(w-.5)*.34*smoothstep(0.,.9,y),sp=.46*pow(sin(3.1416*pow(clamp(y,0.,1.),.62)),.75)*(1.-.35*y);f=1.-smoothstep(sp*.35,sp,abs(x));f*=1.-smoothstep(.55,1.,y);}' +
    'float a=big>.5?smoothstep(.03,.2,f)*.95:smoothstep(.16,.34,f);vec3 c=vec3(.72,.17,.02);if(big>.5){c=mix(c,vec3(.98,.38,.05),smoothstep(.12,.22,f));c=mix(c,vec3(1.,.63,.14),smoothstep(.32,.42,f));c=mix(c,vec3(1.,.86,.42),smoothstep(.6,.74,f));}else{c=mix(c,vec3(1.,.46,.08),smoothstep(.26,.36,f));c=mix(c,vec3(1.,.74,.24),smoothstep(.46,.56,f));c=mix(c,vec3(1.,.95,.7),smoothstep(.7,.82,f));}' +
    'if(big>.5){for(int i=0;i<4;i++){float fi=float(i)+s;float ph=fract(t*(.28+.07*float(i))+h(vec2(fi,2.)));vec2 q=vec2((h(vec2(fi,floor(t*(.28+.07*float(i))+h(vec2(fi,2.)))))-.5)*1.2+sin(ph*9.+fi)*.08,ph*1.05+.1);float e=1.-smoothstep(.012,.035,length((u-q)*vec2(.8,1.)));a=max(a,e*(1.-ph));c=mix(c,vec3(1.,.72,.25),e);}}gl_FragColor=vec4(c*a,a*.96);}';
  function 影子(種, 字) { var s = gl.createShader(種); gl.shaderSource(s, 字); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error('小物の絵の具: ' + gl.getShaderInfoLog(s)); return s; }
  function 組む(頭, 芯, 列) {
    var p = gl.createProgram(); gl.attachShader(p, 影子(gl.VERTEX_SHADER, 頭)); gl.attachShader(p, 影子(gl.FRAGMENT_SHADER, 芯)); 列.forEach(function (a, i) { gl.bindAttribLocation(p, i, a[0]); }); gl.linkProgram(p);
    var r = { p: p, 列: 列, u: {} }, m = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) || 0; for (var i = 0; i < m; i++) { var n = gl.getActiveUniform(p, i).name; r.u[n] = gl.getUniformLocation(p, n); } return r;
  }
  function 道具を出す() {
    if (gl || だめ) return !!gl;
    try {
      布 = window.OffscreenCanvas ? new OffscreenCanvas(64, 64) : document.createElement('canvas'); var o = { alpha: true, antialias: true, premultipliedAlpha: true, depth: true, powerPreference: 'low-power', failIfMajorPerformanceCaveat: false };
      gl = 布.getContext('webgl', o) || 布.getContext('experimental-webgl', o); if (!gl || !window.createImageBitmap) throw new Error('なし');
      布.addEventListener('webglcontextlost', function (e) { e.preventDefault(); 失 = true; }); 布.addEventListener('webglcontextrestored', function () { 失 = false; 用意(); Object.keys(一覧).forEach(function (n) { delete 一覧[n].網; }); 紙 = null; 読み中 = null; 絵の具().then(全部描く); });
      用意();
    } catch (e) { gl = null; だめ = true; }
    return !!gl;
  }
  function 用意() {
    本 = 組む(頭本, 芯本, [['p', 3], ['n', 3], ['uv', 2], ['rad', 2], ['uh', 1], ['col', 3], ['mat', 4]]); 火 = 組む(頭火, 芯火, [['c', 3], ['k', 2], ['q', 4], ['col', 3]]);
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.clearColor(0, 0, 0, 0);
  }
  function 絵の具() { // 貼る絵（素材.webp）は1回だけ読む
    if (読み中) return 読み中; if (!道具を出す()) return Promise.reject(new Error('この端末では立体の小物を描けない'));
    return 読み中 = 道具.立体.絵を読む(画の住所).then(function (i) {
      if (!i) throw new Error('素材が読めない'); if (失) return; 紙 = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, 紙); 辺 = [i.naturalWidth, i.naturalHeight];
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, i); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      var 二 = function (n) { return (n & (n - 1)) === 0; }; if (二(辺[0]) && 二(辺[1])) { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); } else gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    }).catch(function (e) { 読み中 = null; throw e; });
  }
  // ---------------- 形 → 網（三角の集まり）。1種類につき1回だけ作る
  var 度 = Math.PI / 180;
  function 色を(c) { if (Array.isArray(c)) return c; if (!c) return [1, 1, 1]; var n = parseInt(c.slice(1), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; }
  function 薄く(c) { return 色を(c).map(function (v) { return Math.min(1, v * 1.16); }); }
  function 引(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; } function 外(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; } function 内(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; } function 整(a) { var l = Math.sqrt(内(a, a)) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  function 網を作る(名) {
    var 記 = 一覧[名]; if (記.網) return 記.網; var 濃 = [], 透 = [], 炎 = [], 境 = [1e9, -1e9, 1e9, -1e9, 1e9, -1e9];
    function 広げる(p) { for (var i = 0; i < 3; i++) { 境[i * 2] = Math.min(境[i * 2], p[i]); 境[i * 2 + 1] = Math.max(境[i * 2 + 1], p[i]); } }
    function 部品(b, 上の) {
      var o = b.所 || [0, 0, 0], a = (b.回す || 0) * 度, ca = Math.cos(a), sa = Math.sin(a), tx = ((b.傾 || [0, 0])[0]) * 度, ty = ((b.傾 || [0, 0])[1]) * 度, 倍 = b.倍 || 1, ctx = Math.cos(tx), stx = Math.sin(tx), cty = Math.cos(ty), sty = Math.sin(ty);
      function 向(p) { var x = p[0] * cty + p[2] * sty, z = -p[0] * sty + p[2] * cty, y = p[1] * ctx - z * stx; z = p[1] * stx + z * ctx; return [x * ca - y * sa, x * sa + y * ca, z]; }
      function 点(p) { var q = 向(p); q = [q[0] * 倍 + o[0], q[1] * 倍 + o[1], q[2] * 倍 + o[2]]; return 上の ? 上の.点(q) : q; }
      function 法(p) { var q = 向(p); return 上の ? 上の.法(q) : q; }
      var 我 = { 点: 点, 法: 法, 倍: 倍 * (上の ? 上の.倍 : 1) };
      if (b.葉) { // { 葉: [根, 中, 先], 幅, 反 }: まん中の筋で折れて反った葉
        var 根2 = b.葉[0], 中2 = b.葉[1], 先2 = b.葉[2], 節 = b.節 || 5, 列3 = [], 横2 = 整(外(引(先2, 根2), [0, 0, 1])), 上2 = 整(外(横2, 引(先2, 根2))); if (上2[2] < 0) 上2 = [-上2[0], -上2[1], -上2[2]];
        for (var n3 = 0; n3 <= 節; n3++) { var u3 = n3 / 節, 筋 = [0, 1, 2].map(function (i) { return (1 - u3) * (1 - u3) * 根2[i] + 2 * u3 * (1 - u3) * 中2[i] + u3 * u3 * 先2[i]; }), w3 = b.幅 * Math.pow(Math.sin(Math.PI * Math.pow(u3, .72)), .8) * .5, 折 = w3 * (b.折 == null ? .42 : b.折); 列3.push([[-1, 0, 1].map(function (g) { return [筋[0] + 横2[0] * w3 * g + 上2[0] * 折 * Math.abs(g), 筋[1] + 横2[1] * w3 * g + 上2[1] * 折 * Math.abs(g), 筋[2] + 横2[2] * w3 * g + 上2[2] * 折 * Math.abs(g)]; }), u3]); }
        for (n3 = 0; n3 < 節; n3++) [0, 1].forEach(function (k) { var A3 = 列3[n3], B3 = 列3[n3 + 1]; 部品({ 四角: [A3[0][k], A3[0][k + 1], B3[0][k + 1], B3[0][k]], 貼: [A3[1], B3[1], k / 2, (k + 1) / 2], 色: k ? b.色 : 薄く(b.色), 素: b.素, 絵: b.絵, 切: 0 }, 我); }); return;
      }
      if (b.花) { for (var 弁 = 0; 弁 < 5; 弁++) { var ga = 弁 / 5 * 2 * Math.PI; 部品({ 粒: [4.4, 4.4, 2.2], 所: [Math.cos(ga) * 4.4, Math.sin(ga) * 4.4, 0], 色: b.色, 素: .9 }, 我); } 部品({ 粒: [3, 3, 2.6], 所: [0, 0, 1.6], 色: '#f2c14a', 素: .9 }, 我); return; }
      if (b.品) { (一覧[b.品] || { 形: [] }).形.forEach(function (c) { 部品(c, 我); }); return; }
      function 絵の所(n) { var s = 所たち[n || '白'] || 所たち.白; return n && s !== 所たち.白 ? [s[0] + .8, s[1] + .8, s[2] - 1.6, s[3] - 1.6] : [s[0] + 3, s[1] + 3, 1, 1]; }
      var 色 = 色を(b.色), 矩 = 絵の所(b.絵), 縁 = b.縁 == null ? (b.回 || b.球 || b.管 ? 1 : b.粒 ? .4 : 0) : b.縁, 質 = [b.光 || 0, b.艶 || 0, b.素 || 0, b.切 || (b.板 && b.絵 && b.切 !== 0) || b.厚板 ? 2 : 縁], 先 = b.透 ? 透 : 濃;
      function 頂(p, n, u, r, h, c) { var q = 点(p), m = 整(法(n)); 広げる(q); c = c || 色; if (r) { var rr = 法([r[0], r[1], 0]); r = [rr[0], rr[1]]; } 先.push(q[0], q[1], q[2], m[0], m[1], m[2], u[0], u[1], r ? r[0] : 0, r ? r[1] : 0, h || 0, c[0], c[1], c[2], 質[0], 質[1], 質[2], 質[3]); }
      function 四(ps, ns, us, rs, h, cs) { [0, 1, 2, 0, 2, 3].forEach(function (i) { 頂(ps[i], ns.length === 4 ? ns[i] : ns, us[i], rs && rs[i], h, cs && cs[i]); }); }
      function 平(ps, 矩2, cs, 外向) { var n = 外向 || 整(外(引(ps[1], ps[0]), 引(ps[3], ps[0]))), m = 矩2 || 矩; 四(ps, n, [[m[0], m[1] + m[3]], [m[0] + m[2], m[1] + m[3]], [m[0] + m[2], m[1]], [m[0], m[1]]], null, 0, cs); } // 左下・右下・右上・左上
      if (b.回 || b.球 || b.粒) {
        var 線 = b.回, 数 = b.角数 || 18, sx = 1, sy = 1; if (b.粒) { 数 = 6; sx = b.粒[0]; sy = b.粒[1]; 線 = [[.001, -b.粒[2]], [.8, -b.粒[2] * .55], [.85, b.粒[2] * .45], [.001, b.粒[2]]]; } if (b.球) { 線 = []; sx = b.球[0]; sy = b.球[1]; for (var i0 = 0; i0 <= 9; i0++) { var f = -Math.PI / 2 + Math.PI * i0 / 9; 線.push([Math.max(.001, Math.cos(f)), Math.sin(f) * b.球[2]]); } }
        var R = 0, z0 = 1e9, z1 = -1e9; 線.forEach(function (q) { R = Math.max(R, q[0]); z0 = Math.min(z0, q[1]); z1 = Math.max(z1, q[1]); }); if (b.絵幅) R = b.絵幅 / 2;
        for (var i = 0; i < 線.length - 1; i++) {
          var A = 線[i], B = 線[i + 1], dr = B[0] - A[0], dz = B[1] - A[1], l = Math.sqrt(dr * dr * sx * sx + dz * dz) || 1, nr = dz / l, nz = -dr * sx / l; if (Math.abs(dr) + Math.abs(dz) < 1e-4) continue;
          function なめ(j, k) { var a0 = 線[j], a1 = 線[k]; if (!a0 || !a1) return null; var r = a1[0] - a0[0], z = a1[1] - a0[1], m = Math.sqrt(r * r * sx * sx + z * z) || 1; return [z / m, -r * sx / m]; }
          var nA = [nr, nz], nB = [nr, nz], 前 = なめ(i - 1, i), 次 = なめ(i + 1, i + 2); if (前 && 前[0] * nr + 前[1] * nz > .55) nA = [(前[0] + nr) / 2, (前[1] + nz) / 2]; if (次 && 次[0] * nr + 次[1] * nz > .55) nB = [(次[0] + nr) / 2, (次[1] + nz) / 2];
          for (var j = 0; j < 数; j++) {
            var g0 = j / 数 * 2 * Math.PI, g1 = (j + 1) / 数 * 2 * Math.PI, c0 = Math.cos(g0), s0 = Math.sin(g0), c1 = Math.cos(g1), s1 = Math.sin(g1), vA = 矩[1] + 矩[3] * (1 - (A[1] - z0) / ((z1 - z0) || 1)), vB = 矩[1] + 矩[3] * (1 - (B[1] - z0) / ((z1 - z0) || 1)), rA = Math.min(1, A[0] / R) * .94, rB = Math.min(1, B[0] / R) * .94, mu = 矩[0] + 矩[2] / 2;
            四([[A[0] * c0 * sx, A[0] * s0 * sy, A[1]], [A[0] * c1 * sx, A[0] * s1 * sy, A[1]], [B[0] * c1 * sx, B[0] * s1 * sy, B[1]], [B[0] * c0 * sx, B[0] * s0 * sy, B[1]]], [[c0 * nA[0], s0 * nA[0], nA[1]], [c1 * nA[0], s1 * nA[0], nA[1]], [c1 * nB[0], s1 * nB[0], nB[1]], [c0 * nB[0], s0 * nB[0], nB[1]]], [[mu, vA], [mu, vA], [mu, vB], [mu, vB]], [[c0 * rA, s0 * rA], [c1 * rA, s1 * rA], [c1 * rB, s1 * rB], [c0 * rB, s0 * rB]], 矩[2] / 2);
          }
        }
      } else if (b.箱) {
        var w = b.箱[0] / 2, d = b.箱[1] / 2, h = b.箱[2], 上矩 = b.上 && b.上.絵 ? 絵の所(b.上.絵) : 矩, 前矩 = b.前 ? 絵の所(b.前) : 矩, 元色 = 色;
        平([[-w, d, 0], [w, d, 0], [w, d, h], [-w, d, h]], 前矩, null, [0, 1, 0]); 平([[w, -d, 0], [-w, -d, 0], [-w, -d, h], [w, -d, h]], null, null, [0, -1, 0]); 平([[w, d, 0], [w, -d, 0], [w, -d, h], [w, d, h]], null, null, [1, 0, 0]); 平([[-w, -d, 0], [-w, d, 0], [-w, d, h], [-w, -d, h]], null, null, [-1, 0, 0]);
        if (b.上 && b.上.色) 色 = 色を(b.上.色); 平([[-w, d, h], [w, d, h], [w, -d, h], [-w, -d, h]], 上矩, null, [0, 0, 1]); 色 = 元色; if (o[2] > 4) 平([[-w, -d, 0], [w, -d, 0], [w, d, 0], [-w, d, 0]], null, null, [0, 0, -1]);
      } else if (b.管) {
        var 列 = b.管, 太 = Array.isArray(b.太) ? b.太 : [b.太 || 2, b.太 || 2], m = b.角数 || 7, 輪 = [], 基 = null;
        列.forEach(function (p, k) { var t = 整(引(列[Math.min(列.length - 1, k + 1)], 列[Math.max(0, k - 1)])); if (!基) 基 = Math.abs(t[2]) > .9 ? [1, 0, 0] : [0, 0, 1]; var x = 整(外(t, 基)), y = 外(x, t); 基 = y; var r = 太[0] + (太[1] - 太[0]) * k / Math.max(1, 列.length - 1), v = []; for (var q = 0; q <= m; q++) { var g = q / m * 2 * Math.PI, n = [x[0] * Math.cos(g) + y[0] * Math.sin(g), x[1] * Math.cos(g) + y[1] * Math.sin(g), x[2] * Math.cos(g) + y[2] * Math.sin(g)]; v.push([[p[0] + n[0] * r, p[1] + n[1] * r, p[2] + n[2] * r], n]); } 輪.push(v); });
        for (var k2 = 0; k2 < 輪.length - 1; k2++) for (var q2 = 0; q2 < m; q2++) { var a1 = 輪[k2][q2], a2 = 輪[k2][q2 + 1], a3 = 輪[k2 + 1][q2 + 1], a4 = 輪[k2 + 1][q2], uu = function (i, j) { return [矩[0] + 矩[2] * (i / (輪.length - 1)), 矩[1] + 矩[3] * (Math.abs(j / m * 2 - 1))]; }; 四([a1[0], a2[0], a3[0], a4[0]], [a1[1], a2[1], a3[1], a4[1]], [uu(k2, q2), uu(k2, q2 + 1), uu(k2 + 1, q2 + 1), uu(k2 + 1, q2)]); }
        if (太[0] > 1.5) [0, 輪.length - 1].forEach(function (k) { var 端 = 整(引(列[k], 列[k ? k - 1 : 1])), 口 = b.口 ? 色を(b.口) : 色, mm = b.口 ? 絵の所() : 矩, u = [mm[0] + mm[2] / 2, mm[1] + mm[3] / 2]; for (var q = 0; q < m; q++) { 頂(列[k], 端, u, null, 0, 口); 頂(輪[k][q][0], 端, u, null, 0, 口); 頂(輪[k][q + 1][0], 端, u, null, 0, 口); } });
      } else if (b.板) {
        var W2 = b.板[0] / 2, H2 = b.板[1], 段 = b.曲 ? 4 : 1; for (var s = 0; s < 段; s++) { var u0 = s / 段, u1 = (s + 1) / 段, 反 = function (u) { return (b.曲 || 0) * u * u; }; if (b.寝) 平([[-W2, H2 / 2 - H2 * u0, 反(u0)], [W2, H2 / 2 - H2 * u0, 反(u0)], [W2, H2 / 2 - H2 * u1, 反(u1)], [-W2, H2 / 2 - H2 * u1, 反(u1)]], [矩[0], 矩[1] + 矩[3] * (1 - u1), 矩[2], 矩[3] / 段]); else 平([[-W2, 反(u0), H2 * u0], [W2, 反(u0), H2 * u0], [W2, 反(u1), H2 * u1], [-W2, 反(u1), H2 * u1]], [矩[0], 矩[1] + 矩[3] * (1 - u1), 矩[2], 矩[3] / 段]); }
      } else if (b.厚板) {
        var W3 = b.厚板[0] / 2, H3 = b.厚板[1], 厚 = b.厚板[2], 枚 = Math.max(3, Math.min(16, Math.round(厚 / 1.6))), 元 = 色; for (var s2 = 0; s2 <= 枚; s2++) { var y2 = -厚 / 2 + 厚 * s2 / 枚, 端2 = s2 === 枚; 色 = 端2 || !s2 ? 元 : [元[0] * .5, 元[1] * .46, 元[2] * .42]; 平([[-W3, y2, 0], [W3, y2, 0], [W3, y2, H3], [-W3, y2, H3]], null, null, [0, s2 ? 1 : -1, 0]); } 色 = 元;
      } else if (b.型) {
        var 点々 = b.型, h2 = (b.厚 || 4) / 2, 中x = 0, 中z = 0; 点々.forEach(function (p) { 中x += p[0] / 点々.length; 中z += p[1] / 点々.length; }); var 盛 = b.盛 || 0, xs = 点々.map(function (p) { return p[0]; }), zs = 点々.map(function (p) { return p[1]; }), bx = Math.min.apply(null, xs), bw = Math.max.apply(null, xs) - bx, bz = Math.min.apply(null, zs), bh = Math.max.apply(null, zs) - bz, uv2 = function (p) { return [矩[0] + 矩[2] * (p[0] - bx) / bw, 矩[1] + 矩[3] * (1 - (p[1] - bz) / bh)]; };
        点々.forEach(function (p, i) { var q = 点々[(i + 1) % 点々.length], n = 整([q[1] - p[1], 0, -(q[0] - p[0])]); if ((p[0] + q[0]) / 2 * n[0] - 中x * n[0] + ((p[1] + q[1]) / 2 - 中z) * n[2] < 0) n = [-n[0], 0, -n[2]]; 平([[p[0], h2, p[1]], [q[0], h2, q[1]], [q[0], -h2, q[1]], [p[0], -h2, p[1]]], [矩[0], 矩[1], 矩[2], 矩[3] * .3], null, n); [1, -1].forEach(function (g) { var a = [中x, g * (h2 + 盛), 中z], b1 = [p[0], g * h2, p[1]], c1 = [q[0], g * h2, q[1]], m = 整(外(引(b1, a), 引(c1, a))); if (m[1] * g < 0) m = [-m[0], -m[1], -m[2]]; 頂(a, m, uv2([中x, 中z])); 頂(b1, m, uv2(p)); 頂(c1, m, uv2(q)); }); });
      } else if (b.四角) { var 四法 = 整(外(引(b.四角[2], b.四角[0]), 引(b.四角[3], b.四角[1]))), 貼 = b.貼; [0, 1, 2, 0, 2, 3].forEach(function (i) { var U3 = i < 2 ? 貼[0] : 貼[1], V3 = i === 0 || i === 3 ? 貼[2] : 貼[3]; 頂(b.四角[i], 四法, [矩[0] + 矩[2] * (.04 + .92 * U3), 矩[1] + 矩[3] * (.2 + .6 * V3)]); }); } else if (b.三角) { var 三法 = 整(外(引(b.三角[1], b.三角[0]), 引(b.三角[2], b.三角[0]))); b.三角.forEach(function (p, i) { 頂(p, 三法, [矩[0] + 矩[2] * (i === 1 ? .9 : .1), 矩[1] + 矩[3] * (i / 2)]); }); } else if (b.面) 平(b.面, null, b.色々 && b.色々.map(色を));
      else if (b.筒) { for (var t2 = 0; t2 < b.筒.length - 1; t2++) { var P = b.筒[t2], Q = b.筒[t2 + 1], y0 = b.奥[0], y1 = b.奥[1], 奥色 = b.奥色 ? 色を(b.奥色) : 色, 積 = t2 / (b.筒.length - 1); 平([[P[0], y0, P[1]], [Q[0], y0, Q[1]], [Q[0], y1, Q[1]], [P[0], y1, P[1]]], [矩[0] + 矩[2] * 積, 矩[1], 矩[2] / (b.筒.length - 1), 矩[3]], [色, 色, 奥色, 奥色]); } }
      else if (b.炎 || b.暈 || b.影) {
        var c = 点([0, 0, 0]), kk = 我.倍, w4 = b.炎 ? b.炎[0] / 2 * 1.7 : (Array.isArray(b.影) ? b.影[0] : b.影 || b.暈), h4 = b.炎 ? b.炎[1] * 1.12 : (Array.isArray(b.影) ? b.影[1] : w4), 種 = b.炎 ? (b.大きい ? 6 : 0) + (b.種 || 1) * .37 : 0, 印 = b.炎 ? 0 : b.暈 ? 1 : 2, 色5 = 色を(b.色 || '#ff9c3c');
        [[-1, b.炎 ? 0 : -1], [1, b.炎 ? 0 : -1], [1, 1], [-1, b.炎 ? 0 : -1], [1, 1], [-1, 1]].forEach(function (g) { 炎.push(c[0], c[1], c[2] + (印 === 2 ? .4 : 0), g[0], g[1], w4 * kk, h4 * kk, 印, 種, 色5[0], 色5[1], 色5[2]); });
        if (b.炎) { 記.ゆれる = true; 広げる([c[0] - w4 * .6 * kk, c[1], c[2]]); 広げる([c[0] + w4 * .6 * kk, c[1], c[2] + h4 * kk]); } if (b.影) { 広げる([c[0] - w4 * kk, c[1] - h4 * kk, c[2]]); 広げる([c[0] + w4 * kk, c[1] + h4 * kk, c[2]]); }
        if (b.暈) { 広げる([c[0] - w4 * .75 * kk, c[1], c[2] - w4 * .75 * kk]); 広げる([c[0] + w4 * .75 * kk, c[1], c[2] + w4 * .75 * kk]); }
      }
    }
    記.形.forEach(function (b) { 部品(b, null); }); if (境[0] > 境[1]) 境 = [0, 1, 0, 1, 0, 1];
    // 影（印 2）は 先に描くので 前へ寄せておく
    var 影列 = [], 光列 = []; for (var i = 0; i < 炎.length; i += 72) (炎[i + 7] === 2 ? 影列 : 光列).push.apply(炎[i + 7] === 2 ? 影列 : 光列, 炎.slice(i, i + 72));
    function 渡す(a) { if (!a.length) return null; var v = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, v); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(a), gl.STATIC_DRAW); return v; }
    return 記.網 = { 濃: 渡す(濃), 濃数: 濃.length / 18, 透: 渡す(透), 透数: 透.length / 18, 影: 渡す(影列), 影数: 影列.length / 12, 光: 渡す(光列), 光数: 光列.length / 12, 境: 境 };
  }
  function 境を(名) { var 記 = 一覧[名]; if (!記) return null; if (!記.網) { if (!道具を出す() || 失) return null; 網を作る(名); } return 記.網.境; }
  // ---------------- 1枚を描く: v = { 目, O（板の下のまん中）, U, V, N, 幅, 高, px幅, px高, A（形 → 部屋）, B（向き） }
  var 調たち = { 昼: [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], 夜: [[.07, .06, .24, .93], [.3, .27, .64, 0], [.8, .77, .98, 0]], 金: [[.17, .09, .04, .9], [.6, .39, .19, 0], [1, .86, .58, 0]] };
  function 渡し(本2, バ, 数, 長) { if (!数) return; gl.bindBuffer(gl.ARRAY_BUFFER, バ); var o = 0; for (var i = 0; i < 7; i++) if (i < 本2.列.length) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 本2.列[i][1], gl.FLOAT, false, 長 * 4, o); o += 本2.列[i][1] * 4; } else gl.disableVertexAttribArray(i); gl.drawArrays(gl.TRIANGLES, 0, 数); }
  function 描く(名, v, 時) {
    var 網 = 網を作る(名), E = v.目, U = v.U, V = v.V, N = v.N, EO = 引(E, v.O), h = 内(EO, N), eu = 内(EO, U), ev = 内(EO, V); if (h < 1) return null;
    if (布.width !== v.px幅) 布.width = v.px幅; if (布.height !== v.px高) 布.height = v.px高; gl.viewport(0, 0, v.px幅, v.px高); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    // 投影: s = 目から板の向きへの遠さ。u = eu + (p-E)・U h/s。w = s なので、どの行も p の1次式
    var EN = 内(E, N), s = [-N[0], -N[1], -N[2], EN], 行 = function (軸, e, 中, 半) { var EA = 内(E, 軸), r = []; for (var i = 0; i < 3; i++) r.push(((e - 中) * s[i] + 軸[i] * h) / 半); r.push(((e - 中) * s[3] - EA * h) / 半); return r; }, X = 行(U, eu, 0, v.幅 / 2), Y = 行(V, ev, v.高 / 2, v.高 / 2), 近 = Math.max(1, h - 900), 遠 = h + 1400, za = (遠 + 近) / (遠 - 近), zb = -2 * 遠 * 近 / (遠 - 近), Zr = [s[0] * za, s[1] * za, s[2] * za, s[3] * za + zb];
    var C = [X[0], Y[0], Zr[0], s[0], X[1], Y[1], Zr[1], s[1], X[2], Y[2], Zr[2], s[2], X[3], Y[3], Zr[3], s[3]], Q = 調たち[v.調] || 調たち.昼;
    function 使う(b) { gl.useProgram(b.p); gl.uniformMatrix4fv(b.u.A, false, v.A); gl.uniformMatrix4fv(b.u.C, false, C); gl.uniform3fv(b.u.U, U); if (b.u.V) gl.uniform3fv(b.u.V, V); if (b.u.N) gl.uniform3fv(b.u.N, N); if (b.u.Q0) gl.uniform4fv(b.u.Q0, Q[0]); if (b.u.Q1) gl.uniform4fv(b.u.Q1, Q[1]); if (b.u.Q2) gl.uniform4fv(b.u.Q2, Q[2]); }
    if (網.影数) { 使う(火); gl.uniform3fv(火.u.K, v.K); gl.enable(gl.BLEND); gl.depthMask(false); 渡し(火, 網.影, 網.影数, 12); }
    使う(本); gl.uniformMatrix3fv(本.u.B, false, v.B); gl.uniform3fv(本.u.E, E); gl.uniform2fv(本.u.T, 辺); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, 紙); gl.uniform1i(本.u.S, 0);
    gl.disable(gl.BLEND); gl.depthMask(true); gl.uniform1f(本.u.Z, 0); 渡し(本, 網.濃, 網.濃数, 18);
    if (網.透数) { gl.enable(gl.BLEND); gl.depthMask(false); gl.uniform1f(本.u.Z, 1); 渡し(本, 網.透, 網.透数, 18); }
    if (網.光数) { 使う(火); gl.uniform3fv(火.u.K, v.K); gl.uniform1f(火.u.t, 時); gl.enable(gl.BLEND); gl.depthMask(false); 渡し(火, 網.光, 網.光数, 12); }
    gl.depthMask(true);
    return 布.transferToImageBitmap ? 布.transferToImageBitmap() : createImageBitmap(布);
  }
  function 見せる(c, 写) { if (!写) return; if (写.then) { 写.then(function (b) { 見せる(c, b); }); return; } if (c.width !== 写.width) c.width = 写.width; if (c.height !== 写.height) c.height = 写.height; if (window.ImageBitmapRenderingContext) c.getContext('bitmaprenderer').transferFromImageBitmap(写); else { var x = c.getContext('2d'); x.clearRect(0, 0, c.width, c.height); x.drawImage(写, 0, 0); 写.close(); } c.setAttribute('data-済', ''); 数.描 = 数.描 + 1; }
  var 数 = { 描: 0 }, 始 = performance.now();
  // ---------------- 部屋に飾る
  var 壁の角 = { 奥: 0, 手前: 180, 左: -90, 右: 90 };
  function 組を(場) { var g = 組たち.filter(function (x) { return x.場 === 場; })[0]; if (g) return g; g = { 場: 場, 品々: [], 時: 0, 待ち: 0 }; 組たち.push(g); g.外す = 場.見張る(function (終) { if (終) 場を消す(場); else 追う(g); }); return g; }
  function 場を消す(場) { 組たち = 組たち.filter(function (g) { if (g.場 !== 場) return true; clearTimeout(g.待ち); g.品々 = []; return false; }); }
  function 三(k) { return Array.isArray(k) ? k : [k || 1, k || 1, k || 1]; }
  function 据える(件) { // 板の大きさと、部屋の中の置き場（CSS）を決める
    var 場 = 件.場, o = 件.o, b = 境を(件.名); if (!b) return false; var k = 三(o.倍), c = 件.布, 細 = o.細 || 1.6;
    if (o.札) { var 半 = Math.max(Math.hypot(b[1] - b[0], b[3] - b[2]) * .5, 1) * k[0], 高 = (b[5] - b[4]) * k[2]; 件.全 = Math.max(半 * 2, 高 + 半 * .9) * 1.04; 件.中 = [(b[0] + b[1]) / 2 * k[0], (b[2] + b[3]) / 2 * k[1], (b[4] + b[5]) / 2 * k[2]]; 件.px幅 = 件.px高 = Math.round((o.px || 48) * Math.min(3, Math.max(2, window.devicePixelRatio || 1))); c.style.width = c.style.height = (o.px || 48) + 'px'; return true; }
    var w, h, 奥 = (b[3] - b[2]) * k[1];
    if (o.壁) { 件.前 = o.窓 ? (o.前 == null ? 1 : o.前) : b[3] * k[1] + .5; var 深 = 件.前 - b[2] * k[1], 余 = o.窓 ? 0 : 深 * 2; 件.左 = b[0] * k[0] - 余; 件.右 = b[1] * k[0] + 余; 件.下 = b[4] * k[2]; w = 件.右 - 件.左; h = (b[5] - b[4]) * k[2] + (o.窓 ? 0 : 深 * 1.15); }
    else if (o.窓) { 件.前 = o.前 || 0; 件.左 = b[0] * k[0]; 件.右 = b[1] * k[0]; 件.下 = b[4] * k[2]; w = 件.右 - 件.左; h = (b[5] - b[4]) * k[2]; }
    else { var r = Math.max(Math.hypot(b[0] * k[0], b[2] * k[1]), Math.hypot(b[1] * k[0], b[3] * k[1]), Math.hypot(b[0] * k[0], b[3] * k[1]), Math.hypot(b[1] * k[0], b[2] * k[1])); 件.前 = r + .5; 件.下 = b[4] * k[2]; w = r * 2 * 1.42; 件.左 = -w / 2; 件.右 = w / 2; h = (b[5] - b[4]) * k[2] * 1.04 + r * 2 * 1.12; }
    if (o.細 == null && w * h > 60000) 細 = 1.2; var m = function (x) { return Math.max(8, Math.ceil(x * 細 / 8) * 8); }; 件.px幅 = m(w); 件.px高 = m(h); 件.幅 = w; 件.高 = h;
    c.style.cssText = 'width:' + w.toFixed(1) + 'px;height:' + h.toFixed(1) + 'px;left:' + (-w / 2).toFixed(1) + 'px;top:' + (-h).toFixed(1) + 'px;'; 置き直す(件); return true;
  }
  // 部屋の中の場所: P（形の原点）と 向きの角（度・床の上で時計回り）
  function 所を(件) {
    var o = 件.o, 場 = 件.場, a = o.向 || 0, x = o.x || 0, y = o.y || 0, z = o.z || 0, s = 1;
    if (o.壁) { a = 壁の角[o.壁]; var q = o.壁 === '奥' ? [x, 0] : o.壁 === '手前' ? [場.幅 - x, 場.奥] : o.壁 === '左' ? [0, 場.奥 - x] : [場.幅, x]; x = q[0]; y = q[1]; }
    else if (o.台) { var b = o.台, r = (o.台の回 || 0) * 度, c = Math.cos(r), d = Math.sin(r); s = 件.台倍 = b.小物の倍 || 1; var X = (x * c - y * d) * s, Y = (x * d + y * c) * s; x = b.位.x + X; y = b.位.y + Y; z *= s; a += o.台の回 || 0; }
    return { P: [x, y, z], 角: a, s: s };
  }
  function 置き直す(件) {
    var o = 件.o, c = 件.布, 回 = o.壁 ? 壁の角[o.壁] + 'deg' : o.窓 ? (o.向 || 0) + 'deg' : 'calc(-1*var(--立-角,0deg)' + (o.台の回 ? ' - ' + o.台の回 + 'deg' : '') + ')', q = o.壁 ? 所を(件).P : [o.x || 0, o.y || 0, o.z || 0], 中 = (件.左 + 件.右) / 2;
    c.style.transform = 'translate3d(' + q[0].toFixed(1) + 'px,' + q[1].toFixed(1) + 'px,' + (q[2] + 件.下).toFixed(1) + 'px) rotateZ(' + 回 + ') translate(' + 中.toFixed(1) + 'px,' + 件.前.toFixed(1) + 'px) rotateX(-90deg)';
  }
  function 見方を(件) { // 目と板と形の、部屋の中での場所をそろえる
    var o = 件.o, 場 = 件.場, k = 三(o.倍), E, P, a, U, N, V = [0, 0, 1], O, q;
    if (o.札) { var v = 場 ? 場.見方() : { 角: -24, 傾き: 64 }; q = { 角: o.向 || 0, s: 1 }; P = [0, 0, 0]; var θ = (o.角 == null ? v.角 : o.角) * 度, φ = (o.傾 == null ? Math.min(70, v.傾き) : o.傾) * 度; N = [Math.sin(θ) * Math.sin(φ), Math.cos(θ) * Math.sin(φ), Math.cos(φ)]; U = [Math.cos(θ), -Math.sin(θ), 0]; V = [-Math.sin(θ) * Math.cos(φ), -Math.cos(θ) * Math.cos(φ), Math.sin(φ)]; var ar = q.角 * 度, m = 件.中, cx = m[0] * Math.cos(ar) - m[1] * Math.sin(ar), cy = m[0] * Math.sin(ar) + m[1] * Math.cos(ar), 遠 = 件.全 * 7; O = [cx - V[0] * 件.全 / 2, cy - V[1] * 件.全 / 2, m[2] - V[2] * 件.全 / 2]; E = [cx + N[0] * 遠, cy + N[1] * 遠, m[2] + N[2] * 遠]; }
    else {
      E = 場.目の所(); q = 所を(件); P = q.P; var s = q.s, 固 = o.壁 || o.窓, t = 固 ? q.角 * 度 : -場.見方().角 * 度; U = [Math.cos(t), Math.sin(t), 0]; N = [-Math.sin(t), Math.cos(t), 0]; var 中 = (件.左 + 件.右) / 2 * s, 前 = 件.前 * s; O = [P[0] + U[0] * 中 + N[0] * 前, P[1] + U[1] * 中 + N[1] * 前, P[2] + 件.下 * s]; k = [k[0] * s, k[1] * s, k[2] * s];
    }
    a = q.角 * 度; var ca = Math.cos(a), sa = Math.sin(a);
    return { 目: E, O: O, U: U, V: V, N: N, K: k, 幅: o.札 ? 件.全 : 件.幅 * q.s, 高: o.札 ? 件.全 : 件.高 * q.s, px幅: 件.px幅, px高: 件.px高, 調: o.調, A: [ca * k[0], sa * k[0], 0, 0, -sa * k[1], ca * k[1], 0, 0, 0, 0, k[2], 0, P[0], P[1], P[2], 1], B: [ca / k[0], sa / k[0], 0, -sa / k[1], ca / k[1], 0, 0, 0, 1 / k[2]] };
  }
  function 見えるか(件) { // 裏を向いた壁・画面の外なら描かない
    var o = 件.o; if (o.札) return 件.布.isConnected; if (!件.布.isConnected) return false; var 場 = 件.場, E = 場.目の所(), q = 所を(件);
    if (o.壁 || o.窓) { var t = q.角 * 度, N = [-Math.sin(t), Math.cos(t)], P = q.P; if ((E[0] - P[0]) * N[0] + (E[1] - P[1]) * N[1] < 件.前 + 4) return false; }
    return !場.画面の中 || 場.画面の中(q.P[0], q.P[1], q.P[2] + 件.高 * .4, Math.max(件.幅, 件.高) * .8);
  }
  function 一枚(件, 時) { var v = 見方を(件); 件.前の目 = 整(引(v.目, v.O)); 件.古 = false; 見せる(件.布, 描く(件.名, v, 時 == null ? 件.種 : 時)); }
  function 描けるか() { return !!(gl && 紙 && !失 && !gl.isContextLost()); }
  function 追う(g, 必) {
    if (!描けるか()) return; var 今 = performance.now(); if (!必 && 今 - g.時 < 84) { if (!g.待ち) g.待ち = setTimeout(function () { g.待ち = 0; 追う(g); }, 88); return; }
    var 描 = 0; g.品々.forEach(function (件) {
      if (!件.据 && !(件.据 = 据える(件))) return; if (!見えるか(件)) { 件.古 = true; return; } if (件.前の目 && !件.古) { var v = 見方を(件), d = 内(件.前の目, 整(引(v.目, v.O))); if (d > .99985) return; } // 約1度
      一枚(件); 描++;
    }); if (描) g.時 = 今;
  }
  function 全部描く() { 組たち.forEach(function (g) { g.品々.forEach(function (件) { 件.前の目 = null; 件.古 = true; }); 追う(g, true); }); }
  var 種の数 = 0;
  function 飾る(場, 名, o) {
    if (!一覧[名]) throw new Error('小物「' + 名 + '」は まだない'); o = o || {}; var 件 = { 場: 場, 名: 名, o: o, 布: document.createElement('canvas'), 種: 1 + (種の数++ % 9) * 1.7 }; 件.布.width = 件.布.height = 2; 件.布.className = o.札 ? '小-札' : '小-物'; 件.布.setAttribute('data-小物', 名); 件.布.setAttribute('aria-hidden', 'true'); (o.札 || o.台 || 場.床).appendChild(件.布);
    var g = 組を(場); g.品々.push(件); 絵の具().then(function () { if (g.品々.indexOf(件) < 0) return; if (!g.初) g.初 = setTimeout(function () { g.初 = 0; 追う(g, true); }, 0); }, function () { });
    return { 名: 名, 布: 件.布, 動かす: function (p) { Object.keys(p).forEach(function (k) { o[k] = p[k]; }); if (件.据 && !o.札) 置き直す(件); 件.古 = true; 追う(g); }, 描き直す: function () { 件.据 = false; 件.古 = true; 追う(g, true); }, 消す: function () { g.品々 = g.品々.filter(function (x) { return x !== 件; }); 件.布.remove(); 件.布.width = 件.布.height = 0; } };
  }
  // 火をゆらす: 部屋の刻みから呼ぶ。1秒に 火は8回・ろうそくは4回まで。見えている物だけ。次に呼んでほしいまでの ms を返す（ゆれる物が見えていなければ 0）
  function ゆらす(場) {
    var g = 組たち.filter(function (x) { return x.場 === 場; })[0]; if (!g || !描けるか()) return 0; var 今 = performance.now(), 次 = 0; 場.照らす = 場.照らす || 0;
    g.品々.forEach(function (件) { if (!件.据 || !一覧[件.名].ゆれる || 件.o.止 || !見えるか(件)) return; var 間 = 件.o.速 || 240; 次 = 次 ? Math.min(次, 間) : 間; if (件.揺れた && 今 - 件.揺れた < 間 - 12) return; 件.揺れた = 今; 一枚(件, (今 - 始) / 1000 % 900 + 件.種); if (件.o.光) 件.o.光(.82 + .18 * Math.sin(今 / 170 + Math.sin(今 / 410) * 2.2)); });
    return 次;
  }
  function 絵(名, px, o) { // 1枚の絵（お土産の画面など）。角・傾 で見る向きを変えられる
    var c = document.createElement('canvas'); c.className = '小-絵'; c.setAttribute('data-小物', 名); c.setAttribute('role', 'img'); if (一覧[名]) c.setAttribute('aria-label', 一覧[名].題 || 名); c.width = c.height = 2; o = o || {};
    var 件 = { 場: null, 名: 名, o: { 札: c, px: px || 96, 角: o.角 == null ? -24 : o.角, 傾: o.傾 == null ? 64 : o.傾, 向: o.向 || 0, 調: o.調 }, 布: c, 種: 1 };
    c.描く = function (p) { p = p || {}; ['角', '傾', '向'].forEach(function (k) { if (p[k] != null) 件.o[k] = p[k]; }); return 絵の具().then(function () { if (一覧[名] && (件.据 || (件.据 = 据える(件))) && 描けるか()) 一枚(件); return c; }); }; c.描く().catch(function () { }); return c;
  }
  function 足す(名, 記) { if (!記 || !Array.isArray(記.形)) throw new Error('小物「' + 名 + '」に 形 がない'); 一覧[名] = { 名: 名, 題: 記.題 || 名, 印: 記.印 || '', 置く: 記.置く || ['床', '台', '棚'], 形: 記.形 }; }
  document.addEventListener('visibilitychange', function () { if (!document.hidden && 描けるか()) 組たち.forEach(function (g) { 追う(g); }); });
  道具.小物.預ける({ 飾る: 飾る, 足す: 足す, 絵: 絵, ゆらす: ゆらす, 使える: function () { return 道具を出す(); }, 種類: function (所) { return Object.keys(一覧).filter(function (n) { return !所 || 一覧[n].置く.indexOf(所) >= 0; }).map(function (n) { return { 名: n, 題: 一覧[n].題, 置く: 一覧[n].置く.slice() }; }); }, 印の品: function (字) { if (!字) return ''; return Object.keys(一覧).filter(function (n) { return 一覧[n].印 && 一覧[n].印.indexOf(字.replace(/\uFE0F/g, '')) >= 0; })[0] || ''; }, 大きさ: function (名) { var b = 境を(名); return b && { 三角: Math.round((一覧[名].網.濃数 + 一覧[名].網.透数 + 一覧[名].網.影数 + 一覧[名].網.光数) / 3), 幅: b[1] - b[0], 奥: b[3] - b[2], 高: b[5] - b[4] }; }, 数: function () { return { 描: 数.描, 品: 組たち.reduce(function (a, g) { return a + g.品々.length; }, 0), 画素: 組たち.reduce(function (a, g) { return a + g.品々.reduce(function (b, x) { return b + x.布.width * x.布.height; }, 0); }, 0) }; } });
});
