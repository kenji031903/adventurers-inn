package jp.kenji.komado2;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.graphics.PixelFormat;
import android.graphics.drawable.ColorDrawable;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.util.Log;
import android.view.Gravity;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.widget.Button;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.TextView;

import java.util.ArrayList;

/**
 * 小窓のアイコンを押した画面。許可がそろっていれば、浮いている宿と同じ WebView をこちらへ移して、宿をまるごと出す（開き直さない）。
 * 許可がまだのときだけ、許可を出す画面（重ねて表示・マイク・お知らせ）。
 */
public final class MainActivity extends Activity {
    static final String EXTRA_ASK = "askMic";
    private FrameLayout waku, host; // waku = いちばん外の枠。ホームで消す時は これを透かす
    private LinearLayout setup;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        fromHome = byIcon(getIntent());
        getWindow().setFormat(PixelFormat.TRANSLUCENT); getWindow().setBackgroundDrawable(new ColorDrawable(0)); // 枠を透かした時に、後ろが見える画面にしておく
        barColors(false);
        host = new FrameLayout(this);
        host.setBackgroundColor(Color.parseColor("#2e1a0b"));
        waku = new FrameLayout(this); waku.setBackgroundColor(Color.BLACK); waku.addView(host, new FrameLayout.LayoutParams(-1, -1));
        setContentView(waku); wholeScreen();
        FloatService.aboveKeyboard(host, () -> true); // Android 15 からは、ふつうの画面もキーボードの分を自分でよける（14 までは OS が先に縮めるので 0 が来る）
        askRuntime(getIntent().getBooleanExtra(EXTRA_ASK, false));
    }

    @Override protected void onNewIntent(Intent i) { super.onNewIntent(i); setIntent(i); fromHome = byIcon(i); if (i.getBooleanExtra(EXTRA_ASK, false)) askRuntime(true); }

    /** マイクとお知らせの許可は、ふつうの画面からしか出せない（重ねて表示の窓からは出ない＝昔の頼み17の原因） */
    private void askRuntime(boolean force) {
        ArrayList<String> need = new ArrayList<>();
        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) need.add(Manifest.permission.RECORD_AUDIO);
        if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) need.add(Manifest.permission.POST_NOTIFICATIONS);
        if (!need.isEmpty() && (force || !getSharedPreferences("komado", MODE_PRIVATE).getBoolean("asked", false))) {
            getSharedPreferences("komado", MODE_PRIVATE).edit().putBoolean("asked", true).apply();
            requestPermissions(need.toArray(new String[0]), 1); return;
        }
        // v3.5: イヤホンがつながっている時に1回だけ（宿の画面が イヤホンのマイクを選べるようになる）
        if (Build.VERSION.SDK_INT >= 31 && need.isEmpty() && checkSelfPermission(Manifest.permission.BLUETOOTH_CONNECT) != PackageManager.PERMISSION_GRANTED && !getSharedPreferences("komado", MODE_PRIVATE).getBoolean("askedEar", false)
                && FloatService.earPick(getSystemService(android.media.AudioManager.class)) != null) {
            getSharedPreferences("komado", MODE_PRIVATE).edit().putBoolean("askedEar", true).apply();
            requestPermissions(new String[]{Manifest.permission.BLUETOOTH_CONNECT}, 1);
        }
    }

    @Override public void onRequestPermissionsResult(int c, String[] p, int[] r) {
        // マイクを許したら、浮く側の前面の種類にマイクを足す（画面が前にいる今だけ足せる）
        if (Settings.canDrawOverlays(this)) startForegroundService(new Intent(this, FloatService.class).putExtra("fromUi", true));
    }

    @Override protected void onResume() {
        super.onResume();
        front = true; host.removeCallbacks(leave); comeBack();
        if (!Settings.canDrawOverlays(this)) { showSetup(); return; }
        if (setup != null) { host.removeView(setup); setup = null; }
        startForegroundService(new Intent(this, FloatService.class).putExtra("fromUi", true));
        attachWhenReady(0);
        hideBars();
        behind();
        askRemoveOld();
    }

    /** 前の小窓（試作・いつもの）が入っていると、マスコットが2人浮く。消すかを1つずつ聞く（消すのは Android の確かめ画面で、ケンジが押す） */
    private static final String[][] OLD = { {"jp.kenji.komadonew", "試作の小窓（v0.4）"}, {"jp.kenji.yadokomado", "前の小窓（v3.89）"} };
    private boolean asking;
    /** 決まった2つに加えて、ホーム画面に出ているアプリのうち名前に「小窓」が入ったほかのもの（前の版の小窓） */
    private java.util.List<String[]> olds() {
        java.util.List<String[]> l = new java.util.ArrayList<>(java.util.Arrays.asList(OLD));
        try {
            Intent i = new Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER);
            for (android.content.pm.ResolveInfo r : getPackageManager().queryIntentActivities(i, 0)) {
                String pkg = r.activityInfo.packageName; if (pkg.equals(getPackageName())) continue;
                String name = String.valueOf(r.loadLabel(getPackageManager()));
                boolean known = false; for (String[] o : l) if (o[0].equals(pkg)) known = true;
                if (!known && name.contains("小窓")) l.add(new String[]{pkg, "「" + name + "」（" + pkg + "）"});
            }
        } catch (Exception ignored) { }
        return l;
    }

    private void askRemoveOld() {
        if (asking) return;
        for (String[] o : olds()) {
            try { getPackageManager().getPackageInfo(o[0], 0); } catch (PackageManager.NameNotFoundException e) { continue; }
            asking = true;
            new android.app.AlertDialog.Builder(this)
                .setTitle("前の小窓が入っています")
                .setMessage(o[1] + " が入っていて、マスコットが2人になったり、前の小窓のログイン画面が出たりします。消しますか？\n（「消す」を押すと Android の確かめが出るので「OK」）")
                .setPositiveButton("消す", (d, w) -> { asking = false; startActivity(new Intent(Intent.ACTION_DELETE, Uri.parse("package:" + o[0]))); })
                .setNegativeButton("あとで", (d, w) -> asking = false)
                .setOnCancelListener(d -> asking = false)
                .show();
            return;
        }
    }

    private void attachWhenReady(int tries) {
        FloatService s = FloatService.self;
        if (s != null && s.web != null) { if (!s.isFullMode()) s.enterFull(host, this); return; }
        if (tries < 50) host.postDelayed(() -> { if (stillShown()) attachWhenReady(tries + 1); }, 40);
    }

    private boolean stillShown() { return !isFinishing() && hasWindowFocus() || getWindow().getDecorView().isShown(); }

    @Override protected void onPause() {
        front = false;
        // v3.9: ホームで消した時は、先に Android へ返す（ここで宿の引っこしをすると、ホーム画面が出るのが その分おくれる）。絵はもう見えないので、引っこしは すぐ後でよい
        if (gone) host.post(leave); else leave.run();
        super.onPause();
    }
    @Override protected void onStop() { super.onStop(); comeBack(); fromHome = false; } // 見えなくなってから戻しておく（次に開く時は はじめから見える）

    // ---------- v3.9 ホームのボタンで、すぐ消える。前は 宿が小窓へ引っこしたあとの茶色い板が、画面の下がる動き（Android とホーム画面の仕事。アプリからは止められない）が終わるまで残っていた。
    //   動きは止めず、動く板の方を見えなくする: 知らせが来たら すぐ 枠を透かす（窓そのものの透け具合は、動きに巻きこまれて おくれるので使わない）。
    //   後ろに見えるのは、アイコンから開いた時 = ホーム画面そのもの、ほかから開いた時 = 壁紙（前のアプリを後ろで見せたままにすると、そのアプリが止まらず 音が続くことがあるため）。
    //   Android がホームを出さなかった時のために、1.5秒たっても前にいたら 元どおり見せる
    private boolean front, gone, fromHome, clear;
    private final Runnable leave = () -> { FloatService s = FloatService.self; if (s != null) s.leaveFull(host); };
    private final Runnable stillHere = () -> { if (front) comeBack(); };
    void vanish() {
        if (!front || gone) return;
        gone = true; Log.i(FloatService.TAG, "KOMADO_FULL gone " + (clear ? "home" : "wall"));
        waku.setAlpha(0f); barColors(true); host.postDelayed(stillHere, 1500); // 見えなくするのは絵だけ（INVISIBLE にすると 頁に「隠れた」と伝わり、録音や会話にさわる）
    }
    private void comeBack() {
        if (!gone) return;
        gone = false; host.removeCallbacks(stillHere); waku.setAlpha(1f); barColors(false); Log.i(FloatService.TAG, "KOMADO_FULL shown front=" + front);
    }
    private void barColors(boolean none) { getWindow().setStatusBarColor(none ? 0 : Color.parseColor("#2e1a0b")); getWindow().setNavigationBarColor(none ? 0 : Color.BLACK); }
    /** ホーム画面のアイコンを押して開いた（すぐ後ろがホーム画面）か。押した場所が付いているのは ホーム画面だけ（ジェスチャーのアプリなどは付けない） */
    private static boolean byIcon(Intent i) { return i != null && i.hasCategory(Intent.CATEGORY_LAUNCHER) && (i.getSourceBounds() != null || BuildConfig.DEBUG && i.hasExtra("ie")); }
    private void behind() {
        if (FloatService.swipeNav(this)) return; // スワイプのスマホは、指について動く絵があるので 前のまま
        boolean c = false;
        if (Build.VERSION.SDK_INT >= 30) try { if (fromHome) c = setTranslucent(true); else if (clear) setTranslucent(false); } catch (Exception e) { Log.w(FloatService.TAG, "後ろを見せられない", e); }
        clear = c;
        if (c) getWindow().clearFlags(WindowManager.LayoutParams.FLAG_SHOW_WALLPAPER); else getWindow().addFlags(WindowManager.LayoutParams.FLAG_SHOW_WALLPAPER);
    }
    /** カメラの穴の帯まで 自分の窓にする（Android 14 まで。15 からは はじめからそう）。帯が別の黒い板だと、それだけ消え残る。中の絵の大きさは前と同じ */
    private void wholeScreen() {
        if (Build.VERSION.SDK_INT < 30 || Build.VERSION.SDK_INT > 34) return;
        WindowManager.LayoutParams p = getWindow().getAttributes(); p.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_ALWAYS; getWindow().setAttributes(p);
        waku.setOnApplyWindowInsetsListener((v, in) -> {
            android.graphics.Insets c = in.getInsets(WindowInsets.Type.displayCutout()); v.setPadding(c.left, c.top, c.right, c.bottom);
            return new WindowInsets.Builder(in).setDisplayCutout(null).setInsets(WindowInsets.Type.displayCutout(), android.graphics.Insets.NONE).build();
        });
    }

    @Override public void onBackPressed() {
        FloatService s = FloatService.self;
        if (s != null && s.isFullMode() && s.web != null && s.web.canGoBack()) { s.web.goBack(); return; }
        moveTaskToBack(true); // 閉じずに後ろへ（次に開くときも温まったまま）
    }

    private void hideBars() {
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) { c.hide(WindowInsets.Type.statusBars() | WindowInsets.Type.navigationBars()); c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE); }
        }
    }

    private void showSetup() {
        if (setup != null) return;
        setup = new LinearLayout(this);
        setup.setOrientation(LinearLayout.VERTICAL); setup.setGravity(Gravity.CENTER); setup.setPadding(64, 64, 64, 64);
        TextView t = new TextView(this);
        t.setText("🏮 小窓\n\nほかのアプリの上に、ランタンとマスコットを浮かべるための許可がいるよ。\n下のボタンから「ほかのアプリの上に重ねて表示」を オン にして、戻ってきてね。");
        t.setTextColor(Color.parseColor("#f6e7c4")); t.setTextSize(17); t.setGravity(Gravity.CENTER);
        Button go = new Button(this); go.setText("重ねて表示を許可する");
        go.setOnClickListener(v -> startActivity(new Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION, Uri.parse("package:" + getPackageName()))));
        setup.addView(t); setup.addView(go);
        host.addView(setup, new FrameLayout.LayoutParams(-1, -1));
        setup.setVisibility(View.VISIBLE);
    }
}
