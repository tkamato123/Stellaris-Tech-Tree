package cn.xingtu.stellaris;

import android.net.Uri;
import android.webkit.JavascriptInterface;
import android.util.Base64;
import java.io.*;
import java.nio.charset.StandardCharsets;

/** Only packaged pages have access. No arbitrary filenames or filesystem paths are accepted. */
public final class AndroidBridge {
    private final MainActivity host;
    private final BackupStore store;
    private File staged;
    private OutputStream stream;
    private boolean waiting;
    private long bytes;
    AndroidBridge(MainActivity activity) {
        host=activity;
        store=new BackupStore(host.getFilesDir());
    }

    @JavascriptInterface public synchronized String read() {
        try { String s=store.read();return "+"+(s==null?"":s); }
        catch(IOException e){return "-"+e.getMessage();}
    }
    @JavascriptInterface public synchronized String save(String json) {
        try { store.save(json);return "+"; }
        catch(IOException e){return "-"+e.getMessage();}
    }
    @JavascriptInterface public synchronized String exportBackup(boolean previous) {
        if (waiting || stream!=null) return "-请先完成当前导出。";
        try {
            String s=previous?store.readPrevious():store.readCurrent();
            if(s==null)return "-尚未生成这份备份。";
            begin();
            stream.write(s.getBytes(StandardCharsets.UTF_8));
            return finish(previous?"上次备份.json":"自动备份.json");
        } catch(IOException e){ discard();return "-"+e.getMessage(); }
    }
    private void begin() throws IOException {
        staged=File.createTempFile("atlas-", ".tmp",host.getCacheDir());
        bytes=0;
        stream=new BufferedOutputStream(new FileOutputStream(staged));
    }
    @JavascriptInterface public synchronized String startExport(){
        if(waiting || stream!=null)return "-请先完成当前导出。";
        try {begin(); return "+";}
        catch(IOException e){discard();return "-无法创建导出文件。";}
    }
    @JavascriptInterface public synchronized String append(String b64){
        if(stream==null || waiting)return "-没有可写入的导出文件。";
        try{
            if(b64.length()>262144)throw new IOException();
            byte[] block=Base64.decode(b64,Base64.NO_WRAP);
            bytes+=block.length;
            if(bytes>96L*1024*1024)throw new IOException();
            stream.write(block);
            return "+";
        }catch(IOException | IllegalArgumentException e){ discard();return "-写入失败，请检查可用空间。"; }
    }
    @JavascriptInterface public synchronized String finish(String name){
        if(stream==null || waiting)return "-导出已结束。";
        try {
            if(name==null || name.contains("/") || name.contains("\\") ||
              !(name.endsWith(".json")||name.endsWith(".png"))) throw new IOException();
            stream.close();stream=null;
            waiting=true;
            host.selectOutput(name);
            return "+";
        }catch(IOException e){discard();return "-导出文件无效。";}
    }
    @JavascriptInterface public synchronized void cancel(){if(!waiting)discard();}
    synchronized void deliver(Uri location){
        if(!waiting || staged==null){if(location!=null)host.notice("导出已中断，请重新导出");return;}
        final File file=staged;staged=null;waiting=false;
        if(location==null){file.delete();return;}
        new Thread(()->{
            try(InputStream in=new FileInputStream(file);OutputStream out=host.getContentResolver().openOutputStream(location,"wt")){
                if(out==null)throw new IOException();
                byte[] buf=new byte[65536];int n;
                while((n=in.read(buf))!=-1)out.write(buf,0,n);
                out.flush();
            }catch(IOException | RuntimeException e){host.notice("导出失败，请重新选择文件位置");return;}
            finally{file.delete();}
            host.notice("文件已导出");
        },"AtlasDocument").start();
    }
    private void discard(){
        if(stream!=null)try{stream.close();}catch(IOException ignored){}
        if(staged!=null)staged.delete();
        staged=null;stream=null;waiting=false;
    }
    synchronized void close(){discard();}
}
