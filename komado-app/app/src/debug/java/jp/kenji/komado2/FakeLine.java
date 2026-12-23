package jp.kenji.komado2;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Bundle;

/** 試しの版だけに入る、にせの LINE（配る版には入らない）。LINE と同じ形の通知を出す。名前と文は試しの作り物だけ
 *  am broadcast -n jp.kenji.komado2/.FakeLine --es chat c1 --es title 見本 --es text こんにちは [--es conv 見本の組] [--es mid m1] [--el when 0] [--ez style true] [--ez summary true] [--ei id 1]
 *  v3.4: --ez app true でふつうのアプリの通知（🔔 の試し）。音なしは --ez silent true、出しっぱなしは --ez ongoing true、ダウンロード中は --ei progress 30、中身だけ替わるのは --ez once true、束ねは --ez summary true */
public final class FakeLine extends BroadcastReceiver {
    @Override public void onReceive(Context c, Intent i) {
        NotificationManager nm = c.getSystemService(NotificationManager.class);
        nm.createNotificationChannel(new NotificationChannel("fakeline", "にせのLINE", NotificationManager.IMPORTANCE_LOW));
        nm.createNotificationChannel(new NotificationChannel("fakeapp", "にせのアプリ", NotificationManager.IMPORTANCE_DEFAULT));
        String ch = i.getBooleanExtra("app", false) ? "fakeapp" : i.getBooleanExtra("silent", false) ? "fakesilent" : "fakeline"; if ("fakesilent".equals(ch)) nm.createNotificationChannel(new NotificationChannel(ch, "にせの音なし", NotificationManager.IMPORTANCE_LOW));
        String chat = i.getStringExtra("chat"), title = i.getStringExtra("title"), text = i.getStringExtra("text"), conv = i.getStringExtra("conv"), mid = i.getStringExtra("mid"), st = i.getStringExtra("sticker");
        long when = i.getLongExtra("when", System.currentTimeMillis());
        Bundle x = new Bundle(); if (chat != null) x.putString("line.chat.id", chat); if (mid != null) x.putString("line.message.id", mid); if (st != null) x.putString("line.sticker.url", st);
        Notification.Builder b = new Notification.Builder(c, ch).setSmallIcon(android.R.drawable.stat_notify_chat).setContentTitle(title).setContentText(text).setWhen(when).setShowWhen(true).addExtras(x)
            .setContentIntent(PendingIntent.getActivity(c, title == null ? 0 : title.hashCode(), new Intent(android.provider.Settings.ACTION_DATE_SETTINGS), PendingIntent.FLAG_IMMUTABLE));
        if (i.getBooleanExtra("style", false)) { // 会話の形: text を | で区切って、1分おきに来たことにする
            Notification.MessagingStyle s = new Notification.MessagingStyle(new android.app.Person.Builder().setName("自分").build());
            if (conv != null) s.setConversationTitle(conv).setGroupConversation(true);
            String[] a = text.split("\\|"); for (int k = 0; k < a.length; k++) { boolean me = a[k].startsWith(">"); s.addMessage(me ? a[k].substring(1) : a[k], when + k * 60000L, me ? null : new android.app.Person.Builder().setName(title).build()); }
            b.setStyle(s);
        } else { if (conv != null) { x.putString(Notification.EXTRA_CONVERSATION_TITLE, conv); b.addExtras(x); } if (text != null && text.length() > 40) b.setStyle(new Notification.BigTextStyle().bigText(text)); }
        if (i.getBooleanExtra("ongoing", false)) b.setOngoing(true);
        if (i.getIntExtra("progress", -1) >= 0) b.setProgress(100, i.getIntExtra("progress", 0), false);
        if (i.getBooleanExtra("once", false)) b.setOnlyAlertOnce(true);
        if (i.getBooleanExtra("child", false)) b.setGroup("g");
        if (i.getBooleanExtra("summary", false)) b.setGroup("g").setGroupSummary(true);
        nm.notify(i.getIntExtra("id", 100), b.build());
    }
}
