package jp.kenji.komado2;

import android.content.Context;
import android.content.SharedPreferences;

import org.json.JSONObject;

/** 小窓の覚え（端末の中だけ）。宿の ⚙ 設定の「小窓」の段が getSetting/setSetting で読み書きする値も、ここに JSON で置く */
final class Prefs {
    private final SharedPreferences sp;

    Prefs(Context c) { sp = c.getSharedPreferences("komado", Context.MODE_PRIVATE); }

    /** 灯の高さ（キーボードの無い画面の何割か）。縦と横は別に覚え、横がまだなら縦と同じ */
    float lanternY(boolean land) { float y = sp.getFloat("lanternY", 0.44f); return land ? sp.getFloat("lanternYLand", y) : y; }
    void lanternY(boolean land, float y) { sp.edit().putFloat(land ? "lanternYLand" : "lanternY", Math.max(0.08f, Math.min(0.92f, y))).apply(); }

    /** v3.8 木札の付く側。1枚ずつ、縦と横は別に覚える（横がまだなら縦と同じ）。覚えが無ければ「いつも付く側」（設定 tabSide）、それも無ければ def（前からの側）。鍵は 灯 か 札:窓の名 */
    private JSONObject sides() { try { return new JSONObject(sp.getString("sides", "{}")); } catch (Exception e) { return new JSONObject(); } }
    boolean woodLeft(String key, boolean land, boolean def) {
        JSONObject o = sides().optJSONObject(key); String s = o == null ? "" : o.optString("縦", "");
        if (o != null && land) s = o.optString("横", s);
        if (s.isEmpty()) s = tabSide();
        return s.isEmpty() ? def : "左".equals(s);
    }
    void putWoodLeft(String key, boolean land, boolean left) {
        try {
            JSONObject all = sides(), o = all.optJSONObject(key); if (o == null) all.put(key, o = new JSONObject());
            o.put(land ? "横" : "縦", left ? "左" : "右"); sp.edit().putString("sides", all.toString()).apply();
        } catch (Exception ignored) { }
    }
    void clearSides() { sp.edit().remove("sides").apply(); }
    /** いつも付く側: 左・右・空（まだ選んでいない = 灯は右、タブは左） */
    String tabSide() { String s = all().optString("tabSide", ""); return s.matches("左|右") ? s : ""; }

    int mascotX(int def) { return sp.getInt("mascotX", def); }
    int mascotY(int def) { return sp.getInt("mascotY", def); }
    void mascotXY(int x, int y) { sp.edit().putInt("mascotX", x).putInt("mascotY", y).apply(); }

    synchronized JSONObject all() {
        try { return new JSONObject(sp.getString("settings", "{}")); } catch (Exception e) { return new JSONObject(); }
    }

    /** 値は JSON の文字（宿が JSON.stringify して渡す）。null なら消す */
    synchronized void put(String k, String json) {
        JSONObject o = all();
        try {
            if (json == null) o.remove(k);
            else o.put(k, new org.json.JSONTokener(json).nextValue());
        } catch (Exception e) {
            try { o.put(k, json); } catch (Exception ignored) { }
        }
        sp.edit().putString("settings", o.toString()).apply();
    }

    synchronized String getJson(String k) {
        Object v = all().opt(k);
        if (v == null) return null;
        if (v instanceof String) return JSONObject.quote((String) v);
        return String.valueOf(v);
    }

    /** 動く子: "愛莉_星空ドレス_" のような 絵/動く服 の名の頭。空なら止まった絵 */
    String mascotMotion() { String k = all().optString("mascotMotion", ""); return k.matches("[^/\\\\?#%]{1,40}_") ? k : ""; }
    String mascot() { return all().optString("mascot", "愛莉"); }
    /** 12-21 着替え: 宿の試着室で着せた服の止まった絵（"絵/試着_愛莉_○○_立つ.webp"）。空なら いつもの ちびの絵 */
    String mascotImage() { String p = all().optString("mascotImage", ""); return p.matches("絵/[^/\\\\?#%]{1,80}\\.webp") ? p : ""; }
    double mascotScale() { double s = all().optDouble("mascotScale", 1.0); return Double.isNaN(s) ? 1.0 : Math.max(0.5, Math.min(5, s)); }
    /** マスコットの節電: off / low / always。まだ選んでいなければ、前の「🔋 節電」（eco）が入なら always、ほかは off */
    String ecoMode() { JSONObject o = all(); String m = o.optString("ecoMode", ""); return m.matches("off|low|always") ? m : o.optBoolean("eco", false) ? "always" : "off"; }
    int ecoPct() { return Math.max(5, Math.min(95, all().optInt("ecoPct", 20))); }
    boolean mascotShown() { return all().optBoolean("mascotShown", true); }
}
