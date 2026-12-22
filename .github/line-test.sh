#!/usr/bin/env bash
# 小窓 v2.8 の LINE の試し（エミュレータ）。にせの LINE（FakeLine。試しの版だけに入る）が出した通知を、NotiService が読み、選んだ人の分だけが箱と試しの門に入るかを見る。
O=out; P=jp.kenji.komado2; T=$O/LINEの試し.txt; : > $T
node --no-warnings .github/line-gate.mjs 8787 > $O/line-gate.log 2>&1 & G=$!
say() { echo "$*" | tee -a $T; }
cdp() { PID=$(adb shell pidof $P | tr -d '\r'); adb forward tcp:9222 localabstract:webview_devtools_remote_$PID >/dev/null; node .github/cdp.js 9222 chat-koe "$1"; }
J() { cdp "$1" | sed 's/^.* → //'; }
fake() { adb shell "am broadcast -n $P/.FakeLine $*" >/dev/null; sleep 1; }
gate() { curl -s http://127.0.0.1:8787/s | node -e 'let t="";process.stdin.on("data",d=>t+=d).on("end",()=>{const j=JSON.parse(t);console.log("門: 呼"+j.呼+" 書"+j.書+" 部屋"+j.読.部屋々.map(x=>x.名+(x.組?"(組)":""))+" 文"+JSON.stringify(j.読.行々.map(x=>(x.自?"自:":x.だれ+":")+x.文+(x.種?"["+x.種+"]":""))))})'; }
adb shell am start -W -n $P/.MainActivity >/dev/null; sleep 14
adb logcat -c
say "1 許可の前: $(J "YadoKomado.lineState(__ykLineKey)")"
say "2 合言葉なし: [$(J "String(YadoKomado.lineState('x'))+String(YadoKomado.lineRead('', '', ''))")]"
fake "--es chat c1 --es title 見本花子 --es text 許可の前の文 --es mid m0 --ei id 1"
adb shell cmd notification allow_listener $P/$P.NotiService; sleep 3
say "3 許可のあと: $(J "YadoKomado.lineState(__ykLineKey)")"
fake "--es chat c2 --es title 選ばない人 --es text 残してはいけない文 --es mid m1 --ei id 2"
fake "--es chat c3 --es title 見本太郎 --es conv 見本の家族 --es text 夕飯どうする --es mid m2 --ei id 3"
fake "--es title LINE --es text お知らせの文 --ei id 4"
fake "--es chat c1 --es title 見本花子 --es text 3件の新着 --ez summary true --ei id 5"
say "4 名前（文は無いはず）: $(J "YadoKomado.lineNames(__ykLineKey)")"
say "5 選ぶ: $(J "JSON.parse(YadoKomado.lineNames(__ykLineKey)).filter(x=>x.name!='選ばない人').map(x=>YadoKomado.linePick(__ykLineKey,x.id)).join()")"; sleep 3
fake "--es chat c1 --es title 見本花子 --es text 選んだあとの文 --es mid m5 --ei id 1"
fake "--es chat c1 --es title 見本花子 --es text 選んだあとの文 --es mid m5 --ei id 1"
fake "--es chat c1 --es title 見本花子 --es text スタンプを送信しました --es mid m6 --es sticker https://example.invalid/a.png --ei id 1"
W=$(($(date +%s) * 1000 - 600000))
fake "--es chat c1 --es title 花子改名 --es text 'つづき1|つづき2' --ez style true --el when $W --ei id 1"
fake "--es chat c1 --es title 花子改名 --es text 'つづき1|つづき2|>自分の返事|つづき3' --ez style true --el when $W --ei id 1"
L=$(printf 'なが%.0s' $(seq 1 300)); fake "--es chat c1 --es title 花子改名 --es text $L --es mid m9 --ei id 1"
sleep 4; R="JSON.parse(YadoKomado.lineRead(__ykLineKey,'','')).行々.sort((a,b)=>a.時-b.時).map(x=>(x.自?'自:':x.だれ+':')+(x.文.length>50?'長い文'+x.文.length:x.文)+(x.種?'['+x.種+']':'')).join(' / ')"
say "6 箱: $(J "$R")"; say "7 $(gate | sed -E 's/(なが){20,}/長い文/')"
say "8 電波なし・本人確認切れ: "; curl -s http://127.0.0.1:8787/off >/dev/null; fake "--es chat c1 --es title 花子改名 --es text 止まっている間の文 --es mid m10 --ei id 1"; sleep 2
say "  $(J "YadoKomado.lineState(__ykLineKey)")"; curl -s http://127.0.0.1:8787/on >/dev/null; fake "--es chat c1 --es title 花子改名 --es text 通ったあとの文 --es mid m11 --ei id 1"; sleep 3
say "  $(J "YadoKomado.lineState(__ykLineKey)")"; say "  $(gate | sed -E 's/(なが){20,}/長い文/')"
cdp "String(YadoKomado.lineNames(__ykLineKey))" >/dev/null; adb shell am start -W -n $P/.MainActivity >/dev/null; sleep 2
cdp "(function(){if(!document.documentElement.hasAttribute('data-話す'))document.querySelector('.土台-灯').click();return 1})()" >/dev/null; sleep 2
cdp "(function(){var f=[].slice.call(document.querySelectorAll('.土台-札')).find(function(e){return /チャット/.test(e.textContent)});if(f)f.click();var m=document.querySelector('.ch-頭の戻る');if(m)m.click();return 1})()" >/dev/null; sleep 2; adb exec-out screencap -p > $O/20_LINEの一覧.png
cdp "(function(){var e=[].slice.call(document.querySelectorAll('.li-行')).find(function(e){return /花子/.test(e.textContent)});if(e)e.click();return 1})()" >/dev/null; sleep 2; adb exec-out screencap -p > $O/21_LINEの部屋.png
say "9 LINE で開く: $(J "String(YadoKomado.lineOpen(__ykLineKey, JSON.parse(YadoKomado.lineNames(__ykLineKey)).find(x=>x.name=='花子改名').id))")"; sleep 3
adb shell dumpsys activity activities | grep -m1 -E 'topResumedActivity|mResumedActivity' | tee -a $T
adb shell am start -W -n $P/.MainActivity >/dev/null; sleep 3
say "10 許可の画面: $(J "String(YadoKomado.lineAccess(__ykLineKey))")"; sleep 3; adb exec-out screencap -p > $O/22_許可の画面.png; adb shell dumpsys activity activities | grep -m1 -E 'topResumedActivity|mResumedActivity' | tee -a $T
adb shell am start -W -n $P/.MainActivity >/dev/null; sleep 3
say "11 閉じて開き直しても残る:"; adb shell am force-stop $P; sleep 2; fake "--es chat c1 --es title 花子改名 --es text 閉じている間の文 --es mid m12 --ei id 1"; adb shell am start -W -n $P/.MainActivity >/dev/null; sleep 14
say "  $(J "$R")"
say "12 門で1部屋消す → スマホからも消える: "; curl -s http://127.0.0.1:8787/wipe >/dev/null; fake "--es chat c3 --es title 見本太郎 --es conv 見本の家族 --es text 合わせの文 --es mid m20 --ei id 3"; fake "--es chat c1 --es title 花子改名 --es text 合わせの文2 --es mid m21 --ei id 1"; sleep 3; say "  $(J "YadoKomado.lineNames(__ykLineKey)")"
say "13 スマホの中だけ: $(J "String(YadoKomado.lineWhere(__ykLineKey,'phone'))")"; sleep 3; say "  $(gate)"
adb logcat -d | grep -E 'KOMADO_LINE|AndroidRuntime' > $O/LINEのログ.txt; cp $O/LINEのログ.txt $O/LINEのログ_全部.txt
if grep -qE '花子|つづき|夕飯' $O/LINEのログ.txt; then say "14 ❌ ログに名前か文が出ている"; else say "14 ログに名前も文も出ていない"; fi
adb shell cmd notification disallow_listener $P/$P.NotiService; adb shell pm clear $P >/dev/null
adb shell appops set $P SYSTEM_ALERT_WINDOW allow; adb shell pm grant $P android.permission.RECORD_AUDIO; adb shell pm grant $P android.permission.POST_NOTIFICATIONS
kill $G 2>/dev/null; true
