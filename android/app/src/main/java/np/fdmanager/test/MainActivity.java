package np.fdmanager.test;

import android.annotation.SuppressLint;
import android.annotation.TargetApi;
import android.app.Activity;
import android.content.ContentUris;
import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.database.Cursor;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.print.PrintAttributes;
import android.print.PrintDocumentAdapter;
import android.print.PrintManager;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.DisplayCutout;
import android.view.View;
import android.view.ViewGroup;
import android.view.ViewParent;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;
import android.window.OnBackInvokedCallback;
import android.window.OnBackInvokedDispatcher;

import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

/** Minimal offline WebView shell for the generated single-file app. */
public final class MainActivity extends Activity {
    private static final String HOST = "fd-manager.local";
    private static final String BASE_URL = "https://" + HOST + "/";
    private static final int REQUEST_FILE_CHOOSER = 1001;
    private static final int MAX_SAVE_BYTES = 32 * 1024 * 1024;
    private static final int MAX_SAVE_BASE64_CHARS = ((MAX_SAVE_BYTES + 2) / 3) * 4 + 4096;
    private static final String AUTO_BACKUP_PREFIX = "fd-manager-auto-backup-";
    private static final String AUTO_BACKUP_SUFFIX = ".json";
    private static final int MAX_AUTO_BACKUP_NAME_LEN = 120;
    private static final int MIN_AUTO_BACKUP_KEEP = 1;
    private static final int MAX_AUTO_BACKUP_KEEP = 200;
    private final Object autoBackupLock = new Object();

    private WebView webView;
    private ValueCallback<Uri[]> filePathCallback;
    private OnBackInvokedCallback backInvokedCallback;
    private int safeAreaTopDp = 0;
    private int safeAreaBottomDp = 0;
    private int safeAreaLeftDp = 0;
    private int safeAreaRightDp = 0;
    private boolean pageFinished = false;

    @Override
    @SuppressLint("SetJavaScriptEnabled")
    @SuppressWarnings("deprecation")
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        WebView.setWebContentsDebuggingEnabled(BuildConfig.DEBUG);

        webView = new WebView(this);
        setContentView(webView);
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.VANILLA_ICE_CREAM) {
            getWindow().setStatusBarColor(Color.parseColor("#5B45E0"));
        }
        webView.setBackgroundColor(Color.WHITE);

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
        settings.setLoadWithOverviewMode(false);
        settings.setSupportZoom(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);
        settings.setLayoutAlgorithm(WebSettings.LayoutAlgorithm.NORMAL);
        settings.setMediaPlaybackRequiresUserGesture(true);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setGeolocationEnabled(false);
        webView.setOverScrollMode(View.OVER_SCROLL_IF_CONTENT_SCROLLS);
        webView.setNestedScrollingEnabled(true);
        webView.setHorizontalScrollBarEnabled(false);

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(
                    WebView view,
                    ValueCallback<Uri[]> callback,
                    FileChooserParams params) {
                if (filePathCallback != null) filePathCallback.onReceiveValue(null);
                filePathCallback = callback;
                try {
                    Intent intent = params.createIntent();
                    intent.addCategory(Intent.CATEGORY_OPENABLE);
                    startActivityForResult(
                            Intent.createChooser(intent, "Select file"),
                            REQUEST_FILE_CHOOSER);
                    return true;
                } catch (Exception e) {
                    filePathCallback = null;
                    showToast("File picker unavailable: " + e.getMessage());
                    return false;
                }
            }
        });

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            backInvokedCallback = this::handleBackNavigation;
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                    OnBackInvokedDispatcher.PRIORITY_DEFAULT,
                    backInvokedCallback);
        }

        configureWindowInsets();
        webView.addJavascriptInterface(new AndroidHost(), "AndroidHost");
        webView.setWebViewClient(new LocalWebViewClient());
        webView.loadUrl(BASE_URL);
    }

    private void handleBackNavigation() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            finish();
        }
    }

    @Override
    @SuppressWarnings("deprecation")
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        if (requestCode != REQUEST_FILE_CHOOSER) {
            super.onActivityResult(requestCode, resultCode, data);
            return;
        }
        if (filePathCallback == null) return;
        Uri[] results = null;
        if (resultCode == RESULT_OK && data != null) {
            if (data.getDataString() != null) {
                results = new Uri[]{Uri.parse(data.getDataString())};
            } else if (data.getClipData() != null) {
                int count = data.getClipData().getItemCount();
                results = new Uri[count];
                for (int i = 0; i < count; i++) {
                    results[i] = data.getClipData().getItemAt(i).getUri();
                }
            }
        }
        filePathCallback.onReceiveValue(results);
        filePathCallback = null;
    }

    @Override
    protected void onDestroy() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU && backInvokedCallback != null) {
            getOnBackInvokedDispatcher().unregisterOnBackInvokedCallback(backInvokedCallback);
            backInvokedCallback = null;
        }
        if (filePathCallback != null) {
            filePathCallback.onReceiveValue(null);
            filePathCallback = null;
        }
        destroyWebView();
        super.onDestroy();
    }

    private void destroyWebView() {
        if (webView == null) return;
        WebView view = webView;
        webView = null;
        pageFinished = false;
        try {
            view.stopLoading();
            view.removeJavascriptInterface("AndroidHost");
            view.setWebChromeClient(null);
            view.setWebViewClient(new WebViewClient());
            view.loadUrl("about:blank");
            ViewParent parent = view.getParent();
            if (parent instanceof ViewGroup) {
                ((ViewGroup) parent).removeView(view);
            }
            view.destroy();
        } catch (Exception ignored) {
            // Best-effort cleanup during teardown or renderer crash.
        }
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }

    @SuppressWarnings("deprecation")
    private void configureWindowInsets() {
        webView.setOnApplyWindowInsetsListener((view, insets) -> {
            int top;
            int bottom;
            int left;
            int right;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                Insets bars = insets.getInsets(
                        WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                top = bars.top;
                bottom = bars.bottom;
                left = bars.left;
                right = bars.right;
            } else {
                top = insets.getSystemWindowInsetTop();
                bottom = insets.getSystemWindowInsetBottom();
                left = insets.getSystemWindowInsetLeft();
                right = insets.getSystemWindowInsetRight();
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                    DisplayCutout cutout = insets.getDisplayCutout();
                    if (cutout != null) {
                        top = Math.max(top, cutout.getSafeInsetTop());
                        bottom = Math.max(bottom, cutout.getSafeInsetBottom());
                        left = Math.max(left, cutout.getSafeInsetLeft());
                        right = Math.max(right, cutout.getSafeInsetRight());
                    }
                }
            }
            float density = getResources().getDisplayMetrics().density;
            float scale = density == 0 ? 1f : density;
            safeAreaTopDp = Math.round(top / scale);
            safeAreaBottomDp = Math.round(bottom / scale);
            safeAreaLeftDp = Math.round(left / scale);
            safeAreaRightDp = Math.round(right / scale);
            applySafeAreaInsets();
            return insets;
        });
        webView.requestApplyInsets();
    }

    private void applySafeAreaInsets() {
        if (!pageFinished || webView == null) return;
        String js = String.format(
                Locale.US,
                "(function(s){s.setProperty('--fd-safe-top','%dpx');"
                        + "s.setProperty('--fd-safe-bottom','%dpx');"
                        + "s.setProperty('--fd-safe-left','%dpx');"
                        + "s.setProperty('--fd-safe-right','%dpx');})"
                        + "(document.documentElement.style);",
                safeAreaTopDp, safeAreaBottomDp, safeAreaLeftDp, safeAreaRightDp);
        webView.evaluateJavascript(js, null);
    }

    private static Map<String, String> responseHeaders() {
        Map<String, String> headers = new HashMap<>();
        headers.put("Cache-Control", "no-store");
        headers.put("X-Content-Type-Options", "nosniff");
        headers.put("X-Frame-Options", "DENY");
        headers.put("Referrer-Policy", "no-referrer");
        headers.put("Cross-Origin-Opener-Policy", "same-origin");
        headers.put("Cross-Origin-Resource-Policy", "same-origin");
        headers.put("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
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
                && "https".equalsIgnoreCase(url.getScheme())
                && HOST.equalsIgnoreCase(url.getHost())
                && url.getPort() == -1
                && url.getUserInfo() == null;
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
        while (safe.startsWith(".")) {
            safe = safe.substring(1).trim();
        }
        if (safe.isEmpty()) {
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

    private static final class BackupEntry {
        final long id;
        final String name;

        BackupEntry(long id, String name) {
            this.id = id;
            this.name = name;
        }
    }

    private static boolean isValidAutoBackupFilename(String filename) {
        if (filename == null) return false;
        int len = filename.length();
        if (len < AUTO_BACKUP_PREFIX.length() + 1 + AUTO_BACKUP_SUFFIX.length()
                || len > MAX_AUTO_BACKUP_NAME_LEN) {
            return false;
        }
        if (!filename.startsWith(AUTO_BACKUP_PREFIX) || !filename.endsWith(AUTO_BACKUP_SUFFIX)) {
            return false;
        }
        if (filename.contains("..")) return false;
        for (int i = 0; i < len; i++) {
            char c = filename.charAt(i);
            boolean ok = (c >= 'A' && c <= 'Z')
                    || (c >= 'a' && c <= 'z')
                    || (c >= '0' && c <= '9')
                    || c == '.' || c == '_' || c == '-';
            if (!ok) return false;
        }
        return true;
    }

    private static boolean startsWithJsonObject(byte[] bytes) {
        for (byte b : bytes) {
            if (b == ' ' || b == '\t' || b == '\r' || b == '\n') continue;
            return b == '{';
        }
        return false;
    }

    private static String jsonError(String message) {
        try {
            JSONObject obj = new JSONObject();
            obj.put("ok", false);
            obj.put("error", message == null ? "Backup failed" : message);
            return obj.toString();
        } catch (Exception ignored) {
            return "{\"ok\":false,\"error\":\"Backup failed\"}";
        }
    }

    @TargetApi(Build.VERSION_CODES.Q)
    private int writeAutoBackupMediaStore(String filename, byte[] bytes, int keep) throws IOException {
        String relPath = Environment.DIRECTORY_DOCUMENTS + "/Backups";
        Uri collection = MediaStore.Files.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY);
        ContentValues values = new ContentValues();
        values.put(MediaStore.MediaColumns.DISPLAY_NAME, filename);
        values.put(MediaStore.MediaColumns.MIME_TYPE, "application/json");
        values.put(MediaStore.MediaColumns.RELATIVE_PATH, relPath);
        values.put(MediaStore.MediaColumns.IS_PENDING, 1);
        Uri uri = getContentResolver().insert(collection, values);
        if (uri == null) throw new IOException("Documents/Backups collection is unavailable");
        try {
            try (OutputStream output = getContentResolver().openOutputStream(uri)) {
                if (output == null) throw new IOException("Could not open backup destination");
                output.write(bytes);
                output.flush();
            }
            values.clear();
            values.put(MediaStore.MediaColumns.IS_PENDING, 0);
            getContentResolver().update(uri, values, null, null);
        } catch (Exception writeErr) {
            try {
                getContentResolver().delete(uri, null, null);
            } catch (Exception ignored) {
                // Best-effort removal of incomplete pending entry.
            }
            if (writeErr instanceof IOException) throw (IOException) writeErr;
            throw new IOException(writeErr.getMessage(), writeErr);
        }

        long writtenId = -1L;
        try {
            writtenId = ContentUris.parseId(uri);
        } catch (Exception ignored) {
            // Fall back to filename comparison below.
        }

        List<BackupEntry> entries = new ArrayList<>();
        String[] projection = {
                MediaStore.MediaColumns._ID,
                MediaStore.MediaColumns.DISPLAY_NAME
        };
        String selection = "(" + MediaStore.MediaColumns.RELATIVE_PATH + " = ? OR "
                + MediaStore.MediaColumns.RELATIVE_PATH + " = ?) AND "
                + MediaStore.MediaColumns.DISPLAY_NAME + " LIKE ? AND "
                + MediaStore.MediaColumns.IS_PENDING + " = 0 AND "
                + MediaStore.MediaColumns.OWNER_PACKAGE_NAME + " = ?";
        String[] args = {
                relPath,
                relPath + "/",
                AUTO_BACKUP_PREFIX + "%" + AUTO_BACKUP_SUFFIX,
                getPackageName()
        };
        try (Cursor cursor = getContentResolver().query(collection, projection, selection, args, null)) {
            if (cursor != null) {
                int idCol = cursor.getColumnIndex(MediaStore.MediaColumns._ID);
                int nameCol = cursor.getColumnIndex(MediaStore.MediaColumns.DISPLAY_NAME);
                while (cursor.moveToNext()) {
                    if (idCol < 0 || nameCol < 0) break;
                    long id = cursor.getLong(idCol);
                    String name = cursor.getString(nameCol);
                    if (isValidAutoBackupFilename(name)) {
                        entries.add(new BackupEntry(id, name));
                    }
                }
            }
        } catch (Exception ignored) {
            return 0;
        }

        if (entries.size() <= keep) return 0;
        entries.sort((a, b) -> b.name.compareTo(a.name));
        int pruned = 0;
        for (int i = keep; i < entries.size(); i++) {
            BackupEntry entry = entries.get(i);
            if (entry.id == writtenId || filename.equals(entry.name)) continue;
            try {
                Uri itemUri = ContentUris.withAppendedId(collection, entry.id);
                if (getContentResolver().delete(itemUri, null, null) > 0) {
                    pruned++;
                }
            } catch (Exception ignored) {
                // Skip locked or non-owned entries without failing the backup.
            }
        }
        return pruned;
    }

    private int writeAutoBackupLegacy(String filename, byte[] bytes, int keep) throws IOException {
        File base = getExternalFilesDir(Environment.DIRECTORY_DOCUMENTS);
        if (base == null) throw new IOException("App storage is unavailable");
        File dir = new File(base, "Backups");
        if (!dir.exists() && !dir.mkdirs()) {
            throw new IOException("Could not create Backups directory");
        }
        File tmp = new File(dir, ".fdm-backup-" + System.nanoTime() + ".tmp");
        try {
            try (OutputStream output = new FileOutputStream(tmp)) {
                output.write(bytes);
                output.flush();
            }
            File dest = new File(dir, filename);
            if (dest.exists() && !dest.delete()) {
                throw new IOException("Could not replace existing backup file");
            }
            if (!tmp.renameTo(dest)) {
                throw new IOException("Could not finalize backup file");
            }
        } catch (Exception err) {
            if (tmp.exists()) {
                //noinspection ResultOfMethodCallIgnored
                tmp.delete();
            }
            if (err instanceof IOException) throw (IOException) err;
            throw new IOException(err.getMessage(), err);
        }

        File[] files = dir.listFiles();
        if (files == null) return 0;
        List<File> backups = new ArrayList<>();
        for (File file : files) {
            if (file.isFile() && isValidAutoBackupFilename(file.getName())) {
                backups.add(file);
            }
        }
        if (backups.size() <= keep) return 0;
        backups.sort((a, b) -> b.getName().compareTo(a.getName()));
        int pruned = 0;
        for (int i = keep; i < backups.size(); i++) {
            File old = backups.get(i);
            if (filename.equals(old.getName())) continue;
            if (old.delete()) {
                pruned++;
            }
        }
        return pruned;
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

        @Override
        public void onPageFinished(WebView view, String url) {
            super.onPageFinished(view, url);
            pageFinished = true;
            applySafeAreaInsets();
        }

        @Override
        @TargetApi(Build.VERSION_CODES.O)
        public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
            if (view != webView) {
                return false;
            }
            destroyWebView();
            if (!isFinishing() && !isDestroyed()) {
                showToast("Reloading FD Manager…");
                recreate();
            }
            return true;
        }
    }

    private final class AndroidHost {
        @JavascriptInterface
        public String platform() {
            return "android";
        }

        @JavascriptInterface
        public String autoBackupLocation() {
            return Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q
                    ? "Documents/Backups"
                    : "App Documents/Backups";
        }

        @JavascriptInterface
        public String writeAutoBackup(String filename, String content, int keep) {
            synchronized (autoBackupLock) {
                try {
                    if (!isValidAutoBackupFilename(filename)) {
                        throw new IllegalArgumentException("Invalid auto-backup filename");
                    }
                    if (content == null) {
                        throw new IllegalArgumentException("Backup content is missing");
                    }
                    byte[] bytes = content.getBytes(StandardCharsets.UTF_8);
                    if (bytes.length == 0) {
                        throw new IllegalArgumentException("Backup content is empty");
                    }
                    if (bytes.length > MAX_SAVE_BYTES) {
                        throw new IllegalArgumentException("Backup exceeds the 32 MB limit");
                    }
                    if (!startsWithJsonObject(bytes)) {
                        throw new IllegalArgumentException("Backup content must be a JSON object");
                    }
                    int safeKeep = Math.max(MIN_AUTO_BACKUP_KEEP, Math.min(MAX_AUTO_BACKUP_KEEP, keep));
                    int pruned;
                    String location;
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                        pruned = writeAutoBackupMediaStore(filename, bytes, safeKeep);
                        location = "Documents/Backups";
                    } else {
                        pruned = writeAutoBackupLegacy(filename, bytes, safeKeep);
                        location = "App Documents/Backups";
                    }
                    JSONObject out = new JSONObject();
                    out.put("ok", true);
                    out.put("filename", filename);
                    out.put("bytes", bytes.length);
                    out.put("pruned", pruned);
                    out.put("location", location);
                    return out.toString();
                } catch (Exception e) {
                    return jsonError(e.getMessage());
                }
            }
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
                if (dataUrl.length() - (comma + 1) > MAX_SAVE_BASE64_CHARS) {
                    throw new IllegalArgumentException("File exceeds the 32 MB export limit");
                }
                byte[] bytes = Base64.decode(dataUrl.substring(comma + 1), Base64.DEFAULT);
                if (bytes.length > MAX_SAVE_BYTES) {
                    throw new IllegalArgumentException("File exceeds the 32 MB export limit");
                }

                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    ContentValues values = new ContentValues();
                    values.put(MediaStore.Downloads.DISPLAY_NAME, safeName);
                    values.put(MediaStore.Downloads.MIME_TYPE, type);
                    values.put(MediaStore.Downloads.IS_PENDING, 1);
                    Uri uri = getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values);
                    if (uri == null) throw new IOException("Download collection is unavailable");
                    try {
                        try (OutputStream output = getContentResolver().openOutputStream(uri)) {
                            if (output == null) throw new IOException("Could not open download");
                            output.write(bytes);
                        }
                        values.clear();
                        values.put(MediaStore.Downloads.IS_PENDING, 0);
                        getContentResolver().update(uri, values, null, null);
                    } catch (Exception writeErr) {
                        try {
                            getContentResolver().delete(uri, null, null);
                        } catch (Exception ignored) {
                            // Best-effort removal of incomplete pending entry.
                        }
                        throw writeErr;
                    }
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
                if (webView == null || isFinishing() || isDestroyed()) return;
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
