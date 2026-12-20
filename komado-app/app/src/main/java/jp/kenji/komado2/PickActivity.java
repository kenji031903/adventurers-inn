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

    private void done(Uri[] u) { FloatService s = FloatService.self; if (s != null) s.filesPicked(u); finish(); overridePendingTransition(0, 0); }
}
