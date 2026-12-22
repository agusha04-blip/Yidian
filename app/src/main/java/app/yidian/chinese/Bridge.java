package app.yidian.chinese;

import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Intent;
import android.speech.tts.TextToSpeech;
import android.webkit.JavascriptInterface;
import java.util.Locale;

/** What the page can ask of the phone, as window.Android: read Chinese aloud, set the theme, and feed the widgets. */
public class Bridge implements TextToSpeech.OnInitListener {
    final MainActivity activity;
    final TextToSpeech tts;
    volatile boolean ready;
    volatile String waiting;
    volatile String waitingLang;

    Bridge(MainActivity activity) {
        this.activity = activity;
        tts = new TextToSpeech(activity, this);
    }

    @Override
    public void onInit(int status) {
        if (status != TextToSpeech.SUCCESS) return;
        ready = true;
        String text = waiting;
        waiting = null;
        if (text != null) speak(text, waitingLang, 0.9f, 1f);
    }

    @JavascriptInterface
    public void speak(String text, String lang, float rate, float pitch) {
        if (!ready) {
            waitingLang = lang;
            waiting = text;
            return;
        }
        int found = tts.setLanguage(Locale.forLanguageTag(lang));
        if (found < TextToSpeech.LANG_AVAILABLE) found = tts.setLanguage(Locale.forLanguageTag("zh-CN"));
        if (found < TextToSpeech.LANG_AVAILABLE) {
            // Tell the page that no Chinese voice is installed.
            activity.runOnUiThread(() -> activity.web.evaluateJavascript(
                    "window.onVoiceMissing && onVoiceMissing()", null));
            return;
        }
        tts.setSpeechRate(rate);
        tts.setPitch(pitch);
        tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "yidian");
    }

    @JavascriptInterface
    public void setTheme(String mode) {
        activity.prefs().edit().putString("theme", mode).apply();
        activity.runOnUiThread(() -> activity.applyTheme(mode));
    }

    @JavascriptInterface
    public void openVoiceSettings() {
        try {
            activity.startActivity(new Intent("com.android.settings.TTS_SETTINGS"));
        } catch (RuntimeException e) {
            activity.startActivity(new Intent("android.settings.SETTINGS"));
        }
    }

    /** Gives the widgets a fresh copy of the words and cards. */
    @JavascriptInterface
    public void sync(String json) {
        Deck.save(activity, json);
        WidgetBase.refresh(activity);
    }

    /** Hands over the answers given on the flashcard widget, once. */
    @JavascriptInterface
    public String takeGrades() {
        return Deck.takeGrades(activity);
    }

    /** Asks the launcher to place a widget. */
    @JavascriptInterface
    public void pinWidget(String which) {
        Class<?> widget = "words".equals(which) ? WordsWidget.class : CardWidget.class;
        AppWidgetManager manager = activity.getSystemService(AppWidgetManager.class);
        boolean asked = manager.isRequestPinAppWidgetSupported()
                && manager.requestPinAppWidget(new ComponentName(activity, widget), null, null);
        if (!asked) {
            activity.runOnUiThread(() -> activity.web.evaluateJavascript(
                    "toast('Hold an empty spot on your home screen, then choose Widgets and Yidian.')", null));
        }
    }

    void stop() {
        tts.stop();
    }

    void close() {
        tts.shutdown();
    }
}
