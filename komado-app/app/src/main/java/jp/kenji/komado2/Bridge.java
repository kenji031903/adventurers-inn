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

    Bridge(FloatService s) { this.s = s; save = SaveBox.get(s); }

    private void ui(Runnable r) { s.main.post(r); }

    @JavascriptInterface public boolean komadoMode() { return !s.isFullMode(); }
    @JavascriptInterface public String getSetting(String k) { return s.prefs.getJson(k); }
    @JavascriptInterface public String getSettings() { return s.prefs.all().toString(); }
    /** v3.4 🔋 節電: {level, charging, on}。これがある小窓は ecoMode・ecoPct で決まる */
    @JavascriptInterface public String ecoState() { return s.ecoState(); }
    @JavascriptInterface public boolean setSetting(String k, String json) { s.prefs.put(k, json); ui(() -> s.settingChanged(k)); return true; }
    @JavascriptInterface public boolean close() { ui(s::closePanel); return true; }
    /** 宿をまるごと開く（小窓のメニューの「ホーム」）。重ね窓を閉じて、小窓のアプリの画面を前に出す */
    @JavascriptInterface public boolean openFull() { ui(() -> { s.closePanel(); s.startActivity(new Intent(s, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_REORDER_TO_FRONT)); }); return true; }
    /** 宿が今出しているもの（メニューだけ＝'メニュー'、ほか＝'他'）。メニューの間はマスコットを出したままにする */
    @JavascriptInterface public boolean panelKind(String k) { ui(() -> s.setPanelKind(k)); return true; }
    /** メニューの上と下（宿の px）。マスコットがメニューの後ろに隠れるときは、メニューの上か下へよける */
    @JavascriptInterface public boolean menuRect(String top, String bottom) { try { float t = Float.parseFloat(top), b = Float.parseFloat(bottom); ui(() -> s.dodgeMenu(t, b)); } catch (Exception ignored) { } return true; }
    /** 12-21 最小化した窓の札の一覧（JSON [{名,絵,y,横,側,横側,赤}]。y から先は無くてもよい。側＝縦の時に付く側・横側＝横の時・赤＝録音中の印）。小窓が閉じている間も、ランタンと同じく画面の左はしに出しておく */
    @JavascriptInterface public boolean tabs(String json) { ui(() -> s.setTabs(json)); return true; }
    @JavascriptInterface public boolean lanternAt(String y) { try { float v = Float.parseFloat(y); ui(() -> s.moveLanternTo(v)); } catch (Exception ignored) { } return true; }
    /** v3.8 宿の中で灯を反対側へ動かした（'左' か '右'）。この口があれば、木札が左右どちらにも付く小窓 */
    @JavascriptInterface public boolean lanternSide(String side) { if (!"左".equals(side) && !"右".equals(side)) return false; ui(() -> s.moveLanternSide("左".equals(side))); return true; }
    @JavascriptInterface public boolean hideOverlay(int ms) { ui(() -> s.hideFloatsFor(ms)); return true; }
    @JavascriptInterface public boolean micAllowed() { return s.checkSelfPermission(android.Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED; }
    @JavascriptInterface public boolean askMic() { ui(() -> s.startActivity(new Intent(s, MainActivity.class).putExtra(MainActivity.EXTRA_ASK, true).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))); return true; }
    @JavascriptInterface public boolean say(String who, String text) { ui(() -> s.say(who, text)); return true; }
    /** 12-21 端末の声で読む（WebView には speechSynthesis が無いため）。読み終えたら window.__ykSpoke(tag) */
    @JavascriptInterface public boolean speak(String text, float pitch, float rate, String tag) { ui(() -> s.speak(text, pitch, rate, tag)); return true; }
    @JavascriptInterface public boolean stopSpeak() { ui(s::stopSpeak); return true; }
    /** 12-21 v2.5 Android の音声認識（ボイスメモが混んだ時のスマホの文字起こし）。字は window.__ykHeard(字, 決まりか)、終わりは __ykListenEnd(わけ) */
    @JavascriptInterface public boolean listenStart(String lang) { ui(() -> s.listenStart(lang)); return true; }
    /** 12-23 v3.4 マイクの様子（JSON {call, silenced, recs, fg, listening}）。声が届かない時の わけ に使う */
    @JavascriptInterface public String micState() { return s.micState(); }
    /** 12-24 v3.5 宿が自分で録る時（● の会話）に、ワイヤレスイヤホンのマイクへ替える・返す。使えたら イヤホンの名前、無ければ空 */
    @JavascriptInterface public String earMic(boolean on) { return s.earMic(on); }
    @JavascriptInterface public boolean listenStop() { ui(s::listenStop); return true; }
    /** 12-21 v2.6 コピーした画像を読む（浮いている窓の WebView は貼りつけで画像を渡さないため）。{"type","b64","name"} か {"わけ"} */
    @JavascriptInterface public String clipImage() {
        try {
            android.content.ClipboardManager cm = (android.content.ClipboardManager) s.getSystemService(android.content.Context.CLIPBOARD_SERVICE);
            android.content.ClipData c = cm == null ? null : cm.getPrimaryClip();
            if (c == null || c.getItemCount() == 0) return "{\"わけ\":\"コピーした物が見つからなかったよ（読めないことがあるので、小窓の窓を一度さわってからもう一度押してね）\"}";
            for (int i = 0; i < c.getItemCount(); i++) {
                android.net.Uri u = c.getItemAt(i).getUri(); if (u == null) continue;
                String t = s.getContentResolver().getType(u);
                if (t == null || !t.startsWith("image/")) continue;
                try (java.io.InputStream in = s.getContentResolver().openInputStream(u)) {
                    if (in == null) continue;
                    java.io.ByteArrayOutputStream o = new java.io.ByteArrayOutputStream(); byte[] b = new byte[65536]; int n, all = 0;
                    while ((n = in.read(b)) > 0) { all += n; if (all > 20 * 1024 * 1024) return "{\"わけ\":\"画像が大きすぎるよ（20MBまで）\"}"; o.write(b, 0, n); }
                    org.json.JSONObject j = new org.json.JSONObject();
                    j.put("type", t); j.put("name", "コピーした画像" + (t.contains("png") ? ".png" : t.contains("webp") ? ".webp" : ".jpg"));
                    j.put("b64", android.util.Base64.encodeToString(o.toByteArray(), android.util.Base64.NO_WRAP));
                    android.util.Log.i("KOMADO", "KOMADO_CLIP image " + all);
                    return j.toString();
                }
            }
            return "{\"わけ\":\"コピーした物に画像がなかったよ。画像を長押しして「画像をコピー」してから押してね\"}";
        } catch (Exception e) { return "{\"わけ\":\"画像を読めなかったよ\"}"; }
    }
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
    // ---------- 12-22 v2.7 よく使うアプリ（ケンジ「まえはパッケージ名だけで足せた」）: 入っているアプリ（ホームに出るもの）を一覧・名前の一部で探す・名前と絵を返す
    /** ホームに出るアプリ [label, pkg] の一覧（この小窓は除く）。名前順 */
    private java.util.List<String[]> launchers() {
        java.util.List<String[]> l = new java.util.ArrayList<>();
        java.util.Set<String> seen = new java.util.HashSet<>();
        PackageManager pm = s.getPackageManager();
        try {
            Intent i = new Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER);
            for (android.content.pm.ResolveInfo r : pm.queryIntentActivities(i, 0)) {
                String pkg = r.activityInfo.packageName;
                if (pkg.equals(s.getPackageName()) || !seen.add(pkg)) continue;
                l.add(new String[]{ String.valueOf(r.loadLabel(pm)).trim(), pkg });
            }
        } catch (Exception ignored) { }
        final java.text.Collator c = java.text.Collator.getInstance(java.util.Locale.JAPANESE);
        java.util.Collections.sort(l, (a, b) -> c.compare(a[0], b[0]));
        return l;
    }
    /** 探す時の形をそろえる（大文字小文字・カタカナとひらがな・空白・全角英数） */
    private static String norm(String t) {
        if (t == null) return "";
        t = java.text.Normalizer.normalize(t, java.text.Normalizer.Form.NFKC).toLowerCase(java.util.Locale.ROOT);
        StringBuilder b = new StringBuilder();
        for (int k = 0; k < t.length(); k++) {
            char ch = t.charAt(k);
            if (Character.isWhitespace(ch) || ch == '・' || ch == '-' || ch == '_') continue;
            if (ch >= 'ァ' && ch <= 'ヶ') ch = (char) (ch - 0x60);
            b.append(ch);
        }
        return b.toString();
    }
    private static org.json.JSONObject app(String[] a) throws org.json.JSONException { return new org.json.JSONObject().put("label", a[0]).put("pkg", a[1]); }
    /** 名前の一部・パッケージ名で探す → {status:'one'|'many'|'none', apps:[{label,pkg}]}。名前がぴったりの物が1つなら one */
    @JavascriptInterface public String findApp(String q) {
        try {
            String n = norm(q); org.json.JSONObject r = new org.json.JSONObject(); org.json.JSONArray hit = new org.json.JSONArray();
            if (n.isEmpty()) return r.put("status", "none").put("apps", hit).toString();
            java.util.List<String[]> all = launchers(), exact = new java.util.ArrayList<>(), part = new java.util.ArrayList<>();
            for (String[] a : all) {
                if (a[1].equalsIgnoreCase(q.trim()) || norm(a[0]).equals(n)) exact.add(a);
                else if (norm(a[0]).contains(n) || a[1].toLowerCase(java.util.Locale.ROOT).contains(n)) part.add(a);
            }
            java.util.List<String[]> use = exact.size() == 1 ? exact : new java.util.ArrayList<>(exact);
            if (exact.size() != 1) use.addAll(part);
            for (int k = 0; k < use.size() && k < 12; k++) hit.put(app(use.get(k)));
            return r.put("status", use.isEmpty() ? "none" : use.size() == 1 ? "one" : "many").put("apps", hit).toString();
        } catch (Exception e) { return "{\"status\":\"error\",\"apps\":[]}"; }
    }
    /** 入っているアプリの一覧 [{label,pkg}] */
    @JavascriptInterface public String listApps() {
        org.json.JSONArray a = new org.json.JSONArray();
        try { for (String[] x : launchers()) a.put(app(x)); } catch (Exception ignored) { }
        return a.toString();
    }
    /** パッケージ名 → アプリの名前（入っていなければ ""） */
    @JavascriptInterface public String appLabel(String pkg) {
        try { PackageManager pm = s.getPackageManager(); return String.valueOf(pm.getApplicationLabel(pm.getApplicationInfo(pkg, 0))).trim(); } catch (Exception e) { return ""; }
    }
    /** パッケージ名 → アプリの絵（96px の PNG の data: URL。入っていなければ ""） */
    @JavascriptInterface public String appIcon(String pkg) {
        try {
            android.graphics.drawable.Drawable d = s.getPackageManager().getApplicationIcon(pkg);
            int z = 96; android.graphics.Bitmap bm = android.graphics.Bitmap.createBitmap(z, z, android.graphics.Bitmap.Config.ARGB_8888);
            android.graphics.Canvas cv = new android.graphics.Canvas(bm); d.setBounds(0, 0, z, z); d.draw(cv);
            java.io.ByteArrayOutputStream o = new java.io.ByteArrayOutputStream(); bm.compress(android.graphics.Bitmap.CompressFormat.PNG, 100, o); bm.recycle();
            return "data:image/png;base64," + android.util.Base64.encodeToString(o.toByteArray(), android.util.Base64.NO_WRAP);
        } catch (Exception e) { return ""; }
    }
    @JavascriptInterface public boolean copy(String t) {
        ui(() -> ((ClipboardManager) s.getSystemService(Context.CLIPBOARD_SERVICE)).setPrimaryClip(ClipData.newPlainText("宿", t)));
        return true;
    }
    @JavascriptInterface public String modeNow() { String m = s.prefs.all().optString("mode", ""); return m; }
    @JavascriptInterface public boolean mode(String v) { s.prefs.put("mode", org.json.JSONObject.quote(v == null ? "" : v)); return true; }
    // ---------- 12-22 v2.8 選んだ人の LINE（中身は LineBox）。どれも1つ目は合言葉（宿の頁だけが持つ __ykLineKey）。ちがえば空を返す
    private boolean key(String k) { return s.lineKey.equals(k); }
    private LineBox line() { return LineBox.get(s); }
    @JavascriptInterface public String lineState(String k) { return key(k) ? line().state() : ""; }
    @JavascriptInterface public String lineNames(String k) { return key(k) ? line().names() : ""; }
    @JavascriptInterface public String lineRead(String k, String room, String before) { long t = Long.MAX_VALUE; try { t = (long) Double.parseDouble(before); } catch (Exception ignored) { } return key(k) ? line().read(room, t) : ""; }
    @JavascriptInterface public String lineFace(String k, String id) { return key(k) ? line().faceUrl(id) : ""; }
    @JavascriptInterface public boolean linePick(String k, String id) { return key(k) && line().pick(id); }
    @JavascriptInterface public boolean lineDrop(String k, String id) { return key(k) && line().drop(id); }
    @JavascriptInterface public boolean lineWhere(String k, String w) { return key(k) && line().where(w); }
    @JavascriptInterface public boolean lineGone(String k, String json) { if (!key(k)) return false; try { line().gone(new org.json.JSONObject(json)); return true; } catch (Exception e) { return false; } }
    @JavascriptInterface public boolean lineOpen(String k, String id) { if (!key(k)) return false; ui(() -> { String r = line().open(id); android.util.Log.i("KOMADO", "KOMADO_LINE open " + r); if (r.isEmpty()) s.tell("LINE が開けなかったよ"); else s.closePanel(); }); return true; }
    @JavascriptInterface public boolean lineAccess(String k) { if (!key(k)) return false; ui(s::openLineAccess); return true; }
    // ---------- 12-23 石ころの指紋（中身は FingerActivity）。1つ目は LINE と同じ合言葉。結果は __ykYubi(番, 様子, id, 値) で宿の頁へ
    @JavascriptInterface public String yubiState(String k) { return key(k) ? FingerActivity.state(s) : ""; }
    @JavascriptInterface public boolean yubiMake(String k, String id, int no) { return key(k) && s.yubiStart(true, id, no); }
    @JavascriptInterface public boolean yubiOpen(String k, String id, int no) { return key(k) && s.yubiStart(false, id, no); }
    @JavascriptInterface public boolean yubiForget(String k, String id) { if (!key(k) || !FingerActivity.idOk(id)) return false; FingerActivity.forget(id); return true; }
    // ---------- 12-23 端末に保存（中身は SaveBox）。1つ目は合言葉。返事の頭が ! なら わけ、空なら「この端末では使えない」（saveChunk だけは 空＝よし）
    private final SaveBox save;
    @JavascriptInterface public String saveBegin(String k, String name, String mime, String size) { return key(k) ? save.begin(name, mime, size) : ""; }
    @JavascriptInterface public String saveChunk(String k, String id, String at, String b64) { return key(k) ? save.chunk(id, at, b64) : "!宿の頁からだけ"; }
    @JavascriptInterface public String saveEnd(String k, String id) { return key(k) ? save.end(id) : "!宿の頁からだけ"; }
    @JavascriptInterface public boolean saveDrop(String k, String id) { return key(k) && save.drop(id); }
    // ---------- 12-23 v3.4 🔔 知らせるアプリ（中身は NotiBox。スマホの中だけ）。どれも1つ目は LINE と同じ合言葉。許可の画面は lineAccess
    private NotiBox noti() { return NotiBox.get(s); }
    @JavascriptInterface public String notiState(String k) { return key(k) ? noti().state() : ""; }
    @JavascriptInterface public String notiRead(String k) { return key(k) ? noti().read() : ""; }
    @JavascriptInterface public boolean notiPick(String k, String pkg) { return key(k) && noti().pick(pkg); }
    @JavascriptInterface public boolean notiDrop(String k, String pkg) { return key(k) && pkg != null && noti().drop(pkg); }
    @JavascriptInterface public boolean notiClear(String k) { return key(k) && noti().clear(); }
    @JavascriptInterface public boolean notiOpen(String k, String id) { if (!key(k)) return false; ui(() -> { String r = noti().open(id); android.util.Log.i("KOMADO", "KOMADO_NOTI open " + r); if (r.isEmpty()) s.tell("そのアプリが開けなかったよ"); else s.closePanel(); }); return true; }
    // まだ無いもの（昔の小窓にあったテレビ）と、合言葉のない昔の通知の口（いつも空）。宿は「無い」と受け取って、ブラウザと同じ動きをする
    @JavascriptInterface public String notiList() { return "[]"; }
    @JavascriptInterface public boolean notiAllowed() { return false; }
    @JavascriptInterface public boolean tvAvailable() { return false; }
    /** 12-26 v3.6 ● の会話中（けんじ「チャット画面を閉じた時でも会話は続くように」）。灯に印を付け、お知らせに 終了・ミュート を出す。押されたら window.__ykCall("hangup"|"mute") */
    @JavascriptInterface public boolean callState(boolean on, String who, boolean muted) { ui(() -> s.callState(on, who, muted)); return true; }
}
