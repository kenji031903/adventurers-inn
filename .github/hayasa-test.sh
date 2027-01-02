#!/usr/bin/env bash
# 小窓の試し（エミュレータ）: スマホのホームを押してから、宿が目の前から消えるまでを測る。組は $1（前・後などの名）、アプリは $2、回数は $3、場面は $4（無ければ ぜんぶ）
# 出す物: out/$1/<場面>_<回>.mp4（録画。こまごとの時刻つき）・同じ名の .txt（ホームの鍵の時刻・アプリと Android の記録）
# 場面: ie = ホーム画面の上の小窓、yoso = よそのアプリの上の小窓、maru = まるごと。数えるのは あとで kieru.py
P=jp.kenji.komado2; G=$1; APK=$2; N=${3:-5}; BA=${4:-ie yoso maru}; O=out/$G; mkdir -p $O; T=$O/結果.txt; : > $T
say() { echo "$*" | tee -a $T; }
cdp() { PID=$(adb shell pidof $P | tr -d '\r'); adb forward tcp:9222 localabstract:webview_devtools_remote_$PID >/dev/null; timeout 20 node .github/cdp.js 9222 "${2:-chat-koe}" "$1" | sed 's/^.* → //; s/^"//; s/"$//'; }
logc() { adb logcat -d -s KOMADO:V; }
tou() { logc | grep -a KOMADO_LANTERN | tail -1 | tr -d '\r' | sed 's/.*KOMADO_LANTERN //'; }
pan() { adb shell dumpsys window windows | node -e "
const s=require('fs').readFileSync(0,'utf8'); let r='なし'; for(const w of s.split(/\n(?=  Window #)/)){ if(!/komado2/.test(w.split('\n')[0])||/MainActivity/.test(w.split('\n')[0]))continue; const m=/\bframe=\[(-?\d+),(-?\d+)\]\[(-?\d+),(-?\d+)\]/.exec(w); if(!m||m[3]-m[1]<500||m[4]-m[2]<900)continue; r=/NOT_TOUCHABLE/.test(w)?'しまい':'開き'; } console.log(r)"; }
matu() { for t in $(seq 1 24); do [[ "$($1)" == *"$2"* ]] && return; sleep 0.5; done; }
adb root >/dev/null; sleep 3; adb wait-for-device; pgrep -f inn-server.mjs >/dev/null || { node --no-warnings .github/inn-server.mjs 8788 >/dev/null 2>&1 & }; adb logcat -G 8M; adb reverse tcp:8788 tcp:8788
printf '<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width"><body style="background:#cfe8ff"><h1>yoso</h1>' > chat-koe/utsu.html
adb shell "echo '_ --disable-fre --no-default-browser-check --no-first-run' > /data/local/tmp/chrome-command-line"; adb shell am set-debug-app --persistent com.android.chrome
adb shell settings put secure immersive_mode_confirmations confirmed; adb shell settings put system accelerometer_rotation 0; adb shell settings put system user_rotation 0
adb shell cmd overlay enable-exclusive --category com.android.internal.systemui.navbar.threebutton; sleep 4
adb uninstall $P >/dev/null 2>&1; adb install -r -g $APK >/dev/null; adb shell appops set $P SYSTEM_ALERT_WINDOW allow; adb logcat -c; adb shell am start -W -n $P/.MainActivity >/dev/null
for t in $(seq 1 40); do adb logcat -d | grep -q KOMADO_READY_MS && break; sleep 1; done; sleep 3; adb shell input keyevent KEYCODE_HOME; for t in $(seq 1 25); do adb logcat -d | grep -q KOMADO_WARM && break; sleep 1; done; sleep 3
# 浮かぶ子の歩きを止める（歩くと、消えたかの見分けに混ざる）
say "子を止めた: $(cdp "(window.重さ=function(m){return m==='立つ'?1:0},clearTimeout(時計),見せる('立つ',function(){時計=setTimeout(次,60000)}),'止')" '!chat-koe')"
AKARI="$(tou)"; say "Android $(adb shell getprop ro.build.version.release | tr -d '\r') $(adb shell dumpsys package $P | grep -m1 versionName | tr -d ' \r') 灯 $(tou)"
# ホームの鍵: 本物と同じ道（鍵の機械からの知らせ）で押す。どの機械のどの番号かは、押してみて決める
KEY=; for d in $(adb shell ls /dev/input | tr -d '\r' | sort -u); do [ -n "$KEY" ] && break; for c in 172 102; do adb logcat -c; adb shell "sendevent /dev/input/$d 1 $c 1; sendevent /dev/input/$d 0 0 0; sleep 0.06; sendevent /dev/input/$d 1 $c 0; sendevent /dev/input/$d 0 0 0"; sleep 1.2; logc | grep -aq 'CLOSE homekey' && { KEY="$d $c"; break; }; done; done
say "ホームの鍵: ${KEY:-見つからない（input で押す）}"
cat > /tmp/osu.sh <<'S'
f=/data/local/tmp/h; rm -rf $f; mkdir -p $f
echo "up $(cat /proc/uptime) real $(date +%s.%N)" > $f/t.txt
[ -n "$1" ] && { getevent -c 4 -t /dev/input/$1 > $f/key.txt & E=$!; }
screenrecord --time-limit 5 --size 540x1200 --bit-rate 6000000 $f/r.mp4 & R=$!
sleep 2
echo "osu $(cat /proc/uptime)" >> $f/t.txt
if [ -n "$1" ]; then sendevent /dev/input/$1 1 $2 1; sendevent /dev/input/$1 0 0 0; sleep 0.06; sendevent /dev/input/$1 1 $2 0; sendevent /dev/input/$1 0 0 0; else input keyevent KEYCODE_HOME; fi
wait $R; [ -n "$E" ] && kill $E 2>/dev/null
S
adb push /tmp/osu.sh /data/local/tmp/osu.sh >/dev/null
hakaru() { adb logcat -b all -c; adb shell sh /data/local/tmp/osu.sh $KEY >/dev/null 2>&1; adb pull /data/local/tmp/h/r.mp4 $O/$1.mp4 >/dev/null 2>&1
  { adb shell cat /data/local/tmp/h/t.txt; echo == 鍵; [ -n "$KEY" ] && adb shell cat /data/local/tmp/h/key.txt; echo == 記録; adb logcat -d -v epoch -b main,system,events | grep -aE 'KOMADO|wm_|input_focus|Choreographer|Transition|ActivityTaskManager' ; echo == 順番待ち; adb shell dumpsys activity broadcasts history | grep -a -B3 -A14 'CLOSE_SYSTEM_DIALOGS' | head -60; } | tr -d '\r' > $O/$1.txt
  say "  $1: $(grep -ac 'CLOSE homekey' $O/$1.txt) $(pan)"; }
ie() { adb shell input keyevent KEYCODE_HOME; sleep 1.5; }
yoso() { adb shell am start -n com.android.chrome/com.google.android.apps.chrome.Main -a android.intent.action.VIEW -d http://localhost:8788/chat-koe/utsu.html >/dev/null; sleep 4; }
chatto() { adb shell input tap $AKARI; matu pan 開き; sleep 2.5; }
for i in $(seq 1 $N); do for b in $BA; do case $b in
  ie) ie; chatto; hakaru ie_$i;;
  yoso) yoso; chatto; hakaru yoso_$i;;
  maru) ie; adb shell am start -W -a android.intent.action.MAIN -c android.intent.category.LAUNCHER -n $P/.MainActivity --ez ie true >/dev/null; sleep 4; [ $i = 1 ] && say "頁の大きさ $(cdp "[innerWidth,innerHeight].join('x')")"; hakaru maru_$i; sleep 1;; # アイコンから開いた時
  hoka) yoso; adb shell am start -W -n $P/.MainActivity >/dev/null; sleep 4; hakaru hoka_$i; sleep 1;; # よそのアプリの上から開いた時
esac; sleep 1; done; done
say "落ちた数 $(adb logcat -d | grep -c 'FATAL EXCEPTION')"
