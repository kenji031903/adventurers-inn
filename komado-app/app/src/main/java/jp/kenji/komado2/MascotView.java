package jp.kenji.komado2;

import android.animation.ObjectAnimator;
import android.animation.ValueAnimator;
import android.annotation.SuppressLint;
import android.content.Context;
import android.content.MutableContextWrapper;
import android.graphics.Bitmap;
import android.graphics.Color;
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
    private String motionKey = "";
    private boolean paused, readyOnce, pageDone;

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
        if (b != null) still.setImageBitmap(b); else still.setImageResource(R.drawable.mascot_airi);
        if (breath == null) {
            breath = ObjectAnimator.ofFloat(still, "scaleY", 1f, 1.025f);
            breath.setDuration(1900); breath.setRepeatCount(ValueAnimator.INFINITE); breath.setRepeatMode(ValueAnimator.REVERSE);
            breath.setInterpolator(new AccelerateDecelerateInterpolator());
        }
        post(() -> { if (getHeight() > 0) still.setMaxWidth(Math.round(getHeight() * 1.1f)); still.setPivotX(still.getWidth() / 2f); still.setPivotY(still.getHeight()); if (!breath.isStarted() && motion == null) breath.start(); });
    }

    boolean hasMotion() { return motion != null; }

    /** key = "愛莉_星空ドレス_" のような名の頭（空なら止まった絵）。base = 動く服の置き場（https の公開の写し） */
    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    void setMotion(String key, String base, Host host) {
        if (key == null) key = "";
        if (key.equals(motionKey)) return;
        motionKey = key;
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
            @android.webkit.JavascriptInterface public void failed(String why) { final String w = why == null ? "" : why.length() > 40 ? why.substring(0, 40) : why; post(() -> { still.setVisibility(View.VISIBLE); host.failed(w); }); }
        }, "KomadoMascot");
        // 12-21 隠れている間に作った頁は、読み終わる前に止めない（止めると動画の読みこみも止まって、ずっと止まった絵のままになる）。読み終わってから止める
        pageDone = false;
        w.setWebViewClient(new android.webkit.WebViewClient() {
            @Override public void onPageFinished(WebView v, String url) { if (v != motion) return; pageDone = true; if (paused) pauseBreath(true); }
        });
        addView(w, new LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        motion = w;
        String q = "?k=" + android.net.Uri.encode(key) + "&b=" + android.net.Uri.encode(base);
        String html;
        try (java.io.InputStream in = getContext().getAssets().open("mascot.html")) {
            java.io.ByteArrayOutputStream o = new java.io.ByteArrayOutputStream(); byte[] buf = new byte[8192]; int n;
            while ((n = in.read(buf)) > 0) o.write(buf, 0, n);
            html = o.toString("UTF-8");
        } catch (Exception e) { html = ""; }
        html = html.replace("<head>", "<head><script>window.__q=" + org.json.JSONObject.quote(q) + ";</script>");
        // 動画は公開の写し（GitHub の宿）から。頁もそこに置いた形にする（file:// は使わない）
        w.loadDataWithBaseURL("https://kenji031903.github.io/adventurers-inn/komado/", html, "text/html", "utf-8", null);
    }

    /** 見えない間は止める（電池）。動く子のときは動画も止める */
    void pauseBreath(boolean p) {
        paused = p;
        if (motion != null) { if (!pageDone) return; motion.evaluateJavascript(p ? "window.__pause&&__pause()" : "window.__resume&&__resume()", null); if (p) motion.onPause(); else motion.onResume(); return; }
        if (breath == null) return; if (p) breath.pause(); else breath.resume();
    }

    /** 向き（歩く向き）。1 = 右、-1 = 左 */
    void face(int dir) { if (motion != null) motion.evaluateJavascript("window.__face&&__face(" + dir + ")", null); }
    void wake() { if (motion != null) motion.evaluateJavascript("window.__wake&&__wake()", null); }
}
