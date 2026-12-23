package jp.kenji.komado2;

import android.app.Activity;
import android.hardware.biometrics.BiometricManager;
import android.hardware.biometrics.BiometricPrompt;
import android.os.Build;
import android.os.Bundle;
import android.os.CancellationSignal;
import android.security.keystore.KeyGenParameterSpec;
import android.security.keystore.KeyPermanentlyInvalidatedException;
import android.security.keystore.KeyProperties;
import android.util.Base64;
import android.util.Log;

import java.nio.charset.StandardCharsets;
import java.security.KeyStore;
import java.util.Collections;

import javax.crypto.KeyGenerator;
import javax.crypto.Mac;

/**
 * 石ころの指紋（12-23 ケンジ「小窓の中でも指紋で開けたい」）。指紋の札だけを出す、見えない画面。
 *  - 秘密は端末の安全な所（AndroidKeyStore）の中だけ。取り出せない。指紋を通した その1回だけ使える
 *  - 使い方は「決まった字に その秘密で印を付けた 32バイト」を返すだけ（WebAuthn の PRF と同じ役）。宿の石ころは、それで鍵を包む・開ける
 *  - 端末の指紋の登録が変わったら、秘密は使えなくなる（端末が消す）。その時は「きえた」と返し、マスターパスワードから登録し直し
 *  - 返す値は記録（Log）にも Intent にも書かない。宿の頁へ直に渡す（FloatService.yubiDone）
 */
public final class FingerActivity extends Activity {
    private static final String KS = "AndroidKeyStore", HEAD = "ishikoro_";
    private static final byte[] SALT = "ishikoro-prf-v1".getBytes(StandardCharsets.UTF_8);
    static volatile boolean up;
    private final CancellationSignal cancel = new CancellationSignal();
    private boolean sent, made, again, asked; private int no; private String id;

    static boolean idOk(String id) { return id != null && id.matches("kb_[A-Za-z0-9_-]{16,40}"); }

    /** ok = 使える・none = 端末に指紋の登録がない・no = 使えない端末（顔だけなど、鍵を守れる強さでない物も） */
    static String state(android.content.Context c) {
        if (Build.VERSION.SDK_INT < 28) return "no";
        if (Build.VERSION.SDK_INT == 28) return c.getPackageManager().hasSystemFeature(android.content.pm.PackageManager.FEATURE_FINGERPRINT) ? "ok" : "no";
        BiometricManager m = c.getSystemService(BiometricManager.class); if (m == null) return "no";
        int r = Build.VERSION.SDK_INT >= 30 ? m.canAuthenticate(BiometricManager.Authenticators.BIOMETRIC_STRONG) : m.canAuthenticate();
        return r == BiometricManager.BIOMETRIC_SUCCESS ? "ok" : r == BiometricManager.BIOMETRIC_ERROR_NONE_ENROLLED ? "none" : "no";
    }

    static void forget(String id) { if (idOk(id)) try { KeyStore k = KeyStore.getInstance(KS); k.load(null); k.deleteEntry(HEAD + id); } catch (Exception e) { Log.w(FloatService.TAG, "指紋の鍵を消せない " + e.getClass().getSimpleName()); } }

    private static void make(String id) throws Exception {
        KeyStore k = KeyStore.getInstance(KS); k.load(null);
        for (String a : Collections.list(k.aliases())) if (a.startsWith(HEAD)) k.deleteEntry(a); // この端末の登録は いつも1つ
        KeyGenParameterSpec.Builder b = new KeyGenParameterSpec.Builder(HEAD + id, KeyProperties.PURPOSE_SIGN)
            .setDigests(KeyProperties.DIGEST_SHA256).setUserAuthenticationRequired(true).setInvalidatedByBiometricEnrollment(true);
        if (Build.VERSION.SDK_INT >= 30) b.setUserAuthenticationParameters(0, KeyProperties.AUTH_BIOMETRIC_STRONG); // 0 = 1回ごと。画面のロックの番号では開かない
        KeyGenerator g = KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_HMAC_SHA256, KS); g.init(b.build()); g.generateKey();
    }

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b); up = true;
        no = getIntent().getIntExtra("no", 0); id = getIntent().getStringExtra("id"); made = getIntent().getBooleanExtra("make", false);
        if (b != null || Build.VERSION.SDK_INT < 28 || !idOk(id)) { send(b != null ? "stop" : "no", ""); return; }
        born = android.os.SystemClock.uptimeMillis(); later("控え", 1500); // 合図が来ない端末でも、待たせたままにしない
    }

    // 札は、この画面が本当に前に出てから出す。早すぎると、端末（Android 14 で確認）が「頼んだアプリが前にいない」と見て、出たばかりの札を消してしまう。
    // 小窓が上にある間は「焦点が来た」が来ないので、前に出た・出終わった の合図も使う
    private long born, shown;
    @Override public void onEnterAnimationComplete() { super.onEnterAnimationComplete(); later("出終わった", 30); }
    @Override public void onTopResumedActivityChanged(boolean top) { super.onTopResumedActivityChanged(top); if (top) later("前に出た", 400); }
    @Override public void onWindowFocusChanged(boolean has) { super.onWindowFocusChanged(has); if (has) later("焦点", 60); }
    private void later(String why, long ms) {
        getWindow().getDecorView().postDelayed(() -> {
            if (asked || sent || isFinishing() || isDestroyed()) return; asked = true;
            Log.i(FloatService.TAG, "KOMADO_YUBI " + why + " " + (android.os.SystemClock.uptimeMillis() - born) + "ms"); ask(made);
        }, ms);
    }

    private void ask(boolean make) {
        Mac mac;
        try {
            if (make) make(id);
            KeyStore k = KeyStore.getInstance(KS); k.load(null); java.security.Key key = k.getKey(HEAD + id, null);
            if (key == null) { send("gone", ""); return; }
            mac = Mac.getInstance("HmacSHA256"); mac.init(key);
        } catch (KeyPermanentlyInvalidatedException e) { forget(id); send("gone", ""); return;
        } catch (java.security.UnrecoverableKeyException e) { forget(id); send("gone", ""); return;
        } catch (Exception e) { Log.w(FloatService.TAG, "指紋の鍵 " + e.getClass().getSimpleName()); if (made) forget(id); send("none".equals(state(this)) ? "none" : "no", ""); return; }
        BiometricPrompt.Builder p = new BiometricPrompt.Builder(this).setTitle(made ? "石ころに指紋を登録" : "石ころを開ける")
            .setDescription(made ? "次から、この指紋で石ころを開けるようにするよ" : "登録した指紋で開けるよ")
            .setNegativeButton("やめる", getMainExecutor(), (d, w) -> { if (made) forget(id); send("stop", ""); });
        if (Build.VERSION.SDK_INT >= 29) p.setConfirmationRequired(false);
        if (Build.VERSION.SDK_INT >= 30) p.setAllowedAuthenticators(BiometricManager.Authenticators.BIOMETRIC_STRONG);
        try {
            p.build().authenticate(new BiometricPrompt.CryptoObject(mac), cancel, getMainExecutor(), new BiometricPrompt.AuthenticationCallback() {
                @Override public void onAuthenticationSucceeded(BiometricPrompt.AuthenticationResult r) {
                    byte[] v = null;
                    try { v = r.getCryptoObject().getMac().doFinal(SALT); send("ok", Base64.encodeToString(v, Base64.NO_WRAP)); }
                    catch (Exception e) { Log.w(FloatService.TAG, "指紋の印 " + e.getClass().getSimpleName()); if (made) forget(id); send("no", ""); }
                    finally { if (v != null) java.util.Arrays.fill(v, (byte) 0); }
                }
                @Override public void onAuthenticationError(int code, CharSequence msg) {
                    Log.i(FloatService.TAG, "KOMADO_YUBI 札が閉じた " + code);
                    // 端末の都合で消えた札（ほかの画面が切りかわった時など）は、1回だけ出し直す。人がやめた時は出し直さない
                    if (code == BiometricPrompt.BIOMETRIC_ERROR_CANCELED && !again && !isFinishing() && !isDestroyed()) { again = true; getWindow().getDecorView().postDelayed(() -> { if (!sent && !isFinishing() && !isDestroyed()) ask(false); }, 500); return; }
                    if (made) forget(id);
                    send(code == BiometricPrompt.BIOMETRIC_ERROR_LOCKOUT || code == BiometricPrompt.BIOMETRIC_ERROR_LOCKOUT_PERMANENT ? "lock" : "stop", "");
                }
            });
            shown = android.os.SystemClock.uptimeMillis(); Log.i(FloatService.TAG, "KOMADO_YUBI 札を出した");
        } catch (Exception e) { Log.w(FloatService.TAG, "指紋の札を出せない " + e.getClass().getSimpleName()); if (made) forget(id); send("no", ""); }
    }

    private void send(String state, String v) {
        if (sent) return; sent = true; up = false;
        Log.i(FloatService.TAG, "KOMADO_YUBI " + state);
        FloatService s = FloatService.self; if (s != null) s.yubiDone(no, state, id == null ? "" : id, v);
        finish(); overridePendingTransition(0, 0);
    }
    /** 札が結果なしで片づけられた時も、宿を待たせたままにしない */
    @Override protected void onDestroy() { if (!sent && !isChangingConfigurations()) { cancel.cancel(); send("stop", ""); } super.onDestroy(); }
}
