package jp.kenji.komado2;

import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.provider.Settings;
import android.webkit.JavascriptInterface;

/** 宿の 塊/小窓の橋.js が触る橋（window.YadoKomado）。名前は 小窓の橋 v9 の一覧と同じ。ここに無い名前は宿が「無い」として扱う */
final class Bridge {
    private final FloatService s;

    Bridge(FloatService s) { this.s = s; }

    private void ui(Runnable r) { s.main.post(r); }

    @JavascriptInterface public boolean komadoMode() { return !s.isFullMode(); }
    @JavascriptInterface public String getSetting(String k) { return s.prefs.getJson(k); }
    @JavascriptInterface public String getSettings() { return s.prefs.all().toString(); }
    @JavascriptInterface public boolean setSetting(String k, String json) { s.prefs.put(k, json); ui(() -> s.settingChanged(k)); return true; }
    @JavascriptInterface public boolean close() { ui(s::closePanel); return true; }
    /** 宿をまるごと開く（小窓のメニューの「ホーム」）。重ね窓を閉じて、小窓のアプリの画面を前に出す */
    @JavascriptInterface public boolean openFull() { ui(() -> { s.closePanel(); s.startActivity(new Intent(s, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_REORDER_TO_FRONT)); }); return true; }
    /** 宿が今出しているもの（メニューだけ＝'メニュー'、ほか＝'他'）。メニューの間はマスコットを出したままにする */
    @JavascriptInterface public boolean panelKind(String k) { ui(() -> s.setPanelKind(k)); return true; }
    /** メニューの上と下（宿の px）。マスコットがメニューの後ろに隠れるときは、メニューの上か下へよける */
    @JavascriptInterface public boolean menuRect(String top, String bottom) { try { float t = Float.parseFloat(top), b = Float.parseFloat(bottom); ui(() -> s.dodgeMenu(t, b)); } catch (Exception ignored) { } return true; }
    /** 12-21 最小化した窓の札の一覧（JSON [{名,絵,y}]）。小窓が閉じている間も、ランタンと同じく画面の左はしに出しておく */
    @JavascriptInterface public boolean tabs(String json) { ui(() -> s.setTabs(json)); return true; }
    @JavascriptInterface public boolean lanternAt(String y) { try { float v = Float.parseFloat(y); ui(() -> s.moveLanternTo(v)); } catch (Exception ignored) { } return true; }
    @JavascriptInterface public boolean hideOverlay(int ms) { ui(() -> s.hideFloatsFor(ms)); return true; }
    @JavascriptInterface public boolean micAllowed() { return s.checkSelfPermission(android.Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED; }
    @JavascriptInterface public boolean askMic() { ui(() -> s.startActivity(new Intent(s, MainActivity.class).putExtra(MainActivity.EXTRA_ASK, true).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))); return true; }
    @JavascriptInterface public boolean say(String who, String text) { ui(() -> s.say(who, text)); return true; }
    /** 12-21 端末の声で読む（WebView には speechSynthesis が無いため）。読み終えたら window.__ykSpoke(tag) */
    @JavascriptInterface public boolean speak(String text, float pitch, float rate, String tag) { ui(() -> s.speak(text, pitch, rate, tag)); return true; }
    @JavascriptInterface public boolean stopSpeak() { ui(s::stopSpeak); return true; }
    /** 12-21 v2.5 Android の音声認識（ボイスメモが混んだ時のスマホの文字起こし）。字は window.__ykHeard(字, 決まりか)、終わりは __ykListenEnd(わけ) */
    @JavascriptInterface public boolean listenStart(String lang) { ui(() -> s.listenStart(lang)); return true; }
    @JavascriptInterface public boolean listenStop() { ui(s::listenStop); return true; }
    @JavascriptInterface public boolean openSettings() {
        ui(() -> s.startActivity(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + s.getPackageName())).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)));
        return true;
    }
    @JavascriptInterface public boolean openChrome(String url) {
        if (url == null || !url.startsWith("https://")) return false;
        ui(() -> {
            Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse(url)).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK).setPackage("com.android.chrome");
            try { s.startActivity(i); } catch (Exception e) { s.openOutside(url); }
            s.closePanel();
        });
        return true;
    }
    @JavascriptInterface public boolean openOutside(String url) { ui(() -> { s.openOutside(url); s.closePanel(); }); return true; }
    @JavascriptInterface public String findApp(String q) { return "[]"; }
    @JavascriptInterface public boolean copy(String t) {
        ui(() -> ((ClipboardManager) s.getSystemService(Context.CLIPBOARD_SERVICE)).setPrimaryClip(ClipData.newPlainText("宿", t)));
        return true;
    }
    @JavascriptInterface public String modeNow() { String m = s.prefs.all().optString("mode", ""); return m; }
    @JavascriptInterface public boolean mode(String v) { s.prefs.put("mode", org.json.JSONObject.quote(v == null ? "" : v)); return true; }
    // まだ無いもの（昔の小窓にあった通知・テレビ・通話の帯）。宿は「無い」と受け取って、ブラウザと同じ動きをする
    @JavascriptInterface public String notiList() { return "[]"; }
    @JavascriptInterface public boolean notiAllowed() { return false; }
    @JavascriptInterface public boolean tvAvailable() { return false; }
    @JavascriptInterface public boolean callState(boolean on, String who, boolean muted) { return true; }
}
