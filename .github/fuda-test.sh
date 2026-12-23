#!/usr/bin/env bash
# 12-23 木の札（ランタンと、しまった窓のタブ）の試し（エミュレータ）。結果は out/札.txt と写し。
P=jp.kenji.komado2; O=out; mkdir -p $O; T=$O/札.txt; : > $T
node --no-warnings .github/inn-server.mjs 8788 > $O/見本の宿.log 2>&1 & adb reverse tcp:8788 tcp:8788; sleep 1
say() { echo "$*" | tee -a $T; }
cdp() { PID=$(adb shell pidof $P | tr -d '\r'); adb forward tcp:9222 localabstract:webview_devtools_remote_$PID >/dev/null; timeout 20 node .github/cdp.js 9222 chat-koe "$1" | sed 's/.*→ //'; }
SZ=$(adb shell wm size | grep -oE '[0-9]+x[0-9]+' | tail -1); W=${SZ%x*}; H=${SZ#*x}
aplog() { adb logcat -d | grep "$1" | tail -1 | tr -d '\r' | sed "s/.*$1 //"; }
inn() { cdp "(function(){var d=devicePixelRatio;return [].map.call(document.querySelectorAll('.木札'),function(e){var r=e.getBoundingClientRect();return (e.title||'灯')+' '+Math.round((r.left+r.width/2)*d)+','+Math.round((r.top+r.height/2)*d)+' '+Math.round(r.width*d)+'x'+Math.round(r.height*d)}).join(' / ')+' メニュー='+!document.querySelector('.土台-メニュー').hidden})()"; }
n=0; mi() { n=$((n+1)); say "$(printf %02d $n) $1 | アプリ 灯 $(aplog KOMADO_LANTERN) 札 $(adb logcat -d | grep 'KOMADO_TAB ' | tail -2 | tr -d '\r' | sed 's/.*KOMADO_TAB //' | tr '\n' ';') | 宿 $(inn)"; adb exec-out screencap -p > $O/$(printf %02d $n)_$1.png; }
tab() { adb logcat -d | grep 'KOMADO_TAB ' | grep "$1" | tail -1 | tr -d '\r' | sed 's/.*KOMADO_TAB //' | cut -d' ' -f1,2; }
menu() { local M=$(aplog KOMADO_MASCOT); adb shell input tap $M; sleep 3; }
shimau() { cdp "(__ykOpen('$1',0.44),'開')"; sleep 2; cdp "(function(){var w=[].slice.call(document.querySelectorAll('[data-窓]')).filter(function(e){return !e.hidden&&e.querySelector('[aria-label=\"最小化\"]')}).pop();if(!w)return '窓がない';w.querySelector('[aria-label=\"最小化\"]').click();return 'しまった'})()"; sleep 1; }
adb shell settings put secure immersive_mode_confirmations confirmed; adb shell settings put system accelerometer_rotation 0; adb shell settings put system user_rotation 0
adb install -r -g $O/komado2-debug-mihon.apk; adb shell appops set $P SYSTEM_ALERT_WINDOW allow; adb logcat -c
adb shell am start -W -n $P/.MainActivity; for t in $(seq 1 40); do adb logcat -d | grep -q KOMADO_WARM && break; sleep 1; done; sleep 3; adb shell input keyevent KEYCODE_HOME; sleep 4
say "画面 $W x $H 版 $(adb shell dumpsys package $P | grep versionName | tr -d ' \r')"
shimau デザイン帳; shimau 書く; sleep 3; mi 閉じている
menu; mi メニュー; adb shell input keyevent KEYCODE_BACK; sleep 3; mi メニューを閉じた
say "== アプリの側で引いて動かす"; a=($(tab デザイン帳)); adb shell input swipe ${a[0]} ${a[1]} $((a[0]+20)) $((H*70/100)) 700; sleep 2; mi 引いた; menu; mi 引いてメニュー
say "== 宿の側（メニューを開いたまま）で引いて動かす"; adb shell input swipe 40 $((H*70/100)) 60 $((H*22/100)) 1200; sleep 2; mi 宿で引いた; adb shell input keyevent KEYCODE_BACK; sleep 3; mi 宿で引いて閉じた
say "== 横向き（Chrome の上）"; printf '<!doctype html><meta name=viewport content="width=device-width"><p>yoko' > chat-koe/utsu.html; adb shell "echo '_ --disable-fre --no-default-browser-check --no-first-run' > /data/local/tmp/chrome-command-line"; adb shell am set-debug-app --persistent com.android.chrome
adb shell pm grant com.android.chrome android.permission.POST_NOTIFICATIONS; adb shell am start -n com.android.chrome/com.google.android.apps.chrome.Main -a android.intent.action.VIEW -d http://localhost:8788/chat-koe/utsu.html; sleep 6; adb exec-out screencap -p > $O/yoko0.png; for k in 1 2 3; do adb shell settings put system accelerometer_rotation 0; adb shell settings put system user_rotation 0; sleep 1; adb shell settings put system user_rotation 1; sleep 4; adb shell dumpsys window displays | grep -oE 'cur=[0-9x]+' | head -1 | tee -a $T | grep -q 'cur=2400x1080' && break; done; mi 横; a=($(tab メモ)); adb shell input swipe ${a[0]} ${a[1]} $((a[0]+20)) $((W*75/100)) 700; sleep 2; mi 横で引いた; adb shell settings put system user_rotation 0; sleep 4; mi 縦に戻した
say "== 札を押す"; adb shell input tap $(tab メモ); sleep 3; mi 札を押した; adb shell input keyevent KEYCODE_BACK; sleep 3; mi 戻った
say "== ランタン"; L=($(aplog KOMADO_LANTERN)); adb shell input swipe ${L[0]} ${L[1]} ${L[0]} $((H*60/100)) 700; sleep 2; mi 灯を引いた; adb shell input tap $(aplog KOMADO_LANTERN); sleep 3; mi チャット; adb shell input keyevent KEYCODE_BACK; sleep 3; mi チャットを閉じた
adb logcat -d | grep -cE 'FATAL EXCEPTION' | sed 's/^/落ちた数 /' >> $T; adb logcat -d | grep -E 'KOMADO|FATAL|AndroidRuntime' > $O/logcat.txt; true
