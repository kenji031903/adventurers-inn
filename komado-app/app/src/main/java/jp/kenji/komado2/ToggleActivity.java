package jp.kenji.komado2;

import android.app.Activity;
import android.content.Intent;
import android.os.Bundle;
import android.provider.Settings;
import android.widget.Toast;

/**
 * 12-21 ケンジ「マスコットの出し入れをジェスチャーに登録するから、ボタン作って」（昔の小窓に愛莉が作ってくれたもの）。
 * 見えない画面: 開くと浮いているマスコットの 出す／隠す を入れかえて、すぐ閉じる。
 * 呼び方: ホームの「マスコット出し入れ」アイコン・小窓のアイコンの長押しの近道・クイック設定のタイル（MascotTile）。どれもジェスチャーのアプリから選べる
 */
public final class ToggleActivity extends Activity {
    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        FloatService s = FloatService.self;
        boolean shown;
        if (s != null) { s.toggleMascot(); shown = s.prefs.mascotShown(); }
        else {
            Prefs p = new Prefs(this);
            shown = !p.mascotShown();
            p.put("mascotShown", shown ? "true" : "false");
            if (shown && Settings.canDrawOverlays(this)) { try { startForegroundService(new Intent(this, FloatService.class).putExtra("fromUi", true)); } catch (Exception ignored) { } }
        }
        Toast.makeText(this, shown ? "マスコットを出したよ" : "マスコットを隠したよ", Toast.LENGTH_SHORT).show();
        MascotTile.refresh(this);
        finish();
        overridePendingTransition(0, 0);
    }
}
