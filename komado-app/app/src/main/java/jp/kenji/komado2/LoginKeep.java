package jp.kenji.komado2;

import android.content.Context;
import android.content.SharedPreferences;
import android.net.Uri;
import android.util.Log;
import android.webkit.CookieManager;

import java.util.ArrayList;
import java.util.List;

/**
 * ログインの印（宿のサイトのクッキー）を、名前を決めつけずに全部アプリの中にしまっておき、
 * アプリが閉じて（プロセスが消えて）印が消えていたら、宿を開く前に戻す。
 * v1.2 は CF_Authorization という名前だけを見ていて、実機では名前がちがったので何もしまえなかった。
 * 印の期限はサイトが決める。期限切れの印を戻しても、サイトがログインし直しを出すだけ（そのあと新しい印をしまう）。
 */
final class LoginKeep {
    private static final String TAG = "KOMADO";
    private static final long KEEP_SEC = 330L * 86400; // しまった印を戻すのは 330 日まで
    private final SharedPreferences sp;
    final String origin, host;

    LoginKeep(Context c) {
        sp = c.getSharedPreferences("komado_login2", Context.MODE_PRIVATE);
        Uri u = Uri.parse(BuildConfig.INN_URL);
        host = u.getHost();
        origin = u.getScheme() + "://" + host + "/";
    }

    /** 今の WebView にある、宿のサイトの印（name=value の並び） */
    static List<String[]> parse(String all) {
        List<String[]> r = new ArrayList<>();
        if (all == null) return r;
        for (String part : all.split(";")) {
            String p = part.trim(); int i = p.indexOf('=');
            if (i > 0) r.add(new String[]{p.substring(0, i), p.substring(i + 1)});
        }
        return r;
    }
    List<String[]> current() { return parse(CookieManager.getInstance().getCookie(origin)); }

    static String names(List<String[]> l) { StringBuilder b = new StringBuilder(); for (String[] c : l) { if (b.length() > 0) b.append(","); b.append(c[0]); } return b.toString(); }

    /** 宿が読めたあとに呼ぶ: 印をぜんぶしまって、WebView にもすぐ書かせる */
    void save() {
        CookieManager.getInstance().flush();
        String all = CookieManager.getInstance().getCookie(origin);
        if (all == null || all.trim().isEmpty()) { Log.i(TAG, "KOMADO_COOKIE save: none on " + host); return; }
        if (!all.equals(sp.getString("all", null))) Log.i(TAG, "KOMADO_COOKIE saved " + names(parse(all)));
        sp.edit().putString("all", all).putLong("at", now()).apply();
    }

    /** 宿を開く前に呼ぶ: しまった印のうち、今ないものを戻す。終わったら then を呼ぶ */
    void restoreThen(Runnable then) {
        List<String[]> kept = parse(sp.getString("all", null));
        long at = sp.getLong("at", 0);
        if (kept.isEmpty() || now() - at > KEEP_SEC) { Log.i(TAG, "KOMADO_COOKIE none kept"); then.run(); return; }
        List<String> have = new ArrayList<>(); for (String[] c : current()) have.add(c[0]);
        List<String[]> missing = new ArrayList<>(); for (String[] c : kept) if (!have.contains(c[0])) missing.add(c);
        if (missing.isEmpty()) { Log.i(TAG, "KOMADO_COOKIE present " + names(current())); then.run(); return; }
        long maxAge = Math.max(3600, KEEP_SEC - (now() - at));
        final int[] left = {missing.size()};
        for (String[] c : missing) {
            CookieManager.getInstance().setCookie(origin, c[0] + "=" + c[1] + "; Path=/; Secure; Max-Age=" + maxAge, ok -> {
                if (--left[0] == 0) {
                    CookieManager.getInstance().flush();
                    Log.i(TAG, "KOMADO_COOKIE restored " + names(missing) + " -> now " + names(current()));
                    then.run();
                }
            });
        }
    }

    /** ログインの途中: 宿の側の印を SameSite=None で付け直す（よそから戻る道でも送られるように）。中身は変えない */
    void relaxForReturn() {
        for (String[] c : current())
            CookieManager.getInstance().setCookie(origin, c[0] + "=" + c[1] + "; Path=/; Secure; SameSite=None");
    }

    /** お知らせに出す一行（名前だけ。中身は出さない） */
    String status() {
        List<String[]> cur = current(), kept = parse(sp.getString("all", null));
        String k = kept.isEmpty() ? "しまった印 なし" : "しまった印 " + kept.size() + "こ（" + new java.text.SimpleDateFormat("M/d H:mm", java.util.Locale.JAPAN).format(new java.util.Date(sp.getLong("at", 0) * 1000)) + "）";
        return "ログインの印 " + (cur.isEmpty() ? "なし" : cur.size() + "こ " + names(cur)) + "・" + k;
    }

    static long now() { return System.currentTimeMillis() / 1000; }
}
