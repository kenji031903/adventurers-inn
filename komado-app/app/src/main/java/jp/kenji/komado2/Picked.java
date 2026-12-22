package jp.kenji.komado2;

import android.content.ContentProvider;
import android.content.ContentValues;
import android.content.Context;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import android.util.Log;
import android.webkit.MimeTypeMap;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.IOException;

/** v3.0 選んだ写真の写し。
 *  選ぶ画面が貸してくれる写真は、読む許しが途中で切れたり、あとから読むと「読めない」になることがある（試しの機械で、6枚のうち2枚が読めない回があった）。
 *  だから選んだらすぐ自分の中（cache/picked）に写して、宿にはその写しを渡す。1日たったら消す。大きな動画だけは写さずに元のまま渡す。
 *  ここは外のアプリからは見えない（exported=false）。 */
public final class Picked extends ContentProvider {
    static final String AUTH = "jp.kenji.komado2.picked";
    private static final long ONE = 120L << 20, KEEP = 24L * 3600 * 1000, SPARE = 300L << 20;

    private static File root(Context c) { return new File(c.getCacheDir(), "picked"); }

    /** 裏の糸で呼ぶ。写せた物は写しの住所、写せない物・大きすぎる物は元の住所のまま返す */
    static Uri[] copy(Context c, Uri[] in) {
        long t0 = System.currentTimeMillis(); sweep(c);
        File dir = new File(root(c), String.valueOf(t0)); Uri[] out = in.clone();
        if (!dir.mkdirs() && !dir.isDirectory()) return out;
        ParcelFileDescriptor[] fd = new ParcelFileDescriptor[in.length]; int ok = 0;
        for (int k = 0; k < in.length; k++) try { fd[k] = c.getContentResolver().openFileDescriptor(in[k], "r"); } catch (Exception e) { Log.w(FloatService.TAG, "KOMADO_PICK 開けない " + k, e); } // 許しがあるうちに全部開く
        for (int k = 0; k < in.length; k++) {
            if (fd[k] == null) continue;
            File f = null;
            try (ParcelFileDescriptor p = fd[k]) {
                long size = p.getStatSize(), when = 0; String name = null;
                if (size > ONE || dir.getUsableSpace() < Math.max(size, 0) + SPARE) continue;
                try (Cursor q = c.getContentResolver().query(in[k], null, null, null, null)) {
                    if (q != null && q.moveToFirst()) { name = str(q, "_display_name"); when = num(q, "last_modified"); if (when <= 0) when = num(q, "date_modified") * 1000; if (when <= 0) when = num(q, "date_taken_millis"); }
                } catch (Exception ignored) { }
                String type = c.getContentResolver().getType(in[k]), ext = type == null ? null : MimeTypeMap.getSingleton().getExtensionFromMimeType(type);
                if (name == null || name.trim().isEmpty()) name = "file" + (k + 1);
                name = name.replaceAll("[\\\\/:*?\"<>|\\p{Cntrl}]", "_"); if (name.length() > 80) name = name.substring(name.length() - 80);
                if (name.lastIndexOf('.') < 1 && ext != null) name += "." + ext;
                File d = new File(dir, String.valueOf(k)); d.mkdirs(); f = new File(d, name);
                long n = 0; byte[] b = new byte[1 << 16];
                try (FileInputStream i = new FileInputStream(p.getFileDescriptor()); FileOutputStream o = new FileOutputStream(f)) { for (int r; (r = i.read(b)) > 0; ) { o.write(b, 0, r); if ((n += r) > ONE) throw new IOException("大きい"); } }
                if (n == 0 || (size > 0 && n != size)) throw new IOException("途中まで " + n + "/" + size);
                if (when > 0) f.setLastModified(when);
                out[k] = new Uri.Builder().scheme("content").authority(AUTH).appendPath(dir.getName()).appendPath(String.valueOf(k)).appendPath(name).build(); ok++;
            } catch (Exception e) { Log.w(FloatService.TAG, "KOMADO_PICK 写せない " + k + " " + e); if (f != null) f.delete(); }
        }
        Log.i(FloatService.TAG, "KOMADO_PICK copied " + ok + "/" + in.length + " " + (System.currentTimeMillis() - t0) + "ms");
        return out;
    }
    private static String str(Cursor q, String n) { int i = q.getColumnIndex(n); return i < 0 ? null : q.getString(i); }
    private static long num(Cursor q, String n) { int i = q.getColumnIndex(n); return i < 0 ? 0 : q.getLong(i); }
    private static void sweep(Context c) {
        File[] l = root(c).listFiles(); if (l == null) return;
        for (File d : l) { long t; try { t = Long.parseLong(d.getName()); } catch (Exception e) { t = 0; } if (System.currentTimeMillis() - t > KEEP) rm(d); }
    }
    private static void rm(File f) { File[] l = f.listFiles(); if (l != null) for (File x : l) rm(x); f.delete(); }

    private File file(Uri u) throws FileNotFoundException {
        java.util.List<String> p = u.getPathSegments();
        if (p.size() != 3 || !p.get(0).matches("\\d+") || !p.get(1).matches("\\d+") || p.get(2).contains("/") || p.get(2).startsWith("..")) throw new FileNotFoundException();
        File f = new File(root(getContext()), p.get(0) + "/" + p.get(1) + "/" + p.get(2)); if (!f.isFile()) throw new FileNotFoundException(); return f;
    }
    @Override public boolean onCreate() { return true; }
    @Override public ParcelFileDescriptor openFile(Uri u, String mode) throws FileNotFoundException { if (!"r".equals(mode)) throw new FileNotFoundException(); return ParcelFileDescriptor.open(file(u), ParcelFileDescriptor.MODE_READ_ONLY); }
    @Override public String getType(Uri u) { String n = u.getLastPathSegment(); int i = n == null ? -1 : n.lastIndexOf('.'); String t = i < 0 ? null : MimeTypeMap.getSingleton().getMimeTypeFromExtension(n.substring(i + 1).toLowerCase(java.util.Locale.ROOT)); return t == null ? "application/octet-stream" : t; }
    @Override public Cursor query(Uri u, String[] cols, String s, String[] a, String o) {
        File f; try { f = file(u); } catch (FileNotFoundException e) { return null; }
        if (cols == null) cols = new String[]{"_display_name", "_size", "last_modified", "date_modified", "mime_type"};
        MatrixCursor c = new MatrixCursor(cols, 1); Object[] r = new Object[cols.length];
        for (int k = 0; k < cols.length; k++) switch (cols[k]) {
            case "_display_name": r[k] = f.getName(); break;
            case "_size": r[k] = f.length(); break;
            case "last_modified": r[k] = f.lastModified(); break;
            case "date_modified": r[k] = f.lastModified() / 1000; break;
            case "mime_type": r[k] = getType(u); break;
            default: r[k] = null;
        }
        c.addRow(r); return c;
    }
    @Override public Uri insert(Uri u, ContentValues v) { return null; }
    @Override public int delete(Uri u, String s, String[] a) { return 0; }
    @Override public int update(Uri u, ContentValues v, String s, String[] a) { return 0; }
}
