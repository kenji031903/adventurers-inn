package jp.kenji.komado2;

import android.content.Context;
import android.content.SharedPreferences;
import android.net.Uri;
import android.util.Log;
import android.webkit.CookieManager;

import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.Arrays;

/**
 * 動く子の動画の置き場（12-22 v2.9 セツナ。ケンジ「GitHub を非公開に」）。
 * 前は GitHub の公開の写しから流していたので、非公開にすると止まった。今は宿の門（Access の中）から、入った印（クッキー）を付けて1回だけ取り、
 * 端末にしまって、2回目からはしまった方を出す（電波がなくても・本人確認が切れても動く）。
 * 新しくなったかは、使った時に半日に1回だけ印（ETag）で聞く。替わっていなければ中身は来ない。絵や動画は Cloudflare の静かなファイルなので、門（Worker）の1日の枠は減らない。
 */
final class MotionStore {
    private static final String TAG = "komado";
    private static final long CHECK_MS = 12L * 3600 * 1000, KEEP_BYTES = 80L << 20;
    static final class No extends Exception { final int status; No(int s, String why) { super(why); status = s; } }

    private final File dir;
    private final SharedPreferences sp;

    MotionStore(Context c) {
        dir = new File(c.getFilesDir(), "motion"); //noinspection ResultOfMethodCallIgnored
        dir.mkdirs();
        sp = c.getSharedPreferences("komado_motion", Context.MODE_PRIVATE);
    }

    static boolean okName(String n) { return n != null && n.matches("(大/)?[^/\\\\?#%]{1,60}\\.webm|詰/(大/)?[^/\\\\?#%]{1,60}\\.mp4"); }
    private File file(String name) { return new File(dir, Uri.encode(name).replace("%", "_")); }

    /** しまってあればそれ、なければ宿から取る。画面の係ではない所（WebView の裏の係）から呼ぶ。同じ動画を同時に2回取らない */
    File get(String name) throws No { synchronized (locks.computeIfAbsent(name, k -> new Object())) { return getOne(name); } }
    private final java.util.concurrent.ConcurrentHashMap<String, Object> locks = new java.util.concurrent.ConcurrentHashMap<>(); // 動画ごとの順番（前の子の動画を待たずに、替えた子の動画を取りに行ける）
    /** 立て直しの時: 新しくなったかを、次に使う時に聞き直す（替わっていなければ中身は来ない） */
    void recheck() { SharedPreferences.Editor e = sp.edit(); for (String k : sp.getAll().keySet()) if (k.startsWith("t:")) e.remove(k); e.apply(); }
    private File getOne(String name) throws No {
        final File f = file(name);
        if (!f.exists()) { fetch(name, f); prune(f); return f; }
        //noinspection ResultOfMethodCallIgnored
        f.setLastModified(System.currentTimeMillis());
        if (System.currentTimeMillis() - sp.getLong("t:" + name, 0) > CHECK_MS) {
            sp.edit().putLong("t:" + name, System.currentTimeMillis()).apply(); // だめでも半日は聞かない
            new Thread(() -> { try { fetch(name, f); } catch (No e) { Log.i(TAG, "KOMADO_STORE keep " + name + " " + e.status); } }).start();
        }
        return f;
    }

    private void fetch(String name, File f) throws No {
        HttpURLConnection h = null;
        File tmp = new File(dir, f.getName() + "." + Thread.currentThread().getId() + ".tmp");
        try {
            StringBuilder p = new StringBuilder(BuildConfig.INN_URL).append(Uri.encode("絵")).append('/').append(Uri.encode("動く服"));
            for (String s : name.split("/")) p.append('/').append(Uri.encode(s));
            h = (HttpURLConnection) new URL(p.toString()).openConnection();
            h.setInstanceFollowRedirects(false); h.setConnectTimeout(15000); h.setReadTimeout(30000);
            h.setRequestProperty("User-Agent", "YadoKomado/2");
            String ck = CookieManager.getInstance().getCookie(BuildConfig.INN_URL); if (ck != null) h.setRequestProperty("Cookie", ck);
            String tag = sp.getString("e:" + name, ""); if (f.exists() && !tag.isEmpty()) h.setRequestProperty("If-None-Match", tag);
            int s = h.getResponseCode();
            if (s == 304) { Log.i(TAG, "KOMADO_STORE same " + name); return; }
            if (s == 404) { if (f.exists() && f.delete()) Log.i(TAG, "KOMADO_STORE gone " + name); throw new No(404, "動画が見つからない"); } // 宿から外した動き（しまった分も捨てる）
            if (s == 301 || s == 302 || s == 303 || s == 307 || s == 401 || s == 403) throw new No(401, "宿の本人確認がまだ");
            String ct = h.getContentType();
            if (s != 200) throw new No(502, "宿の門 " + s);
            if (ct == null || !ct.startsWith("video/")) throw new No(401, "宿の本人確認がまだ"); // ログインの頁が 200 で来た時
            long n = 0; int want = h.getContentLength();
            try (InputStream in = h.getInputStream(); FileOutputStream out = new FileOutputStream(tmp)) { byte[] b = new byte[32768]; int k; while ((k = in.read(b)) > 0) { out.write(b, 0, k); n += k; } }
            if (n < 1000 || (want > 0 && h.getContentEncoding() == null && n != want)) throw new No(504, "動画が途中で切れた");
            if (!tmp.renameTo(f)) throw new No(507, "端末にしまえない");
            String e = h.getHeaderField("ETag");
            sp.edit().putString("e:" + name, e == null ? "" : e).putLong("t:" + name, System.currentTimeMillis()).apply();
            Log.i(TAG, "KOMADO_STORE got " + name + " " + (n >> 10) + "K");
        } catch (No e) { throw e; }
        catch (Exception e) { throw new No(504, "動画を取りに行けない（電波）"); }
        finally { if (h != null) h.disconnect(); if (tmp.exists()) { //noinspection ResultOfMethodCallIgnored
            tmp.delete(); } }
    }

    /** しまいすぎない: 80MB を超えたら、長く使っていない物から捨てる（要る時にまた取れる） */
    private void prune(File keep) {
        File[] l = dir.listFiles(); if (l == null) return;
        Arrays.sort(l, (a, b) -> Long.compare(a.lastModified(), b.lastModified()));
        long sum = 0; for (File x : l) sum += x.length();
        for (File x : l) { if (sum <= KEEP_BYTES) break; if (x.equals(keep) || x.getName().endsWith(".tmp")) continue; long n = x.length(); if (x.delete()) sum -= n; }
    }
}
