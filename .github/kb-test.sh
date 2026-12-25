#!/usr/bin/env bash
# 12-25 よそのアプリのキーボードを出したまま 灯を押した時の試し（エミュレータ）。結果は out/鍵盤.txt・動画・写し
#  けんじ「前と同じようなバグが出てるかも。キーボードを出したままだとこうなるんだろうね」: 宿は初めから全体の高さ・灯は動かない・チャットは いちばん下。中で打つ時は 欄がキーボードの上に出る
P=jp.kenji.komado2; O=out; mkdir -p $O; T=$O/鍵盤.txt; : > $T
node --no-warnings .github/inn-server.mjs 8788 > $O/見本の宿.log 2>&1 & adb reverse tcp:8788 tcp:8788; sleep 1
say() { echo "$*" | tee -a $T; }
cdp() { PID=$(adb shell pidof $P | tr -d '\r'); adb forward tcp:9222 localabstract:webview_devtools_remote_$PID >/dev/null; timeout 20 node .github/cdp.js 9222 "$1" "$2"; }
atai() { cdp chat-koe "$1" | sed 's/.*→ "//; s/"$//'; }
SZ=$(adb shell wm size | grep -oE '[0-9]+x[0-9]+' | tail -1); W=${SZ%x*}; H=${SZ#*x}; DEN=$(adb shell wm density | grep -oE '[0-9]+' | tail -1)
tou() { adb logcat -d | grep KOMADO_LANTERN | tail -1 | awk '{print $(NF-1), $NF}' | tr -d '\r'; }
kb() { adb shell dumpsys input_method | grep -oE 'mInputShown=(true|false)' | head -1 | cut -d= -f2; }
utsu() { adb shell input tap $((W/3)) $((H*22/100)); sleep 1; [ "$(kb)" = true ] || adb shell input tap $((W/3)) $((H*22/100)); sleep 2; }
ran() { atai "(function(){var a=[].filter.call(document.querySelectorAll('textarea'),function(e){var r=e.getBoundingClientRect();return r.width>60&&r.height>10&&!e.closest('[data-窓]')});if(!a.length)return '';var r=a[a.length-1].getBoundingClientRect(),d=devicePixelRatio;return Math.round((r.left+r.width/3)*d)+' '+Math.round((r.top+r.height/2)*d)+' 下 '+Math.round(r.bottom*d)+' 頁 '+Math.round(innerHeight*d)})()"; }
# 頁の高さと宿の灯の高さを、1コマずつ書きとめる
kaki='(function(){window.__記=[];var 前="";(function f(){if(!window.__記)return;var e=document.querySelector(".土台-灯"),s=innerHeight+"/"+(e?Math.round(e.getBoundingClientRect().top):"-");if(s!==前){前=s;__記.push(Math.round(performance.now())+":"+s)}requestAnimationFrame(f)})();return "ok"})()'
yomu='(function(){var r=(window.__記||[]).map(function(x){return x.split(":")[1]}).join(" ");window.__記=null;var L=[].filter.call(document.querySelectorAll(".ch-列"),function(e){return e.clientHeight>0})[0];return r+" | 列の下まで "+(L?Math.round(L.scrollHeight-L.scrollTop-L.clientHeight):"-")})()'
printf '<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width"><body style="background:#9fd"><textarea style="width:95%%;height:50vh;font-size:20px" placeholder="よその欄"></textarea>' > chat-koe/utsu.html
adb shell "echo '_ --disable-fre --no-default-browser-check --no-first-run' > /data/local/tmp/chrome-command-line"; adb shell am set-debug-app --persistent com.android.chrome
adb shell settings put secure immersive_mode_confirmations confirmed; adb shell settings put secure show_ime_with_hard_keyboard 1; adb shell settings put system accelerometer_rotation 0
adb install -r -g $O/komado2-debug-mihon.apk; adb shell appops set $P SYSTEM_ALERT_WINDOW allow; adb logcat -c
adb shell am start -W -n $P/.MainActivity; for t in $(seq 1 40); do adb logcat -d | grep -q KOMADO_WARM && break; sleep 1; done; sleep 3; adb shell input keyevent KEYCODE_HOME; sleep 4
cdp chat-koe "(__話.差し込む(Array.from({length:30},function(_,i){return{だれ:i%2?'愛莉':'けんじ',文:i+'番の話。'+Array(i%2?30:3).join('長めの文を書く。'),時:Date.now()-9e6+i*1000,部屋:'開発',写し:'kb'+i}})),1)" >/dev/null
say "Android $(adb shell getprop ro.build.version.release) 画面 $W x $H 細かさ $DEN 版 $(adb shell dumpsys package $P | grep versionName | tr -d ' \r')"
adb shell am start -n com.android.chrome/com.google.android.apps.chrome.Main -a android.intent.action.VIEW -d http://localhost:8788/chat-koe/utsu.html; sleep 7
hiraku() { # $1 名
  adb logcat -c; adb shell input keyevent 0 >/dev/null 2>&1; local L="$TOU"; cdp chat-koe "$kaki" >/dev/null
  say "== $1 | 押す前のキーボード $(kb)"; adb shell screenrecord --bit-rate 8000000 --time-limit 7 /sdcard/k.mp4 & local R=$!; sleep 1.5; adb shell input tap $L; sleep 4.5; say "  高さ/灯: $(atai "$yomu") | キーボード $(kb)"; adb exec-out screencap -p > $O/$1.png; wait $R; sleep 1; adb pull /sdcard/k.mp4 $O/$1.mp4 >/dev/null
  say "  $(adb logcat -d | grep -E 'KOMADO_(IME|OTHERKB|OPEN_MS)' | sed 's/.*KOMADO_/KOMADO_/' | tr -d '\r' | tr '\n' ';')"; }
heya() { cdp chat-koe "(function(){var f=[].filter.call(document.querySelectorAll('.土台-話す *'),function(e){return e.children.length===0&&e.textContent.trim()==='セツナ'&&e.getBoundingClientRect().height>0})[0];if(f)f.click();return !!f})()"; sleep 2; }
TOU=$(tou); say "灯 $TOU"
hiraku 0_キーボードなし; adb shell input keyevent KEYCODE_BACK; sleep 2.5
for k in 1 2 3; do utsu; adb exec-out screencap -p > $O/${k}_前.png; hiraku ${k}_出したまま; adb shell input keyevent KEYCODE_BACK; sleep 2.5; done
say "== 部屋の中で開く"; adb shell input tap $TOU; sleep 3; heya; adb shell input keyevent KEYCODE_BACK; sleep 2.5; utsu; hiraku 4_部屋で
adb shell input keyevent KEYCODE_BACK; sleep 2.5
say "== 中で打つ"; utsu; adb shell input tap $TOU; sleep 1.2; say "  開いてすぐ: 欄 $(ran) | キーボード $(kb)"; adb shell input tap $(ran | cut -d' ' -f1,2); sleep 2.5; say "  欄 $(ran) | キーボード $(kb)"; adb shell input text abc; sleep 1; adb exec-out screencap -p > $O/4_すぐ打つ.png
say "  字 $(atai "[].map.call(document.querySelectorAll('textarea'),function(e){return e.value}).filter(Boolean).join('/')")"
adb shell input keyevent KEYCODE_BACK; sleep 2; say "  しまった: 欄 $(ran) | キーボード $(kb)"; adb shell input tap $(ran | cut -d' ' -f1,2); sleep 2.5; say "  もう一度: 欄 $(ran) | キーボード $(kb)"
adb shell input keyevent KEYCODE_BACK; sleep 1.5; adb shell input keyevent KEYCODE_BACK; sleep 2.5
utsu; hiraku 5_打ったあとでまた; adb shell input tap $(ran | cut -d' ' -f1,2); sleep 2.5; say "  打つ: 欄 $(ran) | キーボード $(kb)"
adb shell input keyevent KEYCODE_BACK; sleep 1.5; adb shell input keyevent KEYCODE_BACK; sleep 2.5; for k in 6 7 8 9; do utsu; hiraku ${k}_部屋でまた; adb shell input keyevent KEYCODE_BACK; sleep 2.5; done
adb logcat -d | grep -cE 'FATAL EXCEPTION' | sed 's/^/落ちた数 /' >> $T; rm -f chat-koe/utsu.html; true
