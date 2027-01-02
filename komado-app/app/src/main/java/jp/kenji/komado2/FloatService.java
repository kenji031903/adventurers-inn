package jp.kenji.komado2;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Intent;
import android.content.MutableContextWrapper;
import android.content.pm.PackageManager;
import android.content.pm.ServiceInfo;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Color;
import android.graphics.PixelFormat;
import android.net.Uri;
import android.os.Build;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.SystemClock;
import android.util.Log;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.KeyEvent;
import android.view.MotionEvent;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.webkit.CookieManager;
import android.webkit.PermissionRequest;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.TextView;

import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLEncoder;

/**
 * 新しい小窓の心臓（12-20 セツナ）。窓は3枚だけ:
 *  ① ランタン（右はし・上下に引ける・押すとチャット） ② マスコット（どこへでも引ける・押すとメニュー・長押しで小窓の設定）
 *  ③ 宿の重ね窓（新しい宿をまるごと。起動したときに裏で読みこんで温めておき、押したら「見せる」だけ。作り直さない＝速い・ちらつかない）
 * 宿の中で開いたもの（チャット・メニュー・窓）が全部閉じたら、宿が close() を呼ぶので、③ を見えなく・触れなくする。
 * 宿をまるごと開いた画面（MainActivity）が前にいる間は、同じ WebView をそちらへ移し、浮くもの①②は隠す。
 */
public final class FloatService extends Service {
    static final String TAG = "KOMADO";
    static volatile FloatService self;

    final Handler main = new Handler(Looper.getMainLooper());
    Prefs prefs;
    private WindowManager wm;
    private float dp;

    private FrameLayout webBox; // ③ の入れ物
    WebView web;
    private WindowManager.LayoutParams webLp;
    private WoodTab lantern;
    private MascotView mascot;
    private WindowManager.LayoutParams mascotLp;
    private TextView bubble;
    private WindowManager.LayoutParams bubbleLp;

    private boolean panelOpen, fullMode, pageReady, loadFailed;
    private int retryMs = 4000;
    private long createdAt, openAskedAt;
    private String pendingOpen; private float pendingY = -1;
    private ValueCallback<Uri[]> fileCb;

    @Override public IBinder onBind(Intent i) { return null; }

    @Override public void onCreate() {
        super.onCreate();
        self = this;
        createdAt = SystemClock.uptimeMillis();
        prefs = new Prefs(this);
        wm = (WindowManager) getSystemService(WINDOW_SERVICE);
        dp = getResources().getDisplayMetrics().density;
        goForeground(false);
        buildMascot(); // マスコットを先に置く＝宿の窓の下になる。メニューを開いたとき、マスコットはメニューの後ろから見える（ボタンをふさがない）
        buildWeb();
        buildLantern();
        login = new LoginKeep(this);
        registerReceiver(screenOn, new android.content.IntentFilter(Intent.ACTION_USER_PRESENT)); // 画面のロックを外した時
        android.content.IntentFilter pf = new android.content.IntentFilter(Intent.ACTION_SCREEN_OFF); pf.addAction(Intent.ACTION_SCREEN_ON); pf.addAction(Intent.ACTION_BATTERY_CHANGED);
        battery(registerReceiver(power, pf)); checkEco(); // 電池の知らせは、登録した時に今の量が返る
        android.content.IntentFilter hf = new android.content.IntentFilter(Intent.ACTION_CLOSE_SYSTEM_DIALOGS);
        if (Build.VERSION.SDK_INT >= 33) registerReceiver(homeKey, hf, RECEIVER_EXPORTED); else registerReceiver(homeKey, hf); // 送れるのは Android 自身（12 から）。スワイプのホームは ホーム画面のアプリが送る
        login.restoreThen(() -> { refreshNote(); web.loadUrl(BuildConfig.INN_URL); }); // 閉じても、ログインの印を戻してから宿を開く
    }
    private LoginKeep login;

    // ---------- v3.2 電池（12-23 けんじ「スマホのバッテリー消費が急激に上がった」）: 画面が消えている間は動く子も止める。
    private boolean screenOff;
    private final android.content.BroadcastReceiver power = new android.content.BroadcastReceiver() {
        @Override public void onReceive(android.content.Context c, Intent i) {
            String a = i.getAction();
            if (Intent.ACTION_SCREEN_OFF.equals(a) || Intent.ACTION_SCREEN_ON.equals(a)) { screenOff = Intent.ACTION_SCREEN_OFF.equals(a); main.removeCallbacks(letGoMic); if (screenOff) { stopWalk(); main.postDelayed(letGoMic, 20000); } mascotState(lastFloats); Log.i(TAG, "KOMADO_SCREEN " + (screenOff ? "off" : "on")); }
            if (Intent.ACTION_BATTERY_CHANGED.equals(a)) battery(i);
            checkEco();
        }
    };
    // v3.4（12-23 けんじ「1ループを終えたら止まっちゃってる。ループするようにしたい」「20%以下で効くよとかそういう設定もできるように」）:
    //   休むのは ⚙ 設定 → 🔋 節電 の「マスコットを ときどき休ませる」で選んだ時だけ。off = ずっとくり返す（はじめ）・low = 充電していなくて ecoPct％以下・always = いつも。スマホの省電力では休まない
    private int batLevel = -1; private boolean batPlugged, ecoOn;
    private void battery(Intent i) {
        if (i == null) return; int l = i.getIntExtra(android.os.BatteryManager.EXTRA_LEVEL, -1), m = i.getIntExtra(android.os.BatteryManager.EXTRA_SCALE, 100);
        if (l >= 0 && m > 0) batLevel = Math.round(l * 100f / m); batPlugged = i.getIntExtra(android.os.BatteryManager.EXTRA_PLUGGED, 0) != 0;
    }
    private void checkEco() {
        String m = prefs.ecoMode(); int pct = prefs.ecoPct();
        boolean on = "always".equals(m) || "low".equals(m) && batLevel >= 0 && batLevel <= pct && !batPlugged;
        if (mascot != null) mascot.eco(on);
        if (on != ecoOn || batLogged == null || !batLogged.equals(m + pct)) { ecoOn = on; batLogged = m + pct; Log.i(TAG, "KOMADO_ECO " + on + " (" + m + " " + pct + "% / " + batLevel + "% " + batPlugged + ")"); }
    }
    private String batLogged;
    /** 宿の 🔋 節電 の画面へ: 今の電池と、休んでいるか */
    String ecoState() { return "{\"level\":" + batLevel + ",\"charging\":" + batPlugged + ",\"on\":" + ecoOn + "}"; }

    @Override public int onStartCommand(Intent i, int flags, int startId) {
        if (i != null && i.getBooleanExtra("picked", false)) return START_REDELIVER_INTENT; // 選んだ写真を読む許しを受けとるだけ（PickActivity）
        if (i != null && i.hasExtra("talk")) { talkTap(i.getStringExtra("talk")); return START_STICKY; }
        if (i != null && i.getBooleanExtra("fromUi", false)) goForeground(true);
        if (i != null && i.hasExtra("open")) openPanel(i.getStringExtra("open"));
        return START_STICKY;
    }

    @Override public void onTaskRemoved(Intent i) { CookieManager.getInstance().flush(); super.onTaskRemoved(i); }

    /** 試し用（debug の版だけ）: 本物の Access が無いエミュレータで、「閉じても印が戻る」を確かめるための偽の印を一度だけ置く */
    private void testCookieOnce() {
        
        android.content.SharedPreferences t = getSharedPreferences("komado_test", MODE_PRIVATE);
        if (t.getBoolean("done", false)) return;
        String pay = android.util.Base64.encodeToString(("{\"exp\":" + (LoginKeep.now() + 86400L * 300) + "}").getBytes(), android.util.Base64.URL_SAFE | android.util.Base64.NO_PADDING | android.util.Base64.NO_WRAP);
        String jwt = "eyJhbGciOiJub25lIn0." + pay + ".x";
        Uri u = Uri.parse(BuildConfig.INN_URL);
        CookieManager.getInstance().setCookie(u.getScheme() + "://" + u.getHost() + "/", "TEST_LOGIN=" + jwt + "; Path=/; Secure; HttpOnly", ok -> {
            t.edit().putBoolean("done", true).apply(); login.save(); refreshNote(); Log.i(TAG, "KOMADO_COOKIE test-set (session cookie)");
        });
    }

    // ---------- 12-21 端末の声（ケンジ「赤丸の声ボタンで声が鳴らない」）: Android の WebView には speechSynthesis が無いので、
    //   宿の「スマホの声で読む」は小窓では無音だった。宿は YadoKomado.speak で ここ（Android の TextToSpeech）に読ませる。読み終えたら __ykSpoke(印)
    private android.speech.tts.TextToSpeech tts; private boolean ttsReady;
    private final java.util.ArrayList<String[]> ttsWait = new java.util.ArrayList<>();
    void speak(String text, float pitch, float rate, String tag) {
        if (text == null || text.isEmpty()) { spoke(tag); return; }
        if (tts == null) {
            tts = new android.speech.tts.TextToSpeech(this, st -> main.post(() -> {
                ttsReady = st == android.speech.tts.TextToSpeech.SUCCESS;
                if (ttsReady) { try { tts.setLanguage(java.util.Locale.JAPAN); } catch (Exception ignored) { } }
                Log.i(TAG, "KOMADO_TTS ready " + ttsReady);
                for (String[] w : new java.util.ArrayList<>(ttsWait)) { if (ttsReady) speakNow(w[0], Float.parseFloat(w[1]), Float.parseFloat(w[2]), w[3]); else spoke(w[3]); }
                ttsWait.clear();
            }));
            tts.setOnUtteranceProgressListener(new android.speech.tts.UtteranceProgressListener() {
                @Override public void onStart(String id) { }
                @Override public void onDone(String id) { main.post(() -> spoke(id)); }
                @Override public void onError(String id) { main.post(() -> spoke(id)); }
            });
        }
        if (!ttsReady) { ttsWait.add(new String[]{text, String.valueOf(pitch), String.valueOf(rate), tag}); return; }
        speakNow(text, pitch, rate, tag);
    }
    private void speakNow(String text, float pitch, float rate, String tag) {
        tts.setPitch(pitch > 0 ? Math.max(0.5f, Math.min(2f, pitch)) : 1f);
        tts.setSpeechRate(rate > 0 ? Math.max(0.5f, Math.min(2f, rate)) : 1f);
        Log.i(TAG, "KOMADO_TTS say " + text.length() + (BuildConfig.DEBUG ? " [" + text + "]" : "")); // 言った字は、試しの版だけ
        if (tts.speak(text.length() > 3900 ? text.substring(0, 3900) : text, android.speech.tts.TextToSpeech.QUEUE_ADD, null, tag) != android.speech.tts.TextToSpeech.SUCCESS) spoke(tag);
    }
    void stopSpeak() { ttsWait.clear(); if (tts != null) try { tts.stop(); } catch (Exception ignored) { } }
    private void spoke(String tag) { if (web != null) web.evaluateJavascript("window.__ykSpoke&&__ykSpoke(" + jsStr(tag == null ? "" : tag) + ")", null); }

    // v2.5（12-21 ケンジ「ボイスメモが 混んでいる でよく字にできない。スマホの文字起こしへ」）: Android の音声認識。
    //   宿が listenStart で始め、listenStop で止める。字は window.__ykHeard(字, 決まりか)、終わりは __ykListenEnd(わけ)。
    //   1回の認識は黙ると切れるので、止められるまで すぐ始め直す（音は残らず字だけ）
    // v3.4（12-23 けんじ「押すと赤くは光るんだけど、録音がされない」「Gボードの音声入力も、同じ時に録れない」）:
    //   ・聞き始めるたびに番号（recNo）を付け、前の聞きとりの遅れた知らせや予約（again・600ミリ秒後）が、新しい方をこわさないようにした
    //   ・宿が止めるのを忘れても、マイクを握ったままにしない: 宿のページが変わる・画面が消えて20秒・何も聞こえないまま90秒（一度でも聞こえたあとは3分）で 自分から離す
    //   ・音の目もり（__ykLevel）とマイクの様子（Bridge.micState）を宿に渡す。宿は、声が入っている時だけ光らせ、来ていない時は わけを出す
    //   ・聞いている間は 端末の声を止め、ほかのアプリの音楽などには静かにしてもらう（音の順番 AudioFocus）。止めたら返す
    // v3.5（12-24 聞きとりのつなぎ目の短い抜け）: 1つ聞き終わるたびに作り直していたのをやめ、同じ聞き手で すぐ次を聞く
    private android.speech.SpeechRecognizer rec; private volatile boolean listening; private String recLang = "ja-JP"; private int recFails, recNo; private long recHeardAt, recLevelAt; private boolean recAnyHeard; private Object recFocus;
    void listenStart(String lang) {
        if (lang != null && !lang.isEmpty()) recLang = lang;
        if (!android.speech.SpeechRecognizer.isRecognitionAvailable(this)) { listenEnd("この端末に音声認識がないよ"); return; }
        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) { listenEnd("マイクの許可がないよ"); return; }
        ensureMicFg(); stopSpeak(); focus(true);
        boolean bad = listening && earOn && !recAnyHeard; // 聞いている途中の押し直し（宿の立て直し）で、イヤホンから1字も来ていない → スマホのマイクに戻す
        listening = true; recFails = 0; recAnyHeard = false; recHeardAt = SystemClock.uptimeMillis(); recNo++;
        main.removeCallbacks(recWatch); main.postDelayed(recWatch, 5000);
        if (bad) earMic(false); final int no = recNo; boolean wait = !bad && !earOn && !earMic(true).isEmpty();
        if (wait) main.postDelayed(() -> recOnce(no), 900); else recOnce(no); // イヤホンのマイクは、つながるまでに少しかかる
        Log.i(TAG, "KOMADO_LISTEN start " + recNo + " " + micState());
    }
    /** 長く何も聞こえなければ、宿が言わなくても離す */
    private final Runnable recWatch = new Runnable() { @Override public void run() {
        if (!listening) return;
        if (SystemClock.uptimeMillis() - recHeardAt > (recAnyHeard ? 180000 : 90000)) { listenEnd("しばらく声が聞こえなかったから、止めたよ"); return; }
        main.postDelayed(this, 5000);
    } };
    /** 宿のページが変わる・画面が消えた時に離す（小窓を閉じた時は 宿の側が離す。ボイスメモの長い録音は続けたいので） */
    private final Runnable letGoMic = () -> letGoMicNow("画面を離れたから、止めたよ");
    void letGoMicNow(String why) { if (listening) { Log.i(TAG, "KOMADO_LISTEN letgo"); listenEnd(why); } }
    // v3.5（12-24 けんじ「イヤホンなしだったらいいんだけど、イヤホンありだと、こんな感じになっちゃう」）:
    //   Android は、頼まないとワイヤレスイヤホンのマイクを使わない（音だけイヤホンから出て、聞くのは離れたスマホ本体のマイク）。WebView は「付近のデバイス」の許可がないとイヤホンを選べない。
    //   聞き始める時に「通話の機器」をイヤホンにして、終わったら返す。イヤホンが無ければ何もしない。返すのは、イヤホンの名前（使わない時は空）
    private volatile boolean earOn; private String earName = "";
    synchronized String earMic(boolean on) {
        android.media.AudioManager am = (android.media.AudioManager) getSystemService(AUDIO_SERVICE); if (am == null) return "";
        try {
            if (!on) { if (earOn) { earOn = false; earName = ""; if (Build.VERSION.SDK_INT >= 31) am.clearCommunicationDevice(); else { am.setBluetoothScoOn(false); am.stopBluetoothSco(); } Log.i(TAG, "KOMADO_EAR off"); } return ""; }
            if (BuildConfig.DEBUG) EAR_TEST = android.provider.Settings.Global.getInt(getContentResolver(), "komado_mimi", -1);
            if (Build.VERSION.SDK_INT >= 31) {
                android.media.AudioDeviceInfo d = earPick(am); if (d == null) return "";
                if (!am.setCommunicationDevice(d)) { Log.w(TAG, "KOMADO_EAR だめ " + d.getType()); return ""; }
                earName = String.valueOf(d.getProductName()); earOn = true; Log.i(TAG, "KOMADO_EAR on " + d.getType()); return earName.isEmpty() ? "イヤホン" : earName;
            }
            boolean bt = false; for (android.media.AudioDeviceInfo d : am.getDevices(android.media.AudioManager.GET_DEVICES_INPUTS)) if (d.getType() == android.media.AudioDeviceInfo.TYPE_BLUETOOTH_SCO) { bt = true; earName = String.valueOf(d.getProductName()); }
            if (!bt || !am.isBluetoothScoAvailableOffCall()) return "";
            am.startBluetoothSco(); am.setBluetoothScoOn(true); earOn = true; return earName.isEmpty() ? "イヤホン" : earName;
        } catch (Exception e) { Log.w(TAG, "イヤホンのマイク", e); return ""; }
    }
    /** 今つかうイヤホン。腕時計も「通話の機器」に並ぶので、音楽を流せる方（同じ名前の出口がある方）を先に選ぶ。無ければ null */
    @android.annotation.TargetApi(31) static android.media.AudioDeviceInfo earPick(android.media.AudioManager am) {
        java.util.HashSet<String> out = new java.util.HashSet<>(); android.media.AudioDeviceInfo best = null; int score = 0;
        for (android.media.AudioDeviceInfo d : am.getDevices(android.media.AudioManager.GET_DEVICES_OUTPUTS)) if (d.getType() == android.media.AudioDeviceInfo.TYPE_BLUETOOTH_A2DP) out.add(String.valueOf(d.getProductName()));
        for (android.media.AudioDeviceInfo d : am.getAvailableCommunicationDevices()) {
            int t = d.getType(), n = t == android.media.AudioDeviceInfo.TYPE_BLE_HEADSET ? 4 : t == android.media.AudioDeviceInfo.TYPE_BLUETOOTH_SCO ? (out.contains(String.valueOf(d.getProductName())) ? 3 : 2) : BuildConfig.DEBUG && t == EAR_TEST ? 1 : 0;
            if (n > score) { score = n; best = d; }
        }
        return best;
    }
    static int EAR_TEST = -1; // 試しの版だけ: イヤホンの無い試しのスマホで、受話口を イヤホンのかわりにする
    private void focus(boolean on) {
        android.media.AudioManager am = (android.media.AudioManager) getSystemService(AUDIO_SERVICE); if (am == null) return;
        try {
            if (on && recFocus == null) {
                android.media.AudioFocusRequest q = new android.media.AudioFocusRequest.Builder(android.media.AudioManager.AUDIOFOCUS_GAIN_TRANSIENT_EXCLUSIVE)
                        .setAudioAttributes(new android.media.AudioAttributes.Builder().setUsage(android.media.AudioAttributes.USAGE_ASSISTANT).setContentType(android.media.AudioAttributes.CONTENT_TYPE_SPEECH).build())
                        .setOnAudioFocusChangeListener(c -> { }, main).build();
                am.requestAudioFocus(q); recFocus = q;
            } else if (!on && recFocus != null) { am.abandonAudioFocusRequest((android.media.AudioFocusRequest) recFocus); recFocus = null; }
        } catch (Exception e) { Log.w(TAG, "音の順番", e); }
    }
    /** マイクの様子: call＝通話中・silenced＝無音を渡されている録音の数（Android がほかのアプリに取られた時にする）・fg＝小窓がマイクを使える印を持っているか */
    String micState() {
        boolean call = false; int silenced = 0, recs = 0;
        try {
            android.media.AudioManager am = (android.media.AudioManager) getSystemService(AUDIO_SERVICE);
            int m = am.getMode(); call = m == android.media.AudioManager.MODE_IN_CALL || m == android.media.AudioManager.MODE_IN_COMMUNICATION;
            for (android.media.AudioRecordingConfiguration c : am.getActiveRecordingConfigurations()) { recs++; if (Build.VERSION.SDK_INT >= 29 && c.isClientSilenced()) silenced++; }
        } catch (Exception ignored) { }
        return "{\"call\":" + call + ",\"silenced\":" + silenced + ",\"recs\":" + recs + ",\"fg\":" + micFg + ",\"listening\":" + listening + ",\"ear\":" + jsStr(earOn ? (earName.isEmpty() ? "イヤホン" : earName) : "") + "}";
    }
    private static String recWhy(int e) {
        switch (e) {
            case android.speech.SpeechRecognizer.ERROR_AUDIO: return "マイクの音をとれなかったよ。ほかのアプリが使っているかも";
            case android.speech.SpeechRecognizer.ERROR_NETWORK: case android.speech.SpeechRecognizer.ERROR_NETWORK_TIMEOUT: case android.speech.SpeechRecognizer.ERROR_SERVER: return "スマホの文字起こしにつながらなかったよ";
            case android.speech.SpeechRecognizer.ERROR_RECOGNIZER_BUSY: return "スマホの文字起こしが、ほかで使われたままみたい。少し待って、もう一度押してね";
            default: return "スマホの文字起こしがうまく動かなかったよ（" + e + "）";
        }
    }
    private void recOnce(final int no) {
        if (!listening || no != recNo) return;
        recDrop();
        final android.speech.SpeechRecognizer me = rec = android.speech.SpeechRecognizer.createSpeechRecognizer(this);
        final Intent it = recIntent();
        rec.setRecognitionListener(new android.speech.RecognitionListener() {
            private boolean ready, ever, more, gone; private int turn;
            private boolean mine() { return listening && no == recNo && me == rec && !gone; }
            private boolean stale() { return more && !ready; } // 次を頼んだあと、始まる前に来た知らせ＝前の分の残りか、続けて使えない端末
            /** 1つ聞き終わったら、作り直さずに そのまま次を聞く（つなぎ目の抜けを短く）。だめな端末では、今までの作り直しに戻る */
            private void next() {
                if (!ever || recNoReuse >= 2) { again(no, 150); return; }
                more = true; ready = false; final int k = ++turn;
                main.post(() -> { if (mine() && k == turn) try { me.startListening(it); } catch (Exception e) { redo(); } });
                main.postDelayed(() -> { if (mine() && k == turn && !ready) redo(); }, 1500);
            }
            private void redo() { gone = true; recNoReuse++; Log.i(TAG, "KOMADO_LISTEN redo " + recNoReuse); again(no, 150); }
            @Override public void onReadyForSpeech(android.os.Bundle b) { if (!mine()) return; if (more) recNoReuse = 0; ready = ever = true; Log.i(TAG, "KOMADO_LISTEN ready"); }
            @Override public void onBeginningOfSpeech() { }
            @Override public void onRmsChanged(float v) { long t = SystemClock.uptimeMillis(); if (!mine() || t - recLevelAt < 100 || web == null) return; recLevelAt = t; web.evaluateJavascript("window.__ykLevel&&__ykLevel(" + v + ")", null); }
            @Override public void onBufferReceived(byte[] b) { }
            @Override public void onEndOfSpeech() { }
            @Override public void onEvent(int t, android.os.Bundle b) { }
            @Override public void onPartialResults(android.os.Bundle b) { if (mine() && !stale()) heard(b, false); }
            @Override public void onResults(android.os.Bundle b) { if (!mine() || stale()) return; recFails = 0; next(); heard(b, true); }
            @Override public void onError(int e) {
                if (!mine()) return;
                if (e == android.speech.SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS) { listenEnd("マイクの許可がないよ"); return; }
                if (stale()) { redo(); return; }
                if (e == android.speech.SpeechRecognizer.ERROR_NO_MATCH || e == android.speech.SpeechRecognizer.ERROR_SPEECH_TIMEOUT) { recFails = 0; next(); return; }
                Log.i(TAG, "KOMADO_LISTEN error " + e + " " + recFails + " " + micState());
                if (++recFails > 5) { listenEnd(recWhy(e)); return; }
                recDrop(); again(no, 400L * recFails); // 混んでいる時は、離してから だんだん長く待つ
            }
        });
        try { rec.startListening(it); } catch (Exception ex) { listenEnd("音声認識を始められなかった"); }
    }
    private int recNoReuse; // 続けて聞くのが だめだった数。2つ続いたら、この端末では毎回作り直す
    private Intent recIntent() {
        Intent it = new Intent(android.speech.RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        it.putExtra(android.speech.RecognizerIntent.EXTRA_LANGUAGE_MODEL, android.speech.RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
        it.putExtra(android.speech.RecognizerIntent.EXTRA_LANGUAGE, recLang);
        it.putExtra(android.speech.RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
        it.putExtra(android.speech.RecognizerIntent.EXTRA_CALLING_PACKAGE, getPackageName());
        it.putExtra("android.speech.extra.SPEECH_INPUT_COMPLETE_SILENCE_LENGTH_MILLIS", 4000L);
        it.putExtra("android.speech.extra.SPEECH_INPUT_POSSIBLY_COMPLETE_SILENCE_LENGTH_MILLIS", 4000L);
        return it;
    }
    private void again(int no, long ms) { if (listening && no == recNo) main.postDelayed(() -> recOnce(no), ms); }
    private void recDrop() { android.speech.SpeechRecognizer x = rec; rec = null; if (x != null) try { x.cancel(); x.destroy(); } catch (Exception ignored) { } }
    private void heard(android.os.Bundle b, boolean fin) {
        java.util.ArrayList<String> l = b == null ? null : b.getStringArrayList(android.speech.SpeechRecognizer.RESULTS_RECOGNITION);
        if (l == null || l.isEmpty() || l.get(0) == null || l.get(0).trim().isEmpty() || web == null) return;
        recAnyHeard = true; recHeardAt = SystemClock.uptimeMillis();
        if (fin) Log.i(TAG, "KOMADO_HEARD " + l.get(0).length());
        web.evaluateJavascript("window.__ykHeard&&__ykHeard(" + jsStr(l.get(0)) + "," + fin + ")", null);
    }
    void listenStop() { listening = false; recNo++; main.removeCallbacks(recWatch); main.removeCallbacks(letGoMic); recDrop(); focus(false); earMic(false); }
    private void listenEnd(String why) { boolean was = listening; listenStop(); if (web != null) web.evaluateJavascript("window.__ykListenEnd&&__ykListenEnd(" + jsStr(why) + ")", null); Log.i(TAG, "KOMADO_LISTEN end " + why + " " + was); }

    @Override public void onDestroy() {
        if (tts != null) try { tts.shutdown(); } catch (Exception ignored) { }
        listenStop();
        try { unregisterReceiver(screenOn); } catch (Exception ignored) { }
        try { unregisterReceiver(power); } catch (Exception ignored) { }
        try { unregisterReceiver(homeKey); } catch (Exception ignored) { }
        CookieManager.getInstance().flush();
        self = null;
        for (View v : new View[]{webBox, lantern, mascot, bubble}) { try { if (v != null && v.isAttachedToWindow()) wm.removeView(v); } catch (Exception ignored) { } }
        for (View v : tabViews) { try { wm.removeView(v); } catch (Exception ignored) { } }
        if (web != null) web.destroy();
        super.onDestroy();
    }

    // ---------- 前面のお知らせ（Android の決まり。押すと宿をまるごと開く）
    private void goForeground(boolean fromUi) {
        NotificationManager nm = getSystemService(NotificationManager.class);
        nm.createNotificationChannel(new NotificationChannel("float", "小窓", NotificationManager.IMPORTANCE_MIN));
        PendingIntent pi = PendingIntent.getActivity(this, 0, new Intent(this, MainActivity.class), PendingIntent.FLAG_IMMUTABLE);
        Notification n = note(pi);
        int type = ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE;
        boolean mic = fromUi && checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED;
        try { startForeground(1, n, mic ? type | ServiceInfo.FOREGROUND_SERVICE_TYPE_MICROPHONE : type); micFg = mic; }
        catch (Exception e) { micFg = false; try { startForeground(1, n, type); } catch (Exception e2) { Log.w(TAG, "前面にできない", e2); } }
    }
    private boolean micFg;

    /** お知らせの中身。ログインの印があるかも書く（うまくいかないとき、ケンジがお知らせを見れば分かる） */
    private Notification note(PendingIntent pi) {
        if (talkWho != null) return new Notification.Builder(this, "float").setSmallIcon(android.R.drawable.star_on)
                .setContentTitle(talkWho + "と話し中" + (talkMute ? "（ミュート）" : "")).setContentText(talkMute ? "いまは声が届かないよ" : "小窓を閉じていても、話せば届くよ")
                .setUsesChronometer(true).setWhen(talkAt).setShowWhen(true).setContentIntent(pi).setOngoing(true)
                .addAction(talkAct("hangup", "終了", 2)).addAction(talkAct("mute", talkMute ? "ミュートをやめる" : "ミュート", 1)).build();
        String st = login == null ? "" : login.status();
        return new Notification.Builder(this, "float").setSmallIcon(android.R.drawable.star_on)
                .setContentTitle("小窓 " + BuildConfig.VERSION_NAME).setContentText(st.isEmpty() ? "ランタンとマスコットが浮いています" : st)
                .setStyle(new Notification.BigTextStyle().bigText("ランタンとマスコットが浮いています\n" + st + (trail.length() > 0 ? "\n通った道:\n" + trail : "")))
                .setContentIntent(pi).setOngoing(true).build();
    }
    // ---------- v3.6 ● の会話中（宿の「声で話す」が callState で知らせる）: 小窓を閉じていても、灯の印とお知らせで分かり、お知らせの「終了」で止められる
    private String talkWho; private boolean talkMute; private long talkAt;
    void callState(boolean on, String who, boolean mute) {
        if (on && talkWho == null) talkAt = System.currentTimeMillis();
        talkWho = on ? (who == null || who.isEmpty() ? "宿" : who.substring(0, Math.min(12, who.length()))) : null; talkMute = on && mute;
        if (lantern != null) lantern.setTalk(!on ? 0 : mute ? 0xFF8A8A8A : 0xFF2FA84F);
        Log.i(TAG, "KOMADO_TALK " + on + " " + mute); refreshNote();
    }
    private Notification.Action talkAct(String what, String label, int no) {
        PendingIntent p = PendingIntent.getService(this, no, new Intent(this, FloatService.class).setAction("talk-" + what).putExtra("talk", what), PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        return new Notification.Action.Builder(null, label, p).build();
    }
    private void talkTap(String what) {
        if (web == null || (!"mute".equals(what) && !"hangup".equals(what))) return;
        web.evaluateJavascript("(window.__ykCall?(__ykCall('" + what + "'),'ok'):'none')", r -> { if ("\"none\"".equals(r)) callState(false, "", false); }); // 宿がもう話していないのに残った印は、ここで消える
    }

    /** 通った道（ページの場所だけ。? から後ろは書かない＝印や数字は残さない）。うまくいかないとき、お知らせを見れば分かる */
    private final StringBuilder trail = new StringBuilder();
    private void trail(String url, String extra) {
        try {
            Uri u = Uri.parse(url); String path = u.getPath() == null ? "" : u.getPath();
            if (path.length() > 28) path = path.substring(0, 28) + "…";
            String line = new java.text.SimpleDateFormat("H:mm:ss", java.util.Locale.JAPAN).format(new java.util.Date()) + " " + u.getHost() + path + extra;
            trail.append(line).append('\n');
            String[] ls = trail.toString().split("\n");
            if (ls.length > 8) { trail.setLength(0); for (int i = ls.length - 8; i < ls.length; i++) trail.append(ls[i]).append('\n'); }
            Log.i(TAG, "KOMADO_NAV " + line);
            refreshNote();
        } catch (Exception ignored) { }
    }

    /** ログインの途中の古い画面（ダッシュボードのログインなど）が残っていたら、宿の入口から始め直す。
     *  門の入口（cloudflareaccess.com、メールの数字を入れる画面）はそのまま（数字を見に行って戻ってきたときに消さない） */
    private long lastStartAt;
    void restartIfStale() {
        if (pageReady || web == null) return;
        String u = web.getUrl(); if (u == null) return;
        String h = Uri.parse(u).getHost(); if (h == null) return;
        boolean outside = !h.equals(login.host) && !h.endsWith("cloudflareaccess.com");
        if (outside && SystemClock.uptimeMillis() - lastStartAt > 120000) { Log.i(TAG, "KOMADO_RESTART stale " + h); web.loadUrl(BuildConfig.INN_URL); }
    }

    /** 上の帯（時計・電池）の高さ（宿の px） */
    private float statusTopDp() {
        int t = 0;
        try {
            android.view.WindowInsets wi = webBox.getRootWindowInsets();
            if (wi != null) t = Build.VERSION.SDK_INT >= 30 ? wi.getInsets(android.view.WindowInsets.Type.statusBars()).top : wi.getSystemWindowInsetTop();
        } catch (Exception ignored) { }
        if (t <= 0) { int id = getResources().getIdentifier("status_bar_height", "dimen", "android"); if (id > 0) t = getResources().getDimensionPixelSize(id); }
        return Math.round(t / dp * 10f) / 10f;
    }

    /** 宿がメニューだけを出している間は、マスコットを出したまま（メニューを持っている形）。ほかを開いたら消す */
    private String panelKind = "";
    /** メニューの間だけ、マスコットをメニューの上か下へよける（閉じたら元の場所へ） */
    private int dodgeFromY = Integer.MIN_VALUE; private float dodgeFromCx;
    private boolean openMenu; private float lastTop, lastBottom; private int lastW; // 前に出た時の場所。次に開く時は、宿が知らせる前にここでよけておく（一瞬メニューの後ろにいるのを防ぐ）
    private long wakeUntil; // 寝ている子にさわって、起きるのを待っている間（寝た幅でよけて縮めない）
    private float menuTop = -1, menuBottom = -1; // 宿が最後に知らせたメニューの上と下（窓を見せる前に届くこともある）
    void dodgeMenu(float topPx, float bottomPx) {
        menuTop = topPx; menuBottom = bottomPx;
        if (!panelOpen || fullMode || !"メニュー".equals(panelKind)) return;
        int t = Math.round(topPx * dp), b = Math.round(bottomPx * dp);
        Log.i(TAG, "KOMADO_MENU rect " + t + "-" + b + " mascot y=" + mascotLp.y + " h=" + mascotLp.height);
        if (b <= t) { undodge(); return; } // メニューが閉じた
        if (b - t < px(40)) return; // まだ出ている途中
        lastTop = topPx; lastBottom = bottomPx; lastW = areaW();
        boolean was = dodgeFromY != Integer.MIN_VALUE;
        placeForMenu(t, b);
        if (was || dodgeFromY != Integer.MIN_VALUE) fitMascot();
    }
    /** メニューに隠れない所を決める（lp を書くだけ。出すのは fitMascot）。順: そのまま → 上 → 下 → 横（横向きのスマホ）→ 空いている所に入る大きさまで その間だけ縮める */
    private void placeForMenu(int t, int b) {
        home();
        int H = mascotLp.height, gap = px(2), up = t - gap, down = areaH() - b - gap;
        float ratio = wakeUntil > SystemClock.uptimeMillis() ? 0.6f : Math.max(0.6f, Math.min(2.1f, mascotRatio));
        int menuW = Math.min(areaW() - px(16), px(400)), side = (areaW() - menuW) / 2 - gap; // メニューの板は画面の真ん中で、幅は画面か 400dp まで（宿の 骨組み.css）
        int w = Math.min(areaW(), Math.round(H * ratio)), x = clamp(Math.round(mascotCx - w / 2f), 0, Math.max(0, areaW() - w));
        boolean apartV = mascotLp.y + H <= t || mascotLp.y >= b, apartH = x + w <= side || x >= areaW() - side;
        if (apartV || apartH) return;
        dodgeFromY = mascotLp.y; dodgeFromCx = mascotCx; fullH = H;
        if (H <= up) { mascotLp.y = up - H; return; }
        if (H <= down) { mascotLp.y = b + gap; return; }
        int hv = Math.max(up, down), hs = Math.min(areaH(), Math.round(side / ratio)); // 上か下に入る高さ・横に入る高さ
        int h = Math.min(H, Math.max(px(56), Math.max(hv, hs)));
        mascotLp.height = h;
        if (hs > hv) { mascotCx = mascotCx < areaW() / 2f ? side / 2f : areaW() - side / 2f; mascotLp.y = clamp(dodgeFromY + H - h, 0, Math.max(0, areaH() - h)); }
        else mascotLp.y = up >= down ? Math.max(0, up - h) : areaH() - h;
    }
    private void replaceForMenu() {
        if (panelOpen && !fullMode && "メニュー".equals(panelKind) && menuBottom - menuTop >= 40) placeForMenu(Math.round(menuTop * dp), Math.round(menuBottom * dp));
        fitMascot();
    }
    /** よける前の場所と大きさ（lp を書くだけ） */
    private void home() {
        if (dodgeFromY != Integer.MIN_VALUE) { mascotLp.y = dodgeFromY; mascotCx = dodgeFromCx; dodgeFromY = Integer.MIN_VALUE; mascotLp.height = mascotH(); }
        else if (mascotLp.height != mascotH()) { int bottom = mascotLp.y + mascotLp.height; mascotLp.height = mascotH(); mascotLp.y = clamp(bottom - mascotLp.height, 0, Math.max(0, areaH() - mascotLp.height)); } // 縮んでいる間に自分で動かした時
    }
    private void undodge() {
        if (dodgeFromY == Integer.MIN_VALUE && mascotLp.height == mascotH()) return;
        home(); fitMascot();
    }

    void setPanelKind(String k) {
        panelKind = k == null ? "" : k;
        Log.i(TAG, "KOMADO_KIND " + panelKind);
        if (!"メニュー".equals(panelKind)) undodge();
        if (panelOpen && !fullMode) mascotState(false);
    }

    void refreshNote() {
        PendingIntent pi = PendingIntent.getActivity(this, 0, new Intent(this, MainActivity.class), PendingIntent.FLAG_IMMUTABLE);
        try { getSystemService(NotificationManager.class).notify(1, note(pi)); } catch (Exception ignored) { }
    }
    /** 再起動のあとなどでマイクの印がないとき、ケンジが窓を開いた（触った）今のうちに付け直す */
    private void ensureMicFg() {
        if (micFg || checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) return;
        goForeground(true);
    }

    // ---------- ③ 宿の重ね窓
    @SuppressLint({"SetJavaScriptEnabled", "JavascriptInterface"})
    private void buildWeb() {
        web = new WebView(new MutableContextWrapper(getApplicationContext()));
        web.setBackgroundColor(Color.TRANSPARENT);
        WebSettings ws = web.getSettings();
        ws.setJavaScriptEnabled(true); ws.setDomStorageEnabled(true); ws.setDatabaseEnabled(true);
        ws.setMediaPlaybackRequiresUserGesture(false);
        ws.setUserAgentString(ws.getUserAgentString() + " YadoKomado/2");
        CookieManager.getInstance().setAcceptCookie(true);
        CookieManager.getInstance().setAcceptThirdPartyCookies(web, true);
        web.addJavascriptInterface(new Bridge(this), "YadoKomado");
        // 宿の「📲 小窓を入れる」などのダウンロード: WebView は自分では落とせないので、Android のダウンロードに渡す。
        // 宿は門（Access）の内側なので、入った印（クッキー）も一緒に渡す。終わるとお知らせが出て、押すと入れられる
        web.setDownloadListener((url, ua, cd, mime, len) -> {
            try {
                String name = android.webkit.URLUtil.guessFileName(url, cd, mime);
                if (name.endsWith(".apk")) mime = "application/vnd.android.package-archive";
                android.app.DownloadManager.Request r = new android.app.DownloadManager.Request(Uri.parse(url));
                String ck = CookieManager.getInstance().getCookie(url); if (ck != null) r.addRequestHeader("Cookie", ck);
                r.addRequestHeader("User-Agent", ua);
                if (mime != null) r.setMimeType(mime);
                r.setTitle(name);
                r.setNotificationVisibility(android.app.DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED);
                r.setDestinationInExternalPublicDir(android.os.Environment.DIRECTORY_DOWNLOADS, name);
                getSystemService(android.app.DownloadManager.class).enqueue(r);
                Log.i(TAG, "KOMADO_DOWNLOAD " + name);
                if (panelOpen) closePanel();
                say("小窓", name + (name.endsWith(".apk") ? " を落としているよ。終わったらお知らせを押して入れてね" : " をダウンロードに入れているよ。終わるとお知らせが出るよ"));
            } catch (Exception e) { Log.w(TAG, "落とせない", e); openOutside(url); }
        });
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl(); String h = u.getHost() == null ? "" : u.getHost();
                if (insideHost(h)) return false; // 宿と Cloudflare の入口（ログイン）は中で
                openOutside(u.toString()); closePanel(); return true;
            }
            @Override public void onPageStarted(WebView v, String url, android.graphics.Bitmap f) {
                letGoMicNow("宿を読み直したから、止めたよ"); earMic(false); if (talkWho != null) callState(false, "", false); loadFailed = false; trail(url, ""); lastStartAt = SystemClock.uptimeMillis();
                // ログインの途中（宿の外のページ）に出たら、宿の側の印を「よそから戻ってきても送る」形に付け直す。
                // Access は戻ってきたときに宿の側の印（CF_AppSession）を見て本人か確かめるが、
                // アプリの WebView はよそから戻る道でその印を送らないことがあり、ログインが何度もやり直しになる（v1.4 の実機）
                if (login != null && url != null && !login.host.equals(Uri.parse(url).getHost())) login.relaxForReturn();
            }
            @Override public void onReceivedHttpError(WebView v, WebResourceRequest r, android.webkit.WebResourceResponse e) {
                if (r.isForMainFrame()) trail(r.getUrl().toString(), " ×" + e.getStatusCode());
            }
            @Override public void onReceivedError(WebView v, WebResourceRequest r, android.webkit.WebResourceError e) {
                if (!r.isForMainFrame()) return;
                // 宿につながらない（電波・DNS）: 失敗の画面は見せず、少しずつ間をあけて読み直す
                loadFailed = true; pageReady = false;
                Log.i(TAG, "KOMADO_LOAD_ERR " + e.getErrorCode() + " " + e.getDescription());
                if (panelOpen) closePanel();
                main.removeCallbacks(retryLoad); main.postDelayed(retryLoad, retryMs); retryMs = Math.min(60000, retryMs * 2);
            }
            @Override public void onPageFinished(WebView v, String url) {
                CookieManager.getInstance().flush(); // ログインの途中の印（Cloudflare 側）も、すぐ書かせる
                if (login != null && url != null && login.host.equals(Uri.parse(url).getHost())) { login.save(); refreshNote(); }
                if (loadFailed) return;
                if (!url.startsWith(BuildConfig.INN_URL) && !pageReady) return;
                pageReady = true; retryMs = 4000;
                if (BuildConfig.DEBUG) testCookieOnce();
                Log.i(TAG, "KOMADO_READY_MS " + (SystemClock.uptimeMillis() - createdAt) + " " + url);
                applyMode();
                if (mascot != null) mascot.retry(); // 宿に入れた＝入った印がそろった。動く子の動画がまだなら取りに行く
                lineReady(url);
                if (pendingOpen != null) { String p = pendingOpen; pendingOpen = null; openPanel(p); }
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public void onPermissionRequest(PermissionRequest r) {
                boolean audio = false; for (String s : r.getResources()) if (PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(s)) audio = true;
                if (audio && checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) r.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});
                else { r.deny(); if (audio) new Bridge(FloatService.this).askMic(); }
            }
            @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (fileCb != null) fileCb.onReceiveValue(null);
                fileCb = cb; pickNo++;
                Intent i = new Intent(FloatService.this, PickActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                i.putExtra("multi", p.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE);
                String[] t = p.getAcceptTypes(); if (t != null && t.length > 0 && t[0] != null && !t[0].isEmpty()) i.putExtra("types", t);
                pickStart();
                try { startActivity(i); } catch (Exception ex) { Log.w(TAG, "選ぶ画面を出せない", ex); filesPicked(null); }
                return true;
            }
        });
        webBox = new FrameLayout(this) {
            @Override public boolean dispatchKeyEvent(KeyEvent e) {
                if (e.getKeyCode() == KeyEvent.KEYCODE_BACK && e.getAction() == KeyEvent.ACTION_UP && panelOpen && !fullMode) { backPressed(); return true; }
                return super.dispatchKeyEvent(e);
            }
            /** v3.9 ホームや履歴が押された（Android が窓へ じかに言う。SDK に名が無いので @Override は付けられない） */
            public void onCloseSystemDialogs(String reason) { closeAsked(String.valueOf(reason), true); }
            @Override public boolean dispatchTouchEvent(MotionEvent e) { if (otherKb && e.getActionMasked() == MotionEvent.ACTION_DOWN) ownKb("touch"); return super.dispatchTouchEvent(e); }
            // 12-21: 字の長押し（コピー・貼り付け）の帯は、浮いている窓では自分で出す
            @Override public android.view.ActionMode startActionModeForChild(View child, android.view.ActionMode.Callback cb, int type) { return SelectBar.start(this, child, cb); }
            @Override public android.view.ActionMode startActionModeForChild(View child, android.view.ActionMode.Callback cb) { return SelectBar.start(this, child, cb); }
        };
        webBox.addView(web, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        aboveKeyboard(webBox, () -> { if (otherKb) { main.removeCallbacks(otherKbCheck); main.postDelayed(otherKbCheck, 1500); } return panelOpen && !otherKb; });
        webLp = overlayLp(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT);
        webLp.softInputMode = WindowManager.LayoutParams.SOFT_INPUT_ADJUST_RESIZE | WindowManager.LayoutParams.SOFT_INPUT_STATE_ALWAYS_HIDDEN; // 出した瞬間は、よそのアプリのキーボードをしまう
        setPanelFlags(false);
        wm.addView(webBox, webLp);
        // 窓の大きさ（状態バー・下のボタンを除いた所）が分かったら、ランタンをその高さの割合の所へ置き直す
        webBox.addOnLayoutChangeListener((v, l, t, r, b, ol, ot, or, ob) -> { if ((b - t != ob - ot || r - l != or - ol) && lantern != null) { placeLantern(); if (panelOpen && pageReady) tellLantern(); }
            if (r - l != or - ol && mascot != null) mascot.post(() -> { dodgeFromY = Integer.MIN_VALUE; mascotLp.height = mascotH(); mascotLp.y = prefs.mascotY(mascotLp.y); mascotCx = prefs.mascotX(mascotLp.x) + standW() / 2f; fitMascot();
                if (panelOpen) web.postDelayed(() -> { if (panelOpen) web.evaluateJavascript("(function(){var m=document.querySelector('.土台-メニュー');if(!m||m.hidden)return '';var r=m.getBoundingClientRect();return r.top+' '+r.bottom})()", at -> { try { String[] q = at.replace("\"", "").split(" "); dodgeMenu(Float.parseFloat(q[0]), Float.parseFloat(q[1])); } catch (Exception ignored) { } }); }, 400); }); // スマホを横に・縦にした時（メニューが出ていれば、新しい場所を聞いてよけ直す）
        });
    }

    /** v3.1: 浮いている窓は、OS がキーボードの分を縮めてくれない（打つ欄がキーボードの下に隠れる）。キーボードの高さを受けとって、頁をその上で終わらせる。
     *  頁へはキーボードの分を渡さない（頁とここで二重に上げない） */
    static void aboveKeyboard(View box, java.util.function.BooleanSupplier on) {
        if (Build.VERSION.SDK_INT < 30) return;
        box.setOnApplyWindowInsetsListener((v, in) -> {
            int k = android.view.WindowInsets.Type.ime(), b = on.getAsBoolean() ? in.getInsets(k).bottom : 0;
            if (v.getPaddingBottom() != b) { v.setPadding(0, 0, 0, b); Log.i(TAG, "KOMADO_IME " + b); }
            return new android.view.WindowInsets.Builder(in).setInsets(k, android.graphics.Insets.NONE).setVisible(k, false).build();
        });
    }

    // ---------- v3.6 よそのアプリのキーボードを出したまま開いた時（12-25 けんじ「前と同じようなバグが出てるかも。キーボードを出したままだとこうなるんだろうね」）
    //   窓を出すと、よそのキーボードが閉じはじめる。その閉じかけの高さが こちらへ届き、頁を一瞬その上までちぢめていた（下に元のアプリが見え、宿の灯も跳ねる）。
    //   宿のキーボードは、宿の中をさわってからでないと出ない。だから 出してから 最初にさわるまでに届いた高さは、よそのものとして受けとらない（時間で切ると、遅いスマホで もれる）。
    //   さわらなくても 1.5秒 出たままなら 宿のものなので、受けとる（打つ欄を隠さないための控え）
    private boolean otherKb;
    private final Runnable otherKbCheck = () -> {
        android.view.WindowInsets in = Build.VERSION.SDK_INT >= 30 ? webBox.getRootWindowInsets() : null;
        if (otherKb && panelOpen && in != null && in.isVisible(android.view.WindowInsets.Type.ime())) ownKb("stay");
    };
    private void shutOtherKb() { otherKb = true; main.removeCallbacks(otherKbCheck); webBox.setPadding(0, 0, 0, 0); }
    private void ownKb(String why) { otherKb = false; main.removeCallbacks(otherKbCheck); Log.i(TAG, "KOMADO_OTHERKB off " + why); webBox.requestApplyInsets(); }

    static boolean insideHost(String h) {
        String inn = Uri.parse(BuildConfig.INN_URL).getHost();
        // 宿・Cloudflare Access の入口・Cloudflare のアカウントのログイン（dash.cloudflare.com）は、アプリの中で開く。
        // 外のブラウザでログインすると、入った印（クッキー）がブラウザの方に付いて、小窓は入れないまま（v1.0 の不具合）
        return h.equals(inn) || h.equals("cloudflareaccess.com") || h.endsWith(".cloudflareaccess.com")
            || h.equals("cloudflare.com") || h.endsWith(".cloudflare.com");
    }

    private WindowManager.LayoutParams overlayLp(int w, int h) {
        WindowManager.LayoutParams lp = new WindowManager.LayoutParams(w, h, WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY,
                WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE, PixelFormat.TRANSLUCENT);
        lp.gravity = Gravity.TOP | Gravity.START;
        // 画面のいちばん上（時計や電池の帯の下）から使う。宿の板が上の空きまで届くように（ケンジ「赤丸のとこも板に」）
        lp.flags |= WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN;
        if (Build.VERSION.SDK_INT >= 30) { lp.setFitInsetsTypes(android.view.WindowInsets.Type.navigationBars()); lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_ALWAYS; }
        else if (Build.VERSION.SDK_INT >= 28) lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
        return lp;
    }

    /** 見せる＝触れて・字を打てる。隠す＝透明で触れない（中身は温めたまま） */
    private void setPanelFlags(boolean shown) {
        int base = WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN;
        if (shown) { webLp.flags = base; webLp.alpha = 1f; }
        else { webLp.flags = base | WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE | WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE; webLp.alpha = 0f; }
    }

    // ---------- ① ランタン
    private void buildLantern() {
        lantern = new WoodTab(this, "", null);
        addWood(lantern, () -> openPanel("話す"), this::keepLantern);
        lantern.post(this::logPositions);
    }

    /** 木の札を1枚置く（ランタンも、しまった窓のタブも。v3.3）。上下に引いて動かせる。少ししか動かなければ「押した」 */
    @SuppressLint("ClickableViewAccessibility")
    private void addWood(WoodTab v, Runnable tap, Runnable put) {
        v.lp = overlayLp(px(WoodTab.W), px(WoodTab.H));
        seat(v, woodLeft(v)); v.lp.y = woodTop(v);
        v.setOnTouchListener(new View.OnTouchListener() {
            float sx, sy; int x0, y0; boolean moved;
            @Override public boolean onTouch(View x, MotionEvent e) {
                switch (e.getActionMasked()) {
                    case MotionEvent.ACTION_DOWN: if (v.back != null) v.back.cancel(); sx = e.getRawX(); sy = e.getRawY(); y0 = v.lp.y; x0 = v.left ? v.away : areaW() - v.lp.width - v.away; moved = false; v.setPressedLook(true); return true;
                    case MotionEvent.ACTION_MOVE:
                        float d = e.getRawY() - sy, side = e.getRawX() - sx, far = Math.abs(side);
                        if (!moved && Math.abs(d) < px(8) && far < px(24)) return true;
                        moved = v.held = true; v.lp.y = clamp(y0 + Math.round(d), woodLo(), woodHi());
                        // v3.8 横: 上下に引く時の小さなぶれ（24dp まで）では端から離れない。そこから 48dp までの間に指へ追いつく
                        if (far < px(48)) side *= Math.max(0f, far - px(24)) / px(24);
                        int room = areaW() - v.lp.width, at = clamp(x0 + Math.round(side), 0, Math.max(0, room)); boolean l = at * 2 < room;
                        v.away = l ? at : room - at; seat(v, l);
                        if (v.isAttachedToWindow()) wm.updateViewLayout(v, v.lp); return true;
                    case MotionEvent.ACTION_UP:
                        v.setPressedLook(false); v.held = false;
                        if (moved) { put.run(); toEdge(v); } else { toEdge(v); tap.run(); }
                        return true;
                    case MotionEvent.ACTION_CANCEL: v.setPressedLook(false); v.held = false; if (moved) put.run(); toEdge(v); return true; // 引いている途中で OS に取られても、置いた所は覚える
                }
                return false;
            }
        });
        wm.addView(v, v.lp);
    }

    /** 札をその側の端へ（引いている間は away の分だけ離れている） */
    private void seat(WoodTab v, boolean left) { v.setLeft(left); v.lp.gravity = Gravity.TOP | (left ? Gravity.START : Gravity.END); v.lp.x = v.away; }
    /** 指を離した札を、近い端へすべらせる */
    private void toEdge(WoodTab v) {
        if (v.away <= 0) return;
        final int from = v.away; final android.animation.ValueAnimator a = v.back = android.animation.ValueAnimator.ofFloat(1f, 0f);
        a.setDuration(140); a.setInterpolator(new android.view.animation.DecelerateInterpolator());
        a.addUpdateListener(x -> { if (v.held || v.back != a) return; v.away = Math.round(from * (float) x.getAnimatedValue()); v.lp.x = v.away; if (v.isAttachedToWindow()) wm.updateViewLayout(v, v.lp); });
        a.addListener(new android.animation.AnimatorListenerAdapter() { @Override public void onAnimationEnd(android.animation.Animator x) { if (v.back == a) { v.back = null; logPositions(); } } });
        a.start();
    }

    // ---------- ② マスコット
    @SuppressLint("ClickableViewAccessibility")
    private void buildMascot() {
        mascot = new MascotView(this);
        mascotLp = overlayLp(ViewGroup.LayoutParams.WRAP_CONTENT, mascotH());
        mascotLp.x = prefs.mascotX(px(12));
        mascotLp.y = prefs.mascotY(areaH() * 62 / 100);
        mascotCx = mascotLp.x + standW() / 2f;
        mascot.setOnTouchListener(new View.OnTouchListener() {
            float sx, sy, cx0, d0; int y0; double s0; boolean moved, longDone, pinch; final Runnable longPress = () -> { longDone = true; openPanel("設定"); };
            // 窓は指に合わせて動く・大きさが変わるので、画面の上の場所で測る
            private float rx(MotionEvent e, int i) { return e.getRawX() - e.getX() + e.getX(i); }
            private float ry(MotionEvent e, int i) { return e.getRawY() - e.getY() + e.getY(i); }
            private float gap(MotionEvent e) { return Math.max(px(24), (float) Math.hypot(rx(e, 0) - rx(e, 1), ry(e, 0) - ry(e, 1))); }
            @Override public boolean onTouch(View v, MotionEvent e) {
                switch (e.getActionMasked()) {
                    case MotionEvent.ACTION_DOWN:
                        stopWalk();
                        sx = e.getRawX(); sy = e.getRawY(); cx0 = mascotCx; y0 = mascotLp.y; moved = false; longDone = false; pinch = false;
                        main.postDelayed(longPress, 650); return true;
                    // v3.0（12-22 ケンジ「マスコットをピンチインとかでサイズ変えられるようにしたい」）: 1本目がマスコットに乗っていれば、2本目は外に置いてもいい。
                    //   2本目が来たら 長押し・引く・押す は全部やめる（指を全部離すまで）
                    case MotionEvent.ACTION_POINTER_DOWN:
                        main.removeCallbacks(longPress);
                        if (longDone || e.getPointerCount() != 2) return true;
                        pinch = true; d0 = gap(e); s0 = effScale(); pinchStart(); return true;
                    case MotionEvent.ACTION_MOVE:
                        if (pinch) { if (e.getPointerCount() >= 2) pinchTo(s0 * gap(e) / d0); return true; }
                        if (longDone) return true;
                        float dx = e.getRawX() - sx, dy = e.getRawY() - sy;
                        if (!moved && Math.hypot(dx, dy) < px(10)) return true;
                        if (!moved) { moved = true; main.removeCallbacks(longPress); cx0 = mascotLp.x + (mascotLp.width > 0 ? mascotLp.width : mascot.getWidth()) / 2f; } // 寝て広がっている時も、見えている所から動く
                        mascotCx = cx0 + dx;
                        mascotLp.y = clamp(y0 + Math.round(dy), 0, Math.max(0, areaH() - mascotLp.height));
                        dodgeFromY = Integer.MIN_VALUE; // 自分で動かした所を、元の場所にする
                        fitMascot(); return true;
                    case MotionEvent.ACTION_POINTER_UP:
                        if (pinch && e.getPointerCount() == 2) pinchEnd();
                        return true;
                    case MotionEvent.ACTION_UP:
                        main.removeCallbacks(longPress);
                        if (pinch) { pinchEnd(); return true; }
                        if (moved) saveMascotXY();
                        else if (!longDone) { if (mascotRatio > 1f) { wakeUntil = SystemClock.uptimeMillis() + 1500; main.postDelayed(() -> { if (wakeUntil != 0) { wakeUntil = 0; replaceForMenu(); } }, 1550); } mascot.wake(); if (panelOpen && "メニュー".equals(panelKind)) backPressed(); else openPanel("メニュー"); } // メニューの間にもう一度押すと閉じる
                        return true;
                    case MotionEvent.ACTION_CANCEL: main.removeCallbacks(longPress); if (pinch) pinchEnd(); else if (moved) saveMascotXY(); return true;
                }
                return false;
            }
        });
        mascot.setBitmapAndStart(cachedMascot());
        mascot.setVisibility(prefs.mascotShown() ? View.VISIBLE : View.GONE);
        wm.addView(mascot, mascotLp);
        refreshMascotImage();
        applyMotion();
    }

    // ---------- v3.0 マスコットの枠（12-22 ケンジ「寝てる時にメニューを開くと、半分しか映らなくなっちゃう」）
    //   枠の大きさを決めるのは fitMascot だけ。高さ = 大きさ、幅 = 今の動きの絵の横と縦の割合（画面の幅まで）。場所は体の真ん中（mascotCx）と足もとで覚えるので、
    //   寝て広がって画面のはしに寄せられても、起きれば元の場所へ戻る
    private float mascotCx, mascotRatio = 0.6f;
    private static final double SCALE_MIN = 0.7, SCALE_MAX = 4; // 0.7 = 高さ73dp・幅44dp ほど（指でつかめるいちばん小さい所）
    private double scaleCap() { return Math.max(SCALE_MIN, Math.min(SCALE_MAX, getResources().getDisplayMetrics().heightPixels * 0.5 / px(104))); } // 立った高さが画面の半分まで
    private double effScale() { return Math.max(SCALE_MIN, Math.min(scaleCap(), prefs.mascotScale())); }
    private int mascotH(double scale) { return Math.round((float) (px(104) * scale)); }
    private int standW() { return Math.round(mascotLp.height * 0.6f); }
    private void saveMascotXY() {
        boolean d = dodgeFromY != Integer.MIN_VALUE; int full = mascotH(); // 縮んでいる間に動かしても、足もとの場所で覚える
        prefs.mascotXY(Math.round((d ? dodgeFromCx : mascotCx) - full * 0.3f), d ? dodgeFromY : Math.max(0, mascotLp.y + mascotLp.height - full));
    }
    private void fitMascot() {
        if (mascot == null) return;
        boolean moving = !prefs.mascotMotion().isEmpty();
        int w = moving ? Math.min(areaW(), Math.round(mascotLp.height * Math.max(0.4f, Math.min(2.1f, mascotRatio)))) : ViewGroup.LayoutParams.WRAP_CONTENT;
        int real = moving ? w : mascot.stillW(mascotLp.height), half = standW() / 2;
        mascotCx = Math.max(half, Math.min(Math.max(half, areaW() - half), mascotCx));
        mascotLp.width = w; mascot.stage(moving ? Math.max(w, Math.min(areaW(), Math.round(mascotLp.height * 2.1f))) : 0);
        mascotLp.x = clamp(Math.round(mascotCx - real / 2f), 0, Math.max(0, areaW() - real));
        mascotLp.y = clamp(mascotLp.y, 0, Math.max(0, areaH() - mascotLp.height));
        if (mascot.isAttachedToWindow()) wm.updateViewLayout(mascot, mascotLp);
        Log.d(TAG, "KOMADO_FIT " + mascotLp.x + " " + mascotLp.y + " " + real + " " + mascotLp.height + " area " + areaW() + "x" + areaH() + " r=" + mascotRatio);
    }
    /** 足もとの高さを変えずに、大きさだけ替える */
    private void sizeMascot(double scale) {
        int bottom = mascotLp.y + mascotLp.height;
        mascotLp.height = mascotH(scale); mascotLp.y = bottom - mascotLp.height; fitMascot();
    }
    /** 宿の設定（🎀 マスコットのつまみ・小窓の段）で大きさが変わった。2本の指と同じ1つの値（mascotScale）。足もとはそのまま、その場で替える */
    private void scaleFromInn() {
        boolean d = dodgeFromY != Integer.MIN_VALUE; int bottom = (d ? dodgeFromY : mascotLp.y) + (d ? fullH : mascotLp.height), h = mascotH();
        if (d) { mascotCx = dodgeFromCx; dodgeFromY = Integer.MIN_VALUE; }
        mascotLp.height = h; mascotLp.y = clamp(bottom - h, 0, Math.max(0, areaH() - h));
        replaceForMenu(); saveMascotXY(); if (mascot.hasMotion()) applyMotion();
        Log.i(TAG, "KOMADO_SCALE " + prefs.mascotScale() + " h=" + h);
    }
    private int fullH; // よけて縮める前の高さ
    private double pinchScale; private boolean pinchWait;
    private void pinchStart() { pinchScale = effScale(); home(); }
    private void pinchTo(double s) {
        pinchScale = Math.max(SCALE_MIN, Math.min(scaleCap(), s));
        if (pinchWait) return; pinchWait = true; // 1こまに1回だけ
        mascot.postOnAnimation(() -> { pinchWait = false; if (pinchScale > 0) sizeMascot(pinchScale); });
    }
    private void pinchEnd() {
        if (pinchScale <= 0) return;
        double s = Math.round(pinchScale * 100) / 100.0; pinchScale = 0;
        main.post(() -> {
            prefs.put("mascotScale", String.valueOf(s)); sizeMascot(s); saveMascotXY(); applyMotion();
            if (panelOpen && menuBottom > menuTop) dodgeMenu(menuTop, menuBottom);
            if (web != null && pageReady) web.evaluateJavascript("window.__ykOokisa&&__ykOokisa(" + s + ")", null); // 宿のつまみも同じ所へ
            Log.i(TAG, "KOMADO_PINCH " + s + " (" + SCALE_MIN + "-" + Math.round(scaleCap() * 100) / 100.0 + ")");
        });
    }

    // ---------- 動く子（12-21）: 宿の 絵/動く服 の透明な動画を小さく流す。ときどき歩く（窓ごと横に動く）・寝る
    //   12-22 v2.9: 動画は宿の門から取って端末にしまう（MotionStore）。GitHub の公開の写しは使わない
    private MotionStore motions;
    private android.animation.ValueAnimator walker;
    private void applyMotion() {
        final String k = prefs.mascotMotion();
        Log.i(TAG, "KOMADO_MOTION set " + (k.isEmpty() ? "-" : k));
        if (!k.equals(mascot.motionName())) mascotRatio = 0.6f; // ほかの子に替えた時だけ、立った幅から始める
        fitMascot();
        if (motions == null) motions = new MotionStore(this);
        mascot.setMotion(k, mascotLp.height > 740, motions, new MascotView.Host() {
            @Override public int walk(int ms) {
                int w = mascotLp.width > 0 ? mascotLp.width : px(60), W = areaW(), x = mascotLp.x;
                int dir = x + w / 2 < W / 2 ? 1 : -1; if (Math.random() < 0.3) dir = -dir;
                if (x <= px(8)) dir = 1; if (x + w >= W - px(8)) dir = -1;
                final int d = dir; main.post(() -> startWalk(d, ms));
                return dir;
            }
            @Override public void failed(String why) { Log.i(TAG, "KOMADO_MOTION failed " + k + " " + why); say("小窓", "動く子が出せなかったよ（" + why + "）。止まった絵で出してるね"); }
            @Override public void ready() { Log.i(TAG, "KOMADO_MOTION ready " + k); }
            @Override public void aspect(float r) {
                if (r > 0.1f && r < 10f) { mascotRatio = r; wakeUntil = 0; replaceForMenu(); }
            }
        });
    }
    private long walkAt;
    private void startWalk(int dir, int ms) {
        stopWalk();
        if (panelOpen || fullMode || mascot.getVisibility() != View.VISIBLE || dodgeFromY != Integer.MIN_VALUE) return;
        final int x0 = mascotLp.x, w = mascotLp.width > 0 ? mascotLp.width : mascot.getWidth();
        final float dist = px(28) * ms / 1000f * dir;
        walker = android.animation.ValueAnimator.ofFloat(0f, 1f);
        walker.setDuration(Math.max(500, ms)); walker.setInterpolator(new android.view.animation.LinearInterpolator());
        walker.addUpdateListener(a -> {
            if (!mascot.isAttachedToWindow()) return;
            int nx = clamp(x0 + Math.round(dist * (float) a.getAnimatedValue()), 0, Math.max(0, areaW() - w));
            long t = SystemClock.uptimeMillis(); if (nx != mascotLp.x && (t - walkAt >= 38 || a.getAnimatedFraction() >= 1f)) { walkAt = t; mascotLp.x = nx; // v3.2 窓を動かすのは1秒24回まで（絵のこま数と同じ。前は60〜120回）
                mascotCx = nx + w / 2f; wm.updateViewLayout(mascot, mascotLp); }
        });
        walker.addListener(new android.animation.AnimatorListenerAdapter() { @Override public void onAnimationEnd(android.animation.Animator a) { saveMascotXY(); } });
        walker.start();
    }
    private void stopWalk() { if (walker != null) { walker.cancel(); walker = null; } }

    private int mascotH() { return mascotH(effScale()); }

    private File mascotFile(String who) { return new File(getFilesDir(), "mascot_" + Integer.toHexString(who.hashCode()) + ".webp"); }
    /** 今の絵の名: 着替えた服の絵があればそれ、なければ その子の ちび */
    private String mascotPath() { String img = prefs.mascotImage(); return img.isEmpty() ? "絵/" + prefs.mascot() + "_ちび.webp" : img; }

    private Bitmap cachedMascot() {
        File f = mascotFile(mascotPath());
        return f.exists() ? BitmapFactory.decodeFile(f.getPath()) : null;
    }

    /** 宿の 絵/<子>_ちび.webp を、宿にサインインした同じ鍵（クッキー）で取ってきて、端末にしまう */
    private void refreshMascotImage() {
        final String who = mascotPath(), kid = prefs.mascot();
        final Runnable none = () -> { if (who.equals(mascotPath()) && cachedMascot() == null) mascot.showChibi(kid); };
        new Thread(() -> {
            try {
                String base = BuildConfig.INN_URL, file = who.substring(who.indexOf('/') + 1);
                URL u = new URL(base + "絵/" + URLEncoder.encode(file, "UTF-8").replace("+", "%20"));
                HttpURLConnection c = (HttpURLConnection) u.openConnection();
                String ck = CookieManager.getInstance().getCookie(base); if (ck != null) c.setRequestProperty("Cookie", ck);
                c.setConnectTimeout(8000); c.setReadTimeout(8000); c.setInstanceFollowRedirects(false);
                if (c.getResponseCode() != 200 || c.getContentType() == null || !c.getContentType().startsWith("image/")) { main.post(none); return; }
                File tmp = new File(getFilesDir(), "mascot.tmp");
                try (InputStream in = c.getInputStream(); FileOutputStream out = new FileOutputStream(tmp)) { byte[] b = new byte[16384]; int n; while ((n = in.read(b)) > 0) out.write(b, 0, n); }
                Bitmap bm = BitmapFactory.decodeFile(tmp.getPath()); if (bm == null) { main.post(none); return; }
                File f = mascotFile(who); //noinspection ResultOfMethodCallIgnored
                tmp.renameTo(f);
                main.post(() -> { if (who.equals(mascotPath())) mascot.setBitmapAndStart(bm); });
            } catch (Exception e) { Log.i(TAG, "マスコットの絵はしまってある方を使う: " + e); main.post(none); }
        }).start();
    }

    /** 12-21 ケンジ「マスコットの出し入れをジェスチャーに登録するボタン」: 出す・隠すを入れかえる（ToggleActivity・クイック設定のタイルから） */
    void toggleMascot() {
        boolean now = !prefs.mascotShown();
        prefs.put("mascotShown", now ? "true" : "false");
        settingChanged("mascotShown");
        Log.i(TAG, "KOMADO_TOGGLE " + now);
        syncInn();
        if (now) { if (mascot.hasMotion()) mascot.retry(); } else main.post(this::rebuildMascot);
    }

    /** 12-22 v2.9（ケンジ「しまう時に、裏でマスコットだけ立て直してほしい。チャットの入力欄や最小化した札は消えないで」）:
     *  今の設定を読み直して、絵と動きの頁だけを作り直す。触るのは MascotView の中身だけ。宿の窓（web）・本人確認の印（LoginKeep）・札（tabViews）・灯 には触らない */
    void rebuildMascot() {
        stopWalk();
        mascot.reset();
        mascotLp.height = mascotH();
        if (mascot.isAttachedToWindow()) wm.updateViewLayout(mascot, mascotLp);
        else { try { wm.addView(mascot, mascotLp); } catch (Exception e) { Log.w(TAG, "マスコットを置き直せない", e); } }
        mascot.setBitmapAndStart(cachedMascot()); refreshMascotImage();
        if (motions != null) motions.recheck();
        applyMotion();
        Log.i(TAG, "KOMADO_REBUILD " + prefs.mascot() + " " + prefs.mascotMotion() + " tabs=" + tabViews.size());
    }

    /** 外の入口（ブラウザなど）で替えた決めを、宿に今すぐ見に行かせる（宿の側で8秒に1回まで）。替わっていれば setSetting で戻ってくる */
    void syncInn() { if (web != null && pageReady) web.evaluateJavascript("window.__ykSync&&__ykSync()", null); }
    private final android.content.BroadcastReceiver screenOn = new android.content.BroadcastReceiver() { @Override public void onReceive(android.content.Context c, Intent i) { syncInn(); } };

    void settingChanged(String k) {
        if ("mascot".equals(k) || "mascotImage".equals(k)) { mascot.setBitmapAndStart(cachedMascot()); refreshMascotImage(); }
        if ("mascotScale".equals(k)) scaleFromInn();
        if ("mascotMotion".equals(k)) applyMotion();
        if ("ecoMode".equals(k) || "ecoPct".equals(k)) checkEco();
        if ("mascotShown".equals(k)) showFloats(!panelOpen && !fullMode);
        if ("tabSide".equals(k)) { prefs.clearSides(); placeLantern(); if (pageReady) tellLantern(); } // いつも付く側を選んだ: 1枚ずつの覚えを消して、みんなその側へ（高さはそのまま）
    }

    // ---------- 開く・閉じる
    void openPanel(String what) {
        if (fullMode) return;
        shutFull = null; // 札や灯を自分で開いた: まるごとの宿へ戻す分は忘れる
        if (picking) { filesPicked(null); if (panelOpen) return; } // 選ぶ画面から戻らないまま灯を押した: 開いていた続きを出す
        ensureMicFg();
        restartIfStale();
        if (loadFailed) { say("小窓", "宿につながらないみたい。つなぎ直してるね"); main.removeCallbacks(retryLoad); retryMs = 4000; retryLoad.run(); return; }
        openMenu = "メニュー".equals(what);
        panelKind = "話す".equals(what) ? "他" : "メニュー"; // チャットの間だけマスコットを隠す（宿と同じ）。メニューや窓の間は出したまま
        if (!pageReady) { pendingOpen = what; showPanelNow(); return; } // まだ温め中: 先に窓を出し、宿が読めたら開く
        openAskedAt = SystemClock.uptimeMillis();
        String js;
        if ("設定".equals(what)) js = "(window.__ykAkari&&__ykAkari(" + lanternArgs() + "),window.__ykSettei?(__ykSettei(),'ok'):'none')";
        else js = "(window.__ykOpen?(__ykOpen(" + jsStr(what) + "," + lanternArgs() + "),'ok'):'none')";
        web.evaluateJavascript(js, r -> {
            // 宿が開いた絵を描き終えた瞬間に窓を見せる（その前に見せると、閉じた姿が一瞬見える＝ちらつき）
            web.postVisualStateCallback(openAskedAt, new WebView.VisualStateCallback() {
                @Override public void onComplete(long id) {
                    showPanelNow();
                    Log.i(TAG, "KOMADO_OPEN_MS " + (SystemClock.uptimeMillis() - openAskedAt) + " what=" + what + " js=" + r);
                }
            });
        });
    }

    private void showPanelNow() {
        if (panelOpen || fullMode) return;
        panelOpen = true;
        showFloats(false); // 灯を先に消す（同じ絵の中で窓が出る）。メニューのときはマスコットはそのまま（メニューの後ろならよける）
        if ("メニュー".equals(panelKind) && prefs.mascotShown()) { if (menuBottom > menuTop) dodgeMenu(menuTop, menuBottom); else if (openMenu && lastBottom > lastTop && lastW == areaW()) dodgeMenu(lastTop, lastBottom); }
        shutOtherKb();
        setPanelFlags(true); wm.updateViewLayout(webBox, webLp);
        webBox.requestFocus(); webBox.requestApplyInsets();
    }

    void closePanel() {
        if (!panelOpen || fullMode) return;
        panelOpen = false; picking = false; otherKb = false;
        undodge(); menuTop = menuBottom = -1; webBox.setPadding(0, 0, 0, 0);
        setPanelFlags(false); wm.updateViewLayout(webBox, webLp);
        showFloats(true);
        lantern.post(this::logPositions);
    }

    private void backPressed() {
        // v3.6: 宿が1つだけ戻った（チャットの部屋 → 一覧 など）なら、小窓は開いたまま。戻る物が無くなったら 前と同じに閉じる
        web.evaluateJavascript("(window.__ykBack1&&__ykBack1()?'stay':window.__ykBack?(__ykBack(),'ok'):'none')", r -> { if ("\"stay\"".equals(r)) return; if (!"\"ok\"".equals(r)) closePanel(); else main.postDelayed(this::closePanel, 900); });
    }

    // ---------- v3.1 灯は置いた所に居る（12-23 けんじ「小窓のチャット、ちょこちょこ下に戻っちゃう。移動した位置になるようにしたいな」）
    //   前は「いま見えている高さの何割」で覚えていた。キーボードが出ている間に上へ置くと、閉じて画面が高くなった時に、その割合の分だけ下がっていた。
    //   覚えるのは キーボードの無い高さ（fullH）の何割。縦と横は別。キーボードに隠れる時だけ、見える所まで上げて、閉じたら覚えた所へ戻す
    private final android.util.SparseIntArray fullHs = new android.util.SparseIntArray(); // 幅 → その向きでいちばん高かった高さ
    private int fullH() {
        int h = areaH();
        if (webBox == null || webBox.getHeight() <= 0) return h;
        int m = Math.max(h, fullHs.get(areaW(), 0)); fullHs.put(areaW(), m); return m;
    }
    private boolean landscape() { return areaW() > fullH(); }
    private int woodTop(WoodTab v) {
        float y = !v.tab ? prefs.lanternY(landscape()) : landscape() && v.yLand >= 0 ? v.yLand : v.y;
        return clamp(Math.round(y * fullH()) - px(30), 0, Math.max(0, areaH() - px(68)));
    }
    /** 札の今の高さ（中心が、キーボードの無い画面の何割か） */
    private float woodY(WoodTab v) { return Math.round((v.lp.y + px(30)) * 10000f / fullH()) / 10000f; }
    /** 指を離した所を覚える */
    private void keepLantern() { prefs.lanternY(landscape(), woodY(lantern)); prefs.putWoodLeft(woodKey(lantern), landscape(), lantern.left); placeLantern(); }
    private static String woodKey(WoodTab v) { return v.tab ? "札:" + v.name : "灯"; }
    private boolean woodLeft(WoodTab v) { return prefs.woodLeft(woodKey(v), landscape(), v.tab); }
    private int woodLo() { return fullH() * 8 / 100 - px(30); }
    private int woodHi() { return Math.min(fullH() * 92 / 100 - px(30), areaH() - px(68)); }
    private void placeLantern() {
        java.util.ArrayList<WoodTab> done = new java.util.ArrayList<>();
        placeWood(lantern, done);
        for (WoodTab v : tabViews) placeWood(v, done);
        lantern.post(this::logPositions);
    }
    private void placeWood(WoodTab v, java.util.List<WoodTab> done) {
        if (!v.held) { seat(v, woodLeft(v)); v.lp.y = freeTop(v, woodTop(v), done); if (v.getParent() != null) wm.updateViewLayout(v, v.lp); } // 出したばかりの札は まだ isAttachedToWindow でない
        done.add(v);
    }
    /** v3.8 同じ側で先の札と重なる時だけ、いちばん近い空きへ（見える所だけ。覚えた高さは変えない）。空きが無ければ そのまま */
    private int freeTop(WoodTab v, int y, java.util.List<WoodTab> done) {
        for (int d = 0; d < areaH(); d += Math.max(1, px(2))) for (int k = 1; k >= -1; k -= 2) {
            int t = y + d * k; if (d > 0 && (t < woodLo() || t > woodHi())) continue;
            boolean hit = false; for (WoodTab o : done) if (o.left == v.left && Math.abs(o.lp.y - t) < px(WoodTab.H)) hit = true;
            if (!hit) return t;
        }
        return y;
    }
    private String lanternArgs() { return prefs.lanternY(landscape()) + "," + fullH() / getResources().getDisplayMetrics().density + "," + jsStr(woodLeft(lantern) ? "左" : "右"); }
    /** 開いたまま向きが変わった時: 宿の灯も、その向きで覚えた所へ */
    private void tellLantern() { web.evaluateJavascript("(window.__ykAkari&&__ykAkari(" + lanternArgs() + "))", null); }
    /** 宿の中で灯を動かした（橋の lanternAt。キーボードの無い高さの何割か） */
    void moveLanternTo(float y) { prefs.lanternY(landscape(), y); placeLantern(); }
    void moveLanternSide(boolean left) { prefs.putWoodLeft(woodKey(lantern), landscape(), left); placeLantern(); }

    private void showFloats(boolean b) {
        if (fullMode) b = false; // 宿をまるごと出している間は、浮いている灯とマスコットは出さない（宿の中にいるので2人になる）
        lantern.setVisibility(b ? View.VISIBLE : View.GONE);
        mascotState(b);
        if (!b) stopWalk();
        if (!b && bubble != null) bubble.setVisibility(View.GONE);
        for (View v : tabViews) v.setVisibility(b ? View.VISIBLE : View.GONE);
    }

    /** v3.0: マスコットが見えるか・動画を回すかを決めるのはここだけ。見えている間は止めない
     *  （前はメニューの間、見えているのに動画の頁を止めていた。寝ている子にさわると枠だけ立った幅に縮み、止まった寝姿がその細い枠で切れていた） */
    private boolean lastFloats = true;
    private void mascotState(boolean floats) {
        lastFloats = floats;
        boolean menu = panelOpen && !fullMode && !picking && !hidden && "メニュー".equals(panelKind), on = (floats || menu) && !fullMode && prefs.mascotShown();
        mascot.setVisibility(on ? View.VISIBLE : View.GONE);
        mascot.pauseBreath(!on || screenOff); mascot.stay(menu); // メニューの間は歩かせない（その場で足ぶみになるので）
    }

    // ---------- v3.0 写真やファイルを選ぶ間（12-22 ケンジ「チャットの方が最前面になっちゃってるから、画像とかを入れるのがやりづらい。一回縮めなきゃいけない」）
    //   選ぶ画面はふつうの画面なので、重ね窓の下になる。選ぶ間だけ重ね窓を見えなく・触れなくして、終わったら（やめた時も）そのまま見せる。
    //   宿の頁には何も言わない＝開いていた所・書きかけ・大きさはそのまま。灯だけは出しておき、選ぶ画面から戻らなかった時は、灯を押せば続きが出る
    private boolean picking, hidden;
    private void pickStart() {
        if (fullMode) return; // まるごとの宿は重ね窓ではないので、選ぶ画面が上に出る
        picking = true;
        setPanelFlags(false); wm.updateViewLayout(webBox, webLp);
        mascotState(false); stopWalk();
        for (View v : tabViews) v.setVisibility(View.GONE);
        lantern.setVisibility(View.VISIBLE);
        Log.i(TAG, "KOMADO_PICK start panel=" + panelOpen + " " + panelKind);
    }
    /** 選び終わった・やめた・灯を押して戻った */
    private void pickEnd(String why) {
        if (!picking) return;
        picking = false;
        Log.i(TAG, "KOMADO_PICK end " + why + " panel=" + panelOpen);
        if (fullMode) return;
        if (panelOpen) { showFloats(false); shutOtherKb(); setPanelFlags(true); wm.updateViewLayout(webBox, webLp); webBox.requestFocus(); }
        else showFloats(true);
    }

    // ---------- 最小化した窓の札（12-21 ケンジ「仕事道具とかの最小化の札、マスコットメニューを閉じると消える。ランタンと同じく常に出して」）
    //   v3.3（12-23 けんじ）: ランタンと同じ木の札（WoodTab）で描き、指で動かせる。場所の元は宿（窓ごとに覚えている）。ここで動かしたら、その場で宿へ渡す
    private final java.util.ArrayList<WoodTab> tabViews = new java.util.ArrayList<>();
    private String tabsJson = "[]";
    void setTabs(String json) {
        if (json == null) json = "[]";
        if (json.equals(tabsJson)) return;
        tabsJson = json;
        try {
            org.json.JSONArray a = new org.json.JSONArray(json);
            java.util.ArrayList<WoodTab> old = new java.util.ArrayList<>(tabViews), now = new java.util.ArrayList<>();
            for (int i = 0; i < a.length() && now.size() < 8; i++) {
                org.json.JSONObject o = a.getJSONObject(i);
                String name = o.optString("名", ""), mark = o.optString("絵", "🗔"); if (name.isEmpty()) continue;
                WoodTab t = null; for (WoodTab v : old) if (v.name.equals(name)) t = v; // 同じ窓の札は作り直さない（動かした時に、ちらつかない）
                boolean fresh = t == null;
                if (fresh) t = new WoodTab(this, name, mark); else { old.remove(t); t.setMark(mark); }
                t.y = rate(o.optDouble("y", 0.4), 0.4f); t.yLand = rate(o.optDouble("横", -1), -1f); t.setTalk(o.optBoolean("赤") ? 0xFFE53935 : 0);
                String s1 = o.optString("側", ""), s2 = o.optString("横側", ""); // 付く側は、宿が言えばそれ、まだ言わない宿なら ここの覚え
                if (s1.matches("左|右")) prefs.putWoodLeft(woodKey(t), false, "左".equals(s1)); if (s2.matches("左|右")) prefs.putWoodLeft(woodKey(t), true, "左".equals(s2));
                if (fresh) {
                    final WoodTab v = t;
                    v.setVisibility(lantern != null && lantern.getVisibility() == View.VISIBLE && !picking ? View.VISIBLE : View.GONE);
                    addWood(v, () -> openPanel("札:" + v.name), () -> keepTab(v));
                }
                now.add(t);
            }
            for (WoodTab v : old) { try { wm.removeView(v); } catch (Exception ignored) { } }
            tabViews.clear(); tabViews.addAll(now);
            if (lantern != null) placeLantern();
            Log.i(TAG, "KOMADO_TABS " + tabViews.size());
        } catch (Exception e) { Log.w(TAG, "KOMADO_TABS bad " + e); }
        if (lantern != null) lantern.post(this::logPositions);
    }
    private static float rate(double y, float def) { return Double.isNaN(y) || y < 0 || y > 1 ? def : (float) y; }
    /** タブを指で置いた: 宿がその窓の場所として覚える（宿の中で動かしたのと同じ所に入る） */
    private void keepTab(WoodTab v) {
        float y = woodY(v); if (landscape()) v.yLand = y; else v.y = y;
        prefs.putWoodLeft(woodKey(v), landscape(), v.left); placeLantern();
        web.evaluateJavascript("(window.__ykFuda&&__ykFuda(" + jsStr(v.name) + "," + y + "," + fullH() / getResources().getDisplayMetrics().density + "," + jsStr(v.left ? "左" : "右") + "))", null);
    }

    // ---------- v3.8 スマホのホームで、開いている物をみんな木札にしまう
    //   チャットは灯に、窓は1枚ずつタブになって、ほかのアプリの上に残る。押すと続きから（前からの 札: の道）。
    //   小窓を隠すのは ここですぐ（宿の頁が固まっていても、ホームで必ず引っこむ）。窓をタブにするのは宿の仕事なので、そのあと頼む。会話と録音は止めない。
    //   ホームの知らせは「homekey」。スワイプのスマホは、ホームへ払いはじめた時に「recentapps」しか来ないので、その時だけ そちらも受ける（ボタンのスマホの 履歴 では、しまわない）
    private final android.content.BroadcastReceiver homeKey = new android.content.BroadcastReceiver() { @Override public void onReceive(android.content.Context c, Intent i) {
        closeAsked(String.valueOf(i.getStringExtra("reason")), false);
    } };
    // v3.9 ホームの知らせは2つの道で来る。いつもの道（上の知らせ）は、前に出ているアプリでないと Android が 約0.5秒 待たせてから渡す（浮いている小窓は いつも待たされる）。
    //   もう1つは 窓へ じかに来る道（webBox の onCloseSystemDialogs）で、待たされない。じかの方が来たら、あとから来る同じ知らせは もう見ない（その間に開き直した小窓を閉じてしまうので）。
    //   じかの道は Android の表に出ていない口なので、無くなったスマホでは いつもの道だけで動く
    private final java.util.HashMap<String, Long> closeAt = new java.util.HashMap<>();
    private void closeAsked(String why, boolean direct) {
        long now = SystemClock.uptimeMillis(); Long at = closeAt.get(why); boolean late = !direct && at != null && now - at < 10000;
        Log.i(TAG, "KOMADO_CLOSE " + why + (direct ? " direct" : late ? " late" : "") + (swipeNav() ? " swipe" : ""));
        if (direct) closeAt.put(why, now); if (late) return;
        if ("homekey".equals(why) || "recentapps".equals(why) && swipeNav()) homePressed(why);
    }
    private boolean swipeNav() { return swipeNav(this); }
    static boolean swipeNav(android.content.Context c) {
        try { int id = c.getResources().getIdentifier("config_navBarInteractionMode", "integer", "android"); return id != 0 && c.getResources().getInteger(id) == 2; } catch (Exception e) { return false; }
    }
    private long leftFullAt = -10000, homeAt = -10000; private org.json.JSONObject shutFull; // まるごとの宿からしまった物。アイコンで宿へ戻ったら、前と同じに開き直す
    /** 宿へ: 開いている窓をタブに、チャットとメニューを閉じる。返事は {名:[しまった窓の名], 話す: チャットが開いていたか}。宿に __ykShimau があれば それに任せ、まだ無い宿では 窓の ― を押すのと同じ */
    private static final String SHIMAU = "(function(){try{if(window.__ykShimau)return JSON.stringify(window.__ykShimau()||{});"
        + "function q(s){return [].slice.call(document.querySelectorAll(s))}function t(){return q('.wk-左の札').map(function(b){return b.title})}"
        + "var c=document.documentElement.hasAttribute('data-話す'),a=t();q('[data-窓]:not([hidden])').forEach(function(w){var b=w.querySelector('.wk-ボ[aria-label=\"最小化\"]');if(b)b.click()});"
        + "if(window.__ykBack)window.__ykBack();return JSON.stringify({名:t().filter(function(n){return a.indexOf(n)<0}),話す:c})}catch(e){return '{}'}})()";
    private void homePressed(String why) {
        long now = SystemClock.uptimeMillis();
        if (fullMode) { // まるごとの宿: しまうのは 画面が本当に下がった時に（leaveFull）。払いかけてやめた時は そのまま
            homeAt = now;
            if ("homekey".equals(why) && !swipeNav() && fullAct != null) fullAct.vanish(); // ボタンのホームは やめられないので、絵だけ先に消す
            return;
        }
        final boolean full = now - leftFullAt < 4000; // 知らせより先に画面が下がっていた
        if (picking || !full && !panelOpen) return; // 写真を選ぶ間は 前のまま（灯を押せば続き）
        Log.i(TAG, "KOMADO_HOME " + why + (full ? " full" : " panel"));
        closePanel(); putAway(full);
    }
    private void putAway(boolean full) {
        if (!atInn()) return; // ログインの途中などは、隠すだけ（灯を押せば続き）
        web.evaluateJavascript(SHIMAU, r -> {
            try {
                org.json.JSONObject o = new org.json.JSONObject(String.valueOf(new org.json.JSONTokener(r).nextValue())); int n = o.optJSONArray("名") == null ? 0 : o.getJSONArray("名").length();
                if (full && (n > 0 || o.optBoolean("話す"))) shutFull = o;
                Log.i(TAG, "KOMADO_SHIMAU " + n + " " + o.optBoolean("話す"));
            } catch (Exception e) { Log.w(TAG, "KOMADO_SHIMAU bad " + e); }
        });
    }
    /** アイコンで まるごとの宿に戻った: ホームでしまった物を、前と同じに開き直す（その間に札や灯を自分で開いていたら、しない） */
    private void reopenFull() {
        org.json.JSONObject o = shutFull; shutFull = null; if (o == null || !atInn()) return;
        StringBuilder js = new StringBuilder("(function(){if(!window.__ykOpen)return;"); org.json.JSONArray a = o.optJSONArray("名");
        for (int i = 0; a != null && i < a.length(); i++) for (WoodTab v : tabViews) if (v.name.equals(a.optString(i))) js.append("__ykOpen(").append(jsStr("札:" + v.name)).append(");");
        if (o.optBoolean("話す")) js.append("__ykOpen('話す');");
        web.evaluateJavascript(js.append("})()").toString(), null); Log.i(TAG, "KOMADO_REOPEN");
    }

    private final Runnable unhide = () -> { hidden = false; if (!picking) showFloats(!panelOpen && !fullMode); };
    void hideFloatsFor(int ms) { hidden = true; showFloats(false); main.removeCallbacks(unhide); main.postDelayed(unhide, Math.max(1000, Math.min(30000, ms))); }

    // ---------- 宿をまるごと（MainActivity が前にいる間）。同じ WebView を移すので、開き直しがない
    boolean isFullMode() { return fullMode; }

    private MainActivity fullAct; // まるごとの宿を出している画面
    void enterFull(ViewGroup host, MainActivity activity) {
        // 12-21 ケンジ「宿にアイコンで行ったとき、小窓のメニューが閉じずに重なる」: 小窓でメニューを出したまま まるごとへ移るときは、先にメニューを閉じる
        //   （チャットや窓を開いていたときは、そのまま続きを見せる）
        boolean menuWasOpen = panelOpen && "メニュー".equals(panelKind);
        if (menuWasOpen) { web.evaluateJavascript("(window.__ykBack?(__ykBack(),'ok'):'none')", null); Log.i(TAG, "KOMADO_FULL closed menu"); }
        fullMode = true; fullAct = activity; panelOpen = false; picking = false;
        restartIfStale();
        setPanelFlags(false); wm.updateViewLayout(webBox, webLp);
        showFloats(false);
        webBox.removeView(web);
        ((MutableContextWrapper) web.getContext()).setBaseContext(activity);
        host.addView(web, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        applyMode();
        reopenFull();
    }

    void leaveFull(ViewGroup host) {
        if (!fullMode) return;
        fullMode = false; fullAct = null; picking = false; leftFullAt = SystemClock.uptimeMillis();
        host.removeView(web);
        ((MutableContextWrapper) web.getContext()).setBaseContext(getApplicationContext());
        webBox.addView(web, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        applyMode();
        showFloats(true);
        if (leftFullAt - homeAt < 5000) { homeAt = -10000; Log.i(TAG, "KOMADO_HOME full"); putAway(true); }
    }

    /** 宿に今の姿を伝える（小窓の重ね窓＝透明な宿／まるごと＝いつもの宿） */
    private void applyMode() {
        float top = statusTopDp();
        web.evaluateJavascript("(function(){var r=document.documentElement;if(!r)return;r.style.setProperty('--小窓-上','" + top + "px');" + (fullMode ? "r.removeAttribute('data-小窓');" : "if(window.__ykOpen)r.setAttribute('data-小窓','');") + "})()", null);
        if (!fullMode && pageReady && !warmed) main.postDelayed(this::warm, 1500);
    }

    private final Runnable retryLoad = () -> { if (loadFailed) web.loadUrl(BuildConfig.INN_URL); };

    /** 見えないまま一度チャットを開いて閉じておく（1回目に開くときも、もう絵ができている） */
    private boolean warmed;
    private void warm() {
        if (warmed || fullMode || panelOpen || !pageReady) return;
        web.evaluateJavascript("(window.__ykWarm?__ykWarm():false)", r -> { if ("true".equals(r)) { warmed = true; Log.i(TAG, "KOMADO_WARM"); } });
    }

    // ---------- 吹き出し（宿の 道具.小窓.吹き出し）
    void say(String who, String text) {
        if (text == null || text.isEmpty() || panelOpen || fullMode) return;
        if (bubble == null) {
            bubble = new TextView(this);
            bubble.setTextColor(0xFF4A3520); bubble.setTextSize(TypedValue.COMPLEX_UNIT_SP, 13);
            bubble.setBackgroundColor(0xF2FFFAF0); bubble.setPadding(px(10), px(6), px(10), px(6)); bubble.setMaxWidth(px(220));
            bubbleLp = overlayLp(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT);
            bubbleLp.flags |= WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE;
            wm.addView(bubble, bubbleLp);
        }
        bubble.setText(text.length() > 80 ? text.substring(0, 80) + "…" : text);
        bubbleLp.x = mascotLp.x; bubbleLp.y = Math.max(0, mascotLp.y - px(44));
        wm.updateViewLayout(bubble, bubbleLp);
        bubble.setVisibility(View.VISIBLE);
        main.removeCallbacks(hideBubble); main.postDelayed(hideBubble, 6000);
    }
    private final Runnable hideBubble = () -> { if (bubble != null) bubble.setVisibility(View.GONE); };

    // ---------- 添付（宿の 📎）: 選ぶ画面は Activity でしか出せないので PickActivity に頼む
    void filesPicked(Uri[] uris) {
        Log.i(TAG, "KOMADO_PICK files " + (uris == null ? "-" : uris.length));
        if (BuildConfig.DEBUG && uris != null) main.postDelayed(() -> { int ok = 0; String why = ""; for (Uri u : uris) try (InputStream in = getContentResolver().openInputStream(u)) { if (in != null && in.read() >= 0) ok++; } catch (Exception e) { why = String.valueOf(e); } Log.i(TAG, "KOMADO_PICK 6s-read " + ok + "/" + uris.length + " " + uris[0] + " " + why); }, 6000);
        pickNo++; // 写している途中の分があれば、もう渡さない
        if (fileCb != null) { fileCb.onReceiveValue(uris); fileCb = null; }
        pickEnd(uris == null ? "やめた" : "選んだ");
    }
    /** v3.0 選び終わった。板をすぐ戻す（写真は手元に写してから picksReady で渡す） */
    private int pickNo;
    int picksComing(int n) {
        final int no = ++pickNo; pickEnd("選んだ");
        main.postDelayed(() -> { if (no == pickNo && fileCb != null) tell("選んだ物を用意しているよ（" + n + "こ）"); }, 1500);
        return no;
    }
    void picksReady(int no, Uri[] uris) { if (no == pickNo) filesPicked(uris); else Log.i(TAG, "KOMADO_PICK 古い分なので渡さない"); }

    // ---------- 12-22 v2.8 LINE（NotiService・LineBox）: 橋の line… は、宿の頁そのものにだけ渡す合言葉（__ykLineKey）がないと答えない。
    //   橋は中の枠（別のサイトの埋めこみ）からも見えるので、人の言葉をそちらへ渡さないため
    final String lineKey = java.util.UUID.randomUUID().toString();
    private static boolean innUrl(String url) { Uri u = Uri.parse(url == null ? "" : url), inn = Uri.parse(BuildConfig.INN_URL); return u.getScheme() != null && u.getScheme().equals(inn.getScheme()) && u.getHost() != null && u.getHost().equals(inn.getHost()) && inn.getPort() == u.getPort(); }
    /** いま出ている頁が宿か（ログインの頁などに合図を渡さない） */
    boolean atInn() { return web != null && pageReady && innUrl(web.getUrl()); }
    // ---------- 12-23 石ころの指紋（FingerActivity）: 橋の yubi… も同じ合言葉つき。値は、頼んだ時の宿の頁が まだそのまま開いている時だけ、頁の本体へ渡す（中の枠からは見えない）
    private long yubiPage;
    boolean yubiStart(boolean make, String id, int no) {
        if (FingerActivity.up || !FingerActivity.idOk(id)) return false;
        main.post(() -> {
            yubiPage = lastStartAt;
            try { startActivity(new Intent(this, FingerActivity.class).putExtra("make", make).putExtra("id", id).putExtra("no", no).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_NO_ANIMATION)); }
            catch (Exception e) { Log.w(TAG, "指紋の画面を出せない", e); yubiDone(no, "no", id, ""); }
        });
        return true;
    }
    void yubiDone(int no, String state, String id, String v) {
        if (web == null || lastStartAt != yubiPage || !innUrl(web.getUrl())) return;
        web.evaluateJavascript("window.__ykYubi&&__ykYubi(" + no + "," + jsStr(state) + "," + jsStr(id) + "," + jsStr(v) + ")", null);
    }
    private void lineReady(String url) {
        if (!innUrl(url)) return;
        web.evaluateJavascript("window.__ykLineKey=" + jsStr(lineKey) + ";window.__ykLine&&__ykLine()", null);
        LineBox.get(this).flush(); // 本人確認が通ったところ: ためていた分を届ける
    }
    /** 「通知へのアクセス」の画面。Android 11 からは小窓の段を直に開く */
    void openLineAccess() {
        closePanel();
        android.content.ComponentName cn = new android.content.ComponentName(this, NotiService.class);
        if (Build.VERSION.SDK_INT >= 30) try {
            startActivity(new Intent(android.provider.Settings.ACTION_NOTIFICATION_LISTENER_DETAIL_SETTINGS).putExtra(android.provider.Settings.EXTRA_NOTIFICATION_LISTENER_COMPONENT_NAME, cn.flattenToString()).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); return;
        } catch (Exception ignored) { }
        try { startActivity(new Intent(android.provider.Settings.ACTION_NOTIFICATION_LISTENER_SETTINGS).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); } catch (Exception e) { tell("設定を開けなかったよ。スマホの設定で「通知へのアクセス」を探してね"); }
    }

    void openOutside(String url) {
        if (url == null) return;
        // 12-22 v2.7: intent:（宿の よく使うアプリ・LINE など）は、そのまま VIEW に渡しても開かない。中身を読んで開く。
        // パッケージ名だけの物はそのアプリの入口を、行き先のある物はそのアプリで。入っていない時は 予備の https（Play ストアなど）へ
        if (url.regionMatches(true, 0, "intent:", 0, 7)) {
            Intent i;
            try { i = Intent.parseUri(url, Intent.URI_INTENT_SCHEME); } catch (Exception e) { Log.w(TAG, "intent が読めない"); tell("アプリのリンクが読めなかったよ（形がちがう）"); return; }
            i.setComponent(null); i.setSelector(null); // よその宿の中の画面を名指しで開かせない
            String pkg = i.getPackage(), back = i.getStringExtra("browser_fallback_url");
            boolean bare = i.getData() == null;
            if (!bare) {
                i.addCategory(Intent.CATEGORY_BROWSABLE).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                try { startActivity(i); return; } catch (Exception ignored) { }
            }
            if (pkg != null) {
                Intent l = getPackageManager().getLaunchIntentForPackage(pkg);
                if (l != null) { try { startActivity(l.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); return; } catch (Exception ignored) { } }
            }
            if (pkg != null) tell("このスマホに入っていないか、開けないアプリだよ（" + pkg + "）。ストアを開くね");
            if (back != null && back.startsWith("https://")) { openOutside(back); return; }
            if (pkg != null) { openOutside("https://play.google.com/store/apps/details?id=" + Uri.encode(pkg)); return; }
            tell("開けなかったよ（開く先が書いていないリンク）");
            return;
        }
        try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); } catch (Exception e) { Log.w(TAG, "開けない: " + url); tell("開けなかったよ（このリンクを開けるアプリが無い）"); }
    }
    /** 12-22 v2.7: 開けなかった時に黙らない（宿の上に短く出す） */
    void tell(String t) { try { android.widget.Toast.makeText(this, t, android.widget.Toast.LENGTH_LONG).show(); } catch (Exception ignored) { } }

    // ---------- 小さな道具
    private int px(int d) { return Math.round(d * dp); }
    private static int clamp(int v, int lo, int hi) { return Math.max(lo, Math.min(hi, v)); }
    private int areaH() { int h = webBox != null ? webBox.getHeight() : 0; return h > 0 ? h : getResources().getDisplayMetrics().heightPixels; }
    private int areaW() { int w = webBox != null ? webBox.getWidth() : 0; return w > 0 ? w : getResources().getDisplayMetrics().widthPixels; }
    private static String jsStr(String s) { return org.json.JSONObject.quote(s == null ? "" : s); }

    /** 試し（エミュレータ）が押す場所を知るための1行 */
    private void logPositions() {
        int[] a = new int[2]; lantern.getLocationOnScreen(a);
        Log.i(TAG, "KOMADO_LANTERN " + (a[0] + lantern.getWidth() / 2) + " " + (a[1] + lantern.getHeight() / 2));
        for (WoodTab v : tabViews) { v.getLocationOnScreen(a); Log.i(TAG, "KOMADO_TAB " + (a[0] + v.getWidth() / 2) + " " + (a[1] + v.getHeight() / 2) + " " + v.name); }
        mascot.post(() -> { int[] b = new int[2]; mascot.getLocationOnScreen(b); Log.i(TAG, "KOMADO_MASCOT " + (b[0] + mascot.getWidth() / 2) + " " + (b[1] + mascot.getHeight() / 2)); });
    }
}
