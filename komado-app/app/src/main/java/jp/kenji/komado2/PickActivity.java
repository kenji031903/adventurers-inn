package jp.kenji.komado2;

import android.app.Activity;
import android.content.ClipData;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;

/** 宿の 📎（写真やファイルを添える）の選ぶ画面だけを出す、見えない画面。選んだものを浮いている宿へ返して閉じる */
public final class PickActivity extends Activity {
    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        if (b != null) return; // 作り直された時は、もう出ている選ぶ画面の返事を待つ
        Intent i = new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE);
        String[] types = getIntent().getStringArrayExtra("types");
        i.setType(types != null && types.length == 1 && types[0].contains("/") ? types[0] : "*/*");
        if (types != null && types.length > 1) i.putExtra(Intent.EXTRA_MIME_TYPES, types);
        i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, getIntent().getBooleanExtra("multi", false));
        try { startActivityForResult(i, 1); } catch (Exception e) { done(null); }
    }

    @Override protected void onActivityResult(int req, int res, Intent data) {
        Uri[] out = null;
        if (res == RESULT_OK && data != null) {
            ClipData cd = data.getClipData();
            if (cd != null) { out = new Uri[cd.getItemCount()]; for (int k = 0; k < out.length; k++) out[k] = cd.getItemAt(k).getUri(); }
            else if (data.getData() != null) out = new Uri[]{data.getData()};
        }
        done(out);
    }

    private void done(Uri[] u) {
        sent = true;
        // v3.0: 写真を読む許しは この画面のもの。閉じると切れるので、浮いている側（FloatService）に渡しておく（たくさん選んで、読むのに時間がかかる時のため）
        if (u != null && u.length > 0) try {
            ClipData cd = ClipData.newRawUri("", u[0]); for (int k = 1; k < u.length; k++) cd.addItem(new ClipData.Item(u[k]));
            Intent g = new Intent(this, FloatService.class).putExtra("picked", true).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION); g.setClipData(cd); startService(g);
        } catch (Exception e) { android.util.Log.w(FloatService.TAG, "許しを渡せない", e); }
        FloatService s = FloatService.self;
        if (s == null || u == null || u.length == 0) { if (s != null) s.filesPicked(null); finish(); overridePendingTransition(0, 0); return; }
        // 板はすぐ戻し、写真は手元に写してから渡す（この画面は許しを持っているので、写し終わるまで閉じない。見えない・触れない）
        getWindow().addFlags(android.view.WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE | android.view.WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE);
        final int no = s.picksComing(u.length); final android.content.Context app = getApplicationContext();
        new Thread(() -> { Uri[] out = Picked.copy(app, u); runOnUiThread(() -> { s.picksReady(no, out); finish(); overridePendingTransition(0, 0); }); }, "picked").start();
    }
    private boolean sent;
    /** 結果が返らないまま この画面が片づけられた時（最近のアプリから消した など）も、小窓を隠れたままにしない */
    @Override protected void onDestroy() { if (!sent && isFinishing()) { FloatService s = FloatService.self; if (s != null) s.filesPicked(null); } super.onDestroy(); }
}
