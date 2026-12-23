package jp.kenji.komado2;

import android.content.Intent;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.speech.RecognitionService;
import android.speech.SpeechRecognizer;
import android.util.Log;

import java.util.ArrayList;
import java.util.Collections;

/** 試し用（debug の版だけ）: エミュレータには文字起こしが無いので、そのまね。settings の komado_kiki で 出方を替える
 *  hanasu＝音が動いて字が返る／damaru＝音は動くが字なし（NO_MATCH）／muon＝目もりが動かない／bakari＝いつも BUSY */
public final class FakeListen extends RecognitionService {
    private final Handler h = new Handler(Looper.getMainLooper()); private Callback cb;
    private String how() { String s = android.provider.Settings.Global.getString(getContentResolver(), "komado_kiki"); return s == null ? "hanasu" : s; }
    private final Runnable tick = new Runnable() { int n; @Override public void run() {
        if (cb == null) return; n++;
        try {
            cb.rmsChanged("muon".equals(how()) ? -2f : 2f + (n % 5));
            if ("hanasu".equals(how()) && n % 12 == 6) cb.partialResults(words("ため"));
            if (n % 12 == 0) { Callback c = cb; cb = null; if ("hanasu".equals(how())) c.results(words("ためしの声")); else c.error(SpeechRecognizer.ERROR_NO_MATCH); return; }
        } catch (Exception ignored) { }
        h.postDelayed(this, 120);
    } };
    private static Bundle words(String s) { Bundle b = new Bundle(); b.putStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION, new ArrayList<>(Collections.singletonList(s))); return b; }
    @Override protected void onStartListening(Intent i, Callback c) {
        Log.i("KOMADO_FAKE", "start " + how());
        try { if ("bakari".equals(how())) { c.error(SpeechRecognizer.ERROR_RECOGNIZER_BUSY); return; } c.readyForSpeech(new Bundle()); } catch (Exception ignored) { }
        cb = c; h.removeCallbacks(tick); h.postDelayed(tick, 120);
    }
    @Override protected void onCancel(Callback c) { Log.i("KOMADO_FAKE", "cancel"); cb = null; h.removeCallbacks(tick); }
    @Override protected void onStopListening(Callback c) { cb = null; h.removeCallbacks(tick); }
}
