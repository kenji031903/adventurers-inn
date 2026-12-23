#!/usr/bin/env bash
# エミュレータの中で小窓を試す。結果は out/ に置く。
set -x
O=out; P=jp.kenji.komado2
# 見本の宿（倉庫の中身をこの機械で出す）。エミュレータの localhost:8788 をここへつなぐ
inn() { node --no-warnings .github/inn-server.mjs 8788 > $O/見本の宿.log 2>&1 & I=$!; adb reverse tcp:8788 tcp:8788; sleep 1; }
inn
bash .github/mascot3-test.sh || true   # 12-23 v3.0 枠・ピンチ・写真を選ぶ間（結果は out/v3/）
adb uninstall jp.kenji.komado2; rm -f out/前の版.apk
adb install -r -g $O/komado2-debug-mihon.apk
adb install -r koe-no-mado/shin-komado-v0.4.apk || true   # 前の試作が入っているときに「消しますか」が出るか
adb shell appops set $P SYSTEM_ALERT_WINDOW allow
adb shell pm grant $P android.permission.RECORD_AUDIO
adb shell pm grant $P android.permission.POST_NOTIFICATIONS
bash .github/noti-test.sh || true   # 12-23 v3.4 🔔 知らせるアプリ（結果は out/通知の試し.txt）
bash .github/line-test.sh || true   # 12-22 v2.8 LINE（先に済ませる。結果は out/LINEの試し.txt）
adb logcat -c
adb shell am start -W -n $P/.MainActivity
sleep 12
adb exec-out screencap -p > $O/1_全画面.png
adb shell dumpsys notification --noredact | grep -E 'android.title|android.text|android.bigText' | grep -i -A2 '小窓' > $O/お知らせ.txt
adb shell input keyevent KEYCODE_HOME
# 宿が読めて、見えないまま温め終わるのを待つ（最大 90 秒）
for t in $(seq 1 45); do adb logcat -d | grep -q KOMADO_WARM && break; sleep 2; done
sleep 4
adb exec-out screencap -p > $O/2_浮いている.png
L=$(adb logcat -d | grep KOMADO_LANTERN | tail -1 | awk '{print $(NF-1), $NF}')
M=$(adb logcat -d | grep KOMADO_MASCOT | tail -1 | awk '{print $(NF-1), $NF}')
echo "灯 $L / マスコット $M" > $O/座標.txt
lant() { adb logcat -d | grep KOMADO_LANTERN | tail -1 | awk '{print $(NF-1), $NF}'; }
for i in 1 2 3; do
  L=$(lant); echo "$i 回目 灯 $L" >> $O/座標.txt
  adb shell screenrecord --time-limit 4 /sdcard/open$i.mp4 &
  R=$!; sleep 1
  adb shell input tap $L
  sleep 3; adb exec-out screencap -p > $O/3_話す_$i.png
  wait $R; adb pull /sdcard/open$i.mp4 $O/開く_$i.mp4
  adb shell input keyevent KEYCODE_BACK; sleep 2
  adb exec-out screencap -p > $O/4_閉じた_$i.png
done
# 12-21 字の長押し（コピーの帯）: チャットを開いて、あちこち長押しして写す
L=$(lant); adb shell input tap $L; sleep 3
n=0; for xy in "540 700" "540 1000" "540 1300" "300 1600" "540 1900"; do n=$((n+1)); adb shell input swipe $xy $xy 900; sleep 2; adb exec-out screencap -p > $O/8_長押し_$n.png; done
# 入力欄に字を入れて、その字を長押し（MAX の札 → 入力欄を ui の木から探す）
adb shell input tap 220 352; sleep 3; adb exec-out screencap -p > $O/9_MAX.png
for Y in 2270 2220 2160; do adb shell input tap 450 $Y; sleep 1; done
adb shell input text "hello%sworld%stest"; sleep 1; adb exec-out screencap -p > $O/9_打った.png

for Y in 1450 1400 1350 1300 1250 2115 2100 2130; do adb shell input swipe 420 $Y 420 $Y 1000; sleep 2; adb logcat -d | grep -q 'KOMADO_SELECT start' && break; done
adb exec-out screencap -p > $O/9_字の長押し.png
adb logcat -d | grep KOMADO_SELECT > $O/長押しの試し.txt.2; cat $O/長押しの試し.txt.2 >> $O/長押しの試し.txt
adb shell input keyevent KEYCODE_BACK; sleep 2
M=$(adb logcat -d | grep KOMADO_MASCOT | tail -1 | awk '{print $(NF-1), $NF}')
if [ -n "$M" ]; then adb shell input tap $M; sleep 3; adb exec-out screencap -p > $O/5_メニュー.png
  adb shell input tap 165 1545; sleep 5   # メニューの「🏠 ホーム」→ まるごとの宿が前に出るか
  adb exec-out screencap -p > $O/6_ホーム.png
  adb shell dumpsys activity activities | grep -m2 -E 'topResumedActivity|mResumedActivity' > $O/6_ホームの前.txt
  adb shell input keyevent KEYCODE_HOME; sleep 3
  adb exec-out screencap -p > $O/7_戻った.png; fi
adb logcat -d > $O/logcat.txt
# 閉じても（プロセスが消えても）ログインの印が残るか
adb shell dumpsys notification --noredact | grep -E 'android.title|android.text|android.bigText' | grep -i -A2 '小窓' >> $O/お知らせ.txt
adb logcat -d | grep KOMADO_COOKIE > $O/ログインの試し.txt
echo "--- force-stop して開き直す ---" >> $O/ログインの試し.txt
adb shell am force-stop $P; sleep 2; adb logcat -c
adb shell am start -W -n $P/.MainActivity; sleep 15
adb logcat -d | grep KOMADO_COOKIE >> $O/ログインの試し.txt
echo "--- WebView の印を消してから開き直す（しまった印から戻るか） ---" >> $O/ログインの試し.txt
adb shell am force-stop $P; sleep 2; adb logcat -c
adb shell "run-as $P find . -name 'Cookies*'" >> $O/ログインの試し.txt 2>&1
for f in $(adb shell "run-as $P find . -name 'Cookies*'" | tr -d '\r'); do adb shell "run-as $P rm -f $f"; done
echo "消したあと:" >> $O/ログインの試し.txt; adb shell "run-as $P find . -name 'Cookies*'" >> $O/ログインの試し.txt 2>&1
adb shell am start -W -n $P/.MainActivity; sleep 15
adb logcat -d | grep -E 'KOMADO_COOKIE|KOMADO_READY' >> $O/ログインの試し.txt
echo "--- もう一度 ---" >> $O/ログインの試し.txt
adb shell am force-stop $P; sleep 2; adb logcat -c
adb shell am start -W -n $P/.MainActivity; sleep 15
adb logcat -d | grep KOMADO_COOKIE >> $O/ログインの試し.txt
# 12-21 v2.2: 宿の ⚙ 設定 から動く子を選んだのと同じ道（YadoKomado.setSetting）を、開いたままの小窓で試す。
#   ① メニューを出したまま アイコンで まるごとの宿へ → メニューが閉じているか ② 設定で動く子を選ぶ → 閉じたあと動くか
cdp() { PID=$(adb shell pidof $P | tr -d '\r'); adb forward tcp:9222 localabstract:webview_devtools_remote_$PID >/dev/null; node .github/cdp.js 9222 chat-koe "$1" >> $O/実行の試し.txt; }
M=$(adb logcat -d | grep KOMADO_MASCOT | tail -1 | awk '{print $(NF-1), $NF}')
if [ -n "$M" ]; then adb shell input tap $M; sleep 3; adb exec-out screencap -p > $O/11_メニュー.png
  adb shell am start -W -n $P/.MainActivity; sleep 4; adb exec-out screencap -p > $O/12_アイコンで宿.png
  cdp "(function(){var m=document.querySelector('.土台-メニュー');return 'メニュー '+(m&&!m.hidden&&getComputedStyle(m).display!=='none'?'開いたまま':'閉じた')})()"
  adb shell input keyevent KEYCODE_HOME; sleep 3; fi
adb logcat -d | grep -E 'KOMADO_FULL' >> $O/実行の試し.txt
adb logcat -c
cdp "String(window.YadoKomado&&YadoKomado.setSetting('mascotMotion', JSON.stringify('奈央_メイド服_')))"
for k in 1 2 3; do sleep 6; adb exec-out screencap -p > $O/13_選んだ動く子_$k.png; done
adb logcat -d | grep -E 'KOMADO_MOTION|KOMADO_FULL' >> $O/実行の試し.txt
cdp "String(window.YadoKomado&&YadoKomado.setSetting('mascotMotion', JSON.stringify('')))"
# 12-21 v2.3: 着替えの絵・出せないときの吹き出し・出し入れの近道
adb logcat -c
F=$(ls chat-koe/絵 | grep '^試着_愛莉_' | head -1)
cdp "String(YadoKomado.setSetting('mascotImage', JSON.stringify('絵/$F')))"; sleep 6; adb exec-out screencap -p > $O/14_着替えの絵.png
cdp "String(YadoKomado.setSetting('mascotImage', JSON.stringify('')))"
cdp "String(YadoKomado.setSetting('mascotMotion', JSON.stringify('ないこ_')))"; sleep 25; adb exec-out screencap -p > $O/15_出せない吹き出し.png
cdp "String(YadoKomado.setSetting('mascotMotion', JSON.stringify('')))"
adb shell am start -n $P/.ToggleActivity; sleep 3; adb exec-out screencap -p > $O/16_隠した.png
adb shell am start -n $P/.ToggleActivity; sleep 3; adb exec-out screencap -p > $O/17_出した.png
adb shell cmd shortcut get-shortcuts --user 0 $P 2>/dev/null | head -5 >> $O/実行の試し.txt
cdp "(window.__ykSpoke=function(t){window.__話した=t;},String(YadoKomado.speak('こんにちは、小窓の声だよ',1.1,1.05,'t1')))"; sleep 8
cdp "String(window.__話した||'まだ')"
# 12-21 v2.5 音声認識: listenStart があり、始めて止められる（エミュレータに認識が無ければ __ykListenEnd でわけが返る）
cdp "(window.__ykListenEnd=function(w){window.__聞き終わり=w;},window.__ykHeard=function(t){window.__聞いた=t;},typeof YadoKomado.listenStart+':'+String(YadoKomado.listenStart('ja-JP')))"; sleep 5
cdp "String(window.__聞き終わり||'まだ聞いている')+' / '+String(window.__聞いた||'')"
cdp "String(YadoKomado.listenStop())"
# 12-23 v3.4 マイク: 様子が返る・聞いている途中に宿を読み直しても 握ったままにしない（すぐ押し直しても始まる）
cdp "'マイクの様子 '+String(YadoKomado.micState())"
cdp "(YadoKomado.listenStart('ja-JP'),YadoKomado.listenStop(),YadoKomado.listenStart('ja-JP'),window.__目=0,window.__ykLevel=function(){window.__目++;},'押し直し')"; sleep 3
cdp "'押し直しのあと '+String(YadoKomado.micState())+' 目もり '+window.__目+' 終わり '+String(window.__聞き終わり||'なし')"
cdp "(setTimeout(function(){location.reload();},50),'読み直す')"; sleep 9
cdp "'読み直したあと '+String(YadoKomado.micState())"
# 12-21 v2.6 コピーした画像: clipImage がある（クリップボードが空なら わけ が返る）
cdp "(typeof YadoKomado.clipImage)+':'+String(YadoKomado.clipImage()).slice(0,80)"
adb logcat -d | grep -E 'KOMADO_(TOGGLE|MOTION|TTS|LISTEN|HEARD)' >> $O/実行の試し.txt
# 12-21 動く子: 設定に 愛莉_星空ドレス_ を入れて開き直し、浮いているマスコットを何枚か写す
adb shell am force-stop $P; sleep 2; adb logcat -c
printf '<?xml version="1.0" encoding="utf-8" standalone="yes" ?>\n<map>\n<string name="settings">{&quot;mascotMotion&quot;:&quot;愛莉_星空ドレス_&quot;}</string>\n</map>\n' > /tmp/komado.xml
adb push /tmp/komado.xml /data/local/tmp/komado.xml
adb shell "run-as $P sh -c 'mkdir -p shared_prefs; cat /data/local/tmp/komado.xml > shared_prefs/komado.xml'"
adb shell am start -W -n $P/.MainActivity; sleep 10; adb shell input keyevent KEYCODE_HOME
for k in 1 2 3 4 5 6; do sleep 7; adb exec-out screencap -p > $O/10_動く子_$k.png; done
adb logcat -d | grep -iE 'KOMADO|chromium.*(mascot|webm|Uncaught)' | tail -40 > $O/動く子.txt
# 12-22 v2.9: 動画を宿から取ってしまう → 2回目は取り直さない → 宿が止まっていても、しまった分で動く
T=$O/動画の置き場の試し.txt; echo "1回目（空から）:" > $T; adb logcat -d | grep -E 'KOMADO_(STORE|MOTION)' >> $T; curl -s http://127.0.0.1:8788/s >> $T
N=$(curl -s http://127.0.0.1:8788/s | grep -c '^200')
adb shell am force-stop $P; sleep 2; adb logcat -c; adb shell am start -W -n $P/.MainActivity; sleep 8; adb shell input keyevent KEYCODE_HOME; sleep 25
echo "2回目（しまった分から）: 宿が動画を出した回数 $N → $(curl -s http://127.0.0.1:8788/s | grep -c '^200')" >> $T; adb logcat -d | grep -E 'KOMADO_(STORE|MOTION)' >> $T
kill $I; adb shell am force-stop $P; sleep 2; adb logcat -c; adb shell am start -W -n $P/.MainActivity; sleep 6; adb shell input keyevent KEYCODE_HOME; sleep 25
echo "3回目（宿が止まっている）:" >> $T; adb logcat -d | grep -E 'KOMADO_(STORE|MOTION|LOAD_ERR)' >> $T; adb exec-out screencap -p > $O/18_宿なしの動く子.png
adb shell "run-as $P ls -l files/motion" >> $T
inn

# 12-22 v2.9: 設定で子を替える→その場で替わる / 替わりそこね→しまって出すと直る / しまって出しても、チャットの書きかけ・最小化した札が残る
K=$O/マスコットの試し.txt; echo "設定の 🎀 マスコット で替える:" > $K
js() { PID=$(adb shell pidof $P | tr -d '\r'); adb forward tcp:9222 localabstract:webview_devtools_remote_$PID >/dev/null; node .github/cdp.js 9222 chat-koe "$(node .github/mascot-test.js "$@")" >> $K; }
wait_ready() { for t in $(seq 1 60); do adb logcat -d | grep -q "KOMADO_MOTION $1" && { echo "  → $(adb logcat -d | grep -E 'KOMADO_MOTION set' | tail -1 | awk '{print $2}') に替え、$(adb logcat -d | grep "KOMADO_MOTION $1" | tail -1 | awk '{print $2" "$7" "$8" "$9}')" >> $K; return 0; }; sleep 0.5; done; echo "  → 30秒待っても $1 が出ない" >> $K; return 1; }
adb shell am force-stop $P; sleep 2; adb logcat -c; adb shell am start -W -n $P/.MainActivity; sleep 12; adb shell input keyevent KEYCODE_HOME; sleep 6
i=0; for x in セツナ:セツナ_ 奈央:奈央_メイド服_ ミスト:ミスト_アオザイ_ 愛莉:愛莉_星空ドレス_ ヒナタ:-; do i=$((i+1)); n=${x%%:*}; m=${x##*:}
  adb logcat -c; js 押す $n; if [ "$m" = "-" ]; then wait_ready "set -"; else wait_ready "ready $m"; fi; sleep 2; adb exec-out screencap -p > $O/30_替えた_${i}_$n.png; done
echo "宿をまるごと開いたまま替えて、ホームへ:" >> $K
adb shell am start -W -n $P/.MainActivity; sleep 4; adb logcat -c; js 押す セツナ; sleep 1; adb exec-out screencap -p > $O/31_まるごと.png; adb shell input keyevent KEYCODE_HOME; wait_ready "ready セツナ_"; sleep 2; adb exec-out screencap -p > $O/31_ホームへ.png
echo "替わりそこね（動画を捨てて宿を止めてから 奈央 に）→ 宿がもどる → しまう・出す:" >> $K
kill $I; adb shell "run-as $P sh -c 'rm -rf files/motion/*'"; adb logcat -c; js 押す 奈央; sleep 25; adb logcat -d | grep -E 'KOMADO_MOTION' >> $K; adb exec-out screencap -p > $O/32_替わりそこね.png
inn; js 支度; sleep 3; js 窓に書く; sleep 3; js 見る
adb shell input keyevent KEYCODE_BACK; sleep 3; adb logcat -d | grep KOMADO_TABS | tail -1 >> $K; adb exec-out screencap -p > $O/33_札あり.png
adb logcat -c; adb shell am start -n $P/.ToggleActivity; sleep 4; adb exec-out screencap -p > $O/34_しまった.png; adb shell am start -n $P/.ToggleActivity; wait_ready "ready 奈央_メイド服_"; sleep 3; adb exec-out screencap -p > $O/35_出した.png
adb logcat -d | grep -E 'KOMADO_(TOGGLE|REBUILD|TABS|READY|MOTION)' >> $K; js 見る; H=$(adb shell wm size | grep -oE '[0-9]+$' | tail -1); adb shell input tap 25 $((H*39/100)); sleep 4; echo "札を指で押した:" >> $K; js 見る; adb exec-out screencap -p > $O/36_札を押した.png
i=0; for x in ミスト:ミスト_アオザイ_ 愛莉:愛莉_星空ドレス_ セツナ:セツナ_; do i=$((i+1)); n=${x%%:*}; m=${x##*:}; js 押す $n; sleep 6; adb logcat -c; adb shell am start -n $P/.ToggleActivity; sleep 2; adb shell am start -n $P/.ToggleActivity; echo "しまう・出す $n:" >> $K; wait_ready "ready $m"; done
adb logcat -d | grep -E 'AndroidRuntime|FATAL' >> $K
# ケンジに渡す署名ずみの版が入るか（試し用と鍵がちがうので、いったん消してから）
S=$(ls koe-no-mado/komado2-v*.apk 2>/dev/null | sort -V | tail -1)
if [ -n "$S" ]; then V=$(ls koe-no-mado/komado2-v*.apk | sort -V | tail -2 | head -1); adb uninstall $P; adb install "$V" > $O/署名の試し.txt 2>&1; echo "$V の上に上書き" >> $O/署名の試し.txt; adb install -r "$S" >> $O/署名の試し.txt 2>&1; echo "$S" >> $O/署名の試し.txt; adb shell dumpsys package $P | grep -E 'versionName|signatures' >> $O/署名の試し.txt; fi
grep -E 'KOMADO_|AndroidRuntime: |AndroidRuntime|FATAL|chromium.*(Uncaught|Error)' $O/logcat.txt > $O/要点.txt
true
