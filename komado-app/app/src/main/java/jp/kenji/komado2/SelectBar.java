package jp.kenji.komado2;

import android.content.Context;
import android.graphics.Color;
import android.graphics.Rect;
import android.graphics.drawable.GradientDrawable;
import android.util.Log;
import android.util.TypedValue;
import android.view.ActionMode;
import android.view.Gravity;
import android.view.Menu;
import android.view.MenuInflater;
import android.view.MenuItem;
import android.view.View;
import android.view.ViewGroup;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.PopupMenu;
import android.widget.TextView;

// 12-21 ケンジ「スマホで部分選択やコピーができるように」: 浮いている窓（サービスの窓）には Activity が無いので、
// WebView が字を長押ししたときの「コピー・貼り付け」の帯（ActionMode）を Android が出せない。
// ここで小さな帯を自分で作って、WebView から来た項目（コピー・切り取り・貼り付け・すべて選択）だけを並べる。
final class SelectBar extends ActionMode {
    private final FrameLayout box;
    private final View target;
    private final ActionMode.Callback cb;
    private final Menu menu;
    private final LinearLayout bar;
    private final Context ctx;

    static ActionMode start(FrameLayout box, View target, ActionMode.Callback cb) {
        try {
            SelectBar m = new SelectBar(box, target, cb);
            if (!cb.onCreateActionMode(m, m.menu)) return null;
            cb.onPrepareActionMode(m, m.menu);
            m.show();
            Log.i("KOMADO_SELECT", "start items=" + m.menu.size());
            return m;
        } catch (Throwable e) { Log.w("KOMADO_SELECT", "start failed " + e); return null; }
    }

    private SelectBar(FrameLayout box, View target, ActionMode.Callback cb) {
        this.box = box; this.target = target; this.cb = cb; this.ctx = box.getContext();
        this.menu = new PopupMenu(ctx, target).getMenu();
        setType(ActionMode.TYPE_FLOATING);
        bar = new LinearLayout(ctx);
        bar.setOrientation(LinearLayout.HORIZONTAL);
        GradientDrawable bg = new GradientDrawable();
        bg.setColor(Color.parseColor("#F23B2A1A")); bg.setCornerRadius(dp(12)); bg.setStroke(dp(1), Color.parseColor("#C9902F"));
        bar.setBackground(bg); bar.setElevation(dp(8));
        bar.setPadding(dp(4), dp(2), dp(4), dp(2));
    }

    private int dp(float v) { return Math.round(TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_DIP, v, ctx.getResources().getDisplayMetrics())); }

    private static boolean keep(CharSequence t) {
        String s = t == null ? "" : t.toString();
        return s.matches("(?i).*(コピー|切り取り|貼り付け|すべて選択|全て選択|copy|cut|paste|select all).*");
    }

    private void show() {
        bar.removeAllViews();
        for (int i = 0; i < menu.size(); i++) {
            final MenuItem it = menu.getItem(i);
            if (!it.isVisible() || !keep(it.getTitle())) continue;
            TextView b = new TextView(ctx);
            b.setText(it.getTitle()); b.setTextColor(Color.WHITE); b.setTextSize(TypedValue.COMPLEX_UNIT_SP, 15);
            b.setPadding(dp(12), dp(10), dp(12), dp(10)); b.setGravity(Gravity.CENTER);
            b.setOnClickListener(v -> { try { cb.onActionItemClicked(SelectBar.this, it); } catch (Throwable e) { Log.w("KOMADO_SELECT", "click " + e); } });
            bar.addView(b);
        }
        if (bar.getParent() == null) box.addView(bar, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        bar.setVisibility(bar.getChildCount() > 0 ? View.VISIBLE : View.GONE);
        place();
    }

    private void place() {
        Rect r = new Rect();
        if (cb instanceof ActionMode.Callback2) { try { ((ActionMode.Callback2) cb).onGetContentRect(this, target, r); } catch (Throwable e) { r.set(0, 0, 0, 0); } }
        bar.post(() -> {
            int w = bar.getWidth(), h = bar.getHeight(), W = box.getWidth(), H = box.getHeight();
            int x = r.centerX() + target.getLeft() - w / 2, y = r.top + target.getTop() - h - dp(10);
            if (y < dp(8)) y = r.bottom + target.getTop() + dp(36);
            x = Math.max(dp(6), Math.min(x, W - w - dp(6))); y = Math.max(dp(6), Math.min(y, H - h - dp(6)));
            bar.setTranslationX(x); bar.setTranslationY(y);
        });
    }

    @Override public void setTitle(CharSequence title) { }
    @Override public void setTitle(int resId) { }
    @Override public void setSubtitle(CharSequence subtitle) { }
    @Override public void setSubtitle(int resId) { }
    @Override public void setCustomView(View view) { }
    @Override public void invalidate() { try { cb.onPrepareActionMode(this, menu); } catch (Throwable e) { } show(); }
    @Override public void invalidateContentRect() { place(); }
    @Override public void hide(long duration) {
        bar.setVisibility(View.GONE);
        if (duration != 0) bar.postDelayed(() -> { if (bar.getParent() != null && bar.getChildCount() > 0) { bar.setVisibility(View.VISIBLE); place(); } }, duration < 0 ? 2000 : duration);
    }
    @Override public void finish() {
        try { cb.onDestroyActionMode(this); } catch (Throwable e) { }
        if (bar.getParent() != null) box.removeView(bar);
        Log.i("KOMADO_SELECT", "finish");
    }
    @Override public Menu getMenu() { return menu; }
    @Override public CharSequence getTitle() { return null; }
    @Override public CharSequence getSubtitle() { return null; }
    @Override public View getCustomView() { return null; }
    @Override public MenuInflater getMenuInflater() { return new MenuInflater(ctx); }
}
