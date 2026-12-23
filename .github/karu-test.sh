#!/usr/bin/env bash
# 12-23 電池の測り（エミュレータ）: 動く服の読みほどき（透明つき webm / 色と透明を並べた mp4）と、小窓のマスコット。結果は out/電池.txt
P=jp.kenji.komado2; O=out; mkdir -p $O karu_tmp; T=$O/電池.txt; : > $T; cp -r .github/karu karu_tmp/karu; cp .github/karu/karu.html karu_tmp/
node --no-warnings .github/inn-server.mjs 8788 > $O/見本の宿.log 2>&1 & adb root; sleep 3; adb wait-for-device; adb reverse tcp:8788 tcp:8788
say() { echo "$*" | tee -a $T; }
snap() { adb shell 'cat /proc/[0-9]*/stat 2>/dev/null; echo; cat /proc/uptime'; }
# 30秒の間に、どのプロセスが 何%（1つの芯で100）使ったか
hakaru() { snap > /tmp/a; sleep ${2:-30}; snap > /tmp/b; say "$1 | $(node -e "
const f=n=>{const s=require('fs').readFileSync(n,'utf8'),r={};for(const l of s.split('\n')){const m=/^(\d+) \((.*)\) \S (.*)/.exec(l);if(m){const p=m[3].split(' ');r[m[1]+' '+m[2]]=(+p[10]+ +p[11]);}}r.T=+s.trim().split('\n').pop().split(' ')[0];return r};
const a=f('/tmp/a'),b=f('/tmp/b'),dt=b.T-a.T,g={};let all=0;for(const k in b){if(k==='T')continue;const d=(b[k]-(a[k]||0))/dt;if(d>.05){const n=k.replace(/^\d+ /,'');g[n]=(g[n]||0)+d;all+=d;}}
console.log('全部 '+all.toFixed(0)+'%  '+Object.entries(g).sort((x,y)=>y[1]-x[1]).slice(0,9).map(x=>x[0]+' '+x[1].toFixed(1)).join(' / '))")"; }
cdp() { PID=$(adb shell pidof $P | tr -d '\r'); adb forward tcp:9222 localabstract:webview_devtools_remote_$PID >/dev/null; timeout 20 node .github/cdp.js 9222 "$1" "$2"; }
put() { cdp chat-koe "YadoKomado.setSetting('$1',JSON.stringify($2))" >/dev/null; }
adb shell settings put secure immersive_mode_confirmations confirmed
adb shell "echo '_ --disable-fre --no-default-browser-check --no-first-run' > /data/local/tmp/chrome-command-line"; adb shell am set-debug-app --persistent com.android.chrome
say "Android $(adb shell getprop ro.build.version.release) / 芯 $(adb shell nproc)"; hakaru 何もしない 20
adb shell am start -n com.android.chrome/com.google.android.apps.chrome.Main -a android.intent.action.VIEW -d http://localhost:8788/chat-koe/index.html; sleep 12 # 入った印をもらう
for q in 'k=止' 'k=透' 'k=詰' 'k=詰&h=12'; do E=$(node -e "console.log(encodeURI('http://localhost:8788/karu_tmp/karu.html?$q'))"); adb shell "am force-stop com.android.chrome; am start -n com.android.chrome/com.google.android.apps.chrome.Main -a android.intent.action.VIEW -d '$E'" ; sleep 12
  adb forward tcp:9333 localabstract:chrome_devtools_remote >/dev/null; timeout 15 node .github/karu/media.js 9333 karu.html >> $T; adb exec-out screencap -p > "$O/${q//[=&]/_}.png"; a=$(timeout 10 node .github/cdp.js 9333 karu.html 'こま()'); hakaru "4本 $q"; say "  こま $a → $(timeout 10 node .github/cdp.js 9333 karu.html 'こま()')"; done
adb shell am force-stop com.android.chrome
adb install -r -g $O/komado2-debug-mihon.apk; adb shell appops set $P SYSTEM_ALERT_WINDOW allow; adb logcat -c; adb shell am start -W -n $P/.MainActivity; for t in $(seq 1 40); do adb logcat -d | grep -q KOMADO_WARM && break; sleep 1; done; sleep 3; adb shell input keyevent KEYCODE_HOME; sleep 5
put mascot "'セツナ'"; put mascotMotion "''"; sleep 5; hakaru "小窓 止まった絵" 30
put mascotShown false; sleep 3; hakaru "小窓 マスコットなし（宿だけ裏にいる）" 30; put mascotShown true
put mascotMotion "'セツナ_'"; sleep 15; timeout 15 node .github/karu/media.js 9222 '!chat-koe' >> $T; hakaru "小窓 動く子" 60
adb shell input keyevent KEYCODE_SLEEP; sleep 5; hakaru "小窓 動く子・画面を消した" 30; adb shell input keyevent KEYCODE_WAKEUP; adb shell wm dismiss-keyguard; sleep 3
adb shell am start -W -n $P/.MainActivity; sleep 15; adb exec-out screencap -p > $O/宿.png; timeout 15 node .github/karu/media.js 9222 chat-koe >> $T; hakaru "宿をまるごと開いた" 30
rm -rf karu_tmp; adb logcat -d -s KOMADO:V AndroidRuntime:E > $O/logcat.txt; true
