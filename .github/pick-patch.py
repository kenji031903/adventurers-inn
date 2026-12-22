# 直しの案。B=写真は Android の写真の選ぶ画面(ACTION_PICK_IMAGES・50枚まで)を直に呼ぶ。C=選ぶ画面を閉じずに裏へ下げる
import sys
p='app/src/main/java/jp/kenji/komado2/PickActivity.java'; s=open(p,encoding='utf8').read()
if sys.argv[1]=='B':
    a='        try { startActivityForResult(i, 1); }'; assert a in s
    s=s.replace(a,'''        boolean pic = types != null && types.length > 0; if (pic) for (String t : types) pic &= t.startsWith("image/");
        if (pic && android.os.Build.VERSION.SDK_INT >= 33) {
            boolean multi = getIntent().getBooleanExtra("multi", false);
            i = new Intent(android.provider.MediaStore.ACTION_PICK_IMAGES).setType("image/*");
            if (multi) i.putExtra(android.provider.MediaStore.EXTRA_PICK_IMAGES_MAX, 50);
        }
'''+a)
else:
    a='if (s != null) s.filesPicked(u); finish(); overridePendingTransition(0, 0); }'; assert a in s
    s=s.replace(a,'if (s != null) s.filesPicked(u); if (u == null) { finish(); overridePendingTransition(0, 0); return; } moveTaskToBack(true); new android.os.Handler(android.os.Looper.getMainLooper()).postDelayed(this::finishAndRemoveTask, 180000); }')
    q='app/src/main/AndroidManifest.xml'; m=open(q,encoding='utf8').read(); b='android:name=".PickActivity" android:exported="false"'; assert b in m
    open(q,'w',encoding='utf8').write(m.replace(b,b+' android:taskAffinity=""'))
open(p,'w',encoding='utf8').write(s)
