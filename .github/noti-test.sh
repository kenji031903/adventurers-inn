#!/usr/bin/env bash
# 小窓 v3.4 の 🔔 知らせるアプリの試し（エミュレータ）。作り物の通知だけ（FakeLine の --ez app と、機械の殻 com.android.shell）。結果は out/通知の試し.txt
O=out; P=jp.kenji.komado2; S=com.android.shell; T=$O/通知の試し.txt; mkdir -p $O; : > $T
say() { echo "$*" | tee -a $T; }
cdp() { PID=$(adb shell pidof $P | tr -d '\r'); adb forward tcp:9222 localabstract:webview_devtools_remote_$PID >/dev/null; timeout 20 node .github/cdp.js 9222 chat-koe "$1"; }
J() { cdp "$1" | sed 's/^.* → //'; }
fake() { adb shell "am broadcast -n $P/.FakeLine $*" >/dev/null; sleep 1; }
shp() { adb shell "cmd notification post -t '$2' $1 '$3'" >/dev/null; sleep 1; }
R="JSON.parse(YadoKomado.notiRead(__ykLineKey)).map(x=>x.app+':'+x.title+'/'+x.text.slice(0,30)).join(' | ')"
tts() { adb logcat -d | grep 'KOMADO_TTS say' | sed 's/.*KOMADO_TTS say //' | tr -d '\r' | tr '\n' ' '; }
top() { adb shell dumpsys activity activities | grep -m1 -E 'topResumedActivity|mResumedActivity' | tr -d '\r'; }
node --no-warnings .github/inn-server.mjs 8788 > $O/見本の宿.log 2>&1 & adb reverse tcp:8788 tcp:8788; sleep 1
adb install -r -g $O/komado2-debug-mihon.apk; adb shell appops set $P SYSTEM_ALERT_WINDOW allow; adb logcat -c
adb shell am start -W -n $P/.MainActivity >/dev/null; for t in $(seq 1 40); do adb logcat -d | grep -q KOMADO_WARM && break; sleep 1; done; sleep 2
adb shell input keyevent KEYCODE_HOME; sleep 4; M=$(adb logcat -d | grep KOMADO_MASCOT | tail -1 | awk '{print $(NF-1), $NF}' | tr -d '\r')
cdp "window.__合図=[];(function(){var f=window.__ykKita;window.__ykKita=function(e){__合図.push(e);f&&f(e)}})(),1" >/dev/null
say "版 $(adb shell dumpsys package $P | grep versionName | tr -d ' \r') 合言葉 $(J "String(!!window.__ykLineKey)")"
say "1 許可の前: $(J "YadoKomado.notiState(__ykLineKey)") 合言葉なし: [$(J "String(YadoKomado.notiState('x'))+YadoKomado.notiRead('')+YadoKomado.notiPick('x','$S')")]"
shp t0 許可の前 前からある文
adb shell cmd notification allow_listener $P/$P.NotiService; sleep 3
say "2 許可のあと・はじめは何も選んでいない: $(J "YadoKomado.notiState(__ykLineKey)")"
shp t1 選ぶ前 選ぶ前の文; say "3 選んでいないアプリは残さない: [$(J "$R")] 合図 $(J "JSON.stringify(__合図)")"
say "4 選ぶ: 殻 $(J "String(YadoKomado.notiPick(__ykLineKey,'$S'))") LINE $(J "String(YadoKomado.notiPick(__ykLineKey,'jp.naver.line.android'))") 無いアプリ $(J "String(YadoKomado.notiPick(__ykLineKey,'com.nai.nai'))")"; sleep 2
say "  いま出ている分はすぐ並ぶ（声は出ない）: $(J "$R") 声 [$(tts)]"
cdp "YadoKomado.notiPick(__ykLineKey,'$P')" >/dev/null; sleep 1; adb shell input keyevent KEYCODE_HOME; sleep 3; adb logcat -c; cdp "__合図.length=0,1" >/dev/null
shp t2 見本花子 "確認の番号は480213です"; fake "--ez app true --es title 見本の題 --es text 見本の文 --ei id 21"; sleep 5
say "5 並ぶ: $(J "$R")"; say "  合図（名前だけのはず）: $(J "JSON.stringify(__合図)")"; say "  声（1回・名前だけのはず）: $(tts)"
adb logcat -c; cdp "__合図.length=0,1" >/dev/null
fake "--ez app true --es title 見本の題 --es text 見本の文 --ei id 21"; fake "--ez app true --es title 音楽 --es text 再生中 --ez ongoing true --ei id 22"; fake "--ez app true --es title 落とし中 --es text 30% --ei progress 30 --ei id 23"
fake "--ez silent true --es title 音なし --es text 音なしの文 --ei id 24"; fake "--ez app true --es title 見本の題 --es text 替わった文 --ez once true --ei id 21"; sleep 1
say "6 出し直し・音楽・ダウンロードは並ばない、音なしと中身替わりは並ぶが鳴らさない: $(J "$R")"; say "  合図: $(J "JSON.stringify(__合図)")"
cdp "__合図.length=0,1" >/dev/null; fake "--ez app true --es title 束ね --es text 子の文 --ez child true --ei id 31"; fake "--ez app true --es title 束ね --es text 2件 --ez summary true --ei id 32"; sleep 2; say "7 子がいる束ねは並ばない: $(J "$R")"
adb shell cmd notification cancel >/dev/null 2>&1; adb shell cmd notification set_dnd priority; sleep 1; cdp "__合図.length=0,1" >/dev/null; shp t5 おやすみ中 文; say "8 おやすみモード: $(J "JSON.stringify(__合図)")"; adb shell cmd notification set_dnd off; sleep 1
adb shell cmd media_session volume --stream 2 --set 0 >/dev/null 2>&1; sleep 1; cdp "__合図.length=0,1" >/dev/null; shp t6 マナー中 文; say "9 マナー（$(adb shell dumpsys audio | grep -m1 -i 'ringer mode' -A2 | tr -d '\r' | tr '\n' ' ')）: $(J "JSON.stringify(__合図)")"; adb shell cmd media_session volume --stream 2 --set 5 >/dev/null 2>&1; sleep 1
say "10 LINE の合図（選んでいない人の2通目も・名前は無い）:"; cdp "__合図.length=0,1" >/dev/null
fake "--es chat c1 --es title 見本太郎 --es text 1通目 --es mid m1 --ei id 1"; fake "--es chat c1 --es title 見本太郎 --es text 2通目 --es mid m2 --ei id 1"; fake "--es chat c1 --es title 見本太郎 --es text 2通目 --es mid m2 --ei id 1"
cdp "YadoKomado.linePick(__ykLineKey,JSON.parse(YadoKomado.lineNames(__ykLineKey))[0].id)" >/dev/null; sleep 2; fake "--es chat c1 --es title 見本太郎 --es text 3通目 --es mid m3 --ei id 1"; say "  $(J "JSON.stringify(__合図)")"; say "  🔔 に LINE は入らない: $(J "String(/見本太郎/.test(YadoKomado.notiRead(__ykLineKey)))")"
say "11 画面が消えている間:"; adb logcat -c; adb shell input keyevent KEYCODE_SLEEP; sleep 70; fake "--ez app true --es title 消えている間 --es text 文 --ei id 41"; sleep 6; say "  声 $(tts)"; adb logcat -d -v time | grep -E 'KOMADO_NOTI take|KOMADO_TTS say' | cut -c1-90 >> $T; adb shell input keyevent KEYCODE_WAKEUP; adb shell wm dismiss-keyguard; sleep 2
say "マスコット $M"; [ -n "$M" ] && adb shell input tap $M; sleep 3
cdp "(function(){[].slice.call(document.querySelectorAll('.土台-メニュー .mn-下 button')).find(function(e){return /🔔|🔕/.test(e.textContent)}).click();return 1})()" >/dev/null; sleep 2; adb exec-out screencap -p > $O/30_鈴.png
cdp "(function(){[].slice.call(document.querySelectorAll('.土台-メニュー button')).find(function(e){return /アプリを選ぶ/.test(e.textContent)}).click();return 1})()" >/dev/null; sleep 2; adb exec-out screencap -p > $O/31_選ぶ.png
say "12 押すと開く（日付の設定の画面のはず）: $(J "String(YadoKomado.notiOpen(__ykLineKey,JSON.parse(YadoKomado.notiRead(__ykLineKey)).find(x=>x.title=='見本の題').id))")"; sleep 3; say "  $(top)"; adb shell am start -W -n $P/.MainActivity >/dev/null; sleep 2
say "13 閉じて開き直しても残る・声は出ない:"; adb logcat -c; adb shell am force-stop $P; sleep 1; adb shell am start -W -n $P/.MainActivity >/dev/null; sleep 14; say "  $(J "$R") 声 [$(tts)]"
say "14 許可の画面: $(J "String(YadoKomado.lineAccess(__ykLineKey))")"; sleep 3; say "  $(top)"; adb exec-out screencap -p > $O/32_許可の画面.png; adb shell am start -W -n $P/.MainActivity >/dev/null; sleep 2
say "15 外すと消える: $(J "String(YadoKomado.notiDrop(__ykLineKey,'$S'))") $(J "$R") / 空にする $(J "String(YadoKomado.notiClear(__ykLineKey))") [$(J "$R")] つなぎ直しても戻らない: "; adb shell cmd notification disallow_listener $P/$P.NotiService; sleep 1; adb shell cmd notification allow_listener $P/$P.NotiService; sleep 3; say "  [$(J "$R")]"
adb logcat -d | grep KOMADO > $O/通知のログ.txt; adb logcat -d | grep -cE 'FATAL EXCEPTION' | sed 's/^/落ちた数 /' >> $T
if grep -v 'KOMADO_TTS say' $O/通知のログ.txt | grep -qE '480213|花子|見本の|Shell|shell'; then say "16 ❌ ログに中身かアプリの名前"; else say "16 ログに中身もアプリの名前も出ていない"; fi
adb shell cmd notification disallow_listener $P/$P.NotiService; adb shell pm clear $P >/dev/null; adb shell appops set $P SYSTEM_ALERT_WINDOW allow; adb shell pm grant $P android.permission.RECORD_AUDIO; adb shell pm grant $P android.permission.POST_NOTIFICATIONS; true
