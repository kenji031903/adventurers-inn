package jp.kenji.komado2;

import android.app.Notification;
import android.app.Person;
import android.os.Build;
import android.os.Bundle;
import android.os.Parcelable;
import android.service.notification.NotificationListenerService;
import android.service.notification.StatusBarNotification;
import android.util.Log;

import java.util.ArrayList;
import java.util.List;

/**
 * v2.8（12-22 ケンジ「特定の人だけ宿のチャットにラインを映すことってできる？」）: LINE の通知を読む係。
 * 読むのは LINE と、けんじが 🔔 で選んだアプリ（v3.4 NotiBox）の通知だけ。ほかのアプリの通知は中を見ないで捨てる。LINE の文をしまうのは、けんじが選んだ人の分だけ（LineBox）。
 * 通知を消したり、返事をしたり、押したりはしない（読むだけ。だから LINE の既読は付かない）。
 */
public final class NotiService extends NotificationListenerService {
    static final String LINE = "jp.naver.line.android";
    static volatile NotiService self;

    static boolean isLine(StatusBarNotification s) {
        if (s == null || s.getNotification() == null) return false;
        if (LINE.equals(s.getPackageName())) return true;
        return BuildConfig.DEBUG && "jp.kenji.komado2".equals(s.getPackageName()) && "fakeline".equals(s.getNotification().getChannelId()); // 試しの版だけ: にせの LINE
    }

    @Override public void onListenerConnected() {
        self = this; Log.i("KOMADO", "KOMADO_LINE connected");
        scan(null);
        LineBox.get(this).changed();
    }
    @Override public void onListenerDisconnected() {
        self = null; Log.i("KOMADO", "KOMADO_LINE disconnected");
        try { requestRebind(new android.content.ComponentName(this, NotiService.class)); } catch (Exception ignored) { }
    }
    @Override public void onDestroy() { self = null; super.onDestroy(); }

    @Override public void onNotificationPosted(StatusBarNotification s) { post(s, true); }
    private void post(StatusBarNotification s, boolean fresh) {
        if (isLine(s)) {
            try { Parsed p = parse(s); if (p != null) LineBox.get(this).take(p, fresh, fresh && rings(s)); } catch (Exception e) { Log.w("KOMADO", "KOMADO_LINE parse " + e.getClass().getSimpleName()); }
            return;
        }
        if (s == null || s.getNotification() == null || !NotiBox.get(this).picked(s.getPackageName())) return; // 選んでいないアプリは、中を見ないで捨てる
        try {
            boolean ring = fresh && rings(s);
            if ((s.getNotification().flags & Notification.FLAG_GROUP_SUMMARY) == 0) { NotiBox.get(this).take(s, ring, fresh); return; }
            main.postDelayed(() -> { if (!hasChild(s)) NotiBox.get(this).take(s, ring, fresh); }, 1500); // 束ねの通知: 中の1つずつが来るならそちらで足りる。束ねだけを出すアプリもあるので、少し待って見る
        } catch (Exception e) { Log.w("KOMADO", "KOMADO_NOTI " + e.getClass().getSimpleName()); }
    }
    private final android.os.Handler main = new android.os.Handler(android.os.Looper.getMainLooper());
    private boolean hasChild(StatusBarNotification s) {
        try { for (StatusBarNotification o : getActiveNotifications()) if (o.getGroupKey().equals(s.getGroupKey()) && !o.getKey().equals(s.getKey()) && (o.getNotification().flags & Notification.FLAG_GROUP_SUMMARY) == 0) return true; } catch (Exception ignored) { }
        return false;
    }

    /** 声で知らせてよい通知か: 出しっぱなしの物・音なしの通知・おやすみモードで止めている物・マナーモード・通話中 は だめ */
    private boolean rings(StatusBarNotification s) {
        if (NotiBox.still(s)) return false;
        try {
            android.media.AudioManager am = getSystemService(android.media.AudioManager.class);
            if (am.getRingerMode() != android.media.AudioManager.RINGER_MODE_NORMAL || am.getMode() == android.media.AudioManager.MODE_IN_CALL || am.getMode() == android.media.AudioManager.MODE_IN_COMMUNICATION) return false;
            Ranking r = new Ranking(); RankingMap m = getCurrentRanking();
            if (m != null && m.getRanking(s.getKey(), r)) { int i = r.getImportance(); if (!r.matchesInterruptionFilter() || (i >= android.app.NotificationManager.IMPORTANCE_NONE && i < android.app.NotificationManager.IMPORTANCE_DEFAULT)) return false; }
        } catch (Exception ignored) { }
        return true;
    }
    /** 通知を読む許可があるか。あるのに Android がつないでいない時は、つなぎ直しを頼む */
    static boolean wake(android.content.Context c) {
        boolean ok = LineBox.allowed(c);
        if (ok && self == null) try { requestRebind(new android.content.ComponentName(c, NotiService.class)); } catch (Exception ignored) { }
        return ok;
    }

    /** いま通知の欄に残っている物を見直す（つながった時＝全部・人を選んだ時＝LINE・アプリを選んだ時＝そのアプリ。重なりは箱がよける。声は出さない） */
    void scan(String pkg) {
        try { StatusBarNotification[] a = getActiveNotifications(); if (a != null) for (StatusBarNotification s : a) if (pkg == null || pkg.equals(s.getPackageName()) || (LINE.equals(pkg) && isLine(s))) post(s, false); } catch (Exception ignored) { }
    }

    // ---------- 通知 → 部屋と文
    static final class Msg { String who = "", body = "", kind = "", mid = ""; boolean me; long t; }
    static final class Parsed {
        String key, name; boolean group, hasChatId, hidden; List<Msg> msgs = new ArrayList<>();
        android.app.PendingIntent open; android.graphics.drawable.Icon icon;
    }

    private static String str(Bundle x, String k) { try { Object v = x.get(k); return v instanceof CharSequence ? v.toString().trim() : v instanceof Number ? v.toString() : ""; } catch (Exception e) { return ""; } }

    static Parsed parse(StatusBarNotification s) {
        Notification n = s.getNotification(); Bundle x = n.extras;
        if (x == null || (n.flags & Notification.FLAG_GROUP_SUMMARY) != 0) return null;          // 「〇件の新着」の束ね
        if ((n.flags & Notification.FLAG_ONGOING_EVENT) != 0 || Notification.CATEGORY_CALL.equals(n.category)) return null; // 通話
        Parsed p = new Parsed();
        String title = str(x, Notification.EXTRA_TITLE), conv = str(x, Notification.EXTRA_CONVERSATION_TITLE), text = str(x, Notification.EXTRA_TEXT), big = str(x, Notification.EXTRA_BIG_TEXT);
        if (big.length() > text.length() && big.startsWith(text.substring(0, Math.min(12, text.length())).replaceAll("…$", ""))) text = big; // 長い文は広げた方に全部入っている
        String chat = str(x, "line.chat.id"), mid = str(x, "line.message.id"); boolean sticker = !str(x, "line.sticker.url").isEmpty();
        p.hasChatId = !chat.isEmpty();
        if (chat.isEmpty() && (title.isEmpty() || title.equalsIgnoreCase("LINE"))) { p.hidden = true; return p; } // 内容を隠す設定: だれからかも分からない
        p.group = !conv.isEmpty() && (!conv.equals(title) || x.getBoolean(Notification.EXTRA_IS_GROUP_CONVERSATION, false));
        String who = title;
        if (p.group) {
            if (who.startsWith(conv + ": ")) who = who.substring(conv.length() + 2);
            else if (who.endsWith(" - " + conv)) who = who.substring(0, who.length() - conv.length() - 3);
        }
        p.name = p.group ? conv : title; if (p.name.isEmpty()) p.name = "名前なし";
        p.key = !chat.isEmpty() ? "c:" + chat : (p.group ? "g:" : "p:") + p.name;   // トークの印（名前を変えても同じ・同じ名前の別の人とも分かれる）。無い時だけ名前で見分ける
        p.open = n.contentIntent; p.icon = p.group ? null : n.getLargeIcon();

        Parcelable[] ms = null; try { ms = x.getParcelableArray(Notification.EXTRA_MESSAGES); } catch (Exception ignored) { }
        if (ms != null && ms.length > 0) { // 会話の形の通知: 続けて来た分が並んで入っている（取りこぼしを拾える）
            for (Parcelable o : ms) {
                if (!(o instanceof Bundle)) continue; Bundle b = (Bundle) o; Msg m = new Msg();
                m.body = str(b, "text"); m.t = b.getLong("time", 0);
                String from = str(b, "sender");
                if (Build.VERSION.SDK_INT >= 28) { try { Person q = b.getParcelable("sender_person"); if (q != null && q.getName() != null) from = q.getName().toString().trim(); } catch (Exception ignored) { } }
                m.me = from.isEmpty(); m.who = p.group ? from : (m.me ? "" : p.name); // 送り手が空 = 自分（通知の「返信」で返した文）
                if (m.body.isEmpty()) continue;
                if (m.t <= 0) m.t = s.getPostTime();
                p.msgs.add(m);
            }
            if (sticker && !p.msgs.isEmpty()) p.msgs.get(p.msgs.size() - 1).kind = "スタンプ";
        }
        if (p.msgs.isEmpty() && !text.isEmpty()) {
            Msg m = new Msg(); m.body = text; m.who = who; m.mid = mid; m.kind = sticker ? "スタンプ" : "";
            long w = n.when; m.t = w > 0 && Math.abs(w - s.getPostTime()) < 86400000L ? w : s.getPostTime();
            p.msgs.add(m);
        }
        return p;
    }
}
