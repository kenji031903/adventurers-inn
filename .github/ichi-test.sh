#!/usr/bin/env bash
# 12-23 灯（チャットの口）の場所の試し（エミュレータ）。結果は out/場所.txt と写し。
#  けんじ「移動した位置になるようにしたいな」: 指で置いた所に、キーボードが出ても閉じても・返事が来ても・閉じて開いても・横にして戻しても・入れ直しても居るか
#  場所は本物の窓の枠（dumpsys window）で見る。宿の中の灯は頁の座標 × 細かさ
P=jp.kenji.komado2; O=out; mkdir -p $O; T=$O/場所.txt; : > $T
node --no-warnings .github/inn-server.mjs 8788 > $O/見本の宿.log 2>&1 & adb reverse tcp:8788 tcp:8788; sleep 1
say() { echo "$*" | tee -a $T; }
cdp() { PID=$(adb shell pidof $P | tr -d '\r'); adb forward tcp:9222 localabstract:webview_devtools_remote_$PID >/dev/null; timeout 20 node .github/cdp.js 9222 "$1" "$2"; }
SZ=$(adb shell wm size | grep -oE '[0-9]+x[0-9]+' | tail -1); W=${SZ%x*}; H=${SZ#*x}; DEN=$(adb shell wm density | grep -oE '[0-9]+' | tail -1)
# 灯の窓のまん中「x y」（32×60dp の窓）。出ていなければ空
tou() { adb shell dumpsys window windows | node -e "
const s=require('fs').readFileSync(0,'utf8'),k=$DEN/160,out=[];
for(const w of s.split(/\n(?=  Window #)/)){ if(!/komado2/.test(w))continue; const m=/\bframe=\[(-?\d+),(-?\d+)\]\[(-?\d+),(-?\d+)\]/.exec(w); if(!m)continue; const [l,t,r,b]=m.slice(1).map(Number);
 if(Math.abs(r-l-32*k)<4&&Math.abs(b-t-60*k)<4) out.push([Math.round((l+r)/2),Math.round((t+b)/2)]);}
console.log(out.length?out[0][0]+' '+out[0][1]:'')"; }
# 宿の中の灯のまん中（端末の点）と、頁の高さ
naka() { cdp chat-koe "(function(){var e=document.querySelector('.土台-灯'),r=e.getBoundingClientRect(),d=devicePixelRatio;return Math.round((r.left+r.width/2)*d)+' '+Math.round((r.top+r.height/2)*d)+' 高 '+Math.round(innerHeight*d)+' 話す '+document.documentElement.hasAttribute('data-話す')})()" | sed 's/.*→ "//; s/"$//'; }
kb() { adb shell dumpsys input_method | grep -oE 'mInputShown=(true|false)' | head -1 | cut -d= -f2; }
# 打つ欄の下のはし（端末の点）。キーボードの上に出ているか
ranshita() { cdp chat-koe "(function(){var a=[].filter.call(document.querySelectorAll('textarea'),function(e){var r=e.getBoundingClientRect();return r.width>60&&r.height>10&&!e.closest('[data-窓]')});return a.length?''+Math.round(a[a.length-1].getBoundingClientRect().bottom*devicePixelRatio):'-'})()" | sed 's/.*→ "//; s/"$//'; }
n=0; mi() { n=$((n+1)); say "$(printf %02d $n) $1 | 灯 $(tou) | 宿の灯 $(naka) | 打つ欄の下 $(ranshita) | キーボード $(kb)"; adb exec-out screencap -p > $O/$(printf %02d $n)_$1.png; }
# 灯をつかんで、その高さへ
drag() { local a=($(tou)); adb shell input swipe ${a[0]} ${a[1]} ${a[0]} $1 700; sleep 1.5; }
nakadrag() { local a=($(naka)); adb shell input swipe ${a[0]} ${a[1]} ${a[0]} $1 700; sleep 1.5; }
akeru() { adb shell input tap $(tou); sleep 3; }
ran() { cdp chat-koe "(function(){var a=[].filter.call(document.querySelectorAll('textarea'),function(e){var r=e.getBoundingClientRect();return r.width>60&&r.height>10&&!e.closest('[data-窓]')});if(!a.length)return '';var r=a[a.length-1].getBoundingClientRect(),d=devicePixelRatio;return Math.round((r.left+r.width/3)*d)+' '+Math.round((r.top+r.height/2)*d)})()" | sed 's/.*→ "//; s/"$//'; }
start() { adb install -r -g $O/komado2-debug-mihon.apk; adb shell appops set $P SYSTEM_ALERT_WINDOW allow; adb logcat -c
  adb shell am start -W -n $P/.MainActivity; for t in $(seq 1 40); do adb logcat -d | grep -q KOMADO_WARM && break; sleep 1; done; sleep 3; adb shell input keyevent KEYCODE_HOME; sleep 4; }
# よそのアプリ = Chrome で、字を打つ欄だけの頁（連絡先や設定のアプリは重ね窓を隠すので使えない）
hoka() { adb shell am start -n com.android.chrome/com.google.android.apps.chrome.Main -a android.intent.action.VIEW -d http://localhost:8788/chat-koe/utsu.html; sleep 6; XY="$((W/3)) $((H*22/100))"; }
heya() { cdp chat-koe "(function(){var f=[].filter.call(document.querySelectorAll('.土台-話す *'),function(e){return e.children.length===0&&e.textContent.trim()==='セツナ'&&e.getBoundingClientRect().height>0})[0];if(f)f.click();return !!f})()"; sleep 2; }
printf '<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width"><textarea style="width:95%%;height:50vh;font-size:20px" placeholder="よその欄"></textarea>' > chat-koe/utsu.html
adb shell "echo '_ --disable-fre --no-default-browser-check --no-first-run' > /data/local/tmp/chrome-command-line"; adb shell am set-debug-app --persistent com.android.chrome
adb shell settings put secure immersive_mode_confirmations confirmed; adb shell settings put secure show_ime_with_hard_keyboard 1; adb shell settings put system accelerometer_rotation 0; adb shell settings put system user_rotation 0
# 小窓のアイコンで宿をまるごと開いて打つ（ZEN=1 の時は、これと小窓のチャットだけ。Android 14 と 15 で見る）
zen() { say "== まるごとの宿で打つ"; adb shell am start -W -n $P/.MainActivity; sleep 4; cdp chat-koe "(function(){if(!document.documentElement.hasAttribute('data-話す'))document.querySelector('.土台-灯').click()})()" >/dev/null; sleep 1.5; heya; mi まるごと
  local a=($(ran)) h=$(naka | sed 's/.*高 \([0-9]*\).*/\1/'); adb shell input tap ${a[0]} $((a[1] + H - h)); sleep 3; mi まるごとで打つ; adb shell input text zen; sleep 1; adb shell input keyevent KEYCODE_BACK; sleep 2; mi まるごとで閉じた; adb shell input keyevent KEYCODE_HOME; sleep 3; mi 小窓に戻った; }
if [ -n "$ZEN" ]; then start; say "Android $(adb shell getprop ro.build.version.release) 版 $(adb shell dumpsys package $P | grep versionName | tr -d ' \r')"; zen; adb shell input keyevent KEYCODE_BACK; sleep 2; akeru; heya; mi 小窓のチャット; adb shell input tap $(ran); sleep 3; mi 小窓で打つ; adb logcat -d -s KOMADO:V AndroidRuntime:E > $O/logcat.txt; exit 0; fi
start; say "画面 $W x $H 細かさ $DEN 版 $(adb shell dumpsys package $P | grep versionName | tr -d ' \r')"
mi はじめ
say "== 設定を先に開いて閉じる（一度もチャットを開いていない）"; drag $((H*25/100)); mi 上に置いた
M=$(adb logcat -d | grep KOMADO_MASCOT | tail -1 | awk '{print $(NF-1), $NF}' | tr -d '\r'); adb shell input swipe $M $M 1200; sleep 3; mi 設定を開いた; adb shell input keyevent KEYCODE_BACK; sleep 2.5; mi 設定を閉じた
say "== さわらずに待つ（宿が裏で何か更新した時）"; drag $((H*25/100)); cdp chat-koe "(function(){var e=document.createElement('i');document.body.appendChild(e);e.hidden=true;return 1})()" >/dev/null; sleep 2; mi 裏の更新のあと
say "== よそのアプリで打つ"; hoka; mi よそのアプリ; adb shell input tap $XY; sleep 1; [ $(kb) = true ] || adb shell input tap $XY; sleep 2; mi よそのキーボード
drag $((H*20/100)); mi 打ちながら上へ; adb shell input text abc; sleep 1; adb shell input keyevent KEYCODE_BACK; sleep 2; mi キーボードを閉じた; adb shell input tap $XY; sleep 1; [ $(kb) = true ] || adb shell input tap $XY; sleep 2; mi また打つ; adb shell input keyevent KEYCODE_BACK; sleep 2; mi また閉じた
drag $((H*85/100)); mi 下のほうへ; adb shell input tap $XY; sleep 1; [ $(kb) = true ] || adb shell input tap $XY; sleep 2; mi 下のほうで打つ; adb shell input keyevent KEYCODE_BACK; sleep 2; mi 下のほうに戻る; drag $((H*30/100)); adb shell input keyevent KEYCODE_HOME; sleep 2; mi ホーム
say "== チャットで打つ"; akeru; heya; mi チャット; adb shell input tap $(ran); sleep 3; mi チャットのキーボード; nakadrag $((H*15/100)); mi 打ちながら上へ2
adb shell input text konnichiwa; sleep 1.5; mi 打った; adb shell input keyevent KEYCODE_ENTER; sleep 7; mi 送って返事
adb shell input keyevent KEYCODE_BACK; sleep 2; mi チャットのキーボードを閉じた; adb shell input keyevent KEYCODE_BACK; sleep 2.5; mi チャットを閉じた
for k in 1 2; do akeru; adb shell input tap $(ran); sleep 2.5; adb shell input keyevent KEYCODE_BACK; sleep 1.5; adb shell input keyevent KEYCODE_BACK; sleep 2.5; done; mi 2回開け閉め
say "== 開いたまま、キーボードごと閉じる"; akeru; adb shell input tap $(ran); sleep 2.5; adb shell input tap $(naka | cut -d' ' -f1,2); sleep 2.5; mi 灯で閉じた
say "== 横と縦"; hoka; mi 縦; for k in 1 2 3; do adb shell settings put system accelerometer_rotation 0; adb shell settings put system user_rotation 0; sleep 1; adb shell settings put system user_rotation 1; sleep 4; adb shell dumpsys window displays | grep -q 'cur=2400x1080' && break; done; mi 横; drag $((W*70/100)); mi 横で下へ; akeru; mi 横でチャット; adb shell settings put system user_rotation 0; sleep 4; mi チャットのまま縦に; adb shell input keyevent KEYCODE_BACK; sleep 2.5; mi 縦で閉じた; adb shell settings put system user_rotation 1; sleep 4; mi また横; adb shell settings put system user_rotation 0; sleep 4; mi また縦
say "== 入れ直し"; adb shell input keyevent KEYCODE_HOME; sleep 1; start; mi 入れ直した; akeru; adb shell input keyevent KEYCODE_BACK; sleep 2.5; mi 入れ直して開け閉め
zen
adb logcat -d | grep -cE 'FATAL EXCEPTION' | sed 's/^/落ちた数 /' >> $T; adb logcat -d -s KOMADO:V AndroidRuntime:E > $O/logcat.txt; true
