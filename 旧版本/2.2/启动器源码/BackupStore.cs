using System;
using System.IO;
using System.Text;
using System.Runtime.Serialization.Json;
using System.Xml;

// All file names are fixed by the host. The web application never supplies paths.
internal sealed class BackupStore
{
    private const int MaxBytes = 16 * 1024 * 1024;
    private static readonly Encoding Utf8 = new UTF8Encoding(false, true);
    private readonly string directory;
    private readonly string current;
    private readonly string previous;
    private bool readOK;
    private string lastRead;

    public BackupStore(string appFolder)
    {
        directory = Path.Combine(appFolder, "科技树存档");
        current = Path.Combine(directory, "自动备份.json");
        previous = Path.Combine(directory, "上次备份.json");
    }

    private static void RejectLink(string path)
    {
        if ((File.GetAttributes(path) & FileAttributes.ReparsePoint) != 0)
            throw new IOException("存档路径是链接，已停止操作。");
    }

    public string EnsureDirectory()
    {
        Directory.CreateDirectory(directory);
        RejectLink(directory);
        return directory;
    }

    private static void Validate(string json)
    {
        if (String.IsNullOrWhiteSpace(json) || json.Length > MaxBytes ||
            Utf8.GetByteCount(json) > MaxBytes || !json.TrimStart().StartsWith("{", StringComparison.Ordinal))
            throw new InvalidDataException("自动备份格式异常或超过 16 MB，未覆盖原文件。");
        try
        {
            // Validate JSON without constructing any types named by the file.
            var quotas = new XmlDictionaryReaderQuotas {
                MaxDepth = 128, MaxStringContentLength = MaxBytes, MaxArrayLength = MaxBytes
            };
            using (var reader = JsonReaderWriterFactory.CreateJsonReader(Utf8.GetBytes(json), quotas))
            {
                while (reader.Read()) { }
            }
        }
        catch (XmlException)
        {
            throw new InvalidDataException("自动备份内容损坏，未覆盖原文件。请检查科技树存档文件夹。");
        }
    }

    private string CurrentContent()
    {
        try
        {
            RejectLink(directory);
            RejectLink(current);
            if (new FileInfo(current).Length > MaxBytes)
                throw new InvalidDataException("自动备份超过 16 MB，未覆盖原文件。");
            return File.ReadAllText(current, Utf8);
        }
        catch (FileNotFoundException) { return null; }
        catch (DirectoryNotFoundException) { return null; }
    }

    public string Read()
    {
        readOK = false;
        string json = CurrentContent();
        if (json != null) Validate(json);
        lastRead = json;
        readOK = true;
        return json;
    }

    public void Save(string json)
    {
        if (!readOK) throw new InvalidOperationException("请先成功读取原备份。");
        Validate(json);
        EnsureDirectory();
        // One short-lived lock per folder also protects copies of the executable.
        using (var fileLock = new FileStream(Path.Combine(directory, ".backup.lock"),
            FileMode.CreateNew, FileAccess.Write, FileShare.None, 1, FileOptions.DeleteOnClose))
        {
            string onDisk = CurrentContent();
            if (!String.Equals(lastRead, onDisk, StringComparison.Ordinal))
                throw new IOException("另一个窗口或程序修改了自动备份。请先导出当前进度，再重新打开程序。");
            if (String.Equals(json, lastRead, StringComparison.Ordinal)) return;
            string tmp = Path.Combine(directory, Guid.NewGuid().ToString("N") + ".tmp");
            try
            {
                byte[] bytes = Utf8.GetBytes(json);
                using (var output = new FileStream(tmp, FileMode.CreateNew, FileAccess.Write, FileShare.None))
                {
                    output.Write(bytes, 0, bytes.Length);
                    output.Flush(true);
                }
                if (onDisk == null) File.Move(tmp, current);
                else
                {
                    if (File.Exists(previous)) RejectLink(previous);
                    File.Replace(tmp, current, previous, true);
                }
                lastRead = json;
            }
            finally
            {
                if (File.Exists(tmp)) File.Delete(tmp);
            }
        }
    }
}
