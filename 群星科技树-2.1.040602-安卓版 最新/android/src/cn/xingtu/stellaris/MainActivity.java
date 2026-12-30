package cn.xingtu.stellaris;

import android.app.Activity;
import android.content.*;
import android.graphics.Color;
import android.net.Uri;
import android.os.*;
import android.view.*;
import android.webkit.*;
import android.widget.FrameLayout;
import android.widget.Toast;
import java.io.*;
import java.util.Collections;
import java.util.Locale;

public final class MainActivity extends Activity {
    static final String HOST = "appassets.androidplatform.net";
    static final String HOME = "https://" + HOST + "/index.html";
    private static final int OPEN = 21, CREATE = 22;
    private WebView browser;
    private ValueCallback<Uri[]> choice;
    private AndroidBridge bridge;

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        FrameLayout container = new FrameLayout(this);
        container.setBackgroundColor(Color.rgb(8,15,27));
        browser = new WebView(this);
        browser.setBackgroundColor(Color.rgb(8,15,27));
        container.addView(browser, new FrameLayout.LayoutParams(-1,-1));
        setContentView(container);
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            WindowInsetsController bars=getWindow().getInsetsController();
            if(bars!=null){
                bars.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                bars.hide(WindowInsets.Type.systemBars());
            }
            container.setOnApplyWindowInsetsListener((view, wi) -> {
                int mask = WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime();
                android.graphics.Insets i=wi.getInsets(mask);
                view.setPadding(i.left,i.top,i.right,i.bottom);
                return WindowInsets.CONSUMED;
            });
            container.requestApplyInsets();
        }
        if (Build.VERSION.SDK_INT>=33)
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(0, this::navigateBack);
        WebSettings settings = browser.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setJavaScriptCanOpenWindowsAutomatically(false);
        settings.setSupportZoom(false);
        settings.setTextZoom(100);
        settings.setCacheMode(WebSettings.LOAD_NO_CACHE);
        bridge = new AndroidBridge(this);
        browser.addJavascriptInterface(bridge,"AtlasAndroid");
        browser.setWebViewClient(new WebViewClient(){
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest req) {
                return resource(req.getUrl());
            }
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest req) {
                Uri u=req.getUrl();
                if (HOME.equals(u.toString())) return false;
                if (req.isForMainFrame() && req.hasGesture() && "https".equals(u.getScheme()) &&
                    ("qunxing.huijiwiki.com".equals(u.getHost()) || "github.com".equals(u.getHost()) ||
                     "steamcommunity.com".equals(u.getHost()))) {
                    try { startActivity(new Intent(Intent.ACTION_VIEW,u).addCategory(Intent.CATEGORY_BROWSABLE)); }
                    catch (ActivityNotFoundException e) { notice("未找到可打开此链接的浏览器"); }
                }
                return true;
            }
        });
        browser.setWebChromeClient(new WebChromeClient(){
            @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (choice!=null) choice.onReceiveValue(null);
                choice=callback;
                Intent intent=new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*");
                try { startActivityForResult(intent, OPEN); }
                catch (ActivityNotFoundException e) { choice=null; callback.onReceiveValue(null); notice("未找到系统文件选择器"); }
                return true;
            }
        });
        browser.loadUrl(HOME);
    }

    // Only local assets are served. Never route a failed lookup to the network.
    private WebResourceResponse resource(Uri uri) {
        String path=uri.getPath();
        if ("https".equals(uri.getScheme()) && HOST.equals(uri.getAuthority()) &&
            path!=null && path.matches("/[a-zA-Z0-9_./-]+") && !path.contains("..")) {
            String type=path.endsWith(".html")?"text/html":path.endsWith(".js")?"application/javascript":
                path.endsWith(".css")?"text/css":path.endsWith(".png")?"image/png":
                path.endsWith(".svg")?"image/svg+xml":null;
            if (type!=null) try {
                InputStream in=getAssets().open(path.substring(1));
                return new WebResourceResponse(type,type.equals("image/png")?null:"UTF-8",200,"OK",
                        Collections.singletonMap("Cache-Control","no-store"),in);
            } catch (IOException ignored) { }
        }
        return new WebResourceResponse("text/plain","UTF-8",404,"Not Found",null,new ByteArrayInputStream(new byte[0]));
    }

    void selectOutput(String name) {
        runOnUiThread(()->{
            Intent intent=new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                    .setType(name.toLowerCase(Locale.ROOT).endsWith(".png")?"image/png":"application/json")
                    .putExtra(Intent.EXTRA_TITLE,name);
            try { startActivityForResult(intent,CREATE); }
            catch (ActivityNotFoundException e) { bridge.deliver(null); notice("未找到系统文件保存窗口"); }
        });
    }

    @Override protected void onActivityResult(int request, int result, Intent data) {
        super.onActivityResult(request,result,data);
        Uri uri=result==RESULT_OK && data!=null?data.getData():null;
        if (uri!=null && !"content".equals(uri.getScheme())) uri=null;
        if (request==OPEN && choice!=null) {
            ValueCallback<Uri[]> cb=choice; choice=null;
            cb.onReceiveValue(uri==null?null:new Uri[]{uri});
        }
        if (request==CREATE) bridge.deliver(uri);
    }

    void notice(String msg) {
        runOnUiThread(()->Toast.makeText(this,msg,Toast.LENGTH_SHORT).show());
    }
    private void navigateBack() {
        browser.evaluateJavascript("typeof window.atlasBack==='function' && window.atlasBack()",s->{
            if (!"true".equals(s)) moveTaskToBack(true);
        });
    }
    @Override public void onBackPressed(){navigateBack();}
    @Override protected void onPause(){
        if(browser!=null) browser.evaluateJavascript("window.atlasFlush && window.atlasFlush()",null);
        super.onPause();
    }
    @Override protected void onDestroy(){
        if(choice!=null){choice.onReceiveValue(null);choice=null;}
        if(browser!=null){ browser.removeJavascriptInterface("AtlasAndroid"); browser.destroy(); }
        if(bridge!=null) bridge.close();
        super.onDestroy();
    }
}
