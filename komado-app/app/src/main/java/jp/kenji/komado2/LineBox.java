package jp.kenji.komado2;

import android.app.ActivityOptions;
import android.app.PendingIntent;
import android.content.ComponentName;
import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.database.Cursor;
import android.database.sqlite.SQLiteDatabase;
import android.database.sqlite.SQLiteOpenHelper;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.drawable.Drawable;
import android.net.Uri;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;
import android.provider.Settings;
import android.util.Base64;
import android.util.Log;
import android.webkit.CookieManager;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/**
 * v2.8 選んだ人の LINE の箱（スマホの中）。
 *  ・名前の一覧（room, pick=0）: 最近 LINE が来た人の名前と時だけ。文はしまわない。30日・60人まで
 *  ・選んだ人（pick=1）: 文を 30日・1人300通まで。置き場が「宿」なら 宿の門（/_line）へも1通1回だけ届ける（電波がない間はためて、つながったら出す）
 * 読み書きはぜんぶ 1本の列（ex）と DB の錠の中。
 */
final class LineBox {
    private static final String TAG = "KOMADO";
    private static final long DAY = 86400000L; static final int KEEP_DAYS = 30, KEEP_ROOM = 300, KEEP_NAMES = 60;
    private static LineBox one;
    static synchronized LineBox get(Context c) { if (one == null) one = new LineBox(c.getApplicationContext()); return one; }

    private final Context c; private final SharedPreferences sp; private final SQLiteDatabase db;
    private final ExecutorService ex = Executors.newSingleThreadExecutor();
    private final Handler main = new Handler(Looper.getMainLooper());
    private final Map<String, PendingIntent> opens = new HashMap<>();   // トークを直に開く道（小窓が動いている間だけ）
    private final Map<String, byte[]> faces = new HashMap<>();          // まだ選んでいない人の顔（覚えるのは動いている間だけ）

    private LineBox(Context c) {
        this.c = c; sp = c.getSharedPreferences("line", Context.MODE_PRIVATE);
        db = new SQLiteOpenHelper(c, "line.db", null, 1) {
            @Override public void onCreate(SQLiteDatabase d) {
                d.execSQL("CREATE TABLE room (id TEXT PRIMARY KEY, name TEXT, grp INTEGER, last INTEGER, pick INTEGER, sel INTEGER)");
                d.execSQL("CREATE TABLE msg (room TEXT, t INTEGER, id TEXT, who TEXT, me INTEGER, body TEXT, kind TEXT, sent INTEGER, PRIMARY KEY (room, t, id))");
            }
            @Override public void onUpgrade(SQLiteDatabase d, int a, int b) { }
        }.getWritableDatabase();
        try {
            c.getSystemService(android.net.ConnectivityManager.class).registerDefaultNetworkCallback(new android.net.ConnectivityManager.NetworkCallback() {
                @Override public void onAvailable(android.net.Network n) { flush(); }
            });
        } catch (Exception ignored) { }
    }

    static String hash(String s, int hex) {
        try { byte[] h = MessageDigest.getInstance("SHA-256").digest(s.getBytes(StandardCharsets.UTF_8)); StringBuilder b = new StringBuilder(); for (int i = 0; i < hex / 2; i++) b.append(String.format("%02x", h[i])); return b.toString(); }
        catch (Exception e) { throw new IllegalStateException(e); }
    }
    private long now() { return System.currentTimeMillis() + sp.getLong("off", 0); } // 門の時計に合わせた今（消した時・選んだ時をくらべるため）
    boolean toInn() { return !"phone".equals(sp.getString("where", "inn")); }

    // ---------- 通知から受けとる
    /** fresh = いま届いた物（見直しなら false）。ring = 声で知らせてよいか */
    synchronized void take(NotiService.Parsed p, boolean fresh, boolean ring) {
        if (p.hidden) { sp.edit().putLong("hidden", System.currentTimeMillis()).apply(); return; }
        long at = System.currentTimeMillis(), ids = sp.getLong("ids", 0);
        if (p.hasChatId) { if (at - ids > DAY) sp.edit().putLong("ids", at).apply(); }
        else if (at - ids < 7 * DAY) return; // この LINE はトークの印を付けている。印のない通知は お知らせ などなので映さない
        if (p.msgs.isEmpty()) return;
        String id = hash(p.key, 16); long last = 0; for (NotiService.Msg m : p.msgs) last = Math.max(last, m.t);
        boolean pick = false, news = false; long before = 0;
        try (Cursor q = db.rawQuery("SELECT pick, name, last FROM room WHERE id = ?", new String[]{id})) {
            ContentValues v = new ContentValues(); v.put("name", p.name); v.put("grp", p.group ? 1 : 0);
            if (q.moveToFirst()) {
                pick = q.getInt(0) == 1; before = q.getLong(2); v.put("last", Math.max(last, before));
                if (pick && !p.name.equals(q.getString(1))) sp.edit().putBoolean("dirty", true).apply(); // 名前を変えた: 部屋は同じまま、名前だけ直す
                db.update("room", v, "id = ?", new String[]{id});
            } else { v.put("id", id); v.put("last", last); v.put("pick", 0); v.put("sel", 0); db.insert("room", null, v); trimNames(); news = true; }
        }
        if (p.open != null) opens.put(id, p.open);
        byte[] f = p.icon == null ? null : png(p.icon);
        if (f != null) { if (pick) saveFace(id, f); else { if (faces.size() > 60) faces.clear(); faces.put(id, f); } }
        int add = 0;
        if (pick) for (NotiService.Msg m : p.msgs) if (put(id, m)) add++;
        Log.i(TAG, "KOMADO_LINE take pick=" + pick + " in=" + p.msgs.size() + " new=" + add); // 名前も文も書かない
        if (add > 0) { trim(id); flush(); }
        if (add > 0 || news) changed();
        // v3.4: 宿へ「LINE が来たよ」（選んでいない人の2通目からも）。渡すのは 部屋の印 と 選んだ人か だけ。自分の返事だけの時・同じ通知の出し直しでは言わない
        if (fresh && !p.msgs.get(p.msgs.size() - 1).me && (pick ? add > 0 : last > before)) NotiBox.get(c).came(NotiService.LINE, ring, id, pick);
    }

    /** 1通しまう。同じ通知の出し直し・会話の形の通知の前の分は入れない */
    private boolean put(String room, NotiService.Msg m) {
        if (m.t < System.currentTimeMillis() - KEEP_DAYS * DAY) return false;
        String body = m.body.length() > 4000 ? m.body.substring(0, 4000) : m.body, who = m.who == null ? "" : m.who;
        String id = m.mid.isEmpty() ? hash(m.t + "|" + who + "|" + body, 16) : hash("m:" + m.mid, 16);
        if (has("SELECT 1 FROM msg WHERE room = ? AND id = ?", room, id)) return false;
        if (m.mid.isEmpty() && has("SELECT 1 FROM msg WHERE room = ? AND t BETWEEN ? AND ? AND who = ? AND body = ?", room, String.valueOf(m.t - 2000), String.valueOf(m.t + 2000), who, body)) return false;
        ContentValues v = new ContentValues();
        v.put("room", room); v.put("t", m.t); v.put("id", id); v.put("who", who); v.put("me", m.me ? 1 : 0); v.put("body", body); v.put("kind", m.kind); v.put("sent", 0);
        return db.insertWithOnConflict("msg", null, v, SQLiteDatabase.CONFLICT_IGNORE) != -1;
    }
    private boolean has(String sql, String... a) { try (Cursor q = db.rawQuery(sql, a)) { return q.moveToFirst(); } }
    private void trim(String room) {
        db.delete("msg", "t < ?", new String[]{String.valueOf(System.currentTimeMillis() - KEEP_DAYS * DAY)});
        db.execSQL("DELETE FROM msg WHERE room = ? AND t < (SELECT MIN(t) FROM (SELECT t FROM msg WHERE room = ? ORDER BY t DESC LIMIT " + KEEP_ROOM + "))", new Object[]{room, room});
    }
    private void trimNames() {
        db.delete("room", "pick = 0 AND last < ?", new String[]{String.valueOf(System.currentTimeMillis() - KEEP_DAYS * DAY)});
        db.execSQL("DELETE FROM room WHERE pick = 0 AND id NOT IN (SELECT id FROM room WHERE pick = 0 ORDER BY last DESC LIMIT " + KEEP_NAMES + ")");
    }

    // ---------- 宿（小窓の橋）から使う
    static boolean allowed(Context c) {
        String s = Settings.Secure.getString(c.getContentResolver(), "enabled_notification_listeners");
        if (s != null) for (String x : s.split(":")) { ComponentName n = ComponentName.unflattenFromString(x); if (n != null && n.getPackageName().equals(c.getPackageName())) return true; }
        return false;
    }
    synchronized String state() {
        boolean ok = NotiService.wake(c);
        try {
            return new JSONObject().put("allowed", ok).put("bound", NotiService.self != null).put("where", toInn() ? "inn" : "phone")
                .put("waiting", toInn() ? count("SELECT COUNT(*) FROM msg WHERE sent = 0 AND room IN (SELECT id FROM room WHERE pick = 1)") : 0)
                .put("err", sp.getString("err", "")).put("hidden", sp.getLong("hidden", 0)).put("sdk", Build.VERSION.SDK_INT)
                .put("line", c.getPackageManager().getLaunchIntentForPackage(NotiService.LINE) != null).toString();
        } catch (JSONException e) { return "{}"; }
    }
    private int count(String sql) { try (Cursor q = db.rawQuery(sql, null)) { return q.moveToFirst() ? q.getInt(0) : 0; } }

    /** 名前の一覧（選ぶ画面）。新しく来た順 */
    synchronized String names() {
        JSONArray a = new JSONArray();
        try (Cursor q = db.rawQuery("SELECT id, name, grp, last, pick FROM room ORDER BY pick DESC, last DESC", null)) {
            while (q.moveToNext()) a.put(new JSONObject().put("id", q.getString(0)).put("name", q.getString(1)).put("group", q.getInt(2) == 1).put("t", q.getLong(3)).put("on", q.getInt(4) == 1));
        } catch (JSONException ignored) { }
        return a.toString();
    }
    private JSONObject msg(Cursor q) throws JSONException {
        return new JSONObject().put("id", q.getString(0)).put("部屋", q.getString(1)).put("時", q.getLong(2)).put("だれ", q.getString(3)).put("自", q.getInt(4) == 1).put("文", q.getString(5)).put("種", q.getString(6));
    }
    /** 選んだ人の部屋と文（部屋ごとに新しい60通。room を渡すと、その部屋の before より前の60通） */
    synchronized String read(String room, long before) {
        JSONArray rooms = new JSONArray(), rows = new JSONArray();
        try {
            List<String> ids = new ArrayList<>();
            try (Cursor q = db.rawQuery("SELECT id, name, grp, sel, last FROM room WHERE pick = 1", null)) {
                while (q.moveToNext()) { ids.add(q.getString(0)); rooms.put(new JSONObject().put("id", q.getString(0)).put("名", q.getString(1)).put("組", q.getInt(2) == 1).put("選んだ時", q.getLong(3))); }
            }
            boolean one = room != null && !room.isEmpty();
            for (String id : ids) {
                if (one && !id.equals(room)) continue;
                try (Cursor q = db.rawQuery("SELECT id, room, t, who, me, body, kind FROM msg WHERE room = ? AND t < ? ORDER BY t DESC LIMIT 60", new String[]{id, String.valueOf(one ? before : Long.MAX_VALUE)})) { while (q.moveToNext()) rows.put(msg(q)); }
            }
            return new JSONObject().put("部屋々", rooms).put("行々", rows).toString();
        } catch (JSONException e) { return "{\"部屋々\":[],\"行々\":[]}"; }
    }
    synchronized boolean pick(String id) {
        ContentValues v = new ContentValues(); v.put("pick", 1); v.put("sel", now());
        if (db.update("room", v, "id = ? AND pick = 0", new String[]{id}) == 0) return false;
        byte[] f = faces.remove(id); if (f != null) saveFace(id, f);
        sp.edit().putBoolean("dirty", true).apply();
        NotiService s = NotiService.self; if (s != null) main.post(() -> s.scan(NotiService.LINE)); // いま通知の欄に残っている分は、選んですぐ映す
        flush(); changed(); return true;
    }
    /** 部屋ごと消す（文・顔。宿の門の分も）。名前の一覧には残るので、また選べる */
    synchronized boolean drop(String id) { if (!wipe(id)) return false; if (toInn()) { Set<String> d = dels(); d.add(id); sp.edit().putStringSet("dels", d).apply(); } flush(); changed(); return true; }
    private boolean wipe(String id) {
        ContentValues v = new ContentValues(); v.put("pick", 0); v.put("sel", 0);
        db.delete("msg", "room = ?", new String[]{id}); face(id).delete();
        return db.update("room", v, "id = ? AND pick = 1", new String[]{id}) > 0;
    }
    private Set<String> dels() { return new LinkedHashSet<>(sp.getStringSet("dels", new LinkedHashSet<>())); }
    /** 置き場: inn（スマホ＋宿の門）か phone（スマホの中だけ。門にある分は消す） */
    synchronized boolean where(String w) {
        boolean inn = !"phone".equals(w); if (inn == toInn()) return true;
        if (inn) { // 門へ出し直す: 前に門を空にした印より後に選んだことにする
            db.execSQL("UPDATE room SET sel = ? WHERE pick = 1", new Object[]{now() + 1}); db.execSQL("UPDATE msg SET sent = 0");
            sp.edit().putString("where", "inn").putBoolean("dirty", true).putString("err", "").apply();
        } else sp.edit().putString("where", "phone").putBoolean("clear", true).putStringSet("dels", new LinkedHashSet<>()).putString("err", "").apply();
        flush(); changed(); return true;
    }
    /** 宿の門で消された部屋（パソコンから消した時）を、スマホでも消す。{id: 消した時} */
    synchronized void gone(JSONObject o) {
        if (o == null || !toInn()) return; boolean any = false;
        for (java.util.Iterator<String> i = o.keys(); i.hasNext(); ) {
            String id = i.next(); long t = o.optLong(id, 0);
            if (t > 0 && has("SELECT 1 FROM room WHERE id = ? AND pick = 1 AND sel < ?", id, String.valueOf(t))) any |= wipe(id);
        }
        if (any) changed();
    }
    /** LINE を開く。通知のトークの道が残っていれば そのトークを、なければ LINE の入口を。"talk" "app" "" */
    String open(String id) {
        PendingIntent pi; synchronized (this) { pi = opens.get(id); }
        if (pi != null) { if (go(c, pi)) return "talk"; synchronized (this) { opens.remove(id); } }
        Intent l = c.getPackageManager().getLaunchIntentForPackage(NotiService.LINE); if (l == null) return "";
        try { c.startActivity(l.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); return "app"; } catch (Exception e) { return ""; }
    }

    /** 通知を押した時と同じ道を開く（🔔 の NotiBox も使う） */
    static boolean go(Context c, PendingIntent pi) {
        try {
            ActivityOptions o = ActivityOptions.makeBasic();
            if (Build.VERSION.SDK_INT >= 34) o.setPendingIntentBackgroundActivityStartMode(ActivityOptions.MODE_BACKGROUND_ACTIVITY_START_ALLOWED);
            pi.send(c, 0, null, null, null, null, o.toBundle()); return true;
        } catch (Exception e) { return false; }
    }

    // ---------- 顔（スマホの中だけ。門へは出さない）
    private File face(String id) { File d = new File(c.getFilesDir(), "line"); d.mkdirs(); return new File(d, id.replaceAll("[^0-9a-f]", "") + ".png"); }
    private void saveFace(String id, byte[] b) { try (FileOutputStream o = new FileOutputStream(face(id))) { o.write(b); } catch (Exception ignored) { } }
    private byte[] png(android.graphics.drawable.Icon i) {
        try { Drawable d = i.loadDrawable(c); if (d == null) return null; Bitmap b = Bitmap.createBitmap(96, 96, Bitmap.Config.ARGB_8888); d.setBounds(0, 0, 96, 96); d.draw(new Canvas(b)); ByteArrayOutputStream o = new ByteArrayOutputStream(); b.compress(Bitmap.CompressFormat.PNG, 100, o); b.recycle(); return o.toByteArray(); } catch (Exception e) { return null; }
    }
    synchronized String faceUrl(String id) {
        byte[] b = faces.get(id);
        if (b == null) { File f = face(id); if (!f.exists()) return ""; try (FileInputStream in = new FileInputStream(f)) { b = all(in); } catch (Exception e) { return ""; } }
        return "data:image/png;base64," + Base64.encodeToString(b, Base64.NO_WRAP);
    }
    private static byte[] all(InputStream in) throws java.io.IOException { ByteArrayOutputStream o = new ByteArrayOutputStream(); byte[] b = new byte[16384]; int n; while ((n = in.read(b)) > 0) o.write(b, 0, n); return o.toByteArray(); }

    /** 宿の画面に「変わったよ」とだけ伝える（中身は宿が取りに来る） */
    void changed() { main.post(() -> { FloatService s = FloatService.self; if (s != null && s.web != null) s.web.evaluateJavascript("window.__ykLine&&__ykLine()", null); }); }

    // ---------- 宿の門（/_line）へ届ける
    private int fails; private final Runnable again = this::flush;
    void flush() { ex.execute(() -> { try { send(); fails = 0; } catch (Exception e) { fail(e); } }); }
    private void fail(Exception e) {
        String m = e instanceof Stop ? e.getMessage() : "電波がない・つながらない";
        String old = sp.getString("err", ""); sp.edit().putString("err", m).apply(); if (!m.equals(old)) changed();
        fails++; long wait = Math.min(3600000L, 60000L << Math.min(6, fails - 1)); // 1分→2分→…→1時間。新しい文・電波・宿を開いた時はすぐ
        main.removeCallbacks(again); main.postDelayed(again, wait);
        Log.i(TAG, "KOMADO_LINE send stop (" + e.getClass().getSimpleName() + ")");
    }
    private static final class Stop extends Exception { Stop(String m) { super(m); } }

    private void send() throws Exception {
        if (sp.getBoolean("clear", false)) { post(new JSONObject().put("全部消す", true)); sp.edit().putBoolean("clear", false).apply(); }
        if (!toInn()) { ok(); return; }
        for (String id : dels()) {
            JSONObject r = post(new JSONObject().put("部屋を消す", id));
            synchronized (this) { Set<String> d = dels(); d.remove(id); sp.edit().putStringSet("dels", d).putBoolean("dirty", true).apply(); db.execSQL("UPDATE room SET sel = ? WHERE id = ? AND pick = 1", new Object[]{r.optLong("今", now()) + 1, id}); }
        }
        for (int k = 0; k < 40; k++) {
            JSONArray rows = new JSONArray(), rooms = new JSONArray(); List<String[]> sent = new ArrayList<>(); boolean dirty = sp.getBoolean("dirty", false);
            synchronized (this) {
                try (Cursor q = db.rawQuery("SELECT id, room, t, who, me, body, kind FROM msg WHERE sent = 0 AND room IN (SELECT id FROM room WHERE pick = 1) ORDER BY t LIMIT 50", null)) { while (q.moveToNext()) { rows.put(msg(q)); sent.add(new String[]{q.getString(1), q.getString(2), q.getString(0)}); } }
                if (rows.length() == 0 && !dirty) break;
                sp.edit().putBoolean("dirty", false).apply();
                try (Cursor q = db.rawQuery("SELECT id, name, grp, sel FROM room WHERE pick = 1", null)) { while (q.moveToNext()) rooms.put(new JSONObject().put("id", q.getString(0)).put("名", q.getString(1)).put("組", q.getInt(2) == 1).put("選んだ時", q.getLong(3))); }
            }
            if (rooms.length() == 0) break;
            JSONObject r;
            try { r = post(new JSONObject().put("足す", rows).put("部屋々", rooms)); } catch (Exception e) { if (dirty) sp.edit().putBoolean("dirty", true).apply(); throw e; }
            synchronized (this) { for (String[] x : sent) db.execSQL("UPDATE msg SET sent = 1 WHERE room = ? AND t = ? AND id = ?", x); }
            gone(r.optJSONObject("消した"));
            Log.i(TAG, "KOMADO_LINE sent " + sent.size());
        }
        ok();
    }
    private void ok() { main.removeCallbacks(again); if (!sp.getString("err", "").isEmpty()) { sp.edit().putString("err", "").apply(); changed(); } }

    private JSONObject post(JSONObject d) throws Exception {
        Uri u = Uri.parse(BuildConfig.INN_URL); String origin = u.getScheme() + "://" + u.getAuthority();
        String ck = CookieManager.getInstance().getCookie(origin + "/");
        if (ck == null || ck.trim().isEmpty()) throw new Stop("宿の本人確認がまだ");
        HttpURLConnection h = (HttpURLConnection) new URL(BuildConfig.LINE_URL.isEmpty() ? origin + "/_line" : BuildConfig.LINE_URL).openConnection();
        try {
            h.setRequestMethod("POST"); h.setInstanceFollowRedirects(false); h.setConnectTimeout(15000); h.setReadTimeout(30000); h.setDoOutput(true);
            h.setRequestProperty("Cookie", ck); h.setRequestProperty("Content-Type", "text/plain;charset=utf-8"); h.setRequestProperty("User-Agent", "YadoKomado/2");
            h.getOutputStream().write(d.toString().getBytes(StandardCharsets.UTF_8));
            int s = h.getResponseCode();
            if (s == 301 || s == 302 || s == 303 || s == 307 || s == 401 || s == 403) throw new Stop("宿の本人確認が切れている");
            if (s != 200) throw new Stop("宿の門 " + s);
            JSONObject r = new JSONObject(new String(all(h.getInputStream()), StandardCharsets.UTF_8));
            long t = r.optLong("今", 0); if (t > 0) sp.edit().putLong("off", t - System.currentTimeMillis()).apply();
            return r;
        } finally { h.disconnect(); }
    }
}
