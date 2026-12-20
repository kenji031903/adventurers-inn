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
import android.graphics.RectF;
import android.graphics.Shader;
import android.graphics.drawable.Drawable;
import android.view.View;

/** 宿のランタン（飾り.css の .土台-灯 と同じ: 木目の板・左だけ丸い角・濃茶の縁・灯の光）を、絵を読まずにその場で描く */
final class LanternView extends View {
    private final float dp;
    private final Paint wood = new Paint(Paint.ANTI_ALIAS_FLAG), shade = new Paint(Paint.ANTI_ALIAS_FLAG),
            edge = new Paint(Paint.ANTI_ALIAS_FLAG), glow = new Paint(Paint.ANTI_ALIAS_FLAG), hi = new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Drawable icon;
    private final Path shape = new Path();
    private boolean pressed;

    LanternView(Context c) {
        super(c);
        dp = c.getResources().getDisplayMetrics().density;
        setLayerType(LAYER_TYPE_SOFTWARE, null); // 光のぼかし（BlurMaskFilter）のため。小さい絵なので軽い
        Bitmap b = BitmapFactory.decodeResource(c.getResources(), R.drawable.kimoku);
        BitmapShader sh = new BitmapShader(b, Shader.TileMode.REPEAT, Shader.TileMode.REPEAT);
        Matrix m = new Matrix(); float s = 220f * dp / 2f / b.getWidth(); m.setScale(s, s); sh.setLocalMatrix(m); // 宿は 220px で敷く（端末の px の半分くらいの見え方に合わせる）
        wood.setShader(sh);
        edge.setStyle(Paint.Style.STROKE); edge.setStrokeWidth(2 * dp); edge.setColor(0xFF2E1A0B);
        hi.setStyle(Paint.Style.STROKE); hi.setStrokeWidth(1 * dp); hi.setColor(0x40FFFFFF);
        glow.setColor(0xCCFFC85A); glow.setMaskFilter(new BlurMaskFilter(6 * dp, BlurMaskFilter.Blur.NORMAL));
        icon = c.getDrawable(R.drawable.lantern);
        setContentDescription("チャットを開く");
    }

    void setPressedLook(boolean b) { pressed = b; invalidate(); }

    @Override protected void onSizeChanged(int w, int h, int ow, int oh) {
        float r = 16 * dp, e = dp; // 縁の太さの半分だけ内側に描く
        shape.reset();
        RectF box = new RectF(e, e, w + r, h - e); // 右の縁は画面の外へ（border-right:0）
        shape.addRoundRect(box, r, r, Path.Direction.CW);
        shade.setShader(new LinearGradient(0, 0, w, 0, 0x1FFFFFFF, 0x38000000, Shader.TileMode.CLAMP));
    }

    @Override protected void onDraw(Canvas c) {
        int w = getWidth(), h = getHeight();
        c.save(); c.clipRect(0, 0, w, h);
        c.drawPath(shape, wood);
        c.drawColor(0x22000000 & (pressed ? 0x00000000 : 0));
        c.drawPath(shape, shade);
        if (pressed) { Paint p = new Paint(); p.setColor(0x26FFFFFF); c.drawPath(shape, p); }
        c.drawLine(16 * dp, 2 * dp, w, 2 * dp, hi); // inset 0 1px 0 #ffffff40（上のつや）
        c.drawPath(shape, edge);
        int iw = Math.round(22 * dp), ih = Math.round(32 * dp), l = (w - iw) / 2 + Math.round(1 * dp), t = (h - ih) / 2;
        c.drawCircle(l + iw / 2f, t + ih * 0.52f, 7 * dp, glow);
        icon.setBounds(l, t, l + iw, t + ih); icon.draw(c);
        c.restore();
    }
}
