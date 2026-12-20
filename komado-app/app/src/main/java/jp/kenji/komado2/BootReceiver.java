package jp.kenji.komado2;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.provider.Settings;

/** 電源を入れたとき・小窓を入れ直したときに、ランタンとマスコットを浮かべ直す */
public final class BootReceiver extends BroadcastReceiver {
    @Override public void onReceive(Context c, Intent i) {
        if (!Settings.canDrawOverlays(c)) return;
        try { c.startForegroundService(new Intent(c, FloatService.class)); } catch (Exception ignored) { }
    }
}
