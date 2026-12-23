package jp.kenji.komado2;

import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Context;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import android.util.Log;
import java.io.OutputStream;
import java.util.Locale;
import java.util.UUID;

/** 宿で開いた絵や動画を、この端末に保存する（12-23 けんじ「これ、動画とか写真とかダウンロードできるようにできるかな」）。
 *  宿の頁から切れごとに受けとって、来たそばから書く（全部をメモリにのせない）。写真は Pictures、動画は Movies、ほかは Download の中の「冒険者の宿」。
 *  Android 10 からは、自分で作った物を入れるだけなら許可は要らない。それより前の端末では begin が空を返し、宿は門の道（ダウンロード）を使う。
 *  書き終わるまでは「作りかけ」の印（IS_PENDING）が付いていて、写真アプリには出ない。途中でやめたら消す */
final class SaveBox {
    private static SaveBox one;
    static synchronized SaveBox get(Context c) { if (one == null) one = new SaveBox(c.getApplicationContext()); return one; }

    private static final String DIR = "/冒険者の宿";
    private static final long MAX = 2L * 1024 * 1024 * 1024;
    private final Context c;
    private String id = "", kind = "";
    private Uri uri;
    private OutputStream out;
    private long size, got;

    private SaveBox(Context c) { this.c = c; }

    /** 始める → 番号。前の書きかけが残っていたら消す（一度に1つ） */
    synchronized String begin(String name, String mime, String bytes) {
        if (Build.VERSION.SDK_INT < 29) return "";
        clear();
        try {
            size = Long.parseLong(bytes);
            if (size <= 0 || size > MAX) return "!大きすぎるよ（2GBまで）";
            name = clean(name); mime = mime == null ? "" : mime.toLowerCase(Locale.ROOT);
            if (!mime.matches("[a-z]+/[a-z0-9.+-]{1,60}")) mime = "application/octet-stream";
            boolean pic = mime.startsWith("image/") && !mime.contains("svg"), mov = mime.startsWith("video/");
            Uri box = pic ? MediaStore.Images.Media.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY) : mov ? MediaStore.Video.Media.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY) : MediaStore.Downloads.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY);
            kind = pic ? "写真" : mov ? "動画" : "ダウンロード";
            if (Environment.getExternalStorageDirectory().getUsableSpace() < size + 50L * 1024 * 1024) return "!スマホの空きが足りないよ";
            ContentValues v = new ContentValues();
            v.put(MediaStore.MediaColumns.DISPLAY_NAME, name);
            v.put(MediaStore.MediaColumns.MIME_TYPE, mime);
            v.put(MediaStore.MediaColumns.RELATIVE_PATH, (pic ? Environment.DIRECTORY_PICTURES : mov ? Environment.DIRECTORY_MOVIES : Environment.DIRECTORY_DOWNLOADS) + DIR);
            v.put(MediaStore.MediaColumns.IS_PENDING, 1);
            ContentResolver r = c.getContentResolver();
            uri = r.insert(box, v);
            if (uri == null) return "!置き場を作れなかったよ";
            out = r.openOutputStream(uri, "w");
            if (out == null) { clear(); return "!置き場を開けなかったよ"; }
            got = 0; id = UUID.randomUUID().toString();
            return id;
        } catch (Exception e) { Log.w("KOMADO", "保存を始められない", e); clear(); return "!置き場を作れなかったよ"; }
    }

    /** 1切れ書く。at は頭からの場所（順番どおりでなければ断る） */
    synchronized String chunk(String no, String at, String b64) {
        if (out == null || !id.equals(no)) return "!書きかけが無くなったよ。もう一度押してね";
        try {
            if (Long.parseLong(at) != got) { clear(); return "!順番がずれたよ。もう一度押してね"; }
            byte[] b = Base64.decode(b64, Base64.DEFAULT);
            if (b.length == 0 || got + b.length > size) { clear(); return "!大きさがちがうよ"; }
            out.write(b); got += b.length;
            return "";
        } catch (Exception e) { Log.w("KOMADO", "保存の途中で止まった", e); clear(); return "!書けなかったよ（スマホの空きを見てね）"; }
    }

    /** 書き終わり。大きさが合った時だけ「作りかけ」の印を外す → 写真・動画・ダウンロード */
    synchronized String end(String no) {
        if (out == null || !id.equals(no)) return "!書きかけが無くなったよ。もう一度押してね";
        if (got != size) { clear(); return "!途中で切れたよ。もう一度押してね"; }
        try {
            out.close(); out = null;
            ContentValues v = new ContentValues(); v.put(MediaStore.MediaColumns.IS_PENDING, 0);
            if (c.getContentResolver().update(uri, v, null, null) < 1) { clear(); return "!しまえなかったよ"; }
            Log.i("KOMADO", "KOMADO_SAVE " + kind + " " + got);
            uri = null; id = "";
            return kind;
        } catch (Exception e) { Log.w("KOMADO", "しまえない", e); clear(); return "!しまえなかったよ"; }
    }

    synchronized boolean drop(String no) { if (!id.equals(no) || no.isEmpty()) return false; clear(); return true; }

    private void clear() {
        try { if (out != null) out.close(); } catch (Exception ignored) { }
        out = null;
        try { if (uri != null) c.getContentResolver().delete(uri, null, null); } catch (Exception ignored) { }
        uri = null; id = "";
    }

    private static String clean(String n) {
        n = (n == null ? "" : n).replaceAll("[\\\\/:*?\"<>|\\p{Cntrl}]", "").replaceAll("^[. ]+", "").trim();
        if (n.length() > 100) { int d = n.lastIndexOf('.'); n = d > 0 && n.length() - d < 8 ? n.substring(0, 90) + n.substring(d) : n.substring(0, 100); }
        return n.isEmpty() ? "宿の物" : n;
    }
}
