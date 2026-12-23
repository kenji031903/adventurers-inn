package jp.kenji.komado2;

import android.app.Notification;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.service.notification.StatusBarNotification;
import android.util.Log;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.util.HashMap;
import java.util.LinkedHashSet;
import java.util.Map;
import java.util.Set;

/**
 * v3.4 🔔 の箱（12-23 けんじ「通知のボタンから設定できるようにしてくれればありがたい」）: けんじが選んだアプリの通知だけを、スマホの中に少しだけおぼえる。
 *  ・初めは何も選んでいない。選んでいないアプリの通知は NotiService が中を見ないで捨てる。LINE は人ごとに選ぶので、ここには入れない（LineBox）
 *  ・おぼえるのは 新しい 40こ・2日まで。選びを外したら、そのアプリの分は消す。通信する所はこの中に1つも無い（宿の門・AI・Drive・記録に出さない）
 *  ・宿へは「来たよ」（アプリの名前だけ）を合図し、中身は宿の頁が合言葉（lineKey）つきで読みに来る
 *  ・出しっぱなしの通知（音楽・ダウンロード・道案内・通話中など）は並べないし、知らせない
 */
final class NotiBox {
    private static final String TAG = "KOMADO";
    static final int KEEP = 40, KEEP_APPS = 60; static final long KEEP_MS = 2 * 86400000L;
    private static NotiBox one;
    static synchronized NotiBox get(Context c) { if (one == null) one = new NotiBox(c.getApplicationContext()); return one; }

    private final Context c; private final SharedPreferences sp; private final Handler main = new Handler(Looper.getMainLooper());
    private JSONArray rows;                                              // 新しい順 [{id,pkg,title,text,when}]
    private final Map<String, PendingIntent> opens = new HashMap<>();    // その通知を直に開く道（小窓が動いている間だけ）

    private NotiBox(Context c) {
        this.c = c; sp = c.getSharedPreferences("noti", Context.MODE_PRIVATE);
        try { rows = new JSONArray(sp.getString("rows", "[]")); } catch (JSONException e) { rows = new JSONArray(); }
    }

    private Set<String> apps() { return new LinkedHashSet<>(sp.getStringSet("apps", new LinkedHashSet<>())); }
    synchronized boolean picked(String pkg) { return sp.getStringSet("apps", new LinkedHashSet<>()).contains(pkg); }
    String label(String pkg) { try { PackageManager pm = c.getPackageManager(); String s = String.valueOf(pm.getApplicationLabel(pm.getApplicationInfo(pkg, 0))).trim(); return s.isEmpty() ? pkg : s; } catch (Exception e) { return pkg; } }

    // ---------- 通知から
    /** 出しっぱなしの通知か（音楽の再生中・ダウンロード中・道案内・通話中など） */
    static boolean still(StatusBarNotification s) {
        Notification n = s.getNotification(); Bundle x = n.extras; String k = n.category;
        if (!s.isClearable() || (n.flags & Notification.FLAG_FOREGROUND_SERVICE) != 0) return true;
        if (Notification.CATEGORY_TRANSPORT.equals(k) || Notification.CATEGORY_PROGRESS.equals(k) || Notification.CATEGORY_SERVICE.equals(k) || "navigation".equals(k)) return true;
        return x != null && (x.containsKey(Notification.EXTRA_MEDIA_SESSION) || x.getInt(Notification.EXTRA_PROGRESS_MAX, 0) > 0 || x.getBoolean(Notification.EXTRA_PROGRESS_INDETERMINATE, false));
    }
    private static String str(Bundle x, String k, int max) { Object v = x == null ? null : x.get(k); if (!(v instanceof CharSequence)) return ""; String s = v.toString().replaceAll("\\s+", " ").trim(); return s.length() > max ? s.substring(0, max) + "…" : s; }

    /** 1つおぼえる。ring = 声で知らせてよい通知か（NotiService が見る）。fresh = いま届いた物（前からある物の見直しなら false） */
    synchronized void take(StatusBarNotification s, boolean ring, boolean fresh) {
        String pkg = s.getPackageName(); if (!picked(pkg) || still(s)) return;
        Bundle x = s.getNotification().extras; long at = s.getPostTime();
        if (!fresh && at <= sp.getLong("cleared", 0)) return;           // 🧹 で消した分を、つなぎ直した時に戻さない
        String title = str(x, Notification.EXTRA_TITLE, 80), text = str(x, Notification.EXTRA_TEXT, 200); if (text.isEmpty()) text = str(x, Notification.EXTRA_BIG_TEXT, 200);
        if (title.isEmpty() && text.isEmpty()) return;
        String id = LineBox.hash(s.getKey(), 16); JSONObject old = null; int i = find(id); if (i >= 0) old = rows.optJSONObject(i);
        if (s.getNotification().contentIntent != null) opens.put(id, s.getNotification().contentIntent);
        if (old != null && title.equals(old.optString("title")) && text.equals(old.optString("text"))) return; // 同じ通知の出し直し
        if (old != null && (s.getNotification().flags & Notification.FLAG_ONLY_ALERT_ONCE) != 0) ring = false; // 中の字だけ替わる通知（アプリが「知らせは1回」と言っている）
        try {
            JSONObject o = new JSONObject().put("id", id).put("pkg", pkg).put("title", title).put("text", text).put("when", at); JSONArray n = new JSONArray(); boolean in = false;
            for (int k = 0; k < rows.length(); k++) { JSONObject r = rows.getJSONObject(k); if (r.optString("id").equals(id)) continue; if (!in && r.optLong("when") <= at) { n.put(o); in = true; } n.put(r); }
            if (!in) n.put(o); rows = n;
        } catch (JSONException e) { return; }
        save(); Log.i(TAG, "KOMADO_NOTI take ring=" + (fresh && ring) + " rows=" + rows.length()); // アプリの名前も中身も書かない
        if (fresh) came(pkg, ring, null, false); else changed();
    }
    private int find(String id) { for (int k = 0; k < rows.length(); k++) if (id.equals(rows.optJSONObject(k).optString("id"))) return k; return -1; }
    private void save() {
        long lim = System.currentTimeMillis() - KEEP_MS; JSONArray n = new JSONArray(); Set<String> ids = new LinkedHashSet<>();
        for (int k = 0; k < rows.length() && n.length() < KEEP; k++) { JSONObject r = rows.optJSONObject(k); if (r.optLong("when") >= lim) { n.put(r); ids.add(r.optString("id")); } }
        rows = n; opens.keySet().retainAll(ids); sp.edit().putString("rows", rows.toString()).apply();
    }

    // ---------- 宿（小窓の橋）から
    synchronized String state() {
        JSONArray a = new JSONArray();
        try { for (String p : apps()) a.put(new JSONObject().put("pkg", p).put("label", label(p))); return new JSONObject().put("allowed", NotiService.wake(c)).put("apps", a).toString(); } catch (JSONException e) { return "{}"; }
    }
    synchronized String read() {
        save(); JSONArray a = new JSONArray(); Map<String, String> names = new HashMap<>();
        try { for (int k = 0; k < rows.length(); k++) { JSONObject r = rows.getJSONObject(k); String p = r.optString("pkg"), l = names.get(p); if (l == null) names.put(p, l = label(p)); a.put(new JSONObject(r.toString()).put("app", l)); } } catch (JSONException ignored) { }
        return a.toString();
    }
    synchronized boolean pick(String pkg) {
        if (pkg == null || NotiService.LINE.equals(pkg) || !pkg.matches("[A-Za-z]\\w*(\\.[A-Za-z]\\w*)+")) return false;
        try { c.getPackageManager().getApplicationInfo(pkg, 0); } catch (Exception e) { return false; }
        Set<String> a = apps(); if (a.size() >= KEEP_APPS && !a.contains(pkg)) return false;
        a.add(pkg); sp.edit().putStringSet("apps", a).apply();
        NotiService s = NotiService.self; if (s != null) main.post(() -> s.scan(pkg)); // いま通知の欄に残っている分は、選んですぐ並べる（声は出さない）
        changed(); return true;
    }
    synchronized boolean drop(String pkg) {
        Set<String> a = apps(); boolean had = a.remove(pkg); sp.edit().putStringSet("apps", a).apply();
        JSONArray n = new JSONArray(); for (int k = 0; k < rows.length(); k++) if (!pkg.equals(rows.optJSONObject(k).optString("pkg"))) n.put(rows.optJSONObject(k));
        rows = n; save(); changed(); return had;
    }
    synchronized boolean clear() { rows = new JSONArray(); sp.edit().putLong("cleared", System.currentTimeMillis()).apply(); save(); changed(); return true; }
    /** その通知を開く。道がもう無い時は、そのアプリの入口。"noti" "app" "" */
    String open(String id) {
        PendingIntent pi; String pkg; synchronized (this) { int k = find(id); if (k < 0) return ""; pkg = rows.optJSONObject(k).optString("pkg"); pi = opens.get(id); }
        if (pi != null) { if (LineBox.go(c, pi)) return "noti"; synchronized (this) { opens.remove(id); } }
        Intent l = c.getPackageManager().getLaunchIntentForPackage(pkg); if (l == null) return "";
        try { c.startActivity(l.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); return "app"; } catch (Exception e) { return ""; }
    }

    // ---------- 宿への合図
    /** 「来たよ」: アプリの名前と、声で知らせてよいか だけ。題も文も渡さない。LINE は 部屋の印（名前ではない）と、選んだ人か も */
    void came(String pkg, boolean ring, String room, boolean on) {
        try {
            JSONObject o = new JSONObject().put("pkg", pkg).put("app", NotiService.LINE.equals(pkg) ? "LINE" : label(pkg)).put("鳴らす", ring); if (room != null) o.put("部屋", room).put("選んだ", on);
            tell("window.__ykKita&&__ykKita(" + o + ")");
        } catch (JSONException ignored) { }
    }
    private void changed() { tell("window.__ykKita&&__ykKita(null)"); }
    private void tell(String js) { main.post(() -> { FloatService s = FloatService.self; if (s != null && s.atInn()) s.web.evaluateJavascript(js, null); }); }
}
