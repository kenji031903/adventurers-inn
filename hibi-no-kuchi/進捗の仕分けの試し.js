// 進捗の行に 作業机の仕分けを添える 足し（足す物.js の 足す進捗）の試し（12-23 セツナ）。本物の Google には触らない。使い方: node hibi-no-kuchi/進捗の仕分けの試し.js <本館の源の 本館.gs>
const fs=require('fs'),vm=require('vm'),{足す}=require('./足す物.js');
const 源=fs.readFileSync(process.argv[2],'utf8');
const 取=s=>{const i=s.indexOf('function honkanProgressRows_()');return s.slice(i,s.indexOf('\n}',i)+2);};
let 失=0;const 見=(n,ok,x)=>{if(!ok)失++;console.log((ok?'✅ ':'❌ ')+n+(ok?'':' '+JSON.stringify(x).slice(0,500)));};
const 走=(関,行々)=>{const 本=行々.map(x=>JSON.stringify(x)).join('\n');const f={getBlob:()=>({getDataAsString:()=>本})};const it=a=>{let i=0;return{hasNext:()=>i<a.length,next:()=>a[i++]};};
 const c=vm.createContext({JSON,Date:class extends Date{static now(){return Date.parse('2026-12-23T12:00:00+09:00')}},Object,String,Array,HONKAN_QBOX4_ID:'q',DriveApp:{getFolderById:()=>({getParents:()=>it([{getFoldersByName:()=>it([{getFilesByName:()=>it([f])}])}])})}});
 vm.runInContext(関,c);return JSON.parse(JSON.stringify(vm.runInContext('honkanProgressRows_()',c)));};
const 旧=取(源),新=取(足す(源).文);見('足した',旧!==新&&/仕分け = \{\}/.test(新));
見('2回目は足さない',足す(足す(源).文).文===足す(源).文);
const 基=[{型:'頼み',番号:7,本文:'進捗の試し',机:'宿',状態:'やっている',日時:'2026-12-23 10:00:00'},{型:'頼み',番号:8,本文:'もう1つ',机:'小窓',状態:'完了',日時:'2026-12-23 09:00:00'}];
見('仕分けの行が無ければ前と同じ',JSON.stringify(走(旧,基))===JSON.stringify(走(新,基)));
const 分=基.concat([{型:'仕分け',種:'見立て',番号:7,日時:'2026-12-23 10:00:01'},{型:'仕分け',番号:7,答え:'分けた',わけ:'外1・作業1',束:[{名:'外の係の束',部品:['a','b'],状:'渡す'},{名:'作業係の束',部品:['c'],状:'待つ'}],渡さないわけ:null,日時:'2026-12-23 10:01:00'},{型:'仕分け',種:'束',番号:7,束:'外の係の束',結果:'x',日時:'2026-12-23 10:20:00'},
 {型:'仕分け',番号:8,答え:'分けた',わけ:'作業1',束:[{名:'作業係の束',部品:['c'],状:'渡す'}],渡さないわけ:'個人情報（電話）',日時:'2026-12-23 09:01:00'},{型:'仕分け',種:'書き直し',番号:8,日時:'2026-12-23 09:02:00'}]);
const r=走(新,分),a=r.行.find(x=>x.頼み==='7'),b=r.行.find(x=>x.頼み==='8');
見('束が済んだら 済み',JSON.stringify(a.仕分け)==='{"答え":"分けた","わけ":"外1・作業1","渡さない":"","束":[{"名":"外の係の束","状":"済み","数":2},{"名":"作業係の束","状":"待つ","数":1}]}',a);
見('渡さないわけが出る',b.仕分け.渡さない==='個人情報（電話）'&&b.仕分け.束.length===1,b);
const 古=基.concat([{型:'仕分け',番号:7,答え:'自分で',わけ:'外の係が止まっている（続けて2回）',日時:'2026-12-23 10:01:00'}]);
const c=走(新,古).行.find(x=>x.頼み==='7');見('前の形の答え（自分で）も出る',c.仕分け.答え==='自分で'&&c.仕分け.束.length===0&&/止まっている/.test(c.仕分け.わけ),c);
const 他=Object.assign({},a);delete 他.仕分け;見('ほかの所は前と同じ',JSON.stringify(他)===JSON.stringify(走(旧,分).行.find(x=>x.頼み==='7')));
console.log(失?'❌ '+失:'✅ 全部');process.exit(失?1:0);
