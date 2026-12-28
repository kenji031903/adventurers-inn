#!/usr/bin/env bash
# 12-23 小窓 v3.0 の試し（エミュレータ）。結果は out/v3/。
#  ・寝ている子にさわってメニューを開く・閉じる（5人・左右のはし・横向き）で、絵の全部が枠に入っているか。写しと「動画のどこに絵があるか」を残し、あとで画素でくらべる
#  ・前の版（komado-build 枝の分）でも同じことをして、けんじの見た切れ方が出るか
#  ・2本の指で大きさ（下限・上限・覚える・上書きしても残る・メニューが開かない）　・写真を選ぶ間は引っこみ、終わる・やめる・戻らない のどれでも元に戻る
set -x
P=jp.kenji.komado2; D=out/yubi; mkdir -p $D; T=$D/試し.txt; : > $T
say() { echo "$*" >> $T; }
shot() { adb exec-out screencap -p > "$D/$1.png"; }
cdp() { PID=$(adb shell pidof $P | tr -d '\r'); adb forward tcp:9222 localabstract:webview_devtools_remote_$PID >/dev/null; timeout 20 node .github/cdp.js 9222 "$1" "$2"; }
fit() { adb logcat -d -s KOMADO:V | grep KOMADO_FIT | tail -1 | sed 's/.*KOMADO_FIT //' | tr -d '\r'; }
測る="(function(){var v=document.querySelector('video.今');if(!v)return '絵なし';var c=document.createElement('canvas'),k=240/v.videoHeight;c.height=240;c.width=Math.round(v.videoWidth*k);var x=c.getContext('2d');x.drawImage(v,0,0,c.width,c.height);var a=x.getImageData(0,0,c.width,c.height).data,l=1e9,t=1e9,r=-1,b=-1;for(var i=3,n=0;i<a.length;i+=4,n++)if(a[i]>60){var X=n%c.width,Y=(n/c.width)|0;if(X<l)l=X;if(X>r)r=X;if(Y<t)t=Y;if(Y>b)b=Y}return JSON.stringify({m:今,向:document.body.getAttribute('data-向き')||'1',v:[v.videoWidth,v.videoHeight],w:[innerWidth,innerHeight],box:[l/c.width,t/c.height,(r+1)/c.width,(b+1)/c.height]})})()"
pose() { cdp '!chat-koe' "(function(){clearTimeout(時計);見せる('$1',function(){});return '$1'})()" >> $T; }
rec() { shot "$1"; say "写 $1 | $(fit) | $(cdp '!chat-koe' "$測る")"; }
put() { say "$(cdp chat-koe "YadoKomado.setSetting('$1',JSON.stringify($2))")"; }
start() { adb install -r -g "$1"; adb shell appops set $P SYSTEM_ALERT_WINDOW allow; adb shell pm grant $P android.permission.RECORD_AUDIO; adb shell pm grant $P android.permission.POST_NOTIFICATIONS; adb logcat -c
  adb shell am start -W -n $P/.MainActivity; for t in $(seq 1 40); do adb logcat -d | grep -q KOMADO_READY_MS && break; sleep 1; done; sleep 4; adb shell input keyevent KEYCODE_HOME; sleep 5; }
kid() { put mascot "'$1'"; put mascotMotion "'$2'"; for t in $(seq 1 30); do adb logcat -d | grep -q "KOMADO_MOTION ready $2" && break; sleep 1; done; sleep 1; }
# 本物のスマホは動画の読みこみに時間がかかる。さわって立つ動画が出るのを 0.7秒おくらせて、メニューが先に開く順にする
slow() { cdp chat-koe "window.__ykOpen&&1" >/dev/null; pose 寝る; sleep 1.5; cdp '!chat-koe' "(function(){window.__wake=function(){setTimeout(function(){clearTimeout(時計);見せる('立つ',function(){})},700)};return '立つのを遅らせた'})()" >> $T
  shot 遅_$1_1_寝る; if [[ $1 = 前* ]]; then C=$(adb logcat -d | grep KOMADO_MASCOT | tail -1 | awk '{print $(NF-1), $NF}'); else C=$(center); fi
  adb shell input tap $C; sleep 0.8; shot 遅_$1_2_開いた; sleep 2; shot 遅_$1_3_メニュー; adb shell input keyevent KEYCODE_BACK; sleep 2.5; shot 遅_$1_4_閉じた; }
SZ=$(adb shell wm size | grep -oE '[0-9]+x[0-9]+' | tail -1); W=${SZ%x*}; H=${SZ#*x}; say "画面 $W x $H 細かさ $(adb shell wm density)"
EV=$(adb shell getevent -pl | tr -d '\r' | awk '/add device/{d=$NF} /name:/{if($0 ~ /virtio_input_multi_touch_1"/){print d; exit}}'); MX=$(adb shell getevent -pl $EV | tr -d '\r' | grep ABS_MT_POSITION_X | sed 's/.*max \([0-9]*\).*/\1/'); MY=$(adb shell getevent -pl $EV | tr -d '\r' | grep ABS_MT_POSITION_Y | sed 's/.*max \([0-9]*\).*/\1/'); say "指の口 $EV $MX $MY"
pinch() { node .github/yubi.js $EV $MX $MY $W $H "$1" "$2" > /tmp/y.sh; adb push /tmp/y.sh /data/local/tmp/y.sh >/dev/null; adb shell sh /data/local/tmp/y.sh; sleep 2; }
two() { set -- $(at) $1; local cx=$(($1+$3/2)) cy=$(($2+$4/2)); echo $cx $cy; }
at() { set -- $(fit) ; echo "$1 $2 $3 $4"; }
center() { set -- $(at); echo "$(( $1 + $3 / 2 )) $(( $2 + $4 * 3 / 4 ))"; }
node --no-warnings .github/inn-server.mjs 8788 > /dev/null 2>&1 & adb reverse tcp:8788 tcp:8788; adb root; sleep 3; adb wait-for-device; adb reverse tcp:8788 tcp:8788
KON="今 out/komado2-debug-mihon.apk"; MAE="前 out/mae.apk"; K=0; if [ "$1" = a ]; then L=("$MAE" "$KON" "$MAE" "$KON"); else L=("$KON" "$MAE" "$KON" "$MAE"); fi; for f in "${L[@]}"; do set -- $f; K=$((K+1)); N=$K$1; adb uninstall $P; start $2; say "== $N $(adb shell dumpsys package $P | grep -m1 versionName | tr -d ' \r')"
adb shell wm user-rotation lock 0; sleep 10; put mascotScale 1.75; kid セツナ セツナ_; put mascotScale 1.75; cdp '!chat-koe' "(window.重さ=function(m){return m==='立つ'?1:0},clearTimeout(時計),見せる('立つ',function(){時計=setTimeout(次,5000)}),1)" >> $T; sleep 16
say "初め $(at)"; adb shell input swipe $(center) $((W/2)) $((H/2)) 600; sleep 2; say "引いた $(at)"; shot ${N}_1_引いた
adb logcat -c; put mascotScale 1.76; sleep 3
read cx cy <<< $(two); pinch "$cx,$cy>$cx,$((cy-100))" "$((cx+60)),$((cy+60))>$((cx+260)),$((cy+360))"; say "広げた $(at) $(adb logcat -d | grep KOMADO_PINCH | tail -1 | sed 's/.*KOMADO  : //')"; shot ${N}_3_広げた
read cx cy <<< $(two); pinch "$cx,$cy>$((cx+90)),$((cy+90))" "$((cx+260)),$((cy+260))>$((cx+110)),$((cy+110))"; say "つまんだ $(at) $(adb logcat -d | grep KOMADO_PINCH | tail -1 | sed 's/.*KOMADO  : //')"; shot ${N}_4_つまんだ
put mascotScale 1.75; sleep 4; C=$(center); adb logcat -c; adb shell input tap $C; for t in $(seq 1 24); do adb logcat -d | grep -qE 'KOMADO_OPEN_MS' && break; sleep 0.5; done; sleep 1; say "押した $((t*5/10))秒 所 $C $(adb logcat -d | grep 'KOMADO  :' | grep -vE 'FIT|MASCOT' | tail -3 | sed 's/.*KOMADO  : //' | tr '\n' ' ')"; shot ${N}_5_押した; adb shell input keyevent KEYCODE_BACK; sleep 3; shot ${N}_6_閉じた
say "落ちた数 $(adb logcat -d | grep -c 'FATAL EXCEPTION')"; done; true