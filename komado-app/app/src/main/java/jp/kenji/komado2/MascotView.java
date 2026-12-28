package jp.kenji.komado2;

import android.animation.ObjectAnimator;
import android.animation.ValueAnimator;
import android.annotation.SuppressLint;
import android.content.Context;
import android.content.MutableContextWrapper;
import android.graphics.Bitmap;
import android.graphics.Color;
import android.view.Gravity;
import android.view.MotionEvent;
import android.view.View;
import android.view.ViewGroup;
import android.view.animation.AccelerateDecelerateInterpolator;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.widget.FrameLayout;
import android.widget.ImageView;

/**
 * 浮かぶマスコット。
 * ・止まった絵（宿の 絵/<子>_ちび.webp）: ゆっくり息をする動きだけ（電池にやさしい）
 * ・12-21 動く子（ケンジ「動くモーションの子を選べるように。たまに歩いたり寝たり。昔の小窓を参考に」）:
 *   宿の 絵/動く服/<子>_<服>_<動き>.webm（透明つき）を小さな WebView で流す。動きの選び方は assets/mascot.html（昔の宿の版173・203と同じ決まり）。
 *   さわった指は いつもこの枠が受ける（ドラッグ・タップ・長押しは今までどおり）。動画が出るまでは止まった絵を見せておく
 */
final class MascotView extends FrameLayout {
    interface Host { int walk(int ms); void aspect(float r); void ready(); void failed(String why); }

    private final ImageView still;
    private WebView motion;
    private ObjectAnimator breath;
    private String motionKey = "-";
    private boolean paused, stopped, readyOnce, pageDone;

    MascotView(Context c) {
        super(c);
        still = new ImageView(c);
        still.setScaleType(ImageView.ScaleType.FIT_CENTER);
        still.setAdjustViewBounds(true);
        addView(still, new LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.MATCH_PARENT));
        setContentDescription("マスコット（押すとメニュー）");
    }

    @Override public boolean onInterceptTouchEvent(MotionEvent ev) { return true; }
    @SuppressLint("ClickableViewAccessibility") @Override public boolean onTouchEvent(MotionEvent e) { return true; }

    void setBitmapAndStart(Bitmap b) {
        still.setImageBitmap(b); // 12-22 v2.9: まだ絵が手元に無い時に 愛莉 を出さない（ほかの子に替えたのに愛莉のままに見えた）。取れなければ showChibi
        start();
    }
    /** 宿から絵を取れない時の、アプリに入れてある その子の ちび */
    void showChibi(String who) {
        still.setImageResource("セツナ".equals(who) ? R.drawable.mascot_setsuna : "ミスト".equals(who) ? R.drawable.mascot_mist : "奈央".equals(who) ? R.drawable.mascot_nao : "ヒナタ".equals(who) ? R.drawable.mascot_hinata : R.drawable.mascot_airi);
        start();
    }
    private void start() {
        if (breath == null) {
            breath = ObjectAnimator.ofFloat(still, "scaleY", 1f, 1.025f);
            breath.setDuration(1900); breath.setRepeatCount(ValueAnimator.INFINITE); breath.setRepeatMode(ValueAnimator.REVERSE);
            final AccelerateDecelerateInterpolator ad = new AccelerateDecelerateInterpolator(); breath.setInterpolator(t -> Math.round(ad.getInterpolation(t) * 24) / 24f); // v3.2 電池: 1秒60回でなく12回だけ描き替える（動きの幅は同じ）
        }
        post(() -> { if (getHeight() > 0) still.setMaxWidth(Math.round(getHeight() * 1.1f)); still.setPivotX(still.getWidth() / 2f); still.setPivotY(still.getHeight()); if (!breath.isStarted() && motion == null) breath.start(); });
    }

    @Override protected void onSizeChanged(int w, int h, int ow, int oh) { super.onSizeChanged(w, h, ow, oh); if (h != oh && h > 0) post(() -> { still.setMaxWidth(Math.round(getHeight() * 1.1f)); still.setPivotX(still.getWidth() / 2f); still.setPivotY(still.getHeight()); }); }

    /** v3.0 動画の頁は いつも「いちばん広い動きの幅」で枠の真ん中に置き、枠はそこから見えるのぞき窓にする。
     *  動きが替わって枠がせばまっても頁の大きさは変わらないので、並べ直すのを待つ間に 切れたり だれもいなくなったりしない */
    private int stageW;
    void stage(int w) {
        if (w == stageW) return; stageW = w; if (motion == null) return;
        LayoutParams lp = (LayoutParams) motion.getLayoutParams(); lp.width = w > 0 ? w : ViewGroup.LayoutParams.MATCH_PARENT; lp.gravity = Gravity.CENTER_HORIZONTAL; motion.setLayoutParams(lp);
    }

    /** 止まった絵を、この高さで出した時の幅（動く子から替わった直後は、枠の幅がまだ前のままなので 絵の形から出す） */
    int stillW(int h) {
        android.graphics.drawable.Drawable d = still.getDrawable(); float r = d == null || d.getIntrinsicHeight() <= 0 ? 0.6f : d.getIntrinsicWidth() / (float) d.getIntrinsicHeight();
        return Math.round(h * Math.max(0.2f, Math.min(1.1f, r)));
    }
    boolean hasMotion() { return motion != null; }
    /** 今出している動く子の名の頭（止まった絵なら空） */
    String motionName() { return motionName; }
    private String motionName = "", sizeDir = "";
    private boolean staying;
    /** メニューの間は歩かせない */
    void stay(boolean b) { if (b == staying) return; staying = b; if (motion != null && pageDone) motion.evaluateJavascript("window.__stay&&__stay(" + b + ")", null); }

    /** 12-22 v2.9 立て直し: 動画の頁だけを捨てて、次の setMotion で一から作る。この枠そのもの（画面の上の置き場）は外さないので、灯・札・宿の窓の重なりは変わらない */
    void reset() {
        if (motion != null) { removeView(motion); motion.destroy(); motion = null; }
        motionKey = "-"; motionName = ""; readyOnce = false; pageDone = false;
        still.setVisibility(View.VISIBLE);
    }

    /** 動画の頁の住所。本当には無い所（.invalid）で、頼みは全部 この枠が受けて MotionStore から出す（外へは1つも出ない） */
    private static final String PAGE = "https://komado.invalid/";

    /** key = "愛莉_星空ドレス_" のような名の頭（空なら止まった絵）。big = 大きく出す時（絵/動く服/大/） */
    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    void setMotion(String key, boolean big, MotionStore store, Host host) {
        if (key == null) key = "";
        String dir = PAGE + "m/" + (big ? android.net.Uri.encode("大") + "/" : "");
        if (key.equals(motionKey)) { // 同じ子のまま大きさだけ替わった: 頁は作り直さず、動画の細かさだけ入れ替える
            if (motion != null && !dir.equals(sizeDir)) { sizeDir = dir; motion.evaluateJavascript("window.__size&&__size(" + org.json.JSONObject.quote(dir) + ")", null); }
            return;
        }
        motionKey = key; motionName = key; sizeDir = dir;
        if (motion != null) { removeView(motion); motion.destroy(); motion = null; }
        still.setVisibility(View.VISIBLE);
        if (key.isEmpty()) { if (breath != null && !breath.isStarted()) breath.start(); return; }
        if (breath != null) breath.pause();
        readyOnce = false;
        WebView w = new WebView(new MutableContextWrapper(getContext().getApplicationContext()));
        w.setBackgroundColor(Color.TRANSPARENT);
        w.setVerticalScrollBarEnabled(false); w.setHorizontalScrollBarEnabled(false);
        WebSettings s = w.getSettings();
        s.setJavaScriptEnabled(true); s.setMediaPlaybackRequiresUserGesture(false); s.setDomStorageEnabled(false);
        w.addJavascriptInterface(new Object() {
            @android.webkit.JavascriptInterface public int walk(int ms) { return host.walk(ms); }
            @android.webkit.JavascriptInterface public void aspect(String r) { try { float v = Float.parseFloat(r); post(() -> host.aspect(v)); } catch (Exception ignored) { } }
            @android.webkit.JavascriptInterface public void ready() { post(() -> { still.setVisibility(View.INVISIBLE); if (!readyOnce) { readyOnce = true; host.ready(); } }); }
            /** v3.7: つまずいた印（重い道に落ちた・流すのを断られた・出し直した）。字だけ */
            @android.webkit.JavascriptInterface public void note(String t) { android.util.Log.i("KOMADO", "KOMADO_KO " + (t == null ? "" : t.length() > 120 ? t.substring(0, 120) : t)); }
            @android.webkit.JavascriptInterface public void failed(String why) { final String w = why == null ? "" : why.length() > 40 ? why.substring(0, 40) : why; post(() -> { still.setVisibility(View.VISIBLE); host.failed(w); }); }
        }, "KomadoMascot");
        // 12-21 隠れている間に作った頁は、読み終わる前に止めない（止めると動画の読みこみも止まって、ずっと止まった絵のままになる）。読み終わってから止める
        pageDone = false;
        w.setWebViewClient(new android.webkit.WebViewClient() {
            @Override public android.webkit.WebResourceResponse shouldInterceptRequest(WebView v, android.webkit.WebResourceRequest q) {
                android.net.Uri u = q.getUrl(); String path = u.getPath() == null ? "" : u.getPath();
                String name = "komado.invalid".equals(u.getHost()) && path.startsWith("/m/") ? path.substring(3) : null;
                if (!MotionStore.okName(name)) return answer(404, "なし", null);
                try { return answer(200, "OK", new java.io.FileInputStream(store.get(name)), name.endsWith(".mp4") ? "video/mp4" : "video/webm"); }
                catch (MotionStore.No e) { return answer(e.status, e.getMessage(), null); }
                catch (Exception e) { return answer(500, "端末から読めない", null); }
            }
            @Override public void onPageFinished(WebView v, String url) { if (v != motion) return; pageDone = true; if (paused) pauseBreath(true); if (staying) v.evaluateJavascript("window.__stay&&__stay(true)", null); if (eco) v.evaluateJavascript("window.__eco&&__eco(true)", null); }
        });
        addView(w, new LayoutParams(stageW > 0 ? stageW : ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT, Gravity.CENTER_HORIZONTAL));
        motion = w;
        String q = "?k=" + android.net.Uri.encode(key) + "&b=" + android.net.Uri.encode(dir) + (BuildConfig.DEBUG ? "&g=1" : ""); // g=1: 試しの機械（絵の回路が無い）でも詰めを合わせる
        String html;
        try (java.io.InputStream in = getContext().getAssets().open("mascot.html")) {
            java.io.ByteArrayOutputStream o = new java.io.ByteArrayOutputStream(); byte[] buf = new byte[8192]; int n;
            while ((n = in.read(buf)) > 0) o.write(buf, 0, n);
            html = o.toString("UTF-8");
        } catch (Exception e) { html = ""; }
        html = html.replace("<head>", "<head><script>window.__q=" + org.json.JSONObject.quote(q) + ";</script>");
        w.loadDataWithBaseURL(PAGE, html, "text/html", "utf-8", null);
    }

    private static android.webkit.WebResourceResponse answer(int status, String why, java.io.InputStream in) { return answer(status, why, in, "video/webm"); }
    private static android.webkit.WebResourceResponse answer(int status, String why, java.io.InputStream in, String type) {
        java.util.Map<String, String> h = new java.util.HashMap<>(); h.put("Cache-Control", "no-store");
        if (in == null) return new android.webkit.WebResourceResponse("text/plain", "utf-8", status, "NG", h, new java.io.ByteArrayInputStream(why.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        return new android.webkit.WebResourceResponse(type, null, status, "OK", h, in);
    }

    /** 宿に入れた時に呼ぶ: まだ動画が出せていなければ、待たずにもう一度取りに行く */
    void retry() { if (motion != null && pageDone && !readyOnce) motion.evaluateJavascript("window.__retry&&__retry()", null); }

    /** v3.2 節電: 動く子は ときどきだけ動く。止まった絵は息をしない */
    private boolean eco;
    void eco(boolean b) {
        if (b == eco) return; eco = b;
        if (motion != null) { if (pageDone) motion.evaluateJavascript("window.__eco&&__eco(" + b + ")", null); }
        else if (breath != null && !paused) { if (b) breath.pause(); else breath.resume(); }
    }

    /** 見えない間は止める（電池）。動く子のときは動画も止める */
    void pauseBreath(boolean p) {
        if (paused == p && !(p && pageDone && motion != null && !stopped)) return;
        paused = p; stopped = p && pageDone;
        if (motion != null) { if (!pageDone) return; if (!p) motion.onResume(); /* v3.7: 先に頁を起こす。寝たままの頁に「流して」と言うと、断られて止まったままになる */ motion.evaluateJavascript(p ? "window.__pause&&__pause()" : "window.__resume&&__resume()", null); if (p) motion.onPause(); return; }
        if (breath == null) return; if (p || eco) breath.pause(); else breath.resume();
    }

    /** 向き（歩く向き）。1 = 右、-1 = 左 */
    void face(int dir) { if (motion != null) motion.evaluateJavascript("window.__face&&__face(" + dir + ")", null); }
    void wake() { if (motion != null) motion.evaluateJavascript("window.__wake&&__wake()", null); }
}
