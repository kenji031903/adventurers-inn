package jp.kenji.komado2;

import android.content.Context;
import android.content.SharedPreferences;
import android.net.Uri;
import android.util.Base64;
import android.util.Log;
import android.webkit.CookieManager;

import org.json.JSONObject;

/**
 * ログインの印（Cloudflare Access の CF_Authorization）をアプリの中にしまっておき、
 * アプリを閉じて（プロセスが消えて）印が消えていたら、宿を開く前に戻す。
 * Access の印は「ブラウザを閉じたら消える」形で来ることがあり、WebView はプロセスごと消えると捨ててしまう。
 * 印そのものに期限（exp）が入っているので、期限までは戻してよい。期限が過ぎたら戻さない（ログインし直し）。
 */
final class LoginKeep {
    static final String NAME = "CF_Authorization";
    private static final String TAG = "KOMADO";
    private final SharedPreferences sp;
    private final String origin;

    LoginKeep(Context c) {
        sp = c.getSharedPreferences("komado_login", Context.MODE_PRIVATE);
        Uri u = Uri.parse(BuildConfig.INN_URL);
        origin = u.getScheme() + "://" + u.getHost() + "/";
    }

    /** 今の WebView に印があるか */
    String current() {
        String all = CookieManager.getInstance().getCookie(origin);
        if (all == null) return null;
        for (String part : all.split(";")) {
            String p = part.trim();
            if (p.startsWith(NAME + "=")) return p.substring(NAME.length() + 1);
        }
        return null;
    }

    /** 宿が読めたあとに呼ぶ: 印があればしまう */
    void save() {
        String v = current();
        if (v == null || v.isEmpty()) return;
        long exp = expOf(v);
        if (exp <= now()) return;
        if (!v.equals(sp.getString("v", null))) Log.i(TAG, "KOMADO_COOKIE saved exp=" + exp);
        sp.edit().putString("v", v).putLong("exp", exp).apply();
        CookieManager.getInstance().flush();
    }

    /** 宿を開く前に呼ぶ: 印が消えていて、しまった印が期限内なら戻す。終わったら then を呼ぶ */
    void restoreThen(Runnable then) {
        String have = current();
        String v = sp.getString("v", null);
        long exp = sp.getLong("exp", 0);
        if (have != null) { Log.i(TAG, "KOMADO_COOKIE present"); then.run(); return; }
        if (v == null || exp <= now() + 60) { Log.i(TAG, "KOMADO_COOKIE none"); then.run(); return; }
        long maxAge = exp - now();
        String c = NAME + "=" + v + "; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=" + maxAge;
        CookieManager.getInstance().setCookie(origin, c, ok -> {
            CookieManager.getInstance().flush();
            Log.i(TAG, "KOMADO_COOKIE restored ok=" + ok + " maxAge=" + maxAge);
            then.run();
        });
    }

    /** お知らせに出す一行: 今の印・しまった印 */
    String status() {
        long exp = sp.getLong("exp", 0);
        String kept = exp > now() ? "しまった印 あり（" + new java.text.SimpleDateFormat("yyyy/M/d", java.util.Locale.JAPAN).format(new java.util.Date(exp * 1000)) + " まで）" : "しまった印 なし";
        return "ログイン " + (current() != null ? "あり" : "なし") + "・" + kept;
    }

    /** 期限切れ・ログアウトのときに忘れる */
    void forget() { sp.edit().clear().apply(); }

    static long now() { return System.currentTimeMillis() / 1000; }

    /** JWT の真ん中（payload）の exp を読む。読めなければ 0 */
    static long expOf(String jwt) {
        try {
            String[] p = jwt.split("\\.");
            if (p.length < 2) return 0;
            String json = new String(Base64.decode(p[1], Base64.URL_SAFE | Base64.NO_PADDING | Base64.NO_WRAP), "UTF-8");
            return new JSONObject(json).optLong("exp", 0);
        } catch (Exception e) { return 0; }
    }
}
