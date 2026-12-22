#!/usr/bin/env bash
# 12-23 小窓 v3.0 の試し（エミュレータ）。結果は out/v3/。
#  ・寝ている子にさわってメニューを開く・閉じる（5人・左右のはし・横向き）で、絵の全部が枠に入っているか。写しと「動画のどこに絵があるか」を残し、あとで画素でくらべる
#  ・前の版（komado-build 枝の分）でも同じことをして、けんじの見た切れ方が出るか
#  ・2本の指で大きさ（下限・上限・覚える・上書きしても残る・メニューが開かない）　・写真を選ぶ間は引っこみ、終わる・やめる・戻らない のどれでも元に戻る
set -x
P=jp.kenji.komado2; D=out/v3; mkdir -p $D; T=$D/試し.txt; : > $T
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
picktest() {
say "== 写真を選ぶ ($1)"
[ $1 = 前 -o -n "$HAYAI" ] && for k in 1 2 3 4 5 6; do adb exec-out screencap -p > /tmp/s$k.png; adb push /tmp/s$k.png /sdcard/Pictures/tameshi$k.png; adb shell am broadcast -a android.intent.action.MEDIA_SCANNER_SCAN_FILE -d file:///sdcard/Pictures/tameshi$k.png; sleep 1; done; adb shell cmd media_provider scan 2>/dev/null; adb shell am broadcast -a android.intent.action.MEDIA_SCANNER_SCAN_FILE -d file:///sdcard/Download/tameshi1.webp
top() { adb shell dumpsys activity activities | grep -m1 -E 'topResumedActivity|mResumedActivity' | grep -oE '[a-zA-Z0-9_.]+/[a-zA-Z0-9_.]+' | tail -1; }
state() { say "$1: 前の画面 $(top) / $(cdp chat-koe "(function(){var t=document.querySelector('[data-試し=\"字\"]');return '書きかけ='+(t&&t.value)+' 送り='+scrollY+' 選んだ='+(window.__選||'-')})()") / $(adb logcat -d | grep -E 'KOMADO_PICK' | tail -4 | sed 's/.*KOMADO_PICK//' | tr '\n' ' ')"; }
pick() { cdp chat-koe "(function(){window.__選='';var i=document.createElement('input');i.type='file';i.accept='image/*';i.multiple=true;i.onchange=function(){window.__選=i.files.length+'枚 '+[].map.call(i.files,function(f){return f.name+'/'+f.type+'/'+f.size+'/'+new Date(f.lastModified).toISOString().slice(5,16)}).join(',');i.files[0].arrayBuffer().then(function(b){window.__選+=' すぐ読めた'+b.byteLength},function(e){window.__選+=' すぐ読めない'+e.name});setTimeout(function(){[].forEach.call(i.files,function(f){f.arrayBuffer().then(function(b){window.__選+=' 4秒後も読めた'+b.byteLength},function(e){window.__選+=' 4秒後は読めない'+e.name})})},4000)};document.body.appendChild(i);i.click();return '選ぶを押した'})()" >> $T; sleep 4; }
adb shell wm user-rotation lock 0; sleep 4; L=$(adb logcat -d | grep KOMADO_LANTERN | tail -1 | awk '{print $(NF-1), $NF}'); if [ $1 != 前 ]; then for k in 1 2 3; do adb logcat -c; adb shell input tap $L; sleep 3; adb logcat -d | grep -q KOMADO_OPEN_MS && break; sleep 2; done; say "板: $(adb logcat -d | grep KOMADO_OPEN_MS | tail -1 | sed 's/.*KOMADO_OPEN_MS//')"; fi   # 前の版は板が上にかぶって押せないので、板を閉じたまま選ぶ
say "$(cdp chat-koe "(function(){var t=[].slice.call(document.querySelectorAll('textarea')).filter(function(e){return !e.closest('[data-窓]')})[0];if(!t)return '欄なし';t.setAttribute('data-試し','字');t.value='書きかけのことば';t.dispatchEvent(new Event('input',{bubbles:true}));return '欄あり'})()")"; shot 選$1_0_開いている
pick; shot 選$1_1_選ぶ画面; state 選んでいる間; adb shell input keyevent KEYCODE_BACK; sleep 2; shot 選$1_2_やめた; state やめた
pick; adb shell uiautomator dump /sdcard/u.xml >/dev/null; adb pull /sdcard/u.xml $D/選ぶ画面.xml; XY=$(node -e "
const s=require('fs').readFileSync('$D/選ぶ画面.xml','utf8');const m=[...s.matchAll(/<node[^>]*?(?:text|content-desc)=\"([^\"]*)\"[^>]*?bounds=\"\[(\d+),(\d+)\]\[(\d+),(\d+)\]\"/g)].find(x=>/tameshi/.test(x[0]))||[...s.matchAll(/<node[^>]*bounds=\"\[(\d+),(\d+)\]\[(\d+),(\d+)\]\"[^>]*>/g)].filter(x=>/clickable=\"true\"/.test(x[0])&&/(thumb|Photo taken|item_root)/i.test(x[0])).map(x=>[0,0,x[1],x[2],x[3],x[4]])[0];if(m)console.log(Math.round((+m[2]+ +m[4])/2),Math.round((+m[3]+ +m[5])/2))"); say "押す所 $XY"
node -e "
const s=require('fs').readFileSync('$D/選ぶ画面.xml','utf8');[...s.matchAll(/<node[^>]*>/g)].map(x=>x[0]).filter(x=>/content-desc=\"(Photo|Screenshot|Image|Media|Video)[^\"]*taken/i.test(x)).slice(0,6).forEach(x=>{const m=/bounds=\"\[(\d+),(\d+)\]\[(\d+),(\d+)\]\"/.exec(x);console.log(Math.round((+m[1]+ +m[3])/2),Math.round((+m[2]+ +m[4])/2))})" > /tmp/xy; say "押す写真 $(wc -l < /tmp/xy) 枚"; while read a b; do adb shell input tap $a $b < /dev/null; sleep 0.4; done < /tmp/xy; [ -s /tmp/xy ] || adb shell input tap $XY; sleep 2; shot 選$1_3_押した; adb shell uiautomator dump /sdcard/u.xml >/dev/null; adb pull /sdcard/u.xml $D/選ぶ画面2.xml; XY=$(node -e "
const s=require('fs').readFileSync('$D/選ぶ画面2.xml','utf8');const m=[...s.matchAll(/<node[^>]*?text=\"([^\"]*)\"[^>]*?bounds=\"\[(\d+),(\d+)\]\[(\d+),(\d+)\]\"/g)].find(x=>/^(Add|Add \(1\)|SELECT|Select|Open|Done)/.test(x[1]));if(m)console.log(Math.round((+m[2]+ +m[4])/2),Math.round((+m[3]+ +m[5])/2))"); [ -n "$XY" ] && adb shell input tap $XY; sleep 8; shot 選$1_4_選んだ; state 選んだ
if [ $1 != 前 ]; then for q in 2 3 4; do pick; while read a b; do adb shell input tap $a $b < /dev/null; sleep 0.3; done < /tmp/xy; sleep 1; adb shell input tap $XY; sleep 8; state "選んだ${q}回目"; done; fi
pick; adb shell input keyevent KEYCODE_HOME; sleep 2; shot 選$1_5_戻らずホーム; state 戻らずホーム; adb shell input tap $L; sleep 3; shot 選$1_6_灯で戻った; state 灯で戻った
}
SZ=$(adb shell wm size | grep -oE '[0-9]+x[0-9]+' | tail -1); W=${SZ%x*}; H=${SZ#*x}; say "画面 $W x $H 細かさ $(adb shell wm density)"

if [ -z "$HAYAI" ] && [ -s out/前の版.apk ]; then # ---------- 前の版: 同じこわれ方が出るか
  start out/前の版.apk; say "== 前の版 $(adb shell dumpsys package $P | grep versionName)"
  put mascotScale 1.75; kid セツナ セツナ_; pose 寝る; sleep 2; shot 前_1_寝る
  M=$(adb logcat -d | grep KOMADO_MASCOT | tail -1 | awk '{print $(NF-1), $NF}'); say "マスコット $M"
  adb shell input tap $M; sleep 3; shot 前_2_メニュー; adb shell input keyevent KEYCODE_BACK; sleep 2; shot 前_3_閉じた
  adb shell input keyevent KEYCODE_BACK; sleep 1; slow 前; adb shell input keyevent KEYCODE_BACK; sleep 2; slow 前二
  picktest 前
  adb uninstall $P
fi

start out/komado2-debug-mihon.apk; say "== 今の版 $(adb shell dumpsys package $P | grep versionName)"
put mascotScale 1.75
at() { set -- $(fit) ; echo "$1 $2 $3 $4"; }
center() { set -- $(at); echo "$(( $1 + $3 / 2 )) $(( $2 + $4 * 3 / 4 ))"; }
[ -n "$HAYAI" ] || for x in ${MINNA:-セツナ:セツナ_:寝る 愛莉:愛莉_星空ドレス_:寝る 奈央:奈央_メイド服_:寝る}; do
  IFS=: read n m q <<< "$x"; kid $n $m
  for side in 左 右; do
    pose 立つ; sleep 1; C=$(center); [ $side = 左 ] && X=5 || X=$((W-5)); adb shell input swipe $C $X $((H*62/100)) 500; sleep 1
    pose $q; sleep 1.5; rec ${m}${side}_1_$q
    adb shell input tap $(center); sleep 0.6; shot ${m}${side}_2_開く途中; sleep 2.4; rec ${m}${side}_3_メニュー
    pose $q; sleep 1.5; rec ${m}${side}_4_メニュー中に$q
    adb shell input keyevent KEYCODE_BACK; sleep 1.5; rec ${m}${side}_5_閉じた
    sleep 1; adb shell input tap $(center); sleep 2; adb shell input keyevent KEYCODE_BACK; sleep 1.5; rec ${m}${side}_6_もう一度
  done
done
kid セツナ セツナ_; [ -n "$HAYAI" ] || { slow 今; slow 今二; }
# 寝ている子にさわってメニューを開く・閉じるを録画（一瞬でも消えないか。あとで1こまずつ見る）
adb shell "screenrecord --time-limit 24 /sdcard/r.mp4" & R=$!; sleep 1.5; for k in 1 2 3; do pose 寝る; sleep 2; adb shell input tap $(center); sleep 2.2; adb shell input keyevent KEYCODE_BACK; sleep 1.5; done; wait $R; sleep 1; adb pull /sdcard/r.mp4 $D/寝て開く.mp4
say "== 設定の大きさ"; pose 立つ; sleep 1; adb shell input swipe $(center) $((W/2)) $((H*55/100)) 500; sleep 1
slide() { local c=""; [ -n "$2" ] && c="e.dispatchEvent(new Event('change',{bubbles:true}));"; say "つまみ $(cdp chat-koe "(function(){var e=document.querySelector('.ma-大きさ input');if(!e)return 'つまみが無い';e.value='$1';e.dispatchEvent(new Event('input',{bubbles:true}));${c}return e.value+' 小窓='+YadoKomado.getSetting('mascotScale')})()")"; }
rec 大_0; slide 2.5; sleep 1; rec 大_1_つまみの途中; slide 3 1; sleep 1; rec 大_2_立つ; pose 寝る; sleep 1.5; slide 1.5 1; sleep 1.5; rec 大_3_寝る; slide 2.5 1; sleep 1.5; rec 大_4_寝る大; put mascotMotion "'愛莉_星空ドレス_'"; sleep 6; rec 大_5_子を替えた; put mascotMotion "''"; sleep 3; rec 大_6_止まった絵; slide 1.2 1; sleep 1.5; rec 大_7_止まった絵小; put mascotMotion "'セツナ_'"; sleep 6; slide 1.75 1; sleep 1; rec 大_8_もどした
say "== 横向き"   # 設定アプリは重ね窓を隠し、ホームは縦のまま。横に回るアプリを順に試す
for a in "-a android.intent.action.MAIN -c android.intent.category.APP_CONTACTS" "-a android.intent.action.VIEW_DOWNLOADS" "-a android.settings.SETTINGS"; do
  adb shell am start $a; sleep 4; adb shell settings put system accelerometer_rotation 0; adb shell settings put system user_rotation 0; sleep 1; adb shell settings put system user_rotation 1; sleep 5; Y=$(adb shell dumpsys window displays | grep -oE 'cur=[0-9]+x[0-9]+' | head -1); say "横に回す $a → $Y $(fit)"; fit | grep -q 'area 2[0-9][0-9][0-9]x' && break; done
yoko() { pose 寝る; sleep 1.5; rec 横$1_1_寝る; adb shell input tap $(center); sleep 1; shot 横$1_2_開いた; sleep 2; rec 横$1_3_メニュー; pose 寝る; sleep 1.5; rec 横$1_4_メニュー中に寝る; adb shell input keyevent KEYCODE_BACK; sleep 1.5; rec 横$1_5_閉じた; }
yoko 右; pose 立つ; sleep 1; adb shell input swipe $(center) 60 500 500; sleep 1; yoko 左; pose 立つ; sleep 1; adb shell input swipe $(center) $((H/2)) 500 500; sleep 1; yoko 中
adb shell input tap $(center); sleep 3; adb shell settings put system user_rotation 0; sleep 4; rec 横_メニューのまま縦に; adb shell input keyevent KEYCODE_BACK; sleep 2
adb shell input keyevent KEYCODE_HOME; sleep 2; rec 縦に戻した

if [ -z "$HAYAI" ]; then
say "== 2本の指"; adb root; sleep 4; adb wait-for-device; adb reverse tcp:8788 tcp:8788; sleep 1
EV=$(adb shell getevent -pl | tr -d '\r' | awk '/add device/{d=$NF} /name:/{if($0 ~ /virtio_input_multi_touch_1"/){print d; exit}}'); MX=$(adb shell getevent -pl $EV | tr -d '\r' | grep ABS_MT_POSITION_X | sed 's/.*max \([0-9]*\).*/\1/'); MY=$(adb shell getevent -pl $EV | tr -d '\r' | grep ABS_MT_POSITION_Y | sed 's/.*max \([0-9]*\).*/\1/'); say "指の口 $EV $MX $MY"
pinch() { node .github/yubi.js $EV $MX $MY $W $H "$1" "$2" > /tmp/y.sh; adb push /tmp/y.sh /data/local/tmp/y.sh >/dev/null; adb shell sh /data/local/tmp/y.sh; sleep 2; }
two() { set -- $(at) $1; local cx=$(($1+$3/2)) cy=$(($2+$4/2)); echo $cx $cy; }
put mascotScale 1; pose 立つ; sleep 1; C=$(center); adb shell input swipe $C $((W/2)) $((H/2)) 500; sleep 1; rec 指_0
adb logcat -c; put mascotScale 1.01; sleep 1; read cx cy <<< $(two)
pinch "$cx,$cy>$cx,$((cy-120))" "$((cx+150)),$((cy+150))>$((cx+300)),$((cy+420))"; rec 指_1_広げた; say "$(adb logcat -d | grep -E 'KOMADO_(PINCH|KIND|OPEN)')"
read cx cy <<< $(two); pinch "$cx,$cy>$((cx+90)),$((cy+90))" "$((cx+260)),$((cy+260))>$((cx+110)),$((cy+110))"; rec 指_2_つまんだ; say "$(adb logcat -d | grep -E 'KOMADO_(PINCH|KIND|OPEN)' | tail -3)"
for k in 1 2 3; do read cx cy <<< $(two); pinch "$cx,$cy>$cx,$((cy-10))" "$((cx+40)),$((cy+60))>$((cx+400)),$((cy+800))"; done; rec 指_3_上限; pose 寝る; sleep 1.5; rec 指_4_上限で寝る; adb shell input tap $(center); sleep 3; rec 指_5_上限でメニュー; pose 寝る; sleep 1.5; rec 指_5b_上限でメニュー中に寝る; adb shell input keyevent KEYCODE_BACK; sleep 2; rec 指_5c_閉じて元の大きさ; pose 立つ; sleep 1
for k in 1 2 3 4; do read cx cy <<< $(two); pinch "$cx,$cy>$cx,$cy" "$((cx+500)),$((cy-500))>$((cx+40)),$((cy-40))"; done; rec 指_6_下限; say "$(adb logcat -d | grep KOMADO_PINCH | tail -8)"
B=$(at); adb shell input swipe $(center) $((W/3)) $((H/3)) 500; sleep 1; say "下限で引いた: $B → $(at)"; adb logcat -c; adb shell input tap $(center); sleep 3; say "下限で押した: $(adb logcat -d | grep KOMADO_OPEN_MS | tail -1)"; adb shell input keyevent KEYCODE_BACK; sleep 2
read cx cy <<< $(two); pinch "$cx,$cy>$cx,$((cy-20))" "$((cx+60)),$((cy+60))>$((cx+240)),$((cy+240))"; say "宿のつまみ $(cdp chat-koe "document.querySelector('.ma-大きさ input').value")"; S=$(cdp chat-koe "YadoKomado.getSetting('mascotScale')"); adb install -r -g out/komado2-debug-mihon.apk; adb shell am start -W -n $P/.MainActivity; sleep 12; adb shell input keyevent KEYCODE_HOME; sleep 3; say "上書きの前 $S → 後 $(cdp chat-koe "YadoKomado.getSetting('mascotScale')") 枠 $(fit)"

fi
picktest 今
adb logcat -d | grep -E 'KOMADO|AndroidRuntime|FATAL' > $D/ログ.txt
true
