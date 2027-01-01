#!/usr/bin/env bash
# 小窓 v3.8 の試し（エミュレータ）: スマホのホームで木札にしまう・木札を左右の端へ。組は $1（botan・yoko・swipe・marugoto・oto）。結果は out/<組>.txt と写し
P=jp.kenji.komado2; G=$1; O=out/$G; mkdir -p $O; T=$O/結果.txt; : > $T
say() { echo "$*" | tee -a $T; }
ok() { if [ "$2" = "$3" ]; then say "○ $1: $2"; else say "× $1: $2（のはずは $3）"; fi; }
aru() { if [[ "$2" == *"$3"* ]]; then say "○ $1: $2"; else say "× $1: $2（ $3 が入るはず）"; fi; }
shot() { adb exec-out screencap -p > "$O/$1.png"; }
cdp() { PID=$(adb shell pidof $P | tr -d '\r'); adb forward tcp:9222 localabstract:webview_devtools_remote_$PID >/dev/null; timeout 20 node .github/cdp.js 9222 chat-koe "$1" | sed 's/^.* → //; s/^"//; s/"$//'; }
# 見えている木札（32x60dp の窓）ぜんぶ: 「側 真ん中x 真ん中y」を 上から。名は出ないので、場所は tab（記録）で見る
logc() { adb logcat -d -s KOMADO:V; }
tab() { logc | grep -a "KOMADO_TAB .* $1" | tail -1 | tr -d '\r' | sed 's/.*KOMADO_TAB //' | cut -d' ' -f1,2; }
tou() { logc | grep -a KOMADO_LANTERN | tail -1 | tr -d '\r' | sed 's/.*KOMADO_LANTERN //'; }
gawa() { set -- $1; [ -z "$1" ] && { echo なし; return; }; [ "$1" -lt $((W/2)) ] && echo 左 || echo 右; }
mado() { adb shell dumpsys window windows | node -e "
const s=require('fs').readFileSync(0,'utf8'),k=$DEN/160,o=[];
for(const w of s.split(/\n(?=  Window #)/)){ if(!/komado2/.test(w.split('\n')[0]))continue; const m=/\bframe=\[(-?\d+),(-?\d+)\]\[(-?\d+),(-?\d+)\]/.exec(w); if(!m||!/isVisible=true/.test(w))continue; const [l,t,r,b]=m.slice(1).map(Number); if(Math.abs(r-l-32*k)<4&&Math.abs(b-t-60*k)<4)o.push((l<9?'左':r>$W-9?'右':'途中')+' '+Math.round((t+b)/2)); }
console.log(o.sort().join(' / ')||'なし')"; }
pan() { adb shell dumpsys window windows | node -e "
const s=require('fs').readFileSync(0,'utf8'); let r='なし'; for(const w of s.split(/\n(?=  Window #)/)){ if(!/komado2/.test(w.split('\n')[0])||/MainActivity/.test(w.split('\n')[0]))continue; const m=/\bframe=\[(-?\d+),(-?\d+)\]\[(-?\d+),(-?\d+)\]/.exec(w); if(!m||m[3]-m[1]<500||m[4]-m[2]<900)continue; r=/NOT_TOUCHABLE/.test(w)?'しまい':'開き'; } console.log(r)"; }
hoka() { adb shell am start -n com.android.chrome/com.google.android.apps.chrome.Main -a android.intent.action.VIEW -d http://localhost:8788/chat-koe/utsu.html >/dev/null; sleep 4; } # 設定のアプリは重ね窓を隠すので Chrome
printf '<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width"><p>yoso' > chat-koe/utsu.html
adb shell "echo '_ --disable-fre --no-default-browser-check --no-first-run' > /data/local/tmp/chrome-command-line"; adb shell am set-debug-app --persistent com.android.chrome
matu() { for t in $(seq 1 24); do [[ "$($1)" == *"$2"* ]] && return; sleep 0.5; done; }
aru_tab() { logc | grep -a KOMADO_TABS | tail -1; }
home() { if [ "$G" = swipe ]; then adb shell input swipe $((W/2)) $((H-5)) $((W/2)) $((H/3)) 180; else adb shell input keyevent KEYCODE_HOME; fi; matu pan しまい; sleep 3; }
osu() { [ -n "$1" ] && adb shell input tap $1; matu pan 開き; sleep 1.5; }
akeru() { osu "$(tou)"; }
mado_hiraku() { cdp "String(__ykOpen('$1'))" >/dev/null; matu iru 🎙; sleep 1; }
iru() { cdp "JSON.stringify([document.documentElement.hasAttribute('data-話す'),[].map.call(document.querySelectorAll('[data-窓]:not([hidden]) .wk-題'),function(e){return e.textContent}).join('+')])"; }
owari() { say "落ちた数 $(adb logcat -d | grep -c 'FATAL EXCEPTION')"; logc > $O/記録.txt; adb logcat -d -s AndroidRuntime:E >> $O/記録.txt; }
start() { adb install -r -g "${1:-out/komado2-debug-mihon.apk}" >/dev/null; adb shell appops set $P SYSTEM_ALERT_WINDOW allow; adb logcat -c; adb shell am start -W -n $P/.MainActivity >/dev/null; for t in $(seq 1 40); do adb logcat -d | grep -q KOMADO_READY_MS && break; sleep 1; done; sleep 3; adb shell input keyevent KEYCODE_HOME; for t in $(seq 1 25); do adb logcat -d | grep -q KOMADO_WARM && break; sleep 1; done; sleep 3; }
node --no-warnings .github/inn-server.mjs 8788 > /dev/null 2>&1 & adb logcat -G 8M; adb reverse tcp:8788 tcp:8788
adb shell settings put secure immersive_mode_confirmations confirmed; adb shell settings put system accelerometer_rotation 0; adb shell settings put system user_rotation 0
SZ=$(adb shell wm size | grep -oE '[0-9]+x[0-9]+' | tail -1); W=${SZ%x*}; H=${SZ#*x}; DEN=$(adb shell wm density | grep -oE '[0-9]+' | tail -1); D=$((DEN/160))
if [ "$G" = swipe ]; then adb shell cmd overlay enable-exclusive --category com.android.internal.systemui.navbar.gestural; else adb shell cmd overlay enable-exclusive --category com.android.internal.systemui.navbar.threebutton; fi; sleep 4
start; say "Android $(adb shell getprop ro.build.version.release | tr -d '\r') $(adb shell dumpsys package $P | grep -m1 versionName | tr -d ' \r') 画面 $W x $H"
HAJIME=$(tou); ok "はじめ 灯は右" "$(gawa "$HAJIME")" 右
# 引く: 今の所 → 先x 先y
hiku() { adb shell input swipe $1 $2 500; sleep 2.5; }
hiraite_home() { akeru; aru "灯でチャットが開く" "$(iru)" true; mado_hiraku メモ; aru "窓も開いた" "$(iru)" ボイスメモ; shot 1_開いた; home; shot 2_ホームのあと; ok "ホームで引っこむ" "$(pan)" しまい; say "  木札: $(mado)"; aru "タブになった" "$(logc | grep -a KOMADO_TAB | tail -1)" ボイスメモ; }
case $G in
botan)
  hiraite_home; ok "タブは左（前と同じ）" "$(gawa "$(tab ボイスメモ)")" 左; ok "灯の場所は前のまま" "$(tou)" "$HAJIME"
  osu "$(tab ボイスメモ)"; ok "タブを押すと開く" "$(pan)" 開き; aru "続きの窓" "$(iru)" ボイスメモ; shot 3_続き
  adb shell input keyevent KEYCODE_APP_SWITCH; sleep 2; ok "履歴のボタンでは しまわない（前と同じ）" "$(pan)" 開き; adb shell input keyevent KEYCODE_HOME; sleep 2.5; ok "ホームで引っこむ2" "$(pan)" しまい
  akeru; cdp "(function(){var m=document.querySelector('.土台-話す textarea');if(m){m.value='かきかけ';m.dispatchEvent(new Event('input',{bubbles:true}))}return !!m})()" > /dev/null; home; akeru; aru "チャットの書きかけが残る" "$(cdp "[].map.call(document.querySelectorAll('.土台-話す textarea'),function(e){return e.value}).join('|')")" かきかけ; home
  M=$(logc | grep -a KOMADO_MASCOT | tail -1 | tr -d '\r' | awk '{print $(NF-1),$NF}'); osu "$M"; ok "メニューが開く" "$(pan)" 開き; home; ok "メニューもホームで引っこむ" "$(pan)" しまい
  # 宿の頁が固まっていても引っこむ
  akeru; cdp "(setTimeout(function(){var t=Date.now();while(Date.now()-t<9000);},300),1)" >/dev/null; sleep 1; adb shell input keyevent KEYCODE_HOME; sleep 1.5; ok "宿が固まっていても引っこむ" "$(pan)" しまい; sleep 9;;
yoko)
  hiraite_home; A=($(tab ボイスメモ)); L=($(tou))
  hiku "${L[0]} ${L[1]}" "$((L[0]-15*D)) $((H*95/100))"; B=($(tou)); ok "上下に引く: 灯は右のまま" "$(gawa "${B[*]}")" 右; say "  下まで: ${L[1]} → ${B[1]} / $H"; ok "端から離れない" "${B[0]}" "${L[0]}"
  hiku "${B[0]} ${B[1]}" "$((W/5)) $((H*60/100))"; B=($(tou)); ok "灯を左へ引くと左の端" "$(gawa "${B[*]}")" 左; shot 3_灯を左へ
  hiku "${A[0]} ${A[1]}" "$((W*4/5)) $((H*30/100))"; A=($(tab ボイスメモ)); ok "タブを右へ引くと右の端" "$(gawa "${A[*]}")" 右; shot 4_タブを右へ; say "  木札: $(mado)"
  hiku "${A[0]} ${A[1]}" "$((A[0]-90*D)) ${A[1]}"; ok "途中で離すと近い端（右）" "$(gawa "$(tab ボイスメモ)")" 右; say "  木札: $(mado)"
  A=($(tab ボイスメモ)); B=($(tou)); osu "${B[*]}"; ok "左の灯を押すと開く" "$(pan)" 開き; home; ok "閉じても灯は左" "$(tou)" "${B[*]}"
  hoka; for k in 1 2 3; do adb shell settings put system user_rotation 0; sleep 1; adb shell settings put system user_rotation 1; sleep 4; adb shell dumpsys window displays | grep -q 'cur=2400x1080' && break; done; say "  横になったか: $(adb shell dumpsys window displays | grep -oE 'cur=[0-9x]+' | head -1)" # ホーム画面は横にならないので Chrome の上で
  X=($(tou)); say "  横向き: 灯 ${X[*]} タブ $(tab ボイスメモ)"; shot 5_横向き; [ ${X[0]} -lt $((H/2)) ] && say "○ 横がまだなら 縦と同じ左" || say "× 横がまだなら 縦と同じ左"
  hiku "${X[0]} ${X[1]}" "$((H*4/5)) $((W/2))"; X=($(tou)); [ ${X[0]} -gt $((H/2)) ] && say "○ 横向きで灯を右へ: ${X[*]}" || say "× 横向きで灯を右へ: ${X[*]}"; shot 6_横向きで右へ
  adb shell settings put system user_rotation 0; sleep 4; ok "縦に戻すと 灯は縦の覚え" "$(tou)" "${B[*]}"; ok "タブも縦の覚え" "$(tab ボイスメモ)" "${A[*]}"
  adb shell am force-stop $P; start; ok "アプリを立て直しても灯は左の同じ所" "$(tou)" "${B[*]}"
  cdp "String(YadoKomado.setSetting('tabSide','\"右\"'))" >/dev/null; sleep 1.5; ok "いつも付く側=右: 灯" "$(gawa "$(tou)")" 右; akeru; mado_hiraku メモ; home; ok "いつも付く側=右: 新しいタブ" "$(gawa "$(tab ボイスメモ)")" 右; say "  重なっていないか: $(mado)"; shot 7_みんな右
  cdp "String(YadoKomado.setSetting('tabSide','\"左\"'))" >/dev/null; sleep 1.5; ok "いつも付く側=左: 灯" "$(gawa "$(tou)")" 左; ok "いつも付く側=左: タブ" "$(gawa "$(tab ボイスメモ)")" 左; say "  重なっていないか: $(mado)"; shot 8_みんな左;;
swipe)
  hoka; sleep 4; akeru; shot 1_設定の上で; adb logcat -c; home; shot 2_払ったあと; say "  よそのアプリの上で払う: $(pan) / 知らせ $(logc | grep -a KOMADO_CLOSE | sed 's/.*CLOSE //' | tr -d '\r' | tr '\n' ',')"
  [ "$(pan)" = 開き ] && { adb shell input keyevent KEYCODE_BACK; sleep 2; }
  adb shell input keyevent KEYCODE_HOME; sleep 2; adb logcat -c; adb shell input tap 1038 ${HAJIME#* }; matu pan 開き; sleep 2; home; say "  ホーム画面の上で払う: $(pan) / 知らせ $(logc | grep -a KOMADO_CLOSE | sed 's/.*CLOSE //' | tr -d '\r' | tr '\n' ',')"; shot 3_ホームの上で払ったあと
  [ "$(pan)" = 開き ] && { adb shell input keyevent KEYCODE_BACK; sleep 2; }
  hoka; sleep 3; adb shell input tap 1038 ${HAJIME#* }; matu pan 開き; sleep 1; mado_hiraku メモ; home; A="$(tab ボイスメモ)"; L=($(tou)); ok "よそのアプリの上でホーム" "$(pan)" しまい; say "  木札: $(mado)"
  hiku "${L[0]} ${L[1]}" "$((W/5)) ${L[1]}"; ok "スワイプの端でも 灯を左へ引ける" "$(gawa "$(tou)")" 左; A=($(tab ボイスメモ)); [ -n "${A[0]}" ] && hiku "${A[0]} ${A[1]}" "$((W*4/5)) ${A[1]}"; ok "スワイプの端でも タブを右へ引ける" "$(gawa "$(tab ボイスメモ)")" 右; shot 4_引いた
  osu "$(tab ボイスメモ)"; ok "押すと開く" "$(pan)" 開き; aru "続き" "$(iru)" ボイスメモ;;
marugoto)
  adb shell am start -W -n $P/.MainActivity >/dev/null; sleep 4; mado_hiraku メモ; aru "まるごとで窓を開いた" "$(iru)" ボイスメモ; shot 1_まるごと; home; shot 2_ホームのあと; aru "ホームでタブになる" "$(logc | grep -a KOMADO_TAB | tail -1)" ボイスメモ; say "  木札: $(mado)"
  adb shell am start -W -n $P/.MainActivity >/dev/null; sleep 4; aru "アイコンで戻ると 前と同じに開いている" "$(iru)" ボイスメモ; shot 3_戻った; home
  osu "$(tab ボイスメモ)"; ok "タブを押すと 小窓で開く" "$(pan)" 開き; aru "続き" "$(iru)" ボイスメモ; shot 4_小窓で;;
oto)
  adb shell pm grant $P android.permission.RECORD_AUDIO; adb shell settings put secure voice_recognition_service $P/$P.FakeListen; adb shell settings put global komado_kiki hanasu
  akeru; cdp "(window.__聞=[],window.__ykHeard=function(t,k){__聞.push(t)},window.__ykListenEnd=function(w){window.__終=w},String(YadoKomado.listenStart('ja-JP')))" >/dev/null; cdp "String(YadoKomado.callState(true,'愛莉',false))" >/dev/null; sleep 3; home; ok "話している間にホーム" "$(pan)" しまい; shot 2_会話中
  cdp "(window.__聞.length=0,1)" >/dev/null; sleep 5; N=$(cdp "String(__聞.length)"); [ "${N:-0}" -gt 0 ] && say "○ しまっても聞きとりが続く: $N" || say "× しまっても聞きとりが続く: $N"; aru "聞いている印" "$(cdp "YadoKomado.micState()")" 'listening\":true'
  aru "会話のお知らせが残る" "$(adb shell dumpsys notification --noredact | grep -a -m1 -oE 'ミュート')" ミュート; cdp "(YadoKomado.listenStop(),String(YadoKomado.callState(false,'',false)))" >/dev/null
  # 宿のボイスメモで本当に録っている間
  akeru; mado_hiraku メモ; cdp "(function(){var b=[].filter.call(document.querySelectorAll('[data-窓]:not([hidden]) button'),function(e){return /● 録る/.test(e.textContent)})[0];if(b)b.click();return !!b})()" >/dev/null; sleep 4; say "  録り始め: $(cdp "YadoKomado.micState()")"; shot 3_録音; home; sleep 4
  aru "録音がしまっても続く" "$(cdp "[].map.call(document.querySelectorAll('[data-窓] button'),function(e){return e.textContent}).filter(function(t){return /■ 止める/.test(t)}).join('')")" '■ 止める'; say "  しまったあと: $(cdp "YadoKomado.micState()")"; say "  木札: $(mado)"; shot 4_録音中;;
esac
owari
