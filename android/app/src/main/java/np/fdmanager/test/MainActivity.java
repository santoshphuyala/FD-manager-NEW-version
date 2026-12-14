package np.fdmanager.test;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ContentValues;
import android.content.Context;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.print.PrintAttributes;
import android.print.PrintDocumentAdapter;
import android.print.PrintManager;
import android.provider.MediaStore;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.Map;

/** Minimal offline WebView shell for testing the generated single-file app. */
public final class MainActivity extends Activity {
    private static final String HOST = "fd-manager.local";
    private static final String BASE_URL = "https://" + HOST + "/";
    private WebView webView;

    @Override
    @SuppressLint("SetJavaScriptEnabled")
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        WebView.setWebContentsDebuggingEnabled(BuildConfig.DEBUG);

        webView = new WebView(this);
        setContentView(webView);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDefaultTextEncodingName("utf-8");
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setAllowFileAccessFromFileURLs(false);
        settings.setAllowUniversalAccessFromFileURLs(false);
        settings.setJavaScriptCanOpenWindowsAutomatically(false);
        settings.setSupportMultipleWindows(false);
        settings.setCacheMode(WebSettings.LOAD_NO_CACHE);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(true);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);
        settings.setMediaPlaybackRequiresUserGesture(true);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setGeolocationEnabled(false);

        webView.addJavascriptInterface(new AndroidHost(), "AndroidHost");
        webView.setWebViewClient(new LocalWebViewClient());
        webView.loadUrl(BASE_URL);
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        if (webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }

    private static Map<String, String> responseHeaders() {
        Map<String, String> headers = new HashMap<>();
        headers.put("Cache-Control", "no-store");
        headers.put("X-Content-Type-Options", "nosniff");
        headers.put("Referrer-Policy", "no-referrer");
        return headers;
    }

    private static WebResourceResponse textResponse(int status, String reason, String body) {
        byte[] bytes = body.getBytes(StandardCharsets.UTF_8);
        return new WebResourceResponse(
                "text/plain",
                "utf-8",
                status,
                reason,
                responseHeaders(),
                new ByteArrayInputStream(bytes));
    }

    private WebResourceResponse assetResponse() {
        try {
            InputStream input = getAssets().open("index.html");
            return new WebResourceResponse(
                    "text/html",
                    "utf-8",
                    200,
                    "OK",
                    responseHeaders(),
                    input);
        } catch (IOException e) {
            return textResponse(500, "Asset error", "Could not open the bundled web app.");
        }
    }

    private static boolean isLocal(Uri url) {
        return url != null
                && HOST.equals(url.getHost())
                && "https".equalsIgnoreCase(url.getScheme());
    }

    private void showToast(String message) {
        runOnUiThread(() -> Toast.makeText(MainActivity.this, message, Toast.LENGTH_SHORT).show());
    }

    private static String safeFilename(String filename) {
        String name = filename == null ? "" : new File(filename).getName();
        StringBuilder out = new StringBuilder();
        for (char c : name.toCharArray()) {
            if (c < 32 || c == 127 || "/\\:*?\"<>|".indexOf(c) >= 0) {
                out.append('_');
            } else {
                out.append(c);
            }
        }
        String safe = out.toString().trim();
        if (safe.isEmpty() || ".".equals(safe) || "..".equals(safe)) {
            safe = "fd-manager-export.bin";
        }
        if (safe.length() > 120) {
            safe = safe.substring(safe.length() - 120);
        }
        return safe;
    }

    private static String normalizeMime(String mimeType) {
        if (mimeType == null) return "application/octet-stream";
        String type = mimeType.split(";", 2)[0].trim();
        if (!type.matches("[A-Za-z0-9!#$&^_.+-]+/[A-Za-z0-9!#$&^_.+-]+")) {
            return "application/octet-stream";
        }
        return type;
    }

    private final class LocalWebViewClient extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            Uri url = request.getUrl();
            if (!isLocal(url)) {
                return textResponse(404, "Blocked", "External requests are disabled.");
            }
            String path = url.getPath();
            if (path == null || path.isEmpty() || "/".equals(path) || "/index.html".equals(path)) {
                return assetResponse();
            }
            if ("/favicon.ico".equals(path)) {
                return textResponse(404, "Not found", "");
            }
            return textResponse(404, "Not found", "Offline asset not found.");
        }

        @Override
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            return !isLocal(request.getUrl());
        }
    }

    private final class AndroidHost {
        @JavascriptInterface
        public String platform() {
            return "android";
        }

        @JavascriptInterface
        public void saveBase64(String filename, String mimeType, String dataUrl) {
            try {
                String safeName = safeFilename(filename);
                String type = normalizeMime(mimeType);
                if (dataUrl == null || !dataUrl.startsWith("data:")) {
                    throw new IllegalArgumentException("Expected a data URL");
                }
                int comma = dataUrl.indexOf(',');
                if (comma < 0 || !dataUrl.substring(0, comma).contains(";base64")) {
                    throw new IllegalArgumentException("Expected base64 data");
                }
                byte[] bytes = Base64.decode(dataUrl.substring(comma + 1), Base64.DEFAULT);

                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    ContentValues values = new ContentValues();
                    values.put(MediaStore.Downloads.DISPLAY_NAME, safeName);
                    values.put(MediaStore.Downloads.MIME_TYPE, type);
                    values.put(MediaStore.Downloads.IS_PENDING, 1);
                    Uri uri = getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values);
                    if (uri == null) throw new IOException("Download collection is unavailable");
                    try (OutputStream output = getContentResolver().openOutputStream(uri)) {
                        if (output == null) throw new IOException("Could not open download");
                        output.write(bytes);
                    }
                    values.clear();
                    values.put(MediaStore.Downloads.IS_PENDING, 0);
                    getContentResolver().update(uri, values, null, null);
                } else {
                    File dir = getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS);
                    if (dir == null) throw new IOException("App storage is unavailable");
                    if (!dir.exists() && !dir.mkdirs()) {
                        throw new IOException("Could not create download directory");
                    }
                    try (OutputStream output = new FileOutputStream(new File(dir, safeName))) {
                        output.write(bytes);
                    }
                }
                showToast("Saved " + safeName);
            } catch (Exception e) {
                showToast("Save failed: " + e.getMessage());
            }
        }

        @JavascriptInterface
        public void printPage() {
            runOnUiThread(() -> {
                try {
                    PrintManager manager = (PrintManager) getSystemService(Context.PRINT_SERVICE);
                    if (manager == null) {
                        showToast("Print service unavailable");
                        return;
                    }
                    String jobName = "FD Manager";
                    PrintDocumentAdapter adapter = webView.createPrintDocumentAdapter(jobName);
                    manager.print(jobName, adapter, new PrintAttributes.Builder().build());
                } catch (Exception e) {
                    showToast("Print failed: " + e.getMessage());
                }
            });
        }
    }
}
