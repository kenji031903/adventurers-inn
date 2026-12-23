#!/usr/bin/env bash
# 12-23 板の下が透ける（けんじの写真）の試し（エミュレータ、小窓でまるごとの宿 → 回せる部屋 → チャットを開け閉め）。結果は out/板.txt と写し
P=jp.kenji.komado2; O=out; mkdir -p $O; T=$O/板.txt; : > $T
node --no-warnings .github/inn-server.mjs 8788 > $O/見本の宿.log 2>&1 & adb reverse tcp:8788 tcp:8788
say() { echo "$*" | tee -a $T; }
cdp() { PID=$(adb shell pidof $P | tr -d '\r'); adb forward tcp:9222 localabstract:webview_devtools_remote_$PID >/dev/null; timeout 20 node .github/cdp.js 9222 "$1" "$2"; }
sha() { adb exec-out screencap -p > $O/$1.png; }
adb shell settings put secure immersive_mode_confirmations confirmed
adb install -r -g $O/komado2-debug-mihon.apk; adb shell appops set $P SYSTEM_ALERT_WINDOW allow; adb logcat -c; adb shell am start -W -n $P/.MainActivity; for t in $(seq 1 40); do adb logcat -d | grep -q KOMADO_WARM && break; sleep 1; done; sleep 4
cdp chat-koe "(function(){localStorage.setItem('チャットと声/宿の広間/立体','\"${RITTAI:-1}\"');var 着={愛莉:['愛莉_星空ドレス_',['立つ','歩く','話す','座る']],ミスト:['ミスト_騎士の服_',['立つ','歩く','話す','座る']],奈央:['奈央_メイド服_',['立つ','歩く','話す']]};for(var k in 着){var g={};着[k][1].forEach(function(p){g[p]={絵:'絵/動き5_'+着[k][0]+p+'.webp',動く:'gh:'+着[k][0]+p+'.webm'}});localStorage.setItem('チャットと声/宿の広間/服/'+k,JSON.stringify({絵:g['立つ'].絵,動く:g['立つ'].動く,ポーズ:g}))}location.reload();return 1})()"
sleep 15; say "版 $(cdp chat-koe "[document.documentElement.hasAttribute('data-小窓'),innerWidth,innerHeight,devicePixelRatio,document.querySelector('.広-根').hasAttribute('data-立体'),(document.body.innerText.match(/12\\d\\d-\\d{4}/)||[''])[0]].join(' ')")"; sha 0_部屋; adb shell dumpsys meminfo $P | grep -E "GL mtrack|EGL|TOTAL PSS|Graphics" | tee -a $T
for k in 1 2 3 4 5; do cdp chat-koe "(document.querySelector('.土台-灯').click(),1)" >/dev/null; sha ${k}_a開いてすぐ; sleep 2; sha ${k}_b開いた; [ $k = 1 ] && { sleep 5; sha 1_c待った; adb shell dumpsys meminfo $P | grep -E "GL mtrack|EGL|TOTAL PSS|Graphics" | tee -a $T; }; cdp chat-koe "(document.querySelector('.土台-灯').click(),1)" >/dev/null; sleep 0.3; sha ${k}_d閉じてすぐ; sleep 2; sha ${k}_e部屋; done
adb logcat -d | grep -iE "tile memory|FATAL EXCEPTION|OutOfMemory" | sort | uniq -c | head -5 >> $T; true
