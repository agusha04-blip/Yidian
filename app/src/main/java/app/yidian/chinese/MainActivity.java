package app.yidian.chinese;

import android.app.Activity;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.res.Configuration;
import android.os.Bundle;
import android.view.View;
import android.webkit.WebSettings;
import android.webkit.WebView;

/** Shows the app's own pages (in assets) and connects them to the phone's voice and system bars. */
public class MainActivity extends Activity {
    WebView web;
    private Bridge bridge;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        setContentView(web);
        applyTheme(prefs().getString("theme", "system"));
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setTextZoom(100);
        bridge = new Bridge(this);
        web.addJavascriptInterface(bridge, "Android");
        web.setWebViewClient(new Pages(this));
        web.loadUrl("https://" + Pages.HOST + "/index.html" + (state == null ? "#" + page(getIntent()) : ""));
    }

    /** The screen a widget asked for. Anything else is ignored. */
    private static String page(Intent intent) {
        String page = intent == null ? null : intent.getStringExtra("page");
        return "daily".equals(page) || "cards".equals(page) ? page : "";
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        String page = page(intent);
        if (!page.isEmpty()) web.evaluateJavascript("window.openPage && openPage('" + page + "')", null);
    }

    SharedPreferences prefs() {
        return getSharedPreferences("app", MODE_PRIVATE);
    }

    /** Colours the status and navigation bars. The page colours itself. Mode is "system", "light" or "dark". */
    void applyTheme(String mode) {
        int night = getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK;
        boolean dark = "dark".equals(mode) || (!"light".equals(mode) && night == Configuration.UI_MODE_NIGHT_YES);
        int surface = dark ? 0xFF0A0F0D : 0xFFF6FAF6;
        web.setBackgroundColor(surface);
        getWindow().setStatusBarColor(surface);
        getWindow().setNavigationBarColor(dark ? 0xFF141B18 : 0xFFE8F0EA);
        getWindow().getDecorView().setSystemUiVisibility(
                dark ? 0 : View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR);
    }

    /** The page answers "true" when it went back a screen itself. */
    @Override
    public void onBackPressed() {
        web.evaluateJavascript("window.appBack ? appBack() : false", handled -> {
            if (!"true".equals(handled)) finish();
        });
    }

    @Override
    protected void onPause() {
        super.onPause();
        web.onPause();
        bridge.stop();
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
        web.evaluateJavascript("window.onAppResume && onAppResume()", null);
    }

    @Override
    protected void onDestroy() {
        bridge.close();
        web.destroy();
        super.onDestroy();
    }
}
