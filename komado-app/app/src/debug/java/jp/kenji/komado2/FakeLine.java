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
 *  am broadcast -n jp.kenji.komado2/.FakeLine --es chat c1 --es title 見本 --es text こんにちは [--es conv 見本の組] [--es mid m1] [--el when 0] [--ez style true] [--ez summary true] [--ei id 1] */
public final class FakeLine extends BroadcastReceiver {
    @Override public void onReceive(Context c, Intent i) {
        NotificationManager nm = c.getSystemService(NotificationManager.class);
        nm.createNotificationChannel(new NotificationChannel("fakeline", "にせのLINE", NotificationManager.IMPORTANCE_LOW));
        String chat = i.getStringExtra("chat"), title = i.getStringExtra("title"), text = i.getStringExtra("text"), conv = i.getStringExtra("conv"), mid = i.getStringExtra("mid"), st = i.getStringExtra("sticker");
        long when = i.getLongExtra("when", System.currentTimeMillis());
        Bundle x = new Bundle(); if (chat != null) x.putString("line.chat.id", chat); if (mid != null) x.putString("line.message.id", mid); if (st != null) x.putString("line.sticker.url", st);
        Notification.Builder b = new Notification.Builder(c, "fakeline").setSmallIcon(android.R.drawable.stat_notify_chat).setContentTitle(title).setContentText(text).setWhen(when).setShowWhen(true).addExtras(x)
            .setContentIntent(PendingIntent.getActivity(c, title == null ? 0 : title.hashCode(), new Intent(android.provider.Settings.ACTION_DATE_SETTINGS), PendingIntent.FLAG_IMMUTABLE));
        if (i.getBooleanExtra("style", false)) { // 会話の形: text を | で区切って、1分おきに来たことにする
            Notification.MessagingStyle s = new Notification.MessagingStyle(new android.app.Person.Builder().setName("自分").build());
            if (conv != null) s.setConversationTitle(conv).setGroupConversation(true);
            String[] a = text.split("\\|"); for (int k = 0; k < a.length; k++) { boolean me = a[k].startsWith(">"); s.addMessage(me ? a[k].substring(1) : a[k], when + k * 60000L, me ? null : new android.app.Person.Builder().setName(title).build()); }
            b.setStyle(s);
        } else { if (conv != null) { x.putString(Notification.EXTRA_CONVERSATION_TITLE, conv); b.addExtras(x); } if (text != null && text.length() > 40) b.setStyle(new Notification.BigTextStyle().bigText(text)); }
        if (i.getBooleanExtra("summary", false)) b.setGroup("g").setGroupSummary(true);
        nm.notify(i.getIntExtra("id", 100), b.build());
    }
}
