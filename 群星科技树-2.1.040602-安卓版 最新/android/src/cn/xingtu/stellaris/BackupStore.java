package cn.xingtu.stellaris;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.ByteBuffer;
import java.nio.channels.FileChannel;
import java.nio.channels.FileLock;
import java.nio.channels.OverlappingFileLockException;
import java.nio.charset.CharacterCodingException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.LinkOption;
import java.nio.file.NoSuchFileException;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.nio.file.StandardOpenOption;
import java.nio.file.attribute.BasicFileAttributes;

/** One instance per WebView. All paths are relative to the host's private files directory. */
public final class BackupStore {
    private static final int MAX_BYTES = 16 * 1024 * 1024;
    private static final String CONFLICT =
        "另一个窗口或程序修改了自动备份。请先导出当前进度，再重新打开程序。";
    private final Path directory, current, previous;
    private String lastRead;
    private boolean readOK;

    public BackupStore(File appFolder) {
        directory = appFolder.toPath().resolve("科技树存档");
        current = directory.resolve("自动备份.json");
        previous = directory.resolve("上次备份.json");
    }

    // Never follow an unexpected link. Only a missing path counts as an absent backup.
    private static BasicFileAttributes inspect(Path path, boolean folder) throws IOException {
        try {
            BasicFileAttributes a = Files.readAttributes(path, BasicFileAttributes.class,
                LinkOption.NOFOLLOW_LINKS);
            if (a.isSymbolicLink() || !(folder ? a.isDirectory() : a.isRegularFile()))
                throw new IOException("存档路径异常，已停止操作。");
            return a;
        } catch (NoSuchFileException missing) {
            return null;
        }
    }

    public File ensureDirectory() throws IOException {
        Files.createDirectories(directory);
        if (inspect(directory, true) == null) throw new IOException("无法创建存档目录。");
        return directory.toFile();
    }

    private String readFile(Path path) throws IOException {
        if (inspect(directory, true) == null) return null;
        BasicFileAttributes a = inspect(path, false);
        if (a == null) return null;
        if (a.size() > MAX_BYTES) throw new IOException("备份超过 16 MB，未覆盖原文件。");
        byte[] bytes = Files.readAllBytes(path);
        if (bytes.length > MAX_BYTES) throw new IOException("备份超过 16 MB，未覆盖原文件。");
        String text;
        try {
            text = StandardCharsets.UTF_8.newDecoder().decode(ByteBuffer.wrap(bytes)).toString();
        } catch (CharacterCodingException malformed) {
            throw new IOException("备份的 UTF-8 编码损坏，未覆盖原文件。", malformed);
        }
        if (text.startsWith("\ufeff")) text = text.substring(1);
        Json.check(text);
        return text;
    }

    public synchronized String read() throws IOException {
        readOK = false;
        lastRead = readFile(current);
        readOK = true;
        return lastRead;
    }

    // Reading a file for export must not silently accept a concurrent writer's changes.
    public synchronized String readCurrent() throws IOException { return readFile(current); }
    public synchronized String readPrevious() throws IOException { return readFile(previous); }

    private void replace(Path destination, byte[] data) throws IOException {
        inspect(destination, false);
        Path temp = Files.createTempFile(directory, "write-", ".tmp");
        try {
            try (FileOutputStream stream = new FileOutputStream(temp.toFile())) {
                stream.write(data);
                stream.getFD().sync();
            }
            Files.move(temp, destination, StandardCopyOption.ATOMIC_MOVE,
                StandardCopyOption.REPLACE_EXISTING);
        } finally {
            Files.deleteIfExists(temp);
        }
    }

    public synchronized void save(String json) throws IOException {
        if (!readOK) throw new IOException("请先成功读取原备份。");
        if (json == null || json.length() > MAX_BYTES)
            throw new IOException("自动备份格式异常或超过 16 MB，未覆盖原文件。");
        Json.check(json);
        byte[] data = json.getBytes(StandardCharsets.UTF_8);
        if (data.length > MAX_BYTES) throw new IOException("自动备份超过 16 MB，未覆盖原文件。");
        ensureDirectory();
        // The OS releases the lock even if the app process is stopped. Leave its inode in place.
        Path lockPath = directory.resolve(".backup.lock");
        inspect(lockPath, false);
        try (FileChannel handle = FileChannel.open(lockPath, StandardOpenOption.CREATE,
                 StandardOpenOption.WRITE, LinkOption.NOFOLLOW_LINKS);
             FileLock lock = handle.tryLock()) {
            if (lock == null) throw new IOException(CONFLICT);
            String onDisk = readFile(current);
            if (lastRead == null ? onDisk != null : !lastRead.equals(onDisk))
                throw new IOException(CONFLICT);
            if (json.equals(lastRead)) return;
            // The current file stays readable until the new version is fully flushed.
            if (onDisk != null) replace(previous, onDisk.getBytes(StandardCharsets.UTF_8));
            replace(current, data);
            lastRead = json;
        } catch (OverlappingFileLockException busy) {
            throw new IOException(CONFLICT, busy);
        }
    }

    // Strict syntax scan without a second object tree or any JSON reserialization.
    // The existing web client remains responsible for checking archive schema and IDs.
    private static final class Json {
        private final String s;
        private int pos;
        private Json(String s) { this.s = s; }

        static void check(String s) throws IOException {
            Json p = new Json(s);
            p.space();
            if (p.peek() != '{') fail();
            p.value(1);
            p.space();
            if (p.pos != s.length()) fail();
        }

        private static void fail() throws IOException {
            throw new IOException("备份内容损坏，已停止覆盖。请检查科技树存档。");
        }
        private int peek() { return pos < s.length() ? s.charAt(pos) : -1; }
        private boolean take(int c) {
            if (peek() != c) return false;
            pos++;
            return true;
        }
        private void space() {
            while (take(' ') || take('\r') || take('\n') || take('\t')) { }
        }
        private void digits() throws IOException {
            int start = pos;
            while (peek() >= '0' && peek() <= '9') pos++;
            if (pos == start) fail();
        }
        private void string() throws IOException {
            if (!take('"')) fail();
            while (!take('"')) {
                if (peek() < 32) fail();
                char c = s.charAt(pos++);
                if (c == '\\') {
                    if (take('u')) {
                        for (int j = 0; j < 4; j++) {
                            if (peek() > 127 || Character.digit(peek(), 16) < 0) fail();
                            pos++;
                        }
                    } else {
                        if ("\"\\/bfnrt".indexOf(peek()) < 0) fail();
                        pos++;
                    }
                } else if (Character.isHighSurrogate(c)) {
                    if (pos == s.length() || !Character.isLowSurrogate(s.charAt(pos++))) fail();
                } else if (Character.isLowSurrogate(c)) fail();
            }
        }
        private void value(int depth) throws IOException {
            space();
            int c = peek();
            if (c == '{' || c == '[') {
                if (depth > 128) fail();
                pos++;
                int end = c == '{' ? '}' : ']';
                space();
                if (take(end)) return;
                do {
                    if (c == '{') {
                        space();
                        string();
                        space();
                        if (!take(':')) fail();
                    }
                    value(depth + 1);
                    space();
                } while (take(','));
                if (!take(end)) fail();
            } else if (c == '"') string();
            else if (s.startsWith("true", pos) || s.startsWith("null", pos)) pos += 4;
            else if (s.startsWith("false", pos)) pos += 5;
            else {
                take('-');
                if (!take('0')) digits();
                if (take('.')) digits();
                if (take('e') || take('E')) {
                    if (!take('+')) take('-');
                    digits();
                }
            }
        }
    }
}
