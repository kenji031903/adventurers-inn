package jp.kenji.komado2;

import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.provider.Settings;
import android.service.quicksettings.Tile;
import android.service.quicksettings.TileService;

/** 12-21 クイック設定（上から引き下ろす所）の「マスコット」タイル。押すたびに 出す／隠す */
public final class MascotTile extends TileService {
    static void refresh(Context c) { try { TileService.requestListeningState(c, new ComponentName(c, MascotTile.class)); } catch (Exception ignored) { } }

    @Override public void onStartListening() { show(); }

    @Override public void onClick() {
        boolean now = !new Prefs(this).mascotShown(); // 押したあとの姿
        FloatService s = FloatService.self;
        if (s != null) s.main.post(s::toggleMascot);
        else {
            new Prefs(this).put("mascotShown", now ? "true" : "false");
            if (now && Settings.canDrawOverlays(this)) { try { startForegroundService(new Intent(this, FloatService.class)); } catch (Exception ignored) { } }
        }
        Tile t = getQsTile(); if (t == null) return;
        t.setState(now ? Tile.STATE_ACTIVE : Tile.STATE_INACTIVE);
        if (Build.VERSION.SDK_INT >= 29) t.setSubtitle(now ? "出ている" : "隠れている");
        t.updateTile();
    }

    private void show() {
        Tile t = getQsTile(); if (t == null) return;
        t.setState(new Prefs(this).mascotShown() ? Tile.STATE_ACTIVE : Tile.STATE_INACTIVE);
        if (Build.VERSION.SDK_INT >= 29) t.setSubtitle(new Prefs(this).mascotShown() ? "出ている" : "隠れている");
        t.updateTile();
    }
}
