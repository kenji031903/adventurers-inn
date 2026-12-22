# 直しの案: 選ぶ画面を、宿が写真を読み終えるまで閉じずに裏へ下げる（Android は選ぶ画面が閉じると写真を読む許しを取り上げる）
p='app/src/main/java/jp/kenji/komado2/PickActivity.java'; s=open(p,encoding='utf8').read()
a='if (s != null) s.filesPicked(u); finish(); overridePendingTransition(0, 0); }'
assert a in s
s=s.replace(a,'if (s != null) s.filesPicked(u); if (u == null) { finish(); overridePendingTransition(0, 0); return; } moveTaskToBack(true); new android.os.Handler(android.os.Looper.getMainLooper()).postDelayed(this::finishAndRemoveTask, 180000); }')
open(p,'w',encoding='utf8').write(s)
p='app/src/main/AndroidManifest.xml'; s=open(p,encoding='utf8').read()
a='android:name=".PickActivity" android:exported="false"'; assert a in s
open(p,'w',encoding='utf8').write(s.replace(a,a+' android:taskAffinity=""'))
