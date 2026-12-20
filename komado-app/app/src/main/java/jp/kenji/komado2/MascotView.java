package jp.kenji.komado2;

import android.animation.ObjectAnimator;
import android.animation.ValueAnimator;
import android.content.Context;
import android.graphics.Bitmap;
import android.view.animation.AccelerateDecelerateInterpolator;
import android.widget.ImageView;

/** 浮かぶマスコット。絵は宿の 絵/<子>_ちび.webp（はじめは中に入れた愛莉）。ゆっくり息をする動きだけ（電池にやさしい） */
final class MascotView extends ImageView {
    private ObjectAnimator breath;

    MascotView(Context c) {
        super(c);
        setScaleType(ScaleType.FIT_CENTER);
        setAdjustViewBounds(true);
        setContentDescription("マスコット（押すとメニュー）");
    }

    void setBitmapAndStart(Bitmap b) {
        if (b != null) setImageBitmap(b); else setImageResource(R.drawable.mascot_airi);
        if (breath == null) {
            breath = ObjectAnimator.ofFloat(this, "scaleY", 1f, 1.025f);
            breath.setDuration(1900); breath.setRepeatCount(ValueAnimator.INFINITE); breath.setRepeatMode(ValueAnimator.REVERSE);
            breath.setInterpolator(new AccelerateDecelerateInterpolator());
        }
        post(() -> { setPivotX(getWidth() / 2f); setPivotY(getHeight()); if (!breath.isStarted()) breath.start(); });
    }

    void pauseBreath(boolean p) { if (breath == null) return; if (p) breath.pause(); else breath.resume(); }
}
