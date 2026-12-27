// 試し: node 試し/聞きとりの数.js — 1分・5分 話し続けた時に /_listen を1分に何回呼ぶか（灰色の字・確定）を、本物の 土台.js のマイクの口と作り物の時計で数える
// 1分・5分 話し続けたときに、1分あたり何回 /_listen を呼ぶか（灰色の字＝仮・確定）を、本物の 土台.js のマイクの口で数える
const fs=require('fs');const src=fs.readFileSync(require('path').join(__dirname,'..','土台.js'),'utf8');
const a=src.indexOf('  var 声の控え = (function () {'); const b=src.indexOf('  // ---------------- 画面と席');
const code=src.slice(a,b);
function run(名, o, 分, 門の型){
  let now=1e12, q=[], id=0;
  const D=class extends Date{constructor(...x){super(...(x.length?x:[now]))} static now(){return now}};
  const st=(f,ms)=>{const i=++id;q.push({i,t:now+Math.max(0,ms||0),f});return i};
  const si=(f,ms)=>{const i=++id;const tick=()=>{f();const it=q.find(x=>x.i===i);};const rec={i,t:now+ms,f:null,iv:ms};rec.f=()=>{f();rec.t=now+ms;q.push(rec)};q.push(rec);return i};
  const ct=i=>{q=q.filter(x=>x.i!==i)};
  const calls=[]; let groq=[]; // Groq の1分10回
  const fetchMock=(url,opt)=>{ const 仮=!!(opt.headers['X-Kari']); const t=now; calls.push({t,仮});
    groq=groq.filter(x=>x>now-60000); let body;
    if(門の型==='ふつう' && groq.length<10){groq.push(now); body={文:'あ',道:'Groq'};}
    else if(仮) body={わけ:'Groq の1分の回数の上限',混雑:true,待つ秒:20,仮:true};
    else body={文:'あ',道:'Cloudflare'};
    return new Promise(ok=>st(()=>ok({ok:true,status:200,headers:{get:()=>'application/json'},json:()=>Promise.resolve(body)}),900));};
  // 声: 4.2秒話して0.7秒黙る、をくり返す
  let proc=null; const sr=48000, 塊=2048, dt=塊/sr*1000;
  const AC=function(){this.sampleRate=sr;this.state='running';this.createMediaStreamSource=()=>({connect(){},disconnect(){}});this.createScriptProcessor=()=>{proc={connect(){},disconnect(){}};return proc};this.destination={};this.close=()=>{};this.resume=()=>{}};
  const win={AudioContext:AC,addEventListener(){}}, doc={hidden:false,addEventListener(){},createElement:()=>({}),head:{appendChild(){}}}; const nav={mediaDevices:{getUserMedia:()=>Promise.resolve({getTracks:()=>[{stop(){}}]})}};
  const env={しまう読む:(k,d)=>d,しまう書く:()=>{},速さの記録:[],つながりを記す:()=>{},口を呼ぶ:()=>Promise.reject('no'),道の札:{聞きとり:{}},声の口:{今の種類:()=>'',さえぎる(){},相づち中か:()=>false,相づち(){}},預かり:{},門の耳を使う:()=>true,門の耳なし:false,門のわけ:''};
  const f=new Function('Date','setTimeout','setInterval','clearTimeout','clearInterval','fetch','window','document','navigator','indexedDB','AbortController','Blob','FileReader',...Object.keys(env),code+'\nreturn マイクの口;');
  const M=f(D,st,si,ct,ct,fetchMock,win,doc,nav,undefined,undefined,class{constructor(p,o){this.size=p[0].byteLength}},undefined,...Object.values(env));
  let 字=0; M.借りる(名,Object.assign({仮の字:()=>{},字になった:(t)=>{if(t)字++}},o)).then(()=>{});
  const end=now+分*60000; let 位相=0;
  // 先に getUserMedia の then を流す
  return Promise.resolve().then(()=>Promise.resolve()).then(()=>{
    const 回す=()=>{ while(now<end){ const 声=(位相%4900)<4200; const x=new Float32Array(塊).fill(声?0.2:0.0); 位相+=dt; now+=dt;
        q.sort((p,r)=>p.t-r.t); const due=q.filter(x=>x.t<=now); q=q.filter(x=>x.t>now); due.forEach(x=>x.f());
        proc && proc.onaudioprocess && proc.onaudioprocess({inputBuffer:{getChannelData:()=>x}}); }
    };
    // Promise の then を挟みながら進める
    function step(){ return new Promise(r=>{ const stop=now+500; while(now<Math.min(end,stop)){ const 声=(位相%4900)<4200; const x=new Float32Array(塊).fill(声?0.2:0.0); 位相+=dt; now+=dt; q.sort((p,r)=>p.t-r.t); const due=q.filter(x=>x.t<=now); q=q.filter(x=>x.t>now); due.forEach(x=>x.f()); proc&&proc.onaudioprocess&&proc.onaudioprocess({inputBuffer:{getChannelData:()=>x}}); } setImmediate(r); }).then(()=> now<end?step():null); }
    return step().then(()=>{ const 分ごと=[]; const t0=end-分*60000; for(let k=0;k<分;k++){ const c=calls.filter(x=>x.t>=t0+k*60000&&x.t<t0+(k+1)*60000); 分ごと.push((c.filter(x=>x.仮).length)+'仮+'+(c.filter(x=>!x.仮).length)+'確'); }
      console.log(名, 門の型, 分+'分:', 分ごと.join(' / '), '計', calls.length); });
  });
}
(async()=>{
 const メモ={いつも録る:true,区切りms:20000,最長ms:30000};
 const 欄={いつも録る:true,区切りms:6000,最長ms:85000};
 for (const 型 of ['ふつう','Groq休み']) { await run('ボイスメモ',メモ,1,型); await run('ボイスメモ',メモ,5,型); await run('入力欄',欄,1,型); await run('入力欄',欄,5,型); }
})();
