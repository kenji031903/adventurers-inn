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
const s=require('fs').readFileSync(0,'utf8'); let r='なし'; for(const w of s.split(/\n(?=  Window #)/)){ if(!/komado2/.test(w.split('\n')[0])||/Activity/.test(w.split('\n')[0]))continue; const m=/\bframe=\[(-?\d+),(-?\d+)\]\[(-?\d+),(-?\d+)\]/.exec(w); if(!m||m[3]-m[1]<500||m[4]-m[2]<900)continue; r=/NOT_TOUCHABLE/.test(w)?'しまい':'開き'; } console.log(r)"; }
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
# 浮かぶ子の歩きを止める（押す所へ歩いて来て外れるのを防ぐ）
tomeru() { PID=$(adb shell pidof $P | tr -d '\r'); adb forward tcp:9222 localabstract:webview_devtools_remote_$PID >/dev/null; say "  子を止めた: $(timeout 20 node .github/cdp.js 9222 '!chat-koe' "(window.重さ=function(m){return m==='立つ'?1:0},clearTimeout(時計),見せる('立つ',function(){時計=setTimeout(次,5000)}),'止')" | sed 's/^.* → //')"; }
# 宿の中の物の、画面での真ん中（px）: 重ね窓の置き場＋宿の px × 細かさ
naka() { local o=$(adb shell dumpsys window windows | node -e "const s=require('fs').readFileSync(0,'utf8');for(const w of s.split(/\n(?=  Window #)/)){if(!/komado2/.test(w.split('\n')[0])||/MainActivity/.test(w.split('\n')[0]))continue;const m=/\bframe=\[(-?\d+),(-?\d+)\]\[(-?\d+),(-?\d+)\]/.exec(w);if(m&&m[3]-m[1]>=500&&m[4]-m[2]>=900){console.log(m[1]+' '+m[2]);break}}"); set -- "$1" $o; cdp "(function(){var e=document.querySelector('$1');if(!e)return '';var r=e.getBoundingClientRect(),k=devicePixelRatio;return Math.round((r.left+r.width/2)*k+${2:-0})+' '+Math.round((r.top+r.height/2)*k+${3:-0})})()"; }
# 木札の所の 赤い点の数（画面の生の色から）
akai() { adb exec-out screencap | node -e "const b=require('fs').readFileSync(0),w=b.readUInt32LE(0),h=b.readUInt32LE(4),o=b.length-w*h*4,X=+process.argv[1],Y=+process.argv[2],k=+process.argv[3];let n=0;for(let y=Math.max(0,Y-30*k);y<Math.min(h,Y+30*k);y++)for(let x=Math.max(0,X-16*k);x<Math.min(w,X+16*k);x++){const i=o+(Math.floor(y)*w+Math.floor(x))*4;if(b[i]>200&&b[i+1]<90&&b[i+2]<90)n++}console.log(n)" $1 $2 $(node -p "$DEN/160"); }
shimai() { logc | grep -a KOMADO_SHIMAU | tail -1 | tr -d '\r' | sed 's/.*KOMADO_SHIMAU //'; }
owari() { say "落ちた数 $(adb logcat -d | grep -c 'FATAL EXCEPTION')"; logc > $O/記録.txt; adb logcat -d -s AndroidRuntime:E >> $O/記録.txt; }
start() { adb install -r -g "${1:-out/komado2-debug-mihon.apk}" >/dev/null; adb shell appops set $P SYSTEM_ALERT_WINDOW allow; adb logcat -c; adb shell am start -W -n $P/.MainActivity >/dev/null; for t in $(seq 1 40); do adb logcat -d | grep -q KOMADO_READY_MS && break; sleep 1; done; sleep 3; adb shell input keyevent KEYCODE_HOME; for t in $(seq 1 25); do adb logcat -d | grep -q KOMADO_WARM && break; sleep 1; done; sleep 3; tomeru; }
node --no-warnings .github/inn-server.mjs 8788 > /dev/null 2>&1 & adb logcat -G 8M; adb reverse tcp:8788 tcp:8788
adb shell settings put secure immersive_mode_confirmations confirmed; adb shell settings put system accelerometer_rotation 0; adb shell settings put system user_rotation 0
SZ=$(adb shell wm size | grep -oE '[0-9]+x[0-9]+' | tail -1); W=${SZ%x*}; H=${SZ#*x}; DEN=$(adb shell wm density | grep -oE '[0-9]+' | tail -1); D=$((DEN/160))
if [ "$G" = swipe ]; then adb shell cmd overlay enable-exclusive --category com.android.internal.systemui.navbar.gestural; else adb shell cmd overlay enable-exclusive --category com.android.internal.systemui.navbar.threebutton; fi; sleep 4
start; say "Android $(adb shell getprop ro.build.version.release | tr -d '\r') $(adb shell dumpsys package $P | grep -m1 versionName | tr -d ' \r') 画面 $W x $H"
HAJIME=$(tou); ok "はじめ 灯は右" "$(gawa "$HAJIME")" 右
# 引く: 今の所 → 先x 先y
hiku() { adb shell input swipe $1 $2 1800; sleep 2.5; } # おそい機械では 指の途中の知らせが間引かれるので ゆっくり引く
hiraite_home() { akeru; aru "灯でチャットが開く" "$(iru)" true; mado_hiraku メモ; aru "窓も開いた" "$(iru)" ボイスメモ; shot 1_開いた; home; shot 2_ホームのあと; ok "ホームで引っこむ" "$(pan)" しまい; say "  木札: $(mado)"; aru "タブになった" "$(logc | grep -a KOMADO_TAB | tail -1)" ボイスメモ; }
case $G in
botan)
  hiraite_home; ok "タブは左（前と同じ）" "$(gawa "$(tab ボイスメモ)")" 左; ok "灯の場所は前のまま" "$(tou)" "$HAJIME"
  osu "$(tab ボイスメモ)"; ok "タブを押すと開く" "$(pan)" 開き; aru "続きの窓" "$(iru)" ボイスメモ; shot 3_続き
  adb shell input keyevent KEYCODE_APP_SWITCH; sleep 2; ok "履歴のボタンでは しまわない（前と同じ）" "$(pan)" 開き; adb shell input keyevent KEYCODE_HOME; sleep 2.5; ok "ホームで引っこむ2" "$(pan)" しまい
  akeru; cdp "(function(){var m=document.querySelector('.土台-話す textarea');if(m){m.value='かきかけ';m.dispatchEvent(new Event('input',{bubbles:true}))}return !!m})()" > /dev/null; home; akeru; aru "チャットの書きかけが残る" "$(cdp "[].map.call(document.querySelectorAll('.土台-話す textarea'),function(e){return e.value}).join('|')")" かきかけ; home
  M=$(logc | grep -a KOMADO_MASCOT | tail -1 | tr -d '\r' | awk '{print $(NF-1),$NF}'); osu "$M"; ok "メニューが開く" "$(pan)" 開き; home; ok "メニューもホームで引っこむ" "$(pan)" しまい
  # 新しい宿: 開いている窓ぜんぶ（2つ）が それぞれのタブになり、どちらも続きから開く
  akeru; mado_hiraku メモ; cdp "String(__ykOpen('占い'))" >/dev/null; sleep 2; say "  宿の口: $(cdp "[typeof __ykShimau,typeof YadoKomado.lanternSide,document.querySelector('meta[name=宿の版]')?'':(document.documentElement.innerHTML.match(/この版[^0-9]*([0-9-]+)/)||[])[1]].join(' ')") 開いた窓 $(iru)"; shot 5_窓2つ; home; ok "2つともしまった" "$(shimai)" "2 false"; say "  木札: $(mado)"; shot 6_窓2つのタブ
  U=$(logc | grep -a "KOMADO_TAB " | grep -av ボイスメモ | tail -1 | tr -d '\r' | sed 's/.*KOMADO_TAB //'); say "  もう1つのタブ: $U"; osu "$(echo "$U" | cut -d' ' -f1,2)"; aru "もう1つも続きから" "$(iru)" "$(echo "$U" | cut -d' ' -f3)"; shot 7_もう1つの続き; home; osu "$(tab ボイスメモ)"; aru "ボイスメモも続きから" "$(iru)" ボイスメモ; home
  # 宿の頁が固まっていても引っこむ
  akeru; cdp "(setTimeout(function(){var t=Date.now();while(Date.now()-t<9000);},300),1)" >/dev/null; sleep 1; adb shell input keyevent KEYCODE_HOME; sleep 1.5; ok "宿が固まっていても引っこむ" "$(pan)" しまい; sleep 9;;
yoko)
  hiraite_home; A=($(tab ボイスメモ)); L=($(tou))
  hiku "${L[0]} ${L[1]}" "$((L[0]-15*D)) $((H*95/100))"; B=($(tou)); ok "上下に引く: 灯は右のまま" "$(gawa "${B[*]}")" 右; say "  下まで: ${L[1]} → ${B[1]} / $H"; ok "端から離れない" "${B[0]}" "${L[0]}"
  hiku "${B[0]} ${B[1]}" "$((W/5)) $((H*60/100))"; B=($(tou)); ok "灯を左へ引くと左の端" "$(gawa "${B[*]}")" 左; shot 3_灯を左へ
  hiku "${A[0]} ${A[1]}" "$((W*4/5)) $((H*30/100))"; A=($(tab ボイスメモ)); ok "タブを右へ引くと右の端" "$(gawa "${A[*]}")" 右; shot 4_タブを右へ; say "  木札: $(mado)"
  hiku "${A[0]} ${A[1]}" "$((A[0]-90*D)) ${A[1]}"; ok "途中で離すと近い端（右）" "$(gawa "$(tab ボイスメモ)")" 右; say "  木札: $(mado)"
  A=($(tab ボイスメモ)); B=($(tou)); osu "${B[*]}"; ok "左の灯を押すと開く" "$(pan)" 開き; home; ok "閉じても灯は左" "$(tou)" "${B[*]}"
  hoka; for k in 1 2 3 4 5; do adb shell dumpsys window | grep -q 'mCurrentFocus.*chrome' || hoka; adb shell settings put system user_rotation 0; sleep 1; adb shell settings put system user_rotation 1; sleep 6; adb shell dumpsys window displays | grep -q 'cur=2400x1080' && break; done; say "  横になったか: $(adb shell dumpsys window displays | grep -oE 'cur=[0-9x]+' | head -1)" # ホーム画面は横にならないので Chrome の上で
  X=($(tou)); say "  横向き: 灯 ${X[*]} タブ $(tab ボイスメモ)"; shot 5_横向き; [ ${X[0]} -lt $((H/2)) ] && say "○ 横がまだなら 縦と同じ左" || say "× 横がまだなら 縦と同じ左"
  hiku "${X[0]} ${X[1]}" "$((H*4/5)) $((W/2))"; X=($(tou)); [ ${X[0]} -gt $((H/2)) ] && say "○ 横向きで灯を右へ: ${X[*]}" || say "× 横向きで灯を右へ: ${X[*]}"; shot 6_横向きで右へ
  adb shell settings put system user_rotation 0; sleep 4; ok "縦に戻すと 灯は縦の覚え" "$(tou)" "${B[*]}"; ok "タブも縦の覚え" "$(tab ボイスメモ)" "${A[*]}"
  adb shell am force-stop $P; start; ok "アプリを立て直しても灯は左の同じ所" "$(tou)" "${B[*]}"
  erabu() { cdp "(function(){__ykOpen('設定');return 1})()" >/dev/null; sleep 2; cdp "(function(){var b=[].filter.call(document.querySelectorAll('[data-窓]:not([hidden]) button'),function(e){return /^(📱)?\\s*小窓$/.test(e.textContent.trim())})[0];if(b)b.click();return String(!!b)})()"; sleep 1.5; cdp "(function(){var b=[].filter.call(document.querySelectorAll('.小-側 button'),function(e){return e.textContent.trim()==='$1'})[0];if(!b)return 'ボタンが無い: '+[].map.call(document.querySelectorAll('[data-窓]:not([hidden]) button'),function(e){return e.textContent.trim()}).join('|').slice(0,300);b.scrollIntoView({block:'center'});b.click();return '押した'})()"; sleep 1.5; }
  akeru; say "  ⚙ → 小窓 → 右: $(erabu 右 | tr '\n' ' ')"; shot 9_設定のボタン; ok "ボタンを押すとアプリの覚えも右" "$(cdp "YadoKomado.getSetting('tabSide')" | tr -d '\\"')" 右; home; ok "ボタンで右: 灯" "$(gawa "$(tou)")" 右; ok "ボタンで右: タブ" "$(gawa "$(tab ボイスメモ)")" 右; say "  木札: $(mado)"; shot 10_ボタンで右
  akeru; say "  ⚙ → 小窓 → 左: $(erabu 左 | tr '\n' ' ')"; home; ok "ボタンで左: 灯" "$(gawa "$(tou)")" 左; ok "ボタンで左: タブ" "$(gawa "$(tab ボイスメモ)")" 左
  # 宿の中で灯を右へ引く → アプリの灯も右
  akeru; mado_hiraku メモ; G0=($(naka .土台-灯)); say "  宿の中の灯: ${G0[*]}"; [ -n "${G0[0]}" ] && hiku "${G0[*]}" "$((W*4/5)) ${G0[1]}"; shot 11_宿の中で灯を右へ; home; ok "宿の中で右へ引いた灯は、しまっても右" "$(gawa "$(tou)")" 右; ok "タブは左のまま" "$(gawa "$(tab ボイスメモ)")" 左; say "  木札: $(mado)"; shot 12_しまったあと;;
swipe)
  hoka; sleep 4; akeru; shot 1_設定の上で; adb logcat -c; home; shot 2_払ったあと; say "  よそのアプリの上で払う: $(pan) / 知らせ $(logc | grep -a KOMADO_CLOSE | sed 's/.*CLOSE //' | tr -d '\r' | tr '\n' ',')"
  [ "$(pan)" = 開き ] && { adb shell input keyevent KEYCODE_BACK; sleep 2; }
  adb shell input keyevent KEYCODE_HOME; sleep 2; adb logcat -c; adb shell input tap 1038 ${HAJIME#* }; matu pan 開き; sleep 2; home; say "  ホーム画面の上で払う: $(pan) / 知らせ $(logc | grep -a KOMADO_CLOSE | sed 's/.*CLOSE //' | tr -d '\r' | tr '\n' ',')"; shot 3_ホームの上で払ったあと
  [ "$(pan)" = 開き ] && { adb shell input keyevent KEYCODE_BACK; sleep 2; }
  hoka; sleep 3; adb shell input tap 1038 ${HAJIME#* }; matu pan 開き; sleep 1; mado_hiraku メモ; home; A="$(tab ボイスメモ)"; L=($(tou)); ok "よそのアプリの上でホーム" "$(pan)" しまい; say "  木札: $(mado)"
  hiku "${L[0]} ${L[1]}" "$((W/5)) ${L[1]}"; ok "スワイプの端でも 灯を左へ引ける" "$(gawa "$(tou)")" 左; A=($(tab ボイスメモ)); [ -n "${A[0]}" ] && hiku "${A[0]} ${A[1]}" "$((W*4/5)) ${A[1]}"; ok "スワイプの端でも タブを右へ引ける" "$(gawa "$(tab ボイスメモ)")" 右; shot 4_引いた
  osu "$(tab ボイスメモ)"; ok "押すと開く" "$(pan)" 開き; aru "続き" "$(iru)" ボイスメモ;;
marugoto)
  adb shell am start -W -n $P/.MainActivity >/dev/null; sleep 4; mado_hiraku メモ; aru "まるごとで窓を開いた" "$(iru)" ボイスメモ; shot 1_まるごと; home; for t in $(seq 1 24); do logc | grep -aq "KOMADO_TAB .* ボイスメモ" && break; sleep 0.5; done; say "  ホームからタブが出るまで: $(logc | grep -aE 'CLOSE homekey|KOMADO_TABS 1' | tail -2 | awk '{print $2}' | tr '\n' ' ')"; sleep 1; shot 2_ホームのあと; aru "ホームでタブになる" "$(logc | grep -a KOMADO_TAB | tail -1)" ボイスメモ; say "  木札: $(mado)"
  adb shell am start -W -n $P/.MainActivity >/dev/null; sleep 4; aru "アイコンで戻ると 前と同じに開いている" "$(iru)" ボイスメモ; shot 3_戻った; adb logcat -c; home; for t in $(seq 1 24); do logc | grep -aq "KOMADO_TAB .* ボイスメモ" && break; sleep 0.5; done; sleep 2
  osu "$(tab ボイスメモ)"; ok "タブを押すと 小窓で開く" "$(pan)" 開き; aru "続き" "$(iru)" ボイスメモ; shot 4_小窓で;;
oto)
  adb shell pm grant $P android.permission.RECORD_AUDIO; adb shell settings put secure voice_recognition_service $P/$P.FakeListen; adb shell settings put global komado_kiki hanasu
  akeru; cdp "(window.__聞=[],window.__ykHeard=function(t,k){__聞.push(t)},window.__ykListenEnd=function(w){window.__終=w},String(YadoKomado.listenStart('ja-JP')))" >/dev/null; cdp "String(YadoKomado.callState(true,'愛莉',false))" >/dev/null; sleep 3; home; ok "話している間にホーム" "$(pan)" しまい; shot 2_会話中
  cdp "(window.__聞.length=0,1)" >/dev/null; sleep 5; N=$(cdp "String(__聞.length)"); [ "${N:-0}" -gt 0 ] && say "○ しまっても聞きとりが続く: $N" || say "× しまっても聞きとりが続く: $N"; aru "聞いている印" "$(cdp "YadoKomado.micState()")" 'listening\":true'
  aru "会話のお知らせが残る" "$(adb shell dumpsys notification --noredact | grep -a -m1 -oE 'ミュート')" ミュート; cdp "(YadoKomado.listenStop(),String(YadoKomado.callState(false,'',false)))" >/dev/null
  # 宿のボイスメモで本当に録っている間
  akeru; mado_hiraku メモ; cdp "(function(){var b=[].filter.call(document.querySelectorAll('[data-窓]:not([hidden]) button'),function(e){return /● 録る/.test(e.textContent)})[0];if(b)b.click();return !!b})()" >/dev/null; sleep 4; say "  録り始め: $(cdp "YadoKomado.micState()")"; shot 3_録音; home; sleep 4
  aru "録音がしまっても続く" "$(cdp "[].map.call(document.querySelectorAll('[data-窓] button'),function(e){return e.textContent}).filter(function(t){return /■ 止める/.test(t)}).join('')")" '■ 止める'; say "  しまったあと: $(cdp "YadoKomado.micState()")"; say "  木札: $(mado)"; shot 4_録音中
  A=($(tab ボイスメモ)); N=$(akai ${A[0]} ${A[1]}); [ "${N:-0}" -gt 100 ] && say "○ 録音中のタブに赤い印: $N" || say "× 録音中のタブに赤い印: $N"
  sleep 20; aru "20秒あとも録音が続く" "$(cdp "YadoKomado.micState()")" 'recs\":1'
  osu "${A[*]}"; aru "タブを押すと録音の続き" "$(cdp "[].map.call(document.querySelectorAll('[data-窓]:not([hidden]) button'),function(e){return e.textContent}).filter(function(t){return /■ 止める/.test(t)}).join('')")" '■ 止める'; shot 5_録音の続き; say "  録った長さ: $(cdp "[].map.call(document.querySelectorAll('[data-窓]:not([hidden])'),function(e){return (e.innerText.match(/[0-9]+:[0-9]{2}|[0-9]+ ?秒/g)||[]).join(',')}).join('/')")"
  cdp "(function(){var b=[].filter.call(document.querySelectorAll('[data-窓]:not([hidden]) button'),function(e){return /■ 止める/.test(e.textContent)})[0];if(b)b.click();return !!b})()" >/dev/null; sleep 3; home; A=($(tab ボイスメモ)); ok "止めると赤い印が消える" "$(akai ${A[0]} ${A[1]})" 0; shot 6_止めたあと;;
sugu)
  # v3.9 の「今のまま」: 写真を選ぶ間・開き直しを閉じない・ホームが出ない時は元どおり・払いかけてやめる・戻った時に見える
  akeru; adb logcat -c; cdp "(function(){var i=document.createElement('input');i.type='file';i.id='tameshi';document.body.appendChild(i);i.click();return 1})()" >/dev/null; sleep 4; aru "選ぶ画面を出した" "$(logc | grep -a KOMADO_PICK | tail -1)" start
  adb shell input keyevent KEYCODE_HOME; sleep 3; ok "写真を選ぶ間のホームでは しまわない" "$(logc | grep -ac 'KOMADO_HOME')" 0; shot 1_選ぶ間にホーム; osu "$HAJIME"; ok "灯を押すと続き" "$(pan)" 開き; aru "チャットは開いたまま" "$(iru)" true; shot 1b_続き; home; ok "そのあとのホームは しまう" "$(pan)" しまい
  # ホームのすぐ後に灯を押して開き直す: 0.5秒おくれて来る知らせで閉じない
  L="$HAJIME"; for w in 0.2 0.4 0.7; do akeru; adb logcat -c; adb shell "input keyevent KEYCODE_HOME; sleep $w; input tap $L"; sleep 3.5; say "  $w 秒後に灯: $(pan) / $(logc | grep -aE 'CLOSE|KOMADO_HOME|OPEN_MS' | sed 's/.*KOMADO  : //' | tr -d '\r' | tr '\n' ',')"; [ "$(pan)" = 開き ] && { adb shell input keyevent KEYCODE_HOME; sleep 2; }; adb logcat -d >/dev/null; HAJIME="$L"; tou() { echo "$L"; }; done
  adb shell input keyevent KEYCODE_HOME; sleep 2
  # まるごと: 知らせだけ来て ホームが出ない
  adb shell am start -W -n $P/.MainActivity >/dev/null; sleep 12; adb logcat -c; shot 3_まるごと; adb shell am broadcast -a android.intent.action.CLOSE_SYSTEM_DIALOGS --es reason homekey >/dev/null; shot 4_知らせだけの直後; sleep 3; shot 5_元どおり; aru "ホームが出なければ また見せる" "$(logc | grep -a 'KOMADO_FULL' | tail -1)" 'shown front=true'; ok "しまっていない" "$(logc | grep -ac KOMADO_SHIMAU)" 0
  # 本物のアイコンを押して開く → ホーム: 後ろはホーム画面。頁に「隠れた」が何回 伝わるか
  adb shell input keyevent KEYCODE_HOME; sleep 3; adb shell uiautomator dump /sdcard/u.xml >/dev/null 2>&1; IC=$(adb shell cat /sdcard/u.xml | grep -oE '<node [^>]*(text|content-desc)="[^"]*小窓[^"]*"[^>]*>' | grep -v komado2 | head -1 | grep -oE 'bounds="\[[0-9]+,[0-9]+\]\[[0-9]+,[0-9]+\]"' | grep -oE '[0-9]+' | tr '\n' ' '); set -- $IC; say "  アイコンの場所: $IC"
  [ -n "$4" ] && { adb logcat -c; adb shell input tap $((($1+$3)/2)) $((($2+$4)/2)); sleep 5; shot 5b_アイコンから; say "  頁の大きさ $(cdp "window.__見=[];document.addEventListener('visibilitychange',function(){__見.push(document.visibilityState)});[innerWidth,innerHeight].join('x')")"; adb shell input keyevent KEYCODE_HOME; sleep 3; aru "アイコンから開いたら 後ろはホーム" "$(logc | grep -a 'KOMADO_FULL gone' | tail -1)" 'gone home'; say "  頁に伝わった見え方: $(cdp "__見.join('→')")"; }
  # まるごとで録音しながらホーム
  adb shell am start -W -a android.intent.action.MAIN -c android.intent.category.LAUNCHER -n $P/.MainActivity --ez ie true >/dev/null; sleep 4; mado_hiraku メモ; cdp "(function(){var b=[].filter.call(document.querySelectorAll('[data-窓]:not([hidden]) button'),function(e){return /録る$/.test(e.textContent.trim())&&!/文字起こし/.test(e.textContent)})[0];if(b)b.click();return !!b})()" >/dev/null; sleep 4; say "  録り始め: $(cdp "YadoKomado.micState()")"; adb shell input keyevent KEYCODE_HOME; sleep 7; aru "まるごとからホームでも録音が続く" "$(cdp "YadoKomado.micState()")" 'recs\":1'; osu "$(tab ボイスメモ)"; cdp "(function(){var b=[].filter.call(document.querySelectorAll('[data-窓]:not([hidden]) button'),function(e){return /■ 止める/.test(e.textContent)})[0];if(b)b.click();return !!b})()" >/dev/null; sleep 2; adb shell input keyevent KEYCODE_HOME; sleep 2
  # 本当のホーム → アイコンで戻る → 履歴の絵
  mado_hiraku メモ; adb shell input keyevent KEYCODE_HOME; sleep 3; shot 6_ホーム; adb shell am start -W -n $P/.MainActivity >/dev/null; sleep 4; shot 7_戻った; aru "戻ると続き" "$(iru)" ボイスメモ; adb shell input keyevent KEYCODE_HOME; sleep 2; adb shell input keyevent KEYCODE_APP_SWITCH; sleep 3; shot 8_履歴; adb shell input tap $((W/2)) $((H/2)); sleep 4; shot 9_履歴から戻った; ok "履歴から戻っても まるごと" "$(adb shell dumpsys window | grep -c 'mCurrentFocus.*MainActivity')" 1
  # 押してすぐ戻る（消えている間に前へ戻る）
  adb logcat -c; adb shell "input keyevent KEYCODE_HOME; am start -n $P/.MainActivity" >/dev/null; sleep 4; shot 10_すぐ戻る; say "  $(logc | grep -aE 'KOMADO_FULL|KOMADO_HOME|REOPEN' | sed 's/.*KOMADO  : //' | tr -d '\r' | tr '\n' ',')"; ok "すぐ戻っても 頁はまるごとに居る" "$(cdp "[innerHeight>500,document.documentElement.hasAttribute('data-小窓')].join()")" true,false
  # スワイプのスマホ: 払いかけてやめる
  adb shell cmd overlay enable-exclusive --category com.android.internal.systemui.navbar.gestural; sleep 5; adb shell am start -W -n $P/.MainActivity >/dev/null; sleep 4; adb logcat -c
  X=$((W/2)); adb shell "input motionevent DOWN $X $((H-4)); for y in 97 94 91 88 85 82 80; do input motionevent MOVE $X \$(($H*y/100)); done; for y in 84 88 92 96 99; do input motionevent MOVE $X \$(($H*y/100)); done; input motionevent UP $X $((H-4))"; sleep 3; shot 11_払いかけてやめた; say "  知らせ: $(logc | grep -aE 'CLOSE|FULL|HOME|SHIMAU' | sed 's/.*KOMADO  : //' | tr -d '\r' | tr '\n' ',')"
  ok "払いかけてやめても 前に居る" "$(adb shell dumpsys window | grep -c 'mCurrentFocus.*MainActivity')" 1; ok "消していない" "$(logc | grep -ac 'KOMADO_FULL gone')" 0; ok "しまっていない2" "$(logc | grep -ac KOMADO_SHIMAU)" 0;;
esac
owari
