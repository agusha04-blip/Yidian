package app.yidian.chinese;

import android.content.Intent;
import android.net.Uri;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.ByteArrayInputStream;
import java.io.IOException;

/** Serves the assets on a private https address, so storage works. */
class Pages extends WebViewClient {
    static final String HOST = "appassets.androidplatform.net";
    final MainActivity activity;

    Pages(MainActivity activity) {
        this.activity = activity;
    }

    @Override
    public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
        Uri url = request.getUrl();
        String path = url.getPath();
        if (!HOST.equals(url.getHost()) || path == null || path.length() < 2) return null;
        String type = "text/html";
        if (path.endsWith(".js")) type = "text/javascript";
        if (path.endsWith(".css")) type = "text/css";
        if (path.endsWith(".woff2")) type = "font/woff2";
        try {
            return new WebResourceResponse(type, "utf-8", activity.getAssets().open(path.substring(1)));
        } catch (IOException e) {
            return new WebResourceResponse("text/plain", "utf-8", new ByteArrayInputStream(new byte[0]));
        }
    }

    @Override
    public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
        if (HOST.equals(request.getUrl().getHost())) return false;
        try {
            activity.startActivity(new Intent(Intent.ACTION_VIEW, request.getUrl()));
        } catch (RuntimeException e) {
            // No browser on this phone: stay in the app.
        }
        return true;
    }
}
