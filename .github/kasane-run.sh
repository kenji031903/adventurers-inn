#!/usr/bin/env bash
P=jp.kenji.komado2; adb logcat -G 16M
(adb logcat -b all -v time 2>/dev/null | grep --line-buffered -aE 'am_proc_(died|start|bound)|am_kill|am_crash|am_anr|am_low_memory|killinfo|lowmemorykiller|F DEBUG|Zygote.*exit|has died|Killing [0-9]+|FATAL|KOMADO_LINE|WebViewFactory|ANR in|am_wtf|am_provider_lost' | cut -c1-220 > out/死んだわけ.txt) &
case $1 in
 line*) node --no-warnings .github/inn-server.mjs 8788 > /dev/null 2>&1 & adb reverse tcp:8788 tcp:8788; adb install -r -g out/komado2-debug-mihon.apk; adb shell appops set $P SYSTEM_ALERT_WINDOW allow; bash .github/line-test.sh ;;
 uwagaki35) bash .github/uwagaki34.sh 34 ;;
 uwagaki32) bash .github/uwagaki34.sh 32 ;;
 uwagaki34) bash .github/uwagaki34.sh 34 ;;
 tsunagimae) bash .github/tsunagi-test.sh 前 out/mae.apk ;;
 tsunagi) bash .github/tsunagi-test.sh 今 out/komado2-debug-mihon.apk ;;
 *) bash .github/$1-test.sh ;;
esac; adb shell cat /proc/meminfo | head -3 >> out/死んだわけ.txt; true
