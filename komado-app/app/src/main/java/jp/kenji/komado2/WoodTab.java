package jp.kenji.komado2;

import android.content.Context;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.BitmapShader;
import android.graphics.BlurMaskFilter;
import android.graphics.Canvas;
import android.graphics.LinearGradient;
import android.graphics.Matrix;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.RadialGradient;
import android.graphics.RectF;
import android.graphics.Shader;
import android.graphics.drawable.Drawable;
import android.view.View;
import android.view.WindowManager;

/** 木の札（v3.3 12-23 けんじ「最小化したタブも木に。ずっと木でサイズも変わらず」「ランタンと同じ部品にできる？」）。
 *  右のランタンと、左のしまった窓のタブは、どちらもこれ1つ。宿の .木札（骨組み.css・飾り.css）と同じ数字で描くので、
 *  小窓が描く札と宿が描く札が入れかわっても、色も大きさも変わらない。数字を変える時は両方を直す。
 *  mark が null ならランタン、字があればその印を丸い紙にのせたタブ。
 *  v3.8: どちらも 左右どちらの端にも付く（はじめは ランタン＝右・タブ＝左）。付く側が変わると、縁の無い側と明るさの向きも裏返る */
final class WoodTab extends View {
    static final int W = 32, H = 60; // dp。宿の .木札 の 幅・高さ
    private static final float ROUND = 16, EDGE = 2, TILE = 220, PAPER = 24, MARK = 15;

    final String name;            // 窓の名（ランタンは空）
    final boolean tab;            // 窓のタブか（false はランタン）
    boolean left;                 // いま付いている側
    int away;                     // 端から離れている分（px）。引いている間と、端へもどる動きの間だけ
    android.animation.ValueAnimator back;
    WindowManager.LayoutParams lp;
    float y = 0.4f, yLand = -1;   // タブだけ: 縦と横の、中心の高さ（画面の何割か）。横がまだなら負
    boolean held;                 // 指でつかんでいる間は、勝手に置き直さない

    private String mark;
    private final float dp;
    private final Paint edge = new Paint(Paint.ANTI_ALIAS_FLAG), wood = new Paint(Paint.ANTI_ALIAS_FLAG | Paint.FILTER_BITMAP_FLAG),
            shade = new Paint(Paint.ANTI_ALIAS_FLAG), lit = new Paint(Paint.ANTI_ALIAS_FLAG), p = new Paint(Paint.ANTI_ALIAS_FLAG),
            text = new Paint(Paint.ANTI_ALIAS_FLAG | Paint.SUBPIXEL_TEXT_FLAG);
    private final Path outer = new Path(), inner = new Path(), gloss = new Path();
    private static Bitmap grain;  // 木目は1枚を使い回す
    private final Drawable icon;
    private Bitmap halo; private final int[] haloAt = new int[2];
    private boolean pressed;

    WoodTab(Context c, String name, String mark) {
        super(c);
        this.name = name; this.mark = mark; left = tab = mark != null;
        dp = c.getResources().getDisplayMetrics().density;
        setLayerType(LAYER_TYPE_SOFTWARE, null); // 光と影のぼかし（BlurMaskFilter）のため。小さい絵なので軽い
        if (grain == null) grain = BitmapFactory.decodeResource(c.getResources(), R.drawable.kimoku);
        edge.setColor(0xFF2E1A0B);
        lit.setColor(0x40FFFFFF);
        text.setColor(0xFF4A3520); text.setTextAlign(Paint.Align.CENTER); text.setTextSize(MARK * dp);
        icon = tab ? null : c.getDrawable(R.drawable.lantern);
        setContentDescription(tab ? name + "を開く" : "チャットを開く");
    }

    void setMark(String m) { if (tab && m != null && !m.equals(mark)) { mark = m; invalidate(); } }
    /** 小さい丸の印: 灯は 会話中（v3.6。緑 = 聞いている・灰 = ミュート）、タブは 録音中（v3.8。赤）。0 = 無し */
    private int talk;
    void setTalk(int c) { if (talk != c) { talk = c; invalidate(); } }
    void setPressedLook(boolean b) { pressed = b; invalidate(); }

    /** 付く側を替える（形は幅と高さが決まっていれば その場で作り直す） */
    void setLeft(boolean l) { if (left == l) return; left = l; if (getWidth() > 0) { shape(getWidth(), getHeight()); invalidate(); } }

    @Override protected void onSizeChanged(int w, int h, int ow, int oh) {
        shape(w, h);
        // スワイプで戻る・ホームのスマホで、端の札を横へ引いた時に「戻る」に取られないように（端の札の大きさだけ）
        if (android.os.Build.VERSION.SDK_INT >= 29) setSystemGestureExclusionRects(java.util.Collections.singletonList(new android.graphics.Rect(0, 0, w, h)));
    }

    private void shape(int w, int h) {
        float e = EDGE * dp, r = ROUND * dp, l = left ? 0 : e, rr = left ? w - e : w; // 画面のはしの側には縁が無い
        outer.reset(); outer.addRoundRect(left ? new RectF(-2 * r, 0, w, h) : new RectF(0, 0, w + 2 * r, h), r, r, Path.Direction.CW);
        inner.reset(); inner.addRoundRect(left ? new RectF(-2 * r, e, w - e, h - e) : new RectF(e, e, w + 2 * r, h - e), r - e, r - e, Path.Direction.CW);
        Path low = new Path(inner); low.offset(0, dp); gloss.reset(); gloss.op(inner, low, Path.Op.DIFFERENCE); // inset 0 1px 0 #ffffff40（上のつや）
        // 宿の「木目 center / 220px」: 縁の内側の真ん中に、木目の真ん中を合わせる
        BitmapShader sh = new BitmapShader(grain, Shader.TileMode.REPEAT, Shader.TileMode.REPEAT);
        float s = TILE * dp / grain.getWidth(); Matrix m = new Matrix(); m.setScale(s, s);
        m.postTranslate((l + rr) / 2f - TILE * dp / 2f, h / 2f - s * grain.getHeight() / 2f); sh.setLocalMatrix(m); wood.setShader(sh);
        shade.setShader(new LinearGradient(l, 0, rr, 0, left ? 0x38000000 : 0x1FFFFFFF, left ? 0x1FFFFFFF : 0x38000000, Shader.TileMode.CLAMP));
        halo = null;
    }

    @Override protected void onDraw(Canvas c) {
        int w = getWidth(), h = getHeight();
        float e = EDGE * dp, cx = left ? (w - e) / 2f : (w + e) / 2f, cy = h / 2f;
        c.save(); c.clipRect(0, 0, w, h);
        c.drawPath(outer, edge);
        c.drawPath(inner, wood); c.drawPath(inner, shade); c.drawPath(gloss, lit);
        if (tab) drawMark(c, cx, cy); else drawLantern(c, cx, cy);
        if (talk != 0) { float tx = left ? w - 10 * dp : 10 * dp; p.reset(); p.setAntiAlias(true); p.setColor(0xFFFFFFFF); c.drawCircle(tx, 11 * dp, 6 * dp, p); p.setColor(talk); c.drawCircle(tx, 11 * dp, 4.5f * dp, p); }
        if (pressed) { p.reset(); p.setAntiAlias(true); p.setColor(0x26FFFFFF); c.drawPath(outer, p); }
        c.restore();
    }

    /** 丸い紙に窓の印（宿の .wk-札の絵: 生成りの紙・金のふち・小さな影） */
    private void drawMark(Canvas c, float cx, float cy) {
        float r = PAPER / 2 * dp;
        p.reset(); p.setAntiAlias(true); p.setColor(0x88000000); p.setMaskFilter(new BlurMaskFilter(blur(3), BlurMaskFilter.Blur.NORMAL)); c.drawCircle(cx, cy + dp, r, p);
        p.reset(); p.setAntiAlias(true); p.setColor(0xFFD4A93A); c.drawCircle(cx, cy, r + 1.5f * dp, p);
        p.setColor(0xFFFFFFFF); p.setShader(new RadialGradient(cx, cy, r * 1.4142f, 0xFFFFFAF0, 0xFFF1DFB6, Shader.TileMode.CLAMP)); c.drawCircle(cx, cy, r, p);
        Paint.FontMetrics f = text.getFontMetrics();
        c.drawText(mark, cx, cy - (f.ascent + f.descent) / 2f, text);
    }

    private void drawLantern(Canvas c, float cx, float cy) {
        int iw = Math.round(22 * dp), ih = Math.round(32 * dp), l = Math.round(cx - iw / 2f), t = Math.round(cy - ih / 2f);
        if (halo == null) { // 灯の光（宿の drop-shadow(0 0 5px #ffc85acc)）
            Bitmap b = Bitmap.createBitmap(iw, ih, Bitmap.Config.ARGB_8888); icon.setBounds(0, 0, iw, ih); icon.draw(new Canvas(b));
            Paint q = new Paint(); q.setMaskFilter(new BlurMaskFilter(blur(5), BlurMaskFilter.Blur.NORMAL)); halo = b.extractAlpha(q, haloAt);
        }
        p.reset(); p.setAntiAlias(true); p.setColor(0xCCFFC85A); c.drawBitmap(halo, l + haloAt[0], t + haloAt[1], p);
        icon.setBounds(l, t, l + iw, t + ih); icon.draw(c);
    }

    /** CSS のぼかしの長さ（px）を BlurMaskFilter の半径に（CSS は ぼけの幅＝長さの半分、Android は 半径×0.577＋0.5） */
    private float blur(float css) { return Math.max(1f, (css * dp / 2f - 0.5f) / 0.57735f); }
}
