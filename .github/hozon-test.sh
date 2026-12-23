#!/usr/bin/env bash
# 12-23 「💾 保存」の試し（エミュレータ）。作り物の絵と動画だけ。結果は out/保存.txt と写し
O=out; P=jp.kenji.komado2; T=$O/保存_$API.txt; mkdir -p $O; : > $T
HOZON=1 node --no-warnings .github/inn-server.mjs 8788 > $O/見本の宿_$API.log 2>&1 & sleep 1
adb root; sleep 3; adb wait-for-device; adb reverse tcp:8788 tcp:8788; adb shell settings put secure immersive_mode_confirmations confirmed
say() { echo "$*" | tee -a $T; }
cdp() { PID=$(adb shell pidof $P | tr -d '\r'); adb forward tcp:9222 localabstract:webview_devtools_remote_$PID >/dev/null; timeout ${2:-60} node .github/cdp.js 9222 chat-koe "$1"; }
J() { cdp "$1" $2 | sed 's/^.* → //'; }
cp chat-koe/絵/セツナ/立ち_元の色.webp /tmp/e.webp; cp chat-koe/絵/愛莉/顔_話す.webm /tmp/v.webm
say "Android $(adb shell getprop ro.build.version.release)"; adb install -r $O/komado2-debug-mihon.apk; adb shell appops set $P SYSTEM_ALERT_WINDOW allow; adb shell pm grant $P android.permission.POST_NOTIFICATIONS; adb shell pm grant $P android.permission.RECORD_AUDIO
adb logcat -c; adb shell am start -W -n $P/.MainActivity >/dev/null; for t in $(seq 1 40); do adb logcat -d | grep -q KOMADO_READY_MS && break; sleep 1; done; sleep 8
say "1 橋と合言葉: $(J "[typeof YadoKomado.saveBegin, !!window.__ykLineKey, typeof __大].join()")"
say "2 合言葉ちがい: [$(J "YadoKomado.saveBegin('x','a.png','image/png','9')")] $(J "YadoKomado.saveChunk('x','','0','AAAA')")"
SEE='window.__見=function(u,n,big){return fetch(u).then(r=>r.blob()).then(b=>{if(big){var z=new Uint8Array(big);for(var i=0;i<big;i+=65536)crypto.getRandomValues(z.subarray(i,Math.min(big,i+65536)));var h=new Uint8Array(9);h[0]=0xEC;h[1]=1;new DataView(h.buffer).setUint32(5,big);b=new Blob([b,h,z],{type:b.type})}window.__b=b;var x=URL.createObjectURL(b);if(window.__幕)__幕.閉じる();return new Promise(ok=>setTimeout(ok,400)).then(()=>{window.__幕=__大({取る:()=>x,動:/webm/.test(n)?()=>function(v){v.muted=true;v.src=x;v.play();return function(){}}:null,保存:()=>({名:n,取る:/webm/.test(n)?p=>{p(1);return Promise.resolve(x)}:null})});return new Promise(ok=>{var r=new FileReader();r.onload=()=>ok(r.result);r.readAsArrayBuffer(b)})}).then(a=>crypto.subtle.digest("SHA-256",a)).then(d=>[].map.call(new Uint8Array(d),x=>("0"+x.toString(16)).slice(-2)).join(""))})}'
PUSH='(function(){var t0=Date.now();document.querySelector(".部-見る [data-保存]").click();return new Promise(ok=>{var f=()=>{var e=document.querySelector(".部-見る-知");if(e&&!e.hidden)ok(e.textContent+" "+(Date.now()-t0)+"ms");else if(Date.now()-t0>90000)ok("終わらない "+document.querySelector(".部-見る [data-保存]").textContent);else setTimeout(f,60)};setTimeout(f,60)})})()'
cdp "$SEE;1" >/dev/null
sum() { adb shell "sha256sum '$1'" 2>&1 | cut -c1-64; }
kuraberu() { A=$(echo "$2" | tr -d '"'); B=$(sum "$3"); [ "$A" = "$B" ] && say "  ✅ $1: 元と同じ（$3）" || say "  ❌ $1: ちがう $A / $B（$3）"; }
H=$(J "__見('絵/セツナ/立ち_元の色.webp','海 写真.webp')"); sleep 2; adb exec-out screencap -p > $O/保存_${API}_1写真.png
say "3 写真: $(J "$PUSH")"; adb exec-out screencap -p > $O/保存_${API}_2写真のあと.png; kuraberu 写真 "$H" "/sdcard/Pictures/冒険者の宿/海 写真.webp"
H=$(J "__見('絵/愛莉/顔_話す.webm','海.webm',60000000)" 90); sleep 3; adb exec-out screencap -p > $O/保存_${API}_3動画.png
adb shell dumpsys meminfo $P | grep -E "TOTAL PSS|Java Heap" >> $T
say "4 動画 60MB: $(J "$PUSH" 120)"; adb exec-out screencap -p > $O/保存_${API}_4動画のあと.png; kuraberu 動画 "$H" "/sdcard/Movies/冒険者の宿/海.webm"; adb shell dumpsys meminfo $P | grep -E "TOTAL PSS|Java Heap" >> $T
H=$(J "__見('絵/セツナ/ポーズ_手をふる.webp','海 写真.webp')"); sleep 1; say "5 同じ名でもう1枚（前のを消さない）: $(J "$PUSH")"; adb shell "ls -la /sdcard/Pictures/冒険者の宿/ /sdcard/Movies/冒険者の宿/" >> $T
say "6 写真の棚に見える（作りかけの印なし）:"; for K in images video; do adb shell "content query --uri content://media/external/$K/media --projection _display_name:relative_path:is_pending:mime_type:_size" | tee -a $T; done
say "7 途中でやめたら残らない: $(J "(function(){var k=__ykLineKey,i=YadoKomado.saveBegin(k,'やめる.png','image/png','999999');var a=YadoKomado.saveChunk(k,i,'0','AAAA'),b=YadoKomado.saveChunk(k,i,'9','AAAA'),c=YadoKomado.saveEnd(k,i);var j=YadoKomado.saveBegin(k,'../../x/やめる2.png','image/png','6');YadoKomado.saveChunk(k,j,'0','AAAA');return JSON.stringify([i.length,a,b,c,YadoKomado.saveEnd(k,j),YadoKomado.saveBegin(k,'大.mp4','video/mp4','900000000000')])})()")"; adb shell "ls /sdcard/Pictures/冒険者の宿/" >> $T
# 今の小窓と同じ道（橋を使わず、門の預かり所 → Android のダウンロード）
H=$(J "__見('絵/愛莉/顔_話す.webm','山の動画.webm',9000000)"); sleep 2; cdp "(window.__ykLineKey='',1)" >/dev/null; adb logcat -c
say "8 門の道 9MB: $(J "$PUSH" 120)"; sleep 12; adb exec-out screencap -p > $O/保存_${API}_5門の道.png; adb shell "ls -la /sdcard/Download/" >> $T; kuraberu "門の道" "$H" "/sdcard/Download/山の動画.webm"; curl -s http://127.0.0.1:8788/s | grep _hozon | sort | uniq -c >> $T; adb logcat -d | grep -E "KOMADO_DOWNLOAD|落とせない" | cut -c1-200 >> $T
adb logcat -d -s KOMADO:V AndroidRuntime:E > $O/logcat_$API.txt; cat $T; true
